// Localized Batch 5C.1 Cisco ISE 3.3 / 3.4 Enforcement Scale, Break-Glass Exceptions, Zero-Outage Cert Rotation,
// MnT Session Directory, Profiling Probes, Active Scanning, Certainty Factor, Identity Groups, MAB Hardening,
// Random MAC, PassiveID & Device Sensor (Topics 7-18 of batch5c1-ise-pki-policy-profiling.js) in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, ISE UI/component names, protocol attributes, and acronyms remain strictly in English.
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
  // 7. ise-dacl-vs-named-acl-tcam-scale
  // =========================================================================
  regTopic(
    'cisco',
    'ise-dacl-vs-named-acl-tcam-scale',
    {
      title: 'dACL проти Named ACL (Filter-ID) і Service-Template: інженерія масштабування UADP TCAM та AOM на Catalyst 9000',
      designBrief:
        'Запобігайте помилкам `%ACLMGR-4-OUT_OF_TCAM` та штормам завантаження `AOM` на стеках доступу Catalyst 9200/9300 — кількісно оцінюючи навантаження `dACL`, декартових добутків `object-group`, L4-діапазонів `range` у регістрах `LOU` та штормів відновлення живлення 500 портів на апаратний UADP порівняно з `Filter-ID` Named ACL і `service-template`.',
      overview:
        'Централізовані `dACL` у Cisco ISE виглядають оманливо просто, доки шафа доступу не переживе збій електроживлення будівлі або інженер не додасть 30-рядковий dACL із `object-group` та операторами TCP `range` на 384-портовий стек Catalyst 9300 StackWise. На відміну від локальних комутаторних `Filter-ID` Named ACL або `TrustSec` SGT, `dACL` запускають додаткові транзакції завантаження RADIUS для кожного унікального хешу, розгортають записи апаратного Security ACL TCAM на кожен привʼязаний інтерфейс/мітку в UADP ASIC (~`5K–6K` записів Security ACL за замовчуванням на C9300 UADP 2.0, якщо не налаштовано `sdm prefer`) і споживають скінченні апаратні регістри Logical Operation Units (`LOU`). Розуміння, коли стандартизувати `Filter-ID` Named ACL або компактні dACL, відокремлює стійку кампусну архітектуру від колапсу TCAM.',
      keyConcepts: [
        {
          term: 'Механіка Security ACL TCAM на Catalyst 9000 та ліміти `sdm prefer`',
          detail:
            'Кожен `dACL`, привʼязаний до автентифікованого порту, програмує Security ACL TCAM (`Security Ingress/Egress IPv4/IPv6`). На Catalyst 9300 UADP 2.0 зі стандартним `sdm prefer` місткість Security ACL становить ~5K–6K записів TCAM (`18K` при `sdm prefer custom` / профілях безпеки; ще менше на `C9200L`!). Перевищення TCAM викликає `%ACLMGR-4-OUT_OF_TCAM` і скидає нові авторизації 802.1X у `Authz Failed`!'
        },
        {
          term: 'Множення через `object-group` та L4-діапазони портів `range` (`LOU`)',
          detail:
            'Один логічний ACE на кшталт `permit tcp object-group USERS object-group SERVERS range 8000 8099` розгортається в `len(USERS) * len(SERVERS)` апаратних масок TCAM І споживає дефіцитні компаратори `LOU` (Logical Operation Unit, ~`64–128` регістрів LOU на ASIC!). Щойно `LOU` закінчуються, IOS-XE розкладає діапазони портів на десятки окремих ACE, миттєво вибухаючи споживанням TCAM.'
        },
        {
          term: 'Унікальні dACL на порт проти кешування спільного хешу та `Filter-ID` (`Attr 11`)',
          detail:
            'В IOS-XE 17.x ідентичні `#ACSACL#` dACL повторно використовують кешовані визначення ACE в IOSd (`show ip access-lists dynamic`) і можуть ділити апаратні мітки TCAM ЛИШЕ коли вони повністю однакові на портах того самого ASIC — однак `20` різних dACL для команд на 8 членах стеку швидко фрагментують мітки. Повернення `Filter-ID = ACL_CORP_DATA` вказує безпосередньо на локально скомпільований Named ACL без другого round-trip RADIUS!'
        },
        {
          term: 'Шторм `AOM` і завантажень RADIUS при відновленні живлення на 500 портах',
          detail:
            'Коли шафа IDF втрачає живлення і 384 кінцеві точки завантажуються одночасно, кожен порт із `dACL` ініціює два обміни RADIUS (`Auth` + `dACL fetch`) плюс паралельне динамічне програмування TCAM через `FED`/`AOM`. Попередньо скомпільовані `Filter-ID` Named ACL, `source template` або `SGT` удвічі скорочують кількість транзакцій RADIUS і згладжують затримки програмування `AOM`.'
        },
        {
          term: 'Подвійний штраф ширини TCAM у dual-stack IPv4 + IPv6',
          detail:
            'Правила IPv6 ACL споживають **2x** ширину запису TCAM порівняно з IPv4 ACL на UADP 2.0/3.0! Розгортання одночасно IPv4 і IPv6 dACL (`ACS:CiscoSecure-Defined-ACL` + IPv6 dACL) на порт утричі збільшує тиск на апаратний TCAM порівняно з доступом лише IPv4.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: структуруйте вибір за трьома рівнями: (1) `dACL` підходить для малих/середніх обʼєктів із `< 10` лаконічних (`< 20` ACE) спільних політик та централізованим керуванням в ISE; (2) `Filter-ID` Named ACL (`RADIUS attr 11`), розгорнутий через Catalyst Center / Ansible, підходить великим стекам `C9200`/`C9300`, яким потрібен мінімальний RADIUS RTT і компактний TCAM; (3) `TrustSec SGT + SGACL` повністю усуває роздування вхідного TCAM на основі IP у масштабі підприємства.',
        'Передумови: виміряйте базове заповнення TCAM через `show platform hardware fed switch active fwd-asic resource tcam utilization` ДО впровадження нових dACL, перевірте узгодженість `sdm prefer` на всіх членах StackWise (`show sdm prefer`) та переконайтеся, що локальні ACL для `Filter-ID` присутні ідентично на 100% комутаторів перед перемиканням профілів ISE.',
        'Обмеження платформи: Catalyst 9200/9200L має суттєво менший TCAM (~`1.5K–3K` записів security ACL залежно від SKU), ніж Catalyst 9300 UADP 2.0 (~`5K` за замовчуванням, до `18K` після тюнінгу) або Catalyst 9300X/9500 (~`18K–32K+`). Крім того, `dACL` не підтримує посилання на локальні `object-group` комутатора, якщо вони явно не розгорнуті в ISE, і не інспектує застосунки L7.',
        'Попередження про операційний ризик: розгортання неперевіреного 80-рядкового dACL з умовами портів `gt`/`lt`/`range` на робочий 8-юнітовий стек Catalyst 9200/9300 може вичерпати апаратні регістри `LOU` та Security ACL TCAM просто посеред робочого дня — заблокувавши кожного наступного користувача при підключенні чи роумінгу (`Authz Failed`), доки TCAM не буде звільнено, а сесії скинуто!',
        'Детермінований відкат: тримайте локальні резервні ACL для `Filter-ID` заздалегідь налаштованими на комутаторах або підготуйте компактний аварійний `dACL` (`< 10` рядків, без L4 `range`). Якщо спрацює `%ACLMGR-4-OUT_OF_TCAM`, негайно перемкніть Authorization Profile в ISE на лаконічний dACL або `Filter-ID` (без діапазонів), виконайте `clear access-session` і переконайтеся, що `tcam utilization` впало нижче `70%`.'
      ],
      cliTitles: [
        'Компактний dACL проти Filter-ID Named ACL та модель перевірки UADP TCAM (симульована модель)',
        'Діагностика вичерпання dACL TCAM / LOU на Catalyst 9300 + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed ... tcam utilization` показує `Security Ingress IPv4` на рівні `99.9%` (`5118/5120`) та `LOU` на `100.0%`, що безпосередньо пояснює `%ACLMGR-4-OUT_OF_TCAM` і `%AUTHMGR-5-FAIL` під час динамічного завантаження `dACL`.',
      comparisonTable: {
        title: 'Примітиви застосування політик ISE: dACL проти Filter-ID проти Service-Template проти SGT',
        headers: ['Метод застосування', 'Раунди обміну RADIUS', 'Ефективність UADP TCAM', 'Модель операційного керування'],
        rows: [
          ['`dACL` (`#ACSACL#`)', '2 (Auth + завантаження ACL)', 'Середньо-низька (розростається на порт/IPv6)', '100% централізовано в ISE GUI; синхронізація ACL не потрібна'],
          ['`Filter-ID` (Named ACL)', '1 (Єдиний `Access-Accept`)', 'Висока (єдиний спільний ACL на комутаторі)', 'Потребує Ansible/CatCenter для синхронізації імен ACL на NAD'],
          ['`interface-template-name`', '1 (Єдиний `Access-Accept`)', 'Висока (локальний шаблон порту)', 'Попередньо розгорнуті макроси на комутаторах; ідеально для типових шаф'],
          ['`TrustSec SGT + SGACL`', '1 (`cts:security-group-tag`)', 'Найвища (лише вихідна матриця SGT)', 'Повністю незалежний від IP; масштабується на великі фабрики']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Половина стеку Catalyst 9300 автентифікується коректно, тоді як нові пристрої на портах `33–48` зазнають збою з `Authorization failed` і `%ACLMGR-4-OUT_OF_TCAM`',
          causes: [
            'Індивідуальні `dACL` на кожен порт з операторами L4-діапазонів `range` та правилами dual-stack IPv4/IPv6 вичерпали Security Ingress TCAM або регістри `LOU` на ASIC 1.'
          ],
          resolution: [
            'Виконайте `show platform hardware fed switch active fwd-asic resource tcam utilization`, щоб підтвердити насичення TCAM/LOU.',
            'Консолідуйте dACL (сумаризуйте підмережі, приберіть оператори портів `range`), переведіть високонавантажені порти на `Filter-ID` або `TrustSec SGT` або змініть `sdm prefer` у вікні обслуговування.'
          ]
        },
        {
          symptom:
            'Після перемикання ISE Authorization Profile з `dACL` на `Filter-ID = ACL_CORP_DATA` усі кінцеві точки зазнають збою авторизації у двох філіальних шафах',
          causes: [
            'На цих двох філіальних комутаторах локально був відсутній `ip access-list extended ACL_CORP_DATA` (або сталася чутлива до регістру описка в імені ACL).'
          ],
          resolution: [
            'Перевірте `show access-lists ACL_CORP_DATA` на кожному цільовому комутаторі через автоматизовані перевірки Ansible/CatCenter перед перемиканням профілів ISE на `Filter-ID`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається всередині апаратного забезпечення ASIC `UADP 2.0` на Catalyst 9300, коли 48 портів завантажують унікальні або багаторядкові `dACL`, порівняно з посиланням на один локальний `Filter-ID` Named ACL?',
          a: 'Унікальні `dACL` на порт змушують `FED`/`AOM` виділяти окремі мітки TCAM та розгортати кожен ACE в `Security Ingress` TCAM (~`5K` записів за замовчуванням на C9300 UADP 2.0). Спільний `Filter-ID` Named ACL компілюється один раз локально на комутаторі (`zero` другого запиту RADIUS) і ощадливо ділить апаратні записи TCAM між портами.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розширення `object-group` та оператори TCP/UDP `range` усередині dACL ISE спричиняють `%ACLMGR-4-OUT_OF_TCAM` або вичерпання `LOU`, навіть коли загальна кількість ACE видається помірною?',
          a: 'Апаратні ASIC містять малий пул регістрів `LOU` (Logical Operation Unit, ~`64–128`) для оцінки операторів `range`, `gt` або `lt` портів TCP/UDP за один такт. Щойно `LOU` насичуються, IOS-XE розгортає кожен діапазон портів у бінарні маски ACE ступенів двійки — помножуючи їх на декартові добутки `object-group` і непомітно вичерпуючи TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому відновлення живлення в будівлі на 500 портах доступу Catalyst може спричинити шторм завантажень `AOM` та багатихвилинні таймаути `AuthZ` при використанні великих dACL замість `Filter-ID` / `SGT`?',
          a: 'Під час одночасного завантаження кожен порт ініціює первинний `Access-Request` ПЛЮС вторинний запит `acs:download-acl` (сплеск PPS RADIUS у `2x`), поки `AOM` ставить у чергу сотні динамічних транзакцій запису TCAM одночасно. `Filter-ID` або `SGT` повністю усувають Крок 2 і різко зменшують навантаження динамічних ACL на `AOM`.',
          difficulty: 'Senior'
        },
        {
          q: 'Які точні команди CLI Catalyst 9300 IOS-XE підтверджують, що саме вичерпання TCAM через `dACL` блокує нові авторизації 802.1X?',
          a: 'Виконайте `show platform hardware fed switch active fwd-asic resource tcam utilization` (перевіряючи відсотки `Security Ingress IPv4/IPv6` та `LOU`), `show platform software fed switch active aom summary` (відстежуючи обʼєкти `Pending-issue` або `Failed`) і `show ip access-lists dynamic` поряд із системним повідомленням `%ACLMGR-4-OUT_OF_TCAM`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняти трафік RADIUS для `dACL` проти `Filter-ID` та виміряти слід у UADP TCAM',
        objectives: [
          'Порівняти кількість пакетів між двоетапним `dACL` та одноетапним `Filter-ID`.',
          'Провести аудит споживання `Security Ingress` TCAM та `LOU` на Catalyst 9300.'
        ],
        steps: [
          'Зафіксуйте базовий стан `show platform hardware fed switch active fwd-asic resource tcam utilization` до привʼязки будь-яких dACL.',
          'Застосуйте `dACL` із кількома діапазонами на тестові порти, перевірте `show ip access-lists dynamic` і занотуйте приріст лічильників `Security Ingress IPv4` та `LOU`.',
          'Замініть `dACL` на локальний `Filter-ID` Named ACL і зафіксуйте зменшення раундів RADIUS у ISE Live Logs.'
        ]
      }
    },
    {
      title: 'dACL vs Named ACL (Filter-ID) vs Service-Template: inżynieria skali UADP TCAM i AOM na Catalyst 9000',
      designBrief:
        'Zapobiegaj błędom `%ACLMGR-4-OUT_OF_TCAM` i burzom pobierania `AOM` na stosach dostępowych Catalyst 9200/9300 — kwantyfikując wpływ `dACL`, iloczynów kartezjańskich `object-group`, rejestrów `LOU` dla zakresów `range` L4 oraz jednoczesnego rozruchu 500 portów po zaniku zasilania na sprzęt ASIC UADP względem `Filter-ID` Named ACL i `service-template`.',
      overview:
        'Scentralizowane `dACL` w Cisco ISE wyglądają zwodniczo prosto, dopóki w szafie dostępowej nie wróci zasilanie po awarii budynku albo inżynier nie doda 30-liniowej listy dACL z `object-group` i operatorami `range` TCP na 384-portowym stosie Catalyst 9300 StackWise. W przeciwieństwie do lokalnych na przełączniku list `Filter-ID` Named ACL czy tagów `TrustSec` SGT, `dACL` wymuszają dodatkowe transakcje pobierania RADIUS dla każdego unikalnego skrótu, rozwijają wpisy sprzętowego Security ACL TCAM per przypięty interfejs/etykieta w ASIC UADP (~`5K–6K` domyślnych wpisów Security ACL na C9300 UADP 2.0 bez strojenia `sdm prefer`) i zużywają ograniczone rejestry Logical Operation Units (`LOU`). Wiedza, kiedy standaryzować `Filter-ID` Named ACL lub zwięzłe dACL, oddziela odporny kampus od zapaści TCAM.',
      keyConcepts: [
        {
          term: 'Mechanika Security ACL TCAM w Catalyst 9000 i limity `sdm prefer`',
          detail:
            'Każdy `dACL` przypisany do uwierzytelnionego portu programuje Security ACL TCAM (`Security Ingress/Egress IPv4/IPv6`). Na Catalyst 9300 UADP 2.0 z domyślnym `sdm prefer` pojemność Security ACL wynosi ~5K–6K wpisów TCAM (`18K` z `sdm prefer custom` / profilami bezpieczeństwa; jeszcze mniej na `C9200L`!). Przekroczenie TCAM wyzwala `%ACLMGR-4-OUT_OF_TCAM` i zrzuca nowe autoryzacje 802.1X do `Authz Failed`!'
        },
        {
          term: 'Iloczyn `object-group` i mnożenie rejestrów L4 `range` (`LOU`)',
          detail:
            'Pojedynczy logiczny wpis ACE typu `permit tcp object-group USERS object-group SERVERS range 8000 8099` rozwija się do `len(USERS) * len(SERVERS)` masek sprzętowych TCAM ORAZ zajmuje deficytowe komparatory `LOU` (Logical Operation Unit, ~`64–128` rejestrów na ASIC!). Po wyczerpaniu `LOU` IOS-XE rozbija zakresy portów na dziesiątki pojedynczych ACE, gwałtownie wysycając TCAM.'
        },
        {
          term: 'Unikalne dACL per port vs współdzielony cache skrótu vs `Filter-ID` (`Attr 11`)',
          detail:
            'W IOS-XE 17.x identyczne listy `#ACSACL#` współdzielą zbuforowane definicje ACE w IOSd (`show ip access-lists dynamic`) i mogą dzielić sprzętowe etykiety TCAM WYŁĄCZNIE wtedy, gdy są identyczne na portach tego samego ASIC — jednak `20` różnych dACL dla zespołów na 8 jednostkach stosu szybko fragmentuje etykiety. Zwrócenie `Filter-ID = ACL_CORP_DATA` wskazuje bezpośrednio lokalną listę Named ACL bez drugiej rundy RADIUS!'
        },
        {
          term: 'Burza `AOM` i pobrań RADIUS po przywróceniu zasilania na 500 portach',
          detail:
            'Gdy szafa IDF odzyskuje zasilanie i 384 końcówki startują naraz, każdy port z `dACL` wyzwala dwie rundy RADIUS (`Auth` + `dACL fetch`) oraz równoległe dynamiczne programowanie TCAM przez `FED`/`AOM`. Wstępnie skompilowane `Filter-ID` Named ACL, `source template` lub `SGT` zmniejszają o połowę liczbę transakcji RADIUS i spłaszczają opóźnienia `AOM`.'
        },
        {
          term: 'Podwójny koszt szerokości TCAM przy dual-stack IPv4 + IPv6',
          detail:
            'Listy IPv6 ACL zajmują **2x** szerokość wpisu TCAM względem IPv4 ACL w układach UADP 2.0/3.0! Wdrożenie jednocześnie dACL IPv4 oraz IPv6 (`ACS:CiscoSecure-Defined-ACL` + IPv6 dACL) per port potraja obciążenie sprzętowego TCAM względem dostępu samego IPv4.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: ustrukturyzuj wybór w trzech poziomach: (1) `dACL` sprawdza się w małych/średnich lokalizacjach z `< 10` zwięzłymi (`< 20` ACE) współdzielonymi politykami przy centralnym zarządzaniu z ISE; (2) `Filter-ID` Named ACL (`RADIUS attr 11`) dystrybuowane przez Catalyst Center / Ansible pasują do dużych stosów `C9200`/`C9300` wymagających minimalnego RTT RADIUS i niskiego śladu TCAM; (3) `TrustSec SGT + SGACL` całkowicie eliminuje puchnięcie wejściowego TCAM opartego na IP w dużej skali.',
        'Warunki wstępne: zmierz bazowe zajęcie TCAM komendą `show platform hardware fed switch active fwd-asic resource tcam utilization` PRZED wdrożeniem nowych dACL, sprawdź spójność `sdm prefer` na każdym członku StackWise (`show sdm prefer`) i upewnij się, że lokalne ACL dla `Filter-ID` istnieją identycznie na 100% przełączników przed zmianą profili ISE.',
        'Ograniczenia platformy: Catalyst 9200/9200L ma drastycznie mniejszy TCAM (~`1.5K–3K` wpisów security ACL zależnie od modelu) niż Catalyst 9300 UADP 2.0 (~`5K` domyślnie, do `18K` po strojeniu) lub Catalyst 9300X/9500 (~`18K–32K+`). Dodatkowo `dACL` nie obsługuje natywnie odwołań do lokalnych `object-group` z przełącznika, jeśli nie są rozwinięte po stronie ISE, i nie analizuje warstwy L7.',
        'Ostrzeżenie o ryzyku operacyjnym: wypchnięcie niesprawdzonego 80-liniowego dACL z warunkami portów `gt`/`lt`/`range` na produkcyjny 8-jednostkowy stos Catalyst 9200/9300 może wyczerpać rejestry `LOU` UADP i Security ACL TCAM w środku dnia roboczego — blokując każdego kolejnego użytkownika przy podłączeniu lub roamingu (`Authz Failed`) do czasu zwolnienia TCAM i wyczyszczenia sesji!',
        'Deterministyczny rollback: utrzymuj lokalne zapasowe ACL dla `Filter-ID` wstępnie wgrane na przełącznikach albo przygotuj zwięzły awaryjny `dACL` (`< 10` linii, zero operatorów `range` L4). Gdy pojawi się `%ACLMGR-4-OUT_OF_TCAM`, natychmiast przełącz Authorization Profile w ISE na zwięzły dACL lub `Filter-ID` (bez zakresów), wykonaj `clear access-session` i sprawdź, czy `tcam utilization` spadło poniżej `70%`.'
      ],
      cliTitles: [
        'Zwięzły dACL vs Filter-ID Named ACL i model audytu UADP TCAM (model symulowany)',
        'Diagnostyka wyczerpania dACL TCAM / LOU na Catalyst 9300 + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed ... tcam utilization` ujawnia `Security Ingress IPv4` na poziomie `99.9%` (`5118/5120`) oraz `LOU` na `100.0%`, bezpośrednio wyjaśniając `%ACLMGR-4-OUT_OF_TCAM` i `%AUTHMGR-5-FAIL` podczas dynamicznego pobierania `dACL`.',
      comparisonTable: {
        title: 'Prymitywy egzekwowania polityk ISE: dACL vs Filter-ID vs Service-Template vs SGT',
        headers: ['Metoda egzekwowania', 'Rundy komunikacji RADIUS', 'Wydajność UADP TCAM', 'Model zarządzania operacyjnego'],
        rows: [
          ['`dACL` (`#ACSACL#`)', '2 (Auth + pobranie ACL)', 'Średnio-niska (rośnie per port/IPv6)', '100% centralnie w ISE GUI; brak potrzeby synchronizacji ACL'],
          ['`Filter-ID` (Named ACL)', '1 (Pojedynczy `Access-Accept`)', 'Wysoka (jeden współdzielony ACL na przełączniku)', 'Wymaga Ansible/CatCenter do utrzymania spójnych nazw ACL na NAD'],
          ['`interface-template-name`', '1 (Pojedynczy `Access-Accept`)', 'Wysoka (lokalny szablon portu)', 'Wstępnie wgrane makra na przełącznikach; idealne dla jednolitych szaf'],
          ['`TrustSec SGT + SGACL`', '1 (`cts:security-group-tag`)', 'Najwyższa (tylko wyjściowa macierz SGT)', 'Całkowicie niezależne od IP; skaluje się na ogromne fabryki']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Połowa stosu Catalyst 9300 uwierzytelnia się poprawnie, podczas gdy nowe końcówki wpinane w porty `33–48` kończą z błędem `Authorization failed` i `%ACLMGR-4-OUT_OF_TCAM`',
          causes: [
            'Indywidualne listy `dACL` per port zawierające operatory zakresów portów `range` L4 oraz reguły dual-stack IPv4/IPv6 wyczerpały Security Ingress TCAM lub rejestry `LOU` na układzie ASIC 1.'
          ],
          resolution: [
            'Uruchom `show platform hardware fed switch active fwd-asic resource tcam utilization`, aby potwierdzić nasycenie TCAM/LOU.',
            'Skonsoliduj dACL (sumaryzuj podsieci, usuń operatory `range`), przenieś porty o dużym wolumenie na `Filter-ID` lub `TrustSec SGT` albo zmień `sdm prefer` w oknie serwisowym.'
          ]
        },
        {
          symptom:
            'Po zmianie ISE Authorization Profile z `dACL` na `Filter-ID = ACL_CORP_DATA` wszystkie końcówki w dwóch szafach oddziałowych nie przechodzą autoryzacji',
          causes: [
            'Na tych dwóch przełącznikach oddziałowych brakowało lokalnego `ip access-list extended ACL_CORP_DATA` (lub wystąpiła literówka uwzględniająca wielkość liter w nazwie ACL).'
          ],
          resolution: [
            'Zweryfikuj `show access-lists ACL_CORP_DATA` na każdym docelowym przełączniku poprzez automatyczną kontrolę zgodności Ansible/CatCenter przed przełączeniem profili ISE na `Filter-ID`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się wewnątrz sprzętu ASIC `UADP 2.0` przełącznika Catalyst 9300, gdy 48 portów pobiera unikalne lub wieloliniowe listy `dACL`, w porównaniu do wskazania jednej lokalnej listy `Filter-ID` Named ACL?',
          a: 'Unikalne listy `dACL` per port zmuszają `FED`/`AOM` do przydzielenia osobnych masek etykiet TCAM i rozwinięcia każdego ACE w `Security Ingress` TCAM (~`5K` wpisów domyślnie w C9300 UADP 2.0). Współdzielony `Filter-ID` Named ACL kompiluje się raz lokalnie na przełączniku (`zero` drugiego pobrania RADIUS) i czysto współdzieli sprzętowe wpisy TCAM między portami.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób rozwinięcia `object-group` i operatory zakresów portów TCP/UDP `range` w listach dACL ISE wywołują `%ACLMGR-4-OUT_OF_TCAM` lub wyczerpanie `LOU` nawet przy skromnej liczbie reguł ACE?',
          a: 'Układy ASIC posiadają niewielką pulę rejestrów `LOU` (Logical Operation Unit, ~`64–128`) do ewaluacji operatorów `range`, `gt` lub `lt` w jednym cyklu. Po wyczerpaniu `LOU` IOS-XE rozwija każdy zakres portów w binarne maski ACE potęg dwójki — mnożone przez iloczyn `object-group`, co po cichu wyczerpuje TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przywrócenie zasilania budynku obejmującego 500 portów dostępowych Catalyst może wywołać burzę pobrań `AOM` i wielominutowe przekroczenia czasu `AuthZ` przy użyciu dużych dACL zamiast `Filter-ID` / `SGT`?',
          a: 'Podczas jednoczesnego rozruchu każdy port inicjuje pierwotny `Access-Request` ORAZ wtórne żądanie `acs:download-acl` (`2x` skok PPS RADIUS), podczas gdy `AOM` kolejkuje jednocześnie setki dynamicznych zapisów w TCAM. `Filter-ID` lub `SGT` całkowicie eliminują Krok 2 i radykalnie ograniczają rotację dynamicznych ACL w `AOM`.',
          difficulty: 'Senior'
        },
        {
          q: 'Które dokładnie polecenia CLI Catalyst 9300 IOS-XE potwierdzają, że wyczerpanie TCAM przez `dACL` blokuje nowe autoryzacje 802.1X?',
          a: 'Uruchom `show platform hardware fed switch active fwd-asic resource tcam utilization` (sprawdzając procent użycia `Security Ingress IPv4/IPv6` oraz `LOU`), `show platform software fed switch active aom summary` (szukając obiektów `Pending-issue` lub `Failed`) oraz `show ip access-lists dynamic` obok logu `%ACLMGR-4-OUT_OF_TCAM`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie ruchu RADIUS `dACL` vs `Filter-ID` oraz pomiar zajętości UADP TCAM',
        objectives: [
          'Zestawić liczbę pakietów między dwuetapowym `dACL` a jednoetapowym `Filter-ID`.',
          'Przeprowadzić audyt zużycia `Security Ingress` TCAM i rejestrów `LOU` na Catalyst 9300.'
        ],
        steps: [
          'Zbierz bazowy odczyt `show platform hardware fed switch active fwd-asic resource tcam utilization` przed przypisaniem jakichkolwiek dACL.',
          'Zastosuj wielozakresowy `dACL` na portach testowych, zbadaj `show ip access-lists dynamic` i zanotuj przyrost liczników `Security Ingress IPv4` oraz `LOU`.',
          'Zastąp `dACL` lokalną listą `Filter-ID` Named ACL i zaobserwuj redukcję rund RADIUS w ISE Live Logs.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ise-exception-policies-emergency-access
  // =========================================================================
  regTopic(
    'cisco',
    'ise-exception-policies-emergency-access',
    {
      title: 'Аварійний доступ ISE, Global/Local Exceptions, карантин ANC і контрольоване керування Break-Glass',
      designBrief:
        'Проектуйте відтворювані процеси break-glass та реагування на інциденти в Cisco ISE 3.4 за допомогою `Global Exceptions`, `Local Exceptions`, карантинних політик `ANC`, обмежених за часом перевизначень `Endpoint Identity Group` та локального відновлення `open`/`local` на комутаторі без перетворення тимчасових обходів на постійний борг безпеки.',
      overview:
        'Під час несподіваного збою контролера домену AD, прострочення сертифіката CA або термінового розгортання керівного принтера до реєстрації в PKI інженери під тиском часто панікують — ламаючи робочі `Policy Sets` або проштовхуючи глобальні `permit any`, про які забувають на роки. Cisco ISE 3.4 надає структуровані зворотні механізми спеціально для аварійного доступу та стримування: **Global Exceptions** і **Local Exceptions** (оцінюються поверх Standard Authorization Rules без зміни базової логіки), **Adaptive Network Control (ANC)** для швидкого карантину/зняття карантину SOC, **обмежені за часом Endpoint Identity Groups** (`Endpoint Purge` автоматично видаляє аварійні MAC-адреси обходу) та відстеження **Change Configuration Audit**.',
      keyConcepts: [
        {
          term: '`Global Exceptions` проти `Local Exceptions` у Policy Sets',
          detail:
            '`Global Exceptions` знаходяться на позиції Rank 0 у КОЖНОМУ Policy Set в ISE — ідеально для кластерного реагування на інциденти (наприклад, правило карантину SOC `ANC` або аварійне `AD_Unreachable_Bypass` під час збою DC). `Local Exceptions` виконуються одразу після Global Exceptions усередині одного Policy Set — зберігаючи межі решти Policy Sets при ізоляції однієї будівлі чи SSID.'
        },
        {
          term: 'Застосування політик Adaptive Network Control (`ANC`) та стійкість',
          detail:
            'Інструменти SOC (через `pxGrid` або ISE OpenAPI/GUI) призначають `ANC Policy` (`Quarantine`, `Shut Down`, `Port Bounce`) конкретному MAC/IP. Оскільки `ANC` записує прапорець безпосередньо в запис кінцевої точки в базі ISE і запускає автоматичний `CoA`, зіставлення `Session:ANCPolicy == Quarantine` у `Global Exception` утримує скомпрометовані хости в карантині після перезавантажень і роумінгу до явного `Cleared`.'
        },
        {
          term: 'Обмежені в часі Identity Groups аварійного обходу (керування `Auto-Purge`)',
          detail:
            'Надаючи аварійний MAC-обхід неонбордованому медичному візку чи серверу постачальника, помістіть MAC до окремої Identity Group `Emergency-MAB-72h` у парі з автоматичною `Endpoint Purge Policy` (`ELAPSED_DAYS >= 3 -> PURGE`), що примусово завершує доступ замість вічного ручного білого списку.'
        },
        {
          term: 'Механізми Break-Glass на комутаторі (`authentication open` і резервна `local` автентифікація)',
          detail:
            'Якщо віддалена філія втрачає водночас WAN і шаблони Critical Auth — або збій TACACS+ загрожує доступу CLI — інженери використовують точковий інтерфейсний `access-session open` (тимчасово пропускає трафік, поки триває автентифікація) або локальний консольний/VTY fallback (`if-authenticated`), суворо привʼязаний до заявок на зміни.'
        },
        {
          term: 'Аудитованість (`Change Configuration Audit` та зворотне зчитування через `REST API`)',
          detail:
            'Кожна активація аварійного правила, зміна стану `ANC` або перевизначення `Endpoint` фіксується в `Operations > Reports > Reports > Audit > Change Configuration Audit` з іменем адміністратора, міткою часу та різницею до/після — дозволяючи автоматичним щоденним перевіркам SIEM сповіщати, щойно аварійний `Global Exception` лишається `Enabled` довше свого TTL.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: протиставте постійну архітектуру політик **шару накладання Break-Glass**: основні Policy Sets залишаються недоторканними та зафіксованими, тоді як `Global Exceptions` (Rank 1: `ANC Quarantine`; Rank 2: попередньо підготовлений у стані `Disabled` перемикач `Emergency_AuthZ_Bypass`) і `Time-Bounded Identity Groups` акуратно поглинають інциденти та атомарно відкочуються.',
        'Передумови: заздалегідь підготуйте (у стані `Disabled`) перевірене правило Local або Global Exception `Emergency_ReadOnly` / `Critical_Bypass` з обмеженим dACL/SGT ДО виникнення збою, налаштуйте правила `Endpoint Purge` для будь-якої групи аварійного обходу та пересилайте логи аудиту ISE (`Change Configuration Audit`) до зовнішньої SIEM.',
        'Обмеження платформи: політики `ANC` привʼязуються суворо за MAC-адресою (запис `Endpoint`), тому рандомізовані MAC-адреси на телефонах iOS/Android уникають довгострокового карантину `ANC`, якщо користувач перемикне Wi-Fi Private Address — для користувацьких пристроїв потрібне блокування облікового запису AD/Entra (`CoA Terminate` + блокування). Також `Global Exceptions` в ISE виконуються при кожній авторизації в кластері; уникайте важких зовнішніх LDAP-запитів усередині Rank-0 Global Exceptions.',
        'Попередження про операційний ризик: розміщення широкого `Emergency_Bypass` `Global Exception` ВИЩЕ за `ANC Quarantine` Global Exception дозволяє інфікованим хостам у карантині втекти з ізоляції під час аварії! Завжди ставте `ANC Quarantine` на позицію 1 у `Global Exceptions` і НІКОЛИ не вмикайте `authentication open` глобально на комутаторах у режимі closed без pre-auth ACL.',
        'Детермінований відкат: перемкніть попередньо підготовлене правило `Emergency_Bypass` Exception назад у `Disabled` (одна правка в ISE Policy Sets) і виконайте `CoA-Reauth` для активних сесій на ураженому NAD/локації, щоб кінцеві точки негайно повторно оцінили Standard Authorization Rules. Видаліть тимчасові записи `Emergency-MAB` вручну або дайте 72-годинному purge прибрати їх.'
      ],
      cliTitles: [
        'Ієрархія Global Exception в ISE, пріоритет ANC і модель обмеженого за часом Purge (симульована модель)',
        'Аварійне точкове перевизначення порту комутатора та перевірка ANC / аудиту + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show access-session details` підтверджує `Access Mode: Open` під час точкового відновлення порту, тоді як `Change Configuration Audit` ISE фіксує точні мітки часу `Disabled -> Enabled -> Disabled` для підготовленого `Global Exception`.',
      comparisonTable: {
        title: 'Порівняння механізмів аварійного доступу та Break-Glass у Cisco ISE',
        headers: ['Механізм', 'Область оцінки', 'Стійкість і термін дії', 'Основна операційна пастка'],
        rows: [
          ['`Global Exceptions`', 'Rank 0 у ВСІХ Policy Sets', 'Ручний перемикач (алерти через SIEM-аудит)', 'Розміщення обходу вище `ANC Quarantine` випускає заражені хости'],
          ['`Local Exceptions`', 'Rank 0 в ОДНОМУ Policy Set', 'Ручний перемикач per Policy Set', 'Забутий після інциденту виняток затіняє стандартні локальні правила'],
          ['`ANC Policy` (`CoA`)', 'Атрибут MAC Endpoint + CoA', 'Зберігається до зняття (`Clear ANC`)', 'Рандомізовані MAC обходять привʼязані до MAC записи ANC'],
          ['`Emergency Identity Group + Purge`', 'Зіставляється в правилах MAB AuthZ', 'Автоматично зникає через TTL `Endpoint Purge`', 'Вимкнений Purge створює постійний борг неавтентифікованих MAC'],
          ['IOS-XE `no access-session closed`', 'Відкритий режим на окремому порту', 'Постійно в конфігурації до відкату', 'Залишення порту в `open` безстроково вимикає контроль NAC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Скомпрометована робоча станція, призначена до `ANC Quarantine` через pxGrid, після повторної автентифікації лишається з повним корпоративним VLAN-доступом',
          causes: [
            'Правило `Global Exception` для `Session:ANCPolicy == Quarantine` було відсутнє чи вимкнене, АБО аварійне `Global Exception` стояло вище за `ANC` у ранзі.',
            'Або не спрацював `dynamic-author` (`CoA`), відклавши застосування до наступної реавтентифікації.'
          ],
          resolution: [
            'Розмістіть `Session:ANCPolicy == Quarantine` на позиції Rank 1 у `Global Exceptions` (вище всіх аварійних обходів) і перевірте `show aaa dynamic-author statistics` на комутаторі.'
          ]
        },
        {
          symptom:
            'Тимчасовий принтер `Emergency-MAB-72h` перестав автентифікуватися через 4 дні просто посеред аудиту лікарні',
          causes: [
            'Автоматичне правило `Endpoint Purge` видалило аварійний MAC згідно з проєктом через 72 години (`ElapsedDays > 3`), оскільки пристрій так і не перенесли до постійної профільованої/802.1X групи.'
          ],
          resolution: [
            'Підтвердьте через звіт аудиту `Operations > Reports > Endpoint Purge`, переведіть принтер на постійно в `Static-Printers` / профільовану групу з посиленим dACL і збережіть 72-годинний контроль purge для справжніх break-glass винятків.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли незапланований збій PKI або AD виводить з ладу корпоративні ноутбуки, чому архітектор має застосувати обмежений `Global Exception` або `Local Exception` в ISE, а не редагувати базові правила Policy Set?',
          a: 'Редагування базових Policy Set або Standard Authorization Rules посеред кризи ризикує порушити порядок умов, видалити складні збіги атрибутів AD і втратити чистий відкат. Попередньо підготовлені (зазвичай `Disabled`) `Global` чи `Local Exceptions` виконуються чисто поверх Standard Rules, не чіпають базові політики, чітко логуються в Audit і відкочуються одним перемикачем.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте карантинні політики `Adaptive Network Control (ANC)` з аварійним обходом через `Static Endpoint Identity Group` — що зберігається після перезавантажень і CoA?',
          a: 'Обидва механізми записують стан у запис ISE `Endpoint` в базі PAN, тож політика переживає збої порту та перезавантаження комутатора. Проте `ANC` автоматично запускає негайний `CoA` (`Quarantine` / `Bounce` / `Shut`) через MnT/PSN для активних сесій і надає стандартизовані команди SOC через `pxGrid`/REST, тоді як переміщення у Static Identity Group вимагає окремого CoA або реавтентифікації.',
          difficulty: 'Senior'
        },
        {
          q: 'Як забезпечити обовʼязкове обмеження часу та аудитованість для аварійних обходів MAB/Exception, щоб тимчасові винятки ніколи не ставали постійним боргом безпеки?',
          a: 'Поєднуйте виділені аварійні Identity Groups з автоматичними правилами `Endpoint Purge` (`ElapsedDays > 3 -> PURGE`), пересилайте логи `Change Configuration Audit` до SIEM з алертингом, коли будь-який `BreakGlass` Exception лишається увімкненим `> 4 годин`, та вимагайте номери заявок в описах і щотижневу звірку.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перемикач `authentication open` на боці комутатора (аварійне перевизначення на порт) НІКОЛИ не можна залишати увімкненим без pre-auth ACL або відстежуваної заявки на зміну?',
          a: 'Зняття `access-session closed` (`authentication open`) дозволяє БУДЬ-ЯКИЙ IP/Ethernet трафік ще до завершення 802.1X або MAB: якщо порт не обмежує суворий pre-auth ACL (`Low-Impact Mode`), зловмисник, висмикнувши пристрій, миттєво отримує необмежений доступ до VLAN без жодної автентифікації в ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Підготувати аудитовані винятки Break-Glass і 72-годинний контроль аварійного Purge',
        objectives: [
          'Безпечно проранжувати `ANC Quarantine` вище попередньо підготовлених `Disabled` аварійних правил.',
          'Перевірити автоматичне завершення терміну дії кінцевої точки через правило `Endpoint Purge`.'
        ],
        steps: [
          'Створіть Rank 1 `Global Exception` для `Session:ANCPolicy == Quarantine` та Rank 2 (`Disabled`) для `BreakGlass_PKI_Outage_Bypass`.',
          'Зімітуйте увімкнення Rank 2, переконайтеся, що стандартні правила `AuthZ` чисто обходяться, тоді як `ANC` досі блокує карантинні хости, потім поверніть Rank 2 у `Disabled`.',
          'Налаштуйте політику `Endpoint Purge` на `Emergency-MAB-72h` (`ElapsedDays > 3`) і перевірте вивід `Change Configuration Audit`.'
        ]
      }
    },
    {
      title: 'Dostęp awaryjny ISE, wyjątki Global/Local, kwarantanna ANC i audytowalne zarządzanie Break-Glass',
      designBrief:
        'Projektuj powtarzalne procedury break-glass i reagowania na incydenty w Cisco ISE 3.4 przy użyciu `Global Exceptions`, `Local Exceptions`, polityk kwarantanny `ANC`, ograniczonych czasowo nadpisań `Endpoint Identity Group` oraz odzyskiwania `open`/`local` na przełączniku bez zamiany tymczasowych obejść w trwały dług bezpieczeństwa.',
      overview:
        'Podczas nieoczekiwanej awarii kontrolera domeny AD, wygaśnięcia certyfikatu CA lub pilnego wdrożenia drukarki zarządu przed zapisem w PKI inżynierowie pod presją często panikują — rozrywając produkcyjne `Policy Sets` lub wprowadzając globalne reguły `permit any`, które zostają zapomniane na lata. Cisco ISE 3.4 dostarcza ustrukturyzowanych, odwracalnych mechanizmów stworzonych specjalnie dla dostępu awaryjnego i izolacji: **Global Exceptions** oraz **Local Exceptions** (ewaluowanych czysto ponad Standard Authorization Rules bez modyfikacji głównej logiki), **Adaptive Network Control (ANC)** do szybkiej kwarantanny SOC, **ograniczonych czasowo Endpoint Identity Groups** (`Endpoint Purge` automatycznie usuwa awaryjne adresy MAC) i śledzenia **Change Configuration Audit**.',
      keyConcepts: [
        {
          term: '`Global Exceptions` vs `Local Exceptions` w Policy Sets',
          detail:
            '`Global Exceptions` znajdują się na pozycji Rank 0 w KAŻDYM Policy Set w ISE — idealne do reakcji na incydenty w całym klastrze (np. reguła kwarantanny SOC `ANC` lub awaryjny `AD_Unreachable_Bypass` podczas awarii DC). `Local Exceptions` wykonują się zaraz po Global Exceptions w obrębie jednego Policy Set — zachowując granice pozostałych Policy Sets przy izolowaniu jednego budynku lub SSID.'
        },
        {
          term: 'Egzekwowanie polityk Adaptive Network Control (`ANC`) i trwałość',
          detail:
            'Narzędzia SOC (przez `pxGrid` lub ISE OpenAPI/GUI) przypisują `ANC Policy` (`Quarantine`, `Shut Down`, `Port Bounce`) do wskazanego MAC/IP. Ponieważ `ANC` zapisuje flagę bezpośrednio w rekordzie punktu końcowego w bazie ISE i wyzwala automatyczny `CoA`, dopasowanie `Session:ANCPolicy == Quarantine` w `Global Exception` utrzymuje zainfekowane hosty w kwarantannie mimo restartów i roamingu aż do jawnego `Cleared`.'
        },
        {
          term: 'Ograniczone czasowo grupy tożsamości awaryjnego obejścia (zarządzanie `Auto-Purge`)',
          detail:
            'Udzielając awaryjnego obejścia MAC niezapisanemu wózkowi medycznemu lub serwerowi dostawcy, umieść MAC w dedykowanej grupie `Emergency-MAB-72h` powiązanej z automatyczną polityką `Endpoint Purge` (`ELAPSED_DAYS >= 3 -> PURGE`), wymuszając automatyczne wygaśnięcie zamiast wiecznych ręcznych białych list.'
        },
        {
          term: 'Break-Glass po stronie przełącznika (`authentication open` i zapasowe uwierzytelnianie `local`)',
          detail:
            'Jeśli zdalny oddział straci równocześnie WAN oraz szablony Critical Auth — lub awaria TACACS+ grozi utratą dostępu CLI — inżynierowie stosują celowane na interfejs `access-session open` (tymczasowo przepuszcza ruch podczas próby uwierzytelnienia) lub lokalny fallback konsoli/VTY (`if-authenticated`), ściśle powiązany ze zgłoszeniami zmian.'
        },
        {
          term: 'Audytowalność (`Change Configuration Audit` i odczyt zwrotny przez `REST API`)',
          detail:
            'Każda aktywacja reguły awaryjnej, zmiana stanu `ANC` lub nadpisanie `Endpoint` zapisuje się w `Operations > Reports > Reports > Audit > Change Configuration Audit` z nazwą administratora, znacznikiem czasu oraz różnicą przed/po — umożliwiając zautomatyzowane codzienne kontrole SIEM alarmujące, gdy awaryjny `Global Exception` pozostaje `Enabled` dłużej niż jego TTL.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zestaw stałą architekturę polityk z **warstwą nakładkową Break-Glass**: główne Policy Sets pozostają nietknięte i zablokowane, podczas gdy `Global Exceptions` (Rank 1: `ANC Quarantine`; Rank 2: wstępnie przygotowany w stanie `Disabled` przełącznik `Emergency_AuthZ_Bypass`) oraz `Time-Bounded Identity Groups` czysto absorbują incydenty i wycofują się atomowo.',
        'Warunki wstępne: przygotuj zawczasu (w stanie `Disabled`) przetestowaną regułę Local lub Global Exception `Emergency_ReadOnly` / `Critical_Bypass` z ograniczonym zakresem dACL/SGT PRZED wystąpieniem awarii, skonfiguruj reguły `Endpoint Purge` dla każdej awaryjnej grupy obejścia i przesyłaj logi audytu ISE (`Change Configuration Audit`) do zewnętrznego SIEM.',
        'Ograniczenia platformy: polityki `ANC` wiążą się ściśle po adresie MAC (rekord `Endpoint`), przez co losowe adresy MAC w telefonach iOS/Android omijają długoterminową kwarantannę `ANC`, jeśli użytkownik przełączy Wi-Fi Private Address — wymuszając dla urządzeń użytkowników blokadę konta AD/Entra (`CoA Terminate` + blokada konta). Ponadto `Global Exceptions` wykonują się przy każdej autoryzacji w klastrze; unikaj ciężkich zapytań o zewnętrzne atrybuty LDAP wewnątrz Rank-0 Global Exceptions.',
        'Ostrzeżenie o ryzyku operacyjnym: umieszczenie szerokiego `Emergency_Bypass` `Global Exception` POWYŻEJ reguły `ANC Quarantine` Global Exception pozwala zainfekowanym hostom z kwarantanny uciec z izolacji podczas awarii! Zawsze ustawiaj `ANC Quarantine` na pozycji 1 w `Global Exceptions` i NIGDY nie stosuj `authentication open` globalnie na przełącznikach w trybie closed bez pre-auth ACL.',
        'Deterministyczny rollback: przełącz wstępnie przygotowaną regułę `Emergency_Bypass` Exception z powrotem na `Disabled` (jedna edycja w ISE Policy Sets) i uruchom `CoA-Reauth` dla aktywnych sesji na dotkniętym NAD/lokalizacji, aby końcówki natychmiast ponownie oceniły Standard Authorization Rules. Usuń tymczasowe wpisy `Emergency-MAB` ręcznie lub pozwól 72-godzinnemu purge na ich usunięcie.'
      ],
      cliTitles: [
        'Hierarchia Global Exception w ISE, priorytet ANC i model ograniczonego czasowo Purge (model symulowany)',
        'Awaryjne nadpisanie pojedynczego portu przełącznika oraz weryfikacja ANC / audytu + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show access-session details` potwierdza `Access Mode: Open` podczas celowanego przywracania portu, natomiast ISE `Change Configuration Audit` rejestruje dokładne znaczniki czasu `Disabled -> Enabled -> Disabled` dla przygotowanego `Global Exception`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów awaryjnych i Break-Glass w Cisco ISE',
        headers: ['Mechanizm', 'Zakres ewaluacji', 'Trwałość i wygasanie', 'Główna pułapka operacyjna'],
        rows: [
          ['`Global Exceptions`', 'Rank 0 we WSZYSTKICH Policy Sets', 'Przełącznik ręczny (alert przez audyt SIEM)', 'Umieszczenie obejścia ponad `ANC Quarantine` wypuszcza zainfekowane hosty'],
          ['`Local Exceptions`', 'Rank 0 w JEDNYM Policy Set', 'Przełącznik ręczny per Policy Set', 'Zapomnienie wyłączenia po incydencie przesłania lokalne reguły standardowe'],
          ['`ANC Policy` (`CoA`)', 'Atrybut MAC Endpoint + CoA', 'Trwa aż do zdjęcia (`Clear ANC`)', 'Losowe adresy MAC rotują poza wpisy ANC powiązane z MAC'],
          ['`Emergency Identity Group + Purge`', 'Dopasowanie w regułach MAB AuthZ', 'Automatyczne wygasanie przez TTL `Endpoint Purge`', 'Wyłączone Purge tworzy trwały dług nieuwierzytelnionych adresów MAC'],
          ['IOS-XE `no access-session closed`', 'Tryb otwarty na jednym porcie', 'Trwałe w konfiguracji aż do wycofania', 'Pozostawienie portu w `open` bezterminowo wyłącza egzekwowanie NAC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Zainfekowana stacja robocza przypisana do `ANC Quarantine` przez pxGrid nadal utrzymuje pełny dostęp do korporacyjnego VLAN po ponownym uwierzytelnieniu',
          causes: [
            'Brakowało lub wyłączono regułę `Global Exception` dopasowującą `Session:ANCPolicy == Quarantine`, ALBO awaryjny `Global Exception` znalazł się wyżej w rankingu niż `ANC`.',
            'Lub `dynamic-author` (`CoA`) nie zadziałał, opóźniając egzekwowanie do kolejnej reautoryzacji.'
          ],
          resolution: [
            'Umieść `Session:ANCPolicy == Quarantine` na pozycji Rank 1 w `Global Exceptions` (powyżej wszelkich obejść awaryjnych) i sprawdź `show aaa dynamic-author statistics` na przełączniku.'
          ]
        },
        {
          symptom:
            'Tymczasowa drukarka `Emergency-MAB-72h` przestała się uwierzytelniać po 4 dniach w samym środku audytu szpitalnego',
          causes: [
            'Zautomatyzowana reguła `Endpoint Purge` usunęła awaryjny MAC zgodnie z projektem po 72 godzinach (`ElapsedDays > 3`), ponieważ urządzenie nigdy nie zostało zmigrowane do stałej grupy profilowanej/802.1X.'
          ],
          resolution: [
            'Potwierdź w raporcie audytu `Operations > Reports > Endpoint Purge`, dodaj drukarkę na stałe do `Static-Printers` / grupy profilowanej ze wzmocnionym dACL i zachowaj 72-godzinne purge wyłącznie dla prawdziwych wyjątków break-glass.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy nieplanowana awaria PKI lub AD odcina korporacyjne laptopy, dlaczego architekt powinien umieścić w ISE celowany `Global Exception` lub `Local Exception` zamiast edytować główne reguły Policy Set?',
          a: 'Edycja głównych Policy Set lub Standard Authorization Rules w środku kryzysu grozi zepsuciem kolejności warunków, skasowaniem złożonych dopasowań atrybutów AD i utratą czystego wycofania. Wstępnie przygotowane (domyślnie `Disabled`) `Global` lub `Local Exceptions` działają czysto ponad regułami standardowymi, pozostawiają rdzeń polityk nietknięty, są wyraźnie rejestrowane w audycie i wycofują się jednym przełącznikiem.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj polityki kwarantanny `Adaptive Network Control (ANC)` z awaryjnym obejściem przez `Static Endpoint Identity Group` — co przetrwa restarty oraz CoA?',
          a: 'Oba rozwiązania zapisują stan w rekordzie ISE `Endpoint` w bazie PAN, więc polityka przetrwa flapy portu i restarty przełącznika. Jednak `ANC` automatycznie wyzwala natychmiastowy `CoA` (`Quarantine` / `Bounce` / `Shut`) przez MnT/PSN dla aktywnych sesji i udostępnia standardowe akcje SOC przez `pxGrid`/REST, podczas gdy przeniesienie do Static Identity Group wymaga osobnego CoA lub ponownego uwierzytelnienia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak wymusić obowiązkowe ograniczenie czasowe oraz audytowalność na awaryjnych obejściach MAB/Exception, aby tymczasowe wyjątki nigdy nie zamieniły się w stały dług bezpieczeństwa?',
          a: 'Powiąż dedykowane awaryjne grupy tożsamości z automatycznymi regułami `Endpoint Purge` (`ElapsedDays > 3 -> PURGE`), przesyłaj logi `Change Configuration Audit` do SIEM wyzwalającego alert zawsze, gdy `BreakGlass` Exception pozostaje włączony `> 4 godziny`, oraz wymagaj numerów zgłoszeń w opisach i cotygodniowego przeglądu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przełącznikowego `authentication open` (awaryjne nadpisanie per port) NIGDY nie wolno zostawiać włączonego bez pre-auth ACL ani śledzonego zgłoszenia zmiany?',
          a: 'Usunięcie `access-session closed` (`authentication open`) przepuszcza DOWOLNY ruch IP/Ethernet jeszcze przed zakończeniem 802.1X lub MAB: jeśli restrykcyjna pre-auth ACL (`Low-Impact Mode`) nie ogranicza portu, atakujący po odpięciu urządzenia uzyskuje natychmiastowy nieograniczony dostęp do VLAN bez żadnego uwierzytelnienia w ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przygotowanie audytowalnych wyjątków Break-Glass i 72-godzinnego zarządzania awaryjnym Purge',
        objectives: [
          'Bezpiecznie uszeregować `ANC Quarantine` powyżej wstępnie przygotowanych `Disabled` reguł awaryjnych.',
          'Zweryfikować automatyczne wygaszanie końcówek za pomocą reguły `Endpoint Purge`.'
        ],
        steps: [
          'Utwórz Rank 1 `Global Exception` dla `Session:ANCPolicy == Quarantine` oraz Rank 2 (`Disabled`) dla `BreakGlass_PKI_Outage_Bypass`.',
          'Zasymuluj włączenie Rank 2, potwierdź czyste ominięcie standardowych reguł `AuthZ` przy jednoczesnym blokowaniu hostów w kwarantannie przez `ANC`, a następnie przywróć Rank 2 do `Disabled`.',
          'Skonfiguruj politykę `Endpoint Purge` dla `Emergency-MAB-72h` (`ElapsedDays > 3`) i sprawdź wynik w `Change Configuration Audit`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ise-cert-renew-zero-outage-rotation
  // =========================================================================
  regTopic(
    'cisco',
    'ise-cert-renew-zero-outage-rotation',
    {
      title: 'Ротація сертифікатів кластера Cisco ISE без простою: послідовність PAN/MnT/PSN, перезапуск Admin і закріплення на клієнтах',
      designBrief:
        'Виконуйте безшовне оновлення сертифікатів у робочих розподілених кластерах Cisco ISE 3.4 (`PAN`, `MnT`, `PSN`, `pxGrid`) — уникаючи штормів перезавантаження `ise-psc` від сертифіката `Admin`, керуючи закріпленням серверних EAP-сертифікатів Apple/Windows і послідовно оновлюючи RadSec/DTLS на PSN без масових розривів.',
      overview:
        'Ротація `System Certificates`, термін дії яких спливає, у багатовузловому кластері Cisco ISE — одна з найризикованіших рутинних операцій у корпоративному NAC. Привʼязка нового сертифіката **Admin** спричиняє автоматичний перезапуск сервера застосунків (`ise-psc` недоступний 5–10 хвилин на цьому вузлі), ротація **EAP Authentication** на інший Issuing Sub-CA може заблокувати клієнтів macOS/iOS/Windows, якщо профілі сапліканта закріплюють старий CN/SAN сервера чи CA, а масова заміна сертифікатів **RADIUS DTLS** (`RadSec`) на всіх PSN одночасно здатна розірвати тунелі всіх комутаторів одразу. Архітектор рівня Principal трактує ротацію сертифікатів ISE як послідовне багатофазне розгортання з попередньо розгорнутими якорями довіри та виведенням PSN у дренаж.',
      keyConcepts: [
        {
          term: 'Привʼязка ролі `Admin` викликає перезапуск застосунку `ise-psc`',
          detail:
            'На відміну від привʼязок `EAP Authentication` чи `Portal` (які швидко перезавантажуються в памʼяті / radiusd), заміна System Certificate **`Admin`** перезапускає весь Java/Tomcat `Application Server` ISE (`ise-psc`) на цьому вузлі — роблячи цей PSN/PAN/MnT недоступним на ~5–10 хвилин. Завжди змінюйте `Admin` по одному вузлу (`Secondary PAN` -> `MnTs` -> дреновані `PSNs` -> `Primary PAN`).'
        },
        {
          term: 'Попереднє розгортання якорів `Trusted Certificates` (`New CA` до `New Leaf`)',
          detail:
            'Якщо нові листові сертифікати ISE (`EAP`, `Admin`, `RadSec`) підписані НОВИМ Issuing Sub-CA (або оновленим Root CA), імпортуйте й довірте новий ланцюжок CA в ISE `Trusted Certificates`, розішліть його через MDM/GPO (`Trusted Root` + `Intermediate CA`) на ВСІ кінцеві точки ТА додайте до пулів `crypto pki trustpoint` Catalyst **за тижні до** привʼязки будь-якого нового листового сертифіката ISE!'
        },
        {
          term: 'Закріплення серверного сертифіката саплікантом (`Windows GPO` / `Apple iOS/macOS`)',
          detail:
            'Профілі 802.1X Apple iOS/macOS (`PayloadCertificateAnchorUUID` + `TLSTrustedServerNames`) та посилені Windows GPO (`Validate server certificate` + регулярний вираз `Connect to these servers`) закріплюють SAN FQDN і довірений CA сертифіката `EAP Authentication` ISE! Зберігайте ідентичні `SAN` FQDN (`psn01.corp.example`, VIP-аліас якщо є) та уникайте переходу з публічного CA DigiCert на недовірений приватний CA без оновлення MDM-профілів.'
        },
        {
          term: 'Поетапний дренаж PSN і заміна `EAP` / `RADIUS DTLS` (RadSec)',
          detail:
            'Виведіть половину ваших PSN із балансувальника RADIUS LB VIP (або дайте `automate-tester` / резервуванню `server-group` Catalyst перевести автентифікацію на резервні PSN), привʼяжіть оновлені сертифікати `EAP Authentication` + `RADIUS DTLS` на дренованих PSN, перевірте `TLS`-рукостискання та відновлення тунелю RadSec на тестовому комутаторі canary, а потім оновіть решту PSN.'
        },
        {
          term: 'Wildcard проти Multi-SAN проти робочого процесу CSR на кожен вузол',
          detail:
            'Найкраща практика генерує індивідуальні CSR для кожного вузла (`Administration > System > Certificates > Certificate Signing Requests`) під точний FQDN вузла (`SAN=DNS:ise-psn01.corp.example`), уникаючи wildcard-сертифікатів для `pxGrid`/`EAP` (суворі правила `RFC 5280` / Apple ATS / RadSec часто відхиляють wildcard або видають попередження) та утримуючи `Admin`, `EAP`, `Portal` і `pxGrid` чітко розділеними або привʼязаними через явні multi-SAN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко викладіть 5-крокову послідовність без простою: (1) розповсюдьте новий ланцюжок CA (`Trusted Certificates` + MDM/GPO + trustpoints Catalyst); (2) згенеруйте індивідуальні CSR на ISE PAN (`Bind to cluster`); (3) привʼяжіть `EAP Authentication` + `Portal` + `RADIUS DTLS` на **одному PSN за раз** (виведеному з LB/пріоритету NAD) і перевірте canary 802.1X + CWA + RadSec; (4) оновіть вузли `pxGrid`; (5) оновіть сертифікат `Admin` по одному вузлу (`PSNs` -> `MnT` -> `Secondary PAN` -> `Primary PAN` останнім!), заклавши 10-хвилинний перезапуск `ise-psc` на вузол.',
        'Передумови: створіть зашифровану резервну копію конфігурації + операційних даних ISE (`Administration > System > Backup & Restore`), перевірте справність реплікації між вузлами (зелений статус на сторінці `Deployment` для всіх вузлів), підтвердьте, що записи `SAN` збігаються з поточними MDM `TLSTrustedServerNames` + Windows GPO `Connect to these servers`, і перевірте таймери відмовостійкості `RADIUS` (`deadtime`, `automate-tester`) на комутаторах.',
        'Обмеження платформи: Cisco ISE вимагає `RSA >= 2048` (або `ECDSA`) із SHA-256+ і терміном дії `<= 398` днів (або `<= 825` / сумісних з Apple <= 398 днів для серверної довіри iOS/macOS — Apple iOS 13+ / macOS 10.15+ **відхиляє** серверні TLS-сертифікати з терміном дії `> 398 днів` або `> 825 днів` залежно від дати випуску, навіть від внутрішнього приватного CA, якщо перевірка `EAP` TLS виконує суворі перевірки ATS; випуск сертифікатів ISE `EAP` / `Portal` на `365–397` днів усуває мовчазні обриви Apple!). Також зауважте, що оновлення `Admin` перериває збереження політик на `PAN`, поки перезапускається `ise-psc`.',
        'Попередження про операційний ризик: одночасна привʼязка нового сертифіката `Admin` на всіх вузлах кластера запускає одночасний перезапуск `ise-psc` усюди — спричиняючи 100% блекаут корпоративної автентифікації та ризик розсинхронізації реплікації між вузлами! Так само оновлення `EAP Authentication` на `730 днів` (`2 роки`) миттєво ламає Wi-Fi для сучасних користувачів Apple iOS/macOS (відхилення листового сертифіката `> 398` / `> 825` днів)!',
        'Детермінований відкат: ніколи не видаляйте старий робочий `System Certificate` до перевірки нового! Зберігайте попередній `System Certificate` у локальному сховищі ISE (`Local Certificates`), доки не пройдуть усі тести; якщо клієнти відхиляють новий `EAP` чи `Portal`, повторно встановіть прапорець ролі `EAP Authentication` / `Portal` на попередньому валідному сертифікаті (`Bind Services`) і підтвердьте миттєве відновлення в Live Logs.'
      ],
      cliTitles: [
        'Runbook оновлення сертифікатів ISE без простою та перевірка сумісності Apple 398 днів (симульована модель)',
        'Моніторинг дренажу PSN, перезапуску застосунку та відновлення RadSec + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show aaa servers` підтверджує чистий дренаж `PSN-02`, поки `PSN-01` обслуговує живий трафік, `show application status ise` фіксує очікуване вікно `initializing` під час заміни сертифіката `Admin` на `PSN-02`, а canary-тестування `EAP-TLS` підтверджує `5200 Succeeded` до повернення в роботу.',
      comparisonTable: {
        title: 'Вплив заміни ролей System Certificate у ISE під час ротації',
        headers: ['Роль сертифіката ISE', 'Викликає перезапуск `ise-psc`?', 'Наслідки для клієнта / NAD при помилці', 'Рекомендований порядок ротації'],
        rows: [
          ['`EAP Authentication`', 'Ні (швидке перезавантаження radiusd)', 'Відкидає всі PEAP/EAP-TLS/TEAP при невірному CA/SAN/398d', 'По одному дренованому PSN; термін `<= 397` днів'],
          ['`Portal` (Guest/BYOD)', 'Ні', 'Попередження TLS у браузері на Captive Portal', 'По одному дренованому PSN; публічний або довірений внутрішній CA'],
          ['`RADIUS DTLS` (RadSec)', 'Ні (скидає RadSec TCP/DTLS)', 'Рве тунелі RadSec для підключених NAD', 'Дренуйте PSN послідовно, щоб комутатори чисто перемикалися'],
          ['`pxGrid`', 'Перезапускає служби pxGrid', 'Перериває потоки контексту до FMC/Stealthwatch/SIEM', 'Переконайтеся, що вузли pxGrid довіряють новому CA перед ротацією'],
          ['`Admin`', 'ТАК (простій ~5–10 хв/вузол)', 'Перериває UI/API/синхронізацію Deployment при перезапуску', 'Суворо ПО ОДНОМУ вузлу за раз; Primary PAN останнім']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після ротації сертифікатів ISE `EAP Authentication` на новий 2-річний сертифікат внутрішнього CA ноутбуки Windows підключаються чисто, але iPhone і MacBook раптово втрачають корпоративний Wi-Fi',
          causes: [
            'Apple iOS/macOS дотримується суворого обмеження максимального терміну дії `398` днів (`<= 825` для застарілих) на серверні сертифікати TLS, АБО `SAN` FQDN нового сертифіката більше не збігається з `TLSTrustedServerNames` у профілі Wi-Fi MDM.'
          ],
          resolution: [
            'Перевипустіть сертифікат ISE `EAP Authentication` із терміном дії `<= 397` днів (стандарт `365` днів) і перевірте точний збіг `SAN` із MDM `TLSTrustedServerNames`.'
          ]
        },
        {
          symptom:
            'Привʼязка нового сертифіката `Admin` на Secondary PAN підвішує синхронізацію вузлів і блокує відмовостійкість PAN',
          causes: [
            'Primary PAN ще не довіряє новому Issuing Sub-CA, що підписав сертифікат `Admin` на Secondary PAN, АБО в `EKU` сертифіката `Admin` бракувало `Client Authentication` (необхідного для взаємної TLS-реплікації між вузлами).'
          ],
          resolution: [
            'Перевірте наявність повного ланцюжка в `Trusted Certificates` з увімкненим `Trust for authentication within ISE` та переконайтеся, що сертифікати `Admin` мають ОБИДВА EKU: `Server Auth` і `Client Auth`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому оновлення чи перепривʼязка System Certificate `Admin` у ISE перезапускає служби застосунку `ise-psc` на цьому вузлі, тоді як ротація `EAP Authentication` цього не робить?',
          a: 'Роль `Admin` захищає базовий сервер застосунків Tomcat/Java `ise-psc`, слухачі ERS/OpenAPI та міжузлові канали реплікації, що вимагає повного перезавантаження сховища ключів JVM (`show application status ise` переводить `ISE Application Server` у `initializing` на ~5–10 хвилин). `EAP Authentication` оновлює лише легкий TLS-контекст протоколу/RADIUS без зупинки основного стеку застосунків ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка точна безпечна послідовність по вузлах для ротації сертифіката `EAP Authentication`, що спливає, у розподіленому кластері ISE 3.4 (`PAN`, `MnT`, `PSN`) без розриву активних клієнтів 802.1X?',
          a: '1) Заздалегідь (за тижні) розповсюдьте новий Root/Sub-CA у ISE `Trusted Certificates` та сховища MDM/GPO кінцевих точок; 2) виведіть у дренаж один PSN (або підмножину) через монітор LB/пріоритет групи RADIUS; 3) привʼяжіть новий сертифікат `EAP` (`<= 397` днів, відповідний SAN) на дренованому PSN і перевірте клієнтом canary; 4) поверніть у роботу та повторюйте послідовно на решті PSN (ніколи одночасно).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ротація сертифіката ISE `EAP Authentication`, підписаного *новим* Sub-CA, може спричинити масові відключення `802.1X` на керованих пристроях Windows, macOS та iOS, навіть коли новому Root CA вже довіряють?',
          a: 'Профілі сапліканта 802.1X у MDM і GPO зазвичай закріплюють ОДНОЧАСНО конкретні імена сервера `SAN` (`TLSTrustedServerNames` / `Connect to these servers`) ТА явні проміжні/кореневі сертифікати-якорі (або застосовують обмеження Apple `<= 398` днів дії TLS). Якщо новий Sub-CA не розгорнуто через MDM, змінився `SAN` або термін дії перевищує `398` днів, кінцеві точки провалюють перевірку сервера та відмовляються надсилати внутрішні облікові дані.',
          difficulty: 'Principal'
        },
        {
          q: 'Як слід спланувати оновлення сертифіката `RADIUS DTLS` (`RadSec`, TCP 2083) між комутаторами Catalyst 9300 і вузлами PSN ISE, щоб комутатори не розірвали всі тунелі RadSec одночасно?',
          a: 'Спершу переконайтеся, що на всіх комутаторах Catalyst встановлено новий trustpoint CA поруч із наявними trustpoints (і в ISE позначено `Trusted: Client Auth & Syslog`); потім оновіть `RADIUS DTLS` на PSN-1, поки комутатори тримають активні резервні зʼєднання RadSec до PSN-2, перевірте відновлення RadSec до PSN-1 через `show aaa servers` і лише після цього оновлюйте PSN-2.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірити ротацію сертифікатів PSN без простою та попередні перевірки Apple 398 днів',
        objectives: [
          'Перевірити обмеження EKU, SAN і терміну дії `System Certificate` до привʼязки.',
          'Зімітувати ротацію дренованого PSN та перевірити безперервність відмовостійкості.'
        ],
        steps: [
          'Перевірте X.509 PEM-сертифікат через `openssl x509 -text`, підтвердивши термін дії `<= 397` днів, EKU `Server Auth + Client Auth` (для `Admin`/RadSec) та точний збіг `SAN` DNS.',
          'Виведіть `PSN-02` з активного пріоритету `aaa group server radius`, переконайтеся, що `PSN-01` обробляє 100% тестових входів, і зімітуйте привʼязку оновленого сертифіката `EAP` на `PSN-02`.',
          'Поверніть `PSN-02` для клієнта canary, підтвердьте `5200 Succeeded` у Live Logs і задокументуйте вікно перезапуску `ise-psc` для фінальної заміни ролі `Admin`.'
        ]
      }
    },
    {
      title: 'Rotacja certyfikatów klastra Cisco ISE bez przestojów: kolejność PAN/MnT/PSN, restart Admin i przypinanie po stronie klientów',
      designBrief:
        'Realizuj bezprzerwowe odnawianie certyfikatów w działających rozproszonych klastrach Cisco ISE 3.4 (`PAN`, `MnT`, `PSN`, `pxGrid`) — unikając burz restartów `ise-psc` wywołanych certyfikatem `Admin`, zarządzając przypinaniem certyfikatów serwera EAP na Apple/Windows oraz sekwencyjnie wymieniając certyfikaty RadSec/DTLS na PSN bez masowego zrywania sesji.',
      overview:
        'Rotacja wygasających `System Certificates` w wielowęzłowym klastrze Cisco ISE należy do najbardziej ryzykownych rutynowych operacji w korporacyjnym NAC. Przypisanie nowego certyfikatu **Admin** wywołuje automatyczny restart serwera aplikacji (`ise-psc` niedostępny przez 5–10 minut na tym węźle), rotacja **EAP Authentication** do innego Issuing Sub-CA może odciąć klientów macOS/iOS/Windows, jeśli profile suplikanta przypinają stary CN/SAN serwera lub CA, a jednoczesna wymiana certyfikatów **RADIUS DTLS** (`RadSec`) na wszystkich PSN może zerwać wszystkie tunele przełączników naraz. Architekt klasy Principal traktuje rotację certyfikatów ISE jako wielofazowe wdrożenie z uprzednim dystrybuowaniem kotwic zaufania i drenowaniem PSN.',
      keyConcepts: [
        {
          term: 'Powiązanie roli `Admin` wyzwala restart aplikacji `ise-psc`',
          detail:
            'W przeciwieństwie do powiązań `EAP Authentication` lub `Portal` (przeładowywanych błyskawicznie w pamięci / radiusd), wymiana System Certificate **`Admin`** restartuje cały serwer aplikacji Java/Tomcat ISE (`ise-psc`) na tym węźle — czyniąc ten PSN/PAN/MnT niedostępnym przez ~5–10 minut. Zawsze rotuj `Admin` po jednym węźle (`Secondary PAN` -> `MnTs` -> zdrenowane `PSNs` -> `Primary PAN`).'
        },
        {
          term: 'Wstępne wdrożenie kotwic `Trusted Certificates` (`New CA` przed `New Leaf`)',
          detail:
            'Jeśli nowe certyfikaty liści ISE (`EAP`, `Admin`, `RadSec`) pochodzą z NOWEGO Issuing Sub-CA (lub odnowionego Root CA), zaimportuj i zaufaj nowemu łańcuchowi CA w ISE `Trusted Certificates`, wypchnij go przez MDM/GPO (`Trusted Root` + `Intermediate CA`) do WSZYSTKICH końcówek ORAZ dodaj do pul `crypto pki trustpoint` na Catalyst **na tygodnie przed** przypisaniem jakiegokolwiek nowego certyfikatu liścia ISE!'
        },
        {
          term: 'Przypinanie certyfikatu serwera przez suplikanta (`Windows GPO` / `Apple iOS/macOS`)',
          detail:
            'Profile 802.1X Apple iOS/macOS (`PayloadCertificateAnchorUUID` + `TLSTrustedServerNames`) oraz utwardzone Windows GPO (`Validate server certificate` + wyrażenie `Connect to these servers`) przypinają FQDN `SAN` i zaufany CA certyfikatu `EAP Authentication` ISE! Zachowaj identyczne `SAN` FQDN (`psn01.corp.example`, ewentualny alias VIP) i unikaj przeskoku z publicznego CA DigiCert na niezaufane prywatne CA bez aktualizacji profili MDM.'
        },
        {
          term: 'Kroczący drenaż PSN oraz wymiana `EAP` / `RADIUS DTLS` (RadSec)',
          detail:
            'Zdrenowuj połowę węzłów PSN z VIP-a LB RADIUS (lub pozwól przełączaniu `automate-tester` / `server-group` Catalyst przekierować ruch na zapasowe PSN), przypnij odnowione certyfikaty `EAP Authentication` + `RADIUS DTLS` na zdrenowanych PSN, zweryfikuj uzgadnianie `TLS` i odbudowę tunelu RadSec na przełączniku testowym canary, a potem zrotuj pozostałe PSN.'
        },
        {
          term: 'Wildcard vs Multi-SAN vs proces CSR per węzeł',
          detail:
            'Najlepsza praktyka generuje osobne żądania CSR dla każdego węzła (`Administration > System > Certificates > Certificate Signing Requests`) dopasowane do dokładnego FQDN węzła (`SAN=DNS:ise-psn01.corp.example`), unikając certyfikatów wildcard dla `pxGrid`/`EAP` (`RFC 5280` / Apple ATS / rygorystyczne reguły SAN RadSec często odrzucają lub ostrzegają przed wildcardami) i utrzymując `Admin`, `EAP`, `Portal` oraz `pxGrid` czysto rozdzielone lub spięte jawnym multi-SAN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw przejrzyście 5-etapową sekwencję bez przestoju: (1) rozprowadź nowy łańcuch CA (`Trusted Certificates` + MDM/GPO + trustpointy Catalyst); (2) wygeneruj CSR per węzeł na ISE PAN (`Bind to cluster`); (3) przypnij `EAP Authentication` + `Portal` + `RADIUS DTLS` na **jednym PSN naraz** (zdrenowanym z LB/priorytetu NAD) i zweryfikuj canary 802.1X + CWA + RadSec; (4) zrotuj węzły `pxGrid`; (5) zrotuj certyfikat `Admin` po jednym węźle (`PSNs` -> `MnT` -> `Secondary PAN` -> `Primary PAN` jako ostatni!), rezerwując 10-minutowe okno restartu `ise-psc` per węzeł.',
        'Warunki wstępne: wykonaj zaszyfrowaną kopię zapasową konfiguracji i danych operacyjnych ISE (`Administration > System > Backup & Restore`), sprawdź stan replikacji między węzłami (zielony status `Deployment` na wszystkich węzłach), potwierdź zgodność wpisów `SAN` z bieżącymi MDM `TLSTrustedServerNames` + Windows GPO `Connect to these servers` oraz zweryfikuj timery przełączania `RADIUS` (`deadtime`, `automate-tester`) na przełącznikach.',
        'Ograniczenia platformy: Cisco ISE wymaga `RSA >= 2048` (lub `ECDSA`) z SHA-256+ oraz ważnością `<= 398` dni (lub `<= 825` / zgodną z Apple <= 398 dni dla zaufania serwera iOS/macOS — Apple iOS 13+ / macOS 10.15+ **odrzuca** serwerowe certyfikaty TLS z okresem ważności `> 398 dni` lub `> 825 dni` zależnie od daty wystawienia, nawet z wewnętrznego prywatnego CA, jeśli walidacja `EAP` TLS uruchamia ścisłe testy ATS; utrzymanie ważności `365–397` dni dla `EAP` / `Portal` eliminuje ciche zrywanie Apple!). Pamiętaj też, że odnowienie `Admin` przerywa zapisywanie polityk na `PAN` podczas restartu `ise-psc`.',
        'Ostrzeżenie o ryzyku operacyjnym: przypisanie nowego certyfikatu `Admin` równocześnie na wszystkich węzłach klastra wyzwala jednoczesny restart `ise-psc` wszędzie — wywołując 100% blackout uwierzytelniania w firmie i ryzyko rozsynchronizowania replikacji między węzłami! Podobnie odnowienie `EAP Authentication` z ważnością `730 dni` (`2 lata`) natychmiast odcina użytkowników Apple iOS/macOS w Wi-Fi (odrzucenie liścia `> 398` / `> 825` dni)!',
        'Deterministyczny rollback: nigdy nie usuwaj starego działającego `System Certificate` przed przetestowaniem nowego! Zachowaj poprzedni `System Certificate` w magazynie lokalnym ISE (`Local Certificates`) aż do pełnej weryfikacji; jeśli klienci odrzucą nowy `EAP` lub `Portal`, zaznacz z powrotem rolę `EAP Authentication` / `Portal` na poprzednim ważnym certyfikacie (`Bind Services`) i potwierdź natychmiastowy powrót w Live Logs.'
      ],
      cliTitles: [
        'Runbook odnowienia certyfikatów ISE bez przestojów i kontrola zgodności Apple 398 dni (model symulowany)',
        'Monitorowanie drenażu PSN, restartu aplikacji i odbudowy RadSec + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show aaa servers` potwierdza czyste zdrenowanie `PSN-02`, podczas gdy `PSN-01` obsługuje ruch produkcyjny, `show application status ise` rejestruje oczekiwane okno `initializing` przy wymianie certyfikatu `Admin` na `PSN-02`, a test canary `EAP-TLS` potwierdza `5200 Succeeded` przed przywróceniem ruchu.',
      comparisonTable: {
        title: 'Wpływ wymiany ról System Certificate w ISE podczas rotacji',
        headers: ['Rola certyfikatu ISE', 'Wyzwala restart `ise-psc`?', 'Skutek błędu dla klienta / NAD', 'Zalecany tryb rotacji'],
        rows: [
          ['`EAP Authentication`', 'Nie (szybkie przeładowanie radiusd)', 'Zrywa wszystkie PEAP/EAP-TLS/TEAP przy złym CA/SAN/398d', 'Po kolei per zdrenowany PSN; ważność `<= 397` dni'],
          ['`Portal` (Guest/BYOD)', 'Nie', 'Ostrzeżenia TLS w przeglądarce na Captive Portal', 'Po kolei per zdrenowany PSN; publiczny lub zaufany wewnętrzny CA'],
          ['`RADIUS DTLS` (RadSec)', 'Nie (resetuje RadSec TCP/DTLS)', 'Zrywa tunele RadSec podłączonych NAD', 'Drenuj PSN sekwencyjnie, aby przełączniki przełączały się płynnie'],
          ['`pxGrid`', 'Restartuje usługi pxGrid', 'Przerywa zasilanie kontekstem FMC/Stealthwatch/SIEM', 'Upewnij się, że peery pxGrid ufają nowemu CA przed rotacją'],
          ['`Admin`', 'TAK (~5–10 min przestoju/węzeł)', 'Przerywa UI/API/synchronizację Deployment przy restarcie', 'Ściśle JEDEN węzeł naraz; Primary PAN na końcu']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po rotacji certyfikatów ISE `EAP Authentication` na nowy 2-letni certyfikat wewnętrznego CA laptopy Windows łączą się bez problemu, lecz iPhone’y i MacBooki nagle rozłączają się z firmowego Wi-Fi',
          causes: [
            'Apple iOS/macOS egzekwuje rygorystyczny limit maksymalnej ważności `398` dni (`<= 825` starsze) dla certyfikatów serwera TLS, LUB `SAN` FQDN nowego certyfikatu nie pasuje już do `TLSTrustedServerNames` w profilu Wi-Fi MDM.'
          ],
          resolution: [
            'Wystaw ponownie certyfikat ISE `EAP Authentication` z ważnością `<= 397` dni (standardowo `365` dni) i zweryfikuj identyczną zgodność `SAN` z MDM `TLSTrustedServerNames`.'
          ]
        },
        {
          symptom:
            'Przypisanie nowego certyfikatu `Admin` na Secondary PAN zawiesza synchronizację węzłów i uniemożliwia przełączenie awaryjne PAN',
          causes: [
            'Primary PAN nie ufa jeszcze nowemu Issuing Sub-CA użytemu do podpisania certyfikatu `Admin` na Secondary PAN, LUB `EKU` certyfikatu `Admin` nie zawierało `Client Authentication` (wymaganego do wzajemnej replikacji TLS między węzłami).'
          ],
          resolution: [
            'Zweryfikuj obecność pełnego łańcucha w `Trusted Certificates` z zaznaczonym `Trust for authentication within ISE` oraz upewnij się, że certyfikaty `Admin` mają OBA EKU: `Server Auth` i `Client Auth`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego odnowienie lub ponowne powiązanie System Certificate `Admin` w ISE restartuje usługi aplikacji `ise-psc` na tym węźle, podczas gdy rotacja `EAP Authentication` nie?',
          a: 'Rola `Admin` zabezpiecza główny serwer aplikacji Tomcat/Java `ise-psc`, nasłuchy ERS/OpenAPI i kanały replikacji między węzłami, co wymusza pełne przeładowanie magazynu kluczy JVM (`show application status ise` zrzuca `ISE Application Server` do `initializing` na ~5–10 minut). `EAP Authentication` aktualizuje wyłącznie lekki kontekst TLS protokołu/RADIUS bez zatrzymywania głównego stosu aplikacji ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest dokładna bezpieczna sekwencja węzeł po węźle dla rotacji wygasającego certyfikatu `EAP Authentication` w rozproszonym klastrze ISE 3.4 (`PAN`, `MnT`, `PSN`) bez przerywania aktywnych sesji 802.1X?',
          a: '1) Wdróż z wyprzedzeniem nowy Root/Sub-CA do ISE `Trusted Certificates` oraz magazynów MDM/GPO na końcówkach; 2) zdrenuj jeden PSN (lub podzbiór) przez monitor LB / priorytet grupy RADIUS; 3) przypnij nowy certyfikat `EAP` (`<= 397` dni, zgodny SAN) na zdrenowanym PSN i sprawdź klientem canary; 4) przywróć do ruchu i powtarzaj sekwencyjnie na pozostałych PSN (nigdy jednocześnie).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego rotacja certyfikatu ISE `EAP Authentication` podpisanego przez *nowe* Sub-CA może wywołać masowe rozłączenia `802.1X` na zarządzanych urządzeniach Windows, macOS i iOS, mimo że nowe Root CA jest zaufane?',
          a: 'Profile suplikanta 802.1X w MDM i GPO rutynowo przypinają ZARÓWNO konkretne nazwy serwera `SAN` (`TLSTrustedServerNames` / `Connect to these servers`), JAK I jawne certyfikaty pośrednie/główne kotwice (lub wymuszają limit Apple `<= 398` dni ważności TLS). Jeśli nowe Sub-CA nie trafiło przez MDM, zmieniło się `SAN` albo ważność przekracza `398` dni, końcówki odrzucają walidację serwera i nie wysyłają poświadczeń wewnętrznych.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zaplanować odnowienie certyfikatu `RADIUS DTLS` (`RadSec`, TCP 2083) między przełącznikami Catalyst 9300 a węzłami PSN ISE, aby przełączniki nie zerwały wszystkich tuneli RadSec naraz?',
          a: 'Najpierw upewnij się, że wszystkie przełączniki Catalyst mają zainstalowany nowy trustpoint CA obok dotychczasowych trustpointów (z zaznaczonym `Trusted: Client Auth & Syslog` w ISE); następnie wymień `RADIUS DTLS` na PSN-1, podczas gdy przełączniki utrzymują aktywne zapasowe połączenia RadSec do PSN-2, potwierdź odbudowę RadSec do PSN-1 w `show aaa servers` i dopiero wtedy zrotuj PSN-2.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja bezprzerwowej rotacji certyfikatów PSN oraz wstępnej kontroli Apple 398 dni',
        objectives: [
          'Sprawdzić ograniczenia EKU, SAN i okresu ważności `System Certificate` przed powiązaniem.',
          'Zasymulować rotację zdrenowanego PSN i potwierdzić ciągłość przełączania awaryjnego.'
        ],
        steps: [
          'Zweryfikuj certyfikat X.509 PEM przez `openssl x509 -text`, potwierdzając ważność `<= 397` dni, EKU `Server Auth + Client Auth` (dla `Admin`/RadSec) oraz dokładne dopasowanie `SAN` DNS.',
          'Zdrenowuj `PSN-02` z aktywnego priorytetu `aaa group server radius`, potwierdź obsługę 100% logowań testowych przez `PSN-01` i zasymuluj przypięcie odnowionego certyfikatu `EAP` na `PSN-02`.',
          'Przywróć `PSN-02` dla klienta canary, zweryfikuj `5200 Succeeded` w Live Logs i udokumentuj okno restartu `ise-psc` pod finalną wymianę roli `Admin`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ise-session-directory-coa-tracking
  // =========================================================================
  regTopic(
    'cisco',
    'ise-session-directory-coa-tracking',
    {
      title: 'Внутрішня будова ISE MnT Session Directory, Audit-Session-ID проти Acct-Session-ID і форензика маршрутизації CoA',
      designBrief:
        'Діагностуйте підступні збої CoA (`503 Session Context Not Found` та `CoA-NAK`), відстежуючи, як каталог `Active Sessions` у вузлі MnT Cisco ISE зшиває `RADIUS Accounting-Start`, `Audit-Session-ID`, `Acct-Session-ID`, `NAS-IP-Address` та ініціацію CoA від PSN до NAD.',
      overview:
        'Коли ISE Profiling, Posture Assessment або SOC `ANC` видає динамічний **Change of Authorization (CoA)** на порт UDP `1700`, рішення починається всередині **Monitoring & Troubleshooting (MnT) Session Directory** у Cisco ISE — а не на комутаторі Catalyst. Якщо `RADIUS Accounting-Start` (`UDP/1813`) так і не дійшов до MnT, або якщо `Audit-Session-ID` (`cisco-avpair`), `Acct-Session-ID`, `Calling-Station-ID` чи `NAS-IP-Address` комутатора змістилися після перемикання чи роумінгу, ISE або не знаходить сесію (`No Active Session Found in MnT`), або надсилає CoA, який комутатор Catalyst відкидає з `CoA-NAK (Error-Cause 503: Session Context Not Found)`.',
      keyConcepts: [
        {
          term: '`Acct-Session-ID` (RFC 2866) проти Cisco `Audit-Session-ID`',
          detail:
            '`Acct-Session-ID` — стандартний атрибут RADIUS для відстеження потоків обліку, тоді як Catalyst IOS-XE / C9800 генерує унікальний 24-символьний шістнадцятковий **`Audit-Session-ID`** (`cisco-avpair="audit-session-id=0AC8320A000000145FA1B2C3"`), що жорстко звʼязує AuthC, AuthZ, Acct і CoA через переходи станів сесії IBNS 2.0 (`dot1x` -> `mab` -> `reauth`) на цьому порту.'
        },
        {
          term: 'Чому `RADIUS Accounting` (`Start` / `Interim` / `Stop`) є обовʼязковим для CoA',
          detail:
            'Сама автентифікація (`UDP/1812`) НЕ заповнює таблицю `Active Sessions` у MnT повним станом сесії! Лише `RADIUS Accounting-Start` (`UDP/1813`) створює/підтверджує живий запис сесії в MnT (`NAS-IP`, `Port`, `Audit-Session-ID`, `Originating PSN`). Без `aaa accounting dot1x default start-stop` MnT лишається сліпим, і CoA (`Posture`, `Profiling`, `ANC`, `Live Sessions -> CoA`) мовчки зазнає збою!'
        },
        {
          term: 'Конвеєр маршрутизації CoA від MnT до PSN (`CoA Source IP` проти `Originating PSN`)',
          detail:
            'Коли адміністратор натискає `CoA` у Live Sessions або Profiler запускає перекласифікацію, MnT знаходить сесію у своєму каталозі `Active Sessions`, визначає **вихідний PSN** (`originating PSN`, якому належить звʼязок із NAD і спільний секрет) та наказує цьому PSN надіслати `UDP/1700` CoA на `NAS-IP-Address` пристрою NAD (`ip radius source-interface`).'
        },
        {
          term: 'Діагностика кодів помилок `CoA-ACK` проти `CoA-NAK` (`406`, `503`, `401`)',
          detail:
            'У виводі IOS-XE `show aaa dynamic-author statistics` або захопленні пакетів: `503 (Session Context Not Found)` означає, що сесія відключилася, перейшла в роумінг або не збіглися `Audit-Session-ID`/`Calling-Station-ID`; `406 (Unsupported Extension)` вказує на непідтримувану команду AV-pair; мовчазні таймаути (нуль ACK/NAK) вказують на відсутність IP клієнта в `aaa server radius dynamic-author`, невірний спільний секрет або блокування UDP `1700` фаєрволом.'
        },
        {
          term: 'Затримка реплікації MnT, «примарні» сесії (Ghost Sessions) і відновлення через `Interim-Update`',
          detail:
            'Якщо комутатор перезавантажився без надсилання `Accounting-Stop`, MnT зберігає застарілі «примарні сесії», доки їх не очистить `Session-Timeout` або цикл очищення MnT (`MnT -> Purge`). Налаштування `aaa accounting update newinfo periodic 1440` (періодичне раз на 24 год + негайні оновлення `newinfo` при вивченні IP/TLV) підтримує точність стану IP/імені користувача в MnT без перевантаження черг обліку PSN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте повний цикл `Auth -> Acct -> MnT -> PSN -> CoA`: (1) комутатор автентифікує порт (`UDP/1812`), генеруючи `Audit-Session-ID`; (2) комутатор надсилає `Accounting-Start` (`UDP/1813`) на ТОЙ САМИЙ PSN, який пересилає syslog/телеметрію колектора MnT на Primary/Secondary MnT; (3) MnT фіксує `{MAC, IP, Audit-Session-ID, Originating-PSN, NAD-IP}`; (4) при спрацюванні CoA MnT маршрутизує команду через Originating PSN на `UDP/1700` із посиланням на `Audit-Session-ID` + `Calling-Station-ID`.',
        'Передумови: налаштуйте `aaa accounting dot1x default start-stop group <GRP>`, `aaa accounting update newinfo periodic 1440`, `ip radius source-interface Loopback0` (гарантуючи, що `NAS-IP-Address` збігається з IP NAD в ISE ТА адресою призначення CoA!) і параметри `radius-server attribute 6 on-for-login-auth` / `attribute 8` / `attribute 25` / `cisco-avpair audit-session-id` за замовчуванням в IOS-XE.',
        'Обмеження платформи: агресивний інтервал `aaa accounting update periodic 5` (кожні 5 хвилин) для 100 000 кінцевих точок генерує `333+` зайвих пакетів Accounting-Interim/сек у PSN і MnT — насичуючи сховище MnT Oracle/Log! Завжди використовуйте `newinfo periodic 1440` (надсилати негайно при зміні IP/Device-Sensor, інакше раз на 24 год) та контролюйте, щоб кількість `Active Sessions` у MnT лишалася в межах сайзингу кластера.',
        'Попередження про операційний ризик: скерування `aaa accounting` до ІНШОЇ серверної групи (`GROUP_B`), ніж `aaa authentication` (`GROUP_A`) — або відсутність `RADIUS Accounting` на бездротовому WLAN `WLC` — призводить до потрапляння `Accounting-Start` на інший PSN (або нікуди), випадково зриваючи CoA для `Posture`, `BYOD` і `Profiling` по всьому кампусу!',
        'Детермінований відкат: збережіть блоки `aaa accounting` та `dynamic-author` Catalyst перед змінами. Якщо виникають шторми CoA або перевантаження обліку MnT, відкоригуйте `periodic 1440` (ніколи не вимикайте `newinfo`, якщо на нього покладається Device Sensor), переконайтеся, що `show aaa dynamic-author statistics` показує `0` невалідних/NAK лічильників, та вручну виконайте `clear access-session` на «примарних» тестових портах.'
      ],
      cliTitles: [
        'Вирівнювання Accounting, Audit-Session-ID і джерела CoA на Catalyst 9300 (симульована модель)',
        'Перевірка Audit-Session-ID, Accounting і лічильників CoA NAK + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show access-session details` зіставляє `Session-ID: 0AC8320A0000019B67401122` (`Audit-Session-ID`) з `Acct-Session-ID`, тоді як `show aaa dynamic-author statistics` ізолює `3` відмови `CoA-NAKs`, спричинені `503 Session Not Found` (застаріла сесія MnT після роумінгу), при `0` невідповідностей секрету.',
      comparisonTable: {
        title: 'Ключі кореляції сесій MnT в ISE та причини відмов CoA',
        headers: ['Ідентифікатор сесії / симптом', 'Де генерується', 'Роль в ISE MnT / CoA', 'Сигнатура збою при поломці'],
        rows: [
          ['`Audit-Session-ID`', 'Catalyst/WLC при старті сесії порту', 'Незмінний ключ, що звʼязує AuthC + AuthZ + Acct + CoA', 'CoA відхиляється (`503`), якщо комутатор перезавантажився або сесію очищено'],
          ['`Acct-Session-ID`', 'RADIUS Accounting на NAD (`RFC 2866`)', 'Корелює пакети `Start`/`Interim`/`Stop`', 'Відсутність `aaa accounting` залишає MnT сліпим (`No CoA`)'],
          ['`NAS-IP-Address`', 'NAD `ip radius source-interface`', 'Цільовий IP, куди PSN шле `UDP/1700` CoA', 'Асиметрія між IP SVI та `Loopback0` призводить до втрати пакетів CoA'],
          ['`Error-Cause 503`', 'Відповідь CoA від NAD (`CoA-NAK`)', 'NAD не зміг знайти відповідний `Audit-Session-ID`', 'Клієнт пішов у роумінг/відключився до приходу CoA; примарна сесія'],
          ['Мовчазний таймаут CoA', 'PSN не отримує жодного `CoA-ACK`/`NAK`', 'PSN повторює 3x UDP/1700, потім логує таймаут', 'IP PSN відсутній у `dynamic-author`, невірний секрет або блок на FW']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'CoA для Posture / Profiling в ISE зазнає збою в Live Logs із повідомленням `No Active Session Found in MnT`, хоча `show access-session` на комутаторі Catalyst показує `Authz Success`',
          causes: [
            'На комутаторі була відсутня команда `aaa accounting dot1x default start-stop group <GRP>` (або вказувала на іншу серверну групу), тому MnT ніколи не отримував `Accounting-Start`.'
          ],
          resolution: [
            'Перевірте `aaa accounting dot1x default start-stop group ISE_PROD_GRP` і `aaa accounting update newinfo periodic 1440` на комутаторі.',
            'Очистьте й повторно автентифікуйте тестовий порт (`clear access-session interface ...`) та переконайтеся, що `Accounting-Start` зʼявляється в ISE `Operations > RADIUS > Live Logs` і `Active Sessions`.'
          ]
        },
        {
          symptom:
            'Спроби `CoA` в ISE завершуються таймаутом без відповіді, а `show aaa dynamic-author statistics` на комутаторі Catalyst нарощує лічильник `Dropped / Unknown Client`',
          causes: [
            'Комутатор довіряє лише VIP-адресі F5/ADC у `aaa server radius dynamic-author` замість кожної окремої фізичної IP-адреси PSN.',
            'Або `ip radius source-interface Loopback0` не збігається з `NAS-IP-Address`, зареєстрованим у ISE `Network Devices`.'
          ],
          resolution: [
            'Додайте ВСІ окремі фізичні IP-адреси PSN до `aaa server radius dynamic-author` із відповідними спільними секретами та підтвердьте, що `UDP/1700` дозволено двосторонньо між PSN та `Loopback0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які різні ролі відіграють `Acct-Session-ID` (`RFC 2866`) та `Audit-Session-ID` (`cisco-avpair`) усередині каталогу `Active Sessions` MnT в ISE під час пошуку сесії для CoA?',
          a: '`Acct-Session-ID` відстежує окремі сегменти RADIUS Accounting за RFC 2866, тоді як `Audit-Session-ID` є унікальним 24-символьним hex-ідентифікатором Cisco, що генерується при старті сесії й звʼязує AuthC, AuthZ, Accounting і CoA через переходи станів IBNS 2.0 (`MAB` -> `802.1X` -> `Reauth`). ISE вкладає `Audit-Session-ID` і `Calling-Station-ID` у запити `UDP/1700` CoA, щоб комутатор оновив точну сесію порту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `CoA` в ISE зазнає збою з `Error-Cause 503 (Session Context Not Found)`, коли вузлу MnT бракує актуальних записів `RADIUS Accounting-Start` від комутатора Catalyst?',
          a: 'Без `Accounting-Start` (або якщо `Accounting-Stop` загубився після роумінгу чи перезавантаження комутатора) MnT зберігає застарілі або неповні ключі сесії (`Audit-Session-ID` / `NAS-IP`). ISE або взагалі не може маршрутизувати CoA (`No Active Session Found`), або надсилає застарілий `Audit-Session-ID` на комутатор, який миттєво відповідає `CoA-NAK Error-Cause 503`.',
          difficulty: 'Senior'
        },
        {
          q: 'У розгортанні з кількома PSN за парою вузлів MnT як ISE визначає, який саме PSN фактично надсилає пакет `UDP/1700` CoA до NAD?',
          a: 'MnT зберігає імʼя хоста `Originating PSN` поруч із кожним записом сесії, створеним пакетом `Accounting-Start`. Коли Profiling, Posture або адміністратор ініціює CoA, MnT доручає саме цьому `Originating PSN` надіслати пакет `UDP/1700` CoA на `NAS-IP-Address` пристрою NAD, гарантуючи, що CoA виходить із PSN, який володіє дійсним спільним секретом NAD.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається з точністю MnT Session Directory та надійністю CoA, коли порт Catalyst 9300 автентифікується через `MAB` без `aaa accounting dot1x default start-stop` або `aaa accounting update newinfo`?',
          a: 'Зверніть увагу, що в IOS-XE команда `aaa accounting dot1x default start-stop` обробляє облік підписників як для `802.1X`, так і для `MAB`! Її пропуск позбавляє MnT пакетів `Accounting-Start` (зриваючи всі CoA та залишаючи `Active Sessions` порожнім), тоді як пропуск `aaa accounting update newinfo` не дає комутаторам Catalyst пересилати щойно вивчені IP клієнтів (`SISF`) і TLV `Device Sensor`, доки не станеться подія автентифікації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставити Audit-Session-ID у MnT та усунути збій `CoA-NAK 503`',
        objectives: [
          'Звірити `Session-ID` (`Audit-Session-ID`) в IOS-XE з каталогом ISE MnT `Active Sessions`.',
          'Зафіксувати лічильники `CoA-ACK` проти `CoA-NAK 503` через `show aaa dynamic-author statistics`.'
        ],
        steps: [
          'Перевірте `aaa accounting dot1x default start-stop` та `aaa accounting update newinfo periodic 1440` на Catalyst 9300.',
          'Автентифікуйте кінцеву точку й порівняйте `Session-ID` із `show access-session details` з `Audit-Session-ID` у ISE Live Logs / Active Sessions.',
          'Надішліть з ISE команду `CoA-Reauth` і переконайтеся, що `CoA-ACKs Sent` зростає в `show aaa dynamic-author statistics`; потім очистьте сесію локально (`clear access-session`) і простежте, як миттєвий застарілий CoA збільшує `NAK Cause 503`.'
        ]
      }
    },
    {
      title: 'Wnętrze ISE MnT Session Directory, Audit-Session-ID vs Acct-Session-ID i kryminalistyka routingu CoA',
      designBrief:
        'Diagnozuj trudne awarie CoA (`503 Session Context Not Found` oraz `CoA-NAK`), śledząc w jaki sposób katalog `Active Sessions` w węźle MnT Cisco ISE zszywa `RADIUS Accounting-Start`, `Audit-Session-ID`, `Acct-Session-ID`, `NAS-IP-Address` oraz inicjację CoA z PSN do NAD.',
      overview:
        'Gdy ISE Profiling, Posture Assessment lub SOC `ANC` wystawia dynamiczne żądanie **Change of Authorization (CoA)** na porcie UDP `1700`, proces decyzyjny rozpoczyna się wewnątrz **Monitoring & Troubleshooting (MnT) Session Directory** w Cisco ISE — a nie na przełączniku Catalyst. Jeśli pakiet `RADIUS Accounting-Start` (`UDP/1813`) nigdy nie dotarł do MnT albo gdy `Audit-Session-ID` (`cisco-avpair`), `Acct-Session-ID`, `Calling-Station-ID` lub `NAS-IP-Address` przełącznika rozjechały się podczas przełączenia lub roamingu, ISE albo nie znajduje sesji (`No Active Session Found in MnT`), albo wysyła CoA odrzucany przez Catalyst komunikatem `CoA-NAK (Error-Cause 503: Session Context Not Found)`.',
      keyConcepts: [
        {
          term: '`Acct-Session-ID` (RFC 2866) vs Cisco `Audit-Session-ID`',
          detail:
            '`Acct-Session-ID` to standardowy atrybut RADIUS śledzący strumienie rozliczeniowe, podczas gdy Catalyst IOS-XE / C9800 generuje unikalny 24-znakowy szesnastkowy **`Audit-Session-ID`** (`cisco-avpair="audit-session-id=0AC8320A000000145FA1B2C3"`), wiążący ściśle AuthC, AuthZ, Acct i CoA poprzez przejścia stanów sesji IBNS 2.0 (`dot1x` -> `mab` -> `reauth`) na tym porcie.'
        },
        {
          term: 'Dlaczego `RADIUS Accounting` (`Start` / `Interim` / `Stop`) jest obowiązkowy dla CoA',
          detail:
            'Samo uwierzytelnianie (`UDP/1812`) NIE zasila tabeli `Active Sessions` w MnT pełnym stanem sesji! Dopiero `RADIUS Accounting-Start` (`UDP/1813`) tworzy/potwierdza aktywny wpis sesji w MnT (`NAS-IP`, `Port`, `Audit-Session-ID`, `Originating PSN`). Bez `aaa accounting dot1x default start-stop` MnT pozostaje ślepy, a CoA (`Posture`, `Profiling`, `ANC`, `Live Sessions -> CoA`) zawodzi po cichu!'
        },
        {
          term: 'Potok routingu CoA MnT-do-PSN (`CoA Source IP` vs `Originating PSN`)',
          detail:
            'Gdy administrator klika `CoA` w Live Sessions lub Profiler wyzwala zmianę klasyfikacji, MnT odszukuje sesję w swoim katalogu `Active Sessions`, identyfikuje **PSN źródłowy** (`originating PSN`, który utrzymuje relację z NAD i wspólny sekret) i zleca temu PSN wysłanie `UDP/1700` CoA na `NAS-IP-Address` urządzenia NAD (`ip radius source-interface`).'
        },
        {
          term: 'Diagnozowanie kodów błędów `CoA-ACK` vs `CoA-NAK` (`406`, `503`, `401`)',
          detail:
            'W statystykach IOS-XE `show aaa dynamic-author statistics` lub zrzutach pakietów: `503 (Session Context Not Found)` oznacza rozłączenie sesji, roaming lub niezgodność `Audit-Session-ID`/`Calling-Station-ID`; `406 (Unsupported Extension)` wskazuje nieobsługiwane polecenie AV-pair; ciche przekroczenia czasu (zero ACK/NAK) wskazują brak IP w `aaa server radius dynamic-author`, zły wspólny sekret lub blokadę UDP `1700` na zaporze.'
        },
        {
          term: 'Opóźnienie replikacji MnT, sesje-duchy (Ghost Sessions) i naprawa przez `Interim-Update`',
          detail:
            'Jeśli przełącznik zrestartuje się bez wysłania `Accounting-Stop`, MnT przechowuje nieaktualne sesje-duchy, dopóki nie usunie ich `Session-Timeout` lub cykl czyszczenia MnT (`MnT -> Purge`). Ustawienie `aaa accounting update newinfo periodic 1440` (okresowo co 24h + natychmiastowe aktualizacje `newinfo` przy poznaniu IP/TLV) utrzymuje aktualność stanu IP/użytkownika w MnT bez przeciążania kolejek rozliczeniowych PSN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź pełną pętlę `Auth -> Acct -> MnT -> PSN -> CoA`: (1) przełącznik uwierzytelnia port (`UDP/1812`), generując `Audit-Session-ID`; (2) przełącznik wysyła `Accounting-Start` (`UDP/1813`) na TEN SAM PSN, który przekazuje telemetrię syslog/kolektora MnT do Primary/Secondary MnT; (3) MnT zapisuje `{MAC, IP, Audit-Session-ID, Originating-PSN, NAD-IP}`; (4) przy wyzwalaczu CoA MnT kieruje polecenie przez Originating PSN na `UDP/1700`, wskazując `Audit-Session-ID` + `Calling-Station-ID`.',
        'Warunki wstępne: skonfiguruj `aaa accounting dot1x default start-stop group <GRP>`, `aaa accounting update newinfo periodic 1440`, `ip radius source-interface Loopback0` (zapewniając zgodność `NAS-IP-Address` z IP NAD w ISE ORAZ celem CoA!) oraz domyślne `radius-server attribute 6 on-for-login-auth` / `attribute 8` / `attribute 25` / `cisco-avpair audit-session-id` w IOS-XE.',
        'Ograniczenia platformy: wysyłanie agresywnego `aaa accounting update periodic 5` (co 5 minut) przy 100 000 końcówek zasypuje PSN i MnT `333+` nadmiarowymi pakietami Accounting-Interim/s — wysycając bazę Oracle/Log w MnT! Zawsze stosuj `newinfo periodic 1440` (wysyłaj natychmiast przy zmianie IP/Device-Sensor, w przeciwnym razie raz na 24h) i pilnuj, by liczba `Active Sessions` MnT mieściła się w limitach rozmiaru klastra.',
        'Ostrzeżenie o ryzyku operacyjnym: skierowanie `aaa accounting` na INNĄ grupę serwerów (`GROUP_B`) niż `aaa authentication` (`GROUP_A`) — lub brak `RADIUS Accounting` na bezprzewodowym WLAN kontrolera `WLC` — powoduje lądowanie `Accounting-Start` na innym PSN (lub nigdzie), losowo zrywając CoA dla `Posture`, `BYOD` i `Profiling` w całym kampusie!',
        'Deterministyczny rollback: zachowaj przed zmianą bloki `aaa accounting` i `dynamic-author` na Catalyst. Jeśli pojawią się burze CoA lub wysycenie rozliczeń w MnT, ustaw `periodic 1440` (nigdy nie wyłączaj `newinfo`, jeśli korzysta z niego Device Sensor), sprawdź czy `show aaa dynamic-author statistics` wykazuje `0` liczników błędnych/NAK i ręcznie wykonaj `clear access-session` na testowych portach z sesjami-duchami.'
      ],
      cliTitles: [
        'Wyrównanie Accounting, Audit-Session-ID i źródła CoA na Catalyst 9300 (model symulowany)',
        'Weryfikacja Audit-Session-ID, Accounting i liczników CoA NAK + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show access-session details` koreluje `Session-ID: 0AC8320A0000019B67401122` (`Audit-Session-ID`) z `Acct-Session-ID`, podczas gdy `show aaa dynamic-author statistics` izoluje `3` odrzucenia `CoA-NAKs` spowodowane `503 Session Not Found` (nieaktualna sesja MnT po roamingu) przy `0` niezgodności sekretu.',
      comparisonTable: {
        title: 'Klucze korelacji sesji ISE MnT i przyczyny błędów CoA',
        headers: ['Identyfikator sesji / objaw', 'Gdzie jest generowany', 'Rola w ISE MnT / CoA', 'Sygnatura awarii po uszkodzeniu'],
        rows: [
          ['`Audit-Session-ID`', 'Catalyst/WLC przy starcie sesji portu', 'Niezmienny klucz spinający AuthC + AuthZ + Acct + CoA', 'CoA odrzucony (`503`), gdy przełącznik się zrestartował lub wyczyszczono sesję'],
          ['`Acct-Session-ID`', 'NAD RADIUS Accounting (`RFC 2866`)', 'Koreluje pakiety `Start`/`Interim`/`Stop`', 'Brak `aaa accounting` pozostawia MnT ślepym (`No CoA`)'],
          ['`NAS-IP-Address`', 'NAD `ip radius source-interface`', 'Docelowy IP, na który PSN wysyła `UDP/1700` CoA', 'Asymetria IP SVI vs `Loopback0` powoduje gubienie pakietów CoA'],
          ['`Error-Cause 503`', 'Odpowiedź CoA z NAD (`CoA-NAK`)', 'NAD nie znalazł pasującego `Audit-Session-ID`', 'Klient przeszedł w roaming/rozłączył się przed CoA; sesja-duch'],
          ['Cichy timeout CoA', 'Brak `CoA-ACK`/`NAK` odebranego przez PSN', 'PSN ponawia 3x UDP/1700, potem loguje timeout', 'Brak IP PSN w `dynamic-author`, błędny sekret lub blokada na zaporze']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'CoA z ISE Posture / Profiling kończy się w Live Logs błędem `No Active Session Found in MnT`, mimo że `show access-session` na przełączniku Catalyst pokazuje `Authz Success`',
          causes: [
            'Na przełączniku brakowało `aaa accounting dot1x default start-stop group <GRP>` (lub wskazywało na inną grupę serwerów), więc MnT nigdy nie odebrał `Accounting-Start`.'
          ],
          resolution: [
            'Zweryfikuj `aaa accounting dot1x default start-stop group ISE_PROD_GRP` oraz `aaa accounting update newinfo periodic 1440` na przełączniku.',
            'Wyczyść i ponownie uwierzytelnij port testowy (`clear access-session interface ...`), potwierdzając pojawienie się `Accounting-Start` w ISE `Operations > RADIUS > Live Logs` i `Active Sessions`.'
          ]
        },
        {
          symptom:
            'Próby `CoA` z ISE przekraczają czas oczekiwania bez odpowiedzi, a `show aaa dynamic-author statistics` na Catalyst zwiększa licznik `Dropped / Unknown Client`',
          causes: [
            'Przełącznik ufa wyłącznie adresowi VIP F5/ADC w `aaa server radius dynamic-author` zamiast każdemu pojedynczemu fizycznemu IP węzłów PSN.',
            'Lub `ip radius source-interface Loopback0` nie zgadza się z `NAS-IP-Address` zarejestrowanym w ISE `Network Devices`.'
          ],
          resolution: [
            'Wymień WSZYSTKIE indywidualne fizyczne IP węzłów PSN pod `aaa server radius dynamic-author` z pasującymi sekretami i potwierdź dwukierunkową przepuszczalność `UDP/1700` między PSN a `Loopback0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie odmienne role pełnią `Acct-Session-ID` (`RFC 2866`) oraz `Audit-Session-ID` (`cisco-avpair`) wewnątrz katalogu `Active Sessions` MnT w ISE podczas wyszukiwania sesji dla CoA?',
          a: '`Acct-Session-ID` śledzi poszczególne segmenty rozliczeń RADIUS zgodnie z RFC 2866, podczas gdy `Audit-Session-ID` jest unikalnym 24-znakowym identyfikatorem hex Cisco generowanym na starcie sesji, wiążącym AuthC, AuthZ, Accounting i CoA poprzez przejścia stanów IBNS 2.0 (`MAB` -> `802.1X` -> `Reauth`). ISE umieszcza `Audit-Session-ID` oraz `Calling-Station-ID` w żądaniach `UDP/1700` CoA, by przełącznik zaktualizował dokładną sesję portu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `CoA` z ISE kończy się błędem `Error-Cause 503 (Session Context Not Found)`, gdy węzeł MnT nie posiada aktualnych rekordów `RADIUS Accounting-Start` z przełącznika Catalyst?',
          a: 'Bez `Accounting-Start` (lub jeśli `Accounting-Stop` zaginął po roamingu/restarcie przełącznika) MnT przechowuje nieaktualne lub niepełne klucze sesji (`Audit-Session-ID` / `NAS-IP`). ISE albo w ogóle nie potrafi wytrasować CoA (`No Active Session Found`), albo wysyła nieaktualny `Audit-Session-ID` do przełącznika, który natychmiast odpowiada `CoA-NAK Error-Cause 503`.',
          difficulty: 'Senior'
        },
        {
          q: 'We wdrożeniu z wieloma węzłami PSN za parą węzłów MnT jak ISE ustala, który dokładnie PSN ma faktycznie wysłać pakiet `UDP/1700` CoA do NAD?',
          a: 'MnT zapisuje nazwę hosta `Originating PSN` przy każdym rekordzie sesji utworzonym przez `Accounting-Start`. Gdy Profiling, Posture lub administrator wyzwala CoA, MnT instruuje dokładnie ten `Originating PSN`, aby wysłał pakiet `UDP/1700` CoA na `NAS-IP-Address` urządzenia NAD — zapewniając wysłanie CoA z PSN posiadającego ważny wspólny sekret NAD.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się z dokładnością MnT Session Directory i niezawodnością CoA, gdy port Catalyst 9300 uwierzytelnia się przez `MAB` bez `aaa accounting dot1x default start-stop` lub `aaa accounting update newinfo`?',
          a: 'Warto zauważyć, że w IOS-XE polecenie `aaa accounting dot1x default start-stop` obsługuje rozliczanie subskrybentów zarówno dla `802.1X`, jak i `MAB`! Jego pominięcie pozbawia MnT pakietów `Accounting-Start` (zrywając wszystkie CoA i pozostawiając puste `Active Sessions`), natomiast brak `aaa accounting update newinfo` blokuje przekazywanie nowo poznanych adresów IP klientów (`SISF`) oraz TLV `Device Sensor` aż do wystąpienia zdarzenia uwierzytelnienia.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Korelacja Audit-Session-ID w MnT oraz diagnostyka błędu `CoA-NAK 503`',
        objectives: [
          'Dopasować `Session-ID` (`Audit-Session-ID`) w IOS-XE do katalogu ISE MnT `Active Sessions`.',
          'Zarejestrować statystyki `CoA-ACK` vs `CoA-NAK 503` przez `show aaa dynamic-author statistics`.'
        ],
        steps: [
          'Zweryfikuj `aaa accounting dot1x default start-stop` i `aaa accounting update newinfo periodic 1440` na przełączniku Catalyst 9300.',
          'Uwierzytelnij końcówkę i porównaj `Session-ID` z `show access-session details` z `Audit-Session-ID` w ISE Live Logs / Active Sessions.',
          'Wywołaj `CoA-Reauth` z ISE i potwierdź wzrost `CoA-ACKs Sent` w `show aaa dynamic-author statistics`; następnie wyczyść sesję lokalnie (`clear access-session`) i zaobserwuj, jak natychmiastowe nieaktualne CoA zwiększa `NAK Cause 503`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. ise-profiling-probes-dhcp-http-snmp
  // =========================================================================
  regTopic(
    'cisco',
    'ise-profiling-probes-dhcp-http-snmp',
    {
      title: 'Інженерія зондів профілювання ISE: DHCP Helper проти SPAN, HTTP, SNMP Trap/Query і конвеєри DNS PTR',
      designBrief:
        'Проектуйте масштабовану пасивну/реактивну телеметрію профілювання в ISE 3.4 — балансуючи DHCP `ip helper-address` проти SPAN і `Device Sensor`, вилучення HTTP `User-Agent`, пастки SNMP Trap (`linkUp` / `mac-notification`) + опитування Query MIB і розвʼязання DNS PTR без перевантаження WAN-каналів чи вузлів PSN.',
      overview:
        'Перш ніж Cisco ISE зможе відрізнити IP-камеру Axis від робочої станції Windows чи принтера етикеток Zebra, його вузли PSN повинні отримати сирі відбитки кінцевих точок через **Profiling Probes** (`Administration > System > Deployment > Profiling Configuration`). Кожен зонд має кардинально різне мережеве навантаження, споживання CPU та характеристики масштабування: пересилання сирих DHCP-пакетів `ip helper-address` із 500 VLAN на чотири центральні PSN помножує широкомовний трафік через WAN у 4 рази та змушує PSN розбирати надлишкові шторми `DHCPREQUEST`, тоді як `SNMP Query` / `Trap` асинхронно опитує MIB комутаторів (`CDP`/`LLDP`/`ARP`), `HTTP` перехоплює браузерний `User-Agent` під час CWA/SPAN, а `DNS` розвʼязує PTR-записи IP-в-імʼя-хоста. Правильний підбір зондів виключає виснаження PSN і забезпечує видимість >98%.',
      keyConcepts: [
        {
          term: 'Зонд DHCP (`ip helper-address` проти `DHCP SPAN` проти `Device Sensor`)',
          detail:
            'Збирає `Option 12` (Hostname), `Option 55` (Parameter Request List — золотий стандарт відбитка ОС!), `Option 60` (Vendor Class ID) і `Option 61` (Client ID). Застарілий `ip helper-address <PSN_IP>` пересилає кожен DHCP-пакет через WAN на PSN (дублюючи трафік на кожен PSN!). Сучасні розгортання Catalyst замінюють цілі helper-address для PSN на **`Device Sensor`** поверх RADIUS Accounting.'
        },
        {
          term: 'Зонд HTTP (перенаправлення порталу проти `SPAN` / `Inline`)',
          detail:
            'Витягує заголовки HTTP `User-Agent` (`Mozilla/5.0 ... iPhone OS 18`, `Zebra Printer`). Коли ISE обслуговує портал Guest/BYOD/Posture (`url-redirect`), PSN бачить заголовки `HTTP` безпосередньо на порту `8443`/`8905`; натомість пасивний HTTP SPAN на магістральних аплінках бачить ЛИШЕ незашифрований порт `80` (`HTTPS` шифрує `User-Agent`!), якщо не поєднаний із SSL-проксі чи потоком pxGrid.'
        },
        {
          term: 'Зонди SNMP Trap (`linkUp` / `mac-notification`) і `SNMP Query`',
          detail:
            'Спрацьовуючи, коли комутатор надсилає SNMP-пастку `linkUp` або `MAC Notification` (або періодично за розкладом опитування), PSN ISE виконує запити SNMPv2c/v3 `GET/WALK` до `CISCO-CDP-MIB`, `LLDP-MIB`, `BRIDGE-MIB` та `IP-MIB`, щоб зібрати рядки сусідів порту (`System Description`) і звʼязки IP-MAC — корисно ЛИШЕ на застарілих комутаторах без Device Sensor.'
        },
        {
          term: 'Зонд DNS (зворотний пошук PTR) і телеметрія `NetFlow` / `pxGrid`',
          detail:
            'Щойно PSN дізнається IP кінцевої точки через DHCP, RADIUS або SNMP, **DNS Probe** виконує зворотний PTR-запит (`in-addr.arpa`) для отримання FQDN (напр., `prn-floor3-hp02.corp.example`) — критично для пристроїв зі статичним IP, які ніколи не надсилають DHCP! `NetFlow` і `pxGrid` (від Catalyst Center / Stealthwatch / MDM) збагачують профілі без додаткового опитування комутаторів.'
        },
        {
          term: 'Глибина черги Profiler на PSN і поширення `Profiler CoA`',
          detail:
            'Лише PSN з увімкненим профілюванням обробляють сирі зонди та публікують оновлення через **ISE Messaging Service** (синхронізація `PAN` / `PSN`). Перевантаження одного PSN сирим `DHCP SPAN` + `NetFlow` + `SNMP` від 50 000 кінцевих точок насичує потоки Java-профайлера, затримуючи тригери `CoA` на хвилини.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: протиставте **Push-on-Auth** (`RADIUS` + `Catalyst Device Sensor` — нуль зайвих пакетів helper у WAN, низьке CPU PSN, зашифровано всередині RadSec/RADIUS) та **позасмугові широкомовні/опитувальні зонди** (`DHCP helper-address`, `DHCP SPAN`, `SNMP Query`). Підкресліть, чому `DHCP Option 55` + `LLDP/CDP` + `DNS PTR` чисто покривають >95% кампусних пристроїв без SPAN.',
        'Передумови: вимкніть невикористовувані зонди на кожному PSN (`NetFlow` та `DHCP SPAN` OFF, якщо до них не підключено виділений SPAN колектора!), налаштуйте прямі та зворотні PTR-зони DNS для підмереж принтерів/IoT зі статичними IP, якщо покладаєтеся на `DNS Probe`, і вирівняйте `RADIUS` + `Device Sensor` перед видаленням старих записів `ip helper-address <PSN>`.',
        'Обмеження платформи: Cisco ISE Best Practices суворо обмежують пропускну здатність сирого `DHCP SPAN` / `HTTP SPAN`, бо глибокий розбір пакетів на `eth0/Gi1` PSN споживає величезне CPU PSN — ніколи не дзеркалюйте магістральні канали `10G+` напряму на PSN ISE! Так само опитування SNMPv3 `AuthPriv` 5000 комутаторів з одного PSN створює значне відставання порівняно з подієвим `Device Sensor`.',
        'Попередження про операційний ризик: наведення `ip helper-address` на 300 кампусних SVI на ЧОТИРИ центральні PSN ISE (`4x` реплікація широкомовних пакетів UDP/67 через WAN!) разом із двома серверами DHCP Infoblox (`6x` копій загалом!) створює масивні ранкові широкомовні DHCP-шторми та здатне перевантажити черги віддаленого WAN або черги профайлера PSN. Крім того, увімкнення `SNMP Query` зі спільними RW-рядками або неавтентифікованим SNMPv2c через недовірені підмережі розкриває MIB комутаторів.',
        'Детермінований відкат: експортуйте шаблони `ip helper-address` для SVI комутаторів та прапорці `Profiling Configuration` PSN ISE перед міграцією зондів. Якщо `Device Sensor` втрачає покриття на застарілій моделі комутатора, повторно увімкніть `ip helper-address <Local_PSN>` на SVI цієї шафи або активуйте `SNMP Query` суворо для цієї застарілої групи NAD.'
      ],
      cliTitles: [
        'Чистий DHCP Helper кампусного SVI + SNMP MAC-Notification Trap (симульована модель)',
        'Аудит матриці зондів PSN ISE та докази профілювання + симульований вивід'
      ],
      expected:
        'Simulated evidence: телеметрія `Deployment > Profiling Configuration` підтверджує, що `RADIUS` (`Device Sensor`) обробляє `18,420` кінцевих точок (`94%+`), тоді як `SNMP` і `DHCP` helpers залишаються суворо обмеженими застарілими шафами, а `NetFlow/SPAN` вимкнено.',
      comparisonTable: {
        title: 'Зонди профілювання Cisco ISE 3.4: транспорт, навантаження та оптимальне розміщення',
        headers: ['Зонд ISE', 'Ключові зібрані атрибути', 'Навантаження на PSN / мережу', 'Рекомендоване бойове застосування'],
        rows: [
          ['`RADIUS` (`Device Sensor`)', 'DHCP Opt 55/60/12, CDP, LLDP, mDNS', 'Найнижче (іде всередині RADIUS Acct)', 'Основний вибір для всіх майданчиків Catalyst 9000 / C9800'],
          ['`DHCP` (`ip helper-address`)', 'Сирі DHCP `Opt 55`, `Opt 60`, `Opt 12`', 'Високе при вказанні на кілька центральних PSN', 'ЛИШЕ для старих комутаторів без `Device Sensor`'],
          ['`HTTP` (Portal проти `SPAN`)', 'Рядок ОС/браузера HTTP `User-Agent`', 'Низьке на Portal; дуже високе на магістральному SPAN', 'Тримайте активним для Portal CWA/BYOD; уникайте core SPAN'],
          ['`SNMP Trap & Query`', 'MIB `CDP`/`LLDP`/`ARP` по `linkUp`/MAC', 'Середнє (PSN активно опитує комутатори)', 'Старі комутатори доступу без push через RADIUS sensor'],
          ['`DNS` (зворотний PTR)', 'Імена хостів статичних IP (`in-addr.arpa`)', 'Низьке (асинхронні запити UDP/53)', 'Критично для принтерів, ДБЖ та контролерів HVAC зі статичним IP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'CPU на PSN підстрибує вище `85%` о 08:30 ранку, а CoA профілювання запізнюються на `4–6` хвилин у філіях кампусу',
          causes: [
            'Кожен кампусний SVI досі вказує `ip helper-address` на всі 4 центральні PSN одночасно поряд із `Device Sensor` та невикористовуваними зондами `SPAN`, учетверо дублюючи розбір DHCP під час ранкового завантаження.'
          ],
          resolution: [
            'Переконайтеся, що шафи Catalyst 9000 успішно заповнюють атрибути `Device Sensor` через `RADIUS`, потім приберіть надлишкові записи `ip helper-address` для PSN із SVI та вимкніть непотрібні зонди `SPAN`/`NetFlow`.'
          ]
        },
        {
          symptom:
            'Мережеві принтери зі статичним IP ніколи не надсилають DHCP-пакети й лишаються `Unknown` навіть після запуску зондів `RADIUS` і `SNMP`',
          causes: [
            'Пристрої зі статичним IP не випромінюють DHCP Option 55/60; зонд зворотного пошуку `DNS` в ISE був вимкнений або у внутрішньому DNS бракувало `PTR`-записів для підмережі принтерів.'
          ],
          resolution: [
            'Увімкніть зонд `DNS` на PSN, заповніть зворотні `PTR`-записи (`prn-*.corp.example`) і доповніть `LLDP`/`CDP` або портовими зондами `NMAP` (`9100`/`161`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому налаштування `ip helper-address` на чотири центральні PSN ISE на кожному кампусному SVI може перевантажити канали WAN і черги профілювання PSN під час ранкового шторму завантажень?',
          a: 'Cisco IOS-XE дублює кожен клієнтський DHCP-широкомовний пакет (`Discover`/`Request`/`Inform`) як окремий юнікаст-пакет на КОЖЕН налаштований `ip helper-address`. За 4 центральних PSN плюс 2 сервери DHCP кожне завантаження породжує `6x` пакетів UDP через WAN — вичерпуючи черги WAN і змушуючи кожен PSN розбирати однакові дублікати кадрів DHCP (`Device Sensor` усуває це, передаючи розібрані TLV один раз через RADIUS Accounting).',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте зондування `DHCP SPAN`, пересилання `ip helper-address` та облік RADIUS `Device Sensor` на Catalyst — коли кожен підхід виправданий?',
          a: '`Device Sensor` — золотий стандарт на Catalyst 9000/IOS-XE, оскільки витягує DHCP, CDP і LLDP TLV прямо на межі доступу без дублювання SPAN чи helper. `ip helper-address` підходить старим комутаторам без Device Sensor із локалізованим DDI/VLAN. `DHCP SPAN` — крайній застарілий обхідний шлях, коли комутатори сторонніх вендорів не можуть пересилати helpers або RADIUS TLV.',
          difficulty: 'Senior'
        },
        {
          q: 'Як співпрацюють зонди ISE `SNMP Trap` (`linkUp` / `mac-notification`) та `SNMP Query` для ідентифікації безголових пристроїв і чому сучасні проєкти Zero-Trust мінімізують опитування SNMPv2c/v3?',
          a: 'Коли на порту комутатора піднімається лінк або вивчається MAC, він надсилає SNMP-пастку на PSN, спонукаючи зонд `SNMP Query` ISE обійти `BRIDGE-MIB`, `CDP`, `LLDP` і таблиці ARP для визначення пристрою. Сучасні архітектури мінімізують опитування SNMP, бо опитування тисяч комутаторів розкриває широкі облікові дані керування MIB, додає затримки й повністю замінюється реальним часом `Device Sensor` + `pxGrid`.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли зонд зворотного пошуку `DNS` в ISE дає критичну цінність для класифікації, а коли застаріле кешування PTR спричиняє хибні профілі?',
          a: 'Для пристроїв зі статичним IP (контролери `BMS`, ДБЖ, мережеві принтери), які ніколи не надсилають DHCP `Option 55/60`, DNS `PTR`-запит одразу розкриває шаблон найменування (`ups-bldg2.corp.example`). Проте, якщо оренда DHCP швидко перевикористовує IP без очищення `DDNS` чи оновлення PTR, зворотні запити повертають імʼя попереднього хоста — отруюючи динамічні профілі, якщо не поєднувати з перевірками `DHCP`/`LLDP`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Провести аудит сліду зондів профілювання ISE та прибрати надлишкові DHCP Helpers на SVI',
        objectives: [
          'Порівняти потік пакетів на PSN між `ip helper-address` на SVI та `Device Sensor`.',
          'Безпечно увімкнути профілювання DNS PTR для пристроїв зі статичним IP.'
        ],
        steps: [
          'Переконайтеся, що зонд `RADIUS` увімкнений на PSN ISE та атрибути `Device Sensor` заповнюються в `Context Visibility -> Endpoints`.',
          'Приберіть тестові записи PSN `ip helper-address` із SVI Catalyst, залишивши сервери DDI DHCP, оновіть оренду кінцевої точки й підтвердьте, що `DHCP Option 55` досі надходить через `RADIUS Accounting`.',
          'Протестуйте кінцеву точку зі статичним IP і коректним зворотним записом `PTR` (`prn-lab01.corp.example`) та переконайтеся, що зонд `DNS` заповнює `host-name` у Context Visibility.'
        ]
      }
    },
    {
      title: 'Inżynieria sond profilowania ISE: DHCP Helper vs SPAN, HTTP, SNMP Trap/Query oraz potoki DNS PTR',
      designBrief:
        'Projektuj skalowalną pasywno-reaktywną telemetrię profilowania w ISE 3.4 — równoważąc DHCP `ip helper-address` vs SPAN vs `Device Sensor`, ekstrakcję HTTP `User-Agent`, pułapki SNMP Trap (`linkUp` / `mac-notification`) + odpytywanie Query MIB i rozwiązywanie DNS PTR bez zalewania łączy WAN ani węzłów PSN.',
      overview:
        'Zanim Cisco ISE odróżni kamerę IP Axis od stacji roboczej Windows czy drukarki etykiet Zebra, węzły PSN muszą wchłonąć surowe odciski końcówek przez **Profiling Probes** (`Administration > System > Deployment > Profiling Configuration`). Każda sonda ma diametralnie różny koszt sieciowy, CPU i skalowalności: przekazywanie surowych pakietów DHCP przez `ip helper-address` z 500 VLAN-ów na cztery centralne PSN mnoży ruch rozgłoszeniowy przez WAN 4-krotnie i zmusza PSN do parsowania nadmiarowych burz `DHCPREQUEST`, podczas gdy `SNMP Query` / `Trap` asynchronicznie odpytuje MIB przełączników (`CDP`/`LLDP`/`ARP`), `HTTP` przechwytuje `User-Agent` przeglądarki przy CWA/SPAN, a `DNS` rozwiązuje rekordy PTR IP-do-nazwy-hosta. Właściwy dobór sond eliminuje wysycenie PSN i zapewnia widoczność >98%.',
      keyConcepts: [
        {
          term: 'Sonda DHCP (`ip helper-address` vs `DHCP SPAN` vs `Device Sensor`)',
          detail:
            'Zbiera `Option 12` (Hostname), `Option 55` (Parameter Request List — złoty standard odcisku OS!), `Option 60` (Vendor Class ID) i `Option 61` (Client ID). Starszy `ip helper-address <PSN_IP>` przesyła każdy pakiet DHCP przez WAN do PSN (duplikując ruch per PSN!). Nowoczesne wdrożenia Catalyst zastępują adresy PSN w helper-address mechanizmem **`Device Sensor`** w RADIUS Accounting.'
        },
        {
          term: 'Sonda HTTP (przekierowanie portalu vs `SPAN` / `Inline`)',
          detail:
            'Wydobywa nagłówki HTTP `User-Agent` (`Mozilla/5.0 ... iPhone OS 18`, `Zebra Printer`). Gdy ISE serwuje portal Guest/BYOD/Posture (`url-redirect`), PSN widzi nagłówki `HTTP` bezpośrednio na porcie `8443`/`8905`; natomiast pasywny HTTP SPAN na uplinkach rdzeniowych widzi WYŁĄCZNIE nieszyfrowany port `80` (`HTTPS` szyfruje `User-Agent`!), chyba że współpracuje z SSL proxy lub zasilaniem pxGrid.'
        },
        {
          term: 'Sondy SNMP Trap (`linkUp` / `mac-notification`) oraz `SNMP Query`',
          detail:
            'Wyzwalany, gdy przełącznik wyśle pułapkę SNMP `linkUp` lub `MAC Notification` (lub okresowo przy odpytywaniu), węzeł PSN ISE wykonuje zapytania SNMPv2c/v3 `GET/WALK` do `CISCO-CDP-MIB`, `LLDP-MIB`, `BRIDGE-MIB` i `IP-MIB`, aby zebrać opisy sąsiadów portu (`System Description`) oraz powiązania IP-MAC — przydatne WYŁĄCZNIE na starszych przełącznikach bez Device Sensor.'
        },
        {
          term: 'Sonda DNS (odwrotny lookup PTR) i telemetria `NetFlow` / `pxGrid`',
          detail:
            'Gdy PSN pozna IP końcówki z DHCP, RADIUS lub SNMP, **DNS Probe** wykonuje odwrotne zapytanie PTR (`in-addr.arpa`) o FQDN (np. `prn-floor3-hp02.corp.example`) — kluczowe dla urządzeń ze statycznym IP, które nigdy nie wysyłają DHCP! `NetFlow` i `pxGrid` (z Catalyst Center / Stealthwatch / MDM) wzbogacają profile bez dodatkowego odpytywania przełączników.'
        },
        {
          term: 'Głębokość kolejki Profilera na PSN i propagacja `Profiler CoA`',
          detail:
            'Tylko PSN włączone do profilowania przetwarzają surowe sondy i publikują aktualizacje przez **ISE Messaging Service** (synchronizacja `PAN` / `PSN`). Przeciążenie jednego PSN surowym `DHCP SPAN` + `NetFlow` + `SNMP` dla 50 000 końcówek wysyca wątki Java profilera, opóźniając wyzwalacze `CoA` o całe minuty.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zestaw **Push-on-Auth** (`RADIUS` + `Catalyst Device Sensor` — zero nadmiarowych pakietów helper w WAN, niskie CPU PSN, szyfrowanie wewnątrz RadSec/RADIUS) z **poza-pasmowymi sondami rozgłoszeniowymi/odpytującymi** (`DHCP helper-address`, `DHCP SPAN`, `SNMP Query`). Wyjaśnij, dlaczego `DHCP Option 55` + `LLDP/CDP` + `DNS PTR` pokrywają czysto >95% końcówek kampusu bez SPAN.',
        'Warunki wstępne: wyłącz nieużywane sondy na każdym PSN (`NetFlow` i `DHCP SPAN` OFF, jeśli nie podłączono dedykowanego kolektora SPAN!), skonfiguruj strefy forward i reverse PTR DNS dla podsieci drukarek/IoT ze statycznym IP przy użyciu `DNS Probe` oraz wyrównaj `RADIUS` + `Device Sensor` przed usunięciem starszych wpisów `ip helper-address <PSN>`.',
        'Ograniczenia platformy: Cisco ISE Best Practices ściśle ograniczają przepustowość surowego `DHCP SPAN` / `HTTP SPAN`, ponieważ głębokie parsowanie pakietów na `eth0/Gi1` PSN zużywa potężne zasoby CPU PSN — nigdy nie lustruj trunków rdzeniowych `10G+` bezpośrednio do PSN ISE! Podobnie odpytywanie SNMPv3 `AuthPriv` 5000 przełączników z jednego PSN tworzy duże opóźnienia w porównaniu ze zdarzeniowym `Device Sensor`.',
        'Ostrzeżenie o ryzyku operacyjnym: wskazanie `ip helper-address` na 300 interfejsach SVI do CZTERECH centralnych PSN ISE (`4x` replikacja broadcastów UDP/67 przez WAN!) obok dwóch serwerów DHCP Infoblox (`6x` kopii łącznie!) wywołuje potężne poranne burze rozgłoszeniowe DHCP i potrafi wysycić kolejki odległych łącz WAN lub kolejki profilera PSN. Dodatkowo włączenie `SNMP Query` ze współdzielonymi ciągami RW lub nieuwierzytelnionym SNMPv2c przez niezaufane podsieci naraża MIB przełączników.',
        'Deterministyczny rollback: wyeksportuj szablony `ip helper-address` interfejsów SVI przełączników oraz pola wyboru `Profiling Configuration` PSN ISE przed migracją sond. Jeśli `Device Sensor` utraci pokrycie na starszym modelu przełącznika, przywróć `ip helper-address <Local_PSN>` na SVI tej szafy lub włącz `SNMP Query` ograniczone ściśle do tej starszej grupy NAD.'
      ],
      cliTitles: [
        'Czysty DHCP Helper na SVI kampusu + SNMP MAC-Notification Trap (model symulowany)',
        'Audyt macierzy sond PSN ISE i dowody profilowania + symulowany wynik'
      ],
      expected:
        'Simulated evidence: telemetria `Deployment > Profiling Configuration` potwierdza, że `RADIUS` (`Device Sensor`) obsługuje `18,420` końcówek (`94%+`), podczas gdy `SNMP` i helpery `DHCP` pozostają ściśle ograniczone do starszych szaf, a `NetFlow/SPAN` pozostaje wyłączone.',
      comparisonTable: {
        title: 'Sondy profilowania Cisco ISE 3.4: transport, narzut i najlepsze zastosowanie',
        headers: ['Sonda ISE', 'Kluczowe zbierane atrybuty', 'Narzut na PSN / sieć', 'Zalecane użycie produkcyjne'],
        rows: [
          ['`RADIUS` (`Device Sensor`)', 'DHCP Opt 55/60/12, CDP, LLDP, mDNS', 'Najniższy (w pakietach RADIUS Acct)', 'Podstawowy wybór dla wszystkich lokalizacji Catalyst 9000 / C9800'],
          ['`DHCP` (`ip helper-address`)', 'Surowe DHCP `Opt 55`, `Opt 60`, `Opt 12`', 'Wysoki przy wskazaniu na wiele centralnych PSN', 'WYŁĄCZNIE starsze przełączniki bez `Device Sensor`'],
          ['`HTTP` (Portal vs `SPAN`)', 'Ciąg OS/przeglądarki HTTP `User-Agent`', 'Niski na Portalu; bardzo wysoki na SPAN rdzenia', 'Utrzymuj aktywne dla Portal CWA/BYOD; unikaj core SPAN'],
          ['`SNMP Trap & Query`', 'MIB `CDP`/`LLDP`/`ARP` przy `linkUp`/MAC', 'Średni (PSN aktywnie odpytuje przełączniki)', 'Starsze przełączniki dostępowe bez pushu sensora RADIUS'],
          ['`DNS` (odwrotny PTR)', 'Nazwy hostów statycznych IP (`in-addr.arpa`)', 'Niski (asynchroniczne zapytania UDP/53)', 'Niezbędne dla statycznych drukarek, UPS i sterowników HVAC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'CPU węzła PSN skacze powyżej `85%` o 08:30 rano, a CoA profilowania spóźniają się o `4–6` minut w oddziałach kampusu',
          causes: [
            'Każdy SVI kampusu nadal kieruje `ip helper-address` do wszystkich 4 centralnych PSN naraz obok `Device Sensor` i nieużywanych sond `SPAN`, poczwórnie powielając parsowanie pakietów DHCP przy porannym rozruchu.'
          ],
          resolution: [
            'Potwierdź, że szafy Catalyst 9000 poprawnie zasilają atrybuty `Device Sensor` przez `RADIUS`, a następnie usuń nadmiarowe wpisy `ip helper-address` dla PSN z SVI i wyłącz zbędne sondy `SPAN`/`NetFlow`.'
          ]
        },
        {
          symptom:
            'Drukarki sieciowe ze statycznym IP nigdy nie wysyłają pakietów DHCP i pozostają `Unknown` nawet po działaniu sond `RADIUS` i `SNMP`',
          causes: [
            'Końcówki ze statycznym IP nie wysyłają DHCP Option 55/60; sonda odwrotnego wyszukiwania `DNS` w ISE była wyłączona lub w wewnętrznym DNS brakowało rekordów `PTR` dla podsieci drukarek.'
          ],
          resolution: [
            'Włącz sondę `DNS` na PSN, uzupełnij odwrotne rekordy `PTR` (`prn-*.corp.example`) i wesprzyj je przez `LLDP`/`CDP` albo sondy portowe `NMAP` (`9100`/`161`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego konfiguracja `ip helper-address` wskazująca na cztery centralne PSN ISE na każdym SVI kampusu może wysycić łącza WAN i kolejki profilowania PSN podczas porannej burzy rozruchowej?',
          a: 'Cisco IOS-XE powiela każdy kliencki broadcast DHCP (`Discover`/`Request`/`Inform`) jako osobny pakiet unicast do KAŻDEGO skonfigurowanego `ip helper-address`. Przy 4 centralnych PSN i 2 serwerach DHCP każdy rozruch generuje `6x` pakietów UDP przez WAN — wysycając kolejki WAN i zmuszając każdy PSN do parsowania identycznych zbędnych ramek DHCP (`Device Sensor` eliminuje to, wysyłając sparsowane TLV raz w RADIUS Accounting).',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj sondowanie `DHCP SPAN`, przekazywanie `ip helper-address` oraz rozliczanie RADIUS `Device Sensor` na Catalyst — kiedy każde z nich jest uzasadnione?',
          a: '`Device Sensor` to złoty standard na Catalyst 9000/IOS-XE, ponieważ wydobywa TLV DHCP, CDP i LLDP na krawędzi dostępowej bez duplikacji SPAN ani helpera. `ip helper-address` pasuje starszym przełącznikom bez Device Sensor przy lokalnych serwerach DDI/VLAN. `DHCP SPAN` to ostateczne obejście dla starszych sieci, gdy przełączniki firm trzecich nie potrafią przesyłać helperów ani TLV RADIUS.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak współpracują sondy ISE `SNMP Trap` (`linkUp` / `mac-notification`) i `SNMP Query` przy identyfikacji urządzeń bezgłowych oraz dlaczego nowoczesne projekty Zero-Trust ograniczają odpytywanie SNMPv2c/v3?',
          a: 'Gdy port przełącznika podnosi link lub uczy się adresu MAC, wysyła pułapkę SNMP do PSN, pobudzając sondę `SNMP Query` ISE do przejścia po `BRIDGE-MIB`, `CDP`, `LLDP` i tablicach ARP dla rozpoznania urządzenia. Nowoczesne projekty minimalizują odpytywanie SNMP, bo odpytywanie tysięcy przełączników eksponuje szerokie poświadczenia MIB zarządzania, dodaje opóźnienia i zostaje w pełni zastąpione przez `Device Sensor` + `pxGrid` w czasie rzeczywistym.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy sonda odwrotnego wyszukiwania `DNS` w ISE daje kluczową wartość klasyfikacyjną, a kiedy nieaktualne buforowanie PTR powoduje błędne profile?',
          a: 'Dla urządzeń ze statycznym IP (sterowniki `BMS`, jednostki UPS, drukarki sieciowe), które nigdy nie nadają DHCP `Option 55/60`, zapytanie DNS `PTR` natychmiast ujawnia konwencję nazewniczą (`ups-bldg2.corp.example`). Jeśli jednak dzierżawy DHCP szybko rotują adresami IP bez czyszczenia `DDNS` i aktualizacji PTR, odwrotne zapytania zwracają nazwę poprzedniego hosta — zatruwając profile dynamiczne bez krzyżowej weryfikacji `DHCP`/`LLDP`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt śladu sond profilowania ISE i eliminacja zbędnych DHCP Helperów na SVI',
        objectives: [
          'Porównać pobór pakietów na PSN między `ip helper-address` na SVI a `Device Sensor`.',
          'Bezpiecznie włączyć profilowanie DNS PTR dla urządzeń ze statycznym IP.'
        ],
        steps: [
          'Zweryfikuj, czy sonda `RADIUS` jest włączona na PSN ISE, a atrybuty `Device Sensor` pojawiają się w `Context Visibility -> Endpoints`.',
          'Usuń testowe wpisy PSN `ip helper-address` z SVI Catalyst, pozostawiając serwery DDI DHCP, odnów dzierżawę końcówki i potwierdź, że `DHCP Option 55` nadal dociera przez `RADIUS Accounting`.',
          'Przetestuj końcówkę ze statycznym IP oraz poprawnym rekordem odwrotnym `PTR` (`prn-lab01.corp.example`) i potwierdź, że sonda `DNS` uzupełnia `host-name` w Context Visibility.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. ise-active-scanning-nmap-ssh-wmi
  // =========================================================================
  regTopic(
    'cisco',
    'ise-active-scanning-nmap-ssh-wmi',
    {
      title: 'Інженерія активного сканування ISE: NMAP Scan Actions, зонди SSH/WMI і захисні барʼєри для OT/IPS',
      designBrief:
        'Безпечно впроваджуйте активні зонди профілювання Cisco ISE 3.4 `NMAP` (`OS`/`Port`/`SMB`), `SSH` і `WMI` — розуміючи відбитки стеку TCP/IP, шторми алертів фаєрволів/IPS, ризики збою промислових ПЛК і медобладнання, тротлінг підмереж і детерміновані політики виключення OT.',
      overview:
        'Коли пасивні зонди DHCP, LLDP та HTTP залишають кінцеву точку зі статичним IP у статусі `Unknown`, Cisco ISE 3.4 може запускати **Active Scanning** безпосередньо з PSN через **NMAP Scan Actions** (відбиток ОС, сканування поширених портів TCP/UDP на кшталт `22/80/443/161/445/554/9100`, виявлення банерів SMB) поряд з активними запитами **Active Directory / WMI / SSH**. Однак сліпе ввімкнення активного сканування в масштабі підприємства перетворює PSN ISE на внутрішні сканери портів — провокуючи сигнатури IPS на Palo Alto/FortiGate, алерти бокового руху в CrowdStrike/Defender і небезпечно «підвішуючи» застарілі **OT ПЛК, SCADA HMI та клінічні біомедичні монітори**, чиї крихкі стеки TCP аварійно завершуються від спотворених пакетів виявлення ОС NMAP.',
      keyConcepts: [
        {
          term: 'Архітектура зонда `NMAP` в ISE (`Scan Actions` проти ручного сканування)',
          detail:
            'На відміну від безперервних пасивних зондів, `NMAP` в ISE виконується **на вимогу** через **Exception / Scan Action** у Profiling Policy (напр., запускається ЛИШЕ тоді, коли точка потрапила в `Unknown` або `Microsoft-Workstation` потребує уточнення ОС) або вручну з `Context Visibility`. Типові профілі перевіряють відкриті порти сервісів (`TCP 9100/515` принтери, `554` RTSP-камери, `445` SMB) та особливості вікна/TTL/ICMP стеку TCP/IP.'
        },
        {
          term: 'Крихкі стеки TCP в OT/медицині та загроза колізій з IPS/EDR',
          detail:
            'Відбиток ОС NMAP (`-O`) навмисно надсилає нестандартні комбінації прапорців TCP (`FIN/PSH/URG`, `ECN`, некоректні опції) для ідентифікації ядра. Застарілі ПЛК Siemens/Rockwell, лікарняні інфузійні помпи та старі принт-сервери нерідко зависають або втрачають детерміновані цикли керування під такими зондами! Одночасно внутрішні NGFW та EDR позначають IP вузла PSN ISE як зловмисника, що сканує порти.'
        },
        {
          term: 'Активне зондування з обліковими даними (`WMI`/`SSH`) проти безкредеційного (`SMB`/`NMAP`)',
          detail:
            'Крім неавтентифікованих сканів портів `NMAP`, ISE підтримує активні запити `Active Directory` / `WMI` (пряме визначення збірки ОС Windows та членства в домені) і `SSH` / `SNMP`. Проте сканування `WMI` / `SMB` потребує відкритих хостових фаєрволів (`TCP 135/445` + динамічні порти WMI RPC), які сучасне загартування Windows за замовчуванням блокує.'
        },
        {
          term: 'Обмеження радіуса ураження: сканування лише в карантині та `Max Concurrent Scans`',
          detail:
            'Безпечні корпоративні впровадження обмежують `NMAP Scan Actions` суворо **VLAN-ами онбордингу / карантину Unknown** (ніколи не скануючи бойові корпоративні, ЦОДівські або `OT`/`Медичні` підмережі!), налаштовують списки виключень підмереж (`Exclude OT/PCI`) та обмежують `Max Concurrent Scans` на PSN, щоб уникнути виснаження сокетів/CPU.'
        },
        {
          term: 'Блокування активних зондів асиметричним фаєрволом або Pre-Auth ACL',
          detail:
            'Оскільки PSN ISE ініціює TCP SYN-зонди *вхідним* трафіком до IP кінцевої точки, будь-який портовий `dACL`, `ACL_PREAUTH` або транзитний фаєрвол між VLAN PSN і VLAN клієнта, де пропущено `permit tcp host <PSN_IP> any`, мовчки відкидає зонди NMAP — і ISE вважає кожен порт `filtered`!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: протиставте **пасивне профілювання** (нуль пакетів, інжектованих у бік кінцевих точок; нульовий операційний ризик) та **активне сканування** (`NMAP` / `WMI` / `SSH` — PSN надсилає вхідні TCP/ICMP пакети на кінцеві точки). Поясніть, чому активний `NMAP` доречний ЛИШЕ як умовна резервна дія для політик *Unknown/Staging* з явними виключеннями підмереж OT/медицини та погодженням із фаєрволами/IPS.',
        'Передумови: отримайте явне схвалення SecOps/OT перед увімкненням зондів `NMAP`, додайте вихідні IP PSN ISE до білих списків внутрішніх IDS/IPS (винятки аномалій `IPS` ЛИШЕ для визначених діапазонів онбордингу!), перевірте маршрутизацію PSN -> Quarantine VLAN та правила dACL на дозвіл ініційованих PSN портів (`TCP 22,80,135,161,443,445,554,9100`) і переконайтеся, що `SISF` (`device-tracking`) вивчає IP кінцевої точки до запуску сканування.',
        'Обмеження платформи: паралельне виконання `NMAP` OS+Port сканів (`-O -sV`) на тисячах одночасних невідомих пристроїв споживає значну памʼять fork/сокетів PSN і займає `5–30 секунд` на хост. Cisco ISE обмежує кількість одночасних потоків NMAP на PSN; під час масового онбордингу недросельовані черги NMAP швидко переповнюються та затримують класифікацію профілів.',
        'Попередження про операційний ризик: НІКОЛИ не привʼязуйте `NMAP Scan Action` до широкої кореневої Profiling Policy (`Unknown` або `All Endpoints`), що охоплює `OT Manufacturing`, `Building Automation`, `Healthcare Biomedical` або `Server` VLAN — надсилання спотворених пакетів відбитка ОС (`NMAP -O`) у робочі контролери SCADA/ПЛК здатне зупинити виробничі лінії або обірвати моніторинг пацієнтів! Також не вмикайте `WMI`-сканування широко без готовності до алертів EDR про боковий рух.',
        'Детермінований відкат: негайно вимкніть `NMAP Scan Action` у проблемній Profiling Policy (`Work Centers > Profiler > Profiling Policies`) і вимкніть зонд `NMAP` на PSN (`Administration > System > Deployment > Profiling Configuration`). Перервіть активні сканування в черзі й переконайтеся, що алерти фаєрволу/IPS одразу припинилися.'
      ],
      cliTitles: [
        'Безпечна політика NMAP у межах карантину та дозвіл у Pre-Auth dACL (симульована модель)',
        'Діагностика заблокованих сканів NMAP і телеметрія активного сканування + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show access-lists` підтверджує, що зонди NMAP від PSN `10.200.50.21` досягають `VLAN 99` (`128 matches`), даючи змогу ISE Context Visibility підвищити `10.99.0.44` до `HP-JetDirect-Printer (CF=65)` через TCP `9100`, тоді як OT `10.50.0.0/16` отримує `0` зондів.',
      comparisonTable: {
        title: 'Активні зонди сканування ISE проти матриці ризиків OT/підприємства',
        headers: ['Тип активного зонда', 'Надіслані пакети / порти', 'Приріст класифікації', 'Головний ризик і помʼякшення'],
        rows: [
          ['`NMAP` Common Ports', 'Цільовий TCP SYN (`22,80,443,554,9100`)', 'Визначає безголові принтери, камери, VoIP', 'Спрацьовує IDS/IPS; виключайте OT/медицину й обмежуйте Staging VLAN'],
          ['`NMAP` OS Fingerprint (`-O`)', 'Спотворені прапорці TCP (`FIN/URG/PSH`) та ICMP', 'Розпізнає ядра Linux/Windows/embedded', 'Виводить із ладу старі ПЛК/біомед; НІКОЛИ не запускайте в OT/медицині'],
          ['`SNMP` Query', 'SNMPv2c/v3 `GET` до комутатора/принтера', 'Зчитує `sysDescr`, MIB-II, MAC-таблиці', 'Не працює, якщо вузол блокує SNMP; краще `Device Sensor` на комутаторах'],
          ['`WMI` / `SMB` Query', 'TCP `135/445` + DCOM RPC / банер SMB', 'Зчитує білд ОС Windows та імʼя хоста', 'Блокується хостовим FW; викликає алерти EDR про боковий рух']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Профайлер ISE запускає `NMAP Scan Action` на мовчазному принтері в карантинному VLAN `99`, але `Context Visibility` не отримує жодного відкритого порту і залишає його `Unknown`',
          causes: [
            'Карантинний `dACL` (`ACL_PROFILING_STAGING`) блокував вхідні зʼєднання ВІД IP PSN ISE (`10.200.50.21`) до кінцевої точки, АБО комутатор не мав вивченого через `device-tracking` (`SISF`) IP пристрою до запуску сканування.'
          ],
          resolution: [
            'Переконайтеся, що `show device-tracking database` показує дійсну адресу IPv4 для MAC кінцевої точки, та додайте явний ACE `permit tcp host <PSN_IP> <Quarantine_Subnet>` до dACL етапу онбордингу / фаєрволу.'
          ]
        },
        {
          symptom:
            'Сплеск алертів SOC на `Internal Port Scanning` з адреси `10.200.50.21` і падіння промислового SCADA HMI з мережі під час пілоту профілювання NAC',
          causes: [
            'Активне сканування NMAP було привʼязане до глобальної політики `Unknown` без виключення підмереж `OT` або без узгодження білого списку IP PSN з IPS/SOC.'
          ],
          resolution: [
            'Негайно вимкніть глобальне сканування NMAP, додайте всі CIDR `OT` / `Medical` / `Server` до явних списків виключення та обмежте активний `NMAP` суворо виділеними VLAN онбордингу за схваленням SecOps.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому глобальне ввімкнення `NMAP Scan Actions` в ISE по виробничих OT або лікарняних VLAN здатне викликати сторожові скидання ПЛК, перезавантаження медичних моніторів чи блокування NGFW IPS?',
          a: 'Виявлення ОС NMAP навмисно передає спотворені комбінації прапорців TCP (`FIN/PSH/URG`, нестандартні опції вікна/TCP) і швидкі SYN-прогони для визначення стеку TCP/IP. Крихкі вбудовані стеки реального часу в ПЛК та клінічних пристроях нерідко зависають чи перезавантажуються від нестандартних пакетів, тоді як корпоративні IPS/EDR позначають IP PSN як активного внутрішнього сканера портів.',
          difficulty: 'Principal'
        },
        {
          q: 'Які відбитки TCP/IP та застосунків збирають активні зонди ISE `NMAP` і `SSH/WMI`, коли пасивне профілювання DHCP/LLDP залишає кінцеву точку `Unknown`?',
          a: '`NMAP` виявляє відкриті порти прослуховування (`TCP 9100/515` для принтерів, `554` RTSP для камер, `22` SSH, `80/443` веб-інтерфейси), SMB-банери ОС та відбитки ОС стеку TCP/IP. Активні зонди `WMI`/`SSH` запитують версію ОС Windows/атрибути домену (`TCP 135/445`) або банери SSH, коли хостові фаєрволи дозволяють автентифікований доступ керування.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно спроектувати активне сканування `NMAP` в ISE за допомогою обмеження підмережами карантину, тротлінгу `Max Concurrent Scans` та виключень джерел у IPS/фаєрволах?',
          a: 'Запускайте `NMAP` ЛИШЕ як точкову дію-виняток для кінцевих точок `Unknown` в ізольованому VLAN Staging/Quarantine (`Session:VLAN == 99`), явно виключіть усі CIDR `OT/Medical/DC`, вимкніть агресивні зонди ОС там, де достатньо перевірки портів (`9100/554`), обмежте `Max Concurrent Scans` для захисту CPU PSN і внесіть IP PSN до білого списку внутрішнього IPS суворо для діапазонів Staging.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому PSN ISE може запустити `NMAP scan action` у Live Logs, але отримати нуль даних про ОС чи порти з ізольованого VLAN онбордингу?',
          a: 'Дві типові причини: (1) PSN спершу потребує **IP-адресу** кінцевої точки — якщо `SISF` (`device-tracking`) або DHCP не передали IP точки до ISE, NMAP не має цілі; (2) карантинний `dACL` порту або транзитний NGFW відкидає вхідні TCP SYN-пакети *від* IP PSN у бік кінцевої точки.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Обмежити виявлення портів NMAP ISE зоною карантину та перевірити виключення підмереж OT',
        objectives: [
          'Переконатися, що вивчення IP через `SISF` передує запуску сканування NMAP з ISE.',
          'Перевірити, що staging dACL пропускає TCP-зонди від PSN у карантин, блокуючи бокове сканування.'
        ],
        steps: [
          'Переконайтеся, що `device-tracking policy` заповнює IPv4-адресу тестової точки у VLAN 99 (`show device-tracking database`).',
          'Дозвольте `tcp host <PSN_IP> 10.99.0.0 0.0.255.255` в `ACL_PROFILING_STAGING`, заборонивши `10.99.0.0/24` до корпоративних/OT підмереж.',
          'Запустіть цільову дію перевірки портів `NMAP` (`9100, 80, 443, 554`) і підтвердьте, що `Context Visibility` класифікує безголовий принтер, не торкаючись виключених підмереж OT.'
        ]
      }
    },
    {
      title: 'Inżynieria skanowania aktywnego ISE: NMAP Scan Actions, sondy SSH/WMI i bariery bezpieczeństwa OT/IPS',
      designBrief:
        'Bezpiecznie wdrażaj aktywne sondy profilowania Cisco ISE 3.4 `NMAP` (`OS`/`Port`/`SMB`), `SSH` i `WMI` — rozumiejąc odciski stosu TCP/IP, burze alertów zaporowych/IPS, ryzyko zawieszania przemysłowych sterowników PLC i aparatury medycznej, ograniczanie podsieci oraz deterministyczne wykluczenia OT.',
      overview:
        'Gdy pasywne sondy DHCP, LLDP i HTTP pozostawiają końcówkę ze statycznym IP w stanie `Unknown`, Cisco ISE 3.4 może uruchomić **Active Scanning** bezpośrednio z PSN przy użyciu **NMAP Scan Actions** (wykrywanie OS, skanowanie typowych portów TCP/UDP jak `22/80/443/161/445/554/9100`, odkrywanie banerów SMB) obok zapytań **Active Directory / WMI / SSH**. Jednak ślepe włączenie skanów aktywnych w skali firmy zmienia węzły PSN ISE w wewnętrzne skanery portów — wywołując sygnatury IPS w Palo Alto/FortiGate, alerty ruchu bocznego w CrowdStrike/Defender oraz niebezpiecznie zawieszając starsze **sterowniki OT PLC, panele SCADA HMI i kliniczne monitory biomedyczne**, których kruche stosy TCP załamują się pod zniekształconymi pakietami wykrywania OS z NMAP.',
      keyConcepts: [
        {
          term: 'Architektura sondy `NMAP` w ISE (`Scan Actions` vs skany ręczne)',
          detail:
            'W przeciwieństwie do ciągłych sond pasywnych `NMAP` w ISE wykonuje się **na żądanie** poprzez **Exception / Scan Action** w Profiling Policy (np. wyzwalany WYŁĄCZNIE, gdy końcówka trafiła do `Unknown` lub `Microsoft-Workstation` wymaga precyzyjniejszego OS) lub ręcznie z `Context Visibility`. Typowe profile badają otwarte porty usług (`TCP 9100/515` drukarki, `554` kamery RTSP, `445` SMB) oraz sygnatury okna/TTL/ICMP stosu TCP/IP.'
        },
        {
          term: 'Kruche stosy TCP w OT/medycynie i zagrożenie kolizji z IPS/EDR',
          detail:
            'Wykrywanie OS NMAP (`-O`) celowo wysyła niepoprawne kombinacje flag TCP (`FIN/PSH/URG`, `ECN`, nietypowe opcje) w celu rozpoznania jądra. Starsze sterowniki PLC Siemens/Rockwell, szpitalne pompy infuzyjne i stare serwery wydruku często zawieszają się lub gubią deterministyczne pętle sterujące pod takim sondowaniem! Jednocześnie wewnętrzne NGFW i EDR oznaczają IP węzła PSN ISE jako aktywnego napastnika skanującego porty.'
        },
        {
          term: 'Sondowanie aktywne z poświadczeniami (`WMI`/`SSH`) vs bez poświadczeń (`SMB`/`NMAP`)',
          detail:
            'Oprócz nieuwierzytelnionych skanów portów `NMAP`, ISE obsługuje zapytania `Active Directory` / `WMI` (bezpośrednio odczytujące wersję Windows i przynależność domenową) oraz aktywne `SSH` / `SNMP`. Jednak skanowanie `WMI` / `SMB` wymaga otwartych zapór hosta (`TCP 135/445` + dynamiczne porty WMI RPC), które współczesne utwardzanie Windows domyślnie blokuje.'
        },
        {
          term: 'Ograniczanie promienia rażenia: skany tylko w kwarantannie i `Max Concurrent Scans`',
          detail:
            'Bezpieczne wdrożenia korporacyjne ograniczają `NMAP Scan Actions` ściśle do **VLAN-ów onboardingu / kwarantanny Unknown** (nigdy nie skanując produkcyjnych podsieci biurowych, serwerowni ani `OT`/`Medycznych`!), definiują wykluczenia podsieci (`Exclude OT/PCI`) i limitują `Max Concurrent Scans` na PSN, chroniąc gniazda i CPU.'
        },
        {
          term: 'Asymetryczna zapora lub Pre-Auth ACL blokujące sondy aktywne',
          detail:
            'Ponieważ PSN ISE inicjuje sondy TCP SYN *przychodząco* w stronę IP końcówki, dowolny portowy `dACL`, `ACL_PREAUTH` lub przejściowa zapora między VLAN-em PSN a VLAN-em klienta bez `permit tcp host <PSN_IP> any` po cichu odrzuca sondy NMAP — sprawiając, że ISE widzi każdy port jako `filtered`!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zestaw **profilowanie pasywne** (zero pakietów wstrzykiwanych w stronę końcówek; zerowe ryzyko operacyjne) ze **skanowaniem aktywnym** (`NMAP` / `WMI` / `SSH` — PSN inicjuje przychodzące pakiety TCP/ICMP do końcówek). Wyjaśnij, dlaczego aktywny `NMAP` ma rację bytu WYŁĄCZNIE jako warunkowa akcja awaryjna na politykach *Unknown/Staging* z jawnymi wykluczeniami podsieci OT/medycznych i uzgodnieniem zapór/IPS.',
        'Warunki wstępne: uzyskaj formalną akceptację SecOps/OT przed włączeniem sond `NMAP`, dodaj źródłowe IP węzłów PSN ISE do wyjątków wewnętrznych IDS/IPS (wyjątki anomalii `IPS` WYŁĄCZNIE dla wyznaczonych zakresów onboardingu!), zweryfikuj routing PSN-do-VLAN-kwarantanny + reguły dACL zezwalające na porty skanów PSN (`TCP 22,80,135,161,443,445,554,9100`) i upewnij się, że `SISF` (`device-tracking`) poznaje IP końcówki przed startem akcji skanowania.',
        'Ograniczenia platformy: uruchamianie równoległych skanów `NMAP` OS+Port (`-O -sV`) na tysiącach jednoczesnych nieznanych końcówek zużywa znaczną pamięć procesów/gniazd PSN i trwa `5–30 sekund` na hosta. Cisco ISE limituje współbieżne wątki robocze NMAP na PSN; podczas masowego onboardingu niedławione kolejki NMAP szybko puchną i opóźniają klasyfikację profilowania.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie przypinaj `NMAP Scan Action` do szerokiej głównej Profiling Policy (`Unknown` lub `All Endpoints`) obejmującej VLAN-y `OT Manufacturing`, `Building Automation`, `Healthcare Biomedical` czy `Server` — wysyłanie zniekształconych pakietów odcisku OS (`NMAP -O`) do produkcyjnych kontrolerów SCADA/PLC może zatrzymać linie produkcyjne lub zerwać telemetrię pacjentów! Nie włączaj też szeroko skanowania `WMI` bez gotowości na alerty EDR dotyczące ruchu bocznego.',
        'Deterministyczny rollback: natychmiast wyłącz `NMAP Scan Action` wewnątrz problematycznej Profiling Policy (`Work Centers > Profiler > Profiling Policies`) i wyłącz sondę `NMAP` na PSN (`Administration > System > Deployment > Profiling Configuration`). Przerwij aktywne skany w kolejce i sprawdź, czy alerty zapór/IPS natychmiast ustąpiły.'
      ],
      cliTitles: [
        'Bezpieczna polityka NMAP ograniczona do kwarantanny i zezwolenie Pre-Auth dACL (model symulowany)',
        'Diagnostyka zablokowanych skanów NMAP i telemetria skanu aktywnego + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show access-lists` potwierdza, że sondy NMAP z PSN `10.200.50.21` docierają do `VLAN 99` (`128 matches`), pozwalając ISE Context Visibility awansować `10.99.0.44` do `HP-JetDirect-Printer (CF=65)` przez TCP `9100`, podczas gdy podsieć OT `10.50.0.0/16` otrzymuje `0` sond.',
      comparisonTable: {
        title: 'Sondy aktywnego skanowania ISE vs macierz ryzyka OT/korporacyjnego',
        headers: ['Typ aktywnej sondy', 'Wysyłane pakiety / porty', 'Zysk klasyfikacji', 'Główne zagrożenie i mitygacja'],
        rows: [
          ['`NMAP` Common Ports', 'Celowany TCP SYN (`22,80,443,554,9100`)', 'Identyfikuje bezgłowe drukarki, kamery, VoIP', 'Wyzwalanie IDS/IPS; wyklucz OT/medycynę i ogranicz do Staging VLAN'],
          ['`NMAP` OS Fingerprint (`-O`)', 'Zniekształcone flagi TCP (`FIN/URG/PSH`) i ICMP', 'Wykrywa jądra Linux/Windows/embedded', 'Zawiesza stare PLC/sprzęt biomedyczny; NIGDY w OT/medycynie'],
          ['`SNMP` Query', 'SNMPv2c/v3 `GET` do przełącznika/drukarki', 'Odczytuje `sysDescr`, MIB-II, tablice MAC', 'Zawodzi, gdy host blokuje SNMP; lepszy `Device Sensor` na przełącznikach'],
          ['`WMI` / `SMB` Query', 'TCP `135/445` + DCOM RPC / baner SMB', 'Odczytuje build Windows i nazwę hosta', 'Blokowane przez FW hosta; generuje alerty EDR ruchu bocznego']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Profiler wyzwala `NMAP Scan Action` dla cichej drukarki w VLAN kwarantanny `99`, lecz `Context Visibility` nie dostaje żadnych otwartych portów i utrzymuje status `Unknown`',
          causes: [
            'Kwarantannowy `dACL` (`ACL_PROFILING_STAGING`) zablokował połączenia przychodzące OD IP PSN ISE (`10.200.50.21`) w stronę końcówki, LUB przełącznik nie posiadał odkrytego przez `device-tracking` (`SISF`) adresu IP przed uruchomieniem skanu.'
          ],
          resolution: [
            'Potwierdź w `show device-tracking database` obecność ważnego adresu IPv4 dla MAC końcówki oraz dodaj jawny wpis `permit tcp host <PSN_IP> <Quarantine_Subnet>` do przejściowego dACL/zapory.'
          ]
        },
        {
          symptom:
            'Gwałtowny wzrost alertów SOC dla `Internal Port Scanning` z `10.200.50.21` i wypadnięcie przemysłowego SCADA HMI z sieci podczas pilotażu profilowania NAC',
          causes: [
            'Aktywne skanowanie NMAP podpięto pod globalną politykę `Unknown` bez wykluczenia podsieci `OT` ani uzgodnienia wyjątków IP PSN z zespołami IPS/SOC.'
          ],
          resolution: [
            'Natychmiast wyłącz globalne skanowanie NMAP, wpisz wszystkie prefiksy CIDR `OT` / `Medical` / `Server` na jawne listy wykluczeń i ogranicz aktywny `NMAP` wyłącznie do dedykowanych VLAN-ów onboardingu za zgodą SecOps.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie `NMAP Scan Actions` globalnie na produkcyjnych VLAN-ach przemysłowych OT lub szpitalnych może wywołać reset watchdogów PLC, restart monitorów medycznych lub blokady NGFW IPS?',
          a: 'Detekcja OS w NMAP celowo wysyła zniekształcone kombinacje flag TCP (`FIN/PSH/URG`, niestandardowe opcje okna/TCP) oraz szybkie serie SYN do odciskania stosów TCP/IP. Kruche stosy czasu rzeczywistego w sterownikach PLC i aparaturze klinicznej często zawieszają się lub restartują pod takimi sondami, a korporacyjne platformy IPS/EDR flagują IP węzła PSN jako aktywny skaner portów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie sygnatury TCP/IP i warstw aplikacji zbierają aktywne sondy ISE `NMAP` i `SSH/WMI`, gdy pasywne profilowanie DHCP/LLDP pozostawia końcówkę jako `Unknown`?',
          a: '`NMAP` odkrywa otwarte porty nasłuchowe (`TCP 9100/515` drukarki, `554` RTSP kamery, `22` SSH, `80/443` interfejsy webowe), banery SMB systemu oraz odcisk stosu TCP/IP. Aktywne sondy `WMI`/`SSH` odpytują wersję systemu Windows/przynależność domenową (`TCP 135/445`) lub banery SSH, jeśli zapory hosta dopuszczają uwierzytelniony dostęp zarządzający.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie zaprojektować aktywne skanowanie `NMAP` w ISE z wykorzystaniem izolacji do podsieci kwarantanny, limitu `Max Concurrent Scans` oraz wyjątków źródłowych w IPS/zaporach?',
          a: 'Wyzwalaj `NMAP` WYŁĄCZNIE jako celowaną akcję wyjątku dla końcówek `Unknown` znajdujących się w odizolowanym VLAN Staging/Quarantine (`Session:VLAN == 99`), jawnie wyklucz wszystkie CIDR `OT/Medical/DC`, wyłącz agresywne sondowanie OS tam, gdzie wystarcza test portów (`9100/554`), ustaw limit `Max Concurrent Scans` dla ochrony CPU PSN i wpisz IP PSN na białą listę wewnętrznego IPS wyłącznie dla podsieci Staging.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego PSN ISE może wyzwolić akcję skanowania `NMAP` w Live Logs, a mimo to nie odebrać żadnych informacji o OS ani portach z odizolowanego VLAN onboardingu?',
          a: 'Dwie najczęstsze usterki: (1) PSN najpierw potrzebuje **adresu IP** końcówki — jeśli `SISF` (`device-tracking`) lub DHCP nie przekazały IP do ISE, NMAP nie ma celu; (2) kwarantannowy `dACL` na porcie albo tranzytowy NGFW odrzuca przychodzące pakiety TCP SYN *od* IP węzła PSN w stronę końcówki.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ograniczenie wykrywania portów NMAP w ISE do kwarantanny i kontrola wykluczeń podsieci OT',
        objectives: [
          'Zweryfikować, że nauka IP przez `SISF` poprzedza uruchomienie skanu NMAP z ISE.',
          'Potwierdzić, że przejściowy dACL przepuszcza sondy TCP z PSN do kwarantanny przy blokadzie skanów bocznych.'
        ],
        steps: [
          'Upewnij się, że `device-tracking policy` wpisuje adres IPv4 testowej końcówki w VLAN 99 (`show device-tracking database`).',
          'Zezwól na `tcp host <PSN_IP> 10.99.0.0 0.0.255.255` w `ACL_PROFILING_STAGING`, jednocześnie blokując `10.99.0.0/24` do podsieci korporacyjnych/OT.',
          'Wyzwól celowaną akcję sprawdzania portów `NMAP` (`9100, 80, 443, 554`) i potwierdź, że `Context Visibility` klasyfikuje bezgłową drukarkę bez dotykania wykluczonych podsieci OT.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. ise-profiling-certainty-factor-tuning
  // =========================================================================
  regTopic(
    'cisco',
    'ise-profiling-certainty-factor-tuning',
    {
      title: 'Математика Certainty Factor у профілюванні ISE, ієрархія Parent-Child, шторми CoA і тюнінг Anomalous Behavior',
      designBrief:
        'Запобігайте підміні MAC OUI, помилковій класифікації USB-C док-станцій та безперервним `CoA Storms` профілювання — проектуючи кумулятивні ваги `Certainty Factor (CF)` в ієрархіях Parent-Child Profiling Policies, Logical Profiles і `Anomalous Behavior Detection (ABD)`.',
      overview:
        'Із коробки Cisco ISE містить понад 600 вбудованих Profiling Policies, багато з яких нараховують `+10` Certainty Factor (`CF`) лише за вендорський `MAC OUI` за низького порогу `Minimum Certainty Factor = 10`! На реальних підприємствах USB-C док-станції Dell, чипсети Intel Wi-Fi та спільні мережеві карти Realtek зустрічаються одночасно в корпоративних ноутбуках і безголових кіосках — через що наївні правила за OUI класифікують ноутбук зловмисника чи USB-док як `Approved-Printer` або `Cisco-IP-Phone`, АБО перекидають кінцеву точку туди-сюди між двома профілями кожні кілька хвилин у нескінченному **`CoA Storm`**. Досконале володіння кумулятивною математикою CF в ISE, успадкуванням Parent-Child та `Anomalous Behavior Detection (ABD)` запобігає як хибній класифікації, так і осциляції мережі.',
      keyConcepts: [
        {
          term: 'Кумулятивний `Certainty Factor (CF)` проти `Minimum Certainty Factor`',
          detail:
            'Кожна Profiling Policy задає `Minimum Certainty Factor` (поріг спрацювання) та перелік зважених умов (`MAC OUI` = `+10`, `DHCP Opt 55` = `+20`, `DHCP Opt 60` = `+20`, `CDP/LLDP` = `+30`). Кінцева точка збігається ЛИШЕ тоді, коли сума ваг виконаних умов досягає або перевищує `Minimum Certainty Factor` — виграє профіль із найбільшим сумарним `CF` (або найглибший нащадок).'
        },
        {
          term: 'Успадкування Parent-Child у політиках профілювання (ланцюжок `Total CF`)',
          detail:
            'В ієрархіях на кшталт `Cisco-Device (MinCF 10)` -> `Cisco-IP-Phone (MinCF 20)` -> `Cisco-IP-Phone-8845 (MinCF 30)` дочірня політика оцінюється ЛИШЕ за умови збігу батьківської й **додає** власні ваги правил поверх накопиченого `CF` батьківської! Отже, `8845`, який збігся за `OUI (+10)` + `CDP Platform (+20)` + `8845 String (+20)`, досягає `CF = 50` і чисто перемагає загальний `Cisco-Device`.'
        },
        {
          term: 'Чому правило лише за `OUI` (`CF >= 10`) ламається на сучасних доках і віртуалізованих робочих станціях',
          detail:
            'Сучасні док-станції USB-C/Thunderbolt (`Dell`, `Lenovo`, `HP`) та віртуальні адаптери VMware/Hyper-V поділяють спільні вендорські OUI (`Realtek`, `ASIX`, `Intel`) між абсолютно різними класами пристроїв. Вимога **багатоатрибутного підтвердження** (`MinCF >= 40`: `OUI +10` + `DHCP Option 55 +20` + `LLDP/DNS/HTTP +20`) не дає зловмиснику чи пристикованому ноутбуку отримати профіль IoT лише за MAC OUI.'
        },
        {
          term: 'Діагностика та зупинка `CoA Storms` профілювання',
          detail:
            'Якщо Profile A (`CF=40` через `DHCP Opt 55`) і Profile B (`CF=40` через запізнілий `HTTP User-Agent` чи коливний `CDP/LLDP`) почергово перемагають у міру оновлення/застарівання атрибутів, ISE багаторазово надсилає `CoA-Reauth` або `CoA-Port-Bounce` при кожному оновленні! Виправляйте це чітким запасом переможця (`CF=60` проти `CF=40`), фільтрацією шумних зондів або привʼязкою `Logical Profiles` для стабілізації переходів AuthZ.'
        },
        {
          term: 'Anomalous Behavior Detection (`ABD`) для виявлення підміни MAC',
          detail:
            'Коли `Anomalous Behavior Detection` увімкнено (`Work Centers > Profiler > Settings`), ISE відстежує незмінні та змінювані ознаки відбитка (`DHCP Class ID`, `OUI`, `Device Type`). Якщо MAC, уже класифікований як `Axis-IP-Camera`, раптом випромінює `DHCP Option 55` або `HTTP User-Agent` від `Windows 11`, ISE піднімає подію `Anomalous Endpoint` — даючи змогу миттєво ізолювати порушника через `Exception` (`Endpoint:AnomalousBehavior == true`)!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть точний механізм підрахунку балів ISE: (1) кожна виконана умова додає свою вагу до політики-кандидата; (2) дочірні політики успадковують бали батьків; (3) найвищий валідний `Total CF >= MinCF` виграє `EndPointPolicy`; (4) якщо переможний `EndPointPolicy` змінюється (і веде до *іншого* `Logical Profile` або `Identity Group` в AuthZ), ISE запускає `Profiler CoA`. Наголосіть, чому `Logical Profiles` (`LogicalProfile = Approved_Printers`) спрощують правила AuthZ для десятків підпрофілів принтерів різних вендорів.',
        'Передумови: клонуйте вбудовані Cisco Profiling Policies у власні корпоративні політики (або відкоригуйте кастомні правила з високим пріоритетом), замість того щоб сліпо приймати стандартні налаштування лише за `OUI`, переконайтеся, що `Device Sensor` стабільно передає `DHCP Opt 55/60` + `LLDP/CDP`, та активуйте `Anomalous Behavior Detection` спершу в режимі `Monitor/Alert` перед привʼязкою до автоматичного карантину.',
        'Обмеження платформи: кастомні Profiling Policies із десятками регулярних виразів (`CONTAINS` / `MATCHES`) за навантаженням HTTP/DNS споживають значно більше CPU PSN, ніж точні/префіксні перевірки (`STARTS_WITH`, `EQUALS`, `OUI`). Крім того, глобальне ввімкнення `Profiler CoA`, коли `200+` нестабільних правил чергуються, спричиняє лавиноподібні сплески CoA `MnT -> PSN`, що перевищують ліміти черг `dynamic-author` на NAD.',
        'Попередження про операційний ризик: зниження `MinCF` до `10` у політиці `Authorized-IoT` (лише `OUI == Axis`) дозволяє будь-кому підмінити MAC Axis (`00:40:8C:...`) на ноутбуці Linux і миттєво обійти 802.1X! І навпаки, встановлення `MinCF = 80`, коли комутатори Catalyst надають лише `OUI (+10)` + `DHCP Opt 55 (+20)` (`Total = 30`), назавжди залишає кожен валідний пристрій IoT у статусі `Unknown`!',
        'Детермінований відкат: експортуйте кастомні Profiling Policies в XML (`Work Centers > Profiler > Profiling Policies > Export`) перед налаштуванням ваг. Якщо зміна порогу CF переводить валідні IoT-пристрої в `Unknown`, поверніть `Minimum Certainty Factor` політики до базового значення або тимчасово перемкніть `Profiler CoA` у режим `No CoA` на час тонкого налаштування.'
      ],
      cliTitles: [
        'Багатоатрибутна кастомна Profiling Policy в ISE та модель винятку ABD (симульована модель)',
        'Перевірка підрахунку Certainty Factor та прапорців аномалій + симульований вивід'
      ],
      expected:
        'Simulated evidence: Context Visibility доводить, що справжня камера Axis досягає `Total CF: 65 >= MinCF: 45` через 3 незалежні зонди, тоді як ноутбук із підміненим MAC викликає `ANOMALOUS BEHAVIOR DETECTED` на конфліктних атрибутах Windows `DHCP Option 55` та отримує миттєвий `CoA Quarantine`.',
      comparisonTable: {
        title: 'Патерни проєктування Certainty Factor у профілюванні ISE',
        headers: ['Патерн налаштування політики', 'Кількість обовʼязкових сигналів', 'Стійкість до підміни / дрейфу', 'Операційний компроміс'],
        rows: [
          ['`OUI-Only` (`MinCF = 10`)', '1 (лише MAC OUI)', 'Дуже низька (підміна за 2 секунди)', 'Неприпустимо в захищених кампусах Zero-Trust'],
          ['`OUI + DHCP Opt 55` (`MinCF = 35`)', '2 (L2 OUI + L3 стек ОС)', 'Середня (блокує прості клони MAC)', 'Потребує `Device Sensor` або DHCP helper'],
          ['`OUI + DHCP + LLDP/HTTP` (`MinCF = 45+`)', '3 (багаторівнева телеметрія)', 'Висока (важко підробити всі 3 одночасно)', 'Безголові пристрої без LLDP потребують резерву DNS/NMAP'],
          ['`Anomalous Behavior (ABD)`', 'Виявляє раптову зміну відбитка', 'Дуже висока (ловить атаки підміни MAC)', 'Потрібно спершу перевірити мультизавантажувальні ноутбуки та заміни доків']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Корпоративний ноутбук Dell на док-станції Thunderbolt кожні 10 хвилин перемикається між `Dell-Workstation` і `Dock-Device` (`CoA Storm`)',
          causes: [
            'Обидва профілі набирають однаковий `Total CF` (`40`), а періодичні оновлення `LLDP` проти `DHCP` постійно змінюють профіль-переможець, багаторазово запускаючи `Profiler CoA`.'
          ],
          resolution: [
            'Збільште запас `CF` профілю `Workstation` (`MinCF=50` через атрибути `HTTP/AD/EAP`), гарантуйте пріоритет AuthZ `802.1X` над MAB Profiling CoA або обʼєднайте обидва профілі в один `Logical Profile`, якщо AuthZ не повинен змінюватися.'
          ]
        },
        {
          symptom:
            'Нові мережеві принтери Xerox залишаються `Unknown`, навіть попри те що `Device Sensor` доставив `MAC OUI` (`+10`) і `DHCP Hostname` (`+10`)',
          causes: [
            'Кастомна політика `Xerox-Printer` вимагала `MinCF = 40` (`OUI + DHCP + SNMP/HTTP`), однак SNMP був вимкнений і принтер не надсилав HTTP-трафік.'
          ],
          resolution: [
            'Перегляньте `Context Visibility -> Attributes`, щоб побачити, які сигнали Xerox справді випромінює (`DHCP Option 55/60`, `LLDP`, `mDNS`), налаштуйте ваги точно (`DHCP Opt 60` + `Opt 55` + `OUI = 45`) або увімкніть пошук `DNS PTR`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому залишення порогу `Minimum Certainty Factor` в ISE Profiling Policy на рівні `10`, що спрацьовує лише від `MAC OUI`, створює серйозні ризики безпеки та хибної класифікації?',
          a: 'Вендорський `MAC OUI` елементарно підробляється програмно (`ifconfig`/`ip link` чи властивості NIC у Windows) і часто поділяється між абсолютно різними лінійками продуктів (напр., адаптери Dell/Realtek стоять і в корпоративних ноутбуках, і в інформаційних кіосках). Вимога `MinCF >= 35–45` за багаторівневими сигналами (`OUI + DHCP Option 55 + LLDP/HTTP`) унеможливлює підміну за одним атрибутом.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, як ISE обчислює кумулятивний `Certainty Factor (CF)` крізь ієрархію політик профілювання Parent-Child (наприклад, `Cisco-Device -> Cisco-IP-Phone -> Cisco-IP-Phone-8845`).',
          a: 'ISE оцінює дочірні політики лише після досягнення порогу їхньою батьківською політикою та підсумовує ваги виконаних умов зверху вниз уздовж ланцюжка успадкування. Якщо `Cisco-Device` набирає `+10`, `Cisco-IP-Phone` додає `+20`, а `8845` додає `+25`, дочірня політика досягає `Total CF = 55`, автоматично перекриваючи мілкіший батьківський збіг `CF = 30`.',
          difficulty: 'Principal'
        },
        {
          q: 'Що спричиняє `CoA Storm` в ISE, коли кінцева точка підключається через док-станцію або dual-stack NIC, чиї атрибути профілювання коливаються між двома правилами?',
          a: 'Щоразу, коли переможний `EndPointPolicy` точки змінюється (або переходить до іншої `Identity Group`), ISE Profiling надсилає `CoA` на комутатор для повторної оцінки AuthZ. Якщо док періодично оголошує `LLDP` або ділить два рівноважні профілі (`CF=40` проти `CF=40`), кожне оновлення зонда перемикає переможця та запускає повторні цикли `CoA-Reauth`/`Port-Bounce`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як ISE `Anomalous Behavior Detection (ABD)` відрізняє легітимний багатофункціональний пристрій від зловмисника, що підміняє MAC-адресу профільованого пристрою?',
          a: '`ABD` формує базову лінію корельованих незмінних/напівнезмінних атрибутів (`OUI`, `DHCP Option 55`, `DHCP Class ID`, сімейство ОС). Коли вже профільована `Axis-Camera` раптом випромінює суперечливий `DHCP Option 55` або `HTTP User-Agent` від `Microsoft Windows`, ISE виставляє `AnomalousBehavior = true`, дозволяючи `Global Exception` миттєво виконати `ANC` карантин.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштувати багатоатрибутні Certainty Factors і протестувати Anomalous Behavior Detection',
        objectives: [
          'Унеможливити спрацювання профілів лише за OUI шляхом підвищення `Minimum Certainty Factor` до `45`.',
          'Зімітувати невідповідність при підміні MAC, що активує `AnomalousBehavior = true`.'
        ],
        steps: [
          'Налаштуйте `CORP-Axis-Camera-Hardened` із `MinCF = 45` (`OUI +15`, `DHCP_Opt55 +20`, `LLDP/HTTP +30`).',
          'Протестуйте кадр лише з OUI (`Total CF = 15`) і підтвердьте, що пристрій лишається `Unknown`, замість збігу з `CORP-Axis-Camera-Hardened`.',
          'Надішліть повні TLV камери (`CF = 65`) для чистого збігу, потім інʼєктуйте конфліктний пакет Windows `DHCP Opt 55` на тому самому MAC і перевірте, що `ABD` позначає точку як аномальну.'
        ]
      }
    },
    {
      title: 'Matematyka Certainty Factor w profilowaniu ISE, hierarchia Parent-Child, burze CoA i strojenie Anomalous Behavior',
      designBrief:
        'Zapobiegaj podszywaniu się pod MAC OUI, błędnym klasyfikacjom stacji dokujących USB-C oraz ciągłym burzom `CoA Storms` profilowania — projektując kumulatywne wagi `Certainty Factor (CF)` w hierarchiach Parent-Child Profiling Policies, Logical Profiles i `Anomalous Behavior Detection (ABD)`.',
      overview:
        'Domyślnie Cisco ISE zawiera ponad 600 wbudowanych Profiling Policies, z których wiele przyznaje `+10` Certainty Factor (`CF`) za sam `MAC OUI` producenta przy niskim progu `Minimum Certainty Factor = 10`! W prawdziwych przedsiębiorstwach stacje dokujące Dell USB-C, układy Intel Wi-Fi oraz współdzielone karty Realtek występują zarówno w korporacyjnych laptopach, jak i bezgłowych kioskach — przez co naiwne reguły OUI klasyfikują laptop napastnika lub dok USB jako `Approved-Printer` albo `Cisco-IP-Phone`, LUB przerzucają końcówkę tam i z powrotem między dwoma profilami co kilka minut w nieskończonej **`CoA Storm`**. Opanowanie kumulatywnej matematyki CF w ISE, dziedziczenia Parent-Child i `Anomalous Behavior Detection (ABD)` zapobiega zarówno błędnej klasyfikacji, jak i niestabilności sieci.',
      keyConcepts: [
        {
          term: 'Kumulatywny `Certainty Factor (CF)` vs `Minimum Certainty Factor`',
          detail:
            'Każda Profiling Policy określa `Minimum Certainty Factor` (próg dopasowania) oraz listę ważonych warunków (`MAC OUI` = `+10`, `DHCP Opt 55` = `+20`, `DHCP Opt 60` = `+20`, `CDP/LLDP` = `+30`). Końcówka pasuje WYŁĄCZNIE wtedy, gdy suma wag spełnionych warunków osiąga lub przekracza `Minimum Certainty Factor` — wygrywa profil z najwyższym łącznym `CF` (lub najgłębszy potomek).'
        },
        {
          term: 'Dziedziczenie Parent-Child w politykach profilowania (łańcuch `Total CF`)',
          detail:
            'W hierarchiach takich jak `Cisco-Device (MinCF 10)` -> `Cisco-IP-Phone (MinCF 20)` -> `Cisco-IP-Phone-8845 (MinCF 30)` polityka potomna ewaluuje się TYLKO po dopasowaniu rodzica i **dodaje** wagi własnych reguł do zgromadzonego `CF` rodzica! Stąd `8845` dopasowany przez `OUI (+10)` + `CDP Platform (+20)` + `8845 String (+20)` osiąga `CF = 50` i pewnie wygrywa z ogólnym `Cisco-Device`.'
        },
        {
          term: 'Dlaczego dopasowanie samym `OUI` (`CF >= 10`) zawodzi przy nowoczesnych dokach i wirtualizacji',
          detail:
            'Nowoczesne stacje dokujące USB-C/Thunderbolt (`Dell`, `Lenovo`, `HP`) i wirtualne karty VMware/Hyper-V dzielą wspólne OUI producentów (`Realtek`, `ASIX`, `Intel`) między zupełnie różne klasy urządzeń. Wymaganie **korelacji wielu atrybutów** (`MinCF >= 40`: `OUI +10` + `DHCP Option 55 +20` + `LLDP/DNS/HTTP +20`) uniemożliwia napastnikowi lub zadokowanemu laptopowi zdobycie profilu IoT samym MAC OUI.'
        },
        {
          term: 'Diagnozowanie i zatrzymywanie burz `CoA Storms` profilowania',
          detail:
            'Jeśli Profile A (`CF=40` z `DHCP Opt 55`) i Profile B (`CF=40` z opóźnionego `HTTP User-Agent` lub niestabilnego `CDP/LLDP`) na zmianę wygrywają przy odświeżaniu/wygasaniu atrybutów, ISE powtarza `CoA-Reauth` lub `CoA-Port-Bounce` przy każdej aktualizacji! Napraw to wyraźnym marginesem zwycięzcy (`CF=60` vs `CF=40`), filtrowaniem szumiących sond albo spięciem w `Logical Profiles`, aby ustabilizować przejścia AuthZ.'
        },
        {
          term: 'Anomalous Behavior Detection (`ABD`) przeciw podszywaniu się pod MAC',
          detail:
            'Gdy `Anomalous Behavior Detection` jest włączone (`Work Centers > Profiler > Settings`), ISE śledzi niezmienne oraz zmienne cechy odcisku (`DHCP Class ID`, `OUI`, `Device Type`). Jeśli MAC sklasyfikowany już jako `Axis-IP-Camera` nagle wyemituje `DHCP Option 55` lub `HTTP User-Agent` z `Windows 11`, ISE zgłasza zdarzenie `Anomalous Endpoint` — umożliwiając natychmiastową kwarantannę w `Exception` przez `Endpoint:AnomalousBehavior == true`!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw dokładnie silnik punktacji ISE: (1) każdy dopasowany warunek dodaje swoją wagę do polityki kandydującej; (2) polityki potomne dziedziczą punkty rodziców; (3) najwyższy ważny `Total CF >= MinCF` wygrywa `EndPointPolicy`; (4) jeśli zwycięski `EndPointPolicy` ulegnie zmianie (i przełączy na *inny* `Logical Profile` lub `Identity Group` w AuthZ), ISE wyzwala `Profiler CoA`. Podkreśl, dlaczego `Logical Profiles` (`LogicalProfile = Approved_Printers`) upraszczają reguły AuthZ dla dziesiątek podprofili drukarek.',
        'Warunki wstępne: sklonuj wbudowane Cisco Profiling Policies do własnych polityk korporacyjnych (lub dostrój własne reguły o wyższym priorytecie) zamiast bezkrytycznego polegania na domyślnych regułach `OUI-only`, upewnij się, że `Device Sensor` stabilnie dostarcza `DHCP Opt 55/60` + `LLDP/CDP`, i włącz `Anomalous Behavior Detection` najpierw w trybie `Monitor/Alert` przed podpięciem automatycznej kwarantanny.',
        'Ograniczenia platformy: własne Profiling Policies z dziesiątkami wyrażeń regularnych (`CONTAINS` / `MATCHES`) dla payloadów HTTP/DNS zużywają istotnie więcej CPU węzła PSN niż dopasowania dokładne/prefiksowe (`STARTS_WITH`, `EQUALS`, `OUI`). Ponadto globalne włączenie `Profiler CoA`, gdy `200+` niestabilnych reguł oscyluje, wywołuje gwałtowne serie CoA `MnT -> PSN` przekraczające limity kolejek `dynamic-author` na NAD.',
        'Ostrzeżenie o ryzyku operacyjnym: obniżenie `MinCF` do `10` na polityce `Authorized-IoT` (samo `OUI == Axis`) pozwala każdemu podrobić MAC Axis (`00:40:8C:...`) na laptopie z Linuksem i natychmiast ominąć 802.1X! Odwrotnie, ustawienie `MinCF = 80`, gdy przełączniki Catalyst dostarczają wyłącznie `OUI (+10)` + `DHCP Opt 55 (+20)` (`Total = 30`), trwale więzi każde poprawne urządzenie IoT w `Unknown`!',
        'Deterministyczny rollback: wyeksportuj własne Profiling Policies w XML (`Work Centers > Profiler > Profiling Policies > Export`) przed strojeniem wag. Jeśli zmiana progu CF zablokuje poprawne urządzenia IoT w `Unknown`, przywróć `Minimum Certainty Factor` polityki do stanu bazowego lub tymczasowo przełącz `Profiler CoA` na `No CoA` na czas korekty reguł.'
      ],
      cliTitles: [
        'Wielo-atrybutowa własna Profiling Policy w ISE oraz model wyjątku ABD (model symulowany)',
        'Inspekcja punktacji Certainty Factor i flag anomalii + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Context Visibility dowodzi, że prawdziwa kamera Axis osiąga `Total CF: 65 >= MinCF: 45` z 3 niezależnych sond, podczas gdy laptop podszywający się pod ten MAC wyzwala `ANOMALOUS BEHAVIOR DETECTED` na sprzecznych atrybutach Windows `DHCP Option 55` i natychmiast dostaje `CoA Quarantine`.',
      comparisonTable: {
        title: 'Wzorce projektowe Certainty Factor w profilowaniu ISE',
        headers: ['Wzorzec strojenia polityki', 'Wymagana liczba sygnałów', 'Odporność na fałszowanie / dryf', 'Kompromis operacyjny'],
        rows: [
          ['`OUI-Only` (`MinCF = 10`)', '1 (tylko MAC OUI)', 'Bardzo niska (podrobienie w 2 sekundy)', 'Nieakceptowalne w bezpiecznych kampusach Zero-Trust'],
          ['`OUI + DHCP Opt 55` (`MinCF = 35`)', '2 (L2 OUI + L3 stos OS)', 'Średnia (blokuje proste klony MAC)', 'Wymaga `Device Sensor` lub DHCP helpera'],
          ['`OUI + DHCP + LLDP/HTTP` (`MinCF = 45+`)', '3 (telemetria wielowarstwowa)', 'Wysoka (trudno podrobić wszystkie 3 naraz)', 'Urządzenia bezgłowe bez LLDP potrzebują wsparcia DNS/NMAP'],
          ['`Anomalous Behavior (ABD)`', 'Wykrywa nagłą zmianę odcisku', 'Bardzo wysoka (wyłapuje podmiany MAC)', 'Wymaga wcześniejszego audytu laptopów multi-boot i zmian doków']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Korporacyjny laptop Dell na stacji dokującej Thunderbolt co 10 minut przeskakuje między `Dell-Workstation` a `Dock-Device` (`CoA Storm`)',
          causes: [
            'Oba profile osiągają identyczne `Total CF` (`40`), a przerywane aktualizacje `LLDP` vs `DHCP` stale odwracają zwycięski profil, wielokrotnie wyzwalając `Profiler CoA`.'
          ],
          resolution: [
            'Zwiększ zapas `CF` profilu `Workstation` (`MinCF=50` z atrybutów `HTTP/AD/EAP`), zapewnij pierwszeństwo AuthZ `802.1X` nad MAB Profiling CoA albo połącz oba w jeden `Logical Profile`, jeśli AuthZ nie ma się zmieniać.'
          ]
        },
        {
          symptom:
            'Nowe drukarki sieciowe Xerox pozostają w stanie `Unknown`, mimo że `Device Sensor` dostarczył `MAC OUI` (`+10`) i `DHCP Hostname` (`+10`)',
          causes: [
            'Własna polityka `Xerox-Printer` wymagała `MinCF = 40` (`OUI + DHCP + SNMP/HTTP`), ale SNMP było wyłączone, a drukarka nie wysłała żadnego ruchu HTTP.'
          ],
          resolution: [
            'Sprawdź `Context Visibility -> Attributes`, jakie sygnały Xerox faktycznie emituje (`DHCP Option 55/60`, `LLDP`, `mDNS`), dostrój wagi dokładnie (`DHCP Opt 60` + `Opt 55` + `OUI = 45`) albo włącz wyszukiwanie `DNS PTR`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pozostawienie progu `Minimum Certainty Factor` w ISE Profiling Policy na poziomie `10`, wyzwalanego wyłącznie przez `MAC OUI`, stwarza poważne ryzyko bezpieczeństwa i błędnej klasyfikacji?',
          a: 'Producencki `MAC OUI` można trywialnie sfałszować programowo (`ifconfig`/`ip link` lub we właściwościach karty Windows), a ponadto bywa współdzielony przez skrajnie różne linie produktów (np. układy Dell/Realtek stosowane zarówno w laptopach firmowych, jak i kioskach obiektowych). Wymaganie `MinCF >= 35–45` z wielowarstwowych sygnałów (`OUI + DHCP Option 55 + LLDP/HTTP`) blokuje podszywanie się jednym atrybutem.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij, w jaki sposób ISE wylicza kumulatywny `Certainty Factor (CF)` w hierarchii polityk profilowania Parent-Child (np. `Cisco-Device -> Cisco-IP-Phone -> Cisco-IP-Phone-8845`).',
          a: 'ISE ewaluuje polityki potomne dopiero po spełnieniu progu przez ich rodzica i sumuje wagi dopasowanych warunków w dół wzdłuż łańcucha dziedziczenia. Jeśli `Cisco-Device` daje `+10`, `Cisco-IP-Phone` dodaje `+20`, a `8845` dodaje `+25`, polityka potomna osiąga `Total CF = 55`, automatycznie nadpisując płytsze dopasowanie rodzica `CF = 30`.',
          difficulty: 'Principal'
        },
        {
          q: 'Co powoduje burzę `CoA Storm` w ISE, gdy końcówka łączy się przez stację dokującą lub kartę dual-stack, której atrybuty profilowania oscylują między dwiema regułami?',
          a: 'Ilekroć zwycięski `EndPointPolicy` końcówki przeskoczy (lub zmieni `Identity Group`), ISE Profiling wysyła `CoA` do przełącznika w celu ponownej oceny AuthZ. Gdy stacja dokująca rozgłasza `LLDP` nieregularnie lub współistnieją dwa równo ważone profile (`CF=40` vs `CF=40`), każda aktualizacja sondy zamienia zwycięzcę i wyzwala kolejne cykle `CoA-Reauth`/`Port-Bounce`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób ISE `Anomalous Behavior Detection (ABD)` odróżnia legalne urządzenie wielofunkcyjne od atakującego podszywającego się pod MAC sprofilowanego sprzętu?',
          a: '`ABD` buduje profil bazowy skorelowanych stałych/półstałych atrybutów (`OUI`, `DHCP Option 55`, `DHCP Class ID`, rodzina OS). Gdy już sklasyfikowana `Axis-Camera` nagle wyemituje sprzeczny `DHCP Option 55` lub `HTTP User-Agent` pochodzący z `Microsoft Windows`, ISE ustawia `AnomalousBehavior = true`, umożliwiając regułom `Global Exception` natychmiastową kwarantannę `ANC`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie wieloatrybutowych Certainty Factors i test Anomalous Behavior Detection',
        objectives: [
          'Zablokować dopasowania wyłącznie po OUI poprzez podniesienie `Minimum Certainty Factor` do `45`.',
          'Zasymulować niezgodność podszycia MAC wyzwalającą `AnomalousBehavior = true`.'
        ],
        steps: [
          'Skonfiguruj `CORP-Axis-Camera-Hardened` z `MinCF = 45` (`OUI +15`, `DHCP_Opt55 +20`, `LLDP/HTTP +30`).',
          'Przetestuj ramkę zawierającą wyłącznie OUI (`Total CF = 15`) i potwierdź, że urządzenie pozostaje `Unknown` zamiast dopasować `CORP-Axis-Camera-Hardened`.',
          'Wyślij pełne TLV kamery (`CF = 65`) do poprawnego dopasowania, a następnie wstrzyknij sprzeczny pakiet Windows `DHCP Opt 55` na tym samym MAC i zweryfikuj oznaczenie anomalii przez `ABD`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. ise-endpoint-identity-groups-static
  // =========================================================================
  regTopic(
    'cisco',
    'ise-endpoint-identity-groups-static',
    {
      title: 'Endpoint Identity Groups в ISE: пріоритет Static проти Dynamic, Custom Attributes, ERS API і політики Purge',
      designBrief:
        'Керуйте великими інвентарями кінцевих точок у Cisco ISE 3.4 — розвʼязуючи пріоритет `Static Assignment` над динамічними Identity Groups профайлера, замінюючи громіздкі списки MAC на `Endpoint Custom Attributes` і автоматизацію REST ERS та налаштовуючи `Endpoint Purge Policies` для захисту масштабу БД і ліцензування без видалення сплячого резерву OT.',
      overview:
        'Кожна MAC-адреса, зафіксована Cisco ISE, потрапляє до бази кінцевих точок PAN всередині **Endpoint Identity Group** (`Context Visibility > Endpoints`). Розуміння суворого пріоритету між **Static Assignment** (ручне / CSV / REST API розміщення, яке блокує автоматичне динамічне перегрупування кінцевої точки) та **Dynamic Profiler Assignment**, моделювання **Endpoint Custom Attributes** (`AssetTag`, `OwnerDept`, `ApprovedZone`) через автоматизацію CMDB/ERS і налаштування **Endpoint Purge Policies** (`Administration > Identity Management > Settings > Endpoint Purge`) є критичними для масштабованості. Без продуманих правил Purge рандомізовані MAC-адреси Wi-Fi роздувають базу даних ISE та навантажують ресурси Advantage/Premier, а занадто агресивний Purge за одну ніч видалить резервне обладнання для аварійного відновлення або сезонне OT-устаткування.',
      keyConcepts: [
        {
          term: 'Прапорець `Static Assignment` проти динамічного перегрупування Profiler',
          detail:
            'Коли кінцеву точку додано вручну, імпортовано через CSV або оновлено через ERS API з `staticGroupAssignment = true`, Profiler ISE усе ще може оновити її `EndPointPolicy` (назву профілю), ОДНАК **НЕ перезапише її `Identity Group`**! Навпаки, зняття `Static Assignment` дозволяє Profiler динамічно переміщувати кінцеву точку між Identity Groups при кожній зміні її профілю.'
        },
        {
          term: 'Використання `EndPointPolicy` / `Logical Profile` проти `IdentityGroup` у правилах AuthZ',
          detail:
            'Правило ISE Authorization Rule може перевіряти `IdentityGroup:Name` (`Static-Approved-Printers`) АБО `EndPointPolicy` (`HP-Printer`) / `LogicalProfile`. Найкраща практика резервує `Static Identity Groups` для явно схваленого/зареєстрованого в CMDB обладнання (`MAB-Approved-OT`) і використовує `Logical Profiles` для динамічної поведінкової класифікації — уникаючи плутанини, коли Static Assignment перекриває Profiler.'
        },
        {
          term: '`Endpoint Custom Attributes` + автоматизація CMDB / ServiceNow ERS REST',
          detail:
            'Замість створення 80 окремих `Static Identity Groups` (`Printers-Bldg1`, `Printers-Bldg2`, ...) визначте `Endpoint Custom Attributes` (`Administration > Identity Management > Settings > Endpoint Custom Attributes`: напр., `SiteCode`, `DeviceCriticality`, `TicketExpiry`) і заповнюйте їх через OpenAPI/ERS API ISE із ServiceNow/NetBox — чисто посилаючись на них у правилах AuthZ!'
        },
        {
          term: '`Endpoint Purge Policies` (`ElapsedDays` проти `InactivityDays`) і роздування БД',
          detail:
            'Стандартні налаштування ISE (`GuestEndpoints` через `N` днів, правила неактивності `Profiled`) слід налаштовувати явно! `ElapsedDays` відлічує абсолютний час від моменту створення (ідеально для тимчасових `Guest` або `72h Emergency MAB`), тоді як `InactivityDays` відлічує дні від останньої автентифікації чи оновлення зонда (ідеально для очищення застарілих рандомізованих Wi-Fi MAC через `14–30` днів без вилучення активних пристроїв).'
        },
        {
          term: 'Сплячі резерви, сезонне обладнання та вплив на ліцензування Endpoint',
          detail:
            'Ліцензування ISE (`Essentials` / `Advantage` / `Premier`) вимірює **одночасні активні сесії** (активні точки в `MnT`), а НЕ загальну кількість збережених рядків MAC у базі PAN — ОДНАК зберігання 2+ мільйонів застарілих рядків MAC у базі Oracle/Postgres PAN погіршує швидкодію Context Visibility, уповільнює реплікацію/резервне копіювання та впирається в ліміти бази кінцевих точок кластера (`~1M–2M` залежно від сайзингу).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розʼясніть критичну різницю між **Endpoint Identity Group** (єдиний первинний контейнер групи з явним бітом блокування `Static Assignment`) та **Endpoint Policy / Logical Profile** (динамічний вердикт профайлера). Покажіть, як поєднання керованих через CMDB `Endpoint Custom Attributes` + правил `InactivityDays` Purge утримує розмір БД PAN компактним і захищає постійно зареєстровані активи OT/інфраструктури.',
        'Передумови: визначте формальний життєвий цикл CMDB-to-ISE (заявка на онбординг -> запис через ERS API із `staticGroupAssignment=true` + `AssetTag`), перевірте вбудовані правила `Endpoint Purge` (`Administration > Identity Management > Settings > Endpoint Purge`) перед запуском у промисловість та відокремте групи `Static-OT-Exempt` від агресивного `14-денного` очищення Guest/Random-MAC.',
        'Обмеження платформи: залежно від сайзингу віртуальної/апаратної персони PAN/PSN (`SNS-3615/3655/3695` / `37xx`), ISE підтримує орієнтовно від `500K` до `2M` збережених кінцевих точок у Context Visibility — понад ліміти кластера бекапи PAN роздуваються, запити інтерфейсу Context Visibility падають за таймаутом, а синхронізація профайлера PSN відстає. Також памʼятайте, що кожна точка може належати лише до ОДНІЄЇ `Endpoint Identity Group` одночасно (на відміну від AD, де користувач входить до 50 груп!), що робить `Endpoint Custom Attributes` незамінними для багатовимірного тегування.',
        'Попередження про операційний ризик: глобальне застосування правила Purge `InactivityDays > 30` до ВСІХ груп (`All Endpoints`) замість точного обмеження до `GuestEndpoints` / `Unknown` / `Profiled-RandomMAC` мовчки видаляє статично внесені до білого списку резервні генератори, сезонні контролери HVAC або холодний резерв медичних візків — спричиняючи несподівані відмови наступного разу, коли ці пристрої увімкнуться!',
        'Детермінований відкат: налаштуйте автоматизований щоденний/щотижневий експорт CSV або REST API усіх `Static-Assigned` Endpoint Identity Groups (`Static-OT-Approved`, `Static-Printers`) до Git/CMDB бекапів. Якщо надто широке правило Purge видалило статичні точки, негайно повторно імпортуйте збережений CSV/ERS JSON і скоригуйте умову Purge, виключивши `Static Assignment == true`.'
      ],
      cliTitles: [
        'Endpoint Custom Attributes у ISE, статичне перевизначення та обмежена політика Purge (симульована модель)',
        'Перевірка прапорця Static на кінцевій точці, історії Purge та масштабу сесій + симульований вивід'
      ],
      expected:
        'Simulated evidence: кінцева точка `00:1B:1B:44:88:10` зберігає `Static-OT-PLC` (`Static Group Assignment: TRUE`) поряд із телеметрією профайлера `Siemens-S7-PLC` та `CMDB_Zone=OT_CELL_4`, тоді як нічний Purge видаляє `4,812` застарілих `Unknown/Random` MAC при `0` видалень статичних OT.',
      comparisonTable: {
        title: 'Порівняння механізмів групування та тегування кінцевих точок в ISE',
        headers: ['Механізм', 'Кратність на одну точку', 'Динамічне проти ручного керування', 'Найкращий корпоративний сценарій'],
        rows: [
          ['`Static Identity Group`', '1 група (`staticGroupAssignment=true`)', 'Зафіксовано адміністратором / ERS API', 'Схвалені в CMDB активи MAB, захищені від purge'],
          ['`Dynamic Profiler Group`', '1 група (`staticGroupAssignment=false`)', 'Автоматично перезаписується Profiler', 'Динамічні потоки `Cisco-IP-Phone` / `Apple-iOS`'],
          ['`EndPointPolicy` / `Logical Profile`', '1 активний профіль + участь у Logical Profile', 'Керується Profiler незалежно від Static', 'Чисто відокремлює ідентичність апаратури від Static Groups'],
          ['`Endpoint Custom Attributes`', 'Багато полів ключ-значення (`Site`, `Owner`)', 'Заповнюється через ERS API / CSV / GUI', 'Замінює розгалужені дерева статичних MAC-груп по будівлях']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Інженер виправляє хибно класифікований принтер шляхом зміни його Profiler Policy, але принтер і далі лишається заблокованим у Identity Group `Unknown` в логах AuthZ',
          causes: [
            'На записі кінцевої точки в `Context Visibility > Endpoints` від попереднього ручного редагування чи імпорту залишився позначеним прапорець `Static Group Assignment` (`true`), що не дає Profiler перемістити її Identity Group.'
          ],
          resolution: [
            'Відредагуйте кінцеву точку в `Context Visibility -> Endpoints` (або масово оновіть через ERS API) та зніміть `Static Group Assignment`, щоб Profiler міг автоматично перегрупувати її, АБО явно оновіть її Static Group.'
          ]
        },
        {
          symptom:
            'Кількість записів у ISE Context Visibility перевищує `900,000` кінцевих точок, а резервні копії PAN різко сповільнюються',
          causes: [
            'Стандартні правила Endpoint Purge були вимкнені або не містили очищення за `InactivityDays` для гостьових/BYOD точок `Profiled` / `Unknown` / `Random MAC`.'
          ],
          resolution: [
            'Увімкніть точкові правила `Endpoint Purge` із фільтром `StaticGroupAssignment == false` ТА `InactivityDays > 14–30` для `Unknown`, `GuestEndpoints` та груп рандомізованих MAC і перевірте виконання в `Endpoint Purge History`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли кінцева точка одночасно динамічно збігається з ISE Profiler Policy (`HP-Printer`) і вручну поміщена до Identity Group зі `Static Assignment` (`Approved-Kiosks`), яка група перемагає під час оцінки AuthZ?',
          a: 'Із увімкненим на записі точки `staticGroupAssignment = true` безумовно перемагає Static Identity Group (`Approved-Kiosks`), а Profiler заблокований від перепризначення її Identity Group — хоча Profiler усе одно оновлює окремий атрибут `EndPointPolicy` (`HP-Printer`). Правила AuthZ, що перевіряють `IdentityGroup`, бачать `Approved-Kiosks`, а правила за `EndPointPolicy` бачать `HP-Printer`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому нехтування `Endpoint Purge Policies` в ISE може вичерпати ліміти бази даних PAN/MnT та ресурси ліцензування Endpoint/Advantage за лічені місяці на завантаженому гостьовому/BYOD кампусі?',
          a: 'Хоча ліцензії ISE насамперед обліковують *одночасні активні* сесії в MnT, а не сплячі рядки БД PAN, накопичення сотень тисяч одноразових гостьових і рандомізованих MAC-адрес (`iOS/Android`) роздуває базу точок PAN — сповільнюючи запити Context Visibility, реплікацію PAN/PSN і бекапи та загрожуючи жорсткими лімітами БД точок кластера (`500K–2M`), після яких нові легітимні пристрої не зможуть підключитися.',
          difficulty: 'Senior'
        },
        {
          q: 'Який небажаний збій трапляється, якщо агресивне правило purge за `Inactivity Days` видаляє сезонні пристрої OT, екрани конференц-залів або резервні комплекти для аварійного відновлення?',
          a: 'Якщо правило purge перевіряє `InactivityDays > 30` без виключення `StaticGroupAssignment == true` або схвалених груп `OT/Medical`, комутатори холодного резерву DR, сезонне обладнання HVAC/цеху чи рідко вмикані біомедичні прилади видаляються з ISE. Коли їх вмикають під час аварії, вони повністю провалюють MAB AuthZ до повторної реєстрації.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `Endpoint Custom Attributes` у поєднанні з автоматизацією ERS REST API замінюють розгалужені списки статичних MAC-груп?',
          a: 'Оскільки кожна кінцева точка ISE може належати лише до ОДНІЄЇ `Identity Group`, команди без Custom Attributes створюють десятки комбінаторних груп (`Printers-Bldg1-Finance`, `Printers-Bldg2-HR`). Визначення Custom Attributes (`SiteCode`, `Department`, `CMDB_Status`), заповнюваних через ERS API з ServiceNow/NetBox, зберігає одну чисту Identity Group, дозволяючи правилам AuthZ динамічно зіставляти будь-які комбінації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірити пріоритет Static Assignment, Custom Attributes та безпечну область дії Purge',
        objectives: [
          'Продемонструвати, як `Static Group Assignment` фіксує `IdentityGroup`, поки `EndPointPolicy` продовжує оновлюватися.',
          'Перевірити налаштування Purge, що прибирає застарілі `Unknown` MAC, не зачіпаючи активи `Static`.'
        ],
        steps: [
          'Призначте тестову точку статично до `Static-OT-PLC` (`staticGroupAssignment = true`) з кастомним атрибутом `CMDB_Zone=OT_CELL_4`.',
          'Надішліть телеметрію DHCP/LLDP від `HP Printer` і зафіксуйте, що `EndPointPolicy` змінюється на `HP-Printer`, поки `IdentityGroup` лишається заблокованою на `Static-OT-PLC`.',
          'Переконайтеся, що правило `Endpoint Purge` з умовою `InactivityDays > 14` І `StaticGroupAssignment == false` зберігає `Static-OT-PLC`, очищаючи застарілі записи `Unknown`.'
        ]
      }
    },
    {
      title: 'Endpoint Identity Groups w ISE: pierwszeństwo Static vs Dynamic, Custom Attributes, ERS API i polityki Purge',
      designBrief:
        'Zarządzaj dużymi inwentarzami końcówek w Cisco ISE 3.4 — rozstrzygając pierwszeństwo `Static Assignment` nad dynamicznymi Identity Groups profilera, zastępując kruche listy MAC przez `Endpoint Custom Attributes` i automatyzację REST ERS oraz strojąc `Endpoint Purge Policies` w celu ochrony skali bazy i licencji bez usuwania uśpionych zapasów OT.',
      overview:
        'Każdy adres MAC widziany przez Cisco ISE trafia do bazy końcówek PAN wewnątrz **Endpoint Identity Group** (`Context Visibility > Endpoints`). Zrozumienie ścisłego pierwszeństwa między **Static Assignment** (ręczne/CSV/REST API przypisanie blokujące końcówkę przed automatycznym dynamicznym przegrupowaniem) a **Dynamic Profiler Assignment**, modelowanie **Endpoint Custom Attributes** (`AssetTag`, `OwnerDept`, `ApprovedZone`) z automatyzacji CMDB/ERS oraz inżynieria **Endpoint Purge Policies** (`Administration > Identity Management > Settings > Endpoint Purge`) są kluczowe dla skali. Bez dobrze dostrojonych reguł Purge losowe MAC Wi-Fi rozdymają bazę ISE i pochłaniają zasoby telemetrii Advantage/Premier; przy zbyt agresywnym Purge uśpiony sprzęt zapasowy DR lub sezonowy sprzęt OT znika przez noc.',
      keyConcepts: [
        {
          term: 'Flaga `Static Assignment` vs dynamiczne przegrupowanie Profilera',
          detail:
            'Gdy końcówka jest dodana ręcznie, zaimportowana przez CSV lub zaktualizowana przez ERS API z `staticGroupAssignment = true`, Profiler ISE nadal może zaktualizować jej `EndPointPolicy` (nazwę profilu), JEDNAK **NIE nadpisze jej `Identity Group`**! Odwrotnie, odznaczenie `Static Assignment` pozwala Profilerowi dynamicznie przenosić końcówkę między Identity Groups przy zmianie profilu.'
        },
        {
          term: 'Użycie `EndPointPolicy` / `Logical Profile` vs `IdentityGroup` w regułach AuthZ',
          detail:
            'Reguła ISE Authorization Rule może oceniać `IdentityGroup:Name` (`Static-Approved-Printers`) LUB `EndPointPolicy` (`HP-Printer`) / `LogicalProfile`. Najlepsza praktyka rezerwuje `Static Identity Groups` dla jawnie zatwierdzonego/zarejestrowanego w CMDB sprzętu (`MAB-Approved-OT`), a `Logical Profiles` używa do dynamicznej klasyfikacji behawioralnej — unikając zamieszania, gdy Static Assignment nadpisuje Profilera.'
        },
        {
          term: '`Endpoint Custom Attributes` + automatyzacja CMDB / ServiceNow ERS REST',
          detail:
            'Zamiast tworzyć 80 osobnych `Static Identity Groups` (`Printers-Bldg1`, `Printers-Bldg2`, ...), zdefiniuj `Endpoint Custom Attributes` (`Administration > Identity Management > Settings > Endpoint Custom Attributes`: np. `SiteCode`, `DeviceCriticality`, `TicketExpiry`) i zasilaj je przez ISE OpenAPI/ERS API z ServiceNow/NetBox — odwołując się do nich przejrzyście w regułach AuthZ!'
        },
        {
          term: '`Endpoint Purge Policies` (`ElapsedDays` vs `InactivityDays`) i puchnięcie bazy',
          detail:
            'Domyślne ustawienia ISE (`GuestEndpoints` po `N` dniach, reguły nieaktywności `Profiled`) wymagają jawnego strojenia! `ElapsedDays` liczy czas bezwzględny od utworzenia (idealne dla tymczasowego `Guest` lub `72h Emergency MAB`), podczas gdy `InactivityDays` mierzy dni od ostatniego uwierzytelnienia/aktualizacji sondy (idealne do czyszczenia starych losowych MAC Wi-Fi po `14–30` dniach bez usuwania aktywnych urządzeń).'
        },
        {
          term: 'Uśpione zapasy, sprzęt sezonowy i wpływ na licencjonowanie Endpoint',
          detail:
            'Licencjonowanie ISE (`Essentials` / `Advantage` / `Premier`) rozlicza **współbieżne aktywne sesje** (aktywne końcówki w `MnT`), a NIE łączną liczbę zapisanych wierszy MAC w bazie PAN — JEDNAK przechowywanie ponad 2 milionów starych wierszy MAC w bazie Oracle/Postgres PAN spowalnia Context Visibility, wydłuża replikację/kopie zapasowe i dobija do limitów bazy końcówek klastra (`~1M–2M` zależnie od rozmiaru).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wyjaśnij kluczową różnicę między **Endpoint Identity Group** (pojedynczy główny kontener grupy z jawnym bitem blokady `Static Assignment`) a **Endpoint Policy / Logical Profile** (dynamiczny werdykt profilera). Pokaż, jak połączenie zasilanych z CMDB `Endpoint Custom Attributes` + reguł Purge `InactivityDays` utrzymuje bazę PAN smukłą, jednocześnie chroniąc trwale zarejestrowane zasoby OT/obiektowe.',
        'Warunki wstępne: zdefiniuj formalny cykl życia CMDB-do-ISE (zgłoszenie onboardingu -> zapis przez ERS API z `staticGroupAssignment=true` + `AssetTag`), sprawdź domyślne reguły `Endpoint Purge` (`Administration > Identity Management > Settings > Endpoint Purge`) przed startem produkcyjnym oraz oddziel grupy `Static-OT-Exempt` od agresywnego `14-dniowego` czyszczenia Guest/Random-MAC.',
        'Ograniczenia platformy: zależnie od rozmiaru persony PAN/PSN (`SNS-3615/3655/3695` / `37xx`), ISE obsługuje orientacyjnie od `500K` do `2M` zapisanych końcówek w Context Visibility — powyżej limitów klastra backupy PAN puchną, zapytania Context Visibility przekraczają czas oczekiwania, a synchronizacja profilera PSN spóźnia się. Pamiętaj też, że każda końcówka należy jednocześnie tylko do JEDNEJ `Endpoint Identity Group` (w odróżnieniu od AD, gdzie użytkownik może być w 50 grupach!), przez co `Endpoint Custom Attributes` są nieodzowne do wielowymiarowego tagowania.',
        'Ostrzeżenie o ryzyku operacyjnym: globalne zastosowanie reguły Purge `InactivityDays > 30` na WSZYSTKICH grupach (`All Endpoints`) zamiast ograniczenia ściśle do `GuestEndpoints` / `Unknown` / `Profiled-RandomMAC` po cichu usuwa statycznie wpisane na białą listę generatory zapasowe, sezonowe sterowniki HVAC lub wózki medyczne w zimnej rezerwie — powodując niespodziewane awarie przy ich kolejnym włączeniu!',
        'Deterministyczny rollback: zaplanuj automatyczne codzienne/cotygodniowe eksporty CSV lub REST API wszystkich `Static-Assigned` Endpoint Identity Groups (`Static-OT-Approved`, `Static-Printers`) do kopii Git/CMDB. Jeśli zbyt szeroka reguła Purge usunie statyczne końcówki, natychmiast zaimportuj ponownie zachowany plik CSV/ERS JSON i skoryguj warunek Purge tak, by wykluczał `Static Assignment == true`.'
      ],
      cliTitles: [
        'Endpoint Custom Attributes w ISE, statyczne nadpisanie i zawężona polityka Purge (model symulowany)',
        'Weryfikacja flagi Static końcówki, historii Purge i skali sesji + symulowany wynik'
      ],
      expected:
        'Simulated evidence: końcówka `00:1B:1B:44:88:10` zachowuje `Static-OT-PLC` (`Static Group Assignment: TRUE`) obok telemetrii profilera `Siemens-S7-PLC` i `CMDB_Zone=OT_CELL_4`, podczas gdy nocne Purge usuwa `4,812` nieaktualnych `Unknown/Random` MAC przy `0` usunięciach statycznych OT.',
      comparisonTable: {
        title: 'Porównanie mechanizmów grupowania i tagowania końcówek w ISE',
        headers: ['Mechanizm', 'Krotność na końcówkę', 'Kontrola dynamiczna vs ręczna', 'Najlepszy przypadek użycia w firmie'],
        rows: [
          ['`Static Identity Group`', '1 grupa (`staticGroupAssignment=true`)', 'Zablokowane przez admina / ERS API', 'Zatwierdzone w CMDB zasoby MAB chronione przed purge'],
          ['`Dynamic Profiler Group`', '1 grupa (`staticGroupAssignment=false`)', 'Automatycznie nadpisywane przez Profilera', 'Dynamiczne scenariusze `Cisco-IP-Phone` / `Apple-iOS`'],
          ['`EndPointPolicy` / `Logical Profile`', '1 aktywny profil + udział w Logical Profile', 'Sterowane przez Profilera niezależnie od Static', 'Czysto oddziela tożsamość sprzętu od Static Groups'],
          ['`Endpoint Custom Attributes`', 'Wiele pól klucz-wartość (`Site`, `Owner`)', 'Zasilane przez ERS API / CSV / GUI', 'Zastępuje rozrośnięte drzewa statycznych grup MAC per budynek']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Inżynier naprawia błędnie sklasyfikowaną drukarkę, zmieniając jej Profiler Policy, lecz drukarka nadal tkwi w Identity Group `Unknown` w logach AuthZ',
          causes: [
            'Rekord końcówki miał zaznaczoną flagę `Static Group Assignment` (`true`) wewnątrz `Context Visibility > Endpoints` z wcześniejszej ręcznej edycji lub importu, co blokuje Profilerowi przeniesienie jej Identity Group.'
          ],
          resolution: [
            'Edytuj końcówkę w `Context Visibility -> Endpoints` (lub zaktualizuj zbiorczo przez ERS API) i odznacz `Static Group Assignment`, by Profiler mógł ją automatycznie przegrupować, LUB jawnie zmień jej Static Group.'
          ]
        },
        {
          symptom:
            'ISE Context Visibility rozrasta się powyżej `900,000` końcówek, a kopie zapasowe PAN drastycznie zwalniają',
          causes: [
            'Domyślne reguły Endpoint Purge zostały wyłączone albo pomijały czyszczenie `InactivityDays` dla końcówek gościnnych/BYOD typu `Profiled` / `Unknown` / `Random MAC`.'
          ],
          resolution: [
            'Włącz celowane reguły `Endpoint Purge` filtrujące `StaticGroupAssignment == false` ORAZ `InactivityDays > 14–30` dla `Unknown`, `GuestEndpoints` i grup losowych MAC, a następnie zweryfikuj wykonanie w `Endpoint Purge History`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy końcówka zostaje jednocześnie dynamicznie dopasowana przez ISE Profiler Policy (`HP-Printer`) oraz ręcznie umieszczona w Identity Group ze `Static Assignment` (`Approved-Kiosks`), która grupa wygrywa podczas oceny AuthZ?',
          a: 'Przy włączonym `staticGroupAssignment = true` na rekordzie końcówki bezwarunkowo wygrywa Static Identity Group (`Approved-Kiosks`), a Profiler ma zablokowane przypisanie jej Identity Group — mimo że Profiler nadal aktualizuje osobny atrybut `EndPointPolicy` (`HP-Printer`). Reguły AuthZ dopasowujące `IdentityGroup` widzą `Approved-Kiosks`, podczas gdy reguły dla `EndPointPolicy` widzą `HP-Printer`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zaniedbanie `Endpoint Purge Policies` w ISE może w ciągu kilku miesięcy wyczerpać limity bazy danych PAN/MnT i zasoby licencyjne Endpoint/Advantage w zatłoczonym kampusie gości/BYOD?',
          a: 'Choć licencje ISE rozliczają głównie *współbieżne aktywne* sesje w MnT, a nie uśpione wiersze bazy PAN, gromadzenie setek tysięcy jednorazowych gości oraz losowych adresów MAC (`iOS/Android`) rozdyma bazę końcówek PAN — spowalniając zapytania Context Visibility, replikację PAN/PSN oraz backupy, i grożąc dobiciem do twardych limitów bazy końcówek klastra (`500K–2M`), co uniemożliwia onboarding nowych legalnych urządzeń.',
          difficulty: 'Senior'
        },
        {
          q: 'Do jakiej niezamierzonej awarii dochodzi, gdy agresywna reguła purge `Inactivity Days` wyczyści sezonowe urządzenia OT, ekrany sal konferencyjnych lub zapasy odtwarzania po awarii?',
          a: 'Jeśli reguła purge sprawdza `InactivityDays > 30` bez wykluczenia `StaticGroupAssignment == true` lub zatwierdzonych grup `OT/Medical`, przełączniki zimnej rezerwy DR, sezonowa automatyka HVAC/produkcyjna albo rzadko uruchamiana aparatura biomedyczna zostają usunięte z ISE. Po włączeniu podczas awarii całkowicie oblewają MAB AuthZ aż do ponownej rejestracji.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `Endpoint Custom Attributes` w połączeniu z automatyzacją ERS REST API zastępują rozbudowane listy statycznych grup MAC?',
          a: 'Ponieważ każda końcówka ISE może należeć wyłącznie do JEDNEJ `Identity Group`, zespoły bez Custom Attributes tworzą dziesiątki grup kombinatorycznych (`Printers-Bldg1-Finance`, `Printers-Bldg2-HR`). Zdefiniowanie Custom Attributes (`SiteCode`, `Department`, `CMDB_Status`) zasilanych przez ERS API z ServiceNow/NetBox pozwala utrzymać jedną czystą Identity Group przy dynamicznym dopasowywaniu dowolnych kombinacji w regułach AuthZ.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Test pierwszeństwa Static Assignment, Custom Attributes i bezpiecznego zakresu Purge',
        objectives: [
          'Zademonstrować, jak `Static Group Assignment` blokuje `IdentityGroup`, podczas gdy `EndPointPolicy` nadal się aktualizuje.',
          'Zweryfikować zakres reguły Purge usuwającej nieaktualne `Unknown` MAC z oszczędzeniem zasobów `Static`.'
        ],
        steps: [
          'Przypisz testową końcówkę statycznie do `Static-OT-PLC` (`staticGroupAssignment = true`) z własnym atrybutem `CMDB_Zone=OT_CELL_4`.',
          'Wyślij telemetrię DHCP/LLDP z `HP Printer` i zaobserwuj zmianę `EndPointPolicy` na `HP-Printer`, podczas gdy `IdentityGroup` pozostaje zablokowana na `Static-OT-PLC`.',
          'Zweryfikuj, że reguła `Endpoint Purge` z warunkiem `InactivityDays > 14` ORAZ `StaticGroupAssignment == false` zachowuje `Static-OT-PLC`, czyszcząc stare rekordy `Unknown`.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. ise-mab-hardening-anti-spoofing-limits
  // =========================================================================
  regTopic(
    'cisco',
    'ise-mab-hardening-anti-spoofing-limits',
    {
      title: 'Посилення MAB проти підміни MAC: привʼязка до локації, ізоляція Host-Mode, Port-Security і SISF/ABD',
      designBrief:
        'Стримуйте природну відсутність криптографії в MAB — поєднуючи привʼязку до комутатора/локації в ISE (`NAS-Port-ID` / Location Group), межі `host-mode` на Catalyst (`single-host` проти `multi-domain` і `multi-auth`), безпечне за старінням `port-security`, `SISF`/`DAI`/`IPSG` та автокарантин `Anomalous Behavior` в ISE.',
      overview:
        'MAC Authentication Bypass (`MAB`) забезпечує нульову криптографічну ідентичність: будь-який пристрій, що надіслав один Ethernet-кадр із клонованою MAC-адресою джерела, проходить `MAB` на рівні 2. Хоча безголові принтери, контролери СКУД і промислові датчики не залишають підприємствам іншого вибору, окрім MAB, незагартований MAB перетворює кожну настінну розетку у відкритому холі чи переговорній кімнаті на безкоштовний міст у корпоративний VLAN. Архітектура NAC рівня Principal трактує MAB виключно як **виявлення допуску на порт**, обмежене пʼятьма компенсуючими механізмами контролю: (1) привʼязка NAD/локації/порту в правилах AuthZ ISE; (2) суворий `host-mode` в IOS-XE (`single-host` або `multi-domain`, НІКОЛИ незахищений `multi-host`!); (3) `port-security` із детермінованим старінням; (4) захист від підміни IP через `SISF` + `DAI` + `IPSG`; та (5) жорстко мікросегментований `dACL`/`SGT` + аномальний карантин `ABD`.',
      keyConcepts: [
        {
          term: 'Привʼязка в ISE до `Switch Location`, `NAS-IP-Address` / `NAS-Port-ID`',
          detail:
            'Не дозволяйте розетці в холі приймати MAC-адресу ДБЖ із ЦОД! Обмежуйте правила авторизації MAB умовами `Device:Location == Building1-IDF` або `RADIUS:NAS-IP-Address` + `Calling-Station-ID` / `Endpoint Custom Attribute (AssignedSwitch)`, щоб авторизований MAC OT/принтера при підключенні на неавторизованому поверсі чи в переговорній одразу падав у `DenyAccess`.'
        },
        {
          term: '`host-mode` в IOS-XE: `single-host` проти `multi-domain` проти `multi-auth` проти `multi-host`',
          detail:
            '`multi-host` — це антипатерн: щойно ОДИН пристрій пройшов MAB, КОЖЕН наступний MAC, увімкнений у дешевий міні-хаб на цьому порту, їде далі без жодної автентифікації! Використовуйте `single-host` (макс. `1` MAC, ідеально для камер/принтерів), `multi-domain` (макс. `1` Voice + `1` Data MAC, ідеально для Phone+PC) або `multi-auth` (`N` окремо автентифікованих MAC, напр. Phone+Printer+PC, кожен потребує власної автентифікації RADIUS).'
        },
        {
          term: '`switchport port-security` (`violation restrict` + `aging`) проти пасток Sticky',
          detail:
            'Поєднання MAB із `switchport port-security maximum 1` + `violation restrict` не дає зловмиснику підключити неавторизований хаб чи дублювати ноутбук поруч із робочим пристроєм. Уникайте постійного безтермінового `mac-address sticky`, якщо заміною пристроїв не керує NetOps — інакше заміна згорілого принтера викидає порт у `err-disabled`, доки адмін не очистить sticky-конфіг! Поєднуйте з `aging time 60 type inactivity` для збалансованої гігієни.'
        },
        {
          term: 'Привʼязка рівня 2/3 через `SISF` (`device-tracking`) + `DAI` + `IPSG` + `DHCP Snooping`',
          detail:
            'Навіть якщо зловмисник відʼєднає камеру та підробить її MAC, механізми Catalyst `ip dhcp snooping` + `ip arp inspection` + `ip verify source` (`SISF`) жорстко контролюють звʼязки IP-MAC-Порт, блокуючи отруєння ARP та несанкціоноване привласнення статичного IP у VLAN MAB.'
        },
        {
          term: 'ISE `Anomalous Behavior Detection (ABD)` + мінімальні привілеї `dACL`/`SGT`',
          detail:
            'Якщо за клонованим MAC принтера завантажиться підмінний ноутбук, його ОС негайно випустить конфліктні кадри `DHCP Option 55`, `HTTP User-Agent` або `LLDP` у `Device Sensor` — активуючи `ABD` в ISE для миттєвого запуску `ANC Quarantine` `CoA`. Водночас суворий `dACL`/`SGACL` обмежує порт виключно сервером друку/NVR (`TCP 9100`/`554`), блокуючи будь-який боковий рух у RFC 1918.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: визнайте одразу, що MAB — **не автентифікація**, а неавтентифікована L2-ідентифікація. Обґрунтуйте 5-шарову модель стримування (`Location/Port Binding` + `single-host/multi-domain` + `aging port-security restrict` + `SISF/DAI/IPSG` + `dACL/SGT + ABD`), завдяки якій зловмисник після клонування MAC отримує нульову бокову досяжність і вилучається в ту мить, коли телеметрія ОС розходиться.',
        'Передумови: інвентаризуйте каскадні підключення Phone+Printer проти виділених портів під один пристрій перед увімкненням `single-host` проти `multi-domain` / `multi-auth`, перевірте `ip dhcp snooping trust` на всіх аплінках до ввімкнення `DAI` / `IPSG` та зніміть базову лінію атрибутів `Device Sensor`, щоб `ABD` не давав хибних спрацювань на легітимні оновлення прошивки.',
        'Обмеження платформи: поєднання `switchport port-security` з IBNS 2.0 на Catalyst 9000 потребує перевірки в IOS-XE для конкретного режиму порту — зокрема, `port-security` чисто підтримується в `single-host` / `multi-auth` на портах доступу з `violation restrict` (уникайте `shutdown` у переговорних!), тоді як `multi-host` ніколи не можна поєднувати із сегментацією Zero-Trust. Також враховуйте ліміти таблиць `SISF` (`device-tracking`: ~`4K–32K` привʼязок на стек залежно від моделі C9200/C9300).',
        'Попередження про операційний ризик: увімкнення `switchport port-security mac-address sticky` (без `aging`) АБО `violation shutdown` на 2000 офісних/принтерних портах перетворює звичайну заміну принтерів на масові інциденти `err-disabled` для служби підтримки! Так само увімкнення `ip arp inspection` (`DAI`) у VLAN зі статичними IoT-контролерами без `arp access-list` / статичних привʼязок `SISF` миттєво блокує 100% ARP-трафіку пристроїв зі статичними IP!',
        'Детермінований відкат: утримуйте режим порушень `port-security` на `restrict` (відкидає несанкціонований другий MAC із syslog-сповіщенням, зберігаючи роботу легітимного порту, замість `shutdown`), і впроваджуйте `DAI`/`IPSG` лише після верифікації `ip dhcp snooping`. Щоб відкотити неочікувану відмову через привʼязку локації MAB, тимчасово розширте умову Location у правилі AuthZ ISE до рівня майданчика на час виправлення кастомного атрибута `AssignedSite` кінцевої точки.'
      ],
      cliTitles: [
        '5-шаровий захищений порт MAB на Catalyst 9300 + авторизація ISE за локацією (симульована модель)',
        'Перевірка Host-Mode, Port-Security, SISF і лічильників порушень + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show port-security` підтверджує, що `Violation Mode: Restrict` із `Maximum MAC Addresses: 1` заблокував другий нелегальний MAC (`Security Violation Count: 2`), зберігши роботу `single-host` MAB під `xACSACLx-IP-PRINTER_9100_ONLY`.',
      comparisonTable: {
        title: 'Порівняння режимів `host-mode` IBNS 2.0 в IOS-XE та засобів протидії підміні MAC',
        headers: ['Host Mode / засіб контролю', 'Макс. автентифікованих MAC', 'Межа безпеки', 'Правильне застосування в корпоративній мережі'],
        rows: [
          ['`single-host`', 'Загалом 1 MAC на порт', 'Найсуворіший (блокує хаби/каскади)', 'Виділені IP-камери, принтери, контролери СКУД'],
          ['`multi-domain`', '1 Voice MAC + 1 Data MAC', 'Ізолює телефон (CDP/LLDP) від ПК', 'Робочі місця з IP-телефоном + одним ПК'],
          ['`multi-auth`', 'Кілька MAC, КОЖЕН автентифікується окремо', 'Без безкоштовного «проїзду»; масштабується на порт', 'Телефон + ПК + додатковий IoT на одній розетці'],
          ['`multi-host`', '1 автентифікований MAC відкриває ВСІ MAC', 'НЕБЕЗПЕЧНО (перший MAC відкриває шлюз для всіх)', 'Уникайте в Zero-Trust кампусах; лише тимчасово в аваріях'],
          ['`port-security` + `restrict`', 'Обмежує кількість L2 MAC + старіння', 'Відкидає 2-й MAC без переходу порту в err-disabled', 'Запобігає тихому обходу через міні-хаби на портах MAB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Господарчий відділ міняє згорілий принтер на `Gi1/0/20`, і новий принтер не може отримати IP чи достукатися до ISE протягом 60 хвилин',
          causes: [
            '`switchport port-security` утримував MAC старого принтера в `60-хвилинному` таймері старіння за неактивністю (`maximum 1`), через що `violation restrict` відкидав кадри з нового MAC змінного принтера.'
          ],
          resolution: [
            'Виконайте `clear port-security dynamic interface Gi1/0/20` (або акуратно перезапустіть порт) і переконайтеся, що `sticky` НЕ прописаний постійно на портах MAB із замінюваним обладнанням.'
          ]
        },
        {
          symptom:
            'Справжній принтер, підключений за IP-телефоном Cisco (порт `multi-domain`), не проходить автентифікацію після заміни ПК на принтер',
          causes: [
            'У режимі `multi-domain` дозволено лише 1 Data MAC. Якщо Data-сесія попереднього ПК не встигла застаріти чи очиститися по link-down (бо прихована за вбудованим комутатором телефону!), новий Data MAC відхиляється як порушення домену.'
          ],
          resolution: [
            'Перегляньте `show access-session interface <if>`, щоб знайти застарілий Data MAC за телефоном; налаштуйте `multi-auth` або коректно підберіть таймери `mac-move` / `inactivity` для замін за телефоном.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому привʼязка `NAS-IP-Address` / `NAS-Port-ID` (або Switch Location Group) усередині правила авторизації MAB в ISE обмежує радіус ураження при підміні MAC між будівлями?',
          a: 'Без привʼязки до локації/NAD зловмисник, який зчитав MAC з наліпки принтера на складі B, може підставити цей MAC із розетки в переговорній HQ і успадкувати профіль авторизації MAB складу B. Привʼязка `Device:Location` або `Endpoint:AssignedSite` у правилі AuthZ змушує цей MAC автентифікуватися ВИКЛЮЧНО зі своєї призначеної шафи/комутатора.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте `authentication host-mode single-host` проти `multi-domain` і `multi-auth` на порту Catalyst 9300, що обслуговує IP-телефон і принтер або некерований хаб.',
          a: '`single-host` допускає суворо 1 MAC загалом — ламаючи пару телефон+ПК; `multi-domain` допускає суворо 1 MAC Voice-домену плюс 1 MAC Data-домену (ідеально для Phone+PC, але блокує 2 Data-пристрої за хабом); `multi-auth` вимагає, щоб КОЖЕН окремий MAC на порту автентифікувався в ISE самостійно — захищаючи Phone+PC+Printer і виключаючи безкоштовне підключення, на відміну від `multi-host`.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка операційна пастка супроводу виникає, коли інженери налаштовують `switchport port-security mac-address sticky` без старіння на портах MAB для обʼєктових пристроїв і принтерів?',
          a: '`sticky` назавжди записує перший вивчений MAC у конфігурацію комутатора; коли персонал замінює зламаний принтер або настільний телефон без сповіщення NetOps, новий MAC порушує `maximum 1`, переводячи порт у `err-disabled` (`shutdown`) або відкидаючи трафік (`restrict`), доки інженер не увійде й не видалить старий sticky MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Як поєднання Catalyst `SISF` (`device-tracking`), `DAI` та `IPSG` з ISE `Anomalous Behavior Detection` блокує бокове просування, навіть якщо зловмисник клонував дійсний MAC принтера?',
          a: '`SISF + DAI + IPSG` жорстко привʼязують клонований MAC до його авторизованого DHCP IP і блокують ARP-спуфінг чи підміну статичного IP у VLAN. Одночасно ОС зловмисника видає невідповідні `DHCP Option 55` або `HTTP User-Agent` Windows/Linux через `Device Sensor`, змушуючи `ABD` в ISE негайно запустити `ANC Quarantine` `CoA`, поки суворий `dACL` блокує бокові переходи в RFC 1918.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Загартувати порт доступу MAB за допомогою `single-host`, `port-security` зі старінням і привʼязки до локації',
        objectives: [
          'Переконатися, що `violation restrict` відкидає несанкціонований другий MAC без вимкнення порту.',
          'Перевірити відхилення AuthZ в ISE при перенесенні MAC MAB на неавторизований комутатор іншої локації.'
        ],
        steps: [
          'Налаштуйте `Gi1/0/20` із `single-host`, `port-security maximum 1`, `aging time 60 type inactivity` та `violation restrict`.',
          'Підключіть два MAC через тестовий міні-хаб і перевірте, що `show port-security interface Gi1/0/20` збільшує `Security Violation Count`, залишаючи основний MAC у мережі.',
          'Додайте `Device:Location == Campus#Bldg1` до правила AuthZ принтера в ISE, перемістіть MAC на симульований комутатор `Bldg2` і перевірте відкат у `DenyAccess`.'
        ]
      }
    },
    {
      title: 'Utwardzanie MAB przed spoofingiem MAC: wiązanie lokalizacji, izolacja Host-Mode, Port-Security i SISF/ABD',
      designBrief:
        'Ograniczaj wrodzony brak kryptografii w MAB — łącząc wiązanie przełącznika/lokalizacji w ISE (`NAS-Port-ID` / Location Group), granice `host-mode` na Catalyst (`single-host` vs `multi-domain` vs `multi-auth`), bezpieczne z wygasaniem `port-security`, `SISF`/`DAI`/`IPSG` oraz autokwarantannę `Anomalous Behavior` w ISE.',
      overview:
        'MAC Authentication Bypass (`MAB`) zapewnia zerową tożsamość kryptograficzną: dowolne urządzenie wysyłające pojedynczą ramkę Ethernet ze sklonowanym adresem źródłowym MAC przechodzi `MAB` w warstwie 2. Choć bezgłowe drukarki, kontrolery dostępu fizycznego i czujniki przemysłowe nie dają firmom wyboru poza MAB, pozostawienie MAB bez utwardzenia zamienia każde gniazdko w holu czy sali konferencyjnej w darmowy most do korporacyjnego VLAN. Architektura NAC klasy Principal traktuje MAB wyłącznie jako **odkrywanie dopuszczenia na porcie**, ograniczone pięcioma mechanizmami kompensującymi: (1) powiązanie NAD/lokalizacji/portu w regułach AuthZ ISE; (2) ścisły `host-mode` w IOS-XE (`single-host` lub `multi-domain`, NIGDY niechroniony `multi-host`!); (3) `port-security` z deterministycznym starzeniem; (4) `SISF` + `DAI` + `IPSG` przeciw spoofingowi IP; oraz (5) rygorystycznie mikrosegmentowany `dACL`/`SGT` + kwarantanna anomalii `ABD`.',
      keyConcepts: [
        {
          term: 'Wiązanie w ISE z `Switch Location` i `NAS-IP-Address` / `NAS-Port-ID`',
          detail:
            'Nie pozwól, aby gniazdko w holu zaakceptowało MAC zasilacza UPS z serwerowni! Zawężaj reguły autoryzacji MAB warunkami `Device:Location == Building1-IDF` lub `RADIUS:NAS-IP-Address` + `Calling-Station-ID` / `Endpoint Custom Attribute (AssignedSwitch)`, tak aby autoryzowany MAC OT/drukarki podpięty na nieautoryzowanym piętrze lub w sali konferencyjnej natychmiast wpadał w `DenyAccess`.'
        },
        {
          term: '`host-mode` w IOS-XE: `single-host` vs `multi-domain` vs `multi-auth` vs `multi-host`',
          detail:
            '`multi-host` jest antywzorcem: gdy JEDEN host przejdzie MAB, KAŻDY kolejny MAC wpięty przez tani mini-hub na tym porcie przechodzi swobodnie bez uwierzytelniania! Stosuj `single-host` (maks. `1` MAC, idealny dla kamer/drukarek), `multi-domain` (maks. `1` Voice + `1` Data MAC, idealny dla Phone+PC) lub `multi-auth` (`N` indywidualnie uwierzytelnianych MAC, np. Phone+Printer+PC, każdy z własnym uwierzytelnianiem RADIUS).'
        },
        {
          term: '`switchport port-security` (`violation restrict` + `aging`) vs pułapki Sticky',
          detail:
            'Połączenie MAB z `switchport port-security maximum 1` + `violation restrict` blokuje podpięcie nieautoryzowanego huba lub dodatkowego laptopa obok działającego sprzętu. Unikaj trwałego bezterminowego `mac-address sticky`, chyba że wymiany sprzętu realizuje NetOps — inaczej wymiana zepsutej drukarki wprowadzi port w `err-disabled`, aż admin wyczyści sticky! Użyj `aging time 60 type inactivity` dla zbalansowanej higieny.'
        },
        {
          term: 'Wiązanie warstwy 2/3 przez `SISF` (`device-tracking`) + `DAI` + `IPSG` + `DHCP Snooping`',
          detail:
            'Nawet jeśli atakujący odepnie kamerę i podrobi jej MAC, funkcje Catalyst `ip dhcp snooping` + `ip arp inspection` + `ip verify source` (`SISF`) egzekwują powiązania IP-MAC-Port, blokując zatruwanie ARP i nieautoryzowane przejmowanie statycznego IP w VLAN-ie MAB.'
        },
        {
          term: 'ISE `Anomalous Behavior Detection (ABD)` + minimalne uprawnienia `dACL`/`SGT`',
          detail:
            'Jeśli pod sklonowanym MAC drukarki uruchomi się fałszywy laptop, jego system natychmiast zdradzi się sprzecznymi ramkami `DHCP Option 55`, `HTTP User-Agent` lub `LLDP` w `Device Sensor` — uruchamiając `ABD` w ISE do natychmiastowego wysłania `ANC Quarantine` `CoA`. Jednocześnie rygorystyczny `dACL`/`SGACL` ogranicza port wyłącznie do serwera wydruku/NVR (`TCP 9100`/`554`), blokując ruch boczny w RFC 1918.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przyznaj wprost, że MAB to **nie uwierzytelnianie**, lecz nieuwierzytelniona identyfikacja L2. Obroń 5-warstwowy model izolacji (`Location/Port Binding` + `single-host/multi-domain` + `aging port-security restrict` + `SISF/DAI/IPSG` + `dACL/SGT + ABD`), dzięki któremu atakujący po sklonowaniu MAC nie osiąga żadnej łączności bocznej i zostaje odcięty w sekundzie rozbieżności telemetrii OS.',
        'Warunki wstępne: zinwentaryzuj porty kaskadowe Phone+Printer vs dedykowane pojedyncze gniazda przed wdrożeniem `single-host` vs `multi-domain` / `multi-auth`, zweryfikuj `ip dhcp snooping trust` na wszystkich uplinkach przed włączeniem `DAI` / `IPSG` oraz zbierz profil bazowy atrybutów `Device Sensor`, by `ABD` nie dawał fałszywych alarmów przy legalnych aktualizacjach firmware.',
        'Ograniczenia platformy: łączenie `switchport port-security` z IBNS 2.0 na Catalyst 9000 wymaga weryfikacji w IOS-XE pod kątem trybu portu — `port-security` działa czysto z `single-host` / `multi-auth` na portach dostępowych w trybie `violation restrict` (unikaj `shutdown` w salach konferencyjnych!), natomiast `multi-host` nie może być nigdy używany w segmentacji Zero-Trust. Uwzględnij też limity tablic `SISF` (`device-tracking`: ~`4K–32K` wpisów na stos zależnie od modelu C9200/C9300).',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `switchport port-security mac-address sticky` (bez `aging`) LUB `violation shutdown` na 2000 portów biurkowych/drukarkowych zamienia zwykłe wymiany drukarek przez dział techniczny w masowe zgłoszenia `err-disabled` na helpdesku! Podobnie włączenie `ip arp inspection` (`DAI`) w VLAN-ie ze statycznymi sterownikami IoT bez `arp access-list` / statycznych wpisów `SISF` natychmiast wycina 100% ruchu ARP statycznych hostów!',
        'Deterministyczny rollback: utrzymuj tryb naruszeń `port-security` na `restrict` (odrzuca obcy drugi MAC z komunikatem syslog, pozostawiając prawowity port działający zamiast `shutdown`), a `DAI`/`IPSG` wdrażaj po uprzedniej weryfikacji `ip dhcp snooping`. Aby cofnąć nieoczekiwaną odmowę powiązania lokalizacji MAB, poszerz tymczasowo warunek Location w regule AuthZ ISE do poziomu całej lokalizacji na czas korekty własnego atrybutu `AssignedSite` końcówki.'
      ],
      cliTitles: [
        '5-warstwowo utwardzony port MAB na Catalyst 9300 + lokalizacyjne AuthZ w ISE (model symulowany)',
        'Weryfikacja Host-Mode, Port-Security, SISF oraz liczników naruszeń + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show port-security` potwierdza, że `Violation Mode: Restrict` przy `Maximum MAC Addresses: 1` zablokował drugi nieautoryzowany MAC (`Security Violation Count: 2`), utrzymując aktywny `single-host` MAB pod `xACSACLx-IP-PRINTER_9100_ONLY`.',
      comparisonTable: {
        title: 'Porównanie trybów `host-mode` IBNS 2.0 w IOS-XE i mechanizmów anty-spoofingowych',
        headers: ['Host Mode / kontrola', 'Maks. uwierzytelnionych MAC', 'Granica bezpieczeństwa', 'Właściwe dopasowanie korporacyjne'],
        rows: [
          ['`single-host`', 'Łącznie 1 MAC na porcie', 'Najbardziej rygorystyczny (blokuje huby/łańcuchy)', 'Dedykowane kamery IP, drukarki, kontrolery dostępu'],
          ['`multi-domain`', '1 Voice MAC + 1 Data MAC', 'Izoluje telefon (CDP/LLDP) od PC', 'Gniazda biurkowe obsługujące telefon IP + jeden komputer'],
          ['`multi-auth`', 'Wiele MAC, KAŻDY uwierzytelniany osobno', 'Brak jazdy na gapę; skaluje się na port', 'Telefon + PC + dodatkowe IoT na jednym gniazdku'],
          ['`multi-host`', '1 uwierzytelniony MAC otwiera WSZYSTKIE MAC', 'NIEBEZPIECZNE (pierwszy MAC otwiera bramę)', 'Unikać w kampusach Zero-Trust; wyłącznie awaryjnie'],
          ['`port-security` + `restrict`', 'Egzekwuje limit L2 MAC + starzenie', 'Odrzuca 2. MAC bez przejścia portu w err-disabled', 'Blokuje ciche obejścia przez mini-huby na portach MAB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dział techniczny wymienia zepsutą drukarkę na `Gi1/0/20`, a fabrycznie nowa drukarka nie może pobrać IP ani dotrzeć do ISE przez 60 minut',
          causes: [
            '`switchport port-security` przetrzymywał MAC zepsutej drukarki w `60-minutowym` liczniku starzenia bezczynności (`maximum 1`), powodując odrzucanie ramek z nowego MAC zastępczej drukarki przez `violation restrict`.'
          ],
          resolution: [
            'Wykonaj `clear port-security dynamic interface Gi1/0/20` (lub zrestartuj czysto port) i upewnij się, że `sticky` NIE jest na stałe wpisane na wymienialnych portach obiektowych MAB.'
          ]
        },
        {
          symptom:
            'Poprawna drukarka podpięta za telefonem IP Cisco (port `multi-domain`) nie uwierzytelnia się po zamianie komputera na drukarkę',
          causes: [
            'W trybie `multi-domain` dozwolony jest tylko 1 Data MAC. Jeśli sesja Data poprzedniego PC nie wygasła ani nie wyczyściła się przy link-down (ukrytym za wbudowanym switchem telefonu!), nowy Data MAC jest odrzucany jako naruszenie domeny.'
          ],
          resolution: [
            'Sprawdź `show access-session interface <if>`, aby zidentyfikować stary Data MAC za telefonem; skonfiguruj `multi-auth` lub dostrój timery `mac-move` / `inactivity` pod wymiany urządzeń za telefonem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego powiązanie `NAS-IP-Address` / `NAS-Port-ID` (lub Switch Location Group) wewnątrz reguły autoryzacji MAB w ISE ogranicza zasięg rażenia spoofingu MAC między budynkami?',
          a: 'Bez powiązania lokalizacji/NAD atakujący, który odczyta MAC z naklejki drukarki w Magazynie B, może podszyć się pod ten MAC w gniazdku sali konferencyjnej w HQ i odziedziczyć profil autoryzacji MAB Magazynu B. Powiązanie `Device:Location` lub `Endpoint:AssignedSite` w regule AuthZ zmusza ten MAC do uwierzytelniania WYŁĄCZNIE z przypisanej mu szafy/przełącznika.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj `authentication host-mode single-host` vs `multi-domain` vs `multi-auth` na porcie Catalyst 9300 obsługującym telefon IP i drukarkę lub niezarządzany hub.',
          a: '`single-host` dopuszcza ściśle 1 MAC łącznie — zrywając parę telefon+PC; `multi-domain` dopuszcza ściśle 1 MAC domeny Voice oraz 1 MAC domeny Data (idealne dla Phone+PC, lecz blokuje 2 urządzenia Data za hubem); `multi-auth` wymaga, by KAŻDY pojedynczy MAC na porcie uwierzytelnił się w ISE osobno — zabezpieczając Phone+PC+Printer przy zablokowaniu nieautoryzowanego podpinania jak w `multi-host`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka pułapka utrzymania operacyjnego powstaje, gdy inżynierowie konfigurują `switchport port-security mac-address sticky` bez starzenia na obiektowych i drukarkowych portach MAB?',
          a: '`sticky` zapisuje pierwszy nauczony MAC na stałe w konfiguracji przełącznika; gdy dział techniczny wymieni zepsutą drukarkę lub aparat telefoniczny bez powiadomienia NetOps, nowy MAC narusza `maximum 1`, zrzucając port w `err-disabled` (`shutdown`) lub odrzucając ruch (`restrict`), dopóki inżynier nie zaloguje się i nie usunie starego sticky MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak połączenie Catalyst `SISF` (`device-tracking`), `DAI` i `IPSG` z ISE `Anomalous Behavior Detection` blokuje ruch boczny nawet wtedy, gdy napastnik sklonuje ważny MAC drukarki?',
          a: '`SISF + DAI + IPSG` wiążą sklonowany MAC ściśle z autoryzowanym adresem IP z DHCP oraz blokują ARP spoofing i podszywanie pod statyczne IP w VLAN-ie. Równocześnie system atakującego zdradza się rozbieżnym `DHCP Option 55` lub `HTTP User-Agent` Windows/Linux przez `Device Sensor`, co skłania `ABD` w ISE do natychmiastowego wysłania `ANC Quarantine` `CoA`, podczas gdy ścisły `dACL` blokuje przeskoki boczne w RFC 1918.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzenie portu dostępowego MAB przez `single-host`, wygasające `port-security` i wiązanie lokalizacji',
        objectives: [
          'Potwierdzić, że `violation restrict` odrzuca nieautoryzowany drugi MAC bez wyłączania portu.',
          'Zweryfikować odrzucenie AuthZ w ISE po przeniesieniu MAC MAB do nieautoryzowanej lokalizacji przełącznika.'
        ],
        steps: [
          'Skonfiguruj `Gi1/0/20` z `single-host`, `port-security maximum 1`, `aging time 60 type inactivity` i `violation restrict`.',
          'Podłącz dwa adresy MAC przez testowy mini-hub i sprawdź, czy `show port-security interface Gi1/0/20` zwiększa `Security Violation Count`, utrzymując główny MAC online.',
          'Dodaj `Device:Location == Campus#Bldg1` do reguły AuthZ drukarki w ISE, przenieś MAC na symulowany przełącznik `Bldg2` i zweryfikuj przejście do `DenyAccess`.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. ise-randomized-mac-apple-android-win
  // =========================================================================
  regTopic(
    'cisco',
    'ise-randomized-mac-apple-android-win',
    {
      title: 'Рандомізовані MAC-адреси в Cisco ISE 3.4: виявлення LAA на iOS/macOS/Android/Windows, Guest Caching та EAP-TLS',
      designBrief:
        'Запобігайте циклам порталу BYOD, «амнезії» Guest MAC Caching та роздуванню БД PAN через рандомізацію MAC в Apple iOS/macOS (`Fixed` проти `Rotating`), Android 10+ і Windows 11 — використовуючи бітову математику LAA, виявлення `isRandomMAC` в ISE, профілі Wi-Fi MDM і політики Purge з коротким TTL.',
      overview:
        'Сучасні клієнтські ОС — Apple iOS 14–18+ і macOS Sequoia (`Private Wi-Fi Address` із режимами `Off`, `Fixed` і `Rotating`!), Android 10–15+ та Windows 11 (`Random Hardware Addresses`) — за замовчуванням генерують **Locally Administered Addresses (LAA)** на кожен SSID або за періодичним графіком ротації (`24 год`–`14 днів`). Будь-який процес NAC, який вважає `Calling-Station-ID` (MAC клієнта) незмінним апаратним відбитком — наприклад, **Guest MAC Caching**, **реєстрація пристроїв на порталі ISE BYOD**, **статичні білі списки MAC** або **привʼязаний до MAC карантин ANC** — систематично ламається. Cisco ISE 3.3/3.4 нативно позначає рандомізовані MAC за бітом IEEE LAA, даючи змогу точно перенаправляти їх політиками, застосовувати короткі TTL Purge і плавно переходити до привʼязаного до ідентичності `EAP-TLS` / `TEAP`.',
      keyConcepts: [
        {
          term: 'Математика біта IEEE 802.3 LAA (`x2`, `x6`, `xA`, `xE` — друга шістнадцяткова цифра)',
          detail:
            'У першому октеті MAC-адреси (`b7 b6 ... b1 b0`) біт `b0` (`0x01`) позначає Unicast (`0`) чи Multicast (`1`), а біт `b1` (`0x02`) — **UAA (`0`, прошитий OUI)** проти **LAA (`1`, локально адміністрований/рандомізований)**! Отже, БУДЬ-ЯКИЙ unicast MAC, чий другий hex-символ дорівнює **`2`, `6`, `A` або `E`** (напр., `DA:19:...`, `02:44:...`, `96:81:...`), математично є LAA (`(octet0 & 0x02) == 2`).'
        },
        {
          term: 'Режими `Off` проти `Fixed` і `Rotating` в Apple iOS 18 / macOS Sequoia',
          detail:
            'iOS 18 / macOS Sequoia замінили просте вмикання/вимикання Private Wi-Fi Address на три режими: `Off` (справжній апаратний MAC), `Fixed` (стабільний LAA на конкретний SSID) та **`Rotating`** (генерує абсолютно новий LAA приблизно раз на 2 тижні або після відключення — спеціально активується на відкритих/PSK гостьових SSID!). За режиму `Rotating` навіть 30-денний Guest MAC Caching ламається посеред місяця.'
        },
        {
          term: 'Чому `Guest MAC Caching`, `BYOD My Devices` і `MAC-ANC` ламаються при рандомізації',
          detail:
            'Гостьові портали Sponsored/Hotspot реєструють поточний MAC клієнта в `GuestEndpoints`, щоб відвідувачі оминали Captive Portal протягом 7–30 днів. Щойно iOS/Android змінює свій LAA MAC, ISE бачить непізнаний MAC (`Unknown`), знову проганяє користувача через вхід на Captive Portal і залишає осиротілі старі MAC зʼїдати простір БД `GuestEndpoints` (водночас оминаючи привʼязаний до MAC карантин `ANC`!).'
        },
        {
          term: 'Нативне виявлення `isRandomMAC` в ISE і гачки `Random MAC` у профілюванні/AuthZ',
          detail:
            'Cisco ISE 3.x автоматично перевіряє біт-1 першого октету MAC (`EndPoint:isRandomMAC == true` / позначка `Random MAC` у Context Visibility). Архітектори можуть скеровувати рандомізовані MAC на корпоративних порталах онбордингу на інформаційну сторінку («Вимкніть Private Wi-Fi Address для реєстрації BYOD») АБО задавати скорочений TTL гостьових сесій, водночас не допускаючи LAA MAC до жодного правила `Static MAB`.'
        },
        {
          term: 'Акуратна нейтралізація рандомізації: `MDM Wi-Fi Profiles` + `EAP-TLS`/`TEAP`',
          detail:
            'Керовані корпоративні пристрої (`Intune`/`Jamf`) отримують MDM Wi-Fi payload, що явно задає `DisableAssociationMACRandomization = true` (`Apple`) / `RandomizedMAC = Disabled` (`Windows/Android`). Ба більше, **`EAP-TLS`** автентифікує незмінний `SAN` X.509 сертифіката, а не MAC — отже iPhone з `EAP-TLS` безперебійно працює навіть якщо користувач вручну знову увімкне Private Address!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко викладіть бітову математику LAA (`другий hex-нібл у {2,6,A,E}`) та покажіть контраст, як `EAP-TLS` відвʼязує ідентичність від L2 MAC, тоді як `MAB` і `Guest MAC Caching` залишаються жорстко привʼязаними до сталості MAC. Підкресліть модель Apple `Fixed` проти `Rotating` Private Address і поясніть, чому `Guest` SSID повинні приймати рандомізацію коректно з короткими вікнами Purge, а `Corporate` SSID — спиратися на `MDM` + `EAP-TLS`.',
        'Передумови: розгорніть `DisableAssociationMACRandomization` у корпоративних MDM Wi-Fi профілях для SSID `EAP-TLS` / `BYOD`, переконайтеся, що `Endpoint Purge` в ISE містить окреме правило з коротким TTL (`7–14 днів`) для кінцевих точок `isRandomMAC == true`, і протестуйте поведінку iOS 18 / Android 14+ на обох SSID (Open/OWE Guest і WPA3-Enterprise) перед фіналізацією тривалості MAC Caching.',
        'Обмеження платформи: врахуйте тонкий граничний випадок: невелика частка легітимних віртуалізованих NIC, інтерфейсів Hyper-V/Docker і кастомних локально адміністрованих корпоративних MAC ТАКОЖ виставляє біт LAA (`x2/x6/xA/xE`)! Ніколи не відкидайте `isRandomMAC == true` сліпо на дротових портах серверів чи гіпервізорів — обмежуйте блокування random-MAC суворо бездротовими корпоративними правилами Guest/BYOD/MAB, а не `EAP-TLS` чи транками віртуалізації.',
        'Попередження про операційний ризик: залишення кінцевих точок `Randomized MAC` без очищення в `GuestEndpoints` чи `RegisteredDevices` у великій лікарні, університеті чи торговому центрі генерує десятки тисяч мертвих записів MAC щомісяця — роздуваючи реплікацію БД PAN і вичерпуючи ліміти `Max Devices` на користувача (напр., `5 пристроїв на користувача BYOD`), через що співробітники блокуються при спробі зареєструвати новий ноутбук після того, як iOS тричі змінив MAC їхнього телефона!',
        'Детермінований відкат: тримайте інформаційні портали `isRandomMAC` або скорочення гостьових TTL ізольованими в окремих бездротових Policy Sets `Guest`/`BYOD`. Якщо легітимні MAC `VM` або `Docker` на дротових портах викликають хибні блокування random-MAC, негайно звузьте умову `isRandomMAC` в AuthZ суворо до `Wireless_802.1X` / `Wireless_MAB` (`RADIUS:NAS-Port-Type == Wireless - IEEE 802.11`).'
      ],
      cliTitles: [
        'Запобіжники AuthZ в ISE для Random-MAC, захист квоти BYOD Max-Device і модель Purge (симульована модель)',
        'Перевірка виявлення біта LAA та телеметрія Random MAC на C9800/ISE + симульований вивід'
      ],
      expected:
        'Simulated evidence: перший октет `0xDA` (`b1 = 1`, другий hex-нібл `A`) виставляє `Random MAC: TRUE` в ISE Context Visibility; `EAP-TLS` безперешкодно автентифікується через X.509 `SAN`, тоді як неонбордована реєстрація BYOD перехоплює ротаційні LAA ще до вичерпання квот пристроїв користувача.',
      comparisonTable: {
        title: 'Поведінка рандомізації MAC у різних ОС та стратегія виживання в Cisco ISE',
        headers: ['ОС / режим', 'Поведінка MAC', 'Що ламає в ISE?', 'Архітектурне помʼякшення'],
        rows: [
          ['iOS 18 / macOS Sequoia (`Fixed`)', 'Один LAA на конкретний SSID', 'Білі списки MAB, якщо MAC переписаний із наліпки', 'Використовуйте `EAP-TLS` + MDM `DisableAssociationMACRandomization`'],
          ['iOS 18 / macOS Sequoia (`Rotating`)', 'Новий LAA кожні ~2 тижні / на відкритому SSID', 'Guest MAC Caching та квота `Max Devices` у BYOD', 'Короткий Guest TTL + `7-денний` Random-MAC Purge + підказка `isRandomMAC`'],
          ['Android 10–15+ (`Per-SSID`)', 'Випадковий LAA на SSID (нестійкий у відкритих)', 'Збереження Guest Portal та привʼязаний до MAC `ANC`', 'Забезпечте `EAP-TLS` через MDM; використовуйте блокування AD замість MAC-ANC'],
          ['Windows 11 (`Random Hardware`)', 'Випадковий на SSID або щоденно на Open Wi-Fi', 'Застаріле відстеження PEAP/MAB без MDM', 'Розгорніть Intune Wi-Fi payload із вимкненням рандомізації + `TEAP`/`EAP-TLS`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Співробітники впираються в `Maximum Registered Devices (5/5) Exceeded` на порталі ISE BYOD, хоча володіють лише одним iPhone і одним iPad',
          causes: [
            'Користувачі підключалися до `BYOD` SSID з увімкненою iOS `Rotating` Private Wi-Fi Address, створивши 5 різних записів LAA MAC, привʼязаних до їхнього імені AD у `RegisteredDevices`, без очищення.'
          ],
          resolution: [
            'Увімкніть виявлення `isRandomMAC == true` у правилі AuthZ порталу BYOD для перенаправлення користувачів на чітку інструкцію перемкнути Private Address у `Off`/`Fixed` (або вимкніть через MDM) і заплануйте `7-денний` Purge для незареєстрованих/неактивних LAA-точок.'
          ]
        },
        {
          symptom:
            'Сервери Linux із Hyper-V/Docker на дротових портах Catalyst раптом потрапляють під правило блокування `Random-MAC`',
          causes: [
            'Віртуальні vNIC (`02:...`, `06:...`, `DA:...`) цілком законно використовують Locally Administered Addresses (`LAA bit = 1`), а правилу блокування `isRandomMAC` бракувало умови `Wireless - IEEE 802.11`.'
          ],
          resolution: [
            'Обмежуйте попередження/заборони порталу `isRandomMAC` суворо до бездротових Policy Sets `Guest`/`BYOD`, ніколи не застосовуючи відхилення LAA глобально на дротових серверах чи для `EAP-TLS`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Cisco ISE і Catalyst 9800/9300 можуть математично ідентифікувати `Locally Administered (Randomized) MAC`-адресу за першим октетом у шістнадцятковій системі?',
          a: 'Перевірте другий найменш значущий біт (`bit 1`, значення `0x02`) першого октету MAC (біт `U/L`). Коли `U/L = 1` на unicast MAC (`bit 0 = 0`), MAC адмініструється локально, а не прошитий вендорським OUI — отже, будь-який unicast MAC, у якого друга hex-цифра дорівнює **`2`, `6`, `A` або `E`** (напр., `DA:19:...` або `02:44:...`), автоматично позначається як LAA / рандомізований MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `Rotating` Private Wi-Fi Addresses в iOS/macOS (режим `Fixed` проти `Rotating`) зривають одночасно ISE Guest MAC Caching і збереження сесії на порталі BYOD?',
          a: 'Режим `Fixed` утримує один LAA на SSID між перепідключеннями, тоді як режим `Rotating` (стандартний на Open/Guest SSID в iOS 18+/macOS Sequoia) періодично (~кожні 2 тижні) генерує зовсім новий випадковий MAC. Кожна ротація MAC стирає збіги Guest MAC Cache — змушуючи знову входити на captive portal — і реєструє дублікати пристроїв у межах квоти `Max Devices` користувача BYOD.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розгортання `EAP-TLS` / `TEAP` через MDM (`Intune`/`Jamf`) повністю усуває збої від рандомізації MAC, навіть якщо користувач вручну знову ввімкне Private Address?',
          a: 'Профілі Wi-Fi в MDM явно передають `DisableAssociationMACRandomization = true` для придушення рандомізації на корпоративному SSID; крім того, навіть якщо користувач примусово поверне перемикач ОС вручну, `EAP-TLS` / `TEAP` авторизує ідентичність суворо за `SAN` X.509 сертифіката + відповідністю AD/MDM, а не за `Calling-Station-ID` (MAC-адресою).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому адміністратори ISE повинні поєднувати виявлення `Random MAC` із короткостроковою політикою `Endpoint Purge Policy` (наприклад, 7–14 днів) на гостьових/відкритих SSID?',
          a: 'Оскільки ротовані рандомізовані MAC ніколи не автентифікуються вдруге після завершення свого інтервалу ротації, їх залишення без очищення накопичує сотні тисяч постійних осиротілих рядків MAC у базі PAN — сповільнюючи резервне копіювання, пошук у Context Visibility та вичерпуючи ліміти реєстрації користувачів `BYOD`. Точковий `7–14 денний` purge за `InactivityDays` для `isRandomMAC == true` утримує БД компактною.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявити LAA рандомізовані MAC і забезпечити точкове бездротове керування Random-MAC',
        objectives: [
          'Розшифрувати LAA MAC (`x2/x6/xA/xE`) та перевірити поведінку прапорця `isRandomMAC` в ISE.',
          'Зберегти працездатність `EAP-TLS` під LAA, захистивши квоти пристроїв BYOD.'
        ],
        steps: [
          'Протестуйте бездротового клієнта `EAP-TLS` із LAA MAC (`DA:19:44:AA:88:21`) і переконайтеся, що `AuthZ` успішно проходить за `SAN` сертифіката, не покладаючись на OUI.',
          'Підключіть тестового клієнта до Policy Set `BYOD` / `Guest` із LAA MAC і простежте, як `Block_RandomMAC_BYOD_Registration` викликає перенаправлення на інструкційний портал.',
          'Переконайтеся, що `Purge_Stale_RandomMACs_7d` націлена на `isRandomMAC == true` при `StaticGroupAssignment == false`, тож дротові Hyper-V/статичні пристрої лишаються недоторканими.'
        ]
      }
    },
    {
      title: 'Losowe adresy MAC w Cisco ISE 3.4: wykrywanie LAA w iOS/macOS/Android/Windows, Guest Caching i EAP-TLS',
      designBrief:
        'Zapobiegaj pętlom portalu BYOD, amnezji Guest MAC Caching oraz puchnięciu bazy PAN wywoływanym przez losowanie MAC w Apple iOS/macOS (`Fixed` vs `Rotating`), Android 10+ i Windows 11 — wykorzystując matematykę bitu LAA, detekcję `isRandomMAC` w ISE, profile Wi-Fi MDM oraz polityki Purge z krótkim TTL.',
      overview:
        'Współczesne klienckie systemy operacyjne — Apple iOS 14–18+ i macOS Sequoia (`Private Wi-Fi Address` z trybami `Off`, `Fixed` oraz `Rotating`!), Android 10–15+ i Windows 11 (`Random Hardware Addresses`) — domyślnie generują **Locally Administered Addresses (LAA)** per SSID lub według okresowego harmonogramu rotacji (`24h`–`14d`). Każdy proces NAC zakładający, że `Calling-Station-ID` (MAC klienta) jest niezmiennym odciskiem sprzętowym — jak **Guest MAC Caching**, **rejestracja urządzeń w portalu ISE BYOD**, **statyczne białe listy MAC** czy **kwarantanna ANC powiązana z MAC** — cyklicznie zawodzi. Cisco ISE 3.3/3.4 natywnie flaguje losowe adresy MAC przez bit IEEE LAA, umożliwiając celowane przekierowania polityką, czyszczenie krótkim TTL oraz płynną migrację do opartego na tożsamości `EAP-TLS` / `TEAP`.',
      keyConcepts: [
        {
          term: 'Matematyka bitu IEEE 802.3 LAA (`x2`, `x6`, `xA`, `xE` jako druga cyfra szesnastkowa)',
          detail:
            'W pierwszym oktecie adresu MAC (`b7 b6 ... b1 b0`) bit `b0` (`0x01`) oznacza Unicast (`0`) vs Multicast (`1`), natomiast bit `b1` (`0x02`) oznacza **UAA (`0`, wypalony OUI)** vs **LAA (`1`, lokalnie administrowany/losowy)**! Dlatego KAŻDY unicast MAC, którego druga cyfra hex to **`2`, `6`, `A` lub `E`** (np. `DA:19:...`, `02:44:...`, `96:81:...`), jest matematycznie adresem LAA (`(octet0 & 0x02) == 2`).'
        },
        {
          term: 'Tryby `Off` vs `Fixed` vs `Rotating` w Apple iOS 18 / macOS Sequoia',
          detail:
            'iOS 18 / macOS Sequoia zastąpiły proste włącz/wyłącz Private Wi-Fi Address trzema zachowaniami: `Off` (prawdziwy sprzętowy MAC), `Fixed` (stabilny LAA per SSID) oraz **`Rotating`** (zmienia się na zupełnie nowy LAA co ~2 tygodnie lub po rozłączeniu — wyzwalane specjalnie w otwartych/PSK sieciach Guest!). W trybie `Rotating` nawet 30-dniowy Guest MAC Caching psuje się w połowie miesiąca.'
        },
        {
          term: 'Dlaczego `Guest MAC Caching`, `BYOD My Devices` i `MAC-ANC` zawodzą przy losowaniu',
          detail:
            'Portale Guest Sponsored/Hotspot zapisują bieżący MAC klienta w `GuestEndpoints`, aby powracający goście omijali Captive Portal przez 7–30 dni. Z chwilą rotacji LAA MAC w iOS/Androidzie ISE widzi nieznany MAC (`Unknown`), ponownie wymusza logowanie przez Captive Portal i pozostawia osierocone stare MAC zajmujące przestrzeń bazy `GuestEndpoints` (jednocześnie omijając powiązaną z MAC kwarantannę `ANC`!).'
        },
        {
          term: 'Natywne wykrywanie `isRandomMAC` w ISE i punkty zaczepienia `Random MAC` w Profilowaniu/AuthZ',
          detail:
            'Cisco ISE 3.x automatycznie sprawdza bit-1 pierwszego oktetu MAC (`EndPoint:isRandomMAC == true` / znacznik `Random MAC` w Context Visibility). Architekci mogą kierować losowe MAC na korporacyjnych portalach onboardingu do strony instruktażowej („Wyłącz Private Wi-Fi Address do rejestracji BYOD”) LUB wymuszać krótszy TTL sesji gościnnych, nie dopuszczając LAA MAC do żadnej reguły `Static MAB`.'
        },
        {
          term: 'Czyste unikanie losowania: `MDM Wi-Fi Profiles` + `EAP-TLS`/`TEAP`',
          detail:
            'Zarządzane urządzenia firmowe (`Intune`/`Jamf`) otrzymują profil Wi-Fi MDM ustawiający jawnie `DisableAssociationMACRandomization = true` (`Apple`) / `RandomizedMAC = Disabled` (`Windows/Android`). Co jeszcze lepsze, **`EAP-TLS`** uwierzytelnia niezmienny `SAN` certyfikatu X.509 zamiast adresu MAC — dzięki czemu iPhone z `EAP-TLS` działa bez zarzutu nawet wtedy, gdy użytkownik ręcznie włączy z powrotem Private Address!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw przejrzyście matematykę bitu LAA (`druga cyfra hex w {2,6,A,E}`) i zestaw, jak `EAP-TLS` odwiązuje tożsamość od warstwy L2 MAC, podczas gdy `MAB` i `Guest MAC Caching` pozostają ściśle zależne od trwałości MAC. Podkreśl model Apple `Fixed` vs `Rotating` Private Address oraz wyjaśnij, czemu sieci `Guest` powinny akceptować losowanie z krótkim oknem Purge, a sieci `Corporate` opierać się na `MDM` + `EAP-TLS`.',
        'Warunki wstępne: wypchnij `DisableAssociationMACRandomization` w korporacyjnych profilach Wi-Fi MDM dla SSID `EAP-TLS` / `BYOD`, upewnij się, że `Endpoint Purge` w ISE zawiera dedykowaną regułę z krótkim TTL (`7–14 dni`) dla końcówek `isRandomMAC == true`, i przetestuj iOS 18 / Android 14+ na obu SSID (Open/OWE Guest i WPA3-Enterprise) przed ustaleniem czasów życia MAC Caching.',
        'Ograniczenia platformy: pamiętaj o istotnym przypadku brzegowym: niewielki odsetek legalnych kart wirtualnych, interfejsów Hyper-V/Docker i własnych lokalnie administrowanych korporacyjnych adresów MAC RÓWNIEŻ ma ustawiony bit LAA (`x2/x6/xA/xE`)! Nigdy nie odrzucaj `isRandomMAC == true` na ślepo na przewodowych portach serwerów lub hiperwizorów — ograniczaj blokady losowych MAC wyłącznie do bezprzewodowych reguł Guest/BYOD/MAB, a nie `EAP-TLS` czy trunków wirtualizacji.',
        'Ostrzeżenie o ryzyku operacyjnym: pozostawianie końcówek `Randomized MAC` bez czyszczenia w `GuestEndpoints` lub `RegisteredDevices` w dużym szpitalu, na uczelni lub w obiekcie handlowym generuje dziesiątki tysięcy martwych rekordów MAC miesięcznie — rozdymając replikację bazy PAN i wyczerpując limity `Max Devices` na użytkownika (np. `5 urządzeń na użytkownika BYOD`), przez co pracownicy nie mogą zarejestrować nowego laptopa po tym, jak iOS trzykrotnie zrotuje MAC ich telefonu!',
        'Deterministyczny rollback: utrzymuj portale instruktażowe `isRandomMAC` lub skrócenia TTL dla gości odizolowane w dedykowanych bezprzewodowych Policy Sets `Guest`/`BYOD`. Jeśli legalne MAC maszyn `VM` lub `Docker` na portach przewodowych wywołają fałszywe odrzucenia random-MAC, natychmiast zawęź warunek `isRandomMAC` w AuthZ ściśle do `Wireless_802.1X` / `Wireless_MAB` (`RADIUS:NAS-Port-Type == Wireless - IEEE 802.11`).'
      ],
      cliTitles: [
        'Zabezpieczenia AuthZ w ISE dla Random-MAC, ochrona limitu BYOD Max-Device i model Purge (model symulowany)',
        'Weryfikacja wykrywania bitu LAA oraz telemetria Random MAC w C9800/ISE + symulowany wynik'
      ],
      expected:
        'Simulated evidence: pierwszy oktet `0xDA` (`b1 = 1`, druga cyfra hex `A`) ustawia `Random MAC: TRUE` w ISE Context Visibility; `EAP-TLS` uwierzytelnia się płynnie przez `SAN` X.509, podczas gdy niezakończona rejestracja BYOD przechwytuje rotujące LAA przed wyczerpaniem limitu urządzeń użytkownika.',
      comparisonTable: {
        title: 'Zachowanie losowania MAC w systemach operacyjnych i strategia przetrwania w Cisco ISE',
        headers: ['System / tryb', 'Zachowanie adresu MAC', 'Co psuje w ISE?', 'Mitygacja architektoniczna'],
        rows: [
          ['iOS 18 / macOS Sequoia (`Fixed`)', 'Jeden stały LAA na dany SSID', 'Białe listy MAB, gdy MAC spisano z naklejki', 'Użyj `EAP-TLS` + MDM `DisableAssociationMACRandomization`'],
          ['iOS 18 / macOS Sequoia (`Rotating`)', 'Nowy LAA co ~2 tygodnie / na otwartym SSID', 'Guest MAC Caching i limit `Max Devices` BYOD', 'Krótki Guest TTL + `7-dniowy` Random-MAC Purge + komunikat `isRandomMAC`'],
          ['Android 10–15+ (`Per-SSID`)', 'Losowy LAA per SSID (nietrwały w otwartych)', 'Trwałość portalu Guest i `ANC` powiązane z MAC', 'Wymuś `EAP-TLS` przez MDM; stosuj blokadę konta AD zamiast MAC-ANC'],
          ['Windows 11 (`Random Hardware`)', 'Losowy per SSID lub dziennie na Open Wi-Fi', 'Starsze śledzenie PEAP/MAB bez MDM', 'Wypchnij profil Wi-Fi Intune wyłączający losowanie + `TEAP`/`EAP-TLS`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Pracownicy trafiają na błąd `Maximum Registered Devices (5/5) Exceeded` w portalu ISE BYOD, mimo że posiadają tylko jednego iPhone’a i jednego iPada',
          causes: [
            'Użytkownicy łączyli się z SSID `BYOD` z włączonym w iOS trybem `Rotating` Private Wi-Fi Address, tworząc 5 różnych wpisów LAA MAC powiązanych z ich nazwą konta AD w `RegisteredDevices` bez czyszczenia.'
          ],
          resolution: [
            'Włącz wykrywanie `isRandomMAC == true` w regule AuthZ portalu BYOD, kierując użytkowników do przejrzystej instrukcji przełączenia Private Address na `Off`/`Fixed` (lub wyłącz przez MDM), i zaplanuj `7-dniowy` Purge dla niezapisanych/nieaktywnych końcówek LAA.'
          ]
        },
        {
          symptom:
            'Serwery Linux Hyper-V/Docker na przewodowych portach Catalyst niespodziewanie wpadają w regułę blokującą `Random-MAC`',
          causes: [
            'Wirtualne karty vNIC (`02:...`, `06:...`, `DA:...`) legalnie używają Locally Administered Addresses (`LAA bit = 1`), a regule blokującej `isRandomMAC` zabrakło warunku `Wireless - IEEE 802.11`.'
          ],
          resolution: [
            'Zawęź ostrzeżenia/ograniczenia portalu `isRandomMAC` ściśle do bezprzewodowych Policy Sets `Guest`/`BYOD`, nigdy nie stosując odrzucania LAA globalnie na przewodowych serwerach ani dla `EAP-TLS`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Cisco ISE oraz Catalyst 9800/9300 potrafią matematycznie rozpoznać adres `Locally Administered (Randomized) MAC` po pierwszym oktecie szesnastkowym?',
          a: 'Sprawdź drugi najmniej znaczący bit (`bit 1`, wartość `0x02`) pierwszego oktetu MAC (bit `U/L`). Gdy `U/L = 1` przy unicast MAC (`bit 0 = 0`), MAC jest administrowany lokalnie zamiast wypalonego OUI producenta — więc każdy unicast MAC mający jako drugą cyfrę hex **`2`, `6`, `A` lub `E`** (jak `DA:19:...` albo `02:44:...`) zostaje automatycznie oflagowany jako LAA / losowy MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego adresy `Rotating` Private Wi-Fi Addresses w iOS/macOS (tryb `Fixed` vs `Rotating`) zrywają jednocześnie ISE Guest MAC Caching i trwałość portalu BYOD?',
          a: 'Tryb `Fixed` utrzymuje jeden LAA na SSID między ponownymi połączeniami, natomiast tryb `Rotating` (domyślny dla sieci Open/Guest w iOS 18+/macOS Sequoia) okresowo (~co 2 tygodnie) generuje zupełnie nowy losowy MAC. Każda rotacja MAC zeruje trafienia Guest MAC Cache — wymuszając ponowne logowanie w captive portalu — i rejestruje zduplikowane wpisy w ramach limitu `Max Devices` użytkownika BYOD.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak wdrożenie `EAP-TLS` / `TEAP` przez MDM (`Intune`/`Jamf`) całkowicie eliminuje problemy z losowaniem MAC, nawet jeśli użytkownik ręcznie włączy z powrotem Private Address?',
          a: 'Profile Wi-Fi MDM jawnie przekazują `DisableAssociationMACRandomization = true`, wyłączając losowanie na firmowym SSID; ponadto nawet gdyby użytkownik ręcznie przywrócił przełącznik w systemie, `EAP-TLS` / `TEAP` autoryzuje tożsamość wyłącznie na podstawie `SAN` certyfikatu X.509 + zgodności AD/MDM, ignorując `Calling-Station-ID` (adres MAC).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego administratorzy ISE powinni łączyć wykrywanie `Random MAC` z krótkookresową polityką `Endpoint Purge Policy` (np. 7–14 dni) na sieciach Guest/Open SSID?',
          a: 'Ponieważ rotujące losowe MAC nigdy nie uwierzytelniają się ponownie po upływie okresu rotacji, brak ich czyszczenia gromadzi setki tysięcy trwałych osieroconych wierszy MAC w bazie PAN — spowalniając backupy, wyszukiwania w Context Visibility oraz wyczerpując limity rejestracji na użytkownika `BYOD`. Zawężony `7–14 dniowy` purge po `InactivityDays` dla `isRandomMAC == true` utrzymuje bazę smukłą.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie losowych MAC LAA oraz egzekwowanie bezprzewodowej polityki Random-MAC',
        objectives: [
          'Zdekodować adresy LAA MAC (`x2/x6/xA/xE`) i zweryfikować działanie flagi `isRandomMAC` w ISE.',
          'Utrzymać działanie `EAP-TLS` pod LAA przy jednoczesnej ochronie limitów urządzeń BYOD.'
        ],
        steps: [
          'Przetestuj bezprzewodowego klienta `EAP-TLS` z adresem LAA MAC (`DA:19:44:AA:88:21`) i potwierdź, że `AuthZ` kończy się sukcesem po `SAN` certyfikatu bez polegania na OUI.',
          'Podłącz klienta testowego do Policy Set `BYOD` / `Guest` z adresem LAA MAC i zaobserwuj, jak `Block_RandomMAC_BYOD_Registration` wyzwala przekierowanie na portal instruktażowy.',
          'Zweryfikuj, czy `Purge_Stale_RandomMACs_7d` celuje w `isRandomMAC == true` przy `StaticGroupAssignment == false`, pozostawiając przewodowe maszyny Hyper-V/statyczne nietknięte.'
        ]
      }
    }
  );

  // =========================================================================
  // 17. ise-passive-id-wmi-ad-agent-syslog
  // =========================================================================
  regTopic(
    'cisco',
    'ise-passive-id-wmi-ad-agent-syslog',
    {
      title: 'Архітектура Cisco ISE PassiveID: AD Agent проти опитування WMI, парсери Syslog, Endpoint Probe і pxGrid 2.0',
      designBrief:
        'Забезпечте видимість відповідності користувач-IP для фаєрволів без розгортання 802.1X всюди — проектуючи `PassiveID` у Cisco ISE 3.4 (`AD Agent` проти `WMI` після посилення DCOM `KB5004442`, `Syslog` і перевірку застарілих IP `Endpoint Probe`), що живить NGFW і SNA через `pxGrid 2.0`.',
      overview:
        'Багатьом підприємствам потрібне фільтрування на фаєрволах з урахуванням користувача (`Firepower`/`FTD`, `Palo Alto`, `Stealthwatch/SNA`) на застарілих комутаторах, у середовищах VDI або на етапах міграції brownfield за місяці до завершення повного впровадження `802.1X`. **Cisco ISE PassiveID** (`Work Centers > PassiveID`) збирає події входу Windows та Kerberos у реальному часі (`4624`, `4768`, `4769`, `4770`) разом із потоками `Syslog` від VPN/DHCP/Wi-Fi, формуючи авторитетну живу таблицю `IP-to-User-to-AD-Group` — публікуючи контекст через **`pxGrid 2.0`** або керуючи політиками **`EasyConnect`** ISE. Вибір між опитуванням `WMI`, `AD Agent` і `Syslog` поряд з усуненням дрейфу застарілих звʼязків DHCP IP-користувач є основою інженерії PassiveID.',
      keyConcepts: [
        {
          term: '`AD Agent` проти безагентного опитування `WMI` (вплив DCOM `KB5004442`)',
          detail:
            'Безагентний `WMI` опитує контролери домену Windows через `TCP/135` + динамічні порти RPC (`49152–65535`) — просто для малих лабораторій, але вразливо до розповзання портів фаєрволів, навантаження CPU на DC та загартування підпису DCOM RPC від Microsoft (`KB5004442`, що вимагає `Packet Privacy`!). Розгортання легкого **ISE AD Agent** на виділених рядових серверах Windows ефективно зчитує Security Event Logs DC захищеними каналами з набагато вищим масштабом EPS.'
        },
        {
          term: 'Слухачі `Syslog` і багатокористувацькі пастки `Terminal Services / Citrix`',
          detail:
            'Парсери `Syslog` PassiveID приймають події входу від сторонніх VPN-концентраторів, бездротових контролерів та шлюзів Linux/Kerberos — закриваючи входи поза AD. Застереження: на спільних **термінальних серверах Citrix/RDS** 50 користувачів ділять ОДИН IP сервера (`10.50.80.10`), через що одно-IP зіставлення PassiveID перезаписують одне одного (`перемагає останній вхід`), якщо не застосовано спеціальні агенти Terminal Server чи правила виключення фаєрвола!'
        },
        {
          term: '`Endpoint Probe` (`Active Verification`) проти дрейфу застарілих IP-to-User',
          detail:
            'Ноутбуки Windows рідко фіксують чисту подію `Logoff` (`4634`), коли кришку закривають і переходять між Wi-Fi та дротовим доком — залишаючи старі привʼязки IP-to-User висіти вже після того, як DHCP перепризначив цей IP іншому користувачу! **Endpoint Probe** ISE активно опитує робочу станцію (`WMI` / зворотна перевірка `DNS` / `NetBIOS`) при дублюванні входу з одного IP або періодично перед старінням, підтверджуючи, хто *фактично* залогінений на цьому IP.'
        },
        {
          term: 'Публікація контексту PassiveID через `pxGrid 2.0` (`WebSocket` + `REST`)',
          detail:
            'Вузли PSN/pxGrid ISE транслюють `Session Directory` (обʼєднані `802.1X` + `PassiveID`!) через `pxGrid 2.0` (`TCP/8910` WebSockets + REST) до Cisco Secure Firewall Management Center (`FMC`), Stealthwatch (`SNA`) чи сторонніх SIEM/NGFW — утримуючи пріоритет `Active 802.1X` суворо вищим за `PassiveID` щоразу, коли обидва існують для одного IP.'
        },
        {
          term: 'Межі ISE `EasyConnect` (авторизація через PassiveID)',
          detail:
            'В `EasyConnect` комутатор Catalyst спершу автентифікує ПК через `MAB`, а ISE перевіряє `PassiveID` (`User` уже увійшов до AD із цього IP), щоб проштовхнути `dACL`/`SGT` користувача через `CoA` — корисно ЛИШЕ як тимчасовий місток міграції, бо будь-який користувач, що увійшов до синхронізації AD чи за NAT, оминає PassiveID.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте потік даних PassiveID: `Domain Controller Security Logs (4624/4768/4769) -> AD Agent / WMI -> ISE PSN PassiveID Provider -> MnT Session Directory -> pxGrid 2.0 Subscribers (FMC/SNA)`. Поясніть, чому **AD Agent** переважає WMI на масштабі підприємства (загартування DCOM `KB5004442` + високий EPS пулів DC) і як `802.1X` ЗАВЖДИ має вищий пріоритет за `PassiveID` у сесіях.',
        'Передумови: увімкніть через GPO Windows `Audit Logon` (`4624`) і `Audit Kerberos Authentication Service` (`4768/4769/4770`) на ВСІХ контролерах домену (а не лише DC01!), перевірте досяжність `TCP/445` або `TCP/135` від AD Agent / ISE PSN, забезпечте сувору синхронізацію NTP між DC і вузлами ISE та налаштуйте списки включення/виключення підмереж `PassiveID` (ніколи не моніторте пули NAT/Citrix Terminal Server як однокористувацькі IP!).',
        'Обмеження платформи: безагентний моніторинг `WMI` стрімко деградує понад ~`10–15` контролерів домену або `> 1,000` входів/хвилину та негайно відмовляє, якщо контролери домену Windows вмикають `RequireIntegrityActivationAuthenticationLevel` (`KB5004442`) без відповідних патчів/конфігурації DCOM на ISE 3.3/3.4. Навіть із `AD Agent` спільні шлюзи NAT та багатокористувацькі хости VDI/RDS нативно ламають відповідність 1:1 IP-до-користувача.',
        'Попередження про операційний ризик: дозвіл `PassiveID` керувати *блокуючими* правилами фаєрвола (`FMC` User-Identity Deny) у завантаженому корпоративному пулі DHCP Wi-Fi БЕЗ перевірки `Endpoint Probe` чи пріоритету `802.1X` ризикує заблокувати Користувача B, коли той отримає IP, щойно звільнений Користувачем A (який належав до обмеженої підрядної групи)! Також уникайте інсталяції `AD Agent` безпосередньо на основні контролери домену, де служби безпеки забороняють сторонні сервіси — встановлюйте його на виділені рядові сервери Windows, що віддалено опитують DC.',
        'Детермінований відкат: вимкніть провайдери PassiveID (`WMI`/`AD Agent`/`Syslog`) у `Work Centers > PassiveID > Settings` або призупиніть публікацію сесій PassiveID у `pxGrid 2.0`, не зачіпаючи живу RADIUS-автентифікацію `802.1X`/`MAB`. Очистьте застарілі сесії PassiveID у `Operations > RADIUS > Live Sessions`.'
      ],
      cliTitles: [
        'Модель PassiveID AD Agent + Endpoint Probe та pxGrid 2.0 в ISE 3.4 (симульована модель)',
        'Перевірка провайдерів PassiveID, кешу активних входів і потоку pxGrid + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show application status ise` підтверджує роботу `PassiveID Service` і `pxGrid`, тоді як PassiveID зіставляє `10.110.45.22 -> jdoe@corp.example` з `DC02 Event 4768`, верифікує через `Endpoint_Probe` та виключає хости Citrix `10.50.80.0/24`.',
      comparisonTable: {
        title: 'Порівняння джерел збору Cisco ISE PassiveID',
        headers: ['Джерело PassiveID', 'Транспорт і автентифікація', 'Масштаб і стійкість до DCOM', 'Сліпі зони / обмеження'],
        rows: [
          ['`AD Agent` (рядовий сервер)', 'Колектор Event Log -> PSN поверх TLS', 'Найвищий масштаб EPS; уникає розповзання RPC до DC', 'Потребує супроводу рядової ВМ Windows'],
          ['`WMI Polling` (безагентний)', 'PSN -> DC `TCP 135` + динамічний RPC', 'Середньо-низький масштаб; вразливий до `KB5004442`', 'Блокується суворими фаєрволами DC RPC/DCOM'],
          ['`Syslog Listener`', 'VPN/WLC/FW UDP/TLS Syslog -> PSN', 'Високий; фіксує не-AD входи VPN/Wi-Fi', 'Вимагає кастомного regex-парсера для кожного вендора'],
          ['`802.1X` (сесія `RADIUS`)', 'Пряма RADIUS-автентифікація комутатора/WLC', 'Криптографічно привʼязана до порту/сертифіката', 'Потребує розгортання 802.1X; найвищий пріоритет над PassiveID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE PassiveID раптово припиняє отримувати зіставлення входів AD з усіх контролерів домену одразу після щомісячного оновлення Windows Patch Tuesday',
          causes: [
            'Загартування DCOM від Microsoft (`KB5004442`) примусово увімкнуло `RPC_C_AUTHN_LEVEL_PKT_PRIVACY`, зламавши застаріле нешифроване опитування WMI зі старих конфігурацій ISE або сервісних акаунтів.'
          ],
          resolution: [
            'Переведіть збір PassiveID на найновіший **ISE AD Agent** (або перевірте патч `Packet Privacy` WMI та права `DCOM` у ISE 3.3/3.4) і підтвердьте відновлення `Event 4624/4768` у `passiveid.log`.'
          ]
        },
        {
          symptom:
            'Політики фаєрвола Cisco FMC випадково спрацьовують на хибне імʼя користувача AD для користувачів на спільному jump-хості `10.50.80.x` або завантаженому пулі Wi-Fi DHCP',
          causes: [
            'Багатокористувацькі jump-хости RDS/Citrix генерують кілька одночасних подій `4624` з одного IP (останній користувач перезаписує попередніх), АБО швидка ротація DHCP IP Wi-Fi залишає застарілі записи PassiveID без перевірки `Endpoint Probe`.'
          ],
          resolution: [
            'Виключіть спільні підмережі RDS/Citrix із PassiveID (`Excluded Subnets`), увімкніть активну перевірку `Endpoint Probe` у пулах DHCP та переведіть Wi-Fi/дротовий доступ на нативний `802.1X` (який детерміновано перекриває PassiveID).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте `PassiveID AD Agent` і безагентний `WMI Polling` в ISE для збору подій безпеки Active Directory (`4624/4768/4769`) — чому загартування Microsoft DCOM (`KB5004442`) прискорило перехід на AD Agent?',
          a: 'Безагентний `WMI` вимагає відкриття `TCP/135` плюс широкого діапазону динамічних портів DCOM RPC (`49152–65535`) напряму від PSN до кожного контролера домену та мав проблеми з обовʼязковим `KB5004442` `Packet Privacy` DCOM від Microsoft. `ISE AD Agent` працює на виділеному рядовому сервері Windows, ефективно забирає логи безпеки DC локально/через стандартний Windows RPC і передає консолідовані оновлення до ISE чистим TLS-каналом.',
          difficulty: 'Principal'
        },
        {
          q: 'Як ISE `PassiveID` передає контекст автентифікованого звʼязку користувач-IP через `pxGrid 2.0` на Firepower/NGFW без примусового розгортання 802.1X або captive-порталів на застарілих сегментах?',
          a: 'ISE PassiveID корелює входи DC `4624/4768` у `Session Directory` разом із членством у групах AD і публікує оновлення в реальному часі через `pxGrid 2.0` (`TCP/8910` WebSocket + REST). Підписані NGFW (`FMC`/`FTD`) автоматично оновлюють власні таблиці Identity — дозволяючи правила фаєрвола User-ID без зміни налаштувань портів комутатора (`802.1X` автоматично перекриває PassiveID, коли порт згодом оновлюється).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в PassiveID виникає `Stale IP-to-User Mapping` у пулах DHCP Wi-Fi чи VDI з високою плинністю і як `Endpoint Probe` (`Active Verification`) запобігає застосуванню політик фаєрвола до чужого користувача?',
          a: 'Хости Windows рідко надсилають надійні події logoff при засинанні ноутбуків чи зміні мережі, тому якщо DHCP видає `10.10.5.42` Користувачу B до завершення TTL PassiveID Користувача A, фаєрволи ризикують застосувати політику Користувача A до Користувача B. Увімкнення `Endpoint Probe` змушує ISE активно опитати `10.10.5.42` через `WMI`/`DNS`, щоб перевірити фактично залогіненого користувача і витіснити застарілі привʼязки.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли підприємство має доповнити моніторинг AD у PassiveID парсерами `Syslog` (VPN/DHCP/фаєрвол), а не покладатися суто на логи контролерів домену?',
          a: 'Логи контролерів домену не бачать клієнтів Linux/macOS, позадоменних входів VPN (`SAML`/MFA) та локальних гостьових входів RADIUS. Налаштування слухачів `PassiveID Syslog` для прийому syslog-повідомлень автентифікованих сесій від шлюзів віддаленого VPN, WLC або серверів DHCP закриває ці сліпі зони ідентичності всередині того самого потоку `pxGrid 2.0`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірити кореляцію подій AD у PassiveID, Endpoint Probe та виключення підмережі Citrix',
        objectives: [
          'Простежити заповнення звʼязків користувач-IP через `PassiveID` в ISE та публікацію в `pxGrid 2.0`.',
          'Виключити багатокористувацькі підмережі Citrix/RDS, щоб уникнути перезапису користувачів за принципом «останній перемагає».'
        ],
        steps: [
          'Налаштуйте симульований провайдер `AD Agent`, що відстежує події `4624/4768` на `DC01/DC02`, та увімкніть `Endpoint Probe`.',
          'Додайте `10.50.80.0/24` (Citrix/RDS) до `Excluded Subnets` PassiveID і підтвердьте, що входи на сервери RDS не перезаписують таблиці користувач-IP.',
          'Перевірте, що `show application status ise` показує активні служби `PassiveID Service` і `pxGrid`, та перегляньте симульований запис сесії `10.110.45.22 -> jdoe@corp.example`.'
        ]
      }
    },
    {
      title: 'Architektura Cisco ISE PassiveID: AD Agent vs odpytywanie WMI, parsery Syslog, Endpoint Probe i pxGrid 2.0',
      designBrief:
        'Zapewnij widoczność mapowania użytkownik-IP na zaporach bez wdrażania 802.1X wszędzie — projektując `PassiveID` w Cisco ISE 3.4 (`AD Agent` vs `WMI` po utwardzeniu DCOM `KB5004442`, `Syslog` oraz weryfikację nieaktualnych IP `Endpoint Probe`) zasilające NGFW i SNA przez `pxGrid 2.0`.',
      overview:
        'Wiele przedsiębiorstw wymaga filtrowania na zaporach z rozpoznawaniem użytkownika (`Firepower`/`FTD`, `Palo Alto`, `Stealthwatch/SNA`) na starszych przełącznikach, w środowiskach VDI lub na etapach wdrożeń brownfield na miesiące przed pełnym ukończeniem `802.1X`. **Cisco ISE PassiveID** (`Work Centers > PassiveID`) zbiera zdarzenia logowania Windows oraz Kerberos w czasie rzeczywistym (`4624`, `4768`, `4769`, `4770`) obok strumieni `Syslog` z VPN/DHCP/Wi-Fi, budując autorytatywną aktywną tabelę `IP-to-User-to-AD-Group` — publikując kontekst przez **`pxGrid 2.0`** lub napędzając polityki **`EasyConnect`** ISE. Wybór między odpytywaniem `WMI`, `AD Agent` a `Syslog` przy eliminacji dryfu nieaktualnych IP z DHCP stanowi sedno inżynierii PassiveID.',
      keyConcepts: [
        {
          term: '`AD Agent` vs bezagentowe odpytywanie `WMI` (wpływ DCOM `KB5004442`)',
          detail:
            'Bezagentowy `WMI` odpytuje kontrolery domeny Windows po `TCP/135` + dynamicznych portach RPC (`49152–65535`) — proste w małym laboratorium, lecz podatne na otwieranie szerokich portów zapory, obciążenie CPU DC oraz wymuszenie podpisywania DCOM RPC przez Microsoft (`KB5004442`, wymagające `Packet Privacy`!). Wdrożenie lekkiego **ISE AD Agent** na dedykowanych serwerach członkowskich Windows wydajnie pobiera Security Event Logs z DC utwardzonymi kanałami przy znacznie wyższej skali EPS.'
        },
        {
          term: 'Nasłuchy `Syslog` i pułapki wieloużytkownikowe `Terminal Services / Citrix`',
          detail:
            'Parsery `Syslog` PassiveID przyjmują zdarzenia logowania z koncentratorów VPN firm trzecich, kontrolerów bezprzewodowych i bramek Linux/Kerberos — pokrywając logowania spoza AD. Uwaga: na współdzielonych **serwerach terminali Citrix/RDS** 50 użytkowników dzieli JEDEN adres IP serwera (`10.50.80.10`), przez co jedno-IP mapowania PassiveID nadpisują się wzajemnie (`ostatnie logowanie wygrywa`), chyba że użyto dedykowanych agentów Terminal Server lub reguł wykluczeń na zaporze!'
        },
        {
          term: '`Endpoint Probe` (`Active Verification`) przeciw dryfowi nieaktualnych mapowań IP-do-Użytkownika',
          detail:
            'Laptopy Windows rzadko emitują czyste zdarzenie `Logoff` (`4634`) przy zamknięciu pokrywy i przejściu między Wi-Fi a dokiem przewodowym — pozostawiając stare mapowania IP-to-User wiszące po tym, jak DHCP przydzieli ten IP innej osobie! **Endpoint Probe** ISE aktywnie odpytuje stację roboczą (`WMI` / odwrotne sprawdzenie `DNS` / `NetBIOS`) przy duplikacie logowania z jednego IP lub okresowo przed wygaśnięciem, potwierdzając, kto *faktycznie* jest zalogowany na tym IP.'
        },
        {
          term: 'Publikacja kontekstu PassiveID przez `pxGrid 2.0` (`WebSocket` + `REST`)',
          detail:
            'Węzły PSN/pxGrid ISE strumieniują `Session Directory` (połączone `802.1X` + `PassiveID`!) przez `pxGrid 2.0` (`TCP/8910` WebSockets + REST) do Cisco Secure Firewall Management Center (`FMC`), Stealthwatch (`SNA`) lub zewnętrznych odbiorników SIEM/NGFW — utrzymując pierwszeństwo `Active 802.1X` ściśle wyższe od `PassiveID`, ilekroć oba istnieją dla tego samego IP.'
        },
        {
          term: 'Granice ISE `EasyConnect` (autoryzacja przez PassiveID)',
          detail:
            'W `EasyConnect` przełącznik Catalyst najpierw uwierzytelnia komputer przez `MAB`, a ISE sprawdza `PassiveID` (`User` już zalogowany do AD z tego IP), aby wypchnąć `dACL`/`SGT` użytkownika przez `CoA` — przydatne WYŁĄCZNIE jako krótkoterminowy pomost migracyjny, bo każdy użytkownik zalogowany przed synchronizacją AD lub za NAT omija PassiveID.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź dokładnie przepływ danych PassiveID: `Domain Controller Security Logs (4624/4768/4769) -> AD Agent / WMI -> ISE PSN PassiveID Provider -> MnT Session Directory -> pxGrid 2.0 Subscribers (FMC/SNA)`. Podkreśl, dlaczego **AD Agent** przewyższa WMI w skali korporacyjnej (utwardzenie DCOM `KB5004442` + wysokie EPS puli DC) i jak `802.1X` ZAWSZE ma wyższy priorytet niż `PassiveID` w kolejności sesji.',
        'Warunki wstępne: włącz przez GPO Windows `Audit Logon` (`4624`) i `Audit Kerberos Authentication Service` (`4768/4769/4770`) na WSZYSTKICH kontrolerach domeny (nie tylko DC01!), zweryfikuj osiągalność `TCP/445` lub `TCP/135` z AD Agent / ISE PSN, potwierdź ścisłą synchronizację NTP między DC a węzłami ISE i skonfiguruj włączenia/wyłączenia podsieci `PassiveID` (nigdy nie monitoruj pul NAT/Citrix Terminal Server jako pojedynczych IP użytkowników!).',
        'Ograniczenia platformy: bezagentowy monitoring `WMI` gwałtownie degraduje się powyżej ~`10–15` kontrolerów domeny lub `> 1,000` logowań/minutę i natychmiast zawodzi, gdy kontrolery domeny Windows wymuszają `RequireIntegrityActivationAuthenticationLevel` (`KB5004442`) bez pasujących poprawek/konfiguracji DCOM w ISE 3.3/3.4. Nawet z `AD Agent` współdzielone bramy NAT oraz wieloużytkownikowe hosty VDI/RDS natywnie zrywają relację 1:1 IP-do-Użytkownika.',
        'Ostrzeżenie o ryzyku operacyjnym: dopuszczenie `PassiveID` do sterowania *blokującymi* regułami zapory (`FMC` User-Identity Deny) w ruchliwej korporacyjnej puli DHCP Wi-Fi BEZ weryfikacji `Endpoint Probe` lub priorytetu `802.1X` grozi zablokowaniem Użytkownika B, gdy otrzyma on IP zwolniony przed chwilą przez Użytkownika A (który należał do ograniczonej grupy kontrahentów)! Unikaj też instalowania `AD Agent` bezpośrednio na głównych kontrolerach domeny, gdzie zespoły bezpieczeństwa zakazują zewnętrznych usług — instaluj go na dedykowanych serwerach członkowskich Windows zdalnie odpytujących DC.',
        'Deterministyczny rollback: wyłącz dostawców PassiveID (`WMI`/`AD Agent`/`Syslog`) w `Work Centers > PassiveID > Settings` lub wstrzymaj publikację sesji PassiveID w `pxGrid 2.0` bez wpływu na działające uwierzytelnianie RADIUS `802.1X`/`MAB`. Wyczyść nieaktualne sesje PassiveID czysto w `Operations > RADIUS > Live Sessions`.'
      ],
      cliTitles: [
        'Model PassiveID AD Agent + Endpoint Probe i pxGrid 2.0 w ISE 3.4 (model symulowany)',
        'Weryfikacja dostawców PassiveID, aktywnego cache logowań i strumienia pxGrid + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show application status ise` potwierdza działanie `PassiveID Service` i `pxGrid`, podczas gdy PassiveID mapuje `10.110.45.22 -> jdoe@corp.example` ze zdarzenia `DC02 Event 4768`, weryfikuje przez `Endpoint_Probe` oraz wyklucza hosty Citrix `10.50.80.0/24`.',
      comparisonTable: {
        title: 'Porównanie źródeł zbierania danych Cisco ISE PassiveID',
        headers: ['Źródło PassiveID', 'Transport i uwierzytelnianie', 'Skala i odporność na DCOM', 'Martwe pola / ograniczenia'],
        rows: [
          ['`AD Agent` (serwer członkowski)', 'Kolektor Event Log -> PSN po TLS', 'Najwyższa skala EPS; unika rozlewania RPC do DC', 'Wymaga utrzymania maszyny członkowskiej Windows'],
          ['`WMI Polling` (bezagentowy)', 'PSN -> DC `TCP 135` + dynamiczny RPC', 'Średnio-niska skala; podatny na `KB5004442`', 'Blokowany przez restrykcyjne zapory DC RPC/DCOM'],
          ['`Syslog Listener`', 'VPN/WLC/FW UDP/TLS Syslog -> PSN', 'Wysoka; przechwytuje logowania spoza AD (VPN/Wi-Fi)', 'Wymaga własnego parsera regex dla każdego dostawcy'],
          ['`802.1X` (sesja `RADIUS`)', 'Bezpośrednie uwierzytelnianie RADIUS przełącznika/WLC', 'Kryptograficznie powiązane z portem/certyfikatem', 'Wymaga wdrożenia 802.1X; najwyższy priorytet nad PassiveID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE PassiveID nagle przestaje odbierać mapowania logowań AD ze wszystkich kontrolerów domeny tuż po comiesięcznych aktualizacjach Windows Patch Tuesday',
          causes: [
            'Utwardzenie Microsoft DCOM (`KB5004442`) wymusiło `RPC_C_AUTHN_LEVEL_PKT_PRIVACY`, zrywając starsze nieszyfrowane odpytywanie WMI ze starszych konfiguracji ISE lub kont usługowych.'
          ],
          resolution: [
            'Zmigruj zbieranie PassiveID do najnowszego **ISE AD Agent** (lub zweryfikuj poprawkę `Packet Privacy` WMI i uprawnienia `DCOM` w ISE 3.3/3.4) oraz potwierdź wznowienie `Event 4624/4768` w `passiveid.log`.'
          ]
        },
        {
          symptom:
            'Polityki zapory Cisco FMC losowo dopasowują błędną nazwę użytkownika AD dla osób korzystających ze wspólnego jump-hosta `10.50.80.x` lub ruchliwej puli DHCP Wi-Fi',
          causes: [
            'Wieloużytkownikowe jump-hosty RDS/Citrix emitują wiele jednoczesnych zdarzeń `4624` z jednego IP (ostatni użytkownik nadpisuje poprzednich), LUB szybka rotacja adresów IP w DHCP Wi-Fi pozostawia nieaktualne wpisy PassiveID bez weryfikacji `Endpoint Probe`.'
          ],
          resolution: [
            'Wyklucz współdzielone podsieci RDS/Citrix z PassiveID (`Excluded Subnets`), włącz aktywną weryfikację `Endpoint Probe` na pulach DHCP oraz przenieś dostęp Wi-Fi/przewodowy na natywny `802.1X` (który deterministycznie nadpisuje PassiveID).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj `PassiveID AD Agent` z bezagentowym `WMI Polling` w ISE do zbierania zdarzeń bezpieczeństwa Active Directory (`4624/4768/4769`) — dlaczego utwardzenie Microsoft DCOM (`KB5004442`) przyspieszyło migrację do AD Agent?',
          a: 'Bezagentowy `WMI` wymaga otwarcia `TCP/135` oraz szerokiego zakresu dynamicznych portów DCOM RPC (`49152–65535`) bezpośrednio z PSN do każdego kontrolera domeny i sprawiał problemy przy wymuszonym przez Microsoft `KB5004442` `Packet Privacy` DCOM. `ISE AD Agent` działa na dedykowanym serwerze członkowskim Windows, wydajnie pobiera logi bezpieczeństwa DC lokalnie/przez standardowy Windows RPC i przesyła skonsolidowane aktualizacje do ISE czystym kanałem TLS.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób ISE `PassiveID` udostępnia kontekst uwierzytelnionego powiązania użytkownik-IP przez `pxGrid 2.0` do Firepower/NGFW bez wymuszania 802.1X ani portali przechwytujących na starszych segmentach?',
          a: 'ISE PassiveID koreluje logowania DC `4624/4768` w `Session Directory` wraz z przynależnością do grup AD i publikuje aktualizacje w czasie rzeczywistym przez `pxGrid 2.0` (`TCP/8910` WebSocket + REST). Subskrybujące NGFW (`FMC`/`FTD`) automatycznie aktualizują lokalne tablice Identity — umożliwiając reguły zapory User-ID bez ruszania portów przełączników (`802.1X` automatycznie nadpisuje PassiveID po późniejszej modernizacji portu).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w PassiveID powstaje `Stale IP-to-User Mapping` w szybko rotujących pulach DHCP Wi-Fi lub VDI i jak `Endpoint Probe` (`Active Verification`) chroni przed egzekwowaniem reguł zapory dla złego użytkownika?',
          a: 'Hosty Windows rzadko wysyłają pewne zdarzenia wylogowania przy uśpieniu laptopa lub zmianie sieci, więc jeśli DHCP przydzieli `10.10.5.42` Użytkownikowi B przed wygaśnięciem TTL PassiveID Użytkownika A, zapory ryzykują nałożeniem polityki Użytkownika A na Użytkownika B. Włączenie `Endpoint Probe` zleca ISE aktywne odpytanie `10.10.5.42` przez `WMI`/`DNS`, aby zweryfikować faktycznie zalogowaną osobę i usunąć nieaktualne powiązania.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy firma powinna uzupełnić monitoring AD w PassiveID o parsery `Syslog` (VPN/DHCP/zapora), zamiast polegać wyłącznie na logach kontrolerów domeny?',
          a: 'Logi kontrolerów domeny pomijają końcówki Linux/macOS, logowania VPN spoza domeny (`SAML`/MFA) i lokalne logowania gościnne RADIUS. Skonfigurowanie nasłuchów `PassiveID Syslog` przyjmujących komunikaty syslog uwierzytelnionych sesji z koncentratorów zdalnego VPN, WLC lub serwerów DHCP wypełnia te luki tożsamości wewnątrz tego samego kanału `pxGrid 2.0`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja korelacji zdarzeń AD w PassiveID, Endpoint Probe i wykluczenia podsieci Citrix',
        objectives: [
          'Zaobserwować zasilanie powiązań użytkownik-IP przez `PassiveID` w ISE i publikację w `pxGrid 2.0`.',
          'Wykluczyć wieloużytkownikowe podsieci Citrix/RDS, aby zapobiec nadpisywaniu użytkowników przez ostatnie logowanie.'
        ],
        steps: [
          'Skonfiguruj symulowanego dostawcę `AD Agent` monitorującego zdarzenia `4624/4768` na `DC01/DC02` i włącz `Endpoint Probe`.',
          'Dodaj `10.50.80.0/24` (Citrix/RDS) do `Excluded Subnets` PassiveID oraz potwierdź, że logowania na serwery RDS nie nadpisują tabel użytkownik-IP.',
          'Sprawdź, czy `show application status ise` wyświetla działające usługi `PassiveID Service` i `pxGrid`, i zbadaj symulowany wpis sesji `10.110.45.22 -> jdoe@corp.example`.'
        ]
      }
    }
  );

  // =========================================================================
  // 18. ise-device-sensor-iosxe-cdp-lldp-dhcp
  // =========================================================================
  regTopic(
    'cisco',
    'ise-device-sensor-iosxe-cdp-lldp-dhcp',
    {
      title: 'Внутрішня будова Device Sensor на Catalyst 9000: списки фільтрації CDP/LLDP/DHCP/mDNS, RADIUS Accounting і захист MTU',
      designBrief:
        'Опануйте вилучення телеметрії `Device Sensor` в IOS-XE на Catalyst 9000 — налаштовуючи точні політики `filter-list`/`filter-spec include` для CDP, LLDP, DHCP і mDNS, уникаючи фрагментації UDP-пакетів RADIUS понад 1500B, обираючи `notify all-changes` проти `new-tlvs` і перевіряючи доставку `Accounting-Interim` на PSN ISE.',
      overview:
        'На комутаторах Cisco Catalyst 9200/9300/9400/9500 під керуванням IOS-XE 17.x **Device Sensor** замінює застаріле пересилання DHCP через `ip helper-address` та шумне опитування `SNMP`, інспектуючи керівні кадри (`CDP`, `LLDP`, `DHCP`, `mDNS`) безпосередньо на порту доступу та вкладаючи вибрані TLV як атрибути `Cisco-AVPair` у повідомлення **RADIUS Accounting** (`Start` / `Interim-Update`), що надсилаються на PSN ISE. Проте ввімкнення Device Sensor без явних правил **`filter-list`** / **`filter-spec include list`** скидає в UDP-пакети RADIUS величезні невідфільтровані сирі TLV (можливості `CDP`, багатозаписний `mDNS`, повні блоки опцій DHCP) — провокуючи IP-фрагментацію UDP понад `1500` байтів через канали WAN і голодування PSN без точного налаштування.',
      keyConcepts: [
        {
          term: 'Архітектура Device Sensor (`CDP` / `LLDP` / `DHCP` / `mDNS` -> `RADIUS Acct`)',
          detail:
            'Коли кінцева точка надсилає DHCP, CDP, LLDP або mDNS на порт доступу, IOS-XE кешує розібрані TLV у локальному **Device Sensor Cache** (`show device-sensor cache`) та передає їх до ISE всередині пакетів `RADIUS Accounting` як `Cisco-AVPair` (`dhcp-option=...`, `lldp-tlv=...`, `cdp-tlv=...`). Зверніть увагу: Device Sensor вимагає **нуль** портів `SPAN`, **нуль** облікових даних опитування `SNMP` і **нуль** дубльованих копій `ip helper-address` у WAN!'
        },
        {
          term: '`filter-list` + `filter-spec ... include list` проти роздування без фільтрації',
          detail:
            'Ніколи не залишайте Device Sensor без фільтрів! Створюйте вузькі блоки `device-sensor filter-list`, що захоплюють ЛИШЕ високої інформативності поля (`dhcp`: `host-name`, `class-identifier`, `parameter-request-list`; `lldp`: `system-name`, `system-description`, `capabilities`; `cdp`: `device-name`, `platform-type`, `capabilities`), та привʼязуйте їх через `device-sensor filter-spec <proto> include list <LIST>` — зменшуючи розмір пакета RADIUS на `60–80%` і запобігаючи IP-фрагментації через WAN/VPN-канали.'
        },
        {
          term: '`device-sensor notify all-changes` проти поведінки за замовчуванням (`new-tlvs`)',
          detail:
            'За замовчуванням (`new-tlvs`) Catalyst надсилає оновлення RADIUS Accounting ЛИШЕ тоді, коли зʼявляється абсолютно новий тип TLV (`Option 55` побачено вперше) — пропускаючи зміни імені хоста чи IP, якщо той самий тип TLV оновлюється пізніше (завантаження `Windows` -> перейменування або оновлення `DHCP` після PXE!). Команда **`device-sensor notify all-changes`** надсилає оновлення щоразу, коли змінюється також і *значення* відстежуваного TLV!'
        },
        {
          term: 'Обовʼязкові передумови на комутаторі (`device-sensor accounting` та `newinfo`)',
          detail:
            'Збирання TLV у `show device-sensor cache` НЕ робить нічого для ISE, якщо відсутні дві команди: (1) **`device-sensor accounting`** (глобальна команда IOS-XE на Cat9K, що вмикає інʼєкцію TLV в облік RADIUS!), та (2) **`aaa accounting dot1x default start-stop group <GRP>`** + **`aaa accounting update newinfo periodic 1440`**!'
        },
        {
          term: 'Ризик фрагментації IPv4/IPv6 RADIUS UDP (`MTU 1500` / розвантаження через `RadSec`)',
          detail:
            'Якщо невідфільтровані TLV `mDNS` + `LLDP` + `DHCP` перевищують корисне навантаження UDP у `1472` байти (`1500` IP MTU) для `RADIUS Accounting-Interim` крізь WAN або тунель IPSec GRE (`1400` MTU), проміжні фаєрволи, що відкидають фрагменти UDP, мовчки знищують оновлення обліку — через що кінцеві точки зникають у ISE Context Visibility! Фільтрація TLV (або перехід на TCP/TLS `RadSec`) усуває фрагментацію UDP.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте точний триетапний конвеєр Catalyst: (1) порт перехоплює керівні пакети `DHCP`/`LLDP`/`CDP` у `device-sensor cache` (відфільтровані через `filter-spec ... include list`); (2) `device-sensor accounting` + `device-sensor notify all-changes` запускає `aaa accounting update newinfo`; (3) комутатор загортає TLV як `Cisco-AVPair` усередині `RADIUS Accounting-Interim` (`UDP/1813` або `RadSec TCP/2083`) безпосередньо до PSN ISE, який володіє сесією.',
        'Передумови: увімкніть `cdp run` і `lldp run` глобально (або на портах доступу згідно з політикою), переконайтеся, що `aaa accounting dot1x default start-stop` вказує точно на ту саму `ISE_PROD_GRP`, що й `aaa authentication dot1x`, і підтвердьте коректне заповнення `show device-sensor cache` перед видаленням застарілих записів `ip helper-address <PSN>`.',
        'Обмеження платформи: Catalyst 9200/9300 кешує обмежену кількість TLV на MAC/інтерфейс; увімкнення сирого невідфільтрованого `mDNS` (`device-sensor filter-spec mdns` без вузького списку include) у шумних споживчих VLAN Apple/Chromecast може швидко переповнити буфери обліку й перевищити `1500B` UDP MTU RADIUS. Тримайте `mDNS` вимкненим або жорстко відфільтрованим, якщо не профілюєте медіаплеєри (`AppleTV`/`Sonos`).',
        'Попередження про операційний ризик: пропуск глобальної команди `device-sensor accounting` (або `aaa accounting update newinfo`) залишає `show device-sensor cache` повністю заповненим у CLI комутатора, тоді як ISE Context Visibility отримує НУЛЬ TLV — вводячи інженерів в оману, ніби зламався рушій Profiler ISE! І навпаки, розсилання невідфільтрованих TLV через `UDP/1813` по тунелях SD-WAN/GRE із низьким MTU губить пакети `Accounting-Interim` через тиху фрагментацію UDP.',
        'Детермінований відкат: збережіть блоки конфігурації `device-sensor` та `aaa accounting` до розгортання в шафі. Якщо зʼявляться надмірні оновлення обліку або фрагментація UDP, поверніть `device-sensor notify all-changes` до `new-tlvs` або звузьте записи `filter-list` (`no option name ...`), залишаючи `aaa accounting dot1x default start-stop` активним, щоб зберегти відстеження MnT Session Directory.'
      ],
      cliTitles: [
        'Бойові Filter-Lists Device Sensor, Notify і Accounting на Catalyst 9300 (симульована модель)',
        'Перевірка кешу Device Sensor і доставки TLV у RADIUS + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show device-sensor cache` показує щільно відфільтровані TLV `LLDP` (`system-description`, `system-name`) і `DHCP` (`parameter-request-list`, `host-name`), утримані в межах `812` байтів усередині `RADIUS Accounting-Interim`, що усуває фрагментацію UDP.',
      comparisonTable: {
        title: 'Catalyst Device Sensor проти застарілого збору даних профілювання',
        headers: ['Дизайн телеметрії', 'Складність конфігурації комутатора', 'Слід пакетів у RADIUS / WAN', 'Повнота класифікації'],
        rows: [
          ['`Device Sensor` (фільтрований `include`)', 'Глобальний 15-рядковий шаблон один раз на комутатор', 'Компактний (~`600–900B`) єдиний `Acct-Interim`', 'Нативно збирає DHCP + CDP + LLDP на межі доступу'],
          ['`Device Sensor` (без фільтрів)', 'Мінімальна (лише `device-sensor accounting`)', 'Роздутий (`>1500B` за активного `mDNS` -> фрагментується!)', 'Високий ризик втрати пакетів через WAN/VPN'],
          ['`notify new-tlvs` (за замовчуванням)', 'Стандартне налаштування IOS-XE', 'Найнижча частота пакетів Accounting', 'Пропускає зміни імені хоста або ОС після PXE'],
          ['`notify all-changes`', '1 глобальний рядок (`notify all-changes`)', 'Помірна (надсилає оновлення при зміні значень)', 'Миттєво фіксує переходи PXE -> Windows OS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show device-sensor cache interface Gi1/0/15` показує повні TLV DHCP та LLDP на Catalyst 9300, але в ISE Context Visibility немає ЖОДНОГО атрибута `dhcp-option` чи `lldp-tlv`',
          causes: [
            'Було пропущено глобальну команду `device-sensor accounting` АБО на комутаторі не налаштовано `aaa accounting dot1x default start-stop` / `aaa accounting update newinfo`.'
          ],
          resolution: [
            'Додайте глобально `device-sensor accounting`, `aaa accounting dot1x default start-stop group ISE_PROD_GRP` і `aaa accounting update newinfo periodic 1440`, потім очистьте/повторно автентифікуйте тестовий порт.'
          ]
        },
        {
          symptom:
            'Робочі станції Windows після PXE-завантаження застрягають із профілем Linux/PXE в ISE навіть після повного завантаження Windows та отримання повної оренди DHCP',
          causes: [
            'Комутатор використовував стандартний режим `device-sensor notify new-tlvs`: PXE уже один раз активував тип TLV `DHCP Option 55`, тож коли Windows за кілька хвилин надіслав *нове значення* для `Option 55`, комутатор приглушив оновлення!'
          ],
          resolution: [
            'Налаштуйте **`device-sensor notify all-changes`** глобально на комутаторах Catalyst, щоб зміни значень усередині раніше бачених типів TLV негайно надсилали `Accounting-Interim` до ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери Catalyst 9000 повинні налаштовувати явні політики `device-sensor filter-list` і `filter-spec ... include list`, замість пересилати всі сирі TLV CDP/LLDP/DHCP у RADIUS Accounting?',
          a: 'Невідфільтрований `Device Sensor` захоплює громіздкі рядки LLDP/CDP, шумні розсилки `mDNS` і непотрібні опції DHCP — роздуваючи UDP-пакети `RADIUS Accounting-Interim` понад `1500` байтів (`1400` поверх SD-WAN/GRE). Проміжні фаєрволи, що відкидають фрагменти IP, мовчки знищують ці надвеликі пакети обліку, осліплюючи Profiler ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка поведінкова різниця між `device-sensor notify all-changes` і `device-sensor notify new-tlvs`, коли кінцева точка оновлює DHCP або змінює своє імʼя системи LLDP?',
          a: '`new-tlvs` (за замовчуванням) запускає оновлення RADIUS Accounting ЛИШЕ коли на порту зʼявляється абсолютно новий *тип* TLV. Якщо кінцева точка змінює *значення* TLV (наприклад, завантаження PXE з наступним `DHCP Option 55` ОС Windows, або точка доступу оновлює свій LLDP `system-name`), `new-tlvs` мовчить, тоді як `all-changes` негайно надсилає оновлення `Accounting-Interim`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ввімкнення `Catalyst Device Sensor` із `aaa accounting update newinfo` усуває потребу в надлишковому флудингу DHCP через `ip helper-address <PSN>` по кампусних SVI?',
          a: '`ip helper-address`, наведений на кілька центральних PSN, реплікує кожен кампусний широкомовний пакет DHCP `N` разів через WAN і змушує PSN розбирати сирі DHCP-кадри поза смугою. `Device Sensor` один раз розбирає DHCP, CDP та LLDP на комутаторі доступу й їде всередині єдиного зашифрованого/автентифікованого потоку `RADIUS Accounting` безпосередньо до власного PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо `show device-sensor cache interface Gi1/0/10` відображає повні TLV LLDP та DHCP на Catalyst 9300, але ISE Context Visibility лишається порожнім, які два налаштування комутатора/RADIUS не спрацювали?',
          a: 'Кешування відбувається незалежно від експорту в RADIUS! Майже завжди або (1) пропущено глобальну команду **`device-sensor accounting`** (тож кешовані TLV ніколи не вставляються в пакети RADIUS), АБО (2) були відсутні (чи вказували на хибну групу) **`aaa accounting dot1x default start-stop`** + **`aaa accounting update newinfo`**, перешкоджаючи передачі `Accounting-Interim`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштувати Filter-Lists Catalyst Device Sensor і спостерігати експорт `notify all-changes`',
        objectives: [
          'Перевірити `show device-sensor cache` до і після привʼязки вузьких списків фільтрації `include`.',
          'Переконатися, що `device-sensor accounting` + `notify all-changes` інʼєктує `dhcp-option` і `lldp-tlv` у `Accounting-Interim`.'
        ],
        steps: [
          'Створіть `FL_DHCP_ISE` (`host-name`, `class-identifier`, `parameter-request-list`) і `FL_LLDP_ISE` (`system-name`, `system-description`, `capabilities`) та привʼяжіть їх через `filter-spec ... include list`.',
          'Увімкніть `device-sensor accounting`, `device-sensor notify all-changes` та `aaa accounting update newinfo periodic 1440`.',
          'Завантажте тестову точку, перевірте `show device-sensor cache interface ...` і підтвердьте в ISE Live Logs отримання `cisco-avpair` `dhcp-option` та `lldp-tlv` у компактному `<1000B` пакеті `Accounting-Interim`.'
        ]
      }
    },
    {
      title: 'Wnętrze Device Sensor na Catalyst 9000: listy filtrów CDP/LLDP/DHCP/mDNS, RADIUS Accounting i ochrona MTU',
      designBrief:
        'Opanuj ekstrakcję telemetrii `Device Sensor` w IOS-XE na Catalyst 9000 — strojąc precyzyjne polityki `filter-list`/`filter-spec include` dla CDP, LLDP, DHCP i mDNS, unikając fragmentacji pakietów UDP RADIUS powyżej 1500B, wybierając `notify all-changes` vs `new-tlvs` i weryfikując dostarczanie `Accounting-Interim` do PSN ISE.',
      overview:
        'Na przełącznikach Cisco Catalyst 9200/9300/9400/9500 z systemem IOS-XE 17.x **Device Sensor** zastępuje starsze przekazywanie DHCP przez `ip helper-address` i hałaśliwe odpytywanie `SNMP`, analizując ramki sterujące (`CDP`, `LLDP`, `DHCP`, `mDNS`) bezpośrednio na porcie dostępowym oraz osadzając wybrane TLV jako atrybuty `Cisco-AVPair` w komunikatach **RADIUS Accounting** (`Start` / `Interim-Update`) wysyłanych do PSN ISE. Jednak włączenie Device Sensor bez jawnych reguł **`filter-list`** / **`filter-spec include list`** wrzuca do pakietów UDP RADIUS ogromne nieprzefiltrowane surowe TLV (możliwości `CDP`, wielorekordowy `mDNS`, pełne bloki opcji DHCP) — wywołując fragmentację IP UDP powyżej `1500` bajtów przez łącza WAN i przeciążenie PSN bez starannego strojenia.',
      keyConcepts: [
        {
          term: 'Architektura Device Sensor (`CDP` / `LLDP` / `DHCP` / `mDNS` -> `RADIUS Acct`)',
          detail:
            'Gdy końcówka wysyła DHCP, CDP, LLDP lub mDNS na porcie dostępowym, IOS-XE buforuje sparsowane TLV w lokalnym **Device Sensor Cache** (`show device-sensor cache`) i wypycha je do ISE w pakietach `RADIUS Accounting` jako `Cisco-AVPair` (`dhcp-option=...`, `lldp-tlv=...`, `cdp-tlv=...`). Zauważ: Device Sensor wymaga **zero** portów `SPAN`, **zero** poświadczeń odpytywania `SNMP` i **zero** powielonych kopii `ip helper-address` przez WAN!'
        },
        {
          term: '`filter-list` + `filter-spec ... include list` vs rozrost bez filtrowania',
          detail:
            'Nigdy nie zostawiaj Device Sensor bez filtrów! Twórz wąskie bloki `device-sensor filter-list` zbierające WYŁĄCZNIE pola o wysokiej wartości informacyjnej (`dhcp`: `host-name`, `class-identifier`, `parameter-request-list`; `lldp`: `system-name`, `system-description`, `capabilities`; `cdp`: `device-name`, `platform-type`, `capabilities`) i przypinaj je przez `device-sensor filter-spec <proto> include list <LIST>` — zmniejszając rozmiar pakietu RADIUS o `60–80%` i zapobiegając fragmentacji IP na łączach WAN/VPN.'
        },
        {
          term: '`device-sensor notify all-changes` vs ustawienie domyślne (`new-tlvs`)',
          detail:
            'Domyślnie (`new-tlvs`) Catalyst wysyła aktualizację RADIUS Accounting WYŁĄCZNIE po pojawieniu się zupełnie nowego typu TLV (`Option 55` widziana po raz pierwszy) — pomijając późniejsze zmiany nazwy hosta lub IP w obrębie tego samego typu TLV (rozruch `Windows` -> zmiana nazwy lub odnowienie `DHCP` po PXE!). Ustawienie **`device-sensor notify all-changes`** wysyła aktualizację również wtedy, gdy zmieni się *wartość* śledzonego TLV!'
        },
        {
          term: 'Obowiązkowe wymagania wstępne przełącznika (`device-sensor accounting` i `newinfo`)',
          detail:
            'Zbieranie TLV w `show device-sensor cache` NIE daje nic dla ISE bez dwóch poleceń: (1) **`device-sensor accounting`** (globalna komenda IOS-XE na Cat9K włączająca wstrzykiwanie TLV do rozliczeń RADIUS!), oraz (2) **`aaa accounting dot1x default start-stop group <GRP>`** + **`aaa accounting update newinfo periodic 1440`**!'
        },
        {
          term: 'Ryzyko fragmentacji IPv4/IPv6 RADIUS UDP (`MTU 1500` / odciążenie przez `RadSec`)',
          detail:
            'Jeśli nieprzefiltrowane TLV `mDNS` + `LLDP` + `DHCP` powiększą pakiet UDP `RADIUS Accounting-Interim` ponad `1472` bajty ładunku (`1500` IP MTU) przez WAN lub tunel IPSec GRE (`1400` MTU), pośrednie zapory blokujące fragmenty UDP po cichu odrzucą aktualizację rozliczeniową — sprawiając, że końcówki znikają w ISE Context Visibility! Filtrowanie TLV (lub migracja na TCP/TLS `RadSec`) eliminuje fragmentację UDP.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź dokładnie trzyetapowy potok Catalyst: (1) port podsłuchuje pakiety sterujące `DHCP`/`LLDP`/`CDP` do `device-sensor cache` (przefiltrowane przez `filter-spec ... include list`); (2) `device-sensor accounting` + `device-sensor notify all-changes` wyzwala `aaa accounting update newinfo`; (3) przełącznik pakuje TLV jako `Cisco-AVPair` wewnątrz `RADIUS Accounting-Interim` (`UDP/1813` lub `RadSec TCP/2083`) bezpośrednio do właściwego PSN ISE.',
        'Warunki wstępne: włącz `cdp run` i `lldp run` globalnie (lub per port dostępowy według polityki), zweryfikuj, czy `aaa accounting dot1x default start-stop` wskazuje dokładnie tę samą `ISE_PROD_GRP` co `aaa authentication dot1x`, i potwierdź poprawne zapełnianie `show device-sensor cache` przed usunięciem starszych wpisów `ip helper-address <PSN>`.',
        'Ograniczenia platformy: Catalyst 9200/9300 przechowuje w cache ograniczoną liczbę TLV per MAC/interfejs; włączenie surowego nieprzefiltrowanego `mDNS` (`device-sensor filter-spec mdns` bez wąskiej listy include) w hałaśliwych VLAN-ach konsumenckich Apple/Chromecast może błyskawicznie zapełnić bufory rozliczeniowe i przekroczyć `1500B` UDP MTU RADIUS. Utrzymuj `mDNS` wyłączony lub ściśle filtrowany, jeśli nie profilujesz odtwarzaczy multimedialnych (`AppleTV`/`Sonos`).',
        'Ostrzeżenie o ryzyku operacyjnym: pominięcie globalnego `device-sensor accounting` (lub brak `aaa accounting update newinfo`) pozostawia `show device-sensor cache` pozornie w pełni wypełniony w CLI przełącznika, podczas gdy ISE Context Visibility odbiera ZERO TLV — myląc inżynierów, że zawiódł silnik Profiler ISE! Odwrotnie, wysyłanie nieprzefiltrowanych TLV po `UDP/1813` przez tunele SD-WAN/GRE o niższym MTU gubi pakiety `Accounting-Interim` przez cichą fragmentację UDP.',
        'Deterministyczny rollback: wyeksportuj bloki konfiguracji `device-sensor` i `aaa accounting` przed wdrożeniem w szafie. Jeśli pojawią się nadmiarowe aktualizacje rozliczeń lub fragmentacja UDP, cofnij `device-sensor notify all-changes` do `new-tlvs` lub zawęź wpisy `filter-list` (`no option name ...`), pozostawiając aktywne `aaa accounting dot1x default start-stop`, aby zachować ciągłość śledzenia MnT Session Directory.'
      ],
      cliTitles: [
        'Produkcyjne listy filtrów Device Sensor, Notify i Accounting na Catalyst 9300 (model symulowany)',
        'Inspekcja pamięci cache Device Sensor i dostarczania TLV w RADIUS + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show device-sensor cache` prezentuje ciasno przefiltrowane TLV `LLDP` (`system-description`, `system-name`) i `DHCP` (`parameter-request-list`, `host-name`) utrzymane poniżej `812` bajtów w `RADIUS Accounting-Interim`, eliminując fragmentację UDP.',
      comparisonTable: {
        title: 'Catalyst Device Sensor vs tradycyjne zbieranie danych profilowania',
        headers: ['Projekt telemetrii', 'Złożoność konfiguracji przełącznika', 'Ślad pakietowy w RADIUS / WAN', 'Kompletność klasyfikacji'],
        rows: [
          ['`Device Sensor` (filtrowany `include`)', 'Globalny 15-liniowy szablon raz na przełącznik', 'Kompaktowy (~`600–900B`) pojedynczy `Acct-Interim`', 'Natywnie przechwytuje DHCP + CDP + LLDP na krawędzi'],
          ['`Device Sensor` (bez filtrów)', 'Minimalna (samo `device-sensor accounting`)', 'Rozdęty (`>1500B` przy aktywnym `mDNS` -> fragmenty!)', 'Wysokie ryzyko gubienia pakietów przez WAN/VPN'],
          ['`notify new-tlvs` (domyślny)', 'Domyślne ustawienie IOS-XE', 'Najniższy wolumen pakietów Accounting', 'Pomija zmiany nazwy hosta lub OS po PXE'],
          ['`notify all-changes`', '1 globalna linia (`notify all-changes`)', 'Umiarkowany (wysyła aktualizację przy zmianie wartości)', 'Natychmiast wyłapuje przejścia PXE -> Windows OS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show device-sensor cache interface Gi1/0/15` pokazuje pełne TLV DHCP i LLDP na Catalyst 9300, lecz ISE Context Visibility nie wykazuje ŻADNYCH atrybutów `dhcp-option` ani `lldp-tlv`',
          causes: [
            'Pominięto globalną komendę `device-sensor accounting` ALBO na przełączniku nie skonfigurowano `aaa accounting dot1x default start-stop` / `aaa accounting update newinfo`.'
          ],
          resolution: [
            'Dodaj globalnie `device-sensor accounting`, `aaa accounting dot1x default start-stop group ISE_PROD_GRP` i `aaa accounting update newinfo periodic 1440`, a następnie wyczyść/ponownie uwierzytelnij port testowy.'
          ]
        },
        {
          symptom:
            'Stacje robocze Windows uruchamiane przez PXE pozostają w ISE z profilem Linux/PXE nawet po pełnym starcie Windows i pobraniu pełnej dzierżawy DHCP',
          causes: [
            'Przełącznik korzystał z domyślnego trybu `device-sensor notify new-tlvs`: PXE wyzwoliło już wcześniej typ TLV `DHCP Option 55`, więc gdy Windows wysłał *nową wartość* dla `Option 55` kilka minut później, przełącznik stłumił aktualizację!'
          ],
          resolution: [
            'Skonfiguruj globalnie **`device-sensor notify all-changes`** na przełącznikach Catalyst, aby zmiany wartości wewnątrz wcześniej widzianych typów TLV natychmiast wysyłały `Accounting-Interim` do ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie Catalyst 9000 muszą konfigurować jawne polityki `device-sensor filter-list` i `filter-spec ... include list` zamiast przekazywać wszystkie surowe TLV CDP/LLDP/DHCP do RADIUS Accounting?',
          a: 'Nieprzefiltrowany `Device Sensor` przechwytuje obszerne ciągi LLDP/CDP, hałaśliwe rozgłoszenia `mDNS` oraz zbędne opcje DHCP — rozpychając pakiety UDP `RADIUS Accounting-Interim` powyżej `1500` bajtów (`1400` po SD-WAN/GRE). Pośrednie zapory odrzucające fragmenty IP po cichu gubią te przerośnięte pakiety rozliczeniowe, oślepiając Profiler ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica w działaniu między `device-sensor notify all-changes` a `device-sensor notify new-tlvs`, gdy końcówka odnawia DHCP lub zmienia swoją nazwę systemu LLDP?',
          a: '`new-tlvs` (domyślnie) wyzwala aktualizację RADIUS Accounting WYŁĄCZNIE wtedy, gdy na porcie pojawi się zupełnie nowy *typ* TLV. Gdy końcówka zmienia *wartość* TLV (np. rozruch PXE zastąpiony przez `DHCP Option 55` systemu Windows lub punkt dostępowy aktualizujący swój `system-name` w LLDP), `new-tlvs` milczy, podczas gdy `all-changes` natychmiast wysyła aktualizację `Accounting-Interim`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego włączenie `Catalyst Device Sensor` z `aaa accounting update newinfo` eliminuje potrzebę nadmiarowego zalewania DHCP przez `ip helper-address <PSN>` na kampusowych SVI?',
          a: '`ip helper-address` wskazujący na wiele centralnych PSN powiela każdy kampusowy broadcast DHCP `N` razy przez WAN i zmusza PSN do parsowania surowych ramek DHCP poza pasmem. `Device Sensor` parsuje DHCP, CDP oraz LLDP raz na przełączniku dostępowym i podróżuje wewnątrz jednego zaszyfrowanego/uwierzytelnionego strumienia `RADIUS Accounting` prosto do docelowego PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli `show device-sensor cache interface Gi1/0/10` wyświetla pełne TLV LLDP i DHCP na Catalyst 9300, a mimo to ISE Context Visibility pozostaje puste, które dwa ustawienia przełącznika/RADIUS zawiodły?',
          a: 'Buforowanie działa niezależnie od eksportu do RADIUS! Niemal zawsze albo (1) pominięto globalne polecenie **`device-sensor accounting`** (przez co zbuforowane TLV nigdy nie są wstrzykiwane do pakietów RADIUS), ALBO (2) brakowało (lub przypisano do złej grupy) **`aaa accounting dot1x default start-stop`** + **`aaa accounting update newinfo`**, uniemożliwiając wysyłkę `Accounting-Interim`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie list filtrów Catalyst Device Sensor i obserwacja eksportu `notify all-changes`',
        objectives: [
          'Zbadać `show device-sensor cache` przed i po podpięciu wąskich list filtrowania `include`.',
          'Zweryfikować, że `device-sensor accounting` + `notify all-changes` wstrzykuje `dhcp-option` i `lldp-tlv` do `Accounting-Interim`.'
        ],
        steps: [
          'Utwórz `FL_DHCP_ISE` (`host-name`, `class-identifier`, `parameter-request-list`) oraz `FL_LLDP_ISE` (`system-name`, `system-description`, `capabilities`) i podepnij przez `filter-spec ... include list`.',
          'Włącz `device-sensor accounting`, `device-sensor notify all-changes` i `aaa accounting update newinfo periodic 1440`.',
          'Uruchom testową końcówkę, sprawdź `show device-sensor cache interface ...` i potwierdź w ISE Live Logs odbiór atrybutów `cisco-avpair` `dhcp-option` oraz `lldp-tlv` wewnątrz kompaktowego pakietu `<1000B` `Accounting-Interim`.'
        ]
      }
    }
  );
})();
