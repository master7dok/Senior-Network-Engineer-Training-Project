// Localized Fortinet Phase 2 topics (indices 0..43) for Ukrainian (uk) and Polish (pl).
// CLI commands, config syntax, protocol names, and acronyms remain strictly canonical in English.
(() => {
  const root = (window.LEARNING_I18N ??= {});
  const ensureTopics = (lang) => {
    const l = (root[lang] ??= { vendors: {} });
    const v = (l.vendors ??= {});
    const f = (v.fortinet ??= {});
    return (f.topics ??= {});
  };
  const ukTopics = ensureTopics('uk');
  const plTopics = ensureTopics('pl');
  const reg = (id, uk, pl) => {
    ukTopics[id] = uk;
    plTopics[id] = pl;
  };

  // 0. forti-central-snat
  reg(
    'forti-central-snat',
    {
      title: 'Central SNAT та ідентичність джерела',
      overview: 'Партнер може додати до списку дозволених лише одну IP-адресу. Прийняте з’єднання все одно може надходити під хибною адресою відправника. Central SNAT оцінює правила трансляції послідовно, незалежно від дозволу політики міжмережевого екрана.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.6.1 • Увімкнений Central NAT · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть порядок правил трансляції та перевірте нову сесію. Відновіть знімок VM без зміни режиму NAT.'
        }
      ],
      architectureDetails: [
        '10.1.0.10 → port2 → політика accept → перше відповідне правило Central SNAT → port1 → 192.0.2.20'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Переміщення загальної трансляції на початок списку змінює зафіксованого клієнта на IP вихідного інтерфейсу.',
          causes: [
            'Підтвердіть правильний вихідний інтерфейс, пройдіть правила трансляції по порядку та порівняйте журнал сервера для нового TCP-з’єднання. Якщо SYN доходить, але відповіді зникають, перевірте ARP-розділення для пулу.'
          ],
          resolution: [
            'FortiGate VM між двома Linux /24 LAN із локальними шлюзами .1. Запустіть тестовий вебслухач на партнерському TCP/80. Порівняйте curl http://192.0.2.20/ до та після зміни порядку.',
            'Очікуваний доказ (змодельовано) · HTTP-журнал партнера фіксує 192.0.2.50 для нового запиту. Саме лише спрацювання політики цього не доводить.',
            'Відновіть порядок правил трансляції та перевірте нову сесію. Відновіть знімок VM без зміни режиму NAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому варто уникати перемикання режиму NAT під час локалізації інциденту?',
          a: 'Це змінює спосіб отримання трансляції для непов’язаних політик. Ізолюйте кортеж трафіку та виправте відповідний запис у межах поточного режиму.'
        },
        {
          q: 'Як перевірити список дозволених адрес партнера під час перемикання на резервного ISP?',
          a: 'Зафіксуйте трансляцію адреси джерела на боці партнера для нових з’єднань через кожен вихід. Порівняйте обраний вихідний інтерфейс, порядок правил Central SNAT і належність адрес. Альтернативний маршрут з адресою іншого провайдера може потребувати другої авторизованої ідентичності.'
        }
      ],
      labExercise: {
        title: 'Central SNAT та ідентичність джерела',
        objectives: [
          'Переміщення загальної трансляції на початок списку змінює зафіксованого клієнта на IP вихідного інтерфейсу.',
          'Очікуваний доказ (змодельовано) · HTTP-журнал партнера фіксує 192.0.2.50 для нового запиту. Саме лише спрацювання політики цього не доводить.'
        ],
        steps: [
          'FortiGate VM між двома Linux /24 LAN із локальними шлюзами .1. Запустіть тестовий вебслухач на партнерському TCP/80. Порівняйте curl http://192.0.2.20/ до та після зміни порядку.',
          'Відновіть порядок правил трансляції та перевірте нову сесію. Відновіть знімок VM без зміни режиму NAT.'
        ]
      }
    },
    {
      title: 'Central SNAT i tożsamość źródła',
      overview: 'Partner może dopuszczać tylko jeden adres IP na liście dozwolonych. Zaakceptowane połączenie może nadal dotrzeć z niewłaściwym adresem źródłowym. Central SNAT ocenia reguły translacji po kolei, niezależnie od zezwolenia w polityce zapory.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.6.1 • Włączony Central NAT · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć kolejność mapowania i zweryfikuj nową sesję. Przywróć migawkę VM bez zmiany trybu NAT.'
        }
      ],
      architectureDetails: [
        '10.1.0.10 → port2 → polityka accept → pierwsze pasujące mapowanie Central SNAT → port1 → 192.0.2.20'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Przesunięcie ogólnej translacji na początek listy zmienia rejestrowanego klienta na adres IP interfejsu wyjściowego.',
          causes: [
            'Potwierdź właściwy interfejs wyjściowy, przeanalizuj mapowania po kolei i porównaj log serwera dla nowego połączenia TCP. Jeśli SYN dociera, ale odpowiedzi giną, sprawdź rozwiązywanie ARP dla puli.'
          ],
          resolution: [
            'FortiGate VM między dwiema sieciami Linux /24 LAN z lokalnymi bramami .1. Uruchom testowy serwer WWW na porcie TCP/80 partnera. Porównaj curl http://192.0.2.20/ przed i po zmianie kolejności.',
            'Oczekiwany dowód (symulacja) · Log HTTP partnera rejestruje 192.0.2.50 dla nowego żądania. Samo trafienie polityki tego nie dowodzi.',
            'Przywróć kolejność mapowania i zweryfikuj nową sesję. Przywróć migawkę VM bez zmiany trybu NAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego unikać przełączania trybu NAT podczas analizy awarii?',
          a: 'Zmienia to sposób uzyskiwania translacji przez niepowiązane polityki. Odizoluj krotkę ruchu i popraw właściwy wpis w ramach istniejącego trybu.'
        },
        {
          q: 'Jak zweryfikować listę dozwolonych adresów partnera podczas przełączenia awaryjnego ISP?',
          a: 'Zarejestruj przetłumaczone źródło po stronie partnera dla nowych połączeń na każdym wyjściu. Porównaj wybrany interfejs wyjściowy, kolejność reguł Central SNAT i własność adresów. Trasa zapasowa ze źródłem innego operatora może wymagać drugiej autoryzowanej tożsamości.'
        }
      ],
      labExercise: {
        title: 'Central SNAT i tożsamość źródła',
        objectives: [
          'Przesunięcie ogólnej translacji na początek listy zmienia rejestrowanego klienta na adres IP interfejsu wyjściowego.',
          'Oczekiwany dowód (symulacja) · Log HTTP partnera rejestruje 192.0.2.50 dla nowego żądania. Samo trafienie polityki tego nie dowodzi.'
        ],
        steps: [
          'FortiGate VM między dwiema sieciami Linux /24 LAN z lokalnymi bramami .1. Uruchom testowy serwer WWW na porcie TCP/80 partnera. Porównaj curl http://192.0.2.20/ przed i po zmianie kolejności.',
          'Przywróć kolejność mapowania i zweryfikuj nową sesję. Przywróć migawkę VM bez zmiany trybu NAT.'
        ]
      }
    }
  );

  // 1. forti-vip-publish
  reg(
    'forti-vip-publish',
    {
      title: 'Прокидання портів через VIP та зворотні маршрути сервера',
      overview: 'Прокидання портів дозволяє спільній зовнішній адресі представляти конкретний внутрішній сервіс. Щоб зберегти вихідну адресу клієнта, відповідь сервера має проходити через той самий вузол трансляції.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.6.6 • режим policy NAT · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть маршрут на хості та повторіть тест. Видаліть лабораторну політику перед видаленням пов’язаного VIP.'
        }
      ],
      architectureDetails: [
        '192.0.2.8 → 192.0.2.50:8443 → VIP → 10.1.0.20:443'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Другий шлюз сервера отримує відповіді. Лічильники вхідної політики зростають, а клієнт отримує тайм-аут.',
          causes: [
            'Перевірте розділення адреси VIP, порівняйте обидва порти призначення SYN і виконайте ip route get 192.0.2.8 у Linux. Перевірте MAC шлюзу, що відповідає.'
          ],
          resolution: [
            'Дві мережі /24 через локальні .1 на FortiGate VM. Запустіть тестовий TLS із лабораторним CA та VIP IP у SAN. Виконайте curl --cacert ca.pem https://192.0.2.50:8443/, потім перенаправте маршрут хоста сервера через ізольований другий шлюз.',
            'Очікуваний доказ (змодельовано) · Поля VIP показують extport 8443, mappedport 443. Сервер бачить клієнта 192.0.2.8 на TCP/443.',
            'Відновіть маршрут на хості та повторіть тест. Видаліть лабораторну політику перед видаленням пов’язаного VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи виправить трансляція джерела (SNAT) цю архітектурну проблему?',
          a: 'Вона може спрямувати відповіді назад до міжмережевого екрана, але приховує реальну адресу клієнта на сервері. Коли важлива атрибуція клієнта, надавайте перевагу коректній зворотній маршрутизації.'
        },
        {
          q: 'Внутрішній сервіс працює за приватною IP, але його публічний псевдонім не працює лише всередині майданчика. Які варіанти дизайну мають значення?',
          a: 'Порівняйте split DNS із навмисною трансляцією hairpin. Якщо сервер може відповідати клієнту напряму, відповідь омине зворотну трансляцію. Оцініть симетричний SNAT проти вартості приховування вихідної адреси клієнта.'
        }
      ],
      labExercise: {
        title: 'Прокидання портів через VIP та зворотні маршрути сервера',
        objectives: [
          'Другий шлюз сервера отримує відповіді. Лічильники вхідної політики зростають, а клієнт отримує тайм-аут.',
          'Очікуваний доказ (змодельовано) · Поля VIP показують extport 8443, mappedport 443. Сервер бачить клієнта 192.0.2.8 на TCP/443.'
        ],
        steps: [
          'Дві мережі /24 через локальні .1 на FortiGate VM. Запустіть тестовий TLS із лабораторним CA та VIP IP у SAN. Виконайте curl --cacert ca.pem https://192.0.2.50:8443/, потім перенаправте маршрут хоста сервера через ізольований другий шлюз.',
          'Відновіть маршрут на хості та повторіть тест. Видаліть лабораторну політику перед видаленням пов’язаного VIP.'
        ]
      }
    },
    {
      title: 'Przekierowanie portów VIP i ścieżki powrotne serwera',
      overview: 'Przekierowanie portów pozwala współdzielonemu adresowi zewnętrznemu reprezentować konkretną usługę wewnętrzną. Zachowanie adresu klienta wymaga, aby odpowiedź serwera przechodziła przez ten sam translator.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.6.6 • tryb policy NAT · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć trasę na hoście i powtórz test. Usuń politykę laboratoryjną przed usunięciem powiązanego obiektu VIP.'
        }
      ],
      architectureDetails: [
        '192.0.2.8 → 192.0.2.50:8443 → VIP → 10.1.0.20:443'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Druga brama serwera odbiera odpowiedzi. Liczniki polityki przychodzącej rosną, podczas gdy klient przekracza limit czasu.',
          causes: [
            'Potwierdź rozwiązywanie adresu VIP, porównaj oba docelowe porty SYN i uruchom ip route get 192.0.2.8 w systemie Linux. Sprawdź adres MAC odpowiadającej bramy.'
          ],
          resolution: [
            'Dwie sieci /24 przez lokalne .1 na FortiGate VM. Udostępnij testowy TLS z laboratoryjnym CA i adresem IP VIP w SAN. Uruchom curl --cacert ca.pem https://192.0.2.50:8443/, a następnie przekieruj trasę hosta serwera przez odizolowaną drugą bramę.',
            'Oczekiwany dowód (symulacja) · Pola VIP pokazują extport 8443, mappedport 443. Serwer widzi klienta 192.0.2.8 na TCP/443.',
            'Przywróć trasę na hoście i powtórz test. Usuń politykę laboratoryjną przed usunięciem powiązanego obiektu VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy translacja adresu źródłowego (SNAT) naprawiłaby ten projekt?',
          a: 'Może skierować odpowiedzi z powrotem do zapory, ale ukrywa tożsamość klienta na serwerze. Gdy liczy się atrybucja klienta, preferuj poprawny routing powrotny.'
        },
        {
          q: 'Usługa wewnętrzna działa przez prywatny IP, ale jej publiczny alias zawodzi wyłącznie wewnątrz lokalizacji. Które opcje projektowe są istotne?',
          a: 'Porównaj split DNS z celową translacją hairpin. Jeśli serwer może odpowiadać klientowi bezpośrednio, odpowiedź może ominąć translację odwrotną. Oceń symetryczny SNAT względem kosztu ukrycia oryginalnego adresu klienta.'
        }
      ],
      labExercise: {
        title: 'Przekierowanie portów VIP i ścieżki powrotne serwera',
        objectives: [
          'Druga brama serwera odbiera odpowiedzi. Liczniki polityki przychodzącej rosną, podczas gdy klient przekracza limit czasu.',
          'Oczekiwany dowód (symulacja) · Pola VIP pokazują extport 8443, mappedport 443. Serwer widzi klienta 192.0.2.8 na TCP/443.'
        ],
        steps: [
          'Dwie sieci /24 przez lokalne .1 na FortiGate VM. Udostępnij testowy TLS z laboratoryjnym CA i adresem IP VIP w SAN. Uruchom curl --cacert ca.pem https://192.0.2.50:8443/, a następnie przekieruj trasę hosta serwera przez odizolowaną drugą bramę.',
          'Przywróć trasę na hoście i powtórz test. Usuń politykę laboratoryjną przed usunięciem powiązanego obiektu VIP.'
        ]
      }
    }
  );

  // 2. forti-vdom-path
  reg(
    'forti-vdom-path',
    {
      title: 'Передача сервісу між VDOM',
      overview: 'Спільне апаратне забезпечення може містити окремі таблиці маршрутизації та рішення політик. Оператор тенанта може бачити лише успішну першу ділянку шляху.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.6.2 • ліцензійне право на multi-VDOM · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть зворотний маршрут, перевірте відповіді та разом відновіть обидва контексти з лабораторного знімка.'
        }
      ],
      architectureDetails: [
        '10.2.0.5 → tenant → 192.0.2.1/30 ↔ 192.0.2.2/30 → services → 10.3.0.5',
        {
          title: 'Вправа біля дошки',
          detail: 'Обидва тенанти використовують 10.1.0.0/16 і потребують центрального сервісу журналювання. Запропонуйте архітектуру зі збереженням атрибуції тенанта. Яка команда відповідає за кореляцію адрес після перемикання на резерв?'
        }
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'У VDOM services відсутній зворотний маршрут. Перевірка джерела може відкинути початковий запит ще до спрацювання політики.',
          causes: [
            'Перевірте маршрутизацію в кожному контексті та досяжність до вихідного джерела на вхідному інтерфейсі. Порівняйте обидва набори журналів за спільною міткою часу.'
          ],
          resolution: [
            'Використовуйте кінцеві вузли Linux із локальними шлюзами LAN .1 і без маршруту за замовчуванням у жодному з контекстів екрана. Виконайте ping -c 3 10.3.0.5 до та після вилучення лише маршруту з services до tenant.',
            'Очікуваний доказ (змодельовано) · У кожному VDOM протилежна LAN маршрутизується через між-VDOM з’єднання. Обидві політики фіксують ту саму IP-адресу клієнта.',
            'Відновіть зворотний маршрут, перевірте відповіді та разом відновіть обидва контексти з лабораторного знімка.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо координувати докази між командами?',
          a: 'Тенант бачить лише власне рішення політики. Тільки оператор сервісного VDOM може перевірити наступний вхід і зворотний пошук маршруту в цьому контексті.'
        },
        {
          q: 'Root VDOM може досягти сервісу. Чому тенант на тому самому пристрої може не мати доступу?',
          a: 'Кожен контекст маршрутизації має власні політики та рішення маршрутизації. Простежте вхід через inter-VDOM link і перевірте взаємний маршрут на кожній межі. Локально згенерована перевірка з root оминає перший перехід тенанта.'
        },
        {
          q: 'Обидва тенанти використовують 10.1.0.0/16 і потребують центрального сервісу журналювання. Запропонуйте архітектуру зі збереженням атрибуції тенанта.',
          a: 'Тримайте таблиці маршрутизації розділеними та представляйте унікальні трансляційні ідентичності на спільній межі або розгортайте колектори для кожного тенанта. Журналюйте контекст тенанта разом із трансляціями. Доведіть зворотну маршрутизацію для однакових адрес хостів і переконайтеся, що міжтенантний доступ залишається забороненим. Додаткове питання — Яка команда відповідає за кореляцію адрес після перемикання на резерв?'
        }
      ],
      labExercise: {
        title: 'Передача сервісу між VDOM',
        objectives: [
          'У VDOM services відсутній зворотний маршрут. Перевірка джерела може відкинути початковий запит ще до спрацювання політики.',
          'Очікуваний доказ (змодельовано) · У кожному VDOM протилежна LAN маршрутизується через між-VDOM з’єднання. Обидві політики фіксують ту саму IP-адресу клієнта.'
        ],
        steps: [
          'Використовуйте кінцеві вузли Linux із локальними шлюзами LAN .1 і без маршруту за замовчуванням у жодному з контекстів екрана. Виконайте ping -c 3 10.3.0.5 до та після вилучення лише маршруту з services до tenant.',
          'Відновіть зворотний маршрут, перевірте відповіді та разом відновіть обидва контексти з лабораторного знімка.'
        ]
      }
    },
    {
      title: 'Przekazanie ruchu usługi między VDOM',
      overview: 'Wspólny sprzęt może utrzymywać oddzielne tablice przekazywania i decyzje polityk. Operator tenanta może widzieć wyłącznie udany pierwszy odcinek ścieżki.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.6.2 • uprawnienie multi-VDOM · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć trasę powrotną, zweryfikuj odpowiedzi i odtwórz oba konteksty jednocześnie z migawki laboratoryjnej.'
        }
      ],
      architectureDetails: [
        '10.2.0.5 → tenant → 192.0.2.1/30 ↔ 192.0.2.2/30 → services → 10.3.0.5',
        {
          title: 'Ćwiczenie przy tablicy',
          detail: 'Dwa tenanty używają sieci 10.1.0.0/16 i wymagają centralnej usługi logowania. Zaproponuj architekturę zachowującą atrybucję tenanta. Który zespół odpowiada za korelację adresów po przełączeniu awaryjnym?'
        }
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'VDOM services nie ma trasy powrotnej. Walidacja źródła może odrzucić początkowe żądanie przed trafieniem w politykę.',
          causes: [
            'Sprawdź routing w każdym kontekście i zweryfikuj osiągalność do oryginalnego źródła na interfejsie wejściowym. Porównaj oba zestawy logów przy użyciu wspólnego znacznika czasu.'
          ],
          resolution: [
            'Użyj hostów Linux z lokalnymi bramami LAN .1 i bez trasy domyślnej w żadnym kontekście zapory. Wykonaj ping -c 3 10.3.0.5 przed i po usunięciu wyłącznie trasy z services do tenant.',
            'Oczekiwany dowód (symulacja) · W każdym VDOM przeciwna sieć LAN jest kierowana przez łącze inter-VDOM. Obie polityki rejestrują ten sam adres IP klienta.',
            'Przywróć trasę powrotną, zweryfikuj odpowiedzi i odtwórz oba konteksty jednocześnie z migawki laboratoryjnej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego należy koordynować dowody między zespołami?',
          a: 'Tenant widzi wyłącznie własną decyzję polityki. Tylko operator VDOM usługowego może zweryfikować kolejne wejście i wyszukiwanie trasy powrotnej w tym kontekście.'
        },
        {
          q: 'Root VDOM ma dostęp do usługi. Dlaczego tenant na tym samym urządzeniu może zawodzić?',
          a: 'Każdy kontekst przekazywania ma własne decyzje polityk i routingu. Śledź wejście przez łącze inter-VDOM i zweryfikuj wzajemną trasę na każdej granicy. Sonda wygenerowana lokalnie z root omija pierwszy skok tenanta.'
        },
        {
          q: 'Dwa tenanty używają sieci 10.1.0.0/16 i wymagają centralnej usługi logowania. Zaproponuj architekturę zachowującą atrybucję tenanta.',
          a: 'Utrzymuj oddzielne tablice routingu i prezentuj rozróżnialne przetłumaczone tożsamości na wspólnej granicy albo wdróż osobne kolektory dla każdego tenanta. Loguj kontekst tenanta wraz z translacjami. Udowodnij routing powrotny dla identycznych adresów hostów i zweryfikuj, że ruch między tenantami pozostaje zablokowany. Pytanie uzupełniające — Który zespół odpowiada za korelację adresów po przełączeniu awaryjnym?'
        }
      ],
      labExercise: {
        title: 'Przekazanie ruchu usługi między VDOM',
        objectives: [
          'VDOM services nie ma trasy powrotnej. Walidacja źródła może odrzucić początkowe żądanie przed trafieniem w politykę.',
          'Oczekiwany dowód (symulacja) · W każdym VDOM przeciwna sieć LAN jest kierowana przez łącze inter-VDOM. Obie polityki rejestrują ten sam adres IP klienta.'
        ],
        steps: [
          'Użyj hostów Linux z lokalnymi bramami LAN .1 i bez trasy domyślnej w żadnym kontekście zapory. Wykonaj ping -c 3 10.3.0.5 przed i po usunięciu wyłącznie trasy z services do tenant.',
          'Przywróć trasę powrotną, zweryfikuj odpowiedzi i odtwórz oba konteksty jednocześnie z migawki laboratoryjnej.'
        ]
      }
    }
  );

  // 3. fg-fgcp-udp
  reg(
    'fg-fgcp-udp',
    {
      title: 'Підхоплення сесій FGCP для змішаних навантажень TCP і UDP',
      overview: 'Успішна передача файлу під час перемикання на резерв є слабким доказом для голосового шлюзу. Синхронізація стану TCP і підхоплення сесій без встановлення з’єднання мають окремі параметри керування. Новий потік UDP може приховати втрату початкового трансльованого кортежу.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.4 • ізольована ліцензована лабораторія, лише індексована документація · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть обидва початкові параметри підхоплення сесій, підтвердьте синхронізацію та перевірте звичайний трафік. Виміряйте навантаження на peer-link перед рекомендацією додаткової синхронізації стану в продакшені.'
        }
      ],
      architectureDetails: [
        '192.0.2.10 → пара FGCP → трансльована адреса:порт → 198.51.100.20 • завантаження TCP + порядкові номери UDP'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Оператор сприймає синхронізацію конфігурації HA як доказ синхронізації всіх транспортних сесій.',
          causes: [
            'Перевірте тип сесії та режим інспекції політики. Зіставте час переходу вузлів із порядковими номерами на приймачі та будь-якою зміною NAT-відображення. Відрізняйте втрату пакетів у польоті від постійної зміни відображення.'
          ],
          resolution: [
            'На двох одноразових кінцевих вузлах Linux змоделюйте потік TCP та нумерований потік UDP зі швидкістю 20 пакетів на секунду. Під час запланованої ізольованої зміни ролі порівняйте спробу A та B. На папері обчисліть інтервал втрати для вибірки та поясніть, чому це не є виміряним часом перемикання пристрою.',
            'Очікуваний доказ (змодельовано) · Настільна вибірка: TCP-з’єднання виживає. Послідовність UDP стрибає з 401 на 408. Зафіксуйте шість втрачених дейтаграм і порівняйте зовнішній кортеж перед висновками про стан.',
            'Відновіть обидва початкові параметри підхоплення сесій, підтвердьте синхронізацію та перевірте звичайний трафік. Виміряйте навантаження на peer-link перед рекомендацією додаткової синхронізації стану в продакшені.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи гарантує ввімкнення UDP pickup безперебійний звук?',
          a: 'Ні. Це підвищує безперервність стану без встановлення з’єднання. Пауза в пересиланні, втрата транспортних пакетів і буфер джитера приймача визначають відчутність переривання.'
        },
        {
          q: 'Як відрізнити коротку паузу перемикання від невдалого повторного узгодження застосунку?',
          a: 'Відстежуйте нумеровані синтетичні дейтаграми та медіасесію окремо. Якщо пакети відновилися, але застосунок мовчить, перевірте сигналізацію, трансльовані порти та логіку відновлення кінцевого вузла, перш ніж звинувачувати час виборів HA.'
        }
      ],
      labExercise: {
        title: 'Підхоплення сесій FGCP для змішаних навантажень TCP і UDP',
        objectives: [
          'Оператор сприймає синхронізацію конфігурації HA як доказ синхронізації всіх транспортних сесій.',
          'Очікуваний доказ (змодельовано) · Настільна вибірка: TCP-з’єднання виживає. Послідовність UDP стрибає з 401 на 408. Зафіксуйте шість втрачених дейтаграм і порівняйте зовнішній кортеж перед висновками про стан.'
        ],
        steps: [
          'На двох одноразових кінцевих вузлах Linux змоделюйте потік TCP та нумерований потік UDP зі швидкістю 20 пакетів на секунду. Під час запланованої ізольованої зміни ролі порівняйте спробу A та B. На папері обчисліть інтервал втрати для вибірки та поясніть, чому це не є виміряним часом перемикання пристрою.',
          'Відновіть обидва початкові параметри підхоплення сесій, підтвердьте синхронізацію та перевірте звичайний трафік. Виміряйте навантаження на peer-link перед рекомендацією додаткової синхронізації стану в продакшені.'
        ]
      }
    },
    {
      title: 'Przejmowanie sesji FGCP dla mieszanego ruchu TCP i UDP',
      overview: 'Udany transfer pliku podczas przełączenia awaryjnego jest słabym dowodem dla bramy głosowej. Synchronizacja stanu TCP oraz przejmowanie sesji bezpołączeniowych mają osobne ustawienia. Nowy przepływ UDP może zamaskować utratę oryginalnej przetłumaczonej krotki.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.4 • izolowane licencjonowane laboratorium, wyłącznie indeksowana dokumentacja · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć oba pierwotne ustawienia pickup, potwierdź synchronizację i sprawdź normalny ruch. Zmierz obciążenie łącza peer przed rekomendacją dodatkowego stanu w produkcji.'
        }
      ],
      architectureDetails: [
        '192.0.2.10 → para FGCP → przetłumaczony adres:port → 198.51.100.20 • pobieranie TCP + numery sekwencyjne UDP'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Operator traktuje synchronizację konfiguracji HA jako dowód, że wszystkie sesje transportowe zostały zsynchronizowane.',
          causes: [
            'Sprawdź typ sesji oraz tryb inspekcji polityki. Zestaw czasy przejścia węzłów z numerami sekwencyjnymi po stronie odbiorcy oraz ewentualną zmianą mapowania NAT. Odróżniaj pakiety utracone w locie od trwałej zmiany mapowania.'
          ],
          resolution: [
            'Na dwóch jednorazowych hostach Linux zamodeluj strumień TCP oraz numerowany strumień UDP z szybkością 20 pakietów na sekundę. Podczas zaplanowanej izolowanej zmiany roli porównaj próbę A i B. Na papierze oblicz przedział utraty dla próbki i wyjaśnij, dlaczego nie jest to zmierzony czas przełączenia urządzenia.',
            'Oczekiwany dowód (symulacja) · Próbka ćwiczeniowa: połączenie TCP przetrwało. Sekwencja UDP przeskakuje z 401 na 408. Odnotuj sześć brakujących datagramów i porównaj zewnętrzną krotkę przed wyciągnięciem wniosków o stanie.',
            'Przywróć oba pierwotne ustawienia pickup, potwierdź synchronizację i sprawdź normalny ruch. Zmierz obciążenie łącza peer przed rekomendacją dodatkowego stanu w produkcji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy włączenie UDP pickup gwarantuje nieprzerwany dźwięk?',
          a: 'Nie. Poprawia to ciągłość stanu bezpołączeniowego. Przerwa w przekazywaniu, utrata pakietów transportowych i bufor jitter odbiornika decydują o słyszalnym zakłóceniu.'
        },
        {
          q: 'Jak odróżnić krótką przerwę failover od nieudanej renegocjacji aplikacji?',
          a: 'Śledź numerowane syntetyczne datagramy i sesję multimedialną osobno. Jeśli pakiety wracają, ale aplikacja milczy, sprawdź sygnalizację, przetłumaczone porty i logikę odzyskiwania na hoście końcowym, zanim obwinisz czas elekcji HA.'
        }
      ],
      labExercise: {
        title: 'Przejmowanie sesji FGCP dla mieszanego ruchu TCP i UDP',
        objectives: [
          'Operator traktuje synchronizację konfiguracji HA jako dowód, że wszystkie sesje transportowe zostały zsynchronizowane.',
          'Oczekiwany dowód (symulacja) · Próbka ćwiczeniowa: połączenie TCP przetrwało. Sekwencja UDP przeskakuje z 401 na 408. Odnotuj sześć brakujących datagramów i porównaj zewnętrzną krotkę przed wyciągnięciem wniosków o stanie.'
        ],
        steps: [
          'Na dwóch jednorazowych hostach Linux zamodeluj strumień TCP oraz numerowany strumień UDP z szybkością 20 pakietów na sekundę. Podczas zaplanowanej izolowanej zmiany roli porównaj próbę A i B. Na papierze oblicz przedział utraty dla próbki i wyjaśnij, dlaczego nie jest to zmierzony czas przełączenia urządzenia.',
          'Przywróć oba pierwotne ustawienia pickup, potwierdź synchronizację i sprawdź normalny ruch. Zmierz obciążenie łącza peer przed rekomendacją dodatkowego stanu w produkcji.'
        ]
      }
    }
  );

  // 4. fg-debug-fastpath
  reg(
    'fg-debug-fastpath',
    {
      title: 'Пояснення порожнього debug flow для апаратно прискореної сесії',
      overview: 'Діагностика потоку на CPU може показувати початкову обробку політикою, тоді як подальші пакети використовують мережевий процесор. Порожній потік діагностики може співіснувати із завантаженим каналом. Спочатку визначте, які сесії та напрямки пакетів є видимими.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.4.10 • обладнання з NPU або настільний розбір, не емулюється програмною VM · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Зупиніть трасування та вимкніть налагодження, навіть якщо не з’явилося жодного пакета. Очистіть лабораторні фільтри потоку. Не зберігайте діагностичні корисні навантаження.'
        }
      ],
      architectureDetails: [
        'перший SYN → політика та маршрут на CPU → придатну сесію розвантажено → апаратне забезпечення пересилає наступні пакети'
      ],
      cliTitles: [
        'Налагодження · лише ізольована лабораторія',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Інженер припускає, що нульове трасування доводить, ніби вищестоящий комутатор відкинув кожен кадр.',
          causes: [
            'Підтвердіть правильний VDOM, напрямок і вихідний кортеж. Порівняйте встановлене передавання з новим портом джерела. Перевірте інформацію про розвантаження сесій для цього сімейства обладнання та зіставте з лічильниками на кінцевих точках.'
          ],
          resolution: [
            'Використовуйте попередньо налаштовану маршрутизовану тестову політику між двома сегментами Linux /24. Порівняйте активне завантаження з новим curl до того самого сервера. На VM позначайте результати як спостереження програмного шляху. Ніколи не вимикайте прискорення глобально для цієї вправи.',
            'Очікуваний доказ (змодельовано) · Синтетичне спостереження: перше з’єднання фіксує маршрут і політику, далі байти передачі зростають на кінцевій точці без пропорційних записів трасування CPU. Для атрибуції потрібні модель обладнання та статус offload.',
            'Зупиніть трасування та вимкніть налагодження, навіть якщо не з’явилося жодного пакета. Очистіть лабораторні фільтри потоку. Не зберігайте діагностичні корисні навантаження.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому краще створити нове тестове з’єднання, ніж очищати таблицю сесій?',
          a: 'Це перевіряє свіжу обробку маршруту та політики без переривання наявних передач і без знищення доказів щодо вихідної сесії.'
        },
        {
          q: 'Чому лічильники інтерфейсу можуть зростати, коли програмне трасування мовчить?',
          a: 'Наявний прискорений трафік може оминати програмний шлях. Перевірте стан offload сесії та часове вікно, потім зіставте докази кінцевої точки зі свіжим тестовим потоком. Уникайте вимкнення прискорення на навантаженому екрані лише заради видимості.'
        }
      ],
      labExercise: {
        title: 'Пояснення порожнього debug flow для апаратно прискореної сесії',
        objectives: [
          'Інженер припускає, що нульове трасування доводить, ніби вищестоящий комутатор відкинув кожен кадр.',
          'Очікуваний доказ (змодельовано) · Синтетичне спостереження: перше з’єднання фіксує маршрут і політику, далі байти передачі зростають на кінцевій точці без пропорційних записів трасування CPU. Для атрибуції потрібні модель обладнання та статус offload.'
        ],
        steps: [
          'Використовуйте попередньо налаштовану маршрутизовану тестову політику між двома сегментами Linux /24. Порівняйте активне завантаження з новим curl до того самого сервера. На VM позначайте результати як спостереження програмного шляху. Ніколи не вимикайте прискорення глобально для цієї вправи.',
          'Зупиніть трасування та вимкніть налагодження, навіть якщо не з’явилося жодного пакета. Очистіть лабораторні фільтри потоку. Не зберігайте діагностичні корисні навантаження.'
        ]
      }
    },
    {
      title: 'Wyjaśnianie pustego debug flow dla sesji akcelerowanej sprzętowo',
      overview: 'Diagnostyka przepływu na CPU może pokazywać początkowe przetwarzanie polityki, podczas gdy kolejne pakiety trafiają do procesora sieciowego. Cichy strumień diagnostyczny może współistnieć z obciążonym łączem. Najpierw ustal, które sesje i kierunki pakietów są widoczne.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.4.10 • sprzęt z NPU lub ćwiczenie teoretyczne, nieemulowane przez VM programową · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Zatrzymaj śledzenie i wyłącz debugowanie, nawet jeśli nie pojawił się żaden pakiet. Wyczyść filtry przepływu laboratoryjnego. Nie przechowuj ładunków diagnostycznych.'
        }
      ],
      architectureDetails: [
        'pierwszy SYN → polityka i trasa na CPU → kwalifikująca się sesja odciążona → sprzęt przekazuje kolejne pakiety'
      ],
      cliTitles: [
        'Debugowanie · wyłącznie izolowane laboratorium',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Inżynier zakłada, że ślad z zerową liczbą wierszy dowodzi, iż przełącznik nadrzędny odrzucił każdą ramkę.',
          causes: [
            'Potwierdź właściwy VDOM, kierunek i oryginalną krotkę. Porównaj trwający transfer z nowym portem źródłowym. Sprawdź informacje o odciążeniu sesji dla danej rodziny sprzętu i potwierdź licznikami na punktach końcowych.'
          ],
          resolution: [
            'Użyj wstępnie skonfigurowanej trasowanej polityki testowej między dwoma segmentami Linux /24. Porównaj trwające pobieranie ze świeżym curl do tego samego serwera. Na VM oznaczaj wyniki jako obserwacje ścieżki programowej. Nigdy nie wyłączaj akceleracji globalnie dla tego ćwiczenia.',
            'Oczekiwany dowód (symulacja) · Obserwacja syntetyczna: pierwsze połączenie rejestruje trasę i politykę, a późniejsze bajty transferu rosną na hoście końcowym bez proporcjonalnych wpisów w śladzie CPU. Do atrybucji potrzebne są model sprzętu i status offload.',
            'Zatrzymaj śledzenie i wyłącz debugowanie, nawet jeśli nie pojawił się żaden pakiet. Wyczyść filtry przepływu laboratoryjnego. Nie przechowuj ładunków diagnostycznych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego lepiej utworzyć nowe połączenie testowe niż czyścić sesje?',
          a: 'Wymusza to świeże przetwarzanie trasy i polityki bez przerywania trwających transferów oraz bez niszczenia dowodów dotyczących oryginalnej sesji.'
        },
        {
          q: 'Dlaczego liczniki interfejsu mogą rosnąć, gdy ślad programowy milczy?',
          a: 'Istniejący ruch akcelerowany może omijać ścieżkę programową. Zweryfikuj stan offload sesji i okno czasowe, a następnie porównaj dowody z hosta końcowego ze świeżym przepływem testowym. Unikaj wyłączania akceleracji na obciążonej zaporze wyłącznie dla poprawy widoczności.'
        }
      ],
      labExercise: {
        title: 'Wyjaśnianie pustego debug flow dla sesji akcelerowanej sprzętowo',
        objectives: [
          'Inżynier zakłada, że ślad z zerową liczbą wierszy dowodzi, iż przełącznik nadrzędny odrzucił każdą ramkę.',
          'Oczekiwany dowód (symulacja) · Obserwacja syntetyczna: pierwsze połączenie rejestruje trasę i politykę, a późniejsze bajty transferu rosną na hoście końcowym bez proporcjonalnych wpisów w śladzie CPU. Do atrybucji potrzebne są model sprzętu i status offload.'
        ],
        steps: [
          'Użyj wstępnie skonfigurowanej trasowanej polityki testowej między dwoma segmentami Linux /24. Porównaj trwające pobieranie ze świeżym curl do tego samego serwera. Na VM oznaczaj wyniki jako obserwacje ścieżki programowej. Nigdy nie wyłączaj akceleracji globalnie dla tego ćwiczenia.',
          'Zatrzymaj śledzenie i wyłącz debugowanie, nawet jeśli nie pojawił się żaden pakiet. Wyczyść filtry przepływu laboratoryjnego. Nie przechowuj ładunków diagnostycznych.'
        ]
      }
    }
  );

  // 5. fg-sla-return
  reg(
    'fg-sla-return',
    {
      title: 'Узгодження вихідного SD-WAN та зворотного пріоритету BGP',
      overview: 'Філія може перемкнути вихідні сесії після зростання втрат, тоді як хаб і далі надсилає відповіді через деградований overlay. Сусідство маршрутизації може залишатися Established упродовж усього часткового збою (brownout). Локальний вибір сервісу та віддалений вибір маршруту потребують окремих доказів.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.4 • ізольована ліцензована лабораторія, лише індексована документація · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Разом відновіть попередній порядок сервісів та обидві route-map. Перевірте симетрію маршрутів базового стану після досягнення порогів відновлення.'
        }
      ],
      architectureDetails: [
        'філія 192.0.2.0/24 → тунель A або B → хаб 198.51.100.0/24 → незалежний найкращий зворотний шлях BGP',
        {
          title: 'Вправа біля дошки',
          detail: 'Спроєктуйте керування трафіком для голосу та масових резервних копій через недорогий широкосмуговий канал і обмежений приватний канал. Затримка зростає без втрати несучої. Як визначити упереджену ціль зонда?'
        }
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Філія перемикається правильно, але хаб ніколи не інтерпретує community, надіслане через A.',
          causes: [
            'Перевірте втрати за налаштований інтервал, збіг сервісу, атрибути, оголошені кожному сусіду, та фактичну дію імпорту на хабі. Виконайте фінальний пошук маршруту на хабі. Перевірте зворотний трафік незалежно.'
          ],
          resolution: [
            'Розберіть на столі три вікна з A при 0%, 8% і 0% після відновлення. Утримуйте B здоровим. Заповніть окремі колонки для SLA, вибору філії, оголошених атрибутів і вибору хаба. Повторіть із відсутньою політикою на хабі.',
            'Очікуваний доказ (змодельовано) · Змодельовано: втрати на A 8%, на B 0%, ціль 2%. Обидва сусіди залишаються Established. Після вікна рішення філія обирає B, і пошук на хабі для 192.0.2.10 також має обрати B.',
            'Разом відновіть попередній порядок сервісів та обидві route-map. Перевірте симетрію маршрутів базового стану після досягнення порогів відновлення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи вирішать швидші BGP keepalive проблему brownout?',
          a: 'Сесія може залишатися повністю працездатною попри неприйнятні втрати для застосунків. Використовуйте репрезентативні зонди продуктивності та керовані зміни пріоритету маршрутів із гістерезисом відновлення.'
        },
        {
          q: 'Що запобіжить повторним перемиканням WAN-шляху після відновлення провайдера?',
          a: 'Визначте критерії стабільності відновлення окремо від виявлення відмови. Протестуйте граничний канал із періодичними втратами та виміряйте кількість перемикань за годину й скидань застосунків. Переконайтеся, що обраний учасник придатний для реального сервісу.'
        },
        {
          q: 'Спроєктуйте керування трафіком для голосу та масових резервних копій через недорогий широкосмуговий канал і обмежений приватний канал. Затримка зростає без втрати несучої.',
          a: 'Сформулюйте окремі цілі щодо втрат, джитера та пропускної здатності. Зондуйте репрезентативні цілі через кожного учасника. Зарезервуйте ємність приватного каналу для голосу, відкладіть повернення до стабілізації та обмежте резервне копіювання під час деградації. Окремо оцінюйте долю наявних викликів і нових викликів. Додаткове питання — Як визначити упереджену ціль зонда?'
        }
      ],
      labExercise: {
        title: 'Узгодження вихідного SD-WAN та зворотного пріоритету BGP',
        objectives: [
          'Філія перемикається правильно, але хаб ніколи не інтерпретує community, надіслане через A.',
          'Очікуваний доказ (змодельовано) · Змодельовано: втрати на A 8%, на B 0%, ціль 2%. Обидва сусіди залишаються Established. Після вікна рішення філія обирає B, і пошук на хабі для 192.0.2.10 також має обрати B.'
        ],
        steps: [
          'Розберіть на столі три вікна з A при 0%, 8% і 0% після відновлення. Утримуйте B здоровим. Заповніть окремі колонки для SLA, вибору філії, оголошених атрибутів і вибору хаба. Повторіть із відсутньою політикою на хабі.',
          'Разом відновіть попередній порядок сервісів та обидві route-map. Перевірте симетрію маршрутів базового стану після досягнення порогів відновлення.'
        ]
      }
    },
    {
      title: 'Koordynacja wyjścia SD-WAN i powrotnej preferencji BGP',
      overview: 'Oddział może przenieść sesje wychodzące po wzroście strat, podczas gdy hub nadal wysyła odpowiedzi przez zdegradowany overlay. Sąsiedztwo routingu może pozostać w stanie Established przez cały czas trwania degradacji (brownout). Lokalny wybór usługi i zdalny wybór trasy wymagają odrębnych dowodów.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.4 • izolowane licencjonowane laboratorium, wyłącznie indeksowana dokumentacja · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć poprzednią kolejność usług oraz obie mapy tras jednocześnie. Zweryfikuj bazową symetrię tras po spełnieniu progów powrotu.'
        }
      ],
      architectureDetails: [
        'oddział 192.0.2.0/24 → tunel A lub B → hub 198.51.100.0/24 → niezależna najlepsza trasa powrotna BGP',
        {
          title: 'Ćwiczenie przy tablicy',
          detail: 'Zaprojektuj sterowanie ruchem dla głosu i masowych kopii zapasowych przez tanie łącze szerokopasmowe oraz ograniczone łącze prywatne. Opóźnienie rośnie bez utraty nośnej. Jak zidentyfikować obciążony cel sondy?'
        }
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Oddział przełącza się prawidłowo, ale hub nigdy nie interpretuje społeczności (community) wysłanej przez A.',
          causes: [
            'Sprawdź straty w skonfigurowanym przedziale, dopasowanie usługi, atrybuty rozgłaszane do każdego sąsiada oraz rzeczywistą akcję importu na hubie. Wykonaj końcowe wyszukiwanie trasy na hubie. Zweryfikuj ruch powrotny niezależnie.'
          ],
          resolution: [
            'Rozpisz trzy okna z A na poziomie 0%, 8% i 0% po odzyskaniu. Utrzymuj B w dobrym stanie. Wypełnij osobne kolumny dla SLA, wyboru oddziału, rozgłaszanych atrybutów i wyboru huba. Powtórz przy brakującej polityce na hubie.',
            'Oczekiwany dowód (symulacja) · Symulacja: strata na A 8%, na B 0%, cel 2%. Obaj sąsiedzi pozostają w stanie Established. Po oknie decyzyjnym oddział wybiera B, a wyszukiwanie na hubie dla 192.0.2.10 powinno również wybrać B.',
            'Przywróć poprzednią kolejność usług oraz obie mapy tras jednocześnie. Zweryfikuj bazową symetrię tras po spełnieniu progów powrotu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy szybsze pakiety BGP keepalive rozwiązałyby problem brownoutu?',
          a: 'Sesja może być w pełni utrzymana pomimo niedopuszczalnej dla aplikacji utraty pakietów. Stosuj reprezentatywne sondy wydajności i kontrolowane zmiany preferencji tras wraz z histerezą powrotu.'
        },
        {
          q: 'Co zapobiegałoby wielokrotnym zmianom ścieżki WAN po przywróceniu działania operatora?',
          a: 'Zdefiniuj kryteria stabilności powrotu oddzielnie od wykrywania awarii. Przetestuj łącze graniczne z przerywaną utratą pakietów i zmierz liczbę przełączeń na godzinę oraz resetów aplikacji. Zweryfikuj, czy wybrany element nadaje się do rzeczywistej usługi.'
        },
        {
          q: 'Zaprojektuj sterowanie ruchem dla głosu i masowych kopii zapasowych przez tanie łącze szerokopasmowe oraz ograniczone łącze prywatne. Opóźnienie rośnie bez utraty nośnej.',
          a: 'Określ osobne cele dla strat, jittera i przepustowości. Sondy kieruj do reprezentatywnych celów przez każdy element. Zarezerwuj przepustowość prywatną dla głosu, opóźnij powrót do czasu stabilizacji i ogranicz ruch kopii zapasowych podczas degradacji. Osobno raportuj los trwających połączeń i nowych połączeń. Pytanie uzupełniające — Jak zidentyfikować obciążony cel sondy?'
        }
      ],
      labExercise: {
        title: 'Koordynacja wyjścia SD-WAN i powrotnej preferencji BGP',
        objectives: [
          'Oddział przełącza się prawidłowo, ale hub nigdy nie interpretuje społeczności (community) wysłanej przez A.',
          'Oczekiwany dowód (symulacja) · Symulacja: strata na A 8%, na B 0%, cel 2%. Obaj sąsiedzi pozostają w stanie Established. Po oknie decyzyjnym oddział wybiera B, a wyszukiwanie na hubie dla 192.0.2.10 powinno również wybrać B.'
        ],
        steps: [
          'Rozpisz trzy okna z A na poziomie 0%, 8% i 0% po odzyskaniu. Utrzymuj B w dobrym stanie. Wypełnij osobne kolumny dla SLA, wyboru oddziału, rozgłaszanych atrybutów i wyboru huba. Powtórz przy brakującej polityce na hubie.',
          'Przywróć poprzednią kolejność usług oraz obie mapy tras jednocześnie. Zweryfikuj bazową symetrię tras po spełnieniu progów powrotu.'
        ]
      }
    }
  );

  // 6. fg-ipsec-rekey
  reg(
    'fg-ipsec-rekey',
    {
      title: 'Діагностика втрати окремої підмережі під час rekey IPsec',
      overview: 'Працююча асоціація IKE може обслуговувати кілька визначень Phase 2. Змінена пропозиція або вимога PFS можуть проявитися лише під час оновлення ключів, тоді як інші селектори продовжують працювати. Зіставте першу відмову з даними про оновлення, перш ніж звинувачувати канал.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.4 • ізольована ліцензована лабораторія, лише індексована документація · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть попередньо узгоджені параметри Phase 2 з обох боків. Перевірте обидва зонди протягом повного циклу оновлення.'
        }
      ],
      architectureDetails: [
        '192.0.2.0/24 → спільний шлюз IKE → селектор A 198.51.100.0/25 і селектор B 198.51.100.128/25'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Експлуатація моніторить лише .10. Застосунок на .200 припиняє відповідати за регулярним розкладом.',
          causes: [
            'Порівняйте стан SA для конкретних селекторів, журнали та час оновлення на обох вузлах. Перевірте пропозиції та PFS перед визначенням причини відмови. Якщо існують обидва SA, натомість дослідіть політику, NAT і зворотну маршрутизацію. Вважайте детальний вивід SA чутливими даними.'
          ],
          resolution: [
            'Створіть очищену від чутливих даних хронологію: о 09:59 обидва зонди справні, о 10:00 невдале узгодження для B, о 10:01 втрата верхньої половини. Визначте, що спростувало б гіпотезу про PFS. Додайте другий зонд без скидання тунелю.',
            'Очікуваний доказ (змодельовано) · Ілюстративний інцидент: два налаштовані селектори, після оновлення активний лише один. Мережа /24 і далі маршрутизується через цільовий тунель. Нижня половина залишається доступною.',
            'Відновіть попередньо узгоджені параметри Phase 2 з обох боків. Перевірте обидва зонди протягом повного циклу оновлення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи доводить щогодинний періодичний збій невідповідність lifetime?',
          a: 'Ні. Час оновлення є лише підказкою. Порівняйте фактичні переговори, сумісність пропозицій, заміну SA та лічильники пересилання, замість виводити причину з періодичності.'
        },
        {
          q: 'Як довести, що замінений child SA справді передавав трафік?',
          a: 'Порівняйте старий і новий SPI на протилежних вузлах і переконайтеся, що лічильники трафіку перейшли на нову пару. Тимчасове співіснування є нормою. Статус up із нерухомими лічильниками може приховувати непридатну заміну.'
        }
      ],
      labExercise: {
        title: 'Діагностика втрати окремої підмережі під час rekey IPsec',
        objectives: [
          'Експлуатація моніторить лише .10. Застосунок на .200 припиняє відповідати за регулярним розкладом.',
          'Очікуваний доказ (змодельовано) · Ілюстративний інцидент: два налаштовані селектори, після оновлення активний лише один. Мережа /24 і далі маршрутизується через цільовий тунель. Нижня половина залишається доступною.'
        ],
        steps: [
          'Створіть очищену від чутливих даних хронологію: о 09:59 обидва зонди справні, о 10:00 невдале узгодження для B, о 10:01 втрата верхньої половини. Визначте, що спростувало б гіпотезу про PFS. Додайте другий зонд без скидання тунелю.',
          'Відновіть попередньо узгоджені параметри Phase 2 з обох боків. Перевірте обидва зонди протягом повного циклу оновлення.'
        ]
      }
    },
    {
      title: 'Diagnostyka utraty pojedynczej podsieci podczas rekey IPsec',
      overview: 'Działające powiązanie IKE może obsługiwać kilka definicji Phase 2. Zmieniona propozycja lub wymóg PFS mogą ujawnić się dopiero podczas odnawiania, podczas gdy pozostałe selektory nadal działają. Zestaw pierwszą awarię z dowodami odnowienia przed obwinieniem łącza.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.4 • izolowane licencjonowane laboratorium, wyłącznie indeksowana dokumentacja · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć wcześniej uzgodnione parametry Phase 2 po obu stronach. Zweryfikuj obie sondy przez pełny cykl odnowienia.'
        }
      ],
      architectureDetails: [
        '192.0.2.0/24 → wspólna brama IKE → selektor A 198.51.100.0/25 i selektor B 198.51.100.128/25'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Zespół operacyjny monitoruje wyłącznie .10. Aplikacja pod adresem .200 przestaje odpowiadać według regularnego harmonogramu.',
          causes: [
            'Porównaj stan SA dla konkretnych selektorów, logi i czas odnowienia na obu węzłach. Sprawdź propozycje oraz PFS przed wskazaniem przyczyny. Jeśli oba SA istnieją, zbadaj zamiast tego politykę, NAT i routing powrotny. Traktuj szczegółowe wyjście SA jako dane wrażliwe.'
          ],
          resolution: [
            'Utwórz zanonimizowaną oś czasu: 09:59 obie sondy sprawne, 10:00 nieudana negocjacja dla B i 10:01 utrata górnej połowy. Określ, co obaliłoby hipotezę o PFS. Dodaj drugą sondę bez resetowania tunelu.',
            'Oczekiwany dowód (symulacja) · Przykładowy incydent: dwa skonfigurowane selektory, jeden aktywny po odnowieniu. Sieć /24 nadal rozwiązuje się przez docelowy tunel. Dolna połowa pozostaje osiągalna.',
            'Przywróć wcześniej uzgodnione parametry Phase 2 po obu stronach. Zweryfikuj obie sondy przez pełny cykl odnowienia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy powtarzająca się co godzinę awaria dowodzi niezgodności lifetime?',
          a: 'Nie. Czas odnowienia jest jedynie tropem. Porównaj rzeczywiste negocjacje, zgodność propozycji, podmianę SA i liczniki przekazywania zamiast wnioskować o przyczynie wyłącznie z okresowości.'
        },
        {
          q: 'Jak udowodnić, że zastępcze child SA rzeczywiście przenosiło ruch?',
          a: 'Porównaj stare i nowe SPI na przeciwnych węzłach i obserwuj przejście liczników ruchu na nową parę. Chwilowe współistnienie jest normalne. Stan up z nieruchomymi licznikami może ukrywać bezużyteczne zastąpienie.'
        }
      ],
      labExercise: {
        title: 'Diagnostyka utraty pojedynczej podsieci podczas rekey IPsec',
        objectives: [
          'Zespół operacyjny monitoruje wyłącznie .10. Aplikacja pod adresem .200 przestaje odpowiadać według regularnego harmonogramu.',
          'Oczekiwany dowód (symulacja) · Przykładowy incydent: dwa skonfigurowane selektory, jeden aktywny po odnowieniu. Sieć /24 nadal rozwiązuje się przez docelowy tunel. Dolna połowa pozostaje osiągalna.'
        ],
        steps: [
          'Utwórz zanonimizowaną oś czasu: 09:59 obie sondy sprawne, 10:00 nieudana negocjacja dla B i 10:01 utrata górnej połowy. Określ, co obaliłoby hipotezę o PFS. Dodaj drugą sondę bez resetowania tunelu.',
          'Przywróć wcześniej uzgodnione parametry Phase 2 po obu stronach. Zweryfikuj obie sondy przez pełny cykl odnowienia.'
        ]
      }
    }
  );

  // 7. fg-api-vdom
  reg(
    'fg-api-vdom',
    {
      title: 'Запобігання помилковому видаленню через неповну інвентаризацію VDOM',
      overview: 'Авторизоване читання може охоплювати меншу область, ніж очікує завдання синхронізації. Трактуйте відсутню область як невідому. Інакше обмежений сервісний обліковий запис може змусити справну філію виглядати виведеною з експлуатації.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.4 • ізольована ліцензована лабораторія, лише індексована документація · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Зберігайте останній повний знімок і відкидайте неповні результати. Відновіть затверджені права читання через відповідального власника та повторіть запуск у режимі перегляду.'
        }
      ],
      architectureDetails: [
        'затверджений маніфест майданчика → обмежений зчитувач інвентаря → перевірка покриття по VDOM → запропоновані відмінності → перевірка людиною'
      ],
      cliTitles: [
        'Офлайн-макет · inventory_gate.py',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Після зміни дозволів успішно зчитується лише root. Наївне порівняння інвентаря позначає кожну адресу заводу як видалену.',
          causes: [
            'Порівняйте запитані та повернуті VDOM, статус відповіді, повноту сторінок, ідентичність пристрою та вік знімка. Проведіть аудит змін ролей. Уникайте розширення привілеїв лише для того, щоб завдання проходило.'
          ],
          resolution: [
            'Збережіть лише рядки Python як inventory_gate.py. Додайте спершу невдалу відповідь заводу, а потім валідну. Перевірте некоректні результати. Поясніть, як розширити макет, щоб відрізняти часткові сторінки від повного порожнього набору. Не використовуйте реальні токени.',
            'Очікуваний доказ (змодельовано) · Перший запуск друкує HOLD. Додавання успішної відповіді заводу з порожнім списком друкує REVIEW. Жодна гілка не санкціонує видалення.',
            'Зберігайте останній повний знімок і відкидайте неповні результати. Відновіть затверджені права читання через відповідального власника та повторіть запуск у режимі перегляду.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому успішної HTTP-відповіді недостатньо?',
          a: 'Транспортний успіх не доводить статус застосунку чи повноту покриття. Перевіряйте повернуту область та повноту даних перед обчисленням видалень.'
        },
        {
          q: 'Автоматизований запис завершився за тайм-аутом. Чи повинен конвеєр повторювати запит негайно?',
          a: 'Прочитайте точний об’єкт у потрібному VDOM і звірте його вміст із бажаним станом. Пристрій міг застосувати запис до втрати відповіді. Повторюйте лише після усунення неоднозначності та підтвердження ідемпотентності.'
        }
      ],
      labExercise: {
        title: 'Запобігання помилковому видаленню через неповну інвентаризацію VDOM',
        objectives: [
          'Після зміни дозволів успішно зчитується лише root. Наївне порівняння інвентаря позначає кожну адресу заводу як видалену.',
          'Очікуваний доказ (змодельовано) · Перший запуск друкує HOLD. Додавання успішної відповіді заводу з порожнім списком друкує REVIEW. Жодна гілка не санкціонує видалення.'
        ],
        steps: [
          'Збережіть лише рядки Python як inventory_gate.py. Додайте спершу невдалу відповідь заводу, а потім валідну. Перевірте некоректні результати. Поясніть, як розширити макет, щоб відрізняти часткові сторінки від повного порожнього набору. Не використовуйте реальні токени.',
          'Зберігайте останній повний знімок і відкидайте неповні результати. Відновіть затверджені права читання через відповідального власника та повторіть запуск у режимі перегляду.'
        ]
      }
    },
    {
      title: 'Zapobieganie wyzwalaniu usunięć przez niepełną inwentaryzację VDOM',
      overview: 'Autoryzowany odczyt może obejmować mniejszy zakres, niż oczekuje zadanie synchronizacji. Traktuj brakujący zakres jako nieznany. W przeciwnym razie ograniczone konto serwisowe może sprawić, że działający oddział będzie wyglądał na wycofany z eksploatacji.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.4 • izolowane licencjonowane laboratorium, wyłącznie indeksowana dokumentacja · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Zachowaj ostatnią pełną migawkę i odrzuć niekompletne kandydaty. Przywróć zatwierdzony zakres odczytu przez właściwego właściciela i uruchom ponownie w trybie przeglądu.'
        }
      ],
      architectureDetails: [
        'zatwierdzony manifest lokalizacji → czytnik inwentarza o ograniczonym zakresie → bramka pokrycia per VDOM → proponowane różnice → weryfikacja przez człowieka'
      ],
      cliTitles: [
        'Makieta offline · inventory_gate.py',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Po zmianie uprawnień udaje się odczytać tylko root. Naiwne porównanie inwentarza oznacza każdy adres zakładu jako usunięty.',
          causes: [
            'Porównaj żądane i zwrócone VDOM, status odpowiedzi, kompletność stronicowania, tożsamość urządzenia i wiek migawki. Przeprowadź audyt zmian ról. Unikaj rozszerzania uprawnień wyłącznie po to, aby zadanie przeszło.'
          ],
          resolution: [
            'Zapisz wyłącznie wiersze Pythona jako inventory_gate.py. Dodaj nieudaną odpowiedź zakładu, a następnie poprawną. Przetestuj błędnie sformatowane wyniki. Wyjaśnij, jak rozszerzyć makietę, aby odróżnić niepełne strony od kompletnego pustego zestawu. Nie używaj prawdziwych tokenów.',
            'Oczekiwany dowód (symulacja) · Pierwsze uruchomienie wypisuje HOLD. Dodanie pomyślnej odpowiedzi zakładu z pustą listą wypisuje REVIEW. Żadna gałąź nie autoryzuje usunięcia.',
            'Zachowaj ostatnią pełną migawkę i odrzuć niekompletne kandydaty. Przywróć zatwierdzony zakres odczytu przez właściwego właściciela i uruchom ponownie w trybie przeglądu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pomyślna odpowiedź HTTP jest niewystarczająca?',
          a: 'Sukces na warstwie transportowej nie potwierdza statusu aplikacji ani pokrycia zakresu. Zweryfikuj zwrócony zakres i kompletność przed wyliczaniem usunięć.'
        },
        {
          q: 'Zautomatyzowany zapis przekroczył limit czasu. Czy potok powinien natychmiast ponowić próbę?',
          a: 'Odczytaj dokładny obiekt w docelowym VDOM i uzgodnij jego zawartość z pożądanym stanem. Urządzenie mogło zastosować zapis przed utratą odpowiedzi. Ponów próbę dopiero po usunięciu niejednoznaczności i potwierdzeniu idempotentności.'
        }
      ],
      labExercise: {
        title: 'Zapobieganie wyzwalaniu usunięć przez niepełną inwentaryzację VDOM',
        objectives: [
          'Po zmianie uprawnień udaje się odczytać tylko root. Naiwne porównanie inwentarza oznacza każdy adres zakładu jako usunięty.',
          'Oczekiwany dowód (symulacja) · Pierwsze uruchomienie wypisuje HOLD. Dodanie pomyślnej odpowiedzi zakładu z pustą listą wypisuje REVIEW. Żadna gałąź nie autoryzuje usunięcia.'
        ],
        steps: [
          'Zapisz wyłącznie wiersze Pythona jako inventory_gate.py. Dodaj nieudaną odpowiedź zakładu, a następnie poprawną. Przetestuj błędnie sformatowane wyniki. Wyjaśnij, jak rozszerzyć makietę, aby odróżnić niepełne strony od kompletnego pustego zestawu. Nie używaj prawdziwych tokenów.',
          'Zachowaj ostatnią pełną migawkę i odrzuć niekompletne kandydaty. Przywróć zatwierdzony zakres odczytu przez właściwego właściciela i uruchom ponownie w trybie przeglądu.'
        ]
      }
    }
  );

  // 8. fg-route-leak
  reg(
    'fg-route-leak',
    {
      title: 'Доведення того, що вихідний список дозволених BGP блокує вужчі префікси',
      overview: 'Оголошення вужчої підмережі може перебити ретельно спроєктований агрегований шлях нижче за потоком. Здорова сесія BGP доводить транспорт і узгодження параметрів, а не бізнес-авторизацію кожного оголошення.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiOS 7.4 • ізольована ліцензована лабораторія, лише індексована документація · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Вилучіть синтетичні кандидати маршрутів перед від’єднанням тестової політики. Переконайтеся, що у сусіда не залишилося тестових маршрутів.'
        }
      ],
      architectureDetails: [
        'локальні кандидати BGP → вихідна route-map → сусід 203.0.113.2 → отримані префікси → віддалений найкращий шлях'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Старий запис route-map із permit-any передує запланованому обмеженню.',
          causes: [
            'Підтвердіть, що маршрути-кандидати існують локально. Перевірте послідовність route-map, точні межі префікса та напрямок для сусіда. Відсутність маршруту, який ніколи не генерувався, не є доказом роботи фільтра.'
          ],
          resolution: [
            'На папері пропустіть агрегат, обидва вкладені /25, сторонній /24 та маршрут за замовчуванням крізь упорядковані правила. Повторіть із широким першим permit. У закритій лабораторії використовуйте лише синтетичні тестові префікси та порівняйте оголошення.',
            'Очікуваний доказ (змодельовано) · Синтетичний експорт: лише 192.0.2.0/24. Ні 192.0.2.128/25, ні 198.51.100.0/24 не з’являються. Перевірте таблицю BGP нижчестоящого вузла незалежно.',
            'Вилучіть синтетичні кандидати маршрутів перед від’єднанням тестової політики. Переконайтеся, що у сусіда не залишилося тестових маршрутів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо окремо перевіряти отримання на нижчестоящому вузлі?',
          a: 'Локальний вивід експорту не показує віддалену фільтрацію імпорту чи вибір найкращого шляху. Перевіряйте обидва боки, щоб відрізняти оголошення від інсталяції в таблицю.'
        },
        {
          q: 'Як довести, що маршрут до спільного сервісу не створює несанкціонованого транзиту?',
          a: 'Перелічіть затверджені префікси та негативні контролі для кожного тенанта. Перевірте як таблиці пересилання, так і політики безпеки. Підтвердьте доступність DNS від клієнта та заборонений потік peer-to-peer через ту саму спільну межу.'
        }
      ],
      labExercise: {
        title: 'Доведення того, що вихідний список дозволених BGP блокує вужчі префікси',
        objectives: [
          'Старий запис route-map із permit-any передує запланованому обмеженню.',
          'Очікуваний доказ (змодельовано) · Синтетичний експорт: лише 192.0.2.0/24. Ні 192.0.2.128/25, ні 198.51.100.0/24 не з’являються. Перевірте таблицю BGP нижчестоящого вузла незалежно.'
        ],
        steps: [
          'На папері пропустіть агрегат, обидва вкладені /25, сторонній /24 та маршрут за замовчуванням крізь упорядковані правила. Повторіть із широким першим permit. У закритій лабораторії використовуйте лише синтетичні тестові префікси та порівняйте оголошення.',
          'Вилучіть синтетичні кандидати маршрутів перед від’єднанням тестової політики. Переконайтеся, що у сусіда не залишилося тестових маршрутів.'
        ]
      }
    },
    {
      title: 'Dowodzenie, że wychodząca lista dozwolonych BGP blokuje bardziej szczegółowe prefiksy',
      overview: 'Rozgłoszenie bardziej szczegółowej podsieci może nadpisać starannie zaprojektowaną ścieżkę zagregowaną w dalszej części sieci. Zdrowa sesja BGP dowodzi transportu i negocjacji, a nie biznesowej autoryzacji każdego rozgłoszenia.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiOS 7.4 • izolowane licencjonowane laboratorium, wyłącznie indeksowana dokumentacja · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Wycofaj syntetyczne trasy kandydujące przed odpięciem polityki testowej. Potwierdź, że sąsiad nie ma pozostałości tras testowych.'
        }
      ],
      architectureDetails: [
        'lokalni kandydaci BGP → wychodząca route-map → sąsiad 203.0.113.2 → odebrane prefiksy → zdalna najlepsza ścieżka'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Stary wpis route-map z permit-any poprzedza zamierzone ograniczenie.',
          causes: [
            'Potwierdź, że trasy kandydujące istnieją lokalnie. Sprawdź sekwencję route-map, dokładne granice prefiksów oraz kierunek sąsiada. Brak trasy nigdy niepochodzącej z lokalnego routera nie jest dowodem działania filtra.'
          ],
          resolution: [
            'Na papierze przepuść agregat, obie zawierające się w nim sieci /25, niepowiązaną /24 oraz trasę domyślną przez uporządkowane reguły. Powtórz z szerokim pierwszym permit. W zamkniętym laboratorium użyj wyłącznie syntetycznych prefiksów testowych i porównaj rozgłoszenia.',
            'Oczekiwany dowód (symulacja) · Eksport syntetyczny: wyłącznie 192.0.2.0/24. Ani 192.0.2.128/25, ani 198.51.100.0/24 się nie pojawiają. Sprawdź tablicę BGP po stronie sąsiada niezależnie.',
            'Wycofaj syntetyczne trasy kandydujące przed odpięciem polityki testowej. Potwierdź, że sąsiad nie ma pozostałości tras testowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego należy osobno sprawdzać odbiór po stronie odbierającej?',
          a: 'Lokalny widok eksportu nie pokazuje zdalnego filtrowania importu ani wyboru najlepszej ścieżki. Zweryfikuj oba końce, aby odróżnić rozgłoszenie od instalacji w tablicy.'
        },
        {
          q: 'Jak udowodnić, że trasa do usługi współdzielonej nie tworzy nieautoryzowanego tranzytu?',
          a: 'Wylicz zatwierdzone prefiksy oraz kontrole negatywne dla każdego tenanta. Sprawdź zarówno tablice przekazywania, jak i polityki bezpieczeństwa. Zweryfikuj osiągalność DNS od klienta i zablokowany przepływ peer-to-peer przez tę samą wspólną granicę.'
        }
      ],
      labExercise: {
        title: 'Dowodzenie, że wychodząca lista dozwolonych BGP blokuje bardziej szczegółowe prefiksy',
        objectives: [
          'Stary wpis route-map z permit-any poprzedza zamierzone ograniczenie.',
          'Oczekiwany dowód (symulacja) · Eksport syntetyczny: wyłącznie 192.0.2.0/24. Ani 192.0.2.128/25, ani 198.51.100.0/24 się nie pojawiają. Sprawdź tablicę BGP po stronie sąsiada niezależnie.'
        ],
        steps: [
          'Na papierze przepuść agregat, obie zawierające się w nim sieci /25, niepowiązaną /24 oraz trasę domyślną przez uporządkowane reguły. Powtórz z szerokim pierwszym permit. W zamkniętym laboratorium użyj wyłącznie syntetycznych prefiksów testowych i porównaj rozgłoszenia.',
          'Wycofaj syntetyczne trasy kandydujące przed odpięciem polityki testowej. Potwierdź, że sąsiad nie ma pozostałości tras testowych.'
        ]
      }
    }
  );

  // 9. fm-revision-drift
  reg(
    'fm-revision-drift',
    {
      title: 'Узгодження аварійного правила без втрати паралельної правки',
      overview: 'Керований пристрій, його база пристрою на боці менеджера та пакет політик ADOM можуть відображати різні моменти часу. Саме лише успішне отримання (retrieve) не доводить, що пакет політик містить кожне заплановане правило. Використовуйте тристороннє порівняння з останньою інстальованою базовою лінією.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiManager 7.6.6 · ліцензований ізольований ADOM або настільний розбір · індексована витримка вендора · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Зберігайте початковий пакет, ревізію пристрою та запис про аварійний виняток. Якщо пілот порушує DNS, відновіть затверджений об’єднаний намір за процедурою керування змінами та перевірте новий запит перед продовженням розгортання.'
        }
      ],
      architectureDetails: [
        'Plant A FortiGate → отримати поточну ревізію → база пристрою. Затверджений намір → пакет ADOM → попередній перегляд інсталяції → Plant A. Це окремі переходи.'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Аварійний шлях DNS має залишатися до 18:00. Зміна моніторингу готова о 16:00, але попередній перегляд видаляє тимчасовий дозвіл.',
          causes: [
            'Заморозьте інсталяцію. Визначте останню затверджену ревізію, фактичні активні правила, відповідального за очікувані зміни та причину локальної відмінності. Виконуйте retrieve лише після збереження незбережених змін у менеджері. Узгодьте політику окремо, перевірте посилання на об’єкти та порівняйте підсумковий порядок на кожному цільовому пристрої.'
          ],
          resolution: [
            'Додайте до макета власника, термін дії та очікувану дію для кожної дельти. В ізольованому ADOM відтворіть конфлікт із безпечними сервісами. Порівняйте контрольоване ручне узгодження з імпортом у окремий тестовий пакет. Вимагайте відсутності неочікуваних видалень перед пілотом на одному пристрої.',
            'Очікуваний доказ (змодельовано) · Негайна інсталяція може видалити аварійне правило. Після узгодження збережіть 17 із затвердженим терміном дії, додайте 25 і тримайте обидва перед 99. Попередній перегляд, що видаляє 17, порушує заявлену вимогу лабораторії.',
            'Зберігайте початковий пакет, ревізію пристрою та запис про аварійний виняток. Якщо пілот порушує DNS, відновіть затверджений об’єднаний намір за процедурою керування змінами та перевірте новий запит перед продовженням розгортання.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка сторона є джерелом істини після аварійної зміни?',
          a: 'Затверджений намір включає як центральну базову лінію, так і санкціонований виняток. Жодна з конфліктуючих копій не є повною. Узгодьте права власності, перш ніж обирати, які поля зберегти.'
        },
        {
          q: 'Чому новий імпорт також може бути руйнівним?',
          a: 'Імпорт може перенести значення з пристрою у спільні об’єкти або затінити іншу очікувану правку. Порівняйте залежності та протестуйте в обмеженому середовищі перед заміною робочого пакета.'
        }
      ],
      labExercise: {
        title: 'Узгодження аварійного правила без втрати паралельної правки',
        objectives: [
          'Аварійний шлях DNS має залишатися до 18:00. Зміна моніторингу готова о 16:00, але попередній перегляд видаляє тимчасовий дозвіл.',
          'Очікуваний доказ (змодельовано) · Негайна інсталяція може видалити аварійне правило. Після узгодження збережіть 17 із затвердженим терміном дії, додайте 25 і тримайте обидва перед 99. Попередній перегляд, що видаляє 17, порушує заявлену вимогу лабораторії.'
        ],
        steps: [
          'Додайте до макета власника, термін дії та очікувану дію для кожної дельти. В ізольованому ADOM відтворіть конфлікт із безпечними сервісами. Порівняйте контрольоване ручне узгодження з імпортом у окремий тестовий пакет. Вимагайте відсутності неочікуваних видалень перед пілотом на одному пристрої.',
          'Зберігайте початковий пакет, ревізію пристрою та запис про аварійний виняток. Якщо пілот порушує DNS, відновіть затверджений об’єднаний намір за процедурою керування змінами та перевірте новий запит перед продовженням розгортання.'
        ]
      }
    },
    {
      title: 'Uzgadnianie reguły awaryjnej bez utraty równoległej edycji',
      overview: 'Zarządzane urządzenie, jego baza urządzenia po stronie menedżera oraz pakiet polityk ADOM mogą reprezentować różne punkty w czasie. Samo pomyślne pobranie (retrieve) nie dowodzi, że pakiet polityk zawiera każdą zamierzoną regułę. Zastosuj trójstronne porównanie z ostatnio zainstalowaną linią bazową.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiManager 7.6.6 · licencjonowany izolowany ADOM lub ćwiczenie teoretyczne · indeksowany fragment dokumentacji producenta · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Zachowaj oryginalny pakiet, rewizję urządzenia oraz zapis wyjątku awaryjnego. Jeśli pilotaż zepsuje DNS, przywróć zatwierdzoną scaloną intencję w ramach kontroli zmian i zweryfikuj nowe zapytanie przed wznowieniem wdrożenia.'
        }
      ],
      architectureDetails: [
        'Plant A FortiGate → pobierz bieżącą rewizję → baza urządzenia. Zatwierdzona intencja → pakiet ADOM → podgląd instalacji → Plant A. Są to odrębne przejścia.'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Awaryjna ścieżka DNS musi pozostać do 18:00. Zmiana monitoringu jest gotowa o 16:00, ale podgląd usuwa tymczasowe zezwolenie.',
          causes: [
            'Wstrzymaj instalację. Zidentyfikuj ostatnią zatwierdzoną rewizję, rzeczywiste działające reguły, właściciela oczekujących zmian oraz powód lokalnej różnicy. Wykonaj retrieve dopiero po zapisaniu niezapisanych zmian w menedżerze. Uzgodnij politykę osobno, przejrzyj odwołania do obiektów i porównaj wynikową kolejność na każdym docelowym urządzeniu.'
          ],
          resolution: [
            'Opisz makietę właścicielem, czasem wygaśnięcia i oczekiwanym działaniem dla każdej delty. W izolowanym ADOM odtwórz konflikt przy użyciu bezpiecznych usług. Porównaj kontrolowane ręczne uzgodnienie z importem do osobnego pakietu testowego. Wymagaj braku nieoczekiwanych usunięć przed pilotażem na jednym urządzeniu.',
            'Oczekiwany dowód (symulacja) · Natychmiastowa instalacja może usunąć regułę awaryjną. Po uzgodnieniu zachowaj 17 z zatwierdzonym wygaśnięciem, dodaj 25 i utrzymaj obie przed 99. Podgląd usuwający 17 narusza określony wymóg laboratorium.',
            'Zachowaj oryginalny pakiet, rewizję urządzenia oraz zapis wyjątku awaryjnego. Jeśli pilotaż zepsuje DNS, przywróć zatwierdzoną scaloną intencję w ramach kontroli zmian i zweryfikuj nowe zapytanie przed wznowieniem wdrożenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Która strona jest źródłem prawdy po zmianie awaryjnej?',
          a: 'Zatwierdzona intencja obejmuje zarówno centralną linię bazową, jak i autoryzowany wyjątek. Żadna z kolidujących kopii nie jest kompletna. Uzgodnij własność przed wyborem pól do zachowania.'
        },
        {
          q: 'Dlaczego nowy import również może być destrukcyjny?',
          a: 'Import może przejąć wartości z urządzenia do współdzielonych obiektów lub przesłonić inną oczekującą edycję. Porównaj zależności i przetestuj w ograniczonym środowisku przed zastąpieniem pakietu roboczego.'
        }
      ],
      labExercise: {
        title: 'Uzgadnianie reguły awaryjnej bez utraty równoległej edycji',
        objectives: [
          'Awaryjna ścieżka DNS musi pozostać do 18:00. Zmiana monitoringu jest gotowa o 16:00, ale podgląd usuwa tymczasowe zezwolenie.',
          'Oczekiwany dowód (symulacja) · Natychmiastowa instalacja może usunąć regułę awaryjną. Po uzgodnieniu zachowaj 17 z zatwierdzonym wygaśnięciem, dodaj 25 i utrzymaj obie przed 99. Podgląd usuwający 17 narusza określony wymóg laboratorium.'
        ],
        steps: [
          'Opisz makietę właścicielem, czasem wygaśnięcia i oczekiwanym działaniem dla każdej delty. W izolowanym ADOM odtwórz konflikt przy użyciu bezpiecznych usług. Porównaj kontrolowane ręczne uzgodnienie z importem do osobnego pakietu testowego. Wymagaj braku nieoczekiwanych usunięć przed pilotażem na jednym urządzeniu.',
          'Zachowaj oryginalny pakiet, rewizję urządzenia oraz zapis wyjątku awaryjnego. Jeśli pilotaż zepsuje DNS, przywróć zatwierdzoną scaloną intencję w ramach kontroli zmian i zweryfikuj nowe zapytanie przed wznowieniem wdrożenia.'
        ]
      }
    }
  );

  // 10. fm-object-conflict
  reg(
    'fm-object-conflict',
    {
      title: 'Вирішення колізії імен імпортованих об’єктів між заводами',
      overview: 'Те саме відображуване ім’я може позначати несумісну адресацію на різних майданчиках. Прийняття значення з одного пристрою у спільний об’єкт ADOM може перенаправити дозволи для кожного пакета, що посилається на це ім’я.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiManager 7.6.0 · ліцензований ізольований ADOM або настільний розбір · індексована витримка вендора · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відхиліть запропонований імпорт, якщо змінюються непов’язані адресати. Відновіть попереднє визначення об’єкта та прив’язки в менеджері перед попереднім переглядом зачеплених пристроїв. Незалежно перевірте будь-які вже інстальовані зміни.'
        }
      ],
      architectureDetails: [
        'Наявний об’єкт ADOM ERP вказує на центральний 192.0.2.10. Новий завод використовує ERP для локального 198.51.100.10. На обидва посилаються окремі політики HTTPS.'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Майстер імпорту підсвічує конфліктуючі значення, а колега пропонує прийняти всі об’єкти пристрою, бо майданчик уже працює.',
          causes: [
            'Складіть список споживачів об’єкта перед вибором способу розв’язання конфлікту. Порівняйте сімейство адрес, значення, прив’язку інтерфейсів і вкладені групи. Відрізняйте справді спільну ідентичність від випадкового збігу написання. Перевірте кожну результуючу політику в цільовому контексті.'
          ],
          resolution: [
            'Побудуйте триколонкову матрицю посилань для PL, DE та CZ. Простежте одне заплановане з’єднання та одне з’єднання на хибний майданчик для кожної цілі. У лабораторному пакеті створіть явно обмежену заміну та збережіть звіт про імпорт.',
            'Очікуваний доказ (змодельовано) · Правило CZ вказує на власний хост. PL і DE й далі використовують початковий центральний хост. У інших пакетах не з’являється жодних несанкціонованих дозволів.',
            'Відхиліть запропонований імпорт, якщо змінюються непов’язані адресати. Відновіть попереднє визначення об’єкта та прив’язки в менеджері перед попереднім переглядом зачеплених пристроїв. Незалежно перевірте будь-які вже інстальовані зміни.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли перейменування краще за спільний динамічний об’єкт?',
          a: 'Використовуйте окремі імена, коли сервіси мають різних власників або життєві цикли. Динамічний об’єкт із мапінгом доречніший для одного логічного сервісу, що по-різному представлений на кожному майданчику.'
        },
        {
          q: 'Чому потрібно перевіряти членство в групах, а не лише прямі посилання в політиках?',
          a: 'Правило може посилатися на об’єкт опосередковано через вкладені групи. Пошук лише прямого використання може пропустити зачеплені пакети.'
        }
      ],
      labExercise: {
        title: 'Вирішення колізії імен імпортованих об’єктів між заводами',
        objectives: [
          'Майстер імпорту підсвічує конфліктуючі значення, а колега пропонує прийняти всі об’єкти пристрою, бо майданчик уже працює.',
          'Очікуваний доказ (змодельовано) · Правило CZ вказує на власний хост. PL і DE й далі використовують початковий центральний хост. У інших пакетах не з’являється жодних несанкціонованих дозволів.'
        ],
        steps: [
          'Побудуйте триколонкову матрицю посилань для PL, DE та CZ. Простежте одне заплановане з’єднання та одне з’єднання на хибний майданчик для кожної цілі. У лабораторному пакеті створіть явно обмежену заміну та збережіть звіт про імпорт.',
          'Відхиліть запропонований імпорт, якщо змінюються непов’язані адресати. Відновіть попереднє визначення об’єкта та прив’язки в менеджері перед попереднім переглядом зачеплених пристроїв. Незалежно перевірте будь-які вже інстальовані зміни.'
        ]
      }
    },
    {
      title: 'Rozwiązywanie kolizji nazw zaimportowanych obiektów między zakładami',
      overview: 'Ta sama nazwa wyświetlana może reprezentować niezgodną adresację w różnych lokalizacjach. Zaakceptowanie wartości z jednego urządzenia do współdzielonego obiektu ADOM może przekierować uprawnienia dla każdego pakietu odwołującego się do tej nazwy.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiManager 7.6.0 · licencjonowany izolowany ADOM lub ćwiczenie teoretyczne · indeksowany fragment dokumentacji producenta · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Odrzuć proponowany import, jeśli zmieniają się niepowiązane cele. Przywróć poprzednią definicję obiektu i powiązania w menedżerze przed podglądem dla urządzeń objętych zmianą. Niezależnie zweryfikuj wszelkie już zainstalowane zmiany.'
        }
      ],
      architectureDetails: [
        'Istniejący obiekt ADOM ERP wskazuje centralny 192.0.2.10. Nowy zakład używa nazwy ERP dla lokalnego 198.51.100.10. Oba są przywoływane przez osobne polityki HTTPS.'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Kreator importu podświetla kolidujące wartości, a kolega sugeruje zaakceptowanie wszystkich obiektów urządzenia, ponieważ lokalizacja już działa.',
          causes: [
            'Sporządź listę konsumentów obiektu przed wyborem sposobu rozwiązania konfliktu. Porównaj rodzinę adresów, wartość, powiązanie z interfejsem oraz grupy zagnieżdżone. Odróżnij rzeczywiście współdzieloną tożsamość od przypadkowej zbieżności nazw. Przejrzyj każdą wynikową politykę w docelowym kontekście.'
          ],
          resolution: [
            'Zbuduj trzykolumnową macierz odniesień dla PL, DE i CZ. Prześledź jedno zamierzone połączenie oraz jedno połączenie do niewłaściwej lokalizacji dla każdego celu. W pakiecie laboratoryjnym utwórz jawnie ograniczony zamiennik i zachowaj raport importu.',
            'Oczekiwany dowód (symulacja) · Reguła CZ wskazuje na własny host. PL i DE nadal korzystają z pierwotnego hosta centralnego. W innych pakietach nie pojawiają się żadne nieautoryzowane uprawnienia.',
            'Odrzuć proponowany import, jeśli zmieniają się niepowiązane cele. Przywróć poprzednią definicję obiektu i powiązania w menedżerze przed podglądem dla urządzeń objętych zmianą. Niezależnie zweryfikuj wszelkie już zainstalowane zmiany.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy zmiana nazwy jest lepsza niż współdzielony obiekt dynamiczny?',
          a: 'Używaj odrębnych nazw, gdy usługi mają różnych właścicieli lub cykle życia. Mapowany obiekt jest bardziej odpowiedni dla jednej usługi logicznej reprezentowanej odmiennie w każdej lokalizacji.'
        },
        {
          q: 'Dlaczego należy sprawdzać przynależność do grup oprócz odwołań bezpośrednio w politykach?',
          a: 'Reguła może odwoływać się do obiektu pośrednio przez grupy zagnieżdżone. Wyszukiwanie wyłącznie bezpośrednich użyć może pominąć pakiety objęte zmianą.'
        }
      ],
      labExercise: {
        title: 'Rozwiązywanie kolizji nazw zaimportowanych obiektów między zakładami',
        objectives: [
          'Kreator importu podświetla kolidujące wartości, a kolega sugeruje zaakceptowanie wszystkich obiektów urządzenia, ponieważ lokalizacja już działa.',
          'Oczekiwany dowód (symulacja) · Reguła CZ wskazuje na własny host. PL i DE nadal korzystają z pierwotnego hosta centralnego. W innych pakietach nie pojawiają się żadne nieautoryzowane uprawnienia.'
        ],
        steps: [
          'Zbuduj trzykolumnową macierz odniesień dla PL, DE i CZ. Prześledź jedno zamierzone połączenie oraz jedno połączenie do niewłaściwej lokalizacji dla każdego celu. W pakiecie laboratoryjnym utwórz jawnie ograniczony zamiennik i zachowaj raport importu.',
          'Odrzuć proponowany import, jeśli zmieniają się niepowiązane cele. Przywróć poprzednią definicję obiektu i powiązania w menedżerze przed podglądem dla urządzeń objętych zmianą. Niezależnie zweryfikuj wszelkie już zainstalowane zmiany.'
        ]
      }
    }
  );

  // 11. fm-interface-map
  reg(
    'fm-interface-map',
    {
      title: 'Перевірка нормалізованих мапінгів інтерфейсів перед оновленням обладнання',
      overview: 'Повторюваний пакет політик виражає намір через логічні імена інтерфейсів. Підтримувані мапінги перетворюють ці імена на фактичні інтерфейси. Зміна моделі або нестандартна схема кабелювання можуть зробити платформенне значення за замовчуванням недійсним на одному з майданчиків.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiManager 7.6.6 · ліцензований ізольований ADOM або настільний розбір · індексована витримка вендора · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Зберігайте попередній мапінг прив’язаним до попередньої інвентаризації обладнання. Якщо заміну відкочують, відновіть відповідний мапінг і перевірте як дозволені, так і заборонені потоки.'
        }
      ],
      architectureDetails: [
        'Джерело пакета LAN → внутрішній інтерфейс конкретної філії. Призначення пакета PARTNER → затверджений фізичний або логічний WAN. Перевірте після мапінгу та перед вибором цілей інсталяції.'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Попередній перегляд пакета синтаксично коректний, але після заміни моделі націлений на хибний локальний інтерфейс.',
          causes: [
            'Спочатку підтвердіть пристрій, VDOM і точну платформу. Порівняйте платформенні значення за замовчуванням і винятки для конкретного пристрою з фізичною належністю портів. Простежте маршрути та зони після розкриття об’єкта. Коректне ім’я інтерфейсу є слабшим доказом, ніж правильний шлях сервісу.'
          ],
          resolution: [
            'Оберіть цілі, що підтримують імена портів із прикладу, або адаптуйте робочу таблицю. Розкрийте мапінг для обох майданчиків. На одноразовому менеджері налаштуйте підтримуваний per-device мапінг для B та порівняйте згенеровану політику і досяжність призначення.',
            'Очікуваний доказ (змодельовано) · Майданчик A залишається без змін. Заміна B перетворює PARTNER на port5 на обладнанні, що має такий порт. Жодна сервісна політика не посилається на підключення керування.',
            'Зберігайте попередній мапінг прив’язаним до попередньої інвентаризації обладнання. Якщо заміну відкочують, відновіть відповідний мапінг і перевірте як дозволені, так і заборонені потоки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи варто стандартизувати виключно за номером моделі?',
          a: 'Лише тоді, коли кабелювання та ролі інтерфейсів також стандартизовані. Винятки потребують мапінгу на рівні пристрою та перевірки інвентаря перед інсталяцією.'
        },
        {
          q: 'Як автоматизувати перевірку мапінгу?',
          a: 'Зіставте розкриті інтерфейси з інвентарем за ідентифікатором пристрою та VDOM. Відхиляйте невідомі ролі, відсутні порти та сервісні мапінги на захищені лінки керування.'
        }
      ],
      labExercise: {
        title: 'Перевірка нормалізованих мапінгів інтерфейсів перед оновленням обладнання',
        objectives: [
          'Попередній перегляд пакета синтаксично коректний, але після заміни моделі націлений на хибний локальний інтерфейс.',
          'Очікуваний доказ (змодельовано) · Майданчик A залишається без змін. Заміна B перетворює PARTNER на port5 на обладнанні, що має такий порт. Жодна сервісна політика не посилається на підключення керування.'
        ],
        steps: [
          'Оберіть цілі, що підтримують імена портів із прикладу, або адаптуйте робочу таблицю. Розкрийте мапінг для обох майданчиків. На одноразовому менеджері налаштуйте підтримуваний per-device мапінг для B та порівняйте згенеровану політику і досяжність призначення.',
          'Зберігайте попередній мапінг прив’язаним до попередньої інвентаризації обладнання. Якщо заміну відкочують, відновіть відповідний мапінг і перевірте як дозволені, так і заборонені потоки.'
        ]
      }
    },
    {
      title: 'Weryfikacja znormalizowanych mapowań interfejsów przed wymianą sprzętu',
      overview: 'Powtarzalny pakiet polityk wyraża intencję za pomocą logicznych nazw interfejsów. Obsługiwane mapowania tłumaczą te nazwy na rzeczywiste interfejsy. Zmiana modelu lub niestandardowy plan okablowania mogą unieważnić ustawienie domyślne platformy w jednej lokalizacji.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiManager 7.6.6 · licencjonowany izolowany ADOM lub ćwiczenie teoretyczne · indeksowany fragment dokumentacji producenta · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Zachowaj wcześniejsze mapowanie powiązane z wcześniejszą inwentaryzacją sprzętu. Jeśli wymiana zostanie wycofana, przywróć pasujące mapowanie i zweryfikuj zarówno dozwolone, jak i zablokowane przepływy.'
        }
      ],
      architectureDetails: [
        'Źródło pakietu LAN → właściwy dla oddziału interfejs wewnętrzny. Cel pakietu PARTNER → zatwierdzony fizyczny lub logiczny WAN. Zweryfikuj po mapowaniu i przed wyborem celów instalacji.'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Podgląd pakietu jest poprawny składniowo, ale po wymianie modelu trafia w niewłaściwy lokalny interfejs.',
          causes: [
            'Najpierw potwierdź urządzenie, VDOM i dokładną platformę. Porównaj domyślne wartości platformy oraz wyjątki dla danego urządzenia z fizyczną przynależnością portów. Prześledź trasy i strefy po rozwiązaniu obiektu. Poprawna nazwa interfejsu jest słabszym dowodem niż właściwa ścieżka usługi.'
          ],
          resolution: [
            'Wybierz cele obsługujące przykładowe nazwy portów lub dostosuj arkusz. Rozwiąż mapowanie dla obu lokalizacji. Na jednorazowym menedżerze skonfiguruj obsługiwane mapowanie per-device dla B i porównaj wygenerowaną politykę oraz osiągalność celu.',
            'Oczekiwany dowód (symulacja) · Lokalizacja A pozostaje bez zmian. Zamiennik B rozwiązuje PARTNER na port5 na sprzęcie posiadającym ten port. Żadna polityka usługowa nie odwołuje się do portu zarządzania.',
            'Zachowaj wcześniejsze mapowanie powiązane z wcześniejszą inwentaryzacją sprzętu. Jeśli wymiana zostanie wycofana, przywróć pasujące mapowanie i zweryfikuj zarówno dozwolone, jak i zablokowane przepływy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy standaryzowałbyś wyłącznie po numerze modelu?',
          a: 'Tylko wtedy, gdy okablowanie i role interfejsów są również ustandaryzowane. Wyjątki wymagają mapowania przypisanego do urządzenia oraz sprawdzenia inwentarza przed instalacją.'
        },
        {
          q: 'Jak zautomatyzować przegląd mapowań?',
          a: 'Połącz wyrenderowane interfejsy z inwentarzem według identyfikatora urządzenia i VDOM. Odrzucaj nieznane role, brakujące porty oraz mapowania usługowe wskazujące na chronione łącza zarządzania.'
        }
      ],
      labExercise: {
        title: 'Weryfikacja znormalizowanych mapowań interfejsów przed wymianą sprzętu',
        objectives: [
          'Podgląd pakietu jest poprawny składniowo, ale po wymianie modelu trafia w niewłaściwy lokalny interfejs.',
          'Oczekiwany dowód (symulacja) · Lokalizacja A pozostaje bez zmian. Zamiennik B rozwiązuje PARTNER na port5 na sprzęcie posiadającym ten port. Żadna polityka usługowa nie odwołuje się do portu zarządzania.'
        ],
        steps: [
          'Wybierz cele obsługujące przykładowe nazwy portów lub dostosuj arkusz. Rozwiąż mapowanie dla obu lokalizacji. Na jednorazowym menedżerze skonfiguruj obsługiwane mapowanie per-device dla B i porównaj wygenerowaną politykę oraz osiągalność celu.',
          'Zachowaj wcześniejsze mapowanie powiązane z wcześniejszą inwentaryzacją sprzętu. Jeśli wymiana zostanie wycofana, przywróć pasujące mapowanie i zweryfikuj zarówno dozwolone, jak i zablokowane przepływy.'
        ]
      }
    }
  );

  // 12. fm-adom-restore
  reg(
    'fm-adom-restore',
    {
      title: 'Вибір масштабу відновлення після регресії спільного об’єкта',
      overview: 'Ревізія ADOM захищає дані на боці менеджера на певний момент часу. Її відновлення може зачепити непов’язану роботу всередині домену. Відновлення стану менеджера та розгортання відновленого наміру на пристрої — це окремі рішення.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiManager 7.6.3 · ліцензований ізольований ADOM або настільний розбір · індексована витримка вендора · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Зберігайте як ревізію до відновлення, так і виправлену ревізію. Повторно перевірте ефективні об’єкти на A та B, збережіть затверджену правку C і зафіксуйте, які саме цілі отримали виправлення.'
        }
      ],
      architectureDetails: [
        'R1 спільна базова лінія → R2 затверджена зміна складу → R3 помилкова правка групи. A отримав R3, B досі працює на R2. C має іншу затверджену правку лише на боці менеджера.'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Кілька команд ділять домен. Відкат до зручної старої ревізії видалив би легітимну зміну друку.',
          causes: [
            'Визначте найменшу хибну дельту. Порівняйте обсяг, мітки часу та історію інсталяцій на цілях. Збережіть поточну ревізію перед тестуванням відновлення. Віддавайте перевагу точковій компенсуючій правці, якщо інакше зникне непов’язана затверджена робота.'
          ],
          resolution: [
            'Складіть таблицю впливу для відновлення R1, відновлення R2 та видалення лише TEST. Порівняйте радіус ураження та необхідні інсталяції на пристрої. У навчальному ADOM зробіть попередній перегляд найменш руйнівного варіанта без застосування до непов’язаних майданчиків.',
            'Очікуваний доказ (змодельовано) · Відновлення видаляє TEST, зберігаючи PRINT. A потребує коригувального перегляду політик. B уже має потрібну групу. Захистіть очікувану правку C від широкого відкату.',
            'Зберігайте як ревізію до відновлення, так і виправлену ревізію. Повторно перевірте ефективні об’єкти на A та B, збережіть затверджену правку C і зафіксуйте, які саме цілі отримали виправлення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як довести відновлення аудитору?',
          a: 'Покажіть затверджений diff, результат інсталяції для конкретного пристрою та незалежний негативний тест для TEST із позитивними контролями для ERP і PRINT. Фіксуйте ревізію пристрою окремо від ревізії ADOM.'
        },
        {
          q: 'Чому відновлення старішого затвердженого стану все одно ризиковане?',
          a: 'Затвердження стосувалося попереднього набору залежностей. Наступні затверджені зміни можуть спиратися на об’єкти чи посилання, яких немає в тій ревізії.'
        }
      ],
      labExercise: {
        title: 'Вибір масштабу відновлення після регресії спільного об’єкта',
        objectives: [
          'Кілька команд ділять домен. Відкат до зручної старої ревізії видалив би легітимну зміну друку.',
          'Очікуваний доказ (змодельовано) · Відновлення видаляє TEST, зберігаючи PRINT. A потребує коригувального перегляду політик. B уже має потрібну групу. Захистіть очікувану правку C від широкого відкату.'
        ],
        steps: [
          'Складіть таблицю впливу для відновлення R1, відновлення R2 та видалення лише TEST. Порівняйте радіус ураження та необхідні інсталяції на пристрої. У навчальному ADOM зробіть попередній перегляд найменш руйнівного варіанта без застосування до непов’язаних майданчиків.',
          'Зберігайте як ревізію до відновлення, так і виправлену ревізію. Повторно перевірте ефективні об’єкти на A та B, збережіть затверджену правку C і зафіксуйте, які саме цілі отримали виправлення.'
        ]
      }
    },
    {
      title: 'Wybór zakresu odzyskiwania po regresji współdzielonego obiektu',
      overview: 'Rewizja ADOM chroni dane po stronie menedżera w określonym punkcie w czasie. Jej przywrócenie może wpłynąć na niepowiązaną pracę wewnątrz domeny. Przywrócenie stanu menedżera i wdrożenie odzyskanej intencji na urządzenia to odrębne decyzje.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiManager 7.6.3 · licencjonowany izolowany ADOM lub ćwiczenie teoretyczne · indeksowany fragment dokumentacji producenta · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Zachowaj zarówno rewizję sprzed odzyskiwania, jak i poprawioną. Sprawdź ponownie efektywne obiekty na A i B, chroń zatwierdzoną edycję C i odnotuj, które cele faktycznie otrzymały poprawkę.'
        }
      ],
      architectureDetails: [
        'R1 wspólna linia bazowa → R2 zatwierdzona zmiana magazynu → R3 błędna edycja grupy. A otrzymał R3, B nadal działa na R2. C ma inną zatwierdzoną edycję wyłącznie w menedżerze.'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Kilka zespołów współdzieli domenę. Cofnięcie do wygodnej starszej rewizji usunęłoby legalną zmianę drukowania.',
          causes: [
            'Zidentyfikuj najmniejszą błędną deltę. Porównaj zakres, znaczniki czasu oraz historię instalacji na celach. Zabezpiecz bieżącą rewizję przed testowaniem przywracania. Preferuj celowaną edycję kompensującą, gdy w przeciwnym razie zniknęłaby niepowiązana zatwierdzona praca.'
          ],
          resolution: [
            'Sporządź tabelę wpływu dla przywrócenia R1, przywrócenia R2 i usunięcia wyłącznie TEST. Porównaj promień rażenia i wymagane instalacje na urządzeniach. W szkoleniowym ADOM podejrzyj najmniej zakłócającą opcję bez wdrażania na niepowiązane lokalizacje.',
            'Oczekiwany dowód (symulacja) · Odzyskiwanie usuwa TEST przy zachowaniu PRINT. A wymaga korygującego przeglądu polityki. B ma już pożądaną grupę. Chroń oczekującą edycję C przed szerokim przywróceniem.',
            'Zachowaj zarówno rewizję sprzed odzyskiwania, jak i poprawioną. Sprawdź ponownie efektywne obiekty na A i B, chroń zatwierdzoną edycję C i odnotuj, które cele faktycznie otrzymały poprawkę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak udowodnić odzyskanie audytorowi?',
          a: 'Pokaż zatwierdzony diff, wynik instalacji dla konkretnego urządzenia oraz niezależny test negatywny dla TEST z kontrolami pozytywnymi dla ERP i PRINT. Zapisz rewizję urządzenia oddzielnie od rewizji ADOM.'
        },
        {
          q: 'Dlaczego przywracanie starszego zatwierdzonego stanu nadal jest ryzykowne?',
          a: 'Zatwierdzenie dotyczyło wcześniejszego zestawu zależności. Późniejsze zatwierdzone zmiany mogą opierać się na obiektach lub odwołaniach nieobecnych w tamtej rewizji.'
        }
      ],
      labExercise: {
        title: 'Wybór zakresu odzyskiwania po regresji współdzielonego obiektu',
        objectives: [
          'Kilka zespołów współdzieli domenę. Cofnięcie do wygodnej starszej rewizji usunęłoby legalną zmianę drukowania.',
          'Oczekiwany dowód (symulacja) · Odzyskiwanie usuwa TEST przy zachowaniu PRINT. A wymaga korygującego przeglądu polityki. B ma już pożądaną grupę. Chroń oczekującą edycję C przed szerokim przywróceniem.'
        ],
        steps: [
          'Sporządź tabelę wpływu dla przywrócenia R1, przywrócenia R2 i usunięcia wyłącznie TEST. Porównaj promień rażenia i wymagane instalacje na urządzeniach. W szkoleniowym ADOM podejrzyj najmniej zakłócającą opcję bez wdrażania na niepowiązane lokalizacje.',
          'Zachowaj zarówno rewizję sprzed odzyskiwania, jak i poprawioną. Sprawdź ponownie efektywne obiekty na A i B, chroń zatwierdzoną edycję C i odnotuj, które cele faktycznie otrzymały poprawkę.'
        ]
      }
    }
  );

  // 13. fm-workspace-lock
  reg(
    'fm-workspace-lock',
    {
      title: 'Розв’язання конкурентного володіння політиками без втрати змін',
      overview: 'Режим Workspace накладає блокування на підтримувані області керування. Блокування координують редагування, але не перевіряють затвердження, збіжність на пристроях чи бізнес-вплив. Широке блокування може затримати незалежне регіональне розгортання.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiManager 7.6.4 · ліцензований ізольований ADOM або настільний розбір · індексована витримка вендора · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Скасуйте розгортання, якщо стан очікуваних змін неможливо встановити. Відновлюйте останню узгоджену ревізію менеджера лише після перевірки обсягу та збереження іншої роботи. Підтвердьте зняття блокувань через стандартний процес.'
        }
      ],
      architectureDetails: [
        'Інженер A редагує пакет → менеджер утримує блокування пакета. Інженеру B потрібен спільний об’єкт, на який посилається цей пакет. Координатор аварійних робіт має визначити область перетину.'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Заплановане розгортання не може отримати необхідну область керування під час інциденту.',
          causes: [
            'Визначте власника, збережений стан і зачеплені об’єкти. Розділяйте можливість редагувати та повноваження інсталювати. Попросіть власника зафіксувати затверджену роботу та узгодити обмежену передачу. Повторно перевірте стан пристрою після тривалого очікування.'
          ],
          resolution: [
            'Розіграйте інцидент за ролями: один власник політик, один координатор релізу та оператор майданчика. Складіть план послідовності, який зберігає незбережену роботу, фіксує аварійне затвердження та показує попередній перегляд об’єднаної зміни перед розгортанням.',
            'Очікуваний доказ (змодельовано) · Спільна залежність потребує координації. Тайм-аут сесії або зняте блокування самі по собі не доводять, що попередні правки були збережені чи перевірені.',
            'Скасуйте розгортання, якщо стан очікуваних змін неможливо встановити. Відновлюйте останню узгоджену ревізію менеджера лише після перевірки обсягу та збереження іншої роботи. Підтвердьте зняття блокувань через стандартний процес.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи може блокування замінити контроль версій?',
          a: 'Воно обмежує конкурентність під час редагування. Воно не забезпечує незалежного походження змін, надійного рев’ю чи міжсистемного журналу відновлення. Використовуйте ревізії та записи про зміни разом.'
        },
        {
          q: 'Які метрики виявлять вузьке місце в релізах?',
          a: 'Відстежуйте час очікування блокування, покинуті сесії, переробки після передачі та перетин володіння об’єктами. Повторювана спільна залежність може виправдовувати реструктуризацію володіння пакетами.'
        }
      ],
      labExercise: {
        title: 'Розв’язання конкурентного володіння політиками без втрати змін',
        objectives: [
          'Заплановане розгортання не може отримати необхідну область керування під час інциденту.',
          'Очікуваний доказ (змодельовано) · Спільна залежність потребує координації. Тайм-аут сесії або зняте блокування самі по собі не доводять, що попередні правки були збережені чи перевірені.'
        ],
        steps: [
          'Розіграйте інцидент за ролями: один власник політик, один координатор релізу та оператор майданчика. Складіть план послідовності, який зберігає незбережену роботу, фіксує аварійне затвердження та показує попередній перегляд об’єднаної зміни перед розгортанням.',
          'Скасуйте розгортання, якщо стан очікуваних змін неможливо встановити. Відновлюйте останню узгоджену ревізію менеджера лише після перевірки обсягу та збереження іншої роботи. Підтвердьте зняття блокувань через стандартний процес.'
        ]
      }
    },
    {
      title: 'Rozwiązywanie równoczesnej własności polityk bez odrzucania zmian',
      overview: 'Tryb Workspace nakłada blokady na obsługiwane zakresy zarządzania. Blokady koordynują edycję, ale nie weryfikują zatwierdzenia, zbieżności na urządzeniach ani wpływu biznesowego. Szeroka blokada może opóźnić niezależne wdrożenie regionalne.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiManager 7.6.4 · licencjonowany izolowany ADOM lub ćwiczenie teoretyczne · indeksowany fragment dokumentacji producenta · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Anuluj wdrożenie, jeśli nie można ustalić stanu oczekującego. Przywróć ostatnią uzgodnioną rewizję menedżera dopiero po przeglądzie zakresu i zabezpieczeniu pozostałych prac. Potwierdź zwolnienie blokad standardową procedurą.'
        }
      ],
      architectureDetails: [
        'Inżynier A edytuje pakiet → menedżer utrzymuje blokadę pakietu. Inżynier B potrzebuje współdzielonego obiektu przywoływanego przez ten pakiet. Koordynator incydentu musi określić nakładający się zakres.'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Zaplanowane wdrożenie nie może przejąć wymaganego zakresu zarządzania podczas incydentu.',
          causes: [
            'Zidentyfikuj właściciela, stan zapisu oraz obiekty objęte zmianą. Oddziel możliwość edycji od uprawnienia do instalacji. Poproś właściciela o utworzenie punktu kontrolnego zatwierdzonej pracy i uzgodnij ograniczone przekazanie. Ponownie sprawdź stan urządzenia po dłuższym oczekiwaniu.'
          ],
          resolution: [
            'Przeprowadź symulację incydentu w rolach: jednego właściciela polityk, jednego koordynatora wydań i operatora lokalizacji. Przygotuj plan kolejności, który chroni niezapisaną pracę, rejestruje zatwierdzenie awaryjne i generuje podgląd połączonej zmiany przed wdrożeniem.',
            'Oczekiwany dowód (symulacja) · Współdzielona zależność wymaga koordynacji. Samo wygaśnięcie sesji lub zwolniona blokada nie dowodzą, że wcześniejsze edycje zostały zachowane ani przejrzane.',
            'Anuluj wdrożenie, jeśli nie można ustalić stanu oczekującego. Przywróć ostatnią uzgodnioną rewizję menedżera dopiero po przeglądzie zakresu i zabezpieczeniu pozostałych prac. Potwierdź zwolnienie blokad standardową procedurą.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy blokada może zastąpić kontrolę wersji?',
          a: 'Ogranicza ona współbieżność podczas edycji. Nie zapewnia niezależnego pochodzenia zmian, trwałego przeglądu ani między-systemowego rejestru odzyskiwania. Stosuj rewizje oraz zapisy zmian łącznie.'
        },
        {
          q: 'Jakie metryki ujawniłyby wąskie gardło wydań?',
          a: 'Śledź czas oczekiwania na blokadę, porzucone sesje, poprawki po przekazaniu i nakładającą się własność obiektów. Powtarzająca się wspólna zależność może uzasadniać restrukturyzację własności pakietów.'
        }
      ],
      labExercise: {
        title: 'Rozwiązywanie równoczesnej własności polityk bez odrzucania zmian',
        objectives: [
          'Zaplanowane wdrożenie nie może przejąć wymaganego zakresu zarządzania podczas incydentu.',
          'Oczekiwany dowód (symulacja) · Współdzielona zależność wymaga koordynacji. Samo wygaśnięcie sesji lub zwolniona blokada nie dowodzą, że wcześniejsze edycje zostały zachowane ani przejrzane.'
        ],
        steps: [
          'Przeprowadź symulację incydentu w rolach: jednego właściciela polityk, jednego koordynatora wydań i operatora lokalizacji. Przygotuj plan kolejności, który chroni niezapisaną pracę, rejestruje zatwierdzenie awaryjne i generuje podgląd połączonej zmiany przed wdrożeniem.',
          'Anuluj wdrożenie, jeśli nie można ustalić stanu oczekującego. Przywróć ostatnią uzgodnioną rewizję menedżera dopiero po przeglądzie zakresu i zabezpieczeniu pozostałych prac. Potwierdź zwolnienie blokad standardową procedurą.'
        ]
      }
    }
  );

  // 14. fm-install-scope
  reg(
    'fm-install-scope',
    {
      title: 'Розділення змін маршрутизації пристрою та інсталяції політик',
      overview: 'Інсталяція лише налаштувань пристрою (device-settings-only) надсилає зміни рівня пристрою. Зміна політики ADOM може залишатися в очікуванні. Послідовність має значення, коли новий маршрут починає притягувати трафік ще до існування цільових правил доступу.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-15',
          detail: 'FortiManager 7.6.6 · ліцензований ізольований ADOM або настільний розбір · індексована витримка вендора · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Спочатку приберіть притягування трафіку, коли це відповідає затвердженому плану. Відновіть попередній маршрут і політику як окремі керовані зміни. Переконайтеся, що не включено жодних непов’язаних очікуваних правок пристрою.'
        }
      ],
      architectureDetails: [
        'Префікс філії Site A → статичний маршрут FortiGate → нова тестова LAN. Пакет політик також потребує обмеженого сервісного дозволу. Ці дві зміни мають різні області інсталяції.'
      ],
      cliTitles: [
        'Лише для лабораторії · конфігурація або тестовий макет',
        'Перевірка · ізольована лабораторія'
      ],
      troubleshooting: [
        {
          symptom: 'Менеджер звітує про успіх завдання маршрутизації, але новий застосунок залишається недоступним.',
          causes: [
            'Прочитайте тип завдання та точний вибір цілі. Перевірте маршрут у цільовому контексті й визначте інстальовану версію політики. Порівняйте сервісний кортеж із фактичним порядком правил, наступним переходом, NAT і зворотною маршрутизацією, перш ніж змінювати кілька рівнів.'
          ],
          resolution: [
            'В ізольованому ADOM змоделюйте обидва записи окремо. Визначте, чи безпечна попередня підготовка політики (policy-first staging) за наявності наявних маршрутів. Перевірте обидва попередні перегляди та доведіть, що затверджена кінцева точка працює, тоді як сусіднє джерело залишається забороненим.',
            'Очікуваний доказ (змодельовано) · Після зміни лише пристрою новий маршрут може бути активним, тоді як нове правило пакета відсутнє. Сам лише пошук маршруту не доводить готовність сервісу.',
            'Спочатку приберіть притягування трафіку, коли це відповідає затвердженому плану. Відновіть попередній маршрут і політику як окремі керовані зміни. Переконайтеся, що не включено жодних непов’язаних очікуваних правок пристрою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо перевіряти попередній перегляд device-only на наявність непов’язаних маршрутів?',
          a: 'База пристрою може містити очікувані правки з попередньої роботи. Операція інсталяції визначається фактичною запропонованою дельтою, а не назвою тікета.'
        },
        {
          q: 'Що може зробити policy-first staging небезпечним?',
          a: 'Наявна досяжність може зробити новий дозвіл чинним миттєво. Перевірте поточні маршрути й наявні сесії та узгодьте активацію в межах затвердженого вікна.'
        }
      ],
      labExercise: {
        title: 'Розділення змін маршрутизації пристрою та інсталяції політик',
        objectives: [
          'Менеджер звітує про успіх завдання маршрутизації, але новий застосунок залишається недоступним.',
          'Очікуваний доказ (змодельовано) · Після зміни лише пристрою новий маршрут може бути активним, тоді як нове правило пакета відсутнє. Сам лише пошук маршруту не доводить готовність сервісу.'
        ],
        steps: [
          'В ізольованому ADOM змоделюйте обидва записи окремо. Визначте, чи безпечна попередня підготовка політики (policy-first staging) за наявності наявних маршрутів. Перевірте обидва попередні перегляди та доведіть, що затверджена кінцева точка працює, тоді як сусіднє джерело залишається забороненим.',
          'Спочатку приберіть притягування трафіку, коли це відповідає затвердженому плану. Відновіть попередній маршрут і політику як окремі керовані зміни. Переконайтеся, що не включено жодних непов’язаних очікуваних правок пристрою.'
        ]
      }
    },
    {
      title: 'Rozdzielenie zmian routingu urządzenia od instalacji polityk',
      overview: 'Instalacja samych ustawień urządzenia (device-settings-only) wypycha zmiany warstwy urządzenia. Zmiana polityki ADOM może pozostać oczekująca. Kolejność ma znaczenie, gdy nowa trasa zaczyna przyciągać ruch przed utworzeniem docelowych reguł dostępu.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-15',
          detail: 'FortiManager 7.6.6 · licencjonowany izolowany ADOM lub ćwiczenie teoretyczne · indeksowany fragment dokumentacji producenta · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Najpierw wycofaj przyciąganie ruchu, jeśli jest to zgodne z zatwierdzonym planem. Przywróć wcześniejszą trasę i politykę jako osobne zarządzane zmiany. Upewnij się, że nie zostały dołączone żadne niepowiązane oczekujące edycje urządzenia.'
        }
      ],
      architectureDetails: [
        'Prefiks oddziału Site A → trasa statyczna FortiGate → nowa testowa sieć LAN. Pakiet polityk wymaga również ograniczonego uprawnienia usługowego. Te dwie zmiany mają różne zakresy instalacji.'
      ],
      cliTitles: [
        'Wyłącznie laboratorium · konfiguracja lub makieta',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Menedżer raportuje powodzenie zadania routingu, ale nowa aplikacja pozostaje niedostępna.',
          causes: [
            'Sprawdź typ zadania i dokładny wybór celu. Zweryfikuj trasę w docelowym kontekście i zidentyfikuj zainstalowaną wersję polityki. Porównaj krotkę usługi z rzeczywistą kolejnością reguł, następnym skokiem, NAT i routingiem powrotnym przed zmianą wielu warstw.'
          ],
          resolution: [
            'W izolowanym ADOM zamodeluj oba zapisy osobno. Zdecyduj, czy wcześniejsze przygotowanie polityki (policy-first staging) jest bezpieczne przy istniejących trasach. Przejrzyj oba podglądy i udowodnij, że zatwierdzony punkt końcowy działa, podczas gdy sąsiednie źródło pozostaje zablokowane.',
            'Oczekiwany dowód (symulacja) · Po zmianie wyłącznie urządzenia nowa trasa może być aktywna przy braku zamierzonej nowej reguły w pakiecie. Samo wyszukiwanie trasy nie dowodzi gotowości usługi.',
            'Najpierw wycofaj przyciąganie ruchu, jeśli jest to zgodne z zatwierdzonym planem. Przywróć wcześniejszą trasę i politykę jako osobne zarządzane zmiany. Upewnij się, że nie zostały dołączone żadne niepowiązane oczekujące edycje urządzenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego należy sprawdzać podgląd device-only pod kątem niepowiązanych tras?',
          a: 'Baza urządzenia może zawierać oczekujące edycje z wcześniejszych prac. Operacja instalacji jest ograniczona do swojej rzeczywistej proponowanej delty, a nie tytułu zgłoszenia.'
        },
        {
          q: 'Co sprawiłoby, że policy-first staging byłoby niebezpieczne?',
          a: 'Istniejąca osiągalność mogłaby natychmiast uaktywnić nowe uprawnienie. Przetestuj bieżące trasy oraz istniejące sesje i skoordynuj aktywację w zatwierdzonym oknie.'
        }
      ],
      labExercise: {
        title: 'Rozdzielenie zmian routingu urządzenia od instalacji polityk',
        objectives: [
          'Menedżer raportuje powodzenie zadania routingu, ale nowa aplikacja pozostaje niedostępna.',
          'Oczekiwany dowód (symulacja) · Po zmianie wyłącznie urządzenia nowa trasa może być aktywna przy braku zamierzonej nowej reguły w pakiecie. Samo wyszukiwanie trasy nie dowodzi gotowości usługi.'
        ],
        steps: [
          'W izolowanym ADOM zamodeluj oba zapisy osobno. Zdecyduj, czy wcześniejsze przygotowanie polityki (policy-first staging) jest bezpieczne przy istniejących trasach. Przejrzyj oba podglądy i udowodnij, że zatwierdzony punkt końcowy działa, podczas gdy sąsiednie źródło pozostaje zablokowane.',
          'Najpierw wycofaj przyciąganie ruchu, jeśli jest to zgodne z zatwierdzonym planem. Przywróć wcześniejszą trasę i politykę jako osobne zarządzane zmiany. Upewnij się, że nie zostały dołączone żadne niepowiązane oczekujące edycje urządzenia.'
        ]
      }
    }
  );

  // 15. ft-size
  reg(
    'ft-size',
    {
      title: 'Вибір апаратного забезпечення та доведення ємності при відмові',
      overview: 'Відокремлюйте маршрутизацію та узгодження на control plane від завдань керування та пересилання пакетів. Мережеві процесори прискорюють придатне пересилання. Процесори вмісту допомагають підтримуваним операціям інспекції. Перевіряйте точну схему чипів і портів для кожного SKU, перш ніж застосовувати припущення щодо NP6 чи NP7. Продуктивність VM залежить від виділених ядер і віртуальних NIC.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.0 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Зупиніть ізольований генератор за першої пропущеної транзакції. Зберігайте попередню платформу, доки не пройде тест одного вузла.'
        }
      ],
      architectureDetails: [
        'Клієнти 10.1.0.0/16 → пара HQ → два оператори. У піку один уцілілий вузол повинен обробляти весь трафік. Тестуйте з реальною часткою TLS та журналюванням.',
        'Оберіть платформи для філії, заводу та HQ із запасом на 30% щорічного зростання. Покажіть перше обмеження, що вичерпається, та незалежний шлях керування.',
        'Нарахуйте по одному балу за межі довіри, шляхи пересилання й повернення, локалізацію відмов та вимірюваний критерій відкату.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Під час масових перепідключень A відкидає нові сесії на 28k/s, тоді як смуга пропускання залишається нижче 4 Gbit/s.',
          causes: [
            'Навантаження встановлення сесій перевищує критерій резерву. Порівняйте швидкість допуску та зайняті ядра з гіпотезою втрати на лінку за допомогою помилок інтерфейсу й плавного нарощування навантаження.'
          ],
          resolution: [
            'Поділіть кожну вимогу на 0.75. Задокументуйте, яке обмеження виключає A.',
            'Повторіть для 30k нових сесій/с. Перевірте, чи B усе ще проходить вимоги, та поясніть, чому пара пристроїв не врятує деградований випадок.',
            'Очікуваний доказ (змодельовано) · Мінімум 4 Gbit/s, 32k/s та 1.2M. Лише B проходить усі три вимоги. Окремо перевірте однохвилинні сплески.',
            'Зупиніть ізольований генератор за першої пропущеної транзакції. Зберігайте попередню платформу, доки не пройде тест одного вузла.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два порти 10G можуть ввести закупівлю в оману?',
          a: 'Швидкість порту мало говорить про пропускну здатність з інспекцією. Відтворюйте репрезентативні об’єкти та паралельні TLS-рукостискання на цільовій комбінації політик.'
        },
        {
          q: 'У чому підбір потужності для філії відрізняється від ЦОД?',
          a: 'Рішення для філій часто впираються в кількість тунелів і профіль аплинка. У ЦОД вимірюйте east-west пакетну швидкість, локальність портів, стан сесій і сплески перепідключень.'
        },
        {
          q: 'Навіщо тестувати захищений SKU (Rugged) окремо?',
          a: 'Клас захисту від довкілля, живлення та роз’єми визначають придатність для заводу ще до продуктивності. Перевірте підтримуване ПЗ та ЗІП на весь строк служби майданчика.'
        }
      ],
      labExercise: {
        title: 'Вибір апаратного забезпечення та доведення ємності при відмові',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 45 хв · Клієнти 10.1.0.0/16 → пара HQ → два оператори. У піку один уцілілий вузол повинен обробляти весь трафік. Тестуйте з реальною часткою TLS та журналюванням.',
          'Під час масових перепідключень A відкидає нові сесії на 28k/s, тоді як смуга пропускання залишається нижче 4 Gbit/s.',
          'Очікуваний доказ (змодельовано) · Мінімум 4 Gbit/s, 32k/s та 1.2M. Лише B проходить усі три вимоги. Окремо перевірте однохвилинні сплески.'
        ],
        steps: [
          'Поділіть кожну вимогу на 0.75. Задокументуйте, яке обмеження виключає A.',
          'Повторіть для 30k нових сесій/с. Перевірте, чи B усе ще проходить вимоги, та поясніть, чому пара пристроїв не врятує деградований випадок.',
          'Зупиніть ізольований генератор за першої пропущеної транзакції. Зберігайте попередню платформу, доки не пройде тест одного вузла.'
        ]
      }
    },
    {
      title: 'Dobór sprzętu i potwierdzenie wydajności w warunkach awarii',
      overview: 'Oddziel routing i negocjację na płaszczyźnie sterowania od zadań zarządzania i przekazywania pakietów. Procesory sieciowe akcelerują kwalifikujące się przekazywanie. Procesory treści wspomagają obsługiwane operacje inspekcji. Zweryfikuj dokładną mapę układów i portów dla każdego SKU przed przyjęciem założeń dla NP6 lub NP7. Wydajność VM zależy od przydzielonych rdzeni i wirtualnych kart NIC.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.0 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Zatrzymaj izolowany generator przy pierwszej pominiętej transakcji. Zachowaj wcześniejszą platformę do czasu przejścia testu pojedynczego węzła.'
        }
      ],
      architectureDetails: [
        'Klienci 10.1.0.0/16 → para HQ → dwóch operatorów. W szczycie jedna ocalała jednostka musi obsłużyć cały ruch. Wykonaj benchmark z rzeczywistym udziałem TLS i logowaniem.',
        'Dobierz platformy dla oddziału, zakładu i HQ z myślą o 30% rocznego wzrostu. Wskaż pierwsze ograniczenie, które zawiedzie, oraz niezależną ścieżkę zarządzania.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki przekazywania i powrotu, ograniczanie skutków awarii oraz mierzalny próg wycofania.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Podczas ponownych połączeń A odrzuca nowe sesje przy 28k/s, podczas gdy pasmo pozostaje poniżej 4 Gbit/s.',
          causes: [
            'Obciążenie zestawiania sesji przekracza kryterium rezerwy. Porównaj szybkość dopuszczania i zajęte rdzenie z hipotezą utraty na łączu przy użyciu błędów interfejsu oraz łagodnego narastania ruchu.'
          ],
          resolution: [
            'Podziel każde zapotrzebowanie przez 0.75. Udokumentuj, które ograniczenie wyklucza A.',
            'Powtórz dla 30k nowych sesji/s. Sprawdź, czy B nadal spełnia wymagania i wyjaśnij, dlaczego para nie ratuje przypadku zdegradowanego.',
            'Oczekiwany dowód (symulacja) · Minimum 4 Gbit/s, 32k/s i 1.2M. Tylko B przechodzi wszystkie trzy progi. Sprawdź osobno minutowe skoki ruchu.',
            'Zatrzymaj izolowany generator przy pierwszej pominiętej transakcji. Zachowaj wcześniejszą platformę do czasu przejścia testu pojedynczego węzła.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa porty 10G mogą wprowadzać zakupy w błąd?',
          a: 'Przepustowość portu niewiele mówi o wydajności ruchu z inspekcją. Odtwórz reprezentatywne obiekty oraz równoczesne uzgadniania TLS przy docelowej kombinacji polityk.'
        },
        {
          q: 'Czym dobór rozmiaru w oddziale różni się od DC?',
          a: 'Decyzje dla oddziału często zależą od liczby tuneli i profilu łącza nadrzędnego. W DC mierz szybkość pakietową east-west, lokalność portów, stan sesji i skoki ponownych połączeń.'
        },
        {
          q: 'Dlaczego testować wariant Rugged osobno?',
          a: 'Klasa środowiskowa, zasilanie i złącza warunkują dopuszczenie w zakładzie jeszcze przed wydajnością. Sprawdź obsługiwane oprogramowanie i zapasy części na cały okres życia lokalizacji.'
        }
      ],
      labExercise: {
        title: 'Dobór sprzętu i potwierdzenie wydajności w warunkach awarii',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 45 min · Klienci 10.1.0.0/16 → para HQ → dwóch operatorów. W szczycie jedna ocalała jednostka musi obsłużyć cały ruch. Wykonaj benchmark z rzeczywistym udziałem TLS i logowaniem.',
          'Podczas ponownych połączeń A odrzuca nowe sesje przy 28k/s, podczas gdy pasmo pozostaje poniżej 4 Gbit/s.',
          'Oczekiwany dowód (symulacja) · Minimum 4 Gbit/s, 32k/s i 1.2M. Tylko B przechodzi wszystkie trzy progi. Sprawdź osobno minutowe skoki ruchu.'
        ],
        steps: [
          'Podziel każde zapotrzebowanie przez 0.75. Udokumentuj, które ograniczenie wyklucza A.',
          'Powtórz dla 30k nowych sesji/s. Sprawdź, czy B nadal spełnia wymagania i wyjaśnij, dlaczego para nie ratuje przypadku zdegradowanego.',
          'Zatrzymaj izolowany generator przy pierwszej pominiętej transakcji. Zachowaj wcześniejszą platformę do czasu przejścia testu pojedynczego węzła.'
        ]
      }
    }
  );

  // 16. ft-trial
  reg(
    'ft-trial',
    {
      title: 'Побудова ізольованого стенда FortiGate-VM',
      overview: 'Постійна ознайомча ліцензія 7.6.4 дозволяє одну безкоштовну копію на обліковий запис FortiCloud, один CPU, 2 GB RAM і до трьох інтерфейсів, політик та маршрутів кожного типу. Діють обмеження низького шифрування, за винятком GUI-керування та взаємодії з FortiManager; підтримка FortiCare і FortiGuard відсутня. Максимум два VDOM: адміністративний root і один трафіковий VDOM у режимі multi-VDOM.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Видаліть тестові дозволи перед відновленням інтерфейсів і від’єднанням одноразових мостів. Ніколи не клонуйте ліцензійну активацію.'
        }
      ],
      architectureDetails: [
        'Linux A 192.0.2.2/24 → port2 .1 | консоль VM | port3 .1 → Linux B 198.51.100.2/24. Port1 для ізольованого керування. Жодних з’єднаних мостом продакшен-інтерфейсів.'
      ],
      cliTitles: [
        'Фрагмент пристрою · ізольована лабораторія',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Ліцензія недійсна одразу після імпорту KVM-образу з правильним обсягом RAM.',
          causes: [
            'Лише виділення ресурсів не активує тріал. Перевірте реєстрацію, системний час і DNS перед редагуванням політик пересилання.'
          ],
          resolution: [
            'Використовуйте легально отриманий образ на ізольованих мостах KVM. У Proxmox, EVE-NG або GNS3 незалежно перевірте порядок адаптерів і підтримку. Активуйте через авторизований GUI або використовуйте робочий лист.',
            'Із консолі промаркуйте NIC за MAC, налаштуйте вільні порти та задайте шлюзи на Linux. Порівняйте таблиці сусідів після одного з’єднання.',
            'Додайте обмежений дозвіл із лабораторної політики лише в межах ліцензійних лімітів. Для HA та шифрованих overlay-мереж використовуйте ліцензований навчальний стенд.',
            'Очікуваний доказ (змодельовано) · Валідна ліцензія та підключені маршрути в обох активних сегментах. Кожен клієнт визначає свій шлюз. Без дозволу на пересилання міжсегментний застосунок має зазнавати невдачі.',
            'Видаліть тестові дозволи перед відновленням інтерфейсів і від’єднанням одноразових мостів. Ніколи не клонуйте ліцензійну активацію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ARP мало що доводить щодо доступу через міжмережевий екран?',
          a: 'Хост вивчає свій локальний наступний перехід ще до оцінки маршрутизованого потоку. Підтверджуйте отримання на призначенні та зворотний стан окремо.'
        },
        {
          q: 'Чи може безкоштовна VM перевірити продакшен-контракт IPS?',
          a: 'Ні. Ліцензійні права на сервіси та актуальні бази є частиною приймального тестування. Позначте ці тести як очікуючі перевірки на ліцензованому обладнанні.'
        },
        {
          q: 'Як відрепетирувати маршрутизацію без другого FortiGate?',
          a: 'Використовуйте сусіда Linux FRRouting в ізольованому сегменті, утримуючи кількість маршрутів у межах ліміту. Це доводить поведінку обміну маршрутами лише в межах протестованих обмежень.'
        }
      ],
      labExercise: {
        title: 'Побудова ізольованого стенда FortiGate-VM',
        objectives: [
          'Фрагмент пристрою · ізольована лабораторія · 30 хв · Linux A 192.0.2.2/24 → port2 .1 | консоль VM | port3 .1 → Linux B 198.51.100.2/24. Port1 для ізольованого керування. Жодних з’єднаних мостом продакшен-інтерфейсів.',
          'Ліцензія недійсна одразу після імпорту KVM-образу з правильним обсягом RAM.',
          'Очікуваний доказ (змодельовано) · Валідна ліцензія та підключені маршрути в обох активних сегментах. Кожен клієнт визначає свій шлюз. Без дозволу на пересилання міжсегментний застосунок має зазнавати невдачі.'
        ],
        steps: [
          'Використовуйте легально отриманий образ на ізольованих мостах KVM. У Proxmox, EVE-NG або GNS3 незалежно перевірте порядок адаптерів і підтримку. Активуйте через авторизований GUI або використовуйте робочий лист.',
          'Із консолі промаркуйте NIC за MAC, налаштуйте вільні порти та задайте шлюзи на Linux. Порівняйте таблиці сусідів після одного з’єднання.',
          'Додайте обмежений дозвіл із лабораторної політики лише в межах ліцензійних лімітів. Для HA та шифрованих overlay-мереж використовуйте ліцензований навчальний стенд.',
          'Видаліть тестові дозволи перед відновленням інтерфейсів і від’єднанням одноразових мостів. Ніколи не клонуйте ліцензійну активацію.'
        ]
      }
    },
    {
      title: 'Budowa izolowanego środowiska FortiGate-VM',
      overview: 'Bezterminowa ewaluacja 7.6.4 zezwala na jedną bezpłatną kopię na konto FortiCloud, jeden CPU, 2 GB RAM oraz maksymalnie po trzy interfejsy, polityki i trasy. Obowiązują ograniczenia słabego szyfrowania z wyjątkiem zarządzania GUI i komunikacji z FortiManager, bez wsparcia FortiCare i FortiGuard. Maksymalnie dwa VDOM: administracyjny root i jeden VDOM ruchowy w trybie multi-VDOM.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Usuń testowe zezwolenia przed przywróceniem interfejsów i odpięciem jednorazowych mostków. Nigdy nie klonuj licencji.'
        }
      ],
      architectureDetails: [
        'Linux A 192.0.2.2/24 → port2 .1 | konsola VM | port3 .1 → Linux B 198.51.100.2/24. Port1 do izolowanego zarządzania. Brak zmostkowanych interfejsów produkcyjnych.'
      ],
      cliTitles: [
        'Fragment urządzenia · izolowane laboratorium',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Licencja jest nieważna natychmiast po zaimportowaniu obrazu KVM z odpowiednią ilością RAM.',
          causes: [
            'Samo dobranie zasobów nie aktywuje wersji próbnej. Sprawdź rejestrację, czas systemowy i DNS przed edycją polityk przekazywania.'
          ],
          resolution: [
            'Użyj legalnie pozyskanego obrazu na izolowanych mostkach KVM. W Proxmox, EVE-NG lub GNS3 niezależnie zweryfikuj kolejność adapterów i wsparcie. Aktywuj przez autoryzowane GUI lub skorzystaj z arkusza.',
            'Z konsoli oznacz karty NIC według MAC, skonfiguruj nieużywane porty i ustaw bramy w systemie Linux. Porównaj tablice sąsiadów po jednym połączeniu.',
            'Dodaj ograniczone zezwolenie z laboratorium polityk wyłącznie w granicach limitów licencji. Do HA oraz szyfrowanych sieci overlay użyj licencjonowanego laboratorium szkoleniowego.',
            'Oczekiwany dowód (symulacja) · Ważna licencja i trasy podłączone (connected) w obu aktywnych segmentach. Każdy klient rozwiązuje swoją bramę. Bez reguły przekazywania aplikacja między segmentami musi zawieść.',
            'Usuń testowe zezwolenia przed przywróceniem interfejsów i odpięciem jednorazowych mostków. Nigdy nie klonuj licencji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ARP mówi niewiele o dostępie przez zaporę?',
          a: 'Host poznaje lokalny następny skok przed oceną przepływu trasowanego. Potwierdź odbiór u celu i stan powrotu osobno.'
        },
        {
          q: 'Czy bezpłatna VM może zweryfikować produkcyjny kontrakt IPS?',
          a: 'Nie. Uprawnienia do usług oraz aktualne bazy są częścią testu akceptacyjnego. Odnotuj te testy jako oczekujące na wykonanie na licencjonowanym sprzęcie.'
        },
        {
          q: 'Jak przećwiczyć routing bez drugiego FortiGate?',
          a: 'Użyj sąsiada Linux FRRouting w izolowanym segmencie, utrzymując liczbę tras w granicach limitu. Dowodzi to zachowania wymiany tras wyłącznie w przetestowanych ograniczeniach.'
        }
      ],
      labExercise: {
        title: 'Budowa izolowanego środowiska FortiGate-VM',
        objectives: [
          'Fragment urządzenia · izolowane laboratorium · 30 min · Linux A 192.0.2.2/24 → port2 .1 | konsola VM | port3 .1 → Linux B 198.51.100.2/24. Port1 do izolowanego zarządzania. Brak zmostkowanych interfejsów produkcyjnych.',
          'Licencja jest nieważna natychmiast po zaimportowaniu obrazu KVM z odpowiednią ilością RAM.',
          'Oczekiwany dowód (symulacja) · Ważna licencja i trasy podłączone (connected) w obu aktywnych segmentach. Każdy klient rozwiązuje swoją bramę. Bez reguły przekazywania aplikacja między segmentami musi zawieść.'
        ],
        steps: [
          'Użyj legalnie pozyskanego obrazu na izolowanych mostkach KVM. W Proxmox, EVE-NG lub GNS3 niezależnie zweryfikuj kolejność adapterów i wsparcie. Aktywuj przez autoryzowane GUI lub skorzystaj z arkusza.',
          'Z konsoli oznacz karty NIC według MAC, skonfiguruj nieużywane porty i ustaw bramy w systemie Linux. Porównaj tablice sąsiadów po jednym połączeniu.',
          'Dodaj ograniczone zezwolenie z laboratorium polityk wyłącznie w granicach limitów licencji. Do HA oraz szyfrowanych sieci overlay użyj licencjonowanego laboratorium szkoleniowego.',
          'Usuń testowe zezwolenia przed przywróceniem interfejsów i odpięciem jednorazowych mostków. Nigdy nie klonuj licencji.'
        ]
      }
    }
  );

  // 17. ft-admin
  reg(
    'ft-admin',
    {
      title: 'Поетапне налаштування доступу керування без блокування операторів',
      overview: 'Параметр інтерфейсу allowaccess відкриває сервіс. Довірені хости (trusted hosts) обмежують джерела адміністраторів, а профіль доступу обмежує дії. Транзитні політики forward не надають доступу до GUI. Вимагайте MFA для привілейованих облікових записів і тестуйте відновлення окремо.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Із консолі відновіть точний попередній список сервісів і обмеження облікового запису. Зберігайте журнал аудиту та уникайте широкого тимчасового доступу керування з WAN.'
        }
      ],
      architectureDetails: [
        'Jump host 192.0.2.20 → виділений port2 192.0.2.1. Тримайте консоль підключеною. Наявний lab-reader має профіль лише для читання.'
      ],
      cliTitles: [
        'Фрагмент пристрою · ізольована лабораторія',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Користувач reader працює локально, але бастіон зазнає невдачі. Журнал керування фіксує srcip=192.0.2.30.',
          causes: [
            'Jump-шлюз транслює адресу джерела. Порівняйте спостережувану адресу із затвердженими хостами, перш ніж звинувачувати MFA. Спільне трансльоване джерело послаблює атрибуцію.'
          ],
          resolution: [
            'У System > Administrators перевірте всі профілі доступу та довірені записи. Підтвердьте відновлення через консоль і збережіть попередні значення allowaccess.',
            'Застосуйте до наявного одноразового облікового запису. Протестуйте нові авторизовані, неавторизовані випадки та випадок із недостатніми привілеями. Перевірте ім’я сертифіката та другий фактор.',
            'Очікуваний доказ (змодельовано) · На port2 перелічено лише HTTPS. Нова сесія reader з .20 може переглядати, але не може редагувати. Вважайте вивід конфігурації адміністраторів чутливим.',
            'Із консолі відновіть точний попередній список сервісів і обмеження облікового запису. Зберігайте журнал аудиту та уникайте широкого тимчасового доступу керування з WAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи додає команда set allowaccess https один сервіс до списку?',
          a: 'Тут вона замінює весь список. Спочатку зафіксуйте залежності, як-от SNMP або SSH, і тримайте незалежну консоль.'
        },
        {
          q: 'Чому ping усе ще може працювати при налаштованих trusted hosts?',
          a: 'Досяжність ICMP не означає дозволу на вхід адміністратора. Тестуйте фактичний доступ HTTPS і перевіряйте правила local-in.'
        },
        {
          q: 'Що може зламатися після заміни сертифіката GUI?',
          a: 'Неповний ланцюжок або DNS-ім’я, відсутнє в SAN, можуть спричинити збій у керованому браузері. Тестуйте з чистого сховища довіри перед виведенням старого сертифіката.'
        }
      ],
      labExercise: {
        title: 'Поетапне налаштування доступу керування без блокування операторів',
        objectives: [
          'Фрагмент пристрою · ізольована лабораторія · 30 хв · Jump host 192.0.2.20 → виділений port2 192.0.2.1. Тримайте консоль підключеною. Наявний lab-reader має профіль лише для читання.',
          'Користувач reader працює локально, але бастіон зазнає невдачі. Журнал керування фіксує srcip=192.0.2.30.',
          'Очікуваний доказ (змодельовано) · На port2 перелічено лише HTTPS. Нова сесія reader з .20 може переглядати, але не може редагувати. Вважайте вивід конфігурації адміністраторів чутливим.'
        ],
        steps: [
          'У System > Administrators перевірте всі профілі доступу та довірені записи. Підтвердьте відновлення через консоль і збережіть попередні значення allowaccess.',
          'Застосуйте до наявного одноразового облікового запису. Протестуйте нові авторизовані, неавторизовані випадки та випадок із недостатніми привілеями. Перевірте ім’я сертифіката та другий фактор.',
          'Із консолі відновіть точний попередній список сервісів і обмеження облікового запису. Зберігайте журнал аудиту та уникайте широкого тимчасового доступу керування з WAN.'
        ]
      }
    },
    {
      title: 'Stopniowe konfigurowanie dostępu zarządzania bez blokowania operatorów',
      overview: 'Ustawienie allowaccess na interfejsie udostępnia usługę. Zaufane hosty (trusted hosts) ograniczają źródła administratorów, a profil dostępu ogranicza akcje. Polityki tranzytowe forward nie udzielają dostępu do GUI. Wymagaj MFA na kontach uprzywilejowanych i testuj odzyskiwanie osobno.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Z konsoli przywróć dokładnie poprzednią listę usług i ograniczenia konta. Zachowaj dziennik audytu i unikaj szerokiego tymczasowego zarządzania przez WAN.'
        }
      ],
      architectureDetails: [
        'Host przesiadkowy 192.0.2.20 → dedykowany port2 192.0.2.1. Utrzymuj podłączoną konsolę. Istniejący lab-reader ma profil tylko do odczytu.'
      ],
      cliTitles: [
        'Fragment urządzenia · izolowane laboratorium',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Konto reader działa lokalnie, ale z bastionu zawodzi. Log zarządzania rejestruje srcip=192.0.2.30.',
          causes: [
            'Brama przesiadkowa tłumaczy adres źródłowy. Porównaj zaobserwowany adres z zatwierdzonymi hostami przed obwinieniem MFA. Współdzielone przetłumaczone źródło osłabia atrybucję.'
          ],
          resolution: [
            'W System > Administrators sprawdź wszystkie profile dostępu i zaufane wpisy. Potwierdź odzyskiwanie przez konsolę i zapisz wcześniejsze wartości allowaccess.',
            'Zastosuj do istniejącego jednorazowego konta. Przetestuj nowe przypadki autoryzowane, nieautoryzowane oraz z niewystarczającymi uprawnieniami. Zweryfikuj nazwę certyfikatu i drugi czynnik.',
            'Oczekiwany dowód (symulacja) · Na port2 widnieje wyłącznie HTTPS. Nowa sesja reader z .20 może przeglądać, ale nie może edytować. Traktuj wyjście konfiguracji administratorów jako wrażliwe.',
            'Z konsoli przywróć dokładnie poprzednią listę usług i ograniczenia konta. Zachowaj dziennik audytu i unikaj szerokiego tymczasowego zarządzania przez WAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy set allowaccess https dopisuje jedną usługę?',
          a: 'W tym miejscu zastępuje całą listę. Najpierw zapisz zależności takie jak SNMP lub SSH i utrzymuj niezależną konsolę.'
        },
        {
          q: 'Dlaczego ping może nadal działać przy ustawionych zaufanych hostach?',
          a: 'Osiągalność ICMP nie oznacza zezwolenia na logowanie administratora. Przetestuj rzeczywisty dostęp HTTPS i sprawdź kontrolki local-in.'
        },
        {
          q: 'Co może przestać działać po wymianie certyfikatu GUI?',
          a: 'Niekompletny łańcuch lub nazwa DNS nieobecna w SAN mogą spowodować błąd w zarządzanej przeglądarce. Przetestuj na czystym magazynie zaufania przed wycofaniem starego certyfikatu.'
        }
      ],
      labExercise: {
        title: 'Stopniowe konfigurowanie dostępu zarządzania bez blokowania operatorów',
        objectives: [
          'Fragment urządzenia · izolowane laboratorium · 30 min · Host przesiadkowy 192.0.2.20 → dedykowany port2 192.0.2.1. Utrzymuj podłączoną konsolę. Istniejący lab-reader ma profil tylko do odczytu.',
          'Konto reader działa lokalnie, ale z bastionu zawodzi. Log zarządzania rejestruje srcip=192.0.2.30.',
          'Oczekiwany dowód (symulacja) · Na port2 widnieje wyłącznie HTTPS. Nowa sesja reader z .20 może przeglądać, ale nie może edytować. Traktuj wyjście konfiguracji administratorów jako wrażliwe.'
        ],
        steps: [
          'W System > Administrators sprawdź wszystkie profile dostępu i zaufane wpisy. Potwierdź odzyskiwanie przez konsolę i zapisz wcześniejsze wartości allowaccess.',
          'Zastosuj do istniejącego jednorazowego konta. Przetestuj nowe przypadki autoryzowane, nieautoryzowane oraz z niewystarczającymi uprawnieniami. Zweryfikuj nazwę certyfikatu i drugi czynnik.',
          'Z konsoli przywróć dokładnie poprzednią listę usług i ograniczenia konta. Zachowaj dziennik audytu i unikaj szerokiego tymczasowego zarządzania przez WAN.'
        ]
      }
    }
  );

  // 18. ft-relay
  reg(
    'ft-relay',
    {
      title: 'Відстеження тегування VLAN і DHCP relay через маршрутизоване ядро',
      overview: 'Relay перетворює широкомовний запит клієнта на обмін, адресований серверу. Його інформація про шлюз обирає пул адрес (scope). Маршрутизований інтерфейс VLAN термінує теги, тоді як порти комутатора поділяють спільний широкомовний домен. Прив’язуйте VLAN до фактичного батьківського транкового інтерфейсу.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Поверніть клієнта у його тестову VLAN. Видаліть залежності VLAN перед відкатом інтерфейсу та пулу.'
        }
      ],
      architectureDetails: [
        'Клієнт → access VLAN 120 → тегований port3 → users120 10.12.0.1/24 → маршрутизований DHCP 192.0.2.10. Використовуйте ліцензовану VM із вільним окремим port3.'
      ],
      cliTitles: [
        'Фрагмент пристрою · ізольована лабораторія',
        'План перевірки · змодельований доказ',
        'Побудова тегованого агрегату та перевірка відмови учасника'
      ],
      troubleshooting: [
        {
          symptom: 'Discover доходить до сервера. Змодельований журнал DHCP показує giaddr=10.12.0.1 no matching scope.',
          causes: [
            'Доставка до сервера виключає відсутність тегу для цієї транзакції. Перевірте збіг підмережі та вільних оренд перед зміною маршрутизації relay.'
          ],
          resolution: [
            'Підготуйте лабораторний пул .100–.120 і зворотний маршрут. Оновіть адресу на одному одноразовому клієнті.',
            'Порівняйте захоплення трафіку клієнта та сервера за ідентифікатором транзакції. Вимкніть пул у пісочниці, потім відновіть і повторіть.',
            'Очікуваний доказ (змодельовано) · Клієнт отримує 10.12.0.x зі шлюзом .1 і затвердженим DNS. Трасування сервера бачить адресу relay 10.12.0.1.',
            'Поверніть клієнта у його тестову VLAN. Видаліть залежності VLAN перед відкатом інтерфейсу та пулу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що робити, якщо жоден Discover не доходить до шлюзу?',
          a: 'Перевірте призначення access-порту, дозволені VLAN на транку та членство в батьківському агрегаті. Зміна маршруту не відновить зниклий кадр.'
        },
        {
          q: 'Навіщо відокремлювати успіх DHCP від успіху DNS?',
          a: 'Валідна оренда може видати недосяжний резолвер. Перевірте option 6 і виконайте запит безпосередньо до призначеного сервера.'
        },
        {
          q: 'Чи може зона виправити невідповідність VLAN?',
          a: 'Зона групує інтерфейси для політик. Вона не узгоджує теги та не агрегує фізичні лінки.'
        }
      ],
      labExercise: {
        title: 'Відстеження тегування VLAN і DHCP relay через маршрутизоване ядро',
        objectives: [
          'Фрагмент пристрою · ізольована лабораторія · 30 хв · Клієнт → access VLAN 120 → тегований port3 → users120 10.12.0.1/24 → маршрутизований DHCP 192.0.2.10. Використовуйте ліцензовану VM із вільним окремим port3.',
          'Discover доходить до сервера. Змодельований журнал DHCP показує giaddr=10.12.0.1 no matching scope.',
          'Очікуваний доказ (змодельовано) · Клієнт отримує 10.12.0.x зі шлюзом .1 і затвердженим DNS. Трасування сервера бачить адресу relay 10.12.0.1.'
        ],
        steps: [
          'Підготуйте лабораторний пул .100–.120 і зворотний маршрут. Оновіть адресу на одному одноразовому клієнті.',
          'Порівняйте захоплення трафіку клієнта та сервера за ідентифікатором транзакції. Вимкніть пул у пісочниці, потім відновіть і повторіть.',
          'Розширення з агрегатом · Підтвердіть вільні фізичні порти без посилань на комутатор, DHCP чи політики. Апаратний комутатор (hardware switch) комутує в підтримуваному кремнії, програмний комутатор (software switch) комутує програмно, а loopback — це логічна адреса, незалежна від одного кабелю. Не видаляйте активні учасники комутатора для цієї лабораторії.',
          'Підключіть обидва порти до одного ізольованого партнера LACP із тегованим VLAN 121. З 10.12.1.5/24 виконайте ping до .1. Переконайтеся, що обидва учасники перебувають у стані collect і distribute. Від’єднайте один лабораторний патч-корд, виміряйте втрати та підключіть назад. Якщо агрегат залишається up, але шлюз не відповідає, порівняйте дозволені VLAN на логічному port-channel.',
          'Відновіть обидва лінки, потім видаліть дочірній VLAN перед батьківським агрегатом і відновіть знімок сусіднього комутатора.',
          'Поверніть клієнта у його тестову VLAN. Видаліть залежності VLAN перед відкатом інтерфейсу та пулу.'
        ]
      }
    },
    {
      title: 'Śledzenie tagowania VLAN i DHCP relay w trasowanym rdzeniu',
      overview: 'Relay zamienia rozgłoszenie klienta w wymianę skierowaną bezpośrednio do serwera. Jego informacja o bramie wybiera zakres adresów (scope). Trasowany interfejs VLAN terminuje tagi, natomiast członkowie przełącznika współdzielą domenę rozgłoszeniową. Przypisz VLAN do rzeczywistego nadrzędnego interfejsu trunk.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć klienta do jego testowego VLAN-u. Usuń zależności VLAN przed wycofaniem interfejsu i zakresu.'
        }
      ],
      architectureDetails: [
        'Klient → access VLAN 120 → tagowany port3 → users120 10.12.0.1/24 → trasowany DHCP 192.0.2.10. Użyj licencjonowanej VM z nieużywanym samodzielnym port3.'
      ],
      cliTitles: [
        'Fragment urządzenia · izolowane laboratorium',
        'Plan weryfikacji · symulowany dowód',
        'Budowa tagowanego agregatu i test awarii członka'
      ],
      troubleshooting: [
        {
          symptom: 'Discover dociera do serwera. Symulowany log DHCP pokazuje giaddr=10.12.0.1 no matching scope.',
          causes: [
            'Dostarczenie do serwera wyklucza brak tagu dla tej transakcji. Dopasuj podsieć i dostępne dzierżawy przed zmianą routingu relay.'
          ],
          resolution: [
            'Przygotuj laboratoryjny zakres .100–.120 i trasę powrotną. Odnów dzierżawę na jednym jednorazowym kliencie.',
            'Porównaj zrzuty pakietów klienta i serwera według identyfikatora transakcji. Wyłącz zakres w piaskownicy, następnie przywróć i powtórz.',
            'Oczekiwany dowód (symulacja) · Klient uzyskuje 10.12.0.x z bramą .1 oraz zatwierdzonym DNS. Ślad serwera widzi adres relay 10.12.0.1.',
            'Przywróć klienta do jego testowego VLAN-u. Usuń zależności VLAN przed wycofaniem interfejsu i zakresu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co jeśli żaden pakiet Discover nie dociera do bramy?',
          a: 'Sprawdź przypisanie portu dostępowego, dozwolone VLAN-y na łączu trunk i przynależność do agregatu nadrzędnego. Zmiana trasy nie odzyska zagubionej ramki.'
        },
        {
          q: 'Dlaczego oddzielać sukces DHCP od sukcesu DNS?',
          a: 'Poprawna dzierżawa może dostarczyć nieosiągalny resolver. Sprawdź opcję 6 i odpytaj przypisany serwer bezpośrednio.'
        },
        {
          q: 'Czy strefa (zone) może naprawić niezgodność VLAN?',
          a: 'Strefa grupuje interfejsy dla polityk. Nie negocjuje tagów ani nie agreguje fizycznych łączy.'
        }
      ],
      labExercise: {
        title: 'Śledzenie tagowania VLAN i DHCP relay w trasowanym rdzeniu',
        objectives: [
          'Fragment urządzenia · izolowane laboratorium · 30 min · Klient → access VLAN 120 → tagowany port3 → users120 10.12.0.1/24 → trasowany DHCP 192.0.2.10. Użyj licencjonowanej VM z nieużywanym samodzielnym port3.',
          'Discover dociera do serwera. Symulowany log DHCP pokazuje giaddr=10.12.0.1 no matching scope.',
          'Oczekiwany dowód (symulacja) · Klient uzyskuje 10.12.0.x z bramą .1 oraz zatwierdzonym DNS. Ślad serwera widzi adres relay 10.12.0.1.'
        ],
        steps: [
          'Przygotuj laboratoryjny zakres .100–.120 i trasę powrotną. Odnów dzierżawę na jednym jednorazowym kliencie.',
          'Porównaj zrzuty pakietów klienta i serwera według identyfikatora transakcji. Wyłącz zakres w piaskownicy, następnie przywróć i powtórz.',
          'Rozszerzenie z agregatem · Potwierdź wolne fizyczne porty bez odwołań do przełącznika, DHCP ani polityk. Hardware switch mostkuje w obsługiwanym układzie krzemowym, software switch mostkuje programowo, a loopback to logiczny adres niezależny od pojedynczego kabla. Nie usuwaj aktywnych członków przełącznika na potrzeby tego laboratorium.',
          'Podłącz oba porty do jednego izolowanego partnera LACP przenoszącego tagowany VLAN 121. Z 10.12.1.5/24 wykonaj ping do .1. Zweryfikuj, że obaj członkowie są w stanie collect i distribute. Odłącz jeden laboratoryjny kabel krosowy, zmierz straty i podłącz ponownie. Jeśli agregat pozostaje up, ale brama nie odpowiada, porównaj dozwolone VLAN-y na logicznym port-channel.',
          'Przywróć oba łącza, następnie usuń podrzędny VLAN przed jego rodzicem i przywróć migawkę sąsiedniego przełącznika.',
          'Przywróć klienta do jego testowego VLAN-u. Usuń zależności VLAN przed wycofaniem interfejsu i zakresu.'
        ]
      }
    }
  );

  // 19. ft-clock
  reg(
    'ft-clock',
    {
      title: 'Відновлення часової шкали моніторингу перед кореляцією інцидентів',
      overview: 'Системний час пристрою керує перевірками сертифікатів і кореляцією міток часу. Розглядайте доступність опитування, доставку подій і точність годинника як окремі сигнали. Запит, ініційований самим FortiGate, може використовувати інше джерело або резолвер, ніж клієнтський трафік.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.0 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Вимкніть тестове сповіщення перед відновленням попередніх вузлів часу. Збережіть історію зміщення часу для розслідувань.'
        }
      ],
      architectureDetails: [
        'port2 192.0.2.1 → NTP .10, резолвер .11 та колектор .12. VRF керування у вищестоящому ядрі.'
      ],
      cliTitles: [
        'Фрагмент пристрою · ізольована лабораторія',
        'План перевірки · змодельований доказ',
        'Підтвердження опитування SNMPv3 та сповіщень'
      ],
      troubleshooting: [
        {
          symptom: 'SIEM показує вхід після виходу. Час пристрою відстає від колектора на 11 хвилин. Опитування SNMPv3 усе ще успішне.',
          causes: [
            'Опитування доводить доступність шляху керування, а не дисципліну годинника. Перевірте вибір NTP-вузла, повернення UDP 123 та нормалізацію часових поясів, перш ніж звинувачувати черги.'
          ],
          resolution: [
            'Зафіксуйте UTC на обох кінцях. Налаштуйте ізольоване джерело часу та спостерігайте за синхронізацією.',
            'Надішліть одну безпечну подію до налаштованої цілі syslog. Зіставте серійний номер і час події. Створіть automation stitch лише для сповіщень на цю подію та перевірте одне отримання.',
            'Очікуваний доказ (змодельовано) · Час синхронізується, і новий тестовий вхід перебуває в межах узгоджених 5 секунд на колекторі. Тримайте час отримання (ingestion time) окремо.',
            'Вимкніть тестове сповіщення перед відновленням попередніх вузлів часу. Збережіть історію зміщення часу для розслідувань.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в цьому відновленні використовується IP-адреса?',
          a: 'Це усуває залежність від розділення імен під час відновлення часу. Перевірте DNS окремо та відновіть керовану схему.'
        },
        {
          q: 'Як automation stitch може погіршити збій?',
          a: 'Повторювані події можуть повторно запускати руйнівні дії. Обмежуйте частоту сповіщень, вимагайте затвердження для змін і тестуйте придушення дублікатів.'
        },
        {
          q: 'Навіщо зберігати обидві мітки часу?',
          a: 'Зростання затримки отримання за стабільного часу події вказує на проблему збирання логів. Виправлення історичних записів на місці може знищити криміналістичний контекст.'
        }
      ],
      labExercise: {
        title: 'Відновлення часової шкали моніторингу перед кореляцією інцидентів',
        objectives: [
          'Фрагмент пристрою · ізольована лабораторія · 30 хв · port2 192.0.2.1 → NTP .10, резолвер .11 та колектор .12. VRF керування у вищестоящому ядрі.',
          'SIEM показує вхід після виходу. Час пристрою відстає від колектора на 11 хвилин. Опитування SNMPv3 усе ще успішне.',
          'Очікуваний доказ (змодельовано) · Час синхронізується, і новий тестовий вхід перебуває в межах узгоджених 5 секунд на колекторі. Тримайте час отримання (ingestion time) окремо.'
        ],
        steps: [
          'Зафіксуйте UTC на обох кінцях. Налаштуйте ізольоване джерело часу та спостерігайте за синхронізацією.',
          'Надішліть одну безпечну подію до налаштованої цілі syslog. Зіставте серійний номер і час події. Створіть automation stitch лише для сповіщень на цю подію та перевірте одне отримання.',
          'Використовуйте ізольований менеджер та обмежте шлях керування цим джерелом. Узгодьте підтримувані алгоритми автентифікації та шифрування з обох боків. Вважайте вивід конфігурації чутливим.',
          'Двічі опитайте час безперервної роботи системи (uptime) через менеджер і перевірте зростання значень. На вільному тестовому порту під моніторингом згенеруйте подію лінка. Успішний запит UDP 161 не доводить доставки сповіщень на UDP 162. Порівняйте ідентичність отримувача, маршрут відправника та вибір подій.',
          'Видаліть тестове сповіщення та користувача, відновіть початковий список доступу та перевірте вхід керування.',
          'Вимкніть тестове сповіщення перед відновленням попередніх вузлів часу. Збережіть історію зміщення часу для розслідувань.'
        ]
      }
    },
    {
      title: 'Przywracanie osi czasu monitoringu przed korelacją incydentów',
      overview: 'Czas urządzenia decyduje o weryfikacji certyfikatów i korelacji znaczników czasu. Traktuj dostępność odpytywania, dostarczanie zdarzeń i poprawność zegara jako oddzielne sygnały. Żądanie wygenerowane przez samego FortiGate może używać innego źródła lub resolvera niż ruch klienta.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.0 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Wyłącz testowe powiadomienie przed przywróceniem poprzednich serwerów czasu. Zachowaj historię przesunięcia czasu dla postępowań wyjaśniających.'
        }
      ],
      architectureDetails: [
        'port2 192.0.2.1 → NTP .10, resolver .11 i kolektor .12. VRF zarządzania w rdzeniu nadrzędnym.'
      ],
      cliTitles: [
        'Fragment urządzenia · izolowane laboratorium',
        'Plan weryfikacji · symulowany dowód',
        'Dowód odpytywania SNMPv3 i powiadomień'
      ],
      troubleshooting: [
        {
          symptom: 'SIEM pokazuje logowanie po wylogowaniu. Czas urządzenia spóźnia się względem kolektora o 11 minut. Odpytywanie SNMPv3 nadal działa.',
          causes: [
            'Odpytywanie dowodzi ścieżki zarządzania, a nie dyscypliny zegara. Sprawdź wybór partnera NTP, powrót UDP 123 i normalizację stref czasowych przed obwinieniem kolejek.'
          ],
          resolution: [
            'Zapisz czas UTC po obu stronach. Skonfiguruj izolowane źródło czasu i obserwuj synchronizację.',
            'Wyślij jedno nieszkodliwe zdarzenie do skonfigurowanego celu syslog. Dopasuj numer seryjny i czas zdarzenia. Utwórz automation stitch wyłącznie do powiadomień dla tego zdarzenia i zweryfikuj jeden odbiór.',
            'Oczekiwany dowód (symulacja) · Czas synchronizuje się, a nowe testowe logowanie mieści się w uzgodnionych 5 sekundach po stronie kolektora. Oddziel czas przyjęcia (ingestion time).',
            'Wyłącz testowe powiadomienie przed przywróceniem poprzednich serwerów czasu. Zachowaj historię przesunięcia czasu dla postępowań wyjaśniających.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w tym odzyskiwaniu użyć adresu IP?',
          a: 'Zrywa to zależność od rozwiązywania nazw podczas przywracania czasu. Zweryfikuj DNS osobno i przywróć docelowy projekt zarządzany.'
        },
        {
          q: 'Jak automation stitch mógłby pogorszyć awarię?',
          a: 'Powtarzające się zdarzenia mogą wielokrotnie wyzwalać akcje zakłócające pracę. Ograniczaj częstość powiadomień, wymagaj zatwierdzenia zmian i testuj tłumienie duplikatów.'
        },
        {
          q: 'Dlaczego zachować oba znaczniki czasu?',
          a: 'Rosnące opóźnienie odbioru przy stabilnym czasie zdarzenia wskazuje na problem z kolekcją logów. Nadpisywanie rekordów historycznych w miejscu może zniszczyć kontekst śledczy.'
        }
      ],
      labExercise: {
        title: 'Przywracanie osi czasu monitoringu przed korelacją incydentów',
        objectives: [
          'Fragment urządzenia · izolowane laboratorium · 30 min · port2 192.0.2.1 → NTP .10, resolver .11 i kolektor .12. VRF zarządzania w rdzeniu nadrzędnym.',
          'SIEM pokazuje logowanie po wylogowaniu. Czas urządzenia spóźnia się względem kolektora o 11 minut. Odpytywanie SNMPv3 nadal działa.',
          'Oczekiwany dowód (symulacja) · Czas synchronizuje się, a nowe testowe logowanie mieści się w uzgodnionych 5 sekundach po stronie kolektora. Oddziel czas przyjęcia (ingestion time).'
        ],
        steps: [
          'Zapisz czas UTC po obu stronach. Skonfiguruj izolowane źródło czasu i obserwuj synchronizację.',
          'Wyślij jedno nieszkodliwe zdarzenie do skonfigurowanego celu syslog. Dopasuj numer seryjny i czas zdarzenia. Utwórz automation stitch wyłącznie do powiadomień dla tego zdarzenia i zweryfikuj jeden odbiór.',
          'Użyj izolowanego menedżera i ogranicz ścieżkę zarządzania do tego źródła. Uzgodnij obsługiwane algorytmy uwierzytelniania i szyfrowania po obu stronach. Traktuj wyjście konfiguracji jako wrażliwe.',
          'Odpytaj czas działania systemu (uptime) dwukrotnie przez menedżera i sprawdź rosnące wartości. Na nieużywanym monitorowanym porcie testowym wygeneruj zdarzenie łącza. Pomyślne żądanie UDP 161 nie weryfikuje dostarczania powiadomień na UDP 162. Porównaj tożsamość odbiorcy, trasę nadawcy i wybór zdarzeń.',
          'Usuń testowe powiadomienie i użytkownika, przywróć pierwotną listę dostępu i zweryfikuj logowanie zarządzania.',
          'Wyłącz testowe powiadomienie przed przywróceniem poprzednich serwerów czasu. Zachowaj historię przesunięcia czasu dla postępowań wyjaśniających.'
        ]
      }
    }
  );

  // 20. ft-upgrade
  reg(
    'ft-upgrade',
    {
      title: 'Контроль оновлення парку пристроїв за моделлю, залежностями та часом відкату',
      overview: 'Знімок рекомендацій від жовтня 2026 року залежить від моделі. Позначка зрілості (mature) не знімає вразливість PSIRT і не додає непідтримувану функцію. Звіряйте точні release notes, підтримку обладнання, special notices, known issues та Upgrade Path Tool для кожної початкової збірки. Перевіряйте сумісність менеджера, аналізатора, ADOM і комутаторів на проміжних переходах.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · підтвердьте цільову збірку · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Використовуйте затверджений носій відновлення та резервну копію відповідної збірки через консоль на репетиційному пристрої. Перевірте стару матрицю сервісів перед відновленням керування. Ескалуйте, якщо відкат знову відкриває вразливість безпеки.'
        },
        {
          term: 'Приклад вибору за датою · таблиця вендора за жовтень 2026 року',
          detail: 'FortiGate-60E був вказаний на 7.4.13, тоді як 60F, Rugged-60F та 100F — на 7.6.8. Вважайте це історичними кандидатами. Повторно перевірте точну модель, актуальні збірки з виправленнями PSIRT, життєвий цикл підтримки, сумісність і підтримувані переходи перед вибором цілі. Лабораторна довідкова версія тут ніколи не є рекомендацією до розгортання.'
        }
      ],
      architectureDetails: [
        '100 майданчиків → FortiManager → FortiAnalyzer 192.0.2.45. Ізолюйте когорти HA та одиничних пристроїв. Спочатку протестуйте аналогічний резервний пристрій із захищеними резервними копіями.',
        'Обґрунтуйте план хвиль оновлення для двох заводів без позасмугового (out-of-band) доступу. Включіть локальних фахівців на місці, ланцюжок ескалації та граничний час початку відкату.',
        'Нарахуйте по одному балу за межі довіри, шляхи пересилання й повернення, локалізацію відмов та вимірюваний критерій відкату.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ',
        'Автоматизація резервного копіювання · контроль зашифрованого артефакту відновлення'
      ],
      troubleshooting: [
        {
          symptom: 'Після лабораторного оновлення пристрій завантажується, але правило, прив’язане до інтерфейсу, зникає. Змодельований журнал конвертації показує недійсне посилання на інтерфейс.',
          causes: [
            'Порівняйте вихідну модель, цільову карту портів і послідовність залежностей. Успішне завантаження не гарантує еквівалентності політик.'
          ],
          resolution: [
            'Зафіксуйте бюлетені безпеки, компенсуючі заходи, закінчення підтримки та контрольну суму бінарного образу. Заархівуйте зашифровану резервну копію, ключі під окремим зберіганням і ревізію, що незалежно відновлюється.',
            'Прорепетируйте кожен підтримуваний перехід. Перевірте вхід, маршрути, NAT, overlay, синхронізацію HA та надходження логів. Заморозьте інсталяції під час конвертації.',
            'Розбийте розгортання: один пілот, чотири однорідні вузли, далі хвилі по 15 та 80 із поділом за ризиком майданчика. Зупиняйте процес при будь-якому зниклому deny, проваленому тесті сервісу чи розриві логів.',
            'Очікуваний доказ (змодельовано) · Крайній момент рішення про відкат — 50-та хвилина. Заплановані 59 хвилин перевищують межу. Відхиліть це вікно ще до пілоту.',
            'Використовуйте затверджений носій відновлення та резервну копію відповідної збірки через консоль на репетиційному пристрої. Перевірте стару матрицю сервісів перед відновленням керування. Ескалуйте, якщо відкат знову відкриває вразливість безпеки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не можна відновлювати резервну копію напряму на іншу модель?',
          a: 'Інтерфейси, можливості платформи та налаштування за замовчуванням відрізняються. Зіставте залежності, скористайтеся підтримуваним методом міграції та порівняйте ефективні правила на резервному пристрої.'
        },
        {
          q: 'Як PSIRT змінює черговість оновлення?',
          a: 'Визначте вразливі збірки під загрозою, застосуйте затверджені пом’якшення та надайте пріоритет підтримуваній виправленій цільовій версії. Задокументуйте будь-яку залишкову вразливість на проміжних переходах.'
        },
        {
          q: 'Коли заміна обладнання має пріоритет над оновленням ПЗ?',
          a: 'Коли платформа не може працювати на підтримуваному виправленому релізі або не має виміряного запасу ресурсів. Враховуйте перенесення ліцензій, наявність резерву та час перемикання.'
        }
      ],
      labExercise: {
        title: 'Контроль оновлення парку пристроїв за моделлю, залежностями та часом відкату',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 45 хв · 100 майданчиків → FortiManager → FortiAnalyzer 192.0.2.45. Ізолюйте когорти HA та одиничних пристроїв. Спочатку протестуйте аналогічний резервний пристрій із захищеними резервними копіями.',
          'Після лабораторного оновлення пристрій завантажується, але правило, прив’язане до інтерфейсу, зникає. Змодельований журнал конвертації показує недійсне посилання на інтерфейс.',
          'Очікуваний доказ (змодельовано) · Крайній момент рішення про відкат — 50-та хвилина. Заплановані 59 хвилин перевищують межу. Відхиліть це вікно ще до пілоту.'
        ],
        steps: [
          'Зафіксуйте бюлетені безпеки, компенсуючі заходи, закінчення підтримки та контрольну суму бінарного образу. Заархівуйте зашифровану резервну копію, ключі під окремим зберіганням і ревізію, що незалежно відновлюється.',
          'Прорепетируйте кожен підтримуваний перехід. Перевірте вхід, маршрути, NAT, overlay, синхронізацію HA та надходження логів. Заморозьте інсталяції під час конвертації.',
          'Розбийте розгортання: один пілот, чотири однорідні вузли, далі хвилі по 15 та 80 із поділом за ризиком майданчика. Зупиняйте процес при будь-якому зниклому deny, проваленому тесті сервісу чи розриві логів.',
          'Розширення з відновленням · В ізольованому GUI у Configuration > Backup підтвердьте область global проти VDOM і ввімкніть шифрування. Зберігайте облікові дані відновлення окремо. Для запланованих експортів використовуйте затверджене захищене призначення та моніторте прибуття, вік, розмір і метадані моделі/збірки. Зберігайте окремо автентифікований дайджест.',
          'Запустіть python restore_gate.py на синтетичних файлах. Очікуйте RESTORE TEST, а потім два результати HOLD. Дайджест не може довести можливість розшифрування чи автентичність, якщо зловмисник контролює обидва файли.',
          'Лише на аналогічному одноразовому резервному пристрої з консоллю прорепетируйте задокументоване відновлення. Очікуйте переривання сервісу. Порівняйте адміністративний доступ, залежні об’єкти, маршрути та заборонений трафік із початковим станом. Видаліть тимчасові копії згідно з політикою зберігання. Скрипт Python самостійно очищає власний каталог.',
          'Використовуйте затверджений носій відновлення та резервну копію відповідної збірки через консоль на репетиційному пристрої. Перевірте стару матрицю сервісів перед відновленням керування. Ескалуйте, якщо відкат знову відкриває вразливість безпеки.'
        ]
      }
    },
    {
      title: 'Bramkowanie aktualizacji floty według modelu, zależności i czasu wycofania',
      overview: 'Migawka rekomendacji z października 2026 roku zależy od modelu. Etykieta dojrzałości (mature) nie usuwa luki PSIRT ani nie przywraca nieobsługiwanej funkcji. Sprawdzaj dokładne release notes, wsparcie sprzętowe, special notices, known issues oraz Upgrade Path Tool dla każdej kompilacji początkowej. Weryfikuj zgodność menedżera, analizatora, ADOM i przełączników na kolejnych etapach pośrednich.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · potwierdź docelową kompilację · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Użyj zatwierdzonego nośnika odzyskiwania oraz kopii zapasowej pasującej do kompilacji przez konsolę na jednostce próbnej. Zweryfikuj starą macierz usług przed wznowieniem zarządzania. Eskaluj, jeśli wycofanie ponownie otwiera lukę bezpieczeństwa.'
        },
        {
          term: 'Przykład wyboru z określoną datą · tabela producenta z października 2026 r.',
          detail: 'FortiGate-60E był wymieniony na 7.4.13, podczas gdy 60F, Rugged-60F i 100F na 7.6.8. Traktuj te wartości jako historycznych kandydatów. Sprawdź ponownie dokładny model, bieżące kompilacje z poprawkami PSIRT, cykl życia usługi, zgodność i obsługiwane przeskoki przed wyborem celu. Wersja referencyjna w laboratorium nigdy nie jest rekomendacją wdrożeniową.'
        }
      ],
      architectureDetails: [
        '100 lokalizacji → FortiManager → FortiAnalyzer 192.0.2.45. Odizoluj kohorty HA oraz pojedyncze jednostki. Najpierw przetestuj równoważne urządzenie zapasowe z zabezpieczonymi kopiami zapasowymi.',
        'Uzasadnij plan fal wdrożenia dla dwóch zakładów bez dostępu pozapasmowego (out-of-band). Uwzględnij wsparcie lokalne na miejscu, ścieżkę eskalacji i nieprzekraczalny termin rozpoczęcia wycofania.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki przekazywania i powrotu, ograniczanie skutków awarii oraz mierzalny próg wycofania.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód',
        'Automatyzacja kopii zapasowych · bramkowanie zaszyfrowanego artefaktu odzyskiwania'
      ],
      troubleshooting: [
        {
          symptom: 'Aktualizacja w laboratorium uruchamia się, ale brakuje reguły powiązanej z interfejsem. Symulowany log konwersji wskazuje nieprawidłowe odwołanie do interfejsu.',
          causes: [
            'Porównaj model źródłowy, docelową mapę portów i kolejność zależności. Pomyślny rozruch jest niezależny od równoważności polityk.'
          ],
          resolution: [
            'Zapisz biuletyny bezpieczeństwa, mechanizmy kompensujące, termin wygaśnięcia wsparcia oraz sumę kontrolną binarki. Zarchiwizuj zaszyfrowaną kopię zapasową, klucze pod osobną pieczą oraz niezależnie przywracalną rewizję.',
            'Przećwicz każdy obsługiwany przeskok. Przetestuj logowanie, trasy, NAT, overlay, synchronizację HA oraz napływ logów. Wstrzymaj instalacje na czas konwersji.',
            'Zaplanuj etapowo: jeden pilotaż, cztery porównywalne węzły, następnie fale po 15 i 80 podzielone według ryzyka lokalizacji. Zatrzymaj wdrożenie przy każdym brakującym deny, nieudanym teście usługi lub luce w logach.',
            'Oczekiwany dowód (symulacja) · Najpóźniejsza decyzja o wycofaniu w 50. minucie. Zaplanowane 59 minut przekracza ten limit. Odrzuć to okno przed pilotażem.',
            'Użyj zatwierdzonego nośnika odzyskiwania oraz kopii zapasowej pasującej do kompilacji przez konsolę na jednostce próbnej. Zweryfikuj starą macierz usług przed wznowieniem zarządzania. Eskaluj, jeśli wycofanie ponownie otwiera lukę bezpieczeństwa.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nie przywracać kopii bezpośrednio na inny model?',
          a: 'Interfejsy, możliwości platformy i ustawienia domyślne różnią się. Zmapuj zależności, użyj obsługiwanej metody migracji i porównaj efektywne reguły na urządzeniu zapasowym.'
        },
        {
          q: 'Jak PSIRT zmienia kolejność prac?',
          a: 'Zidentyfikuj narażone kompilacje, wdróż zatwierdzone środki łagodzące i nadaj priorytet obsługiwanej wersji z poprawką. Udokumentuj wszelką ekspozycję rezydualną na etapach pośrednich.'
        },
        {
          q: 'Kiedy wymiana sprzętu powinna mieć pierwszeństwo przed aktualizacją?',
          a: 'Gdy platforma nie może uruchomić obsługiwanej poprawionej wersji lub brakuje jej zmierzonego zapasu wydajności. Uwzględnij transfer licencji, dostępność zapasu i czas przełączenia.'
        }
      ],
      labExercise: {
        title: 'Bramkowanie aktualizacji floty według modelu, zależności i czasu wycofania',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 45 min · 100 lokalizacji → FortiManager → FortiAnalyzer 192.0.2.45. Odizoluj kohorty HA oraz pojedyncze jednostki. Najpierw przetestuj równoważne urządzenie zapasowe z zabezpieczonymi kopiami zapasowymi.',
          'Aktualizacja w laboratorium uruchamia się, ale brakuje reguły powiązanej z interfejsem. Symulowany log konwersji wskazuje nieprawidłowe odwołanie do interfejsu.',
          'Oczekiwany dowód (symulacja) · Najpóźniejsza decyzja o wycofaniu w 50. minucie. Zaplanowane 59 minut przekracza ten limit. Odrzuć to okno przed pilotażem.'
        ],
        steps: [
          'Zapisz biuletyny bezpieczeństwa, mechanizmy kompensujące, termin wygaśnięcia wsparcia oraz sumę kontrolną binarki. Zarchiwizuj zaszyfrowaną kopię zapasową, klucze pod osobną pieczą oraz niezależnie przywracalną rewizję.',
          'Przećwicz każdy obsługiwany przeskok. Przetestuj logowanie, trasy, NAT, overlay, synchronizację HA oraz napływ logów. Wstrzymaj instalacje na czas konwersji.',
          'Zaplanuj etapowo: jeden pilotaż, cztery porównywalne węzły, następnie fale po 15 i 80 podzielone według ryzyka lokalizacji. Zatrzymaj wdrożenie przy każdym brakującym deny, nieudanym teście usługi lub luce w logach.',
          'Rozszerzenie o odzyskiwanie · W izolowanym GUI w Configuration > Backup potwierdź zakres global względem VDOM i włącz szyfrowanie. Przechowuj poświadczenia odzyskiwania osobno. Dla zaplanowanych eksportów używaj zatwierdzonego chronionego miejsca docelowego oraz monitoruj dostarczenie, wiek, rozmiar i metadane modelu/kompilacji. Utrzymuj osobno uwierzytelniany skrót.',
          'Uruchom python restore_gate.py na syntetycznych plikach. Oczekuj RESTORE TEST, a następnie dwóch wyników HOLD. Sam skrót nie dowodzi możliwości odszyfrowania ani autentyczności, jeśli atakujący kontroluje oba pliki.',
          'Wyłącznie na pasującym jednorazowym urządzeniu zapasowym z konsolą przećwicz udokumentowane przywracanie. Spodziewaj się przerwy. Porównaj dostęp administracyjny, obiekty zależne, trasy i ruch zabroniony z oryginałem. Usuń tymczasowe kopie zgodnie z polityką retencji. Skrypt Python sam czyści własny katalog.',
          'Użyj zatwierdzonego nośnika odzyskiwania oraz kopii zapasowej pasującej do kompilacji przez konsolę na jednostce próbnej. Zweryfikuj starą macierz usług przed wznowieniem zarządzania. Eskaluj, jeśli wycofanie ponownie otwiera lukę bezpieczeństwa.'
        ]
      }
    }
  );

  // 21. ft-tls
  reg(
    'ft-tls',
    {
      title: 'Розмежування довіри CA, pinning і винятків інспекції',
      overview: 'Інспекція сертифікатів (certificate inspection) розкриває обмежені метадані TLS. Глибока інспекція (deep inspection) встановлює окремі шифровані плечі та підставляє замінний сертифікат. Рішення щодо шкідливого ПЗ та вмісту залежать від видимості відкритого тексту. Використовуйте виділений керований CA та затверджені межі приватності.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.3 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть попередній профіль і виведіть з експлуатації тестовий корінь довіри. Задокументуйте компенсуючі контролі на кінцевих точках і термін дії для кожного винятку.'
        }
      ],
      architectureDetails: [
        'Керований клієнт 10.1.1.9 → політика 31 → лабораторний портал 192.0.2.40. Другий клієнт використовує застосунок із pinning.'
      ],
      cliTitles: [
        'Фрагмент пристрою · ізольована лабораторія',
        'План перевірки · змодельований доказ',
        'Окрема перевірка інспекції SSH від HTTPS'
      ],
      troubleshooting: [
        {
          symptom: 'Браузер відновлює роботу після розповсюдження CA, але застосунок повідомляє про невідповідність ключа вузла лише через політику 31.',
          causes: [
            'Відокремте довіру до ланцюжка сертифікатів від key pinning. Порівняйте відбитки ключа сервера в контрольованих прямих та інспектованих тестах і перевірте реалізацію довіри в застосунку.'
          ],
          resolution: [
            'Спочатку перевірте початковий ланцюжок. Прив’яжіть клонований профіль лише до правила тестового клієнта. Порівняйте видавця, результат у застосунку та події інспекції.',
            'Змоделюйте обмежений у часі виняток, звужений до точного сервісу та власника. Перевірте, що непов’язаний сайт і далі інспектується.',
            'Очікуваний доказ (змодельовано) · Керований браузер бачить затвердженого лабораторного видавця, відповідний SAN та успішну відповідь. Клієнт із pinning може відхилити навіть валідний замінний ланцюжок.',
            'Відновіть попередній профіль і виведіть з експлуатації тестовий корінь довіри. Задокументуйте компенсуючі контролі на кінцевих точках і термін дії для кожного винятку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому один браузер може працювати, тоді як Java-клієнт зазнає невдачі?',
          a: 'Застосунки можуть мати незалежні сховища довіри. Перевірте видавця та фактичне сховище часу виконання перед розширенням винятків.'
        },
        {
          q: 'Яка ціна винятку за категорією?',
          a: 'Це прибирає видимість вмісту для мінливого набору сайтів. Переглядайте обсяг і контролюйте чутливі передавання в іншому місці.'
        },
        {
          q: 'Чи сканує certificate inspection зашифроване завантаження файлу?',
          a: 'Ні. Продемонструйте межу видимості за допомогою безпечного маркера та підтвердьте, чи перевіряє файл інший контроль.'
        }
      ],
      labExercise: {
        title: 'Розмежування довіри CA, pinning і винятків інспекції',
        objectives: [
          'Фрагмент пристрою · ізольована лабораторія · 30 хв · Керований клієнт 10.1.1.9 → політика 31 → лабораторний портал 192.0.2.40. Другий клієнт використовує застосунок із pinning.',
          'Браузер відновлює роботу після розповсюдження CA, але застосунок повідомляє про невідповідність ключа вузла лише через політику 31.',
          'Очікуваний доказ (змодельовано) · Керований браузер бачить затвердженого лабораторного видавця, відповідний SAN та успішну відповідь. Клієнт із pinning може відхилити навіть валідний замінний ланцюжок.'
        ],
        steps: [
          'Спочатку перевірте початковий ланцюжок. Прив’яжіть клонований профіль лише до правила тестового клієнта. Порівняйте видавця, результат у застосунку та події інспекції.',
          'Змоделюйте обмежений у часі виняток, звужений до точного сервісу та власника. Перевірте, що непов’язаний сайт і далі інспектується.',
          'Використовуйте синтетичні облікові записи та окремий файл known-hosts. Отримайте очікуваний відбиток хоста з консолі сервера. Тестуйте по одній політиці за раз із новою сесією та порівняйте прив’язку профілю, узгоджену поведінку й журнали.',
          'Зупиняйтеся при будь-якій незрозумілій зміні ключа. Оцініть перевірку ідентичності хоста та підтримувані клієнтські алгоритми разом із власником безпеки. Лише розповсюдження HTTPS CA не може встановити довіру до ключа хоста SSH.',
          'Відновіть контрольну політику та видаліть тестовий клон і тимчасовий обліковий запис. Збережіть інвентар довірених хостів.',
          'Відновіть попередній профіль і виведіть з експлуатації тестовий корінь довіри. Задокументуйте компенсуючі контролі на кінцевих точках і термін дії для кожного винятку.'
        ]
      }
    },
    {
      title: 'Rozdzielenie zaufania CA, pinningu i wyłączeń inspekcji',
      overview: 'Inspekcja certyfikatów (certificate inspection) ujawnia ograniczone metadane TLS. Głęboka inspekcja (deep inspection) zestawia osobne szyfrowane odcinki i prezentuje certyfikat zastępczy. Decyzje dotyczące złośliwego oprogramowania i treści zależą od widoczności tekstu jawnego. Używaj dedykowanego zarządzanego CA i zatwierdzonych granic prywatności.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.3 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć poprzedni profil i wycofaj testowy punkt zaufania (trust anchor). Udokumentuj kompensujące mechanizmy na punktach końcowych oraz termin wygaśnięcia każdego wyjątku.'
        }
      ],
      architectureDetails: [
        'Zarządzany klient 10.1.1.9 → polityka 31 → portal laboratoryjny 192.0.2.40. Drugi klient korzysta z aplikacji z pinningiem.'
      ],
      cliTitles: [
        'Fragment urządzenia · izolowane laboratorium',
        'Plan weryfikacji · symulowany dowód',
        'Przegląd inspekcji SSH niezależnie od HTTPS'
      ],
      troubleshooting: [
        {
          symptom: 'Przeglądarka odzyskuje działanie po dystrybucji CA, ale aplikacja zgłasza niezgodność klucza węzła wyłącznie przez politykę 31.',
          causes: [
            'Oddziel zaufanie do łańcucha certyfikatów od key pinningu. Porównaj odciski klucza serwera w kontrolowanych testach bezpośrednich i inspekcjonowanych oraz przejrzyj implementację zaufania w aplikacji.'
          ],
          resolution: [
            'Najpierw zweryfikuj oryginalny łańcuch. Podepnij sklonowany profil wyłącznie do reguły klienta testowego. Porównaj wystawcę, wynik w aplikacji oraz zdarzenia inspekcji.',
            'Zamodeluj ograniczony czasowo wyjątek zawężony do dokładnej usługi i właściciela. Sprawdź, czy niepowiązana witryna nadal podlega inspekcji.',
            'Oczekiwany dowód (symulacja) · Zarządzana przeglądarka widzi zatwierdzonego laboratoryjnego wystawcę, zgodny SAN i poprawną odpowiedź. Klient z pinningiem może odrzucić nawet prawidłowy łańcuch zastępczy.',
            'Przywróć poprzedni profil i wycofaj testowy punkt zaufania (trust anchor). Udokumentuj kompensujące mechanizmy na punktach końcowych oraz termin wygaśnięcia każdego wyjątku.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przeglądarka może działać, podczas gdy klient Java zawodzi?',
          a: 'Aplikacje mogą posiadać niezależne magazyny zaufania. Sprawdź wystawcę i rzeczywisty magazyn używany w czasie wykonywania przed rozszerzaniem wyjątków.'
        },
        {
          q: 'Jaki jest koszt wyjątku na podstawie kategorii?',
          a: 'Usuwa widoczność treści dla zmieniającego się zbioru witryn. Przeglądaj zakres i kontroluj wrażliwe transfery w innym miejscu.'
        },
        {
          q: 'Czy inspekcja certyfikatu skanuje zaszyfrowane wysyłanie pliku?',
          a: 'Nie. Zademonstruj granicę widoczności bezpiecznym znacznikiem i potwierdź, czy inny mechanizm kontrolny skanuje plik.'
        }
      ],
      labExercise: {
        title: 'Rozdzielenie zaufania CA, pinningu i wyłączeń inspekcji',
        objectives: [
          'Fragment urządzenia · izolowane laboratorium · 30 min · Zarządzany klient 10.1.1.9 → polityka 31 → portal laboratoryjny 192.0.2.40. Drugi klient korzysta z aplikacji z pinningiem.',
          'Przeglądarka odzyskuje działanie po dystrybucji CA, ale aplikacja zgłasza niezgodność klucza węzła wyłącznie przez politykę 31.',
          'Oczekiwany dowód (symulacja) · Zarządzana przeglądarka widzi zatwierdzonego laboratoryjnego wystawcę, zgodny SAN i poprawną odpowiedź. Klient z pinningiem może odrzucić nawet prawidłowy łańcuch zastępczy.'
        ],
        steps: [
          'Najpierw zweryfikuj oryginalny łańcuch. Podepnij sklonowany profil wyłącznie do reguły klienta testowego. Porównaj wystawcę, wynik w aplikacji oraz zdarzenia inspekcji.',
          'Zamodeluj ograniczony czasowo wyjątek zawężony do dokładnej usługi i właściciela. Sprawdź, czy niepowiązana witryna nadal podlega inspekcji.',
          'Użyj syntetycznych kont oraz dedykowanego pliku known-hosts. Pobierz oczekiwany odcisk hosta z konsoli serwera. Testuj po jednej polityce naraz w nowej sesji i porównaj podpięcie profilu, wynegocjowane zachowanie oraz logi.',
          'Zatrzymaj się przy każdej niewyjaśnionej zmianie klucza. Oceń weryfikację tożsamości hosta i obsługiwane algorytmy klienta wspólnie z właścicielem bezpieczeństwa. Sama dystrybucja CA HTTPS nie ustanawia zaufania do klucza hosta SSH.',
          'Przywróć politykę kontrolną oraz usuń klon testowy i tymczasowe konto. Zachowaj inwentarz zaufanych hostów.',
          'Przywróć poprzedni profil i wycofaj testowy punkt zaufania (trust anchor). Udokumentuj kompensujące mechanizmy na punktach końcowych oraz termin wygaśnięcia każdego wyjątku.'
        ]
      }
    }
  );

  // 22. ft-content
  reg(
    'ft-content',
    {
      title: 'Незалежне підтвердження покриття file filter, DLP і пісочниці',
      overview: 'Фільтрація файлів (file filtering) діє на характеристики файлу. Data Loss Prevention (DLP) оцінює чутливий вміст там, де він видимий. AV перевіряє відомий шкідливий вміст, тоді як аналіз у пісочниці може додати вердикт пізніше. Перевіряйте режим, протокол, розмір, обробку архівів і ліцензійні права окремо.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відв’яжіть клони та видаліть синтетичні документи. Не надсилайте чутливі зразки до зовнішнього сервісу аналізу.'
        }
      ],
      architectureDetails: [
        'Тестова робоча станція 10.3.0.5 → ізольована політика завантаження 42 → 192.0.2.80. Використовуйте лише синтетичний текст.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Завантаження B заблоковано, A проходить мовчки. Журнали політики показують прив’язаний file filter і відсутній профіль DLP.',
          causes: [
            'Подія файлового фільтра доводить лише розпізнавання типу. Перевірте прив’язку до правила, декодований напрямок і збіг маркера, змінюючи по одній змінній за тест.'
          ],
          resolution: [
            'Клонуйте профілі в розділі Security Profiles. Увімкніть журналювання та прив’яжіть до тестового правила із затвердженою інспекцією TLS.',
            'Виконайте A–D у нових сесіях і зафіксуйте ID правила, вердикт і час завершення. Порівняйте асинхронний вердикт із першим результатом передачі.',
            'Очікуваний доказ (змодельовано) · A генерує подію вмісту, B — файлову подію, C проходить успішно. Зафіксуйте D окремо. Підтвердьте мітки часу відправлення та вердикту, якщо FortiSandbox ліцензовано.',
            'Відв’яжіть клони та видаліть синтетичні документи. Не надсилайте чутливі зразки до зовнішнього сервісу аналізу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому варто уникати покладання лише на розширення файлу?',
          a: 'Імена файлів — це лише метадані. Порівнюйте фактичний формат файлу з розпізнаванням типу та перевіряйте обробку невідомих форматів.'
        },
        {
          q: 'Чи доводить відправлення до пісочниці, що файл заблоковано?',
          a: 'Перевірте, чи утримує обраний режим передачу файлу. Пізніший вердикт може вимагати стримування вже після доставки.'
        },
        {
          q: 'Коли негативний тест DLP є непереконливим?',
          a: 'Якщо канал був зашифрованим, перевищував ліміт розміру або не підтримувався, відсутність спрацювань не підтверджує роботу детектора. Підтверджуйте видимість позитивним контролем.'
        }
      ],
      labExercise: {
        title: 'Незалежне підтвердження покриття file filter, DLP і пісочниці',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 30 хв · Тестова робоча станція 10.3.0.5 → ізольована політика завантаження 42 → 192.0.2.80. Використовуйте лише синтетичний текст.',
          'Завантаження B заблоковано, A проходить мовчки. Журнали політики показують прив’язаний file filter і відсутній профіль DLP.',
          'Очікуваний доказ (змодельовано) · A генерує подію вмісту, B — файлову подію, C проходить успішно. Зафіксуйте D окремо. Підтвердьте мітки часу відправлення та вердикту, якщо FortiSandbox ліцензовано.'
        ],
        steps: [
          'Клонуйте профілі в розділі Security Profiles. Увімкніть журналювання та прив’яжіть до тестового правила із затвердженою інспекцією TLS.',
          'Виконайте A–D у нових сесіях і зафіксуйте ID правила, вердикт і час завершення. Порівняйте асинхронний вердикт із першим результатом передачі.',
          'Відв’яжіть клони та видаліть синтетичні документи. Не надсилайте чутливі зразки до зовнішнього сервісу аналізу.'
        ]
      }
    },
    {
      title: 'Niezależne potwierdzanie pokrycia file filter, DLP i sandboxa',
      overview: 'Filtrowanie plików (file filtering) działa na podstawie cech pliku. Data Loss Prevention (DLP) ocenia wrażliwą treść tam, gdzie jest widoczna. AV sprawdza znaną złośliwą zawartość, natomiast analiza w sandboxie może dodać późniejszy werdykt. Weryfikuj tryb, protokół, rozmiar, obsługę archiwów i uprawnienia licencyjne indywidualnie.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Odepnij klony i usuń syntetyczne dokumenty. Nie wysyłaj wrażliwych próbek do zewnętrznej usługi analizy.'
        }
      ],
      architectureDetails: [
        'Testowa stacja robocza 10.3.0.5 → izolowana polityka wysyłania 42 → 192.0.2.80. Używaj wyłącznie tekstu syntetycznego.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Wysyłanie B zablokowane, A przechodzi bez śladu. Logi polityki pokazują podpięty file filter oraz brak profilu DLP.',
          causes: [
            'Zdarzenie filtra plików dowodzi wyłącznie rozpoznania typu. Sprawdź podpięcie reguły, zdekodowany kierunek i dopasowanie znacznika, zmieniając jedną zmienną na test.'
          ],
          resolution: [
            'Sklonuj profile w sekcji Security Profiles. Włącz logowanie i podepnij do reguły testowej z zatwierdzoną inspekcją TLS.',
            'Uruchom A–D w nowych sesjach i zapisz ID reguły, werdykt oraz czas zakończenia. Porównaj asynchroniczny werdykt z pierwszym wynikiem transferu.',
            'Oczekiwany dowód (symulacja) · A generuje zdarzenie treści, B zdarzenie pliku, C kończy się powodzeniem. Odnotuj D osobno. Potwierdź znaczniki czasu wysłania i werdyktu, jeśli FortiSandbox jest licencjonowany.',
            'Odepnij klony i usuń syntetyczne dokumenty. Nie wysyłaj wrażliwych próbek do zewnętrznej usługi analizy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego unikać polegania na samym rozszerzeniu pliku?',
          a: 'Nazwy plików są tylko metadanymi. Porównaj rzeczywisty format pliku z rozpoznawaniem typu oraz sprawdź obsługę nieznanych formatów.'
        },
        {
          q: 'Czy wysłanie do sandboxa dowodzi zablokowania?',
          a: 'Sprawdź, czy wybrany tryb wstrzymuje transfer. Późniejszy werdykt może wymagać powstrzymania skutków już po dostarczeniu.'
        },
        {
          q: 'Kiedy negatywny test DLP jest nierozstrzygający?',
          a: 'Jeśli kanał był zaszyfrowany, przekroczył rozmiar lub nie był obsługiwany, brak alarmu nie potwierdza działania detektora. Potwierdź widoczność kontrolą pozytywną.'
        }
      ],
      labExercise: {
        title: 'Niezależne potwierdzanie pokrycia file filter, DLP i sandboxa',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 30 min · Testowa stacja robocza 10.3.0.5 → izolowana polityka wysyłania 42 → 192.0.2.80. Używaj wyłącznie tekstu syntetycznego.',
          'Wysyłanie B zablokowane, A przechodzi bez śladu. Logi polityki pokazują podpięty file filter oraz brak profilu DLP.',
          'Oczekiwany dowód (symulacja) · A generuje zdarzenie treści, B zdarzenie pliku, C kończy się powodzeniem. Odnotuj D osobno. Potwierdź znaczniki czasu wysłania i werdyktu, jeśli FortiSandbox jest licencjonowany.'
        ],
        steps: [
          'Sklonuj profile w sekcji Security Profiles. Włącz logowanie i podepnij do reguły testowej z zatwierdzoną inspekcją TLS.',
          'Uruchom A–D w nowych sesjach i zapisz ID reguły, werdykt oraz czas zakończenia. Porównaj asynchroniczny werdykt z pierwszym wynikiem transferu.',
          'Odepnij klony i usuń syntetyczne dokumenty. Nie wysyłaj wrażliwych próbek do zewnętrznej usługi analizy.'
        ]
      }
    }
  );

  // 23. ft-ratings
  reg(
    'ft-ratings',
    {
      title: 'Діагностика фільтрації DNS проти веб-категоризації',
      overview: 'Фільтрація DNS діє на запити розділення імен, які бачить політика. Веб-фільтрація діє на веб-запити з доступною видимістю імені хоста або URL. Application Control може ідентифікувати застосунок пізніше за початковий дозвіл TCP. Перевіряйте контракт FortiGuard, зв’язність рейтингових серверів і стан кешу незалежно.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть тестовий профіль і локальний запис. Уникайте очищення спільних кешів. Повторно перевірте дозволене призначення.'
        }
      ],
      architectureDetails: [
        '10.4.0.11 → корпоративний резолвер 192.0.2.53 → вищестоящий DNS. Окрема політика HTTPS до portal.example.test 198.51.100.55.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ',
        'Формування маніфесту ліцензійних прав на сервіси'
      ],
      troubleshooting: [
        {
          symptom: 'Один браузер усе ще відкриває портал. Журнал резолвера не містить запитів для цієї адреси, а TTL кешу клієнта дорівнює 180.',
          causes: [
            'Ймовірною причиною є кешована відповідь. Порівняйте вибір резолвера клієнта, закінчення часу кешу та наявні з’єднання перед зміною політики категорій.'
          ],
          resolution: [
            'Використовуйте локальний синтетичний запис DNS. Зафіксуйте одне «холодне» звернення й одне «тепле». Дочекайтеся закінчення TTL і повторіть у новій сесії браузера.',
            'На папері перегляньте явно налаштовану дію при помилці рейтингу (rating-error). Поясніть бізнес-вплив fail-open і fail-closed для цього майданчика.',
            'Очікуваний доказ (змодельовано) · Свіжий запит викликає налаштовану дію DNS на правилі 50. Жодна нова сесія HTTPS не повинна прив’язуватися до цього невдалого запиту.',
            'Відновіть тестовий профіль і локальний запис. Уникайте очищення спільних кешів. Повторно перевірте дозволене призначення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як журнали доменів ботнетів допомагають у локалізації інциденту?',
          a: 'Зіставте клієнта, резолвер і час із телеметрією кінцевої точки. Лише спільна адреса резолвера не визначає скомпрометований хост.'
        },
        {
          q: 'Чому два шляхи можуть отримати різні вердикти щодо URL?',
          a: 'Один шлях може розкривати повний розшифрований шлях, а інший — лише ім’я хоста. Порівняйте профіль, версію та досяжність сервісу рейтингування.'
        },
        {
          q: 'Що відбувається, якщо сервіс рейтингування відповідає з тайм-аутом?',
          a: 'Поведінка залежить від налаштованої політики помилки. Налаштуйте оповіщення про стан запитів рейтингу окремо від звичайних блокувань за категоріями.'
        }
      ],
      labExercise: {
        title: 'Діагностика фільтрації DNS проти веб-категоризації',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 30 хв · 10.4.0.11 → корпоративний резолвер 192.0.2.53 → вищестоящий DNS. Окрема політика HTTPS до portal.example.test 198.51.100.55.',
          'Один браузер усе ще відкриває портал. Журнал резолвера не містить запитів для цієї адреси, а TTL кешу клієнта дорівнює 180.',
          'Очікуваний доказ (змодельовано) · Свіжий запит викликає налаштовану дію DNS на правилі 50. Жодна нова сесія HTTPS не повинна прив’язуватися до цього невдалого запиту.'
        ],
        steps: [
          'Використовуйте локальний синтетичний запис DNS. Зафіксуйте одне «холодне» звернення й одне «тепле». Дочекайтеся закінчення TTL і повторіть у новій сесії браузера.',
          'На папері перегляньте явно налаштовану дію при помилці рейтингу (rating-error). Поясніть бізнес-вплив fail-open і fail-closed для цього майданчика.',
          'Відокремте базову маршрутизацію, політики статичних адрес і локальні об’єкти від підписних оновлень сигнатур, живого рейтингування URL та DNS, хмарного аналізу й OT-контенту. Зафіксуйте відповідний SKU та умови підтримки для кожного. Окремо перевірте права EMS, FortiSASE та пісочниці.',
          'Порівняйте мітки часу баз даних зі статусом контракту. Свіжий на вигляд кешований набір сигнатур не гарантує права на майбутні оновлення. Перевірте обидва вузли незалежно та призупиніть перемикання, якщо відсутній потрібний сервіс. Не відключайте реєстрацію і не змінюйте системний час для імітації завершення контракту.',
          'Відновіть тестовий профіль і локальний запис. Уникайте очищення спільних кешів. Повторно перевірте дозволене призначення.'
        ]
      }
    },
    {
      title: 'Diagnostyka filtrowania DNS względem kategoryzacji WWW',
      overview: 'Filtrowanie DNS działa na zapytaniach o nazwy widzianych przez politykę. Filtrowanie WWW działa na żądaniach HTTP/HTTPS z dostępną widocznością nazwy hosta lub adresu URL. Application Control może rozpoznać aplikację później niż początkowe zezwolenie TCP. Sprawdzaj kontrakt FortiGuard, łączność z usługą klasyfikacji i stan pamięci podręcznej niezależnie.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć profil testowy i lokalny rekord. Unikaj czyszczenia współdzielonych pamięci podręcznych. Sprawdź ponownie dozwolone miejsce docelowe.'
        }
      ],
      architectureDetails: [
        '10.4.0.11 → korporacyjny resolver 192.0.2.53 → serwer nadrzędny. Osobna polityka HTTPS do portal.example.test 198.51.100.55.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód',
        'Tworzenie manifestu uprawnień usługowych'
      ],
      troubleshooting: [
        {
          symptom: 'Jedna przeglądarka nadal otwiera portal. Log resolvera nie zawiera zapytania o ten adres, a TTL pamięci podręcznej klienta wynosi 180.',
          causes: [
            'Prawdopodobna jest odpowiedź z pamięci podręcznej. Porównaj wybór resolvera klienta, wygasanie cache oraz istniejące połączenia przed zmianą polityki kategorii.'
          ],
          resolution: [
            'Użyj lokalnego syntetycznego wpisu DNS. Zarejestruj jedno zapytanie zimne i jedno ciepłe. Poczekaj na wygaśnięcie i powtórz w świeżej sesji przeglądarki.',
            'Przejrzyj na papierze jawnie skonfigurowaną akcję dla błędu klasyfikacji (rating-error). Wyjaśnij wpływ biznesowy fail-open oraz fail-closed dla tej lokalizacji.',
            'Oczekiwany dowód (symulacja) · Świeże zapytanie wywołuje skonfigurowaną akcję DNS na regule 50. Żadna nowa sesja HTTPS nie powinna być przypisana do tego nieudanego zapytania.',
            'Przywróć profil testowy i lokalny rekord. Unikaj czyszczenia współdzielonych pamięci podręcznych. Sprawdź ponownie dozwolone miejsce docelowe.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak logi domen botnetowych wspomagają analizę incydentu?',
          a: 'Skoreluj klienta, resolver i czas z telemetrią punktu końcowego. Sam współdzielony adres resolvera nie identyfikuje zainfekowanego hosta.'
        },
        {
          q: 'Dlaczego dwie ścieżki mogą otrzymać różne werdykty URL?',
          a: 'Jedna może ujawniać pełną odszyfrowaną ścieżkę, a druga jedynie nazwę hosta. Porównaj profil, wersję oraz osiągalność usługi klasyfikacji.'
        },
        {
          q: 'Co przestaje działać, jeśli usługa klasyfikacji przekroczy limit czasu?',
          a: 'Zachowanie zależy od skonfigurowanej polityki błędów. Alarmuj o stanie zapytań klasyfikacyjnych oddzielnie od zwykłych blokad kategorii.'
        }
      ],
      labExercise: {
        title: 'Diagnostyka filtrowania DNS względem kategoryzacji WWW',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 30 min · 10.4.0.11 → korporacyjny resolver 192.0.2.53 → serwer nadrzędny. Osobna polityka HTTPS do portal.example.test 198.51.100.55.',
          'Jedna przeglądarka nadal otwiera portal. Log resolvera nie zawiera zapytania o ten adres, a TTL pamięci podręcznej klienta wynosi 180.',
          'Oczekiwany dowód (symulacja) · Świeże zapytanie wywołuje skonfigurowaną akcję DNS na regule 50. Żadna nowa sesja HTTPS nie powinna być przypisana do tego nieudanego zapytania.'
        ],
        steps: [
          'Użyj lokalnego syntetycznego wpisu DNS. Zarejestruj jedno zapytanie zimne i jedno ciepłe. Poczekaj na wygaśnięcie i powtórz w świeżej sesji przeglądarki.',
          'Przejrzyj na papierze jawnie skonfigurowaną akcję dla błędu klasyfikacji (rating-error). Wyjaśnij wpływ biznesowy fail-open oraz fail-closed dla tej lokalizacji.',
          'Oddziel podstawowy routing, polityki adresów statycznych i obiekty lokalne od aktualizacji sygnatur opartych na subskrypcji, klasyfikacji URL i DNS na żywo, analizy w chmurze oraz treści OT. Zapisz właściwy SKU i warunki wsparcia dla każdego z nich. Sprawdź osobno uprawnienia EMS, FortiSASE i sandboxa.',
          'Porównaj znaczniki czasu baz danych ze statusem kontraktu. Aktualnie wyglądająca sygnatura z pamięci podręcznej nie dowodzi prawa do przyszłych aktualizacji. Zweryfikuj oba węzły niezależnie i wstrzymaj przełączenie, jeśli brakuje wymaganej usługi. Nie rozłączaj rejestracji ani nie zmieniaj czasu systemowego, aby symulować wygaśnięcie.',
          'Przywróć profil testowy i lokalny rekord. Unikaj czyszczenia współdzielonych pamięci podręcznych. Sprawdź ponownie dozwolone miejsce docelowe.'
        ]
      }
    }
  );

  // 24. ft-ips
  reg(
    'ft-ips',
    {
      title: 'Усунення регресії сигнатури за допомогою обмежених винятків',
      overview: 'У режимі потокової інспекції (flow inspection) рушій оцінює трафік у міру проходження. Проксі-інспекція (proxy inspection) здатна реконструювати підтримувані транзакції. Зміна режиму змінює споживання ресурсів і доступні параметри профілю. Перевіряйте точну апаратну підтримку перед порівнянням поведінки.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть вихідний сенсор після перевірки виправленого визначення. Ніколи не видаляйте весь профіль IPS як перший крок тестування.'
        }
      ],
      architectureDetails: [
        'QA-клієнт 10.4.2.5 → політика 71 → внутрішній API 192.0.2.71. Власник API надає безпечний регресійний запит.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Надсилання замовлення не вдається, тоді як базовий запит статусу проходить, а журнали політики показують accept.',
          causes: [
            'Рішення про пересилання передувало інспекції вмісту. Порівняйте тип запиту та журнали застосунку з подією безпеки, перш ніж заявляти про хибне спрацювання.'
          ],
          resolution: [
            'В ізольованій репліці порівняйте затверджений запит із безпечним контрольним запитом. Узгодьте версію кінцевої точки з її власником.',
            'Підготуйте вузький виняток лише після погодження з командою безпеки. Зафіксуйте термін дії, моніторинг, кейс у вендора та незалежний негативний тест.',
            'Очікуваний доказ (змодельовано) · Визначте точну подію сигнатури та версію, зіставте її мітку часу із заблокованою транзакцією та збережіть захист для інших призначень.',
            'Відновіть вихідний сенсор після перевірки виправленого визначення. Ніколи не видаляйте весь профіль IPS як перший крок тестування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які докази мають увійти до звернення в підтримку?',
          a: 'Включіть налаштування сенсора, очищену від чутливих даних подію, відтворюваний безпечний запит, версії рушія й бази даних та зачеплені збірки.'
        },
        {
          q: 'Навіщо розділяти перевірки ліцензування AV та IPS?',
          a: 'Посилання в політиці не доводить актуальності оновлень для жодного із сервісів. Перевіряйте кожне ліцензійне право та останнє успішне оновлення на кожному вузлі.'
        },
        {
          q: 'Як має завершуватися дія тимчасового винятку?',
          a: 'Призначте власника й автоматичний дедлайн перегляду. Повторно протестуйте на клоні після оновлення визначень і видаліть виняток із фіксацією доказів.'
        }
      ],
      labExercise: {
        title: 'Усунення регресії сигнатури за допомогою обмежених винятків',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 30 хв · QA-клієнт 10.4.2.5 → політика 71 → внутрішній API 192.0.2.71. Власник API надає безпечний регресійний запит.',
          'Надсилання замовлення не вдається, тоді як базовий запит статусу проходить, а журнали політики показують accept.',
          'Очікуваний доказ (змодельовано) · Визначте точну подію сигнатури та версію, зіставте її мітку часу із заблокованою транзакцією та збережіть захист для інших призначень.'
        ],
        steps: [
          'В ізольованій репліці порівняйте затверджений запит із безпечним контрольним запитом. Узгодьте версію кінцевої точки з її власником.',
          'Підготуйте вузький виняток лише після погодження з командою безпеки. Зафіксуйте термін дії, моніторинг, кейс у вендора та незалежний негативний тест.',
          'Відновіть вихідний сенсор після перевірки виправленого визначення. Ніколи не видаляйте весь профіль IPS як перший крок тестування.'
        ]
      }
    },
    {
      title: 'Rozwiązywanie regresji sygnatury za pomocą ograniczonych wyjątków',
      overview: 'W inspekcji strumieniowej (flow inspection) silnik ocenia ruch w locie. Inspekcja proxy potrafi zrekonstruować obsługiwane transakcje. Zmiana trybu zmienia zużycie zasobów oraz dostępne opcje profilu. Sprawdź dokładne wsparcie sprzętowe przed porównaniem zachowania.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć pierwotny sensor po zweryfikowaniu poprawionej definicji. Nigdy nie usuwaj całego profilu IPS jako pierwszego testu.'
        }
      ],
      architectureDetails: [
        'Klient QA 10.4.2.5 → polityka 71 → wewnętrzne API 192.0.2.71. Właściciel API dostarcza nieszkodliwe żądanie regresyjne.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Wysłanie zamówienia zawodzi, podczas gdy podstawowe żądanie statusu przechodzi, a logi polityki wskazują accept.',
          causes: [
            'Decyzja o przekazaniu poprzedziła inspekcję treści. Porównaj typ żądania i logi aplikacji ze zdarzeniem bezpieczeństwa przed ogłoszeniem fałszywego alarmu.'
          ],
          resolution: [
            'W izolowanej replice porównaj zatwierdzone żądanie z nieszkodliwą kontrolą. Zweryfikuj wersję punktu końcowego z jego właścicielem.',
            'Przygotuj wąski wyjątek dopiero po akceptacji zespołu bezpieczeństwa. Zapisz datę wygaśnięcia, monitoring, zgłoszenie u producenta oraz niezależny test negatywny.',
            'Oczekiwany dowód (symulacja) · Zidentyfikuj dokładne zdarzenie sygnatury i wersję, dopasuj jego znacznik czasu do zablokowanej transakcji i zachowaj ochronę dla innych celów.',
            'Przywróć pierwotny sensor po zweryfikowaniu poprawionej definicji. Nigdy nie usuwaj całego profilu IPS jako pierwszego testu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dowody powinny trafić do zgłoszenia wsparcia?',
          a: 'Dołącz ustawienia sensora, zanonimizowane zdarzenie, powtarzalne nieszkodliwe żądanie, wersje silnika i bazy danych oraz kompilacje objęte problemem.'
        },
        {
          q: 'Dlaczego rozdzielać sprawdzanie licencji AV i IPS?',
          a: 'Odwołanie w polityce nie dowodzi aktualnych definicji dla żadnej z tych usług. Zweryfikuj każde uprawnienie i ostatnią udaną aktualizację na każdym węźle.'
        },
        {
          q: 'Jak powinien wygasać tymczasowy wyjątek?',
          a: 'Przypisz właściciela i automatyczny termin przeglądu. Przetestuj ponownie na klonie przeciw zaktualizowanym definicjom i usuń wyjątek wraz z dowodami.'
        }
      ],
      labExercise: {
        title: 'Rozwiązywanie regresji sygnatury za pomocą ograniczonych wyjątków',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 30 min · Klient QA 10.4.2.5 → polityka 71 → wewnętrzne API 192.0.2.71. Właściciel API dostarcza nieszkodliwe żądanie regresyjne.',
          'Wysłanie zamówienia zawodzi, podczas gdy podstawowe żądanie statusu przechodzi, a logi polityki wskazują accept.',
          'Oczekiwany dowód (symulacja) · Zidentyfikuj dokładne zdarzenie sygnatury i wersję, dopasuj jego znacznik czasu do zablokowanej transakcji i zachowaj ochronę dla innych celów.'
        ],
        steps: [
          'W izolowanej replice porównaj zatwierdzone żądanie z nieszkodliwą kontrolą. Zweryfikuj wersję punktu końcowego z jego właścicielem.',
          'Przygotuj wąski wyjątek dopiero po akceptacji zespołu bezpieczeństwa. Zapisz datę wygaśnięcia, monitoring, zgłoszenie u producenta oraz niezależny test negatywny.',
          'Przywróć pierwotny sensor po zweryfikowaniu poprawionej definicji. Nigdy nie usuwaj całego profilu IPS jako pierwszego testu.'
        ]
      }
    }
  );

  // 25. ft-spa
  reg(
    'ft-spa',
    {
      title: 'Відстеження приватного доступу FortiSASE та застарілого стану кінцевої точки',
      overview: 'Security Service Edge (SSE) поєднує такі сервіси, як Secure Web Gateway та керування SaaS. Рішення CASB стосуються хмарних застосунків і дій у них. Приватний ZTNA може використовувати access proxy на FortiGate для конкретних TCP-сервісів. Валідна ідентичність користувача ще не підтверджує комплаєнс кінцевої точки.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · підтвердьте цільову збірку · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Видаліть тестове право доступу та відкличте тимчасові тестові сесії. Утримуйте невідомі пристрої заблокованими під час відновлення конектора.'
        }
      ],
      architectureDetails: [
        'FortiClient → провайдер ідентичності та сервіс стану (posture) → access proxy 192.0.2.5 → приватна ERP 10.60.1.20:443.',
        'Спроєктуйте доступ для фінансового персоналу та зовнішнього підрядника з некерованими пристроями. Визначте резервний сценарій, відповідальність за posture і тест відкликання доступу.',
        'Нарахуйте по одному балу за межі довіри, шляхи пересилання й повернення, локалізацію відмов та вимірюваний критерій відкату.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Автентифікація ідентичності проходить, але проксі відхиляє запит. Змодельовані докази показують статус compliant о 09:00, останній успіх конектора 08:15, тег відсутній.',
          causes: [
            'Точка примусового контролю має застарілий статус posture. Порівняйте ідентифікатор пристрою та мітки часу синхронізації перед зміною членства в групах.'
          ],
          resolution: [
            'Окремо закартуйте перевірки ідентичності, posture та сервера. Перевірте підписки FortiClient, EMS і тенанта.',
            'Повторіть матрицю із простроченим posture та недоступним бекендом. Відрізняйте відмову в доступі від помилки нижчестоящого застосунку.',
            'Очікуваний доказ (змодельовано) · Лише перший випадок доходить до бекенда. Відхилений запит не створює жодного нового з’єднання з ERP.',
            'Видаліть тестове право доступу та відкличте тимчасові тестові сесії. Утримуйте невідомі пристрої заблокованими під час відновлення конектора.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо зберігати VPN під час пілоту ZTNA?',
          a: 'Спочатку проведіть інвентаризацію протоколів і залежностей. Деякі застосунки потребують ширшої зв’язності, доки не буде перевірено підтримуваний специфічний шлях.'
        },
        {
          q: 'Які докази розрізняють SWG і приватний доступ?',
          a: 'Рішення щодо публічного перегляду фіксує URL та веб-політику. Для приватного доступу зіставте авторизацію проксі із сесією до приватного бекенда.'
        },
        {
          q: 'Як протестувати відкликання доступу?',
          a: 'Видаліть тестове право доступу та окремо виміряйте поведінку нових і вже встановлених сесій. Узгодьте максимальний інтервал експозиції.'
        }
      ],
      labExercise: {
        title: 'Відстеження приватного доступу FortiSASE та застарілого стану кінцевої точки',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 45 хв · FortiClient → провайдер ідентичності та сервіс стану (posture) → access proxy 192.0.2.5 → приватна ERP 10.60.1.20:443.',
          'Автентифікація ідентичності проходить, але проксі відхиляє запит. Змодельовані докази показують статус compliant о 09:00, останній успіх конектора 08:15, тег відсутній.',
          'Очікуваний доказ (змодельовано) · Лише перший випадок доходить до бекенда. Відхилений запит не створює жодного нового з’єднання з ERP.'
        ],
        steps: [
          'Окремо закартуйте перевірки ідентичності, posture та сервера. Перевірте підписки FortiClient, EMS і тенанта.',
          'Повторіть матрицю із простроченим posture та недоступним бекендом. Відрізняйте відмову в доступі від помилки нижчестоящого застосунку.',
          'Видаліть тестове право доступу та відкличте тимчасові тестові сесії. Утримуйте невідомі пристрої заблокованими під час відновлення конектора.'
        ]
      }
    },
    {
      title: 'Śledzenie dostępu prywatnego FortiSASE i nieaktualnego stanu punktu końcowego',
      overview: 'Security Service Edge łączy dostarczane mechanizmy kontrolne, takie jak Secure Web Gateway i zarządzanie SaaS. Decyzje CASB dotyczą aplikacji chmurowych i wykonywanych w nich akcji. Prywatny ZTNA może wykorzystywać access proxy na FortiGate dla konkretnych usług TCP. Ważna tożsamość użytkownika nie potwierdza zgodności punktu końcowego.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · potwierdź docelową kompilację · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Usuń testowe uprawnienie i odwołaj tymczasowe sesje testowe. Utrzymuj nieznane urządzenia jako zablokowane podczas odzyskiwania konektora.'
        }
      ],
      architectureDetails: [
        'FortiClient → dostawca tożsamości i usługa stanu (posture) → access proxy 192.0.2.5 → prywatny ERP 10.60.1.20:443.',
        'Zaprojektuj dostęp dla działu finansów oraz zewnętrznego wykonawcy z niezarządzanymi punktami końcowymi. Określ ścieżkę zapasową, własność posture oraz test unieważnienia dostępu.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki przekazywania i powrotu, ograniczanie skutków awarii oraz mierzalny próg wycofania.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Tożsamość przechodzi pomyślnie, ale proxy odmawia. Symulowane dowody wskazują stan compliant o 09:00, ostatni sukces konektora o 08:15, brak tagu.',
          causes: [
            'Punkt egzekwowania ma nieaktualny stan posture. Porównaj tożsamość urządzenia i znaczniki czasu synchronizacji przed zmianą przynależności do grup.'
          ],
          resolution: [
            'Osobno rozpisz sprawdzenia tożsamości, posture i serwera. Przejrzyj subskrypcje FortiClient, EMS oraz tenanta.',
            'Powtórz macierz z wygasłym posture i niedostępnym backendem. Odróżnij odmowę dostępu od błędu aplikacji docelowej.',
            'Oczekiwany dowód (symulacja) · Tylko pierwszy przypadek dociera do backendu. Odrzucone żądanie nie tworzy nowego połączenia z ERP.',
            'Usuń testowe uprawnienie i odwołaj tymczasowe sesje testowe. Utrzymuj nieznane urządzenia jako zablokowane podczas odzyskiwania konektora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zachować VPN podczas pilotażu ZTNA?',
          a: 'Najpierw zinwentaryzuj obsługę protokołów i zależności. Niektóre aplikacje wymagają szerszej łączności do czasu zwalidowania obsługiwanej dedykowanej ścieżki.'
        },
        {
          q: 'Jakie dowody odróżniają SWG od dostępu prywatnego?',
          a: 'Decyzja dotycząca przeglądania publicznego rejestruje URL i politykę WWW. Dla dostępu prywatnego skoreluj autoryzację proxy z sesją do prywatnego backendu.'
        },
        {
          q: 'Jak przetestować unieważnienie dostępu?',
          a: 'Usuń testowe uprawnienie i osobno zmierz zachowanie nowych oraz już ustanowionych sesji. Uzgodnij maksymalny przedział ekspozycji.'
        }
      ],
      labExercise: {
        title: 'Śledzenie dostępu prywatnego FortiSASE i nieaktualnego stanu punktu końcowego',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 45 min · FortiClient → dostawca tożsamości i usługa stanu (posture) → access proxy 192.0.2.5 → prywatny ERP 10.60.1.20:443.',
          'Tożsamość przechodzi pomyślnie, ale proxy odmawia. Symulowane dowody wskazują stan compliant o 09:00, ostatni sukces konektora o 08:15, brak tagu.',
          'Oczekiwany dowód (symulacja) · Tylko pierwszy przypadek dociera do backendu. Odrzucone żądanie nie tworzy nowego połączenia z ERP.'
        ],
        steps: [
          'Osobno rozpisz sprawdzenia tożsamości, posture i serwera. Przejrzyj subskrypcje FortiClient, EMS oraz tenanta.',
          'Powtórz macierz z wygasłym posture i niedostępnym backendem. Odróżnij odmowę dostępu od błędu aplikacji docelowej.',
          'Usuń testowe uprawnienie i odwołaj tymczasowe sesje testowe. Utrzymuj nieznane urządzenia jako zablokowane podczas odzyskiwania konektora.'
        ]
      }
    }
  );

  // 26. ft-azure
  reg(
    'ft-azure',
    {
      title: 'Відновлення симетричного транзиту в Azure під час перемикання HA',
      overview: 'У шаблоні active-passive із подвійним балансиром навантаження (dual load balancer) unicast FGCP координує вузли. Проте хмарні проби стану (health probes), групи безпеки, налаштування пересилання та ефективні маршрути й далі визначають доставку. Самі лише вибори всередині гостьової ОС не здатні перенести всі шляхи.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · підтвердьте цільову збірку · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть експортовані асоціації маршрутів і членство в бекенд-пулі, якщо синтетична транзакція зазнає невдачі. Видаліть невикористані хмарні ресурси після тестування.'
        }
      ],
      architectureDetails: [
        'Spoke A 10.20.1.0/24 → внутрішній LB 10.0.1.10 → пара FortiGate-VM → spoke B 10.30.1.0/24.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ',
        'Попередня перевірка заміни образу на сумісність із типом інстансу'
      ],
      troubleshooting: [
        {
          symptom: 'Після перемикання A досягає B, але відповіді йдуть на старий NIC 10.0.1.4. Обидва вузли погоджуються щодо ролі primary.',
          causes: [
            'Вужчий зворотний UDR прив’язує трафік до старого NIC. Перевірте ефективні маршрути для фактичного призначення, перш ніж підкручувати таймери heartbeat.'
          ],
          resolution: [
            'Накресліть обидва ефективні маршрути та перевірте придатність до проб, NSG і IP forwarding. Змоделюйте B із застарілим маршрутом /32.',
            'Виправте лише затіняючий маршрут у робочій таблиці. Порівняйте нову транзакцію та наявне з’єднання під час переходу ролі.',
            'Очікуваний доказ (змодельовано) · Обидва ефективні маршрути вказують на підтримуваний внутрішній frontend, а активний вузол бачить обидва напрямки. Вимірюйте збіжність проб окремо.',
            'Відновіть експортовані асоціації маршрутів і членство в бекенд-пулі, якщо синтетична транзакція зазнає невдачі. Видаліть невикористані хмарні ресурси після тестування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не варто копіювати локальний дизайн із плаваючим MAC у хмару?',
          a: 'Доставка в хмарі підпорядковується механізмам пересилання провайдера. Перевіряйте підтримуваний шаблон балансира або оновлення маршрутів для обраного образу.'
        },
        {
          q: 'Що упускає успішна перевірка стану (health probe)?',
          a: 'Вона нічого не говорить про зворотний маршрут конкретного spoke чи політику застосунків. Тестуйте сервіс із обох підмереж.'
        },
        {
          q: 'Як розділити докази провайдера та гостьової ОС?',
          a: 'Поставте ефективні маршрути NIC та історію проб поруч із маршрутизацією гостьової ОС і спостереженнями сесій на спільній шкалі UTC.'
        }
      ],
      labExercise: {
        title: 'Відновлення симетричного транзиту в Azure під час перемикання HA',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 30 хв · Spoke A 10.20.1.0/24 → внутрішній LB 10.0.1.10 → пара FortiGate-VM → spoke B 10.30.1.0/24.',
          'Після перемикання A досягає B, але відповіді йдуть на старий NIC 10.0.1.4. Обидва вузли погоджуються щодо ролі primary.',
          'Очікуваний доказ (змодельовано) · Обидва ефективні маршрути вказують на підтримуваний внутрішній frontend, а активний вузол бачить обидва напрямки. Вимірюйте збіжність проб окремо.'
        ],
        steps: [
          'Накресліть обидва ефективні маршрути та перевірте придатність до проб, NSG і IP forwarding. Змоделюйте B із застарілим маршрутом /32.',
          'Виправте лише затіняючий маршрут у робочій таблиці. Порівняйте нову транзакцію та наявне з’єднання під час переходу ролі.',
          'Release notes FortiOS 7.6.7 визначають серії Azure F-series та Fs-series як непідтримувані починаючи з 7.6.1. Відхиліть кандидата A для цього оновлення. Залиште B в очікуванні, доки не будуть підтверджені підтримуваний розмір VM, ліміти NIC, регіон, ліцензія та дизайн HA.',
          'Підготуйте ізольовану заміну, порівняйте ефективні маршрути та проби й утримуйте попередні вузли, доки не пройдуть і заборонений потік, і дозволена транзакція. Відкотіть тестові асоціації, якщо будь-який результат відрізняється.',
          'Відновіть експортовані асоціації маршрутів і членство в бекенд-пулі, якщо синтетична транзакція зазнає невдачі. Видаліть невикористані хмарні ресурси після тестування.'
        ]
      }
    },
    {
      title: 'Przywracanie symetrycznego tranzytu w Azure podczas przełączenia HA',
      overview: 'W schemacie active-passive z podwójnym load balancerem unicastowe FGCP koordynuje węzły. Chmurowe sondy stanu (health probes), grupy bezpieczeństwa, ustawienia przekazywania oraz efektywne trasy nadal decydują o dostarczaniu pakietów. Sama elekcja w systemie gościa nie przeniesie wszystkich ścieżek.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · potwierdź docelową kompilację · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć wyeksportowane powiązania tras i przynależność do backendu, jeśli transakcja syntetyczna zawiedzie. Usuń nieużywane zasoby chmurowe po testach.'
        }
      ],
      architectureDetails: [
        'Spoke A 10.20.1.0/24 → wewnętrzny LB 10.0.1.10 → para FortiGate-VM → spoke B 10.30.1.0/24.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód',
        'Wstępna weryfikacja wymiany obrazu pod kątem wsparcia instancji'
      ],
      troubleshooting: [
        {
          symptom: 'Po przełączeniu awaryjnym A dociera do B, ale odpowiedzi trafiają na stary NIC 10.0.1.4. Oba węzły zgadzają się co do roli primary.',
          causes: [
            'Bardziej szczegółowa trasa powrotna UDR przypina stary NIC. Sprawdź efektywne trasy dla rzeczywistego celu przed strojeniem liczników heartbeat.'
          ],
          resolution: [
            'Rozrysuj obie efektywne trasy i sprawdź kwalifikowalność sond, NSG oraz IP forwarding. Zamodeluj B z nieaktualną trasą /32.',
            'Popraw wyłącznie przesłaniającą trasę w arkuszu. Porównaj nową transakcję oraz wcześniej istniejące połączenie podczas zmiany roli.',
            'Oczekiwany dowód (symulacja) · Obie efektywne trasy wskazują obsługiwany wewnętrzny frontend, a aktywny węzeł widzi oba kierunki. Zbieżność sond mierz osobno.',
            'Przywróć wyeksportowane powiązania tras i przynależność do backendu, jeśli transakcja syntetyczna zawiedzie. Usuń nieużywane zasoby chmurowe po testach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego unikać kopiowania lokalnego projektu z pływającym adresem MAC?',
          a: 'Dostarczanie w chmurze podlega mechanizmom przekazywania dostawcy. Zweryfikuj obsługiwany schemat load balancera lub aktualizacji tras dla wybranego obrazu.'
        },
        {
          q: 'Czego nie obejmuje udana sonda stanu (health probe)?',
          a: 'Nie mówi nic o konkretnej trasie powrotnej spoke ani polityce aplikacji. Przetestuj usługę z obu podsieci.'
        },
        {
          q: 'Jak rozdzielić dowody dostawcy i systemu gościa?',
          a: 'Zestaw efektywne trasy NIC oraz historię sond obok routingu gościa i obserwacji sesji na wspólnej osi czasu UTC.'
        }
      ],
      labExercise: {
        title: 'Przywracanie symetrycznego tranzytu w Azure podczas przełączenia HA',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 30 min · Spoke A 10.20.1.0/24 → wewnętrzny LB 10.0.1.10 → para FortiGate-VM → spoke B 10.30.1.0/24.',
          'Po przełączeniu awaryjnym A dociera do B, ale odpowiedzi trafiają na stary NIC 10.0.1.4. Oba węzły zgadzają się co do roli primary.',
          'Oczekiwany dowód (symulacja) · Obie efektywne trasy wskazują obsługiwany wewnętrzny frontend, a aktywny węzł widzi oba kierunki. Zbieżność sond mierz osobno.'
        ],
        steps: [
          'Rozrysuj obie efektywne trasy i sprawdź kwalifikowalność sond, NSG oraz IP forwarding. Zamodeluj B z nieaktualną trasą /32.',
          'Popraw wyłącznie przesłaniającą trasę w arkuszu. Porównaj nową transakcję oraz wcześniej istniejące połączenie podczas zmiany roli.',
          'Informacje o wydaniu FortiOS 7.6.7 wskazują serie Azure F-series i Fs-series jako nieobsługiwane od wersji 7.6.1. Odrzuć kandydata A dla tej aktualizacji. Pozostaw B jako oczekujący do czasu potwierdzenia obsługiwanego rozmiaru VM, limitów NIC, regionu, licencji i projektu HA.',
          'Przygotuj izolowaną wymianę, porównaj efektywne trasy i sondy oraz utrzymuj wcześniejsze węzły, aż przejdzie zarówno przepływ zabroniony, jak i dozwolona transakcja. Wycofaj testowe powiązania, jeśli którykolwiek wynik się różni.',
          'Przywróć wyeksportowane powiązania tras i przynależność do backendu, jeśli transakcja syntetyczna zawiedzie. Usuń nieużywane zasoby chmurowe po testach.'
        ]
      }
    }
  );

  // 27. ft-aws
  reg(
    'ft-aws',
    {
      title: 'Відстеження ланцюжка інспекції GWLB між зонами доступності',
      overview: 'Gateway Load Balancer використовує GENEVE для доставки трафіку на пристрої безпеки. Відстежуйте зовнішню доставку окремо від внутрішніх адрес застосунків. Довідник функцій фіксує появу функції у 6.4.4. Повторно перевірте обраний AMI версії 7.6 і топологію за актуальною настановою розгортання.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 6.4.0 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть попередню перевірену асоціацію, якщо виникла петля. Утримуйте зачеплені навантаження ізольованими, доки не буде доведено проходження інспекції.'
        }
      ],
      architectureDetails: [
        '10.11.0.7 → Transit Gateway → кінцева точка VPC інспекції → GWLB → ціль FortiGate → GWLB → призначення 10.22.0.9.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Пряма сесія показує лише байти вихідного напрямку (original bytes). Зворотна таблиця обирає прямий маршрут 10.11.0.0/16.',
          causes: [
            'Зворотна асоціація оминає інспекцію. Функції прив’язки (affinity) не можуть виправити маршрут, який узагалі не заходить до VPC інспекції.'
          ],
          resolution: [
            'Позначте на кожному переході таблицю маршрутизації, до якої відбувається звернення. Порівняйте метрики кінцевої точки та цілі за той самий інтервал.',
            'Змініть асоціацію B на папері та доведіть, що таблиця після інспекції доставляє трафік без зациклення. Змоделюйте відмову цілі та нове з’єднання.',
            'Очікуваний доказ (змодельовано) · Обидва напрямки проходять через інспекцію перед доставкою, і та сама stateful-ціль спостерігає запит і відповідь для тестового потоку.',
            'Відновіть попередню перевірену асоціацію, якщо виникла петля. Утримуйте зачеплені навантаження ізольованими, доки не буде доведено проходження інспекції.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо тримати окрему таблицю доставки?',
          a: 'Повторний пошук маршруту після інспекції має вести до spoke напряму. Повторне використання маршруту перенаправлення там може створити петлю.'
        },
        {
          q: 'Чи доводить здорова ціль симетрію трафіку?',
          a: 'Ні. Порівняйте докази потоків для обох напрямків та перевірте налаштування приєднання інспекції й маршрути.'
        },
        {
          q: 'Що має входити до тесту вибору потужності (sizing) у хмарі?',
          a: 'Вимірюйте розмір пакета, накладні витрати інкапсуляції, ліміти NIC, швидкість встановлення сесій і втрати на цілях за обраної моделі ліцензування.'
        }
      ],
      labExercise: {
        title: 'Відстеження ланцюжка інспекції GWLB між зонами доступності',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 30 хв · 10.11.0.7 → Transit Gateway → кінцева точка VPC інспекції → GWLB → ціль FortiGate → GWLB → призначення 10.22.0.9.',
          'Пряма сесія показує лише байти вихідного напрямку (original bytes). Зворотна таблиця обирає прямий маршрут 10.11.0.0/16.',
          'Очікуваний доказ (змодельовано) · Обидва напрямки проходять через інспекцію перед доставкою, і та сама stateful-ціль спостерігає запит і відповідь для тестового потоку.'
        ],
        steps: [
          'Позначте на кожному переході таблицю маршрутизації, до якої відбувається звернення. Порівняйте метрики кінцевої точки та цілі за той самий інтервал.',
          'Змініть асоціацію B на папері та доведіть, що таблиця після інспекції доставляє трафік без зациклення. Змоделюйте відмову цілі та нове з’єднання.',
          'Відновіть попередню перевірену асоціацію, якщо виникла петля. Утримуйте зачеплені навантаження ізольованими, доки не буде доведено проходження інспекції.'
        ]
      }
    },
    {
      title: 'Śledzenie łańcucha inspekcji GWLB między strefami dostępności',
      overview: 'Gateway Load Balancer używa protokołu GENEVE do dostarczania ruchu do urządzeń inspekcyjnych. Śledź zewnętrzne dostarczanie niezależnie od wewnętrznych adresów aplikacji. Dokumentacja funkcji wskazuje jej wprowadzenie w 6.4.4. Ponownie zweryfikuj wybrane AMI 7.6 oraz topologię z bieżącymi wytycznymi wdrożeniowymi.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 6.4.0 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć poprzednie zaudytowane powiązanie w razie pojawienia się pętli. Utrzymuj objęte zmianą obciążenia w izolacji do czasu potwierdzenia inspekcji.'
        }
      ],
      architectureDetails: [
        '10.11.0.7 → Transit Gateway → punkt końcowy VPC inspekcji → GWLB → cel FortiGate → GWLB → cel 10.22.0.9.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Sesja w przód pokazuje wyłącznie oryginalne bajty. Tablica powrotna wybiera bezpośrednią trasę 10.11.0.0/16.',
          causes: [
            'Powiązanie powrotne omija inspekcję. Funkcje affinity nie naprawią trasy, która nigdy nie trafia do VPC inspekcji.'
          ],
          resolution: [
            'Opisz każdy skok wykorzystywaną tablicą routingu. Porównaj metryki punktu końcowego i celu dla tego samego przedziału czasu.',
            'Zmień powiązanie B na papierze i udowodnij, że tablica po inspekcji dostarcza ruch bez zapętlenia. Zamodeluj awarię celu oraz nowe połączenie.',
            'Oczekiwany dowód (symulacja) · Oba kierunki przechodzą przez inspekcję przed dostarczeniem, a ten sam stanowy cel obserwuje żądanie i odpowiedź dla przepływu testowego.',
            'Przywróć poprzednie zaudytowane powiązanie w razie pojawienia się pętli. Utrzymuj objęte zmianą obciążenia w izolacji do czasu potwierdzenia inspekcji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego utrzymywać osobną tablicę dostarczania?',
          a: 'Drugie wyszukiwanie po inspekcji musi prowadzić bezpośrednio do spoke. Ponowne użycie tam trasy przekierowania może wywołać pętlę.'
        },
        {
          q: 'Czy zdrowy cel dowodzi symetrii ruchu?',
          a: 'Nie. Porównaj dowody przepływu dla obu kierunków i zweryfikuj ustawienia podłączenia inspekcji oraz trasy.'
        },
        {
          q: 'Co należy uwzględnić w teście doboru rozmiaru (sizing) w chmurze?',
          a: 'Mierz rozmiar pakietów, narzut enkapsulacji, limity NIC, szybkość zestawiania sesji oraz straty na celach w zamierzonym modelu licencjonowania.'
        }
      ],
      labExercise: {
        title: 'Śledzenie łańcucha inspekcji GWLB między strefami dostępności',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 30 min · 10.11.0.7 → Transit Gateway → punkt końcowy VPC inspekcji → GWLB → cel FortiGate → GWLB → cel 10.22.0.9.',
          'Sesja w przód pokazuje wyłącznie oryginalne bajty. Tablica powrotna wybiera bezpośrednią trasę 10.11.0.0/16.',
          'Oczekiwany dowód (symulacja) · Oba kierunki przechodzą przez inspekcję przed dostarczeniem, a ten sam stanowy cel obserwuje żądanie i odpowiedź dla przepływu testowego.'
        ],
        steps: [
          'Opisz każdy skok wykorzystywaną tablicą routingu. Porównaj metryki punktu końcowego i celu dla tego samego przedziału czasu.',
          'Zmień powiązanie B na papierze i udowodnij, że tablica po inspekcji dostarcza ruch bez zapętlenia. Zamodeluj awarię celu oraz nowe połączenie.',
          'Przywróć poprzednie zaudytowane powiązanie w razie pojawienia się pętli. Utrzymuj objęte zmianą obciążenia w izolacji do czasu potwierdzenia inspekcji.'
        ]
      }
    }
  );

  // 28. ft-delta
  reg(
    'ft-delta',
    {
      title: 'Виявлення переставлених політик у знеособлених експортах',
      overview: 'Зчитайте повну послідовність політик через обмеженого API-адміністратора. Перевірте TLS, VDOM, пагінацію та успіх запиту перед порівнянням. Ніколи не сортуйте правила за ID. Цей офлайн-скрипт споживає лише синтетичні впорядковані зведення без токенів чи мережевого доступу.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.4.10 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Видаліть тимчасові вхідні файли. Відновіть затверджений порядок на ізольованому клоні та повторно протестуйте обидві транзакції.'
        }
      ],
      architectureDetails: [
        'Масиви JSON до та після → локальний Python 3.11+ → перегляд змін. Політика 9 захищає 192.0.2.90 перед спільним дозволом 2.'
      ],
      cliTitles: [
        'Виконується офлайн · Python 3.11+',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Git показує ті самі два ID і ті самі тіла правил. Несанкціоноване лабораторне з’єднання тепер проходить.',
          causes: [
            'Порівняння як множин (set comparison) приховує зміну пріоритету. Перевірте перше відповідне правило для тих самих інтерфейсів і джерела. Розкриття вкладених груп потребує окремого знімка.'
          ],
          resolution: [
            'Завантажте та запустіть без аргументів. Порівняйте два ідентичні масиви, потім переверніть один, змініть дію та зрештою додайте дублікат.',
            'Зберігайте в Git лише очищені від чутливих даних звіти. Вимагайте незалежного рев’ю перед прийняттям нової базової лінії.',
            'Очікуваний доказ (змодельовано) · За замовчуванням код виходу 1 з order true та порожніми списками змін. Ідентичні непорожні вхідні дані завершуються з кодом 0. Трактуйте будь-яку помилку як закритий шлагбаум.',
            'Видаліть тимчасові вхідні файли. Відновіть затверджений порядок на ізольованому клоні та повторно протестуйте обидві транзакції.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як колектор має обробляти відповіді 429?',
          a: 'Дотримуйтеся Retry-After з обмеженою затримкою та джитером для читання. Відкидайте неповні знімки, якщо ревізія змінилася.'
        },
        {
          q: 'Навіщо відокремлювати резервну копію від інвентаризації?',
          a: 'Список політик не містить усіх залежностей і секретів. Зберігайте повні зашифровані резервні копії поза Git і доводьте відновлення на відповідній збірці.'
        },
        {
          q: 'Як уникнути витоку API-токена?',
          a: 'Використовуйте обмежений профіль читання, довірене джерело раннера та ін’єкцію секрету в заголовок авторизації. Придушуйте дамп запитів і проводьте ротацію облікових даних.'
        }
      ],
      labExercise: {
        title: 'Виявлення переставлених політик у знеособлених експортах',
        objectives: [
          'Виконується офлайн · Python 3.11+ · 40 хв · Масиви JSON до та після → локальний Python 3.11+ → перегляд змін. Політика 9 захищає 192.0.2.90 перед спільним дозволом 2.',
          'Git показує ті самі два ID і ті самі тіла правил. Несанкціоноване лабораторне з’єднання тепер проходить.',
          'Очікуваний доказ (змодельовано) · За замовчуванням код виходу 1 з order true та порожніми списками змін. Ідентичні непорожні вхідні дані завершуються з кодом 0. Трактуйте будь-яку помилку як закритий шлагбаум.'
        ],
        steps: [
          'Завантажте та запустіть без аргументів. Порівняйте два ідентичні масиви, потім переверніть один, змініть дію та зрештою додайте дублікат.',
          'Зберігайте в Git лише очищені від чутливих даних звіти. Вимагайте незалежного рев’ю перед прийняттям нової базової лінії.',
          'Видаліть тимчасові вхідні файли. Відновіть затверджений порядок на ізольованому клоні та повторно протестуйте обидві транзакції.'
        ]
      }
    },
    {
      title: 'Wykrywanie zmiany kolejności polityk w zanonimizowanych eksportach',
      overview: 'Odczytaj pełną sekwencję polityk za pomocą ograniczonego administratora API. Zweryfikuj TLS, VDOM, stronicowanie i powodzenie przed porównaniem. Nigdy nie sortuj reguł po ID. Ten skrypt offline przetwarza wyłącznie syntetyczne uporządkowane podsumowania bez tokenów ani dostępu sieciowego.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.4.10 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Usuń tymczasowe pliki wejściowe. Przywróć zatwierdzoną kolejność na izolowanym klonie i ponownie przetestuj obie transakcje.'
        }
      ],
      architectureDetails: [
        'Tablice JSON przed i po → lokalny Python 3.11+ → przegląd zmian. Polityka 9 chroni 192.0.2.90 przed wspólnym zezwoleniem 2.'
      ],
      cliTitles: [
        'Wykonywalne offline · Python 3.11+',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Git pokazuje te same dwa ID i te same treści reguł. Nieautoryzowane połączenie laboratoryjne teraz przechodzi.',
          causes: [
            'Porównanie jako zbiorów (set comparison) ukrywa zmiany pierwszeństwa. Sprawdź pierwszą pasującą regułę dla tych samych interfejsów i źródła. Rozwinięcie przywoływanych grup wymaga osobnej migawki.'
          ],
          resolution: [
            'Pobierz i uruchom bez argumentów. Porównaj dwie identyczne tablice, następnie odwróć jedną, zmień akcję i na koniec wprowadź duplikat.',
            'Przechowuj w Git wyłącznie zanonimizowane raporty. Wymagaj niezależnego przeglądu przed akceptacją nowej linii bazowej.',
            'Oczekiwany dowód (symulacja) · Domyślny kod wyjścia 1 z order true i pustymi listami zmian. Identyczne niepuste dane wejściowe kończą się kodem 0. Traktuj każdy błąd jako zamkniętą bramkę.',
            'Usuń tymczasowe pliki wejściowe. Przywróć zatwierdzoną kolejność na izolowanym klonie i ponownie przetestuj obie transakcje.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak kolektor powinien obsługiwać odpowiedzi 429?',
          a: 'Respektuj Retry-After z ograniczonym opóźnieniem i jitterem dla odczytów. Odrzucaj niekompletne migawki, jeśli rewizja uległa zmianie.'
        },
        {
          q: 'Dlaczego oddzielać kopię zapasową od inwentaryzacji?',
          a: 'Lista polityk pomija zależności oraz sekrety. Przechowuj zaszyfrowane pełne kopie zapasowe poza Git i udowadniaj odtwarzanie na pasującej kompilacji.'
        },
        {
          q: 'Jak uniknąć wycieku tokena API?',
          a: 'Użyj ograniczonego profilu odczytu, zaufanego źródła runnera i wstrzykiwania sekretu do nagłówka autoryzacji. Tłum zrzuty żądań i rotuj poświadczenia.'
        }
      ],
      labExercise: {
        title: 'Wykrywanie zmiany kolejności polityk w zanonimizowanych eksportach',
        objectives: [
          'Wykonywalne offline · Python 3.11+ · 40 min · Tablice JSON przed i po → lokalny Python 3.11+ → przegląd zmian. Polityka 9 chroni 192.0.2.90 przed wspólnym zezwoleniem 2.',
          'Git pokazuje te same dwa ID i te same treści reguł. Nieautoryzowane połączenie laboratoryjne teraz przechodzi.',
          'Oczekiwany dowód (symulacja) · Domyślny kod wyjścia 1 z order true i pustymi listami zmian. Identyczne niepuste dane wejściowe kończą się kodem 0. Traktuj każdy błąd jako zamkniętą bramkę.'
        ],
        steps: [
          'Pobierz i uruchom bez argumentów. Porównaj dwie identyczne tablice, następnie odwróć jedną, zmień akcję i na koniec wprowadź duplikat.',
          'Przechowuj w Git wyłącznie zanonimizowane raporty. Wymagaj niezależnego przeglądu przed akceptacją nowej linii bazowej.',
          'Usuń tymczasowe pliki wejściowe. Przywróć zatwierdzoną kolejność na izolowanym klonie i ponownie przetestuj obie transakcje.'
        ]
      }
    }
  );

  // 29. ft-facts
  reg(
    'ft-facts',
    {
      title: 'Читання інвентаря адрес із явною перепусткою Ansible',
      overview: 'Використовуйте колекцію Fortinet із виділеним лабораторним інвентарем. Закріпіть перевірені залежності колекції та HTTPAPI у середовищі запуску. Цей приклад відмовляється виконувати збір даних, якщо не задані окремий прапорець і токен.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · підтвердьте цільову збірку · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Видаліть одноразовий інвентар та анулюйте будь-який тестовий токен. Збережіть лише очищену від чутливих даних кількість.'
        }
      ],
      architectureDetails: [
        'Одноразовий контролер → група lab_fgt → root VDOM на 192.0.2.1 із довіреним лабораторним сертифікатом.'
      ],
      cliTitles: [
        'Ansible · лише перевірка синтаксису або ліцензована лабораторія',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'CI звітує про успіх, проте підрахунок відсутній. Змодельований підсумок показує skipped=2.',
          causes: [
            'Лабораторний запобіжник заблокував виконання. Перевірте статус задач і націлювання інвентаря без друку облікових даних.'
          ],
          resolution: [
            'Підготуйте одноразову групу та перевірте синтаксис. Залиште змінну середовища не заданою. Передбачте обидві пропущені задачі.',
            'Проаналізуйте синтетичну кількість 12 проти очікуваних 14. Перевірте VDOM і область дозволів, перш ніж робити висновок про видалення.',
            'Очікуваний доказ (змодельовано) · За наявності залежностей плейбук парситься. Коли FG_LAB не задано, читання та підрахунок пропускаються. Пропущена задача не надає жодних доказів інвентаризації.',
            'Видаліть одноразовий інвентар та анулюйте будь-який тестовий токен. Збережіть лише очищену від чутливих даних кількість.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо вимикати gather_facts?',
          a: 'Це підключення HTTPAPI до спеціалізованого пристрою. Звичайне виявлення хоста не потрібне і може завершитися збоєм ще до захищеної задачі.'
        },
        {
          q: 'Що робити, якщо сертифікат недовірений?',
          a: 'Виправте ланцюжок довіри та ім’я хоста на контролері. Вимкнення перевірки підриває конфіденційність токена.'
        },
        {
          q: 'Що доводить ідемпотентність для майбутнього модуля запису?',
          a: 'Запустіть двічі проти одноразової відомої базової лінії та вимагайте порожнього другого diff, включно зі стабільними мапінгами об’єктів.'
        }
      ],
      labExercise: {
        title: 'Читання інвентаря адрес із явною перепусткою Ansible',
        objectives: [
          'Ansible · лише перевірка синтаксису або ліцензована лабораторія · 30 хв · Одноразовий контролер → група lab_fgt → root VDOM на 192.0.2.1 із довіреним лабораторним сертифікатом.',
          'CI звітує про успіх, проте підрахунок відсутній. Змодельований підсумок показує skipped=2.',
          'Очікуваний доказ (змодельовано) · За наявності залежностей плейбук парситься. Коли FG_LAB не задано, читання та підрахунок пропускаються. Пропущена задача не надає жодних доказів інвентаризації.'
        ],
        steps: [
          'Підготуйте одноразову групу та перевірте синтаксис. Залиште змінну середовища не заданою. Передбачте обидві пропущені задачі.',
          'Проаналізуйте синтетичну кількість 12 проти очікуваних 14. Перевірте VDOM і область дозволів, перш ніж робити висновок про видалення.',
          'Видаліть одноразовий інвентар та анулюйте будь-який тестовий токен. Збережіть лише очищену від чутливих даних кількість.'
        ]
      }
    },
    {
      title: 'Odczyt inwentarza adresów z jawną bramką Ansible',
      overview: 'Użyj kolekcji Fortinet z dedykowanym inwentarzem laboratoryjnym. Przypnij przetestowane zależności kolekcji i HTTPAPI w runnerze. Ten przykład odmawia zbierania danych, dopóki nie są obecne osobna flaga oraz token.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · potwierdź docelową kompilację · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Usuń jednorazowy inwentarz i unieważnij testowy token. Zachowaj wyłącznie zanonimizowaną liczbę obiektów.'
        }
      ],
      architectureDetails: [
        'Jednorazowy kontroler → grupa lab_fgt → root VDOM pod adresem 192.0.2.1 z zaufanym certyfikatem laboratoryjnym.'
      ],
      cliTitles: [
        'Ansible · wyłącznie sprawdzanie składni lub licencjonowane laboratorium',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'CI raportuje sukces, lecz brak liczby obiektów. Symulowane podsumowanie pokazuje skipped=2.',
          causes: [
            'Zabezpieczenie laboratoryjne zablokowało wykonanie. Sprawdź status zadań i celowanie inwentarza bez wypisywania poświadczeń.'
          ],
          resolution: [
            'Przygotuj jednorazową grupę i sprawdź składnię. Pozostaw zmienną środowiskową nieustawioną. Przewidź oba pominięte zadania.',
            'Przeanalizuj syntetyczną liczbę 12 względem oczekiwanych 14. Sprawdź VDOM i zakres uprawnień przed wnioskowaniem o usunięciu.',
            'Oczekiwany dowód (symulacja) · Gdy zależności są obecne, playbook parsuje się poprawnie. Przy nieustawionym FG_LAB odczyt i zliczanie są pomijane. Pominięte zadanie nie dostarcza żadnych dowodów inwentaryzacji.',
            'Usuń jednorazowy inwentarz i unieważnij testowy token. Zachowaj wyłącznie zanonimizowaną liczbę obiektów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wyłączać gather_facts?',
          a: 'Jest to połączenie HTTPAPI z urządzeniem sieciowym. Standardowe rozpoznawanie hosta jest zbędne i może zakończyć się błędem przed zabezpieczonym zadaniem.'
        },
        {
          q: 'Co jeśli certyfikat nie jest zaufany?',
          a: 'Popraw łańcuch zaufania i nazwę hosta na kontrolerze. Wyłączenie walidacji podważa poufność tokena.'
        },
        {
          q: 'Co dowodzi idempotentności dla przyszłego zadania zapisującego?',
          a: 'Uruchom dwukrotnie względem jednorazowej znanej linii bazowej i wymagaj pustego drugiego diffu, łącznie ze stabilnymi mapowaniami obiektów.'
        }
      ],
      labExercise: {
        title: 'Odczyt inwentarza adresów z jawną bramką Ansible',
        objectives: [
          'Ansible · wyłącznie sprawdzanie składni lub licencjonowane laboratorium · 30 min · Jednorazowy kontroler → grupa lab_fgt → root VDOM pod adresem 192.0.2.1 z zaufanym certyfikatem laboratoryjnym.',
          'CI raportuje sukces, lecz brak liczby obiektów. Symulowane podsumowanie pokazuje skipped=2.',
          'Oczekiwany dowód (symulacja) · Gdy zależności są obecne, playbook parsuje się poprawnie. Przy nieustawionym FG_LAB odczyt i zliczanie są pomijane. Pominięte zadanie nie dostarcza żadnych dowodów inwentaryzacji.'
        ],
        steps: [
          'Przygotuj jednorazową grupę i sprawdź składnię. Pozostaw zmienną środowiskową nieustawioną. Przewidź oba pominięte zadania.',
          'Przeanalizuj syntetyczną liczbę 12 względem oczekiwanych 14. Sprawdź VDOM i zakres uprawnień przed wnioskowaniem o usunięciu.',
          'Usuń jednorazowy inwentarz i unieważnij testowy token. Zachowaj wyłącznie zanonimizowaną liczbę obiektów.'
        ]
      }
    }
  );

  // 30. ft-hcl
  reg(
    'ft-hcl',
    {
      title: 'Перевірка володіння адресами в Terraform перед впровадженням',
      overview: 'Визначте, яка система володіє об’єктом. Незалежний провайдер і FortiManager, що інсталюють той самий об’єкт, можуть нескінченно перезаписувати значення одне одного. Закріпіть перевірений провайдер через обмеження версій і зафіксований lock-файл перед операційним використанням.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · підтвердьте цільову збірку · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Не виконуйте apply або destroy. Зберігайте реальний стан (state) окремо. Після перевірки видаліть лише одноразову робочу копію.'
        }
      ],
      architectureDetails: [
        'Ізольований робочий каталог → схема провайдера → запропонована адреса в root 192.0.2.64/26. Для перевірки формату не потрібні ні backend, ні облікові дані пристрою.'
      ],
      cliTitles: [
        'Terraform · лише статичний перегляд',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Змодельований план пропонує створення, хоча LAB-NET уже існує в пакеті менеджера.',
          causes: [
            'Стан (state) не має прив’язки. З’ясуйте авторитетне володіння, VDOM і підтримуваний ідентифікатор імпорту перед будь-яким записом. Самі лише однакові імена не доводять еквівалентності.'
          ],
          resolution: [
            'Перевірте ізольований файл командою fmt. Проінспектуйте джерело провайдера та контрольні суми lock-файлу перед валідацією.',
            'На папері порівняйте бажаний /26 із керованим /25. Обчисліть виключену половину та визначте споживачів. Відхиляйте заміну, доки не вирішене володіння.',
            'Очікуваний доказ (змодельовано) · Перевірки формату та схеми не залежать від прийняття пристроєм. Ініціалізація потребує довіреного дзеркала провайдерів або доступу до реєстру.',
            'Не виконуйте apply або destroy. Зберігайте реальний стан (state) окремо. Після перевірки видаліть лише одноразову робочу копію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому команди validate недостатньо?',
          a: 'Вона виявляє дефекти схеми, але не може довести наявність об’єкта чи фактичну досяжність політики. Порівнюйте перевірений план із поточним авторитетним джерелом.'
        },
        {
          q: 'Що змінює вужчий префікс?',
          a: 'Перехід від 192.0.2.0/25 до .64/26 виключає адреси від .0 до .63. Об’єкт заборони (deny) може стати менш обмежувальним.'
        },
        {
          q: 'Як має бути захищений state-файл?',
          a: 'Обмежте доступ, шифруйте та блокуйте state і виключайте плани з приватними значеннями з публічних логів CI.'
        }
      ],
      labExercise: {
        title: 'Перевірка володіння адресами в Terraform перед впровадженням',
        objectives: [
          'Terraform · лише статичний перегляд · 30 хв · Ізольований робочий каталог → схема провайдера → запропонована адреса в root 192.0.2.64/26. Для перевірки формату не потрібні ні backend, ні облікові дані пристрою.',
          'Змодельований план пропонує створення, хоча LAB-NET уже існує в пакеті менеджера.',
          'Очікуваний доказ (змодельовано) · Перевірки формату та схеми не залежать від прийняття пристроєм. Ініціалізація потребує довіреного дзеркала провайдерів або доступу до реєстру.'
        ],
        steps: [
          'Перевірте ізольований файл командою fmt. Проінспектуйте джерело провайдера та контрольні суми lock-файлу перед валідацією.',
          'На папері порівняйте бажаний /26 із керованим /25. Обчисліть виключену половину та визначте споживачів. Відхиляйте заміну, доки не вирішене володіння.',
          'Не виконуйте apply або destroy. Зберігайте реальний стан (state) окремо. Після перевірки видаліть лише одноразову робочу копію.'
        ]
      }
    },
    {
      title: 'Przegląd własności adresów Terraform przed wdrożeniem',
      overview: 'Zdecyduj, który system jest właścicielem obiektu. Niezależny provider oraz FortiManager instalujący ten sam obiekt mogą w nieskończoność nadpisywać sobie nawzajem wartości. Przypnij zweryfikowanego providera poprzez ograniczenia wersji i zatwierdzony plik lock przed użyciem operacyjnym.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · potwierdź docelową kompilację · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Nie uruchamiaj apply ani destroy. Przechowuj rzeczywisty stan (state) osobno. Po przeglądzie usuń wyłącznie jednorazową kopię roboczą.'
        }
      ],
      architectureDetails: [
        'Izolowany katalog roboczy → schemat providera → proponowany adres w root 192.0.2.64/26. Do przeglądu formatu nie są wymagane backend ani poświadczenia urządzenia.'
      ],
      cliTitles: [
        'Terraform · wyłącznie statyczny przegląd',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Symulowany plan proponuje utworzenie, mimo że LAB-NET już istnieje w pakiecie menedżera.',
          causes: [
            'Stan (state) nie ma powiązania. Rozstrzygnij autorytatywną własność, VDOM i obsługiwany identyfikator importu przed jakimkolwiek zapisem. Same pasujące nazwy nie dowodzą równoważności.'
          ],
          resolution: [
            'Sprawdź izolowany plik poleceniem fmt. Zweryfikuj źródło providera oraz sumy kontrolne pliku lock przed walidacją.',
            'Na papierze porównaj docelowy /26 z zarządzanym /25. Wylicz wykluczoną połowę i wskaż konsumentów. Odrzuć podmianę do czasu rozstrzygnięcia własności.',
            'Oczekiwany dowód (symulacja) · Sprawdzenia formatu i schematu są niezależne od akceptacji urządzenia. Inicjalizacja wymaga zaufanego lustra providerów lub dostępu do rejestru.',
            'Nie uruchamiaj apply ani destroy. Przechowuj rzeczywisty stan (state) osobno. Po przeglądzie usuń wyłącznie jednorazową kopię roboczą.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego samo validate jest niewystarczające?',
          a: 'Może wykryć błędy schematu, ale nie udowodni dostępności obiektu ani efektywnej osiągalności polityki. Porównaj zweryfikowany plan z bieżącym źródłem autorytatywnym.'
        },
        {
          q: 'Co zmienia węższy prefiks?',
          a: 'Przejście z 192.0.2.0/25 na .64/26 wyklucza adresy od .0 do .63. Obiekt blokujący (deny) może stać się mniej restrykcyjny.'
        },
        {
          q: 'Jak należy chronić stan (state)?',
          a: 'Ogranicz dostęp, szyfruj i blokuj state oraz wykluczaj plany zawierające prywatne wartości z publicznych logów CI.'
        }
      ],
      labExercise: {
        title: 'Przegląd własności adresów Terraform przed wdrożeniem',
        objectives: [
          'Terraform · wyłącznie statyczny przegląd · 30 min · Izolowany katalog roboczy → schemat providera → proponowany adres w root 192.0.2.64/26. Do przeglądu formatu nie są wymagane backend ani poświadczenia urządzenia.',
          'Symulowany plan proponuje utworzenie, mimo że LAB-NET już istnieje w pakiecie menedżera.',
          'Oczekiwany dowód (symulacja) · Sprawdzenia formatu i schematu są niezależne od akceptacji urządzenia. Inicjalizacja wymaga zaufanego lustra providerów lub dostępu do rejestru.'
        ],
        steps: [
          'Sprawdź izolowany plik poleceniem fmt. Zweryfikuj źródło providera oraz sumy kontrolne pliku lock przed walidacją.',
          'Na papierze porównaj docelowy /26 z zarządzanym /25. Wylicz wykluczoną połowę i wskaż konsumentów. Odrzuć podmianę do czasu rozstrzygnięcia własności.',
          'Nie uruchamiaj apply ani destroy. Przechowuj rzeczywisty stan (state) osobno. Po przeglądzie usuń wyłącznie jednorazową kopię roboczą.'
        ]
      }
    }
  );

  // 31. ft-fabric
  reg(
    'ft-fabric',
    {
      title: 'Стримування дубльованих дій Security Fabric',
      overview: 'Довірчі відносини Fabric дозволяють пристроям обмінюватися контекстом. Розрізняйте спільні налаштування та локальне виконання подій. Знахідка рейтингу безпеки (security rating) є сигналом для перевірки на відповідність бізнес-вимогам перед зміною продакшена.',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Вимкніть тестові сповіщення та відновіть попереднє володіння. Звірте всі події перед закриттям інциденту.'
        }
      ],
      architectureDetails: [
        'Root 192.0.2.1 ↔ авторизований downstream .2 → колектор сповіщень .12. У цій репетиції не виконуються жодні автоматичні дії виправлення.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ'
      ],
      troubleshooting: [
        {
          symptom: 'Оператори бачать три повідомлення для одного флапу. Існує лише одна початкова подія на пристрої.',
          causes: [
            'Порівняйте тригери на downstream і центральному вузлі, а також повторні спроби доставки. Самого лише збігу часу недостатньо для визначення дублікатів.'
          ],
          resolution: [
            'Перевірте авторизовані серійні номери та налаштування синхронізації. Накресліть кожен тригер і призначення.',
            'Проженіть журнал подій на папері з обмеженим вікном дедуплікації. Додайте інший серійний номер і доведіть, що сповіщення зберігається.',
            'Очікуваний доказ (змодельовано) · Один закріплений тікет на пристрій і ID події. Окремий пристрій із тим самим номером події все одно відкриває окремий запис.',
            'Вимкніть тестові сповіщення та відновіть попереднє володіння. Звірте всі події перед закриттям інциденту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому варто перевірити fabric-sync перед локальною правкою?',
          a: 'Синхронізовані налаштування можуть вплинути на інших учасників. Перевірте авторитетну область дії та попередньо оцініть вплив на downstream-вузли.'
        },
        {
          q: 'Чи може вищий рейтинг безпеки довести доступність?',
          a: 'Ні. Повторіть тести сервісів, заборон і керування, бо зміна посилення безпеки може прибрати необхідну залежність.'
        },
        {
          q: 'Яка безпечна реакція на втрачені підтвердження тікетів?',
          a: 'Виконайте запит за стабільним ідентифікатором події перед повтором. Обмежте кількість повторів і тримайте ручну чергу для недоставлених сповіщень.'
        }
      ],
      labExercise: {
        title: 'Стримування дубльованих дій Security Fabric',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 30 хв · Root 192.0.2.1 ↔ авторизований downstream .2 → колектор сповіщень .12. У цій репетиції не виконуються жодні автоматичні дії виправлення.',
          'Оператори бачать три повідомлення для одного флапу. Існує лише одна початкова подія на пристрої.',
          'Очікуваний доказ (змодельовано) · Один закріплений тікет на пристрій і ID події. Окремий пристрій із тим самим номером події все одно відкриває окремий запис.'
        ],
        steps: [
          'Перевірте авторизовані серійні номери та налаштування синхронізації. Накресліть кожен тригер і призначення.',
          'Проженіть журнал подій на папері з обмеженим вікном дедуплікації. Додайте інший серійний номер і доведіть, що сповіщення зберігається.',
          'Вимкніть тестові сповіщення та відновіть попереднє володіння. Звірте всі події перед закриттям інциденту.'
        ]
      }
    },
    {
      title: 'Ograniczanie zduplikowanych akcji Security Fabric',
      overview: 'Relacja zaufania Fabric pozwala urządzeniom współdzielić kontekst. Odróżniaj ustawienia współdzielone od lokalnego wykonywania zdarzeń. Wynik oceny bezpieczeństwa (security rating) jest wskazówką do zweryfikowania względem wymagań biznesowych przed wprowadzeniem zmian w produkcji.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6 · 7.6.4 · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Wyłącz testowe powiadomienia i przywróć poprzednią własność. Uzgodnij wszystkie zdarzenia przed zamknięciem incydentu.'
        }
      ],
      architectureDetails: [
        'Root 192.0.2.1 ↔ autoryzowany downstream .2 → kolektor powiadomień .12. W tej próbie nie są wykonywane żadne akcje naprawcze.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód'
      ],
      troubleshooting: [
        {
          symptom: 'Operatorzy widzą trzy komunikaty dla jednego wahnięcia łącza. Istnieje wyłącznie jedno pierwotne zdarzenie na urządzeniu.',
          causes: [
            'Porównaj wyzwalacze downstream i centralne oraz ponawianie dostarczania. Sama zbieżność czasu nie wystarcza do identyfikacji duplikatów.'
          ],
          resolution: [
            'Przejrzyj autoryzowane numery seryjne i ustawienia synchronizacji. Rozrysuj każdy wyzwalacz i cel.',
            'Odtwórz rejestr na papierze z ograniczonym oknem deduplikacji. Wprowadź inny numer seryjny i udowodnij, że alert przetrwa.',
            'Oczekiwany dowód (symulacja) · Jedno przypisane zgłoszenie na urządzenie i ID zdarzenia. Osobne urządzenie z tym samym numerem zdarzenia nadal otwiera odrębny rekord.',
            'Wyłącz testowe powiadomienia i przywróć poprzednią własność. Uzgodnij wszystkie zdarzenia przed zamknięciem incydentu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego sprawdzić fabric-sync przed lokalną edycją?',
          a: 'Zsynchronizowane ustawienia mogą wpłynąć na pozostałych członków. Sprawdź zakres autorytatywny i podejrzyj wpływ na węzły downstream.'
        },
        {
          q: 'Czy wyższy wynik security rating dowodzi dostępności?',
          a: 'Nie. Powtórz testy usług, blokad i zarządzania, ponieważ zmiana utwardzająca może usunąć wymaganą zależność.'
        },
        {
          q: 'Jaka jest bezpieczna reakcja na utracone potwierdzenia zgłoszeń?',
          a: 'Odpytaj według stabilnego identyfikatora zdarzenia przed ponowieniem. Ogranicz ponawianie i utrzymuj kolejkę ręczną dla niedostarczonych powiadomień.'
        }
      ],
      labExercise: {
        title: 'Ograniczanie zduplikowanych akcji Security Fabric',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 30 min · Root 192.0.2.1 ↔ autoryzowany downstream .2 → kolektor powiadomień .12. W tej próbie nie są wykonywane żadne akcje naprawcze.',
          'Operatorzy widzą trzy komunikaty dla jednego wahnięcia łącza. Istnieje wyłącznie jedno pierwotne zdarzenie na urządzeniu.',
          'Oczekiwany dowód (symulacja) · Jedno przypisane zgłoszenie na urządzenie i ID zdarzenia. Osobne urządzenie z tym samym numerem zdarzenia nadal otwiera odrębny rekord.'
        ],
        steps: [
          'Przejrzyj autoryzowane numery seryjne i ustawienia synchronizacji. Rozrysuj każdy wyzwalacz i cel.',
          'Odtwórz rejestr na papierze z ograniczonym oknem deduplikacji. Wprowadź inny numer seryjny i udowodnij, że alert przetrwa.',
          'Wyłącz testowe powiadomienia i przywróć poprzednią własność. Uzgodnij wszystkie zdarzenia przed zamknięciem incydentu.'
        ]
      }
    }
  );

  // 32. ft-r-order
  reg(
    'ft-r-order',
    {
      title: 'Сегментація за першим збігом • Пошук затіненого винятку',
      overview: 'У режимі на основі профілів (profile-based) послідовно порівнюються вхідний інтерфейс, маршрутизований вихідний інтерфейс, адреси, ідентичність, розклад і сервіс. Policy ID залишаються незмінними при перестановці правил. Дія першого збігу визначає обробку. Незбіжний транзит потрапляє під неявну заборону (implicit deny).',
      keyConcepts: [
        {
          term: 'Обсяг · 2026-12-16',
          detail: 'FortiOS 7.6.0 · лабораторія FortiGate · Лише для ізольованої практики. Використовуйте ліцензовані образи або одноразовий тенант. Перевірте підтримку релізу та збережіть базовий стан перед змінами.'
        },
        {
          term: 'Ризик змін та відновлення',
          detail: 'Відновіть лабораторний знімок. Перевірте нові сесії за початковою матрицею перед повтором.'
        },
        {
          term: 'Додаткове практичне розширення · закладіть ще 60–120 хв',
          detail: 'Використовуйте окрему адресацію побудови та передумови. Тримайте всі мережі ізольованими. Збережіть конфігурацію, придатну до відновлення, та незалежний шлях керування. Без обладнання виконайте основну вправу й позначте фізичне тестування як очікуюче.'
        }
      ],
      architectureDetails: [
        'Офіс VLAN10 10.1.0.5 → FortiGate → Застосунки VLAN20 10.2.0.8:443',
        'Спроєктуйте матрицю дозволів між VLAN для ERP, принтерів та адміністрування. Покажіть, як завершується дія аварійного винятку та як довести ізоляцію виробничої лінії.',
        'Нарахуйте по одному балу за межі довіри, шляхи пересилання й повернення, локалізацію відмов та вимірюваний критерій відкату.'
      ],
      cliTitles: [
        'Змодельована вправа · перевірка офлайн',
        'План перевірки · змодельований доказ',
        'Діаграми рішень для пакетів · порівняння трьох маршрутів через той самий пристрій',
        'Незалежна побудова на пристрої · лише лабораторія',
        'Приймання та відновлення · не виконано'
      ],
      troubleshooting: [
        {
          symptom: 'Змодельовано • Виняток безпеки має нуль спрацювань, хоча Tester може досягати ERP. Журнали показують policyid=41.',
          causes: [
            'Розкрийте членство у вкладених групах і порівняйте фактичний порядок правил, а не числові ID. Визначте, чи пізніше правило повністю затінене, чи перетинається лише за частиною сервісів.'
          ],
          resolution: [
            'Використовуйте ізольованих клієнтів Linux .5 та .6 із тестовим сервісом TLS. Передбачте обидва результати. Переставте виняток вище, потім замініть широкий дозвіл у моделі на затверджених клієнтів і порти. Протестуйте заборонений порт і дозволеного клієнта. Задокументуйте власників і дати перегляду.',
            'Очікуваний доказ (змодельовано) · До виправлення policyid=41 action=accept. Переміщення 12 перед 41 забороняє нове TLS-з’єднання від Tester. Інші затверджені клієнти й далі підключаються.',
            'Відновіть лабораторний знімок. Перевірте нові сесії за початковою матрицею перед повтором.'
          ]
        },
        {
          symptom: 'Новий клієнт також заблокований. У журналі policyid=0.',
          causes: [
            'У новій групі клієнтів пропущено .6. Перевірте фактично розкритих учасників та інтерфейси політики.'
          ],
          resolution: [
            'Додайте лише затверджений хост і повторіть як позитивний, так і негативний тести.',
            'До виправлення policyid=41 action=accept. Переміщення 12 перед 41 забороняє нове TLS-з’єднання від Tester. Інші затверджені клієнти й далі підключаються.',
            'Відновіть лабораторний знімок. Перевірте нові сесії за початковою матрицею перед повтором.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли правило є надлишковим?',
          a: 'Його видалення має зберігати необхідну поведінку, включно з журналюванням, інспекцією та NAT. Самі лише однакові призначення мало що доводять.'
        },
        {
          q: 'Навіщо залишати явну заборону (explicit deny)?',
          a: 'Вона може документувати межу довіри та надавати цільові журнали. Неявна заборона (implicit deny) залишається резервом для незбіжного трафіку.'
        },
        {
          q: 'Чи можуть нульові спрацювання виправдати видалення правила?',
          a: 'Перевірте скидання лічильників, періодичні завдання, резервні шляхи та погодження власника перед пропозицією виведення з експлуатації.'
        },
        {
          q: 'Чи буде це правило інспектувати хости в межах одного комутованого VLAN?',
          a: 'Звичайне пересилання в межах однієї підмережі залишається на Layer 2. Маршрутизуйте між сегментами або застосовуйте контроль ближче до кінцевих точок.'
        }
      ],
      labExercise: {
        title: 'Сегментація за першим збігом • Пошук затіненого винятку',
        objectives: [
          'Змодельована вправа · перевірка офлайн · 45 хв · Офіс VLAN10 10.1.0.5 → FortiGate → Застосунки VLAN20 10.2.0.8:443',
          'Змодельовано • Виняток безпеки має нуль спрацювань, хоча Tester може досягати ERP. Журнали показують policyid=41.',
          'Очікуваний доказ (змодельовано) · До виправлення policyid=41 action=accept. Переміщення 12 перед 41 забороняє нове TLS-з’єднання від Tester. Інші затверджені клієнти й далі підключаються.'
        ],
        steps: [
          'Використовуйте ізольованих клієнтів Linux .5 та .6 із тестовим сервісом TLS. Передбачте обидва результати. Переставте виняток вище, потім замініть широкий дозвіл у моделі на затверджених клієнтів і порти. Протестуйте заборонений порт і дозволеного клієнта. Задокументуйте власників і дати перегляду.',
          'Позначте адреси, що використовуються для маршрутизації та політики на кожному переході. Трансльована адреса змінює вибір маршруту перед виходом. У режимі Central NAT відокремлюйте запис DNAT від дозволу міжмережевого екрана та переглядайте Central SNAT незалежно.',
          'Це діаграми рішень. Вони не враховують паралельні апаратні шляхи, внутрішні механізми встановлення сесій і вердикти інспекції вмісту, які потребують наступних пакетів. Зіставте встановлену сесію з новою та задокументуйте очікувану неявну заборону, коли не збігається жодне транзитне правило. Видаліть робочий лист після фіксації порівняння.',
          'Відновіть лабораторний знімок. Перевірте нові сесії за початковою матрицею перед повтором.'
        ]
      }
    },
    {
      title: 'Segmentacja według pierwszego dopasowania • Odnajdywanie przesłoniętego wyjątku',
      overview: 'W trybie opartym na profilach (profile-based) porównuje się kolejno wejście, trasowane wyjście, adresy, tożsamość, harmonogram i usługę. Identyfikatory polityk (Policy ID) pozostają stabilne po zmianie kolejności. Pierwsza pasująca akcja decyduje o obsłudze. Niedopasowany tranzyt trafia do niejawnej blokady (implicit deny).',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'FortiOS 7.6.0 · laboratorium FortiGate · Wyłącznie do izolowanych ćwiczeń. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianami.'
        },
        {
          term: 'Ryzyko zmiany i przywracanie',
          detail: 'Przywróć migawkę laboratoryjną. Sprawdź nowe sesje względem pierwotnej macierzy przed powtórzeniem.'
        },
        {
          term: 'Opcjonalne rozszerzenie praktyczne · zarezerwuj dodatkowe 60–120 min',
          detail: 'Użyj osobnej adresacji budowy oraz wymagań wstępnych. Utrzymuj wszystkie sieci odizolowane. Zapisz konfigurację możliwą do odtworzenia oraz niezależną ścieżkę zarządzania. Bez sprzętu wykonaj ćwiczenie podstawowe i oznacz testy fizyczne jako oczekujące.'
        }
      ],
      architectureDetails: [
        'Biuro VLAN10 10.1.0.5 → FortiGate → Aplikacje VLAN20 10.2.0.8:443',
        'Zaprojektuj macierz zezwoleń między VLAN-ami dla ERP, drukarek i administracji. Pokaż, jak wygasa wyjątek awaryjny i jak udowodnić izolację linii produkcyjnej.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki przekazywania i powrotu, ograniczanie skutków awarii oraz mierzalny próg wycofania.'
      ],
      cliTitles: [
        'Ćwiczenie symulowane · przegląd offline',
        'Plan weryfikacji · symulowany dowód',
        'Diagramy decyzji dla pakietów · porównanie trzech tras przez to samo urządzenie',
        'Niezależna budowa na urządzeniu · wyłącznie laboratorium',
        'Akceptacja i odzyskiwanie · niewykonane'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja • Wyjątek bezpieczeństwa ma zero trafień, mimo że Tester może połączyć się z ERP. Logi wskazują policyid=41.',
          causes: [
            'Rozwiń przynależność do grup zagnieżdżonych i porównaj rzeczywistą kolejność, a nie numeryczne ID. Ustal, czy późniejsza reguła jest całkowicie przesłonięta, czy pokrywa się tylko dla części usług.'
          ],
          resolution: [
            'Użyj izolowanych klientów Linux .5 oraz .6 z testową usługą TLS. Przewidź oba wyniki. Przesuń wyjątek wyżej, a następnie zastąp szerokie zezwolenie w modelu zatwierdzonymi klientami i portami. Przetestuj zablokowany port oraz dozwolonego klienta. Udokumentuj właścicieli i daty przeglądów.',
            'Oczekiwany dowód (symulacja) · Przed poprawką policyid=41 action=accept. Przesunięcie 12 przed 41 blokuje nowe połączenie TLS od Testera. Pozostali zatwierdzeni klienci nadal się łączą.',
            'Przywróć migawkę laboratoryjną. Sprawdź nowe sesje względem pierwotnej macierzy przed powtórzeniem.'
          ]
        },
        {
          symptom: 'Nowy klient również zablokowany. Log policyid=0.',
          causes: [
            'Zastępcza grupa klientów pominęła .6. Sprawdź rzeczywiście rozwiązanych członków oraz interfejsy polityki.'
          ],
          resolution: [
            'Dodaj wyłącznie zatwierdzony host i powtórz zarówno testy pozytywne, jak i negatywne.',
            'Przed poprawką policyid=41 action=accept. Przesunięcie 12 przed 41 blokuje nowe połączenie TLS od Testera. Pozostali zatwierdzeni klienci nadal się łączą.',
            'Przywróć migawkę laboratoryjną. Sprawdź nowe sesje względem pierwotnej macierzy przed powtórzeniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy reguła jest nadmiarowa?',
          a: 'Jej usunięcie musi zachować wymagane zachowanie, w tym logowanie, inspekcję i NAT. Same identyczne cele niewiele dowodzą.'
        },
        {
          q: 'Dlaczego utrzymywać jawne deny?',
          a: 'Może dokumentować granicę i dostarczać ukierunkowane logi. Niejawne deny pozostaje mechanizmem awaryjnym dla niedopasowanego ruchu.'
        },
        {
          q: 'Czy zero trafień uzasadnia usunięcie?',
          a: 'Sprawdź resety liczników, zadania okresowe, ścieżki awaryjne i akceptację właściciela przed zaproponowaniem wycofania.'
        },
        {
          q: 'Czy ta reguła inspekcjonowałaby hosty w jednym przełączanym VLAN-ie?',
          a: 'Zwykłe przekazywanie w tej samej podsieci pozostaje w Layer 2. Trasuj między segmentami lub egzekwuj kontrolę bliżej punktów końcowych.'
        }
      ],
      labExercise: {
        title: 'Segmentacja według pierwszego dopasowania • Odnajdywanie przesłoniętego wyjątku',
        objectives: [
          'Ćwiczenie symulowane · przegląd offline · 45 min · Biuro VLAN10 10.1.0.5 → FortiGate → Aplikacje VLAN20 10.2.0.8:443',
          'Symulacja • Wyjątek bezpieczeństwa ma zero trafień, mimo że Tester może połączyć się z ERP. Logi wskazują policyid=41.',
          'Oczekiwany dowód (symulacja) · Przed poprawką policyid=41 action=accept. Przesunięcie 12 przed 41 blokuje nowe połączenie TLS od Testera. Pozostali zatwierdzeni klienci nadal się łączą.'
        ],
        steps: [
          'Użyj izolowanych klientów Linux .5 oraz .6 z testową usługą TLS. Przewidź oba wyniki. Przesuń wyjątek wyżej, a następnie zastąp szerokie zezwolenie w modelu zatwierdzonymi klientami i portami. Przetestuj zablokowany port oraz dozwolonego klienta. Udokumentuj właścicieli i daty przeglądów.',
          'Zaznacz adresy używane do routingu i polityki na każdym skoku. Przetłumaczony adres zmienia wybór trasy przed wyjściem. W Central NAT oddziel wpis DNAT od zezwolenia zapory i przejrzyj Central SNAT niezależnie.',
          'Są to diagramy decyzyjne. Pomijają równoległe ścieżki sprzętowe, wewnętrzne mechanizmy zestawiania sesji oraz werdykty treści wymagające późniejszych pakietów. Zestaw ustanowioną sesję z nową i udokumentuj oczekiwaną niejawną odmowę, gdy żadna reguła tranzytowa nie pasuje. Zniszcz arkusz po zapisaniu porównania.',
          'Przywróć migawkę laboratoryjną. Sprawdź nowe sesje względem pierwotnej macierzy przed powtórzeniem.'
        ]
      }
    }
  );
})();
