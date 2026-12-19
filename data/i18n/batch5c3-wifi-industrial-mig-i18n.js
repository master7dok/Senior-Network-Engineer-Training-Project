// Batch 5C.3 Enterprise Wireless & RF Engineering Masterclass — Industrial & Migration Localization (Subcats wifi-industrial-warehouse & wifi-cisco-to-aruba-migration, 16 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, JSON keys, Python identifiers, RADIUS VSAs, RF units (dB, dBm, dBi, MHz, GHz, ms, us), RFC/IEEE standards & acronyms in English.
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
    'wifi-industrial-warehouse',
    {
      name: 'Промисловий, виробничий і складський Wi-Fi дизайн',
      summary:
        'Високі стелі, металеві стелажі, навантажувачі, AGV/сканери, холодильні камери, спрямовані антени, обстеження рівня Ekahau, критерії приймання та аудит проєктів підрядників.'
    },
    {
      name: 'Projektowanie Wi-Fi dla przemysłu, produkcji i magazynów',
      summary:
        'Wysokie stropy, metalowe regały, wózki widłowe, AGV/skanery, chłodnie, anteny kierunkowe, pomiary w metodyce Ekahau, kryteria odbioru i audyt projektów wykonawców.'
    }
  );

  regSub(
    'cisco',
    'wifi-cisco-to-aruba-migration',
    {
      name: 'Корпоративна міграція Cisco → Aruba (2 000 AP / 50 майданчиків)',
      summary:
        'Перехід із AireOS/C9800 на AOS 8/10 та Aruba Central, ISE проти ClearPass, співіснування, мапування RF/PoE/VLAN, пілоти, хвилі перемикання й детермінований відкат.'
    },
    {
      name: 'Migracja korporacyjna Cisco → Aruba (2 000 AP / 50 lokalizacji)',
      summary:
        'Przejście z AireOS/C9800 na AOS 8/10 i Aruba Central, ISE vs ClearPass, koegzystencja, mapowanie RF/PoE/VLAN, pilotaże, fale przełączeń oraz deterministyczne wycofanie.'
    }
  );

  // =========================================================================
  // 1. wifi-ind-high-ceiling-racks-forklifts
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-high-ceiling-racks-forklifts',
    {
      title: 'Високі склади (12–16 м), відбиття від металевих стелажів, навантажувачі та динамічний RF товару',
      designBrief:
        'Спроєктувати передбачуване RF-покриття у високостелажних складах заввишки 12–16 м, де сталеві стелажі, фольгований товар, високі щогли навантажувачів та сезонні коливання заповненості постійно змінюють загасання сигналу, дифракцію й багатопроменеве відбиття.',
      overview:
        'Склад — це **не** великий відкритий офіс. Сталеві стійки, дротяні полиці, палети з рідинами/фольгою та ферми висотою 12–16 м перетворюють поширення RF на мінливе тривимірне середовище розсіювання. Порожній ряд стелажів, спроєктований на папері, може втратити **12–25+ dB загасання між рядами** після завантаження щільними SKU — створюючи мертві зони для ручних сканерів на рівні підлоги, тоді як стельові AP одночасно потерпають від сильної внутрішньоканальної інтерференції (CCI) у відкритому пленумі над стелажами.',
      keyConcepts: [
        {
          term: 'Розділення поширення: верхній пленум проти проходів між стелажами',
          detail: 'Над верхами стелажів (наприклад, 10–15 м) RF поширюється близько до втрат у вільному просторі (FSPL), дозволяючи AP через весь зал чітко чути одна одну й роздувати CCI / завантаження каналу. Усередині проходів 2,8–3,5 м сталеві стелажі та щільний товар утворюють відбивні коридори з різким затіненням на кутах.'
        },
        {
          term: 'Динамічна дельта заповнення товаром',
          detail: 'Дозапускові обстеження порожніх проходів систематично завищують сигнал крізь ряди. Палети з рідинами (напої, хімія), консервами й металізованою упаковкою різко збільшують загасання при зростанні заповненості з 20% до 95%.'
        },
        {
          term: 'Короткочасне затінення від навантажувачів і щогл',
          detail: 'Електрорічтраки й вилкові навантажувачі підіймають сталеві щогли та палети на 6–10 м у зону прямої видимості, викликаючи раптові провали на 8–20 dB тривалістю 2–8 с і зміщення фази багатопроменевого сигналу під час сканування або роботи pick-by-voice.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: типовий стартовий орієнтир, як-от -65…-67 dBm primary / -70 dBm secondary на висоті сканера 1,5 м, є ЛИШЕ початковим припущенням за умови низького шуму (наприклад, noise floor -92 dBm), типової чутливості RX корпоративних терміналів і найгіршого сценарію **заповнених стелажів** — а не універсальною гарантією.',
        'Компроміс вибору антен і висоти: уникайте голих внутрішніх всеспрямованих AP на сталевих фермах 14–16 м над щільними стелажами — нижня частка діаграми згасає, а горизонтальна енергія в пленумі створює CCI. Віддавайте перевагу спрямованим антеннам уздовж проходів нижче на торцях/колонах (із дотриманням габаритів) або вузькоспрямованим верхнім масивам із нахилом униз, перевіреним через APoS.',
        'Передумова та ризик: ніколи не монтуйте AP або зовнішні кронштейни антен у зоні руху щогл навантажувачів, у конусах пожежних спринклерів (NFPA/місцеві норми) чи на нерозрахованих фермах без підписаного інженерного погодження з безпеки та такелажу.',
        'Детермінований відкат: збережіть базові плани потужності Tx і каналів та теплові карти APoS перед увімкненням автоматичних RRM/TPC/AirMatch; якщо зміна заповненості товаром спричиняє петлі роумінгу, поверніть уражені складські RF-профілі до перевірених ручних/обмежених порогів потужності (`min/max` EIRP caps) до планування фізичного перенаправлення антен.'
      ],
      cliTitles: [
        'Межі RF-профілю для високого складу (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        'Python-перевірка чутливості загасання: порожній склад проти повних палет (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `fspl_db(28, 5500)` дає ~76,2 dB; ілюстративний шлях для порожніх стелажів (-62,2 dBm) падає до -80,2 dBm при припущених 18 dB загасання через повні палети — це показує, чому приймання порожнього складу зриває живу роботу.',
      comparisonTable: {
        title: 'Стани складського середовища та вплив на RF-інженерію',
        headers: ['Стан складу', 'Ризик CCI у пленумі', 'Загасання між рядами (орієнтовно)', 'Режим відмови, якщо проігнорувати'],
        rows: [
          ['Порожній / новий склад', 'Екстремальний (вільний простір над порожнім металом)', '2–5 dB на ряд стелажів', 'Хибний успіх на прийманні; важка аварія на 90-й день'],
          ['Сухий картон / легкі палети', 'Високий (помірне відбиття зверху)', '6–12 dB на ряд стелажів', 'Періодичні обриви сканерів у далеких торцях проходів'],
          ['Рідини / консерви / фольга', 'Високий над стелажами, ізоляція в проходах', '15–28+ dB на ряд стелажів', 'Мертві зони за стелажами та «липкі» клієнти з інших рядів'],
          ['Пікова зміна з навантажувачами', 'Змінне розсіювання', '+8–20 dB короткочасний провал (2–8 с)', 'Таймаути AGV, джиттер VoIP/pick-by-voice, ретрансміти']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сканери працюють стабільно під час тестів у порожньому складі у вихідні, але посеред тижня втрачають сесії WMS при повному завантаженні',
          causes: [
            'Проєкт перевірили в порожніх або напівпорожніх проходах; поповнення палетами з рідиною/фольгою заблокувало перетікання сигналу з сусідніх рядів, яке раніше давало основне покриття.',
            'Занадто високо змонтовані AP з усеспрямованими антенами отримали велику похилу дальність і CCI у пленумі, щойно товар поглинув бокові пелюстки.'
          ],
          resolution: [
            'Проведіть пасивне й активне обстеження під час пікової заповненості (щонайменше 75–85% зайнятих стелажів, де це можливо) на реальній висоті оператора (1,2–1,6 м).',
            'Додайте точкові торцеві спрямовані AP всередині проблемних проходів замість підвищення Tx потужності (висока Tx AP створює асиметричний зворотний шлях від слабких сканерів).'
          ]
        },
        {
          symptom: 'Високі ретрансміти 5 GHz (25–40%) і повільний роумінг, хоча RSSI на рівні підлоги показує краще за -62 dBm',
          causes: [
            'Взаємна чутність AP у відкритому пленумі створює жорстку внутрішньоканальну конкуренцію (кілька AP на одному каналі 20 MHz вище -80 dBm).',
            'Багатопроменева затримка та відбиття від щогл навантажувачів знижують MCS без зміни середнього RSSI.'
          ],
          resolution: [
            'Зберіть таблиці сусідів RRM на контролері та перевірте перекриття каналів несусідніх AP на висоті верху стелажів; зафіксуйте канали 20 MHz у високих зонах.',
            'Замініть стельові omni на вузькоспрямовані антени з нахилом у підлогу проходу, щоб придушити енергію у верхньому пленумі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому мережа Wi-Fi на складі, яка пройшла приймальні тести під час здачі, падає через три місяці без жодних змін конфігурації?',
          a: 'B1-B2: Тому що склад заповнився товаром, який блокує сигнал Wi-Fi. Детальніше рівня Senior: Приймальні тести в порожньому складі не бачать загасання крізь ряди від рідин, металів і фольгованого пакування (часто +15…+25 dB). Раніше клієнти чули AP через два ряди, а після завозу товару на підлозі виникають мертві зони, тоді як верхні AP продовжують заважати одна одній у пленумі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому не можна виправляти мертвий кут проходу підняттям потужності передавача AP із 14 dBm до 23 dBm?',
          a: 'B1-B2: Збільшення потужності AP не робить слабкий ручний сканер голоснішим. Детальніше рівня Senior: Wi-Fi двосторонній — типові промислові сканери передають на рівні ~11–15 dBm EIRP. Підвищення AP до 23 dBm створює асиметрію лінії (сканер бачить поділки AP, але ACK/uplink падають), роздуває домен CCI у пленумі та затримує роумінг, бо клієнт тримається за гучну далеку AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим вплив рухомих щогл навантажувачів на RF відрізняється від статичних бетонних стін?',
          a: 'B1-B2: Навантажувачі створюють раптові короткі провали та відбиття під час руху. Детальніше рівня Senior: Бетон дає передбачуване стале загасання. Піднята сталева щогла викликає короткочасні завмирання на 8–20 dB і змінні відбиття/ефект Доплера в хвилеводі проходу, спричиняючи стрибки ретрансмітів, падіння MCS і перебої в чутливому до затримок pick-by-voice або телеметрії AGV.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку умову заповненості стелажів слід прописати в контрактному пункті приймання складського Wi-Fi?',
          a: 'B1-B2: Тестувати потрібно при реалістичному завантаженні стелажів, а не в порожньому приміщенні. Детальніше рівня Senior: Вимагайте або валідацію за ≥70–80% типового заповнення SKU, або формальне утримання платежу (наприклад, 15–20% retention) із оплачуваним повторним обстеженням після завантаження складу та заздалегідь узгодженими запасами загасання.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання загасання порожній-проти-повний склад та асиметричного бюджету лінії',
        objectives: ['Скрипт Python 3.12+ або таблиця RF-бюджету', 'Ескіз типового проходу 14 м заввишки (ширина 3,2 м, довжина 40 м)'],
        steps: [
          'Обчисліть FSPL на 2,4 GHz, 5 GHz і 6 GHz для похилих відстаней 20 м, 30 м та 45 м.',
          'Порівняйте uplink клієнт→AP (12 dBm Tx сканера) із downlink AP→клієнт (20 dBm EIRP AP), щоб знайти межу асиметричного покриття.',
          'Додайте +18 dB загасання крізь палети та перевірте, чи виживає вторинне покриття AP у сусідньому тупиковому проході.'
        ]
      }
    },
    {
      title: 'Magazyny wysokiego składowania (12–16 m), odbicia od regałów, wózki widłowe i dynamiczny RF',
      designBrief:
        'Zaprojektuj przewidywalne pokrycie RF w magazynach wysokiego składowania (12–16 m), gdzie stalowe regały, towar z folią, wysokie maszty wózków i sezonowe zmiany zapełnienia stale modyfikują tłumienie, dyfrakcję i wielodrogowość.',
      overview:
        'Magazyn **nie** jest dużym otwartym biurem. Stalowe słupy, siatkowe półki, palety z płynami/folią oraz kratownice na wysokości 12–16 m zamieniają propagację RF w zmienne trójwymiarowe środowisko rozpraszania. Pusty rząd regałów zaprojektowany na papierze może stracić **12–25+ dB tłumienia międzypasowego** po zapełnieniu gęstymi SKU — tworząc martwe strefy dla skanerów przy podłodze, podczas gdy punkty dostępowe pod stropem cierpią na silną interferencję współkanałową (CCI) w otwartej przestrzeni nad regałami.',
      keyConcepts: [
        {
          term: 'Podział propagacji: górny plenum vs alejki regałowe',
          detail: 'Powyżej szczytów regałów (np. 10–15 m) RF rozchodzi się blisko modelu wolnej przestrzeni (FSPL), przez co AP w całej hali słyszą się wzajemnie i zawyżają CCI / zajętość kanału. Wewnątrz alejek 2,8–3,5 m stalowe regały i gęsty towar tworzą korytarze odbiciowe z ostrym cieniowaniem na zakrętach.'
        },
        {
          term: 'Dynamiczna delta zapełnienia magazynu',
          detail: 'Badania wykonane w pustych alejkach konsekwentnie zawyżają zasięg poprzeczny. Palety z płynami (napoje, chemia), puszkami i folią metalizowaną drastycznie podnoszą tłumienie przy wzroście wypełnienia z 20% do 95%.'
        },
        {
          term: 'Chwilowe cieniowanie przez wózki widłowe i maszty',
          detail: 'Wózki wysokiego składowania podnoszą stalowe maszty i palety na 6–10 m w linię widzenia, wprowadzając nagłe zaniki o 8–20 dB na 2–8 sekund oraz przesunięcia fazy wielodrogowej podczas skanowania lub pracy pick-by-voice.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: typowy cel planistyczny, taki jak -65 do -67 dBm primary / -70 dBm secondary na wysokości skanera 1,5 m, jest WYŁĄCZNIE założeniem wyjściowym przy niskim szumie (np. noise floor -92 dBm), typowej czułości RX terminali oraz najgorszym scenariuszu **pełnych regałów** — nigdy uniwersalną gwarancją.',
        'Kompromis montażu i wysokości anten: unikaj gołych wewnętrznych AP dookólnych na kratownicach 14–16 m nad gęstymi regałami; energia skierowana w dół słabnie, a pozioma w plenum buduje CCI. Wybieraj anteny kierunkowe w alejkach niżej na końcówkach/słupach (z zachowaniem skrajni) lub wąskokątne matryce z pochyleniem w dół zweryfikowane przez APoS.',
        'Warunek wstępny i ryzyko: nigdy nie montuj AP ani wysięgników anten w obwiedni pracy masztów wózków, w stożkach tryskaczy przeciwpożarowych (NFPA/normy lokalne) lub na nieocenionych kratownicach bez podpisanego zatwierdzenia BHP i konstrukcyjnego.',
        'Deterministyczne wycofanie: zarchiwizuj bazowe plany mocy Tx/kanałów oraz mapy ciepła APoS przed włączeniem automatycznych RRM/TPC/AirMatch; jeśli zmiany stanu magazynowego wywołają pętle roamingu, cofnij profile RF dotkniętych stref do zatwierdzonych ręcznych/ograniczonych progów mocy (`min/max` EIRP caps) przed planowaniem korekty kąta anten.'
      ],
      cliTitles: [
        'Granice profilu RF dla magazynu wysokiego składowania (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        'Sprawdzenie czułości tłumienia w Pythonie: puste vs pełne palety (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `fspl_db(28, 5500)` daje ~76,2 dB; przykładowa trasa w pustych regałach (-62,2 dBm) spada do -80,2 dBm przy założonych 18 dB tłumienia pełnych palet — pokazując, dlaczego odbiór pustej hali kończy się awarią na produkcji.',
      comparisonTable: {
        title: 'Stany środowiska magazynowego a wpływ na inżynierię RF',
        headers: ['Stan magazynu', 'Ryzyko CCI w plenum', 'Tłumienie międzypasowe (szac.)', 'Tryb awarii przy zignorowaniu'],
        rows: [
          ['Pusty / nowy obiekt', 'Ekstremalne (wolna przestrzeń nad stalą)', '2–5 dB na rząd regałów', 'Fałszywe zaliczenie odbioru; poważna awaria po 90 dniach'],
          ['Suchy karton / lekkie palety', 'Wysokie (umiarkowane odbicie górne)', '6–12 dB na rząd regałów', 'Sporadyczne zrywania skanerów na końcach alejek'],
          ['Płyny / puszki / folia', 'Wysokie nad regałami, izolacja w alejkach', '15–28+ dB na rząd regałów', 'Martwe strefy za regałami i klejenie się klientów'],
          ['Szczytowy ruch wózków widłowych', 'Zmienne rozpraszanie', '+8–20 dB chwilowy zanik (2–8 s)', 'Timeouty AGV, jitter VoIP/pick-by-voice, retransmisje']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skanery działają płynnie w weekendowych testach pustej hali, ale w środku tygodnia gubią sesje WMS przy pełnym towarze',
          causes: [
            'Projekt zweryfikowano w pustych lub półpełnych alejkach; dostawa palet z płynami/folią zablokowała przenikanie sygnału z sąsiednich rzędów.',
            'Zbyt wysoko zawieszone AP dookólne mają nadmierną ukośną odległość i CCI w plenum po pochłonięciu listków bocznych przez towar.'
          ],
          resolution: [
            'Wykonaj pomiary pasywne i aktywne przy szczytowym zapełnieniu (co najmniej 75–85% obłożenia regałów) na realnej wysokości operatora (1,2–1,6 m).',
            'Dodaj dedykowane kierunkowe AP na końcach problematycznych alejek zamiast podnosić moc Tx (wyższa moc AP tworzy asymetrię powrotu ze słabych skanerów).'
          ]
        },
        {
          symptom: 'Wysokie retransmisje 5 GHz (25–40%) i wolny roaming mimo RSSI lepszego niż -62 dBm na poziomie podłogi',
          causes: [
            'Wzajemna słyszalność AP w otwartym plenum generuje silną kolizję współkanałową (wiele AP na tym samym kanale 20 MHz powyżej -80 dBm).',
            'Rozrzut opóźnień wielodrogowych i odbicia od masztów wymuszają spadek MCS bez zmiany średniego RSSI.'
          ],
          resolution: [
            'Zbierz tabele sąsiadów RRM z kontrolera i sprawdź nakładanie się kanałów na wysokości szczytów regałów; wymuś kanały 20 MHz w strefach wysokiego składowania.',
            'Zastąp sufitowe omni antenami kierunkowymi o wąskiej wiązce pochylonymi w podłogę alejki, aby stłumić energię w plenum.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego sieć Wi-Fi w magazynie, która zaliczyła testy odbiorowe przy oddaniu obiektu, przestaje działać trzy miesiące później bez zmian w konfiguracji?',
          a: 'B1-B2: Ponieważ magazyn zapełnił się towarem blokującym sygnał Wi-Fi. Szczegół Senior: Testy w pustej hali pomijają tłumienie międzypasowe od płynów, metalu i opakowań z folią (często +15 do +25 dB). Wcześniej klienci słyszeli AP z dwóch alejek dalej; po zatowarowaniu pojawiają się dziury przy podłodze, podczas gdy górne AP nadal zakłócają się w plenum.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nie należy naprawiać martwego rogu alejki przez zwiększenie mocy nadawania AP z 14 dBm do 23 dBm?',
          a: 'B1-B2: Większa moc AP nie sprawi, że słaby skaner zacznie nadawać głośniej. Szczegół Senior: Wi-Fi działa dwukierunkowo — przemysłowe skanery nadają zwykle z mocą ~11–15 dBm EIRP. Podkręcenie AP do 23 dBm buduje asymetrię łącza (skaner widzi kreski AP, ale ACK/uplink giną), poszerza domenę CCI w plenum i opóźnia roaming przez trzymanie się głośnego, odległego AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym wpływ ruchomych masztów wózków widłowych różni się od statycznych ścian betonowych?',
          a: 'B1-B2: Wózki wywołują nagłe krótkie spadki i odbicia sygnału w trakcie jazdy. Szczegół Senior: Beton daje przewidywalne, stałe tłumienie. Podniesiony stalowy maszt wprowadza chwilowe zaniki 8–20 dB i zmienne odbicia/efekt Dopplera w falowodzie alejki, podbijając retransmisje, zrzucając MCS i zakłócając pick-by-voice lub telemetrię AGV.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki warunek zapełnienia regałów powinien znaleźć się w umowie odbiorowej magazynowego Wi-Fi?',
          a: 'B1-B2: Testy muszą odbywać się przy realistycznym zatowarowaniu, nie w pustej hali. Szczegół Senior: Wymagaj walidacji przy ≥70–80% reprezentatywnego wypełnienia SKU albo warunkowego zatrzymania płatności (np. 15–20% kaucji) z płatnym drugim badaniem po załadowaniu magazynu i uzgodnionym pisemnie marginesem tłumienia.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modelowanie tłumienia pusty vs pełny magazyn i asymetrycznego budżetu łącza',
        objectives: ['Skrypt Python 3.12+ lub arkusz budżetu RF', 'Szkic alejki 14 m (szerokość 3,2 m, długość 40 m)'],
        steps: [
          'Oblicz FSPL dla 2,4 GHz, 5 GHz i 6 GHz na ukośnych dystansach 20 m, 30 m i 45 m.',
          'Porównaj uplink klient→AP (12 dBm Tx skanera) z downlinkiem AP→klient (20 dBm EIRP AP), wyznaczając granicę asymetrii pokrycia.',
          'Dodaj +18 dB tłumienia poprzecznego palet i sprawdź, czy pokrycie zapasowe AP przetrwa w sąsiedniej ślepej alejce.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. wifi-ind-machinery-emi-cold-storage
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-machinery-emi-cold-storage',
    {
      title: 'Промислові завади EMI (VFD, зварювання, робототехніка), корпуси IP67 і фізика холодильних камер -25°C',
      designBrief:
        'Діагностувати й захищати бездротові мережі від широкосмугових не-Wi-Fi завад EMI (перетворювачі частоти VFD, індукційні зварювальники, роботизовані сервокомірки) та екстремальних мінусових температур (-25°C) із корпусами IP67, конденсатом, обмерзанням і деградацією Li-ion батарей.',
      overview:
        'Промислові цехи піддають радіомодулі Wi-Fi двом фізичним загрозам, які рідко трапляються в офісах: **не-802.11 електромагнітним завадам (EMI)**, що підіймають рівень шуму й блокують ефір станом CCA busy, та **екстремальним умовам середовища** (морозильні камери -25°C, харчові лінії з мийкою, корпуси IP67), де ущільнення, підігрівачі, конденсат від термошоку та іній на пластикових куполах тихо руйнують надійність.',
      keyConcepts: [
        {
          term: 'Сигнатури широкосмугових не-Wi-Fi завад EMI',
          detail: 'Частотні перетворювачі (VFD), дугове/точкове зварювання, плазморізи та колектори двигунів випромінюють імпульсний широкосмуговий шум — сильно уражаючи 2,4 GHz (а інколи гармоніками й нижню частину 5 GHz). Звичайні вимірювачі RSSI не бачать duty cycle не-802.11; лише **аналізатор спектра** (waterfall/duty-cycle/sweep) виявляє джерело завад.'
        },
        {
          term: 'Корпуси IP67/NEMA 4X і компроміси RF/тепла',
          detail: 'Пластикові скловолоконні/полікарбонатні бокси NEMA 4X переважно прозорі для RF (типово ~0,5–2 dB втрат залежно від товщини/вологи), тоді як **корпуси з нержавіючої сталі діють як клітка Фарадея**, вимагаючи зовнішніх гермовводів антенних пігтейлів із потрібним температурним рейтингом.'
        },
        {
          term: 'Фізика холодильних камер (-25°C) і конденсація',
          detail: 'Мінусове повітря майже не містить вологи, тому переходи тепло→холод (тамбури/полосові завіси) осідають парою прямо на електроніку AP, конектори й лінзи. Шар льоду/води на обтічниках помітно послаблює 5/6 GHz, а звичайні офісні AP виходять із ладу за межами 0–40°C.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: типові цілі SNR (наприклад, 20–25 dB для стабільних MCS) передбачають спокійний noise floor близько -92…-95 dBm. Поблизу активного зварювання або погано екранованої шафи VFD ефективний шум може підскочити на +10…+20 dB — перетворюючи нібито сильний RSSI -62 dBm на непридатний SNR (<12 dB) у моменти циклу машини.',
        'Стратегія монтажу в холодильній камері: де дозволяють конструкція й теплотехніка, розміщуйте шасі AP **усередині утепленого підігрівного корпусу NEMA** або **зовні над стелею/стіною камери в теплому технічному пленумі**, виводячи морозостійкі коаксіальні пігтейли з малими втратами через **термічно герметизовані пароізольовані проходки** до зовнішніх морозостійких антен.',
        'Передумова та ризик: ніколи не свердліть негерметичні отвори в сендвіч-панелях морозильної камери (утворюється місток холоду/гниль і порушується харчова безпека) та не відкривайте корпус IP67 у вологому доці до вирівнювання температури — вологе повітря конденсується на платі всередині камери та спричиняє корозію й коротке замикання.',
        'Детермінований відкат: зберігайте базові спектрограми, зняті під час *повного виробничого навантаження* (усі преси, роботи та зварки активні). У разі відмови підігрівача чи зовнішнього пігтейла переведіть комірку на заздалегідь підготовлений сертифікований резервний комплект AP/пігтейла замість обходу герметизації звичайними офісними AP.'
      ],
      cliTitles: [
        'Перевірка спектра та duty cycle не-Wi-Fi завад (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        'Теплотехнічний та RF-чеклист для холодильної камери -25°C (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `cleanair air-quality summary` та `auto-rf` показують підвищений duty cycle не-Wi-Fi і стрибки шуму, синхронізовані з циклами зварювальника/VFD — умови, невидимі на звичайних пасивних картах RSSI.',
      comparisonTable: {
        title: 'Матриця промислових загроз: RF та фізичні заходи захисту',
        headers: ['Промислова загроза', 'Механізм RF / фізичний', 'Основний інструмент діагностики', 'Інженерне пом’якшення'],
        rows: [
          ['Частотні перетворювачі VFD / сервоприводи', 'Широкосмугові імпульсні EMI (переважно <3 GHz, інколи гармоніки)', 'Спектрограма в реальному часі + duty cycle', 'Екрановані кабелі VFD, феритові кільця, перехід на 5/6 GHz, відступ ≥2–3 м'],
          ['Комірки дугового / точкового зварювання', 'Високоенергетичні сплески, що підіймають шум на 10–25 dB', 'Спектральне сканування, синхронізоване з імпульсом зварювання', 'Зовнішні спрямовані антени поза зоною іскор, буферизація/ретраї ПЗ'],
          ['Нержавіючий бокс для мийки', 'Повне металеве екранування Фарадея (40+ dB втрат)', 'Порівняння EIRP до та після встановлення в бокс', 'Герметичні коаксіальні вводи + зовнішні антени IP69K'],
          ['Шлюз морозильної камери -25°C', 'Короткі замикання від конденсату, втрати від льоду, тріщини пластику', 'Логер темп./вологості + аудит даташитів', 'Винесення AP у теплий пленум, підігрівний IP67 бокс, drip loops, морозостійкі роз’єми']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wi-Fi на складальній лінії обривається кожні 45–90 секунд суворо під час денних змін, а вночі пінги мають 0% втрат',
          causes: [
            'Активне обладнання зміни (роботизована зварка, індукційний нагрівач, розгін VFD) генерує імпульсні не-802.11 завади, забиваючи CCA/noise floor.',
            'Пасивне обстеження проводили в неділю й пропустили виробничу спектральну активність.'
          ],
          resolution: [
            'Запустіть аналізатор спектра *одночасно* з мітками часу реальних циклів верстатів, щоб зіставити сплески duty cycle з ретрансмітами Wi-Fi.',
            'Переведіть уражені клієнти із забитого 2,4 GHz на чистіші канали 5/6 GHz, екрануйте/заземліть кабель-канали VFD та перенесіть антени AP за межі ближнього поля EMI.'
          ]
        },
        {
          symptom: 'AP у холодильній камері постійно перезавантажуються або кородують всередині через 4–6 місяців попри «водозахищені» пластикові бокси',
          causes: [
            'Звичайна офісна AP (рейтинг 0–40°C) зазнала збою холодного старту або внутрішнього конденсату під час циклів відтайки.',
            'У корпусі бракувало термостатичного підігрівача, пароізольованих сальників або петлі краплевідведення (drip loop) на коаксіалі.'
          ],
          resolution: [
            'Замініть несертифіковане офісне залізо на промислові/морозостійкі AP або винесіть шасі в кондиційований теплий корпус поза камерою.',
            'Перевірте роз’єми на зелене окислення міді; замініть перемички та виконайте герметизацію бутиловою стрічкою + термоусадкою з нижніми drip loops.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартне пасивне обстеження Wi-Fi не здатне виявити шумний перетворювач частоти (VFD) або дуговий зварювальник?',
          a: 'B1-B2: Картки Wi-Fi декодують лише пакети Wi-Fi, а не сирий електричний шум. Детальніше рівня Senior: Пасивні сканери вимірюють beacon-кадри та RSSI 802.11; не-802.11 EMI проявляється лише як підвищений noise floor, CCA busy airtime, помилки CRC і ретрансміти. Лише аналізатор спектра в реальному часі (FFT і duty cycle) під час *активного* виробництва класифікує й локалізує джерело завад.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим небезпечно помістити звичайну офісну AP у герметичний бокс із нержавіючої сталі?',
          a: 'B1-B2: Метал повністю блокує Wi-Fi та накопичує тепло. Детальніше рівня Senior: Нержавіюча сталь створює клітку Фарадея з загасанням 30–50+ dB, тому потрібні зовнішні антени на коаксіальних гермовводах. До того ж герметичний бокс утримує тепло AP (скорочуючи ресурс мікросхем) без теплового розрахунку, а офісні AP все одно гинуть від термошоку під час відтайки.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в морозильній камері -25°C часто краще монтувати AP зовні з зовнішніми морозостійкими антенами, ніж усередині?',
          a: 'B1-B2: Це тримає ніжну електроніку в теплі та полегшує обслуговування. Детальніше рівня Senior: Шасі AP у теплому пленумі працює в межах паспортних температур, дозволяє заміну без засобів захисту від морозу, усуває ризик відмови підігрівача боксу та конденсату на платі під час відтайки — вимагаючи лише якісної пароізоляції навколо коаксіальних проходок.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому оператори скаржаться, що в кінці зміни в морозильній камері «помирає Wi-Fi» на ручних сканерах?',
          a: 'B1-B2: Мороз швидко розряджає батареї, знижуючи потужність радіо й викликаючи обриви. Детальніше рівня Senior: Внутрішній опір стандартних Li-ion акумуляторів різко зростає нижче -10°C, що викликає просідання напруги під час пікових передач Wi-Fi й ріже час роботи на 25–50%. Завжди перевіряйте хімію батарей (морозостійкі пакети з підігрівом) і логістику теплої заміни, перш ніж звинувачувати RF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення спектрального duty cycle та ризиків монтажу в морозильній камері',
        objectives: ['Симульований журнал шуму спектра або приклад CSV CleanAir', 'Даташит робочих температур вендора AP'],
        steps: [
          'Порівняйте RSSI і SNR при тихому базовому шумі -93 dBm проти сплеску зварювання -76 dBm за однакового сигналу -64 dBm.',
          'Складіть картку рішення вибору монтажу: підігрівний внутрішній IP67 корпус проти виносного теплого шасі + коаксіальна проходка.',
          'Опишіть герметизацію сальників, геометрію drip-loop і гідроізоляцію роз’ємів для зони харчової мийки та відтайки.'
        ]
      }
    },
    {
      title: 'Przemysłowe zakłócenia EMI (VFD, spawanie, robotyka), obudowy IP67 i fizyka chłodni -25°C',
      designBrief:
        'Diagnozuj i zabezpieczaj sieci bezprzewodowe przed szerokopasmowymi zakłóceniami EMI spoza 802.11 (falowniki VFD, spawarki indukcyjne, cele robotyczne) oraz temperaturami głębokiego mrożenia (-25°C) obejmującymi obudowy IP67, kondensację, oblodzenie i spadek wydajności baterii Li-ion.',
      overview:
        'Zakłady przemysłowe narażają radia Wi-Fi na dwa zagrożenia fizyczne rzadko spotykane w biurach: **zakłócenia elektromagnetyczne spoza 802.11 (EMI)** podnoszące poziom szumów i zajmujące eter stanem CCA busy oraz **ekstremalne warunki środowiskowe** (mroźnie -25°C, linie spożywcze z myciem ciśnieniowym, obudowy IP67), w których uszczelki, grzałki, kondensacja termiczna i szron na kopułkach po cichu degradują niezawodność.',
      keyConcepts: [
        {
          term: 'Sygnatury szerokopasmowych zakłóceń EMI spoza Wi-Fi',
          detail: 'Falowniki (VFD), spawarki łukowe/punktowe, przecinarki plazmowe i szczotkowe silniki emitują impulsowy szum szerokopasmowy — silnie niszcząc 2,4 GHz (a czasem harmonicznymi niższe 5 GHz). Zwykłe mierniki RSSI nie widzą duty cycle spoza 802.11; dopiero **analizator widma** (waterfall/duty-cycle/sweep) ujawnia zakłócacz.'
        },
        {
          term: 'Obudowy IP67/NEMA 4X i kompromisy RF/termiczne',
          detail: 'Obudowy z włókna szklanego/poliwęglanu NEMA 4X są w dużej mierze przezroczyste dla RF (zwykle ~0,5–2 dB strat), natomiast **stal nierdzewna tworzy klatkę Faradaya** wymagającą zewnętrznych przepustów antenowych z odpowiednim zakresem temperaturowym.'
        },
        {
          term: 'Fizyka chłodni (-25°C) i kondensacja',
          detail: 'Mroźne powietrze niemal nie zatrzymuje wilgoci, więc przejścia ciepło→zimno (śluzy/kurtyny) osadzają parę wodną prosto na elektronice AP, złączach i osłonach. Lód/woda na radomach zauważalnie tłumią 5/6 GHz, a biurowe AP ulegają awarii poza zakresem 0–40°C.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: typowe cele SNR (np. 20–25 dB dla pewnych MCS) zakładają stabilne tło szumów około -92 do -95 dBm. Obok aktywnej spawarki lub słabo ekranowanej szafy VFD efektywny poziom szumu potrafi skoczyć o +10 do +20 dB — zamieniając pozornie silne -62 dBm RSSI w bezużyteczne SNR (<12 dB) w trakcie cyklu maszyny.',
        'Strategia montażu w chłodni: gdzie pozwalają przepisy konstrukcyjne i termiczne, montuj AP **wewnątrz izolowanej, ogrzewanej obudowy NEMA** albo **na zewnątrz nad sufitem/ścianą chłodni w ciepłym plenum technicznym**, prowadząc niskostratne pigtaile koncentryczne przez **uszczelnione termicznie przepusty paroizolacyjne** do zewnętrznych mrozoodpornych anten.',
        'Warunek wstępny i ryzyko: nigdy nie wierć nieuszczelnionych otworów w płytach warstwowych chłodni (mostek termiczny/korozja i złamanie norm sanitarnych) ani nie otwieraj obudowy IP67 w wilgotnej strefie załadunkowej przed wyrównaniem temperatur — uwięziona wilgoć skropli się na PCB i wywoła korozję/zwarcia.',
        'Deterministyczne wycofanie: przechowuj bazowe zrzuty widma zarejestrowane przy *pełnym obciążeniu produkcji* (aktywne prasy, roboty, spawarki). W razie awarii grzałki lub pigtaila przenieś komórkę na przygotowany zapasowy zestaw certyfikowanego AP zamiast omijać uszczelnienia zwykłymi biurowymi AP.'
      ],
      cliTitles: [
        'Inspekcja widma i duty cycle zakłóceń spoza Wi-Fi (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        'Lista kontrolna termiki i łącza w chłodni -25°C (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `cleanair air-quality summary` oraz `auto-rf` ujawniają podwyższony duty cycle spoza Wi-Fi i skoki poziomu szumu skorelowane z cyklami spawarek/VFD — warunki niewidoczne na samych pasywnych mapach RSSI.',
      comparisonTable: {
        title: 'Macierz zagrożeń przemysłowych: środki RF i środowiskowe',
        headers: ['Zagrożenie przemysłowe', 'Mechanizm RF / fizyczny', 'Główne narzędzie diagnostyczne', 'Środek zaradczy'],
        rows: [
          ['Falowniki VFD / serwonapędy', 'Impulsowe EMI szerokopasmowe (głównie <3 GHz, czasem harmoniczne)', 'Analizator widma w czasie rzeczywistym + duty cycle', 'Ekranowane kable VFD, dławiki ferrytowe, przejście na 5/6 GHz, dystans ≥2–3 m'],
          ['Cele spawania łukowego / punktowego', 'Wysokoenergetyczne impulsy podnoszące szum o 10–25 dB', 'Skan widma zsynchronizowany z impulsem spawania', 'Zewnętrzne anteny kierunkowe poza strefą iskier, buforowanie/retransmisje w aplikacji'],
          ['Stalowa szafka do mycia ciśnieniowego', 'Pełne ekranowanie Faradaya (straty 40+ dB)', 'Porównanie EIRP przed i po zamknięciu w obudowie', 'Przepusty koncentryczne + zewnętrzne anteny IP69K'],
          ['Śluza mroźni -25°C', 'Zwarcia od kondensatu, tłumienie przez szron, pękanie plastiku', 'Rejestrator temp./wilgotności + audyt kart katalogowych', 'Montaż AP w ciepłym plenum, grzana skrzynka IP67, pętle drip loop, mrozoodporne złącza']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wi-Fi na linii montażowej rozłącza się co 45–90 sekund wyłącznie podczas zmian roboczych, a nocą ping ma 0% strat',
          causes: [
            'Pracujące maszyny zmianowe (zgrzewarka robotyczna, nagrzewnica indukcyjna, rozruch VFD) generują impulsowe EMI spoza 802.11 nasycające CCA/szum.',
            'Badanie pasywne wykonano w niedzielę, pomijając realną aktywność widma podczas produkcji.'
          ],
          resolution: [
            'Uruchom skany widma *równolegle* z rejestrem cykli maszyn, aby powiązać skoki duty cycle z wybuchami retransmisji Wi-Fi.',
            'Przenieś dotkniętych klientów z przeciążonego 2,4 GHz na czystsze kanały 5/6 GHz, uziemij/zaekranuj trasy VFD i odsuń anteny od bliskiego pola EMI.'
          ]
        },
        {
          symptom: 'AP w chłodni regularnie się restartują lub korodują w środku po 4–6 miesiącach mimo „wodoszczelnych” plastikowych pudełek',
          causes: [
            'Standardowy biurowy AP (0–40°C) uległ awarii zimnego startu lub wewnętrznej kondensacji podczas cykli odszraniania.',
            'W obudowie brakowało grzałki z termostatem, dławnic paroszczelnych lub pętli ociekowej (drip loop) na kablu koncentrycznym.'
          ],
          resolution: [
            'Wymień niecertyfikowany sprzęt na przemysłowe/mrozoodporne AP lub wynieś obudowę elektroniki do klimatyzowanego plenum poza chłodnią.',
            'Sprawdź złącza RF pod kątem zielonej korozji miedzi; wymień zworki i zabezpiecz taśmą butylową + termokurczem z dolnymi pętlami drip loop.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zwykłe badanie pasywne Wi-Fi nie wykryje głośnego falownika VFD ani spawarki łukowej?',
          a: 'B1-B2: Karty Wi-Fi dekodują tylko pakiety Wi-Fi, a nie surowy szum elektryczny. Szczegół Senior: Pasywne skanery mierzą ramki beacon i RSSI 802.11; EMI spoza 802.11 objawia się wyłącznie podniesionym noise floor, zajętością CCA, błędami CRC i retransmisjami. Tylko analizator widma czasu rzeczywistego (FFT i duty cycle) podczas *czynnej* produkcji zidentyfikuje zakłócacz.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym grozi włożenie zwykłego biurowego AP do szczelnej skrzynki ze stali nierdzewnej?',
          a: 'B1-B2: Metal całkowicie blokuje sygnał Wi-Fi i zatrzymuje ciepło. Szczegół Senior: Stal nierdzewna tworzy klatkę Faradaya tłumiącą RF o 30–50+ dB, więc wymaga zewnętrznych anten na przepustach koncentrycznych. Dodatkowo zamknięta obudowa więzi ciepło AP (skracając żywotność układów), a biurowe AP i tak padają od szoku termicznego w cyklach odszraniania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w mroźni -25°C często lepiej umieścić AP na zewnątrz z zewnętrznymi antenami niż w środku?',
          a: 'B1-B2: Chroni to delikatną elektronikę w cieple i ułatwia serwis. Szczegół Senior: AP w ciepłym plenum pracuje w zakresie specyfikacji, umożliwia wymianę bez kombinezonów chłodniczych, eliminuje awarie grzałek oraz kondensację na PCB przy odszranianiu — wymagając jedynie poprawnego uszczelnienia paroizolacyjnego wokół niskostratnych przepustów koncentrycznych.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego operatorzy zgłaszają, że pod koniec zmiany w chłodni „pada Wi-Fi” w skanerach ręcznych?',
          a: 'B1-B2: Mróz szybko rozładowuje baterie, osłabiając radio i powodując rozłączenia. Szczegół Senior: Rezystancja wewnętrzna ogniw Li-ion gwałtownie rośnie poniżej -10°C, wywołując spadki napięcia przy impulsach Tx Wi-Fi i skracając czas pracy o 25–50%. Zawsze weryfikuj chemię baterii (mrozoodporne pakiety) oraz logistykę ciepłej wymiany przed obwinianiem RF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Korelacja duty cycle widma i ryzyka montażu w chłodni',
        objectives: ['Symulowany log szumów widma lub przykład CSV CleanAir', 'Karta katalogowa temperatur pracy AP'],
        steps: [
          'Porównaj RSSI i SNR przy cichym tle -93 dBm oraz przy impulsie spawarki -76 dBm dla identycznego sygnału -64 dBm.',
          'Przygotuj kartę decyzji porównującą ogrzewaną obudowę IP67 wewnątrz chłodni z zewnętrznym montażem AP + przepustem koncentrycznym.',
          'Zdefiniuj uszczelnienie dławnic, geometrię pętli drip loop i hydroizolację złącz dla strefy spożywczej z myciem i odszranianiem.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. wifi-ind-scanners-agv-amr-legacy
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-scanners-agv-amr-legacy',
    {
      title: 'Сканери штрих-кодів (Zebra/Honeywell), затримки безпеки AGV/AMR, планшети та застарілі клієнти 802.11a/n',
      designBrief:
        'Спроєктувати політики Wi-Fi, швидкості передачі даних, таймери роумінгу та розділення ефірного часу для змішаного парку промислових клієнтів: ручних сканерів, автономних роботів (AGV/AMR), захищених планшетів і застарілих терміналів 802.11a/b/g/n.',
      overview:
        'Промисловий Wi-Fi рідко падає через флагманські ноутбуки — його ламає **найслабший пристрій, який диктує дизайн**. Сканери штрих-кодів мають крихітні внутрішні антени, малу потужність Tx, агресивні режими сну батареї та власні пороги роумінгу. Водночас AGV/AMR вимагають передбачуваних перемикань <100 ms і малого джиттера, а один старий клієнт 802.11b/g/a на швидкості 1–6 Mbps спалює на порядки більше ефірного часу, ніж сучасний термінал 802.11ax із тим самим пакетом.',
      keyConcepts: [
        {
          term: 'Роумінг під контролем клієнта та асиметрія Tx',
          detail: 'В IEEE 802.11 **рішення про роумінг ухвалює клієнт** — ніколи не AP напряму (802.11k/v лише *допомагають* і *пропонують*). Ручні сканери часто чекають падіння RSSI нижче заводських порогів (наприклад, -70…-75 dBm) перед скануванням, що викликає «залипання» в довгих проходах без тюнінгу в профілях MDM/Staging.'
        },
        {
          term: 'Розділення безпеки AGV / AMR та зв’язку',
          detail: 'НІКОЛИ не використовуйте корпоративний Wi-Fi як первинний контур аварійної зупинки (E-stop) жорсткого реального часу. LiDAR/бампери/safety PLC виконують миттєві локальні зупинки; Wi-Fi переносить диспетчеризацію флоту, телеметрію та некритичну до функціональної безпеки координацію.'
        },
        {
          term: 'Податок ефірного часу від застарілих 802.11a/b/g/n',
          detail: 'Кадр 1 500 байт на 1 Mbps (802.11b) займає ~12+ ms ефіру проти <0,15 ms на 802.11ax. Навіть службові beacon-кадри передаються на найнижчій обов’язковій базовій швидкості — залишені 1/2/5,5/11 Mbps позбавляють складський канал ефірного часу.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: типові бюджети затримок для промислового голосу/AGV (<50 ms джиттер в один бік, <100 ms пауза роумінгу) потребують явного **наскрізного тестування з точною прошивкою цільового сканера/AGV**, версією драйвера Wi-Fi та профілем роумінгу (FT 802.11r, OKC або PSK).',
        'Правило сегментації WLAN: виносьте старі сканери 802.11a/n і суміжних із безпекою OT-роботів у виділені **приховані або мінімальні SSID** із фіксованою шириною каналу (лише 20 MHz на 5 GHz для швидкості роумінгу та обережності з DFS) і жорстким обрізанням швидкостей (мінімум `12 Mbps` або `24 Mbps` лише ПІСЛЯ перевірки підтримки кожним старим клієнтом).',
        'Передумова та ризик: ніколи глобально не вмикайте WPA3-only, обов’язковий 802.11r (не адаптивний) і не вимикайте застарілі швидкості 2,4 GHz на живому складі без повного **аудиту MAC/OUI + драйверів** — старі Zebra/Honeywell на WinCE/Android тихо відпадають або завалюють TLS.',
        'Детермінований відкат: пілотуйте нові пороги роумінгу драйвера/MDM (Roam Trigger, Scan Delta, Band Select) на 5–10 тестових сканерах і 1–2 AGV протягом повної зміни перед масовим пушем; збережіть попередній XML/EMM пакет для миттєвого відкату.'
      ],
      cliTitles: [
        'Тюнінг виділеної WLAN для сканерів / AGV (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        'Python-оцінка податку ефірного часу: застарілі проти сучасних клієнтів (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `est_frame_us(1500, 1.0, 314)` показує ~12 314 us (~12,3 ms) на один застарілий кадр 802.11b проти ~135 us на ілюстративному каналі 480 Mbps 802.11ax — майже два порядки різниці навантаження на ефір.',
      comparisonTable: {
        title: 'Характеристики класів промислових клієнтів і проєктні наслідки',
        headers: ['Клас клієнта', 'Типова антена / EIRP', 'Чутливість до роумінгу та сну', 'Рекомендований діапазон / підхід'],
        rows: [
          ['Захищений ручний сканер (Zebra/Honeywell)', 'Мала внутрішня; ~11–15 dBm EIRP', 'Агресивне енергозбереження; залипає без тюнінгу MDM', '5 GHz пріоритетно, 20 MHz, один діапазон, перевірити WMM-PS/PS-Poll'],
          ['Робот парку AGV / AMR', 'Зовнішній диполь/omni на даху; дві антени', 'Нульова терпимість до довгих пауз DFS/EAP', 'Виділений не-DFS 5 GHz передусім; локальний LiDAR/PLC для E-stop'],
          ['Бортовий термінал навантажувача (VMT)', 'Зовнішня антена з високим підсиленням', 'Постійне живлення, рух 10–15 km/h крізь зони', '5 GHz 20 MHz; перевірити затінення кабіною та кріплення'],
          ['Застарілий термінал 802.11a/b/g/n', 'SISO 1 потік, старі TLS/WPA2-TKIP', 'Висока ціна ефіру; немає 802.11r/k/v/6 GHz', 'Карантинний SSID/VLAN, план виведення, захист каналів від сповільнення']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AGV ненадовго зупиняються з жовтою помилкою «lost comms» на одному й тому самому перехресті попри високий RSSI',
          causes: [
            'Повна повторна автентифікація 802.1X EAP-TLS або зміна каналу DFS через радар викликає паузу >300–1 500 ms, що перевищує heartbeat-таймер AGV.',
            'Клієнт відмовляється роумитись, доки сигнал різко не падає за сталевим торцем стелажа.'
          ],
          resolution: [
            'Перевірте завершення швидкого роумінгу PMK/FT у захопленнях пакетів (Simulated/Lab OTA) і протестуйте не-DFS канали UNII-1/UNII-3 для зон AGV.',
            'Налаштуйте roam delta/threshold драйвера AGV і розмістіть перехідну AP за 10–15 м *до* різких поворотів між стелажами.'
          ]
        },
        {
          symptom: 'Нові сканери Zebra Android випадково показують «Підключено, немає інтернету / повільний WMS» після виходу зі сну в кобурі',
          causes: [
            'Невідповідність WMM-Power Save / U-APSD або агресивного Doze інтервалу DTIM на AP губить буферизовані downlink-кадри.',
            'Несумісний PMF (`required`) або петля 802.11v BSS Transition викликає цикл перепідключень на старих драйверах.'
          ],
          resolution: [
            'Протестуйте вимкнення U-APSD або обережне налаштування DTIM на WLAN сканерів; оновіть пакет прошивки Fusion/WLAN.',
            'Зафіксуйте парк сканерів на перевірених параметрах AKM/PMF (`optional`/`disabled` лише як задокументований тимчасовий виняток із планом виправлення).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи можна безпечно передавати фізичний контур аварійної зупинки (E-stop) робота виключно через корпоративний Wi-Fi?',
          a: 'B1-B2: Ні — у Wi-Fi бувають завади та короткі затримки, тому аварійна зупинка має спрацьовувати локально на роботі. Детальніше рівня Senior: Стандарт IEEE 802.11 використовує конкурентний доступ CSMA/CA у неліцензованому спектрі з недетермінованим джиттером, завадами й паузами роумінгу. Функціональна безпека (ISO 3691-4 / SIL / PL) вимагає бортових LiDAR, бамперів і safety PLC. Wi-Fi передає координацію флоту з логікою безпечної зупинки за втратою heartbeat.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому один старий сканер штрих-кодів 802.11b сповільнює весь склад із ноутбуками Wi-Fi 6?',
          a: 'B1-B2: Повільні пристрої набагато довше передають кожне повідомлення, займаючи спільний ефір. Детальніше рівня Senior: Wi-Fi ділить один канал послідовно. Кадр на 1 Mbps займає ~12 ms проти ~0,15 ms на швидкостях HE MCS; крім того, активні базові швидкості 1–11 Mbps змушують усі beacon-кадри та широкомовний трафік йти повільно й вмикають механізми захисту 802.11g/n.',
          difficulty: 'Senior'
        },
        {
          q: 'Як керувати роумінгом Zebra/Honeywell, якщо клієнт прилипає до слабкої AP на рівні -76 dBm?',
          a: 'B1-B2: Налаштувати власні правила роумінгу сканера в системі керування пристроями, а не лише на AP. Детальніше рівня Senior: Роумінг ініціює клієнт. В EMM/StageNow відкалібруйте roam trigger, scan threshold, signal delta і пріоритет діапазону; переконайтеся, що контролер розсилає 802.11k neighbor reports і є чисте перекриття комірок без провалів на 20 dB.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому слід уникати каналів 40 MHz або 80 MHz у щільному складі 5 GHz для сканерів і AGV?',
          a: 'B1-B2: Ширші канали зменшують кількість каналів без перекриття й додають шуму. Детальніше рівня Senior: Сканерам та AGV потрібна невисока пропускна здатність (сотні kbps — кілька Mbps), але висока надійність і швидкий роумінг. Канали 20 MHz подвоюють/почетверяють повторне використання частот, дають ~3–6 dB виграшу SNR над 40/80 MHz, ріжуть CCI і прискорюють фонове сканування.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Скласти матрицю сумісності промислових клієнтів і ефірного часу',
        objectives: ['Інвентарний перелік сайту (моделі сканерів, ОС, радіо AGV, планшети)', 'Python-оцінювач ефірного часу'],
        steps: [
          'Класифікуйте кожного клієнта за підтримкою діапазонів (2,4/5/6 GHz), 802.11k/v/r, PMF і мінімальної швидкості передачі.',
          'Кількісно оцініть економію ефіру після вимкнення базових швидкостей 1/2/5,5/11 Mbps на 2,4 GHz і перенесення сканерів на 5 GHz 20 MHz.',
          'Визначте пілотну групу EMM із 5 ручних сканерів для тестування будь-якої зміни FT/PMF/DTIM перед масовим впровадженням.'
        ]
      }
    },
    {
      title: 'Skanery kodów (Zebra/Honeywell), opóźnienia bezpieczeństwa AGV/AMR, tablety i klienci 802.11a/n',
      designBrief:
        'Zaprojektuj polityki Wi-Fi, prędkości transmisji, timery roamingu oraz separację czasu antenowego dla mieszanej floty przemysłowej: skanerów ręcznych, robotów AGV/AMR, wzmocnionych tabletów i starszych terminali 802.11a/b/g/n.',
      overview:
        'Przemysłowe Wi-Fi rzadko zawodzi przez flagowe laptopy — psuje je **najsłabsze urządzenie dyktujące projekt**. Skanery kodów mają małe wewnętrzne anteny, niską moc Tx, agresywne tryby oszczędzania baterii i własne progi roamingu. Jednocześnie AGV/AMR oczekują przełączeń <100 ms i niskiego jittera, a pojedynczy terminal 802.11b/g/a nadający z prędkością 1–6 Mbps pochłania rzędy wielkości więcej czasu antenowego niż nowoczesny 802.11ax z tym samym ładunkiem.',
      keyConcepts: [
        {
          term: 'Roaming sterowany przez klienta i asymetria Tx',
          detail: 'W IEEE 802.11 **to klient decyduje o roamingu** — nigdy AP bezpośrednio (802.11k/v jedynie *asystują* i *sugerują*). Skanery ręczne często czekają do spadku RSSI poniżej fabrycznych progów (np. -70…-75 dBm), powodując efekt „sticky client” w długich alejkach bez strojenia w profilach MDM/Staging.'
        },
        {
          term: 'Separacja bezpieczeństwa AGV / AMR i łączności',
          detail: 'NIGDY nie traktuj firmowego Wi-Fi jako głównego obwodu zatrzymania awaryjnego (E-stop) czasu rzeczywistego. Lokalne LiDAR-y, zderzaki i sterowniki PLC bezpieczeństwa realizują stop; Wi-Fi przenosi dyspozycję floty, telemetrię i koordynację niekrytyczną dla bezpieczeństwa funkcjonalnego.'
        },
        {
          term: 'Podatek czasu antenowego starszych urządzeń 802.11a/b/g/n',
          detail: 'Ramka 1 500 bajtów przy 1 Mbps (802.11b) zajmuje ~12+ ms eteru wobec <0,15 ms na 802.11ax. Nawet ramki beacon lecą z najniższą obowiązkową prędkością bazową — zostawienie 1/2/5,5/11 Mbps dusi pasmo w całym magazynie.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: typowe budżety opóźnień dla głosu/AGV (<50 ms jitter w jedną stronę, <100 ms przerwa roamingowa) wymagają jawnych **testów end-to-end na docelowym firmware skanera/AGV**, wersji sterownika Wi-Fi i profilu roamingu (FT 802.11r, OKC lub PSK).',
        'Zasada segmentacji WLAN: odizoluj starsze skanery 802.11a/n oraz roboty OT na dedykowanych **ukrytych lub zminimalizowanych SSID** z szerokością kanału 20 MHz na 5 GHz (szybki roaming i ostrożność z DFS) oraz przycięciem stawek (minimum `12 Mbps` lub `24 Mbps` wyłącznie PO sprawdzeniu każdego starszego urządzenia).',
        'Warunek wstępny i ryzyko: nigdy globalnie nie wymuszaj WPA3-only, obowiązkowego 802.11r (nieadaptacyjnego) ani nie wyłączaj prędkości 2,4 GHz na czynnym magazynie bez pełnego **audytu MAC/OUI + sterowników** — starsze Zebra/Honeywell na WinCE/Android potrafią po cichu zniknąć z sieci.',
        'Deterministyczne wycofanie: przetestuj nowe progi roamingu w MDM (Roam Trigger, Scan Delta, Band Select) na 5–10 skanerach i 1–2 AGV przez pełną zmianę przed masowym wdrożeniem; zachowaj poprzednią paczkę XML/EMM do natychmiastowego cofnięcia.'
      ],
      cliTitles: [
        'Strojenie dedykowanej WLAN dla skanerów / AGV (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        'Estymator podatku czasu antenowego w Pythonie: klienci legacy vs nowocześni (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `est_frame_us(1500, 1.0, 314)` daje ~12 314 us (~12,3 ms) na pojedynczą ramkę 802.11b wobec ~135 us na przykładowym łączu 480 Mbps 802.11ax — prawie dwa rzędy wielkości różnicy narzutu radiowego.',
      comparisonTable: {
        title: 'Charakterystyka klas klientów przemysłowych i wnioski projektowe',
        headers: ['Klasa klienta', 'Typowa antena / EIRP', 'Wrażliwość na roaming i uśpienie', 'Zalecane pasmo / podejście'],
        rows: [
          ['Wzmocniony skaner ręczny (Zebra/Honeywell)', 'Mała wewnętrzna; ~11–15 dBm EIRP', 'Agresywne oszczędzanie energii; przykleja się bez strojenia MDM', '5 GHz priorytetowo, 20 MHz, jedno pasmo, test WMM-PS/PS-Poll'],
          ['Robot flotowy AGV / AMR', 'Zewnętrzny dipol/omni na dachu; 2 anteny', 'Zerowa tolerancja na długie przerwy DFS/EAP', 'Dedykowane nie-DFS 5 GHz najpierw; lokalny LiDAR/PLC dla E-stop'],
          ['Terminal wózkowy (VMT)', 'Zewnętrzna antena o większym zysku', 'Stałe zasilanie, ruch 10–15 km/h między strefami', '5 GHz 20 MHz; sprawdź cieniowanie kabiny i montaż'],
          ['Starszy terminal 802.11a/b/g/n', 'SISO 1 strumień, stare TLS/WPA2-TKIP', 'Wysoki koszt eteru; brak 802.11r/k/v/6 GHz', 'Izolowany SSID/VLAN, plan wycofania, ochrona kanałów przed spowolnieniem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Roboty AGV zatrzymują się na chwilę z bursztynowym alarmem „lost comms” na tym samym skrzyżowaniu mimo silnego RSSI',
          causes: [
            'Pełna reautoryzacja 802.1X EAP-TLS lub przełączenie kanału DFS przez radar wywołuje przerwę >300–1 500 ms przekraczającą timer heartbeat AGV.',
            'Klient odmawia roamingu aż do gwałtownego spadku sygnału na stalowym rogu regału.'
          ],
          resolution: [
            'Zweryfikuj szybki roaming PMK/FT w zrzutach pakietów (Simulated/Lab OTA) i przetestuj kanały bez DFS UNII-1/UNII-3 dla stref AGV.',
            'Dostrój próg/deltę roamingu w sterowniku AGV i umieść przejściowy AP 10–15 m *przed* ostrymi zakrętami między regałami.'
          ]
        },
        {
          symptom: 'Nowe skanery Zebra Android losowo zgłaszają „Połączono, brak internetu / wolny WMS” po wybudzeniu z kabury',
          causes: [
            'Niedopasowanie WMM-Power Save / U-APSD lub agresywnego trybu Doze do interwału DTIM na AP gubi buforowane ramki downlink.',
            'Niezgodny PMF (`required`) lub pętla 802.11v BSS Transition powoduje częste rozłączenia na starszych sterownikach.'
          ],
          resolution: [
            'Przetestuj wyłączenie U-APSD lub ostrożne strojenie DTIM na WLAN skanerów; zaktualizuj paczkę Fusion/WLAN.',
            'Przypnij flotę do zweryfikowanych ustawień AKM/PMF (`optional`/`disabled` tylko jako udokumentowany wyjątek przejściowy).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy można bezpiecznie puścić obwód zatrzymania awaryjnego (E-stop) robota wyłącznie przez firmowe Wi-Fi?',
          a: 'B1-B2: Nie — w Wi-Fi zdarzają się zakłócenia i krótkie opóźnienia, więc stop bezpieczeństwa musi działać lokalnie na robocie. Szczegół Senior: IEEE 802.11 wykorzystuje współdzielony dostęp CSMA/CA w paśmie nielicencjonowanym z niedeterministycznym jitterem i przerwami roamingu. Bezpieczeństwo funkcjonalne (ISO 3691-4 / SIL / PL) wymaga lokalnych LiDAR-ów, zderzaków i PLC bezpieczeństwa. Wi-Fi przenosi dyspozycję z logiką bezpiecznego stopu przy utracie heartbeat.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pojedynczy stary skaner 802.11b spowalnia cały magazyn pełen laptopów Wi-Fi 6?',
          a: 'B1-B2: Wolne urządzenia zajmują radio znacznie dłużej przy każdej wiadomości. Szczegół Senior: Wi-Fi współdzieli kanał sekwencyjnie. Ramka 1 Mbps zajmuje ~12 ms wobec ~0,15 ms na HE MCS; ponadto aktywne stawki bazowe 1–11 Mbps spowalniają wszystkie ramki beacon i broadcast oraz uruchamiają mechanizmy ochronne 802.11g/n.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak opanować roaming Zebra/Honeywell, gdy klient kurczowo trzyma się słabego AP na -76 dBm?',
          a: 'B1-B2: Dostroić reguły roamingu w samym skanerze przez system zarządzania urządzeniami, nie tylko na AP. Szczegół Senior: Roaming inicjuje klient. W EMM/StageNow skalibruj roam trigger, scan threshold, signal delta i preferencję pasma; zadbaj o listy sąsiadów 802.11k z kontrolera oraz płynne nakładanie komórek bez dziur 20 dB.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego należy unikać kanałów 40 MHz lub 80 MHz w gęstym magazynie 5 GHz dla skanerów i AGV?',
          a: 'B1-B2: Szersze kanały zmniejszają liczbę kanałów bez nakładania i wpuszczają więcej szumu. Szczegół Senior: Skanery i AGV potrzebują niewielkiej przepustowości (setki kbps do kilku Mbps), lecz wysokiej pewności i szybkiego roamingu. Kanały 20 MHz zwiększają 2–4x pojemność ponownego użycia, dają ~3–6 dB zapasu SNR nad 40/80 MHz, ograniczają CCI i przyspieszają skanowanie w tle.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz kompatybilności klientów przemysłowych i czasu antenowego',
        objectives: ['Lista inwentarzowa lokalizacji (modele skanerów, OS, radia AGV, tablety)', 'Estymator czasu antenowego w Pythonie'],
        steps: [
          'Sklasyfikuj każdego klienta według pasm (2,4/5/6 GHz), 802.11k/v/r, PMF oraz minimalnej prędkości transmisji.',
          'Oszacuj oszczędność eteru po wyłączeniu stawek bazowych 1/2/5,5/11 Mbps na 2,4 GHz i przeniesieniu skanerów na 5 GHz 20 MHz.',
          'Wyznacz grupę pilotażową EMM z 5 skanerów do testów każdej zmiany FT/PMF/DTIM przed wdrożeniem w całym magazynie.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. wifi-ind-directional-antennas-aisles
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-directional-antennas-aisles',
    {
      title: 'Спрямовані антени в проходах: Patch, Stadium, Yagi, нахил і контроль хвилевідної багатопроменевості',
      designBrief:
        'Вибрати, навести, нахилити й перевірити зовнішні спрямовані антени (вузькоспрямовані aisle patch, stadium horn/sector, Yagi), щоб сформувати RF суворо вздовж вузьких складських проходів і придушити витік у верхній пленум та ортогональну багатопроменевість.',
      overview:
        'Високі вузькі проходи (2,5–3,5 м завширшки, 35–60 м завдовжки, 12–16 м заввишки) винагороджують **формування діаграми спрямованості замість сирої потужності Tx**. Спрямовані антени фокусують випромінювання вздовж коридору — максимізуючи **підсилення до сканера** та забезпечуючи **10–20 dB придушення з боків**, щоб ізолювати сусідні проходи. Помилки в ширині променя або кутах азимута/нахилу перетворюють їх на рикошетні гармати, що відбивають енергію від верхніх балок.',
      keyConcepts: [
        {
          term: 'Узгодження ширини променя за половинною потужністю (HPBW)',
          detail: 'HPBW визначає кут між точками -3 dB головної пелюстки. Вузькі проходи зазвичай виграють від ~30–40° горизонтального HPBW (вузький patch/horn) для відсікання бокових рядів, тоді як широкі крос-доки чи зони комплектації краще покривати патчами ~60–75°.'
        },
        {
          term: 'Хвилевідний ефект проходу та поляризація',
          detail: 'Протилежні сталеві стелажі та бетонна підлога діють як недосконалий прямокутний хвилевід, ведучи енергію далі вздовж проходу, ніж передбачає вільний простір — тому потрібне продумане розташування AP (часто 1 AP на 1–2 сегменти залежно від довжини/поворотів) і шахове чергування торців.'
        },
        {
          term: 'Геометрія вертикального нахилу (downtilt)',
          detail: 'Антени на торцях, спрямовані суворо горизонтально, витрачають половину головної пелюстки в стелю. Розрахований механічний downtilt опускає верхню межу -3 dB нижче далекої верхньої балки, спрямовуючи вісь променя до висоти оператора (1,5 м) приблизно на двох третинах довжини комірки.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: карти покриття за азимутом/елевацією суворо залежать від **точного файлу діаграми виробника `.ant`/3D**, орієнтації поляризації (вертикальна проти горизонтальної чи ±45° slant) і перевіреної висоти та кута кронштейна — ніколи не прирівнюйте абстрактне підсилення «directional» до реального покриття проходу.',
        'Облік втрат у коаксіальних перемичках: кожен метр джампера симетрично з’їдає бюджет лінії (Tx і Rx). На 5,5 GHz тонкий RG-58 втрачає >1,0 dB/m, тоді як аналог LMR-400 втрачає ~0,35 dB/m; завжди вводьте точні втрати кабелю + конекторів (~0,5 dB на пару) у налаштування підсилення антени/EIRP на контролері для регуляторної відповідності.',
        'Передумова та ризик: спрямовані антени з високим підсиленням підвищують **EIRP** (`TX_power_dBm - cable_loss_dB + antenna_gain_dBi`). Перевищення національних лімітів EIRP (ETSI/FCC/місцевий домен) через помилку в налаштованому підсиленні антени на WLC порушує закон про радіозв’язок і роздуває CCI у пленумі.',
        'Детермінований відкат: зафіксуйте фізичний азимут за компасом, виміряний кут нахилу (фото цифрового інклінометра) та висоту монтажу на етикетці кожної AP. Якщо після завантаження складу виникне витік або мертвий кут, коригуйте механічний нахил кроками по 3–5°, фіксуючи дельту пасивного обходу до й після.'
      ],
      cliTitles: [
        'Налаштування підсилення зовнішньої спрямованої антени та лімітів (Catalyst 9800 — Simulated)',
        'Python-калькулятор механічного downtilt для торцевого патча (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): при висоті монтажу 8,5 м і наведенні на висоту сканера 1,5 м на відстані 32 м `tilt_angle_deg` дає ~12,3° механічного нахилу; перевіряйте інклінометром і фізичним APoS, бо сталеві стійки викривляють теоретичну діаграму.',
      comparisonTable: {
        title: 'Типи складських антен і оптимальні сценарії застосування',
        headers: ['Тип антени', 'Типовий H / V HPBW', 'Типове підсилення (5 GHz)', 'Найкраще застосування та застереження'],
        rows: [
          ['Внутрішня / зовнішня Omni', '360° / ~40–60°', '2–6 dBi', 'Низькі зали (<6 м), пакування/офіс; поганий вибір на 14 м над стелажами'],
          ['Широкий сектор / Patch', '60–75° / 55–70°', '6–9 dBi', 'Крос-доки, зони комплектації, широкі проходи; помірне бічне перетікання'],
          ['Вузькоспрямований Patch / Horn', '25–40° / 25–40°', '9–13 dBi', 'Високі вузькі проходи (2,5–3,5 м); потребує точного нахилу та фіксації'],
          ['Yagi / End-Fire масив', '20–35° / 20–35°', '11–14 dBi', 'Дуже довгі вузькі коридори або вуличні доки; різкі бокові нулі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спрямований патч добре покриває перші 15 м, а потім різко падає, тоді як AP на протилежному проході мають високе завантаження',
          causes: [
            'Антену нахилили *занадто круто* вниз (промінь б’є прямо в бетонну підлогу) АБО змонтували повернутою на 90°, помінявши місцями горизонтальну й вертикальну ширину.',
            'Кронштейн розкрутився від вібрацій мостового крана або удару навантажувача, зсунувши азимут у сталеву стійку.'
          ],
          resolution: [
            'Перевірте стрілку UP/маркування поляризації на обтічнику та виміряйте кут цифровим інклінометром проти проєктного листа.',
            'Перевірте контргайки/антивібраційні шайби кронштейна і повторно пройдіть прохід, порівнюючи з базовим APoS.'
          ]
        },
        {
          symptom: 'Клієнти сусіднього проходу підключаються до AP за їхньою задньою стійкою замість власної AP проходу',
          causes: [
            'Недостатнє відношення фронт-тил (F/B) у слабкої патч-антени або сталева стіна позаду торця, що відбиває задню пелюстку.',
            'Задню AP поставили надто близько до відбивальних рулонних воріт або металевого мезоніну.'
          ],
          resolution: [
            'Перевірте специфікацію F/B антени (бажано ≥18–25 dB) і витримайте зазор від відбивних металевих задніх стін.',
            'Чергуйте AP на протилежних торцях (Прохід 1 — північ, Прохід 2 — південь), щоб задні пелюстки йшли подалі від активних перехресть.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери чергують монтаж спрямованих AP між північними та південними торцями сусідніх проходів?',
          a: 'B1-B2: Щоб сусідні AP не кричали прямо одна поруч з одною. Детальніше рівня Senior: Чергування торців фізично максимізує відстань між спрямованими антенами, використовує відношення фронт-тил (18–25 dB), розподіляє кабелі між зонами IDF і знижує ризик, що один удар навантажувача по торцю вирубить сусідні ряди.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо монтажник випадково поверне асиметричний патч 30° x 60° на 90 градусів?',
          a: 'B1-B2: Промінь стане занадто широким убік і занадто вузьким уздовж проходу. Детальніше рівня Senior: Обмін площин 30° горизонталь / 60° вертикаль перетворює діаграму на 60° завширшки (сильне перетікання в сусідні ряди та CCI) і 30° по вертикалі (коротка гаряча пляма під AP і мертва зона посередині проходу). Завжди звіряйте стрілки UP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому «хвилевідний ефект проходу» є водночас перевагою та пасткою?',
          a: 'B1-B2: Металеві стелажі гарно ведуть Wi-Fi одним коридором, але сигнали ще й непередбачувано відбиваються. Детальніше рівня Senior: Відбивні стінки стелажів подовжують дальність уздовж проходу понад просту модель FSPL, зменшуючи число AP — проте ті самі відбиття підсилюють багатопроменеві спотворення, перекидають енергію крізь розриви для далекого CCI та зникають у порожніх рядах або крос-доках.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке точне значення підсилення зовнішньої антени слід вводити на Cisco Catalyst 9800?',
          a: 'B1-B2: Підсилення антени мінус втрати в кабелях і конекторах. Детальніше рівня Senior: Регуляторні перевірки EIRP рахують `TX_power + net_antenna_gain`. Відніміть підтверджене загасання коаксіального джампера на цільовій частоті (наприклад, 5,5 GHz) та вносимі втрати роз’ємів від пікового dBi антени — не занижуючи зайвого, щоб не порушити ліміти FCC/ETSI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розробити картку наведення торцевих антен і відповідності EIRP',
        objectives: ['Python-фрагмент розрахунку downtilt', 'Схема типового проходу 35 м (стелажі 10 м)'],
        steps: [
          'Обчисліть оптимальний downtilt для кріплення на 7 м і на 11 м із наведенням на 1,5 м оператора за 25 м уздовж проходу.',
          'Визначте точне регуляторне чисте підсилення для патча 11 dBi із 3 м LMR-400 (0,35 dB/m @ 5,5 GHz) і двома роз’ємами (по 0,5 dB).',
          'Складіть фото-чеклист монтажу: стрілка UP, компасний азимут, нахил інклінометра, drip loop та антивібраційна шайба.'
        ]
      }
    },
    {
      title: 'Anteny kierunkowe w alejkach: Patch, Stadium, Yagi, pochylenie i kontrola wielodrogowości falowodowej',
      designBrief:
        'Dobierz, wyceluj, pochyl i zweryfikuj zewnętrzne anteny kierunkowe (wąski patch alejkowy, horn/sector stadionowy, Yagi), aby ukształtować RF ściśle wzdłuż wąskich alejek i stłumić wyciek do górnego plenum oraz odbicia poprzeczne.',
      overview:
        'Wysokie, wąskie alejki (2,5–3,5 m szerokości, 35–60 m długości, 12–16 m wysokości) premiują **kształtowanie wiązki zamiast surowej mocy Tx**. Anteny kierunkowe skupiają energię wzdłuż korytarza — maksymalizując **zysk w stronę skanera** przy **10–20 dB tłumienia bocznego** izolującego sąsiednie rzędy. Zły dobór szerokości wiązki lub pochylenia zamienia je w armaty rykoszetowe odbijające sygnał od górnych dźwigarów.',
      keyConcepts: [
        {
          term: 'Dopasowanie szerokości wiązki połowy mocy (HPBW)',
          detail: 'HPBW określa kąt między punktami -3 dB listka głównego. Wąskie alejki zwykle wymagają ~30–40° HPBW w poziomie (wąski patch/horn) dla tłumienia boków, podczas gdy szerokie cross-docki i strefy buforowe dobrze obsługują anteny ~60–75°.'
        },
        {
          term: 'Efekt falowodu w alejce i polaryzacja',
          detail: 'Naprzeciwległe stalowe regały i betonowa posadzka działają jak niedoskonały falowód prostokątny prowadzący energię dalej niż w wolnej przestrzeni — wymagając przemyślanego rozstawu AP (często 1 AP na 1–2 odcinki) i naprzemiennego montażu na końcach.'
        },
        {
          term: 'Geometria pochylenia pionowego (downtilt)',
          detail: 'Anteny na końcówkach skierowane idealnie poziomo marnują połowę głównej wiązki w dach. Obliczony mechaniczny downtilt kieruje górną krawędź -3 dB poniżej odległego dźwigara, celując osią wiązki w wysokość operatora (1,5 m) około 2/3 długości komórki.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: mapy pokrycia zależą ściśle od **dokładnego pliku charakterystyki `.ant`/3D producenta**, polaryzacji (pionowa vs pozioma lub ±45° slant) oraz zmierzonej wysokości i pochylenia uchwytu — nigdy nie zakładaj, że sam napis „directional” gwarantuje pokrycie alejki.',
        'Rozliczenie strat na kablach koncentrycznych: każdy metr zworki symetrycznie zjada budżet łącza (Tx i Rx). Przy 5,5 GHz cienki RG-58 traci >1,0 dB/m, podczas gdy odpowiednik LMR-400 ~0,35 dB/m; zawsze wprowadzaj dokładną stratę kabla + złącz (~0,5 dB na parę) do ustawień zysku anteny/EIRP w kontrolerze.',
        'Warunek wstępny i ryzyko: anteny kierunkowe o wysokim zysku podnoszą **EIRP** (`TX_power_dBm - cable_loss_dB + antenna_gain_dBi`). Przekroczenie krajowych limitów EIRP (ETSI/FCC/domena lokalna) przez błędny wpis zysku na WLC łamie prawo radiowe i pompuje CCI w plenum.',
        'Deterministyczne wycofanie: zapisz fizyczny azymut z kompasu, kąt pochylenia (zdjęcie inklinometru cyfrowego) i wysokość na etykiecie każdego AP. Przy wycieku sygnału lub martwym rogu po zatowarowaniu koryguj pochylenie krokami co 3–5° z porównaniem logu przejścia przed i po.'
      ],
      cliTitles: [
        'Konfiguracja zysku zewnętrznej anteny kierunkowej i limitów (Catalyst 9800 — Simulated)',
        'Kalkulator mechanicznego pochylenia (downtilt) w Pythonie dla anteny patch (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): dla montażu na 8,5 m i celu 1,5 m na dystansie 32 m `tilt_angle_deg` daje ~12,3° pochylenia mechanicznego; zweryfikuj inklinometrem i fizycznym APoS, ponieważ stalowe słupy zniekształcają teoretyczne listki.',
      comparisonTable: {
        title: 'Typy anten magazynowych i optymalne zastosowania',
        headers: ['Typ anteny', 'Typowy H / V HPBW', 'Typowy zysk (5 GHz)', 'Najlepsze użycie i zastrzeżenia'],
        rows: [
          ['Omni wewnętrzna / zewnętrzna', '360° / ~40–60°', '2–6 dBi', 'Niskie strefy (<6 m), pakowanie/biuro; zły wybór na 14 m nad regałami'],
          ['Szeroki sektor / Patch', '60–75° / 55–70°', '6–9 dBi', 'Cross-docki, strefy odkładcze, szerokie alejki; umiarkowany wyciek boczny'],
          ['Wąski Patch / Horn alejkowy', '25–40° / 25–40°', '9–13 dBi', 'Wysokie wąskie alejki (2,5–3,5 m); wymaga precyzyjnego pochylenia i dokręcenia'],
          ['Yagi / matryca End-Fire', '20–35° / 20–35°', '11–14 dBi', 'Bardzo długie wąskie korytarze lub doki zewnętrzne; ostre zera boczne']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Antena kierunkowa dobrze kryje pierwsze 15 m, potem gwałtownie traci sygnał, podczas gdy AP w przeciwnej alejce ma wysokie obciążenie',
          causes: [
            'Antena pochylona *zbyt stromo* w dół (strzela prosto w beton) ALBO obrócona o 90°, zamieniając wiązkę poziomą z pionową.',
            'Uchwyt poluzował się od drgań suwnicy lub uderzenia wózka, przestawiając azymut w stalowy słup.'
          ],
          resolution: [
            'Sprawdź strzałkę UP/oznaczenie polaryzacji na obudowie i zmierz pochylenie inklinometrem względem dokumentacji.',
            'Skontroluj nakrętki zabezpieczające/podkładki antywibracyjne i powtórz spacer porównując z zapisem APoS.'
          ]
        },
        {
          symptom: 'Klienci z sąsiedniej alejki łączą się z AP za tylnym regałem zamiast z własnym AP w alejce',
          causes: [
            'Zbyt słaby stosunek przód-tył (F/B) taniego patcha lub stalowa ściana za końcówką odbijająca listek wsteczny.',
            'AP umieszczony zbyt blisko odbijającej bramy rolowanej lub stalowej antresoli.'
          ],
          resolution: [
            'Zweryfikuj parametr F/B anteny (zalecane ≥18–25 dB) i zachowaj dystans od odbijających ścian metalowych z tyłu.',
            'Montuj AP naprzemiennie na końcach (Alejka 1 — północ, Alejka 2 — południe), kierując listki wsteczne z dala od ruchliwych skrzyżowań.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie montują kierunkowe AP naprzemiennie na północnych i południowych końcach sąsiednich alejek?',
          a: 'B1-B2: Aby sąsiednie AP nie krzyczały tuż obok siebie. Szczegół Senior: Naprzemienny układ fizycznie maksymalizuje separację anten zwróconych do siebie, wykorzystuje tłumienie przód-tył (18–25 dB), dywersyfikuje trasy kablowe między IDF i zmniejsza szansę, że jedno uderzenie wózkiem wyłączy sąsiednie alejki.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy instalator omyłkowo obróci asymetryczną antenę patch 30° x 60° o 90 stopni?',
          a: 'B1-B2: Wiązka stanie się za szeroka na boki i za wąska wzdłuż alejki. Szczegół Senior: Zamiana płaszczyzn 30° poziom / 60° pion daje wiązkę 60° wszerz (silny wyciek na boki i CCI) oraz 30° w pionie (krótka gorąca plama pod AP i dziura w połowie alejki). Zawsze sprawdzaj znaczniki UP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego „efekt falowodu w alejce” jest jednocześnie zaletą i pułapką?',
          a: 'B1-B2: Metalowe regały dobrze prowadzą Wi-Fi jedną alejką, ale sygnały odbijają się też w nieprzewidywalny sposób. Szczegół Senior: Odbicia wydłużają zasięg wzdłuż alejki ponad model FSPL pozwalając użyć mniej AP — lecz wzmagają zniekształcenia wielodrogowe, niosą energię przez przerwy budując dalekie CCI i znikają po opróżnieniu rzędu lub na cross-docku.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaką dokładną wartość zysku anteny zewnętrznej należy wpisać w Cisco Catalyst 9800?',
          a: 'B1-B2: Zysk anteny minus straty sygnału w kablach i złączach. Szczegół Senior: Kontrole EIRP liczą `TX_power + net_antenna_gain`. Odejmij zweryfikowane tłumienie zworki koncentrycznej na docelowej częstotliwości (np. 5,5 GHz) i straty wtrąceniowe złącz od szczytowego dBi anteny — bez zbytniego odejmowania, aby nie złamać limitów FCC/ETSI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Karta celowania anten kierunkowych i zgodności EIRP',
        objectives: ['Fragment Pythona do obliczania downtilt', 'Szkic alejki 35 m (regały 10 m)'],
        steps: [
          'Oblicz optymalny downtilt dla montażu na 7 m i 11 m celując w operatora na 1,5 m w odległości 25 m w alejce.',
          'Wyznacz netto zysk regulacyjny dla patcha 11 dBi z 3 m LMR-400 (0,35 dB/m @ 5,5 GHz) i dwoma złączami (po 0,5 dB).',
          'Przygotuj fotograficzną listę odbioru montażu: strzałka UP, azymut kompasem, kąt inklinometrem, pętla drip loop i podkładka antywibracyjna.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. wifi-ind-survey-methodology-workflow
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-survey-methodology-workflow',
    {
      title: 'Методологія радіообстеження: Predictive проти Passive, Active, APoS та Post-Install Validation',
      designBrief:
        'Виконати стандартний п’ятиетапний цикл RF-обстеження, незалежний від інструмента (концепції рівня Ekahau без прив’язки до пропрієтарного UI), адаптований до промислових складів і складних кампусів.',
      overview:
        'Не всі «site survey» вимірюють одну й ту саму реальність. Вважати 30-хвилинну CAD-based **предиктивну модель** рівнозначною **фізичному AP-on-a-Stick (APoS)** або **післямонтажному обходу валідації** — найчастіша причина провалу складських проєктів. Кожен етап відповідає на окреме інженерне питання та має явні сліпі зони.',
      keyConcepts: [
        {
          term: 'Предиктивна модель (проєктна гіпотеза)',
          detail: 'Програмна симуляція на базі масштабованих планів, оцінок загасання стін/стелажів і 3D-діаграм антен. Швидко дає бюджет BOM і попередню кількість AP — **ніколи** не є самостійним доказом усередині сталевих стелажів, холодильників чи історичної цегляної кладки без фізичного калібрування.'
        },
        {
          term: 'Калібрування загасання та APoS (істина до монтажу)',
          detail: 'Закріпіть **ідентичну виробничій AP + точну модель антени** на штативі або щоглі ножичного підіймача на реальній висоті й куті нахилу, зафіксуйте Tx потужність/канал і виміряйте реальне поширення крізь живі стелажі/стіни. APoS замінює здогадки виміряними втратами.'
        },
        {
          term: 'Passive проти Active проти Post-Install Validation',
          detail: '**Passive** слухає всі сусідні beacon-кадри, шум і CCI по каналах (без асоціації). **Active** підключає адаптер клієнта для перевірки асоціації, DHCP, ping/пропускної здатності та роумінгу. **Post-install validation** перевіряє *готово збудовану* мережу під повним навантаженням RF/RRM.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: споживчі USB/ноутбучні NIC зазвичай мають на +2…+6 dB *кращу* чутливість та ефективність антен, ніж захищені ручні сканери. Завжди фіксуйте точну модель адаптера обстеження й застосовуйте явний **клієнтський offset** (або проходьте напряму з цільовим сканером/діагностичним додатком) перед вердиктом pass/fail.',
        'Правило калібрування: перш ніж довіряти предиктивній моделі, виміряйте реальне загасання кожного унікального типу стіни/стелажа/дверей каліброваною тестовою AP і адаптером (стоячи з обох боків на рівній відстані) та перезапишіть типові dB-значення у програмі.',
        'Передумова та ризик: ніколи не проводьте APoS із *всеспрямованою* AP, якщо проєкт передбачає *спрямований* патч, не залишайте тестові AP на auto-power/auto-channel і суворо дотримуйтеся правил роботи з підіймачами, страховкою від падіння та перекриття проходів складу.',
        'Детермінований відкат: версіонуйте кожен артефакт проєкту (`v1_pred`, `v2_apos_calib`, `v3_post_install_raw`) із незмінними сирими обходами, контрольними точками масштабу (перевіреними лазерним далекоміром на ділянці ≥20 м) та мітками часу — для об’єктивного перерахунку при зміні розстановки товару.'
      ],
      cliTitles: [
        'Шаблон фіксованої конфігурації тестової AP для APoS (Catalyst 9100 — Simulated)',
        'Незалежний від інструмента скрипт аудиту якості артефактів обстеження (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): QA-перевірка валідує інтервал калібрування масштабу, фіксовану потужність Tx, збіг антени, клієнтський offset і заповненість стелажів — блокуючи невідкалібровані або порожні обходи ще до закупівлі BOM.',
      comparisonTable: {
        title: 'П’ятиетапний цикл корпоративного та промислового радіообстеження',
        headers: ['Тип обстеження', 'Асоціюється?', 'Головне інженерне питання', 'Ключова сліпа зона / обмеження'],
        rows: [
          ['1. Predictive Model', 'Ні (симуляція)', 'Орієнтовна кількість AP, бюджет BOM, зонування', 'Оцінні dB стін/стелажів; не бачить EMI й перешкод монтажу'],
          ['2. Wall/Rack Calibration', 'Ні (пасивна точка)', 'Реальні втрати dB протипожежних стін, стелажів, дверей камер', 'Не показує CCI всього поверху чи маршрути роумінгу'],
          ['3. APoS (AP-on-a-Stick)', 'Опційно (passive + точковий active)', 'Справжня зона дії точної AP+антени на висоті', 'Трудомістко; не бачить сумарного CCI без перекриття кількох AP'],
          ['4. Active Survey', 'Так (підключений клієнт)', 'Затримка роумінгу, DHCP, швидкість, втрата пакетів', 'Знімок одного клієнта; не бачить неасоційованих rogue/CCI AP'],
          ['5. Post-Install Validation', 'Так (і passive, і active)', 'Чи відповідає збудована мережа контрактному SLA?', 'Знімок у часі; потрібно фіксувати % товару й навантаження зміни']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Предиктивна теплова карта була всюди зеленою, але після монтажу AP недобирають 10–14 dB у кожному приміщенні',
          causes: [
            'План поверху імпортували без перевіреного лазером масштабу (помилка масштабу на 20% різко спотворює FSPL).',
            'Стандартні гіпсокартон/скло призначили фольгованим панелям холодильних камер, енергозберігаючому склу або армованому бетону.'
          ],
          resolution: [
            'Перемасштабуйте план за довгим прольотом колон (≥20 м), виміряним лазерним далекоміром.',
            'Виміряйте реальне загасання кожного типу перешкоди на місці й оновіть власні профілі стін перед повторним розміщенням.'
          ]
        },
        {
          symptom: 'Підрядник здав лише пасивний обхід із суцільними -60 dBm усюди, але голосові/WMS додатки все одно збоять',
          causes: [
            'Пасивний обхід не перевіряв асоціацію клієнта, DHCP, RADIUS-автентифікацію, асиметрію uplink або живий роумінг.',
            'Жодного спектрального сканування для виявлення не-Wi-Fi EMI duty cycle під час активної зміни.'
          ],
          resolution: [
            'Вимагайте парний пакет **Passive + Active + Spectrum** із явно задокументованим калібруванням клієнтського offset.',
            'Перевірте ретрансміти пакетів і затримки автентифікації під час пікових виробничих змін.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому під час післямонтажної валідації потрібні І пасивне, І активне обстеження?',
          a: 'B1-B2: Пасивне перевіряє всі радіосигнали та завади, а активне — як реальний пристрій підключається й роумиться. Детальніше рівня Senior: Пасивні обходи показують primary/secondary RSSI усіх AP, перекриття каналів (CCI), noise floor і сторонні передавачі — те, що підключений клієнт не бачить повністю. Активні обходи доводять наскрізну асоціацію, 802.1X, DHCP, джиттер/швидкість і реальний роумінг.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке «клієнтський offset» у радіообстеженні й що станеться, якщо про нього забути?',
          a: 'B1-B2: Ноутбуки мають кращі радіомодулі Wi-Fi, ніж малі сканери, тому карту треба коригувати вниз. Детальніше рівня Senior: Потужні багатоантенні адаптери обстеження часто бачать сигнал на 2–6 dB сильніше за вбудовані промислові сканери. Ігнорування offset перетворює проблемну зону -69 dBm на «успішні» -64 dBm на ноутбуці — гарантуючи обриви на підлозі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому масштаб плану поверху слід перевіряти на ділянці ≥20 м, а не на дверному прорізі 0,9 м?',
          a: 'B1-B2: Маленька похибка вимірювання множиться в рази по величезному складу. Детальніше рівня Senior: Похибка ±5 см на дверях 0,9 м дає ~6% помилки масштабу, спотворюючи склад 120 м більш ніж на 7 метрів — що серйозно змінює розрахункову кількість AP, похилі дальності та перекриття комірок.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли пропуск APoS є виправданим, а коли — безвідповідальним?',
          a: 'B1-B2: Безпечно у простих типових офісах; небезпечно на металевих складах або в складних історичних будівлях. Детальніше рівня Senior: Предиктивний підхід прийнятний у стандартних гіпсокартонних офісах, де подібні поверхи вже відкалібровано. Відмова від APoS у високих сталевих стелажах, морозилках, зонах ATEX, бетонних бункерах або при монтажі спрямованих антен перекладає весь проєктний ризик на замовника.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Скласти п’ятиетапний чеклист приймання обстеження (незалежно від інструмента)',
        objectives: ['Приклад плану поверху PDF/CAD', 'Python QA-скрипт вище'],
        steps: [
          'Визначте точні артефакти від команди обстеження для кожного з 5 етапів (формати файлів, сирі логи, спектр CSV, фото монтажу).',
          'Обчисліть RF-вплив забутого offset -4 dB для ручного сканера відносно цілі планування -65 dBm.',
          'Опишіть процедуру лазерного масштабування та калібрування загасання 3 різних типів перешкод.'
        ]
      }
    },
    {
      title: 'Metodyka pomiarów Wi-Fi: Predictive vs Passive vs Active vs APoS vs Post-Install Validation',
      designBrief:
        'Przeprowadź standardowy, niezależny od narzędzia (koncepcje klasy Ekahau bez przywiązania do konkretnego UI) pięcioetapowy cykl pomiarowy RF dla magazynów przemysłowych i złożonych kampusów.',
      overview:
        'Nie każde „site survey” mierzy tę samą rzeczywistość. Traktowanie 30-minutowego **modelu predykcyjnego** z CAD na równi z **fizycznym AP-on-a-Stick (APoS)** lub **pomiarowym odbiorem powykonawczym** to najczęstsza przyczyna porażek projektów magazynowych. Każdy etap odpowiada na inne pytanie inżynierskie i ma własne ślepe plamki.',
      keyConcepts: [
        {
          term: 'Model predykcyjny (hipoteza projektowa)',
          detail: 'Symulacja programowa zbudowana ze skalowanych rzutów, szacowanych tłumień ścian/regałów i charakterystyk 3D anten. Szybka do budżetowania BOM i liczby AP — **nigdy** nie stanowi samodzielnego dowodu w stalowych regałach, chłodniach czy zabytkowych murach bez fizycznej kalibracji.'
        },
        {
          term: 'Kalibracja tłumienia i APoS (prawda przed montażem)',
          detail: 'Zamontuj **docelowy model AP + dokładnie tę samą antenę** na statywie lub maszcie podnośnika na planowanej wysokości i pochyleniu, zablokuj moc Tx/kanał i zmierz realną propagację przez regały/ściany. APoS zastępuje domysły zmierzonymi stratami.'
        },
        {
          term: 'Passive vs Active vs Post-Install Validation',
          detail: '**Passive** nasłuchuje wszystkich sąsiednich beaconów, szumu i CCI po kanałach (bez asocjacji). **Active** łączy adapter klienta w celu testu asocjacji, DHCP, ping/przepustowości i roamingu. **Post-install validation** audytuje *gotową* sieć pod pełnym obciążeniem RF/RRM.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: konsumenckie karty USB/laptopowe mają zwykle o +2 do +6 dB *lepszą* czułość i skuteczność anten niż wzmocnione skanery ręczne. Zawsze zapisuj dokładny model adaptera pomiarowego i stosuj jawny **offset klienta** (lub chodź bezpośrednio z docelowym skanerem) przed orzeczeniem pass/fail.',
        'Zasada kalibracji: zanim zaufasz predykcji, zmierz rzeczywiste tłumienie każdego unikalnego typu ściany/regału/drzwi skalibrowanym AP i adapterem (po obu stronach w równej odległości) i nadpisz domyślne wartości dB w oprogramowaniu.',
        'Warunek wstępny i ryzyko: nigdy nie wykonuj APoS z użyciem AP *dookólnego*, gdy projekt zakłada *kierunkowego* patcha; nie zostawiaj AP testowego na auto-power/auto-channel i przestrzegaj zasad BHP dla podnośników, asekuracji i wygradzania alejek.',
        'Deterministyczne wycofanie: wersjonuj każdy plik projektu (`v1_pred`, `v2_apos_calib`, `v3_post_install_raw`) z niezmiennymi surowymi spacerami, punktami kontroli skali (miernikiem laserowym na odcinku ≥20 m) oraz znacznikami czasu — umożliwiając obiektywną rekalkulację po zmianie układu magazynu.'
      ],
      cliTitles: [
        'Szablon stałej konfiguracji AP testowego do APoS (Catalyst 9100 — Simulated)',
        'Niezależny od narzędzia skrypt kontroli jakości artefaktów pomiarowych (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): kontrola QA weryfikuje odcinek kalibracji skali, zablokowaną moc Tx, zgodność anteny, offset klienta i stan zapełnienia regałów — wychwytując niekalibrowane lub puste spacery przed zakupem BOM.',
      comparisonTable: {
        title: 'Pięcioetapowy cykl korporacyjnych i przemysłowych pomiarów RF',
        headers: ['Typ pomiaru', 'Łączy się?', 'Główne pytanie inżynierskie', 'Kluczowa ślepa plamka / ograniczenie'],
        rows: [
          ['1. Predictive Model', 'Nie (symulacja)', 'Szacowana liczba AP, budżet BOM, podział stref', 'Założone dB ścian/regałów; brak EMI i przeszkód montażowych'],
          ['2. Wall/Rack Calibration', 'Nie (punkt pasywny)', 'Realne straty dB ścian ppoż., regałów, drzwi chłodni', 'Nie pokazuje CCI całego piętra ani tras roamingu'],
          ['3. APoS (AP-on-a-Stick)', 'Opcjonalnie (passive + punktowo active)', 'Prawdziwy ślad dokładnego AP+anteny na wysokości', 'Czasochłonne; nie pokazuje zbiorczego CCI bez nakładania AP'],
          ['4. Active Survey', 'Tak (podłączony klient)', 'Opóźnienie roamingu, DHCP, przepustowość, straty pakietów', 'Migawka jednego klienta; nie widzi obcych AP / CCI'],
          ['5. Post-Install Validation', 'Tak (passive i active)', 'Czy zbudowana sieć spełnia kontraktowy SLA?', 'Migawka w czasie; trzeba odnotować % towaru i obciążenie zmiany']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Mapa predykcyjna była wszędzie zielona, a po montażu AP brakuje 10–14 dB w każdym pomieszczeniu',
          causes: [
            'Rzut zaimportowano bez laserowo sprawdzonej skali (błąd 20% drastycznie zniekształca obliczenia FSPL).',
            'Domyślne ściany z karton-gipsu zastosowano dla foliowanych paneli chłodni, szyb niskoemisyjnych lub żelbetu.'
          ],
          resolution: [
            'Przeskaluj rzut po długim rozstawie słupów (≥20 m) zmierzonym dalmierzem laserowym.',
            'Zmierz realne tłumienie każdej przegrody na obiekcie i zaktualizuj profile ścian przed ponownym rozstawieniem.'
          ]
        },
        {
          symptom: 'Wykonawca dostarczył tylko pomiar pasywny z równym -60 dBm wszędzie, lecz aplikacje głosowe/WMS wciąż zawodzą',
          causes: [
            'Pomiar pasywny nie sprawdził asocjacji klienta, DHCP, uwierzytelniania RADIUS, asymetrii uplinku ani roamingu.',
            'Brak skanu widma wykluczającego duty cycle zakłóceń EMI spoza Wi-Fi podczas aktywnej zmiany.'
          ],
          resolution: [
            'Zażądaj pakietu **Passive + Active + Spectrum** z jawną kalibracją offsetu klienta.',
            'Przeanalizuj retransmisje pakietów i czasy autoryzacji w szczycie zmiany produkcyjnej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w walidacji powykonawczej potrzebujesz ZARÓWNO pomiaru pasywnego, jak i aktywnego?',
          a: 'B1-B2: Pasywny sprawdza wszystkie sygnały i zakłócenia, a aktywny jak realne urządzenie się łączy i przełącza. Szczegół Senior: Spacer pasywny ujawnia primary/secondary RSSI wszystkich AP, nakładanie kanałów (CCI), noise floor i obce nadajniki — czego skojarzony klient nie przeskanuje w pełni. Aktywny potwierdza asocjację, 802.1X, DHCP, jitter/przepustowość oraz realny roaming.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest „offset klienta” w pomiarach Wi-Fi i co się stanie, gdy o nim zapomnisz?',
          a: 'B1-B2: Laptopy mają lepsze radia Wi-Fi niż małe skanery, więc mapę trzeba skorygować w dół. Szczegół Senior: Wielopasmowe adaptery pomiarowe często widzą sygnał o 2–6 dB mocniej niż wbudowane radia skanerów. Pominięcie offsetu sprawia, że marginalna strefa -69 dBm dla skanera wygląda jak zaliczone -64 dBm na laptopie — gwarantując spadki na hali.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego skalę rzutu trzeba weryfikować na odcinku ≥20 m zamiast na ościeżnicy drzwi 0,9 m?',
          a: 'B1-B2: Mały błąd pomiaru potęguje się ogromnie na dużej hali. Szczegół Senior: Pomyłka ±5 cm na drzwiach 0,9 m daje ~6% błędu skali, przekłamując magazyn 120 m o ponad 7 metrów — co silnie zniekształca liczbę AP, odległości skośne i nakładanie komórek.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy pominięcie APoS jest uzasadnione, a kiedy nieodpowiedzialne?',
          a: 'B1-B2: Bezpieczne w prostych powtarzalnych biurach; groźne w metalowych magazynach czy trudnych zabytkowych obiektach. Szczegół Senior: Sama predykcja broni się w typowych biurach z karton-gipsu, gdy podobne piętra już skalibrowano. Pominięcie APoS w wysokich stalowych regałach, mroźniach, strefach ATEX, bunkrach czy przy antenach kierunkowych przerzuca całe ryzyko na klienta.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Pięcioetapowa lista odbiorowa pomiarów (niezależna od narzędzia)',
        objectives: ['Przykładowy rzut PDF/CAD', 'Powyższy skrypt QA w Pythonie'],
        steps: [
          'Zdefiniuj dokładne artefakty wymagane od zespołu pomiarowego na każdym z 5 etapów (formaty, surowe logi, CSV widma, zdjęcia montażu).',
          'Policz wpływ RF pominięcia offsetu -4 dB dla skanera względem celu projektowego -65 dBm.',
          'Opisz procedurę laserowego skalowania rzutu i kalibracji tłumienia 3 różnych rodzajów przegród.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. wifi-ind-capacity-poe-cabling-accept
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-capacity-poe-cabling-accept',
    {
      title: 'Промислова ємність, обмеження PoE/802.3bt і кабелів, Cat6A/mGig та контрактні критерії SLA',
      designBrief:
        'Спроєктувати фізичну інфраструктуру живлення й кабелювання (Cat6A, mGig, опір петлі DC IEEE 802.3at/bt, дератинг пучків, оптичні лінки IDF) і сформулювати однозначні, вимірювані контрактні критерії приймання SLA для промислового Wi-Fi.',
      overview:
        'Навіть найкращий RF-дизайн зазнає краху на виробництві, якщо **AP відключаються через просідання PoE**, **траси Cat6 перевищують 100 м** у величезних підстельових лотках, або **контракт каже «100% покриття Wi-Fi»** без визначення висоти, offset адаптера, вторинного покриття, ширини каналу й заповненості стелажів. Дисципліна фізичного рівня L1 та юридично перевірювані формулювання SLA захищають і аптайм, і бюджет.',
      keyConcepts: [
        {
          term: 'Живлення IEEE 802.3at проти 802.3bt та опір петлі DC',
          detail: 'Трьохдіапазонні AP Wi-Fi 6E/7 часто потребують **802.3bt Class 6 (60 W PSE / ~51 W PD)**, щоб не вимикати радіо 6 GHz, просторові потоки або USB/IoT-порти. Високі температури під дахом (40–60°C) і щільні пучки PoE підвищують опір міді DC, посилюючи втрати й нагрів — вимагаючи **23 AWG Cat6A** (або коротших трас / менших пучків) і дератингу.'
        },
        {
          term: 'Ліміт каналу 100 м і досяжність промислових IDF',
          detail: 'Стандартна максимальна довжина мідного каналу IEEE 802.3 становить **100 м** (90 м постійного лінку + 10 м патч-кордів), із **меншою ефективною дальністю**, коли температура під фермами перевищує 20°C (типово дератинг 10–15% при 50–60°C за таблицями TIA/ISO). Великі склади потребують кліматизованих настінних оптичних IDF або промислових комутаторів ближче до проходів.'
        },
        {
          term: 'Вимірювані контрактні метрики SLA',
          detail: 'Ніколи не підписуйте розмиті формулювання («гарний сигнал усюди»). Вказуйте **primary/secondary RSSI на висоті X**, **модель/offset адаптера**, **припущення SNR**, **макс. число CCI-сусідів**, **макс. втрату пакетів/паузу роумінгу**, **% заповнення стелажів** та **строки виправлення / утримання платежу**.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: типові критерії приймання фіксують відсоток покриття (наприклад, **≥95–98% визначеної робочої зони/проходів**), а не буквально «100% під кожною сталевою колоною», разом із **вторинним покриттям** (живучість при відмові N+1 AP) та явно виключеними зонами (зачинені шахти ліфтів, електрощитові).',
        'Бюджет PoE та резервування: ніколи не розраховуйте PSU комутаторів із припущення 15 W на AP. Закладайте найгірший випадок **повного споживання 802.3bt PD + 20% теплового запасу** і перевіряйте резервування подвійних БЖ (`N+1` або `1+1`), щоб відмова одного PSU не погасила половину складської зони.',
        'Передумова та ризик: ніколи не пускайте високий струм 802.3bt (до 90 W) по несертифікованому кабелю **CCA (Copper-Clad Aluminum)** або в щільно стягнутих лотках на 100 кабелів під гарячим дахом 55°C — це порушення пожежної безпеки, дуговий пробій роз’ємів при гарячому вийманні та тихий збій радіо/швидкості 100 Mbps.',
        'Детермінований відкат: вимагайте сертифіковані PDF-звіти тестування постійної мідної лінії рівня Fluke (NEXT, Return Loss, Length, DC Resistance Unbalance) і аудит `show power inline` до підвішування AP; проблемні лінії чисто ізолюйте на маркованих патч-портах і перемикайте на резервні траси замість проміжних скруток.'
      ],
      cliTitles: [
        'Перевірка PoE / 802.3bt і mGig на комутаторі (Catalyst 9300 IOS-XE 17.12+ — Simulated)',
        'Шаблон контрактного пункту приймання SLA складського Wi-Fi (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show power inline detail` підтверджує узгоджену потужність IEEE 802.3bt Class 6/8 і лінки mGig на портах складських AP, запобігаючи тихому урізанню радіо/потоків на Wi-Fi 6E/7.',
      comparisonTable: {
        title: 'Стандарти PoE та операційний вплив на промислові AP',
        headers: ['Стандарт / клас PoE', 'Макс. потужність PSE / PD', 'Типовий вплив на промислові AP', 'Рекомендації щодо кабелю / тепла'],
        rows: [
          ['802.3af (Class 3)', '15,4 W / 12,95 W', 'Недостатньо для сучасних AP (не стартують або ріжуть радіо)', 'Лише старі телефони/датчики'],
          ['802.3at (Class 4)', '30 W / 25,5 W', 'Може змусити трьохдіапазонні Wi-Fi 6E/7 піти у 2x2 або вимкнути 6 GHz / USB', 'Мін. Cat6; перевірити дератинг тепла'],
          ['802.3bt Type 3 (Class 6)', '60 W / 51 W', 'Повна робота dual/tri-radio Wi-Fi 6E/7 на більшості AP', 'Настійно рекомендовано 23 AWG Cat6A'],
          ['802.3bt Type 4 (Class 8)', '90 W / 71,3 W', 'Важкі промислові / підігрівні корпуси або потужні мультирадіо AP', 'Cat6A + суворий дератинг пучка та темп.']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно змонтовані Wi-Fi 6E/7 AP вмикаються й обслуговують клієнтів, але показують відсутній 6 GHz або попередження «Low Power Mode»',
          causes: [
            'Порт комутатора видає лише 802.3af/at (15–30 W) через застаріле залізо, вичерпаний бюджет PSU або вимкнене узгодження LLDP 4-pair.',
            'Надмірний опір петлі DC на довгій/гарячій трасі Cat5e викликає падіння напруги PSE під піковим навантаженням.'
          ],
          resolution: [
            'Перевірте `show power inline` і впевніться, що на порту ввімкнено узгодження живлення LLDP-MED.',
            'Перевірте довжину/температурний клас кабелю, переведіть AP на порти 802.3bt UPOE/UPOE+ і перевірте резервування PSU шасі.'
          ]
        },
        {
          symptom: 'Віддалена AP біля доку періодично перепідключає лінк щодня влітку в спеку',
          causes: [
            'Траса перевищує 100 м (наприклад, 118 м) і проходить через некондиційовані ферми 55–60°C, втрачаючи тепловий запас загасання.',
            'Слабка заделка або кабель CCA термічно розширюється.'
          ],
          resolution: [
            'Протестуйте постійну лінію сертифікованим аналізатором міді та локалізуйте точну відстань несправності.',
            'Встановіть захищений оптичний промисловий комутатор (DIN-rail) ближче до доку, щоб фінальний мідний спуск був ≤60–75 м.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому висока температура під стелею зменшує максимально допустиму довжину кабелю Cat6A PoE?',
          a: 'B1-B2: Гаряча мідь гірше проводить струм, швидше послаблюючи дані й живлення. Детальніше рівня Senior: Загасання (insertion loss) зростає з температурою — приблизно ~0,4% на °C для витої пари. При 55–60°C під сталевим дахом (плюс самонагрів пучка 802.3bt) дератинг TIA/ISO скорочує безпечний постійний лінк із 90 м приблизно до 75–80 м.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в контракті НІКОЛИ не можна писати «100% покриття Wi-Fi -65 dBm скрізь»?',
          a: 'B1-B2: Це розпливчасто й неможливо чесно перевірити. Детальніше рівня Senior: Без висоти вимірювання, точної моделі NIC/offset, відсоткового порогу primary/secondary (наприклад, 97% активних проходів), виключених конструктивних зон, ширини каналу, шуму та стану заповненості стелажів підрядник пройде тест ноутбуком у порожньому залі — або спір назавжди заблокує приймання.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо AP із потребою 802.3bt (51 W PD) підключити в старий порт 802.3at (25,5 W PD)?',
          a: 'B1-B2: Вона запуститься в урізаному режимі з меншою кількістю радіо чи нижчою швидкістю. Детальніше рівня Senior: Більшість корпоративних AP коректно стартують у режимі зниженого живлення — вимикаючи USB/IoT, зменшуючи потоки (з 4x4 до 2x2), знижуючи швидкість Ethernet або повністю вимикаючи 6 GHz. Завжди перевіряйте телеметрію `power-mode` на WLC після перемикання.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому 23 AWG Cat6A кращий за тонший Cat5e для складських AP із 802.3bt 60–90 W?',
          a: 'B1-B2: Товстіша мідь менше втрачає енергії в тепло й краще тримає мультигігабітні швидкості. Детальніше рівня Senior: Більший переріз провідника знижує опір петлі DC, зменшує втрати I²R і нагрів у щільних пучках, покращує баланс опору DC і гарантує стабільний сигнал 2,5G/5G mGig на повну паспортну довжину.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит PoE-бюджету 48-портового комутатора та складання пунктів SLA',
        objectives: ['Матриця PSU комутатора (715 W / 1100 W подвійні PSU)', 'Приклад BOM зони складу на 24 AP'],
        steps: [
          'Розрахуйте сумарне PoE для 24 AP на 802.3bt Class 6 (51 W PD / 60 W PSE) проти Class 4 (30 W PSE) із 20% запасом і відмовою PSU N+1.',
          'Позначте всі траси AP понад 85 м у гарячих фермах як кандидати на проміжні оптичні IDF.',
          'Складіть 6 вимірюваних пунктів SLA без жодних суб’єктивних прикметників («сильний», «швидкий», «безшовний»).'
        ]
      }
    },
    {
      title: 'Pojemność przemysłowa, limity PoE/802.3bt i okablowania, Cat6A/mGig oraz kontraktowe kryteria SLA',
      designBrief:
        'Zaprojektuj fizyczną infrastrukturę zasilania i okablowania (Cat6A, mGig, rezystancja pętli DC IEEE 802.3at/bt, derating wiązek, łącza światłowodowe IDF) oraz napisz jednoznaczne, mierzalne kryteria odbioru SLA dla przemysłowego Wi-Fi.',
      overview:
        'Nawet najlepszy projekt RF zawiedzie na hali, jeśli **AP resetują się z powodu spadków PoE**, **trasy Cat6 przekraczają 100 m** pod wysokim stropem albo **umowa mówi o „100% pokrycia Wi-Fi”** bez określenia wysokości, offsetu adaptera, pokrycia zapasowego, szerokości kanału czy stanu zapełnienia regałów. Dyscyplina warstwy L1 oraz weryfikowalne prawnie zapisy SLA chronią zarówno uptime, jak i budżet.',
      keyConcepts: [
        {
          term: 'Zasilanie IEEE 802.3at vs 802.3bt i rezystancja pętli DC',
          detail: 'Trójzakresowe AP Wi-Fi 6E/7 często wymagają **802.3bt Class 6 (60 W PSE / ~51 W PD)**, aby nie wyłączać radia 6 GHz, strumieni przestrzennych lub portów USB/IoT. Wysokie temperatury pod dachem (40–60°C) i ciasne wiązki PoE podnoszą rezystancję miedzi DC, zwiększając straty i grzanie — wymagając **23 AWG Cat6A** (lub krótszych tras / mniejszych wiązek) i deratingu.'
        },
        {
          term: 'Limit kanału 100 m i zasięg przemysłowych IDF',
          detail: 'Standardowa maksymalna długość kanału miedzianego IEEE 802.3 to **100 m** (90 m permanent link + 10 m patchcordy), z **krótszym efektywnym zasięgiem**, gdy temperatura w kratownicach przekracza 20°C (typowo derating 10–15% przy 50–60°C wg tabel TIA/ISO). Duże magazyny wymagają klimatyzowanych naściennych IDF światłowodowych lub przełączników przemysłowych bliżej alejek.'
        },
        {
          term: 'Mierzalne kontraktowe metryki SLA',
          detail: 'Nigdy nie podpisuj ogólników („dobry zasięg wszędzie”). Określ **primary/secondary RSSI na wysokości X**, **model/offset adaptera**, **założenie SNR**, **maks. liczbę nakładających się CCI**, **maks. stratę pakietów/przerwę roamingu**, **% zapełnienia regałów** oraz **terminy napraw i zatrzymanie płatności**.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: typowe kryteria odbioru definiują percentyle pokrycia (np. **≥95–98% wskazanej strefy roboczej/alejek**), a nie dosłownie „100% pod każdym stalowym słupem”, wraz z **pokryciem zapasowym** (odporność na awarię N+1 AP) i jawnie wykluczonymi strefami (szyby wind, rozdzielnie elektryczne).',
        'Budżet PoE i redundancja: nigdy nie dobieraj zasilaczy przełączników zakładając 15 W na AP. Policz najgorszy przypadek **pełnego poboru 802.3bt PD + 20% zapasu termicznego** i potwierdź redundancję podwójnych PSU (`N+1` lub `1+1`), aby awaria jednego zasilacza nie zgasiła połowy strefy magazynowej.',
        'Warunek wstępny i ryzyko: nigdy nie przesyłaj wysokiego prądu 802.3bt (do 90 W) przez niecertyfikowane okablowanie **CCA (Copper-Clad Aluminum)** ani ciasno spięte wiązki po 100 kabli pod dachem 55°C — grozi to naruszeniem przepisów ppoż., łukiem na wtykach przy rozłączaniu i cichymi spadkami do 100 Mbps/trybu low-power.',
        'Deterministyczne wycofanie: wymagaj certyfikowanych raportów PDF pomiaru łącza stałego klasy Fluke (NEXT, Return Loss, Length, DC Resistance Unbalance) oraz audytu `show power inline` przed powieszeniem AP; wadliwe tory izoluj na oznaczonych portach i przepinaj na zapasowe trasy zamiast stosować prowizoryczne łączniki.'
      ],
      cliTitles: [
        'Weryfikacja PoE / 802.3bt i mGig na przełączniku (Catalyst 9300 IOS-XE 17.12+ — Simulated)',
        'Szablon klauzuli odbiorowej SLA dla magazynowego Wi-Fi (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show power inline detail` potwierdza wynegocjowaną klasę IEEE 802.3bt Class 6/8 oraz prędkości mGig na portach AP, zapobiegając cichym redukcjom radia/strumieni na Wi-Fi 6E/7.',
      comparisonTable: {
        title: 'Standardy PoE a wpływ operacyjny na przemysłowe AP',
        headers: ['Standard / klasa PoE', 'Maks. moc PSE / PD', 'Typowy wpływ na przemysłowe AP', 'Zalecenia kablowe / termiczne'],
        rows: [
          ['802.3af (Class 3)', '15,4 W / 12,95 W', 'Niewystarczające dla nowoczesnych AP (błąd startu lub brak radia)', 'Wyłącznie stare telefony/czujniki'],
          ['802.3at (Class 4)', '30 W / 25,5 W', 'Może zredukować trójzakresowe Wi-Fi 6E/7 do 2x2 lub wyłączyć 6 GHz / USB', 'Min. Cat6; sprawdź derating ciepła'],
          ['802.3bt Type 3 (Class 6)', '60 W / 51 W', 'Pełna praca dual/tri-radio Wi-Fi 6E/7 dla większości AP', 'Silnie zalecany 23 AWG Cat6A'],
          ['802.3bt Type 4 (Class 8)', '90 W / 71,3 W', 'Ciężkie obudowy przemysłowe/grzane lub bardzo wydajne AP', 'Cat6A + ścisły derating wiązki i temp.']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowe AP Wi-Fi 6E/7 uruchamiają się i obsługują klientów, ale brakuje radia 6 GHz lub zgłaszają „Low Power Mode”',
          causes: [
            'Port przełącznika podaje tylko 802.3af/at (15–30 W) przez stary sprzęt, wyczerpany budżet PSU lub brak negocjacji LLDP 4-pair.',
            'Nadmierna rezystancja pętli DC na długim/gorącym Cat5e powoduje spadek napięcia PSE pod obciążeniem.'
          ],
          resolution: [
            'Sprawdź `show power inline` i potwierdź włączenie negocjacji zasilania LLDP-MED na porcie.',
            'Zweryfikuj długość/klasę temperaturową kabla, przepnij AP na port 802.3bt UPOE/UPOE+ i sprawdź redundancję PSU.'
          ]
        },
        {
          symptom: 'Odległy AP przy doku cyklicznie traci link każdego letniego popołudnia w upał',
          causes: [
            'Trasa przekracza 100 m (np. 118 m) przez nieklimatyzowaną kratownicę 55–60°C, tracąc zapas tłumienia termicznego.',
            'Słabe zarobienie lub kabel CCA rozszerza się cieplnie.'
          ],
          resolution: [
            'Przetestuj tor certyfikowanym miernikiem miedzi i wskaż dokładną odległość usterki.',
            'Zamontuj wzmocniony przełącznik przemysłowy zasilany światłowodem (DIN-rail) bliżej doku, skracając miedź do ≤60–75 m.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wysoka temperatura pod sufitem skraca maksymalną dopuszczalną długość kabla Cat6A PoE?',
          a: 'B1-B2: Gorąca miedź stawia większy opór prądowi, szybciej tłumiąc dane i moc. Szczegół Senior: Tłumienie wtrąceniowe rośnie wraz z temperaturą — typowo ~0,4% na °C dla skrętki miedzianej. Przy 55–60°C pod stalowym dachem (plus samonagrzewanie wiązki 802.3bt) derating TIA/ISO skraca bezpieczny permanent link z 90 m w okolice 75–80 m.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego umowa NIGDY nie powinna zawierać zapisu „100% pokrycia Wi-Fi -65 dBm wszędzie”?',
          a: 'B1-B2: Jest to ogólnikowe i niemożliwe do uczciwej weryfikacji. Szczegół Senior: Bez zdefiniowania wysokości, dokładnego NIC/offsetu, percentyla primary/secondary (np. 97% aktywnych alejek), wyłączeń konstrukcyjnych, szerokości kanału, szumu i zapełnienia regałów wykonawca zaliczy test laptopem w pustej hali — albo spory zablokują odbiór.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy AP wymagający 802.3bt (51 W PD) trafi do starszego portu 802.3at (25,5 W PD)?',
          a: 'B1-B2: Uruchomi się w okrojonym trybie z mniejszą liczbą radii lub niższą prędkością. Szczegół Senior: Większość AP bezpiecznie startuje w trybie obniżonej mocy — wyłączając USB/IoT, tnąc strumienie (z 4x4 do 2x2), zaniżając link Ethernet lub wyłączając 6 GHz. Zawsze kontroluj telemetrię `power-mode` na WLC po przełączeniu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego 23 AWG Cat6A jest lepszy od cieńszego Cat5e dla magazynowych AP na 802.3bt 60–90 W?',
          a: 'B1-B2: Grubsza miedź marnuje mniej mocy w ciepło i lepiej znosi prędkości wielogigabitowe. Szczegół Senior: Większy przekrój obniża rezystancję pętli DC, redukuje straty I²R i nagrzewanie w ciasnych wiązkach, poprawia asymetrię rezystancji DC i zapewnia czyste sygnalizowanie 2,5G/5G mGig na pełnej długości.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt budżetu PoE przełącznika 48-portowego i klauzule SLA',
        objectives: ['Macierz zasilaczy przełącznika (715 W / 1100 W dual PSU)', 'Przykładowy BOM strefy 24 AP'],
        steps: [
          'Oblicz całkowity pobór PoE dla 24 AP na 802.3bt Class 6 (51 W PD / 60 W PSE) vs Class 4 (30 W PSE) z 20% zapasem i redundancją PSU N+1.',
          'Zaznacz trasy AP powyżej 85 m w gorących kratownicach jako kandydatów do pośrednich IDF światłowodowych.',
          'Napisz 6 mierzalnych punktów SLA bez subiektywnych przymiotników („silny”, „szybki”, „bezszwowy”).'
        ]
      }
    }
  );

  // =========================================================================
  // 7. wifi-ind-challenge-contractor-design
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-challenge-contractor-design',
    {
      title: 'Аудит і критика хибних проєктів Wi-Fi від підрядників: червоні прапорці, докази та відхилення',
      designBrief:
        'Проводити технічний peer review пропозицій сторонніх системних інтеграторів — виявляти класичні дефекти економії (omni AP на 14 м, типові dB стін, відсутній APoS, нуль вторинного покриття, фіктивний масштаб) і видавати обґрунтовані меморандуми відхилення.',
      overview:
        'Інтегратори під тиском тендера регулярно присилають **предиктивні PDF із мінімумом AP**, зібрані за дві години: внутрішні omni на фермах 14 м, типові стіни 3 dB замість сталевих стелажів, канали 40/80 MHz для гарної цифри швидкості, нуль вторинного резервування та яскраві зелені скріншоти без легенди. Головний архітектор Wi-Fi захищає бізнес, перевіряючи **припущення та сирі дані**, а не глянцеві слайди.',
      keyConcepts: [
        {
          term: 'Класичні червоні прапорці складського дизайну',
          detail: 'Ознаки для негайної зупинки: стельові внутрішні omni >10 м над стелажами; відсутній доказ масштабу плану; типові гіпсокартонні стіни замість металевих стелажів/дверей морозилки; немає карти вторинного покриття (відмова однієї AP гасить зону); канали 80 MHz у зонах сканерів.'
        },
        {
          term: 'Сирий файл проєкту проти заблокованого PDF',
          detail: 'Статична PDF-карта приховує «чит-коди» RF — наприклад, потужність AP викручена на нелегальні 27–30 dBm, поріг шкали опущено з -65 dBm до -75 dBm, щоб зафарбувати підлогу зеленим, або пропущено offset клієнта. Завжди вимагайте **нативний редагований файл проєкту** та сирі логи обходу.'
        },
        {
          term: 'Конструктивний меморандум технічного відхилення',
          detail: 'Відхиляйте проєкти суворо через **кількісну фізику й формулювання ризиків** (вплив заповненості SKU, радіус відмови однієї AP, закон EIRP, дефіцит PoE комутаторів) — без особистих конфліктів. Додавайте точний список виправлень для проходження гейту.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: ніколи не відхиляйте проєкт просто фразою «дайте більше AP» без доказів — забагато погано розміщених omni *погіршують* CCI. Оспорюйте **вибір діаграми антен, геометрію монтажу, припущення загасання й живучість при відмові одного вузла**, підкріплюючи це розрахунками або APoS.',
        'Дисципліна перевірки легенди: спершу дивіться на **масштабну лінійку, діапазон (2,4 / 5 / 6 GHz), поріг кольорової шкали, метрику (primary / secondary / SNR) та потужність Tx**. Продавці часто показують предикт 2,4 GHz (поширюється далі), щоб приховати провали у 5/6 GHz.',
        'Передумова та ризик: підписання хибного проєкту заморожує гроші PO у неправильні SKU AP (внутрішні замість зовнішніх антен), хибні металоконструкції та слабкі PoE-комутатори — перетворюючи економію $5k на APoS у демонтаж із підіймачами на $250k+.',
        'Детермінований відкат: впровадьте формальний **Stage-Gate заморожування підписання** між Design Review і закупівлею; забороніть замовлення AP/комутаторів, поки відкриті критичні/високі RF-зауваження не закриті письмовими доказами або підписаним Executive Risk Acceptance.'
      ],
      cliTitles: [
        'Автоматичний Python-оцінювач аудиту проєкту підрядника (Simulated)',
        'Витяг із формального меморандуму відхилення проєкту (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): скрипт аудиту виявляє 6 конкретних технічних дефектів (відсутній нативний файл, omni над стелажами, немає APoS, немає вторинної карти, ширина 80 MHz, асиметрична Tx 23 dBm), обґрунтовуючи незаперечне призупинення.',
      comparisonTable: {
        title: 'Скорочення підрядника проти контрольної перевірки Principal-інженера',
        headers: ['Хибне твердження / скорочення вендора', 'Прихована ціна / ризик відмови', 'Контрольне запитання аудиту'],
        rows: [
          ['«Наш предиктивний ШІ гарантує точність»', 'Модель гіпсокартону 3 dB падає на сталевих палетах', 'Де таблиця відкаліброваного загасання на майданчику?'],
          ['«Одна omni AP покриває 2 000 m² із висоти 14 м»', 'CCI у пленумі + мертві кути під повними стелажами', 'Покажіть 5 GHz SNR на висоті підлоги та перекриття при 80% товару!'],
          ['«Покриття показано зеленим (без легенди)»', 'Поріг опущено до -75 dBm або показано 2,4 GHz', 'Переекспортуйте окремі легенди 5 GHz / 6 GHz із числовими шкалами dBm'],
          ['«Ми підкрутимо Tx після запуску»', 'Асиметричний uplink ламає ручні сканери', 'Покажіть бюджет лінії вже зараз для Tx клієнта 12 dBm']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вендор заперечує, що «APoS коштує додатково і не входить у базову пропозицію», а закупівлі тиснуть на негайний підпис',
          causes: [
            'Недоопрацьоване RFP не містило обов’язкових артефактів APoS, дозволивши найдешевшому учаснику викинути інженерну перевірку.'
          ],
          resolution: [
            'Покажіть керівництву асиметрію вартості ($8k–$15k точкового APoS на 3 найгірших рядах проти $150k–$300k переробки та простоїв).',
            'Запропонуйте поділ ризиків: профінансувати малий фіксований етап APoS або прописати 25% утримання оплати до проходження тесту на заповненому складі.'
          ]
        },
        {
          symptom: 'Надіслана теплова карта легко проходить primary-покриття, але сервісний ребут однієї AP вимикає всю зону пакування',
          causes: [
            'Відсутня перевірка вторинного покриття; проєкт мінімізував кількість AP замість безперервності N+1.'
          ],
          resolution: [
            'Вимагайте симуляцію «AP-off» / карту вторинного сигналу, що доводить безперервне покриття критичних зон комплектації та AGV.',
            'Додайте точкові AP або посильте перекриття спрямованих антен там, де втрата однієї точки неприпустима.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У вас є 60 секунд, щоб перевірити PDF-проєкт складського Wi-Fi від підрядника перед нарадою з керівництвом. Що ви перевірите спершу (4 пункти)?',
          a: 'B1-B2: Перевірте легенду, висоту монтажу, тип антени й наявність реальних виїзних тестів. Детальніше рівня Senior: (1) Легенда карти — діапазон, поріг dBm, primary vs secondary, потужність Tx; (2) SKU AP — внутрішні omni >10 м над стелажами є миттєвим червоним прапорцем; (3) Загасання стелажів і заповненість; (4) Докази APoS і спектрального обстеження, а не голої симуляції.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому треба вимагати нативний редагований файл проєкту замість одних PDF-скріншотів?',
          a: 'B1-B2: PDF може приховати хитрощі та змінені налаштування. Детальніше рівня Senior: PDF заморожує один вигляд і ховає штучно завищену потужність Tx, дірки у стінах, невірні `.ant` файли антен, відсутній offset клієнта чи підкручені кольорові шкали dBm. Нативний файл дозволяє незалежно перевірити параметри, прогнати AP-off тести й перевикористовувати базу.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає трюк «приманки 2,4 GHz» у пропозиціях підрядників?',
          a: 'B1-B2: Показують карту 2,4 GHz, бо вона виглядає набагато більшою і зеленішою за 5 GHz. Детальніше рівня Senior: 2,4 GHz має на ~6–7 dB менші втрати FSPL, ніж 5 GHz, і краще пробиває перешкоди — приховуючи мертві зони в робочому діапазоні (5/6 GHz). Завжди перевіряйте карти окремо для кожного діапазону.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ввічливо відхилити слабкий проєкт, не почавши політичну війну з інтегратором?',
          a: 'B1-B2: Тримайтеся фактів, фізики та письмових ризиків — не звинувачуйте людей. Детальніше рівня Senior: Оформте таблицю технічних зауважень, прив’язуючи кожен дефект до вимірюваного ризику (ліміт EIRP, асиметрія Tx сканера, аварія при падінні однієї AP, неперевірене заповнення) плюс точні критерії допуску до PO. Якщо керівництво хоче прийняти ризик — нехай підпише письмово.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Red-Team аудит завідомо хибної пропозиції складу',
        objectives: ['Python-оцінювач аудиту вище', 'Приклад хибних параметрів проєкту'],
        steps: [
          'Перелічіть 5 конкретних технічних дефектів у тендері «20x omni Wi-Fi 6 AP на 15 м, 80 MHz, 23 dBm, тільки предикт, 100% зелена карта».',
          'Обчисліть різницю очікуваних втрат FSPL між 2,4 GHz (2437 MHz) і 5 GHz (5500 MHz) на 30 м, щоб кількісно показати ризик приманки 2,4 GHz.',
          'Напишіть 1-сторінкову форму Executive Risk Acceptance на випадок, якщо закупівлі відмовляться від APoS.'
        ]
      }
    },
    {
      title: 'Audyt i podważanie wadliwych projektów Wi-Fi wykonawców: czerwone flagi, dowody i odrzucenie',
      designBrief:
        'Przeprowadzaj niezależne przeglądy ofert integratorów — wykrywając typowe cięcia kosztów (omni AP na 14 m, domyślne dB ścian, brak APoS, zero pokrycia zapasowego, zmyślona skala) i wystawiając merytoryczne noty odrzucenia.',
      overview:
        'Integratorzy pod presją ceny regularnie dostarczają **predykcyjne PDF-y z minimum AP**, wyklikane w dwie godziny: wewnętrzne omni na kratownicach 14 m, ściany 3 dB zamiast stalowych regałów, kanały 40/80 MHz dla ładnych liczb, zero redundancji i zielone zrzuty bez legendy. Główny architekt chroni biznes, weryfikując **założenia i surowe dane**, a nie błyszczące slajdy.',
      keyConcepts: [
        {
          term: 'Klasyczne czerwone flagi projektu magazynowego',
          detail: 'Sygnały wymagające stopu: sufitowe omni wewnętrzne >10 m nad regałami; brak dowodu skali rzutu; karton-gips zamiast stalowych regałów/drzwi chłodni; brak widoku pokrycia zapasowego (awaria jednego AP gasi strefę); kanały 80 MHz w strefach skanerów.'
        },
        {
          term: 'Natywny plik projektu vs zablokowany PDF',
          detail: 'Statyczny PDF ukrywa sztuczki RF — np. moc AP podkręconą na nielegalne 27–30 dBm, próg skali zjechany z -65 dBm do -75 dBm dla zielonego koloru lub brak offsetu klienta. Zawsze żądaj **natywnego edytowalnego pliku projektu** oraz surowych danych spaceru.'
        },
        {
          term: 'Konstruktywna nota technicznego odrzucenia',
          detail: 'Odrzucaj projekty wyłącznie poprzez **mierzalną fizykę i opis ryzyka** (wpływ stanu SKU, zasięg awarii jednego AP, limity EIRP, luka PoE) — bez osobistych tarć. Wskaż dokładną deltę poprawek wymaganą do przejścia bramki.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: nigdy nie odrzucaj projektu wyłącznie żądaniem „dajcie więcej AP” bez dowodów — zbyt wiele źle ustawionych omni *pogarsza* CCI. Podważaj **dobór charakterystyk anten, geometrię montażu, założenia tłumienia i odporność N+1**, opierając się na wyliczeniach lub APoS.',
        'Dyscyplina sprawdzania legendy: najpierw sprawdź **podziałkę skali, pasmo (2,4 vs 5 vs 6 GHz), próg odcięcia, metrykę (primary/secondary/SNR) i moc Tx**. Wykonawcy często pokazują predykcję 2,4 GHz (dalszy zasięg), by ukryć dziury w 5/6 GHz.',
        'Warunek wstępny i ryzyko: podpisanie błędnego projektu blokuje budżet PO w złych SKU AP (wewnętrzne zamiast anten zewnętrznych), złych konstrukcjach montażowych i za słabych switchach PoE — zamieniając oszczędność $5k na APoS w wymianę z podnośników za $250k+.',
        'Deterministyczne wycofanie: wprowadź formalny **Stage-Gate zamrażający zakupy** między Design Review a PO; zabroń zamawiania AP/switchy do czasu zamknięcia krytycznych/wysokich uwag RF dowodami lub podpisaną akceptacją ryzyka (Executive Risk Acceptance).'
      ],
      cliTitles: [
        'Automatyczny skrypt audytowy w Pythonie oceniający projekt wykonawcy (Simulated)',
        'Fragment formalnej noty wstrzymania/odrzucenia projektu (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): skrypt wykrywa 6 konkretnych defektów technicznych (brak pliku natywnego, omni nad regałami, brak APoS, brak mapy zapasowej, szerokość 80 MHz, asymetryczne 23 dBm Tx), dając niepodważalną podstawę wstrzymania.',
      comparisonTable: {
        title: 'Skrót wykonawcy vs weryfikacja architekta Principal',
        headers: ['Wadliwe twierdzenie / skrót dostawcy', 'Ukryty koszt / ryzyko awarii', 'Pytanie audytowe Principal'],
        rows: [
          ['„Nasze predykcyjne AI gwarantuje dokładność”', 'Model karton-gipsu 3 dB pada na stalowych paletach', 'Gdzie jest tabela skalibrowanego tłumienia z obiektu?'],
          ['„Jeden omni AP kryje 2 000 m² z 14 m”', 'CCI w plenum + martwe rogi przy pełnych regałach', 'Pokaż 5 GHz SNR przy podłodze i nakładanie dla 80% zapełnienia!'],
          ['„Pokrycie jest zielone (brak legendy)”', 'Próg zaniżono do -75 dBm albo pokazano 2,4 GHz', 'Wyeksportuj osobne legendy 5 GHz / 6 GHz ze skalą liczbową dBm'],
          ['„Podkręcimy moc Tx po starcie”', 'Asymetryczny uplink zrywa skanery ręczne', 'Pokaż budżet łącza teraz dla Tx klienta 12 dBm']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dostawca upiera się, że „APoS kosztuje ekstra i nie był w bazowej ofercie”, a zakupy naciskają na szybki podpis',
          causes: [
            'Niedoszacowane RFP nie wymagało APoS, pozwalając najtańszej ofercie pominąć weryfikację inżynierską.'
          ],
          resolution: [
            'Pokaż zarządowi asymetrię kosztów ($8k–$15k APoS w 3 najtrudniejszych rzędach vs $150k–$300k przeróbek i przestojów).',
            'Zaproponuj podział ryzyka: osobny mały etap APoS albo 25% zatrzymania płatności do czasu odbioru w zapełnionym magazynie.'
          ]
        },
        {
          symptom: 'Otrzymana mapa łatwo przechodzi primary coverage, ale restart serwisowy jednego AP odcina całą strefę pakowania',
          causes: [
            'Brak weryfikacji pokrycia zapasowego; optymalizacja pod minimum AP zamiast ciągłości N+1.'
          ],
          resolution: [
            'Zażądaj symulacji „AP-off” / mapy sygnału zapasowego potwierdzającej ciągłość pracy krytycznych stref kompletacji i AGV.',
            'Dodaj AP uzupełniające lub zacieśnij nakładanie anten kierunkowych tam, gdzie strata jednego punktu jest nieakceptowalna.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Masz 60 sekund na sprawdzenie PDF-a wykonawcy z projektem magazynowego Wi-Fi przed spotkaniem z zarządem. Jakie 4 rzeczy sprawdzasz najpierw?',
          a: 'B1-B2: Legendę, wysokość montażu, typ anteny oraz czy były testy na miejscu. Szczegół Senior: (1) Legenda — pasmo, próg dBm, primary vs secondary, moc Tx; (2) SKU AP — wewnętrzne omni >10 m nad regałami to natychmiastowa czerwona flaga; (3) Tłumienie regałów i stan zapełnienia; (4) Dowody APoS i analizy widma zamiast gołej symulacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego musisz żądać natywnego edytowalnego pliku projektu zamiast samych zrzutów PDF?',
          a: 'B1-B2: PDF może ukryć skróty i zmienione parametry. Szczegół Senior: PDF zamraża jeden widok i chowa sztucznie zawyżoną moc Tx, dziury w ścianach, błędne pliki anten `.ant`, brak offsetu klienta czy przesunięte skale dBm. Plik natywny pozwala niezależnie zweryfikować założenia, uruchomić testy AP-off i zachować bazę.',
          difficulty: 'Senior'
        },
        {
          q: 'Na czym polega sztuczka „wabika 2,4 GHz” w ofertach wykonawców?',
          a: 'B1-B2: Pokazują mapę 2,4 GHz, bo wygląda na większą i bardziej zieloną niż 5 GHz. Szczegół Senior: 2,4 GHz ma ~6–7 dB niższe FSPL niż 5 GHz i lepiej przechodzi przez przeszkody — maskując martwe strefy w paśmie roboczym (5/6 GHz). Zawsze oceniaj każde pasmo oddzielnie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak grzecznie odrzucić wadliwy projekt bez wywołania wojny politycznej z integratorem?',
          a: 'B1-B2: Trzymaj się faktów, fizyki i pisemnych ryzyk — nie obwiniaj ludzi. Szczegół Senior: Wystaw tabelę uwag łączącą każdy defekt z mierzalnym ryzykiem (limit EIRP, asymetria Tx skanera, awaria po padzie jednego AP, nieznane zapełnienie) oraz warunkami odblokowania PO. Jeśli zarząd zechce zaakceptować ryzyko — niech zrobi to pisemnie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt Red-Team celowo wadliwej oferty magazynowej',
        objectives: ['Powyższy skrypt audytowy w Pythonie', 'Przykładowe wadliwe parametry projektu'],
        steps: [
          'Wskaż 5 konkretnych defektów w ofercie „20x omni Wi-Fi 6 AP na 15 m, 80 MHz, 23 dBm, tylko predykcja, 100% zielona mapa”.',
          'Policz różnicę FSPL między 2,4 GHz (2437 MHz) a 5 GHz (5500 MHz) na 30 m, aby wycenić ryzyko wabika 2,4 GHz.',
          'Napisz 1-stronicową klauzulę Executive Risk Acceptance na wypadek rezygnacji zakupów z APoS.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. wifi-ind-outdoor-bridges-mesh-yard
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ind-outdoor-bridges-mesh-yard',
    {
      title: 'Вуличні бездротові мости для дворів і доків (PtP/PtMP), зона Френеля, грозозахист і втрати Mesh',
      designBrief:
        'Спроєктувати надійний зв’язок для відкритих контейнерних майданчиків, прохідних і вантажних доків за допомогою мостів PtP/PtMP — із розрахунком першої зони Френеля, ослабленням від дощу, заземленим грозозахистом і штрафами пропускної здатності/затримок багатохопового mesh.',
      overview:
        'Відкриті майданчики й віддалені КПП карають тих, хто вважає: «якщо я бачу другу антену — лінк працюватиме». Візуальна пряма видимість (LOS) — це **не** радіовидимість: **перша зона Френеля** має лишатися переважно вільною (типове інженерне правило: ≥60% без перешкод) над вантажівками, кранами, деревами й майбутніми контейнерами. До того ж кожен вуличний Ethernet/коаксіал без заземлених **грозорозрядників** перетворює одну грозу на згорілий стек комутаторів ядра.',
      keyConcepts: [
        {
          term: 'Кліренс першої зони Френеля',
          detail: 'Радіохвилі розходяться еліпсоїдом між передавачем і приймачем. Радіус посередині в метрах наближено дорівнює `r1 = 17.32 * sqrt(D_km / (4 * F_GHz))`. Перешкоди, що входять у внутрішні **60% оболонки**, спричиняють деструктивну інтерференцію та раптові провали сигналу — навіть коли антени чудово видно очима.'
        },
        {
          term: 'Штраф пропускної здатності та затримки багатохопового Mesh',
          detail: 'Однорадіо напівдуплексні mesh-ретранслятори приблизно **вдвічі ріжуть корисну швидкість і збільшують джиттер/затримку на кожному хопі**, бо вузол приймає й передає на одному каналі (1 хоп ≈ ~45–50%, 2 хопи ≈ ~20–25%, 3 хопи ≈ непридатні для real-time). Виділений dual-radio 5/60 GHz backhaul пом’якшує проблему, але все одно вимагає чистої LOS.'
        },
        {
          term: 'Грозозахист / розрядники та єдине заземлення',
          detail: 'Кожен зовнішній мідний кабель Ethernet і коаксіальний джампер на вході в будівлю потребує **сертифікованого грозорозрядника** просто в точці вводу, з’єднаного товстим провідником (наприклад, #6 AWG за місцевими електронормами) із тією самою шиною заземлення будівлі.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: запас на завмирання (наприклад, 15–20 dB вище мінімальної чутливості RX для цільового MCS) повинен враховувати **сезонний ріст листя, висоту штабелів контейнерів, сильний дощ (особливо >10 GHz / 60 GHz mmWave) і розхитування антен вітром** — ніколи не рахуйте лише для ясної сонячної погоди.',
        'Вибір частотного діапазону: застосовуйте ліцензовані/60 GHz/виділені PtP-мости (окремі спектр/радіо) для магістралей між будівлями або КПП, замість навантажувати ті самі канали 5 GHz, які обслуговують сканери на доках.',
        'Передумова та ризик: ніколи не монтуйте незаземлені вуличні PoE-камери/AP на високих сталевих щоглах освітлення з підключенням прямо до внутрішнього ядра й не ігноруйте розрахунок вітрового навантаження для параболічних антен на козирках доків.',
        'Детермінований відкат: вирівняйте й перевірте пару PtP у приміщенні на низькій потужності до виїзду автовишки; тримайте налаштований резервний комплект моста й грозорозрядників та зафіксуйте точну висоту щогли й мітки азимута для швидкого відновлення після бурі.'
      ],
      cliTitles: [
        'Python-розрахунок радіуса першої зони Френеля та перешкоди контейнерів (Simulated)',
        'Діагностика вуличного Mesh / Backhaul (Catalyst 9800 IOS-XE 17.15 — Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на 600 м і 5,8 GHz `fresnel_r1_m` дає ~2,78 м радіус посередині (вимога 60% ≈ ~1,67 м). При щоглах 9,0 м над штабелем контейнерів 6,2 м (зазор 2,8 м) лінк проходить статичну геометрію — перевірте рух кранів і майбутнє штабелювання у 3 яруси!',
      comparisonTable: {
        title: 'Варіанти вуличного зв’язку: порівняння компромісів',
        headers: ['Вуличний варіант', 'Швидкість / затримка', 'Ризик погоди та перешкод', 'Ідеальне застосування на дворі / доці'],
        rows: [
          ['Броньована одномодова оптика', 'Повна швидкість лінії, <1 ms, імунітет до EMI', 'Немає (потрібна траншея/дозвіл)', 'Постійні критичні будівлі, кранові рейки, головні ворота'],
          ['Виділений міст 5 GHz PtP', 'Сотні Mbps, малий джиттер', 'Помірний CCI; потрібно 60% вільної зони Френеля', 'Будівля→КПП <2 km, де неможливо копати траншею'],
          ['60 GHz mmWave (+резерв 5 GHz)', 'Мультигігабіт, нуль Wi-Fi CCI', 'Сильний дощовий фединг >300–600 м; сувора LOS', 'Короткі високоємні канали доків із резервом 5 GHz'],
          ['Багатохоповий Wi-Fi Mesh (MAP)', 'Падає вдвічі на хоп (спільний напівдуплекс)', 'Висока затримка та каскадна відмова батька', 'Тимчасовий переповнений двір, макс. 1–2 хопи']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вуличний міст PtP падає з 400 Mbps до 18 Mbps суворо під час злив або коли контейнери складають у 3 яруси',
          causes: [
            'Штабелі контейнерів зайшли у нижні 60% першої зони Френеля.',
            'Вода потрапила в RF-роз’єм коаксіалу або дощове ослаблення на високій частоті без достатнього запасу fade margin.'
          ],
          resolution: [
            'Перевірте реальну лінію видимості в бінокль/із дрона відносно висоти штабелів; підніміть щогли або обійдіть перешкоду через виносну опору.',
            'Перевірте гідроізоляцію роз’ємів (бутилова стрічка + термоусадка + drip loops) і виміряйте КСХ (VSWR)/втрати відбиття.'
          ]
        },
        {
          symptom: 'Після літньої грози три вуличні AP і два порти внутрішнього комутатора доступу назавжди згоріли',
          causes: [
            'Відсутні або незаземлені вуличні Ethernet-грозорозрядники пропустили наведену блискавкою перенапругу прямо в PHY комутатора.',
            'Окремі штирі заземлення створили різницю потенціалів між заземленнями будівель.'
          ],
          resolution: [
            'Встановіть сертифіковані PoE++ грозорозрядники прямо на щоглі та на вході в будівлю, з’єднані зі спільною шиною заземлення будівлі.',
            'Замініть уражений модуль/комутатор і перевірте неперервність заземлення з електриком.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому простої візуальної прямої видимості недостатньо для надійного вуличного мосту 5 GHz?',
          a: 'B1-B2: Радіохвилі розходяться у формі сигари, тому об’єкти трохи нижче лінії погляду все одно блокують сигнал. Детальніше рівня Senior: Енергія йде через еліпсоїд першої зони Френеля (`17.32 * sqrt(D_km / (4 * F_GHz))`). Дахи, дерева чи контейнери всередині внутрішньої зони 60% викликають протифазне відбиття і сильні провали навіть при чистій оптичній видимості.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається зі швидкістю й затримкою, якщо з’єднати ланцюжком 3 однорадіо mesh-AP на контейнерному майданчику?',
          a: 'B1-B2: Кожен зайвий хоп ріже швидкість приблизно вдвічі й додає затримку. Детальніше рівня Senior: Оскільки напівдуплексне радіо не може одночасно приймати від батька та передавати дитині на одному каналі, корисна швидкість різко падає (~50% на 1 хопі, ~20–25% на 2, ~10–12% на 3), а джиттер зростає — VoIP і телеметрія стають ненадійними далі 1–2 хопів.',
          difficulty: 'Senior'
        },
        {
          q: 'Які два обов’язкові правила електробезпеки діють для вуличних Ethernet-кабелів AP на щоглах?',
          a: 'B1-B2: Ставити грозорозрядники на вході в будівлю та правильно їх заземлювати. Детальніше рівня Senior: Встановлюйте сертифіковані PoE-розрядники на вводі в будівлю (і на щоглі, де потрібно), підключаючи їх низькоімпедансною мідною шиною/проводом до єдиного контуру заземлення будівлі (не створюйте ізольованих плаваючих штирів!), і робіть крапельні петлі drip loop.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто рекомендувати прокласти броньовану оптику в траншеї замість бездротового вуличного мосту?',
          a: 'B1-B2: Завжди, коли об’єкт постійний, потрібна висока швидкість або заважають крани/дерева. Детальніше рівня Senior: Для постійних критичних будівель/КПП із детермінованим мультигігабітним SLA, нульовою конкуренцією в спектрі, відсутністю ризиків Френеля від змінних штабелів і повною грозостійкістю (діелектрична оптика) TCO оптики перемагає на горизонті 5–7 років.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєкт зони Френеля та грозозахисту лінку док→КПП',
        objectives: ['Python-скрипт Френеля вище', 'Тестові відстані майданчика 400 м та 1 200 м'],
        steps: [
          'Обчисліть кліренс 60% першої зони Френеля на 2,4 GHz, 5,8 GHz і 60 GHz для 400 м і 1 200 м.',
          'Оцініть потрібну висоту щогли над 2-ярусним і 3-ярусним штабелем ISO-контейнерів (з урахуванням причепа).',
          'Накресліть схему підключення грозорозрядників на вході, drip-loop і резервного каналу (якщо використовується 60 GHz).'
        ]
      }
    },
    {
      title: 'Zewnętrzne mosty dla placów i doków (PtP/PtMP), strefa Fresnela, ochronniki przepięciowe i kary Mesh',
      designBrief:
        'Zaprojektuj niezawodną łączność dla placów kontenerowych, portierni i doków załadunkowych z wykorzystaniem mostów PtP/PtMP — uwzględniając pierwszą strefę Fresnela, tłumienie deszczowe, uziemioną ochronę odgromową oraz straty przepustowości/opóźnień w wieloskokowym mesh.',
      overview:
        'Zewnętrzne place i portiernie karzą inżynierów zakładających, że „skoro widzę drugą antenę, to link działa”. Widoczność optyczna (LOS) to **nie** radiowa widoczność: **pierwsza strefa Fresnela** musi pozostać w dużej mierze wolna (reguła inżynierska: ≥60% bez przeszkód) ponad ciężarówkami, dźwigami, drzewami i przyszłymi kontenerami. Dodatkowo każdy zewnętrzny Ethernet/koncentryk bez uziemionych **ochronników przepięciowych** zmienia jedną burzę w spalony stos switchy core.',
      keyConcepts: [
        {
          term: 'Prześwit pierwszej strefy Fresnela',
          detail: 'Fale radiowe rozszerzają się w kształcie elipsoidy między nadajnikiem a odbiornikiem. Promień w środku trasy (w metrach) przybliża wzór `r1 = 17.32 * sqrt(D_km / (4 * F_GHz))`. Przeszkody wchodzące w wewnętrzne **60% strefy** wywołują destrukcyjne interferencje fazowe i nagłe zaniki nawet przy pełnej widoczności optycznej.'
        },
        {
          term: 'Spadek przepustowości i opóźnień wieloskokowego Mesh',
          detail: 'Jednoradiowe półdupleksowe przekaźniki mesh z grubsza **obcinają użyteczną przepustowość o połowę i podnoszą jitter na każdym skoku**, bo węzeł odbiera i nadaje na tym samym kanale (1 skok ≈ ~45–50%, 2 skoki ≈ ~20–25%, 3 skoki ≈ bezużyteczne dla real-time). Dedykowany backhaul 5/60 GHz łagodzi problem, ale nadal wymaga czystej LOS.'
        },
        {
          term: 'Ochronniki przepięciowe / odgromowe i wspólne uziemienie',
          detail: 'Każdy zewnętrzny miedziany przewód Ethernet i zworka koncentryczna wchodzące do budynku wymagają **certyfikowanego ochronnika przepięciowego** tuż przy punkcie wejścia, spiętego grubym przewodem (np. #6 AWG wg lokalnych norm) ze wspólną szyną uziemiającą budynku.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: zapas zanikowy (fade margin, np. 15–20 dB ponad czułość RX dla docelowego MCS) musi uwzględniać **sezonowy rozrost drzew, wysokość stosów kontenerów, ulewny deszcz (szczególnie >10 GHz / 60 GHz mmWave) oraz kołysanie anten na wietrze** — nigdy nie licz tylko dla słonecznej pogody.',
        'Dobór pasma częstotliwości: stosuj licencjonowane/60 GHz/dedykowane mosty PtP (osobny sprzęt/widmo) dla połączeń między budynkami i portierniami, zamiast obciążać kanały 5 GHz obsługujące skanery w dokach.',
        'Warunek wstępny i ryzyko: nigdy nie montuj nieuziemionych zewnętrznych kamer/AP PoE na wysokich stalowych masztach wpiętych prosto do wewnętrznej szafy core i nie ignoruj obliczeń obciążenia wiatrowego dla czasz na zadaszeniach doków.',
        'Deterministyczne wycofanie: wyrównaj i przetestuj parę PtP na stole przy niskiej mocy przed wynajęciem podnośnika; trzymaj skonfigurowany zapasowy most i ochronniki oraz zanotuj wysokość masztu i znaczniki azymutu dla szybkiego przywrócenia po wichurze.'
      ],
      cliTitles: [
        'Obliczenie promienia strefy Fresnela i przeszkody kontenerowej w Pythonie (Simulated)',
        'Diagnostyka zewnętrznego Mesh / Backhaul (Catalyst 9800 IOS-XE 17.15 — Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przy 600 m i 5,8 GHz `fresnel_r1_m` daje ~2,78 m w środku trasy (wymagane 60% ≈ ~1,67 m). Przy masztach 9,0 m nad stosem 6,2 m (luka 2,8 m) łącze przechodzi geometrię statyczną — sprawdź pracę suwnic i przyszłe piętrowanie do 3 kontenerów!',
      comparisonTable: {
        title: 'Opcje łączności zewnętrznej: porównanie kompromisów',
        headers: ['Opcja zewnętrzna', 'Przepustowość / opóźnienie', 'Ryzyko pogody i przeszkód', 'Idealne zastosowanie na placu / doku'],
        rows: [
          ['Zbrojony światłowód jednomodowy', 'Pełna prędkość łącza, <1 ms, odporny na EMI', 'Brak (wymaga wykopu/zgód)', 'Stałe krytyczne budynki, tory suwnic, brama główna'],
          ['Dedykowany most 5 GHz PtP', 'Setki Mbps, niski jitter', 'Umiarkowane CCI; wymaga 60% strefy Fresnela', 'Budynek→portiernia <2 km bez możliwości wykopu'],
          ['60 GHz mmWave (+failover 5 GHz)', 'Wiele Gbps, zero Wi-Fi CCI', 'Silny zanik w deszczu >300–600 m; ścisła LOS', 'Krótkie wysokoprzepustowe łącza doków z backupem 5 GHz'],
          ['Wieloskokowy Wi-Fi Mesh (MAP)', 'Połowa na każdy skok (półdupleks)', 'Wysokie opóźnienie i kaskadowa awaria rodzica', 'Tymczasowy plac przepełnieniowy, maks. 1–2 skoki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzny most PtP spada z 400 Mbps do 18 Mbps wyłącznie w czasie ulewy lub gdy kontenery stoją na 3 poziomy',
          causes: [
            'Stosy kontenerów weszły w dolne 60% pierwszej strefy Fresnela.',
            'Woda dostała się do złącza koncentrycznego albo wystąpił zanik deszczowy bez wystarczającego marginesu.'
          ],
          resolution: [
            'Sprawdź realną linię widzenia lornetką/dronem z oceną wysokości stosów; podnieś maszty lub omiń przeszkodę masztem pośrednim.',
            'Skontroluj uszczelnienie złącz (taśma butylowa + termokurcz + pętle drip loop) i zmierz VSWR/straty odbiciowe.'
          ]
        },
        {
          symptom: 'Po letniej burzy trzy zewnętrzne AP i dwa porty wewnętrznego switcha dostępowego są trwale uszkodzone',
          causes: [
            'Brakujące lub nieuziemione ochronniki Ethernet przepuściły indukowany przepięciem piorunowym impuls wprost do PHY switcha.',
            'Oddzielne szpilki uziemiające wytworzyły różnicę potencjałów między uziemieniami budynków.'
          ],
          resolution: [
            'Zamontuj certyfikowane ochronniki PoE++ przy maszcie oraz wejściu do budynku, spięte ze wspólną szyną uziemienia budynku.',
            'Wymień uszkodzony moduł/switch i zleć elektrykowi pomiar ciągłości uziemienia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego sama widoczność optyczna nie wystarcza dla niezawodnego zewnętrznego mostu 5 GHz?',
          a: 'B1-B2: Fale radiowe rozchodzą się jak cygaro, więc obiekty nieco poniżej linii wzroku nadal blokują sygnał. Szczegół Senior: Energia płynie przez elipsoidę pierwszej strefy Fresnela (`17.32 * sqrt(D_km / (4 * F_GHz))`). Dachy, drzewa czy kontenery wkraczające w wewnętrzne 60% strefy wywołują odbicia w przeciwfazie i głębokie zaniki mimo widocznych anten.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z prędkością i opóźnieniem, gdy połączysz szeregowo 3 jednoradiowe AP mesh na placu kontenerowym?',
          a: 'B1-B2: Każdy dodatkowy skok tnie prędkość mniej więcej o połowę i dodaje opóźnienie. Szczegół Senior: Półdupleksowe radio nie odbiera i nie nadaje jednocześnie na jednym kanale, więc przepustowość gwałtownie spada (~50% przy 1 skoku, ~20–25% przy 2, ~10–12% przy 3), a jitter rośnie — VoIP i telemetria stają się zawodne powyżej 1–2 skoków.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie dwie obowiązkowe zasady bezpieczeństwa elektrycznego dotyczą zewnętrznych przewodów Ethernet AP na masztach?',
          a: 'B1-B2: Załóż ochronniki przy wejściu do budynku i poprawnie je uziemij. Szczegół Senior: Stosuj certyfikowane ochronniki PoE na wejściu do budynku (oraz przy maszcie, gdy wymagane), spięte niskooporową taśmą/przewodem miedzianym ze wspólnym uziemieniem budynku (nigdy pływające, oddzielne szpilki!), i formuj pętle drip loop.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy należy rekomendować wykopanie zbrojonego światłowodu zamiast bezprzewodowego mostu zewnętrznego?',
          a: 'B1-B2: Zawsze, gdy obiekt jest stały, wymaga dużej prędkości lub przeszkadzają dźwigi/drzewa. Szczegół Senior: Dla stałych krytycznych budynków/portierni oczekujących deterministycznego wielogigabitowego SLA, braku rywalizacji o widmo, zera ryzyka Fresnela i odporności na wyładowania (dielektryczny światłowód), TCO światłowodu wygrywa w perspektywie 5–7 lat.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt strefy Fresnela i ochrony dla łącza dok→portiernia',
        objectives: ['Powyższy skrypt Fresnela w Pythonie', 'Przykładowe dystanse placu 400 m i 1 200 m'],
        steps: [
          'Oblicz 60% prześwitu pierwszej strefy Fresnela dla 2,4 GHz, 5,8 GHz i 60 GHz na dystansach 400 m i 1 200 m.',
          'Oszacuj wymaganą wysokość masztów nad 2- i 3-poziomowym stosem kontenerów ISO (z podwoziem naczepy).',
          'Naszkicuj uziemienie ochronników przy wejściu, pętle drip loop i przełączenie na zapasowy most (dla 60 GHz).'
        ]
      }
    }
  );

  // =========================================================================
  // 9. wifi-mig-platform-feature-mapping
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-platform-feature-mapping',
    {
      title: 'Зіставлення платформ і площин керування/даних: AireOS, Catalyst 9800, Aruba AOS 8 і AOS 10 / Central',
      designBrief:
        'Коректно перенести корпоративну бездротову архітектуру між Cisco AireOS (5520/8540), Cisco Catalyst 9800 (IOS-XE), HPE Aruba Networking AOS 8 (Mobility Conductor/Controllers) і хмарною AOS 10 (Aruba Central + Gateways).',
      overview:
        'Міграція 2 000 AP на 50 майданчиках із Cisco на Aruba — це **ніколи не буквальний переклад синтаксису CLI**, а архітектурний ре-платформинг. Cisco розділяє **теги Policy/Site/RF** на контролерах IOS-XE C9800 (або старі AP Groups/FlexConnect Groups на AireOS), тоді як Aruba переходить від **ієрархій Mobility Conductor + кластерів контролерів (AOS 8)** до **хмарних AP + опційних Gateways (AOS 10 / Aruba Central)** із розподіленим AirGroup та хмарним AirMatch.',
      keyConcepts: [
        {
          term: 'Зсув площин Management / Control / Data',
          detail: 'AireOS і C9800 запускають локальні/HA-SSO площини керування (або моніторинг у Catalyst Center). AOS 8 використовує ієрархічні Mobility Conductors + кластери Mobility Controllers. **AOS 10** виносить керування, AI Insights і AirMatch RF у **Aruba Central**, залишаючи AP автономними (Bridge) або вибірково тунелюючи до AOS-10 **Gateways**.'
        },
        {
          term: 'Режими пересилання даних (Flex / Local / Bridge / Tunnel)',
          detail: 'Cisco **Local Mode** (тунель CAPWAP до WLC) концептуально відповідає Aruba **Tunnel Mode** (GRE/IPsec/PAPI тунель до кластера Controller/Gateway). Cisco **FlexConnect Local Switching** відповідає Aruba **Bridge Mode** (локальний VLAN на порту комутатора). **Mixed Mode** (AOS 10) тунелює гостьовий трафік на DMZ Gateway, а корпоративний бриджує локально.'
        },
        {
          term: 'Попередження про нееквівалентність функцій',
          detail: 'Пропрієтарні механізми **не** переносяться 1:1: Cisco CleanAir/TrustSec SGT, Aironet IE, CCKM та власні макроси AireOS CLI потребують свідомого перепроєктування через Aruba AppRF, ролі Policy Enforcement Firewall (PEF), 802.11r/OKC і ClearPass VSAs.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: визначте **AOS 8 (локальний Mobility Conductor) проти AOS 10 (хмарний Aruba Central)** заздалегідь на основі вимог суверенітету даних у 10 країнах, вимог повітряного зазору (air-gapped) на заводах OT, живучості при збоях WAN і OPEX ліцензування — AP на AOS-10 НЕ підтримують класичне локальне веб-налаштування від контролера.',
        'Сайзинг кластера Gateways: на майданчиках AOS 10 у режимах tunnel/mixed розраховуйте кластери Gateway під **пікову сумарну смугу, ліміти таблиць сесій користувачів, накладні витрати IPsec/GRE та відмову N+1**, щоб втрата одного Gateway ніколи не рвала активні складські сесії.',
        'Передумова та ризик: ніколи не вважайте, що наявний конфіг AOS-8 або running-config Cisco C9800 можна безпечно «автоматично імпортувати» в Aruba Central AOS-10 — персони груп (UI/template vs AP vs Gateway) мають бути чисто спроєктовані до підключення першої продакшн AP.',
        'Детермінований відкат: тримайте старі HA-контролери AireOS/C9800 увімкненими, ліцензованими та доступними в керуючих VLAN протягом усього циклу міграційних хвиль до завершення 30-денного SLA-періоду стабільності в кожному регіоні.'
      ],
      cliTitles: [
        'Порівняльні команди інвентаризації (Cisco C9800 проти Aruba AOS 8 — Simulated)',
        'Проєктний маніфест персон груп AOS 10 / Aruba Central (Simulated JSON)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): знімки інвентаризації чисто зіставляють об’єкти WLAN/Tag із C9800 на AP-Groups в Aruba AOS-8 або Central Groups в AOS-10 із явним рішенням bridge/tunnel для кожного SSID.',
      comparisonTable: {
        title: 'Зіставлення бездротових платформ: Cisco проти HPE Aruba Networking',
        headers: ['Функція / площина', 'Cisco AireOS (5520/8540)', 'Cisco Catalyst 9800 (IOS-XE)', 'Aruba AOS 8 (MC/MM)', 'Aruba AOS 10 (Central)'],
        rows: [
          ['Центральна оркестрація', 'Prime Infrastructure', 'Catalyst Center', 'Mobility Conductor (MM/MCR)', 'HPE Aruba Networking Central'],
          ['Логічне групування AP', 'AP Group + FlexConnect Group', 'Site Tag + Policy Tag + RF Tag', 'AP Group + Virtual AP (VAP)', 'Central Group + Site + Label'],
          ['Централізоване тунелювання', 'Local Mode (CAPWAP)', 'Local Mode (CAPWAP)', 'Tunnel / Decrypt-Tunnel (GRE)', 'Tunnel / Mixed Mode -> Gateway'],
          ['Локальний вихід', 'FlexConnect Local Switching', 'FlexConnect Local Switching', 'Bridge Mode (IAP/Controller)', 'Bridge Mode (AP local VLAN)'],
          ['Оптимізація RF', 'RRM (DCA/TPC/FRA)', 'RRM (DCA/TPC/FRA/AI-RRM)', 'ARM / AirMatch', 'Хмарний AirMatch (AI-driven)'],
          ['Конструкція політик', 'WLAN + Interface + ACL/SGT', 'WLAN + Policy Profile + SGT', 'AAA Profile + User Role (PEF)', 'Central Role + PEF + GW Policy'],
          ['mDNS / трансляція', 'mDNS Gateway / Snooping', 'Wide-Area Bonjour / mDNS', 'Controller AirGroup', 'Distributed AP AirGroup']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після переведення філії на 50 AP із FlexConnect у режим AOS 10 Tunnel Mode зворотний трафік SaaS/сканерів забиває канал WAN',
          causes: [
            'Інженер за замовчуванням направив усі SSID у Gateway Tunnel Mode замість повторення початкового Cisco FlexConnect Local Switching (Bridge Mode).'
          ],
          resolution: [
            'Розділіть пересилання за SSID: переведіть корпоративні/OT локальні VLAN SSID у **Bridge Mode** (перевіривши теговані/native VLAN на портах), залишивши в тунелі до Gateway лише Guest/DMZ.'
          ]
        },
        {
          symptom: 'Майданчик у регіоні з нестабільним WAN втрачає видимість у хмарі під час збоїв ISP',
          causes: [
            'AOS 10 спирається на HTTPS/WebSocket телеметрію до Aruba Central; інженери побоювались, що це також зупинить локальний трафік клієнтів.'
          ],
          resolution: [
            'Явно перевірте **живучість площини даних**: чинні bridged/tunneled клієнти продовжують роботу, а локальні профілі PSK/survivability лишаються в кеші при тимчасовому відключенні від Central — задокументуйте точну поведінку в ранбуках.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку головну архітектурну помилку допускають інженери під час переходу з Cisco AireOS/C9800 на Aruba AOS 10?',
          a: 'B1-B2: Ставляться до цього як до копіювання конфігу замість проєктування під нову платформу. Детальніше рівня Senior: AOS 10 переносить інтелект керування та RF (AirMatch, Distributed AirGroup) в Aruba Central і замінює ієрархію контролерів на AP + опційні Gateways. Сліпе перенесення VLAN-на-SSID або тунелювання FlexConnect-філій через вузький WAN руйнує продуктивність і позбавляє переваг PEF-ролей.',
          difficulty: 'Principal'
        },
        {
          q: 'Як теги Policy/Site/RF у Cisco Catalyst 9800 співвідносяться з Aruba AOS 8 та AOS 10?',
          a: 'B1-B2: Cisco розділяє параметри на 3 окремі теги; Aruba об’єднує їх в AP Groups або Central Groups. Детальніше рівня Senior: C9800 відокремлює **Policy** (SSID→PolicyProfile), **Site** (AP Join + Flex) та **RF** (профілі 2,4/5/6 GHz). AOS 8 прив’язує Virtual AP, RF-профілі та провізіонінг до AP Groups; AOS 10 організує AP/Gateways через **Central Groups** (конфіг), **Sites** (локація/топологія) і **Labels** (фільтрація).',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть різницю між Mixed Mode в Aruba та FlexConnect Local Switching у Cisco.',
          a: 'B1-B2: Обидва випускають довірений трафік локально, а недовірений безпечно тунелюють. Детальніше рівня Senior: Cisco C9800 прив’язує WLAN до Policy Profile із вимкненим `central switching` для локального виходу FlexConnect, тоді як гостьовий трафік якориться на DMZ WLC. Aruba AOS 10 дозволяє одній AP **бриджувати** корпоративні/OT VLAN локально на комутаторі та **тунелювати** Guest/чутливий трафік шифрованим тунелем до кластера Gateway.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви оберете локальну AOS 8 замість хмарної AOS 10 для виробничого підприємства?',
          a: 'B1-B2: Коли суворі юридичні або заводські правила забороняють хмарне керування. Детальніше рівня Senior: Якщо ізольовані заводи OT, закони резидентності даних або політики ІБ забороняють вихідну хмарну телеметрію до Aruba Central, AOS 8 (або Central On-Premises, де це підтримується) зберігає повний локальний контроль — тоді як типові міжнародні офіси й склади виграють від простоти AOS 10.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Заповнити 1-сторінковий план архітектурної трансляції Cisco → Aruba',
        objectives: ['Приклад топології на 50 майданчиків (40 філій, 8 заводів, 2 HQ)', 'Таблиця зіставлення вище'],
        steps: [
          'Класифікуйте кожен тип майданчика у **Bridge**, **Tunnel** або **Mixed Mode** на основі каналу WAN і дизайну VLAN.',
          'Зіставте кожен тег Policy/Site/RF C9800 у цільові Aruba Central Groups, Sites і Labels.',
          'Визначте 3 пропрієтарні функції Cisco (наприклад, SGT, CleanAir, WGB/Aironet IE), що вимагають явного перепроєктування.'
        ]
      }
    },
    {
      title: 'Mapowanie platform i płaszczyzn sterowania/danych: AireOS vs Catalyst 9800 vs Aruba AOS 8 vs AOS 10 / Central',
      designBrief:
        'Poprawnie przetłumacz korporacyjne architektury bezprzewodowe między Cisco AireOS (5520/8540), Cisco Catalyst 9800 (IOS-XE), HPE Aruba Networking AOS 8 (Mobility Conductor/Controllers) i chmurową AOS 10 (Aruba Central + Gateways).',
      overview:
        'Migracja 2 000 AP w 50 lokalizacjach z Cisco na Arubę to **nigdy nie jest dosłowne tłumaczenie składni CLI**, lecz architektoniczny re-platforming. Cisco rozdziela **tagi Policy/Site/RF** na kontrolerach IOS-XE C9800 (lub stare AP Groups/FlexConnect Groups w AireOS), podczas gdy Aruba przechodzi z **hierarchii Mobility Conductor + klastrów kontrolerów (AOS 8)** na **chmurowe AP + opcjonalne Gateways (AOS 10 / Aruba Central)** z rozproszonym AirGroup i chmurowym AirMatch.',
      keyConcepts: [
        {
          term: 'Zmiana płaszczyzn Management / Control / Data',
          detail: 'AireOS i C9800 utrzymują lokalne/HA-SSO płaszczyzny sterowania (lub monitoring w Catalyst Center). AOS 8 wykorzystuje hierarchiczne Mobility Conductors + klastry Mobility Controllers. **AOS 10** przenosi zarządzanie, AI Insights i AirMatch RF do **Aruba Central**, zostawiając AP autonomiczne (Bridge) lub tunelujące wybrane sieci do **Gateways**.'
        },
        {
          term: 'Tryby przekazywania danych (Flex / Local / Bridge / Tunnel)',
          detail: 'Cisco **Local Mode** (tunel CAPWAP do WLC) odpowiada koncepcyjnie Aruba **Tunnel Mode** (tunel GRE/IPsec/PAPI do klastra Controller/Gateway). Cisco **FlexConnect Local Switching** odpowiada Aruba **Bridge Mode** (lokalny VLAN na porcie switcha). **Mixed Mode** (AOS 10) tuneluje gości do DMZ Gateway, a ruch firmowy mostkuje lokalnie.'
        },
        {
          term: 'Ostrzeżenie o braku parytetu funkcji 1:1',
          detail: 'Własnościowe mechanizmy **nie** przenoszą się 1:1: Cisco CleanAir/TrustSec SGT, Aironet IE, CCKM i niestandardowe makra AireOS CLI wymagają świadomego przeprojektowania w oparciu o Aruba AppRF, role Policy Enforcement Firewall (PEF), 802.11r/OKC oraz ClearPass VSAs.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: rozstrzygnij **AOS 8 (lokalny Mobility Conductor) vs AOS 10 (chmura Aruba Central)** na starcie na bazie wymagań suwerenności danych w 10 krajach, zakładów OT bez dostępu do sieci (air-gapped), przetrwania awarii WAN i OPEX licencji — AP na AOS-10 NIE wspierają tradycyjnej lokalnej konfiguracji WWW od kontrolera.',
        'Wymiarowanie klastra Gateways: w lokalizacjach AOS 10 w trybie tunnel/mixed dobieraj klastry Gateway pod **szczytowe pasmo, limity tabel sesji, narzut IPsec/GRE i awarię N+1**, aby utrata jednego Gateway nie przerywała aktywnych sesji magazynowych.',
        'Warunek wstępny i ryzyko: nigdy nie zakładaj, że istniejący config AOS-8 lub running-config Cisco C9800 można bezpiecznie „auto-zaimportować” do Aruba Central AOS-10 — persony grup (UI/template vs AP vs Gateway) muszą być czysto zaprojektowane przed dodaniem pierwszego produkcyjnego AP.',
        'Deterministyczne wycofanie: utrzymuj stare kontrolery HA AireOS/C9800 uruchomione, licencjonowane i osiągalne w VLAN-ach zarządzających przez cały cykl fal migracyjnych aż do ukończenia 30-dniowego okresu stabilizacji SLA w każdym regionie.'
      ],
      cliTitles: [
        'Porównawcze polecenia inwentaryzacji (Cisco C9800 vs Aruba AOS 8 — Simulated)',
        'Manifest projektu person grup AOS 10 / Aruba Central (Simulated JSON)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zrzuty inwentaryzacji jasno mapują obiekty WLAN/Tag z C9800 na AP-Groups w Aruba AOS-8 lub Central Groups w AOS-10 z jawnym wyborem bridge/tunnel dla każdego SSID.',
      comparisonTable: {
        title: 'Mapowanie platform bezprzewodowych: Cisco vs HPE Aruba Networking',
        headers: ['Funkcja / płaszczyzna', 'Cisco AireOS (5520/8540)', 'Cisco Catalyst 9800 (IOS-XE)', 'Aruba AOS 8 (MC/MM)', 'Aruba AOS 10 (Central)'],
        rows: [
          ['Centralna orkiestracja', 'Prime Infrastructure', 'Catalyst Center', 'Mobility Conductor (MM/MCR)', 'HPE Aruba Networking Central'],
          ['Grupowanie logiczne AP', 'AP Group + FlexConnect Group', 'Site Tag + Policy Tag + RF Tag', 'AP Group + Virtual AP (VAP)', 'Central Group + Site + Label'],
          ['Scentralizowane tunelowanie', 'Local Mode (CAPWAP)', 'Local Mode (CAPWAP)', 'Tunnel / Decrypt-Tunnel (GRE)', 'Tunnel / Mixed Mode -> Gateway'],
          ['Lokalny wyłom (breakout)', 'FlexConnect Local Switching', 'FlexConnect Local Switching', 'Bridge Mode (IAP/Controller)', 'Bridge Mode (AP local VLAN)'],
          ['Optymalizacja RF', 'RRM (DCA/TPC/FRA)', 'RRM (DCA/TPC/FRA/AI-RRM)', 'ARM / AirMatch', 'Chmurowy AirMatch (AI-driven)'],
          ['Konstrukcja polityki', 'WLAN + Interface + ACL/SGT', 'WLAN + Policy Profile + SGT', 'AAA Profile + User Role (PEF)', 'Central Role + PEF + GW Policy'],
          ['mDNS / casting', 'mDNS Gateway / Snooping', 'Wide-Area Bonjour / mDNS', 'Controller AirGroup', 'Distributed AP AirGroup']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po przełączeniu oddziału 50 AP z FlexConnect na AOS 10 Tunnel Mode ruch SaaS/skanerów zapycha łącze WAN',
          causes: [
            'Inżynier domyślnie wrzucił wszystkie SSID w Gateway Tunnel Mode zamiast odwzorować lokalne przełączanie Cisco FlexConnect (Bridge Mode).'
          ],
          resolution: [
            'Rozdziel tryby per SSID: przenieś firmowe/OT lokalne VLAN SSID do **Bridge Mode** (sprawdzając trunkowanie VLAN-ów na portach), zostawiając wyłącznie Guest/DMZ w tunelu do Gateway.'
          ]
        },
        {
          symptom: 'Oddział w regionie o niestabilnym WAN traci widoczność w chmurze podczas przerw ISP',
          causes: [
            'AOS 10 korzysta z telemetrii HTTPS/WebSocket do Aruba Central; zespół obawiał się, że spadnie również lokalny ruch klientów.'
          ],
          resolution: [
            'Zweryfikuj **ciągłość płaszczyzny danych**: aktywni klienci bridged/tunneled nadal przekazują ruch, a lokalne profile PSK/survivability pozostają w pamięci podręcznej podczas chwilowych odcięć Central — udokumentuj to w runbookach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki jest największy błąd architektoniczny przy przejściu z Cisco AireOS/C9800 na Aruba AOS 10?',
          a: 'B1-B2: Traktowanie migracji jak kopiowania konfiguracji zamiast projektowania pod nową platformę. Szczegół Senior: AOS 10 przenosi inteligencję sterowania i RF (AirMatch, Distributed AirGroup) do Aruba Central i zastępuje hierarchie kontrolerów AP + opcjonalnymi Gateways. Ślepe kopiowanie VLAN-per-SSID lub tunelowanie lokalizacji FlexConnect przez wąski WAN psuje wydajność i marnuje zalety ról PEF.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak tagi Policy/Site/RF w Cisco Catalyst 9800 przekładają się na Aruba AOS 8 i AOS 10?',
          a: 'B1-B2: Cisco dzieli ustawienia na 3 osobne tagi; Aruba grupuje je w AP Groups lub Central Groups. Szczegół Senior: C9800 rozdziela **Policy** (SSID→PolicyProfile), **Site** (AP Join + Flex) i **RF** (profile 2,4/5/6 GHz). AOS 8 łączy Virtual AP, profile RF i prowizję w AP Groups; AOS 10 porządkuje AP/Gateways poprzez **Central Groups** (konfig), **Sites** (lokalizacja/topologia) oraz **Labels** (filtrowanie).',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij różnicę między Mixed Mode w Arubie a FlexConnect Local Switching w Cisco.',
          a: 'B1-B2: Oba puszczają ruch zaufany lokalnie, a niezaufany bezpiecznie tunelują. Szczegół Senior: Cisco C9800 wiąże WLAN z Policy Profile bez `central switching` dla lokalnego wyłomu FlexConnect, kotwicząc gości w DMZ WLC. Aruba AOS 10 pozwala pojedynczemu AP **mostkować** VLAN-y firmowe/OT lokalnie na switchu i jednocześnie **tunelować** Guest/ruch wrażliwy szyfrowanym tunelem do klastra Gateway.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy wybrałbyś lokalny AOS 8 zamiast chmurowego AOS 10 dla firmy produkcyjnej?',
          a: 'B1-B2: Gdy surowe przepisy prawne lub zakładowe zabraniają zarządzania w chmurze. Szczegół Senior: Jeśli izolowane fabryki OT (air-gapped), regulacje rezydencji danych lub polityki bezpieczeństwa blokują ruch telemetryczny do Aruba Central, AOS 8 (lub Central On-Premises, gdzie wspierany) utrzymuje pełną kontrolę lokalną — podczas gdy rozproszone biura i magazyny zyskują prostotę AOS 10.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 1-stronicowy schemat translacji architektury Cisco → Aruba',
        objectives: ['Przykładowa topologia 50 lokalizacji (40 oddziałów, 8 fabryk, 2 HQ)', 'Powyższa tabela mapowania'],
        steps: [
          'Przypisz każdy archetyp lokalizacji do trybu **Bridge**, **Tunnel** lub **Mixed Mode** na bazie pasma WAN i projektu VLAN.',
          'Zmapuj każdy tag Policy/Site/RF C9800 na docelowe Aruba Central Groups, Sites i Labels.',
          'Wskaż 3 własnościowe funkcje Cisco (np. SGT, CleanAir, WGB/Aironet IE) wymagające jawnego przeprojektowania.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. wifi-mig-ssid-security-vlan-mapping
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-ssid-security-vlan-mapping',
    {
      title: 'Зіставлення SSID, безпеки, VLAN, AAA Override і SGT із ролями Aruba та PEF Bridge/Tunnel',
      designBrief:
        'Перенести кожен старий SSID Cisco, параметри AKM/WPA2/WPA3, мапування VLAN, AAA Override, завантажуваний ACL і TrustSec SGT у спрощені ролі Aruba Policy Enforcement Firewall (PEF), призначення VSA та VLAN для Bridge/Tunnel.',
      overview:
        'Парк Cisco за 10 років зазвичай накопичує **10–15 розрослих SSID** (окремо для кожного відділу, групи сканерів, підрядника та винятку сайту). Міграція Cisco → Aruba — найкраща нагода **сконсолідувати їх до 3–4 SSID** (наприклад, Corp 802.1X, OT/Legacy PSK/MAB, Guest, опційно IoT), перенісши мікросегментацію із хаосу VLAN у **стейтфул-ролі Aruba User Roles (PEF)**.',
      keyConcepts: [
        {
          term: 'Консолідація SSID і накладні витрати на beacon-кадри',
          detail: 'Кожен відкритий SSID випромінює службові beacon-кадри приблизно кожні 102,4 ms на кожному радіо на найнижчій базовій швидкості. Скорочення з 8 SSID до 3–4 помітно знижує марну витрату ефіру — особливо на 2,4 GHz і в багатоантенних складських проходах.'
        },
        {
          term: 'Cisco ACL/SGT проти стейтфул-ролі Aruba User Role',
          detail: 'Вбудований **Policy Enforcement Firewall (PEF)** в Aruba прив’язує стейтфул-правила L3/L4/AppRF, мітки QoS DSCP, обмеження швидкості та VLAN напряму до **User Role** (повертається через `Aruba-User-Role` VSA 14823-1), замінюючи плоскі безстановий Cisco ACL або теги SGT на комутаторах.'
        },
        {
          term: 'Стратегія VLAN: статичний проти AAA-пулу проти Role VLAN',
          detail: 'У Cisco C9800 VLAN часто задається комбінацією Policy Profile + FlexConnect VLAN-Name + ISE `Tunnel-Private-Group-ID`. В Aruba іменовані пули VLAN або похідні від ролі VLAN зменшують вичерпання підмереж, зберігаючи чисті межі.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: ніколи сліпо не вмикайте WPA3-Enterprise/SAE або PMF-Mandatory на консолідованих SSID без перевірки **100% старих версій драйверів сканерів, планшетів та macOS/Windows** — використовуйте перехідний режим (`WPA2/WPA3`) ЛИШЕ після тестування (деякі старі сканери відхиляють навіть transition mode!).',
        'Заміна SGT: там, де кампуси Cisco покладалися на матриці TrustSec SGT через SXP/inline-теги на фаєрволах/ядрі, середовище Aruba виконує політики L3/L4/додатків просто в **ролі PEF на Gateway/AP** і за бажанням передає контекст **User-ID/syslog** на вищестоящі NGFW або ClearPass.',
        'Передумова та ризик: уникайте зміни точних продакшн **рядків SSID (чутливі до регістру!)** або AKM безпеки в день перемикання, якщо кампанія EMM/MDM заздалегідь не розгорнула нові профілі Wi-Fi — інакше тисячі ноутбуків і сканерів мовчки перестануть підключатися.',
        'Детермінований відкат: збережіть точні старі назви SSID, VLAN ID і шлюзи підмереж на майданчиках під час хвиль; у разі збою недокументованого OT-додатка поверніть AP на порти Cisco або відкотіть жорсткі ролі ClearPass до дозвільних перехідних ACL (`allow-log-only`).'
      ],
      cliTitles: [
        'Зіставлення Policy/ACL Cisco C9800 і стейтфул-ролі Aruba PEF (Simulated)',
        'Фрагмент таблиці перекладу RADIUS-атрибутів / VSA (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кожен старий об’єкт Cisco VLAN/ACL/SGT явно перекладається на стейтфул-роль Aruba `user-role` і VSA `Aruba-User-Role` із логуванням `deny log` до бойового перемикання.',
      comparisonTable: {
        title: 'Зіставлення конструкцій SSID і безпеки: Cisco → Aruba',
        headers: ['Стара конструкція Cisco', 'Цільовий еквівалент Aruba', 'Ризик / підводний камінь міграції'],
        rows: [
          ['WLAN Profile (`SSID`, AKM, PMF)', 'SSID Profile + Virtual AP (VAP)', 'Регістр літер і WPA3-transition ламають старі драйвери'],
          ['`Airespace-ACL-Name` / dACL', '`Aruba-User-Role` (PEF stateful ACL)', 'Порядок правил stateless vs stateful і зворотний трафік'],
          ['`Tunnel-Private-Group-Id`', 'Role VLAN / `Aruba-User-Vlan` / Pool', 'Перевірте untagged vs tagged trunk у Bridge Mode'],
          ['TrustSec SGT (`cts:sgt`)', 'PEF Role + Firewall User-ID / Policy', 'Немає нативного inline SGT заголовка на не-Cisco комутаторах'],
          ['Central WebAuth (CWA redirect)', 'ClearPass Guest Captive Portal Role', 'Незбіг сертифіката порталу FQDN викликає попередження браузера']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти успішно проходять RADIUS (Access-Accept) на Aruba, отримують IP, але не мають доступу до WMS чи внутрішнього DNS',
          causes: [
            'Повернута назва `Aruba-User-Role` не збігається за регістром із роллю, створеною на AP/Gateway (клієнт падає в обмежувальну роль `logon`).',
            'У стейтфул session ACL PEF забули дозволити `svc-dns` / `svc-dhcp` або аліас цільової підмережі.'
          ],
          resolution: [
            'Перевірте `show user-table` на Gateway/AP для фактично призначеної ролі та лічильники спрацювань (`show rights <role>`).',
            'Коротко запустіть сухий прогін `allow any any log` на пілотних VLAN, щоб зафіксувати недокументовані порти OT перед блокуванням.'
          ]
        },
        {
          symptom: 'Половина старих складських сканерів зникає після ввімкнення нового консолідованого SSID WPA2/WPA3 Transition Mode',
          causes: [
            'Старі чіпсети/сапліканти не можуть розібрати елементи RSNXE / SAE transition або прапори обов’язкового PMF у beacon-кадрах.'
          ],
          resolution: [
            'Негайно поверніть SSID сканерів на чистий WPA2-AES (`PMF disabled/optional`) до перевірки оновлень драйверів OEM.',
            'Тримайте сучасні ноутбуки з WPA3 на окремому SSID або плануйте оновлення сканерів окремою фазою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому скорочення з 10 SSID до 3–4 відчутно покращує роботу складського Wi-Fi?',
          a: 'B1-B2: Кожен SSID постійно оголошує про себе в ефірі, витрачаючи дорогоцінний радіочас. Детальніше рівня Senior: Кожен активний BSSID розсилає beacon-кадри ~10 разів/с на найнижчій обов’язковій базовій швидкості (та збирає окремі probe responses). Зменшення 10 SSID до 3–4 різко знижує службовий оверхед — особливо на 2,4 GHz і в завантажених пленумах.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому фундаментальна різниця між безстановим Cisco ACL/dACL та Aruba PEF User Role?',
          a: 'B1-B2: Ролі Aruba розуміють сесії трафіку, додатки, QoS і VLAN разом в одному пакеті. Детальніше рівня Senior: Класичні WLAN ACL фільтрують L3/L4 без стану. Policy Enforcement Firewall (PEF) в Aruba відстежує стан з’єднань, розпізнає L7-сигнатури (AppRF), призначає DSCP QoS, ліміти смуги та деривацію VLAN всередині однієї ролі через `Aruba-User-Role`.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо Cisco ISE відправить `Airespace-ACL-Name` точці Aruba під час поетапної міграції?',
          a: 'B1-B2: Aruba не розуміє специфічні правила Cisco і просто ігнорує або відхиляє їх. Детальніше рівня Senior: Атрибути VSA використовують номери IANA Enterprise (Cisco `9`/Airespace `14179` проти Aruba `14823`). Aruba очікує стандартний RFC (`Tunnel-Private-Group-Id`) або `Aruba-User-Role`. Залишені правила Cisco в ISE відправляють клієнтів у карантинну роль за замовчуванням.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час заміни 2 000 AP варто максимально зберігати точну назву SSID та AKM безпеки?',
          a: 'B1-B2: Щоб тисячі ноутбуків і сканерів автоматично перепідключились без ручного налаштування кожного пристрою. Детальніше рівня Senior: Зміна написання/регістру SSID, типу EAP або вимог WPA3/PMF вимагає скоординованого пушу профілів через EMM/MDM на 50 майданчиків — множачи ризик збою й навантаження на helpdesk. Розділяйте заміну заліза й посилення політик безпеки на різні вікна змін.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Звести 9 старих SSID Cisco до 4 цільових ролей Aruba',
        objectives: ['Старий перелік (Corp, Exec, Printers, Scanners, AGV, Guest, Contractors, IoT, Voice)', 'Таблиця зіставлення VSA'],
        steps: [
          'Згрупуйте надлишкові SSID у 4 цільові (`CORP-1X`, `OT-LEGACY`, `IOT-MPSK`, `GUEST`).',
          'Напишіть стейтфул Aruba PEF ACL для `ROLE-IND-SCANNER`, що дозволяє доступ лише до WMS (`198.51.100.0/24`), DNS, NTP і DHCP.',
          'Задокументуйте вікно сухого прогону `permit any log` і точний відкат на дозвільну перехідну роль.'
        ]
      }
    },
    {
      title: 'Mapowanie SSID, bezpieczeństwa, VLAN, AAA Override i SGT na role Aruba oraz PEF Bridge/Tunnel',
      designBrief:
        'Zmapuj każdy stary SSID Cisco, ustawienia AKM/WPA2/WPA3, VLAN, AAA Override, pobieralny ACL i TrustSec SGT na uproszczone role Aruba Policy Enforcement Firewall (PEF), przypisania VSA oraz VLAN-y Bridge/Tunnel.',
      overview:
        'Dziesięcioletnia flota Cisco zwykle gromadzi **10–15 rozrośniętych SSID** (osobne dla działów, skanerów, podwykonawców i wyjątków). Migracja Cisco → Aruba to najlepsza okazja do **konsolidacji do 3–4 SSID** (np. Corp 802.1X, OT/Legacy PSK/MAB, Guest, opcjonalnie IoT) oraz przeniesienia mikrosegmentacji z chaosu VLAN-ów do **stanowych ról Aruba User Roles (PEF)**.',
      keyConcepts: [
        {
          term: 'Konsolidacja SSID i narzut ramek beacon',
          detail: 'Każdy rozgłaszany SSID wysyła ramki beacon co ok. 102,4 ms na każdym radiu z najniższą prędkością bazową. Zejście z 8 SSID do 3–4 zauważalnie obniża marnotrawstwo czasu antenowego — zwłaszcza na 2,4 GHz i w gęstych alejkach magazynowych.'
        },
        {
          term: 'Cisco ACL/SGT vs stanowa rola Aruba User Role',
          detail: 'Wbudowany **Policy Enforcement Firewall (PEF)** w Arubie łączy stanowe reguły L3/L4/AppRF, znaczniki QoS DSCP, limity pasma i VLAN bezpośrednio w **User Role** (zwracanej przez `Aruba-User-Role` VSA 14823-1), zastępując płaskie bezstanowe ACL-e Cisco lub tagi SGT po stronie przełączników.'
        },
        {
          term: 'Strategia VLAN: statyczny vs pula AAA vs Role VLAN',
          detail: 'W Cisco C9800 VLAN-y często mapowane są przez Policy Profile + FlexConnect VLAN-Name + ISE `Tunnel-Private-Group-ID`. W Arubie nazwane pule VLAN lub VLAN-y wynikające z roli ograniczają wyczerpywanie podsieci przy czystych granicach.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: nigdy nie włączaj na ślepo WPA3-Enterprise/SAE ani PMF-Mandatory na skonsolidowanych SSID bez przetestowania **100% starszych sterowników skanerów, tabletów i macOS/Windows** — tryb przejściowy (`WPA2/WPA3`) wdrażaj WYŁĄCZNIE po walidacji (niektóre stare skanery odrzucają także transition mode!).',
        'Zastąpienie SGT: tam, gdzie kampusy Cisco polegały na macierzach TrustSec SGT przez SXP/inline-tagging, Aruba egzekwuje polityki L3/L4/aplikacji prosto w **roli PEF na Gateway/AP** i opcjonalnie wysyła kontekst **User-ID/syslog** do nadrzędnych NGFW lub ClearPass.',
        'Warunek wstępny i ryzyko: unikaj zmiany dokładnych **nazw produkcyjnych SSID (wielkość liter ma znaczenie!)** ani AKM w dniu przełączenia, jeśli EMM/MDM nie rozesłało wcześniej nowych profili — inaczej tysiące laptopów i skanerów przestaną się automatycznie łączyć.',
        'Deterministyczne wycofanie: zachowaj dokładne stare nazwy SSID, ID VLAN-ów i bramy podsieci podczas fal przełączeń; w razie awarii nieudokumentowanej aplikacji OT cofnij AP na porty Cisco lub cofnij restrykcyjne role ClearPass do przejściowych ACL-i (`allow-log-only`).'
      ],
      cliTitles: [
        'Mapowanie Policy/ACL Cisco C9800 na stanową rolę Aruba PEF (Simulated)',
        'Fragment tabeli tłumaczenia atrybutów RADIUS / VSA (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): każdy stary obiekt Cisco VLAN/ACL/SGT mapuje się jawnie na stanową rolę Aruba `user-role` i VSA `Aruba-User-Role` z widocznością `deny log` przed przełączeniem produkcyjnym.',
      comparisonTable: {
        title: 'Mapowanie konstrukcji SSID i bezpieczeństwa: Cisco → Aruba',
        headers: ['Stara konstrukcja Cisco', 'Docelowy odpowiednik Aruba', 'Ryzyko / pułapka migracyjna'],
        rows: [
          ['WLAN Profile (`SSID`, AKM, PMF)', 'SSID Profile + Virtual AP (VAP)', 'Wielkość liter i WPA3-transition psują stare sterowniki'],
          ['`Airespace-ACL-Name` / dACL', '`Aruba-User-Role` (PEF stateful ACL)', 'Kolejność reguł stateless vs stateful i ruch powrotny'],
          ['`Tunnel-Private-Group-Id`', 'Role VLAN / `Aruba-User-Vlan` / Pool', 'Sprawdź untagged vs tagged trunk w Bridge Mode'],
          ['TrustSec SGT (`cts:sgt`)', 'PEF Role + Firewall User-ID / Policy', 'Brak natywnego nagłówka SGT inline na switchach innych niż Cisco'],
          ['Central WebAuth (CWA redirect)', 'ClearPass Guest Captive Portal Role', 'Niezgodność certyfikatu FQDN portalu wywołuje alerty przeglądarki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci uwierzytelniają się poprawnie (Access-Accept) na Arubie, dostają IP, lecz nie docierają do WMS lub wewnętrznego DNS',
          causes: [
            'Zwrócona nazwa `Aruba-User-Role` nie pasuje co do wielkości liter do roli na AP/Gateway (klient spada do restrykcyjnej roli `logon`).',
            'W stanowej sesyjnej ACL PEF zabrakło `svc-dns` / `svc-dhcp` lub aliasu podsieci docelowej.'
          ],
          resolution: [
            'Sprawdź `show user-table` na Gateway/AP pod kątem faktycznie przypisanej roli oraz liczników trafień (`show rights <role>`).',
            'Uruchom krótko testowy wpis `allow any any log` na pilotażowych VLAN-ach, by wychwycić nieudokumentowane porty OT przed blokadą.'
          ]
        },
        {
          symptom: 'Połowa starych skanerów magazynowych znika po włączeniu nowego skonsolidowanego SSID WPA2/WPA3 Transition Mode',
          causes: [
            'Starsze chipsety/suplikanty nie potrafią zinterpretować elementów RSNXE / SAE transition albo flag obowiązkowego PMF w ramkach beacon.'
          ],
          resolution: [
            'Natychmiast cofnij SSID skanerów do czystego WPA2-AES (`PMF disabled/optional`) do czasu weryfikacji aktualizacji sterowników OEM.',
            'Trzymaj nowoczesne laptopy z WPA3 na osobnym SSID lub rozdziel odświeżenie floty skanerów na osobny etap.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego redukcja z 10 SSID do 3–4 istotnie poprawia wydajność magazynowego Wi-Fi?',
          a: 'B1-B2: Każdy SSID stale ogłasza się w powietrzu, marnując cenny czas radiowy. Szczegół Senior: Każdy aktywny BSSID nadaje ramki beacon ~10 razy/s z najniższą obowiązkową stawką bazową (i prowokuje osobne probe responses). Zejście z 10 do 3–4 SSID mocno tnie narzut zarządzania — szczególnie na 2,4 GHz i w zatłoczonych halach.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest fundamentalna różnica między bezstanowym Cisco ACL/dACL a Aruba PEF User Role?',
          a: 'B1-B2: Role Aruby rozumieją sesje ruchu, aplikacje, QoS i VLAN razem w jednym pakiecie. Szczegół Senior: Klasyczne WLAN ACL filtrują L3/L4 bezstanowo. Policy Enforcement Firewall (PEF) w Arubie śledzi stan połączeń, rozpoznaje sygnatury L7 (AppRF), nadaje DSCP QoS, limity pasma i derywację VLAN w jednej roli przydzielanej przez `Aruba-User-Role`.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy Cisco ISE wyśle `Airespace-ACL-Name` do AP Aruby w trakcie migracji etapowej?',
          a: 'B1-B2: Aruba nie rozumie reguł specyficznych dla Cisco i je ignoruje lub odrzuca. Szczegół Senior: Atrybuty VSA używają numerów IANA Enterprise (Cisco `9`/Airespace `14179` vs Aruba `14823`). Aruba oczekuje standardu RFC (`Tunnel-Private-Group-Id`) lub `Aruba-User-Role`. Pozostawione polityki Cisco w ISE zrzucają klientów do domyślnej roli kwarantanny.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przy wymianie 2 000 AP warto zachować identyczną nazwę SSID i AKM bezpieczeństwa?',
          a: 'B1-B2: Aby tysiące laptopów i skanerów automatycznie się połączyły bez dotykania każdego urządzenia. Szczegół Senior: Zmiana pisowni/wielkości liter SSID, typu EAP czy wymagań WPA3/PMF zmusza do skoordynowanego pchnięcia profili EMM/MDM na 50 lokalizacji — mnożąc ryzyko awarii i liczbę zgłoszeń. Rozdzielaj wymianę sprzętu od podnoszenia standardów bezpieczeństwa.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konsolidacja 9 starych SSID Cisco do 4 docelowych ról Aruba',
        objectives: ['Stara lista (Corp, Exec, Printers, Scanners, AGV, Guest, Contractors, IoT, Voice)', 'Tabela mapowania VSA'],
        steps: [
          'Zredukuj nadmiarowe SSID do 4 docelowych (`CORP-1X`, `OT-LEGACY`, `IOT-MPSK`, `GUEST`).',
          'Napisz stanową ACL Aruba PEF dla `ROLE-IND-SCANNER` zezwalającą wyłącznie na WMS (`198.51.100.0/24`), DNS, NTP i DHCP.',
          'Udokumentuj okno testowe `permit any log` oraz dokładne wycofanie do roli przejściowej.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. wifi-mig-ise-to-clearpass-aaa-certs
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-ise-to-clearpass-aaa-certs',
    {
      title: 'Міграція Cisco ISE → Aruba ClearPass: політики, DUR/dACL, ланцюги PKI CA і порти CoA RFC 5176',
      designBrief:
        'Провести безперебійну міграцію AAA/NAC із Cisco ISE на HPE Aruba Networking ClearPass Policy Manager — включно зі shared secrets NAD, різницею VSA/DUR/dACL, довірою ланцюжків PKI CA для EAP-TLS, розбіжностями портів CoA UDP 1700 проти 3799 та співіснуванням двох NAC.',
      overview:
        'Заміна точок доступу Wi-Fi **одночасно зі зміною рушія NAC (ISE → ClearPass)** — найризикованіший етап будь-якої корпоративної міграції. Більшість аварій першого дня зводяться до чотирьох проґавлених основ: **відсутні ланцюги Root/Intermediate CA** на серверних сертифікатах RADIUS, **несумісні UDP-порти CoA/DM** (`1700` старий Cisco проти `3799` RFC 5176), **незареєстровані IP AP/Gateway NAD** у ClearPass або **несумісність Downloadable User Roles (DUR) проти Cisco dACL**.',
      keyConcepts: [
        {
          term: 'Схема поетапного запуску Dual-NAC',
          detail: 'Найкраща практика відокремлює міграцію заліза від міграції NAC: **Варіант А** тимчасово автентифікує нові AP/Gateways Aruba на чинному Cisco ISE (повертаючи Aruba VSA через окремий Policy Set!). **Варіант Б** розгортає ClearPass паралельно, спочатку повертаючи Cisco VSA/dACL, а потім перемикає бездротові NAD після успіху пілоту.'
        },
        {
          term: 'Ланцюг PKI CA і довіра сертифіката сервера (EAP-TLS / PEAP)',
          detail: 'Кінцеві точки перевіряють **сертифікат RADIUS-сервера** (CN/SAN і повний ланцюг видавців CA) до встановлення довіри новому вузлу ClearPass. Якщо ClearPass використовує інший проміжний CA, ніж ISE (або пропускає EKU `Server Authentication` / проміжний сертифікат), пристрої Windows/macOS/Android видають запит або мовчки обривають TLS!'
        },
        {
          term: 'Невідповідність портів CoA / Disconnect-Message (RFC 5176)',
          detail: 'RFC 5176 стандартизує RADIUS CoA/DM на **UDP/3799**. Старі версії Cisco IOS/AireOS часто слухали **UDP/1700**. Політики міжмережевих екранів між ClearPass і ISE мають явно дозволяти як **UDP 1812/1813** (auth/acct), так і **UDP 3799** (та `1700`, де ще лишилися старі Cisco NAD).'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: ніколи не вдавайтеся до спрощень «вимкнути перевірку сертифіката сервера» на корпоративних ноутбуках/планшетах — це відкриває елементарну крадіжку облікових даних через evil-twin. Завжди випускайте RADIUS-сертифікати ClearPass із **того самого довіреного корпоративного Root CA** (що збігається з прикріпленими CA/SAN у GPO/MDM).',
        'Масштаб DUR проти dACL: ClearPass **Downloadable User Roles (DUR)** завантажують повний синтаксис стейтфул-ролей на комутатори AOS-CX/Gateways, вимагаючи явно досяжного HTTPS/API/сервісного облікового запису (перевірте довіру сертифіката між NAD і ClearPass!). Перевірте розмір кластера ClearPass Publisher/Subscriber HA і **затримку звернень до AD** у 10 країнах.',
        'Передумова та ризик: ніколи не перемикайте адреси RADIUS усіх 50 майданчиків однієї ночі та НІКОЛИ не видаляйте старі записи ISE NAD / shared secrets до закриття фінального вікна відкату — тримайте старі ISE Policy Sets живими з дзеркальним доступом до AD/PKI.',
        'Детермінований відкат: тримайте обидва сервери — ISE (`192.0.2.20`) та ClearPass (`198.51.100.20`) — у групі Authentication Server Group кожного майданчика з задокументованим пріоритетом; відкат проблемного сайту повертає пріоритет первинного сервера на ISE менш ніж за 5 хвилин.'
      ],
      cliTitles: [
        'Матриця готовності фаєрвола RADIUS / CoA та подвійного сервера (Simulated)',
        'Перевірка CoA та серверної групи на Aruba Gateway / AOS 8 (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show aaa rfc-3576-server statistics` показує збалансовані лічильники CoA ACK на UDP/3799, а RADIUS Access-Accept стабільно ростуть із нулем відмов через невірний shared secret або ланцюг сертифікатів.',
      comparisonTable: {
        title: 'Порівняння Cisco ISE та HPE Aruba Networking ClearPass',
        headers: ['Вимір NAC', 'Cisco ISE', 'Aruba ClearPass Policy Manager', 'Ключова перевірка міграції'],
        rows: [
          ['Модель кластера', 'Персони PAN / MnT / PSN', 'Publisher + Standby Pub + Subscribers', 'Ставте локальних Subscribers ближче до віддалених регіонів'],
          ['Динамічні ролі', 'dACL / `Airespace-ACL-Name` / SGT', '`Aruba-User-Role` / DUR (AOS-CX/GW)', 'Перевірте довіру сертифіката DUR і регістр назв ролей'],
          ['Порт CoA / Disconnect', 'UDP/1700 (старий) або UDP/3799', 'UDP/3799 (RFC 5176)', 'Оновіть ACL фаєрвола й `rfc-3576` на NAD'],
          ['Мультивендорність', 'Сильний Cisco, помірна для 3rd-party', 'Нативна широка підтримка різних вендорів', 'Перепрофілюйте IoT/OT (MAC OUI/DHCP/HTTP)'],
          ['Адміністрування (TACACS+)', 'Вбудована ліцензія Device Admin', 'Вбудована ліцензія TACACS+', 'Мігруйте SSH/TACACS+ окремо від хвилі 802.1X']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ноутбуки Windows мовчки провалюють EAP-TLS на Aruba з «Unable to verify server identity», тоді як iOS працює або питає підтвердження',
          causes: [
            'FQDN із CN/SAN RADIUS-сертифіката ClearPass відсутній у списку дозволених `Trusted Server Names` GPO/Intune.',
            'ClearPass віддав лише листовий сертифікат без проміжного ланцюга CA.'
          ],
          resolution: [
            'Перевірте ланцюг пакетів EAP-TLS `ServerHello` / `Certificate` і причину відмови в ClearPass Access Tracker.',
            'Перевипустіть сертифікат із повним корпоративним ланцюгом CA + SAN FQDN або додайте новий FQDN ClearPass у список довірених GPO/MDM *за тижні до* перемикання.'
          ]
        },
        {
          symptom: 'Гостьовий портал успішно автентифікує користувача в ClearPass, але клієнт назавжди застрягає на сторінці входу',
          causes: [
            'Фаєрвол між ClearPass Subscriber і Aruba AP/Gateway тихо блокує пакети RFC 5176 CoA **UDP/3799**.',
            'Незбіг shared secret між запитом RADIUS CoA та конфігом `rfc-3576-server` на AP/Gateway.'
          ],
          resolution: [
            'Перевірте аудит CoA у ClearPass Access Tracker і `show aaa rfc-3576-server statistics` на Gateway на нуль прийнятих пакетів або помилки автентифікатора.',
            'Відкрийте UDP/3799 двосторонньо (stateful return) і звірте точний shared secret.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НІКОЛИ не можна міняти бездротове залізо Cisco→Aruba І рушій NAC ISE→ClearPass в одну й ту саму ніч перемикання?',
          a: 'B1-B2: Зміна двох величезних систем одночасно подвоює час пошуку несправності. Детальніше рівня Senior: Коли клієнт не підключається, потрібно миттєво розділити RF/L2/NAD від AAA/PKI/AD. Перехідний міст dual-NAC (або AP Aruba тимчасово на ISE з Aruba VSA, або готовий ClearPass заздалегідь) зменшує радіус ураження та зберігає миттєвий детермінований відкат.',
          difficulty: 'Principal'
        },
        {
          q: 'Що викликає тихі збої EAP-TLS на Windows під час переходу з ISE на ClearPass, навіть якщо обидва сертифікати від одного Root CA?',
          a: 'B1-B2: Windows перевіряє точну назву сервера в сертифікаті, а не лише CA. Детальніше рівня Senior: Корпоративні профілі GPO/Intune закріплюють очікувані FQDN RADIUS (наприклад, `ise-psn*.corp-lab.example`). Якщо ClearPass показує `cppm-sub1.corp-lab.example` без попереднього оновлення списку довіри клієнтів (або без проміжного CA чи Server Auth EKU), Windows тихо обриває з’єднання.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка розбіжність UDP-портів найчастіше ламає CoA гостьового WebAuth після міграції зі старого Cisco на Aruba?',
          a: 'B1-B2: Старі пристрої Cisco інколи використовували UDP 1700, а Aruba та стандарт RFC 5176 — UDP 3799. Детальніше рівня Senior: Автентифікація (`1812`) проходить успішно, маскуючи проблему, поки гість не відправить форму порталу й ClearPass не надішле CoA Role-Change на UDP/3799 — який старі правила фаєрвола для UDP/1700 мовчки дропають.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо ClearPass Access Tracker показує «Access-Accept», але користувач все одно без інтернету — куди дивитись далі?',
          a: 'B1-B2: Перевірте, яку роль/VLAN відправив ClearPass і чи дійсно застосувала її AP/комутатор. Детальніше рівня Senior: Перевірте точний регістр `Aruba-User-Role` на Gateway/AP (`show user-table`), переконайтеся, що PEF ACL ролі пропускає DHCP/DNS/шлюз, перевірте native/tagged VLAN trunking на порту комутатора та вільні адреси в пулі DHCP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План передперемикального аудиту паритету ISE→ClearPass та PKI',
        objectives: ['Чеклист RFC 5176/5216', 'Приклад матриці переходу dual-NAC'],
        steps: [
          'Опишіть точну послідовність розв’язання: **Фаза 1** (ClearPass live + AD/CA + підготовка GPO SAN), **Фаза 2** (пілотні AP Aruba на ClearPass), **Фаза 3** (основні хвилі), **Фаза 4** (виведення бездротових NAD з ISE).',
          'Перевірте кожен атрибут сертифіката (`Root CA`, `Intermediate`, `EKU`, `SAN FQDN`, `Expiry > 1 yr`) для RADIUS-сертифікатів ClearPass.',
          'Складіть точні двосторонні правила фаєрвола для 1812/1813, 3799, 1700 (тимчасово), LDAPS 636, NTP 123 і Syslog.'
        ]
      }
    },
    {
      title: 'Migracja Cisco ISE → Aruba ClearPass: egzekwowanie, DUR/dACL, łańcuchy PKI CA i porty CoA RFC 5176',
      designBrief:
        'Przeprowadź bezprzestojową migrację AAA/NAC z Cisco ISE na HPE Aruba Networking ClearPass Policy Manager — obejmując sekrety NAD, różnice VSA/DUR/dACL, zaufanie łańcucha PKI CA w EAP-TLS, rozbieżności portów CoA UDP 1700 vs 3799 oraz koegzystencję dual-NAC.',
      overview:
        'Wymiana punktów dostępowych Wi-Fi **jednocześnie ze zmianą silnika NAC (ISE → ClearPass)** to najbardziej ryzykowna faza każdej migracji. Większość awarii pierwszego dnia wynika z czterech przeoczonych podstaw: **brakujących łańcuchów Root/Intermediate CA** na certyfikatach RADIUS, **niezgodnych portów UDP CoA/DM** (`1700` stary Cisco vs `3799` RFC 5176), **niezarejestrowanych IP AP/Gateway NAD** w ClearPass lub **niekompatybilności Downloadable User Roles (DUR) vs Cisco dACL**.',
      keyConcepts: [
        {
          term: 'Model etapowy Dual-NAC',
          detail: 'Dobra praktyka oddziela wymianę sprzętu od zmiany NAC: **Opcja A** tymczasowo uwierzytelnia nowe AP/Gateways Aruby w istniejącym Cisco ISE (zwracając Aruba VSA w osobnym Policy Set!). **Opcja B** uruchamia ClearPass równolegle, początkowo zwracając Cisco VSA/dACL, a następnie przełącza bezprzewodowe NAD po zaliczeniu pilotażu.'
        },
        {
          term: 'Łańcuch PKI CA i zaufanie certyfikatu serwera (EAP-TLS / PEAP)',
          detail: 'Końcówki sprawdzają **certyfikat serwera RADIUS** (CN/SAN i pełny łańcuch CA) zanim zaufają nowemu węzłowi ClearPass. Jeśli ClearPass używa innego CA pośredniego niż ISE (lub brakuje EKU `Server Authentication` / łańcucha), urządzenia Windows/macOS/Android pytają użytkownika albo po cichu przerywają TLS!'
        },
        {
          term: 'Niezgodność portów CoA / Disconnect-Message (RFC 5176)',
          detail: 'RFC 5176 standaryzuje RADIUS CoA/DM na **UDP/3799**. Starsze wersje Cisco IOS/AireOS często nasłuchiwały na **UDP/1700**. Reguły firewalli dla ClearPass i ISE muszą jawnie przepuszczać **UDP 1812/1813** (auth/acct) oraz **UDP 3799** (i `1700`, gdzie zostają stare Cisco NAD).'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: nigdy nie sięgaj po skróty typu „wyłącz walidację certyfikatu serwera” na firmowych laptopach/tabletach — otwiera to prostą kradzież poświadczeń przez evil-twin. Zawsze wystawiaj certyfikaty RADIUS ClearPass z **tego samego zaufanego firmowego Root CA** (zgodnego z przypiętymi CA/SAN w GPO/MDM).',
        'Skala DUR vs dACL: ClearPass **Downloadable User Roles (DUR)** wysyłają pełną składnię ról stanowych na przełączniki AOS-CX/Gateways, wymagając dostępnego HTTPS/API/konta serwisowego (sprawdź zaufanie certyfikatu między NAD a ClearPass!). Zweryfikuj rozmiar klastra ClearPass Publisher/Subscriber HA oraz **opóźnienie zapytań AD** w 10 krajach.',
        'Warunek wstępny i ryzyko: nigdy nie przełączaj adresów RADIUS wszystkich 50 lokalizacji jednej nocy i NIGDY nie usuwaj starych wpisów ISE NAD / shared secrets przed zamknięciem okna wycofania — utrzymuj stare Policy Sets ISE żywe z dostępem do AD/PKI.',
        'Deterministyczne wycofanie: trzymaj oba serwery — ISE (`192.0.2.20`) i ClearPass (`198.51.100.20`) — w grupie Authentication Server Group każdego oddziału z udokumentowanym priorytetem; wycofanie wadliwej lokalizacji przywraca priorytet na ISE w mniej niż 5 minut.'
      ],
      cliTitles: [
        'Macierz gotowości firewalla RADIUS / CoA i podwójnego serwera (Simulated)',
        'Weryfikacja CoA i grupy serwerów na Aruba Gateway / AOS 8 (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show aaa rfc-3576-server statistics` pokazuje zrównoważone liczniki CoA ACK na UDP/3799 przy rosnących Access-Accept i zerze odrzuceń z powodu złego sekretu lub łańcucha certyfikatów.',
      comparisonTable: {
        title: 'Porównanie Cisco ISE i HPE Aruba Networking ClearPass',
        headers: ['Wymiar NAC', 'Cisco ISE', 'Aruba ClearPass Policy Manager', 'Kluczowe sprawdzenie migracji'],
        rows: [
          ['Model klastra', 'Persony PAN / MnT / PSN', 'Publisher + Standby Pub + Subscribers', 'Stawiaj lokalnych Subscribers blisko odległych regionów'],
          ['Dynamiczne role', 'dACL / `Airespace-ACL-Name` / SGT', '`Aruba-User-Role` / DUR (AOS-CX/GW)', 'Sprawdź zaufanie certyfikatu DUR i wielkość liter ról'],
          ['Domyślny port CoA', 'UDP/1700 (starsze) lub UDP/3799', 'UDP/3799 (RFC 5176)', 'Zaktualizuj ACL firewalla i `rfc-3576` na NAD'],
          ['Wsparcie multi-vendor', 'Silne Cisco, umiarkowane dla innych', 'Natywne szerokie wsparcie wielu dostawców', 'Odtwórz profilowanie IoT/OT (MAC OUI/DHCP/HTTP)'],
          ['Admin urządzeń (TACACS+)', 'Wbudowana licencja Device Admin', 'Wbudowana licencja TACACS+', 'Migruj SSH/TACACS+ osobno od fali 802.1X']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Laptopy Windows po cichu odrzucają EAP-TLS na Arubie z błędem „Unable to verify server identity”, gdy iOS działa lub pyta',
          causes: [
            'FQDN z CN/SAN certyfikatu RADIUS ClearPass brakuje na liście `Trusted Server Names` w GPO/Intune.',
            'ClearPass podaje sam certyfikat końcowy bez łańcucha CA pośredniego.'
          ],
          resolution: [
            'Sprawdź łańcuch pakietów EAP-TLS `ServerHello` / `Certificate` i powód w ClearPass Access Tracker.',
            'Wystaw certyfikat z pełnym łańcuchem CA + SAN FQDN albo dopisz FQDN ClearPass do zaufanej listy GPO/MDM *tygodnie przed* przełączeniem.'
          ]
        },
        {
          symptom: 'Portal gościnny uwierzytelnia użytkownika w ClearPass, ale klient na stałe zostaje na ekranie logowania',
          causes: [
            'Firewall między ClearPass Subscriber a Aruba AP/Gateway po cichu gubi pakiety RFC 5176 CoA **UDP/3799**.',
            'Niezgodność shared secret między żądaniem CoA a konfiguracją `rfc-3576-server` na AP/Gateway.'
          ],
          resolution: [
            'Sprawdź audyt CoA w ClearPass Access Tracker oraz `show aaa rfc-3576-server statistics` na Gateway pod kątem zera odebranych pakietów lub błędów uwierzytelniacza.',
            'Otwórz UDP/3799 dwukierunkowo (stateful return) i sprawdź dokładną zgodność shared secret.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie wolno wymieniać sprzętu Cisco→Aruba ORAZ silnika NAC ISE→ClearPass w tę samą noc przełączenia?',
          a: 'B1-B2: Zmiana dwóch ogromnych systemów naraz podwaja czas diagnostyki awarii. Szczegół Senior: Gdy klient się nie łączy, musisz błyskawicznie oddzielić RF/L2/NAD od AAA/PKI/AD. Most dual-NAC (AP Aruby chwilowo na ISE z Aruba VSA lub gotowy ClearPass równolegle wcześniej) zmniejsza promień rażenia i zachowuje natychmiastowe wycofanie.',
          difficulty: 'Principal'
        },
        {
          q: 'Co powoduje ciche błędy EAP-TLS w Windows po migracji z ISE na ClearPass, mimo że oba certyfikaty pochodzą z tego samego Root CA?',
          a: 'B1-B2: Windows sprawdza dokładną nazwę serwera na certyfikacie, nie samo CA. Szczegół Senior: Firmowe profile GPO/Intune przypinają oczekiwane FQDN RADIUS (np. `ise-psn*.corp-lab.example`). Jeśli ClearPass przedstawia `cppm-sub1.corp-lab.example` bez wcześniejszej aktualizacji listy zaufanych serwerów (lub bez CA pośredniego/Server Auth EKU), Windows po cichu zrywa handshake.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka rozbieżność portów UDP najczęściej psuje CoA dla portalu gościnnego po przejściu ze starszego Cisco na Arubę?',
          a: 'B1-B2: Starsze Cisco używało czasem UDP 1700, podczas gdy Aruba i RFC 5176 używają UDP 3799. Szczegół Senior: Uwierzytelnianie (`1812`) przechodzi bez problemu, maskując usterkę do momentu wysłania formularza przez gościa, gdy ClearPass śle pakiet CoA na UDP/3799 — po cichu blokowany przez reguły firewalla przygotowane pod UDP/1700.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy ClearPass Access Tracker pokazuje „Access-Accept”, a użytkownik wciąż nie ma internetu — gdzie sprawdzasz dalej?',
          a: 'B1-B2: Sprawdź, jaką rolę/VLAN wysłał ClearPass i czy AP/switch faktycznie ją zastosował. Szczegół Senior: Zweryfikuj wielkość liter `Aruba-User-Role` na Gateway/AP (`show user-table`), potwierdź, że ACL PEF roli puszcza DHCP/DNS/bramę, sprawdź trunking native/tagged VLAN na porcie switcha oraz wolną pulę DHCP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan audytu parytetu ISE→ClearPass i PKI przed przełączeniem',
        objectives: ['Lista kontrolna RFC 5176/5216', 'Przykładowa macierz przejściowa dual-NAC'],
        steps: [
          'Zapisz dokładną kolejność rozdzielenia: **Faza 1** (ClearPass live + AD/CA + GPO SAN), **Faza 2** (pilotażowe AP Aruby na ClearPass), **Faza 3** (główne fale), **Faza 4** (wycofanie bezprzewodowych NAD z ISE).',
          'Zweryfikuj każdy atrybut certyfikatu (`Root CA`, `Intermediate`, `EKU`, `SAN FQDN`, `Expiry > 1 yr`) wymagany dla RADIUS w ClearPass.',
          'Przygotuj dokładne dwukierunkowe reguły firewalla dla 1812/1813, 3799, 1700 (tymczasowo), LDAPS 636, NTP 123 i Syslog.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. wifi-mig-roaming-client-compatibility
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-roaming-client-compatibility',
    {
      title: 'Міжвендорні межі роумінгу: чому безшовний роумінг Cisco↔Aruba НЕ можна припускати',
      designBrief:
        'Пояснити криптографічно й операційно, чому живі клієнти не можуть виконувати безшовний Fast Transition (802.11r), кешування PMK або збереження IP-сесії через межу інфраструктури Cisco та Aruba — і скласти матрицю тестування драйверів/роумінгу.',
      overview:
        'Керівники часто питають: *«Може, ми поміняємо половину складу на Aruba на цих вихідних, і навантажувачі плавно роумитимуться між AP Cisco та Aruba?»* Чесна відповідь Principal-архітектора — **НІ, безшовний міжвендорний роумінг НЕ можна припускати.** Різні вендори тримають повністю ізольовані домени мобільності, кеші ключів шифрування (PMK/PMK-R0/R1), якорі IP-тунелів і бази помічників роумінгу — змушуючи сканер проходити **повну повторну EAP/4-way автентифікацію** (з потенційним обривом IP L3) на кожному перетині межі.',
      keyConcepts: [
        {
          term: 'Ізольовані домени мобільності та ієрархії ключів PMK / FT',
          detail: '802.11r Fast Transition формує ключі `PMK-R0` і `PMK-R1`, які поширюються виключно всередині **одного вендорного Mobility Domain** (група мобільності Cisco C9800 АБО кластер Gateway/Virtual Controller Aruba). WLC Cisco ніколи не ділиться ключами PMK/FT із Gateway Aruba, змушуючи проходити повільний повний 802.1X EAP-TLS на кожному міжвендорному переході.'
        },
        {
          term: 'Якір Control/Data Plane і розрив L3 IP',
          detail: 'Якщо AP Cisco тунелюють трафік на контролер C9800, а AP Aruba бриджують або тунелюють в іншу підмережу/Gateway з окремим ARP/DHCP станом, перетин межі обриває стейтфул TCP/UDP сесії (SSH/RDP/WMS Telnet/VoIP), якщо тільки **обидва вендори не випускають клієнтів у той самий L2 VLAN і шлюз** — та навіть тоді пауза повної L2 ре-автентифікації лишається!'
        },
        {
          term: 'Сліпота списків сусідів 802.11k/v',
          detail: 'AP Cisco рекламують у звітах 802.11k Neighbor Reports лише сусідів Cisco; AP Aruba рекламують лише Aruba. Клієнти хаотично стрибають або вперто тримаються на межі («пінг-понг роумінг»), створюючи мертві зони гірші, ніж у чистій одновендорній мережі.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: типові паузи повної повторної автентифікації EAP-TLS через міжвендорну межу коливаються від **~300 ms до >1 500+ ms** (сильно залежать від RTT WAN до RADIUS/AD, CPU клієнта й розміру ланцюга сертифікатів) — часто перевищуючи таймаути VoIP/SIP, старого Telnet WMS та heartbeat AGV.',
        'Стратегія фізичної межі перемикання: НІКОЛИ не ставте AP Cisco й Aruba в шаховому порядку в сусідніх проходах складу! Перемикайте **цілі RF-ізольовані зони/будівлі/поверхи атомарно** в одному вікні змін — розміщуючи неминучі тимчасові межі суворо на **фізичних бар’єрах із малим рухом** (бетонні протипожежні стіни, сходові клітки, зачинені шлюзи, перекриття поверхів).',
        'Передумова та ризик: не вмикайте ідентичні бойові SSID `CORP-1X` одночасно на перекривних AP Cisco + Aruba в активній високошвидкісній зоні навантажувачів/AGV без попередньої перевірки виживання реальних сесій (Telnet WMS, RDP, pick-by-voice, диспетчеризація AMR).',
        'Детермінований відкат: тримайте нові AP Aruba заздалегідь змонтованими на вимкнених/admin-down портах комутатора (або з **вимкненими RF-радіо**) до самої хвилини перемикання будівлі, а потім перемикайте порти атомарно по протипожежних зонах, щоб продакшн не залишався в стані 50/50.'
      ],
      cliTitles: [
        'Перевірка межі: виявлення небажаного міжвендорного пінг-понгу роумінгу (Simulated)',
        'Перевірка спільного VLAN (тимчасове пом’якшення межі — Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): внутрішньовендорний 802.11r FT завершується за ~38 ms, тоді як перехід Cisco ↔ Aruba змушує проходити повний EAP-TLS (симульована пауза ~680–740 ms) — доводячи, чому зони навантажувачів/AGV треба перемикати атомарно.',
      comparisonTable: {
        title: 'Реальність внутрішньовендорного проти міжвендорного роумінгу',
        headers: ['Механізм роумінгу', 'Усередині домену Cisco C9800', 'Усередині домену Aruba AOS 8/10', 'Перетин межі Cisco ↔ Aruba'],
        rows: [
          ['802.11r Fast Transition (FT)', 'Підтримується (спільні MDID / ключі)', 'Підтримується (спільні MDID / ключі)', 'ЗЛАМАНО (ізольовані домени ключів; відкат або збій)'],
          ['PMK Caching / OKC', 'Підтримується (кеш контролера/групи)', 'Підтримується (синхр. кластера/AP)', 'ЗЛАМАНО (змушує повний 802.1X EAP)'],
          ['802.11k Neighbor Reports', 'Повна карта сусідів вендора', 'Повна карта сусідів вендора', 'Не бачить BSSID іншого вендора'],
          ['Збереження IP сесії', 'Безшовне через якір мобільності', 'Безшовне через Gateway / спільний VLAN', 'Обривається без точного збігу L2 VLAN + GW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дзвінки pick-by-voice падають, а термінали WMS Telnet зависають саме в коридорі корпусу B під час поетапної міграції',
          causes: [
            'Монтажна бригада замінила половину AP коридору на Aruba, залишивши живі Cisco AP з іншого боку відкритого проходу (шаховий поділ).'
          ],
          resolution: [
            'Негайно усуньте міжвендорну межу у відкритому коридорі: завершіть решту AP цієї неперервної RF-зони в найближчому аварійному вікні або перенесіть межу на зачинені протипожежні двері.',
            'Перевірте поведінку драйверів клієнтів на точній матриці заліза (`OKC`, `FT`, обробка `MDID` при одному SSID з двома різними MDID!).'
          ]
        },
        {
          symptom: 'Сучасні ноутбуки Wi-Fi 6 повністю втрачають зв’язок під час переходу з Cisco 802.11r FT AP на Aruba AP із тим самим SSID',
          causes: [
            'Розбіжність **Mobility Domain ID (MDID)** або різних наборів AKM (з FT проти без FT) заплутує саплікант / відхиляє кадр FT Auth.'
          ],
          resolution: [
            'Тимчасово вимкніть 802.11r FT на межі переходу (або використовуйте неперекривні SSID перемикання / атомарну заміну поверху) після тестування точних драйверів Windows/macOS/Android.',
            'Завжди перевіряйте на стенді, як матриця клієнтів переживає переходи same-SSID / different-MDID, перш ніж торкатися продакшну.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи може сканер на навантажувачі безшовно роумитись через 802.11r Fast Transition між Cisco AP та Aruba AP з однаковим SSID?',
          a: 'B1-B2: Ні — Cisco та Aruba не діляться ключами безпеки роумінгу, тому сканер мусить заново повністю логінитись. Детальніше рівня Senior: 802.11r FT поширює ключі `PMK-R0/R1` виключно всередині одного вендорного Mobility Domain (`MDID`). Перетин Cisco ↔ Aruba ламає кеш FT/OKC, прибирає 802.11k-сусідів і змушує проходити повний EAP-TLS + 4-way handshake (часто 300–1 500 ms), ризикуючи обривами WMS/VoIP/AGV.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо і Cisco, і Aruba поміщають клієнтів у точно той самий L2 VLAN під час міграції, чи стає роумінг безшовним?',
          a: 'B1-B2: Краще, бо пристрій зберігає IP-адресу, але пауза на повторну автентифікацію все одно лишається. Детальніше рівня Senior: Спільний L2 VLAN/шлюз уникає переукладання DHCP і скидання NAT/IP, але криптографічні ключі L2 (PMK/PTK/FT) лишаються повністю ізольованими — тому повна затримка EAP і сліпота сусідів 802.11k зберігаються.',
          difficulty: 'Senior'
        },
        {
          q: 'Де найбезпечніше розташувати тимчасову фізичну межу Cisco→Aruba під час багатоденного перемикання складу?',
          a: 'B1-B2: Біля товстих стін, зачинених дверей або між різними поверхами — ніколи посеред відкритого проходу. Детальніше рівня Senior: Кладіть межі перемикання по RF-ізольованих архітектурних бар’єрах (протипожежні бетонні стіни, шлюзи, сходові клітки, окремі будівлі), де клієнти природно сповільнюються, і перемикайте суцільні зони атомарно.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо Cisco рекламує MDID `0x1111`, а Aruba рекламує MDID `0x2222` на однаковій назві SSID?',
          a: 'B1-B2: Деякі драйвери клієнтів заплутуються і відвалюються або довго перепідключаються. Детальніше рівня Senior: Старі/багові сапліканти кешують перший Mobility Domain ID і шлють невірні запити FT Reassociation, бачачи BSSID іншого вендора — отримуючи відмови до закінчення таймера fallback. Завжди тестуйте точні драйвери ОС/сканерів у двовендорному стенді перед співіснуванням.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця тестування двовендорного роумінгу та карта меж перемикання',
        objectives: ['Список цільових пристроїв (Windows, macOS, Zebra Android, iOS, AGV)', 'Ескіз зонування плану'],
        steps: [
          'Складіть 6-рядковий тестовий сценарій: перехід same-SSID same-VLAN, поведінка FT із різними MDID, тривалість обриву VoIP/Telnet і кількість втрачених ping.',
          'Намалюйте лінії атомарного перемикання на плані заводу з 2 корпусів так, щоб жодна межа не перетинала відкриті маршрути навантажувачів/AGV.',
          'Опишіть точні кроки відкату портів/RF, якщо драйвери пілотних клієнтів зависнуть на межі.'
        ]
      }
    },
    {
      title: 'Granice roamingu między dostawcami: dlaczego bezszwowy roaming Cisco↔Aruba NIE jest gwarantowany',
      designBrief:
        'Wyjaśnij kryptograficznie i operacyjnie, dlaczego aktywni klienci nie mogą wykonywać bezszwowego Fast Transition (802.11r), cachowania PMK ani zachowania sesji IP na styku Cisco i Aruby — oraz opracuj macierz testów sterowników/roamingu.',
      overview:
        'Zarząd często pyta: *„Czy możemy wymienić połowę magazynu na Arubę w ten weekend i pozwolić wózkom płynnie przełączać się między AP Cisco i Aruby?”* Uczciwa odpowiedź Principal brzmi **NIE — bezszwowy roaming między dostawcami NIE może być zakładany.** Różni dostawcy prowadzą całkowicie izolowane domeny mobilności, pamięci kluczy (PMK/PMK-R0/R1), kotwice tuneli IP i listy sąsiadów — wymuszając pełną **reautoryzację EAP/4-way** (i potencjalny reset IP L3) przy każdym przekroczeniu granicy.',
      keyConcepts: [
        {
          term: 'Izolowane domeny mobilności i hierarchie kluczy PMK / FT',
          detail: '802.11r Fast Transition wylicza klucze `PMK-R0` i `PMK-R1` dystrybuowane wyłącznie wewnątrz **jednej domeny mobilności dostawcy** (grupa mobilności Cisco C9800 LUB klaster Gateway/Virtual Controller Aruby). WLC Cisco nigdy nie wymienia kluczy PMK/FT z Gateway Aruby, wymuszając powolny pełny 802.1X EAP-TLS przy każdym przejściu.'
        },
        {
          term: 'Kotwica Control/Data Plane i zrywanie sesji IP L3',
          detail: 'Jeśli AP Cisco tunelują ruch do C9800, a AP Aruby mostkują lub tunelują do innej podsieci/Gateway z osobnym stanem ARP/DHCP, przejście przez granicę zrywa stanowe sesje TCP/UDP (SSH/RDP/WMS Telnet/VoIP), chyba że **obaj dostawcy wrzucają klientów w dokładnie ten sam L2 VLAN i bramę** — ale nawet wtedy pauza pełnej reautoryzacji L2 pozostaje!'
        },
        {
          term: 'Ślepota list sąsiadów 802.11k/v',
          detail: 'AP Cisco rozgłaszają w raportach 802.11k Neighbor Reports wyłącznie sąsiadów Cisco; AP Aruby wyłącznie Aruby. Klienci skaczą chaotycznie lub kurczowo trzymają się granicy („roaming ping-pong”), tworząc strefy gorsze niż jednowendorowe.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: typowe przerwy pełnej reautoryzacji EAP-TLS na granicy dostawców wynoszą **~300 ms do >1 500+ ms** (silnie zależne od RTT WAN do RADIUS/AD, CPU klienta i długości łańcucha certyfikatów) — często przekraczając timeouty VoIP/SIP, starego Telnet WMS i heartbeat AGV.',
        'Strategia fizycznej linii przełączenia: NIGDY nie mieszaj AP Cisco i Aruby w szachownicę w sąsiednich alejkach magazynu! Przełączaj **całe izolowane radiowo strefy/budynki/piętra atomowo** w jednym oknie zmian — stawiając nieuniknione tymczasowe granice wyłącznie na **barierach o małym ruchu** (betonowe ściany ppoż., klatki schodowe, zamknięte śluzy, stropy).',
        'Warunek wstępny i ryzyko: nie uruchamiaj identycznego produkcyjnego SSID `CORP-1X` jednocześnie na nakładających się AP Cisco + Aruba w strefie szybkiego ruchu wózków/AGV bez wcześniejszego przetestowania przetrwania sesji (Telnet WMS, RDP, pick-by-voice, AMR).',
        'Deterministyczne wycofanie: trzymaj nowe AP Aruby zamontowane na wyłączonych/admin-down portach (lub z **wyłączonymi radiami RF**) aż do dokładnej minuty przełączenia budynku, a potem przerzucaj porty atomowo strefami ppoż., aby produkcja nie utknęła w podziale 50/50.'
      ],
      cliTitles: [
        'Weryfikacja granicy: wykrywanie niepożądanego ping-ponga roamingu między dostawcami (Simulated)',
        'Sprawdzenie wspólnego VLAN-u (tymczasowe złagodzenie granicy — Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przełączenie wewnątrz dostawcy 802.11r FT trwa ~38 ms, natomiast przekroczenie Cisco ↔ Aruba wymusza pełny EAP-TLS (symulowana przerwa ~680–740 ms) — pokazując, dlaczego strefy wózków/AGV trzeba przełączać atomowo.',
      comparisonTable: {
        title: 'Rzeczywistość roamingu wewnątrz dostawcy vs między dostawcami',
        headers: ['Mechanizm roamingu', 'Wewnątrz domeny Cisco C9800', 'Wewnątrz domeny Aruba AOS 8/10', 'Przekroczenie granicy Cisco ↔ Aruba'],
        rows: [
          ['802.11r Fast Transition (FT)', 'Wspierany (wspólne MDID / klucze)', 'Wspierany (wspólne MDID / klucze)', 'ZERWANY (izolowane domeny kluczy; fallback/błąd)'],
          ['PMK Caching / OKC', 'Wspierany (cache kontrolera/grupy)', 'Wspierany (synchr. klastra/AP)', 'ZERWANY (wymusza pełny 802.1X EAP)'],
          ['802.11k Neighbor Reports', 'Pełna mapa sąsiadów dostawcy', 'Pełna mapa sąsiadów dostawcy', 'Ślepy na BSSID drugiego dostawcy'],
          ['Zachowanie IP sesji', 'Bezszwowe przez kotwicę mobilności', 'Bezszwowe przez Gateway / wspólny VLAN', 'Zrywa się bez dokładnego L2 VLAN + GW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rozmowy pick-by-voice zrywają się, a terminale WMS Telnet zamarzają dokładnie na korytarzu budynku B podczas migracji',
          causes: [
            'Ekipa wymieniła połowę AP na korytarzu na Arubę, zostawiając żywe AP Cisco po drugiej stronie otwartej alejki (szachownica).'
          ],
          resolution: [
            'Natychmiast zlikwiduj styk dostawców na otwartym korytarzu: wymień pozostałe AP w tej ciągłej strefie RF w najbliższym oknie lub przenieś granicę za zamknięte drzwi ppoż.',
            'Zweryfikuj zachowanie sterowników klientów na docelowej macierzy (`OKC`, `FT`, obsługa `MDID` przy tym samym SSID i różnych MDID!).'
          ]
        },
        {
          symptom: 'Nowoczesne laptopy Wi-Fi 6 całkowicie tracą łączność przy przejściu z AP Cisco 802.11r FT na AP Aruby o tym samym SSID',
          causes: [
            'Niezgodność **Mobility Domain ID (MDID)** lub różnych zestawów AKM (z FT vs bez FT) myli suplikant / odrzuca ramkę FT Auth.'
          ],
          resolution: [
            'Tymczasowo wyłącz 802.11r FT na strefie granicznej (lub użyj rozłącznych SSID przejściowych / atomowej wymiany piętra) po przetestowaniu dokładnych sterowników Windows/macOS/Android.',
            'Zawsze sprawdzaj na stole laboratoryjnym, jak macierz urządzeń radzi sobie z przejściem same-SSID / different-MDID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy skaner na wózku może bezszwowo przełączać się z użyciem 802.11r Fast Transition między AP Cisco i Aruby z tym samym SSID?',
          a: 'B1-B2: Nie — Cisco i Aruba nie współdzielą kluczy bezpieczeństwa roamingu, więc skaner musi się w pełni zalogować od nowa. Szczegół Senior: 802.11r FT dystrybuuje klucze `PMK-R0/R1` wyłącznie wewnątrz jednej domeny mobilności (`MDID`). Przejście Cisco ↔ Aruba łamie cache FT/OKC, ukrywa sąsiadów 802.11k i wymusza pełny EAP-TLS + 4-way handshake (często 300–1 500 ms), ryzykując zerwanie WMS/VoIP/AGV.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy jeśli zarówno Cisco, jak i Aruba wrzucą klientów w dokładnie ten sam L2 VLAN, roaming stanie się bezszwowy?',
          a: 'B1-B2: Lepiej, bo urządzenie zachowa IP, ale nadal zatrzyma się na ponowną autoryzację. Szczegół Senior: Wspólny L2 VLAN/brama chroni przed renegocjacją DHCP i resetem NAT/IP, jednak klucze kryptograficzne L2 (PMK/PTK/FT) pozostają rozdzielone — więc opóźnienie pełnego EAP i ślepota sąsiadów 802.11k wciąż występują.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie najbezpieczniej wyznaczyć tymczasową fizyczną granicę Cisco→Aruba w trakcie wielodniowego przełączenia magazynu?',
          a: 'B1-B2: Na grubych ścianach, zamkniętych drzwiach lub między piętrami — nigdy środkiem otwartej alejki. Szczegół Senior: Ustawiaj granice na izolowanych radiowo barierach architektonicznych (ściany żelbetowe ppoż., śluzy, klatki schodowe, osobne budynki), gdzie ruch zwalnia, i przełączaj spójne strefy atomowo.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy Cisco rozgłasza MDID `0x1111`, a Aruba MDID `0x2222` pod tą samą nazwą SSID?',
          a: 'B1-B2: Niektóre sterowniki klientów głupieją, rozłączają się lub bardzo długo wracają do sieci. Szczegół Senior: Starsze/wadliwe suplikanty zapamiętują pierwszy MDID i wysyłają błędne żądania FT Reassociation do BSSID drugiego dostawcy — łapiąc odrzucenia do wygaśnięcia timera fallback. Zawsze przetestuj dokładne wersje sterowników OS/skanerów w dwuwendorowym laboratorium.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz testowa roamingu dwudostawczego i mapa granic przełączeń',
        objectives: ['Lista docelowych urządzeń (Windows, macOS, Zebra Android, iOS, AGV)', 'Szkic podziału strefowego'],
        steps: [
          'Zbuduj 6-wierszowy scenariusz testowy: przejście same-SSID same-VLAN, zachowanie FT przy różnych MDID, czas przerwy VoIP/Telnet i liczba straconych pingów.',
          'Wyrysuj linie atomowego przełączenia na mapie 2-budynkowej fabryki tak, aby żadna nie przecinała otwartych ciągów wózków/AGV.',
          'Zdefiniuj dokładne kroki wycofania portów/RF, jeśli sterowniki klientów pilotażowych zawisną na granicy.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. wifi-mig-rf-ap-placement-poe-switch
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-rf-ap-placement-poe-switch',
    {
      title: 'Конверсія RF-профілів, дерево рішень «заміна 1:1 проти редизайну» та підготовка портів/PoE/mGig',
      designBrief:
        'Коректно перенести параметри Cisco RRM/TPC/DCA в Aruba ARM/AirMatch, об’єктивно визначати, коли безпечна заміна кріплень 1:1 проти необхідного RF-редизайну, та стандартизувати підготовку портів комутаторів доступу (VLAN/native/trunk/PoE/LLDP/mGig) до прибуття монтажників.',
      overview:
        'Заміна кронштейнів 1-до-1 виглядає найдешевшою на папері — доки інженери не виявлять, що старі AP Cisco розставляли під **щільність 2,4 GHz офісу**, вони **не мали прямої видимості для 6 GHz LPI** або сиділи на **портах 802.3af/at 1G**, не здатних живити трьохдіапазонні AP Aruba Wi-Fi 6E/7. Дисциплінований аудит перед перемиканням безпечно конвертує RF-профілі й програмно готує порти за тижні до заїзду підіймачів.',
      keyConcepts: [
        {
          term: 'Критерії: заміна 1:1 проти RF-редизайну',
          detail: 'Заміна 1:1 працює ЛИШЕ тоді, коли стара мережа Cisco вже давала підтверджене покриття 5 GHz (наприклад, -65/-67 dBm) із сумісними діаграмами антен і планування стелажів не змінювалося. Майданчики з історією скарг, кроком під 2,4 GHz, новими стелажами або цілями 6 GHz вимагають **цільового APoS + RF-редизайну**.'
        },
        {
          term: 'Тюнінг Cisco RRM проти Aruba ARM / AirMatch',
          detail: 'Переносьте **нижню/верхню межі потужності Tx**, **ширину каналів** (20 MHz склад / 20–40 MHz офіс), **дозволені набори UNII/DFS** (за регуляторним доменом країни!) та **відсікання застарілих швидкостей** свідомо — ніколи не залишайте AirMatch/RRM із заводським максимумом (висока потужність миттєво створює CCI у пленумі складу).'
        },
        {
          term: 'Готовність портів (CDP проти LLDP і режими VLAN)',
          detail: 'AP Cisco широко використовують **CDP** для живлення та сервісної інформації; AP Aruba суворо покладаються на **LLDP / LLDP-MED** (запит потужності 802.3at/bt, визначення VLAN, видимість топології). Заздалегідь готуйте шаблони під **Bridge Mode** (trunk + untagged mgmt native VLAN) проти **Tunnel Mode** (access VLAN або mgmt VLAN).'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: ніколи не вважайте, що «6 GHz дорівнює покриттю 5 GHz» під час заміни 1:1 — вищі втрати FSPL (~+1,5…+2,5 dB понад 5 GHz, інше загасання стін і суворі обмеження LPI/SP EIRP) означають, що **комірки 6 GHz менші** за старі 5 GHz, якщо це не перевірено.',
        'Пастка кронштейнів і зовнішніх роз’ємів: монтажні кріплення Cisco і конектори RP-TNC **фізично не підходять** до шасі/кріплень Aruba (деякі зовнішні роз’єми відрізняються або потребують адаптерів, що додають втрати). Закладайте нові монтажні комплекти, затискачі та години підіймачів у бюджет.',
        'Передумова та ризик: ніколи не видаляйте старі конфіги портів Cisco заздалегідь без збереженого шаблону відкату по кожному порту (`port_desc`, `old_vlan`, `old_trunk_allowed`, `old_power`). Перевірте запас PSU комутаторів для **нових AP 802.3bt Class 6** перед масовим перемиканням.',
        'Детермінований відкат: заздалегідь готуйте нові порти Aruba чистими профілями (`ARUBA-BRIDGE-AP` / `ARUBA-TUNNEL-AP`) через скрипт супроводу; зберігайте знімок running-config IOS/IOS-XE до перемикання в Git/NetBox для швидкого відкату кожного комутатора.'
      ],
      cliTitles: [
        'Підготовка порту доступу: старий Cisco AP → Aruba Bridge/Tunnel AP (Simulated)',
        'Трансляція обмеженого RF-профілю Aruba AOS 10 / AOS 8 (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lldp neighbors detail` підтверджує активне узгодження живлення LLDP (`802.3bt` Class 6, де підтримується), запобігаючи старту AP Aruba у зниженому режимі радіо.',
      comparisonTable: {
        title: 'Матриця рішення: заміна 1:1 проти RF-редизайну',
        headers: ['Індикатор майданчика', 'Безпечна заміна 1:1?', 'Необхідна інженерна дія'],
        rows: [
          ['Перевірений поверх 5 GHz C9100 (<3 років, нуль тікетів)', 'Загалом так (вибіркова перевірка)', 'Перевірити кронштейни/конектори + точковий пасивний обхід + PoE'],
          ['Старий крок AireOS епохи 2,4 GHz (розриви 20–30 м)', 'НІ — потрібен редизайн', 'Провести APoS + додати щільність для усунення дір 5/6 GHz'],
          ['Склад зі зміненими стелажами / новими мезонінами', 'НІ — потрібен редизайн', 'Повний складський APoS + перегляд спрямованих антен'],
          ['Нова вимога 6 GHz у бетонних офісах', 'Умовний редизайн', 'Перерахувати загасання LPI 6 GHz та апгрейд комутаторів 802.3bt']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP Aruba Wi-Fi 6E запускається на порту Cisco Catalyst 9300 UPOE, але блимає жовтим LED / вимикає радіо 6 GHz',
          causes: [
            'Глобально вимкнено `lldp run` на старому комутаторі Cisco (який раніше працював лише через CDP із Cisco AP), що блокує 4-парне узгодження PoE.'
          ],
          resolution: [
            'Увімкніть `lldp run` глобально плюс `lldp transmit`/`lldp receive` на портах AP і перезавантажте порт (`shut`/`no shut`) для повторного узгодження PoE Class 6/8.'
          ]
        },
        {
          symptom: 'AP Aruba у режимі Bridge виходить в онлайн у Central (`VLAN 90`), але корпоративні клієнти у `VLAN 110` не отримують DHCP',
          causes: [
            'Порт комутатора налаштований як `switchport mode access vlan 90` (скопійовано з Cisco Local Mode!) замість транку з клієнтськими VLAN.'
          ],
          resolution: [
            'Переведіть порти Bridge Mode AP у `mode trunk`, `native vlan 90` (управління AP) і явно дозвольте всі бриджовані клієнтські VLAN (`110,210,310`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому забутий `lldp run` на комутаторі доступу Cisco калічить щойно підключені AP Aruba Wi-Fi 6E/7?',
          a: 'B1-B2: Комутатори Cisco за замовчуванням говорять CDP, а AP Aruba потрібен LLDP для запиту повної потужності PoE. Детальніше рівня Senior: Потужні AP 802.3at/bt узгоджують динамічний ваттаж через TLV-обмін LLDP-MED. Без LLDP комутатор видає базову апаратну потужність (часто обмежуючи 15,4–25,5 W), переводячи AP у режим урізаних радіо.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте вимоги до порту комутатора для Cisco Local Mode AP проти Aruba Bridge Mode AP.',
          a: 'B1-B2: Тунельним AP потрібен порт лише з одним VLAN; Bridge AP потрібен транковий порт з усіма VLAN користувачів. Детальніше рівня Senior: Cisco Local Mode (і Aruba Tunnel Mode) інкапсулює кадри до контролера/Gateway через один керуючий VLAN (`mode access`). Aruba Bridge Mode (як FlexConnect Local Switching) випускає кадри прямо на комутатор, вимагаючи `mode trunk` + untagged mgmt native VLAN + дозволені клієнтські VLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви відмовитеся від запиту керівництва зекономити через заміну 1:1 старих 8-річних Cisco AP на Wi-Fi 6E?',
          a: 'B1-B2: Завжди, коли старі місця AP розставлялися під старі діапазони або змінилася будівля. Детальніше рівня Senior: Старі макети 2,4 GHz стоять надто далеко для щільних комірок 5/6 GHz, часто не відповідають новим стелажам/стінам і провалюють бюджети LPI 6 GHz. Повторне використання поганих точок монтажу фіксує низький SNR і марнує CAPEX Wi-Fi 6E.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому в обох системах — Cisco RRM і Aruba AirMatch/ARM — слід тримати `min/max TX power` обмеженими?',
          a: 'B1-B2: Без меж AP можуть кричати надто голосно або шепотіти надто тихо через стрибки шуму. Детальніше рівня Senior: Необмежена верхня потужність (20–24+ dBm) ламає симетрію Tx зі сканерами 12 dBm і роздуває CCI у пленумі; необмежена нижня потужність несподівано схлопує краї комірок при зміні товару.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Згенерувати аудит портів комутатора та готовності LLDP до перемикання',
        objectives: ['Приклад 10-портового конфігу Cisco', 'Цільовий список VLAN Bridge проти Tunnel'],
        steps: [
          'Перевірте тестові порти на 4 блокери: відсутній `lldp run`, `mode access` на Bridge AP, слабкий клас PoE (`802.3at` vs `bt`) і старі обмеження `100M`.',
          'Складіть параметризовані шаблони Bridge-Mode і Tunnel-Mode для Catalyst плюс точні блоки відкату.',
          'Звірте сумісність кріплень і перехідників зовнішніх RF-роз’ємів перед бронюванням підіймачів.'
        ]
      }
    },
    {
      title: 'Konwersja profili RF, drzewo decyzji „wymiana 1:1 vs przeprojektowanie” i przygotowanie portów/PoE/mGig',
      designBrief:
        'Przełóż ustawienia Cisco RRM/TPC/DCA na Aruba ARM/AirMatch, obiektywnie rozstrzygaj, kiedy bezpieczna jest wymiana uchwytów 1:1 zamiast przeprojektowania RF, i zestandaryzuj przygotowanie portów dostępowych (VLAN/native/trunk/PoE/LLDP/mGig) przed przyjazdem instalatorów.',
      overview:
        'Wymiana uchwytów 1-za-1 wygląda najtaniej na papierze — aż okaże się, że stare AP Cisco rozstawiano pod **biurową gęstość 2,4 GHz**, **brakuje im widoczności dla 6 GHz LPI** albo wiszą na **portach 802.3af/at 1G**, które nie zasilą trójzakresowych AP Aruba Wi-Fi 6E/7. Zdyscyplinowany audyt przed przełączeniem bezpiecznie konwertuje profile RF i automatycznie przygotowuje porty tygodnie przed wjazdem podnośników.',
      keyConcepts: [
        {
          term: 'Kryteria: wymiana 1:1 vs przeprojektowanie RF',
          detail: 'Wymiana 1:1 działa WYŁĄCZNIE wtedy, gdy stara sieć Cisco miała już potwierdzone pokrycie 5 GHz (np. -65/-67 dBm) z kompatybilnymi charakterystykami anten i układ regałów się nie zmienił. Lokalizacje ze skargami, rozstawem 2,4 GHz, nowymi regałami lub celami 6 GHz wymagają **celowanego APoS + przeprojektowania RF**.'
        },
        {
          term: 'Strojenie Cisco RRM vs Aruba ARM / AirMatch',
          detail: 'Przenoś **dolne/górne limity mocy Tx**, **szerokość kanałów** (20 MHz magazyn / 20–40 MHz biuro), **dozwolone kanały UNII/DFS** (zgodnie z domeną kraju!) oraz **przycinanie starych prędkości** świadomie — nigdy nie zostawiaj domyślnego AirMatch/RRM bez limitu (`max power` natychmiast tworzy CCI w plenum magazynu).'
        },
        {
          term: 'Gotowość portów (CDP vs LLDP i tryby VLAN)',
          detail: 'AP Cisco mocno polegają na **CDP** do zasilania/info; AP Aruby wymagają bezwzględnie **LLDP / LLDP-MED** (żądanie mocy 802.3at/bt, odkrywanie VLAN, topologia). Przygotuj szablony dla **Bridge Mode** (trunk + untagged mgmt native VLAN) vs **Tunnel Mode** (access VLAN lub mgmt VLAN).'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: nigdy nie zakładaj, że „6 GHz równa się zasięgowi 5 GHz” przy wymianie 1:1 — wyższe FSPL (~+1,5 do +2,5 dB ponad 5 GHz, inne tłumienie ścian i surowe limity LPI/SP EIRP) oznaczają **mniejsze komórki 6 GHz** niż dotychczasowe 5 GHz, dopóki nie zmierzysz.',
        'Pułapka uchwytów i złącz zewnętrznych: uchwyty montażowe Cisco i złącza RP-TNC **fizycznie nie pasują** do obudów/uchwytów Aruby (część anten zewnętrznych wymaga przejściówek wprowadzających straty). Zabezpiecz budżet na nowe uchwyty, obejmy i godziny podnośników.',
        'Warunek wstępny i ryzyko: nigdy nie kasuj starych konfiguracji portów Cisco bez zapisanego szablonu wycofania per port (`port_desc`, `old_vlan`, `old_trunk_allowed`, `old_power`). Zweryfikuj zapas PSU przełączników pod **nowy pobór AP 802.3bt Class 6** przed masowym cięciem.',
        'Deterministyczne wycofanie: przygotowuj porty Aruby czystymi profilami (`ARUBA-BRIDGE-AP` / `ARUBA-TUNNEL-AP`) przez skrypt; archiwizuj migawkę running-config IOS/IOS-XE sprzed przełączenia w Git/NetBox dla szybkiego cofnięcia na switchu.'
      ],
      cliTitles: [
        'Przygotowanie portu dostępowego: stary Cisco AP → Aruba Bridge/Tunnel AP (Simulated)',
        'Translacja ograniczonego profilu RF Aruba AOS 10 / AOS 8 (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lldp neighbors detail` potwierdza aktywną negocjację zasilania LLDP (`802.3bt` Class 6, gdzie wspierane), chroniąc AP Aruby przed startem w trybie zredukowanych radii.',
      comparisonTable: {
        title: 'Macierz decyzji: wymiana 1:1 vs przeprojektowanie RF',
        headers: ['Wskaźnik lokalizacji', 'Bezpieczna wymiana 1:1?', 'Wymagane działanie inżynierskie'],
        rows: [
          ['Zweryfikowane piętro 5 GHz C9100 (<3 lata, zero zgłoszeń)', 'Zasadniczo tak (kontrola wyrywkowa)', 'Sprawdź uchwyty/złącza + wyrywkowy spacer pasywny + PoE'],
          ['Stary rozstaw AireOS z ery 2,4 GHz (luki 20–30 m)', 'NIE — wymagane przeprojektowanie', 'Wykonaj APoS + dogęść AP dla eliminacji dziur 5/6 GHz'],
          ['Magazyn po zmianie regałów / nowych antresolach', 'NIE — wymagane przeprojektowanie', 'Pełny magazynowy APoS + przegląd anten kierunkowych'],
          ['Nowy wymóg 6 GHz w betonowych biurach', 'Warunkowe przeprojektowanie', 'Przelicz tłumienie LPI 6 GHz i modernizację switchy 802.3bt']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP Aruba Wi-Fi 6E startuje na porcie Cisco Catalyst 9300 UPOE, ale miga bursztynową diodą / wyłącza radio 6 GHz',
          causes: [
            'Globalnie wyłączone `lldp run` na starym switchu Cisco (wcześniej używał tylko CDP dla AP Cisco), blokując 4-parową negocjację PoE.'
          ],
          resolution: [
            'Włącz `lldp run` globalnie oraz `lldp transmit`/`lldp receive` na portach AP i zrób restart portu (`shut`/`no shut`), aby renegocjować PoE Class 6/8.'
          ]
        },
        {
          symptom: 'Mostkowany AP Aruby pojawia się online w Central (`VLAN 90`), lecz klienci firmowi w `VLAN 110` nie dostają DHCP',
          causes: [
            'Port skonfigurowany jako `switchport mode access vlan 90` (skopiowano z Cisco Local Mode!) zamiast trunku z VLAN-ami klientów.'
          ],
          resolution: [
            'Przełącz porty Bridge Mode AP na `mode trunk`, `native vlan 90` (zarządzanie AP) i jawnie przepuść wszystkie mostkowane VLAN-y klientów (`110,210,310`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zapomnienie o `lldp run` na switchu dostępowym Cisco paraliżuje nowo podłączone AP Aruba Wi-Fi 6E/7?',
          a: 'B1-B2: Switche Cisco domyślnie mówią CDP, a AP Aruby potrzebują LLDP, by poprosić o pełną moc PoE. Szczegół Senior: AP dużej mocy 802.3at/bt negocjują dynamiczny pobór przez TLV LLDP-MED. Bez LLDP switch podaje bazową klasę sprzętową (często limit 15,4–25,5 W), wymuszając tryb zredukowanych radii.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj wymagania konfiguracji portu dla Cisco Local Mode AP vs Aruba Bridge Mode AP.',
          a: 'B1-B2: Tunelowane AP potrzebują portu jednego VLAN-u; Bridge AP wymagają trunku ze wszystkimi VLAN-ami użytkowników. Szczegół Senior: Cisco Local Mode (i Aruba Tunnel Mode) enkapsuluje ramki do kontrolera/Gateway po jednym VLAN-ie zarządzającym (`mode access`). Aruba Bridge Mode (jak FlexConnect Local Switching) wypuszcza ramki prosto na switch, wymagając `mode trunk` + untagged mgmt native VLAN + dozwolonych VLAN-ów klientów.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy odmówiłbyś prośby interesariusza o oszczędność przez wymianę 1:1 z 8-letnich AP Cisco na Wi-Fi 6E?',
          a: 'B1-B2: Zawsze, gdy stare punkty zaprojektowano pod starsze wolne pasma albo zmienił się budynek. Szczegół Senior: Układy z ery 2,4 GHz wiszą za daleko dla gęstych komórek 5/6 GHz, często nie pasują do nowych regałów/ścian i nie spełniają budżetu mocy LPI 6 GHz. Ponowne użycie złych miejsc utrwala słaby SNR i marnuje CAPEX Wi-Fi 6E.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w Cisco RRM i Aruba AirMatch/ARM utrzymuje się ograniczone `min/max TX power`?',
          a: 'B1-B2: Bez limitów AP mogą krzyczeć za głośno lub szeptać za cicho w reakcji na szumy. Szczegół Senior: Nieograniczona moc maksymalna (20–24+ dBm) łamie symetrię Tx ze skanerami 12 dBm i pompuje CCI w plenum; brak dolnej granicy potrafi niespodziewanie skurczyć krawędzie komórek podczas zmian stanu magazynu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt portów switcha i gotowości LLDP przed przełączeniem',
        objectives: ['Przykładowy wycinek 10 portów Cisco', 'Docelowa lista VLAN Bridge vs Tunnel'],
        steps: [
          'Zaudytuj porty pod kątem 4 blokerów: brak `lldp run`, `mode access` na Bridge AP, zbyt słaba klasa PoE (`802.3at` vs `bt`) i stare limity `100M`.',
          'Przygotuj sparametryzowane szablony Catalyst Bridge-Mode i Tunnel-Mode wraz z dokładnymi blokami wycofania.',
          'Sprawdź zgodność uchwytów montażowych i adapterów złącz RF przed zaplanowaniem podnośników.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. wifi-mig-coexistence-pilot-warehouse
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-coexistence-pilot-warehouse',
    {
      title: 'Бюджет RF-завад двовендорного співіснування, вибір пілоту та 72-годинний soak-тест сканерів',
      designBrief:
        'Керувати двовендорним співіснуванням Cisco + Aruba під час пілотів через суворий бюджет каналів/EIRP, об’єктивну рубрику відбору пілотних майданчиків і жорсткий 72-годинний soak-тест реальних складських сканерів штрих-кодів.',
      overview:
        'Підвішування 50 пілотних AP Aruba прямо біля 50 живих AP Cisco на тих самих каналах миттєво **подвоює завантаження ефіру, запускає хаос CCI й знецінює кожну метрику пілоту**. Успішні пілоти будують явний **бюджет RF-співіснування** (розділені канали без перекриття, обмежений EIRP, ізольований тестовий SSID) і підтверджують успіх об’єктивним **72-годинним піковим soak-тестом** на реальних сканерах, навантажувачах і WMS.',
      keyConcepts: [
        {
          term: 'Бюджет розділених каналів співіснування',
          detail: 'У тимчасовій зоні паралельного пілоту призначте AP Cisco та Aruba **взаємовиключні канали 20 MHz без перекриття** (наприклад, Cisco на UNII-1 `36/40/44/48` + вибраний UNII-3; пілот Aruba на підмножині UNII-3/UNII-2c) з обмеженою Tx — мінімізуючи взаємну конкуренцію CCA та зберігаючи стабільність продакшну.'
        },
        {
          term: 'Вибір архетипів пілотного майданчика',
          detail: 'Ніколи не беріть єдиним пілотом лише тихий килимовий поверх HQ! Обирайте **1 типовий офіс + 1 жорсткий високостелажний склад/завод** із реальним металом, морозилкою/EMI, старими сканерами, локальними ІТ-руками та активними змінами 24x5.'
        },
        {
          term: 'Гейт 72-годинного виробничого soak-тесту',
          detail: '10-хвилинний пінг інженера нічого не доводить. Справжній Go/No-Go soak триває **кілька змін (щонайменше 72 години з піковою комплектацією/прийманням)**, фіксуючи обриви сканерів, затримку транзакцій WMS, % успішної RADIUS-автентифікації, збої роумінгу, CPU/пам’ять AP і кількість тікетів helpdesk.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: співіснування пілоту навмисно залишає **менше каналів кожному вендору** (наприклад, по 4–6 каналів у 5 GHz), тому тимчасова ємність трохи нижча — ніколи не оцінюйте фінальну продуктивність за півспектральним пілотом; оцінюйте стабільність, роумінг, автентифікацію та помилки.',
        'Правило виділеного тестового SSID: під час паралельного співіснування запускайте пілотні сканери на **виділеному пілотному SSID** (наприклад, `IND-SCAN-PILOT`), а не клонуйте бойовий SSID Cisco — щоб не перетягувати випадкових працівників складу на пілотні AP.',
        'Передумова та ризик: ніколи не залишайте тимчасові двовендорні AP увімкненими пліч-о-пліч довше узгодженого вікна пілоту (14–21 день). Вимикайте/admin-down старі AP одразу після підписання зони, щоб відновити повне повторне використання каналів 5/6 GHz.',
        'Детермінований відкат: тримайте **однокнопковий аварійний вихід** у групах EMM пілотних Zebra/Honeywell для повернення сканерів на бойовий SSID Cisco менш ніж за 2 хвилини, якщо частота зависань/обривів WMS перевищить пороги пілоту (>1% невдалих сканувань або падіння auth >0,5%).'
      ],
      cliTitles: [
        'План розділених каналів співіснування пілоту (Cisco + Aruba — Simulated)',
        'Python-оцінювач Go/No-Go 72-годинного пілотного soak-тесту (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): скрипт Go/No-Go перевіряє всі 6 кількісних SLA-гейтів за повне 72-годинне вікно змін (25 живих сканерів, 99,7% auth, середня пауза роумінгу 64 ms, 0 ребутів AP) перед відкриттям масових хвиль на 50 майданчиків.',
      comparisonTable: {
        title: 'Архетипи пілотних кандидатів і критерії відбору',
        headers: ['Фактор вибору пілоту', 'Слабкий пілот (уникати)', 'Сильний пілот (рекомендовано)'],
        rows: [
          ['Складність середовища', 'Лише тиха порожня переговорка HQ', 'Високий металевий склад + типовий офіс філії'],
          ['Парк клієнтів', 'Нові ноутбуки Wi-Fi 6E ІТ-інженерів', 'Реальні сканери Zebra/Honeywell, AGV, VoIP, старі планшети'],
          ['Тривалість тесту', '2-годинний вечірній обхід із пінгом', '72-годинний безперервний піковий WMS soak'],
          ['Гігієна RF співіснування', 'Ті самі канали / Auto-RF б’ється з живим Cisco', 'Явний поділ неперекривних каналів 20 MHz']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Старі бойові сканери Cisco раптово отримують на 30% вищу затримку в день увімкнення пілотних AP Aruba',
          causes: [
            'Обидва вендори запустили типовий Auto-RF/AirMatch і вибрали однакові канали UNII-1 (`36/40/44/48`) та перекривні 2,4 GHz `1/6/11`.',
            'Пілот Aruba транслював зайві додаткові SSID, роздуваючи ефір beacon-кадрів.'
          ],
          resolution: [
            'Негайно застосуйте карту розділених каналів і вимкніть/приглушіть радіо 2,4 GHz на не-2,4 пілотних AP Aruba.',
            'Обмежте пілотні AP Aruba єдиним тестовим SSID (`IND-SCAN-PILOT`) до повного атомарного перемикання.'
          ]
        },
        {
          symptom: 'Пілотні сканери легко проходять роумінг на UNII-1, але зникають, щойно Aruba переходить на DFS-канал 100',
          causes: [
            'Стара прошивка або регіональний SKU сканера вимикає DFS-канали UNII-2/UNII-2e або занадто довго зависає на пасивному скануванні DFS.'
          ],
          resolution: [
            'Звірте точну матрицю підтримуваних регуляторних каналів сканера до переводу пілоту/продакшну на DFS.',
            'Закріпіть критичні зони сканерів на підтримуваних не-DFS каналах до сертифікації DFS новими прошивками.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пілоти співіснування тестують на виділеному тестовому SSID замість клонування бойового SSID?',
          a: 'B1-B2: Клонування бойового SSID затягує непідготовлених працівників у пілот і ламає роумінг. Детальніше рівня Senior: Трансляція живого SSID на перекривних AP Aruba змушує непілотних клієнтів стрибати через ізольовані домени Cisco ↔ Aruba (повний EAP-TLS + конфлікт MDID). `IND-SCAN-PILOT` чисто обмежує трафік 20–25 контрольними пристроями з миттєвим відкатом через EMM.',
          difficulty: 'Principal'
        },
        {
          q: 'Що трапиться з RF складу, якщо повісити пілотні AP Aruba поруч із живими AP Cisco на типових налаштуваннях Auto-RF?',
          a: 'B1-B2: Обидва вендори битимуться за одні й ті самі канали й усе сповільнять. Детальніше рівня Senior: Жоден RRM/AirMatch не координує канали з конкурентом — обидва бачать ріст завад, синхронно стрибають каналами, подвоюють beacon-кадри в одному каналі, роздувають CCA busy і псують базові метрики пілоту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому тихий поверх головного офісу — жахливий вибір як ЄДИНИЙ пілотний майданчик?',
          a: 'B1-B2: Офіси легкі — вони не зловлять баги складських сканерів, металевих стелажів чи роумінгу. Детальніше рівня Senior: Корпоративні міграції зазвичай ламаються на старих сканерах, спрямованих антенах, високих стелях, корпусах -25°C і таймаутах WMS під змінами. Завжди тестуйте найважчий реальний промисловий архетип перед масовою закупівлею 2 000 AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Які мінімальні кількісні докази мають існувати до оголошення пілоту «GO» для Хвилі 1?',
          a: 'B1-B2: Кілька повних змін із реальними пристроями, мінімум обривів, швидкий роумінг і нуль збоїв. Детальніше рівня Senior: Щонайменше 72 години пікової роботи на ≥20 реальних сканерах/клієнтах із показниками: auth ≥99,5%, нуль крашів/витоків пам’яті AP, пауза роумінгу в допуску додатка, нуль регресії затримок WMS і кількість тікетів ≤ старого рівня — підписано ІТ та операційним директором складу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Скласти план розділених каналів співіснування та скоркарту 72-годинного soak',
        objectives: ['Локальний регуляторний список каналів (ETSI/FCC)', 'Python-оцінювач вище'],
        steps: [
          'Чисто розділіть не-DFS і DFS канали 20 MHz 5 GHz між продакшном Cisco та пілотом Aruba (зазначте застереження для старих не-DFS клієнтів).',
          'Визначте налаштування стримування 2,4 GHz, щоб пілотні beacon-кадри не погіршили старий IoT на підлозі.',
          'Складіть лист критеріїв виходу Go/No-Go на підпис керівнику складу (з миттєвим відкатом EMM).'
        ]
      }
    },
    {
      title: 'Budżet zakłóceń RF koegzystencji dwudostawczej, wybór pilotażu i 72-godzinny soak-test skanerów',
      designBrief:
        'Zarządzaj współistnieniem Cisco + Aruba podczas pilotaży za pomocą ścisłego budżetu kanałów/EIRP, obiektywnej oceny lokalizacji pilotażowych oraz rygorystycznego 72-godzinnego testu obciążeniowego na prawdziwych skanerach magazynowych.',
      overview:
        'Zawieszenie 50 pilotażowych AP Aruby obok 50 aktywnych AP Cisco na tych samych kanałach natychmiast **podwaja zajętość kanału, wywołuje chaos CCI i unieważnia każdą metrykę pilotażu**. Udane pilotaże projektują jawny **budżet koegzystencji RF** (rozdzielone kanały, ograniczony EIRP, izolowany testowy SSID) i weryfikują wynik obiektywnym **72-godzinnym testem w szczycie zmian** na realnych skanerach, wózkach i WMS.',
      keyConcepts: [
        {
          term: 'Budżet rozdzielonych kanałów koegzystencji',
          detail: 'W tymczasowej strefie pilotażu przydziel AP Cisco i Aruby **wzajemnie rozłączne kanały 20 MHz** (np. Cisco na UNII-1 `36/40/44/48` + część UNII-3; pilotaż Aruba na podzbiorze UNII-3/UNII-2c) z ograniczonym Tx — minimalizując kolizje CCA przy stabilnej produkcji.'
        },
        {
          term: 'Dobór archetypów lokalizacji pilotażowej',
          detail: 'Nigdy nie wybieraj wyłącznie cichego biura HQ! Wybierz **1 reprezentatywne biuro + 1 trudny magazyn wysokiego składowania/fabrykę** z prawdziwym metalem, strefą mroźni/EMI, starymi skanerami, lokalnym wsparciem IT i zmianami 24x5.'
        },
        {
          term: 'Bramka 72-godzinnego testu produkcyjnego (soak)',
          detail: '10-minutowy ping inżyniera niczego nie dowodzi. Prawdziwy soak Go/No-Go trwa **wiele zmian (minimum 72 godziny ze szczytową kompletacją/przyjęciami)**, mierząc zrywania skanerów, opóźnienia WMS, % sukcesu RADIUS, błędy roamingu, CPU/RAM AP oraz zgłoszenia helpdesk.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: koegzystencja celowo zostawia **mniej kanałów na dostawcę** (np. po 4–6 kanałów na 5 GHz), przez co chwilowa pojemność lekko spada — nigdy nie wymiaruj docelowej przepustowości na półwidmie pilotażu; oceniaj stabilność, roaming, autoryzację i błędy.',
        'Zasada dedykowanego testowego SSID: w trakcie równoległego pilotażu uruchamiaj skanery testowe na **wydzielonym SSID pilotażowym** (np. `IND-SCAN-PILOT`), nie duplikując produkcyjnego SSID Cisco — zapobiega to przypadkowemu ściąganiu zwykłych pracowników na pilotaż.',
        'Warunek wstępny i ryzyko: nigdy nie zostawiaj podwójnej warstwy AP w stałym nakładaniu po zakończeniu okna pilotażu (14–21 dni). Natychmiast wyłącz/admin-down stare AP po odbiorze strefy, by odzyskać pełne pasmo 5/6 GHz.',
        'Deterministyczne wycofanie: utrzymuj **jedno kliknięcie powrotu** w grupach EMM pilotażowych Zebra/Honeywell do produkcyjnego SSID Cisco w <2 minuty, jeśli błędy/zawieszenia WMS przekroczą progi pilotażu (>1% nieudanych skanów lub spadek auth >0,5%).'
      ],
      cliTitles: [
        'Plan rozdzielonych kanałów koegzystencji pilotażu (Cisco + Aruba — Simulated)',
        'Ocena Go/No-Go 72-godzinnego soak-testu w Pythonie (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): skrypt Go/No-Go sprawdza wszystkie 6 mierzalnych bramek SLA w pełnym 72-godzinnym oknie (25 żywych skanerów, 99,7% auth, średnia przerwa roamingu 64 ms, 0 restartów AP) przed odblokowaniem fal dla 50 lokalizacji.',
      comparisonTable: {
        title: 'Archetypy kandydatów na pilotaż i kryteria oceny',
        headers: ['Czynnik wyboru pilotażu', 'Słaby pilotaż (unikać)', 'Silny pilotaż (zalecany)'],
        rows: [
          ['Trudność środowiska', 'Wyłącznie cicha salka biurowa HQ', 'Wysoki metalowy magazyn + typowe biuro oddziału'],
          ['Mieszanka klientów', 'Nowe laptopy Wi-Fi 6E inżynierów IT', 'Realne skanery Zebra/Honeywell, AGV, VoIP, stare tablety'],
          ['Czas trwania testu', '2-godzinny wieczorny spacer z pingiem', '72-godzinny ciągły soak WMS w szczycie zmian'],
          ['Higiena RF koegzystencji', 'Te same kanały / Auto-RF walczy z Cisco', 'Jawny rozłączny podział kanałów 20 MHz']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Produkcyjne skanery Cisco nagle mają o 30% wyższe opóźnienie w dniu włączenia pilotażowych AP Aruby',
          causes: [
            'Obaj dostawcy uruchomili domyślny Auto-RF/AirMatch i wybrali identyczne kanały UNII-1 (`36/40/44/48`) oraz nakładające się 2,4 GHz `1/6/11`.',
            'Pilotaż Aruby rozgłaszał zbędne dodatkowe SSID pompując ramki beacon.'
          ],
          resolution: [
            'Natychmiast wymuś mapę rozdzielonych kanałów i wyłącz/ścisz radia 2,4 GHz na pilotażowych AP Aruby.',
            'Ogranicz pilotaż Aruby do jednego testowego SSID (`IND-SCAN-PILOT`) aż do pełnego atomowego przełączenia.'
          ]
        },
        {
          symptom: 'Pilotażowe skanery świetnie zdają roaming na UNII-1, ale znikają, gdy Aruba przechodzi na kanał DFS 100',
          causes: [
            'Starszy firmware lub regionalny SKU skanera wyłącza kanały DFS UNII-2/UNII-2e lub zbyt długo wisi na pasywnym skanowaniu DFS.'
          ],
          resolution: [
            'Zweryfikuj macierz obsługiwanych kanałów regulacyjnych skanera przed wpuszczeniem pilotażu/produkcji na DFS.',
            'Przypnij strefy krytyczne dla skanerów do wspieranych kanałów nie-DFS do czasu certyfikacji aktualizacji firmware.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pilotaże koegzystencji testuje się na dedykowanym SSID zamiast klonować produkcyjny SSID?',
          a: 'B1-B2: Klonowanie żywego SSID wciąga nieprzygotowanych pracowników na pilotaż i psuje roaming. Szczegół Senior: Rozgłaszanie produkcyjnego SSID na nakładających się AP Aruby powoduje przeskoki pracowników między izolowanymi domenami Cisco ↔ Aruba (pełny EAP-TLS + niezgodność MDID). `IND-SCAN-PILOT` ogranicza test do 20–25 urządzeń z natychmiastowym wycofaniem przez EMM.',
          difficulty: 'Principal'
        },
        {
          q: 'Co stanie się z RF w magazynie, gdy powiesisz pilotażowe AP Aruby obok żywych AP Cisco na domyślnym Auto-RF?',
          a: 'B1-B2: Obaj dostawcy zaczną walczyć o te same kanały i spowolnią całą sieć. Szczegół Senior: Żaden RRM/AirMatch nie koordynuje kanałów z konkurencyjną platformą — oba widzą wzrost zakłóceń, jednocześnie przeskakują kanały, podwajają beacony, zawyżają CCA busy i fałszują bazowe wyniki pilotażu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ciche piętro biura HQ to fatalny wybór jako JEDYNA lokalizacja pilotażowa?',
          a: 'B1-B2: Biura są łatwe — nie wykryją błędów skanerów magazynowych, metalowych regałów czy roamingu. Szczegół Senior: Migracje korporacyjne zwykle wykładają się na starych skanerach, antenach kierunkowych, wysokich stropach, obudowach -25°C i timeoutach WMS. Zawsze sprawdź najtrudniejszy przemysłowy archetyp przed masowym zakupem 2 000 AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie minimalne dowody ilościowe muszą istnieć przed ogłoszeniem „GO” dla Fali 1?',
          a: 'B1-B2: Kilka pełnych zmian na prawdziwych urządzeniach, mało zerwań, szybki roaming i zero awarii. Szczegół Senior: Minimum 72 godziny szczytowej pracy na ≥20 realnych skanerach/klientach: auth ≥99,5%, zero restartów/wycieków pamięci AP, przerwa roamingu w normie aplikacji, brak regresji opóźnień WMS i zgłoszenia ≤ poziomu bazowego — podpisane wspólnie przez IT i Kierownika Magazynu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan rozdzielonych kanałów koegzystencji i karta 72-godzinnego soak-testu',
        objectives: ['Lokalna lista kanałów regulacyjnych (ETSI/FCC)', 'Powyższy skrypt oceniający w Pythonie'],
        steps: [
          'Rozdziel czysto kanały nie-DFS i DFS 20 MHz 5 GHz między produkcję Cisco i pilotaż Aruby (zaznacz ograniczenia dla klientów bez DFS).',
          'Zdefiniuj tłumienie 2,4 GHz chroniące starsze urządzenia IoT na hali przed beaconami pilotażu.',
          'Przygotuj kartę wyjścia Go/No-Go do współpodpisania przez kierownika magazynu (z natychmiastowym cofnięciem EMM).'
        ]
      }
    }
  );

  // =========================================================================
  // 15. wifi-mig-50site-2000ap-cutover-waves
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-50site-2000ap-cutover-waves',
    {
      title: 'Поетапні хвилі перемикання 50 майданчиків / 10 країн / 2 000 AP, регуляторні домени й відкат',
      designBrief:
        'Оркеструвати міжнародне розгортання 2 000 AP на 50 виробничих, складських та офісних майданчиках — вишикувавши хвилі за рівнем ризику, контролюючи національні регуляторні домени (10 країн), заморожування змін під час піків і детермінований відкат по зонах.',
      overview:
        'Перемикання 2 000 AP у 10 країнах — це настільки ж **програма промислової логістики й управління ризиками**, наскільки RF-проєкт. Замовлення невірних регуляторних SKU (наприклад, `-US` відправлені до ЄС/Японії), запуск спершу на флагманському хабі в піковий Q4 або відсутність жорстких **часових гейтів Go/No-Go** у недільному вікні гарантують зірвані вікна та дорогі зупинки виробничих ліній.',
      keyConcepts: [
        {
          term: 'Послідовність хвиль за рівнем ризику',
          detail: 'Ніколи не починайте з флагманського заводу 24x7 на 300 AP! Вишиковуйте: **Wave 0** (Lab + 1 офіс + 1 пілотний склад) → **Wave 1** (3–5 малих безпечних філій) → **Wave 2** (регіональні середні офіси/депо) → **Wave 3** (великі денні заводи) → **Wave 4** (флагманські хаби 24x7 із виділеним war-room вендора).'
        },
        {
          term: 'Відповідність регуляторним доменам у різних країнах',
          detail: 'У 10 країнах дозволені канали 5 GHz UNII, правила DFS/TPC, ліміти вуличної потужності та **легальність 6 GHz Standard Power / LPI / AFC** суттєво різняться (FCC проти ETSI, UK, JP/KR/IN/BR). Апаратні SKU (`RW`/`US`/`JP`/`EG`) і **коди країн** в Aruba Central/Controller мають суворо збігатися з місцем монтажу ще до відправлення.'
        },
        {
          term: 'Обмежене в часі вікно змін і Точка Неповернення',
          detail: 'Кожен ранбук перемикання потребує жорстких часових відсічок (наприклад, вікно 00:00–06:00: фізична заміна до 02:30, базові smoke-тести до 03:30, **рішення Точки Неповернення о 04:00**, залишаючи 2 повні години на відкат і перевірку бази Cisco до старту зміни о 06:00!).'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: реалістичний нічний темп заміни залежить від висоти стель, доступу підіймачів, дозволів на стелажі та стану кабелів (~15–25 офісних AP або **6–12 високостелажних спрямованих складських AP** на бригаду з 2 сертифікованих висотників за 6-годинне вікно) — ніколи не плануйте плоскі «50 AP/ніч» в активних стелажах 14 м.',
        'Дисципліна логістики й підготовки (staging): готуйте AP централізовано або локально — прив’язуйте серійні номери в Aruba Central, призначайте Group/Site/Labels, накатуйте затверджену прошивку, друкуйте контрастні етикетки **відповідно до фізичного плану** і тестуйте PoE-старт до ночі виїзду підіймачів!',
        'Передумова та ризик: суворо дотримуйтеся **бізнес-мораторіїв (blackout freezes)** (закриття фінансового місяця, піковий Q4/Black Friday, регуляторні аудити, оновлення ERP) і НІКОЛИ не поєднуйте дві взаємозалежні зміни (наприклад, заміну WAN-роутера + міграцію Wi-Fi) в одному вікні сайту.',
        'Детермінований відкат: тримайте зняті AP Cisco **промаркованими та фізично цілими біля підіймача/зони staging** (не викидайте у сміття!) зі збереженими конфігами портів по MAC/порту до завершення періоду стабільності. Якщо гейт 04:00 не пройдено — поверніть AP Cisco, відновіть профіль портів, перевірте join на WLC і тестовий логін сканера у WMS до передачі зміни.'
      ],
      cliTitles: [
        'Python-планувальник ємності та графіка хвиль 50 майданчиків / 2 000 AP (Simulated)',
        'Таймлайн гейтів ранбуку ночі перемикання (00:00–06:00 — Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): модель розгортання точно сумується у 50 майданчиків / 2 000 AP у 5 хвилях за рівнем ризику з явними 7–14-денними soak-гейтами та жорсткою межею відкату о 04:00 для захисту зміни о 06:00.',
      comparisonTable: {
        title: 'Матриця управління хвилями перемикання в кількох країнах',
        headers: ['Рівень хвилі', 'Майданчики / AP', 'Головний фокус ризиків', 'Гейт переходу до наступної хвилі'],
        rows: [
          ['Wave 0 (Pilot)', '2 сайти / ~80 AP', 'Доказ RF/антен/ClearPass/сканерів', '72h soak + 14d стабільність + підпис Exec'],
          ['Wave 1 (Small Branches)', '12 сайтів / ~240 AP', 'Постачання, порти, віддалений staging', '0 P1 аварій, <2% переробок'],
          ['Wave 2 (Mid-Tier)', '18 сайтів / ~540 AP', 'Коди країн, баланс WAN', '100% аудит кодів країн + auth ≥99,5%'],
          ['Wave 3 (Factories)', '12 сайтів / ~660 AP', 'Такелаж, EMI, наведення антен, зміни', 'Паритет затримок WMS + обхід повних стелажів'],
          ['Wave 4 (Flagship 24x7)', '6 сайтів / ~480 AP', 'War-room гіпердогляд без простоїв', '30d SLA стабільність → відкриття декому']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP, доставлені на регіональний завод у Європі чи APAC, не підіймають канали 5 GHz / 6 GHz або видають помилку регуляторної невідповідності',
          causes: [
            'Відправлено невірний регіональний апаратний SKU (наприклад, FCC/US на не-FCC майданчик) або невірно виставлено код країни в Aruba Central.'
          ],
          resolution: [
            'НЕГАЙНО зупиніть монтаж — НЕ форсуйте чужий код країни (нелегальна робота радіо). Ізолюйте помилкові SKU та терміново замовте правильний домен `RW` / регіональні AP.'
          ]
        },
        {
          symptom: 'О 03:45 під час заводського вікна 40% сканерів не підключаються до Aruba, а у бригади лишилася 1 година до зміни',
          causes: [
            'Неочікувана несумісність прошивки/сертифіката унікальної лінії сканерів (непілотна модель!).'
          ],
          resolution: [
            'Без вагань виконайте **відкат Точки Неповернення о 04:00**: поверніть робочі старі AP Cisco з промаркованих ящиків, відновіть збережені конфіги портів, перевірте join до WLC + тестове сканування WMS до 05:30 і відтворіть проблему в лабораторії до перенесення хвилі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо розраховувати жорстку «Точку Неповернення» за годинником у кожному вікні перемикання заводу?',
          a: 'B1-B2: Щоб завжди лишався час безпечно повернутися назад до приходу працівників о 6 ранку. Детальніше рівня Senior: Без попередньо узгодженого гейту (наприклад, 04:00 у вікні 00:00–06:00) команди оптимістично дебажать до 05:45 — не залишаючи часу на відновлення Cisco й спричиняючи простій заводу. Жорсткий годинник прибирає емоції з рішення про відкат.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому НІКОЛИ не можна викидати або знімати етикетки зі старих AP Cisco під час ночі перемикання?',
          a: 'B1-B2: Бо можливо доведеться швидко повернути їх на місце, якщо щось зламається. Детальніше рівня Senior: Маркування кожної знятої AP Cisco її точним портом комутатора та координатою сітки стелі — і зберігання в ящику staging на час soak-періоду — перетворює аварійний відкат на детерміновану 60-хвилинну операцію замість хаотичних здогадок.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка регуляторна пастка найчастіше б’є по глобальних розгортаннях у 10 країнах?',
          a: 'B1-B2: Різні країни дозволяють різні канали Wi-Fi та апаратні моделі. Детальніше рівня Senior: Відправлення заблокованих FCC (`-US`) SKU до ЄС/UK/APAC, вмикання нелегальних каналів 6 GHz там, де місцеві регулятори ще не дозволили LPI/AFC, або ігнорування національних правил DFS створює юридичні порушення й неробочі радіо. Перевіряйте коди країн при закупівлі ТА при staging у Central.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому «50 замінених AP за ніч» нереалістично у високостелажному складі 14 м порівняно з офісом із підвісною стелею?',
          a: 'B1-B2: Високі склади потребують підіймачів, огорож безпеки та точного наведення антен, що займає значно більше часу. Детальніше рівня Senior: Заміна в офісі займає 10–15 хв/AP зі стремянки. Високий склад вимагає блокування проходів, перестановки ножичного підіймача, страховки, герметизації коаксіалу, наведення downtilt інклінометром і затягування кронштейнів — реально ~6–12 AP на бригаду з 2 осіб за 6-годинне вікно.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Скласти CAB-ранбук перемикання 50 майданчиків і регуляторний чеклист',
        objectives: ['Python-оцінювач хвиль вище', 'Синтетичний список 10 країн (US, DE, PL, UK, FR, ES, NL, MX, JP, AU)'],
        steps: [
          'Побудуйте контрольну матрицю SKU/регуляторних доменів, позначаючи `US` vs `RW` vs `JP` залізо та легальність 6 GHz по країнах.',
          'Опишіть похвилинний ранбук 00:00–06:00 із віхами фізичної заміни, smoke-тестами, гейтом Go/Rollback о `04:00` і передачею на гіпердогляд Day-1.',
          'Визначте точні пороги запуску відкату (наприклад, >5% відмов join AP, збій логіну WMS, невирішена проблема CoA).'
        ]
      }
    },
    {
      title: 'Fale przełączeń 50 lokalizacji / 10 krajów / 2 000 AP, domeny regulacyjne i wycofanie produkcyjne',
      designBrief:
        'Orkiestruj międzynarodowe wdrożenie 2 000 AP w 50 zakładach, magazynach i biurach — szeregując fale według ryzyka, pilnując krajowych domen regulacyjnych (10 krajów), zamrożeń zmian i deterministycznego wycofania strefowego.',
      overview:
        'Przełączenie 2 000 AP w 10 krajach to w równym stopniu **program logistyki przemysłowej i zarządzania ryzykiem**, co projekt RF. Zamówienie złych SKU regulacyjnych (np. `-US` wysłane do UE/Japonii), start od flagowego hubu w szczycie Q4 albo brak twardych **bramek czasowych Go/No-Go** w niedzielnym oknie gwarantują przerwane okna i kosztowne przestoje produkcji.',
      keyConcepts: [
        {
          term: 'Kolejkowanie fal według ryzyka',
          detail: 'Nigdy nie zaczynaj od flagowej fabryki 24x7 na 300 AP! Ustaw: **Wave 0** (Lab + 1 biuro + 1 magazyn pilotażowy) → **Wave 1** (3–5 małych bezpiecznych oddziałów) → **Wave 2** (średnie biura/depo) → **Wave 3** (duże zakłady dzienne) → **Wave 4** (flagowe huby 24x7 z war-roomem dostawcy).'
        },
        {
          term: 'Zgodność z domenami regulacyjnymi w wielu krajach',
          detail: 'W 10 krajach dozwolone kanały 5 GHz UNII, reguły DFS/TPC, limity mocy zewnętrznej oraz **legalność 6 GHz Standard Power / LPI / AFC** różnią się drastycznie (FCC vs ETSI vs UK vs JP/KR/IN/BR). SKU sprzętowe (`RW`/`US`/`JP`/`EG`) i **kody krajów** w Aruba Central/Controller muszą ściśle odpowiadać miejscu instalacji przed wysyłką.'
        },
        {
          term: 'Okno zmian ograniczone czasem i Punkt Bez Powrotu',
          detail: 'Każdy runbook wymaga twardych zegarów (np. okno 00:00–06:00: wymiana fizyczna do 02:30, testy smoke do 03:30, **decyzja Punktu Bez Powrotu o 04:00**, zostawiając 2 pełne godziny na wycofanie i weryfikację bazy Cisco przed zmianą o 06:00!).'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: realne nocne tempo wymiany zależy od wysokości stropu, dostępu podnośników, zezwoleń na regały i okablowania (~15–25 biurowych AP lub **6–12 wysokich kierunkowych AP magazynowych** na 2-osobową certyfikowaną ekipę w oknie 6 h) — nigdy nie zakładaj płaskich „50 AP/noc” w czynnych regałach 14 m.',
        'Dyscyplina łańcucha dostaw i stagingu: przygotowuj AP centralnie lub lokalnie — dodaj numery seryjne w Aruba Central, przypisz Group/Site/Labels, wgraj zatwierdzony firmware, wydrukuj czytelne etykiety **zgodne z rzutem** i przetestuj boot PoE przed nocą podnośników!',
        'Warunek wstępny i ryzyko: respektuj **zamrożenia biznesowe (blackout freezes)** (zamknięcie miesiąca finansowego, szczyt Black Friday/Q4, audyty regulacyjne, upgrade ERP) i NIGDY nie łącz dwóch współzależnych zmian (np. wymiana routera WAN + migracja Wi-Fi) w jednym oknie.',
        'Deterministyczne wycofanie: trzymaj zdjęte AP Cisco **opisane i nienaruszone przy podnośniku/strefie staging** (nie wyrzucaj!) wraz z zapisanymi konfiguracjami portów per MAC/port do końca stabilizacji. Gdy bramka 04:00 padnie — odtwórz AP Cisco, przywróć konfiguracje portów, sprawdź join do WLC i testowe skanowanie WMS przed przekazaniem zmiany.'
      ],
      cliTitles: [
        'Planer pojemności i harmonogramu fal 50 lokalizacji / 2 000 AP w Pythonie (Simulated)',
        'Oś czasu bramek runbooka nocy przełączenia (00:00–06:00 — Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): model sumuje się dokładnie do 50 lokalizacji / 2 000 AP w 5 falach ryzyka z jawnymi bramkami soak 7–14 dni oraz twardą granicą wycofania 04:00 chroniącą start zmiany o 06:00.',
      comparisonTable: {
        title: 'Macierz zarządzania falami przełączeń międzynarodowych',
        headers: ['Poziom fali', 'Lokalizacje / AP', 'Główne ryzyko', 'Bramka przejścia do kolejnej fali'],
        rows: [
          ['Wave 0 (Pilot)', '2 obiekty / ~80 AP', 'Dowód RF/anten/ClearPass/skanerów', '72h soak + 14d stabilności + podpis Exec'],
          ['Wave 1 (Small Branches)', '12 obiektów / ~240 AP', 'Łańcuch dostaw, porty, zdalny staging', '0 awarii P1, <2% poprawek'],
          ['Wave 2 (Mid-Tier)', '18 obiektów / ~540 AP', 'Kody krajów, balans WAN', '100% audyt kodów krajów + auth ≥99,5%'],
          ['Wave 3 (Factories)', '12 obiektów / ~660 AP', 'BHP wysokościowe, EMI, celowanie, zmiany', 'Parytet opóźnień WMS + spacer pełnych regałów'],
          ['Wave 4 (Flagship 24x7)', '6 obiektów / ~480 AP', 'War-room hypercare bez przestojów', '30d stabilności SLA → zgoda na wycofanie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP wysłane do fabryki w Europie lub APAC nie uruchamiają kanałów 5 GHz / 6 GHz lub zgłaszają niezgodność regulacyjną',
          causes: [
            'Wysłano zły regionalny SKU (np. FCC/US do obiektu spoza FCC) albo ustawiono błędny kod kraju w Aruba Central.'
          ],
          resolution: [
            'NATYCHMIAST przerwij montaż — NIE wymuszaj błędnego kodu kraju (nielegalna emisja radiowa). Odizoluj wadliwe SKU i przyspiesz wysyłkę poprawnego `RW` / regionu.'
          ]
        },
        {
          symptom: 'O 03:45 w oknie fabrycznym 40% skanerów nie łączy się z Arubą, a ekipie została 1 godzina do startu zmiany',
          causes: [
            'Nieprzewidziana niezgodność firmware/certyfikatu unikalnej linii skanerów (model spoza pilotażu!).'
          ],
          resolution: [
            'Bez ego uruchom **wycofanie Punktu Bez Powrotu o 04:00**: odtwórz opisane AP Cisco ze skrzynek, przywróć zapisane konfiguracje portów, zweryfikuj join do WLC + skan WMS do 05:30 i odtwórz błąd w laboratorium przed rezerwacją nowego terminu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wyznaczasz twardy zegar „Punktu Bez Powrotu” w każdym oknie przełączenia fabryki?',
          a: 'B1-B2: Aby zawsze mieć dość czasu na bezpieczny powrót przed przyjściem zmiany o 6 rano. Szczegół Senior: Bez uzgodnionej wcześniej bramki (np. 04:00 w oknie 00:00–06:00) zespoły optymistycznie debugują do 05:45 — nie zostawiając czasu na przywrócenie Cisco i zatrzymując produkcję. Twardy zegar wyłącza emocje z decyzji o wycofaniu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego NIGDY nie wolno wyrzucać ani odklejać etykiet ze starych AP Cisco podczas nocy przełączenia?',
          a: 'B1-B2: Ponieważ może być trzeba szybko zawiesić je z powrotem. Szczegół Senior: Etykieta z dokładnym portem switcha i koordynatą siatki sufitu oraz przechowywanie w skrzyni stagingowej przez okres soak zamieniają awaryjne wycofanie w przewidywalną 60-minutową operację zamiast chaosu.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka pułapka regulacyjna najczęściej uderza w globalne wdrożenia w 10 krajach?',
          a: 'B1-B2: Różne kraje dopuszczają różne kanały Wi-Fi i modele sprzętu. Szczegół Senior: Wysłanie zablokowanych FCC (`-US`) SKU do UE/UK/APAC, włączenie nielegalnych kanałów 6 GHz bez zatwierdzenia LPI/AFC lub pominięcie lokalnych reguł DFS kończy się złamaniem prawa i martwymi radiami. Kontroluj kody krajów przy zakupie ORAZ podczas stagingu w Central.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego „50 wymienionych AP na noc” jest nierealne w wysokim magazynie 14 m w porównaniu z biurem?',
          a: 'B1-B2: Wysokie magazyny wymagają podnośników, wygrodzeń BHP i precyzyjnego celowania anten. Szczegół Senior: Wymiana biurowa zajmuje 10–15 min/AP z drabiny. Wysoki magazyn to blokady alejek, przestawianie podnośników, uprzęże, uszczelnianie koncentryków, pochylanie inklinometrem i dokręcanie uchwytów — realnie ~6–12 AP na 2-osobową ekipę w 6-godzinnym oknie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Runbook CAB dla 50 lokalizacji i lista regulacyjna',
        objectives: ['Powyższy estymator fal w Pythonie', 'Syntetyczna lista 10 krajów (US, DE, PL, UK, FR, ES, NL, MX, JP, AU)'],
        steps: [
          'Zbuduj macierz kontroli SKU/domen regulacyjnych oznaczając `US` vs `RW` vs `JP` oraz legalność 6 GHz w każdym kraju.',
          'Przygotuj minutowy runbook 00:00–06:00 z kamieniami wymiany, testami smoke, bramką Go/Rollback o `04:00` i przekazaniem Day-1 hypercare.',
          'Określ dokładne progi uruchomienia wycofania (np. >5% błędów join AP, błąd logowania WMS, niedziałające CoA).'
        ]
      }
    }
  );

  // =========================================================================
  // 16. wifi-mig-decomm-monitoring-acceptance
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-mig-decomm-monitoring-acceptance',
    {
      title: 'Моніторинг SLA після перемикання, декомісія AireOS/C9800, очищення ліцензій і підписання керівництвом',
      designBrief:
        'Коректно закрити міграцію 2 000 AP — відстежуючи 30-денну телеметрію SLA гіпердогляду проти базових метрик до міграції, виконуючи безпечний вивід AireOS/C9800/ISE без залишкових конфігів, звіряючи ліцензії/активи й оформляючи фінальне підписання керівництвом.',
      overview:
        'Міграція **не завершена**, коли остання AP заблимала зеленим. Забуті керуючі IP WLC, залишкові RADIUS NAD, мертві резервації DHCP, старі SNMP-опитувачі та подвійно оплачувані Smart Licenses/контракти підтримки роками з’їдають гроші й розширюють поверхню атаки. Формальна **30-денна валідація SLA**, **контрольована декомісія** та **письмове приймання керівництвом** перетворюють технічну заміну на закритий, аудитований успіх програми.',
      keyConcepts: [
        {
          term: 'Паритет базових KPI до та після перемикання',
          detail: 'Порівняйте жорсткі KPI, зняті *до* міграції, із 30-денними показниками Aruba Central/ClearPass після перемикання: **% успішної автентифікації 802.1X**, **середній час роумінгу**, **завантаження каналів / ретрансміти**, **затримка DHCP/DNS** та **кількість бездротових тікетів ServiceDesk на 1 000 користувачів**.'
        },
        {
          term: 'Гігієна безпечної декомісії',
          detail: 'Виводьте поетапно: (1) **Вимкнення/карантин** старих контролерів AireOS/C9800 (збережіть знімок VM/архів конфігу на 30–60 днів!), (2) **Відкликання** зайвих секретів RADIUS NAD, записів TACACS, DNS A/PTR, пулів DHCP і сповіщень моніторингу, (3) **Санітизація** пам’яті/конфігів списаних AP (`write erase` / factory reset) до перепродажу чи утилізації!'
        },
        {
          term: 'Звірка ліцензій, активів і CMDB',
          detail: 'Оновіть NetBox/CMDB/IPAM, видаліть старі серійні номери Cisco AP зі Smart Licensing / DNA / Catalyst Center і продовжень підтримки (уникаючи подвійної оплати!), та звірте дати закінчення підписок Aruba Central foundation/advanced.'
        }
      ],
      architectureDetails: [
        'Припущення проєктування та примітка щодо порогів: типовий вихід із гіпердогляду передбачає **30 послідовних днів** після останньої флагманської хвилі без невирішених дефектів P1/P2, архівацію всіх критичних файлів післямонтажної валідації та завершену передачу експлуатації команді Day-2 NOC.',
        'Санітизація даних і безпека: ніколи не передавайте повернені/перепродані AP Cisco або диски WLC утилізаторам із кешованими PSK, SNMP community, хешами паролів адмінів або сертифікатами — виконуйте задокументоване скидання/обнулення із сертифікатами знищення за серійними номерами.',
        'Передумова та ризик: ніколи не вимикайте старі WLC Cisco та не видаляйте бездротові Policy Sets ISE, доки не підтвердите **0 активних підключених AP (`show ap summary` = 0)** та **0 активних звернень RADIUS** із виведених підмереж NAD протягом безперервних 14 днів (це виявляє забуті AP у підвалах/комірках!).',
        'Детермінований відкат: заархівуйте зашифровані фінальні running-config, пакети tech-support C9800 і офлайн-знімки VM списаних віртуальних контролерів на 90 днів у холодному сховищі для аудиту, розслідувань чи виявлення забутих майданчиків.'
      ],
      cliTitles: [
        'Фінальний аудит нульового навантаження та обнулення старого контролера (C9800 — Simulated)',
        'Python-чеклист фінального SLA та готовності до декомісії (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): гейт закриття програми підтверджує 0 старих AP, 0 звернень ISE за 14 днів, 50/50 заархівованих післямонтажних обстежень, звірене очищення CMDB/ліцензій і -34% бездротових тікетів перед підписанням керівництвом.',
      comparisonTable: {
        title: 'Напрями закриття міграції та відповідальні власники',
        headers: ['Потік закриття', 'Артефакт підтвердження', 'Відповідальний власник', 'Фінансовий / безпековий ризик пропуску'],
        rows: [
          ['30-денна валідація SLA', 'Звіт KPI Central/ClearPass проти бази', 'Wireless Architect / Ops', 'Приховані регресії змін провокують ескалації'],
          ['Декомісія Controller / NAD', '0 join AP + 14d лог 0 звернень RADIUS', 'Network Security / AAA Lead', 'Забуті shared secrets і непатчена поверхня атаки'],
          ['Очищення активів і ліцензій', 'Сертифікат утилізації + скасування продовження', 'ITAM / Procurement', 'Подвійна оплата SmartNet/DNA роками'],
          ['Передача в Day-2 NOC', 'Оновлені ранбуки, ескалація, CMDB', 'Service Operations Manager', 'Повільний MTTR під час першої реальної аварії']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Через два тижні після вимкнення старого контролера C9800 забута AP на КПП або в куті складу повністю перестає працювати',
          causes: [
            'Віддалена/прибудована AP випала з початкового аудиту інвентарю і тихо працювала до зупинки старого контролера.'
          ],
          resolution: [
            'Завжди контролюйте **14 днів нульового join AP + нуль логів RADIUS** *перед* вимкненням і тримайте контролери вимкненими (не стертими!) під час фінального 30-денного «scream test».',
            'Тримайте 1–2% резервних AP Aruba для швидкої заміни пізно виявлених тіньових старих точок.'
          ]
        },
        {
          symptom: 'Фінансовий відділ виявляє, що компанія продовжила $180k/рік старої підтримки Cisco Wireless та ліцензій DNA через 3 місяці після переходу на Aruba',
          causes: [
            'Закупівлі/ITAM не отримали формального CSV-експорту серійних номерів списаного заліза.'
          ],
          resolution: [
            'Прив’яжіть **Підписання програми** прямо до CSV-звірки ITAM: перелічіть кожен виведений серійний номер AP/WLC Cisco, заміну Aruba, дату завершення гарантії/SmartNet і узгодження підписок Central.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не варто стирати й здавати старі контролери Cisco в утилізацію на наступний день після міграції останньої AP?',
          a: 'B1-B2: Від них усе ще можуть залежати забуті AP, і потрібне безпечне вікно перевірки на 30–60 днів. Детальніше рівня Senior: Проведення **scream test** (14 днів контролю 0 join AP + 0 звернень RADIUS, потім 30 днів вимкненого стану без стирання) безпечно виловлює недокументовані тіньові AP у підсобках чи КПП до незворотної санітизації та архіву.',
          difficulty: 'Senior'
        },
        {
          q: 'Які 4 кількісні метрики мають бути на односторінковому Executive Migration Sign-Off?',
          a: 'B1-B2: Успішність підключень, швидкість роумінгу, кількість звернень у підтримку та очищені гроші/ліцензії. Детальніше рівня Senior: Порівнюйте **базу до та після міграції** для: (1) % успіху 802.1X/WMS auth, (2) здоров’я роумінгу/ретрансмітів/ефіру на пілотних і флагманських складах, (3) обсягу Wi-Fi тікетів на 1 000 кінцевих точок і (4) % готовності архіву 50/50 обстежень + звірки ліцензій/активів.',
          difficulty: 'Senior'
        },
        {
          q: 'Який ризик безпеки ховається в забутій старій бездротовій інфраструктурі?',
          a: 'B1-B2: Старі паролі, секретні ключі та непатчені пристрої залишаються живими в мережі. Детальніше рівня Senior: Сироти-VM C9800/AireOS, старі shared secrets RADIUS NAD в ISE, кешовані PSK/сертифікати на неочищеному перепроданому залізі та забуті записи DNS/моніторингу розширюють поверхню атаки й валять аудити ISO 27001/SOC 2.',
          difficulty: 'Senior'
        },
        {
          q: 'Що обов’язково передається інженерам Day-2 NOC перед закриттям проєкту міграції на 2 000 AP?',
          a: 'B1-B2: Зрозумілі інструкції, карти, список запчастин і контакти на випадок збою. Детальніше рівня Senior: Оновлені карти Aruba Central/ClearPass, нативні фінальні файли післямонтажної валідації, стандарти портів Bridge/Tunnel, адреси запасу RMA AP, ранбуки ескалації щодо CoA/AirMatch/сканерів та перевірені пороги алертів (із приглушенням мертвих алертів Cisco).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зібрати 1-сторінковий пакет закриття міграції та декомісії для керівництва',
        objectives: ['Python-скрипт гейтів закриття вище', 'Синтетичний трекер активів на 50 майданчиків'],
        steps: [
          'Опишіть 4-етапний графік декомісії (14 днів контролю нульових звернень → 30 днів вимкненого scream test → зашифроване сховище конфігів → сертифікат скидання/санітизації).',
          'Складіть зведення KPI для керівництва, порівнюючи ілюстративні показники до/після: auth success, roam gap, частота тікетів і економія ліцензій.',
          'Підготуйте чеклист передачі Day-2 NOC без жодного забутого алерту Cisco чи старого RADIUS NAD.'
        ]
      }
    },
    {
      title: 'Monitoring SLA po przełączeniu, wycofanie AireOS/C9800, czyszczenie licencji i odbiór zarządczy',
      designBrief:
        'Zamknij czysto migrację 2 000 AP — monitorując 30-dniową telemetrię SLA hypercare względem linii bazowych, przeprowadzając bezpieczne wycofanie AireOS/C9800/ISE bez osieroconych konfiguracji, uzgadniając licencje/aktywa i uzyskując formalny podpis zarządu.',
      overview:
        'Migracja **nie jest zakończona**, gdy ostatni AP zamiga na zielono. Osierocone adresy zarządzające WLC, zapomniane wpisy RADIUS NAD, martwe rezerwacje DHCP, stare sondy SNMP oraz podwójnie opłacane Smart Licenses/umowy serwisowe przez lata pożerają budżet i poszerzają powierzchnię ataku. Formalna **30-dniowa walidacja SLA**, **kontrolowana dekomisja** oraz **pisemny odbiór zarządu** zamieniają wymianę techniczną w zamknięty, audytowalny sukces.',
      keyConcepts: [
        {
          term: 'Parytet bazowych KPI przed i po przełączeniu',
          detail: 'Porównaj twarde KPI zebrane *przed* migracją z 30-dniowymi metrykami Aruba Central/ClearPass po przełączeniu: **% sukcesu uwierzytelniania 802.1X**, **średni czas roamingu**, **zajętość kanałów / retransmisje**, **opóźnienia DHCP/DNS** oraz **zgłoszenia Wi-Fi w ServiceDesk na 1 000 użytkowników**.'
        },
        {
          term: 'Higiena bezpiecznej dekomisji',
          detail: 'Wycofuj etapami: (1) **Wyłączenie/kwarantanna** starych kontrolerów AireOS/C9800 (zachowaj snapshot VM/archiwum konfigu na 30–60 dni!), (2) **Unieważnienie** zbędnych sekretów RADIUS NAD, wpisów TACACS, rekordów DNS A/PTR, zakresów DHCP i alertów, (3) **Sanityzacja** pamięci/konfigów wycofanych AP (`write erase` / factory reset) przed odsprzedażą lub utylizacją!'
        },
        {
          term: 'Uzgodnienie licencji, zasobów i CMDB',
          detail: 'Zaktualizuj NetBox/CMDB/IPAM, usuń stare numery seryjne Cisco AP ze Smart Licensing / DNA / Catalyst Center oraz odnowień wsparcia (unikając podwójnego fakturowania!) i zrównaj terminy wygaśnięcia subskrypcji Aruba Central foundation/advanced.'
        }
      ],
      architectureDetails: [
        'Założenie projektowe i uwaga o progach: typowe zakończenie hypercare zakłada **30 kolejnych dni** po ostatniej fali flagowej bez nierozwiązanych incydentów P1/P2, pełną archiwizację krytycznych plików pomiarowych powykonawczych oraz ukończone przekazanie operacji do Day-2 NOC.',
        'Sanityzacja danych i bezpieczeństwo: nigdy nie oddawaj zwracanych/odsprzedawanych AP Cisco lub dysków WLC pośrednikom z zapisanymi PSK, ciągami SNMP, haszami haseł lub certyfikatami — wykonaj udokumentowane zerowanie/reset z certyfikatami zniszczenia według numerów seryjnych.',
        'Warunek wstępny i ryzyko: nigdy nie wyłączaj starych WLC Cisco ani nie usuwaj polityk bezprzewodowych ISE, dopóki nie potwierdzisz **0 aktywnych podłączonych AP (`show ap summary` = 0)** oraz **0 trafień RADIUS** z wycofywanych podsieci NAD przez ciągłe 14 dni (wykrywa zapomniane AP w piwnicach/schowkach!).',
        'Deterministyczne wycofanie: zarchiwizuj zaszyfrowane końcowe running-config, paczki tech-support C9800 i offline snapshoty VM wycofanych kontrolerów wirtualnych na 90 dni w zimnym magazynie na potrzeby audytów lub późno odkrytych lokalizacji.'
      ],
      cliTitles: [
        'Końcowy audyt zerowego obciążenia i zerowania starego kontrolera (C9800 — Simulated)',
        'Lista kontrolna SLA i gotowości do dekomisji w Pythonie (Simulated)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): bramka zamknięcia programu potwierdza 0 starych AP, 0 trafień ISE przez 14 dni, 50/50 zarchiwizowanych pomiarów powykonawczych, uzgodnione czyszczenie CMDB/licencji oraz spadek zgłoszeń Wi-Fi o -34% przed podpisem zarządu.',
      comparisonTable: {
        title: 'Strumienie zamknięcia migracji i odpowiedzialni właściciele',
        headers: ['Strumień zamknięcia', 'Artefakt weryfikacyjny', 'Odpowiedzialny właściciel', 'Ryzyko kosztowe / bezpieczeństwa przy pominięciu'],
        rows: [
          ['30-dniowa walidacja SLA', 'Raport KPI Central/ClearPass vs baza', 'Wireless Architect / Ops', 'Ukryte regresje zmian wywołują eskalacje'],
          ['Dekomisja Controller / NAD', '0 join AP + 14d log 0 trafień RADIUS', 'Network Security / AAA Lead', 'Osierocone sekrety i niełatana powierzchnia ataku'],
          ['Czyszczenie aktywów i licencji', 'Certyfikat utylizacji + anulowanie odnowienia', 'ITAM / Procurement', 'Podwójne płacenie SmartNet/DNA przez lata'],
          ['Przekazanie do Day-2 NOC', 'Aktualne runbooki, eskalacja, CMDB', 'Service Operations Manager', 'Wolny MTTR podczas pierwszej realnej awarii']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa tygodnie po wyłączeniu starego kontrolera C9800 zapomniany AP na portierni lub w rogu magazynu przestaje działać',
          causes: [
            'Odległy/zewnętrzny AP umknął pierwotnej inwentaryzacji i działał po cichu aż do zatrzymania starego kontrolera.'
          ],
          resolution: [
            'Zawsze obserwuj **14 dni zera join AP + zera logów RADIUS** *przed* wyłączeniem i trzymaj kontrolery wyłączone (nie wykasowane!) przez finałowy 30-dniowy „scream test”.',
            'Utrzymuj 1–2% zapasu AP Aruby do szybkiej wymiany późno odkrytych starych punktów.'
          ]
        },
        {
          symptom: 'Dział finansów odkrywa, że firma odnowiła $180k/rok starego wsparcia Cisco Wireless i licencji DNA 3 miesiące po migracji na Arubę',
          causes: [
            'Zakupy/ITAM nigdy nie dostały formalnego eksportu CSV numerów seryjnych wycofanego sprzętu.'
          ],
          resolution: [
            'Powiąż **Odbiór programu** wprost z plikiem uzgodnienia licencji ITAM: wymień każdy wycofany serial AP/WLC Cisco, zamiennik Aruby, koniec gwarancji/SmartNet i wyrównanie subskrypcji Central.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nie należy czyścić i wysyłać wycofanych kontrolerów Cisco do utylizacji dzień po migracji ostatniego AP?',
          a: 'B1-B2: Zapomniane AP mogą wciąż z nich korzystać, dlatego potrzebne jest bezpieczne okno 30–60 dni. Szczegół Senior: **Scream test** (14 dni monitoringu 0 join AP + 0 trafień RADIUS, potem 30 dni wyłączenia bez kasowania) bezpiecznie wychwytuje nieudokumentowane AP w schowkach czy portierniach przed nieodwracalnym zerowaniem i archiwizacją.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie 4 metryki ilościowe powinny znaleźć się na jednostronicowym Executive Migration Sign-Off?',
          a: 'B1-B2: Skuteczność połączeń, szybkość roamingu, zgłoszenia użytkowników i uporządkowane koszty/licencje. Szczegół Senior: Zestaw **linię bazową sprzed i po migracji** dla: (1) % sukcesu 802.1X/WMS auth, (2) kondycji roamingu/retransmisji/czasu antenowego w pilotażach i flagowych magazynach, (3) liczby zgłoszeń Wi-Fi na 1 000 końcówek oraz (4) % ukończenia archiwum 50/50 pomiarów + uzgodnienia licencji/aktywów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko bezpieczeństwa kryje się w zapomnianej wycofanej infrastrukturze bezprzewodowej?',
          a: 'B1-B2: Stare hasła, tajne klucze i niezałatane urządzenia zostają aktywne w sieci. Szczegół Senior: Osierocone VM C9800/AireOS, przestarzałe sekrety RADIUS NAD w ISE, zapisane PSK/certyfikaty na niewyczyszczonym sprzęcie oraz martwe wpisy DNS/monitoringu poszerzają powierzchnię ataku i oblewają audyty ISO 27001/SOC 2.',
          difficulty: 'Senior'
        },
        {
          q: 'Co musi zostać przekazane inżynierom Day-2 NOC przed zamknięciem projektu migracji 2 000 AP?',
          a: 'B1-B2: Jasne instrukcje, mapy, lista zapasów i kontaktów na wypadek awarii. Szczegół Senior: Zaktualizowane mapy Aruba Central/ClearPass, natywne pliki pomiarów powykonawczych, standardy portów Bridge/Tunnel, lokalizacje zapasu RMA AP, runbooki eskalacji dla CoA/AirMatch/skanerów oraz zweryfikowane progi alertów (z wygaszeniem martwych alertów Cisco).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 1-stronicowy pakiet zamknięcia migracji i dekomisji dla zarządu',
        objectives: ['Powyższy skrypt bramek zamknięcia w Pythonie', 'Syntetyczny rejestr aktywów 50 lokalizacji'],
        steps: [
          'Zapisz 4-etapowy harmonogram wycofania (14 dni zera trafień → 30 dni wyłączonego scream testu → zaszyfrowane archiwum konfigów → certyfikat resetu/sanityzacji).',
          'Przygotuj podsumowanie KPI dla zarządu porównujące przykładowe wartości przed i po: auth success, roam gap, zgłoszenia i czyszczenie licencji.',
          'Ułóż listę przekazania Day-2 NOC potwierdzającą zero martwych alertów Cisco i starych wpisów RADIUS NAD.'
        ]
      }
    }
  );
})();
