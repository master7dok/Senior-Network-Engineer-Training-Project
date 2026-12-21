// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory 1 (Multi-Region Fabric, Multicloud OnRamp & High Availability) Localization (12 Topics)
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
    'sdwan-mrf-cloud-ha',
    {
      name: 'Multi-Region Fabric, Multicloud OnRamp і висока доступність',
      summary:
        'Ієрархічна регіональна ізоляція MRF, міграція з плоскої топології до MRF, Cloud OnRamp для SaaS/AWS/Azure/GCP, з’єднання Equinix/Megaport, кворум тривузлового кластера Manager, географічне резервування контролерів (DR), резервування філії з двома граничними вузлами, планове обслуговування без впливу на сервіси та перевірка резервних копій і відновлення.'
    },
    {
      name: 'Multi-Region Fabric, Multicloud OnRamp i wysoka dostępność',
      summary:
        'Hierarchiczna izolacja regionalna MRF, migracja z płaskiej topologii do MRF, Cloud OnRamp dla SaaS/AWS/Azure/GCP, połączenia Equinix/Megaport, kworum trzywęzłowego klastra Manager, redundancja geograficzna kontrolerów (DR), redundancja oddziału z dwoma węzłami brzegowymi, planowana konserwacja bez wpływu na usługi oraz weryfikacja kopii zapasowych i odtwarzania.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-mrf-architecture-regions
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-mrf-architecture-regions',
    {
      title: 'Multi-Region Fabric (MRF) — доступ, ядро, прикордонні маршрутизатори й ізоляція регіонів',
      designBrief:
        'Спроєктуйте глобальну ієрархічну мережу Catalyst SD-WAN за допомогою Multi-Region Fabric (MRF), щоб обмежити масштаб сітки BFD, ізолювати регіональні відмови та спрямовувати міжрегіональний трафік через передбачувані магістралі ядра середньої милі.',
      overview:
        'Плоскі повнозв’язні фабрики SD-WAN досягають експлуатаційних меж, коли тисячі філій будують трансокеанські тунелі IPsec/BFD через нестабільний публічний інтернет. **Multi-Region Fabric (MRF)** розділяє оверлей на три чіткі рівні: **Access Regions** (філії, що з’єднуються лише з локальними прикордонними маршрутизаторами або внутрішньорегіональними концентраторами), **Core Region** (високошвидкісна магістраль середньої милі між регіонами) і **Border Routers**, які з’єднують Access із Core через подвійне сусідство OMP та контрольовану сумаризацію маршрутів.',
      keyConcepts: [
        {
          term: 'Ідентифікатор регіону (`region-id`) і розділення ролей',
          detail:
            'Кожному маршрутизатору Catalyst SD-WAN Edge призначається `region-id` (1–63) і роль: `access` (філія), `core` (магістральний транзит) або `border` (шлюз, що з’єднує один Access Region із Core Region). Маршрутизатори Access ніколи не будують тунелі IPsec/BFD безпосередньо до маршрутизаторів у віддалених Access Regions.'
        },
        {
          term: 'Подвійна участь Border Router',
          detail:
            'Прикордонні маршрутизатори підтримують дві окремі ідентичності оверлею на інтерфейсах WAN: TLOC з боку Access (термінують локальні регіональні філії) і TLOC з боку Core (встановлюють сусідство між регіонами через виділену середню милю або хмарні магістралі провайдерів, як-от Equinix/Megaport/AWS Cloud WAN).'
        },
        {
          term: 'Агрегація префіксів OMP та ізоляція відмов',
          detail:
            'Завдяки сумаризації регіональних префіксів (наприклад, `10.10.0.0/16` для EMEA, `10.20.0.0/16` для AMER) на Border Routers внутрішньорегіональні коливання маршрутів і погіршення стану BFD залишаються локалізованими всередині вихідного Access Region без перевантаження FIB віддалених регіонів чи CPU контролерів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Детермінованість шляхів трафіку',
          detail:
            'Внутрішньорегіональний трафік між філіями залишається всередині локального Access Region (пряма повна сітка або регіональний hub-and-spoke). Міжрегіональний трафік проходить за маршрутом `Source Branch -> Local Border -> Core Region -> Remote Border -> Destination Branch`, усуваючи зайві петлі (hairpinning) і непередбачуваний транзит через інтернет BGP.'
        },
        {
          title: 'Сегрегація кольорів і транспортів',
          detail:
            'Призначайте виділені кольори TLOC для транспортів Core (наприклад, `mpls` або `private1` з увімкненим `restrict`), щоб філії Access ніколи не намагалися спонтанно будувати тунелі з інтерфейсами, призначеними виключно для Core.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Для MRF потрібні Catalyst SD-WAN Controller/Manager 20.9+ та IOS-XE 17.9+ на всіх граничних вузлах Border/Core/Access, що беруть участь у регіонально-орієнтованому OMP. **Ризик:** розгортання одного Border Router на регіон створює жорстке вузьке місце ізоляції; завжди розгортайте резервовані пари Border із ECMP та узгодженими сумарними анонсами.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте резервну копію шаблону `site-list` до впровадження MRF. Якщо міжрегіональна зв’язність погіршиться після ввімкнення фільтрації за `region-id` на контролерах, видаліть атрибут `region-id` з пілотних маршрутизаторів Access і знову ввімкніть плоский анонс маршрутів OMP у межах пілотного `site-list`.'
        }
      ],
      cliTitles: [
        'Налаштування регіону та інтерфейсів MRF Border Router (Simulated evidence)',
        'Перевірка членства в регіонах MRF і міжрегіональних маршрутів OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` повідомляє `role border-router` і `region-id 1`. `show sdwan bfd sessions` підтверджує суворе розділення: філії Access будують тунелі лише до локальних вузлів Region 1 та Border Region 1, тоді як тунелі Core `private1` з’єднуються виключно з віддаленими Border і Core маршрутизаторами.',
      troubleshooting: [
        {
          symptom: 'Філія Access у Region 1 не може досягти префіксів у Region 2, хоча обидва Border повідомляють про стан OMP UP',
          causes: [
            'Відсутня політика Core Region (`region-id 0`) або Border Router не зміг анонсувати агреговані/конкретні префікси з Access у Core.',
            'Невідповідність транспортного `color` або прапорець `restrict` перешкоджає утворенню тунелю Core між Border.'
          ],
          resolution: [
            'Виконайте `show sdwan omp routes advertised vpn 10` на Border Region 1, щоб перевірити, чи передаються префікси Region 1 у Core.',
            'Перегляньте `show sdwan control connections` і переконайтеся, що Core TLOCs мають спільний досяжний колір та сумісні параметри NAT/інкапсуляції.'
          ]
        },
        {
          symptom: 'Високе завантаження CPU та нестабільність тунелів на Border Routers у пікові робочі години',
          causes: [
            'Несумаризовані префікси філій `/24` або `/32` просочуються через Core Region замість регіональних супермереж.',
            'Одна пара Border поглинає весь внутрішньорегіональний трафік концентратора на додаток до міжрегіонального транзиту.'
          ],
          resolution: [
            'Забезпечте сумаризацію префіксів OMP (`10.10.0.0/16`) у політиці керування Border у напрямку до Core.',
            'Відокремте термінацію регіонального hub-and-spoke від міжрегіональних Border Routers при масштабуванні понад 500 майданчиків на регіон.'
          ]
        }
      ],
      labExercise: {
        title: 'Проєктування трирегіональної топології MRF і плану сумаризації',
        objectives: [
          'Розподілити майданчики AMER, EMEA та APAC у окремі MRF Access Regions.',
          'Визначити кольори TLOC для Core Region (`region-id 0`) та розрахувати параметри резервованих пар Border.',
          'Обчислити зменшення кількості тунелів BFD при порівнянні плоскої сітки та MRF для 600 філій.'
        ],
        steps: [
          'Намалюйте Access Regions 1 (AMER), 2 (EMEA) і 3 (APAC) по 200 філій у кожному та по 2 Border Routers на регіон.',
          'Призначте сумарні блоки RFC 1918 (`10.10.0.0/16`, `10.20.0.0/16`, `10.30.0.0/16`) і переконайтеся у відсутності перекриття.',
          'Обчисліть кількість тунелів повної сітки `(600*599/2)` порівняно з кількістю тунелів філії до концентратора/Border у MRF і задокументуйте цілі часу збіжності при перемиканні.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому плоска повнозв’язна топологія SD-WAN перестає надійно масштабуватися у глобальних підприємствах?',
          a: 'B1-B2: Кожен маршрутизатор змушений підтримувати тунелі IPsec і зонди BFD до сотень або тисяч інших маршрутизаторів по всьому світу, що перевантажує CPU та пам’ять. Деталі Senior: Кількість тунелів зростає квадратично (`N*(N-1)/2`). Понад ~300–500 майданчиків із двома транспортами накладні витрати на BFD keepalive, коливання маршрутів площини керування й непередбачувана трансокеанська маршрутизація в публічному інтернеті роблять плоску сітку крихкою. MRF обмежує кожен Access Region локальними вузлами і спрямовує міжрегіональний трафік через детерміновані пари Core Border.'
        },
        {
          q: 'Яка експлуатаційна різниця між регіональним Hub і MRF Border Router?',
          a: 'B1-B2: Hub обробляє трафік усередині регіону, тоді як Border з’єднує Access Region із магістраллю Core для міжрегіонального трафіку. Деталі Senior: Традиційні регіональні концентратори покладаються на складні маніпуляції TLOC і політиками керування, щоб уникнути повної сітки, і часто пропускають префікси глобально. MRF Border нативно бере участь і в Access (`region-id 1-63`), і в Core (`region-id 0`), природно ізолюючи домени BFD, сумаризуючи префікси OMP і застосовуючи політики транзиту середньої милі.'
        },
        {
          q: 'Як забезпечити відмовостійкість при збої Border Router без втрати міжрегіонального трафіку («чорної діри»)?',
          a: 'B1-B2: Завжди розгортайте щонайменше два Border Routers на регіон у різних PoP або зонах доступності. Деталі Senior: Подвійні Border анонсують однакові регіональні сумарні префікси з ECMP (або основним/резервним пріоритетом OMP) в обидва напрямки — Access і Core. Із таймерами BFD, налаштованими на частки секунди або 1–3 секунди на магістралі Core і локальному транспорті, відмова одного Border спричиняє швидку повторну збіжність на вцілілого сусіда без розриву внутрішньорегіональних потоків Access-to-Access.'
        },
        {
          q: 'Що станеться, якщо маршрутизатор Access помилково налаштувати з `region-id 0`?',
          a: 'B1-B2: Він буде сприйматися як частина магістралі Core замість філії. Деталі Senior: Призначення філії до `region-id 0` порушує регіональну ізоляцію, унеможливлює коректне зіставлення політик Access-to-Border і створює ризик розкриття таблиць маршрутизації Core BGP/OMP для філії або збою формування тунелів при застосуванні кольорів із `restrict`. Суворі змінні шаблонів у Catalyst Manager і передкомітна перевірка API повинні жорстко фіксувати `region-id` відповідно до ролі майданчика.'
        }
      ]
    },
    {
      title: 'Multi-Region Fabric (MRF) — dostęp, rdzeń, routery brzegowe i izolacja regionów',
      designBrief:
        'Zaprojektuj globalną hierarchiczną sieć Catalyst SD-WAN za pomocą Multi-Region Fabric (MRF), aby ograniczyć skalę siatki BFD, izolować awarie regionalne i kierować ruch międzyregionalny przez przewidywalne magistrale rdzenia środkowej mili.',
      overview:
        'Płaskie sieci SD-WAN o pełnej siatce osiągają granice operacyjne, gdy tysiące oddziałów zestawiają transoceaniczne tunele IPsec/BFD przez niestabilny publiczny internet. **Multi-Region Fabric (MRF)** dzieli nakładkę na trzy wyraźne warstwy: **Access Regions** (oddziały łączące się wyłącznie z lokalnymi routerami brzegowymi lub koncentratorami wewnątrz regionu), **Core Region** (szybka magistrala środkowej mili między regionami) oraz **Border Routers**, które łączą Access z Core przez podwójne sąsiedztwo OMP i kontrolowaną sumaryzację tras.',
      keyConcepts: [
        {
          term: 'Identyfikator regionu (`region-id`) i rozdział ról',
          detail:
            'Każdy router Catalyst SD-WAN Edge otrzymuje `region-id` (1–63) i rolę: `access` (oddział), `core` (tranzyt szkieletowy) lub `border` (brama łącząca jeden Access Region z Core Region). Routery Access nigdy nie zestawiają tuneli IPsec/BFD bezpośrednio z routerami w zdalnych Access Regions.'
        },
        {
          term: 'Podwójny udział Border Routera',
          detail:
            'Routery brzegowe utrzymują dwie odrębne tożsamości nakładki na interfejsach WAN: TLOC po stronie Access (terminujące lokalne oddziały regionalne) oraz TLOC po stronie Core (zestawiające sąsiedztwo między regionami przez dedykowaną środkową milę lub chmurowe magistrale dostawców, takie jak Equinix/Megaport/AWS Cloud WAN).'
        },
        {
          term: 'Agregacja prefiksów OMP i izolacja awarii',
          detail:
            'Dzięki sumaryzacji prefiksów regionalnych (np. `10.10.0.0/16` dla EMEA, `10.20.0.0/16` dla AMER) na Border Routerach wahania tras wewnątrz regionu i degradacje BFD pozostają uwięzione w macierzystym Access Region bez obciążania tablic FIB zdalnych regionów czy CPU kontrolerów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Determinizm ścieżek ruchu',
          detail:
            'Ruch wewnątrzregionalny między oddziałami pozostaje w lokalnym Access Region (bezpośrednia pełna siatka lub regionalny hub-and-spoke). Ruch międzyregionalny przebiega ścieżką `Source Branch -> Local Border -> Core Region -> Remote Border -> Destination Branch`, eliminując pętle (hairpinning) i nieprzewidywalny tranzyt przez internetowy BGP.'
        },
        {
          title: 'Segregacja kolorów i transportów',
          detail:
            'Przypisz dedykowane kolory TLOC dla transportów Core (np. `mpls` lub `private1` z włączonym `restrict`), aby oddziały Access nigdy nie próbowały oportunistycznie zestawiać tuneli z interfejsami przeznaczonymi wyłącznie dla Core.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'MRF wymaga Catalyst SD-WAN Controller/Manager 20.9+ oraz IOS-XE 17.9+ na wszystkich urządzeniach Border/Core/Access uczestniczących w OMP świadomym regionów. **Ryzyko:** wdrożenie pojedynczego Border Routera na region tworzy twarde wąskie gardło izolacji; zawsze wdrażaj redundantne pary Border z ECMP i zgodnymi rozgłoszeniami sumarycznymi.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zachowaj kopię zapasową szablonu `site-list` sprzed wdrożenia MRF. Jeśli osiągalność międzyregionalna ulegnie degradacji po włączeniu filtrowania według `region-id` na kontrolerach, usuń atrybut `region-id` z pilotażowych routerów Access i ponownie włącz płaskie rozgłaszanie tras OMP w zakresie pilotażowej listy `site-list`.'
        }
      ],
      cliTitles: [
        'Konfiguracja regionu i interfejsów MRF Border Routera (Simulated evidence)',
        'Weryfikacja przynależności do regionów MRF i międzyregionalnych tras OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` zwraca `role border-router` i `region-id 1`. `show sdwan bfd sessions` potwierdza ścisłe rozdzielenie: oddziały Access zestawiają tunele wyłącznie z lokalnymi węzłami Region 1 i Borderami Region 1, natomiast tunele Core `private1` łączą się wyłącznie ze zdalnymi Borderami i routerami Core.',
      troubleshooting: [
        {
          symptom: 'Oddział Access w Region 1 nie osiąga prefiksów w Region 2 mimo stanu OMP UP na obu Borderach',
          causes: [
            'Brak polityki Core Region (`region-id 0`) lub Border Router nie rozgłosił prefiksów zagregowanych/szczegółowych z Access do Core.',
            'Niezgodność transportowego `color` lub flaga `restrict` uniemożliwia zestawienie tunelu Core między Borderami.'
          ],
          resolution: [
            'Uruchom `show sdwan omp routes advertised vpn 10` na Borderze Region 1, aby sprawdzić, czy prefiksy Region 1 są wstrzykiwane do Core.',
            'Sprawdź `show sdwan control connections` i upewnij się, że TLOCi Core współdzielą osiągalny kolor oraz zgodne ustawienia NAT/enkapsulacji.'
          ]
        },
        {
          symptom: 'Wysokie użycie CPU i niestabilność tuneli na Border Routerach w godzinach szczytu biznesowego',
          causes: [
            'Niesumaryzowane prefiksy oddziałów `/24` lub `/32` przedostają się przez Core Region zamiast regionalnych supersieci.',
            'Pojedyncza para Border absorbuje cały wewnątrzregionalny ruch koncentratora oprócz tranzytu międzyregionalnego.'
          ],
          resolution: [
            'Wymuś sumaryzację prefiksów OMP (`10.10.0.0/16`) w polityce sterowania Bordera w stronę Core.',
            'Rozdziel terminację regionalnego hub-and-spoke od międzyregionalnych Border Routerów przy skalowaniu powyżej 500 lokalizacji na region.'
          ]
        }
      ],
      labExercise: {
        title: 'Projekt trójregionalnej topologii MRF i planu sumaryzacji',
        objectives: [
          'Przyporządkować lokalizacje AMER, EMEA i APAC do odrębnych MRF Access Regions.',
          'Określić kolory TLOC dla Core Region (`region-id 0`) i zwymiarować redundantne pary Border.',
          'Obliczyć redukcję liczby tuneli BFD przy porównaniu płaskiej siatki z MRF dla 600 oddziałów.'
        ],
        steps: [
          'Rozrysuj Access Regions 1 (AMER), 2 (EMEA) i 3 (APAC) po 200 oddziałów w każdym oraz po 2 Border Routery na region.',
          'Przypisz bloki sumaryczne RFC 1918 (`10.10.0.0/16`, `10.20.0.0/16`, `10.30.0.0/16`) i zweryfikuj brak nakładania się adresacji.',
          'Oblicz liczbę tuneli pełnej siatki `(600*599/2)` względem liczby tuneli oddział–koncentrator/Border w MRF i udokumentuj docelowe czasy zbieżności przy przełączeniu.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego płaska topologia SD-WAN o pełnej siatce przestaje skalować się niezawodnie w globalnych przedsiębiorstwach?',
          a: 'B1-B2: Każdy router musi utrzymywać tunele IPsec i sondy BFD do setek lub tysięcy innych routerów na świecie, co przeciąża CPU i pamięć. Szczegóły Senior: Liczba tuneli rośnie kwadratowo (`N*(N-1)/2`). Powyżej ~300–500 lokalizacji z dwoma transportami narzut keepalive BFD, wahania tras w płaszczyźnie sterowania i nieprzewidywalny routing transoceaniczny w publicznym internecie czynią pełną siatkę kruchą. MRF ogranicza każdy Access Region do lokalnych sąsiadów i kieruje ruch międzyregionalny przez deterministyczne pary Core Border.'
        },
        {
          q: 'Jaka jest operacyjna różnica między regionalnym Hubem a MRF Border Routerem?',
          a: 'B1-B2: Hub obsługuje ruch wewnątrz regionu, podczas gdy Border łączy Access Region ze szkieletem Core dla ruchu międzyregionalnego. Szczegóły Senior: Tradycyjne koncentratory regionalne polegają na złożonych manipulacjach TLOC i politykami sterowania, aby uniknąć pełnej siatki, i często przepuszczają prefiksy globalnie. MRF Border natywnie uczestniczy zarówno w Access (`region-id 1-63`), jak i w Core (`region-id 0`), naturalnie izolując domeny BFD, sumaryzując prefiksy OMP i egzekwując polityki tranzytu środkowej mili.'
        },
        {
          q: 'Jak obsłużyć awarię Border Routera bez tworzenia czarnej dziury dla ruchu międzyregionalnego?',
          a: 'B1-B2: Zawsze wdrażaj co najmniej dwa Border Routery na region w osobnych PoP lub strefach dostępności. Szczegóły Senior: Podwójne Bordery rozgłaszają te same regionalne prefiksy sumaryczne z ECMP (lub podstawową/zapasową preferencją OMP) w stronę Access i Core. Z timerami BFD dostrojonymi do ułamków sekundy lub 1–3 sekund na szkielecie Core i lokalnym transporcie awaria jednego Bordera wywołuje szybką rekonwergencję na ocalałego sąsiada bez zrywania przepływów wewnątrzregionalnych Access-to-Access.'
        },
        {
          q: 'Co się stanie, jeśli router Access zostanie omyłkowo skonfigurowany z `region-id 0`?',
          a: 'B1-B2: Zostanie potraktowany jako część szkieletu Core zamiast oddziału. Szczegóły Senior: Przypisanie oddziału do `region-id 0` łamie izolację regionalną, uniemożliwia poprawne dopasowanie polityk Access-to-Border i grozi ujawnieniem oddziałowi tablic tras Core BGP/OMP lub brakiem zestawienia tuneli przy wymuszonych kolorach `restrict`. Ścisłe zmienne szablonów w Catalyst Manager i walidacja API przed zatwierdzeniem muszą blokować `region-id` zgodnie z rolą lokalizacji.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-mrf-migration-flat
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-mrf-migration-flat',
    {
      title: 'Безпечна міграція плоскої повнозв’язної SD-WAN до Multi-Region Fabric',
      designBrief:
        'Сплануйте перехід без простою з наявної плоскої повнозв’язної мережі Catalyst SD-WAN до Multi-Region Fabric (MRF) через паралельне підключення прикордонних вузлів, додаткові ідентифікатори регіонів і поетапну перевірку хвиль.',
      overview:
        'Переведення активної глобальної плоскої сітки SD-WAN на MRF за один раз спричиняє миттєві розриви тунелів і міжрегіональні «чорні діри». Безпечна міграція відбувається за **схемою поетапної підготовки без переривання сервісу**: спершу розгортають Border Routers у подвійному режимі, вмикають **сумісність MRF / додаткові регіони** на контролерах, переносять майданчики хвилями по одному регіону зі збереженням зв’язності з іще не перенесеними плоскими вузлами, і лише після 100% перевірки хвиль виводять з експлуатації старі політики повної сітки.',
      keyConcepts: [
        {
          term: 'Сумісність `Region-None` під час переходу',
          detail:
            'Під час міграції ще не перенесені маршрутизатори належать до `default/no-region` (плоска фабрика). Контролери й надалі дозволяють Border Routers передавати OMP і трафік даних між `region-id 1..N` та не перенесеними плоскими майданчиками до завершення фінальної хвилі.'
        },
        {
          term: 'Розгортання передусім прикордонних вузлів (Border-First)',
          detail:
            'Завжди підключайте й обкатуйте пари Core/Border з активними каналами середньої милі та синтетичними зондами трафіку *до того*, як призначити `region-id` хоча б одному маршрутизатору філії.'
        },
        {
          term: 'Поетапна заміна політик керування',
          detail:
            'Паралельно замінюйте глобальні плоскі політики hub-and-spoke політиками з прив’язкою до регіону (`region-list`). Перевірте `omp routes received` на пілотній хвилі з 3 майданчиків перед перенесенням регіональних штаб-квартир.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця послідовності хвиль',
          detail:
            'Рекомендований порядок: Wave 0 (оновлення Controllers/Manager + запуск Border/Core) -> Wave 1 (невеликі пілотні майданчики Access у Region 1) -> Wave 2 (решта майданчиків Region 1) -> Wave 3 (Region 2 і 3) -> Wave 4 (виведення з експлуатації політик плоскої сітки).'
        },
        {
          title: 'Запобіжники проти асиметричної маршрутизації',
          detail:
            'Коли перенесені майданчики Region 1 спілкуються з іще не перенесеними майданчиками Region 2, вихідний трафік може йти через Border Region 1, а зворотний — через старий прямий плоский тунель за неузгодженого пріоритету маршрутів. Узгодьте OMP preference так, щоб обидва напрямки віддавали перевагу шляху через Border.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Усі Controllers (vSmart), Validators (vBond) та Manager (vManage) повинні бути оновлені до цільового випуску з підтримкою MRF до початку міграції граничних вузлів. **Ризик:** глобальне ввімкнення `enable-region` без попередньо підготовленої досяжності TLOC на Border миттєво обірве міжрегіональні site-to-site VPN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо хвиля не проходить димові тести (джитер VoIP, затримка ERP, доступність SaaS), відкотіть шаблон пристроїв лише для `site-list` цієї хвилі, щоб прибрати `region-id`. Не перенесені майданчики та попередні хвилі залишаються повністю недоторканими.'
        }
      ],
      cliTitles: [
        'Передміграційний аудит готовності плоскої мережі до MRF (Simulated evidence)',
        'Призначення регіону пілотній хвилі та перевірка після перемикання (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): після призначення `region-id 1` пілотному майданчику 1015 показник `show sdwan bfd summary` знижується зі 180+ сеансів повної сітки до менш ніж 10 (лише локальні Border/концентратори Region 1). Перевірка `ping` з `10.10.15.1` до ще не перенесеного плоского майданчика `10.20.99.1` успішно проходить через Border Router Region 1.',
      troubleshooting: [
        {
          symptom: 'Пілотний майданчик втрачає зв’язок із ЦОД, розміщеним у ще не перенесеному регіоні',
          causes: [
            'Політика керування відкинула маршрути з `region-id none` (типові плоскі майданчики), коли було застосовано нову політику `region-list`.',
            'Міжмережевий екран ЦОД бачить трафік, що надходить з IP-адреси Border Router або через неочікуваний шлях NAT/кольору.'
          ],
          resolution: [
            'Тимчасово дозвольте маршрути `region-id 0` / default-region у напрямку до Border Routers у перехідній політиці керування.',
            'Перевірте журнали міжмережевого екрана ЦОД і TLOC наступного переходу OMP командою `show sdwan omp routes vpn 10 10.99.0.0/16 detail`.'
          ]
        },
        {
          symptom: 'Якість голосу погіршується через гак (hairpinning) крізь віддалений старий концентратор під час переходу',
          causes: [
            'Змішані пріоритети маршрутів, де Border Region 1 анонсує сумарний префікс із нижчим пріоритетом, ніж конкретний `/24` старого плоского концентратора.'
          ],
          resolution: [
            'Задайте явно вищий OMP preference на Border Region 1 для міжрегіонального трафіку на період співіснування.',
            'Використовуйте `traceroute vpn 10` з обох кінцевих точок для підтвердження симетричного проходження Border-to-Core.'
          ]
        }
      ],
      labExercise: {
        title: 'Складання інструкції переходу з плоскої топології на MRF у 4 хвилі',
        objectives: [
          'Визначити критерії входу та виходу для хвиль Wave 0–Wave 4.',
          'Створити контрольний список перевірки пілотної хвилі, включно з перевірками BFD, OMP і голосових SLA.',
          'Описати 15-хвилинну процедуру відкату, обмежену однією хвилею.'
        ],
        steps: [
          'Задокументуйте передумови Wave 0 для Controller/Border, включно з узгодженістю версій і резервними копіями політик керування.',
          'Перелічіть 5 точних команд перевірки `show sdwan`, які мають пройти перед переходом від Wave 1 (пілот) до Wave 2.',
          'Вкажіть точні кроки повернення шаблону `site-list`, якщо міжрегіональні втрати пакетів перевищують 0.5%.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому ніколи не варто переводити всі глобальні філії на MRF за одне вікно обслуговування?',
          a: 'B1-B2: Одночасна зміна топології по всьому світу робить відкат повільним і створює ризик глобального простою через помилку в політиці. Деталі Senior: Перехід на MRF докорінно змінює розпізнавання наступного переходу OMP і граф сусідства BFD. Поетапна міграція — спершу контролери, обкатка Border, потім пілотні хвилі по 3 майданчики — обмежує зону впливу, дає змогу перевірити співіснування з плоскими майданчиками без асиметрії та емпірично виміряти зниження навантаження BFD/CPU до перенесення ключових офісів.'
        },
        {
          q: 'Як фабрика передає трафік між перенесеною філією MRF та ще не перенесеною плоскою філією?',
          a: 'B1-B2: Border Router працює мостом між новим регіоном і старою плоскою мережею, доки всі майданчики не будуть перенесені. Деталі Senior: Не перенесені майданчики залишаються в домені за замовчуванням (`no-region`). Перехідні політики керування на vSmart дозволяють Border Router обмінюватися маршрутами OMP між Access Region і попередньою плоскою сіткою, забезпечуючи безперервність роботи протягом усіх хвиль міграції.'
        },
        {
          q: 'Яка найпоширеніша причина асиметричної маршрутизації під час міграції з плоскої сітки на MRF?',
          a: 'B1-B2: Одна сторона користується новим шляхом через Border, а інша досі йде старим прямим тунелем. Деталі Senior: Більш специфічні маршрути `/24`, анонсовані старими плоскими вузлами, переважають ширші регіональні сумарні префікси `/16` від Border Routers за правилом найдовшого збігу префікса. Щоб уникнути петель і відкидання на stateful-екранах, підтримуйте однакову специфічність префіксів під час співіснування або налаштуйте точну область дії політик керування OMP для кожного `site-list`.'
        },
        {
          q: 'Які показники телеметрії доводять успіх міграції до MRF перед видаленням старих політик?',
          a: 'B1-B2: Нижче навантаження CPU/пам’яті на філіях, значно менше сеансів BFD, стабільна затримка й відсутність втрат бізнес-трафіку. Деталі Senior: Зафіксуйте показники до й після міграції: кількість сеансів `show sdwan bfd summary`, розмір OMP RIB і CPU контролерів, завантаження інтерфейсів Border, втрати пакетів і джитер AAR на міжрегіональних SLA та оцінки роботи застосунків (M365/ERP) протягом повного 7-денного бізнес-циклу перед видаленням політик плоскої сітки.'
        }
      ]
    },
    {
      title: 'Bezpieczna migracja płaskiej SD-WAN o pełnej siatce do Multi-Region Fabric',
      designBrief:
        'Zaplanuj przejście bez przestoju z istniejącej płaskiej pełnej siatki Catalyst SD-WAN do Multi-Region Fabric (MRF) przez równoległe przyłączanie węzłów brzegowych, dodatkowe identyfikatory regionów i etapową weryfikację fal.',
      overview:
        'Przekształcenie aktywnej globalnej pełnej siatki SD-WAN w MRF w trakcie jednego okna przełączenia powoduje natychmiastowe zrywanie tuneli i międzyregionalne czarne dziury. Bezpieczna migracja przebiega według **wzorca bezprzerwowego wdrażania etapowego**: najpierw wdraża się Border Routery w trybie podwójnym, włącza **zgodność MRF / regiony dodatkowe** na kontrolerach, przenosi lokalizacje falami po jednym regionie przy zachowaniu osiągalności niezmigrowanych węzłów płaskich i wycofuje stare polityki pełnej siatki dopiero po 100% weryfikacji fal.',
      keyConcepts: [
        {
          term: 'Interoperacyjność `Region-None` podczas migracji',
          detail:
            'W trakcie migracji niezmigrowane routery należą do `default/no-region` (płaski fabric). Kontrolery nadal pozwalają Border Routerom zestawiać most między `region-id 1..N` a niezmigrowanymi lokalizacjami płaskimi dla OMP i ruchu danych aż do zakończenia ostatniej fali.'
        },
        {
          term: 'Wdrożenie zaczynające się od Borderów (Border-First)',
          detail:
            'Zawsze przyłączaj i wygrzewaj pary Core/Border z aktywnymi łączami środkowej mili i syntetycznymi sondami ruchu *zanim* przypiszesz `region-id` jakiemukolwiek routerowi oddziału.'
        },
        {
          term: 'Etapowa zamiana polityk sterowania',
          detail:
            'Zastępuj globalne płaskie polityki hub-and-spoke politykami przypisanymi do regionów (`region-list`) równolegle. Zweryfikuj `omp routes received` na fali pilotażowej złożonej z 3 lokalizacji przed dotknięciem central regionalnych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz kolejności fal',
          detail:
            'Zalecana kolejność: Wave 0 (aktualizacja Controllers/Manager + uruchomienie Border/Core) -> Wave 1 (małe pilotażowe lokalizacje Access w Region 1) -> Wave 2 (pozostałe lokalizacje Region 1) -> Wave 3 (Region 2 i 3) -> Wave 4 (wycofanie polityk płaskiej pełnej siatki).'
        },
        {
          title: 'Zabezpieczenia przed routingiem asymetrycznym',
          detail:
            'Gdy zmigrowane lokalizacje Region 1 rozmawiają z niezmigrowanymi lokalizacjami Region 2, ruch wychodzący może przechodzić przez Border Region 1, a powrotny wracać starym tunelem płaskim przy niespójnej preferencji tras. Wyrównaj preferencję OMP tak, aby oba kierunki preferowały ścieżkę przez Border.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wszystkie Controllers (vSmart), Validators (vBond) i Manager (vManage) muszą zostać zaktualizowane do docelowego wydania obsługującego MRF przed migracją urządzeń brzegowych. **Ryzyko:** globalne zastosowanie `enable-region` bez wcześniej przygotowanej osiągalności TLOC Bordera natychmiast zrywa międzyregionalne połączenia VPN site-to-site.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Jeśli fala nie przejdzie testów dymnych (jitter VoIP, opóźnienie ERP, osiągalność SaaS), wycofaj szablon urządzeń wyłącznie dla `site-list` tej fali, aby usunąć `region-id`. Niezmigrowane lokalizacje i wcześniejsze fale pozostają całkowicie nienaruszone.'
        }
      ],
      cliTitles: [
        'Przedmigracyjny audyt gotowości sieci płaskiej do MRF (Simulated evidence)',
        'Przypisanie regionu dla fali pilotażowej i walidacja po przełączeniu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): po przypisaniu `region-id 1` do pilotażowej lokalizacji 1015 wynik `show sdwan bfd summary` spada ze 180+ sesji pełnej siatki do poniżej 10 (wyłącznie lokalne Bordery/koncentratory Region 1). Polecenie `ping` z `10.10.15.1` do niezmigrowanej płaskiej lokalizacji `10.20.99.1` przechodzi poprawnie przez Border Router Region 1.',
      troubleshooting: [
        {
          symptom: 'Lokalizacja pilotażowa traci łączność z centrum danych w niezmigrowanym regionie',
          causes: [
            'Polityka sterowania odrzuciła trasy z `region-id none` (domyślne lokalizacje płaskie) po podpięciu nowej polityki `region-list`.',
            'Zapora w centrum danych widzi ruch nadchodzący z adresu IP Border Routera lub nieoczekiwanej ścieżki NAT/koloru.'
          ],
          resolution: [
            'Tymczasowo zezwól na trasy `region-id 0` / default-region w kierunku Border Routerów w przejściowej polityce sterowania.',
            'Sprawdź logi zapory w centrum danych oraz TLOC kolejnego skoku OMP za pomocą `show sdwan omp routes vpn 10 10.99.0.0/16 detail`.'
          ]
        },
        {
          symptom: 'Jakość głosu spada z powodu objazdu (hairpinning) przez odległy stary koncentrator w trakcie przejścia',
          causes: [
            'Mieszane preferencje tras, gdzie Border Region 1 rozgłasza sumaryzację z niższą preferencją niż szczegółowe `/24` ze starego płaskiego koncentratora.'
          ],
          resolution: [
            'Zastosuj jawnie wyższą preferencję OMP na Borderze Region 1 dla ruchu międzyregionalnego na czas współistnienia.',
            'Użyj `traceroute vpn 10` z obu końców, aby potwierdzić symetryczny przebieg ścieżką Border-to-Core.'
          ]
        }
      ],
      labExercise: {
        title: 'Budowa 4-falowego planu przełączenia z płaskiej sieci do MRF',
        objectives: [
          'Określić bramki wejścia i wyjścia dla fal Wave 0–Wave 4.',
          'Utworzyć listę kontrolną walidacji pilotażowej obejmującą testy BFD, OMP i SLA głosu.',
          'Napisać 15-minutową procedurę wycofania zmian ograniczoną do jednej fali.'
        ],
        steps: [
          'Udokumentuj wymagania wstępne Wave 0 dla Controller/Border, w tym spójność wersji i kopie zapasowe polityk sterowania.',
          'Wypisz 5 dokładnych poleceń weryfikacyjnych `show sdwan`, które muszą zakończyć się sukcesem przed awansem z Wave 1 (pilotaż) do Wave 2.',
          'Określ dokładne kroki przywrócenia szablonu `site-list`, jeśli międzyregionalna utrata pakietów przekroczy 0.5%.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego nigdy nie należy migrować wszystkich globalnych oddziałów do MRF w jednym oknie serwisowym?',
          a: 'B1-B2: Jednoczesna zmiana topologii na całym świecie wydłuża wycofanie zmian i grozi globalną awarią przy błędzie w polityce. Szczegóły Senior: Przejście do MRF zasadniczo zmienia rozwiązywanie kolejnego skoku OMP oraz graf sąsiedztw BFD. Migracja etapowa — najpierw kontrolery, wygrzanie Borderów, potem 3-lokalizacyjne fale pilotażowe — ogranicza promień rażenia, pozwala zweryfikować współistnienie z płaskimi lokalizacjami bez routingu asymetrycznego i empirycznie zmierzyć redukcję BFD/CPU przed przełączeniem flagowych biur.'
        },
        {
          q: 'Jak fabric obsługuje ruch między zmigrowanym oddziałem MRF a niezmigrowanym oddziałem płaskim?',
          a: 'B1-B2: Border Router pełni funkcję mostu między nowym regionem a starą siecią płaską do czasu migracji wszystkich lokalizacji. Szczegóły Senior: Niezmigrowane lokalizacje pozostają w domenie domyślnej (`no-region`). Przejściowe polityki sterowania na vSmart umożliwiają Border Routerowi wymianę tras OMP między Access Region a starszą płaską siatką, gwarantując ciągłość usług przez wszystkie fale migracji.'
        },
        {
          q: 'Jaka jest najczęstsza przyczyna routingu asymetrycznego podczas migracji z płaskiej siatki do MRF?',
          a: 'B1-B2: Jedna strona korzysta z nowej ścieżki przez Border, podczas gdy druga nadal używa starego bezpośredniego tunelu. Szczegóły Senior: Bardziej szczegółowe trasy `/24` rozgłaszane przez starsze płaskie lokalizacje wygrywają na mocy najdłuższego dopasowania prefiksu z szerszymi sumaryzacjami regionalnymi `/16` z Border Routerów. Aby uniknąć pętli i odrzuceń na stanowych zaporach, zachowaj spójną szczegółowość prefiksów w trakcie współistnienia lub precyzyjnie ograniczaj zakres polityk sterowania OMP per `site-list`.'
        },
        {
          q: 'Które metryki telemetrii dowodzą sukcesu migracji z płaskiej sieci do MRF przed usunięciem starych polityk?',
          a: 'B1-B2: Niższe obciążenie CPU/pamięci oddziałów, znacznie mniej sesji BFD, stabilne opóźnienia i zero utraconego ruchu biznesowego. Szczegóły Senior: Zbierz linie bazowe sprzed i po migracji dla liczby sesji `show sdwan bfd summary`, rozmiaru OMP RIB i CPU kontrolerów, obciążenia interfejsów Borderów, utraty pakietów/jittera AAR na międzyregionalnych SLA oraz wskaźników jakości aplikacji (M365/ERP) przez pełny 7-dniowy cykl biznesowy przed usunięciem polityk płaskiej siatki.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-cloud-onramp-saas
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cloud-onramp-saas',
    {
      title: 'Cloud OnRamp for SaaS — зондування M365/Google/Salesforce, телеметрія й вибір DIA або концентратора',
      designBrief:
        'Оптимізуйте продуктивність застосунків SaaS (Microsoft 365, Google Workspace, Salesforce) у філіях по всьому світу за допомогою зондування Cloud OnRamp, оцінювання vQoE і передбачуваного вибору виходу через DIA, регіональний концентратор чи SSE.',
      overview:
        'Зворотна маршрутизація хмарного трафіку SaaS (Microsoft 365, Zoom, Salesforce) через MPLS до центрального ЦОД збільшує затримку, перевантажує міжмережеві екрани ЦОД і погіршує користувацький досвід. **Cloud OnRamp for SaaS** безперервно вимірює HTTP/HTTPS RTT і втрату пакетів від філій та призначених Cloud Gateways безпосередньо до кінцевих точок SaaS, обчислюючи оцінку **vQoE** (0–10), щоб граничний вузол SD-WAN автоматично спрямовував трафік через найкращий канал Direct Internet Access (DIA) або перемикався на регіональний концентратор.',
      keyConcepts: [
        {
          term: 'Оцінка vQoE та механіка зондування',
          detail:
            'Граничні вузли кожні кілька секунд надсилають легкі синтетичні HTTPS-зонди (`GET`/`HEAD`) через кожен придатний транспорт DIA (та опційно через регіональний Gateway/SIG). Manager обчислює комплексну оцінку vQoE на основі RTT і втрати пакетів для вибору найкращого шляху виходу.'
        },
        {
          term: 'Динамічна телеметрія Microsoft 365',
          detail:
            'Окрім синтетичного зондування, Manager інтегрується з **Microsoft 365 REST Web Service**, щоб у реальному часі отримувати актуальні URL/IP кінцевих точок і зворотний зв’язок Informed Network Routing (INR), класифікуючи трафік на категорії Optimize, Allow та Default.'
        },
        {
          term: 'Вибір між DIA та резервним переходом на регіональний концентратор',
          detail:
            'Філії зі здоровими двома широкосмуговими каналами використовують локальний DIA для мінімальної затримки. Майданчики з одним каналом або проблемним провайдером (наприклад, сільський LTE) налаштовують **Gateway site** (регіональний концентратор із пірингом Tier-1 ISP) як автоматичний резерв, коли локальний vQoE падає нижче порога.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вимоги до NAT і stateful-міжмережевого екрана',
          detail:
            'Вихід DIA вимагає інтерфейсного NAT (`ip nat outside`) на транспортних інтерфейсах WAN та інспекції zone-based firewall (або тунелю SSE). Переконайтеся, що вихідний трафік зондування з VPN 0 / сервісного VPN дозволений без втручання captive-порталу чи агресивного розшифрування SSL.'
        },
        {
          title: 'Узгодження геолокації DNS',
          detail:
            'Якщо філія використовує централізований DNS-сервер ЦОД, CDN-мережі SaaS можуть повертати IP-адреси поблизу ЦОД замість філії, зводячи нанівець виграш затримки від DIA. Увімкніть локальний split-DNS або EDNS Client Subnet для доменів SaaS категорії Optimize.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'На граничних вузлах SD-WAN має бути ввімкнений і оновлений Deep Packet Inspection (DPI / NBAR2) для точної класифікації потоків SaaS. **Ризик:** пропускання синтетичних зондів SaaS через проксі з агресивним розшифруванням SSL спотворює оцінки vQoE і спричиняє постійні перемикання шляхів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо локальний вихід SaaS спричиняє несподівані помилки автентифікації застосунку (наприклад, невідповідність списку дозволених IP у Conditional Access для M365), вимкніть групу застосунків SaaS у політиці Cloud OnRamp у Manager, щоб миттєво повернути потоки на централізований концентратор / MPLS.'
        }
      ],
      cliTitles: [
        'Перевірка виходу Cloud OnRamp SaaS і показників vQoE (Simulated evidence)',
        'Перевірка NAT і класифікації DPI для виходу SaaS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan cloudexpress applications` показує спрямування `office365` через `local` (`vQoE: 9.2`, 18ms RTT), тоді як `salesforce` динамічно перемикається на `gateway` (`10.10.0.100`), оскільки затримка локального ISP до PoP Salesforce погіршилася.',
      troubleshooting: [
        {
          symptom: 'Cloud OnRamp завжди обирає регіональний Gateway, хоча локальний інтернет DIA працює нормально',
          causes: [
            'Синтетичний HTTPS-зонд заблоковано локальним міжмережевим екраном/IPS або captive-порталом вищого ISP.',
            'На інтерфейсі WAN відсутній NAT overload або сервісний VPN не має розпізнавання DNS для доменів SaaS.'
          ],
          resolution: [
            'Переконайтеся, що `show sdwan cloudexpress exits` підтверджує статус `UP` локального виходу з дійсною публічною/NAT IP-адресою.',
            'Перевірте пряму досяжність зондів і версію пакета сигнатур DPI/NBAR (`show sdwan app-fwd dpi summary`).'
          ]
        },
        {
          symptom: 'Користувачі стикаються з блокуванням входу до Microsoft 365 або циклами MFA після ввімкнення локального виходу DIA',
          causes: [
            'Списки дозволених IP у Azure AD / Entra ID Conditional Access дозволяють лише вихідні IP-адреси центрального ЦОД.',
            'Роздільна маршрутизація надсилає трафік автентифікації через ЦОД, а трафік даних — через локальний DIA, порушуючи узгодженість сеансу.'
          ],
          resolution: [
            'Додайте публічні вихідні IP філій (або статичні вихідні IP SSE) до Named Locations в Entra ID до перемикання.',
            'Спрямовуйте кінцеві точки M365 Optimize через DIA, залишаючи Default/стару корпоративну автентифікацію прив’язаною до сталого виходу за потреби.'
          ]
        }
      ],
      labExercise: {
        title: 'Проєктування політики виходу SaaS із подвійним DIA та регіональним концентратором',
        objectives: [
          'Класифікувати трафік M365 на категорії Optimize, Allow і Default.',
          'Налаштувати порядок вибору основного DIA, вторинного DIA та резервного регіонального концентратора.',
          'Задокументувати передумови Conditional Access і DNS.'
        ],
        steps: [
          'Прив’яжіть вихідні інтерфейси філії (`biz-internet`, `public-internet`) і призначте документаційні IP-адреси пулу NAT з RFC 5737.',
          'Визначте критерії збою vQoE (наприклад, >150ms RTT або >2% втрат), що запускають перемикання на Hub Gateway `10.10.0.100`.',
          'Складіть перелік передміграційних перевірок для Entra ID Named Locations і локального розпізнавання DNS.'
        ]
      },
      interviewQA: [
        {
          q: 'Як Cloud OnRamp for SaaS вирішує, чи спрямовувати Microsoft 365 через локальний DIA, чи повертати до концентратора?',
          a: 'B1-B2: Він перевіряє затримку та втрату пакетів до Microsoft 365 як з інтернет-каналів філії, так і з концентратора, обираючи найкращий бал. Деталі Senior: Граничні вузли обчислюють комплексну оцінку vQoE (0–10) за допомогою синтетичних HTTPS-зондів (і за потреби телеметрії M365 Informed Network Routing). Якщо локальний DIA відповідає SLA, трафік виходить напряму; якщо погіршення каналу підвищує RTT або втрати, потоки автоматично переходять на другий ISP чи призначений Regional Hub Gateway.'
        },
        {
          q: 'Чому централізація DNS може звести нанівець переваги Cloud OnRamp for SaaS?',
          a: 'B1-B2: Провайдер SaaS бачить розташування DNS центрального ЦОД і спрямовує користувачів філії на віддалений сервер. Деталі Senior: CDN-мережі SaaS використовують GeoDNS для прив’язки користувачів до найближчого Front Door PoP. Якщо лондонська філія розпізнає `outlook.office365.com` через DNS-резолвер у Нью-Йорку без EDNS Client Subnet, трафік вийде локально в Лондоні, але потім усе одно піде через Атлантику до серверів США. Використовуйте локальне пересилання DNS або регіоналізовані резолвери.'
        },
        {
          q: 'Яка прогалина безпеки виникає при ввімкненні DIA для SaaS і як провідні архітектори її закривають?',
          a: 'B1-B2: Трафік оминає центральний міжмережевий екран ЦОД, тому захист потрібен на філії або в хмарі. Деталі Senior: Поєднуйте Cloud OnRamp або з убудованим SD-WAN Zone-Based Firewall/IPS (для довіреного обходу Optimize SaaS), або з автоматизованою інтеграцією IPsec/GRE до Cloud Security (Cisco Umbrella/Secure Access, Zscaler, Palo Alto Prisma) для повної інспекції TLS на інтернет-трафіку категорій Allow/Default.'
        },
        {
          q: 'Як запобігти ситуації, коли зондування Cloud OnRamp викликає постійне перемикання шляхів під час незначного джитера ISP?',
          a: 'B1-B2: Налаштуйте пороги зондування й гістерезис, щоб короткочасні сплески не перекидали шляхи туди-сюди. Деталі Senior: Задайте реалістичні пороги різниці vQoE, збільште вікно утримання/пригнічення (hold-down/dampening) перед поверненням на відновлений основний канал і переконайтеся, що зонди вимірюють ту саму чергу QoS / шлях ISP, яким іде реальний користувацький трафік SaaS.'
        }
      ]
    },
    {
      title: 'Cloud OnRamp for SaaS — sondowanie M365/Google/Salesforce, telemetria i wybór DIA lub koncentratora',
      designBrief:
        'Zoptymalizuj wydajność aplikacji SaaS (Microsoft 365, Google Workspace, Salesforce) w oddziałach na całym świecie za pomocą sondowania Cloud OnRamp, oceny vQoE i przewidywalnego wyboru wyjścia przez DIA, koncentrator regionalny lub SSE.',
      overview:
        'Kierowanie chmurowego ruchu SaaS (Microsoft 365, Zoom, Salesforce) z powrotem przez MPLS do centralnego centrum danych zwiększa opóźnienia, przeciąża zapory w DC i psuje komfort pracy użytkowników. **Cloud OnRamp for SaaS** nieustannie mierzy HTTP/HTTPS RTT i utratę pakietów z oddziałów oraz wyznaczonych Cloud Gateways bezpośrednio do punktów końcowych SaaS, wyliczając ocenę **vQoE** (0–10), dzięki czemu brzeg SD-WAN automatycznie kieruje ruch najlepszym łączem Direct Internet Access (DIA) lub przełącza go awaryjnie na koncentrator regionalny.',
      keyConcepts: [
        {
          term: 'Ocena vQoE i mechanika sondowania',
          detail:
            'Urządzenia brzegowe wysyłają co kilka sekund lekkie syntetyczne sondy HTTPS (`GET`/`HEAD`) przez każdy kwalifikujący się transport DIA (oraz opcjonalnie przez regionalny Gateway/SIG). Manager wylicza złożony wynik vQoE na podstawie RTT i utraty pakietów, aby wybrać zwycięską ścieżkę wyjścia.'
        },
        {
          term: 'Dynamiczna telemetria Microsoft 365',
          detail:
            'Poza syntetycznym sondowaniem Manager integruje się z **Microsoft 365 REST Web Service**, aby w czasie rzeczywistym pobierać aktualne adresy URL/IP punktów końcowych oraz informacje zwrotne Informed Network Routing (INR), klasyfikując ruch do kategorii Optimize, Allow i Default.'
        },
        {
          term: 'Wybór między DIA a przełączeniem awaryjnym na koncentrator regionalny',
          detail:
            'Oddziały ze zdrowymi dwoma łączami szerokopasmowymi korzystają z lokalnego DIA dla najniższego opóźnienia. Lokalizacje z jednym łączem lub słabym ISP (np. wiejskie LTE) konfigurują **Gateway site** (koncentrator regionalny z peeringiem Tier-1 ISP) jako automatyczny zapas, gdy lokalny vQoE spadnie poniżej progu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymagania wobec NAT i zapory stanowej',
          detail:
            'Wyjście DIA wymaga NAT na interfejsie (`ip nat outside`) na transportowych interfejsach WAN oraz inspekcji zone-based firewall (lub tunelu SSE). Upewnij się, że ruch wychodzący sond z VPN 0 / usługowego VPN jest przepuszczany bez ingerencji portalu przechwytującego (captive portal) ani agresywnego deszyfrowania SSL.'
        },
        {
          title: 'Zgodność geolokalizacji DNS',
          detail:
            'Jeśli oddział używa centralnego serwera DNS w DC, sieci CDN SaaS mogą zwracać adresy IP z okolic DC zamiast oddziału, niwecząc zysk opóźnienia z DIA. Włącz lokalny split-DNS lub EDNS Client Subnet dla domen SaaS z kategorii Optimize.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Deep Packet Inspection (DPI / NBAR2) musi być włączony i aktualny na urządzeniach brzegowych SD-WAN, aby poprawnie klasyfikować przepływy SaaS. **Ryzyko:** kierowanie syntetycznych sond SaaS przez proxy agresywnie deszyfrujące SSL zniekształca wyniki vQoE i powoduje ciągłe przełączanie ścieżek.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Jeśli lokalne wyjście SaaS wywoła nieoczekiwane problemy z uwierzytelnianiem aplikacji (np. niezgodność listy dozwolonych IP w Conditional Access dla M365), wyłącz grupę aplikacji SaaS w polityce Cloud OnRamp w Managerze, aby natychmiast cofnąć przepływy na centralny koncentrator / MPLS.'
        }
      ],
      cliTitles: [
        'Inspekcja wyjścia Cloud OnRamp SaaS i wyników vQoE (Simulated evidence)',
        'Weryfikacja NAT i klasyfikacji DPI dla wyjścia SaaS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan cloudexpress applications` pokazuje kierowanie `office365` przez `local` (`vQoE: 9.2`, 18ms RTT), podczas gdy `salesforce` dynamicznie przełącza się na `gateway` (`10.10.0.100`), ponieważ opóźnienie lokalnego ISP do PoP Salesforce uległo pogorszeniu.',
      troubleshooting: [
        {
          symptom: 'Cloud OnRamp zawsze wybiera regionalny Gateway, mimo że lokalny internet DIA działa poprawnie',
          causes: [
            'Syntetyczna sonda HTTPS blokowana przez lokalną zaporę/IPS lub captive portal nadrzędnego ISP.',
            'Brak NAT overload na interfejsie WAN lub brak rozwiązywania nazw DNS dla domen SaaS w usługowym VPN.'
          ],
          resolution: [
            'Sprawdź, czy `show sdwan cloudexpress exits` potwierdza stan `UP` lokalnego wyjścia z poprawnym publicznym/NAT adresem IP.',
            'Przetestuj bezpośrednią osiągalność sond i sprawdź wersję pakietu sygnatur DPI/NBAR (`show sdwan app-fwd dpi summary`).'
          ]
        },
        {
          symptom: 'Użytkownicy doświadczają blokad logowania do Microsoft 365 lub pętli MFA po włączeniu lokalnego wyjścia DIA',
          causes: [
            'Listy dozwolonych IP w Azure AD / Entra ID Conditional Access przepuszczają wyłącznie wychodzące adresy IP centralnego DC.',
            'Routing dzielony wysyła ruch uwierzytelniania przez DC, a ruch danych przez lokalny DIA, naruszając spójność sesji.'
          ],
          resolution: [
            'Dodaj publiczne wychodzące adresy IP oddziałów (lub statyczne wychodzące IP SSE) do Named Locations w Entra ID przed przełączeniem.',
            'Kieruj punkty końcowe M365 Optimize przez DIA, utrzymując Default/starsze uwierzytelnianie firmowe przypięte do spójnego wyjścia, jeśli to wymagane.'
          ]
        }
      ],
      labExercise: {
        title: 'Projekt polityki wyjścia SaaS z podwójnym DIA i koncentratorem regionalnym',
        objectives: [
          'Sklasyfikować ruch M365 na kategorie Optimize, Allow i Default.',
          'Skonfigurować kolejność wyboru: podstawowy DIA, zapasowy DIA i koncentrator regionalny.',
          'Udokumentować wymagania wstępne Conditional Access i DNS.'
        ],
        steps: [
          'Przypisz interfejsy wyjściowe oddziału (`biz-internet`, `public-internet`) oraz dokumentacyjne adresy IP puli NAT z RFC 5737.',
          'Zdefiniuj kryteria awarii vQoE (np. >150ms RTT lub >2% utraty), które wyzwalają przełączenie na Hub Gateway `10.10.0.100`.',
          'Wypisz przedmigracyjne kontrole dla Entra ID Named Locations oraz lokalnego rozwiązywania DNS.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak Cloud OnRamp for SaaS decyduje, czy wysłać Microsoft 365 lokalnym DIA, czy cofnąć go do koncentratora?',
          a: 'B1-B2: Bada opóźnienie i utratę pakietów do Microsoft 365 zarówno z łączy internetowych oddziału, jak i z koncentratora, wybierając najlepszy wynik. Szczegóły Senior: Urządzenia brzegowe wyliczają złożoną ocenę vQoE (0–10) za pomocą syntetycznych sond HTTPS (oraz opcjonalnej telemetrii M365 Informed Network Routing). Jeśli lokalny DIA spełnia SLA, ruch wychodzi bezpośrednio; jeśli degradacja zwiększa RTT lub straty, przepływy automatycznie przechodzą na drugiego ISP lub wyznaczony Regional Hub Gateway.'
        },
        {
          q: 'Dlaczego centralizacja DNS może zniweczyć korzyści płynące z Cloud OnRamp for SaaS?',
          a: 'B1-B2: Dostawca SaaS widzi lokalizację DNS centrum danych i kieruje użytkowników oddziału na odległy serwer. Szczegóły Senior: Sieci CDN SaaS wykorzystują GeoDNS do przypisywania użytkowników do najbliższego Front Door PoP. Jeśli oddział w Londynie rozwiązuje `outlook.office365.com` przez serwer DNS w Nowym Jorku bez EDNS Client Subnet, ruch wyjdzie lokalnie w Londynie, po czym przeleci przez Atlantyk do serwerów w USA. Stosuj lokalne przekazywanie DNS lub zregionalizowane resolwery.'
        },
        {
          q: 'Jaka luka bezpieczeństwa pojawia się po włączeniu DIA dla SaaS i jak doświadczeni architekci ją zamykają?',
          a: 'B1-B2: Ruch omija centralną zaporę w centrum danych, więc zabezpieczenia są potrzebne w oddziale lub w chmurze. Szczegóły Senior: Łącz Cloud OnRamp albo z pokładowym SD-WAN Zone-Based Firewall/IPS (dla zaufanego obejścia Optimize SaaS), albo z automatyczną integracją IPsec/GRE do Cloud Security (Cisco Umbrella/Secure Access, Zscaler, Palo Alto Prisma) zapewniającą pełną inspekcję TLS dla ruchu internetowego Allow/Default.'
        },
        {
          q: 'Jak zapobiec ciągłemu przełączaniu ścieżek przez sondy Cloud OnRamp podczas niewielkiego jittera ISP?',
          a: 'B1-B2: Dostrój progi sondowania i histerezę, aby krótkie skoki nie przerzucały ścieżek tam i z powrotem. Szczegóły Senior: Skonfiguruj realistyczne progi różnicy vQoE, wydłuż okno wyciszenia/tłumienia (hold-down/dampening) przed powrotem na przywrócone łącze podstawowe oraz upewnij się, że sondy mierzą tę samą kolejkę QoS i ścieżkę ISP co realny ruch SaaS użytkowników.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-cloud-onramp-aws
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cloud-onramp-aws',
    {
      title: 'Cloud OnRamp for Multicloud — інтеграція AWS Transit Gateway Connect та Cloud WAN',
      designBrief:
        'Інтегруйте Cisco Catalyst SD-WAN з AWS Transit Gateway (TGW) Connect і AWS Cloud WAN для автоматизації динамічної маршрутизації між філіями й VPC, збереження наскрізної сегментації VRF і збільшення пропускної здатності понад стандартні обмеження IPsec.',
      overview:
        'Стандартні тунелі AWS Site-to-Site VPN IPsec обмежують пропускну здатність до 1.25 Gbps на тунель і вимагають ручного оновлення маршрутів VPC. **Catalyst SD-WAN Cloud OnRamp for Multicloud (AWS)** оркеструє шлюзи **Catalyst 8000V Cloud Gateways** усередині Transit VPC, підключеної до **AWS Transit Gateway Connect** (через GRE + BGP поверх приєднань VPC зі швидкістю до 5 Gbps на сусіда та масштабуванням ECMP) або до опорних мереж **AWS Cloud WAN**, зіставляючи сервісні VPN SD-WAN напряму з ізольованими таблицями маршрутизації AWS.',
      keyConcepts: [
        {
          term: 'TGW Connect проти класичного IPsec VPN',
          detail:
            'TGW Connect замінює накладні витрати IPsec усередині AWS високопродуктивними **тунелями GRE** (до 5 Gbps на сусіда Connect, 20 Gbps на приєднання через ECMP), які передають динамічний обмін маршрутами **eBGP** — радикально підвищуючи масштаб і усуваючи хаос статичних маршрутів.'
        },
        {
          term: 'Автоматичне зіставлення тегів із VRF',
          detail:
            'Manager виявляє AWS VPC через API з правами ролі IAM і теги (наприклад, `Env=Prod`, `Env=Dev`), автоматично прив’язуючи позначені VPC до відповідних сервісних VPN (VRF) SD-WAN і таблиць маршрутизації AWS TGW для збереження наскрізної макросегментації.'
        },
        {
          term: 'Взаємодія з AWS Cloud WAN',
          detail:
            'Для багаторегіональних магістралей AWS SD-WAN інтегрується через приєднання Connect у граничні вузли AWS Cloud WAN, використовуючи глобальну магістраль середньої милі AWS між регіонами замість передавання трафіку через публічний інтернет.'
        }
      ],
      architectureDetails: [
        {
          title: 'Проєктування високої доступності C8000V',
          detail:
            'Розгортайте щонайменше два екземпляри Catalyst 8000V в окремих **Availability Zones (AZ-a та AZ-b)** у межах Transit VPC. Вимкніть AWS Source/Destination Check на інтерфейсах ENI, щоб транзитні пакети коректно пересилалися.'
        },
        {
          title: 'Фільтрація маршрутів BGP і запобігання петлям',
          detail:
            'Використовуйте окремі приватні 4-байтові або 2-байтові ASN для SD-WAN і AWS TGW (наприклад, SD-WAN `65100`, AWS TGW `64512`). Застосовуйте prefix-lists, щоб AWS отримував лише сумаризовані корпоративні підмережі, а SD-WAN — CIDR мереж VPC, і ніколи не відбивайте трафік VPC-to-VPC ненавмисно назад через C8000V, якщо не потрібна інспекція.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Потрібні обмежені права AWS IAM для виявлення API Cloud OnRamp (уникайте надмірних прав `AdministratorAccess`). **Ризик:** TGW Connect підтримує GRE з BGP лише всередині приєднань AWS VPC/Direct Connect — ніколи не запускайте нешифрований GRE через публічний інтернет.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед міграцією приєднань робочих VPC зі старого Direct Connect/IPsec VPN на TGW Connect збережіть стару прив’язку таблиці маршрутів активною з гіршим `as-path` prepend. Відкат виконується поверненням поширення маршрутів TGW на старе приєднання VPN.'
        }
      ],
      cliTitles: [
        'Конфігурація AWS TGW Connect GRE + BGP на Catalyst 8000V (Simulated evidence)',
        'Перевірка BGP у TGW Connect і перерозподілу в OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip bgp summary` показує сусіда `169.254.10.3` (AS `64512`) у стані Established з отриманими префіксами VPC (`10.251.0.0/16`). `show sdwan omp routes vpn 10` підтверджує перерозподіл цих префіксів в OMP для всіх корпоративних філій.',
      troubleshooting: [
        {
          symptom: 'Інтерфейс тунелю GRE піднятий, але сусід BGP `169.254.10.3` завис у стані Active/Idle',
          causes: [
            'AWS Security Group або NACL блокує протокол IP 47 (GRE) чи порт TCP 179 (BGP).',
            'Внутрішній діапазон CIDR (`/29` з `169.254.0.0/16`) неправильно виділений або перетинається з іншим сусідом Connect.'
          ],
          resolution: [
            'Дозвольте вхідний і вихідний протокол 47 (GRE) та TCP 179 у Security Group підмережі Transit для C8000V.',
            'Перевірте точне виділення CIDR сусіда TGW Connect і підтвердьте, що Source/Dest Check вимкнено на ENI екземплярів C8000V.'
          ]
        },
        {
          symptom: 'Симетричний трафік між Prod VPC і філією не проходить, хоча ICMP ping іноді працює',
          causes: [
            'Таблиця маршрутизації AWS TGW нерівномірно поширює маршрути між екземплярами C8000V у AZ-a та AZ-b за ввімкненого stateful-екрана.',
            'Відсутній критерій `as-path` або `MED`, через що вхідні та вихідні потоки розходяться між AZ.'
          ],
          resolution: [
            'Увімкніть Appliance Mode на приєднанні TGW VPC при використанні stateful-інспекції на C8000V.',
            'Використовуйте узгоджені значення BGP `MED` / OMP preference для кожного сервісного VPN і перевірте MTU (1476 для GRE всередині VPC з MTU 1500).'
          ]
        }
      ],
      labExercise: {
        title: 'Проєктування відмовостійкої інтеграції AWS TGW Connect у кількох AZ',
        objectives: [
          'Спроєктувати підмережі Transit VPC у AZ-a та AZ-b.',
          'Призначити неперетинні CIDR `169.254.x.x/29` для сусідства TGW Connect.',
          'Визначити зіставлення VRF Prod/Dev із таблицями маршрутів TGW.'
        ],
        steps: [
          'Виділіть блок CIDR `10.250.0.0/22` для Transit VPC, поділивши його на дві AZ для інтерфейсів WAN, Transport і LAN екземплярів C8000V.',
          'Призначте ASN `65100` для SD-WAN і `64512` для AWS TGW; опишіть вхідні та вихідні prefix-lists.',
          'Задокументуйте вимоги Appliance Mode і Source/Dest Check у переліку перевірок розгортання.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому архітектори обирають AWS TGW Connect замість класичного IPsec Site-to-Site VPN для Catalyst 8000V?',
          a: 'B1-B2: TGW Connect значно швидший і легше масштабується автоматично з BGP, ніж стандартні тунелі IPsec. Деталі Senior: Класичний AWS IPsec VPN обмежений приблизно 1.25 Gbps на тунель і створює навантаження шифрування з обох боків. TGW Connect використовує тунелі GRE поверх наявного приєднання VPC (до 5 Gbps на сусіда, 20 Gbps через ECMP) і нативний динамічний обмін маршрутами eBGP, зберігаючи шифрування SD-WAN з боку WAN.'
        },
        {
          q: 'Як зберегти сегментацію VRF SD-WAN усередині AWS Transit Gateway?',
          a: 'B1-B2: Зіставте кожен SD-WAN VPN із власною окремою таблицею маршрутів AWS. Деталі Senior: Cloud OnRamp створює ізольовані таблиці маршрутів TGW для кожного сегмента навантажень (наприклад, Prod, Non-Prod, Shared Services) і пов’язує їх 1:1 із сервісними VPN SD-WAN за допомогою тегів ресурсів AWS VPC та окремих сеансів BGP/VRF на шлюзах C8000V.'
        },
        {
          q: 'Що таке AWS TGW "Appliance Mode" і коли він обов’язковий із Catalyst SD-WAN?',
          a: 'B1-B2: Він утримує обидва напрямки з’єднання в одній зоні доступності (AZ), щоб міжмережеві екрани не відкидали пакети. Деталі Senior: Типово TGW маршрутизує трафік до AZ, локальної для джерела, що спричиняє асиметричні потоки при розміщенні C8000V у AZ-a та AZ-b. Увімкнення Appliance Mode прив’язує зворотний шлях потоку до вихідного приєднання AZ, запобігаючи відкиданню сеансів на stateful ZBFW/IPS.'
        },
        {
          q: 'Як запобігти поверненню маршрутів AWS VPC назад у WAN і виникненню петель маршрутизації?',
          a: 'B1-B2: Ретельно фільтруйте маршрути за допомогою списків префіксів BGP і правил AS-path з обох боків. Деталі Senior: Призначте виділені приватні ASN, позначайте перерозподілені з OMP у BGP маршрути спільнотою BGP (`no-export` або власною community), застосовуйте вхідні/вихідні prefix-lists у межах сумарних RFC 1918 і перевіряйте захист від петель за `as-path`.'
        }
      ]
    },
    {
      title: 'Cloud OnRamp for Multicloud — integracja AWS Transit Gateway Connect i Cloud WAN',
      designBrief:
        'Zintegruj Cisco Catalyst SD-WAN z AWS Transit Gateway (TGW) Connect i AWS Cloud WAN, aby zautomatyzować dynamiczny routing między oddziałami i VPC, zachować segmentację VRF na całej ścieżce i zwiększyć przepustowość ponad standardowe limity IPsec.',
      overview:
        'Standardowe tunele AWS Site-to-Site VPN IPsec ograniczają przepustowość do 1.25 Gbps na tunel i wymagają ręcznej aktualizacji tras VPC. **Catalyst SD-WAN Cloud OnRamp for Multicloud (AWS)** orkiestruje bramy **Catalyst 8000V Cloud Gateways** wewnątrz Transit VPC połączonej z **AWS Transit Gateway Connect** (używając GRE + BGP przez dołączenia VPC do 5 Gbps na sąsiada ze skalowaniem ECMP) lub sieciami szkieletowymi **AWS Cloud WAN**, mapując usługowe VPN SD-WAN bezpośrednio na odizolowane tablice routingu AWS.',
      keyConcepts: [
        {
          term: 'TGW Connect vs klasyczny IPsec VPN',
          detail:
            'TGW Connect zastępuje narzut IPsec wewnątrz AWS wysokowydajnymi **tunelami GRE** (do 5 Gbps na sąsiada Connect, 20 Gbps na dołączenie przez ECMP) przenoszącymi dynamiczną wymianę tras **eBGP** — radykalnie poprawiając skalę i eliminując rozrost tras statycznych.'
        },
        {
          term: 'Automatyczne mapowanie tagów na VRF',
          detail:
            'Manager wykrywa AWS VPC przy użyciu dostępu API przez rolę IAM oraz tagów (np. `Env=Prod`, `Env=Dev`), automatycznie mapując otagowane VPC na odpowiadające im usługowe VPN (VRF) SD-WAN i tablice routingu AWS TGW, aby zachować makrosegmentację na całej ścieżce.'
        },
        {
          term: 'Interoperacyjność z AWS Cloud WAN',
          detail:
            'W przypadku wieloregionowych szkieletów AWS SD-WAN integruje się przez dołączenia Connect w lokalizacjach brzegowych AWS Cloud WAN, wykorzystując globalny szkielet środkowej mili AWS między regionami zamiast przesyłania ruchu przez publiczny internet.'
        }
      ],
      architectureDetails: [
        {
          title: 'Projekt wysokiej dostępności C8000V',
          detail:
            'Wdróż co najmniej dwie instancje Catalyst 8000V w osobnych **Availability Zones (AZ-a i AZ-b)** w Transit VPC. Wyłącz AWS Source/Destination Check na interfejsach ENI, aby pakiety tranzytowe były poprawnie przekazywane.'
        },
        {
          title: 'Filtrowanie tras BGP i zapobieganie pętlom',
          detail:
            'Używaj odrębnych prywatnych 4-bajtowych lub 2-bajtowych ASN dla SD-WAN i AWS TGW (np. SD-WAN `65100`, AWS TGW `64512`). Stosuj prefix-lists, aby AWS otrzymywało wyłącznie zsumaryzowane podsieci firmowe, a SD-WAN prefiksy CIDR VPC — nigdy nie odbijając ruchu VPC-to-VPC z powrotem przez C8000V, chyba że prowadzisz inspekcję.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wymaga precyzyjnie ograniczonych uprawnień AWS IAM do wykrywania API Cloud OnRamp (unikaj nadmiernych uprawnień `AdministratorAccess`). **Ryzyko:** TGW Connect obsługuje GRE z BGP wyłącznie wewnątrz dołączeń AWS VPC/Direct Connect — nigdy nie uruchamiaj nieszyfrowanego GRE przez publiczny internet.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed migracją dołączeń roboczych VPC ze starszego Direct Connect/IPsec VPN do TGW Connect utrzymuj stare powiązanie tablicy routingu aktywne z gorszym `as-path` prepend. Wycofanie polega na przywróceniu propagacji tras TGW z powrotem na starsze dołączenie VPN.'
        }
      ],
      cliTitles: [
        'Konfiguracja AWS TGW Connect GRE + BGP na Catalyst 8000V (Simulated evidence)',
        'Weryfikacja BGP w TGW Connect i redystrybucji do OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip bgp summary` pokazuje sąsiada `169.254.10.3` (AS `64512`) w stanie Established z odebranymi prefiksami VPC (`10.251.0.0/16`). `show sdwan omp routes vpn 10` potwierdza redystrybucję tych prefiksów do OMP dla wszystkich oddziałów firmowych.',
      troubleshooting: [
        {
          symptom: 'Interfejs tunelu GRE jest podniesiony, ale sąsiad BGP `169.254.10.3` tkwi w stanie Active/Idle',
          causes: [
            'AWS Security Group lub NACL blokuje protokół IP 47 (GRE) albo port TCP 179 (BGP).',
            'Wewnętrzny zakres CIDR (`/29` z `169.254.0.0/16`) błędnie przydzielony lub pokrywający się z innym sąsiadem Connect.'
          ],
          resolution: [
            'Zezwól na ruch przychodzący i wychodzący dla protokołu 47 (GRE) oraz TCP 179 w Security Group podsieci Transit dla C8000V.',
            'Zweryfikuj dokładny przydział CIDR sąsiada TGW Connect i potwierdź wyłączenie Source/Dest Check na ENI instancji C8000V.'
          ]
        },
        {
          symptom: 'Ruch symetryczny między Prod VPC i oddziałem zawodzi, mimo że ICMP ping działa okresowo',
          causes: [
            'Tablica routingu AWS TGW propaguje trasy nierównomiernie między instancjami C8000V w AZ-a i AZ-b przy włączonej zaporze stanowej.',
            'Brak kryterium rozstrzygającego `as-path` lub `MED`, co rozbija przepływy przychodzące i wychodzące między strefami AZ.'
          ],
          resolution: [
            'Włącz Appliance Mode na dołączeniu TGW VPC przy uruchamianiu inspekcji stanowej na C8000V.',
            'Użyj spójnego BGP `MED` / preferencji OMP dla każdego usługowego VPN i zweryfikuj MTU (1476 dla GRE wewnątrz VPC o MTU 1500).'
          ]
        }
      ],
      labExercise: {
        title: 'Architektura integracji AWS TGW Connect w wielu strefach AZ',
        objectives: [
          'Zaprojektować podsieci Transit VPC w strefach AZ-a i AZ-b.',
          'Przydzielić nienakładające się zakresy CIDR `169.254.x.x/29` dla sąsiedztw TGW Connect.',
          'Zdefiniować mapowanie VRF Prod/Dev na tablice routingu TGW.'
        ],
        steps: [
          'Przydziel blok CIDR `10.250.0.0/22` dla Transit VPC podzielony między dwie strefy AZ dla interfejsów ENI WAN, Transport i LAN instancji C8000V.',
          'Przypisz ASN `65100` dla SD-WAN i `64512` dla AWS TGW; przygotuj przychodzące i wychodzące prefix-lists.',
          'Udokumentuj wymagania Appliance Mode oraz Source/Dest Check na liście kontrolnej wdrożenia.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego architekci wybierają AWS TGW Connect zamiast klasycznego IPsec Site-to-Site VPN dla Catalyst 8000V?',
          a: 'B1-B2: TGW Connect jest znacznie szybszy i łatwiejszy do automatycznego skalowania z BGP niż standardowe tunele IPsec. Szczegóły Senior: Klasyczny AWS IPsec VPN ma limit ~1.25 Gbps na tunel i generuje narzut szyfrowania po obu stronach. TGW Connect używa tuneli GRE nad istniejącym dołączeniem VPC (do 5 Gbps na sąsiada, 20 Gbps przez ECMP) i natywnej dynamicznej wymiany tras eBGP, zachowując szyfrowanie SD-WAN po stronie WAN.'
        },
        {
          q: 'Jak zachować segmentację VRF SD-WAN wewnątrz AWS Transit Gateway?',
          a: 'B1-B2: Przypisz każdy SD-WAN VPN do osobnej tablicy routingu AWS. Szczegóły Senior: Cloud OnRamp tworzy odizolowane tablice routingu TGW dla każdego segmentu obciążeń (np. Prod, Non-Prod, Shared Services) i mapuje je 1:1 na usługowe VPN SD-WAN przy użyciu tagów zasobów AWS VPC oraz osobnych sesji BGP/VRF na bramach C8000V.'
        },
        {
          q: 'Czym jest AWS TGW "Appliance Mode" i kiedy jest obowiązkowy przy Catalyst SD-WAN?',
          a: 'B1-B2: Utrzymuje oba kierunki połączenia przez tę samą strefę dostępności (AZ), aby zapory nie odrzucały pakietów. Szczegóły Senior: Domyślnie TGW kieruje ruch do strefy AZ lokalnej względem źródła, powodując przepływy asymetryczne, gdy instancje C8000V obejmują AZ-a i AZ-b. Włączenie Appliance Mode przypina ścieżkę powrotną przepływu do pierwotnego dołączenia AZ, zapobiegając odrzucaniu sesji na stanowym ZBFW/IPS.'
        },
        {
          q: 'Jak zapobiec odbijaniu tras AWS VPC z powrotem w sieć WAN i powstawaniu pętli routingu?',
          a: 'B1-B2: Starannie filtruj trasy za pomocą list prefiksów BGP i reguł AS-path po obu stronach. Szczegóły Senior: Przypisz dedykowane prywatne ASN, oznaczaj trasy redystrybuowane z OMP do BGP społecznością BGP (`no-export` lub własną community), stosuj przychodzące i wychodzące prefix-lists ograniczone do sumaryzacji RFC 1918 i weryfikuj ochronę przed pętlami po `as-path`.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-cloud-onramp-azure
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cloud-onramp-azure',
    {
      title: 'Cloud OnRamp for Multicloud — взаємодія Azure Virtual WAN Hub і Route Server',
      designBrief:
        'Підключіть філії Catalyst SD-WAN до Microsoft Azure через керовані NVA у Native Virtual WAN (vWAN) Hub або сусідство з Azure Route Server, узгодивши автоматизацію, масштаб BGP і вартість.',
      overview:
        'Корпоративні базові середовища Azure працюють або на основі **Azure Virtual WAN (vWAN)** (регіональної фабрики концентраторів під керуванням Microsoft), або на основі топології **Hub-and-Spoke VNets** із **Azure Route Server**. Catalyst SD-WAN підтримує обидва підходи: розгортання **Catalyst 8000V NVA безпосередньо всередині vWAN Hub** (повна оркестрація SD-WAN + глобальна магістраль Microsoft) або встановлення сусідства eBGP між C8000V NVA у Transit VNet і **Azure Route Server** для гнучких індивідуальних топологій.',
      keyConcepts: [
        {
          term: 'Керований NVA у vWAN Hub',
          detail:
            'Розгортає резервовану пару екземплярів Catalyst 8000V *безпосередньо всередині* ресурсу Azure vWAN Hub. Microsoft керує базовими обчислювальними ресурсами та масштабуванням маршрутизації концентратора, тоді як Manager розгортає політики оверлею SD-WAN, автоматизуючи маршрутизацію між філіями й VNet і між концентраторами.'
        },
        {
          term: 'Інтеграція з Azure Route Server',
          detail:
            'Для замовників, які не використовують vWAN, Azure Route Server виступає керованим відбивачем маршрутів BGP усередині Hub VNet. Екземпляри C8000V NVA встановлюють сусідство eBGP безпосередньо з двома IP-адресами Route Server, усуваючи потребу в ручних User Defined Routes (UDR) у кожній підмережі spoke.'
        },
        {
          term: 'Обмеження маршрутів BGP і сумаризація',
          detail:
            'Azure Virtual WAN і Route Server застосовують суворі обмеження на кількість анонсованих маршрутів BGP (наприклад, максимум 1 000 маршрутів на сусіда BGP у Route Server). Завжди сумаризуйте префікси філій перед анонсуванням в Azure.'
        }
      ],
      architectureDetails: [
        {
          title: 'Співіснування з ExpressRoute',
          detail:
            'При підключенні філій одночасно через SD-WAN і ExpressRoute обережно використовуйте **BGP AS-Path prepending** або параметри маршрутизації `branch-to-branch`, щоб Azure не створював транзитні петлі між шлюзами ExpressRoute і C8000V NVA.'
        },
        {
          title: 'Routing Intent і інспекція трафіку',
          detail:
            'У концентраторах vWAN, що містять і C8000V, і Azure Firewall, явно налаштовуйте політики **Routing Intent**, щоб спрямовувати трафік `Private` (RFC 1918) та `Internet` через потрібний засіб інспекції без відкидання зворотних потоків.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Облікові дані Azure Service Principal, які використовує Manager, мають бути суворо обмежені цільовою Resource Group/Subscription. **Ризик:** перевищення ліміту в 1 000 маршрутів Azure Route Server обриває весь сеанс сусідства BGP, спричиняючи миттєвий збій доступу до Azure для всіх філій SD-WAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Підтримуйте ExpressRoute або наявний Azure VPN Gateway активними як вторинний шлях під час перемикання. Відкат трафіку виконується відновленням вищого пріоритету BGP на старому шлюзі або від’єднанням асоціації VNet від таблиці маршрутів vWAN NVA.'
        }
      ],
      cliTitles: [
        'Сусідство eBGP із Azure Route Server на C8000V (Simulated evidence)',
        'Перевірка захисного обмеження кількості префіксів BGP для Azure (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): обидва сусіди Azure Route Server (`10.240.0.4` і `10.240.0.5`, Microsoft ASN `65515`) перебувають у стані Established із `ebgp-multihop 2`, анонсуючи сумаризовані префікси філій `10.0.0.0/8` значно нижче жорсткого ліміту в 1 000 маршрутів.',
      troubleshooting: [
        {
          symptom: 'Сеанс BGP із Azure Route Server періодично переривається й перезапускається після підключення нових філій',
          causes: [
            'Несумаризовані префікси філій `/24` перевищили жорстке обмеження в 1 000 префіксів Azure Route Server.',
            'Відсутня команда `ebgp-multihop 2`, оскільки Route Server розташований у виділеній підмережі `/27`.'
          ],
          resolution: [
            'Замініть повний перерозподіл OMP на сумаризовані prefix-lists (`10.0.0.0/8` або регіональні `/16`) у вихідному напрямку до ASN `65515`.',
            'Перевірте наявність `ebgp-multihop 2` в обох налаштуваннях сусідів Route Server.'
          ]
        },
        {
          symptom: 'Користувачі ExpressRoute не можуть досягти філій SD-WAN через vWAN Hub',
          causes: [
            'Маршрутизацію hub-to-hub або branch-to-branch вимкнено на vWAN Hub.',
            'Відсутнє поширення маршрутів між підключенням ExpressRoute і таблицею маршрутів Default/Custom NVA.'
          ],
          resolution: [
            'Увімкніть `Allow Branch-to-Branch` на ресурсі Azure Virtual WAN.',
            'Перевірте ефективні маршрути на інтерфейсі Azure NIC і виконайте `show sdwan omp routes` на C8000V NVA.'
          ]
        }
      ],
      labExercise: {
        title: 'Проєктування інтеграції Azure vWAN порівняно з Route Server',
        objectives: [
          'Порівняти топології vWAN Managed NVA і Route Server.',
          'Скласти сумаризований eBGP prefix-list для захисту ліміту в 1 000 маршрутів Azure.',
          'Задокументувати пріоритет аварійного перемикання ExpressRoute.'
        ],
        steps: [
          'Виділіть Hub VNet (`10.240.0.0/22`) із підмережею `RouteServerSubnet` (`/27`) та підмережами NVA.',
          'Налаштуйте сусідство BGP на C8000V до `10.240.0.4` / `10.240.0.5` (AS `65515`) з `ebgp-multihop 2`.',
          'Переконайтеся, що вихідний анонс містить менш ніж 20 сумаризованих префіксів.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли варто розгортати Catalyst 8000V усередині Azure vWAN Hub, а коли використовувати Azure Route Server у Hub VNet?',
          a: 'B1-B2: Обирайте vWAN Hub, якщо вам уже потрібна глобальна керована магістраль Microsoft; використовуйте Route Server, якщо потрібен простіший індивідуальний контроль hub-and-spoke. Деталі Senior: vWAN Hub вбудовує C8000V NVA всередину керованого Microsoft регіонального концентратора з нативним ExpressRoute, маршрутизацією hub-to-hub і автоматичним підключенням VNet. Route Server підходить для наявних середовищ Hub-and-Spoke, де команди воліють повністю контролювати VNet/NSG/UDR без переходу на vWAN.'
        },
        {
          q: 'Яке критичне обмеження BGP необхідно враховувати під час сусідства Catalyst SD-WAN з Azure Route Server?',
          a: 'B1-B2: Azure Route Server розриває сеанс BGP, якщо надіслати забагато маршрутів. Деталі Senior: Route Server застосовує жорсткий ліміт у 1 000 маршрутів на одного сусіда BGP. Ніколи не перерозподіляйте сирі `/24` філій напряму з OMP у BGP; застосовуйте сувору вихідну сумаризацію (`/8` або регіональні супермережі `/16`) і постійно відстежуйте лічильники `advertised-routes`.'
        },
        {
          q: 'Чому під час сусідства C8000V з Azure Route Server потрібна команда `ebgp-multihop 2`?',
          a: 'B1-B2: Тому що віртуальні IP-адреси Route Server знаходяться не в тій самій підмережі, що й інтерфейс маршрутизатора. Деталі Senior: Azure Route Server працює у виділеній підмережі `RouteServerSubnet` (мінімум `/27`), тоді як NIC екземпляра C8000V розташовується в окремій підмережі NVA. Без `ebgp-multihop 2` значення TTL=1 призводить до відкидання TCP Open пакетів BGP до досягнення сусіда.'
        },
        {
          q: 'Як організувати співіснування ExpressRoute та SD-WAN без виникнення асиметричної маршрутизації?',
          a: 'B1-B2: Явно надайте перевагу одному шляху через атрибути BGP, щоб обидва напрямки йшли тим самим маршрутом. Деталі Senior: Зробіть ExpressRoute основним (або резервним) узгоджено з обох боків, поєднавши BGP AS-path prepending / Local Preference у напрямку до Azure з відповідним OMP preference на фабриці SD-WAN. Задокументуйте поведінку при перемиканні, коли ExpressRoute деградує, а SD-WAN залишається справним.'
        }
      ]
    },
    {
      title: 'Cloud OnRamp for Multicloud — współpraca Azure Virtual WAN Hub i Route Server',
      designBrief:
        'Połącz oddziały Catalyst SD-WAN z Microsoft Azure przez zarządzane NVA w Native Virtual WAN (vWAN) Hub lub sąsiedztwo z Azure Route Server, równoważąc automatyzację, skalę BGP i koszty.',
      overview:
        'Korporacyjne środowiska bazowe Azure działają w modelu **Azure Virtual WAN (vWAN)** (zarządzany przez Microsoft regionalny fabric koncentratorów) lub **Hub-and-Spoke VNets** z **Azure Route Server**. Catalyst SD-WAN obsługuje oba modele: wdrożenie **Catalyst 8000V NVA bezpośrednio wewnątrz vWAN Hub** (pełna orkiestracja SD-WAN + globalny szkielet Microsoft) albo zestawienie sąsiedztwa eBGP między C8000V NVA w Transit VNet a **Azure Route Server** w niestandardowych topologiach.',
      keyConcepts: [
        {
          term: 'Zarządzany NVA w vWAN Hub',
          detail:
            'Wdraża redundantną parę instancji Catalyst 8000V *wewnątrz* zasobu Azure vWAN Hub. Microsoft zarządza bazową mocą obliczeniową i skalowaniem routingu koncentratora, podczas gdy Manager dostarcza polityki nakładki SD-WAN, automatyzując routing oddział–VNet oraz hub–hub.'
        },
        {
          term: 'Integracja z Azure Route Server',
          detail:
            'Dla klientów rezygnujących z vWAN Azure Route Server działa jako zarządzany reflektor tras BGP wewnątrz Hub VNet. Instancje C8000V NVA zestawiają eBGP bezpośrednio z dwoma adresami IP Route Server, eliminując ręczne User Defined Routes (UDR) w każdej podsieci spoke.'
        },
        {
          term: 'Limit tras BGP i sumaryzacja',
          detail:
            'Azure Virtual WAN oraz Route Server wymuszają ścisłe limity rozgłaszanych tras BGP (np. maksymalnie 1 000 tras na sąsiada BGP w Route Server). Zawsze sumaryzuj prefiksy oddziałów przed ich rozgłoszeniem do Azure.'
        }
      ],
      architectureDetails: [
        {
          title: 'Współistnienie z ExpressRoute',
          detail:
            'Przy łączeniu oddziałów zarówno przez SD-WAN, jak i ExpressRoute ostrożnie stosuj **BGP AS-Path prepending** lub reguły `branch-to-branch` routing intent, aby Azure nie utworzył pętli tranzytowych między bramami ExpressRoute a C8000V NVA.'
        },
        {
          title: 'Routing Intent i inspekcja ruchu',
          detail:
            'W koncentratorach vWAN hostujących zarówno C8000V, jak i Azure Firewall skonfiguruj jawnie polityki **Routing Intent**, aby kierować ruch `Private` (RFC 1918) oraz `Internet` przez właściwe urządzenie inspekcyjne bez odrzucania przepływów powrotnych.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Poświadczenia Azure Service Principal używane przez Managera muszą być ściśle ograniczone do docelowej Resource Group/Subscription. **Ryzyko:** przekroczenie limitu 1 000 tras w Azure Route Server zrywa całą sesję sąsiedztwa BGP, powodując natychmiastową awarię dostępu do Azure dla wszystkich oddziałów SD-WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Utrzymuj ExpressRoute lub starszą bramę Azure VPN Gateway aktywną jako ścieżkę zapasową na czas przełączenia. Wycofanie ruchu wykonuje się przez przywrócenie wyższej preferencji BGP na starszej bramie lub odłączenie powiązania VNet od tablicy routingu vWAN NVA.'
        }
      ],
      cliTitles: [
        'Sąsiedztwo eBGP z Azure Route Server na C8000V (Simulated evidence)',
        'Weryfikacja limitu liczby prefiksów BGP dla Azure (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): obaj sąsiedzi Azure Route Server (`10.240.0.4` i `10.240.0.5`, Microsoft ASN `65515`) są w stanie Established z `ebgp-multihop 2`, rozgłaszając zsumaryzowane prefiksy oddziałów `10.0.0.0/8` daleko poniżej twardego limitu 1 000 tras.',
      troubleshooting: [
        {
          symptom: 'Sesja BGP z Azure Route Server wielokrotnie się zrywa i resetuje po podłączeniu nowych oddziałów',
          causes: [
            'Niesumaryzowane prefiksy oddziałów `/24` przekroczyły twardy limit 1 000 prefiksów Azure Route Server.',
            'Brak polecenia `ebgp-multihop 2`, ponieważ Route Server rezyduje w dedykowanej podsieci `/27`.'
          ],
          resolution: [
            'Zastąp pełną redystrybucję OMP zsumaryzowanymi prefix-lists (`10.0.0.0/8` lub regionalnymi `/16`) w kierunku wychodzącym do ASN `65515`.',
            'Zweryfikuj obecność `ebgp-multihop 2` w konfiguracji obu sąsiadów Route Server.'
          ]
        },
        {
          symptom: 'Użytkownicy ExpressRoute nie mogą osiągnąć oddziałów SD-WAN przez vWAN Hub',
          causes: [
            'Routing hub-to-hub lub branch-to-branch wyłączony na zasobie vWAN Hub.',
            'Brak propagacji tras między połączeniem ExpressRoute a tablicą routingu Default/Custom NVA.'
          ],
          resolution: [
            'Włącz `Allow Branch-to-Branch` na zasobie Azure Virtual WAN.',
            'Sprawdź efektywne trasy na karcie Azure NIC oraz wykonaj `show sdwan omp routes` na C8000V NVA.'
          ]
        }
      ],
      labExercise: {
        title: 'Projekt integracji Azure vWAN vs Route Server',
        objectives: [
          'Porównać topologie vWAN Managed NVA i Route Server.',
          'Napisać zsumaryzowaną prefix-list eBGP chroniącą limit 1 000 tras Azure.',
          'Udokumentować priorytet przełączenia awaryjnego ExpressRoute.'
        ],
        steps: [
          'Przydziel Hub VNet (`10.240.0.0/22`) z podsiecią `RouteServerSubnet` (`/27`) i podsieciami NVA.',
          'Skonfiguruj sąsiedztwo BGP na C8000V do `10.240.0.4` / `10.240.0.5` (AS `65515`) z `ebgp-multihop 2`.',
          'Zweryfikuj, czy rozgłoszenie wychodzące zawiera mniej niż 20 zsumaryzowanych prefiksów.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy wdrożyć Catalyst 8000V wewnątrz Azure vWAN Hub, a kiedy użyć Azure Route Server w Hub VNet?',
          a: 'B1-B2: Wybierz vWAN Hub, jeśli chcesz już korzystać z globalnego zarządzanego szkieletu Microsoft; użyj Route Server, gdy potrzebujesz prostszej kontroli nad własnym hub-and-spoke. Szczegóły Senior: vWAN Hub osadza C8000V NVA w zarządzanym przez Microsoft koncentratorze regionalnym z natywnym ExpressRoute, routingiem hub-to-hub i zautomatyzowanym dołączaniem VNet. Route Server pasuje do istniejących środowisk Hub-and-Spoke, w których zespoły wolą pełną kontrolę nad VNet/NSG/UDR bez refaktoryzacji do vWAN.'
        },
        {
          q: 'Jaki krytyczny limit BGP trzeba uwzględnić podczas zestawiania sąsiedztwa Catalyst SD-WAN z Azure Route Server?',
          a: 'B1-B2: Azure Route Server zrywa sesję BGP, jeśli wyślesz zbyt wiele tras. Szczegóły Senior: Route Server wymusza twardy limit 1 000 tras na sąsiada BGP. Nigdy nie redystrybuuj surowych `/24` oddziałów bezpośrednio z OMP do BGP; stosuj ścisłą sumaryzację wychodzącą (`/8` lub regionalne supersieci `/16`) i stale monitoruj liczniki `advertised-routes`.'
        },
        {
          q: 'Dlaczego przy zestawianiu sąsiedztwa C8000V z Azure Route Server wymagane jest `ebgp-multihop 2`?',
          a: 'B1-B2: Ponieważ wirtualne adresy IP Route Server nie leżą w tej samej podsieci co interfejs routera. Szczegóły Senior: Azure Route Server działa w dedykowanej podsieci `RouteServerSubnet` (minimum `/27`), więc interfejs NIC C8000V znajduje się w osobnej podsieci NVA. Bez `ebgp-multihop 2` wartość TTL=1 powoduje odrzucenie pakietów TCP Open BGP przed dotarciem do sąsiada.'
        },
        {
          q: 'Jak obsłużyć współistnienie ExpressRoute + SD-WAN bez tworzenia routingu asymetrycznego?',
          a: 'B1-B2: Jawnie preferuj jedną ścieżkę za pomocą atrybutów BGP, aby oba kierunki podążały tą samą trasą. Szczegóły Senior: Uczyń ExpressRoute podstawowym (lub zapasowym) spójnie po obu stronach, łącząc BGP AS-path prepending / Local Preference w stronę Azure z odpowiadającą preferencją OMP w fabricu SD-WAN. Udokumentuj zachowanie przełączenia awaryjnego, gdy ExpressRoute ulega degradacji przy sprawnym SD-WAN.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-cloud-onramp-gcp
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cloud-onramp-gcp',
    {
      title: 'Cloud OnRamp for Multicloud — проєктування GCP Network Connectivity Center (NCC)',
      designBrief:
        'Створіть масштабоване з’єднання з базовим середовищем Google Cloud (GCP) через вузли Router Appliance у Network Connectivity Center (NCC) на основі шлюзів Catalyst 8000V SD-WAN і сусідства BGP із Cloud Router.',
      overview:
        'Сервіс Google Cloud **Network Connectivity Center (NCC)** надає централізовану модель зв’язності hub-and-spoke, де **вузли Router Appliance (RA) на базі Catalyst 8000V** з’єднують оверлеї SD-WAN філій із мережами GCP VPC, Cloud Interconnect та передаванням даних між майданчиками (site-to-site data transfer). Встановлюючи сусідство eBGP між шлюзами C8000V і **GCP Cloud Router** усередині NCC Hub, підприємства отримують динамічну глобальну досяжність VPC без розбіжностей статичних маршрутів.',
      keyConcepts: [
        {
          term: 'NCC Hub і вузли Router Appliance Spokes',
          detail:
            'NCC Hub об’єднує різні типи підключень (spokes): **Router Appliance (C8000V)** для філій SD-WAN, **VLAN Attachments** для Dedicated/Partner Interconnect і **Hybrid VPN**. Глобальна програмно-визначена мережа Google забезпечує повнозв’язний транзит між цими підключеннями.'
        },
        {
          term: 'Site-to-Site Data Transfer',
          detail:
            'Якщо цю функцію ввімкнено на вузлах NCC, глобальна магістраль Google передає трафік між філіями безпосередньо між регіональними Router Appliances C8000V — зменшуючи затримку та втрати пакетів порівняно з оверлейними шляхами через публічний інтернет.'
        },
        {
          term: 'Режими динамічної маршрутизації Cloud Router: Global і Regional',
          detail:
            'Вибір режиму динамічної маршрутизації **Global** для GCP VPC дозволяє Cloud Router анонсувати підмережі з усіх регіонів GCP локальному C8000V; режим **Regional** обмежує анонси лише локальним регіоном, що безпечніше для суворих вимог локалізації даних.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура VPC із кількома NIC',
          detail:
            'Розгортайте C8000V з окремими мережевими інтерфейсами NIC у різних GCP VPC: `Transport/WAN VPC` (публічна IP-адреса або Cloud NAT для тунелів SD-WAN) і `Service/LAN VPC` (у парі з Cloud Router для трафіку NCC spoke).'
        },
        {
          title: 'Керування основним/резервним шляхом через BGP MED',
          detail:
            'GCP Cloud Router враховує **BGP MED** між кількома екземплярами Router Appliance в одному регіоні. Призначайте однакові MED для активного/активного ECMP або вище значення MED, щоб позначити резервний шлюз C8000V.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкніть IP Forwarding (`--can-ip-forward`) на кожній ВМ Compute Engine із C8000V; інакше GCP безшумно відкидає транзитні пакети. **Ризик:** перетин адресних блоків RFC 1918 між VPC spokes непомітно порушує динамічну маршрутизацію NCC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тримайте тунелі Cloud VPN HA активними паралельно як вторинний NCC spoke із гіршим BGP MED. Для відкату змін на C8000V вимкніть Router Appliance spoke або додайте `as-path` prepend на вихідних маршрутах BGP.'
        }
      ],
      cliTitles: [
        'Сусідство BGP із GCP Cloud Router на C8000V (Simulated evidence)',
        'Перевірка анонсованих і отриманих префіксів у GCP NCC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip bgp summary` підтверджує два резервовані сеанси BGP у стані Established до інтерфейсів GCP Cloud Router (`10.230.1.2`, `10.230.1.3`, AS `64514`), а `show ip route bgp` інсталює підмережі GCP Shared VPC (`10.231.0.0/16`).',
      troubleshooting: [
        {
          symptom: 'Сеанс BGP із GCP Cloud Router у стані Established, проте пакети між філією та ВМ перевищують час очікування',
          causes: [
            'На екземплярі ВМ C8000V у GCP Compute Engine вимкнено прапорець `can-ip-forward`.',
            'У правилах міжмережевого екрана GCP VPC відсутній дозвіл ingress/egress для корпоративних підмереж RFC 1918 у Service VPC.'
          ],
          resolution: [
            'Перевірте `can-ip-forward: true` у метаданих екземпляра Compute Engine.',
            'Додайте правила міжмережевого екрана VPC для корпоративних CIDR і перевірте ефективні маршрути на цільовій ВМ GCE.'
          ]
        },
        {
          symptom: 'Філія в Європі маршрутизується до регіону GCP у США замість локального регіону в ЄС',
          causes: [
            'Режим динамічної маршрутизації GCP VPC встановлено в `Global` з однаковими MED, що анонсуються з обох регіонів.',
            'Відсутнє регіональне налаштування OMP preference або позначення спільнотами BGP.'
          ],
          resolution: [
            'Анонсуйте регіонально диференційовані значення MED із C8000V у бік Cloud Router, щоб вигравав локальний регіональний вихід.',
            'Використовуйте політики SD-WAN regional Affinity/MRF для спрямування європейських філій насамперед до вузлів C8000V у ЄС.'
          ]
        }
      ],
      labExercise: {
        title: 'Проєктування дворегіональної архітектури GCP NCC Router Appliance',
        objectives: [
          'Розділити мережі Transport/WAN і Service/LAN VPC.',
          'Налаштувати подвійні вузли C8000V із BGP AS `65300` у парі з Cloud Router `64514`.',
          'Задокументувати значення MED для перемикання між основним і резервним регіонами.'
        ],
        steps: [
          'Розподіліть CIDR для `us-central1` і `europe-west1` VPC із використанням неперетинних блоків RFC 1918.',
          'Перевірте `can-ip-forward` і правила міжмережевого екрана VPC для SD-WAN IPsec (UDP 12346/4500) та BGP (TCP 179).',
          'Складіть перевірку перемикання з порівнянням отриманих префіксів перед зміною MED.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку роль відіграє GCP Network Connectivity Center (NCC) в архітектурі Catalyst SD-WAN?',
          a: 'B1-B2: Він діє як центральний хмарний концентратор, який автоматично з’єднує маршрутизатори SD-WAN, канали Interconnect і VPC. Деталі Senior: NCC об’єднує вузли Router Appliance (C8000V), Dedicated/Partner Interconnect VLAN attachments і Hybrid VPN в одному хабі, обмінюючись динамічними маршрутами через Cloud Router eBGP та за потреби передаючи міжфілійний трафік приватною магістраллю Google.'
        },
        {
          q: 'Чому маршрутизатор C8000V у GCP безшумно відкидає транзитні пакети, навіть якщо BGP і ICMP на його власну IP працюють?',
          a: 'B1-B2: Пересилання IP-пакетів типово вимкнено на віртуальних машинах Google Cloud. Деталі Senior: Compute Engine блокує будь-який пакет, чия IP-адреса джерела або призначення не збігається з NIC ВМ, доки при створенні не ввімкнено `--can-ip-forward`. Завжди перевіряйте цей прапорець через IaC (Terraform) перед підключенням до NCC.'
        },
        {
          q: 'Як режими динамічної маршрутизації Global і Regional впливають на багаторегіональне розгортання GCP SD-WAN?',
          a: 'B1-B2: Global автоматично поширює маршрути між усіма хмарними регіонами; Regional обмежує маршрути одним регіоном. Деталі Senior: Режим Global спрощує доступність active/active до спільних сервісів, але створює ризик міжрегіональних петель і непередбачуваних витрат на вихідний трафік при помилках у MED/OMP preference. Режим Regional забезпечує сувору регіональну ізоляцію і передбачувані межі перемикання.'
        },
        {
          q: 'Як мігрувати зі старого Cloud VPN на вузли NCC Router Appliance без втрати робочого трафіку?',
          a: 'B1-B2: Запустіть обидва рішення паралельно та плавно переведіть трафік за допомогою пріоритетів BGP. Деталі Senior: Розгорніть вузли C8000V у неінтрузивній підмережі, встановіть сеанси Cloud Router BGP із гіршим MED (більшим числом), ніж у старого Cloud VPN, перевірте повні таблиці маршрутизації, а потім знизьте MED на C8000V під час вікна обслуговування, зберігаючи Cloud VPN для миттєвого відкату.'
        }
      ]
    },
    {
      title: 'Cloud OnRamp for Multicloud — projektowanie GCP Network Connectivity Center (NCC)',
      designBrief:
        'Zbuduj skalowalne połączenie ze środowiskiem bazowym Google Cloud (GCP) przez węzły Router Appliance w Network Connectivity Center (NCC) oparte na bramach Catalyst 8000V SD-WAN i sąsiedztwie BGP z Cloud Router.',
      overview:
        'Google Cloud **Network Connectivity Center (NCC)** udostępnia scentralizowany model łączności hub-and-spoke, w którym **węzły Router Appliance (RA) oparte na Catalyst 8000V** łączą nakładki SD-WAN oddziałów z GCP VPC, Cloud Interconnect oraz transferem danych między lokalizacjami (site-to-site data transfer). Zestawiając eBGP między bramami C8000V a **GCP Cloud Router** wewnątrz NCC Hub, przedsiębiorstwa zyskują dynamiczną globalną osiągalność VPC bez rozjazdu tras statycznych.',
      keyConcepts: [
        {
          term: 'NCC Hub i węzły Router Appliance Spokes',
          detail:
            'NCC Hub agreguje różne typy połączeń (spokes): **Router Appliance (C8000V)** dla oddziałów SD-WAN, **VLAN Attachments** dla Dedicated/Partner Interconnect oraz **Hybrid VPN**. Globalna sieć definiowana programowo Google zapewnia tranzyt pełnej siatki między tymi połączeniami.'
        },
        {
          term: 'Site-to-Site Data Transfer',
          detail:
            'Po włączeniu tej funkcji na węzłach NCC globalny szkielet Google przenosi ruch między oddziałami bezpośrednio pomiędzy regionalnymi Router Appliances C8000V — redukując opóźnienia i straty pakietów względem ścieżek nakładkowych przez publiczny internet.'
        },
        {
          term: 'Tryb routingu dynamicznego Cloud Router: Global vs Regional',
          detail:
            'Ustawienie trybu routingu dynamicznego GCP VPC na **Global** pozwala Cloud Routerowi rozgłaszać podsieci ze wszystkich regionów GCP do lokalnego C8000V; **Regional** ogranicza rozgłoszenia do lokalnego regionu, co jest bezpieczniejsze przy ścisłych wymogach rezydencji danych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura VPC z wieloma NIC',
          detail:
            'Wdróż C8000V z osobnymi kartami NIC podpiętymi do odrębnych GCP VPC: `Transport/WAN VPC` (publiczny IP lub Cloud NAT dla tuneli SD-WAN) oraz `Service/LAN VPC` (zestawionej z Cloud Router dla ruchu NCC spoke).'
        },
        {
          title: 'Sterowanie ścieżką podstawową/zapasową przez BGP MED',
          detail:
            'GCP Cloud Router respektuje **BGP MED** między wieloma instancjami Router Appliance w tym samym regionie. Przypisz identyczne MED dla aktywnego/aktywnego ECMP albo wyższe MED, aby wyznaczyć zapasową bramę C8000V.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włącz przekazywanie IP (`--can-ip-forward`) na każdej maszynie wirtualnej Compute Engine z C8000V; w przeciwnym razie GCP po cichu odrzuca pakiety tranzytowe. **Ryzyko:** nakładające się zakresy CIDR RFC 1918 między VPC spokes po cichu psują dynamiczny routing NCC.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Utrzymuj tunele Cloud VPN HA aktywne równolegle jako zapasowy NCC spoke z gorszym BGP MED. Aby wycofać zmianę na C8000V, wyłącz Router Appliance spoke lub dodaj `as-path` prepend na wychodzących trasach BGP.'
        }
      ],
      cliTitles: [
        'Sąsiedztwo BGP z GCP Cloud Router na C8000V (Simulated evidence)',
        'Weryfikacja rozgłoszonych i odebranych prefiksów w GCP NCC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip bgp summary` potwierdza dwie redundantne sesje BGP w stanie Established do interfejsów GCP Cloud Router (`10.230.1.2`, `10.230.1.3`, AS `64514`), a `show ip route bgp` instaluje podsieci GCP Shared VPC (`10.231.0.0/16`).',
      troubleshooting: [
        {
          symptom: 'Sesja BGP z GCP Cloud Router jest Established, lecz pakiety oddział–VM przekraczają limit czasu',
          causes: [
            'Flaga `can-ip-forward` wyłączona na instancji VM C8000V w GCP Compute Engine.',
            'Brak reguły zapory GCP VPC zezwalającej na ruch przychodzący/wychodzący dla firmowych podsieci RFC 1918 w Service VPC.'
          ],
          resolution: [
            'Zweryfikuj `can-ip-forward: true` w metadanych instancji Compute Engine.',
            'Dodaj reguły zapory VPC dla firmowych zakresów CIDR i sprawdź efektywne trasy na docelowej maszynie GCE.'
          ]
        },
        {
          symptom: 'Oddział w Europie kieruje ruch do regionu GCP w USA zamiast lokalnego regionu w UE',
          causes: [
            'Tryb routingu dynamicznego GCP VPC ustawiony na `Global` z równymi wartościami MED rozgłaszanymi z obu regionów.',
            'Brak regionalnej preferencji OMP lub tagowania społecznościami BGP.'
          ],
          resolution: [
            'Rozgłaszaj specyficzne dla regionu wartości MED z C8000V do Cloud Routera, aby wygrywało lokalne wyjście regionalne.',
            'Użyj polityk SD-WAN regional Affinity/MRF, aby kierować oddziały z UE w pierwszej kolejności do węzłów C8000V w UE.'
          ]
        }
      ],
      labExercise: {
        title: 'Projekt dwuregionowej architektury GCP NCC Router Appliance',
        objectives: [
          'Rozdzielić sieci Transport/WAN i Service/LAN VPC.',
          'Skonfigurować podwójne węzły C8000V z BGP AS `65300` w parze z Cloud Router `64514`.',
          'Udokumentować wartości MED do przełączania między regionem podstawowym i zapasowym.'
        ],
        steps: [
          'Rozplanuj CIDR dla VPC `us-central1` oraz `europe-west1` z wykorzystaniem nienakładających się bloków RFC 1918.',
          'Sprawdź `can-ip-forward` oraz reguły zapory VPC dla SD-WAN IPsec (UDP 12346/4500) i BGP (TCP 179).',
          'Przygotuj test przełączenia porównujący nauczone prefiksy przed zmianą MED.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaką rolę pełni GCP Network Connectivity Center (NCC) w projekcie Catalyst SD-WAN?',
          a: 'B1-B2: Działa jako centralny hub chmurowy, który automatycznie łączy routery SD-WAN, łącza Interconnect i VPC. Szczegóły Senior: NCC konsoliduje węzły Router Appliance (C8000V), Dedicated/Partner Interconnect VLAN attachments oraz Hybrid VPN w jednym hubie, wymieniając dynamiczne trasy przez Cloud Router eBGP i opcjonalnie przenosząc ruch między oddziałami po prywatnym szkielecie Google.'
        },
        {
          q: 'Dlaczego router C8000V w GCP po cichu odrzuca przekazywane pakiety, mimo że BGP i ICMP na jego własny IP działają?',
          a: 'B1-B2: Przekazywanie IP jest domyślnie wyłączone na maszynach wirtualnych Google Cloud. Szczegóły Senior: Compute Engine blokuje każdy pakiet, którego źródłowy lub docelowy adres IP nie odpowiada karcie NIC VM, chyba że przy tworzeniu włączono `--can-ip-forward`. Zawsze waliduj tę flagę przez IaC (Terraform) przed zestawieniem peeringu z NCC.'
        },
        {
          q: 'Jak tryby routingu dynamicznego Global i Regional wpływają na wieloregionowe wdrożenie GCP SD-WAN?',
          a: 'B1-B2: Global automatycznie udostępnia trasy między wszystkimi regionami chmury; Regional ogranicza trasy do jednego regionu. Szczegóły Senior: Tryb Global upraszcza osiągalność active/active do usług współdzielonych, ale niesie ryzyko międzyregionalnych pętli i nieoczekiwanych kosztów ruchu wychodzącego przy błędnych preferencjach MED/OMP. Tryb Regional wymusza ścisłą izolację regionalną i przewidywalne granice przełączania.'
        },
        {
          q: 'Jak zmigrować ze starszego Cloud VPN do węzłów NCC Router Appliance bez przerywania ruchu produkcyjnego?',
          a: 'B1-B2: Uruchom oba rozwiązania równolegle i użyj preferencji BGP do płynnego przesunięcia ruchu. Szczegóły Senior: Wdróż węzły C8000V w niezakłócającej podsieci, zestaw sesje Cloud Router BGP z gorszym MED (wyższą liczbą) niż starszy Cloud VPN, zweryfikuj pełne tablice tras, a następnie obniż MED na C8000V w oknie serwisowym, zachowując Cloud VPN jako natychmiastowy mechanizm wycofania.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-cloud-colo-megaport
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-cloud-colo-megaport',
    {
      title: 'Міжмережеві з’єднання й колокація — хмарні точки обміну Equinix/Megaport і прямий IPsec',
      designBrief:
        'Оцініть, коли варто розміщувати віртуальні чи фізичні концентратори Catalyst SD-WAN у незалежних від оператора колокаційних точках обміну (Equinix Network Edge, Megaport Virtual Edge) для приватного доступу до хмари через середню милю, а коли використовувати прямий IPsec через публічний інтернет.',
      overview:
        'Надсилання великих обсягів трафіку ERP, реплікації баз даних або багатохмарних потоків із сотень філій напряму через публічний інтернет IPsec у AWS/Azure/GCP піддає застосунки непередбачуваному джитеру пірингу ISP та високим тарифам за вихідний хмарний трафік. **Точки колокаційного обміну NaaS** на кшталт **Equinix Fabric / Network Edge** і **Megaport Virtual Edge (MVE)** розміщують концентратори Catalyst 8000V у безпосередній близькості від хмарних точок входу (Direct Connect, ExpressRoute, Cloud Interconnect) через приватні магістралі середньої милі рівнів Layer 2/3.',
      keyConcepts: [
        {
          term: 'Розвантаження на приватну середню милю',
          detail:
            'Філії підключаються через короткі локальні ділянки DIA до найближчого міського PoP Equinix/Megaport (10–20 мс RTT), а далі рухаються детермінованою приватною оптичною магістраллю з SLA до віддалених регіонів або гіперскейлерів — оминаючи трансокеанські перевантаження публічного інтернету.'
        },
        {
          term: 'Оптимізація вартості хмарного вихідного трафіку (egress)',
          detail:
            'Вихідний трафік із AWS/Azure/GCP через публічний інтернет коштує за ГБ значно дорожче, ніж через приватні віртуальні канали Direct Connect / ExpressRoute. Навантаження з великим обсягом egress часто окуповують оренду віртуального маршрутизатора в колокації виключно за рахунок економії на вихідному трафіку.'
        },
        {
          term: 'Швидкість розгортання Virtual Edge',
          detail:
            'Замість закупівлі стійкового обладнання та підписання 36-місячних контрактів оренди стійок, Equinix Network Edge і Megaport MVE розгортають екземпляри Catalyst 8000V і віртуальні крос-з’єднання (VXC) через API/портал за лічені хвилини з гнучкою помісячною оплатою.'
        }
      ],
      architectureDetails: [
        {
          title: 'Територіальне рознесення між двома метрополіями',
          detail:
            'Завжди розгортайте колокаційні концентратори SD-WAN у двох географічно різних метрополіях (наприклад, Ashburn + Dallas, Frankfurt + Amsterdam) із різними постачальниками точок входу Direct Connect/ExpressRoute, щоб збій одного майданчика не перервав доступ до хмари.'
        },
        {
          title: 'Узгодження з ядром MRF',
          detail:
            'Природно позиціонуйте віртуальні концентратори Catalyst 8000V в Equinix/Megaport як **MRF Border Routers** (магістраль Core `region-id 0` у бік провайдерських VXC; Access `region-id 1..N` у бік локальних філій).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевірте рівень ліцензій пропускної здатності (DNA Advantage/Premier) і розмір vCPU на віртуальній платформі колокації до замовлення каналів. **Ризик:** запуск і основного, і резервного VXC по одному й тому ж фізичному волокну оператора або через один корпус Equinix IBX зводить резервування нанівець.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте прямі тунелі IPsec від філій до хмари налаштованими як резервний шлях із нижчим пріоритетом у політиках OMP/AAR, щоб у разі повної відмови міського VXC трафік безшовно перейшов на публічний інтернет IPsec.'
        }
      ],
      cliTitles: [
        'Перевірка інтерфейсів подвійних VXC і BGP на колокаційному Virtual Edge (Simulated evidence)',
        'Перевірка розділення тунелів приватної магістралі колокації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): колокаційний C8000V підтверджує активні приватні VXC на 2 Gbps до AWS Direct Connect (`AS 64512`) та Azure ExpressRoute (`AS 12076`), тоді як `show sdwan bfd sessions` відокремлює локальний доступ філій `biz-internet` від міжміської магістралі `private1`.',
      troubleshooting: [
        {
          symptom: 'Сеанс BGP на Direct Connect / ExpressRoute VXC переривається під час пікових хмарних резервних копій',
          causes: [
            'Рівень ліцензії пропускної здатності віртуального маршрутизатора обмежує трафік нижче узгодженої пікової швидкості VXC.',
            'Невідповідність MTU або накладні витрати VLAN Q-in-Q на порту хмарного обміну L2 спричиняють фрагментацію.'
          ],
          resolution: [
            'Перевірте `show license summary` і `show platform hardware qfp active feature license` на наявність відкидань через ліміт ліцензії.',
            'Переконайтеся, що MTU інтерфейсу відповідає специфікації VXC провайдера (зазвичай 1500 стандартний або 9001 jumbo, де підтримується).'
          ]
        },
        {
          symptom: 'Філії підключаються до колокаційного PoP на іншому континенті, що збільшує RTT',
          causes: [
            'Відсутня політика керування регіональною прив’язкою (Affinity/MRF), через що OMP анонсує всі колокаційні концентратори однаково.',
            'Невідповідність DNS/геомаршрутизації під час виявлення публічної WAN IP.'
          ],
          resolution: [
            'Прив’яжіть філії до локального колокаційного Border/Hub за допомогою `region-id` або явного OMP preference у централізованій політиці керування.',
            'Перевірте активний шлях командою `show sdwan app-route stats`.'
          ]
        }
      ],
      labExercise: {
        title: 'Матриця вибору: колокаційний обмін проти прямого IPsec',
        objectives: [
          'Порівняти затримку, вартість вихідного трафіку та швидкість розгортання для 3 профілів підприємств.',
          'Вбудувати дворегіональну топологію Equinix/Megaport у схему MRF.',
          'Скласти перелік запитань для аудиту фізичної диверсифікації каналів оператора.'
        ],
        steps: [
          'Оцініть варіанти Direct IPsec, Single-Metro Colo та Dual-Metro Colo за критеріями SLA, вартості та операційної гнучкості.',
          'Спроєктуйте подвійне сусідство VXC із використанням транспортних IP з RFC 5737 (`198.51.100.0/24`) для AWS DX і Azure ER.',
          'Перелічіть 4 перевірки фізичної диверсифікації, які слід запросити у колокаційного провайдера перед підписанням акта приймання.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли розміщення концентраторів SD-WAN в Equinix або Megaport переважає прямий IPsec через публічний інтернет?',
          a: 'B1-B2: Коли у вас інтенсивний багатохмарний трафік, жорсткі вимоги до затримки або високі рахунки за вихідний трафік із хмари. Деталі Senior: Прямий інтернет IPsec найдешевший для філій із невеликим трафіком, які працюють із SaaS. Колокаційні точки обміну виграють, коли потрібні детерміновані SLA середньої милі між континентами, приватні з’єднання із затримкою <5 мс до AWS/Azure/GCP та знижені приватні тарифи egress через Direct Connect/ExpressRoute порівняно з публічним інтернетом.'
        },
        {
          q: 'Як віртуальні маршрутизатори в колокації спрощують багатохмарну маршрутизацію між AWS та Azure?',
          a: 'B1-B2: Замість повернення трафіку в корпоративний ЦОД AWS та Azure з’єднуються напряму в колокаційному вузлі. Деталі Senior: Одна пара C8000V в Equinix/Megaport локально термінує VXC як AWS DX, так і Azure ER, застосовуючи централізовані політики безпеки/VRF із затримкою ~2–5 мс без подвійної оплати за вихідний трафік публічним інтернетом або перевантаження філійного MPLS міжхмарними копіями.'
        },
        {
          q: 'Яку приховану пастку резервування команди часто пропускають, замовляючи два віртуальні крос-з’єднання Equinix або Megaport?',
          a: 'B1-B2: Обидва з’єднання можуть випадково проходити через той самий фізичний майданчик або оптичний кабель. Деталі Senior: Завжди запитуйте та перевіряйте диверсифікацію трас — окремі будівлі IBX / метрополії, окремі локації пірингу ExpressRoute, окремі пристрої AWS Direct Connect і різних базових волоконних операторів — інакше єдине планове обслуговування покладе обидва «резервовані» канали.'
        },
        {
          q: 'Як обґрунтувати щомісячну вартість колокаційних концентраторів NaaS перед фінансовим директором (CFO)?',
          a: 'B1-B2: Покажіть, як нижча плата за вихід із хмари, скасування дорогих каналів MPLS та уникнення оренди власних ЦОД окуповують ці вузли. Деталі Senior: Побудуйте трирічну модель TCO, порівнявши (a) магістраль MPLS + фізичний колокаційний ЦОД (CapEx/OpEx) та (b) локальний DIA + щомісячний OpEx Equinix/Megaport + знижку на приватний cloud egress. Зазвичай багатохмарні компанії з великим обсягом вихідного трафіку виходять на точку беззбитковості за 12–18 місяців.'
        }
      ]
    },
    {
      title: 'Połączenia między sieciami i kolokacja — chmurowe punkty wymiany Equinix/Megaport a bezpośredni IPsec',
      designBrief:
        'Oceń, kiedy umieszczać wirtualne lub fizyczne koncentratory Catalyst SD-WAN w niezależnych od operatora kolokacyjnych punktach wymiany (Equinix Network Edge, Megaport Virtual Edge) dla prywatnego dostępu do chmury przez środkową milę, a kiedy stosować bezpośredni IPsec przez publiczny internet.',
      overview:
        'Przesyłanie dużych wolumenów ruchu ERP, replikacji baz danych czy przepływów wielochmurowych z setek oddziałów bezpośrednio przez publiczny internet IPsec do AWS/Azure/GCP naraża aplikacje na nieprzewidywalny jitter peeringu ISP i wysokie opłaty za ruch wychodzący z chmury. **Kolokacyjne punkty wymiany NaaS**, takie jak **Equinix Fabric / Network Edge** oraz **Megaport Virtual Edge (MVE)**, utrzymują koncentratory Catalyst 8000V tuż przy wejściach do chmury (Direct Connect, ExpressRoute, Cloud Interconnect) przez prywatne magistrale środkowej mili warstwy 2/3.',
      keyConcepts: [
        {
          term: 'Odciążenie na prywatną środkową milę',
          detail:
            'Oddziały łączą się krótkimi lokalnymi odcinkami DIA do najbliższego miejskiego PoP Equinix/Megaport (10–20 ms RTT), a następnie korzystają z deterministycznego prywatnego szkieletu światłowodowego z SLA do odległych regionów lub hiperskalerów — omijając transoceaniczne zatory publicznego internetu.'
        },
        {
          term: 'Optymalizacja kosztów chmurowego ruchu wychodzącego (egress)',
          detail:
            'Publiczny ruch wychodzący z AWS/Azure/GCP kosztuje za GB znacznie więcej niż ruch przez prywatne obwody wirtualne Direct Connect / ExpressRoute. Obciążenia o dużym wolumenie egress często zwracają opłaty za wirtualny router kolokacyjny samymi oszczędnościami na transmisji wychodzącej.'
        },
        {
          term: 'Szybkość wdrożenia Virtual Edge',
          detail:
            'Zamiast wysyłać sprzęt szafowy i podpisywać 36-miesięczne umowy najmu klatek, Equinix Network Edge i Megaport MVE uruchamiają instancje Catalyst 8000V oraz wirtualne połączenia krzyżowe (VXC) przez API/portal w kilka minut z elastycznym rozliczaniem miesięcznym.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dywersyfikacja między dwoma metropoliami',
          detail:
            'Zawsze wdrażaj kolokacyjne koncentratory SD-WAN w dwóch geograficznie odległych metropoliach (np. Ashburn + Dallas, Frankfurt + Amsterdam) z użyciem różnych dostawców wejść Direct Connect/ExpressRoute, aby awaria jednego obiektu nigdy nie odcięła dostępu do chmury.'
        },
        {
          title: 'Zgodność z rdzeniem MRF',
          detail:
            'Naturalnie pozycjonuj wirtualne koncentratory Catalyst 8000V w Equinix/Megaport jako **MRF Border Routers** (szkielet Core `region-id 0` od strony operatorskich VXC; Access `region-id 1..N` od strony lokalnych oddziałów).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zweryfikuj licencjonowanie przepustowości (poziomy DNA Advantage/Premier) oraz dobór vCPU na wirtualnej platformie kolokacyjnej przed zamówieniem łączy. **Ryzyko:** puszczenie zarówno podstawowego, jak i zapasowego VXC tym samym fizycznym włóknem operatora lub w tym samym budynku Equinix IBX niweczy redundancję.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Utrzymuj bezpośrednie tunele IPsec oddział–chmura skonfigurowane jako ścieżkę zapasową o niższej preferencji w polityce OMP/AAR, aby w razie całkowitej awarii miejskiego VXC ruch płynnie przeszedł na publiczny internet IPsec.'
        }
      ],
      cliTitles: [
        'Weryfikacja interfejsów podwójnych VXC i BGP na kolokacyjnym Virtual Edge (Simulated evidence)',
        'Weryfikacja separacji tuneli prywatnego szkieletu kolokacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): kolokacyjny C8000V potwierdza aktywne prywatne VXC 2 Gbps do AWS Direct Connect (`AS 64512`) i Azure ExpressRoute (`AS 12076`), podczas gdy `show sdwan bfd sessions` oddziela lokalny dostęp oddziałów `biz-internet` od międzymiejskiego szkieletu `private1`.',
      troubleshooting: [
        {
          symptom: 'Sesja BGP na Direct Connect / ExpressRoute VXC zrywa się podczas szczytowych kopii zapasowych w chmurze',
          causes: [
            'Poziom licencji przepustowości wirtualnego routera dławi ruch poniżej zakontraktowanej przepływności VXC.',
            'Niezgodność MTU lub narzut VLAN Q-in-Q na porcie chmurowej giełdy L2 powodujący fragmentację.'
          ],
          resolution: [
            'Sprawdź `show license summary` oraz `show platform hardware qfp active feature license` pod kątem odrzuceń licencyjnych.',
            'Potwierdź, że MTU interfejsu odpowiada specyfikacji VXC dostawcy (zwykle 1500 standardowo lub 9001 jumbo tam, gdzie jest wspierane).'
          ]
        },
        {
          symptom: 'Oddziały łączą się z kolokacyjnym PoP na niewłaściwym kontynencie, zwiększając RTT',
          causes: [
            'Brak polityki sterowania regionalną przynależnością (Affinity/MRF), przez co OMP rozgłasza wszystkie huby kolokacyjne na równi.',
            'Niezgodność DNS/georoutingu przy odkrywaniu publicznego adresu WAN IP.'
          ],
          resolution: [
            'Przypisz oddziały do lokalnego kolokacyjnego Bordera/Huba za pomocą `region-id` lub jawnej preferencji OMP w centralnej polityce sterowania.',
            'Zweryfikuj aktywną ścieżkę poleceniem `show sdwan app-route stats`.'
          ]
        }
      ],
      labExercise: {
        title: 'Macierz decyzyjna: punkt wymiany kolokacyjnej vs bezpośredni IPsec',
        objectives: [
          'Porównać opóźnienie, koszt egress i szybkość wdrożenia dla 3 profili przedsiębiorstw.',
          'Osadzić dwumetropolitalną topologię Equinix/Megaport w schemacie MRF.',
          'Zdefiniować pytania audytowe dotyczące fizycznej dywersyfikacji operatorów.'
        ],
        steps: [
          'Oceń Direct IPsec, Single-Metro Colo oraz Dual-Metro Colo w kategoriach SLA, kosztów i zwinności operacyjnej.',
          'Zaprojektuj podwójny peering VXC z użyciem transportowych adresów IP z RFC 5737 (`198.51.100.0/24`) dla AWS DX i Azure ER.',
          'Wypisz 4 sprawdzenia dywersyfikacji fizycznej, których należy zażądać od dostawcy kolokacji przed odbiorem.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy umieszczenie koncentratorów SD-WAN w Equinix lub Megaport wygrywa z bezpośrednim IPsec przez publiczny internet?',
          a: 'B1-B2: Gdy masz intensywny ruch wielochmurowy, rygorystyczne cele opóźnień lub wysokie rachunki za egress z chmury. Szczegóły Senior: Bezpośredni internetowy IPsec jest najtańszy dla oddziałów o małym paśmie korzystających z SaaS. Punkty kolokacyjne wygrywają, gdy potrzebujesz deterministycznych SLA środkowej mili między kontynentami, prywatnych połączeń <5 ms do AWS/Azure/GCP oraz niższych stawek egress Direct Connect/ExpressRoute w porównaniu z publicznym internetem.'
        },
        {
          q: 'Jak wirtualne routery w kolokacji upraszczają routing wielochmurowy między AWS a Azure?',
          a: 'B1-B2: Zamiast zawracać ruch do firmowego centrum danych, AWS i Azure łączą się bezpośrednio w hubie kolokacyjnym. Szczegóły Senior: Jedna para C8000V w Equinix/Megaport terminuje lokalnie zarówno VXC AWS DX, jak i Azure ER, egzekwując centralną politykę bezpieczeństwa/VRF z opóźnieniem ~2–5 ms bez podwójnych opłat za publiczny internetowy egress ani przeciążania oddziałowego MPLS kopiami międzychmurowymi.'
        },
        {
          q: 'Jaką ukrytą pułapkę redundancji zespoły przeoczają przy zamawianiu dwóch wirtualnych połączeń krzyżowych Equinix lub Megaport?',
          a: 'B1-B2: Oba połączenia mogą przypadkowo współdzielić ten sam fizyczny budynek lub kabel światłowodowy. Szczegóły Senior: Zawsze żądaj i audytuj dywersyfikację tras — osobne budynki IBX / metropolie, osobne lokalizacje peeringowe ExpressRoute, osobne urządzenia AWS Direct Connect oraz różnych bazowych operatorów światłowodowych — inaczej pojedyncza konserwacja odetnie oba „redundantne” łącza.'
        },
        {
          q: 'Jak uzasadnić miesięczny koszt kolokacyjnych hubów NaaS przed dyrektorem finansowym (CFO)?',
          a: 'B1-B2: Pokaż, jak niższe opłaty za egress z chmury, rezygnacja z łączy MPLS i uniknięcie najmu fizycznego centrum danych spłacają te huby. Szczegóły Senior: Zbuduj 3-letni model TCO porównujący (a) szkielet MPLS + fizyczne kolokacyjne DC (CapEx/OpEx) z (b) lokalnym DIA + miesięcznym OpEx Equinix/Megaport + rabatem na prywatny egress chmurowy. Przedsiębiorstwa o wysokim egress wielochmurowym zwykle osiągają próg rentowności w ciągu 12–18 miesięcy.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-ha-manager-cluster
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ha-manager-cluster',
    {
      title: 'Кластер Manager (vManage) — кворум у тривузловому кластері, запобігання розщепленню та вибір ресурсів',
      designBrief:
        'Спроєктуйте стійкий кластер Catalyst SD-WAN Manager (vManage) із 3 або 6 вузлів із суворими обмеженнями RTT, механізмами кворуму, захистом від розщеплення та розрахунком дискового простору й IOPS для телеметрії корпоративного масштабу.',
      overview:
        'Одиночний екземпляр Manager (vManage) є єдиною точкою відмови для розгортання конфігурацій, моніторингу та автоматизації через API. **Кластеризація Manager** об’єднує **3 вузли** (мінімальний непарний кворум; ніколи не 2 вузли) через високошвидкісні канали з малою затримкою (рекомендовано <50 мс RTT, жорсткий максимум <100 мс), забезпечуючи високу доступність Active-Active для бази конфігурацій Neo4j, черги повідомлень (Kafka) та бази статистики (Elasticsearch/OpenSearch).',
      keyConcepts: [
        {
          term: 'Непарний кворум і захист від розщеплення (Split-Brain)',
          detail:
            'Тривузловий кластер вимагає, щоб щонайменше **2 з 3 вузлів** залишалися онлайн та досяжними для вибору лідера й дозволу запису конфігурацій. Двовузловий кластер не підтримується, оскільки втрата одного вузла руйнує кворум (`50%`), блокуючи застосування змін і створюючи ризик розщеплення.'
        },
        {
          term: 'Міжкластерний RTT і смуга пропускання',
          detail:
            'Реплікація баз даних кластера потребує виділених приватних інтерфейсів із **<50 мс RTT** (максимум 100 мс підтримується для геокластерів із застереженнями), низькою втратою пакетів (<0.1%) і каналами щонайменше 1–10 Gbps залежно від інтенсивності збору статистики.'
        },
        {
          term: 'Незалежність площин керування й даних',
          detail:
            'Якщо весь кластер Manager вийде з ладу, **наявне пересилання мережевого трафіку НЕ зупиниться**. Маршрутизатори продовжать передавати пакети через тунелі BFD/IPsec, а Controllers (vSmart) продовжать обмінюватися маршрутами OMP. Ви втрачаєте лише редагування конфігурацій, панелі телеметрії та API-налаштування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розрахунок обчислювальних ресурсів і дискових IOPS',
          detail:
            'Дотримуйтеся офіційних Cisco Sizing Guidelines відповідно до кількості вузлів (наприклад, 16–32 vCPU, 64–128 GB RAM, SSD-розділ `/opt/data` із високим IOPS для Elasticsearch/Statistics DB). Недостатній дисковий IOPS є причиною №1 нестабільності кластера.'
        },
        {
          title: 'Виділений кластерний інтерфейс',
          detail:
            'Ізолюйте внутрішньокластерний трафік (виділений інтерфейс `eth1` або `eth2` поза VPN 0) від трафіку керування користувачів і WAN, щоб інтенсивні виклики API або DDoS-зонди ніколи не перевантажували синхронізацію сигналів життя Kafka/Neo4j.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Усі 3 вузли Manager повинні мати **абсолютно однакову версію ПЗ** перед об’єднанням у кластер. **Ризик:** розтягування тривузлового кластера через канали з великою затримкою (>100 мс), наприклад трансатлантичні лінії, спричиняє постійне розщеплення баз даних і непомітне пошкодження Configuration DB.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед додаванням або заміною вузла кластера завжди створюйте зовнішню резервну копію Configuration DB. Якщо один вузол увійшов у невідновний стан split-brain, ізолюйте його від мережі кластера, коректно видаліть через Cluster Management, розгорніть чистий OVA ідентичної версії та знову приєднайте до кластера.'
        }
      ],
      cliTitles: [
        'Перевірка стану та кворуму кластера Manager (Simulated evidence)',
        'Перевірка дискового простору та базового RTT кластера (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cluster status` підтверджує, що всі 3 вузли (`10.100.1.11-13`) мають статус REACHABLE та READY. Усі мікросервіси NMS (`configuration-db`, `messaging-server`, `statistics-db`) звітують `running`, а заповнення `/opt/data` залишається нижчим за 70%.',
      troubleshooting: [
        {
          symptom: 'Інтерфейс Manager UI переходить у режим лише для читання й повертає помилки "Cluster does not have quorum"',
          causes: [
            'Два з трьох вузлів втратили зв’язність через сегментацію мережі L2/L3, збій гіпервізора чи блокування міжмережевим екраном.',
            'Заповнення диска `/opt/data` досягло >95%, що спричинило аварійне завершення служб Elasticsearch/Neo4j.'
          ],
          resolution: [
            'Відновіть мережеву зв’язність між вузлами на виділеному кластерному інтерфейсі (TCP-порти для Kafka/Neo4j/ES).',
            'Перевірте `show cluster status` і `df -h /opt/data`; очистьте застарілі журнали або розширте сховище лише за процедурою Cisco TAC.'
          ]
        },
        {
          symptom: 'Застосування конфігурацій зависає безкінечно або не синхронізується з вторинними вузлами',
          causes: [
            'Висока затримка дискового IOPS спричиняє відставання споживача Kafka або тайм-аути Neo4j.',
            'Розходження годинників (порушена синхронізація NTP) між трьома ВМ Manager.'
          ],
          resolution: [
            'Перевірте синхронізацію NTP (`show ntp associations`) на всіх 3 вузлах — утримуйте розбіжність <50 мс.',
            'Перевірте `request nms configuration-db status` і показники диска `iostat` у vshell; перенесіть `/opt/data` на рівень NVMe/SSD у разі перевантаження.'
          ]
        }
      ],
      labExercise: {
        title: 'Розрахунок і валідація проєкту тривузлового кластера Manager',
        objectives: [
          'Розрахувати vCPU, RAM та SSD IOPS для 500 граничних вузлів SD-WAN.',
          'Перевірити виділену кластерну мережу й матрицю портів міжмережевого екрана.',
          'Задокументувати послідовність відновлення після виходу з ладу одного вузла.'
        ],
        steps: [
          'Розмістіть 3 вузли Manager (`10.100.1.11-13`) у двох локальних AZ із виділеною кластерною підмережею `eth1`.',
          'Зафіксуйте джерела NTP і підтвердьте дотримання SLA <50 мс RTT.',
          'Напишіть 5-крокову інструкцію видалення несправного вузла й приєднання чистої заміни з OVA.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому кластер Catalyst SD-WAN Manager ніколи не можна розгортати з 2 вузлами?',
          a: 'B1-B2: При 2 вузлах втрата одного руйнує більшість, необхідну для узгодження змін. Деталі Senior: Кворум вимагає `floor(N/2) + 1`. Для N=2 кворум дорівнює 2 (нульова відмовостійкість); втрата будь-якого вузла переводить кластер у режим лише для читання й створює ризик розщеплення при обриві міжузлового зв’язку. Завжди розгортайте 1 (лабораторія/мала мережа), 3 (стандартна корпоративна HA) або 6 (великий масштаб).'
        },
        {
          q: 'Якщо всі 3 вузли Manager вийдуть із ладу одночасно, чи зупиниться трафік між філіями?',
          a: 'B1-B2: Ні, користувацький трафік продовжує працювати; зникає лише керування та панелі моніторингу. Деталі Senior: Manager — це суто площина адміністрування. Наявні тунелі IPsec/BFD залишаються активними в площині даних, а Controllers (vSmart) продовжують обмін маршрутами OMP у площині керування. Тимчасово зупиняються лише оновлення конфігурацій, поновлення сертифікатів і видимість GUI/API до відновлення Manager.'
        },
        {
          q: 'Яке інфраструктурне вузьке місце №1 найчастіше ламає справні кластери Manager у робочому середовищі?',
          a: 'B1-B2: Повільні диски на хості віртуальної машини. Деталі Senior: Збір телеметрії з сотень маршрутизаторів безперервно навантажує Elasticsearch/OpenSearch і Kafka. Розміщення `/opt/data` на шпиндельних HDD або перевантажених масивах SAN різко підвищує очікування вводу-виводу (I/O wait), що призводить до тайм-аутів сигналів життя кластера і спонтанного виключення вузлів.'
        },
        {
          q: 'Чи варто розтягувати тривузловий кластер Manager між США, Європою та Азією?',
          a: 'B1-B2: Ні, затримка між континентами завелика для тісно зв’язаного кластера. Деталі Senior: Міжкластерна синхронізація баз даних вимагає малого RTT (ідеально <50 мс, жорсткий максимум <100 мс). Трансатлантичні та транстихоокеанські канали спричиняють постійні втрати кворуму. Натомість розміщуйте тривузловий кластер у двох сусідніх AZ/ЦОД у межах одного регіону і підтримуйте автоматизовані зовнішні резервні копії для холодного/теплого DR на іншому континенті.'
        }
      ]
    },
    {
      title: 'Klaster Manager (vManage) — kworum w klastrze trzech węzłów, zapobieganie rozszczepieniu i dobór zasobów',
      designBrief:
        'Zaprojektuj odporny klaster Catalyst SD-WAN Manager (vManage) z 3 lub 6 węzłów ze ścisłymi limitami RTT, mechanizmami kworum, ochroną przed rozszczepieniem i doborem pojemności dysków oraz IOPS dla telemetrii w skali przedsiębiorstwa.',
      overview:
        'Pojedyncza instancja Manager (vManage) stanowi pojedynczy punkt awarii dla wypychania konfiguracji, monitorowania i automatyzacji API. **Klastrowanie Managera** łączy **3 węzły** (minimalne nieparzyste kworum; nigdy 2 węzły) szybkimi łączami o niskim opóźnieniu (zalecane <50 ms RTT, twardy limit <100 ms), zapewniając wysoką dostępność Active-Active dla bazy konfiguracji Neo4j, kolejki komunikatów (Kafka) oraz bazy statystyk (Elasticsearch/OpenSearch).',
      keyConcepts: [
        {
          term: 'Nieparzyste kworum i ochrona przed rozszczepieniem (Split-Brain)',
          detail:
            'Klaster 3-węzłowy wymaga, aby co najmniej **2 z 3 węzłów** pozostawały online i osiągalne, by wybrać lidera oraz zezwolić na zapis konfiguracji. Klaster 2-węzłowy nie jest wspierany, ponieważ utrata jednego węzła łamie kworum (`50%`), wstrzymując wypychanie zmian i grożąc rozszczepieniem.'
        },
        {
          term: 'Międzyklastrowy RTT i przepustowość',
          detail:
            'Replikacja baz danych klastra wymaga dedykowanych interfejsów prywatnych o **<50 ms RTT** (maksymalnie 100 ms wspierane dla geoklastrów z zastrzeżeniami), niskiej utraty pakietów (<0.1%) i łączy co najmniej 1–10 Gbps zależnie od tempa napływu statystyk.'
        },
        {
          term: 'Niezależność płaszczyzn sterowania i danych',
          detail:
            'Jeśli cały klaster Manager ulegnie awarii, **bieżące przekazywanie ruchu sieciowego NIE zatrzymuje się**. Routery dalej przesyłają pakiety tunelami BFD/IPsec, a Controllers (vSmart) nadal wymieniają trasy OMP. Tracisz wyłącznie edycję konfiguracji, pulpity telemetrii i udostępnianie przez API.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dobór mocy obliczeniowej i dyskowych IOPS',
          detail:
            'Dopasuj parametry do oficjalnych Cisco Sizing Guidelines według liczby węzłów (np. 16–32 vCPU, 64–128 GB RAM, partycja `/opt/data` na dyskach SSD o wysokim IOPS dla Elasticsearch/Statistics DB). Niedoszacowany IOPS dyskowy to przyczyna nr 1 niestabilności klastra.'
        },
        {
          title: 'Dedykowany interfejs klastrowy',
          detail:
            'Odizoluj ruch wewnątrzklastrowy (dedykowany interfejs `eth1` lub `eth2` poza VPN 0) od ruchu zarządzania użytkowników i WAN, aby ciężkie wywołania API lub skany DDoS nigdy nie zagłodziły synchronizacji heartbeat Kafka/Neo4j.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wszystkie 3 węzły Manager muszą mieć **dokładnie tę samą wersję oprogramowania** przed utworzeniem klastra. **Ryzyko:** rozciągnięcie 3-węzłowego klastra przez łącza o dużym opóźnieniu (>100 ms), np. transatlantyckie, powoduje ciągłe rozszczepienia baz danych i ciche uszkodzenie Configuration DB.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed dodaniem lub wymianą węzła klastra zawsze wykonaj zewnętrzną kopię zapasową Configuration DB. Jeśli pojedynczy węzeł wejdzie w nienaprawialny split-brain, odizoluj go od sieci klastra, usuń czysto przez Cluster Management, wdróż świeży OVA w identycznej wersji i przyłącz ponownie.'
        }
      ],
      cliTitles: [
        'Sprawdzenie stanu i kworum klastra Manager (Simulated evidence)',
        'Sprawdzenie miejsca na dysku i bazowego RTT klastra (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cluster status` potwierdza wszystkie 3 węzły (`10.100.1.11-13`) jako REACHABLE i READY. Wszystkie mikrousługi NMS (`configuration-db`, `messaging-server`, `statistics-db`) raportują `running`, a zajętość `/opt/data` utrzymuje się poniżej 70%.',
      troubleshooting: [
        {
          symptom: 'Interfejs Manager UI przechodzi w tryb tylko do odczytu i zwraca błędy "Cluster does not have quorum"',
          causes: [
            'Dwa z trzech węzłów utraciły łączność z powodu podziału sieci L2/L3, awarii hosta VM lub blokady na zaporze.',
            'Zajętość dysku `/opt/data` osiągnęła >95%, powodując awarię usług Elasticsearch/Neo4j.'
          ],
          resolution: [
            'Przywróć łączność sieciową między węzłami na dedykowanym interfejsie klastrowym (porty TCP dla Kafka/Neo4j/ES).',
            'Sprawdź `show cluster status` i `df -h /opt/data`; usuń przestarzałe logi lub powiększ przestrzeń dyskową wyłącznie według procedury Cisco TAC.'
          ]
        },
        {
          symptom: 'Wypychanie konfiguracji zawiesza się bez końca lub nie synchronizuje z węzłami zapasowymi',
          causes: [
            'Wysokie opóźnienie IOPS dysku powoduje opóźnienie konsumenta Kafka lub przekroczenia limitu czasu Neo4j.',
            'Dryf zegara (brak synchronizacji NTP) między trzema maszynami wirtualnymi Manager.'
          ],
          resolution: [
            'Sprawdź synchronizację NTP (`show ntp associations`) na wszystkich 3 węzłach — utrzymuj dryf <50 ms.',
            'Sprawdź `request nms configuration-db status` oraz `iostat` dysku w vshell; przenieś `/opt/data` na warstwę NVMe/SSD w razie wysycenia.'
          ]
        }
      ],
      labExercise: {
        title: 'Wymiarowanie i walidacja projektu 3-węzłowego klastra Manager',
        objectives: [
          'Obliczyć vCPU, RAM i SSD IOPS dla 500 urządzeń brzegowych SD-WAN.',
          'Zweryfikować dedykowaną sieć klastrową i macierz portów zapory.',
          'Udokumentować sekwencję odtwarzania po awarii pojedynczego węzła.'
        ],
        steps: [
          'Rozmieść 3 węzły Manager (`10.100.1.11-13`) w 2 lokalnych strefach AZ z dedykowaną podsiecią klastrową `eth1`.',
          'Zanotuj źródła NTP stratum i potwierdź spełnienie SLA <50 ms RTT.',
          'Napisz 5-etapową procedurę usunięcia uszkodzonego węzła i dołączenia czystego zamiennika z OVA.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego klastra Catalyst SD-WAN Manager nigdy nie można wdrożyć z 2 węzłami?',
          a: 'B1-B2: Przy 2 węzłach utrata jednego łamie większość potrzebną do uzgadniania zmian. Szczegóły Senior: Kworum wymaga `floor(N/2) + 1`. Dla N=2 kworum wynosi 2 (zerowa odporność na awarie); utrata któregokolwiek węzła przełącza klaster w tryb tylko do odczytu i grozi rozszczepieniem przy zerwaniu łącza międzywęzłowego. Zawsze wdrażaj 1 (lab/mała sieć), 3 (standardowe HA przedsiębiorstwa) lub 6 (ogromna skala).'
        },
        {
          q: 'Jeśli wszystkie 3 węzły Manager ulegną awarii jednocześnie, czy ruch między oddziałami przestanie działać?',
          a: 'B1-B2: Nie, ruch użytkowników działa dalej; tracisz tylko zarządzanie i pulpity. Szczegóły Senior: Manager to wyłącznie płaszczyzna zarządzania. Istniejące tunele IPsec/BFD pozostają aktywne w płaszczyźnie danych, a Controllers (vSmart) nadal wymieniają trasy OMP w płaszczyźnie sterowania. Wstrzymane zostają tylko wypychanie konfiguracji, odnawianie certyfikatów i widoczność GUI/API do czasu odtworzenia Managera.'
        },
        {
          q: 'Jakie jest wąskie gardło infrastruktury nr 1, które psuje zdrowe klastry Manager w produkcji?',
          a: 'B1-B2: Wolne dyski twarde na hoście maszyny wirtualnej. Szczegóły Senior: Napływ telemetrii z setek routerów nieustannie obciąża Elasticsearch/OpenSearch i Kafkę. Uruchamianie `/opt/data` na dyskach talerzowych lub przeciążonych macierzach SAN podnosi I/O wait, wywołując przekroczenia limitów czasu heartbeat klastra i spontaniczne wyrzucanie węzłów.'
        },
        {
          q: 'Czy należy rozciągać 3-węzłowy klaster Manager między USA, Europą i Azją?',
          a: 'B1-B2: Nie, opóźnienie między kontynentami jest zbyt duże dla ciasno sprzężonego klastra. Szczegóły Senior: Międzyklastrowa synchronizacja baz danych wymaga niskiego RTT (idealnie <50 ms, twardy limit <100 ms). Łacza transatlantyckie i transpacyficzne wywołują ciągłe wahania kworum. Zamiast tego umieść 3-węzłowy klaster w dwóch sąsiednich strefach AZ/centrach danych w jednym regionie i utrzymuj automatyczne kopie zewnętrzne do zimnego/ciepłego DR na drugim kontynencie.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-ha-controller-dr
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ha-controller-dr',
    {
      title: 'Аварійне відновлення площини керування — географічне резервування контролерів та інструкції з відновлення',
      designBrief:
        'Спроєктуйте географічно резервовані SD-WAN Controller (vSmart) і Validator (vBond) у кількох хмарних регіонах або ЦОД із чіткими процедурами DR на випадок повної втрати регіону.',
      overview:
        'На відміну від тісно зв’язаного кластера Manager, **Controllers (vSmart)** і **Validators (vBond)** є легковагими площинами керування, які не потребують інтенсивної синхронізації стану і чудово працюють при **географічному розподілі** між континентами або окремими хмарними регіонами (наприклад, AWS `us-east-1` + `eu-central-1` або два локальні ЦОД). У поєднанні з DNS-розпізнаванням Validator за FQDN втрата цілого хмарного регіону не порушує стабільність оверлею філій.',
      keyConcepts: [
        {
          term: 'Циклічний DNS (Round-Robin) для Validator (vBond)',
          detail:
            'Налаштуйте всі граничні пристрої на єдине публічне ім’я **FQDN** (наприклад, `vbond.corp-sdwan.example`), підкріплене кількома A-записами, що вказують на географічно резервовані IP-адреси Validator. Якщо один регіон зникає, філії автоматично повторюють спробу до наступної IP-адреси під час підключення чи повторної реєстрації керування.'
        },
        {
          term: 'Подвійне підключення до Controller (vSmart)',
          detail:
            'Кожен граничний маршрутизатор підтримує одночасні керівні з’єднання DTLS/TLS щонайменше до **двох контролерів** (`max-control-connections`), в ідеалі розміщених у різних регіонах або доменах відмов. Втрата одного Controller спричиняє нульове переривання площини даних.'
        },
        {
          term: 'Розділення показників RTO та RPO',
          detail:
            'Оскільки наявні маршрути OMP залишаються закешованими під час збоїв Controller (таймер Graceful Restart), **RTO площини керування** при втраті регіону фактично становить 0 секунд (уцілілі контролери перебирають роботу). RPO відновлення Manager залежить від регулярності ваших автоматичних зовнішніх резервних копій (щоденних/щогодинних).'
        }
      ],
      architectureDetails: [
        {
          title: 'Налаштування таймера Graceful Restart',
          detail:
            'Граничні вузли кешують маршрути OMP під час одночасної втрати всіх контролерів протягом часу `omp graceful-restart-timer` (типово 12 годин, налаштовується до 7 діб). Цей «автономний режим» (headless mode) дає критичні години на відновлення за процедурою DR.'
        },
        {
          title: 'Зберігання сертифікатів і Root CA в ізольованому сховищі',
          detail:
            'Зберігайте приватний ключ Enterprise Root CA, підписані сертифікати контролерів і зашифровані резервні копії Manager в автономному/незмінному сховищі (окремому від основного хмарного облікового запису чи ЦОД), щоб ви могли перебудувати контролери навіть після атаки програм-вимагачів або повної втрати облікового запису.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди розгортайте контролери парами в незалежних доменах відмов (різні регіони AWS, регіони Azure або незалежні енергомережі). **Ризик:** завершення строку дії сертифіката Enterprise Root CA одночасно виводить з ладу всі керівні з’єднання DTLS/TLS по всьому світу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час тестування перемикання DR ніколи не видаляйте записи DNS основного регіону, доки Manager/Controllers у вторинному регіоні не пройдуть повні перевірки керівних з’єднань і підключення тестової філії. Підтримуйте низький TTL (60–300 с) для FQDN Validator.'
        }
      ],
      cliTitles: [
        'Перевірка з’єднань із двома регіональними контролерами на граничному вузлі (Simulated evidence)',
        'Перевірка OMP Graceful Restart і дат завершення дії сертифікатів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): граничний вузол підтримує активні керівні з’єднання DTLS із двома географічно резервованими Controllers (`10.100.2.11` US-East та `198.51.100.21` / `10.100.3.11` EU-Central). OMP Graceful Restart увімкнено (43 200 с / 12 год), а строк дії сертифіката поширюється за 2030 рік.',
      troubleshooting: [
        {
          symptom: 'Граничний маршрутизатор з’єднується з уцілілим Controller, але не може повторно підключитися після перезавантаження під час регіонального збою',
          causes: [
            'FQDN Validator розпізнається лише в IP-адресу відмовленого регіону (немає кількох A-записів DNS або перемикання за перевіркою стану).',
            'На міжмережевому екрані у вторинному регіоні відсутні правила дозволу DTLS для UDP 12346/12446.'
          ],
          resolution: [
            'Перевірте, чи `nslookup vbond.corp-sdwan.example` повертає всі активні публічні IP-адреси Validator.',
            'Перевірте групи безпеки / міжмережеві екрани вторинного регіону та команду `show orchestrator connections` на Validator.'
          ]
        },
        {
          symptom: 'Усі маршрутизатори одночасно втрачають керівні з’єднання після планової ротації CA',
          causes: [
            'Ланцюжок сертифіката Root CA було передано на Controllers/Validators раніше, ніж усі Edge завершили синхронізацію нового Root CA.',
            'Завершився строк дії кінцевого сертифіката на одному з Controller або Validator.'
          ],
          resolution: [
            'Завжди дотримуйтеся адитивного перекриття двох CA: спершу додайте новий Root CA поруч зі старим Root CA глобально перед підписанням нових сертифікатів пристроїв.',
            'Відстежуйте строк дії сертифікатів з автоматичними сповіщеннями за 90, 60 і 30 днів до завершення.'
          ]
        }
      ],
      labExercise: {
        title: 'Розробка інструкції DR для географічно резервованої площини керування',
        objectives: [
          'Спроєктувати розміщення Validator/Controller у двох регіонах.',
          'Задокументувати параметри OMP Graceful Restart і DNS TTL.',
          'Написати 6-кроковий перелік відновлення DR на випадок повної втрати Region A.'
        ],
        steps: [
          'Розмістіть 2 Validators і 2 Controllers у Region A (`192.0.2.x`) та Region B (`198.51.100.x`).',
          'Встановіть DNS TTL на 120 с для `vbond.corp-sdwan.example`, що вказує на обидва регіони.',
          'Визначте точні пороги сповіщень для закінчення строку дії сертифікатів (90/60/30 днів) і втрати керівних з’єднань.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Controllers (vSmart) і Validators (vBond) легко географічно розподіляти, тоді як кластери Manager — ні?',
          a: 'B1-B2: Controllers і Validators не реплікують між собою великі важкі бази даних щосекунди. Деталі Senior: vSmart і vBond працюють незалежно в режимі active/active — кожен граничний вузол будує окремі керівні тунелі DTLS до кількох вузлів. На відміну від кластера Neo4j/Kafka/Elasticsearch у Manager (який вимагає <50 мс RTT), vSmart і vBond без проблем витримують міжконтинентальну затримку.'
        },
        {
          q: 'Що таке «headless mode» у Catalyst SD-WAN і як довго він захищає мережу?',
          a: 'B1-B2: Він дає маршрутизаторам змогу продовжувати пересилання трафіку за кешованими маршрутами, навіть якщо зникнуть усі контролери. Деталі Senior: Завдяки OMP Graceful Restart (`graceful-restart-timer`, типово 12 годин, налаштовується до 7 діб) граничні вузли зберігають останні відомі маршрути OMP і TLOC, а чинні тунелі IPsec/BFD залишаються активними — це дає час на відновлення контролерів із резервних копій DR.'
        },
        {
          q: 'Чому в конфігурації Validator (vBond) завжди слід використовувати FQDN замість жорстко прописаної IP-адреси?',
          a: 'B1-B2: Тому що доменне ім’я може вказувати на кілька резервних Validator на випадок відмови одного регіону. Деталі Senior: Жорстка прив’язка однієї IP-адреси Validator створює єдину точку відмови для первинного підключення, заміни RMA та повторного визначення NAT. Використання FQDN із низьким TTL, що повертає кілька географічно рознесених A-записів, забезпечує автоматичне клієнтське перемикання.'
        },
        {
          q: 'Що необхідно зберігати поза основним хмарним обліковим записом, щоб пережити катастрофічну атаку програм-вимагачів або видалення акаунта?',
          a: 'B1-B2: Ваші ключі шифрування, сертифікати та чисті резервні копії конфігурацій. Деталі Senior: Зберігайте незмінні зовнішні копії Manager Configuration DB, приватного ключа + ланцюжка Enterprise Root CA, файлу серійних номерів (`vedge.csv`) та облікових даних початкового запуску пристроїв в окремому ізольованому сховищі або вторинному хмарному акаунті з блокуванням видалення під захистом MFA.'
        }
      ]
    },
    {
      title: 'Odtwarzanie płaszczyzny sterowania po awarii — redundancja geograficzna kontrolerów i procedury odtwarzania',
      designBrief:
        'Zaprojektuj geograficznie redundantne SD-WAN Controller (vSmart) i Validator (vBond) w kilku regionach chmurowych lub centrach danych z jednoznacznymi procedurami DR na wypadek całkowitej utraty regionu.',
      overview:
        'W przeciwieństwie do ciasno sprzężonego klastra Manager, **Controllers (vSmart)** oraz **Validators (vBond)** to lekkie, przyjazne bezstanowości płaszczyzny sterowania, które świetnie sprawdzają się w **dystrybucji geograficznej** między kontynentami lub osobnymi regionami chmurowymi (np. AWS `us-east-1` + `eu-central-1` lub dwa własne DC). W połączeniu z rozwiązywaniem nazw Validatora opartym na FQDN utrata całego regionu chmury nie zakłóca stabilności nakładki oddziałów.',
      keyConcepts: [
        {
          term: 'DNS Round-Robin dla Validatora (vBond)',
          detail:
            'Skieruj wszystkie urządzenia brzegowe na jedną publiczną nazwę **FQDN** (np. `vbond.corp-sdwan.example`) wspieraną wieloma rekordami A rozłożonymi na geograficznie redundantne adresy IP Validatorów. Jeśli jeden region zniknie, oddziały automatycznie próbują kolejnego IP podczas przyłączania lub ponownej rejestracji sterowania.'
        },
        {
          term: 'Podwójne połączenie do Controllerów (vSmart)',
          detail:
            'Każdy router brzegowy utrzymuje jednoczesne połączenia sterujące DTLS/TLS do **co najmniej dwóch Controllerów** (`max-control-connections`), optymalnie umieszczonych w różnych regionach lub domenach awarii. Utrata jednego Controllera powoduje zerową przerwę w płaszczyźnie danych.'
        },
        {
          term: 'Rozdzielenie wskaźników RTO i RPO',
          detail:
            'Ponieważ istniejące trasy OMP pozostają w pamięci podręcznej podczas awarii Controllerów (timer Graceful Restart), **RTO płaszczyzny sterowania** przy utracie regionu wynosi praktycznie 0 sekund (ocalałe Controllery przejmują obsługę). RPO odtworzenia Managera zależy od rytmu automatycznych kopii zewnętrznych (dziennych/godzinowych).'
        }
      ],
      architectureDetails: [
        {
          title: 'Strojenie timera Graceful Restart',
          detail:
            'Urządzenia brzegowe utrzymują trasy OMP podczas jednoczesnej utraty wszystkich Controllerów przez czas `omp graceful-restart-timer` (domyślnie 12 godzin, konfigurowalny do 7 dni). Ten „tryb autonomiczny” (headless mode) daje kluczowe godziny na odtworzenie DR.'
        },
        {
          title: 'Depozyt certyfikatów i Root CA',
          detail:
            'Przechowuj klucz prywatny Enterprise Root CA, podpisane certyfikaty kontrolerów i zaszyfrowane kopie Managera w odizolowanym/niezmiennym skarbcu (oddzielnym od głównego konta chmurowego lub DC), aby móc odbudować kontrolery nawet po ataku ransomware lub całkowitej utracie konta.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze wdrażaj Controllery parami w niezależnych domenach awarii (różne regiony AWS, regiony Azure lub osobne sieci zasilania). **Ryzyko:** dopuszczenie do wygaśnięcia certyfikatu Enterprise Root CA unieruchamia jednocześnie wszystkie połączenia sterujące DTLS/TLS na całym świecie.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Podczas testów przełączenia DR nigdy nie usuwaj rekordów DNS regionu podstawowego, dopóki Manager/Controllers w regionie zapasowym nie przejdą pełnych kontroli połączeń sterujących i przyłączenia testowego oddziału. Utrzymuj niski TTL (60–300 s) na FQDN Validatora.'
        }
      ],
      cliTitles: [
        'Weryfikacja połączeń z dwuregionalnymi kontrolerami na urządzeniu brzegowym (Simulated evidence)',
        'Weryfikacja OMP Graceful Restart i dat wygaśnięcia certyfikatów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): urządzenie brzegowe utrzymuje aktywne połączenia sterujące DTLS z dwoma geograficznie redundantnymi Controllerami (`10.100.2.11` US-East i `198.51.100.21` / `10.100.3.11` EU-Central). OMP Graceful Restart jest włączony (43 200 s / 12 h), a ważność certyfikatu wykracza poza rok 2030.',
      troubleshooting: [
        {
          symptom: 'Router brzegowy łączy się z ocalałym Controllerem, ale nie potrafi przyłączyć się ponownie po restarcie w trakcie awarii regionu',
          causes: [
            'FQDN Validatora rozwiązuje się wyłącznie do adresu IP uszkodzonego regionu (brak wielu rekordów A w DNS lub przełączenia po teście kondycji).',
            'Zapora w regionie zapasowym nie ma reguł zezwalających DTLS dla UDP 12346/12446.'
          ],
          resolution: [
            'Sprawdź, czy `nslookup vbond.corp-sdwan.example` zwraca wszystkie żywe publiczne adresy IP Validatorów.',
            'Zweryfikuj grupy bezpieczeństwa/zapory regionu zapasowego oraz polecenie `show orchestrator connections` na Validatorze.'
          ]
        },
        {
          symptom: 'Wszystkie routery jednocześnie tracą połączenia sterujące po planowanej rotacji CA',
          causes: [
            'Łańcuch certyfikatu Root CA wypchnięto do Controllerów/Validatorów przed zakończeniem synchronizacji nowego Root CA przez wszystkie Edge.',
            'Wygasły certyfikat końcowy na jednym z Controllerów lub Validatorów.'
          ],
          resolution: [
            'Zawsze stosuj addytywne nakładanie się dwóch CA: najpierw dopisz globalnie nowy Root CA obok starego Root CA przed podpisaniem nowych certyfikatów urządzeń.',
            'Monitoruj wygasanie certyfikatów za pomocą automatycznych alertów na 90, 60 i 30 dni przed końcem ważności.'
          ]
        }
      ],
      labExercise: {
        title: 'Opracowanie procedury DR dla geograficznie redundantnej płaszczyzny sterowania',
        objectives: [
          'Rozplanować rozmieszczenie Validatorów/Controllerów w dwóch regionach.',
          'Udokumentować ustawienia OMP Graceful Restart i DNS TTL.',
          'Napisać 6-punktową listę kontrolną odtwarzania DR dla całkowitej utraty Regionu A.'
        ],
        steps: [
          'Umieść 2 Validatory i 2 Controllery w Regionie A (`192.0.2.x`) oraz Regionie B (`198.51.100.x`).',
          'Ustaw DNS TTL na 120 s dla `vbond.corp-sdwan.example` wskazującego na oba regiony.',
          'Określ dokładne progi alertów dla wygasania certyfikatów (90/60/30 dni) i utraty połączeń sterujących.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Controllery (vSmart) i Validatory (vBond) łatwo rozproszyć geograficznie, a klastrów Manager już nie?',
          a: 'B1-B2: Controllery i Validatory nie replikują między sobą co sekundę dużych, ciężkich baz danych. Szczegóły Senior: vSmart i vBond działają niezależnie w trybie active/active — każde urządzenie brzegowe buduje osobne tunele sterujące DTLS do wielu węzłów. W przeciwieństwie do klastra Neo4j/Kafka/Elasticsearch w Managerze (wymagającego <50 ms RTT), vSmart i vBond bez problemu znoszą opóźnienia międzykontynentalne.'
        },
        {
          q: 'Czym jest „headless mode” w Catalyst SD-WAN i jak długo chroni sieć?',
          a: 'B1-B2: Pozwala routerom dalej przekazywać ruch według zapamiętanych tras, nawet jeśli znikną wszystkie Controllery. Szczegóły Senior: Dzięki OMP Graceful Restart (`graceful-restart-timer`, domyślnie 12 godzin, konfigurowalne do 7 dni) urządzenia brzegowe utrzymują ostatnio znane trasy OMP i TLOC, a istniejące tunele IPsec/BFD pozostają aktywne — dając czas na odbudowę Controllerów z kopii DR.'
        },
        {
          q: 'Dlaczego konfiguracja Validatora (vBond) powinna zawsze używać FQDN zamiast wpisanego na stałe adresu IP?',
          a: 'B1-B2: Ponieważ nazwa domenowa może wskazywać wiele zapasowych Validatorów na wypadek awarii jednego regionu. Szczegóły Senior: Wpisanie na sztywno jednego IP Validatora tworzy pojedynczy punkt awarii przy przyłączaniu, wymianach RMA i ponownym wykrywaniu NAT. Użycie FQDN o niskim TTL zwracającego wiele geograficznie rozproszonych rekordów A umożliwia automatyczne przełączanie po stronie klienta.'
        },
        {
          q: 'Co musi być przechowywane poza głównym kontem chmurowym, aby przetrwać katastrofalny atak ransomware lub usunięcie konta?',
          a: 'B1-B2: Klucze szyfrowania, certyfikaty i czyste kopie zapasowe konfiguracji. Szczegóły Senior: Utrzymuj niezmienne kopie zewnętrzne Configuration DB Managera, klucza prywatnego + łańcucha Enterprise Root CA, pliku numerów seryjnych (`vedge.csv`) oraz poświadczeń rozruchowych urządzeń w osobnym skarbcu odizolowanym od sieci lub na drugim koncie chmurowym z blokadą usuwania chronioną przez MFA.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-ha-branch-dual-edge
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ha-branch-dual-edge',
    {
      title: 'Резервування філії з двома граничними вузлами — VRRP, TLOC Extension та інтеграція комутатора ядра',
      designBrief:
        'Усуньте єдині точки відмови в критичних філіях, поєднавши два граничні вузли Catalyst 8000 із резервуванням першого переходу через VRRP, перехресними з’єднаннями TLOC Extension і впорядкованою маршрутизацією рівня 3 на комутаторі ядра.',
      overview:
        'Один маршрутизатор SD-WAN у великій філії залишає всіх користувачів уразливими до збою обладнання або живлення — навіть за наявності двох каналів ISP. Еталонна схема **філії з двома граничними вузлами (Dual-Edge Branch)** поєднує два маршрутизатори (Edge-A та Edge-B), кожен із яких напряму термінує один ISP, з’єднані між собою лінком **TLOC Extension**, щоб *обидва* маршрутизатори досягали *обох* ISP, обслуговуючи LAN через **VRRP** (прості майданчики) або **eBGP/OSPF** до резервованого стека комутаторів ядра (великі кампуси).',
      keyConcepts: [
        {
          term: 'Механіка TLOC Extension',
          detail:
            'Edge-A простягає свій транспорт ISP-1 через виділений прямий L3-лінк (або ізольований VLAN) до Edge-B, а Edge-B простягає ISP-2 назад до Edge-A. Навіть якщо Edge-A вийде з ладу, Edge-B зберігає повний доступ до ISP-2 (а якщо впаде ISP-1, Edge-A й надалі пересилатиме трафік через ISP-2 на Edge-B).'
        },
        {
          term: 'VRRP проти динамічної маршрутизації ядра',
          detail:
            'Малі та середні філії запускають **VRRP** (RFC 5798) із відстеженням OMP безпосередньо на інтерфейсах SVI локальної мережі (VIP `10.10.20.1`). Великі кампуси замінюють VRRP на **eBGP або OSPF** між обома граничними вузлами та стеком ядра L3 для швидшого балансування навантаження ECMP і чистішого перерозподілу маршрутів.'
        },
        {
          term: 'Перемикання за частки секунди та відстеження (`track-omp`)',
          detail:
            'Поєднуйте VRRP із **відстеженням OMP/BFD** (`track-omp`), щоб у разі втрати граничним вузлом усіх транспортів WAN і зв’язності OMP при збереженому живленні він знижував пріоритет VRRP і забезпечував безшовне перемикання на вцілілого сусіда.'
        }
      ],
      architectureDetails: [
        {
          title: 'Симетричне пересилання та збереження стану (statefulness)',
          detail:
            'При використанні вбудованого stateful ZBFW/IPS на двох граничних вузлах асиметричне пересилання (вхід через Edge-A, вихід через Edge-B) розриває сеанси TCP! Узгодьте активний VRRP Master із пріоритетом вхідних маршрутів OMP/BGP.'
        },
        {
          title: 'MTU та NAT для TLOC Extension',
          detail:
            'Виділяйте окрему підмережу `/30` або `/31` для кожного напрямку TLOC Extension. Пам’ятайте, що інтерфейси з боку ISP потребують **увімкненого NAT** на маршрутизаторі, якому належить фізичний канал ISP, якщо використовуються приватні IP розширення.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Обидва граничні вузли філії повинні підключатися до **окремих ДБЖ/PDU** і різних комутаторів стека. **Ризик:** відсутність `track-omp` створює ситуацію «активної чорної діри», коли користувачі LAN продовжують надсилати пакети на ізольований вузол без жодного тунелю WAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною пріоритетів VRRP або адресації TLOC Extension збережіть консольний/OOB доступ до обох вузлів. У разі збою TLOC Extension вимкніть інтерфейс розширення (`shutdown`), щоб миттєво повернути незалежну роботу кожного вузла на одному власному ISP.'
        }
      ],
      cliTitles: [
        'Конфігурація VRRP на двох граничних вузлах із відстеженням OMP (Simulated evidence)',
        'Перевірка стану VRRP і тунелів TLOC Extension (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrrp brief` показує Edge-A (`10.10.20.2`, priority 110) у стані `Master` для VIP `10.10.20.1` з активним `track-omp`. `show sdwan bfd sessions` підтверджує стан UP як для локального транспорту `biz-internet`, так і для переданого через TLOC Extension транспорту `mpls`.',
      troubleshooting: [
        {
          symptom: 'Тунелі BGP/IPsec через TLOC Extension зависли у стані Down/Init на сусідньому маршрутизаторі',
          causes: [
            'Відсутній NAT overload або статичний типовий маршрут на власнику каналу TLOC Extension.',
            'VLAN перехресного лінка заблокований або MTU обрізаний на проміжному транковому порту комутатора.'
          ],
          resolution: [
            'Спершу перевірте `ping` через підмережу `/30` лінка TLOC Extension між Edge-A та Edge-B.',
            'Переконайтеся, що `tloc-extension <wan-interface>` вказує на точну назву активного інтерфейсу WAN, і перевірте трансляції NAT.'
          ]
        },
        {
          symptom: 'Асиметрична маршрутизація розриває сеанси VoIP/HTTPS під час перемикання active/standby на двох вузлах',
          causes: [
            'Edge-A є VRRP Master для вихідного трафіку LAN, тоді як віддалені концентратори надсилають зворотний трафік на Edge-B через рівний пріоритет OMP.',
            'Часті перемикання VRRP `preempt` під час нестабільних збоїв ISP.'
          ],
          resolution: [
            'Задайте вищий OMP preference на Edge-A, щоб вхідний зворотний трафік збігався з VRRP Master.',
            'Встановіть `preempt delay minimum 60` (або вимкніть preempt на нестабільних каналах) для стабілізації перемикання.'
          ]
        }
      ],
      labExercise: {
        title: 'Проєктування філії з двома граничними вузлами та TLOC Extension',
        objectives: [
          'Виділити підмережі `/30` TLOC Extension для подвійних транспортів.',
          'Налаштувати VRRP із `track-omp` і безпечною затримкою повернення (`preempt delay`).',
          'Визначити вхідний пріоритет OMP відповідно до VRRP Master.'
        ],
        steps: [
          'Сплануйте Edge-A (`10.10.20.2`, ISP-1) і Edge-B (`10.10.20.3`, ISP-2) із VIP `10.10.20.1`.',
          'Призначте підмережі TLOC Extension `172.16.1.0/30` (розширення ISP-1) і `172.16.1.4/30` (розширення ISP-2).',
          'Перевірте поведінку при послідовному відключенні WAN на Edge-A, LAN на Edge-A та живлення Edge-A.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо додавати лінк TLOC Extension між двома маршрутизаторами SD-WAN у філії?',
          a: 'B1-B2: Це дає змогу кожному маршрутизатору використовувати канал ISP іншого маршрутизатора, якщо його власний канал вийде з ладу. Деталі Senior: Без TLOC Extension втрата ISP-1 на Edge-A змушує повністю перемикати VRRP на Edge-B і позбавляє Edge-A доступу до MPLS/ISP-2. TLOC Extension ділиться транспортами через виділений L3-перехресний лінк, максимізуючи різноманітність шляхів і виключаючи відмови при подвійних збоях.'
        },
        {
          q: 'Що станеться у філії з двома вузлами, якщо налаштувати VRRP БЕЗ `track-omp`?',
          a: 'B1-B2: Якщо основний маршрутизатор втратить усі канали інтернету, користувачі продовжать надсилати трафік на нього та втратять зв’язок. Деталі Senior: Оскільки інтерфейс LAN фізично залишається в стані UP, VRRP ніколи не запустить перемикання. Увімкнення `track-omp` автоматично знижує пріоритет VRRP у момент втрати керівних сеансів WAN/OMP, миттєво підвищуючи Edge-B до Master.'
        },
        {
          q: 'Коли велика філія має перейти з VRRP на BGP/OSPF у бік комутатора ядра LAN?',
          a: 'B1-B2: Коли філія має кілька комутаторів ядра Layer 3, багато мереж VLAN або потребує справжнього розподілу навантаження active/active. Деталі Senior: VRRP тримає один маршрутизатор у резервному простої та тісно прив’язує SD-WAN до окремих SVI. Динамічне сусідство eBGP/OSPF між обома вузлами та стеком ядра відв’язує масштабування VLAN, дає балансування ECMP і спрощує інтеграцію багатосегментних VRF кампусу.'
        },
        {
          q: 'Чому асиметрична маршрутизація ламає stateful-міжмережеві екрани у філіях із двома граничними вузлами?',
          a: 'B1-B2: Міжмережевий екран на Router A бачить запит, але відповідь повертається через Router B, який її відкидає. Деталі Senior: Якщо вузли не працюють у кластері синхронізації станів сеансів, зворотні пакети TCP SYN-ACK, що надходять на резервний маршрутизатор, не мають запису в таблиці станів і відкидаються. Узгоджуйте пріоритет VRRP Master із вхідним пріоритетом маршрутів OMP, щоб примусово фіксувати симетричні потоки.'
        }
      ]
    },
    {
      title: 'Redundancja oddziału z dwoma węzłami brzegowymi — VRRP, TLOC Extension i integracja przełącznika rdzenia',
      designBrief:
        'Usuń pojedyncze punkty awarii w krytycznych oddziałach, łącząc dwa węzły brzegowe Catalyst 8000 z redundancją pierwszego skoku przez VRRP, połączeniami krzyżowymi TLOC Extension i uporządkowanym routingiem warstwy 3 na przełączniku rdzenia.',
      overview:
        'Pojedynczy router SD-WAN w dużym oddziale naraża wszystkich użytkowników na awarię sprzętu lub zasilania — nawet przy dwóch łączach ISP. Złoty standard **oddziału z dwoma węzłami brzegowymi (Dual-Edge Branch)** łączy dwa routery (Edge-A i Edge-B), z których każdy terminuje jednego ISP bezpośrednio, połączone łączem **TLOC Extension**, aby *oba* routery mogły sięgać po *obu* ISP, obsługując sieć LAN przez **VRRP** (prostsze lokalizacje) lub **eBGP/OSPF** do redundantnego stosu przełączników rdzenia (duże kampusy).',
      keyConcepts: [
        {
          term: 'Mechanika TLOC Extension',
          detail:
            'Edge-A przedłuża swój transport ISP-1 przez dedykowane bezpośrednie łącze L3 (lub odizolowany VLAN) do Edge-B, a Edge-B przedłuża ISP-2 z powrotem do Edge-A. Nawet jeśli Edge-A ulegnie awarii, Edge-B zachowuje pełny dostęp do ISP-2 (a jeśli padnie ISP-1, Edge-A nadal przekazuje ruch przez ISP-2 na Edge-B).'
        },
        {
          term: 'VRRP vs dynamiczny routing rdzenia',
          detail:
            'Małe i średnie oddziały uruchamiają **VRRP** (RFC 5798) ze śledzeniem OMP bezpośrednio na interfejsach SVI sieci LAN (VIP `10.10.20.1`). Duże kampusy zastępują VRRP protokołem **eBGP lub OSPF** między oboma węzłami brzegowymi a stosem rdzenia L3 dla szybszego równoważenia obciążenia ECMP i czystszej redystrybucji tras.'
        },
        {
          term: 'Przełączanie poniżej sekundy i śledzenie (`track-omp`)',
          detail:
            'Połącz VRRP ze **śledzeniem OMP/BFD** (`track-omp`), aby w razie utraty wszystkich transportów WAN i łączności OMP przy działającym zasilaniu węzeł obniżył priorytet VRRP i wymusił płynne przełączenie na ocalałego sąsiada.'
        }
      ],
      architectureDetails: [
        {
          title: 'Symetryczne przekazywanie i stanowość',
          detail:
            'Przy używaniu pokładowego stanowego ZBFW/IPS na dwóch węzłach brzegowych asymetryczne przekazywanie (ruch przychodzący przez Edge-A, wychodzący przez Edge-B) zrywa sesje TCP! Upewnij się, że aktywny VRRP Master jest spójny z preferowanym kierunkiem powrotnym OMP/BGP.'
        },
        {
          title: 'MTU i NAT dla TLOC Extension',
          detail:
            'Użyj dedykowanej podsieci `/30` lub `/31` na każdy kierunek TLOC Extension. Pamiętaj, że interfejsy od strony ISP wymagają **włączonego NAT** na routerze będącym właścicielem fizycznego łącza ISP, jeśli stosujesz prywatną adresację przedłużenia.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Oba węzły brzegowe oddziału muszą być podłączone do **osobnych zasilaczy UPS/listew PDU** i osobnych przełączników w stosie. **Ryzyko:** pominięcie `track-omp` tworzy „aktywną czarną dziurę”, w której użytkownicy LAN wciąż wysyłają pakiety do odizolowanego węzła bez żadnych tuneli WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed zmianą priorytetów VRRP lub adresacji TLOC Extension utrzymuj dostęp konsolowy/OOB do obu węzłów. Jeśli TLOC Extension zawiedzie, wyłącz interfejs przedłużenia (`shutdown`), aby natychmiast przywrócić niezależną pracę pojedynczego ISP na każdym węźle.'
        }
      ],
      cliTitles: [
        'Konfiguracja VRRP na dwóch węzłach brzegowych ze śledzeniem OMP (Simulated evidence)',
        'Weryfikacja stanu VRRP i tuneli TLOC Extension (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrrp brief` raportuje Edge-A (`10.10.20.2`, priorytet 110) jako `Master` dla VIP `10.10.20.1` z aktywnym `track-omp`. `show sdwan bfd sessions` potwierdza stan UP zarówno dla lokalnego `biz-internet`, jak i przedłużonego przez TLOC Extension transportu `mpls`.',
      troubleshooting: [
        {
          symptom: 'Tunele BGP/IPsec przez TLOC Extension tkwią w stanie Down/Init na sąsiednim routerze',
          causes: [
            'Brak NAT overload lub statycznej trasy domyślnej na węźle będącym właścicielem TLOC Extension.',
            'VLAN łącza przedłużenia zablokowany lub MTU przycięte na pośrednim porcie trunk przełącznika.'
          ],
          resolution: [
            'Najpierw sprawdź `ping` przez podsieć `/30` łącza TLOC Extension między Edge-A a Edge-B.',
            'Potwierdź, że `tloc-extension <wan-interface>` wskazuje dokładną nazwę aktywnego interfejsu WAN, i zweryfikuj translacje NAT.'
          ]
        },
        {
          symptom: 'Routing asymetryczny zrywa sesje VoIP/HTTPS podczas przełączania active/standby dwóch węzłów',
          causes: [
            'Edge-A jest VRRP Master dla ruchu wychodzącego LAN, podczas gdy zdalne koncentratory wysyłają ruch powrotny do Edge-B przy równej preferencji OMP.',
            'Zbyt częste przełączenia VRRP `preempt` podczas przerywanych degradacji ISP.'
          ],
          resolution: [
            'Ustaw wyższą preferencję OMP na Edge-A, aby ruch powrotny odpowiadał roli VRRP Master.',
            'Skonfiguruj `preempt delay minimum 60` (lub wyłącz preempt na niestabilnych łączach) w celu ustabilizowania przełączeń.'
          ]
        }
      ],
      labExercise: {
        title: 'Projekt oddziału z dwoma węzłami brzegowymi i TLOC Extension',
        objectives: [
          'Przydzielić podsieci `/30` TLOC Extension dla podwójnych transportów.',
          'Skonfigurować VRRP z `track-omp` i bezpiecznym opóźnieniem przejęcia (`preempt delay`).',
          'Zdefiniować przychodzącą preferencję OMP spójną z VRRP Master.'
        ],
        steps: [
          'Rozpisz Edge-A (`10.10.20.2`, ISP-1) i Edge-B (`10.10.20.3`, ISP-2) z VIP `10.10.20.1`.',
          'Przypisz podsieci TLOC Extension `172.16.1.0/30` (przedłużenie ISP-1) i `172.16.1.4/30` (przedłużenie ISP-2).',
          'Zweryfikuj zachowanie przełączenia po kolejnym odłączeniu WAN na Edge-A, LAN na Edge-A oraz zasilania Edge-A.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego dodaje się łącze TLOC Extension między dwoma routerami SD-WAN w oddziale?',
          a: 'B1-B2: Pozwala to każdemu routerowi korzystać z łącza ISP drugiego routera, jeśli jego własne łącze zawiedzie. Szczegóły Senior: Bez TLOC Extension utrata ISP-1 na Edge-A wymusza pełne przełączenie VRRP na Edge-B i odcina Edge-A od MPLS/ISP-2. TLOC Extension współdzieli transporty przez dedykowane łącze krzyżowe L3, maksymalizując różnorodność ścieżek i eliminując awarie przy podwójnych usterkach.'
        },
        {
          q: 'Co się stanie w oddziale z dwoma węzłami, jeśli VRRP zostanie skonfigurowane BEZ `track-omp`?',
          a: 'B1-B2: Jeśli główny router straci wszystkie łącza internetowe, użytkownicy dalej wysyłają do niego ruch i tracą łączność. Szczegóły Senior: Ponieważ interfejs LAN fizycznie pozostaje w stanie UP, VRRP nigdy nie wyzwala przełączenia. Włączenie `track-omp` obniża priorytet VRRP w chwili zerwania sesji sterujących WAN/OMP, natychmiast awansując Edge-B na Master.'
        },
        {
          q: 'Kiedy duży oddział powinien przejść z VRRP na BGP/OSPF w stronę przełącznika rdzenia LAN?',
          a: 'B1-B2: Gdy oddział ma wiele przełączników rdzenia warstwy 3, liczne sieci VLAN lub potrzebuje prawdziwego równoważenia ruchu active/active. Szczegóły Senior: VRRP utrzymuje jeden router w bezczynnej gotowości i ściśle wiąże SD-WAN z poszczególnymi SVI. Dynamiczne sąsiedztwo eBGP/OSPF między oboma węzłami a stosem rdzenia odsprzęga skalowanie VLAN, umożliwia ECMP i upraszcza integrację wielosegmentowych VRF kampusu.'
        },
        {
          q: 'Dlaczego routing asymetryczny psuje stanowe zapory ogniowe w oddziałach z dwoma węzłami brzegowymi?',
          a: 'B1-B2: Zapora na Routerze A widzi żądanie, ale odpowiedź wraca przez Router B, który ją odrzuca. Szczegóły Senior: O ile węzły nie działają w klastrze synchronizacji stanów sesji, pakiety powrotne TCP SYN-ACK trafiające na router zapasowy nie mają wpisu w tablicy stanów i są odrzucane. Wyrównaj priorytet VRRP Master z preferencją tras przychodzących OMP, aby wymusić symetryczne przypięcie przepływów.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-ha-graceful-maintenance
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ha-graceful-maintenance',
    {
      title: 'Планове обслуговування й відведення трафіку для заміни маршрутизатора без впливу на сервіси',
      designBrief:
        'Виконайте обслуговування, оновлення ОС і заміну обладнання без впливу на сервіси на концентраторах із двома граничними вузлами, прикордонних маршрутизаторах і парах вузлів філій, поступово відвівши трафік через OMP, BGP і VRRP до вимкнення вузла.',
      overview:
        'Раптове перезавантаження активного концентратора або основного маршрутизатора філії спричиняє скидання TCP, обрив голосових дзвінків і кілька секунд втрати трафіку, доки сусіди чекають завершення таймерів BFD/hello. **Планове відведення трафіку (Graceful Maintenance / Traffic Drain)** переводить активні сеанси *до* перезавантаження шляхом послідовного зниження **пріоритету VRRP**, погіршення/додавання `as-path` prepend для **маршрутів OMP і BGP**, очікування зниження лічильників PPS на інтерфейсах майже до нуля і лише потім виконання перезавантаження чи заміни обладнання.',
      keyConcepts: [
        {
          term: 'Знімок базових показників до відведення',
          detail:
            'Збережіть результати `show sdwan bfd summary`, `show ip bgp summary`, `show vrrp brief` і поточної пропускної здатності інтерфейсів (`show interfaces | include rate`) перед внесенням змін, щоб точно звірити паритет після завершення робіт.'
        },
        {
          term: 'Плавне зміщення пріоритетів (Make-Before-Break)',
          detail:
            'Зниження OMP preference (наприклад, 100 -> 10), застосування BGP AS-path prepend зі зниженням Local-Pref та зниження пріоритету VRRP змушують сусідні маршрутизатори й комутатори LAN плавно переводити *нові та наявні потоки* на сусідній вузол без втрати пакетів.'
        },
        {
          term: 'Контрольний поріг завершення відведення',
          detail:
            'Ніколи не переходьте до `reload`, доки лічильники трафіку сервісних VPN не впадуть нижче 1–2% від початкового рівня (залишаючи лише службові сигнали keepalive та керування), що доводить відсутність активних бізнес-потоків на виведеному маршрутизаторі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовність відведення для Hub / Border',
          detail:
            'На резервованих Hub або MRF Border: (1) знизьте пріоритет маршрутів OMP через централізовану політику керування або локальний параметр, (2) застосуйте вихідний BGP route-map з AS-path prepend у бік ядра/LAN, (3) переконайтеся, що вцілілий сусід приймає 100% навантаження без насичення CPU/смуги, (4) виконайте перезавантаження.'
        },
        {
          title: 'Послідовність відведення для пари граничних вузлів філії',
          detail:
            'На філіях із VRRP: знизьте пріоритет VRRP нижче за сусіда (наприклад, 110 -> 90), щоб Edge-B чисто став Master, зачекайте 30 секунд для оновлення таблиць ARP/MAC, переконайтеся, що трафік LAN на Edge-A впав майже до нуля, і лише тоді перезавантажте Edge-A.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди підтверджуйте, що **вцілілий сусід має достатній запас CPU, пам’яті та смуги пропускання** для перенесення 100% сумарного трафіку перед початком відведення. **Ризик:** відведення трафіку з одного маршрутизатора концентратора під час пікового вікна резервного копіювання може перевантажити канал вцілілого концентратора.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Після завершення перезавантаження та стабілізації всіх сусідств BFD/OMP/BGP протягом 5 хвилин поступово відновіть початкові пріоритети OMP/BGP/VRRP. Якщо після оновлення з’являться помилки, безпечно залиште трафік на вцілілому сусіді й проведіть ескалацію до повернення пріоритетів.'
        }
      ],
      cliTitles: [
        'Передсервісний знімок і перевірка відведення VRRP (Simulated evidence)',
        'Контроль швидкості після відведення та готовність до перезавантаження (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): після зниження пріоритету VRRP зі 110 до 90 маршрутизатор чисто переходить у стан `Backup`, а 30-секундне навантаження інтерфейсу падає з `142 Mbps` до `12 Kbps`, підтверджуючи безпечне переведення трафіку на Edge-B перед перезавантаженням.',
      troubleshooting: [
        {
          symptom: 'Пропускна здатність інтерфейсу залишається високою навіть після зниження пріоритетів VRRP та OMP',
          causes: [
            'Сусідній маршрутизатор усе ще має вищий AS-path/MED або статичний маршрут, що вказує назад на вузол, який виводиться.',
            'Тривалий трафік TLOC Extension від сусіднього маршрутизатора проходить транзитом через канал WAN вузла, який виводиться.'
          ],
          resolution: [
            'Перевірте `show ip cef` і найбільших генераторів трафіку (NetFlow), щоб з’ясувати, чому потоки досі заходять на вузол.',
            'Попередьте зацікавлені сторони перед перезавантаженням, якщо трафік TLOC Extension сусіда тимчасово перейде на один ISP.'
          ]
        },
        {
          symptom: 'Після обслуговування трафік не повертається на основний маршрутизатор',
          causes: [
            'Вимкнено VRRP `preempt` або досі триває відлік таймера `preempt delay`.',
            'Пропущено відновлення початкового пріоритету OMP/BGP в одній зі строф політики.'
          ],
          resolution: [
            'Порівняйте поточну конфігурацію (`diff`) із резервною копією до обслуговування, щоб перевірити відновлення пріоритетів.',
            'Перевірте CPU/смугу сусіда й обережно відновіть штатні пріоритети.'
          ]
        }
      ],
      labExercise: {
        title: 'Складання переліку дій для планового відведення та відновлення концентратора без впливу на сервіси',
        objectives: [
          'Зафіксувати базові показники телеметрії перед відведенням.',
          'Безпечно вибудувати послідовність команд відведення VRRP/OMP/BGP.',
          'Визначити контрольні критерії відновлення після обслуговування.'
        ],
        steps: [
          'Перелічіть 4 метрики ємності, які необхідно перевірити на вцілілому сусіді перед початком робіт.',
          'Опишіть точний порядок операцій для відведення трафіку з Border Router у парі з двома вузлами.',
          'Визначте 5-хвилинний контрольний тест стабільності перед поверненням початкового пріоритету основного вузла.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому планове відведення трафіку краще за просте перезавантаження резервованого маршрутизатора під час вікна обслуговування?',
          a: 'B1-B2: Відведення заздалегідь плавно переводить користувачів, тому дзвінки та застосунки не обриваються в очікуванні таймерів відмови. Деталі Senior: Навіть BFD із частками секунди втрачає пакети, що вже перебувають у дорозі, і скидає stateful-сеанси. Завчасне зниження пріоритетів VRRP/OMP/BGP виконує перехід make-before-break і дає змогу переконатися, що вцілілий сусід витримує 100% навантаження *до* вимкнення першого маршрутизатора.'
        },
        {
          q: 'Яку критичну перевірку потрібно виконати на вцілілому концентраторі ДО відведення трафіку з основного?',
          a: 'B1-B2: Переконатися, що резервний концентратор має достатньо смуги пропускання та ресурсів CPU, щоб узяти весь трафік. Деталі Senior: Перевірте пікове завантаження інтерфейсів, навантаження QFP/CPU, запас пам’яті, ємність пулів NAT і ліміти таблиць сеансів міжмережевого екрана на вцілілому вузлі. Якщо обидва концентратори працюють на 65% завантаження, відведення одного навантажить інший до 130% і спричинить деградацію сервісів.'
        },
        {
          q: 'Як враховувати лінки TLOC Extension під час планового перезавантаження у філії з двома граничними вузлами?',
          a: 'B1-B2: Попередити зацікавлені сторони, що філія ненадовго працюватиме на одному ISP, поки інший маршрутизатор перезавантажується. Деталі Senior: Навіть коли VRRP переводить LAN-трафік на Edge-B, фізичний канал ISP-1 належить Edge-A. Перезавантаження Edge-A на кілька хвилин обриває тунель ISP-1, переданий через TLOC Extension на Edge-B — залишаючи філію захищеною лише на ISP-2 до повернення Edge-A.'
        },
        {
          q: 'Який точний кількісний сигнал свідчить про те, що маршрутизатор безпечно перезавантажувати?',
          a: 'B1-B2: Лічильники трафіку на інтерфейсі LAN падають майже до нуля. Деталі Senior: Перевірте `30 second` або `5 minute` вхідну/вихідну швидкість на інтерфейсах сервісних VPN, переконавшись, що >98% робочого трафіку перемістилося, і перевірте, що жодні несподівані маршрути BGP/OMP не анонсуються виключно через вузол, який виводиться.'
        }
      ]
    },
    {
      title: 'Planowana konserwacja i odprowadzanie ruchu przy wymianie routera bez wpływu na usługi',
      designBrief:
        'Przeprowadź konserwację, aktualizacje systemu i wymianę sprzętu bez wpływu na usługi w koncentratorach z dwoma węzłami brzegowymi, routerach brzegowych i parach węzłów oddziałów, stopniowo odprowadzając ruch przez OMP, BGP i VRRP przed wyłączeniem węzła.',
      overview:
        'Nagły restart aktywnego koncentratora lub głównego routera oddziału wywołuje resety TCP, zrywanie połączeń głosowych i kilkusekundową czarną dziurę, zanim sąsiedzi doczekają wygaśnięcia timerów BFD/hello. **Planowane odprowadzanie ruchu (Graceful Maintenance / Traffic Drain)** przenosi aktywne sesje *przed* restartem poprzez systematyczne obniżenie **priorytetu VRRP**, pogorszenie/dodanie `as-path` prepend dla **tras OMP i BGP**, odczekanie aż liczniki PPS na interfejsach spadną niemal do zera i dopiero wtedy wykonanie restartu lub wymiany sprzętu.',
      keyConcepts: [
        {
          term: 'Migawka bazowa przed odprowadzeniem ruchu',
          detail:
            'Zapisz wyniki `show sdwan bfd summary`, `show ip bgp summary`, `show vrrp brief` oraz bieżącej przepływności interfejsów (`show interfaces | include rate`) przed dotknięciem konfiguracji, aby móc zweryfikować dokładną równowartość po konserwacji.'
        },
        {
          term: 'Płynne przesunięcie priorytetów (Make-Before-Break)',
          detail:
            'Obniżenie preferencji OMP (np. 100 -> 10), zastosowanie BGP AS-path prepend z obniżeniem Local-Pref i obniżenie priorytetu VRRP skłaniają sąsiednie routery oraz przełączniki LAN do płynnego przeniesienia *nowych i istniejących przepływów* na węzeł sąsiedni bez utraty pakietów.'
        },
        {
          term: 'Bramka weryfikacyjna zakończenia odprowadzania',
          detail:
            'Nigdy nie przechodź do `reload`, dopóki liczniki ruchu usługowych VPN nie spadną poniżej 1–2% wartości bazowej (pozostawiając jedynie ruch keepalive i zarządzania), co dowodzi braku aktywnych przepływów biznesowych przypiętych do wycofywanego routera.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencja odprowadzania dla Hub / Border',
          detail:
            'Na redundantnych Hubach lub MRF Borderach: (1) obniż priorytet tras OMP przez centralną politykę sterowania lub preferencję lokalną, (2) zastosuj wychodzącą mapę tras BGP z AS-path prepend w stronę rdzenia/LAN, (3) potwierdź, że ocalały sąsiad przejmuje 100% obciążenia bez wysycenia CPU/pasma, (4) wykonaj restart.'
        },
        {
          title: 'Sekwencja odprowadzania dla pary brzegowej oddziału',
          detail:
            'W oddziałach z VRRP: obniż priorytet VRRP poniżej sąsiada (np. 110 -> 90), aby Edge-B czysto przejął rolę Master, odczekaj 30 sekund na aktualizację tablic ARP/MAC, potwierdź spadek natężenia ruchu LAN na Edge-A niemal do zera, a następnie zrestartuj Edge-A.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze potwierdź, że **ocalały sąsiad ma wystarczający zapas CPU, pamięci i przepustowości**, aby unieść 100% łącznego ruchu przed rozpoczęciem odprowadzania. **Ryzyko:** odprowadzanie routera koncentratora w trakcie szczytowych okien kopii zapasowych może wysycić łącze ocalałego koncentratora.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Po zakończeniu restartu i ustabilizowaniu wszystkich sąsiedztw BFD/OMP/BGP przez 5 minut powoli przywróć pierwotne preferencje OMP/BGP/VRRP. Jeśli po aktualizacji pojawią się błędy, bezpiecznie pozostaw ruch na ocalałym sąsiedzie i eskaluj przed przywróceniem priorytetu.'
        }
      ],
      cliTitles: [
        'Migawka przedkonserwacyjna i weryfikacja odprowadzania VRRP (Simulated evidence)',
        'Bramka przepływności po odprowadzeniu i gotowość do restartu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): po obniżeniu priorytetu VRRP ze 110 do 90 router czysto przechodzi w stan `Backup`, a 30-sekundowa przepływność interfejsu spada ze `142 Mbps` do `12 Kbps`, potwierdzając bezpieczne przeniesienie ruchu na Edge-B przed restartem.',
      troubleshooting: [
        {
          symptom: 'Przepływność interfejsu pozostaje wysoka mimo obniżenia priorytetu VRRP i preferencji OMP',
          causes: [
            'Sąsiedni router nadal ma lepszy AS-path/MED lub trasę statyczną wskazującą z powrotem na odprowadzany router.',
            'Długotrwały ruch TLOC Extension z sąsiedniego routera przechodzi tranzytem przez łącze WAN odprowadzanego routera.'
          ],
          resolution: [
            'Sprawdź `show ip cef` oraz największych nadawców/NetFlow, aby ustalić, dlaczego przepływy nadal wchodzą do odprowadzanego węzła.',
            'Uprzedź interesariuszy przed restartem, jeśli ruch WAN z TLOC Extension na sąsiedzie musi chwilowo przejść na pojedynczego ISP.'
          ]
        },
        {
          symptom: 'Po konserwacji ruch nie wraca na router podstawowy',
          causes: [
            'Wyłączono VRRP `preempt` lub nadal odlicza timer `preempt delay`.',
            'Pominięto przywrócenie pierwotnej preferencji OMP/BGP w jednej ze stref polityki.'
          ],
          resolution: [
            'Porównaj bieżącą konfigurację z kopią sprzed konserwacji, aby zweryfikować przywrócenie priorytetów i preferencji.',
            'Sprawdź CPU/pasmo sąsiada i czysto przywróć standardowy priorytet.'
          ]
        }
      ],
      labExercise: {
        title: 'Lista kontrolna bezprzerwowego odprowadzania i przywracania koncentratora',
        objectives: [
          'Zebrać bazowe metryki telemetrii przed odprowadzeniem ruchu.',
          'Bezpiecznie ułożyć kolejność poleceń odprowadzania VRRP/OMP/BGP.',
          'Zdefiniować bramki weryfikacji po przywróceniu po konserwacji.'
        ],
        steps: [
          'Wypisz 4 metryki pojemności do zweryfikowania na ocalałym sąsiedzie przed startem prac.',
          'Zapisz dokładną kolejność operacji odprowadzania ruchu z Border Routera w parze z dwoma węzłami.',
          'Zdefiniuj 5-minutowy test stabilności przed przywróceniem pierwotnego priorytetu węzła podstawowego.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego płynne odprowadzanie ruchu jest lepsze niż zwykły restart redundantnego routera w oknie serwisowym?',
          a: 'B1-B2: Odprowadzanie wcześniej płynnie przenosi użytkowników, więc rozmowy i aplikacje nie zrywają się podczas oczekiwania na timery awarii. Szczegóły Senior: Nawet podsekundowy BFD gubi pakiety będące w locie i resetuje przepływy stanowe. Proaktywne obniżenie preferencji VRRP/OMP/BGP realizuje przełączenie make-before-break i pozwala potwierdzić, że ocalały sąsiad dźwiga 100% obciążenia *zanim* wyłączysz pierwszy router.'
        },
        {
          q: 'Jaką krytyczną kontrolę musisz wykonać na ocalałym koncentratorze PRZED odprowadzeniem ruchu z podstawowego?',
          a: 'B1-B2: Upewnij się, że zapasowy koncentrator ma dość pasma i CPU, aby przejąć ruch wszystkich użytkowników. Szczegóły Senior: Zweryfikuj wykorzystanie interfejsów w godzinach szczytu, obciążenie QFP/CPU, zapas pamięci, pojemność pul NAT i limity tablicy sesji zapory na ocalałym sąsiedzie. Jeśli oba koncentratory pracują na 65% obciążenia, odprowadzenie jednego podnosi obciążenie drugiego do 130% i powoduje degradację.'
        },
        {
          q: 'Jak obsłużyć łącza TLOC Extension podczas konserwacyjnego restartu w oddziale z dwoma węzłami brzegowymi?',
          a: 'B1-B2: Uprzedź interesariuszy, że oddział przez chwilę będzie działać na jednym ISP, gdy drugi router się restartuje. Szczegóły Senior: Mimo że VRRP odprowadza ruch LAN na Edge-B, to Edge-A fizycznie posiada łącze ISP-1. Restart Edge-A chwilowo zrywa tunel ISP-1 przedłużony przez TLOC Extension na Edge-B — pozostawiając oddział chroniony wyłącznie przez ISP-2 aż do powrotu Edge-A.'
        },
        {
          q: 'Jaki dokładny sygnał ilościowy potwierdza, że router można bezpiecznie zrestartować?',
          a: 'B1-B2: Liczniki ruchu na interfejsie LAN spadają niemal do zera. Szczegóły Senior: Sprawdź `30 second` lub `5 minute` przepływność wejściową/wyjściową na interfejsach usługowych VPN, upewniając się, że >98% ruchu produkcyjnego zeszło, oraz potwierdź, że żadne nieoczekiwane trasy BGP/OMP nie pozostają rozgłaszane wyłącznie przez wycofywany węzeł.'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-ha-backup-restore-test
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ha-backup-restore-test',
    {
      title: 'Резервні копії бази конфігурацій, ключі шифрування та перевірка регулярних навчань DR',
      designBrief:
        'Налаштуйте автоматичне створення незмінних резервних копій Configuration Database для Catalyst SD-WAN Manager, захистіть ключі шифрування кореневого CA та регулярно виконуйте сценарні навчання й перевірки відновлення DR в ізольованому середовищі, щоб підтвердити реальну здатність до відновлення.',
      overview:
        'Неперевірена резервна копія — це лише сподівання. **Резервні копії Configuration Database (Neo4j)** у Catalyst SD-WAN зберігають усі шаблони, політики, прив’язки пристроїв і метадані — але не містять історичної статистики телеметрії та вимагають окремого захищеного зберігання **ключів шифрування, приватних ключів Enterprise Root CA і файлів серійних номерів / початкового запуску**. Зрілі мережеві команди автоматизують щоденне передавання на зовнішні носії та проводять **піврічні навчання з відновлення** на ізольованій лабораторній ВМ Manager для підтвердження реального RTO.',
      keyConcepts: [
        {
          term: 'Configuration DB проти повної бази статистики',
          detail:
            'Використовуйте `request nms configuration-db backup` для компактних і швидких щоденних резервних копій (сотні МБ), які охоплюють 100% шаблонів, політик та інвентаризації. *Не* створюйте рутинно копії величезних баз статистики Elasticsearch, якщо вимоги комплаєнсу не зобов’язують зберігати багаторічну історію сирих потоків.'
        },
        {
          term: 'Супутні артефакти відновлення',
          detail:
            'Сама лише резервна копія Configuration DB Manager не зможе відновити довіру, якщо втрачено ключі. Завжди зберігайте разом із копіями: ключ/сертифікат Enterprise Root CA, файл серійних номерів Smart Account `vedge.csv`, текстові копії `running-config` контролерів і стан Git-репозиторію IaC/Terraform.'
        },
        {
          term: 'Правило відновлення на точну відповідність версії',
          detail:
            'Резервні копії Configuration DB Manager повинні відновлюватися на чистий Manager OVA **тієї самої основної/мінорної/патч-версії**, яка створила копію. Завжди архівуйте відповідний еталонний образ `.ova`/`.qcow2` поруч із резервною копією.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура резервного копіювання 3-2-1',
          detail:
            'Зберігайте 3 копії резервних даних на 2 різних носіях або в різних акаунтах, із яких 1 копія є **незмінною та поза майданчиком** (наприклад, S3 Object Lock або офлайн зашифроване сховище), захищеною від випадкового видалення чи атак програм-вимагачів.'
        },
        {
          title: 'Автоматизація через Cron / API',
          detail:
            'Автоматизуйте нічне резервне копіювання через захищений SFTP/SCP за допомогою Python/Ansible, викликаючи REST API Manager або cron у `vshell`, із журналюванням контрольної суми (`sha256sum`) та сповіщенням при пропуску копії >26 годин.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не зберігайте паролі шифрування резервних копій у тому ж репозиторії або бакеті, що й самі архіви копій. **Ризик:** відновлений у DR-лабораторії Manager, випадково підключений до робочої мережі WAN чи інтернету, може конфліктувати з живими контролерами й перезаписати шаблони пристроїв!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Проводьте навчання з відновлення DR виключно всередині **ізольованої від мережі (air-gapped) лабораторної VLAN** із нульовою маршрутизацією до робочих Validators або Edges. Фіксуйте точні мітки часу початку й завершення відновлення для звітування керівництву про підтверджені RTO/RPO.'
        }
      ],
      cliTitles: [
        'Створення резервної копії Configuration DB Manager і перевірка цілісності (Simulated evidence)',
        'Процедура відновлення в ізольованій лабораторії (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `request nms configuration-db backup` формує дійсний архів `.tar.gz`, перевірений через `sha256sum`. На ізольованій ВМ DR-лабораторії ідентичної версії команди `restore` + `request nms all restart` піднімають усі політики й шаблони пристроїв у непошкодженому стані.',
      troubleshooting: [
        {
          symptom: 'Команда відновлення DR завершується миттєвою помилкою "version mismatch" або помилкою схеми',
          causes: [
            'Цільовий лабораторний Manager OVA має новіший або старіший патч ПЗ, ніж джерело робочої резервної копії.',
            'Архів копії пошкоджено під час передавання SFTP або недостатньо місця на диску в `/opt/data`.'
          ],
          resolution: [
            'Розгорніть точний заархівований образ `.ova` тієї версії, що відповідає даті резервної копії.',
            'Перевірте цілісність `sha256sum` і переконайтеся, що вільний простір на `/opt/data` перевищує розмір архіву в 3 рази перед відновленням.'
          ]
        },
        {
          symptom: 'Після відновлення DR інтерфейс Manager UI відкривається, але показує порожні шаблони або непрацюючі облікові дані',
          causes: [
            'Застарілий кеш браузера або служби NMS (`configuration-db` / `application-server`) досі ініціалізуються після відновлення.',
            'Відновлення виконано на активному кластері без попереднього очищення вторинних вузлів.'
          ],
          resolution: [
            'Перевірте, чи `request nms all status` показує всі служби запущеними щонайменше протягом 5 хвилин.',
            'Завжди виконуйте відновлення спершу на один чистий вузол, перевіряйте цілісність даних і лише потім приєднуйте чисті вторинні вузли для побудови тривузлового кластера.'
          ]
        }
      ],
      labExercise: {
        title: 'Планування та перевірка піврічних навчань DR для SD-WAN',
        objectives: [
          'Спроєктувати процес зберігання копій 3-2-1 із перевіркою SHA-256.',
          'Перелічити всі обов’язкові супутні артефакти поза Neo4j.',
          'Визначити вимірювані критерії успіху/провалу RTO/RPO для навчань.'
        ],
        steps: [
          'Створіть інвентарний перелік теки з Config DB, ключем Root CA, `vedge.csv`, еталонним OVA та URL Git-репозиторію.',
          'Складіть контрольний список ізоляції air-gapped лабораторії, що підтверджує відсутність зв’язку з робочими Validators.',
          'Зафіксуйте кроки імітованого відновлення та цільовий час входу в GUI (наприклад, RTO <= 2 години).'
        ]
      },
      interviewQA: [
        {
          q: 'Яка різниця між резервним копіюванням Configuration DB та резервним копіюванням Statistics DB?',
          a: 'B1-B2: Config DB зберігає всі ваші налаштування та політики в невеликому файлі; Statistics DB містить величезні історичні графіки. Деталі Senior: `request nms configuration-db backup` зберігає Neo4j (шаблони, політики, інвентар, користувачів) за лічені хвилини й критично необхідна для DR. Резервне копіювання сирих потоків телеметрії Elasticsearch/OpenSearch роздуває розмір архівів до сотень ГБ і без потреби сповільнює RTO.'
        },
        {
          q: 'Чому разом із щонічними резервними копіями Config DB потрібно архівувати образ Manager OVA?',
          a: 'B1-B2: Резервну копію можна відновити лише на ту саму версію програмного забезпечення, яка її створила. Деталі Senior: Схеми баз даних змінюються між випусками Catalyst SD-WAN. Якщо робоче середовище працює на 20.12.3 і ви втрачаєте Manager, відновлення копії 20.12.3 на щойно завантажений 20.15.1 OVA завершиться помилкою. Зберігання відповідного еталонного образу гарантує детерміноване відновлення.'
        },
        {
          q: 'Яка найбільша небезпека під час тестування відновлення резервної копії Manager у лабораторії?',
          a: 'B1-B2: Випадково дозволити тестовому Manager зв’язатися з реальною робочою мережею. Деталі Senior: Відновлений DR Manager містить робочі IP-адреси, сертифікати й шаблони пристроїв. Якщо розмістити його в маршрутизованій VLAN, він може намагатися встановлювати керівні з’єднання, викликати попередження про розбіжність шаблонів або конфліктувати з активними IP. Завжди проводьте навчання в суворо ізольованій air-gapped VLAN із заблокованим NAT/інтернетом.'
        },
        {
          q: 'Які супутні артефакти окрім Config DB необхідно зберігати для повного відновлення після катастрофи?',
          a: 'B1-B2: Сертифікати, серійні номери маршрутизаторів, паролі шифрування та конфігурації в Git. Деталі Senior: Поєднуйте резервні копії Config DB із приватним ключем і ланцюжком довіри Enterprise Root CA, файлом серійних номерів Smart Account `vedge.csv`, текстовими конфігураціями контролерів, репозиторіями стану Terraform/Ansible та ізольованими ключами розшифрування копій під захистом MFA/Object Lock.'
        }
      ]
    },
    {
      title: 'Kopie zapasowe bazy konfiguracji, klucze szyfrowania i weryfikacja okresowych ćwiczeń DR',
      designBrief:
        'Skonfiguruj automatyczne tworzenie niezmiennych kopii zapasowych Configuration Database dla Catalyst SD-WAN Manager, zabezpiecz klucze szyfrowania głównego CA i regularnie przeprowadzaj ćwiczenia scenariuszowe oraz próby odtworzenia DR w izolowanym środowisku, aby potwierdzić rzeczywistą zdolność odzyskiwania.',
      overview:
        'Nieprzetestowana kopia zapasowa to tylko nadzieja. **Kopie zapasowe Configuration Database (Neo4j)** w Catalyst SD-WAN przechwytują wszystkie szablony, polityki, mapowania urządzeń i metadane — ale pomijają historyczne statystyki telemetrii i wymagają osobnego depozytu **kluczy szyfrowania, kluczy prywatnych Enterprise Root CA oraz plików numerów seryjnych/rozruchowych**. Dojrzałe zespoły sieciowe automatyzują codzienne transfery poza urządzenie i przeprowadzają **półroczne ćwiczenia odtwarzania** na odizolowanej laboratoryjnej VM Managera w celu walidacji RTO.',
      keyConcepts: [
        {
          term: 'Config DB vs pełna baza statystyk',
          detail:
            'Używaj `request nms configuration-db backup` do tworzenia zwartych, szybkich codziennych kopii (setki MB) obejmujących 100% szablonów, polityk i inwentarza. *Nie* twórz rutynowo kopii ogromnych baz statystyk Elasticsearch, o ile wymogi zgodności nie nakazują wieloletniej retencji surowej historii przepływów.'
        },
        {
          term: 'Towarzyszące artefakty odtwarzania',
          detail:
            'Sama kopia zapasowa Config DB Managera nie odbuduje zaufania w razie utraty kluczy. Zawsze dołączaj do kopii: klucz/certyfikat Enterprise Root CA, plik numerów seryjnych Smart Account `vedge.csv`, tekstowe kopie `running-config` kontrolerów oraz stan repozytorium Git z IaC/Terraform.'
        },
        {
          term: 'Zasada odtwarzania w identycznej wersji',
          detail:
            'Kopie zapasowe Config DB Managera muszą być odtwarzane na świeżym Manager OVA w **dokładnie tej samej wersji głównej/pobocznej/poprawki**, która wygenerowała kopię. Zawsze archiwizuj odpowiedni złoty obraz `.ova`/`.qcow2` obok kopii zapasowej.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura kopii zapasowych 3-2-1',
          detail:
            'Przechowuj 3 kopie zapasowe na 2 różnych nośnikach lub kontach, z czego 1 kopia jest **niezmienna i poza lokalizacją** (np. S3 Object Lock lub szyfrowany skarbiec offline), chroniona przed przypadkowym usunięciem i ransomware.'
        },
        {
          title: 'Automatyczny harmonogram Cron / API',
          detail:
            'Zautomatyzuj nocne kopie przez bezpieczny transfer SFTP/SCP z wykorzystaniem Pythona/Ansible wywołującego REST API Managera lub cron w `vshell`, rejestrując sumę kontrolną (`sha256sum`) i wysyłając alert w razie braku kopii >26 godzin.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie przechowuj haseł szyfrujących kopie zapasowe w tym samym repozytorium lub zasobniku co archiwa kopii. **Ryzyko:** odtworzony w laboratorium DR Manager przypadkowo podłączony do produkcyjnej sieci WAN lub internetu może wejść w konflikt z żywymi kontrolerami i nadpisać szablony urządzeń!'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Prowadź ćwiczenia odtwarzania DR wyłącznie wewnątrz **odizolowanego od sieci (air-gapped) laboratoryjnego VLAN** z zerowym routingiem w stronę produkcyjnych Validatorów lub Edges. Zapisuj dokładne znaczniki czasu rozpoczęcia i zakończenia odtwarzania, aby raportować zweryfikowane RTO/RPO kierownictwu.'
        }
      ],
      cliTitles: [
        'Tworzenie kopii zapasowej Configuration DB Managera i kontrola integralności (Simulated evidence)',
        'Procedura odtwarzania w odizolowanym laboratorium (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `request nms configuration-db backup` generuje poprawne archiwum `.tar.gz` zweryfikowane za pomocą `sha256sum`. Na odizolowanej maszynie wirtualnej laboratorium DR w identycznej wersji polecenia `restore` + `request nms all restart` podnoszą wszystkie polityki i szablony urządzeń w nienaruszonym stanie.',
      troubleshooting: [
        {
          symptom: 'Polecenie odtwarzania DR kończy się natychmiast błędem "version mismatch" lub błędem schematu',
          causes: [
            'Docelowy laboratoryjny Manager OVA ma nowszą lub starszą łatkę oprogramowania niż źródło produkcyjnej kopii zapasowej.',
            'Archiwum kopii zostało ucięte podczas transferu SFTP lub zabrakło miejsca na dysku w `/opt/data`.'
          ],
          resolution: [
            'Wdróż dokładnie zarchiwizowaną wersję `.ova` odpowiadającą dacie kopii zapasowej.',
            'Zweryfikuj integralność `sha256sum` i potwierdź, że wolne miejsce na `/opt/data` przekracza 3-krotność rozmiaru archiwum przed odtworzeniem.'
          ]
        },
        {
          symptom: 'Po odtworzeniu DR interfejs Manager UI otwiera się, ale pokazuje puste szablony lub niedziałające poświadczenia',
          causes: [
            'Nieaktualna pamięć podręczna przeglądarki lub usługi NMS (`configuration-db` / `application-server`) nadal się inicjalizują po odtworzeniu.',
            'Odtworzenie wykonano na żywym klastrze bez uprzedniego wyczyszczenia węzłów zapasowych.'
          ],
          resolution: [
            'Sprawdź, czy `request nms all status` raportuje wszystkie usługi jako uruchomione przez co najmniej 5 minut.',
            'Zawsze wykonuj odtworzenie najpierw na jednym świeżym węźle, zweryfikuj spójność danych, a dopiero potem przyłącz czyste węzły zapasowe w celu zbudowania klastra 3-węzłowego.'
          ]
        }
      ],
      labExercise: {
        title: 'Planowanie i weryfikacja półrocznych ćwiczeń DR dla SD-WAN',
        objectives: [
          'Zaprojektować obieg przechowywania kopii 3-2-1 z weryfikacją SHA-256.',
          'Wypisać wszystkie obowiązkowe artefakty towarzyszące poza Neo4j.',
          'Zdefiniować mierzalne kryteria zaliczenia/niezaliczenia RTO/RPO dla ćwiczeń.'
        ],
        steps: [
          'Utwórz spis katalogu obejmujący Config DB, klucz Root CA, `vedge.csv`, złoty obraz OVA oraz URL repozytorium Git.',
          'Przygotuj listę kontrolną izolacji air-gapped laboratorium potwierdzającą brak łączności z produkcyjnymi Validatorami.',
          'Zapisz kroki symulowanego odtwarzania oraz docelowy czas logowania do GUI (np. RTO <= 2 godziny).'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między kopią zapasową Configuration DB a kopią zapasową Statistics DB?',
          a: 'B1-B2: Config DB zapisuje wszystkie ustawienia i polityki w małym pliku; Statistics DB przechowuje ogromne wykresy historyczne. Szczegóły Senior: `request nms configuration-db backup` wykonuje kopię Neo4j (szablony, polityki, inwentarz, użytkowników) w kilka minut i jest niezbędna do DR. Kopiowanie surowej telemetrii przepływów Elasticsearch/OpenSearch powiększa archiwa do setek GB i niepotrzebnie wydłuża RTO.'
        },
        {
          q: 'Dlaczego obok nocnych kopii Config DB należy archiwizować obraz Manager OVA?',
          a: 'B1-B2: Kopię zapasową można odtworzyć wyłącznie na dokładnie tej samej wersji oprogramowania, która ją utworzyła. Szczegóły Senior: Schematy baz danych zmieniają się między wydaniami Catalyst SD-WAN. Jeśli produkcja działa na 20.12.3 i utracisz Managera, odtworzenie kopii 20.12.3 na świeżo pobrany 20.15.1 OVA zawiedzie. Przechowywanie zgodnego złotego obrazu gwarantuje deterministyczne odzyskiwanie.'
        },
        {
          q: 'Jakie jest największe zagrożenie podczas testowania odtwarzania kopii Managera w laboratorium?',
          a: 'B1-B2: Przypadkowe dopuszczenie, aby testowy Manager komunikował się z prawdziwą siecią produkcyjną. Szczegóły Senior: Odtworzony Manager DR zawiera produkcyjne adresy IP, certyfikaty i szablony urządzeń. Umieszczony w trasowanym VLAN może próbować nawiązywać połączenia sterujące, wywoływać ostrzeżenia o rozjeździe szablonów lub kolidować z żywymi adresami IP. Zawsze prowadź ćwiczenia w ściśle odizolowanym air-gapped VLAN z zablokowanym NAT/internetem.'
        },
        {
          q: 'Jakie dodatkowe artefakty poza Config DB muszą trafić do depozytu przed całkowitą odbudową po katastrofie?',
          a: 'B1-B2: Certyfikaty, numery seryjne routerów, hasła szyfrowania i konfiguracje z Git. Szczegóły Senior: Łącz kopie Config DB z kluczem prywatnym i łańcuchem zaufania Enterprise Root CA, plikiem numerów seryjnych Smart Account `vedge.csv`, tekstowymi konfiguracjami kontrolerów, repozytoriami stanu Terraform/Ansible oraz odseparowanymi kluczami deszyfrowania kopii chronionymi przez MFA/Object Lock.'
        }
      ]
    }
  );
})();
