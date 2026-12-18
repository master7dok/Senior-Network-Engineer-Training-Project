// Localized Batch 5A Cisco StackWise, SVL, STP/RSTP/MSTP & LACP curriculum
// (1 new subcategory `stp-etherchannel-mastery` + 10 topics: 4 `c9k-ha-*`, 6 `c9k-l2-*`)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE keywords, config stanzas (cliConfigs[].code untouched),
// flags, protocol acronyms, and platform SKUs remain strictly in English.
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

  // =========================================================================
  // NEW SUBCATEGORY UNDER cisco -> campus-switching
  // =========================================================================
  regSub(
    'cisco',
    'stp-etherchannel-mastery',
    {
      name: 'STP/RSTP/MSTP, LACP та інженерія кампусної HA',
      summary:
        'Інженерія корпоративного StackWise/SVL, 7-стороннє порівняння архітектур HA, внутрішня механіка протоколів STP/MSTP, кінцеві автомати LACP, поляризація хешування та розрахункові практикуми з топологій.'
    },
    {
      name: 'STP/RSTP/MSTP, LACP i inżynieria HA sieci kampusowych',
      summary:
        'Inżynieria korporacyjnego StackWise/SVL, 7-stronne porównanie architektur HA, wewnętrzne mechanizmy protokołów STP/MSTP, automaty stanów LACP, polaryzacja haszowania oraz ćwiczenia obliczeniowe topologii.'
    }
  );

  // =========================================================================
  // 1. c9k-ha-stackwise-ring-election
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ha-stackwise-ring-election',
    {
      title: 'Фізична механіка кільця StackWise, вибори Active/Standby та апаратні обмеження',
      designBrief:
        'Проєктуйте детерміновані кільця Catalyst 9200/9300 StackWise із явним закріпленням пріоритетів 15/14, моделюванням смуги full-ring проти half-ring, стримуванням розщеплення та суворою відповідністю змішування SKU.',
      overview:
        'Фізичний StackWise на платформах Catalyst 9200 та Catalyst 9300 об’єднує до 8 комутаторів доступу в одне логічне шасі через високошвидкісні зустрічно-спрямовані задні кільця (backplane rings). Поки замкнене кільце витримує обрив будь-якого одного кабелю або збій одного комутатора з чистим переходом у режим напівкільця (half-ring), незакріплені вибори, відкрите шлейфове кабельне підключення (daisy-chain), непідтримуване змішування SKU (як-от C9300L або моделі Universal Buffering -UB) чи гаряче об’єднання двох стеків із подвійним розривом призводять до масштабних перезавантажень шафи та аварій split-brain із дублюванням IP.',
      keyConcepts: [
        {
          term: 'Зустрічно-спрямоване двонапрямне кільце StackWise',
          detail:
            'StackWise-480 (C9300, два кільця по 240 Gbps), StackWise-1T (однорідний C9300X, два кільця по 500 Gbps), StackWise-320 (C9300L), StackWise-160 (модульний C9200) та StackWise-80 (C9200L) передають кадри в протилежних напрямках замкненим контуром із просторовим повторним використанням (spatial reuse), тож кожна ланка паралельно переносить локальний трафік.'
        },
        {
          term: 'Деградація в напівкільце при 1 розриві проти розділення при 2 розривах',
          detail:
            'Обрив ОДНОГО кабелю StackWise перетворює кільце на відкриту шину з половинною сукупною смугою кільця (наприклад, 480 -> 240 Gbps; 1 Tbps -> 500 Gbps) без розщеплення площини керування. Одночасний обрив ДВОХ кабелів розділяє стек на сегменти: сегмент із Active лишається Active, сегмент із колишнім Standby підвищує Standby до Active (створюючи split-brain dual-active у фізичному StackWise через відсутність позасмугового DAD), а будь-який сирітський фрагмент без Active і Standby автоматично перезавантажується (`lost both active and standby`).'
        },
        {
          term: 'Детерміновані вибори за пріоритетом 15/14 та резервування 1:1',
          detail:
            'Під час одночасного завантаження (120-секундне вікно виявлення) вибори Active оцінюють найвищий явний пріоритет (від `15` до `1`, типово `1`), а далі найнижчу базову MAC-адресу; Active очікує ~2 хвилини перед призначенням Standby для стабілізації синхронізації SSO. Опційно `switch <n> role active` та `switch <n> role standby` вмикають детерміноване закріплення ролей 1:1 (`show switch stack-mode`), тоді як працюючі стеки залишаються невитісняючими (non-preemptive) при підключенні нових учасників.'
        },
        {
          term: 'Резервування номерів комутаторів і постійний Stack MAC',
          detail:
            'Попередній provisioning (`switch <num> provision <PID>`) фіксує номери слотів (`Gi1/0/x`, `Gi2/0/x`) ще до прибуття обладнання. Налаштування `stack-mac persistent timer 0` постійно зберігає базову MAC-адресу стеку при перемиканнях Active, тож низхідні та висхідні пучки LACP і таймери STP ніколи не бачать зміни MAC шасі.'
        },
        {
          term: 'Винятки гетерогенного стекування та сумісності кабелів',
          detail:
            'Модульні `C9300` і `C9300X` можуть об’єднуватися в одному стеку через кабелі `STACK-T1`, автоматично знижуючи швидкість кільця з 1 Tbps до StackWise-480 (480 Gbps) і обмежуючись нижчими шаблонами масштабу C9300. Моделі з фіксованими аплінками `C9300L/C9300LM` (`STACK-T3` / StackWise-320) НЕ МОЖУТЬ стекуватися з C9300/C9300X, а моделі з глибоким буфером Universal Buffering (`-UB` / `-UXB`) мають стекуватися суворо однорідно лише з іншими `-UB` моделями.'
        }
      ],
      architectureDetails: [
        'Дисципліна кабелювання повного кільця: завжди з’єднуйте StackWise Port 1 комутатора N із Port 2 комутатора N+1, замикаючи петлю від нижнього комутатора назад на Switch 1 (`STACK-T1-50CM` / `1M` / `3M` завдовжки до 3 м). Ніколи не залишайте стек у відкритому шлейфі (daisy-chain): у розімкненому ланцюжку будь-який один ослаблений кабель чи зникнення живлення миттєво розриває стек на фрагменти замість плавного переходу в напівкільце.',
        'Фізичне розділення проти міфу про кворум більшості: на відміну від кворумних кластерів (як-от Juniper VC чи SVL із DAD), які блокують меншину за математикою >50% вузлів, фізичний Catalyst 9300 StackWise-480/1T визначає виживання виключно за наявністю ролей Active/Standby. Якщо Switch 1 (Active) і Switch 2 (Standby) опиняться по різні боки двох обривів кабелю, ОБИДВІ частини залишаться Active з ідентичними SVI і системними MAC, доки одну зі сторін не знеструмлять — тому обов’язкові фізичне рознесення кабелів і фіксація розвантаження натягу.',
        'Передумови та платформні обмеження: перед об’єднанням комутаторів у стек перевірте ідентичність образу IOS-XE 17.x у режимі Install (`packages.conf`), однаковий рівень ліцензії (Network Essentials або Network Advantage), однаковий шаблон SDM та відсутність змішування `-UB` чи `C9300L`. Компактні моделі C9200CX узагалі не мають апаратного стекування backplane. Ніколи не з’єднуйте на гарячу два вже завантажені увімкнені стеки: гаряче злиття стеків StackWise-480/1T негайно викликає перезавантаження всіх залучених комутаторів.',
        'Операційний ризик і детермінований відкат (rollback): зміна номерів комутаторів (`switch <old> renumber <new>`) або ввімкнення закріплення ролей `1:1` записується у змінні ROMMON і потребує перезавантаження комутатора/стеку; ніколи не перенумеровуйте активні виробничі шафи в робочі години. Щоб повернутися з режиму `1:1` назад до стандартних виборів `N+1`, виконайте у привілейованому EXEC `switch clear stack-mode`; перед будь-якими маніпуляціями з кабелями стеку збережіть `copy running-config flash:pre-stack-change.cfg` і вимикайте живлення лише змінному вузлу до перекомутації.'
      ],
      cliTitles: [
        'Детерміновані пріоритети Catalyst 9300, закріплення 1:1 та постійний MAC',
        'Діагностика справності кільця StackWise, смуги пропускання та ролей'
      ],
      expected:
        'Simulated evidence: `show switch` показує Switch 1 `Active` (Priority 15) і Switch 2 `Standby` (Priority 14) у стані `Ready`; `show switch stack-ports summary` підтверджує `OK` на обох `Port1` і `Port2` кожного учасника зі статусом `Stack Ring Status: Full` і `480G` (або `1T` на однорідному C9300X) у `show switch stack-bandwidth`.',
      comparisonTable: {
        title: 'Матриця платформ апаратного StackWise для Catalyst 9200 / 9300 (IOS-XE 17.15)',
        headers: ['Сімейство платформ', 'Архітектура та смуга стекування', 'Макс. учасників', 'Комплект кабелів', 'Правила сумісності (Mixing)'],
        rows: [
          ['Catalyst 9300X (однорідний)', 'StackWise-1T (1 Tbps двонапрямно)', '8 комутаторів', 'STACK-T1 (50cm/1m/3m)', 'Сумісний із модульним C9300 (знижується до 480G)'],
          ['Catalyst 9300 (модульний)', 'StackWise-480 (480 Gbps двонапрямно)', '8 комутаторів', 'STACK-T1 (50cm/1m/3m)', 'Без змішування з C9300L або -UB SKU'],
          ['Catalyst 9300-UB / -UXB', 'StackWise-480 (Deep Buffer)', '8 комутаторів', 'STACK-T1 (50cm/1m/3m)', 'Суворо однорідні стеки лише -UB/-UXB'],
          ['Catalyst 9300L / 9300LM', 'StackWise-320 (опційний комплект 320 Gbps)', '8 комутаторів', 'STACK-T3 / STACK-T3A', 'Лише C9300L/9300LM; несумісний із C9300/X'],
          ['Catalyst 9200 / 9200L', 'StackWise-160 (9200) / StackWise-80 (9200L)', '8 комутаторів', 'C9200-STACK-KIT', '9200 і 9200L не змішуються; C9200CX без стеку']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два комутатори StackWise-480 одночасно перезавантажуються, коли технік з’єднує стек-кабелем дві увімкнені шафи',
          causes: [
            'Обидва комутатори вже були увімкнені й працювали як незалежні Active до підключення кабелю, що спричинило перезавантаження через гаряче злиття StackWise.',
            'Номери учасників стеку збіглися (обидва завантажилися як Switch 1), що змусило систему провести переобрання та перенумерацію при злитті.'
          ],
          resolution: [
            'Повністю вимикайте живлення комутаторів, що приєднуються, перед підключенням кабелів `STACK-T1` під час розширення активного виробничого стеку.',
            'Задайте `switch <new> renumber <target>` та `switch <new> priority <1-14>` на підготовленому комутаторі автономно, підтвердьте `write memory`, вимкніть його живлення, чисто підключіть обидва кабелі кільця і лише тоді увімкніть.'
          ]
        },
        {
          symptom: '`show switch stack-ports summary` показує `Down` або статус напівкільця `Half` на Port 2 після переміщення стійки',
          causes: [
            'Фіксатор роз’єму `STACK-T1` не закручений або не посаджений до кінця на задній панелі шасі, розірвавши одне із зустрічних кілець.',
            'У тракт кільця вставили знеструмлений або несумісний комутатор `-UB` чи `C9300L`.'
          ],
          resolution: [
            'Перевірте `show switch stack-ports summary` і `show switch stack-bandwidth`, щоб точно визначити порт учасника (`Sw#/Port#`) зі статусом `Down` (`Half` кільце = 240G замість 480G).',
            'НЕ від’єднуйте вцілілий робочий кабель під час ремонту; огляньте контакти та перевстановіть лише несправний кабель, доки `show switch stack-ports summary` не повернеться в `OK` / `Full` кільце.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому обрив одного кабелю StackWise-480 знижує пропускну здатність до 240 Gbps без простою, тоді як два одночасні розриви спричиняють split-brain або перезавантаження учасників?',
          a: 'Обрив одного кабелю розмикає зустрічно-спрямовану петлю в лінійний ланцюжок: трафік продовжує досягати кожного учасника на половинній сукупній смузі (240 Gbps на C9300, 500 Gbps на C9300X), тоді як єдина площина керування Active/Standby лишається безперебійною. Два розриви розсікають ланцюжок на ізольовані фрагменти: фрагмент із Active лишається Active, фрагмент лише зі Standby підвищує Standby до Active (створюючи конфлікти IP/MAC dual-active), а третій фрагмент без жодного з них миттєво перезавантажується (`lost both active and standby`).',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо на Switch 3 у працюючому стеку Catalyst 9300 задати `switch 3 priority 15`, тоді як Switch 1 (пріоритет 1) зараз Active, чи витіснить Switch 3 одразу Switch 1?',
          a: 'Ні. Вибори Active у Catalyst 9300 StackWise є суворо невитісняючими (non-preemptive), доки стек працює. Switch 1 лишається Active до перезавантаження, відмови або ручного запуску `redundancy force-switchover`. Пріоритет 15 визначає лише холодні одночасні вибори стеку або переможця після вибуття Switch 1; щоб жорстко зафіксувати ролі без несподіванок, задайте Priority 15/14 (або 1:1 `role active`/`standby`) і перевірте після планового перезавантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається операційно при стекуванні `C9300X-48HX` зі старішим `C9300-48P` і чому закупівля має відхилити додавання `C9300-48UB` чи `C9300L-48P` у той самий стек?',
          a: 'Модульні моделі C9300X та C9300 сумісні через кабелі `STACK-T1`, проте стек знижується зі StackWise-1T (1 Tbps) до StackWise-480 (480 Gbps) і обмежує ємність таблиць лімітами UADP 2.0 старішого C9300. Натомість `C9300L` використовує несумісне апаратне рішення `STACK-T3` StackWise-320 і взагалі не стекується з C9300/C9300X, а моделі `-UB` Universal Buffering допускають виключно однорідне стекування `-UB` через особливості ASIC із глибоким буфером.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому на кожному виробничому стеку доступу StackWise варто вмикати `stack-mac persistent timer 0` і уникати відкритого шлейфового кабелювання (daisy-chain)?',
          a: 'Без `stack-mac persistent timer 0` втрата початкового Active-комутатора змушує стек після короткого таймера перейти на заводський MAC нового Active — що провокує флапи висхідного LACP, розсилку TCN у STP та шторм оновлення ARP на підключених хостах. Замикання фізичної петлі кабелем знизу вгору гарантує, що жодне обслуговування одного кабелю або втрата живлення одного вузла не розсіче стек на два конфліктуючі Active-фрагменти.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Детерміноване закріплення ролей StackWise та спостереження збою Half-Ring',
        objectives: [
          'Налаштувати детерміновані пріоритети `15/14/13`, `stack-mac persistent timer 0` і закріплення ролей `1:1`.',
          'Простежити деградацію в напівкільце (half-ring) проти відновлення повного кільця та підтвердити відсутність зміни MAC під час `redundancy force-switchover`.'
        ],
        steps: [
          'Перевірте через `show switch` і `show switch stack-ports summary`, що всі кабелі показують `OK`, а статус кільця — `Full`.',
          'Задайте `switch 1 priority 15`, `switch 2 priority 14` і `stack-mac persistent timer 0`; зафіксуйте stack MAC із `show switch detail`.',
          'Від’єднайте один кабель `STACK-T1` (залишивши другий шлях кільця справним) і переконайтеся, що `show switch stack-bandwidth` знижується до половинної смуги, а SSO Active/Standby лишається `READY`.',
          'Поверніть кабель на місце до відновлення статусу `Full`, після чого виконайте `redundancy force-switchover` і перевірте незмінність постійного stack MAC.'
        ]
      }
    },
    {
      title: 'Fizyczna mechanika pierścienia StackWise, elekcja Active/Standby i ograniczenia sprzętowe',
      designBrief:
        'Projektuj deterministyczne pierścienie Catalyst 9200/9300 StackWise z jawnym przypięciem priorytetów 15/14, modelowaniem pasma full-ring vs half-ring, izolacją podziałów oraz rygorystyczną zgodnością mieszania SKU.',
      overview:
        'Fizyczny StackWise na platformach Catalyst 9200 i Catalyst 9300 łączy do 8 przełączników dostępowych w jedną logiczną obudowę przy użyciu szybkich, przeciwbieżnych tylnych pierścieni backplane. Podczas gdy zamknięty pierścień toleruje awarię dowolnego jednego kabla lub przełącznika, przechodząc płynnie w tryb półpierścienia (half-ring), nieprzypięte elekcje, otwarte okablowanie łańcuchowe (daisy-chain), niewspierane mieszanie SKU (takich jak C9300L lub modele Universal Buffering -UB) czy połączenie na żywo przy podwójnym przerwaniu wywołują kaskadowe restarty całej szafy i awarie split-brain z duplikacją adresów IP.',
      keyConcepts: [
        {
          term: 'Przeciwbieżny dwukierunkowy pierścień StackWise',
          detail:
            'StackWise-480 (C9300, dwa pierścienie po 240 Gbps), StackWise-1T (jednorodny C9300X, dwa pierścienie po 500 Gbps), StackWise-320 (C9300L), StackWise-160 (modułowy C9200) oraz StackWise-80 (C9200L) wysyłają ramki w przeciwnych kierunkach wzdłuż zamkniętej pętli z ponownym wykorzystaniem przestrzennym (spatial reuse), dzięki czemu każde łącze równolegle obsługuje ruch lokalny.'
        },
        {
          term: 'Degradacja do półpierścienia przy 1 przerwaniu vs podział przy 2 przerwaniach',
          detail:
            'Przerwanie JEDNEGO kabla StackWise przekształca pierścień w otwartą magistralę działającą z połową łącznego pasma pierścienia (np. 480 -> 240 Gbps; 1 Tbps -> 500 Gbps) bez podziału płaszczyzny sterowania. Jednoczesne przerwanie DWÓCH kabli dzieli stos: segment zachowujący Active pozostaje Active, segment ze starym Standby promuje Standby do Active (tworząc split-brain dual-active w fizycznym StackWise z braku pozapasmowego DAD), a każdy osierocony fragment bez Active i Standby automatycznie się restartuje (`lost both active and standby`).'
        },
        {
          term: 'Deterministyczna elekcja priorytetów 15/14 i redundancja 1:1',
          detail:
            'Podczas jednoczesnego rozruchu (120-sekundowe okno wykrywania) elekcja Active ocenia najwyższy jawny priorytet (od `15` do `1`, domyślnie `1`), a następnie najniższy bazowy adres MAC; Active odczekuje ok. 2 minuty przed wyznaczeniem Standby, aby ustabilizować synchronizację SSO. Opcjonalnie `switch <n> role active` oraz `switch <n> role standby` włączają deterministyczne przypięcie ról 1:1 (`show switch stack-mode`), przy czym działające stosy pozostają niewywłaszczające (non-preemptive) przy dołączaniu nowych członków.'
        },
        {
          term: 'Pre-provisioning numerów przełączników i trwały Stack MAC',
          detail:
            'Pre-provisioning (`switch <num> provision <PID>`) blokuje numery slotów (`Gi1/0/x`, `Gi2/0/x`) przed dostawą sprzętu. Konfiguracja `stack-mac persistent timer 0` utrwala bazowy adres MAC stosu na stałe przy przełączeniach Active, dzięki czemu agregacje LACP w górę i w dół oraz timery STP nigdy nie widzą zmiany MAC obudowy.'
        },
        {
          term: 'Wykluczenia stosowania heterogenicznego i zgodności kabli',
          detail:
            'Modułowe `C9300` i `C9300X` mogą współistnieć w jednym stosie z kablami `STACK-T1`, automatycznie redukując prędkość pierścienia z 1 Tbps do StackWise-480 (480 Gbps) i dostosowując limity skalowania do słabszego C9300. Stałouplinkowe `C9300L/C9300LM` (`STACK-T3` / StackWise-320) NIE MOGĄ łączyć się w stos z C9300/C9300X, a głębokobuforowe modele Universal Buffering (`-UB` / `-UXB`) wymagają stosów wyłącznie jednorodnych z innymi `-UB`.'
        }
      ],
      architectureDetails: [
        'Dyscyplina okablowania pełnego pierścienia: zawsze łącz StackWise Port 1 przełącznika N z Port 2 przełącznika N+1, zamykając pętlę od dolnego przełącznika z powrotem do Switch 1 (`STACK-T1-50CM` / `1M` / `3M` do 3 m). Nigdy nie zostawiaj stosu w otwartym łańcuchu (daisy-chain): w otwartym łańcuchu pojedynczy poluzowany kabel lub zanik zasilania natychmiast dzieli stos zamiast łagodnej degradacji do półpierścienia.',
        'Podział fizyczny vs mit kworum większości: w przeciwieństwie do klastrów kworum (takich jak Juniper VC czy SVL z DAD) izolujących mniejszość matematyką >50% węzłów, fizyczny Catalyst 9300 StackWise-480/1T opiera przetrwanie wyłącznie na obecności ról Active/Standby. Jeśli Switch 1 (Active) i Switch 2 (Standby) znajdą się po przeciwnych stronach dwóch przerwanych kabli, OBIE strony pozostaną Active z identycznymi SVI i MAC obudowy, dopóki jedna nie zostanie odłączona od zasilania — dlatego konieczna jest fizyczna separacja kabli i odciążenie mechaniczne.',
        'Warunki wstępne i ograniczenia platformowe: przed złączeniem przełączników w stos zweryfikuj identyczny obraz IOS-XE 17.x w trybie Install (`packages.conf`), zgodny poziom licencji (Network Essentials vs Network Advantage), identyczny szablon SDM oraz brak mieszania modeli `-UB` lub `C9300L`. Kompaktowe modele C9200CX nie posiadają sprzętowego backplane StackWise. Nigdy nie łącz na żywo dwóch już uruchomionych stosów: łączenie działających stosów StackWise-480/1T wywołuje natychmiastowy restart wszystkich uczestniczących przełączników.',
        'Ryzyko operacyjne i deterministyczny rollback: zmiana numerów przełączników (`switch <old> renumber <new>`) lub włączenie przypięcia `1:1` zapisuje zmienne ROMMON i wymaga restartu przełącznika/stosu; nigdy nie renumeruj produkcyjnych szaf w godzinach pracy. Aby cofnąć tryb `1:1` do standardowej elekcji `N+1`, wykonaj w trybie uprzywilejowanym EXEC `switch clear stack-mode`; przed dotknięciem kabli stosu zapisz `copy running-config flash:pre-stack-change.cfg` i wyłącz zasilanie wyłącznie wymienianemu członkowi przed przełączeniem okablowania.'
      ],
      cliTitles: [
        'Deterministyczne priorytety Catalyst 9300, przypięcie 1:1 i trwały adres MAC',
        'Diagnostyka kondycji pierścienia StackWise, pasma i ról członków'
      ],
      expected:
        'Simulated evidence: `show switch` wykazuje Switch 1 `Active` (Priority 15) i Switch 2 `Standby` (Priority 14) w stanie `Ready`; `show switch stack-ports summary` potwierdza `OK` na obu portach `Port1` i `Port2` każdego członka ze statusem `Stack Ring Status: Full` oraz `480G` (lub `1T` w jednorodnym C9300X) w `show switch stack-bandwidth`.',
      comparisonTable: {
        title: 'Macierz platform sprzętowego StackWise dla Catalyst 9200 / 9300 (IOS-XE 17.15)',
        headers: ['Rodzina platform', 'Architektura i pasmo stosu', 'Maks. członków', 'Zestaw kabli', 'Zasady mieszania SKU (Mixing)'],
        rows: [
          ['Catalyst 9300X (jednorodny)', 'StackWise-1T (1 Tbps dwukierunkowo)', '8 przełączników', 'STACK-T1 (50cm/1m/3m)', 'Można łączyć z modułowym C9300 (spada do 480G)'],
          ['Catalyst 9300 (modułowy)', 'StackWise-480 (480 Gbps dwukierunkowo)', '8 przełączników', 'STACK-T1 (50cm/1m/3m)', 'Zakaz mieszania z C9300L lub SKU -UB'],
          ['Catalyst 9300-UB / -UXB', 'StackWise-480 (Deep Buffer)', '8 przełączników', 'STACK-T1 (50cm/1m/3m)', 'Wyłącznie jednorodne stosy -UB/-UXB'],
          ['Catalyst 9300L / 9300LM', 'StackWise-320 (opcjonalny zestaw 320 Gbps)', '8 przełączników', 'STACK-T3 / STACK-T3A', 'Tylko C9300L/9300LM; niezgodne z C9300/X'],
          ['Catalyst 9200 / 9200L', 'StackWise-160 (9200) / StackWise-80 (9200L)', '8 przełączników', 'C9200-STACK-KIT', '9200 i 9200L nie łączą się; C9200CX bez stosu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa przełączniki StackWise-480 restartują się równocześnie, gdy technik spina kablem stosu dwie uruchomione szafy',
          causes: [
            'Oba przełączniki były już włączone i pracowały jako niezależne jednostki Active przed podpięciem kabla, co wywołało restart z powodu gorącego scalenia stosów StackWise.',
            'Numery członków kolidowały ze sobą (oba wystartowały jako Switch 1), wymuszając ponowną elekcję i renumerację podczas łączenia.'
          ],
          resolution: [
            'Całkowicie odłącz zasilanie dołączanych przełączników przed wpięciem kabli `STACK-T1` przy rozbudowie działającego stosu produkcyjnego.',
            'Ustaw `switch <new> renumber <target>` oraz `switch <new> priority <1-14>` na przygotowanym przełączniku offline, zapisz `write memory`, wyłącz go, starannie podepnij oba kable pierścienia, a dopiero potem włącz zasilanie.'
          ]
        },
        {
          symptom: '`show switch stack-ports summary` pokazuje `Down` lub stan półpierścienia `Half` na Port 2 po przesunięciu szafy',
          causes: [
            'Zatrzask złącza `STACK-T1` nie został dociśnięty lub dokręcony na tylnym panelu obudowy, pozostawiając jeden przeciwbieżny pierścień otwarty.',
            'W ścieżkę pierścienia wpięto wyłączony lub niezgodny przełącznik `-UB` bądź `C9300L`.'
          ],
          resolution: [
            'Sprawdź `show switch stack-ports summary` oraz `show switch stack-bandwidth`, aby dokładnie wskazać port członka (`Sw#/Port#`) ze statusem `Down` (`Half` pierścień = 240G zamiast 480G).',
            'NIE odłączaj działającego drugiego kabla podczas naprawy; sprawdź piny i popraw osadzenie wyłącznie uszkodzonego kabla, aż `show switch stack-ports summary` powróci do `OK` / `Full`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pojedyncza awaria kabla StackWise-480 obniża pasmo do 240 Gbps bez przestoju, podczas gdy dwa jednoczesne przerwania powodują split-brain lub restarty członków?',
          a: 'Pojedyncze przerwanie kabla otwiera przeciwbieżną pętlę w otwarty łańcuch liniowy: ruch dociera do każdego członka z połową zagregowanego pasma (240 Gbps na C9300, 500 Gbps na C9300X), podczas gdy pojedyncza płaszczyzna sterowania Active/Standby działa bez przerwy. Dwa przerwania rozcinają łańcuch na rozłączne partycje: partycja z Active zostaje Active, partycja tylko ze Standby awansuje Standby do Active (generując konflikty IP/MAC dual-active), a każda trzecia partycja bez Active i Standby natychmiast się restartuje (`lost both active and standby`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli Switch 3 w działającym stosie Catalyst 9300 otrzyma `switch 3 priority 15`, podczas gdy Switch 1 (priorytet 1) jest obecnie Active, czy Switch 3 natychmiast wywłaszczy Switch 1?',
          a: 'Nie. Elekcja Active w Catalyst 9300 StackWise jest ściśle niewywłaszczająca (non-preemptive), gdy stos już pracuje. Switch 1 pozostaje Active aż do restartu, awarii lub ręcznego wykonania `redundancy force-switchover`. Priorytet 15 decyduje wyłącznie przy jednoczesnym zimnym rozruchu stosu lub po odejściu Switch 1; aby deterministycznie zablokować role bez niespodzianek, skonfiguruj Priority 15/14 (lub 1:1 `role active`/`standby`) i zweryfikuj po planowym restarcie.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się dzieje operacyjnie po połączeniu w stos `C9300X-48HX` ze starszym `C9300-48P` i dlaczego zakupy powinny odrzucić mieszanie `C9300-48UB` lub `C9300L-48P` w tym samym stosie?',
          a: 'Modułowe modele C9300X i C9300 współpracują na kablach `STACK-T1`, lecz stos redukuje prędkość ze StackWise-1T (1 Tbps) do StackWise-480 (480 Gbps) i ogranicza pojemność tablic do limitów UADP 2.0 starszego C9300. Natomiast `C9300L` używa niezgodnego sprzętu `STACK-T3` StackWise-320 i nie tworzy stosu z C9300/C9300X w ogóle, a SKU `-UB` Universal Buffering wymuszają jednorodne stosy wyłącznie `-UB` ze względu na różnice ASIC z głębokim buforem.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego każdy produkcyjny stos dostępowy StackWise powinien mieć włączone `stack-mac persistent timer 0` i unikać otwartego okablowania daisy-chain?',
          a: 'Bez `stack-mac persistent timer 0` utrata pierwotnego przełącznika Active powoduje po krótkim timerze przejęcie wypalonego adresu MAC nowego przełącznika Active — wywołując przełączenia LACP w górę, burze TCN w STP i przetasowanie pamięci ARP na hostach. Zamknięcie fizycznej pętli kablem z dołu do góry zapobiega sytuacji, w której pojedyncza konserwacja kabla lub utrata zasilania jednego członka rozcina stos na dwa kolidujące fragmenty Active.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Deterministyczne przypinanie ról StackWise i obserwacja awarii Half-Ring',
        objectives: [
          'Skonfigurować deterministyczne priorytety `15/14/13`, `stack-mac persistent timer 0` oraz przypięcie ról `1:1`.',
          'Zaobserwować degradację do półpierścienia (half-ring) vs odtworzenie pełnego pierścienia i potwierdzić niezmienność MAC podczas `redundancy force-switchover`.'
        ],
        steps: [
          'Zweryfikuj przez `show switch` i `show switch stack-ports summary`, że wszystkie kable zgłaszają `OK`, a stan pierścienia to `Full`.',
          'Ustaw `switch 1 priority 15`, `switch 2 priority 14` i `stack-mac persistent timer 0`; zanotuj adres stack MAC z `show switch detail`.',
          'Odłącz jeden kabel `STACK-T1` (pozostawiając drugą ścieżkę pierścienia nienaruszoną) i potwierdź spadek pasma w `show switch stack-bandwidth` do połowy przy zachowaniu stanu `READY` w SSO Active/Standby.',
          'Podłącz kabel z powrotem aż do stanu `Full` przed wykonaniem `redundancy force-switchover` i sprawdź, czy trwały stack MAC pozostał niezmieniony.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. c9k-ha-stackwise-lifecycle-rma
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ha-stackwise-lifecycle-rma',
    {
      title: 'Життєвий цикл учасника StackWise, заміна за RMA та механіка StackPower',
      designBrief:
        'Виконуйте безпомилкову заміну вузлів Catalyst 9300 за RMA з використанням provisioning слотів, вирівнювання auto-upgrade, узгодження ліцензій/SDM та безпечної ізоляції пулів StackPower Share/Redundant.',
      overview:
        'Апаратна заміна в шафі доступу часто зривається у вікно обслуговування, коли RMA-комутатор Catalyst 9300 приїжджає з невідповідним образом IOS-XE, невірною ліцензією Network Essentials замість Network Advantage, без попереднього резервування слота чи з помилково підключеними кабелями StackPower. Володіння процесом передпольотної підготовки RMA разом із лімітами кільця StackPower (макс. 4 комутатори, режим Share проти Redundant N+1 і правила ізоляції кабелів XP/XPS) гарантує чисте приєднання вузла без знеструмлення PoE-клієнтів.',
      keyConcepts: [
        {
          term: 'Попереднє резервування слота (`switch X provision <PID>`)',
          detail:
            'Збереження `switch 3 provision C9300-48P` у поточній конфігурації Active утримує всі визначення портів `Gi3/0/*`, доки учасник 3 перебуває офлайн. Коли холодний змінний комутатор попередньо пронумерований автономно (`switch 1 renumber 3` + `write memory` або приєднання до вільного слота) з ідентичним PID, Active автоматично завантажує всю конфігурацію інтерфейсів одразу при вході в стек.'
        },
        {
          term: 'Автооновлення ПЗ (`software auto-upgrade enable`)',
          detail:
            'Коли стек працює в режимі Install (`packages.conf`) і глобально увімкнено `software auto-upgrade enable`, комутатор Active автоматично виявляє `V-Mismatch` на новому учаснику, копіює активні `.pkg`-файли з flash-пам’яті Active, оновлює новачка й перезавантажує його в стек.'
        },
        {
          term: 'Збої версії (`V-Mismatch`), ліцензії (`Lic-Mismatch`) та SDM',
          detail:
            'Auto-upgrade автоматично усуває розбіжність версій IOS-XE у сумісних межах Install за умови, що новий комутатор має достатньо вільної flash-пам’яті (`~1.5 GB`) та сумісний ROMMON. Однак `software auto-upgrade` НЕ МОЖЕ виправити невідповідність рівня Smart Licensing (`network-essentials` проти `network-advantage`) або шаблонів `sdm prefer` — їх необхідно вирівняти вручну на заміні до приєднання.'
        },
        {
          term: 'Пули живлення StackPower Share проти Redundant N+1',
          detail:
            'Комутатори Catalyst 9300/9300X підтримують заднє об’єднання живлення StackPower (`CAB-SPWR-30CM`/`150CM`, максимум 4 комутатори на кільце). Режим Power-Share (типовий) сумує всі БЖ в один пул для максимального PoE-бюджету; режим Redundant (`mode redundant`) резервує потужність одного найбільшого БЖ як резерв N+1, тож відмова одного БЖ не вимкне телефони та точки доступу PoE.'
        },
        {
          term: 'Ліміти пулів StackPower та ізоляція кабелів XP/XPS',
          detail:
            'Стек даних із 8 комутаторів C9300 ОБОВ’ЯЗКОВО слід розділити на два незалежні 4-вузлові пули StackPower (`stack-power stack Pool-A` / `Pool-B`), причому `C9300L` узагалі не підтримує StackPower, а `C9300X` НЕ підтримує застарілі зіркоподібні розширювачі `XPS-2200` (`XP`). Крім того, кабелі `CAB-SPWR` мають ключ орієнтації (кінець із зеленою смугою суворо до комутатора; із жовтою — до сусіднього комутатора або XPS); змішування несумісних стеків живлення чи пошкоджені кабелі XP/XPS вимагають ізоляції через `stack-power switch <id>` -> `standalone`.'
        }
      ],
      architectureDetails: [
        'Послідовність передпольотної підготовки RMA: перед монтажем запасного C9300 у стійку увімкніть його автономно на стенді через консоль для перевірки точного PID (`show inventory`), очистьте старі конфіги (`write erase` + `delete flash:vlan.dat`), встановіть рівень ліцензії (`license boot level network-advantage addon dna-advantage`), перевірте режим Install (`packages.conf`), задайте `switch <current> renumber <target_slot>` і пріоритет, виконайте `write memory` та ВИМКНІТЬ живлення перед підключенням кабелів у робочий стек.',
        'Фізичне підключення StackWise і StackPower: ніколи не розривайте обидва кабелі StackWise одночасно при заміні одного учасника в кільці з 3+ комутаторів — вимкніть несправне шасі, від’єднайте два його кабелі StackWise і тимчасово замкніть розрив 1м/3м кабелем `STACK-T1` (для 3+ учасників обійдіть вилучене шасі, щоб решта лишалась у замкненому кільці), встановіть знеструмлений блок RMA, відновіть обидва кабелі кільця для замикання петлі й лише тоді подайте живлення.',
        'Передумови та попередження про операційний ризик: `software auto-upgrade enable` працює лише в режимі Install і за наявності >=1.5 GB вільної flash-пам’яті; якщо запчастина прибуде з надто старим ROMMON або образом Bundle `.bin`, auto-upgrade може зависнути в `V-Mismatch` чи викликати каскадне перезавантаження при випадковому ввімкненні неналаштованого вузла з `switch 1 priority 15`. У StackPower ніколи не замикайте понад 4 комутатори в одне кільце живлення, не вставляйте силоміць роз’єм `CAB-SPWR` догори ногами й не підключайте `C9300X` до зірки `XPS-2200`.',
        'Детермінований відкат (rollback): зберігайте резервну копію поточної конфігурації несправного блока (`flash:stack-backup.cfg`) і перед підключенням запчастини переконайтеся, що `show switch` показує цільовий слот у стані `Provisioned`. Якщо запчастина потрапляє в `Lic-Mismatch` або порушує StackPower, негайно вимкніть живлення нового блока, відновіть обхідний кабель кільця StackWise для повернення вцілілих учасників у стан `Full` та ізолюйте його роз’єми живлення (`standalone`), виправляючи ліцензію/образ автономно.'
      ],
      cliTitles: [
        'Auto-Upgrade на Catalyst 9300, підготовка RMA та пули StackPower',
        'Перевірка приєднання RMA-учасника, рівня ліцензії та бюджету StackPower'
      ],
      expected:
        'Simulated evidence: `show switch` відображає перехід Member 3 `V-Mismatch -> Syncing -> Ready` під дією `software auto-upgrade enable`; `show stack-power detail` показує `PowerPool-A` у режимі `Mode: Redundant` щонайбільше з 4 учасниками (`Status: Ring`) і нуль аварій скидання навантаження PoE у `show power inline`.',
      comparisonTable: {
        title: 'Режими роботи StackPower та апаратні межі ізоляції (C9300)',
        headers: ['Режим / Топологія', 'Розрахунок корисної потужності', 'Макс. комутаторів', 'Поведінка при відмові та застереження'],
        rows: [
          ['Power-Share (`default`)', 'Сума всіх активних БЖ у кільці', '4 комутатори (кільце)', 'Немає виділеного резерву; скидає найменш пріоритетне PoE, якщо лишок БЖ < попиту'],
          ['Redundant (`mode redundant`)', 'Сума БЖ мінус найбільший один БЖ', '4 комутатори (кільце)', 'Втрата БЖ N+1 поглинається без збоїв; після відмови переходить у режим Share'],
          ['Два 4-вузлові кільця (стек 8 ш.)', 'Два ізольовані 4-вузлові пули живлення', '4 + 4 комутатори', 'Обов’язково для стеків C9300 на 5–8 учасників без XPS; запобігає перевантаженню'],
          ['Standalone (`standalone`)', 'Лише локальні внутрішні БЖ шасі', '1 комутатор', 'Адміністративно вимикає задні порти StackPower; ізолює XP/битий кабель або змішаний SKU'],
          ['XPS-2200 Star (`legacy C9300`)', 'Спільне зіркоподібне резервування', 'До 9 (C9300)', 'НЕ підтримується на C9300X або C9300L; прибирайте лінки XP/XPS при оновленні до C9300X']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Змінний C9300 застряг у стані `Lic-Mismatch` або приєднується як Member 5 із неналаштованими портами після RMA-заміни',
          causes: [
            'Змінний комутатор завантажився з `network-essentials`, тоді як активний стек працює на `network-advantage`, чого `software auto-upgrade` не може узгодити.',
            'Змінний комутатор увімкнули без автономного `switch 1 renumber 3`, поки Member 3 ще був зарезервований або інший слот уже утримував ID 1.'
          ],
          resolution: [
            'Підключіться консоллю до ізольованої заміни (від’єднаної від стеку), виконайте `license boot level network-advantage addon dna-advantage`, збережіть і перезавантажте автономно, перевіривши `show license summary`.',
            'Якщо він увійшов під хибним номером 5, знеструмте його, приберіть `no switch 5 provision` на Active, перенумеруйте заміну (`switch 5 renumber 3`), збережіть, вимкніть живлення, підключіть кабелі й увімкніть.'
          ]
        },
        {
          symptom: 'StackPower скидає точки Wi-Fi та реєструє `SPWR-3-POWER_BUDGET_WARNING` на 8-комутаторному стеку C9300',
          causes: [
            'Усі 8 комутаторів з’єднали в один ланцюг/кільце StackPower, перевищивши ліміт у 4 комутатори на кільце або підмішавши несумісний лінк XP/XPS.',
            'Один кабель `CAB-SPWR` підключили у зворотному напрямку або спрацював захист БЖ на одному шасі в режимі `Power-Share` без запасу N+1.'
          ],
          resolution: [
            'Перевірте `show stack-power detail` і `show stack-power budgeting`, щоб упевнитися, що кількість у кільці <=4 комутаторів на пул `stack-power stack`.',
            'Перекомутуйте 8-вузловий стек даних у два ізольовані 4-вузлові кільця StackPower (`1–4` у Pool A, `5–8` у Pool B), перевірте зелену/жовту орієнтацію кабелів і за достатньої потужності БЖ увімкніть `mode redundant`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які розбіжності `software auto-upgrade enable` усуває автоматично під час RMA-заміни Catalyst 9300, а які все одно блокують приєднання учасника?',
          a: '`software auto-upgrade enable` автоматично вирішує розбіжність версій IOS-XE (`V-Mismatch`), коли активний стек працює в режимі Install (`packages.conf`), а новий вузол має достатньо вільної flash-пам’яті (~1.5 GB) та сумісний ROMMON. Він НЕ МОЖЕ виправити невідповідність рівня Smart License (`Lic-Mismatch`: Essentials проти Advantage), різні шаблони `sdm prefer` або несумісні апаратні SKU (наприклад, C9300L чи -UB у стандартному стеку C9300).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому 8-комутаторний стек даних Catalyst 9300 має розділяти StackPower на два окремі 4-вузлові пули (або ізолювати кабелі XP) і як режим `Redundant` захищає PoE?',
          a: 'Хоча кільця даних StackWise масштабуються до 8 комутаторів, одне кільце StackPower підтримує щонайбільше 4 комутатори через обмеження струму шини постійного струму (`C9300X` також припиняє підтримку зірки `XPS-2200`). Налаштування двох окремих 4-вузлових кілець StackPower запобігає каскадним збоям кільця й ізолює домени живлення. Параметр `mode redundant` утримує в резерві потужність найбільшого одного БЖ, тож втрата будь-якого БЖ плавно переводить пул у режим розподілу без вимкнення PoE.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо підготувати змінний C9300 із `write memory`, залишивши типовий `switch 1`, а потім підключити його до стеку, де Switch 1 уже Active?',
          a: 'Active-комутатор виявляє колізію номера слота на Member 1, відмовляється перезаписувати живий Switch 1 і призначає новачку найнижчий вільний ID (наприклад, Switch 4 або 5) — залишаючи початково зарезервовані інтерфейси `Gi3/0/*` неактивними, тоді як порти заміни лишаються неналаштованими. Завжди виконуйте попередню перенумерацію автономно (`switch 1 renumber 3`), зберігайте і знеструмлюйте перед підключенням кабелів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно замінити згорілий Switch 2 у живому 4-вузловому стеку Catalyst 9300, не розриваючи кільце для комутаторів 1, 3 і 4?',
          a: 'Спочатку підтвердьте, що Switch 1 є Active, а Switch 3 або 4 тримає Standby (`show switch`), і переконайтеся, що Switch 2 знеструмлений. Від’єднуючи два кабелі `STACK-T1` від Switch 2, негайно з’єднайте Switch 1 напряму зі Switch 3 запасним кабелем (залишаючи решту 3 комутаторів у замкненому кільці або щонайменше зберігаючи один безперервний шлях перед розмиканням другого) до ввімкнення підготовленої заміни та повторного замикання петлі.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Введення підготовленого RMA Catalyst 9300 та перевірка резервованого пулу StackPower',
        objectives: [
          'Налаштувати `software auto-upgrade enable` та `switch X provision` у 3-вузловому стеку.',
          'Перевірити резервування бюджету StackPower `mode redundant` і безпечну ізоляцію вузла через `standalone`.'
        ],
        steps: [
          'Переконайтеся, що `show install summary` підтверджує режим Install, а `show switch` показує слот 3 у стані Provisioned.',
          'Увімкніть `software auto-upgrade enable` та налаштуйте `stack-power stack Pool-A` із `mode redundant`.',
          'Підготуйте змінний учасник на стенді (`license boot level`, `switch 1 renumber 3`, `write memory`), знеструмте, підключіть обидва лінки `STACK-T1` та `CAB-SPWR` і подайте живлення.',
          'Спостерігайте в `show switch detail` та `show stack-power budgeting`, щоб переконатися, що Member 3 приєднується у стані `Ready`, а зарезервована ємність відповідає потужності найбільшого БЖ.'
        ]
      }
    },
    {
      title: 'Cykl życia członka StackWise, wymiana RMA i mechanika StackPower',
      designBrief:
        'Przeprowadzaj bezproblemowe wymiany RMA przełączników Catalyst 9300 z wykorzystaniem provisioningu slotów, wyrównania auto-upgrade, zgodności licencji/SDM oraz bezpiecznej izolacji pul StackPower Share/Redundant.',
      overview:
        'Wymiany sprzętu w szafach dostępowych często przeciągają się w oknach serwisowych, gdy zamiennik RMA Catalyst 9300 dociera z niezgodną wersją IOS-XE, złą licencją Network Essentials zamiast Network Advantage, brakiem provisioningu slotu lub błędnie podpiętymi kablami StackPower. Opanowanie procesu przygotowania RMA na stole testowym wraz z limitami pierścienia StackPower (maks. 4 przełączniki, tryb Share vs Redundant N+1 oraz zasady izolacji kabli XP/XPS) gwarantuje czyste dołączenie członka bez odcinania zasilania PoE urządzeń końcowych.',
      keyConcepts: [
        {
          term: 'Wstępna rezerwacja slotu (`switch X provision <PID>`)',
          detail:
            'Utrzymywanie `switch 3 provision C9300-48P` w bieżącej konfiguracji Active zachowuje wszystkie definicje portów `Gi3/0/*`, gdy członek 3 jest wyłączony. Gdy zimny zamiennik zostanie wcześniej przenumerowany offline (`switch 1 renumber 3` + `write memory` lub dołączenie do wolnego slotu) z identycznym PID, Active automatycznie wypycha całą konfigurację interfejsów natychmiast po dołączeniu.'
        },
        {
          term: 'Automatyczna aktualizacja oprogramowania (`software auto-upgrade enable`)',
          detail:
            'Gdy stos pracuje w trybie Install (`packages.conf`) i globalnie włączono `software auto-upgrade enable`, przełącznik Active automatycznie wykrywa `V-Mismatch` na dołączającym członku, kopiuje działające pliki `.pkg` z pamięci flash Active, aktualizuje nowego członka i restartuje go do stosu.'
        },
        {
          term: 'Błędy wersji (`V-Mismatch`), licencji (`Lic-Mismatch`) i SDM',
          detail:
            'Auto-upgrade rozwiązuje automatycznie niezgodności wersji IOS-XE w zgodnych granicach Install pod warunkiem posiadania przez nowy przełącznik wystarczającej ilości wolnej pamięci flash (`~1.5 GB`) oraz zgodnego ROMMON. Jednak `software auto-upgrade` NIE NAPRAWI rozbieżności poziomu Smart Licensing (`network-essentials` vs `network-advantage`) ani niezgodnych szablonów `sdm prefer` — te wymagają ręcznego wyrównania na zamienniku przed dołączeniem.'
        },
        {
          term: 'Pule StackPower Share vs Redundant N+1',
          detail:
            'Przełączniki Catalyst 9300/9300X obsługują tylne łączenie zasilania StackPower (`CAB-SPWR-30CM`/`150CM`, maks. 4 przełączniki na pierścień). Tryb Power-Share (domyślny) sumuje wszystkie zasilacze w jedną pulę maksymalizującą budżet PoE; tryb Redundant (`mode redundant`) rezerwuje moc pojedynczego największego zasilacza jako zapas N+1, dzięki czemu utrata jednego zasilacza nigdy nie rozłącza telefonów ani punktów AP PoE.'
        },
        {
          term: 'Limity pul StackPower oraz izolacja kabli XP/XPS',
          detail:
            '8-przełącznikowy stos danych C9300 MUSI zostać podzielony na dwie niezależne 4-przełącznikowe pule StackPower (`stack-power stack Pool-A` / `Pool-B`), przy czym `C9300L` nie wspiera StackPower w ogóle, a `C9300X` NIE wspiera starszych ekspanderów gwiazdowych `XPS-2200` (`XP`). Ponadto kable `CAB-SPWR` są kodowane kierunkowo (zielona opaska ściśle do przełącznika; żółta opaska do sąsiedniego przełącznika lub XPS); mieszanie niezgodnych stosów zasilania lub wadliwe kable XP/XPS wymagają izolacji przez `stack-power switch <id>` -> `standalone`.'
        }
      ],
      architectureDetails: [
        'Sekwencja przygotowania wstępnego RMA: przed montażem zapasowego C9300 w szafie uruchom go samodzielnie na stole z konsolą, aby zweryfikować dokładny PID (`show inventory`), wyczyść stare konfiguracje (`write erase` + `delete flash:vlan.dat`), ustaw poziom licencji (`license boot level network-advantage addon dna-advantage`), sprawdź tryb Install (`packages.conf`), ustaw `switch <current> renumber <target_slot>` i priorytet, wykonaj `write memory` i WYŁĄCZ zasilanie przed wpięciem kabli do żywego stosu.',
        'Fizyczne podpinanie StackWise i StackPower: nigdy nie rozpinaj obu kabli StackWise naraz przy wymianie jednego członka w pierścieniu 3+ przełączników — wyłącz uszkodzoną obudowę, odłącz jej dwa kable StackWise, mostkując tymczasowo przerwę kablem `STACK-T1` 1m/3m w razie potrzeby (dla 3+ członków omiń wyjmowaną obudowę, aby pozostałe działały w zamkniętym pierścieniu), wstaw wyłączony zamiennik RMA, przywróć oba kable pierścienia, aby zamknąć pętlę, a następnie podaj zasilanie.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: `software auto-upgrade enable` działa wyłącznie w trybie Install i przy >=1.5 GB wolnej pamięci flash; jeśli zamiennik dotrze ze zbyt starym ROMMON lub obrazem Bundle `.bin`, auto-upgrade może zawisnąć w `V-Mismatch` albo wywołać kaskadowy restart przy przypadkowym włączeniu nieskonfigurowanego przełącznika z `switch 1 priority 15`. W StackPower nigdy nie łącz więcej niż 4 przełączników w jeden pierścień zasilania, nie wciskaj na siłę złącza `CAB-SPWR` odwrotnie i nigdy nie wpinaj `C9300X` w gwiazdę `XPS-2200`.',
        'Deterministyczny rollback: zachowaj kopię bieżącej konfiguracji uszkodzonej jednostki (`flash:stack-backup.cfg`) i upewnij się, że `show switch` wskazuje docelowy slot w stanie `Provisioned` przed podłączeniem zamiennika. Jeśli zamiennik wejdzie w `Lic-Mismatch` lub zakłóci StackPower, natychmiast odłącz zasilanie nowej jednostki, przywróć kabel obejściowy pierścienia StackWise, aby ocalałe jednostki wróciły do `Full`, oraz odizoluj jej porty zasilania (`standalone`), poprawiając licencję/obraz offline.'
      ],
      cliTitles: [
        'Auto-Upgrade Catalyst 9300, przygotowanie RMA i pule StackPower',
        'Weryfikacja dołączenia członka RMA, poziomu licencji i budżetu StackPower'
      ],
      expected:
        'Simulated evidence: `show switch` pokazuje przejście Member 3 `V-Mismatch -> Syncing -> Ready` dzięki `software auto-upgrade enable`; `show stack-power detail` wykazuje `PowerPool-A` w trybie `Mode: Redundant` z maks. 4 członkami (`Status: Ring`) oraz zero alarmów zrzucania obciążenia PoE w `show power inline`.',
      comparisonTable: {
        title: 'Tryby pracy StackPower i sprzętowe granice izolacji (C9300)',
        headers: ['Tryb / Topologia', 'Wyliczenie użytecznej mocy', 'Maks. przełączników', 'Zachowanie przy awarii i zastrzeżenia'],
        rows: [
          ['Power-Share (`default`)', 'Suma wszystkich aktywnych zasilaczy w pierścieniu', '4 przełączniki (pierścień)', 'Brak dedykowanej rezerwy; zrzuca PoE o najniższym priorytecie przy deficycie'],
          ['Redundant (`mode redundant`)', 'Suma zasilaczy minus największy pojedynczy zasilacz', '4 przełączniki (pierścień)', 'Utrata zasilacza N+1 przejmowana płynnie; po awarii przechodzi w tryb Share'],
          ['Podwójne pierścienie po 4 (stos 8 szt.)', 'Dwie odizolowane 4-przełącznikowe pule zasilania', '4 + 4 przełączniki', 'Obowiązkowe dla stosów C9300 na 5–8 członków bez XPS; zapobiega przeciążeniu'],
          ['Standalone (`standalone`)', 'Wyłącznie lokalne zasilacze wewnętrzne obudowy', '1 przełącznik', 'Administracyjnie wyłącza tylne porty StackPower; izoluje XP/wadliwy kabel lub inny SKU'],
          ['XPS-2200 Star (`legacy C9300`)', 'Wspólny ekspander zapasowy w gwieździe', 'Do 9 (C9300)', 'NIE wspierane na C9300X ani C9300L; wycofaj łącza XP/XPS przy migracji na C9300X']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zamienny C9300 utknął w stanie `Lic-Mismatch` albo dołączył jako Member 5 z nieskonfigurowanymi portami po wymianie RMA',
          causes: [
            'Zamienny przełącznik uruchomił się z `network-essentials`, podczas gdy aktywny stos działa na `network-advantage`, czego `software auto-upgrade` nie potrafi uzgodnić.',
            'Zamiennik włączono bez wykonania offline `switch 1 renumber 3`, gdy Member 3 był nadal zarezerwowany lub inny slot posiadał już ID 1.'
          ],
          resolution: [
            'Podłącz konsolę do odizolowanej jednostki zamiennej (odłączonej od stosu), uruchom `license boot level network-advantage addon dna-advantage`, zapisz i zrestartuj samodzielnie, sprawdzając `show license summary`.',
            'Jeśli dołączył pod błędnym numerem 5, odłącz zasilanie, usuń `no switch 5 provision` na Active, przenumeruj zamiennik (`switch 5 renumber 3`), zapisz, wyłącz, podepnij kable i uruchom ponownie.'
          ]
        },
        {
          symptom: 'StackPower odłącza punkty Wi-Fi AP i loguje `SPWR-3-POWER_BUDGET_WARNING` w 8-przełącznikowym stosie C9300',
          causes: [
            'Wszystkie 8 przełączników spięto w jeden łańcuch/pierścień StackPower, przekraczając limit 4 przełączników na pierścień lub mieszając niezgodne łącze XP/XPS.',
            'Jeden kabel `CAB-SPWR` wpięto odwrotnie lub zadziałało zabezpieczenie zasilacza w trybie `Power-Share` bez zapasu N+1.'
          ],
          resolution: [
            'Sprawdź `show stack-power detail` oraz `show stack-power budgeting`, potwierdzając liczbę <=4 przełączników w każdej puli `stack-power stack`.',
            'Przepnij 8-przełącznikowy stos danych na dwa odizolowane 4-przełącznikowe pierścienie StackPower (`1–4` w Pool A, `5–8` w Pool B), zweryfikuj zielone/żółte końcówki kabli i włącz `mode redundant`, gdzie pozwala budżet zasilaczy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Które niezgodności `software auto-upgrade enable` naprawia automatycznie podczas wymiany RMA Catalyst 9300, a które nadal blokują dołączenie członka?',
          a: '`software auto-upgrade enable` automatycznie usuwa niezgodności wersji IOS-XE (`V-Mismatch`), gdy aktywny stos działa w trybie Install (`packages.conf`), a dołączająca jednostka ma wystarczająco wolnego miejsca flash (~1.5 GB) oraz kompatybilny ROMMON. NIE NAPRAWI jednak rozbieżności poziomu Smart License (`Lic-Mismatch`: Essentials vs Advantage), niezgodnych szablonów `sdm prefer` ani niekompatybilnych SKU sprzętowych (np. C9300L lub -UB wpiętych w standardowy stos C9300).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego 8-przełącznikowy stos danych Catalyst 9300 musi dzielić StackPower na dwie osobne 4-przełącznikowe pule (lub izolować kable XP) i jak tryb `Redundant` chroni PoE?',
          a: 'Podczas gdy pierścienie danych StackWise skalują się do 8 przełączników, pojedynczy pierścień StackPower obsługuje maksymalnie 4 przełączniki z uwagi na limity prądowe szyny DC (`C9300X` dodatkowo rezygnuje ze wsparcia starszych gwiazd `XPS-2200`). Utworzenie dwóch oddzielnych 4-przełącznikowych pierścieni StackPower zapobiega rozległym usterkom pierścienia i izoluje domeny zasilania. Ustawienie `mode redundant` rezerwuje moc największego pojedynczego zasilacza, więc utrata dowolnego PSU płynnie przełącza pulę w tryb dzielenia bez zrzucania PoE.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, jeśli przygotujesz zamiennik C9300 poleceniem `write memory`, zostawiając domyślne `switch 1`, a następnie podepniesz go do stosu, w którym Switch 1 jest już Active?',
          a: 'Przełącznik Active wykrywa kolizję numeru slotu na Member 1, odmawia nadpisania działającego Switch 1 i przydziela nowej jednostce najniższy wolny numer (np. Switch 4 lub 5) — zostawiając oryginalne zarezerwowane interfejsy `Gi3/0/*` nieaktywne, podczas gdy porty zamiennika są nieskonfigurowane. Zawsze przenumeruj zapas offline (`switch 1 renumber 3`), zapisz i wyłącz przed okablowaniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie wymienić uszkodzony Switch 2 z działającego 4-członkowego stosu Catalyst 9300 bez przerywania pierścienia dla przełączników 1, 3 i 4?',
          a: 'Najpierw potwierdź, że Switch 1 jest Active, a Switch 3 lub 4 pełni rolę Standby (`show switch`), oraz upewnij się, że Switch 2 jest odłączony od zasilania. Odpinając dwa kable `STACK-T1` ze Switch 2, natychmiast połącz Switch 1 bezpośrednio ze Switch 3 kablem zapasowym (utrzymując pozostałe 3 przełączniki w zamkniętym pierścieniu lub co najmniej jedną ciągłą ścieżkę przed rozpięciem drugiej), zanim uruchomisz przygotowany zamiennik i ponownie zamkniesz pętlę.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dołączenie przygotowanego zamiennika RMA Catalyst 9300 i walidacja puli StackPower Redundant',
        objectives: [
          'Skonfigurować `software auto-upgrade enable` oraz `switch X provision` w 3-członkowym stosie.',
          'Zweryfikować rezerwację budżetu StackPower `mode redundant` oraz bezpieczną izolację członka trybem `standalone`.'
        ],
        steps: [
          'Potwierdź przez `show install summary` tryb Install oraz przez `show switch` obecność slotu 3 w stanie Provisioned.',
          'Włącz `software auto-upgrade enable` i skonfiguruj `stack-power stack Pool-A` z `mode redundant`.',
          'Przygotuj jednostkę zamienną na stole (`license boot level`, `switch 1 renumber 3`, `write memory`), wyłącz ją, podepnij oba łącza `STACK-T1` i `CAB-SPWR`, a następnie włącz zasilanie.',
          'Obserwuj `show switch detail` i `show stack-power budgeting`, weryfikując dołączenie Member 3 jako `Ready` i rezerwację pojemności równą mocy największego zasilacza.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. c9k-ha-svl-c9500-48y4c-blueprint
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ha-svl-c9500-48y4c-blueprint',
    {
      "title": "Експертний архітектурний план 2x C9500-48Y4C StackWise Virtual (Blueprint)",
      "designBrief": "Спроєктуйте виробниче зведене ядро 2x C9500-48Y4C StackWise Virtual із диверсифікацією ядер/портів UADP 3.0, захистом IPC на VLAN 4094, подвійним Fast Hello + ePAgP DAD і розрахунком MEC.",
      "overview": "Catalyst 9500-48Y4C (48x 25G SFP28 + 4x 100G QSFP28 на базі UADP 3.0) є робочою конячкою кампусного розподілу та зведеного ядра корпоративних мереж. Перетворення двох автономних шасі C9500-48Y4C на детерміновану пару StackWise Virtual (SVL) вимагає точного знання апаратури: урахування прив’язки ядер ASIC UADP 3.0 за апаратними ревізіями, виключення заборонених трансиверів і breakout-інтерфейсів, захисту зарезервоного VLAN 4094, поєднання подвійних прямих портів Fast Hello DAD з опційним низхідним ePAgP DAD і розрахунку SVL для транзиту orphan проти локального пересилання MEC.",
      "keyConcepts": [
        {
          "term": "Прив’язка портів UADP 3.0 та апаратних ревізій на C9500-48Y4C",
          "detail": "C9500-48Y4C використовує один ASIC UADP 3.0 із двома ядрами пересилання (`Core 0` та `Core 1`). На апаратній версії HW < 4 (`show module`) порти QSFP28 `Hu1/0/49–50` ділять `Core 1` із портами SFP28 `1–24`, а `Hu1/0/51–52` ділять `Core 0` із портами `25–48` — що робить пару `Hu1/0/49` + `Hu1/0/51` справжнім резервуванням двох ядер для SVL. На HW >= 4 усі чотири 100G-порти (`49–52`) прив’язані до `Core 0` (даунлінки `33–48`), тож диверсифікація спирається на окремі оптичні клітки та дві кабельні траси."
        },
        {
          "term": "Суворі винятки інтерфейсів та оптики SVL",
          "detail": "SVL підтримує до 8 портів однакової швидкості (`10G/25G/40G/100G`) у `stackwise-virtual link 1`. Catalyst 9500 SVL суворо забороняє інтерфейси `1G`, breakout-порти `4x10G` / `4x25G`, змішування різних швидкостей в одному пучку SVL та мідні трансивери `SFP-10G-T-X` як для SVL, так і для DAD."
        },
        {
          "term": "Глобальне резервування VLAN 4094 під IPC",
          "detail": "Моделі Catalyst 9500 SVL, окрім серії 9500X (зокрема C9500-48Y4C), внутрішньо резервують глобальний VLAN `4094` для міжшасійного службового трафіку IPC (обміну домену `stackwise-virtual`). Призначення `vlan 4094` під дані користувачів, native-транк чи транзит VRF зриває встановлення SVL або пошкоджує IPC."
        },
        {
          "term": "Подвійний прямий Fast Hello DAD + захист низхідного ePAgP",
          "detail": "Розгортайте два виділені прямі порти `25G` (або `10G`) Fast Hello DAD (`stackwise-virtual dual-active-detection`) фізично рознесеними трасами — ніколи не через проміжні L2-комутатори та ніколи не через BFD. За потреби поєднуйте з Enhanced PAgP (`dual-active detection pagp trust`) на низхідному MEC Cisco Catalyst 9300 у режимі `mode desirable non-silent`."
        },
        {
          "term": "Перевага локального пересилання проти розрахунку транзиту orphan",
          "detail": "При підключенні стеків доступу C9300 через подвійний LACP MEC UADP 3.0 пересилає вхідні пакети через локальні порти шасі за першої можливості (майже нульове стале завантаження SVL). Смугу SVL (`2x 100G = 200G`) споживають IPC керування, BUM-флуд, одиночні orphan-сервери/міжмережеві екрани та 100% асиметричний перетік при втраті аплінків шасі — отже, `2x 100G` (200G) чисто покриває попит одного шасі до `8x 25G` (200G) для orphan або аварійного перемикання."
        }
      ],
      "architectureDetails": [
        "Рекомендований план портів C9500-48Y4C (Blueprint): зарезервуйте `Hu1/0/49` і `Hu1/0/51` (плюс після злиття `Hu2/0/49` і `Hu2/0/51` — попередньо налаштовуються локально як `1/0/*` до перенумерації й перезавантаження Chassis B!) під `2x 100G` SVL (`stackwise-virtual link 1`, залишаючи `50` і `52` під 100G-аплінки на spine/WAN або подальше розширення SVL); виділіть `Twe1/0/47–48` і `Twe2/0/47–48` (`1/0/47–48` до перезавантаження) під 2x прямих Fast Hello DAD різними оптичними кабель-каналами; симетрично розподіляйте плечі MEC доступу між `Core 0` і `Core 1` (`Twe1/0/1` + `Twe2/0/1` для Stack 1 тощо).",
        "Початкова автономна підготовка проти фінальної логічної конфігурації SVL: з заводу ОБИДВА автономні шасі C9500-48Y4C є Switch `1` з локальними портами `1/0/*` (`Hu2/0/*` і `switch 2 priority 14` ще НЕ існують!). Виконуйте `switch 1 priority 15` (Chassis A) та `switch 1 priority 14` + `switch 1 renumber 2` (Chassis B) у режимі **Privileged EXEC (`#`)** — або дозвольте автоматичному вирішенню конфлікту перенумерувати Switch 2 з меншим пріоритетом при виявленні SVL (спричиняє одне додаткове перезавантаження). Домен SVL (`1–255`), лінки SVL і Fast Hello DAD задавайте на кожному автономному комутаторі через його **локальні інтерфейси `1/0/*`** (`stackwise-virtual`, `stackwise-virtual link` і `stackwise-virtual dual-active-detection` зберігаються у CONFD/ROMMON БД до `write memory` + `reload`), перезавантажте спочатку Chassis A (`Active`), потім Chassis B (`STANDBY HOT`), і ЛИШЕ після злиття налаштовуйте спільні `1/0/*` + `2/0/*` MEC/SVI.",
        "Вимоги до обладнання, ROMMON і платформи: обидва C9500-48Y4C ПОВИННІ мати ідентичний апаратний PID (`UADP 3.0`), ліцензію `Network Advantage` (команди SVL не розпізнаються на `Network Essentials`), однакову `IOS-XE 17.15.x` у режимі `INSTALL` (`packages.conf`, БЕЗ `boot manual`, валідований ROMMON `17.12.1r`), однакові `system mtu`/SDM-шаблон, `stack-mac persistent timer 0` (для ePAgP) і вільний глобальний `VLAN 4094`. Ніколи не використовуйте `1G`-порти, breakout `4x10G/4x25G`, образи `NPE`, різні швидкості чи мідні `SFP-10G-T-X` для SVL/DAD; пам’ятайте, що Fast Hello DAD зникає з `show running-config` після перезавантаження (перевіряйте через `show stackwise-virtual dual-active-detection`).",
        "Операційний ризик і детермінований відкат (rollback): видалення `stackwise-virtual` у майбутньому потребує холодного перезавантаження шасі для повернення нумерації портів `2/0/*` назад у `1/0/*`. Завжди архівуйте автономні еталони (`copy running-config flash:pre-svl-chassis-a.cfg` / `b.cfg`) і перевіряйте перемикання SVL + DAD в ізольованому тестовому VLAN до міграції робочих стеків C9300. Для відкату щойно доданого третього лінка SVL із помилками CRC спершу вимкніть цей порт (`shutdown`), упевніться, що `show stackwise-virtual link` тримає два лінки `Up`, і чисто видаліть `stackwise-virtual link 1`."
      ],
      "cliTitles": [
        "A. Chassis A до формування SVL (автономний кандидат в Active)",
        "B. Chassis B до формування SVL (автономний кандидат у Standby)",
        "C. Передумови первинного формування й послідовність холодного перезавантаження",
        "D. Пост-міграційна перевірка Active і Standby",
        "E. Фінальна об’єднана логічна конфігурація (2/0/* + низхідний MEC і SVI)",
        "F. Обслуговування, Recovery Mode та детермінований відкат до standalone"
      ],
      "expected": "Simulated evidence: до формування `show stackwise-virtual` підтверджує параметри CONFD перед `write memory` та поетапним холодним `reload` (спершу Chassis A, потім Chassis B). Після злиття `show redundancy states` підтверджує `ACTIVE` / `STANDBY HOT`, `show stackwise-virtual link` виводить `Hu1/0/49`, `Hu1/0/51`, `Hu2/0/49` та `Hu2/0/51` у `Link Status: Up` / `Protocol Status: Up`, `show stackwise-virtual dual-active-detection` показує обидва `Twe1/0/47–48` і `Twe2/0/47–48` `Up` (попри відсутність рядків DAD у running-config), а `show vlan id 4094` не виявляє конфліктів даних.",
      "comparisonTable": {
        "title": "Матриця життєвого циклу SVL і розподілу інтерфейсів на C9500-48Y4C",
        "headers": [
          "Етап / Функція",
          "Порти / Синтаксис",
          "Оптика / Швидкість / Правило",
          "Обов’язкова передумова або обмеження"
        ],
        "rows": [
          [
            "Підготовка Chassis A",
            "`switch 1 priority 15` (EXEC) + `Hu1/0/49,51`",
            "Локальні `1/0/*` + `write memory`",
            "IOS-XE 17.15 `INSTALL`, `Network Advantage`, ROMMON `17.12.1r`, вільний `VLAN 4094`"
          ],
          [
            "Підготовка Chassis B",
            "`switch 1 priority 14` + `switch 1 renumber 2`",
            "До `reload` ВСЕ ЩЕ `1/0/*`!",
            "Або авто-вирішення конфлікту (`+1` перезавантаження) до появи `2/0/*`"
          ],
          [
            "Пучок SVL (`link 1`)",
            "`Hu1/0/49,51` <-> `Hu2/0/49,51` (2x–8x 100G)",
            "100GBASE-SR4/LR4/DAC однакової швидкості",
            "Без `1G`, breakout, `SFP-10G-T-X`, різних швидкостей; 2 ядра (`HW < 4`)"
          ],
          [
            "Fast Hello DAD",
            "`Twe1/0/47–48` <-> `Twe2/0/47–48` (Direct P2P)",
            "Лише пряма оптика 25G/10G P2P",
            "Приховано в running-config після рестарту; звірте `show stackwise-virtual dual-active-detection`"
          ],
          [
            "Фінальний MEC та ePAgP",
            "`Po10` LACP (`1/0/1`+`2/0/1`) або Cisco `Po11` ePAgP",
            "`lacp rate normal` / `desirable non-silent`",
            "Налаштовуйте `2/0/*` ЛИШЕ після злиття; ePAgP вимагає `stack-mac persistent timer 0` і shut/no-shut"
          ]
        ]
      },
      "troubleshooting": [
        {
          "symptom": "Інженер вставляє `switch 2 priority 14` чи `interface HundredGigE2/0/49` на автономний Chassis B до формування SVL і отримує `% Invalid input detected`",
          "causes": [
            "Автономні C9500-48Y4C завантажуються як Switch `1` із локальними портами `1/0/*` (`2/0/*` не існує до злиття SVL або `switch 1 renumber 2` + `reload`).",
            "Команди `switch priority`/`renumber` виконувалися у `configure terminal` замість Privileged EXEC (`#`), або забули `write memory` перед `reload` (CONFD/ROMMON не зберігся)."
          ],
          "resolution": [
            "Виконайте `switch 1 priority 14` і `switch 1 renumber 2` у Privileged EXEC (`#`), задайте SVL/DAD на локальних `Hu1/0/*` та `Twe1/0/*`, перевірте `show stackwise-virtual`, зробіть `write memory` та холодне `reload`.",
            "Застосовуйте спільну конфігурацію `2/0/*` і `Po10` MEC ЛИШЕ після того, як Chassis A і Chassis B об’єдналися в `ACTIVE` + `STANDBY HOT` (`show switch`)."
          ]
        },
        {
          "symptom": "Один C9500-48Y4C не збирає лінки SVL після перезавантаження і пише `%STACKMGR-1-INCOMPATIBLE_CONFIG` або скидає лінк SVL",
          "causes": [
            "Конфігурація користувача або транка вже визначала `vlan 4094`, що спричинило колізію із внутрішнім IPC VLAN для SVL (або ліцензія `Network Essentials` не розпізнає команди SVL).",
            "Інженер налаштував SVL на порту breakout `4x25G` QSFP28, `1G` SFP чи мідному трансивері `SFP-10G-T-X`, або версії IOS-XE / SDM-шаблони не збігаються."
          ],
          "resolution": [
            "Виконайте `show vlan id 4094`, `show license summary` і `show running-config | include 4094`; перевірте `Network Advantage` та перенесіть будь-який користувацький/native VLAN з `4094`.",
            "Перевірте через `show interfaces status` і `show inventory`, що використовуються нативні оптичні/DAC трансивери 100G/25G/10G без режиму breakout (`no hw-module breakout`), збережіть та перезавантажте."
          ]
        },
        {
          "symptom": "Асиметричний трафік резервного копіювання від одиночних orphan-серверів на C9500-48Y4C втрачається на піку реплікації попри вільні лінки MEC",
          "causes": [
            "Orphan-сервери, підключені лише до Chassis 1, шлють 100+ Gbps до аплінків Chassis 2 через замалий лінк `1x 40G` або `1x 100G` SVL.",
            "Обидва лінки SVL були прокладені в одному каналі/типі оптики без перевірки черг `show stackwise-virtual bandwidth`."
          ],
          "resolution": [
            "Перевірте `show stackwise-virtual bandwidth` та `show interfaces Hu1/0/49 counters` на наявність tail-відкидань на SVL.",
            "Розширте SVL щонайменше до `2x 100G` (`Hu1/0/49` і `Hu1/0/51`) і перепідключіть високопродуктивні сервери як подвійні LACP MEC до Chassis 1 і Chassis 2, щоб локальне пересилання UADP 3.0 усунуло транзит через SVL."
          ]
        }
      ],
      "interviewQA": [
        {
          "q": "Чому вставка консолідованої конфігурації SVL із `switch 2 priority 14` та `Hu2/0/49` завершується помилкою на двох ненастроєних C9500-48Y4C і якою є правильна послідовність?",
          "a": "Обидва автономні C9500-48Y4C завантажуються як Switch `1` із локальними інтерфейсами `1/0/*` (`2/0/*` ще не існує до перезавантаження/злиття), а `switch priority`/`renumber` є командами Privileged EXEC, а не `(config)#`. До формування налаштовуйте `1/0/*` на обох Chassis A (`switch 1 priority 15`) і Chassis B (`switch 1 priority 14`, `switch 1 renumber 2`), записуйте CONFD/ROMMON через `write memory`, перезавантажуйте спершу Chassis A, потім Chassis B, і додавайте `2/0/*` MEC лише після `STANDBY HOT`.",
          "difficulty": "Principal"
        },
        {
          "q": "Чому архітектурний план Catalyst 9500-48Y4C глобально резервує VLAN 4094 і відхиляє `SFP-10G-T-X`, `1G` та breakout-порти для SVL?",
          "a": "На моделях Catalyst 9500, окрім 9500X, таких як C9500-48Y4C, SVL внутрішньо використовує VLAN 4094 як виділений міжшасійний канал керування IPC — будь-яка конфігурація користувацького VLAN 4094 спричиняє колізії площини керування. Апаратна реалізація та IOS-XE SVL вимагають `Network Advantage`, нативних портів 10G/25G/40G/100G і виключають `1G`, breakout-канали, `NPE`-образи та мідні `SFP-10G-T-X` через затримки та сигналізацію PHY.",
          "difficulty": "Principal"
        },
        {
          "q": "Чому на C9500-48Y4C апаратні версії < 4 надають перевагу парі `Hu1/0/49` + `Hu1/0/51` для лінків SVL і що змінюється на версії >= 4?",
          "a": "Перевірте `show module`: на HW версій < 4 порти `49–50` підключені до `Core 1` UADP 3.0 (розділяючи долю з портами SFP28 `1–24`), тоді як `51–52` підключені до `Core 0` (порти `25–48`), тож `49 + 51` забезпечує диверсифікацію двох ядер ASIC. На HW версій >= 4 усі чотири 100G-порти `49–52` прив’язані до `Core 0` (з портами `33–48`), переносячи фокус на окремі клітки QSFP28 і дві траси темного волокна.",
          "difficulty": "Principal"
        },
        {
          "q": "Чому команди `stackwise-virtual` і `dual-active-detection` поводяться по-різному у `show running-config` до і після `reload`?",
          "a": "Спочатку домен і лінки SVL зберігаються в базі конфігурації CONFD і НЕ відображаються в активному `IOSd running-config`, доки не виконано `write memory` (оновлює змінні ROMMON на не-9500X C9500-48Y4C) та `reload`. Після перезавантаження `stackwise-virtual link` з’являється на інтерфейсах, але `stackwise-virtual dual-active-detection` за задумом Cisco залишається прихованим у running-config і перевіряється через `show stackwise-virtual dual-active-detection`.",
          "difficulty": "Principal"
        },
        {
          "q": "Якщо всі низхідні стеки доступу C9300 підключені через LACP MEC (`mode active`), а не PAgP (`mode desirable`), як захистити C9500-48Y4C SVL від split-brain в одному каналі?",
          "a": "Оскільки ePAgP DAD працює лише поверх Cisco PAgP (`desirable` із `stack-mac persistent timer 0`), топології виключно з LACP не можуть використовувати ePAgP DAD, а BFD не підтримується для Catalyst 9000 SVL DAD. Ви ПОВИННІ розгорнути щонайменше два (до чотирьох) виділені прямі порти Fast Hello DAD Ethernet (`stackwise-virtual dual-active-detection`), прокладені фізично різними оптичними трасами або патч-каналами.",
          "difficulty": "Principal"
        }
      ],
      "labExercise": {
        "title": "Лабораторна робота: Введення в експлуатацію 2x C9500-48Y4C SVL з окремими етапами до і після злиття",
        "objectives": [
          "Перевірити апаратну ревізію, режим Install, Network Advantage, ROMMON і чистий VLAN 4094 до формування.",
          "Виконати автономну конфігурацію на `1/0/*`, поетапне холодне перезавантаження, пост-міграційну перевірку та логічний MEC `2/0/*`."
        ],
        "steps": [
          "Підтвердьте на обох автономних C9500-48Y4C ідентичну IOS-XE 17.15 Install, Network Advantage, SDM/MTU, ROMMON `17.12.1r`, відсутність VLAN 4094 та збережіть `flash:pre-svl-chassis-a/b.cfg`.",
          "В автономному Privileged EXEC виконайте `switch 1 priority 15` на Chassis A та `switch 1 priority 14` + `switch 1 renumber 2` на Chassis B; задайте `stackwise-virtual domain 30`, SVL `Hu1/0/49,51` і DAD `Twe1/0/47–48` локально через `1/0/*` на КОЖНОМУ комутаторі, звірте CONFD (`show stackwise-virtual`) і виконайте `write memory`.",
          "Перезавантажте спочатку Chassis A (`Active`), перевірте патчі та перезавантажте Chassis B (`STANDBY HOT`); перевірте `show switch`, `show stackwise-virtual link` (`1/0/*` та `2/0/*`) і `show stackwise-virtual dual-active-detection`.",
          "Застосуйте спільний LACP MEC `Port-channel10` (`Twe1/0/1` + `Twe2/0/1`), перевірте втрату одного лінка SVL (`shutdown` `Hu1/0/49`: нуль перемикань SSO), а потім втрату всіх лінків SVL (чистий Recovery Mode на Switch 1 через Fast Hello DAD)."
        ]
      }
    },
    {
      "title": "Ekspercki blueprint 2x C9500-48Y4C StackWise Virtual",
      "designBrief": "Zaprojektuj produkcyjny rdzeń skupiony 2x C9500-48Y4C StackWise Virtual z dywersyfikacją rdzeni/portów UADP 3.0, ochroną IPC w VLAN 4094, podwójnym Fast Hello + ePAgP DAD oraz wymiarowaniem MEC.",
      "overview": "Catalyst 9500-48Y4C (48x 25G SFP28 + 4x 100G QSFP28 oparty na układzie UADP 3.0) to podstawowa platforma dystrybucji kampusowej i rdzenia skupionego. Przekształcenie dwóch samodzielnych obudów C9500-48Y4C w deterministyczną parę StackWise Virtual (SVL) wymaga ścisłej znajomości sprzętu: mapowania rdzeni ASIC UADP 3.0 w zależności od rewizji sprzętowej, wykluczenia zakazanej optyki i portów breakout, ochrony zarezerwowanego VLAN 4094, połączenia dwóch bezpośrednich portów Fast Hello DAD z opcjonalnym ePAgP DAD w dół oraz wymiarowania SVL dla ruchu orphan vs przekazywania lokalnego MEC.",
      "keyConcepts": [
        {
          "term": "Mapowanie portów UADP 3.0 i rewizji sprzętowej na C9500-48Y4C",
          "detail": "C9500-48Y4C wykorzystuje jeden układ ASIC UADP 3.0 z dwoma rdzeniami przekazywania (`Core 0` i `Core 1`). W rewizjach HW < 4 (`show module`) porty QSFP28 `Hu1/0/49–50` współdzielą `Core 1` z portami SFP28 `1–24`, natomiast `Hu1/0/51–52` dzielą `Core 0` z portami `25–48` — dzięki czemu `Hu1/0/49` + `Hu1/0/51` dają prawdziwą dywersyfikację obu rdzeni SVL. W wersji HW >= 4 wszystkie cztery porty 100G (`49–52`) należą do `Core 0` (porty `33–48`), więc dywersyfikacja opiera się na osobnych klatkach optycznych i dwóch traktach światłowodowych."
        },
        {
          "term": "Ścisłe wykluczenia interfejsów i optyki SVL",
          "detail": "SVL obsługuje do 8 portów o jednolitej prędkości (`10G/25G/40G/100G`) w `stackwise-virtual link 1`. Catalyst 9500 SVL kategorycznie zabrania portów `1G`, portów breakout `4x10G` / `4x25G`, mieszania prędkości w wiązce SVL oraz miedzianych modułów `SFP-10G-T-X` zarówno dla SVL, jak i dla DAD."
        },
        {
          "term": "Globalna rezerwacja VLAN 4094 dla IPC",
          "detail": "Modele Catalyst 9500 SVL spoza linii 9500X (w tym C9500-48Y4C) wewnętrznie rezerwują globalny VLAN `4094` dla międzyobudowowego ruchu sterującego IPC (komunikacja domeny `stackwise-virtual`). Użycie `vlan 4094` do ruchu użytkowników, native trunku czy tranzytu VRF uniemożliwia zestawienie SVL lub uszkadza IPC."
        },
        {
          "term": "Podwójny bezpośredni Fast Hello DAD + ochrona ePAgP w dół",
          "detail": "Wdróż dwa dedykowane bezpośrednie porty `25G` (lub `10G`) Fast Hello DAD (`stackwise-virtual dual-active-detection`) na fizycznie rozdzielonych trasach — nigdy przez pośrednie przełączniki L2 i nigdy z użyciem BFD. Opcjonalnie połącz z Enhanced PAgP (`dual-active detection pagp trust`) na dolnym MEC Cisco Catalyst 9300 działającym w trybie `mode desirable non-silent`."
        },
        {
          "term": "Preferencja przekazywania lokalnego vs wymiarowanie tranzytu orphan",
          "detail": "Przy dwutorowych agregacjach LACP MEC ze stosów dostępowych C9300 układ UADP 3.0 przekazuje pakiety wejściowe lokalnymi portami tej samej obudowy zawsze, gdy są dostępne (prawie zerowe stałe obciążenie SVL). Pasmo SVL (`2x 100G = 200G`) zużywa IPC sterowania, zalewanie BUM, pojedynczo podpięte serwery/zapory orphan oraz 100% asymetrycznego przełączenia po utracie wszystkich uplinków jednej obudowy — dlatego `2x 100G` (200G) bezpiecznie pokrywa zapotrzebowanie pojedynczej obudowy do `8x 25G` (200G)."
        }
      ],
      "architectureDetails": [
        "Zalecany plan portów C9500-48Y4C (Blueprint): zarezerwuj `Hu1/0/49` i `Hu1/0/51` (oraz po scaleniu `Hu2/0/49` i `Hu2/0/51` — wstępnie konfigurowane lokalnie jako `1/0/*` przed przenumerowaniem i restartem Chassis B!) dla `2x 100G` SVL (`stackwise-virtual link 1`, zostawiając `50` i `52` pod uplinki 100G do spine/WAN lub rozbudowę SVL); przeznacz `Twe1/0/47–48` i `Twe2/0/47–48` (`1/0/47–48` przed restartem) na 2x bezpośredni Fast Hello DAD przez osobne peszle światłowodowe; rozkładaj nogi MEC dostępu symetrycznie pomiędzy `Core 0` i `Core 1` (`Twe1/0/1` + `Twe2/0/1` dla Stack 1 itd.).",
        "Sekwencja przed utworzeniem SVL vs konfiguracja logiczna po scaleniu: fabrycznie OBIE samodzielne obudowy C9500-48Y4C to Switch `1` z lokalnymi portami `1/0/*` (`Hu2/0/*` i `switch 2 priority 14` jeszcze NIE istnieją!). Wykonuj `switch 1 priority 15` (Chassis A) oraz `switch 1 priority 14` + `switch 1 renumber 2` (Chassis B) w trybie **Privileged EXEC (`#`)** — lub pozwól automatycznemu rozwiązywaniu konfliktów nadać numer 2 przełącznikowi o niższym priorytecie przy odkryciu SVL (dodatkowy restart). Domenę SVL (`1–255`), łącza SVL i Fast Hello DAD ustawiaj na każdym samodzielnym przełączniku przez jego **lokalne porty `1/0/*`** (`stackwise-virtual`, `stackwise-virtual link` i `stackwise-virtual dual-active-detection` trafiają do bazy CONFD/ROMMON aż do `write memory` + `reload`), zrestartuj najpierw Chassis A (`Active`), potem Chassis B (`STANDBY HOT`), a wspólną konfigurację `1/0/*` + `2/0/*` MEC/SVI wgraj DOPIERO po scaleniu.",
        "Wymagania sprzętowe, ROMMON i platformowe: oba C9500-48Y4C MUSZĄ mieć identyczny sprzętowy PID (`UADP 3.0`), licencję `Network Advantage` (komendy SVL nie są rozpoznawane w `Network Essentials`), identyczną `IOS-XE 17.15.x` w trybie `INSTALL` (`packages.conf`, BEZ `boot manual`, zweryfikowany ROMMON `17.12.1r`), identyczne `system mtu`/szablon SDM, `stack-mac persistent timer 0` (dla ePAgP) oraz wolny globalnie `VLAN 4094`. Nigdy nie używaj portów `1G`, trybu breakout `4x10G/4x25G`, obrazów `NPE`, mieszanych prędkości ani modułów `SFP-10G-T-X` dla SVL/DAD; pamiętaj, że Fast Hello DAD znika z `show running-config` po restarcie (weryfikuj przez `show stackwise-virtual dual-active-detection`).",
        "Ryzyko operacyjne i deterministyczny rollback: późniejsze usunięcie `stackwise-virtual` wymaga zimnego restartu obudowy, aby przywrócić numerację portów `2/0/*` do samodzielnego `1/0/*`. Zawsze archiwizuj konfiguracje sprzed SVL (`copy running-config flash:pre-svl-chassis-a.cfg` / `b.cfg`) i przetestuj przełączenie SVL + DAD na izolowanym testowym VLAN przed migracją produkcyjnych stosów C9300. Aby wycofać nowo dodane trzecie łącze SVL powodujące błędy CRC, najpierw wyłącz ten pojedynczy port (`shutdown`), potwierdź `Up` na dwóch pozostałych w `show stackwise-virtual link` i czysto usuń `stackwise-virtual link 1`."
      ],
      "cliTitles": [
        "A. Chassis A przed utworzeniem SVL (samodzielny kandydat na Active)",
        "B. Chassis B przed utworzeniem SVL (samodzielny kandydat na Standby)",
        "C. Warunki początkowego formowania i sekwencja zimnego restartu",
        "D. Weryfikacja Active i Standby po scaleniu SVL",
        "E. Końcowa logiczna konfiguracja SVL (2/0/* + MEC w dół i SVI)",
        "F. Utrzymanie, Recovery Mode i deterministyczny rollback do standalone"
      ],
      "expected": "Simulated evidence: przed formowaniem `show stackwise-virtual` sprawdza parametry CONFD przed `write memory` i etapowym zimnym `reload` (najpierw Chassis A, potem Chassis B). Po scaleniu `show redundancy states` potwierdza `ACTIVE` / `STANDBY HOT`, `show stackwise-virtual link` zwraca `Hu1/0/49`, `Hu1/0/51`, `Hu2/0/49` i `Hu2/0/51` w stanie `Link Status: Up` / `Protocol Status: Up`, `show stackwise-virtual dual-active-detection` wykazuje oba `Twe1/0/47–48` oraz `Twe2/0/47–48` jako `Up` (mimo ukrycia linii DAD w running-config), a `show vlan id 4094` brak konfliktu.",
      "comparisonTable": {
        "title": "Macierz cyklu życia SVL i przydziału interfejsów na C9500-48Y4C",
        "headers": [
          "Etap / Funkcja",
          "Porty / Składnia",
          "Optyka / Prędkość / Zasada",
          "Obowiązkowy warunek wstępny lub ograniczenie"
        ],
        "rows": [
          [
            "Przygotowanie Chassis A",
            "`switch 1 priority 15` (EXEC) + `Hu1/0/49,51`",
            "Lokalne adresowanie `1/0/*` + `write memory`",
            "IOS-XE 17.15 `INSTALL`, `Network Advantage`, ROMMON `17.12.1r`, wolny `VLAN 4094`"
          ],
          [
            "Przygotowanie Chassis B",
            "`switch 1 priority 14` + `switch 1 renumber 2`",
            "Do `reload` NADAL `1/0/*`!",
            "Lub auto-rozstrzygnięcie konfliktu (`+1` restart), zanim pojawi się `2/0/*`"
          ],
          [
            "Wiązka SVL (`link 1`)",
            "`Hu1/0/49,51` <-> `Hu2/0/49,51` (2x–8x 100G)",
            "100GBASE-SR4/LR4/DAC jednakowa prędkość",
            "Bez `1G`, breakout, `SFP-10G-T-X`, mieszanych prędkości; 2 rdzenie (`HW < 4`)"
          ],
          [
            "Fast Hello DAD",
            "`Twe1/0/47–48` <-> `Twe2/0/47–48` (Direct P2P)",
            "Wyłącznie bezpośredni światłowód 25G/10G P2P",
            "Ukryty w running-config po restarcie; weryfikuj `show stackwise-virtual dual-active-detection`"
          ],
          [
            "Końcowy MEC i ePAgP",
            "`Po10` LACP (`1/0/1`+`2/0/1`) lub Cisco `Po11` ePAgP",
            "`lacp rate normal` / `desirable non-silent`",
            "Konfiguruj `2/0/*` DOPIERO po scaleniu; ePAgP wymaga `stack-mac persistent timer 0` i shut/no-shut"
          ]
        ]
      },
      "troubleshooting": [
        {
          "symptom": "Operator wkleja `switch 2 priority 14` lub `interface HundredGigE2/0/49` na samodzielny Chassis B przed utworzeniem SVL i otrzymuje `% Invalid input detected`",
          "causes": [
            "Samodzielne C9500-48Y4C startują jako Switch `1` z lokalnymi portami `1/0/*` (`2/0/*` nie istnieje przed scaleniem SVL albo `switch 1 renumber 2` + `reload`).",
            "Polecenia `switch priority`/`renumber` wydano w `configure terminal` zamiast w Privileged EXEC (`#`) albo pominięto `write memory` przed `reload` (brak zapisu CONFD/ROMMON)."
          ],
          "resolution": [
            "Wykonaj `switch 1 priority 14` i `switch 1 renumber 2` w trybie Privileged EXEC (`#`), ustaw SVL/DAD na lokalnych `Hu1/0/*` i `Twe1/0/*`, sprawdź `show stackwise-virtual`, wykonaj `write memory` i zimny `reload`.",
            "Wspólną konfigurację `2/0/*` i `Po10` MEC wgrywaj DOPIERO po scaleniu Chassis A i Chassis B w `ACTIVE` + `STANDBY HOT` (`show switch`)."
          ]
        },
        {
          "symptom": "Jeden C9500-48Y4C nie zestawia łączy SVL po restarcie i loguje `%STACKMGR-1-INCOMPATIBLE_CONFIG` albo zrywa łącze SVL",
          "causes": [
            "Konfiguracja użytkownika lub trunku zawierała już definicję `vlan 4094`, kolidując z wewnętrznym VLAN IPC dla SVL (lub licencja `Network Essentials` nie rozpoznaje poleceń SVL).",
            "Inżynier skonfigurował SVL na porcie breakout `4x25G` QSFP28, `1G` SFP lub miedzianym module `SFP-10G-T-X`, albo nie zgadzają się wersje IOS-XE / szablony SDM."
          ],
          "resolution": [
            "Wykonaj `show vlan id 4094`, `show license summary` oraz `show running-config | include 4094`; potwierdź `Network Advantage` i zmigruj każdy VLAN użytkowników/native z `4094`.",
            "Zweryfikuj przez `show interfaces status` i `show inventory`, że porty mają natywne transceivery optyczne/DAC 100G/25G/10G bez trybu breakout (`no hw-module breakout`), zapisz i zrestartuj."
          ]
        },
        {
          "symptom": "Asymetryczny ruch kopii zapasowych z pojedynczo podpiętych serwerów orphan na C9500-48Y4C gubi pakiety przy szczycie replikacji mimo wolnych łączy MEC",
          "causes": [
            "Serwery orphan podpięte tylko do Chassis 1 przesyłają ponad 100 Gbps w stronę uplinków Chassis 2 przez zbyt wąskie łącze `1x 40G` lub `1x 100G` SVL.",
            "Oba łącza SVL umieszczono w jednym trakcie/typie optyki bez kontroli kolejek w `show stackwise-virtual bandwidth`."
          ],
          "resolution": [
            "Sprawdź `show stackwise-virtual bandwidth` oraz `show interfaces Hu1/0/49 counters` pod kątem odrzuceń tail-drop na SVL.",
            "Rozbuduj SVL do >= `2x 100G` (`Hu1/0/49` i `Hu1/0/51`) i przepnij obciążone serwery na dwutorowe LACP MEC do Chassis 1 i Chassis 2, aby przekazywanie lokalne UADP 3.0 wyeliminowało tranzyt przez SVL."
          ]
        }
      ],
      "interviewQA": [
        {
          "q": "Dlaczego wklejenie zbiorczej konfiguracji SVL z `switch 2 priority 14` i `Hu2/0/49` zawodzi na dwóch nieskonfigurowanych C9500-48Y4C i jaka jest poprawna kolejność?",
          "a": "Oba samodzielne C9500-48Y4C startują jako Switch `1` z lokalnymi portami `1/0/*` (`2/0/*` nie istnieje przed restartem/scaleniem), a `switch priority`/`renumber` to komendy Privileged EXEC, nie `(config)#`. Przed scaleniem konfiguruj `1/0/*` osobno na Chassis A (`switch 1 priority 15`) i Chassis B (`switch 1 priority 14`, `switch 1 renumber 2`), zapisz CONFD/ROMMON przez `write memory`, zrestartuj najpierw Chassis A, potem Chassis B, a wspólny `2/0/*` MEC dodaj dopiero po uzyskaniu `STANDBY HOT`.",
          "difficulty": "Principal"
        },
        {
          "q": "Dlaczego blueprint Catalyst 9500-48Y4C rezerwuje globalnie VLAN 4094 i odrzuca `SFP-10G-T-X`, `1G` oraz porty breakout dla SVL?",
          "a": "Na modelach Catalyst 9500 spoza rodziny 9500X, takich jak C9500-48Y4C, SVL używa wewnętrznie VLAN 4094 jako dedykowanego międzyobudowowego kanału sterującego IPC — jakakolwiek konfiguracja VLAN 4094 po stronie użytkownika wywołuje kolizje płaszczyzny sterowania. Sprzęt i IOS-XE SVL wymagają też `Network Advantage`, natywnych portów 10G/25G/40G/100G oraz wykluczają `1G`, breakout, obrazy `NPE` i miedziane `SFP-10G-T-X` przez wymagania opóźnień i PHY.",
          "difficulty": "Principal"
        },
        {
          "q": "Dlaczego na C9500-48Y4C rewizje sprzętowe < 4 preferują parowanie `Hu1/0/49` z `Hu1/0/51` dla łączy SVL i co zmienia się w wersji >= 4?",
          "a": "Sprawdź `show module`: w rewizjach HW < 4 porty `49–50` łączą się z `Core 1` układu UADP 3.0 (współdzieląc los z portami SFP28 `1–24`), natomiast `51–52` łączą się z `Core 0` (porty `25–48`), więc `49 + 51` daje dywersyfikację dwóch rdzeni ASIC. W rewizjach HW >= 4 wszystkie cztery porty 100G `49–52` trafiają na `Core 0` (z portami `33–48`), przesuwając nacisk na osobne klatki QSFP28 i dwa niezależne trakty ciemnego włókna.",
          "difficulty": "Principal"
        },
        {
          "q": "Dlaczego polecenia `stackwise-virtual` i `dual-active-detection` zachowują się inaczej w `show running-config` przed i po `reload`?",
          "a": "Początkowo domena i łącza SVL trafiają do bazy konfiguracji CONFD i NIE są widoczne w aktywnym `IOSd running-config` przed wykonaniem `write memory` (aktualizuje zmienne ROMMON w nie-9500X C9500-48Y4C) oraz `reload`. Po restarcie `stackwise-virtual link` jest widoczne na interfejsach, natomiast `stackwise-virtual dual-active-detection` celowo pozostaje ukryte w running-config i musi być weryfikowane przez `show stackwise-virtual dual-active-detection`.",
          "difficulty": "Principal"
        },
        {
          "q": "Jeśli wszystkie dolne stosy dostępowe C9300 łączą się przez LACP MEC (`mode active`) zamiast PAgP (`mode desirable`), jak ochronić C9500-48Y4C SVL przed split-brain w jednym trakcie?",
          "a": "Ponieważ ePAgP DAD działa wyłącznie nad Cisco PAgP (`desirable` z `stack-mac persistent timer 0`), topologie oparte wyłącznie na LACP nie mogą użyć ePAgP DAD, a BFD nie jest wspierany dla Catalyst 9000 SVL DAD. MUSISZ wdrożyć co najmniej dwa (do czterech) dedykowane bezpośrednie porty Ethernet Fast Hello DAD (`stackwise-virtual dual-active-detection`) poprowadzone fizycznie rozdzielonymi kanałami lub trasami światłowodowymi.",
          "difficulty": "Principal"
        }
      ],
      "labExercise": {
        "title": "Laboratorium: Uruchomienie pary 2x C9500-48Y4C SVL z rozdziałem etapów przed i po scaleniu",
        "objectives": [
          "Zweryfikować rewizję sprzętową, tryb Install, Network Advantage, ROMMON i brak kolizji VLAN 4094 przed formowaniem.",
          "Wykonać samodzielną konfigurację `1/0/*`, etapowy zimny restart, weryfikację po scaleniu oraz logiczny MEC `2/0/*`."
        ],
        "steps": [
          "Potwierdź na obu samodzielnych C9500-48Y4C identyczną IOS-XE 17.15 Install, Network Advantage, zgodne SDM/MTU, ROMMON `17.12.1r`, brak VLAN 4094 i zapisz `flash:pre-svl-chassis-a/b.cfg`.",
          "W trybie Privileged EXEC wykonaj `switch 1 priority 15` na Chassis A oraz `switch 1 priority 14` + `switch 1 renumber 2` na Chassis B; ustaw `stackwise-virtual domain 30`, SVL `Hu1/0/49,51` i DAD `Twe1/0/47–48` lokalnie na `1/0/*` na KAŻDYM przełączniku, sprawdź CONFD (`show stackwise-virtual`) i wykonaj `write memory`.",
          "Zrestartuj najpierw Chassis A (`Active`), sprawdź okablowanie i zrestartuj Chassis B (`STANDBY HOT`); zweryfikuj `show switch`, `show stackwise-virtual link` (`1/0/*` i `2/0/*`) oraz `show stackwise-virtual dual-active-detection`.",
          "Wdróż wspólny LACP MEC `Port-channel10` (`Twe1/0/1` + `Twe2/0/1`), przetestuj utratę jednego łącza SVL (`shutdown` `Hu1/0/49`: zero przełączeń SSO), a następnie utratę wszystkich łączy SVL (czyste przejście Switch 1 w Recovery Mode przez Fast Hello DAD)."
        ]
      }
    }
  );

  // =========================================================================
  // 4. c9k-ha-campus-decision-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-ha-campus-decision-matrix',
    {
      title: 'Матриця вибору 7 кампусних архітектур HA та 10 сценаріїв відмов SVL',
      designBrief:
        'Об’єктивно обирайте між 7 архітектурами HA кампусу/ЦОД (StackWise, SVL, vPC, VSX, MLAG, Juniper VC, Routed ECMP) і точно передбачайте кожен із 10 переходів відмов та відновлення Catalyst SVL.',
      overview:
        'Головні архітектори регулярно обґрунтовують вибір HA комутації в середовищах Cisco, Arista, Aruba та Juniper, перевіряючи точну семантику відмов split-brain. Зіставлення Physical StackWise, Catalyst SVL, Nexus vPC, Aruba VSX, Arista MLAG, Juniper Virtual Chassis та Routed L3 ECMP прояснює радіус ураження площини керування, поведінку ISSU/оновлень і механіку багатошасійного LAG — тоді як детальний розбір усіх 10 явних сценаріїв відмов Catalyst SVL усуває здогадки при обривах оптики чи перезавантаженнях супервізорів.',
      keyConcepts: [
        {
          term: 'Спільна площина керування проти подвійної площини MLAG та Routed ECMP',
          detail:
            'StackWise, Catalyst SVL та Juniper VC об’єднують два або більше комутатори в одну спільну площину керування (просте адміністрування, але спільний радіус ураження багів ОС і перезавантажень). Nexus vPC, Aruba VSX та Arista MLAG зберігають дві повністю незалежні площини керування, синхронізовані через L2 peer-link/ISL виключно для MEC. Routed L3 ECMP повністю усуває багатошасійний стан L2.'
        },
        {
          term: 'Матриця 10 сценаріїв відмов SVL — Сценарії 1–5 (події лінків і живлення)',
          detail:
            'Сценарій 1 (падіння 1 учасника SVL у пучку >=2): нуль підвищень Standby, SSO ціле, трафік перехешовується. Сценарій 2 (усі SVL впали + DAD Up): Standby стає Active; старий Active входить у Recovery Mode й err-disable на не-SVL/не-DAD портах. Сценарій 3 (усі SVL впали + DAD Down): прихований Split-Brain (обидва Active, дублікати SVI/MAC). Сценарій 4 (падіння лише DAD, SVL Up): тільки тривога, нуль втрат трафіку. Сценарій 5 (втрата живлення Active): Standby перехоплює Active через SSO за субсекундний час.'
        },
        {
          term: 'Матриця 10 сценаріїв відмов SVL — Сценарії 6–10 (перезавантаження та відновлення)',
          detail:
            'Сценарій 6 (втрата живлення Standby): Active лишається Active (`STANDALONE` SSO), вцілілі плечі MEC продовжують передачу. Сценарій 7 (перезавантаження Active SUP/шасі): SSO підвищує Standby Hot; NSF/GR зберігає форвардинг під час рестарту BGP/OSPF. Сценарій 8 (типовий Recovery Reload Enabled при відновленні SVL): шасі в Recovery Mode автоматично перезавантажується для чистого повернення. Сценарій 9 (`dual-active recovery-reload-disable` при відновленні SVL): шасі лишається ізольованим у Recovery Mode до ручного `reload`. Сценарій 10 (синхронізація повернутого вузла): завантажений партнер приєднується до SVL, завершує масову синхронізацію SSO (`STANDBY HOT`) і чисто піднімає лінки MEC.'
        },
        {
          term: 'Міжвендорна семантика захисту від split-brain та синхронізації конфігів',
          detail:
            'Catalyst SVL покладається на Fast Hello / ePAgP DAD для ізоляції старого Active (`Recovery Mode`). Nexus vPC залишає Primary в роботі та призупиняє вторинні порти vPC при падінні Peer-Link, поки працює Peer-Keepalive; Aruba VSX вимикає вторинні MC-LAG і маршрутизує через ISL/keepalive; Arista MLAG застосовує `dual-primary detection` `errdisable all-interfaces`; Juniper VC ділиться на master/linecard і покладається на `split-detection` (вимикається лише небезпечним `no-split-detection`).'
        },
        {
          term: 'Реальність безшовного оновлення серед 7 архітектур',
          detail:
            'Пари з незалежною площиною керування (vPC, VSX, MLAG) оновлюють кожне шасі окремо по черзі (нульова спільна доля багів ОС). Catalyst SVL підтримує ISSU (`install activate issu`), скорочуючи перемикання керування до <200 мс SSO, але все ще ділить один логічний домен образу. Фізичний StackWise покладається на xFSU (C9300) або холодне перезавантаження (C9200); Routed L3 ECMP оновлюється вузол за вузлом за плавним відведенням IGP/BGP (`max-metric` / graceful shutdown) без жодного зв’язування L2.'
        }
      ],
      architectureDetails: [
        'Явна поведінка 10 сценаріїв відмов Catalyst SVL (Сценарії 1–5): (1) падіння одного лінка SVL -> пучок плавно деградує, нуль перемикань; (2) падіння всіх лінків SVL при працюючому DAD -> Standby стає Active, старий Active видає `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` та ізолює всі не-SVL/не-DAD порти; (3) падіння всіх лінків SVL при втраченому DAD -> невиявлений split-brain Dual-Active із дубльованими SVI/MAC у кампусі; (4) падіння DAD при живому SVL -> лише syslog-попередження, трафік не страждає; (5) зникнення живлення шасі Active -> Standby миттєво стає Active через SSO, поки MEC працює через вціліле шасі.',
        'Явна поведінка 10 сценаріїв відмов Catalyst SVL (Сценарії 6–10): (6) втрата живлення Standby -> Active лишається Active без перерви; (7) перезавантаження супервізора/шасі Active -> Standby Hot переймає Active через SSO/NSF; (8) відновлення SVL за типового Recovery Reload Enabled -> шасі в Recovery Mode автоматично перезавантажується для чистого повернення; (9) відновлення SVL із `dual-active recovery-reload-disable` -> ізольоване шасі чекає в Recovery Mode, доки оператор не перевірить першопричину й не виконає `reload` ЛИШЕ на ізольованому партнері; (10) синхронізація повернутого вузла -> завантажений партнер виконує bulk-синхронізацію SSO (`STANDBY HOT`) перед підняттям портів MEC.',
        'Передумови та правила вибору платформи: обирайте Routed L3 ECMP, коли стеки доступу мають ліцензії Network Advantage і не потребують розтягування VLAN; обирайте Catalyst SVL (C9500/9600) для традиційних кампусних L2-ядер, яким потрібен MEC без складності EVPN; обирайте Nexus vPC / Arista MLAG / Aruba VSX у ЦОД або мультивендорних ядрах, де незалежні площини керування й оновлень важливіші за один CLI; обмежуйте Physical StackWise / Juniper VC суворо шафами доступу IDF.',
        'Операційний ризик і детермінований відкат (rollback): у SVL параметр `dual-active recovery-reload-disable` запобігає циклам перезавантажень при флапі оптики SVL, проте збільшує MTTR, якщо оператори забувають вручну перезавантажити ізольований вузол після ремонту волокна — а ручний запуск `no shutdown` на портах у Recovery Mode суворо заборонений (викликає миттєвий split-brain!). Перед зміною політики відновлення SVL збережіть `copy running-config flash:pre-ha-policy.cfg`; якщо `recovery-reload-disable` несподівано затримує відновлення, спершу переконайтеся у фізичному `Up/Up` на SVL і виконайте `redundancy reload peer` із вцілілого Active-комутатора.'
      ],
      cliTitles: [
        'Політика Recovery Reload для Catalyst SVL проти розв’язки Routed L3 ECMP',
        'Ранбук діагностики 10 сценаріїв SVL та перевірки відновлення після split-brain'
      ],
      expected:
        'Simulated evidence: `show stackwise-virtual` показує `Dual-Active Recovery Mode: No` і `Recovery Reload: Enabled` (або `Disabled`, якщо налаштовано явно); `show redundancy states` підтверджує працездатний `SSO` (`ACTIVE` / `STANDBY HOT`), а `show interfaces status err-disabled` не містить портів `dual-active-recovery` після повторного приєднання вузла.',
      comparisonTable: {
        title: '7-стороння матриця вибору архітектур високої доступності для кампусу та розподілу',
        headers: ['Архітектура', 'Площина керування', 'Міжз’єднання та макс. вузлів', 'Захист від split-brain', 'Ізоляція оновлень', 'Основне корпоративне застосування'],
        rows: [
          ['Physical StackWise (C9300/X)', 'Єдина спільна (SSO)', 'Задні кабелі StackWise (макс. 8)', 'За ролями (Active/Standby; без DAD)', 'xFSU (C9300) / Холодне (C9200)', 'Шафи доступу IDF'],
          ['Catalyst SVL (C9500/9600)', 'Єдина спільна (SSO)', '10G–400G Ethernet SVL (2)', 'Прямий Fast Hello + ePAgP DAD', 'ISSU (<200 мс SSO, спільна ОС)', 'Кампусний розподіл / Зведене ядро'],
          ['Nexus vPC (NX-OS 9000)', '2 незалежні площини', 'Ethernet Peer-Link + Keepalive (2)', 'Peer-Keepalive зупиняє вторинний vPC', 'Незалежне почергове ISSU', 'Пара Leaf / Ядро в ЦОД'],
          ['Aruba VSX (AOS-CX)', '2 незалежні площини', 'ISL + UDP/7678 Keepalive (2)', 'Keepalive + VSX split recovery', 'VSX Live Upgrade (вузол за вузлом)', 'Кампусне ядро та агрегація ЦОД'],
          ['Arista MLAG (EOS)', '2 незалежні площини', 'L2 Peer-Link + Heartbeat (2)', 'Дія errdisable при dual-primary', 'SSU / Незалежне перезавантаження', 'Пара Leaf ЦОД та кампусне ядро'],
          ['Juniper Virtual Chassis (EX)', 'Єдина спільна (GRES/NSR)', 'VCP backplane/QSFP (макс. 10)', 'Split-detection (>50% / правило RE)', 'NSSU / Поетапний рестарт', 'Шафа доступу та мала агрегація'],
          ['Routed L3 ECMP Access', 'N незалежних площин', 'Стандартні /31 L3 аплінки (довільно)', 'Нуль ризику L2 split-brain', 'Безшовно через дренаж OSPF/BGP по вузлах', 'Сучасний кампус без STP / Андерлей']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Партнер SVL залишається ізольованим у Recovery Mode навіть через 15 хвилин після відновлення світла у звареному темному волокні SVL',
          causes: [
            'У секції `stackwise-virtual` було налаштовано `dual-active recovery-reload-disable`, що вимкнуло автоперезавантаження після підняття SVL.',
            'Інженер намагався виконати `no shutdown` на відключених через Recovery інтерфейсах замість перезавантаження шасі в Recovery Mode.'
          ],
          resolution: [
            'Перевірте `show stackwise-virtual` через позасмугову консоль на обох шасі, щоб підтвердити `Up/Up` на фізичних лінках SVL і побачити `Recovery Reload: Disabled`.',
            'Ніколи не вмикайте порти через `no shutdown`; виконайте `reload` ЛИШЕ на шасі в Recovery Mode (або `redundancy reload peer` на вцілілому Active) для чистої bulk-синхронізації SSO як `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Обидва шасі Catalyst SVL одночасно припиняють пересилання трафіку під час збою площини керування IOS-XE чи помилкової конфігурації ACL',
          causes: [
            'SVL об’єднує обидва комутатори в одну спільну площину керування й спільний стан конфігурації (`SSO`), синхронно поширюючи баги ПЗ або помилкові глобальні політики на обидва шасі.',
            'Обидва лінки SVL і лінки Fast Hello DAD проходили в одному фізичному кабель-каналі й зникли разом.'
          ],
          resolution: [
            'Спочатку відновіть працездатність пари SVL через виправлення конфігурації (`configure replace`) або чисте перезавантаження.',
            'Для максимальної ізоляції відмов площини керування в критичних ядрах розгляньте міграцію з SVL на незалежні пари Routed L3 ECMP або фабрики BGP EVPN VXLAN, де програмний збій чи невдала зміна зачіпають лише один вузол.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим принципово різняться Catalyst SVL, Nexus vPC, Arista MLAG та Aruba VSX за радіусом ураження площини керування під час оновлення ОС або падіння демона?',
          a: 'Catalyst SVL зливає два шасі в єдину спільну площину керування (один стан IOS-XE, один Router ID BGP/OSPF, одна конфігурація), тож помилки ПЗ або некоректні глобальні зміни маршрутизації миттєво впливають на всю логічну пару. Nexus vPC, Arista MLAG та Aruba VSX утримують дві незалежні площини керування, синхронізуючи лише стан L2 MAC/LACP через ISL/peer-link, що дає змогу оновлювати вузли по черзі й обмежувати програмні збої одним шасі.',
          difficulty: 'Principal'
        },
        {
          q: 'У матриці 10 сценаріїв відмов SVL порівняйте втрату ОДНОГО лінка SVL проти втрати ВСІХ лінків SVL за живого DAD та проти втрати ВСІХ лінків SVL при мертвому DAD.',
          a: 'Втрата одного лінка в багатоканальному пучку SVL зберігає SSO й пересилання через решту учасників без підвищення Standby. Втрата всіх лінків SVL при робочому DAD викликає підвищення Standby до Active, тоді як старий Active бачить партнера через DAD і переходить у Recovery Mode (ізолюючи клієнтські й висхідні порти). Втрата всіх лінків SVL при непрацюючому DAD спричиняє прихований split-brain, коли обидва шасі лишаються Active з ідентичними SVI і MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Який операційний компроміс між типовим станом SVL Recovery Reload (`Enabled`) та явною командою `dual-active recovery-reload-disable`?',
          a: 'За типового Recovery Reload Enabled ізольоване шасі автоматично перезавантажується в мить підняття фізичних лінків SVL, відновлюючи `STANDBY HOT` без ручного втручання — ціною ризику циклічних перезавантажень при флапі оптики SVL. Параметр `dual-active recovery-reload-disable` утримує відновлення на паузі, доки оператор не переконається у справності волокна та не запустить `reload` ЛИШЕ на шасі в Recovery Mode.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому при проєктуванні кампусу на 50 шаф архітектор може поставити StackWise-480 у шафах IDF, але на рівні розподілу все одно обрати Routed L3 ECMP замість SVL?',
          a: 'StackWise-480 спрощує шафи доступу IDF до одного керованого логічного комутатора, а термінація VLAN на кожному стеку доступу (або EVPN/SD-Access поверх L3 ECMP) локалізує STP усередині окремої шафи й прибирає спільну долю площини керування SVL із ядра. Комутатори розподілу стають незалежними вузлами OSPF/BGP ECMP, які чисто виводяться в обслуговування без жодного L2 стану MEC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка матриці 10 сценаріїв відмов SVL та архітектурних компромісів',
        objectives: [
          'Безпосередньо перевірити Сценарії 1, 2, 4, 8, 9 і 10 на тестовому стенді SVL.',
          'Оформити архітектурне обґрунтування вибору між SVL, Routed L3 ECMP і MLAG/VSX.'
        ],
        steps: [
          'Вимкніть 1 із 2 лінків SVL (`Hu1/0/49`) і підтвердьте Сценарій 1: `show redundancy states` лишається `ACTIVE`/`STANDBY HOT` без перезавантаження.',
          'Вимкніть усі лінки SVL при робочому Fast Hello DAD і підтвердьте Сценарій 2: старий Active фіксує `%STACKMGR-1-DUAL_ACTIVE_RECOVERY`.',
          'Поверніть лінки SVL за типового Recovery Reload (`Сценарій 8`), а потім повторіть із `dual-active recovery-reload-disable` (`Сценарій 9`) та виконайте ручний `redundancy reload peer` (`Сценарій 10`).',
          'Зафіксуйте виміряний час перемикання й підготуйте 1-сторінкову матрицю вибору HA для багатокорпусного кампусу.'
        ]
      }
    },
    {
      title: '7-stronna macierz decyzyjna architektur HA kampusu i 10 scenariuszy awarii SVL',
      designBrief:
        'Obiektywnie wybieraj spośród 7 architektur HA kampusu/DC (StackWise, SVL, vPC, VSX, MLAG, Juniper VC, Routed ECMP) i dokładnie przewiduj każde z 10 przejść awarii oraz odtwarzania Catalyst SVL.',
      overview:
        'Główni architekci regularnie bronią wyborów architektur HA przełączania w środowiskach Cisco, Arista, Aruba i Juniper, weryfikując precyzyjną semantykę awarii split-brain. Zestawienie Physical StackWise, Catalyst SVL, Nexus vPC, Aruba VSX, Arista MLAG, Juniper Virtual Chassis oraz Routed L3 ECMP wyjaśnia promień rażenia płaszczyzny sterowania, zachowanie podczas ISSU/aktualizacji i mechanikę wieloobudowowego LAG — a prześledzenie wszystkich 10 jawnych scenariuszy awarii Catalyst SVL eliminuje zgadywanie przy przerwaniu włókien czy restartach nadzorców.',
      keyConcepts: [
        {
          term: 'Wspólna płaszczyzna sterowania vs dwie płaszczyzny MLAG i Routed ECMP',
          detail:
            'StackWise, Catalyst SVL i Juniper VC łączą dwa lub więcej przełączników w jedną wspólną płaszczyznę sterowania (proste zarządzanie, wspólny promień rażenia błędów OS i restartów). Nexus vPC, Aruba VSX i Arista MLAG utrzymują dwie całkowicie niezależne płaszczyzny sterowania synchronizowane przez peer-link/ISL L2 wyłącznie dla MEC. Routed L3 ECMP całkowicie eliminuje wieloobudowowy stan L2.'
        },
        {
          term: 'Macierz 10 awarii SVL — Przypadki 1 do 5 (zdarzenia łączy i zasilania)',
          detail:
            'Przypadek 1 (awaria 1 członka SVL w wiązce >=2): zero promocji Standby, SSO nienaruszone, ruch re-haszowany. Przypadek 2 (wszystkie SVL w dół + DAD Up): Standby awansuje na Active; stary Active wchodzi w Recovery Mode i wyłącza porty poza SVL/DAD jako err-disable. Przypadek 3 (wszystkie SVL w dół + DAD Down): cichy Split-Brain (oba Active, duplikaty SVI/MAC). Przypadek 4 (tylko DAD w dół, SVL Up): jedynie alarm, zero strat ruchu. Przypadek 5 (utrata zasilania Active): Standby przejmuje Active przez SSO w czasie subsekundowym.'
        },
        {
          term: 'Macierz 10 awarii SVL — Przypadki 6 do 10 (restarty i przejścia odtwarzania)',
          detail:
            'Przypadek 6 (utrata zasilania Standby): Active zostaje Active (`STANDALONE` SSO), ocalałe nogi MEC przekazują ruch dalej. Przypadek 7 (restart Active SUP/obudowy): SSO promuje Standby Hot; NSF/GR podtrzymuje przekazywanie przy restarcie BGP/OSPF. Przypadek 8 (domyślny Recovery Reload Enabled po naprawie SVL): obudowa w Recovery Mode automatycznie przeładowuje się do czystego dołączenia. Przypadek 9 (`dual-active recovery-reload-disable` po naprawie SVL): obudowa pozostaje odizolowana w Recovery Mode aż do ręcznego `reload`. Przypadek 10 (synchronizacja powracającego węzła): zrestartowany partner dołącza do SVL, kończy masową synchronizację SSO (`STANDBY HOT`) i czysto podnosi łącza MEC.'
        },
        {
          term: 'Semantyka ochrony split-brain i synchronizacji konfiguracji u różnych dostawców',
          detail:
            'Catalyst SVL polega na Fast Hello / ePAgP DAD do odgrodzenia starego Active (`Recovery Mode`). Nexus vPC utrzymuje przekazywanie na Primary i zawiesza wtórne porty vPC, gdy padnie Peer-Link przy żywym Peer-Keepalive; Aruba VSX wyłącza wtórne MC-LAG i routuje przez ISL/keepalive; Arista MLAG stosuje akcję `dual-primary detection` `errdisable all-interfaces`; Juniper VC dzieli się na master/linecard i używa `split-detection` (wyłączanego jedynie ryzykownym `no-split-detection`).'
        },
        {
          term: 'Realia bezprzerwowych aktualizacji w 7 architekturach',
          detail:
            'Pary o niezależnych płaszczyznach sterowania (vPC, VSX, MLAG) aktualizują każdą obudowę oddzielnie po kolei (brak wspólnego ryzyka błędów OS). Catalyst SVL wspiera ISSU (`install activate issu`), skracając przełączenie sterowania do <200 ms SSO przy zachowaniu jednej domeny obrazu. Fizyczny StackWise wykorzystuje xFSU (C9300) lub zimny restart (C9200); Routed L3 ECMP aktualizuje się węzeł po węźle za łagodnym wycofaniem tras IGP/BGP (`max-metric` / graceful shutdown) bez żadnych powiązań L2.'
        }
      ],
      architectureDetails: [
        'Jawne zachowanie 10 przypadków awarii Catalyst SVL (Przypadki 1–5): (1) awaria jednego łącza SVL -> wiązka degraduje łagodnie, brak przełączenia; (2) awaria wszystkich łączy SVL przy działającym DAD -> Standby zostaje Active, stary Active loguje `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` i izoluje wszystkie porty poza SVL/DAD; (3) awaria wszystkich łączy SVL przy martwym DAD -> niewykryty split-brain Dual-Active ze zduplikowanymi SVI/MAC w kampusie; (4) awaria DAD przy działającym SVL -> wyłącznie alert syslog, ruch bez zmian; (5) zanik zasilania Active -> Standby przejmuje rolę przez SSO błyskawicznie przy zachowaniu MEC na sprawnej obudowie.',
        'Jawne zachowanie 10 przypadków awarii Catalyst SVL (Przypadki 6–10): (6) zanik zasilania Standby -> Active pozostaje Active bez przerwy; (7) restart nadzorcy/obudowy Active -> Standby Hot przejmuje Active przez SSO/NSF; (8) odtworzenie SVL przy domyślnym Recovery Reload Enabled -> obudowa w Recovery Mode samoczynnie się przeładowuje do czystego powrotu; (9) odtworzenie SVL przy `dual-active recovery-reload-disable` -> odizolowana obudowa czeka w Recovery Mode, aż operator potwierdzi przyczynę źródłową i wykona ręczne `reload` WYŁĄCZNIE na odizolowanym węźle; (10) synchronizacja powracającego węzła -> przeładowany partner synchronizuje tablice SSO (`STANDBY HOT`) przed podniesieniem portów MEC.',
        'Warunki wstępne i zasady wyboru platformy: wybieraj Routed L3 ECMP, gdy stosy dostępowe mają licencje Network Advantage i nie jest wymagane rozciąganie VLAN; wybieraj Catalyst SVL (C9500/9600) dla klasycznych rdzeni kampusowych L2 wymagających MEC bez złożoności EVPN; wybieraj Nexus vPC / Arista MLAG / Aruba VSX w centrach danych lub rdzeniach wielowendorowych, gdzie niezależne płaszczyzny sterowania i aktualizacji przeważają nad jednym CLI; ogranicz Physical StackWise / Juniper VC wyłącznie do szaf dostępowych IDF.',
        'Ryzyko operacyjne i deterministyczny rollback: w SVL ustawienie `dual-active recovery-reload-disable` zapobiega pętlom restartów przy niestabilnej optyce SVL, ale wydłuża MTTR, jeśli operatorzy zapomną ręcznie przeładować odizolowany węzeł po naprawie włókna — a ręczne wpisanie `no shutdown` na portach w Recovery Mode jest bezwzględnie zabronione (powoduje natychmiastowy split-brain!). Przed zmianą polityki odtwarzania SVL zapisz `copy running-config flash:pre-ha-policy.cfg`; jeśli `recovery-reload-disable` nieoczekiwanie blokuje powrót, najpierw potwierdź fizyczne `Up/Up` na SVL i wykonaj `redundancy reload peer` z ocalałego przełącznika Active.'
      ],
      cliTitles: [
        'Polityka Recovery Reload Catalyst SVL vs rozdzielenie Routed L3 ECMP',
        'Runbook diagnostyczny 10 scenariuszy SVL i weryfikacji odtwarzania po split-brain'
      ],
      expected:
        'Simulated evidence: `show stackwise-virtual` zgłasza `Dual-Active Recovery Mode: No` oraz `Recovery Reload: Enabled` (lub `Disabled`, gdy skonfigurowano jawnie); `show redundancy states` potwierdza sprawny tryb `SSO` (`ACTIVE` / `STANDBY HOT`), a `show interfaces status err-disabled` wykazuje zero portów `dual-active-recovery` po ponownym zsynchronizowaniu partnera.',
      comparisonTable: {
        title: '7-stronna macierz decyzyjna architektur wysokiej dostępności kampusu i dystrybucji',
        headers: ['Architektura', 'Płaszczyzna sterowania', 'Połączenie i maks. węzłów', 'Ochrona split-brain', 'Izolacja aktualizacji', 'Główne zastosowanie korporacyjne'],
        rows: [
          ['Physical StackWise (C9300/X)', 'Jedna wspólna (SSO)', 'Tylne kable StackWise (maks. 8)', 'Oparta na rolach (Active/Standby; brak DAD)', 'xFSU (C9300) / Zimny (C9200)', 'Szafy dostępowe IDF'],
          ['Catalyst SVL (C9500/9600)', 'Jedna wspólna (SSO)', '10G–400G Ethernet SVL (2)', 'Bezpośredni Fast Hello + ePAgP DAD', 'ISSU (<200 ms SSO, wspólny OS)', 'Dystrybucja kampusowa / Rdzeń skupiony'],
          ['Nexus vPC (NX-OS 9000)', '2 niezależne płaszczyzny', 'Ethernet Peer-Link + Keepalive (2)', 'Peer-Keepalive zawiesza wtórny vPC', 'Niezależne ISSU węzeł po węźle', 'Para Leaf / Rdzeń w Data Center'],
          ['Aruba VSX (AOS-CX)', '2 niezależne płaszczyzny', 'ISL + UDP/7678 Keepalive (2)', 'Keepalive + VSX split recovery', 'VSX Live Upgrade (węzeł po węźle)', 'Rdzeń kampusowy i agregacja DC'],
          ['Arista MLAG (EOS)', '2 niezależne płaszczyzny', 'L2 Peer-Link + Heartbeat (2)', 'Akcja errdisable przy dual-primary', 'SSU / Niezależny restart', 'Para Leaf DC i rdzeń kampusowy'],
          ['Juniper Virtual Chassis (EX)', 'Jedna wspólna (GRES/NSR)', 'VCP backplane/QSFP (maks. 10)', 'Split-detection (>50% / reguła RE)', 'NSSU / Etapowy restart', 'Szafa dostępu i mała agregacja'],
          ['Routed L3 ECMP Access', 'N niezależnych płaszczyzn', 'Standardowe uplinki /31 L3 (dowolnie)', 'Zero ryzyka split-brain L2', 'Bezprzerwowo przez drenaż OSPF/BGP per węzeł', 'Nowoczesny kampus bez STP / Underlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Partner SVL pozostaje odizolowany w Recovery Mode nawet po 15 minutach od przywrócenia światła w zespawanym ciemnym włóknie SVL',
          causes: [
            'W sekcji `stackwise-virtual` skonfigurowano `dual-active recovery-reload-disable`, wyłączając automatyczny restart po naprawie SVL.',
            'Inżynier próbował wykonać `no shutdown` na interfejsach wyłączonych przez Recovery zamiast zrestartować obudowę w trybie Recovery Mode.'
          ],
          resolution: [
            'Uruchom `show stackwise-virtual` przez konsolę pozapasmową na obu obudowach, aby potwierdzić `Up/Up` fizycznych łączy SVL i sprawdzić `Recovery Reload: Disabled`.',
            'Nigdy nie wymuszaj `no shutdown` na portach; wykonaj `reload` WYŁĄCZNIE na obudowie w Recovery Mode (lub `redundancy reload peer` z działającego Active), aby przeszła czystą synchronizację SSO jako `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Obie obudowy Catalyst SVL jednocześnie tracą przekazywanie ruchu podczas awarii płaszczyzny sterowania IOS-XE lub błędnie wdrożonego ACL',
          causes: [
            'SVL łączy oba przełączniki w jedną wspólną płaszczyznę sterowania i współdzielony stan konfiguracji (`SSO`), przenosząc błędy oprogramowania lub błędne polityki globalne równocześnie na obie obudowy.',
            'Zarówno łącza SVL, jak i łącza Fast Hello DAD biegły dokładnie tym samym traktem kablowym i uległy awarii jednocześnie.'
          ],
          resolution: [
            'Najpierw przywróć konfigurację lub zrestartuj parę SVL w celu odzyskania pracy (`configure replace` przy błędzie konfiguracji).',
            'Dla maksymalnej izolacji usterek płaszczyzny sterowania w krytycznych rdzeniach rozważ migrację z SVL do niezależnych par Routed L3 ECMP lub liści BGP EVPN VXLAN, gdzie awaria programu lub błędna zmiana dotyczy tylko jednego węzła.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym zasadniczo różnią się Catalyst SVL, Nexus vPC, Arista MLAG i Aruba VSX pod względem promienia rażenia płaszczyzny sterowania podczas aktualizacji OS lub awarii demona?',
          a: 'Catalyst SVL scala dwie obudowy w jedną wspólną płaszczyznę sterowania (jeden stan IOS-XE, jeden Router ID BGP/OSPF, jedna konfiguracja), co oznacza, że błędy oprogramowania lub błędne globalne zmiany routingu oddziałują jednocześnie na całą parę logiczną. Nexus vPC, Arista MLAG oraz Aruba VSX utrzymują dwie niezależne płaszczyzny sterowania synchronizujące wyłącznie stan L2 MAC/LACP przez ISL/peer-link, umożliwiając niezależne aktualizacje węzeł po węźle i ograniczając usterki sterowania do jednej obudowy.',
          difficulty: 'Principal'
        },
        {
          q: 'W macierzy 10 awarii SVL porównaj utratę JEDNEGO łącza SVL vs utratę WSZYSTKICH łączy SVL przy sprawnym DAD vs utratę WSZYSTKICH łączy SVL przy niedziałającym DAD.',
          a: 'Utrata jednego łącza w wieloczłonowej wiązce SVL utrzymuje SSO i przekazywanie na ocalałych członkach bez promocji Standby. Utrata wszystkich łączy SVL przy aktywnym DAD wyzwala promocję Standby na Active, podczas gdy stary Active wykrywa partnera przez DAD i wchodzi w Recovery Mode (izolując swoje porty klienckie/uplink). Utrata wszystkich łączy SVL przy martwym DAD powoduje niewykryty split-brain, w którym obie obudowy zostają Active z identycznymi SVI i MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest kompromis operacyjny między pozostawieniem domyślnego SVL Recovery Reload (`Enabled`) a jawnym skonfigurowaniem `dual-active recovery-reload-disable`?',
          a: 'Przy domyślnym Recovery Reload Enabled odizolowana obudowa automatycznie restartuje się w chwili powrotu fizycznych łączy SVL, przywracając `STANDBY HOT` bez ingerencji ręcznej — kosztem ryzyka powtarzających się restartów przy niestabilnej optyce SVL. Ustawienie `dual-active recovery-reload-disable` wstrzymuje odtwarzanie do momentu potwierdzenia przez operatora naprawy włókna i ręcznego wywołania `reload` WYŁĄCZNIE na obudowie w Recovery Mode.',
          difficulty: 'Senior'
        },
        {
          q: 'Projektując kampus na 50 szaf, dlaczego architekt może zastosować StackWise-480 w szafach IDF, a mimo to wybrać Routed L3 ECMP zamiast SVL w warstwie dystrybucyjnej?',
          a: 'StackWise-480 upraszcza szafy dostępowe IDF do pojedynczych zarządzanych przełączników, natomiast zakończenie VLAN-ów na każdym stosie dostępowym (lub wdrożenie EVPN/SD-Access nad L3 ECMP) zamyka STP wewnątrz każdej szafy i usuwa z rdzenia wspólne ryzyko płaszczyzny sterowania SVL. Przełączniki dystrybucyjne stają się niezależnymi sąsiadami OSPF/BGP ECMP dającymi się bezprzerwowo odwadniać bez stanu L2 MEC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja macierzy 10 awarii SVL i kompromisów wyboru architektury',
        objectives: [
          'Zweryfikować Przypadki 1, 2, 4, 8, 9 i 10 bezpośrednio na środowisku testowym SVL.',
          'Udokumentować uzasadnienie wyboru architektury porównujące SVL vs Routed L3 ECMP vs MLAG/VSX.'
        ],
        steps: [
          'Wyłącz 1 z 2 łączy SVL (`Hu1/0/49`) i potwierdź Przypadek 1: `show redundancy states` pozostaje `ACTIVE`/`STANDBY HOT` bez restartu.',
          'Wyłącz wszystkie łącza SVL przy aktywnym Fast Hello DAD i potwierdź Przypadek 2: stary Active loguje `%STACKMGR-1-DUAL_ACTIVE_RECOVERY`.',
          'Włącz ponownie łącza SVL przy domyślnym Recovery Reload (`Przypadek 8`), następnie powtórz test z `dual-active recovery-reload-disable` (`Przypadek 9`) i wykonaj ręczne `redundancy reload peer` (`Przypadek 10`).',
          'Zanotuj zmierzone czasy przełączenia i przygotuj jednostronicową kartę punktacji HA dla kampusu wielobudynkowego.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. c9k-l2-stp-pvst-rstp-timers
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-l2-stp-pvst-rstp-timers',
    {
      title: 'Корпоративний STP, Rapid-PVST+ та внутрішня механіка збіжності RSTP',
      designBrief:
        'Опануйте швидку синхронізацію Proposal/Agreement за 802.1w, розрізняйте edge/root/loop guard від небезпечного інтерфейсного `bpdufilter` і приберіть спричинений TCN кампусний юнікастний флуд.',
      overview:
        'Більшість кампусних аварій Layer 2 трапляються не через поломку заліза, а через хибно зрозумілі таймери Spanning Tree, напівдуплексні лінки, які відкочують RSTP до 30-секундних затримок 802.1D, відсутні прапорці `portfast edge`, що провокують скидання таблиць CAM через TCN між будівлями, або помилково застосований `bpdufilter`, який створює непомітні петлі комутації. Розуміння ролей портів RSTP, рукостискань Proposal/Agreement і взаємодії механізмів захисту тримає домени Layer 2 детермінованими навіть при появі сторонніх комутаторів.',
      keyConcepts: [
        {
          term: '802.1D (Blocking/Listening/Learning) проти 802.1w (Discarding/Learning/Forwarding)',
          detail:
            'Застарілий 802.1D чекає `MaxAge (20s)` + `Listening (15s)` + `Learning (15s)` = до 50 секунд при непрямих відмовах. RSTP (802.1w) / Rapid-PVST+ об’єднує стани Blocking/Disabled/Listening у `Discarding`, вважає 3 пропущені hello (`6s`) закінченням таймера сусіда і сходиться за мілісекунди завдяки активній синхронізації.'
        },
        {
          term: 'Рукостискання Proposal/Agreement та відкат на Shared half-duplex',
          detail:
            'Швидка збіжність RSTP вимагає `link-type point-to-point` (автоматично на повнодуплексних лінках). Висхідний Designated-комутатор надсилає Proposal BPDU; низхідний комутатор блокує (`sync`) усі не-edge Designated-порти, приймає новий Root Port, повертає Agreement BPDU й перемикається миттєво. Якщо лінк працює в напівдуплексі (`Shared`), Proposal/Agreement вимикається, а збіжність падає до 2x Forward Delay (`30s`).'
        },
        {
          term: 'Ролі портів Root, Designated, Alternate, Backup і Edge',
          detail:
            'Root Port — найкращий шлях до Root; Designated Port пересилає трафік у бік низхідних сегментів; Alternate Port утримує резервний шлях до Root через ІНШОГО сусіда (миттєва заміна Root Port у RSTP); Backup Port утримує надлишковий лінк до ТОГО САМОГО спільного сегмента концентратора (отримує власні BPDU комутатора); Edge (`portfast edge`) підключає кінцеві хости й ніколи не генерує TCN.'
        },
        {
          term: 'BPDU Guard проти глобального BPDU Filter та небезпека інтерфейсного BPDU Filter',
          detail:
            'Глобальний `spanning-tree portfast edge bpduguard default` переводить у `err-disabled` будь-який edge-порт при отриманні BPDU (жорсткий захист від петель). Глобальний `bpdufilter default` пригнічує вихідні BPDU на edge-портах, *доки* не прийде вхідний BPDU, після чого безпечно знімає PortFast і повертає порт у STP. Інтерфейсний `spanning-tree bpdufilter enable` сліпо відкидає ВСІ вхідні й вихідні BPDU — фактично вимикаючи STP і створюючи миттєву петлю при підключенні комутатора.'
        },
        {
          term: 'Скорочення старіння CAM через TCN (`300s -> 15s`) та скидання MAC у RSTP',
          detail:
            'У 802.1D кожен флап не-edge порту доступу шле TCN до Root Bridge, який виставляє прапор TC на `MaxAge + ForwardDelay (35s)` — змушуючи кожен комутатор у VLAN скоротити час старіння MAC із 300s до 15s і провокуючи загальнокампусний флуд невідомого юнікасту. RSTP виправляє це: генерує TC ЛИШЕ тоді, коли не-edge порти переходять *у Forwarding* (ніколи при падінні лінка), і миттєво очищує MAC із не-edge портів, крім порту, який отримав TC.'
        }
      ],
      architectureDetails: [
        'Детерміноване розміщення Root та Secondary: ніколи не залишайте типовий пріоритет `32768` на комутаторах розподілу. Налаштуйте первинне ядро/розподіл із `spanning-tree vlan 1-4094 priority 4096`, а вторинне — із `8192` (узгоджено з активними шлюзами HSRP/VRRP), і глобально увімкніть `spanning-tree mode rapid-pvst` разом із `spanning-tree extend system-id`.',
        'Взаємне виключення та правильне розміщення захистів: глобально вмикайте `spanning-tree portfast edge default` і `spanning-tree portfast edge bpduguard default` у шафах доступу; ставте `spanning-tree guard root` ЛИШЕ на даунлінках розподілу в бік доступу/підрядників (переводить вищі BPDU у `root-inconsistent` без падіння валідних транків); ставте `spanning-tree guard loop` на транкових аплінках Root/Alternate. Root Guard і Loop Guard не можуть співіснувати на одному інтерфейсі.',
        'Передумови та платформні обмеження: Rapid-PVST+ на Catalyst 9300/9500 чисто масштабується до ~128–256 активних екземплярів VLAN перед зростанням навантаження CPU площини керування (вище ~256 VLAN застосовуйте MSTP). Ніколи не вмикайте `spanning-tree portfast edge` на міжкомутаторних транках або віртуальних комутаторах гіпервізорів із STP і ніколи не ставте інтерфейсний `spanning-tree bpdufilter enable` на користувацьких розетках.',
        'Операційний ризик і детермінований відкат (rollback): перемикання `spanning-tree mode` із `pvst` на `rapid-pvst` або застосування `guard root` на хибно вибраному аплінку може короткочасно перерахувати дерево чи заблокувати робочі VLAN у стані `root-inconsistent`. Зробіть резервні копії (`copy running-config flash:pre-stp.cfg`), перед cutover перевірте дуплекс лінків (`P2p` у `show spanning-tree`) і за потреби миттєво відкотіться через `no spanning-tree guard root` або `configure replace flash:pre-stp.cfg force`.'
      ],
      cliTitles: [
        'Зміцнення Rapid-PVST+ та розміщення захистів на Catalyst 9300/9500',
        'Аудит ролей STP, штормів TCN і станів захисних механізмів'
      ],
      expected:
        'Simulated evidence: `show spanning-tree vlan 120` показує `Spanning tree enabled protocol rstp`, тип лінків `P2p` на всіх міжкомутаторних транках, `P2p Edge` на портах доступу користувачів, нуль портів у `root-inconsistent` чи `loop-inconsistent` та стабільний `Topology change count` у `show spanning-tree detail`.',
      comparisonTable: {
        title: 'Матриця режимів STP та механізмів захисту портів Layer 2 (IOS-XE 17.15)',
        headers: ['Функція / Режим', 'Умова спрацювання', 'Дія при порушенні', 'Безпечне розміщення на інтерфейсі'],
        rows: [
          ['Rapid-PVST+ (802.1w)', 'Стан повнодуплексного P2P-лінка', 'Субсекундна синхронізація Proposal/Agreement', 'Глобально в кампусі <= 128 VLAN'],
          ['`portfast edge bpduguard`', 'Будь-який BPDU приходить на Edge-порт', 'Миттєво переводить порт у `err-disabled`', 'Глобально типово + користувацькі порти доступу'],
          ['`bpdufilter default` (глобально)', 'Будь-який BPDU приходить на Edge-порт', 'Знімає PortFast, обробляє BPDU звичайним STP', 'Опційний тихий глобальний режим для edge'],
          ['`bpdufilter enable` (інтерфейс)', 'Н/З — відкидає всі Rx/Tx BPDU', 'Мовчки ігнорує BPDU (створює петлі L2!)', 'Уникати; лише крайня демаркація з оператором'],
          ['`guard root`', 'Вищий BPDU надходить на порт', 'Переводить VLAN/порт у `root-inconsistent` (BLK)', 'Даунлінки розподілу та стики зі сторонніми мережами'],
          ['`guard loop`', 'BPDU зникають на порту Root/Alternate', 'Переводить порт у `loop-inconsistent` (BLK)', 'Не-Designated P2P міжкомутаторні транки']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перемикання Rapid-PVST+ між двома комутаторами завмирає на 30 секунд попри `spanning-tree mode rapid-pvst`',
          causes: [
            'Один транковий інтерфейс узгодив напівдуплекс (або працює через не-P2P медіаконвертер), змусивши RSTP виставити тип `Shr` (Shared) і вимкнути Proposal/Agreement.',
            'На порту кінцевого пристрою був відсутній `portfast edge`, затримуючи перехід на два Forward Delay.'
          ],
          resolution: [
            'Перевірте стовпець Type у `show spanning-tree vlan <id>`; шукайте `Shr` замість `P2p` або відсутній прапорець `Edge` на портах хостів.',
            'Усуньте розбіжність дуплексу (`speed/duplex` auto) або застосуйте `spanning-tree link-type point-to-point` на справжніх P2P-транках комутаторів і `spanning-tree portfast edge` на портах серверів/ПК.'
          ]
        },
        {
          symptom: 'Міні-комутатор підрядника замкнув дві настінні розетки в переговорній, і жоден тригер `bpduguard` у `err-disable` не спрацював',
          causes: [
            'Раніше під час траблшутингу на цих портах доступу залишили інтерфейсний `spanning-tree bpdufilter enable`, який приглушив вхідні BPDU.',
            'Або некерований споживчий комутатор/хаб прозоро пропускає петлю, взагалі не формуючи власних BPDU.'
          ],
          resolution: [
            'Негайно приберіть `no spanning-tree bpdufilter enable` (`show running-config | inc bpdufilter`) та покладайтеся на глобальний `spanning-tree portfast edge bpduguard default`.',
            'Поєднуйте BPDU Guard із вхідним `storm-control broadcast level 2.00` + `storm-control action shutdown`, щоб миттєво ізолювати навіть некеровані комутатори, які фільтрують BPDU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому RSTP не може виконати субсекундну збіжність Proposal/Agreement, якщо транковий лінк узгодив напівдуплекс (`Shr`)?',
          a: 'Синхронізація Proposal/Agreement виходить із того, що кабель з’єднує лише два комутатори, тож низхідне блокування (`sync`) гарантує відсутність прихованого третього моста під час миттєвого переходу. Напівдуплекс переводить RSTP у режим `Shared` (`Shr`), де на сегменті може бути кілька пристроїв, що вимикає Proposal/Agreement і повертає застарілі 30-секундні таймери Listening/Learning.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть різницю в поведінці між глобальним `spanning-tree portfast bpdufilter default` та інтерфейсним `spanning-tree bpdufilter enable`.',
          a: 'Глобальний `bpdufilter default` спочатку приглушує вихідні BPDU на edge-портах PortFast, але в ту ж мить, як приходить вхідний BPDU, IOS-XE знімає PortFast і безпечно повертає порт до звичайної участі в STP. Інтерфейсний `spanning-tree bpdufilter enable` безумовно й мовчки відкидає УСІ вхідні та вихідні BPDU — повністю вимикаючи захист STP і провокуючи важкі петлі комутації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому флапуючий порт користувача без PortFast спричиняє сплески втрат юнікастних пакетів на зовсім інших комутаторах того ж кампусного VLAN?',
          a: 'У застарілому 802.1D (і в Rapid-PVST+, якщо на порту хоста забули `portfast edge`) кожен перехід link-up/down генерує Topology Change Notification (TCN). У 802.1D Root Bridge розсилає прапори TC, скорочуючи таймер старіння CAM із 300 секунд до 15 секунд (`Forward Delay`), що масово очищує валідні MAC-записи та перетворює звичайний юнікаст на флуд невідомого юнікасту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим відрізняються ролі портів Alternate і Backup у RSTP (802.1w) і чому порт Backup майже не зустрічається в сучасних комутованих кампусах?',
          a: 'Порт Alternate отримує кращий/резервний BPDU до Root Bridge від *іншого* сусіднього комутатора та слугує миттєвим резервом для Root Port. Порт Backup отримує BPDU, переданий *тим самим* комутатором у спільному домені колізій (наприклад, два порти комутатора, увімкнені в один некерований хаб) — що майже не трапляється в сучасних повнодуплексних кампусах точка-точка.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Вимірювання Proposal/Agreement RSTP проти відкату Shared та флуду TCN',
        objectives: [
          'Простежити субсекундну збіжність `P2p` проти 30-секундної затримки `Shr` у Rapid-PVST+.',
          'Порівняти поведінку глобального `bpduguard` із `guard root` та перевірити лічильники `TCN`.'
        ],
        steps: [
          'Налаштуйте Rapid-PVST+ (`priority 4096/8192`) у трикутнику з 3 комутаторів (`SW1-Core`, `SW2-Dist`, `SW3-Access`) і підтвердьте лінки `P2p`.',
          'Від’єднайте `SW1-SW3` та виміряйте субсекундний перехід Alternate-порту `SW3`; повторіть тест, примусово задавши `spanning-tree link-type shared` на одному транку, щоб зафіксувати 30-секундну паузу.',
          'Приберіть `portfast edge` на симульованому флапуючому порту робочої станції й простежте зростання лічильників TC у `show spanning-tree detail` на `SW1` і `SW2`; потім відновіть `portfast edge bpduguard default`.'
        ]
      }
    },
    {
      title: 'Korporacyjny STP, Rapid-PVST+ i wewnętrzna mechanika zbieżności RSTP',
      designBrief:
        'Opanuj szybką synchronizację Proposal/Agreement według 802.1w, odróżniaj strażniki edge/root/loop od niebezpiecznego interfejsowego `bpdufilter` i wyeliminuj zalewanie ruchem unicast wywoływane przez TCN.',
      overview:
        'Większość awarii warstwy 2 w kampusie wynika nie z uszkodzeń sprzętu, lecz z błędnie rozumianych timerów Spanning Tree, łączy half-duplex cofających RSTP do 30-sekundowych opóźnień 802.1D, brakujących flag `portfast edge` powodujących czyszczenie tablic CAM przez TCN między budynkami lub błędnie zastosowanego `bpdufilter` tworzącego ciche pętle L2. Zrozumienie ról portów RSTP, uzgadniania Proposal/Agreement i interakcji zabezpieczeń utrzymuje determinizm warstwy 2 nawet po wpięciu nieautoryzowanych przełączników.',
      keyConcepts: [
        {
          term: '802.1D (Blocking/Listening/Learning) vs 802.1w (Discarding/Learning/Forwarding)',
          detail:
            'Starszy 802.1D odczekuje `MaxAge (20s)` + `Listening (15s)` + `Learning (15s)` = do 50 sekund przy awariach pośrednich. RSTP (802.1w) / Rapid-PVST+ łączy stany Blocking/Disabled/Listening w `Discarding`, uznaje 3 utracone ramki hello (`6s`) za wygaśnięcie sąsiada i osiąga zbieżność w milisekundach przez aktywną synchronizację.'
        },
        {
          term: 'Uzgadnianie Proposal/Agreement i powrót do Shared half-duplex',
          detail:
            'Szybka zbieżność RSTP wymaga `link-type point-to-point` (automatycznie na łączach full-duplex). Nadrzędny przełącznik Designated wysyła Proposal BPDU; przełącznik podrzędny blokuje (`sync`) wszystkie niebrzegowe porty Designated, akceptuje nowy Root Port, odsyła Agreement BPDU i przełącza się natychmiast. Jeśli łącze działa w half-duplex (`Shared`), Proposal/Agreement jest wyłączone i zbieżność spada do 2x Forward Delay (`30s`).'
        },
        {
          term: 'Role portów Root, Designated, Alternate, Backup i Edge',
          detail:
            'Root Port to najlepsza ścieżka do Root; Designated Port przekazuje ruch w stronę segmentów podrzędnych; Alternate Port utrzymuje ważną ścieżkę zapasową do Root przez INNEGO sąsiada (natychmiastowy następca w RSTP); Backup Port utrzymuje redundantne łącze do TEGO SAMEGO współdzielonego segmentu koncentratora (odbiera własne ramki BPDU przełącznika); Edge (`portfast edge`) podłącza hosty końcowe i nigdy nie wywołuje TCN.'
        },
        {
          term: 'BPDU Guard vs globalny BPDU Filter i zagrożenie interfejsowego BPDU Filter',
          detail:
            'Globalny `spanning-tree portfast edge bpduguard default` przełącza w `err-disabled` każdy port brzegowy po odebraniu BPDU (ścisła ochrona przed pętlami). Globalny `bpdufilter default` tłumi wychodzące BPDU na portach brzegowych, *dopóki* nie nadejdzie BPDU, po czym bezpiecznie usuwa PortFast i włącza zwykły STP. Interfejsowy `spanning-tree bpdufilter enable` ślepo odrzuca WSZYSTKIE przychodzące i wychodzące BPDU — wyłączając STP i tworząc natychmiastową pętlę po podpięciu przełącznika.'
        },
        {
          term: 'Skracanie starzenia CAM przez TCN (`300s -> 15s`) i czyszczenie MAC w RSTP',
          detail:
            'W 802.1D każde przełączenie niebrzegowego portu dostępowego wysyła TCN do Root Bridge, który ustawia flagę TC na `MaxAge + ForwardDelay (35s)` — zmuszając każdy przełącznik w VLAN-ie do skrócenia starzenia MAC z 300s do 15s i powodując w całym kampusie zalewanie nieznanym ruchem unicast. RSTP naprawia to, generując TC WYŁĄCZNIE przy przejściu portów niebrzegowych *do Forwarding* (nigdy przy rozłączeniu) i natychmiast czyszcząc MAC z portów niebrzegowych oprócz portu odbierającego TC.'
        }
      ],
      architectureDetails: [
        'Deterministyczne umieszczanie Root i Secondary: nigdy nie zostawiaj domyślnego priorytetu `32768` na przełącznikach dystrybucyjnych. Skonfiguruj główny rdzeń/dystrybucję z `spanning-tree vlan 1-4094 priority 4096` oraz zapasowy z `8192` (zgodnie z aktywnymi bramami HSRP/VRRP), a także włącz globalnie `spanning-tree mode rapid-pvst` wraz ze `spanning-tree extend system-id`.',
        'Wzajemne wykluczanie i rozmieszczenie strażników: włącz globalnie `spanning-tree portfast edge default` oraz `spanning-tree portfast edge bpduguard default` w szafach dostępowych; umieszczaj `spanning-tree guard root` WYŁĄCZNIE na portach dystrybucji w dół do dostępu/wykonawców (blokuje lepsze BPDU w `root-inconsistent` bez zrywania prawidłowych trunków); umieszczaj `spanning-tree guard loop` na trunkowych uplinkach Root/Alternate. Root Guard i Loop Guard nie mogą współistnieć na tym samym interfejsie.',
        'Warunki wstępne i ograniczenia platformowe: Rapid-PVST+ na Catalyst 9300/9500 skaluje się sprawnie do ~128–256 aktywnych instancji VLAN przed wzrostem obciążenia CPU płaszczyzny sterowania (powyżej ~256 VLAN stosuj MSTP). Nigdy nie włączaj `spanning-tree portfast edge` na trunkach między przełącznikami ani do wirtualnych przełączników hypervisorów z STP, i nigdy nie konfiguruj interfejsowego `spanning-tree bpdufilter enable` na gniazdach dostępowych użytkowników.',
        'Ryzyko operacyjne i deterministyczny rollback: przełączenie `spanning-tree mode` z `pvst` na `rapid-pvst` albo nałożenie `guard root` na źle dobranym uplinku może wywołać krótką rekonwergencję lub zablokować produkcyjne VLAN-y w stanie `root-inconsistent`. Wykonaj kopię zapasową (`copy running-config flash:pre-stp.cfg`), sprawdź dupleks łączy (`P2p` w `show spanning-tree`) przed przełączeniem i wycofaj natychmiast przez `no spanning-tree guard root` lub `configure replace flash:pre-stp.cfg force`, jeśli pojawi się nieoczekiwane blokowanie.'
      ],
      cliTitles: [
        'Utwardzanie Rapid-PVST+ i rozmieszczenie strażników na Catalyst 9300/9500',
        'Audyt ról STP, burz TCN i stanów mechanizmów ochronnych'
      ],
      expected:
        'Simulated evidence: `show spanning-tree vlan 120` zgłasza `Spanning tree enabled protocol rstp`, typy łączy `P2p` na wszystkich trunkach między przełącznikami, `P2p Edge` na portach dostępowych użytkowników, zero portów `root-inconsistent` lub `loop-inconsistent` oraz stabilny `Topology change count` w `show spanning-tree detail`.',
      comparisonTable: {
        title: 'Macierz trybów STP i ochrony portów warstwy 2 (IOS-XE 17.15)',
        headers: ['Funkcja / Tryb', 'Warunek wyzwolenia', 'Akcja przy naruszeniu', 'Bezpieczne umiejscowienie na interfejsie'],
        rows: [
          ['Rapid-PVST+ (802.1w)', 'Stan łącza P2P full-duplex', 'Subsekundowa synchronizacja Proposal/Agreement', 'Globalnie w kampusie <= 128 VLAN'],
          ['`portfast edge bpduguard`', 'Dowolna ramka BPDU na porcie Edge', 'Natychmiast przełącza port w `err-disabled`', 'Globalnie domyślnie + porty dostępowe użytkowników'],
          ['`bpdufilter default` (globalny)', 'Dowolna ramka BPDU na porcie Edge', 'Zdejmuje PortFast, obsługuje BPDU zwykłym STP', 'Opcjonalny cichy tryb globalny dla edge'],
          ['`bpdufilter enable` (interfejs)', 'Nd. — odrzuca wszystkie Rx/Tx BPDU', 'Po cichu ignoruje BPDU (tworzy pętle L2!)', 'Unikać; jedynie skrajna demarkacja operatorska'],
          ['`guard root`', 'Na port dociera lepsze BPDU', 'Przełącza VLAN/port w `root-inconsistent` (BLK)', 'Porty dystrybucji w dół i styki z podmiotami trzecimi'],
          ['`guard loop`', 'Zanik BPDU na porcie Root/Alternate', 'Przełącza port w `loop-inconsistent` (BLK)', 'Niedesignowane trunki P2P między przełącznikami']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełączanie Rapid-PVST+ między dwoma przełącznikami zatrzymuje się na 30 sekund mimo `spanning-tree mode rapid-pvst`',
          causes: [
            'Jeden interfejs trunkowy wynegocjował half-duplex (lub biegnie przez nie-P2P konwerter mediów), wymuszając w RSTP typ `Shr` (Shared) i wyłączając Proposal/Agreement.',
            'Port urządzenia końcowego nie posiadał `portfast edge`, opóźniając przejście o dwa czasy Forward Delay.'
          ],
          resolution: [
            'Sprawdź kolumnę Type w `show spanning-tree vlan <id>`; poszukaj `Shr` zamiast `P2p` lub braku flagi `Edge` na portach hostów.',
            'Napraw niezgodność dupleksu (`speed/duplex` auto) albo ustaw `spanning-tree link-type point-to-point` na prawdziwych trunkach P2P przełączników i `spanning-tree portfast edge` na portach serwerów/PC.'
          ]
        },
        {
          symptom: 'Mini-przełącznik podwykonawcy spiął w pętlę dwa gniazda ścienne w sali konferencyjnej bez żadnego zablokowania `bpduguard` w `err-disable`',
          causes: [
            'Wcześniejsze prace diagnostyczne pozostawiły interfejsowe `spanning-tree bpdufilter enable` na tych portach dostępowych, wycinając przychodzące BPDU.',
            'Alternatywnie niezarządzalny przełącznik/hub konsumencki nie generuje ani nie przekazuje ramek BPDU, tworząc przezroczystą pętlę.'
          ],
          resolution: [
            'Usuń natychmiast `no spanning-tree bpdufilter enable` (`show running-config | inc bpdufilter`) i polegaj na globalnym `spanning-tree portfast edge bpduguard default`.',
            'Połącz BPDU Guard z wejściowym `storm-control broadcast level 2.00` + `storm-control action shutdown`, aby natychmiast odizolować nawet niezarządzalne przełączniki filtrujące BPDU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego RSTP nie wykonuje subsekundowej zbieżności Proposal/Agreement, jeśli łącze trunkowe wynegocjuje half-duplex (`Shr`)?',
          a: 'Synchronizacja Proposal/Agreement zakłada, że przewód współdzielą wyłącznie dwa przełączniki, więc zablokowanie strony podrzędnej (`sync`) gwarantuje brak ukrytego trzeciego mostu mogącego zapętlić ruch przy natychmiastowym przejściu. Tryb half-duplex wymusza w RSTP stan `Shared` (`Shr`), gdzie na segmencie może być wiele stacji, wyłączając Proposal/Agreement i cofając do 30-sekundowych timerów Listening/Learning.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij różnicę zachowania między globalnym `spanning-tree portfast bpdufilter default` a interfejsowym `spanning-tree bpdufilter enable`.',
          a: 'Globalny `bpdufilter default` tłumi początkowo wychodzące BPDU na brzegowych portach PortFast, ale w chwili odebrania przychodzącego BPDU IOS-XE zdejmuje PortFast i bezpiecznie przywraca port do normalnego STP. Interfejsowy `spanning-tree bpdufilter enable` bezwarunkowo i po cichu odrzuca WSZYSTKIE przychodzące i wychodzące BPDU — całkowicie wyłączając ochronę STP i wywołując ciężkie pętle L2.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego niestabilny port użytkownika bez PortFast wywołuje skokowe straty pakietów unicast na niepowiązanych przełącznikach w tym samym kampusowym VLAN-ie?',
          a: 'W klasycznym 802.1D (oraz w Rapid-PVST+, jeśli pominięto `portfast edge` na porcie hosta) każde przejście link-up/down wywołuje Topology Change Notification (TCN). W 802.1D Root Bridge rozgłasza flagi TC skracające starzenie CAM z 300 sekund do 15 sekund (`Forward Delay`), czyszcząc prawidłowe wpisy MAC w całej sieci i zamieniając zwykły ruch unicast w zalewanie nieznanego unicastu.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różnią się role portów Alternate i Backup w RSTP (802.1w) i dlaczego port Backup prawie nigdy nie występuje w nowoczesnych sieciach kampusowych?',
          a: 'Port Alternate odbiera lepsze/zapasowe BPDU do Root Bridge od *innego* sąsiedniego przełącznika i służy jako natychmiastowe zastępstwo dla Root Port. Port Backup odbiera BPDU wysłane przez *ten sam* przełącznik we wspólnej domenie kolizyjnej (np. dwa porty przełącznika wpięte w jeden niezarządzalny hub) — co jest rzadkością we współczesnych sieciach punkt-punkt full-duplex.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Pomiar RSTP Proposal/Agreement vs tryb Shared i zalewanie TCN',
        objectives: [
          'Zaobserwować subsekundową zbieżność `P2p` vs 30-sekundowe opóźnienie `Shr` w Rapid-PVST+.',
          'Porównać działanie globalnego `bpduguard` z `guard root` oraz zweryfikować liczniki `TCN`.'
        ],
        steps: [
          'Skonfiguruj Rapid-PVST+ (`priority 4096/8192`) w trójkącie 3 przełączników (`SW1-Core`, `SW2-Dist`, `SW3-Access`) i potwierdź łącza `P2p`.',
          'Rozłącz `SW1-SW3` i zmierz subsekundowe przełączenie portu Alternate na `SW3`; powtórz test po wymuszeniu `spanning-tree link-type shared` na jednym trunku, obserwując 30-sekundowe zatrzymanie.',
          'Usuń `portfast edge` na symulowanym niestabilnym porcie stacji roboczej i obserwuj wzrost liczników TC w `show spanning-tree detail` na `SW1` i `SW2`; przywróć `portfast edge bpduguard default`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. c9k-l2-mstp-regions-boundaries
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-l2-mstp-regions-boundaries',
    {
      title: 'Мультивендорні регіони MSTP (802.1s) та збої на межах CST',
      designBrief:
        'Проєктуйте мультивендорні регіони IEEE 802.1s MSTP із точним збігом Name/Revision/MD5 digest, розрізняйте CIST Root від Regional Root та усувайте блокування меж PVST+ Simulation (`PVST_Inc`).',
      overview:
        'Коли кампус перевищує 250 VLAN або з’єднує комутатори Cisco Catalyst, Aruba AOS-CX, Arista EOS і Juniper EX поверх транків Layer 2, Rapid-PVST+ упирається в навантаження CPU та міжвендорну несумісність. Протокол IEEE 802.1s Multiple Spanning Tree Protocol (MSTP) вирішує обидві проблеми, відокремлюючи кількість VLAN від екземплярів STP — однак розбіжність дайджесту навіть на один VLAN непомітно розколює регіон, а підключення шаф Rapid-PVST+ до ядра MSTP активує жорсткі правила PVST+ Simulation, які блокують цілі транки при інверсії пріоритетів Root.',
      keyConcepts: [
        {
          term: '3 обов’язкові критерії збігу регіону MST (Name, Revision, MD5 Digest)',
          detail:
            'Два комутатори належать до одного регіону MST ЛИШЕ тоді, коли всі три атрибути збігаються побітово: (1) конфігураційне `name` (чутливе до регістру, до 32 байтів), (2) номер `revision` (`0–65535` — зверніть увагу: revision ніколи не розсилає мапінги автоматично як VTP!), та (3) дайджест HMAC-MD5, обчислений за всією таблицею прив’язки 4096 VLAN до екземплярів. Додавання або перенесення навіть ОДНОГО VLAN на одному комутаторі змінює його дайджест і викидає його в ізольований регіон.'
        },
        {
          term: 'IST (Instance 0) проти внутрішніх екземплярів MST (`MSTI 1..N`)',
          detail:
            'Кожен нерозподілений VLAN типово потрапляє в Instance 0 — Internal Spanning Tree (IST). MSTI `1` і `2` існують ЛИШЕ всередині локального регіону MST і ніколи не передаються за його межі; натомість увесь регіон MST презентує себе зовнішнім комутаторам як один логічний міст у Common and Internal Spanning Tree (CIST) через Instance 0.'
        },
        {
          term: 'CIST Root проти CIST Regional Root',
          detail:
            '`CIST Root` — єдиний комутатор із найнижчим Bridge ID у всьому кампусі Layer 2 (включно із зовнішніми комутаторами CST/PVST+). Кожен регіон MST додатково обирає `CIST Regional Root` — граничний комутатор усередині цього регіону з найнижчою *зовнішньою* вартістю шляху до CIST Root (за рівності — найнижчий внутрішній BID). Зовнішня вартість шляху змінюється ЛИШЕ на межах регіонів, а внутрішня нарощується всередині регіону.'
        },
        {
          term: 'Правила межі PVST+ Simulation (`PVST_Inc` / `%SPANTREE-2-PVSTSIM_FAIL`)',
          detail:
            'Коли регіон MST з’єднується з комутатором Cisco Rapid-PVST+, MST запускає PVST Simulation на граничних портах (`Bound(PVST)`), реплікуючи IST BPDU у кожен VLAN. Cisco вимагає виконання двох суворих правил: (1) якщо CIST Root розташований УСЕРЕДИНІ регіону MST, MST CIST Root ПОВИНЕН мати кращий пріоритет на VLAN 1 І на КОЖНОМУ VLAN 2–4094 (жоден комутатор PVST+ не може мати нижчий пріоритет у жодному VLAN); (2) якщо CIST Root розташований ЗЗОВНІ в домені PVST+, VLAN 1 PVST+ мусить бути глобальним CIST Root І всі VLAN 2+ у домені PVST+ повинні мати суворо кращий (нижчий) пріоритет, ніж VLAN 1 (`PVST_Inc` спрацьовує щоразу, коли VLAN 2+ суперечить власнику Root у VLAN 1).'
        },
        {
          term: 'Детермінована стратегія міграції з Rapid-PVST+ на MSTP',
          detail:
            'Ніколи не переводьте робоче ядро розподілу в MSTP без попередньої підготовки `spanning-tree mst configuration` (Name, Revision, діапазонів VLAN для MSTI 1/2) на КОЖНОМУ комутаторі заздалегідь — налаштування таблиці MST НЕ активує MST, доки не виконано `spanning-tree mode mst`. Мігруйте від Ядра назовні (або від краю всередину з узгодженими пріоритетами CIST), щоб межі PVST Simulation лишалися детермінованими на кожній хвилі робіт.'
        }
      ],
      architectureDetails: [
        'Рекомендований корпоративний поділ екземплярів: прописуйте мапінг VLAN однаково на кожному MST-комутаторі навіть там, де ще не всі VLAN присутні (наприклад, `instance 1 vlan 10-999` із пріоритетом Primary Core `4096`, `instance 2 vlan 1000-4094` із пріоритетом Secondary Core `4096`, лишаючи Instance 0 для IST/VLAN 1 та службових VLAN). Розміщення `CIST Root` (`mst 0 priority 4096`) усередині ядра гарантує, що жоден граничний не-MST комутатор не перехопить роль CIST Root.',
        'Гігієна міжвендорних меж: при стикуванні Catalyst MSTP із Aruba AOS-CX, Arista EOS чи Juniper EX під MSTP примусово задавайте однаковий `spanning-tree pathcost method long` у ВСІХ вендорів (`32-bit` 802.1t), щоб `10G` (`2000`), `25G` (`800`) та `100G` (`200`) обчислювалися ідентично з обох боків. При підключенні Juniper EX на типовому RSTP (один екземпляр CST) до ядра Catalyst переведіть Juniper на MSTP або приберіть зайві VLAN / задайте ядру Catalyst чіткий єдиний пріоритет CIST `0`/`4096`, уникаючи конфліктів між по-VLAN PVST+ та CST.',
        'Передумови та платформні обмеження: Catalyst 9300/9500 підтримує до 65 екземплярів MST (`0–64`), хоча 2–4 екземпляри (`0`, `1`, `2`) покривають 99% потреб балансування в корпоративній мережі. Пам’ятайте, що попереднє введення `spanning-tree mst configuration` проходить без втрат у режимі `rapid-pvst`, тоді як перемикання `spanning-tree mode mst` спричиняє коротку перезбіжність L2 (1–3с) на активних транках. Ніколи не залишайте граничний комутатор PVST+ із кращим пріоритетом (наприклад, `vlan 50 priority 0`), ніж MST CIST Root у ядрі (`priority 4096`), інакше граничні порти миттєво заблокуються у стані `PVST_Inc`!',
        'Операційний ризик і детермінований відкат (rollback): додавання навіть одного нового VLAN орендаря в екземпляр MST вимагає оновлення `spanning-tree mst configuration` на *кожному* комутаторі регіону в межах одного оркестрованого пушу — доти НЕ створюйте/не пропускайте цей VLAN на міжрегіональних транках і не розділяйте мапінг. Тримайте знімок до міграції (`copy running-config flash:pre-mst.cfg`); якщо PVST Simulation блокує робочі транки під час міграції, негайно відкотіть граничний комутатор (`spanning-tree mode rapid-pvst`) або скоригуйте конфліктний пріоритет VLAN для миттєвого відновлення пересилання.'
      ],
      cliTitles: [
        'Стандартизована конфігурація регіону MSTP для ядра Catalyst 9500 та доступу 9300',
        'Валідація дайджесту MST, CIST Regional Root і діагностика PVST Simulation'
      ],
      expected:
        'Simulated evidence: `show spanning-tree mst configuration digest` видає ідентичний 32-символьний hex-рядок MD5 digest на всіх комутаторах регіону; `show spanning-tree mst 0` визначає `SW-CORE-1` одночасно як CIST Root і Regional Root, а `show spanning-tree mst interface Port-channel10` показує `Bound(RSTP)` або `Bound(PVST)` у стані `FWD` без жодних прапорів `*PVST_Inc`.',
      comparisonTable: {
        title: 'Матриця взаємодії регіонів та меж MSTP',
        headers: ['Сценарій', 'Збіг Name / Rev / Digest?', 'Результуюча топологія STP', 'Операційний симптом / Ризик'],
        rows: [
          ['Сусіди всередині регіону', 'Точний збіг усіх 3', 'Повноцінні екземпляри MSTI 0, 1, 2 активні', 'Оптимальний розподіл навантаження за екземплярами'],
          ['Зсув 1 VLAN у мапінгу 1 комутатора', 'Name/Rev збігаються, MD5 різний', 'Викинутий в окремий регіон MST', 'Граничні порти втрачають видимість MSTI; блокування лише за IST'],
          ['MST Core (`prio 4096`) -> Rapid-PVST+ Edge (`prio 32768`)', 'Межа (`Bound(PVST)`)', 'Валідна PVST Simulation', 'MST CIST Root чисто керує всіма VLAN'],
          ['MST Core (`prio 4096`) -> Rapid-PVST+ Edge (`VLAN 50 prio 0`)', 'Конфлікт на межі', '`%SPANTREE-2-PVSTSIM_FAIL`', 'Граничний порт блокується у стані `BKN* (*PVST_Inc)`'],
          ['Cisco MSTP <-> Arista/Aruba/Juniper MSTP', 'Точний збіг + `long` pathcost', 'Безшовний мультивендорний регіон', 'Єдина мультивендорна збіжність 802.1s/802.1t']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Граничний транк MSTP у бік комутатора Rapid-PVST+ переходить у `BKN* (*PVST_Inc)` і блокує весь трафік VLAN',
          causes: [
            'Низхідний комутатор Rapid-PVST+ анонсує вищий пріоритет (наприклад, `priority 0` або `4096` із меншим MAC) у VLAN 50, тоді як ядро MST володіє Root для VLAN 1 / IST.',
            'Або пріоритет MST CIST Root залишили на типовому `32768`, порушивши узгодженість володіння Root між VLAN 1 і VLAN >1 на межі.'
          ],
          resolution: [
            'Виконайте `show spanning-tree mst interface <port>` та `show logging | inc PVSTSIM`, щоб підтвердити `Bound(PVST)` і `*PVST_Inc`.',
            'Забезпечте ядру MST (`instance 0`) суворо кращий пріоритет (`0` або `4096`) порівняно з УСІМА VLAN на низхідному комутаторі Rapid-PVST+ (підніміть пріоритети на краю Rapid-PVST+ до `16384` або `32768`), після чого `*PVST_Inc` зникне автоматично.'
          ]
        },
        {
          symptom: 'Трафік VLAN 300 іде неоптимальним шляхом через ядро MST, хоча `show spanning-tree mst configuration` показує однакові Name і Revision 10',
          causes: [
            'Один комутатор розподілу прив’язав `vlan 300` до Instance 2, тоді як партнер прив’язав `vlan 300` до Instance 1 (або залишив у Instance 0), змінивши його MD5 digest.',
            'Комутатор випав у власний регіон MST, змусивши всі міжрегіональні шляхи згортатися виключно до Instance 0 (IST).'
          ],
          resolution: [
            'Виконайте `show spanning-tree mst configuration digest` на кожному комутаторі будівлі та порівняйте 16-байтний MD5 hex-рядок.',
            'Виправте таблицю відповідності VLAN-до-екземпляра всередині `spanning-tree mst configuration` на відхиленому комутаторі до повного збігу всіх дайджестів і відновлення єдиного форвардингу MSTI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два комутатори MSTP можуть мати ідентичні `name` та `revision 10`, але мовчки опинитися в різних регіонах MST і згорнутися в IST?',
          a: 'Належність до регіону MSTP перевіряє HMAC-MD5 дайджест усієї таблиці мапінгу 4096 VLAN на екземпляри разом із Name і Revision (номер revision НЕ поширює таблиці й не розв’язує конфліктів). Якщо хоча б ОДИН VLAN прив’язаний до іншого екземпляра на одному комутаторі, його MD5 digest змінюється, і сусіди сприймають його як зовнішній регіон MST під керуванням лише Instance 0 (CIST).',
          difficulty: 'Principal'
        },
        {
          q: 'Розрізняйте `CIST Root` та `CIST Regional Root` у корпоративній мережі з двома окремими регіонами MST і зовнішнім комутатором RSTP.',
          a: '`CIST Root` — це єдиний глобальний комутатор із найнижчим Bridge ID серед усіх з’єднаних регіонів та зовнішніх доменів CST/RSTP. Кожен регіон MST незалежно обирає власний `CIST Regional Root` — граничний комутатор усередині регіону з найнижчою зовнішньою вартістю шляху до глобального CIST Root (за рівності — найнижчий внутрішній BID).',
          difficulty: 'Principal'
        },
        {
          q: 'Що викликає `%SPANTREE-2-PVSTSIM_FAIL` (`*PVST_Inc`) на межі Catalyst 9500 MSTP із шафою Rapid-PVST+ і чому не можна вимикати перевірку симуляції глобально?',
          a: 'PVST Simulation перевіряє, чи узгоджені по-VLAN BPDU від Rapid-PVST+ щодо володіння Root відносно VLAN 1 / IST. Коли регіон MST тримає CIST Root у VLAN 1, отримання кращого BPDU в будь-якому іншому VLAN (наприклад, VLAN 50 priority 0) від комутатора PVST+ порушує узгодженість симуляції та блокує порт (`*PVST_Inc`) для запобігання прихованій петлі у VLAN. Виправляйте ієрархію пріоритетів замість вимкнення захисту симуляції.',
          difficulty: 'Principal'
        },
        {
          q: 'Як мігрувати живий 20-комутаторний кампус із Rapid-PVST+ на MSTP без тривалої петлі або розколу дайджесту посеред змін?',
          a: 'Завчасно підготуйте ідентичну `spanning-tree mst configuration` (`name`, `revision` та однакові карти `instance` VLAN) і `spanning-tree pathcost method long` на ВСІХ 20 комутаторах, поки вони лишаються в режимі `rapid-pvst` (цілком без перерв). Далі задайте пріоритет Root `instance 0` (`4096`) на ядрі, перемкніть спочатку ядро на `spanning-tree mode mst` (тоді шафи Rapid-PVST+ чисто працюють через PVST Simulation) і послідовно переводьте шафи доступу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Налагодження розколу MD5-дайджесту MSTP та блокування межі PVST+ Simulation',
        objectives: [
          'Перевірити ідентичність MD5-дайджестів у регіоні MST і навмисно спричинити/усунути розкол дайджесту через 1 VLAN.',
          'Перевірити взаємодію межі Rapid-PVST+ із MSTP та усунути `*PVST_Inc` без вимкнення захисту STP.'
        ],
        steps: [
          'Налаштуйте ідентичні `name`, `revision 10` та діапазони `instance 1`/`2` на Core-1, Core-2 і Dist-1; підтвердьте збіг hex-рядків у `show spanning-tree mst configuration digest`.',
          'Перемістіть один VLAN (`vlan 220`) з `instance 1` в `instance 2` лише на Dist-1; простежте, як `show spanning-tree mst interface` перекласифікує аплінки до Core як міжрегіональні межі `Bound(MST)`.',
          'Відновіть дайджест Dist-1, підключіть Acc-1 у `rapid-pvst` із `spanning-tree vlan 50 priority 0`, зафіксуйте `%SPANTREE-2-PVSTSIM_FAIL` (`*PVST_Inc`) та усуньте збій, піднявши пріоритет VLAN 50 на Acc-1 до `32768`.'
        ]
      }
    },
    {
      title: 'Wielowendorowe regiony MSTP (802.1s) i awarie granic CST',
      designBrief:
        'Projektuj wielowendorowe regiony IEEE 802.1s MSTP z dokładnym dopasowaniem Name/Revision/MD5 digest, odróżniaj CIST Root od Regional Root i rozwiązuj blokady granic PVST+ Simulation (`PVST_Inc`).',
      overview:
        'Gdy kampus przekracza 250 VLAN-ów lub łączy przełączniki Cisco Catalyst, Aruba AOS-CX, Arista EOS i Juniper EX po trunkach warstwy 2, Rapid-PVST+ załamuje się pod obciążeniem CPU i niezgodnościami między producentami. IEEE 802.1s Multiple Spanning Tree Protocol (MSTP) rozwiązuje oba problemy, oddzielając liczbę VLAN-ów od instancji STP — jednak rozbieżność skrótu nawet o jeden VLAN po cichu rozbija region, a łączenie szaf Rapid-PVST+ z rdzeniem MSTP uruchamia ścisłe reguły PVST+ Simulation blokujące całe trunki przy odwróceniu priorytetów Root.',
      keyConcepts: [
        {
          term: '3 obowiązkowe kryteria zgodności regionu MST (Name, Revision, MD5 Digest)',
          detail:
            'Dwa przełączniki należą do tego samego regionu MST WYŁĄCZNIE wtedy, gdy wszystkie trzy atrybuty zgadzają się co do bitu: (1) nazwa konfiguracji `name` (rozróżnia wielkość liter, do 32 bajtów), (2) numer `revision` (`0–65535` — uwaga: rewizja nigdy nie rozgłasza mapowań jak VTP!) oraz (3) skrót HMAC-MD5 obliczony dla całej tablicy 4096 VLAN-ów do instancji. Dodanie lub przeniesienie choćby JEDNEGO VLAN-u na jednym przełączniku zmienia jego skrót i wyrzuca go do osobnego regionu.'
        },
        {
          term: 'IST (Instance 0) vs wewnętrzne instancje MST (`MSTI 1..N`)',
          detail:
            'Każdy niezmapowany VLAN domyślnie trafia do Instance 0, czyli Internal Spanning Tree (IST). MSTI `1` i `2` istnieją WYŁĄCZNIE wewnątrz swojego lokalnego regionu MST i nigdy nie są wysyłane poza jego granice; zamiast tego cały region MST przedstawia się zewnętrznym przełącznikom jako jeden logiczny most uczestniczący w Common and Internal Spanning Tree (CIST) poprzez Instance 0.'
        },
        {
          term: 'CIST Root vs CIST Regional Root',
          detail:
            '`CIST Root` to pojedynczy przełącznik o najniższym Bridge ID w całym kampusie warstwy 2 (włącznie z zewnętrznymi przełącznikami CST/PVST+). Każdy region MST dodatkowo wybiera `CIST Regional Root` — brzegowy przełącznik w tym regionie o najniższym *zewnętrznym* koszcie ścieżki do CIST Root (rozstrzygany najniższym wewnętrznym BID). Zewnętrzny koszt ścieżki zmienia się WYŁĄCZNIE na granicach regionów, podczas gdy koszt wewnętrzny rośnie wewnątrz regionu.'
        },
        {
          term: 'Reguły granicy PVST+ Simulation (`PVST_Inc` / `%SPANTREE-2-PVSTSIM_FAIL`)',
          detail:
            'Gdy region MST łączy się z przełącznikiem Cisco Rapid-PVST+, MST uruchamia PVST Simulation na portach granicznych (`Bound(PVST)`), powielając IST BPDU do każdego VLAN-u. Cisco wymusza dwie ścisłe reguły: (1) Jeśli CIST Root leży WEWNĄTRZ regionu MST, MST CIST Root MUSI wygrywać na VLAN 1 ORAZ na KAŻDYM VLAN 2–4094 (żaden przełącznik PVST+ nie może mieć niższego priorytetu w żadnym VLAN-ie); (2) Jeśli CIST Root leży NA ZEWNĄTRZ w domenie PVST+, VLAN 1 w PVST+ musi być globalnym CIST Root ORAZ VLAN-y 2+ w domenie PVST+ muszą mieć ściśle lepszy (niższy) priorytet niż VLAN 1 (`PVST_Inc` wyzwala się zawsze, gdy VLAN 2+ przeczy własności Root dla VLAN 1).'
        },
        {
          term: 'Deterministyczna strategia migracji z Rapid-PVST+ do MSTP',
          detail:
            'Nigdy nie przełączaj działającego rdzenia dystrybucyjnego bezpośrednio na MSTP przed wcześniejszym przygotowaniem `spanning-tree mst configuration` (Name, Revision, zakresów VLAN dla MSTI 1/2) na KAŻDYM przełączniku — wpisanie mapy MST NIE aktywuje MST do chwili wykonania `spanning-tree mode mst`. Migruj od Rdzenia na zewnątrz (lub od brzegu do środka przy wyrównanych priorytetach CIST), aby granice PVST Simulation pozostały deterministyczne w każdej fazie prac.'
        }
      ],
      architectureDetails: [
        'Zalecany podział instancji w sieci korporacyjnej: mapuj VLAN-y spójnie na każdym przełączniku MST nawet na jednostkach nieposiadających jeszcze każdego VLAN-u (np. `instance 1 vlan 10-999` z priorytetem Primary Core `4096`, `instance 2 vlan 1000-4094` z priorytetem Secondary Core `4096`, rezerwując Instance 0 dla IST/VLAN 1 i nieprzypisanych VLAN-ów sterujących). Umieszczenie `CIST Root` (`mst 0 priority 4096`) bezpiecznie wewnątrz rdzenia chroni przed przejęciem CIST Root przez brzegowe przełączniki spoza MST.',
        'Higiena granic międzywendorowych: łącząc Catalyst MSTP z Aruba AOS-CX, Arista EOS lub Juniper EX w MSTP, wymuś identyczne `spanning-tree pathcost method long` u WSZYSTKICH dostawców (`32-bit` 802.1t), aby `10G` (`2000`), `25G` (`800`) oraz `100G` (`200`) liczyły się identycznie po obu stronach. Przy styku z Juniper EX działającym na domyślnym RSTP (jedna instancja CST) przestaw Junipera na MSTP lub ogranicz VLAN-y poza natywnym / ustaw czysty pojedynczy priorytet CIST `0`/`4096` na rdzeniu Catalyst, unikając niezgodności per-VLAN PVST+ vs CST.',
        'Warunki wstępne i ograniczenia platformowe: Catalyst 9300/9500 obsługuje do 65 instancji MST (`0–64`), choć 2–4 instancje (`0`, `1`, `2`) pokrywają 99% potrzeb równoważenia ruchu w firmie. Pamiętaj, że wstępne wprowadzenie `spanning-tree mst configuration` jest bezprzerwowe w trybie `rapid-pvst`, natomiast zmiana `spanning-tree mode mst` wywołuje krótką rekonwergencję L2 (1–3s) na aktywnych trunkach. Nigdy nie zostawiaj brzegowego przełącznika PVST+ z niższym priorytetem (np. `vlan 50 priority 0`) niż rdzeniowy MST CIST Root (`priority 4096`), gdyż porty graniczne natychmiast zablokują się w `PVST_Inc`!',
        'Ryzyko operacyjne i deterministyczny rollback: dodanie choćby jednego nowego VLAN-u dzierżawcy do instancji MST wymaga aktualizacji `spanning-tree mst configuration` na *każdym* przełączniku w regionie w tym samym oknie automatyzacji — do tego czasu NIE twórz/nie dopuszczaj tego VLAN-u na trunkach międzyregionalnych ani nie rozdzielaj mapowania. Zachowaj kopię sprzed migracji (`copy running-config flash:pre-mst.cfg`); jeśli PVST Simulation zablokuje produkcyjne trunki podczas migracji, cofnij przełącznik graniczny (`spanning-tree mode rapid-pvst`) lub skoryguj kolidujący priorytet VLAN, aby natychmiast przywrócić przekazywanie.'
      ],
      cliTitles: [
        'Standaryzowana konfiguracja regionu MSTP dla rdzenia Catalyst 9500 i dostępu 9300',
        'Walidacja skrótu MST, CIST Regional Root i diagnostyka PVST Simulation'
      ],
      expected:
        'Simulated evidence: `show spanning-tree mst configuration digest` zwraca identyczny 32-znakowy skrót szesnastkowy MD5 na wszystkich przełącznikach w regionie; `show spanning-tree mst 0` wskazuje `SW-CORE-1` jako CIST Root i Regional Root jednocześnie, a `show spanning-tree mst interface Port-channel10` raportuje `Bound(RSTP)` lub `Bound(PVST)` w stanie `FWD` bez żadnych flag `*PVST_Inc`.',
      comparisonTable: {
        title: 'Macierz interakcji regionów i granic MSTP',
        headers: ['Scenariusz', 'Zgodność Name / Rev / Digest?', 'Wynikowa topologia STP', 'Objaw operacyjny / Ryzyko'],
        rows: [
          ['Sąsiedzi wewnątrz regionu', 'Dokładna zgodność wszystkich 3', 'Pełne instancje MSTI 0, 1, 2 aktywne', 'Optymalne równoważenie ruchu per instancja'],
          ['Rozjazd 1 VLAN w mapie 1 przełącznika', 'Name/Rev zgodne, MD5 inny', 'Wyrzucenie do osobnego regionu MST', 'Porty graniczne tracą widoczność MSTI; blokowanie tylko po IST'],
          ['MST Core (`prio 4096`) -> Rapid-PVST+ Edge (`prio 32768`)', 'Granica (`Bound(PVST)`)', 'Prawidłowa PVST Simulation', 'MST CIST Root czysto zarządza wszystkimi VLAN-ami'],
          ['MST Core (`prio 4096`) -> Rapid-PVST+ Edge (`VLAN 50 prio 0`)', 'Konflikt na granicy', '`%SPANTREE-2-PVSTSIM_FAIL`', 'Port graniczny blokuje się w stanie `BKN* (*PVST_Inc)`'],
          ['Cisco MSTP <-> Arista/Aruba/Juniper MSTP', 'Dokładna zgodność + `long` pathcost', 'Płynny wielowendorowy region', 'Jednolita wielowendorowa zbieżność 802.1s/802.1t']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Graniczny trunk MSTP w stronę przełącznika Rapid-PVST+ wchodzi w `BKN* (*PVST_Inc)` i odrzuca cały ruch VLAN',
          causes: [
            'Podrzędny przełącznik Rapid-PVST+ rozgłasza lepszy priorytet (np. `priority 0` lub `4096` z niższym MAC) dla VLAN 50, podczas gdy rdzeń MST posiada Root dla VLAN 1 / IST.',
            'Alternatywnie priorytet MST CIST Root pozostał na domyślnym `32768` i przegrał spójność własności Root między VLAN 1 a VLAN >1 na granicy.'
          ],
          resolution: [
            'Uruchom `show spanning-tree mst interface <port>` oraz `show logging | inc PVSTSIM`, aby potwierdzić `Bound(PVST)` i `*PVST_Inc`.',
            'Zapewnij rdzeniowi MST (`instance 0`) ściśle lepszy priorytet (`0` lub `4096`) niż WSZYSTKIE VLAN-y na podrzędnym przełączniku Rapid-PVST+ (podnieś priorytety po stronie Rapid-PVST+ do `16384` lub `32768`), co automatycznie wyczyści `*PVST_Inc`.'
          ]
        },
        {
          symptom: 'Ruch dla VLAN 300 wybiera nieoptymalną ścieżkę przez rdzeń MST mimo że `show spanning-tree mst configuration` pokazuje zgodne Name i Revision 10',
          causes: [
            'Jeden przełącznik dystrybucyjny przypisał `vlan 300` do Instance 2, podczas gdy partner przypisał `vlan 300` do Instance 1 (lub pominął w Instance 0), zmieniając jego skrót MD5.',
            'Przełącznik wypadł do własnego regionu MST, wymuszając zwijanie wszystkich ścieżek międzyregionalnych wyłącznie na Instance 0 (IST).'
          ],
          resolution: [
            'Uruchom `show spanning-tree mst configuration digest` na każdym przełączniku w budynku i porównaj 16-bajtowy ciąg szesnastkowy MD5.',
            'Popraw tabelę mapowania VLAN-do-instancji wewnątrz `spanning-tree mst configuration` na rozjechanym przełączniku aż do identyczności wszystkich skrótów i przywrócenia spójnego MSTI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa przełączniki MSTP mogą mieć dokładnie tę samą nazwę `name` i `revision 10`, a mimo to po cichu trafić do osobnych regionów MST i zwinąć się do IST?',
          a: 'Przynależność do MSTP weryfikuje skrót HMAC-MD5 całej tablicy mapowania 4096 VLAN-ów na instancje wraz z Name i Revision (numery rewizji NIE rozsyłają mapowań ani nie rozstrzygają remisów). Jeśli choćby JEDEN VLAN mapuje się na inną instancję na jednym przełączniku, jego skrót MD5 zmienia się i sąsiedzi traktują ten przełącznik jako zewnętrzną granicę regionu MST rządzoną wyłącznie przez Instance 0 (CIST).',
          difficulty: 'Principal'
        },
        {
          q: 'Odróżnij `CIST Root` od `CIST Regional Root` w sieci korporacyjnej posiadającej dwa oddzielne regiony MST oraz zewnętrzny przełącznik RSTP.',
          a: '`CIST Root` to pojedynczy globalny przełącznik o najniższym Bridge ID wśród wszystkich połączonych regionów oraz zewnętrznych domen CST/RSTP. Każdy region MST niezależnie wybiera własny `CIST Regional Root`, którym jest przełącznik brzegowy wewnątrz tego regionu o najniższym zewnętrznym koszcie ścieżki do globalnego CIST Root (rozstrzygany najniższym wewnętrznym BID).',
          difficulty: 'Principal'
        },
        {
          q: 'Co wywołuje `%SPANTREE-2-PVSTSIM_FAIL` (`*PVST_Inc`) na granicy Catalyst 9500 MSTP z szafą Rapid-PVST+ i dlaczego nie wolno globalnie wyłączać sprawdzania symulacji?',
          a: 'PVST Simulation weryfikuje, czy wszystkie ramki BPDU per-VLAN z Rapid-PVST+ zgadzają się co do własności Root względem VLAN 1 / IST. Gdy region MST utrzymuje CIST Root w VLAN 1, odebranie lepszego BPDU dla dowolnego innego VLAN-u (np. VLAN 50 priority 0) od przełącznika PVST+ narusza spójność symulacji i blokuje port (`*PVST_Inc`), zapobiegając niewykrytej pętli per-VLAN. Napraw hierarchię priorytetów zamiast wyłączać zabezpieczenie symulacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zmigrować działający 20-przełącznikowy kampus z Rapid-PVST+ na MSTP bez wywoływania długotrwałej pętli lub rozszczepienia skrótu w trakcie zmian?',
          a: 'Przygotuj wstępnie identyczną sekcję `spanning-tree mst configuration` (`name`, `revision` oraz identyczne mapy `instance` VLAN) wraz ze `spanning-tree pathcost method long` na WSZYSTKICH 20 przełącznikach, gdy wciąż pracują w trybie `rapid-pvst` (całkowicie bezprzerwowo). Następnie ustaw priorytet Root dla `instance 0` (`4096`) w rdzeniu, przełącz rdzeń na `spanning-tree mode mst` jako pierwszy (szafy Rapid-PVST+ komunikują się czysto przez PVST Simulation), a potem kolejno migruj szafy dostępowe.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Debugowanie rozszczepienia skrótu MD5 w MSTP i blokady granicznej PVST+ Simulation',
        objectives: [
          'Zweryfikować identyczność skrótów MD5 w regionie MST oraz celowo wywołać/naprawić rozjazd skrótu o 1 VLAN.',
          'Sprawdzić współdziałanie granicy Rapid-PVST+ z MSTP i rozwiązać `*PVST_Inc` bez wyłączania ochrony STP.'
        ],
        steps: [
          'Skonfiguruj identyczne `name`, `revision 10` i zakresy `instance 1`/`2` na Core-1, Core-2 i Dist-1; potwierdź identyczne ciągi szesnastkowe w `show spanning-tree mst configuration digest`.',
          'Przenieś jeden VLAN (`vlan 220`) z `instance 1` do `instance 2` wyłącznie na Dist-1; zaobserwuj, jak `show spanning-tree mst interface` przeklasyfikuje uplinki do Core jako międzyregionalne granice `Bound(MST)`.',
          'Przywróć skrót Dist-1, podłącz Acc-1 w `rapid-pvst` ze `spanning-tree vlan 50 priority 0`, zaobserwuj `%SPANTREE-2-PVSTSIM_FAIL` (`*PVST_Inc`) i usuń problem, podnosząc priorytet VLAN 50 na Acc-1 do `32768`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. c9k-l2-lacp-state-machine
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-l2-lacp-state-machine',
    {
      title: 'Кінцевий автомат LACP (802.3ad / 802.1AX), Partner System ID та таймери',
      designBrief:
        'Опануйте узгодження 802.1AX LACP (`active/passive`, System ID, Operational Key, Port State `0x3D/0x3F`), запобігайте split-brain із подвійними Partner ID на MEC і безпечно налаштовуйте `lacp rate fast` проти повільних таймерів навколо ISSU/xFSU.',
      overview:
        'LACP (IEEE 802.3ad / 802.1AX) перетворює сліпі фізичні Ethernet-транки на самоперевірювані узгоджені пучки — проте інженери досі втрачають половину серверних і кампусних аплінків, коли статичний `mode on` маскує переплутані патч-корди, коли партнери MLAG/SVL оголошують різні Partner System ID або коли надмірно агресивні таймери `lacp rate fast` (`1s/3s`) обрушують Port-Channel під час перемикань площини керування ISSU/xFSU. Вільне читання прапорів `show lacp internal` і `show lacp neighbor` перетворює діагностику LACP на 30-секундну вправу.',
      keyConcepts: [
        {
          term: 'Узгодження Active / Passive проти ризиків статичного `mode on`',
          detail:
            'У LACP `mode active` безумовно ініціює LACPDU, а `mode passive` відповідає лише після отримання валідних LACPDU (збираються `active+active` або `active+passive`; `passive+passive` ніколи не збереться). Статичний `channel-group X mode on` не надсилає жодних керуючих кадрів — отже, підключення Member 2 до хибного комутатора непомітно створює петлі або 50% blackhole без переведення порту в Suspended.'
        },
        {
          term: 'Actor проти Partner System ID, Operational Key та Hex Port State',
          detail:
            'Кожен порт анонсує Actor System ID (`2-byte System Priority + 6-byte System MAC`), Operational Key (обчислюється локально з channel-group/швидкості/дуплексу) та Port ID (`2-byte Port Priority + 2-byte Port Number`). У `show lacp neighbor` прапори `SA` = Slow Active (`30s/90s`), `FA` = Fast Active (`1s/3s`), а Port State `0x3D` (`0x3F` для Fast) підтверджує активні біти Synchronization, Collecting та Distributing (`CD` / bundled `P`).'
        },
        {
          term: 'Єдиний Partner System ID у SVL/MEC проти подвійних ID при split-brain',
          detail:
            'Коли стек доступу C9300 підключає два лінки до Chassis 1 і два до Chassis 2 ядра C9500 SVL, обидва шасі SVL МАЮТЬ оголошувати ідентичний логічний LACP Partner System ID. Якщо SVL не об’єднався (або сторонній MLAG втратив peer-sync / один кабель встромили в автономний комутатор), C9300 бачить два різні Partner Dev ID і переводить меншість лінків у `(I)` Independent або `(s)` Suspended.'
        },
        {
          term: 'Ризики `lacp rate fast` (`1s/3s`) проти повільних (`30s/90s`) для CPU під час ISSU/xFSU',
          detail:
            '`lacp rate fast` просить партнера надсилати LACPDU що `1s` (таймаут за `3s` після 3 пропусків), прискорюючи виявлення «тихих»/оптичних збоїв порівняно з типовими `30s`/`90s`. Проте під час перезавантаження площини керування xFSU на Catalyst 9300 або навантаженого перемикання ISSU, якщо пауза перевищує ~2.5–3 секунди, `lacp rate fast` провокує хибні 3-секундні таймаути LACP — тому `lacp rate normal` (`30s/90s`) + апаратний carrier-drop / UDLD безпечніші там, де планується xFSU/ISSU, якщо сусід не позбавлений швидкої детекції втрати сигналу.'
        },
        {
          term: 'IOS-XE `port-channel min-links`, `lacp max-bundle` і Hot-Standby',
          detail:
            'На Catalyst 9000 IOS-XE `port-channel min-links <1-8>` (на відміну від NX-OS `lacp min-links`) чисто вимикає логічний `Port-channel`, якщо кількість активних портів падає нижче порогу — запускаючи миттєве перемаршрутування IGP/BGP/STP замість перевантаження єдиного деградованого лінка. `lacp max-bundle <1-8>` обмежує активних учасників (`P`), переводячи надлишкові лінки в Hot-Standby (`H`), обраних за `(lacp port-priority, port-number)` на комутаторі-майстрі System-ID.'
        }
      ],
      architectureDetails: [
        'Детермінований вибір майстра LACP і резервних лінків: стандартизуйте `lacp system-priority 100` (менше значення перемагає типове `32768`) на комутаторах розподілу/ядра, щоб саме ядро детерміновано керувало вибором активних і hot-standby портів `lacp max-bundle` у бік серверів і шаф доступу. Завжди ставте `mode active` з ОБОХ боків, щоб помилкові кросування безпечно падали в Suspended `(s)` / Individual `(I)`, а не в петлю.',
        'Розшифрування прапорів `show etherchannel summary` і `show lacp neighbor`: справні зібрані порти показують `(P)` у `show etherchannel summary` та `bndl` (`0x3D` або `0x3F`) у таблицях LACP. Статус `(I)` Stand-alone означає, що на іншому боці статичний `mode on` або взагалі немає налаштування (`lacp` не приймається); `(s)` Suspended означає розбіжність Partner System ID / Operational Key (`wrong switch`) або перевищення `lacp max-bundle`; `(H)` Hot-standby позначає справний резервний лінк в очікуванні відмови активного учасника.',
        'Передумови та платформні обмеження: Catalyst 9300/9500 підтримує до 8 активних учасників LACP (`max-bundle 8`) і до 16 налаштованих фізичних інтерфейсів на один Port-Channel (`8` активних + `8` hot-standby). Пам’ятайте, що `lacp rate fast` задається на фізичному інтерфейсі-учаснику (`interface Twe1/0/1`), а `port-channel min-links` і `lacp max-bundle` — під `interface Port-channelX`; перевіряйте `max-bundle >= min-links`. Не вмикайте `lacp rate fast` масово на 100+ шафах із xFSU без перевірки таймінгів паузи площини керування у Release Notes.',
        'Операційний ризик і детермінований відкат (rollback): зміна режиму `channel-group` із `on` на `active` або додавання `port-channel min-links` на одиночному аплінку короткочасно перериває пучок, доки обидва боки не обміняються LACPDU. Плануйте зміни по черзі на резервованих аплінках, перевіряйте в `show etherchannel summary` наявність принаймні одного альтернативного шляху й за потреби миттєво відкочуйте `no port-channel min-links` або `configure replace`, якщо драйвер сервера не підтримує LACP.'
      ],
      cliTitles: [
        'Політика LACP Min-Links, Max-Bundle і таймерів на Catalyst 9500/9300',
        'Аудит кінцевого автомата LACP, Partner System ID та Operational Key'
      ],
      expected:
        'Simulated evidence: `show lacp neighbor` показує ідентичний Partner `Dev ID` (напр., `100, 0200.0000.0010`), однаковий `Oper Key` (`0xA`), прапори `SA` (або `FA`) та `Port State` `0x3D` (`0x3F` fast) на зібраних учасниках `Twe1/1/1–2` (`P`), тоді як `Twe2/1/1` чисто перебуває в Hot-standby (`H`).',
      comparisonTable: {
        title: 'Матриця режимів EtherChannel, таймерів LACP і станів учасників (IOS-XE 17.15)',
        headers: ['Атрибут / Прапор', 'Поведінка та таймінги протоколу', 'Операційний ризик / Сценарій застосування'],
        rows: [
          ['`mode active` + `mode active`', 'Обидва боки активно надсилають LACPDU', 'Золотий стандарт; запобігає прихованим петлям при помилковій комутації'],
          ['`mode passive` + `mode active`', 'Passive чекає на Active LACPDU перед відповіддю', 'Припустимо лише коли партнер точно Active (`passive+passive` не працює)'],
          ['`mode on` (статичний)', 'Нуль LACPDU; сліпо тримає порти UP', 'Антипатерн; помилка 1 кабелю мовчки петляє або робить blackhole'],
          ['`lacp rate normal` (типовий `SA`)', '1 LACPDU кожні 30s; таймаут 90s', 'Низький CPU; безпечно переживає паузи перемикань xFSU/ISSU'],
          ['`lacp rate fast` (`FA`)', '1 LACPDU кожну 1s; таймаут 3s', 'Швидке виявлення зависань; ризик хибного флапу під час xFSU'],
          ['Прапори `(P)` / `(H)` / `(s)` / `(I)`', 'Bundled / Hot-Standby / Suspended / Stand-alone', '`(I)` = немає LACP партнера; `(s)` = конфлікт Partner ID або ключа']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два плеча подвійного LACP-пучка сервера або C9300 переходять у `(s)` Suspended на одному шасі з різними Partner Dev ID',
          causes: [
            'Один із висхідних комутаторів втратив синхронізацію SVL/MLAG або був підключений до автономного третього комутатора, анонсуючи два окремі LACP System ID.',
            'Розійшовся LACP Operational Key між учасниками (наприклад, швидкість `10G` проти `25G` або напівдуплекс на одному плечі).'
          ],
          resolution: [
            'Виконайте `show lacp neighbor` на низхідному комутаторі та порівняйте стовпці `Priority` + `Dev ID` (Partner System ID) і `Oper Key` на всіх портах пучка.',
            'Відновіть синхронізацію висхідного кластера SVL/MLAG або перепідключіть помилково прокладений кабель до парного логічного комутатора, щоб усі учасники бачили однаковий Partner System ID.'
          ]
        },
        {
          symptom: 'Увесь LACP Port-Channel падає на 3–5 секунд під час оновлення ПЗ Catalyst 9300 xFSU попри подвійні аплінки',
          causes: [
            'На портах-учасниках було налаштовано `lacp rate fast` (таймаут `3s`), тоді як перезавантаження площини керування xFSU затримало генерацію LACPDU трохи довше 3 секунд.',
            'Висхідний сусід скинув пучок після 3 пропущених 1-секундних hello ще до відновлення площини керування xFSU.'
          ],
          resolution: [
            'Перевірте `show lacp counters` та `show lacp neighbor` на наявність таймаутів `FA` (`Fast Active`), що збігаються з часом перезавантаження.',
            'Або переведіть LACP на типові повільні таймери (`no lacp rate fast`) перед вікнами xFSU — покладаючись на фізичний розрив несучої + UDLD при обриві оптики — або перевірте `show xfsu eligibility` та застереження в Release Notes щодо швидких таймерів LACP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як прочитати вивід `show lacp neighbor`, коли один учасник показує `SA` з `Port State 0x3D`, а інший — `SP` з `Port State 0x05`?',
          a: '`SA` означає, що партнер просить повільні LACPDU (`30s`) у режимі Active, а `0x3D` (`0011 1101` у двійковому вигляді) підтверджує активність бітів Activity, Aggregatable, Synchronization, Collecting і Distributing (здоровий зібраний порт). `0x05` (`0000 0101`) вказує лише на Activity + Aggregatable — біти Synchronization, Collecting і Distributing дорівнюють `0`, що доводить відмову партнера додати цей порт у пучок (зазвичай через Partner System ID, Operational Key або ліміт max-bundle).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ввімкнення `lacp rate fast` (`1s/3s`) може спричинити ненавмисний простій під час оновлення Catalyst 9300 xFSU або навантаженого SVL ISSU?',
          a: 'Під час xFSU площина даних продовжує пересилати пакети, поки площина керування IOS-XE швидко перезавантажується; якщо передача LACPDU призупиниться майже на 3 секунди або довше, висхідний сусід, який чекає 1-секундних швидких hello, викидає пучок за таймаутом і опускає Port-Channel. Повільні таймери (`30s/90s`) чисто перекривають вікно xFSU, тоді як фізична втрата сигналу/UDLD усе одно дає субсекундне перемикання оптики.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається, якщо комутатор із `mode active` отримує нуль LACPDU на порту-учаснику, і чим поведінка `(I)` Stand-alone відрізняється від `(s)` Suspended?',
          a: 'Якщо партнер працює статично в `mode on` (або від’єднаний/неправильний VLAN), порт не отримує жодного LACPDU й переходить у `(I)` Stand-alone — тобто IOS-XE трактує його як окремий незгрупований порт, який МОЖЕ пропускати трафік (ризик петель STP при хибній конфігурації!). Натомість `(s)` Suspended повністю блокує пересилання, коли LACP виявляє конфлікт Partner System ID, невідповідність швидкості/ключа або надлишкові порти понад `lacp max-bundle`.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка точна різниця синтаксису на Catalyst 9000 IOS-XE порівняно з Nexus NX-OS для вимоги щонайменше 2 активних лінків перед підняттям `Port-channel 10`?',
          a: 'На Catalyst 9000 IOS-XE прописується `port-channel min-links 2` під `interface Port-channel10` (тоді як Nexus NX-OS використовує `lacp min-links 2`). Поєднуйте це з `lacp max-bundle` (`>= min-links`), щоб при падінні активних учасників нижче 2 увесь логічний Port-Channel чисто перейшов у down і викликав негайне перемаршрутування L2/L3.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Інспекція кінцевого автомата LACP, керування System ID і перемикання Min-Links',
        objectives: [
          'Перевірити бітові маски Port State `0x3D` проти `0x3F` на повільних і швидких таймерах LACP.',
          'Підтвердити роботу `lacp system-priority`, `lacp max-bundle 2`, `lacp port-priority` та `port-channel min-links 2`.'
        ],
        steps: [
          'Налаштуйте 3-лінковий пучок LACP (`mode active`) між Core-1 (`lacp system-priority 100`) та Access-1 (`32768`) із `lacp max-bundle 2` та `port-channel min-links 2`.',
          'Задайте `lacp port-priority 50` на двох лінках Core-1 та переконайтеся, що `show etherchannel summary` позначає їх `(P)`, а третій — `(H)` Hot-standby.',
          'Вимкніть одночасно два активні лінки, щоб лишився придатним лише 1 лінк; підтвердьте, що `Port-channel10` падає в `down` через порушення `min-links 2`, запобігаючи перевантаженню одного лінка.',
          'Увімкніть `lacp rate fast` на одній тестовій парі й зафіксуйте перехід у `show lacp neighbor` від `SA` (`0x3D`) до `FA` (`0x3F`).'
        ]
      }
    },
    {
      title: 'Automat stanów LACP (802.3ad / 802.1AX), Partner System ID i timery',
      designBrief:
        'Opanuj negocjację 802.1AX LACP (`active/passive`, System ID, Operational Key, Port State `0x3D/0x3F`), zapobiegaj split-brain z podwójnym Partner ID na MEC i bezpiecznie dobieraj `lacp rate fast` vs wolne timery przy ISSU/xFSU.',
      overview:
        'LACP (IEEE 802.3ad / 802.1AX) zamienia ślepe fizyczne trunki Ethernet w samoweryfikujące się, spójne wiązki — mimo to zespoły nadal tracą połowę uplinków serwerowych i dostępowych, gdy statyczne `mode on` maskuje źle wpięte kable, gdy pary MLAG/SVL rozgłaszają niespójne Partner System ID lub gdy zbyt agresywne timery `lacp rate fast` (`1s/3s`) zrywają Port-Channele podczas przełączeń płaszczyzny sterowania ISSU/xFSU. Biegłe czytanie flag `show lacp internal` i `show lacp neighbor` skraca diagnozę LACP do 30 sekund.',
      keyConcepts: [
        {
          term: 'Negocjacja Active / Passive vs zagrożenia statycznego `mode on`',
          detail:
            'W LACP `mode active` bezwarunkowo wysyła ramki LACPDU, podczas gdy `mode passive` odpowiada dopiero po otrzymaniu prawidłowych LACPDU (`active+active` lub `active+passive` zestawia wiązkę; `passive+passive` nigdy się nie zestawi). Statyczny `channel-group X mode on` nie wysyła żadnych ramek kontrolnych — więc wpięcie Member 2 do złego przełącznika po cichu tworzy pętle lub 50% blackhole bez zawieszenia portu.'
        },
        {
          term: 'Actor vs Partner System ID, Operational Key i szesnastkowy Port State',
          detail:
            'Każdy port ogłasza Actor System ID (`2-bajtowy System Priority + 6-bajtowy System MAC`), Operational Key (wyliczany lokalnie z channel-group/prędkości/dupleksu) oraz Port ID (`2-bajtowy Port Priority + 2-bajtowy Port Number`). W `show lacp neighbor` flagi `SA` = Slow Active (`30s/90s`), `FA` = Fast Active (`1s/3s`), a Port State `0x3D` (`0x3F` dla Fast) potwierdza aktywne bity Synchronization, Collecting i Distributing (`CD` / bundled `P`).'
        },
        {
          term: 'Jednolity Partner System ID w SVL/MEC vs rozszczepione podwójne ID',
          detail:
            'Gdy stos dostępowy C9300 łączy dwa łącza z Chassis 1 i dwa z Chassis 2 rdzenia C9500 SVL, obie obudowy SVL MUSZĄ ogłaszać identyczny logiczny LACP Partner System ID. Jeśli SVL nie scali się poprawnie (lub zewnętrzny MLAG utraci peer-sync / jedno łącze wpięto w samodzielny przełącznik), C9300 widzi dwa różne Partner Dev ID i przenosi mniejszość łączy w stan `(I)` Independent lub `(s)` Suspended.'
        },
        {
          term: 'Ryzyko CPU `lacp rate fast` (`1s/3s`) vs wolne (`30s/90s`) przy ISSU/xFSU',
          detail:
            '`lacp rate fast` żąda od partnera ramek LACPDU co `1s` (wygaśnięcie po `3s` i 3 brakujących ramkach), przyspieszając wykrywanie cichych usterek optyki względem domyślnych `30s`/`90s`. Jednak podczas przeładowania płaszczyzny sterowania xFSU na Catalyst 9300 lub obciążonego przełączenia ISSU trwającego powyżej ~2.5–3 sekund `lacp rate fast` ryzykuje fałszywym 3-sekundowym rozłączeniem LACP — dlatego `lacp rate normal` (`30s/90s`) + sprzętowe wykrycie zaniku nośnej / UDLD jest bezpieczniejsze przy planowanym xFSU/ISSU, chyba że partner nie ma szybkiej detekcji fizycznej.'
        },
        {
          term: 'IOS-XE `port-channel min-links`, `lacp max-bundle` oraz Hot-Standby',
          detail:
            'Na Catalyst 9000 IOS-XE `port-channel min-links <1-8>` (w odróżnieniu od NX-OS `lacp min-links`) czysto zamyka logiczny `Port-channel`, gdy liczba aktywnych portów w wiązce spadnie poniżej progu — wymuszając natychmiastowe przekierowanie IGP/BGP/STP zamiast wysycenia zdegradowanego pojedynczego łącza. `lacp max-bundle <1-8>` ogranicza liczbę aktywnych członków (`P`), umieszczając nadmiarowe łącza w trybie Hot-Standby (`H`) wybieranym przez `(lacp port-priority, port-number)` przełącznika nadrzędnego System-ID.'
        }
      ],
      architectureDetails: [
        'Deterministyczny projekt mistrza LACP i łączy zapasowych: ustandaryzuj `lacp system-priority 100` (niższa wartość wygrywa nad domyślnym `32768`) na przełącznikach dystrybucji/rdzenia, aby to rdzeń deterministycznie decydował o wyborze portów aktywnych i hot-standby `lacp max-bundle` dla serwerów i szaf dostępowych. Zawsze stosuj `mode active` po OBU stronach, aby błędne krosowania bezpiecznie spadały do Suspended `(s)` / Individual `(I)`, zamiast tworzyć pętle.',
        'Dekodowanie flag `show etherchannel summary` i `show lacp neighbor`: zdrowe zgrupowane porty pokazują `(P)` w `show etherchannel summary` i `bndl` (`0x3D` lub `0x3F`) w tabelach LACP. Stan `(I)` Stand-alone oznacza, że zdalna strona ma statyczne `mode on` lub brak konfiguracji (brak ramek `lacp`); `(s)` Suspended oznacza niezgodność Partner System ID / Operational Key (`wrong switch`) lub przekroczenie `lacp max-bundle`; `(H)` Hot-standby oznacza sprawną rezerwę czekającą na awarię aktywnego łącza.',
        'Warunki wstępne i ograniczenia platformowe: Catalyst 9300/9500 wspiera do 8 aktywnych członków LACP (`max-bundle 8`) oraz do 16 skonfigurowanych interfejsów na Port-Channel (`8` aktywnych + `8` hot-standby). Pamiętaj, że `lacp rate fast` konfiguruje się na fizycznym porcie członkowskim (`interface Twe1/0/1`), natomiast `port-channel min-links` i `lacp max-bundle` pod `interface Port-channelX`; zweryfikuj `max-bundle >= min-links`. NIE włączaj `lacp rate fast` globalnie w 100+ szafach aktualizowanych przez xFSU bez sprawdzenia czasów pauzy płaszczyzny sterowania w Release Notes.',
        'Ryzyko operacyjne i deterministyczny rollback: zmiana trybu `channel-group` z `on` na `active` lub dodanie `port-channel min-links` na działającym pojedynczym uplinku zrywa wiązkę na czas uzgodnienia LACPDU po obu stronach. Wdrażaj zmiany naprzemiennie na redundantnych uplinkach, upewnij się w `show etherchannel summary`, że co najmniej jedna alternatywna ścieżka przekazuje ruch, i wycofaj natychmiast przez `no port-channel min-links` lub `configure replace`, jeśli sterownik serwera nie wspiera LACP.'
      ],
      cliTitles: [
        'Polityka LACP Min-Links, Max-Bundle i timerów na Catalyst 9500/9300',
        'Audyt automatu stanów LACP, Partner System ID i Operational Key'
      ],
      expected:
        'Simulated evidence: `show lacp neighbor` wykazuje identyczny Partner `Dev ID` (np. `100, 0200.0000.0010`), identyczny `Oper Key` (`0xA`), flagi `SA` (lub `FA`) oraz `Port State` `0x3D` (`0x3F` fast) na zgrupowanych członkach `Twe1/1/1–2` (`P`), podczas gdy `Twe2/1/1` pozostaje czysto w trybie Hot-standby (`H`).',
      comparisonTable: {
        title: 'Macierz trybów EtherChannel, timerów LACP i stanów członków (IOS-XE 17.15)',
        headers: ['Atrybut / Flaga', 'Zachowanie i timery protokołu', 'Ryzyko operacyjne / Zastosowanie'],
        rows: [
          ['`mode active` + `mode active`', 'Obie strony aktywnie wysyłają LACPDU', 'Złoty standard; zapobiega cichym pętlom przy błędnym okablowaniu'],
          ['`mode passive` + `mode active`', 'Passive czeka na Active LACPDU przed odpowiedzią', 'Poprawne tylko gdy partner jest ściśle Active (`passive+passive` nie działa)'],
          ['`mode on` (statyczny)', 'Zero LACPDU; ślepo utrzymuje porty UP', 'Antywzorzec; błędne podpięcie 1 kabla cicho pętli lub wycina ruch'],
          ['`lacp rate normal` (domyślny `SA`)', '1 LACPDU co 30s; wygaśnięcie 90s', 'Niskie CPU; bezpiecznie przetrwa pauzy przełączeń xFSU/ISSU'],
          ['`lacp rate fast` (`FA`)', '1 LACPDU co 1s; wygaśnięcie 3s', 'Szybka detekcja zawieszeń; ryzyko fałszywego zerwania podczas xFSU'],
          ['Flagi `(P)` / `(H)` / `(s)` / `(I)`', 'Bundled / Hot-Standby / Suspended / Stand-alone', '`(I)` = brak LACP partnera; `(s)` = konflikt Partner ID lub klucza']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwie nogi dwutorowego serwera lub wiązki LACP C9300 spadają w `(s)` Suspended na jednej obudowie przy różnych Partner Dev ID',
          causes: [
            'Jeden z przełączników wyższych warstw utracił synchronizację SVL/MLAG lub został wpięty w samodzielny trzeci przełącznik, rozgłaszając dwa osobne LACP System ID.',
            'Niezgodny LACP Operational Key między członkami (np. prędkość `10G` vs `25G` lub half-duplex na jednej nodze).'
          ],
          resolution: [
            'Uruchom `show lacp neighbor` na przełączniku podrzędnym i porównaj kolumny `Priority` + `Dev ID` (Partner System ID) oraz `Oper Key` dla wszystkich portów.',
            'Przywróć synchronizację nadrzędnego klastra SVL/MLAG lub przepnij błędnie poprowadzony kabel do właściwego logicznego partnera, aby wszystkie nogi wiązki widziały ten sam Partner System ID.'
          ]
        },
        {
          symptom: 'Cały Port-Channel LACP odpada na 3–5 sekund podczas aktualizacji oprogramowania Catalyst 9300 xFSU mimo podwójnych uplinków',
          causes: [
            'Porty członkowskie miały włączone `lacp rate fast` (timeout `3s`), a przeładowanie płaszczyzny sterowania xFSU wstrzymało generację LACPDU na nieco ponad 3 sekundy.',
            'Nadrzędny sąsiad rozwiązał wiązkę po 3 utraconych 1-sekundowych hello zanim płaszczyzna sterowania xFSU powróciła.'
          ],
          resolution: [
            'Sprawdź `show lacp counters` i `show lacp neighbor` pod kątem timeoutów `FA` (`Fast Active`) zbiegających się z czasem przeładowania.',
            'Albo przestaw LACP na domyślne wolne timery (`no lacp rate fast`) przed oknami xFSU — polegając na fizycznym zaniku nośnej + UDLD dla włókien — albo uruchom `show xfsu eligibility` i zweryfikuj zastrzeżenia szybkich timerów LACP w Release Notes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak interpretować `show lacp neighbor`, gdy jeden członek pokazuje `SA` z `Port State 0x3D`, a inny `SP` z `Port State 0x05`?',
          a: '`SA` oznacza, że partner prosi o wolne ramki LACPDU (`30s`) w trybie Active, a `0x3D` (`0011 1101` binarnie) potwierdza aktywność bitów Activity, Aggregatable, Synchronization, Collecting i Distributing (zdrowa wiązka). `0x05` (`0000 0101` binarnie) wskazuje wyłącznie na Activity + Aggregatable — bity Synchronization, Collecting i Distributing wynoszą `0`, dowodząc, że partner odmówił włączenia tego portu do wiązki (zwykle z powodu Partner System ID, Operational Key lub limitu max-bundle).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego włączenie `lacp rate fast` (`1s/3s`) może wywołać niezamierzony przestój podczas aktualizacji Catalyst 9300 xFSU lub obciążonego SVL ISSU?',
          a: 'Podczas xFSU płaszczyzna danych nadal przekazuje ruch, gdy płaszczyzna sterowania IOS-XE szybko się restartuje; jeśli wysyłanie ramek LACPDU z płaszczyzny sterowania zatrzyma się blisko lub powyżej 3 sekund, nadrzędny sąsiad oczekujący 1-sekundowych szybkich hello uznaje wiązkę za wygasłą i zamyka Port-Channel. Wolne timery (`30s/90s`) płynnie przetrwają xFSU, podczas gdy utrata sygnału fizycznego/UDLD nadal wyzwala subsekundowe przełączenie światłowodu.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się dzieje, gdy przełącznik w trybie `mode active` nie odbiera żadnych LACPDU na porcie członkowskim, i dlaczego `(I)` Stand-alone zachowuje się inaczej niż `(s)` Suspended?',
          a: 'Jeśli partner używa statycznego `mode on` (lub jest odpięty/ma zły VLAN), port nie otrzymuje LACPDU i przechodzi w `(I)` Stand-alone — co oznacza, że IOS-XE traktuje go jako niezgrupowany port indywidualny MOGĄCY nadal przekazywać ruch (ryzyko pętli STP przy błędnej konfiguracji!). Z kolei `(s)` Suspended całkowicie wstrzymuje przekazywanie, gdy LACP wykryje sprzeczne Partner System ID, niezgodną prędkość/klucz lub nadmiarowe łącza ponad `lacp max-bundle`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest dokładna różnica składniowa między Catalyst 9000 IOS-XE a Nexus NX-OS przy wymuszaniu co najmniej 2 aktywnych łączy dla uruchomienia `Port-channel 10`?',
          a: 'Na Catalyst 9000 IOS-XE konfiguruje się `port-channel min-links 2` pod `interface Port-channel10` (natomiast Nexus NX-OS używa `lacp min-links 2`). Połącz to z `lacp max-bundle` (`>= min-links`), aby przy spadku liczby aktywnych członków poniżej 2 cały logiczny Port-Channel czysto przeszedł w stan down i wymusił natychmiastowe przekierowanie L2/L3.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inspekcja automatu stanów LACP, zarządzanie System ID i przełączanie Min-Links',
        objectives: [
          'Zweryfikować maski bitowe Port State `0x3D` vs `0x3F` przy wolnych i szybkich timerach LACP.',
          'Potwierdzić działanie `lacp system-priority`, `lacp max-bundle 2`, `lacp port-priority` oraz `port-channel min-links 2`.'
        ],
        steps: [
          'Skonfiguruj 3-łączową wiązkę LACP (`mode active`) między Core-1 (`lacp system-priority 100`) a Access-1 (`32768`) z `lacp max-bundle 2` i `port-channel min-links 2`.',
          'Ustaw `lacp port-priority 50` na dwóch łączach po stronie Core-1 i sprawdź w `show etherchannel summary`, że otrzymały `(P)`, a trzecie łącze `(H)` Hot-standby.',
          'Wyłącz oba aktywne łącza jednocześnie, zostawiając tylko 1 kwalifikujące się łącze; potwierdź, że `Port-channel10` spada do `down` z powodu naruszenia `min-links 2`, zapobiegając przeciążeniu pojedynczego łącza.',
          'Przełącz `lacp rate fast` na jednej parze testowej i obserwuj zmianę w `show lacp neighbor` z `SA` (`0x3D`) na `FA` (`0x3F`).'
        ]
      }
    }
  );

  // =========================================================================
  // 8. c9k-l2-etherchannel-load-balance
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-l2-etherchannel-load-balance',
    {
      title: 'Поляризація хешування EtherChannel, ліміт одного потоку та асиметричні збої пучків',
      designBrief:
        'Усувайте каскадну поляризацію хешування EtherChannel на Catalyst 9000 за допомогою `src-dst-mixed-ip-port`, розраховуйте пучки під обмеження одного потоку та симетрію степенів двійки й виявляйте часткові збої VLAN/MTU або односторонні відмови.',
      overview:
        'На папері Port-Channel 4x 25G має сукупну ємність 100 Gbps — проте команди експлуатації регулярно стикаються зі 100% відкиданням пакетів на одному лінку пучка, поки інші три завантажені менш ніж на 5%. Поляризація хешування між ярусами розподілу та ядра, наївні типові налаштування `src-dst-ip` або `src-mac`, непарна кількість лінків (3/5/6/7 учасників спотворюють 8-кошикові таблиці RBH), поодинокі «слонові» TCP/backup-потоки з обмеженням у 25G та асиметричне відставання VLAN/MTU на окремих учасниках пояснюють майже кожну аварію «примарного перевантаження пучка».',
      keyConcepts: [
        {
          term: 'Хешування потоків та стеля швидкості одного потоку',
          detail:
            'EtherChannel ніколи не розкидає пакети одного TCP/UDP-потоку різними лінками (щоб уникнути порушення порядку пакетів TCP). Кожен потік хешується в ОДИН кошик Result Bundle Hash (RBH) (`0–7`), жорстко обмежуючи будь-який один потік резервного копіювання чи реплікації БД швидкістю ОДНОГО фізичного лінка (напр., 25G усередині пучка 4x 25G на 100G).'
        },
        {
          term: 'Ентропія `src-dst-ip` проти `src-dst-mixed-ip-port`',
          detail:
            'Типове хешування `src-mac` або `src-dst-ip` повністю провалюється, коли трафік проходить через єдиний VIP міжмережевого екрана/NAT (`10.1.0.1` -> `10.20.0.50`) або один MAC шлюзу маршрутизатора: кожна сесія дає однаковий хеш і прибивається до 1 лінка. Перемикання на `port-channel load-balance src-dst-mixed-ip-port` змішує L2 MAC + L3 IP + L4 TCP/UDP-порти, рівномірно розкидаючи паралельні сесії на один VIP.'
        },
        {
          term: 'Каскадна поляризація хешування між рівнями кампусу',
          detail:
            'Коли комутатор доступу хешує `src-dst-ip` на 4-лінковий аплінк (обираючи Link 1 для групи потоків A), а комутатор розподілу використовує *той самий* алгоритм/зерно хешу на аналогічному 4-лінковому пучку до ядра, до Link 1 розподілу потрапляють ЛИШЕ потоки з кошика 0/4 — залишаючи паралельні лінки ядра недозавантаженими. Зміна кількості лінків або перехід на `src-dst-mixed-ip-port` (із власним апаратним XOR-зерном на кожному шасі) руйнує поляризацію.'
        },
        {
          term: 'Симетрія учасників за степенем двійки (`2, 4, 8` проти `3, 5, 6, 7`)',
          detail:
            'Апаратура Catalyst ділить трафік між 8-кошиковим кільцем RBH (або 16/256 внутрішніми слотами). При 2, 4 або 8 активних лінках кошики діляться порівну (`25%` на кожен при 4 лінках). При 3 лінках 8 кошиків розподіляються як `3 + 3 + 2` (`37.5% / 37.5% / 25%`) — постійно перевантажуючи два лінки на 50% більше, ніж третій!'
        },
        {
          term: 'Асиметричні часткові збої VLAN/MTU/односторонньої оптики на учасниках',
          detail:
            'Оскільки `LACP` перевіряє лише швидкість, дуплекс та Operational Key — а НЕ списки дозволених VLAN, MTU інтерфейсу чи односторонню справність оптики — помилкове редагування `switchport trunk allowed vlan` на ОДНОМУ порту-учаснику непомітно втрачає ~25%–50% потоків у пропущеному VLAN, поки `show etherchannel summary` оманливо показує зелені `(P)`.'
        }
      ],
      architectureDetails: [
        'Глобальна оптимізація та тестування хешу: завжди налаштовуйте `port-channel load-balance src-dst-mixed-ip-port` глобально на Catalyst 9200/9300/9400/9500/9600 (пам’ятайте, що Catalyst 9000 застосовує метод балансування глобально для всіх Port-Channel, а не індивідуально). Перед впровадженням перевірте розподіл через `test etherchannel load-balance interface port-channel <num> ip-l4port <src-ip> <dst-ip> <sport> <dport>`.',
        'Проєктування під реальність одного потоку та пучки степенів двійки: ніколи не обіцяйте 4x 10G як «40 Gbps канал для одного потоку резервного копіювання» — одна сесія SMB/HTTPS/реплікації впреться в жорстку стіну 10G. Коли один потік перевищує 10G/25G, переходьте на швидші фізичні інтерфейси (`1x 100G` або `2x 100G`) замість накопичення повільних лінків. Тримайте кількість активних учасників суворо на рівні `2`, `4` або `8`.',
        'Передумови та платформні обмеження: Catalyst 9000 вимагає ідентичної швидкості, дуплексу, MTU, native VLAN та списку дозволених VLAN транка на всіх фізичних учасниках (задавайте L2-атрибути транка безпосередньо на `interface Port-channelX`, щоб IOS-XE чисто поширив їх на кожного учасника). Врахуйте, що не-IP кадри (MPLS/ARP/чистий L2) автоматично використовують `src-dst-mac` при увімкненому `src-dst-mixed-ip-port`, а шифровані тунелі (IPsec/VXLAN) зі сталими зовнішніми портами/IP усе одно можуть концентруватися на одному лінку, якщо зовнішній `5-tuple` не варіюється.',
        'Операційний ризик і детермінований відкат (rollback): глобальна зміна `port-channel load-balance` застосовується в апаратурі на льоту без скидання Port-Channel, хоча активні потоки короткочасно перехешовуються між учасниками (можливий мілісекундний сплеск перестановки кадрів для поточних TCP-сесій під час 1-мс перемикання). Спочатку зафіксуйте базове завантаження по учасниках (`show interfaces counters`), застосуйте `port-channel load-balance src-dst-mixed-ip-port` у спокійне вікно й за потреби миттєво відкотіться через `no port-channel load-balance` (або попередній метод), якщо якесь застаріле обладнання виявиться чутливим до перехешування L4-портів.'
      ],
      cliTitles: [
        'Балансування навантаження змішаного L4-кортежу та гігієна учасників на Catalyst 9000',
        'Діагностика перекосу по учасниках, асиметричних лічильників та load-balance'
      ],
      expected:
        'Simulated evidence: `show etherchannel load-balance` підтверджує `src-dst-mixed-ip-port`, дві проби `test etherchannel load-balance`, які відрізняються лише вихідним TCP-портом (`51200` проти `51201`), обирають різні фізичні інтерфейси-учасники, а `show interfaces counters` підтверджує збалансовану швидкість пакетів/байтів на всіх 2 або 4 учасниках степеня двійки.',
      comparisonTable: {
        title: 'Алгоритми балансування навантаження EtherChannel та режими відмов на Catalyst 9000',
        headers: ['Метод', 'Вхідні параметри хешу', 'Ризик поляризації', 'Оптимальний сценарій розгортання'],
        rows: [
          ['`src-mac` / `src-dst-mac`', 'L2 Source / Dest MAC', 'Високий за L3-маршрутизаторами/SVI', 'Лише чистий L2-доступ із багатьма MAC хостів'],
          ['`src-ip` / `src-dst-ip`', 'L3 Source / Dest IP', 'Високий за NAT VIP, міжмережевими екранами та ярусами', 'Застарілий типовий метод; хибить на VIP екранів/СГД'],
          ['`src-dst-port`', 'Лише TCP/UDP-порти', 'Високий, коли весь трафік іде на порт 443', 'Уникати окремо без урахування IP'],
          ['`src-dst-mixed-ip-port`', 'L2 MAC + L3 IP + L4 Src/Dst Port', 'Найнижчий; усуває перекіс VIP та каскадів', 'Рекомендований стандарт для кампусів Catalyst 9000']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Один учасник Port-Channel 4x 25G досягає 98% TX зі скиданням на виході (output drops), тоді як інші три завантажені менш ніж на 8%',
          causes: [
            'Глобальне балансування залишено на `src-dst-ip` або `src-mac`, тоді як трафік іде між одним VIP NAT-екрана та одним балансувальником у ЦОД (або через ідентичний висхідний/низхідний хеш із поляризацією).',
            'Один «слоновий» потік реплікації на 25 Gbps вперся в стелю пропускної здатності одного учасника.'
          ],
          resolution: [
            'Перевірте `show etherchannel load-balance` і виконайте `show interfaces <member> | inc rate` для всіх 4 лінків; з’ясуйте, чи існує кілька паралельних TCP-потоків (`show flow monitor` / NetFlow).',
            'Увімкніть `port-channel load-balance src-dst-mixed-ip-port`, щоб розкидати багатопотоковий L4-трафік; якщо одна TCP-сесія тисне >25 Gbps, перейдіть на фізичні лінки 100G або багатопотокову передачу.'
          ]
        },
        {
          symptom: 'Половина всіх HTTPS-сесій у щойно доданому VLAN 250 зависає за таймаутом через 2-лінковий пучок LACP, тоді як VLAN 110 працює на 100%',
          causes: [
            'Інженер вручну прописав `switchport trunk allowed vlan add 250` лише на `Twe1/0/1` або тільки на Chassis 1 замість `interface Port-channel10`, створивши часткову невідповідність VLAN учасника.',
            'LACP далі тримає обидва порти зібраними `(P)`, оскільки списки VLAN не передаються в стандартних LACPDU.'
          ],
          resolution: [
            'Порівняйте `show interfaces trunk` по кожному фізичному порту-учаснику (`Twe1/0/1` проти `Twe1/0/2` / `Twe2/0/1`), а не перевіряйте лише `Po10`.',
            'Застосуйте `switchport trunk allowed vlan add 250` безпосередньо на `interface Port-channel10` (та ідентично на обох парних комутаторах), потім переконайтеся, що `show interfaces trunk` збігається на 100% на всіх учасниках.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому розширення EtherChannel з 2x 25G до 3x 25G може фактично спричинити гірший відносний перекіс на одному лінку, ніж 2x або перехід на 4x 25G?',
          a: 'Апаратура Catalyst хешує трафік по кільцю кошиків степеня двійки (8 слотів RBH). Два лінки ділять 8 слотів порівну (4+4 = 50%/50%), а чотири — порівну (2+2+2+2 = по 25%), тоді як три лінки дають нерівномірний розподіл `3+3+2` (`37.5% / 37.5% / 25%`) — навантажуючи два учасники на 50% більшою кількістю кошиків потоків, ніж третій.',
          difficulty: 'Principal'
        },
        {
          q: 'Простежте, як виникає каскадна поляризація хешування EtherChannel між пучком access-to-distribution та пучком distribution-to-core.',
          a: 'Якщо комутатор доступу хешує потоки на 4 аплінки до розподілу за `src-dst-ip` за модулем 4, усі пакети, що потрапляють на аплінк #1, мають однакові молодші біти хешу (`hash % 4 == 0`). Коли комутатор розподілу приймає ці пакети і запускає той самий хеш `src-dst-ip` за модулем 4 на свої 4 аплінки в ядро, усі ці потоки знову дають `0` і звалюються на лінк ядра #1, залишаючи лінки ядра #2–#4 порожніми.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо `show etherchannel summary` показує обидва порти 25G зібраними `(P)`, чому 50% трафіку в одному VLAN усе одно може мовчки зникати (blackhole)?',
          a: 'LACP перевіряє фізичний лінк, швидкість, дуплекс, Partner System ID та Operational Key — він НЕ перевіряє дозволені VLAN транка, MTU інтерфейсу чи односторонню працездатність волокна вбік від себе. Якщо `VLAN 250` відсутній у списку дозволених VLAN на одному учаснику (або один учасник відкидає jumbo-кадри 1500+ байт), кожен потік, що хешується на збійного учасника, мовчки зникає, поки інші 50% працюють.',
          difficulty: 'Senior'
        },
        {
          q: 'Як команда `test etherchannel load-balance` може довести покращення розподілу хешування ще до перемикання жодного фізичного кабелю?',
          a: 'Запуск `test etherchannel load-balance interface port-channel X ip-l4port <src> <dst> <sport> <dport>` напряму запитує реальний апаратний механізм хешування комутатора для змодельованого 5-кортежу. Зміна лише `<sport>` у кількох запусках показує, що всі проби б’ють в один і той самий порт при `src-dst-ip`, а після активації `port-channel load-balance src-dst-mixed-ip-port` миттєво розподіляються по різних фізичних портах-учасниках.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Усунення поляризації хешування та виявлення часткової невідповідності VLAN учасника',
        objectives: [
          'Довести прив’язку до одного VIP при `src-dst-ip` проти ентропії `src-dst-mixed-ip-port` через `test etherchannel load-balance`.',
          'Змоделювати пропуск VLAN на одному учаснику та виявити спричинений 50% blackhole через попортовий `show interfaces trunk`.'
        ],
        steps: [
          'Зберіть 4-лінковий LACP Port-Channel із типовим `src-dst-ip` і виконайте 4 проби `test etherchannel load-balance`, лишаючи IP незмінними й змінюючи вихідні TCP-порти `50001–50004`.',
          'Налаштуйте `port-channel load-balance src-dst-mixed-ip-port` і повторіть ті самі 4 проби, переконавшись у розподілі по різних фізичних портах.',
          'Тимчасово виключіть `vlan 250` лише на одному фізичному учаснику; переконайтеся, що `show etherchannel summary` далі показує `(P)` на всіх учасниках, поки 50% потоків VLAN 250 пропадають — далі виправте через `interface Port-channel`.'
        ]
      }
    },
    {
      title: 'Polaryzacja haszowania EtherChannel, limit pojedynczego przepływu i asymetryczne usterki wiązek',
      designBrief:
        'Wyeliminuj kaskadową polaryzację haszowania EtherChannel na Catalyst 9000 przez `src-dst-mixed-ip-port`, wymiaruj wiązki pod limit jednego przepływu i symetrię potęg 2 oraz wykrywaj częściowe błędy VLAN/MTU/jednokierunkowe.',
      overview:
        'Port-Channel 4x 25G zapewnia na papierze 100 Gbps łącznej przepustowości — a mimo to zespoły produkcyjne regularnie obserwują 100% odrzuceń pakietów na jednym łączu składowym, podczas gdy pozostałe trzy mają poniżej 5% obciążenia. Polaryzacja haszowania przez kolejne warstwy dystrybucji/rdzenia, naiwne domyślne ustawienia `src-dst-ip` lub `src-mac`, nieparzysta liczba łączy (3/5/6/7 członków zaburzających 8-koszykową tablicę RBH), pojedyncze przepływy TCP/kopii zapasowych ograniczone do 25G oraz asymetryczne dryfty VLAN/MTU między członkami wyjaśniają niemal każdą awarię „widmowego przeciążenia wiązki”.',
      keyConcepts: [
        {
          term: 'Haszowanie przepływów i limit szybkości pojedynczego przepływu',
          detail:
            'EtherChannel nigdy nie rozrzuca pakietów jednego przepływu TCP/UDP po wielu łączach (aby zapobiec przestawianiu kolejności TCP). Każdy przepływ trafia do JEDNEGO koszyka Result Bundle Hash (RBH) (`0–7`), zamykając pojedynczy transfer kopii zapasowej lub replikacji bazy na prędkości JEDNEGO łącza fizycznego (np. 25G wewnątrz wiązki 4x 25G 100G).'
        },
        {
          term: 'Entropia `src-dst-ip` vs `src-dst-mixed-ip-port`',
          detail:
            'Domyślne haszowanie `src-mac` lub `src-dst-ip` zawodzi całkowicie, gdy ruch przechodzi przez jeden VIP zapory/NAT (`10.1.0.1` -> `10.20.0.50`) lub jeden MAC bramy routera: każda sesja daje dokładnie ten sam skrót i przykleja się do 1 łącza. Przełączenie na `port-channel load-balance src-dst-mixed-ip-port` miesza L2 MAC + L3 IP + L4 porty TCP/UDP, równo rozkładając równoległe sesje do jednego VIP-a.'
        },
        {
          term: 'Kaskadowa polaryzacja haszowania między warstwami kampusu',
          detail:
            'Gdy przełącznik dostępowy haszuje `src-dst-ip` na 4-łączowy uplink (wybierając Link 1 dla grupy przepływów A), a przełącznik dystrybucyjny używa *dokładnie tego samego* algorytmu/ziarna na identycznej 4-łączowej wiązce rdzeniowej, na Link 1 dystrybucji trafiają WYŁĄCZNIE przepływy z koszyka 0/4 — pozostawiając równoległe łącza rdzenia niedociążone. Zmiana liczby łączy lub przejście na `src-dst-mixed-ip-port` (ze sprzętowym ziarnem XOR na obudowę) przełamuje polaryzację.'
        },
        {
          term: 'Symetria członków jako potęga 2 (`2, 4, 8` vs `3, 5, 6, 7`)',
          detail:
            'Sprzęt Catalyst dzieli ruch w 8-koszykowym pierścieniu RBH (lub 16/256 wewnętrznych slotach). Przy 2, 4 lub 8 aktywnych łączach koszyki dzielą się równo (po `25%` przy 4 łączach). Przy 3 łączach 8 koszyków rozkłada się `3 + 3 + 2` (`37.5% / 37.5% / 25%`) — trwale przeciążając dwa łącza o 50% względem trzeciego!'
        },
        {
          term: 'Asymetryczne częściowe usterki VLAN/MTU/jednokierunkowe członków',
          detail:
            'Ponieważ `LACP` weryfikuje wyłącznie prędkość, dupleks i Operational Key — a NIE listy dozwolonych VLAN, MTU interfejsu czy jednokierunkową kondycję optyki — błędna edycja `switchport trunk allowed vlan` na JEDNYM porcie składowym po cichu wycina ~25%–50% przepływów w pominiętym VLAN-ie, podczas gdy `show etherchannel summary` fałszywie świeci na zielono `(P)`.'
        }
      ],
      architectureDetails: [
        'Globalna optymalizacja i testowanie haszowania: zawsze ustawiaj `port-channel load-balance src-dst-mixed-ip-port` globalnie na Catalyst 9200/9300/9400/9500/9600 (pamiętając, że Catalyst 9000 stosuje metodę równoważenia globalnie dla wszystkich Port-Channeli, a nie per Port-Channel). Zweryfikuj rozkład przed wdrożeniem przez `test etherchannel load-balance interface port-channel <num> ip-l4port <src-ip> <dst-ip> <sport> <dport>`.',
        'Projektowanie pod pojedynczy przepływ i wiązki potęg 2: nigdy nie sprzedawaj wiązki 4x 10G jako „rury 40 Gbps dla pojedynczego backupu” — jeden strumień SMB/HTTPS/replikacji uderzy w twardą ścianę 10G. Gdy pojedynczy przepływ przekracza 10G/25G, podnoś prędkość fizyczną łącza (`1x 100G` lub `2x 100G`), zamiast dokładać wolniejsze łącza. Utrzymuj liczbę aktywnych członków ściśle na poziomie `2`, `4` lub `8`.',
        'Warunki wstępne i ograniczenia platformowe: Catalyst 9000 wymaga identycznej prędkości, dupleksu, MTU, native VLAN i listy dozwolonych VLAN trunku na wszystkich członkach fizycznych (konfiguruj atrybuty trunku L2 bezpośrednio na `interface Port-channelX`, pozwalając IOS-XE czysto rozpropagować zmiany na wszystkie nogi). Zwróć uwagę, że ramki inne niż IP (MPLS/ARP/czyste L2) automatycznie spadają na `src-dst-mac` przy `src-dst-mixed-ip-port`, a zaszyfrowane tunele (IPsec/VXLAN) ze stałymi portami/IP zewnętrznymi mogą nadal skupiać się na jednym łączu, jeśli zewnętrzna `5-krotka` się nie zmienia.',
        'Ryzyko operacyjne i deterministyczny rollback: globalna zmiana `port-channel load-balance` wykonuje się w sprzęcie na żywo bez zrywania Port-Channeli, choć trwające przepływy krótko prze-haszują się między członkami (drobny milisekundowy rozrzut kolejności TCP podczas przełączenia 1 ms). Najpierw zapisz bazowe wykorzystanie per członek (`show interfaces counters`), zastosuj `port-channel load-balance src-dst-mixed-ip-port` w oknie niskiego ruchu i cofnij czysto przez `no port-channel load-balance` (lub poprzednią metodę), jeśli starsze urządzenie wykaże wrażliwość na zmianę haszowania portów L4.'
      ],
      cliTitles: [
        'Równoważenie ruchu mieszanej krotki L4 na Catalyst 9000 i higiena członków',
        'Diagnostyka skośności na członkach, liczników asymetrycznych i load-balance'
      ],
      expected:
        'Simulated evidence: `show etherchannel load-balance` potwierdza `src-dst-mixed-ip-port`, dwie próby `test etherchannel load-balance` różniące się jedynie portem źródłowym TCP (`51200` vs `51201`) wybierają różne fizyczne interfejsy członkowskie, a `show interfaces counters` potwierdza zrównoważone pakiety/bajty na wszystkich 2 lub 4 członkach potęgi 2.',
      comparisonTable: {
        title: 'Algorytmy równoważenia obciążenia EtherChannel i tryby awarii na Catalyst 9000',
        headers: ['Metoda', 'Dane wejściowe hasza', 'Ryzyko polaryzacji', 'Optymalny schemat wdrożenia'],
        rows: [
          ['`src-mac` / `src-dst-mac`', 'L2 Source / Dest MAC', 'Poważne za routerami L3 / SVI', 'Wyłącznie czysty dostęp L2 z wieloma MAC hostów'],
          ['`src-ip` / `src-dst-ip`', 'L3 Source / Dest IP', 'Wysokie za VIP-ami NAT, zaporami i warstwami', 'Starszy tryb domyślny; zawodzi przy VIP-ach zapór/pamięci'],
          ['`src-dst-port`', 'Tylko porty TCP/UDP', 'Wysokie, gdy ruch idzie na jeden port 443', 'Unikać osobno bez adresów IP'],
          ['`src-dst-mixed-ip-port`', 'L2 MAC + L3 IP + L4 Src/Dst Port', 'Najniższe; przełamuje skośność VIP i kaskad', 'Zalecany standard w kampusach Catalyst 9000']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jeden członek Port-Channela 4x 25G osiąga 98% TX ze zrzutami wyjściowymi (output drops), podczas gdy pozostałe trzy mają poniżej 8% obciążenia',
          causes: [
            'Globalne równoważenie pozostawiono na `src-dst-ip` lub `src-mac`, podczas gdy ruch biegnie między jednym VIP-em zapory NAT a jednym balancerem w DC (lub przez identyczny skrót w dół/górę dający polaryzację).',
            'Pojedynczy „słoniowy” strumień replikacji 25 Gbps uderza w limit przepustowości jednego członka.'
          ],
          resolution: [
            'Sprawdź `show etherchannel load-balance` oraz uruchom `show interfaces <member> | inc rate` na wszystkich 4 łączach; zweryfikuj, czy istnieje wiele sesji TCP (`show flow monitor` / NetFlow).',
            'Włącz `port-channel load-balance src-dst-mixed-ip-port`, aby rozłożyć wielostrumieniowy ruch L4; jeśli pojedyncza sesja TCP wymusza >25 Gbps, zmigruj na łącza fizyczne 100G lub transfer wielostrumieniowy.'
          ]
        },
        {
          symptom: 'Połowa sesji HTTPS w nowo dodanym VLAN 250 wygasa z timeoutem przez 2-łączową wiązkę LACP, podczas gdy VLAN 110 działa w 100%',
          causes: [
            'Inżynier ręcznie wpisał `switchport trunk allowed vlan add 250` tylko na `Twe1/0/1` lub tylko na Chassis 1 zamiast `interface Port-channel10`, tworząc częściową niezgodność VLAN członka.',
            'LACP nadal utrzymuje oba porty jako zgrupowane `(P)`, ponieważ listy VLAN nie są wymieniane w standardowych LACPDU.'
          ],
          resolution: [
            'Porównaj `show interfaces trunk` dla każdego fizycznego portu składowego (`Twe1/0/1` vs `Twe1/0/2` / `Twe2/0/1`) zamiast sprawdzać samo `Po10`.',
            'Zastosuj `switchport trunk allowed vlan add 250` bezpośrednio na `interface Port-channel10` (oraz identycznie na obu sąsiednich przełącznikach), po czym potwierdź 100% zgodność `show interfaces trunk` między członkami.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego rozbudowa EtherChannela z 2x 25G do 3x 25G potrafi wywołać gorszą względną skośność jednego łącza niż zostawienie 2x lub skalowanie do 4x 25G?',
          a: 'Sprzęt Catalyst haszuje ruch po pierścieniu koszyków potęgi 2 (8 slotów RBH). Dwa łącza dzielą 8 slotów równo (4+4 = 50%/50%), a cztery równo (2+2+2+2 = po 25%), natomiast trzy łącza wymuszają nierówny rozkład `3+3+2` (`37.5% / 37.5% / 25%`) — skupiając o 50% więcej koszyków przepływów na dwóch członkach względem trzeciego.',
          difficulty: 'Principal'
        },
        {
          q: 'Prześledź, jak powstaje kaskadowa polaryzacja haszowania EtherChannel między wiązką access-to-distribution a wiązką distribution-to-core.',
          a: 'Jeśli przełącznik dostępowy haszuje przepływy na 4 uplinki dystrybucyjne przez `src-dst-ip` modulo 4, wszystkie pakiety trafiające na uplink #1 mają identyczne młodsze bity skrótu (`hash % 4 == 0`). Gdy przełącznik dystrybucyjny odbiera te pakiety i wykonuje ten sam hasz `src-dst-ip` modulo 4 na swoje 4 uplinki do rdzenia, wszystkie te przepływy ponownie dają `0` i kumulują się na łączu rdzenia #1, zostawiając łącza #2–#4 puste.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli `show etherchannel summary` pokazuje oba porty 25G jako zgrupowane `(P)`, dlaczego 50% ruchu w pojedynczym VLAN-ie może nadal znikać bez śladu (blackhole)?',
          a: 'LACP weryfikuje łącze fizyczne, prędkość, dupleks, Partner System ID i Operational Key — NIE sprawdza dozwolonych VLAN-ów trunku, MTU interfejsu ani jednokierunkowego przekazywania światłowodu. Jeśli `VLAN 250` brakuje na liście dozwolonych VLAN jednego członka (lub jeden członek odrzuca ramki jumbo 1500+ bajtów), każdy przepływ haszowany na wadliwego członka znika po cichu, podczas gdy pozostałe 50% działa.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `test etherchannel load-balance` może udowodnić poprawę rozkładu haszowania przed dotknięciem choćby jednego fizycznego kabla?',
          a: 'Wykonanie `test etherchannel load-balance interface port-channel X ip-l4port <src> <dst> <sport> <dport>` odpytuje rzeczywisty sprzętowy silnik haszujący przełącznika dla zasymulowanej 5-krotki. Zmiana samego `<sport>` w kilku uruchomieniach pokazuje, że wszystkie próby trafiają w dokładnie ten sam port przy `src-dst-ip`, a po aktywacji `port-channel load-balance src-dst-mixed-ip-port` natychmiast rozkładają się po różnych fizycznych portach składowych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przełamanie polaryzacji haszowania i wykrycie częściowej niezgodności VLAN członka',
        objectives: [
          'Udowodnić przyklejanie do jednego VIP-a przy `src-dst-ip` vs entropię `src-dst-mixed-ip-port` poprzez `test etherchannel load-balance`.',
          'Zasymulować pominięcie VLAN na jednym członku i wykryć wynikowe 50% blackhole poprzez per-portowy `show interfaces trunk`.'
        ],
        steps: [
          'Zbuduj 4-łączowy LACP Port-Channel z domyślnym `src-dst-ip` i wykonaj 4 próby `test etherchannel load-balance`, utrzymując stałe IP przy zmianie źródłowych portów TCP `50001–50004`.',
          'Skonfiguruj `port-channel load-balance src-dst-mixed-ip-port` i powtórz dokładnie te same 4 próby, potwierdzając rozkład na różne fizyczne interfejsy członkowskie.',
          'Tymczasowo pomiń `vlan 250` wyłącznie na jednym fizycznym członku; sprawdź, że `show etherchannel summary` nadal pokazuje `(P)` na wszystkich członkach, podczas gdy 50% przepływów VLAN 250 zawodzi — a następnie napraw przez `interface Port-channel`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. c9k-l2-unidirectional-udld-loops
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-l2-unidirectional-udld-loops',
    {
      title: 'Односторонні обриви оптики, UDLD, Bridge Assurance та приховані петлі L2',
      designBrief:
        'Запобігайте прихованим петлям комутації Layer 2 через одножильні обриви Tx/Rx за допомогою UDLD Aggressive, STP Loop Guard та двостороннього STP Bridge Assurance на транках точка-точка Catalyst 9500.',
      overview:
        'Одножильний обрив оптики або деградація лазера всередині проміжної патч-панелі чи оптичного мультиплексора належить до найнебезпечніших відмов Layer 2: приймач далі бачить валідне оптичне світло (`up/up`) на вцілілій RX-жилі, тоді як кадри та STP BPDU від сусіда зникають безслідно. Щойно спливуть `MaxAge` або 3 таймери hello RSTP, раніше заблокований порт Alternate переходить у Designated Forwarding — миттєво запускаючи прихований широкомовний шторм у кампусі, якщо мертвий лінк не заблокують UDLD Aggressive, Loop Guard чи Bridge Assurance.',
      keyConcepts: [
        {
          term: 'Фізика односторонньої оптики та утворення петлі при стані Link-UP',
          detail:
            'Дуплексне LC-волокно передає TX по одній жилі, а приймає RX по іншій. Коли одна жила рветься — або проміжний патч/WDM/медіаконвертер відмовляє асиметрично, зберігаючи локальну оптичну несучу SFP RX — інтерфейс низхідного комутатора лишається `up/up`, але перестає отримувати кадри та STP BPDU від сусіда. Після закінчення `MaxAge` або 3 hello RSTP комутатор вважає, що висхідного моста немає, підвищує Alternate/Root порт у Designated Forwarding і запускає широкомовний трафік у приховану односторонню петлю.'
        },
        {
          term: 'UDLD Normal проти UDLD Aggressive (`err-disable`)',
          detail:
            'UDLD обмінюється луна-пробами Layer 2 (`0100.0ccc.cccc`) із Device ID + Port ID кожні `15s` (типово) для підтвердження двосторонньої досяжності. **Режим Normal** переводить порт у `err-disable` ЛИШЕ якщо оптика фізично активна І UDLD отримує *явно невідповідні* дані сусіда/луни (він НЕ вимикає порт у `err-disable`, якщо проби просто зникають без відповіді!). **Режим Aggressive** надсилає 8 швидких 1-секундних повторів при зникненні проб і примусово переводить порт у `err-disabled`, якщо двостороння луна не повертається.'
        },
        {
          term: 'Взаємодія з STP Loop Guard (`loop-inconsistent`)',
          detail:
            'Loop Guard (`spanning-tree loopguard default` або `spanning-tree guard loop`) відстежує стан STP по-VLAN на не-Designated (Root/Alternate) портах. Якщо BPDU припиняють надходити на порт, який раніше отримував BPDU, Loop Guard блокує його у стані `loop-inconsistent` замість переходу у Forwarding — захищаючи навіть мідні чи мультивендорні лінки, де пропрієтарний Cisco UDLD не працює.'
        },
        {
          term: 'STP Bridge Assurance на P2P-транках Catalyst 9500-до-9500',
          detail:
            'На відміну від Loop Guard (який захищає лише порти, що раніше чули BPDU, й ігнорує Designated-порти), **Bridge Assurance** (`spanning-tree bridge assurance` глобально + `spanning-tree portfast network` на ОБОХ боках P2P-транка) змушує *кожну* роль порту — Designated, Root і Alternate — безперервно передавати й очікувати періодичні BPDU. Відсутність BPDU в будь-якому напрямку миттєво блокує порт у стані `BA_Inc` (`Bridge Assurance Inconsistent`), нейтралізуючи як односторонні обриви, так і завислу площину керування сусіда.'
        },
        {
          term: 'Безпечна фізична послідовність відновлення без петлі',
          detail:
            'Відновлюючи порт, вимкнений через UDLD Aggressive (`errdisable recovery cause udld`) або заблокований Loop Guard / Bridge Assurance, НІКОЛИ не вимикайте захист для примусового підняття трафіку, поки оптична несправність лишається нестабільною. Перевірте чисті двосторонні рівні SFP DOM (`show interfaces transceiver detail`), переконайтеся в `Bidirectional` у `show udld neighbors`, підтвердьте відновлення BPDU в обох напрямках і лише тоді виконайте `shut`/`no shut` (або дочекайтесь авто-відновлення).'
        }
      ],
      architectureDetails: [
        'Ешелонований захист (Defense-in-Depth): поєднуйте **UDLD Aggressive** (на всіх оптичних портах — глобальний `udld aggressive` автоматично діє на оптику, не зачіпаючи мідь, якщо явно не прописати `udld port aggressive`) РАЗОМ із **STP Loop Guard** (`spanning-tree loopguard default`) глобально на всіх комутаторах. Навіть якщо інженер підключить сторонній комутатор без підтримки Cisco UDLD, Loop Guard не дасть портам Alternate/Root відкрити петлю.',
        'Коли розгортати Bridge Assurance: вмикайте `spanning-tree bridge assurance` + `spanning-tree portfast network` ЛИШЕ на однорідних двоточкових міжкомутаторних транках Cisco Catalyst 9500/9300/Nexus, де ОБИДВА боки підтримують і явно вмикають `portfast network` / `bridge assurance`. Застосування `portfast network` у бік стороннього комутатора, міжмережевого екрана, сервера або сусіда без Bridge Assurance назавжди заблокує лінк у стані `BA_Inc`!',
        'Передумови та платформні обмеження: UDLD є пропрієтарним протоколом Cisco (`0100.0ccc.cccc`, інформаційний RFC 5171) і надійно працює з Cisco IOS/IOS-XE/NX-OS (та окремими сумісними партнерами), тоді як Loop Guard працює виключно на стандартних STP BPDU з будь-яким вендором. Зауважте, що `spanning-tree guard root` і `spanning-tree guard loop` взаємно виключають одне одного на одному інтерфейсі, а `udld aggressive` на LACP Port-Channel видаляє ЛИШЕ несправну оптичну жилу-учасника, а не всі здорові сусідні лінки при коректній взаємодії LACP/UDLD.',
        'Операційний ризик і детермінований відкат (rollback): глобальне ввімкнення `spanning-tree bridge assurance` у парі зі `spanning-tree portfast network` на наявному транку в бік ненастроєного сусіда миттєво переводить 100% VLAN на цьому транку в блокування `BA_Inc`. Застосовуйте `portfast network` ЛИШЕ після підтвердження налаштування Bridge Assurance на сусіді; якщо транк завис у `BA_Inc`, негайно відкотіться через `no spanning-tree portfast network` (повертаючи звичайний режим транка) або `no spanning-tree bridge assurance`.'
      ],
      cliTitles: [
        'UDLD Aggressive, Loop Guard та опційний Bridge Assurance на Catalyst 9500/9300',
        'Діагностика сусідів UDLD, асиметрії оптичного DOM та захистів STP'
      ],
      expected:
        'Simulated evidence: `show udld neighbors` показує стан `Bidirectional` на кожному активному оптичному транку; `show interfaces transceiver detail` підтверджує симетричну оптичну потужність Tx/Rx у межах норми трансивера (`-2` .. `-5 dBm`); `show spanning-tree inconsistentports` не містить жодних портів `Loop-Inconsistent` чи `BA_Inc` у нормальній роботі.',
      comparisonTable: {
        title: 'Порівняння механізмів захисту від односторонніх збоїв і прихованих петель (IOS-XE 17.15)',
        headers: ['Механізм', 'Рівень протоколу', 'Чи захищає Designated порти?', 'Вимога до сусіда', 'Дія при збої'],
        rows: [
          ['UDLD Normal', 'L2 (`0100.0ccc.cccc`)', 'Так (рівень лінка)', 'Cisco/UDLD партнер', 'Лише попереджає при тихому таймауті; `err-disable` ЛИШЕ при явній розбіжності'],
          ['UDLD Aggressive', 'L2 (`0100.0ccc.cccc`)', 'Так (рівень лінка)', 'Cisco/UDLD партнер', 'Робить 8 повторів по 1s, далі `err-disable` при втраті луни'],
          ['STP Loop Guard', 'STP (per-VLAN/MST)', 'Ні (лише Root/Alternate)', 'Будь-який STP сусід, що шле BPDU', 'Блокує порт у `loop-inconsistent` до повернення BPDU'],
          ['STP Bridge Assurance', 'STP (`portfast network`)', 'Так (усі ролі STP!)', 'ОБИДВА боки МАЮТЬ увімкнути Bridge Assurance', 'Миттєво блокує порт у `BA_Inc`, якщо BPDU сусіда припиняються']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий 100G-транк між Catalyst 9500 та агрегаційним комутатором іншого вендора фізично піднятий (`up/up`), але блокує всі VLAN у `BA_Inc`',
          causes: [
            'На Catalyst 9500 глобально увімкнено `spanning-tree bridge assurance`, а на інтерфейсі стоїть `spanning-tree portfast network`, тоді як сторонній партнер не надсилає Bridge Assurance BPDU на Designated/Blocked лінках.'
          ],
          resolution: [
            'Перевірте `show spanning-tree inconsistentports` і `show spanning-tree interface Hu1/0/50 detail` на наявність `BA_Inc` (`Bridge Assurance Inconsistent`).',
            'Змініть тип порту інтерфейсу з `network` назад (`no spanning-tree portfast network` / лишити звичайний транк) і покладайтеся на `spanning-tree guard loop` + `udld`, де це підтримується.'
          ]
        },
        {
          symptom: 'Проміжний оптичний мультиплексор оператора утримує сигнал `up/up` під час одножильного обриву волокна, але UDLD Normal не перевів пошкоджений порт у `err-disable`',
          causes: [
            'Комутатор працював у режимі `udld enable` (Normal), який лише журналює подію без `err-disable`, коли оптичний мультиплексор мовчки губить кадри на одній жилі без повернення хибних луна-кадрів.',
            'Не було увімкнено STP Loop Guard, що дозволило порту Alternate стати Forwarding.'
          ],
          resolution: [
            'Перевірте `show udld <port>` (`Current bidirectional state: Unknown`) та `show interfaces transceiver detail` з обох боків, щоб локалізувати мертву жилу Tx/Rx.',
            'Переведіть оптичну інфраструктуру з `udld enable` на глобальний `udld aggressive` у парі з `spanning-tree loopguard default`, щоб тихі односторонні обриви чисто блокувалися в `err-disable`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому одножильний обрив оптики через проміжний мультиплексор або медіаконвертер залишає порт комутатора в `up/up` і запускає приховану петлю Layer 2?',
          a: 'Коли медіаконвертер або мультиплексор утримує локальне RX-світло на SFP, поки одна фізична жила скидає трафік в одному напрямку, приймаючий комутатор лишає інтерфейс `up/up`, але перестає отримувати STP BPDU від сусіда. Після закінчення таймерів STP порт Alternate помилково вважає, що висхідного моста немає, й переходить у Forwarding — закільцьовуючи трафік через уцілілі транки.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте поведінку UDLD Normal та UDLD Aggressive, коли двосторонні луна-проби раптово припиняються без явної невідповідності port-ID.',
          a: 'Режим UDLD Normal переводить порт у стан `Unknown` / невизначений і записує повідомлення в журнал, але НЕ переводить порт у `err-disable` при тихому зникненні (він вимикає лише явні невідповідності луни на кшталт переплутаних перехресних кабелів Tx/Rx). UDLD Aggressive надсилає 8 швидких 1-секундних проб і примусово переводить порт у `err-disabled`, якщо не повертається валідна двостороння луна.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку прогалину STP Loop Guard закриває STP Bridge Assurance і що станеться, якщо `spanning-tree portfast network` увімкнути лише з одного боку транка?',
          a: 'Loop Guard захищає лише порти Root і Alternate, які раніше отримували BPDU; він не здатен заблокувати Designated-порт, чий сусід завис або зазнав одностороннього обриву на активному межовому лінку. Bridge Assurance примусово вводить безперервний двосторонній обмін BPDU для ВСІХ ролей STP (`Designated`, `Root`, `Alternate`), миттєво блокуючи (`BA_Inc`), якщо будь-який бік замовкає — але ОБИДВА кінці мають його увімкнути, інакше всі VLAN заблокуються у `BA_Inc`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер повинен одночасно використовувати і `udld aggressive`, і `spanning-tree loopguard default` у мультивендорному кампусі?',
          a: 'UDLD Aggressive працює на фізичному/канальному рівні та ізолює мертві оптичні жили навіть на Designated-портах чи учасниках LACP, але вимагає сумісних із Cisco UDLD сусідів. STP Loop Guard працює виключно на стандартних BPDU з комутаторами будь-якого виробника (захищаючи мідні, віртуальні та сторонні транки без підтримки UDLD). Одночасне використання дає два незалежні рубежі захисту.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Відтворення захисту від односторонньої петлі з UDLD Aggressive, Loop Guard та Bridge Assurance',
        objectives: [
          'Простежити поведінку при відмові UDLD Normal проти UDLD Aggressive під час одностороннього блокування трафіку.',
          'Перевірити захист Bridge Assurance `BA_Inc` при припиненні двостороннього обміну BPDU.'
        ],
        steps: [
          'Увімкніть `udld enable` (Normal) на оптичному транку й заблокуйте вихідні кадри в один бік тестовим фільтром або вийманням однієї жили; зафіксуйте, що UDLD лишається в `Unknown`, тоді як Loop Guard блокує порт у `loop-inconsistent`.',
          'Перемкніть на `udld aggressive`, повторіть односторонній збій і підтвердьте чистий перехід інтерфейсу в `err-disabled` (`udld`).',
          'Увімкніть `spanning-tree bridge assurance` + `spanning-tree portfast network` на двох сусідах C9500; приберіть `portfast network` лише з одного боку для спостереження миттєвого блокування `BA_Inc`, потім чисто відновіть обидва кінці.'
        ]
      }
    },
    {
      title: 'Jednokierunkowe awarie światłowodów, UDLD, Bridge Assurance i ciche pętle L2',
      designBrief:
        'Zapobiegaj cichym pętlom warstwy 2 wywołanym przez przerwanie pojedynczej żyły Tx/Rx, stosując UDLD Aggressive, STP Loop Guard oraz dwukierunkowy STP Bridge Assurance na trunkach punkt-punkt Catalyst 9500.',
      overview:
        'Przerwanie pojedynczego włókna lub degradacja lasera w pośrednim panelu krosowym bądź multiplekserze optycznym to jedna z najgroźniejszych awarii warstwy 2: odbiornik nadal wykrywa poprawne światło optyczne (`up/up`) na sprawnej żyle RX, podczas gdy ramki i STP BPDU od sąsiada znikają po cichu. Gdy wygasną timery `MaxAge` lub 3 hello RSTP, uprzednio zablokowany port Alternate przechodzi w Designated Forwarding — wywołując natychmiastową cichą burzę rozgłoszeniową w kampusie, jeśli łącza nie zablokuje UDLD Aggressive, Loop Guard lub Bridge Assurance.',
      keyConcepts: [
        {
          term: 'Fizyka łącza jednokierunkowego i powstawanie pętli przy stanie Link-UP',
          detail:
            'Dupleksowy światłowód LC przenosi TX po jednej żyle, a RX po drugiej. Gdy jedna żyła pęka — lub pośredni panel/WDM/konwerter mediów zawodzi asymetrycznie, utrzymując lokalną nośną optyczną RX SFP — interfejs przełącznika podrzędnego pozostaje `up/up`, lecz przestaje odbierać ramki i STP BPDU od sąsiada. Po upływie `MaxAge` lub 3 hello RSTP przełącznik zakłada brak mostu nadrzędnego, awansuje port Alternate/Root do Designated Forwarding i wprowadza ruch broadcastowy w cichą jednokierunkową pętlę.'
        },
        {
          term: 'UDLD Normal vs UDLD Aggressive (`err-disable`)',
          detail:
            'UDLD wymienia sondy echa warstwy 2 (`0100.0ccc.cccc`) przenoszące ID urządzenia + ID portu co `15s` (domyślnie), potwierdzając dwukierunkową osiągalność. **Tryb Normal** przełącza łącze w `err-disable` WYŁĄCZNIE wtedy, gdy światłowód działa fizycznie ORAZ UDLD odbierze *jawnie niezgodne* dane sąsiada/echa (NIE wyłącza portu w `err-disable`, jeśli sondy po prostu wygasną po cichu!). **Tryb Aggressive** wysyła 8 szybkich ponowień co 1 sekundę przy zaniku sond i wymusza stan `err-disabled`, gdy brak dwukierunkowej odpowiedzi echa.'
        },
        {
          term: 'Współpraca z STP Loop Guard (`loop-inconsistent`)',
          detail:
            'Loop Guard (`spanning-tree loopguard default` lub `spanning-tree guard loop`) śledzi stan STP per VLAN na portach niedesignowanych (Root/Alternate). Jeśli ramki BPDU przestaną napływać na port, który wcześniej otrzymywał BPDU, Loop Guard blokuje go w stanie `loop-inconsistent` zamiast promować do Forwarding — chroniąc także na łączach miedzianych i obcych, gdzie własnościowy Cisco UDLD jest wyłączony.'
        },
        {
          term: 'STP Bridge Assurance na trunkach P2P Catalyst 9500-do-9500',
          detail:
            'W przeciwieństwie do Loop Guard (który chroni wyłącznie porty odbierające wcześniej BPDU i ignoruje porty Designated), **Bridge Assurance** (`spanning-tree bridge assurance` globalnie + `spanning-tree portfast network` po OBU stronach trunku P2P) zmusza *każdą* rolę portu — Designated, Root i Alternate — do stałego wysyłania i oczekiwania okresowych BPDU. Brak BPDU z którejkolwiek strony natychmiast blokuje port jako `BA_Inc` (`Bridge Assurance Inconsistent`), neutralizując zarówno przecięcia jednokierunkowe, jak i zawieszone płaszczyzny sterowania sąsiadów.'
        },
        {
          term: 'Bezpieczna pętlowo fizyczna sekwencja odtwarzania',
          detail:
            'Przywracając port wyłączony przez UDLD Aggressive (`errdisable recovery cause udld`) albo zablokowany przez Loop Guard / Bridge Assurance, NIGDY nie wyłączaj zabezpieczenia w celu wymuszenia ruchu, dopóki usterka światłowodu pozostaje niestabilna. Zweryfikuj czyste dwukierunkowe parametry SFP DOM (`show interfaces transceiver detail`), sprawdź stan `Bidirectional` w `show udld neighbors`, potwierdź powrót BPDU w obu kierunkach i dopiero wtedy wykonaj `shut`/`no shut` (lub poczekaj na autoodtwarzanie).'
        }
      ],
      architectureDetails: [
        'Obrona warstwowa (Defense-in-Depth): łącz **UDLD Aggressive** (na wszystkich portach światłowodowych — globalne `udld aggressive` stosuje się automatycznie do światłowodów, zostawiając porty miedziane bez zmian bez jawnego `udld port aggressive`) Z **STP Loop Guard** (`spanning-tree loopguard default`) globalnie na wszystkich przełącznikach. Nawet jeśli inżynier podepnie przełącznik innego producenta bez Cisco UDLD, Loop Guard powstrzyma porty Alternate/Root przed otwarciem pętli.',
        'Kiedy wdrażać Bridge Assurance: włączaj `spanning-tree bridge assurance` + `spanning-tree portfast network` WYŁĄCZNIE na jednorodnych trunkach punkt-punkt przełącznik–przełącznik Cisco Catalyst 9500/9300/Nexus, gdzie OBIE strony wspierają i jawnie konfigurują `portfast network` / `bridge assurance`. Ustawienie `portfast network` w stronę przełącznika innego producenta, zapory, serwera lub sąsiada bez Bridge Assurance trwale zablokuje łącze w stanie `BA_Inc`!',
        'Warunki wstępne i ograniczenia platformowe: UDLD jest protokołem własnościowym Cisco (`0100.0ccc.cccc`, informacyjne RFC 5171) i współpracuje niezawodnie z Cisco IOS/IOS-XE/NX-OS (oraz wybranymi partnerami z obsługą UDLD), podczas gdy Loop Guard działa wyłącznie w oparciu o standardowe STP BPDU z każdym dostawcą. Pamiętaj, że `spanning-tree guard root` i `spanning-tree guard loop` wzajemnie się wykluczają na tym samym interfejsie, a `udld aggressive` na Port-Channelach LACP usuwa WYŁĄCZNIE uszkodzoną żyłę światłowodową, nie wyłączając zdrowych łączy siostrzanych przy poprawnej współpracy LACP/UDLD.',
        'Ryzyko operacyjne i deterministyczny rollback: globalne włączenie `spanning-tree bridge assurance` połączone z `spanning-tree portfast network` na istniejącym trunku do nieskonfigurowanego sąsiada natychmiast zablokuje 100% VLAN-ów na tym trunku jako `BA_Inc`. Ustawiaj `portfast network` WYŁĄCZNIE po potwierdzeniu konfiguracji Bridge Assurance po stronie partnera; jeśli trunk utknie w `BA_Inc`, cofnij natychmiast przez `no spanning-tree portfast network` (powrót do zwykłego trunku) lub `no spanning-tree bridge assurance`.'
      ],
      cliTitles: [
        'UDLD Aggressive, Loop Guard i opcjonalny Bridge Assurance na Catalyst 9500/9300',
        'Diagnostyka sąsiadów UDLD, asymetrii DOM optyki i strażników STP'
      ],
      expected:
        'Simulated evidence: `show udld neighbors` raportuje stan `Bidirectional` na każdym aktywnym trunku światłowodowym; `show interfaces transceiver detail` wykazuje symetryczną moc optyczną Tx/Rx w specyfikacji wkładki (`-2` do `-5 dBm`); `show spanning-tree inconsistentports` wylicza zero portów `Loop-Inconsistent` lub `BA_Inc` przy prawidłowej pracy.',
      comparisonTable: {
        title: 'Porównanie mechanizmów obrony przed awariami jednokierunkowymi i cichymi pętlami (IOS-XE 17.15)',
        headers: ['Mechanizm', 'Warstwa protokołu', 'Chroni porty Designated?', 'Wymaganie wobec sąsiada', 'Akcja przy awarii'],
        rows: [
          ['UDLD Normal', 'L2 (`0100.0ccc.cccc`)', 'Tak (poziom łącza)', 'Partner Cisco/UDLD', 'Alarmuje przy cichym timeout; `err-disable` TYLKO przy jawnej niezgodności'],
          ['UDLD Aggressive', 'L2 (`0100.0ccc.cccc`)', 'Tak (poziom łącza)', 'Partner Cisco/UDLD', 'Ponawia 8x1s, następnie `err-disable` przy cichej utracie echa'],
          ['STP Loop Guard', 'STP (per-VLAN/MST)', 'Nie (tylko Root/Alternate)', 'Dowolny sąsiad STP wysyłający BPDU', 'Blokuje port jako `loop-inconsistent` do powrotu BPDU'],
          ['STP Bridge Assurance', 'STP (`portfast network`)', 'Tak (wszystkie role STP!)', 'OBIE strony MUSZĄ włączyć Bridge Assurance', 'Blokuje port jako `BA_Inc` natychmiast po zaniku BPDU sąsiada']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy trunk 100G między Catalyst 9500 a przełącznikiem agregującym innego producenta jest fizycznie podniesiony (`up/up`), lecz blokuje wszystkie VLAN-y w `BA_Inc`',
          causes: [
            'Catalyst 9500 ma włączone globalnie `spanning-tree bridge assurance`, a na interfejsie ustawiono `spanning-tree portfast network`, podczas gdy sąsiad innego producenta nie wysyła Bridge Assurance BPDU na łączach Designated/Blocked.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree inconsistentports` i `show spanning-tree interface Hu1/0/50 detail` pod kątem `BA_Inc` (`Bridge Assurance Inconsistent`).',
            'Zmień typ portu interfejsu z `network` z powrotem (`no spanning-tree portfast network` / zostaw zwykły trunk) i zastosuj zamiast tego `spanning-tree guard loop` + `udld`, tam gdzie jest wspierane.'
          ]
        },
        {
          symptom: 'Pośredni multiplekser optyczny operatora utrzymuje nośną `up/up` podczas przerwania jednej żyły światłowodu, a UDLD Normal nie wyłączył uszkodzonego portu w `err-disable`',
          causes: [
            'Przełącznik pracował w trybie `udld enable` (Normal), który wyłącznie loguje bez `err-disable`, gdy multiplekser po cichu gubi ramki na jednej żyle bez zwracania niezgodnych ramek echa.',
            'STP Loop Guard nie był włączony, pozwalając portowi Alternate na przejście do Forwarding.'
          ],
          resolution: [
            'Sprawdź `show udld <port>` (`Current bidirectional state: Unknown`) oraz `show interfaces transceiver detail` po obu stronach, aby zlokalizować martwą żyłę Tx/Rx.',
            'Przełącz infrastrukturę światłowodową z `udld enable` na globalne `udld aggressive` w parze ze `spanning-tree loopguard default`, aby ciche jednokierunkowe awarie wyłączały port czysto do `err-disable`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przerwanie pojedynczego włókna przez pośredni multiplekser lub konwerter mediów utrzymuje port przełącznika jako `up/up`, wywołując cichą pętlę warstwy 2?',
          a: 'Gdy konwerter mediów lub multiplekser utrzymuje lokalne światło RX na SFP, podczas gdy jedna żyła gubi ruch w jednym kierunku, odbierający przełącznik pozostawia interfejs w stanie `up/up`, lecz przestaje odbierać STP BPDU od sąsiada. Gdy wygasną timery STP, port Alternate błędnie uznaje brak nadrzędnego mostu i przechodzi do Forwarding — zapętlając ruch przez ocalałe trunki.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj zachowanie UDLD Normal i UDLD Aggressive, gdy dwukierunkowe sondy echa nagle przestają docierać bez jawnej niezgodności port-ID.',
          a: 'Tryb UDLD Normal przenosi port w stan `Unknown` / nieokreślony i generuje logi, lecz NIE przełącza portu w `err-disable` przy cichym zaniku (wyłącza wyłącznie jawne błędy niezgodności echa, jak skrosowane kable Tx/Rx). UDLD Aggressive wysyła 8 szybkich 1-sekundowych sond i wymusza `err-disabled`, jeśli nie powróci poprawne dwukierunkowe echo.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką lukę STP Loop Guard zamyka STP Bridge Assurance i co się stanie, jeśli tylko jedna strona trunku włączy `spanning-tree portfast network`?',
          a: 'Loop Guard chroni wyłącznie porty Root i Alternate, które wcześniej odbierały BPDU; nie może zablokować portu Designated, którego sąsiad zawiesił się lub doznał przerwania jednokierunkowego na aktywnej krawędzi. Bridge Assurance wymusza ciągłą dwukierunkową wymianę BPDU we WSZYSTKICH rolach STP (`Designated`, `Root`, `Alternate`), natychmiast blokując (`BA_Inc`), gdy dowolna strona przestaje nadawać — ale OBIE strony muszą go włączyć, inaczej wszystkie VLAN-y zablokują się jako `BA_Inc`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynier powinien równocześnie używać `udld aggressive` ORAZ `spanning-tree loopguard default` w wielowendorowej sieci kampusowej?',
          a: 'UDLD Aggressive działa w warstwie fizycznej/łącza i izoluje martwe włókna nawet na portach Designated lub członkach LACP, lecz wymaga partnerów obsługujących Cisco UDLD. STP Loop Guard opiera się wyłącznie na standardowych BPDU pomiędzy przełącznikami dowolnych producentów (chroniąc trunki miedziane, wirtualne i obcych producentów bez UDLD). Stosowanie obu daje dwie niezależne warstwy obrony.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie ochrony przed jednokierunkową pętlą z UDLD Aggressive, Loop Guard i Bridge Assurance',
        objectives: [
          'Zaobserwować zachowanie UDLD Normal vs UDLD Aggressive podczas jednokierunkowego blokowania ruchu.',
          'Zweryfikować ochronę Bridge Assurance `BA_Inc` po ustaniu dwukierunkowych ramek BPDU.'
        ],
        steps: [
          'Włącz `udld enable` (Normal) na parze trunku światłowodowego i zablokuj ramki wychodzące w jedną stronę filtrem testowym lub wyjęciem jednej żyły; zauważ, że UDLD pozostaje w stanie `Unknown`, podczas gdy Loop Guard blokuje port w `loop-inconsistent`.',
          'Przełącz na `udld aggressive`, powtórz usterkę jednokierunkową i potwierdź czyste przejście interfejsu w `err-disabled` (`udld`).',
          'Włącz `spanning-tree bridge assurance` + `spanning-tree portfast network` na dwóch sąsiadach C9500; usuń `portfast network` tylko na jednym z nich, aby zaobserwować natychmiastowe blokowanie `BA_Inc`, a następnie czysto przywróć obie strony.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. c9k-l2-stp-lacp-calc-workbook
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-l2-stp-lacp-calc-workbook',
    {
      title: 'Інтерактивний практикум розрахунків виборів Root STP, вартості шляхів і хешу LACP',
      designBrief:
        'Покроково розв’язуйте детерміновані вибори BID у STP, пастки long-проти-short вартості шляхів для 10G/25G/100G, 4-рівневі тайбрейкери Root/Alternate портів, вибір LACP max-bundle та математику 8 кошиків RBH.',
      overview:
        'Співбесіди на позицію головного мережевого архітектора та розбір живих аварій вимагають швидкого й точного розрахунку рішень топології Spanning Tree і відбору учасників пучка LACP безпосередньо за сирими Bridge ID, швидкостями інтерфейсів і пріоритетами. Цей практичний посібник проводить через 4 послідовні топологічні задачі — порівняння короткої (short) проти довгої (long) вартості шляхів на аплінках 10G/25G/100G, застосування 4-етапного тайбрейкера Root Port, передбачення RSTP Alternate портів, розв’язання пасток LACP `max-bundle` + `port-priority` та аудит 8-кошикового хешування RBH — із розгорнутими покроковими рішеннями в розділах Q&A та Lab.',
      keyConcepts: [
        {
          term: 'Анатомія Bridge ID (`Priority + SysIDExt + Base MAC`)',
          detail:
            'З активним `spanning-tree extend system-id` (обов’язково типово на Catalyst 9000) 8-байтний BID складається з: `[4-бітний конфігурований пріоритет (кроками по 4096)] + [12-бітний ID VLAN/Instance] + [48-бітний базовий MAC]`. Для VLAN `120` із заданим пріоритетом `4096` підсумковий числовий пріоритет BID становить `4216` (`4096 + 120`). Найменший числовий BID перемагає як Root Bridge.'
        },
        {
          term: '4-крокова ієрархія тайбрейкера Root Port у STP',
          detail:
            'Не-root комутатор обирає свій єдиний Root Port, оцінюючи отримані BPDU в суворій послідовності: (1) найменша сумарна **вартість шляху до Root (Root Path Cost)**; (2) найменший **Sender Bridge ID** (BID висхідного сусіда); (3) найменший **Sender Port ID** (`Sender Port Priority.Sender Port Number`, типово `128.x`); (4) найменший **локальний Receiver Port ID** (актуально лише при двох лінках до одного концентратора чи того самого комутатора).'
        },
        {
          term: 'Пастка короткої (16-біт) проти довгої (32-біт 802.1t) вартості шляху (`10G/25G/100G`)',
          detail:
            'Застаріла коротка вартість (Short Path Cost) обрізається на `2` для ВСІХ лінків >= 10 Gbps (`1G=4`, `10G=2`, `25G=2`, `40G=2`, `100G=2`), змушуючи STP вважати резервний лінк `10G` рівноцінним основному волокну `100G`! Довга вартість (`spanning-tree pathcost method long`, `20,000,000,000 / kbps`) чітко розрізняє швидкості: `1G = 20,000`, `10G = 2,000`, `25G = 800`, `40G = 500`, `100G = 200`.'
        },
        {
          term: 'Вибір RSTP Alternate Port та Designated Port',
          detail:
            'Після визначення Root Ports кожен сегмент обирає один Designated Port (комутатор, який оголошує найменшу Root Path Cost у цей сегмент; за рівності — найменший Sender BID). Будь-який не-Root, не-Designated порт, що чує кращий BPDU від *іншого* сусіда, стає **Alternate Port** (`Discarding` / миттєвий резерв на заміну Root Port).'
        },
        {
          term: 'Майстер вибору активних лінків LACP та математика кошиків RBH',
          detail:
            'Коли кількість налаштованих учасників перевищує `lacp max-bundle`, комутатор із чисельно найнижчим **LACP System ID (`Priority + MAC`)** визначає, які фізичні порти стають Bundled (`P`), а які Hot-Standby (`H`), використовуючи власні `(lacp port-priority, port-number)` — цілковито ігноруючи локальні значення `port-priority` партнера! Тим часом апаратура хешує трафік у 8 кошиків RBH (`2/4/8` лінків балансують `4-4` / `2-2-2-2` / `1x8`; `3` лінки дають перекіс `3-3-2`).'
        }
      ],
      architectureDetails: [
        'Золоті правила практикуму — завжди перевіряйте метод pathcost глобально: змішування одного комутатора на `long` вартості (`100G = 200`) із сусідом на `short` (`100G = 2`) непередбачувано ламає інженерію шляхів у кампусі, адже STP порівнює сирі суми без перерахунку одиниць. Додавайте `spanning-tree pathcost method long` до кожного шаблону першого дня для Catalyst 9300/9500.',
        'Золоті правила практикуму — Sender проти Receiver Port Priority: інженери часто помилково ставлять `spanning-tree port-priority 64` на *низхідному* комутаторі доступу, очікуючи спрямувати вибір Root Port на подвійних паралельних аплінках. Пам’ятайте: Крок 3 оцінює Port ID **висхідного відправника (Sender)** (`64.12 < 128.10`), тож `port-priority` треба підкручувати на *висхідному* Designated-комутаторі, який шле BPDU!',
        'Передумови та платформні обмеження: зміна `spanning-tree pathcost method long` на робочому комутаторі Catalyst 9000 миттєво перераховує вартість шляхів для кожного активного VLAN/MST і може перекинути заблоковані порти по всьому кампусу. Ніколи не перемикайте режим вартості на одному комутаторі в робочий час; розгортайте глобально на всіх комутаторах у планове вікно та перевіряйте кореневі шляхи через `show spanning-tree`.',
        'Операційний ризик і детермінований відкат (rollback): у проєктах із `lacp max-bundle` встановлення `lacp port-priority` на комутаторі з вищим `lacp system-priority` (`32768`) нічого не дає, доки ви явно не знизите його `lacp system-priority` нижче партнера (`100 < 32768`). Архівуйте конфігурації (`copy running-config flash:pre-workbook.cfg`) перед тестуванням змін pathcost або пріоритетів LACP і відкочуйте через `no spanning-tree pathcost method long` або `configure replace` при небажаному блокуванні портів.'
      ],
      cliTitles: [
        'Базова конфігурація топології практикуму (Long Path Cost і детермінований майстер LACP)',
        'Команди перевірки обчислень практикуму'
      ],
      expected:
        'Simulated evidence: за `spanning-tree pathcost method long` команда `show spanning-tree vlan 120` показує, що шлях `100G + 25G` із Root Path Cost `1000` (`200 + 800`) перемагає `10G + 25G` (`2800`); `show lacp internal` підтверджує, що `SW-DIST-1` (`System ID 100`) тримає `Twe1/0/3` (`100.3`) і `Twe1/0/4` (`200.4`) у `bndl` (`P`), а `Twe1/0/1` і `Twe1/0/2` — у `hot-sby` (`H`).',
      comparisonTable: {
        title: 'Довідник Short проти Long вартості шляхів STP та 4-крокового тайбрейкера',
        headers: ['Швидкість лінка / Метрика', 'Short Cost (типова 802.1D)', 'Long Cost (802.1t `long`)', 'Інженерне правило практикуму'],
        rows: [
          ['100 Mbps FastEthernet', '19', '200,000', 'Застаріла; уникати в сучасних кампусах'],
          ['1 Gbps GigabitEthernet', '4', '20,000', 'Дорожче за 10G+ в обох режимах'],
          ['10 Gbps TenGigabitEthernet', '2', '2,000', 'Зрівнюється з 25G/40G/100G у Short Cost (ПАСТКА!)'],
          ['25 Gbps TwentyFiveGigE', '2', '800', 'Чітко виграє в 10G за Long Cost'],
          ['40 Gbps FortyGigabitEthernet', '2', '500', 'Чітко виграє в 25G за Long Cost'],
          ['100 Gbps HundredGigabitEthernet', '2', '200', 'У 5x вигідніше за 10G (`200` проти `2000`) за Long Cost']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор доступу обирає резервний шлях розподілу 10G як Root Port (`FWD`) і блокує основний аплінк 25G за 100G (`Altn BLK`)',
          causes: [
            'Комутатори працюють із типовою короткою вартістю (`short`), де `100G = 2`, `25G = 2` і `10G = 2`, що створює нічию (`2+2 = 4`), розв’язану меншою MAC-адресою резервного комутатора розподілу.',
            'Лише половина кампусу перейшла на `spanning-tree pathcost method long`, спотворивши порівняння вартостей.'
          ],
          resolution: [
            'Перевірте `show spanning-tree pathcost method` і стовпець Cost у `show spanning-tree vlan <id>` на кожному комутаторі ядра, розподілу та доступу.',
            'Узгоджено застосуйте `spanning-tree pathcost method long` на всіх комутаторах (`100G+25G = 1000` проти `10G+25G = 2800`), спрямувавши Root Port на основний шлях 100G.'
          ]
        },
        {
          symptom: 'Інженер налаштував `lacp port-priority 10` на портах Access-1 `Twe1/0/1–2`, але Core-1 усе одно активує `Twe1/0/3–4` у групі `max-bundle 2`',
          causes: [
            'Core-1 має чисельно нижчий LACP System ID (`32768.0200.0000.0005` або явний `system-priority 100`), ніж Access-1 (`32768.0200.0000.0011`), що робить Core-1 майстром вибору LACP.',
            'Оскільки активацією учасників керує Core-1, локальні значення `lacp port-priority` на Access-1 ігноруються під час відбору LACP.'
          ],
          resolution: [
            'Перевірте `show lacp sys-id` і `show lacp neighbor` з обох боків, щоб визначити комутатор із найменшим System ID (`Priority, MAC`).',
            'Налаштуйте `lacp port-priority` на боці-майстрі (`Core-1`) або задайте явний `lacp system-priority 100` тій стороні, яка має керувати відбором.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Задача 1 (Вибори Root і вартість шляху): У VLAN 120 `SW-CORE-1` (`prio 4096`, MAC `0200.0000.0010`) з’єднаний на `10G` із `SW-DIST-1` (`prio 8192`, MAC `0200.0000.0020`). `SW-CORE-2` (`prio 4096`, MAC `0200.0000.0008`) з’єднаний на `100G` із `SW-DIST-1` і на `10G` із `SW-DIST-2` (`prio 8192`, MAC `0200.0000.0010`). `SW-ACC-1` з’єднаний на `25G` з обома `SW-DIST-1` і `SW-DIST-2`. Хто стане Root Bridge і який аплінк `SW-ACC-1` виграє Root Port за Short проти Long вартості шляхів?',
          a: 'Крок 1 (Вибори Root Bridge у VLAN 120 із SysIDExt):\n- `SW-CORE-1` BID = `4216.0200.0000.0010`\n- `SW-CORE-2` BID = `4216.0200.0000.0008`\n- `SW-DIST-1`/`2` BID = `8312.*`\nОбидва ядра мають рівний пріоритет `4216` (`4096+120`); найменший MAC перемагає -> **`SW-CORE-2` (`0200.0000.0008`) стає Root Bridge**.\n\nКрок 2 (Short Path Cost — застаріла типова):\n- Шлях через `SW-DIST-1`: `2 (100G) + 2 (25G) = 4`\n- Шлях через `SW-DIST-2`: `2 (10G) + 2 (25G) = 4`\nВартість збігається на `4`! Тайбрейкер #2 порівнює Sender BID: `SW-DIST-2` (`8312.0200.0000.0010`) < `SW-DIST-1` (`8312.0200.0000.0020`) -> **`SW-ACC-1` обирає повільний шлях `10G` через `SW-DIST-2`!**\n\nКрок 3 (Long Path Cost — `spanning-tree pathcost method long`):\n- Шлях через `SW-DIST-1`: `200 (100G) + 800 (25G) = 1,000`\n- Шлях через `SW-DIST-2`: `2,000 (10G) + 800 (25G) = 2,800`\n`1,000 < 2,800` -> **`SW-ACC-1` коректно обирає шлях `100G+25G` через `SW-DIST-1` як Root Port, а аплінк до `SW-DIST-2` переводить у RSTP `Alternate (Discarding)`!**',
          difficulty: 'Principal'
        },
        {
          q: 'Задача 2 (Тайбрейкер Port ID і RSTP Alternate): `SW-ACC-2` має два незгруповані аплінки `25G` до ОДНОГО висхідного `SW-DIST-1` (`Cost = 1,000` на обох). На `SW-DIST-1` порт `Twe1/0/10` має типовий пріоритет (`128.10`) і йде до `SW-ACC-2 Twe1/0/2` (`128.2`), тоді як `Twe1/0/12` має `spanning-tree vlan 120 port-priority 64` (`64.12`) і йде до `SW-ACC-2 Twe1/0/1` (`128.1`). Який порт `SW-ACC-2` стане Root Port проти Alternate Port — і що зміниться, якщо `SW-DIST-1` залишить обидва на типовому `128`?',
          a: 'Крок 1 (Порівняння Cost і Sender BID): обидва шляхи мають однакову Root Path Cost (`1,000`) та однаковий Sender BID (`SW-DIST-1`).\nКрок 2 (Порівняння Sender Port ID висхідного боку — НЕ локального номера порту!):\n- Шлях на `SW-DIST-1 Twe1/0/12`: Sender Port ID = `64.12`\n- Шлях на `SW-DIST-1 Twe1/0/10`: Sender Port ID = `128.10`\nОскільки `64.12 < 128.10`, **`SW-ACC-2 Twe1/0/1` стає Root Port (`FWD`)**, а **`SW-ACC-2 Twe1/0/2` стає RSTP Alternate (`BLK`)**.\n\nКрок 3 (Якщо `SW-DIST-1` лишив типовий пріоритет `128` на обох портах):\nSender Port ID стають `128.10` проти `128.12`. Оскільки `128.10 < 128.12`, **`SW-ACC-2 Twe1/0/2` (локальний порт 2!) виграє Root Port**, хоча локально має номер 2 — що доводить, що локальний Receiver Port ID (Крок 4) не використовується, коли відрізняються висхідні порти.',
          difficulty: 'Principal'
        },
        {
          q: 'Задача 3 (Відбір активних у LACP): `SW-DIST-1` (`lacp system-priority 100`, MAC `0200.0000.0005`) з’єднаний 4x `25G` лінками (`Twe1/0/1–4`) з `SW-ACC-1` (`32768`, MAC `0200.0000.0011`) із `lacp max-bundle 2` та `port-channel min-links 2`. `SW-DIST-1` задає `port-priority 100` на `1/0/3` і `200` на `1/0/4` (залишаючи `1/0/1–2` на типовому `32768`), а `SW-ACC-1` задає `port-priority 10` на `1/0/1–2`. Які два порти зберуться `(P)` і що станеться при одночасному падінні `1/0/3` та `1/0/4`?',
          a: 'Крок 1 (Визначення майстра LACP за найменшим System ID):\n`SW-DIST-1` (`100.0200.0000.0005`) < `SW-ACC-1` (`32768.0200.0000.0011`) -> **відбір портів визначає `SW-DIST-1`** (`port-priority 10` на `SW-ACC-1` ігнорується!).\n\nКрок 2 (Сортування учасників `SW-DIST-1` за `(port-priority, port-number)`):\n1. `Twe1/0/3` (`100.3`) -> **Bundled (`P`)**\n2. `Twe1/0/4` (`200.4`) -> **Bundled (`P`)**\n3. `Twe1/0/1` (`32768.1`) -> **Hot-Standby (`H`)**\n4. `Twe1/0/2` (`32768.2`) -> **Hot-Standby (`H`)**\n\nКрок 3 (Подвійна відмова проти Min-Links):\n- Якщо падає лише `1/0/3`, а `1/0/1` швидко активується, `Po10` лишається в роботі з 2 активними лінками (`1/0/4 + 1/0/1`).\n- Якщо одночасно падають `1/0/3` та `1/0/4`, а `1/0/1–2` також несправні чи не встигають піднятись удвох, кількість активних лінків падає нижче `min-links 2`, чисто переводячи `Port-channel10` у `down`, щоб маршрутизація пішла в обхід замість насичення 1 лінка.',
          difficulty: 'Principal'
        },
        {
          q: 'Задача 4 (Математика хешу RBH і стеля одного потоку): Ви розширюєте LACP-пучок 2x 25G до 3x 25G (75G сумарно) під `src-dst-ip` між міжмережевим екраном (`10.1.0.1`) та 100 клієнтськими IP (`10.10.1.1–100`) через порт 443. Розрахуйте поділ кошиків RBH для 3 проти 4 лінків та поведінку єдиного TLS-потоку резервного копіювання на 30 Gbps.',
          a: 'Крок 1 (Перекіс 8-кошикового RBH):\n- На **3 лінках** 8 кошиків RBH діляться як `3 + 3 + 2` (`37.5% / 37.5% / 25%`) -> лінки 1 і 2 несуть на 50% більше кошиків потоків, ніж лінк 3.\n- На **4 лінках** (степінь 2) 8 кошиків RBH діляться рівно `2 + 2 + 2 + 2` (по `25%`).\n\nКрок 2 (VIP і реальність одного потоку):\n- Оскільки `src-dst-ip` хешує 100 клієнтів до `10.1.0.1`, різні IP клієнтів розподіляються по кошиках (`src-dst-mixed-ip-port` додатково додає TCP-порти джерела для розподілу кількох сесій одного клієнта). Проте **одне** TLS-з’єднання резервного копіювання на 30 Gbps хешується рівно на ОДИН учасник 25G (стеля `25G`), відкидаючи ~5 Gbps на виході незалежно від 3 чи 4 лінків у пучку до переходу на 40G/100G.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Виконання 4 інтерактивних задач із виборів STP, вартості та LACP',
        objectives: [
          'Розрахувати на папері — а потім перевірити в CLI IOS-XE — переможця Root Bridge, Root Port при Short-проти-Long, тайбрейкер Sender Port-ID та стани учасників LACP `max-bundle`.',
          'Перевірити розподіл кошиків RBH на 2, 3 і 4 зібраних учасниках за допомогою `test etherchannel load-balance`.'
        ],
        steps: [
          'Задача A (математика BID): обчисліть підсумковий BID (`Priority + SysIDExt + MAC`) для VLAN `120` на чотирьох комутаторах (`4096`/`8192`/`32768`) і підтвердьте переможця через `show spanning-tree vlan 120`.',
          'Задача B (Short проти Long Cost): передбачте вибір Root Port для `100G+25G` проти `10G+25G`, потім увімкніть `spanning-tree pathcost method long` і перевірте зміну Cost із `4` (нічия) на `1000` проти `2800`.',
          'Задача C (Sender Port ID): застосуйте `spanning-tree vlan 120 port-priority 64` на порту з більшим номером на висхідному Designated-комутаторі та перевірте зміну ролей Root проти Alternate у `show spanning-tree`.',
          'Задача D (Майстер LACP і математика хешу): задайте `lacp system-priority 100` на `SW-DIST-1`, `max-bundle 2` і суперечливі `port-priority` з обох боків; перевірте `show lacp internal` (`P` проти `H`), далі протестуйте розподіл кошиків на 3-лінковому та 4-лінковому пучках.'
        ]
      }
    },
    {
      title: 'Interaktywny zeszyt ćwiczeń obliczeniowych elekcji Root STP, kosztu ścieżek i haszowania LACP',
      designBrief:
        'Rozwiąż krok po kroku deterministyczne elekcje BID w STP, pułapki kosztu long-vs-short dla 10G/25G/100G, 4-etapowe reguły rozstrzygania Root/Alternate Port, dobór LACP max-bundle oraz matematykę 8 koszyków RBH.',
      overview:
        'Rozmowy kwalifikacyjne na głównego architekta sieci oraz analiza żywych awarii wymagają szybkiego, precyzyjnego wyliczania decyzji topologicznych Spanning Tree i doboru łączy wiązek LACP wprost z surowych wartości Bridge ID, prędkości interfejsów i priorytetów. Ten praktyczny zeszyt ćwiczeń prowadzi przez 4 stopniowane zadania topologiczne — porównujące krótki vs długi koszt ścieżki na uplinkach 10G/25G/100G, stosujące 4-etapowe rozstrzyganie Root Port, przewidujące porty RSTP Alternate, rozwiązujące pułapki LACP `max-bundle` + `port-priority` oraz badające rozkład 8 koszyków RBH — z pełnymi rozwiązaniami krok po kroku w sekcjach Q&A oraz Lab.',
      keyConcepts: [
        {
          term: 'Anatomia Bridge ID (`Priority + SysIDExt + Base MAC`)',
          detail:
            'Przy aktywnym `spanning-tree extend system-id` (obowiązkowo domyślnie na Catalyst 9000) 8-bajtowy BID ma postać: `[4-bitowy konfigurowany priorytet (wielokrotności 4096)] + [12-bitowy ID VLAN/Instance] + [48-bitowy bazowy MAC]`. Dla VLAN `120` z ustawionym priorytetem `4096` wynikowy priorytet numeryczny BID wynosi `4216` (`4096 + 120`). Najniższy numeryczny BID wygrywa jako Root Bridge.'
        },
        {
          term: '4-etapowa hierarchia rozstrzygania Root Port w STP',
          detail:
            'Przełącznik niebędący Root wybiera swój jedyny Root Port, oceniając odebrane BPDU ściśle według kolejności: (1) najniższy skumulowany **koszt ścieżki do Root (Root Path Cost)**; (2) najniższy **Sender Bridge ID** (BID nadrzędnego sąsiada); (3) najniższy **Sender Port ID** (`Sender Port Priority.Sender Port Number`, domyślnie `128.x`); (4) najniższy **lokalny Receiver Port ID** (istotny wyłącznie przy dwóch łączach do koncentratora lub tego samego przełącznika).'
        },
        {
          term: 'Pułapka krótkiego (16-bit) vs długiego (32-bit 802.1t) kosztu ścieżki (`10G/25G/100G`)',
          detail:
            'Starszy krótki koszt ścieżki (Short Path Cost) obcina wartość do `2` dla WSZYSTKICH łączy >= 10 Gbps (`1G=4`, `10G=2`, `25G=2`, `40G=2`, `100G=2`), przez co STP traktuje zapasowe łącze `10G` na równi z głównym światłowodem `100G`! Długi koszt ścieżki (`spanning-tree pathcost method long`, `20,000,000,000 / kbps`) wyraźnie rozróżnia prędkości: `1G = 20,000`, `10G = 2,000`, `25G = 800`, `40G = 500`, `100G = 200`.'
        },
        {
          term: 'Wybór RSTP Alternate Port i Designated Port',
          detail:
            'Po wyznaczeniu Root Portów każdy segment wybiera jeden Designated Port (przełącznik ogłaszający najniższy Root Path Cost w dany segment; przy remisie wygrywa najniższy Sender BID). Każdy port niebędący Root ani Designated słyszący lepsze BPDU od *innego* sąsiada staje się **Alternate Port** (`Discarding` / natychmiastowy następca Root Port).'
        },
        {
          term: 'Mistrz wyboru aktywnych łączy LACP i matematyka koszyków RBH',
          detail:
            'Gdy liczba skonfigurowanych członków przekracza `lacp max-bundle`, przełącznik o numerycznie najniższym **LACP System ID (`Priority + MAC`)** decyduje, które porty fizyczne staną się Bundled (`P`) vs Hot-Standby (`H`), używając własnych `(lacp port-priority, port-number)` — całkowicie ignorując lokalne wartości `port-priority` partnera! Tymczasem sprzęt haszuje ruch do 8 koszyków RBH (`2/4/8` łączy dzieli się `4-4` / `2-2-2-2` / `1x8`; `3` łącza powodują skośność `3-3-2`).'
        }
      ],
      architectureDetails: [
        'Złote zasady ćwiczeń — zawsze weryfikuj metodę pathcost globalnie: zmieszanie jednego przełącznika na długim koszcie (`100G = 200`) z sąsiadem na krótkim (`100G = 2`) nieprzewidywalnie psuje inżynierię ścieżek w kampusie, ponieważ STP porównuje surowe sumy bez przeliczania jednostek. Umieść `spanning-tree pathcost method long` w każdym bazowym szablonie wdrożeniowym Catalyst 9300/9500.',
        'Złote zasady ćwiczeń — Sender vs Receiver Port Priority: inżynierowie często błędnie ustawiają `spanning-tree port-priority 64` na *podrzędnym* przełączniku dostępowym, oczekując pokierowania wyborem Root Port na dwóch równoległych uplinkach. Pamiętaj, że Krok 3 ocenia Port ID **nadrzędnego nadawcy (Sender)** (`64.12 < 128.10`), więc `port-priority` należy stroić na *nadrzędnym* przełączniku Designated wysyłającym ramki BPDU!',
        'Warunki wstępne i ograniczenia platformowe: zmiana `spanning-tree pathcost method long` na działającym Catalyst 9000 natychmiast przelicza koszt każdego aktywnego VLAN/instancji MST i może przełączyć zablokowane porty w całym kampusie. Nigdy nie zmieniaj metody kosztu tylko na jednym przełączniku w godzinach produkcji; wdrażaj globalnie na wszystkich przełącznikach w oknie serwisowym i zweryfikuj ścieżki do Root przez `show spanning-tree`.',
        'Ryzyko operacyjne i deterministyczny rollback: w projektach z `lacp max-bundle` ustawienie `lacp port-priority` na przełączniku o wyższym `lacp system-priority` (`32768`) nie daje żadnego efektu, dopóki jawnie nie obniżysz jego `lacp system-priority` poniżej partnera (`100 < 32768`). Archiwizuj konfiguracje (`copy running-config flash:pre-workbook.cfg`) przed testowaniem zmian pathcost lub priorytetów LACP i wycofuj przez `no spanning-tree pathcost method long` lub `configure replace`, jeśli pojawi się niepożądane blokowanie portów.'
      ],
      cliTitles: [
        'Konfiguracja bazowa topologii ćwiczeń (Long Path Cost i deterministyczny mistrz LACP)',
        'Polecenia weryfikacji obliczeń z zeszytu ćwiczeń'
      ],
      expected:
        'Simulated evidence: przy `spanning-tree pathcost method long` polecenie `show spanning-tree vlan 120` pokazuje, że ścieżka `100G + 25G` o Root Path Cost `1000` (`200 + 800`) pokonuje `10G + 25G` (`2800`); `show lacp internal` potwierdza, że `SW-DIST-1` (`System ID 100`) utrzymuje `Twe1/0/3` (`100.3`) i `Twe1/0/4` (`200.4`) w `bndl` (`P`), pozostawiając `Twe1/0/1` i `Twe1/0/2` w `hot-sby` (`H`).',
      comparisonTable: {
        title: 'Zestawienie krótkiego vs długiego kosztu ścieżki STP oraz 4-etapowych reguł rozstrzygania',
        headers: ['Prędkość łącza / Metryka', 'Short Cost (domyślny 802.1D)', 'Long Cost (802.1t `long`)', 'Zasada inżynierska ćwiczeń'],
        rows: [
          ['100 Mbps FastEthernet', '19', '200,000', 'Przestarzałe; unikać we współczesnych kampusach'],
          ['1 Gbps GigabitEthernet', '4', '20,000', 'Droższe niż 10G+ w obu trybach'],
          ['10 Gbps TenGigabitEthernet', '2', '2,000', 'Remisuje z 25G/40G/100G w Short Cost (PUŁAPKA!)'],
          ['25 Gbps TwentyFiveGigE', '2', '800', 'Wyraźnie pokonuje 10G w Long Cost'],
          ['40 Gbps FortyGigabitEthernet', '2', '500', 'Wyraźnie pokonuje 25G w Long Cost'],
          ['100 Gbps HundredGigabitEthernet', '2', '200', '5x korzystniejsze niż 10G (`200` vs `2000`) w Long Cost']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik dostępowy wybiera zapasową ścieżkę dystrybucyjną 10G jako Root Port (`FWD`) i blokuje główny uplink 25G za 100G (`Altn BLK`)',
          causes: [
            'Przełączniki działają na domyślnym krótkim koszcie (`short`), gdzie `100G = 2`, `25G = 2` i `10G = 2`, wymuszając remis (`2+2 = 4`) rozstrzygany niższym adresem MAC zapasowego przełącznika dystrybucyjnego.',
            'Tylko połowa kampusu wdrożyła `spanning-tree pathcost method long`, zniekształcając porównanie kosztów.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree pathcost method` oraz kolumnę Cost w `show spanning-tree vlan <id>` na każdym przełączniku rdzenia, dystrybucji i dostępu.',
            'Wdróż `spanning-tree pathcost method long` spójnie na wszystkich przełącznikach (`100G+25G = 1000` vs `10G+25G = 2800`), wymuszając Root Port na głównej ścieżce 100G.'
          ]
        },
        {
          symptom: 'Inżynier ustawił `lacp port-priority 10` na portach Access-1 `Twe1/0/1–2`, lecz Core-1 nadal aktywuje `Twe1/0/3–4` w grupie `max-bundle 2`',
          causes: [
            'Core-1 posiada numerycznie niższy LACP System ID (`32768.0200.0000.0005` lub jawny `system-priority 100`) niż Access-1 (`32768.0200.0000.0011`), czyniąc Core-1 mistrzem wyboru LACP.',
            'Ponieważ o aktywacji członków decyduje Core-1, lokalne wartości `lacp port-priority` na Access-1 są ignorowane podczas wyboru LACP.'
          ],
          resolution: [
            'Sprawdź `show lacp sys-id` i `show lacp neighbor` po obu stronach, aby ustalić, który przełącznik posiada najniższy System ID (`Priority, MAC`).',
            'Skonfiguruj `lacp port-priority` na przełączniku mistrzowskim (`Core-1`) albo ustaw jawne `lacp system-priority 100` po stronie mającej sprawować kontrolę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Zadanie 1 (Elekcja Root i koszt ścieżki): W VLAN 120 `SW-CORE-1` (`prio 4096`, MAC `0200.0000.0010`) łączy się na `10G` z `SW-DIST-1` (`prio 8192`, MAC `0200.0000.0020`). `SW-CORE-2` (`prio 4096`, MAC `0200.0000.0008`) łączy się na `100G` z `SW-DIST-1` i na `10G` z `SW-DIST-2` (`prio 8192`, MAC `0200.0000.0010`). `SW-ACC-1` łączy się na `25G` z oboma `SW-DIST-1` i `SW-DIST-2`. Który przełącznik zostanie Root Bridge i który uplink `SW-ACC-1` wygra jako Root Port przy koszcie Short vs Long?',
          a: 'Krok 1 (Elekcja Root Bridge w VLAN 120 z SysIDExt):\n- `SW-CORE-1` BID = `4216.0200.0000.0010`\n- `SW-CORE-2` BID = `4216.0200.0000.0008`\n- `SW-DIST-1`/`2` BID = `8312.*`\nOba przełączniki rdzeniowe remisują na `4216` (`4096+120`); najniższy MAC wygrywa -> **`SW-CORE-2` (`0200.0000.0008`) zostaje Root Bridge**.\n\nKrok 2 (Short Path Cost — starszy domyślny):\n- Ścieżka przez `SW-DIST-1`: `2 (100G) + 2 (25G) = 4`\n- Ścieżka przez `SW-DIST-2`: `2 (10G) + 2 (25G) = 4`\nKoszt remisuje na `4`! Reguła #2 porównuje Sender BID: `SW-DIST-2` (`8312.0200.0000.0010`) < `SW-DIST-1` (`8312.0200.0000.0020`) -> **`SW-ACC-1` wybiera wolną ścieżkę `10G` przez `SW-DIST-2`!**\n\nKrok 3 (Long Path Cost — `spanning-tree pathcost method long`):\n- Ścieżka przez `SW-DIST-1`: `200 (100G) + 800 (25G) = 1,000`\n- Ścieżka przez `SW-DIST-2`: `2,000 (10G) + 800 (25G) = 2,800`\n`1,000 < 2,800` -> **`SW-ACC-1` poprawnie wybiera ścieżkę `100G+25G` przez `SW-DIST-1` jako Root Port, a uplink do `SW-DIST-2` ustawia w RSTP `Alternate (Discarding)`!**',
          difficulty: 'Principal'
        },
        {
          q: 'Zadanie 2 (Rozstrzyganie Port ID i RSTP Alternate): `SW-ACC-2` ma dwa niezgrupowane uplinki `25G` do TEGO SAMEGO nadrzędnego `SW-DIST-1` (`Cost = 1,000` na obu). Na `SW-DIST-1` port `Twe1/0/10` ma domyślny priorytet (`128.10`) i łączy się z `SW-ACC-2 Twe1/0/2` (`128.2`), zaś `Twe1/0/12` ma `spanning-tree vlan 120 port-priority 64` (`64.12`) i łączy się z `SW-ACC-2 Twe1/0/1` (`128.1`). Który port `SW-ACC-2` będzie Root Port vs Alternate Port — i co się odwróci, gdy `SW-DIST-1` zostawi oba na domyślnym `128`?',
          a: 'Krok 1 (Porównanie Cost i Sender BID): obie ścieżki mają identyczny Root Path Cost (`1,000`) i identyczny Sender BID (`SW-DIST-1`).\nKrok 2 (Porównanie nadrzędnego Sender Port ID — NIE lokalnego numeru portu!):\n- Ścieżka do `SW-DIST-1 Twe1/0/12`: Sender Port ID = `64.12`\n- Ścieżka do `SW-DIST-1 Twe1/0/10`: Sender Port ID = `128.10`\nPonieważ `64.12 < 128.10`, **`SW-ACC-2 Twe1/0/1` zostaje Root Port (`FWD`)**, a **`SW-ACC-2 Twe1/0/2` zostaje RSTP Alternate (`BLK`)**.\n\nKrok 3 (Jeśli `SW-DIST-1` zostawił domyślny priorytet `128` na obu portach):\nSender Port ID wynoszą `128.10` vs `128.12`. Ponieważ `128.10 < 128.12`, **`SW-ACC-2 Twe1/0/2` (lokalny port 2!) wygrywa Root Port**, mimo że lokalnie ma numer 2 — dowodząc, że lokalny Receiver Port ID (Krok 4) nie jest sprawdzany, gdy porty nadrzędne się różnią.',
          difficulty: 'Principal'
        },
        {
          q: 'Zadanie 3 (Wybór aktywnych w LACP): `SW-DIST-1` (`lacp system-priority 100`, MAC `0200.0000.0005`) łączy się przez 4x `25G` (`Twe1/0/1–4`) z `SW-ACC-1` (`32768`, MAC `0200.0000.0011`) z `lacp max-bundle 2` i `port-channel min-links 2`. `SW-DIST-1` ustawia `port-priority 100` na `1/0/3` i `200` na `1/0/4` (zostawiając `1/0/1–2` na domyślnym `32768`), a `SW-ACC-1` ustawia `port-priority 10` na `1/0/1–2`. Które dwa porty połączą się `(P)` i co się stanie, jeśli padną jednocześnie `1/0/3` i `1/0/4`?',
          a: 'Krok 1 (Wyznaczenie mistrza LACP przez najniższy System ID):\n`SW-DIST-1` (`100.0200.0000.0005`) < `SW-ACC-1` (`32768.0200.0000.0011`) -> **o doborze portów decyduje `SW-DIST-1`** (`port-priority 10` po stronie `SW-ACC-1` jest ignorowane!).\n\nKrok 2 (Sortowanie członków `SW-DIST-1` według `(port-priority, port-number)`):\n1. `Twe1/0/3` (`100.3`) -> **Bundled (`P`)**\n2. `Twe1/0/4` (`200.4`) -> **Bundled (`P`)**\n3. `Twe1/0/1` (`32768.1`) -> **Hot-Standby (`H`)**\n4. `Twe1/0/2` (`32768.2`) -> **Hot-Standby (`H`)**\n\nKrok 3 (Podwójna awaria vs Min-Links):\n- Jeśli padnie tylko `1/0/3`, a `1/0/1` szybko awansuje, `Po10` pozostaje aktywne z 2 działającymi łączami (`1/0/4 + 1/0/1`).\n- Jeśli `1/0/3` i `1/0/4` padną naraz, a `1/0/1–2` również zawiodą lub nie podniosą się oba, liczba aktywnych łączy spada poniżej `min-links 2`, czysto zamykając `Port-channel10` do `down`, aby routing przełączył ścieżkę zamiast wysycić 1 łącze.',
          difficulty: 'Principal'
        },
        {
          q: 'Zadanie 4 (Matematyka hasza RBH i sufit jednego przepływu): Migrujesz wiązkę LACP 2x 25G do 3x 25G (75G łącznie) na `src-dst-ip` między zaporą (`10.1.0.1`) a 100 adresami klientów (`10.10.1.1–100`) po porcie 443. Wylicz podział koszyków RBH dla 3 vs 4 łączy oraz zachowanie pojedynczego strumienia kopii zapasowej TLS o przepływności 30 Gbps.',
          a: 'Krok 1 (Skośność 8-koszykowego RBH):\n- Przy **3 łączach** 8 koszyków RBH dzieli się `3 + 3 + 2` (`37.5% / 37.5% / 25%`) -> łącza 1 i 2 obsługują o 50% więcej koszyków przepływów niż łącze 3.\n- Przy **4 łączach** (potęga 2) 8 koszyków RBH dzieli się równo `2 + 2 + 2 + 2` (po `25%`).\n\nKrok 2 (VIP i realia pojedynczego przepływu):\n- Ponieważ `src-dst-ip` haszuje 100 klientów względem `10.1.0.1`, różne IP klientów rozkładają się po koszykach (`src-dst-mixed-ip-port` dodaje także źródłowe porty TCP dla rozłożenia wielu sesji jednego klienta). Jednak **pojedyncze** połączenie TCP kopii zapasowej TLS 30 Gbps haszuje się na dokładnie JEDNEGO członka 25G (maksymalny pułap `25G`), zrzucając ~5 Gbps bez względu na 3 czy 4 łącza w wiązce bez przejścia na 40G/100G.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonanie 4 interaktywnych zadań z elekcji STP, kosztu i LACP',
        objectives: [
          'Obliczyć na papierze — a następnie zweryfikować w CLI IOS-XE — zwycięzcę Root Bridge, Root Port w Short-vs-Long, rozstrzyganie Sender Port-ID i stany członków LACP `max-bundle`.',
          'Zweryfikować rozkład koszyków RBH na 2, 3 i 4 zgrupowanych członkach przy użyciu `test etherchannel load-balance`.'
        ],
        steps: [
          'Zadanie A (Matematyka BID): wylicz wynikowy BID (`Priority + SysIDExt + MAC`) dla VLAN `120` na czterech przełącznikach (`4096`/`8192`/`32768`) i potwierdź zwycięzcę przez `show spanning-tree vlan 120`.',
          'Zadanie B (Short vs Long Cost): przewidź wybór Root Port dla `100G+25G` vs `10G+25G` przed włączeniem `spanning-tree pathcost method long` i weryfikacją zmiany Cost z `4` (remis) na `1000` vs `2800`.',
          'Zadanie C (Sender Port ID): ustaw `spanning-tree vlan 120 port-priority 64` na porcie o wyższym numerze po stronie nadrzędnego przełącznika Designated i zweryfikuj zamianę ról Root vs Alternate w `show spanning-tree`.',
          'Zadanie D (Mistrz LACP i matematyka hasza): skonfiguruj `lacp system-priority 100` na `SW-DIST-1`, `max-bundle 2` oraz sprzeczne wartości `port-priority` po obu stronach; zbadaj `show lacp internal` (`P` vs `H`), a potem przetestuj rozkład koszyków na wiązce 3-łączowej i 4-łączowej.'
        ]
      }
    }
  );
})();
