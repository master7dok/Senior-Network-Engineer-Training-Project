// Deep Ukrainian (uk) and Polish (pl) localization overlays for:
// - All 40 PHASE_CASES.slice(8) cross-vendor production incident investigations
// - All 9 ENGINEERING_ROLES senior & principal interview role tracks
// - phaseIncidentUi & engineeringRolesUi section labels
// Preserves canonical CLI commands, config stanzas, simulated evidence outputs, protocol acronyms, and questionOriginal in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };
  root.uk.phaseCases ??= {};
  root.pl.phaseCases ??= {};
  root.uk.phaseCasesByTitle ??= {};
  root.pl.phaseCasesByTitle ??= {};
  root.uk.engineeringRoles ??= {};
  root.pl.engineeringRoles ??= {};

  const phaseIncidentUi = {
    en: {
      tocLabel: 'Production Incidents ({count})',
      sectionHeading: '🔬 Cross-Vendor Production Incident Investigation ({count})',
      platform: 'Platform',
      status: 'Status',
      risk: 'Operational Risk:',
      businessImpact: 'Business Impact:',
      topology: 'Topology:',
      symptoms: 'Initial Symptoms:',
      configOutput: 'Configuration & Scope',
      evidenceOutput: 'Representative Command Output (Simulated Evidence)',
      packetFlow: 'Packet Flow:',
      hypotheses: 'Competing Hypotheses:',
      workflow: 'Investigation Workflow:',
      revealSummary: 'Reveal Root Cause, Corrective Action, Rollback, Validation & Interview Follow-Up',
      investigateBadge: 'Investigate First',
      rootCause: 'Root Cause:',
      fix: 'Corrective Action:',
      rollback: 'Rollback Plan:',
      validate: 'Service Restoration Validation:',
      prevent: 'Preventive Measures:',
      followupQuestions: 'Interview Follow-Up Questions:',
      officialRef: '📄 Official Reference ↗'
    },
    uk: {
      tocLabel: 'Продакшн-інциденти ({count})',
      sectionHeading: '🔬 Крос-вендорне розслідування продакшн-інцидентів ({count})',
      platform: 'Платформа',
      status: 'Статус',
      risk: 'Операційний ризик:',
      businessImpact: 'Вплив на бізнес:',
      topology: 'Топологія:',
      symptoms: 'Початкові симптоми:',
      configOutput: 'Конфігурація та межі моделі',
      evidenceOutput: 'Репрезентативний вивід команд (Simulated Evidence)',
      packetFlow: 'Проходження пакетів:',
      hypotheses: 'Конкурентні гіпотези:',
      workflow: 'Порядок розслідування:',
      revealSummary: 'Показати першопричину, виправлення, план відкату, верифікацію та питання співбесіди',
      investigateBadge: 'Спершу дослідіть',
      rootCause: 'Першопричина:',
      fix: 'Коригувальна дія:',
      rollback: 'План відкату:',
      validate: 'Перевірка відновлення сервісу:',
      prevent: 'Запобіжні заходи:',
      followupQuestions: 'Додаткові питання для співбесіди:',
      officialRef: '📄 Офіційна документація ↗'
    },
    pl: {
      tocLabel: 'Incydenty produkcyjne ({count})',
      sectionHeading: '🔬 Międzyplatformowa analiza incydentów produkcyjnych ({count})',
      platform: 'Platforma',
      status: 'Status',
      risk: 'Ryzyko operacyjne:',
      businessImpact: 'Wpływ na biznes:',
      topology: 'Topologia:',
      symptoms: 'Początkowe objawy:',
      configOutput: 'Konfiguracja i zakres modelu',
      evidenceOutput: 'Reprezentatywny wynik poleceń (Simulated Evidence)',
      packetFlow: 'Przepływ pakietów:',
      hypotheses: 'Konkurencyjne hipotezy:',
      workflow: 'Przebieg dochodzenia:',
      revealSummary: 'Odsłoń przyczynę źródłową, działania naprawcze, rollback, walidację i pytania rekrutacyjne',
      investigateBadge: 'Najpierw zbadaj',
      rootCause: 'Przyczyna źródłowa:',
      fix: 'Działanie naprawcze:',
      rollback: 'Plan wycofania (Rollback):',
      validate: 'Walidacja przywrócenia usługi:',
      prevent: 'Działania zapobiegawcze:',
      followupQuestions: 'Dodatkowe pytania rekrutacyjne:',
      officialRef: '📄 Oficjalna dokumentacja ↗'
    }
  };

  const engineeringRolesUi = {
    en: {
      heading: 'Role-Based Senior & Principal Interview Tracks ({count})',
      intro: 'Structured oral rehearsal scenarios across senior infrastructure, security, automation, and architecture tracks. Attempt your 30-second executive summary before revealing the model response and scoring rubric.',
      scenarioLabel: 'Scenario:',
      englishPromptLabel: 'Original English Prompt:',
      translatedPromptLabel: 'Translated Scenario:',
      revealSummary: 'Reveal Model Answer, Worked Example & Scoring Criteria',
      shortAnswer: 'Short Interview Answer:',
      expandedAnswer: 'Expanded Technical Reasoning:',
      example: 'Worked Example:',
      followup: 'Panel Follow-Ups:',
      criteria: 'Scoring Criteria:'
    },
    uk: {
      heading: 'Рольові треки співбесід рівня Senior і Principal ({count})',
      intro: 'Структуровані сценарії усної підготовки для старших напрямів інфраструктури, безпеки, автоматизації та архітектури. Спершу сформулюйте власне 30-секундне резюме, перш ніж відкривати зразкову відповідь і критерії оцінювання.',
      scenarioLabel: 'Сценарій:',
      englishPromptLabel: 'Оригінальне формулювання англійською (English Prompt):',
      translatedPromptLabel: 'Переклад сценарію українською:',
      revealSummary: 'Показати зразкову відповідь, розібраний приклад і критерії оцінювання',
      shortAnswer: 'Коротка відповідь на співбесіді:',
      expandedAnswer: 'Розгорнута технічна аргументація:',
      example: 'Практичний приклад:',
      followup: 'Уточнювальні питання панелі:',
      criteria: 'Критерії оцінювання:'
    },
    pl: {
      heading: 'Ścieżki rozmów rekrutacyjnych według ról Senior i Principal ({count})',
      intro: 'Ustrukturyzowane scenariusze próbnych odpowiedzi ustnych dla starszych ról infrastrukturalnych, bezpieczeństwa, automatyzacji i architektury. Najpierw przygotuj 30-sekundowe podsumowanie, zanim odsłonisz wzorcową odpowiedź i kryteria oceny.',
      scenarioLabel: 'Scenariusz:',
      englishPromptLabel: 'Oryginalne pytanie po angielsku (English Prompt):',
      translatedPromptLabel: 'Tłumaczenie scenariusza na język polski:',
      revealSummary: 'Odsłoń wzorcową odpowiedź, przykład praktyczny i kryteria oceny',
      shortAnswer: 'Krótka odpowiedź rekrutacyjna:',
      expandedAnswer: 'Rozwinięte uzasadnienie techniczne:',
      example: 'Praktyczny przykład:',
      followup: 'Pytania pogłębiające komisji:',
      criteria: 'Kryteria oceny:'
    }
  };

  root.phaseIncidentUi = phaseIncidentUi;
  root.uk.phaseIncidentUi = phaseIncidentUi.uk;
  root.pl.phaseIncidentUi = phaseIncidentUi.pl;

  root.engineeringRolesUi = engineeringRolesUi;
  root.uk.engineeringRolesUi = engineeringRolesUi.uk;
  root.pl.engineeringRolesUi = engineeringRolesUi.pl;

  const regPhaseCase = (topic, originalTitle, uk, pl) => {
    if (!root.uk.phaseCases[topic]) root.uk.phaseCases[topic] = uk;
    if (!root.pl.phaseCases[topic]) root.pl.phaseCases[topic] = pl;
    if (root.uk.phaseCases[topic] !== uk) {
      root.uk.phaseCases[`${topic}::${originalTitle}`] = uk;
    }
    if (root.pl.phaseCases[topic] !== pl) {
      root.pl.phaseCases[`${topic}::${originalTitle}`] = pl;
    }
    root.uk.phaseCasesByTitle[originalTitle] = uk;
    root.pl.phaseCasesByTitle[originalTitle] = pl;
  };

  const regRole = (roleName, uk, pl) => {
    root.uk.engineeringRoles[roleName] = uk;
    root.pl.engineeringRoles[roleName] = pl;
  };

  // =========================================================================
  // ENGINEERING ROLES (9)
  // =========================================================================
  regRole(
    'Senior Network Engineer',
    {
      roleTitle: 'Старший мережевий інженер (Senior Network Engineer)',
      groups: ['OSPF', 'BGP та WAN', 'Реагування на інциденти', 'Відмовостійкість кампусу'],
      questionOriginal: 'After a carrier migration, a branch reaches headquarters over both WAN paths. Only large HTTPS uploads stall on the new circuit. BGP remains established. Walk the panel through the first ten minutes.',
      questionTranslated: 'Після міграції оператора філія досягає головного офісу через обидва канали WAN. Лише великі завантаження HTTPS зависають на новому каналі, тоді як BGP залишається у стані Established. Опишіть панелі ваші дії протягом перших десяти хвилин.',
      short: 'Якщо пропускна здатність дозволяє, я перевів би проблемні завантаження на перевірений резервний канал, а потім порівняв би ту саму транзакцію через обидва канали. Збій, що залежить від розміру пакета, вказує на проблему Path MTU, але спершу я підтвердив би, де саме зникають пакети, перш ніж змінювати мережу.',
      expanded: 'Я визначив би одне уражене джерело, призначення та точний час транзакції, а потім перевірив би обидва напрямки пересилання та будь-яку інкапсуляцію, додану під час міграції. На контрольованому тестовому потоці я порівняв би узгодження TCP, повторювані номери послідовності та будь-які повідомлення про необхідність фрагментації на межах тунелю. Дрібні службові повідомлення маршрутизації здатні проходити при меншому Path MTU. Також я перевірив би лічильники втрат і черг у провайдера, оскільки перевантаження може імітувати транспортний збій. Після підтвердження обмежувального сегмента я узгодив би бюджет транспорту або зворотний шлях керуючих ICMP-повідомлень із його власником і перевірив би як TCP-, так і не-TCP-трафік.',
      example: 'У гіпотетичній IPv4-лабораторії ICMP-навантаження розміром 1372 байти із забороною фрагментації проходить, а 1373 — ні. Зі стандартними 20-байтним заголовком IPv4 та 8-байтним заголовком ICMP фактична межа становить 1400 байтів. Я відтворив би цей результат на реальному шляху застосунку перед узагальненням.',
      followup: 'Що зміниться, якщо проби підуть іншим шляхом ECMP? Який трафік залишиться невирішеним при простому налаштуванні TCP MSS?',
      criteria: [
        'Перевіряє бізнес-вплив і ємність резервного каналу перед перенаправленням трафіку.',
        'Відокремлює обмеження розміру пакета від перевантаження за допомогою двосторонніх доказів.',
        'Розраховує бюджет розміру пакета та чітко формулює область змін, верифікацію і план відкату.'
      ]
    },
    {
      roleTitle: 'Starszy inżynier sieciowy (Senior Network Engineer)',
      groups: ['OSPF', 'BGP i WAN', 'Reagowanie na incydenty', 'Odporność kampusu'],
      questionOriginal: 'After a carrier migration, a branch reaches headquarters over both WAN paths. Only large HTTPS uploads stall on the new circuit. BGP remains established. Walk the panel through the first ten minutes.',
      questionTranslated: 'Po migracji operatora oddział osiąga centralę przez obie ścieżki WAN. Jedynie duże wysyłki HTTPS zawieszają się na nowym łączu, podczas gdy BGP pozostaje w stanie Established. Opisz komisji swoje działania w ciągu pierwszych dziesięciu minut.',
      short: 'Przeniósłbym dotknięte wysyłki na sprawdzoną ścieżkę zapasową, jeśli pozwala na to jej przepustowość, a następnie porównał tę samą transakcję przez oba łącza. Awaria zależna od rozmiaru pakietu wskazuje na problem Path MTU, ale najpierw ustaliłbym dokładnie, gdzie pakiety giną, zanim zmienię konfigurację sieci.',
      expanded: 'Zidentyfikowałbym jedno dotknięte źródło, miejsce docelowe oraz czas transakcji, a następnie sprawdził oba kierunki przekazywania ruchu i każdą dodatkową enkapsulację wprowadzoną podczas migracji. Na kontrolowanym przepływie testowym porównałbym negocjację TCP, powtarzające się numery sekwencyjne oraz ewentualne komunikaty o konieczności fragmentacji na granicach tunelu. Niewielkie komunikaty protokołów routingu mogą przetrwać przy niższym Path MTU. Sprawdziłbym również liczniki strat i kolejek po stronie operatora, ponieważ przeciążenie potrafi przypominać błąd transportu. Po potwierdzeniu ograniczającego segmentu skorygowałbym budżet pakietu lub ścieżkę zwrotną komunikatów sterujących z jego właścicielem oraz zweryfikował ruch TCP i inny niż TCP.',
      example: 'W hipotetycznym laboratorium IPv4 ładunek ICMP o rozmiarze 1372 bajtów z zakazem fragmentacji przechodzi, podczas gdy 1373 bajty zawodzą. Przy standardowym 20-bajtowym nagłówku IPv4 i 8-bajtowym nagłówku ICMP obserwowany limit wynosi 1400 bajtów. Odtworzyłbym ten wynik na rzeczywistej ścieżce aplikacji przed wyciągnięciem uogólnień.',
      followup: 'Co się zmieni, jeśli sondy użyją innej ścieżki ECMP? Jaki ruch pozostanie nierozwiązany przy zastosowaniu samego dopasowania TCP MSS?',
      criteria: [
        'Sprawdza wpływ biznesowy oraz pojemność łącza zapasowego przed przekierowaniem ruchu.',
        'Rozróżnia problem rozmiaru pakietu od przeciążenia na podstawie dowodów dwukierunkowych.',
        'Wylicza budżet pakietu oraz określa zakres zmian, walidację i plan wycofania.'
      ]
    }
  );

  regRole(
    'Senior Network Infrastructure Engineer',
    {
      roleTitle: 'Старший інженер мережевої інфраструктури (Senior Network Infrastructure Engineer)',
      groups: ['Відмовостійкість кампусу', 'Dark fiber', 'Доступ Aruba', 'Міграція бездротових мереж'],
      questionOriginal: 'Two industrial distribution switches are due for replacement during a 70-minute window. The diagrams show diverse fiber routes, but both uplinks terminate in one cabinet. How do you decide whether to proceed?',
      questionTranslated: 'Два промислові комутатори розподілу заплановані до заміни під час 70-хвилинного вікна робіт. Схеми показують рознесені волоконно-оптичні маршрути, але обидва аплінки термінуються в одній шафі. Як ви приймете рішення, чи варто продовжувати роботи?',
      short: 'Я перевірив би фізичні траси та сервіси, що залежать від кожного комутатора, відпрацював би відновлення та узгодив би крайній термін відкату з операційною командою. Доки незалежність шляхів не доведено, я вважав би цю шафу спільною точкою відмови.',
      expanded: 'Я простежив би патч-панелі, вводи живлення, оптичні модулі та висхідні термінації. Далі порівняв би старий і новий проєкти щодо коренів spanning-tree, агрегованих каналів, native VLAN, членства в multicast, розподілу часу та залежностей від контролера. Безпечний пілот вимагає незалежного консольного доступу, маркованого шляху повернення і тестових транзакцій, погоджених із командою АСУ ТП. Я мігрував би один шлях, перевірив би вцілілу топологію під очікуваним навантаженням і провів би тестовий цикл застосунку, перш ніж братися за другий. Якщо під час робіт доводиться зачіпати обидва шляхи одночасно, план вимагає явно погодженого простою.',
      example: 'Для вікна 22:00–23:10 відпрацьоване відновлення за 18 хвилин, 12-хвилинна перевірка техпроцесу та 5-хвилинний резерв ставлять останній момент початку відкату на 22:35. О 22:31 шестихвилинний експеримент уже перевищує залишковий бюджет часу.',
      followup: 'Що робити, якщо волоконні маршрути справді рознесені, але обидва оптичні модулі встановлені в одній лінійній карті? Хто має повноваження дозволити перезапуск виробництва?',
      criteria: [
        'Простежує як фізичні, так і логічні спільні залежності.',
        'Передбачає приймальний тест на рівні технологічного процесу з визначеним відповідальним власником.',
        'Обчислює обґрунтований часовий дедлайн для рішення та захищає канал відновлення доступу.'
      ]
    },
    {
      roleTitle: 'Starszy inżynier infrastruktury sieciowej (Senior Network Infrastructure Engineer)',
      groups: ['Odporność kampusu', 'Dark fiber', 'Dostęp Aruba', 'Migracja sieci bezprzewodowych'],
      questionOriginal: 'Two industrial distribution switches are due for replacement during a 70-minute window. The diagrams show diverse fiber routes, but both uplinks terminate in one cabinet. How do you decide whether to proceed?',
      questionTranslated: 'Dwa przemysłowe przełączniki dystrybucyjne mają zostać wymienione podczas 70-minutowego okna serwisowego. Schematy pokazują rozdzielone trasy światłowodowe, ale oba łącza uplink kończą się w jednej szafie. Jak podejmiesz decyzję o rozpoczęciu prac?',
      short: 'Zweryfikowałbym fizyczne trasy oraz usługi zależne od każdego przełącznika, przećwiczył procedurę odtworzenia i ustalił z zespołem operacyjnym ostateczny termin wycofania zmiany. Dopóki nie udowodnimy niezależności, traktowałbym tę szafę jako wspólny punkt awarii.',
      expanded: 'Prześledziłbym panele krosowe, tory zasilania, moduły optyczne oraz zakończenia po stronie nadrzędnej. Następnie porównałbym stary i nowy projekt pod kątem korzeni spanning-tree, łączy agregowanych, native VLAN, przynależności multicast, dystrybucji czasu i zależności od kontrolerów. Bezpieczny pilotaż wymaga niezależnego dostępu konsolowego, oznaczonej ścieżki powrotu oraz transakcji testowych uzgodnionych z zespołem automatyki przemysłowej. Zmigrowałbym jedną ścieżkę, skontrolował pozostałą topologię pod oczekiwanym obciążeniem i zweryfikował cykl aplikacji przed przystąpieniem do drugiej. Jeśli obie ścieżki muszą zostać naruszone jednocześnie, plan wymaga jawnie zatwierdzonej przerwy w działaniu.',
      example: 'Dla okna 22:00–23:10 przećwiczone odtworzenie w 18 minut, 12-minutowy test procesu oraz 5-minutowa rezerwa wyznaczają najpóźniejszy moment rozpoczęcia rollbacku na 22:35. O 22:31 sześciominutowy eksperyment przekracza już pozostały budżet czasu.',
      followup: 'Co w sytuacji, gdy trasy światłowodowe są rozdzielone, ale oba moduły optyczne współdzielą jedną kartę liniową? Kto ma uprawnienia do autoryzacji restartu produkcji?',
      criteria: [
        'Weryfikuje wspólne zależności zarówno w warstwie fizycznej, jak i logicznej.',
        'Uwzględnia test akceptacyjny na poziomie procesu z imiennie wskazanym właścicielem.',
        'Wylicza możliwy do obrony termin decyzji i chroni kanał odzyskiwania dostępu.'
      ]
    }
  );

  regRole(
    'Senior Network Security Engineer',
    {
      roleTitle: 'Старший інженер із мережевої безпеки (Senior Network Security Engineer)',
      groups: ['Доступ Aruba', 'Політики PAN-OS', 'Архітектурна рада', 'Реагування на інциденти'],
      questionOriginal: 'A certificate-authenticated contractor device retains internal access after its assignment ends. ClearPass records a role change, yet a firewall session continues. Explain how you would investigate and contain it.',
      questionTranslated: 'Пристрій підрядника, автентифікований за сертифікатом, зберігає внутрішній доступ після завершення контракту. ClearPass фіксує зміну ролі, однак сеанс на міжмережевому екрані триває. Поясніть, як ви будете розслідувати інцидент і локалізувати доступ.',
      short: 'Я встановив би поточну ідентичність пристрою, точку його підключення до мережі та фактичні активні дозволи. Далі скоординував би точкову ізоляцію, а потім перевірив би як наявні сеанси, так і нові підключення, адже нове рішення політики може не впливати на вже встановлений стан.',
      expanded: 'Я вирівняв би часові мітки між джерелом ідентичності, запитом у ClearPass, відповіддю застосування політики, сеансом на пристрої доступу та журналами міжмережевого екрана. Сертифікат усе ще може проходити автентифікацію навіть після завершення бізнес-повноважень. Я порівняв би фактично застосовану роль із повернутими атрибутами та перевірив би, чи дійшла повторна авторизація до правильного автентикатора після можливого роумінгу. На міжмережевому екрані я зіставив би мапінг джерела й час створення сеансу, враховуючи спільні NAT-адреси. Будь-яке точкове завершення сеансу виконувалося б за регламентом реагування на інциденти зі збереженням доказів і захистом сторонніх користувачів.',
      example: 'Припустімо, підрядник перемістився в роумінгу о 13:55, а дія відкликання о 14:00 була спрямована на попередній контролер. Я перевірив би актуальний сеанс на новому контролері, застосував би затверджене обмеження саме там і повторно протестував би як раніше відкрите з’єднання, так і нове.',
      followup: 'Як уникнути впливу на іншого користувача за спільним NAT? Як виміряти час від моменту відкликання доступу до його фактичного припинення?',
      criteria: [
        'Розрізняє автентифікацію, бізнес-авторизацію та фактично застосовані заходи доступу.',
        'Коректно співвідносить актуальний сеанс між різними системами.',
        'Перевіряє відкликання як на старих, так і на нових з’єднаннях, мінімізуючи побічний вплив.'
      ]
    },
    {
      roleTitle: 'Starszy inżynier bezpieczeństwa sieciowego (Senior Network Security Engineer)',
      groups: ['Dostęp Aruba', 'Polityki PAN-OS', 'Rada architektoniczna', 'Reagowanie na incydenty'],
      questionOriginal: 'A certificate-authenticated contractor device retains internal access after its assignment ends. ClearPass records a role change, yet a firewall session continues. Explain how you would investigate and contain it.',
      questionTranslated: 'Urządzenie wykonawcy uwierzytelniane certyfikatem zachowuje dostęp wewnętrzny po zakończeniu zlecenia. ClearPass rejestruje zmianę roli, lecz sesja na zaporze sieciowej trwa nadal. Wyjaśnij, jak przeprowadzisz dochodzenie i odizolujesz dostęp.',
      short: 'Ustaliłbym bieżącą tożsamość urządzenia, punkt jego wpięcia do sieci oraz aktywne uprawnienia. Skoordynowałbym celowane odcięcie dostępu, a następnie zweryfikowałbym zarówno istniejące sesje, jak i nowe połączenia, ponieważ nowa decyzja polityki może nie dotyczyć już ustanowionego stanu.',
      expanded: 'Wyrównałbym znaczniki czasu pomiędzy źródłem tożsamości, żądaniem w ClearPass, odpowiedzią egzekwującą, sesją na urządzeniu dostępowym i logami zapory. Certyfikat nadal może uwierzytelnić urządzenie po wygaśnięciu biznesowego uprawnienia. Porównałbym faktycznie nałożoną rolę ze zwróconymi atrybutami oraz sprawdził, czy ponowna autoryzacja dotarła do właściwego urządzenia dostępowego po ewentualnym roamingu. Na zaporze skorelowałbym mapowania źródła i czasy utworzenia sesji z uwzględnieniem adresów współdzielonych. Każde celowane zakończenie sesji przebiegałoby zgodnie z procedurą obsługi incydentów, przy zabezpieczeniu dowodów i ochronie postronnych użytkowników.',
      example: 'Załóżmy, że wykonawca przeszedł w roamingu o 13:55, a akcja cofnięcia dostępu o 14:00 trafiła do poprzedniego kontrolera. Zweryfikowałbym bieżącą sesję na nowym kontrolerze, zastosował zatwierdzone ograniczenie w tym miejscu i przetestował ponownie zarówno wcześniej otwarte połączenie, jak i nowe.',
      followup: 'Jak uniknąć zakłócenia pracy innego użytkownika za współdzielonym NAT? Jak zmierzyć czas od cofnięcia uprawnień do ich faktycznego wyegzekwowania?',
      criteria: [
        'Rozdziela uwierzytelnianie, autoryzację biznesową oraz realnie zastosowane egzekwowanie zasad.',
        'Koreluje właściwą bieżącą sesję pomiędzy niezależnymi systemami.',
        'Weryfikuje cofnięcie dostępu na starych i nowych połączeniach, ograniczając skutki uboczne.'
      ]
    }
  );

  regRole(
    'Firewall Engineer',
    {
      roleTitle: 'Інженер міжмережевих екранів (Firewall Engineer)',
      groups: ['Політики PAN-OS', 'Експлуатація міжмережевих екранів', 'BGP та WAN', 'Реагування на інциденти'],
      questionOriginal: 'A FortiGate VIP has been migrated to PAN-OS. External users reach the published service, but internal users reaching the same public name time out. Explain the policy and packet evidence you need.',
      questionTranslated: 'FortiGate VIP було перенесено на PAN-OS. Зовнішні користувачі досягають опублікованого сервісу, але внутрішні користувачі, звертаючись за тим самим публічним іменем, отримують тайм-аут. Поясніть, які докази на рівні політик і пакетів вам потрібні.',
      short: 'Я розв’язав би DNS-ім’я з обох клієнтів, а потім простежив би одне внутрішнє з’єднання до та після трансляції. Перевірив би збіг внутрішнього NAT-правила, рішення політики безпеки та чи повертається відповідь сервера через міжмережевий екран.',
      expanded: 'Для внутрішнього запиту я визначив би вхідну зону та маршрут до початкової адреси призначення, що використовується для пошуку NAT. Я перевірив би маршрут до трансльованої адреси призначення, а потім звірив би Security Policy за початковими IP-адресами та результуючою зоною призначення. Клієнт і сервер у спільній підмережі можуть призвести до прямої відповіді сервера в обхід транслюючого міжмережевого екрана. Я довів би це одночасним аналізом таблиці сеансів і спостереженням на сервері. Split DNS може зберегти автентичну адресу клієнта, якщо прямий доступ дозволено. В іншому разі може бути доречним вузько обмежений hairpin NAT з обов’язковим журналюванням і перевіркою зворотного шляху.',
      example: 'Тестовий клієнт із 192.0.2.20 підключається до 203.0.113.10:443, що транслюється в 192.0.2.60:443 у тій самій /24. Якщо сервер відповідає напряму з .60, клієнт не отримує відповідь із тієї публічної пари IP:порт, до якої звертався. Підтвердіть це спостереження перед додаванням трансляції джерела.',
      followup: 'Де можна відновити автентичну адресу клієнта після SNAT? Що зміниться, якщо сервер розташований в окремому маршрутизованому DMZ?',
      criteria: [
        'Коректно розмежовує пошук NAT і зіставлення з політикою безпеки.',
        'Пояснює обидва кортежі адрес і перевіряє фактичний шлях відповіді.',
        'Порівнює Split DNS і hairpin-трансляцію з урахуванням вимог політики безпеки й атрибуції клієнта.'
      ]
    },
    {
      roleTitle: 'Inżynier zapor sieciowych (Firewall Engineer)',
      groups: ['Polityki PAN-OS', 'Eksploatacja firewalli', 'BGP i WAN', 'Reagowanie na incydenty'],
      questionOriginal: 'A FortiGate VIP has been migrated to PAN-OS. External users reach the published service, but internal users reaching the same public name time out. Explain the policy and packet evidence you need.',
      questionTranslated: 'Obiekt FortiGate VIP został zmigrowany na PAN-OS. Użytkownicy zewnętrzni osiągają opublikowaną usługę, lecz użytkownicy wewnętrzni odwołujący się do tej samej nazwy publicznej napotykają limit czasu. Wyjaśnij, jakich dowodów w zakresie polityk i pakietów potrzebujesz.',
      short: 'Rozwiązałbym nazwę z obu klientów, a następnie prześledził jedno połączenie wewnętrzne przed translacją i po niej. Sprawdziłbym dopasowanie wewnętrznej reguły NAT, decyzję polityki bezpieczeństwa oraz to, czy odpowiedź serwera wraca przez zaporę.',
      expanded: 'Dla żądania wewnętrznego ustaliłbym strefę wejściową oraz trasę dla pierwotnego adresu docelowego wykorzystywaną podczas dopasowania NAT. Zweryfikowałbym trasę do adresu docelowego po translacji, a następnie sprawdził politykę bezpieczeństwa według pierwotnych adresów oraz wynikowej strefy docelowej. Klient i serwer dzielący tę samą podsieć mogą wywołać bezpośrednią odpowiedź z pominięciem zapory wykonującej translację. Udowodniłbym to jednoczesnym zapisem sesji i dowodem po stronie serwera. Split DNS pozwala zachować pierwotną tożsamość klienta, jeśli dopuszczalny jest ruch bezpośredni. W przeciwnym razie właściwa może być wąsko ograniczona translacja hairpin z jawnym logowaniem i walidacją ścieżki powrotnej.',
      example: 'Klient testowy o adresie 192.0.2.20 łączy się z 203.0.113.10:443, co podlega translacji na 192.0.2.60:443 w tej samej sieci /24. Jeśli serwer odpowiada bezpośrednio z .60, klient nie otrzymuje odpowiedzi z publicznej pary adres-port, z którą nawiązywał połączenie. Potwierdź tę obserwację przed dodaniem translacji źródła.',
      followup: 'Gdzie można odzyskać pierwotną atrybucję klienta po SNAT? Co się zmieni, jeśli serwer znajduje się w osobnym routowanym DMZ?',
      criteria: [
        'Prawidłowo oddziela etap dopasowania NAT od oceny polityki bezpieczeństwa.',
        'Wyjaśnia obie krotki adresowe i weryfikuje rzeczywistą ścieżkę powrotną.',
        'Porównuje Split DNS oraz translację hairpin pod kątem polityki i identyfikacji klienta.'
      ]
    }
  );

  regRole(
    'Network Automation Engineer',
    {
      roleTitle: 'Інженер мережевої автоматизації (Network Automation Engineer)',
      groups: ['Автоматизація', 'Реагування на інциденти', 'Відмовостійкість кампусу', 'Лідерство та англійська'],
      questionOriginal: 'A controller API times out during an approved 48-site deployment. Some devices report success and inventory contains duplicate serials. What should the deployment system do before retrying?',
      questionTranslated: 'API контролера завершується тайм-аутом під час погодженого розгортання на 48 майданчиках. Частина пристроїв звітує про успіх, а в інвентарі присутні дублікати серійних номерів. Що має зробити система розгортання перед повторною спробою?',
      short: 'Я зупинив би нові пакети змін і звірив би замовлену зміну з історією завдань і фактичним станом пристроїв. Неоднозначні ідентичності та невідомі результати потребують окремої обробки. Повторний запуск допустимий лише для підтвердженої незавершеної операції.',
      expanded: 'Я зберіг би версію наміру (intent), ідентифікатор майданчика, роль пристрою, ревізію до зміни та кореляційний ID запиту. Я розмежував би легітимні члени стека від конфліктних записів інвентарю, після чого опитав би завдання контролера й зчитав ефективну конфігурацію. Цілі я класифікував би як узгоджені, очікуючі, розбіжні або невідомі. Навіть узгоджений пристрій потребує перевірки працездатності сервісу. Розбіжність вимагає переглянутого diff проти поточного стану, особливо якщо локальний інженер вносив зміни під час тайм-ауту. Я застосував би обмежену паралельність на домен відмови та відхиляв застарілий відкат, якщо його передумови більше не виконуються.',
      example: 'Якщо 30 майданчиків підтверджені, 12 не мають змін, а 6 мають невідомий результат, я перевірив би сервіси на цих 30, затримав 6 і проаналізував 12 за критеріями зупинки пакета. Логіку повторних спроб я перевірив би офлайн на mock API, який фіксує зміну перед поверненням тайм-ауту.',
      followup: 'Що робити, якщо API не підтримує ключі ідемпотентності? Які дані необхідно приховати (редагувати) перед збереженням діагностичного артефакту?',
      criteria: [
        'Розрізняє збій транспорту від фактичного результату виконання на віддаленій стороні.',
        'Усуває неоднозначність ідентифікації пристрою та звіряє спостережений стан перед повтором.',
        'Визначає обмежене розгортання, збереження доказів і безпечне відновлення при паралельних правках.'
      ]
    },
    {
      roleTitle: 'Inżynier automatyzacji sieci (Network Automation Engineer)',
      groups: ['Automatyzacja', 'Reagowanie na incydenty', 'Odporność kampusu', 'Przywództwo i język angielski'],
      questionOriginal: 'A controller API times out during an approved 48-site deployment. Some devices report success and inventory contains duplicate serials. What should the deployment system do before retrying?',
      questionTranslated: 'Interfejs API kontrolera przekracza limit czasu podczas zatwierdzonego wdrożenia w 48 lokalizacjach. Część urządzeń zgłasza sukces, a inwentarz zawiera zduplikowane numery seryjne. Co powinien zrobić system wdrożeniowy przed ponowieniem próby?',
      short: 'Wstrzymałbym kolejne partie wdrożenia i uzgodnił żądaną zmianę z historią zadań oraz rzeczywistym stanem urządzeń. Niejednoznaczne tożsamości i nieznane wyniki wymagają osobnego postępowania. Do ponowienia kwalifikuje się wyłącznie zweryfikowana operacja oczekująca.',
      expanded: 'Zachowałbym wersję intencji, identyfikator lokalizacji, rolę urządzenia, rewizję sprzed zmiany oraz korelacyjny identyfikator żądania. Oddzieliłbym prawidłowych członków stosu od sprzecznych wpisów inwentarzowych, a następnie odpytał zadania kontrolera i odczytał efektywną konfigurację. Cele sklasyfikowałbym jako uzgodnione, oczekujące, rozbieżne lub nieznane. Urządzenie uzgodnione nadal wymaga walidacji usługi. Rozbieżność wymaga przejrzanego diffu względem bieżącego stanu, szczególnie jeśli lokalny inżynier zmodyfikował urządzenie podczas przekroczenia czasu. Zastosowałbym ograniczoną współbieżność na domenę awarii i odrzucał przestarzały rollback, gdy jego warunki wstępne przestają być spełnione.',
      example: 'Jeśli 30 lokalizacji jest potwierdzonych, 12 nie ma zmian, a 6 ma nieznany wynik, zweryfikowałbym usługi w tych 30, wstrzymał 6 oraz ocenił 12 względem kryteriów zatrzymania partii. Logikę ponawiania przetestowałbym offline za pomocą mock API, które zatwierdza zmianę przed zwróceniem błędu timeout.',
      followup: 'Co jeśli API nie obsługuje kluczy idempotentności? Jakie dane należy zanonimizować przed zarchiwizowaniem artefaktu diagnostycznego?',
      criteria: [
        'Odróżnia awarię warstwy transportowej od wyniku zdalnego wykonania operacji.',
        'Rozwiązuje tożsamość urządzeń i uzgadnia obserwowany stan przed ponowną próbą.',
        'Określa kontrolowane tempo wdrożenia, retencję dowodów i bezpieczne odzyskiwanie przy równoległych zmianach.'
      ]
    }
  );

  regRole(
    'Network Architect',
    {
      roleTitle: 'Мережевий архітектор (Network Architect)',
      groups: ['Архітектурна рада', 'Транзит AWS', 'Гібридна мережа Azure', 'Dark fiber', 'BGP та WAN'],
      questionOriginal: 'A European manufacturer needs two regional cloud hubs, central inspection and continued plant operation during regional loss. Whiteboard the design and walk through loss of one private circuit.',
      questionTranslated: 'Європейському виробнику потрібні два регіональні хмарні хаби, централізована інспекція та безперервна робота заводів під час втрати одного регіону. Накресліть архітектуру на дошці та простежте втрату одного приватного каналу.',
      short: 'Я класифікував би сервіси за допустимою тривалістю простою, зберіг би критичні для виробництва залежності локально на заводі та побудував би резервовані регіональні маршрути. Зворотний шлях я провів би через інспекцію та розрахував би пропускну здатність вцілілого вузла до вибору пріоритетів маршрутизації.',
      expanded: 'Я розділив би домени керування виробництвом, бізнес-сервіси та домени управління. Кожен регіон потребує явного володіння префіксами, фізично рознесеного підключення та підтримуваного шляху інспекції з визначеною поведінкою сеансів. Я простежив би шлях локального клієнта через відповідні таблиці маршрутизації AWS Transit або Azure Hub і назад. Також визначив би пристрій, що відкликає аварійний шлях, механізм вибору альтернативи та долю встановлених потоків. Локальне розв’язання імен DNS, адресація та необхідні сервіси часу повинні мати перевірений план ізольованої роботи. Я зафіксував би, які міжрегіональні залежності зберігаються та що потрібно для відновлення.',
      example: 'Якщо звичайний трафік становить 1.4 Гбіт/с на регіон, а вцілілий вузол інспекції витримує 2 Гбіт/с за обраного профілю безпеки, сумарний попит досягає 2.8 Гбіт/с. Я закрив би дефіцит у 0.8 Гбіт/с або погодив би явну деградацію некритичних сервісів перед тим, як називати архітектуру відмовостійкою.',
      followup: 'Що робити, якщо обидва оператори заходять через один кабельний ввід будівлі? Як перекриття адрес після поглинання компаній вплине на володіння маршрутами?',
      criteria: [
        'Визначає локальні залежності та регіональні домени відмов.',
        'Простежує маршрутизацію та stateful-інспекцію в обох напрямках.',
        'Кількісно оцінює вцілілу ємність і фіксує компроміси, що вимагають схвалення бізнесу.'
      ]
    },
    {
      roleTitle: 'Architekt sieciowy (Network Architect)',
      groups: ['Rada architektoniczna', 'Tranzyt AWS', 'Sieć hybrydowa Azure', 'Dark fiber', 'BGP i WAN'],
      questionOriginal: 'A European manufacturer needs two regional cloud hubs, central inspection and continued plant operation during regional loss. Whiteboard the design and walk through loss of one private circuit.',
      questionTranslated: 'Europejski producent potrzebuje dwóch regionalnych hubów chmurowych, centralnej inspekcji oraz ciągłości pracy zakładów podczas utraty jednego regionu. Rozrysuj projekt na tablicy i prześledź utratę jednego łącza prywatnego.',
      short: 'Sklasyfikowałbym usługi według tolerancji na przerwę w działaniu, zachował zależności krytyczne dla zakładu lokalnie oraz zbudował redundantne ścieżki regionalne. Narysowałbym ścieżkę powrotną przez inspekcję i zwymiarował pozostałą pojemność przed wyborem preferencji routingu.',
      expanded: 'Rozdzieliłbym domeny sterowania zakładem, usług biznesowych oraz zarządzania. Każdy region wymaga jawnej własności prefiksów, rozdzielnej łączności i wspieranej ścieżki inspekcji z określonym zachowaniem sesji. Prześledziłbym ruch klienta lokalnego przez odpowiednie domeny routingu AWS Transit lub Azure Hub i z powrotem. Wskazałbym urządzenie wycofujące uszkodzoną trasę, sposób wyboru trasy zapasowej oraz wpływ na istniejące przepływy. Lokalne rozwiązywanie nazw, adresacja i wymagane usługi czasu muszą mieć przetestowany plan pracy wyspowej. Odnotowałbym, jakie zależności międzyregionalne pozostają aktywne i czego wymaga pełne odtworzenie.',
      example: 'Jeśli normalny ruch wynosi 1.4 Gb/s na region, a ocalała ścieżka inspekcji obsługuje 2 Gb/s przy wybranym profilu bezpieczeństwa, jednoczesne zapotrzebowanie osiąga 2.8 Gb/s. Zlikwidowałbym lukę 0.8 Gb/s albo uzgodnił jawną degradację wybranych usług, zanim uznałbym projekt za odporny.',
      followup: 'Co jeśli obaj operatorzy korzystają z tego samego wejścia kablowego do budynku? Jak nakładające się sieci przejętych firm wpłyną na własność tras?',
      criteria: [
        'Identyfikuje lokalne zależności oraz regionalne domeny awarii.',
        'Śledzi routing i inspekcję stanową w obu kierunkach.',
        'Kwantyfikuje pozostałą przepustowość i wskazuje kompromisy wymagające akceptacji biznesu.'
      ]
    }
  );

  regRole(
    'Principal Network Engineer',
    {
      roleTitle: 'Головний мережевий інженер (Principal Network Engineer)',
      groups: ['Архітектурна рада', 'Лідерство та англійська', 'Автоматизація', 'Реагування на інциденти'],
      questionOriginal: 'After three outages, leadership requests one mandatory network configuration for every site. How would you reduce repeat failures while accommodating factories and acquisitions?',
      questionTranslated: 'Після трьох збоїв керівництво вимагає єдину обов’язкову конфігурацію мережі для кожного майданчика. Як ви зменшите повторювані інциденти, враховуючи специфіку заводів і поглинутих компаній?',
      short: 'Я перетворив би спільні механізми відмов на вимірювані інженерні вимоги, а потім надав би перевірені реалізації для кожного класу майданчиків. Винятки повинні мати відповідального власника, докази та дату перегляду.',
      expanded: 'Спершу я реконструював би кожен інцидент і відокремив би спільні першопричини від локальних симптомів. Я стандартизував би результати: незалежний аварійний доступ для відновлення, перевірене відкликання маршрутів, захищену доступність площини керування та підтверджене відновлення сервісу. Еталонні реалізації можуть відрізнятися для офісних кампусів, виробничих цехів і придбаних активів. Я об’єднав би старших рецензентів із локальними інженерами для створення репрезентативних стендів, додав би автоматизовані перевірки перед змінами та провів би пілот стандарту на типовому й нестандартному майданчиках. Я звітував би про частоту невдалих змін, час відновлення та повторювані винятки відносно базової лінії й переглядав би вимогу, якщо вона блокує коректні рішення.',
      example: 'Якщо два інциденти виникли через спільне живлення, а один — через відсутній зворотний маршрут, єдиний шаблон конфігурації усуне лише частину проблеми. Я додав би аудит фізичних залежностей і двосторонній тест досяжності, кожен з окремим відповідальним власником.',
      followup: 'Як оскаржити виняток, який постійно подовжують? Які докази переконали б вас скасувати застарілий стандарт?',
      criteria: [
        'Виводить контрольні заходи безпосередньо з доведених механізмів відмов.',
        'Визначає відповідальність, періодичний перегляд і практичний процес узгодження винятків.',
        'Використовує метрики результатів і репрезентативні пілоти для оцінки ефективності.'
      ]
    },
    {
      roleTitle: 'Główny inżynier sieciowy (Principal Network Engineer)',
      groups: ['Rada architektoniczna', 'Przywództwo i język angielski', 'Automatyzacja', 'Reagowanie na incydenty'],
      questionOriginal: 'After three outages, leadership requests one mandatory network configuration for every site. How would you reduce repeat failures while accommodating factories and acquisitions?',
      questionTranslated: 'Po trzech awariach kierownictwo żąda jednej obowiązkowej konfiguracji sieci dla każdej lokalizacji. Jak ograniczysz powtarzające się awarie, uwzględniając fabryki oraz przejęte firmy?',
      short: 'Przełożyłbym wspólne mechanizmy awarii na mierzalne wymagania inżynierskie, a następnie dostarczył przetestowane implementacje dla każdej klasy obiektów. Wyjątki powinny mieć przypisanego właściciela, dowody oraz termin przeglądu.',
      expanded: 'Najpierw odtworzyłbym każdy incydent i oddzielił wspólne przyczyny od lokalnych objawów. Ustandaryzowałbym oczekiwane rezultaty: niezależny dostęp odzyskiwania, przetestowane wycofywanie tras, chronioną osiągalność warstwy zarządzania oraz zweryfikowane przywrócenie usługi. Wzorcowe implementacje mogą różnić się między kampusem, zakładem produkcyjnym a infrastrukturą po przejęciu. Połączyłbym starszych recenzentów z inżynierami lokalnymi w celu budowy reprezentatywnych środowisk testowych, dodał zautomatyzowane kontrole przed zmianą i przeprowadził pilotaż standardu w obiekcie typowym oraz nietypowym. Raportowałbym wskaźnik nieudanych zmian, czas odtwarzania i powtarzające się wyjątki względem poziomu bazowego, korygując mechanizm kontrolny, jeśli blokuje poprawne projekty.',
      example: 'Jeśli dwa incydenty wynikały ze wspólnego zasilania, a jeden z brakującej trasy powrotnej, pojedynczy szablon konfiguracji rozwiąże tylko część problemu. Dodałbym przegląd zależności fizycznych oraz dwukierunkowy test osiągalności, każdy z odrębnym odpowiedzialnym właścicielem.',
      followup: 'Jak zakwestionować wyjątek, który jest stale odnawiany? Jakie dowody przekonałyby Cię do wycofania standardu?',
      criteria: [
        'Wyprowadza mechanizmy kontrolne z udowodnionych mechanizmów awarii.',
        'Określa własność, przeglądy okresowe oraz praktyczny proces zarządzania wyjątkami.',
        'Wykorzystuje mierzalne rezultaty i reprezentatywne pilotaże do oceny skuteczności.'
      ]
    }
  );

  regRole(
    'Global Infrastructure Engineer',
    {
      roleTitle: 'Глобальний інженер інфраструктури (Global Infrastructure Engineer)',
      groups: ['Лідерство та англійська', 'Міграція бездротових мереж', 'BGP та WAN', 'Реагування на інциденти', 'Автоматизація'],
      questionOriginal: 'A migration spans ten countries with local support teams, overlapping maintenance windows and a common identity service. The first region reports intermittent login failures. Give your decision and your English handover.',
      questionTranslated: 'Міграція охоплює десять країн із локальними командами підтримки, перекривними вікнами робіт і спільним сервісом ідентичності. Перший регіон повідомляє про періодичні збої входу. Надайте ваше рішення та передачу зміни англійською.',
      short: 'Я призупинив би регіони, що поділяють підозрювану залежність, зберіг би їхні вікна відкату та порівняв би один уражений майданчик із незміненим контрольним майданчиком. Моя передача зміни чітко називала б наступне рішення, його дедлайн і відповідальну особу.',
      expanded: 'Я відокремив би наявні сеанси від нових входів, згрупував би збої за вузлом ідентичності та порівняв би затримку, обробку сертифікатів і результати авторизації. Я нормалізував би часові мітки до UTC з урахуванням місцевих обмежень змін і святкових днів. Кожен регіональний керівник має отримати версію розгортання, перевірені сервіси, відкриті гіпотези, залишок часу на відновлення та повноваження на зупинку робіт. Якщо незачеплені регіони використовують справді окрему залежність, я розглянув би продовження лише після успіху локальних контрольних тестів і за достатнього інженерного покриття. Наступний керівник зміни повинен повторити рішення вголос і взяти на себе наступне оновлення.',
      example: '«Ми призупинили другу хвилю о 19:10 UTC. Чинні сеанси стабільні. Нові входи співробітників не пройшли на двох пілотних майданчиках через subscriber B. Незмінений майданчик на вузлі A працює без помилок. Відповідальний за ідентичність перевіряє шлях статусу на B. Регіональний керівник змін приймає рішення про відкат о 19:25 UTC. Наступне оновлення о 19:20 UTC».',
      followup: 'Що обґрунтувало б відновлення робіт в іншій країні? Як відрізнити незмінений контрольний майданчик від майданчика, де просто тримаються старі сеанси?',
      criteria: [
        'Локалізує межі спільної залежності за допомогою свіжих тестів і валідного контрольного вузла.',
        'Координує дедлайни та повноваження на відновлення між регіонами.',
        'Чітко формулює спостережений вплив, невизначеність, відповідальність і час наступного оновлення англійською.'
      ]
    },
    {
      roleTitle: 'Globalny inżynier infrastruktury (Global Infrastructure Engineer)',
      groups: ['Przywództwo i język angielski', 'Migracja sieci bezprzewodowych', 'BGP i WAN', 'Reagowanie na incydenty', 'Automatyzacja'],
      questionOriginal: 'A migration spans ten countries with local support teams, overlapping maintenance windows and a common identity service. The first region reports intermittent login failures. Give your decision and your English handover.',
      questionTranslated: 'Migracja obejmuje dziesięć krajów z lokalnymi zespołami wsparcia, nakładającymi się oknami serwisowymi i wspólną usługą tożsamości. Pierwszy region zgłasza sporadyczne błędy logowania. Przedstaw swoją decyzję oraz przekazanie dyżuru po angielsku.',
      short: 'Wstrzymałbym regiony współdzielące podejrzaną zależność, zachował ich okna na rollback i porównał jedną dotkniętą lokalizację z niezmienionym punktem kontrolnym. Moje przekazanie wskazałoby kolejną decyzję, jej termin oraz osobę odpowiedzialną.',
      expanded: 'Oddzieliłbym istniejące sesje od nowych logowań, pogrupował błędy według węzła tożsamości oraz porównał opóźnienia, obsługę certyfikatów i wyniki autoryzacji. Znormalizowałbym znaczniki czasu do UTC, uwzględniając lokalne zmiany robocze i dni wolne. Każdy lider regionalny potrzebuje wersji wdrożenia, zweryfikowanych usług, otwartych hipotez, pozostałego czasu na odtworzenie oraz uprawnień do zatrzymania prac. Jeśli nienaruszone regiony korzystają z faktycznie rozdzielonej zależności, rozważyłbym kontynuację dopiero po przejściu lokalnych testów kontrolnych i zapewnieniu właściwej obsady incydentowej. Przejmujący zmianę powinien powtórzyć decyzję i przejąć odpowiedzialność za kolejną aktualizację statusu.',
      example: '„Wstrzymaliśmy drugą falę o 19:10 UTC. Istniejące sesje są stabilne. Nowe logowania pracowników zawiodły w dwóch lokalizacjach pilotażowych korzystających z węzła B. Niezmieniona lokalizacja na węźle A przeszła test pomyślnie. Właściciel usługi tożsamości sprawdza ścieżkę statusu węzła B. Regionalny lider zmiany odpowiada za decyzję o rollbacku o 19:25 UTC. Kolejna aktualizacja o 19:20 UTC”.',
      followup: 'Co uzasadniałoby wznowienie prac w kolejnym kraju? Jak odróżnić niezmienioną lokalizację kontrolną od lokalizacji, która jedynie utrzymuje stare sesje?',
      criteria: [
        'Wyznacza zakres wspólnej zależności przy użyciu świeżych testów i poprawnego obiektu kontrolnego.',
        'Koordynuje terminy i uprawnienia do odtwarzania pomiędzy regionami.',
        'Jasno komunikuje obserwowany wpływ, niepewność, odpowiedzialność i czas kolejnej aktualizacji po angielsku.'
      ]
    }
  );

  regRole(
    'Enterprise Global Infrastructure Engineer',
    {
      roleTitle: 'Корпоративний глобальний інженер інфраструктури (Enterprise Global Infrastructure Engineer)',
      groups: [
        'Відмовостійкість кампусу',
        'Доступ Aruba',
        'Міграція бездротових мереж',
        'Політики PAN-OS',
        'Експлуатація міжмережевих екранів',
        'BGP та WAN',
        'OSPF',
        'Dark fiber',
        'Транзит AWS',
        'Автоматизація',
        'Реагування на інциденти',
        'Лідерство та англійська'
      ],
      questionOriginal: 'You are interviewing for an Enterprise Global Infrastructure Engineer role spanning multi-site Cisco/Aruba LAN/WAN/Wireless/ClearPass/AirWave, Palo Alto/FortiGate NGFWs, BGP/OSPF/dark fiber, Wireshark/PRTG/SolarWinds, Python automation, cloud transit, Tier-3 on-call, and mentoring regional engineers. During a global migration wave, a regional dark-fiber BGP failover triggers packet loss, ClearPass CoA delays, and a firewall session asymmetry question across Palo Alto and AWS Transit Gateway. Walk the panel through how you triage, mentor on-call engineers, automate pre-checks, and state your lab-versus-production boundaries honestly.',
      questionTranslated: 'Ви проходите співбесіду на позицію Enterprise Global Infrastructure Engineer, що охоплює багатомайданчикові мережі Cisco/Aruba LAN/WAN/Wireless/ClearPass/AirWave, міжмережеві екрани Palo Alto/FortiGate NGFW, BGP/OSPF/dark fiber, Wireshark/PRTG/SolarWinds, автоматизацію на Python, хмарний транзит, чергування Tier-3 та наставництво регіональних інженерів. Під час глобальної хвилі міграції перемикання регіонального каналу dark-fiber BGP спричиняє втрату пакетів, затримки ClearPass CoA та підозру на асиметрію сеансів у Palo Alto й AWS Transit Gateway. Проведіть панель через ваш тріаж, наставництво чергових інженерів, автоматизацію попередніх перевірок і чесно окресліть межу між лабораторним і продакшн-досвідом.',
      short: 'Я розмежовую негайне стримування збою сервісу та доведення першопричини за допомогою двосторонніх доказів на рівні пакетів і control plane у LAN, WAN, ClearPass та NGFW. Я безпосередньо володію продакшн-досвідом у Cisco/Aruba campus, wireless, AirWave/ClearPass, FortiGate, BGP/OSPF, PRTG/SolarWinds, Wireshark та інструментах відповідності на Python, водночас чесно зазначаючи, що моя експертиза в Palo Alto PAN-OS і AWS Transit Gateway базується на структурованих офлайн-лабораторіях із розбору пакетів і топологій, а не на багаторічному продакшн-володінні цими платформами.',
      expanded: 'Спершу я визначаю радіус ураження та захищаю безперервність продакшну: зіставляю зміни лічильників інтерфейсів та оптики в PRTG і SolarWinds зі станом бездротової мережі в AirWave та часовими мітками ClearPass Access Tracker, щоб визначити, чи втрачаються користувачі на рівні L1/L2 dark fiber, 802.1X CoA, збіжності BGP/OSPF або stateful-інспекції міжмережевого екрана. На мосту інциденту я делегую регіональним або молодшим інженерам чітко обмежені read-only завдання — наприклад, зняття цільового трасування Wireshark, перевірку оптичної потужності SFP DOM або перегляд BGP received-routes — зберігаючи за собою повноваження на зміни та чіткі дедлайни відкату в UTC. Перед виконанням виправлень я запускаю Python-перевірки дотримання стандартів (узгодженість native VLAN на транках, дозволені VLAN, термін дії сертифікатів, симетрію сусідів) і вимагаю детермінованих контрольних точок відкату. Там, де архітектура зачіпає оцінку NAT/зон Palo Alto PAN-OS або міжзонну (cross-AZ) інспекцію AWS Transit Gateway Appliance Mode, я чітко відокремлюю свій продакшн-досвід FortiGate і кампусних мереж від перевірених у лабораторії сценаріїв PAN-OS та AWS-транзиту, підтверджуючи переносність знань через точний розбір пошуку pre-NAT IP і post-NAT зони, перевірку асиметричного повернення та поетапний план сухої валідації до впливу на живий трафік.',
      example: 'Під час переведення кампусів у кількох країнах (48 майданчиків у EMEA) перемикання dark fiber перенаправило регіональний трафік до резервного оператора, а тайм-аути ClearPass CoA залишили перевстановлені ноутбуки в карантині та виник тайм-аут hairpin-маршруту через VIP міжмережевого екрана. У межах мого продакшн-володіння я зіставив оптичні сповіщення SolarWinds із трасуваннями Wireshark із самими TCP SYN, провів молодшого інженера через перевірку AOS-CX `radius-dyn-authorization` і переваг BGP AS-path та написав Python-скрипт аудиту інвентарю й сертифікатів, який заблокував розсинхронізовані комутатори перед другою хвилею. Для сегментів інспекції PAN-OS та AWS TGW я прозоро окреслив доказову базу: відтворив зіставлення Security Policy для pre-NAT проти post-NAT і втрати через міжзонний `ApplianceModeSupport` TGW в офлайн-лабораторіях, задокументував точні команди верифікації (`test security-policy-match`, VPC Flow Logs) і залучив регіонального керівника з безпеки для peer review до перемикання в продакшні.',
      followup: 'Як ви структуруєте 15-хвилинну передачу чергування при передачі активного інциденту P1 наступному регіону? Які запобіжники не дозволяють вашим Python-скриптам аудиту приховувати реальний операційний стан? Де саме ви проводите межу між продакшн-експлуатацією FortiGate і лабораторно перевіреним досвідом PAN-OS / AWS TGW?',
      criteria: [
        'Чітко розмежовує платформи з продакшн-володінням (Cisco/Aruba LAN/Wireless/ClearPass/AirWave, FortiGate, BGP/OSPF, dark fiber, Wireshark/PRTG/SolarWinds, Python) і знання PAN-OS та AWS Transit Gateway, підтверджені в лабораторіях, без перебільшень.',
        'Демонструє системну міжрівневу ізоляцію збоїв із кореляцією захоплення пакетів, стану control plane, NAC CoA, оптичного DOM і симетрії stateful-екранів.',
        'Інтегрує Python-автоматизацію попередніх перевірок, суворі передумови змін, розуміння операційних ризиків і детерміновані дедлайни відкату.',
        'Демонструє спокійне лідерство під час інцидентів англійською, безпечне делегування й наставництво молодших інженерів і чітке володіння ескалаціями в UTC.'
      ]
    },
    {
      roleTitle: 'Korporacyjny globalny inżynier infrastruktury (Enterprise Global Infrastructure Engineer)',
      groups: [
        'Odporność kampusu',
        'Dostęp Aruba',
        'Migracja sieci bezprzewodowych',
        'Polityki PAN-OS',
        'Eksploatacja firewalli',
        'BGP i WAN',
        'OSPF',
        'Dark fiber',
        'Tranzyt AWS',
        'Automatyzacja',
        'Reagowanie na incydenty',
        'Przywództwo i język angielski'
      ],
      questionOriginal: 'You are interviewing for an Enterprise Global Infrastructure Engineer role spanning multi-site Cisco/Aruba LAN/WAN/Wireless/ClearPass/AirWave, Palo Alto/FortiGate NGFWs, BGP/OSPF/dark fiber, Wireshark/PRTG/SolarWinds, Python automation, cloud transit, Tier-3 on-call, and mentoring regional engineers. During a global migration wave, a regional dark-fiber BGP failover triggers packet loss, ClearPass CoA delays, and a firewall session asymmetry question across Palo Alto and AWS Transit Gateway. Walk the panel through how you triage, mentor on-call engineers, automate pre-checks, and state your lab-versus-production boundaries honestly.',
      questionTranslated: 'Bierzesz udział w rozmowie na stanowisko Enterprise Global Infrastructure Engineer obejmujące wielooddziałowe sieci Cisco/Aruba LAN/WAN/Wireless/ClearPass/AirWave, zapory Palo Alto/FortiGate NGFW, BGP/OSPF/dark fiber, Wireshark/PRTG/SolarWinds, automatyzację w Pythonie, tranzyt chmurowy, dyżury Tier-3 oraz mentoring inżynierów regionalnych. Podczas globalnej fali migracji przełączenie regionalnego łącza dark-fiber BGP wywołuje utratę pakietów, opóźnienia ClearPass CoA oraz podejrzenie asymetrii sesji w Palo Alto i AWS Transit Gateway. Opisz komisji swój sposób triażu, mentoringu inżynierów dyżurnych, automatyzacji kontroli wstępnych oraz uczciwie określ granice między doświadczeniem laboratoryjnym a produkcyjnym.',
      short: 'Oddzielam natychmiastowe ograniczenie wpływu na usługę od udowodnienia przyczyny źródłowej za pomocą dwukierunkowych dowodów w warstwie pakietów oraz control plane w sieciach LAN, WAN, ClearPass i NGFW. Bezpośrednio odpowiadam za produkcyjne środowiska kampusowe i bezprzewodowe Cisco/Aruba, AirWave/ClearPass, FortiGate, BGP/OSPF, PRTG/SolarWinds, Wireshark oraz narzędzia zgodności w Pythonie, natomiast szczerze zaznaczam, że moja wiedza o Palo Alto PAN-OS i AWS Transit Gateway pochodzi z ustrukturyzowanych laboratoriów analizy pakietów i topologii offline, a nie z wieloletniej produkcji.',
      expanded: 'Najpierw określam promień rażenia i chronię ciągłość produkcji: porównuję zmiany liczników interfejsów i optyki w PRTG oraz SolarWinds ze stanem sieci bezprzewodowej w AirWave i znacznikami czasu ClearPass Access Tracker, aby wyizolować, czy ruch ginie w warstwie L1/L2 dark fiber, 802.1X CoA, zbieżności BGP/OSPF czy inspekcji stanowej zapory. Na moście incydentowym przydzielam inżynierom regionalnym lub młodszym bezpieczne zadania wyłącznie do odczytu — na przykład ukierunkowane przechwytywanie ruchu w Wireshark, odczyt mocy optycznej SFP DOM lub weryfikację BGP received-routes — zachowując wyłączne uprawnienia do zmian oraz jasne terminy rollbacku w UTC. Przed wdrożeniem poprawki uruchamiam kontrole zgodności w Pythonie (spójność native VLAN na trunkach, dozwolone VLAN-y, wygasanie certyfikatów, symetria sąsiedztw) i wymagam deterministycznych punktów wycofania. Tam, gdzie architektura wkracza w ocenę NAT/stref Palo Alto PAN-OS lub inspekcję między strefami dostępności w trybie AWS Transit Gateway Appliance Mode, jawnie oddzielam moje produkcyjne doświadczenie z FortiGate i sieci kampusowych od zweryfikowanych w laboratorium prac z PAN-OS oraz AWS, dowodząc przenoszalności kompetencji przez precyzyjne omówienie dopasowania pre-NAT IP i post-NAT strefy, kontrolę powrotu asymetrycznego i etapowy plan walidacji przed dotknięciem ruchu produkcyjnego.',
      example: 'Podczas przełączeń kampusów w wielu krajach (48 lokalizacji w EMEA) przełączenie dark fiber skierowało ruch regionalny na zapasowego operatora, podczas gdy przekroczenia czasu ClearPass CoA pozostawiły świeżo obrazowane laptopy w kwarantannie, a ruch przez VIP zapory uległ zawieszeniu w pętli hairpin. W ramach moich kompetencji produkcyjnych skorelowałem alarmy optyczne SolarWinds ze śladami Wireshark zawierającymi wyłącznie TCP SYN, poprowadziłem młodszego inżyniera przez sprawdzenie AOS-CX `radius-dyn-authorization` i preferencji BGP AS-path oraz napisałem skrypt audytu inwentarza i certyfikatów w Pythonie, który zatrzymał rozjechane przełączniki przed drugą falą. W odniesieniu do segmentów inspekcji PAN-OS i AWS TGW przedstawiłem dowody przejrzyście: odtworzyłem dopasowanie Security Policy pre-NAT względem post-NAT oraz odrzucenia między-AZ przy `ApplianceModeSupport` na TGW w laboratoriach offline, udokumentowałem dokładne polecenia weryfikacyjne (`test security-policy-match`, VPC Flow Logs) i zaangażowałem regionalnego lidera bezpieczeństwa do przeglądu koleżeńskiego przed przełączeniem produkcyjnym.',
      followup: 'Jak organizujesz 15-minutowe przekazanie aktywnego incydentu P1 kolejnemu regionowi na dyżurze? Jakie zabezpieczenia powstrzymują Twoje skrypty audytowe w Pythonie przed maskowaniem rzeczywistego stanu operacyjnego? Gdzie dokładnie stawiasz granicę między produkcyjnym utrzymaniem FortiGate a laboratoryjnym doświadczeniem z PAN-OS i AWS TGW?',
      criteria: [
        'Wyraźnie oddziela platformy posiadane produkcyjnie (Cisco/Aruba LAN/Wireless/ClearPass/AirWave, FortiGate, BGP/OSPF, dark fiber, Wireshark/PRTG/SolarWinds, Python) od zweryfikowanej laboratoryjnie wiedzy o PAN-OS i AWS Transit Gateway bez przesady.',
        'Wykazuje systematyczną izolację usterek pomiędzy warstwami, korelując zrzuty pakietów, stan control plane, NAC CoA, parametry optyczne DOM oraz symetrię zapor stanowych.',
        'Łączy wstępne kontrole automatyzacji w Pythonie, rygorystyczne warunki wstępne zmian, świadomość ryzyka operacyjnego i deterministyczne terminy rollbacku.',
        'Prezentuje opanowane przywództwo incydentowe po angielsku, bezpieczne delegowanie i mentoring młodszych inżynierów oraz jasną odpowiedzialność eskalacyjną w UTC.'
      ]
    }
  );


  // =========================================================================
  // PHASE CASES (0..9 of 40)
  // =========================================================================
  regPhaseCase(
    'advanced-nat-patterns',
    'One SaaS destination exhausts a shared translation pool',
    {
      title: 'Одне призначення SaaS вичерпує спільний пул трансляції адрес',
      platform: 'PAN-OS 12.1 • ємність DIPP залежить від моделі',
      risk: 'Зміна вихідної ідентичності може порушити списки дозволених адрес у партнерів. Обмежуйте валідацію низьким навантаженням у межах авторизованої лабораторії.',
      status: 'Симульований інцидент • документацію вендора перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Входи користувачів із філій періодично зриваються під час зміни робочої зміни. Наявні сеанси та інший веб-трафік продовжують працювати.',
      topology: '48 філій → зона trust → єдина адреса DIPP 203.0.113.8 → ERP 198.51.100.40 TCP/443',
      symptoms: 'Після консолідації провайдером кількох сервісних адрес в одну кінцеву точку нові підключення до ERP завершуються збоєм на піку паралельності. Загальне завантаження таблиці сеансів залишається помірним.',
      flow: 'Новий пакет SYN потребує унікального трансльованого кортежу для конкретного призначення. Механізм oversubscription може повторно використовувати трансльовану адресу й порт лише для різних призначень. Концентрація трафіку на одній віддаленій адресі та порту усуває це джерело повторного використання.',
      hypotheses: 'Обмеження з’єднань з боку провайдера зазвичай дозволяло б спробі потоку дійти до нього. Переповнення таблиці сеансів зачепило б більше різних призначень. Дефіцит у спільному пулі трансляції має збігатися з помилками виділення портів саме на обраному правилі NAT.',
      workflow: '1. Зіставте помилки клієнтів із журналами Traffic і System. Підтвердьте початкову адресу призначення, політику NAT і трансльовану адресу успішних з’єднань.\n2. Порівняйте кількість паралельних сеансів на одне призначення з помилками трансляції та загальною ємністю. Використовуйте show session info для загального контексту.\n3. Перевірте, чи доходять невдалі спроби до провайдера. На малому обсязі незалежно перевірте обидві авторизовані трансльовані адреси. Використовуйте синтетичний піковий запис замість створення флуду.',
      cause: 'Пул був розрахований за загальною кількістю сеансів і номінальним коефіцієнтом повторного використання. Консолідація кінцевих точок створила «гаряче» призначення, де однакові трансльовані кортежі джерела більше не могли ділитися між різними цілями.',
      fix: 'Зарезервуйте та замаршрутизуйте додаткову вихідну адресу, оновіть списки дозволених адрес у провайдера та протестуйте розширений пул на одній пілотній філії. Промоделюйте пікову кількість з’єднань на один віддалений кортеж і перевірте обмеження конкретної моделі.',
      rollback: 'Якщо другій адресі бракує зворотного трафіку або погодження вищестоящого провайдера, поверніть точкову зміну NAT для нових сеансів. Залиште активною погоджену вихідну адресу й урахуйте сеанси, що ще використовують пілотне зіставлення.',
      validate: 'Перевірте нові входи під час типової зміни, збереження встановлених сеансів, розпізнавання джерела на боці провайдера та частоту помилок виділення за хвилину. Порівняйте з контрольним застосунком.',
      prevent: 'Відстежуйте концентрацію призначень і попит на пул трансляції для кожного сервісу окремо. Додавайте перевірку консолідації кінцевих точок до перегляду змін провайдерів.',
      questions: 'Чому наполовину заповнена таблиця сеансів може співіснувати зі збоями трансляції? Який розподіл призначень робить оцінку ємності з урахуванням повторного використання надто оптимістичною? Як поетапно ввести нові адреси джерела без втрати покриття в списках дозволу?'
    },
    {
      title: 'Jedno miejsce docelowe SaaS wyczerpuje współdzieloną pulę translacji',
      platform: 'PAN-OS 12.1 • pojemność DIPP zależna od modelu',
      risk: 'Zmiana adresu źródłowego może zakłócić listy zezwoleń u partnerów. Utrzymuj walidację przy niskim natężeniu ruchu i ograniczoną do autoryzowanego laboratorium.',
      status: 'Symulowany incydent • dokumentację producenta zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Logowania z oddziałów sporadycznie zawodzą podczas zmiany zmiany roboczej. Istniejące sesje i pozostały ruch przeglądarkowy działają poprawnie.',
      topology: '48 oddziałów → strefa trust → pojedynczy adres DIPP 203.0.113.8 → ERP 198.51.100.40 TCP/443',
      symptoms: 'Po skonsolidowaniu przez dostawcę wielu adresów usługi w jeden punkt końcowy nowe połączenia do ERP zawodzą w szczycie współbieżności. Ogólne wykorzystanie tablicy sesji pozostaje umiarkowane.',
      flow: 'Nowy pakiet SYN wymaga unikalnej przetranslowanej krotki dla danego miejsca docelowego. Mechanizm oversubscription może ponownie użyć przetranslowanego adresu i portu wyłącznie dla różnych celów. Skupienie ruchu na jednym zdalnym adresie i porcie eliminuje możliwość ponownego użycia.',
      hypotheses: 'Limit połączeń po stronie dostawcy zazwyczaj pozwoliłby próbie przepływu dotrzeć do celu. Przeciążenie tablicy sesji dotknęłoby większej liczby różnych miejsc docelowych. Wyczerpanie współdzielonej puli translacji powinno zbiegać się z błędami alokacji w wybranej regule NAT.',
      workflow: '1. Powiąż błędy klientów z dziennikami Traffic i System. Potwierdź pierwotny adres docelowy, politykę NAT oraz adres po translacji używany w udanych sesjach.\n2. Porównaj równoległe sesje na jedno miejsce docelowe z błędami translacji i ogólną pojemnością. Użyj show session info jako ogólnego kontekstu.\n3. Sprawdź, czy nieudane próby docierają do dostawcy. Przy niskim ruchu zweryfikuj niezależnie oba autoryzowane adresy po translacji. Korzystaj z syntetycznego zapisu szczytowego zamiast generować zalew ruchu.',
      cause: 'Pula została zwymiarowana na podstawie łącznej liczby sesji i nominalnego współczynnika ponownego użycia. Konsolidacja punktów końcowych utworzyła gorący cel, dla którego identycznych krotek źródłowych po translacji nie można już było współdzielić.',
      fix: 'Zarezerwuj i rozgłoś dodatkowy adres wyjściowy, zaktualizuj listy zezwoleń u dostawcy i przetestuj rozszerzoną pulę pilotażowo w jednym oddziale. Zamodeluj szczytową liczbę połączeń na jedną zdalną krotkę i zweryfikuj limity konkretnego modelu.',
      rollback: 'Jeśli drugi adres nie ma ruchu powrotnego ani akceptacji nadrzędnego operatora, wycofaj ograniczoną zmianę NAT dla nowych sesji. Zachowaj aktywny oryginalny adres i uwzględnij sesje nadal korzystające z pilotażowego mapowania.',
      validate: 'Sprawdź nowe logowania podczas reprezentatywnej zmiany, przetrwanie nawiązanych sesji, rozpoznawanie źródła przez dostawcę oraz błędy alokacji na minutę. Porównaj z aplikacją kontrolną.',
      prevent: 'Monitoruj koncentrację miejsc docelowych oraz zapotrzebowanie na pulę translacji dla każdej usługi. Uwzględniaj konsolidację punktów końcowych w przeglądach zmian dostawców.',
      questions: 'Dlaczego w połowie pusta tablica sesji może współistnieć z błędami translacji? Jaki rozkład miejsc docelowych czyni szacunek pojemności oparty na ponownym użyciu zbyt optymistycznym? Jak etapowo wprowadzać nowe adresy źródłowe bez utraty pokrycia na listach zezwoleń?'
    }
  );

  regPhaseCase(
    'appid-userid-contentid',
    'Two people on one terminal server inherit the wrong identity',
    {
      title: 'Двоє користувачів на одному термінальному сервері успадковують хибну ідентичність',
      platform: 'PAN-OS 12.1 • підтримуваний агент Windows Terminal Server',
      risk: 'Некоректне визначення ідентичності може відкрити бізнес-дані. Використовуйте лише синтетичні облікові записи та не послаблюйте політики під час діагностики.',
      status: 'Симульований інцидент • документацію вендора перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Співробітники фінансового відділу періодично втрачають доступ до ERP. У перевірці політик один спільний хост фігурує під суперечливими іменами користувачів.',
      topology: 'Два авторизовані тестові сеанси → Windows-термінальний сервер 192.0.2.35 → PAN-OS User-ID → ERP 198.51.100.20:443',
      symptoms: 'Обидва користувачі успішно входять у систему. Рішення доступу змінюються після другого входу, хоча членство в групах каталогу не змінювалося.',
      flow: 'Агент на кінцевому вузлі пов’язує користувачів із діапазонами вихідних портів на спільній IP-адресі. Застосовний міжмережевий екран має зіставити спостережений кортеж із дійсним мапінгом перед оцінкою доступу на основі користувача.',
      hypotheses: 'Помилкові групи каталогу супроводжували б конкретний обліковий запис. Відсутність оновлення агента прибрала б мапінги на початковому сервері. Проміжний вузол із трансляцією адрес змінює спостережену адресу або порт джерела ще до пошуку в політиці.',
      workflow: '1. Зіставте нові термінальні сеанси з часом формування мапінгів агентом.\n2. Порівняйте вихідну IP-адресу й порт із кортежем, видимим на вході міжмережевого екрана. Перевірте користувача в журналі Traffic та спрацьоване правило для кожного запиту.\n3. Повторіть тест через ізольований маршрутизований шлях, що зберігає вихідні кортежі. Окремо перевірте членство в ролях і очищення мапінгу після виходу з сеансу.',
      cause: 'Під час консолідації мережі було введено проміжну трансляцію джерела. Мапінги IP-і-порту з термінального хоста перестали відповідати тому, що бачила точка застосування політики.',
      fix: 'Розмістіть контроль ідентичності до трансляції джерела або застосуйте затверджений маршрутизований дизайн, який зберігає вихідні кортежі до міжмережевого екрана. Перевірте підключення агента й мапінг користувачів перед увімкненням пілота.',
      rollback: 'Поверніть пілотний термінальний сервер на попередній погоджений шлях. Збережіть обмежену резервну політику та відкличте тимчасовий тестовий доступ.',
      validate: 'Запустіть перекривні сеанси обох користувачів, змініть порядок їх входу на зворотний і повторіть перевірку після завершення сеансу. Вимагайте точного імені користувача й правила для кожної нової транзакції ERP та відхилення неавторизованої ролі.',
      prevent: 'Документуйте місце виконання трансляції джерела відносно мапінгу ідентичності. Додавайте тести одночасної роботи кількох користувачів до міграцій кампусу та VDI.',
      questions: 'Чому мапінг лише за IP-адресою тут неоднозначний? Які докази відокремлюють проблему членства в групі від проблеми трансляції адрес? Що потрібно перевірити після закриття термінального сеансу?'
    },
    {
      title: 'Dwie osoby na jednym serwerze terminalowym dziedziczą błędną tożsamość',
      platform: 'PAN-OS 12.1 • wspierany agent Windows Terminal Server',
      risk: 'Błędne przypisanie tożsamości może narazić dane biznesowe. Używaj wyłącznie syntetycznych kont i nie osłabiaj polityki podczas diagnostyki.',
      status: 'Symulowany incydent • dokumentację producenta zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Pracownicy działu finansów okresowo tracą dostęp do ERP. W przeglądzie polityk jeden współdzielony host pojawia się pod niespójnymi nazwami użytkowników.',
      topology: 'Dwie autoryzowane sesje testowe → serwer terminalowy Windows 192.0.2.35 → PAN-OS User-ID → ERP 198.51.100.20:443',
      symptoms: 'Obaj użytkownicy logują się pomyślnie. Decyzje dostępu zmieniają się po drugim logowaniu, mimo że członkostwo w grupach katalogu pozostało niezmienione.',
      flow: 'Agent na serwerze końcowym wiąże użytkowników z zakresami portów źródłowych na współdzielonym adresie IP. Egzekwująca zapora musi skorelować obserwowaną krotkę z ważnym mapowaniem przed oceną reguły opartej na użytkowniku.',
      hypotheses: 'Błędne grupy katalogowe podążałyby za konkretnym kontem. Brak aktualizacji agenta usunąłby mapowania na oryginalnym serwerze. Pośredniczący węzeł tłumaczący adresy zmienia obserwowany adres źródłowy lub port jeszcze przed wyszukiwaniem w polityce.',
      workflow: '1. Skoreluj świeże sesje terminalowe z czasami mapowania po stronie agenta.\n2. Porównaj oryginalny adres źródłowy i port z krotką widoczną na wejściu zapory. Sprawdź użytkownika w dzienniku Traffic i dopasowaną regułę dla każdego żądania.\n3. Powtórz test przez odizolowaną ścieżkę routowaną zachowującą krotki źródłowe. Osobno zweryfikuj członkostwo w rolach i czyszczenie wpisów po wylogowaniu.',
      cause: 'Podczas konsolidacji sieci wprowadzono pośrednią translację adresu źródłowego. Mapowania IP oraz portu z serwera terminalowego przestały opisywać ruch obserwowany przez punkt egzekwowania polityki.',
      fix: 'Umieść egzekwowanie tożsamości przed translacją źródła lub zastosuj zatwierdzony projekt routowany zachowujący krotki źródłowe aż do zapory. Zweryfikuj połączenie agenta oraz mapowanie użytkowników przed uruchomieniem pilotażu.',
      rollback: 'Przywróć pilotażowy serwer terminalowy na poprzednią zatwierdzoną ścieżkę. Utrzymaj restrykcyjną politykę awaryjną i cofnij tymczasowy dostęp testowy.',
      validate: 'Uruchom nakładające się sesje obu użytkowników, odwróć kolejność logowania i przeprowadź test po wylogowaniu. Wymagaj poprawnej nazwy użytkownika oraz reguły dla każdej nowej transakcji ERP i odrzucenia nieuprawnionej roli.',
      prevent: 'Dokumentuj miejsca wykonywania translacji źródłowej względem mapowania tożsamości. Dodaj testy połączeń wieloużytkownikowych do migracji kampusu oraz VDI.',
      questions: 'Dlaczego mapowanie wyłącznie po adresie IP jest tu niejednoznaczne? Które dowody oddzielają problem przynależności do grupy od kwestii translacji adresów? Co należy przetestować po zamknięciu sesji terminalowej?'
    }
  );

  regPhaseCase(
    'vr-bgp-ospf-asymmetric',
    'A stale BGP witness prefix suppresses backup reachability',
    {
      title: 'Застарілий префікс-свідок BGP приглушує досяжність резервного майданчика',
      platform: 'PAN-OS 12.1 • класичний virtual router, ізольовані піри BGP',
      risk: 'Помилковий експорт маршруту здатен утворити чорну діру або небажаний транзит. Використовуйте лише приватні ASN і закриті лабораторні сеанси.',
      status: 'Симульований інцидент • документацію вендора перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Резервний центр обробки даних залишається онлайн, але віддалені філії не можуть виявити його префікс застосунку після ізоляції основного майданчика.',
      topology: 'Маркер основного вузла 192.0.2.10/32 → Loc-RIB резервного міжмережевого екрана → умовний експорт 198.51.100.0/24 → пір філії AS 65021',
      symptoms: 'Основний сусід BGP падає. Резервний сусід залишається в стані Established, проте очікувана мережа /24 відсутня нижче за течією.',
      flow: 'Умовне анонсування перевіряє задану умову маршруту в локальній таблиці BGP. Саме падіння сусіда не здатне прибрати префікс, доки інше джерело продовжує його постачати. Придатний сервісний маршрут далі проходить через фільтри експорту перед вибором найкращого маршруту нижче за течією.',
      hypotheses: 'Сервісний маршрут може бути непридатним локально, політика експорту може його відхиляти або другий шлях BGP може утримувати негативну умову хибною. Фільтр імпорту на віддаленій стороні залишив би префікс видимим у локальних вихідних анонсах.',
      workflow: '1. У розділі Network > Virtual Routers > More Runtime Stats порівняйте сервісний префікс і маркер у BGP Local RIB зі звичайною таблицею маршрутизації.\n2. Визначте обраний шлях маркера та кожне альтернативне джерело. Перевірте вихідне подання для конкретного піра.\n3. У від’єднаній топології відкличте лише небажаний маркер і спостерігайте за анонсуванням сервісу та найкращим шляхом унизу.',
      cause: 'Маршрутизатор агрегації поширив маркер, призначений представляти виключно основний майданчик застосунку. Маркер пережив втрату основного вузла й приглушив резервне анонсування.',
      fix: 'Обмежте генерацію та приймання маркера цільовим доменом відмови. Збережіть точковий фільтр експорту сервісу та вимагайте чинного шляху пересилання до резервного застосунку перед його анонсуванням.',
      rollback: 'Відновіть попередню умовну політику та фільтри пілотного піра, якщо з’являться несподівані префікси. Збережіть перевірений основний шлях перед відкликанням будь-якого резервного маршруту.',
      validate: 'Перевірте стани справності, втрати основного вузла та відновлення основного вузла. Для кожного зафіксуйте наявність маркера, вихідні префікси, встановлений унизу маршрут і успішну відповідь тестового застосунку.',
      prevent: 'Ведіть реєстр маршрутів-свідків із зазначенням дозволеного джерела походження, альтернативного поширення та припущень про здоров’я застосунку. Перевіряйте витік маркера під час кожного тренування.',
      questions: 'Навіщо перевіряти BGP Loc-RIB нарівні з таблицею пересилання? Як нижчестоячий пір може відрізнити приглушення анонсу від фільтрації на імпорт? Чи гарантує маркер готовність бази даних обслуговувати операції запису?'
    },
    {
      title: 'Przestarzały prefiks-świadek BGP tłumi osiągalność zapasowej lokalizacji',
      platform: 'PAN-OS 12.1 • klasyczny virtual router, odizolowani sąsiedzi BGP',
      risk: 'Błędny eksport może utworzyć czarną dziurę lub niezamierzony tranzyt. Używaj wyłącznie prywatnych numerów ASN oraz zamkniętych sesji laboratoryjnych.',
      status: 'Symulowany incydent • dokumentację producenta zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Zapasowe centrum danych pozostaje online, jednak zdalne oddziały nie mogą wykryć jego prefiksu aplikacji po odizolowaniu lokalizacji głównej.',
      topology: 'Znacznik główny 192.0.2.10/32 → Loc-RIB zapasowej zapory → warunkowy eksport 198.51.100.0/24 → sąsiad oddziału AS 65021',
      symptoms: 'Główny sąsiad BGP przestaje działać. Sąsiad zapasowy pozostaje w stanie Established, ale oczekiwany prefiks /24 nie pojawia się niżej w sieci.',
      flow: 'Rozgłaszanie warunkowe sprawdza skonfigurowany warunek trasy w lokalnej tablicy BGP. Sama awaria sąsiada nie usunie prefiksu, jeśli inne źródło nadal go dostarcza. Kwalifikująca się trasa usługi przechodzi następnie przez kontrolę eksportu przed wyborem najlepszej ścieżki w dół sieci.',
      hypotheses: 'Trasa usługi może nie kwalifikować się lokalnie, polityka eksportu może ją odrzucać albo druga ścieżka BGP utrzymuje warunek negatywny jako niespełniony. Zdalny filtr importu pozostawiłby prefiks widoczny w lokalnych rozgłoszeniach wychodzących.',
      workflow: '1. W Network > Virtual Routers > More Runtime Stats porównaj prefiks usługi oraz znacznik w BGP Local RIB ze zwykłą tablicą routingu.\n2. Zidentyfikuj wybraną ścieżkę znacznika i każde alternatywne źródło. Sprawdź widok wychodzący dla konkretnego sąsiada.\n3. W odłączonej topologii wycofaj wyłącznie niezamierzony znacznik i obserwuj rozgłaszanie usługi oraz najlepszą ścieżkę w dół sieci.',
      cause: 'Router agregacyjny rozpropagował znacznik mający reprezentować wyłącznie główną lokalizację aplikacji. Znacznik przetrwał utratę głównego ośrodka i stłumił rozgłoszenie zapasowe.',
      fix: 'Ogranicz generowanie i akceptację znacznika do właściwej domeny awarii. Utrzymaj wąski filtr eksportu usługi i wymagaj ważnej ścieżki przekazywania do aplikacji zapasowej przed jej rozgłoszeniem.',
      rollback: 'Przywróć poprzednią politykę warunkową i filtry pilotażowego sąsiada, jeśli pojawią się nieoczekiwane prefiksy. Zachowaj działającą ścieżkę główną przed wycofaniem jakiejkolwiek trasy zapasowej.',
      validate: 'Zweryfikuj stany poprawnej pracy, utraty lokalizacji głównej i jej przywrócenia. Dla każdego zapisz obecność znacznika, prefiksy wychodzące, trasę zainstalowaną niżej oraz udaną odpowiedź testowej aplikacji.',
      prevent: 'Prowadź rejestr tras-świadków z dopuszczalnym źródłem pochodzenia, alternatywną propagacją i założeniami co do kondycji aplikacji. Testuj wyciek znacznika przy każdym ćwiczeniu.',
      questions: 'Dlaczego warto badać BGP Loc-RIB oprócz tablicy przekazywania? W jaki sposób sąsiad poniżej może odróżnić stłumienie rozgłoszenia od filtrowania na imporcie? Czy obecność znacznika gwarantuje, że baza danych jest gotowa obsługiwać zapis?'
    }
  );

  regPhaseCase(
    'panos-cli-diagnostics-mastery',
    'Short packet-buffer peaks vanish in five-minute averages',
    {
      title: 'Короткі піки буфера пакетів зникають у п’ятихвилинних середніх',
      platform: 'PAN-OS 12.1 • лічильники dataplane різняться залежно від моделі',
      risk: 'Збирайте лише докази в режимі читання. Не навантажуйте пристрої та не змінюйте пороги захисту для відтворення інциденту.',
      status: 'Симульований інцидент • документацію вендора перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Короткочасні випадіння голосу та підгальмовування термінальних сеансів зачіпають кілька непов’язаних підмереж менше ніж на хвилину під час нічного вікна реплікації.',
      topology: 'Вузли резервного копіювання та інтерактивні клієнти → спільний dataplane міжмережевого екрана → обмежений стик WAN → резервний майданчик',
      symptoms: 'Графіки середньої пропускної здатності та завантаження CPU виглядають нормальними. Сповіщення системного журналу й скарги користувачів групуються навколо моменту запуску синхронізованих бекапів.',
      flow: 'Одночасні сплески прибувають швидше, ніж обмежений вихідний інтерфейс встигає їх передавати. Короткочасний попит на черги та буфери зачіпає сторонній трафік. Грубе усереднення приховує реальну тривалість і висоту піка.',
      hypotheses: 'Проблема радіоканалу супроводжувала б бездротових клієнтів. Самі втрати в мережі оператора можуть не викликати локального тиску на буфери. Сплеск робочого навантаження має збігатися з початком передачі, конкуренцією на виході та утилізацією з високою роздільністю за часом.',
      workflow: '1. Синхронізуйте годинники в даних міжмережевого екрана, застосунку й лічильників комутатора. Зафіксуйте напрямок та інтервал дискретизації.\n2. Порівняйте короткі знімки ресурсів із відкиданнями на інтерфейсі та розкладом резервного копіювання. Аналізуйте системні події з урахуванням налаштованого режиму захисту.\n3. Разом із власником навантаження порівняйте заздалегідь погоджений рознесений у часі запуск із тим самим обсягом переданих даних. Політики не змінюйте.',
      cause: 'Усі завдання резервного копіювання на майданчику було перенесено на однаковий час старту. Спільний вихідний канал перетворився на тимчасове вузьке місце, що погіршило якість сервісу під час збігу сплесків.',
      fix: 'Розведіть завдання в часі або застосуйте погоджений бюджет швидкості на боці відправника. Підтвердьте вкладання в дедлайни завершення та оцініть залишкову ємність під час відмови WAN, перш ніж розглядати розширення інфраструктури.',
      rollback: 'Поверніть пілотний розклад, якщо цілі відновлення не виконуються. Узгодьте замінне вікно з меншою паралельністю та збережіть початкові параметри захисту без змін.',
      validate: 'Порівняйте піки буфера з високою роздільністю, приріст відкидань, погіршення голосу та загальний час завершення на еквівалентних циклах. Вимагайте поліпшення без виходу бекапів за межі їхнього вікна відновлення.',
      prevent: 'Зберігайте принаймні один повний бізнес-цикл репрезентативних вимірювань, включно з піковими подіями. Фіксуйте спостереження з коротким інтервалом під час планових змін навантаження.',
      questions: 'Як низьке завантаження CPU може співіснувати з втратою пакетів? Яке спостереження послабило б гіпотезу переповнення буферів? Чому підвищення порога захисту є поганою першою реакцією на звичайну конкуренцію робочих навантажень?'
    },
    {
      title: 'Krótkie skoki bufora pakietów znikają w pięciominutowych średnich',
      platform: 'PAN-OS 12.1 • liczniki dataplane zależą od modelu',
      risk: 'Zbieraj wyłącznie dowody w trybie tylko do odczytu. Nie obciążaj urządzeń ani nie zmieniaj progów ochrony w celu odtworzenia incydentu.',
      status: 'Symulowany incydent • dokumentację producenta zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Przerwy w dźwięku i spowolnienia sesji terminalowych dotykają kilku niepowiązanych podsieci na mniej niż minutę podczas nocnego okna replikacji.',
      topology: 'Procesy kopii zapasowych i klienci interaktywni → wspólna płaszczyzna dataplane zapory → ograniczone łącze WAN → ośrodek zapasowy',
      symptoms: 'Średnie wykresy przepustowości oraz CPU wyglądają prawidłowo. Alerty w dzienniku systemowym i zgłoszenia użytkowników skupiają się wokół momentu startu zsynchronizowanych kopii zapasowych.',
      flow: 'Jednoczesne piki ruchu napływają szybciej, niż ograniczone łącze wyjściowe jest w stanie je wysłać. Przejściowe zapotrzebowanie na kolejki i bufory wpływa na ruch postronny. Zgrubne uśrednianie ukrywa zarówno czas trwania, jak i szczyt obciążenia.',
      hypotheses: 'Problem radiowy dotyczyłby wyłącznie klientów bezprzewodowych. Same straty po stronie operatora nie musiałyby powodować lokalnej presji buforów. Skok obciążenia roboczego powinien pokrywać się ze startem transferów, rywalizacją na wyjściu i utylizacją o dużej rozdzielczości czasowej.',
      workflow: '1. Wyrównaj zegary między zaporą, aplikacją i licznikami przełącznika. Zapisz kierunek oraz interwał próbkowania.\n2. Porównaj krótkie migawki zasobów z odrzuceniami na interfejsie oraz harmonogramem kopii. Czytaj zdarzenia systemowe w kontekście skonfigurowanego trybu ochrony.\n3. Z właścicielem obciążenia porównaj wcześniej zatwierdzone uruchomienie rozłożone w czasie dla tej samej objętości danych. Pozostaw politykę bez zmian.',
      cause: 'Wszystkie zadania kopii zapasowej w lokalizacji zostały przesunięte na tę samą godzinę startu. Wspólne łącze wyjściowe stało się chwilowym wąskim gardłem i jakość usług spadła podczas nakładającego się piku.',
      fix: 'Rozłóż zadania w czasie lub zastosuj zatwierdzony limit przepływności po stronie nadawcy. Potwierdź dotrzymanie terminów zakończenia i oceń pozostałą przepustowość na wypadek awarii WAN przed rozważeniem rozbudowy infrastruktury.',
      rollback: 'Przywróć pilotażowy harmonogram, jeśli cele odtworzenia nie zostaną dotrzymane. Skoordynuj zastępcze okno o niższej współbieżności i zachowaj pierwotne ustawienia ochrony nienaruszone.',
      validate: 'Porównaj szczyty buforów o wysokiej rozdzielczości, przyrost odrzuceń, zakłócenia głosu oraz całkowity czas wykonania na równoważnych cyklach. Wymagaj poprawy bez wydłużania kopii poza ich okno odtworzeniowe.',
      prevent: 'Przechowuj co najmniej jeden pełny cykl biznesowy reprezentatywnych pomiarów wraz ze zdarzeniami szczytowymi. Zbieraj próbki o krótkim interwale wokół planowanych zmian obciążenia.',
      questions: 'Jak niskie zużycie CPU może współistnieć z utratą pakietów? Jaka obserwacja osłabiłaby hipotezę presji buforów? Dlaczego podnoszenie progu ochrony jest złą pierwszą reakcją na zwykłą rywalizację obciążeń?'
    }
  );

  regPhaseCase(
    'ha-ap-vs-aa-split-brain',
    'Role promotion completes before the aggregate can forward',
    {
      title: 'Підвищення ролі завершується раніше, ніж агрегований канал починає пересилання',
      platform: 'PAN-OS 12.1 • active/passive, лише підтримувані моделі з aggregate Ethernet',
      risk: 'Зміна ролей є переривчастою операцією. Використовуйте ізольований стенд із незалежним консольним доступом. Ніколи не відключайте лінки heartbeat.',
      status: 'Симульований інцидент • документацію вендора перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Пара active/passive на периметрі кампусу швидко перемикає ролі, але транзакції клієнтів завмирають майже на хвилину після обслуговування.',
      topology: 'Пара кампусних комутаторів → окремі агрегати LACP до HA-вузлів A та B → DMZ-застосунок 198.51.100.20',
      symptoms: 'Вузол B стає активним за графіком. Його фізичні лінки вже були підняті, однак сусідній комутатор повідомляє, що агрегат починає пересилання значно пізніше.',
      flow: 'Вибори вузла, фізична несуча, узгодження LACP, збіжність таблиць пересилання та відновлення сеансів є окремими подіями. Саме значення Passive Link State Auto ще не означає, що попереднє узгодження LACP налаштоване й підтримується.',
      hypotheses: 'Відмова площини керування HA затримала б підвищення ролі або створила конфлікт ролей. Проблема синхронізації насамперед зачіпає наявні потоки. Затримка готовності агрегата здатна переривати як нові, так і наявні з’єднання одночасно.',
      workflow: '1. Порівняйте show high-availability state та стан інтерфейсів на обох вузлах.\n2. Зіставте партнера LACP на комутаторі, стан учасників і готовність агрегата з часом переходу ролі. Окремо перевірте дозвіл VLAN і переміщення MAC-адрес.\n3. В авторизованій лабораторії порівняйте незалежний потік нових запитів та одну встановлену передачу під час планового перемикання ролі.',
      cause: 'Резервний вузол утримував фізичний сигнал, але його агрегат не пройшов узгодження до підвищення ролі. Комутатор очікував на дійсний стан партнера LACP, перш ніж почати пересилання.',
      fix: 'Переконайтеся, що платформа підтримує пасивне попереднє узгодження LACP і що дизайн комутатора приймає очікувані ідентифікатори вузлів. Протестуйте підтримувану конфігурацію з Passive Link State Auto на дублюючій парі. Збережіть незалежний доступ керування.',
      rollback: 'Поверніть тестовий агрегат і параметри passive-link до затвердженого еталона, якщо узгодження або склад VLAN розходяться. Підтвердьте одного стабільного активного учасника перед наступним перемиканням.',
      validate: 'Виміряйте окремо час переходу ролі, час виходу агрегата на пересилання, перший успішний новий запит HTTPS і безперервність встановленої передачі. Вимагайте очікувані VLAN і справну синхронізацію HA після обох планових напрямків перемикання.',
      prevent: 'Додайте перевірку стану партнера на комутаторі та готовності агрегата до приймальних тестів HA. Фіксуйте таймери й залежності до оновлення ПЗ комутаторів або міжмережевих екранів.',
      questions: 'Чому фізичний стан лінка може вводити в оману? Яке спостереження відокремлює затримку агрегації від втрати сеансів? Які припущення на боці комутатора треба перевірити перед увімкненням попереднього узгодження?'
    },
    {
      title: 'Przejęcie roli kończy się zanim agregat zacznie przekazywać ruch',
      platform: 'PAN-OS 12.1 • active/passive, wyłącznie wspierane modele aggregate Ethernet',
      risk: 'Zmiany ról powodują przerwy w ruchu. Korzystaj z odłączonego stanowiska testowego z niezależnym dostępem konsolowym. Nigdy nie odłączaj łączy heartbeat.',
      status: 'Symulowany incydent • dokumentację producenta zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Brzegowa para active/passive kampusu szybko przełącza role, ale transakcje klientów zamierają na prawie minutę po pracach serwisowych.',
      topology: 'Para przełączników kampusowych → osobne agregaty LACP do węzłów HA A i B → aplikacja DMZ 198.51.100.20',
      symptoms: 'Węzeł B staje się aktywny zgodnie z planem. Jego łącza fizyczne były już podniesione, jednak sąsiedni przełącznik zgłasza, że agregat zaczyna przekazywać ruch znacznie później.',
      flow: 'Wybór roli węzła, nośna fizyczna, negocjacja LACP, zbieżność tablicy przekazywania oraz odtworzenie sesji to odrębne zdarzenia. Samo ustawienie Passive Link State Auto nie gwarantuje, że wstępna negocjacja LACP jest skonfigurowana i wspierana.',
      hypotheses: 'Awaria sterowania HA opóźniłaby promocję lub doprowadziła do konfliktu ról. Problem synchronizacji dotyka głównie istniejących przepływów. Opóźniona gotowość agregatu może przerwać jednocześnie nowe i istniejące połączenia.',
      workflow: '1. Porównaj show high-availability state oraz stan interfejsów na obu węzłach.\n2. Dopasuj partnera LACP przełącznika, stan członków i gotowość agregatu do czasu przełączenia roli. Osobno sprawdź listę VLAN oraz migrację adresów MAC.\n3. W autoryzowanym laboratorium porównaj niezależny strumień nowych żądań oraz jeden trwający transfer podczas zaplanowanej zmiany roli.',
      cause: 'Węzeł zapasowy utrzymywał nośną fizyczną, ale jego agregat nie był wynegocjowany przed przejęciem roli. Przełącznik oczekiwał na prawidłowy stan partnera LACP, zanim rozpoczął przekazywanie.',
      fix: 'Zweryfikuj, czy platforma wspiera pasywną wstępną negocjację LACP oraz czy projekt przełącznika akceptuje docelowe tożsamości węzłów. Przetestuj pilotażowo wspieraną konfigurację z Passive Link State Auto na bliźniaczej parze. Zachowaj niezależny dostęp zarządzający.',
      rollback: 'Przywróć testowy agregat i konfigurację passive-link do zatwierdzonej linii bazowej, jeśli negocjacja lub przynależność VLAN się rozjadą. Potwierdź pojedynczego stabilnego członka aktywnego przed kolejną zmianą.',
      validate: 'Zmierz osobno czas zmiany roli, czas rozpoczęcia przekazywania przez agregat, pierwsze udane nowe żądanie HTTPS oraz ciągłość trwającego transferu. Wymagaj oczekiwanych VLAN-ów i zdrowej synchronizacji HA po obu zaplanowanych kierunkach przełączenia.',
      prevent: 'Uwzględnij stan partnera po stronie przełącznika i gotowość agregatu w testach odbiorczych HA. Zapisz timery i zależności przed zmianą oprogramowania przełączników lub zapór.',
      questions: 'Dlaczego fizyczny stan łącza może być mylący? Jaka obserwacja oddziela opóźnienie agregacji od utraty sesji? Które założenia po stronie przełącznika trzeba zweryfikować przed włączeniem wstępnej negocjacji?'
    }
  );

  regPhaseCase(
    'day4-vpn-bootcamp',
    'A recovery gateway assigns valid client IPs with no route home',
    {
      title: 'Аварійний шлюз видає валідні IP клієнтам, але зворотний маршрут відсутній',
      platform: 'GlobalProtect • довідник пулу IP PAN-OS 10.2, перевіряйте цільовий реліз і клієнтський профіль',
      risk: 'Зміна пулу або володіння маршрутами здатна відключити користувачів. Використовуйте синтетичні облікові записи, тимчасові шлюзи та затверджений тестовий домен маршрутизації.',
      status: 'Симульований інцидент • документацію вендора перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Віддалені співробітники проходять автентифікацію й підключаються після зміни майданчика, але лише новий пул втрачає доступ до внутрішніх застосунків.',
      topology: 'Шлюз GlobalProtect → старий пул 192.0.2.0/26 або пілотний пул 192.0.2.64/26 → маршрутизатор ядра → ERP 198.51.100.20',
      symptoms: 'Уражений клієнт отримує адресу 192.0.2.70 і очікуваний split-маршрут. Другий клієнт із 192.0.2.10 досягає того самого сервера. Обидва належать до затвердженої групи користувачів.',
      flow: 'Клієнт направляє трафік ERP у тунель. Після декапсуляції шлюз пересилає вихідний IP клієнта. Шлюз з боку сервера має маршрутизувати цю видану адресу джерела назад до правильного термінатора VPN для stateful-повернення.',
      hypotheses: 'Помилка автентифікації завадила б встановленню тунелю. Відсутність маршруту доступу не дала б серверу побачити запит. Пошук зворотного маршруту, що залежить від адреси джерела, прямо вказує на неповне покриття зворотних префіксів.',
      workflow: '1. Порівняйте видані клієнтам адреси та маршрут до призначення на обох кінцевих точках.\n2. Зіставте користувача й джерело в журналах Traffic шлюзу. Підтвердьте отримання запиту на синтетичному сервері.\n3. Виконайте пошук маршрутів ядра в режимі читання для .10 та .70. Перевірте перекриття й володіння маршрутами з командою резервного майданчика перед формуванням змін.',
      cause: 'Пул резервного шлюзу розширили в другу мережу /26, проте первинний фільтр імпорту пропускав лише перший діапазон. Зворотний трафік для .70 пішов через хибний шлюз.',
      fix: 'Дозвольте виключно цільовий пілотний /26 із відповідного шлюзу-власника. Оновіть точкову політику імпорту та перевірте новий шлях на перекриття. Збережіть початковий пул під час поетапної перевірки.',
      rollback: 'Зупиніть видачу нових адрес із пілотного діапазону, якщо перевірки зворотного шляху не проходять. Звільніть тестових клієнтів перед відкликанням маршруту. Підтвердьте ємність перевіреного пулу та доступ до наявних застосунків.',
      validate: 'Перевірте нове з’єднання з кожного дозволеного діапазону та неавторизованого контрольного облікового запису. Перевірте двосторонні байти, коректний next hop у ядрі та відсутність несподіваних анонсів префіксів.',
      prevent: 'Генеруйте перед змінами порівняння між діапазонами пулів IPAM, конфігурацією шлюзу та дозволеними префіксами маршрутизації. Включайте аварійні пули до регулярного приймального тестування користувачів.',
      questions: 'Чому вхід на портал і шлюз може проходити успішно? Як відрізнити відсутню зворотну маршрутизацію від втрати локального split-маршруту? У якому випадку сумаризація пулів приховала б перекриття адрес філій?'
    },
    {
      title: 'Brama odzyskiwania przydziela poprawne IP klientom, lecz brakuje trasy powrotnej',
      platform: 'GlobalProtect • dokumentacja puli IP PAN-OS 10.2, zweryfikuj docelową wersję i profil klienta',
      risk: 'Zmiana puli lub własności tras może rozłączyć użytkowników. Używaj syntetycznych tożsamości, tymczasowych bram i zatwierdzonej testowej domeny routingu.',
      status: 'Symulowany incydent • dokumentację producenta zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Pracownicy zdalni przechodzą uwierzytelnianie i łączą się po zmianie lokalizacji, ale wyłącznie nowa pula traci dostęp do aplikacji wewnętrznych.',
      topology: 'Brama GlobalProtect → stara pula 192.0.2.0/26 lub pilotażowa pula 192.0.2.64/26 → router rdzeniowy → ERP 198.51.100.20',
      symptoms: 'Dotknięty klient otrzymuje adres 192.0.2.70 oraz oczekiwaną trasę split. Drugi klient o adresie 192.0.2.10 osiąga ten sam serwer. Obaj należą do zatwierdzonej grupy użytkowników.',
      flow: 'Klient kieruje ruch do ERP w głąb tunelu. Po dekapsulacji brama przekazuje oryginalny adres źródłowy klienta. Sieć po stronie serwera musi kierować ten przydzielony adres z powrotem do właściwego terminatora VPN dla zachowania spójności sesji.',
      hypotheses: 'Błąd uwierzytelniania uniemożliwiłby zestawienie tunelu. Brak trasy docelowej sprawiłby, że serwer w ogóle nie zobaczyłby żądania. Wyszukiwanie trasy powrotnej zależne od źródła wprost wskazuje na niepełne pokrycie prefiksów powrotnych.',
      workflow: '1. Porównaj przydzielone adresy klientów i trasę docelową na obu punktach końcowych.\n2. Dopasuj użytkownika i adres źródłowy w dziennikach Traffic bramy. Potwierdź odebranie ruchu na syntetycznym serwerze docelowym.\n3. Wykonaj odczytowe sprawdzenie tablicy routingu w rdzeniu dla .10 i .70. Zweryfikuj nakładanie się adresacji oraz własność tras z zespołem ośrodka zapasowego przed zaproponowaniem zmiany.',
      cause: 'Pula bramy zapasowej została rozszerzona o drugi blok /26, lecz pierwotny filtr importu akceptował tylko pierwszy zakres. Ruch powrotny dla .70 trafiał do niewłaściwej bramy.',
      fix: 'Autoryzuj wyłącznie zamierzony pilotażowy blok /26 z bramy będącej jego właścicielem. Zaktualizuj ograniczoną politykę importu i sprawdź nową ścieżkę pod kątem nakładania się adresów. Zachowaj pierwotną pulę podczas etapowej weryfikacji.',
      rollback: 'Zatrzymaj przydzielanie nowych adresów z zakresu pilotażowego, jeśli sprawdzenie ścieżki powrotnej zawiedzie. Odprowadź klientów testowych przed wycofaniem trasy. Potwierdź pojemność sprawdzonej puli i dostęp do istniejących aplikacji.',
      validate: 'Przetestuj nowe połączenie z każdego dozwolonego zakresu oraz z nieuprawnionej tożsamości kontrolnej. Zweryfikuj dwukierunkowe liczniki bajtów, właściwy next hop w rdzeniu oraz brak nieoczekiwanych rozgłoszeń prefiksów.',
      prevent: 'Generuj przed zmianą porównanie zakresów pul IPAM, konfiguracji bramy i dozwolonych prefiksów routingu. Uwzględniaj pule awaryjne w rutynowych testach odbiorczych.',
      questions: 'Dlaczego logowanie do portalu i bramy może zakończyć się powodzeniem mimo usterki? Jak odróżnić brak routingu powrotnego od utraty lokalnej trasy split? Kiedy sumaryzacja pul ukryłaby nakładanie się adresacji oddziałów?'
    }
  );

  regPhaseCase(
    'roaming-80211kvr-airmatch-arm',
    'Voice interruptions after enabling EHT on an AP-700 pilot',
    {
      title: 'Переривання голосу після ввімкнення EHT у пілоті на AP-700',
      platform: 'Aruba 700 Series · AOS 10.7.x · настанови Central On-Premises 3.0.4.x',
      risk: 'Зміна профілю здатна відключити кожного клієнта, що його використовує. Використовуйте клоновану лабораторну WLAN із незалежним каналом керування.',
      status: 'Симульована хронологія. Обмеження вендора перевірено. Тестування на реальних трубках не проводилося.',
      impact: 'Пілот на восьми терміналах перевищує погоджену паузу застосунку 150 мс при перетині проходів. Стаціонарні дзвінки проходять без збоїв.',
      topology: 'Дві точки доступу серії 700, AOS 10.7.x, один кластер і домен мобільності. Обидві виконують bridge голосового VLAN 210 до одного шлюзу. ClearPass виконує корпоративну автентифікацію.',
      symptoms: 'Термінал зберігає свою IP-адресу, але щоразу на переході запускає повну повторну автентифікацію. Голос переривається на пів секунди.',
      flow: 'Клієнт обирає точку B, узгоджує параметри безпеки, завершує автентифікацію та відновлює трафік. Інтервал EAP тривалістю 435 мс формує більшу частину 522-мілісекундного розриву.',
      hypotheses: 'Порівняйте підтримку FT клієнтом, невідповідність доменів мобільності, повільний AAA та конкретне програмне обмеження точки доступу. Рівень сигналу не дозволяє їх розрізнити.',
      workflow: '1. Зіставте часові мітки термінала й BSSID між живими подіями, авторизованим лабораторним захопленням асоціації та Access Tracker.\n2. Порівняйте анонсовані набори автентифікації з очікуваними налаштуваннями FT. Перевірте версії обох сторін.\n3. Пройдіть тим самим маршрутом із вимкненим EHT в ізольованому профілі. Порівняйте частоту повних обмінів EAP та паузи застосунку.',
      cause: 'Задокументована комбінація серії 700 з увімкненим EHT і AOS 10.7.x не підтримує 802.11r. Встановлений прапорець у налаштуваннях помилково сприйняли за реально узгоджену можливість FT.',
      fix: 'Залиште перевірений профіль без EHT для цієї групи терміналів. Якщо EHT потрібен обов’язково, спершу перевірте підтримуваний реліз AOS 10.8.x або новіший на окремій парі AP. Окремо протестуйте MLO.',
      rollback: 'Поверніть записаний голосовий профіль на обидві пілотні AP і переконайтеся, що обидві працюють. Утримуйте спільні продакшн-профілі поза тестовою групою.',
      validate: 'Виконайте десять проходів в обох напрямках із тим самим пристроєм, навантаженням і маршрутом. Підтвердьте узгоджений FT, незмінний шлюз і відсутність виміряних переривань застосунку понад локальну вимогу 150 мс.',
      prevent: 'Ведіть матрицю сумісності за сімейством AP, точною версією ПЗ, прошивкою клієнта, набором безпеки, FT, EHT і MLO. Додавайте дзвінок у русі до приймального тестування релізу.',
      questions: 'Чому прискорення RADIUS не відновлює FT? Які радіоефірні докази відрізняють FT від звичайної реасоціації? Що обґрунтувало б повторне ввімкнення EHT?'
    },
    {
      title: 'Przerwy w transmisji głosu po włączeniu EHT w pilotażu AP-700',
      platform: 'Aruba serii 700 · AOS 10.7.x · wytyczne Central On-Premises 3.0.4.x',
      risk: 'Zmiana profilu może rozłączyć każdego korzystającego z niego klienta. Użyj sklonowanego laboratoryjnego WLAN z niezależną ścieżką zarządzania.',
      status: 'Symulowana oś czasu. Ograniczenie producenta sprawdzone. Nie prowadzono prób na żywych słuchawkach.',
      impact: 'Pilotaż na ośmiu słuchawkach przekracza uzgodnioną przerwę aplikacji wynoszącą 150 ms na granicach alejek. Połączenia stacjonarne przechodzą bez zakłóceń.',
      topology: 'Dwa punkty dostępowe serii 700, AOS 10.7.x, jeden klaster i domena mobilności. Oba mostkują głosowy VLAN 210 do tej samej bramy. ClearPass obsługuje uwierzytelnianie korporacyjne.',
      symptoms: 'Słuchawka zachowuje adres IP, lecz przy każdym przejściu rozpoczyna pełne uwierzytelnianie od nowa. Rozmowy są przerywane na pół sekundy.',
      flow: 'Klient wybiera B, negocjuje zabezpieczenia, kończy uwierzytelnianie i wznawia ruch. Trwająca 435 ms wymiana EAP odpowiada za większość 522-milisekundowej przerwy.',
      hypotheses: 'Porównaj obsługę FT po stronie klienta, niezgodność domen mobilności, powolne AAA oraz konkretne ograniczenie oprogramowania AP. Sam poziom sygnału nie pozwala ich odróżnić.',
      workflow: '1. Dopasuj znaczniki czasu słuchawki i BSSID pomiędzy zdarzeniami na żywo, autoryzowanym laboratoryjnym zrzutem asocjacji i Access Trackerem.\n2. Porównaj rozgłaszane zestawy uwierzytelniania z zamierzonymi ustawieniami FT. Zweryfikuj obie wersje oprogramowania.\n3. Przejdź tę samą trasę z wyłączonym EHT na odizolowanym profilu. Porównaj częstotliwość pełnych wymian EAP i przerwy aplikacji.',
      cause: 'Udokumentowana kombinacja AP serii 700, włączonego EHT oraz AOS 10.7.x nie obsługuje 802.11r. Zaznaczona opcja w interfejsie została błędnie uznana za faktycznie negocjowaną funkcję FT.',
      fix: 'Zachowaj przetestowany profil bez EHT dla tej grupy urządzeń. Jeśli EHT jest wymagane, najpierw zweryfikuj wspierane wydanie AOS 10.8.x lub nowsze na osobnej parze AP. Osobno sprawdź MLO.',
      rollback: 'Przywróć zapisany profil głosowy na dwa pilotażowe punkty dostępowe i potwierdź ich poprawne działanie. Trzymaj współdzielone profile produkcyjne poza grupą testową.',
      validate: 'Wykonaj dziesięć przejść w każdym kierunku tym samym urządzeniem, przy tym samym obciążeniu i na tej samej trasie. Potwierdź wynegocjowany FT, niezmienioną bramę oraz brak przerw aplikacji powyżej lokalnego limitu 150 ms.',
      prevent: 'Prowadź macierz zgodności według rodziny AP, dokładnego wydania systemu, firmware’u klienta, zestawu zabezpieczeń, FT, EHT oraz MLO. Włącz test rozmowy w ruchu do akceptacji nowych wydań.',
      questions: 'Dlaczego szybszy RADIUS nie przywraca działania FT? Jakie dowody z eteru odróżniają FT od zwykłej reasocjacji? Co uzasadniałoby ponowne włączenie EHT?'
    }
  );

  regPhaseCase(
    'wifi6e-7-rf-design',
    'A 6 GHz survey misses an active non-PSC radio',
    {
      title: 'Радіообстеження 6 GHz пропускає активний радіомодуль поза каналами PSC',
      platform: 'ArubaOS 8 · потрібне обладнання з підтримкою 6 GHz та регуляторний файл',
      risk: 'Виконуйте лише пасивне спостереження. Не змінюйте налаштування країни та не випромінюйте на неавторизованих частотах.',
      status: 'Симульовані вимірювання. Прапори каналів Aruba та інтервал PSC перевірено. Поведінка адаптера обстеження є лабораторним припущенням.',
      impact: 'Підрядник рекомендує встановити три нові точки доступу після виявлення уявної прогалини покриття. Наявні клієнти стабільно передають дані у спірних точках.',
      topology: 'Тестова AP на ArubaOS 8 із радіомодулем 6 GHz, підключений клієнт і окремий адаптер обстеження в тому самому авторизованому регуляторному домені.',
      symptoms: 'Короткий прохід виявлення пропускає цільовий BSSID. Триваліше пасивне спостереження в тій самій позиції фіксує регулярні маяки (beacons) і стабільний рівень сигналу.',
      flow: 'Лише канали, які відвідав адаптер, дають прямі спостереження маяків. Підключений клієнт, уже налаштований на канал AP, не повторює той самий процес пошуку.',
      hypotheses: 'Радіомодуль може бути вимкненим, приймач може не підтримувати канал, локальний регуляторний перелік може відрізнятися або пресет обстеження може пропускати непріоритетні канали.',
      workflow: '1. Зафіксуйте чинну країну, діапазон, основний канал і ширину смуги на AP. Номери каналів повторюються між різними діапазонами.\n2. Порівняйте відвідані частоти з фактичним BSSID. Відокремте дозволеність у країні від переважного сканування.\n3. Повторіть вимірювання на тій самій висоті й орієнтації з повним легальним пасивним скануванням. Окремо виміряйте холодне виявлення на цільових клієнтах.',
      cause: 'Пресет обстеження пропустив дозволений основний канал. Переважні канали сканування утворюють підмножину з кроком 80 MHz. Точка доступу не припиняла передавання.',
      fix: 'Повторіть обстеження проблемних точок із задокументованим переліком каналів і часом прослуховування (dwell time). Перехід на переважний основний канал розглядайте лише тоді, коли холодне виявлення репрезентативних клієнтів лишається поганим і частотний план це дозволяє.',
      rollback: 'Відновіть пресет обстеження після збереження обох наборів даних. Якщо ізольований радіомодуль переналаштовували, поверніть його попереднє дозволене призначення та підтвердьте роботу сервісу.',
      validate: 'Порівняйте три спроби холодного виявлення для кожного сімейства клієнтів, пасивне спостереження маяків і тестову транзакцію в кожній спірній точці. Звітуйте про затримку виявлення окремо від рівня сигналу вже підключеного клієнта.',
      prevent: 'Додавайте регуляторний профіль, можливості адаптера, перелік відвіданих каналів і налаштування часу dwell до кожного звіту. Позначайте невідвідані канали як невиміряні.',
      questions: 'Чи може дозволений канал не мати прапора PSC? Чому активний клієнт здатен маскувати проблему виявлення? Які докази обґрунтували б зміну плану RF?'
    },
    {
      title: 'Pomiar 6 GHz pomija aktywne radio spoza kanałów PSC',
      platform: 'ArubaOS 8 · wymagany sprzęt 6 GHz oraz plik regulacyjny',
      risk: 'Wykonuj wyłącznie pasywną obserwację. Nie zmieniaj ustawień kraju ani nie nadawaj na nieautoryzowanych częstotliwościach.',
      status: 'Symulowane pomiary. Flagi kanałów Aruba i odstępy PSC sprawdzone. Zachowanie adaptera pomiarowego stanowi założenie laboratoryjne.',
      impact: 'Wykonawca zaleca montaż trzech nowych punktów dostępowych po stwierdzeniu pozornej luki w zasięgu. Obecni klienci utrzymują transfer danych w kwestionowanych punktach.',
      topology: 'Testowy AP z ArubaOS 8 i radiem 6 GHz, podłączony klient oraz osobny adapter pomiarowy w tej samej autoryzowanej domenie regulacyjnej.',
      symptoms: 'Krótki przebieg wykrywania pomija docelowy BSSID. Dłuższa obserwacja pasywna w tym samym punkcie wykrywa regularne ramki beacon i stabilny sygnał.',
      flow: 'Jedynie kanały odwiedzone przez adapter dostarczają bezpośrednich obserwacji ramek beacon. Klient już połączony i dostrojony do AP nie powtarza tego samego procesu wykrywania.',
      hypotheses: 'Radio może być wyłączone, odbiornik może nie obsługiwać kanału, lokalna lista regulacyjna może się różnić albo preset pomiarowy pomija kanały niepreferowane.',
      workflow: '1. Zapisz aktywny kraj, pasmo, kanał podstawowy oraz szerokość na AP. Numery kanałów powtarzają się pomiędzy pasmami.\n2. Porównaj odwiedzone częstotliwości z rzeczywistym BSSID. Odróżnij legalność w danym kraju od skanowania preferowanego.\n3. Powtórz pomiar na tej samej wysokości i w tej samej orientacji z pełnym legalnym skanowaniem pasywnym. Osobno zmierz wykrywanie na zimno na docelowych klientach.',
      cause: 'Preset pomiarowy pominął ważny kanał podstawowy. Preferowane kanały skanowania tworzą podzbiór rozmieszczony co 80 MHz. Punkt dostępowy nie przestał nadawać.',
      fix: 'Powtórz pomiary w spornych punktach z udokumentowanym pokryciem kanałów i czasem nasłuchu (dwell time). Rozważ preferowany kanał podstawowy wyłącznie wtedy, gdy wykrywanie przez reprezentatywnych klientów nadal jest słabe i pozwala na to plan kanałowy.',
      rollback: 'Przywróć preset pomiarowy po zachowaniu obu zestawów danych. Jeśli odizolowane radio było przestrajane, przywróć jego poprzednie legalne przypisanie i potwierdź działanie usługi.',
      validate: 'Porównaj trzy próby wykrywania na zimno dla każdej rodziny klientów, pasywną obserwację beaconów oraz transakcję testową w każdym spornym punkcie. Raportuj opóźnienie akwizycji osobno od siły sygnału połączonego klienta.',
      prevent: 'Dołączaj profil regulacyjny, możliwości adaptera, odwiedzone kanały i parametry czasu dwell do każdego raportu. Oznaczaj nieodwiedzone kanały jako niezmierzone.',
      questions: 'Czy prawidłowy kanał może nie mieć flagi PSC? Dlaczego aktywny klient potrafi zamaskować problem z wykrywaniem? Które dowody uzasadniałyby zmianę planu RF?'
    }
  );

  regPhaseCase(
    'wireless-tshoot-aos10-migration',
    'A bridged scanner crosses a building boundary and loses its session',
    {
      title: 'Сканер у режимі bridge перетинає межу будівлі та втрачає сеанс',
      platform: 'AOS 10 · локально бриджована WLAN між маршрутизованими будівлями',
      risk: 'Зміна режиму пересилання перериває активні сеанси. Використовуйте тестові облікові записи, ізольований застосунок і виділену групу AP.',
      status: 'Симульоване трасування транзакції. Вимоги до адресації в режимі bridge перевірено за офіційною документацією.',
      impact: 'Складські сканери втрачають поточну транзакцію комплектації на вході між двома будівлями. Повторення транзакції загрожує дублюванням відправлення.',
      topology: 'AP-A бриджує VLAN 120 у будівлі A (192.0.2.0/25 через .1). AP-B бриджує окремий VLAN 120 у будівлі B (192.0.2.128/25 через .129). Між ними проходить маршрутизована межа.',
      symptoms: 'Асоціація відбувається успішно в обох будівлях. Сканер короткий час утримує 192.0.2.20 на точці B. Після оновлення адреси на 192.0.2.150 він може розпочати нову транзакцію, але попереднє з’єднання обривається.',
      flow: 'Нова точка доступу пересилає кадри в інший широкомовний домен. Нова адресація відновлює маршрутизовану досяжність, але встановлене TCP-з’єднання не може просто змінити свою адресу джерела.',
      hypotheses: 'Повільна радіоавтентифікація, неправильне призначення ролі, недоступний DHCP або проєктована межа Layer 3 — усе це відповідає початковому звіту про невдалий роумінг.',
      workflow: '1. Зіставте час зміни BSSID із подіями DHCP та застосунку.\n2. Простежте VLAN 120 до шлюзу термінації в кожній будівлі. Порівняйте префікси та MAC-адреси шлюзів.\n3. Як контроль протестуйте роумінг між двома AP у сегменті A. Порівняйте неперервність старого сеансу та доступність нового сервісу.',
      cause: 'Однакові SSID та VLAN ID не зберігають одну підмережу клієнта через маршрутизовану межу. Роумінг у цьому режимі bridge AOS 10 вимагає отримання нової адресації.',
      fix: 'Якщо безперервність сеансу є обов’язковою, проведіть пілот підтримуваного тунельованого дизайну, який зберігає мережу клієнта в обох будівлях. В іншому разі явно зафіксуйте повторне отримання адреси та безпечне відновлення транзакції як вимоги до застосунку.',
      rollback: 'Відновіть вихідне пілотне призначення пересилання, шлюз і шляхи DHCP. Повторно підключіть лише тестові сканери та узгодьте незавершені синтетичні транзакції перед повторним виконанням.',
      validate: 'Пройдіть в обох напрямках і зафіксуйте адресу, шлюз за замовчуванням, ID транзакції та результат на сервері. Вимагайте рівно одного завершення на кожну надіслану операцію та окремо перевірте локальний сервіс під час симульованої втрати каналу до контролера.',
      prevent: 'Наносьте фактичні межі Layer 2 на карту поруч із фізичними маршрутами пересування. Документуйте, які застосунки потребують незмінної адреси, ще до вибору режиму пересилання.',
      questions: 'Чому сам лише 802.11r не усунув би цю несправність? Що доводить успішний новий запит HTTPS? Як запобігти дублюванню бізнес-транзакцій?'
    },
    {
      title: 'Skaner w trybie bridge przekracza granicę budynku i traci sesję',
      platform: 'AOS 10 · lokalnie mostkowana sieć WLAN pomiędzy routowanymi budynkami',
      risk: 'Zmiany trybu przekazywania przerywają aktywne sesje. Korzystaj z tożsamości testowych, odizolowanej aplikacji i dedykowanej grupy AP.',
      status: 'Symulowany ślad transakcji. Wymagania adresacji w trybie bridge sprawdzone w oficjalnej dokumentacji.',
      impact: 'Skanery magazynowe tracą bieżącą transakcję kompletacji w przejściu między dwoma budynkami. Powtórzenie transakcji grozi zduplikowanym zgłoszeniem.',
      topology: 'AP-A mostkuje VLAN 120 w budynku A (192.0.2.0/25 przez .1). AP-B mostkuje odrębny VLAN 120 w budynku B (192.0.2.128/25 przez .129). Rozdziela je granica routowana.',
      symptoms: 'Asocjacja udaje się w obu budynkach. Skaner przez chwilę zachowuje adres 192.0.2.20 na AP-B. Po odnowieniu do 192.0.2.150 potrafi uruchomić nową transakcję, ale wcześniejsze połączenie zostaje zerwane.',
      flow: 'Nowy punkt dostępowy przekazuje ramki do innej domeny rozgłoszeniowej. Nowa adresacja przywraca routowaną osiągalność, jednak zestawione połączenie TCP nie może po prostu zmienić swojego adresu źródłowego.',
      hypotheses: 'Powolne uwierzytelnianie radiowe, błędne przypisanie roli, niedostępny DHCP oraz celowo zaprojektowana granica Layer 3 pasują do wstępnego zgłoszenia nieudanego roamingu.',
      workflow: '1. Porównaj czas zmiany BSSID ze zdarzeniami DHCP i aplikacji.\n2. Prześledź VLAN 120 do jego bramy końcowej w każdym budynku. Porównaj prefiksy oraz adresy MAC bram.\n3. Jako test kontrolny sprawdź roaming między dwoma AP w segmencie A. Porównaj ciągłość starej sesji i dostęp do nowej usługi.',
      cause: 'Identyczne identyfikatory SSID i VLAN ID nie zachowują jednej podsieci klienta ponad granicą routowaną. Roaming w tym trybie bridge AOS 10 wymaga uzyskania nowej adresacji.',
      fix: 'Dla obowiązkowej ciągłości sesji przeprowadź pilotaż wspieranego projektu tunelowanego utrzymującego sieć klienta w obu budynkach. W przeciwnym razie uczyń ponowne pozyskanie adresu i bezpieczne wznowienie transakcji jawnymi wymaganiami wobec aplikacji.',
      rollback: 'Przywróć pierwotne pilotażowe przypisanie przekazywania, bramę oraz ścieżki DHCP. Zreassocjuj wyłącznie skanery testowe i uzgodnij oczekujące transakcje syntetyczne przed ponownym odtworzeniem.',
      validate: 'Przejdź w obu kierunkach i zapisz adres, bramę domyślną, identyfikator transakcji oraz wynik po stronie serwera. Wymagaj dokładnie jednego ukończenia na wysłaną operację oraz osobno zweryfikuj usługę lokalną podczas symulowanej awarii ścieżki do kontrolera.',
      prevent: 'Nanosić rzeczywiste granice Layer 2 obok fizycznych tras poruszania się. Dokumentuj, które aplikacje wymagają stałego adresu, zanim wybierzesz tryb przekazywania ruchu.',
      questions: 'Dlaczego sam standard 802.11r nie rozwiązałby tej usterki? Czego dowodzi udane nowe żądanie HTTPS? Jak zapobiec duplikowaniu transakcji biznesowych?'
    }
  );

  regPhaseCase(
    'clearpass-dot1x-eaptls-radsec-coa',
    'EAP-TLS fails only through the newly commissioned subscriber',
    {
      title: 'EAP-TLS не працює лише через щойно введений в експлуатацію subscriber',
      platform: 'ClearPass Policy Manager 6.11 · EAP-TLS і обов’язковий OCSP',
      risk: 'Використовуйте окремий тестовий CA та ізольований автентикатор. Зміна спільного методу EAP може зачепити всі сервіси, які ним користуються.',
      status: 'Синтетичні докази RADIUS і міжмережевого екрана. Налаштування методу OCSP перевірено. Зміни в живому PKI не виконувалися.',
      impact: 'Приблизно половина нових корпоративних входів завершується невдачею після додавання вузла ClearPass. Наявні сеанси продовжують пересилання, що робить інцидент непомітним для базового моніторингу досяжності.',
      topology: 'Лабораторна AP → клієнти RADIUS вузлів CPPM-A 192.0.2.11 та CPPM-B .12 → приватний респондер статусу сертифікатів 198.51.100.40. Обидва вузли використовують однаковий тестовий ланцюжок довіри.',
      symptoms: 'Сертифікат того самого ноутбука успішно проходить на вузлі A та відхиляється на B. Access Tracker на B отримує запит, але профіль примусу не повертається.',
      flow: 'Автентикатор ретранслює EAP. Кожен вузол політик перевіряє довіру до сертифіката та статус відкликання відповідно до налаштованого методу. Авторизація не може продовжитися, якщо обов’язкова валідація зазнає невдачі.',
      hypotheses: 'Порівняйте системні годинники вузлів, сховища довіри, вибір сервісу, розв’язання адреси вузла перевірки відкликання та індивідуальні зворотні шляхи кожного вузла перед заміною клієнтських сертифікатів.',
      workflow: '1. Попарно зіставте нові транзакції за клієнтом і вузлом обробки. Перевірте збіг обраного методу EAP і видавця сертифіката.\n2. Порівняйте DNS та фактичні адреси респондера, які бачить кожен вузол. Перегляньте журнали дозволеної межі безпеки для обох вихідних адрес.\n3. Підтвердьте збіг часової мітки невдалого запиту на B із заблокованим з’єднанням до респондера. Повторіть тест через B після точкового виправлення в лабораторії.',
      cause: 'Вихідне правило безпеки перелічувало лише початковий subscriber. Вузол B міг приймати RADIUS, але не міг звернутися до обов’язкового респондера OCSP.',
      fix: 'Дозвольте зареєстрованій адресі джерела вузла B звернення виключно до погодженого респондера й сервісу. Перевірте зворотну маршрутизацію та довірені відповіді статусу. Залиште OCSP обов’язковим.',
      rollback: 'Якщо валідація не вдається, приберіть тестовий дозвіл і поверніть лабораторний автентикатор до справного попереднього вузла. Збережіть вимоги довіри та хронологію збою.',
      validate: 'Запустіть нові тестові автентифікації через кожен вузол. Валідний сертифікат має проходити, а спеціально відкликаний лабораторний сертифікат має надалі відхилятися. Підтвердьте, що відхилення сталося саме через статус відкликання, а не через тайм-аут.',
      prevent: 'Додайте перевірки DNS, часу, ланцюжка CA та обов’язкових залежностей перевірки статусу сертифікатів до кожного тесту введення нового вузла. Порівнюйте результати окремо для кожного subscriber.',
      questions: 'Чому та сама кінцева точка може періодично зазнавати збоїв із дійсним сертифікатом? Чому вимкнення перевірки відкликання є поганою стратегією відновлення? Який негативний контрольний тест підтверджує реальну роботу валідації?'
    },
    {
      title: 'EAP-TLS zawodzi wyłącznie przez nowo uruchomiony węzeł subscriber',
      platform: 'ClearPass Policy Manager 6.11 · EAP-TLS oraz wymagany OCSP',
      risk: 'Korzystaj z osobnego testowego urzędu CA i odizolowanego urządzenia dostępowego. Zmiana współdzielonej metody EAP może wpłynąć na każdą usługę z niej korzystającą.',
      status: 'Syntetyczne dowody RADIUS i zapory. Ustawienia metody OCSP sprawdzone. Brak zmian w produkcyjnym PKI.',
      impact: 'Około połowa nowych logowań korporacyjnych kończy się niepowodzeniem po dodaniu węzła ClearPass. Istniejące sesje nadal przesyłają ruch, co czyni incydent niewidocznym dla zwykłego monitoringu osiągalności.',
      topology: 'Laboratoryjny AP → klienci RADIUS węzłów CPPM-A 192.0.2.11 i CPPM-B .12 → prywatny responder statusu certyfikatów 198.51.100.40. Oba węzły używają tego samego testowego łańcucha zaufania.',
      symptoms: 'Certyfikat tego samego laptopa przechodzi na węźle A, a zawodzi na B. Access Tracker na B odbiera żądanie, lecz żaden profil egzekwowania nie zostaje zwrócony.',
      flow: 'Urzadzenie dostępowe przekazuje komunikaty EAP. Każdy węzeł polityk sprawdza zaufanie certyfikatu oraz status unieważnienia zgodnie ze swoją metodą. Autoryzacja nie może być kontynuowana, gdy obowiązkowa walidacja zawiedzie.',
      hypotheses: 'Porównaj zegary węzłów, magazyny zaufania, wybór usługi, rozwiązywanie adresu punktu unieważnień oraz ścieżki powrotne konkretnych węzłów przed wymianą certyfikatów klienckich.',
      workflow: '1. Sparuj świeże transakcje według klienta i węzła przetwarzającego. Sprawdź zgodność wybranej metody EAP oraz wystawcy certyfikatu.\n2. Porównaj DNS i rzeczywiste adresy respondera widziane z każdego węzła. Przejrzyj zatwierdzone logi zapory brzegowej dla obu adresów źródłowych.\n3. Potwierdź, że znacznik czasu nieudanego żądania na B pokrywa się z odrzuconym połączeniem do respondera. Przetestuj ponownie przez B po wąskiej poprawce w laboratorium.',
      cause: 'Reguła ruchu wychodzącego zawierała wyłącznie pierwotny węzeł subscriber. Węzeł B mógł odbierać pakiety RADIUS, ale nie mógł połączyć się z wymaganym responderem OCSP.',
      fix: 'Autoryzuj zarejestrowany adres źródłowy węzła B wyłącznie do zatwierdzonego respondera i usługi. Zweryfikuj routing powrotny oraz zaufane odpowiedzi statusu. Zachowaj OCSP jako wymagany.',
      rollback: 'Jeśli walidacja zawiedzie, usuń testowe uprawnienie i przywróć laboratoryjne urządzenie dostępowe na sprawny poprzedni węzeł. Zachowaj wymogi zaufania oraz oś czasu awarii.',
      validate: 'Przeprowadź nowe uwierzytelniania testowe przez każdy węzeł. Ważny certyfikat musi przejść, a jawnie unieważniony certyfikat laboratoryjny musi pozostać odrzucony. Potwierdź, że ten drugi został odrzucony z powodu unieważnienia, a nie przekroczenia limitu czasu.',
      prevent: 'Dodaj zależności DNS, czasu, łańcucha CA oraz obowiązkowej kontroli statusu certyfikatów do każdego testu uruchomienia nowego węzła. Porównuj wyniki dla każdego subscribera osobno.',
      questions: 'Jak to możliwe, że to samo urządzenie końcowe sporadycznie zawodzi z ważnym certyfikatem? Dlaczego wyłączenie sprawdzania unieważnień jest złą strategią odtworzeniową? Jaki negatywny test kontrolny potwierdza działanie walidacji?'
    }
  );


  // =========================================================================
  // PHASE CASES (10..19 of 40)
  // =========================================================================
  regPhaseCase(
    'clearpass-device-profiling',
    'A dual-stack rollout changes endpoint classifications',
    {
      title: 'Впровадження dual-stack змінює класифікацію кінцевих пристроїв',
      platform: 'ClearPass Policy Manager 6.11 • поведінка Device Profiler залежно від релізу',
      risk: 'Неправильна класифікація здатна вплинути на цілі сімейства пристроїв. Застосовуйте тіньову оцінку (shadow evaluation) і синтетичні кінцеві точки перед зміною авторизації.',
      status: 'Симульована історія профілювання. Пріоритет DHCPv4 та обмеження DHCPv6 перевірено для зазначеного релізу.',
      impact: 'Панель інвентаризації по-іншому класифікує частину керованих кінцевих пристроїв після відновлення збору DHCPv4. Заплановане примусове застосування політик могло б помилково обмежити робочі термінали.',
      topology: 'Лабораторний клієнт → комутатор доступу dual-stack → узгоджені колектори DHCP → ClearPass Device Profiler → репозиторій кінцевих пристроїв → перегляд авторизації',
      symptoms: 'Перший профіль формується за даними DHCPv6. Наступні запити, що містять обидва сімейства протоколів, дають іншу класифікацію, хоча автентифікована ідентичність залишається незмінною.',
      flow: 'Колектори постачають атрибути. Профайлер обирає докази та застосовує записи словника відбитків (fingerprints). Політика примусу використовує отриману класифікацію разом із будь-якою незалежно автентифікованою ідентичністю.',
      hypotheses: 'Варто перевірити відсутні дані колектора, застарілий запис кінцевої точки, змінене зіставлення словника та задокументований пріоритет сімейств адрес. Переконайтеся, що обидва спостереження стосуються одного й того самого тестового пристрою.',
      workflow: '1. Порівняйте деталі кінцевої точки, часові мітки та отримані відбитки з відомим інвентарем пристроїв.\n2. Перевірте опцію DHCPv6 option 16 та з’ясуйте, чи надійшли обидва сімейства адрес в одному запиті профілювання.\n3. Порівняйте обрані атрибути словника відбитків і оцініть запропоноване призначення ролі офлайн перед його ввімкненням.',
      cause: 'Для задокументованого релізу DHCPv4 має пріоритет, коли обидва відбитки надходять разом. Класифікація лише за DHCPv6 у цьому посібнику обмежена Windows і спирається на option 16. Проєкт помилково припускав однакове покриття.',
      fix: 'Відокремте впевненість інвентаризації від надання прав доступу. Для підвищених привілеїв вимагайте вагоміших підтверджувальних доказів і спрямовуйте непідтримувані чи суперечливі спостереження на ручний перегляд.',
      rollback: 'Видаліть експериментальну умову ролі з клонованого сервісу та відновіть попереднє зіставлення. Збережіть первинні спостереження для аудиту без зміни статусу пристроїв у продакшні.',
      validate: 'Порівняйте зразки лише DHCPv4, підтримувані лише DHCPv6, комбіновані та непідтримувані зразки. Перевірте кожне очікуване джерело доказів і підтвердьте, що жоден пристрій не отримує додаткових привілеїв лише на підставі відбитка профілювання.',
      prevent: 'Версіонуйте тестовий корпус класифікації та перевіряйте покриття за кожною ОС і сімейством IP перед оновленням колекторів або політик примусу.',
      questions: 'Що насправді доводить відбиток пристрою (device fingerprint)? Навіщо розрізняти два окремі спостереження від одного комбінованого запиту? Як виміряти точність класифікації відносно реєстру активів?'
    },
    {
      title: 'Wdrożenie dual-stack zmienia klasyfikację urządzeń końcowych',
      platform: 'ClearPass Policy Manager 6.11 • zachowanie Device Profiler zależne od wydania',
      risk: 'Błędna klasyfikacja może dotknąć całe rodziny urządzeń. Przed zmianą autoryzacji stosuj ocenę w trybie shadow oraz syntetyczne punkty końcowe.',
      status: 'Symulowana historia profilowania. Pierwszeństwo DHCPv4 oraz zakres DHCPv6 zweryfikowane dla wskazanego wydania.',
      impact: 'Panel inwentarza inaczej klasyfikuje część zarządzanych urządzeń końcowych po wznowieniu zbierania danych DHCPv4. Planowane egzekwowanie polityk mogłoby niesłusznie ograniczyć działające terminale.',
      topology: 'Klient laboratoryjny → przełącznik dostępowy dual-stack → zatwierdzone kolektory DHCP → ClearPass Device Profiler → repozytorium urządzeń → przegląd autoryzacji',
      symptoms: 'Pierwszy profil opiera się na danych DHCPv6. Późniejsze żądania zawierające obie rodziny protokołów dają inną klasyfikację, mimo że uwierzytelniona tożsamość pozostaje stała.',
      flow: 'Kolektory dostarczają atrybuty. Profiler wybiera dowody i dopasowuje wpisy ze słownika odcisków (fingerprint dictionary). Egzekwowanie korzysta z wynikowej klasyfikacji obok każdej niezależnie uwierzytelnionej tożsamości.',
      hypotheses: 'Rozważ brakujące dane kolektora, nieaktualny wpis urządzenia końcowego, zmienione dopasowanie słownika oraz udokumentowane pierwszeństwo rodzin adresowych. Upewnij się, że obie obserwacje dotyczą tego samego urządzenia testowego.',
      workflow: '1. Porównaj szczegóły punktu końcowego, znaczniki czasu i otrzymane odciski ze znanym inwentarzem urządzeń.\n2. Sprawdź opcję DHCPv6 option 16 oraz ustal, czy obie rodziny dotarły w jednym żądaniu profilowania.\n3. Porównaj wybrane atrybuty słownika odcisków i oceń proponowane przypisanie roli w trybie offline przed jego włączeniem.',
      cause: 'W udokumentowanym wydaniu DHCPv4 ma pierwszeństwo, gdy oba odciski przychodzą razem. Klasyfikacja wyłącznie na bazie DHCPv6 jest w tym przewodniku ograniczona do Windows i opiera się na option 16. Projekt zakładał równe pokrycie obu protokołów.',
      fix: 'Oddziel poziom pewności inwentaryzacji od nadawania uprawnień. Wymagaj silniejszych dowodów potwierdzających dla podwyższonego dostępu, a nieobsługiwane lub sprzeczne obserwacje kieruj do przeglądu.',
      rollback: 'Usuń eksperymentalny warunek roli ze sklonowanej usługi i przywróć wcześniejsze mapowanie. Zachowaj pierwotne obserwacje do audytu bez zmiany statusu urządzeń produkcyjnych.',
      validate: 'Porównaj próbki wyłącznie DHCPv4, wspierane wyłącznie DHCPv6, połączone oraz niewspierane. Zweryfikuj każde oczekiwane źródło dowodów i potwierdź, że żadne urządzenie nie uzyskuje dodatkowych uprawnień na podstawie samego odcisku profilowania.',
      prevent: 'Wersjonuj korpus testowy klasyfikacji oraz sprawdzaj pokrycie według systemu operacyjnego i rodziny IP przed aktualizacją kolektorów lub mechanizmów egzekwowania.',
      questions: 'Czego dowodzi odcisk urządzenia (device fingerprint)? Dlaczego warto odróżnić dwie osobne obserwacje od jednego połączonego żądania? Jak zmierzyć dokładność klasyfikacji względem inwentarza zasobów?'
    }
  );

  regPhaseCase(
    'clearpass-tacacs-guest',
    'Guest portal returns early despite a valid visitor account',
    {
      title: 'Гостьовий портал відкривається завчасно попри чинний обліковий запис відвідувача',
      platform: 'ClearPass Policy Manager 6.11 • шаблон Guest Authentication with MAC Caching',
      risk: 'Подовження кешування збільшує вікно збереження доступу. Використовуйте тестових користувачів і уникайте збирання персональних даних відвідувачів.',
      status: 'Симульовані гостьові записи. Налаштування кешу залежно від ролі перевірено в посібнику вендора щодо шаблонів.',
      impact: 'Учасники тижневого навчання змушені щоранку повторювати реєстрацію. Панель спонсора показує чинні облікові записи, а служба підтримки постійно випускає зайві заміни.',
      topology: 'Пристрій відвідувача → лабораторний гостьовий SSID → сервіс MAC-автентифікації → кешоване рішення пристрою або captive portal → ClearPass Guest',
      symptoms: 'Відвідувачі повторно підключаються без порталу протягом першого дня. Нова асоціація наступного дня знову викликає портал. Початкові облікові дані відвідувача все ще працюють.',
      flow: 'Нова асоціація пред’являє ідентичність кінцевої точки. Відповідний гостьовий кеш дозволяє повторне відвідування. Після закінчення терміну кешу відвідувач має пройти портал, навіть якщо базовий обліковий запис залишається чинним.',
      hypotheses: 'Порівняйте фактичну MAC-адресу клієнта для цієї мережі, призначену роль, термін дії облікового запису, термін кешу та тайм-аут сеансу. Змінена приватна MAC-адреса також здатна спричинити промах кешу.',
      workflow: '1. Зіставте кінцеву точку та роль в обох запитах Access Tracker. Перевірте фактичну адресу, а не покладайтеся лише на ім’я пристрою.\n2. Порівняйте момент створення та закінчення кешу з терміном дії облікового запису від спонсора й налаштуванням шаблону для конкретної ролі.\n3. Перевірте початкові облікові дані на ізольованому порталі та порівняйте з другим гостем, чий кеш ще не вичерпався.',
      cause: 'Тестовий сервіс застосував гостьову тривалість в один день. Команда прочитала тривалість для співробітників і помилково сприйняла термін дії облікового запису як гарантію кешованої авторизації.',
      fix: 'Узгодьте прийнятний період повторної автентифікації з власником доступу. Якщо потрібне щоденне підтвердження, поясніть це відвідувачам. Інакше протестуйте затверджену гостьову тривалість у клонованому сервісі та перевірте незалежну поведінку відкликання доступу.',
      rollback: 'Поверніть тестовому профілю зафіксовану тривалість і видаліть лише одноразові гостьові облікові записи та їхні кешовані записи. Збережіть активні реєстрації подій.',
      validate: 'Перевірте повторне підключення користувачів до та після межі терміну кешу. Переконайтеся, що відкликаний гість не зможе відновити доступ за затвердженою процедурою відкликання. Підтвердьте, що гість і далі не має доступу до внутрішнього тестового сервісу.',
      prevent: 'Документуйте термін дії гостьового облікового запису, тривалість кешу, повторну автентифікацію та відкликання як окремі контрольні механізми. Додавайте поведінку приватних MAC-адрес до приймальних тестів.',
      questions: 'Чому дійсний гостьовий обліковий запис усе одно може бачити портал? Які докази відрізняють вичерпання кешу від зміни адреси клієнта? Як перевірити роботу відкликання доступу перед подовженням терміну кешу?'
    },
    {
      title: 'Portal gościnny pojawia się przedwcześnie mimo ważnego konta gościa',
      platform: 'ClearPass Policy Manager 6.11 • szablon Guest Authentication with MAC Caching',
      risk: 'Wydłużanie buforowania zwiększa okno utrzymania dostępu. Korzystaj z użytkowników testowych i unikaj gromadzenia danych osobowych gości.',
      status: 'Symulowane rekordy gości. Ustawienia bufora zależne od roli sprawdzone w podręczniku szablonów producenta.',
      impact: 'Uczestnicy tygodniowego szkolenia muszą codziennie rano powtarzać rejestrację. Panel sponsora pokazuje ważne konta, a helpdesk stale wydaje niepotrzebne zamienniki.',
      topology: 'Urządzenie gościa → laboratoryjny SSID gościnny → usługa uwierzytelniania MAC → buforowana decyzja urządzenia lub captive portal → ClearPass Guest',
      symptoms: 'Goście łączą się ponownie bez portalu przez pierwszy dzień. Nowa asocjacja następnego dnia wywołuje portal. Pierwotne poświadczenia gościa nadal działają.',
      flow: 'Nowa asocjacja przedstawia tożsamość urządzenia końcowego. Pasujący wpis bufora gościa może autoryzować powrót. Po wygaśnięciu bufora gość musi użyć portalu, nawet jeśli samo konto pozostaje ważne.',
      hypotheses: 'Porównaj rzeczywisty adres MAC klienta dla danej sieci, przypisaną rolę, wygaśnięcie konta, wygaśnięcie bufora oraz limit czasu sesji. Rotowany prywatny adres MAC również może powodować chybienie bufora.',
      workflow: '1. Dopasuj punkt końcowy i rolę w obu żądaniach w Access Trackerze. Zweryfikuj rzeczywisty adres zamiast polegać na nazwie urządzenia.\n2. Porównaj czas utworzenia i wygaśnięcia bufora z ważnością konta u sponsora oraz ustawieniem szablonu dla konkretnej roli.\n3. Przetestuj oryginalne poświadczenia na odizolowanym portalu i porównaj z drugim gościem mieszczącym się jeszcze w okresie bufora.',
      cause: 'Usługa testowa zastosowała jednodniowy czas ważności dla gościa. Zespół odczytał czas dla pracownika i potraktował okres ważności konta jako gwarancję buforowanej autoryzacji.',
      fix: 'Uzgodnij akceptowalny okres ponownego uwierzytelniania z właścicielem dostępu. Jeśli wymagane jest codzienne potwierdzenie, uprzedź o tym gości. W przeciwnym razie przetestuj zatwierdzony czas dla gościa w sklonowanej usłudze i zweryfikuj niezależne zachowanie cofania dostępu.',
      rollback: 'Przywróć profilowi testowemu zapisany czas trwania i usuń wyłącznie jednorazowe tożsamości testowe oraz ich buforowane wpisy. Zachowaj aktywne rejestracje wydarzeń.',
      validate: 'Przetestuj powracających użytkowników przed i po granicy wygaśnięcia bufora. Zweryfikuj, czy gość z cofniętym dostępem nie może go odzyskać w zatwierdzonym procesie wycofywania. Potwierdź, że gość nadal nie osiąga wewnętrznej usługi testowej.',
      prevent: 'Dokumentuj ważność konta gościa, czas życia bufora, ponowne uwierzytelnianie oraz cofanie dostępu jako osobne mechanizmy kontrolne. Uwzględniaj zachowanie prywatnych adresów MAC w testach odbiorczych.',
      questions: 'Dlaczego ważnemu kontu gościa nadal może wyświetlać się portal? Jakie dowody odróżniają wygaśnięcie bufora od zmiany adresu klienta? Jak zweryfikować cofanie uprawnień przed wydłużeniem bufora?'
    }
  );

  regPhaseCase(
    'forti-central-snat',
    'A routed source pool stops working on a directly connected Cisco handoff',
    {
      title: 'Маршрутизований пул вихідних адрес перестає працювати на прямому стику з Cisco',
      platform: 'FortiOS 7.4.0 • маршрутизований Central NAT • лабораторний маршрутизатор Cisco IOS XE • ліцензована VM або апаратний стенд',
      risk: 'Зміна володіння ARP для пулу може спричинити дублювання адрес. Обмежуйте зміни маршрутизації зарезервованою лабораторною підмережею та зберігайте незалежний доступ.',
      status: 'Симульований інцидент • документацію Fortinet перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Партнер приймає з’єднання лише із зарезервованої адреси джерела. Після міграції стику з провайдером клієнти філії надсилають запити, але ніколи не завершують рукостискання.',
      topology: 'Клієнт 192.0.2.10 → FortiGate wan1 203.0.113.2/24 → маршрутизатор Cisco .1 → партнер 198.51.100.20:443. Трансльована адреса джерела 203.0.113.50.',
      symptoms: 'Той самий застосунок працює через контрольне правило з адресою інтерфейсу. Партнер підтверджує отримання SYN із .50 і надсилає відповіді SYN/ACK.',
      flow: 'Прямий кадр використовує MAC маршрутизатора для .1. Зворотним пакетам для .50 тепер потрібне незалежне розв’язання сусіда на висхідному каналі. FortiGate може виділити трансляцію навіть тоді, коли маршрутизатор не має L2-призначення для відповіді.',
      hypotheses: 'Помилка порядку центральних політик дала б партнеру не ту адресу джерела. Проблема списку дозволу в партнера завадила б появі прийнятої відповіді. Невдалий ARP для спостереженого джерела пояснює розрив після відправлення відповіді партнером.',
      workflow: '1. Сформуйте один новий запит із ізольованого клієнта та зафіксуйте кортеж сеансу у FortiView. Порівняйте адресу джерела, яку бачить партнер.\n2. На стику Cisco порівняйте пошук маршруту для .2 і .50. Підтвердьте відсутність попереднього маршруту /32.\n3. Перевірте параметри ARP reply у пулі, прив’язку інтерфейсу та володіння адресою за IPAM. Усуньте будь-який конфлікт адрес перед зміною будь-якого вузла.',
      cause: 'Міграція видалила вищестоящий host-маршрут, але зберегла початкову конфігурацію пулу без відповідей ARP. Жоден із пристроїв не забезпечував робочий зворотний шлях для трансльованої адреси.',
      fix: 'У лабораторії відновіть затверджений маршрут .50/32 через .2 на маршрутизаторі. Або спроєктуйте перевірене володіння on-link ARP для пулу. Оберіть один задокументований спосіб доставки. Не змінюйте ідентичність у партнера та правила доступу до застосунку.',
      rollback: 'Якщо host-маршрут порушує інші сервіси, поверніть попередній маршрутизований стик і затверджений next hop. Збережіть початковий пул, доки наявні трансльовані з’єднання не завершаться.',
      validate: 'Перевірте, що маршрутизатор тепер спрямовує /32 на .2, нові з’єднання отримують відповіді, а партнер надалі бачить .50. Протестуйте окремий дозволений пул і заборонений контрольний потік. Прямий ARP для .50 не потрібен при маршрутизованій доставці.',
      prevent: 'Обов’язково додайте стовпець зворотного шляху до реєстру NAT із зазначенням володіння, залежності від сусіда або маршруту, вхідного VLAN і відповідального за зміни з вищестоящого боку.',
      questions: 'Чому трансляція може спрацювати раніше, ніж стане можливою зворотна доставка? Яку IP-адресу Cisco має розв’язувати після відновлення /32? Як виключити проблему порядку політик без зміни жодного правила?'
    },
    {
      title: 'Routowana pula źródłowa przestaje działać na bezpośrednio podłączonym styku Cisco',
      platform: 'FortiOS 7.4.0 • routowany Central NAT • router laboratoryjny Cisco IOS XE • licencjonowana VM lub sprzęt',
      risk: 'Zmiana własności ARP dla puli może powodować duplikaty adresów. Ogranicz zmiany routingu do zarezerwowanej podsieci laboratoryjnej i zachowaj niezależny dostęp.',
      status: 'Symulowany incydent • dokumentację Fortinet zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Partner akceptuje połączenia wyłącznie z zarezerwowanego adresu źródłowego. Po migracji styku z operatorem klienci w oddziale wysyłają żądania, ale nigdy nie kończą uzgadniania połączenia.',
      topology: 'Klient 192.0.2.10 → FortiGate wan1 203.0.113.2/24 → router Cisco .1 → partner 198.51.100.20:443. Adres źródłowy po translacji 203.0.113.50.',
      symptoms: 'Ta sama aplikacja działa z reguły kontrolnej wykorzystującej adres interfejsu. Partner potwierdza odbiór pakietu SYN z .50 i wysyła odpowiedzi SYN/ACK.',
      flow: 'Ramka w przód używa MAC routera dla .1. Pakiety powrotne dla .50 wymagają teraz niezależnego rozwiązania sąsiada na łączu nadrzędnym. FortiGate może przydzielić translację nawet wtedy, gdy router nie ma celu Layer 2 dla odpowiedzi.',
      hypotheses: 'Błąd kolejności polityk centralnych skutkowałby złym adresem źródłowym po stronie partnera. Problem na liście zezwoleń u partnera uniemożliwiłby wysłanie zaakceptowanej odpowiedzi. Nieudany ARP dla obserwowanego źródła tłumaczy przerwę po nadaniu odpowiedzi przez partnera.',
      workflow: '1. Wygeneruj jedno świeże żądanie z odizolowanego klienta i zapisz krotkę sesji w FortiView. Porównaj źródło widziane przez partnera.\n2. Na styku Cisco porównaj wpisy dla .2 i .50. Potwierdź brak dawnej trasy /32.\n3. Sprawdź ustawienia odpowiedzi ARP w puli, powiązanie z interfejsem oraz własność adresu w IPAM. Rozwiąż ewentualny konflikt adresów przed zmianą któregokolwiek urządzenia.',
      cause: 'Migracja usunęła nadrzędną trasę hosta, zachowując pierwotną konfigurację puli nieodpowiadającej na ARP. Żadne urządzenie nie zapewniało działającej ścieżki powrotnej dla przetranslowanego adresu.',
      fix: 'W laboratorium przywróć zatwierdzoną trasę .50/32 przez .2 na routerze. Alternatywnie zaprojektuj zweryfikowaną własność ARP w segmencie dla puli. Wybierz jedną udokumentowaną metodę dostarczania. Pozostaw tożsamość u partnera i dostęp do aplikacji bez zmian.',
      rollback: 'Jeśli trasa hosta zakłóca inne usługi, przywróć poprzedni styk routowany i zatwierdzony next hop. Utrzymaj oryginalną pulę do czasu wygaszenia istniejących przetranslowanych połączeń.',
      validate: 'Sprawdź, czy router kieruje teraz /32 przez .2, nowe połączenia otrzymują odpowiedzi, a partner nadal widzi .50. Przetestuj osobną zatwierdzoną pulę i zablokowany przepływ kontrolny. Bezpośredni ARP dla .50 nie jest potrzebny przy dostarczaniu routowanym.',
      prevent: 'Wymagaj kolumny ścieżki powrotnej w inwentarzu NAT wskazującej własność, zależność od sąsiada lub trasy, wejściowy VLAN oraz właściciela zmian po stronie nadrzędnej.',
      questions: 'Dlaczego translacja może się powieść, zanim możliwa będzie dostawa powrotna? Który adres IP powinien rozwiązywać Cisco po przywróceniu /32? Jak wykluczyć kolejność polityk bez zmieniania żadnej reguły?'
    }
  );

  regPhaseCase(
    'fortios-spu-np7-offload',
    'An accelerated session hides a lossy member of a Catalyst bundle',
    {
      title: 'Апаратно прискорений сеанс приховує учасника агрегата Catalyst із втратами пакетів',
      platform: 'FortiOS 7.4.5 • апаратний FortiGate NP7 із підтримуваним прискореним шляхом • Catalyst IOS XE • для доказів offload потрібне реальне обладнання',
      risk: 'Виведення учасника може перевантажити або покласти агрегований канал. Це ізольоване апаратне тренування на низькій швидкості. Не вимикайте глобальний offload і не чіпайте живі лінки.',
      status: 'Симульований інцидент • документацію Fortinet перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Великі передавання застосунку зависають лише в частини користувачів. Мережева команда не бачить поточного трасування на CPU FortiGate і фіксує справний агрегат на Catalyst.',
      topology: 'Клієнти 192.0.2.10 та .11 → FortiGate NP7 → дволінковий агрегат LACP → Catalyst → сервер 198.51.100.20:443',
      symptoms: 'Два одночасні тестові завантаження проходять за одним правилом. Одне завершується швидко, тоді як інше постійно виконує повторні передачі. Обидва порти комутатора об’єднані в bundle без змін spanning-tree.',
      flow: 'Придатний встановлений трафік оминає звичайне спостереження на рівні CPU-flow. Хешування агрегата утримує конкретний потік на одному учаснику. Пошкодження кадрів між передавальним шлюзом і приймальним комутатором здатне погіршувати вибіркові потоки без падіння всього пучка.',
      hypotheses: 'Невідповідність правила виявилася б ще на етапі встановлення сеансу. Вузьке місце на сервері зачепило б потоки на обох шляхах. Лічильник помилок приймання на конкретному учаснику, що корелює з проблемними потоками, вказує на фізичну несправність. Самі метадані offload не доводять успішну доставку пакетів.',
      workflow: '1. Оберіть уражений кортеж у правильному VDOM. Перегляньте лише його стан сеансу та індикатори NPU конкретної моделі.\n2. Порівняйте синхронізовані за часом помилки приймання на кожному учаснику з успішними байтами застосунку на обох кінцевих точках. Використовуйте show interfaces counters errors на Catalyst.\n3. Перевірте залишкову ємність і політику мінімальної кількості активних лінків. За погодженого ізольованого плану робіт виведіть із роботи лише підозрюваного учасника та повторіть ті самі передавання.',
      cause: 'Дефектний патчкорд на другому учаснику спричиняв помилки приймання на комутаторі. Апаратне прискорення пояснювало сліпу зону моніторингу, але не було причиною втрат. Проблема перемістилася слідом за кабелем під час тесту на запасному порту.',
      fix: 'Замініть підтверджений дефектний лабораторний патчкорд і поверніть учасника в роботу після фізичної перевірки. Перевірте оптичні рівні або мідну діагностику відповідно до встановленого середовища. Збережіть чинну політику прискорення.',
      rollback: 'Якщо помилки відновлюються, поверніться до перевіреного стану з одним учасником лише тоді, коли це дозволяють залишкова ємність і вимоги резервування. Інакше відновіть заздалегідь перевірений резервний лінк і зупиніть зміну.',
      validate: 'Виконайте кілька нових низьконавантажувальних сеансів із різними кортежами джерел, переконайтеся, що обидва учасники несуть трафік, і зафіксуйте нуль нових помилок CRC за вікно тесту. Повторно перевірте корисну швидкість (goodput), ретрансмісії та статус offload.',
      prevent: 'Збирайте інтервальні дельти окремо по кожному фізичному учаснику поряд із сумарною утилізацією агрегата. Документуйте обмеження видимості кожної точки захоплення та підтримуйте довідник інтерпретації offload для конкретних моделей.',
      questions: 'Чому обидва учасники LACP можуть залишатися вибраними під час втрат пакетів? Що саме доводить ненульовий індикатор offload? Чому глобальне вимкнення прискорення є поганим першим діагностичним тестом?'
    },
    {
      title: 'Akcelerowana sesja ukrywa gubiącego pakiety członka agregatu Catalyst',
      platform: 'FortiOS 7.4.5 • sprzętowy FortiGate NP7 ze wspieraną ścieżką akceleracji • Catalyst IOS XE • wymagany sprzęt do dowodów offload',
      risk: 'Wyłączenie członka może przeciążyć lub zrzucić cały agregat. To niskoprzepływowe odizolowane ćwiczenie sprzętowe. Nie wyłączaj globalnie akceleracji ani nie ingeruj w łącza produkcyjne.',
      status: 'Symulowany incydent • dokumentację Fortinet zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Duże transfery aplikacji zawieszają się tylko u części użytkowników. Zespół sieciowy nie widzi bieżących śladów na CPU FortiGate i obserwuje zdrowy agregat na Catalyst.',
      topology: 'Klienci 192.0.2.10 i .11 → FortiGate NP7 → dwułączowy agregat LACP → Catalyst → serwer źródłowy 198.51.100.20:443',
      symptoms: 'Dwa jednoczesne pobrania testowe korzystają z tej samej polityki. Jedno kończy się szybko, podczas gdy drugie wielokrotnie retransmituje pakiety. Oba porty przełącznika są zagregowane bez zmian spanning-tree.',
      flow: 'Kwalifikujący się ruch zestawionych sesji omija zwykłą obserwację CPU-flow. Haszowanie agregatu utrzymuje daną rozmowę na jednym członku. Uszkodzenia ramek między bramą nadawczą a przełącznikiem odbierającym mogą zakłócać wybrane przepływy bez wyłączenia całej wiązki.',
      hypotheses: 'Niezgodność reguły ujawniłaby się podczas zestawiania sesji. Wąskie gardło po stronie serwera dotknęłoby przepływów na obu ścieżkach. Licznik błędów odbioru na konkretnym członku skorelowany z dotkniętymi rozmowami wskazuje na usterkę fizyczną. Same metadane offload nie dowodzą dostarczenia pakietów.',
      workflow: '1. Wybierz dotkniętą krotkę w właściwym VDOM. Przejrzyj wyłącznie stan tej sesji oraz wskaźniki NPU dla konkretnego modelu.\n2. Porównaj zsynchronizowane w czasie błędy odbioru na poszczególnych członkach z udanymi bajtami aplikacji na obu końcach. Użyj show interfaces counters errors na Catalyst.\n3. Zweryfikuj pozostałą przepustowość oraz politykę minimalnej liczby aktywnych łączy. W ramach zatwierdzonego odizolowanego planu prac wyłącz z użycia wyłącznie podejrzanego członka i powtórz te same transfery.',
      cause: 'Uszkodzony przewód krosowy na drugim członku powodował błędy odbioru w przełączniku. Akceleracja sprzętowa wyjaśniała lukę w obserwacji, lecz nie była przyczyną strat. Problem podążył za przewodem w teście na zapasowym porcie.',
      fix: 'Wymień potwierdzony uszkodzony przewód laboratoryjny i przywróć członka po weryfikacji fizycznej. Sprawdź poziomy optyczne lub diagnostykę miedzianą stosownie do zastosowanego medium. Zachowaj zatwierdzoną politykę akceleracji.',
      rollback: 'Jeśli błędy wrócą, powróć do zweryfikowanego stanu z jednym członkiem tylko wtedy, gdy pozwala na to pozostała pojemność i wymagania redundancji. W przeciwnym razie przywróć przetestowane łącze zapasowe i wstrzymaj zmianę.',
      validate: 'Uruchom kilka nowych sesji o niskim natężeniu z różnymi krotkami źródłowymi, potwierdź że oba łącza przenoszą ruch i zmierz zero nowych błędów CRC w oknie testowym. Ponownie sprawdź goodput, retransmisje oraz status offload.',
      prevent: 'Zbieraj przyrosty interwałowe dla każdego fizycznego członka osobno obok łącznego wykorzystania agregatu. Dokumentuj granice widoczności każdego punktu przechwytywania i utrzymuj przewodnik interpretacji offload dla konkretnego sprzętu.',
      questions: 'Dlaczego oba łącza LACP mogą pozostać aktywne podczas utraty pakietów? Czego dowodzi niezerowy wskaźnik offload? Dlaczego globalne wyłączenie akceleracji jest złym pierwszym krokiem diagnostycznym?'
    }
  );

  regPhaseCase(
    'ftw-ike',
    'A quiet FortiGate–PAN-OS tunnel discovers a failed provider only at shift start',
    {
      title: 'Тихий тунель FortiGate–PAN-OS виявляє відмову оператора лише на початку зміни',
      platform: 'FortiOS 7.4.6 маршрутизований IKEv2 та концентратор PAN-OS 11.2 route-based • ліцензовані ізольовані VM або пристрої',
      risk: 'Зміна таймерів виявлення може спричинити флапінг або надлишкові переговори IKE. Симулюйте втрату лише на ізольованому транзиті й ніколи не очищуйте спільні продакшн-SA.',
      status: 'Симульований інцидент • документацію Fortinet перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Нічний збій на основній підкладці (underlay) залишається прихованим до першої запланованої ранкової передачі. Резервна зв’язність готова, але застосунок завершується тайм-аутом до завершення збіжності.',
      topology: 'Філіальний FortiGate → основний IPsec через ISP A та резервний через ISP B → концентратор PAN-OS → ERP 198.51.100.20. Тестове джерело 192.0.2.10.',
      symptoms: 'FortiGate показував встановлену асоціацію IKE протягом ночі. Перший запит до ERP не пройшов. Подальші запити успішно пройшли через резервний канал без зміни криптопропозицій чи облікових даних.',
      flow: 'DPD у режимі On-demand може мовчати після успішного обміну, доки вихідний трафік не залишиться без відповіді. Сам факт піднятого локального інтерфейсу не доводить досяжності віддаленого вузла. Альтернативне пересилання запускається лише після зміни придатності маршруту.',
      hypotheses: 'Невідповідність селекторів так само зачепила б цю пару на справному шляху. Збій самого застосунку залишив би відповіді вузла IPsec неушкодженими. «Мовчазний» збій основного шляху передбачає відсутність відповідних пакетів на концентраторі під час проблемного інтервалу.',
      workflow: '1. Вирівняйте годинники вузлів і порівняйте get vpn ipsec tunnel summary на FortiGate із show vpn ike-sa та show vpn flow на PAN-OS.\n2. Зафіксуйте окремо останній пакет користувача й автентифіковану відповідь піра. Порівняйте маршрут до ERP до та після першого запиту.\n3. Відпрацюйте тиху втрату транзиту на ізольованому емуляторі, залишивши обидва Ethernet-інтерфейси піднятими. Повторіть тест із погодженою політикою проб під час простою та підтвердьте, яка саме подія знімає маршрут.',
      cause: 'Виявлення доступності в режимі On-demand було єдиним сигналом відмови для тихого майданчика. Тайм-аут сервісу виявився коротшим за сумарний час виявлення та перемикання маршруту.',
      fix: 'Оцініть для пілота режим On Idle DPD та окремий монітор, узгоджений із застосунком, відмова якого керує вибором пріоритетного шляху. Переконайтеся, що адреси джерела моніторингу покриті маршрутизацією, селекторами та політикою зворотного руху. Розрахуйте навантаження проб по всіх філіях.',
      rollback: 'Поверніть початковий режим DPD та пріоритети маршрутів, якщо моніторинг спричиняє нестабільність. Збережіть перевірений резервний канал і підтвердьте здатність обох пірів піднімати звичайний трафік перед наступним тестом.',
      validate: 'Порівняйте відмови під час простою та під навантаженням. Зафіксуйте час виявлення, відкликання маршруту, вибір зворотного шляху на PAN-OS і першу успішну транзакцію. Вимагайте відсутності несподіваних перемикань ролі, доки обидва шляхи справні.',
      prevent: 'Окремо відстежуйте вік останніх отриманих відповідей від піра та наскрізних транзакцій. Відпрацьовуйте сценарії відмови під час простою перед кожною міграцією оператора.',
      questions: 'Чому відображена SA може пережити реальну втрату зв’язності? Чого не помічає DPD за межами кінцевої точки VPN? Яка конкретна подія робить ваш резервний маршрут пріоритетним?'
    },
    {
      title: 'Cichy tunel FortiGate–PAN-OS wykrywa awarię operatora dopiero na starcie zmiany',
      platform: 'FortiOS 7.4.6 routowany IKEv2 i hub PAN-OS 11.2 route-based • licencjonowane odizolowane VM lub urządzenia',
      risk: 'Zmiana timerów detekcji może wywołać wahania tunelu lub nadmiarowe negocjacje. Symuluj utratę wyłącznie na odłączonym tranzycie i nigdy nie czyść współdzielonych produkcyjnych SA.',
      status: 'Symulowany incydent • dokumentację Fortinet zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Nocna awaria podstawowego łącza podkładowego pozostaje ukryta aż do pierwszego porannego transferu. Łączność zapasowa jest gotowa, lecz aplikacja przekracza limit czasu przed zakończeniem zbieżności.',
      topology: 'Oddziałowy FortiGate → główny IPsec przez ISP A oraz zapasowy przez ISP B → koncentrator PAN-OS → ERP 198.51.100.20. Źródło testowe 192.0.2.10.',
      symptoms: 'FortiGate pokazywał zestawione powiązanie IKE przez całą noc. Pierwsze żądanie do ERP zawiodło. Kolejne żądania zadziałały przez ścieżkę zapasową bez zmian propozycji szyfrowania ani poświadczeń.',
      flow: 'Mechanizm DPD w trybie On-demand może milczeć po udanej wymianie, dopóki ruch wychodzący nie napotka braku odpowiedzi. Sam podniesiony interfejs lokalny nie dowodzi osiągalności partnera. Przekierowanie na ścieżkę alternatywną rozpoczyna się dopiero po zmianie kwalifikacji trasy.',
      hypotheses: 'Niezgodność selektorów dotknęłaby tę samą parę także na sprawnej ścieżce. Awaria samej aplikacji pozostawiłaby odpowiedzi partnera VPN nienaruszone. Cicha awaria głównej ścieżki przewiduje brak pasujących przychodzących pakietów na koncentratorze w spornym oknie czasowym.',
      workflow: '1. Wyrównaj zegary obu stron i porównaj get vpn ipsec tunnel summary na FortiGate z show vpn ike-sa oraz show vpn flow na PAN-OS.\n2. Zapisz osobno ostatni pakiet użytkownika oraz uwierzytelnioną odpowiedź partnera. Porównaj trasę do ERP przed pierwszym żądaniem i po nim.\n3. Przećwicz cichą utratę tranzytu na odizolowanym emulatorze przy obu interfejsach Ethernet pozostawionych w stanie up. Powtórz test z zatwierdzoną polityką sondowania bezczynności i potwierdź, jakie zdarzenie faktycznie usuwa trasę.',
      cause: 'Detekcja dostępności w trybie On-demand była jedynym sygnałem awarii w bezczynnej lokalizacji. Limit czasu usługi był krótszy niż łączny czas wykrycia awarii i przełączenia trasy.',
      fix: 'Zweryfikuj w pilotażu tryb On Idle DPD oraz osobny monitor powiązany z aplikacją, którego awaria steruje wyborem preferowanej ścieżki. Upewnij się, że źródła monitora są objęte routingiem, selektorami oraz polityką powrotu. Oszacuj obciążenie sond we wszystkich oddziałach.',
      rollback: 'Przywróć pierwotny tryb DPD oraz preferencje tras, jeśli monitorowanie wywołuje niestabilność. Utrzymuj sprawdzone łącze zapasowe i potwierdź, że oba węzły mogą przenosić normalny ruch przed kolejnym testem.',
      validate: 'Porównaj awarie podczas bezczynności i pod obciążeniem. Zapisz czas wykrycia, wycofania trasy, wyboru ścieżki powrotnej na PAN-OS oraz pierwszą udaną transakcję. Wymagaj braku nieoczekiwanych przełączeń, gdy obie ścieżki są sprawne.',
      prevent: 'Monitoruj niezależnie wiek obserwowanych odpowiedzi od partnera oraz transakcje end-to-end. Ćwicz awarie w okresie bezczynności przed każdą migracją operatora.',
      questions: 'Dlaczego wyświetlane SA może przetrwać rzeczywistą utratę łączności? Czego nie wykrywa DPD poza punktem końcowym VPN? Jakie dokładnie zdarzenie sprawia, że trasa zapasowa staje się preferowana?'
    }
  );

  regPhaseCase(
    'ftw-brownout',
    'Aruba scanners stall while the FortiGate internet SLA stays green',
    {
      title: 'Сканери Aruba завмирають, тоді як інтернет-SLA на FortiGate залишається зеленим',
      platform: 'FortiOS 7.4.9 • маршрутизований SD-WAN і сумісна політика вимірювання TCP • керовані Aruba Central AP із відповідними підписками або синтетичними даними',
      risk: 'Керування трафіком здатне змінити source NAT або зворотну маршрутизацію. Використовуйте виділені тестові ідентичності та приватний респондер. Не порушуйте живий трафік сканерів чи виробництва.',
      status: 'Симульований інцидент • документацію Fortinet перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Клієнти штрихкод-сканерів на одному складі чекають підтверджень по кілька секунд. Стан радіомережі Aruba стабільний, а загальний моніторинг інтернету не фіксує збою оператора.',
      topology: 'Сканер → точка доступу Aruba і локальний bridge VLAN 120 → FortiGate SD-WAN A/B → приватний стик WAN → ERP 198.51.100.20 TCP/443',
      symptoms: 'Як рухомі, так і нерухомі пристрої повідомляють про однакову затримку. Дротовий синтетичний клієнт на тому самому дозволеному сервісному шляху також сповільнюється. Публічні інтернет-проби на каналі A лишаються в межах норми.',
      flow: 'Трафік справний до локального шлюзу оператора, проте ділянка до ERP тягнеться далі за цю точку. Сервісне правило, яке покладається лише на ближній вимір, може утримувати деградований шлях застосунку придатним. Бездротові клієнти та дротовий контрольний клієнт ділять те саме вузьке місце.',
      hypotheses: 'Радіочастотні проблеми корелювали б із повторними передачами в ефірі або переміщеннями й оминули б дротовий контрольний тест. Повільний сервер застосунку так само зачепив би контрольний прохід через B за однакових запитів і сервера. Транзитний збій на шляху до конкретного призначення пояснює розбіжні спостереження різних маршрутів.',
      workflow: '1. Порівняйте хронологію клієнтів в Aruba Central із тією самою операцією на дротовому гостьовому клієнті. Переконайтеся, що обидва використовують один сервер і політику.\n2. Перевірте diagnose sys sdwan health-check та, де налаштовано, diagnose sys link-monitor-passive admin list by-interface. Розрізняйте вибірки TCP від загального часу транзакції на кінцевій точці.\n3. Прив’яжіть виключно синтетичне лабораторне джерело по черзі до кожного учасника SD-WAN. Порівняйте отримання на сервері, зворотний шлях і таймінг застосунку в рівних часових вікнах.',
      cause: 'Філіальне правило вимірювало проксімальну ціль біля оператора та пропустило перевантаження далі на приватному шляху до ERP. Шлях залишався придатним упродовж усього brownout.',
      fix: 'Застосуйте керований респондер, що обслуговує відповідний маршрут застосунку. Перевірте пороги та вікна відновлення відносно цілей бізнес-транзакцій, потім проведіть пілот на одному джерелі. Збережіть окрему пробу андерлею, щоб відрізняти відмову доступу від деградації сервісу.',
      rollback: 'Відновіть вихідне пілотне правило та прив’язку проби, якщо нова ціль створює хибні спрацювання. Незалежно перевірте обох учасників і приберіть тимчасове тестове спрямування трафіку.',
      validate: 'Повторіть ідентичні дротові та бездротові операції. Порівняйте перемикання шляхів, процентилі затримки, пропущені транзакції, час відновлення та стабільність під час простою, коли пасивних вибірок обмаль.',
      prevent: 'Чітко фіксуйте, які саме сегменти мережі покриває кожен SLA. Поєднуйте бездротову телеметрію філії з незалежними перевірками транзакцій і зберігайте контрольні результати для обох операторів.',
      questions: 'Чому успішна публічна проба пропускає деградацію приватного застосунку? Який дротовий тест справедливо контролює вплив Wi-Fi? Як слід моніторити тиху філію, коли пасивні вибірки зникають?'
    },
    {
      title: 'Skanery Aruba zacinają się, gdy internetowe SLA na FortiGate pozostaje zielone',
      platform: 'FortiOS 7.4.9 • routowany SD-WAN i kompatybilna polityka pomiaru TCP • punkty dostępowe zarządzane przez Aruba Central z właściwymi subskrypcjami lub danymi syntetycznymi',
      risk: 'Sterowanie ruchem może zmienić source NAT lub routing powrotny. Korzystaj z dedykowanych tożsamości testowych i prywatnego respondera. Nie zakłócaj produkcyjnego ruchu skanerów ani produkcji.',
      status: 'Symulowany incydent • dokumentację Fortinet zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Klienci skanerów kodów kreskowych w jednym magazynie czekają po kilka sekund na potwierdzenia. Kondycja radiowa Aruba pozostaje stabilna, a ogólny monitoring internetu nie zgłasza awarii operatora.',
      topology: 'Skaner → punkt dostępowy Aruba i lokalny bridge VLAN 120 → FortiGate SD-WAN A/B → prywatny styk WAN → ERP 198.51.100.20 TCP/443',
      symptoms: 'Zarówno urządzenia w ruchu, jak i stacjonarne zgłaszają to samo opóźnienie. Przewodowy klient syntetyczny na tej samej dozwolonej ścieżce usługi również zwalnia. Publiczne sondy internetowe na łączu A mieszczą się w normie.',
      flow: 'Ruch jest poprawny aż do lokalnej bramy operatora, lecz odcinek do ERP biegnie dalej za ten punkt. Reguła usługi korzystająca wyłącznie z bliższego pomiaru może utrzymywać zdegradowaną ścieżkę aplikacji jako kwalifikowaną. Klienci bezprzewodowi i przewodowy test kontrolny dzielą to samo wąskie gardło.',
      hypotheses: 'Problemy RF korelowałyby z retransmisjami radiowymi lub mobilnością i ominęłyby przewodowy test kontrolny. Powolny serwer aplikacji dotknąłby także test kontrolny przez łącze B przy równych żądaniach i serwerze. Usterka tranzytowa specyficzna dla celu tłumaczy rozbieżne obserwacje na ścieżkach.',
      workflow: '1. Porównaj osie czasu klientów w Aruba Central z tą samą operacją z przewodowego klienta gościnnego. Zweryfikuj, że oba używają tego samego serwera i polityki.\n2. Sprawdź diagnose sys sdwan health-check oraz, tam gdzie skonfigurowano, diagnose sys link-monitor-passive admin list by-interface. Odróżnij próbki TCP od czasu transakcji po stronie punktu końcowego.\n3. Przypnij wyłącznie syntetyczne źródło laboratoryjne kolejno do każdego łącza składowego. Porównaj odbiór na serwerze, ścieżkę powrotną oraz czasy aplikacji w równych oknach czasowych.',
      cause: 'Reguła oddziałowa mierzyła cel blisko operatora i przeoczyła przeciążenie dalej wzdłuż prywatnej ścieżki do ERP. Ścieżka pozostawała kwalifikowana przez cały okres degradacji (brownout).',
      fix: 'Użyj kontrolowanego respondera obsługującego właściwą trasę aplikacji. Zweryfikuj progi i okna powrotu względem celów transakcji biznesowych, a następnie przetestuj pilotażowo na jednym źródle. Zachowaj osobną sondę podkładu (underlay), aby odróżniać awarię dostępu od degradacji usługi.',
      rollback: 'Przywróć oryginalną regułę pilotażową i powiązanie sondy, jeśli nowy cel wywołuje fałszywe alarmy. Zweryfikuj oba łącza niezależnie i usuń tymczasowe wymuszanie ścieżki testowej.',
      validate: 'Powtórz identyczne operacje przewodowe i bezprzewodowe. Porównaj przełączenia ścieżek, percentyle opóźnień, utracone transakcje, czas odtwarzania i stabilność w okresach bezczynności, gdy próbek pasywnych jest mało.',
      prevent: 'Zapisuj dokładnie, które odcinki obejmuje każde SLA. Łącz bezprzewodową telemetrię oddziału z niezależnymi testami transakcji i zachowuj wyniki kontrolne dla obu operatorów.',
      questions: 'Dlaczego udana sonda publiczna nie wykrywa degradacji prywatnej aplikacji? Który test przewodowy rzetelnie kontroluje wpływ Wi-Fi? Jak należy monitorować cichy oddział, gdy zanikają próbki pasywne?'
    }
  );

  regPhaseCase(
    'fortinet-fgcp-ha',
    'FGCP changes primary but a Catalyst still forwards the virtual MAC to the old port',
    {
      title: 'FGCP змінює основний вузол, але Catalyst далі пересилає віртуальний MAC у старий порт',
      platform: 'FortiOS 7.4.0 FGCP active-passive із віртуальними MAC • комутація Cisco Catalyst IOS XE • ліцензована ізольована пара',
      risk: 'Неправильне володіння пересиланням здатне ізолювати весь VLAN. Використовуйте незалежне управління та затверджене вікно ізольованої зміни ролі. Ніколи не розривайте зв’язність heartbeat.',
      status: 'Симульований інцидент • документацію Fortinet перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Кластер міжмережевих екранів звітує про одного справного primary, тоді як нові сеанси клієнтів в одному VLAN зазнають збою після планового переходу ролей. Інші VLAN відновлюються швидко.',
      topology: 'Клієнт VLAN 110 → Catalyst Gi1/0/11 до A або Gi1/0/12 до B → спільний шлюз FGCP 192.0.2.1 → сервер 198.51.100.20',
      symptoms: 'Зависає лише VLAN 110. Запис сусіда (ARP) на клієнті незмінний, а новий primary доступний через незалежне управління. Той самий клієнт працює з окремого тестового VLAN.',
      flow: 'Клієнт може зберігати прив’язку до шлюзу, але комутатор мусить змінити порт, через який досягається ця MAC-адреса. Трафік Gratuitous ARP від нового primary допомагає перенавчанню, однак явно закріплений статичний запис пересилання здатен утримувати трафік на старому порту.',
      hypotheses: 'Дефект реплікації сеансів насамперед перервав би встановлений трафік. Неузгоджений транк VLAN міг би заблокувати шлях резервного вузла. Статичний запис MAC передбачає продовження доставки до A навіть тоді, коли комутатор приймає трафік від B.',
      workflow: '1. Підтвердьте взаємодоповнювані ролі командою get system ha status з обох консолей. Не запускайте черговий перехід.\n2. Порівняйте кожен уражений віртуальний MAC із виводом Cisco show mac address-table vlan 110 та show interfaces trunk. Перевірте пересилання VLAN і журнали port-security.\n3. На ізольованому стенді порівняйте новий запит за наявності статичного мапінгу та після заміни його на затверджену модель із рухомим MAC.',
      cause: 'Попередній тимчасовий статичний запис пересилання для віртуального MAC шлюзу зберігся у VLAN 110. ARP-мапінг був правильним, але комутатор не міг перенавчити нове розташування шлюзу під час перемикання.',
      fix: 'З’ясуйте причину появи цього запису й отримайте від власника комутатора затверджену конфігурацію пересилання, сумісну з HA. У лабораторії приберіть лише застарілу прив’язку, зберігши сторонні засоби захисту порту. Перевірте динамічне навчання на активному шляху.',
      rollback: 'Якщо новий шлях залишається недоступним, поверніть володіння пересиланням раніше перевіреному вузлу перед відновленням будь-якого старого мапінгу. Підтвердьте єдиний primary та стабільне пересилання перед продовженням тренування.',
      validate: 'Протестуйте перехід у кожному напрямку на ізольованій парі. Окремо зафіксуйте розташування віртуального MAC у кожному VLAN, успішність нових транзакцій і безперервність встановленої передачі. Перевірте відсутність постійних переміщень MAC або неочікуваних порушень політики.',
      prevent: 'Документуйте рухомі адреси HA й перевіряйте статичні записи на комутаторах під час кожної заміни обладнання. Додавайте як контрольні, так і уражені VLAN до перевірок перемикання з боку комутатора.',
      questions: 'Чому правильний запис ARP може співіснувати з чорною дірою? Чому варто досліджувати нові з’єднання раніше за перехоплення наявних сеансів? Що відрізнить застаріле закріплення MAC від відсутнього дозволеного VLAN?'
    },
    {
      title: 'FGCP zmienia węzeł primary, lecz Catalyst nadal kieruje wirtualny MAC na stary port',
      platform: 'FortiOS 7.4.0 FGCP active-passive z wirtualnymi adresami MAC • przełączanie Cisco Catalyst IOS XE • licencjonowana odizolowana para',
      risk: 'Błędne przypisanie przekazywania może odizolować cały VLAN. Korzystaj z niezależnego zarządzania i zatwierdzonego odizolowanego okna zmiany roli. Nigdy nie przerywaj łączności heartbeat.',
      status: 'Symulowany incydent • dokumentację Fortinet zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Klaster zapór zgłasza jednego zdrowego primary, podczas gdy nowe sesje klientów w jednym VLAN-ie zawodzą po planowanej zmianie roli. Pozostałe VLAN-y wracają do pracy natychmiast.',
      topology: 'Klient VLAN 110 → Catalyst Gi1/0/11 do A lub Gi1/0/12 do B → współdzielona brama FGCP 192.0.2.1 → serwer 198.51.100.20',
      symptoms: 'Zatrzymuje się wyłącznie VLAN 110. Wpis sąsiada na kliencie pozostaje bez zmian, a nowy primary jest osiągalny przez niezależne zarządzanie. Ten sam klient działa z osobnego testowego VLAN-u.',
      flow: 'Klient może zachować odwzorowanie bramy, ale przełącznik musi zmienić port używany do osiągnięcia tego adresu MAC. Ruch Gratuitous ARP z nowego primary wspiera naukę adresów, lecz jawnie przypięty statyczny wpis przekazywania utrzymuje ruch na starym porcie.',
      hypotheses: 'Wada replikacji sesji zakłóciłaby przede wszystkim nawiązany już ruch. Niespójny trunk VLAN mógłby zablokować ścieżkę węzła zapasowego. Statyczny wpis MAC przewiduje dalsze dostarczanie do A nawet wtedy, gdy przełącznik odbiera ruch z B.',
      workflow: '1. Potwierdź komplementarne role poleceniem get system ha status z obu konsol. Nie wywołuj kolejnego przełączenia.\n2. Porównaj każdy dotknięty wirtualny MAC z poleceniami Cisco show mac address-table vlan 110 oraz show interfaces trunk. Zweryfikuj przekazywanie VLAN i logi port-security.\n3. Na odizolowanym klonie porównaj świeże żądanie przy obecnym statycznym mapowaniu oraz po zastąpieniu go zatwierdzonym projektem z ruchomym adresem MAC.',
      cause: 'Poprzedni tymczasowy statyczny wpis przekazywania dla wirtualnego MAC bramy przetrwał w VLAN 110. Odwzorowanie ARP było poprawne, lecz przełącznik nie mógł ponownie nauczyć się lokalizacji bramy podczas przełączenia awaryjnego.',
      fix: 'Ustal powód istnienia wpisu i uzyskaj od właściciela przełącznika zatwierdzoną konfigurację przekazywania zgodną z HA. W laboratorium usuń wyłącznie przestarzałe przypięcie, zachowując pozostałe zabezpieczenia portu. Zweryfikuj dynamiczne uczenie na aktywnej ścieżce.',
      rollback: 'Jeśli nowa ścieżka pozostaje niedostępna, przywróć własność przekazywania do wcześniej sprawdzonego członka przed odtworzeniem jakiegokolwiek dawnego mapowania. Potwierdź pojedynczego primary i stabilne przekazywanie przed wznowieniem ćwiczenia.',
      validate: 'Przetestuj zmianę roli w obu kierunkach na odizolowanej parze. Zapisz osobno lokalizację wirtualnego MAC w każdym VLAN-ie, sukces nowych transakcji i ciągłość nawiązanego transferu. Zweryfikuj brak ciągłych przeskoków MAC lub nieoczekiwanych naruszeń polityki.',
      prevent: 'Dokumentuj mobilne adresy HA oraz przeprowadzaj audyt statycznych wpisów na przełącznikach przy każdej wymianie sprzętu. Uwzględniaj zarówno VLAN-y kontrolne, jak i produkcyjne w testach przełączeń po stronie przełącznika.',
      questions: 'Dlaczego poprawny wpis ARP może współistnieć z czarną dziurą? Dlaczego warto zbadać świeże połączenia przed przejęciem trwających sesji? Co odróżnia przestarzałe przypięcie MAC od brakującego dozwolonego VLAN-u?'
    }
  );

  regPhaseCase(
    'ftc-plant-restore',
    'A newly routed OT boundary stops read-only multicast telemetry',
    {
      title: 'Щойно маршрутизована межа OT зупиняє односторонню multicast-телеметрію',
      platform: 'FortiOS 7.4.5 • просте маршрутизоване пересилання multicast • ізольовані комутатори Aruba CX та Cisco Catalyst • ліцензовані пристрої або робочий аркуш трасування',
      risk: 'Зміна області дії multicast здатна розкрити або посилити трафік. Використовуйте одноразові ізольовані лабораторні VLAN і лише синтетичну телеметрію. Жодних живих проб чи змін політик у мережі OT.',
      status: 'Симульований інцидент • документацію Fortinet перевірено 2026-12-16 • без виконання на живому пристрої',
      impact: 'Після впровадження виробничої DMZ інформаційні панелі історика втрачають симульований потік телеметрії. Наявний unicast-моніторинг і керування верстатами продовжують працювати.',
      topology: 'Синтетичне джерело 192.0.2.10 → вихідний VLAN Aruba CX → маршрутизована межа FortiGate → приймальний VLAN Catalyst → тестовий слухач 198.51.100.20, підписаний на 239.10.10.10 UDP/5000',
      symptoms: 'Приймач відображає чинне членство в групі. Тестовий слухач у тій самій підмережі отримує кожну дейтаграму, проте на іншому боці маршрутизатора жодного відповідного пакета не з’являється.',
      flow: 'Комутатор Layer 2 може передавати дейтаграму з TTL 1 у межах одного VLAN. Маршрутизована межа зменшує TTL на один перехід. У зазначеному простому режимі пересилання пакету потрібен принаймні TTL 2 для перетину однієї маршрутизованої межі. Сама підписка на групу не здатна розширити закладену відправником область розповсюдження.',
      hypotheses: 'Відсутня підписка IGMP порушила б доставку вниз за течією, але не пояснює зафіксований недостатній TTL. Відсутність політики multicast є ще одним імовірним збоєм на межі. Джерело, обмежене локальною доставкою, передбачає успіх виключно для контрольного слухача в тому самому VLAN.',
      workflow: '1. Звірте затверджене джерело, групу та мапінг слухачів із власником виробництва. Аналізуйте лише пасивні знеособлені спостереження з обох боків.\n2. Порівняйте вихідний VLAN Aruba і членство на Catalyst із режимом маршрутизації та multicast-політикою FortiGate. Розрізняйте звичайні дозволи unicast і пересилання multicast.\n3. На ізольованому емуляторі використайте нешкідливі нумеровані дейтаграми з TTL 1, а потім 2. Порівняйте лічильники послідовності відправника й слухача та переконайтеся, що жоден сторонній сегмент їх не отримує.',
      cause: 'Видавець телеметрії проєктувався для одного широкомовного домену й зберіг TTL 1 після сегментації. Канальний рівень і підписка приймача були справними.',
      fix: 'Віддавайте перевагу схваленому застосунком колектору всередині початкової зони з контрольованим unicast-експортом у DMZ, якщо потік має залишатися локальним. Для явно авторизованого маршрутизованого потоку перевірте підтримку з боку відправника та мінімально необхідний масштаб на ізольованому клоні перед будь-яким проєктним рішенням у продакшні.',
      rollback: 'Зупиніть синтетичного відправника та відновіть початкову лабораторну конфігурацію пересилання. Якщо приймання дизайну не вдається, збережіть попередній затверджений шлях збору й не об’єднуйте межу OT мостом як обхідний шлях.',
      validate: 'Зафіксуйте нумеровану доставку та можливі пропуски на дозволеному приймачі, відсутність трафіку в неавторизованому тестовому VLAN і справні незалежні контрольні потоки unicast. Вимагайте підтвердження актуальності та обсягу даних від власника застосунку.',
      prevent: 'Додайте multicast-групу, TTL відправника, очікувану кількість переходів і володіння приймачами до аудиту перед міграцією. Перевіряйте, чи підтримує кожен промисловий сервіс маршрутизацію, ще до перенесення межі.',
      questions: 'Чому таблиця членства IGMP може бути правильною, коли приймач нічого не отримує? Коли колектор усередині OT є кращим вибором за маршрутизацію multicast? Які докази змінили б діагноз, якби TTL уже був достатнім?'
    },
    {
      title: 'Nowo routowana granica OT zatrzymuje jednokierunkową telemetrię multicast',
      platform: 'FortiOS 7.4.5 • proste routowane przekazywanie multicast • odizolowane przełączniki Aruba CX i Cisco Catalyst • licencjonowane urządzenia lub arkusz analizy śladów',
      risk: 'Zmiana zasięgu multicast może ujawnić lub zwielokrotnić ruch. Używaj jednorazowych odizolowanych VLAN-ów laboratoryjnych i wyłącznie syntetycznej telemetrii. Brak żywych sond lub zmian polityk w sieci OT.',
      status: 'Symulowany incydent • dokumentację Fortinet zweryfikowano 2026-12-16 • bez wykonania na żywym urządzeniu',
      impact: 'Po wprowadzeniu przemysłowej strefy DMZ panele historyka tracą symulowany strumień telemetrii. Istniejący monitoring unicast i sterowanie maszynami pozostają dostępne.',
      topology: 'Syntetyczne źródło 192.0.2.10 → źródłowy VLAN Aruba CX → routowana granica FortiGate → odbiorczy VLAN Catalyst → testowy odbiornik 198.51.100.20 dołączający do 239.10.10.10 UDP/5000',
      symptoms: 'Odbiornik wykazuje bieżącą przynależność do grupy. Testowy odbiornik w tej samej podsieci odbiera każdy datagram, lecz po drugiej stronie routera nie pojawia się żaden pasujący pakiet.',
      flow: 'Przełącznik Layer 2 może przenieść datagram z TTL 1 w obrębie tego samego VLAN-u. Granica routowana zużywa jeden przeskok. W przytoczonym prostym trybie przekazywania pakiet potrzebuje co najmniej TTL 2 do przejścia jednej granicy routowanej. Sama przynależność do grupy nie rozszerzy zasięgu zamierzonego przez nadawcę.',
      hypotheses: 'Brak zgłoszenia przynależności wpłynąłby na dostarczanie w dół sieci, ale nie tłumaczy zaobserwowanego niewystarczającego TTL. Brak polityki multicast jest kolejną możliwą usterką na granicy. Źródło ograniczone do dystrybucji lokalnej przewiduje powodzenie wyłącznie dla odbiornika kontrolnego w tym samym VLAN-ie.',
      workflow: '1. Zweryfikuj zatwierdzone źródło, grupę oraz mapowanie odbiorników z właścicielem zakładu. Analizuj wyłącznie pasywne zanonimizowane obserwacje z obu stron.\n2. Porównaj źródłowy VLAN Aruba i członkostwo na Catalyst z trybem routingu i polityką multicast FortiGate. Odróżnij zwykłe uprawnienie unicast od przekazywania multicast.\n3. Na odizolowanym emulatorze użyj nieszkodliwych numerowanych datagramów o TTL 1, a następnie 2. Porównaj liczniki sekwencji nadawcy i odbiornika oraz potwierdź, że żaden niepowiązany segment ich nie odbiera.',
      cause: 'Wydawca telemetrii został zaprojektowany dla pojedynczej domeny rozgłoszeniowej i zachował TTL 1 po segmentacji. Warstwa łącza oraz przynależność odbiornika działały prawidłowo.',
      fix: 'Preferuj zatwierdzony przez aplikację kolektor wewnątrz pierwotnej strefy z kontrolowanym eksportem unicast do DMZ, jeśli strumień ma pozostać lokalny. Dla jawnie autoryzowanego strumienia routowanego zweryfikuj wsparcie nadawcy i minimalny zasięg na odizolowanym klonie przed jakąkolwiek decyzją produkcyjną.',
      rollback: 'Zatrzymaj syntetycznego nadawcę i przywróć pierwotną laboratoryjną konfigurację przekazywania. Jeśli akceptacja projektu się nie powiedzie, zachowaj wcześniejszą zatwierdzoną ścieżkę zbierania danych i nie mostkuj granicy OT na skróty.',
      validate: 'Zarejestruj numerowane dostarczenie i ewentualne luki na uprawnionym odbiorniku, brak ruchu w nieautoryzowanym testowym VLAN-ie oraz zdrowe niezależne testy kontrolne unicast. Wymagaj potwierdzenia świeżości i zakresu danych od właściciela aplikacji.',
      prevent: 'Dodaj grupę multicast, TTL nadawcy, planowaną liczbę przeskoków i własność odbiorników do analizy przed migracją. Sprawdź przed przeniesieniem granicy, czy każda usługa przemysłowa wspiera routing.',
      questions: 'Dlaczego tablica przynależności IGMP może być poprawna, gdy odbiornik nic nie dostaje? Kiedy kolektor OT jest lepszy od routingu multicast? Jakie dowody zmieniłyby diagnozę, gdyby TTL był już wystarczający?'
    }
  );

  regPhaseCase(
    'stackwise-svl-dad',
    'Stop a dual-active test with a missing witness path',
    {
      title: 'Зупиніть тест dual-active за відсутності шляху-свідка',
      platform: 'Cisco C9500X-28C8D · IOS XE 17.12.x · нижчестоящий Aruba CX',
      risk: 'Критичний · ніколи не розривайте останній SVL на живій парі. Проводьте перевірку на підставі зафіксованих доказів.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Склад залежить від єдиного логічного комутатора розподілу. Команда переключення хоче зімітувати повний розрив між шасі.',
      topology: 'LAG на Aruba CX → два шасі 9500X ↔ два лінки SVL і окремий канал fast hello',
      symptoms: 'Обидва шасі виглядають справними, SSO готове. Аудит комутації виявляє вільний кабель на патч-панелі.',
      flow: 'SVL переносить координацію між шасі. Після повного розділення необхідне незалежне підтвердження, що партнер усе ще живий. Звичайний нижчестоящий LACP не є виявленням enhanced PAgP.',
      hypotheses: 'Помилково скомутоване волокно DAD, неактивний налаштований порт, спільний кабельний канал або оманливий справний стан standby.',
      workflow: 'Зупиніть тест. Перевірте фактичні ролі портів на обох шасі, простежте окремий маршрут, огляньте рівень приймання та порівняйте активний стан із планом завантаження. Порівняйте відмову одного лінка SVL із повним розділенням на схемі.',
      cause: 'Перемичку DAD зняли під час маркування. Справність SSO описувала поточну координацію, а не незалежне виявлення після розщеплення стека.',
      fix: 'Відновіть задокументований виділений шлях. Для нової інсталяції зарезервуйте окремі підтримувані порти та сплануйте необхідне перезавантаження перед міграцією. Підтвердьте виявлення fast hello на парі до погодження.',
      rollback: 'Скасуйте переключення, якщо бодай один вузол не погоджується. Збережіть цілий SVL і резервоване пересилання. Якщо розщеплення вже сталося, дійте за процедурою відновлення платформи з незалежних консолей.',
      validate: 'Перевірте обидві кінцеві точки DAD і учасники SVL після перекомутації. Перевірте стабільний системний ідентифікатор унизу та трафік через обох учасників. Вимагайте ізольованої репетиції розщеплення перед заявленням часу відновлення.',
      prevent: 'Фіксуйте фізичне рознесення трас і фотографії кінцевих точок у документації передачі. Дозволяйте тести розщеплення лише за підтвердженої справності свідка.',
      questions: 'Яка несправність здатна вивести з ладу одночасно SVL і DAD? Чому сам пучок LACP не є достатнім доказом?'
    },
    {
      title: 'Zatrzymaj test dual-active przy brakującej ścieżce świadka',
      platform: 'Cisco C9500X-28C8D · IOS XE 17.12.x · przełącznik dostępowy Aruba CX',
      risk: 'Krytyczne · nigdy nie przerywaj ostatniego łącza SVL na żywej parze. Testuj na podstawie zarejestrowanych dowodów.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Magazyn zależy od pojedynczego logicznego przełącznika dystrybucyjnego. Zespół przełączenia chce zasymulować całkowite rozcięcie połączeń między obudowami.',
      topology: 'LAG na Aruba CX → dwa chassis 9500X ↔ dwa łącza SVL oraz osobny fast hello',
      symptoms: 'Obie obudowy wyglądają zdrowo i SSO jest gotowe. Audyt okablowania wykrywa wolny przewód na panelu krosowym.',
      flow: 'SVL przenosi koordynację między obudowami. Po całkowitym rozdzieleniu niezbędny jest niezależny dowód, że drugi węzeł nadal działa. Zwykły podrzędny LACP nie pełni funkcji detekcji enhanced PAgP.',
      hypotheses: 'Źle skrosowane włókno DAD, nieaktywny skonfigurowany port, wspólny kanał kablowy albo mylący zdrowy stan standby.',
      workflow: 'Zatrzymaj test. Zweryfikuj rzeczywiste role portów na obu obudowach, prześledź osobną ścieżkę, sprawdź moc odbiorczą i porównaj stan bieżący z planem rozruchu. Porównaj awarię pojedynczego łącza SVL z całkowitym podziałem na schemacie.',
      cause: 'Połączenie skrośne DAD zostało zdjęte podczas etykietowania. Kondycja SSO opisywała bieżącą koordynację, a nie niezależne wykrywanie po podziale pary.',
      fix: 'Przywróć udokumentowaną dedykowaną ścieżkę. W nowej budowie zarezerwuj osobne wspierane porty i zaplanuj wymagany restart przed migracją. Potwierdź wykrywanie fast hello przed zatwierdzeniem testu.',
      rollback: 'Przerwij przełączenie, jeśli którakolwiek strona wykazuje rozbieżność. Zachowaj nienaruszone SVL oraz redundantne przekazywanie. Jeśli już doszło do podziału, wykonaj procedurę odtwarzania platformy z niezależnych konsol.',
      validate: 'Sprawdź oba końce DAD i członków SVL po przepięciu. Zweryfikuj stabilny identyfikator systemowy w dół sieci oraz ruch przez obu członków. Wymagaj odizolowanej próby podziału przed deklarowaniem czasów odtwarzania.',
      prevent: 'Rejestruj fizyczną rozdzielność tras oraz zdjęcia zakończeń w dokumentacji przekazania. Uzależniaj testy podziału od potwierdzonej sprawności świadka.',
      questions: 'Jaka usterka mogłaby usunąć jednocześnie SVL i DAD? Dlaczego sam agregat LACP jest niewystarczającym dowodem?'
    }
  );

  regPhaseCase(
    'c9300-loopguard-evidence',
    'Trace a broadcast storm through a temporary machine bridge',
    {
      title: 'Відстеження широкомовного шторму через тимчасовий міст верстата',
      platform: 'Cisco C9300 IOS XE 17.12.x та Aruba CX 10.13 · MST',
      risk: 'Критичний · узгодьте безпечний стан виробництва перед ізоляцією будь-якого лінка.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Операторські термінали зависають у двох виробничих комірках. Команда в диспетчерській усе ще має локальний консольний доступ.',
      topology: 'Розподіл C9300 → комутатори доступу CX A та B → тимчасовий некерований міст у верстаті',
      symptoms: 'Обсяг ARP різко зростає, а кілька стаціонарних MAC-адрес по черзі стрибають між двома аплінками.',
      flow: 'Широкомовні кадри циркулюють через прихований зворотний шлях. Навчання того самого джерела на поперемінних портах перенаправляє unicast і посилює лавинну розсилку.',
      hypotheses: 'Легітимний роумінг, кінцевий пристрій із надмірним широкомовним трафіком, перевибори кореня або додатковий міст лише для даних.',
      workflow: 'Зіставте переміщення MAC і стрибки широкомовного трафіку з журналом комутацій. Простежте одне стаціонарне джерело на обох аплінках. Перевірте фактичне отримання BPDU та зміни за інстансами. Отримайте погодження операційної команди на ізоляцію лише щойно доданого плеча.',
      cause: 'Міст усередині верстата замкнув петлю, невидиму для spanning tree. Подальші повідомлення про зміну топології стали наслідком падіння та підняття лінків.',
      fix: 'Приберіть тимчасове зворотне плече під наглядом персоналу виробництва. Замініть його одним задокументованим підключенням або сертифікованим керованим рішенням резервування.',
      rollback: 'Якщо відключене плече живить критичний вузол, використайте його затверджений автономний шлях. Не підключайте відому петлю знову для відновлення доступу.',
      validate: 'Порівняйте два періоди звичайного навантаження з базовими рівнями широкомовного трафіку. Вимагайте стабільного навчання MAC, незмінного кореня та пульсів застосунків в обох комірках.',
      prevent: 'Реєструйте тимчасові мости та забороняйте некеровані резервні з’єднання. BPDU Guard не може зреагувати на BPDU, які до нього взагалі не доходять.',
      questions: 'Які докази відокремлюють джерело шторму від петлі? Чому корінь STP може залишатися незмінним?'
    },
    {
      title: 'Śledzenie burzy rozgłoszeniowej przez tymczasowy most maszynowy',
      platform: 'Cisco C9300 IOS XE 17.12.x i Aruba CX 10.13 · MST',
      risk: 'Krytyczne · uzgodnij bezpieczny stan zakładu przed odizolowaniem jakiegokolwiek łącza.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Terminale operatorskie zacinają się w dwóch gniazdach produkcyjnych. Zespół w sterowni nadal ma lokalny dostęp konsolowy.',
      topology: 'Dystrybucja C9300 → przełączniki dostępowe CX A i B → tymczasowy niezarządzany most maszynowy',
      symptoms: 'Wolumen ARP gwałtownie rośnie, a wiele stacjonarnych adresów MAC przeskakuje naprzemiennie między dwoma łączami uplink.',
      flow: 'Pakiety rozgłoszeniowe krążą przez nieobserwowaną ścieżkę powrotną. Uczenie tego samego źródła na naprzemiennych portach przekierowuje ruch unicast i potęguje zalewanie sieci.',
      hypotheses: 'Prawidłowy roaming, urządzenie końcowe generujące nadmiarowe rozgłoszenia, wahania korzenia STP albo dodatkowy most przepuszczający wyłącznie dane.',
      workflow: 'Powiąż przemieszczenia MAC oraz przyrosty rozgłoszeń z dziennikiem przełączeń okablowania. Prześledź jedno stacjonarne źródło z obu łączy uplink. Sprawdź rzeczywisty odbiór BPDU i zmiany w poszczególnych instancjach. Uzyskaj zgodę operacyjną na odizolowanie wyłącznie nowo dodanej odnogi.',
      cause: 'Most w maszynie zamknął pętlę niewidoczną dla spanning tree. Późniejsze powiadomienia o zmianach topologii były skutkiem wahań łączy.',
      fix: 'Usuń tymczasową odnogę powrotną pod nadzorem zakładu. Zastąp ją jednym udokumentowanym podłączeniem lub zweryfikowanym zarządzanym rozwiązaniem redundantnym.',
      rollback: 'Jeśli usunięta odnoga zasila krytyczne urządzenie, użyj jego zatwierdzonej ścieżki autonomicznej. Nie podłączaj ponownie znanej pętli, aby przywrócić dostęp.',
      validate: 'Porównaj dwa okresy normalnego obciążenia z bazowymi poziomami rozgłoszeń. Wymagaj stabilnego uczenia MAC, stałego korzenia oraz poprawnych sygnałów kontrolnych aplikacji w obu gniazdach.',
      prevent: 'Rejestruj tymczasowe mosty i zabraniaj niezarządzanych połączeń nadmiarowych. BPDU Guard nie zareaguje na ramki BPDU, których nigdy nie otrzyma.',
      questions: 'Jakie dowody oddzielają źródło burzy od pętli? Dlaczego korzeń STP może pozostać niezmieniony?'
    }
  );


  // =========================================================================
  // PHASE CASES (20..29 of 40)
  // =========================================================================
  regPhaseCase(
    'c9300-lacp-rehearsal',
    'Interpret a half-built cross-stack LAG and a missing VLAN',
    {
      title: 'Інтерпретація частково зібраного міжстекового LAG і відсутнього VLAN',
      platform: 'Aruba CX 10.13 і стек Catalyst 9300 IOS XE 17.12.x',
      risk: 'Високий · залишення одного активного учасника може порушити вимогу minimum-links. Перевірте спершу це обмеження.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Трафік резервного копіювання має лише половину запланованої пропускної здатності, а реєстрація сканерів не працює після переключення.',
      topology: 'CX LAG 20 → учасники стека 1 та 2 → ретранслятор DHCP (DHCP relay)',
      symptoms: 'Корпоративний VLAN 10 працює. Сканери у VLAN 120 ніколи не отримують пропозицію DHCP (offer).',
      flow: 'N означає синхронізований стан (in sync), а C/D вказують на collecting та distributing. O означає out of sync. Узгодження LACP не узгоджує списки дозволених VLAN.',
      hypotheses: 'Перехресне кабелювання до іншого вузла, хибне членство в port-channel, розбіжність тегованого переліку VLAN або вичерпаний пул DHCP.',
      workflow: 'Порівняйте ідентифікатори партнера та ключі, отримані на обох лінках CX. Не вимагайте, щоб локальні та віддалені ключі дорівнювали один одному. Перевірте логічний транк на кожному кінці. Простежте один запит DHCP на вході, в агрегаті та на ретрансляторі.',
      cause: 'Другий учасник закінчувався в Po21. Окремо в Po20 було пропущено VLAN 120. Саме лише відновлення пропускної здатності не поверне шлях для сканерів.',
      fix: 'Переконайтеся, що Po21 не має іншого цільового призначення на цьому порту. Виправте ізольовану прив’язку учасника, а потім додайте виключно затверджений тегований VLAN на Po20. Проводьте перевірку після кожної зміни.',
      rollback: 'Виведіть доданого учасника, якщо вибір у LACP почне коливатися. Відновіть збережений набір VLAN і поверніть сканери на початковий стик, якщо ізоляція зміниться.',
      validate: 'Вимагайте двох синхронізованих учасників у режимі пересилання зі узгодженими ключами партнера, повного обміну DHCP у VLAN 120, відсутності неавторизованих VLAN та безперервної роботи сервісу під час тестової втрати одного учасника.',
      prevent: 'Перевіряйте склад агрегата та цільові списки VLAN окремо в автоматизованій перевірці перед змінами.',
      questions: 'Чому один потік усе одно може використовувати лише один лінк? Який симптом залишився б навіть за справного агрегата?'
    },
    {
      title: 'Interpretacja częściowo zbudowanego międzystosowego LAG i brakującego VLAN-u',
      platform: 'Aruba CX 10.13 i stos Catalyst 9300 IOS XE 17.12.x',
      risk: 'Wysokie · utrzymanie pojedynczego działającego członka może naruszać regułę minimum-links. Sprawdź to w pierwszej kolejności.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Ruch kopii zapasowych ma połowę planowanej przepustowości, a rejestracja skanerów zawodzi po przełączeniu.',
      topology: 'CX LAG 20 → członkowie stosu 1 i 2 → przekaźnik DHCP (DHCP relay)',
      symptoms: 'Korporacyjny VLAN 10 działa. Skanery w VLAN 120 nigdy nie otrzymują oferty DHCP.',
      flow: 'N oznacza synchronizację (in sync), a C/D oznaczają collecting i distributing. O oznacza out of sync. Wybór w LACP nie negocjuje list dozwolonych VLAN-ów.',
      hypotheses: 'Skrosowane połączenie do innego portu, błędna przynależność do kanału, rozbieżność tagowanych VLAN-ów lub wyczerpana pula DHCP.',
      workflow: 'Porównaj tożsamości partnera oraz klucze odbierane na obu członkach CX. Nie wymagaj, aby klucze lokalne i zdalne były sobie równe. Sprawdź logiczny trunk na obu końcach. Prześledź jedną transakcję DHCP na wejściu, w agregacie i na przekaźniku.',
      cause: 'Drugi członek kończył się na Po21. Osobno Po20 pomijał VLAN 120. Samo przywrócenie pełnej przepustowości nie odtworzy ścieżki dla skanerów.',
      fix: 'Potwierdź, że Po21 nie ma zamierzonego zastosowania na tym porcie. Popraw odizolowane przypisanie członka, a następnie dodaj wyłącznie zatwierdzony tagowany VLAN do Po20. Weryfikuj działanie po każdej zmianie.',
      rollback: 'Usuń etapowo dodanego członka, jeśli wybór portów zacznie falować. Przywróć zapisany zestaw VLAN-ów i cofnij skanery na pierwotny styk, jeśli zmienią się warunki izolacji.',
      validate: 'Wymagaj dwóch zsynchronizowanych członków przekazujących ruch ze spójnymi kluczami partnera, pełnej wymiany DHCP w VLAN 120, braku nieautoryzowanych VLAN-ów oraz utrzymania usługi podczas testowej utraty jednego członka.',
      prevent: 'Porównuj przynależność do agregatu i intencję VLAN osobno w automatyzacji przed wdrożeniem.',
      questions: 'Dlaczego jeden przepływ nadal może korzystać wyłącznie z jednego łącza? Jaki objaw pozostałby przy w pełni sprawnym agregacie?'
    }
  );

  regPhaseCase(
    'diagnosing-low-rx-otdr',
    'Distinguish a polarity fault from gradual attenuation',
    {
      title: 'Розрізнення порушення полярності та поступового загасання в оптиці',
      platform: 'Cisco IOS XE 17.x та Aruba CX 10.13 · дуплексний оптичний шлях, перевіряйте підтримку DOM',
      risk: 'Роботи дозволені лише кваліфікованому персоналу з оптики. Дотримуйтеся вимог лазерної безпеки та ніколи не зазирайте в оптичне волокно.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Резервний міжбудинковий канал відмовляє безпосередньо перед плановим обслуговуванням основного каналу.',
      topology: 'Cisco Tx → дві патч-панелі → Aruba Rx, окрема зворотна жила',
      symptoms: 'Раніше старий лінк демонстрував зростання кількості помилок. Після заміни панелі жоден приймач не бачить світла.',
      flow: 'До перекомутації оцінене пряме загасання зросло з 5 до 12 дБ. Комутація Tx-до-Tx позбавила обидва приймачі дійсного джерела сигналу.',
      hypotheses: 'Брудний конектор, деградація передавача, неправильна полярність, несумісна довжина хвилі або адміністративно вимкнений інтерфейс.',
      workflow: 'Перевірте номери моделей оптичних модулів, відповідність напрямків і стани обох Tx. Порівняйте історичні значення DOM із допусками модуля. Залучіть команду з оптики для незалежної сертифікації кінцевих точок і вимірювання загасання. Вважайте показники за межами вимірювального діапазону невідомими, а не точним загасанням.',
      cause: 'Порушена полярність пояснює раптове падіння лінка. Окрема проблема надмірного загасання існувала ще до зміни та досі потребує приймального тестування.',
      fix: 'Відновіть відповідність Tx-до-Rx за затвердженою схемою панелей. Залучіть кваліфікований персонал для огляду й усунення ділянки з високими втратами перед переведенням робочого трафіку.',
      rollback: 'Залиште основний канал у роботі та скасуйте його обслуговування, якщо оптичний запас (margin) залишається недостатнім. Відновіть задокументовану попередню карту комутації.',
      validate: 'Перевірте обидва напрямки відносно фактичних порогів приймачів, узгодженого запасу та каліброваних вимірювань загасання. Спостерігайте за приростом помилок FCS під час репрезентативного трафіку.',
      prevent: 'Фіксуйте базові показники загасання кожної жили, температури та маркування обох кінців ще під час введення в експлуатацію.',
      questions: 'Чого не здатна локалізувати діагностика DOM? Чому самого лише виправлення полярності недостатньо?'
    },
    {
      title: 'Odróżnienie błędu polaryzacji od stopniowego tłumienia optycznego',
      platform: 'Cisco IOS XE 17.x i Aruba CX 10.13 · dupleksowa ścieżka optyczna, sprawdź obsługę DOM',
      risk: 'Prace wyłącznie dla uprawnionego personelu światłowodowego. Przestrzegaj procedur bezpieczeństwa optycznego i nigdy nie patrz w głąb włókna.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Zapasowa ścieżka międzybudynkowa ulega awarii tuż przed planowanym oknem serwisowym ścieżki głównej.',
      topology: 'Cisco Tx → dwa panele krosowe → Aruba Rx, osobne włókno powrotne',
      symptoms: 'Stare łącze wykazywało rosnącą liczbę błędów. Po wymianie panelu żaden z odbiorników nie odbiera światła.',
      flow: 'Przed przepięciem szacowane tłumienie w przód wzrosło z 5 do 12 dB. Odwzorowanie Tx-do-Tx pozbawiło oba odbiorniki prawidłowego źródła sygnału.',
      hypotheses: 'Zabrudzone złącze, uszkodzenie nadajnika, błędna polaryzacja, niezgodna długość fali lub wyłączony interfejs.',
      workflow: 'Potwierdź numery katalogowe wkładek, przypisanie torów i stany obu nadajników Tx. Porównaj historyczne odczyty DOM z limitami modułu. Zleć zespołowi światłowodowemu niezależną certyfikację zakończeń i pomiar tłumienności. Traktuj odczyty spoza zakresu pomiarowego jako nieznane, a nie dokładną wartość strat.',
      cause: 'Błędna polaryzacja wyjaśnia nagłą przerwę w działaniu. Osobny problem nadmiernej tłumienności występował już przed zmianą i nadal wymaga testów odbiorczych.',
      fix: 'Przywróć ciągłość Tx-do-Rx według zatwierdzonej mapy paneli. Zleć wykwalifikowanemu personelowi inspekcję i naprawę odcinka o dużych stratach przed puszczeniem ruchu usługowego.',
      rollback: 'Utrzymaj ścieżkę główną w działaniu i odwołaj jej serwis, jeśli margines optyczny pozostaje niewystarczający. Przywróć udokumentowaną poprzednią mapę połączeń.',
      validate: 'Zweryfikuj oba kierunki względem rzeczywistych limitów odbiornika, uzgodnionego marginesu i skalibrowanych pomiarów strat. Obserwuj przyrosty FCS podczas reprezentatywnego ruchu.',
      prevent: 'Zapisuj bazowe tłumienie każdego włókna, temperaturę i etykiety zakończeń podczas odbioru technicznego.',
      questions: 'Czego nie potrafi zlokalizować diagnostyka DOM? Dlaczego samo poprawienie polaryzacji byłoby niewystarczające?'
    }
  );

  regPhaseCase(
    'ospf-adjacency-failures',
    'Find why an OSPF neighbor never completes exchange',
    {
      title: 'З’ясування, чому сусід OSPF не може завершити обмін базою станів',
      platform: 'Кандидат Cisco IOS XE 17.12 та FRRouting · OSPFv2',
      risk: 'Високий · зміна MTU скидає суміжності. Зберігайте незалежний маршрут управління.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Завод залишається без маршрутизованого резерву після заміни одного транзитного стику.',
      topology: 'Транзит C9300 10.0.12.1/30 ↔ FRR 10.0.12.2/30',
      symptoms: 'Обидві сторони бачать пакети Hello, але обмін базою станів постійно перезапускається.',
      flow: 'Пакет OSPFv2 DBD рекламує MTU інтерфейсу. На такому звичайному каналі приймач відхиляє заявлений розмір, що перевищує його власну здатність прийому, навіть якщо сам пакет DBD поміщається в кадр.',
      hypotheses: 'Дублікат Router ID, невідповідність MTU, вибіркова фільтрація або порушений зворотний шлях.',
      workflow: 'Підтвердьте унікальність Router ID, синхронізуйте напрямки захоплення пакетів і порівняйте поле MTU в DBD з MTU приймального інтерфейсу. Розрізняйте IP MTU і розмір кадру. Врахуйте накладні витрати інкапсуляції перед вибором спільного значення.',
      cause: 'Замінена сторона зберегла тестовий MTU 1400 байтів. Маленькі пакети Hello не перевіряли фактично допустимий розмір корисного навантаження.',
      fix: 'Встановіть на обох кінцях підтримуване спільне значення в ізольованій лабораторії. Підтвердьте стан Full і порівняйте репрезентативну передачу застосунку.',
      rollback: 'Відновіть попередню узгоджену пару та попередній транзит, якщо синхронізація бази даних не вдається. Не маскуйте реальну невідповідність вимкненням перевірки MTU.',
      validate: 'Перевірте стабільність стану Full упродовж кількох інтервалів dead, очікувані LSA, встановлені next hop та успішну двосторонню передачу пакетів розміром, близьким до межі.',
      prevent: 'Перевіряйте узгодження DBD та фактичний розмір пакетів у data plane до спрямування продакшн-трафіку через нову інкапсуляцію.',
      questions: 'Чому навіть невеликий пакет DBD може бути відхилений? Який тест виявляє андерлей, що тихо відкидає повнорозмірні пакети?'
    },
    {
      title: 'Ustalenie, dlaczego sąsiad OSPF nigdy nie kończy wymiany bazy danych',
      platform: 'Kandydat Cisco IOS XE 17.12 oraz FRRouting · OSPFv2',
      risk: 'Wysokie · zmiany MTU resetują sąsiedztwa. Zachowaj niezależną ścieżkę zarządzania.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Zakład nie ma routowanej ścieżki zapasowej po wymianie jednego styku tranzytowego.',
      topology: 'Tranzyt C9300 10.0.12.1/30 ↔ FRR 10.0.12.2/30',
      symptoms: 'Obie strony widzą pakiety Hello, lecz wymiana bazy danych stale uruchamia się od nowa.',
      flow: 'Pakiet OSPFv2 DBD ogłasza MTU interfejsu. Odbiornik odrzuca rozgłoszony rozmiar przekraczający jego własne możliwości odbiorcze na tym zwykłym łączu, nawet gdy sam pakiet DBD się mieści.',
      hypotheses: 'Zduplikowany Router ID, niezgodność MTU, selektywne filtrowanie albo uszkodzona ścieżka powrotna.',
      workflow: 'Potwierdź unikalne identyfikatory, wyrównaj kierunki przechwytywania pakietów i porównaj pole MTU w DBD z interfejsem odbierającym. Odróżnij IP MTU od rozmiaru ramki. Uwzględnij narzut enkapsulacji przed wyborem wspólnej wartości.',
      cause: 'Wymieniona strona zachowała testowe MTU 1400 bajtów. Małe pakiety Hello nie stanowiły testu maksymalnego rozmiaru ładunku.',
      fix: 'Ustaw po obu stronach wspieraną wspólną wartość w odizolowanym laboratorium. Potwierdź stan Full i porównaj reprezentatywny transfer aplikacji.',
      rollback: 'Przywróć wcześniejszą dopasowaną parę oraz poprzedni tranzyt, jeśli synchronizacja bazy zawiedzie. Nie maskuj rzeczywistej niezgodności poprzez wyłączanie kontroli MTU.',
      validate: 'Zweryfikuj stan Full przez wiele przedziałów dead interval, oczekiwane LSA, zainstalowane kolejne przeskoki oraz udany dwukierunkowy transfer bliski limitu rozmiaru.',
      prevent: 'Testuj negocjację DBD oraz rozmiar pakietów w płaszczyźnie danych przed przełączeniem ruchu produkcyjnego na nową enkapsulację.',
      questions: 'Dlaczego nawet mały pakiet DBD może zostać odrzucony? Który test wykrywa warstwę podkładową (underlay) po cichu gubiącą pełnowymiarowe pakiety?'
    }
  );

  regPhaseCase(
    'linux-mtu-route',
    'Resolve a TLS stall beyond an IPsec handoff',
    {
      title: 'Усунення зависання TLS за стиком IPsec',
      platform: 'Linux 6.x і маршрутизований тунель FortiOS 7.4 · IPv4 PMTUD',
      risk: 'Середній · уникайте глобальних змін MSS і надто широких змін політик ICMP.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Сторінки автентифікації завантажуються, але завантаження документа в ERP зависає після міграції на зашифрований шлях.',
      topology: 'Клієнт Linux → Catalyst → тунель FortiGate → застосунок',
      symptoms: 'Короткі обміни працюють, включно з рукостисканням TCP. Більше завантаження постійно повторює той самий номер послідовності.',
      flow: 'Крайовий вузол тунелю не може переслати великий пакет із прапором DF. Втрата зворотного керуючого повідомлення не дає відправнику адаптуватися. За 20-байтного заголовка IPv4 і 20-байтного заголовка TCP бюджет 1400 байтів залишає 1360 байтів даних.',
      hypotheses: 'Обмеження швидкості сервером, збій TLS, асиметрична втрата сеансу або чорна діра Path MTU.',
      workflow: 'Зіставте цитований заголовок вихідного пакета в повідомленні ICMP із проблемним кортежем. Порівняйте часові мітки клієнта й крайового вузла, змінюйте розмір IP-пакетів у межах лабораторної стелі та перевірте політику на зворотному шляху. Враховуйте апаратне розвантаження захоплення пакетів (offloads).',
      cause: 'Проміжна політика відкидала відповідні повідомлення про необхідність фрагментації. Повторне передавання тривало з початковим розміром пакета.',
      fix: 'Відновіть вузько обмежене проходження сигналізації PMTUD. За потреби протестуйте обмеження MSS для нових TCP-з’єднань на цій межі, вимірюючи обидва напрямки.',
      rollback: 'Поверніть попередній шлях і знімок політики, якщо зачіпається сторонній трафік. Приберіть тимчасові коригування MSS після виправлення сигналізації.',
      validate: 'Повторіть завантаження та вивантаження на нових сеансах і підтвердьте просування номера підтвердження ACK. Окремо перевірте навантаження, що не використовує TCP.',
      prevent: 'Додавайте врахування накладних витрат інкапсуляції, зворотного керуючого трафіку та перебіру розмірів пакетів до приймального тестування оверлеїв.',
      questions: 'Чому MSS залишає UDP незахищеним? Чому тест обов’язково треба повторювати на новому сеансі?'
    },
    {
      title: 'Rozwiązanie zawieszenia TLS za stykiem IPsec',
      platform: 'Linux 6.x i tunel oparty na trasach FortiOS 7.4 · IPv4 PMTUD',
      risk: 'Średnie · unikaj globalnych zmian MSS oraz zbyt szerokich zmian polityki ICMP.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Strony uwierzytelniania ładują się poprawnie, lecz wysyłanie dokumentu do ERP zawiesza się po migracji na ścieżkę szyfrowaną.',
      topology: 'Klient Linux → Catalyst → tunel FortiGate → aplikacja',
      symptoms: 'Małe wymiany działają, w tym uzgadnianie TCP. Większa wysyłka powtarza ten sam numer sekwencyjny.',
      flow: 'Brzeg tunelu nie może przekazać dużego pakietu z flagą DF. Utrata zwrotnego komunikatu sterującego uniemożliwia nadawcy dostosowanie rozmiaru. Dla 20-bajtowego nagłówka IPv4 i 20-bajtowego nagłówka TCP budżet 1400 bajtów pozostawia 1360 bajtów ładunku.',
      hypotheses: 'Ograniczanie ruchu przez serwer, awaria TLS, asymetryczna utrata sesji albo czarna dziura Path MTU.',
      workflow: 'Dopasuj cytowany oryginalny nagłówek w komunikacie ICMP do błędnej krotki. Porównaj znaczniki czasu klienta i brzegu, zmieniaj rozmiar IP poniżej limitu laboratoryjnego i sprawdź politykę na ścieżce powrotnej. Uwzględnij odciążenia sieciowe przy przechwytywaniu (capture offloads).',
      cause: 'Pośrednia polityka odrzucała odpowiednie komunikaty o konieczności fragmentacji. Retransmisja trwała nadal przy pierwotnym rozmiarze pakietu.',
      fix: 'Przywróć wąsko ograniczoną sygnalizację PMTUD. Jeśli to konieczne, przetestuj limit MSS na nowych połączeniach TCP na tej granicy, mierząc oba kierunki.',
      rollback: 'Przywróć poprzednią ścieżkę oraz migawkę polityki, jeśli zmieni się ruch postronny. Usuń tymczasowe korekty MSS po naprawieniu sygnalizacji.',
      validate: 'Powtórz wysyłania i pobierania w nowych sesjach oraz potwierdź postęp numeru ACK. Przetestuj osobno ruch nieoparty na TCP.',
      prevent: 'Uwzględniaj narzut enkapsulacji, zwrotny ruch sterujący oraz przemiatania rozmiaru pakietów podczas akceptacji sieci nakładkowych.',
      questions: 'Dlaczego MSS pozostawia ruch UDP bez rozwiązania? Dlaczego test należy powtórzyć na nowej sesji?'
    }
  );

  regPhaseCase(
    'ddi-range-headroom',
    'Trace a shift-change lease shortage past NAC',
    {
      title: 'Відстеження вичерпання пулу оренд DHCP під час зміни робочих змін поза NAC',
      platform: 'Infoblox NIOS 9.x, ClearPass 6.12, Catalyst 9300 · DHCPv4',
      risk: 'Високий · ніколи не очищуйте активні оренди силоміць, щоб звільнити місце.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Нові сканери не можуть підключитися, тоді як раніше підключені пристрої продовжують збирати замовлення.',
      topology: 'Сканер → Aruba AP → ретранслятор Cisco 192.0.2.1 → NIOS',
      symptoms: 'Автентифікація проходить успішно. Нові пристрої призначають собі адреси самостійно (APIPA).',
      flow: 'Успішне призначення ролі переводить клієнта у відповідну підмережу. Ретранслятор ідентифікує цю підмережу для сервера. Наявна оренда може оновлюватися, навіть коли в пулі немає вільної адреси для нового клієнта.',
      hypotheses: 'Неправильне застосування політики примусу, відсутній зворотний шлях відповіді ретранслятора, вичерпаний динамічний пул або відмова синхронізації failover, що блокує видачу.',
      workflow: 'Зіставте ID транзакції та ідентичність клієнта на AP, ретрансляторі й сервері. Перевірте вибір підмережі, унікальні активні оренди та виключення на обох вузлах. Порівняйте нові виділення з продовженнями наявних оренд.',
      cause: 'Дві робочі зміни перекриваються на 45 хвилин і повністю займають 96 доступних слотів. Моніторинг помилково враховував виключені адреси як вільне місце.',
      fix: 'Перевірте IPAM, статичні резервації та володіння пулами між вузлами. Проведіть пілот попередньо погодженого невикористаного діапазону в тій самій підмережі. Зміну тривалості оренди розглядайте лише після моделювання навантаження від продовжень.',
      rollback: 'Зупиніть видачу нових адрес із пілотного діапазону в разі виникнення конфлікту. Збережіть уже видані адреси, доки клієнти не мігрують або оренди не спливуть. Узгодьте стан обох вузлів.',
      validate: 'Перевірте повний обмін Discover–Offer–Request–ACK, коректні параметри DNS, розв’язання імен і реальну транзакцію комплектації. Виміряйте запас адрес під час наступного перекриття змін.',
      prevent: 'Прогнозуйте пікову кількість одночасних унікальних клієнтів із урахуванням зарезервованих адрес. Налаштуйте сповіщення про прогнозоване вичерпання до перезмінки.',
      questions: 'Чому одне успішне продовження оренди може ввести вас в оману? Коли навіть додаткові адреси не допомогли б?'
    },
    {
      title: 'Śledzenie wyczerpania dzierżaw DHCP podczas zmiany roboczej poza NAC',
      platform: 'Infoblox NIOS 9.x, ClearPass 6.12, Catalyst 9300 · DHCPv4',
      risk: 'Wysokie · nigdy nie czyść aktywnych dzierżaw, aby odzyskać przestrzeń adresową.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Nowe skanery nie otrzymują adresu, podczas gdy wcześniej uwierzytelnione urządzenia nadal realizują zlecenia.',
      topology: 'Skaner → Aruba AP → przekaźnik Cisco 192.0.2.1 → NIOS',
      symptoms: 'Uwierzytelnianie kończy się sukcesem. Nowe urządzenia przypisują sobie adresy automatycznie (APIPA).',
      flow: 'Pomyślne przypisanie roli umieszcza klienta w odpowiedniej podsieci. Przekaźnik wskazuje tę podsieć serwerowi. Istniejąca dzierżawa może zostać odnowiona nawet wtedy, gdy brakuje wolnego adresu dla nowego klienta.',
      hypotheses: 'Błędne egzekwowanie polityki, brak ścieżki zwrotnej dla przekaźnika, wyczerpana pula dynamiczna albo blokada alokacji po stronie failover serwera.',
      workflow: 'Skoreluj identyfikator transakcji i tożsamość klienta na AP, przekaźniku i serwerze. Sprawdź wybór podsieci, unikalne aktywne dzierżawy oraz wykluczenia po obu stronach pary. Porównaj nowe przydziały z odnowieniami.',
      cause: 'Dwie zmiany nakładają się przez 45 minut i zajmują wszystkie 96 użytecznych adresów. Monitoring wliczał wykluczenia jako wolne miejsce.',
      fix: 'Zweryfikuj IPAM, rezerwacje statyczne oraz własność węzłów. Przetestuj pilotażowo wcześniej zatwierdzony nieużywany zakres w tej samej podsieci. Zmianę czasu dzierżawy rozważ dopiero po zamodelowaniu obciążenia odnowieniami.',
      rollback: 'Wstrzymaj nowe przydziały z zakresu pilotażowego w razie konfliktu. Zachowaj już wydane adresy do czasu migracji klientów lub wygaśnięcia dzierżaw. Uzgodnij oba węzły pary.',
      validate: 'Sprawdź pełną wymianę Discover–Offer–Request–ACK, poprawne ustawienia DNS, rozwiązywanie nazw oraz transakcję kompletacji. Zmierz zapas adresów podczas kolejnej zmiany roboczej.',
      prevent: 'Prognozuj jednoczesną liczbę unikalnych klientów powiększoną o adresy zarezerwowane. Ustaw alarmy prognozowanego wyczerpania przed zmianami personelu.',
      questions: 'Dlaczego jedno udane odnowienie dzierżawy może wprowadzić w błąd? Kiedy nawet dodatkowe adresy nie rozwiązałyby problemu?'
    }
  );

  regPhaseCase(
    'ft-memory',
    'Distinguish a memory regression from a concurrency peak',
    {
      title: 'Розрізнення регресії пам’яті від піку одночасних з’єднань',
      platform: 'FortiGate FortiOS 7.4.8 режим NAT • ізольований пристрій і вищестоящий Cisco',
      risk: 'Високий · не вимикайте інспекцію та не змінюйте пороги, щоб прибрати тривогу.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Нові зашифровані замовлення зазнають збою після пілотного оновлення. Неуражений контрольний майданчик працює на попередній затвердженій збірці.',
      topology: 'Клієнти філії → Catalyst → FortiGate → інспектований застосунок',
      symptoms: 'Наявні сеанси зберігаються. Споживання пам’яті зростає під час пакетної обробки й не спадає очікувано після її завершення.',
      flow: 'Допуск нових з’єднань може змінюватися під тиском пам’яті відповідно до налаштованої поведінки. Справний висхідний шлях не гарантує успішної інспекції нових транзакцій.',
      hypotheses: 'Зростання кількості сеансів, оновлення сигнатур, відмінність в обсязі RAM віртуальної машини або утримання пам’яті, залежне від релізу.',
      workflow: 'Перевірте синхронізацію часу, обсяг RAM, профіль, споживання процесами та кількість одночасних сеансів. Повторіть те саме обмежене навантаження на чистих клонах. Порівняйте рівень пам’яті після зняття навантаження та фактичні події допуску. Завершіть експеримент до створення навантаження на спільні сервіси.',
      cause: 'У цій моделі лише нова збірка утримує пам’ять після спаду навантаження та входить у режим conserve. Це ізолює кандидата на регресію конкретного образу ПЗ, а не доведений дефект вендора чи витік конкретного процесу.',
      fix: 'Заморозьте хвилю оновлень. Використовуйте неуражений майданчик у межах його ємності. Передайте знеособлені метрики до/після та точні ревізії ПЗ для відтворення в службі підтримки.',
      rollback: 'Застосуйте підтримуваний шлях відновлення з відповідною збереженою конфігурацією та залежностями сигнатур. Не припускайте, що новіша конфігурація безпомилково відновиться на старішій збірці.',
      validate: 'Підтвердьте вихід зі стану conserve, інспектовані позитивний і негативний контрольні тести та стабільний рівень пам’яті після спаду навантаження впродовж кількох ідентичних прогонів.',
      prevent: 'Визначте період витримки (soak period) і допустиму межу пам’яті після завершення навантаження поряд із піковим порогом CPU.',
      questions: 'Як оновлення сигнатур здатне спотворити порівняння? Що дало б підставу відновити розгортання?'
    },
    {
      title: 'Odróżnienie regresji pamięci od szczytu współbieżności sesji',
      platform: 'FortiGate FortiOS 7.4.8 tryb NAT • odizolowane urządzenie i nadrzędny Cisco',
      risk: 'Wysokie · nie wyłączaj inspekcji ani nie zmieniaj progów, aby uciszyć alarm.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Nowe szyfrowane zamówienia zawodzą po pilotażowej aktualizacji. Nienaruszona lokalizacja kontrolna korzysta z poprzedniej zatwierdzonej wersji.',
      topology: 'Klienci oddziału → Catalyst → FortiGate → inspekcjonowana aplikacja',
      symptoms: 'Istniejące sesje działają nadal. Zużycie pamięci rośnie podczas przetwarzania wsadowego i nie spada zgodnie z oczekiwaniami.',
      flow: 'Dopuszczanie nowych połączeń może zmieniać się pod presją pamięci zgodnie ze skonfigurowanym zachowaniem. Zdrowa ścieżka nadrzędna nie gwarantuje, że nowe transakcje przejdą inspekcję pomyślnie.',
      hypotheses: 'Wzrost liczby sesji, aktualizacja sygnatur, różnica przydziału pamięci RAM maszyny wirtualnej albo retencja pamięci zależna od wydania.',
      workflow: 'Zweryfikuj czas, pamięć RAM, profil, zużycie przez procesy i liczbę równoległych sesji. Powtórz to samo ograniczone obciążenie na świeżych klonach. Porównaj poziom pamięci po wygaszeniu ruchu oraz faktyczne zdarzenia dopuszczania połączeń. Zakończ eksperyment przed obciążeniem usług współdzielonych.',
      cause: 'W tym modelu wyłącznie nowa kompilacja zatrzymuje pamięć po wygaszeniu sesji i wchodzi w tryb conserve. Izoluje to kandydata na regresję zależną od obrazu, a nie udowodnioną wadę producenta czy wyciek konkretnego procesu.',
      fix: 'Wstrzymaj falę wdrożeń. Korzystaj z nienaruszonej lokalizacji w ramach jej pojemności. Przekaż zanonimizowane metryki sprzed i po oraz dokładne wersje w celu odtworzenia przez wsparcie.',
      rollback: 'Użyj wspieranej ścieżki przywracania wraz z dopasowaną zapisaną konfiguracją i zależnościami zawartości. Nie zakładaj, że nowsza konfiguracja odtworzy się poprawnie na starszym wydaniu.',
      validate: 'Potwierdź wyjście ze stanu conserve, pozytywne i negatywne testy kontrolne z inspekcją oraz stabilną pamięć po opróżnieniu sesji w wielu identycznych przebiegach.',
      prevent: 'Zdefiniuj okres wygrzewania (soak period) oraz limit akceptacji pamięci po wygaszeniu obciążenia obok progu szczytowego CPU.',
      questions: 'W jaki sposób aktualizacja sygnatur zakłóciłaby porównanie? Co uzasadniałoby wznowienie aktualizacji?'
    }
  );

  regPhaseCase(
    'c9300-next-boot',
    'Block a stack reload despite a healthy running image',
    {
      title: 'Блокування перезавантаження стека попри справний поточний образ',
      platform: 'Cisco C9300 IOS XE 17.12.x режим install та бездротовий доступ Aruba AP',
      risk: 'Критичний · жодного перезавантаження продакшну для діагностики. Використовуйте докази з клону та незалежну консоль.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Вікно обслуговування охоплює всі голосові точки доступу на поверсі. Невдале наступне завантаження позбавило б поверх останнього радіопокриття.',
      topology: 'Голосові клієнти → PoE AP → стек C9300 → маршрутизоване ядро',
      symptoms: 'Стек стабільний після оновлення, але автоматизація повідомляє про неузгоджений інвентар наступного завантаження (next-boot).',
      flow: 'Запущене ПЗ описує поточні активні процеси. Наступне завантаження керується постійними параметрами boot і локально зчитуваними файлами. Живлення PoE та автентифікація точок доступу відновлюються пізніше за базову комутацію.',
      hypotheses: 'Колектор розбирає старий вивід, застаріла змінна boot, відсутній файл пакета або незафіксований (uncommitted) стан інсталяції.',
      workflow: 'Порівняйте сирі налаштування поточного та наступного завантаження для кожного учасника стека. Перевірте кожен шлях у локальному сховищі. Окремо перевірте посилання на пакети та стан install. Оцініть час відновлення AP за базовою лінією репетиції.',
      cause: 'Другий учасник зберіг застаріле посилання на завантаження. Поточне членство в стеку не здатне гарантувати успішний майбутній холодний старт.',
      fix: 'Призупиніть вікно робіт і узгодьте постійну ціль завантаження за допомогою процедури install для конкретного релізу на клоні. Перевірте всі зазначені файли до будь-якого контрольованого перезавантаження.',
      rollback: 'Збережіть перевірений резервний набір файлів і збережену конфігурацію. Скасуйте роботи, якщо відсутня незалежна консоль або запасне покриття AP. Використовуйте погоджений образ відновлення лише після перевірок підтримки.',
      validate: 'Відпрацюйте повне завантаження на тестовому стенді. Підтвердьте ролі, ідентичність образів, справність кільця стека, PoE та приєднання AP. Зафіксуйте час проходження автентифікованого дзвінка на відновленому поверсі.',
      prevent: 'Зберігайте стан поточного та наступного завантаження як окремі приймальні перевірки для кожного серійного номера.',
      questions: 'Чому стабільний активний учасник може приховувати майбутню аварію? У який момент зупиняється таймер відновлення застосунку?'
    },
    {
      title: 'Zablokowanie restartu stosu mimo zdrowego uruchomionego obrazu',
      platform: 'Cisco C9300 IOS XE 17.12.x tryb install i dostęp Aruba AP',
      risk: 'Krytyczne · brak restartów produkcyjnych na potrzeby diagnostyki. Korzystaj z dowodów z klona oraz niezależnej konsoli.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Okno serwisowe obejmuje wszystkie głosowe punkty dostępowe na piętrze. Nieudany kolejny rozruch odebrałby ostatnie pokrycie radiowe.',
      topology: 'Klienci głosowi → punkty dostępowe PoE → stos C9300 → routowany rdzeń',
      symptoms: 'Stos działa stabilnie po aktualizacji, ale automatyzacja zgłasza niespójny stan inwentarza kolejnego rozruchu (next-boot).',
      flow: 'Bieżące oprogramowanie opisuje działające procesy. Następny rozruch zależy od trwałych ustawień boot i lokalnie czytelnych plików. Zasilanie PoE i uwierzytelnianie punktów dostępowych wracają później niż samo przełączanie.',
      hypotheses: 'Kolektor parsujący stary wynik, nieaktualna zmienna boot, brakujący pakiet albo niezatwierdzony stan instalacji.',
      workflow: 'Porównaj surowe ustawienia bieżącego i następnego rozruchu dla każdego członka stosu. Rozwiąż każdą ścieżkę względem lokalnej pamięci masowej. Sprawdź osobno referencje pakietów i stan install. Oszacuj czas powrotu AP na podstawie próby bazowej.',
      cause: 'Członek 2 zachował przestarzałą referencję rozruchową. Obecne członkostwo w stosie nie potwierdza poprawnego przyszłego zimnego startu.',
      fix: 'Wstrzymaj okno i uzgodnij trwały cel rozruchu za pomocą procedury install właściwej dla danego wydania na klonie. Zweryfikuj wszystkie wskazane pliki przed jakimkolwiek nadzorowanym restartem.',
      rollback: 'Zachowaj sprawdzony zestaw odtworzeniowy i zapisaną konfigurację. Odwołaj okno, jeśli brakuje niezależnej konsoli lub zapasowego zasięgu AP. Używaj zatwierdzonego obrazu odzyskiwania dopiero po weryfikacji wsparcia.',
      validate: 'Przećwicz pełny rozruch na środowisku stagingowym. Potwierdź role, spójność obrazów, kondycję pierścienia, PoE oraz dołączanie AP. Zmierz czas uwierzytelnionej rozmowy przez odtworzone piętro.',
      prevent: 'Zapisuj stan bieżącego oraz następnego rozruchu jako odrębne kontrole odbiorcze dla każdego numeru seryjnego.',
      questions: 'Dlaczego stabilny aktywny członek może ukrywać przyszłą awarię? Kiedy zatrzymuje się stoper odtwarzania aplikacji?'
    }
  );

  regPhaseCase(
    'iosxe-bgp-ospf-bfd-nsf',
    'Prove route feedback during two-way redistribution',
    {
      title: 'Доведення зворотного зв’язку маршрутів під час двосторонньої редистрибуції',
      platform: 'Кандидат Cisco IOS XE 17.12 · ізольована модель маршрутизації EIGRP та OSPF',
      risk: 'Високий · зміни редистрибуції здатні злити цілі домени маршрутизації. Використовуйте від’єднану модель.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте версії обох вузлів і ліцензії в лабораторії',
      impact: 'Виведений з експлуатації заводський префікс залишається досяжним у таблицях маршрутизації, а пакети циркулюють туди-сюди між двома прикордонними майданчиками.',
      topology: 'EIGRP завод → межа A → ядро OSPF → межа B → EIGRP завод',
      symptoms: 'Відкликаний префікс /24 знову з’являється як зовнішній маршрут. Трафік ніколи не досягає чинного призначення.',
      flow: 'Редистрибуція створює новий маршрут у другому протоколі. Без захисту походження цей маршрут може здаватися придатним для зворотного імпорту. Два локально логічні вибори на окремих вузлах утворюють цикл пересилання.',
      hypotheses: 'Застарілий запис у базі даних, навмисний агрегат, статичний резервний маршрут або петля зворотного зв’язку двосторонньої редистрибуції.',
      workflow: 'Зафіксуйте протокол-джерело, обраний next hop, зовнішній тег і маршрутизатор походження на кожній стороні. Простежте конкретний префікс /24, а не агрегат. Порівняйте з контрольним префіксом. На клоні приберіть джерело й спостерігайте відкликання на обох межах.',
      cause: 'Межа B впустила зовнішній маршрут, що походив із заводу, назад у заводський домен. Межа A продовжувала експортувати повернений шлях.',
      fix: 'Визначте точні списки володіння префіксами, застосуйте обидва напрямні фільтри захисту в кожній точці редистрибуції та задайте коректні для протоколу початкові метрики. Незалежно перевірте збереження тегів. За можливості віддавайте перевагу одній точці межі або сумаризації.',
      rollback: 'Утримуйте зворотний напрямок заблокованим, якщо петля повторюється. Поверніться до затвердженої єдиної точки редистрибуції, контролюючи досяжність потрібних сервісів.',
      validate: 'Відкличте джерело в ізольованій моделі. Вимагайте зникнення точного маршруту на обох сторонах, потім відновіть і перевірте експорт виключно в одному напрямку. Перевірте на несанкціонованому префіксі.',
      prevent: 'Призначайте володіння тегами та за замовчуванням відхиляйте невідомі префікси. Додавайте аналіз поведінки відкликання та маршрути скидання (discard routes) для агрегатів в архітектурні перегляди.',
      questions: 'Чому самої адміністративної відстані недостатньо? Як виявити, що проміжна політика зрізала тег маршруту?'
    },
    {
      title: 'Udowodnienie pętli zwrotnej tras podczas dwukierunkowej redystrybucji',
      platform: 'Kandydat Cisco IOS XE 17.12 · odizolowany model routingu EIGRP i OSPF',
      risk: 'Wysokie · zmiany redystrybucji mogą wywołać wyciek całych domen routingu. Korzystaj z odłączonego modelu.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź wersje obu stron i licencje w laboratorium',
      impact: 'Wycofany prefiks zakładu pozostaje osiągalny w tablicach routingu, a pakiety krążą między dwiema lokalizacjami granicznymi.',
      topology: 'EIGRP zakład → granica A → rdzeń OSPF → granica B → EIGRP zakład',
      symptoms: 'Wycofany prefiks /24 pojawia się ponownie jako trasa zewnętrzna. Ruch nigdy nie dociera do prawidłowego celu.',
      flow: 'Redystrybucja tworzy nową trasę w drugim protokole. Bez strażnika pochodzenia trasa ta może wyglądać na kwalifikującą się do ponownego importu. Dwa lokalnie sensowne wybory na osobnych routerach tworzą cykl przekazywania.',
      hypotheses: 'Nieaktualny wpis bazy danych, celowy agregat, statyczna trasa zapasowa albo sprzężenie zwrotne wzajemnej redystrybucji.',
      workflow: 'Zapisz protokół źródłowy, wybrany next hop, zewnętrzny tag i router źródłowy po obu stronach. Śledź konkretny prefiks /24 zamiast sumaryzacji. Porównaj z prefiksem kontrolnym. Na klonie usuń źródło i obserwuj wycofanie na obu granicach.',
      cause: 'Granica B przyjęła pochodzącą z zakładu trasę zewnętrzną z powrotem do domeny zakładu. Granica A nadal eksportowała zawróconą ścieżkę.',
      fix: 'Zdefiniuj dokładne listy własności prefiksów, zastosuj oba kierunkowe strażniki w każdym punkcie redystrybucji i podaj metryki początkowe właściwe dla protokołu. Zweryfikuj zachowanie tagów niezależnie. Tam gdzie to możliwe, preferuj jedną granicę lub sumaryzację.',
      rollback: 'Utrzymaj kierunek powrotny stłumiony, jeśli pętla powróci. Wróć do zatwierdzonego pojedynczego punktu redystrybucji, sprawdzając osiągalność wymaganych usług.',
      validate: 'Wycofaj źródło w odizolowanym modelu. Wymagaj zniknięcia dokładnej trasy po obu stronach, a następnie przywróć i zweryfikuj eksport tylko w jednym kierunku. Przetestuj niezatwierdzony prefiks.',
      prevent: 'Przypisz własność tagów i domyślnie odrzucaj nieznane prefiksy. Uwzględniaj zachowanie przy wycofywaniu tras oraz trasy porzucające (discard routes) dla sumaryzacji w przeglądach projektowych.',
      questions: 'Dlaczego sam dystans administracyjny nie wystarcza? Jak wykryć usunięcie tagu przez pośrednią politykę?'
    }
  );

  regPhaseCase(
    'smf-vs-mmf-dispersion',
    'Isolate an optical polarity Tx/Rx swap and DOM margin loss',
    {
      title: 'Ізоляція переплутування оптичної полярності Tx/Rx та втрати запасу DOM',
      platform: 'Cisco Catalyst 9500 IOS XE 17.12 · Aruba CX 8360 · 10GBASE-LR SMF',
      risk: 'Високий · ніколи не дивіться в торці активного волокна та не обходьте захисні шторки лазера.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте оптичні бюджети в лабораторії',
      impact: 'Щойно скросований магістральний аплінк 10G по темному волокну залишається в стані down з обох боків, тоді як паралельний лінк деградує зі зростанням помилок FCS.',
      topology: 'C9500-A Hu1/0/1 → панель ODF A/B (OS2 SMF) → CX-8360 1/1/49',
      symptoms: 'Лінк A залишається в стані down/down після комутації; лінк B перебуває в up/up, але втрачає 1.8% jumbo-кадрів зі стабільним приростом вхідних помилок CRC/FCS.',
      flow: 'Обидва передавачі випромінюють нормальну потужність, але жоден приймач не бачить світла на лінку A, тому що Tx скросований на Tx через касету ODF. Лінк B зазнає 11.3 дБ вносимого загасання біля порога чутливості приймача, що викликає бітові помилки під навантаженням.',
      hypotheses: 'Невідповідність довжини хвилі оптики (SR проти LR), переплутана пряма/перехресна полярність LC, брудний або пошкоджений зварний/роз’ємний стик чи невідповідність швидкості/FEC.',
      workflow: '1. Перевірте збіг довжин хвиль 10GBASE-LR і одномодових патчкордів OS2 на обох кінцях.\n2. Одночасно зчитайте рівні DOM Tx/Rx на обох комутаторах.\n3. Змініть полярність конектора LC на одному кінці лінка A в ODF та огляньте й очистіть конектори лінка B за допомогою оптичного мікроскопа перед вимірюванням втрат оптичним ватметром.',
      cause: 'На лінку A виникла пряма полярність A-до-A (Tx-до-Tx) у новій касеті ODF. На лінку B забруднена ферула адаптера APC/UPC додала ~8 дБ загасання.',
      fix: 'Виправте полярність клямки LC на лінку A (A-до-B Tx-до-Rx) та очистіть або замініть забруднений патчкорд і прохідний адаптер на лінку B.',
      rollback: 'Якщо рівень DOM Rx залишається нижче −10 дБм після чищення, тримайте лінк вимкненим (`shutdown`) і переведіть трафік на сертифікований резервний шлях на час проведення OTDR-вимірювань.',
      validate: 'Підтвердьте підняття обох лінків із рівнем DOM Rx від −3.0 дБм до −7.0 дБм (запас ≥7 дБ понад чутливість) і нулем помилок FCS/CRC протягом 15-хвилинного навантажувального тесту.',
      prevent: 'Вимагайте фотографії огляду торців під мікроскопом і двосторонні сертифікати вимірювання загасання OTDR/світломіром перед будь-яким переключенням ядра.',
      questions: 'Чому обидві сторони показують нормальний Tx, але Rx −40 дБм при помилці полярності? Чому показник Rx −13.8 дБм небезпечний навіть тоді, коли інтерфейс показує up/up?'
    },
    {
      title: 'Izolacja zamiany polaryzacji optycznej Tx/Rx i utraty marginesu DOM',
      platform: 'Cisco Catalyst 9500 IOS XE 17.12 · Aruba CX 8360 · 10GBASE-LR SMF',
      risk: 'Wysokie · nigdy nie patrz w końce aktywnych włókien ani nie omijaj osłon bezpieczeństwa lasera.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź budżety optyczne w laboratorium',
      impact: 'Świeżo skrosowany rdzeniowy uplink 10G na ciemnym włóknie pozostaje down po obu stronach, podczas gdy równoległe łącze ulega degradacji przy rosnących błędach FCS.',
      topology: 'C9500-A Hu1/0/1 → panel ODF A/B (OS2 SMF) → CX-8360 1/1/49',
      symptoms: 'Łącze A pozostaje w stanie down/down po skrosowaniu; łącze B jest w stanie up/up, lecz gubi 1.8% ramek jumbo ze stałym przyrostem błędów CRC/FCS na wejściu.',
      flow: 'Oba nadajniki emitują prawidłową moc, jednak żaden odbiornik nie widzi światła na łączu A, ponieważ Tx został połączony z Tx w kasecie ODF. Łącze B cierpi z powodu 11.3 dB tłumienia wtrąceniowego blisko progu czułości odbiornika, co wywołuje błędy bitowe pod obciążeniem.',
      hypotheses: 'Niezgodna długość fali optyki (SR vs LR), zamiana polaryzacji LC prosty vs krosowany, zabrudzony lub uszkodzony spaw/złącze albo niezgodność prędkości/FEC.',
      workflow: '1. Zweryfikuj zgodność modułów 10GBASE-LR i jednomodowych patchcordów OS2 na obu końcach.\n2. Odczytaj jednocześnie moc DOM Tx/Rx na obu przełącznikach.\n3. Zamień polaryzację zatrzasku LC na jednym końcu łącza A w ODF oraz skontroluj i wyczyść złącza łącza B mikroskopem światłowodowym przed pomiarem strat miernikiem mocy optycznej.',
      cause: 'Łącze A miało odwrócenie polaryzacji A-do-A (Tx-do-Tx) wprowadzone w nowej kasecie ODF. Łącze B miało zanieczyszczoną ferrulę adaptera APC/UPC dodającą ~8 dB tłumienia.',
      fix: 'Popraw polaryzację złącza LC na łączu A (A-do-B Tx-do-Rx) oraz wyczyść lub wymień zanieczyszczony patchcord i adapter przelotowy na łączu B.',
      rollback: 'Jeśli DOM Rx pozostaje poniżej −10 dBm po czyszczeniu, utrzymaj łącze wyłączone (`shutdown`) i przekieruj ruch na certyfikowaną ścieżkę redundantną na czas zlecenia pomiaru OTDR.',
      validate: 'Potwierdź, że oba łącza są podniesione z DOM Rx pomiędzy −3.0 dBm a −7.0 dBm (margines ≥7 dB ponad czułość) i zerową liczbą błędów FCS/CRC podczas 15-minutowego testu obciążeniowego.',
      prevent: 'Wymagaj zdjęć z inspekcji mikroskopem światłowodowym oraz dwukierunkowych certyfikatów tłumienności OTDR/miernika mocy przed każdym przełączeniem rdzenia.',
      questions: 'Dlaczego obie strony zgłaszają poprawne Tx i jednocześnie Rx −40 dBm przy zamianie polaryzacji? Dlaczego odczyt Rx −13.8 dBm jest niebezpieczny, nawet gdy interfejs pokazuje up/up?'
    }
  );

  regPhaseCase(
    'c9300-dhcp-boundary',
    'Resolve DHCP scope exhaustion and sticky lease starvation',
    {
      title: 'Усунення вичерпання області DHCP та голодування адрес через довгі оренди',
      platform: 'Cisco Catalyst 9300 IOS XE 17.12 · Infoblox/ISC DHCP · Aruba AP-635',
      risk: 'Середній · скорочення часу оренди збільшує навантаження широкомовного трафіку та ретрансляції DHCP; спершу перевірте синхронізацію failover-пари.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте таймери оренди в ізольованому VLAN',
      impact: 'Працівники денної зміни та ручні сканери не можуть отримати IP-адреси в кампусному Wi-Fi VLAN 120 попри 40% запасу фізичних портів і ємності AP.',
      topology: 'Бездротові/дротові клієнти → L3 SVI на C9300 (ip helper-address 10.10.50.10/.11) → HA-пара DHCP',
      symptoms: 'Клієнти підключаються до Wi-Fi та проходять 802.1X, після чого отримують тайм-аут і переходять на 169.254.x.x. Ранкові користувачі працюють без перебоїв.',
      flow: 'За 7-денного терміну оренди та рандомізації чи ротації MAC-адрес або приходу тимчасових відвідувачів пристрої, що вже пішли, утримують адреси цілий тиждень. Зараз у мережі перебувають лише 118 клієнтів, але всі 240 адрес заблоковані в активних прив’язках.',
      hypotheses: 'Відсутній `ip helper-address`, ненадійний (untrusted) аплінк DHCP Snooping, що відкидає DHCPOFFER, нелегітимний DHCP-сервер або вичерпання області через надмірну тривалість оренди.',
      workflow: '1. Перевірте, що DHCPDISCOVER доходить до ретранслятора (`show ip dhcp snooping statistics`) та до сервера.\n2. Порівняйте кількість активних бездротових клієнтів із кількістю активних оренд на сервері DHCP.\n3. Перевірте наявність конфліктних оренд `ABANDONED`, спричинених застарілими перевірками ARP/ping перед видачею.',
      cause: '7-денний таймер оренди на бездротовому VLAN /24 із високою плинністю клієнтів заблокував 122 оренди пристроїв, які вже залишили мережу, вичерпавши пул до приходу денної зміни.',
      fix: 'Зменште тривалість оренди DHCP у VLAN 120 до 4 годин (14400 с) для рухомих Wi-Fi-когорт, вивільніть прострочені/покинуті оренди або розширте підмережу до /23 під час планового вікна.',
      rollback: 'Відновіть попередній таймер оренди області, якщо навантаження CPU на ретранслятор або сервер несподівано зросте, і тимчасово виділіть суміжну вторинну підмережу/supernet виключно як аварійний міст.',
      validate: 'Підтвердьте, що запас вільних оренд перевищує 35% протягом одного циклу оренди, а щойно підключені сканери завершують обмін DORA менш ніж за 500 мс.',
      prevent: 'Узгоджуйте тривалість оренди DHCP із профілем мобільності (2–4 год для Wi-Fi/гостей, 24 год–7 днів для дротових/статичних пристроїв) та налаштуйте сповіщення при 80% заповненні пулу.',
      questions: 'Чому автентифікація 802.1X завершилася успішно, а призначення IP не спрацювало? Яким чином перевірка конфліктів DHCP може створювати адреси в стані `ABANDONED`?'
    },
    {
      title: 'Rozwiązanie wyczerpania zakresu DHCP i głodu adresowego przez długie dzierżawy',
      platform: 'Cisco Catalyst 9300 IOS XE 17.12 · Infoblox/ISC DHCP · Aruba AP-635',
      risk: 'Średnie · skracanie czasu dzierżawy zwiększa ruch rozgłoszeniowy i obciążenie przekaźnika DHCP; najpierw sprawdź synchronizację pary failover.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · przetestuj timery dzierżaw w odizolowanym VLAN-ie',
      impact: 'Pracownicy popołudniowej zmiany i skanery ręczne nie mogą uzyskać adresów IP w kampusowym Wi-Fi VLAN 120 mimo 40% zapasu portów fizycznych oraz pojemności AP.',
      topology: 'Klienci bezprzewodowi/przewodowi → L3 SVI na C9300 (ip helper-address 10.10.50.10/.11) → para HA DHCP',
      symptoms: 'Klienci łączą się z Wi-Fi i przechodzą 802.1X, po czym przekraczają limit czasu i kończą z adresem 169.254.x.x. Poranni użytkownicy pracują bez zakłóceń.',
      flow: 'Przy 7-dniowej dzierżawie oraz rotujących lub losowych adresach MAC albo gościach tymczasowych urządzenia, które opuściły sieć, blokują adresy przez cały tydzień. Obecnie online jest jedynie 118 klientów, ale wszystkie 240 adresów pozostają zajęte w aktywnych wiązaniach.',
      hypotheses: 'Brakujący `ip helper-address`, niezaufany uplink DHCP Snooping odrzucający pakiety DHCPOFFER, nieautoryzowany serwer DHCP lub wyczerpanie puli z powodu zbyt długiego czasu dzierżawy.',
      workflow: '1. Zweryfikuj, czy DHCPDISCOVER dociera do przekaźnika (`show ip dhcp snooping statistics`) oraz serwera.\n2. Porównaj liczbę aktywnych klientów bezprzewodowych z liczbą aktywnych dzierżaw na serwerze DHCP.\n3. Sprawdź obecność konfliktowych dzierżaw `ABANDONED` spowodowanych przestarzałymi testami ARP/ping przed ofertą.',
      cause: '7-dniowy czas dzierżawy w sieci bezprzewodowej /24 o dużej rotacji urządzeń zablokował 122 dzierżawy nieobecnych klientów, wyczerpując pulę przed przyjściem zmiany popołudniowej.',
      fix: 'Skróć czas dzierżawy DHCP w VLAN 120 do 4 godzin (14400 s) dla klientów mobilnych/Wi-Fi, odzyskaj wygasłe/porzucone dzierżawy albo rozszerz podsieć do /23 podczas planowanego okna serwisowego.',
      rollback: 'Przywróć poprzedni czas dzierżawy zakresu, jeśli CPU przekaźnika lub serwera gwałtownie wzrośnie, i tymczasowo wydziel przyległą podsieć wtórną lub supernet wyłącznie jako pomost awaryjny.',
      validate: 'Potwierdź, że zapas wolnych dzierżaw wzrośnie powyżej 35% w ciągu jednego cyklu dzierżawy, a nowo połączone skanery kończą proces DORA w czasie krótszym niż 500 ms.',
      prevent: 'Dopasuj czas trwania dzierżawy DHCP do profilu mobilności (2–4 h dla Wi-Fi/gości, 24 h–7 d dla sieci przewodowej/statycznej) oraz skonfiguruj alarmy przy 80% wykorzystaniu puli.',
      questions: 'Dlaczego uwierzytelnianie 802.1X powiodło się, podczas gdy przydzielenie adresu IP zawiodło? W jaki sposób wykrywanie konfliktów DHCP może tworzyć adresy oznaczone jako `ABANDONED`?'
    }
  );


  // =========================================================================
  // PHASE CASES (30..39 of 40)
  // =========================================================================
  regPhaseCase(
    'azure-nva-asymmetry',
    'Fix asymmetric cloud/firewall return-path session drops',
    {
      title: 'Усунення асиметричного скидання сеансів на зворотному шляху між хмарою та міжмережевим екраном',
      platform: 'Azure Hub-Spoke VNet · Palo Alto VM-Series / FortiGate NVA · UDR',
      risk: 'Високий · редагування UDR у Hub/Spoke впливає на живий трафік east-west та гібридний трафік; спершу перевіряйте на тестовій підмережі.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте ефективні маршрути для кожного NIC',
      impact: 'Сервери застосунків у Spoke-A (10.10.1.0/24) не можуть завершити TCP-рукостискання до бази даних у Spoke-B (10.20.2.0/24) щоразу, коли трафік проходить через Hub NVA.',
      topology: 'Spoke-A VM → Hub NVA (Active/Active ILB 10.0.1.10) → Spoke-B DB VM',
      symptoms: 'ICMP ping періодично проходить, якщо обробка без урахування стану, проте TCP/1433 зависає після SYN/SYN-ACK. Журнали сеансів NVA фіксують вихідний SYN, але нуль зворотних пакетів.',
      flow: 'Прямий SYN іде маршрутом Spoke-A -> NVA -> Spoke-B. Мережева карта Spoke-B використовує специфічніший системний маршрут Azure за замовчуванням типу VNetPeering для 10.10.0.0/16 і надсилає SYN-ACK напряму до Spoke-A в обхід stateful NVA. Spoke-A або NVA відкидає позастановий потік.',
      hypotheses: 'NSG блокує зворотний порт, вимкнений SNAT на NVA за балансувальником Active/Active ILB або відсутній взаємний UDR на Spoke-B, що спричиняє асиметрію зворотного шляху.',
      workflow: '1. Виконайте `az network nic show-effective-route-table` на NIC у Spoke-A та Spoke-B.\n2. Перегляньте таблицю сеансів і лічильники NVA на наявність асиметричних або позастанових (out-of-state) відкидань TCP.\n3. Перевірте, чи пара Active/Active NVA використовує ILB floating IP + SNAT, чи симетричні UDR.',
      cause: 'У Spoke-B був відсутній взаємний маршрут UDR, який спрямовував би 10.10.0.0/16 до Hub NVA ILB, тому системний маршрут VNetPeering у Azure скорочував шлях для зворотного SYN-ACK.',
      fix: 'Застосуйте симетричний UDR на підмережі Spoke-B (`10.10.0.0/16 -> VirtualAppliance 10.0.1.10`) та перевірте проби справності ILB NVA і узгодженість SNAT/маршрутизації.',
      rollback: 'Видаліть новий UDR із таблиці маршрутів Spoke-B, якщо сторонні підмережі втратять зв’язність, та ізолюйте тестування у виділеній тестовій підмережі `/28`.',
      validate: 'Підтвердьте, що `show-effective-route-table` в обох Spoke розв’язує префікс партнера через `10.0.1.10`, а сеанси TCP/1433 переходять у стан `ESTABLISHED` із двосторонніми лічильниками байтів на NVA.',
      prevent: 'Забезпечуйте генерацію симетричних UDR через модулі Terraform/Bicep і запускайте автоматизовані перевірки паритету ефективних маршрутів у CI/CD.',
      questions: 'Чому системний маршрут Azure VNetPeering переважає UDR `0.0.0.0/0` для трафіку spoke-to-spoke? У яких випадках SNAT на парі Active/Active NVA за ILB усе одно залишається необхідним?'
    },
    {
      title: 'Naprawa asymetrycznego zrywania sesji na ścieżce powrotnej chmury i zapory',
      platform: 'Azure Hub-Spoke VNet · Palo Alto VM-Series / FortiGate NVA · UDR',
      risk: 'Wysokie · edycja UDR w Hub/Spoke wpływa na żywy ruch east-west oraz hybrydowy; najpierw wykonaj etap testowy na podsieci testowej.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdzaj efektywne trasy dla każdego NIC',
      impact: 'Serwery aplikacji w Spoke-A (10.10.1.0/24) nie kończą uzgadniania TCP do bazy danych w Spoke-B (10.20.2.0/24), gdy ruch przechodzi przez Hub NVA.',
      topology: 'Spoke-A VM → Hub NVA (Active/Active ILB 10.0.1.10) → Spoke-B DB VM',
      symptoms: 'ICMP ping działa sporadycznie w trybie bezstanowym, jednak TCP/1433 zatrzymuje się po SYN/SYN-ACK. Logi sesji NVA pokazują wychodzący pakiet SYN i zero pakietów powrotnych.',
      flow: 'Pakiet SYN w przód biegnie ścieżką Spoke-A -> NVA -> Spoke-B. Karta NIC w Spoke-B używa bardziej szczegółowej domyślnej trasy systemowej Azure VNetPeering dla 10.10.0.0/16 i odsyła SYN-ACK bezpośrednio do Spoke-A z pominięciem stanowej zapory NVA. Spoke-A lub NVA odrzuca przepływ spoza stanu.',
      hypotheses: 'NSG blokujący port powrotny, wyłączony SNAT na NVA za Active/Active ILB albo brak wzajemnego wpisu UDR po stronie Spoke-B powodujący asymetrię powrotu.',
      workflow: '1. Uruchom `az network nic show-effective-route-table` na kartach NIC w Spoke-A oraz Spoke-B.\n2. Sprawdź tablicę sesji i liczniki NVA pod kątem asymetrycznych lub pozastanowych odrzuceń TCP.\n3. Zweryfikuj, czy para Active/Active NVA używa ILB floating IP + SNAT, czy symetrycznych tras UDR.',
      cause: 'Spoke-B nie posiadał wzajemnej trasy UDR kierującej 10.10.0.0/16 do Hub NVA ILB, więc trasa systemowa Azure VNetPeering skracała drogę zwrotnego pakietu SYN-ACK.',
      fix: 'Zastosuj symetryczną trasę UDR w podsieci Spoke-B (`10.10.0.0/16 -> VirtualAppliance 10.0.1.10`) oraz zweryfikuj sondy kondycji ILB dla NVA i spójność SNAT/routingu.',
      rollback: 'Usuń nowy wpis UDR z tablicy tras Spoke-B, jeśli niepowiązane podsieci stracą łączność, i ogranicz testy do dedykowanej podsieci testowej `/28`.',
      validate: 'Potwierdź, że `show-effective-route-table` w obu sieciach Spoke kieruje prefiks partnera przez `10.0.1.10`, a sesje TCP/1433 osiągają stan `ESTABLISHED` z dwukierunkowymi licznikami bajtów na NVA.',
      prevent: 'Wymuszaj generowanie symetrycznych tras UDR przez moduły Terraform/Bicep i uruchamiaj automatyczne kontrole zgodności efektywnych tras w potokach CI/CD.',
      questions: 'Dlaczego trasa systemowa Azure VNetPeering nadpisuje UDR `0.0.0.0/0` dla ruchu spoke-to-spoke? Kiedy SNAT na parze Active/Active NVA za ILB nadal pozostaje wymagany?'
    }
  );

  regPhaseCase(
    'iosxe-bgp-ospf-bfd-nsf',
    'Diagnose multi-vendor Cisco/Arista/Juniper BFD-over-LAG flap',
    {
      title: 'Діагностика мультивендорного флапінгу BFD-over-LAG між Cisco, Arista та Juniper',
      platform: 'Cisco ASR1000 IOS XE 17.12 · Arista EOS 4.31 · Juniper MX Junos 23.4',
      risk: 'Високий · агресивні таймери BFD (<50 мс x 3) на перевантажених або зав’язаних на CPU лінках запускають каскадні скидання BGP/OSPF.',
      status: 'Концепцію звірено з документацією · нормалізована симуляція · перевіряйте підтримку RFC 7130 micro-BFD',
      impact: 'Кожні 20 хвилин під час пікових мікровсплесків BGP та OSPF падають на магістральному агрегаті LACP 2x10G, хоча фізичні лінки не вимикаються.',
      topology: 'Cisco ASR1000 (Po10: Te0/0/0, Te0/0/1) ↔ Arista EOS (Po10: Et1, Et2) ↔ Juniper MX (ae0)',
      symptoms: 'BGP реєструє `%BGP-5-ADJCHANGE: Neighbor down BFD session down`, водночас учасники LACP залишаються в стані `bundled (P)` із нулем оптичних переривань.',
      flow: 'Звичайний BFD поверх LAG хешується на один фізичний лінк-учасник; мікровсплески або асиметричне чергавання на учаснику затримують керуючі пакети BFD понад 150 мс, що розриває всю суміжність BGP/OSPF поверх справного пучка.',
      hypotheses: 'Невідповідність між micro-BFD (RFC 7130) та односесійним BFD, відсутній пріоритет CoPP/QoS для BFD UDP 3784/4784 або занадто агресивні таймери на площині керування без апаратного розвантаження.',
      workflow: '1. Перевірте, чи використовують вузли односесійний BFD-over-LAG або по-лінковий micro-BFD за RFC 7130.\n2. Огляньте лічильники CoPP / контролю площини управління на наявність відкидань UDP 3784/3785/4784.\n3. Зіставте часові мітки падіння BFD зі скидами в чергах інтерфейсів і сплесками завантаження CPU.',
      cause: 'Односесійний BFD не мав пріоритету CoPP і працював із таймерами 50 мс x 3 на програмному шляху обробки BFD, через що короткочасні відкидання в чергах оголошували весь LAG неробочим.',
      fix: 'Увімкніть по-лінковий micro-BFD (RFC 7130), де це підтримується на всіх вузлах, підніміть пріоритет BFD UDP 3784/3785/4784 у класі суворого пріоритету керування CoPP/QoS та налаштуйте апаратно стабільні таймери 100 мс x 3 (300 мс) або 150 мс x 3.',
      rollback: 'Тимчасово відв’яжіть BFD від BGP/OSPF (`no neighbor ... fall-over bfd`) на ураженому транку під час вікна обслуговування, щоб стабілізувати маршрутизацію на час налаштування CoPP.',
      validate: 'Проведіть контрольований 10-хвилинний тест під піковим навантаженням і витягніть один учасник LAG: переконайтеся, що micro-BFD ізолює лише витягнутий лінк, тоді як BGP/OSPF залишаються у стані UP без жодного флапу.',
      prevent: 'Стандартизуйте шаблони micro-BFD за RFC 7130 і захисту площини керування CoPP у всіх ядрових рішеннях Cisco, Arista та Juniper.',
      questions: 'Чому micro-BFD за RFC 7130 захищає LAG краще, ніж односесійний BFD? Чому BFD обов’язково треба розміщувати у високопріоритетному класі CoPP?'
    },
    {
      title: 'Diagnostyka niestabilności BFD-over-LAG w środowisku wieloproducenckim Cisco/Arista/Juniper',
      platform: 'Cisco ASR1000 IOS XE 17.12 · Arista EOS 4.31 · Juniper MX Junos 23.4',
      risk: 'Wysokie · agresywne timery BFD (<50 ms x 3) na przeciążonych łączach obsługiwanych przez CPU wywołują kaskadowe resety BGP/OSPF.',
      status: 'Koncepcję zweryfikowano z dokumentacją · znormalizowana symulacja · sprawdź obsługę RFC 7130 micro-BFD',
      impact: 'Co 20 minut podczas szczytowych mikropików sesje BGP i OSPF padają na rdzeniowym agregacie LACP 2x10G, mimo że łącza fizyczne nigdy się nie rozłączają.',
      topology: 'Cisco ASR1000 (Po10: Te0/0/0, Te0/0/1) ↔ Arista EOS (Po10: Et1, Et2) ↔ Juniper MX (ae0)',
      symptoms: 'BGP rejestruje `%BGP-5-ADJCHANGE: Neighbor down BFD session down`, podczas gdy członkowie LACP pozostają w stanie `bundled (P)` bez żadnych zaników optycznych.',
      flow: 'Standardowy BFD nad LAG haszuje się na pojedyncze łącze składowe; mikropiki ruchu lub asymetryczne kolejkowanie opóźniają pakiety kontrolne BFD powyżej 150 ms, zrywając całą przyległość BGP/OSPF na zdrowym agregacie.',
      hypotheses: 'Niezgodność między micro-BFD (RFC 7130) a pojedynczą sesją BFD, brak priorytetu CoPP/QoS dla BFD UDP 3784/4784 lub zbyt agresywne timery na płaszczyźnie sterowania bez odciążenia sprzętowego.',
      workflow: '1. Sprawdź, czy partnerzy działają w trybie pojedynczej sesji BFD-over-LAG czy micro-BFD na każde łącze zgodnie z RFC 7130.\n2. Skontroluj liczniki CoPP/policing płaszczyzny sterowania pod kątem odrzuceń UDP 3784/3785/4784.\n3. Skoreluj znaczniki czasu upadków BFD z odrzuceniami w kolejkach interfejsów oraz skokami CPU.',
      cause: 'Pojedyncza sesja BFD nie miała priorytetu CoPP i używała timerów 50 ms x 3 na programowej ścieżce przetwarzania BFD, przez co przejściowe odrzucenia w kolejce uznawały cały agregat LAG za martwy.',
      fix: 'Włącz micro-BFD na każdego członka według RFC 7130 tam, gdzie wszystkie strony go wspierają, nadaj BFD UDP 3784/3785/4784 wysoki priorytet w klasie sterowania CoPP/QoS i ustaw stabilne sprzętowo timery 100 ms x 3 (300 ms) lub 150 ms x 3.',
      rollback: 'Tymczasowo odepnij BFD od BGP/OSPF (`no neighbor ... fall-over bfd`) na dotkniętym łączu podczas prac serwisowych, aby ustabilizować routing na czas strojenia CoPP.',
      validate: 'Przeprowadź kontrolowany 10-minutowy test pod ruchem szczytowym i wyjmij jednego członka LAG: zweryfikuj, że micro-BFD izoluje wyłącznie wyłączone łącze, a BGP/OSPF pozostają UP bez żadnych wahań.',
      prevent: 'Ustandaryzuj szablony micro-BFD zgodne z RFC 7130 oraz ochronę płaszczyzny sterowania CoPP w projektach rdzeniowych Cisco, Arista i Juniper.',
      questions: 'W jaki sposób micro-BFD z RFC 7130 chroni LAG lepiej niż pojedyncza sesja BFD? Dlaczego BFD musi trafiać do klasy CoPP o wysokim priorytecie?'
    }
  );

  regPhaseCase(
    'ise-psn-timeline',
    'Two healthy PSNs split one EAP conversation after a load-balancer change',
    {
      title: 'Два справні PSN розривають одну розмову EAP після зміни на балансувальнику навантаження',
      platform: 'Лабораторія Cisco ISE 3.4 · Catalyst 9300 IOS XE 17.12.x · шлюз Aruba та BIG-IP із підтримуваною персистентністю RADIUS. Використовуйте ліцензовані стенди та перевіряйте підтримку версії ADC.',
      risk: 'Зміна персистентності здатна перервати поточні процеси автентифікації. Використовуйте виділений тестовий VIP і знеособлюйте ідентифікатори RADIUS. Уникайте скидання спільних пулів.',
      status: 'Рекомендації Cisco щодо персистентності перевірено. Таймінги та токени State є синтетичними. Живе тестування на ADC або ISE не виконувалося.',
      impact: 'Нові дротові та бездротові входи періодично не проходять у трьох пілотних будівлях. Обидва сервери ISE відповідають на перевірки справності, а вже автентифіковані пристрої лишаються в мережі.',
      topology: 'Catalyst 9300 і бездротовий шлюз Aruba → віртуальний сервер RADIUS F5 BIG-IP 192.0.2.10 → PSN-A .11 та PSN-B .12. Контролем виступає один керований тестовий ноутбук.',
      symptoms: 'Комутатор отримує Access-Challenge, але автентифікація ніколи не завершується. Пілот Aruba демонструє аналогічний збій для нових входів. Виділений лабораторний шлях, прив’язаний до A, працює безпомилково.',
      flow: 'Автентикатор ретранслює багатокроковий обмін EAP. Вузол A формує challenge, а наступна відповідь клієнта несе його атрибут State через автентикатор. Балансувальник спрямовує цю відповідь на вузол B, який не має відповідного контексту незавершеного обміну.',
      hypotheses: 'Порівняйте перевантажені PSN, неузгоджені списки довіри, зниклі відповіді RADIUS і зламану прив’язку сеансу (affinity). Успішна базова перевірка стану (health probe) не перевіряє повну транзакцію EAP.',
      workflow: '1. Вирівняйте часові мітки комутатора, шлюзу, BIG-IP та ISE. Використовуйте єдину авторизовану тестову ідентичність і порівняйте обраного учасника пулу на послідовних раундах challenge.\n2. Порівняйте форматування Calling-Station-ID на обох автентикаторах. Перевірте, чи кожна транзакція зберігає стабільний ідентифікатор і чи переживає стан персистентності перемикання ADC.\n3. Запустіть свіжі автентифікації окремо проти кожного ізольованого учасника, а потім проти тестового VIP. Якщо обидва вузли працюють поодинці, але відповіді чергуються через VIP, перевірте профіль персистентності перед втручанням у сертифікати.',
      cause: 'Віртуальний сервер втратив призначення персистентності RADIUS. Алгоритм round robin розподіляв послідовні запити однієї автентифікаційної розмови на різні справні PSN.',
      fix: 'Відновіть перевірений профіль персистентності з урахуванням RADIUS на клонованому VIP. Використовуйте узгоджений ключ кінцевої точки, як-от Calling-Station-ID, де він доступний, і визначте підтримуваний запасний варіант за відсутності атрибута. Перевірте життєвий цикл запису персистентності та збережіть достатній запас ресурсів на вузол.',
      rollback: 'Повторно призначте збережену конфігурацію VIP до змін. За потреби виведіть лише тестовий пул і відновіть вихідний вибір сервера лабораторного автентикатора. Залишайте відомий шлях консолі адміністратора доступним.',
      validate: 'Виконайте десять нових дротових і десять нових бездротових автентифікацій. Переконайтеся, що вся послідовність challenge лишається на одному вузлі, а обидва сервери обслуговують незалежних клієнтів. В окремому стендовому випробуванні вилучіть один вузол і перевірте, що новий обмін успішно проходить на вцілілому вузлі.',
      prevent: 'Додайте наскрізну канаркову перевірку EAP поруч із базовими транспортними пробами. Версіонуйте профіль персистентності VIP і порівнюйте атрибути RADIUS від кожного сімейства NAD перед масовим розгортанням.',
      questions: 'Чому прив’язка лише за вихідним IP здатна перевантажити один PSN за великим контролером? Чому облік (accounting) і CoA можуть однаково зазнавати збоїв навіть після успішної автентифікації? Які докази відрізняють тайм-аут PSN від розщепленого обміну EAP?'
    },
    {
      title: 'Dwa zdrowe węzły PSN rozdzielają jedną sesję EAP po zmianie na load balancerze',
      platform: 'Laboratorium Cisco ISE 3.4 · Catalyst 9300 IOS XE 17.12.x · brama Aruba i BIG-IP ze wspieraną trwałością RADIUS. Używaj licencjonowanych środowisk labowych i zweryfikuj wsparcie wersji ADC.',
      risk: 'Zmiana trwałości sesji (persistence) może przerwać trwające uwierzytelniania. Używaj dedykowanego testowego VIP-a i maskuj tożsamości RADIUS. Unikaj resetowania współdzielonych pul.',
      status: 'Wytyczne Cisco dotyczące trwałości sprawdzone. Czasy i tokeny State są syntetyczne. Brak testów na żywym ADC lub ISE.',
      impact: 'Nowe logowania przewodowe i bezprzewodowe zawodzą okresowo w trzech budynkach pilotażowych. Oba serwery ISE odpowiadają na sondy kondycji, a wcześniej uwierzytelnione urządzenia pozostają w sieci.',
      topology: 'Catalyst 9300 i brama bezprzewodowa Aruba → wirtualny serwer RADIUS F5 BIG-IP 192.0.2.10 → PSN-A .11 i PSN-B .12. Pojedynczy zarządzany laptop testowy stanowi kontrolę.',
      symptoms: 'Przełącznik widzi odpowiedź Access-Challenge, ale uwierzytelnianie nigdy się nie kończy. Pilotaż Aruba wykazuje ten sam błąd dla nowych logowań. Dedykowana ścieżka laboratoryjna przypięta do A działa poprawnie.',
      flow: 'Urządzenie dostępowe przekazuje wieloetapową wymianę EAP. Węzeł A generuje wyzwanie, a kolejna odpowiedź klienta niesie jego atrybut State przez urządzenie dostępowe. Load balancer kieruje tę odpowiedź do węzła B, który nie posiada odpowiadającego kontekstu wymiany.',
      hypotheses: 'Porównaj przeciążone węzły PSN, niespójne listy zaufania, brakujące odpowiedzi RADIUS i uszkodzone przypisanie sesji (affinity). Udana sonda kondycji nie sprawdza całej transakcji EAP.',
      workflow: '1. Wyrównaj znaczniki czasu na przełączniku, bramie, BIG-IP i ISE. Użyj pojedynczej autoryzowanej tożsamości testowej i porównaj wybranego członka puli w kolejnych rundach challenge.\n2. Porównaj formatowanie Calling-Station-ID na obu urządzeniach dostępowych. Sprawdź, czy każda transakcja zachowuje stabilny identyfikator i czy stan trwałości przetrwa przełączenie ADC.\n3. Wykonaj świeże uwierzytelniania bezpośrednio wobec każdego odizolowanego członka, a następnie przez testowy VIP. Jeśli oba węzły działają osobno, lecz odpowiedzi przeskakują przez VIP, sprawdź profil trwałości przed dotykaniem certyfikatów.',
      cause: 'Serwer wirtualny utracił przypisanie trwałości sesji RADIUS. Algorytm round robin rozsyłał kolejne żądania z tej samej rozmowy uwierzytelniającej do różnych zdrowych PSN.',
      fix: 'Przywróć zweryfikowany profil trwałości świadomy protokołu RADIUS na sklonowanym VIP-ie. Użyj spójnego klucza punktu końcowego, takiego jak Calling-Station-ID, gdy jest dostępny, oraz określ wspierany mechanizm zapasowy na wypadek braku atrybutu. Zweryfikuj czas życia wpisu trwałości i zachowaj odpowiedni zapas wydajności na węzeł.',
      rollback: 'Przywróć zapisaną konfigurację VIP sprzed zmiany. W razie potrzeby opróżnij wyłącznie pulę testową i przywróć pierwotny wybór serwera dla laboratoryjnego urządzenia dostępowego. Utrzymuj dostępną znaną ścieżkę konsoli administratora.',
      validate: 'Przeprowadź dziesięć nowych uwierzytelnień przewodowych i dziesięć bezprzewodowych. Zweryfikuj, że każda sekwencja challenge pozostaje na jednym członku, a oba węzły obsługują niezależnych klientów. W osobnej próbie laboratoryjnej wyłącz jednego członka i potwierdź, że nowa wymiana kończy się sukcesem na pozostałym węźle.',
      prevent: 'Dodaj końcowy test kanarkowy EAP obok podstawowych kontroli transportowych. Wersjonuj profil trwałości VIP i porównuj atrybuty RADIUS z każdej rodziny NAD przed wdrożeniem flotowym.',
      questions: 'Dlaczego trwałość po samym źródłowym adresie IP może przeciążyć jeden PSN za dużym kontrolerem? Dlaczego rozliczanie (accounting) i CoA nadal mogą zawodzić po udanym uwierzytelnieniu? Jakie dowody odróżniają limit czasu PSN od rozbitej wymiany EAP?'
    }
  );

  regPhaseCase(
    'ise-cert-identity',
    'An expired EAP server certificate hides behind a valid ISE admin portal',
    {
      title: 'Прострочений серверний сертифікат EAP ховається за валідним адмін-порталом ISE',
      platform: 'ISE 3.4 System Certificates · OpenSSL 3.x на лабораторній робочій станції · ліцензовані вузли ISE та ізольований PKI.',
      risk: 'Призначення сертифіката може перезапустити сервіси та перервати автентифікацію. Підтримуйте незалежний шлях керування та резервну ємність. Ніколи не експортуйте приватні ключі для цієї вправи.',
      status: 'Призначення ролей сертифікатів в ISE та настанови щодо терміну дії перевірено. Дати симульовані. Живого встановлення сертифіката не виконувалося.',
      impact: 'Нові входи ноутбуків на заводі зриваються після опівночі. Користувачі з наявними сеансами лишаються підключеними, а дашборд моніторингу сертифікатів команди вебінфраструктури залишається зеленим.',
      topology: 'Керований суплікант → Aruba AP або дротовий автентикатор Catalyst → ISE PSN-A і PSN-B. Кожен PSN має окремі призначення сертифікатів Admin та EAP Authentication.',
      symptoms: 'PSN-A працює успішно. PSN-B зазнає збою на етапі автентифікації сервера ще до зіставлення ідентичності клієнта. Браузер відкриває адміністративну консоль вузла B без жодного попередження про сертифікат.',
      flow: 'Під час EAP-TLS клієнт перевіряє сертифікат, пред’явлений саме для ролі EAP Authentication. Адміністративний веб-інтерфейс HTTPS може видавати зовсім інший кінцевий сертифікат. Отже, справність одного сервісу не гарантує чинність іншого призначення.',
      hypotheses: 'Можливі причини охоплюють невірний годинник на клієнті, прострочений проміжний сертифікат, невідповідність дозволених імен сервера, прострочений клієнтський сертифікат або прострочений кінцевий сертифікат EAP на одному вузлі.',
      workflow: '1. Перевірте час UTC на клієнті й обох вузлах. Зіставте збої з обробним PSN через ISE RADIUS Live Logs та подію валідації в супліканті.\n2. У розділі ISE System Certificates перевірте призначення EAP Authentication на кожному вузлі. Порівняйте відбитки (fingerprints), імена, терміни дії та ланцюжки відкритих сертифікатів із профілем, що приймається керованим клієнтом.\n3. Повторіть нову дротову та бездротову автентифікацію через кожен лабораторний вузол. Визначте, чи виникає збій до перевірки клієнтського сертифіката.',
      cause: 'Процес поновлення оновив лише Admin-сертифікат вузла B. Старіший сертифікат для EAP Authentication сплив, і клієнти з коректною валідацією відхилили його.',
      fix: 'Виведіть вузол B із прийому нових пілотних автентифікацій, доки дозволяє ємність. За допомогою схваленого тестового PKI випустіть дійсний серверний сертифікат із належними іменами, ланцюжком видавця та розширеним використанням server authentication. Призначте його для EAP Authentication на вузлі B і підтвердьте готовність сервісу перед поверненням трафіку.',
      rollback: 'Якщо валідація не вдається, утримуйте вузол B поза ротацією та поверніть останнє відоме дійсне призначення EAP, якщо воно існує. Інакше утримуйте сервіс на справному тестовому вузлі до коректного перевипуску. Не відновлюйте прострочений сертифікат і не вимикайте перевірку сертифікатів.',
      validate: 'Переконайтеся, що новий обмін із клієнтом пред’являє очікуваний відбиток на B. Перевірте як дротових, так і бездротових клієнтів і підтвердьте, що лабораторний профіль зі стороннім коренем довіри далі відхиляється. Окремо перевірте сервіс Admin.',
      prevent: 'Відстежуйте вузол, призначення використання сертифіката, видавця, дату завершення, відповідального власника та завершення розгортання. Налаштуйте сповіщення для кожного елемента ланцюжка та запускайте реальну канаркову перевірку EAP проти кожного subscriber після оновлення.',
      questions: 'Чому монітор HTTPS-сертифікатів пропустив би цю несправність? Як відрізнити вичерпання терміну клієнтського сертифіката від серверного? Чому відновлення попереднього сертифіката тут небезпечне?'
    },
    {
      title: 'Wygasły certyfikat serwera EAP ukrywa się za ważnym portalem administracyjnym ISE',
      platform: 'ISE 3.4 System Certificates · OpenSSL 3.x na stacji laboratoryjnej · licencjonowane węzły ISE i odizolowane PKI.',
      risk: 'Zmiana przypisania może zrestartować usługi i przerwać uwierzytelnianie. Utrzymuj niezależną ścieżkę zarządzania oraz zapas pojemności. Nigdy nie eksportuj kluczy prywatnych do tego ćwiczenia.',
      status: 'Przypisania ról certyfikatów ISE i wytyczne dotyczące wygasania sprawdzone. Daty są symulowane. Brak instalacji certyfikatów na żywo.',
      impact: 'Nowe logowania laptopów w zakładzie zawodzą po północy. Użytkownicy z aktywnymi sesjami pozostają połączeni, podczas gdy panel monitorowania certyfikatów zespołu webowego świeci na zielono.',
      topology: 'Zarządzany suplikant → Aruba AP lub przewodowy przełącznik Catalyst → ISE PSN-A i PSN-B. Każdy PSN ma osobne przypisania certyfikatów Admin oraz EAP Authentication.',
      symptoms: 'PSN-A działa poprawnie. PSN-B zawodzi podczas uwierzytelniania serwera jeszcze przed mapowaniem tożsamości klienta. Przeglądarka otwiera konsolę administracyjną węzła B bez ostrzeżenia o certyfikacie.',
      flow: 'Podczas EAP-TLS klient weryfikuje certyfikat przedstawiony dla roli EAP Authentication. Interfejs administratora HTTPS może prezentować zupełnie inny certyfikat końcowy. Sukces jednej usługi nie potwierdza zatem ważności drugiego przypisania.',
      hypotheses: 'Możliwe przyczyny to błędny zegar klienta, wygasły certyfikat pośredni, niezgodność dozwolonych nazw serwera, wygasły certyfikat klienta lub wygasły certyfikat końcowy EAP na jednym z węzłów.',
      workflow: '1. Sprawdź czas UTC na kliencie i obu węzłach. Powiąż awarie z przetwarzającym PSN za pomocą ISE RADIUS Live Logs i zdarzeń walidacji po stronie suplikanta.\n2. W ISE System Certificates sprawdź przypisanie EAP Authentication na każdym węźle. Porównaj odciski (fingerprints), nazwy, daty ważności i łańcuchy publicznych certyfikatów z profilem akceptowanym przez zarządzanego klienta.\n3. Powtórz świeże uwierzytelnianie przewodowe i bezprzewodowe przez każdy węzeł laboratoryjny. Ustal, czy błąd następuje przed mapowaniem certyfikatu klienta.',
      cause: 'Procedura odnowienia wymieniła wyłącznie certyfikat Admin na węźle B. Starszy certyfikat EAP Authentication wygasł, a poprawnie weryfikujący klienci odrzucili go.',
      fix: 'Utrzymaj węzeł B poza nowymi uwierzytelnianiami pilotażowymi, dopóki pozwala na to pojemność. Użyj zatwierdzonego testowego PKI do wystawienia ważnego certyfikatu serwera z właściwymi nazwami, łańcuchem wystawcy i zastosowaniem server authentication. Przypisz go do EAP Authentication na B i potwierdź gotowość usługi przed przywróceniem ruchu.',
      rollback: 'Jeśli walidacja zawiedzie, utrzymuj B poza rotacją i przywróć ostatnie znane poprawne przypisanie EAP, jeśli istnieje. W przeciwnym razie pozostaw obsługę na zdrowym węźle testowym do czasu prawidłowego wystawienia. Nie przywracaj wygasłego certyfikatu ani nie wyłączaj sprawdzania certyfikatów.',
      validate: 'Potwierdź, że nowa wymiana z klientem prezentuje właściwy odcisk na B. Przetestuj klientów przewodowych oraz bezprzewodowych i upewnij się, że profil laboratoryjny z obcym zaufanym urzędem CA nadal zawodzi. Sprawdź niezależnie usługę Admin.',
      prevent: 'Śledź węzeł, rolę użycia certyfikatu, wystawcę, datę wygaśnięcia, właściciela i zakończenie wdrożenia. Alarmuj na każdym ogniwie łańcucha i wykonuj prawdziwy test kanarkowy EAP przeciw każdemu subscriberowi po odnowieniu.',
      questions: 'Dlaczego monitor certyfikatów HTTPS przeoczyłby tę usterkę? Jak odróżnić wygaśnięcie certyfikatu klienta od wygaśnięcia certyfikatu serwera? Dlaczego przywrócenie poprzedniego certyfikatu jest tutaj niebezpieczne?'
    }
  );

  regPhaseCase(
    'ise-profiling-dacls-sgt-coa',
    'A successful phone-port CoA interrupts an unrelated workstation',
    {
      title: 'Успішний CoA для телефонного порту перериває роботу сторонньої робочої станції',
      platform: 'Catalyst 9300 IOS XE 17.12.x · ISE 3.4 · опційне порівняння з AOS-CX 10.13 і ClearPass 6.11. Перевірте підписки NAC та підтримку CoA конкретних пристроїв.',
      risk: 'Перезапуск порту (port bounce) перериває роботу всіх залежних пристроїв. Перелічені команди працюють лише на читання. Обмежуйте активні проби виділеним тестовим портом без робочих пристроїв.',
      status: 'Поведінку port-bounce у Cisco IOS XE перевірено. Хронологія симульована. Живі запити CoA не передавалися.',
      impact: 'Настільні телефони успішно завершують затверджену зміну профілю, але підключені через них робочі станції втрачають сеанси виробничої панелі. Команда розгортання бачить успішні підтвердження CoA.',
      topology: 'Catalyst 9300 Gi1/0/7 → IP-телефон → під’єднаний ноутбук. Голос і дані використовують окремі сеанси авторизації на одному фізичному лінку. Власником політики в лабораторії є Cisco ISE. Окреме порівняння дає пілот Aruba CX і ClearPass.',
      symptoms: 'Обидва пристрої одночасно втрачають лінк, хоча в запиті на зміну фігурує лише ідентичність телефону. Ноутбук повторно успішно автентифікується після переривання.',
      flow: 'ISE обирає сеанс за його ідентифікаторами. Потім запит bounce діє на фізичний порт підключення. Обидва потоки проходять через цей порт, тож окремі записи авторизації не ізолюють переривання фізичного лінка.',
      hypotheses: 'Порівняйте фізичне кабелювання, збій PoE, повний port bounce і дію автентикації на рівні окремого сеансу. Відповідь RADIUS ACK доводить результат керування, але не безперервність сервісу для сусідніх пристроїв.',
      workflow: '1. Складіть мапу кожної активної ідентичності й голосового/даного домену на порт до виконання будь-якої нової дії.\n2. Порівняйте тип динамічного запиту RADIUS із подіями фізичного лінка, показниками живлення комутатора й часом безперервної роботи кінцевих пристроїв. Переконайтеся, що запит надійшов із затвердженої лабораторної політики.\n3. В окремому тесті ClearPass перевірте обрану дію динамічної авторизації для конкретного пристрою. Порівнюйте фактичну поведінку на рівні порту проти сеансу, а не покладайтеся на схожі назви дій у різних вендорів.',
      cause: 'Процес примусу надіслав запит на скидання порту (port bounce) для зміни, яка вимагала лише переоцінки однієї ідентичності. Комутатор виконав замовлену операцію на лінку й перервав обидві кінцеві точки.',
      fix: 'Де це підтримується й достатньо, використовуйте дію повторної автентифікації конкретного сеансу та перевіряйте отриману авторизацію. Якщо скидання лінка справді потрібне, плануйте його з власниками обох кінцевих точок і перевіряйте відновлення кожного сервісу.',
      rollback: 'Зупиніть пакет змін і відновіть попередню дію політики. Підтвердьте, що обидві кінцеві точки отримали початкові схвалені ролі та адресацію. Не повторюйте port bounce як універсальний крок відновлення.',
      validate: 'На запасній парі робочого місця застосуйте лише погоджене оновлення сеансу. Підтвердьте зміну цільової ролі, збереження активного незалежного сеансу ноутбука й фізичного лінка, а також стабільність безперервної проби застосунку в межах допуску.',
      prevent: 'У кожному перегляді динамічної авторизації фіксуйте кількість кінцевих пристроїв на порту, топологію з транзитом через телефон, обрану дію та очікуваний вплив на лінк. Перевіряйте поведінку для кожного сімейства NAD і версії ПЗ.',
      questions: 'Як запит, адресований конкретному сеансу, може зачепити кілька пристроїв? Що насправді доводить CoA-ACK? Яка бізнес-вимога могла б виправдати запланований port bounce?'
    },
    {
      title: 'Udane żądanie CoA dla portu telefonu przerywa sesję niepowiązanej stacji roboczej',
      platform: 'Catalyst 9300 IOS XE 17.12.x · ISE 3.4 · opcjonalne porównanie z AOS-CX 10.13 i ClearPass 6.11. Potwierdź subskrypcje NAC oraz wsparcie CoA dla danych urządzeń.',
      risk: 'Restart portu (port bounce) przerywa działanie wszystkich zależnych urządzeń. Wymienione polecenia działają wyłącznie w trybie odczytu. Aktywne próby ograniczaj do dedykowanego portu testowego bez urządzeń operacyjnych.',
      status: 'Zachowanie port-bounce w Cisco IOS XE sprawdzone. Oś czasu jest symulowana. Nie przesłano żywych komunikatów CoA.',
      impact: 'Telefony biurkowe kończą zatwierdzoną zmianę profilu, lecz podłączone do nich stacje robocze tracą sesje panelu produkcyjnego. Zespół wdrożeniowy widzi poprawne potwierdzenia CoA.',
      topology: 'Catalyst 9300 Gi1/0/7 → telefon IP → podpięty laptop. Głos i dane używają osobnych sesji autoryzacji na jednym łączu fizycznym. Właścicielem polityki w laboratorium jest Cisco ISE. Osobne porównanie zapewnia pilotaż Aruba CX i ClearPass.',
      symptoms: 'Oba urządzenia tracą link jednocześnie, mimo że w żądaniu zmiany występuje wyłącznie tożsamość telefonu. Laptop pomyślnie uwierzytelnia się ponownie po przerwie.',
      flow: 'ISE wybiera sesję na podstawie jej identyfikatorów. Następnie żądanie bounce działa na fizyczny port utrzymujący połączenie. Ścieżki obu urządzeń przechodzą przez ten sam port, więc osobne rekordy autoryzacji nie odizolują przerwania łącza.',
      hypotheses: 'Porównaj okablowanie fizyczne, awarię PoE, pełny port bounce oraz akcję uwierzytelniania na poziomie konkretnej sesji. Potwierdzenie RADIUS ACK dowodzi wyniku sterowania, a nie ciągłości usług sąsiednich urządzeń.',
      workflow: '1. Zmapuj każdą aktywną tożsamość oraz domenę głosu/danych na port przed podjęciem kolejnej akcji.\n2. Porównaj typ dynamicznego żądania RADIUS ze zdarzeniami łącza fizycznego, stanem zasilania przełącznika i czasem pracy urządzeń końcowych. Potwierdź, że żądanie pochodzi z zatwierdzonej polityki laboratoryjnej.\n3. W osobnym teście ClearPass sprawdź wybraną akcję dynamicznej autoryzacji specyficzną dla urządzenia. Porównuj faktyczne działanie na porcie względem sesji, zamiast zakładać identyczność nazw akcji u różnych producentów.',
      cause: 'Przepływ egzekwowania wysłał żądanie restartu portu (port bounce) dla zmiany wymagającej wyłącznie ponownej oceny jednej tożsamości. Przełącznik wykonał żądaną operację na łączu i przerwał oba punkty końcowe.',
      fix: 'Tam, gdzie jest to wspierane i wystarczające, użyj akcji ponownego uwierzytelnienia konkretnej sesji i zweryfikuj wynikową autoryzację. Jeśli reset łącza jest rzeczywiście wymagany, zaplanuj go z właścicielami obu urządzeń i przetestuj odtworzenie każdej usługi.',
      rollback: 'Wstrzymaj partię i przywróć wcześniejszą akcję polityki. Potwierdź, że oba urządzenia końcowe otrzymały oryginalne zatwierdzone role i adresację. Nie powtarzaj restartu portu jako uniwersalnego kroku naprawczego.',
      validate: 'Na zapasowej parze stanowisk zastosuj wyłącznie zatwierdzone odświeżenie sesji. Potwierdź zmianę docelowej roli, nieprzerwane utrzymanie niezależnej sesji laptopa i łącza fizycznego oraz utrzymanie ciągłej sondy aplikacji w granicach tolerancji.',
      prevent: 'Uwzględniaj liczbę punktów końcowych, topologię z telefonem po drodze, wybraną akcję i przewidywany wpływ na łącze w każdym przeglądzie dynamicznej autoryzacji. Testuj zachowanie dla każdej rodziny NAD i wersji oprogramowania.',
      questions: 'Jak żądanie zaadresowane do pojedynczej sesji może dotknąć wielu urządzeń? Czego dowodzi CoA-ACK? Jakie wymaganie biznesowe mogłoby uzasadniać zaplanowany port bounce?'
    }
  );

  regPhaseCase(
    'sda-lisp-vxlan-architecture',
    'A migrated service loses its destination security group at the fabric boundary',
    {
      title: 'Мігрований сервіс втрачає цільову групу безпеки на межі фабрики',
      platform: 'Лабораторія Cisco Catalyst 9000 TrustSec SGACL · базовий рівень IOS XE 17.12.x, перевіряйте синтаксис моделі та релізу. Потребує підтримуваного апаратного забезпечення фабрики, відповідних ліцензій SD-Access та ISE і заздалегідь зібраної тестової фабрики.',
      risk: 'Зміна спільних зіставлень або групової політики може зачепити сторонні сервіси. Використовуйте поодинокі тестові адреси та зчитуйте дельти лічильників без очищення спільної статистики.',
      status: 'Рекомендації Cisco щодо дозволів і лічильників SGACL перевірено. Призначення груп і значення лічильників симульовані. Живі зміни фабрики не виконувалися.',
      impact: 'Автентифіковані інженерні ноутбуки досягають шлюзу фабрики, але не можуть відкрити схвалений сервіс звітності після перенесення сервера. Інші інженерні сервіси залишаються доступними.',
      topology: 'Сегмент доступу Aruba → маршрутизований стик → фабрика Cisco SD-Access із підтвердженою класифікацією джерела → точка примусу Catalyst → сервер звітності 198.51.100.40. Раніше застосунок використовував 192.0.2.40.',
      symptoms: 'Сервіс справний із власного локального тестового сегмента. Маршрути фабрики досягають нової підмережі. Перегляд політик показує дозвіл від Engineering SGT 2 до Reports SGT 3, але транзакція зривається.',
      flow: 'Фабрика доставляє трафік у бік підмережі сервісу. Точка застосування політики оцінює вихідну групу та фактичну групу призначення. У цій моделі новий сервер визначається як Unknown, тому цільовий дозвіл 2-до-3 ніколи не спрацьовує.',
      hypotheses: 'Порівняйте відсутню реєстрацію сервісу, втрату класифікації джерела на стику з Aruba, застарілу прив’язку призначення, незавантажену актуальну політику та заблокований зворотний шлях. Перевірте, який саме пристрій виконує примусове рішення.',
      workflow: '1. Підтвердьте працездатність застосунку локально та перевірте маршрут до нового призначення. З’ясуйте, як ідентичність із боку Aruba відображається в середовищі Cisco. Не ототожнюйте назву ролі Aruba з SGT.\n2. Перевірте ефективне зіставлення призначення в правильному контексті маршрутизації та порівняйте встановлені дозволи SGACL із проєктом.\n3. Зафіксуйте лічильники до та після одного синтетичного запиту HTTPS. Відокремте заборону на 2 → 0 від відсутності влучання в дозвіл 2 → 3 і зіставте з доказами на сервері.',
      cause: 'Міграція оновила маршрутизацію та DNS, але залишила затверджену прив’язку призначення на старій адресі. Новий сервер потрапив до обмеженої групи Unknown.',
      fix: 'Оновіть авторитетну тестову ідентичність або прив’язку IP-до-SGT для точної нової кінцевої точки застосунку. Перевірте поширення оновлення до фактичної точки примусу. Збережіть обмеження для Unknown замість розширення матриці дозволів.',
      rollback: 'Якщо прив’язка не поширюється, поверніть разом попередню адресу тестового сервісу, DNS і затверджену прив’язку. Видаляйте нове лабораторне призначення лише після підтвердження відновлення.',
      validate: 'Підтвердьте, що нова адреса розв’язується в SGT 3, лічильник дозволу зростає на очікуваній парі, а повний запит HTTPS проходить успішно. Окрема невідома тестова кінцева точка має надалі блокуватися. Виводьте старий бекенд з експлуатації лише після приймання міграції.',
      prevent: 'Додавайте ідентичність призначення, авторитетне джерело зіставлення, точку примусу та негативні контрольні тести по групах до контрольних списків міграції застосунків. Відстежуйте зміни адреси та володіння сервісом разом.',
      questions: 'Чому правильна політика 2-до-3 не захищає цю транзакцію від блокування? Що доводить збереження вихідної групи крізь межу між різними вендорами? Чому правило для Unknown має залишатися незмінним?'
    },
    {
      title: 'Zmigrowana usługa traci docelową grupę bezpieczeństwa na granicy fabricu',
      platform: 'Laboratorium Cisco Catalyst 9000 TrustSec SGACL · baza IOS XE 17.12.x, zweryfikuj składnię dla modelu i wydania. Wymaga wspieranego sprzętu fabricu, odpowiednich uprawnień SD-Access i ISE oraz gotowego fabricu testowego.',
      risk: 'Zmiana współdzielonych mapowań lub polityki grupowej może zakłócić niepowiązane usługi. Stosuj pojedyncze adresy testowe i odczytuj przyrosty liczników bez zerowania współdzielonych statystyk.',
      status: 'Wytyczne Cisco dotyczące uprawnień i liczników SGACL sprawdzone. Przypisania grup i wartości liczników są symulowane. Brak zmian w żywym fabricu.',
      impact: 'Uwierzytelnione laptopy inżynierskie osiągają bramę fabricu, ale nie mogą otworzyć zatwierdzonej aplikacji raportującej po przeniesieniu serwera. Inne usługi inżynierskie pozostają dostępne.',
      topology: 'Segment dostępowy Aruba → styk routowany → fabric Cisco SD-Access ze zweryfikowaną klasyfikacją źródła → punkt egzekwowania Catalyst → serwer raportowy 198.51.100.40. Aplikacja wcześniej używała adresu 192.0.2.40.',
      symptoms: 'Usługa działa poprawnie ze swojego lokalnego segmentu testowego. Trasy fabricu osiągają nową podsieć. Przegląd polityki pokazuje zezwolenie od Engineering SGT 2 do Reports SGT 3, lecz transakcja zawodzi.',
      flow: 'Fabric dostarcza ruch w stronę podsieci usługi. Punkt egzekwowania ocenia grupę źródłową oraz efektywną grupę docelową. Nowy serwer rozwiązuje się w tym modelu jako Unknown, więc zamierzone zezwolenie 2-do-3 nigdy nie znajduje zastosowania.',
      hypotheses: 'Porównaj brakującą rejestrację usługi, utratę klasyfikacji źródła na styku z Aruba, przestarzałe powiązanie celu, nieodświeżoną politykę oraz zablokowaną ścieżkę powrotną. Sprawdź, które urządzenie faktycznie egzekwuje decyzję.',
      workflow: '1. Potwierdź kondycję aplikacji lokalnie oraz trasę do nowego celu. Zweryfikuj, w jaki sposób tożsamość ze strony Aruba jest mapowana do środowiska Cisco. Nie utożsamiaj nazwy roli Aruba z SGT.\n2. Sprawdź efektywne mapowanie celu we właściwym kontekście routingu i porównaj zainstalowane uprawnienia SGACL z projektem.\n3. Zapisz liczniki przed i po pojedynczym syntetycznym żądaniu HTTPS. Oddziel odmowę na 2 → 0 od braku trafienia w zezwolenie 2 → 3 i skoreluj z dowodami po stronie serwera.',
      cause: 'Migracja zaktualizowała routing i DNS, ale pozostawiła zatwierdzone mapowanie celu na starym adresie. Nowy serwer trafił do restrykcyjnej grupy Unknown.',
      fix: 'Zaktualizuj autorytatywną tożsamość testową lub mapowanie IP-do-SGT dokładnie dla nowego punktu końcowego aplikacji. Zweryfikuj propagację do rzeczywistego punktu egzekwowania. Zachowaj ograniczenia dla Unknown zamiast poszerzać macierz polityk.',
      rollback: 'Jeśli mapowanie nie rozpropaguje się, przywróć jednocześnie poprzedni adres usługi testowej, DNS i zatwierdzone powiązanie. Usuń nowe przypisanie laboratoryjne dopiero po potwierdzeniu odtworzenia.',
      validate: 'Potwierdź, że nowy adres rozwiązuje się do SGT 3, licznik zezwoleń rośnie na właściwej parze, a pełne żądanie HTTPS kończy się sukcesem. Osobny nieznany punkt końcowy musi pozostać odrzucony. Wycofaj oryginalny backend dopiero po akceptacji migracji.',
      prevent: 'Dodaj tożsamość celu, źródło autorytatywne mapowania, miejsce egzekwowania i negatywne kontrole dla poszczególnych grup do list kontrolnych migracji aplikacji. Śledź zmiany adresu oraz własności usługi razem.',
      questions: 'Dlaczego poprawna polityka 2-do-3 nie przepuszcza tej transakcji? Co dowodzi, że grupa źródłowa przetrwała granicę między różnymi producentami? Dlaczego reguła dla Unknown powinna pozostać niezmieniona?'
    }
  );

  regPhaseCase(
    'vpc-consistency-checks',
    'A new Aruba AP management VLAN stops at a healthy Nexus vPC',
    {
      title: 'Новий VLAN керування Aruba AP зупиняється на справному Nexus vPC',
      platform: 'Nexus 9000 NX-OS 10.4(x) автономний vPC та Aruba AOS-CX 10.x LACP • потрібні підтримувана пара комутаторів і права на лабораторне ПЗ, для підтвердження в хмарі — підписка Central',
      risk: 'Високий. Редагування транку може видалити сторонні VLAN. Перевірте обидва піри перед будь-якою ізольованою зміною й ніколи не перезапускайте peer link для усунення невідповідності.',
      status: 'Симульований інцидент • джерело Cisco перевірено 2026-12-16 • репрезентативні команди лише на читання, без виконання на живому пристрої',
      impact: 'Одна група введення в експлуатацію втрачає DHCP, тоді як наявні AP продовжують обслуговувати користувачів. Оператори бездротової мережі не бачать нових пристроїв у Central після переведення рівня доступу.',
      topology: 'VLAN керування AP 310 → Aruba CX LAG 20 → Nexus 9000 vPC 20 на вузлах N1/N2 → SVI керування та ретранслятор DHCP. Наявний VLAN 210 використовує той самий агрегат.',
      symptoms: 'CX LAG має двох активних учасників. Peer link і keepalive на Nexus справні. Лише щойно доданий VLAN не досягає вищестоящого шлюзу.',
      flow: 'Нетегований кадр керування надходить на порт доступу, призначений до VLAN 310. Аплінк Aruba передає його тегованим. LACP узгоджує членство в пучці незалежно від допустимості VLAN. Відсутній VLAN на одному вузлі vPC здатен виключити цей VLAN із ефективного спільного набору пересилання, поки інші VLAN працюють нормально.',
      hypotheses: 'Проблема онбордингу самої бездротової точки не завадила б дротовому гостьовому клієнту в тому самому VLAN досягти свого шлюзу. Збій ретранслятора однаково дозволив би локальний ARP до шлюзу. Розбіжність на рівні окремого VLAN у vPC пояснює справний агрегат і відсутність сусіда шлюзу.',
      workflow: '1. Підключіть одноразового дротового тестового клієнта в той самий ізольований VLAN. Незалежно перевірте його ARP до шлюзу та обмін DHCP.\n2. Порівняйте налаштовані списки з активними списками та списками пересилання на обох пірах. Перевірте існування VLAN, пропуск через peer-link і стан spanning-tree.\n3. Порівняйте членство CX та локальне навчання MAC із висхідними спостереженнями. На клоні узгодьте лише новий VLAN і повторіть тест із того самого порту.',
      cause: 'Завдання розгортання оновило N1, але пропустило N2. VLAN 310 існував глобально та на peer link, проте був відсутній у переліку дозволених VLAN на низхідному port-channel вузла N2.',
      fix: 'На ізольованій парі з підтвердженим володінням VLAN додайте лише VLAN 310 до відсутнього дозволу на агрегаті. Збережіть VLAN 210 і вихідний native VLAN. Повторно перевірте ефективні VLAN на обох пірах перед поверненням до підключення AP.',
      rollback: 'Якщо усталений VLAN втрачає пересилання або узгодженість погіршується, поверніть новий тег на пілоті до збереженого спільного еталона та поверніть пілотні AP на попередній стик. Збережіть peer link.',
      validate: 'Вимагайте валідного ARP шлюзу, нової оренди DHCP, коректної адреси керування та успішної реєстрації AP. Підтвердьте, що VLAN 210 і далі працює. На запасній парі перевірте кожен аплінк незалежно без порушення keepalive.',
      prevent: 'Налаштуйте попередні перевірки так, щоб вони звіряли заплановані VLAN, фактичні дозволи учасників та покриття peer-link на обох серійних номерах. Фіксуйте результати тестів окремо для кожного VLAN поряд зі станом LACP.',
      questions: 'Чого не доводить піднятий vPC? Як дротовий контрольний клієнт відокремлює доставку DHCP від реєстрації AP? Який наявний сервіс може перервати заміна списку VLAN?'
    },
    {
      title: 'Nowy VLAN zarządzania AP Aruba zatrzymuje się na zdrowym Nexus vPC',
      platform: 'Nexus 9000 NX-OS 10.4(x) samodzielny vPC i Aruba AOS-CX 10.x LACP • wymagana wspierana para przełączników i prawa do oprogramowania labowego, subskrypcja Central do potwierdzenia w chmurze',
      risk: 'Wysokie. Edycja trunka może usunąć niepowiązane VLAN-y. Sprawdź oba węzły przed każdą odizolowaną zmianą i nigdy nie restartuj peer linka w celu usunięcia niezgodności.',
      status: 'Symulowany incydent • źródło Cisco zweryfikowano 2026-12-16 • reprezentatywne polecenia tylko do odczytu, bez wykonania na żywym urządzeniu',
      impact: 'Jedna grupa wdrożeniowa traci DHCP, podczas gdy dotychczasowe punkty dostępowe nadal obsługują użytkowników. Zespół sieci bezprzewodowej nie widzi nowych urządzeń w Central po przełączeniu warstwy dostępu.',
      topology: 'VLAN zarządzania AP 310 → Aruba CX LAG 20 → Nexus 9000 vPC 20 na węzłach N1/N2 → SVI zarządzania i przekaźnik DHCP. Istniejący VLAN 210 korzysta z tego samego agregatu.',
      symptoms: 'CX LAG ma dwóch członków przekazujących ruch. Peer link oraz keepalive na Nexusie są zdrowe. Wyłącznie nowo dodany VLAN nie osiąga bramy nadrzędnej.',
      flow: 'Nietagowana ramka zarządzająca wchodzi na port dostępowy przypisany do 310. Uplink Aruba przenosi ją z tagiem. LACP zestawia przynależność do wiązki niezależnie od dopuszczenia VLAN-u. Brakujący VLAN na jednym węźle vPC potrafi wykluczyć ten VLAN z efektywnego wspólnego zestawu przekazywania, gdy inne VLAN-y nadal działają.',
      hypotheses: 'Problem wdrożeniowy samego AP nie powstrzymałby przewodowego klienta testowego w tym samym VLAN-ie przed osiągnięciem swojej bramy. Awaria przekaźnika nadal pozwalałaby na lokalny ARP bramy. Rozbieżność dla pojedynczego VLAN-u w vPC tłumaczy zdrowy agregat i brak sąsiedztwa bramy.',
      workflow: '1. Podłącz jednorazowego przewodowego klienta testowego do tego samego odizolowanego VLAN-u. Niezależnie sprawdź jego sąsiedztwo ARP bramy oraz wymianę DHCP.\n2. Porównaj listy skonfigurowane z listami aktywnymi i przekazującymi na obu węzłach. Zweryfikuj istnienie VLAN-u, przenoszenie przez peer-link i stan spanning-tree.\n3. Porównaj przynależność w CX oraz lokalne uczenie MAC z obserwacjami powyżej. Na klonie uzgodnij wyłącznie nowy VLAN i powtórz test na tym samym porcie.',
      cause: 'Zadanie wdrożeniowe zaktualizowało N1, lecz pominęło N2. VLAN 310 istniał globalnie oraz na peer linku, ale brakowało go na liście dozwolonych VLAN-ów na podrzędnym port-channelu węzła N2.',
      fix: 'Na odizolowanej parze z potwierdzoną własnością VLAN-u dodaj wyłącznie VLAN 310 do brakującego zezwolenia agregatu. Zachowaj VLAN 210 i oryginalny native VLAN. Ponownie sprawdź efektywne VLAN-y na obu węzłach przed powrotem do wdrażania AP.',
      rollback: 'Jeśli ustalony VLAN straci przekazywanie lub spójność się pogorszy, wycofaj nowy tag w pilotażu do zapisanej wspólnej bazy i przywróć pilotażowe AP na poprzedni styk. Zachowaj peer link.',
      validate: 'Wymagaj poprawnego ARP bramy, świeżej dzierżawy DHCP, właściwego adresu zarządzania oraz udanej rejestracji AP. Potwierdź, że VLAN 210 nadal działa. Na zapasowej parze sprawdź osobno każde łącze uplink bez naruszania keepalive.',
      prevent: 'Skonfiguruj kontrole wstępne tak, aby porównywały zamierzone VLAN-y, rzeczywiste zezwolenia na członkach oraz pokrycie peer-link na obu numerach seryjnych. Rejestruj wyniki testów dla każdego VLAN-u obok stanu LACP.',
      questions: 'Czego nie dowodzi podniesiony vPC? Jak przewodowy test kontrolny oddziela dostarczanie DHCP od rejestracji AP? Jaką działającą usługę mogłoby przerwać nadpisanie listy VLAN-ów?'
    }
  );

  regPhaseCase(
    'vxlan-evpn-underlay-control-plane',
    'The VNI matches across Arista and Nexus, but the remote MAC never imports',
    {
      title: 'VNI збігається між Arista та Nexus, але віддалений MAC ніколи не імпортується',
      platform: 'Cisco Nexus 9000 NX-OS 10.6(x) VXLAN BGP EVPN та Arista EOS 4.x • використовуйте ліцензовані образи з підтримкою EVPN або фізичні VTEP, підтверджуйте підтримку команд у конкретному релізі',
      risk: 'Високий. Широкі імпорти route-target здатні призвести до витоку стану пересилання між орендарями. Використовуйте ізольований VNI та заборонений контрольний тенант. Не скидайте таблицю BGP усієї фабрики.',
      status: 'Симульований інцидент • джерело Cisco перевірено 2026-12-16 • репрезентативні команди лише на читання, без виконання на живому пристрої',
      impact: 'Поетапне розширення складу зазнає збою лише в одному тенанті. Інші тенанти на тій самій фізичній фабриці продовжують працювати, а всі сеанси BGP перебувають у стані Established.',
      topology: 'Leaf Arista EOS AS 65022 VTEP 192.0.2.22 ↔ обмін EVPN ↔ Nexus AS 65011 VTEP 192.0.2.11. Обидва прив’язують клієнтський VLAN 120 до L2VNI 10120.',
      symptoms: 'Дозволений віддалений хост з’являється у глобальній таблиці EVPN на Nexus. Його MAC відсутній у таблиці пересилання тенанта навіть після того, як хост починає генерувати трафік.',
      flow: 'VNI позначає інкапсульований трафік. Route targets визначають, який тенант імпортує анонс EVPN. Автоматично обчислені target-и здатні включати локальний ASN. Два різні двобайтові ASN можуть формувати різні extended communities для одного VNI, якщо немає перезапису чи спільного цільового значення.',
      hypotheses: 'Відсутність досяжності VTEP вплинула б на розв’язання next hop. Відсутність extended communities не залишила б отриманого target для порівняння. Невідповідність імпорту передбачає збережений отриманий маршрут і відсутність відповідної MAC-адреси в тенанті.',
      workflow: '1. Переконайтеся, що вихідний MAC вивчений локально на EOS. Зафіксуйте його route distinguisher, target, next hop та VNI.\n2. Перевірте точний отриманий маршрут Type 2 на Nexus і підтвердьте досяжність VTEP. Огляньте активні налаштування імпорту інстансу EVPN, включно з будь-яким перезаписом на межі.\n3. Порівняйте з робочим контрольним VNI. На ліцензованому ізольованому клоні вирівняйте цільовий route target і перевірте локальний імпорт перед запуском проби застосунку.',
      cause: 'Міграція зберегла числовий VNI, але помилково припустила ідентичність автоматично обчислених route targets між різними автономними системами. Жодна зі сторін не імпортувала community іншої сторони для цього тенанта.',
      fix: 'Визначте затверджений явний route target, спільний для тенанта, або еквівалентну точкову політику трансляції. Поетапно налаштуйте приймання імпорту на потрібних двох інстансах EVPN перед відключенням старого експорту. Перевірте обидва напрямки та забороніть сторонні імпорти.',
      rollback: 'Відновіть збережені налаштування import і export для конкретного VNI, якщо з’явиться чужий MAC. Ізолюйте пілотне розширення та збережіть попередній сервісний шлях до узгодження реєстру маршрутів.',
      validate: 'Вимагайте появи очікуваного віддаленого MAC та next hop на обох leaf, успішного двостороннього тесту та відсутності тестового MAC усередині контрольного тенанта. Окремо перевірте відповідний шлях реплікації перед оголошенням готовності BUM-зв’язності.',
      prevent: 'Фіксуйте VNI, route distinguisher, import target, export target і будь-яку трансляцію як окремі поля в контракті міжз’єднання. Перевіряйте негативні межі ізоляції тенантів перед кожною хвилею.',
      questions: 'Чому глобальний маршрут Type 2 може існувати поза таблицею тенанта? Чому зміна самого лише RD не допоможе? Яке спостереження натомість вказувало б на проблему в андерлеї?'
    },
    {
      title: 'VNI zgadza się między Aristą a Nexusem, ale zdalny MAC nigdy nie jest importowany',
      platform: 'Cisco Nexus 9000 NX-OS 10.6(x) VXLAN BGP EVPN i Arista EOS 4.x • używaj licencjonowanych obrazów wspierających EVPN lub fizycznych VTEP, potwierdź składnię poleceń dla danego wydania',
      risk: 'Wysokie. Zbyt szerokie importy route-target mogą spowodować wyciek stanu przekazywania między dzierżawcami. Korzystaj z odizolowanego VNI i zabronionego dzierżawcy kontrolnego. Nie czyść tablicy BGP całego fabricu.',
      status: 'Symulowany incydent • źródło Cisco zweryfikowano 2026-12-16 • reprezentatywne polecenia tylko do odczytu, bez wykonania na żywym urządzeniu',
      impact: 'Etapowa rozbudowa magazynu zawodzi wyłącznie w jednym dzierżawcy. Pozostali dzierżawcy na tym samym fizycznym fabricu działają normalnie, a wszystkie sesje BGP są w stanie Established.',
      topology: 'Leaf Arista EOS AS 65022 VTEP 192.0.2.22 ↔ wymiana EVPN ↔ Nexus AS 65011 VTEP 192.0.2.11. Oba odwzorowują VLAN 120 dzierżawcy na L2VNI 10120.',
      symptoms: 'Zatwierdzony zdalny host pojawia się w globalnej tablicy EVPN na Nexusie. Jego adres MAC nie występuje w tablicy przekazywania dzierżawcy nawet wtedy, gdy host wysyła ruch.',
      flow: 'VNI oznacza ruch enkapsulowany. Route targets decydują o tym, który dzierżawca importuje rozgłoszenie EVPN. Automatycznie wyliczane wartości target potrafią zawierać lokalny numer ASN. Dwa różne dwubajtowe numery ASN mogą dawać odmienne społeczności rozszerzone dla jednego VNI, jeśli brak przepisywania lub wspólnego targetu.',
      hypotheses: 'Brak osiągalności VTEP wpłynąłby na rozwiązywanie next hopu. Brak społeczności rozszerzonych nie pozostawiłby otrzymanego targetu do porównania. Niezgodność importu przewiduje poprawnie odebraną trasę i brak odpowiadającego MAC w tablicy dzierżawcy.',
      workflow: '1. Zweryfikuj, że źródłowy MAC jest nauczony lokalnie na EOS. Zapisz jego route distinguisher, target, next hop i VNI.\n2. Sprawdź dokładną odebraną trasę Type 2 na Nexusie i potwierdź osiągalność VTEP. Przejrzyj aktywne ustawienia importu instancji EVPN wraz z ewentualnym przepisywaniem na granicy.\n3. Porównaj z działającym kontrolnym VNI. Na licencjonowanym odizolowanym klonie wyrównaj docelowy route target i sprawdź import lokalny przed uruchomieniem testu aplikacji.',
      cause: 'Migracja zachowała numeryczny VNI, lecz założyła identyczność automatycznie wyliczanych route targets pomiędzy różnymi systemami autonomicznymi. Żadna strona nie importowała społeczności drugiej strony dla tego dzierżawcy.',
      fix: 'Zdefiniuj zatwierdzony jawny route target wspólny dla dzierżawcy lub równoważną wąską politykę translacji. Etapowo włącz akceptację importu na właściwych dwóch instancjach EVPN przed wycofaniem starego eksportu. Sprawdź oba kierunki i zablokuj niepowiązane importy.',
      rollback: 'Przywróć zapisane ustawienia import i export dla konkretnego VNI, jeśli pojawi się obcy adres MAC. Odizoluj pilotażowe rozszerzenie i utrzymuj poprzednią ścieżkę usługi do czasu uzgodnienia inwentarza tras.',
      validate: 'Wymagaj oczekiwanego zdalnego MAC i next hopu na obu przełącznikach leaf, udanego testu dwukierunkowego oraz braku testowego MAC w dzierżawcy kontrolnym. Osobno potwierdź odpowiednią ścieżkę replikacji przed ogłoszeniem gotowości ruchu BUM.',
      prevent: 'Śledź VNI, route distinguisher, import target, export target i ewentualne przepisywanie jako osobne pola w kontrakcie połączeniowym. Weryfikuj negatywne granice między dzierżawcami przed każdą falą wdrożenia.',
      questions: 'Dlaczego globalna trasa Type 2 może istnieć poza tablicą dzierżawcy? Dlaczego sama zmiana RD nie pomoże? Jaka obserwacja wskazywałaby raczej na problem w warstwie underlay?'
    }
  );

  regPhaseCase(
    'aci-l3out',
    'A FortiGate SNAT change moves approved traffic into a different external EPG',
    {
      title: 'Зміна SNAT на FortiGate переміщує дозволений трафік до іншої зовнішньої EPG',
      platform: 'Cisco ACI APIC 6.x з enforced VRF і маршрутизованим L3Out, FortiOS 7.4.x Central NAT • ліцензований ізольований тенант і міжмережевий екран, апаратний leaf для доказів примусу',
      risk: 'Високий. Надто широкий контракт може ненавмисно відкрити застосунки між тенантами. Використовуйте зарезервований тестовий пул і уникайте змін спільної класифікації L3Out.',
      status: 'Симульований інцидент • джерело Cisco перевірено 2026-12-16 • репрезентативні команди лише на читання, без виконання на живому пристрої',
      impact: 'Віддалені співробітники більше не можуть підключитися до одного HTTPS-застосунку в ACI після перенумерації вихідних адрес. Внутрішні клієнти продовжують працювати, а обидві команди маршрутизації підтверджують повноту префіксів.',
      topology: '192.0.2.10 → FortiGate Central SNAT (старий 198.51.100.10 або новий 198.51.100.140) → ACI L3Out у LAB:ERP → EPG застосунку 10.83.0.20.',
      symptoms: 'Міжмережевий екран пропускає початковий запит і відправляє трансльований SYN. Сервер не бачить запиту з .140. Наявний трафік із попередньою адресою й далі досягає того самого призначення.',
      flow: 'Джерелом, яке бачить ACI на вході, є трансльована адреса. У межах цього VRF із режимом enforced найспецифічніший застосовний зовнішній префікс безпеки класифікує .140 до групи restricted. Пошук маршруту для тієї самої адреси при цьому продовжує користуватися агрегатом /24.',
      hypotheses: 'Відсутній маршрут вплинув би на зворотне пересилання. Проблема TLS на сервері виникла б уже після доставки SYN. Зміна класу джерела передбачає відсутність контракту застосунку для .140, навіть попри те, що FortiGate дозволив потік.',
      workflow: '1. На ізольованому стенді порівняйте два нові запити зі схваленим початковим і пілотним зіставленнями. Перевірте адреси, видимі на межі ACI.\n2. Перегляньте зовнішню класифікацію підмереж безпеки незалежно від областей керування маршрутами (route-control scopes). Визначте найспецифічніший збіг EPG для кожного джерела та перевірте відповідні теги політик джерела й призначення.\n3. Перевірте активні правила зонування (zoning rule) на leaf застосування політик. Переконайтеся, що старий пул досі має задуманий вузький контракт і жодна інша політика не маскує результат.',
      cause: 'Новий пул SNAT було виділено з навмисно обмеженої зовнішньої EPG. Заявка на зміну перевірила володіння IP та маршрутизацію, але пропустила класифікацію безпеки трансльованої ідентичності.',
      fix: 'Перенесіть пілот на зарезервовану маршрутизовану адресу в межах схваленого партнерського класу після перевірки володіння адресами. Збережіть межу обмеженої EPG. Якщо ідентичність має змінитися, вимагайте окремо перевіреного точкового дизайну доступу.',
      rollback: 'Відновіть попереднє затверджене зіставлення Central SNAT для нових запитів. Збережіть зворотну досяжність для вже встановлених пілотних сеансів до їх завершення. Перевірте облік старої та нової ідентичності перед вивільненням тимчасової адреси.',
      validate: 'Підтвердьте трансльовану адресу джерела, правильну зовнішню EPG, успішну транзакцію HTTPS і запис у журналі сервера. Вимагайте, щоб стороннє обмежене тестове джерело залишалося заблокованим. Переконайтеся, що маршрутизація чи широкі контракти не змінювалися.',
      prevent: 'Додайте трансльовані адреси та найспецифічнішу класифікацію зовнішніх EPG до перегляду змін NAT. Організуйте спільне підписання позитивної та негативної тестової матриці власниками міжмережевих екранів і фабрики.',
      questions: 'Яку адресу джерела має класифікувати фабрика? Чому маршрутизація та безпека можуть використовувати префікси різної довжини? Чому додавання контракту на всю обмежену EPG було б надмірним рішенням?'
    },
    {
      title: 'Zmiana SNAT na FortiGate przenosi zatwierdzony ruch do innej zewnętrznej EPG',
      platform: 'Cisco ACI APIC 6.x z wymuszonym VRF i routowanym L3Out, FortiOS 7.4.x Central NAT • licencjonowany odizolowany dzierżawca i zapora, sprzętowy leaf dla dowodów egzekwowania',
      risk: 'Wysokie. Zbyt szeroki kontrakt może niezamierzenie odsłonić aplikacje między dzierżawcami. Korzystaj z zarezerwowanej puli testowej i unikaj zmian współdzielonej klasyfikacji L3Out.',
      status: 'Symulowany incydent • źródło Cisco zweryfikowano 2026-12-16 • reprezentatywne polecenia tylko do odczytu, bez wykonania na żywym urządzeniu',
      impact: 'Zdalni pracownicy nie mogą już dotrzeć do jednej aplikacji HTTPS hostowanej w ACI po renumeracji adresów wyjściowych. Klienci wewnętrzni nadal działają, a oba zespoły routingu zgłaszają kompletne prefiksy.',
      topology: '192.0.2.10 → FortiGate Central SNAT (stary 198.51.100.10 lub nowy 198.51.100.140) → ACI L3Out w LAB:ERP → EPG aplikacji 10.83.0.20.',
      symptoms: 'Zapora przepuszcza pierwotne żądanie i wysyła przetranslowany pakiet SYN. Serwer nie widzi żadnego żądania z .140. Dotychczasowy ruch korzystający z wcześniejszego adresu nadal dociera do tego samego celu.',
      flow: 'Źródłem widzianym na wejściu do ACI jest adres po translacji. W obrębie tego VRF w trybie enforced najbardziej szczegółowy pasujący zewnętrzny prefiks bezpieczeństwa klasyfikuje .140 do grupy restricted. Wyszukiwanie routingu dla tego samego adresu nadal może korzystać z agregatu /24.',
      hypotheses: 'Brakująca trasa wpłynęłaby na przekazywanie powrotne. Problem TLS po stronie serwera ujawniłby się po dostarczeniu pakietu SYN. Zmiana klasy źródła przewiduje brak kontraktu aplikacji dla .140, mimo że FortiGate zezwolił na przepływ.',
      workflow: '1. Porównaj dwa świeże żądania na odizolowanym stanowisku z zatwierdzonym oryginalnym oraz pilotażowym mapowaniem. Zweryfikuj adresy widziane na granicy ACI.\n2. Sprawdź zewnętrzną klasyfikację podsieci bezpieczeństwa niezależnie od zakresów kontroli tras. Wyznacz najbardziej szczegółowe dopasowanie EPG dla każdego źródła i zweryfikuj odpowiadające znaczniki polityk źródła i celu.\n3. Zweryfikuj efektywną regułę strefowania (zoning rule) na egzekwującym przełączniku leaf. Potwierdź, że stara pula nadal ma zamierzony wąski kontrakt i żadna inna polityka nie maskuje wyniku.',
      cause: 'Nowa pula SNAT została pobrana z celowo ograniczonej zewnętrznej grupy EPG. Zgłoszenie zmiany sprawdziło własność IP oraz routing, ale pominęło klasyfikację bezpieczeństwa przetranslowanej tożsamości.',
      fix: 'Przenieś pilotaż na zarezerwowany, routowalny adres w obrębie zatwierdzonej klasy partnerskiej po weryfikacji własności adresu. Zachowaj granicę ograniczonej EPG. Jeśli tożsamość musi ulec zmianie, wymagaj osobno przeglądanego wąskiego projektu dostępu.',
      rollback: 'Przywróć poprzednie zatwierdzone mapowanie Central SNAT dla nowych żądań. Utrzymaj osiągalność powrotną dla już zestawionych sesji pilotażowych do ich wygaśnięcia. Zweryfikuj rozliczenie starej i nowej tożsamości przed zwolnieniem tymczasowego adresu.',
      validate: 'Potwierdź przetranslowany adres źródłowy, poprawną zewnętrzną EPG, udaną transakcję HTTPS oraz log po stronie serwera. Wymagaj, aby niepowiązane ograniczone źródło testowe pozostało zablokowane. Zweryfikuj brak zmian routingu lub szerokich kontraktów.',
      prevent: 'Uwzględniaj przetranslowane adresy i najbardziej szczegółową klasyfikację zewnętrznych EPG w przeglądach zmian NAT. Wymagaj wspólnego podpisania pozytywnej i negatywnej macierzy testowej przez właścicieli zapór i fabricu.',
      questions: 'Który adres źródłowy powinien klasyfikować fabric? Dlaczego routing i bezpieczeństwo mogą używać różnych długości prefiksów? Dlaczego dodanie kontraktu do całej ograniczonej EPG byłoby nadmierne?'
    }
  );

  regPhaseCase(
    'sdwan-control-plane-omp',
    'An Aruba CX interconnect breaks only the extended SD-WAN transport',
    {
      title: 'Міжз’єднання через Aruba CX ламає лише розширений транспорт SD-WAN',
      platform: 'Лабораторія керованого контролером Cisco Catalyst SD-WAN IOS XE 17.x з двома крайовими маршрутизаторами та Aruba CX 10.x • використовуйте ліцензовані маршрутизатори WAN edge та сумісні ліцензовані компоненти керування',
      risk: 'Високий. Обслуговування за наявності лише одного робочого кольору здатне ізолювати майданчик. Зберігайте справний канал недоторканим. Вилучення маршруту тестуйте лише в ізольованій авторизованій лабораторії.',
      status: 'Симульований інцидент • джерело Cisco перевірено 2026-12-16 • репрезентативні команди лише на читання, без виконання на живому пристрої',
      impact: 'Обидва крайові вузли філії й надалі звітують про зв’язок із контролерами. Обслуговування вцілілого каналу ізолювало б майданчик, оскільки нібито резервний транспорт не здатен сформувати тунелі data plane.',
      topology: 'Крайовий вузол IOS XE A володіє broadband → Aruba CX VLAN 410 → крайовий вузол B позичає broadband через TLOC extension. Вузол B також володіє незалежним приватним транспортом.',
      symptoms: 'Після заміни комутатора доступу вузол B залишається підключеним за своїм приватним кольором. Його розширений broadband TLOC більше не має очікуваних сеансів BFD. Сервісний VPN усе ще досягає HQ через приватний транспорт.',
      flow: 'Розширення TLOC надає вузлу B шлях до транспорту через вузол A. Спершу B має досягти next hop розширення в межах свого локального сегмента. Вціліла контрольна сесія на іншому транспорті не доводить пересилання чи досяжності пірів на цьому кольорі.',
      hypotheses: 'Відмова оператора зачепила б також власний нативний шлях broadband у власника каналу. Централізована сервісна політика могла б змінити анонси OMP, але не пояснює локальний збій сусідства. Відсутній тег VLAN ізолював би виключно розширений транспорт.',
      workflow: '1. Побудуйте матрицю «крайовий вузол × колір» з очікуваними контрольними сесіями, TLOC і пірами BFD. Порівняйте з даними до змін, враховуючи налаштовані ліміти керування.\n2. Перевірте, що нативний власник досі досягає провайдера. На вузлі B огляньте інтерфейс з боку транспорту та стан сусіда (ARP) для A. Порівняйте навчання MAC у VLAN 410 та дозволені теги на портах CX.\n3. На запасному стику відновіть виключно потрібне членство VLAN. Спостерігайте відновлення сусідства перед тим, як приписувати будь-який залишковий збій маршрутизації, NAT або політиці оверлею.',
      cause: 'Замінений порт CX успадкував профіль лише з VLAN керування. Фізичний інтерфейс піднявся, проте транспортний VLAN 410 був відсутній на стороні позичаючого крайового маршрутизатора.',
      fix: 'Відновіть погоджений тегований стик для VLAN 410 на правильному порту CX, зберігаючи керування та сегментацію. Переконайтеся, що субінтерфейси пірів узгоджені, а транспортна мережа не виведена на користувацькі порти.',
      rollback: 'Якщо змінюється доступ керування або інший VLAN, поверніть порт пілотного комутатора до збереженого профілю через незалежне управління. Залишайте приватний канал у роботі та перенесіть роботи оператора.',
      validate: 'Перевірте розв’язання сусіда (ARP), очікуваний стан керування та сеанси BFD за кожним кольором. В ізольованій репетиції переведіть синтетичну сервісну транзакцію на broadband, перевірте її зворотний шлях і поверніть звичайний пріоритет. Переконайтеся, що VLAN розширення не з’являється на портах клієнтського доступу.',
      prevent: 'Відстежуйте резервування за кожним крайовим вузлом, кольором транспорту та віддаленим піром. Додавайте VLAN розширення TLOC і належність портів комутаторів до шаблонів заміни обладнання та попередніх перевірок обслуговування операторів.',
      questions: 'Чому Manager може показувати досяжний крайовий маршрутизатор без працездатного резерву? Які докази спершу виключають проблему політики контролера? Яка фактична перевірочна транзакція дозволила б розпочати обслуговування приватного каналу?'
    },
    {
      title: 'Połączenie pośrednie Aruba CX przerywa wyłącznie rozszerzony transport SD-WAN',
      platform: 'Laboratorium zarządzanego kontrolerem Cisco Catalyst SD-WAN IOS XE 17.x z dwoma routerami brzegowymi i Aruba CX 10.x • używaj uprawnionych routerów WAN edge i zgodnych licencjonowanych komponentów sterujących',
      risk: 'Wysokie. Prace serwisowe z jednym działającym kolorem mogą odizolować lokalizację. Zachowaj sprawne łącze nienaruszone. Wycofywanie ścieżki ćwicz wyłącznie w odizolowanym autoryzowanym laboratorium.',
      status: 'Symulowany incydent • źródło Cisco zweryfikowano 2026-12-16 • reprezentatywne polecenia tylko do odczytu, bez wykonania na żywym urządzeniu',
      impact: 'Oba routery brzegowe oddziału nadal zgłaszają łączność z kontrolerami. Prace serwisowe na ocalałym łączu odizolowałyby lokalizację, ponieważ rzekomo zapasowy transport nie potrafi zestawić tuneli warstwy danych.',
      topology: 'Router IOS XE A posiada broadband → Aruba CX VLAN 410 → router B pożycza broadband przez TLOC extension. Router B posiada również niezależny transport prywatny.',
      symptoms: 'Po wymianie przełącznika dostępowego router B pozostaje połączony w swoim kolorze prywatnym. Jego rozszerzony TLOC broadband nie ma już oczekiwanych sesji BFD. Serwisowy VPN nadal osiąga centralę przez transport prywatny.',
      flow: 'Rozszerzenie zapewnia routerowi B ścieżkę transportową przez A. Router B musi najpierw osiągnąć następny przeskok rozszerzenia w swoim lokalnym segmencie. Przetrwanie sesji sterującej na innym transporcie nie dowodzi przekazywania ani osiągalności sąsiadów w tym kolorze.',
      hypotheses: 'Awaria operatora dotknęłaby także własnej natywnej ścieżki broadband u właściciela łącza. Scentralizowana polityka usługowa mogłaby zmienić rozgłoszenia OMP, lecz nie wyjaśnia lokalnej awarii sąsiedztwa. Brakujący tag VLAN odciąłby wyłącznie rozszerzony transport.',
      workflow: '1. Zbuduj macierz router brzegowy × kolor z oczekiwanymi sesjami sterującymi, TLOC i sąsiadami BFD. Porównaj ze stanem sprzed zmiany, uwzględniając skonfigurowane limity sterowania.\n2. Potwierdź, że natywny właściciel nadal osiąga operatora. Na B zbadaj interfejs po stronie transportowej oraz stan sąsiedztwa dla A. Porównaj uczenie MAC w VLAN 410 i dozwolone tagi na portach CX.\n3. Na zapasowym połączeniu przywróć wyłącznie zamierzoną przynależność VLAN. Obserwuj powrót sąsiedztwa, zanim przypiszesz ewentualny dalszy problem routingowi, NAT lub polityce nakładki.',
      cause: 'Wymieniony port CX odziedziczył profil zawierający wyłącznie VLAN zarządzania. Interfejs fizyczny podniósł się, ale transportowy VLAN 410 został pominięty po stronie pożyczającego routera brzegowego.',
      fix: 'Przywróć zatwierdzony tagowany styk dla VLAN 410 na właściwym porcie CX, zachowując zarządzanie oraz segmentację. Sprawdź zgodność podinterfejsów obu stron oraz upewnij się, że sieć transportowa nie jest wyprowadzana na porty użytkowników.',
      rollback: 'Jeśli zmieni się dostęp zarządzający lub inny VLAN, cofnij port pilotażowego przełącznika do zapisanego profilu przez niezależne zarządzanie. Utrzymaj łącze prywatne w służbie i przełóż okno operatora.',
      validate: 'Zweryfikuj rozwiązywanie sąsiada, oczekiwany stan sterowania i sesje BFD dla każdego koloru. W odizolowanej próbie przełącz syntetyczną transakcję usługi na broadband, potwierdź jej ścieżkę powrotną i przywróć normalne preferencje. Upewnij się, że VLAN rozszerzenia nie pojawia się na portach dostępowych klientów.',
      prevent: 'Śledź redundancję według routera brzegowego, koloru transportu i zdalnego sąsiada. Uwzględniaj VLAN-y rozszerzenia TLOC i własność portów przełączników w szablonach wymiany sprzętu oraz w kontrolach przed pracami operatorów.',
      questions: 'Dlaczego Manager może pokazywać osiągalny router brzegowy bez działającego zapasu? Jakie dowody wykluczają najpierw problem polityki kontrolera? Jaka faktyczna transakcja testowa upoważniałaby do rozpoczęcia prac na łączu prywatnym?'
    }
  );
})();
