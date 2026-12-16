// Localized incident walkthroughs and labs for Aruba (Phase 2).
// CLI bodies and canonical protocol/product identifiers remain in English.
(() => {
  window.LEARNING_I18N = window.LEARNING_I18N || {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  };

  for (const lang of ['uk', 'pl']) {
    window.LEARNING_I18N[lang] = window.LEARNING_I18N[lang] || { vendors: {}, roadmap: null };
    window.LEARNING_I18N[lang].vendors = window.LEARNING_I18N[lang].vendors || {};
    window.LEARNING_I18N[lang].vendors.aruba = window.LEARNING_I18N[lang].vendors.aruba || {
      categories: {},
      subcategories: {},
      topics: {}
    };
    window.LEARNING_I18N[lang].vendors.aruba.topics = window.LEARNING_I18N[lang].vendors.aruba.topics || {};
  }

  const LABELS = {
    uk: {
      scopeTerm: 'Обсяг · 2026-12-15',
      riskTerm: 'Ризик змін і відновлення',
      isoSuffix: 'Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий tenant. Перевірте підтримку версії ПЗ і збережіть baseline перед зміною стану.',
      cliTitles: [
        'Лише для лабораторії · конфігурація або макет',
        'Перевірка · ізольована лабораторія'
      ],
      whiteboard: 'Вправа на дошці',
      evPrefix: 'Очікувані свідчення (імітація) · '
    },
    pl: {
      scopeTerm: 'Zakres · 2026-12-15',
      riskTerm: 'Ryzyko zmiany i przywrócenie',
      isoSuffix: 'Wyłącznie do izolowanej praktyki. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wersji oprogramowania i zapisz baseline przed zmianą stanu.',
      cliTitles: [
        'Tylko w laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      whiteboard: 'Ćwiczenie na tablicy',
      evPrefix: 'Oczekiwane dowody (symulacja) · '
    }
  };

  function reg(lang, id, t) {
    const L = LABELS[lang];
    const expected = L.evPrefix + t.expected;
    window.LEARNING_I18N[lang].vendors.aruba.topics[id] = {
      title: t.title,
      overview: t.overview,
      keyConcepts: [
        { term: L.scopeTerm, detail: `${t.scope} · ${L.isoSuffix}` },
        { term: L.riskTerm, detail: t.recovery }
      ],
      architectureDetails: t.arch.map((item) =>
        typeof item === 'string' ? item : { title: L.whiteboard, detail: item.detail }
      ),
      cliTitles: [...L.cliTitles],
      troubleshooting: [
        {
          symptom: t.symptom,
          causes: [t.cause],
          resolution: [...t.steps, expected, t.recovery]
        }
      ],
      interviewQA: t.qa.map(([q, a]) => ({ q, a })),
      labExercise: {
        title: t.title,
        objectives: [t.symptom, expected],
        steps: [...t.steps, t.recovery]
      }
    };
  }

  // 0. cx6200-ap-trunk
  reg('uk', 'cx6200-ap-trunk', {
    title: 'Розділення трафіку керування AP і клієнтів у режимі local bridging',
    overview: 'AP може мати зв’язок із системою керування, тоді як клієнти з локальним бриджингом (local bridging) втрачають доступ. Нетеговане керування AP і теговані клієнтські кадри мають незалежні вимоги до VLAN. Підтвердіть режим форвардингу SSID перед зміною access trunk.',
    scope: 'Aruba CX 6200 · AOS-CX 10.13',
    recovery: 'Відновіть зафіксований native VLAN і точний перелік дозволених VLAN. Перевірте зв’язок керування AP, отримання нової оренди DHCP клієнтом та проходження транзакції застосунку.',
    arch: [
      'Керування AP untagged → native VLAN 110 | персонал у режимі bridged tagged VLAN 120 → CX → сервіс DHCP'
    ],
    symptom: 'Після міграції статус AP зелений і автентифікація проходить успішно, але ноутбук працівника не отримує оренду DHCP.',
    cause: 'Підтвердіть призначену роль і VLAN. Перевірте наявність MAC-адреси клієнта на порту до AP, а потім вище за топологією. Якщо MAC видимий на всьому шляху, простежте відповіді DHCP та область дії DHCP relay. Для тунельованого сервісу перевіряйте точку термінації тунелю.',
    steps: [
      'Заздалегідь створіть VLAN 110 і 120 з ізольованими областями DHCP. Використайте ліцензований лабораторний AP або Linux-хост із нетегованим інтерфейсом та інтерфейсом VLAN 120. Перевірте обидві оренди DHCP, потім виключіть VLAN 120 зі списку дозволених на тестовому порту й повторіть тест із новими клієнтами.'
    ],
    expected: 'Порт 1/1/10 передає VLAN 120 тегованим. Активний клієнт у режимі bridged з’являється в таблиці MAC для VLAN 120, тоді як керування AP залишається у VLAN 110.',
    qa: [
      [
        'Чому під час міграції не варто дозволяти всі VLAN на порту?',
        'Це приховує реальні залежності та розширює зайві широкомовні домени на рівень доступу. Зафіксуйте планові зіставлення SSID і дозвольте лише необхідні VLAN.'
      ],
      [
        'Статус керування AP залишається зеленим після перенесення AP. Чому лише один SSID із локальним бриджингом втрачає DHCP?',
        'Керування AP і клієнтські кадри можуть використовувати різні VLAN. Простежте призначену роль до bridged VLAN, перевірте тег на аплінку AP та шлях до DHCP relay. Працюючий тунельований SSID не є коректною контрольною перевіркою для цього локального шляху.'
      ]
    ]
  });
  reg('pl', 'cx6200-ap-trunk', {
    title: 'Separacja ruchu zarządzania AP i klientów w trybie local bridging',
    overview: 'AP może utrzymywać łączność z systemem zarządzania, podczas gdy klienci w trybie local bridging tracą dostęp. Nietagowane zarządzanie AP oraz tagowane ramki klientów mają niezależne wymagania VLAN. Zweryfikuj tryb przekazywania SSID przed modyfikacją portu trunk.',
    scope: 'Aruba CX 6200 · AOS-CX 10.13',
    recovery: 'Przywróć zapisany native VLAN i dokładną listę dozwolonych VLAN. Potwierdź dostępność zarządzania AP, uzyskanie nowej dzierżawy DHCP przez klienta oraz wykonanie transakcji aplikacyjnej.',
    arch: [
      'Zarządzanie AP untagged → native VLAN 110 | personel w trybie bridged tagged VLAN 120 → CX → usługa DHCP'
    ],
    symptom: 'Po migracji status AP jest zielony i uwierzytelnianie kończy się sukcesem, ale laptop pracownika nie otrzymuje dzierżawy DHCP.',
    cause: 'Potwierdź przypisaną rolę oraz VLAN. Sprawdź obecność adresu MAC klienta na porcie od strony AP, a następnie wyżej w topologii. Jeśli adres jest widoczny na całej ścieżce, prześledź odpowiedzi DHCP i zakres DHCP relay. Dla ruchu tunelowanego sprawdź punkt terminacji tunelu.',
    steps: [
      'Utwórz wcześniej sieci VLAN 110 i 120 z odizolowanymi pulami DHCP. Użyj licencjonowanego AP w laboratorium lub hosta Linux z interfejsem nietagowanym oraz interfejsem VLAN 120. Przetestuj obie dzierżawy, usuń VLAN 120 z listy dozwolonych na porcie testowym i powtórz test z nowymi klientami.'
    ],
    expected: 'Port 1/1/10 przenosi VLAN 120 z tagowaniem. Nadający klient w trybie bridged pojawia się w tablicy MAC dla VLAN 120, podczas gdy zarządzanie pozostaje w VLAN 110.',
    qa: [
      [
        'Dlaczego podczas migracji należy unikać zezwalania na wszystkie VLAN na porcie?',
        'Zaciera to wymagane zależności i rozciąga zbędne domeny rozgłoszeniowe na warstwę dostępową. Zidentyfikuj docelowe mapowania SSID i dopuść wyłącznie wymagane VLAN.'
      ],
      [
        'Zarządzanie pozostaje zielone po przeniesieniu AP. Dlaczego jeden SSID z lokalnym mostkowaniem traci DHCP?',
        'Zarządzanie AP i ramki klientów mogą korzystać z różnych sieci VLAN. Prześledź przypisaną rolę do bridged VLAN, sprawdź tagowanie na łączu uplink AP oraz ścieżkę do DHCP relay. Działający SSID tunelowany nie jest właściwym testem kontrolnym dla tej ścieżki lokalnej.'
      ]
    ]
  });

  // 1. cx6200-lldp-audit
  reg('uk', 'cx6200-lldp-audit', {
    title: 'Звірка фізичного перенесення AP з інвентаризацією LLDP',
    overview: 'Описи портів часто залишаються незмінними після перекомутації патч-кордів. LLDP надає обмежені в часі спостереження за сусідами, які допомагають перевірити інвентарні припущення перед застосуванням профілю AP.',
    scope: 'Aruba CX 6200 · AOS-CX 10.13',
    recovery: 'Відновіть початкову кабельну комутацію та опис порту. Переконайтеся в наявності рівно одного активного сусідства. Відокремлюйте історичні спостереження від актуальної топології.',
    arch: [
      'TLV шасі та порту AP → локальний порт CX → інвентаризація з мітками часу → перевірена розбіжність'
    ],
    symptom: 'Два знімки фіксують той самий AP на різних портах після перекомутації. Застаріле оголошення може ще доживати до завершення таймера старіння.',
    cause: 'Зіставте події стану лінку з оголошеним часом життя (TTL). Повторно зберіть дані після закінчення терміну дії, звірте серійний номер AP з інвентаризацією керування та передайте стійкі конфлікти на фізичну перевірку.',
    steps: [
      'Підключіть резервний комутатор із підтримкою LLDP одним кабелем до порту 1/1/10. Зафіксуйте його ідентифікатор, перепідключіть до еквівалентно ізольованого порту 1/1/11 і зніміть показання одразу та після закінчення TTL. Задокументуйте, чи видалила подія link-down запис достроково.'
    ],
    expected: 'Локальний порт 1/1/10, віддалене шасі 02:00:00:00:00:10 та ідентифікатор віддаленого порту. Зафіксуйте підтип ідентифікатора та час спостереження разом зі значеннями.',
    qa: [
      [
        'Чи безпечно використовувати оголошене system name як первинний ключ?',
        'Імена можуть повторюватися або змінюватися. Використовуйте ідентифікатори шасі та порту з урахуванням області видимості, зберігайте їхні підтипи та звіряйте з керованими ідентифікаторами активів перед автоматизацією.'
      ],
      [
        'Старий і новий AP з’являються одночасно. Чи доводить це наявність кабельної петлі?',
        'Порівняйте ідентифікатори шасі й портів, мітки часу та залишковий час життя оголошення. Виведений з експлуатації сусід може зберігатися до вичерпання TTL. Зіставте це з подіями лінку й серійними номерами на контролері перед виправленням інвентаризації.'
      ]
    ]
  });
  reg('pl', 'cx6200-lldp-audit', {
    title: 'Uzgodnienie fizycznego przeniesienia AP z inwentaryzacją LLDP',
    overview: 'Opisy portów często przetrwają zmiany krosowania na panelu. LLDP dostarcza ograniczonych czasowo obserwacji sąsiadów, które mogą podważyć założenia inwentarzowe przed zastosowaniem profilu AP.',
    scope: 'Aruba CX 6200 · AOS-CX 10.13',
    recovery: 'Przywróć pierwotne okablowanie oraz opis portu. Zweryfikuj dokładnie jedno bieżące sąsiedztwo. Oddzielaj obserwacje historyczne od bieżącej topologii.',
    arch: [
      'TLV chassis i portu AP → lokalny port CX → inwentaryzacja ze znacznikiem czasu → zweryfikowana rozbieżność'
    ],
    symptom: 'Dwie migawki raportują ten sam AP na różnych portach po przepięciu okablowania. Stare rozgłoszenie może wciąż wygasać.',
    cause: 'Porównaj zdarzenia łącza z rozgłaszanym czasem życia (TTL). Zbierz dane ponownie po wygaśnięciu wpisu, skoreluj numer seryjny AP z bazą zarządzania i oznacz utrzymujące się konflikty do inspekcji fizycznej.',
    steps: [
      'Podłącz zapasowy przełącznik obsługujący LLDP jednym kablem do portu 1/1/10. Zapisz jego tożsamość, przenieś do równoważnie odizolowanego portu 1/1/11 i odczytaj stan natychmiast oraz po wygaśnięciu TTL. Udokumentuj, czy zdarzenie link-down usunęło wpis wcześniej.'
    ],
    expected: 'Lokalny port 1/1/10, zdalne chassis 02:00:00:00:00:10 oraz identyfikator zdalnego portu. Zapisz podtyp identyfikatora i czas obserwacji wraz z wartościami.',
    qa: [
      [
        'Czy rozgłaszana nazwa systemu (system name) jest bezpiecznym kluczem głównym?',
        'Nazwy mogą się powtarzać lub zmieniać. Używaj identyfikatorów chassis i portu z ich zakresem, zachowuj podtypy i uzgadniaj je z zarządzanymi identyfikatorami zasobów przed wdrożeniem automatyzacji.'
      ],
      [
        'Stary i nowy AP pojawiają się jednocześnie. Czy to dowodzi istnienia pętli kablowej?',
        'Porównaj identyfikatory chassis i portów, znaczniki czasu oraz pozostały czas życia rozgłoszenia. Wycofany sąsiad może utrzymywać się do momentu wygaśnięcia TTL. Skoreluj dane ze zdarzeniami łącza oraz numerami seryjnymi w kontrolerze przed korektą inwentarza.'
      ]
    ]
  });

  // 2. cx-vsx-downlink
  reg('uk', 'cx-vsx-downlink', {
    title: 'Введення в експлуатацію низхідного LAG до пари VSX',
    overview: 'Низхідний комутатор бачить одного логічного партнера на двох вузлах VSX, якщо їхній multi-chassis LAG налаштовано коректно. На боці низхідного комутатора це звичайний LAG. Логічну узгодженість необхідно перевірити до того, як покладатися на резервування.',
    scope: 'CX 8325 · AOS-CX 10.13 · низхідний комутатор',
    recovery: 'Відключіть додану гілку перед відновленням початкових налаштувань агрегації з обох боків. Перевірте відомий єдиний шлях перед підключенням будь-яких інших лінків.',
    arch: [
      'Низхідний lag 1 → 1/1/17 до primary + 1/1/18 до secondary → спільний VLAN 120',
      {
        detail: 'На складі є 24 комутатори доступу з подвійним підключенням (dual-attached) та два однопортові принтери етикеток, підключені безпосередньо до пари ядра. Опишіть реальну межу відмови. Який тест розрізняє відмову вузла (peer failure) та ізоляцію peer-link?'
      }
    ],
    symptom: 'Одна гілка термінується на звичайному локальному LAG одного з вузлів. Однакові описи портів приховують несумісну інформацію про партнера.',
    cause: 'Порівняйте стан actor і partner на кожному інтерфейсі. Перевірте, що конфігурації обох вузлів посилаються на цільовий multi-chassis LAG. Лише після коректного об’єднання в бандл порівняйте дозволені VLAN наскрізно.',
    steps: [
      'Використовуйте попередньо налаштовану ізольовану пару VSX і відповідний multi-chassis trunk на боці вузлів. Створіть VLAN 120 на низхідному комутаторі. Підключайте кабелі по одному та фіксуйте ідентифікатор партнера. Виконайте ping між кінцевими точками VLAN 120 для кожної гілки окремо.'
    ],
    expected: 'Обидва учасники мають однаковий partner system ID та сумісні partner keys. Кожен лінк перебуває у стані synchronized, collecting та distributing.',
    qa: [
      [
        'Чи доводить успішний LACP паритет VLAN?',
        'LACP підтверджує стан агрегації. Він не може довести, що конкретний тегований VLAN передається через обидва вузли. Перевіряйте кожен шлях окремо.'
      ],
      [
        'Чому помилка конфігурації VLAN може впливати лише на частину клієнтів на комутаторі з подвійним підключенням?',
        'Алгоритм хешування на низхідному комутаторі може спрямовувати потік на лінк до вузла, на якому відсутній потрібний VLAN. Зіставте збої з обраним учасником LAG і порівняйте обидва списки дозволених VLAN. Підтвердіть діагноз на тестовому транку, ізолюючи по одній гілці.'
      ],
      [
        'На складі є 24 комутатори доступу з подвійним підключенням та два однопортові принтери етикеток, підключені безпосередньо до пари ядра. Опишіть реальну межу відмови.',
        'Нанесіть на схему кожен LAG до обох вузлів, потім позначте два одноплечові винятки. Перевірте клієнтські VLAN на обох шасі, пропускну здатність ISL і безперервність шлюзу. Перенесіть принтери на підтримуваний відмовостійкий доступ, де це доцільно, або врахуйте їхній простій у бізнес-рішенні. Додатково — Який тест розрізняє відмову вузла та ізоляцію peer-link?'
      ]
    ]
  });
  reg('pl', 'cx-vsx-downlink', {
    title: 'Uruchomienie łącza LAG warstwy dostępowej do pary VSX',
    overview: 'Przełącznik dostępowy widzi jednego logicznego partnera na dwóch węzłach VSX, gdy ich multi-chassis LAG jest poprawnie skonfigurowany. Po stronie przełącznika niższego rzędu jest to zwykły LAG. Spójność logiczną należy zweryfikować przed poleganiem na redundancji.',
    scope: 'CX 8325 · AOS-CX 10.13 · przełącznik dostępowy',
    recovery: 'Odłącz dodaną gałąź przed przywróceniem pierwotnych ustawień agregacji po obu stronach. Zweryfikuj znaną pojedynczą ścieżkę przed ponownym podłączeniem pozostałych łączy.',
    arch: [
      'Dolny lag 1 → 1/1/17 do primary + 1/1/18 do secondary → wspólny VLAN 120',
      {
        detail: 'Magazyn ma 24 przełączniki dostępowe podłączone redundantnie (dual-attached) oraz dwie jednoportowe drukarki etykiet podłączone bezpośrednio do pary rdzeniowej. Opisz rzeczywistą granicę awarii. Który test odróżnia awarię węzła (peer failure) od izolacji łącza peer-link?'
      }
    ],
    symptom: 'Jedna gałąź kończy się na zwykłym lokalnym LAG jednego z węzłów. Identyczne opisy portów ukrywają niezgodne informacje o partnerze.',
    cause: 'Porównaj stan actor i partner na każdym interfejsie. Sprawdź, czy konfiguracje obu węzłów wskazują zamierzony multi-chassis LAG. Dopiero po poprawnym utworzeniu grupy porównaj dozwolone VLAN end-to-end.',
    steps: [
      'Użyj wstępnie skonfigurowanej, odizolowanej pary VSX i dopasowanego multi-chassis trunk po stronie rdzenia. Utwórz VLAN 120 na przełączniku dostępowym. Podłączaj po jednym kablu naraz i zapisuj tożsamość partnera. Wykonaj ping między punktami końcowymi VLAN 120 na każdej gałęzi z osobna.'
    ],
    expected: 'Obaj członkowie mają ten sam partner system ID i zgodne partner keys. Każdy jest w stanie synchronized, collecting oraz distributing.',
    qa: [
      [
        'Czy poprawny LACP dowodzi spójności sieci VLAN?',
        'LACP potwierdza jedynie stan agregacji. Nie może udowodnić, że konkretny tagowany VLAN jest przekazywany przez oba węzły. Przetestuj każdą ścieżkę oddzielnie.'
      ],
      [
        'Dlaczego błąd VLAN może dotyczyć tylko części klientów na przełączniku dual-homed?',
        'Funkcja haszująca przełącznika dostępowego może utrzymywać ruch na łączu węzła, który nie ma skonfigurowanego tego VLAN. Skoreluj awarie z wybranym członkiem LAG i porównaj obie listy dozwolonych VLAN. Potwierdź diagnozę na łączu testowym, izolując po jednej gałęzi.'
      ],
      [
        'Magazyn ma 24 przełączniki dostępowe podłączone redundantnie oraz dwie jednoportowe drukarki etykiet podłączone bezpośrednio do pary rdzeniowej. Opisz rzeczywistą granicę awarii.',
        'Rozrysuj każdy LAG do obu węzłów, a następnie zaznacz dwa wyjątki single-homed. Zweryfikuj klienckie VLAN na obu urządzeniach, przepustowość ISL i ciągłość bramy. Przenieś drukarki na obsługiwany dostęp redundantny, gdzie to praktyczne, lub uwzględnij ich przestój w decyzji biznesowej. Dopytanie — Który test odróżnia awarię węzła od izolacji peer-link?'
      ]
    ]
  });

  // 3. cx-vsx-peer-health
  reg('uk', 'cx-vsx-peer-health', {
    title: 'Розрізнення втрати VSX keepalive і відмови ISL',
    overview: 'Міжкомутаторний лінк (ISL) передає трафік вузлів і дані синхронізації. Keepalive надає незалежний сигнал життєздатності, щоб розрізняти відмову сусіднього вузла і втрату з’єднання між ними. Спільний транспорт послаблює таке розрізнення.',
    scope: 'Пара CX 8325 · AOS-CX 10.13',
    recovery: 'Відновіть виділений лінк, перевірте стан established keepalive і synchronized ISL з обох консолей, а потім порівняйте низхідний LACP і трафік із baseline.',
    arch: [
      'Primary ⇄ ISL lag 256 ⇄ secondary | незалежний маршрутизований keepalive через LAB-KA VRF'
    ],
    symptom: 'Зміна маршрутизації під час технічних робіт порушує keepalive, тоді як низхідний трафік усе ще проходить. Наступний збій ISL усунув би другий незалежний сигнал.',
    cause: 'Перевірте обидва вузли, підтвердіть справність ISL і простежте маршрут у VRF keepalive та зворотний шлях. Перевірте адреси джерела та проміжну фільтрацію. Відкладіть роботи, що впливають на ISL, до відновлення keepalive.',
    steps: [
      'Використовуйте виділене обладнання з консольним доступом, налаштованими ролями, ISL LAG і маршрутизованими інтерфейсами LAB-KA .1 та .2/30. Фрагмент конфігурації показує лише primary; інвертуйте адреси на secondary. Відключіть лише виділений кабель keepalive і порівняйте статус за безперервних перевірок. Ніколи не поєднуйте кілька несправностей.'
    ],
    expected: 'ISL State: In-Sync. Keepalive State: Keepalive-Established. Ролі вузлів взаємодоповнювальні. Підтвердіть стан на обох вузлах і зафіксуйте нормальну кількість низхідних учасників LAG.',
    qa: [
      [
        'Чи варто маршрутизувати keepalive лише через ISL?',
        'Ні. Втрата ISL одночасно знищить і шлях перевірки життєздатності вузла. Простежте фізичні залежності перед тим, як вважати шляхи незалежними.'
      ],
      [
        'Які докази дають змогу безпечно виводити вузол VSX на обслуговування?',
        'Перевірте справність ISL і незалежного keepalive, узгодженість конфігурації, транзитну доступність на вузлі, що залишається в роботі, та запас пропускної здатності. Окремо проінвентаризуйте пристрої з одиночним підключенням. Справний multichassis-бандл нічого не гарантує для ізольованого пристрою керування.'
      ]
    ]
  });
  reg('pl', 'cx-vsx-peer-health', {
    title: 'Odróżnianie utraty VSX keepalive od awarii ISL',
    overview: 'Łącze międzyprzełącznikowe (ISL) przenosi ruch między węzłami oraz synchronizację. Keepalive zapewnia niezależny sygnał aktywności pomagający odróżnić awarię węzła od utraty połączenia między nimi. Współdzielony transport osłabia to rozróżnienie.',
    scope: 'Para CX 8325 · AOS-CX 10.13',
    recovery: 'Przywróć dedykowane łącze, zweryfikuj stan established keepalive oraz synchronized ISL z obu konsol, a następnie porównaj dolny LACP i ruch z baseline.',
    arch: [
      'Primary ⇄ ISL lag 256 ⇄ secondary | niezależny trasowany keepalive przez LAB-KA VRF'
    ],
    symptom: 'Zmiana trasowania podczas prac serwisowych przerywa keepalive, podczas gdy ruch w dół wciąż przechodzi. Kolejna awaria ISL usunęłaby drugi niezależny sygnał.',
    cause: 'Sprawdź oba węzły, potwierdź sprawność ISL oraz prześledź trasę w VRF keepalive i ścieżkę powrotną. Zweryfikuj adresację źródłową oraz filtrowanie po drodze. Odłóż prace wpływające na ISL do momentu przywrócenia keepalive.',
    steps: [
      'Użyj dedykowanego sprzętu z dostępem konsolowym, istniejącymi rolami, ISL LAG i trasowanymi interfejsami LAB-KA .1 oraz .2/30. Fragment pokazuje tylko primary; odwróć adresy na secondary. Odłącz wyłącznie dedykowany kabel keepalive i porównuj stan przy ciągłych testach. Nigdy nie łącz wielu awarii naraz.'
    ],
    expected: 'ISL State: In-Sync. Keepalive State: Keepalive-Established. Role węzłów są komplementarne. Potwierdź oba widoki i zapisz normalną liczbę dolnych członków LAG.',
    qa: [
      [
        'Czy trasowałbyś keepalive wyłącznie przez ISL?',
        'Nie. Utrata ISL usunęłaby również ścieżkę weryfikacji żywotności węzła. Prześledź zależności fizyczne przed uznaniem ścieżek za niezależne.'
      ],
      [
        'Jakie dowody pozwalają bezpiecznie serwisować węzeł VSX?',
        'Zweryfikuj sprawność ISL i niezależnego keepalive, spójność konfiguracji, osiągalność tranzytową na ocalałym węźle oraz zapas przepustowości. Oddzielnie zinwentaryzuj urządzenia single-attached. Zdrowa grupa multichassis nic nie mówi o osieroconym urządzeniu zarządzającym.'
      ]
    ]
  });

  // 4. cppm-service-trace
  reg('uk', 'cppm-service-trace', {
    title: 'Пояснення успішного входу з неправильною мережевою роллю',
    overview: 'Повідомлення Access-Accept підтверджує рішення, ухвалене для конкретного запиту. Щоб пояснити фактично наданий доступ, простежте обраний сервіс, обчислену ідентичність, результат enforcement і створену сесію на пристрої доступу. Міграція може змінити атрибути запиту навіть за незмінних облікових даних.',
    scope: 'ClearPass Policy Manager 6.11 · RADIUS',
    recovery: 'Відновіть попередній формат ідентифікатора та правила вибору сервісів. Повторно автентифікуйте лише тестові ідентичності й переконайтеся, що обмежений fallback залишається доступним.',
    arch: [
      'Supplicant → новий автентифікатор → сервіс ClearPass → авторизація → відповідь RADIUS → встановлена роль'
    ],
    symptom: 'Після переходу на новий контролер працівники проходять автентифікацію успішно, але отримують обмежений доступ.',
    cause: 'Зіставте конкретного клієнта та точний час транзакції. Знайдіть перше розходження перед перевіркою членства в групах. Перевірте фактично встановлену роль на контролері, оскільки повернуті атрибути також можуть не підтримуватися.',
    steps: [
      'Анотуйте обидва записи офлайн. У ліцензованій пісочниці порівняйте еквівалентні запити від двох зареєстрованих тестових автентифікаторів, використовуючи одноразову ідентичність.',
      'Запропонуйте узгоджений формат ідентифікатора на лабораторному автентифікаторі. Повторно протестуйте SSID персоналу та гостьовий SSID на тому самому NAS. Гостьовий запит ніколи не повинен потрапляти до сервісу працівників.'
    ],
    expected: 'Лише перший запит задовольняє перевірку суфікса. Другий не містить SSID і обирає Fallback. Ці свідчення не дають підстав для скидання облікових даних.',
    qa: [
      [
        'Чому слід уникати зіставлення лише за новою адресою NAS?',
        'Один контролер може обслуговувати кілька SSID. Зіставлення лише за його адресою здатне об’єднати окремі межі сервісів. Зберігайте надійний дискримінатор і перевіряйте негативний сценарій.'
      ],
      [
        'Як продемонструвати регресію порядку сервісів ClearPass без зміни політики?',
        'Порівняйте дві знеособлені події Access Tracker для того самого хоста до та після зміни. Порівняйте атрибути NAS, метод автентифікації, обраний сервіс і результат enforcement. Ширший сервіс вище у списку може перехопити запит до оцінки цільових умов.'
      ]
    ]
  });
  reg('pl', 'cppm-service-trace', {
    title: 'Wyjaśnienie udanego logowania z niewłaściwą rolą sieciową',
    overview: 'Pakiet Access-Accept potwierdza decyzję podjętą dla jednego żądania. Aby wyjaśnić rzeczywisty dostęp, prześledź wybrany serwis, ocenioną tożsamość, wynik enforcement oraz utworzoną sesję na urządzeniu dostępowym. Migracja może zmienić atrybuty żądania mimo identycznych poświadczeń.',
    scope: 'ClearPass Policy Manager 6.11 · RADIUS',
    recovery: 'Przywróć poprzedni format identyfikatora i reguły dopasowywania serwisów. Uwierzytelnij ponownie wyłącznie testowe tożsamości i potwierdź, że ograniczony fallback pozostaje dostępny.',
    arch: [
      'Supplicant → nowy uwierzytelniacz → serwis ClearPass → autoryzacja → odpowiedź RADIUS → zainstalowana rola'
    ],
    symptom: 'Po przejściu na nowy kontroler pracownicy uwierzytelniają się poprawnie, ale otrzymują ograniczony dostęp.',
    cause: 'Skoreluj konkretnego klienta i czas transakcji. Znajdź pierwszą rozbieżność przed sprawdzeniem przynależności do grup. Zweryfikuj faktycznie zainstalowaną rolę na kontrolerze, ponieważ zwrócone atrybuty mogą również nie być obsługiwane.',
    steps: [
      'Opisz oba rekordy offline. W licencjonowanej piaskownicy porównaj równoważne żądania z dwóch zarejestrowanych testowych uwierzytelniaczy, używając jednorazowej tożsamości.',
      'Zaproponuj spójny format identyfikatora na laboratoryjnym uwierzytelniaczu. Ponownie przetestuj SSID personelu oraz gościnny SSID na tym samym NAS. Ruch gościnny nigdy nie może trafić do serwisu pracowniczego.'
    ],
    expected: 'Tylko pierwsze żądanie spełnia test sufiksu. Drugie nie zawiera SSID i wybiera Fallback. Ten dowód nie uzasadnia resetowania poświadczeń.',
    qa: [
      [
        'Dlaczego należy unikać dopasowywania wyłącznie po nowym adresie NAS?',
        'Jeden kontroler może obsługiwać wiele SSID. Dopasowywanie po samym adresie może zatrzeć rozdzielne granice serwisów. Zachowaj wiarygodny wyróżnik i przetestuj przypadek negatywny.'
      ],
      [
        'Jak wykazać regresję kolejności serwisów ClearPass bez modyfikacji polityki?',
        'Porównaj dwa zanonimizowane zdarzenia Access Tracker dla tego samego punktu końcowego przed zmianą i po niej. Zestaw atrybuty NAS, metodę uwierzytelniania, wybrany serwis i wynik enforcement. Szerszy serwis umieszczony wyżej może przechwycić żądanie przed oceną docelowych warunków.'
      ]
    ]
  });

  // 5. cppm-role-contract
  reg('uk', 'cppm-role-contract', {
    title: 'Розділення role mapping і enforcement у ClearPass',
    overview: 'Роль — це проміжна класифікація ідентичності. Політика enforcement використовує цю класифікацію разом з іншими умовами для вибору відповіді. Повернення однакового результату для двох ролей може приховувати зламане розрізнення до моменту додавання чутливого сервісу.',
    scope: 'ClearPass Policy Manager 6.10 · огляд застарілої політики',
    recovery: 'Відновіть початкові посилання на політики в лабораторному сервісі. Перевірте залежності перед видаленням копії, яку можуть використовувати інші сервіси.',
    arch: [
      'Дані каталогу → внутрішня роль → enforcement конкретного сервісу → профіль доступу',
      {
        detail: 'Завод має зберігати базовий друк під час відмови NAC, але ноутбуки ніколи не повинні успадковувати виробничий доступ. Спроєктуйте виняток. Чому важливо розрізняти Access-Reject і недоступність сервера?'
      }
    ],
    symptom: 'Ben отримує доступ працівника, оскільки перша відповідна умова Engineering спрацьовує раніше за обмеження для підрядників.',
    cause: 'Спершу перевірте набір призначених ролей. Якщо роль External не з’являється взагалі, дослідіть отримання атрибутів або оцінку role mapping. Якщо присутні обидві ролі, перевірте умови enforcement і порядок їх обчислення.',
    steps: [
      'Використайте надану офлайн-матрицю ідентичностей. Змоделюйте mapping за першим збігом із правилом Engineering на першому місці та покажіть, де втрачається ознака зовнішнього користувача.',
      'Перемістіть обмежувальне правило на перше місце в моделі. Додайте ідентичність лише підрядника та випадок відсутності результату з каталогу. Перевірте, що обидва випадки не отримують внутрішній доступ. У ліцензованому тестовому tenant використовуйте клоновані політики, прив’язані лише до лабораторного сервісу.'
    ],
    expected: 'Alice отримує інженерний профіль. Ben отримує обмежений зовнішній доступ. Cy отримує мінімальний fallback. Перевірте цю вимогу на спостережуваних рішеннях, а не покладайтеся на припущення щодо порядку.',
    qa: [
      [
        'Чи може зміна role mapping вплинути більше ніж на одну мережу?',
        'Спільна політика класифікації може живити кілька рішень enforcement. Перелічіть усі сервіси, що посилаються на неї, і протестуйте типові дротові та бездротові результати перед розгортанням.'
      ],
      [
        'RADIUS повертає узгоджену роль, але хост не може дістатися свого репозиторію. Що перевіряти далі?',
        'Зчитайте застосовану сесію на точці enforcement. Перевірте локальну наявність ролі, статус завантаженої політики та фактичний VLAN або тунель. Перевірте розв’язання імен і дозволений потік до репозиторію. Рядок ролі в Access-Accept — це передача естафети, а не доказ встановлення.'
      ],
      [
        'Завод має зберігати базовий друк під час відмови NAC, але ноутбуки ніколи не повинні успадковувати виробничий доступ. Спроєктуйте виняток.',
        'Відокремте автентифіковані дозволи від обмеженої ролі періоду відмови. Обмежте fallback задокументованими призначеннями та сервісами на затверджених портах. Протестуйте валідний пристрій, невідомий ноутбук, таймаут сервера та явну відмову. Перевірте повторну авторизацію після відновлення й узгоджуйте кожен виняток із власником. Додатково — Чому важливо розрізняти Access-Reject і недоступність сервера?'
      ]
    ]
  });
  reg('pl', 'cppm-role-contract', {
    title: 'Rozdzielenie role mapping od enforcement w ClearPass',
    overview: 'Rola jest pośrednią klasyfikacją tożsamości. Polityka enforcement wykorzystuje tę klasyfikację wraz z innymi warunkami do wyboru odpowiedzi. Zwracanie tego samego wyniku dla dwóch ról może ukrywać zepsute rozróżnienie aż do momentu dodania wrażliwej usługi.',
    scope: 'ClearPass Policy Manager 6.10 · przegląd starszej polityki',
    recovery: 'Przywróć pierwotne odwołania do polityk w serwisie laboratoryjnym. Sprawdź zależności przed usunięciem klona współdzielonego przez inne serwisy.',
    arch: [
      'Dane z katalogu → rola wewnętrzna → enforcement konkretnego serwisu → profil dostępu',
      {
        detail: 'Zakład musi zachować podstawowe drukowanie podczas awarii NAC, lecz laptopy nigdy nie mogą odziedziczyć dostępu produkcyjnego. Zaprojektuj wyjątek. Dlaczego należy odróżniać Access-Reject od niedostępności serwera?'
      }
    ],
    symptom: 'Ben otrzymuje dostęp pracowniczy, ponieważ pierwszy pasujący warunek Engineering wygrywa przed ograniczeniem dla wykonawców zewnętrznych.',
    cause: 'Najpierw sprawdź przypisany zestaw ról. Jeśli rola External w ogóle się nie pojawia, zbadaj pobieranie atrybutów lub ocenę role mapping. Jeśli istnieją obie role, zweryfikuj warunki enforcement oraz kolejność ich ewaluacji.',
    steps: [
      'Użyj dostarczonej macierzy tożsamości offline. Zamodeluj mapowanie first-match z regułą Engineering na pierwszej pozycji i wskaż, gdzie gubiona jest informacja o statusie zewnętrznym.',
      'Przenieś regułę restrykcyjną na początek w modelu. Dodaj tożsamość wyłącznie wykonawcy oraz przypadek braku odpowiedzi z katalogu. Potwierdź, że oba przypadki unikają dostępu wewnętrznego. W licencjonowanym tenancie testowym używaj sklonowanych polityk przypisanych wyłącznie do serwisu laboratoryjnego.'
    ],
    expected: 'Alice otrzymuje profil inżynierski. Ben otrzymuje ograniczony dostęp zewnętrzny. Cy otrzymuje minimalny fallback. Zweryfikuj ten wymóg na obserwowanych decyzjach zamiast zakładać kolejność.',
    qa: [
      [
        'Czy zmiana role mapping może wpłynąć na więcej niż jedną sieć?',
        'Współdzielona polityka klasyfikacji może zasilać wiele decyzji enforcement. Wylicz powiązane serwisy i przetestuj reprezentatywne wyniki przewodowe oraz bezprzewodowe przed wdrożeniem.'
      ],
      [
        'RADIUS zwraca uzgodnioną rolę, ale punkt końcowy nie osiąga swojego repozytorium. Co dalej?',
        'Odczytaj aktywną sesję w punkcie enforcement. Sprawdź istnienie roli lokalnej, status pobranej polityki oraz efektywny VLAN lub tunel. Przetestuj rozwiązywanie nazw i dozwolony przepływ do repozytorium. Nazwa roli w Access-Accept to przekazanie decyzji, a nie dowód jej wdrożenia.'
      ],
      [
        'Zakład musi zachować podstawowe drukowanie podczas awarii NAC, lecz laptopy nigdy nie mogą odziedziczyć dostępu produkcyjnego. Zaprojektuj wyjątek.',
        'Oddziel uwierzytelnione uprawnienia od ograniczonej roli awaryjnej. Ogranicz fallback do udokumentowanych celów i usług na zatwierdzonych portach. Przetestuj poprawne urządzenie, nieznany laptop, timeout serwera oraz jawne odrzucenie. Zweryfikuj ponowną autoryzację po przywróceniu usługi i przeglądaj każdy wyjątek z właścicielem. Dopytanie — Dlaczego należy odróżniać Access-Reject od niedostępności serwera?'
      ]
    ]
  });

  // 6. cppm-coa-session
  reg('uk', 'cppm-coa-session', {
    title: 'Відстеження зміни posture до коректної живої сесії',
    overview: 'Оновлення posture кінцевої точки змінює вхідні дані для майбутніх рішень. Зміна активної сесії вимагає підтримуваної дії динамічної авторизації або наступної автентифікації. Ідентифікатори сесії можуть змінюватися під час роумінгу клієнта.',
    scope: 'ClearPass Policy Manager 6.11 · динамічна авторизація',
    recovery: 'Поверніть синтетичний статус posture до початкового значення, повторно автентифікуйте тестового клієнта та перевірте обмежену доступність. Уникайте масових дій над сесіями.',
    arch: [
      'Результат posture → Policy Manager → поточний NAS → жива сесія → оновлення ролі або ре-автентифікація → перевірка сервісу'
    ],
    symptom: 'Кінцева точка проходить виправлення (remediation), але залишається обмеженою після дії, надісланої до старого запиту.',
    cause: 'Перевірте поточне володіння сесією, підтримку пристроєм і ввімкнену динамічну авторизацію. Розрізняйте таймаут і явну негативну відповідь. Якщо дія підтверджена, перевірте результат авторизації та оренду DHCP після будь-якої зміни VLAN.',
    steps: [
      'Використовуйте таймлайн для вибору коректної сесії. У ліцензованому ізольованому tenant переконайтеся, що NAS підтримує обрану дію і що клієнт належить виключно до цієї вправи.',
      'Ініціюйте лише затверджену лабораторну ре-автентифікацію. Порівняйте мітки часу, роль, IP-адресу та доступність застосунку до та після дії. Тримайте другого клієнта підключеним для підтвердження ізоляції.'
    ],
    expected: 'Обрана історична сесія відрізняється від активної. Перевірте поточний NAS незалежно, потім переконайтеся в новому авторизованому результаті, правильній ролі та роботі тестового сервісу.',
    qa: [
      [
        'Чи достатньо позитивного підтвердження (acknowledgment) для закриття інциденту?',
        'Воно фіксує лише результат на рівні протоколу. Застосунок усе ще залежить від нової політики, адресації та стану форвардингу, які потребують незалежної перевірки.'
      ],
      [
        'Ноутбук у роумінгу змінює AP до завершення перевірки posture. Що може піти не так із CoA?',
        'Початкова сесія може вже не існувати на вибраному NAS. Порівняйте accounting session ID, MAC, поточного власника сесії та мітки часу перед повторною спробою. Надавайте перевагу кореляції свіжої сесії замість розсилки disconnect на кілька пристроїв.'
      ]
    ]
  });
  reg('pl', 'cppm-coa-session', {
    title: 'Powiązanie zmiany posture z właściwą aktywną sesją',
    overview: 'Aktualizacja stanu posture punktu końcowego zmienia dane wejściowe dla przyszłych decyzji. Zmiana aktywnej sesji wymaga obsługiwanej akcji dynamicznej autoryzacji lub kolejnego uwierzytelnienia. Identyfikatory sesji mogą ulec zmianie podczas roamingu klienta.',
    scope: 'ClearPass Policy Manager 6.11 · dynamiczna autoryzacja',
    recovery: 'Przywróć syntetyczny stan posture do pierwotnej wartości, uwierzytelnij ponownie testowego klienta i potwierdź ograniczoną osiągalność. Unikaj masowych operacji na sesjach.',
    arch: [
      'Wynik posture → Policy Manager → bieżący NAS → aktywna sesja → aktualizacja roli lub re-uwierzytelnienie → test usługi'
    ],
    symptom: 'Punkt końcowy przechodzi naprawę (remediation), ale pozostaje ograniczony po akcji wysłanej wobec starego żądania.',
    cause: 'Sprawdź bieżące przypisanie sesji, obsługę po stronie urządzenia oraz włączoną dynamiczną autoryzację. Odróżnij timeout od jawnej odpowiedzi odmownej. Po uzyskaniu potwierdzenia zweryfikuj wynik autoryzacji i dzierżawę DHCP po ewentualnej zmianie VLAN.',
    steps: [
      'Skorzystaj z osi czasu, aby wybrać właściwą sesję. W licencjonowanym odizolowanym tenancie upewnij się, że NAS obsługuje wybraną akcję oraz że klient należy wyłącznie do ćwiczenia.',
      'Wywołaj tylko zatwierdzone laboratoryjne ponowne uwierzytelnienie. Porównaj znaczniki czasu, rolę, adresację i osiągalność aplikacji przed operacją oraz po niej. Utrzymuj drugiego klienta połączonego w celu potwierdzenia izolacji.'
    ],
    expected: 'Wskazana sesja historyczna różni się od aktywnej. Zweryfikuj bieżący NAS niezależnie, a następnie wymagaj świeżego wyniku autoryzacji, właściwej roli oraz działającej usługi testowej.',
    qa: [
      [
        'Czy pozytywne potwierdzenie (acknowledgment) wystarcza do zamknięcia zgłoszenia?',
        'Potwierdza ono jedynie wynik protokołu. Aplikacja nadal zależy od nowej polityki, adresacji i stanu przekazywania, co wymaga niezależnej weryfikacji.'
      ],
      [
        'Laptop w roamingu zmienia AP przed zakończeniem oceny posture. Co może pójść nie tak z CoA?',
        'Pierwotna sesja może już nie znajdować się na wybranym NAS. Porównaj accounting session ID, adres MAC, bieżącego właściciela sesji i znaczniki czasu przed ponowieniem. Preferuj korelację ze świeżą sesją zamiast rozsyłania disconnect do wielu urządzeń.'
      ]
    ]
  });

  // 7. cx-auth-precedence
  reg('uk', 'cx-auth-precedence', {
    title: 'Виявлення тихого відкату з 802.1X до MAC authentication',
    overview: 'Автентифікована сесія могла завершитися успіхом через слабший метод, ніж планувалося. Спільна перевірка історії методів, стану авторизації та VLAN запобігає помилковому висновку про завершення впровадження контролю доступу лише на підставі наявності зв’язку.',
    scope: 'AOS-CX 10.13 · CX 6200',
    recovery: 'Відновіть початковий профіль порту та тестові реєстрації. Видаліть тимчасові дозволи за MAC і переконайтеся, що fallback залишається обмеженим.',
    arch: [
      'Ноутбук → 1/1/7 → таймаут dot1x → успіх mac-auth → обмежена роль → VLAN ремедіації'
    ],
    symptom: 'Клієнт виглядає автентифікованим, але не має доступу до штатного сервісу. Служба підтримки пропонує додати цей сервіс до fallback-ролі.',
    cause: 'Зіставте мітки часу методів із ClearPass. Сам таймаут не дає змоги відрізнити втрату пакетів у транспорті від затримки сервера. Порівняйте з робочим supplicant на тій самій розетці та перевірте відповідну транзакцію на сервері перед зміною політики.',
    steps: [
      'Проаналізуйте макет або використайте ліцензований ізольований комутатор, уже налаштований для обох методів. Порівняйте завідомо справного клієнта з сертифікатом і затвердженого тестового клієнта лише з MAC.',
      'Зафіксуйте обраний метод, застосовану роль і нову оренду DHCP для кожної кінцевої точки. Переконайтеся, що fallback не може дістатися тестового сервісу персоналу. Повторно підключіть клієнта з сертифікатом і підтвердіть позитивний контроль.'
    ],
    expected: 'Auth History показує таймаут dot1x, за яким слідує успішний mac-auth. Авторизація показує застосовану роль Limited і VLAN 190. Відновлення вимагає успіху dot1x та призначення цільової ролі Staff.',
    qa: [
      [
        'Чому варто порівнювати подання за конкретним MAC із поданням на рівні порту?',
        'IP-телефон і підключений за ним комп’ютер можуть ділити один фізичний порт. Зіставлення конкретного хоста запобігає помилковому сприйняттю успішної сесії телефона як доказу роботи ноутбука.'
      ],
      [
        'Чому успішний тест підключення принтера є слабким доказом безпеки доступу ноутбуків?',
        'Принтер може використовувати шлях на базі MAC із навмисно обмеженими правами. Перевірте керований supplicant із дійсним сертифікатом і повторіть тест із невалідним тестовим сертифікатом. Переконайтеся, що fallback-роль не надає еквівалентного доступу.'
      ]
    ]
  });
  reg('pl', 'cx-auth-precedence', {
    title: 'Wykrywanie cichego przełączenia awaryjnego z 802.1X na MAC authentication',
    overview: 'Uwierzytelniona sesja mogła zakończyć się sukcesem za pomocą słabszej metody, niż zakładano. Łączne sprawdzenie historii metod, stanu autoryzacji i VLAN zapobiega przedwczesnemu uznaniu wdrożenia kontroli dostępu za zakończone wyłącznie na podstawie łączności.',
    scope: 'AOS-CX 10.13 · CX 6200',
    recovery: 'Przywróć pierwotny profil portu oraz rejestracje testowe. Usuń tymczasowe uprawnienia MAC i potwierdź, że fallback pozostaje ograniczony.',
    arch: [
      'Laptop → 1/1/7 → timeout dot1x → sukces mac-auth → rola ograniczona → VLAN naprawczy'
    ],
    symptom: 'Klient widnieje jako uwierzytelniony, ale nie osiąga swojej zwykłej usługi. Help desk proponuje dodanie usługi do roli fallback.',
    cause: 'Porównaj znaczniki czasu metod z ClearPass. Sam timeout nie odróżnia utraty pakietów w transporcie od opóźnienia serwera. Porównaj z działającym supplicantem na tym samym gnieździe i sprawdź pasującą transakcję na serwerze przed zmianą polityki.',
    steps: [
      'Opisz makietę lub użyj licencjonowanego odizolowanego przełącznika skonfigurowanego już dla obu metod. Porównaj znanego poprawnego klienta z certyfikatem z zatwierdzonym punktem testowym opartym wyłącznie na MAC.',
      'Zapisz wybraną metodę, zastosowaną rolę oraz świeżą dzierżawę DHCP dla każdego punktu końcowego. Sprawdź, czy fallback nie osiąga usługi testowej przeznaczonej tylko dla personelu. Podłącz ponownie klienta z certyfikatem i zweryfikuj pozytywną kontrolę.'
    ],
    expected: 'Auth History wykazuje timeout dot1x, po którym następuje sukces mac-auth. Autoryzacja wskazuje zastosowaną rolę Limited i VLAN 190. Odzyskanie sprawności wymaga sukcesu dot1x oraz zamierzonego przypisania Staff.',
    qa: [
      [
        'Dlaczego należy porównywać widok konkretnego adresu MAC z widokiem portu?',
        'Telefon i podłączony komputer mogą współdzielić jeden port fizyczny. Dopasowanie właściwego punktu końcowego chroni przed traktowaniem udanej sesji telefonu jako dowodu dla laptopa.'
      ],
      [
        'Dlaczego udany test wdrożenia drukarki jest słabym dowodem bezpieczeństwa dostępu laptopów?',
        'Drukarka może korzystać ze ścieżki opartej na MAC o celowo ograniczonych uprawnieniach. Przetestuj zarządzany supplicant z ważnym certyfikatem i powtórz próbę z odrzucanym certyfikatem testowym. Potwierdź, że rola fallback nie przyznaje równoważnego dostępu.'
      ]
    ]
  });

  // 8. central-roam-timeline
  reg('uk', 'central-roam-timeline', {
    title: 'Відокремлення часу радіоперемикання від переривання роботи застосунку',
    overview: 'Складська транзакція може завершитися помилкою після швидкої реасоціації. Поєднання бездротових подій із перевірками з боку хоста розрізняє інтервал радіопереходу та подальші затримки в політиці, адресації чи висхідному форвардингу. Одні лише мітки часу системи керування можуть не мати достатньої точності для субсекундних вимірювань.',
    scope: 'HPE Aruba Networking Classic Central · онлайн-довідка, можливості tenant різняться',
    recovery: 'Зупиніть live troubleshooting і перевірки з кінцевої точки. Відновіть налаштування тестового SSID, якщо їх змінювали, і видаліть тимчасові дані з ідентифікаторами клієнтів згідно з правилами зберігання в лабораторії.',
    arch: [
      'Сканер AP-A → AP-B → авторизація → перевірка шлюзу → кінцева точка транзакції',
      {
        detail: 'Застосунок сканера допускає до 300 ms без відповіді. Вимоги безпеки вимагають автентифікації за сертифікатом. Визначте приймальний тест міграції через межу між рядами складу. Чи задовольнила б вимогу медіана 80 ms?'
      }
    ],
    symptom: 'Команда звинувачує повільний роумінг і хоче збільшити потужність передавача по всьому об’єкту.',
    cause: 'Перевірте синхронізацію годинників і порівняйте того самого клієнта в обох напрямках. Перевірте призначений VLAN, розв’язання адреси шлюзу (ARP/ND) та вивчення MAC на AP-B. Перша успішна перевірка дає лише верхню межу часу відновлення, а не точний час переходу.',
    steps: [
      'Обчисліть інтервали офлайн. Для опційної живої вправи використайте два лабораторні AP, ліцензований Classic Central, один SSID із тією самою тестовою підмережею та клієнта Linux. Переконайтеся, що live troubleshooting підтримується для цього клієнта.',
      'Пройдіть тим самим маршрутом тричі, записуючи зонди (probes) і тестові транзакції. Порівняйте зі стаціонарним контрольним клієнтом. Окремо фіксуйте ідентифікатори AP та відсутню телеметрію.'
    ],
    expected: 'Зафіксована пауза транзакції 1450 ms, реасоціація 70 ms та 1220 ms між авторизацією й першою успішною перевіркою шлюзу. Періодичність зондів обмежує точність. Непояснений інтервал потребує дослідження форвардингу.',
    qa: [
      [
        'Чи варто вмикати fast transition лише на підставі цього трасування?',
        'Виміряний радіообмін становить лише малу частку переривання. Спочатку знайдіть причину затримки після авторизації, а потім окремо протестуйте fast transition на типових клієнтах.'
      ],
      [
        'Як би ви кількісно оцінили вплив складського роумінгу на голосовий виклик?',
        'Узгодьте годинники, порядкові номери та час прибуття пакетів на приймачі. Порівняйте найдовшу паузу медіапотоку з інтервалами реасоціації та встановлення ключів. Коротка реасоціація плюс тривала пауза в низхідному напрямку вказує на потребу аналізу поза межами RF.'
      ],
      [
        'Застосунок сканера допускає до 300 ms без відповіді. Вимоги безпеки вимагають автентифікації за сертифікатом. Визначте приймальний тест міграції через межу між рядами складу.',
        'Оснастіть клієнт і сервер синхронізованими мітками часу. Виміряйте найдовший пропущений інтервал застосунку під час багаторазових проходів в обох напрямках. Розподіліть час на сканування, автентифікацію та форвардинг. Включіть у вибірку старіші моделі клієнтів перед вибором параметрів fast-transition. Додатково — Чи задовольнила б вимогу медіана 80 ms?'
      ]
    ]
  });
  reg('pl', 'central-roam-timeline', {
    title: 'Oddzielenie czasu przełączenia radiowego od przerwy w działaniu aplikacji',
    overview: 'Transakcja magazynowa może zakończyć się błędem po szybkiej reasocjacji. Powiązanie zdarzeń bezprzewodowych z sondami punktu końcowego odróżnia interwał radiowy od późniejszych opóźnień w polityce, adresacji lub przekazywaniu w górę sieci. Same znaczniki czasu systemu zarządzania mogą nie mieć precyzji potrzebnej do pomiarów subsekundowych.',
    scope: 'HPE Aruba Networking Classic Central · pomoc online, funkcje tenanta mogą się różnić',
    recovery: 'Zatrzymaj live troubleshooting i sondy punktu końcowego. Przywróć ustawienia testowego SSID, jeśli zostały zmienione, oraz usuń tymczasowe dowody zawierające identyfikatory klientów zgodnie z zasadami retencji laboratorium.',
    arch: [
      'Skaner AP-A → AP-B → autoryzacja → sonda bramy → punkt docelowy transakcji',
      {
        detail: 'Aplikacja skanera toleruje 300 ms bez odpowiedzi. Bezpieczeństwo wymaga uwierzytelniania certyfikatem. Zdefiniuj test akceptacyjny migracji przez granicę między alejkami. Czy mediana 80 ms spełniłaby ten wymóg?'
      }
    ],
    symptom: 'Zespół obwinia powolny roaming i chce podnieść moc nadawania w całym obiekcie.',
    cause: 'Zweryfikuj synchronizację zegarów i porównaj tego samego klienta w obu kierunkach. Sprawdź przypisany VLAN, rozwiązywanie sąsiedztwa bramy oraz uczenie MAC na AP-B. Pierwsza udana sonda wyznacza górne ograniczenie czasu odzyskania, a nie dokładny czas przejścia.',
    steps: [
      'Oblicz interwały offline. W opcjonalnym ćwiczeniu na żywo użyj dwóch laboratoryjnych AP, licencjonowanego Classic Central, jednego SSID z tą samą podsiecią testową oraz klienta Linux. Potwierdź, że live troubleshooting jest obsługiwane dla tego klienta.',
      'Przejdź tę samą trasę trzy razy, rejestrując sondy i transakcje testowe. Porównaj z nieruchomą jednostką kontrolną. Oddzielnie zapisuj identyfikatory AP i brakującą telemetrię.'
    ],
    expected: 'Zaobserwowana przerwa transakcji 1450 ms, reasocjacja 70 ms oraz 1220 ms między autoryzacją a pierwszą udaną sondą bramy. Częstotliwość sondowania ogranicza precyzję. Niewyjaśniony interwał uzasadnia badanie przekazywania ruchu.',
    qa: [
      [
        'Czy włączyłbyś fast transition wyłącznie na podstawie tego śladu?',
        'Zmierzona wymiana radiowa stanowi niewielką część przerwy. Najpierw zlokalizuj opóźnienie po autoryzacji, a następnie przetestuj fast transition osobno z reprezentatywnymi klientami.'
      ],
      [
        'Jak zmierzyłbyś ilościowo wpływ roamingu magazynowego na połączenie głosowe?',
        'Wyrównaj zegary, numery sekwencyjne i czasy nadejścia pakietów po stronie odbiornika. Porównaj najdłuższą lukę w strumieniu mediów z czasami reasocjacji i instalacji kluczy. Krótka reasocjacja połączona z długą luką w dalszym ciągu ścieżki wskazuje na problem poza warstwą RF.'
      ],
      [
        'Aplikacja skanera toleruje 300 ms bez odpowiedzi. Bezpieczeństwo wymaga uwierzytelniania certyfikatem. Zdefiniuj test akceptacyjny migracji przez granicę między alejkami.',
        'Wyposaż klienta i serwer w zsynchronizowane znaczniki czasu. Zmierz najdłuższy brakujący interwał aplikacji podczas powtarzanych przejść w obu kierunkach. Przypisz czas do skanowania, uwierzytelniania i przekazywania. Uwzględnij starszych klientów w próbce przed wyborem ustawień fast-transition. Dopytanie — Czy mediana 80 ms spełniłaby ten wymóg?'
      ]
    ]
  });

  // 9. airwave-shift-diagnostics
  reg('uk', 'airwave-shift-diagnostics', {
    title: 'Використання історії AirWave для розслідування збоїв конкретної зміни',
    overview: 'Справний поточний показник може приховувати періодичну проблему. Діагностика клієнтів у AirWave та історія сигналу з боку AP допомагають порівняти проблемного клієнта з аналогами саме в момент інциденту. Дискретизація може приховувати короткі події.',
    scope: 'AirWave 8.3.0 · довідник служби підтримки',
    recovery: 'Поверніть тестові пристрої на базові позиції та зупиніть генерацію транзакцій. Зберігайте поточний RF-план, доки ізольована зміна та повторне обстеження не обґрунтують модифікацію.',
    arch: [
      'Uplink клієнта → приймач AP → історія сигналу та події AirWave ↔ таймлайн транзакцій зміни'
    ],
    symptom: 'Панель моніторингу зелена, коли підтримка її перевіряє. Оператори повідомляють про збої в тому самому проході під час завантажених змін.',
    cause: 'Порівняйте вимірювання uplink клієнта зі спостереженнями downlink на кінцевій точці. Повторіть маршрут із другим пристроєм на висоті сканера. Якщо деградують обидва в тій самій точці, досліджуйте покриття та перешкоди. Якщо відмовляє лише A, порівняйте радіомодуль, драйвер і поведінку енергозбереження.',
    steps: [
      'Використайте наданий журнал подій для проєктування перехресного експерименту з двома клієнтами. У ліцензованій лабораторії AirWave перевірте синтетичного тестового клієнта й синхронізуйте годинники сервера та кінцевої точки.',
      'Поміняйте пристрої місцями між фіксованою та рухомою позиціями. Зафіксуйте історію сигналу, пропущені транзакції та зміни AP для кожного пробігу. Позначайте пропущені семпли замість заповнення прогалин припущенням про хороший сигнал.'
    ],
    expected: 'Погіршення показників A збігається з рухом, тоді як стаціонарний B залишається стабільним. Це надає пріоритет гіпотезі локації або кінцевої точки. Сам ряд подій не може довести, що саме згасання спричинило збій транзакції.',
    qa: [
      [
        'Навіщо зберігати старі дані моніторингу під час міграції на Central?',
        'Історичні baseline допомагають відрізнити наявні прогалини покриття від регресій. Підтвердіть, які поля, інтервали вибірки та періоди зберігання залишаються зіставними між платформами.'
      ],
      [
        'Панель показує стабільне середнє завантаження під час п’ятихвилинних простоїв. Як обидва факти можуть бути правдою?',
        'Грубий інтервал опитування може згладити короткий пік навантаження. Перевірте інтервали сирих семплів, пропущені точки, повторні передачі (retries) і розподіл клієнтів. Відтворіть ситуацію за допомогою синхронізованих спостережень із коротким вікном на ураженому та сусідніх радіомодулях.'
      ]
    ]
  });
  reg('pl', 'airwave-shift-diagnostics', {
    title: 'Wykorzystanie historii AirWave do badania zaników na konkretnej zmianie',
    overview: 'Prawidłowy bieżący odczyt może maskować problem występujący okresowo. Diagnostyka klientów AirWave oraz historia sygnału po stronie AP pomagają porównać dotkniętego klienta z rówieśnikami dokładnie w czasie incydentu. Próbkowanie może ukryć krótkie zdarzenia.',
    scope: 'AirWave 8.3.0 · przewodnik Help Desk',
    recovery: 'Przywróć urządzenia testowe na pozycje bazowe i zatrzymaj generowanie transakcji. Zachowaj obecny plan RF do czasu, aż odizolowana zmiana i powtórny pomiar uzasadnią modyfikację.',
    arch: [
      'Uplink klienta → odbiornik AP → historia sygnału i zdarzenia AirWave ↔ oś czasu transakcji zmiany'
    ],
    symptom: 'Panel jest zielony, gdy wsparcie go sprawdza. Operatorzy zgłaszają błędy w tej samej alejce podczas obciążonych zmian.',
    cause: 'Porównaj pomiary uplink klienta z obserwacjami downlink na urządzeniu końcowym. Powtórz trasę z drugim urządzeniem na wysokości skanera. Jeśli oba degradują się w tym samym miejscu, zbadaj pokrycie i przeszkody. Jeśli zawodzi tylko A, porównaj radio, sterownik i zarządzanie energią.',
    steps: [
      'Wykorzystaj dostarczony dziennik zdarzeń do zaprojektowania eksperymentu krzyżowego z dwoma klientami. W licencjonowanym laboratorium AirWave sprawdź syntetycznego klienta testowego i wyrównaj zegary serwera oraz punktu końcowego.',
      'Zamień urządzenia między pozycją stałą a ruchomą. Zapisz historię sygnału, pominięte transakcje oraz zmiany AP dla każdego przejścia. Oznaczaj brakujące próbki zamiast wypełniania luk założeniem o dobrym sygnale.'
    ],
    expected: 'Pogorszenie parametrów A zbiega się z ruchem, podczas gdy stacjonarny B pozostaje stabilny. Nadaje to priorytet hipotezie lokalizacji lub punktu końcowego. Sama seria zdarzeń nie dowodzi, że tłumienie wywołało błąd transakcji.',
    qa: [
      [
        'Dlaczego warto zachować stare dowody z monitoringu podczas migracji do Central?',
        'Historyczne baseline pomagają odróżnić istniejące wcześniej luki pokrycia od regresji. Potwierdź, które pola, interwały próbkowania i okresy retencji pozostają porównywalne między platformami.'
      ],
      [
        'Panel pokazuje stabilne średnie wykorzystanie podczas pięciominutowych przerw. Jak oba stwierdzenia mogą być prawdziwe?',
        'Zbyt rzadki interwał odpytywania może wygładzić krótki okres wysokiego obciążenia. Zbadaj odstępy surowych próbek, brakujące punkty, retransmisje i rozkład klientów. Odtwórz zjawisko za pomocą zsynchronizowanych obserwacji w krótkim oknie na dotkniętym oraz sąsiednich radiach.'
      ]
    ]
  });

  // 10. aos10-mixed-collision
  reg('uk', 'aos10-mixed-collision', {
    title: 'Прогнозування зміни форвардингу через додавання VLAN на шлюзі',
    overview: 'У змішаному режимі форвардингу (mixed forwarding) призначений VLAN ID визначає, чи трафік клієнта бриджується на AP, чи тунелюється до кластера шлюзів (gateway cluster). Додавання VLAN на кластері може змінити логіку форвардингу для наявних призначень, навіть коли відповідь автентифікації не змінилася.',
    scope: 'AOS 10 · WLAN із mixed forwarding і gateway cluster',
    recovery: 'Відновіть ізольований перелік VLAN кластера та призначення клієнтів. Повторно асоціюйте тестові хости й перевірте очікувану адресацію та роботу сервісу.',
    arch: [
      'Клієнт → AP → пошук призначеного VLAN → локальний транк, якщо відсутній у кластері | тунель, якщо присутній'
    ],
    symptom: 'Щойно підключені сканери отримують несподівану мережу, хоча відповідь RADIUS усе ще призначає VLAN 120.',
    cause: 'Порівняйте призначений VLAN ID із переліком VLAN кластера в обидва моменти часу. Перевірте ідентифікатор DHCP-сервера, MAC шлюзу та спостережувану точку форвардингу. Перегляньте кожен mixed-профіль, спрямований на цей кластер, перед зміною спільних VLAN.',
    steps: [
      'Складіть матрицю «до і після» для VLAN 120, 210 і 220. Позначте, який шлюз і яка область DHCP мають обслуговувати кожного клієнта.',
      'На окремому ліцензованому ізольованому tenant використайте одноразовий профіль і свіжі тестові асоціації. Порівняйте сесії на шлюзі з локальним вивченням MAC на комутаторі. Уникайте змін на спільному кластері.'
    ],
    expected: 'Працівники тунелюються в обох моделях. Сканери бриджуються локально в початковій моделі й тунелюються після застосування оновленого переліку VLAN кластера до нових сесій. Перевірте фактичне розміщення сесії незалежно.',
    qa: [
      [
        'Чому додавання VLAN може вплинути на непов’язаних користувачів?',
        'Mixed forwarding інтерпретує наявність VLAN як вибір способу передавання трафіку. Спільні числові ідентифікатори здатні зв’язати інакше незалежні сервіси.'
      ],
      [
        'Яка профілактична перевірка має входити до перегляду змін (change review)?',
        'Порівнюйте запропоновані VLAN шлюзу з кожним локально задуманим VLAN, який використовується будь-яким mixed-профілем на цьому кластері. Вимагайте явного перегляду всіх перетинів.'
      ]
    ]
  });
  reg('pl', 'aos10-mixed-collision', {
    title: 'Przewidywanie zmiany przekazywania po dodaniu VLAN na bramie',
    overview: 'W trybie mieszanym (mixed forwarding) przypisany VLAN ID decyduje o tym, czy ruch klienta jest mostkowany lokalnie na AP, czy tunelowany do klastra bram (gateway cluster). Dodanie VLAN na klastrze może zmienić sposób przekazywania dla istniejących przypisań, nawet jeśli odpowiedź uwierzytelniania pozostaje bez zmian.',
    scope: 'AOS 10 · WLAN z mixed forwarding i gateway cluster',
    recovery: 'Przywróć odizolowaną listę VLAN klastra oraz przypisanie klienta. Ponownie skojarz punkty testowe i potwierdź oczekiwaną adresację oraz działanie usługi.',
    arch: [
      'Klient → AP → sprawdzenie przypisanego VLAN → lokalny trunk jeśli brak na klastrze | tunel jeśli obecny'
    ],
    symptom: 'Nowo podłączone skanery otrzymują nieoczekiwaną sieć, mimo że odpowiedź RADIUS nadal przydziela VLAN 120.',
    cause: 'Porównaj przypisany VLAN ID z listą VLAN klastra w obu punktach czasowych. Zweryfikuj tożsamość serwera DHCP, adres MAC bramy i obserwowany punkt przekazywania. Przejrzyj każdy profil mixed kierujący na ten klaster przed modyfikacją współdzielonych VLAN.',
    steps: [
      'Utwórz macierz przed-i-po dla VLAN 120, 210 i 220. Zaznacz, która brama i pula DHCP powinny obsługiwać każdego klienta.',
      'Na osobnym licencjonowanym, czystym tenancie użyj jednorazowego profilu oraz świeżych skojarzeń testowych. Porównaj sesje na bramie z lokalnym uczeniem MAC na przełączniku. Unikaj zmian na współdzielonym klastrze.'
    ],
    expected: 'Pracownicy tunelują w obu modelach. Skanery mostkują lokalnie w modelu pierwotnym, a po zastosowaniu zaktualizowanej listy VLAN klastra do nowych sesji przechodzą na tunelowanie. Zweryfikuj rzeczywiste umiejscowienie sesji niezależnie.',
    qa: [
      [
        'Dlaczego dodanie VLAN może wpłynąć na niepowiązanych użytkowników?',
        'Mixed forwarding traktuje obecność VLAN jako wybór sposobu przekazywania. Wspólne identyfikatory numeryczne mogą powiązać ze sobą pozornie oddzielne usługi.'
      ],
      [
        'Jaka kontrola zapobiegawcza powinna należeć do przeglądu zmian (change review)?',
        'Porównuj proponowane sieci VLAN na bramie z każdym lokalnie przeznaczonym VLAN używanym przez profil mixed na tym klastrze. Wymagaj jawnej weryfikacji wszelkich kolizji.'
      ]
    ]
  });

  // 11. aos10-bucket-map
  reg('uk', 'aos10-bucket-map', {
    title: 'Визначення активного шлюзу для тунельованого клієнта',
    overview: 'Шлюз, що координує кластер, і шлюз, на якому термінується конкретна сесія користувача, виконують різні ролі. Кластер публікує bucket map. Адреса клієнта обирає бакет (bucket), і цей запис визначає активний і резервний користувацькі шлюзи (UDG).',
    scope: 'AOS 10 · gateway cluster · призначення активного та резервного UDG',
    recovery: 'Видаліть модифікований робочий аркуш і відновіть початкову карту для порівняння. Жодні зміни на живих шлюзах не потрібні.',
    arch: [
      'AP → суфікс MAC клієнта → індекс бакета → активний UDG для трафіку клієнта | резервний UDG для відновлення'
    ],
    symptom: 'Діагностика починається на лідері кластера, але активної сесії для клієнта 1 там немає.',
    cause: 'Підтвердіть поточний MAC асоціації, цільовий кластер і мітку часу карти. Обчисліть індекс і перевірте активний користувацький шлюз. Якщо очікувана сесія відсутня, перегляньте недавні зміни складу кластера та призначення standby.',
    steps: [
      'Виконайте обчислення офлайн і анотуйте обидва шляхи. Замініть перший суфікс на 00:03:04. Поясніть, чому дві різні адреси можуть обрати один і той самий бакет.',
      'Змоделюйте перехід бакета 7 до GW-A після зміни складу кластера. Відокремте те, що прогнозує нова карта, від доказів, необхідних для підтвердження виживання наявної сесії застосунку.'
    ],
    expected: 'Клієнт 1 відображається на бакет 7 і GW-B. Клієнт 2 — на бакет 4 і GW-A. Надана таблиця є ілюстративною; отримайте актуальну карту конкретного кластера перед операційними висновками.',
    qa: [
      [
        'Чи означає рівна кількість бакетів однакове навантаження за трафіком?',
        'Клієнти генерують дуже різні обсяги трафіку. Порівнюйте виміряне навантаження, кількість сесій і профіль застосунків на кожному шлюзі.'
      ],
      [
        'Що може зробити раніше правильний розрахунок недійсним?',
        'Зміна адреси клієнта або оновлення карти кластера здатні змінити призначення. Перевіряйте обидва параметри, перш ніж вважати відсутню сесію несправністю.'
      ]
    ]
  });
  reg('pl', 'aos10-bucket-map', {
    title: 'Wskazywanie aktywnej bramy dla tunelowanego klienta',
    overview: 'Brama koordynująca klaster oraz brama zakotwiczająca indywidualną sesję użytkownika pełnią odrębne role. Klaster publikuje mapę koszyków (bucket map). Adres klienta wybiera koszyk, a ten wpis wskazuje aktywną i zapasową bramę użytkownika (UDG).',
    scope: 'AOS 10 · gateway cluster · przypisania aktywnego i zapasowego UDG',
    recovery: 'Odrzuć zmodyfikowany arkusz roboczy i przywróć pierwotną mapę do porównania. Żadne zmiany na działających bramach nie są potrzebne.',
    arch: [
      'AP → sufiks MAC klienta → indeks koszyka → aktywny UDG dla ruchu klienta | zapasowy UDG do odzyskania'
    ],
    symptom: 'Diagnostyka rozpoczyna się na liderze klastra, ale nie widać tam aktywnej sesji dla klienta 1.',
    cause: 'Potwierdź bieżący MAC skojarzenia, docelowy klaster oraz znacznik czasu mapy. Oblicz indeks i sprawdź aktywną bramę użytkownika. Jeśli brakuje oczekiwanej sesji, porównaj ostatnie zmiany członkostwa i przypisanie standby.',
    steps: [
      'Wykonaj obliczenia offline i opisz obie ścieżki. Zastąp pierwszy sufiks wartością 00:03:04. Wyjaśnij, dlaczego dwa różne adresy mogą wybrać ten sam koszyk.',
      'Zamodeluj przeniesienie koszyka 7 do GW-A po zmianie składu klastra. Oddziel to, co przewiduje nowa mapa, od dowodów wymaganych do wykazania, że istniejąca sesja aplikacyjna przetrwała.'
    ],
    expected: 'Klient 1 mapuje się na koszyk 7 i GW-B. Klient 2 mapuje się na koszyk 4 i GW-A. Dostarczona tabela ma charakter poglądowy; przed wyciąganiem wniosków operacyjnych uzyskaj aktualną mapę danego klastra.',
    qa: [
      [
        'Czy równa liczba koszyków oznacza równą przepustowość?',
        'Klienci generują bardzo zróżnicowane wolumeny ruchu. Porównuj zmierzone obciążenie, liczbę sesji i miks aplikacji na każdą bramę.'
      ],
      [
        'Co może unieważnić wcześniej poprawne obliczenie?',
        'Zmiana adresu klienta lub zmiana mapy klastra mogą zmienić przypisanie. Sprawdź oba elementy, zanim uznasz brakującą sesję za usterkę.'
      ]
    ]
  });

  // 12. aos10-airgroup-discovery
  reg('uk', 'aos10-airgroup-discovery', {
    title: 'Діагностика принтера, що працює за IP, але зникає з виявлення сервісів',
    overview: 'Виявлення сервісу та подальше з’єднання застосунку — це окремі транзакції. AirGroup обробляє оголошення й застосовує політики видимості. Доступний принтер може залишатися відсутнім у списку виявлення, якщо не спрацьовує реєстрація, синхронізація або видимість для клієнта.',
    scope: 'AOS 10 · AirGroup · AP під керуванням Central',
    recovery: 'Видаліть синтетичний сервіс і відновіть початкову область видимості. Переконайтеся, що непов’язані сервіси залишаються видимими для цільових користувачів.',
    arch: [
      'Принтер → кеш виявлення AP → політика та оновлення кешу Central → кеш Central на AP клієнта → відповідь виявлення → прямий друк'
    ],
    symptom: 'Команда міграції пропонує розширити VLAN принтера на кожен AP, оскільки прямий друк за IP працює з AP-B.',
    cause: 'Порівняйте запитаний тип сервісу, роль клієнта й очікувану видимість за локацією. Перевірте виявлення сервера на джерелі, а потім відфільтрований політикою кеш, доступний для AP-B. Перевірте час життя оголошення та синхронізацію перед зміною маршрутизації.',
    steps: [
      'Використайте ізольований симулятор принтера та два авторизовані тестові профілі або опрацюйте макет офлайн. Розділіть відмову на етапи реєстрації, відповіді виявлення, розв’язання імені та доступності застосунку.',
      'Порівняйте того самого клієнта персоналу на кожному AP. Переконайтеся, що затверджений профіль персоналу бачить сервіс, а гостьовий — ні. Повторно перевірте політику прямого доступу незалежно.'
    ],
    expected: 'Відсутність сервісу для гостя є запланованою. Працівники мають отримувати розв’язуваний екземпляр сервісу, ціль і порт. Успішне виявлення все одно потребує окремого тесту застосунку.',
    qa: [
      [
        'Чи захищає приховування сервісу його шлях передавання даних?',
        'Клієнти можуть уже знати IP-адресу. Обмежуйте доступ на шляху застосунку так само, як обмежуєте виявлення.'
      ],
      [
        'Чому кеш вихідного AP може виглядати коректним, тоді як виявлення не працює?',
        'Локальне вивчення передує обробці політик і синхронізації. Перевірте, які саме записи доступні для AP та ролі клієнта, що надсилає запит.'
      ]
    ]
  });
  reg('pl', 'aos10-airgroup-discovery', {
    title: 'Diagnostyka drukarki działającej po IP, lecz niewidocznej w wykrywaniu usług',
    overview: 'Wykrywanie usługi i późniejsze połączenie aplikacyjne to oddzielne transakcje. AirGroup przetwarza rozgłoszenia i stosuje polityki widoczności. Osiągalna drukarka może nie pojawiać się w wynikach wykrywania, jeśli zawiedzie rejestracja, synchronizacja lub widoczność dla klienta.',
    scope: 'AOS 10 · AirGroup · AP zarządzane przez Central',
    recovery: 'Usuń syntetyczną usługę i przywróć pierwotny zakres widoczności. Zweryfikuj, czy niepowiązane usługi pozostają wykrywalne dla swoich docelowych użytkowników.',
    arch: [
      'Drukarka → pamięć podręczna AP → polityka i aktualizacje cache w Central → cache Central na AP klienta → odpowiedź wykrywania → bezpośredni druk'
    ],
    symptom: 'Zespół migracyjny proponuje rozciągnięcie VLAN drukarki na każdy AP, ponieważ bezpośrednie drukowanie po IP działa z AP-B.',
    cause: 'Porównaj żądany typ usługi, rolę klienta oraz oczekiwaną widoczność lokalizacyjną. Zweryfikuj wykrywanie serwera u źródła, a następnie przefiltrowany polityką cache dostępny dla AP-B. Sprawdź czas życia rozgłoszenia i synchronizację przed modyfikacją trasowania.',
    steps: [
      'Użyj odizolowanego symulatora drukarki oraz dwóch autoryzowanych profili testowych albo przepracuj makietę offline. Rozbij awarię na rejestrację, odpowiedź wykrywania, rozwiązywanie nazwy i osiągalność aplikacji.',
      'Porównaj tego samego klienta personelu na każdym AP. Potwierdź, że zatwierdzony profil personelu widzi usługę, a profil gościnny nie. Przetestuj politykę bezpośredniego dostępu osobno.'
    ],
    expected: 'Brak widoczności dla gościa jest zamierzony. Uprawniony personel powinien otrzymać rozwiązywalną instancję usługi, cel i port. Pomyślne wykrycie nadal wymaga osobnego testu aplikacji.',
    qa: [
      [
        'Czy ukrycie usługi zabezpiecza jej ścieżkę danych?',
        'Klienci mogą już znać adres. Egzekwuj kontrolę dostępu na ścieżce aplikacji niezależnie od ograniczania wykrywania.'
      ],
      [
        'Dlaczego pamięć podręczna źródłowego AP może wyglądać poprawnie, gdy wykrywanie zawodzi?',
        'Lokalne uczenie poprzedza przetwarzanie polityk i synchronizację. Sprawdź, które rekordy są udostępnione dla AP i roli pytającego klienta.'
      ]
    ]
  });

  // 13. aos10-dmo-load
  reg('uk', 'aos10-dmo-load', {
    title: 'Пояснення зміни якості мультикаст-відео зі зростанням аудиторії',
    overview: 'Dynamic Multicast Optimization (DMO) може перетворювати мультикаст-потік на окремі юнікаст-передавання в бездротовому середовищі. Це покращує доставку для малої аудиторії, але споживає більше ефірного часу зі збільшенням кількості отримувачів. Пороги здатні змінити поведінку без жодної несправності в дротовій мережі.',
    scope: 'AOS 10 · розширені налаштування WLAN Classic Central · DMO де підтримується',
    recovery: 'Зупиніть тестові потоки та поверніть усі задіяні тестові SSID у VLAN до зафіксованих налаштувань DMO. Перевірте затримку звичайного трафіку.',
    arch: [
      'Джерело відео → дротовий мультикаст → AP → індивідуальні бездротові копії або групове передавання → глядачі'
    ],
    symptom: 'Пілотний відеотрансляційний сервіс працює з трьома глядачами. Більші сесії показують втрати, хоча швидкість потоку в дротовій мережі не змінюється.',
    cause: 'Порівняйте кількість клієнтів та утилізацію з налаштованими порогами й зіставте зміни з бездротовими адресами отримувачів. Окремо перевірте повторні передачі, швидкості PHY і розриви послідовності в застосунку. Виключіть сторонній трафік перед підрахунком копій.',
    steps: [
      'Обчисліть обсяг корисного навантаження для трьох копій потоку 2 Mb/s проти восьми. Поясніть, чому 6 і 16 Mb/s відображають лише репліковане корисне навантаження і не можуть напряму прогнозувати зайнятість ефіру.',
      'Змоделюйте A, B і C офлайн. На ізольованому підтримуваному AP змінюйте по одному фактору за раз із синтетичним низькошвидкісним потоком. Порівняйте пропуски відео та затримку транзакції другого клієнта.'
    ],
    expected: 'Випробування A нижче обох порогів. B перетинає поріг кількості клієнтів, а C — поріг утилізації. За змодельованої політики у B і C очікується групове передавання. Підтвердіть адресацію в ефірі на ізольованому потоці.',
    qa: [
      [
        'Навіщо аналізувати захоплення трафіку як із дротового, так і з бездротового боку?',
        'Дротовий сегмент може переносити єдиний незмінний потік, тоді як AP змінює спосіб його передавання в ефірі.'
      ],
      [
        'Чи завжди допоможе підвищення порога кількості клієнтів?',
        'Додаткові копії та повторні передачі можуть вичерпати ємність каналу. Оцінюйте якість перегляду разом із впливом на інші застосунки.'
      ]
    ]
  });
  reg('pl', 'aos10-dmo-load', {
    title: 'Wyjaśnienie zmiany jakości wideo multicast wraz ze wzrostem liczby odbiorców',
    overview: 'Dynamic Multicast Optimization (DMO) może konwertować strumień multicast na osobne transmisje unicast w łączu bezprzewodowym. Poprawia to dostarczanie dla małej grupy odbiorców, lecz zużywa więcej czasu antenowego wraz ze wzrostem liczby klientów. Progi potrafią zmienić obserwowane zachowanie bez usterki w sieci przewodowej.',
    scope: 'AOS 10 · zaawansowane ustawienia WLAN Classic Central · DMO tam, gdzie obsługiwane',
    recovery: 'Zatrzymaj strumienie testowe i przywróć wszystkie testowe SSID w danym VLAN do zapisanych ustawień DMO. Zweryfikuj opóźnienia zwykłego ruchu.',
    arch: [
      'Źródło wideo → przewodowy multicast → AP → indywidualne kopie bezprzewodowe lub transmisja grupowa → odbiorcy'
    ],
    symptom: 'Pilotaż wideo działa przy trzech odbiorcach. Większe sesje wykazują straty, mimo że szybkość strumienia w sieci przewodowej pozostaje stała.',
    cause: 'Porównaj liczbę klientów oraz utylizację ze skonfigurowanymi progami i skoreluj zmiany z bezprzewodowymi adresami odbiorców. Sprawdź osobno retransmisje, stawki PHY oraz luki sekwencyjne w aplikacji. Wyklucz ruch niepowiązany przed zliczaniem kopii.',
    steps: [
      'Oblicz zapotrzebowanie na dane dla trzech kopii strumienia 2 Mb/s w porównaniu z ośmioma. Wyjaśnij, dlaczego 6 i 16 Mb/s reprezentują wyłącznie powielony payload i nie pozwalają wprost przewidzieć zajętości pasma radiowego.',
      'Zamodeluj warianty A, B i C offline. Na odizolowanym obsługiwanym AP zmieniaj po jednym czynniku naraz przy syntetycznym strumieniu o niskiej przepływności. Porównaj zaniki obrazu oraz opóźnienie transakcji drugiego klienta.'
    ],
    expected: 'Próba A znajduje się poniżej obu progów. B przekracza próg liczby klientów, a C próg utylizacji. Zgodnie z modelowaną polityką w B i C należy oczekiwać transmisji grupowej. Potwierdź adresację w powietrzu na odizolowanym strumieniu.',
    qa: [
      [
        'Dlaczego należy analizować przechwytywanie pakietów zarówno po stronie przewodowej, jak i bezprzewodowej?',
        'Strona przewodowa może przenosić pojedynczy niezmieniony strumień, podczas gdy AP zmienia metodę jego dostarczania w eterze.'
      ],
      [
        'Czy podniesienie progu liczby klientów zawsze pomoże?',
        'Dodatkowe kopie i retransmisje mogą wyczerpać pojemność radia. Oceniaj jakość odbioru łącznie z wpływem na inne aplikacje.'
      ]
    ]
  });

  // 14. aos8-power-evidence
  reg('uk', 'aos8-power-evidence', {
    title: 'Розрізнення обмежень живлення AP і несправної периферії',
    overview: 'Заживлений AP може залишатися доступним, тоді як окремі функції поводяться інакше, ніж очікується. Порівняйте зафіксоване живлення, стан IPM, тепловий режим, радіоланцюги та статус периферії з підтримуваним профілем живлення конкретної моделі перед заміною обладнання.',
    scope: 'ArubaOS 8.7+ · серії AP-530 і AP-550 · термінуючий managed device',
    recovery: 'Відновіть зафіксовану комутацію та тестовий профіль AP. Підтвердіть роботу і радіомодуля, і периферії без примусового вимкнення керування живленням або термозахисту.',
    arch: [
      'Бюджет комутатора PoE → узгоджене живлення AP → стан функцій AP → доступність периферії'
    ],
    symptom: 'Після заміни комутатора доступу підключений тестовий периферійний пристрій перестав працювати. Команда заміни припускає дефект AP.',
    cause: 'Порівняйте статус живлення з боку AP із виділенням потужності на комутаторі, лімітами порту та загальним доступним бюджетом. Перевірте конфігурацію функцій і температурні умови щодо контрольного зразка. Перед висновками про поведінку при зниженому живленні звіртеся з документацією саме цієї моделі.',
    steps: [
      'Використайте два еквівалентні підтримувані AP або робочий аркуш. Зафіксуйте модель, версію ПЗ, узгоджену потужність і стан функцій. Порівняйте з завідомо справним AP.',
      'На резервному стенді поверніть тестовий AP до затвердженого справного порту з тим самим периферійним пристроєм і кабелем. Дочекайтеся завершення завантаження й порівняйте результати. У кожному наступному досліді змінюйте лише одну змінну.'
    ],
    expected: 'Зберіть Power Supply, USB Status, IPM Enable, ITM Status, стан радіо та споживання. Сама лише вимкнена функція USB не доводить дефіциту живлення.',
    qa: [
      [
        'Чому поточне споживання енергії не є достатнім доказом?',
        'Миттєве споживання може бути нижчим за виділений ліміт або змінюватися під навантаженням. Перевіряйте також узгоджене живлення та вимоги моделі.'
      ],
      [
        'Що має входити до приймального листа після оновлення комутаторів доступу?',
        'Зафіксуйте роботу на рівні функцій, узгодження живлення, запас потужності під очікуваним навантаженням, версію прошивки та тести типових кінцевих пристроїв для кожної моделі AP.'
      ]
    ]
  });
  reg('pl', 'aos8-power-evidence', {
    title: 'Odróżnianie ograniczeń zasilania AP od uszkodzonego urządzenia peryferyjnego',
    overview: 'Zasilony AP może pozostawać osiągalny, podczas gdy poszczególne funkcje działają niezgodnie z oczekiwaniami. Porównaj raportowane zasilanie, stan IPM, warunki termiczne, tory radiowe i status peryferiów z obsługiwanym profilem zasilania danego modelu przed wymianą sprzętu.',
    scope: 'ArubaOS 8.7+ · serie AP-530 i AP-550 · terminujące urządzenie zarządzane',
    recovery: 'Przywróć zapisane krosowanie i profil testowego AP. Potwierdź działanie zarówno radia, jak i peryferium bez obchodzenia mechanizmów zarządzania zasilaniem czy temperaturą.',
    arch: [
      'Budżet przełącznika PoE → wynegocjowane zasilanie AP → stan funkcji AP → dostępność peryferiów'
    ],
    symptom: 'Podczas wymiany przełącznika dostępowego podłączone testowe urządzenie peryferyjne przestało działać. Zespół wymiany zakłada uszkodzenie AP.',
    cause: 'Porównaj status zasilania po stronie AP z przydziałami na przełączniku, limitami na port oraz całkowitym dostępnym budżetem. Zweryfikuj konfigurację funkcji i warunki termiczne względem punktu odniesienia. Przed wyciąganiem wniosków o trybie obniżonej mocy sprawdź dokładną dokumentację urządzenia.',
    steps: [
      'Użyj dwóch równoważnych obsługiwanych AP lub arkusza roboczego. Zapisz model, wydanie, wynegocjowaną moc i stan funkcji. Porównaj ze znanym sprawnym AP.',
      'Na zapasowym stanowisku podłącz testowy AP z powrotem do zatwierdzonego sprawnego portu z tym samym peryferium i kablem. Poczekaj na zakończenie rozruchu i porównaj wyniki. W kolejnych próbach zmieniaj po jednej zmiennej.'
    ],
    expected: 'Zbierz Power Supply, USB Status, IPM Enable, ITM Status, stan radia oraz pobór mocy. Sama wyłączona funkcja USB nie dowodzi deficytu zasilania.',
    qa: [
      [
        'Dlaczego bieżący pobór mocy nie jest wystarczającym dowodem?',
        'Chwilowy pobór może być niższy od przydzielonej puli lub zmieniać się wraz z obciążeniem. Sprawdź również wynegocjowane zasilanie i wymagania modelu.'
      ],
      [
        'Co powinno znaleźć się w protokole odbioru po modernizacji przełączników dostępowych?',
        'Zapisz działanie na poziomie funkcji, negocjację zasilania, zapas mocy pod oczekiwanym obciążeniem, wersję oprogramowania oraz testy reprezentatywnych urządzeń końcowych dla każdego modelu AP.'
      ]
    ]
  });

  // 15. aos8-effective-config
  reg('uk', 'aos8-effective-config', {
    title: 'Відстеження успадкованого параметра Mobility Conductor перед міграцією',
    overview: 'Локально зафіксована конфігурація вузла може не містити успадкованих значень. Очікувані до застосування правки утворюють ще один стан. Експорт, що охоплює лише локальні рядки або незатверджені зміни, може сформувати хибний baseline для міграції на AOS 10.',
    scope: 'ArubaOS 8.x · ієрархія Mobility Conductor · застаріла інфраструктура',
    recovery: 'Залиште вихідну ієрархію без змін. Відхиліть хибну чернетку, відновіть затверджене призначення для цільового пілота й підтвердіть збереження початкового сервісу на обох вихідних майданчиках.',
    arch: [
      'Батьківська політика → перевизначення на рівні майданчика → ефективна конфігурація пристрою → спостережувана поведінка клієнта'
    ],
    symptom: 'Експортована конфігурація пропускає успадкований сервіс персоналу на майданчику B і включає профіль із сусіднього пілотного майданчика.',
    cause: 'Підтвердіть обрану ієрархію та шлях керованого пристрою. Порівняйте локально зафіксовані значення з ефективною конфігурацією, а потім перегляньте непідтверджені зміни та фактичну поведінку пристрою. Наявність профілю в батьківському вузлі не доводить, що він призначений на дочірньому.',
    steps: [
      'За допомогою робочого аркуша сформуйте рядок міграції для кожного майданчика із зазначенням вихідного вузла, успадкованого параметра, локального перевизначення, непідтвердженої дельти та затвердженої поведінки.',
      'В авторизованій лабораторії досліджуйте лише знеособлені дані профілів. Перекладіть ефективний сервіс у цільові вимоги до SSID, автентифікації та форвардингу. Перевірте результат на одному ізольованому пілоті перед ширшим розгортанням.'
    ],
    expected: 'Майданчик B успадковує активний вибір LAB-STAFF у цьому аркуші. Очікувана зміна LAB-NEXT виходить за межі baseline. Локальний вибір LAB-PILOT майданчика A має залишатися відокремленим.',
    qa: [
      [
        'Чи варто застосовувати всі незавершені зміни, щоб спростити експорт?',
        'Очікувані зміни можуть належати до іншого вікна робіт або іншого інженера. Зафіксуйте ефективний затверджений стан і узгодьте незавершені роботи з їхнім власником.'
      ],
      [
        'Як підтвердити еквівалентність між різними моделями керування?',
        'Порівнюйте видимі клієнту результати, зокрема автентифікацію, призначений доступ, адресацію та дозволені транзакції. Самі лише назви об’єктів не встановлюють паритет.'
      ]
    ]
  });
  reg('pl', 'aos8-effective-config', {
    title: 'Śledzenie dziedziczonego ustawienia Mobility Conductor przed migracją',
    overview: 'Lokalna zatwierdzona konfiguracja węzła może pomijać wartości dziedziczone. Oczekujące edycje stanowią kolejny stan. Eksport obejmujący wyłącznie linie lokalne lub niezatwierdzone zmiany może utworzyć mylący baseline do migracji na AOS 10.',
    scope: 'ArubaOS 8.x · hierarchia Mobility Conductor · starsze środowisko',
    recovery: 'Pozostaw źródłową hierarchię bez zmian. Odrzuć błędny szkic, przywróć zatwierdzone przypisanie docelowego pilota i potwierdź, że obie lokalizacje źródłowe zachowują swoje pierwotne usługi.',
    arch: [
      'Polityka nadrzędna → nadpisanie lokalizacji → efektywna konfiguracja urządzenia → obserwowane zachowanie klienta'
    ],
    symptom: 'Wyeksportowana konfiguracja pomija dziedziczoną usługę personelu w lokalizacji B i zawiera profil z sąsiedniej lokalizacji pilotażowej.',
    cause: 'Potwierdź wybraną hierarchię oraz ścieżkę urządzenia zarządzanego. Porównaj lokalnie zatwierdzone wartości z konfiguracją efektywną, a następnie przejrzyj oczekujące zmiany i rzeczywiste zachowanie urządzenia. Istnienie profilu w węźle nadrzędnym nie dowodzi, że jest on przypisany w węźle podrzędnym.',
    steps: [
      'Korzystając z arkusza roboczego, utwórz wiersz migracyjny dla każdej lokalizacji zawierający węzeł źródłowy, ustawienie dziedziczone, nadpisanie lokalne, oczekującą deltę oraz zatwierdzone zachowanie.',
      'W autoryzowanym laboratorium analizuj wyłącznie zanonimizowane dane profili. Przełóż efektywną usługę na docelowe wymagania dotyczące SSID, uwierzytelniania i przekazywania. Zweryfikuj wynik na jednym odizolowanym pilocie przed szerszym wdrożeniem.'
    ],
    expected: 'B dziedziczy aktywny wybór LAB-STAFF w tym arkuszu. Oczekująca zmiana LAB-NEXT znajduje się poza baseline. Lokalny wybór LAB-PILOT z lokalizacji A powinien pozostać oddzielony.',
    qa: [
      [
        'Czy należy wdrożyć wszystkie oczekujące edycje, aby uprościć eksport?',
        'Oczekujące zmiany mogą należeć do innego okna serwisowego lub innego inżyniera. Zabezpiecz efektywny zatwierdzony stan i uzgodnij otwarte zmiany z ich właścicielem.'
      ],
      [
        'Jak zweryfikować równoważność między różnymi modelami zarządzania?',
        'Porównuj rezultaty widoczne z perspektywy klienta, w tym uwierzytelnianie, przydzielony dostęp, adresację i dozwolone transakcje. Same nazwy obiektów nie dowodzą równoważności.'
      ]
    ]
  });

  // 16. cx-checkpoint
  reg('uk', 'cx-checkpoint', {
    title: 'Відновлення через checkpoint після перерваного переключення',
    overview: 'Іменований checkpoint фіксує стан конфігурації. Відновлення все одно залежить від доступу до комутатора та сумісності з поточним апаратним і програмним забезпеченням. Будь-яка стороння конфігурація, зафіксована після знімка, опиняється під ризиком під час широкого відкату.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю',
    recovery: 'Лише на ізольованому комутаторі виконайте checkpoint rollback pre_lab. Перевірте інтерфейси та стан керування, а потім порівняйте зі startup configuration перед рішенням щодо збереження. Ніколи не припускайте, що checkpoint відновлює прошивку.',
    arch: [
      'Консоль → робочий стан A → іменований checkpoint → одна правка інтерфейсу → порівняння → rollback до A → перевірка сервісу та збереження'
    ],
    symptom: 'Масова міграція несподівано змінює native VLAN на аплінку, і віддалена сесія стає недоступною.',
    cause: 'Скористайтеся незалежною консоллю. Порівняйте заплановані зміни з поточним станом і часом створення checkpoint. Виявіть паралельні правки та оберіть між точковим виправленням і повним відкатом. Перевірте шлях керування з другого хоста перед збереженням.',
    steps: [
      'Використайте ізольований вільний порт і унікальне невикористане ім’я checkpoint. Зафіксуйте його наявний опис і належність до VLAN. Змініть опис і порівняйте стан. Імітуйте втрату in-band доступу, перейшовши на консоль для відновлення.'
    ],
    expected: 'pre_lab існує до внесення зміни. Робочий опис змінюється на LAB-REPLACEMENT і повертається до початкового після відновлення.',
    qa: [
      [
        'Навіщо зберігати окрему резервну копію?',
        'Локальний checkpoint поділяє домен відмови самого шасі. Зовнішня копія з перевіреною процедурою відновлення покриває заміну обладнання, збій накопичувача та відкат за межі локального зберігання.'
      ],
      [
        'Що може заблокувати повний відкат?',
        'Інша затверджена зміна може вже залежати від новішої конфігурації. Заморозьте запис змін і ізолюйте ненавмисну дельту перед відкатом спільного стану.'
      ]
    ]
  });
  reg('pl', 'cx-checkpoint', {
    title: 'Odzyskiwanie przez checkpoint po przerwanym przełączeniu',
    overview: 'Nazwany checkpoint utrwala stan konfiguracji. Odzyskanie nadal zależy od dostępu do przełącznika oraz zgodności z bieżącym sprzętem i oprogramowaniem. Wszelka niepowiązana konfiguracja zatwierdzona po migawce jest zagrożona podczas szerokiego przywracania.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model',
    recovery: 'Wyłącznie na odizolowanym przełączniku wykonaj checkpoint rollback pre_lab. Zweryfikuj stan interfejsów i zarządzania, a następnie porównaj ze startup configuration przed decyzją o zapisie. Nigdy nie zakładaj, że checkpoint przywraca firmware.',
    arch: [
      'Konsola → stan bieżący A → nazwany checkpoint → jedna edycja interfejsu → porównanie → rollback do A → weryfikacja usługi i trwałości'
    ],
    symptom: 'Masowa migracja nieoczekiwanie zmienia native VLAN na łączu uplink i sesja zdalna staje się nieosiągalna.',
    cause: 'Użyj niezależnej konsoli. Porównaj zamierzone zmiany z bieżącym stanem i czasem utworzenia checkpointu. Zidentyfikuj równoległe edycje i zdecyduj między korektą punktową a pełnym wycofaniem. Zweryfikuj ścieżkę zarządzania z drugiego hosta przed zapisaniem.',
    steps: [
      'Użyj odizolowanego wolnego portu oraz unikalnej, nieużywanej nazwy checkpointu. Zapisz jego dotychczasowy opis i przynależność do VLAN. Zastosuj zmianę opisu i porównaj konfigurację. Zasymuluj utratę dostępu in-band, przechodząc na konsolę w celu odzyskania.'
    ],
    expected: 'pre_lab istnieje przed zmianą. Bieżący opis zmienia się na LAB-REPLACEMENT i wraca do pierwotnego po przywróceniu.',
    qa: [
      [
        'Dlaczego warto utrzymywać osobną kopię zapasową?',
        'Lokalny checkpoint dzieli domenę awarii samego urządzenia. Kopia zewnętrzna z przetestowanym odtwarzaniem zabezpiecza wymianę sprzętu, awarię pamięci oraz powrót poza lokalną retencję.'
      ],
      [
        'Co mogłoby zablokować pełny rollback?',
        'Inna zatwierdzona zmiana może już zależeć od nowszej konfiguracji. Wstrzymaj zapisy i wyizoluj niezamierzoną deltę przed wycofaniem współdzielonego stanu.'
      ]
    ]
  });

  // 17. cx-vsf-path
  reg('uk', 'cx-vsf-path', {
    title: 'Інвентаризація кільця VSF перед заміною учасника стека',
    overview: 'Працюючий стек усе одно може бути за один кабель від розщеплення (partition). Сам статус ролей мало говорить про фізичну резервованість шляху. Відновіть карту суміжності з точки зору кожного учасника й звірте її з фактичними серійними номерами та журналом патчингу.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю · індексовані фрагменти CLI guide',
    recovery: 'Не демонтуйте учасника стека, доки граф вцілілих вузлів незв’язний. Відновіть пошкоджений шлях і перевірте взаємні записи сусідів та сервісні перевірки перед переплануванням робіт.',
    arch: [
      'Кільце з трьох учасників. M1/L1 ↔ M2/L2, M2/L1 ↔ M3/L2, M3/L1 ↔ M1/L2. Втрата M2/L1 залишає ланцюг через M1.'
    ],
    symptom: 'Бригада планує замінити conductor після підтвердження, що кожен учасник відображається в інвентаризації.',
    cause: 'Позначте кожен живий міжблоковий лінк. Приберіть запропонованого учасника на схемі й перевірте досяжність усіх решти вузлів. Окремо перевірте ролі conductor і standby, підтримку split detection і розміщення аплінків. Схема кільця з моменту запуску може бути застарілою.',
    steps: [
      'Побудуйте граф за макетом, повторіть із відновленим лінком і складіть перелік портів доступу, що залишаться ізольованими після демонтажу. На відключеному ліцензованому стенді порівняйте фактичні peer ID зі специфікацією без виконання живого розщеплення.'
    ],
    expected: 'Коли середній лінк не працює, учасники 2 і 3 усе ще спілкуються через 1. Видалення 1 у цей момент не залишає жодного робочого з’єднання між ними.',
    qa: [
      [
        'Чи може справний standby запобігти будь-якому простою VSF?',
        'Standby забезпечує безперервність control plane. Він не може створити фізичне з’єднання між ізольованими фрагментами або відновити пристрої доступу, підключені до знятого шасі.'
      ],
      [
        'Навіщо перевіряти номери учасників (member numbers) після заміни?',
        'Конфігурація та автоматизація часто адресують інтерфейси за позицією учасника. Звірте серійний номер, слот, порт передньої панелі та планову роль перед увімкненням користувацьких лінків.'
      ]
    ]
  });
  reg('pl', 'cx-vsf-path', {
    title: 'Inwentaryzacja pierścienia VSF przed wymianą członka stosu',
    overview: 'Działający stos może wciąż znajdować się o jeden kabel od podziału (partition). Sam status ról niewiele mówi o fizycznej redundancji ścieżki. Odtwórz mapę sąsiedztwa z perspektywy każdego członka i porównaj ją z rzeczywistymi numerami seryjnymi oraz ewidencją krosowań.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model · indeksowane fragmenty CLI guide',
    recovery: 'Nie usuwaj członka stosu, dopóki ocalały graf jest niespójny. Przywróć uszkodzoną ścieżkę i zweryfikuj wzajemne rekordy sąsiedztwa oraz sondy usług przed ponownym zaplanowaniem prac.',
    arch: [
      'Pierścień trójczłonowy. M1/L1 ↔ M2/L2, M2/L1 ↔ M3/L2, M3/L1 ↔ M1/L2. Utrata M2/L1 pozostawia łańcuch przez M1.'
    ],
    symptom: 'Zespół planuje wymienić przełącznik conductor po potwierdzeniu, że każdy członek widnieje w inwentarzu.',
    cause: 'Zaznacz każde aktywne łącze między członkami. Usuń planowanego członka na papierze i przetestuj osiągalność wszystkich pozostałych węzłów. Osobno przeanalizuj role conductor i standby, obsługę split detection oraz rozmieszczenie łączy uplink. Schemat pierścienia z uruchomienia może być nieaktualny.',
    steps: [
      'Zbuduj graf na podstawie makiety, powtórz analizę z naprawionym łączem i zinwentaryzuj porty dostępowe odcięte przez demontaż. Na odłączonym licencjonowanym stanowisku porównaj rzeczywiste peer ID z wykazem bez wywoływania podziału stosu na żywo.'
    ],
    expected: 'Gdy środkowe łącze nie działa, członkowie 2 i 3 nadal komunikują się przez 1. Usunięcie 1 w tym momencie nie pozostawia żadnego sprawnego łącza między nimi.',
    qa: [
      [
        'Czy zdrowy standby zapobiegnie każdej awarii VSF?',
        'Standby wspiera ciągłość płaszczyzny sterowania. Nie zapewni fizycznej łączności między odizolowanymi fragmentami ani nie przywróci urządzeń dostępowych podłączonych do zdemontowanego chassis.'
      ],
      [
        'Dlaczego należy zweryfikować numery członków (member numbers) po wymianie?',
        'Konfiguracja i automatyzacja często adresują interfejsy według pozycji członka. Dopasuj numer seryjny, slot, port na panelu przednim i docelową rolę przed włączeniem łączy użytkowników.'
      ]
    ]
  });

  // 18. cx-relay-scope
  reg('uk', 'cx-relay-scope', {
    title: 'DHCP helper на неправильному маршрутизованому інтерфейсі',
    overview: 'Helper належить інтерфейсу L3, який приймає початковий широкомовний запит клієнта. Копіювання рядка конфігурації зі старого комутатора на маршрутизований аплінк може залишити кожен новий запит адреси в межах локального широкомовного домену.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю · індексовані фрагменти CLI guide',
    recovery: 'Відновіть попередній набір helper на SVI. Вимкніть тестовий DHCP перед підключенням до робочої інфраструктури. Уникайте одночасного неузгодженого володіння шлюзом.',
    arch: [
      'Клієнт untagged VLAN 51 → CX SVI 10.51.0.1/24 → маршрутизований аплінк → лабораторний сервер 10.90.0.8. Сервер повинен знати маршрут до адреси relay.'
    ],
    symptom: 'Користувачі в другому VLAN отримують оренди DHCP, тоді як перша перенесена підмережа на новому комутаторі — ні.',
    cause: 'Перевірте VLAN доступу клієнта, активний SVI та прив’язку helper. Підтвердіть, що функція relay увімкнена для цієї версії та існує маршрут до сервера. Порівняйте зафіксовану адресу relay із вибором області на сервері та зворотним шляхом.',
    steps: [
      'Використайте ізольований VLAN 51 з активним портом доступу, робочим маршрутизованим транзитом і ввімкненим DHCP relay. Порівняйте захоплення трафіку на сервері без helper і з ним. Перевірте параметри DNS та default-router після отримання нової адреси.'
    ],
    expected: 'Пакет Discover, пересланий на сервер, ідентифікує relay для VLAN 51. Відповідний Offer повертається на комутатор до того, як клієнт прив’яже адресу.',
    qa: [
      [
        'Чому ping із самого комутатора до сервера DHCP може вводити в оману?',
        'Його адресою джерела може бути маршрутизований аплінк. Серверу все одно потрібен маршрут до клієнтської адреси relay і придатна область видачі адрес.'
      ],
      [
        'Як відрізнити блокування DHCP snooping від відсутнього relay?',
        'Шукайте завершений пересланий обмін на сервері та зворотний Offer на комутаторі. Якщо відповідь доходить до межі контролю, перевірте довірені (trusted) порти в бік сервера та лічильники відкинутих пакетів.'
      ]
    ]
  });
  reg('pl', 'cx-relay-scope', {
    title: 'DHCP helper na niewłaściwym interfejsie trasowanym',
    overview: 'Helper należy umieścić na interfejsie L3 odbierającym pierwotne rozgłoszenie klienta. Skopiowanie linii konfiguracji ze starszego przełącznika na trasowany uplink może pozostawić każde nowe żądanie adresu w lokalnej domenie rozgłoszeniowej.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model · indeksowane fragmenty CLI guide',
    recovery: 'Przywróć poprzedni zestaw helperów na SVI. Wyłącz testowy DHCP przed ponownym podłączeniem infrastruktury. Unikaj jednoczesnego, nieskoordynowanego utrzymywania bramy domyślnej.',
    arch: [
      'Klient untagged VLAN 51 → CX SVI 10.51.0.1/24 → trasowany uplink → serwer laboratoryjny 10.90.0.8. Serwer musi znać trasę do adresu relay.'
    ],
    symptom: 'Użytkownicy w drugim VLAN otrzymują dzierżawy, podczas gdy pierwsza zmigrowana podsieć na zamiennym przełączniku nie otrzymuje adresów.',
    cause: 'Sprawdź VLAN dostępowy klienta, aktywne SVI oraz przypisanie helpera. Potwierdź, że funkcja relay jest włączona w tym wydaniu i istnieje trasa do serwera. Porównaj obserwowany adres relay z doborem puli na serwerze i ścieżką powrotną.',
    steps: [
      'Użyj odizolowanego VLAN 51 z aktywnym portem dostępowym, działającym tranzytem trasowanym oraz włączonym DHCP relay. Porównaj przechwyty na serwerze przy pominiętym i obecnym helperze. Potwierdź opcje DNS i default-router po świeżym przydziale.'
    ],
    expected: 'Pakiet Discover przekazany do serwera wskazuje adres relay dla VLAN 51. Pasujący Offer wraca do przełącznika, zanim klient przypisze adres.',
    qa: [
      [
        'Dlaczego ping wysłany z przełącznika do serwera DHCP bywa mylący?',
        'Jego adresem źródłowym może być trasowany uplink. Serwer nadal potrzebuje trasy do adresu relay od strony klienta oraz użytecznej puli dzierżaw.'
      ],
      [
        'Jak odróżnić odrzucenie przez snooping od brakującego relay?',
        'Poszukaj pełnej przekazanej wymiany na serwerze oraz powracającego pakietu Offer na przełączniku. Jeśli odpowiedź dociera do granicy egzekwowania, sprawdź zaufane porty w stronę serwera oraz dowody odrzuceń.'
      ]
    ]
  });

  // 19. cx-ntp-vrf
  reg('uk', 'cx-ntp-vrf', {
    title: 'Відновлення синхронізації часу після ізоляції керування',
    overview: 'Наявність асоціації NTP не гарантує прийнятої синхронізації. Зміна VRF керування може відрізати джерела часу, тоді як адміністрування триватиме через інший шлях. Кореляція журналів і перевірка сертифікатів залежать від точного часу.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю · індексовані фрагменти CLI guide',
    recovery: 'Відновіть початкові довірені вузли NTP і VRF. Узгоджуйте будь-яке суттєве коригування годинника з власниками систем логування та ідентифікації, щоб уникнути неоднозначного порядку подій.',
    arch: [
      'Порт керування → mgmt VRF → лабораторне джерело часу 192.0.2.123. Маршрутизація in-band у default VRF навмисно незалежна.'
    ],
    symptom: 'Новий ACL керування дозволяє SSH, але мітки часу розходяться і події автентифікації неможливо узгодити.',
    cause: 'Перевірте налаштований NTP VRF, його маршрут і зворотний шлях. Перевірте політику для UDP 123 та обмеження на джерела на сервері. Порівняйте фактичний еталонний годинник із системним часом. Сама лише розбіжність відображення часового поясу не є дрейфом генератора.',
    steps: [
      'Використайте ізольовану out-of-band мережу та завідомо справний лабораторний NTP-сервер. Зафіксуйте стан до та після відновлення коректного VRF. Дочекайтеся кількох циклів опитування. Порівняйте мітку часу синтетичного входу на відправнику та отримувачі в UTC.'
    ],
    expected: 'Після збіжності обирається придатний peer, з’являється статус синхронізації, а зміщення залишається в межах лабораторного допуску. Самої лише мережевої доступності недостатньо.',
    qa: [
      [
        'Чому не варто спершу шукати причину в сертифікатах?',
        'Неправильний годинник може зробити кілька незалежних сертифікатів недійсними одночасно. Порівняйте довірений час UTC і вікна чинності перед перевипуском облікових даних.'
      ],
      [
        'Що робить резервні NTP-сервери неефективними?',
        'Вони можуть використовувати спільний шлюз, вищий еталонний годинник або список доступу. Перевіряйте незалежність залежностей і контролюйте якість peer так само, як і його доступність.'
      ]
    ]
  });
  reg('pl', 'cx-ntp-vrf', {
    title: 'Przywracanie synchronizacji zegara po odizolowaniu zarządzania',
    overview: 'Sama asocjacja NTP nie gwarantuje zaakceptowanej synchronizacji. Zmiana VRF zarządzania może odciąć źródła czasu, podczas gdy administracja działa nadal inną ścieżką. Korelacja logów i walidacja certyfikatów zależą od wiarygodnego czasu.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model · indeksowane fragmenty CLI guide',
    recovery: 'Przywróć pierwotne zaufane węzły NTP oraz VRF. Koordynuj każdą istotną korektę zegara z właścicielami systemów logowania i tożsamości, aby uniknąć niejednoznacznej kolejności zdarzeń.',
    arch: [
      'Port zarządzania → mgmt VRF → laboratoryjne źródło czasu 192.0.2.123. Domyślne trasowanie in-band jest celowo niezależne.'
    ],
    symptom: 'Nowy ACL zarządzania przepuszcza SSH, ale znaczniki czasu się rozjeżdżają i nie można powiązać zdarzeń uwierzytelniania.',
    cause: 'Sprawdź skonfigurowany VRF dla NTP, jego trasę oraz ścieżkę powrotną. Zweryfikuj politykę dla UDP 123 i ewentualne ograniczenia adresów źródłowych po stronie serwera. Porównaj rzeczywisty zegar referencyjny z czasem systemowym. Sama różnica strefy czasowej w wyświetlaniu nie oznacza dryfu oscylatora.',
    steps: [
      'Użyj odizolowanej sieci out-of-band oraz znanego sprawnego serwera NTP w laboratorium. Zapisz stan przed przywróceniem właściwego VRF i po nim. Odczekaj kilka cykli odpytywania. Porównaj znacznik czasu syntetycznego logowania z odbiornikiem w UTC.'
    ],
    expected: 'Po zbieżności zostaje wybrany użyteczny peer, pojawia się stan zsynchronizowany, a odchylenie mieści się w tolerancji laboratoryjnej. Sama osiągalność nie wystarcza.',
    qa: [
      [
        'Dlaczego należy unikać rozpoczynania diagnostyki od certyfikatów?',
        'Błędny zegar może sprawić, że wiele niezależnych certyfikatów wygląda na nieważne. Porównaj zaufany czas UTC oraz okna ważności przed ponownym wystawieniem poświadczeń.'
      ],
      [
        'Co sprawia, że redundantne serwery NTP stają się nieskuteczne?',
        'Mogą współdzielić bramę, nadrzędny zegar lub listę dostępu. Weryfikuj niezależność zależności i monitoruj jakość peerów równie uważnie jak ich dostępność.'
      ]
    ]
  });

  // 20. cx-mac-location
  reg('uk', 'cx-mac-location', {
    title: 'Пошук кінцевої точки під час міграції комутаторного шафи з Cisco на CX',
    overview: 'Вивчена MAC-адреса вказує на вхідний інтерфейс останнього відповідного кадру джерела в межах одного VLAN. Запис на ядрі часто вказує лише на аплінк. Точне визначення порту вимагає простежити шлях форвардингу до межі доступу.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю · індексовані фрагменти CLI guide',
    recovery: 'Зберігайте початкове зіставлення портів до підтвердження актуальними спостереженнями. Відновіть попереднє призначення voice і data VLAN, якщо перенесений хост втрачає один із сервісів.',
    arch: [
      'Ядро CX lag10 → комутатор доступу CX 1/1/49 → телефон на 1/1/12 → робоча станція. Voice VLAN 31 і data VLAN 41 ділять кінцевий кабель.'
    ],
    symptom: 'Інструмент інвентаризації позначає дублікати кінцевих точок після перенумерації портів і пропонує видалити voice VLAN.',
    cause: 'Нормалізуйте формати адрес і зіставте комутатор, VLAN, порт і час спостереження. Пройдіть за бандлом до низхідного рівня доступу. Порівняйте свідчення LLDP і сесій. Розрізняйте дві кінцеві точки за телефоном і переміщення одного MAC між аплінками.',
    steps: [
      'Створіть макет у вигляді робочого аркуша. Підставте новий периферійний інтерфейс і збережіть стару мітку часу. Спроєктуйте правило звірки, яке відмовляється діяти на застарілих даних. Згенеруйте авторизований ping кінцевої точки на стенді й повторно зніміть таблиці.'
    ],
    expected: 'Телефон і робоча станція зводяться до одного фізичного порту доступу в різних VLAN. Ядро вказує на агрегований бандл, а не на саму кінцеву точку.',
    qa: [
      [
        'Чому самого лише запису ARP недостатньо для визначення настінної розетки?',
        'ARP зіставляє IP із канальною адресою в контексті маршрутизації. Таблиця комутації дає напрямок, а фізична інвентаризація пов’язує інтерфейс доступу з розеткою.'
      ],
      [
        'Як поводитися з тихим датчиком, відсутнім у таблиці MAC?',
        'Підтвердьте стан лінку, пасивні спостереження та попередні дані разом із власником активу. Уникайте припущення про списання лише тому, що запис застарів за таймером.'
      ]
    ]
  });
  reg('pl', 'cx-mac-location', {
    title: 'Lokalizowanie punktu końcowego podczas migracji szafy z Cisco na CX',
    overview: 'Nauczony adres MAC wskazuje interfejs wejściowy ostatniej istotnej ramki źródłowej w obrębie jednego VLAN. Wpis na rdzeniu często wskazuje jedynie łącze uplink. Ustalenie konkretnego portu wymaga prześledzenia ścieżki przekazywania aż do krawędzi dostępu.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model · indeksowane fragmenty CLI guide',
    recovery: 'Zachowaj pierwotne mapowanie portów do czasu potwierdzenia bieżącymi obserwacjami. Przywróć wcześniejsze przypisanie voice i data VLAN, jeśli zmigrowany punkt końcowy traci którąś z usług.',
    arch: [
      'Rdzeń CX lag10 → dostęp CX 1/1/49 → telefon na 1/1/12 → stacja robocza. Voice VLAN 31 i data VLAN 41 współdzielą końcowy kabel.'
    ],
    symptom: 'Narzędzie inwentaryzacyjne zgłasza duplikaty punktów końcowych po zmianie numeracji portów i proponuje usunięcie voice VLAN.',
    cause: 'Ujednolić formaty adresów i skoreluj przełącznik, VLAN, port oraz czas obserwacji. Prześledź grupę łączy w dół do krawędzi dostępu. Porównaj dane LLDP i sesji. Odróżnij dwa punkty końcowe za telefonem od pojedynczego adresu MAC przemieszczającego się między uplinkami.',
    steps: [
      'Utwórz makietę jako arkusz roboczy. Podstaw nowy interfejs brzegowy i zachowaj stary znacznik czasu. Zaprojektuj regułę uzgadniania, która odrzuca działanie na nieaktualnych danych. Wygeneruj autoryzowany ping punktu końcowego na stanowisku i pobierz dane ponownie.'
    ],
    expected: 'Telefon i stacja robocza wskazują ten sam fizyczny port dostępowy w osobnych sieciach VLAN. Rdzeń kieruje na grupę łączy, a nie bezpośrednio na punkt końcowy.',
    qa: [
      [
        'Dlaczego sam wpis ARP nie wystarcza do zlokalizowania gniazda ściennego?',
        'ARP mapuje IP na adres warstwy łącza w kontekście trasowania. Tablica przełączania wskazuje kierunek, a ewidencja fizyczna wiąże interfejs krawędziowy z gniazdem.'
      ],
      [
        'Jak postępować z cichym czujnikiem nieobecnym w tablicy MAC?',
        'Potwierdź stan łącza, obserwacje pasywne i wcześniejsze dowody u właściciela zasobu. Unikaj zakładania wycofania z eksploatacji wyłącznie dlatego, że wpis wygasł.'
      ]
    ]
  });

  // 21. cx-lacp-partner
  reg('uk', 'cx-lacp-partner', {
    title: 'Розшифрування розбіжних ідентифікаторів партнера LACP',
    overview: 'Два лінки з фізичною несучою (carrier) після перекомутації можуть потрапити на непов’язані комутатори. LACP розкриває system ID і key партнера до того, як інженер ризикне примусово ввімкнути статичну агрегацію. Перевірте узгодження та прапорці форвардингу для кожного учасника.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю',
    recovery: 'Відновіть планову кабельну комутацію та збережену конфігурацію портів, тримаючи резервні лінки ізольованими до підтвердження членства в бандлі. Уникайте примусової статичної агрегації між незалежними вузлами.',
    arch: [
      'Порти доступу 1/1/1 і 1/1/2 → планова система агрегації X. Макет несправності спрямовує другого учасника на незалежну систему Y.'
    ],
    symptom: 'Після перенесення на патч-панелі трафік передає лише один лінк. Обидва трансивери показують наявність сигналу (carrier).',
    cause: 'Порівняйте partner system ID та операційні ключі (keys) із планом агрегації. Якщо ID різняться, перевірте фізичне призначення і чи віддалена пара легітимно представляє одну логічну систему. Якщо ID збігаються, але ключі різні — перевірте склад агрегата на віддаленому боці.',
    steps: [
      'Використайте вільні ізольовані порти із сумісним висхідним агрегатом. Зафіксуйте нормального партнера. Змоделюйте ситуацію, де другий лінк повідомляє інший system ID, і класифікуйте несправність перед розглядом змін VLAN.'
    ],
    expected: 'Справні учасники визначають очікуваного спільного партнера та сумісний ключ. На портах, що передають трафік, мають відображатися стани InSync, Collecting та Distributing.',
    qa: [
      [
        'Чому різні фізичні шасі можуть легітимно мати однаковий partner ID?',
        'Підтримувана multichassis-архітектура може представляти одну логічну систему LACP. Перевірте справність вузлів та узгодженість конфігурації, перш ніж вважати спільний ідентифікатор доказом відмовостійкості.'
      ],
      [
        'Що робити, якщо обидва порти перебувають у стані Distributing, але один VLAN не працює?',
        'LACP перевіряє лише об’єднання в бандл. Перевірте дозволені VLAN, native-тегування та стан spanning-tree на логічному інтерфейсі й віддалених вузлах.'
      ]
    ]
  });
  reg('pl', 'cx-lacp-partner', {
    title: 'Rozszyfrowanie niezgodnych tożsamości partnera LACP',
    overview: 'Dwa łącza z sygnałem nośnym (carrier) mogą trafić po przepięciu na niepowiązane ze sobą przełączniki. LACP ujawnia system ID i klucz partnera, zanim inżynier zaryzykuje wymuszenie agregacji statycznej. Sprawdź zgodność i flagi przekazywania dla każdego członka.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model',
    recovery: 'Przywróć docelowe okablowanie i zapisaną konfigurację portów, utrzymując nadmiarowe łącza odizolowane do momentu weryfikacji członkostwa. Unikaj wymuszania agregacji statycznej między niezależnymi węzłami.',
    arch: [
      'Porty brzegowe 1/1/1 i 1/1/2 → planowany system agregacji X. Makieta usterki kieruje drugiego członka do niezależnego systemu Y.'
    ],
    symptom: 'Po zmianie na panelu krosowniczym ruch przekazuje tylko jedno łącze. Oba transceivery wykazują sygnał nośny.',
    cause: 'Porównaj partner system ID oraz klucze operacyjne (keys) z planem agregacji. Jeśli identyfikatory się różnią, sprawdź fizyczne zakończenie i czy zdalna para legalnie prezentuje jeden system logiczny. Jeśli ID są zgodne, lecz klucze różne, sprawdź przynależność agregatu po stronie zdalnej.',
    steps: [
      'Użyj zapasowych odizolowanych portów ze zgodnym agregatem w górę sieci. Zapisz prawidłowego partnera. Zamodeluj sytuację, w której drugie łącze zgłasza inny system ID, i zaklasyfikuj usterkę przed rozważaniem zmian VLAN.'
    ],
    expected: 'Sprawni członkowie wskazują oczekiwanego wspólnego partnera i zgodny klucz. Na portach przekazujących ruch powinny widnieć stany InSync, Collecting oraz Distributing.',
    qa: [
      [
        'Dlaczego różne fizyczne chassis mogą legalnie współdzielić ten sam partner ID?',
        'Obsługiwany projekt multichassis może prezentować jeden logiczny system LACP. Zweryfikuj kondycję węzłów i spójność konfiguracji, zanim uznasz wspólną tożsamość za dowód odporności.'
      ],
      [
        'Co zrobić, jeśli oba porty są w stanie Distributing, a mimo to jeden VLAN nie działa?',
        'LACP weryfikuje jedynie samo łączenie w grupę. Sprawdź dozwolone sieci VLAN, tagowanie native oraz stan spanning-tree na interfejsie logicznym i po stronie zdalnej.'
      ]
    ]
  });

  // 22. cx-stp-inconsistent
  reg('uk', 'cx-stp-inconsistent', {
    title: 'Розслідування живого лінку, виключеного протоколом spanning tree',
    overview: 'Наявність несучої на фізичному рівні, придатність у протоколі та форвардинг у межах конкретного інстансу — це різні речі. Захищений лінк може бути навмисно заблокований від передавання трафіку після порушення топології. Вимкнення захисту здатне перетворити локалізований інцидент на петлю.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю · індексовані фрагменти CLI guide',
    recovery: 'Відновіть налаштування постачальника та збережіть контракт захисту. Ізолюйте незадокументований другий комутатор до перевірки його топології.',
    arch: [
      'Корінь розподілу → захищена межа → комутатор підрядника. Другий шлях може переносити трафік лише для частини VLAN.'
    ],
    symptom: 'Постачальник замінює комутатор і втрачає доступ попри справну оптику та коректний перелік VLAN.',
    cause: 'Порівняйте bridge ID у зачепленому інстансі. Визначте, яка саме умова захисту спрацювала, замість припущення про звичайне блокування альтернативного шляху. Перевірте, чи є BPDU неочікуваними, пріоритетнішими (superior) або відсутніми. Узгодьте планове розміщення root bridge з обома власниками.',
    steps: [
      'На папері обчисліть бажаний root bridge до та після зміни з боку постачальника. Відпрацюйте виправлений пріоритет постачальника в ізольованій топології. Дочекайтеся повторної збіжності й перевірте узгоджений root і зв’язність хостів.'
    ],
    expected: 'Фізичний інтерфейс залишається в стані up. Пріоритетніші відомості (superior BPDU) від підрядника можуть спричинити root inconsistency на захищеному порту. Перевірте інстанс і роль у фактичному виводі.',
    qa: [
      [
        'Чому на тому самому транку один сервіс може продовжувати працювати?',
        'Різні інстанси можуть мати відмінні шляхи форвардингу. Перевірте зіставлення VLAN з інстансами та точну область дії стану неузгодженості.'
      ],
      [
        'Чи завжди стан inconsistent свідчить про проблему вибору root bridge?',
        'Ні. Прочитайте вказану причину стану й порівняйте фактичну поведінку BPDU. Відсутність очікуваних BPDU та отримання superior BPDU вимагають різних дій з відновлення.'
      ]
    ]
  });
  reg('pl', 'cx-stp-inconsistent', {
    title: 'Badanie aktywnego łącza wykluczonego przez spanning tree',
    overview: 'Sygnał nośny, kwalifikowalność protokołowa oraz przekazywanie w obrębie instancji to odrębne pojęcia. Chronione łącze może zostać celowo powstrzymane przed przekazywaniem po naruszeniu topologii. Wyłączenie mechanizmu ochronnego może zamienić odizolowany incydent w pętlę.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model · indeksowane fragmenty CLI guide',
    recovery: 'Przywróć ustawienia dostawcy i zachowaj kontrakt ochrony. Odizoluj nieudokumentowany drugi most do czasu przeglądu jego topologii.',
    arch: [
      'Root warstwy dystrybucji → chroniona granica → przełącznik wykonawcy. Druga ścieżka może przenosić ruch tylko dla części VLAN.'
    ],
    symptom: 'Dostawca wymienia przełącznik i traci dostęp mimo sprawnej optyki oraz poprawnej przynależności VLAN.',
    cause: 'Porównaj bridge ID w dotkniętej instancji. Określ, który warunek ochrony jest sygnalizowany, zamiast zakładać zwykłe blokowanie alternatywne. Sprawdź, czy ramki BPDU są nieoczekiwane, nadrzędne (superior) czy brakujące. Zweryfikuj zamierzone umiejscowienie root z oboma właścicielami.',
    steps: [
      'Na papierze wyznacz preferowany root przed zmianą u dostawcy i po niej. Przećwicz skorygowany priorytet dostawcy w odizolowanej topologii. Poczekaj na ponowną zbieżność i zweryfikuj uzgodniony root oraz łączność hostów.'
    ],
    expected: 'Interfejs fizyczny pozostaje w stanie up. Nadrzędne informacje od wykonawcy mogą wywołać root inconsistency na chronionym porcie. Zweryfikuj instancję i rolę w rzeczywistym wyniku poleceń.',
    qa: [
      [
        'Dlaczego na tym samym łączu trunk jedna usługa może przetrwać?',
        'Różne instancje mogą mieć odmienne ścieżki przekazywania. Zweryfikuj mapowanie VLAN do instancji oraz dokładny zakres niespójności.'
      ],
      [
        'Czy stan inconsistent zawsze oznacza problem wyboru root bridge?',
        'Nie. Odczytaj sygnalizowany warunek i porównaj rzeczywiste zachowanie BPDU. Brak oczekiwanych BPDU oraz odbiór informacji nadrzędnych wymagają różnych działań naprawczych.'
      ]
    ]
  });

  // 23. cx-poe-headroom
  reg('uk', 'cx-poe-headroom', {
    title: 'Розслідування періодичного обмеження функцій AP через живлення',
    overview: 'AP може встановити зв’язок із системою керування за меншої потужності, ніж потрібно для повної роботи радіомодулів і периферії. Необхідно перевіряти загальний резерв комутатора, можливості порту, кабельну трасу та узгоджену потужність.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю',
    recovery: 'Відкладіть підключення додаткового навантаження та відновіть затверджені профілі портів. Уникайте зниження пріоритету робочих кінцевих точок без узгодження з власником сервісу.',
    arch: [
      '6200 із підтримкою PoE → мідний канал → AP. Контролер повідомляє про обмежений режим роботи, тоді як Ethernet залишається в стані up.'
    ],
    symptom: 'Новіші AP втрачають частину функцій під час холодного старту комутаторної шафи, хоча під час поетапного монтажу всі пристрої виглядали справними.',
    cause: 'Порівняйте налаштований метод виділення бюджету, клас на порту та фактичні події відмови або обмеження живлення. Перевірте довжину кабелю й цілісність пар, узгодження LLDP і потужність, яку фіксує сам AP. Оцінюйте одночасність холодного старту, а не лише стале споживання у ватах.',
    steps: [
      'Змоделюйте холодний старт за допомогою макета. На виділеному стенді порівняйте завідомо справний короткий кабель і підтримуваний AP. Зафіксуйте виділену потужність та стан радіомодулів. Оберіть альтернативну шафу з достатнім запасом бюджету.'
    ],
    expected: 'Поточний виділений бюджет 348 W. Невикористаний залишок 22 W. Додавання обох AP вимагає загалом 398 W, що перевищує припущений бюджет на 28 W ще до врахування резерву.',
    qa: [
      [
        'Чи може AP споживати менше, ніж йому виділено, поки комутатор відмовляє іншому пристрою?',
        'Так. Метод бюджетування може резервувати більше потужності, ніж становить миттєве споживання. Окремо порівнюйте зарезервовану ємність і реальний відбір потужності.'
      ],
      [
        'Як живлення впливає на діагностику бездротової мережі?',
        'Обмежений за живленням AP може змінювати доступність або продуктивність радіоінтерфейсів. Звірте стан живлення на контролері, перш ніж змінювати канали або додавати інфраструктуру.'
      ]
    ]
  });
  reg('pl', 'cx-poe-headroom', {
    title: 'Badanie okresowego ograniczania funkcji AP przez budżet PoE',
    overview: 'AP może nawiązać łączność zarządzania przy mniejszej mocy, niż wymaga pełne obciążenie jego modułów radiowych i peryferiów. Należy sprawdzić rezerwę całego przełącznika, możliwości portu, okablowanie oraz wynegocjowane zasilanie.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model',
    recovery: 'Odłóż dodatkowe obciążenie i przywróć zatwierdzone profile portów. Unikaj obniżania priorytetu działających punktów końcowych bez przeglądu z właścicielem usługi.',
    arch: [
      'Przełącznik 6200 z PoE → tor miedziany → AP. Kontroler zgłasza ograniczoną pracę, podczas gdy Ethernet pozostaje podniesiony.'
    ],
    symptom: 'Najnowsze AP tracą funkcje podczas zimnego startu szafy, choć w trakcie etapowej instalacji wszystkie urządzenia wyglądały na sprawne.',
    cause: 'Porównaj skonfigurowaną metodę alokacji, klasę portu oraz rzeczywiste zdarzenia odmowy lub ograniczenia zasilania. Sprawdź długość kabla i ciągłość par, negocjację LLDP oraz moc raportowaną przez AP. Mierz jednoczesność zimnego startu zamiast samej mocy w stanie ustalonym.',
    steps: [
      'Zamodeluj zimny start na podstawie makiety. Na dedykowanym stanowisku porównaj znany sprawny krótki kabel i obsługiwany AP. Zapisz raportowany przydział oraz stan radia. Wybierz alternatywną szafę z wystarczającą rezerwą mocy.'
    ],
    expected: 'Obecny przydział wynosi 348 W. Niewykorzystany budżet to 22 W. Dodanie obu AP wymaga łącznie 398 W, przekraczając założony budżet o 28 W jeszcze przed uwzględnieniem rezerwy.',
    qa: [
      [
        'Czy AP może pobierać mniej niż jego przydział, podczas gdy przełącznik odmawia zasilania innemu urządzeniu?',
        'Tak. Metoda budżetowania może rezerwować więcej niż wynosi chwilowy pobór. Oddzielnie porównuj pojemność zarezerwowaną oraz rzeczywisty pobór.'
      ],
      [
        'Jak zasilanie wpływa na diagnostykę sieci bezprzewodowej?',
        'Ograniczony zasilaniem AP może zmieniać dostępność lub wydajność modułów radiowych. Skoreluj stan zasilania w kontrolerze przed zmianą kanałów lub dokładaniem infrastruktury.'
      ]
    ]
  });

  // 24. cx-optic-thresholds
  reg('uk', 'cx-optic-thresholds', {
    title: 'Розрізнення непідтримуваного моніторингу та деградуючої оптики',
    overview: 'Порожній оптичний показник — це відсутність свідчень. Доступність діагностики залежить від підтримки модулем. Окрема лінія (lane) або напрямок можуть деградувати, поки агрегований стан лінку залишається up.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю',
    recovery: 'Відновіть початкові сертифіковані модулі та патч-тракт у межах затвердженого вікна робіт. Повторно виміряйте обидва напрямки й зафіксуйте дельти помилок.',
    arch: [
      'Передавач комутатора A −2 dBm → оптоволоконний тракт → приймач комутатора B −9 dBm. Зворотний напрямок: B передає −3 dBm → A приймає −5 dBm.'
    ],
    symptom: 'Після переходу на оптику іншого вендора один бік більше не показує DOM, а кількість виправлених помилок зростає.',
    cause: 'Перевірте, що модуль підтримує діагностику, а платформа його приймає. Зіставте лінію (lane), довжину хвилі, мітку часу й напрямок. Порівнюйте лічильники як дельти. Заплануйте заміну на завідомо справний модуль і каліброване вимірювання втрат, якщо показання залишаються суперечливими.',
    steps: [
      'Обчисліть втрати в обох напрямках. Замініть показник приймання B на недоступний і поясніть, які висновки все ще можна зробити. Підготуйте послідовність змін, у якій за один тест змінюється лише один оптичний модуль або компонент патч-тракту.'
    ],
    expected: 'Оцінене згасання A→B становить 7 dB проти 2 dB для B→A. На боці B усе ще залишається 3 dB до прикладної нижньої межі. Відсутність порогового аварійного сигналу не пояснює зайві 5 dB.',
    qa: [
      [
        'Чому непідтримуваний оптичний модуль усе одно може пропускати трафік?',
        'Базова електрична й оптична сумісність може працювати без повної діагностики на платформі чи підтримки вендора. Фіксуйте це обмеження під час приймання сервісу.'
      ],
      [
        'Чи знімає справний поріг приймання підозру з фізичного тракту?',
        'Ні. Порівнюйте історичний запас потужності, динаміку помилок і рівні передачі на сусідньому боці. Велике відхилення варте розслідування ще до спрацювання жорсткого аварійного порога.'
      ]
    ]
  });
  reg('pl', 'cx-optic-thresholds', {
    title: 'Odróżnianie nieobsługiwanego monitoringu od uszkodzonej wkładki optycznej',
    overview: 'Pusty odczyt optyczny oznacza brak dowodu. Dostępność diagnostyki zależy od obsługi przez moduł. Konkretny tor (lane) lub kierunek może ulegać awarii, podczas gdy zagregowany stan łącza pozostaje podniesiony.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model',
    recovery: 'Przywróć pierwotne kwalifikowane moduły oraz tor krosowania w zatwierdzonym oknie serwisowym. Zmierz ponownie oba kierunki i zapisz przyrosty błędów.',
    arch: [
      'Nadawanie przełącznika A −2 dBm → tor światłowodowy → odbiór przełącznika B −9 dBm. Kierunek powrotny: B nadaje −3 dBm → A odbiera −5 dBm.'
    ],
    symptom: 'Po przejściu na wkładkę innego producenta jedna strona przestaje raportować DOM, a liczba skorygowanych błędów rośnie.',
    cause: 'Potwierdź, że moduł obsługuje diagnostykę i platforma go akceptuje. Dopasuj tor, długość fali, znacznik czasu oraz kierunek. Porównuj liczniki jako przyrosty (delty). Zaplanuj podmianę na znany sprawny moduł i skalibrowany pomiar tłumienia, jeśli odczyty pozostają niespójne.',
    steps: [
      'Oblicz oba tłumienia. Zastąp odbiór B wartością niedostępną i wyjaśnij, co nadal można wywnioskować. Przygotuj sekwencję zmian, w której podczas jednego testu modyfikuje się tylko jedną wkładkę lub element toru krosowego.'
    ],
    expected: 'Szacowane tłumienie A→B wynosi 7 dB wobec 2 dB dla B→A. B ma nadal 3 dB zapasu do przykładowego dolnego limitu. Brak alarmu progowego nie wyjaśnia dodatkowych 5 dB.',
    qa: [
      [
        'Dlaczego nieobsługiwany moduł optyczny może nadal przenosić ruch?',
        'Podstawowa interoperacyjność elektryczna i optyczna może istnieć bez pełnej diagnostyki platformy lub wsparcia producenta. Odnotuj to ograniczenie podczas odbioru usługi.'
      ],
      [
        'Czy prawidłowy próg odbioru wyklucza usterkę ścieżki fizycznej?',
        'Nie. Porównuj historyczny margines, trendy błędów oraz odczyty nadawania po stronie partnera. Duże odchylenie może wymagać analizy przed wystąpieniem twardego alarmu.'
      ]
    ]
  });

  // 25. cx-ospf-peer
  reg('uk', 'cx-ospf-peer', {
    title: 'Інтерпретація сусідів OSPF під час міграції на routed-access',
    overview: 'Широкомовний сегмент обирає DR і BDR. Два інші маршрутизатори можуть цілком легітимно залишатися в стані 2-Way. Перевірка стану, яка вимагає Full із кожним виявленим сусідом, здатна породжувати хибні інцидентні сповіщення.',
    scope: 'AOS-CX 10.13 · серія 6200 · перевірте підтримку функцій моделлю · індексовані фрагменти CLI guide',
    recovery: 'Відновіть початкові параметри участі у виборах та таймери в ізольованій лабораторії. Підтвердіть ролі сусідів після збіжності без примусового переривчастого перезапуску процесу.',
    arch: [
      'Area 0 broadcast VLAN 90 із чотирма маршрутизаторами. R1 DR, R2 BDR, R3 і R4 DROther. R3 — спостережуваний комутатор CX.'
    ],
    symptom: 'Скрипт перевірки стану повідомляє про деградацію маршрутизації після додавання четвертого маршрутизатора, хоча доступність застосунків не змінилася.',
    cause: 'Визначте тип мережі, локальну роль і ролі сусідів. Відокремлюйте стабільний стан 2-Way від повторних переходів ExStart або Exchange. Там, де потрібен стан Full, перевіряйте MTU, router ID, обмін базою даних (DBD) і скидання сусідств.',
    steps: [
      'Побудуйте матрицю очікуваних станів для всіх шести пар і порівняйте з R3. Змоделюйте втрату DR і підвищення BDR до DR. Поясніть, чому решти кандидатів із правом участі у виборах може бути недостатньо для обрання нового резервного маршрутизатора.'
    ],
    expected: 'R3 має показувати Full із R1 і R2 та 2-Way із R4. Підтвердіть наявність відомого віддаленого префікса як окремий результат перевірки.',
    qa: [
      [
        'Чи завжди маршрутизатор із високим пріоритетом, що повернувся в мережу, витісняє (preempt) нового DR?',
        'Вибори DR в OSPF у робочій широкомовній мережі є непреемптивними (nonpreemptive). Оцінюйте приймання за фактичними стабільними ролями та вимогами дизайну.'
      ],
      [
        'Як має змінитися правило моніторингу на лінку point-to-point?',
        'Два придатні сусіди повинні встановлювати сусідство Full. У цьому разі немає виборів DR у широкомовному сегменті, які б виправдовували постійний стан 2-Way.'
      ]
    ]
  });
  reg('pl', 'cx-ospf-peer', {
    title: 'Interpretacja sąsiedztw OSPF podczas migracji do routed-access',
    overview: 'Segment rozgłoszeniowy wybiera DR i BDR. Dwa pozostałe routery mogą całkowicie poprawnie pozostawać w stanie 2-Way. Reguła kontroli wymagająca stanu Full z każdym wykrytym sąsiadem może generować fałszywe alarmy incydentowe.',
    scope: 'AOS-CX 10.13 · seria 6200 · zweryfikuj obsługę funkcji przez model · indeksowane fragmenty CLI guide',
    recovery: 'Przywróć pierwotne ustawienia kwalifikacji oraz timery w odizolowanym laboratorium. Potwierdź role sąsiadów po uzyskaniu zbieżności bez wymuszania zakłócającego restartu procesu.',
    arch: [
      'Area 0 broadcast VLAN 90 z czterema routerami. R1 DR, R2 BDR, R3 i R4 DROther. R3 to obserwowany przełącznik CX.'
    ],
    symptom: 'Skrypt kontrolny zgłasza degradację trasowania po dodaniu czwartego routera, mimo że osiągalność aplikacji pozostaje bez zmian.',
    cause: 'Określ typ sieci, rolę lokalną oraz role sąsiadów. Oddziel stabilną relację 2-Way od powtarzających się przejść ExStart lub Exchange. Tam, gdzie wymagany jest stan Full, zbadaj MTU, router ID, wymianę bazy danych oraz resety sąsiedztw.',
    steps: [
      'Zbuduj macierz oczekiwanych stanów dla wszystkich sześciu par i porównaj ją z R3. Zamodeluj utratę DR oraz awans BDR. Wskaż, dlaczego pozostali uprawnieni kandydaci mogą nie wystarczyć do wyboru kolejnego routera zapasowego.'
    ],
    expected: 'R3 powinien raportować Full z R1 i R2 oraz 2-Way z R4. Zweryfikuj znany zdalny prefiks jako osobny wynik testu.',
    qa: [
      [
        'Czy powracający router o wysokim priorytecie zawsze wywłaszczy (preempt) nowego DR?',
        'Wybór DR w OSPF w działającej sieci rozgłoszeniowej jest niewywłaszczający (nonpreemptive). Odbiór opieraj na rzeczywistych stabilnych rolach i wymaganiach projektu.'
      ],
      [
        'Jak powinna zmienić się reguła monitoringu na łączu point-to-point?',
        'Dwóch uprawnionych sąsiadów powinno ustanowić pełną relację Full. Nie ma tam wyboru DR w sieci rozgłoszeniowej uzasadniającego trwały stan 2-Way.'
      ]
    ]
  });
})();
