// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory 2 (OMP Deep Mastery) Localization (13 Topics)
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
    'sdwan-omp-deep-mastery',
    {
      name: 'Глибоке опанування площини керування OMP та вибір найкращого шляху',
      summary:
        'Життєвий цикл сеансів OMP, структура vRoute/TLOC/Service, повний порядок розв’язання нічиїх при виборі найкращого шляху, AD проти preference, коди походження, tloc-preference, резервні шляхи, агрегація, масштабування, Graceful Restart, діагностика втрат трафіку та практичні кейси.'
    },
    {
      name: 'Zaawansowana płaszczyzna sterowania OMP i inżynieria wyboru najlepszej trasy',
      summary:
        'Cykl życia sesji OMP, struktury vRoute/TLOC/Service, pełna kolejność kryteriów wyboru najlepszej trasy, AD vs preference, kody pochodzenia, tloc-preference, ścieżki zapasowe, agregacja, skalowanie, Graceful Restart, triaż blackhole oraz analizy przypadków.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-omp-session-lifecycle
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-session-lifecycle',
    {
      title: 'Механіка сеансів OMP — Graceful Restart, Holdtimer, інтервали оновлень і ліміти маршрутів',
      designBrief:
        'Опануйте механізми сусідства Overlay Management Protocol (OMP) між маршрутизаторами cEdge і контролерами vSmart, налаштувавши таймери утримання, Graceful Restart та обмеження кількості маршрутів для передбачуваної стабільності площини керування.',
      overview:
        '**OMP (Overlay Management Protocol)** — це TCP-подібний протокол площини керування, що працює **всередині** зашифрованих тунелів DTLS/TLS між маршрутизаторами WAN Edge і контролерами vSmart (а також безпосередньо між контролерами vSmart у повному меші). Подібно до route reflector у BGP, OMP обмінюється маршрутами vRoutes, TLOC і Service routes, використовуючи стандартні таймери (`holdtime 60`, `send-path-limit 4`, `ecmp-limit 4`, `graceful-restart-timer 43200s` = 12 годин). Розуміння життєвого циклу сеансів запобігає випадковому очищенню маршрутів під час обслуговування контролерів.',
      keyConcepts: [
        {
          term: 'Залежність від DTLS/TLS і keepalive-пакети',
          detail:
            'OMP ніколи не відкриває власного окремого порту; він мультиплексується всередині з’єднання керування mutual-TLS/DTLS до vSmart. Типовий **`holdtime` становить 60 секунд** (keepalive надсилається кожні 20 с, тобто 1/3 від `holdtime`), що дозволяє швидко виявляти непрацездатних сусідів vSmart і водночас витримувати короткочасний джитер WAN.'
        },
        {
          term: 'Типовий Graceful Restart (12 годин)',
          detail:
            'На відміну від класичного BGP (120 с), OMP вмикає **Graceful Restart за замовчуванням** із параметром `graceful-restart-timer 43200` секунд (12 годин). Якщо всі контролери vSmart стають недоступними, граничні маршрутизатори позначають маршрути OMP як `stale`, але **продовжують пересилати трафік площини даних**, використовуючи кешовані записи FIB/TLOC.'
        },
        {
          term: 'Відсутність повного мешу між Edge-вузлами',
          detail:
            'Маршрутизатори WAN Edge **ніколи** не встановлюють сеанси OMP безпосередньо один з одним — лише з контролерами vSmart. Контролер vSmart виступає централізованим route reflector, зменшуючи складність сусідства з `O(N²)` до `O(N)`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обмеження маршрутів і захист пам’яті',
          detail:
            'Кожен маршрутизатор Edge застосовує **ліміти маршрутів OMP** залежно від платформи. Під час петель маршрутизації або випадкового перерозподілу повної таблиці BGP в OMP один несправний майданчик може вичерпати пам’ять vSmart/Edge, якщо не ввімкнути `prefix-limit` на вхідному перерозподілі BGP/OSPF у Service VPN і централізовані префікс-листи OMP на vSmart.'
        },
        {
          title: 'Запобігання split-brain при резервуванні vSmart',
          detail:
            'Кожен Edge підключається **щонайменше до двох контролерів vSmart** (зазвичай по 2 на регіон або глобально, за замовчуванням максимум 3 активні з’єднання керування на транспорт). Усі vSmart мають застосовувати ідентичні ревізії централізованої політики; розбіжність політик спричиняє недетерміноване коливання шляхів між контролерами.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Вимкнення OMP `graceful-restart` (`no graceful-restart`) перетворює тимчасове оновлення vSmart або коротке переривання DTLS у WAN на **повне знеструмлення сайту**, оскільки граничні маршрутизатори миттєво видаляють усі вивчені маршрути OMP після закінчення `holdtime`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди залишайте `graceful-restart` увімкненим, а `holdtime` на рівні `60` (або `>=120` на супутникових каналах), якщо інженер Cisco TAC не задокументував обхід конкретної помилки. Перевіряйте `show sdwan omp peers` до та після оновлення контролерів.'
        }
      ],
      cliTitles: [
        'Налаштування сеансу OMP і захисних таймерів (Simulated evidence)',
        'Діагностика стану сусідів і зведення OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp peers` відображає `STATE: up` до обох System IP контролерів vSmart (`10.255.250.1`, `10.255.250.2`) зі значеннями лічильників `ROUTES RECEIVED/INSTALLED/SENT`, що відповідають профілю майданчика.',
      troubleshooting: [
        {
          symptom: 'Сусідство OMP коливається між `init` та `up` кожні 60 секунд, хоча ping через WAN проходить успішно',
          causes: [
            'Втрати через перевищення MTU або обмеження швидкості на фаєрволі для пакетів керування DTLS/TLS, що переносять великі сплески оновлень OMP.',
            'Дублікат `system-ip` на іншому маршрутизаторі Edge змушує vSmart розривати старіший сеанс.'
          ],
          resolution: [
            'Переконайтеся у відсутності дублікатів `system-ip` у списку пристроїв vManage.',
            'Перегляньте `show sdwan control connections-history` на наявність причин `RST`/`TIMEOUT` і перевірте відкидання CoPP/MTU на площині керування.'
          ]
        },
        {
          symptom: 'Edge показує з’єднання DTLS до vSmart у стані `UP`, але `omp peers` має `STATE: down` або `0` маршрутів',
          causes: [
            'Команда `omp shutdown` була випадково застосована через CLI/шаблон, або не збігається `organization-name` чи політика керування для `site-id` відхиляє сусідство.'
          ],
          resolution: [
            'Переконайтеся, що `show sdwan omp summary` показує `oper-state UP`, і підтвердьте наявність `no shutdown` у секції `sdwan omp`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Життєвий цикл сеансу OMP і спостереження за Holdtime',
        objectives: [
          'Перевірити лічильники сусідів і таймери OMP на активному маршрутизаторі Edge',
          'Переконатися у збереженні застарілих маршрутів через graceful-restart під час відключення vSmart'
        ],
        steps: [
          'Виконайте `show sdwan omp summary` і `show sdwan omp peers`, щоб зафіксувати базові значення `HOLDTIME`, `ROUTES` і `TLOCS`.',
          'Тимчасово заблокуйте DTLS до vSmart-1 і простежте перемикання на vSmart-2 без втрати ICMP-пакетів площини даних.',
          'У лабораторному вікні заблокуйте обидва vSmart і переконайтеся, що `show sdwan omp routes` переходить у стан `stale`, тоді як пересилання даних триває.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому OMP працює всередині DTLS/TLS замість використання власного TCP-порту, як у BGP (TCP/179)?',
          a: 'B1-B2: Він використовує вже наявний зашифрований тунель контролера з автентифікацією за сертифікатами, тому не потребує додаткових портів у фаєрволі чи окремого шифрування. Деталі Senior: Запуск OMP поверх чинної площини керування DTLS/TLS гарантує взаємну автентифікацію X.509, конфіденційність і проходження NAT «із коробки» — усуваючи ротацію ключів BGP MD5 і зайве відкриття сусідств.'
        },
        {
          q: 'Яким є типовий таймер OMP Graceful Restart і чому він набагато довший, ніж у BGP?',
          a: 'B1-B2: 12 годин (`43200` секунд), щоб філії продовжували працювати під час тривалих збоїв контролерів. Деталі Senior: Оскільки маршрутизатори WAN Edge ніколи не встановлюють OMP peer-to-peer між собою, втрата всіх vSmart не залишає жодного альтернативного джерела керування. 12-годинний кеш `stale` дозволяє площині даних IPsec і BFD безперервно пересилати трафік під час вікон обслуговування або відновлення контролерів у ЦОД.'
        },
        {
          q: 'У чому різниця між `advertisement-interval` і `holdtime` в OMP?',
          a: 'B1-B2: `advertisement-interval` регулює частоту надсилання оновлень маршрутів; `holdtime` визначає, коли мовчазного сусіда оголошують недоступним. Деталі Senior: Типовий `advertisement-interval` становить `1` секунду (акуратно групуючи швидкі коливання маршрутів). Типовий `holdtime` дорівнює `60` секундам із keepalive кожні `20` секунд (1/3 `holdtime`).'
        },
        {
          q: 'Скільки сусідів OMP vSmart має підтримувати промисловий маршрутизатор Edge підприємства для високої доступності?',
          a: 'B1-B2: Щонайменше два незалежні контролери vSmart. Деталі Senior: Пара vSmart (розміщена в різних доменах відмови або регіонах з ідентичною централізованою політикою) забезпечує резервування керування N+1 без накладних витрат `O(N²)` на сусідства між Edge. Маршрутизатори Edge автоматично об’єднують оновлення від обох vSmart в єдину RIB.'
        }
      ]
    },
    {
      title: 'Mechanizmy sesji OMP — Graceful Restart, Holdtimer, odstępy aktualizacji i limity tras',
      designBrief:
        'Opanuj mechanizmy sąsiedztwa Overlay Management Protocol (OMP) między routerami cEdge i kontrolerami vSmart, dostrajając timery podtrzymania, Graceful Restart i limity tras dla przewidywalnej stabilności płaszczyzny sterowania.',
      overview:
        '**OMP (Overlay Management Protocol)** to przypominający TCP protokół płaszczyzny sterowania działający **wewnątrz** szyfrowanych tuneli DTLS/TLS między routerami WAN Edge a kontrolerami vSmart (oraz bezpośrednio między kontrolerami vSmart w pełnym meshu). Analogicznie do BGP route reflector, OMP wymienia trasy vRoutes, TLOC i Service routes z domyślnymi timerami (`holdtime 60`, `send-path-limit 4`, `ecmp-limit 4`, `graceful-restart-timer 43200s` = 12 godzin). Zrozumienie cyklu życia sesji zapobiega przypadkowemu czyszczeniu tras podczas prac serwisowych na kontrolerach.',
      keyConcepts: [
        {
          term: 'Zależność od DTLS/TLS i pakiety keepalive',
          detail:
            'OMP nigdy nie otwiera własnego odrębnego portu; jest multipleksowany wewnątrz połączenia sterującego mutual-TLS/DTLS do vSmart. Domyślny **`holdtime` wynosi 60 sekund** (keepalive wysyłany co 20 s, czyli 1/3 `holdtime`), co pozwala szybko wykrywać niedostępnych sąsiadów vSmart przy tolerowaniu krótkotrwałego jittera WAN.'
        },
        {
          term: 'Domyślny Graceful Restart (12 godzin)',
          detail:
            'W przeciwieństwie do klasycznego BGP (120 s), OMP domyślnie włącza **Graceful Restart** z parametrem `graceful-restart-timer 43200` sekund (12 godzin). Jeśli wszystkie kontrolery vSmart utracą łączność, routery brzegowe oznaczają trasy OMP jako `stale`, ale **nadal przekazują ruch płaszczyzny danych**, korzystając z buforowanych wpisów FIB/TLOC.'
        },
        {
          term: 'Brak pełnego meshu między węzłami Edge',
          detail:
            'Routery WAN Edge **nigdy** nie zestawiają sesji OMP bezpośrednio między sobą — wyłącznie z kontrolerami vSmart. vSmart pełni rolę scentralizowanego route reflectora, redukując złożoność sąsiedztw z `O(N²)` do `O(N)`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Limity tras i ochrona pamięci',
          detail:
            'Każdy router Edge wymusza specyficzne dla platformy **limity tras OMP**. Podczas pętli routingu lub przypadkowej redystrybucji pełnej tablicy BGP do OMP pojedyncza błędnie skonfigurowana lokalizacja może wyczerpać pamięć vSmart/Edge, jeśli nie zastosujesz `prefix-limit` na przychodzącej redystrybucji BGP/OSPF w Service VPN oraz scentralizowanych list prefiksów OMP na vSmart.'
        },
        {
          title: 'Zapobieganie split-brain przy redundancji vSmart',
          detail:
            'Każdy węzeł Edge łączy się z **co najmniej dwoma kontrolerami vSmart** (zwykle po 2 na region lub globalnie, domyślnie maksymalnie 3 aktywne połączenia sterujące na transport). Wszystkie vSmart muszą utrzymywać identyczne rewizje polityki centralnej; niespójne polityki wywołują niedeterministyczne oscylacje ścieżek między kontrolerami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wyłączenie OMP `graceful-restart` (`no graceful-restart`) zamienia przejściową aktualizację vSmart lub krótkie zerwanie DTLS w WAN w **całkowite odcięcie lokalizacji**, ponieważ routery brzegowe natychmiast usuwają każdą wyuczoną trasę OMP po wygaśnięciu `holdtime`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze utrzymuj `graceful-restart` włączony oraz `holdtime` na poziomie `60` (lub `>=120` na łączach satelitarnych), chyba że Cisco TAC wskaże obejście konkretnego błędu. Zweryfikuj `show sdwan omp peers` przed aktualizacją kontrolerów i po niej.'
        }
      ],
      cliTitles: [
        'Strojenie sesji OMP i timerów bezpieczeństwa (Simulated evidence)',
        'Diagnostyka stanu sąsiadów i podsumowania OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp peers` wyświetla `STATE: up` do obu adresów System IP vSmart (`10.255.250.1`, `10.255.250.2`) z licznikami `ROUTES RECEIVED/INSTALLED/SENT` odpowiadającymi założeniom lokalizacji.',
      troubleshooting: [
        {
          symptom: 'Sąsiad OMP przełącza się między `init` a `up` co 60 sekund, mimo że ping przez WAN działa poprawnie',
          causes: [
            'Odrzucanie pakietów przez MTU lub ograniczanie przepustowości na zaporze dla pakietów sterujących DTLS/TLS przenoszących duże serie aktualizacji OMP.',
            'Zduplikowany `system-ip` skonfigurowany na innym routerze Edge powoduje rozłączanie starszej sesji przez vSmart.'
          ],
          resolution: [
            'Zweryfikuj brak zduplikowanych wpisów `system-ip` na liście urządzeń w vManage.',
            'Sprawdź `show sdwan control connections-history` pod kątem przyczyn `RST`/`TIMEOUT` oraz zweryfikuj dropy CoPP/MTU w płaszczyźnie sterowania.'
          ]
        },
        {
          symptom: 'Router Edge wykazuje połączenie DTLS do vSmart w stanie `UP`, ale `omp peers` pokazuje `STATE: down` lub `0` tras',
          causes: [
            'Polecenie `omp shutdown` zostało przypadkowo wypchnięte przez CLI/szablon albo niezgodność `organization-name` lub polityki sterowania dla `site-id` odrzuca sąsiedztwo.'
          ],
          resolution: [
            'Sprawdź, czy `show sdwan omp summary` zwraca `oper-state UP`, i potwierdź wpis `no shutdown` w sekcji `sdwan omp`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Cykl życia sesji OMP i obserwacja Holdtime',
        objectives: [
          'Sprawdzić liczniki sąsiadów i timery OMP na działającym routerze Edge',
          'Zweryfikować zachowanie tras `stale` przez graceful-restart podczas rozłączenia vSmart'
        ],
        steps: [
          'Uruchom `show sdwan omp summary` oraz `show sdwan omp peers`, aby zapisać bazowe wartości `HOLDTIME`, `ROUTES` i `TLOCS`.',
          'Tymczasowo zablokuj ruch DTLS do vSmart-1 i zaobserwuj przełączenie na vSmart-2 bez utraty pakietów ICMP płaszczyzny danych.',
          'W oknie laboratoryjnym zablokuj oba kontrolery vSmart i potwierdź, że `show sdwan omp routes` przechodzi w stan `stale`, podczas gdy przekazywanie danych trwa nadal.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego OMP działa wewnątrz DTLS/TLS zamiast używać własnego portu TCP jak BGP (TCP/179)?',
          a: 'B1-B2: Korzysta z istniejącego, szyfrowanego i uwierzytelnionego certyfikatami tunelu do kontrolera, więc nie wymaga dodatkowych portów na zaporze ani osobnego szyfrowania. Szczegóły Senior: Uruchomienie OMP wewnątrz płaszczyzny sterowania DTLS/TLS gwarantuje wzajemne uwierzytelnianie X.509, poufność oraz bezproblemowe przechodzenie przez NAT — eliminując rotację kluczy BGP MD5 i ekspozycję osobnego sąsiedztwa.'
        },
        {
          q: 'Jaki jest domyślny timer OMP Graceful Restart i dlaczego jest znacznie dłuższy niż w BGP?',
          a: 'B1-B2: 12 godzin (`43200` sekund), aby oddziały mogły działać podczas długich awarii kontrolerów. Szczegóły Senior: Ponieważ routery WAN Edge nigdy nie zestawiają sesji OMP bezpośrednio między sobą, utrata wszystkich vSmart pozbawia je jakiegokolwiek innego źródła sterowania. 12-godzinna pamięć podręczna `stale` pozwala płaszczyźnie danych IPsec i BFD przekazywać ruch bez przerw w trakcie okien serwisowych lub odtwarzania kontrolerów w DC.'
        },
        {
          q: 'Jaka jest różnica między `advertisement-interval` a `holdtime` w OMP?',
          a: 'B1-B2: `advertisement-interval` reguluje tempo wysyłania aktualizacji tras; `holdtime` decyduje, kiedy milczący sąsiad zostaje uznany za niedostępnego. Szczegóły Senior: Domyślny `advertisement-interval` to `1` sekunda (sprawnie grupujący szybkie zmiany tras). Domyślny `holdtime` wynosi `60` sekund z komunikatami keepalive co `20` sekund (1/3 `holdtime`).'
        },
        {
          q: 'Ile sąsiedztw OMP vSmart powinien utrzymywać produkcyjny router brzegowy w przedsiębiorstwie dla wysokiej dostępności?',
          a: 'B1-B2: Co najmniej dwa niezależne kontrolery vSmart. Szczegóły Senior: Para vSmart (rozmieszczona w osobnych domenach awarii lub regionach z identyczną polityką centralną) zapewnia redundancję sterowania N+1 bez narzutu `O(N²)` dla sąsiedztw między Edge. Routery Edge automatycznie scalają aktualizacje z obu vSmart w jedną tablicę RIB.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-omp-route-types-vroute
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-route-types-vroute',
    {
      title: 'Детальний розбір типів маршрутів OMP — структура vRoutes, маршрутів TLOC і сервісних маршрутів',
      designBrief:
        'Розберіть три сімейства адрес OMP — vRoutes, маршрути TLOC і сервісні маршрути. Простежте, як рекурсивне визначення шляху пов’язує префікси сервісних VPN із захищеними IPsec TLOC та міжмережевими екранами в ланцюжку сервісів.',
      overview:
        'OMP оголошує не просто IP-префікси — він поширює **три окремі типи маршрутів**, що працюють рекурсивно разом: (1) **vRoutes (OMP Routes)** переносять IPv4/IPv6-префікси сервісних VPN, (2) **TLOC Routes** переносять фізичні/NAT кінцеві точки тунелів та ключі шифрування IPsec, а (3) **Service Routes** оголошують мережеві сервіси (міжмережеві екрани, IPS, балансувальники навантаження), підключені до маршрутизатора для побудови ланцюжків сервісів (service chaining). vRoute **ніколи не інсталюється** в таблицю пересилання, доки пов’язаний із ним TLOC одночасно не стане **розв’язаним (resolved)** і **BFD-up**.',
      keyConcepts: [
        {
          term: 'vRoutes (OMP Routes)',
          detail:
            'Аналог префіксів MP-BGP VPNv4. Ключові атрибути: `VPN ID`, `Prefix/Mask`, `Originator` (System IP), `TLOC Next-Hop` (кортеж із 3 елементів), `Label` (мітка демультиплексування Service VPN), `Origin` (`connected`/`bgp`/`ospf` тощо), `Origin Metric`, `Preference`, `Site ID`, `Tag` і `Status` (`C`=обрано, `R`=розв’язано, `I`=інстальовано, `St`=застарілий).'
        },
        {
          term: 'TLOC Routes',
          detail:
            'Переносять метадані транспортного рівня, ідентифіковані кортежем `(System IP, Color, Encapsulation)`: Private IP/Port, Public IP/Port, Carrier, Color, прапорець `restrict`, ключ шифрування/SPI/автентифікацію IPsec, Weight і TLOC Preference. Вони слугують **рекурсивними якорями наступного вузла** як для vRoutes, так і для Service routes.'
        },
        {
          term: 'Service Routes',
          detail:
            'Оголошують пристрої сервісів L4–L7 (`SVC-FW`, `SVC-IDS`, `SVC-IDP`, `netservice`, користувацькі `netsvc1`–`netsvc5`), прив’язані до `VPN ID`, `Originator` і `TLOC`. Централізовані політики керування переспрямовують відповідний трафік Service VPN на ці Service routes (service chaining) без ручного PBR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ланцюжок рекурсивного розв’язання (`C,I,R`)',
          detail:
            'Перед інсталяцією vRoute у VRF FIB маршрутизатор Edge виконує рекурсивну перевірку: *Чи існує TLOC маршруту vRoute у таблиці TLOC? Чи є він валідним (`C,R`)? І чи перебуває BFD-тунель до цього TLOC у стані `up`?* Якщо відповідь **ні**, vRoute залишається **нерозв’язаним** (без прапорців `R`/`I`) і не може спричинити втрату трафіку.'
        },
        {
          title: 'TLOC ніколи не перерозподіляються безпосередньо в Service VPN',
          detail:
            'Процеси BGP/OSPF у Service VPN бачать виключно **vRoutes** (лише за явного перерозподілу `omp` → `bgp`/`ospf`). Маршрути TLOC залишаються суворо всередині OMP/VPN 0.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Використовуючи **Service Routes** для ланцюжка сервісів міжмережевого екрана, завжди перевіряйте також **зворотний шлях**. Спрямування вихідного трафіку на міжмережевий екран ЦОД через Service Route без спрямування зворотного трафіку через той самий stateful-екран викликає миттєві асиметричні скидання TCP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Послідовно перевіряйте `show sdwan omp routes`, `show sdwan omp tlocs` і `show sdwan omp services` щоразу, коли префікс здається відсутнім. Зніміть несправні прив’язки політик Service Route на vSmart, щоб негайно відновити пряме пересилання через vRoute.'
        }
      ],
      cliTitles: [
        'Перевірка всіх трьох типів маршрутів OMP (Simulated evidence)',
        'Перевірка оголошення сервісів на концентраторі ЦОД (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.200.0/24 detail` показує статус `C,I,R`, `label 1004`, `origin bgp` і `tloc (10.255.0.20, biz-internet, ipsec)`, що відповідає активному запису `C,R` у `show sdwan omp tlocs`.',
      troubleshooting: [
        {
          symptom: 'Префікс `10.10.200.0/24` присутній у `show sdwan omp routes vpn 10`, але не має прапорців **`R` (Resolved)** та **`I` (Installed)**',
          causes: [
            'Посиланий TLOC відсутній у `show sdwan omp tlocs`, відфільтрований політикою або його сеанс BFD перебуває у стані `down`.'
          ],
          resolution: [
            'Знайдіть 3-компонентний TLOC маршруту vRoute у `show sdwan omp tlocs` і перевірте `show sdwan bfd sessions` саме для цієї пари System IP + Color.'
          ]
        },
        {
          symptom: 'Ланцюжок сервісів із міжмережевим екраном непомітно скидає весь трафік між філіями',
          causes: [
            'Концентратор оголошує Service Route (`FW`) для `VPN 10`, але централізована політика керування не забезпечує зворотного маршруту або міжмережевий екран не має маршруту назад до підмереж філій.'
          ],
          resolution: [
            'Переконайтеся, що `show sdwan omp services` показує `C,I,R` для сервісного маршруту `FW`, і перевірте симетричну політику та маршрутизацію міжмережевого екрана на концентраторі.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження розв’язання vRoute → TLOC → Service Route',
        objectives: [
          'Зіставити один префікс Service VPN через усі три таблиці OMP',
          'Інтерпретувати прапорці стану `C`, `I`, `R`, `St` та `U`'
        ],
        steps: [
          'Виконайте `show sdwan omp routes vpn 10 <prefix> detail` і занотуйте `VPN`, `Label`, `Originator` і `TLOC`.',
          'Знайдіть цей самий TLOC у `show sdwan omp tlocs detail` і підтвердьте `public-ip`/`private-ip` та `BFD state`.',
          'Перевірте `show sdwan omp services` і поясніть, як політика керування vSmart перенаправляє наступний вузол vRoute на Service Route.'
        ]
      },
      interviewQA: [
        {
          q: 'Які три типи маршрутів переносить OMP у Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Маршрути OMP (vRoutes), маршрути TLOC і сервісні маршрути (Service routes). Деталі Senior: vRoutes переносять IP-префікси Service VPN і мітки VPN; маршрути TLOC містять кінцеві точки тунелів underlay, color і ключі IPsec; Service routes оголошують сервісні пристрої L4–L7 (наприклад, міжмережеві екрани/IDS) для централізованого ланцюжка сервісів.'
        },
        {
          q: 'Що означає, коли vRoute показує `C` (Chosen) у `show sdwan omp routes`, але не має `R` (Resolved) та `I` (Installed)?',
          a: 'B1-B2: Маршрутизатор обрав маршрут, але його кінцева точка тунелю (TLOC) недосяжна або BFD не працює, тому маршрут не інсталюється. Деталі Senior: OMP рекурсивно перевіряє 3-компонентний TLOC кожного vRoute за таблицею TLOC та активним станом BFD. Відсутність `R` означає, що TLOC нерозв’язаний/недосяжний (або відфільтрований), що не дає маршруту потрапити до RIB/FIB сервісного VRF (`I`).'
        },
        {
          q: 'Чому маршрути OMP TLOC переносять ключі шифрування IPsec і значення SPI замість самої лише IP-адреси?',
          a: 'B1-B2: Щоб маршрутизатори могли миттєво будувати зашифровані тунелі IPsec без узгодження через IKE. Деталі Senior: Вбудовування локальних симетричних ключів, параметрів шифрування та SPI у маршрути TLOC, автентифіковані vSmart, забезпечує масштабоване шифрування площини даних під керуванням контролера.'
        },
        {
          q: 'Як Service Routes спрощують вбудовування міжмережевих екранів у мережі з 500 філій?',
          a: 'B1-B2: Ви оголошуєте міжмережевий екран один раз із концентратора замість ручного налаштування правил маршрутизації на кожній філії. Деталі Senior: vSmart зіставляє цільовий трафік/VPN у централізованій політиці керування та замінює наступний вузол vRoute на Service Route концентратора (`FW`), чисто спрямовуючи пакети в сервісний VRF міжмережевого екрана без змін CLI на філіях.'
        }
      ]
    },
    {
      title: 'Szczegółowa analiza typów tras OMP — struktura vRoutes, tras TLOC i tras usługowych',
      designBrief:
        'Przeanalizuj trzy rodziny adresowe OMP — vRoutes, trasy TLOC i trasy usługowe. Prześledź, jak rekursywne rozwiązywanie tras wiąże prefiksy usługowych VPN z TLOC chronionymi przez IPsec i zaporami w łańcuchu usług.',
      overview:
        'OMP nie rozgłasza wyłącznie samych prefiksów IP — przenosi **trzy odrębne typy tras**, które współpracują rekursywnie: (1) **vRoutes (OMP Routes)** przenoszą prefiksy IPv4/IPv6 usługowych VPN, (2) **TLOC Routes** przenoszą fizyczne/NAT punkty końcowe tuneli oraz klucze szyfrowania IPsec, a (3) **Service Routes** ogłaszają usługi sieciowe (zapory sieciowe, IPS, równoważenie obciążenia) podłączone do routera na potrzeby łańcuchowania usług (service chaining). Trasa vRoute **nigdy nie zostaje zainstalowana** w tablicy przekazywania, dopóki wskazany przez nią TLOC nie jest jednocześnie **rozwiązany (resolved)** oraz **BFD-up**.',
      keyConcepts: [
        {
          term: 'vRoutes (OMP Routes)',
          detail:
            'Odpowiednik prefiksów MP-BGP VPNv4. Kluczowe atrybuty: `VPN ID`, `Prefix/Mask`, `Originator` (System IP), `TLOC Next-Hop` (trójka wartości), `Label` (etykieta demultipleksacji Service VPN), `Origin` (`connected`/`bgp`/`ospf` itd.), `Origin Metric`, `Preference`, `Site ID`, `Tag` oraz `Status` (`C`=chosen, `R`=resolved, `I`=installed, `St`=stale).'
        },
        {
          term: 'TLOC Routes',
          detail:
            'Przenoszą metadane warstwy transportowej identyfikowane kluczem `(System IP, Color, Encapsulation)`: Private IP/Port, Public IP/Port, Carrier, Color, flagę `restrict`, klucz szyfrowania/SPI/uwierzytelnianie IPsec, Weight i TLOC Preference. Stanowią **rekursywne kotwice następnego skoku** zarówno dla vRoutes, jak i Service routes.'
        },
        {
          term: 'Service Routes',
          detail:
            'Rozgłaszają urządzenia usługowe L4–L7 (`SVC-FW`, `SVC-IDS`, `SVC-IDP`, `netservice`, niestandardowe `netsvc1`–`netsvc5`) powiązane z `VPN ID`, `Originator` i `TLOC`. Scentralizowane polityki sterowania przekierowują dopasowany ruch Service VPN na te Service routes (service chaining) bez ręcznego PBR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Łańcuch rekursywnego rozwiązywania (`C,I,R`)',
          detail:
            'Przed instalacją trasy vRoute do tablicy VRF FIB router Edge wykonuje sprawdzenie rekursywne: *Czy TLOC tej trasy vRoute istnieje w tablicy TLOC? Czy jest poprawny (`C,R`)? Oraz czy tunel BFD do tego TLOC ma stan `up`?* Jeśli odpowiedź brzmi **nie**, vRoute pozostaje **nierozwiązana** (bez flag `R`/`I`) i nie może wywołać czarnej dziury dla ruchu.'
        },
        {
          title: 'TLOC nigdy nie są redystrybuowane bezpośrednio do Service VPN',
          detail:
            'Procesy BGP/OSPF w Service VPN widzą wyłącznie **vRoutes** (o ile zostaną jawnie zredystrybuowane przez `omp` → `bgp`/`ospf`). Trasy TLOC pozostają ściśle wewnątrz OMP/VPN 0.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Stosując **Service Routes** do łańcuchowania zapory sieciowej, zawsze weryfikuj również **ścieżkę powrotną**. Skierowanie ruchu wychodzącego na zaporę w DC przez Service Route bez skierowania ruchu powrotnego przez tę samą stanową zaporę powoduje natychmiastowe asymetryczne zrzucanie sesji TCP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Weryfikuj kolejno `show sdwan omp routes`, `show sdwan omp tlocs` i `show sdwan omp services` za każdym razem, gdy brakuje prefiksu. Usuń błędne podpięcia polityk Service Route na vSmart, aby natychmiast przywrócić bezpośrednie przekazywanie vRoute.'
        }
      ],
      cliTitles: [
        'Inspekcja wszystkich trzech typów tras OMP (Simulated evidence)',
        'Sprawdzenie rozgłaszania usług na koncentratorze DC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.200.0/24 detail` wyświetla status `C,I,R`, `label 1004`, `origin bgp` oraz `tloc (10.255.0.20, biz-internet, ipsec)` pasujący do aktywnego wpisu `C,R` w `show sdwan omp tlocs`.',
      troubleshooting: [
        {
          symptom: 'Prefiks `10.10.200.0/24` widnieje w `show sdwan omp routes vpn 10`, lecz brakuje mu flag **`R` (Resolved)** i **`I` (Installed)**',
          causes: [
            'Wskazywany TLOC nie istnieje w `show sdwan omp tlocs`, został odfiltrowany przez politykę lub jego sesja BFD jest w stanie `down`.'
          ],
          resolution: [
            'Odszukaj trójkę TLOC trasy vRoute w `show sdwan omp tlocs` i sprawdź `show sdwan bfd sessions` dla tej konkretnej pary System IP + Color.'
          ]
        },
        {
          symptom: 'Łańcuchowanie zapory sieciowej po cichu odrzuca cały ruch między oddziałami',
          causes: [
            'Koncentrator rozgłasza Service Route (`FW`) dla `VPN 10`, lecz scentralizowana polityka sterowania nie przepuszcza ruchu powrotnego albo zapora nie ma trasy powrotnej do podsieci oddziałów.'
          ],
          resolution: [
            'Potwierdź, że `show sdwan omp services` pokazuje `C,I,R` dla trasy usługowej `FW`, i zweryfikuj symetryczną politykę oraz routing zapory na koncentratorze.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie rozwiązywania vRoute → TLOC → Service Route',
        objectives: [
          'Skorelować pojedynczy prefiks Service VPN przez wszystkie trzy tablice OMP',
          'Zinterpretować flagi statusu `C`, `I`, `R`, `St` i `U`'
        ],
        steps: [
          'Uruchom `show sdwan omp routes vpn 10 <prefix> detail` i zapisz `VPN`, `Label`, `Originator` oraz `TLOC`.',
          'Dopasuj ten sam TLOC w `show sdwan omp tlocs detail` i potwierdź `public-ip`/`private-ip` oraz `BFD state`.',
          'Sprawdź `show sdwan omp services` i wyjaśnij, w jaki sposób polityka sterowania vSmart przekierowuje następny skok vRoute na Service Route.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakie trzy typy tras są przenoszone przez OMP w Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Trasy OMP (vRoutes), trasy TLOC oraz trasy usługowe (Service routes). Szczegóły Senior: vRoutes przenoszą prefiksy IP usługowych VPN i etykiety VPN; trasy TLOC niosą punkty końcowe tuneli underlay, color i klucze IPsec; Service routes ogłaszają urządzenia usługowe L4–L7 (takie jak zapory/IDS) na potrzeby scentralizowanego łańcuchowania usług.'
        },
        {
          q: 'Co oznacza sytuacja, gdy vRoute pokazuje `C` (Chosen) w `show sdwan omp routes`, ale brakuje `R` (Resolved) i `I` (Installed)?',
          a: 'B1-B2: Router wybrał trasę, lecz jej punkt końcowy tunelu (TLOC) jest nieosiągalny lub BFD nie działa, więc trasa nie zostanie zainstalowana. Szczegóły Senior: OMP rekursywnie rozwiązuje trójkę TLOC każdej trasy vRoute względem tablicy TLOC i aktywnego stanu BFD. Brak `R` oznacza, że TLOC jest nierozwiązany/nieosiągalny (lub odfiltrowany), co blokuje wpisanie trasy do Service VRF RIB/FIB (`I`).'
        },
        {
          q: 'Dlaczego trasy OMP TLOC przenoszą klucze szyfrowania IPsec i wartości SPI zamiast samego adresu IP?',
          a: 'B1-B2: Aby routery mogły natychmiast zestawiać szyfrowane tunele IPsec bez negocjacji IKE. Szczegóły Senior: Osadzenie lokalnych kluczy symetrycznych, parametrów szyfrów i wartości SPI wewnątrz uwierzytelnionych przez vSmart tras TLOC umożliwia skalowalne szyfrowanie płaszczyzny danych zarządzane przez kontroler.'
        },
        {
          q: 'W jaki sposób Service Routes upraszczają wpinanie zapór sieciowych w sieci liczącej 500 oddziałów?',
          a: 'B1-B2: Rozgłaszasz zaporę raz z koncentratora zamiast ręcznie konfigurować reguły routingu w każdym oddziale. Szczegóły Senior: vSmart dopasowuje docelowy ruch/VPN w scentralizowanej polityce sterowania i nadpisuje następny skok vRoute trasą usługową koncentratora (`FW`), czysto kierując pakiety do usługowego VRF zapory bez dotykania konfiguracji CLI oddziałów.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-omp-bestpath-order-full
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-bestpath-order-full',
    {
      title: 'Вибір найкращого шляху OMP — повна послідовність критеріїв розв’язання нічиїх',
      designBrief:
        'Застосуйте базову модель OMP з документа Cisco 222045, перевіривши цільову версію та топологію. Пройдіть від перевірки Active/Stale через Origin Code, Preference, TLOC Preference і System IP, щоб однозначно спрогнозувати пересилання.',
      overview:
        'Щоразу, коли граничний маршрутизатор або контролер vSmart вивчає **кілька шляхів OMP** до одного й того самого префікса Service VPN, він запускає **суворий детермінований низхідний алгоритм розв’язання нічиїх**, щоб обрати найкращий шлях (або до `ecmp-limit` рівноцінних шляхів). Неправильне розуміння лише **одного кроку** (наприклад, припущення, що `tloc-preference` переважає `preference`, або забування про те, що `Origin Code` стоїть *нижче* за `OMP Preference`) є причиною № 1 непередбачуваної асиметричної маршрутизації у проєктах SD-WAN із кількома ЦОД.',
      keyConcepts: [
        {
          term: 'Кроки 1–3: Валідність, AD і локальний пріоритет',
          detail:
            '1. **Active (не застарілий) переважає Stale** маршрут. 2. **Валідний і розв’язаний TLOC** (TLOC досяжний + BFD у стані `up`). 3. **Найменша Administrative Distance (AD) на тому самому WAN Edge для ідентичного префікса в одному VRF**. AD є локальною і ніколи не передається на контролер (наприклад, локальний `connected` AD 0 або локальний BGP `eBGP` AD 20 перемагають OMP AD 250/251!).'
        },
        {
          term: 'Кроки 4–6: Атрибути OMP (більше значення виграє!)',
          detail:
            '4. **Найвищий OMP `preference`** (за замовчуванням `0`). 5. **Найвищий `tloc-preference`** (за замовчуванням `0`, копіюється з маршруту TLOC). 6. **Найкращий Origin Code** (`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`).'
        },
        {
          term: 'Кроки 7–9: Метрика, джерело та фінальні критерії',
          detail:
            '7. **Найменша Origin Metric** (для однакового типу походження). 8. **OMP Originator Type** (маршрут від Edge перемагає агрегований на vSmart у певних нічиїх). 9. **Найменший Originator System IP**, далі **Private/Public IP та Color**, якщо не застосовується ECMP — причому **ECMP** дозволено, коли кроки 1–8 збігаються для не більш як `ecmp-limit` шляхів (типово 4).'
        }
      ],
      architectureDetails: [
        {
          title: 'Критична пастка: `OMP preference` проти `TLOC preference`',
          detail:
            '**Вище значення перемагає** для *обох* атрибутів `preference` і `tloc-preference` (на відміну від BGP AD, де виграє менше значення!). При цьому **`preference` (рівень vRoute) ЗАВЖДИ переважає `tloc-preference` (рівень TLOC)**. Якщо DC1 оголошує vRoute із `preference 100` через TLOC із `tloc-preference 0`, він переможе DC2, що оголошує `preference 0` через TLOC із `tloc-preference 500`!'
        },
        {
          title: 'Обчислення на vSmart проти обчислення на Edge',
          detail:
            'Контролер vSmart виконує вибір найкращого шляху, щоб відібрати до **`send-path-limit`** (типово 4) шляхів для передачі на кожен Edge — це означає, що якщо DC1+DC2 мають разом 8 шляхів, Edge побачить лише перші 4, якщо не підвищити `send-path-limit` або не ввімкнути `send-backup-paths`. Далі Edge виконує вибір локально з урахуванням **власного живого стану BFD** і локальної AD у RIB.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не покладайтеся на порівняння System IP (крок 9) для керування промисловим перемиканням між ЦОД! Призначайте явні значення `preference` (для основного/резервного ЦОД) і `tloc-preference` (для основного/резервного каналу WAN) через централізовану політику керування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Збережіть активну ревізію політики та RIB пілотного маршрутизатора до внесення змін. Якщо досяжність або вибір шляху відхиляються від очікувань, повторно активуйте попередню ревізію в Manager, підтвердьте розгортання, а потім порівняйте оголошення Controller, таблицю OMP пілотного пристрою, маршрут VRF і двосторонні проби застосунків із базовим знімком.'
        }
      ],
      cliTitles: [
        'Перевірка кожного критерію вибору на префіксі з кількома шляхами (Simulated evidence)',
        'Перегляд шляхів-кандидатів на боці vSmart, що надсилаються на Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): обидва шляхи до `10.10.100.0/24` відображаються в `show sdwan omp routes vpn 10 10.10.100.0/24 detail`; шлях із вищим `PREFERENCE` (або при рівному `PREFERENCE` — із вищим `TLOC-PREF`) має статус `C,I,R`, тоді як шлях, що програв, не містить `C,I`.',
      troubleshooting: [
        {
          symptom: 'DC2 із `tloc-preference 500` не перехоплює трафік у DC1 (`tloc-preference 100`)',
          causes: [
            'Маршрут vRoute від DC1 несе `OMP preference 50`, тоді як DC2 має `0`, а `OMP preference` оцінюється **до** `tloc-preference`.'
          ],
          resolution: [
            'Вирівняйте `OMP preference` на обох ЦОД (наприклад, обидва `100`), якщо хочете, щоб рішення приймав `tloc-preference`, або явно підвищте `OMP preference` для DC2.'
          ]
        },
        {
          symptom: 'Філія очікує 4 рівноцінні шляхи до концентраторів ЦОД, але в `show ip route vrf 10` з’являються лише 2',
          causes: [
            'Параметр `send-path-limit` на vSmart або `ecmp-limit` на Edge обмежує кількість інстальованих шляхів, або один з атрибутів (`origin-metric` / `tloc-preference`) непомітно відрізняється між концентраторами.'
          ],
          resolution: [
            'Порівняйте кожен атрибут у `show sdwan omp routes vpn 10 <prefix> detail` і перевірте, що `ecmp-limit` і `send-path-limit` мають значення `>=4`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка порядку пріоритету критеріїв OMP',
        objectives: [
          'Спрогнозувати шлях-переможець за 3 конкуруючими атрибутами',
          'Підтвердити результат через CLI на cEdge'
        ],
        steps: [
          'Оголосіть `10.10.100.0/24` з DC1 (`pref 100`, `tloc-pref 0`, `ospf`) і з DC2 (`pref 0`, `tloc-pref 500`, `connected`).',
          'Спрогнозуйте переможця (виграє `DC1`, оскільки `preference` переважає `tloc-preference` та `origin`). Підтвердьте через `show sdwan omp routes`.',
          'Встановіть обидва значення `preference` рівними `100` і переконайтеся, що тепер трафік негайно перебирає `DC2`.'
        ]
      },
      interviewQA: [
        {
          q: 'У виборі найкращого шляху OMP виграє **більше** чи **менше** значення для `preference` і `tloc-preference`?',
          a: 'B1-B2: Для обох виграє **більше** значення! Деталі Senior: Це відповідає `LOCAL_PREF` у BGP (більше = краще) і відрізняється від Administrative Distance або Origin Metric (менше = краще). Завжди пам’ятайте, що `OMP preference` оцінюється суворо **перед** `tloc-preference`.'
        },
        {
          q: 'Що станеться, якщо Path A має `origin: connected` із `preference 0`, а Path B має `origin: bgp` із `preference 100`?',
          a: 'B1-B2: Переможе Path B (`bgp`, `preference 100`). Деталі Senior: `OMP preference` стоїть вище за `Origin Code` в ієрархії критеріїв розв’язання нічиїх. Origin Code (`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`) вирішує долю маршруту лише тоді, коли AD, `preference` і `tloc-preference` рівні.'
        },
        {
          q: 'Чому маршрутизатор філії інколи відмовляється використовувати маршрут OMP від vSmart, навіть якщо той має `preference 500`?',
          a: 'B1-B2: Тому що філія вже знає цю саму підмережу локально через протокол маршрутизації з нижчою Administrative Distance. Деталі Senior: Типова AD для OMP становить `250` (`251` на варіантах vEdge/cEdge), яка програє локальним `connected` (0), `static` (1), `eBGP` (20), `EIGRP` (90), `OSPF` (110) та `iBGP` (200) ще до запуску критеріїв OMP.'
        },
        {
          q: 'Чому обчислення найкращого шляху виконуються окремо і на vSmart, і на WAN Edge?',
          a: 'B1-B2: vSmart скорочує кількість маршрутів до кількох найкращих (`send-path-limit`), а Edge перевіряє, до яких із них прямо зараз працюють тунелі. Деталі Senior: vSmart не має стану BFD у реальному часі між усіма філіями; локальний фінальний розрахунок дозволяє кожному Edge миттєво виключати мертві TLOC і порівнювати маршрути з власною локальною RIB сервісного VPN.'
        }
      ]
    },
    {
      title: 'Wybór najlepszej trasy OMP — pełna kolejność kryteriów rozstrzygających remisy',
      designBrief:
        'Zastosuj podstawowy model OMP z dokumentu Cisco 222045, sprawdzając docelową wersję i topologię. Przejdź od weryfikacji Active/Stale przez Origin Code, Preference, TLOC Preference i System IP, aby jednoznacznie przewidzieć przekazywanie.',
      overview:
        'Ilekroć router brzegowy lub kontroler vSmart pozyskuje **wiele ścieżek OMP** do dokładnie tego samego prefiksu Service VPN, uruchamia **ścisły, deterministyczny algorytm rozstrzygania remisów z góry na dół**, aby wybrać najlepszą ścieżkę (lub do `ecmp-limit` ścieżek równokosztowych). Błędne zrozumienie choćby **jednego kroku** (np. założenie, że `tloc-preference` wygrywa z `preference`, lub zapomnienie, że `Origin Code` znajduje się *poniżej* `OMP Preference`) jest najczęstszą przyczyną nieoczekiwanego routingu asymetrycznego w środowiskach SD-WAN z wieloma DC.',
      keyConcepts: [
        {
          term: 'Kroki 1–3: Ważność, AD i lokalna preferencja',
          detail:
            '1. **Active (nie-stale) wygrywa ze Stale**. 2. **Poprawny i rozwiązany TLOC** (TLOC osiągalny + BFD `up`). 3. **Najniższy dystans administracyjny (AD) na tym samym WAN Edge dla identycznego prefiksu w jednym VRF**. AD ma zasięg lokalny i nigdy nie jest przekazywany do kontrolera (np. lokalny `connected` AD 0 lub lokalny BGP `eBGP` AD 20 wygrywają z OMP AD 250/251!).'
        },
        {
          term: 'Kroki 4–6: Atrybuty OMP (wyższa wartość wygrywa!)',
          detail:
            '4. **Najwyższy OMP `preference`** (domyślnie `0`). 5. **Najwyższy `tloc-preference`** (domyślnie `0`, kopiowany z trasy TLOC). 6. **Najlepszy Origin Code** (`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`).'
        },
        {
          term: 'Kroki 7–9: Metryka, źródło i końcowe kryteria',
          detail:
            '7. **Najniższa Origin Metric** (dla tego samego typu pochodzenia). 8. **OMP Originator Type** (trasa pochodząca z Edge wygrywa z zagregowaną na vSmart w określonych remisach). 9. **Najniższy Originator System IP**, następnie **Private/Public IP i Color**, o ile nie zachodzi ECMP — przy czym **ECMP** jest dozwolone, gdy kroki 1–8 są równe dla maksymalnie `ecmp-limit` ścieżek (domyślnie 4).'
        }
      ],
      architectureDetails: [
        {
          title: 'Krytyczna pułapka: `OMP preference` vs `TLOC preference`',
          detail:
            '**Wyższa wartość wygrywa** dla *obu* atrybutów `preference` oraz `tloc-preference` (w przeciwieństwie do BGP AD, gdzie wygrywa niższa!). Ponadto **`preference` (poziom vRoute) ZAWSZE wygrywa z `tloc-preference` (poziom TLOC)**. Jeśli DC1 rozgłasza vRoute z `preference 100` przez TLOC o `tloc-preference 0`, pokona DC2 rozgłaszające `preference 0` przez TLOC o `tloc-preference 500`!'
        },
        {
          title: 'Obliczenia na vSmart vs obliczenia na Edge',
          detail:
            'vSmart uruchamia wybór najlepszej ścieżki, aby wyłonić do **`send-path-limit`** (domyślnie 4) ścieżek wysyłanych do każdego Edge — co oznacza, że jeśli DC1+DC2 mają łącznie 8 ścieżek, router Edge zobaczy tylko 4 najlepsze, chyba że zwiększysz `send-path-limit` lub włączysz `send-backup-paths`. Następnie Edge przelicza wybór lokalnie względem **własnego bieżącego stanu BFD** i lokalnego AD w RIB.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie polegaj na rozstrzyganiu po System IP (krok 9) do sterowania produkcyjnym przełączaniem DC! Przypisuj jawne wartości `preference` (dla głównego/zapasowego DC) i `tloc-preference` (dla głównego/zapasowego łącza WAN) poprzez scentralizowaną politykę sterowania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz aktywną rewizję polityki oraz tablicę RIB routera pilotażowego przed zmianą. Jeśli osiągalność lub wybór ścieżki odbiega od planu, ponownie aktywuj tę rewizję w Managerze, potwierdź wdrożenie, a następnie porównaj rozgłoszenia z kontrolera, tablicę OMP pilota, trasę VRF i dwukierunkowe sondy aplikacji z linią bazową.'
        }
      ],
      cliTitles: [
        'Inspekcja każdego kryterium wyboru na prefiksie wielościeżkowym (Simulated evidence)',
        'Podgląd ścieżek kandydujących po stronie vSmart wysyłanych do Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): obie ścieżki do `10.10.100.0/24` pojawiają się w `show sdwan omp routes vpn 10 10.10.100.0/24 detail`; ścieżka o wyższym `PREFERENCE` (lub przy równym `PREFERENCE` o wyższym `TLOC-PREF`) ma flagi `C,I,R`, podczas gdy przegrana nie zawiera `C,I`.',
      troubleshooting: [
        {
          symptom: 'DC2 z `tloc-preference 500` nie przejmuje ruchu od DC1 (`tloc-preference 100`)',
          causes: [
            'vRoute z DC1 przenosi `OMP preference 50`, podczas gdy DC2 ma `0`, a `OMP preference` jest oceniane **przed** `tloc-preference`.'
          ],
          resolution: [
            'Wyrównaj `OMP preference` w obu DC (np. oba `100`), jeśli decyzję ma podejmować `tloc-preference`, lub jawnie podnieś `OMP preference` dla DC2.'
          ]
        },
        {
          symptom: 'Oddział oczekuje 4 równokosztowych ścieżek do koncentratorów DC, lecz w `show ip route vrf 10` pojawiają się tylko 2',
          causes: [
            'Limit `send-path-limit` na vSmart lub `ecmp-limit` na Edge przycina instalowane ścieżki albo jeden z atrybutów (`origin-metric` / `tloc-preference`) nieznacznie różni się między koncentratorami.'
          ],
          resolution: [
            'Porównaj każdy atrybut w `show sdwan omp routes vpn 10 <prefix> detail` i upewnij się, że `ecmp-limit` oraz `send-path-limit` wynoszą `>=4`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja kolejności priorytetów kryteriów OMP',
        objectives: [
          'Przewidzieć zwycięską ścieżkę przy 3 konkurujących atrybutach',
          'Potwierdzić wynik w CLI routera cEdge'
        ],
        steps: [
          'Rozgłoś `10.10.100.0/24` z DC1 (`pref 100`, `tloc-pref 0`, `ospf`) oraz z DC2 (`pref 0`, `tloc-pref 500`, `connected`).',
          'Przewidź zwycięzcę (`DC1` wygrywa, ponieważ `preference` pokonuje `tloc-preference` i `origin`). Potwierdź w `show sdwan omp routes`.',
          'Ustaw obie wartości `preference` na `100` i potwierdź, że teraz `DC2` natychmiast przejmuje ruch.'
        ]
      },
      interviewQA: [
        {
          q: 'W wyborze najlepszej trasy OMP dla `preference` i `tloc-preference` wygrywa wartość **wyższa** czy **niższa**?',
          a: 'B1-B2: Dla obu wygrywa wartość **wyższa**! Szczegóły Senior: Działa to analogicznie do BGP `LOCAL_PREF` (wyższa = lepsza) i odwrotnie niż dystans administracyjny czy Origin Metric (niższa = lepsza). Zawsze pamiętaj, że `OMP preference` jest sprawdzane ściśle **przed** `tloc-preference`.'
        },
        {
          q: 'Co się stanie, jeśli Path A ma `origin: connected` z `preference 0`, a Path B ma `origin: bgp` z `preference 100`?',
          a: 'B1-B2: Wygrywa Path B (`bgp`, `preference 100`). Szczegóły Senior: `OMP preference` stoi wyżej niż `Origin Code` w hierarchii kryteriów wyboru. Origin Code (`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`) rozstrzyga dopiero wtedy, gdy AD, `preference` i `tloc-preference` są równe.'
        },
        {
          q: 'Dlaczego router oddziału czasem odmawia użycia trasy OMP otrzymanej z vSmart, nawet jeśli ma ona `preference 500`?',
          a: 'B1-B2: Ponieważ oddział zna już tę samą podsieć lokalnie przez protokół routingu o niższym dystansie administracyjnym. Szczegóły Senior: Domyślny AD dla OMP to `250` (`251` w wariantach vEdge/cEdge), który przegrywa z lokalnymi `connected` (0), `static` (1), `eBGP` (20), `EIGRP` (90), `OSPF` (110) oraz `iBGP` (200), zanim jeszcze uruchomią się kryteria OMP.'
        },
        {
          q: 'Dlaczego zarówno vSmart, jak i WAN Edge obliczają najlepsze ścieżki osobno?',
          a: 'B1-B2: vSmart ogranicza listę tras do kilku najlepszych (`send-path-limit`), a Edge sprawdza, do których z nich tunele działają w tej chwili. Szczegóły Senior: vSmart nie posiada stanu BFD w czasie rzeczywistym między wszystkimi oddziałami; lokalne przeliczenie na Edge pozwala natychmiast wykluczyć martwe TLOC i porównać trasy z własną lokalną tablicą RIB usługowego VPN.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-omp-admin-dist-preference
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-admin-dist-preference',
    {
      title: 'Адміністративна відстань OMP (250/251), атрибут OMP `preference` і симетрія між майданчиками',
      designBrief:
        'Запобігайте петлям маршрутизації на обхідних з’єднаннях MPLS/LAN і асиметрії на стиках із ЦОД, чітко розрізняючи адміністративну відстань IOS-XE (OMP 250/251) і атрибут OMP `preference`.',
      overview:
        'Інженери, які переходять із класичного BGP, часто плутають **Administrative Distance (AD)** з **OMP `preference`**. **AD** (`250` на vEdge, `251` на cEdge IOS-XE для OMP) визначає, чи **перемагає OMP інший протокол маршрутизації** (наприклад, OSPF/BGP/Static) *усередині локальної RIB одного маршрутизатора*. **`OMP preference`** (за замовчуванням `0`, перемагає більше значення) визначає, який **шлях OMP перемагає інший шлях OMP** у межах фабрики SD-WAN. Під час міграції парних концентраторів із застарілими обхідними з’єднаннями MPLS плутанина між цими параметрами миттєво призводить до втрат трафіку або петель маршрутизації.',
      keyConcepts: [
        {
          term: 'Типова AD для OMP: `250` (vEdge) / `251` (cEdge)',
          detail:
            'Cisco навмисно розмістила AD протоколу OMP майже наприкінці таблиці (`250/251`), щоб локальні маршрути LAN (`connected` 0, `static` 1, `eBGP` 20, `EIGRP` 90, `OSPF` 110, `iBGP` 200) **завжди перемагали** маршрути оверлею за замовчуванням — це унеможливлює перехоплення власної локальної підмережі сайту віддаленими філіями.'
        },
        {
          term: 'Класична пастка міграції з обхідним MPLS',
          detail:
            'Під час міграції філії, яка досі має застарілий маршрутизатор MPLS із OSPF (`AD 110`) або eBGP (`AD 20`), локальний маршрутизатор віддає перевагу старому шляху MPLS над SD-WAN (`AD 251`), навіть якщо підняти `OMP preference` до `9000`! Для виправлення потрібно обережно скоригувати AD протоколів, фільтрацію маршрутів або `sdwan omp distance`.'
        },
        {
          term: 'Симетрія між майданчиками через парний `preference`',
          detail:
            'Щоб примусово забезпечити симетричну маршрутизацію Active/Standby між Primary DC1 і Secondary DC2, призначте DC1 `OMP preference 200` **і** на вхідних vRoutes (на філіях), **і** у вихідній політиці повернення на боці ЦОД — інакше трафік заходитиме в DC1, а повертатиметься через DC2 (скидання на stateful-екрані!).'
        }
      ],
      architectureDetails: [
        {
          title: 'Безпечне зниження AD протоколу OMP (коли це потрібно)',
          detail:
            'Якщо міграція зі старого MPLS справді вимагає, щоб SD-WAN перемагав застарілий OSPF (`110`), знизьте AD OMP *лише* на цільових пілотних маршрутизаторах або підвищте AD старого OSPF/BGP усередині цього VRF. Ніколи не знижуйте AD OMP нижче `connected` (0) або `static` (1) і перевіряйте запобігання петлям через **down-bit / BGP AS-path / OMP tag**!'
        },
        {
          title: 'Запобігання петлям при взаємному перерозподілі',
          detail:
            'Коли і DC1, і DC2 виконують взаємний перерозподіл **OMP ↔ BGP/OSPF**, маршрут, вивчений з OMP (`AD 251`) на DC1 і перерозподілений у BGP/OSPF ядра ЦОД, може повернутися в DC2 як маршрут `eBGP` (`AD 20`) і витіснити власний маршрут OMP на DC2. Завжди маркуйте перерозподілені маршрути через **OMP tags / BGP communities / SoO (Site of Origin)**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна `distance` для OMP впливає на **кожен** префікс Service VPN на маршрутизаторі глобально, якщо її не обмежити політикою на рівні VRF/протоколу. Завжди тестуйте на одному міграційному сайті перед змінами на концентраторах ЦОД.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Коректно скасуйте власні перевизначення `distance` або `preference`, повернувши стандартну `AD 251` і прибравши локальні списки політик через відкат у vManage.'
        }
      ],
      cliTitles: [
        'Перевірка RIB AD проти OMP Preference (Simulated evidence)',
        'Фрагмент симетричної політики preference для Active/Standby ЦОД (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf 10 10.10.200.0` показує дистанцію **`251`** для шляхів, інстальованих через OMP на cEdge. DC1 (`preference 200`) симетрично перемагає DC2 (`preference 100`) на всіх філіях.',
      troubleshooting: [
        {
          symptom: 'Інженер підняв `OMP preference` до `500` для `10.10.200.0/24`, але філія досі відправляє трафік через обхідний MPLS OSPF',
          causes: [
            'Локальний маршрут OSPF має `AD 110`, що перемагає OMP `AD 251` усередині IOS-XE RIB незалежно від значення `OMP preference`.'
          ],
          resolution: [
            'Поясніть/перевірте різницю AD і preference; відфільтруйте префікс на старому сусіді MPLS OSPF, підніміть AD OSPF вище `251` для цього префікса або чисто виконайте перемикання на SD-WAN.'
          ]
        },
        {
          symptom: 'DC1 і DC2 пінгують один одного з високою затримкою або потрапляють у петлю після ввімкнення взаємного перерозподілу OMP-у-OSPF',
          causes: [
            'Відсутнє тегування маршрутів або перевірка Down-bit, через що маршрут OMP із DC1 потрапляє в OSPF ядра ЦОД (`AD 110`) і отримує вищий пріоритет за нативний шлях OMP на DC2.'
          ],
          resolution: [
            'Застосуйте фільтрацію `down-bit` / OMP-tag на обох концентраторах ЦОД (`match tag <omp-tag> -> deny`), щоб перерозподілені маршрути OMP ніколи не оголошувалися назад в OMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання різниці між AD 251 та OMP Preference',
        objectives: [
          'Продемонструвати, чому `OMP preference 500` не може перемогти локальний OSPF `AD 110`',
          'Реалізувати симетричну політику `preference` для DC1/DC2'
        ],
        steps: [
          'Подайте `10.10.200.0/24` одночасно через OMP (`preference 500`) і локальний OSPF (`AD 110`) у VRF 10; переконайтеся, що `show ip route vrf 10` обирає OSPF.',
          'Приберіть обхідний маршрут OSPF і перевірте, що OMP `[251/0]` інсталюється миттєво.',
          'Порівняйте DC1 (`preference 200`) і DC2 (`preference 100`) у `show sdwan omp routes vpn 10 10.10.200.0/24 detail`.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому полягає фундаментальна різниця між OMP Administrative Distance (`250/251`) та атрибутом OMP `preference`?',
          a: 'B1-B2: AD порівнює OMP з *іншими протоколами маршрутизації* локально; `preference` порівнює *шляхи OMP між собою*. Деталі Senior: На cEdge OMP має AD `251` (менше значення виграє проти OSPF 110, BGP 20 тощо). Коли ж маршрути вже конкурують всередині OMP, `preference` (типово `0`, більше виграє) обирає найкращий шлях оверлею — цілком незалежно від локальної AD.'
        },
        {
          q: 'Чому Cisco встановила типову Administrative Distance для OMP настільки високою (`250/251`)?',
          a: 'B1-B2: Щоб маршрутизатор завжди довіряв власним локальним маршрутам LAN більше, ніж маршрутам із віддалених майданчиків. Деталі Senior: При AD `250/251` маршрути `connected` (`0`), `static` (`1`), `eBGP` (`20`), `EIGRP` (`90`), `OSPF` (`110`) та `iBGP` (`200`) перемагають локально, не даючи помилково налаштованій віддаленій філії перетягнути трафік від локального шлюзу сайту.'
        },
        {
          q: 'Якщо підняти `OMP preference` до `1000` на vSmart, чи переможе він локальний маршрут eBGP (`AD 20`) на філії?',
          a: 'B1-B2: Ні, ніколи — AD перевіряється до `OMP preference`. Деталі Senior: RIB локального маршрутизатора інсталює eBGP (`AD 20`) й ігнорує маршрут OMP (`AD 251`), доки ви явно не зміните AD протоколу, не відфільтруєте маршрут eBGP або не скоригуєте дистанцію в цьому VRF.'
        },
        {
          q: 'Як запобігти петлі взаємного перерозподілу між двома концентраторами ЦОД, що працюють з OMP і OSPF/BGP?',
          a: 'B1-B2: Позначайте маршрути, перерозподілені з OMP, і блокуйте зворотне оголошення цих позначених маршрутів назад в OMP. Деталі Senior: Поєднуйте **OMP tags / BGP communities / OSPF down-bit** із детермінованою політикою концентраторів, щоб префікс, вивчений через оверлей SD-WAN, ніколи не відбивався крізь ядро ЦОД назад у другий концентратор як маршрут IGP/BGP із меншою AD.'
        }
      ]
    },
    {
      title: 'Dystans administracyjny OMP (250/251), atrybut OMP `preference` i symetria między lokalizacjami',
      designBrief:
        'Zapobiegaj pętlom routingu na bocznych połączeniach MPLS/LAN i asymetrii na stykach z DC, ściśle rozróżniając dystans administracyjny IOS-XE (OMP 250/251) i atrybut OMP `preference`.',
      overview:
        'Inżynierowie przechodzący z klasycznego BGP często mylą **Administrative Distance (AD)** z **OMP `preference`**. **AD** (`250` na vEdge, `251` na cEdge IOS-XE dla OMP) decyduje o tym, czy **OMP pokona inny protokół routingu** (jak OSPF/BGP/Static) *wewnątrz lokalnej tablicy RIB jednego routera*. **`OMP preference`** (domyślnie `0`, wygrywa wyższa wartość) decyduje o tym, która **ścieżka OMP pokona inną ścieżkę OMP** w całym fabricu SD-WAN. Podczas migracji w środowiskach z dwoma koncentratorami i starszymi łączami zapasowymi MPLS pomylenie tych dwóch pojęć natychmiast wywołuje czarne dziury lub pętle routingu.',
      keyConcepts: [
        {
          term: 'Domyślny AD dla OMP: `250` (vEdge) / `251` (cEdge)',
          detail:
            'Cisco celowo umieściło AD protokołu OMP niemal na szczycie skali (`250/251`), aby lokalne trasy LAN (`connected` 0, `static` 1, `eBGP` 20, `EIGRP` 90, `OSPF` 110, `iBGP` 200) **zawsze wygrywały** z trasami nakładki — zapobiega to przejęciu własnej podsieci lokalizacji przez zdalne oddziały.'
        },
        {
          term: 'Klasyczna pułapka migracji z bocznym łączem MPLS',
          detail:
            'Podczas migracji oddziału, który nadal ma starszy router MPLS działający z OSPF (`AD 110`) lub eBGP (`AD 20`), lokalny router preferuje starą ścieżkę MPLS nad SD-WAN (`AD 251`), nawet jeśli podniesiesz `OMP preference` do `9000`! Naprawa wymaga ostrożnej zmiany AD protokołu, filtrowania tras albo dopasowania `sdwan omp distance`.'
        },
        {
          term: 'Symetria między lokalizacjami przez sparowane `preference`',
          detail:
            'Aby wymusić symetryczny routing Active/Standby między Primary DC1 a Secondary DC2, przypisz DC1 `OMP preference 200` **zarówno** na przychodzących trasach vRoutes (w oddziałach), **jak i** w polityce powrotnej po stronie DC — w przeciwnym razie ruch wejdzie przez DC1, a wróci przez DC2 (zrzut na stanowej zaporze!).'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezpieczne obniżanie AD OMP (gdy jest wymagane)',
          detail:
            'Jeśli migracja ze starszego MPLS rzeczywiście wymaga, aby SD-WAN wygrywał ze starszym OSPF (`110`), obniż AD OMP *wyłącznie* na wybranych routerach pilotażowych lub podnieś AD starszego OSPF/BGP wewnątrz tego VRF. Nigdy nie obniżaj AD OMP poniżej `connected` (0) lub `static` (1) i przetestuj zapobieganie pętlom przez **down-bit / BGP AS-path / OMP tag**!'
        },
        {
          title: 'Zapobieganie pętlom przy wzajemnej redystrybucji',
          detail:
            'Gdy zarówno DC1, jak i DC2 prowadzą wzajemną redystrybucję **OMP ↔ BGP/OSPF**, trasa poznana z OMP (`AD 251`) w DC1 i zredystrybuowana do BGP/OSPF rdzenia DC może wrócić do DC2 jako trasa `eBGP` (`AD 20`) i nadpisać własną trasę OMP w DC2. Zawsze znakuj redystrybuowane trasy za pomocą **OMP tags / BGP communities / SoO (Site of Origin)**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana `distance` dla OMP wpływa na **każdy** prefiks Service VPN na routerze globalnie, o ile nie zostanie zawężona polityką per VRF/protokół. Zawsze testuj w pojedynczej lokalizacji migracyjnej przed zmianami na koncentratorach DC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofaj niestandardowe nadpisania `distance` lub `preference`, przywracając domyślny `AD 251` oraz usuwając lokalne listy polityk przez rollback w vManage.'
        }
      ],
      cliTitles: [
        'Inspekcja AD w tablicy RIB vs OMP Preference (Simulated evidence)',
        'Fragment symetrycznej polityki preference dla DC Active/Standby (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf 10 10.10.200.0` wykazuje dystans **`251`** dla ścieżek zainstalowanych przez OMP na cEdge. DC1 (`preference 200`) wygrywa symetrycznie nad DC2 (`preference 100`) we wszystkich oddziałach.',
      troubleshooting: [
        {
          symptom: 'Inżynier podniósł `OMP preference` do `500` dla `10.10.200.0/24`, lecz oddział nadal wysyła ruch bocznym łączem MPLS OSPF',
          causes: [
            'Lokalna trasa OSPF ma `AD 110`, co pokonuje OMP `AD 251` w tablicy RIB IOS-XE niezależnie od wartości `OMP preference`.'
          ],
          resolution: [
            'Zweryfikuj różnicę AD vs preference; odfiltruj prefiks na starszym sąsiedzie MPLS OSPF, podnieś AD OSPF powyżej `251` dla tego prefiksu albo płynnie zakończ przełączenie na SD-WAN.'
          ]
        },
        {
          symptom: 'DC1 i DC2 pingują się z wysokim opóźnieniem lub zapętlają ruch po włączeniu wzajemnej redystrybucji OMP-do-OSPF',
          causes: [
            'Brak znakowania tras / sprawdzania Down-bit pozwala trasie OMP z DC1 wyciec do OSPF rdzenia DC (`AD 110`) i uzyskać wyższy priorytet niż natywna ścieżka OMP w DC2.'
          ],
          resolution: [
            'Zastosuj filtrowanie `down-bit` / OMP-tag na obu koncentratorach DC (`match tag <omp-tag> -> deny`), aby zredystrybuowane trasy OMP nigdy nie wracały do OMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ćwiczenie różnicy AD 251 vs OMP Preference',
        objectives: [
          'Zademonstrować, dlaczego `OMP preference 500` nie pokona lokalnego OSPF `AD 110`',
          'Wdrożyć symetryczną politykę `preference` dla DC1/DC2'
        ],
        steps: [
          'Wstrzyknij `10.10.200.0/24` jednocześnie przez OMP (`preference 500`) oraz lokalny OSPF (`AD 110`) do VRF 10; potwierdź, że `show ip route vrf 10` wybiera OSPF.',
          'Usuń boczną trasę OSPF i zweryfikuj, że OMP `[251/0]` instaluje się natychmiast.',
          'Porównaj DC1 (`preference 200`) i DC2 (`preference 100`) w `show sdwan omp routes vpn 10 10.10.200.0/24 detail`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica między OMP Administrative Distance (`250/251`) a atrybutem OMP `preference`?',
          a: 'B1-B2: AD porównuje OMP z *innymi protokołami routingu* lokalnie; `preference` porównuje *ścieżki OMP między sobą*. Szczegóły Senior: Na cEdge OMP ma AD `251` (niższa wartość wygrywa z OSPF 110, BGP 20 itd.). Gdy trasy konkurują już wewnątrz OMP, `preference` (domyślnie `0`, wyższa wygrywa) wybiera najlepszą ścieżkę nakładki — całkowicie niezależnie od lokalnego AD.'
        },
        {
          q: 'Dlaczego Cisco ustawiło domyślny dystans administracyjny OMP tak wysoko (`250/251`)?',
          a: 'B1-B2: Aby router zawsze bardziej ufał własnym lokalnym trasom LAN niż trasom poznanym ze zdalnych lokalizacji. Szczegóły Senior: Przy AD `250/251` trasy `connected` (`0`), `static` (`1`), `eBGP` (`20`), `EIGRP` (`90`), `OSPF` (`110`) i `iBGP` (`200`) wygrywają lokalnie, chroniąc przed przejęciem ruchu lokalnej bramy przez błędnie skonfigurowany zdalny oddział.'
        },
        {
          q: 'Jeśli podniesiesz `OMP preference` do `1000` na vSmart, czy pokona ono lokalną trasę eBGP (`AD 20`) w oddziale?',
          a: 'B1-B2: Nie, nigdy — AD jest sprawdzany przed `OMP preference`. Szczegóły Senior: Tablica RIB lokalnego routera instaluje eBGP (`AD 20`) i ignoruje trasę OMP (`AD 251`), dopóki jawnie nie zmodyfikujesz AD protokołu, nie odfiltrujesz trasy eBGP lub nie zmienisz dystansu w tym VRF.'
        },
        {
          q: 'Jak zapobiec pętli wzajemnej redystrybucji między dwoma koncentratorami DC obsługującymi OMP oraz OSPF/BGP?',
          a: 'B1-B2: Znakuj trasy redystrybuowane z OMP i blokuj ponowne rozgłaszanie tych oznaczonych tras z powrotem do OMP. Szczegóły Senior: Połącz **OMP tags / BGP communities / OSPF down-bit** z deterministyczną polityką na koncentratorach, aby prefiks poznany przez nakładkę SD-WAN nigdy nie wrócił przez rdzeń DC do drugiego koncentratora jako trasa IGP/BGP o niższym AD.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-omp-origin-codes-protocol
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-origin-codes-protocol',
    {
      title: 'Коди походження OMP (`connected`, `static`, `ospf`, `eigrp`, `bgp`, `aggregate`) і перенесення метрик',
      designBrief:
        'Простежте, як OMP зберігає типи вихідних протоколів і числові метрики в оверлеї. Спрогнозуйте неочікувані пріоритети маршрутів при поєднанні eBGP, OSPF, EIGRP і статичних джерел.',
      overview:
        'Коли маршрутизатор Edge перерозподіляє маршрути Service VPN в OMP, OMP позначає кожен vRoute його **кодом походження (Origin Code)** (`connected`, `static`, `eBGP`, `OSPF intra/inter/ext`, `EIGRP int/ext`, `iBGP`, `aggregate`) і **вихідною метрикою (Origin Metric)** (наприклад, вартість OSPF або складена метрика EIGRP). Розуміння точної ієрархії походження запобігає випадковій асиметричній маршрутизації, коли DC1 перерозподіляє підмережу через **OSPF**, тоді як DC2 перерозподіляє ту саму підмережу через **eBGP** або **static**.',
      keyConcepts: [
        {
          term: 'Типовий перерозподіл у OMP',
          detail:
            'За замовчуванням на cEdge протокол OMP автоматично оголошує маршрути **`connected`**, **`static`** та **`ospf` intra/inter-area** із Service VPN. Маршрути **`bgp`**, **`eigrp`** та **`ospf external`** необхідно вмикати **явно** в секції `sdwan omp advertise`.'
        },
        {
          term: 'Порядок пріоритету кодів походження OMP (від найкращого до найгіршого)',
          detail:
            '`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`. Нижчі за рангом коди походження непомітно програють щоразу, коли `preference` і `tloc-preference` рівні!'
        },
        {
          term: 'Перенесення та порівняння Origin Metric',
          detail:
            'OMP переносить **вихідну метрику** (наприклад, вартість OSPF `20` проти `110`) виключно як критерій розв’язання нічиїх, коли **обидва** шляхи мають **ідентичний Origin Code** (наприклад, порівняння двох маршрутів `OSPF intra-area`). Він ніколи не порівнює напряму вартість OSPF із метрикою EIGRP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пастка подвійного ЦОД зі змішаними протоколами',
          detail:
            'Припустімо, що DC1 використовує **eBGP** до ядра ЦОД, а DC2 під час міграції досі працює на **OSPF**. За стандартного `preference 0` на обох концентраторах **100% філій непомітно нададуть перевагу DC1**, тому що `eBGP` стоїть вище за `OSPF` у порядку кодів походження OMP — навіть якщо DC2 географічно ближчий!'
        },
        {
          title: 'Чому `advertise ospf external` вимкнено за замовчуванням',
          detail:
            'Cisco вимикає перерозподіл `ospf external` і `bgp` за замовчуванням, щоб запобігти випадковому витоку повних таблиць (наприклад, інтернет-таблиць ЦОД або зайвих перерозподілених статичних маршрутів), які б переповнили пам’ять OMP тисяч невеликих філій.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте `advertise bgp` на концентраторі ЦОД у бік ядра BGP, яке отримує повну таблицю Інтернету (`>900k` префіксів), без суворого вихідного **prefix-list / route-map**, що обмежує оголошення лише внутрішніми сумарними префіксами RFC 1918.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Використовуйте `show sdwan omp routes advertised` одразу після зміни операторів `advertise`, щоб перевірити точну кількість префіксів перед поширенням змін.'
        }
      ],
      cliTitles: [
        'Явне керування перерозподілом протоколів в OMP (Simulated evidence)',
        'Аудит Origin Code та Origin Metric для префікса (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.50.0/24 detail` показує `origin-proto: eBGP` і `origin-metric: 0` на DC1 проти `origin-proto: ospf-intra` та `origin-metric: 20` на DC2.',
      troubleshooting: [
        {
          symptom: 'Усі філії спрямовують трафік ЦОД виключно до DC1 (`eBGP`) замість балансування з DC2 (`OSPF`), хоча `preference` однаковий',
          causes: [
            'Порядок кодів походження OMP ставить `eBGP` суворо вище за `OSPF` щоразу, коли `preference` і `tloc-preference` рівні.'
          ],
          resolution: [
            'Стандартизуйте обидва концентратори ЦОД на одному протоколі маршрутизації з боку сервісів (наприклад, eBGP) або явно задайте `OMP preference` через централізовану політику керування.'
          ]
        },
        {
          symptom: 'Філії не можуть досягти щойно доданої підмережі ЦОД, перерозподіленої в OSPF як `E2` (external)',
          causes: [
            'Команда `advertise ospf external` **вимкнена за замовчуванням** в OMP, тому префікси `E1/E2` залишаються локальними на граничному маршрутизаторі ЦОД.'
          ],
          resolution: [
            'Увімкніть `advertise ospf external` у `sdwan omp address-family ipv4 vrf <id>` із суворим фільтром префіксів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ієрархії кодів походження OMP',
        objectives: [
          'Порівняти типовий і явний перерозподіл в OMP',
          'Підтвердити, що `eBGP` перемагає `OSPF intra-area` при рівному `preference`'
        ],
        steps: [
          'Перевірте `show sdwan running-config sdwan | section omp`, щоб побачити, які протоколи оголошуються за замовчуванням.',
          'Оголосіть `10.10.50.0/24` через `eBGP` на DC1 і `OSPF` на DC2 (обидва `preference 0`); підтвердьте, що виграє DC1.',
          'Додайте маршрут `static` до `10.10.50.0/24` на DC2 і простежте, як DC2 миттєво перебирає трафік (`static > eBGP`).'
        ]
      },
      interviewQA: [
        {
          q: 'Які протоколи маршрутизації перерозподіляються в OMP за замовчуванням у Cisco Catalyst SD-WAN?',
          a: 'B1-B2: `connected`, `static` і `OSPF intra/inter-area`. Деталі Senior: `BGP`, `EIGRP` і `OSPF external` (`E1/E2`) мають бути явно ввімкнені в секції `sdwan omp advertise`, щоб захистити пам’ять Edge і vSmart від випадкового витоку великих таблиць.'
        },
        {
          q: 'Яким є точний порядок кодів походження OMP між `static`, `eBGP`, `OSPF intra-area` та `iBGP`?',
          a: 'B1-B2: `static` > `eBGP` > `OSPF intra-area` > `iBGP`. Деталі Senior: Повна низхідна послідовність: `connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`. Цей критерій виконується лише після AD, `OMP preference` і `tloc-preference`.'
        },
        {
          q: 'Коли OMP використовує `origin-metric` (наприклад, вартість OSPF `20` проти `110`) для вибору найкращого шляху?',
          a: 'B1-B2: Лише тоді, коли обидва маршрути мають абсолютно однаковий Origin Code. Деталі Senior: Порівняння сирих метрик різних протоколів (наприклад, EIGRP 28160 проти OSPF 20) не має сенсу, тому OMP обмежує порівняння метрик однаковими типами походження.'
        },
        {
          q: 'Чому маршрут `static` на резервному ЦОД непомітно перехоплює трафік у маршруту `eBGP` основного ЦОД, якщо не задано політику?',
          a: 'B1-B2: Тому що OMP оцінює `static` вище за `eBGP` у пріоритеті походження. Деталі Senior: Коли обидва ЦОД залишають `OMP preference` типовим (`0`), `static` завжди перемагає `eBGP`. У проєктах із двома ЦОД завжди задавайте явний `OMP preference` політикою vSmart замість покладання на коди походження.'
        }
      ]
    },
    {
      title: 'Kody pochodzenia OMP (`connected`, `static`, `ospf`, `eigrp`, `bgp`, `aggregate`) i przenoszenie metryk',
      designBrief:
        'Prześledź, jak OMP zachowuje typy protokołów źródłowych i metryki liczbowe w nakładce. Przewiduj nieoczekiwane preferencje tras przy łączeniu eBGP, OSPF, EIGRP i źródeł statycznych.',
      overview:
        'Gdy router Edge redystrybuuje trasy Service VPN do OMP, OMP oznacza każdą trasę vRoute jej **kodem pochodzenia (Origin Code)** (`connected`, `static`, `eBGP`, `OSPF intra/inter/ext`, `EIGRP int/ext`, `iBGP`, `aggregate`) oraz **metryką źródłową (Origin Metric)** (np. koszt OSPF lub złożona metryka EIGRP). Zrozumienie dokładnej hierarchii pochodzenia zapobiega przypadkowemu routingowi asymetrycznemu, gdy DC1 redystrybuuje podsieć przez **OSPF**, a DC2 tę samą podsieć przez **eBGP** lub **static**.',
      keyConcepts: [
        {
          term: 'Domyślna redystrybucja do OMP',
          detail:
            'Domyślnie na cEdge protokół OMP automatycznie rozgłasza trasy **`connected`**, **`static`** oraz **`ospf` intra/inter-area** z Service VPN. Trasy **`bgp`**, **`eigrp`** i **`ospf external`** muszą zostać **jawnie** włączone w sekcji `sdwan omp advertise`.'
        },
        {
          term: 'Kolejność preferencji kodów pochodzenia OMP (od najlepszego do najgorszego)',
          detail:
            '`connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`. Niżej klasyfikowane kody pochodzenia po cichu przegrywają za każdym razem, gdy `preference` i `tloc-preference` są równe!'
        },
        {
          term: 'Przenoszenie i porównywanie Origin Metric',
          detail:
            'OMP przenosi **metrykę źródłową** (np. koszt OSPF `20` vs `110`) wyłącznie jako kryterium rozstrzygające remis, gdy **obie** ścieżki współdzielą **dokładnie ten sam Origin Code** (np. porównanie dwóch tras `OSPF intra-area`). Nigdy nie porównuje bezpośrednio kosztu OSPF z metryką EIGRP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pułapka dwóch DC o mieszanych protokołach',
          detail:
            'Załóżmy, że DC1 używa **eBGP** do rdzenia DC, podczas gdy DC2 podczas migracji nadal działa na **OSPF**. Przy domyślnym `preference 0` na obu koncentratorach **100% oddziałów po cichu preferuje DC1**, ponieważ `eBGP` wygrywa z `OSPF` w kolejności Origin Code OMP — nawet jeśli DC2 leży bliżej geograficznie!'
        },
        {
          title: 'Dlaczego `advertise ospf external` jest domyślnie wyłączone',
          detail:
            'Cisco wyłącza redystrybucję `ospf external` i `bgp` domyślnie, aby zapobiec przypadkowemu wyciekowi pełnych tablic (np. tablic internetowych DC lub zbędnych tras statycznych), który przepełniłby pamięć OMP w tysiącach małych oddziałów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj `advertise bgp` na koncentratorze DC skierowanym do rdzenia BGP otrzymującego pełną tablicę Internetu (`>900k` prefiksów) bez ścisłej wychodzącej listy **prefix-list / route-map** ograniczającej rozgłaszanie wyłącznie do wewnętrznych podsumowań RFC 1918.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Natychmiast po zmianie instrukcji `advertise` użyj `show sdwan omp routes advertised`, aby zweryfikować dokładną liczbę prefiksów przed rozprzestrzenieniem zmian.'
        }
      ],
      cliTitles: [
        'Jawna kontrola redystrybucji protokołów do OMP (Simulated evidence)',
        'Audyt Origin Code i Origin Metric dla prefiksu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.50.0/24 detail` wyświetla `origin-proto: eBGP` i `origin-metric: 0` w DC1, w porównaniu do `origin-proto: ospf-intra` i `origin-metric: 20` w DC2.',
      troubleshooting: [
        {
          symptom: 'Wszystkie oddziały kierują ruch DC wyłącznie do DC1 (`eBGP`) zamiast równoważyć go z DC2 (`OSPF`), mimo że `preference` jest równe',
          causes: [
            'Kolejność Origin Code w OMP klasyfikuje `eBGP` ściśle wyżej niż `OSPF` zawsze, gdy `preference` i `tloc-preference` są równe.'
          ],
          resolution: [
            'Ujednolić oba koncentratory DC na tym samym protokole routingu po stronie usług (np. eBGP) albo jawnie nadpisz `OMP preference` scentralizowaną polityką sterowania.'
          ]
        },
        {
          symptom: 'Oddziały nie osiągają nowo dodanej podsieci DC zredystrybuowanej do OSPF jako `E2` (external)',
          causes: [
            'Opcja `advertise ospf external` jest **domyślnie wyłączona** w OMP, więc prefiksy `E1/E2` pozostają lokalne na routerze brzegowym DC.'
          ],
          resolution: [
            'Włącz `advertise ospf external` w `sdwan omp address-family ipv4 vrf <id>` ze ścisłym filtrem prefiksów.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja hierarchii kodów pochodzenia OMP',
        objectives: [
          'Potwierdzić domyślną i jawną redystrybucję do OMP',
          'Zweryfikować, że `eBGP` wygrywa z `OSPF intra-area` przy równym `preference`'
        ],
        steps: [
          'Sprawdź `show sdwan running-config sdwan | section omp`, aby odnotować protokoły rozgłaszane domyślnie.',
          'Rozgłoś `10.10.50.0/24` przez `eBGP` w DC1 i `OSPF` w DC2 (oba `preference 0`); potwierdź, że wygrywa DC1.',
          'Dodaj trasę `static` do `10.10.50.0/24` w DC2 i zaobserwuj, jak DC2 natychmiast przejmuje ruch (`static > eBGP`).'
        ]
      },
      interviewQA: [
        {
          q: 'Które protokoły routingu są domyślnie redystrybuowane do OMP w Cisco Catalyst SD-WAN?',
          a: 'B1-B2: `connected`, `static` oraz `OSPF intra/inter-area`. Szczegóły Senior: `BGP`, `EIGRP` i `OSPF external` (`E1/E2`) muszą zostać jawnie włączone w `sdwan omp advertise`, aby chronić pamięć routerów Edge i kontrolerów vSmart przed przypadkowym wyciekiem dużych tablic.'
        },
        {
          q: 'Jaka jest dokładna kolejność Origin Code w OMP między `static`, `eBGP`, `OSPF intra-area` i `iBGP`?',
          a: 'B1-B2: `static` > `eBGP` > `OSPF intra-area` > `iBGP`. Szczegóły Senior: Pełna kolejność z góry na dół to `connected > static > EIGRP summary > eBGP > EIGRP internal > OSPF intra-area > OSPF inter-area > IS-IS L1 > EIGRP external > OSPF E1 > OSPF E2 > IS-IS L2 > iBGP > unknown`. To kryterium wykonuje się dopiero po AD, `OMP preference` i `tloc-preference`.'
        },
        {
          q: 'Kiedy OMP wykorzystuje `origin-metric` (np. koszt OSPF `20` vs `110`) do wyboru najlepszej ścieżki?',
          a: 'B1-B2: Wyłącznie wtedy, gdy obie trasy mają dokładnie ten sam Origin Code. Szczegóły Senior: Porównywanie surowych metryk między różnymi protokołami (np. EIGRP 28160 vs OSPF 20) byłoby pozbawione sensu, dlatego OMP ogranicza porównanie metryk do identycznych typów pochodzenia.'
        },
        {
          q: 'Dlaczego trasa `static` w zapasowym DC po cichu przejmuje ruch od trasy `eBGP` w głównym DC, jeśli nie skonfigurowano polityki?',
          a: 'B1-B2: Ponieważ OMP klasyfikuje `static` wyżej niż `eBGP` w hierarchii pochodzenia. Szczegóły Senior: Gdy oba DC pozostawiają `OMP preference` na domyślnym `0`, `static` zawsze wygrywa z `eBGP`. W architekturach z dwoma DC zawsze ustawiaj jawne `OMP preference` w polityce vSmart zamiast polegać na kodach pochodzenia.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-omp-tloc-preference-weight
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-tloc-preference-weight',
    {
      title: 'Вплив на вхідний і вихідний трафік через OMP `tloc-preference`, `send-path-limit` і `ecmp-limit`',
      designBrief:
        'Керуйте потоками WAN у режимах active/standby і зваженого ECMP за допомогою `tloc-preference`, `weight`, `send-path-limit` і `ecmp-limit`, зберігаючи гнучкість резервного вибору AAR.',
      overview:
        'Щоб спроєктувати детерміновану інженерію трафіку WAN — наприклад, *«Глобально віддавати перевагу MPLS над Broadband, водночас дозволяючи Voice/SaaS миттєво перемикатися на Broadband»* — архітектори поєднують **`tloc-preference`** (зміщує вибір шляху між транспортами), **`weight`** (нерівномірне/пропорційне балансування ECMP серед рівних найкращих шляхів), **`send-path-limit`** (обмежує кількість шляхів, які vSmart надсилає на Edge) і **`ecmp-limit`** (обмежує кількість рівноцінних шляхів, які Edge інсталює до своєї FIB).',
      keyConcepts: [
        {
          term: '`tloc-preference` (перемагає більше значення)',
          detail:
            'Задається локально на маршрутизаторі (`tunnel-interface`) або централізовано через політику керування vSmart (`set tloc-preference 200`). Оскільки параметр діє на **всі** vRoutes, що посилаються на цей TLOC, підвищення `tloc-preference` для `mpls` автоматично перетягує вхідний трафік із віддалених філій на MPLS.'
        },
        {
          term: 'Зважений ECMP (`weight`)',
          detail:
            'Коли кілька шляхів зрівнюються за **всіма** вищими атрибутами (включно з `preference` і `tloc-preference`), OMP `weight` (типово `1`, діапазон `1–255`) виконує **пропорційний розподіл навантаження на основі хешу** (наприклад, вага `2` на оптоволокні 1 Gbps проти ваги `1` на каналі broadband 500 Mbps).'
        },
        {
          term: '`send-path-limit` проти `ecmp-limit`',
          detail:
            '`send-path-limit` (типово `4`, макс. `16`) працює **на vSmart** — обмежуючи, скільки шляхів-кандидатів vSmart відбиває на кожен префікс до кожного Edge. `ecmp-limit` (типово `4`, макс. `16`) працює **на Edge** — обмежуючи, скільки шляхів-переможців ECMP інсталюється у FIB сервісного VRF.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пастка взаємодії з AAR (`tloc-preference` проти AAR)',
          detail:
            '**Application-Aware Routing (AAR)** оцінює SLA суворо серед **інстальованих/рівноцінних** (або резервних) TLOC, що відповідають `preferred-color` політики. Якщо `tloc-preference` обмежує Edge у FIB **лише** одним транспортом, AAR усе ще може перевизначати вибір транспорту на рівні потоку для відповідних класів трафіку, але незіставлений трафік за замовчуванням використовуватиме лише транспорт із вищим `tloc-preference`.'
        },
        {
          title: 'Витрати пам’яті при збільшенні `send-path-limit`',
          detail:
            'Збільшення `send-path-limit` із `4` до `16` на vSmart збільшує навантаження оновлень OMP і споживання пам’яті до **4×** на кожному маршрутизаторі філії! Піднімайте це значення вище `4` лише тоді, коли концентратор справді надає >4 активні ECMP TLOC (наприклад, 2 ЦОД × 2 маршрутизатори × 2 транспорти = `8` шляхів).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не встановлюйте `ecmp-limit` вищим за `send-path-limit`, очікуючи додаткових шляхів — Edge не може інсталювати більше шляхів, ніж надіслав йому vSmart.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тримайте `send-path-limit` і `ecmp-limit` узгодженими (зазвичай `4` для малих/середніх майданчиків, `8` для подвійних ЦОД із парними концентраторами) і відкочуйте політики `tloc-preference` централізовано через vManage без змін шаблонів філій.'
        }
      ],
      cliTitles: [
        'Локальне налаштування TLOC Preference та Weight (Simulated evidence)',
        'Перевірка інстальованого ECMP і поведінки Weight (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes` показує, що `mpls` TLOC із `tloc-pref 200` перемагає як `C,I,R` над `biz-internet` (`tloc-pref 100`). Коли обидва дорівнюють `200`, `show ip cef vrf 10` інсталює обидва шляхи у зваженому співвідношенні `2:1`.',
      troubleshooting: [
        {
          symptom: 'Чотиримаршрутизаторний подвійний концентратор ЦОД надає 8 ідентичних шляхів, але філії розподіляють навантаження лише між 4',
          causes: [
            'Типовий `send-path-limit 4` на vSmart та/або `ecmp-limit 4` на філіях обрізає шляхи 5–8.'
          ],
          resolution: [
            'Підніміть `send-path-limit 8` на vSmart та `ecmp-limit 8` на високопродуктивних філіях після перевірки запасу пам’яті.'
          ]
        },
        {
          symptom: 'Зміна `weight` з `1` на `5` для `biz-internet` не дає жодного балансування, бо 100% трафіку лишається на `mpls`',
          causes: [
            '`mpls` має вищий `tloc-preference` (`200` проти `100`), тому `weight` взагалі не доходить до оцінки.'
          ],
          resolution: [
            'Спочатку зрівняйте `preference` і `tloc-preference` на обох транспортах; `weight` застосовується виключно між рівними за вартістю найкращими шляхами.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка зваженого ECMP і `send-path-limit`',
        objectives: [
          'Спрямувати 100% трафіку на MPLS через `tloc-preference`',
          'Переключитися на зважений ECMP 2:1 через `weight`'
        ],
        steps: [
          'Налаштуйте `mpls` із `preference 200` та `biz-internet` із `preference 100`; переконайтеся у наявності одного шляху-переможця в `show ip cef vrf 10`.',
          'Зрівняйте обидва до `preference 200` із `weight 2` (MPLS) та `weight 1` (ISP); переконайтеся, що обидва шляхи інстальовані в CEF.',
          'Перевірте `show sdwan omp summary`, щоб підтвердити значення `send-path-limit` та `ecmp-limit`.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли саме OMP `weight` реально розділяє трафік між двома каналами WAN?',
          a: 'B1-B2: Лише тоді, коли обидва канали вже зрівнялися за `preference`, `tloc-preference`, `origin` і `metric`. Деталі Senior: `weight` (діапазон `1–255`) **не** є критерієм відсівання, що виключає слабші шляхи; він виконує пропорційне ECMP-хешування між рівними шляхами-переможцями (наприклад, поділ `2:1` для асиметричних каналів 1G і 500M).'
        },
        {
          q: 'У чому різниця між `send-path-limit` і `ecmp-limit`?',
          a: 'B1-B2: `send-path-limit` визначає, скільки шляхів надсилає vSmart; `ecmp-limit` — скільки рівноцінних шляхів інсталює Edge. Деталі Senior: Обидва типово дорівнюють `4`. Якщо подвійний концентратор ЦОД надає 8 активних шляхів, потрібно збільшити *обидва* параметри — `send-path-limit` (vSmart/Edge) і `ecmp-limit` (Edge) — до `8`, перевіривши запас RAM маршрутизатора.'
        },
        {
          q: 'Як встановлення `tloc-preference 200` на MPLS TLOC філії впливає на **вхідний** трафік із концентратора ЦОД?',
          a: 'B1-B2: Концентратор ЦОД бачить, що MPLS TLOC філії має вищий пріоритет, і надсилає зворотний трафік через MPLS. Деталі Senior: `tloc-preference` оголошується всередині маршруту OMP TLOC філії до vSmart, який відбиває його на концентратор — це робить його одним із найчистіших інструментів для симетричного керування вхідним транспортом.'
        },
        {
          q: 'Який ризик несе глобальне встановлення `send-path-limit 16` у мережі на 2000 майданчиків?',
          a: 'B1-B2: Це може вичерпати RAM і CPU на малих маршрутизаторах філій та vSmart. Деталі Senior: Множення збережених шляхів OMP у `4×` посилює сплески оновлень площини керування під час коливань топології й роздуває споживання пам’яті RIB на платформах Edge з малим обсягом пам’яті.'
        }
      ]
    },
    {
      title: 'Wpływ na ruch przychodzący i wychodzący przez OMP `tloc-preference`, `send-path-limit` i `ecmp-limit`',
      designBrief:
        'Kieruj przepływami WAN w trybach active/standby i ważonego ECMP za pomocą `tloc-preference`, `weight`, `send-path-limit` i `ecmp-limit`, zachowując elastyczność wyboru awaryjnego AAR.',
      overview:
        'Aby zaprojektować deterministyczną inżynierię ruchu WAN — na przykład *„Globalnie preferuj MPLS nad Broadband, jednocześnie pozwalając Voice/SaaS natychmiast przełączać się na Broadband”* — architekci łączą **`tloc-preference`** (faworyzuje ścieżki między transportami), **`weight`** (nierównomierny/proporcjonalny ECMP wśród równorzędnych najlepszych ścieżek), **`send-path-limit`** (ogranicza liczbę ścieżek wysyłanych przez vSmart do Edge) oraz **`ecmp-limit`** (ogranicza liczbę ścieżek równokosztowych instalowanych przez Edge w FIB).',
      keyConcepts: [
        {
          term: '`tloc-preference` (wyższa wartość wygrywa)',
          detail:
            'Ustawiana lokalnie na routerze (`tunnel-interface`) lub centralnie przez politykę sterowania vSmart (`set tloc-preference 200`). Ponieważ dotyczy **wszystkich** tras vRoutes wskazujących dany TLOC, podniesienie `tloc-preference` dla `mpls` automatycznie przyciąga ruch przychodzący ze zdalnych oddziałów na MPLS.'
        },
        {
          term: 'Ważony ECMP (`weight`)',
          detail:
            'Gdy wiele ścieżek remisuje we **wszystkich** wyższych atrybutach (w tym `preference` i `tloc-preference`), OMP `weight` (domyślnie `1`, zakres `1–255`) realizuje **proporcjonalne równoważenie obciążenia oparte na hashu** (np. waga `2` na światłowodzie 1 Gbps vs waga `1` na łączu broadband 500 Mbps).'
        },
        {
          term: '`send-path-limit` vs `ecmp-limit`',
          detail:
            '`send-path-limit` (domyślnie `4`, maks. `16`) działa **na vSmart** — ograniczając liczbę ścieżek kandydujących rozgłaszanych przez vSmart per prefiks do każdego Edge. `ecmp-limit` (domyślnie `4`, maks. `16`) działa **na Edge** — ograniczając liczbę zwycięskich ścieżek ECMP instalowanych do FIB usługowego VRF.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pułapka interakcji z AAR (`tloc-preference` vs AAR)',
          detail:
            '**Application-Aware Routing (AAR)** ocenia SLA wyłącznie wśród **zainstalowanych/równokosztowych** (lub zapasowych) TLOC pasujących do `preferred-color` polityki. Jeśli `tloc-preference` ogranicza Edge w FIB do **tylko** jednego transportu, AAR nadal może nadpisać wybór transportu per przepływ dla dopasowanych klas ruchu, lecz niedopasowany ruch domyślny użyje wyłącznie transportu o wyższym `tloc-preference`.'
        },
        {
          title: 'Koszt pamięciowy podniesienia `send-path-limit`',
          detail:
            'Podniesienie `send-path-limit` z `4` do `16` na vSmart zwielokrotnia narzut aktualizacji OMP i zużycie pamięci nawet **4×** na każdym routerze oddziału! Podnoś limit powyżej `4` wyłącznie wtedy, gdy koncentrator faktycznie udostępnia >4 aktywne TLOC ECMP (np. 2 DC × 2 routery × 2 transporty = `8` ścieżek).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie ustawiaj `ecmp-limit` wyżej niż `send-path-limit`, oczekując dodatkowych ścieżek — router Edge nie zainstaluje więcej ścieżek, niż wysłał mu vSmart.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj spójność `send-path-limit` i `ecmp-limit` (zwykle `4` dla małych/średnich lokalizacji, `8` dla podwójnych DC z parami koncentratorów) oraz wycofuj polityki `tloc-preference` centralnie w vManage bez modyfikacji szablonów oddziałów.'
        }
      ],
      cliTitles: [
        'Lokalna konfiguracja TLOC Preference i Weight (Simulated evidence)',
        'Weryfikacja zainstalowanego ECMP i działania Weight (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes` pokazuje, że TLOC `mpls` z `tloc-pref 200` wygrywa jako `C,I,R` nad `biz-internet` (`tloc-pref 100`). Gdy oba są równe `200`, `show ip cef vrf 10` instaluje obie ścieżki w ważonym stosunku `2:1`.',
      troubleshooting: [
        {
          symptom: 'Podwójny DC z czterema routerami udostępnia 8 identycznych ścieżek, ale oddziały równoważą ruch tylko po 4',
          causes: [
            'Domyślny `send-path-limit 4` na vSmart i/lub `ecmp-limit 4` w oddziałach obcina ścieżki 5–8.'
          ],
          resolution: [
            'Podnieś `send-path-limit 8` na vSmart oraz `ecmp-limit 8` w wydajnych oddziałach po sprawdzeniu zapasu pamięci.'
          ]
        },
        {
          symptom: 'Zmiana `weight` z `1` na `5` dla `biz-internet` nie daje żadnego równoważenia, ponieważ 100% ruchu zostaje na `mpls`',
          causes: [
            '`mpls` ma wyższy `tloc-preference` (`200` vs `100`), więc `weight` w ogóle nie jest oceniany.'
          ],
          resolution: [
            'Najpierw wyrównaj `preference` i `tloc-preference` na obu transportach; `weight` działa wyłącznie między równokosztowymi najlepszymi ścieżkami.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja ważonego ECMP i `send-path-limit`',
        objectives: [
          'Skierować 100% ruchu na MPLS za pomocą `tloc-preference`',
          'Przełączyć na ważony ECMP 2:1 za pomocą `weight`'
        ],
        steps: [
          'Skonfiguruj `mpls` z `preference 200` oraz `biz-internet` z `preference 100`; potwierdź pojedynczą zwycięską ścieżkę w `show ip cef vrf 10`.',
          'Wyrównaj oba do `preference 200` z `weight 2` (MPLS) i `weight 1` (ISP); potwierdź instalację obu ścieżek w CEF.',
          'Sprawdź `show sdwan omp summary`, aby potwierdzić wartości `send-path-limit` i `ecmp-limit`.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy OMP `weight` faktycznie dzieli ruch między dwoma łączami WAN?',
          a: 'B1-B2: Tylko wtedy, gdy oba łącza już remisują pod względem `preference`, `tloc-preference`, `origin` i `metric`. Szczegóły Senior: `weight` (zakres `1–255`) **nie** jest kryterium odrzucającym słabsze ścieżki; wykonuje proporcjonalne hashowanie ECMP wśród równorzędnych zwycięskich ścieżek (np. podział `2:1` dla asymetrycznych łączy 1G vs 500M).'
        },
        {
          q: 'Jaka jest różnica między `send-path-limit` a `ecmp-limit`?',
          a: 'B1-B2: `send-path-limit` steruje tym, ile ścieżek wysyła vSmart; `ecmp-limit` określa, ile równokosztowych ścieżek instaluje Edge. Szczegóły Senior: Oba domyślnie wynoszą `4`. Jeśli koncentrator dual-DC udostępnia 8 aktywnych ścieżek, musisz podnieść *oba* parametry — `send-path-limit` (vSmart/Edge) oraz `ecmp-limit` (Edge) — do `8`, kontrolując przy tym zużycie RAM routera.'
        },
        {
          q: 'W jaki sposób ustawienie `tloc-preference 200` na TLOC MPLS oddziału wpływa na ruch **przychodzący** z koncentratora DC?',
          a: 'B1-B2: Koncentrator DC widzi wyższą preferencję TLOC MPLS oddziału i wysyła ruch powrotny przez MPLS. Szczegóły Senior: `tloc-preference` jest rozgłaszane wewnątrz trasy OMP TLOC oddziału do vSmart, który przekazuje je do koncentratora — czyniąc je jednym z najczystszych narzędzi do symetrycznego sterowania transportem przychodzącym.'
        },
        {
          q: 'Jakie zagrożenie niesie globalne ustawienie `send-path-limit 16` w sieci obejmującej 2000 lokalizacji?',
          a: 'B1-B2: Może wyczerpać pamięć RAM i CPU na małych routerach oddziałów oraz kontrolerach vSmart. Szczegóły Senior: Czterokrotne pomnożenie przechowywanych ścieżek OMP nasila skoki aktualizacji płaszczyzny sterowania podczas fluktuacji topologii i powiększa zużycie pamięci RIB na platformach brzegowych o mniejszej pamięci.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-omp-send-backup-paths
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-send-backup-paths',
    {
      title: 'OMP `send-backup-paths` і `additional-paths` — швидкість збіжності й витрати пам’яті контролера',
      designBrief:
        'Забезпечте відновлення після відмови віддаленого TLOC за частки секунди через OMP `send-backup-paths` (за зразком PIC Edge) й точно обчисліть коефіцієнт збільшення споживання пам’яті vSmart/cEdge.',
      overview:
        'За замовчуванням vSmart надсилає маршрутизаторам WAN Edge **лише найкращі шляхи** (до `send-path-limit`) для кожного префікса. Якщо DC1 виходить із ладу, філія змушена чекати, поки vSmart перерахує та оголосить резервний шлях DC2 — це додає затримку збіжності площини керування. Увімкнення **`send-backup-paths`** наказує vSmart заздалегідь надсилати **один додатковий резервний шлях** разом із найкращими шляхами, завдяки чому Edge миттєво перемикається локально в ту саму мить, коли BFD оголошує TLOC DC1 недоступним.',
      keyConcepts: [
        {
          term: 'Поведінка за замовчуванням проти `send-backup-paths`',
          detail:
            'Без `send-backup-paths` маршрутизатор Edge із `send-path-limit 4` вивчає **лише** 4 найкращі за рангом шляхи; якщо всі 4 належать DC1 (`pref 200`), Edge має **нульову обізнаність** про DC2 (`pref 100`), доки DC1 не відкличе маршрути! З `send-backup-paths` vSmart додатково передає DC2 як заздалегідь підготовлений маршрут `backup`.'
        },
        {
          term: 'Миттєве локальне перемикання при падінні BFD',
          detail:
            'Коли BFD розриває TLOC DC1, маршрутизатор Edge негайно піднімає вже кешований резервний маршрут DC2 безпосередньо в FIB — **не чекаючи запиту та відповіді від vSmart**.'
        },
        {
          term: 'Компроміс щодо витрат пам’яті',
          detail:
            'Надсилання резервних шляхів збільшує вихідне навантаження оновлень vSmart і розмір таблиці OMP на Edge на **~20%–50%** (або більше на щільних префіксах active/standby із кількома ЦОД). Перевірте доступну RAM платформи перед глобальним увімкненням у великих мережах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Коли `send-backup-paths` є обов’язковим',
          detail:
            'Завжди вмикайте `send-backup-paths` у схемах **Active/Standby Dual-DC** (`DC1 pref 200`, `DC2 pref 100`), що обслуговують голосовий трафік, біржові або ERP-транзакції з вимогою перемикання за частки секунди при падінні WAN основного ЦОД.'
        },
        {
          title: 'Взаємодія з `send-path-limit`',
          detail:
            '`send-backup-paths` додає **перший не-найкращий (наступний за рангом)** шлях за межами набору переможців. Вам *не* потрібно підіймати `send-path-limit` до `16` лише заради видимості DC2 — `send-path-limit 4` + `send-backup-paths` зберігають таблиці компактними й гарантують попереднє завантаження DC2.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевірте використання RAM vSmart і DRAM маршрутизаторів філій через `show processes memory platform sorted`, перш ніж вмикати `send-backup-paths` у мережах понад 1000 сайтів і 10 000+ префіксів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Вимкніть `no send-backup-paths` у шаблонах vSmart/Edge, якщо спрацюють несподівані сповіщення про пам’ять; маршрутизатори Edge чисто очистять резервні записи без жодного переривання активних найкращих шляхів.'
        }
      ],
      cliTitles: [
        'Увімкнення send-backup-paths на Edge і vSmart (Simulated evidence)',
        'Перевірка прапорців активного та заздалегідь підготовленого резервного маршруту (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.200.0/24 detail` показує DC1 (`pref 200`) як `C,I,R` і DC2 (`pref 100`) як заздалегідь підготовлений валідний/розв’язаний (`R`), готовий до негайного просування, якщо BFD до DC1 впаде.',
      troubleshooting: [
        {
          symptom: 'Канал WAN у DC1 відмовляє, і філії перемикаються на DC2 за 15–30 секунд, хоча BFD до DC2 уже в стані `up`',
          causes: [
            '`send-backup-paths` вимкнено, що змушує філії чекати, поки vSmart виявить втрату DC1 і надішле маршрути DC2 через WAN.'
          ],
          resolution: [
            'Увімкніть `send-backup-paths` на vSmart і перевірте появу DC2 у `show sdwan omp routes` на філіях ще до відмови.'
          ]
        },
        {
          symptom: 'Маршрутизатор Edge з малим обсягом пам’яті реєструє попередження пам’яті OMP після глобального ввімкнення `send-backup-paths`',
          causes: [
            'Тисячі надлишкових резервних маршрутів передаються на філії, які отримують повні таблиці префіксів ЦОД без сумаризації.'
          ],
          resolution: [
            'Спочатку сумаризуйте маршрути ЦОД (`aggregate-only`), щоб різко зменшити таблиці OMP філій, а потім повторно ввімкніть `send-backup-paths`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Час перемикання Active/Standby із `send-backup-paths` і без нього',
        objectives: [
          'Простежити відсутність маршруту DC2 без `send-backup-paths`',
          'Підтвердити миттєве просування маршруту при ввімкненні функції'
        ],
        steps: [
          'Налаштуйте DC1 (`pref 200`) і DC2 (`pref 100`) без `send-backup-paths`; переконайтеся, що таблиця OMP філії містить лише DC1.',
          'Увімкніть `send-backup-paths` на vSmart і переконайтеся, що DC2 одразу з’являється у `show sdwan omp routes` філії.',
          'Вимкніть тунельний інтерфейс DC1 і виміряйте час відновлення на DC2.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому проєкт Active/Standby із двома ЦОД потребує ввімкненого `send-backup-paths` на vSmart?',
          a: 'B1-B2: Без нього філії навіть не знають про існування резервного ЦОД, доки не відмовить основний ЦОД. Деталі Senior: Типова поведінка vSmart полягає у надсиланні лише найкращих шляхів (із найвищим `preference`). Із `send-backup-paths` vSmart заздалегідь розміщує наступний найкращий резервний шлях (DC2) у таблиці OMP філії, тому відмова BFD запускає миттєве локальне перемикання без очікування перерахунку на контролері.'
        },
        {
          q: 'Який головний експлуатаційний компроміс увімкнення `send-backup-paths` у великому підприємстві?',
          a: 'B1-B2: Вище споживання пам’яті та більше навантаження оновлень площини керування на vSmart і маршрутизаторах філій. Деталі Senior: Передача вторинних шляхів збільшує розмір таблиці OMP на ~20–50%+. Поєднуйте `send-backup-paths` із сумаризацією маршрутів ЦОД, щоб DRAM філій комфортно залишалася в межах технічних специфікацій.'
        },
        {
          q: 'Якщо `send-path-limit` дорівнює `4`, чи дає ввімкнення `send-backup-paths` загалом 5 шляхів?',
          a: 'B1-B2: Так, воно надсилає найкращі шляхи в межах ліміту **плюс** наступний найкращий резервний шлях. Деталі Senior: Зокрема, `send-backup-paths` гарантує оголошення **першого не-найкращого** маршруту (наприклад, DC2 із нижчим `preference`), навіть коли всі слоти `send-path-limit` зайняті рівноцінними TLOC DC1.'
        },
        {
          q: 'Чи споживає `send-backup-paths` додаткові тунелі IPsec площини даних?',
          a: 'B1-B2: Ні, це суто функція оголошення в площині керування OMP. Деталі Senior: Філії вже підтримують тунелі BFD/IPsec до досяжних TLOC DC2 незалежно від vRoutes. `send-backup-paths` просто тримає резервний vRoute заздалегідь підготовленим у таблиці OMP для прив’язки до вже піднятого (`up`) тунелю.'
        }
      ]
    },
    {
      title: 'OMP `send-backup-paths` i `additional-paths` — szybkość zbieżności a zużycie pamięci kontrolera',
      designBrief:
        'Zapewnij odtworzenie po awarii zdalnego TLOC w ułamku sekundy przez OMP `send-backup-paths` (na wzór PIC Edge) i dokładnie oblicz współczynnik wzrostu zużycia pamięci vSmart/cEdge.',
      overview:
        'Domyślnie vSmart wysyła do routerów WAN Edge **wyłącznie najlepsze ścieżki** (do limitu `send-path-limit`) dla każdego prefiksu. W razie awarii DC1 oddział musi czekać, aż vSmart przeliczy i rozgłosi ścieżkę zapasową DC2 — co wydłuża zbieżność płaszczyzny sterowania. Włączenie **`send-backup-paths`** nakazuje kontrolerowi vSmart wstępne wysyłanie **jednej dodatkowej ścieżki zapasowej** obok najlepszych ścieżek, dzięki czemu routery Edge przełączają się lokalnie natychmiast w chwili, gdy BFD uzna TLOC DC1 za niedostępny.',
      keyConcepts: [
        {
          term: 'Zachowanie domyślne vs `send-backup-paths`',
          detail:
            'Bez `send-backup-paths` router Edge z `send-path-limit 4` poznaje **tylko** 4 najwyżej ocenione ścieżki; jeśli wszystkie 4 należą do DC1 (`pref 200`), Edge ma **zerową wiedzę** o DC2 (`pref 100`), dopóki DC1 nie wycofa tras! Z `send-backup-paths` vSmart dodatkowo wysyła DC2 jako wstępnie przygotowaną trasę `backup`.'
        },
        {
          term: 'Natychmiastowy lokalny failover po awarii BFD',
          detail:
            'Gdy BFD zrywa TLOC DC1, router Edge natychmiast awansuje buforowaną już ścieżkę zapasową DC2 bezpośrednio do FIB — **bez czekania na komunikację tam i z powrotem z vSmart**.'
        },
        {
          term: 'Kompromis zużycia pamięci',
          detail:
            'Wysyłanie ścieżek zapasowych zwiększa obciążenie aktualizacjami wychodzącymi vSmart oraz rozmiar tablicy OMP na Edge o **~20%–50%** (lub więcej przy gęstych prefiksach active/standby dla wielu DC). Zweryfikuj pamięć RAM platformy przed globalnym włączeniem w dużych wdrożeniach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kiedy `send-backup-paths` jest obowiązkowe',
          detail:
            'Zawsze włączaj `send-backup-paths` w architekturach **Active/Standby Dual-DC** (`DC1 pref 200`, `DC2 pref 100`) obsługujących ruch głosowy, transakcje giełdowe lub ERP wymagające przełączania poniżej sekundy przy awarii WAN głównego DC.'
        },
        {
          title: 'Interakcje z `send-path-limit`',
          detail:
            '`send-backup-paths` dodaje **pierwszą nie-najlepszą (kolejną w rankingu)** ścieżkę spoza zbioru zwycięzców. *Nie* musisz podnosić `send-path-limit` do `16` tylko po to, aby widzieć DC2 — `send-path-limit 4` + `send-backup-paths` utrzymują smukłe tablice przy gwarancji wstępnego załadowania DC2.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zweryfikuj wykorzystanie RAM vSmart i DRAM routerów oddziałów za pomocą `show processes memory platform sorted` przed włączeniem `send-backup-paths` w sieciach powyżej 1000 lokalizacji i 10 000+ prefiksów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wyłącz `no send-backup-paths` w szablonach vSmart/Edge w przypadku nieoczekiwanych alarmów pamięciowych; routery Edge czysto usuwają wpisy zapasowe bez żadnej przerwy dla aktywnych najlepszych ścieżek.'
        }
      ],
      cliTitles: [
        'Włączenie send-backup-paths na Edge i vSmart (Simulated evidence)',
        'Weryfikacja flag trasy aktywnej i wstępnie przygotowanej trasy zapasowej (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.200.0/24 detail` wyświetla DC1 (`pref 200`) jako `C,I,R` oraz DC2 (`pref 100`) jako wstępnie przygotowany ważny/rozwiązany (`R`), gotowy do natychmiastowego awansu, gdy BFD do DC1 padnie.',
      troubleshooting: [
        {
          symptom: 'Łącze WAN w DC1 ulega awarii, a oddziały przełączają się na DC2 przez 15–30 sekund, mimo że BFD do DC2 jest już `up`',
          causes: [
            '`send-backup-paths` jest wyłączone, co zmusza oddziały do czekania, aż vSmart wykryje utratę DC1 i wypchnie trasy DC2 przez WAN.'
          ],
          resolution: [
            'Włącz `send-backup-paths` na vSmart i zweryfikuj obecność DC2 w `show sdwan omp routes` w oddziałach przed awarią.'
          ]
        },
        {
          symptom: 'Router brzegowy o małej pamięci loguje ostrzeżenia pamięci OMP po globalnym włączeniu `send-backup-paths`',
          causes: [
            'Tysiące nadmiarowych tras zapasowych są wysyłane do oddziałów przechowujących pełne tablice prefiksów DC bez sumaryzacji.'
          ],
          resolution: [
            'Najpierw zsumaryzuj trasy DC (`aggregate-only`), aby drastycznie zmniejszyć tablice OMP oddziałów, a następnie ponownie włącz `send-backup-paths`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Czas przełączania Active/Standby z `send-backup-paths` vs bez niego',
        objectives: [
          'Zaobserwować brak trasy DC2 bez `send-backup-paths`',
          'Potwierdzić natychmiastowy awans po włączeniu funkcji'
        ],
        steps: [
          'Skonfiguruj DC1 (`pref 200`) i DC2 (`pref 100`) bez `send-backup-paths`; potwierdź, że tablica OMP oddziału zawiera wyłącznie DC1.',
          'Włącz `send-backup-paths` na vSmart i zweryfikuj, że DC2 natychmiast pojawia się w `show sdwan omp routes` oddziału.',
          'Wyłącz interfejs tunelowy DC1 i zmierz czas przywrócenia ruchu do DC2.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego projekt Active/Standby z dwoma DC wymaga włączenia `send-backup-paths` na vSmart?',
          a: 'B1-B2: Bez niego oddziały nawet nie wiedzą o istnieniu zapasowego DC, dopóki główne DC nie padnie. Szczegóły Senior: Domyślne zachowanie vSmart wysyła tylko najlepsze ścieżki (o najwyższym `preference`). Z `send-backup-paths` vSmart wstępnie umieszcza następną najlepszą ścieżkę zapasową (DC2) w tablicy OMP oddziału, dzięki czemu awaria BFD wyzwala natychmiastowy lokalny failover bez czekania na przeliczenie na kontrolerze.'
        },
        {
          q: 'Jaki jest główny kompromis operacyjny włączenia `send-backup-paths` w dużym przedsiębiorstwie?',
          a: 'B1-B2: Wyższe zużycie pamięci i większy narzut aktualizacji płaszczyzny sterowania na kontrolerach vSmart i routerach oddziałów. Szczegóły Senior: Rozsyłanie ścieżek drugorzędnych zwiększa rozmiar tablicy OMP o ~20–50%+. Łącz `send-backup-paths` z sumaryzacją tras DC, aby DRAM oddziałów bezpiecznie mieściła się w limitach katalogowych.'
        },
        {
          q: 'Jeśli `send-path-limit` wynosi `4`, czy włączenie `send-backup-paths` daje łącznie 5 ścieżek?',
          a: 'B1-B2: Tak, wysyła najlepsze ścieżki do limitu **plus** następną najlepszą ścieżkę zapasową. Szczegóły Senior: Konkretnie, `send-backup-paths` zapewnia rozgłoszenie **pierwszej nie-najlepszej** trasy (np. DC2 o niższym `preference`), nawet gdy wszystkie sloty `send-path-limit` zajęłyby równokosztowe TLOC z DC1.'
        },
        {
          q: 'Czy `send-backup-paths` zużywa dodatkowe tunele IPsec płaszczyzny danych?',
          a: 'B1-B2: Nie, jest to funkcja wyłącznie rozgłaszania w płaszczyźnie sterowania OMP. Szczegóły Senior: Oddziały już utrzymują tunele BFD/IPsec do osiągalnych TLOC DC2 niezależnie od vRoutes. `send-backup-paths` po prostu trzyma zapasowy vRoute wstępnie przygotowany w tablicy OMP do powiązania z działającym już (`up`) tunelem.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-omp-route-aggregation
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-route-aggregation',
    {
      title: 'Агрегація маршрутів OMP і `aggregate-only` для масштабування великих глобальних таблиць маршрутизації',
      designBrief:
        'Зменште глобальні таблиці OMP мережі SD-WAN у 10 разів через сумаризацію суміжних адрес і пригнічення деталізованих маршрутів за допомогою `aggregate-only`, усуваючи ризик втрати трафіку на неоптимальних шляхах до розділених підмереж.',
      overview:
        'Коли підприємство виростає понад сотні філій і хмарних VPC, оголошення кожного `/24` і `/28` через OMP роздуває CPU контролера vSmart, сплески оновлень DTLS і FIB маршрутизаторів філій. **Агрегація маршрутів OMP** (`aggregate <prefix> aggregate-only`) згортає суміжні підмережі Service VPN у чіткі сумарні маршрути (наприклад, `10.10.0.0/16` замість 256 префіксів `/24`), одночасно пригнічуючи витік окремих складових префіксів через оверлей.',
      keyConcepts: [
        {
          term: '`aggregate` проти `aggregate-only`',
          detail:
            'Без `aggregate-only` протокол OMP оголошує **і** сумарний префікс (`10.10.0.0/16`), **і** всі деталізовані компоненти `/24` — забезпечуючи **нульове** зменшення таблиці! Додавання **`aggregate-only`** пригнічує складові префікси та оголошує лише сумарний маршрут.'
        },
        {
          term: 'Origin Code та безпетльовий маршрут відкидання',
          detail:
            'OMP інсталює локальний маршрут відкидання `Null0` (або еквівалентну поведінку скидання) для сумарного префікса на маршрутизаторі, що виконує агрегацію, аби пакети до невиділених підмереж усередині `10.10.0.0/16` чисто відкидалися замість повернення назад у маршрут за замовчуванням.'
        },
        {
          term: 'Ризик перехоплення найдовшим збігом (Longest-Match)',
          detail:
            'Якщо два ЦОД обидва оголошують `10.10.0.0/16` (`aggregate-only`), **ніколи** випадково не випускайте специфічніший `/24` із DC2 — збіг за найдовшим префіксом (`/24` > `/16`) притягне 100% трафіку до цієї підмережі в DC2 незалежно від `OMP preference`!'
        }
      ],
      architectureDetails: [
        {
          title: 'Проєктування сумаризації на регіональних концентраторах',
          detail:
            'Виділіть кожному регіону суміжну супермережу `/14` або `/16` (наприклад, Північна Америка `10.64.0.0/14`, EMEA `10.68.0.0/14`). Сумаризуйте префікси філій на регіональному концентраторі в бік глобальних сусідів, щоб європейська філія бачила **1 сумарний маршрут** для всіх 300 північноамериканських сайтів замість 1200 префіксів `/24`.'
        },
        {
          title: 'Захист підпрефіксів у хмарі/ЦОД',
          detail:
            'Перш ніж додавати `aggregate-only` на концентраторі ЦОД, що обслуговує одну підмережу, розділену між DC1 і DC2 (міграція серверів active/active), переконайтеся, що **жодні** обов’язкові винятки `/24` не розміщені виключно на сусідньому ЦОД — або застосуйте цільовий prefix-list винятків.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнення `aggregate-only` на **несуміжному** адресному просторі створює миттєві непомітні **втрати трафіку (blackholes)** щоразу, коли філія оголошує `/24`, що входить до діапазону сумаризації іншого концентратора.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спочатку протестуйте сумаризацію *без* `aggregate-only`, щоб переконатися, що сумарний маршрут чисто з’являється на vSmart і філіях; додавайте `aggregate-only` лише після підтвердження відсутності перекриття віддалених префіксів.'
        }
      ],
      cliTitles: [
        'Агрегація маршрутів OMP з aggregate-only на cEdge (Simulated evidence)',
        'Перевірка сумарного маршруту проти пригнічених деталізованих префіксів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes advertised vpn 10 | include 10.64.` показує **лише** `10.64.0.0/14` (`origin: aggregate`), тоді як усі окремі підмережі `/24` чисто пригнічені.',
      troubleshooting: [
        {
          symptom: 'Сумарний маршрут `10.64.0.0/14` з’являється на філіях, але кількість маршрутів OMP майже не зменшилася',
          causes: [
            'Інженер пропустив ключове слово `aggregate-only`, тому всі конкретні маршрути `/24` продовжують оголошуватися разом із сумарним.'
          ],
          resolution: [
            'Додайте `aggregate-only` до `advertise aggregate 10.64.0.0/14 aggregate-only` і повторно перевірте `show sdwan omp routes advertised`.'
          ]
        },
        {
          symptom: 'Пінги на невиділену IP-адресу `10.64.250.9` зациклюються між маршрутом за замовчуванням філії та концентратором ЦОД',
          causes: [
            'Відсутній якір відкидання/Null0 на маршрутизаторі, що агрегує, коли складові маршрути зникають.'
          ],
          resolution: [
            'Переконайтеся, що якірний статичний маршрут сумаризації `ip route vrf 10 10.64.0.0 255.252.0.0 Null0` (або перевірте нативну генерацію discard в OMP) чисто відкидає невиділені адреси призначення.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зменшення таблиці OMP за рахунок сумаризації й перевірка на втрати трафіку',
        objectives: [
          'Виміряти кількість оголошених маршрутів із `aggregate-only` і без нього',
          'Підтвердити запобігання петлям через Null0'
        ],
        steps: [
          'Оголосіть 8 суміжних підмереж `/24` (`10.64.0.0/24`–`10.64.7.0/24`) у VPN 10 і зафіксуйте кількість у `show sdwan omp routes`.',
          'Додайте `advertise aggregate 10.64.0.0/21` (без `aggregate-only`) і простежте 9 оголошених маршрутів.',
          'Додайте `aggregate-only` і переконайтеся, що таблиця стискається до 1 сумарного маршруту.'
        ]
      },
      interviewQA: [
        {
          q: 'Що станеться, якщо налаштувати `advertise aggregate 10.64.0.0/14` **без** ключового слова `aggregate-only`?',
          a: 'B1-B2: Буде оголошено сумарний маршрут **плюс** усі деталізовані підмережі, тож ви не заощадите жодної пам’яті таблиці маршрутизації. Деталі Senior: `aggregate-only` обов’язкове для пригнічення складових префіксів; без нього розмір таблиці фактично *зростає* на 1 маршрут.'
        },
        {
          q: 'Чому витік одного `/24` із DC2 може зламати схему Active/Standby, де DC1 оголошує `10.64.0.0/16` із вищим `OMP preference`?',
          a: 'B1-B2: Збіг за найдовшим префіксом (`/24` перемагає `/16`) завжди виконується *перед* `OMP preference`. Деталі Senior: Маршрутизатори розглядають `/24` і `/16` як два абсолютно різні напрямки, тому `OMP preference` їх узагалі не порівнює. Увесь трафік до цього `/24` миттєво притягується до DC2.'
        },
        {
          q: 'Як сумаризація на регіональних концентраторах зменшує радіус впливу під час коливань WAN на філіях?',
          a: 'B1-B2: Віддалені регіони бачать лише один стабільний сумарний маршрут замість того, щоб отримувати повідомлення про кожне падіння та підняття філії. Деталі Senior: Оскільки відкликання окремих `/24` філій припиняють поширюватися глобальною площиною OMP, сплески оновлень vSmart залишаються суворо локалізованими всередині ураженого регіону.'
        },
        {
          q: 'Чому суміжна IP-адресація є жорсткою передумовою для сумаризації `aggregate-only`?',
          a: 'B1-B2: Якщо підмережі розкидані між локаціями, сумарний маршрут випадково поглине трафік, призначений іншому сайту, і відкине його. Деталі Senior: Несуміжні схеми IP ламають сумаризацію та змушують або пропускати специфічні винятки (нівелюючи масштабування), або перенумеровувати мережу перед впровадженням.'
        }
      ]
    },
    {
      title: 'Agregacja tras OMP i `aggregate-only` w skalowaniu dużych globalnych tablic routingu',
      designBrief:
        'Zmniejsz globalne tablice OMP sieci SD-WAN dziesięciokrotnie przez sumaryzację sąsiadujących adresów i tłumienie tras szczegółowych za pomocą `aggregate-only`, eliminując ryzyko utraty ruchu na nieoptymalnych trasach do podzielonych podsieci.',
      overview:
        'Gdy przedsiębiorstwo rozrasta się powyżej setek oddziałów i chmurowych VPC, rozgłaszanie każdego `/24` i `/28` przez OMP obciąża CPU kontrolera vSmart, wywołuje fale aktualizacji DTLS i rozdyma tablice FIB routerów oddziałowych. **Agregacja tras OMP** (`aggregate <prefix> aggregate-only`) zwija sąsiadujące podsieci Service VPN w czytelne podsumowania (np. `10.10.0.0/16` zamiast 256 tras `/24`), jednocześnie tłumiąc rozgłaszanie prefiksów składowych w całej nakładce.',
      keyConcepts: [
        {
          term: '`aggregate` vs `aggregate-only`',
          detail:
            'Bez `aggregate-only` protokół OMP rozgłasza **zarówno** trasę sumaryczną (`10.10.0.0/16`), **jak i** wszystkie szczegółowe komponenty `/24` — nie dając **żadnej** redukcji tablicy! Dodanie **`aggregate-only`** tłumi prefiksy składowe i rozgłasza wyłącznie podsumowanie.'
        },
        {
          term: 'Origin Code i bezpętlowa trasa odrzucająca',
          detail:
            'OMP instaluje lokalną trasę odrzucającą `Null0` (lub równoważne zachowanie zrzucania) dla prefiksu sumarycznego na routerze agregującym, aby pakiety kierowane do nieprzydzielonych podsieci wewnątrz `10.10.0.0/16` były czysto odrzucane zamiast odbijać się z powrotem w stronę trasy domyślnej.'
        },
        {
          term: 'Ryzyko nadpisania przez najdłuższe dopasowanie (Longest-Match)',
          detail:
            'Jeśli oba DC rozgłaszają `10.10.0.0/16` (`aggregate-only`), **nigdy** nie dopuść do niezamierzonego wycieku bardziej szczegółowego `/24` z DC2 — dopasowanie najdłuższego prefiksu (`/24` > `/16`) przyciągnie 100% ruchu dla tej podsieci do DC2 niezależnie od `OMP preference`!'
        }
      ],
      architectureDetails: [
        {
          title: 'Projekt sumaryzacji na koncentratorach regionalnych',
          detail:
            'Przypisz każdemu regionowi sąsiadującą supersieć `/14` lub `/16` (np. Ameryka Północna `10.64.0.0/14`, EMEA `10.68.0.0/14`). Sumaryzuj prefiksy oddziałów na koncentratorze regionalnym w stronę globalnych sąsiadów, aby oddział w Europie widział **1 trasę sumaryczną** dla wszystkich 300 lokalizacji w Ameryce Północnej zamiast 1200 tras `/24`.'
        },
        {
          title: 'Ochrona podprefiksów w chmurze/DC',
          detail:
            'Przed dodaniem `aggregate-only` na koncentratorze DC obsługującym jedną podsieć podzieloną między DC1 i DC2 (migracja serwerów active/active) potwierdź, że **żadne** wymagane wyjątki `/24` nie znajdują się wyłącznie na sąsiednim DC — albo zastosuj precyzyjną listę wyjątków prefix-list.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włączenie `aggregate-only` dla **niesąsiadującej** przestrzeni adresowej natychmiast tworzy ciche **czarne dziury (blackholes)** za każdym razem, gdy oddział rozgłasza `/24` leżące wewnątrz zakresu podsumowania innego koncentratora.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przetestuj sumaryzację najpierw *bez* `aggregate-only`, aby zweryfikować, że podsumowanie pojawia się czysto na vSmart i w oddziałach; dodaj `aggregate-only` dopiero po potwierdzeniu braku nakładających się prefiksów zdalnych.'
        }
      ],
      cliTitles: [
        'Agregacja tras OMP z aggregate-only na cEdge (Simulated evidence)',
        'Weryfikacja trasy sumarycznej względem tłumionych tras szczegółowych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes advertised vpn 10 | include 10.64.` wyświetla **wyłącznie** `10.64.0.0/14` (`origin: aggregate`), przy czym wszystkie pojedyncze podsieci `/24` są czysto stłumione.',
      troubleshooting: [
        {
          symptom: 'Trasa sumaryczna `10.64.0.0/14` pojawia się w oddziałach, lecz liczba tras OMP prawie w ogóle nie zmalała',
          causes: [
            'Inżynier pominął słowo kluczowe `aggregate-only`, więc wszystkie szczegółowe trasy `/24` nadal są rozgłaszane obok podsumowania.'
          ],
          resolution: [
            'Dodaj `aggregate-only` do `advertise aggregate 10.64.0.0/14 aggregate-only` i sprawdź ponownie `show sdwan omp routes advertised`.'
          ]
        },
        {
          symptom: 'Pingi do nieprzydzielonego IP `10.64.250.9` zapętlają się między trasą domyślną oddziału a koncentratorem DC',
          causes: [
            'Brak kotwicy odrzucającej/Null0 na routerze agregującym, gdy znikają trasy składowe.'
          ],
          resolution: [
            'Potwierdź, że statyczna kotwica podsumowania `ip route vrf 10 10.64.0.0 255.252.0.0 Null0` (lub zweryfikuj natywne generowanie discard w OMP) czysto odrzuca nieprzydzielone adresy docelowe.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Redukcja tablicy przez sumaryzację OMP i test czarnej dziury',
        objectives: [
          'Zmierzyć liczbę rozgłaszanych tras z `aggregate-only` vs bez niego',
          'Potwierdzić zapobieganie pętlom przez Null0'
        ],
        steps: [
          'Rozgłoś 8 sąsiadujących podsieci `/24` (`10.64.0.0/24`–`10.64.7.0/24`) w VPN 10 i zanotuj wynik `show sdwan omp routes`.',
          'Dodaj `advertise aggregate 10.64.0.0/21` (bez `aggregate-only`) i zaobserwuj 9 rozgłaszanych tras.',
          'Dopisz `aggregate-only` i potwierdź, że tablica kurczy się do 1 trasy sumarycznej.'
        ]
      },
      interviewQA: [
        {
          q: 'Co się stanie, jeśli skonfigurujesz `advertise aggregate 10.64.0.0/14` **bez** słowa kluczowego `aggregate-only`?',
          a: 'B1-B2: Rozgłosi ono trasę sumaryczną **oraz** wszystkie szczegółowe podsieci, więc nie zaoszczędzisz w ogóle pamięci tablicy routingu. Szczegóły Senior: `aggregate-only` jest obowiązkowe do stłumienia prefiksów składowych; jego pominięcie w praktyce *zwiększa* rozmiar tablicy o 1 trasę.'
        },
        {
          q: 'Dlaczego wyciek pojedynczego `/24` z DC2 może zepsuć projekt Active/Standby, w którym DC1 rozgłasza `10.64.0.0/16` z wyższym `OMP preference`?',
          a: 'B1-B2: Dopasowanie najdłuższego prefiksu (`/24` wygrywa z `/16`) zawsze działa *przed* `OMP preference`. Szczegóły Senior: Routery traktują `/24` i `/16` jako dwa zupełnie różne cele, więc `OMP preference` nigdy ich nie porównuje. Cały ruch do tego `/24` natychmiast kieruje się do DC2.'
        },
        {
          q: 'W jaki sposób sumaryzacja na koncentratorach regionalnych ogranicza promień awarii podczas fluktuacji WAN w oddziałach?',
          a: 'B1-B2: Zdalne regiony widzą tylko jedną stabilną trasę sumaryczną zamiast otrzymywać informacje o każdym wyłączeniu i włączeniu oddziału. Szczegóły Senior: Ponieważ wycofania pojedynczych `/24` oddziałów przestają rozchodzić się po globalnej płaszczyźnie OMP, skoki aktualizacji vSmart pozostają ściśle zamknięte wewnątrz objętego zdarzeniem regionu.'
        },
        {
          q: 'Dlaczego ciągła adresacja IP jest twardym warunkiem wstępnym dla sumaryzacji `aggregate-only`?',
          a: 'B1-B2: Jeśli podsieci są rozproszone między lokalizacjami, trasa sumaryczna przypadkowo wchłonie ruch przeznaczony dla innej lokalizacji i go odrzuci. Szczegóły Senior: Nieciągłe schematy IP uniemożliwiają sumaryzację i wymuszają albo rozgłaszanie szczegółowych wyjątków (co niweczy skalowalność), albo przenumerowanie przed wdrożeniem.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-omp-filtering-scaling
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-filtering-scaling',
    {
      title: 'Масштабування OMP понад 1000 майданчиків — сумаризація маршрутів, регіональні контролери й бюджети префіксів',
      designBrief:
        'Спроєктуйте глобальні площини керування Catalyst SD-WAN для масштабів понад 1000–5000 майданчиків за допомогою бюджетів префіксів, регіонів і прив’язки vSmart, вхідної та вихідної фільтрації OMP й обмеження BFD у топології Hub-and-Spoke.',
      overview:
        'Плоский повний меш SD-WAN без зусиль працює на 50 сайтах — але зазнає краху під **`O(N²)` сеансами BFD і вибухом маршрутів OMP** після **1000+ сайтів**, якщо його не налаштувати. Глобальне масштабування спирається на чотири архітектурні стовпи: (1) **топологія Hub-and-spoke / Multi-region** для обмеження кількості BFD-тунелів на філію, (2) **бюджети префіксів** + сумаризація `aggregate-only`, (3) **фільтрація політикою керування** (ніколи не надсилайте маршрути філія-філія на сайти, що спілкуються лише з ЦОД) і (4) **регіональні пари vSmart** із чіткою прив’язкою (affinity) до vSmart.',
      keyConcepts: [
        {
          term: 'Чому повний меш гине після ~500 сайтів',
          detail:
            'У плоскому повному меші з 1000 філій із подвійним WAN **кожна окрема філія** намагається підняти `~2000` тунелів BFD/IPsec — миттєво вичерпуючи апаратні ліміти QFP/BFD малих маршрутизаторів філій (часто 250–1000 тунелів!). Перехід до **регіонального hub-and-spoke** скорочує сеанси BFD філії з `2000` до **`4–8`**.'
        },
        {
          term: 'Математика бюджету префіксів',
          detail:
            'Розрахуйте `Total OMP Routes = (Sites × Prefixes/Site) × Active Paths`. Для 2000 сайтів × 5 `/24` × 2 транспорти = **20 000 маршрутів OMP на кожен vSmart/філію**! Впровадження **сумаризації + фільтрації маршрутів spoke** скорочує таблиці філій до `<50` маршрутів.'
        },
        {
          term: 'Масштабування регіональних vSmart і прив’язка (Affinity)',
          detail:
            'Розгортайте **регіональні пари vSmart** (AMER, EMEA, APAC) у повному меші між собою та закріплюйте регіональні маршрутизатори Edge через **прив’язку до контролера (`control-connection` / `group`)**. Кожен vSmart зберігає глобальну таблицю, утримуючи малий RTT і швидку збіжність DTLS у межах регіону.'
        }
      ],
      architectureDetails: [
        {
          title: 'Централізована політика керування як інструмент масштабування',
          detail:
            'Використовуйте **вихідну політику керування** на vSmart (`apply-policy site-list SPOKE-SITES`), щоб надсилати віддаленим філіям (spokes) **лише** `сумарні маршрути DC/Hub` (або типовий `0.0.0.0/0`) — різко знижуючи навантаження DRAM і CPU філії щоразу, коли інший spoke коливається.'
        },
        {
          title: 'Фільтрація TLOC з нульовими витратами (`tloc-list` Reject)',
          detail:
            'У схемах hub-and-spoke **фільтруйте також TLOC, а не лише vRoutes** у бік spokes! Відкидання TLOC інших spokes на vSmart не дає філії A навіть *намагатися* будувати BFD/IPsec до філії B, усуваючи марне створення тунелів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не масштабуйте окрему ВМ vSmart за межі задокументованих Cisco лімітів сеансів/маршрутів без перевірки ресурсів vCPU/RAM (зазвичай 8 vCPU / 16–32 GB RAM для великих корпоративних мереж). Перевантажені vSmart гальмують розгортання політик і затримують збіжність.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Розгортайте регіональну прив’язку vSmart і фільтрацію TLOC для spokes **по одному регіону за раз**, перевіряючи `show omp peers` і `show sdwan bfd summary` на пілотних концентраторах перед масштабуванням.'
        }
      ],
      cliTitles: [
        'Вихідна політика фільтрації для Spoke — лише маршрути й TLOC концентраторів (Simulated evidence)',
        'Команди аудиту стану масштабування на концентраторі та vSmart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): після застосування `SPOKE-HUB-ONLY-OUT` маршрутизатори spoke звітують у `show sdwan bfd summary` **лише** TLOC концентраторів (наприклад, 4–8 активних сеансів замість 2000) і суттєво меншу кількість маршрутів у `show sdwan omp summary`.',
      troubleshooting: [
        {
          symptom: 'Філії spoke продовжують будувати тунелі BFD одна до одної, хоча політика vRoute hub-and-spoke активна',
          causes: [
            'Політика відфільтрувала лише **vRoutes** і забула відфільтрувати **TLOC routes** (`match tloc`), залишивши філіям знання про весь меш TLOC.'
          ],
          resolution: [
            'Додайте секцію `match tloc`, що дозволяє лише TLOC зі списку `HUB-SITES` (і `default-action reject`) у вихідній політиці до `SPOKE-SITES`.'
          ]
        },
        {
          symptom: 'Завантаження CPU на vSmart стрибає до 100% під час вікон обслуговування філій у мережі з 1500 сайтів',
          causes: [
            'Нефільтровані оновлення повного мешу множать кожне окреме коливання на × 1500 філій.'
          ],
          resolution: [
            'Впровадьте сумаризацію на концентраторах (`aggregate-only`), фільтрацію TLOC/маршрутів для spokes і рівномірно розподіліть Edge між кількома регіональними парами vSmart.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Бюджет префіксів та аудит масштабування Hub-and-Spoke',
        objectives: [
          'Обчислити зростання кількості маршрутів OMP і сеансів BFD для 2000 сайтів',
          'Спроєктувати вихідну політику фільтрації spoke із відкиданням TLOC не-концентраторів'
        ],
        steps: [
          'Порахуйте кількість сеансів BFD на філію при 2000 сайтах із подвійним WAN у повному меші проти hub-and-spoke (2 концентратори з подвійним WAN).',
          'Напишіть централізовану політику керування vSmart, яка приймає лише маршрути й TLOC `HUB-SITES` у бік `SPOKE-SITES`.',
          'Перевірте, як регіональна прив’язка vSmart ізолює вікна обслуговування.'
        ]
      },
      interviewQA: [
        {
          q: 'Що ламається першим при масштабуванні плоского повного мешу SD-WAN понад 1000 сайтів із подвійним WAN?',
          a: 'B1-B2: Ліміти тунелів BFD/IPsec на маршрутизаторах філій ламаються набагато раніше, ніж вичерпується пропускна здатність. Деталі Senior: Повний меш змушує кожну малу філію будувати `O(N)` тунелів (~2000 сеансів на філію при 1000 сайтах). Перехід до hub-and-spoke із фільтрацією TLOC миттєво зменшує кількість тунелів на філію до `4–8`.'
        },
        {
          q: 'Чому політика керування hub-and-spoke має фільтрувати **TLOC** так само, як і **vRoutes**?',
          a: 'B1-B2: Фільтрація лише vRoutes зупиняє маршрутизацію трафіку, але філії все одно витрачають CPU на спроби побудувати тунелі IPsec/BFD до кожної іншої філії. Деталі Senior: Маршрутизатори автоматично намагаються встановити IPsec/BFD до кожного сумісного TLOC, який отримують. Відкидання TLOC філій у вихідній політиці vSmart усуває зайві тунелі мешу в самому джерелі.'
        },
        {
          q: 'Яка формула дає швидку оцінку найгіршого бюджету маршрутів OMP для глобального проєкту SD-WAN?',
          a: 'B1-B2: `(Кількість сайтів × середня кількість префіксів на сайт) × активні шляхи`. Деталі Senior: Також враховуйте `send-backup-paths` (+20–50%) і перевіряйте **наймолодшу** апаратну модель Edge у парку — ніколи не орієнтуйтеся лише на концентратор ЦОД.'
        },
        {
          q: 'Як регіональні контролери vSmart підвищують надійність у глобальному розгортанні на 3000 сайтів?',
          a: 'B1-B2: Вони тримають філії підключеними до найближчих контролерів і обмежують радіус впливу при виході з ладу однієї пари контролерів. Деталі Senior: Регіональні vSmart (AMER/EMEA/APAC) об’єднуються між собою у повний меш для обміну глобальним станом, прив’язуючи локальні філії через controller affinity — що знижує DTLS RTT і прискорює збіжність.'
        }
      ]
    },
    {
      title: 'Skalowanie OMP powyżej 1000 lokalizacji — sumaryzacja tras, kontrolery regionalne i budżety prefiksów',
      designBrief:
        'Zaprojektuj globalne płaszczyzny sterowania Catalyst SD-WAN dla skali powyżej 1000–5000 lokalizacji za pomocą budżetów prefiksów, regionów i powiązań vSmart, wejściowej i wyjściowej filtracji OMP oraz ograniczania BFD w topologii Hub-and-Spoke.',
      overview:
        'Płaski pełny mesh SD-WAN działa bez wysiłku przy 50 lokalizacjach — lecz załamuje się pod ciężarem **`O(N²)` sesji BFD i eksplozji tras OMP** powyżej **1000+ lokalizacji**, jeśli pozostanie niedostrojony. Skalowanie globalne wymaga czterech filarów architektonicznych: (1) **topologii Hub-and-spoke / Multi-region** ograniczającej liczbę tuneli BFD na oddział, (2) **budżetów prefiksów** + sumaryzacji `aggregate-only`, (3) **filtrowania polityką sterowania** (nigdy nie wysyłaj tras oddział-oddział do lokalizacji komunikujących się wyłącznie z DC) oraz (4) **regionalnych par vSmart** ze ścisłym powiązaniem (affinity) z vSmart.',
      keyConcepts: [
        {
          term: 'Dlaczego pełny mesh załamuje się powyżej ~500 lokalizacji',
          detail:
            'W płaskim pełnym meshu 1000 oddziałów dual-WAN **każdy pojedynczy oddział** próbuje zestawić `~2000` tuneli BFD/IPsec — natychmiast wyczerpując sprzętowe limity QFP/BFD małych routerów oddziałowych (często 250–1000 tuneli!). Przejście na **regionalny hub-and-spoke** redukuje liczbę sesji BFD oddziału z `2000` do **`4–8`**.'
        },
        {
          term: 'Matematyka budżetu prefiksów',
          detail:
            'Oblicz `Total OMP Routes = (Sites × Prefixes/Site) × Active Paths`. Przy 2000 lokalizacji × 5 `/24` × 2 transporty daje to **20 000 tras OMP na każdy vSmart/oddział**! Wymuszenie **sumaryzacji + filtrowania tras spoke** ścina tablice oddziałów do `<50` tras.'
        },
        {
          term: 'Skalowanie regionalnych vSmart i powiązanie (Affinity)',
          detail:
            'Wdrażaj **regionalne pary vSmart** (AMER, EMEA, APAC) w pełnym meshu między sobą oraz przypinaj regionalne routery Edge za pomocą **powiązania z kontrolerem (`control-connection` / `group`)**. Każdy vSmart utrzymuje globalną tablicę, zachowując niski RTT i szybką zbieżność DTLS w obrębie regionu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Scentralizowana polityka sterowania jako narzędzie skalowania',
          detail:
            'Stosuj na vSmart **wychodzącą politykę sterowania** (`apply-policy site-list SPOKE-SITES`), aby wysyłać do zdalnych oddziałów (spokes) **wyłącznie** `podsumowania DC/Hub` (lub trasę domyślną `0.0.0.0/0`) — drastycznie zmniejszając obciążenie DRAM i CPU oddziału za każdym razem, gdy inny spoke ulega wahaniom.'
        },
        {
          title: 'Bezkosztowe filtrowanie TLOC (`tloc-list` Reject)',
          detail:
            'W projektach hub-and-spoke **filtruj również TLOC, a nie tylko vRoutes** w kierunku spokes! Odrzucanie TLOC innych oddziałów na vSmart sprawia, że oddział A nawet nie *próbuje* negocjować BFD/IPsec z oddziałem B, eliminując zbędne budowanie tuneli.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie skaluj pojedynczej maszyny wirtualnej vSmart powyżej udokumentowanych przez Cisco limitów sesji/tras bez weryfikacji przydziału vCPU/RAM (zwykle 8 vCPU / 16–32 GB RAM dla dużych wdrożeń korporacyjnych). Przeciążone vSmart blokują wypychanie polityk i opóźniają zbieżność.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdrażaj regionalne powiązanie vSmart i filtrowanie TLOC dla spokes **po jednym regionie naraz**, sprawdzając `show omp peers` i `show sdwan bfd summary` na koncentratorach pilotażowych przed dalszym rozszerzeniem.'
        }
      ],
      cliTitles: [
        'Polityka filtrowania wychodzącego dla Spoke — tylko trasy i TLOC koncentratorów (Simulated evidence)',
        'Polecenia audytu kondycji skalowania na koncentratorze i vSmart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): po zastosowaniu `SPOKE-HUB-ONLY-OUT` routery spoke raportują w `show sdwan bfd summary` **wyłącznie** TLOC koncentratorów (np. 4–8 aktywnych sesji zamiast 2000) oraz znacznie mniejszą liczbę tras w `show sdwan omp summary`.',
      troubleshooting: [
        {
          symptom: 'Oddziały spoke nadal budują tunele BFD między sobą, mimo że polityka vRoute hub-and-spoke jest aktywna',
          causes: [
            'Polityka odfiltrowała wyłącznie **vRoutes** i zapomniała odfiltrować **TLOC routes** (`match tloc`), pozostawiając oddziałom wiedzę o pełnym meshu TLOC.'
          ],
          resolution: [
            'Dodaj sekwencję `match tloc` zezwalającą wyłącznie na TLOC z `HUB-SITES` (oraz `default-action reject`) w wychodzącej polityce do `SPOKE-SITES`.'
          ]
        },
        {
          symptom: 'Obciążenie CPU vSmart skacze do 100% podczas okien serwisowych oddziałów w sieci 1500 lokalizacji',
          causes: [
            'Niefiltrowane aktualizacje pełnego meshu mnożą każdą pojedynczą fluktuację × 1500 oddziałów.'
          ],
          resolution: [
            'Wdróż sumaryzację na koncentratorach (`aggregate-only`), filtrowanie TLOC/tras dla spokes i rozłóż równomiernie routery Edge na kilka regionalnych par vSmart.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet prefiksów i audyt skalowalności Hub-and-Spoke',
        objectives: [
          'Obliczyć wzrost liczby tras OMP i sesji BFD dla 2000 lokalizacji',
          'Zaprojektować wychodzącą politykę filtrowania spoke odrzucającą TLOC inne niż koncentratory'
        ],
        steps: [
          'Oblicz liczbę sesji BFD na oddział przy 2000 lokalizacji dual-WAN w pełnym meshu vs hub-and-spoke (2 koncentratory dual-WAN).',
          'Napisz scentralizowaną politykę sterowania vSmart akceptującą wyłącznie trasy i TLOC `HUB-SITES` w kierunku `SPOKE-SITES`.',
          'Zweryfikuj, jak regionalne powiązanie vSmart izoluje okna serwisowe.'
        ]
      },
      interviewQA: [
        {
          q: 'Co zawodzi jako pierwsze przy skalowaniu płaskiego pełnego meshu SD-WAN powyżej 1000 lokalizacji dual-WAN?',
          a: 'B1-B2: Limity tuneli BFD/IPsec na routerach oddziałowych kończą się na długo przed wyczerpaniem pasma. Szczegóły Senior: Pełny mesh zmusza każdy mały oddział do zestawienia `O(N)` tuneli (~2000 sesji na oddział przy 1000 lokalizacjach). Przejście na hub-and-spoke z filtrowaniem TLOC natychmiast redukuje liczbę tuneli każdego oddziału do `4–8`.'
        },
        {
          q: 'Dlaczego polityka sterowania hub-and-spoke musi filtrować **TLOC** tak samo jak **vRoutes**?',
          a: 'B1-B2: Filtrowanie samych vRoutes zatrzymuje routing ruchu, ale oddziały nadal marnują CPU na próby budowy tuneli IPsec/BFD do każdego innego oddziału. Szczegóły Senior: Routery automatycznie próbują zestawić IPsec/BFD do każdego kompatybilnego TLOC, który otrzymają. Odrzucanie TLOC oddziałów w wychodzącej polityce vSmart eliminuje zbędne tunele meshu u samego źródła.'
        },
        {
          q: 'Jaki wzór pozwala szybko oszacować najgorszy przypadek budżetu tras OMP dla globalnego projektu SD-WAN?',
          a: 'B1-B2: `(Liczba lokalizacji × średnia liczba prefiksów na lokalizację) × aktywne ścieżki`. Szczegóły Senior: Uwzględnij także `send-backup-paths` (+20–50%) i zawsze sprawdzaj **najmniejszy** model sprzętowy Edge we flocie — nigdy wyłącznie koncentrator DC.'
        },
        {
          q: 'W jaki sposób regionalne kontrolery vSmart zwiększają niezawodność w globalnym wdrożeniu 3000 lokalizacji?',
          a: 'B1-B2: Utrzymują komunikację oddziałów z pobliskimi kontrolerami i ograniczają promień awarii, jeśli jedna para kontrolerów przestanie działać. Szczegóły Senior: Regionalne vSmart (AMER/EMEA/APAC) łączą się w pełny mesh między sobą dla wymiany globalnego stanu, przypinając lokalne oddziały przez controller affinity — co skraca DTLS RTT i przyspiesza zbieżność.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-omp-graceful-restart-dr
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-graceful-restart-dr',
    {
      title: 'OMP Graceful Restart і стійкість до відмови контролера — пересилання в площині даних',
      designBrief:
        'Точно перевірте, які функції зберігаються, а які припиняються за повної відмови vManage/vSmart/vBond (режим «headless»), щоб забезпечити стійку роботу підприємства.',
      overview:
        'Одне з головних запитань керівництва під час впровадження SD-WAN звучить так: *«Якщо всі наші контролери vSmart і vManage відмовлять одночасно, чи зупиниться наша глобальна WAN?»* Відповідь — **ні**, завдяки **суворому розділенню площин керування та даних** і механізму **OMP Graceful Restart** (за замовчуванням **`12 годин`**). Маршрутизатори Edge переходять у **режим «headless»**: чинні тунелі IPsec, BFD, AAR, QoS і кешовані vRoutes продовжують пересилати трафік у звичному режимі — доки не сплине таймер `graceful-restart-timer` або Edge не перезавантажиться без доступу до контролерів.',
      keyConcepts: [
        {
          term: 'Що ПРОДОВЖУЄ працювати в режимі «headless»',
          detail:
            'Активні тунелі IPsec/GRE, **перевірка живості та перемикання BFD у площині даних**, **маршрутизація за SLA у AAR**, **QoS/ZBFW**, **локальний NAT DIA** і **кешовані маршрути OMP vRoutes/TLOC** (позначені **`St` = stale**) продовжують нормально працювати до закінчення `graceful-restart-timer` (типово `43200s` = 12 годин).'
        },
        {
          term: 'Що ПРИПИНЯЄ працювати в режимі «headless»',
          detail:
            '**Жодні нові сайти/TLOC** не можуть приєднатися, **жодні нові ротації ключів IPsec** не відбуваються після завершення дії поточного ключа (типово 24 год), **жодні централізовані політики** не можуть бути розгорнуті, а **телеметрія та GUI vManage** зникають. *Примітка:* наявні локальні ключі IPsec безпечно продовжують пересилання до повернення контролерів або закінчення терміну дії ключів.'
        },
        {
          term: 'Відновлення після збою (`eor-timer`)',
          detail:
            'Коли vSmart повертається в онлайн, маршрутизатори Edge надсилають повні таблиці OMP і чекають на **End-of-RIB (`eor-timer`, типово 300 с)**. Лише після отримання свіжих маршрутів (або спливання `eor-timer`) Edge очищає справді застарілі маршрути `stale` — це запобігає просіданню трафіку посеред відновлення.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка застарілих маршрутів при перезавантаженні',
          detail:
            'Graceful Restart переживає **втрату контролерів**, але **не холодний перезапуск маршрутизатора Edge**, поки контролери недоступні. Перезавантажений Edge запускається з порожньою таблицею OMP в оперативній пам’яті й залишається ізольованим, доки DTLS/OMP не підключиться хоча б до одного vSmart.'
        },
        {
          title: 'Правило узгодження таймерів (GR проти IPsec Rekey)',
          detail:
            'У критично важливих архітектурах DR (енергетика/банківський сектор) перевіряйте співвідношення `graceful-restart-timer` (типово 12 год) і `ipsec rekey` (типово 24 год). Утримання таймера GR нижчим за 24 год гарантує, що Edge не триматиме застарілі маршрути довше за час життя неротованих ключів IPsec.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не знижуйте `graceful-restart-timer` до значень на кшталт BGP (`120s`) у промисловому SD-WAN — будь-яке 3-хвилинне обслуговування хмарного контролера чи розрив пірингу провайдера може очистити всю глобальну таблицю маршрутизації підприємства!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Проведіть заплановані **навчання DR / тест режиму «headless»** у лабораторії або ізольованому тестовому VRF, переконавшись, що прапорці `St` з’являються коректно та плавно зникають після відновлення vSmart.'
        }
      ],
      cliTitles: [
        'Перевірка стану Graceful Restart і застарілих маршрутів (Simulated evidence)',
        'Перевірка таймерів GR та End-of-RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): під час імітованої втрати всіх vSmart команда `show sdwan omp routes vpn 10` позначає чинні маршрути як **`St`** (stale), тоді як `ping` і трафік застосунків продовжують проходити активними тунелями IPsec/BFD без жодних втрат.',
      troubleshooting: [
        {
          symptom: 'Майданчик миттєво втрачає всі маршрути SD-WAN через 60 секунд після збою vSmart замість утримання протягом 12 годин',
          causes: [
            'Команда `no graceful-restart` була випадково передана через власний CLI-шаблон.'
          ],
          resolution: [
            'Відновіть `graceful-restart` із параметром `graceful-restart-timer 43200` у секції `sdwan omp` на всіх маршрутизаторах Edge і контролерах vSmart.'
          ]
        },
        {
          symptom: 'Трафік короткочасно переривається одразу в момент повернення vSmart онлайн після годинного збою',
          causes: [
            'Занадто короткий `eor-timer` очищає застарілі маршрути раніше, ніж vSmart завершує повторну синхронізацію всіх префіксів сусідів.'
          ],
          resolution: [
            'Відновіть типовий `eor-timer 300` (5 хвилин), щоб повна синхронізація End-of-RIB завершилася до очищення застарілих записів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка виживання в режимі «headless»',
        objectives: [
          'Довести, що пересилання в площині даних переживає повне відключення vSmart',
          'Простежити життєвий цикл прапорця `St` під час збою та відновлення'
        ],
        steps: [
          'Запустіть безперервний ping із Service VPN 10 філії Branch 1 на Service VPN 10 у DC1.',
          'Ізолюйте всі контролери vSmart від Branch 1 і переконайтеся, що `show sdwan omp routes` переходить у `St`, тоді як ping триває на 100%.',
          'Відновіть зв’язок із vSmart і простежте, як прапорець `St` плавно зникає після обміну End-of-RIB.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо vManage, vBond і всі vSmart стануть недоступними одночасно, чи зупиниться робочий трафік користувачів?',
          a: 'B1-B2: Ні — наявні сайти продовжують нормально пересилати трафік у режимі «headless». Деталі Senior: Завдяки суворому розділенню площин керування й даних та OMP Graceful Restart (`43200s` = 12 год за замовчуванням) кешовані vRoutes зберігаються з позначкою `St` (stale), а активні IPsec/BFD/AAR/QoS працюють безперебійно. Призупиняються лише *нові* зміни керування, підключення нових пристроїв і розгортання політик.'
        },
        {
          q: 'Яка єдина подія **гарантовано** відключить філію під час повної відмови контролерів?',
          a: 'B1-B2: Перезавантаження маршрутизатора філії, поки контролери недоступні. Деталі Senior: Стан OMP зберігається в енергозалежній RAM; холодний перезапуск очищає всі вивчені vRoutes і ключі TLOC, через що Edge не зможе відновити тунелі, доки не стане доступним хоча б один vSmart.'
        },
        {
          q: 'Яке призначення таймера OMP `eor-timer` (типово 300 секунд)?',
          a: 'B1-B2: Він дає відновленому vSmart час завершити надсилання всіх маршрутів, перш ніж Edge видалить старі записи `stale`. Деталі Senior: Синхронізація End-of-RIB запобігає короткочасним втратам трафіку під час повторної збіжності після збою, утримуючи маршрути `St` інстальованими до повного надходження свіжих оновлень або спливання таймера 300 с.'
        },
        {
          q: 'Чому Cisco встановила `graceful-restart-timer` рівним 12 годинам за замовчуванням замість 2 хвилин, як у класичному BGP?',
          a: 'B1-B2: Щоб захистити філії під час тривалих збоїв контролерів або аварій у ЦОД без втрати живого трафіку. Деталі Senior: Маршрутизатори Edge не мають резервного шляху OMP peer-to-peer; 12-годинний кеш `stale` безпечно перекриває вікна обслуговування, інциденти хмарних регіонів і процедури відновлення контролерів.'
        }
      ]
    },
    {
      title: 'OMP Graceful Restart i odporność na awarię kontrolera — przekazywanie w płaszczyźnie danych',
      designBrief:
        'Sprawdź dokładnie, które funkcje pozostają dostępne, a które ustają przy całkowitej awarii vManage/vSmart/vBond (tryb „headless”), aby zapewnić odporność działania przedsiębiorstwa.',
      overview:
        'Jedna z głównych obaw zarządów przy wdrażaniu SD-WAN brzmi: *„Jeśli wszystkie nasze kontrolery vSmart i vManage padną jednocześnie, czy nasza globalna sieć WAN przestanie działać?”* Odpowiedź brzmi **nie** — dzięki **ścisłemu rozdziałowi płaszczyzn sterowania i danych** oraz **OMP Graceful Restart** (domyślnie **`12 godzin`**). Routery Edge przechodzą w **tryb „headless”**: istniejące tunele IPsec, BFD, AAR, QoS oraz buforowane trasy vRoutes nadal normalnie przekazują ruch — dopóki nie wygaśnie timer `graceful-restart-timer` lub router Edge nie zostanie zrestartowany bez dostępu do kontrolerów.',
      keyConcepts: [
        {
          term: 'Co NADAL działa w trybie „headless”',
          detail:
            'Aktywne tunele IPsec/GRE, **utrzymanie żywotności i przełączanie BFD w płaszczyźnie danych**, **sterowanie SLA w AAR**, **QoS/ZBFW**, **lokalny NAT DIA** oraz **buforowane trasy OMP vRoutes/TLOC** (oznaczone jako **`St` = stale**) działają normalnie przez okres `graceful-restart-timer` (domyślnie `43200s` = 12 godzin).'
        },
        {
          term: 'Co PRZESTAJE działać w trybie „headless”',
          detail:
            '**Żadne nowe lokalizacje/TLOC** nie mogą dołączyć, **żadne nowe odnowienia kluczy IPsec** nie zachodzą po wygaśnięciu bieżącego klucza (domyślnie 24 godz.), **żadne scentralizowane polityki** nie mogą zostać wdrożone, a **telemetria i GUI vManage** znikają. *Uwaga:* istniejące lokalne klucze IPsec bezpiecznie przekazują ruch do czasu powrotu kontrolerów lub wygaśnięcia klucza.'
        },
        {
          term: 'Odzyskiwanie po awarii (`eor-timer`)',
          detail:
            'Gdy vSmart wraca do trybu online, routery Edge wysyłają pełne tablice OMP i czekają na **End-of-RIB (`eor-timer`, domyślnie 300 s)**. Dopiero po otrzymaniu świeżych tras (lub wygaśnięciu `eor-timer`) Edge usuwa faktycznie nieaktualne trasy `stale` — co zapobiega przerwom ruchu w trakcie odtwarzania.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie tras nieaktualnych po restarcie',
          detail:
            'Graceful Restart przetrwa **utratę kontrolerów**, ale **nie przetrwa zimnego restartu routera Edge**, gdy kontrolery są nieosiągalne. Zrestartowany Edge uruchamia się z pustą tablicą OMP w pamięci RAM i pozostaje odizolowany, dopóki DTLS/OMP nie połączy się z co najmniej jednym vSmart.'
        },
        {
          title: 'Reguła dopasowania timerów (GR vs IPsec Rekey)',
          detail:
            'W architekturach DR o najwyższej krytyczności (energetyka/bankowość) porównuj `graceful-restart-timer` (domyślnie 12 godz.) z `ipsec rekey` (domyślnie 24 godz.). Utrzymanie timera GR poniżej 24 godz. zapobiega przetrzymywaniu nieaktualnych tras dłużej niż wynosi czas życia nieodnawianych kluczy IPsec.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie obniżaj `graceful-restart-timer` do wartości znanych z BGP (jak `120s`) w produkcyjnym SD-WAN — jakakolwiek 3-minutowa konserwacja kontrolera chmurowego lub przerwa peeringu ISP wyczyściłaby całą globalną tablicę routingu przedsiębiorstwa!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przeprowadź zaplanowane **ćwiczenia DR / test trybu „headless”** w laboratorium lub odizolowanym testowym VRF, weryfikując, czy flagi `St` pojawiają się czysto i płynnie znikają po przywróceniu vSmart.'
        }
      ],
      cliTitles: [
        'Sprawdzenie stanu Graceful Restart i tras nieaktualnych (Simulated evidence)',
        'Inspekcja timerów GR oraz End-of-RIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): podczas symulowanej utraty wszystkich vSmart polecenie `show sdwan omp routes vpn 10` oznacza istniejące trasy jako **`St`** (stale), podczas gdy `ping` i ruch aplikacji nadal przechodzą przez aktywne tunele IPsec/BFD bez żadnych strat.',
      troubleshooting: [
        {
          symptom: 'Lokalizacja natychmiast traci wszystkie trasy SD-WAN po 60 sekundach od awarii vSmart zamiast utrzymywać je przez 12 godzin',
          causes: [
            'Polecenie `no graceful-restart` zostało przypadkowo wypchnięte przez niestandardowy szablon CLI.'
          ],
          resolution: [
            'Przywróć `graceful-restart` z parametrem `graceful-restart-timer 43200` w sekcji `sdwan omp` na wszystkich routerach Edge i kontrolerach vSmart.'
          ]
        },
        {
          symptom: 'Ruch zacina się na chwilę tuż po powrocie vSmart do sieci po godzinnej awarii',
          causes: [
            'Zbyt krótki `eor-timer` usuwa trasy nieaktualne, zanim vSmart zdąży ponownie zsynchronizować wszystkie prefiksy sąsiadów.'
          ],
          resolution: [
            'Przywróć domyślny `eor-timer 300` (5 minut), aby pełna synchronizacja End-of-RIB zakończyła się przed czyszczeniem wpisów stale.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja przetrwania w trybie „headless”',
        objectives: [
          'Udowodnić, że przekazywanie w płaszczyźnie danych przetrwa całkowite odłączenie vSmart',
          'Zaobserwować cykl życia flagi `St` podczas awarii i odzyskiwania'
        ],
        steps: [
          'Uruchom ciągły ping z Service VPN 10 w Branch 1 do Service VPN 10 w DC1.',
          'Odizoluj wszystkie kontrolery vSmart od Branch 1 i zweryfikuj, że `show sdwan omp routes` przechodzi w stan `St`, podczas gdy ping działa w 100%.',
          'Przywróć łączność z vSmart i zaobserwuj płynne zniknięcie flagi `St` po wymianie End-of-RIB.'
        ]
      },
      interviewQA: [
        {
          q: 'Jeśli vManage, vBond i wszystkie vSmart staną się jednocześnie niedostępne, czy ruch produkcyjny użytkowników ustanie?',
          a: 'B1-B2: Nie — działające lokalizacje nadal normalnie przekazują ruch w trybie „headless”. Szczegóły Senior: Dzięki ścisłemu rozdziałowi płaszczyzn sterowania i danych oraz OMP Graceful Restart (`43200s` = domyślnie 12 godz.) buforowane trasy vRoutes pozostają oznaczone jako `St` (stale), a aktywne IPsec/BFD/AAR/QoS pracują nieprzerwanie. Wstrzymane zostają tylko *nowe* zmiany sterowania, onboarding i wypychanie polityk.'
        },
        {
          q: 'Jakie jedno zdarzenie **odłączy** oddział od sieci podczas całkowitej awarii kontrolerów?',
          a: 'B1-B2: Restart routera oddziału w momencie, gdy kontrolery są nieosiągalne. Szczegóły Senior: Stan OMP znajduje się w ulotnej pamięci RAM; zimny restart czyści wszystkie wyuczone vRoutes oraz klucze TLOC, uniemożliwiając routerowi Edge odtworzenie tuneli do czasu osiągnięcia przynajmniej jednego vSmart.'
        },
        {
          q: 'Jaki jest cel timera OMP `eor-timer` (domyślnie 300 sekund)?',
          a: 'B1-B2: Daje odzyskanemu kontrolerowi vSmart czas na dokończenie wysyłania wszystkich tras, zanim router Edge usunie stare wpisy `stale`. Szczegóły Senior: Synchronizacja End-of-RIB zapobiega przejściowym czarnym dziurom podczas ponownej zbieżności po awarii, utrzymując trasy `St` zainstalowane aż do pełnego napływu świeżych aktualizacji lub wygaśnięcia timera 300 s.'
        },
        {
          q: 'Dlaczego Cisco ustawiło `graceful-restart-timer` domyślnie na 12 godzin zamiast 2 minut jak w klasycznym BGP?',
          a: 'B1-B2: Aby chronić oddziały podczas długich awarii kontrolerów lub katastrof w DC bez przerywania bieżącego ruchu. Szczegóły Senior: Routery Edge nie mają zapasowej ścieżki OMP peer-to-peer; 12-godzinna pamięć podręczna `stale` bezpiecznie pokrywa okna serwisowe, awarie regionów chmurowych oraz odtwarzanie kontrolerów.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-omp-tloc-down-blackhole
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-tloc-down-blackhole',
    {
      title: 'Діагностика втрат трафіку через недоступний TLOC, невизначений наступний вузол і застарілі маршрути OMP',
      designBrief:
        'Застосуйте послідовну п’ятиетапну процедуру локалізації несправностей для діагностики невизначених OMP vRoutes, непомітних втрат трафіку через TLOC, асиметричних розбіжностей `restrict` та завислих застарілих префіксів.',
      overview:
        'Коли команда супроводу застосунків повідомляє: *«Філія A не може досягти підмережі X у філії B»*, старші архітектори ніколи не вгадують. Вони проходять **детермінований ланцюжок залежностей пересилання SD-WAN**: **(1) Service VRF RIB → (2) OMP vRoute (`C,I,R`) → (3) Таблиця TLOC (`C,R`) → (4) Сеанс BFD (`up`) → (5) Underlay IPsec/MTU/Transport**. Кожна непомітна втрата трафіку (blackhole) криється саме на стику, де один рівень перестає розв’язуватися на рівень нижче.',
      keyConcepts: [
        {
          term: 'Першопричини відсутності `R` (Unresolved)',
          detail:
            'Маршрут OMP vRoute без прапорця `R` майже завжди свідчить про одну з трьох причин: (a) 3-компонентний кортеж TLOC відсутній у `show sdwan omp tlocs`, (b) прапорець `color restrict` блокує утворення пари або (c) TLOC відфільтрований централізованою політикою керування vSmart.'
        },
        {
          term: 'Наявний `R`, але відсутній `I` (Not Installed)',
          detail:
            'Коли vRoute показує `C,R` (або лише `R`) без `I`, перевірте: (a) **конфлікт AD** (локальний маршрут static/OSPF/BGP із AD < 251 уже володіє префіксом у VRF RIB) або (b) **перевищення ліміту маршрутів / вичерпання FIB**.'
        },
        {
          term: 'Непомітна втрата трафіку «Control-Up / BFD-Down»',
          detail:
            'Інколи `show sdwan control connections` зелений і OMP показує vRoute, проте **`show sdwan bfd sessions` перебуває в стані `down`** — це спричинено блокуванням **UDP 12346–12426 / ESP** на вищестоящому фаєрволі, **симетричним NAT** або **неправильним приватним/публічним кольором**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шаблон односторонньої втрати трафіку',
          detail:
            'Якщо пакети залишають філію A (`show ip cef` вказує на `Tunnel1`), але зворотні пакети ніколи не приходять, запідозріть **асиметричну зворотну маршрутизацію** (міжмережевий екран ЦОД скидає зворотний шлях), **відсутність маршруту з боку сервісу** на філії B або **вхідне скидання ACL/ZBFW** — ніколи не забувайте перевірити `show sdwan omp routes` також на маршрутизаторі **призначення**!'
        },
        {
          title: 'Імітація політики / пересилання без переривання сервісу',
          detail:
            'Використовуйте **`show sdwan policy access-list-counters`** і **`show platform packet-trace`** (cEdge IOS-XE), щоб математично довести, чи був пакет відкинутий політикою, безпекою, NAT, або через відсутність суміжності CEF.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не перезапускайте здорове з’єднання DTLS до vSmart і не перезавантажуйте промисловий концентратор лише для того, щоб «очистити» нерозв’язаний маршрут до збереження діагностичних виводів (`show sdwan omp routes detail`, `show sdwan bfd sessions`, `show sdwan control local-properties`).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Виправляйте лише той рівень, який не працює і був визначений 5-етапною перевіркою (underlay, color/NAT, BFD, політика OMP або AD). Тримайте зміни мінімальними та зворотними через відкат у vManage.'
        }
      ],
      cliTitles: [
        '5-етапна послідовність діагностики нерозв’язаного OMP / втрати трафіку (Simulated evidence)',
        'Перевірка кодів причин застарілих / невалідних маршрутів OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): проходження кроків 1–5 негайно ізолює проблемний стик — наприклад, крок 2 показує `C,U` (unresolved), а крок 4 підтверджує `BFD state: down` до `10.255.0.20` (`biz-internet`), вказуючи прямо на NAT/фаєрвол/color, а не на маршрутизацію з боку сервісів.',
      troubleshooting: [
        {
          symptom: 'Філія A бачить `10.10.200.0/24` зі статусом **`C,R`** (без `I`), і пінги не проходять',
          causes: [
            'Локальний протокол маршрутизації (OSPF/BGP/static) із нижчою AD за `251` уже володіє `10.10.200.0/24` у RIB VRF 10.'
          ],
          resolution: [
            'Виконайте `show ip route vrf 10 10.10.200.0`, щоб визначити локальний протокол-переможець; видаліть застарілий статичний або обхідний маршрут, якщо має перемагати SD-WAN.'
          ]
        },
        {
          symptom: 'З’єднання керування в стані UP, TLOC існує, але BFD постійно залишається в `init` або `down`',
          causes: [
            'Вищестоящий фаєрвол блокує UDP `12346–12426` / ESP, наявний симетричний NAT або розбіжність `mpls restrict`.'
          ],
          resolution: [
            'Перегляньте `show sdwan control local-properties` (`nat-type`) і переконайтеся, що правила фаєрвола дозволяють двосторонні UDP-порти площини даних SD-WAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика 3 штучно внесених втрат трафіку OMP/TLOC',
        objectives: [
          'Розрізнити першопричини відсутності `R`, відсутності `I` та `BFD down` менш ніж за 5 хвилин'
        ],
        steps: [
          'Виконайте 5-етапну послідовність CLI для префікса без прапорця `R` (імітований фільтр TLOC) і точно визначте причину.',
          'Додайте статичний маршрут із вищим пріоритетом (`AD 1`) і простежте, як маршрут OMP втрачає прапорець `I`.',
          'Заблокуйте UDP `12346` у бік публічної IP сусіда і підтвердьте, що DTLS лишається `up`, тоді як BFD падає в `down`.'
        ]
      },
      interviewQA: [
        {
          q: 'Яким є ваш точний покроковий алгоритм дій, коли маршрут OMP існує, але трафік не доходить до призначення?',
          a: 'B1-B2: Пройти зверху вниз: таблиця маршрутизації VRF → прапорці OMP vRoute → таблиця TLOC → сеанс BFD → underlay/фаєрвол. Деталі Senior: Перевірте `show ip route vrf`, потім `show sdwan omp routes detail` (прапорці `C,I,R`), зіставте 3-компонентний TLOC у `show sdwan omp tlocs`, переконайтеся, що `show sdwan bfd sessions` у стані `up`, і наостанок перевірте лічильники packet-trace/політик, щоб виключити ACL/ZBFW/асиметричні скидання.'
        },
        {
          q: 'Маршрут показує `C,R` (Chosen і Resolved) в OMP, але трафік ним не йде, бо бракує `I` (Installed). Чому?',
          a: 'B1-B2: Локальний маршрут із кращою Administrative Distance (нижчою за `251`) переміг OMP всередині RIB маршрутизатора. Деталі Senior: `Connected` (`0`), `static` (`1`), `eBGP` (`20`), `EIGRP` (`90`), `OSPF` (`110`) та `iBGP` (`200`) переважають AD OMP на cEdge (`251`). Перевірте `show ip route vrf <id> <prefix>`, щоб побачити, що саме було інстальовано.'
        },
        {
          q: 'Як `show sdwan control connections` може бути на 100% зеленим (`up`), тоді як користувацький трафік через IPsec повністю не працює?',
          a: 'B1-B2: З’єднання керування йдуть до vSmart, а користувацькі тунелі IPsec/BFD будуються напряму до віддалених маршрутизаторів — це різні шляхи й порти. Деталі Senior: Симетричний NAT між філіями, неузгоджений `color restrict`, помилкова класифікація приватного/публічного кольору або ACL на фаєрволі в бік сусіда можуть повністю блокувати BFD/IPsec, тоді як сеанси керування до vSmart із публічним IP залишаються здоровими.'
        },
        {
          q: 'Чому не слід перезавантажувати концентратор лише для того, щоб очистити підозрюваний застарілий маршрут OMP?',
          a: 'B1-B2: Ви знищуєте докази першопричини й створюєте непотрібний збій для сотень інших здорових філій. Деталі Senior: Завжди спершу збирайте `omp routes detail`, `tlocs`, `bfd history` і `control connections`; застарілі/нерозв’язані маршрути майже завжди зводяться до детермінованої політики, AD або стану BFD.'
        }
      ]
    },
    {
      title: 'Diagnostyka utraty ruchu przez niedostępny TLOC, nierozwiązany następny skok i nieaktualne trasy OMP',
      designBrief:
        'Zastosuj uporządkowaną pięcioetapową procedurę izolacji usterek do diagnostyki nierozwiązanych OMP vRoutes, niezauważalnych strat ruchu przez TLOC, asymetrycznych rozbieżności `restrict` i zalegających nieaktualnych prefiksów.',
      overview:
        'Gdy zespół aplikacji zgłasza: *„Oddział A nie może osiągnąć podsieci X w oddziale B”*, starsi architekci nigdy nie zgadują. Przechodzą **deterministyczny łańcuch zależności przekazywania SD-WAN**: **(1) Service VRF RIB → (2) OMP vRoute (`C,I,R`) → (3) Tablica TLOC (`C,R`) → (4) Sesja BFD (`up`) → (5) Underlay IPsec/MTU/Transport**. Każda cicha czarna dziura (blackhole) znajduje się dokładnie na styku, gdzie jedna warstwa przestaje rozwiązywać się do warstwy poniżej.',
      keyConcepts: [
        {
          term: 'Przyczyny źródłowe braku `R` (Unresolved)',
          detail:
            'Trasa OMP vRoute pozbawiona flagi `R` prawie zawsze oznacza jedną z trzech sytuacji: (a) trójki TLOC brakuje w `show sdwan omp tlocs`, (b) `color restrict` blokuje parowanie albo (c) TLOC został odfiltrowany przez scentralizowaną politykę sterowania vSmart.'
        },
        {
          term: 'Obecne `R`, lecz brak `I` (Not Installed)',
          detail:
            'Gdy vRoute pokazuje `C,R` (lub samo `R`) bez `I`, sprawdź: (a) **konflikt AD** (lokalna trasa static/OSPF/BGP z AD < 251 posiada już ten prefiks w VRF RIB) albo (b) **limit tras / wyczerpanie FIB**.'
        },
        {
          term: 'Cicha czarna dziura „Control-Up / BFD-Down”',
          detail:
            'Czasem `show sdwan control connections` świeci na zielono i OMP pokazuje vRoute, lecz **`show sdwan bfd sessions` ma stan `down`** — przyczyną jest zapora blokująca **UDP 12346–12426 / ESP**, **symetryczny NAT** albo **błędny kolor prywatny/publiczny**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wzorzec jednostronnej czarnej dziury ruchu',
          detail:
            'Jeśli pakiety opuszczają Oddział A (`show ip cef` wskazuje na `Tunnel1`), lecz pakiety powrotne nigdy nie docierają, podejrzewaj **asymetryczny routing powrotny** (zapora DC odrzuca ścieżkę powrotną), **brakującą trasę po stronie usług** w Oddziale B albo **przychodzący drop ACL/ZBFW** — nigdy nie zapominaj sprawdzić `show sdwan omp routes` również na routerze **docelowym**!'
        },
        {
          title: 'Symulacja polityki / przekazywania bez przestoju',
          detail:
            'Użyj **`show sdwan policy access-list-counters`** oraz **`show platform packet-trace`** (cEdge IOS-XE), aby matematycznie udowodnić, czy pakiet został odrzucony przez politykę, bezpieczeństwo, NAT, czy brak przyległości CEF.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie restartuj zdrowego połączenia DTLS do vSmart ani nie przeładowuj produkcyjnego koncentratora tylko po to, by „wyczyścić” nierozwiązaną trasę przed zapisaniem wyników diagnostyki (`show sdwan omp routes detail`, `show sdwan bfd sessions`, `show sdwan control local-properties`).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Naprawiaj wyłącznie niesprawną warstwę zidentyfikowaną w 5-etapowej drabinie diagnostycznej (underlay, color/NAT, BFD, polityka OMP lub AD). Utrzymuj zmiany minimalne i odwracalne przez rollback w vManage.'
        }
      ],
      cliTitles: [
        '5-etapowa sekwencja triażu nierozwiązanych tras OMP / blackhole (Simulated evidence)',
        'Sprawdzenie kodów przyczyn nieaktualnych / nieprawidłowych tras OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przejście kroków 1–5 natychmiast izoluje wadliwy styk — np. krok 2 wyświetla `C,U` (unresolved), a krok 4 potwierdza `BFD state: down` do `10.255.0.20` (`biz-internet`), wskazując wprost na NAT/zaporę/kolor zamiast routingu po stronie usług.',
      troubleshooting: [
        {
          symptom: 'Oddział A widzi `10.10.200.0/24` ze statusem **`C,R`** (brak `I`), a pingi nie przechodzą',
          causes: [
            'Lokalny protokół routingu (OSPF/BGP/static) o niższym AD niż `251` już posiada `10.10.200.0/24` w tablicy RIB VRF 10.'
          ],
          resolution: [
            'Uruchom `show ip route vrf 10 10.10.200.0`, aby zidentyfikować zwycięski protokół lokalny; usuń nieaktualną trasę statyczną lub boczną, jeśli ma wygrywać SD-WAN.'
          ]
        },
        {
          symptom: 'Połączenia sterujące są UP, TLOC istnieje, lecz BFD trwale pozostaje w stanie `init` lub `down`',
          causes: [
            'Zapora nadrzędna blokuje UDP `12346–12426` / ESP, występuje symetryczny NAT lub niezgodność `mpls restrict`.'
          ],
          resolution: [
            'Sprawdź `show sdwan control local-properties` (`nat-type`) i upewnij się, że reguły zapory przepuszczają dwukierunkowe porty UDP płaszczyzny danych SD-WAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnozowanie 3 wstrzykniętych czarnych dziur OMP/TLOC',
        objectives: [
          'Rozróżnić przyczyny braku `R`, braku `I` i `BFD down` w czasie poniżej 5 minut'
        ],
        steps: [
          'Uruchom 5-etapową sekwencję CLI dla prefiksu bez flagi `R` (symulowany filtr TLOC) i wskaż dokładną przyczynę.',
          'Wstrzyknij trasę statyczną o wyższym priorytecie (`AD 1`) i zaobserwuj utratę flagi `I` przez trasę OMP.',
          'Zablokuj UDP `12346` w stronę publicznego IP sąsiada i potwierdź, że DTLS pozostaje `up`, podczas gdy BFD spada do `down`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest Twoja dokładna procedura krok po kroku, gdy trasa OMP istnieje, ale ruch nie dociera do celu?',
          a: 'B1-B2: Przejdź od góry do dołu: tablica routingu VRF → flagi OMP vRoute → tablica TLOC → sesja BFD → underlay/zapora. Szczegóły Senior: Sprawdź `show ip route vrf`, następnie `show sdwan omp routes detail` (flagi `C,I,R`), dopasuj trójkę TLOC w `show sdwan omp tlocs`, zweryfikuj stan `up` w `show sdwan bfd sessions`, a na końcu sprawdź liczniki packet-trace/polityk, aby wykluczyć dropy ACL/ZBFW/asymetryczne.'
        },
        {
          q: 'Trasa w OMP pokazuje `C,R` (Chosen i Resolved), lecz ruch jej nie używa, ponieważ brakuje `I` (Installed). Dlaczego?',
          a: 'B1-B2: Lokalna trasa o lepszym dystansie administracyjnym (niższym niż `251`) pokonała OMP wewnątrz tablicy RIB routera. Szczegóły Senior: `Connected` (`0`), `static` (`1`), `eBGP` (`20`), `EIGRP` (`90`), `OSPF` (`110`) i `iBGP` (`200`) wygrywają z AD OMP na cEdge (`251`). Sprawdź `show ip route vrf <id> <prefix>`, aby zobaczyć, co zostało zainstalowane.'
        },
        {
          q: 'Jak `show sdwan control connections` może być w 100% zielone (`up`), podczas gdy ruch użytkowników przez IPsec całkowicie zamiera?',
          a: 'B1-B2: Połączenia sterujące biegną do vSmart, natomiast tunele IPsec/BFD użytkowników biegną bezpośrednio do zdalnych routerów — to inne ścieżki i inne porty. Szczegóły Senior: Symetryczny NAT między oddziałami, niezgodny `color restrict`, błędna klasyfikacja koloru prywatnego/publicznego lub listy ACL zapory wobec sąsiadów mogą całkowicie zablokować BFD/IPsec przy całkowicie zdrowych sesjach sterujących do publicznego IP vSmart.'
        },
        {
          q: 'Dlaczego nie należy restartować routera koncentratora wyłącznie w celu wyczyszczenia podejrzanej nieaktualnej trasy OMP?',
          a: 'B1-B2: Niszczysz dowody przyczyny źródłowej i wywołujesz niepotrzebną przerwę w pracy setek innych zdrowych oddziałów. Szczegóły Senior: Zawsze najpierw zbierz `omp routes detail`, `tlocs`, `bfd history` oraz `control connections`; nieaktualne lub nierozwiązane trasy niemal zawsze wynikają z deterministycznej polityki, AD albo stanu BFD.'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-omp-bfd-pair-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-bfd-pair-matrix',
    {
      title: 'Аналіз `show sdwan bfd sessions` і матриць пар кольорів TLOC у великих мережах',
      designBrief:
        'Швидко аналізуйте великі таблиці `show sdwan bfd sessions` на концентраторах і маршрутизаторах філій, щоб перевіряти очікувані матриці повнозв’язного й обмеженого сполучення кольорів та одразу виявляти деградацію мережі всього оператора.',
      overview:
        'На концентраторі, який обслуговує сотні філій із подвійним WAN, команда **`show sdwan bfd sessions`** видає тисячі рядків `(SRC IP, DST IP, PROTO, SYSTEM IP, SITE ID, LOCAL COLOR, REMOTE COLOR, STATE, UPTIME)`. Старші архітектори не гортають вивід рядок за рядком — вони математично обчислюють **очікувану матрицю пар кольорів** і фільтрують за **парою кольорів** та **станом**, щоб за 10 секунд визначити, чи це збій одного сайту, розрив пірингу оператора, чи помилка налаштування `restrict`.',
      keyConcepts: [
        {
          term: 'Формула очікуваної матриці пар',
          detail:
            'Сайт із `[mpls (restrict), biz-internet]`, що взаємодіє із сайтом із `[mpls (restrict), biz-internet]`, утворює **2** очікувані тунелі (`mpls↔mpls`, `inet↔inet`). Додавання `lte` (публічний, без `restrict`) дає **3** (`mpls↔mpls`, `inet↔inet`, `inet↔lte`). Будь-яка зайва пара вказує на пропущений `restrict`!'
        },
        {
          term: 'Патерн загальнооператорської відмови проти відмови одного сайту',
          detail:
            'Якщо **всі** сеанси `mpls ↔ mpls` падають одночасно на 50 сайтах, тоді як `biz-internet` лишається `up`, несправність — на **локальному каналі MPLS або PE оператора**, а не у віддалених філіях. Якщо **лише один `SITE ID`** втрачає обидва кольори, запідозріть зникнення живлення або відмову маршрутизатора філії.'
        },
        {
          term: 'Виявлення `Uptime` і миготіння (Flapping)',
          detail:
            'Тунель зі статусом `state: up`, але з `uptime: 00:00:12`, який повторюється серед сусідів, **активно миготить** (MTU, голодування QoS або помилки дуплекса/оператора), навіть якщо миттєві знімки хибно показують зелений статус.'
        }
      ],
      architectureDetails: [
        {
          title: 'Стратегії фільтрації у великому масштабі',
          detail:
            'Завжди фільтруйте `show sdwan bfd sessions` через `include down`, `include <site-id>` або `include mpls|biz-internet` і спершу перевіряйте `show sdwan bfd summary` (`sessions-total` проти `sessions-up` проти `sessions-flap`).'
        },
        {
          title: 'Порівняння Local Color і Remote Color',
          detail:
            'Завжди читайте **обидва** стовпці: `LOCAL COLOR` і `REMOTE COLOR`. Стан `down` для пари `biz-internet ↔ mpls` є **нормальним**, якщо `restrict` пропущено на `mpls`; натомість стан `down` для пари `biz-internet ↔ biz-internet` є **активним збоєм**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Уникайте багаторазового запуску нефільтрованої команди `show sdwan bfd sessions` у щільних скриптах на сильно навантажених концентраторах (тисячі рядків) під час сплесків CPU; використовуйте таргетовані фільтри CLI або API/телеметрію vManage.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Задокументуйте базову таблицю матриці `color-pair` для кожного профілю сайту (Dual-ISP, Hybrid MPLS+ISP, LTE Backup) в операційних інструкціях, щоб команди NOC ніколи не піднімали тривогу через навмисно немаршрутизовані перехресні пари кольорів.'
        }
      ],
      cliTitles: [
        'Швидка фільтрація матриці BFD на маршрутизаторі концентратора (Simulated evidence)',
        'Фрагмент змодельованої таблиці BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` швидко підтверджує частку `sessions-up`; фільтр `include down` миттєво ізолює Site `103` (`mpls ↔ mpls`), тоді як малий uptime (`00:00:18`) виявляє Site `102` (`biz-internet ↔ lte`) для розслідування миготіння.',
      troubleshooting: [
        {
          symptom: 'Моніторинг показує, що `50%` сеансів BFD концентратора постійно `down`, викликаючи безперервну паніку в NOC',
          causes: [
            'Пропущений прапорець `restrict` на `mpls`, що створює постійно неробочі (`down`) записи `mpls ↔ biz-internet`.'
          ],
          resolution: [
            'Застосуйте `color mpls restrict` у шаблонах MPLS концентратора й філій, щоб у `show sdwan bfd sessions` існували лише валідні одноколірні пари.'
          ]
        },
        {
          symptom: 'Усі сеанси `up` до 20 філій демонструють скидання `uptime` кожні 5 хвилин',
          causes: [
            'Мікросплески перевантаження, закінчення асиметричних таймерів NAT або миготіння каналу оператора спричиняють спливання dead-таймера BFD.'
          ],
          resolution: [
            'Зіставте часові мітки `show sdwan bfd history` із лічильниками CRC/відкидань черг інтерфейсу та перевірте пріоритизацію QoS для BFD (`DSCP CS6`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова й аудит матриці пар кольорів для 3 транспортів',
        objectives: [
          'Обчислити очікувану кількість сеансів BFD для змішаних профілів майданчиків',
          'Розрізнити збій оператора та збій одного сайту за фрагментом таблиці'
        ],
        steps: [
          'Накресліть матрицю 3×3 для `biz-internet`, `lte` та `mpls (restrict)` між двома сайтами й порахуйте валідні пари `up`.',
          'Відфільтруйте `show sdwan bfd sessions | include down|init`, щоб ізолювати несправні пари.',
          'Позначте кожен сеанс `up` з `uptime < 00:05:00` і простежте його причину в `show sdwan bfd history`.'
        ]
      },
      interviewQA: [
        {
          q: 'Як на маршрутизаторі концентратора за 5 секунд визначити, чи проблема BFD у каналі MPLS самого концентратора, чи в одній віддаленій філії?',
          a: 'B1-B2: Перевірити, чи втратили `mpls` *усі* сайти (проблема концентратора), чи лише *один* Site ID втратив обидва кольори (проблема філії). Деталі Senior: Відфільтруйте `show sdwan bfd sessions | include down`. Масові падіння зі спільним `LOCAL-COLOR` свідчать про локальний канал концентратора / PE / фаєрвол; падіння, ізольовані одним `SITE-ID` на кількох кольорах, вказують на зникнення живлення, відмову маршрутизатора або збій на рівні сайту.'
        },
        {
          q: 'Чому перевірка стовпця `UPTIME` настільки ж важлива, як і перевірка `STATE: up` у `show sdwan bfd sessions`?',
          a: 'B1-B2: Тому що миготливий тунель може виглядати `up` саме в ту мить, коли ви його перевіряєте. Деталі Senior: Короткі значення uptime, що постійно скидаються (`00:00:15`), викривають хронічну втрату пакетів, переповнення буферів QoS, відкидання MTU або скидання тайм-аутів NAT, які погіршують голос/TCP попри «зелений» стан на знімку.'
        },
        {
          q: 'Скільки активних сеансів BFD має існувати між двома сайтами з подвійним WAN, які використовують `mpls (restrict)` + `biz-internet`?',
          a: 'B1-B2: Рівно 2 сеанси (`mpls↔mpls` і `biz-internet↔biz-internet`). Деталі Senior: Без `restrict` на `mpls` маршрутизатори намагаються підняти 4 сеанси (2 `up`, 2 постійно `down`), подвоюючи інформаційний шум у таблиці.'
        },
        {
          q: 'Яку зведену команду варто виконати *перед* виведенням тисяч рядків `show sdwan bfd sessions` на великому концентраторі?',
          a: 'B1-B2: `show sdwan bfd summary`, щоб миттєво побачити загальну кількість сеансів, кількість у стані up, down і кількість миготінь. Деталі Senior: Попередня перевірка зведення запобігає зайвому навантаженню на CLI/CPU завантажених концентраторів і одразу показує, чи триває масштабний інцидент.'
        }
      ]
    },
    {
      title: 'Analiza `show sdwan bfd sessions` i macierzy par kolorów TLOC w dużych sieciach',
      designBrief:
        'Szybko analizuj rozbudowane tablice `show sdwan bfd sessions` na koncentratorach i routerach oddziałów, aby sprawdzać oczekiwane macierze pełnego i ograniczonego parowania kolorów oraz natychmiast wykrywać degradację całej sieci operatora.',
      overview:
        'Na koncentratorze łączącym setki oddziałów dual-WAN polecenie **`show sdwan bfd sessions`** generuje tysiące wierszy `(SRC IP, DST IP, PROTO, SYSTEM IP, SITE ID, LOCAL COLOR, REMOTE COLOR, STATE, UPTIME)`. Starsi architekci nie przewijają tabeli linijka po linijce — wyliczają matematycznie **oczekiwaną macierz parowania** i filtrują po **parze kolorów** oraz **stanie**, aby w 10 sekund ocenić, czy awaria dotyczy pojedynczej lokalizacji, przerwania styku operatorskiego, czy błędnej konfiguracji `restrict`.',
      keyConcepts: [
        {
          term: 'Wzór oczekiwanej macierzy parowania',
          detail:
            'Lokalizacja z `[mpls (restrict), biz-internet]` łącząca się z lokalizacją z `[mpls (restrict), biz-internet]` tworzy **2** oczekiwane tunele (`mpls↔mpls`, `inet↔inet`). Dodanie `lte` (publiczny, bez `restrict`) daje **3** (`mpls↔mpls`, `inet↔inet`, `inet↔lte`). Każdy nadmiarowy tunel wskazuje na brak flagi `restrict`!'
        },
        {
          term: 'Wzorzec awarii operatorskiej vs awarii jednej lokalizacji',
          detail:
            'Jeśli **wszystkie** sesje `mpls ↔ mpls` padają jednocześnie w 50 lokalizacjach, podczas gdy `biz-internet` pozostaje `up`, usterka leży po stronie **lokalnego łącza MPLS lub routera PE operatora** — nie w zdalnych oddziałach. Jeśli **tylko jeden `SITE ID`** traci oba kolory, podejrzewaj zanik zasilania lub awarię routera w oddziale.'
        },
        {
          term: 'Wykrywanie `Uptime` i niestabilności (Flapping)',
          detail:
            'Tunel pokazujący `state: up` z `uptime: 00:00:12` powtarzającym się u sąsiadów **aktywnie fluktuuje** (MTU, zagłodzenie QoS lub błędy dupleksu/operatora), mimo że migawkowe sprawdzenia fałszywie raportują stan zielony.'
        }
      ],
      architectureDetails: [
        {
          title: 'Strategie filtrowania w dużej skali',
          detail:
            'Zawsze filtruj `show sdwan bfd sessions` przez `include down`, `include <site-id>` lub `include mpls|biz-internet` i w pierwszej kolejności sprawdzaj `show sdwan bfd summary` (`sessions-total` vs `sessions-up` vs `sessions-flap`).'
        },
        {
          title: 'Porównywanie Local Color i Remote Color',
          detail:
            'Zawsze czytaj **obie** kolumny: `LOCAL COLOR` oraz `REMOTE COLOR`. Widok `biz-internet ↔ mpls` w stanie `down` jest **normalny**, jeśli pominięto `restrict` na `mpls`; natomiast widok `biz-internet ↔ biz-internet` w stanie `down` oznacza **aktywną awarię**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Unikaj wielokrotnego uruchamiania niefiltrowanego `show sdwan bfd sessions` w ciasnych skryptach na mocno obciążonych koncentratorach (tysiące wierszy) podczas skoków CPU; używaj ukierunkowanych filtrów CLI lub API/telemetrii vManage.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Udokumentuj bazową tabelę macierzy `color-pair` dla każdego profilu lokalizacji (Dual-ISP, Hybrid MPLS+ISP, LTE Backup) w runbookach operacyjnych, aby zespoły NOC nigdy nie alarmowały z powodu celowo nierutowalnych par mieszanych kolorów.'
        }
      ],
      cliTitles: [
        'Szybkie filtrowanie macierzy BFD na routerze koncentratora (Simulated evidence)',
        'Fragment symulowanej tabeli BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` szybko potwierdza proporcję `sessions-up`; `include down` natychmiast izoluje Site `103` (`mpls ↔ mpls`), podczas gdy niski uptime (`00:00:18`) wskazuje Site `102` (`biz-internet ↔ lte`) do analizy niestabilności.',
      troubleshooting: [
        {
          symptom: 'Monitoring pokazuje, że `50%` sesji BFD koncentratora jest trwale `down`, wywołując ciągłą panikę w NOC',
          causes: [
            'Brak flagi `restrict` na `mpls` tworzy trwale nieaktywne (`down`) wpisy `mpls ↔ biz-internet`.'
          ],
          resolution: [
            'Zastosuj `color mpls restrict` w szablonach MPLS koncentratora i oddziałów, aby w `show sdwan bfd sessions` istniały wyłącznie poprawne pary tego samego koloru.'
          ]
        },
        {
          symptom: 'Wszystkie sesje `up` do 20 oddziałów wykazują resetowanie `uptime` co 5 minut',
          causes: [
            'Mikroprzeciążenia, wygasanie asymetrycznych timerów NAT lub niestabilność operatora powodują wygaśnięcie dead timera BFD.'
          ],
          resolution: [
            'Skoreluj znaczniki czasu z `show sdwan bfd history` z licznikami CRC/dropów kolejek interfejsu i zweryfikuj priorytetyzację QoS dla BFD (`DSCP CS6`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa i audyt macierzy parowania kolorów dla 3 transportów',
        objectives: [
          'Obliczyć oczekiwaną liczbę sesji BFD dla mieszanych profili lokalizacji',
          'Rozróżnić awarię operatora od awarii pojedynczej lokalizacji na podstawie fragmentu tabeli'
        ],
        steps: [
          'Rozrysuj macierz 3×3 dla `biz-internet`, `lte` oraz `mpls (restrict)` między dwiema lokalizacjami i policz poprawne pary `up`.',
          'Odfiltruj `show sdwan bfd sessions | include down|init`, aby wyizolować uszkodzone pary.',
          'Oznacz każdą sesję `up` z `uptime < 00:05:00` i prześledź jej przyczynę w `show sdwan bfd history`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak na routerze koncentratora w 5 sekund rozpoznać, czy awaria BFD dotyczy łącza MPLS samego koncentratora, czy pojedynczego zdalnego oddziału?',
          a: 'B1-B2: Sprawdź, czy *wszystkie* lokalizacje utraciły `mpls` (problem koncentratora), czy tylko *jeden* Site ID utracił oba kolory (problem oddziału). Szczegóły Senior: Odfiltruj `show sdwan bfd sessions | include down`. Masowe dropy współdzielące jeden `LOCAL-COLOR` wskazują na lokalne łącze koncentratora / PE / zaporę; dropy ograniczone do jednego `SITE-ID` na wielu kolorach wskazują na brak zasilania, awarię routera lub usterkę samej lokalizacji.'
        },
        {
          q: 'Dlaczego sprawdzanie kolumny `UPTIME` jest równie ważne jak sprawdzanie `STATE: up` w `show sdwan bfd sessions`?',
          a: 'B1-B2: Ponieważ niestabilny tunel może wyglądać na `up` dokładnie w momencie sprawdzania. Szczegóły Senior: Krótkie, stale zerujące się czasy uptime (`00:00:15`) ujawniają chroniczną utratę pakietów, bufferbloat QoS, dropy MTU lub wygasanie sesji NAT, które degradują głos/TCP mimo zielonego statusu w migawce.'
        },
        {
          q: 'Ile aktywnych sesji BFD powinno istnieć między dwiema lokalizacjami dual-WAN działającymi na `mpls (restrict)` + `biz-internet`?',
          a: 'B1-B2: Dokładnie 2 sesje (`mpls↔mpls` oraz `biz-internet↔biz-internet`). Szczegóły Senior: Bez `restrict` na `mpls` routery próbują zestawić 4 sesje (2 `up`, 2 trwale `down`), podwajając szum informacyjny w tablicy.'
        },
        {
          q: 'Jakie polecenie podsumowujące należy uruchomić *przed* filtrowaniem tysięcy wierszy z `show sdwan bfd sessions` na dużym koncentratorze?',
          a: 'B1-B2: `show sdwan bfd summary`, aby natychmiast zobaczyć łączną liczbę sesji oraz liczniki up, down i flap. Szczegóły Senior: Wstępne sprawdzenie podsumowania zapobiega zbędnemu obciążeniu CLI/CPU zajętych koncentratorów i od razu pokazuje, czy trwa rozległy incydent.'
        }
      ]
    }
  );

  // =========================================================================
  // 13. sdwan5d1-omp-worked-examples-20
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-omp-worked-examples-20',
    {
      title: 'Практикум із прикладами вибору шляху OMP — аналіз активних, резервних і рівноцінних шляхів ECMP',
      designBrief:
        'Розв’яжіть наскрізні практичні задачі вибору найкращого шляху OMP із кількома ЦОД, різними протоколами й двома транспортами. Без доступу до маршрутизатора точно спрогнозуйте активні шляхи `C,I,R`, заздалегідь підготовлені резервні шляхи та ECMP.',
      overview:
        'Архітектори доводять справжнє володіння OMP тоді, коли отримують таблицю з **4 конкуруючими шляхами-кандидатами** для `10.10.200.0/24` і відповідають на запитання: *«Який шлях інсталюється як `C,I,R`, які шляхи балансуються через ECMP, а який шлях стає резервним?»* Цей підсумковий практичний розбір проводить крізь **реальні корпоративні сценарії**, що поєднують AD `251`, `OMP preference`, `tloc-preference`, `Origin Code`, `Origin Metric`, `System IP`, `BFD state` і `send-backup-paths`.',
      keyConcepts: [
        {
          term: 'Кейс 1: `OMP preference` перемагає `tloc-preference` та `Origin`',
          detail:
            'Path A (`pref 150`, `tloc-pref 0`, `OSPF-ext`) проти Path B (`pref 100`, `tloc-pref 500`, `connected`). **Переможець: Path A** — тому що крок 4 (`OMP preference`) виконується суворо перед кроком 5 (`tloc-preference`) і кроком 6 (`Origin`).'
        },
        {
          term: 'Кейс 2: Локальна RIB AD перекриває всі атрибути OMP',
          detail:
            'Path A (OMP `pref 900`, `AD 251`) проти Path B (локальний у VRF `eBGP`, `AD 20`). **Переможець: локальний `eBGP`**. Path A показує `C,R` (або не має `I`) всередині OMP, оскільки AD `20 < 251` перемагає в RIB VRF.'
        },
        {
          term: 'Кейс 3: Рівноцінний ECMP проти розщеплення за `Origin Metric`',
          detail:
            'Path A (`pref 100`, `tloc-pref 100`, `OSPF-intra`, `metric 20`, `SysIP 10.255.0.2`) проти Path B (`pref 100`, `tloc-pref 100`, `OSPF-intra`, `metric 20`, `SysIP 10.255.0.1`). **Результат: обидва інсталюються як ECMP** (до `ecmp-limit`)! Якщо метрика Path B зміниться на `10`, Path B переможе **одноосібно**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Метод робочого аркуша матриці рішень',
          detail:
            'Оцінюйте кожен шлях-кандидат суворо зверху вниз, відводячи по одному рядку на перевірку: `(1) Active/non-stale → (2) BFD Up & TLOC Resolved → (3) Local AD → (4) OMP preference (більше) → (5) tloc-preference (більше) → (6) Origin Code → (7) Origin Metric (менше, однаковий origin) → (8) Набір рівних ECMP (до ecmp-limit)`. Відсівайте переможених негайно на першому ж рядку, де вони програють.'
        },
        {
          title: 'Чому інженери помиляються у прогнозі кейсу 4 (змішана відмова BFD)',
          detail:
            'Навіть шлях із `OMP preference 999` **відсівається на кроці 2**, якщо сеанс BFD його TLOC перебуває в стані `down`. Це миттєво просуває кандидата `send-backup-paths` (наприклад, DC2 `pref 100`) до статусу `C,I,R`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'У проєктах із двома ЦОД завжди окремо перевіряйте матриці рішень **для вхідного і вихідного** напрямків; критерій, що віддає перевагу DC1 на вихід і DC2 на вхід, спричиняє скидання на stateful-екранах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Фіксуйте очікувані шляхи-переможці в аркушах погодження проєкту та перевіряйте фактичний вивід CLI (`show sdwan omp routes vpn 10 <prefix> detail` + `show ip cef vrf 10 <prefix>`) після кожного вікна змін.'
        }
      ],
      cliTitles: [
        'Таблиця практичного сценарію: 4 шляхи-кандидати для 10.10.200.0/24 (Simulated evidence)',
        'Перевірка точного переможця та розподілу навантаження CEF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Path 1` і `Path 2` зрівнюються на кожному кроці й обидва інсталюються як **`C,I,R`** ECMP у CEF. `Path 3` залишається заздалегідь підготовленим як **`R`** (програючи за `PREF 100 < 200`, попри `TLOC-PREF 500` і `connected`), тоді як `Path 4` виключений, оскільки `BFD=down`.',
      comparisonTable: {
        title: 'Швидка довідкова матриця вибору найкращого шляху OMP (кроки 1–8)',
        headers: ['Порядок', 'Критерій', 'Напрямок перемоги', 'Типова пастка'],
        rows: [
          ['1', 'Active проти Stale', 'Active перемагає Stale', 'Graceful Restart утримує Stale 12 год'],
          ['2', 'Розв’язання TLOC і BFD', 'Resolved + BFD `up`', 'Мертвий TLOC програє незалежно від `pref`'],
          ['3', 'Локальна RIB AD', 'Найменша AD (`eBGP 20 < OMP 251`)', 'Локальний обхідний шлях б’є `pref 999`'],
          ['4', 'OMP `preference`', 'Найбільше виграє (типово `0`)', 'Перемагає `tloc-preference` та `Origin`'],
          ['5', 'TLOC `tloc-preference`', 'Найбільше виграє (типово `0`)', 'Спільне для всіх vRoutes на цьому TLOC'],
          ['6', 'Origin Code', '`conn > static > eBGP > OSPF > EIGRP > iBGP`', 'Змішаний перекіс DC1 eBGP vs DC2 OSPF'],
          ['7', 'Origin Metric', 'Найменше виграє (лише однаковий origin)', 'Тихо ламає ECMP через вартість OSPF'],
          ['8', 'ECMP / Tie-Break', 'До `ecmp-limit` (типово `4`)', 'Ліміт узгоджується з `send-path-limit`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери очікують ECMP між DC1-MPLS і DC1-INET, але DC1-MPLS одноосібно перемагає на 100%',
          causes: [
            'Невелика різниця в `tloc-preference` (`101` проти `100`) або `origin-metric` (`20` проти `25`) непомітно порушує рівність ECMP.'
          ],
          resolution: [
            'Порівняйте всі 8 полів поруч у `show sdwan omp routes vpn 10 <prefix> detail`, щоб виявити точний рядок розв’язання нічиєї.'
          ]
        },
        {
          symptom: 'Резервний шлях ЦОД із вищим пріоритетом не піднімається при падінні WAN-каналу основного ЦОД',
          causes: [
            'TLOC резервного шляху або відсутній, або відфільтрований через `color restrict`, або також перебуває у стані `BFD down`.'
          ],
          resolution: [
            'Перевірте `show sdwan omp tlocs` і `show sdwan bfd sessions` для резервного ЦОД, перш ніж припускати помилку політики OMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розв’язання 5 багатошляхових сценаріїв OMP вручну та через CLI',
        objectives: [
          'Точно спрогнозувати шляхи-переможці, ECMP і резервні шляхи перед перевіркою CLI',
          'Виявити приховані розбіжності атрибутів, що ламають ECMP'
        ],
        steps: [
          'Оцініть наведену вище таблицю сценарію з 4 шляхами й перевірте, чому Path 3 (`TLOC-PREF 500`, `connected`) усе одно програє Path 1 і Path 2.',
          'Змініть `TLOC-PREF` для Path 2 на `99` і спрогнозуйте новий результат (`Path 1` одноосібно, `Path 2` у резерві).',
          'Перевірте обидва результати у `show sdwan omp routes vpn 10 10.10.200.0/24 detail` і `show ip cef vrf 10`.'
        ]
      },
      interviewQA: [
        {
          q: 'У наведеній вище таблиці з 4 шляхами чому Path 3 (`TLOC-PREF 500`, `connected`) програв Path 1 (`PREF 200`, `TLOC-PREF 100`, `eBGP`)?',
          a: 'B1-B2: Тому що `OMP preference` (`200` проти `100`) перевіряється суворо *перед* `tloc-preference` та `Origin Code`. Деталі Senior: Path 3 залишається заздалегідь підготовленим як валідний резервний маршрут (`R`) завдяки `send-backup-paths`, готовим миттєво перебрати трафік, якщо Path 1 і Path 2 втратять BFD.'
        },
        {
          q: 'Чому в розглянутому сценарії і Path 1 (`DC1-MPLS`), і Path 2 (`DC1-INET`) інсталюються в CEF?',
          a: 'B1-B2: Вони зрівнялися на кожному кроці — від активного стану до вихідної метрики, а `ecmp-limit` дозволяє до 4 шляхів. Деталі Senior: За рівної `weight` (типово `1`) CEF автоматично виконує рівноцінне хешування на основі потоків через обидва транспорти.'
        },
        {
          q: 'Чому Path 4 (`DC1-LTE`, `PREF 200`) повністю ігнорується попри найвищий `OMP preference`?',
          a: 'B1-B2: Тому що його тунель BFD перебуває у стані `down`, і OMP позначає його нерозв’язаним. Деталі Senior: Крок 2 (TLOC розв’язаний + BFD up) відсіює мертві тунелі ще *до* порівняння `preference`, запобігаючи втраті трафіку на непрацюючому стільниковому каналі.'
        },
        {
          q: 'Якщо два маршрути з OSPF мають однакові `preference` і `tloc-preference`, але один із метрикою `10`, а інший — із метрикою `20`, чи працюватимуть вони в ECMP?',
          a: 'B1-B2: Ні — одноосібно переможе менша метрика (`10`). Деталі Senior: Порівняння метрик (крок 7) виконується *перед* ECMP; ECMP вмикається лише тоді, коли всі атрибути включно з вихідною метрикою збігаються ідентично.'
        }
      ]
    },
    {
      title: 'Ćwiczenia z przykładami wyboru trasy OMP — analiza tras aktywnych, zapasowych i równorzędnych ECMP',
      designBrief:
        'Rozwiąż kompleksowe realistyczne zadania wyboru najlepszej trasy OMP z wieloma DC, różnymi protokołami i dwoma transportami. Bez dostępu do routera precyzyjnie przewiduj aktywne trasy `C,I,R`, przygotowane wcześniej trasy zapasowe i ECMP.',
      overview:
        'Architekci udowadniają prawdziwe opanowanie OMP, gdy otrzymują tabelę z **4 konkurującymi ścieżkami kandydującymi** dla `10.10.200.0/24` i odpowiadają na pytanie: *„Która ścieżka instaluje się jako `C,I,R`, które ścieżki równoważą ruch w ECMP, a która staje się zapasową?”* To podsumowujące studium przypadku przeprowadza przez **realistyczne scenariusze korporacyjne** łączące AD `251`, `OMP preference`, `tloc-preference`, `Origin Code`, `Origin Metric`, `System IP`, `BFD state` i `send-backup-paths`.',
      keyConcepts: [
        {
          term: 'Przypadek 1: `OMP preference` pokonuje `tloc-preference` i `Origin`',
          detail:
            'Path A (`pref 150`, `tloc-pref 0`, `OSPF-ext`) vs Path B (`pref 100`, `tloc-pref 500`, `connected`). **Zwycięzca: Path A** — ponieważ krok 4 (`OMP preference`) wykonuje się ściśle przed krokiem 5 (`tloc-preference`) oraz krokiem 6 (`Origin`).'
        },
        {
          term: 'Przypadek 2: Lokalny AD w RIB nadpisuje wszystkie atrybuty OMP',
          detail:
            'Path A (OMP `pref 900`, `AD 251`) vs Path B (lokalny w VRF `eBGP`, `AD 20`). **Zwycięzca: lokalny `eBGP`**. Path A pokazuje `C,R` (lub brak `I`) wewnątrz OMP, ponieważ AD `20 < 251` wygrywa w VRF RIB.'
        },
        {
          term: 'Przypadek 3: Remisowy ECMP vs rozstrzygnięcie przez `Origin Metric`',
          detail:
            'Path A (`pref 100`, `tloc-pref 100`, `OSPF-intra`, `metric 20`, `SysIP 10.255.0.2`) vs Path B (`pref 100`, `tloc-pref 100`, `OSPF-intra`, `metric 20`, `SysIP 10.255.0.1`). **Wynik: obie instalują się jako ECMP** (do `ecmp-limit`)! Jeśli metryka Path B zmieni się na `10`, Path B wygrywa **samodzielnie**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Metoda arkusza macierzy decyzyjnej',
          detail:
            'Oceniaj każdą ścieżkę kandydującą ściśle z góry na dół, po jednym wierszu na sprawdzenie: `(1) Active/non-stale → (2) BFD Up & TLOC Resolved → (3) Local AD → (4) OMP preference (wyższa) → (5) tloc-preference (wyższa) → (6) Origin Code → (7) Origin Metric (niższa, ten sam origin) → (8) Zbiór remisowy ECMP (do ecmp-limit)`. Eliminuj przegranych natychmiast w pierwszym przegranym wierszu.'
        },
        {
          title: 'Dlaczego inżynierowie błędnie prognozują Przypadek 4 (mieszana awaria BFD)',
          detail:
            'Nawet ścieżka z `OMP preference 999` zostaje **wyeliminowana w Kroku 2**, jeśli sesja BFD jej TLOC ma stan `down`. Natychmiast awansuje to kandydata `send-backup-paths` (np. DC2 `pref 100`) do stanu `C,I,R`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'W projektach z dwoma DC zawsze weryfikuj osobno macierze decyzyjne **dla kierunku przychodzącego i wychodzącego**; kryterium faworyzujące DC1 na wyjściu i DC2 na wejściu powoduje odrzucanie sesji przez stanowe zapory.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz oczekiwane zwycięskie ścieżki w dokumentacji odbiorowej projektu i zweryfikuj rzeczywiste wyjście CLI (`show sdwan omp routes vpn 10 <prefix> detail` + `show ip cef vrf 10 <prefix>`) po każdym oknie zmian.'
        }
      ],
      cliTitles: [
        'Tabela scenariusza ćwiczeniowego: 4 ścieżki kandydujące dla 10.10.200.0/24 (Simulated evidence)',
        'Weryfikacja dokładnego zwycięzcy i równoważenia CEF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Path 1` i `Path 2` remisują w każdym kroku i obie instalują się jako **`C,I,R`** ECMP w CEF. `Path 3` pozostaje wstępnie przygotowana jako **`R`** (przegrywając przez `PREF 100 < 200` mimo `TLOC-PREF 500` i `connected`), podczas gdy `Path 4` jest wykluczona z powodu `BFD=down`.',
      comparisonTable: {
        title: 'Szybka macierz referencyjna wyboru najlepszej trasy OMP (Kroki 1–8)',
        headers: ['Kolejność', 'Kryterium', 'Kierunek wygranej', 'Częsta pułapka'],
        rows: [
          ['1', 'Active vs Stale', 'Active pokonuje Stale', 'Graceful Restart utrzymuje Stale przez 12 godz.'],
          ['2', 'Rozwiązanie TLOC i BFD', 'Resolved + BFD `up`', 'Martwy TLOC przegrywa niezależnie od `pref`'],
          ['3', 'Lokalny RIB AD', 'Najniższy AD (`eBGP 20 < OMP 251`)', 'Lokalne łącze boczne bije `pref 999`'],
          ['4', 'OMP `preference`', 'Najwyższa wygrywa (domyślnie `0`)', 'Pokonuje `tloc-preference` i `Origin`'],
          ['5', 'TLOC `tloc-preference`', 'Najwyższa wygrywa (domyślnie `0`)', 'Wspólna dla wszystkich vRoutes na tym TLOC'],
          ['6', 'Origin Code', '`conn > static > eBGP > OSPF > EIGRP > iBGP`', 'Mieszana asymetria DC1 eBGP vs DC2 OSPF'],
          ['7', 'Origin Metric', 'Najniższa wygrywa (tylko ten sam origin)', 'Po cichu łamie ECMP kosztem OSPF'],
          ['8', 'ECMP / Tie-Break', 'Do `ecmp-limit` (domyślnie `4`)', 'Limit zrównany z `send-path-limit`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie oczekują ECMP między DC1-MPLS a DC1-INET, ale DC1-MPLS wygrywa samodzielnie w 100%',
          causes: [
            'Drobna różnica w `tloc-preference` (`101` vs `100`) albo `origin-metric` (`20` vs `25`) po cichu zrywa remis ECMP.'
          ],
          resolution: [
            'Porównaj wszystkie 8 pól obok siebie w `show sdwan omp routes vpn 10 <prefix> detail`, aby wskazać dokładny wiersz rozstrzygający remis.'
          ]
        },
        {
          symptom: 'Zapasowa ścieżka DC o wyższej preferencji nie awansuje, gdy pada łącze WAN głównego DC',
          causes: [
            'TLOC ścieżki zapasowej nie istnieje, został odfiltrowany przez `color restrict` albo również ma `BFD down`.'
          ],
          resolution: [
            'Sprawdź `show sdwan omp tlocs` oraz `show sdwan bfd sessions` dla zapasowego DC, zanim założysz błąd polityki OMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozwiązanie 5 wielościeżkowych scenariuszy OMP ręcznie i w CLI',
        objectives: [
          'Precyzyjnie przewidzieć ścieżki zwycięskie, ECMP i zapasowe przed sprawdzeniem CLI',
          'Wykryć ciche niezgodności atrybutów łamiące ECMP'
        ],
        steps: [
          'Przeanalizuj powyższą tabelę scenariusza z 4 ścieżkami i potwierdź, dlaczego Path 3 (`TLOC-PREF 500`, `connected`) nadal przegrywa z Path 1 i Path 2.',
          'Zmień `TLOC-PREF` dla Path 2 na `99` i przewidź nowy wynik (`Path 1` samodzielnie, `Path 2` jako zapas).',
          'Zweryfikuj oba wyniki w `show sdwan omp routes vpn 10 10.10.200.0/24 detail` oraz `show ip cef vrf 10`.'
        ]
      },
      interviewQA: [
        {
          q: 'W powyższej tabeli 4 ścieżek dlaczego Path 3 (`TLOC-PREF 500`, `connected`) przegrała z Path 1 (`PREF 200`, `TLOC-PREF 100`, `eBGP`)?',
          a: 'B1-B2: Ponieważ `OMP preference` (`200` vs `100`) jest sprawdzane ściśle *przed* `tloc-preference` i `Origin Code`. Szczegóły Senior: Path 3 pozostaje wstępnie przygotowana jako poprawna trasa zapasowa (`R`) dzięki `send-backup-paths`, gotowa do natychmiastowego przejęcia ruchu, jeśli Path 1 i Path 2 utracą BFD.'
        },
        {
          q: 'Dlaczego w analizowanym scenariuszu zarówno Path 1 (`DC1-MPLS`), jak i Path 2 (`DC1-INET`) instalują się w CEF?',
          a: 'B1-B2: Remisują na każdym pojedynczym kroku — od aktywnego statusu aż po metrykę źródłową, a `ecmp-limit` dopuszcza do 4 ścieżek. Szczegóły Senior: Przy równej `weight` (domyślnie `1`) CEF automatycznie wykonuje równokosztowe hashowanie per przepływ przez oba transporty.'
        },
        {
          q: 'Dlaczego Path 4 (`DC1-LTE`, `PREF 200`) jest całkowicie ignorowana mimo najwyższego `OMP preference`?',
          a: 'B1-B2: Ponieważ jej tunel BFD ma stan `down`, więc OMP oznacza ją jako nierozwiązaną. Szczegóły Senior: Krok 2 (TLOC rozwiązany + BFD up) eliminuje martwe tunele jeszcze *przed* porównaniem `preference`, zapobiegając wpadaniu ruchu w czarną dziurę na niedziałającym łączu komórkowym.'
        },
        {
          q: 'Jeśli dwie trasy pochodzące z OSPF remisują w `preference` i `tloc-preference`, a jedna ma metrykę `10`, zaś druga `20`, czy utworzą ECMP?',
          a: 'B1-B2: Nie — samodzielnie wygrywa niższa metryka (`10`). Szczegóły Senior: Porównanie metryk (krok 7) wykonuje się *przed* ECMP; ECMP uruchamia się wyłącznie wtedy, gdy wszystkie atrybuty aż do metryki źródłowej są identyczne.'
        }
      ]
    }
  );
})();
