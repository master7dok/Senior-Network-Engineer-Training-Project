// Ukrainian (uk) and Polish (pl) localization overlay for Phase 2 Cisco curriculum topics
(() => {
  const root = (window.LEARNING_I18N ??= {});
  for (const lang of ['uk', 'pl']) {
    const l = (root[lang] ??= { vendors: {} });
    const vendors = (l.vendors ??= {});
    const v = (vendors.cisco ??= { topics: {} });
    v.topics ??= {};
  }
  const reg = (lang, id, topic) => {
    window.LEARNING_I18N[lang].vendors.cisco.topics[id] = topic;
  };

  // =========================================================================
  // 0. c9300-lacp-rehearsal
  // =========================================================================
  reg('uk', 'c9300-lacp-rehearsal', {
    title: 'Підтвердження відмовостійкості EtherChannel перед передачею в експлуатацію',
    overview: 'Досяжний шлюз доводить працездатність лише одного шляху. Для приймання необхідно, щоб кожен запланований учасник передавав трафік і залишалося достатньо запасної пропускної здатності під час обслуговування. LACP узгоджує склад агрегату, тоді як окремий алгоритм хешування обирає вихідний лінк.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Від’єднайте обидва тестові лінки перед відновленням збережених секцій інтерфейсів і Port-Channel. Спочатку підключіть один перевірений шлях, щоб уникнути паралельних автономних лінків.'
      }
    ],
    architectureDetails: [
      'Host A → комутатор доступу → Po12 [Gi1/0/1 + Gi1/0/2] → комутатор розподілу → Host B'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Другий кабель підключено до незалежного комутатора. Обидва лінки мають несучу, проте в агрегаті працює лише один учасник.',
        causes: [
          'Спочатку порівняйте System ID партнера та операційні ключі. Перевірте карту патчингу, швидкості учасників, режим switchport і дозволені VLAN. Ніколи не примушуйте статичну агрегацію, щоб приховати несумісність партнерів.'
        ],
        resolution: [
          'Використайте два ізольовані комутатори з VLAN 120 та хостами доступу 192.0.2.11/24 і .12. Налаштуйте обидва боки перед патчингом. Запустіть безперервний ping, від’єднайте одного учасника та виміряйте втрачені пакети. Відновіть лінк і повторіть на іншому учаснику. Зафіксуйте залишкову пропускну здатність.',
          'Очікувані свідчення (змодельовані) · Po12(SU) LACP Gi1/0/1(P) Gi1/0/2(P). S означає Layer 2, U — у використанні, P — у складі агрегату (bundled). Переконайтеся, що VLAN 120 пересилається через Po12.',
          'Від’єднайте обидва тестові лінки перед відновленням збережених секцій інтерфейсів і Port-Channel. Спочатку підключіть один перевірений шлях, щоб уникнути паралельних автономних лінків.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи може один TCP-потік підтвердити сумарну пропускну здатність агрегату?',
        a: 'Стабільне хешування зазвичай тримає один потік на одному лінку. Змінюйте поля, що використовуються налаштованим хешем, у кількох потоках і порівнюйте приріст лічильників на учасниках.'
      },
      {
        q: 'Обидва учасники відображаються як bundled. Як погодити вікно обслуговування з вимкненням одного лінка?',
        a: 'Виміряйте пікове сумарне навантаження, навантаження на кожного учасника та скидання в чергах протягом репрезентативної зміни. Змоделюйте залишкову ємність без одного лінка і перевірте контрольовану втрату учасника в лабораторії. Два лінки 10G, що разом передають 13G, не витримають такого ж навантаження на одному аплінку, навіть якщо LACP збігається миттєво.'
      }
    ],
    labExercise: {
      title: 'Підтвердження відмовостійкості EtherChannel перед передачею в експлуатацію',
      objectives: [
        'Другий кабель підключено до незалежного комутатора. Обидва лінки мають несучу, проте в агрегаті працює лише один учасник.',
        'Очікувані свідчення (змодельовані) · Po12(SU) LACP Gi1/0/1(P) Gi1/0/2(P). S означає Layer 2, U — у використанні, P — у складі агрегату (bundled). Переконайтеся, що VLAN 120 пересилається через Po12.'
      ],
      steps: [
        'Використайте два ізольовані комутатори з VLAN 120 та хостами доступу 192.0.2.11/24 і .12. Налаштуйте обидва боки перед патчингом. Запустіть безперервний ping, від’єднайте одного учасника та виміряйте втрачені пакети. Відновіть лінк і повторіть на іншому учаснику. Зафіксуйте залишкову пропускну здатність.',
        'Від’єднайте обидва тестові лінки перед відновленням збережених секцій інтерфейсів і Port-Channel. Спочатку підключіть один перевірений шлях, щоб уникнути паралельних автономних лінків.'
      ]
    }
  });

  reg('pl', 'c9300-lacp-rehearsal', {
    title: 'Potwierdzenie odporności EtherChannel przed przekazaniem do eksploatacji',
    overview: 'Osiągalna brama dowodzi działania tylko jednej ścieżki. Odbiór wymaga, aby każdy zaplanowany port członkowski przenosił ruch oraz aby podczas prac utrzymaniowych pozostała wystarczająca przepustowość zapasowa. LACP negocjuje skład agregatu, natomiast osobny mechanizm haszowania wybiera łącze wychodzące.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Odłącz oba łącza testowe przed przywróceniem zapisanych sekcji interfejsów i Port-Channel. Najpierw podłącz jedną zweryfikowaną ścieżkę, aby uniknąć równoległych niezależnych łączy.'
      }
    ],
    architectureDetails: [
      'Host A → przełącznik dostępowy → Po12 [Gi1/0/1 + Gi1/0/2] → przełącznik dystrybucyjny → Host B'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Drugi przewód kończy się na niezależnym przełączniku. Oba łącza wykazują nośną, lecz agregat ma tylko jeden użyteczny port członkowski.',
        causes: [
          'Najpierw porównaj System ID partnera i klucze operacyjne. Potwierdź mapę połączeń krosowych, prędkości portów, tryb switchport oraz dozwolone VLAN. Nigdy nie wymuszaj statycznej agregacji, aby ukryć niezgodnych partnerów.'
        ],
        resolution: [
          'Użyj dwóch odizolowanych przełączników z VLAN 120 i hostami dostępowymi 192.0.2.11/24 oraz .12. Skonfiguruj oba końce przed krosowaniem. Wykonuj ciągły ping, odłącz jednego członka i zmierz utracone pakiety. Przywróć połączenie i powtórz test na drugim porcie. Zarejestruj pozostałą przepustowość.',
          'Oczekiwane dowody (symulowane) · Po12(SU) LACP Gi1/0/1(P) Gi1/0/2(P). S oznacza Layer 2, U oznacza w użyciu, P oznacza dołączony do agregatu (bundled). Zweryfikuj, czy VLAN 120 przekazuje ruch na Po12.',
          'Odłącz oba łącza testowe przed przywróceniem zapisanych sekcji interfejsów i Port-Channel. Najpierw podłącz jedną zweryfikowaną ścieżkę, aby uniknąć równoległych niezależnych łączy.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy jeden strumień TCP może zweryfikować zagregowaną przepustowość?',
        a: 'Stabilne haszowanie zazwyczaj utrzymuje jeden przepływ na jednym łączu. Zróżnicuj pola używane przez skonfigurowany algorytm haszowania w kilku przepływach i porównaj przyrosty liczników na portach członkowskich.'
      },
      {
        q: 'Oba porty członkowskie są widoczne jako bundled. Jak zatwierdzić okno serwisowe z wyłączeniem jednego łącza?',
        a: 'Zmierz szczytowe natężenie zagregowane i na poszczególnych portach oraz odrzucenia w kolejkach podczas reprezentatywnej zmiany. Zamodeluj dostępną pojemność bez jednego łącza i zweryfikuj kontrolowaną utratę członka w laboratorium. Dwa łącza 10G przenoszące łącznie 13G nie obsłużą tego samego zapotrzebowania na jednym łączu nadrzędnym, nawet przy natychmiastowej zbieżności LACP.'
      }
    ],
    labExercise: {
      title: 'Potwierdzenie odporności EtherChannel przed przekazaniem do eksploatacji',
      objectives: [
        'Drugi przewód kończy się na niezależnym przełączniku. Oba łącza wykazują nośną, lecz agregat ma tylko jeden użyteczny port członkowski.',
        'Oczekiwane dowody (symulowane) · Po12(SU) LACP Gi1/0/1(P) Gi1/0/2(P). S oznacza Layer 2, U oznacza w użyciu, P oznacza dołączony do agregatu (bundled). Zweryfikuj, czy VLAN 120 przekazuje ruch na Po12.'
      ],
      steps: [
        'Użyj dwóch odizolowanych przełączników z VLAN 120 i hostami dostępowymi 192.0.2.11/24 oraz .12. Skonfiguruj oba końce przed krosowaniem. Wykonuj ciągły ping, odłącz jednego członka i zmierz utracone pakiety. Przywróć połączenie i powtórz test na drugim porcie. Zarejestruj pozostałą przepustowość.',
        'Odłącz oba łącza testowe przed przywróceniem zapisanych sekcji interfejsów i Port-Channel. Najpierw podłącz jedną zweryfikowaną ścieżkę, aby uniknąć równoległych niezależnych łączy.'
      ]
    }
  });

  // =========================================================================
  // 1. c9300-edge-boundary
  // =========================================================================
  reg('uk', 'c9300-edge-boundary', {
    title: 'Відновлення граничного порту після неочікуваного BPDU',
    overview: 'PortFast прискорює перехід кінцевого порту в стан пересилання. BPDU Guard забезпечує виконання припущення, що цей порт підключає саме хост. Випадкове застосування такого профілю до нижчого промислового моста може ізолювати всю технологічну комірку.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Після відновлення авторизованого кінцевого пристрою перезапустіть лише лабораторний порт командами shutdown та no shutdown у режимі інтерфейсу. Перевірте досяжність і відсутність повторних спрацювань. Відновіть початковий профіль порту.'
      }
    ],
    architectureDetails: [
      'Тестовий ноутбук → Gi1/0/8 → VLAN 120 | тимчасовий міст → BPDU → блокування граничного порту'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Техніки підключають комутатор до розетки кінцевого пристрою. Порт припиняє пересилання, хоча підключено лише один кабель.',
        causes: [
          'Підтвердіть причину err-disable, ідентифікуйте підключений актив і перевірте фізичний шлях. Отримання кадру BPDU достатньо для спрацювання захисту — петля не обов’язково має існувати.'
        ],
        resolution: [
          'На ізольованому комутаторі з VLAN 120 перевірте досяжність між ноутбуком і другим хостом. Замініть ноутбук одним підключеним резервним комутатором з увімкненим STP. Зафіксуйте подію. Приберіть міст перед відновленням порту.',
          'Очікувані свідчення (змодельовані) · Gi1/0/8 переходить у err-disabled bpduguard після того, як тестовий міст надсилає BPDU. Зіставте мітку часу події зі зміною кабелю.',
          'Після відновлення авторизованого кінцевого пристрою перезапустіть лише лабораторний порт командами shutdown та no shutdown у режимі інтерфейсу. Перевірте досяжність і відсутність повторних спрацювань. Відновіть початковий профіль порту.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи дав би Root Guard такий самий результат?',
        a: 'Root Guard реагує лише на кращі (superior) BPDU, щоб захистити розташування кореневого комутатора. Границя кінцевих пристроїв може вимагати відхилення будь-яких BPDU, включно з гіршими (inferior).'
      },
      {
        q: 'До захищеного порту кінцевого пристрою тимчасово підключили комутатор доступу. Чи достатньо автоматичного відновлення?',
        a: 'Підтвердіть, що саме надіслало BPDU і чи не створив інший аплінк петлю. Приберіть непередбачений міст або впровадьте узгоджену схему для міжкомутаторного порту. Повторно вмикайте порт лише після перевірки топології, інакше таймер відновлення може спричинити періодичні збої.'
      }
    ],
    labExercise: {
      title: 'Відновлення граничного порту після неочікуваного BPDU',
      objectives: [
        'Техніки підключають комутатор до розетки кінцевого пристрою. Порт припиняє пересилання, хоча підключено лише один кабель.',
        'Очікувані свідчення (змодельовані) · Gi1/0/8 переходить у err-disabled bpduguard після того, як тестовий міст надсилає BPDU. Зіставте мітку часу події зі зміною кабелю.'
      ],
      steps: [
        'На ізольованому комутаторі з VLAN 120 перевірте досяжність між ноутбуком і другим хостом. Замініть ноутбук одним підключеним резервним комутатором з увімкненим STP. Зафіксуйте подію. Приберіть міст перед відновленням порту.',
        'Після відновлення авторизованого кінцевого пристрою перезапустіть лише лабораторний порт командами shutdown та no shutdown у режимі інтерфейсу. Перевірте досяжність і відсутність повторних спрацювань. Відновіть початковий профіль порту.'
      ]
    }
  });

  reg('pl', 'c9300-edge-boundary', {
    title: 'Przywrócenie portu brzegowego po nieoczekiwanym BPDU',
    overview: 'PortFast przyspiesza przejście portu końcowego w stan przekazywania. BPDU Guard egzekwuje założenie, że port kończy się na hoście. Przypadkowe zastosowanie tego samego profilu do podrzędnego mostu przemysłowego może odłączyć całą komórkę produkcyjną.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Po przywróceniu autoryzowanego urządzenia końcowego zrestartuj wyłącznie port laboratoryjny poleceniami shutdown oraz no shutdown w trybie interfejsu. Zweryfikuj osiągalność i brak ponownego zdarzenia. Przywróć pierwotny profil portu.'
      }
    ],
    architectureDetails: [
      'Laptop testowy → Gi1/0/8 → VLAN 120 | tymczasowy most → BPDU → wyłączenie portu brzegowego'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Technicy podłączają przełącznik do gniazda urządzenia końcowego. Port przestaje przekazywać ruch, mimo że podpięty jest tylko jeden przewód.',
        causes: [
          'Potwierdź przyczynę err-disable, zidentyfikuj podłączony zasób i sprawdź fizyczną ścieżkę. Odebranie ramki BPDU wystarcza do wyzwolenia ochrony — pętla nie musi istnieć.'
        ],
        resolution: [
          'Na odizolowanym przełączniku z VLAN 120 zweryfikuj osiągalność między laptopem a drugim hostem. Zastąp laptop pojedynczym podłączonym przełącznikiem zapasowym z włączonym STP. Zarejestruj zdarzenie. Usuń most przed przywróceniem portu.',
          'Oczekiwane dowody (symulowane) · Gi1/0/8 przechodzi w stan err-disabled bpduguard po wysłaniu BPDU przez most testowy. Dopasuj znacznik czasu zdarzenia do przepięcia kabla.',
          'Po przywróceniu autoryzowanego urządzenia końcowego zrestartuj wyłącznie port laboratoryjny poleceniami shutdown oraz no shutdown w trybie interfejsu. Zweryfikuj osiągalność i brak ponownego zdarzenia. Przywróć pierwotny profil portu.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy Root Guard dałby ten sam efekt?',
        a: 'Root Guard reaguje na nadrzędne (superior) pakiety BPDU, aby chronić położenie mostu głównego. Granica portu końcowego może wymagać odrzucania każdego BPDU, w tym podrzędnych (inferior).'
      },
      {
        q: 'Do chronionego portu końcowego tymczasowo podłączono przełącznik dostępowy. Czy automatyczne przywracanie wystarczy?',
        a: 'Potwierdź, co wysłało BPDU oraz czy inne łącze nadrzędne nie utworzyło pętli. Usuń niepożądany most lub wdróż zatwierdzoną konfigurację dla połączeń między przełącznikami. Ponownie włączaj port dopiero po walidacji topologii, w przeciwnym razie timer ponowienia może wywoływać powtarzające się przerwy.'
      }
    ],
    labExercise: {
      title: 'Przywrócenie portu brzegowego po nieoczekiwanym BPDU',
      objectives: [
        'Technicy podłączają przełącznik do gniazda urządzenia końcowego. Port przestaje przekazywać ruch, mimo że podpięty jest tylko jeden przewód.',
        'Oczekiwane dowody (symulowane) · Gi1/0/8 przechodzi w stan err-disabled bpduguard po wysłaniu BPDU przez most testowy. Dopasuj znacznik czasu zdarzenia do przepięcia kabla.'
      ],
      steps: [
        'Na odizolowanym przełączniku z VLAN 120 zweryfikuj osiągalność między laptopem a drugim hostem. Zastąp laptop pojedynczym podłączonym przełącznikiem zapasowym z włączonym STP. Zarejestruj zdarzenie. Usuń most przed przywróceniem portu.',
        'Po przywróceniu autoryzowanego urządzenia końcowego zrestartuj wyłącznie port laboratoryjny poleceniami shutdown oraz no shutdown w trybie interfejsu. Zweryfikuj osiągalność i brak ponownego zdarzenia. Przywróć pierwotny profil portu.'
      ]
    }
  });

  // =========================================================================
  // 2. c9300-dhcp-boundary
  // =========================================================================
  reg('uk', 'c9300-dhcp-boundary', {
    title: 'Відстеження зниклої пропозиції DHCP на межі довіри',
    overview: 'DHCP snooping перевіряє вхідні повідомлення відповідно до статусу довіри інтерфейсу та формує таблицю прив’язок на основі успішного обміну орендою. Помилкова межа з боку сервера може заблокувати нових клієнтів, тоді як чинні оренди здаватимуться справними.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Поверніть сервер на Gi1/0/24 та оновіть оренду. Відновіть попередні глобальні налаштування, параметри VLAN та інтерфейсів зі знімка після перевірки залежних споживачів таблиці прив’язок.'
      }
    ],
    architectureDetails: [
      'Клієнт Gi1/0/8 → VLAN 120 → Gi1/0/24 → сервер DHCP | OFFER та ACK повертаються через довірений вхідний інтерфейс'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Перепідключення патч-корду змінює вхідний порт для відповідей сервера на недовірений. Discover доходить до сервера, але клієнт ніколи не отримує Offer.',
        causes: [
          'Порівняйте захоплення трафіку клієнта і сервера за ідентифікатором транзакції. Якщо сервер мовчить, перевірте пул і обробку Option 82 (relay information option). Якщо він відповідає, перевірте інтерфейс повернення та лічильники скидань DHCP snooping.'
        ],
        resolution: [
          'Використайте виділений комутатор, наявний access VLAN 120, сервер DHCP на 192.0.2.2/24, який приймає Option 82, та тестового клієнта. Отримайте нову оренду, перемістіть сервер у недовірений порт доступу та запитайте іншу оренду. Порівняйте повідомлення й лічильники.',
          'Очікувані свідчення (змодельовані) · Робочий VLAN 120, довірений Gi1/0/24 і динамічний запис, що прив’язує орендований IP та MAC до Gi1/0/8 після ACK.',
          'Поверніть сервер на Gi1/0/24 та оновіть оренду. Відновіть попередні глобальні налаштування, параметри VLAN та інтерфейсів зі знімка після перевірки залежних споживачів таблиці прив’язок.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому один успішний ping може ввести в оману власника зміни?',
        a: 'Клієнт із чинною орендою може продовжувати пересилати трафік до моменту оновлення. Вимагайте отримання нової оренди та перевіряйте новий запис прив’язки, щоб підтвердити працездатність сервісу.'
      },
      {
        q: 'Який інтерфейс має довіряти відповідям DHCP-сервера після перемикання рівня розподілу?',
        a: 'Накресліть обидва авторизовані шляхи повернення відповідей та визначте вхідні інтерфейси на кожному комутаторі, що застосовує політику. Довіряйте лише перевіреним інфраструктурним шляхам. Перевірте нову оренду на кожному шляху, оскільки попередня прив’язка може приховати відсутність резервного аплінка.'
      }
    ],
    labExercise: {
      title: 'Відстеження зниклої пропозиції DHCP на межі довіри',
      objectives: [
        'Перепідключення патч-корду змінює вхідний порт для відповідей сервера на недовірений. Discover доходить до сервера, але клієнт ніколи не отримує Offer.',
        'Очікувані свідчення (змодельовані) · Робочий VLAN 120, довірений Gi1/0/24 і динамічний запис, що прив’язує орендований IP та MAC до Gi1/0/8 після ACK.'
      ],
      steps: [
        'Використайте виділений комутатор, наявний access VLAN 120, сервер DHCP на 192.0.2.2/24, який приймає Option 82, та тестового клієнта. Отримайте нову оренду, перемістіть сервер у недовірений порт доступу та запитайте іншу оренду. Порівняйте повідомлення й лічильники.',
        'Поверніть сервер на Gi1/0/24 та оновіть оренду. Відновіть попередні глобальні налаштування, параметри VLAN та інтерфейсів зі знімка після перевірки залежних споживачів таблиці прив’язок.'
      ]
    }
  });

  reg('pl', 'c9300-dhcp-boundary', {
    title: 'Śledzenie zaginionej oferty DHCP na granicy zaufania',
    overview: 'DHCP snooping weryfikuje komunikaty przychodzące zgodnie z zaufaniem interfejsu i buduje powiązania z udanych wymian dzierżawy. Błędna granica po stronie serwera może odciąć nowych klientów, podczas gdy istniejące dzierżawy sprawiają wrażenie sprawnych.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć serwer na Gi1/0/24 i odnów dzierżawę. Odtwórz wcześniejsze ustawienia globalne, VLAN oraz interfejsów ze zrzutu po sprawdzeniu podrzędnych konsumentów tabeli powiązań.'
      }
    ],
    architectureDetails: [
      'Klient Gi1/0/8 → VLAN 120 → Gi1/0/24 → serwer DHCP | OFFER i ACK wracają przez zaufany interfejs wejściowy'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Przepięcie kabla zmienia interfejs wejściowy odpowiedzi serwera na port niezaufany. Discover dociera do serwera, ale klient nigdy nie otrzymuje Offer.',
        causes: [
          'Porównaj przechwytywanie pakietów po stronie klienta i serwera według identyfikatora transakcji. Jeśli serwer milczy, sprawdź pulę oraz obsługę Option 82. Jeśli odpowiada, sprawdź interfejs powrotny oraz odrzucenia snooping.'
        ],
        resolution: [
          'Użyj dedykowanego przełącznika, istniejącego access VLAN 120, serwera DHCP pod adresem 192.0.2.2/24 akceptującego Option 82 oraz klienta testowego. Uzyskaj nową dzierżawę, przenieś serwer na niezaufany port dostępowy i zażądaj kolejnej dzierżawy. Porównaj komunikaty i liczniki.',
          'Oczekiwane dowody (symulowane) · Działający VLAN 120, zaufany Gi1/0/24 oraz dynamiczny wpis wiążący dzierżawiony IP i MAC z Gi1/0/8 po ACK.',
          'Przywróć serwer na Gi1/0/24 i odnów dzierżawę. Odtwórz wcześniejsze ustawienia globalne, VLAN oraz interfejsów ze zrzutu po sprawdzeniu podrzędnych konsumentów tabeli powiązań.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego pojedynczy udany ping może wprowadzić w błąd osobę realizującą zmianę?',
        a: 'Klient z aktywną dzierżawą może nadal przesyłać ruch aż do jej odnowienia. Wymagaj uzyskania świeżej dzierżawy i zweryfikuj nowy wpis powiązania, aby potwierdzić pełną sprawność usługi.'
      },
      {
        q: 'Który interfejs powinien ufać odpowiedziom serwera DHCP po przełączeniu warstwy dystrybucji?',
        a: 'Rozrysuj obie autoryzowane ścieżki powrotu odpowiedzi i wskaż interfejsy wejściowe na każdym przełączniku egzekwującym politykę. Ufaj wyłącznie zweryfikowanym ścieżkom infrastrukturalnym. Przetestuj nową dzierżawę na każdej ścieżce, ponieważ wcześniejsze powiązanie może ukryć brakujące łącze zapasowe.'
      }
    ],
    labExercise: {
      title: 'Śledzenie zaginionej oferty DHCP na granicy zaufania',
      objectives: [
        'Przepięcie kabla zmienia interfejs wejściowy odpowiedzi serwera na port niezaufany. Discover dociera do serwera, ale klient nigdy nie otrzymuje Offer.',
        'Oczekiwane dowody (symulowane) · Działający VLAN 120, zaufany Gi1/0/24 oraz dynamiczny wpis wiążący dzierżawiony IP i MAC z Gi1/0/8 po ACK.'
      ],
      steps: [
        'Użyj dedykowanego przełącznika, istniejącego access VLAN 120, serwera DHCP pod adresem 192.0.2.2/24 akceptującego Option 82 oraz klienta testowego. Uzyskaj nową dzierżawę, przenieś serwer na niezaufany port dostępowy i zażądaj kolejnej dzierżawy. Porównaj komunikaty i liczniki.',
        'Przywróć serwer na Gi1/0/24 i odnów dzierżawę. Odtwórz wcześniejsze ustawienia globalne, VLAN oraz interfejsów ze zrzutu po sprawdzeniu podrzędnych konsumentów tabeli powiązań.'
      ]
    }
  });

  // =========================================================================
  // 3. c9300-dai-static-cell
  // =========================================================================
  reg('uk', 'c9300-dai-static-cell', {
    title: 'Поетапне впровадження інспекції ARP поруч зі статичними промисловими пристроями',
    overview: 'Dynamic ARP Inspection (DAI) перевіряє вхідні ARP-пакети на недовірених портах. Статичні контролери часто не мають запису DHCP snooping, тому легітимний відправник може втратити зв’язок після завершення терміну кешу сусідів.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Підключіть назад початковий симулятор. При відновленні передтестового стану спершу вимкніть інспекцію на VLAN перед від’єднанням її ACL і перевірте обидва напрямки після оновлення таблиці сусідів.'
      }
    ],
    architectureDetails: [
      'Статичний симулятор 192.0.2.40 → ARP-запит → інспекція VLAN 120 → тестовий хост DHCP'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Замінений пристрій зберігає IP-адресу, але змінює MAC. Тепер ARP-запити не проходять інспекцію попри коректну належність до access VLAN.',
        causes: [
          'Порівняйте пару відправника зі затвердженим реєстром активів та ACL. Окремо перевірте прив’язку орендованого вузла. Без ключового слова static трафік, що не збігся з ACL, може переходити на перевірку за таблицею прив’язок.'
        ],
        resolution: [
          'Спочатку виконайте вправу з DHCP. Додайте Linux-симулятор із вказаними статичними IP та MAC. Перевірте обмін новими ARP в обох напрямках. Замініть мережеву карту на другу лабораторну (від’єднавши першу) і порівняйте лічильники скидань. Жодних бойових контролерів.',
          'Очікувані свідчення (змодельовані) · VLAN 120 активний із CELL120. Дозволений симулятор додає пересилання за ACL, а хост з орендою — пересилання за DHCP.',
          'Підключіть назад початковий симулятор. При відновленні передтестового стану спершу вимкніть інспекцію на VLAN перед від’єднанням її ACL і перевірте обидва напрямки після оновлення таблиці сусідів.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому не варто робити довіреним увесь порт комірки як швидке виправлення?',
        a: 'Статус trust обходить перевірку вхідного трафіку для всіх відправників за цим портом. Перевірений статичний дозвіл зберігає контроль для інших кінцевих пристроїв.'
      },
      {
        q: 'Чи може статичний запис ARP на шлюзі зробити «мовчазний» PLC досяжним крізь DAI?',
        a: 'Запис на шлюзі змінює лише його власне розпізнавання сусідів. Комутатор усе одно може відкидати ARP, отримані від PLC. Перевірте прив’язку інспекції або локалізовану авторизацію ARP та протестуйте холодний старт в обох напрямках.'
      }
    ],
    labExercise: {
      title: 'Поетапне впровадження інспекції ARP поруч зі статичними промисловими пристроями',
      objectives: [
        'Замінений пристрій зберігає IP-адресу, але змінює MAC. Тепер ARP-запити не проходять інспекцію попри коректну належність до access VLAN.',
        'Очікувані свідчення (змодельовані) · VLAN 120 активний із CELL120. Дозволений симулятор додає пересилання за ACL, а хост з орендою — пересилання за DHCP.'
      ],
      steps: [
        'Спочатку виконайте вправу з DHCP. Додайте Linux-симулятор із вказаними статичними IP та MAC. Перевірте обмін новими ARP в обох напрямках. Замініть мережеву карту на другу лабораторну (від’єднавши першу) і порівняйте лічильники скидань. Жодних бойових контролерів.',
        'Підключіть назад початковий симулятор. При відновленні передтестового стану спершу вимкніть інспекцію на VLAN перед від’єднанням її ACL і перевірте обидва напрямки після оновлення таблиці сусідів.'
      ]
    }
  });

  reg('pl', 'c9300-dai-static-cell', {
    title: 'Wdrożenie inspekcji ARP obok statycznych urządzeń przemysłowych',
    overview: 'Dynamic ARP Inspection (DAI) weryfikuje przychodzący ruch ARP na niezaufanych portach. Statyczne sterowniki często nie posiadają powiązania DHCP, więc prawidłowy nadawca może stracić osiągalność po wygaśnięciu pamięci podręcznej sąsiadów.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Podłącz ponownie oryginalny symulator. Przy przywracaniu stanu sprzed testu najpierw wycofaj inspekcję na VLAN przed odłączeniem jej ACL i zweryfikuj oba kierunki po odświeżeniu sąsiadów.'
      }
    ],
    architectureDetails: [
      'Statyczny symulator 192.0.2.40 → żądanie ARP → inspekcja VLAN 120 → testowy host DHCP'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Urządzenie zamienne zachowuje swój adres IP, ale zmienia MAC. Żądania ARP nie przechodzą inspekcji mimo poprawnej przynależności do access VLAN.',
        causes: [
          'Porównaj parę nadawcy z zatwierdzoną ewidencją zasobów i listą ACL. Sprawdź osobno powiązanie hosta z dzierżawą. Bez słowa kluczowego static ruch niedopasowany do ACL może przejść na weryfikację powiązań.'
        ],
        resolution: [
          'Najpierw ukończ ćwiczenie z DHCP. Dodaj symulator Linux ze wskazanymi statycznymi IP i MAC. Przetestuj świeże ARP w obu kierunkach. Zastąp kartę sieciową drugą kartą laboratoryjną (odłączając pierwszą) i porównaj liczniki odrzuceń. Bez produkcyjnych sterowników.',
          'Oczekiwane dowody (symulowane) · VLAN 120 aktywny z CELL120. Dozwolony symulator zwiększa licznik przekazanych pakietów ACL, a host z dzierżawą zwiększa licznik DHCP.',
          'Podłącz ponownie oryginalny symulator. Przy przywracaniu stanu sprzed testu najpierw wycofaj inspekcję na VLAN przed odłączeniem jej ACL i zweryfikuj oba kierunki po odświeżeniu sąsiadów.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego nie należy oznaczać całego portu komórki jako zaufanego jako szybkiego obejścia?',
        a: 'Zaufanie omija walidację wejściową dla wszystkich nadawców za tym portem. Zweryfikowane statyczne zezwolenie zachowuje kontrolę nad pozostałymi punktami końcowymi.'
      },
      {
        q: 'Czy statyczny wpis ARP na bramie zapewni osiągalność cichego PLC przez DAI?',
        a: 'Wpis na bramie zmienia tylko jej własne rozpoznawanie sąsiadów. Przełącznik nadal może odrzucać komunikaty ARP odbierane od PLC. Zweryfikuj powiązanie inspekcji lub zawężoną autoryzację ARP oraz sprawdź wymianę przy zimnym starcie w obu kierunkach.'
      }
    ],
    labExercise: {
      title: 'Wdrożenie inspekcji ARP obok statycznych urządzeń przemysłowych',
      objectives: [
        'Urządzenie zamienne zachowuje swój adres IP, ale zmienia MAC. Żądania ARP nie przechodzą inspekcji mimo poprawnej przynależności do access VLAN.',
        'Oczekiwane dowody (symulowane) · VLAN 120 aktywny z CELL120. Dozwolony symulator zwiększa licznik przekazanych pakietów ACL, a host z dzierżawą zwiększa licznik DHCP.'
      ],
      steps: [
        'Najpierw ukończ ćwiczenie z DHCP. Dodaj symulator Linux ze wskazanymi statycznymi IP i MAC. Przetestuj świeże ARP w obu kierunkach. Zastąp kartę sieciową drugą kartą laboratoryjną (odłączając pierwszą) i porównaj liczniki odrzuceń. Bez produkcyjnych sterowników.',
        'Podłącz ponownie oryginalny symulator. Przy przywracaniu stanu sprzed testu najpierw wycofaj inspekcję na VLAN przed odłączeniem jej ACL i zweryfikuj oba kierunki po odświeżeniu sąsiadów.'
      ]
    }
  });

  // =========================================================================
  // 4. c9300-mst-boundary
  // =========================================================================
  reg('uk', 'c9300-mst-boundary', {
    title: 'Виявлення випадкової межі регіону MST',
    overview: 'Два блоки розподілу використовують різні корені для офісного та виробничого трафіку. Замінений комутатор може увійти у фізичне кільце, але опинитися поза цільовим регіоном MST. На межі зовнішню зв’язність визначає загальне дерево (CIST), тому розподіл навантаження за інстансами може зникнути.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Розімкніть лабораторний трикутник перед зміною режимів STP. Відновіть початкові визначення регіону, пріоритети та режими на кожній консолі, а потім підключіть лінки після підтвердження розташування коренів.'
      }
    ],
    architectureDetails: [
      'D1 корінь для MST1 ↔ D2 корінь для MST2 → комутатор доступу A → D1 | VLAN 120 у MST1, VLAN 130 у MST2',
      {
        title: 'Вправа біля дошки',
        detail: 'Дві будівлі використовують ревізію 7 та однакові назви регіону, але VLAN 220 прив’язаний до різних інстансів. Сплануйте поетапне злиття без припущення про синхронне перемикання. Як відрізнити заплановану межу від розходження конфігурації?'
      }
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Замінений комутатор відображає VLAN 130 в інстанс 1. Назва та ревізія збігаються з чинними комутаторами, але дайджест відображення (mapping digest) відрізняється.',
        causes: [
          'Порівняйте повні визначення регіону, включно з відображенням невикористовуваних VLAN. Перевірте прапорці межі (boundary), фактичні Root ID та вартості шляхів. Підвищення ревізії лише на одному пристрої створить іншу розбіжність.'
        ],
        resolution: [
          'Використайте три ізольовані комутатори з консольним доступом і спочатку від’єднаними транками. Налаштуйте фрагмент на всіх трьох. На D1 задайте spanning-tree mst 1 priority 4096, а на D2 — spanning-tree mst 2 priority 4096.',
          'Дозвольте обидва VLAN на всіх транках. Підключайте по одному лінку, дочекайтеся стабілізації та замалюйте шляхи пересилання. На A переприв’яжіть VLAN 130 до інстансу 1 і задокументуйте змінену межу та шлях.',
          'Узгодьте відображення, а потім незалежно перевірте обидва VLAN за допомогою тестових хостів. Зафіксуйте короткочасні втрати під час перезбіжності.',
          'Очікувані свідчення (змодельовані) · Усі комутатори показують LAB-EU, ревізію 7 та ідентичні відображення. На A рівнозначні шляхи обирають D1 для інстансу 1 та D2 для інстансу 2 із вказаними коренями.',
          'Розімкніть лабораторний трикутник перед зміною режимів STP. Відновіть початкові визначення регіону, пріоритети та режими на кожній консолі, а потім підключіть лінки після підтвердження розташування коренів.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи розповсюджує найвищий номер ревізії таблицю відображення MST?',
        a: 'Ревізія MST ідентифікує регіон разом із назвою та таблицею відображення. Кожен комутатор повинен мати цільове визначення. Вища ревізія не може виправити сусідів.'
      },
      {
        q: 'Дві будівлі використовують ревізію 7 та однакові назви регіону, але VLAN 220 прив’язаний до різних інстансів. Сплануйте поетапне злиття без припущення про синхронне перемикання.',
        a: 'Трактуйте міжбудинкове з’єднання як межу до повного узгодження відображень і дайджесту. Перед об’єднанням задокументуйте корінь CIST, внутрішні корені, активні лінки та дозволені VLAN. Випробуйте ізольований інтерконект і спрогнозуйте зміни топології перед увімкненням другого шляху. Додаткове питання — Як відрізнити заплановану межу від розходження конфігурації?'
      }
    ],
    labExercise: {
      title: 'Виявлення випадкової межі регіону MST',
      objectives: [
        'Замінений комутатор відображає VLAN 130 в інстанс 1. Назва та ревізія збігаються з чинними комутаторами, але дайджест відображення (mapping digest) відрізняється.',
        'Очікувані свідчення (змодельовані) · Усі комутатори показують LAB-EU, ревізію 7 та ідентичні відображення. На A рівнозначні шляхи обирають D1 для інстансу 1 та D2 для інстансу 2 із вказаними коренями.'
      ],
      steps: [
        'Використайте три ізольовані комутатори з консольним доступом і спочатку від’єднаними транками. Налаштуйте фрагмент на всіх трьох. На D1 задайте spanning-tree mst 1 priority 4096, а на D2 — spanning-tree mst 2 priority 4096.',
        'Дозвольте обидва VLAN на всіх транках. Підключайте по одному лінку, дочекайтеся стабілізації та замалюйте шляхи пересилання. На A переприв’яжіть VLAN 130 до інстансу 1 і задокументуйте змінену межу та шлях.',
        'Узгодьте відображення, а потім незалежно перевірте обидва VLAN за допомогою тестових хостів. Зафіксуйте короткочасні втрати під час перезбіжності.',
        'Розімкніть лабораторний трикутник перед зміною режимів STP. Відновіть початкові визначення регіону, пріоритети та режими на кожній консолі, а потім підключіть лінки після підтвердження розташування коренів.'
      ]
    }
  });

  reg('pl', 'c9300-mst-boundary', {
    title: 'Wykrywanie przypadkowej granicy regionu MST',
    overview: 'Dwa bloki dystrybucyjne wykorzystują różne mosty główne dla ruchu biurowego i produkcyjnego. Przełącznik zamienny może dołączyć do fizycznego pierścienia, pozostając poza docelowym regionem MST. Na granicy łącznością zewnętrzną zarządza wspólne drzewo (CIST), więc równoważenie obciążenia per instancja może zaniknąć.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Otwórz trójkąt laboratoryjny przed zmianą trybów STP. Przywróć pierwotne definicje regionu, priorytety i tryby na każdej konsoli, a następnie połącz łącza po potwierdzeniu położenia mostów głównych.'
      }
    ],
    architectureDetails: [
      'D1 korzeń dla MST1 ↔ D2 korzeń dla MST2 → przełącznik dostępowy A → D1 | VLAN 120 w MST1, VLAN 130 w MST2',
      {
        title: 'Ćwiczenie na tablicy',
        detail: 'Dwa budynki używają rewizji 7 i zgodnych nazw regionu, ale VLAN 220 jest mapowany do różnych instancji. Zaplanuj etapowe połączenie bez zakładania zsynchronizowanego przełączenia. Jak odróżnić zamierzoną granicę od dryfu konfiguracji?'
      }
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Urządzenie zamienne mapuje VLAN 130 do instancji 1. Jego nazwa i rewizja zgadzają się z istniejącymi przełącznikami, lecz skrót mapowania (digest) jest inny.',
        causes: [
          'Porównaj pełne definicje regionu, w tym mapowania dla nieużywanych VLAN. Sprawdź flagi granicy (boundary), rzeczywiste identyfikatory Root ID oraz koszty. Podniesienie rewizji tylko na jednym urządzeniu stworzy kolejną niezgodność.'
        ],
        resolution: [
          'Użyj trzech odizolowanych przełączników z dostępem konsolowym i początkowo rozłączonymi trunkami. Skonfiguruj fragment na wszystkich trzech. Na D1 ustaw spanning-tree mst 1 priority 4096, a na D2 ustaw spanning-tree mst 2 priority 4096.',
          'Zezwól na oba VLAN na wszystkich trunkach. Podłączaj po jednym łączu naraz, poczekaj na stabilizację i narysuj ścieżki przekazywania. Na A przemapuj VLAN 130 do instancji 1 i udokumentuj zmienioną granicę oraz ścieżkę.',
          'Uzgodnij mapowanie, a następnie zweryfikuj oba VLAN niezależnie przy użyciu hostów testowych. Zarejestruj przejściową utratę pakietów podczas rekonwergencji.',
          'Oczekiwane dowody (symulowane) · Wszystkie przełączniki zgłaszają LAB-EU, rewizję 7 i identyczne mapowania. Na A ścieżki o równym koszcie wybierają D1 dla instancji 1 oraz D2 dla instancji 2 ze wskazanymi mostami głównymi.',
          'Otwórz trójkąt laboratoryjny przed zmianą trybów STP. Przywróć pierwotne definicje regionu, priorytety i tryby na każdej konsoli, a następnie połącz łącza po potwierdzeniu położenia mostów głównych.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy najwyższy numer rewizji rozsyła mapowanie MST?',
        a: 'Rewizja MST identyfikuje region łącznie z nazwą i mapowaniem. Każdy przełącznik musi mieć docelową definicję. Wyższa rewizja nie naprawi sąsiadów.'
      },
      {
        q: 'Dwa budynki używają rewizji 7 i zgodnych nazw regionu, ale VLAN 220 jest mapowany do różnych instancji. Zaplanuj etapowe połączenie bez zakładania zsynchronizowanego przełączenia.',
        a: 'Traktuj połączenie między budynkami jako granicę do czasu uzgodnienia mapowań i skrótu digest. Przed scaleniem udokumentuj korzeń CIST, korzenie wewnętrzne, aktywne łącza oraz dozwolone VLAN. Przeprowadź pilotaż na odizolowanym połączeniu i przewidź zmiany topologii przed uruchomieniem drugiej ścieżki. Pytanie uzupełniające — Jak odróżnić zamierzoną granicę od dryfu konfiguracji?'
      }
    ],
    labExercise: {
      title: 'Wykrywanie przypadkowej granicy regionu MST',
      objectives: [
        'Urządzenie zamienne mapuje VLAN 130 do instancji 1. Jego nazwa i rewizja zgadzają się z istniejącymi przełącznikami, lecz skrót mapowania (digest) jest inny.',
        'Oczekiwane dowody (symulowane) · Wszystkie przełączniki zgłaszają LAB-EU, rewizję 7 i identyczne mapowania. Na A ścieżki o równym koszcie wybierają D1 dla instancji 1 oraz D2 dla instancji 2 ze wskazanymi mostami głównymi.'
      ],
      steps: [
        'Użyj trzech odizolowanych przełączników z dostępem konsolowym i początkowo rozłączonymi trunkami. Skonfiguruj fragment na wszystkich trzech. Na D1 ustaw spanning-tree mst 1 priority 4096, a na D2 ustaw spanning-tree mst 2 priority 4096.',
        'Zezwól na oba VLAN na wszystkich trunkach. Podłączaj po jednym łączu naraz, poczekaj na stabilizację i narysuj ścieżki przekazywania. Na A przemapuj VLAN 130 do instancji 1 i udokumentuj zmienioną granicę oraz ścieżkę.',
        'Uzgodnij mapowanie, a następnie zweryfikuj oba VLAN niezależnie przy użyciu hostów testowych. Zarejestruj przejściową utratę pakietów podczas rekonwergencji.',
        'Otwórz trójkąt laboratoryjny przed zmianą trybów STP. Przywróć pierwotne definicje regionu, priorytety i tryby na każdej konsoli, a następnie połącz łącza po potwierdzeniu położenia mostów głównych.'
      ]
    }
  });

  // =========================================================================
  // 5. c9300-root-contract
  // =========================================================================
  reg('uk', 'c9300-root-contract', {
    title: 'Утримання виборів кореня STP у межах рівня розподілу',
    overview: 'Керований нижчий міст може надсилати BPDU, але ніколи не повинен ставати пріоритетним шляхом до кореня. Root Guard забезпечує це топологічне рішення, блокуючи відповідний інстанс при отриманні кращої (superior) інформації.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Спочатку виправте вибори на нижчому комутаторі. Відновіть пріоритет D1 та політику інтерфейсів із базової конфігурації при від’єднаному лабораторному транку, якщо початкова топологія невідома.'
      }
    ],
    architectureDetails: [
      'D1 цільовий корінь → Gi1/0/12 призначений (designated) транк → нижчий міст B → робоча станція',
      {
        title: 'Вправа біля дошки',
        detail: 'Підряднику потрібні два L2-з’єднання (bridged handoffs) для тимчасової лінії. Визначте, де примусово зафіксувати роль кореня кампусу та що робити, якщо одне зі з’єднань заблокується. Який напрямок BPDU зробить схему недійсною?'
      }
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Замінений комутатор прибуває зі збереженим низьким пріоритетом моста. Його аплінк фізично залишається у стані up, але робочі станції втрачають сервіс.',
        causes: [
          'Перевірте фактичний кореневий міст та оголошений нижчим пристроєм пріоритет разом з Extended System ID. Розрізняйте root-inconsistent та err-disable. Відстежуйте далі за B, якщо кращу інформацію передав інший міст.'
        ],
        resolution: [
          'Використайте два ізольовані комутатори Rapid PVST+, VLAN 120 та один транк. Налаштуйте D1, як показано. Розмістіть по одному хосту з кожного боку на 192.0.2.21/24 і .22.',
          'На B задайте spanning-tree vlan 120 priority 4096. Порівняйте ping із фізичним статусом і виводом невідповідностей. Поверніть на B пріоритет 32768 і виміряйте час відновлення.',
          'Очікувані свідчення (змодельовані) · За стандартного пріоритету B коренем залишається D1. При пріоритеті 4096 на B порт Gi1/0/12 переходить у root-inconsistent для VLAN 120. Виправлення B дозволяє автоматичне відновлення після припинення кращих BPDU.',
          'Спочатку виправте вибори на нижчому комутаторі. Відновіть пріоритет D1 та політику інтерфейсів із базової конфігурації при від’єднаному лабораторному транку, якщо початкова топологія невідома.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Де Root Guard завдасть шкоди?',
        a: 'Аплінк, який може легітимно стати кореневим портом (root port), повинен приймати кращу інформацію. Його захист за допомогою Root Guard може ізолювати комутатор доступу під час нормальної роботи або при перемиканні.'
      },
      {
        q: 'Підряднику потрібні два L2-з’єднання (bridged handoffs) для тимчасової лінії. Визначте, де примусово зафіксувати роль кореня кампусу та що робити, якщо одне зі з’єднань заблокується.',
        a: 'Позначте очікувані призначені порти (designated ports) з боку кампусу. Застосовуйте захист кореня лише там, де краща інформація ніколи не повинна перемагати. Узгодьте з підрядником перелік VLAN і захист від петель. Якщо межа відповідальності за топологію нечітка, домовтеся про маршрутизоване стикування (L3 demarcation). Додаткове питання — Який напрямок BPDU зробить схему недійсною?'
      }
    ],
    labExercise: {
      title: 'Утримання виборів кореня STP у межах рівня розподілу',
      objectives: [
        'Замінений комутатор прибуває зі збереженим низьким пріоритетом моста. Його аплінк фізично залишається у стані up, але робочі станції втрачають сервіс.',
        'Очікувані свідчення (змодельовані) · За стандартного пріоритету B коренем залишається D1. При пріоритеті 4096 на B порт Gi1/0/12 переходить у root-inconsistent для VLAN 120. Виправлення B дозволяє автоматичне відновлення після припинення кращих BPDU.'
      ],
      steps: [
        'Використайте два ізольовані комутатори Rapid PVST+, VLAN 120 та один транк. Налаштуйте D1, як показано. Розмістіть по одному хосту з кожного боку на 192.0.2.21/24 і .22.',
        'На B задайте spanning-tree vlan 120 priority 4096. Порівняйте ping із фізичним статусом і виводом невідповідностей. Поверніть на B пріоритет 32768 і виміряйте час відновлення.',
        'Спочатку виправте вибори на нижчому комутаторі. Відновіть пріоритет D1 та політику інтерфейсів із базової конфігурації при від’єднаному лабораторному транку, якщо початкова топологія невідома.'
      ]
    }
  });

  reg('pl', 'c9300-root-contract', {
    title: 'Utrzymanie elekcji korzenia STP w warstwie dystrybucji',
    overview: 'Zarządzany most podrzędny może wysyłać BPDU, ale nigdy nie powinien stać się preferowaną ścieżką do korzenia. Root Guard egzekwuje tę decyzję topologiczną, blokując odpowiednią instancję po odebraniu informacji nadrzędnej (superior).',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Najpierw popraw elekcję po stronie podrzędnej. Przywróć priorytet D1 oraz politykę interfejsu z konfiguracji bazowej przy odłączonym trunku laboratoryjnym, jeśli pierwotna topologia jest niepewna.'
      }
    ],
    architectureDetails: [
      'D1 planowany korzeń → Gi1/0/12 trunk desygnowany (designated) → most podrzędny B → stacja robocza',
      {
        title: 'Ćwiczenie na tablicy',
        detail: 'Wykonawca potrzebuje dwóch styków L2 (bridged handoffs) dla tymczasowej linii. Zdecyduj, gdzie egzekwować własność korzenia kampusu oraz co zrobić, jeśli jeden ze styków zostanie zablokowany. Który kierunek BPDU unieważniłby schemat?'
      }
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Urządzenie zamienne dociera z zapisanym niskim priorytetem mostu. Jego łącze nadrzędne pozostaje elektrycznie podniesione, ale stacje robocze tracą usługę.',
        causes: [
          'Sprawdź rzeczywisty most główny oraz rozgłaszany przez urządzenie podrzędne priorytet wraz z Extended System ID. Odróżnij stan root-inconsistent od err-disable. Śledź dalej poza B, jeśli nadrzędne informacje dostarczył inny most.'
        ],
        resolution: [
          'Użyj dwóch odizolowanych przełączników Rapid PVST+, VLAN 120 i jednego trunku. Skonfiguruj D1 zgodnie ze wskazówkami. Umieść po jednym hoście po każdej stronie pod 192.0.2.21/24 i .22.',
          'Na B ustaw spanning-tree vlan 120 priority 4096. Porównaj ping ze statusem fizycznym i komunikatem niezgodności. Przywróć B priorytet 32768 i zmierz czas powrotu.',
          'Oczekiwane dowody (symulowane) · Przy domyślnym priorytecie B korzeniem pozostaje D1. Gdy B ma priorytet 4096, Gi1/0/12 przechodzi w root-inconsistent dla VLAN 120. Poprawienie B umożliwia automatyczny powrót po ustaniu nadrzędnych BPDU.',
          'Najpierw popraw elekcję po stronie podrzędnej. Przywróć priorytet D1 oraz politykę interfejsu z konfiguracji bazowej przy odłączonym trunku laboratoryjnym, jeśli pierwotna topologia jest niepewna.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Gdzie Root Guard byłby szkodliwy?',
        a: 'Łącze nadrzędne, które ma pełnić rolę legalnego portu głównego (root port), musi akceptować informacje nadrzędne. Zabezpieczenie go funkcją Root Guard może odizolować przełącznik dostępowy podczas normalnej pracy lub przełączenia awaryjnego.'
      },
      {
        q: 'Wykonawca potrzebuje dwóch styków L2 (bridged handoffs) dla tymczasowej linii. Zdecyduj, gdzie egzekwować własność korzenia kampusu oraz co zrobić, jeśli jeden ze styków zostanie zablokowany.',
        a: 'Narysuj oczekiwane porty desygnowane z perspektywy kampusu. Stosuj ochronę korzenia wyłącznie tam, gdzie informacja nadrzędna nigdy nie powinna wygrać. Uzgodnij z wykonawcą zakres VLAN i zapobieganie pętlom. Jeśli własność topologii jest niejasna, wynegocjuj demarkację warstwy 3 (routed demarcation). Pytanie uzupełniające — Który kierunek BPDU unieważniłby schemat?'
      }
    ],
    labExercise: {
      title: 'Utrzymanie elekcji korzenia STP w warstwie dystrybucji',
      objectives: [
        'Urządzenie zamienne dociera z zapisanym niskim priorytetem mostu. Jego łącze nadrzędne pozostaje elektrycznie podniesione, ale stacje robocze tracą usługę.',
        'Oczekiwane dowody (symulowane) · Przy domyślnym priorytecie B korzeniem pozostaje D1. Gdy B ma priorytet 4096, Gi1/0/12 przechodzi w root-inconsistent dla VLAN 120. Poprawienie B umożliwia automatyczny powrót po ustaniu nadrzędnych BPDU.'
      ],
      steps: [
        'Użyj dwóch odizolowanych przełączników Rapid PVST+, VLAN 120 i jednego trunku. Skonfiguruj D1 zgodnie ze wskazówkami. Umieść po jednym hoście po każdej stronie pod 192.0.2.21/24 i .22.',
        'Na B ustaw spanning-tree vlan 120 priority 4096. Porównaj ping ze statusem fizycznym i komunikatem niezgodności. Przywróć B priorytet 32768 i zmierz czas powrotu.',
        'Najpierw popraw elekcję po stronie podrzędnej. Przywróć priorytet D1 oraz politykę interfejsu z konfiguracji bazowej przy odłączonym trunku laboratoryjnym, jeśli pierwotna topologia jest niepewna.'
      ]
    }
  });

  // =========================================================================
  // 6. c9300-loopguard-evidence
  // =========================================================================
  reg('uk', 'c9300-loopguard-evidence', {
    title: 'Аналіз «мовчазного» резервного (alternate) аплінка',
    overview: 'Альтернативний порт зазвичай отримує кращі (superior) BPDU. Якщо вони зникають при збереженні фізичної несучої, звичайне старіння запису може призвести до небезпечного переходу в стан пересилання. Loop Guard утримує відповідний інстанс у стані невідповідності, доки очікувані BPDU не повернуться.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Утримуйте підозрілий шлях ізольованим до підтвердження двонаправленого службового трафіку. Відновіть початкове глобальне налаштування в лабораторії та перевірте кожен активний VLAN перед замиканням трикутника.'
      }
    ],
    architectureDetails: [
      'D1 корінь → A основний | D1 → D2 → A альтернативний | A все ще бачить несучу від D2',
      {
        title: 'Вправа біля дошки',
        detail: 'Резервний оптичний транк приймає кадри користувачів, але перестає отримувати BPDU з боку альтернативного порту. Обґрунтуйте два незалежні механізми захисту. Чому політика граничного порту тут недоречна?'
      }
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Резервне волокно залишається у стані up, а трафік через основний шлях виглядає нормально. Альтернативний порт більше не отримує службового трафіку, необхідного для збереження безпечної ролі.',
        causes: [
          'Порівняйте приріст отриманих BPDU з кількістю переданих у сусіда за кілька інтервалів Hello. Перевірте оптику в обох напрямках, фізичні помилки та проміжний транспорт. Фільтр у площині керування та односторонній оптичний збій можуть давати схожі симптоми.'
        ],
        resolution: [
          'Використайте виділений трикутник Rapid PVST+ із лінками точка-точка без конфліктних налаштувань захисту та зі сталим альтернативним портом на A Gi1/0/2. Увімкніть глобальний параметр лише на A, розуміючи його дію на весь комутатор.',
          'Двічі зафіксуйте здорові лічильники. Змоделюйте несправність лише за допомогою наданого робочого листа. Порівняйте це з фізичним від’єднанням резервного кабелю, яке має показати link down замість змодельованого стану up/up.',
          'Підключіть назад і підтвердіть роль alternate та зростання лічильників прийому BPDU. Поясніть, чому саме витягування кабелю не може продемонструвати спрацювання Loop Guard.',
          'Очікувані свідчення (змодельовані) · Справний альтернативний порт отримує зростаючу кількість BPDU. Робочий лист збою показує Gi1/0/2 up/up, приріст отриманих BPDU 0 та стан VLAN0120 loop-inconsistent. Відновлені BPDU дозволяють повторну оцінку.',
          'Утримуйте підозрілий шлях ізольованим до підтвердження двонаправленого службового трафіку. Відновіть початкове глобальне налаштування в лабораторії та перевірте кожен активний VLAN перед замиканням трикутника.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи варто знімати стан inconsistent шляхом вимкнення захисту?',
        a: 'Це може дозволити «мовчазному» шляху перейти в пересилання і створити петлю. Усуньте причину втрати BPDU та спостерігайте за автоматичним відновленням, зберігаючи завідомо безпечну топологію.'
      },
      {
        q: 'Резервний оптичний транк приймає кадри користувачів, але перестає отримувати BPDU з боку альтернативного порту. Обґрунтуйте два незалежні механізми захисту.',
        a: 'Замалюйте ролі портів STP. Loop Guard захищає відповідний порт від переходу в пересилання при зникненні BPDU, тоді як підтримуване двонаправлене виявлення стану лінка (наприклад, UDLD) може незалежно ідентифікувати односторонній оптичний збій. Перевірте трансивери й обидва напрямки перед поверненням лінка в роботу. Додаткове питання — Чому політика граничного порту тут недоречна?'
      }
    ],
    labExercise: {
      title: 'Аналіз «мовчазного» резервного (alternate) аплінка',
      objectives: [
        'Резервне волокно залишається у стані up, а трафік через основний шлях виглядає нормально. Альтернативний порт більше не отримує службового трафіку, необхідного для збереження безпечної ролі.',
        'Очікувані свідчення (змодельовані) · Справний альтернативний порт отримує зростаючу кількість BPDU. Робочий лист збою показує Gi1/0/2 up/up, приріст отриманих BPDU 0 та стан VLAN0120 loop-inconsistent. Відновлені BPDU дозволяють повторну оцінку.'
      ],
      steps: [
        'Використайте виділений трикутник Rapid PVST+ із лінками точка-точка без конфліктних налаштувань захисту та зі сталим альтернативним портом на A Gi1/0/2. Увімкніть глобальний параметр лише на A, розуміючи його дію на весь комутатор.',
        'Двічі зафіксуйте здорові лічильники. Змоделюйте несправність лише за допомогою наданого робочого листа. Порівняйте це з фізичним від’єднанням резервного кабелю, яке має показати link down замість змодельованого стану up/up.',
        'Підключіть назад і підтвердіть роль alternate та зростання лічильників прийому BPDU. Поясніть, чому саме витягування кабелю не може продемонструвати спрацювання Loop Guard.',
        'Утримуйте підозрілий шлях ізольованим до підтвердження двонаправленого службового трафіку. Відновіть початкове глобальне налаштування в лабораторії та перевірте кожен активний VLAN перед замиканням трикутника.'
      ]
    }
  });

  reg('pl', 'c9300-loopguard-evidence', {
    title: 'Analiza cichego zapasowego łącza nadrzędnego (alternate)',
    overview: 'Port zapasowy (alternate) normalnie odbiera nadrzędne komunikaty BPDU. Jeśli znikną one przy zachowanej nośnej, zwykłe wygaśnięcie wpisu może doprowadzić do niebezpiecznego przejścia w stan przekazywania. Loop Guard utrzymuje daną instancję w stanie niezgodności aż do powrotu oczekiwanych BPDU.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Utrzymuj podejrzaną ścieżkę w izolacji do czasu potwierdzenia dwukierunkowego ruchu sterującego. Przywróć pierwotne ustawienie globalne w laboratorium i zweryfikuj każdy aktywny VLAN przed zamknięciem trójkąta.'
      }
    ],
    architectureDetails: [
      'D1 korzeń → A podstawowy | D1 → D2 → A zapasowy | A nadal widzi nośną od D2',
      {
        title: 'Ćwiczenie na tablicy',
        detail: 'Zapasowy trunk optyczny odbiera ramki użytkowników, ale przestaje otrzymywać BPDU po stronie portu zapasowego. Uzasadnij dwa niezależne zabezpieczenia. Dlaczego polityka portu brzegowego jest tu nieodpowiednia?'
      }
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Zapasowy światłowód pozostaje podniesiony, a ruch przez ścieżkę podstawową wygląda prawidłowo. Port zapasowy nie odbiera już ruchu sterującego niezbędnego do utrzymania bezpiecznej roli.',
        causes: [
          'Porównaj przyrost odebranych BPDU z licznikiem wysłanych u partnera w kilku interwałach Hello. Sprawdź optykę w obu kierunkach, błędy fizyczne oraz transport pośredni. Filtr w płaszczyźnie sterowania i jednokierunkowa usterka optyczna mogą dawać podobne objawy.'
        ],
        resolution: [
          'Użyj dedykowanego trójkąta Rapid PVST+ z łączami punkt-punkt, bez sprzecznych zabezpieczeń oraz z ustalonym portem zapasowym na A Gi1/0/2. Włącz ustawienie globalne wyłącznie na A, pamiętając o jego zasięgu na cały przełącznik.',
          'Zapisz dwukrotnie prawidłowe liczniki. Zamodeluj usterkę wyłącznie na dostarczonym arkuszu. Porównaj ją z fizycznym odłączeniem zapasowego kabla, które powinno dać link down zamiast symulowanego stanu up/up.',
          'Podłącz ponownie i potwierdź rolę alternate oraz rosnące liczniki odbioru BPDU. Wyjaśnij, dlaczego samo wypięcie przewodu nie wykaże działania funkcji Loop Guard.',
          'Oczekiwane dowody (symulowane) · Sprawny port zapasowy odbiera rosnącą liczbę BPDU. Arkusz awarii pokazuje Gi1/0/2 up/up, przyrost odebranych BPDU równy 0 oraz VLAN0120 w stanie loop-inconsistent. Przywrócone BPDU pozwalają na ponowną ocenę.',
          'Utrzymuj podejrzaną ścieżkę w izolacji do czasu potwierdzenia dwukierunkowego ruchu sterującego. Przywróć pierwotne ustawienie globalne w laboratorium i zweryfikuj każdy aktywny VLAN przed zamknięciem trójkąta.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy należy usunąć stan inconsistent poprzez wyłączenie ochrony?',
        a: 'Może to pozwolić cichej ścieżce przejść w stan przekazywania i utworzyć pętlę. Napraw brakującą ścieżkę BPDU i obserwuj automatyczny powrót, utrzymując znaną bezpieczną topologię.'
      },
      {
        q: 'Zapasowy trunk optyczny odbiera ramki użytkowników, ale przestaje otrzymywać BPDU po stronie portu zapasowego. Uzasadnij dwa niezależne zabezpieczenia.',
        a: 'Rozrysuj role portów STP. Loop Guard chroni uprawniony port przed przejściem przy zaniku BPDU, natomiast obsługiwane dwukierunkowe wykrywanie stanu łącza może niezależnie zidentyfikować jednokierunkową usterkę światłowodu. Sprawdź transceivery i oba kierunki przed przywróceniem łącza. Pytanie uzupełniające — Dlaczego polityka portu brzegowego jest tu nieodpowiednia?'
      }
    ],
    labExercise: {
      title: 'Analiza cichego zapasowego łącza nadrzędnego (alternate)',
      objectives: [
        'Zapasowy światłowód pozostaje podniesiony, a ruch przez ścieżkę podstawową wygląda prawidłowo. Port zapasowy nie odbiera już ruchu sterującego niezbędnego do utrzymania bezpiecznej roli.',
        'Oczekiwane dowody (symulowane) · Sprawny port zapasowy odbiera rosnącą liczbę BPDU. Arkusz awarii pokazuje Gi1/0/2 up/up, przyrost odebranych BPDU równy 0 oraz VLAN0120 w stanie loop-inconsistent. Przywrócone BPDU pozwalają na ponowną ocenę.'
      ],
      steps: [
        'Użyj dedykowanego trójkąta Rapid PVST+ z łączami punkt-punkt, bez sprzecznych zabezpieczeń oraz z ustalonym portem zapasowym na A Gi1/0/2. Włącz ustawienie globalne wyłącznie na A, pamiętając o jego zasięgu na cały przełącznik.',
        'Zapisz dwukrotnie prawidłowe liczniki. Zamodeluj usterkę wyłącznie na dostarczonym arkuszu. Porównaj ją z fizycznym odłączeniem zapasowego kabla, które powinno dać link down zamiast symulowanego stanu up/up.',
        'Podłącz ponownie i potwierdź rolę alternate oraz rosnące liczniki odbioru BPDU. Wyjaśnij, dlaczego samo wypięcie przewodu nie wykaże działania funkcji Loop Guard.',
        'Utrzymuj podejrzaną ścieżkę w izolacji do czasu potwierdzenia dwukierunkowego ruchu sterującego. Przywróć pierwotne ustawienie globalne w laboratorium i zweryfikuj każdy aktywny VLAN przed zamknięciem trójkąta.'
      ]
    }
  });

  // =========================================================================
  // 7. ios-hsrp-tracking
  // =========================================================================
  reg('uk', 'ios-hsrp-tracking', {
    title: 'Розрахунок перемикання HSRP перед вимкненням аплінка',
    overview: 'Досяжність віртуального шлюзу може зберегтися попри втрату зовнішнього з’єднання. Відстеження об’єктів (object tracking) знижує пріоритет на ізольованому маршрутизаторі, але резервний сусід має переважати його за пріоритетом і мати увімкнений preempt.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Cisco IOS XE 17.x · Маршрутизатори з підтримкою HSRP · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть аплінки та переконайтеся у стабільності зовнішніх маршрутів перед поверненням пріоритетів шлюзу й об’єктів відстеження до бази. Забезпечте консольний доступ незалежно від VIP.'
      }
    ],
    architectureDetails: [
      'Клієнт 192.0.2.20 → VIP 192.0.2.1 → R1 .2 або R2 .3 → незалежні маршрутизовані аплінки → 198.51.100.10',
      {
        title: 'Вправа біля дошки',
        detail: 'Кампус із двома комутаторами розподілу має пріоритети 120 і 110. Кожен комутатор має один маршрутизований WAN-шлях. Спроєктуйте перемикання шлюзу для ізольованої відмови основного аплінка та для спільного збою провайдера. Що станеться, якщо обидва сусіди втратять зовнішню досяжність?'
      }
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Успадковане зменшення (decrement) на 3 залишає R1 із пріоритетом 102. Трафік і далі йде на R1, навіть коли об’єкт відстеження переходить у стан Down.',
        causes: [
          'Розрахуйте ефективні пріоритети з урахуванням усіх одночасних зменшень. Підтвердіть увімкнення preempt на потенційному переможці та перевірте маршрутизацію до тестової цілі. Якщо збій стався далі за все ще активним інтерфейсом, такий об’єкт залишиться в стані Up.'
        ],
        resolution: [
          'Використайте два лабораторні маршрутизатори з указаними назвами інтерфейсів, увімкненими лінками, справними незалежними маршрутами та зворотними шляхами. Налаштуйте R1, як показано. Дзеркально налаштуйте R2 з .3 та пріоритетом 100, відстежуючи його власний аплінк.',
          'Запустіть безперервні перевірки з клієнта одночасно на VIP та віддалену ціль. Від’єднайте маршрутизований аплінк R1. Виміряйте тривалість переривання сервісу та порівняйте стани обох маршрутизаторів.',
          'Відновіть лінк і виміряйте зворотне перемикання. Поясніть, як затриманий preempt може захистити маршрутизатор під час відновлення, якщо його маршрути збігаються пізніше за появу несучої.',
          'Очікувані свідчення (змодельовані) · Пріоритет R1 дорівнює 105 у справному стані, потім падає до 95 після локального збою line-protocol. Справний R2 з пріоритетом 100 стає active. R1 повертає пріоритет і перехоплює роль після відновлення.',
          'Відновіть аплінки та переконайтеся у стабільності зовнішніх маршрутів перед поверненням пріоритетів шлюзу й об’єктів відстеження до бази. Забезпечте консольний доступ незалежно від VIP.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Що варто моніторити окрім стану фізичного/канального інтерфейсу (carrier handoff)?',
        a: 'Використовуйте значущу маршрутизовану ціль із перевіркою, жорстко прив’язаною до потрібного шляху. Уникайте випадкового проходження перевірки через резервний канал та враховуйте можливу відмову самої цілі.'
      },
      {
        q: 'Кампус із двома комутаторами розподілу має пріоритети 120 і 110. Кожен комутатор має один маршрутизований WAN-шлях. Спроєктуйте перемикання шлюзу для ізольованої відмови основного аплінка та для спільного збою провайдера.',
        a: 'При налаштованому preempt і зменшенні на 20 основний вузол опускається до 100, а справний сусід зі 110 перебирає роль. Зменшення на 10 створює нічию. Уникайте прив’язки до одного спільного віддаленого сервера. Простежте зворотний маршрут до активного шлюзу й затримайте зворотне перемикання до стабілізації маршрутизації. Додаткове питання — Що станеться, якщо обидва сусіди втратять зовнішню досяжність?'
      }
    ],
    labExercise: {
      title: 'Розрахунок перемикання HSRP перед вимкненням аплінка',
      objectives: [
        'Успадковане зменшення (decrement) на 3 залишає R1 із пріоритетом 102. Трафік і далі йде на R1, навіть коли об’єкт відстеження переходить у стан Down.',
        'Очікувані свідчення (змодельовані) · Пріоритет R1 дорівнює 105 у справному стані, потім падає до 95 після локального збою line-protocol. Справний R2 з пріоритетом 100 стає active. R1 повертає пріоритет і перехоплює роль після відновлення.'
      ],
      steps: [
        'Використайте два лабораторні маршрутизатори з указаними назвами інтерфейсів, увімкненими лінками, справними незалежними маршрутами та зворотними шляхами. Налаштуйте R1, як показано. Дзеркально налаштуйте R2 з .3 та пріоритетом 100, відстежуючи його власний аплінк.',
        'Запустіть безперервні перевірки з клієнта одночасно на VIP та віддалену ціль. Від’єднайте маршрутизований аплінк R1. Виміряйте тривалість переривання сервісу та порівняйте стани обох маршрутизаторів.',
        'Відновіть лінк і виміряйте зворотне перемикання. Поясніть, як затриманий preempt може захистити маршрутизатор під час відновлення, якщо його маршрути збігаються пізніше за появу несучої.',
        'Відновіть аплінки та переконайтеся у стабільності зовнішніх маршрутів перед поверненням пріоритетів шлюзу й об’єктів відстеження до бази. Забезпечте консольний доступ незалежно від VIP.'
      ]
    }
  });

  reg('pl', 'ios-hsrp-tracking', {
    title: 'Obliczanie przełączenia HSRP przed odłączeniem łącza nadrzędnego',
    overview: 'Osiągalność bramy wirtualnej może przetrwać utratę łączności nadrzędnej. Śledzenie obiektów (object tracking) obniża priorytet na odizolowanym routerze, jednak ocalały partner musi uzyskać wyższy priorytet i mieć skonfigurowaną funkcję preempt.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Cisco IOS XE 17.x · Routery obsługujące HSRP · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć łącza nadrzędne i potwierdź stabilność tras zewnętrznych przed powrotem priorytetów bramy oraz obiektów śledzenia do stanu bazowego. Zachowaj dostęp konsolowy niezależny od VIP.'
      }
    ],
    architectureDetails: [
      'Klient 192.0.2.20 → VIP 192.0.2.1 → R1 .2 lub R2 .3 → niezależne trasowane łącza nadrzędne → 198.51.100.10',
      {
        title: 'Ćwiczenie na tablicy',
        detail: 'Kampus z dwoma przełącznikami dystrybucji ma priorytety 120 oraz 110. Każdy przełącznik dysponuje jedną trasowaną ścieżką WAN. Zaprojektuj migrację bramy dla izolowanej awarii łącza podstawowego oraz dla wspólnej awarii operatora. Co się stanie, jeśli obaj partnerzy utracą osiągalność nadrzędną?'
      }
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Odziedziczona wartość zmniejszenia (decrement) równa 3 pozostawia R1 z priorytetem 102. Ruch nadal trafia do R1 mimo zgłoszenia stanu Down przez obiekt śledzący.',
        causes: [
          'Oblicz efektywne priorytety z uwzględnieniem wszystkich jednoczesnych obniżeń. Potwierdź włączenie preempt na potencjalnym zwycięzcy i sprawdź routing do celu testowego. Jeśli awaria nastąpiła poza nadal podniesionym interfejsem, obiekt pozostanie w stanie Up.'
        ],
        resolution: [
          'Użyj dwóch routerów laboratoryjnych z podanymi nazwami interfejsów, włączonymi łączami, działającymi niezależnymi trasami i ścieżkami powrotnymi. Skonfiguruj R1 zgodnie z przykładem. Odzwierciedl konfigurację na R2 z adresem .3 i priorytetem 100, śledząc jego własne łącze nadrzędne.',
          'Uruchom ciągłe sondy z klienta do VIP oraz celu zdalnego. Odłącz trasowane łącze nadrzędne R1. Zmierz przerwę w usłudze i porównaj stany obu routerów.',
          'Podłącz łącze z powrotem i zmierz powrót (failback). Wyjaśnij, w jaki sposób opóźniony preempt chroni odzyskujący sprawność router, którego trasy zbiegają się później niż nośna.',
          'Oczekiwane dowody (symulowane) · R1 ma priorytet 105 w stanie zdrowym, a następnie 95 po lokalnej awarii line-protocol. Sprawny R2 z priorytetem 100 staje się aktywny. R1 odzyskuje priorytet i przejmuje rolę po przywróceniu.',
          'Przywróć łącza nadrzędne i potwierdź stabilność tras zewnętrznych przed powrotem priorytetów bramy oraz obiektów śledzenia do stanu bazowego. Zachowaj dostęp konsolowy niezależny od VIP.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Co warto monitorować poza samym statusem interfejsu (carrier handoff)?',
        a: 'Użyj miarodajnego celu trasowanego z sondą ograniczoną do zamierzonej ścieżki. Unikaj przypadkowego sukcesu przez łącze zapasowe i uwzględnij awarię samego celu.'
      },
      {
        q: 'Kampus z dwoma przełącznikami dystrybucji ma priorytety 120 oraz 110. Każdy przełącznik dysponuje jedną trasowaną ścieżką WAN. Zaprojektuj migrację bramy dla izolowanej awarii łącza podstawowego oraz dla wspólnej awarii operatora.',
        a: 'Przy włączonym preempt i zmniejszeniu o 20 router podstawowy spada do 100, a zdrowy partner ze 110 przejmuje rolę. Zmniejszenie o 10 skutkuje remisem. Unikaj wyzwalania przełączenia przez jeden wspólny serwer zdalny. Rozrysuj trasę powrotną do aktywnej bramy i opóźnij powrót do czasu stabilizacji routingu. Pytanie uzupełniające — Co się stanie, jeśli obaj partnerzy utracą osiągalność nadrzędną?'
      }
    ],
    labExercise: {
      title: 'Obliczanie przełączenia HSRP przed odłączeniem łącza nadrzędnego',
      objectives: [
        'Odziedziczona wartość zmniejszenia (decrement) równa 3 pozostawia R1 z priorytetem 102. Ruch nadal trafia do R1 mimo zgłoszenia stanu Down przez obiekt śledzący.',
        'Oczekiwane dowody (symulowane) · R1 ma priorytet 105 w stanie zdrowym, a następnie 95 po lokalnej awarii line-protocol. Sprawny R2 z priorytetem 100 staje się aktywny. R1 odzyskuje priorytet i przejmuje rolę po przywróceniu.'
      ],
      steps: [
        'Użyj dwóch routerów laboratoryjnych z podanymi nazwami interfejsów, włączonymi łączami, działającymi niezależnymi trasami i ścieżkami powrotnymi. Skonfiguruj R1 zgodnie z przykładem. Odzwierciedl konfigurację na R2 z adresem .3 i priorytetem 100, śledząc jego własne łącze nadrzędne.',
        'Uruchom ciągłe sondy z klienta do VIP oraz celu zdalnego. Odłącz trasowane łącze nadrzędne R1. Zmierz przerwę w usłudze i porównaj stany obu routerów.',
        'Podłącz łącze z powrotem i zmierz powrót (failback). Wyjaśnij, w jaki sposób opóźniony preempt chroni odzyskujący sprawność router, którego trasy zbiegają się później niż nośna.',
        'Przywróć łącza nadrzędne i potwierdź stabilność tras zewnętrznych przed powrotem priorytetów bramy oraz obiektów śledzenia do stanu bazowego. Zachowaj dostęp konsolowy niezależny od VIP.'
      ]
    }
  });

  // =========================================================================
  // 8. c9300-ospf-passive
  // =========================================================================
  reg('uk', 'c9300-ospf-passive', {
    title: 'Оголошення клієнтського SVI без формування сусідств у сегменті доступу',
    overview: 'Клієнтська підмережа потребує зворотної досяжності. Запуск пакетів OSPF Hello в цьому сегменті створює зайву можливість для встановлення сусідства. Пасивні інтерфейси зберігають підключений префікс у топології OSPF, пригнічуючи формування суміжності.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Потрібна ліцензія OSPF · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть явний список активних інтерфейсів і початкові селектори областей перед поверненням лабораторії до базового стану. Не вимикайте глобально пасивний режим за замовчуванням для відновлення одного сусідства.'
      }
    ],
    architectureDetails: [
      'VLAN 120 192.0.2.0/24 → C9300 → Gi1/0/24 198.51.100.1/30 ↔ сусід .2 area 0',
      {
        title: 'Вправа біля дошки',
        detail: 'П’ятдесят клієнтських VLAN потребують маршрутизованої досяжності, але формування сусідства дозволено лише на двох аплінках. Спроєктуйте політику підключення за замовчуванням для майбутніх VLAN. Які свідчення доводять, що пасивний префікс усе одно поширюється?'
      }
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Новий маршрутизований порт замінює Gi1/0/24, але виняток для активного інтерфейсу все ще вказує на старий порт.',
        causes: [
          'Перевірте робочий IP та належність до області на новому порту. Перевірте статус passive перед аналізом таймерів. Якщо сусідство є, а префікса немає, перевірте стан line protocol для SVI та вибір мережі.'
        ],
        resolution: [
          'На ізольованому комутаторі з увімкненою маршрутизацією використайте активний хост доступу у VLAN 120, SVI .1/24 і вказаний маршрутизований транзит. Налаштуйте сусіда з окремим Router ID та активним транзитом в area 0.',
          'Застосуйте тестовий процес і перевірте маршрут на сусіді. В ізольованому процесі тимчасово зробіть транзит пасивним. Зафіксуйте, яке сусідство і які маршрути зникли. Відновіть вузький виняток.',
          'Очікувані свідчення (змодельовані) · Лише транзитний сусід досягає стану FULL. Vlan120 перебуває у стані passive. Віддалений маршрутизатор вивчає O 192.0.2.0/24, тоді як вихідний комутатор зберігає свій підключений маршрут.',
          'Відновіть явний список активних інтерфейсів і початкові селектори областей перед поверненням лабораторії до базового стану. Не вимикайте глобально пасивний режим за замовчуванням для відновлення одного сусідства.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому віддалений префікс зберігається попри пасивний клієнтський інтерфейс?',
        a: 'OSPF описує таку мережу як stub link у своєму Router LSA і розсилає цей LSA через активну транзитну суміжність.'
      },
      {
        q: 'П’ятдесят клієнтських VLAN потребують маршрутизованої досяжності, але формування сусідства дозволено лише на двох аплінках. Спроєктуйте політику підключення за замовчуванням для майбутніх VLAN.',
        a: 'Використовуйте passive за замовчуванням із чітко переліченими винятками для транзитних лінків. Тримайте обрані користувацькі префікси в процесі маршрутизації, додайте окремі обмеження керування та перевіряйте наявність рівно двох очікуваних сусідів. Протестуйте новий VLAN і відмову транзиту. Додаткове питання — Які свідчення доводять, що пасивний префікс усе одно поширюється?'
      }
    ],
    labExercise: {
      title: 'Оголошення клієнтського SVI без формування сусідств у сегменті доступу',
      objectives: [
        'Новий маршрутизований порт замінює Gi1/0/24, але виняток для активного інтерфейсу все ще вказує на старий порт.',
        'Очікувані свідчення (змодельовані) · Лише транзитний сусід досягає стану FULL. Vlan120 перебуває у стані passive. Віддалений маршрутизатор вивчає O 192.0.2.0/24, тоді як вихідний комутатор зберігає свій підключений маршрут.'
      ],
      steps: [
        'На ізольованому комутаторі з увімкненою маршрутизацією використайте активний хост доступу у VLAN 120, SVI .1/24 і вказаний маршрутизований транзит. Налаштуйте сусіда з окремим Router ID та активним транзитом в area 0.',
        'Застосуйте тестовий процес і перевірте маршрут на сусіді. В ізольованому процесі тимчасово зробіть транзит пасивним. Зафіксуйте, яке сусідство і які маршрути зникли. Відновіть вузький виняток.',
        'Відновіть явний список активних інтерфейсів і початкові селектори областей перед поверненням лабораторії до базового стану. Не вимикайте глобально пасивний режим за замовчуванням для відновлення одного сусідства.'
      ]
    }
  });

  reg('pl', 'c9300-ospf-passive', {
    title: 'Rozgłaszanie SVI klientów bez tworzenia sąsiedztw w segmencie dostępowym',
    overview: 'Podsieć kliencka wymaga osiągalności powrotnej. Wysyłanie pakietów OSPF Hello w tym segmencie stwarza zbędną możliwość nawiązania sąsiedztwa. Interfejsy pasywne zachowują podłączony prefiks w topologii OSPF, jednocześnie tłumiąc tworzenie przyległości.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wymagana licencja OSPF · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć jawną listę aktywnych interfejsów oraz pierwotne selektory obszarów przed powrotem laboratorium do stanu bazowego. Nie wyłączaj globalnie trybu pasywnego w celu odzyskania jednego sąsiedztwa.'
      }
    ],
    architectureDetails: [
      'VLAN 120 192.0.2.0/24 → C9300 → Gi1/0/24 198.51.100.1/30 ↔ partner .2 area 0',
      {
        title: 'Ćwiczenie na tablicy',
        detail: 'Pięćdziesiąt klienckich sieci VLAN wymaga osiągalności trasowanej, ale tworzenie sąsiedztwa jest autoryzowane wyłącznie na dwóch łączach nadrzędnych. Zaprojektuj domyślny schemat dodawania przyszłych VLAN. Który dowód potwierdza, że pasywny prefiks nadal się propaguje?'
      }
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Nowy port trasowany zastępuje Gi1/0/24, lecz wyjątek dla aktywnego interfejsu nadal wskazuje stary port.',
        causes: [
          'Zweryfikuj operacyjny adres IP i przynależność do obszaru na nowym porcie. Sprawdź stan passive przed analizą timerów. Jeśli przyległość istnieje, ale brakuje prefiksu, potwierdź stan line protocol dla SVI i wybór sieci.'
        ],
        resolution: [
          'Na odizolowanym przełączniku z włączonym routingiem użyj aktywnego hosta dostępowego w VLAN 120, SVI .1/24 oraz wskazanego łącza tranzytowego. Skonfiguruj sąsiada z odrębnym Router ID i aktywnym łączem tranzytowym w area 0.',
          'Zastosuj proces testowy i sprawdź trasę u partnera. W odizolowanym procesie ustaw tymczasowo łącze tranzytowe jako pasywne. Zapisz, które sąsiedztwo i trasy znikają. Przywróć wąski wyjątek.',
          'Oczekiwane dowody (symulowane) · Tylko sąsiad tranzytowy osiąga stan FULL. Vlan120 jest pasywny. Zdalny router uczy się O 192.0.2.0/24, podczas gdy przełącznik źródłowy zachowuje trasę podłączoną.',
          'Przywróć jawną listę aktywnych interfejsów oraz pierwotne selektory obszarów przed powrotem laboratorium do stanu bazowego. Nie wyłączaj globalnie trybu pasywnego w celu odzyskania jednego sąsiedztwa.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego zdalny prefiks przetrwa mimo pasywnego interfejsu klienckiego?',
        a: 'OSPF opisuje taką sieć jako stub link w swoim Router LSA i rozgłasza ten LSA przez aktywne sąsiedztwo tranzytowe.'
      },
      {
        q: 'Pięćdziesiąt klienckich sieci VLAN wymaga osiągalności trasowanej, ale tworzenie sąsiedztwa jest autoryzowane wyłącznie na dwóch łączach nadrzędnych. Zaprojektuj domyślny schemat dodawania przyszłych VLAN.',
        a: 'Zastosuj domyślny tryb passive z wąsko wyliczonymi wyjątkami tranzytowymi. Utrzymuj wybrane prefiksy użytkowników w procesie routingu, dodaj osobne ograniczenia zarządzania i weryfikuj dokładnie dwóch oczekiwanych partnerów. Przetestuj nowy VLAN oraz awarię łącza tranzytowego. Pytanie uzupełniające — Który dowód potwierdza, że pasywny prefiks nadal się propaguje?'
      }
    ],
    labExercise: {
      title: 'Rozgłaszanie SVI klientów bez tworzenia sąsiedztw w segmencie dostępowym',
      objectives: [
        'Nowy port trasowany zastępuje Gi1/0/24, lecz wyjątek dla aktywnego interfejsu nadal wskazuje stary port.',
        'Oczekiwane dowody (symulowane) · Tylko sąsiad tranzytowy osiąga stan FULL. Vlan120 jest pasywny. Zdalny router uczy się O 192.0.2.0/24, podczas gdy przełącznik źródłowy zachowuje trasę podłączoną.'
      ],
      steps: [
        'Na odizolowanym przełączniku z włączonym routingiem użyj aktywnego hosta dostępowego w VLAN 120, SVI .1/24 oraz wskazanego łącza tranzytowego. Skonfiguruj sąsiada z odrębnym Router ID i aktywnym łączem tranzytowym w area 0.',
        'Zastosuj proces testowy i sprawdź trasę u partnera. W odizolowanym procesie ustaw tymczasowo łącze tranzytowe jako pasywne. Zapisz, które sąsiedztwo i trasy znikają. Przywróć wąski wyjątek.',
        'Przywróć jawną listę aktywnych interfejsów oraz pierwotne selektory obszarów przed powrotem laboratorium do stanu bazowego. Nie wyłączaj globalnie trybu pasywnego w celu odzyskania jednego sąsiedztwa.'
      ]
    }
  });

  // =========================================================================
  // 9. c9300-ospf-maintenance
  // =========================================================================
  reg('uk', 'c9300-ospf-maintenance', {
    title: 'Відведення трафіку з каналу OSPF без розриву сусідства',
    overview: 'OSPF обчислює спрямовану суму вихідних вартостей (metrics). Підвищення метрики одного інтерфейсу може перенаправити вихідний трафік, тоді як зворотний трафік залишиться на каналі в обслуговуванні. Обидва напрямки критичні, коли на одному зі шляхів працює сервіс зі збереженням стану.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Потрібна ліцензія OSPF · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть початкові явні вартості або автоматичний розрахунок згідно із зафіксованим станом. Перевіряйте двонаправлений сервіс і стабільність сусідів після кожного кроку.'
      }
    ],
    architectureDetails: [
      'A → B (10) → D (10) | A → C (15) → D (15) | loopback на D 203.0.113.9/32 вартість 1',
      {
        title: 'Вправа біля дошки',
        detail: 'Відведіть трафік із комутатора розподілу з двома рівнозначними аплінками перед заміною лінійної карти. Одна застаріла підмережа підключена одним лінком (single-homed). Опишіть виняток для вікна обслуговування. Як незмінна зворотна метрика може зірвати відведення трафіку?'
      }
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Власник зміни бачить новий next hop і оголошує канал порожнім. Зворотні потоки все ще проходять від B до A.',
        causes: [
          'Порівняйте префікси призначення та джерела на протилежних кінцях. Перевірте рівнозначні альтернативи, типи маршрутів і найточніші префікси. Підтвердіть приріст лічильників на інтерфейсах в обох напрямках, оскільки traceroute перевіряє лише окремі зонди.'
        ],
        resolution: [
          'Побудуйте ізольований ромб із чотирьох маршрутизаторів в OSPF area 0 із симетричними вартостями, як на схемі, і лінком A–B на порту A Gi1/0/23. Задайте на A вихідний loopback 192.0.2.9/32. Переконайтеся, що обидва loopback-адреси оголошуються.',
          'Підвищте метрику на боці A. Порівняйте маршрути та шляхи зондів в обох напрямках. Змоделюйте взаємну зміну на B і переконайтеся, що лінк залишається доступним у разі відмови альтернативи.',
          'Очікувані свідчення (змодельовані) · На A вартість маршруту 21 через B стає 31 через C, оскільки старий шлях тепер коштує 61. Сусідство A–B залишається у стані FULL. D може й надалі повертати трафік через B.',
          'Відновіть початкові явні вартості або автоматичний розрахунок згідно із зафіксованим станом. Перевіряйте двонаправлений сервіс і стабільність сусідів після кожного кроку.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи еквівалентна висока вартість вимкненню лінка (shutdown)?',
        a: 'Він залишається придатним, якщо інші шляхи зникнуть, і досі передає службовий трафік маршрутизації. Перевірте спорожнення площини даних і залежності керування перед фізичним втручанням.'
      },
      {
        q: 'Відведіть трафік із комутатора розподілу з двома рівнозначними аплінками перед заміною лінійної карти. Одна застаріла підмережа підключена одним лінком (single-homed). Опишіть виняток для вікна обслуговування.',
        a: 'Замалюйте трафік в обох напрямках. Підвищте метрики на залучених шляхах або використайте підтримувані механізми обслуговування, дочекайтеся збіжності пересилання й перевірте завантаження на вцілілому лінку. Підключена підмережа не має альтернативного останнього кроку (last hop) — погодьте планову перерву або перенесіть її завчасно. Додаткове питання — Як незмінна зворотна метрика може зірвати відведення трафіку?'
      }
    ],
    labExercise: {
      title: 'Відведення трафіку з каналу OSPF без розриву сусідства',
      objectives: [
        'Власник зміни бачить новий next hop і оголошує канал порожнім. Зворотні потоки все ще проходять від B до A.',
        'Очікувані свідчення (змодельовані) · На A вартість маршруту 21 через B стає 31 через C, оскільки старий шлях тепер коштує 61. Сусідство A–B залишається у стані FULL. D може й надалі повертати трафік через B.'
      ],
      steps: [
        'Побудуйте ізольований ромб із чотирьох маршрутизаторів в OSPF area 0 із симетричними вартостями, як на схемі, і лінком A–B на порту A Gi1/0/23. Задайте на A вихідний loopback 192.0.2.9/32. Переконайтеся, що обидва loopback-адреси оголошуються.',
        'Підвищте метрику на боці A. Порівняйте маршрути та шляхи зондів в обох напрямках. Змоделюйте взаємну зміну на B і переконайтеся, що лінк залишається доступним у разі відмови альтернативи.',
        'Відновіть початкові явні вартості або автоматичний розрахунок згідно із зафіксованим станом. Перевіряйте двонаправлений сервіс і стабільність сусідів після кожного кроку.'
      ]
    }
  });

  reg('pl', 'c9300-ospf-maintenance', {
    title: 'Wycofanie ruchu z łącza OSPF bez zrywania przyległości',
    overview: 'OSPF oblicza kierunkową sumę kosztów wychodzących. Podniesienie metryki jednego interfejsu może przenieść ruch wychodzący, podczas gdy ruch powrotny pozostanie na łączu serwisowanym. Oba kierunki mają znaczenie, gdy na jednej ze ścieżek działa usługa stanowa.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · IOS XE 17.12.x · Wymagana licencja OSPF · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć pierwotne jawne koszty lub automatyczne wyliczanie zgodnie z zapisem bazowym. Sprawdzaj dwukierunkową usługę i stabilność sąsiadów po każdym kroku.'
      }
    ],
    architectureDetails: [
      'A → B (10) → D (10) | A → C (15) → D (15) | loopback D 203.0.113.9/32 koszt 1',
      {
        title: 'Ćwiczenie na tablicy',
        detail: 'Odprowadź ruch z przełącznika dystrybucji z dwoma łączami nadrzędnymi o równym koszcie przed wymianą karty liniowej. Starsza podsieć jest podłączona pojedynczo (single-homed). Przedstaw wyjątek serwisowy. Jak niezmieniona metryka powrotna może zniweczyć wycofanie ruchu?'
      }
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Właściciel zmiany widzi nowy next hop i ogłasza, że łącze jest bezczynne. Przepływy powrotne nadal idą z B do A.',
        causes: [
          'Porównaj prefiksy docelowe i źródłowe po przeciwnych stronach. Sprawdź alternatywy o równym koszcie, typy tras oraz najbardziej szczegółowe prefiksy. Potwierdź przyrosty liczników interfejsów w obu kierunkach, ponieważ traceroute próbkuje pojedyncze pakiety.'
        ],
        resolution: [
          'Zbuduj odizolowany romb z czterech routerów w OSPF area 0 o symetrycznych kosztach jak na schemacie oraz z łączem A–B na porcie A Gi1/0/23. Nadaj A źródłowy loopback 192.0.2.9/32. Zweryfikuj rozgłaszanie obu adresów loopback.',
          'Podnieś metrykę po stronie A. Porównaj trasy i ścieżki sond w obu kierunkach. Zamodeluj wzajemną zmianę na B i upewnij się, że łącze pozostaje dostępne w razie awarii ścieżki alternatywnej.',
          'Oczekiwane dowody (symulowane) · Na A koszt trasy 21 przez B zmienia się na 31 przez C, ponieważ stara ścieżka kosztuje teraz 61. Przyległość A–B pozostaje w stanie FULL. D może nadal kierować ruch powrotny przez B.',
          'Przywróć pierwotne jawne koszty lub automatyczne wyliczanie zgodnie z zapisem bazowym. Sprawdzaj dwukierunkową usługę i stabilność sąsiadów po każdym kroku.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy wysoki koszt jest równoznaczny z wyłączeniem łącza?',
        a: 'Łącze pozostaje dostępne w razie zaniku innych ścieżek i nadal przenosi ruch routingu. Zweryfikuj opróżnienie płaszczyzny danych i zależności sterowania przed pracami fizycznymi.'
      },
      {
        q: 'Odprowadź ruch z przełącznika dystrybucji z dwoma łączami nadrzędnymi o równym koszcie przed wymianą karty liniowej. Starsza podsieć jest podłączona pojedynczo (single-homed). Przedstaw wyjątek serwisowy.',
        a: 'Rozrysuj ruch w obu kierunkach. Podnieś metryki na odpowiednich ścieżkach lub użyj wspieranych mechanizmów utrzymaniowych, poczekaj na zbieżność przekazywania i sprawdź wykorzystanie na pozostałym łączu. Podłączona podsieć nie ma zapasowego ostatniego skoku — zapewnij planowaną przerwę lub przenieś ją wcześniej. Pytanie uzupełniające — Jak niezmieniona metryka powrotna może zniweczyć wycofanie ruchu?'
      }
    ],
    labExercise: {
      title: 'Wycofanie ruchu z łącza OSPF bez zrywania przyległości',
      objectives: [
        'Właściciel zmiany widzi nowy next hop i ogłasza, że łącze jest bezczynne. Przepływy powrotne nadal idą z B do A.',
        'Oczekiwane dowody (symulowane) · Na A koszt trasy 21 przez B zmienia się na 31 przez C, ponieważ stara ścieżka kosztuje teraz 61. Przyległość A–B pozostaje w stanie FULL. D może nadal kierować ruch powrotny przez B.'
      ],
      steps: [
        'Zbuduj odizolowany romb z czterech routerów w OSPF area 0 o symetrycznych kosztach jak na schemacie oraz z łączem A–B na porcie A Gi1/0/23. Nadaj A źródłowy loopback 192.0.2.9/32. Zweryfikuj rozgłaszanie obu adresów loopback.',
        'Podnieś metrykę po stronie A. Porównaj trasy i ścieżki sond w obu kierunkach. Zamodeluj wzajemną zmianę na B i upewnij się, że łącze pozostaje dostępne w razie awarii ścieżki alternatywnej.',
        'Przywróć pierwotne jawne koszty lub automatyczne wyliczanie zgodnie z zapisem bazowym. Sprawdzaj dwukierunkową usługę i stabilność sąsiadów po każdym kroku.'
      ]
    }
  });

  // =========================================================================
  // 10. c9800-tag-resolution
  // =========================================================================
  reg('uk', 'c9800-tag-resolution', {
    title: 'Пошук причини відсутності SSID через модель тегів Catalyst 9800',
    overview: 'AP може успішно підключитися до контролера, але все одно оголошувати хибний набір WLAN. Policy tag пов’язує профілі WLAN із профілями політик (policy profiles). Site tag керує поведінкою майданчика, включно з профілем Flex за потреби. RF tag обирає радіопрофілі. Незалежна перевірка кожного тегу запобігає зміні параметрів для всіх AP, що використовують спільний профіль.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · модель конфігурації · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Повторно застосуйте зафіксоване призначення для тестового AP і перевірте початковий набір WLAN після повторного приєднання. Видаліть клон лише після перевірки посилань на нього.'
      }
    ],
    architectureDetails: [
      'Ідентичність AP → policy tag → профіль WLAN STAFF + профіль політики CORP → оголошення SSID → обслуговування клієнтів'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Замінений AP має клієнтів у мережі VISITOR, але корпоративна мережа відсутня. Обидва AP використовують однаковий RF-профіль.',
        causes: [
          'Перевірте робочий стан радіомодулів і глобальний статус WLAN. Порівняйте фактичні призначення тегів і джерело кожного призначення, а потім простежте прив’язку WLAN до профілю політики. Перевірте повний список AP, що використовують проблемний тег, перед його редагуванням.'
        ],
        resolution: [
          'Зіставте обидва AP офлайн. Визначте, чи зачепить зміна FLOOR-B інші поверхи. У ліцензованій пісочниці контролера клонуйте цільовий policy tag і прив’яжіть його лише до заміненого лабораторного AP.',
          'Врахуйте переривання під час перепризначення. Перевірте асоціацію до STAFF, адресацію та очікувану роль. Переконайтеся, що VISITOR досі працює, а жоден сторонній AP не отримав STAFF.',
          'Очікувані свідчення (змодельовані) · Лише AP-LAB-02 використовує FLOOR-B. STAFF існує глобально, але не має там прив’язки. Після лабораторного виправлення обидва SSID з’являються на цільовому радіомодулі, а клієнт персоналу отримує потрібну мережу.',
          'Повторно застосуйте зафіксоване призначення для тестового AP і перевірте початковий набір WLAN після повторного приєднання. Видаліть клон лише після перевірки посилань на нього.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому додавання ще одного глобального WLAN не спрацює?',
        a: 'Глобальне визначення саме по собі не дає прив’язки до конкретного AP. Визначте діючий policy tag і перевірте відповідний профіль політики.'
      },
      {
        q: 'Який артефакт робить масову міграцію придатною для перевірки?',
        a: 'Експортуйте по одному рядку на кожен AP з очікуваними та фактичними тегами, а також розгорнутими прив’язками WLAN, політик і VLAN. Позначайте розбіжності до внесення змін на першому майданчику.'
      }
    ],
    labExercise: {
      title: 'Пошук причини відсутності SSID через модель тегів Catalyst 9800',
      objectives: [
        'Замінений AP має клієнтів у мережі VISITOR, але корпоративна мережа відсутня. Обидва AP використовують однаковий RF-профіль.',
        'Очікувані свідчення (змодельовані) · Лише AP-LAB-02 використовує FLOOR-B. STAFF існує глобально, але не має там прив’язки. Після лабораторного виправлення обидва SSID з’являються на цільовому радіомодулі, а клієнт персоналу отримує потрібну мережу.'
      ],
      steps: [
        'Зіставте обидва AP офлайн. Визначте, чи зачепить зміна FLOOR-B інші поверхи. У ліцензованій пісочниці контролера клонуйте цільовий policy tag і прив’яжіть його лише до заміненого лабораторного AP.',
        'Врахуйте переривання під час перепризначення. Перевірте асоціацію до STAFF, адресацію та очікувану роль. Переконайтеся, що VISITOR досі працює, а жоден сторонній AP не отримав STAFF.',
        'Повторно застосуйте зафіксоване призначення для тестового AP і перевірте початковий набір WLAN після повторного приєднання. Видаліть клон лише після перевірки посилань на нього.'
      ]
    }
  });

  reg('pl', 'c9800-tag-resolution', {
    title: 'Rozwiązywanie problemu brakującego SSID w modelu tagów Catalyst 9800',
    overview: 'Punkt dostępowy (AP) może poprawnie dołączyć do kontrolera, a mimo to rozgłaszać niewłaściwy zestaw WLAN. Policy tag mapuje profile WLAN do profili polityk. Site tag kontroluje zachowanie lokalizacji, w tym profil Flex, jeśli ma zastosowanie. RF tag wybiera profile radiowe. Niezależne porównywanie tych elementów pozwala uniknąć zmian dla wszystkich AP przypiętych do współdzielonego profilu.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · model konfiguracji · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Ponownie zastosuj zapisane przypisanie testowego AP i zweryfikuj pierwotny zestaw WLAN po ewentualnym ponownym dołączeniu. Usuń klon dopiero po sprawdzeniu odwołań.'
      }
    ],
    architectureDetails: [
      'Tożsamość AP → policy tag → profil WLAN STAFF + profil polityki CORP → rozgłaszanie SSID → obsługa klienta'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Zastępczy AP ma klientów w sieci VISITOR, ale brakuje sieci firmowej. Oba AP używają tego samego profilu RF.',
        causes: [
          'Sprawdź stan operacyjny radia oraz globalny status WLAN. Porównaj efektywne przypisania tagów oraz źródło każdego z nich, a następnie sprawdź mapowanie WLAN do profilu polityki. Zweryfikuj pełną listę AP współdzielących dany tag przed jego edycją.'
        ],
        resolution: [
          'Rozpisz oba AP w trybie offline. Ustal, czy zmiana FLOOR-B wpłynie na inne piętra. W licencjonowanym środowisku testowym kontrolera sklonuj docelowy policy tag i przypisz go wyłącznie do zastępczego AP laboratoryjnego.',
          'Uwzględnij przerwę podczas ponownego przypisywania. Zweryfikuj asocjację do STAFF, adresację i oczekiwaną rolę. Potwierdź, że VISITOR nadal działa oraz żaden niepowiązany AP nie przejął sieci STAFF.',
          'Oczekiwane dowody (symulowane) · Tylko AP-LAB-02 używa FLOOR-B. STAFF istnieje globalnie, ale nie ma tam powiązania. Po poprawce laboratoryjnej oba SSID pojawiają się na docelowym module radiowym, a klient firmowy otrzymuje właściwą sieć.',
          'Ponownie zastosuj zapisane przypisanie testowego AP i zweryfikuj pierwotny zestaw WLAN po ewentualnym ponownym dołączeniu. Usuń klon dopiero po sprawdzeniu odwołań.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego dodanie kolejnego globalnego WLAN nie pomoże?',
        a: 'Sama definicja globalna nie zapewnia przypisania do konkretnego AP. Ustal efektywny policy tag i zweryfikuj wskazany profil polityki.'
      },
      {
        q: 'Jaki artefakt sprawia, że masowa migracja jest możliwa do weryfikacji?',
        a: 'Wyeksportuj jeden wiersz na każdy AP z planowanymi i zaobserwowanymi tagami oraz rozwiązanymi mapowaniami WLAN, polityk i VLAN. Oflaguj różnice przed zmianą w pierwszej lokalizacji.'
      }
    ],
    labExercise: {
      title: 'Rozwiązywanie problemu brakującego SSID w modelu tagów Catalyst 9800',
      objectives: [
        'Zastępczy AP ma klientów w sieci VISITOR, ale brakuje sieci firmowej. Oba AP używają tego samego profilu RF.',
        'Oczekiwane dowody (symulowane) · Tylko AP-LAB-02 używa FLOOR-B. STAFF istnieje globalnie, ale nie ma tam powiązania. Po poprawce laboratoryjnej oba SSID pojawiają się na docelowym module radiowym, a klient firmowy otrzymuje właściwą sieć.'
      ],
      steps: [
        'Rozpisz oba AP w trybie offline. Ustal, czy zmiana FLOOR-B wpłynie na inne piętra. W licencjonowanym środowisku testowym kontrolera sklonuj docelowy policy tag i przypisz go wyłącznie do zastępczego AP laboratoryjnego.',
        'Uwzględnij przerwę podczas ponownego przypisywania. Zweryfikuj asocjację do STAFF, adresację i oczekiwaną rolę. Potwierdź, że VISITOR nadal działa oraz żaden niepowiązany AP nie przejął sieci STAFF.',
        'Ponownie zastosuj zapisane przypisanie testowego AP i zweryfikuj pierwotny zestaw WLAN po ewentualnym ponownym dołączeniu. Usuń klon dopiero po sprawdzeniu odwołań.'
      ]
    }
  });

  // =========================================================================
  // 11. c9800-flex-outage
  // =========================================================================
  reg('uk', 'c9800-flex-outage', {
    title: 'Прогнозування роботи FlexConnect при ізоляції філії',
    overview: 'Локальна комутація (local switching) залишає вибраний трафік даних у філії. Проте автентифікація, DHCP, DNS та сервери застосунків можуть досі залежати від WAN. Розглядайте наявні сеанси, нові підключення та оновлення оренди як окремі тести доступності.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · FlexConnect · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть лабораторний WAN і початкові призначення політик. Переконайтеся, що AP повернувся до підключеного стану, а локальні й тунельовані сервіси відповідають базовому рівню.'
      }
    ],
    architectureDetails: [
      'STAFF → Flex AP → локальний VLAN 120 філії → локальний сервіс | автентифікація → центральний AAA | VISITOR → тунель на контролер'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Філія повідомляє про успішний локальний друк під час збою, проте нові ноутбуки не можуть підключитися. Під час пілоту тестували лише одного вже підключеного клієнта.',
        causes: [
          'Класифікуйте кожен потік трафіку за місцем комутації та автентифікації. Визначте, чи відбуваються під час збою оновлення DHCP, розв’язання імен DNS та повторна автентифікація. Телеметрія контролера може застаріти, тому збирайте докази з кінцевих пристроїв локально.'
        ],
        resolution: [
          'Створіть матрицю для наявного клієнта STAFF, нового клієнта STAFF і гостьового клієнта. Зафіксуйте адресацію та успішні транзакції на ізольованому стенді до розриву зв’язку.',
          'Маючи незалежний консольний доступ до стенда, перервіть лише змодельований WAN. Порівняйте транзакцію за IP, транзакцію через DNS та нове підключення (login). Відновіть WAN і перевірте повторне приєднання до контролера та обслуговування нових клієнтів.',
          'Очікувані свідчення (змодельовані) · Уже авторизований локальний сеанс може зберігати локальний сервіс до повторної автентифікації. Нова централізована автентифікація не має досяжного сервера. Гостьовий шлях із центральною комутацією втрачає термінацію на контролері. Зафіксуйте фактичну поведінку для протестованої версії ПЗ.',
          'Відновіть лабораторний WAN і початкові призначення політик. Переконайтеся, що AP повернувся до підключеного стану, а локальні й тунельовані сервіси відповідають базовому рівню.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи гарантує локальна комутація підключення нових клієнтів в автономному режимі?',
        a: 'Для підключення також потрібні доступний шлях автентифікації та отримання адреси. Тестуйте холодну асоціацію окремо від безперервності уже встановленого сеансу.'
      },
      {
        q: 'Що слід представити керівництву філії?',
        a: 'Перелічіть кожну бізнес-операцію, необхідні залежності, виміряну поведінку під час збою та максимально протестовану тривалість ізоляції. Явно вкажіть сервіси, які вимагають наявності WAN.'
      }
    ],
    labExercise: {
      title: 'Прогнозування роботи FlexConnect при ізоляції філії',
      objectives: [
        'Філія повідомляє про успішний локальний друк під час збою, проте нові ноутбуки не можуть підключитися. Під час пілоту тестували лише одного вже підключеного клієнта.',
        'Очікувані свідчення (змодельовані) · Уже авторизований локальний сеанс може зберігати локальний сервіс до повторної автентифікації. Нова централізована автентифікація не має досяжного сервера. Гостьовий шлях із центральною комутацією втрачає термінацію на контролері. Зафіксуйте фактичну поведінку для протестованої версії ПЗ.'
      ],
      steps: [
        'Створіть матрицю для наявного клієнта STAFF, нового клієнта STAFF і гостьового клієнта. Зафіксуйте адресацію та успішні транзакції на ізольованому стенді до розриву зв’язку.',
        'Маючи незалежний консольний доступ до стенда, перервіть лише змодельований WAN. Порівняйте транзакцію за IP, транзакцію через DNS та нове підключення (login). Відновіть WAN і перевірте повторне приєднання до контролера та обслуговування нових клієнтів.',
        'Відновіть лабораторний WAN і початкові призначення політик. Переконайтеся, що AP повернувся до підключеного стану, а локальні й тунельовані сервіси відповідають базовому рівню.'
      ]
    }
  });

  reg('pl', 'c9800-flex-outage', {
    title: 'Przewidywanie działania FlexConnect podczas izolacji oddziału',
    overview: 'Przełączanie lokalne (local switching) utrzymuje wybrany ruch danych w oddziale. Uwierzytelnianie, DHCP, DNS oraz docelowe aplikacje nadal mogą zależeć od WAN. Traktuj istniejące sesje, nowe asocjacje i odnawianie dzierżawy jako oddzielne testy dostępności.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · FlexConnect · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć laboratoryjny WAN i pierwotne przypisania polityk. Potwierdź, że AP wraca do stanu połączonego, a usługi lokalne oraz tunelowane odpowiadają stanowi bazowemu.'
      }
    ],
    architectureDetails: [
      'STAFF → Flex AP → oddziałowy VLAN 120 → usługa lokalna | uwierzytelnianie → centralne AAA | VISITOR → tunel do kontrolera'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Oddział zgłasza sprawne drukowanie lokalne podczas awarii, jednak nowe laptopy nie mogą się połączyć. Pilotaż przetestował tylko jednego wcześniej podłączonego klienta.',
        causes: [
          'Sklasyfikuj każdą ścieżkę ruchu według miejsca przełączania i uwierzytelniania. Ustal, czy podczas awarii dochodzi do odnowienia DHCP, rozwiązywania nazw DNS oraz ponownego uwierzytelniania. Telemetria kontrolera może być nieaktualna, dlatego zbieraj dowody lokalnie na stacjach końcowych.'
        ],
        resolution: [
          'Utwórz macierz dla istniejącego klienta STAFF, nowego klienta STAFF oraz gościa. Zapisz adresację i udane transakcje na odizolowanym stanowisku przed odcięciem łącza.',
          'Posiadając niezależny dostęp konsolowy do stanowiska, przerwij wyłącznie symulowany WAN. Porównaj transakcję po IP, transakcję z użyciem DNS oraz nowe logowanie. Przywróć WAN i zweryfikuj ponowne dołączenie do kontrolera oraz obsługę nowych klientów.',
          'Oczekiwane dowody (symulowane) · Już autoryzowana sesja lokalna może zachować usługę lokalną do czasu ponownego uwierzytelnienia. Nowe uwierzytelnianie wyłącznie centralne nie ma osiągalnego serwera. Centralnie przełączana ścieżka gościa traci zakończenie na kontrolerze. Zarejestruj rzeczywiste zachowanie dla testowanego oprogramowania.',
          'Przywróć laboratoryjny WAN i pierwotne przypisania polityk. Potwierdź, że AP wraca do stanu połączonego, a usługi lokalne oraz tunelowane odpowiadają stanowi bazowemu.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy przełączanie lokalne gwarantuje podłączanie nowych klientów w trybie offline?',
        a: 'Dołączenie klienta wymaga również dostępnej ścieżki uwierzytelniania oraz adresacji. Testuj zimną asocjację niezależnie od ciągłości już nawiązanej sesji.'
      },
      {
        q: 'Co przedstawiłbyś kierownictwu oddziału?',
        a: 'Wylistuj każdą operację biznesową, wymagane zależności, zmierzone zachowanie podczas awarii oraz maksymalny przetestowany czas izolacji. Wyraźnie wskaż usługi wymagające łącza WAN.'
      }
    ],
    labExercise: {
      title: 'Przewidywanie działania FlexConnect podczas izolacji oddziału',
      objectives: [
        'Oddział zgłasza sprawne drukowanie lokalne podczas awarii, jednak nowe laptopy nie mogą się połączyć. Pilotaż przetestował tylko jednego wcześniej podłączonego klienta.',
        'Oczekiwane dowody (symulowane) · Już autoryzowana sesja lokalna może zachować usługę lokalną do czasu ponownego uwierzytelnienia. Nowe uwierzytelnianie wyłącznie centralne nie ma osiągalnego serwera. Centralnie przełączana ścieżka gościa traci zakończenie na kontrolerze. Zarejestruj rzeczywiste zachowanie dla testowanego oprogramowania.'
      ],
      steps: [
        'Utwórz macierz dla istniejącego klienta STAFF, nowego klienta STAFF oraz gościa. Zapisz adresację i udane transakcje na odizolowanym stanowisku przed odcięciem łącza.',
        'Posiadając niezależny dostęp konsolowy do stanowiska, przerwij wyłącznie symulowany WAN. Porównaj transakcję po IP, transakcję z użyciem DNS oraz nowe logowanie. Przywróć WAN i zweryfikuj ponowne dołączenie do kontrolera oraz obsługę nowych klientów.',
        'Przywróć laboratoryjny WAN i pierwotne przypisania polityk. Potwierdź, że AP wraca do stanu połączonego, a usługi lokalne oraz tunelowane odpowiadają stanowi bazowemu.'
      ]
    }
  });

  // =========================================================================
  // 12. c9800-capwap-phases
  // =========================================================================
  reg('uk', 'c9800-capwap-phases', {
    title: 'Визначення останньої успішної фази приєднання CAPWAP',
    overview: 'Перезавантаження AP і невдале приєднання однаково проявляються як відсутність покриття. Історія на контролері розмежовує фази discovery, встановлення захищеного каналу керування, join і конфігурації. Зіставляйте події за коректним ідентифікатором AP, оскільки Ethernet MAC та радіо-MAC можуть відрізнятися.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · сумісний Cisco AP · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Залишайте перевірку довіри ввімкненою. Відновіть будь-яку експериментальну лабораторну адресацію до бази й підтвердіть нормальне приєднання, стабільний uptime та коректні сервісні теги.'
      }
    ],
    architectureDetails: [
      'Завантаження AP → IP та discovery → керування DTLS → Join → конфігурація → робочий AP'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Команда пропонує змінити опції DHCP discovery, хоча AP уже обирає потрібний контролер і звертається до нього.',
        causes: [
          'Перевірте час на AP і контролері, дійсність сертифікатів ідентифікації, підтримувану комбінацію образів та синхронізовані за часом повідомлення DTLS. Порівняйте проблемний AP зі справним еталоном. Самого успіху discovery недостатньо, щоб довести проходження більших пакетів цим шляхом.'
        ],
        resolution: [
          'Позначте межу зафіксованої фази та впорядкуйте ймовірні причини. На ліцензованому лабораторному контролері підставте реальні ідентифікатори тестового AP у команди лише для читання.',
          'Спостерігайте за одним нормальним приєднанням стендового AP і збережіть лише знеособлені мітки часу фаз. Порівняйте із синтетичним збоєм та вкажіть наступне спостереження, потрібне для розмежування помилок сертифіката й втрат у транспорті.',
          'Очікувані свідчення (змодельовані) · Discovery завершується в обох напрямках. Першим відсутнім успіхом є встановлення керування DTLS. Не варто очікувати запиту Join, доки не буде встановлено захищений канал.',
          'Залишайте перевірку довіри ввімкненою. Відновіть будь-яку експериментальну лабораторну адресацію до бази й підтвердіть нормальне приєднання, стабільний uptime та коректні сервісні теги.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Які свідчення повернули б вас назад до етапу discovery?',
        a: 'AP, який ніколи не отримує відповіді від цільового контролера, потребує перевірки discovery та зворотного шляху перед подальшими перевірками етапу Join.'
      },
      {
        q: 'Навіщо фіксувати лічильники за обмежений інтервал часу?',
        a: 'Накопичувальні лічильники можуть змішувати події попередніх версій ПЗ чи старих збоїв. Використовуйте мітки часу та прирости (deltas) для однієї спроби завантаження AP.'
      }
    ],
    labExercise: {
      title: 'Визначення останньої успішної фази приєднання CAPWAP',
      objectives: [
        'Команда пропонує змінити опції DHCP discovery, хоча AP уже обирає потрібний контролер і звертається до нього.',
        'Очікувані свідчення (змодельовані) · Discovery завершується в обох напрямках. Першим відсутнім успіхом є встановлення керування DTLS. Не варто очікувати запиту Join, доки не буде встановлено захищений канал.'
      ],
      steps: [
        'Позначте межу зафіксованої фази та впорядкуйте ймовірні причини. На ліцензованому лабораторному контролері підставте реальні ідентифікатори тестового AP у команди лише для читання.',
        'Спостерігайте за одним нормальним приєднанням стендового AP і збережіть лише знеособлені мітки часу фаз. Порівняйте із синтетичним збоєм та вкажіть наступне спостереження, потрібне для розмежування помилок сертифіката й втрат у транспорті.',
        'Залишайте перевірку довіри ввімкненою. Відновіть будь-яку експериментальну лабораторну адресацію до бази й підтвердіть нормальне приєднання, стабільний uptime та коректні сервісні теги.'
      ]
    }
  });

  reg('pl', 'c9800-capwap-phases', {
    title: 'Określenie ostatniej udanej fazy dołączania CAPWAP',
    overview: 'Restart AP oraz nieudane dołączenie objawiają się tak samo — brakiem zasięgu. Historia kontrolera rozróżnia etapy discovery, nawiązania bezpiecznego kanału sterowania, join oraz konfiguracji. Koreluj zdarzenia po właściwym identyfikatorze AP, ponieważ adresy MAC portu Ethernet i modułu radiowego mogą się różnić.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · zgodny Cisco AP · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Zachowaj włączoną weryfikację zaufania. Przywróć eksperymentalną adresację laboratoryjną do stanu bazowego i potwierdź prawidłowe dołączenie, stabilny uptime oraz poprawne tagi usługowe.'
      }
    ],
    architectureDetails: [
      'Rozruch AP → IP i discovery → sterowanie DTLS → Join → konfiguracja → działający AP'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Zespół proponuje zmianę opcji DHCP discovery, mimo że AP już wybiera właściwy kontroler i się z nim komunikuje.',
        causes: [
          'Sprawdź czas na AP i kontrolerze, ważność certyfikatu tożsamości, wspieraną kombinację obrazów oraz dopasowane czasowo komunikaty DTLS. Porównaj wadliwy AP ze sprawnym wzorcem. Samo powodzenie fazy discovery nie dowodzi, że większe pakiety przechodzą przez ścieżkę.'
        ],
        resolution: [
          'Wyznacz granicę zmierzonej fazy i uszereguj prawdopodobne przyczyny. Na licencjonowanym kontrolerze laboratoryjnym podstaw rzeczywiste identyfikatory testowego AP w poleceniach tylko do odczytu.',
          'Zaobserwuj jedno prawidłowe dołączenie stanowiskowego AP i zapisz wyłącznie zanonimizowane znaczniki czasu faz. Porównaj z syntetyczną awarią i wskaż kolejną obserwację potrzebną do odróżnienia błędów certyfikatu od strat w transporcie.',
          'Oczekiwane dowody (symulowane) · Discovery kończy się powodzeniem w obu kierunkach. Pierwszym brakującym sukcesem jest sterowanie DTLS. Nie należy oczekiwać żądania Join przed ustanowieniem bezpiecznego kanału.',
          'Zachowaj włączoną weryfikację zaufania. Przywróć eksperymentalną adresację laboratoryjną do stanu bazowego i potwierdź prawidłowe dołączenie, stabilny uptime oraz poprawne tagi usługowe.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Jakie dowody skierowałyby Cię z powrotem do fazy discovery?',
        a: 'AP, który nigdy nie otrzymuje odpowiedzi od docelowego kontrolera, wymaga analizy fazy discovery oraz ścieżki powrotnej przed późniejszymi kontrolami dołączania.'
      },
      {
        q: 'Dlaczego należy rejestrować liczniki w ograniczonym przedziale czasu?',
        a: 'Liczniki skumulowane mogą mieszać wcześniejsze wersje oprogramowania lub poprzednie awarie. Używaj znaczników czasu i przyrostów (delt) dla jednej próby uruchomienia AP.'
      }
    ],
    labExercise: {
      title: 'Określenie ostatniej udanej fazy dołączania CAPWAP',
      objectives: [
        'Zespół proponuje zmianę opcji DHCP discovery, mimo że AP już wybiera właściwy kontroler i się z nim komunikuje.',
        'Oczekiwane dowody (symulowane) · Discovery kończy się powodzeniem w obu kierunkach. Pierwszym brakującym sukcesem jest sterowanie DTLS. Nie należy oczekiwać żądania Join przed ustanowieniem bezpiecznego kanału.'
      ],
      steps: [
        'Wyznacz granicę zmierzonej fazy i uszereguj prawdopodobne przyczyny. Na licencjonowanym kontrolerze laboratoryjnym podstaw rzeczywiste identyfikatory testowego AP w poleceniach tylko do odczytu.',
        'Zaobserwuj jedno prawidłowe dołączenie stanowiskowego AP i zapisz wyłącznie zanonimizowane znaczniki czasu faz. Porównaj z syntetyczną awarią i wskaż kolejną obserwację potrzebną do odróżnienia błędów certyfikatu od strat w transporcie.',
        'Zachowaj włączoną weryfikację zaufania. Przywróć eksperymentalną adresację laboratoryjną do stanu bazowego i potwierdź prawidłowe dołączenie, stabilny uptime oraz poprawne tagi usługowe.'
      ]
    }
  });

  // =========================================================================
  // 13. c9800-sso-gate
  // =========================================================================
  reg('uk', 'c9800-sso-gate', {
    title: 'Оцінка готовності пари контролерів до вікна обслуговування',
    overview: 'Наявність резервного вузла в інвентарі не доводить готовності Stateful Switchover (SSO). Перевірте робочий режим резервування, ролі active і standby, зв’язок між вузлами та цільові шляхи керування перед погодженням робіт.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9800 · довідка HA для IOS XE 17.2.x · історичний синтаксис · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Скасуйте змодельоване обслуговування, доки резервування деградоване. Відновіть останню перевірену схему підключення стенда й підтвердіть стан hot standby та сервісні тести перед повторним плануванням.'
      }
    ],
    architectureDetails: [
      'Парк AP → активний контролер ↔ порт резервування ↔ резервний контролер | інтерфейси RMI → зовнішня мережа'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Інженер вважає успішний ping на активний контролер достатньою підставою для проведення перемикання (switchover).',
        causes: [
          'Зупиніть процедуру. Перевірте досяжність лінка резервування, сумісність ПЗ та платформ сусідів, адресацію RMI і зовнішню зв’язність. Зіставте нещодавні перезапуски сусіда з журналами обслуговування перед повторною перевіркою готовності.'
        ],
        resolution: [
          'Використайте стенд для складання контрольного списку go/no-go. У заздалегідь зібраній ліцензованій пісочниці HA зберіть дані з обох контролерів без запуску перемикання.',
          'Визначте приймальні перевірки для активного голосового дзвінка, нової асоціації та оновлення оренди DHCP. Порівняйте запропоновані докази із самою кількістю AP. Задокументуйте пороги та осіб, уповноважених зупинити тест.',
          'Очікувані свідчення (змодельовані) · Стенд не проходить перевірку готовності. Справне порівняння має показувати ACTIVE і STANDBY HOT із піднятим зв’язком та цільовими адресами RMI. Окремо підтвердіть робочий режим і базовий стан сервісу.',
          'Скасуйте змодельоване обслуговування, доки резервування деградоване. Відновіть останню перевірену схему підключення стенда й підтвердіть стан hot standby та сервісні тести перед повторним плануванням.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи гарантує стан hot standby нульові втрати для застосунків?',
        a: 'Він лише підтверджує стан готовності контролера. Збіжність у зовнішній мережі, стан клієнтів і сервісні залежності все одно можуть переривати роботу застосунків — вимірюйте їх окремо.'
      },
      {
        q: 'Як би ви сформулювали звіт про залишкові ризики?',
        a: 'Укажіть, який контролер наразі обслуговує сервіс, яких свідчень резервування бракує, скільки AP перебуває під впливом та які наслідки матиме виведення активного вузла з ладу.'
      }
    ],
    labExercise: {
      title: 'Оцінка готовності пари контролерів до вікна обслуговування',
      objectives: [
        'Інженер вважає успішний ping на активний контролер достатньою підставою для проведення перемикання (switchover).',
        'Очікувані свідчення (змодельовані) · Стенд не проходить перевірку готовності. Справне порівняння має показувати ACTIVE і STANDBY HOT із піднятим зв’язком та цільовими адресами RMI. Окремо підтвердіть робочий режим і базовий стан сервісу.'
      ],
      steps: [
        'Використайте стенд для складання контрольного списку go/no-go. У заздалегідь зібраній ліцензованій пісочниці HA зберіть дані з обох контролерів без запуску перемикання.',
        'Визначте приймальні перевірки для активного голосового дзвінка, нової асоціації та оновлення оренди DHCP. Порівняйте запропоновані докази із самою кількістю AP. Задокументуйте пороги та осіб, уповноважених зупинити тест.',
        'Скасуйте змодельоване обслуговування, доки резервування деградоване. Відновіть останню перевірену схему підключення стенда й підтвердіть стан hot standby та сервісні тести перед повторним плануванням.'
      ]
    }
  });

  reg('pl', 'c9800-sso-gate', {
    title: 'Ocena gotowości pary kontrolerów do prac utrzymaniowych',
    overview: 'Widoczność partnera w inwentarzu nie dowodzi gotowości Stateful Switchover (SSO). Przed zatwierdzeniem okna serwisowego sprawdź operacyjny tryb redundancji, role active i standby, komunikację oraz docelowe ścieżki zarządzania.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9800 · referencja HA IOS XE 17.2.x · historyczna składnia · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Anuluj symulowane prace serwisowe, dopóki redundancja jest zdegradowana. Przywróć ostatnią zweryfikowaną łączność stanowiska oraz potwierdź hot standby i testy usług przed ponownym zaplanowaniem.'
      }
    ],
    architectureDetails: [
      'Populacja AP → aktywny kontroler ↔ port redundancji ↔ kontroler zapasowy | interfejsy RMI → sieć nadrzędna'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Inżynier uznaje udany ping do aktywnego kontrolera za wystarczający dowód, aby przeprowadzić przełączenie (switchover).',
        causes: [
          'Zatrzymaj procedurę. Zweryfikuj osiągalność łącza redundancji, zgodność oprogramowania i platformy partnera, adresację RMI oraz łączność nadrzędną. Skoreluj niedawne restarty partnera z logami serwisowymi przed ponowną kontrolą gotowości.'
        ],
        resolution: [
          'Użyj makiety do przygotowania listy kontrolnej go/no-go. We wcześniej zbudowanym licencjonowanym środowisku HA zbierz widoki z obu kontrolerów bez wyzwalania przełączenia.',
          'Zdefiniuj sondy odbiorcze dla trwającego połączenia głosowego, nowej asocjacji oraz odnowienia dzierżawy DHCP. Porównaj proponowane dowody z samą liczbą AP. Udokumentuj progi i osoby uprawnione do przerwania testu.',
          'Oczekiwane dowody (symulowane) · Makieta nie przechodzi kontroli gotowości. Prawidłowe porównanie powinno wykazać ACTIVE oraz STANDBY HOT z działającą komunikacją i właściwymi adresami RMI. Osobno potwierdź tryb operacyjny i poziom bazowy usługi.',
          'Anuluj symulowane prace serwisowe, dopóki redundancja jest zdegradowana. Przywróć ostatnią zweryfikowaną łączność stanowiska oraz potwierdź hot standby i testy usług przed ponownym zaplanowaniem.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy status hot standby gwarantuje zerową utratę po stronie aplikacji?',
        a: 'Potwierdza jedynie stan gotowości kontrolera. Zbieżność sieci nadrzędnej, stan klientów i zależności usług nadal mogą przerwać działanie aplikacji — mierz je niezależnie.'
      },
      {
        q: 'Jak zaraportowałbyś pozostałą ekspozycję na ryzyko?',
        a: 'Wskaż, który kontroler aktualnie obsługuje usługę, jakich dowodów redundancji brakuje, jaki jest zakres objętych AP oraz jakie ryzyko wiąże się z wyłączeniem jednostki aktywnej.'
      }
    ],
    labExercise: {
      title: 'Ocena gotowości pary kontrolerów do prac utrzymaniowych',
      objectives: [
        'Inżynier uznaje udany ping do aktywnego kontrolera za wystarczający dowód, aby przeprowadzić przełączenie (switchover).',
        'Oczekiwane dowody (symulowane) · Makieta nie przechodzi kontroli gotowości. Prawidłowe porównanie powinno wykazać ACTIVE oraz STANDBY HOT z działającą komunikacją i właściwymi adresami RMI. Osobno potwierdź tryb operacyjny i poziom bazowy usługi.'
      ],
      steps: [
        'Użyj makiety do przygotowania listy kontrolnej go/no-go. We wcześniej zbudowanym licencjonowanym środowisku HA zbierz widoki z obu kontrolerów bez wyzwalania przełączenia.',
        'Zdefiniuj sondy odbiorcze dla trwającego połączenia głosowego, nowej asocjacji oraz odnowienia dzierżawy DHCP. Porównaj proponowane dowody z samą liczbą AP. Udokumentuj progi i osoby uprawnione do przerwania testu.',
        'Anuluj symulowane prace serwisowe, dopóki redundancja jest zdegradowana. Przywróć ostatnią zweryfikowaną łączność stanowiska oraz potwierdź hot standby i testy usług przed ponownym zaplanowaniem.'
      ]
    }
  });

  // =========================================================================
  // 14. c9800-six-discovery
  // =========================================================================
  reg('uk', 'c9800-six-discovery', {
    title: 'Розмежування виявлення в діапазоні 6 GHz та сумісності безпеки',
    overview: 'Спільний SSID може приховувати різні параметри безпеки в різних частотних діапазонах. Клієнт, що бачить мережу на 5 GHz, може не мати регуляторної підтримки, можливостей драйвера або методу безпеки, необхідних у 6 GHz. Перевіряйте, що саме оголошує радіомодуль.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · Потрібні AP та клієнт із підтримкою 6 GHz · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Приберіть ізольоване пілотне призначення й відновіть попередній лабораторний профіль клієнта. Залиште чинними обов’язковий захист кадрів керування (PMF) та регуляторні параметри.'
      }
    ],
    architectureDetails: [
      'Сканування клієнта → BSSID 6 GHz → оголошені параметри безпеки → асоціація → корпоративна автентифікація'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Інженер спостерігає успішне підключення на 5 GHz до того самого SSID і закриває заявку щодо сумісності з 6 GHz.',
        causes: [
          'Перевірте дозволену конфігурацію країни, увімкненість радіомодуля, прив’язку WLAN і фактичний BSSID. Проаналізуйте вимоги до безпеки та захисту кадрів керування у beacon-кадрах. Зіставте вибір профілю на клієнті перед перевіркою журналів EAP на сервері.'
        ],
        resolution: [
          'Використовуючи авторизовані навчальні дампи, порівняйте інформацію RSN та BSSID в оголошеннях на 5 і 6 GHz. Заповніть матрицю придатності для трьох клієнтів.',
          'У підтримуваній лабораторії протестуйте один сумісний і один застарілий пристрій. Зафіксуйте фактичний діапазон асоціації, результат автентифікації та роботу застосунку. Зберігайте наявний застарілий сервіс під час пілоту.',
          'Очікувані свідчення (змодельовані) · A придатний для пілоту, B не може використовувати 6 GHz, а C може виявити BSSID, але не має відповідного налаштованого методу безпеки. Підтвердіть обраний діапазон і можливості клієнта за фактичними даними.',
          'Приберіть ізольоване пілотне призначення й відновіть попередній лабораторний профіль клієнта. Залиште чинними обов’язковий захист кадрів керування (PMF) та регуляторні параметри.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому на сервері AAA може не бути відхилень для клієнта C?',
        a: 'Суплікант може відхилити несумісний оголошений метод безпеки ще до ініціації корпоративної автентифікації. Спочатку перевіряйте послідовність подій на клієнті.'
      },
      {
        q: 'Як підрахувати успішні міграції?',
        a: 'Рахуйте очікувано сумісні пристрої, які фактично асоційовані в цільовому діапазоні й виконують успішні бізнес-транзакції. Непідтримуваних клієнтів обліковуйте окремо.'
      }
    ],
    labExercise: {
      title: 'Розмежування виявлення в діапазоні 6 GHz та сумісності безпеки',
      objectives: [
        'Інженер спостерігає успішне підключення на 5 GHz до того самого SSID і закриває заявку щодо сумісності з 6 GHz.',
        'Очікувані свідчення (змодельовані) · A придатний для пілоту, B не може використовувати 6 GHz, а C може виявити BSSID, але не має відповідного налаштованого методу безпеки. Підтвердіть обраний діапазон і можливості клієнта за фактичними даними.'
      ],
      steps: [
        'Використовуючи авторизовані навчальні дампи, порівняйте інформацію RSN та BSSID в оголошеннях на 5 і 6 GHz. Заповніть матрицю придатності для трьох клієнтів.',
        'У підтримуваній лабораторії протестуйте один сумісний і один застарілий пристрій. Зафіксуйте фактичний діапазон асоціації, результат автентифікації та роботу застосунку. Зберігайте наявний застарілий сервіс під час пілоту.',
        'Приберіть ізольоване пілотне призначення й відновіть попередній лабораторний профіль клієнта. Залиште чинними обов’язковий захист кадрів керування (PMF) та регуляторні параметри.'
      ]
    }
  });

  reg('pl', 'c9800-six-discovery', {
    title: 'Oddzielenie wykrywania w paśmie 6 GHz od zgodności zabezpieczeń',
    overview: 'Wspólny SSID może skrywać różne ogłoszenia zabezpieczeń w zależności od pasma. Klient widzący sieć w 5 GHz może nie posiadać wsparcia regulacyjnego, możliwości sterownika lub metody zabezpieczeń wymaganej w 6 GHz. Sprawdź, co faktycznie rozgłasza moduł radiowy.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.x · Wymagany AP i klient obsługujący 6 GHz · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Usuń odizolowane przypisanie pilotażowe i przywróć poprzedni profil klienta laboratoryjnego. Zachowaj wymaganą ochronę ramek zarządzania (PMF) oraz ustawienia regulacyjne.'
      }
    ],
    architectureDetails: [
      'Skanowanie klienta → BSSID 6 GHz → rozgłaszane możliwości zabezpieczeń → asocjacja → uwierzytelnianie korporacyjne'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Inżynier obserwuje udane połączenie w 5 GHz do tego samego SSID i zamyka zgłoszenie dotyczące zgodności z 6 GHz.',
        causes: [
          'Zweryfikuj autoryzowaną konfigurację kraju, włączone radio, mapowanie WLAN oraz rzeczywisty BSSID. Przeanalizuj wymagania bezpieczeństwa i ochrony ramek zarządzania w ramkach beacon. Skoreluj wybór profilu klienta przed badaniem logów EAP po stronie serwera.'
        ],
        resolution: [
          'Korzystając z autoryzowanych przechwyceń szkoleniowych, porównaj informacje RSN i BSSID ogłoszeń w 5 i 6 GHz. Wypełnij macierz kwalifikowalności dla trzech klientów.',
          'W obsługiwanym laboratorium przetestuj jedno urządzenie zgodne i jedno starsze. Zarejestruj rzeczywiste pasmo asocjacji, wynik uwierzytelniania oraz rezultat aplikacji. Zachowaj istniejącą usługę starszego typu podczas pilotażu.',
          'Oczekiwane dowody (symulowane) · A kwalifikuje się do pilotażu, B nie może używać 6 GHz, a C może wykryć BSSID, lecz brakuje mu pasującej skonfigurowanej metody zabezpieczeń. Potwierdź wybrane pasmo oraz możliwości klienta na podstawie dowodów.',
          'Usuń odizolowane przypisanie pilotażowe i przywróć poprzedni profil klienta laboratoryjnego. Zachowaj wymaganą ochronę ramek zarządzania (PMF) oraz ustawienia regulacyjne.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego w AAA może nie być odrzucenia dla klienta C?',
        a: 'Suplikant może odrzucić niezgodną rozgłaszaną metodę zabezpieczeń przed zainicjowaniem uwierzytelniania korporacyjnego. Najpierw sprawdź sekwencję zdarzeń na kliencie.'
      },
      {
        q: 'Jak policzyć udane migracje?',
        a: 'Licz urządzenia oczekiwanie zgodne, które faktycznie połączyły się w docelowym paśmie z udanymi transakcjami biznesowymi. Nieobsługiwanych klientów śledź osobno.'
      }
    ],
    labExercise: {
      title: 'Oddzielenie wykrywania w paśmie 6 GHz od zgodności zabezpieczeń',
      objectives: [
        'Inżynier obserwuje udane połączenie w 5 GHz do tego samego SSID i zamyka zgłoszenie dotyczące zgodności z 6 GHz.',
        'Oczekiwane dowody (symulowane) · A kwalifikuje się do pilotażu, B nie może używać 6 GHz, a C może wykryć BSSID, lecz brakuje mu pasującej skonfigurowanej metody zabezpieczeń. Potwierdź wybrane pasmo oraz możliwości klienta na podstawie dowodów.'
      ],
      steps: [
        'Korzystając z autoryzowanych przechwyceń szkoleniowych, porównaj informacje RSN i BSSID ogłoszeń w 5 i 6 GHz. Wypełnij macierz kwalifikowalności dla trzech klientów.',
        'W obsługiwanym laboratorium przetestuj jedno urządzenie zgodne i jedno starsze. Zarejestruj rzeczywiste pasmo asocjacji, wynik uwierzytelniania oraz rezultat aplikacji. Zachowaj istniejącą usługę starszego typu podczas pilotażu.',
        'Usuń odizolowane przypisanie pilotażowe i przywróć poprzedni profil klienta laboratoryjnego. Zachowaj wymaganą ochronę ramek zarządzania (PMF) oraz ustawienia regulacyjne.'
      ]
    }
  });


  // =========================================================================
  // 15. c9800-dfs-evidence
  // =========================================================================
  reg('uk', 'c9800-dfs-evidence', {
    title: 'Розмежування евакуації каналу DFS та планових змін RRM',
    overview: 'Зміна каналу може бути як плановим рішенням Radio Resource Management (RRM), так і обов’язковою реакцією на виявлення радара. Заходи реагування різняться. Змоделюйте вплив втрати зайнятого каналу на сервіс, не намагаючись обійти регуляторну поведінку.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.10.x · 5 GHz DFS · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Зберігайте затверджений план каналів, якщо не обґрунтовано контрольований пілот. Відновіть початковий лабораторний RF-профіль і перевірте завантаженість каналу та успішність транзакцій сканерів після будь-якого пілоту.'
      }
    ],
    architectureDetails: [
      'AP на каналі DFS → подія виявлення → звільнення ураженого каналу → придатний резервний канал → відновлення клієнтів'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Запропоноване виправлення — прибрати всі канали DFS на всіх об’єктах після одного переривання зв’язку.',
        causes: [
          'Згрупуйте події за радіомодулем, часом і каналом. Порівняйте уражений та сусідні AP, відновлення клієнтів і доступну резервну ємність. Врахуйте ширину каналу та будь-які обов’язкові перевірки доступності каналу (CAC). Перевірте синхронізацію часу перед формулюванням висновків.'
        ],
        resolution: [
          'Перегляньте надану хронологію офлайн. Порівняйте умовний поверх із вісьмома доступними каналами по 20 MHz та той самий поверх із чотирма каналами. Замалюйте, яким сусідам доведеться повторно використовувати канали.',
          'Використовуйте лише історичні авторизовані тестові журнали. Порівняйте повторюваність і вплив на бізнес із вужчим локальним планом каналів. Не генеруйте радарних сигналів і не вимикайте дотримання вимог DFS.',
          'Очікувані свідчення (змодельовані) · AP-A має корельовану подію та шестисекундну зафіксовану прогалину в транзакціях від першої мітки часу. AP-B потребує окремих доказів. Сама лише зміна номера каналу не доводить ні наявності радара, ні перешкод.',
          'Зберігайте затверджений план каналів, якщо не обґрунтовано контрольований пілот. Відновіть початковий лабораторний RF-профіль і перевірте завантаженість каналу та успішність транзакцій сканерів після будь-якого пілоту.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому менша кількість каналів може погіршити надійність?',
        a: 'Зменшення дистанції повторного використання підвищує конкуренцію між комірками. Порівнюйте завантаженість ефіру (airtime) у пікові години та затримку з ризиком евакуації каналу.'
      },
      {
        q: 'Чи можна задати універсальний час відновлення?',
        a: 'Відновлення залежить від придатності резервного каналу, можливостей AP та поведінки клієнта. Вимірюйте його для конкретного розгортання.'
      }
    ],
    labExercise: {
      title: 'Розмежування евакуації каналу DFS та планових змін RRM',
      objectives: [
        'Запропоноване виправлення — прибрати всі канали DFS на всіх об’єктах після одного переривання зв’язку.',
        'Очікувані свідчення (змодельовані) · AP-A має корельовану подію та шестисекундну зафіксовану прогалину в транзакціях від першої мітки часу. AP-B потребує окремих доказів. Сама лише зміна номера каналу не доводить ні наявності радара, ні перешкод.'
      ],
      steps: [
        'Перегляньте надану хронологію офлайн. Порівняйте умовний поверх із вісьмома доступними каналами по 20 MHz та той самий поверх із чотирма каналами. Замалюйте, яким сусідам доведеться повторно використовувати канали.',
        'Використовуйте лише історичні авторизовані тестові журнали. Порівняйте повторюваність і вплив на бізнес із вужчим локальним планом каналів. Не генеруйте радарних сигналів і не вимикайте дотримання вимог DFS.',
        'Зберігайте затверджений план каналів, якщо не обґрунтовано контрольований пілот. Відновіть початковий лабораторний RF-профіль і перевірте завантаженість каналу та успішність транзакцій сканерів після будь-якого пілоту.'
      ]
    }
  });

  reg('pl', 'c9800-dfs-evidence', {
    title: 'Oddzielenie ewakuacji kanału DFS od rutynowych zmian RRM',
    overview: 'Zmiana kanału może być planowaną decyzją mechanizmu Radio Resource Management (RRM) albo wymaganą reakcją na wykrycie radaru. Sposób postępowania jest inny. Zamodeluj wpływ utraty zajętego kanału na usługę bez prób omijania zachowań regulacyjnych.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9800 · IOS XE 17.10.x · 5 GHz DFS · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Zachowaj zatwierdzony plan kanałów, chyba że uzasadniono kontrolowany pilotaż. Przywróć pierwotny laboratoryjny profil RF i zweryfikuj zajętość kanału oraz powodzenie transakcji skanerów po zakończeniu pilotażu.'
      }
    ],
    architectureDetails: [
      'AP na kanale DFS → zdarzenie detekcji → opuszczenie zajętego kanału → kwalifikujący się kanał zastępczy → powrót klientów'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Proponowanym rozwiązaniem jest usunięcie wszystkich kanałów DFS ze wszystkich obiektów po pojedynczej przerwie.',
        causes: [
          'Pogrupuj zdarzenia według modułu radiowego, czasu i kanału. Porównaj dany AP i sąsiednie AP, powrót klientów oraz dostępną pojemność zastępczą. Uwzględnij szerokość kanału oraz wymagane testy dostępności kanału (CAC). Zweryfikuj synchronizację czasu przed wyciąganiem wniosków.'
        ],
        resolution: [
          'Przeanalizuj dostarczoną oś czasu offline. Porównaj fikcyjne piętro z ośmioma dostępnymi kanałami 20 MHz z tym samym piętrem z czterema kanałami. Naszkicuj, którzy sąsiedzi musieliby współdzielić kanały.',
          'Korzystaj wyłącznie z historycznych autoryzowanych logów testowych. Porównaj powtarzalność i wpływ biznesowy z węższym lokalnym planem kanałów. Nie generuj sygnałów radarowych ani nie wyłączaj egzekwowania DFS.',
          'Oczekiwane dowody (symulowane) · AP-A ma skorelowane zdarzenie i sześć sekund zaobserwowanej przerwy w transakcjach od pierwszego znacznika czasu. AP-B wymaga osobnych dowodów. Sama zmiana numeru kanału nie dowodzi ani radaru, ani zakłóceń.',
          'Zachowaj zatwierdzony plan kanałów, chyba że uzasadniono kontrolowany pilotaż. Przywróć pierwotny laboratoryjny profil RF i zweryfikuj zajętość kanału oraz powodzenie transakcji skanerów po zakończeniu pilotażu.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego mniejsza liczba kanałów może pogorszyć niezawodność?',
        a: 'Mniejsza odległość ponownego użycia zwiększa rywalizację między komórkami. Porównaj czas antenowy (airtime) w godzinach szczytu i opóźnienia z ryzykiem ewakuacji kanału.'
      },
      {
        q: 'Czy można przypisać uniwersalny czas powrotu?',
        a: 'Powrót zależy od dostępności kanałów zastępczych, możliwości AP i zachowania klienta. Zmierz go dla konkretnego wdrożenia.'
      }
    ],
    labExercise: {
      title: 'Oddzielenie ewakuacji kanału DFS od rutynowych zmian RRM',
      objectives: [
        'Proponowanym rozwiązaniem jest usunięcie wszystkich kanałów DFS ze wszystkich obiektów po pojedynczej przerwie.',
        'Oczekiwane dowody (symulowane) · AP-A ma skorelowane zdarzenie i sześć sekund zaobserwowanej przerwy w transakcjach od pierwszego znacznika czasu. AP-B wymaga osobnych dowodów. Sama zmiana numeru kanału nie dowodzi ani radaru, ani zakłóceń.'
      ],
      steps: [
        'Przeanalizuj dostarczoną oś czasu offline. Porównaj fikcyjne piętro z ośmioma dostępnymi kanałami 20 MHz z tym samym piętrem z czterema kanałami. Naszkicuj, którzy sąsiedzi musieliby współdzielić kanały.',
        'Korzystaj wyłącznie z historycznych autoryzowanych logów testowych. Porównaj powtarzalność i wpływ biznesowy z węższym lokalnym planem kanałów. Nie generuj sygnałów radarowych ani nie wyłączaj egzekwowania DFS.',
        'Zachowaj zatwierdzony plan kanałów, chyba że uzasadniono kontrolowany pilotaż. Przywróć pierwotny laboratoryjny profil RF i zweryfikuj zajętość kanału oraz powodzenie transakcji skanerów po zakończeniu pilotażu.'
      ]
    }
  });

  // =========================================================================
  // 16. c9300-install-gate
  // =========================================================================
  reg('uk', 'c9300-install-gate', {
    title: 'Розділення активації IOS XE та фінального приймання',
    overview: 'Пакет у режимі install можна додати без його запуску. Активація може перервати сервіс і перезавантажити стек. Commit закріплює, яке саме встановлене ПЗ зберігається постійно. Поєднання цих операцій позбавляє можливості перевірити роботу до фіксації. Сама лише резервна копія running-config не здатна відкотити несумісний образ.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · посібник IOS XE Dublin 17.12.x · фізична лабораторія лише для поведінки стеку · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'До виконання commit, де це підтримується і вузол досяжний, install rollback to committed повертає до останньої зафіксованої інсталяції та може перезавантажити пристрій. Перевірте застосовність для фактичної вихідної та цільової гілок ПЗ. Для недосяжного учасника дотримуйтеся підтримуваної процедури відновлення через консоль. Після commit плануйте валідований даунгрейд окремо.'
      }
    ],
    architectureDetails: [
      'Затверджений образ → перевірка образу та ресурсів на кожному учаснику → add → activate і reload → підтвердження сервісу та залишку часу на відновлення → commit або відкат.'
    ],
    cliTitles: [
      'Аварійний/деструктивний сценарій · лише ізольована лабораторія',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Під час вікна обслуговування активний учасник відповідає, але учасник 3 відсутній, а камери на його портах залишаються офлайн.',
        causes: [
          'Зупиніть фіксацію (commit). Зніміть вивід з консолі відсутнього учасника, порівняйте змінну завантаження, наявність пакетів, апаратну сумісність і стан приєднання. Відрізняйте збій інсталяції від несправності кабелю стеку. Перевірте таймер і бюджет часу на відновлення перед витратою часу на ремонт. Досяжна адреса керування — це лише одна з перевірок.'
        ],
        resolution: [
          'Проведіть настільне відпрацювання (tabletop) для стеку з трьох учасників. Візьміть 60-хвилинне вікно, 18-хвилинне виміряне відновлення та 7-хвилинний резерв на валідацію. На 31-й хвилині учасник 3 відсутній. Обчисліть останній можливий старт відкату на 35-й хвилині, а потім обмежте діагностику будь-яким більш раннім дедлайном таймера платформи. Вимагайте доказів через OOB, живлення портів доступу, NAC і перевірки застосунків.',
          'Очікувані свідчення (змодельовані) · Перед активацією присутній кожен серійний номер і затверджений пакет розміщено на носії. Після активації кожен очікуваний учасник має бути у стані Ready на цільовій версії. Окремий commit має залишити цільову версію активованою і зафіксованою. Окремо перевірте шлях завантаження.',
          'До виконання commit, де це підтримується і вузол досяжний, install rollback to committed повертає до останньої зафіксованої інсталяції та може перезавантажити пристрій. Перевірте застосовність для фактичної вихідної та цільової гілок ПЗ. Для недосяжного учасника дотримуйтеся підтримуваної процедури відновлення через консоль. Після commit плануйте валідований даунгрейд окремо.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Що змінюється після виконання install commit?',
        a: 'Цільова версія стає зафіксованим еталоном для відновлення. Попередній образ більше не є очевидною метою для rollback to committed. Зберігайте підтримуваний план даунгрейду та цілісні артефакти.'
      },
      {
        q: 'Чому оновлення стеку може пройти show version, але провалити приймання?',
        a: 'Учасник, що відповідає, може працювати на правильній збірці, тоді як відсутній комутатор, односторонній агрегат або знеструмлена точка доступу порушують роботу сервісу. Зіставляйте очікувані серійні номери, порти та сервісні проби з базовим рівнем.'
      },
      {
        q: 'Які свідчення мають увійти до звіту про пілот у кількох країнах?',
        a: 'Зафіксуйте апаратний варіант, вихідний і цільовий реліз обслуговування, фактичний час переривання, час повторного приєднання, підтвердження роботи застосунків і залишковий запас часу для відкату. Відокремлюйте локальні дефекти кабелювання від повторюваних програмних регресій.'
      }
    ],
    labExercise: {
      title: 'Розділення активації IOS XE та фінального приймання',
      objectives: [
        'Під час вікна обслуговування активний учасник відповідає, але учасник 3 відсутній, а камери на його портах залишаються офлайн.',
        'Очікувані свідчення (змодельовані) · Перед активацією присутній кожен серійний номер і затверджений пакет розміщено на носії. Після активації кожен очікуваний учасник має бути у стані Ready на цільовій версії. Окремий commit має залишити цільову версію активованою і зафіксованою. Окремо перевірте шлях завантаження.'
      ],
      steps: [
        'Проведіть настільне відпрацювання (tabletop) для стеку з трьох учасників. Візьміть 60-хвилинне вікно, 18-хвилинне виміряне відновлення та 7-хвилинний резерв на валідацію. На 31-й хвилині учасник 3 відсутній. Обчисліть останній можливий старт відкату на 35-й хвилині, а потім обмежте діагностику будь-яким більш раннім дедлайном таймера платформи. Вимагайте доказів через OOB, живлення портів доступу, NAC і перевірки застосунків.',
        'До виконання commit, де це підтримується і вузол досяжний, install rollback to committed повертає до останньої зафіксованої інсталяції та може перезавантажити пристрій. Перевірте застосовність для фактичної вихідної та цільової гілок ПЗ. Для недосяжного учасника дотримуйтеся підтримуваної процедури відновлення через консоль. Після commit плануйте валідований даунгрейд окремо.'
      ]
    }
  });

  reg('pl', 'c9300-install-gate', {
    title: 'Oddzielenie aktywacji IOS XE od końcowego odbioru',
    overview: 'Pakiet w trybie install można dodać bez jego uruchamiania. Aktywacja może przerwać usługę i zrestartować stos. Commit zmienia to, które zainstalowane oprogramowanie zostaje zapisane na stałe. Łączenie tych operacji odbiera szansę weryfikacji przed zatwierdzeniem. Sama kopia running-config nie cofnie niezgodnego obrazu.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · przewodnik IOS XE Dublin 17.12.x · fizyczne laboratorium wyłącznie dla zachowania stosu · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przed wykonaniem commit, tam gdzie jest to wspierane i urządzenie jest osiągalne, install rollback to committed wraca do ostatniej zatwierdzonej instalacji i może zrestartować urządzenie. Potwierdź zastosowanie dla faktycznej gałęzi źródłowej i docelowej. Dla nieosiągalnego członka zastosuj wspieraną procedurę odzyskiwania przez konsolę. Po commit zaplanuj osobno zwalidowany downgrade.'
      }
    ],
    architectureDetails: [
      'Zatwierdzony obraz → weryfikacja obrazu i pojemności na każdym członku → add → activate i reload → potwierdzenie usługi oraz pozostałego czasu przywracania → commit lub wycofanie.'
    ],
    cliTitles: [
      'Procedura zakłócająca ruch · wyłącznie odizolowane laboratorium',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Podczas okna serwisowego aktywny członek odpowiada, lecz brakuje członka 3, a kamery na jego portach pozostają offline.',
        causes: [
          'Wstrzymaj zatwierdzenie (commit). Zbierz wyjście konsoli brakującego członka, porównaj zmienną rozruchową, obecność pakietów, zgodność sprzętową i stan dołączania. Odróżnij błąd instalacji od usterki kabla stosu. Sprawdź pozostały timer i budżet czasu na przywrócenie przed poświęceniem czasu na naprawę. Sprawny adres zarządzania to tylko jedna z prób.'
        ],
        resolution: [
          'Przeprowadź ćwiczenie sztabowe (tabletop) dla trzyelementowego stosu. Przyjmij 60-minutowe okno, 18-minutowy zmierzony czas powrotu i 7-minutową rezerwę na walidację. W 31. minucie członek 3 jest nieobecny. Wylicz najpóźniejszy start wycofania na 35. minutę, a następnie ogranicz diagnozę ewentualnym wcześniejszym limitem timera platformy. Wymagaj dowodów OOB, zasilania portów dostępowych, NAC i testów aplikacji.',
          'Oczekiwane dowody (symulowane) · Przed aktywacją obecny jest każdy numer seryjny, a zatwierdzony pakiet jest przygotowany. Po aktywacji każdy oczekiwany członek musi być w stanie Ready w docelowej wersji. Osobny commit powinien pozostawić wersję docelową aktywowaną i zatwierdzoną. Zweryfikuj ścieżkę rozruchową niezależnie.',
          'Przed wykonaniem commit, tam gdzie jest to wspierane i urządzenie jest osiągalne, install rollback to committed wraca do ostatniej zatwierdzonej instalacji i może zrestartować urządzenie. Potwierdź zastosowanie dla faktycznej gałęzi źródłowej i docelowej. Dla nieosiągalnego członka zastosuj wspieraną procedurę odzyskiwania przez konsolę. Po commit zaplanuj osobno zwalidowany downgrade.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Co zmienia się po wykonaniu install commit?',
        a: 'Wersja docelowa staje się zatwierdzonym punktem odniesienia do odzyskiwania. Poprzedni obraz nie jest już oczywistym celem dla rollback to committed. Zachowaj wspierany plan downgrade oraz kompletne artefakty.'
      },
      {
        q: 'Dlaczego aktualizacja stosu może przejść show version, a mimo to nie przejść odbioru?',
        a: 'Odpowiadający członek może działać na właściwej kompilacji, podczas gdy brakujący przełącznik, jednostronny agregat lub pozbawiony zasilania AP wpływają na usługę. Dopasuj oczekiwane numery seryjne, porty i sondy usługowe do stanu bazowego.'
      },
      {
        q: 'Jakie dowody powinny trafić do raportu z pilotażu w wielu krajach?',
        a: 'Zarejestruj wariant sprzętowy, źródłową i docelową wersję serwisową, rzeczywistą przerwę, czas ponownego dołączenia, dowody działania aplikacji oraz pozostały margines czasu na wycofanie zmian. Oddziel lokalne usterki okablowania od powtarzalnych regresji oprogramowania.'
      }
    ],
    labExercise: {
      title: 'Oddzielenie aktywacji IOS XE od końcowego odbioru',
      objectives: [
        'Podczas okna serwisowego aktywny członek odpowiada, lecz brakuje członka 3, a kamery na jego портах pozostają offline.'.replace('портах', 'portach'),
        'Oczekiwane dowody (symulowane) · Przed aktywacją obecny jest każdy numer seryjny, a zatwierdzony pakiet jest przygotowany. Po aktywacji każdy oczekiwany członek musi być w stanie Ready w docelowej wersji. Osobny commit powinien pozostawić wersję docelową aktywowaną i zatwierdzoną. Zweryfikuj ścieżkę rozruchową niezależnie.'
      ],
      steps: [
        'Przeprowadź ćwiczenie sztabowe (tabletop) dla trzyelementowego stosu. Przyjmij 60-minutowe okno, 18-minutowy zmierzony czas powrotu i 7-minutową rezerwę na walidację. W 31. minucie członek 3 jest nieobecny. Wylicz najpóźniejszy start wycofania na 35. minutę, a następnie ogranicz diagnozę ewentualnym wcześniejszym limitem timera platformy. Wymagaj dowodów OOB, zasilania portów dostępowych, NAC i testów aplikacji.',
        'Przed wykonaniem commit, tam gdzie jest to wspierane i urządzenie jest osiągalne, install rollback to committed wraca do ostatniej zatwierdzonej instalacji i może zrestartować urządzenie. Potwierdź zastosowanie dla faktycznej gałęzi źródłowej i docelowej. Dla nieosiągalnego członka zastosuj wspieraną procedurę odzyskiwania przez konsolę. Po commit zaplanuj osobno zwalidowany downgrade.'
      ]
    }
  });

  // =========================================================================
  // 17. c9300-next-boot
  // =========================================================================
  reg('uk', 'c9300-next-boot', {
    title: 'Виявлення застарілої цілі завантаження перед наступним циклом живлення',
    overview: 'Поточна запущена версія та ціль наступного завантаження — це різні спостереження. Конвертована інсталяція може виглядати справною, доки наступне перезавантаження не пошлеться на видалений файл .bin, відсутній файл підготовки або ручний режим завантаження (manual boot).',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · посібник IOS XE Dublin 17.12.x · фізична лабораторія лише для поведінки стеку · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Якщо перевірки до перезавантаження не пройдено, відновіть зафіксовані налаштування завантаження та перевірте цільовий збережений стан. Не видаляйте останній робочий набір пакетів під час первинної діагностики.'
      }
    ],
    architectureDetails: [
      'Змінна завантаження → packages.conf у локальній flash → пов’язаний набір пакетів → запуск IOS XE → приєднання до стеку. Перевіряйте ланцюг на кожному учаснику.'
    ],
    cliTitles: [
      'Аварійний/деструктивний сценарій · лише ізольована лабораторія',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Перевірка після оновлення виявляє, що новий образ працює, але наступне завантаження все ще посилається на старіший файл .bin.',
        causes: [
          'Перед редагуванням перевірте поточний режим install проти bundle. Порівняйте поточні значення завантаження та значення на наступне перезавантаження, збережену конфігурацію й сховище учасників. Не лагодьте систему в режимі bundle, просто вказуючи на неперевірений файл підготовки.'
        ],
        resolution: [
          'Створіть робочий лист для двох учасників. Учасник 1 має повний встановлений набір і коректну ціль. Учаснику 2 бракує пакета, на який є посилання. Визначте, яке спостереження має заблокувати перезавантаження. Відпрацюйте виправлене налаштування наступного завантаження лише на повністю укомплектованому ліцензованому лабораторному комутаторі.',
          'Очікувані свідчення (змодельовані) · Наступне перезавантаження вказує на flash:packages.conf, а ручне завантаження (manual boot) вимкнено. flash-2: стосується лише стеку з таким учасником. Перевірте наявність усіх потрібних пакетів на відповідному локальному носії.',
          'Якщо перевірки до перезавантаження не пройдено, відновіть зафіксовані налаштування завантаження та перевірте цільовий збережений стан. Не видаляйте останній робочий набір пакетів під час первинної діагностики.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому варто відкласти очищення, навіть коли місця на flash обмаль?',
        a: 'Видалення неактивних пакетів може знищити варіанти відновлення. Чітко визначте, що належить до активного та резервного наборів, збережіть затверджені образи поза пристроєм і дотримуйтеся процедури очищення для конкретного релізу.'
      },
      {
        q: 'Чи доводить коректне ім’я файлу packages.conf можливість завантаження?',
        a: 'Ні. Перевірте файли, на які він посилається, цілісність пакетів, локальну наявність на учасниках та сумісність із платформою. Лише список файлів дає тільки один шар свідчень.'
      }
    ],
    labExercise: {
      title: 'Виявлення застарілої цілі завантаження перед наступним циклом живлення',
      objectives: [
        'Перевірка після оновлення виявляє, що новий образ працює, але наступне завантаження все ще посилається на старіший файл .bin.',
        'Очікувані свідчення (змодельовані) · Наступне перезавантаження вказує на flash:packages.conf, а ручне завантаження (manual boot) вимкнено. flash-2: стосується лише стеку з таким учасником. Перевірте наявність усіх потрібних пакетів на відповідному локальному носії.'
      ],
      steps: [
        'Створіть робочий лист для двох учасників. Учасник 1 має повний встановлений набір і коректну ціль. Учаснику 2 бракує пакета, на який є посилання. Визначте, яке спостереження має заблокувати перезавантаження. Відпрацюйте виправлене налаштування наступного завантаження лише на повністю укомплектованому ліцензованому лабораторному комутаторі.',
        'Якщо перевірки до перезавантаження не пройдено, відновіть зафіксовані налаштування завантаження та перевірте цільовий збережений стан. Не видаляйте останній робочий набір пакетів під час первинної діагностики.'
      ]
    }
  });

  reg('pl', 'c9300-next-boot', {
    title: 'Wykrywanie nieaktualnego celu rozruchu przed kolejnym cyklem zasilania',
    overview: 'Uruchomiona wersja oraz cel kolejnego rozruchu to dwie różne obserwacje. Skonwertowana instalacja może wyglądać zdrowo aż do następnego restartu, który odwoła się do usuniętego pliku .bin, brakującego pliku provisioningowego lub trybu manual boot.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · przewodnik IOS XE Dublin 17.12.x · fizyczne laboratorium wyłącznie dla zachowania stosu · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Jeśli kontrole przed restartem zakończą się niepowodzeniem, przywróć zapisane ustawienia rozruchowe i zweryfikuj docelowy stan zapisany. Nie usuwaj ostatniego działającego zestawu pakietów podczas triażu.'
      }
    ],
    architectureDetails: [
      'Zmienna boot → packages.conf w lokalnej pamięci flash → powiązany zestaw pakietów → start IOS XE → dołączenie do stosu. Sprawdzaj łańcuch na każdym członku.'
    ],
    cliTitles: [
      'Procedura zakłócająca ruch · wyłącznie odizolowane laboratorium',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Przegląd po aktualizacji wykazuje działanie nowego obrazu, ale następny rozruch nadal wskazuje starszy plik .bin.',
        causes: [
          'Przed edycją sprawdź bieżący tryb install względem bundle. Porównaj bieżące wartości boot i wartości kolejnego restartu, zapisaną konfigurację oraz pamięć masową członków. Nie naprawiaj systemu w trybie bundle poprzez wskazanie niezweryfikowanego pliku provisioningowego.'
        ],
        resolution: [
          'Utwórz arkusz dla dwóch członków. Członek 1 ma kompletny zainstalowany zestaw i prawidłowy cel. Członkowi 2 brakuje wskazanego pakietu. Ustal, która obserwacja musi zablokować restart. Przećwicz skorygowane ustawienie kolejnego rozruchu wyłącznie na kompletnym, licencjonowanym przełączniku laboratoryjnym.',
          'Oczekiwane dowody (symulowane) · Następny restart wskazuje na flash:packages.conf, a tryb manual boot jest wyłączony. flash-2: dotyczy wyłącznie stosu z takim członkiem. Zweryfikuj, czy wszystkie wskazane pakiety istnieją w odpowiedniej pamięci lokalnej.',
          'Jeśli kontrole przed restartem zakończą się niepowodzeniem, przywróć zapisane ustawienia rozruchowe i zweryfikuj docelowy stan zapisany. Nie usuwaj ostatniego działającego zestawu pakietów podczas triażu.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego warto odłożyć czyszczenie, nawet gdy w pamięci flash brakuje miejsca?',
        a: 'Usunięcie nieaktywnych pakietów może pozbawić możliwości odzyskiwania. Ustal dokładnie, co należy do zestawu aktywnego i zapasowego, zachowaj zatwierdzone obrazy poza urządzeniem i przestrzegaj procedury czyszczenia właściwej dla danej wersji.'
      },
      {
        q: 'Czy prawidłowa nazwa pliku packages.conf dowodzi możliwości rozruchu?',
        a: 'Nie. Zweryfikuj wskazane pliki, integralność pakietów, lokalną dostępność na członkach oraz zgodność platformy. Sama lista plików daje tylko jedną warstwę dowodów.'
      }
    ],
    labExercise: {
      title: 'Wykrywanie nieaktualnego celu rozruchu przed kolejnym cyklem zasilania',
      objectives: [
        'Przegląd po aktualizacji wykazuje działanie nowego obrazu, ale następny rozruch nadal wskazuje starszy plik .bin.',
        'Oczekiwane dowody (symulowane) · Następny restart wskazuje na flash:packages.conf, a tryb manual boot jest wyłączony. flash-2: dotyczy wyłącznie stosu z takim członkiem. Zweryfikuj, czy wszystkie wskazane pakiety istnieją w odpowiedniej pamięci lokalnej.'
      ],
      steps: [
        'Utwórz arkusz dla dwóch członków. Członek 1 ma kompletny zainstalowany zestaw i prawidłowy cel. Członkowi 2 brakuje wskazanego pakietu. Ustal, która obserwacja musi zablokować restart. Przećwicz skorygowane ustawienie kolejnego rozruchu wyłącznie na kompletnym, licencjonowanym przełączniku laboratoryjnym.',
        'Jeśli kontrole przed restartem zakończą się niepowodzeniem, przywróć zapisane ustawienia rozruchowe i zweryfikuj docelowy stan zapisany. Nie usuwaj ostatniego działającego zestawu pakietów podczas triażu.'
      ]
    }
  });

  // =========================================================================
  // 18. c9300-member-preflight
  // =========================================================================
  reg('uk', 'c9300-member-preflight', {
    title: 'Попередня кваліфікація заміни для стеку з розбіжністю версій',
    overview: 'Резервний комутатор може мати сумісну щільність портів на передній панелі, але інший режим підготовки ПЗ, підтримку функцій або сімейство стекування. Підготовлений запис учасника також може зберігатися в конфігурації без фізичного комутатора. Розглядайте очікуваний інвентар як незалежне джерело приймання.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · посібник IOS XE Dublin 17.12.x · фізична лабораторія лише для поведінки стеку · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Зупиніть спробу приєднання при непередбачуваній поведінці стеку. Дотримуйтеся процедури платформи з вимкненим живленням учасників під час фізичного додавання або вилучення. Відновіть перевірену початкову топологію та порівняйте ролі active і standby перед повторною спробою.'
      }
    ],
    architectureDetails: [
      'Консоль резервного пристрою → визначення PID і режиму ПЗ → узгодження з лабораторним стеком → кабелювання зі знятим живленням за затвердженою процедурою → завантаження → перевірка ролі, номера учасника та карти портів.'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Після заміни колишній номер учасника присутній у конфігурації, але жоден кінцевий пристрій на резервному комутаторі не досяжний.',
        causes: [
          'Порівняйте підготовлений запис (provisioned) із фактичним інвентарем і виводом консолі. Розбіжність версій вимагає підтримуваного шляху узгодження ПЗ. Перевірте режим install і право на автоматичне оновлення, замість того щоб припускати, що воно спрацює. Якщо учасник у стані Ready під іншим номером, перевірте належність конфігурації інтерфейсів перед перенесенням кабелів.'
        ],
        resolution: [
          'Використайте робочий лист для розрізнення випадків: відсутній, несумісний та хибний номер. Для кожного запишіть одне вирішальне спостереження і відповідального за виправлення. На від’єднаному стенді перевірте затверджений резерв і прив’яжіть один тестовий порт перед видачею повної схеми патчингу.',
          'Очікувані свідчення (змодельовані) · Рівно один фізичний LAB-NEW в очікуваному слоті 3, сумісний реліз, стан Ready і взаємні сусіди по стеку. Самого лише підготовленого запису для цього тесту недостатньо.',
          'Зупиніть спробу приєднання при непередбачуваній поведінці стеку. Дотримуйтеся процедури платформи з вимкненим живленням учасників під час фізичного додавання або вилучення. Відновіть перевірену початкову топологію та порівняйте ролі active і standby перед повторною спробою.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому заміна у стані Ready все ще може бути небезпечною для підключення?',
        a: 'Слот і успадкована конфігурація інтерфейсів можуть бути хибними. Перевірте access VLAN, voice VLAN, автентифікацію, PoE та роль аплінка відповідно до старої карти портів.'
      },
      {
        q: 'Що має зберігати центральний реєстр резервного обладнання (spare inventory)?',
        a: 'Фіксуйте точну модель, серійний номер, модуль аплінка, сумісність кабелів стеку, збірку ПЗ, режим install та останнє перевірене завантаження. Ведіть облік сумісних груп майданчиків і незалежного консольного доступу.'
      }
    ],
    labExercise: {
      title: 'Попередня кваліфікація заміни для стеку з розбіжністю версій',
      objectives: [
        'Після заміни колишній номер учасника присутній у конфігурації, але жоден кінцевий пристрій на резервному комутаторі не досяжний.',
        'Очікувані свідчення (змодельовані) · Рівно один фізичний LAB-NEW в очікуваному слоті 3, сумісний реліз, стан Ready і взаємні сусіди по стеку. Самого лише підготовленого запису для цього тесту недостатньо.'
      ],
      steps: [
        'Використайте робочий лист для розрізнення випадків: відсутній, несумісний та хибний номер. Для кожного запишіть одне вирішальне спостереження і відповідального за виправлення. На від’єднаному стенді перевірте затверджений резерв і прив’яжіть один тестовий порт перед видачею повної схеми патчингу.',
        'Зупиніть спробу приєднання при непередбачуваній поведінці стеку. Дотримуйтеся процедури платформи з вимкненим живленням учасників під час фізичного додавання або вилучення. Відновіть перевірену початкову топологію та порівняйте ролі active і standby перед повторною спробою.'
      ]
    }
  });

  reg('pl', 'c9300-member-preflight', {
    title: 'Wstępna kwalifikacja zamiennika dla stosu z niezgodnością wersji',
    overview: 'Zapasowy przełącznik może mieć zgodną gęstość portów na panelu przednim, ale inny tryb udostępniania oprogramowania, wsparcie funkcji lub rodzinę stosowania. Zaprovisionowany wpis członka może również przetrwać bez fizycznego przełącznika. Traktuj oczekiwany inwentarz jako niezależne źródło odbioru.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · przewodnik IOS XE Dublin 17.12.x · fizyczne laboratorium wyłącznie dla zachowania stosu · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przerwij próbę dołączenia w razie nieoczekiwanego zachowania stosu. Postępuj zgodnie z procedurą platformy przy wyłączonym zasilaniu członków podczas fizycznego dodawania lub usuwania. Przywróć zweryfikowaną pierwotną topologię i porównaj role active oraz standby przed ponowną próbą.'
      }
    ],
    architectureDetails: [
      'Konsola zapasowa → identyfikacja PID i trybu oprogramowania → uzgodnienie ze stosem laboratoryjnym → okablowanie bez zasilania zgodnie z zatwierdzoną procedurą → rozruch → weryfikacja roli, numeru członka i mapowania portów.'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Po wymianie dawny numer członka widnieje w konfiguracji, ale żaden punkt końcowy na zapasowym urządzeniu nie jest osiągalny.',
        causes: [
          'Porównaj zapisany wpis (provisioned) z rzeczywistym inwentarzem i konsolą. Niezgodność wersji wymaga wspieranej ścieżki uzgodnienia oprogramowania. Sprawdź tryb install oraz kwalifikowalność do automatycznej aktualizacji zamiast zakładać, że zadziała. Jeśli członek jest w stanie Ready pod innym numerem, zweryfikuj własność konfiguracji interfejsów przed przepięciem kabli.'
        ],
        resolution: [
          'Użyj arkusza do rozróżnienia przypadków: brakujący, niezgodny oraz błędny numer. Dla każdego zapisz jedną rozstrzygającą obserwację i właściciela działania naprawczego. Na odłączonym stanowisku zweryfikuj zatwierdzony zapas i zmapuj jeden port testowy przed zwolnieniem pełnego harmonogramu krosowania.',
          'Oczekiwane dowody (symulowane) · Dokładnie jeden fizyczny LAB-NEW w oczekiwanym slocie 3, zgodna wersja, stan Ready i wzajemni sąsiedzi stosu. Sam wpis provisioned nie zalicza tego testu.',
          'Przerwij próbę dołączenia w razie nieoczekiwanego zachowania stosu. Postępuj zgodnie z procedurą platformy przy wyłączonym zasilaniu członków podczas fizycznego dodawania lub usuwania. Przywróć zweryfikowaną pierwotną topologię i porównaj role active oraz standby przed ponowną próbą.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego zamiennik w stanie Ready nadal może być niebezpieczny do podłączenia?',
        a: 'Slot oraz odziedziczona konfiguracja interfejsów mogą być błędne. Zweryfikuj access VLAN, voice VLAN, uwierzytelnianie, PoE i rolę łącza nadrzędnego względem starej mapy portów.'
      },
      {
        q: 'Co musi przechowywać centralny magazyn części zamiennych?',
        a: 'Zapisuj dokładny model, numer seryjny, moduł uplink, zgodność kabli stosu, kompilację oprogramowania, tryb install oraz ostatni zwalidowany rozruch. Prowadź ewidencję zgodnych grup lokalizacji i niezależnego dostępu konsolowego.'
      }
    ],
    labExercise: {
      title: 'Wstępna kwalifikacja zamiennika dla stosu z niezgodnością wersji',
      objectives: [
        'Po wymianie dawny numer członka widnieje w konfiguracji, ale żaden punkt końcowy na zapasowym urządzeniu nie jest osiągalny.',
        'Oczekiwane dowody (symulowane) · Dokładnie jeden fizyczny LAB-NEW w oczekiwanym slocie 3, zgodna wersja, stan Ready i wzajemni sąsiedzi stosu. Sam wpis provisioned nie zalicza tego testu.'
      ],
      steps: [
        'Użyj arkusza do rozróżnienia przypadków: brakujący, niezgodny oraz błędny numer. Dla każdego zapisz jedną rozstrzygającą obserwację i właściciela działania naprawczego. Na odłączonym stanowisku zweryfikuj zatwierdzony zapas i zmapuj jeden port testowy przed zwolnieniem pełnego harmonogramu krosowania.',
        'Przerwij próbę dołączenia w razie nieoczekiwanego zachowania stosu. Postępuj zgodnie z procedurą platformy przy wyłączonym zasilaniu członków podczas fizycznego dodawania lub usuwania. Przywróć zweryfikowaną pierwotną topologię i porównaj role active oraz standby przed ponowną próbą.'
      ]
    }
  });

  // =========================================================================
  // 19. c9300-ring-change
  // =========================================================================
  reg('uk', 'c9300-ring-change', {
    title: 'Прогнозування розщеплення під час втручання в кабелі StackWise',
    overview: 'Граф Ethernet-аплінків та граф міжз’єднань стеку незалежні. Учасник стеку може мати справний аплінк, тоді як його єдиний шлях усередині стеку залежить саме від кабелю, запланованого на обслуговування.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-15',
        detail: 'Catalyst 9300 · посібник IOS XE Dublin 17.12.x · фізична лабораторія лише для поведінки стеку · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відкладіть друге втручання. Відновіть початкове розірване сусідство за підтримуваною фізичною процедурою та перевірте цілісність повного кільця перед погодженням подальших робіт.'
      }
    ],
    architectureDetails: [
      'M1 — M2 — M3 — M4 — M1. Наявний дефект між M4 та M1 залишає ланцюг. Новий розрив між M2 та M3 відокремлює перших двох учасників від останніх двох.'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Усі учасники перебувають у стані Ready, тому виїзна бригада просить негайного дозволу на заміну другого підозрілого кабелю стеку.',
        causes: [
          'Порівняйте взаємних сусідів, наявність кабелів, стан лінків, синхронізацію та зафіксовані лічильники змін. Спроєктуйте розташування active і standby на прогнозовані фрагменти. Визначте, які порти доступу та учасники аплінків залишаться відрізаними. Ніколи навмисно не відтворюйте розщеплення на промисловому обладнанні.'
        ],
        resolution: [
          'Використайте стенд із чотирьох вузлів і по черзі викреслюйте кожен кабель. Перерахуйте зв’язні компоненти при досі вимкненому лінку M1–M4 та після його відновлення. Порівняйте з окремою схемою аплінків. Поясніть, чому два аплінки не зберігають зв’язність керування стеком.',
          'Очікувані свідчення (змодельовані) · Зафіксований граф має єдиний решту шлях через M2–M3. Вилучення цього кабелю розщеплює стек. Після відновлення початкового кільця видалення одного лінка залишає зв’язний ланцюг.',
          'Відкладіть друге втручання. Відновіть початкове розірване сусідство за підтримуваною фізичною процедурою та перевірте цілісність повного кільця перед погодженням подальших робіт.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи можуть два справні зовнішні лінки захистити розщеплений стек?',
        a: 'Вони передають Ethernet-трафік і не замінюють пропрієтарне міжз’єднання стеку. Розщеплення може порушити логічну ідентичність і координацію, навіть якщо обидві оптичні лінії мають несучу.'
      },
      {
        q: 'Що слід вимагати після повторного підключення кабелів окрім зелених індикаторів?',
        a: 'Зафіксуйте повну карту сусідів, стабільні лічильники змін стану лінків, очікувану пропускну здатність кільця та ролі. Перевірте учасників LACP, кінцеві пристрої PoE та новий трафік користувачів відносно базового рівня.'
      }
    ],
    labExercise: {
      title: 'Прогнозування розщеплення під час втручання в кабелі StackWise',
      objectives: [
        'Усі учасники перебувають у стані Ready, тому виїзна бригада просить негайного дозволу на заміну другого підозрілого кабелю стеку.',
        'Очікувані свідчення (змодельовані) · Зафіксований граф має єдиний решту шлях через M2–M3. Вилучення цього кабелю розщеплює стек. Після відновлення початкового кільця видалення одного лінка залишає зв’язний ланцюг.'
      ],
      steps: [
        'Використайте стенд із чотирьох вузлів і по черзі викреслюйте кожен кабель. Перерахуйте зв’язні компоненти при досі вимкненому лінку M1–M4 та після його відновлення. Порівняйте з окремою схемою аплінків. Поясніть, чому два аплінки не зберігають зв’язність керування стеком.',
        'Відкладіть друге втручання. Відновіть початкове розірване сусідство за підтримуваною фізичною процедурою та перевірте цілісність повного кільця перед погодженням подальших робіт.'
      ]
    }
  });

  reg('pl', 'c9300-ring-change', {
    title: 'Przewidywanie podziału podczas prac przy kablach StackWise',
    overview: 'Graf łączy nadrzędnych Ethernet oraz graf połączeń stosu są niezależne. Członek stosu może mieć działające łącze nadrzędne, podczas gdy jego jedyna ścieżka wewnątrz stosu zależy dokładnie od kabla zaplanowanego do prac serwisowych.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-15',
        detail: 'Catalyst 9300 · przewodnik IOS XE Dublin 17.12.x · fizyczne laboratorium wyłącznie dla zachowania stosu · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Odłóż drugą interwencję. Przywróć pierwotnie przerwaną przyległość zgodnie ze wspieraną procedurą fizyczną i zweryfikuj cały pierścień przed zatwierdzeniem dalszych prac.'
      }
    ],
    architectureDetails: [
      'M1 — M2 — M3 — M4 — M1. Istniejąca usterka między M4 a M1 pozostawia łańcuch. Nowe przerwanie między M2 a M3 oddziela dwóch pierwszych członków od dwóch ostatnich.'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Wszyscy członkowie są w stanie Ready, więc zespół terenowy prosi o natychmiastową zgodę na wymianę drugiego podejrzanego kabla stosu.',
        causes: [
          'Porównaj wzajemnych sąsiadów, obecność kabli, stan łączy, synchronizację oraz zaobserwowane liczniki zmian. Odwzoruj położenie active i standby na przewidywane fragmenty. Ustal, które porty dostępowe i członkowie łączy nadrzędnych zostaną odcięci. Nigdy celowo nie odtwarzaj podziału na sprzęcie produkcyjnym.'
        ],
        resolution: [
          'Użyj czterowęzłowej makiety i wykreślaj kolejno każdy kabel. Przelicz składowe przy nadal przerwanym M1–M4 oraz po jego przywróceniu. Porównaj z niezależnym schematem łączy nadrzędnych. Wyjaśnij, dlaczego dwa łącza nadrzędne nie podtrzymują łączności sterowania stosem.',
          'Oczekiwane dowody (symulowane) · Zarejestrowany graf ma jedną pozostałą ścieżkę przez M2–M3. Odłączenie tego kabla dzieli stos. Po przywróceniu pierwotnego pierścienia usunięcie pojedynczego łącza pozostawia spójny łańcuch.',
          'Odłóż drugą interwję. Przywróć pierwotnie przerwaną przyległość zgodnie ze wspieraną procedurą fizyczną i zweryfikuj cały pierścień przed zatwierdzeniem dalszych prac.'.replace('interwję', 'interwencję')
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy dwa sprawne łącza nadrzędne mogą ochronić podzielony stos?',
        a: 'Przenoszą one ruch Ethernet i nie zastępują własnościowego połączenia stosu. Podział może zakłócić logiczną tożsamość i koordynację, nawet jeśli oba moduły optyczne mają nośną.'
      },
      {
        q: 'Czego wymagałbyś po ponownym okablowaniu poza zielonymi diodami LED?',
        a: 'Zarejestruj pełną mapę sąsiadów, stabilne liczniki zmian łącza, oczekiwaną przepustowość pierścienia oraz role. Zweryfikuj członków LACP, urządzenia PoE oraz świeży ruch użytkowników względem stanu bazowego.'
      }
    ],
    labExercise: {
      title: 'Przewidywanie podziału podczas prac przy kablach StackWise',
      objectives: [
        'Wszyscy członkowie są w stanie Ready, więc zespół terenowy prosi o natychmiastową zgodę na wymianę drugiego podejrzanego kabla stosu.',
        'Oczekiwane dowody (symulowane) · Zarejestrowany graf ma jedną pozostałą ścieżkę przez M2–M3. Odłączenie tego kabla dzieli stos. Po przywróceniu pierwotnego pierścienia usunięcie pojedynczego łącza pozostawia spójny łańcuch.'
      ],
      steps: [
        'Użyj czterowęzłowej makiety i wykreślaj kolejno każdy kabel. Przelicz składowe przy nadal przerwanym M1–M4 oraz po jego przywróceniu. Porównaj z niezależnym schematem łączy nadrzędnych. Wyjaśnij, dlaczego dwa łącza nadrzędne nie podtrzymują łączności sterowania stosem.',
        'Odłóż drugą interwencję. Przywróć pierwotnie przerwaną przyległość zgodnie ze wspieraną procedurą fizyczną i zweryfikuj cały pierścień przed zatwierdzeniem dalszych prac.'
      ]
    }
  });

  // =========================================================================
  // 20. xe-eigrp-dual
  // =========================================================================
  reg('uk', 'xe-eigrp-dual', {
    title: 'EIGRP DUAL • Прогнозування локальної зміни successor',
    overview: 'Резервний шлях може мати гіршу загальну метрику, але водночас відповідати умові відсутності петель. Порівнюйте reported distance сусіда з локальною feasible distance, а не лише з його загальною вартістю. Feasible distance є історичною величиною протягом поточного пасивного періоду та може відрізнятися від поточної найкращої метрики.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'IOS XE класичний IPv4 EIGRP • лабораторія з однією AS · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Підключіть назад R2 та відновіть зафіксовані значення delay. Підтвердіть стабільність сусідів і цільовий запис у пасивній таблиці топології.'
      }
    ],
    architectureDetails: [
      'R1 → R2 або R3 → спільна мережа призначення 10.71.0.0/24'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія',
      'Офлайн Python · Змініть історичну feasible distance без зміни поточної загальної відстані. Перевірте межу рівності.'
    ],
    troubleshooting: [
      {
        symptom: 'Обидва сусіди оголошують мережу призначення. Після втрати R2 префікс ненадовго переходить у стан active замість миттєвого переходу на R3.',
        causes: [
          'Проаналізуйте топологію до збою, включно з не-feasible шляхами. Порівняйте reported distance із зафіксованим порогом досяжності (feasibility). Якщо feasible successor відсутній, DUAL мусить узгодити новий результат через запити (queries).'
        ],
        resolution: [
          'На трьох ліцензованих лабораторних маршрутизаторах IOS XE використайте окремі лінки до R1 та спільну тестову підмережу за R2 і R3. Змінюйте delay на вихідному інтерфейсі замість фізичної швидкості. Зафіксуйте обидві пари метрик перед від’єднанням лише R1–R2. Порівняйте час перемикання і стан маршруту з арифметичним стендом.',
          'Очікувані свідчення (змодельовані) · Для ілюстративних значень (total/reported) R2 (100/70), R3 (130/90) та feasible distance 100 маршрут R3 задовольняє 90 < 100. Значення reported distance рівно 100 не проходить умову.',
          'Підключіть назад R2 та відновіть зафіксовані значення delay. Підтвердіть стабільність сусідів і цільовий запис у пасивній таблиці топології.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи робить параметр variance кожну альтернативу придатною?',
        a: 'Ні. Нерівнозначний шлях має відповідати умові досяжності (feasibility) та налаштованим обмеженням variance і кількості шляхів. Підвищення variance не може сертифікувати потенційно петльовий маршрут.'
      },
      {
        q: 'Чи означає стан Active справний шлях пересилання?',
        a: 'Він позначає незавершене дифузне обчислення (diffusing computation). Стабільні напрямки зазвичай відображаються як Passive, навіть коли передають трафік.'
      }
    ],
    labExercise: {
      title: 'EIGRP DUAL • Прогнозування локальної зміни successor',
      objectives: [
        'Обидва сусіди оголошують мережу призначення. Після втрати R2 префікс ненадовго переходить у стан active замість миттєвого переходу на R3.',
        'Очікувані свідчення (змодельовані) · Для ілюстративних значень (total/reported) R2 (100/70), R3 (130/90) та feasible distance 100 маршрут R3 задовольняє 90 < 100. Значення reported distance рівно 100 не проходить умову.'
      ],
      steps: [
        'На трьох ліцензованих лабораторних маршрутизаторах IOS XE використайте окремі лінки до R1 та спільну тестову підмережу за R2 і R3. Змінюйте delay на вихідному інтерфейсі замість фізичної швидкості. Зафіксуйте обидві пари метрик перед від’єднанням лише R1–R2. Порівняйте час перемикання і стан маршруту з арифметичним стендом.',
        "Додаткова офлайн-вправа · Змініть історичну feasible distance без зміни поточної загальної відстані. Перевірте межу рівності. Запустіть python feasibility.py у тимчасовому каталозі. Порівняйте stdout із наведеною нижче моделлю, а потім відновіть завантажений приклад. Пристрій або обліковий запис не потрібні.\n[(130, 'R3')]\n[]\n[(115, 'R4'), (130, 'R3')]",
        'Підключіть назад R2 та відновіть зафіксовані значення delay. Підтвердіть стабільність сусідів і цільовий запис у пасивній таблиці топології.'
      ]
    }
  });

  reg('pl', 'xe-eigrp-dual', {
    title: 'EIGRP DUAL • Przewidywanie lokalnej zmiany successor',
    overview: 'Ścieżka zapasowa może mieć gorszą metrykę całkowitą, a jednocześnie spełniać warunek braku pętli. Porównuj reported distance sąsiada z lokalnym feasible distance, a nie tylko z kosztem całkowitym. Feasible distance jest wartością historyczną w bieżącym okresie pasywnym i może różnić się od aktualnej najlepszej metryki.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'IOS XE klasyczny IPv4 EIGRP • laboratorium z jednym AS · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Podłącz ponownie R2 i przywróć zapisane ustawienia delay. Potwierdź stabilność sąsiadów oraz zamierzony wpis pasywnej tabeli topologii.'
      }
    ],
    architectureDetails: [
      'R1 → R2 lub R3 → wspólny cel 10.71.0.0/24'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium',
      'Offline Python · Zmień historyczne feasible distance bez zmiany bieżącego dystansu całkowitego. Przetestuj granicę równości.'
    ],
    troubleshooting: [
      {
        symptom: 'Obaj sąsiedzi rozgłaszają cel. Po utracie R2 prefiks na krótko przechodzi w stan active zamiast natychmiast użyć R3.',
        causes: [
          'Przeanalizuj topologię sprzed awarii, w tym ścieżki niespełniające warunku wykonalności (non-feasible). Porównaj reported distance z zapisanym progiem wykonalności. Jeśli nie istnieje feasible successor, DUAL musi skoordynować nowy wynik za pomocą zapytań (queries).'
        ],
        resolution: [
          'Na trzech licencjonowanych routerach laboratoryjnych IOS XE użyj osobnych łączy do R1 oraz wspólnej podsieci testowej za R2 i R3. Zmieniaj delay interfejsu podrzędnego zamiast prędkości fizycznej. Zapisz obie pary metryk przed odłączeniem wyłącznie łącza R1–R2. Porównaj czas przełączenia i stan trasy z makietą arytmetyczną.',
          'Oczekiwane dowody (symulowane) · Dla przykładowych wartości (total/reported) R2 (100/70), R3 (130/90) i feasible distance 100, R3 spełnia 90 < 100. Reported distance równe dokładnie 100 nie przechodzi warunku.',
          'Podłącz ponownie R2 i przywróć zapisane ustawienia delay. Potwierdź stabilność sąsiadów oraz zamierzony wpis pasywnej tabeli topologii.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy parametr variance kwalifikuje każdą ścieżkę alternatywną?',
        a: 'Nie. Ścieżka o nierównym koszcie musi spełniać warunek wykonalności (feasibility) oraz skonfigurowane limity variance i liczby ścieżek. Podniesienie variance nie zatwierdzi trasy mogącej tworzyć pętlę.'
      },
      {
        q: 'Czy stan Active oznacza sprawną ścieżkę przekazywania?',
        a: 'Oznacza trwające rozproszone obliczenie (diffusing computation). Stabilne cele zazwyczaj widnieją jako Passive, nawet gdy przenoszą ruch.'
      }
    ],
    labExercise: {
      title: 'EIGRP DUAL • Przewidywanie lokalnej zmiany successor',
      objectives: [
        'Obaj sąsiedzi rozgłaszają cel. Po utracie R2 prefiks na krótko przechodzi w stan active zamiast natychmiast użyć R3.',
        'Oczekiwane dowody (symulowane) · Dla przykładowych wartości (total/reported) R2 (100/70), R3 (130/90) i feasible distance 100, R3 spełnia 90 < 100. Reported distance równe dokładnie 100 nie przechodzi warunku.'
      ],
      steps: [
        'Na trzech licencjonowanych routerach laboratoryjnych IOS XE użyj osobnych łączy do R1 oraz wspólnej podsieci testowej za R2 i R3. Zmieniaj delay interfejsu podrzędnego zamiast prędkości fizycznej. Zapisz obie pary metryk przed odłączeniem wyłącznie łącza R1–R2. Porównaj czas przełączenia i stan trasy z makietą arytmetyczną.',
        "Opcjonalne ćwiczenie offline · Zmień historyczne feasible distance bez zmiany bieżącego dystansu całkowitego. Przetestuj granicę równości. Uruchom python feasibility.py w katalogu roboczym. Porównaj stdout z poniższym modelem, a następnie przywróć pobrany przykład. Urządzenie ani konto nie są wymagane.\n[(130, 'R3')]\n[]\n[(115, 'R4'), (130, 'R3')]",
        'Podłącz ponownie R2 i przywróć zapisane ustawienia delay. Potwierdź stabilność sąsiadów oraz zamierzony wpis pasywnej tabeli topologii.'
      ]
    }
  });

  // =========================================================================
  // 21. xe-stub-boundary
  // =========================================================================
  reg('uk', 'xe-stub-boundary', {
    title: 'EIGRP stub • Обмеження запитів до філії без приховування транзитного майданчика',
    overview: 'Сусід, що отримує ознаку stub, не надсилає такому маршрутизатору запити (route queries). Також роль stub визначає, які маршрути маршрутизатор оголошує. Застосування цієї ролі до майданчика, що забезпечує резервний транзит, може видалити саме той шлях відновлення, на який розраховував архітектор.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'IOS XE класичний EIGRP • функція stub routing · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть ізольовану базу та видаліть D. Повторно перевірте класи оголошень у напрямку хаба перед розглядом зміни ролі на інших об’єктах.'
      }
    ],
    architectureDetails: [
      'Хаб H → філія S → LAN філії 10.72.0.0/24 | опційний нижчий маршрутизатор D',
      'Класифікуйте мережу з 30 майданчиків за зобов’язаннями транзиту. Покажіть, як перехід майданчика з ролі кінцевого вузла (leaf) у роль регіонального хаба відновлення змінює дозволені запити та дизайн оголошень.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Нещодавно переведений у stub маршрутизатор досі оголошує свій користувацький LAN. Префікс нижчого складу зникає з хаба.',
        causes: [
          'Перевірте, чи є маршрут складу вивченим, статичним, підключеним або сумаризованим. Порівняйте класи оголошень stub та дані на хабі. Визначте будь-яку навмисну залежність нижчих вузлів перед вибором зміни.'
        ],
        resolution: [
          'Побудуйте H і S, перевірте ознаку stub на H та пропінгуйте хост у LAN. Приєднайте D через інший непасивний тестовий лінк і оголосіть 10.72.8.0/24. Порівняйте S та H. У збереженому тестовому клоні приберіть обмеження stub і підтвердіть появу нижчого префікса. Зафіксуйте переривання сусідства.',
          'Очікувані свідчення (змодельовані) · Хаб вивчає підключену LAN майданчика. Окремий внутрішній маршрут EIGRP, вивчений від D, не входить до оголошень connected та summary у цій моделі.',
          'Відновіть ізольовану базу та видаліть D. Повторно перевірте класи оголошень у напрямку хаба перед розглядом зміни ролі на інших об’єктах.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи може сумарний маршрут приховати відмову нижчої підмережі?',
        a: 'Так. Уцілілий учасник може підтримувати активність узагальнюючого оголошення. Моніторте критичні компоненти та перевіряйте обробку discard-маршрутів на наявність «дірок».'
      },
      {
        q: 'Чому не вмикати stub на кожному малому майданчику?',
        a: 'Визначальним критерієм є роль у пересиланні трафіку. Малий транзитний майданчик із подвійним підключенням усе одно може бути зобов’язаним поширювати вивчені маршрути для відмовостійкості.'
      }
    ],
    labExercise: {
      title: 'EIGRP stub • Обмеження запитів до філії без приховування транзитного майданчика',
      objectives: [
        'Нещодавно переведений у stub маршрутизатор досі оголошує свій користувацький LAN. Префікс нижчого складу зникає з хаба.',
        'Очікувані свідчення (змодельовані) · Хаб вивчає підключену LAN майданчика. Окремий внутрішній маршрут EIGRP, вивчений від D, не входить до оголошень connected та summary у цій моделі.'
      ],
      steps: [
        'Побудуйте H і S, перевірте ознаку stub на H та пропінгуйте хост у LAN. Приєднайте D через інший непасивний тестовий лінк і оголосіть 10.72.8.0/24. Порівняйте S та H. У збереженому тестовому клоні приберіть обмеження stub і підтвердіть появу нижчого префікса. Зафіксуйте переривання сусідства.',
        'Відновіть ізольовану базу та видаліть D. Повторно перевірте класи оголошень у напрямку хаба перед розглядом зміни ролі на інших об’єктах.'
      ]
    }
  });

  reg('pl', 'xe-stub-boundary', {
    title: 'EIGRP stub • Ograniczenie zapytań do oddziału bez ukrywania lokalizacji tranzytowej',
    overview: 'Partner rozpoznający router stub nie wysyła do niego zapytań o trasy (queries). Rola stub określa również, jakie trasy dany router rozgłasza. Zastosowanie tej roli w lokalizacji zapewniającej zapasowy tranzyt może usunąć dokładnie tę ścieżkę odzyskiwania, którą zaplanował architekt.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'IOS XE klasyczny EIGRP • funkcja stub routing · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć odizolowaną bazę i usuń D. Ponownie zweryfikuj klasy rozgłaszania w kierunku koncentratora przed rozważeniem zmiany roli w innych miejscach.'
      }
    ],
    architectureDetails: [
      'Koncentrator H → oddział S → LAN oddziału 10.72.0.0/24 | opcjonalny router podrzędny D',
      'Sklasyfikuj 30 lokalizacji według obowiązków tranzytowych. Wykaż, jak przejście lokalizacji z roli liścia (leaf) do regionalnego węzła odzyskiwania zmienia dopuszczalny projekt zapytań i rozgłaszania.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Router niedawno przekonwertowany na stub nadal rozgłasza swoją sieć LAN użytkowników. Prefiks podrzędnego magazynu znika z koncentratora.',
        causes: [
          'Sprawdź, czy trasa magazynu jest trasą nauczoną, statyczną, podłączoną czy sumaryczną. Porównaj klasy rozgłaszania stub oraz dowody na koncentratorze. Zidentyfikuj wszelkie zamierzone zależności podrzędne przed wybraniem zmiany.'
        ],
        resolution: [
          'Zbuduj H i S, zweryfikuj flagę stub na H i spinguj hosta w LAN. Podłącz D kolejnym niepasywnym łączem testowym i rozgłoś 10.72.8.0/24. Porównaj S oraz H. W zapisanym klonie testowym usuń ograniczenie stub i potwierdź pojawienie się podrzędnego prefiksu. Zarejestruj zakłócenie sąsiedztwa.',
          'Oczekiwane dowody (symulowane) · Koncentrator uczy się podłączonej sieci LAN lokalizacji. Osobna wewnętrzna trasa EIGRP nauczona od D nie znajduje się wśród rozgłoszeń connected i summary w tym modelu.',
          'Przywróć odizolowaną bazę i usuń D. Ponownie zweryfikuj klasy rozgłaszania w kierunku koncentratora przed rozważeniem zmiany roli w innych miejscach.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy podsumowanie (summary) może ukryć awarię podrzędnej podsieci?',
        a: 'Tak. Ocalały element składowy może podtrzymywać nadrzędne rozgłoszenie. Monitoruj krytyczne komponenty i sprawdzaj obsługę tras odrzucających (discard) pod kątem luk.'
      },
      {
        q: 'Dlaczego nie włączać trybu stub w każdej małej lokalizacji?',
        a: 'Właściwym kryterium jest rola w przekazywaniu ruchu. Mała lokalizacja tranzytowa z podwójnym łączem może nadal musieć rozgłaszać nauczone trasy na potrzeby przełączania awaryjnego.'
      }
    ],
    labExercise: {
      title: 'EIGRP stub • Ograniczenie zapytań do oddziału bez ukrywania lokalizacji tranzytowej',
      objectives: [
        'Router niedawno przekonwertowany na stub nadal rozgłasza swoją sieć LAN użytkowników. Prefiks podrzędnego magazynu znika z koncentratora.',
        'Oczekiwane dowody (symulowane) · Koncentrator uczy się podłączonej sieci LAN lokalizacji. Osobna wewnętrzna trasa EIGRP nauczona od D nie znajduje się wśród rozgłoszeń connected i summary w tym modelu.'
      ],
      steps: [
        'Zbuduj H i S, zweryfikuj flagę stub na H i spinguj hosta w LAN. Podłącz D kolejnym niepasywnym łączem testowym i rozgłoś 10.72.8.0/24. Porównaj S oraz H. W zapisanym klonie testowym usuń ograniczenie stub i potwierdź pojawienie się podrzędnego prefiksu. Zarejestruj zakłócenie sąsiedztwa.',
        'Przywróć odizolowaną bazę i usuń D. Ponownie zweryfikuj klasy rozgłaszania w kierunku koncentratora przed rozważeniem zmiany roli w innych miejscach.'
      ]
    }
  });

  // =========================================================================
  // 22. xe-isis-level
  // =========================================================================
  reg('uk', 'xe-isis-level', {
    title: 'IS-IS • Відновлення виходу L1-майданчика через коректний приєднаний маршрутизатор',
    overview: 'Маршрутизатор Level 1 може використовувати приєднаний маршрутизатор Level 1/2 для призначень поза межами своєї області. Саме по собі справне локальне сусідство не доводить, що прикордонний вузол досі приєднаний до магістралі Level 2. Зіставляйте локальний LSP зі шляхом між областями.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Catalyst 9000 IOS XE 17.x • підтримка маршрутизації IS-IS · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Спочатку відновіть зв’язність магістралі. Перевірте обидва рівні та віддалену досяжність перед видаленням трьох тестових екземплярів маршрутизації.'
      }
    ],
    architectureDetails: [
      'Граничний L1 area 49.0001 → прикордонний L1/L2 → ядро L2 area 49.0002'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Граничний вузол пінгує прикордонний маршрутизатор, але втрачає всі віддалені префікси. Сусідство L1 залишається у стані Up, а попередній маршрут за замовчуванням зник.',
        causes: [
          'Перевірте сусідів L2 на прикордонному маршрутизаторі та його індикацію attached у базі даних L1. Розрізняйте відмову суміжності та навмисне пригнічення біта attached (ATT) або політику явного оголошення маршруту за замовчуванням.'
        ],
        resolution: [
          'Використайте три підтримувані лабораторні маршрутизатори. З’єднайте прикордонний .2 із ядром через 192.0.2.4/30. Оголосіть віддалений loopback ядра і перевірте пошук у таблиці граничного вузла. Ізолюйте лише лінк прикордонний–ядро. Порівняйте сусіда L1, LSP та маршрут за замовчуванням до і після збіжності. Відновіть лінк і перевірте пінг віддаленої цілі з відомим зворотним шляхом.',
          'Очікувані свідчення (змодельовані) · За наявності чинного міжобласного сусідства L2 та стандартної поведінки біта attached граничний вузол встановлює маршрут IS-IS за замовчуванням через прикордонний вузол. Локальні маршрути L1 зберігаються при втраті зовнішнього приєднання.',
          'Спочатку відновіть зв’язність магістралі. Перевірте обидва рівні та віддалену досяжність перед видаленням трьох тестових екземплярів маршрутизації.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому L2 може встановлювати сусідство між різними адресами областей?',
        a: 'L2 формує міжобласну топологію. Суміжність L1 вимагає сумісної належності до області, тоді як L2 здатний з’єднувати різні області.'
      },
      {
        q: 'Чи виправив би постійний статичний маршрут за замовчуванням цей інцидент?',
        a: 'Він може приховати втрату приєднання та спрямувати трафік у глухий кут. Забезпечте фактичний зовнішній шлях або використовуйте умовне оголошення.'
      }
    ],
    labExercise: {
      title: 'IS-IS • Відновлення виходу L1-майданчика через коректний приєднаний маршрутизатор',
      objectives: [
        'Граничний вузол пінгує прикордонний маршрутизатор, але втрачає всі віддалені префікси. Сусідство L1 залишається у стані Up, а попередній маршрут за замовчуванням зник.',
        'Очікувані свідчення (змодельовані) · За наявності чинного міжобласного сусідства L2 та стандартної поведінки біта attached граничний вузол встановлює маршрут IS-IS за замовчуванням через прикордонний вузол. Локальні маршрути L1 зберігаються при втраті зовнішнього приєднання.'
      ],
      steps: [
        'Використайте три підтримувані лабораторні маршрутизатори. З’єднайте прикордонний .2 із ядром через 192.0.2.4/30. Оголосіть віддалений loopback ядра і перевірте пошук у таблиці граничного вузла. Ізолюйте лише лінк прикордонний–ядро. Порівняйте сусіда L1, LSP та маршрут за замовчуванням до і після збіжності. Відновіть лінк і перевірте пінг віддаленої цілі з відомим зворотним шляхом.',
        'Спочатку відновіть зв’язність магістралі. Перевірте обидва рівні та віддалену досяжність перед видаленням трьох тестових екземплярів маршрутизації.'
      ]
    }
  });

  reg('pl', 'xe-isis-level', {
    title: 'IS-IS • Przywrócenie wyjścia lokalizacji L1 przez prawidłowy router przyłączony',
    overview: 'Router Level 1 może korzystać z przyłączonego routera Level 1/2 dla celów spoza własnego obszaru. Sama sprawna lokalna przyległość nie dowodzi, że router brzegowy pozostaje połączony ze szkieletem Level 2. Porównuj lokalny LSP ze ścieżką międzyobszarową.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Catalyst 9000 IOS XE 17.x • obsługa routingu IS-IS · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Najpierw przywróć łączność szkieletu. Zweryfikuj oba poziomy oraz osiągalność zdalną przed usunięciem trzech jednorazowych instancji routingu.'
      }
    ],
    architectureDetails: [
      'Krawędź L1 area 49.0001 → granica L1/L2 → rdzeń L2 area 49.0002'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Router brzegowy pinguje router graniczny, ale traci wszystkie zdalne prefiksy. Sąsiad L1 pozostaje w stanie Up, a poprzednia trasa domyślna zniknęła.',
        causes: [
          'Sprawdź sąsiadów L2 na routerze granicznym oraz jego wskaźnik attached w bazie danych L1. Oddziel awarię przyległości od celowego tłumienia bitu attached lub jawnej polityki rozgłaszania trasy domyślnej.'
        ],
        resolution: [
          'Użyj trzech wspieranych routerów laboratoryjnych. Połącz graniczny .2 z rdzeniem poprzez 192.0.2.4/30. Rozgłoś zdalny loopback rdzenia i zweryfikuj wyszukiwanie na krawędzi. Odizoluj wyłącznie łącze granica–rdzeń. Porównaj sąsiada L1, LSP oraz trasę domyślną przed i po zbieżności. Przywróć łącze i przetestuj zdalny ping ze znaną ścieżką powrotną.',
          'Oczekiwane dowody (symulowane) · Przy prawidłowej międzyobszarowej przyległości L2 i domyślnym zachowaniu bitu attached router krawędziowy instaluje trasę domyślną IS-IS przez router graniczny. Lokalne trasy L1 przetrwają utratę przyłączenia zewnętrznego.',
          'Najpierw przywróć łączność szkieletu. Zweryfikuj oba poziomy oraz osiągalność zdalną przed usunięciem trzech jednorazowych instancji routingu.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego L2 może zestawiać sąsiedztwo między różnymi adresami obszarów?',
        a: 'L2 tworzy topologię międzyobszarową. Przyległość L1 wymaga zgodnej przynależności do obszaru, natomiast L2 może łączyć różne obszary.'
      },
      {
        q: 'Czy stała statyczna trasa domyślna naprawiłaby ten incydent?',
        a: 'Mogłaby ukryć utratę przyłączenia i kierować ruch w ślepy zaułek. Zapewnij rzeczywistą ścieżkę zewnętrzną lub zastosuj warunkowe rozgłaszanie.'
      }
    ],
    labExercise: {
      title: 'IS-IS • Przywrócenie wyjścia lokalizacji L1 przez prawidłowy router przyłączony',
      objectives: [
        'Router brzegowy pinguje router graniczny, ale traci wszystkie zdalne prefiksy. Sąsiad L1 pozostaje w stanie Up, a poprzednia trasa domyślna zniknęła.',
        'Oczekiwane dowody (symulowane) · Przy prawidłowej międzyobszarowej przyległości L2 i domyślnym zachowaniu bitu attached router krawędziowy instaluje trasę domyślną IS-IS przez router graniczny. Lokalne trasy L1 przetrwają utratę przyłączenia zewnętrznego.'
      ],
      steps: [
        'Użyj trzech wspieranych routerów laboratoryjnych. Połącz graniczny .2 z rdzeniem poprzez 192.0.2.4/30. Rozgłoś zdalny loopback rdzenia i zweryfikuj wyszukiwanie na krawędzi. Odizoluj wyłącznie łącze granica–rdzeń. Porównaj sąsiada L1, LSP oraz trasę domyślną przed i po zbieżności. Przywróć łącze i przetestuj zdalny ping ze znaną ścieżką powrotną.',
        'Najpierw przywróć łączność szkieletu. Zweryfikuj oba poziomy oraz osiągalność zdalną przed usunięciem trzech jednorazowych instancji routingu.'
      ]
    }
  });

  // =========================================================================
  // 23. xe-vpnv4
  // =========================================================================
  reg('uk', 'xe-vpnv4', {
    title: 'MPLS L3VPN • Відстеження зниклого маршруту від CE до VPNv4 і назад',
    overview: 'Route Distinguisher (RD) робить клієнтські префікси унікальними у площині керування VPNv4. Route Targets (RT) визначають політику імпорту. Наскрізна доставка також вимагає придатного транспорту до вихідного PE та мітки VPN, яка обирає контекст пересилання.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Catalyst 9000 IOS XE 17.x • потрібні моделі з підтримкою MPLS та відповідні ліцензії · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть набори імпорту VRF перед видаленням тестового сусідства CE. Переконайтеся, що до BLUE випадково не додано спільний target.'
      }
    ],
    architectureDetails: [
      'CE1 → PE1 VRF RED → P → PE2 VRF RED → CE2'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Таблиця VPNv4 на PE2 містить префікс, але в VRF RED маршруту немає. PE2 імпортує 65000:17, тоді як отриманий target закінчується на 71.',
        causes: [
          'Перевірте у такому порядку: прив’язку VRF, експорт маршрутів CE, передані communities, імпорт на приймаючій стороні та досяжність next-hop. Якщо RED встановлює маршрут, але трафік не проходить, простежте мітки до віддаленого loopback і перевірте зворотну маршрутизацію на CE.'
        ],
        resolution: [
          'Побудуйте майданчики RED на 10.73.1.0/24 і 10.73.2.0/24 в ізольованій ліцензованій топології. Ініціюйте підключені до CE мережі у відповідні адресні сімейства BGP VRF. Протестуйте узгоджений імпорт, внесіть переставлений (transposed) імпорт на PE2 у клоні, а потім відновіть та перевірте обидва напрямки й ізоляцію BLUE.',
          'Очікувані свідчення (змодельовані) · PE2 вивчає 10.73.1.0/24 з RD 65000:101 і target 65000:71. Його таблиця RED встановлює маршрут. Сторонній VRF BLUE його не отримує.',
          'Відновіть набори імпорту VRF перед видаленням тестового сусідства CE. Переконайтеся, що до BLUE випадково не додано спільний target.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому на вході (ingress) часто з’являються дві мітки?',
        a: 'Транспортна мітка спрямовує трафік до вихідного PE. Мітка VPN обирає обробку пересилання на ньому. Penultimate-hop popping (PHP) може змінити видимий стек міток поблизу виходу.'
      },
      {
        q: 'Чи можуть однакові RD забезпечити ізоляцію?',
        a: 'Ні. Розподілом керують політики імпорту/експорту (Route Targets). Унікальні RD допомагають зберігати окремі шляхи для однакового префікса.'
      }
    ],
    labExercise: {
      title: 'MPLS L3VPN • Відстеження зниклого маршруту від CE до VPNv4 і назад',
      objectives: [
        'Таблиця VPNv4 на PE2 містить префікс, але в VRF RED маршруту немає. PE2 імпортує 65000:17, тоді як отриманий target закінчується на 71.',
        'Очікувані свідчення (змодельовані) · PE2 вивчає 10.73.1.0/24 з RD 65000:101 і target 65000:71. Його таблиця RED встановлює маршрут. Сторонній VRF BLUE його не отримує.'
      ],
      steps: [
        'Побудуйте майданчики RED на 10.73.1.0/24 і 10.73.2.0/24 в ізольованій ліцензованій топології. Ініціюйте підключені до CE мережі у відповідні адресні сімейства BGP VRF. Протестуйте узгоджений імпорт, внесіть переставлений (transposed) імпорт на PE2 у клоні, а потім відновіть та перевірте обидва напрямки й ізоляцію BLUE.',
        'Відновіть набори імпорту VRF перед видаленням тестового сусідства CE. Переконайтеся, що до BLUE випадково не додано спільний target.'
      ]
    }
  });

  reg('pl', 'xe-vpnv4', {
    title: 'MPLS L3VPN • Śledzenie zaginionej trasy od CE do VPNv4 i z powrotem',
    overview: 'RD czyni prefiksy klienta unikalnymi w płaszczyźnie sterowania VPNv4. Route Target określa politykę importu. Dostarczanie end-to-end wymaga także użytecznego transportu do wyjściowego PE oraz etykiety VPN wskazującej kontekst przekazywania.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Catalyst 9000 IOS XE 17.x • wymagane modele obsługujące MPLS oraz licencje · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć zestawy importu VRF przed usunięciem testowej przyległości CE. Potwierdź, że do BLUE nie dodano przypadkowo wspólnego targetu.'
      }
    ],
    architectureDetails: [
      'CE1 → PE1 VRF RED → P → PE2 VRF RED → CE2'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Tabela VPNv4 na PE2 zawiera prefiks, ale RED nie ma trasy. PE2 importuje 65000:17, podczas gdy odebrany target kończy się na 71.',
        causes: [
          'Sprawdź kolejno: VRF podłączenia, eksport tras CE, wysłane communities, import odbiorcy oraz osiągalność next-hop. Jeśli RED instaluje trasę, lecz ruch nie działa, prześledź etykiety do zdalnego loopbacku i zweryfikuj routing powrotny CE.'
        ],
        resolution: [
          'Zbuduj lokalizacje RED w sieciach 10.73.1.0/24 oraz 10.73.2.0/24 w odizolowanej licencjonowanej topologii. Rozgłoś sieci podłączone do CE w odpowiednich rodzinach BGP VRF. Przetestuj zgodny import, wprowadź przestawiony import na PE2 w klonie, a następnie przywróć i zweryfikuj oba kierunki oraz izolację BLUE.',
          'Oczekiwane dowody (symulowane) · PE2 uczy się 10.73.1.0/24 z RD 65000:101 oraz targetem 65000:71. Jego tabela RED instaluje trasę. Niepowiązany VRF BLUE jej nie otrzymuje.',
          'Przywróć zestawy importu VRF przed usunięciem testowej przyległości CE. Potwierdź, że do BLUE nie dodano przypadkowo wspólnego targetu.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego na wejściu (ingress) często pojawiają się dwie etykiety?',
        a: 'Etykieta transportowa kieruje ruch do wyjściowego PE. Etykieta VPN wybiera tam sposób przekazywania. Penultimate-hop popping (PHP) może zmienić obserwowany stos w pobliżu wyjścia.'
      },
      {
        q: 'Czy identyczne wartości RD mogą wymusić izolację?',
        a: 'Nie. Dystrybucją rządzą docelowe polityki importu (Route Targets). Unikalne RD pomagają zachować odrębne ścieżki dla tego samego prefiksu.'
      }
    ],
    labExercise: {
      title: 'MPLS L3VPN • Śledzenie zaginionej trasy od CE do VPNv4 i z powrotem',
      objectives: [
        'Tabela VPNv4 na PE2 zawiera prefiks, ale RED nie ma trasy. PE2 importuje 65000:17, podczas gdy odebrany target kończy się na 71.',
        'Oczekiwane dowody (symulowane) · PE2 uczy się 10.73.1.0/24 z RD 65000:101 oraz targetem 65000:71. Jego tabela RED instaluje trasę. Niepowiązany VRF BLUE jej nie otrzymuje.'
      ],
      steps: [
        'Zbuduj lokalizacje RED w sieciach 10.73.1.0/24 oraz 10.73.2.0/24 w odizolowanej licencjonowanej topologii. Rozgłoś sieci podłączone do CE w odpowiednich rodzinach BGP VRF. Przetestuj zgodny import, wprowadź przestawiony import na PE2 w klonie, a następnie przywróć i zweryfikuj oba kierunki oraz izolację BLUE.',
        'Przywróć zestawy importu VRF przed usunięciem testowej przyległości CE. Potwierdź, że do BLUE nie dodano przypadkowo wspólnego targetu.'
      ]
    }
  });

  // =========================================================================
  // 24. xe-sr-index
  // =========================================================================
  reg('uk', 'xe-sr-index', {
    title: 'Segment Routing • Обчислення prefix-SID за нерівних глобальних блоків (SRGB)',
    overview: 'Індекс prefix-SID може бути спільним для всього домену, тоді як його локальна мітка відрізняється на кожному маршрутизаторі. Визначайте вихідну транспортну мітку за допомогою оголошеного глобального блоку наступного маршрутизатора, коли SID є індексом. Перевіряйте ємність блоку перед тим, як припускати, що кожен вузол здатен його представити.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'IOS XE Segment Routing з IS-IS • платформа з підтримкою SR-MPLS · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть збережені призначення SR і налаштування IGP без зміни спільних резервувань міток. Перевірте початкову досяжність loopback та транспортні мітки.'
      }
    ],
    architectureDetails: [
      'Вхід A → транзит B → транзит C → вихід D loopback 10.74.0.4/32',
      'Сплануйте співіснування зі старим розподілом міток (LDP). Визначте перевірки безперервності транспорту, зарезервовані діапазони міток та точку, в якій пілот може безпечно відкотитися.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Трасування показує різні значення міток уздовж маршруту. Скрипт інвентаризації сигналізує про пошкодження, оскільки порівнює кожен крок зі значенням 16104.',
        causes: [
          'Підтвердіть, що оголошення передає індекс, а не абсолютне значення. Перевірте межі SRGB кожного вузла та запис пересилання. Порівнюйте кожну вихідну мітку з очікуванням приймаючого сусіда.'
        ],
        resolution: [
          'Використайте чотири ліцензовані вузли або змоделюйте їхні таблиці пересилання. Змініть блок B у робочому листі лише на 100 міток і поясніть, чому індекс 104 не вміщується. Відновіть початковий блок і порівняйте прогнозовані мітки з транзитними рядками. Відстежте B→C окремо від C→D.',
          'Очікувані свідчення (змодельовані) · Для оголошеного індексу 104 вузол B очікує 20104, а C — 24104. Вихідна мітка A в напрямку B дорівнює 20104. PHP може зняти мітку перед D.',
          'Відновіть збережені призначення SR і налаштування IGP без зміни спільних резервувань міток. Перевірте початкову досяжність loopback та транспортні мітки.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи задає prefix SID конкретний фізичний шлях?',
        a: 'Зазвичай він слідує за обраним алгоритмом (наприклад, IGP SPF) до префікса. Щоб обмежити окремі лінки, потрібен спеціальний adjacency-SID або політика traffic engineering.'
      },
      {
        q: 'Навіщо стандартизувати SRGB, якщо нерівні діапазони працюють?',
        a: 'Однакові блоки спрощують діагностику та зменшують кількість хибних припущень в інструментах. Проте перед стандартизацією перевіряйте резервування на платформах і підтримувані розміри.'
      }
    ],
    labExercise: {
      title: 'Segment Routing • Обчислення prefix-SID за нерівних глобальних блоків (SRGB)',
      objectives: [
        'Трасування показує різні значення міток уздовж маршруту. Скрипт інвентаризації сигналізує про пошкодження, оскільки порівнює кожен крок зі значенням 16104.',
        'Очікувані свідчення (змодельовані) · Для оголошеного індексу 104 вузол B очікує 20104, а C — 24104. Вихідна мітка A в напрямку B дорівнює 20104. PHP може зняти мітку перед D.'
      ],
      steps: [
        'Використайте чотири ліцензовані вузли або змоделюйте їхні таблиці пересилання. Змініть блок B у робочому листі лише на 100 міток і поясніть, чому індекс 104 не вміщується. Відновіть початковий блок і порівняйте прогнозовані мітки з транзитними рядками. Відстежте B→C окремо від C→D.',
        'Відновіть збережені призначення SR і налаштування IGP без зміни спільних резервувань міток. Перевірте початкову досяжність loopback та транспортні мітки.'
      ]
    }
  });

  reg('pl', 'xe-sr-index', {
    title: 'Segment Routing • Wyznaczanie prefix-SID przy nierównych blokach globalnych (SRGB)',
    overview: 'Indeks prefix-SID może być wspólny dla domeny, podczas gdy lokalna etykieta różni się na poszczególnych routerach. Wyznaczaj wychodzącą etykietę transportową z użyciem rozgłoszonego bloku globalnego kolejnego routera, gdy SID jest indeksem. Sprawdź pojemność przed założeniem, że każdy węzeł go obsłuży.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'IOS XE Segment Routing z IS-IS • platforma obsługująca SR-MPLS · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć zapisane przypisania SR i ustawienia IGP bez zmiany współdzielonych rezerwacji etykiet. Zweryfikuj pierwotną osiągalność loopback oraz etykiety transportowe.'
      }
    ],
    architectureDetails: [
      'Wejście A → tranzyt B → tranzyt C → wyjście D loopback 10.74.0.4/32',
      'Zaplanuj współistnienie ze starszą dystrybucją etykiet. Wskaż testy ciągłości transportu, zarezerwowane zakresy etykiet oraz punkt bezpiecznego wycofania pilotażu.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Ślad trasy wykazuje różne wartości etykiet na kolejnych przeskokach. Skrypt inwentaryzacyjny zgłasza błąd spójności, ponieważ porównuje każdy przeskok z wartością 16104.',
        causes: [
          'Potwierdź, że rozgłoszenie niesie indeks zamiast wartości bezwzględnej. Sprawdź granice SRGB każdego węzła oraz wpis przekazywania. Porównaj każdą etykietę wychodzącą z oczekiwaniem sąsiada odbierającego.'
        ],
        resolution: [
          'Użyj czterech licencjonowanych węzłów lub zamodeluj ich tabele przekazywania. Zmień blok B w arkuszu na zaledwie 100 etykiet i wskaż, dlaczego indeks 104 się nie mieści. Przywróć pierwotny blok i porównaj przewidywane etykiety z wierszami tranzytowymi. Prześledź B→C osobno od C→D.',
          'Oczekiwane dowody (symulowane) · Dla rozgłoszonego indeksu 104, B oczekuje 20104, a C oczekuje 24104. Etykieta wychodząca A w kierunku B to 20104. PHP może usunąć etykietę przed D.',
          'Przywróć zapisane przypisania SR i ustawienia IGP bez zmiany współdzielonych rezerwacji etykiet. Zweryfikuj pierwotną osiągalność loopback oraz etykiety transportowe.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy prefix SID narzuca fizyczną ścieżkę?',
        a: 'Zazwyczaj podąża wybranym algorytmem w stronę prefiksu. Do wymuszenia konkretnych łączy potrzebny jest adjacency-SID lub polityka inżynierii ruchu.'
      },
      {
        q: 'Dlaczego warto standaryzować SRGB, skoro nierówne zakresy działają?',
        a: 'Jednolite bloki upraszczają diagnostykę i ograniczają błędne założenia narzędzi. Mimo to przed standaryzacją zweryfikuj rezerwacje platformy i obsługiwane rozmiary.'
      }
    ],
    labExercise: {
      title: 'Segment Routing • Wyznaczanie prefix-SID przy nierównych blokach globalnych (SRGB)',
      objectives: [
        'Ślad trasy wykazuje różne wartości etykiet na kolejnych przeskokach. Skrypt inwentaryzacyjny zgłasza błąd spójności, ponieważ porównuje każdy przeskok z wartością 16104.',
        'Oczekiwane dowody (symulowane) · Dla rozgłoszonego indeksu 104, B oczekuje 20104, a C oczekuje 24104. Etykieta wychodząca A w kierunku B to 20104. PHP może usunąć etykietę przed D.'
      ],
      steps: [
        'Użyj czterech licencjonowanych węzłów lub zamodeluj ich tabele przekazywania. Zmień blok B w arkuszu na zaledwie 100 etykiet i wskaż, dlaczego indeks 104 się nie mieści. Przywróć pierwotny blok i porównaj przewidywane etykiety z wierszami tranzytowymi. Prześledź B→C osobno od C→D.',
        'Przywróć zapisane przypisania SR i ustawienia IGP bez zmiany współdzielonych rezerwacji etykiet. Zweryfikuj pierwotną osiągalność loopback oraz etykiety transportowe.'
      ]
    }
  });

  // =========================================================================
  // 25. aci-arp
  // =========================================================================
  reg('uk', 'aci-arp', {
    title: 'ACI • Пошук «мовчазного» кінцевого вузла без заливання (flooding) кожного Bridge Domain',
    designBrief: 'Передумова: підтвердіть збіг unicast routing у Bridge Domain та статичної інкапсуляції шляху цільового EPG перед пошуком «мовчазних» хостів. Ризик та відкат: глобальне ввімкнення ARP flooding збільшує навантаження BUM; відновіть початкові режими proxy/ARP-suppression і приберіть тестові статичні прив’язки після перевірки.',
    expected: 'Simulated evidence (Device tested: 0): Перший обмін ініціює виявлення; після відповіді IP та MAC цілі розпізнаються на потрібному шляху leaf. Поведінка flooding та навчання кінцевих точок є окремими спостереженнями.',
    overview: 'ARP flooding та unknown unicast forwarding — це окремі налаштування Bridge Domain. За наявності маршрутизованої підмережі та пригнічення ARP фабрика може згенерувати glean-запит для виявлення невідомої цілі. «Мовчазний» хост із хибним шлюзом або відсутнім контекстом підмережі може залишатися невидимим.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco APIC та фабрика leaf ACI • апаратно-підтримувана лабораторія для тестів пересилання · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть початкову прив’язку (binding) та налаштування ARP. Видаліть ізольований тенант лише після перевірки відсутності спільних залежностей шляхів.'
      }
    ],
    architectureDetails: [
      'Хост EPG A 10.81.0.10 → вхідний leaf → пошук у фабриці → цільовий leaf → «мовчазний» .20'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Після міграції .20 відсутній у таблиці кінцевих пристроїв (endpoint table). Фізичний інтерфейс піднятий, але ціль не бачить жодних ARP-запитів.',
        causes: [
          'Визначте точний шлях EPG та інкапсуляцію, перевірте підмережу Bridge Domain і VRF тенанта, а потім з’ясуйте, чи отримує ціль запит і чи відповідає на нього. Порівняйте запис endpoint до і після того, як ціль сама ініціює трафік.'
        ],
        resolution: [
          'Використайте два лабораторні хости. Запустіть цільовий хост із чистою таблицею сусідів і захоплюйте запити, поки клієнт пінгує його. Порівняйте виявлення з пінгом, ініційованим самою ціллю. У клоні видаліть лише статичну прив’язку шляху цілі, повторіть тест і відновіть її. Зафіксуйте перший робочий пакет та розташування endpoint.',
          'Очікувані свідчення (змодельовані) · Перша розмова ініціює виявлення. Після відповіді IP та MAC цілі прив’язуються до потрібного шляху leaf. Поведінка flooding та вивчення endpoint — це окремі спостереження.',
          'Відновіть початкову прив’язку (binding) та налаштування ARP. Видаліть ізольований тенант лише після перевірки відсутності спільних залежностей шляхів.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому ввімкнення flooding може здаватися вирішенням проблеми?',
        a: 'Воно змінює коло отримувачів трафіку виявлення. Це може замаскувати помилки налаштування підмережі чи вивчення endpoint та збільшити широкомовне навантаження в домені.'
      },
      {
        q: 'Чи доводить наявність MAC-адреси досяжність за IP?',
        a: 'Ні. Перевірте прив’язку IP-до-MAC, VRF, шлюз і віддалений шлях. Застарілий запис розташування MAC усе одно може вказувати на хибний інтерфейс.'
      }
    ],
    labExercise: {
      title: 'ACI • Пошук «мовчазного» кінцевого вузла без заливання (flooding) кожного Bridge Domain',
      objectives: [
        'Після міграції .20 відсутній у таблиці кінцевих пристроїв (endpoint table). Фізичний інтерфейс піднятий, але ціль не бачить жодних ARP-запитів.',
        'Очікувані свідчення (змодельовані) · Перша розмова ініціює виявлення. Після відповіді IP та MAC цілі прив’язуються до потрібного шляху leaf. Поведінка flooding та вивчення endpoint — це окремі спостереження.'
      ],
      steps: [
        'Використайте два лабораторні хости. Запустіть цільовий хост із чистою таблицею сусідів і захоплюйте запити, поки клієнт пінгує його. Порівняйте виявлення з пінгом, ініційованим самою ціллю. У клоні видаліть лише статичну прив’язку шляху цілі, повторіть тест і відновіть її. Зафіксуйте перший робочий пакет та розташування endpoint.',
        'Відновіть початкову прив’язку (binding) та налаштування ARP. Видаліть ізольований тенант лише після перевірки відсутності спільних залежностей шляхів.'
      ]
    }
  });

  reg('pl', 'aci-arp', {
    title: 'ACI • Lokalizowanie cichego punktu końcowego bez zalewania (flooding) każdego Bridge Domain',
    designBrief: 'Warunek wstępny: potwierdź zgodność unicast routingu w Bridge Domain oraz statycznej enkapsulacji ścieżki docelowego EPG przed diagnostyką cichych hostów. Ryzyko i wycofanie: włączenie globalnego ARP flooding zwiększa obciążenie BUM; przywróć pierwotne ustawienia proxy/ARP-suppression i usuń testowe statyczne powiązania po testach.',
    expected: 'Simulated evidence (Device tested: 0): Pierwsza komunikacja wyzwala wykrywanie; po odpowiedzi IP i MAC celu rozwiązują się do właściwej ścieżki leaf. Zachowanie zalewania i uczenie punktów końcowych są osobnymi obserwacjami.',
    overview: 'ARP flooding i przekazywanie unknown unicast to odrębne wybory dla Bridge Domain. Przy trasowanej podsieci i tłumieniu ARP fabryka może wygenerować żądanie glean, aby odkryć nieznany cel. Cichy host z błędną bramą lub brakiem kontekstu podsieci może pozostać niewidoczny.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco APIC i fabryka leaf ACI • laboratorium sprzętowe do testów przekazywania · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć pierwotne powiązanie (binding) oraz ustawienia ARP. Usuń odizolowanego tenanta dopiero po potwierdzeniu braku współdzielonych zależności ścieżek.'
      }
    ],
    architectureDetails: [
      'Host EPG A 10.81.0.10 → wejściowy leaf → wyszukiwanie w fabryce → docelowy leaf → cichy .20'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Po migracji .20 nie występuje w tabeli punktów końcowych (endpoint table). Interfejs fizyczny jest podniesiony, ale cel nie widzi żadnych żądań ARP.',
        causes: [
          'Zidentyfikuj dokładną ścieżkę EPG oraz enkapsulację, sprawdź podsieć Bridge Domain i VRF tenanta, a następnie zbadaj, czy cel odbiera żądanie i odpowiada. Porównaj wpis endpoint przed i po wygenerowaniu ruchu przez cel.'
        ],
        resolution: [
          'Użyj dwóch hostów laboratoryjnych. Uruchom cel z czystą tabelą sąsiadów i przechwytuj żądania, gdy klient go pinguje. Porównaj wykrywanie z pingiem zainicjowanym przez cel. W klonie usuń tylko statyczne powiązanie ścieżki celu, powtórz test i przywróć je. Zapisz pierwszy działający pakiet i lokalizację punktu końcowego.',
          'Oczekiwane dowody (symulowane) · Pierwsza rozmowa wyzwala wykrywanie. Po odpowiedzi adresy IP i MAC celu rozwiązują się do właściwej ścieżki leaf. Zachowanie zalewania i uczenie punktów końcowych to odrębne obserwacje.',
          'Przywróć pierwotne powiązanie (binding) oraz ustawienia ARP. Usuń odizolowanego tenanta dopiero po potwierdzeniu braku współdzielonych zależności ścieżek.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego włączenie flooding może sprawiać wrażenie rozwiązania problemu?',
        a: 'Zmienia odbiorców ruchu wykrywającego. Może to ukryć błędy podsieci lub uczenia punktów końcowych oraz zwiększyć ruch rozgłoszeniowy w domenie.'
      },
      {
        q: 'Czy obecny adres MAC dowodzi osiągalności IP?',
        a: 'Nie. Zweryfikuj powiązanie IP-do-MAC, VRF, bramę i ścieżkę zdalną. Nieaktualna lokalizacja MAC nadal może wskazywać zły interfejs.'
      }
    ],
    labExercise: {
      title: 'ACI • Lokalizowanie cichego punktu końcowego bez zalewania (flooding) każdego Bridge Domain',
      objectives: [
        'Po migracji .20 nie występuje w tabeli punktów końcowych (endpoint table). Interfejs fizyczny jest podniesiony, ale cel nie widzi żadnych żądań ARP.',
        'Oczekiwane dowody (symulowane) · Pierwsza rozmowa wyzwala wykrywanie. Po odpowiedzi adresy IP i MAC celu rozwiązują się do właściwej ścieżki leaf. Zachowanie zalewania i uczenie punktów końcowych to odrębne obserwacje.'
      ],
      steps: [
        'Użyj dwóch hostów laboratoryjnych. Uruchom cel z czystą tabelą sąsiadów i przechwytuj żądania, gdy klient go pinguje. Porównaj wykrywanie z pingiem zainicjowanym przez cel. W klonie usuń tylko statyczne powiązanie ścieżki celu, powtórz test i przywróć je. Zapisz pierwszy działający pakiet i lokalizację punktu końcowego.',
        'Przywróć pierwotne powiązanie (binding) oraz ustawienia ARP. Usuń odizolowanego tenanta dopiero po potwierdzeniu braku współdzielonych zależności ścieżek.'
      ]
    }
  });

  // =========================================================================
  // 26. aci-contract
  // =========================================================================
  reg('uk', 'aci-contract', {
    title: 'Контракти ACI • Перевірка семантики портів consumer та provider',
    designBrief: 'Спроєктуйте контракти для трирівневого застосунку зі спільним DNS, явно вказавши consumer/provider, тестові порти та негативний шлях, що забороняє прямий доступ web-до-DB.',
    expected: 'Simulated evidence (Device tested: 0): Прямий запис TCAM відповідає порту призначення 443, а зворотний перевертає напрямок портів; HTTPS проходить, тоді як тестовий порт 8443 залишається недосяжним.',
    overview: 'Контракт описує взаємодію між групами політик (EPG). Клієнт починає з ефемерного порту джерела та відомого порту призначення на сервері. Перестановка цих полів може заблокувати кожне нове з’єднання попри повне вивчення кінцевих пристроїв і маршрутів.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco ACI • VRF у режимі enforced, окремі EPG · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відкличте клонований subject і відновіть затверджені прив’язки. Переконайтеся, що між рівнями застосунку не залишилося тимчасового широкого контракту.'
      }
    ],
    architectureDetails: [
      'FrontEnd EPG 10.82.1.10:51000 → контракт HTTPS → API EPG 10.82.2.20:443',
      'Спроєктуйте контракти для трирівневого застосунку зі спільним DNS. Вкажіть явних споживачів (consumers), постачальників (providers), тестові порти та негативний шлях, що забороняє прямий доступ від web-рівня до бази даних.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'DNS працює і обидва кінцеві пристрої відображаються на правильних leaf. Згенероване правило збігається з source 443 у бік API. Клієнтський SYN використовує порт 51000.',
        causes: [
          'Перевірте класи consumer і provider, діючу область контракту (scope), напрямок subject і розгорнуті поля фільтра. Окремо перевірте зворотне правило. Наявність об’єкта контракту в GUI не доводить коректного розгортання політики.'
        ],
        resolution: [
          'Запустіть слухачі на портах API 443 і 8443 із лабораторними сертифікатами. Зафіксуйте обидва тести. У клонованому subject задайте source 443 замість destination 443. Порівняйте кортеж (tuple), що не пройшов, і правило, а потім відновіть конфігурацію й перевірте негативний контроль на невикористовуваному порту.',
          'Очікувані свідчення (змодельовані) · Прямий запис відповідає destination 443, а зворотний запис міняє напрямок портів. HTTPS працює. Тестовий слухач на 8443 залишається недосяжним.',
          'Відкличте клонований subject і відновіть затверджені прив’язки. Переконайтеся, що між рівнями застосунку не залишилося тимчасового широкого контракту.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи є зворотна фільтрація (reverse filtering) тотожною stateful-міжмережевому екрану?',
        a: 'Запис зворотної політики описує дозволені заголовки. Не робіть висновок про відстеження стану сесії лише з програмування двонаправлених фільтрів — перевіряйте stateful-функції платформи окремо.'
      },
      {
        q: 'Навіщо перевіряти класи політик так само, як і IP-адреси?',
        a: 'Помилкова прив’язка EPG змінює класи (pcTag), які використовуються для застосування політик, навіть коли IP-адреси та шлюзи за замовчуванням правильні.'
      }
    ],
    labExercise: {
      title: 'Контракти ACI • Перевірка семантики портів consumer та provider',
      objectives: [
        'DNS працює і обидва кінцеві пристрої відображаються на правильних leaf. Згенероване правило збігається з source 443 у бік API. Клієнтський SYN використовує порт 51000.',
        'Очікувані свідчення (змодельовані) · Прямий запис відповідає destination 443, а зворотний запис міняє напрямок портів. HTTPS працює. Тестовий слухач на 8443 залишається недосяжним.'
      ],
      steps: [
        'Запустіть слухачі на портах API 443 і 8443 із лабораторними сертифікатами. Зафіксуйте обидва тести. У клонованому subject задайте source 443 замість destination 443. Порівняйте кортеж (tuple), що не пройшов, і правило, а потім відновіть конфігурацію й перевірте негативний контроль на невикористовуваному порту.',
        'Відкличте клонований subject і відновіть затверджені прив’язки. Переконайтеся, що між рівнями застосунку не залишилося тимчасового широкого контракту.'
      ]
    }
  });

  reg('pl', 'aci-contract', {
    title: 'Kontrakty ACI • Potwierdzenie semantyki portów consumer i provider',
    designBrief: 'Zaprojektuj kontrakty dla trójwarstwowej aplikacji ze wspólnym DNS, wskazując jawnych consumer/provider, porty testowe oraz ścieżkę negatywną blokującą bezpośredni ruch web-do-bazy.',
    expected: 'Simulated evidence (Device tested: 0): Wpis w przód dopasowuje port docelowy 443, a wpis powrotny odwraca kierunek portów; HTTPS działa, podczas gdy testowy port 8443 pozostaje zablokowany.',
    overview: 'Kontrakt wyraża komunikację między grupami polityk (EPG). Klient zaczyna od efemerycznego portu źródłowego oraz znanego portu docelowego serwera. Odwrócenie tych pól może zablokować każde nowe połączenie pomimo pełnego nauczenia punktów końcowych i tras.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco ACI • VRF w trybie enforced, osobne EPG · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Wycofaj sklonowany subject i przywróć zatwierdzone przypięcia. Zweryfikuj, czy między warstwami aplikacji nie pozostał szeroki tymczasowy kontrakt.'
      }
    ],
    architectureDetails: [
      'FrontEnd EPG 10.82.1.10:51000 → kontrakt HTTPS → API EPG 10.82.2.20:443',
      'Zaprojektuj kontrakty dla trójwarstwowej aplikacji ze wspólnym DNS. Uwzględnij jawnych konsumentów, dostawców, porty testowe oraz ścieżkę negatywną uniemożliwiającą bezpośredni dostęp z warstwy web do bazy danych.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'DNS działa i oba punkty końcowe widnieją na właściwych przełącznikach leaf. Wygenerowana reguła dopasowuje source 443 w kierunku API. SYN klienta używa portu 51000.',
        causes: [
          'Sprawdź klasy consumer i provider, efektywny zakres kontraktu, kierunek subject oraz wdrożone pola filtrów. Zweryfikuj regułę powrotną niezależnie. Obiekt kontraktu w GUI nie dowodzi prawidłowego wdrożenia polityki.'
        ],
        resolution: [
          'Uruchom procesy nasłuchujące na portach API 443 i 8443 z certyfikatami laboratoryjnymi. Zapisz oba testy. W sklonowanym subject ustaw source 443 zamiast destination 443. Porównaj nieudaną krotkę i regułę, a następnie przywróć konfigurację i zweryfikuj wynik negatywny na nieużywanym porcie.',
          'Oczekiwane dowody (symulowane) · Wpis w przód dopasowuje destination 443, a wpis powrotny odwraca kierunek portów. HTTPS działa. Nasłuch testowy na 8443 pozostaje nieosiągalny.',
          'Wycofaj sklonowany subject i przywróć zatwierdzone przypięcia. Zweryfikuj, czy między warstwami aplikacji nie pozostał szeroki tymczasowy kontrakt.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy filtrowanie odwrotne jest tożsame ze stanową zaporą sieciową?',
        a: 'Wpis polityki powrotnej opisuje dozwolone nagłówki. Nie wnioskuj semantyki sesji wyłącznie na podstawie programowania dwukierunkowych filtrów. Zweryfikuj funkcje stanowe platformy osobno.'
      },
      {
        q: 'Dlaczego należy sprawdzać klasy polityk oprócz adresów IP?',
        a: 'Błędne powiązanie EPG zmienia klasy używane do egzekwowania polityki nawet wtedy, gdy adresy i bramy domyślne są poprawne.'
      }
    ],
    labExercise: {
      title: 'Kontrakty ACI • Potwierdzenie semantyki portów consumer i provider',
      objectives: [
        'DNS działa i oba punkty końcowe widnieją na właściwych przełącznikach leaf. Wygenerowana reguła dopasowuje source 443 w kierunku API. SYN klienta używa portu 51000.',
        'Oczekiwane dowody (symulowane) · Wpis w przód dopasowuje destination 443, a wpis powrotny odwraca kierunek portów. HTTPS działa. Nasłuch testowy na 8443 pozostaje nieosiągalny.'
      ],
      steps: [
        'Uruchom procesy nasłuchujące na portach API 443 i 8443 z certyfikatami laboratoryjnymi. Zapisz oba testy. W sklonowanym subject ustaw source 443 zamiast destination 443. Porównaj nieudaną krotkę i regułę, a następnie przywróć konfigurację i zweryfikuj wynik negatywny na nieużywanym porcie.',
        'Wycofaj sklonowany subject i przywróć zatwierdzone przypięcia. Zweryfikuj, czy między warstwami aplikacji nie pozostał szeroki tymczasowy kontrakt.'
      ]
    }
  });

  // =========================================================================
  // 27. aci-l3out
  // =========================================================================
  reg('uk', 'aci-l3out', {
    title: 'ACI L3Out • Розмежування імпорту зовнішніх маршрутів та класифікації безпеки',
    designBrief: 'Передумова: перевіряйте класифікацію підмереж External EPG (`l3extInstP`) окремо від політики імпорту/експорту маршрутів BGP/OSPF. Ризик та відкат: уникайте занадто широкої класифікації 0.0.0.0/0 без чіткого скоупу; відновіть базові списки префіксів і звірте кількість маршрутів на border leaf.',
    expected: 'Simulated evidence (Device tested: 0): Зовнішній маршрутизатор CE бачить зворотний префікс застосунку, а border leaf має маршрут зовнішнього клієнта; лише клієнти з авторизованого External EPG відкривають сервіс.',
    overview: 'Підмережа зовнішнього EPG (External EPG) класифікує трафік для контрактів. Обмін маршрутами залежить від окремих механізмів керування, зокрема політики протоколу та ввімкненого контролю імпорту чи експорту. Вивчений шлях не класифікує автоматично своє джерело як дозволену зовнішню групу.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco ACI • маршрутизований L3Out та VRF у режимі enforced · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть початкову зовнішню політику та відкличте лише тестові оголошення. Порівняйте кількість маршрутів і активні контракти до та після змін.'
      }
    ],
    architectureDetails: [
      'Зовнішній CE 192.0.2.2 → border leaf .1/30 → external EPG → application EPG 10.83.0.20'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Обидві таблиці маршрутизації містять очікувані префікси /24. Лише 10.183.0.128/25 досягає сервісу. Класифікацію EPG було налаштовано тільки для цієї половини.',
        causes: [
          'Порівняйте одне робоче і одне проблемне джерело. Перевірте найточнішу класифікацію зовнішньої підмережі та діючі контракти перед зміною BGP. Якщо натомість відсутній сам маршрут, перевірте політику імпорту, сусіда та розпізнавання next-hop.'
        ],
        resolution: [
          'Використайте клієнтів CE .10 і .140. Почніть із вузької класифікації та порівняйте запити. Виправте external EPG на затверджений /24. Переконайтеся, що обидва працюють, а окремий незатверджений префікс залишається заблокованим. Підтвердіть, що маршрутизація залишалася стабільною впродовж усього тесту.',
          'Очікувані свідчення (змодельовані) · CE бачить зворотний префікс застосунку, а border leaf має маршрут зовнішнього клієнта. Лише клієнти, класифіковані в авторизований external EPG, можуть відкрити тестовий сервіс.',
          'Відновіть початкову зовнішню політику та відкличте лише тестові оголошення. Порівняйте кількість маршрутів і активні контракти до та після змін.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому не варто класифікувати все як 0.0.0.0/0?',
        a: 'Надто широкий клас може охопити непередбачені зовнішні джерела. Використовуйте явні межі відповідальності та враховуйте більш специфічні класифікатори.'
      },
      {
        q: 'Чи може успішний ping із border leaf ввести в оману?',
        a: 'Джерело та контекст політики відрізняються від робочого навантаження тенанта. Тестуйте фактичну ідентичність клієнта та зворотне призначення через розгорнутий контракт.'
      }
    ],
    labExercise: {
      title: 'ACI L3Out • Розмежування імпорту зовнішніх маршрутів та класифікації безпеки',
      objectives: [
        'Обидві таблиці маршрутизації містять очікувані префікси /24. Лише 10.183.0.128/25 досягає сервісу. Класифікацію EPG було налаштовано тільки для цієї половини.',
        'Очікувані свідчення (змодельовані) · CE бачить зворотний префікс застосунку, а border leaf має маршрут зовнішнього клієнта. Лише клієнти, класифіковані в авторизований external EPG, можуть відкрити тестовий сервіс.'
      ],
      steps: [
        'Використайте клієнтів CE .10 і .140. Почніть із вузької класифікації та порівняйте запити. Виправте external EPG на затверджений /24. Переконайтеся, що обидва працюють, а окремий незатверджений префікс залишається заблокованим. Підтвердіть, що маршрутизація залишалася стабільною впродовж усього тесту.',
        'Відновіть початкову зовнішню політику та відкличте лише тестові оголошення. Порівняйте кількість маршрутів і активні контракти до та після змін.'
      ]
    }
  });

  reg('pl', 'aci-l3out', {
    title: 'ACI L3Out • Oddzielenie importu tras zewnętrznych od klasyfikacji bezpieczeństwa',
    designBrief: 'Warunek wstępny: weryfikuj klasyfikację podsieci External EPG (`l3extInstP`) oddzielnie od kontroli importu/eksportu tras BGP/OSPF. Ryzyko i wycofanie: unikaj nadmiernie szerokiej klasyfikacji 0.0.0.0/0 bez jawnego zakresu; przywróć bazowe listy prefiksów i porównaj liczbę tras na border leaf.',
    expected: 'Simulated evidence (Device tested: 0): Zewnętrzny router CE widzi powrotny prefiks aplikacji, a border leaf posiada trasę klienta zewnętrznego; tylko klienci z autoryzowanego External EPG otwierają usługę.',
    overview: 'Podsieć zewnętrznego EPG może klasyfikować ruch na potrzeby kontraktów. Wymiana tras zależy od osobnych mechanizmów kontrolnych, w tym polityki protokołu oraz włączonego egzekwowania importu lub eksportu. Nauczona ścieżka nie klasyfikuje automatycznie swojego źródła jako dozwolonej grupy zewnętrznej.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco ACI • trasowany L3Out i VRF w trybie enforced · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć pierwotną politykę zewnętrzną i wycofaj wyłącznie jednorazowe rozgłoszenia. Porównaj liczbę tras oraz aktywne kontrakty przed i po zmianie.'
      }
    ],
    architectureDetails: [
      'Zewnętrzny CE 192.0.2.2 → border leaf .1/30 → external EPG → application EPG 10.83.0.20'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Obie tabele routingu zawierają oczekiwane prefiksy /24. Tylko 10.183.0.128/25 dociera do usługi. Klasyfikacja EPG została skonfigurowana wyłącznie dla tej połowy.',
        causes: [
          'Porównaj jedno działające i jedno niedziałające źródło. Sprawdź najbardziej szczegółową klasyfikację podsieci zewnętrznej oraz efektywne kontrakty przed zmianą BGP. Jeśli zamiast tego brakuje samej trasy, sprawdź politykę importu, sąsiada i rozwiązywanie next-hop.'
        ],
        resolution: [
          'Użyj klientów CE .10 i .140. Rozpocznij od wąskiej klasyfikacji i porównaj żądania. Skoryguj external EPG na zatwierdzone /24. Zweryfikuj, czy oba działają, a osobny niezatwierdzony prefiks pozostaje zablokowany. Potwierdź, że routing był stabilny przez cały test.',
          'Oczekiwane dowody (symulowane) · CE widzi powrotny prefiks aplikacji, a border leaf ma trasę zewnętrznego klienta. Tylko klienci sklasyfikowani do autoryzowanego external EPG mogą otworzyć usługę testową.',
          'Przywróć pierwotną politykę zewnętrzną i wycofaj wyłącznie jednorazowe rozgłoszenia. Porównaj liczbę tras oraz aktywne kontrakty przed i po zmianie.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego należy unikać klasyfikowania wszystkiego jako 0.0.0.0/0?',
        a: 'Szeroka klasa może objąć nieprzewidziane źródła zewnętrzne. Stosuj jawne granice własności i uwzględniaj bardziej szczegółowe klasyfikatory.'
      },
      {
        q: 'Czy udany ping z border leaf może być mylący?',
        a: 'Źródło i kontekst polityki różnią się od obciążenia tenanta. Przetestuj rzeczywistą tożsamość klienta oraz cel powrotny przez wdrożony kontrakt.'
      }
    ],
    labExercise: {
      title: 'ACI L3Out • Oddzielenie importu tras zewnętrznych od klasyfikacji bezpieczeństwa',
      objectives: [
        'Obie tabele routingu zawierają oczekiwane prefiksy /24. Tylko 10.183.0.128/25 dociera do usługi. Klasyfikacja EPG została skonfigurowana wyłącznie dla tej połowy.',
        'Oczekiwane dowody (symulowane) · CE widzi powrotny prefiks aplikacji, a border leaf ma trasę zewnętrznego klienta. Tylko klienci sklasyfikowani do autoryzowanego external EPG mogą otworzyć usługę testową.'
      ],
      steps: [
        'Użyj klientów CE .10 i .140. Rozpocznij od wąskiej klasyfikacji i porównaj żądania. Skoryguj external EPG na zatwierdzone /24. Zweryfikuj, czy oba działają, a osobny niezatwierdzony prefiks pozostaje zablokowany. Potwierdź, że routing był stabilny przez cały test.',
        'Przywróć pierwotną politykę zewnętrzną i wycofaj wyłącznie jednorazowe rozgłoszenia. Porównaj liczbę tras oraz aktywne kontrakty przed i po zmianie.'
      ]
    }
  });

  // =========================================================================
  // 28. nxos-msite
  // =========================================================================
  reg('uk', 'nxos-msite', {
    title: 'Nexus EVPN Multi-Site • Відокремлення стану DCI від ізоляції майданчика',
    designBrief: 'Передумова: підтримуйте незалежні класи інтерфейсів fabric-tracking і dci-tracking на обох прикордонних шлюзах майданчика, щоб запобігти «чорним дірам» (blackholing) при розділенні. Операційний ризик: сліпе розтягування L2 VNI розширює домени широкомовлення й міграції MAC; обмежуйте L2-розширення лише задокументованими сервісами.',
    expected: 'Simulated evidence (Device tested: 0): Обидва класи лінків (fabric-tracking та dci-tracking) здорові до тесту; при ізоляції останнього локального фабричного лінка BGW-A Anycast VIP відкликається з DCI, а пересилання захищеного тенанта збігається через BGW-B.',
    overview: 'Прикордонний шлюз (BGW) повинен досягати як своєї локальної фабрики, так і віддаленого майданчика. Якщо локальні лінки відмовляють, а міжмайданчикова зв’язність зберігається, подальше притягування віддаленого трафіку до ізольованого шлюзу може створити «чорну діру» (black hole). Механізм відстеження (tracking) повинен точно описувати фактичні домени відмови.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Nexus 9000 NX-OS 10.3(x) • підтримувані border gateways Multi-Site · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Підключайте лінки по одному, дочекайтеся стабілізації сусідів і таблиць маршрутизації, а потім перевірте збалансованість нових потоків та ізоляцію тенантів. Відновіть збережені класифікації інтерфейсів.'
      }
    ],
    architectureDetails: [
      'Leaf майданчика 1 → BGW-A або BGW-B → маршрутизований DCI → BGW майданчика 2 → віддалений leaf'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Віддалені клієнти втрачають частину потоків після локального обслуговування. Сеанси DCI на BGW-A залишаються у стані established попри відсутність чинного локального шляху пересилання.',
        causes: [
          'Проведіть аудит складу об’єктів tracking відповідно до фізичних лінків. Порівняйте локальну досяжність VTEP, оголошення BGW та віддалені next-hop. Перевірте, чи не маскує сторонній живий лінк сумарну локальну відмову.'
        ],
        resolution: [
          'Використайте хости 10.84.0.10 і .20 на двох тестових майданчиках. Зафіксуйте десять потоків та лічильники обох шлюзів. В ізольованій моделі від’єднайте лише віртуальний fabric-аплінк вузла A. Виміряйте відновлення з віддаленого боку через B. Відновіть його перед тестуванням втрати DCI на A. Фіксуйте зміни окремо.',
          'Очікувані свідчення (змодельовані) · Обидва класи лінків справні до початку тестування. При ізоляції останнього локально відстежуваного шляху вузла A пересилання для захищеного тенанта має зійтися через B. Спостерігайте фактичну поведінку відкликання маршрутів на цільовому релізі.',
          'Підключайте лінки по одному, дочекайтеся стабілізації сусідів і таблиць маршрутизації, а потім перевірте збалансованість нових потоків та ізоляцію тенантів. Відновіть збережені класифікації інтерфейсів.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому не варто робити висновок про справність фабрики лише за BGP через DCI?',
        a: 'Віддалений сусід доводить лише наявність шляху керування до шлюзу. Це не може довести, що шлюз усе ще досягає своїх локальних кінцевих пристроїв.'
      },
      {
        q: 'Чи варто розтягувати (stretch) кожен VNI за замовчуванням?',
        a: 'Розширюйте лише сервіси із задокументованою вимогою L2. Менший міжмайданчиковий масштаб знижує спільний flooding, міграцію MAC та зону впливу збоїв.'
      }
    ],
    labExercise: {
      title: 'Nexus EVPN Multi-Site • Відокремлення стану DCI від ізоляції майданчика',
      objectives: [
        'Віддалені клієнти втрачають частину потоків після локального обслуговування. Сеанси DCI на BGW-A залишаються у стані established попри відсутність чинного локального шляху пересилання.',
        'Очікувані свідчення (змодельовані) · Обидва класи лінків справні до початку тестування. При ізоляції останнього локально відстежуваного шляху вузла A пересилання для захищеного тенанта має зійтися через B. Спостерігайте фактичну поведінку відкликання маршрутів на цільовому релізі.'
      ],
      steps: [
        'Використайте хости 10.84.0.10 і .20 на двох тестових майданчиках. Зафіксуйте десять потоків та лічильники обох шлюзів. В ізольованій моделі від’єднайте лише віртуальний fabric-аплінк вузла A. Виміряйте відновлення з віддаленого боку через B. Відновіть його перед тестуванням втрати DCI на A. Фіксуйте зміни окремо.',
        'Підключайте лінки по одному, дочекайтеся стабілізації сусідів і таблиць маршрутизації, а потім перевірте збалансованість нових потоків та ізоляцію тенантів. Відновіть збережені класифікації інтерфейсів.'
      ]
    }
  });

  reg('pl', 'nxos-msite', {
    title: 'Nexus EVPN Multi-Site • Oddzielenie kondycji DCI od izolacji lokalizacji',
    designBrief: 'Warunek wstępny: utrzymuj niezależne klasy interfejsów fabric-tracking i dci-tracking na parze bram granicznych lokalizacji, aby uniknąć czarnych dziur przy izolacji. Ryzyko operacyjne: bezwarunkowe rozciąganie L2 VNI rozszerza domeny rozgłoszeniowe i mobilności MAC; ogranicz rozciąganie L2 do udokumentowanych obciążeń.',
    expected: 'Simulated evidence (Device tested: 0): Obie klasy łączy (fabric-tracking i dci-tracking) są zdrowe przed testem; po odizolowaniu ostatniego lokalnego łącza fabryki na BGW-A Anycast VIP jest wycofywany z DCI, a ruch chronionego tenanta zbiega przez BGW-B.',
    overview: 'Brama graniczna (BGW) musi osiągać swoją lokalną fabrykę oraz zdalną lokalizację. Jeśli łącza lokalne ulegną awarii przy zachowanej łączności międzylokalizacyjnej, dalsze przyciąganie zdalnego ruchu do odizolowanej bramy może utworzyć czarną dziurę. Śledzenie (tracking) musi opisywać rzeczywiste domeny awarii.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Nexus 9000 NX-OS 10.3(x) • wspierane border gateways Multi-Site · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Podłączaj łącza pojedynczo, poczekaj na stabilny stan partnerów i tras, a następnie zweryfikuj zbalansowanie nowych przepływów i izolację tenantów. Przywróć zapisane klasyfikacje interfejsów.'
      }
    ],
    architectureDetails: [
      'Leaf lokalizacji 1 → BGW-A lub BGW-B → trasowane DCI → BGW lokalizacji 2 → zdalny leaf'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Zdalni klienci tracą podzbiór przepływów po lokalnych pracach serwisowych. Sesje DCI na A pozostają w stanie established mimo braku ważnej lokalnej ścieżki przekazywania.',
        causes: [
          'Przeprowadź audyt przynależności do tracking względem łączy fizycznych. Porównaj lokalną osiągalność VTEP, rozgłoszenia BGW oraz zdalne next-hop. Sprawdź, czy niepowiązane działające łącze nie maskuje błędnie zbiorczej awarii lokalnej.'
        ],
        resolution: [
          'Użyj hostów 10.84.0.10 i .20 w dwóch lokalizacjach testowych. Zapisz dziesięć przepływów i liczniki obu bram. W odizolowanym modelu odłącz wyłącznie wirtualne łącze nadrzędne fabryki na A. Zmierz zdalne przełączenie przez B. Przywróć je przed testowaniem utraty DCI na A. Rejestruj zmiany niezależnie.',
          'Oczekiwane dowody (symulowane) · Obie klasy łączy są zdrowe przed testem. Po odizolowaniu ostatniej lokalnej śledzonej ścieżki na A przekazywanie dla chronionego tenanta powinno zbiec się przez B. Zaobserwuj rzeczywiste zachowanie wycofywania tras na docelowej wersji.',
          'Podłączaj łącza pojedynczo, poczekaj na stabilny stan partnerów i tras, a następnie zweryfikuj zbalansowanie nowych przepływów i izolację tenantów. Przywróć zapisane klasyfikacje interfejsów.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego nie należy wnioskować o kondycji fabryki wyłącznie na podstawie BGP przez DCI?',
        a: 'Zdalny sąsiad dowodzi ścieżki sterowania do bramy. Nie może dowieść, że brama nadal osiąga swoje lokalne punkty końcowe.'
      },
      {
        q: 'Czy rozciągałbyś (stretch) każdy VNI domyślnie?',
        a: 'Rozciągaj wyłącznie usługi z udokumentowanym wymaganiem warstwy 2. Mniejszy zakres międzylokalizacyjny ogranicza współdzielone zalewanie, mobilność i ekspozycję na awarie.'
      }
    ],
    labExercise: {
      title: 'Nexus EVPN Multi-Site • Oddzielenie kondycji DCI od izolacji lokalizacji',
      objectives: [
        'Zdalni klienci tracą podzbiór przepływów po lokalnych pracach serwisowych. Sesje DCI na A pozostają w stanie established mimo braku ważnej lokalnej ścieżki przekazywania.',
        'Oczekiwane dowody (symulowane) · Obie klasy łączy są zdrowe przed testem. Po odizolowaniu ostatniej lokalnej śledzonej ścieżki na A przekazywanie dla chronionego tenanta powinno zbiec się przez B. Zaobserwuj rzeczywiste zachowanie wycofywania tras na docelowej wersji.'
      ],
      steps: [
        'Użyj hostów 10.84.0.10 i .20 w dwóch lokalizacjach testowych. Zapisz dziesięć przepływów i liczniki obu bram. W odizolowanym modelu odłącz wyłącznie wirtualne łącze nadrzędne fabryki na A. Zmierz zdalne przełączenie przez B. Przywróć je przed testowaniem utraty DCI na A. Rejestruj zmiany niezależnie.',
        'Podłączaj łącza pojedynczo, poczekaj na stabilny stan partnerów i tras, a następnie zweryfikuj zbalansowanie nowych przepływów i izolację tenantów. Przywróć zapisane klasyfikacje interfejsów.'
      ]
    }
  });

  // =========================================================================
  // 29. mx-registry
  // =========================================================================
  reg('uk', 'mx-registry', {
    title: 'Meraki Auto VPN • Розмежування досяжності реєстру та встановлення тунелю між вузлами',
    overview: 'Вузли MX координуються через реєстр VPN (VPN registry). Успішний зв’язок із Dashboard, успішна реєстрація та працездатний тунель між вузлами — це різні перевірки. Поведінка зовнішнього NAT може перешкоджати стабільним трансляціям адрес попри нормальний доступ до Інтернету.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Meraki MX Auto VPN • ліцензована лабораторія Dashboard, назви статусів залежать від прошивки · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть початкові оголошувані тестові префікси та зовнішню конфігурацію. Переконайтеся, що вузол відновлюється без відкриття сторонніх вхідних сервісів.'
      }
    ],
    architectureDetails: [
      'Філіальний MX → зовнішній NAT → VPN registry ⇄ хаб MX | філія ⇄ зашифрований peer-шлях ⇄ хаб'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'У Dashboard статус зелений, і реєстр відповідає. Один із вузлів ніколи не встановлює з’єднання після заміни зовнішнього маршрутизатора. Змодельовані свідчення показують різні зовнішні трансляції до різних призначень.',
        causes: [
          'Перевірте зареєстровану публічну адресу та порт, напрямок пакетів на WAN, поведінку зовнішнього NAT і статус вузла. Якщо тунель справний, перевірте накладання префіксів, прапорці участі у VPN та політику VPN.'
        ],
        resolution: [
          'Виконайте контрольований HTTPS-запит між лабораторними клієнтами .10 у кожній підмережі /24. Зберіть базові дані з обох мереж Dashboard. Порівняйте стенд інциденту з другим сценарієм, де тунель справний, але LAN філії (spoke) не оголошується. Перемкніть лише прапорець участі тестової LAN і простежте зміну пересилання.',
          'Очікувані свідчення (змодельовані) · Dashboard і реєстр досяжні, а вузол переходить у стан connected. Клієнт філії може звернутися до авторизованого слухача в хабі. Ведіть окремі мітки часу для всіх трьох подій.',
          'Відновіть початкові оголошувані тестові префікси та зовнішню конфігурацію. Переконайтеся, що вузол відновлюється без відкриття сторонніх вхідних сервісів.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи вирішить зміна локальної підмережі невдалу перевірку реєстру?',
        a: 'Зазвичай ні. Зв’язок із реєстром залежить від шляху WAN. Вирішіть цю проблему перед аналізом експортованих приватних префіксів.'
      },
      {
        q: 'Коли варто розглядати ручний NAT traversal?',
        a: 'Якщо автоматичний traversal несумісний із контрольованою зовнішньою схемою NAT, оцініть задокументовану конфігурацію зі стабільним статичним відображенням. Підтвердіть обидві сторони та межі відповідальності перед плануванням змін.'
      }
    ],
    labExercise: {
      title: 'Meraki Auto VPN • Розмежування досяжності реєстру та встановлення тунелю між вузлами',
      objectives: [
        'У Dashboard статус зелений, і реєстр відповідає. Один із вузлів ніколи не встановлює з’єднання після заміни зовнішнього маршрутизатора. Змодельовані свідчення показують різні зовнішні трансляції до різних призначень.',
        'Очікувані свідчення (змодельовані) · Dashboard і реєстр досяжні, а вузол переходить у стан connected. Клієнт філії може звернутися до авторизованого слухача в хабі. Ведіть окремі мітки часу для всіх трьох подій.'
      ],
      steps: [
        'Виконайте контрольований HTTPS-запит між лабораторними клієнтами .10 у кожній підмережі /24. Зберіть базові дані з обох мереж Dashboard. Порівняйте стенд інциденту з другим сценарієм, де тунель справний, але LAN філії (spoke) не оголошується. Перемкніть лише прапорець участі тестової LAN і простежте зміну пересилання.',
        'Відновіть початкові оголошувані тестові префікси та зовнішню конфігурацію. Переконайтеся, що вузол відновлюється без відкриття сторонніх вхідних сервісів.'
      ]
    }
  });

  reg('pl', 'mx-registry', {
    title: 'Meraki Auto VPN • Rozróżnienie osiągalności rejestru od nawiązania połączenia peer',
    overview: 'Urządzenia MX koordynują się za pośrednictwem rejestru VPN (VPN registry). Prawidłowa łączność z Dashboard, udana rejestracja oraz działający tunel peer-to-peer to różne testy. Zachowanie nadrzędnego NAT może uniemożliwić stabilne mapowania mimo poprawnego dostępu do Internetu.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Meraki MX Auto VPN • licencjonowane laboratorium Dashboard, etykiety statusu zależne od firmware · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć pierwotne rozgłaszane prefiksy testowe oraz konfigurację nadrzędną. Potwierdź, że partner odzyskuje łączność bez otwierania niepowiązanych usług przychodzących.'
      }
    ],
    architectureDetails: [
      'Oddział MX → nadrzędny NAT → VPN registry ⇄ koncentrator MX | oddział ⇄ szyfrowana ścieżka peer ⇄ koncentrator'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Dashboard świeci na zielono, a rejestr odpowiada. Jeden partner nigdy nie nawiązuje połączenia po wymianie routera nadrzędnego. Symulowane dowody wykazują różne mapowania zewnętrzne dla różnych celów.',
        causes: [
          'Sprawdź zarejestrowany publiczny adres i port, kierunek pakietów WAN, zachowanie nadrzędnego NAT oraz status partnera. Jeśli tunel jest zdrowy, zbadaj nakładające się prefiksy, flagi udziału oraz politykę VPN.'
        ],
        resolution: [
          'Uruchom kontrolowaną sondę HTTPS między klientami laboratoryjnymi .10 w każdej podsieci /24. Zbierz stan bazowy z obu sieci Dashboard. Porównaj makietę incydentu z drugim scenariuszem pokazującym zdrowy tunel, ale nierozgłoszoną sieć LAN oddziału (spoke). Przełącz wyłącznie flagę udziału jednorazowej sieci LAN i zaobserwuj zmianę przekazywania.',
          'Oczekiwane dowody (symulowane) · Dashboard i rejestr są osiągalne, a partner przechodzi w stan connected. Klient spoke może połączyć się z autoryzowanym procesem nasłuchującym w koncentratorze. Zapisz osobne znaczniki czasu dla wszystkich trzech zdarzeń.',
          'Przywróć pierwotne rozgłaszane prefiksy testowe oraz konfigurację nadrzędną. Potwierdź, że partner odzyskuje łączność bez otwierania niepowiązanych usług przychodzących.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy zmiana lokalnej podsieci rozwiąże nieudany test rejestru?',
        a: 'Zazwyczaj nie. Komunikacja z rejestrem zależy od ścieżki WAN. Rozwiąż ten problem przed analizą eksportowanych prefiksów prywatnych.'
      },
      {
        q: 'Kiedy należy rozważyć ręczny NAT traversal?',
        a: 'Jeśli automatyczny traversal jest niezgodny z kontrolowanym projektem nadrzędnego NAT, oceń udokumentowaną konfigurację stabilnego mapowania. Potwierdź oba końce i odpowiedzialność przed zaplanowaniem zmian.'
      }
    ],
    labExercise: {
      title: 'Meraki Auto VPN • Rozróżnienie osiągalności rejestru od nawiązania połączenia peer',
      objectives: [
        'Dashboard świeci na zielono, a rejestr odpowiada. Jeden partner nigdy nie nawiązuje połączenia po wymianie routera nadrzędnego. Symulowane dowody wykazują różne mapowania zewnętrzne dla różnych celów.',
        'Oczekiwane dowody (symulowane) · Dashboard i rejestr są osiągalne, a partner przechodzi w stan connected. Klient spoke może połączyć się z autoryzowanym procesem nasłuchującym w koncentratorze. Zapisz osobne znaczniki czasu dla wszystkich trzech zdarzeń.'
      ],
      steps: [
        'Uruchom kontrolowaną sondę HTTPS między klientami laboratoryjnymi .10 w każdej podsieci /24. Zbierz stan bazowy z obu sieci Dashboard. Porównaj makietę incydentu z drugim scenariuszem pokazującym zdrowy tunel, ale nierozgłoszoną sieć LAN oddziału (spoke). Przełącz wyłącznie flagę udziału jednorazowej sieci LAN i zaobserwuj zmianę przekazywania.',
        'Przywróć pierwotne rozgłaszane prefiksy testowe oraz konfigurację nadrzędną. Potwierdź, że partner odzyskuje łączność bez otwierania niepowiązanych usług przychodzących.'
      ]
    }
  });

  // =========================================================================
  // 30. mx-ha-vip
  // =========================================================================
  reg('uk', 'mx-ha-vip', {
    title: 'Meraki MX • Розмежування LAN-імпульсів серцебиття (heartbeats) та спільної ідентичності WAN',
    overview: 'Пара маршрутизаторів у режимі routed використовує повідомлення heartbeat у LAN для координації ролей. Віртуальний IP на WAN може зберігати публічну ідентичність під час перемикання, якщо зовнішня адресація це підтримує. Ці два механізми розв’язують різні завдання.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Meraki MX routed warm spare • підтримувана узгоджена пара та доступ до Dashboard · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть живлення основного вузла та підтвердіть стабільність ролей перед підключенням інших лабораторних клієнтів. Поверніть тестові зміни VLAN і адрес через підтримуваний процес у Dashboard.'
      }
    ],
    architectureDetails: [
      'Лабораторні клієнти → access VLAN, що передають heartbeat → пара MX → підмережа провайдера → тестовий слухач',
      'Порівняйте спільну підмережу /29 з індивідуальною адресацією аплінків. Оцініть витрату адрес провайдера, зміни в списках дозволу партнерів та покриття тестами для збоїв LAN проти збоїв WAN.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Обидва пристрої залишаються доступними з хмари, але кожен відображається як active. Нещодавні зміни на комутаторі доступу прибрали спільний шлях пересилання в LAN.',
        causes: [
          'Перевірте досяжність VLAN, стан Spanning Tree та видимість heartbeat від кожного учасника. Не починайте зі зміни WAN VIP. Переконайтеся, що видима подвійна активність є поточною, а не затримкою звітності в Dashboard.'
        ],
        resolution: [
          'Використайте лише два резервні пристрої MX і один тестовий комутатор. Зафіксуйте нормальні оголошення та віддалену вихідну ідентичність. Вимкніть живлення виділеного основного пристрою за затвердженою лабораторною процедурою, засічіть час до першого успішного нового HTTPS-запиту та перевірте зміну ролі. Проаналізуйте стенд із подвійною активністю офлайн, не розриваючи heartbeat між робочими вузлами.',
          'Очікувані свідчення (змодельовані) · Рівно один активний пристрій пересилає трафік, і отримувач бачить спільну адресу за відсутності додаткового зовнішнього NAT. Новий запит виконується успішно після активації резервного вузла. Відновлення наявних застосунків вимірюється окремо.',
          'Відновіть живлення основного вузла та підтвердіть стабільність ролей перед підключенням інших лабораторних клієнтів. Поверніть тестові зміни VLAN і адрес через підтримуваний процес у Dashboard.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Навіщо резервувати три зовнішні адреси?',
        a: 'Кожному пристрою потрібна власна ідентичність аплінка плюс спільний VIP у цій моделі. Перевірте підмережу провайдера та обмеження щодо зовнішніх адрес.'
      },
      {
        q: 'Чи гарантує незмінна публічна IP-адреса безперервність TCP?',
        a: 'Ні. Обробка сесій, збіжність таблиць сусідів і поведінка кінцевих точок залишаються критичними. Відстежуйте встановлені та нові запити окремо.'
      }
    ],
    labExercise: {
      title: 'Meraki MX • Розмежування LAN-імпульсів серцебиття (heartbeats) та спільної ідентичності WAN',
      objectives: [
        'Обидва пристрої залишаються доступними з хмари, але кожен відображається як active. Нещодавні зміни на комутаторі доступу прибрали спільний шлях пересилання в LAN.',
        'Очікувані свідчення (змодельовані) · Рівно один активний пристрій пересилає трафік, і отримувач бачить спільну адресу за відсутності додаткового зовнішнього NAT. Новий запит виконується успішно після активації резервного вузла. Відновлення наявних застосунків вимірюється окремо.'
      ],
      steps: [
        'Використайте лише два резервні пристрої MX і один тестовий комутатор. Зафіксуйте нормальні оголошення та віддалену вихідну ідентичність. Вимкніть живлення виділеного основного пристрою за затвердженою лабораторною процедурою, засічіть час до першого успішного нового HTTPS-запиту та перевірте зміну ролі. Проаналізуйте стенд із подвійною активністю офлайн, не розриваючи heartbeat між робочими вузлами.',
        'Відновіть живлення основного вузла та підтвердіть стабільність ролей перед підключенням інших лабораторних клієнтів. Поверніть тестові зміни VLAN і адрес через підтримуваний процес у Dashboard.'
      ]
    }
  });

  reg('pl', 'mx-ha-vip', {
    title: 'Meraki MX • Oddzielenie sygnałów heartbeat LAN od współdzielonej tożsamości WAN',
    overview: 'Para routerów w trybie routed używa komunikacji heartbeat w sieci LAN do koordynowania ról. Wirtualny adres IP po stronie WAN może zachować publiczną tożsamość przy przełączeniu, jeśli pozwala na to adresacja nadrzędna. Te dwa mechanizmy rozwiązują różne problemy.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Meraki MX routed warm spare • wspierana zgodna para i dostęp do Dashboard · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć zasilanie jednostki podstawowej i potwierdź stabilność ról przed ponownym podłączeniem innych klientów laboratoryjnych. Wycofaj testowe zmiany VLAN i adresów poprzez wspierany proces w Dashboard.'
      }
    ],
    architectureDetails: [
      'Klienci laboratoryjni → sieci access VLAN przenoszące heartbeat → para MX → podsieć operatora → nasłuch testowy',
      'Porównaj wspólną podsieć /29 z indywidualną adresacją łączy nadrzędnych. Oszacuj zużycie adresów operatora, zmiany na listach dozwolonych u partnerów oraz pokrycie testami dla awarii LAN względem awarii WAN.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Oba urządzenia pozostają osiągalne w chmurze, ale każde widnieje jako active. Niedawne zmiany na przełączniku dostępowym usunęły wspólną ścieżkę przekazywania w LAN.',
        causes: [
          'Sprawdź osiągalność VLAN, stan Spanning Tree oraz widoczność heartbeat z perspektywy każdego członka. Nie zaczynaj od zmiany adresów WAN VIP. Zweryfikuj, czy pozorna podwójna aktywność jest bieżąca, a nie wynika z opóźnienia raportowania Dashboard.'
        ],
        resolution: [
          'Użyj wyłącznie dwóch zapasowych jednostek MX i jednego przełącznika testowego. Zapisz normalne rozgłoszenia i zdalną tożsamość źródłową. Odłącz zasilanie dedykowanej jednostki podstawowej zgodnie z zatwierdzoną procedurą laboratoryjną, zmierz czas do pierwszego udanego nowego żądania HTTPS i zweryfikuj zmianę roli. Przeanalizuj makietę dual-active offline bez rozłączania sygnałów heartbeat między działającymi partnerami.',
          'Oczekiwane dowody (symulowane) · Dokładnie jedno aktywne urządzenie przekazuje ruch, a odbiorca widzi wspólny adres przy braku dodatkowego nadrzędnego NAT. Świeże żądanie kończy się sukcesem po aktywacji jednostki zapasowej. Odzyskiwanie istniejących aplikacji jest mierzone niezależnie.',
          'Przywróć zasilanie jednostki podstawowej i potwierdź stabilność ról przed ponownym podłączeniem innych klientów laboratoryjnych. Wycofaj testowe zmiany VLAN i adresów poprzez wspierany proces w Dashboard.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego należy zarezerwować trzy adresy nadrzędne?',
        a: 'W tym modelu każde urządzenie potrzebuje własnej tożsamości łącza nadrzędnego oraz wspólnego adresu VIP. Zweryfikuj podsieć operatora i ograniczenia adresacji nadrzędnej.'
      },
      {
        q: 'Czy stały publiczny adres IP gwarantuje nieprzerwane sesje TCP?',
        a: 'Nie. Obsługa sesji, zbieżność sąsiadów i zachowanie punktów końcowych nadal mają znaczenie. Śledź nawiązane i nowe żądania oddzielnie.'
      }
    ],
    labExercise: {
      title: 'Meraki MX • Oddzielenie sygnałów heartbeat LAN od współdzielonej tożsamości WAN',
      objectives: [
        'Oba urządzenia pozostają osiągalne w chmurze, ale każde widnieje jako active. Niedawne zmiany na przełączniku dostępowym usunęły wspólną ścieżkę przekazywania w LAN.',
        'Oczekiwane dowody (symulowane) · Dokładnie jedno aktywne urządzenie przekazuje ruch, a odbiorca widzi wspólny adres przy braku dodatkowego nadrzędnego NAT. Świeże żądanie kończy się sukcesem po aktywacji jednostki zapasowej. Odzyskiwanie istniejących aplikacji jest mierzone niezależnie.'
      ],
      steps: [
        'Użyj wyłącznie dwóch zapasowych jednostek MX i jednego przełącznika testowego. Zapisz normalne rozgłoszenia i zdalną tożsamość źródłową. Odłącz zasilanie dedykowanej jednostki podstawowej zgodnie z zatwierdzoną procedurą laboratoryjną, zmierz czas do pierwszego udanego nowego żądania HTTPS i zweryfikuj zmianę roli. Przeanalizuj makietę dual-active offline bez rozłączania sygnałów heartbeat między działającymi partnerami.',
        'Przywróć zasilanie jednostki podstawowej i potwierdź stabilność ról przed ponownym podłączeniem innych klientów laboratoryjnych. Wycofaj testowe zmiany VLAN i adresów poprzez wspierany proces w Dashboard.'
      ]
    }
  });

  // =========================================================================
  // 31. sdwan-service-leak
  // =========================================================================
  reg('uk', 'sdwan-service-leak', {
    title: 'Catalyst SD-WAN • Спільне використання DNS між сервісними VPN без об’єднання тенантів',
    overview: 'Сервісний VPN задає контекст маршрутизації. Спільне використання DNS вимагає маршруту до резолвера та зворотного шляху до затверджених клієнтів. Імпорт префіксів не обмежує порти застосунків. Перевіряйте, чи встановлений маршрут залишається локальним, чи редистрибується в оверлей.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Catalyst SD-WAN IOS XE 17.x • потрібна підтримувана функція витоку між сервісними VPN (inter-service-VPN leak) · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть попередню ревізію в Manager і переконайтеся, що обидва імпортовані напрямки зникають одночасно. Перевірте віддалені таблиці OMP на відсутність ненавмисної редистрибуції.'
      }
    ],
    architectureDetails: [
      'Клієнт VPN 10 10.93.1.10 → локальний edge → VPN 20 DNS 10.93.2.53 | VPN 30 виключено'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Точний імпорт /32 не дає результату. Вихідний VPN містить лише підключену мережу 10.93.2.0/24.',
        causes: [
          'Порівняйте записи вихідної таблиці RIB із відповідністю довжини префікса, вихідним протоколом і напрямком політики маршрутизації (route policy). Фільтр імпорту не може створити відсутній host-маршрут (/32). Перевірте зворотний бік окремо.'
        ],
        resolution: [
          'Розгорніть на одному ліцензованому тестовому edge після попереднього перегляду (preview). Виконайте dig @10.93.2.53 lab.example з VPN 10 та VPN 30. Перевірте перехід на TCP з VPN 10 і заблокований контрольний HTTP-запит. Приберіть зворотний імпорт у клоні та порівняйте таймаут із початковою відмовою через відсутній прямий маршрут.',
          'Очікувані свідчення (змодельовані) · VPN 10 має цільовий шлях до DNS, VPN 20 має зворотну досяжність клієнта, а VPN 30 не має відповідного шляху в тестовій моделі. На інші майданчики не потрапляють несподівані оголошення.',
          'Відновіть попередню ревізію в Manager і переконайтеся, що обидва імпортовані напрямки зникають одночасно. Перевірте віддалені таблиці OMP на відсутність ненавмисної редистрибуції.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому не варто імпортувати всю підключену підмережу цілком?',
        a: 'Це розширює досяжність на інші сервісні хости в підмережі. Використовуйте маршрутизований /32 або виділену належним чином обмежену сервісну підмережу з незалежною політикою трафіку.'
      },
      {
        q: 'Що відбувається при перетині адрес тенантів (overlapping addresses)?',
        a: 'Спільна зворотна таблиця може не зуміти обрати правильний тенант. Тримайте сервіси в окремих контекстах або впроваджуйте явне розрізнення адрес джерела (NAT).'
      }
    ],
    labExercise: {
      title: 'Catalyst SD-WAN • Спільне використання DNS між сервісними VPN без об’єднання тенантів',
      objectives: [
        'Точний імпорт /32 не дає результату. Вихідний VPN містить лише підключену мережу 10.93.2.0/24.',
        'Очікувані свідчення (змодельовані) · VPN 10 має цільовий шлях до DNS, VPN 20 має зворотну досяжність клієнта, а VPN 30 не має відповідного шляху в тестовій моделі. На інші майданчики не потрапляють несподівані оголошення.'
      ],
      steps: [
        'Розгорніть на одному ліцензованому тестовому edge після попереднього перегляду (preview). Виконайте dig @10.93.2.53 lab.example з VPN 10 та VPN 30. Перевірте перехід на TCP з VPN 10 і заблокований контрольний HTTP-запит. Приберіть зворотний імпорт у клоні та порівняйте таймаут із початковою відмовою через відсутній прямий маршрут.',
        'Відновіть попередню ревізію в Manager і переконайтеся, що обидва імпортовані напрямки зникають одночасно. Перевірте віддалені таблиці OMP на відсутність ненавмисної редистрибуції.'
      ]
    }
  });

  reg('pl', 'sdwan-service-leak', {
    title: 'Catalyst SD-WAN • Współdzielenie DNS między sieciami Service VPN bez łączenia tenantów',
    overview: 'Service VPN wyznacza kontekst routingu. Współdzielenie DNS wymaga trasy do serwera rozwiązującego oraz ścieżki powrotnej do zatwierdzonych klientów. Import prefiksu nie egzekwuje portów aplikacji. Sprawdź, czy zainstalowana trasa pozostaje lokalna, czy jest redystrybuowana do nakładki.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Catalyst SD-WAN IOS XE 17.x • wymagana wspierana funkcja wycieku między Service VPN · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć poprzednią rewizję w Manager i potwierdź, że oba zaimportowane kierunki znikają jednocześnie. Sprawdź zdalne tabele OMP pod kątem niezamierzonej redystrybucji.'
      }
    ],
    architectureDetails: [
      'Klient VPN 10 10.93.1.10 → lokalny edge → VPN 20 DNS 10.93.2.53 | VPN 30 wykluczony'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Dokładny import /32 nie daje rezultatu. Źródłowy VPN zawiera wyłącznie podłączoną sieć 10.93.2.0/24.',
        causes: [
          'Porównaj wpisy źródłowej tabeli RIB z dopasowaniem długości prefiksu, protokołem źródłowym oraz kierunkiem polityki tras (route policy). Filtr importu nie utworzy brakującej trasy hosta. Sprawdź stronę powrotną osobno.'
        ],
        resolution: [
          'Wdróż zmianę na jednym licencjonowanym testowym edge po podglądzie. Uruchom dig @10.93.2.53 lab.example z VPN 10 oraz 30. Zweryfikuj przejście na TCP z VPN 10 oraz odrzuconą kontrolkę HTTP. Usuń import powrotny w klonie i porównaj przekroczenie czasu z pierwotną awarią braku trasy w przód.',
          'Oczekiwane dowody (symulowane) · VPN 10 ma zamierzoną ścieżkę DNS, VPN 20 ma osiągalność powrotną klienta, a VPN 30 nie ma pasującej ścieżki w modelu testowym. Żadne nieoczekiwane rozgłoszenia nie docierają do innych lokalizacji.',
          'Przywróć poprzednią rewizję w Manager i potwierdź, że oba zaimportowane kierunki znikają jednocześnie. Sprawdź zdalne tabele OMP pod kątem niezamierzonej redystrybucji.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego należy unikać importowania całej podłączonej podsieci?',
        a: 'Rozszerza to osiągalność na inne hosty usługowe. Użyj trasowanego /32 lub dedykowanej, odpowiednio zawężonej podsieci usługowej z niezależną polityką ruchu.'
      },
      {
        q: 'Co dzieje się przy nakładających się adresach tenantów?',
        a: 'Wspólna tabela powrotna może nie być w stanie wybrać właściwego tenanta. Utrzymuj usługi w osobnych kontekstach lub wprowadź celowe rozróżnianie adresu źródłowego.'
      }
    ],
    labExercise: {
      title: 'Catalyst SD-WAN • Współdzielenie DNS między sieciami Service VPN bez łączenia tenantów',
      objectives: [
        'Dokładny import /32 nie daje rezultatu. Źródłowy VPN zawiera wyłącznie podłączoną sieć 10.93.2.0/24.',
        'Oczekiwane dowody (symulowane) · VPN 10 ma zamierzoną ścieżkę DNS, VPN 20 ma osiągalność powrotną klienta, a VPN 30 nie ma pasującej ścieżki w modelu testowym. Żadne nieoczekiwane rozgłoszenia nie docierają do innych lokalizacji.'
      ],
      steps: [
        'Wdróż zmianę na jednym licencjonowanym testowym edge po podglądzie. Uruchom dig @10.93.2.53 lab.example z VPN 10 oraz 30. Zweryfikuj przejście na TCP z VPN 10 oraz odrzuconą kontrolkę HTTP. Usuń import powrotny w klonie i porównaj przekroczenie czasu z pierwotną awarią braku trasy w przód.',
        'Przywróć poprzednią rewizję w Manager i potwierdź, że oba zaimportowane kierunki znikają jednocześnie. Sprawdź zdalne tabele OMP pod kątem niezamierzonej redystrybucji.'
      ]
    }
  });

  // =========================================================================
  // 32. sdwan-omp-scope
  // =========================================================================
  reg('uk', 'sdwan-omp-scope', {
    title: 'Catalyst SD-WAN • Локалізація розгортання централізованої політики маршрутизації',
    overview: 'Вхідна політика керування (inbound control policy) може змінити те, що контролер приймає від майданчика. Вихідна політика формує оголошення для вибраних майданчиків. Помилковий напрямок може видалити префікс філії для всіх отримувачів замість обмеження лише однієї аудиторії.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Catalyst SD-WAN Controller і Manager • маршрутизатори IOS XE WAN edges · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть точну попередню ревізію централізованої політики. Переконайтеся, що обидва отримувачі знову вивчили цільові маршрути, а сусідні VPN залишилися незмінними.'
      }
    ],
    architectureDetails: [
      'Джерело 101 → контролер OMP → отримувачі 102 і 103 у VPN 10'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Після розгортання політики кожен отримувач втрачає префікс, хоча з’єднання керування залишаються встановленими. Контролер більше не приймає його від 101.',
        causes: [
          'Порівняйте вихідне оголошення, приймання на контролері та вивчені маршрути кожного отримувача. Перегляньте прив’язку inbound проти outbound, розгортання site-list та дію за замовчуванням (default action). З’ясуйте, на якому кроці префікс уперше зникає.'
        ],
        resolution: [
          'Використайте три лабораторні edge або експортовані таблиці. Зафіксуйте очікувану матрицю префіксів для 101, 102 і 103. Застосуйте обмежену політику лише до ізольованої фабрики. Порівняйте кожного отримувача та перевірте сторонній маршрут. Додайте на папері узагальнюючий префікс (covering summary) і поясніть, чому заборона все одно може потребувати контролю в площині даних.',
          'Очікувані свідчення (змодельовані) · Майданчик 103 зберігає призначення, 102 втрачає точне оголошення, а обидва зберігають сторонні префікси керування. Тестуйте досяжність окремо, оскільки може залишатися узагальнюючий маршрут.',
          'Відновіть точну попередню ревізію централізованої політики. Переконайтеся, що обидва отримувачі знову вивчили цільові маршрути, а сусідні VPN залишилися незмінними.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому відсутність точного маршруту не є достатнім доказом ізоляції?',
        a: 'Маршрут за замовчуванням або коротший узагальнюючий префікс усе одно може передавати трафік. Перевіряйте фактичне пересилання та використовуйте явну авторизацію трафіку там, де це необхідно.'
      },
      {
        q: 'Як зменшити ризики при розгортанні глобальної політики?',
        a: 'Розкривайте всі посилання на об’єкти перед розгортанням, порівнюйте очікувану матрицю маршрутів для репрезентативних майданчиків і зберігайте перевірену попередню ревізію.'
      }
    ],
    labExercise: {
      title: 'Catalyst SD-WAN • Локалізація розгортання централізованої політики маршрутизації',
      objectives: [
        'Після розгортання політики кожен отримувач втрачає префікс, хоча з’єднання керування залишаються встановленими. Контролер більше не приймає його від 101.',
        'Очікувані свідчення (змодельовані) · Майданчик 103 зберігає призначення, 102 втрачає точне оголошення, а обидва зберігають сторонні префікси керування. Тестуйте досяжність окремо, оскільки може залишатися узагальнюючий маршрут.'
      ],
      steps: [
        'Використайте три лабораторні edge або експортовані таблиці. Зафіксуйте очікувану матрицю префіксів для 101, 102 і 103. Застосуйте обмежену політику лише до ізольованої фабрики. Порівняйте кожного отримувача та перевірте сторонній маршрут. Додайте на папері узагальнюючий префікс (covering summary) і поясніть, чому заборона все одно може потребувати контролю в площині даних.',
        'Відновіть точну попередню ревізію централізованої політики. Переконайтеся, що обидва отримувачі знову вивчили цільові маршрути, а сусідні VPN залишилися незмінними.'
      ]
    }
  });

  reg('pl', 'sdwan-omp-scope', {
    title: 'Catalyst SD-WAN • Ograniczenie zasięgu wdrożenia scentralizowanej polityki routingu',
    overview: 'Przychodząca polityka sterowania (inbound control policy) może zmienić to, co kontroler akceptuje z lokalizacji. Polityka wychodząca kształtuje rozgłoszenia do wybranych lokalizacji. Błędny kierunek może usunąć prefiks oddziału dla każdego odbiorcy zamiast ograniczyć tylko jedno grono.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Catalyst SD-WAN Controller i Manager • routery IOS XE WAN edges · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć dokładną poprzednią rewizję polityki scentralizowanej. Potwierdź, że obaj odbiorcy ponownie nauczyli się zamierzonych tras, a sąsiednie sieci VPN pozostały niezmienione.'
      }
    ],
    architectureDetails: [
      'Źródło 101 → kontroler OMP → odbiorcy 102 i 103 w VPN 10'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Po wdrożeniu polityki każdy odbiorca traci prefiks, podczas gdy połączenia sterowania pozostają nawiązane. Kontroler nie akceptuje go już od 101.',
        causes: [
          'Porównaj rozgłoszenie źródłowe, akceptację kontrolera oraz trasy nauczone przez każdego odbiorcę. Przejrzyj podpięcie inbound kontra outbound, rozwinięcie list site-list oraz akcję domyślną. Ustal, gdzie prefiks znika po raz pierwszy.'
        ],
        resolution: [
          'Użyj trzech routerów brzegowych w laboratorium lub wyeksportowanych tabel. Zapisz oczekiwaną macierz prefiksów dla 101, 102 i 103. Zastosuj zawężoną politykę wyłącznie w odizolowanej fabryce. Porównaj każdego odbiorcę i sprawdź niepowiązaną trasę. Wprowadź na papierze nadrzędny prefiks sumaryczny (covering summary) i wyjaśnij, dlaczego blokada może nadal wymagać egzekwowania w płaszczyźnie danych.',
          'Oczekiwane dowody (symulowane) · Lokalizacja 103 zachowuje cel, 102 traci dokładne rozgłoszenie, a obie zachowują niepowiązane prefiksy sterujące. Przetestuj osiągalność osobno, ponieważ nadrzędne podsumowanie może pozostać.',
          'Przywróć dokładną poprzednią rewizję polityki scentralizowanej. Potwierdź, że obaj odbiorcy ponownie nauczyli się zamierzonych tras, a sąsiednie sieci VPN pozostały niezmienione.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego brak dokładnej trasy nie jest wystarczającym dowodem izolacji?',
        a: 'Trasa domyślna lub krótsza trasa nadrzędna nadal może przenosić ruch. Zweryfikuj przekazywanie i zastosuj jawną autoryzację ruchu tam, gdzie jest to wymagane.'
      },
      {
        q: 'Jak ograniczyć ryzyko w przypadku globalnej polityki?',
        a: 'Rozwiń wszystkie odwołania do obiektów przed wdrożeniem, porównaj oczekiwaną macierz tras dla reprezentatywnych lokalizacji oraz zachowaj przetestowaną poprzednią rewizję.'
      }
    ],
    labExercise: {
      title: 'Catalyst SD-WAN • Ograniczenie zasięgu wdrożenia scentralizowanej polityki routingu',
      objectives: [
        'Po wdrożeniu polityki każdy odbiorca traci prefiks, podczas gdy połączenia sterowania pozostają nawiązane. Kontroler nie akceptuje go już od 101.',
        'Oczekiwane dowody (symulowane) · Lokalizacja 103 zachowuje cel, 102 traci dokładne rozgłoszenie, a obie zachowują niepowiązane prefiksy sterujące. Przetestuj osiągalność osobno, ponieważ nadrzędne podsumowanie może pozostać.'
      ],
      steps: [
        'Użyj trzech routerów brzegowych w laboratorium lub wyeksportowanych tabel. Zapisz oczekiwaną macierz prefiksów dla 101, 102 i 103. Zastosuj zawężoną politykę wyłącznie w odizolowanej fabryce. Porównaj każdego odbiorcę i sprawdź niepowiązaną trasę. Wprowadź na papierze nadrzędny prefiks sumaryczny (covering summary) i wyjaśnij, dlaczego blokada może nadal wymagać egzekwowania w płaszczyźnie danych.',
        'Przywróć dokładną poprzednią rewizję polityki scentralizowanej. Potwierdź, że obaj odbiorcy ponownie nauczyli się zamierzonych tras, a sąsiednie sieci VPN pozostały niezmienione.'
      ]
    }
  });

  // =========================================================================
  // 33. ftd-hairpin
  // =========================================================================
  reg('uk', 'ftd-hairpin', {
    title: 'Secure Firewall • Відновлення опублікованого сервісу в межах одного інтерфейсу (Hairpin NAT)',
    overview: 'Внутрішній користувач розв’язує публічне ім’я у трансльовану адресу на тому ж міжмережевому екрані, що захищає реальний сервер. Обидва напрямки трафіку мають пройти через транслятор. Лише переписування адреси призначення може дозволити серверу відповісти напряму локальному клієнту та зламати початковий кортеж з’єднання.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Secure Firewall Threat Defense під керуванням FMC • перевірте підтримку NAT на встановленому релізі · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відкотіть локалізовані зміни в FMC, розгорніть їх лише на лабораторію та приберіть перевизначення імені. Перевірте початкову поведінку публікації новими з’єднаннями.'
      }
    ],
    architectureDetails: [
      '10.95.0.10 → inside → 192.0.2.50:443 → inside → 10.95.0.20:443 | адреса джерела транслюється в адресу інтерфейсу inside'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Зовнішні клієнти працюють. Внутрішній клієнт отримує SYN-ACK напряму від 10.95.0.20 після надсилання свого SYN на 192.0.2.50.',
        causes: [
          'Спочатку підтвердіть розв’язання імені та початкову адресу призначення. Порівняйте зворотну трансляцію (untranslation), вихідний інтерфейс, рішення доступу та трансльоване джерело. Якщо сервер бачить вихідну адресу клієнта у власній підмережі, перевірте його підключений зворотний маршрут.'
        ],
        resolution: [
          'Виконайте curl --resolve web.lab:443:192.0.2.50 https://web.lab/ із довіреним лабораторним сертифікатом. Порівняйте журнали сервера та таблицю xlate. У збереженому тестовому клоні приберіть трансляцію клієнта і спостерігайте пряме повернення. Відновіть і переконайтеся, що другий неавторизований клієнт залишається заблокованим на опублікованому шляху.',
          'Очікувані свідчення (змодельовані) · Трасування прогнозує вихід через inside і дозволену трансляцію. Реальний сервер бачить 10.95.0.1. Клієнт бачить опублікований вузол. Перевіряйте як реальними даними з’єднання, так і симуляцією.',
          'Відкотіть локалізовані зміни в FMC, розгорніть їх лише на лабораторію та приберіть перевизначення імені. Перевірте початкову поведінку публікації новими з’єднаннями.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому варто розглянути split DNS?',
        a: 'Пряме розв’язання в адресу реального сервера усуває потребу в hairpin-трансляції. Водночас це змінює точку застосування правил доступу й може відкрити прямий трафік у межах однієї підмережі, тому зіставте вимоги безпеки.'
      },
      {
        q: 'Чи доводить packet-tracer, що бекенд прийняв TLS?',
        a: 'Він моделює рішення щодо пересилання. Окремо перевіряйте реальний сертифікат, слухач, зворотний шлях і відповідь застосунку.'
      }
    ],
    labExercise: {
      title: 'Secure Firewall • Відновлення опублікованого сервісу в межах одного інтерфейсу (Hairpin NAT)',
      objectives: [
        'Зовнішні клієнти працюють. Внутрішній клієнт отримує SYN-ACK напряму від 10.95.0.20 після надсилання свого SYN на 192.0.2.50.',
        'Очікувані свідчення (змодельовані) · Трасування прогнозує вихід через inside і дозволену трансляцію. Реальний сервер бачить 10.95.0.1. Клієнт бачить опублікований вузол. Перевіряйте як реальними даними з’єднання, так і симуляцією.'
      ],
      steps: [
        'Виконайте curl --resolve web.lab:443:192.0.2.50 https://web.lab/ із довіреним лабораторним сертифікатом. Порівняйте журнали сервера та таблицю xlate. У збереженому тестовому клоні приберіть трансляцію клієнта і спостерігайте пряме повернення. Відновіть і переконайтеся, що другий неавторизований клієнт залишається заблокованим на опублікованому шляху.',
        'Відкотіть локалізовані зміни в FMC, розгорніть їх лише на лабораторію та приберіть перевизначення імені. Перевірте початкову поведінку публікації новими з’єднаннями.'
      ]
    }
  });

  reg('pl', 'ftd-hairpin', {
    title: 'Secure Firewall • Przywrócenie publikowanej usługi na tym samym interfejsie (Hairpin NAT)',
    overview: 'Użytkownik wewnętrzny rozwiązuje nazwę publiczną na adres tłumaczony na tej samej zaporze, która chroni rzeczywisty serwer. Oba kierunki muszą przejść przez translator. Samo przepisanie celu może pozwolić serwerowi odpowiedzieć bezpośrednio do lokalnego klienta i zerwać pierwotną krotkę.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Secure Firewall Threat Defense zarządzany przez FMC • zweryfikuj wsparcie NAT na zainstalowanej wersji · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Wycofaj zawężone zmiany FMC, wdróż je wyłącznie do laboratorium i usuń nadpisanie nazwy. Zweryfikuj pierwotne zachowanie publikacji za pomocą nowych połączeń.'
      }
    ],
    architectureDetails: [
      '10.95.0.10 → inside → 192.0.2.50:443 → inside → 10.95.0.20:443 | adres źródłowy tłumaczony na interfejs inside'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Klienci zewnętrzni działają. Klient wewnętrzny otrzymuje SYN-ACK bezpośrednio od 10.95.0.20 po wysłaniu swojego SYN na 192.0.2.50.',
        causes: [
          'Najpierw potwierdź rozwiązywanie nazwy i pierwotny cel. Porównaj odwrotne tłumaczenie (untranslation), interfejs wyjściowy, decyzję dostępu oraz przetłumaczone źródło. Jeśli serwer widzi oryginalnego klienta w swojej własnej podsieci, sprawdź jego podłączoną trasę powrotną.'
        ],
        resolution: [
          'Uruchom curl --resolve web.lab:443:192.0.2.50 https://web.lab/ z zaufanym certyfikatem laboratoryjnym. Porównaj logi serwera i stan xlate. W zapisanym klonie testowym pomiń tłumaczenie klienta i zaobserwuj bezpośredni powrót. Przywróć konfigurację i zweryfikuj, czy drugi nieautoryzowany klient pozostaje zablokowany na publikowanej ścieżce.',
          'Oczekiwane dowody (symulowane) · Ślad przewiduje wyjście przez inside oraz dozwoloną translację. Rzeczywisty serwer widzi 10.95.0.1. Klient widzi publikowanego partnera. Weryfikuj zarówno rzeczywistymi dowodami połączenia, jak i symulacją.',
          'Wycofaj zawężone zmiany FMC, wdróż je wyłącznie do laboratorium i usuń nadpisanie nazwy. Zweryfikuj pierwotne zachowanie publikacji za pomocą nowych połączeń.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego warto rozważyć split DNS?',
        a: 'Rozwiązywanie bezpośrednio na rzeczywisty serwer eliminuje translację hairpin. Zmienia to jednak egzekwowanie dostępu i może odsłonić bezpośredni ruch w tej samej podsieci, więc porównaj wymagania bezpieczeństwa.'
      },
      {
        q: 'Czy packet-tracer dowodzi, że backend zaakceptował TLS?',
        a: 'Modeluje on decyzje przekazywania. Niezależnie zweryfikuj rzeczywisty certyfikat, proces nasłuchujący, ścieżkę powrotną i odpowiedź aplikacji.'
      }
    ],
    labExercise: {
      title: 'Secure Firewall • Przywrócenie publikowanej usługi na tym samym interfejsie (Hairpin NAT)',
      objectives: [
        'Klienci zewnętrzni działają. Klient wewnętrzny otrzymuje SYN-ACK bezpośrednio od 10.95.0.20 po wysłaniu swojego SYN na 192.0.2.50.',
        'Oczekiwane dowody (symulowane) · Ślad przewiduje wyjście przez inside oraz dozwoloną translację. Rzeczywisty serwer widzi 10.95.0.1. Klient widzi publikowanego partnera. Weryfikuj zarówno rzeczywistymi dowodami połączenia, jak i symulacją.'
      ],
      steps: [
        'Uruchom curl --resolve web.lab:443:192.0.2.50 https://web.lab/ z zaufanym certyfikatem laboratoryjnym. Porównaj logi serwera i stan xlate. W zapisanym klonie testowym pomiń tłumaczenie klienta i zaobserwuj bezpośredni powrót. Przywróć konfigurację i zweryfikuj, czy drugi nieautoryzowany klient pozostaje zablokowany na publikowanej ścieżce.',
        'Wycofaj zawężone zmiany FMC, wdróż je wyłącznie do laboratorium i usuń nadpisanie nazwy. Zweryfikuj pierwotne zachowanie publikacji za pomocą nowych połączeń.'
      ]
    }
  });

  // =========================================================================
  // 34. fmc-log-end
  // =========================================================================
  reg('uk', 'fmc-log-end', {
    title: 'FMC • Пояснення відсутності полів застосунку та байтів у подіях з’єднань',
    overview: 'Подія початку з’єднання (beginning event) фіксує те, що було відомо в момент старту. Ідентичність застосунку та підсумкові обсяги можуть з’явитися пізніше. Тривала сесія може створювати ілюзію втрати телеметрії при логуванні лише завершення (end-only), доки з’єднання не закриється.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Secure Firewall Management Center 7.3 • логування з’єднань керованого FTD · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть початкову політику логування та розгорніть перевірену ревізію. Зупиніть тестовий слухач і зберігайте лише знеособлені зразки подій.'
      }
    ],
    architectureDetails: [
      'Клієнт 10.96.0.10 → правило доступу FTD → сервер 10.97.0.20 → конвеєр подій → FMC'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Інформаційна панель рахує дві транзакції, тоді як вебсервер фіксує одне передавання. Одна подія не має змістовного підсумку байтів.',
        causes: [
          'Порівняйте ідентифікатори з’єднань (де доступно), початковий кортеж (tuple), пристрій та час. Перевірте налаштовані точки логування (початок/кінець) і затримку доставки подій. Якщо подія завершення не з’являється, перевірте активний стан з’єднання та фактично спрацьоване правило перед діагностикою сховища.'
        ],
        resolution: [
          'Роздайте тестовий файл відомого розміру. Запустіть обмежене за швидкістю завантаження HTTPS, перевірте активне з’єднання та початкову подію, а потім закрийте з’єднання й перевірте пізніші поля. Порівняйте з випробуванням у режимі end-only та порахуйте логічні сесії. Не прирівнюйте підсумки на рівні пакетів до розміру файлу застосунку.',
          'Очікувані свідчення (змодельовані) · Для прийнятої тестової сесії рання подія може не мати фінальної ідентичності та підсумків байтів. Пізніша подія надає додатковий контекст після закриття та доставки події. Розглядайте кілька записів як спостереження одного потоку.',
          'Відновіть початкову політику логування та розгорніть перевірену ревізію. Зупиніть тестовий слухач і зберігайте лише знеособлені зразки подій.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Коли логування початку з’єднання (beginning logging) є корисним?',
        a: 'Воно дає ранні свідчення для тривалих активностей, де очікування закриття затримало б реагування. Збалансуйте це з навантаженням на обробку подій і неповною початковою класифікацією.'
      },
      {
        q: 'Чому звіт у режимі end-only може відставати навіть після виходу клієнта?',
        a: 'Пристрій може утримувати стан до завершення таймауту, а потім поставити подію в чергу та передати її. Порівнюйте життєвий цикл у міжмережевому екрані та мітки часу колектора окремо.'
      }
    ],
    labExercise: {
      title: 'FMC • Пояснення відсутності полів застосунку та байтів у подіях з’єднань',
      objectives: [
        'Інформаційна панель рахує дві транзакції, тоді як вебсервер фіксує одне передавання. Одна подія не має змістовного підсумку байтів.',
        'Очікувані свідчення (змодельовані) · Для прийнятої тестової сесії рання подія може не мати фінальної ідентичності та підсумків байтів. Пізніша подія надає додатковий контекст після закриття та доставки події. Розглядайте кілька записів як спостереження одного потоку.'
      ],
      steps: [
        'Роздайте тестовий файл відомого розміру. Запустіть обмежене за швидкістю завантаження HTTPS, перевірте активне з’єднання та початкову подію, а потім закрийте з’єднання й перевірте пізніші поля. Порівняйте з випробуванням у режимі end-only та порахуйте логічні сесії. Не прирівнюйте підсумки на рівні пакетів до розміру файлу застосунку.',
        'Відновіть початкову політику логування та розгорніть перевірену ревізію. Зупиніть тестовий слухач і зберігайте лише знеособлені зразки подій.'
      ]
    }
  });

  reg('pl', 'fmc-log-end', {
    title: 'FMC • Wyjaśnienie brakujących pól aplikacji i bajtów w zdarzeniach połączeń',
    overview: 'Zdarzenie początku (beginning event) zapisuje to, co było znane w chwili rozpoczęcia połączenia. Tożsamość aplikacji oraz sumy mogą stać się dostępne później. Długotrwała sesja może sprawiać, że raportowanie wyłącznie zakończenia (end-only) wygląda na brak telemetrii do momentu zamknięcia połączenia.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Secure Firewall Management Center 7.3 • logowanie połączeń zarządzanego FTD · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć pierwotną politykę logowania i wdróż przejrzaną rewizję. Zatrzymaj nasłuch testowy i zachowaj wyłącznie zanonimizowane próbki zdarzeń.'
      }
    ],
    architectureDetails: [
      'Klient 10.96.0.10 → reguła dostępu FTD → serwer 10.97.0.20 → potok zdarzeń → FMC'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Panel zlicza dwie transakcje, podczas gdy serwer WWW rejestruje jeden transfer. Jedno zdarzenie nie ma miarodajnej sumy bajtów.',
        causes: [
          'Porównaj identyfikatory połączeń (tam gdzie są dostępne), krotkę inicjującą, urządzenie oraz czas. Sprawdź skonfigurowane punkty logowania i opóźnienie dostarczania zdarzeń. Jeśli nie pojawia się zdarzenie końcowe, sprawdź stan aktywny oraz faktycznie dopasowaną regułę przed diagnozowaniem przestrzeni dyskowej.'
        ],
        resolution: [
          'Udostępnij plik testowy o znanym rozmiarze. Rozpocznij dławione pobieranie HTTPS, sprawdź aktywne połączenie i zdarzenie początkowe, a następnie zamknij połączenie i zbadaj późniejsze pola. Porównaj z próbą end-only i policz sesje logiczne. Nie utożsamiaj sum na poziomie pakietów z rozmiarem pliku aplikacji.',
          'Oczekiwane dowody (symulowane) · Dla zaakceptowanej sesji testowej wczesne zdarzenie może nie zawierać finalnej tożsamości i sum bajtów. Późniejsze zdarzenie dostarcza dodatkowy kontekst po zamknięciu i dostarczeniu zdarzenia. Traktuj wiele rekordów jako obserwacje jednego przepływu.',
          'Przywróć pierwotną politykę logowania i wdróż przejrzaną rewizję. Zatrzymaj nasłuch testowy i zachowaj wyłącznie zanonimizowane próbki zdarzeń.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Kiedy logowanie początku połączenia (beginning logging) jest użyteczne?',
        a: 'Dostarcza wcześniejszych dowodów dla długotrwałej aktywności, gdzie czekanie na zamknięcie opóźniłoby reakcję. Zrównoważ to z obciążeniem zdarzeniami i niekompletną wstępną klasyfikacją.'
      },
      {
        q: 'Dlaczego raport end-only może się opóźniać nawet po zakończeniu pracy klienta?',
        a: 'Urządzenie może utrzymywać stan do wygaśnięcia limitu czasu, a następnie zakolejkować i przesłać zdarzenie. Porównuj cykl życia na zaporze i znaczniki czasu kolektora niezależnie.'
      }
    ],
    labExercise: {
      title: 'FMC • Wyjaśnienie brakujących pól aplikacji i bajtów w zdarzeniach połączeń',
      objectives: [
        'Panel zlicza dwie transakcje, podczas gdy serwer WWW rejestruje jeden transfer. Jedno zdarzenie nie ma miarodajnej sumy bajtów.',
        'Oczekiwane dowody (symulowane) · Dla zaakceptowanej sesji testowej wczesne zdarzenie może nie zawierać finalnej tożsamości i sum bajtów. Późniejsze zdarzenie dostarcza dodatkowy kontekst po zamknięciu i dostarczeniu zdarzenia. Traktuj wiele rekordów jako obserwacje jednego przepływu.'
      ],
      steps: [
        'Udostępnij plik testowy o znanym rozmiarze. Rozpocznij dławione pobieranie HTTPS, sprawdź aktywne połączenie i zdarzenie początkowe, a następnie zamknij połączenie i zbadaj późniejsze pola. Porównaj z próbą end-only i policz sesje logiczne. Nie utożsamiaj sum na poziomie pakietów z rozmiarem pliku aplikacji.',
        'Przywróć pierwotną politykę logowania i wdróż przejrzaną rewizję. Zatrzymaj nasłuch testowy i zachowaj wyłącznie zanonimizowane próbki zdarzeń.'
      ]
    }
  });

  // =========================================================================
  // 35. xe-netconf-schema
  // =========================================================================
  reg('uk', 'xe-netconf-schema', {
    title: 'Оновлення IOS XE • Виявлення зміненого контракту моделі NETCONF',
    overview: 'Успішний обмін NETCONF hello підтверджує сесію та оголошені можливості (capabilities). Він не гарантує конкретної ревізії нативної моделі або того, що старіший XML-фільтр усе ще звертається до очікуваних даних. Збирайте свідчення схеми до оновлення парку колекторів.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'IOS XE 17.18.x NETCONF • авторизована пісочниця лише для читання · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Закрийте сесію лише для читання, видаліть знеособлені тестові артефакти після завершення та зберігайте попередній парсер, доки обидві гілки образів не пройдуть перевірку. Запис на пристрій не потрібен.'
      }
    ],
    architectureDetails: [
      'Колектор лише для читання → NETCONF hello → інвентар підтримуваних модулів → фільтровані робочі дані → контракт парсера'
    ],
    cliTitles: [
      'Лише лабораторія · конфігурація або стенд',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Після зміни образу колектор позначає кожен пристрій як безіменний. Автентифікація працює, а навмисно хибний простір імен (namespace) відтворює порожні дані або XML-помилку.',
        causes: [
          'Порівняйте сирі знеособлені відповіді перед парсингом. Перевірте URI просторів імен, ревізії модулів, непідтримувані шляхи та авторизацію даних. Відрізняйте порожню відповідь від фактично безіменного пристрою перед оновленням інвентаря.'
        ],
        resolution: [
          'Захопіть базовий hello та одну відповідь hostname у режимі лише для читання. Локально відтворіть із зміненим XML-префіксом, але незмінним URI, та перевірте парсинг із урахуванням просторів імен. Потім змініть URI. Вимагайте, щоб колектор помістив запис у карантин і зберіг останню валідну ідентичність. Порівняйте підтримувані модулі після лабораторного оновлення.',
          'Очікувані свідчення (змодельовані) · Відповідь містить цільовий hostname у нативному просторі імен. Успішний порожній контейнер даних має провалювати перевірку обов’язкового поля. Помилка rpc-error потребує окремої класифікації.',
          'Закрийте сесію лише для читання, видаліть знеособлені тестові артефакти після завершення та зберігайте попередній парсер, доки обидві гілки образів не пройдуть перевірку. Запис на пристрій не потрібен.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому не варто зіставляти буквальний XML-префікс?',
        a: 'Префікси є локальними псевдонімами й можуть змінюватися між відповідями. Зіставляйте URI простору імен та ім’я елемента, щоб зберегти семантику.'
      },
      {
        q: 'Як би ви організували контрольований допуск (gating) при розгортанні образу?',
        a: 'Запускайте відомі обов’язкові операції читання на канарейковому (canary) вузлі, порівнюйте свідчення схеми та відхиляйте тиху втрату полів перед виведенням попереднього шляху колектора.'
      }
    ],
    labExercise: {
      title: 'Оновлення IOS XE • Виявлення зміненого контракту моделі NETCONF',
      objectives: [
        'Після зміни образу колектор позначає кожен пристрій як безіменний. Автентифікація працює, а навмисно хибний простір імен (namespace) відтворює порожні дані або XML-помилку.',
        'Очікувані свідчення (змодельовані) · Відповідь містить цільовий hostname у нативному просторі імен. Успішний порожній контейнер даних має провалювати перевірку обов’язкового поля. Помилка rpc-error потребує окремої класифікації.'
      ],
      steps: [
        'Захопіть базовий hello та одну відповідь hostname у режимі лише для читання. Локально відтворіть із зміненим XML-префіксом, але незмінним URI, та перевірте парсинг із урахуванням просторів імен. Потім змініть URI. Вимагайте, щоб колектор помістив запис у карантин і зберіг останню валідну ідентичність. Порівняйте підтримувані модулі після лабораторного оновлення.',
        'Закрийте сесію лише для читання, видаліть знеособлені тестові артефакти після завершення та зберігайте попередній парсер, доки обидві гілки образів не пройдуть перевірку. Запис на пристрій не потрібен.'
      ]
    }
  });

  reg('pl', 'xe-netconf-schema', {
    title: 'Aktualizacje IOS XE • Wykrywanie zmienionego kontraktu modelu NETCONF',
    overview: 'Udane powitanie NETCONF hello potwierdza sesję oraz rozgłaszane możliwości (capabilities). Nie gwarantuje konkretnej rewizji modelu natywnego ani tego, że starszy filtr XML nadal wskazuje oczekiwane dane. Zbierz dowody schematu przed aktualizacją floty kolektorów.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'IOS XE 17.18.x NETCONF • autoryzowane środowisko testowe tylko do odczytu · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Zamknij sesję tylko do odczytu, usuń zanonimizowane artefakty testowe po zakończeniu i zachowaj poprzedni parser do czasu, aż obie rodziny obrazów przejdą testy. Zapis na urządzenie nie jest wymagany.'
      }
    ],
    architectureDetails: [
      'Kolektor tylko do odczytu → NETCONF hello → inwentarz wspieranych modułów → filtrowane dane robocze → kontrakt parsera'
    ],
    cliTitles: [
      'Tylko laboratorium · konfiguracja lub makieta',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Po zmianie obrazu kolektor zgłasza każde urządzenie jako nienazwane. Uwierzytelnianie działa, a celowo błędna przestrzeń nazw (namespace) odtwarza puste dane lub błąd XML.',
        causes: [
          'Porównaj surowe zanonimizowane odpowiedzi przed parsowaniem. Sprawdź URI przestrzeni nazw, rewizje modułów, nieobsługiwane ścieżki oraz autoryzację danych. Odróżnij pustą odpowiedź od faktycznie nienazwanego urządzenia przed aktualizacją inwentarza.'
        ],
        resolution: [
          'Przechwyć bazowe hello oraz jedną odpowiedź hostname tylko do odczytu. Odtwórz lokalnie ze zmienionym prefiksem XML, ale niezmienionym URI, i zweryfikuj parsowanie świadome przestrzeni nazw. Następnie zmień URI. Wymuś, aby kolektor poddał rekord kwarantannie i zachował ostatnią prawidłową tożsamość. Porównaj wspierane moduły po aktualizacji laboratoryjnej.',
          'Oczekiwane dowody (symulowane) · Odpowiedź zawiera zamierzony hostname w natywnej przestrzeni nazw. Udany pusty kontener danych musi nie przejść kontroli pola obowiązkowego. Błąd rpc-error wymaga osobnej klasyfikacji.',
          'Zamknij sesję tylko do odczytu, usuń zanonimizowane artefakty testowe po zakończeniu i zachowaj poprzedni parser do czasu, aż obie rodziny obrazów przejdą testy. Zapis na urządzenie nie jest wymagany.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego należy unikać dopasowywania dosłownego prefiksu XML?',
        a: 'Prefiksy są lokalnymi aliasami i mogą zmieniać się między odpowiedziami. Dopasowuj URI przestrzeni nazw oraz nazwę elementu, aby zachować semantykę.'
      },
      {
        q: 'Jak zabezpieczyłbyś bramkowanie (gating) przy wdrażaniu obrazu?',
        a: 'Uruchamiaj znane obowiązkowe odczyty na urządzeniu kanarkowym (canary), porównuj dowody schematu i odrzucaj cichą utratę pól przed wycofaniem poprzedniej ścieżki kolektora.'
      }
    ],
    labExercise: {
      title: 'Aktualizacje IOS XE • Wykrywanie zmienionego kontraktu modelu NETCONF',
      objectives: [
        'Po zmianie obrazu kolektor zgłasza każde urządzenie jako nienazwane. Uwierzytelnianie działa, a celowo błędna przestrzeń nazw (namespace) odtwarza puste dane lub błąd XML.',
        'Oczekiwane dowody (symulowane) · Odpowiedź zawiera zamierzony hostname w natywnej przestrzeni nazw. Udany pusty kontener danych musi nie przejść kontroli pola obowiązkowego. Błąd rpc-error wymaga osobnej klasyfikacji.'
      ],
      steps: [
        'Przechwyć bazowe hello oraz jedną odpowiedź hostname tylko do odczytu. Odtwórz lokalnie ze zmienionym prefiksem XML, ale niezmienionym URI, i zweryfikuj parsowanie świadome przestrzeni nazw. Następnie zmień URI. Wymuś, aby kolektor poddał rekord kwarantannie i zachował ostatnią prawidłową tożsamość. Porównaj wspierane moduły po aktualizacji laboratoryjnej.',
        'Zamknij sesję tylko do odczytu, usuń zanonimizowane artefakty testowe po zakończeniu i zachowaj poprzedni parser do czasu, aż obie rodziny obrazów przejdą testy. Zapis na urządzenie nie jest wymagany.'
      ]
    }
  });

  // =========================================================================
  // 36. cat-spare-matrix
  // =========================================================================
  reg('uk', 'cat-spare-matrix', {
    title: 'Відсіювання несумісного холодного резерву до простою виробництва',
    overview: 'Одна пакувальна лінія працює на одному вцілілому комутаторі доступу. Команда заміни має 25-хвилинне вікно. Аплінк на передній панелі не формує фабрику стеку. Справний аплінк не може довести сумісність із міжз’єднанням учасників стеку.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco C9200L-48P-4G · IOS XE 17.12 кандидат, лише апаратна специфікація · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Припиняйте роботи до підключення кабелів при будь-якій невідповідності. Збережіть вцілілого учасника та збережену карту портів. Забезпечте незалежний доступ до керування.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Сканери → вцілілий C9200L → рівень розподілу. Резервний комутатор на стенді підготовки.',
      'Оберіть по одному резервному пристрою на сумісний пул для трьох заводів. Врахуйте час доставки та вартість роботи без резервування.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · гаряче стекування може перезавантажити учасника або змінити права власності. Тримайте резервний комутатор електрично ізольованим.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Портал інвентаризації позначає два пристрої сімейства Catalyst 9200 як взаємозамінні.',
        causes: [
          'Невідповідне сімейство стекування, відсутній комплект (kit), несумісний образ або хибний підготовлений номер учасника (provisioned number).'
        ],
        resolution: [
          'Зчитайте PID шасі з фізичних наклейок та інвентаря. Порівняйте рядки підтримки стекування перед перевіркою гілки ПЗ, ліцензії, нумерації портів, живлення та бюджету PoE. Звірте обидва кінці кожного кабелю зі специфікацією (BOM).',
          'Змодельовані спостереження\nПорівняння інвентаря | встановлено C9200L-48P-4G | резерв C9200-48P\nПідготовка | два різні парт-номери комплектів стекування',
          'Група C9200L використовує StackWise-80. Цей модульний резерв C9200 перебуває поза її підтримуваним набором учасників. Оновлення ПЗ не може змінити апаратне сімейство.',
          'Підготуйте підтримувану ідентичну модель серії L та комплект C9200L-STACK-KIT, узгодьте образ і ліцензію офлайн, а потім відпрацюйте нумерацію та замикання кільця на окремій парі.',
          'Закуповуйте за точним PID, комплектом, образом, ліцензією та параметрами живлення. Перевіряйте заміни перед відправленням.',
          'Очікувані свідчення (змодельовані) · Вимагайте очікуваної прив’язки серійного номера до учасника та резервних лінків стеку. Подайте живлення на тестовий кінцевий пристрій та виміряйте відновлення DHCP і застосунку після однієї затвердженої втрати тестового лінка.',
          'Припиняйте роботи до підключення кабелів при будь-якій невідповідності. Збережіть вцілілого учасника та збережену карту портів. Забезпечте незалежний доступ до керування.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому варто відхилити модульний 9200, навіть коли його ПЗ збігається?',
        a: 'Однаковий образ ПЗ не створює підтримуваної комбінації стекування. Перевіряйте належність до сімейства перед підготовкою ПЗ.'
      },
      {
        q: 'Що все ще може відмовити після того, як резерв приєднався до стеку?',
        a: 'Хибна нумерація може застосувати чужу конфігурацію інтерфейсів. Перевірте ідентичність портів, PoE та роботу кінцевого пристрою.'
      }
    ],
    labExercise: {
      title: 'Відсіювання несумісного холодного резерву до простою виробництва',
      objectives: [
        'Портал інвентаризації позначає два пристрої сімейства Catalyst 9200 як взаємозамінні.',
        'Очікувані свідчення (змодельовані) · Вимагайте очікуваної прив’язки серійного номера до учасника та резервних лінків стеку. Подайте живлення на тестовий кінцевий пристрій та виміряйте відновлення DHCP і застосунку після однієї затвердженої втрати тестового лінка.'
      ],
      steps: [
        'Зчитайте PID шасі з фізичних наклейок та інвентаря. Порівняйте рядки підтримки стекування перед перевіркою гілки ПЗ, ліцензії, нумерації портів, живлення та бюджету PoE. Звірте обидва кінці кожного кабелю зі специфікацією (BOM).',
        'Змодельовані спостереження\nПорівняння інвентаря | встановлено C9200L-48P-4G | резерв C9200-48P\nПідготовка | два різні парт-номери комплектів стекування',
        'Група C9200L використовує StackWise-80. Цей модульний резерв C9200 перебуває поза її підтримуваним набором учасників. Оновлення ПЗ не може змінити апаратне сімейство.',
        'Підготуйте підтримувану ідентичну модель серії L та комплект C9200L-STACK-KIT, узгодьте образ і ліцензію офлайн, а потім відпрацюйте нумерацію та замикання кільця на окремій парі.',
        'Закуповуйте за точним PID, комплектом, образом, ліцензією та параметрами живлення. Перевіряйте заміни перед відправленням.',
        'Припиняйте роботи до підключення кабелів при будь-якій невідповідності. Збережіть вцілілого учасника та збережену карту портів. Забезпечте незалежний доступ до керування.'
      ]
    }
  });

  reg('pl', 'cat-spare-matrix', {
    title: 'Odrzucenie niezgodnego zimnego zapasu przed przestojem zakładu',
    overview: 'Jedna linia pakująca działa na jednym pozostałym przełączniku dostępowym. Zespół wymiany ma 25-minutowe okno. Uplink na panelu przednim nie tworzy fabryki stosu. Działający uplink nie dowodzi zgodności z połączeniem międzymodułowym stosu.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco C9200L-48P-4G · kandydat IOS XE 17.12, wyłącznie karta katalogowa sprzętu · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przerwij przed podłączeniem okablowania w razie jakiejkolwiek niezgodności. Chroń ocalałego członka i zapisaną mapę portów. Zachowaj niezależny dostęp do zarządzania.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Skanery → ocalały C9200L → dystrybucja. Urządzenie zapasowe w przygotowaniu.',
      'Dobierz po jednym urządzeniu zapasowym na zgodną pulę dla trzech fabryk. Uwzględnij czas transportu oraz koszt pracy bez redundancji.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · łączenie stosu na żywo może zrestartować członka lub zmienić własność. Utrzymuj zapas elektrycznie odizolowany.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Portal inwentaryzacyjny wymienia dwa urządzenia rodziny Catalyst 9200 jako zamienne.',
        causes: [
          'Niewłaściwa rodzina stosowania, brakujący zestaw montażowy, niezgodny obraz lub błędny zaprogramowany numer członka (provisioned number).'
        ],
        resolution: [
          'Odczytaj PID obudowy z fizycznych etykiet i inwentarza. Porównaj wiersze wsparcia stosowania przed sprawdzeniem gałęzi oprogramowania, licencji, numeracji portów, zasilania oraz budżetu PoE. Porównaj oba końce każdego kabla ze specyfikacją materiałową (BOM).',
          'Symulowane obserwacje\nRóżnica inwentarza | zainstalowany C9200L-48P-4G | zapas C9200-48P\nPrzygotowanie | dwa różne numery katalogowe zestawów stosu',
          'Grupa C9200L używa StackWise-80. Ten modularny zapas C9200 znajduje się poza jej wspieranym zestawem członków. Aktualizacja oprogramowania nie zmieni rodziny sprzętowej.',
          'Przygotuj wspierany identyczny model L oraz C9200L-STACK-KIT, uzgodnij obraz i licencję offline, a następnie przećwicz numerację i zamknięcie pierścienia na osobnej parze.',
          'Zamawiaj według dokładnego PID, zestawu, obrazu, licencji oraz budżetu zasilania. Weryfikuj zamienniki przed wysyłką.',
          'Oczekiwane dowody (symulowane) · Wymagaj oczekiwanego mapowania numeru seryjnego na członka oraz nadmiarowych łączy stosu. Zasil testowy punkt końcowy i zmierz powrót DHCP oraz aplikacji po jednej zatwierdzonej utracie łącza testowego.',
          'Przerwij przed podłączeniem okablowania w razie jakiejkolwiek niezgodności. Chroń ocalałego członka i zapisaną mapę portów. Zachowaj niezależny dostęp do zarządzania.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego odrzucić modularnego 9200, skoro jego oprogramowanie jest zgodne?',
        a: 'Zgodność obrazu nie tworzy wspieranej kombinacji stosowania. Sprawdź przynależność do rodziny przed przygotowaniem oprogramowania.'
      },
      {
        q: 'Co nadal może zawieść po dołączeniu urządzenia zapasowego?',
        a: 'Błędna numeracja może przypiąć niewłaściwą konfigurację interfejsów. Zweryfikuj tożsamość portów, PoE oraz transakcję punktu końcowego.'
      }
    ],
    labExercise: {
      title: 'Odrzucenie niezgodnego zimnego zapasu przed przestojem zakładu',
      objectives: [
        'Portal inwentaryzacyjny wymienia dwa urządzenia rodziny Catalyst 9200 jako zamienne.',
        'Oczekiwane dowody (symulowane) · Wymagaj oczekiwanego mapowania numeru seryjnego na członka oraz nadmiarowych łączy stosu. Zasil testowy punkt końcowy i zmierz powrót DHCP oraz aplikacji po jednej zatwierdzonej utracie łącza testowego.'
      ],
      steps: [
        'Odczytaj PID obudowy z fizycznych etykiet i inwentarza. Porównaj wiersze wsparcia stosowania przed sprawdzeniem gałęzi oprogramowania, licencji, numeracji portów, zasilania oraz budżetu PoE. Porównaj oba końce każdego kabla ze specyfikacją materiałową (BOM).',
        'Symulowane obserwacje\nRóżnica inwentarza | zainstalowany C9200L-48P-4G | zapas C9200-48P\nPrzygotowanie | dwa różne numery katalogowe zestawów stosu',
        'Grupa C9200L używa StackWise-80. Ten modularny zapas C9200 znajduje się poza jej wspieranym zestawem członków. Aktualizacja oprogramowania nie zmieni rodziny sprzętowej.',
        'Przygotuj wspierany identyczny model L oraz C9200L-STACK-KIT, uzgodnij obraz i licencję offline, a następnie przećwicz numerację i zamknięcie pierścienia na osobnej parze.',
        'Zamawiaj według dokładnego PID, zestawu, obrazu, licencji oraz budżetu zasilania. Weryfikuj zamienniki przed wysyłką.',
        'Przerwij przed podłączeniem okablowania w razie jakiejkolwiek niezgodności. Chroń ocalałego członka i zapisaną mapę portów. Zachowaj niezależny dostęp do zarządzania.'
      ]
    }
  });

  // =========================================================================
  // 37. cat-supervisor-budget
  // =========================================================================
  reg('uk', 'cat-supervisor-budget', {
    title: 'Кількісна оцінка вузького місця лінійної карти 9400 перед заміною оптики',
    overview: 'Система historian втрачає вибірки під час резервного копіювання камер. Заміна двох чистих оптичних модулів аплінка не дала результату. Вхідні порти ділять спільні тракти до комутаційного комплексу супервізора. Незалежно оцініть тракт лінійної карти, ресурси комутації та фінальні вихідні черги.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9400 SUP-1 проти SUP-2XL · кандидат IOS XE 17.12, лише апаратна архітектура · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Переміщуйте по одній промаркованій групі назад, якщо втрати змістяться. Відновіть початкове обмеження швидкості бекапу та розклад патчингу.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Камери та сервери historian → лінійні карти доступу 9400 → централізоване пересилання → реєстратор',
      'Виділіть незалежні шляхи для двох потоків historian за втрати однієї лінійної карти. Покажіть залишкову пропускну здатність.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · заміна супервізора або лінійної карти потребує окремо погодженого вікна простою.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Втрати з’являються лише при одночасних відправниках. Потужність оптичного прийому залишається стабільною.',
        causes: [
          'Оптичні помилки, перевантажений учасник агрегату, спільна пропускна здатність слота або зворотний тиск (backpressure) реєстратора.'
        ],
        resolution: [
          'Обчисліть 80/48 = 1.67 співвідношення поданого навантаження до доступного. Зафіксуйте розмір пакета та призначення незмінними. Виміряйте кожного учасника, напрямок скидань і лічильники отримувача. Повторіть тест після перенесення половини джерел на перевірений незалежний шлях.',
          'Змодельовані спостереження\nТа сама карта: корисна пропускна здатність (goodput) виходить на плато біля 47 Gb/s\nРозподіл на два незалежні тестові слоти: 77 Gb/s\nПриріст FCS 0 | CPU отримувача 34%',
          'Змодельований тракт карти насичується першим. SUP-1 використовує UADP 2.0 XL, тоді як SUP-2XL використовує UADP 3.0sec. Жодна з цих назв сама по собі не визначає доступну пропускну здатність для конкретної встановленої карти.',
          'Перенесіть розклад бекапів і розподіліть джерела між перевіреними слотами. Підтвердіть сумісність шасі, карти, супервізора та ПЗ як єдиного комплекту перед закладанням бюджету на заміну.',
          'Ведіть таблицю ємності для кожного слота й напрямку з вимірами тривалого навантаження та сплесків.',
          'Очікувані свідчення (змодельовані) · Проженіть те саме одночасне навантаження протягом двох періодів бекапу. Вимагайте відсутності пропущених вибірок historian та фіксуйте запас пропускної здатності слота під час перемикання.',
          'Переміщуйте по одній промаркованій групі назад, якщо втрати змістяться. Відновіть початкове обмеження швидкості бекапу та розклад патчингу.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому агрегат 100G усе одно може втрачати сумарний трафік 80G?',
        a: 'Обмежувальний ресурс може бути вище або нижче за агрегат (наприклад, слот карти), або ж хешування перевантажує один компонент. Порівнюйте розміщення по слотах та лічильники учасників.'
      },
      {
        q: 'Чи доводить перенесення лінійної карти дефект ASIC?',
        a: 'Воно змінює локальність і навантаження. Повторіть контрольовані тести розміщення та порівняйте із задокументованою пропускною здатністю перед тим, як робити висновок про дефект.'
      }
    ],
    labExercise: {
      title: 'Кількісна оцінка вузького місця лінійної карти 9400 перед заміною оптики',
      objectives: [
        'Втрати з’являються лише при одночасних відправниках. Потужність оптичного прийому залишається стабільною.',
        'Очікувані свідчення (змодельовані) · Проженіть те саме одночасне навантаження протягом двох періодів бекапу. Вимагайте відсутності пропущених вибірок historian та фіксуйте запас пропускної здатності слота під час перемикання.'
      ],
      steps: [
        'Обчисліть 80/48 = 1.67 співвідношення поданого навантаження до доступного. Зафіксуйте розмір пакета та призначення незмінними. Виміряйте кожного учасника, напрямок скидань і лічильники отримувача. Повторіть тест після перенесення половини джерел на перевірений незалежний шлях.',
        'Змодельовані спостереження\nТа сама карта: корисна пропускна здатність (goodput) виходить на плато біля 47 Gb/s\nРозподіл на два незалежні тестові слоти: 77 Gb/s\nПриріст FCS 0 | CPU отримувача 34%',
        'Змодельований тракт карти насичується першим. SUP-1 використовує UADP 2.0 XL, тоді як SUP-2XL використовує UADP 3.0sec. Жодна з цих назв сама по собі не визначає доступну пропускну здатність для конкретної встановленої карти.',
        'Перенесіть розклад бекапів і розподіліть джерела між перевіреними слотами. Підтвердіть сумісність шасі, карти, супервізора та ПЗ як єдиного комплекту перед закладанням бюджету на заміну.',
        'Ведіть таблицю ємності для кожного слота й напрямку з вимірами тривалого навантаження та сплесків.',
        'Переміщуйте по одній промаркованій групі назад, якщо втрати змістяться. Відновіть початкове обмеження швидкості бекапу та розклад патчингу.'
      ]
    }
  });

  reg('pl', 'cat-supervisor-budget', {
    title: 'Oszacowanie wąskiego gardła karty liniowej 9400 przed wymianą optyki',
    overview: 'System historian gubi próbki podczas kopii zapasowych kamer. Wymiana dwóch czystych modułów optycznych łącza nadrzędnego nie przyniosła poprawy. Porty wejściowe współdzielą ścieżki do układu przekazywania nadzorcy (supervisor). Porównuj niezależnie ścieżkę karty, zasoby przełączania oraz końcowe kolejki wyjściowe.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9400 SUP-1 kontra SUP-2XL · kandydat IOS XE 17.12, wyłącznie architektura sprzętowa · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przenoś z powrotem po jednej oznaczonej grupie, jeśli straty się przemieszczą. Przywróć pierwotny limit kopii zapasowej i harmonogram krosowania.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Kamery i systemy historian → karty dostępowe 9400 → scentralizowane przekazywanie → rejestrator',
      'Przydziel niezależne ścieżki dla dwóch strumieni historian przy utracie pojedynczej karty. Wskaż pozostałą przepustowość.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · wymiana nadzorcy lub karty liniowej wymaga osobno zatwierdzonego okna przestoju.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Straty pojawiają się wyłącznie przy równoczesnych nadawcach. Moc optyczna odbioru pozostaje stabilna.',
        causes: [
          'Błędy optyczne, przeciążony port członkowski agregatu, współdzielona przepustowość slotu lub przeciwciśnienie (backpressure) rejestratora.'
        ],
        resolution: [
          'Oblicz stosunek obciążenia oferowanego do dostępnego: 80/48 = 1.67. Utrzymuj stały rozmiar pakietu i cel. Zmierz każdego członka, kierunek odrzuceń i liczniki odbiorcy. Powtórz po przeniesieniu połowy źródeł na zweryfikowaną niezależną ścieżkę.',
          'Symulowane obserwacje\nTa sama karta: użyteczna przepustowość (goodput) stabilizuje się w pobliżu 47 Gb/s\nPodział na dwa niezależne sloty testowe: 77 Gb/s\nPrzyrost FCS 0 | CPU odbiorcy 34%',
          'Zamodelowana ścieżka karty nasyca się jako pierwsza. SUP-1 wykorzystuje UADP 2.0 XL, podczas gdy SUP-2XL wykorzystuje UADP 3.0sec. Żadna z tych nazw sama nie określa użytecznej przepustowości dla konkretnej zainstalowanej karty.',
          'Zmień harmonogram kopii zapasowych i rozłóż źródła pomiędzy zweryfikowane sloty. Potwierdź wsparcie obudowy, karty, nadzorcy i oprogramowania jako kompletnego zestawu przed zaplanowaniem wymiany.',
          'Prowadź arkusz pojemności dla każdego slotu i kierunku z pomiarami obciążeń ciągłych oraz szczytowych.',
          'Oczekiwane dowody (symulowane) · Uruchom to samo równoczesne obciążenie przez dwa okresy kopii zapasowej. Wymagaj braku utraconych próbek historian oraz zapisz zapas przepustowości slotu przy przełączeniu awaryjnym.',
          'Przenoś z powrotem po jednej oznaczonej grupie, jeśli straty się przemieszczą. Przywróć pierwotny limit kopii zapasowej i harmonogram krosowania.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego agregat 100G nadal może gubić zagregowany ruch 80G?',
        a: 'Zasób ograniczający może znajdować się przed agregatem albo haszowanie przeciąża jeden komponent. Porównaj rozmieszczenie i liczniki członków.'
      },
      {
        q: 'Czy przeniesienie karty liniowej dowodzi uszkodzenia ASIC?',
        a: 'Zmienia ono lokalność i obciążenie. Powtórz kontrolowane testy rozmieszczenia i porównaj z udokumentowaną pojemnością przed przypisaniem usterki.'
      }
    ],
    labExercise: {
      title: 'Oszacowanie wąskiego gardła karty liniowej 9400 przed wymianą optyki',
      objectives: [
        'Straty pojawiają się wyłącznie przy równoczesnych nadawcach. Moc optyczna odbioru pozostaje stabilna.',
        'Oczekiwane dowody (symulowane) · Uruchom to samo równoczesne obciążenie przez dwa okresy kopii zapasowej. Wymagaj braku utraconych próbek historian oraz zapisz zapas przepustowości slotu przy przełączeniu awaryjnym.'
      ],
      steps: [
        'Oblicz stosunek obciążenia oferowanego do dostępnego: 80/48 = 1.67. Utrzymuj stały rozmiar pakietu i cel. Zmierz każdego członka, kierunek odrzuceń i liczniki odbiorcy. Powtórz po przeniesieniu połowy źródeł na zweryfikowaną niezależną ścieżkę.',
        'Symulowane obserwacje\nTa sama karta: użyteczna przepustowość (goodput) stabilizuje się w pobliżu 47 Gb/s\nPodział na dwa niezależne sloty testowe: 77 Gb/s\nPrzyrost FCS 0 | CPU odbiorcy 34%',
        'Zamodelowana ścieżka karty nasyca się jako pierwsza. SUP-1 wykorzystuje UADP 2.0 XL, podczas gdy SUP-2XL wykorzystuje UADP 3.0sec. Żadna z tych nazw sama nie określa użytecznej przepustowości dla konkretnej zainstalowanej karty.',
        'Zmień harmonogram kopii zapasowych i rozłóż źródła pomiędzy zweryfikowane sloty. Potwierdź wsparcie obudowy, karty, nadzorcy i oprogramowania jako kompletnego zestawu przed zaplanowaniem wymiany.',
        'Prowadź arkusz pojemności dla każdego slotu i kierunku z pomiarami obciążeń ciągłych oraz szczytowych.',
        'Przenoś z powrotem po jednej oznaczonej grupie, jeśli straty się przemieszczą. Przywróć pierwotny limit kopii zapasowej i harmonogram krosowania.'
      ]
    }
  });

  // =========================================================================
  // 38. cat9600-forwarding-contract
  // =========================================================================
  reg('uk', 'cat9600-forwarding-contract', {
    title: 'Повторна перевірка припущень щодо пересилання після заміни супервізора 9600',
    overview: 'Оновлення ядра не проходить приймання, оскільки стара панель моніторингу ASIC показує нуль записів. Централізований супервізор містить чип пересилання. SUP-2 використовує Cisco Silicon One. Парсер, написаний для попереднього конвеєра UADP, може втратити видимість навіть за повністю справного шляху даних.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9600 SUP-2 · кандидат IOS XE 17.12, лише архітектура супервізора · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновлюйте попередній профіль моніторингу лише на старому обладнанні. Якщо спостережуваність є обов’язковою умовою приймання, поверніть трафік на кваліфіковане попереднє ядро до завершення вікна робіт.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Два сусіди рівня розподілу → шасі 9600 → межа сервісів',
      'Визначте матрицю go/no-go для ядра з перетинними VRF, IPv6 та індивідуальними винятками по майданчиках.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · міграція може змінити розподіл апаратних ресурсів і діагностичну видимість.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Керівні пінги проходять. Відповідальний за перемикання не може підтвердити пересилання в сервісних VRF.',
        causes: [
          'Відсутні маршрути, нерозпізнане сусідство (adjacency), непідтримуваний шлях телеметрії або вичерпання ємності таблиць пересилання.'
        ],
        resolution: [
          'Звірте PID супервізора та образ. Перевірте сирі помилки колектора перед агрегацією. Порівняйте відомий маршрут, сусідство та фізичний вихід з унікально промаркованим тестовим потоком для кожного адресного сімейства й VRF. Додайте завідомо недосяжне призначення.',
          'Змодельовані спостереження\nКолектор: невідомі поля ASIC → значення 0 за замовчуванням\nТест IPv4 100/100 | Тест IPv6 100/100\nМаршрут присутній, next hop розпізнаний, лічильник фізичного виходу зростає',
          'Колектор тихо перетворив відсутнє поле на нуль. Обидва тестові маршрути працюють, але залишкова ємність таблиць досі не доведена.',
          'Позначайте відсутні показники як unknown. Валідуйте підтримуване джерело ресурсів платформи відносно відомих змін на лабораторному шасі. Затримайте подальше впровадження, доки запас ємності не стане вимірюваним.',
          'Версіонуйте схеми телеметрії за PID та образом. Вимагайте сирого зразка й тесту на невідоме поле для кожного оновлення.',
          'Очікувані свідчення (змодельовані) · Переконайтеся, що навмисна відмова колектора піднімає тривогу якості даних. Перевірте потоки dual-stack, негативний контроль, погоджений запас масштабування та готовність резерву.',
          'Відновлюйте попередній профіль моніторингу лише на старому обладнанні. Якщо спостережуваність є обов’язковою умовою приймання, поверніть трафік на кваліфіковане попереднє ядро до завершення вікна робіт.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи можна підписати приймання цього ядра двома успішними пінгами?',
        a: 'Ні. Вони перевіряють лише точкову досяжність. Доведіть працездатність сервісних шляхів, резервування, запаси ресурсів та коректну поведінку моніторингу при збоях.'
      },
      {
        q: 'Чому важливо відрізняти unknown від нульової заповненості?',
        a: 'Нуль означає виміряні вільні ресурси. Unknown означає, що рішення щодо ємності не має доказів і має блокувати автоматичне приймання.'
      }
    ],
    labExercise: {
      title: 'Повторна перевірка припущень щодо пересилання після заміни супервізора 9600',
      objectives: [
        'Керівні пінги проходять. Відповідальний за перемикання не може підтвердити пересилання в сервісних VRF.',
        'Очікувані свідчення (змодельовані) · Переконайтеся, що навмисна відмова колектора піднімає тривогу якості даних. Перевірте потоки dual-stack, негативний контроль, погоджений запас масштабування та готовність резерву.'
      ],
      steps: [
        'Звірте PID супервізора та образ. Перевірте сирі помилки колектора перед агрегацією. Порівняйте відомий маршрут, сусідство та фізичний вихід з унікально промаркованим тестовим потоком для кожного адресного сімейства й VRF. Додайте завідомо недосяжне призначення.',
        'Змодельовані спостереження\nКолектор: невідомі поля ASIC → значення 0 за замовчуванням\nТест IPv4 100/100 | Тест IPv6 100/100\nМаршрут присутній, next hop розпізнаний, лічильник фізичного виходу зростає',
        'Колектор тихо перетворив відсутнє поле на нуль. Обидва тестові маршрути працюють, але залишкова ємність таблиць досі не доведена.',
        'Позначайте відсутні показники як unknown. Валідуйте підтримуване джерело ресурсів платформи відносно відомих змін на лабораторному шасі. Затримайте подальше впровадження, доки запас ємності не стане вимірюваним.',
        'Версіонуйте схеми телеметрії за PID та образом. Вимагайте сирого зразка й тесту на невідоме поле для кожного оновлення.',
        'Відновлюйте попередній профіль моніторингу лише на старому обладнанні. Якщо спостережуваність є обов’язковою умовою приймання, поверніть трафік на кваліфіковане попереднє ядро до завершення вікна робіт.'
      ]
    }
  });

  reg('pl', 'cat9600-forwarding-contract', {
    title: 'Ponowna weryfikacja założeń przekazywania po zmianie nadzorcy 9600',
    overview: 'Odświeżenie rdzenia nie przechodzi odbioru, ponieważ stary panel monitorowania ASIC raportuje zero wpisów. Scentralizowany nadzorca (supervisor) zawiera układ przekazywania. SUP-2 wykorzystuje Cisco Silicon One. Parser napisany dla wcześniejszego potoku UADP może utracić widoczność nawet przy zdrowej ścieżce danych.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9600 SUP-2 · kandydat IOS XE 17.12, wyłącznie architektura nadzorcy · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywracaj poprzedni profil monitorowania wyłącznie na starym sprzęcie. Jeśli obserwowalność jest bramką odbiorczą, przełącz ruch z powrotem na zakwalifikowany poprzedni rdzeń przed upływem okna.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Podwójni partnerzy dystrybucyjni → obudowa 9600 → brzeg usług',
      'Zdefiniuj macierz go/no-go dla rdzenia z nakładającymi się VRF, IPv6 i wyjątkami dla poszczególnych lokalizacji.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · migracja może zmienić alokację zasobów sprzętowych oraz widoczność diagnostyczną.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Pingi zarządzania przechodzą. Właściciel przełączenia nie potrafi potwierdzić przekazywania w usługowych VRF.',
        causes: [
          'Brakujące trasy, nierozwiązana przyległość, nieobsługiwana ścieżka telemetrii lub wyczerpanie pojemności tablic przekazywania.'
        ],
        resolution: [
          'Dopasuj PID nadzorcy i obraz. Przejrzyj surowe błędy kolektora przed agregacją. Porównaj znaną trasę, przyległość oraz fizyczne wyjście za pomocą unikalnie otagowanego przepływu testowego dla każdej rodziny i VRF. Uwzględnij celowo nieosiągalny cel.',
          'Symulowane obserwacje\nKolektor: nieznane pola ASIC → domyślnie 0\nTest IPv4 100/100 | Test IPv6 100/100\nTrasa obecna, next hop rozwiązany, fizyczny licznik wyjściowy rośnie',
          'Kolektor po cichu zamienił brakujące pole na zero. Dwie trasy testowe działają, ale pozostała pojemność tabel nadal nie jest potwierdzona.',
          'Oznaczaj brakujące odczyty jako unknown. Zwaliduj wspierane źródło zasobów per platforma względem znanych zmian na obudowie laboratoryjnej. Wstrzymaj dalsze wdrożenie do czasu uzyskania mierzalnego zapasu pojemności.',
          'Wersjonuj schematy telemetrii według PID oraz obrazu. Wymagaj surowej próbki i testu nieznanego pola przy każdej aktualizacji.',
          'Oczekiwane dowody (symulowane) · Zweryfikuj, czy celowa awaria kolektora wyzwala alarm jakości danych. Sprawdź przepływy dual-stack, kontrolę negatywną, uzgodniony margines skali i gotowość jednostki zapasowej.',
          'Przywracaj poprzedni profil monitorowania wyłącznie na starym sprzęcie. Jeśli obserwowalność jest bramką odbiorczą, przełącz ruch z powrotem na zakwalifikowany poprzedni rdzeń przed upływem okna.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy możesz zatwierdzić ten rdzeń dwoma udanymi pingami?',
        a: 'Nie. Próbkują one jedynie osiągalność. Udowodnij ścieżki usług, redundancję, marginesy zasobów oraz zachowanie monitoringu w razie awarii.'
      },
      {
        q: 'Dlaczego należy odróżniać unknown od zerowej zajętości?',
        a: 'Zero oznacza zmierzone wolne zasoby. Unknown oznacza, że decyzja o pojemności nie ma dowodów i powinna blokować automatyczny odbiór.'
      }
    ],
    labExercise: {
      title: 'Ponowna weryfikacja założeń przekazywania po zmianie nadzorcy 9600',
      objectives: [
        'Pingi zarządzania przechodzą. Właściciel przełączenia nie potrafi potwierdzić przekazywania w usługowych VRF.',
        'Oczekiwane dowody (symulowane) · Zweryfikuj, czy celowa awaria kolektora wyzwala alarm jakości danych. Sprawdź przepływy dual-stack, негативний контроль, uzgodniony margines skali i gotowość jednostki zapasowej.'.replace('негативний контроль', 'kontrolę negatywną')
      ],
      steps: [
        'Dopasuj PID nadzorcy i obraz. Przejrzyj surowe błędy kolektora przed agregacją. Porównaj znaną trasę, przyległość oraz fizyczne wyjście za pomocą unikalnie otagowanego przepływu testowego dla każdej rodziny i VRF. Uwzględnij celowo nieosiągalny cel.',
        'Symulowane obserwacje\nKolektor: nieznane pola ASIC → domyślnie 0\nTest IPv4 100/100 | Test IPv6 100/100\nTrasa obecna, next hop rozwiązany, fizyczny licznik wyjściowy rośnie',
        'Kolektor po cichu zamienił brakujące pole na zero. Dwie trasy testowe działają, ale pozostała pojemność tabel nadal nie jest potwierdzona.',
        'Oznaczaj brakujące odczyty jako unknown. Zwaliduj wspierane źródło zasobów per platforma względem znanych zmian na obudowie laboratoryjnej. Wstrzymaj dalsze wdrożenie do czasu uzyskania mierzalnego zapasu pojemności.',
        'Wersjonuj schematy telemetrii według PID oraz obrazu. Wymagaj surowej próbki i testu nieznanego pola przy każdej aktualizacji.',
        'Przywracaj poprzedni profil monitorowania wyłącznie na starym sprzęcie. Jeśli obserwowalność jest bramką odbiorczą, przełącz ruch z powrotem na zakwalifikowany poprzedni rdzeń przed upływem okna.'
      ]
    }
  });

  // =========================================================================
  // 39. cat-cpu-policer
  // =========================================================================
  reg('uk', 'cat-cpu-policer', {
    title: 'Розмежування апаратного CPU policing та насичення процесів',
    overview: 'Нові ручні термінали періодично не можуть розпізнати MAC-адресу шлюзу. Вже встановлені маршрутизовані сеанси продовжують працювати. Розпізнаний трафік залишається в апаратній площині, тоді як запити, що потребують локальної обробки, конкурують за допуск до CPU. Апаратний полісер спрацьовує ще до того, як процес зможе спожити пакет.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · синтаксис моніторингу IOS XE 26.x.x, учасник 1 · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Поверніться до останнього затвердженого розкладу відновлення, якщо підключення пристроїв погіршиться. Негайно зупиніть тестові приєднання, якщо почнуть флапати сусіди маршрутизації.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Точки доступу Aruba APs → access VLAN → шлюз C9300 → ERP'
    ],
    cliTitles: [
      'Ізольована лабораторія · Лише вимірювання без змін конфігурації. Підвищення ліміту спільного полісера може позбавити ресурсів інший службовий трафік.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Інцидент збігається з одночасним масовим відновленням клієнтів. П’ятихвилинне завантаження CPU процесами виглядає низьким.',
        causes: [
          'Полісинг черги (queue policing), зайнятий процес, відхилення DAI або втрата на радіоінтерфейсі ще до дротового входу.'
        ],
        resolution: [
          'Зіставте запит клієнта з дротовим входом. Порівняйте лічильники DAI та прив’язку черг до полісерів на цьому образі. Обчисліть 200 drops/s за інтервал, а потім повторіть тест під час поетапного приєднання. Перевірте, чи інші черги поділяють цей самий полісер.',
          'Змодельовані спостереження\nЗагальний CPU 24% → 29%\nСкидання в черзі ARP 120 → 2120\nДамп на клієнті: три ARP-запити без відповіді, потім відповідь\nВстановлені TCP ACK безперервні',
          'Сплеск синхронного відновлення перевищив ліміт спільного punt-допуску. Низьке навантаження CPU процесів не виключає попередніх скидань. Накопичувальний лічильник сам по собі не довів би причинно-наслідковий зв’язок.',
          'Розподіліть у часі відновлення AP у тестовій групі. Ізолюйте надмірні джерела та перегляньте розмір широкомовного домену. Зберігайте платформений полісинг під час збору профілю навантаження.',
          'Фіксуйте базові показники за учасником і класом, час скидання лічильників та темп приєднання клієнтів.',
          'Очікувані свідчення (змодельовані) · Повторіть із тією самою кількістю клієнтів. Порівняйте p95 часу розпізнавання та приріст скидань зі значеннями простою. Підтвердіть стабільність сусідств маршрутизації.',
          'Поверніться до останнього затвердженого розкладу відновлення, якщо підключення пристроїв погіршиться. Негайно зупиніть тестові приєднання, якщо почнуть флапати сусіди маршрутизації.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому show policy-map control-plane може виглядати спокійним під час втрат?',
        a: 'Вивід політики може не відображати активність апаратних черг (punt/FED). Зіставляйте прирости лічильників FED із захопленнями на вході та фактичними результатами локального сервісу.'
      },
      {
        q: 'Чи можна приписати кожне скидання полісера одному ручному терміналу?',
        a: 'Ні. Перевірте прив’язку черги та конкуруючі джерела. Спільний полісер агрегує трафік.'
      }
    ],
    labExercise: {
      title: 'Розмежування апаратного CPU policing та насичення процесів',
      objectives: [
        'Інцидент збігається з одночасним масовим відновленням клієнтів. П’ятихвилинне завантаження CPU процесами виглядає низьким.',
        'Очікувані свідчення (змодельовані) · Повторіть із тією самою кількістю клієнтів. Порівняйте p95 часу розпізнавання та приріст скидань зі значеннями простою. Підтвердіть стабільність сусідств маршрутизації.'
      ],
      steps: [
        'Зіставте запит клієнта з дротовим входом. Порівняйте лічильники DAI та прив’язку черг до полісерів на цьому образі. Обчисліть 200 drops/s за інтервал, а потім повторіть тест під час поетапного приєднання. Перевірте, чи інші черги поділяють цей самий полісер.',
        'Змодельовані спостереження\nЗагальний CPU 24% → 29%\nСкидання в черзі ARP 120 → 2120\nДамп на клієнті: три ARP-запити без відповіді, потім відповідь\nВстановлені TCP ACK безперервні',
        'Сплеск синхронного відновлення перевищив ліміт спільного punt-допуску. Низьке навантаження CPU процесів не виключає попередніх скидань. Накопичувальний лічильник сам по собі не довів би причинно-наслідковий зв’язок.',
        'Розподіліть у часі відновлення AP у тестовій групі. Ізолюйте надмірні джерела та перегляньте розмір широкомовного домену. Зберігайте платформений полісинг під час збору профілю навантаження.',
        'Фіксуйте базові показники за учасником і класом, час скидання лічильників та темп приєднання клієнтів.',
        'Поверніться до останнього затвердженого розкладу відновлення, якщо підключення пристроїв погіршиться. Негайно зупиніть тестові приєднання, якщо почнуть флапати сусіди маршрутизації.'
      ]
    }
  });

  reg('pl', 'cat-cpu-policer', {
    title: 'Oddzielenie ograniczania CPU (policing) od wysycenia procesów',
    overview: 'Nowe terminale ręczne okresowo nie mogą rozwiązać adresu bramy. Nawiązane sesje trasowane działają dalej. Rozwiązany ruch pozostaje w sprzęcie, natomiast żądania wymagające przetwarzania lokalnego konkurują o dopuszczenie do CPU. Sprzętowy policer działa zanim proces zdąży odebrać pakiet.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · składnia monitorowania IOS XE 26.x.x, członek 1 · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Wróć do ostatniego zatwierdzonego harmonogramu przywracania, jeśli odzyskiwanie punktów końcowych się pogorszy. Natychmiast zatrzymaj testowe dołączenia, jeśli sąsiedzi routingu zaczną flappować.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Aruba APs → access VLAN → brama C9300 → ERP'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Pomiary tylko do odczytu. Podniesienie współdzielonego policera może zagłodzić inny ruch sterujący.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Incydent zbiega się ze zsynchronizowanym powrotem klientów. Pięciominutowe obciążenie procesów CPU wygląda na niskie.',
        causes: [
          'Policing kolejki, zajęty proces, odrzucenie DAI lub utrata w radiu przed wejściem przewodowym.'
        ],
        resolution: [
          'Skoreluj żądanie klienta z wejściem przewodowym. Porównaj liczniki DAI oraz mapowanie kolejek do policerów na tym obrazie. Wylicz 200 drops/s z przedziału, a następnie powtórz test przy stopniowym dołączaniu. Sprawdź, czy inne kolejki współdzielą ten policer.',
          'Symulowane obserwacje\nCPU łącznie 24% → 29%\nOdrzucenia w kolejce ARP 120 → 2120\nPrzechwytywanie u klienta: trzy żądania ARP bez odpowiedzi, następnie odpowiedź\nNawiązane TCP ACK ciągłe',
          'Zsynchronizowany skok powrotów przekroczył współdzielony limit dopuszczenia punt. Niskie obciążenie procesów CPU nie wykluczało wcześniejszych odrzuceń. Sam skumulowany licznik nie dowiódłby przyczynowości.',
          'Rozłóż w czasie powrót AP w grupie testowej. Odizoluj nadmiarowe źródła i zweryfikuj rozmiar domeny rozgłoszeniowej. Zachowaj platformowy policing podczas zbierania profilu obciążenia.',
          'Zapisuj wartości bazowe per członek i klasa, czas zerowania liczników oraz tempo dołączania klientów.',
          'Oczekiwane dowody (symulowane) · Powtórz dla tej samej liczby klientów. Porównaj p95 czasu rozwiązywania oraz przyrosty odrzuceń z wartościami spoczynkowymi. Potwierdź stabilność przyległości routingu.',
          'Wróć do ostatniego zatwierdzonego harmonogramu przywracania, jeśli odzyskiwanie punktów końcowych się pogorszy. Natychmiast zatrzymaj testowe dołączenia, jeśli sąsiedzi routingu zaczną flappować.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego show policy-map control-plane może wyglądać spokojnie podczas strat?',
        a: 'Wyświetlanie polityki może nie odzwierciedlać aktywności kolejek sprzętowych. Skoreluj przyrosty FED z przechwytywaniem na wejściu oraz wynikami usług lokalnych.'
      },
      {
        q: 'Czy każde odrzucenie policera można przypisać jednemu terminalowi?',
        a: 'Nie. Zweryfikuj mapowanie kolejki oraz konkurujące źródła. Współdzielony policer agreguje ruch.'
      }
    ],
    labExercise: {
      title: 'Oddzielenie ograniczania CPU (policing) od wysycenia procesów',
      objectives: [
        'Incydent zbiega się ze zsynchronizowanym powrotem klientów. Pięciominutowe obciążenie procesów CPU wygląda na niskie.',
        'Oczekiwane dowody (symulowane) · Powtórz dla tej samej liczby klientów. Porównaj p95 czasu rozwiązywania oraz przyrosty odrzuceń z wartościami spoczynkowymi. Potwierdź stabilność przyległości routingu.'
      ],
      steps: [
        'Skoreluj żądanie klienta z wejściem przewodowym. Porównaj liczniki DAI oraz mapowanie kolejek do policerów na tym obrazie. Wylicz 200 drops/s z przedziału, a następnie powtórz test przy stopniowym dołączaniu. Sprawdź, czy inne kolejki współdzielą ten policer.',
        'Symulowane obserwacje\nCPU łącznie 24% → 29%\nOdrzucenia w kolejce ARP 120 → 2120\nPrzechwytywanie u klienta: trzy żądania ARP bez odpowiedzi, następnie odpowiedź\nNawiązane TCP ACK ciągłe',
        'Zsynchronizowany skok powrotów przekroczył współdzielony limit dopuszczenia punt. Niskie obciążenie procesów CPU nie wykluczało wcześniejszych odrzuceń. Sam skumulowany licznik nie dowiódłby przyczynowości.',
        'Rozłóż w czasie powrót AP w grupie testowej. Odizoluj nadmiarowe źródła i zweryfikuj rozmiar domeny rozgłoszeniowej. Zachowaj platformowy policing podczas zbierania profilu obciążenia.',
        'Zapisuj wartości bazowe per członek i klasa, czas zerowania liczników oraz tempo dołączania klientów.',
        'Wróć do ostatniego zatwierdzonego harmonogramu przywracania, jeśli odzyskiwanie punktów końcowych się pogorszy. Natychmiast zatrzymaj testowe dołączenia, jeśli sąsiedzi routingu zaczną flappować.'
      ]
    }
  });

  // =========================================================================
  // 40. cat-ra-trust
  // =========================================================================
  reg('uk', 'cat-ra-trust', {
    title: 'Відстеження зниклого маршрутизатора за замовчуванням IPv6 після посилення захисту краю мережі',
    overview: 'Двостекові цехові термінали зависають при кожному повторному підключенні застосунку. Тести IPv4 проходять успішно. Повідомлення RA надходить на порт з боку маршрутизатора. Роль вхідного порту має значення, навіть коли отримувач підключений до коректно захищеного порту кінцевого пристрою. Хости використовують оголошений час життя маршрутизатора (router lifetime) для вибору шлюзу за замовчуванням.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · IPv6 first-hop security · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Якщо інший VLAN або кінцевий пристрій отримує небажані оголошення, поверніться до збереженої карти політик по інтерфейсах та ізолюйте пілот.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Маршрутизатор IPv6 → Gi1/0/24 → VLAN 120 → Gi1/0/7 → клієнт'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · хибна класифікація може вимкнути сервіс IPv6. Готуйте зміни з консольним доступом та одним ізольованим VLAN.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Нові термінали мають лише link-local адреси IPv6. Старіші клієнти відмовляють пізніше, коли спливають попередні терміни дії (lifetimes).',
        causes: [
          'Пригнічення на маршрутизаторі, невідповідність VLAN, хибна роль RA Guard або нульовий lifetime.'
        ],
        resolution: [
          'Перевірте єдиний домен L2 за допомогою двонаправленого unicast. Порівняйте ICMPv6 типів 133 і 134 з обох боків та перевірте lifetime. Порівняйте обидві ролі портів. Відтворіть помилкову прив’язку лише в ізольованому клоні.',
          'Змодельовані спостереження\nПроблемний клон: до Gi1/0/24 прив’язано ENDPOINT\nЗ боку маршрутизатора: тип 133 RS, потім 134 RA, lifetime 1800, autonomous /64\nЗ боку клієнта: RS видно, RA відсутній',
          'Масовий шаблон для хостів зачепив легітимний порт маршрутизатора. Ненульовий lifetime так і не дійшов до клієнтів.',
          'Призначте роль router лише перевіреному аплінку в чистій конфігурації, як показано. Збережіть захист на портах кінцевих пристроїв. Повторно підключіть одного тестового клієнта.',
          'Прив’язуйте вибір шаблону до затвердженої топологічної ролі. Включайте в кожне впровадження перевірку як нового клієнта, так і оновлення терміну дії.',
          'Очікувані свідчення (змодельовані) · Вимагайте придатної адреси, маршруту за замовчуванням через очікуваний link-local маршрутизатор та успішного запиту застосунку по IPv6. Підтвердіть, що порт кінцевого пристрою досі має політику host.',
          'Якщо інший VLAN або кінцевий пристрій отримує небажані оголошення, поверніться до збереженої карти політик по інтерфейсах та ізолюйте пілот.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому оренда IPv4 приховує цю регресію?',
        a: 'Налаштування IPv4 незалежне. Перевіряйте виявлення маршрутизатора IPv6 напряму та примусово спрямовуйте тестовий застосунок через IPv6.'
      },
      {
        q: 'Чи доводить адреса DHCPv6 наявність маршрутизатора за замовчуванням?',
        a: 'Ні. Окремо перевіряйте список маршрутизаторів, lifetime в RA та фактичний маршрут IPv6.'
      }
    ],
    labExercise: {
      title: 'Відстеження зниклого маршрутизатора за замовчуванням IPv6 після посилення захисту краю мережі',
      objectives: [
        'Нові термінали мають лише link-local адреси IPv6. Старіші клієнти відмовляють пізніше, коли спливають попередні терміни дії (lifetimes).',
        'Очікувані свідчення (змодельовані) · Вимагайте придатної адреси, маршруту за замовчуванням через очікуваний link-local маршрутизатор та успішного запиту застосунку по IPv6. Підтвердіть, що порт кінцевого пристрою досі має політику host.'
      ],
      steps: [
        'Перевірте єдиний домен L2 за допомогою двонаправленого unicast. Порівняйте ICMPv6 типів 133 і 134 з обох боків та перевірте lifetime. Порівняйте обидві ролі портів. Відтворіть помилкову прив’язку лише в ізольованому клоні.',
        'Змодельовані спостереження\nПроблемний клон: до Gi1/0/24 прив’язано ENDPOINT\nЗ боку маршрутизатора: тип 133 RS, потім 134 RA, lifetime 1800, autonomous /64\nЗ боку клієнта: RS видно, RA відсутній',
        'Масовий шаблон для хостів зачепив легітимний порт маршрутизатора. Ненульовий lifetime так і не дійшов до клієнтів.',
        'Призначте роль router лише перевіреному аплінку в чистій конфігурації, як показано. Збережіть захист на портах кінцевих пристроїв. Повторно підключіть одного тестового клієнта.',
        'Прив’язуйте вибір шаблону до затвердженої топологічної ролі. Включайте в кожне впровадження перевірку як нового клієнта, так і оновлення терміну дії.',
        'Якщо інший VLAN або кінцевий пристрій отримує небажані оголошення, поверніться до збереженої карти політик по інтерфейсах та ізолюйте пілот.'
      ]
    }
  });

  reg('pl', 'cat-ra-trust', {
    title: 'Śledzenie zaginionego domyślnego routera IPv6 po utwardzeniu brzegu sieci',
    overview: 'Dwustosowe terminale na hali produkcyjnej zatrzymują się przy każdym ponownym połączeniu aplikacji. Testy IPv4 działają poprawnie. RA wchodzi na porcie od strony routera. Rola portu wejściowego ma znaczenie nawet wtedy, gdy odbiorca znajduje się na prawidłowo zabezpieczonym porcie końcowym. Hosty używają rozgłaszanego czasu życia routera (lifetime) do wyboru bramy domyślnej.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · IPv6 first-hop security · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Jeśli inny VLAN lub punkt końcowy otrzyma niezamierzone rozgłoszenia, wróć do zapisanej mapy polityk na interfejsach i odizoluj pilotaż.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Router IPv6 → Gi1/0/24 → VLAN 120 → Gi1/0/7 → klient'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · błędna klasyfikacja może odebrać usługę IPv6. Przygotowuj z dostępem konsolowym i jednym odizolowanym VLAN.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Nowe terminale mają wyłącznie adresy link-local IPv6. Starsze klienci zawodzą później, gdy wygasają poprzednie czasy życia (lifetimes).',
        causes: [
          'Tłumienie na routerze, niezgodność VLAN, błędna rola RA Guard lub zerowy lifetime.'
        ],
        resolution: [
          'Zweryfikuj pojedynczą domenę L2 za pomocą dwukierunkowego ruchu unicast. Porównaj ICMPv6 typ 133 i 134 po obu stronach oraz sprawdź lifetime. Porównaj obie role portów. Odtwórz błędne przypięcie wyłącznie w odizolowanym klonie.',
          'Symulowane obserwacje\nUszkodzony klon: do Gi1/0/24 przypięto ENDPOINT\nStrona routera: typ 133 RS, potem 134 RA, lifetime 1800, autonomous /64\nStrona klienta: widoczne RS, brak RA',
          'Masowy szablon hostowy objął legalny port routera. Niezerowy lifetime nigdy nie dotarł do klientów.',
          'Przypisz rolę router wyłącznie zweryfikowanemu łączu nadrzędnemu w czystej konfiguracji jak pokazano. Zachowaj ochronę punktów końcowych. Podłącz ponownie jednego jednorazowego klienta.',
          'Powiąż wybór szablonu z zatwierdzoną rolą topologiczną. Uwzględniaj świeżego klienta oraz przypadek odnowienia w każdym wdrożeniu.',
          'Oczekiwane dowody (symulowane) · Wymagaj użytecznego adresu, trasy domyślnej przez oczekiwany router link-local oraz udanego żądania aplikacji po IPv6. Potwierdź, że port końcowy nadal ma politykę hosta.',
          'Jeśli inny VLAN lub punkt końcowy otrzyma niezamierzone rozgłoszenia, wróć do zapisanej mapy polityk na interfejsach i odizoluj pilotaż.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego dzierżawa IPv4 ukrywa tę regresję?',
        a: 'Konfiguracja IPv4 jest niezależna. Sprawdzaj wykrywanie routera IPv6 bezpośrednio i wymuś użycie IPv6 w aplikacji testowej.'
      },
      {
        q: 'Czy adres DHCPv6 dowodzi istnienia routera domyślnego?',
        a: 'Nie. Zbadaj osobno listę routerów, lifetime w RA oraz rzeczywistą trasę IPv6.'
      }
    ],
    labExercise: {
      title: 'Śledzenie zaginionego domyślnego routera IPv6 po utwardzeniu brzegu sieci',
      objectives: [
        'Nowe terminale mają wyłącznie adresy link-local IPv6. Starsze klienci zawodzą później, gdy wygasają poprzednie czasy życia (lifetimes).',
        'Oczekiwane dowody (symulowane) · Wymagaj użytecznego adresu, trasy domyślnej przez oczekiwany router link-local oraz udanego żądania aplikacji po IPv6. Potwierdź, że port końcowy nadal ma politykę hosta.'
      ],
      steps: [
        'Zweryfikuj pojedynczą domenę L2 za pomocą dwukierunkowego ruchu unicast. Porównaj ICMPv6 typ 133 i 134 po obu stronach oraz sprawdź lifetime. Porównaj obie role portów. Odtwórz błędne przypięcie wyłącznie w odizolowanym klonie.',
        'Symulowane obserwacje\nUszkodzony klon: do Gi1/0/24 przypięto ENDPOINT\nStrona routera: typ 133 RS, potem 134 RA, lifetime 1800, autonomous /64\nStrona klienta: widoczne RS, brak RA',
        'Masowy szablon hostowy objął legalny port routera. Niezerowy lifetime nigdy nie dotarł do klientów.',
        'Przypisz rolę router wyłącznie zweryfikowanemu łączu nadrzędnemu w czystej konfiguracji jak pokazano. Zachowaj ochronę punktów końcowych. Podłącz ponownie jednego jednorazowego klienta.',
        'Powiąż wybór szablonu z zatwierdzoną rolą topologiczną. Uwzględniaj świeżego klienta oraz przypadek odnowienia w każdym wdrożeniu.',
        'Jeśli inny VLAN lub punkt końcowy otrzyma niezamierzone rozgłoszenia, wróć do zapisanej mapy polityk na interfejsach i odizoluj pilotaż.'
      ]
    }
  });

  // =========================================================================
  // 41. cat-ssm-source
  // =========================================================================
  reg('uk', 'cat-ssm-source', {
    title: 'Відновлення окремого мультикаст-потоку Source-Specific Multicast (SSM)',
    overview: 'На промисловому реєстраторі відсутній лише потік від нової камери контролю якості. Старий потік досі відображається. Отримувач SSM запитує конкретне джерело (S) та групу (G). Маршрутизатор останнього кроку потребує підписки саме на цю пару й чинного зворотного шляху (RPF) до джерела. Далі snooping на рівні доступу обмежує доставку лише портами отримувачів.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · PIM та IGMPv3 · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть збережену підписку на .20 та джерело, якщо прогалини в послідовності зберігаються. Приберіть тестові підписки (joins), відправників і тестові VLAN.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Джерело VLAN 110 → маршрутизуючий C9300 → VLAN 120 → рівень доступу Aruba → реєстратор',
      'Сплануйте перенумерацію джерела з паралельними підписками та максимальним бюджетом дублювання потоку.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · зміни мультикасту можуть реплікувати небажаний трафік. Використовуйте ізольований потік з обмеженою швидкістю.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Обидва джерела досяжні по unicast. Реєстратор не показує жодних пакетів від 192.0.2.21.',
        causes: [
          'Застарілий фільтр отримувача, збій RPF (reverse path), відсутність PIM на SVI або проблема з IGMP snooping на рівні доступу.'
        ],
        resolution: [
          'Використайте хости .20 і .21 у /24 на VLAN 110 та 198.51.100.10 на VLAN 120 зі своїми шлюзами SVI. Надішліть потік із низькою швидкістю та TTL 8. Порівняйте джерело, групу та запис IGMPv3 перед перевіркою RPF, вихідного інтерфейсу та належності на рівні доступу.',
          'Змодельовані спостереження\nЗвіт IGMPv3: INCLUDE {192.0.2.20} group 232.1.1.10\nВхід: .21 → 232.1.1.10 UDP/5000\n(.20,G) вихідний Vlan120 | (.21,G) немає зацікавленого отримувача',
          'Профіль реєстратора зберіг старе джерело у своєму списку INCLUDE. Сама лише зміна групи не може виправити вибір джерела.',
          'Підпишіться на (.21,232.1.1.10) з тестового отримувача. Перевірте доставку перед оновленням реєстратора та виведенням попередньої підписки.',
          'Керуйте джерелом і групою разом у маніфестах міграції. Перевіряйте версію IGMP та безперервність querier між різними вендорами.',
          'Очікувані свідчення (змодельовані) · Перевірте зростання лічильників пакетів на цільовій парі та безперервність послідовності на реєстраторі. Порт доступу, що не є учасником, не повинен отримувати постійний потік за підтвердженого snooping.',
          'Відновіть збережену підписку на .20 та джерело, якщо прогалини в послідовності зберігаються. Приберіть тестові підписки (joins), відправників і тестові VLAN.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чи виправить додавання RP (Rendezvous Point) цю типову групу SSM?',
        a: 'SSM будує дерева безпосередньо для конкретного джерела (S,G). Перевіряйте запитане джерело та зворотний шлях (RPF) замість впровадження RP.'
      },
      {
        q: 'Як ізолювати несправність на рівні доступу після успішної підписки (join)?',
        a: 'Порівняйте приріст вихідного маршрутизованого інтерфейсу з пакетами на аплінку доступу та належністю по портах. Коректний вихідний інтерфейс на маршрутизаторі ще не доводить доставки до реєстратора.'
      }
    ],
    labExercise: {
      title: 'Відновлення окремого мультикаст-потоку Source-Specific Multicast (SSM)',
      objectives: [
        'Обидва джерела досяжні по unicast. Реєстратор не показує жодних пакетів від 192.0.2.21.',
        'Очікувані свідчення (змодельовані) · Перевірте зростання лічильників пакетів на цільовій парі та безперервність послідовності на реєстраторі. Порт доступу, що не є учасником, не повинен отримувати постійний потік за підтвердженого snooping.'
      ],
      steps: [
        'Використайте хости .20 і .21 у /24 на VLAN 110 та 198.51.100.10 на VLAN 120 зі своїми шлюзами SVI. Надішліть потік із низькою швидкістю та TTL 8. Порівняйте джерело, групу та запис IGMPv3 перед перевіркою RPF, вихідного інтерфейсу та належності на рівні доступу.',
        'Змодельовані спостереження\nЗвіт IGMPv3: INCLUDE {192.0.2.20} group 232.1.1.10\nВхід: .21 → 232.1.1.10 UDP/5000\n(.20,G) вихідний Vlan120 | (.21,G) немає зацікавленого отримувача',
        'Профіль реєстратора зберіг старе джерело у своєму списку INCLUDE. Сама лише зміна групи не може виправити вибір джерела.',
        'Підпишіться на (.21,232.1.1.10) з тестового отримувача. Перевірте доставку перед оновленням реєстратора та виведенням попередньої підписки.',
        'Керуйте джерелом і групою разом у маніфестах міграції. Перевіряйте версію IGMP та безперервність querier між різними вендорами.',
        'Відновіть збережену підписку на .20 та джерело, якщо прогалини в послідовності зберігаються. Приберіть тестові підписки (joins), відправників і тестові VLAN.'
      ]
    }
  });

  reg('pl', 'cat-ssm-source', {
    title: 'Przywrócenie pojedynczego strumienia Source-Specific Multicast (SSM)',
    overview: 'Na rejestratorze przemysłowym brakuje wyłącznie nowej kamery kontroli jakości. Stary strumień nadal się pojawia. Odbiorca SSM żąda konkretnego źródła i grupy. Router ostatniego skoku potrzebuje zgłoszonego zainteresowania tą parą oraz prawidłowej ścieżki zwrotnej (RPF) do źródła. Następnie snooping w warstwie dostępu ogranicza dostarczanie do portów odbiorców.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · PIM i IGMPv3 · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć zapisaną subskrypcję .20 oraz źródło, jeśli luki sekwencji utrzymują się. Usuń testowe dołączenia (joins), nadawców oraz jednorazowe VLAN.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Źródło VLAN 110 → trasowany C9300 → VLAN 120 → dostęp Aruba → rejestrator',
      'Zaplanuj przenumerowanie źródła z równoległymi dołączeniami oraz maksymalnym budżetem duplikacji strumienia.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · zmiany multicast mogą replikować niechciany ruch. Użyj odizolowanego strumienia o ograniczonej przepływności.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Oba źródła są osiągalne przez unicast. Rejestrator nie wyświetla żadnych pakietów od 192.0.2.21.',
        causes: [
          'Nieaktualny filtr odbiorcy, nieudany test RPF (reverse path), brak PIM na SVI lub problem ze snoopingiem w warstwie dostępu.'
        ],
        resolution: [
          'Użyj hostów .20 i .21 w /24 na VLAN 110 oraz 198.51.100.10 na VLAN 120 z ich bramami SVI. Wyślij strumień o małej przepływności z TTL 8. Porównaj źródło, grupę i rekord IGMPv3 przed sprawdzeniem RPF, interfejsu wyjściowego oraz przynależności dostępowej.',
          'Symulowane obserwacje\nRaport IGMPv3: INCLUDE {192.0.2.20} group 232.1.1.10\nWejście: .21 → 232.1.1.10 UDP/5000\n(.20,G) wyjściowy Vlan120 | (.21,G) brak zainteresowanego odbiorcy',
          'Profil rejestratora zachował stare źródło na liście INCLUDE. Sama zmiana grupy nie naprawi wyboru źródła.',
          'Dołącz do (.21,232.1.1.10) z odbiornika testowego. Zweryfikuj dostarczanie przed aktualizacją rejestratora i wycofaniem poprzedniej subskrypcji.',
          'Zarządzaj źródłem i grupą łącznie w manifestach migracyjnych. Testuj wersję IGMP i ciągłość queriera pomiędzy różnymi dostawcami.',
          'Oczekiwane dowody (symulowane) · Sprawdź rosnące liczniki pakietów dla zamierzonej pary oraz ciągłość sekwencji na rejestratorze. Port dostępowy niebędący członkiem nie powinien odbierać ciągłego strumienia przy potwierdzonym snoopingu.',
          'Przywróć zapisaną subskrypcję .20 oraz źródło, jeśli luki sekwencji utrzymują się. Usuń testowe dołączenia (joins), nadawców oraz jednorazowe VLAN.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Czy dodanie punktu RP (Rendezvous Point) naprawiłoby tę domyślną grupę SSM?',
        a: 'SSM buduje stan specyficzny dla źródła. Zamiast wprowadzać RP, sprawdź żądane źródło oraz ścieżkę zwrotną (RPF).'
      },
      {
        q: 'Jak wyizolować usterkę warstwy dostępu po udanym dołączeniu (join)?',
        a: 'Porównaj przyrosty na trasowanym interfejsie wyjściowym z pakietami na łączu nadrzędnym dostępu oraz przynależnością portów. Poprawny interfejs wyjściowy nie dowodzi dostarczenia do rejestratora.'
      }
    ],
    labExercise: {
      title: 'Przywrócenie pojedynczego strumienia Source-Specific Multicast (SSM)',
      objectives: [
        'Oba źródła są osiągalne przez unicast. Rejestrator nie wyświetla żadnych pakietów від 192.0.2.21.'.replace('від', 'od'),
        'Oczekiwane dowody (symulowane) · Sprawdź rosnące liczniki pakietów dla zamierzonej pary oraz ciągłość sekwencji na rejestratorze. Port dostępowy niebędący członkiem nie powinien odbierać ciągłego strumienia przy potwierdzonym snoopingu.'
      ],
      steps: [
        'Użyj hostów .20 i .21 w /24 na VLAN 110 oraz 198.51.100.10 na VLAN 120 z ich bramami SVI. Wyślij strumień o małej przepływności z TTL 8. Porównaj źródło, grupę i rekord IGMPv3 przed sprawdzeniem RPF, interfejsu wyjściowego oraz przynależności dostępowej.',
        'Symulowane obserwacje\nRaport IGMPv3: INCLUDE {192.0.2.20} group 232.1.1.10\nWejście: .21 → 232.1.1.10 UDP/5000\n(.20,G) wyjściowy Vlan120 | (.21,G) brak zainteresowanego odbiorcy',
        'Profil rejestratora zachował stare źródło na liście INCLUDE. Sama zmiana grupy nie naprawi wyboru źródła.',
        'Dołącz do (.21,232.1.1.10) z odbiornika testowego. Zweryfikuj dostarczanie przed aktualizacją rejestratora i wycofaniem poprzedniej subskrypcji.',
        'Zarządzaj źródłem i grupą łącznie w manifestach migracyjnych. Testuj wersję IGMP i ciągłość queriera pomiędzy różnymi dostawcami.',
        'Przywróć zapisaną subskrypcję .20 oraz źródło, jeśli luki sekwencji utrzymują się. Usuń testowe dołączenia (joins), nadawców oraz jednorazowe VLAN.'
      ]
    }
  });

  // =========================================================================
  // 42. cat-vrf-handoff
  // =========================================================================
  reg('uk', 'cat-vrf-handoff', {
    title: 'Підтвердження ізоляції VRF-Lite на стику з міжмережевим екраном',
    overview: 'Промислова телеметрія зупиняється після міграції маршрутизованого стику. Офісні користувачі досі досягають колектора. Вхідний SVI обирає таблицю маршрутизації. Маршрут до хоста у виробництві потребує next hop, досяжного всередині VRF PLANT. Підключений маршрут у глобальній таблиці не задовольняє цю ізольовану схему.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · лабораторія маршрутизації VRF-Lite · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'Відновіть обидві прив’язки інтерфейсів і адреси зі збереженого плану. Поверніть попередні статичні маршрути з обох боків. Зупиніться, якщо офісні префікси стануть досяжними з VRF PLANT.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Датчик VLAN 120 → VRF PLANT → VLAN 901 → FortiGate → колектор 203.0.113.8',
      'Порівняйте фільтрований витік спільних сервісів (shared-services leak) зі стиком через міжмережевий екран. Позначте симетричну інспекцію та обмеження перетинних адрес.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · прив’язка маршрутизованого інтерфейсу до VRF може видалити його IP-адресу. Використовуйте ізольовані SVI з консольним відновленням.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Глобальна досяжність працює, але тест із 192.0.2.10 завершується невдачею. На міжмережевому екрані не з’являється жодної нової сесії.',
        causes: [
          'Відсутня прив’язка до VRF, збій ARP на транзитному сегменті, відсутнє правило міжмережевого екрана або відсутній зворотний маршрут.'
        ],
        resolution: [
          'Налаштуйте шлюз датчика .1 і транзит міжмережевого екрана .2/30. Додайте зворотний маршрут на екрані через 198.51.100.1 і дозвольте лише тестовий сервіс. Порівняйте прив’язки VRF, підключені префікси та обраний маршрут перед пошуком сесії. Відтворіть зламану прив’язку лише на другій тестовій парі.',
          'Змодельовані спостереження\nЗламаний клон: у PLANT є лише підключена 192.0.2.0/24 | немає маршруту за замовчуванням\nГлобальна підключена 198.51.100.0/30 на Vlan901\nПриріст вхідних пакетів (RX) на внутрішньому інтерфейсі екрана для датчика = 0',
          'Транзитний SVI залишився у глобальній таблиці. У VRF PLANT не було придатного next hop, тому перший пакет навіть не дійшов до міжмережевого екрана.',
          'Перебудуйте ізольовану прив’язку транзиту до VRF перед призначенням IP-адреси. Перевірте локалізований у VRF статичний маршрут і зворотний маршрут на екрані. Уникайте імпорту офісної таблиці.',
          'Розглядайте VRF, IP-адресу, маршрут, досяжність next-hop і зворотну політику як єдину одиницю змін.',
          'Очікувані свідчення (змодельовані) · Вимагайте транзакції колектора та відповіді в межах однієї сесії, а також невдалої спроби до спеціально забороненого офісного сервісу. Підтвердіть, що жоден глобальний маршрут за замовчуванням не просочився всередину.',
          'Відновіть обидві прив’язки інтерфейсів і адреси зі збереженого плану. Поверніть попередні статичні маршрути з обох боків. Зупиніться, якщо офісні префікси стануть досяжними з VRF PLANT.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому Route Distinguisher (RD) недостатній для з’єднання цього VRF з офісом?',
        a: 'RD лише розрізняє префікси VPN. Він не забезпечує ні локального обміну маршрутами, ні рішення політики безпеки.'
      },
      {
        q: 'Чому варто перевіряти міжмережевий екран останнім, коли не з’являються сесії?',
        a: 'Спочатку доведіть прибуття пакетів, перш ніж змінювати правила безпеки. Відсутній перший крок дає таку саму відсутність сесій, як і кілька проблем із самим екраном.'
      }
    ],
    labExercise: {
      title: 'Підтвердження ізоляції VRF-Lite на стику з міжмережевим екраном',
      objectives: [
        'Глобальна досяжність працює, але тест із 192.0.2.10 завершується невдачею. На міжмережевому екрані не з’являється жодної нової сесії.',
        'Очікувані свідчення (змодельовані) · Вимагайте транзакції колектора та відповіді в межах однієї сесії, а також невдалої спроби до спеціально забороненого офісного сервісу. Підтвердіть, що жоден глобальний маршрут за замовчуванням не просочився всередину.'
      ],
      steps: [
        'Налаштуйте шлюз датчика .1 і транзит міжмережевого екрана .2/30. Додайте зворотний маршрут на екрані через 198.51.100.1 і дозвольте лише тестовий сервіс. Порівняйте прив’язки VRF, підключені префікси та обраний маршрут перед пошуком сесії. Відтворіть зламану прив’язку лише на другій тестовій парі.',
        'Змодельовані спостереження\nЗламаний клон: у PLANT є лише підключена 192.0.2.0/24 | немає маршруту за замовчуванням\nГлобальна підключена 198.51.100.0/30 на Vlan901\nПриріст вхідних пакетів (RX) на внутрішньому інтерфейсі екрана для датчика = 0',
        'Транзитний SVI залишився у глобальній таблиці. У VRF PLANT не було придатного next hop, тому перший пакет навіть не дійшов до міжмережевого екрана.',
        'Перебудуйте ізольовану прив’язку транзиту до VRF перед призначенням IP-адреси. Перевірте локалізований у VRF статичний маршрут і зворотний маршрут на екрані. Уникайте імпорту офісної таблиці.',
        'Розглядайте VRF, IP-адресу, маршрут, досяжність next-hop і зворотну політику як єдину одиницю змін.',
        'Відновіть обидві прив’язки інтерфейсів і адреси зі збереженого плану. Поверніть попередні статичні маршрути з обох боків. Зупиніться, якщо офісні префікси стануть досяжними з VRF PLANT.'
      ]
    }
  });

  reg('pl', 'cat-vrf-handoff', {
    title: 'Potwierdzenie izolacji VRF-Lite na styku z zaporą sieciową',
    overview: 'Telemetria przemysłowa zatrzymuje się po migracji styku trasowanego. Użytkownicy biurowi nadal osiągają kolektor. Wejściowy SVI wybiera tabelę routingu. Trasa hosta przemysłowego wymaga adresu next hop osiągalnego wewnątrz PLANT. Globalna trasa podłączona nie spełnia założeń tego odizolowanego projektu.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · laboratorium routingu VRF-Lite · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'Przywróć oba przypięcia interfejsów oraz adresy z zapisanego planu. Przywróć wcześniejsze trasy statyczne po obu stronach. Przerwij, jeśli prefiksy biurowe staną się osiągalne z VRF PLANT.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Czujnik VLAN 120 → VRF PLANT → VLAN 901 → FortiGate → kolektor 203.0.113.8',
      'Porównaj filtrowany wyciek usług współdzielonych (shared-services leak) ze stykiem na zaporze. Zaznacz symetryczną inspekcję oraz ograniczenia nakładających się adresów.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · przypisanie interfejsu trasowanego do VRF może usunąć jego adres IP. Używaj odizolowanych SVI z odzyskiwaniem przez konsolę.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Osiągalność globalna działa, ale test z 192.0.2.10 kończy się niepowodzeniem. Na zaporze nie pojawiają się żadne nowe sesje.',
        causes: [
          'Brakujące przypięcie VRF, błąd ARP na tranzycie, brakująca reguła zapory lub brak trasy powrotnej.'
        ],
        resolution: [
          'Skonfiguruj bramę czujnika .1 i tranzyt zapory .2/30. Dodaj trasę powrotną na zaporze przez 198.51.100.1 i zezwól wyłącznie na usługę testową. Porównaj przypięcia VRF, podłączone prefiksy oraz wybraną trasę przed szukaniem sesji. Odtwórz uszkodzone przypięcie wyłącznie na drugiej jednorazowej parze.',
          'Symulowane obserwacje\nUszkodzony klon: PLANT ma tylko podłączoną 192.0.2.0/24 | brak trasy domyślnej\nGlobalna podłączona 198.51.100.0/30 na Vlan901\nPrzyrost RX na interfejsie inside zapory dla czujnika = 0',
          'Tranzytowy SVI pozostał globalny. W VRF PLANT nie było użytecznego next hop, więc pierwszy pakiet nigdy nie dotarł do zapory.',
          'Odbuduj odizolowane przypięcie tranzytu przed przypisaniem adresu. Sprawdź ponownie zawężoną trasę statyczną i trasę powrotną zapory. Unikaj importowania tabeli biurowej.',
          'Traktuj VRF, adres, trasę, osiągalność next-hop oraz politykę powrotną jako jedną jednostkę zmiany.',
          'Oczekiwane dowody (symulowane) · Wymagaj transakcji kolektora i jej odpowiedzi w jednej sesji oraz nieudanej próby do wyznaczonej zabronionej usługi biurowej. Potwierdź, że nie wyciekła żadna globalna trasa domyślna.',
          'Przywróć oba przypięcia interfejsów oraz adresy z zapisanego planu. Przywróć wcześniejsze trasy statyczne po obu stronach. Przerwij, jeśli prefiksy biurowe staną się osiągalne z VRF PLANT.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego RD nie wystarcza do połączenia tego VRF z biurem?',
        a: 'RD rozróżnia prefiksy VPN. Nie zapewnia ani lokalnej wymiany tras, ani decyzji bezpieczeństwa.'
      },
      {
        q: 'Dlaczego zaporę należy sprawdzać jako ostatnią, gdy nie pojawiają się sesje?',
        a: 'Udowodnij dotarcie ruchu przed zmianą egzekwowania. Brak pierwszego skoku powoduje taki sam brak sesji jak wiele problemów samej zapory.'
      }
    ],
    labExercise: {
      title: 'Potwierdzenie izolacji VRF-Lite na styku z zaporą sieciową',
      objectives: [
        'Osiągalność globalna działa, ale test z 192.0.2.10 kończy się niepowodzeniem. Na zaporze nie pojawiają się żadne nowe sesje.',
        'Oczekiwane dowody (symulowane) · Wymagaj transakcji kolektora i jej odpowiedzi w jednej sesji oraz nieudanej próby do wyznaczonej zabronionej usługi biurowej. Potwierdź, że nie wyciekła żadna globalna trasa domyślna.'
      ],
      steps: [
        'Skonfiguruj bramę czujnika .1 i tranzyt zapory .2/30. Dodaj trasę powrotną na zaporze przez 198.51.100.1 i zezwól wyłącznie na usługę testową. Porównaj przypięcia VRF, podłączone prefiksy oraz wybraną trasę przed szukaniem sesji. Odtwórz uszkodzone przypięcie wyłącznie na drugiej jednorazowej parze.',
        'Symulowane obserwacje\nUszkodzony klon: PLANT ma tylko podłączoną 192.0.2.0/24 | brak trasy domyślnej\nGlobalna podłączona 198.51.100.0/30 na Vlan901\nPrzyrost RX na interfejsie inside zapory dla czujnika = 0',
        'Tranzytowy SVI pozostał globalny. W VRF PLANT nie było użytecznego next hop, więc pierwszy pakiet nigdy nie dotarł do zapory.',
        'Odbuduj odizolowane przypięcie tranzytu przed przypisaniem adresu. Sprawdź ponownie zawężoną trasę statyczną i trasę powrotną zapory. Unikaj importowania tabeli biurowej.',
        'Traktuj VRF, adres, trasę, osiągalność next-hop oraz politykę powrotną jako jedną jednostkę zmiany.',
        'Przywróć oba przypięcia interfejsów oraz adresy z zapisanego planu. Przywróć wcześniejsze trasy statyczne po obu stronach. Przerwij, jeśli prefiksy biurowe staną się osiągalne z VRF PLANT.'
      ]
    }
  });

  // =========================================================================
  // 43. cat-bgp-export
  // =========================================================================
  reg('uk', 'cat-bgp-export', {
    title: 'Локалізація витоку маршрутів філії (route leak) після агрегації eBGP',
    overview: 'Резервний канал WAN починає передавати транзитний трафік між двома провайдерами. Затримка філії зростає втричі. Спостерігач може прийняти вільний від петель AS-path, який порушує комерційний намір маршрутизації. Оголошення власної мережі не обмежує експорт вивчених найкращих шляхів.',
    keyConcepts: [
      {
        term: 'Обсяг · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · лабораторія політик IPv4 unicast · Лише ізольована практика. Використовуйте ліцензовані образи або тестовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
      },
      {
        term: 'Ризики змін та відновлення',
        detail: 'У разі втрати авторизованого маршруту переведіть сервіс на затверджений основний канал. Утримуйте небажаний експорт обмеженим і відновіть відому обмежувальну політику. Ніколи не відновлюйте необмеженого сусіда заради повернення одного маршруту.'
      },
      {
        term: 'Статус верифікації',
        detail: 'Довідку перевірено · змодельовані дані · перед використанням у лабораторії підтвердьте точний образ, ліцензійні права та підтримку інтерфейсів'
      }
    ],
    architectureDetails: [
      'Лабораторна AS 64513 → філіальна AS 64512 → спостерігач AS 64514 на 192.0.2.2',
      'Визначте експортний контракт філії для двох операторів та резервного агрегата. Додайте тест відкликання маршруту.',
      'Нараховуйте по одному балу за межі довіри, прямі та зворотні шляхи пересилання, локалізацію збою та вимірюваний критерій відкату.'
    ],
    cliTitles: [
      'Ізольована лабораторія · Високий ризик · фільтри експорту можуть відкликати зв’язність. Використовуйте ізольовані ASN і тестового сусіда.',
      'Верифікація · ізольована лабораторія'
    ],
    troubleshooting: [
      {
        symptom: 'Спостерігач приймає транзитний префікс через філію, хоча авторизовано лише один префікс майданчика.',
        causes: [
          'Помилково застосований вихідний фільтр, редистрибуція на спостерігачі, дозволений резервний транзит або більш специфічне оголошення.'
        ],
        resolution: [
          'Підготуйте політику заздалегідь перед підключенням будь-якого сусіда. Використайте збережені передтестові спостереження для порівняння придатних шляхів, вихідних оголошень і прийнятих маршрутів. Визначте першу межу, яка надіслала неавторизований префікс. Окремо підтвердіть затверджене володіння джерелом (origin).',
          'Змодельовані спостереження\nДо: спостерігач бачить 198.51.100.0/24 шлях 64512\nНеочікувано: 203.0.113.0/24 шлях 64512 64513\nПовторюваного ASN немає. Завантаження інтерфейсу 93%',
          'Широкий вихідний дозвіл включив маршрути, вивчені від AS 64513. Виявлення петель AS-path не здатне забезпечити виконання контракту no-transit.',
          'Застосуйте точний список дозволених префіксів майданчика (allowlist) на ізольованому експорті. Перевірте повторну оцінку та відкликання на спостерігачі. Додайте також обмеження origin (наприклад, порожній AS-path ^$), якщо інший сусід може подавати авторизований /24.',
          'Порівнюйте заплановані та фактично оголошені набори для кожного сусіда й адресного сімейства. Тестуйте заборонені префікси та відстежуйте походження маршрутів.',
          'Очікувані свідчення (змодельовані) · Спостерігач зберігає лише цільовий маршрут майданчика від цього сусіда. Переконайтеся, що /25 і маршрут за замовчуванням відсутні, трафік майданчика повертається, а завантаження транзитного лінка падає.',
          'У разі втрати авторизованого маршруту переведіть сервіс на затверджений основний канал. Утримуйте небажаний експорт обмеженим і відновіть відому обмежувальну політику. Ніколи не відновлюйте необмеженого сусіда заради повернення одного маршруту.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому лише maximum-prefix не вирішує цей випадок із двома маршрутами?',
        a: 'Малий набір усе одно може містити хибне призначення. Кількісний поріг і фільтр власності розв’язують різні задачі.'
      },
      {
        q: 'Що станеться, якщо сусід сам оголошує дозволений /24?',
        a: 'Фільтр лише за префіксом може пропустити його, якщо цей шлях буде обрано найкращим. Перевіряйте локальне походження та контролюйте джерело на імпорті чи експорті.'
      }
    ],
    labExercise: {
      title: 'Локалізація витоку маршрутів філії (route leak) після агрегації eBGP',
      objectives: [
        'Спостерігач приймає транзитний префікс через філію, хоча авторизовано лише один префікс майданчика.',
        'Очікувані свідчення (змодельовані) · Спостерігач зберігає лише цільовий маршрут майданчика від цього сусіда. Переконайтеся, що /25 і маршрут за замовчуванням відсутні, трафік майданчика повертається, а завантаження транзитного лінка падає.'
      ],
      steps: [
        'Підготуйте політику заздалегідь перед підключенням будь-якого сусіда. Використайте збережені передтестові спостереження для порівняння придатних шляхів, вихідних оголошень і прийнятих маршрутів. Визначте першу межу, яка надіслала неавторизований префікс. Окремо підтвердіть затверджене володіння джерелом (origin).',
        'Змодельовані спостереження\nДо: спостерігач бачить 198.51.100.0/24 шлях 64512\nНеочікувано: 203.0.113.0/24 шлях 64512 64513\nПовторюваного ASN немає. Завантаження інтерфейсу 93%',
        'Широкий вихідний дозвіл включив маршрути, вивчені від AS 64513. Виявлення петель AS-path не здатне забезпечити виконання контракту no-transit.',
        'Застосуйте точний список дозволених префіксів майданчика (allowlist) на ізольованому експорті. Перевірте повторну оцінку та відкликання на спостерігачі. Додайте також обмеження origin (наприклад, порожній AS-path ^$), якщо інший сусід може подавати авторизований /24.',
        'Порівнюйте заплановані та фактично оголошені набори для кожного сусіда й адресного сімейства. Тестуйте заборонені префікси та відстежуйте походження маршрутів.',
        'У разі втрати авторизованого маршруту переведіть сервіс на затверджений основний канал. Утримуйте небажаний експорт обмеженим і відновіть відому обмежувальну політику. Ніколи не відновлюйте необмеженого сусіда заради повернення одного маршруту.'
      ]
    }
  });

  reg('pl', 'cat-bgp-export', {
    title: 'Powstrzymanie wycieku tras oddziału (route leak) po agregacji eBGP',
    overview: 'Zapasowy WAN zaczyna przenosić ruch tranzytowy między dwoma operatorami. Opóźnienie w oddziale rośnie trzykrotnie. Obserwator może zaakceptować ścieżkę AS wolną od pętli, która narusza komercyjną intencję routingu. Rozgłaszanie własnej sieci nie ogranicza eksportu nauczonych najlepszych ścieżek.',
    keyConcepts: [
      {
        term: 'Zakres · 2026-12-16',
        detail: 'Cisco Catalyst 9300 · IOS XE 17.12.x · laboratorium polityk IPv4 unicast · Wyłącznie odizolowana praktyka. Używaj licencjonowanych obrazów lub testowego tenanta. Sprawdź wsparcie wersji i zapisz stan bazowy przed wprowadzeniem zmian.'
      },
      {
        term: 'Ryzyko zmian i przywracanie',
        detail: 'W razie utraty autoryzowanej trasy przenieś usługę na zatwierdzone łącze podstawowe. Utrzymuj niezamierzony eksport w izolacji i przywróć znaną restrykcyjną politykę. Nigdy nie przywracaj nieograniczonego sąsiada w celu odzyskania jednej trasy.'
      },
      {
        term: 'Status weryfikacji',
        detail: 'Dokumentacja zweryfikowana · dane symulowane · przed użyciem w laboratorium potwierdź dokładny obraz, licencje oraz wsparcie interfejsów'
      }
    ],
    architectureDetails: [
      'Laboratoryjny AS 64513 → oddziałowy AS 64512 → obserwator AS 64514 pod adresem 192.0.2.2',
      'Zdefiniuj kontrakt eksportu oddziału dla dwóch operatorów oraz zapasowego agregatu. Uwzględnij test wycofania trasy.',
      'Przyznaj po jednym punkcie za granice zaufania, ścieżki przesyłania i powrotu, izolację awarii oraz mierzalne kryterium wycofania zmian.'
    ],
    cliTitles: [
      'Odizolowane laboratorium · Wysokie ryzyko · filtry eksportu mogą wycofać łączność. Używaj odizolowanych ASN i jednorazowego sąsiada.',
      'Weryfikacja · odizolowane laboratorium'
    ],
    troubleshooting: [
      {
        symptom: 'Obserwator akceptuje prefiks tranzytowy przez oddział, mimo że autoryzowany jest tylko jeden prefiks lokalizacji.',
        causes: [
          'Błędnie zastosowany filtr wychodzący, redystrybucja na obserwatorze, zatwierdzony tranzyt zapasowy lub bardziej szczegółowe rozgłoszenie.'
        ],
        resolution: [
          'Przygotuj politykę przed połączeniem jakiegokolwiek sąsiada. Użyj zapisanych obserwacji sprzed zmiany do porównania kwalifikujących się ścieżek, rozgłoszeń wychodzących i zaakceptowanych tras. Wskaż pierwszą granicę, która wysłała nieautoryzowany prefiks. Osobno potwierdź zatwierdzoną własność źródła (origin).',
          'Symulowane obserwacje\nPrzed: obserwator widzi 198.51.100.0/24 ścieżka 64512\nNieoczekiwanie: 203.0.113.0/24 ścieżka 64512 64513\nBrak powtórzonego ASN. Wykorzystanie interfejsu 93%',
          'Szerokie zezwolenie wychodzące objęło trasy nauczone od AS 64513. Wykrywanie pętli nie potrafi wymusić kontraktu braku tranzytu (no-transit).',
          'Zastosuj dokładną listę dozwolonych prefiksów lokalizacji (allowlist) w odizolowanym eksporcie. Zweryfikuj ponowną ocenę i wycofanie u obserwatora. Użyj również ograniczenia origin, jeśli inny partner może dostarczyć autoryzowane /24.',
          'Porównuj zestawy zamierzone względem rozgłaszanych dla każdego sąsiada i rodziny adresowej. Testuj prefiksy negatywne i śledź własność tras.',
          'Oczekiwane dowody (symulowane) · Obserwator zachowuje wyłącznie zamierzoną trasę lokalizacji od tego sąsiada. Sprawdź, czy /25 oraz trasa domyślna są nieobecne, ruch lokalizacji wraca, a wykorzystanie tranzytu spada.',
          'W razie utraty autoryzowanej trasy przenieś usługę na zatwierdzone łącze podstawowe. Utrzymuj niezamierzony eksport w izolacji i przywróć znaną restrykcyjną politykę. Nigdy nie przywracaj nieograniczonego sąsiada w celu odzyskania jednej trasy.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego sam parametr maximum-prefix zawodzi w tym przypadku dwóch tras?',
        a: 'Mały zestaw nadal może zawierać niewłaściwy cel. Próg ilościowy i filtr własności rozwiązują różne problemy.'
      },
      {
        q: 'Co się stanie, jeśli sąsiad sam rozgłasza dozwolone /24?',
        a: 'Filtr oparty wyłącznie na prefiksie może je przepuścić, jeśli zostanie wybrane jako najlepsze. Zweryfikuj lokalne pochodzenie i wymuszaj źródło na imporcie lub eksporcie.'
      }
    ],
    labExercise: {
      title: 'Powstrzymanie wycieku tras oddziału (route leak) po agregacji eBGP',
      objectives: [
        'Obserwator akceptuje prefiks tranzytowy przez oddział, mimo że autoryzowany jest tylko jeden prefiks lokalizacji.',
        'Oczekiwane dowody (symulowane) · Obserwator zachowuje wyłącznie zamierzoną trasę lokalizacji od tego sąsiada. Sprawdź, czy /25 oraz trasa domyślna są nieobecne, ruch lokalizacji wraca, a wykorzystanie tranzytu spada.'
      ],
      steps: [
        'Przygotuj politykę przed połączeniem jakiegokolwiek sąsiada. Użyj zapisanych obserwacji sprzed zmiany do porównania kwalifikujących się ścieżek, rozgłoszeń wychodzących i zaakceptowanych tras. Wskaż pierwszą granicę, która wysłała nieautoryzowany prefiks. Osobno potwierdź zatwierdzoną własność źródła (origin).',
        'Symulowane obserwacje\nPrzed: obserwator widzi 198.51.100.0/24 ścieżka 64512\nNieoczekiwanie: 203.0.113.0/24 ścieżka 64512 64513\nBrak powtórzonego ASN. Wykorzystanie interfejsu 93%',
        'Szerokie zezwolenie wychodzące objęło trasy nauczone od AS 64513. Wykrywanie pętli nie potrafi wymusić kontraktu braku tranzytu (no-transit).',
        'Zastosuj dokładną listę dozwolonych prefiksów lokalizacji (allowlist) w odizolowanym eksporcie. Zweryfikuj ponowną ocenę i wycofanie u obserwatora. Użyj również ograniczenia origin, jeśli inny partner może dostarczyć autoryzowane /24.',
        'Porównuj zestawy zamierzone względem rozgłaszanych dla każdego sąsiada i rodziny adresowej. Testuj prefiksy negatywne i śledź własność tras.',
        'W razie utraty autoryzowanej trasy przenieś usługę na zatwierdzone łącze podstawowe. Utrzymuj niezamierzony eksport w izolacji i przywróć znaną restrykcyjną politykę. Nigdy nie przywracaj nieograniczonego sąsiada w celu odzyskania jednej trasy.'
      ]
    }
  });
})();
