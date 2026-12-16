// Localized Phase 3 deep topics for Aruba (4) and Fortinet (2) in Ukrainian (uk) and Polish (pl).
// CLI bodies, config stanzas, protocol names, and industry acronyms remain strictly in English.
(() => {
  const root = (window.LEARNING_I18N ??= {});
  const ensureVendorTopics = (lang, vendorId) => {
    const l = (root[lang] ??= { vendors: {} });
    const v = (l.vendors ??= {});
    const vd = (v[vendorId] ??= { categories: {}, subcategories: {}, topics: {} });
    return (vd.topics ??= {});
  };

  const reg = (vendorId, id, uk, pl) => {
    ensureVendorTopics('uk', vendorId)[id] = uk;
    ensureVendorTopics('pl', vendorId)[id] = pl;
  };

  // =========================================================================
  // ARUBA 1: aruba-central-groups-templates
  // =========================================================================
  reg(
    'aruba',
    'aruba-central-groups-templates',
    {
      title: 'Aruba Central: групи конфігурації, змінні шаблонів і відповідність прошивок',
      overview: 'Aruba Central розділяє мережеві наміри на рівні парку та параметри окремих пристроїв через UI Groups (керовані сценарії для AP, Gateways і AOS-CX) та Template Groups (CLI-шаблони зі змінними `%variable%` і файлами JSON/CSV для кожного серійного номера). Розуміння успадкування груп, локальних перевизначень (overrides), базових рівнів прошивок (firmware compliance) і перевірки змінних через API запобігає масовим збоям під час розгортань.',
      keyConcepts: [
        { term: 'UI Groups проти Template Groups', detail: 'UI Groups надають структуроване налаштування через GUI/API з автоматичною перевіркою синтаксису та MultiEdit для AOS-CX. Template Groups передають сирий CLI-текст зі значеннями `%variable%` — ідеально для brownfield або складних шаблонів, але одна синтаксична помилка блокує застосування.' },
        { term: 'Перевизначення на рівні групи та пристрою', detail: 'У UI Groups локальні перевизначення пристрою (статичний IP, hostname, порти) мають пріоритет над груповими налаштуваннями. Неконтрольовані перевизначення створюють прихований дрейф конфігурації.' },
        { term: 'Файл змінних (CSV / JSON) і умовна логіка', detail: 'Template Groups підтримують умови `%if% / %else% / %endif%` за `_sys_serial`, `_sys_lan_mac` або власними ключами (`%uplink_vlan%`, `%site_id%`). Відсутні змінні залишають пристрій у стані "Configuration Error" або "Not in Sync".' },
        { term: 'Firmware Compliance і вікна оновлення', detail: 'Політики відповідності прошивок фіксують точні версії для кожного типу пристроїв (AP, CX Switch, Gateway) та вікна обслуговування. Пристрої, додані поза вікном, очікують наступного запланованого інтервалу.' }
      ],
      architectureDetails: [
        'Найкраща практика групування: розділяйте UI Groups для AP/Gateway за профілем RF/форвардингу (`CAMPUS-AOS10-TUNNELED`, `BRANCH-BRIDGE`), а комутатори AOS-CX — за роллю (`CX-ACCESS-TEMPLATE`, `CX-CORE-UI`), замість створення окремої групи на кожну будівлю.',
        'Конвеєр застосування конфігурації: Central формує намір групи + змінні пристрою -> надсилає дельту через HTTPS/WebSocket -> AOS-CX валідує її проти схеми OVSDB. Якщо OVSDB відхиляє хоча б один рядок у Template Group, уся транзакція відкочується до останнього валідного checkpoint.',
        'Перед перенесенням робочого комутатора в Template Group експортуйте його running config, параметризуйте унікальні значення (`%mgmt_ip%`, `%ntp_server%`), спершу завантажте CSV/JSON зі змінними та перевірте на одному канарейковому (canary) серійному номері в тестовій групі.'
      ],
      cliTitles: [
        'Фрагмент Template Group для AOS-CX з умовними змінними',
        'Перевірка синхронізації Central, статусу шаблону та змінних через API/CLI'
      ],
      expected: 'Імітація перевірки: `show aruba-central` показує `Central admin state: Enabled`, `Connection status: Connected` та `Configuration status: In Sync`. Central API повертає HTTP 200 з усіма заповненими ключами `%variable%` без синтаксичних помилок.',
      troubleshooting: [
        {
          symptom: 'Комутатор AOS-CX показує "Configuration Error" в Aruba Central після редагування Template Group і перестає отримувати оновлення.',
          causes: [
            'Додана CLI-команда не підтримується апаратною моделлю або версією прошивки (наприклад, команда VSX для VSF-комутатора 6200F).',
            'Змінна `%variable%` із шаблону відсутня або порожня у JSON/CSV-файлі пристрою.',
            'OVSDB відхилив залежність інтерфейсу/VLAN через те, що батьківський VLAN не був оголошений перед SVI.'
          ],
          resolution: [
            'Перегляньте точний рядок з помилкою в Aruba Central -> Devices -> Config Status -> Audit Logs / Error Details.',
            'Перевірте `show aruba-central` на консолі комутатора та порівняйте з `show running-config`.',
            'Виправте відсутню змінну або загорніть специфічні для моделі блоки в умови `%if%`, після чого перевірте на одному тестовому комутаторі.'
          ]
        },
        {
          symptom: 'Нові AP несподівано оновлюють прошивку в робочі години.',
          causes: [
            'Цільова група має активну політику Firmware Compliance без обмеженого вікна обслуговування або AP потрапила в групу за замовчуванням з автооновленням.'
          ],
          resolution: [
            'Налаштуйте чіткі вікна обслуговування в політиці Firmware Compliance та попередньо приймайте нові пристрої у staging-групі.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Коли варто обрати Aruba Central Template Group замість UI Group для комутаторів AOS-CX?', a: 'Обирайте UI Groups (з MultiEdit), коли потрібна керована валідація, візуальне керування портами/VLAN та менший ризик синтаксичних помилок. Template Groups доцільні при міграції існуючих CLI-стандартів, складній умовній логіці (`%if%`) або масовому автоматизованому розгортанні через CSV/JSON.' },
        { q: 'Що станеться, якщо шаблон Aruba Central містить один невалідний CLI-рядок для певної моделі AOS-CX?', a: 'AOS-CX валідує згенерований шаблон транзакційно через OVSDB. Якщо будь-який рядок не проходить перевірку, комутатор відхиляє весь коміт, зберігає попередню робочу конфігурацію та звітує "Configuration Error" у Central.' },
        { q: 'Як уникнути простою під час переміщення пристрою між групами в Aruba Central?', a: 'Спочатку узгодьте рівні Firmware Compliance між вихідною та цільовою групами, перевірте локальні перевизначення, завчасно завантажте всі ключі `%variable%` і протестуйте перенесення на одному канарейковому пристрої з резервним консольним доступом.' }
      ],
      labExercise: {
        title: 'Лабораторна робота: Параметризація шаблону AOS-CX і перевірка змінних',
        objectives: [
          'Перетворити статичну конфігурацію комутатора доступу AOS-CX у шаблон Aruba Central із плейсхолдерами `%variable%` та умовами VSF.',
          'Перевірити статус синхронізації та відкат через `show aruba-central` і checkpoints OVSDB.'
        ],
        steps: [
          'Експортуйте базову конфігурацію AOS-CX 6200/6300 та визначте унікальні для майданчика параметри (hostname, mgmt IP/маска, шлюз, NTP, VSF).',
          'Створіть тестову Template Group у Central, завантажте JSON/CSV-файл змінних для одного серійного номера й переконайтеся у відсутності пропущених ключів.',
          'Навмисно видаліть одну змінну для тестового пристрою, щоб зафіксувати транзакційну відмову OVSDB та збереження попередньої робочої конфігурації.'
        ]
      }
    },
    {
      title: 'Aruba Central: grupy konfiguracji, szablony zmiennych i zgodność firmware',
      overview: 'Aruba Central rozdziela intencję sieciową dla całej floty od parametrów pojedynczych urządzeń za pomocą UI Groups (prowadzone konfiguracje dla AP, Gateways i AOS-CX) oraz Template Groups (szablony CLI ze zmiennymi `%variable%` i plikami JSON/CSV na numer seryjny). Opanowanie dziedziczenia grup, lokalnych nadpisań (overrides), polityk firmware compliance i walidacji zmiennych przez API zapobiega masowym awariom podczas wdrożeń.',
      keyConcepts: [
        { term: 'UI Groups vs Template Groups', detail: 'UI Groups zapewniają ustrukturyzowaną konfigurację GUI/API z automatyczną walidacją składni i MultiEdit dla AOS-CX. Template Groups wysyłają surowy tekst CLI ze zmiennymi `%variable%` — idealne dla środowisk brownfield, ale pojedynczy błąd składni blokuje wdrożenie.' },
        { term: 'Nadpisania na poziomie grupy i urządzenia', detail: 'W UI Groups lokalne nadpisania urządzenia (statyczny IP, hostname, porty) mają pierwszeństwo przed ustawieniami grupy. Niekontrolowane nadpisania powodują ukryty dryf konfiguracji.' },
        { term: 'Plik zmiennych (CSV / JSON) i logika warunkowa', detail: 'Template Groups obsługują warunki `%if% / %else% / %endif%` oparte na `_sys_serial`, `_sys_lan_mac` lub własnych kluczach (`%uplink_vlan%`, `%site_id%`). Brakujące zmienne pozostawiają urządzenie w stanie "Configuration Error" lub "Not in Sync".' },
        { term: 'Firmware Compliance i okna serwisowe', detail: 'Polityki zgodności oprogramowania przypisują dokładne wersje dla każdego typu urządzeń (AP, CX Switch, Gateway) oraz okna utrzymaniowe. Urządzenia dodane poza oknem czekają na kolejny zaplanowany termin.' }
      ],
      architectureDetails: [
        'Dobra praktyka grupowania: rozdzielaj UI Groups dla AP/Gateway według roli RF/przekazywania (`CAMPUS-AOS10-TUNNELED`, `BRANCH-BRIDGE`), a przełączniki AOS-CX według funkcji (`CX-ACCESS-TEMPLATE`, `CX-CORE-UI`), zamiast tworzyć osobną grupę dla każdego budynku.',
        'Potok wdrażania konfiguracji: Central renderuje intencję grupy + zmienne urządzenia -> wysyła deltę przez HTTPS/WebSocket -> AOS-CX waliduje ją względem schematu OVSDB. Jeśli OVSDB odrzuci choć jedną linię w Template Group, cała transakcja zostaje wycofana do ostatniego sprawnego checkpointu.',
        'Przed przeniesieniem produkcyjnego przełącznika do Template Group wyeksportuj running config, sparametryzuj unikalne wartości (`%mgmt_ip%`, `%ntp_server%`), wgraj najpierw plik CSV/JSON ze zmiennymi i przetestuj na jednym urządzeniu kanarkowym w grupie testowej.'
      ],
      cliTitles: [
        'Fragment Template Group dla AOS-CX ze zmiennymi warunkowymi',
        'Weryfikacja synchronizacji Central, statusu szablonu i zmiennych przez API/CLI'
      ],
      expected: 'Symulowana weryfikacja: `show aruba-central` pokazuje `Central admin state: Enabled`, `Connection status: Connected` oraz `Configuration status: In Sync`. Central API zwraca HTTP 200 z kompletem kluczy `%variable%` i zerem błędów składni.',
      troubleshooting: [
        {
          symptom: 'Przełącznik AOS-CX zgłasza "Configuration Error" w Aruba Central po edycji Template Group i przestaje pobierać zmiany.',
          causes: [
            'Nowo dodane polecenie CLI nie jest obsługiwane przez dany model sprzętowy lub wersję firmware (np. komenda VSX na przełączniku VSF 6200F).',
            'Zmienna `%variable%` użyta w szablonie jest pusta lub brakuje jej w pliku JSON/CSV urządzenia.',
            'OVSDB odrzucił zależność interfejsu/VLAN, ponieważ nadrzędny VLAN nie został zadeklarowany przed SVI.'
          ],
          resolution: [
            'Sprawdź dokładną linię błędu w Aruba Central -> Devices -> Config Status -> Audit Logs / Error Details.',
            'Zweryfikuj `show aruba-central` na konsoli przełącznika i porównaj z `show running-config`.',
            'Uzupełnij brakującą zmienną lub obejmij bloki specyficzne dla modelu warunkami `%if%`, a następnie przetestuj na jednym przełączniku kanarkowym.'
          ]
        },
        {
          symptom: 'Nowo podłączone punkty dostępowe AP niespodziewanie aktualizują firmware w godzinach pracy.',
          causes: [
            'Docelowa grupa ma aktywną politykę Firmware Compliance bez ograniczonego okna serwisowego lub AP trafił do grupy domyślnej z autoaktualizacją.'
          ],
          resolution: [
            'Zdefiniuj jawne okna serwisowe w polityce Firmware Compliance i wstępnie przyjmuj nowe urządzenia w grupie stagingowej.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Kiedy wybrać Template Group w Aruba Central zamiast UI Group dla przełączników AOS-CX?', a: 'Wybierz UI Groups (z MultiEdit), gdy zależy Ci na walidacji w GUI, wizualnym zarządzaniu portami/VLAN i niższym ryzyku błędów składni. Template Groups sprawdzą się przy migracji istniejących standardów CLI, złożonej logice warunkowej (`%if%`) oraz masowym wdrażaniu z użyciem potoków CSV/JSON.' },
        { q: 'Co się stanie, jeśli szablon Aruba Central zawiera jedną nieprawidłową linię CLI dla konkretnego modelu AOS-CX?', a: 'AOS-CX waliduje wyrenderowany szablon transakcyjnie w OVSDB. Jeśli dowolna linia nie przejdzie walidacji, przełącznik odrzuca cały commit, zachowuje poprzednią działającą konfigurację i raportuje "Configuration Error" do Central.' },
        { q: 'Jak bezpiecznie przenieść urządzenie między grupami w Aruba Central bez wywołania awarii?', a: 'Najpierw wyrównaj polityki Firmware Compliance między grupą źródłową i docelową, przejrzyj lokalne nadpisania, uzupełnij wszystkie klucze `%variable%` w grupie docelowej i przetestuj migrację na jednym urządzeniu kanarkowym z dostępem konsolowym OOB.' }
      ],
      labExercise: {
        title: 'Laboratorium: Parametryzacja szablonu AOS-CX i walidacja zmiennych',
        objectives: [
          'Przekształcić statyczną konfigurację przełącznika dostępowego AOS-CX w szablon Aruba Central ze zmiennymi `%variable%` i logiką VSF.',
          'Zweryfikować status synchronizacji oraz wycofanie zmian za pomocą `show aruba-central` i checkpointów OVSDB.'
        ],
        steps: [
          'Wyeksportuj bazową konfigurację AOS-CX 6200/6300 i wskaż parametry specyficzne dla lokalizacji (hostname, IP/maska zarządzania, brama, NTP, VSF).',
          'Utwórz testową Template Group w Central, wgraj plik JSON/CSV zmiennych dla jednego numeru seryjnego i potwierdź brak brakujących kluczy.',
          'Celowo pomiń jedną zmienną dla urządzenia testowego, aby zaobserwować transakcyjne odrzucenie przez OVSDB i zachowanie dotychczasowej konfiguracji.'
        ]
      }
    }
  );

  // =========================================================================
  // ARUBA 2: aruba-clearpass-ha-onguard
  // =========================================================================
  reg(
    'aruba',
    'aruba-clearpass-ha-onguard',
    {
      title: 'ClearPass: реплікація HA Publisher/Subscriber та оцінка стану OnGuard',
      overview: 'ClearPass Policy Manager (CPPM) використовує кластерну архітектуру з одним Publisher і багатьма Subscribers, де зміни політик та Endpoint Repository реплікуються від Publisher до Subscribers, а RADIUS/TACACS+ горизонтально масштабуються на Subscribers. Поєднання кластера HA з ClearPass OnGuard забезпечує безперервну перевірку стану кінцевих точок (AV, шифрування диска, оновлення ОС, брандмауер) із примусовим карантином через RADIUS CoA.',
      keyConcepts: [
        { term: 'Реплікація Publisher проти Subscriber', detail: 'Publisher є єдиним вузлом читання-запису для політик, сервісів і конфігурації кластера. Subscribers отримують реплікацію БД через HTTPS/PostgreSQL (TCP 443/5432) і обслуговують живі запити RADIUS/TACACS+.' },
        { term: 'Промоушен Subscriber і ризик Split-Brain', detail: 'У разі відмови Publisher вузли Subscriber продовжують автентифікацію з локальної репліки БД, але редагування політик і запис Guest/OnGuard зупиняються, доки не буде підвищено Standby Publisher.' },
        { term: 'OnGuard Persistent проти Dissolvable Agent', detail: 'Persistent Agent працює у фоні, періодично перевіряє стан ОС через HTTPS/WebSocket (TCP 443/6658) і ініціює RADIUS CoA при порушенні вимог. Dissolvable Agent запускається одноразово через captive portal.' },
        { term: 'Posture Token і перепризначення через CoA', detail: 'OnGuard передає телеметрію в CPPM, оновлюючи `System Posture Token` (HEALTHY, QUARANTINE, UNKNOWN). При переході з HEALTHY у QUARANTINE CPPM надсилає RADIUS CoA (UDP 3799) на NAD/Gateway для зміни ролі.' }
      ],
      architectureDetails: [
        'Проєктування VIP і кластера: виділений VIP фронтує Subscribers для RADIUS/TACACS+, однак на кожному NAD варто явно вказувати Primary та Secondary Subscriber для детермінованого failover.',
        'Надійність реплікації критично залежить від низької затримки та суворої синхронізації NTP між Publisher і всіма Subscribers. Розбіжність часу >5 секунд порушує токени реплікації БД, Kerberos AD та сесії OnGuard.',
        'Потік OnGuard -> CPPM: клієнт проходить 802.1X -> NAD призначає початкову роль -> агент OnGuard звертається до VIP CPPM на TCP 443/6658 -> WebAuth-сервіс оцінює Posture Policy -> при невідповідності CPPM записує `QUARANTINE` і надсилає RADIUS CoA на комутатор/шлюз.'
      ],
      cliTitles: [
        'ClearPass CLI: перевірка реплікації кластера, NTP і сервісів',
        'Комутатор AOS-CX: примусова роль карантину CoA та перевірка Posture'
      ],
      expected: 'Імітація перевірки: `cluster status` показує Publisher і всі Subscribers у стані `Synced` із відхиленням NTP <10 ms. `show port-access clients` відображає `QUARANTINE_POSTURE` одразу після того, як OnGuard виявляє вимкнений брандмауер і CPPM надсилає RADIUS CoA ACK.',
      troubleshooting: [
        {
          symptom: 'ClearPass Subscriber показує "Out of Sync" або затримку реплікації після збою WAN чи оновлення сертифіката.',
          causes: [
            'Розбіжність NTP перевищила допустимий поріг між Publisher і Subscriber.',
            'HTTPS/DB-сертифікат реплікації протермінувався або змінився після заміни HTTPS-сертифіката Publisher без повторного встановлення довіри кластера.',
            'Міжмережевий екран заблокував порти PostgreSQL/реплікації між вузлами.'
          ],
          resolution: [
            'Виконайте `show ntp` та `cluster status` на Publisher і Subscriber.',
            'Перевірте двосторонню доступність кластерних портів (HTTPS 443, DB 5432, порти синхронізації).',
            'Якщо довіра порушена після заміни сертифіката, пересинхронізуйте або видаліть і повторно додайте Subscriber.'
          ]
        },
        {
          symptom: 'OnGuard позначає ноутбук як UNHEALTHY в Access Tracker, але користувач зберігає повний корпоративний доступ.',
          causes: [
            'RADIUS CoA (UDP 3799) заблокований між ClearPass і комутатором/шлюзом або на NAD відсутня команда `dyn-authorization`.',
            'NAD довіряє CoA лише від IP Publisher замість IP Subscriber, який фактично надсилає CoA.',
            'Профіль застосування повертає загальний `Accept` замість ролі/dACL `QUARANTINE`.'
          ],
          resolution: [
            'Перевірте `show radius dyn-authorization` на NAD та Access Tracker -> Output -> CoA status у CPPM.',
            'Переконайтеся, що IP кожного Subscriber додано з `dyn-authorization` та ідентичним спільним ключем на всіх NAD.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Що відбувається з живими автентифікаціями 802.1X, якщо ClearPass Publisher виходить з ладу?', a: 'Наявні Subscribers продовжують обробляти RADIUS/TACACS+ і застосовувати політики з локальної read-only репліки БД. Водночас адміністративні зміни, записи Guest/Onboard і оновлення Endpoint Repository призупиняються до відновлення Publisher або промоушену Standby Publisher.' },
        { q: 'Чому автоматичний failover Standby Publisher небезпечний без суворого кворуму або fencing?', a: 'Якщо WAN-розділення лише ізолювало Publisher, автоматичний промоушен створить split-brain із двома активними Publisher, що призведе до конфліктуючих записів у БД. Завжди потрібне позасмугове підтвердження або кворум.' },
        { q: 'Як ClearPass OnGuard переводить уже автентифікований пристрій у карантин при вимкненні антивірусу?', a: 'Persistent Agent фіксує зміну стану AV і надсилає оновлення в ClearPass через HTTPS/WebSocket. ClearPass змінює Posture Token на QUARANTINE та ініціює RADIUS CoA до NAD, переводячи сесію в карантинну роль або перезапускаючи порт.' }
      ],
      labExercise: {
        title: 'Лабораторна робота: Імітація карантину ClearPass CoA та перевірка реплікації',
        objectives: [
          'Перевірити стан реплікації Publisher/Subscriber та синхронізацію NTP.',
          'Спостерігати перехід через RADIUS CoA з HEALTHY у QUARANTINE на порту доступу AOS-CX.'
        ],
        steps: [
          'Виконайте `cluster status` і `show ntp` на лабораторній парі Publisher/Subscriber для підтвердження базової синхронізації.',
          'Автентифікуйте тестову робочу станцію з OnGuard Persistent Agent у роль `CORP_ROLE`.',
          'Вимкніть брандмауер тестового хоста або зімітуйте порушення posture, а потім перевірте журнали CoA в Access Tracker і `show port-access clients` на комутаторі.'
        ]
      }
    },
    {
      title: 'ClearPass: replikacja HA Publisher/Subscriber oraz ocena kondycji OnGuard',
      overview: 'ClearPass Policy Manager (CPPM) wykorzystuje architekturę klastrową z jednym węzłem Publisher i wieloma węzłami Subscriber, gdzie zmiany polityk i Endpoint Repository replikują się z Publisher do Subscribers, a ruch RADIUS/TACACS+ skaluje się poziomo na Subscribers. Połączenie klastra HA z ClearPass OnGuard zapewnia ciągłą ocenę stanu punktów końcowych (AV, szyfrowanie dysku, poprawki OS, zapora) z kwarantanną wymuszaną przez RADIUS CoA.',
      keyConcepts: [
        { term: 'Replikacja Publisher vs Subscriber', detail: 'Publisher jest jedynym węzłem zapisu i odczytu dla polityk, usług i konfiguracji klastra. Węzły Subscriber pobierają replikację bazy przez HTTPS/PostgreSQL (TCP 443/5432) i obsługują bieżące uwierzytelnianie RADIUS/TACACS+.' },
        { term: 'Awansowanie Subscriber i ryzyko Split-Brain', detail: 'W razie awarii Publisher węzły Subscriber nadal uwierzytelniają ruch z lokalnej repliki read-only, ale edycja polityk oraz zapisy Guest/OnGuard są wstrzymane do momentu powrotu Publisher lub awansowania Standby Publisher.' },
        { term: 'OnGuard Persistent vs Dissolvable Agent', detail: 'Persistent Agent działa w tle, okresowo raportuje stan systemu przez HTTPS/WebSocket (TCP 443/6658) i wyzwala RADIUS CoA przy spadku zgodności. Dissolvable Agent uruchamia się jednorazowo w portalu captive.' },
        { term: 'Posture Token i zmiana roli przez CoA', detail: 'OnGuard przekazuje telemetrię do CPPM, aktualizując `System Posture Token` (HEALTHY, QUARANTINE, UNKNOWN). Zmiana z HEALTHY na QUARANTINE powoduje wysłanie RADIUS CoA (UDP 3799) do NAD/Gateway.' }
      ],
      architectureDetails: [
        'Projektowanie klastra i VIP: dedykowany adres VIP obsługuje ruch RADIUS/TACACS+ przed węzłami Subscriber, lecz każdy NAD powinien mieć jawnie skonfigurowane adresy Primary i Secondary Subscriber dla deterministycznego przełączania awaryjnego.',
        'Stabilność replikacji zależy od niskich opóźnień i ścisłej synchronizacji NTP między Publisher a wszystkimi Subscribers. Rozbieżność czasu >5 s zrywa tokeny replikacji bazy, powiązania Kerberos AD oraz sesje OnGuard.',
        'Przepływ OnGuard -> CPPM: punkt końcowy przechodzi 802.1X -> NAD przydziela rolę początkową -> agent OnGuard łączy się z VIP CPPM na TCP 443/6658 -> usługa WebAuth ocenia Posture Policy -> w razie niezgodności CPPM ustawia `QUARANTINE` i wysyła RADIUS CoA do przełącznika/bramy.'
      ],
      cliTitles: [
        'ClearPass CLI: weryfikacja replikacji klastra, NTP i usług',
        'Przełącznik AOS-CX: wymuszanie roli kwarantanny CoA i weryfikacja Posture'
      ],
      expected: 'Symulowana weryfikacja: `cluster status` pokazuje Publisher i wszystkie Subscribers w stanie `Synced` z odchyleniem NTP <10 ms. `show port-access clients` wyświetla `QUARANTINE_POSTURE` natychmiast po wykryciu wyłączonej zapory przez OnGuard i wysłaniu RADIUS CoA ACK.',
      troubleshooting: [
        {
          symptom: 'ClearPass Subscriber zgłasza "Out of Sync" lub opóźnienie replikacji po zakłóceniu WAN lub wymianie certyfikatu.',
          causes: [
            'Dryf NTP przekroczył próg tolerancji między Publisher a Subscriber.',
            'Certyfikat HTTPS/bazy replikacji wygasł lub zmienił się po podmianie certyfikatu HTTPS na Publisher bez odnowienia zaufania klastra.',
            'Zapora między węzłami zablokowała porty PostgreSQL/replikacji.'
          ],
          resolution: [
            'Uruchom `show ntp` i `cluster status` na Publisher oraz Subscriber.',
            'Zweryfikuj dwukierunkową łączność na portach klastra (HTTPS 443, DB 5432, porty synchronizacji).',
            'Jeśli zaufanie wygasło po zmianie certyfikatu, wykonaj resynchronizację lub usuń i ponownie dodaj Subscriber.'
          ]
        },
        {
          symptom: 'OnGuard oznacza laptopa jako UNHEALTHY w Access Tracker, ale użytkownik zachowuje pełny dostęp do sieci.',
          causes: [
            'RADIUS CoA (UDP 3799) jest blokowany przez zaporę między ClearPass a NAD lub brakuje `dyn-authorization` na przełączniku.',
            'NAD ufa CoA tylko z IP Publisher zamiast adresu Subscriber wysyłającego CoA.',
            'Profil egzekwowania wysyła ogólne `Accept` zamiast konkretnej roli/dACL `QUARANTINE`.'
          ],
          resolution: [
            'Sprawdź `show radius dyn-authorization` na NAD oraz Access Tracker -> Output -> CoA status w CPPM.',
            'Upewnij się, że IP każdego Subscriber ma wpis `dyn-authorization` i identyczny klucz współdzielony na każdym NAD.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Co dzieje się z bieżącym uwierzytelnianiem 802.1X, gdy ClearPass Publisher ulegnie awarii?', a: 'Istniejące węzły Subscriber nadal obsługują uwierzytelnianie RADIUS/TACACS+ z lokalnej repliki read-only. Wstrzymane są jedynie zmiany konfiguracji, zapisy Guest/Onboard oraz aktualizacje Endpoint Repository do czasu powrotu Publisher lub awansu Standby Publisher.' },
        { q: 'Dlaczego automatyczny failover Standby Publisher jest ryzykowny bez ścisłego kworum lub fencing?', a: 'Jeśli awaria WAN odizoluje Publisher bez jego wyłączenia, automatyczny awans wywoła split-brain z dwoma aktywnymi węzłami Publisher i sprzecznymi zapisami w bazie. Wymagane jest niezależne potwierdzenie lub kworum.' },
        { q: 'W jaki sposób ClearPass OnGuard przenosi uwierzytelniony punkt końcowy do kwarantanny po wyłączeniu antywirusa?', a: 'Persistent Agent wykrywa zmianę stanu AV i wysyła raport do ClearPass przez HTTPS/WebSocket. ClearPass ustawia Posture Token na QUARANTINE i wysyła RADIUS CoA do NAD, wymuszając zmianę roli lub restart portu.' }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja kwarantanny ClearPass CoA i kontrola replikacji',
        objectives: [
          'Zweryfikować stan replikacji Publisher/Subscriber oraz zgodność NTP.',
          'Zaobserwować przejście przez RADIUS CoA z roli HEALTHY do QUARANTINE na porcie dostępowym AOS-CX.'
        ],
        steps: [
          'Wykonaj `cluster status` oraz `show ntp` na parze laboratoryjnej Publisher/Subscriber, aby potwierdzić synchronizację.',
          'Uwierzytelnij stację testową z OnGuard Persistent Agent do roli `CORP_ROLE`.',
          'Wyłącz zaporę na hoście testowym lub wywołaj niespełnienie polityki posture, po czym sprawdź logi CoA w Access Tracker i `show port-access clients` na przełączniku.'
        ]
      }
    }
  );

  // =========================================================================
  // ARUBA 3: aruba-cisco-migration-playbook
  // =========================================================================
  reg(
    'aruba',
    'aruba-cisco-migration-playbook',
    {
      title: 'Плейбук міграції з Cisco Catalyst + ISE на HPE Aruba AOS-CX + ClearPass',
      overview: 'Міграція корпоративного кампусу з Cisco Catalyst + ISE на HPE Aruba AOS-CX + ClearPass потребує точного мапінгу конструкцій ідентичності (ISE dACL/SGT -> ClearPass Downloadable User Roles / Local User Roles), фабрики комутації (StackWise/VSS -> VSF/VSX) і поетапного співіснування RADIUS, щоб поверхи могли мігрувати без переривання 802.1X або MAB.',
      keyConcepts: [
        { term: 'Cisco ISE dACL/SGT проти ClearPass Downloadable User Role (DUR)', detail: 'ISE передає dACL (`cisco-av-pair=ip:inacl#...`) або TrustSec SGT. AOS-CX завантажує ClearPass DUR через HTTPS/RADIUS, об’єднуючи VLAN, ACL/політики, QoS і captive portal в одну атомарну роль.' },
        { term: 'Фаза співіснування: Dual-RADIUS і групування NAD', detail: 'Під час переходу ClearPass може обслуговувати існуючі Catalyst (повертаючи Cisco dACL/VLAN через профілі Cisco) та нові AOS-CX (повертаючи Aruba DUR), або ж ISE і ClearPass працюють паралельно по шафах доступу.' },
        { term: 'IBNS 2.0 Policy Maps проти AOS-CX Port-Access', detail: 'Cisco IBNS 2.0 (`policy-map type control subscriber`) відповідає AOS-CX `port-access` (`auth-mode`, `auth-precedence dot1x mac-auth`, `client-limit`, `critical-role`). Поведінку Critical Auth / Fail-Open слід вирівняти до переключення.' },
        { term: 'Безперервність сертифікатів і PKI', detail: 'Перевипускати 10 000+ клієнтських сертифікатів зазвичай не потрібно: імпортуйте існуючий Enterprise Root/SubCA у ClearPass Trust List і підпишіть RADIUS-сертифікат ClearPass тим самим довіреним CA.' }
      ],
      architectureDetails: [
        'Рекомендована 4-етапна послідовність: Етап 1 — розгортання кластера ClearPass та імпорт AD/PKI і NAD; Етап 2 — переключення Catalyst на ClearPass (із Cisco-сумісними профілями) для відокремлення міграції NAC від заміни заліза; Етап 3 — заміна шаф Catalyst на AOS-CX (VSF) із Aruba DUR; Етап 4 — виведення ISE з експлуатації.',
        'Контроль паритету RADIUS Accounting і Profiler: Cisco ISE покладається на `ip dhcp snooping` / IPDT / RADIUS Accounting. На AOS-CX увімкніть `port-access accounting`, `ip dhcp snooping` та ClearPass OnConnect/DHCP helper для точного профілювання пристроїв.',
        'Обов’язково перевірте паритет MAB і Critical VLAN: Cisco `authentication event server dead action authorize vlan X` відповідає AOS-CX `aaa authentication port-access critical-role <ROLE>`. Протестуйте сценарій недоступності RADIUS у лабораторії до міграції.'
      ],
      cliTitles: [
        'Еквівалент Cisco IBNS 2.0 у AOS-CX Port-Access (802.1X + MAB + Critical Role)',
        'Перевірка завантаження ClearPass DUR і стану fallback на AOS-CX'
      ],
      expected: 'Імітація перевірки: `show port-access role clearpass` показує завантажені DUR зі статусом `Ready`, а `show port-access clients` відображає ноутбуки 802.1X і принтери MAB у відповідних ролях без хибного переходу в critical-role.',
      troubleshooting: [
        {
          symptom: 'Комутатор AOS-CX автентифікує користувача в ClearPass Access Tracker, але порт блокує трафік із помилкою "DUR download failed".',
          causes: [
            'AOS-CX не може звернутися до ClearPass по HTTPS (TCP 443) для завантаження тіла DUR після отримання імені ролі в RADIUS Access-Accept.',
            'HTTPS-сертифікат ClearPass не є довіреним для AOS-CX або відсутні параметри `clearpass` на конфігурації `radius-server`.',
            'DUR містить назву VLAN або синтаксис політики, що не підтримується версією ПЗ AOS-CX.'
          ],
          resolution: [
            'Виконайте `show port-access role clearpass` на AOS-CX для перегляду точної помилки завантаження.',
            'Перевірте доступність TCP 443 від IP керування комутатора до VIP ClearPass і наявність CA-сертифіката ClearPass у trust anchor AOS-CX (`crypto pki ta-profile`).'
          ]
        },
        {
          symptom: 'IP-телефони не отримують Voice VLAN після заміни комутатора Catalyst на AOS-CX.',
          causes: [
            'Комутатори Cisco використовують CDP/LLDP-MED + `switchport voice vlan`, тоді як AOS-CX потребує `lldp` + `auth-mode multi-domain` та профілю ClearPass із `device-traffic-class voice` або `vlan trunk`.'
          ],
          resolution: [
            'Перевірте `show lldp neighbor-info` на порту AOS-CX і переконайтеся, що ClearPass Enforcement Profile повертає відповідні атрибути voice VLAN.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чому безпечніше мігрувати NAC (ISE -> ClearPass) окремо від заміни комутаторів (Catalyst -> AOS-CX), а не одночасно за одну ніч?', a: 'Розділення міграції NAC і заміни обладнання ізолює змінні. Якщо ClearPass спершу обслуговує існуючі Catalyst (або AOS-CX підключається до ISE), будь-який збій 802.1X/MAB одразу локалізується до синтаксису порту або політики NAC без вгадувань.' },
        { q: 'Яку додаткову мережеву вимогу має ClearPass DUR порівняно зі стандартним Cisco dACL?', a: 'Cisco dACL передається безпосередньо в атрибутах RADIUS Access-Accept, тоді як AOS-CX завантажує визначення ClearPass DUR через HTTPS (TCP 443) за іменем ролі. Тому комутатори AOS-CX повинні мати HTTPS-доступ і PKI-довіру до ClearPass, а не лише UDP 1812/1813.' },
        { q: 'Як зберегти наявні клієнтські сертифікати 802.1X під час міграції з ISE на ClearPass?', a: 'Не перевипускайте клієнтські сертифікати. Імпортуйте існуючий Enterprise Root/SubCA у ClearPass Trust List, випустіть RADIUS-сертифікат для ClearPass від того самого CA та узгодьте правила перевірки SAN/CN у методі EAP-TLS.' }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перенесення шаблону порту ISE IBNS 2.0 на AOS-CX + ClearPass DUR',
        objectives: [
          'Зіставити Cisco `multi-domain`, черговість `dot1x -> mab` та `critical vlan` із командами AOS-CX `port-access`.',
          'Перевірити завантаження ClearPass DUR і резервну поведінку при недоступності RADIUS.'
        ],
        steps: [
          'Налаштуйте лабораторний порт AOS-CX із `auth-mode multi-domain`, `auth-precedence dot1x mac-auth` та `critical-role CRITICAL_DATA`.',
          'Автентифікуйте тестового клієнта через ClearPass і перевірте завантажену роль через `show port-access role clearpass`.',
          'Заблокуйте UDP 1812/1813 до ClearPass у лабораторії та переконайтеся, що новий клієнт коректно переходить у `CRITICAL_DATA`.'
        ]
      }
    },
    {
      title: 'Playbook migracji z Cisco Catalyst + ISE do HPE Aruba AOS-CX + ClearPass',
      overview: 'Migracja kampusu z Cisco Catalyst + ISE na HPE Aruba AOS-CX + ClearPass wymaga mapowania obiektów tożsamości (ISE dACL/SGT -> ClearPass Downloadable User Roles / Local User Roles), warstwy przełączania (StackWise/VSS -> VSF/VSX) oraz etapowego współistnienia RADIUS, aby szafy dostępowe mogły migrować bez przerywania 802.1X i MAB.',
      keyConcepts: [
        { term: 'Cisco ISE dACL/SGT vs ClearPass Downloadable User Role (DUR)', detail: 'ISE wysyła listy dACL (`cisco-av-pair=ip:inacl#...`) lub SGT TrustSec. AOS-CX pobiera z ClearPass role DUR przez HTTPS/RADIUS, łącząc VLAN, ACL/politykę, QoS i portal captive w jednej atomowej roli.' },
        { term: 'Faza współistnienia: Dual-RADIUS i grupowanie NAD', detail: 'W okresie przejściowym ClearPass może obsługiwać zarówno obecne przełączniki Catalyst (zwracając Cisco dACL/VLAN przez profile Cisco), jak i nowe AOS-CX (zwracając Aruba DUR), albo oba systemy NAC mogą działać równolegle.' },
        { term: 'IBNS 2.0 Policy Maps vs AOS-CX Port-Access', detail: 'Cisco IBNS 2.0 (`policy-map type control subscriber`) odpowiada w AOS-CX konfiguracji `port-access` (`auth-mode`, `auth-precedence dot1x mac-auth`, `client-limit`, `critical-role`). Zachowanie Critical Auth / Fail-Open musi być dopasowane przed przełączeniem.' },
        { term: 'Ciągłość certyfikatów i PKI', detail: 'Ponowne wydawanie 10 000+ certyfikatów końcowych rzadko jest konieczne: zaimportuj istniejący Enterprise Root/SubCA do ClearPass Trust List i podpisz certyfikat serwera RADIUS ClearPass tym samym zaufanym urzędem CA.' }
      ],
      architectureDetails: [
        'Zalecana sekwencja 4-etapowa: Etap 1 — wdrożenie klastra ClearPass oraz import AD/PKI i NAD; Etap 2 — przełączenie Catalyst na ClearPass (profile kompatybilne z Cisco), aby oddzielić migrację NAC od wymiany sprzętu; Etap 3 — wymiana szaf Catalyst na AOS-CX (VSF) z profilami Aruba DUR; Etap 4 — wycofanie ISE.',
        'Parzystość RADIUS Accounting i Profilera: Cisco ISE korzysta z `ip dhcp snooping` / IPDT / RADIUS Accounting. W AOS-CX włącz `port-access accounting`, `ip dhcp snooping` oraz ClearPass OnConnect/DHCP helper dla poprawnego profilowania urządzeń.',
        'Zweryfikuj parzystość MAB i Critical VLAN: Cisco `authentication event server dead action authorize vlan X` odpowiada w AOS-CX `aaa authentication port-access critical-role <ROLE>`. Przetestuj scenariusz braku RADIUS przed migracją produkcji.'
      ],
      cliTitles: [
        'Odpowiednik Cisco IBNS 2.0 w AOS-CX Port-Access (802.1X + MAB + Critical Role)',
        'Weryfikacja pobierania ClearPass DUR i stanu fallback na AOS-CX'
      ],
      expected: 'Symulowana weryfikacja: `show port-access role clearpass` pokazuje pobrane role DUR ze statusem `Ready`, a `show port-access clients` prezentuje laptopy 802.1X i drukarki MAB we właściwych rolach bez błędnego przejścia do critical-role.',
      troubleshooting: [
        {
          symptom: 'Przełącznik AOS-CX uwierzytelnia użytkownika w ClearPass Access Tracker, ale port blokuje ruch z błędem "DUR download failed".',
          causes: [
            'AOS-CX nie ma łączności HTTPS (TCP 443) do ClearPass w celu pobrania treści DUR po otrzymaniu nazwy roli w RADIUS Access-Accept.',
            'Certyfikat HTTPS ClearPass nie jest zaufany przez AOS-CX lub brakuje słowa kluczowego `clearpass` w konfiguracji `radius-server`.',
            'DUR odwołuje się do nazwy VLAN lub składni polityki nieobsługiwanej przez wersję oprogramowania AOS-CX.'
          ],
          resolution: [
            'Uruchom `show port-access role clearpass` na AOS-CX, aby odczytać dokładny błąd pobierania.',
            'Sprawdź dostępność TCP 443 z IP zarządzania przełącznika do VIP ClearPass oraz instalację certyfikatu CA ClearPass w trust anchor AOS-CX (`crypto pki ta-profile`).'
          ]
        },
        {
          symptom: 'Telefony IP nie otrzymują Voice VLAN po wymianie przełącznika Catalyst na AOS-CX.',
          causes: [
            'Przełączniki Cisco używają CDP/LLDP-MED + `switchport voice vlan`, podczas gdy AOS-CX wymaga `lldp` + `auth-mode multi-domain` oraz profilu ClearPass zwracającego `device-traffic-class voice` lub atrybuty `vlan trunk`.'
          ],
          resolution: [
            'Sprawdź `show lldp neighbor-info` na porcie AOS-CX i potwierdź, że ClearPass Enforcement Profile zwraca wymagane atrybuty voice VLAN.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Dlaczego bezpieczniej jest migrować NAC (ISE -> ClearPass) osobno od wymiany przełączników (Catalyst -> AOS-CX)?', a: 'Rozdzielenie migracji NAC od wymiany sprzętu izoluje zmienne. Gdy ClearPass najpierw obsługuje obecne przełączniki Catalyst (lub AOS-CX łączy się z ISE), każdy błąd 802.1X/MAB można natychmiast przypisać do składni portu lub polityki NAC.' },
        { q: 'Jakie dodatkowe wymaganie sieciowe ma ClearPass DUR w porównaniu do standardowego Cisco dACL?', a: 'Cisco dACL jest przesyłane bezpośrednio w atrybutach RADIUS Access-Accept, natomiast AOS-CX pobiera definicję DUR przez HTTPS (TCP 443) po otrzymaniu nazwy roli. Przełączniki AOS-CX muszą więc mieć dostęp HTTPS i zaufanie PKI do ClearPass, a nie tylko UDP 1812/1813.' },
        { q: 'Jak zachować istniejące certyfikaty 802.1X punktów końcowych przy migracji z ISE do ClearPass?', a: 'Nie trzeba wymieniać certyfikatów klienckich. Zaimportuj istniejący Enterprise Root/SubCA do ClearPass Trust List, wystaw certyfikat RADIUS dla ClearPass z tego samego CA i dopasuj reguły walidacji SAN/CN w metodzie EAP-TLS.' }
      ],
      labExercise: {
        title: 'Laboratorium: Przeniesienie szablonu portu ISE IBNS 2.0 do AOS-CX + ClearPass DUR',
        objectives: [
          'Zmapować Cisco `multi-domain`, kolejność `dot1x -> mab` oraz `critical vlan` na `port-access` w AOS-CX.',
          'Zweryfikować pobieranie ClearPass DUR oraz zachowanie fallback przy braku RADIUS.'
        ],
        steps: [
          'Skonfiguruj port laboratoryjny AOS-CX z `auth-mode multi-domain`, `auth-precedence dot1x mac-auth` oraz `critical-role CRITICAL_DATA`.',
          'Uwierzytelnij klienta testowego przez ClearPass i sprawdź pobraną rolę poleceniem `show port-access role clearpass`.',
          'Zablokuj ruch UDP 1812/1813 do ClearPass w laboratorium i potwierdź, że nowy klient przechodzi poprawnie do `CRITICAL_DATA`.'
        ]
      }
    }
  );

  // =========================================================================
  // ARUBA 4: aruba-aos10-gw-cluster
  // =========================================================================
  reg(
    'aruba',
    'aruba-aos10-gw-cluster',
    {
      title: 'Кластер AOS-10 Gateway: failover, Tunneled проти Bridge SSID і змішаний кампус',
      overview: 'У AOS-10 Aruba Central замінює AOS-8 Mobility Conductor у ролі контрольної площини, а Gateways стають опціональними якорями площини даних для Tunneled/Mixed SSID і SD-Branch. Розуміння балансування навантаження в кластері Gateway (AP-based проти user-based bucketmap), активного/резервного перемикання тунелів та меж L2/L3-роумінгу є критичним для безперебійного кампусного Wi-Fi.',
      keyConcepts: [
        { term: 'Контрольна площина проти площини даних в AOS-10', detail: 'Aruba Central керує конфігурацією AP/Gateway, AirMatch і ClientMatch. Gateways не потрібні для SSID у режимі Bridge (AP термінують трафік локально на комутаторі), але обов’язкові для Tunneled/Mixed SSID.' },
        { term: 'Gateway Cluster і failover через Bucketmap', detail: 'Кластер AOS-10 Gateway (до 12 вузлів, зазвичай 2–4 у кампусі) працює в режимі active-active. Кожна AP будує основний і резервний тунель GRE/IPsec до різних вузлів кластера, а клієнти розподіляються через детерміновану bucketmap.' },
        { term: 'Tunneled проти Bridge проти Mixed Mode SSID', detail: 'Bridge випускає трафік у VLAN порту комутатора AP. Tunneled інкапсулює весь трафік до кластера Gateway (зберігаючи єдиний L2-домен між маршрутизованими будівлями). Mixed Mode локально бриджує корпоративний трафік і тунелює Guest/IoT.' },
        { term: 'Heartbeat і збіжність при відмові', detail: 'AP контролюють вузли кластера через keepalives. Якщо Active Gateway відмовляє, AP миттєво переводить трафік у попередньо побудований тунель Standby Gateway.' }
      ],
      architectureDetails: [
        'У тунельованому кампусі AOS-10 VLAN керування AP потребує лише L3 IP-зв’язності до кластера Gateway і Central. Клієнтські VLAN існують лише на аплинках Gateway, усуваючи розростання L2 VLAN на комутаторах доступу.',
        'Вимога L2-суміжності кластера: усі Gateways в одному кластері AOS-10 повинні мати спільну L2-суміжність для синхронізації стану/VRRP та ідентичні транки клієнтських VLAN до ядра мережі.',
        'Підводний камінь змішаного кампусу: одночасна робота AP під AOS-8 та AOS-10 на одному SSID у суміжних зонах ламає безшовний роумінг (немає спільного кешу PMK між AOS-8 MC і AOS-10 Central). Мігруйте по будівлях або поверхах із чистим RF-розділенням.'
      ],
      cliTitles: [
        'Перевірка стану кластера AOS-10 Gateway, bucketmap і тунелів AP',
        'Перевірка failover тунелю та режиму форвардингу на AP AOS-10'
      ],
      expected: 'Імітація перевірки: `show lc-cluster group-membership` показує всі вузли Gateway у стані `CONNECTED` зі збалансованими buckets, а `show ap tunnel-status` на кожній AP відображає обидва тунелі — `Active` і `Standby`.',
      troubleshooting: [
        {
          symptom: 'Клієнти Tunneled SSID втрачають зв’язок на 30+ секунд під час перезавантаження одного Gateway у кластері AOS-10.',
          causes: [
            'Резервні тунелі Standby Gateway не були попередньо встановлені через недоступність IP вузла кластера з підмережі AP.',
            'Вищестоящий комутатор ядра не оновив таблиці MAC/ARP для клієнтських VLAN на порту нового Active Gateway.',
            'Асиметричний L2 VLAN-транкінг: на аплинку Standby Gateway бракувало одного з клієнтських VLAN.'
          ],
          resolution: [
            'Перед обслуговуванням переконайтеся через `show ap tunnel-status`, що тестові AP мають обидва тунелі Active і Standby у стані UP.',
            'Порівняйте перелік дозволених VLAN на аплинках усіх Gateway до ядра.',
            'Перевірте обробку GARP і здоров’я heartbeat кластера командою `show lc-cluster group-membership`.'
          ]
        },
        {
          symptom: 'Клієнти Bridge SSID втрачають сесії при переході між двома будівлями, тоді як Tunneled SSID працює стабільно.',
          causes: [
            'Bridge SSID випускає кадри в локальний VLAN кожної будівлі; якщо будівлі A і B мають різні L3-підмережі для того самого номера VLAN, роумінг вимушує оновлення DHCP і розриває активні TCP-сесії.'
          ],
          resolution: [
            'Переведіть цей SSID у режим Tunneled на кластері Gateway, щоб зберегти єдину клієнтську підмережу між будівлями, або зафіксуйте L3-перепідключення в вимогах застосунку.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Чим failover кластера AOS-10 Gateway відрізняється від класичного active/standby контролера AOS-8?', a: 'В AOS-10 Gateways працюють у кластері active-active під керуванням Aruba Central. Кожна AP завчасно будує Active і Standby тунелі до різних вузлів кластера, а клієнти балансуються через bucketmap. При відмові одного вузла лише зачеплені AP/користувачі активують резервний тунель.' },
        { q: 'Коли доцільно використовувати Mixed Mode (Bridge + Tunnel) у кампусі AOS-10?', a: 'Використовуйте Mixed Mode, коли корпоративний трафік потрібно локально бриджувати на комутаторі доступу для максимальної пропускної здатності, а гостьовий або IoT-трафік — тунелювати в центральний кластер Gateway у DMZ.' },
        { q: 'Чому AP під AOS-8 і AOS-10 не підтримують безшовний роумінг 802.11r/OKC під час поетапної міграції?', a: 'Контролери AOS-8 і Gateways/Central AOS-10 мають окремі кеші ключів PMK і різні домени тунелювання. Перехід між AP AOS-8 та AOS-10 викликає повну повторну автентифікацію, тому міграцію слід обмежувати межами будівлі або RF-ізоляцією.' }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка резервування тунелів і балансування в кластері AOS-10 Gateway',
        objectives: [
          'Перевірити наявність пар Active/Standby тунелів AP у кластері AOS-10 Gateway.',
          'Спостерігати перемикання клієнтської сесії під час контрольованого вимкнення одного вузла Gateway.'
        ],
        steps: [
          'Виконайте `show lc-cluster group-membership` і `show ap tunnel-status`, щоб переконатися, що кожна тестова AP має Active і Standby Gateway.',
          'Підключіть тестового клієнта до Tunneled SSID і зафіксуйте його Active Gateway (`show user-table verbose`).',
          'Вимкніть аплинк Active Gateway у лабораторії та виміряйте втрату пакетів під час активації Standby Gateway.'
        ]
      }
    },
    {
      title: 'Klaster AOS-10 Gateway: failover, Tunneled vs Bridge SSID i kampus mieszany',
      overview: 'W AOS-10 platforma Aruba Central zastępuje Mobility Conductor z AOS-8 w roli płaszczyzny sterowania, a węzły Gateway stają się opcjonalnymi kotwicami płaszczyzny danych dla Tunneled/Mixed SSID i SD-Branch. Zrozumienie równoważenia obciążenia w klastrze Gateway (bucketmap AP/użytkowników), przełączania tuneli Active/Standby oraz granic roamingu L2/L3 jest kluczowe dla bezprzerwowego Wi-Fi w kampusie.',
      keyConcepts: [
        { term: 'Płaszczyzna sterowania vs płaszczyzna danych w AOS-10', detail: 'Aruba Central zarządza konfiguracją AP/Gateway, AirMatch i ClientMatch. Węzły Gateway nie są wymagane dla SSID w trybie Bridge (AP kończą ruch lokalnie na przełączniku), ale są konieczne dla Tunneled/Mixed SSID.' },
        { term: 'Gateway Cluster i failover przez Bucketmap', detail: 'Klaster AOS-10 Gateway (do 12 węzłów, zwykle 2–4 w kampusie) działa w trybie active-active. Każdy AP buduje podstawowy i zapasowy tunel GRE/IPsec do różnych członków klastra, a sesje klientów są rozkładane przez deterministyczną bucketmap.' },
        { term: 'Tunneled vs Bridge vs Mixed Mode SSID', detail: 'Tryb Bridge kieruje ruch klienta bezpośrednio do VLAN portu przełącznika AP. Tryb Tunneled enkapsuluje cały ruch do klastra Gateway (utrzymując jedną domenę L2 między budynkami). Mixed Mode lokalnie mostkuje ruch firmowy i tuneluje Guest/IoT.' },
        { term: 'Heartbeat i zbieżność przy awarii', detail: 'AP monitorują węzły klastra przez keepalives. W razie awarii Active Gateway punkt dostępowy przełącza ruch na wcześniej zestawiony tunel Standby Gateway.' }
      ],
      architectureDetails: [
        'W tunelowanym kampusie AOS-10 VLAN zarządzania AP wymaga jedynie łączności L3 IP z klastrem Gateway oraz Central. Sieci VLAN użytkowników istnieją wyłącznie na uplinkach Gateway, co eliminuje rozrost VLAN-ów w warstwie dostępu.',
        'Wymóg sąsiedztwa L2 klastra: wszystkie węzły Gateway w klastrze AOS-10 muszą współdzielić domenę L2 dla synchronizacji stanu/VRRP oraz mieć identyczne trunki VLAN użytkowników do rdzenia sieci.',
        'Pułapka kampusu mieszanego: jednoczesna praca AP z AOS-8 i AOS-10 na tym samym SSID w sąsiadujących strefach zrywa płynny roaming (brak współdzielonej pamięci kluczy PMK między AOS-8 MC a AOS-10 Central). Migruj budynkami lub piętrami z czystą separacją RF.'
      ],
      cliTitles: [
        'Sprawdzanie stanu klastra AOS-10 Gateway, bucketmap i tuneli AP',
        'Weryfikacja failover tunelu i trybu przekazywania na AP AOS-10'
      ],
      expected: 'Symulowana weryfikacja: `show lc-cluster group-membership` raportuje wszystkie węzły Gateway jako `CONNECTED` ze zrównoważonymi bucketami, a `show ap tunnel-status` na każdym AP pokazuje jednocześnie tunel `Active` oraz `Standby`.',
      troubleshooting: [
        {
          symptom: 'Klienci Tunneled SSID tracą łączność na ponad 30 sekund podczas restartu jednego węzła Gateway w klastrze AOS-10.',
          causes: [
            'Zapasowe tunele Standby Gateway nie były wstępnie zestawione z powodu braku osiągalności IP węzła klastra z podsieci AP.',
            'Przełącznik rdzeniowy nie odświeżył tablic MAC/ARP dla sieci VLAN klientów na porcie nowego Active Gateway.',
            'Asymetryczny trunk L2 VLAN: na uplinku Standby Gateway brakowało jednego z VLAN-ów użytkowników.'
          ],
          resolution: [
            'Przed pracami serwisowymi sprawdź przez `show ap tunnel-status`, czy testowe AP mają oba tunele Active i Standby w stanie UP.',
            'Porównaj listy dozwolonych VLAN na uplinkach wszystkich węzłów Gateway do rdzenia.',
            'Zweryfikuj obsługę GARP i stan heartbeat klastra poleceniem `show lc-cluster group-membership`.'
          ]
        },
        {
          symptom: 'Klienci Bridge SSID zrywają sesje przy przejściu między dwoma budynkami, podczas gdy Tunneled SSID działa poprawnie.',
          causes: [
            'Bridge SSID kieruje ramki do lokalnego VLAN każdego budynku; jeśli budynek A i B mają osobne podsieci L3 dla tego samego ID VLAN, roaming wymusza odnowienie DHCP i zrywa aktywne połączenia TCP.'
          ],
          resolution: [
            'Przełącz ten SSID w tryb Tunneled zakotwiczony na klastrze Gateway, aby zachować jedną podsieć klienta między budynkami, lub udokumentuj ponowne pozyskiwanie adresu L3.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Czym failover klastra AOS-10 Gateway różni się od klasycznego przełączania active/standby w kontrolerze AOS-8?', a: 'W AOS-10 węzły Gateway tworzą klaster active-active koordynowany przez Aruba Central. Każdy AP z wyprzedzeniem zestawia tunel Active i Standby do różnych członków klastra, a klienci są rozkładani przez bucketmap. Awaria jednego węzła przełącza tylko przypisane do niego AP/sesje na gotowy tunel Standby.' },
        { q: 'Kiedy warto zastosować Mixed Mode (Bridge + Tunnel) w kampusie AOS-10?', a: 'Stosuj Mixed Mode, gdy ruch pracowników ma być mostkowany lokalnie na przełączniku dostępowym dla uniknięcia zawijania przez Gateway, przy jednoczesnym tunelowaniu ruchu Guest lub IoT do centralnego klastra Gateway w strefie DMZ.' },
        { q: 'Dlaczego AP z AOS-8 i AOS-10 nie zapewniają płynnego roamingu 802.11r/OKC podczas etapowej migracji?', a: 'Kontrolery AOS-8 i węzły Gateway/Central AOS-10 utrzymują odrębne pamięci PMK oraz domeny tunelowania. Przejście między AP AOS-8 a AOS-10 wymusza pełne ponowne uwierzytelnienie, dlatego migrację należy prowadzić całymi budynkami lub z izolacją RF.' }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja redundancji tuneli i rebalansowania w klastrze AOS-10 Gateway',
        objectives: [
          'Zweryfikować pary tuneli Active/Standby AP w klastrze AOS-10 Gateway.',
          'Zaobserwować przejęcie sesji klienta podczas kontrolowanego wyłączenia jednego węzła Gateway.'
        ],
        steps: [
          'Uruchom `show lc-cluster group-membership` oraz `show ap tunnel-status`, aby potwierdzić obecność Active i Standby Gateway dla każdego testowego AP.',
          'Podłącz klienta testowego do Tunneled SSID i zanotuj jego Active Gateway (`show user-table verbose`).',
          'Wyłącz uplink Active Gateway w laboratorium i zmierz utratę pakietów w trakcie przejęcia ruchu przez Standby Gateway.'
        ]
      }
    }
  );

  // =========================================================================
  // FORTINET 1: forti-advpn2-loopback
  // =========================================================================
  reg(
    'fortinet',
    'forti-advpn2-loopback',
    {
      title: 'FortiOS 7.4/7.6 ADVPN 2.0 на Loopback та BGP-per-Overlay, NP7 offload і ліцензування',
      overview: 'FortiOS 7.4.2+ і 7.6 впроваджують ADVPN 2.0, переносячи ініціювання shortcut-тунелів від Hub IKEv2-сигналізації до зондування шляхів самими Spoke (`edge-discovery` з `advpn-version 2`). Поєднання ADVPN 2.0 із дизайном на Loopback або BGP-per-Overlay спрощує резервування кількох ISP на Hub, але має важливі нюанси апаратного прискорення NP7, NAT/політик для Loopback та ліцензійних прав FortiGuard/SD-WAN.',
      keyConcepts: [
        { term: 'ADVPN 1.0 проти ADVPN 2.0 (Edge Discovery)', detail: 'В ADVPN 1.0 Spoke залежать від Hub для запуску shortcut-пропозицій і не оцінюють якість кількох прямих overlay-шляхів. В ADVPN 2.0 (`set advpn-version 2`) Spoke самі будують динамічні shortcut-тунелі й запускають SD-WAN SLA-перевірки поверх них.' },
        { term: 'Loopback Overlay проти BGP-per-Overlay', detail: 'У BGP-per-Overlay кожен WAN-канал (ISP1, ISP2) має окремий IPsec-тунель і власне BGP-сусідство як учасник SD-WAN. У дизайні Loopback IPsec-тунелі термінуються на Hub Loopback (`net-device disable` + `exchange-ip-addrv4`), зменшуючи кількість BGP-сесій у масштабі.' },
        { term: 'Нюанси NP7 Offload та Loopback IPsec', detail: 'При термінації IPsec на інтерфейсі Loopback або використанні `net-device disable` зі SD-WAN перевіряйте поведінку NP7 SPU: трафік через Loopback може спричинити внутрішній hairpin або вимагати перевірки `npu-offload` та правильного MTU/PMTUD.' },
        { term: 'Обмеження ліцензування та сервісів', detail: 'Базові IPsec/BGP/SD-WAN/ADVPN 2.0 не потребують окремої ліцензії за тунель, але оркестрація SD-WAN у FortiManager, керування за застосунками (ISDB/AppDB) та IPS/UTM на shortcut-тунелях вимагають чинних підписок FortiGuard/FMG.' }
      ],
      architectureDetails: [
        'BGP-per-Overlay залишається найбільш детермінованою моделлю для суворого SD-WAN SLA-керування: `H1-ISP1` і `H1-ISP2` ведуть незалежні BGP-сесії з мітками `community` (`65000:1`, `65000:2`), даючи змогу правилам SD-WAN `sla` точно скеровувати прямі shortcut-потоки.',
        'ADVPN 2.0 на Loopback (`set advpn-version 2` у `config vpn ipsec phase1-interface`) потребує `set net-device disable` на dialup phase1 Hub, `set exchange-ip-addrv4` (або `mode-cfg`) та `set add-route disable`, оскільки маршрути розповсюджує iBGP Route Reflector.',
        'Правило MTU і фрагментації для NP7 + ADVPN 2.0: задайте `set tcp-mss 1360` (або `1350`) на політиках overlay та перевірте `honor-df` / NAT-T, щоб PMTUD blackhole не блокував прямі з’єднання між Spoke.'
      ],
      cliTitles: [
        'FortiOS 7.4/7.6 Hub Dialup Phase1 і BGP-per-Overlay для ADVPN 2.0',
        'Перевірка стану shortcut ADVPN 2.0, BGP overlay та NP7 offload'
      ],
      expected: 'Імітація перевірки: `get vpn ipsec tunnel summary` показує батьківський тунель Hub і динамічний shortcut `H1-ISP1_0` у стані `UP`, `get router info bgp summary` показує `Established`, а `diagnose sys session list` фіксує `ofld-orig` / `ofld-reply` на NP7.',
      troubleshooting: [
        {
          symptom: 'Shortcut ADVPN 2.0 між Spoke A і Spoke B піднімається, але трафік усе одно йде через Hub.',
          causes: [
            'На Hub Route Reflector увімкнено `next-hop-self` для маршрутів між Spoke, що перезаписує overlay IP іншого Spoke адресою Hub.',
            'Правило SD-WAN віддає пріоритет тунелю Hub або динамічний shortcut не входить до зони SD-WAN.',
            'Політика міжмережевого екрана на Spoke блокує трафік у межах зони overlay.'
          ],
          resolution: [
            'Перевірте `get router info bgp network <spoke-prefix>` на Spoke A: BGP next-hop має бути overlay IP саме Spoke B, а не Hub.',
            'Перевірте `diagnose sys sdwan service` та переконайтеся, що і батьківський, і динамічний shortcut-інтерфейси належать до зони SD-WAN.'
          ]
        },
        {
          symptom: 'Великі передачі HTTPS/SMB зависають одразу після активації shortcut ADVPN 2.0 на NP7.',
          causes: [
            'Path MTU на прямому шляху Spoke-to-Spoke менший за шлях через Hub, а ICMP Fragmentation Needed блокується.',
            'Асиметричний таймаут NAT-T UDP 4500 на проміжному CGNAT провайдера.'
          ],
          resolution: [
            'Застосуйте `set tcp-mss-sender 1350` та `set tcp-mss-receiver 1350` на політиці overlay і перевірте шлях через `execute ping-options df-bit yes`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Яку проблему вирішує ADVPN 2.0 порівняно з ADVPN 1.0 у мережах SD-WAN із кількома ISP?', a: 'В ADVPN 1.0 створення shortcut ініціює Hub, а Spoke не можуть незалежно вимірювати SLA поверх кількох прямих shortcut-каналів. ADVPN 2.0 (`advpn-version 2`) додає виявлення шляхів на боці Spoke і прямі SD-WAN health-checks через shortcut-тунелі для перемикання застосунків при brownout.' },
        { q: 'Чому `next-hop-self` на Hub BGP Route Reflector ламає маршрутизацію ADVPN shortcut?', a: 'Щоб спрацював shortcut, Spoke A має бачити overlay IP Spoke B як BGP next-hop. Якщо Hub RR перезаписує next-hop на власну адресу, Spoke ніколи не дізнаються overlay next-hop один одного для прямого тунелю.' },
        { q: 'Які нюанси ліцензування та NP7 offload існують при розгортанні ADVPN 2.0 у масштабі?', a: 'Базові IPsec, BGP і ADVPN 2.0 не потребують ліцензій за тунель, але FortiGuard ISDB/AppDB та IPS/AV на shortcut-тунелях вимагають чинних підписок. На NP7 тунелі через Loopback і некоректний MTU/MSS можуть спричинити обхід CPU або збої PMTUD без перевірки `npu-offload` та `tcp-mss`.' }
      ],
      labExercise: {
        title: 'Лабораторна робота: Побудова та перевірка shortcut ADVPN 2.0 BGP-per-Overlay',
        objectives: [
          'Налаштувати Hub dialup IPsec з `advpn-version 2` та iBGP Route Reflector без перезапису next-hop між Spoke.',
          'Викликати прямий shortcut між Spoke та перевірити стан сесії і BGP next-hop.'
        ],
        steps: [
          'Розгорніть 1 Hub і 2 Spoke в ізольованій лабораторії з двома WAN overlay (`ISP1`, `ISP2`).',
          'Перевірте встановлення iBGP і переконайтеся, що Spoke A бачить LAN-префікс Spoke B із next-hop на overlay IP Spoke B.',
          'Згенеруйте трафік зі Spoke A на Spoke B і перевірте `get vpn ipsec tunnel summary`, щоб зафіксувати підняття динамічного shortcut і зниження затримки.'
        ]
      }
    },
    {
      title: 'FortiOS 7.4/7.6 ADVPN 2.0 na Loopback i BGP-per-Overlay, NP7 offload oraz licencjonowanie',
      overview: 'FortiOS 7.4.2+ i 7.6 wprowadzają ADVPN 2.0, przenosząc inicjowanie tuneli shortcut z sygnalizacji IKEv2 na Hubie do sondowania ścieżek przez same Spoke (`edge-discovery` z `advpn-version 2`). Połączenie ADVPN 2.0 z interfejsem Loopback lub modelem BGP-per-Overlay upraszcza redundancję wielu ISP na Hubie, lecz wiąże się z istotnymi uwarunkowaniami akceleracji NP7, polityk Loopback oraz uprawnień licencyjnych FortiGuard/SD-WAN.',
      keyConcepts: [
        { term: 'ADVPN 1.0 vs ADVPN 2.0 (Edge Discovery)', detail: 'W ADVPN 1.0 węzły Spoke polegają na Hubie przy inicjowaniu shortcutów i nie mierzą niezależnie jakości wielu bezpośrednich ścieżek overlay. W ADVPN 2.0 (`set advpn-version 2`) Spoke same zestawiają dynamiczne shortcuty i uruchamiają na nich pomiary SD-WAN SLA.' },
        { term: 'Loopback Overlay vs BGP-per-Overlay', detail: 'W modelu BGP-per-Overlay każdy kanał WAN (ISP1, ISP2) ma osobny tunel IPsec i własną sesję BGP jako członek SD-WAN. W projekcie Loopback tunele kończą się na Loopback Huba (`net-device disable` + `exchange-ip-addrv4`), redukując liczbę sesji BGP w dużej skali.' },
        { term: 'Uwarunkowania NP7 Offload i Loopback IPsec', detail: 'Przy terminacji IPsec na Loopback lub użyciu `net-device disable` z SD-WAN należy zweryfikować zachowanie NP7 SPU: ruch przez Loopback może powodować wewnętrzny hairpin lub wymagać kontroli `npu-offload` oraz poprawnego MTU/PMTUD.' },
        { term: 'Licencjonowanie i uprawnienia funkcji', detail: 'Podstawowy IPsec/BGP/SD-WAN/ADVPN 2.0 nie wymaga dodatkowych licencji za tunel, jednak orkiestracja SD-WAN w FortiManager, sterowanie aplikacjami (ISDB/AppDB) oraz IPS/UTM na shortcutach wymagają aktywnych subskrypcji FortiGuard/FMG.' }
      ],
      architectureDetails: [
        'BGP-per-Overlay pozostaje najbardziej deterministycznym modelem dla ścisłego sterowania SD-WAN SLA: `H1-ISP1` i `H1-ISP2` utrzymują niezależne sesje BGP ze znacznikami `community` (`65000:1`, `65000:2`), pozwalając regułom SD-WAN `sla` precyzyjnie kierować ruch shortcut.',
        'ADVPN 2.0 na Loopback (`set advpn-version 2` w `config vpn ipsec phase1-interface`) wymaga `set net-device disable` na dialup phase1 Huba, `set exchange-ip-addrv4` (lub `mode-cfg`) oraz `set add-route disable`, ponieważ trasy rozgłasza iBGP Route Reflector.',
        'Zasada MTU i fragmentacji dla NP7 + ADVPN 2.0: ustaw `set tcp-mss 1360` (lub `1350`) na politykach overlay i zweryfikuj `honor-df` / NAT-T, aby czarna dziura PMTUD nie blokowała bezpośrednich połączeń między Spoke.'
      ],
      cliTitles: [
        'FortiOS 7.4/7.6 Hub Dialup Phase1 i BGP-per-Overlay dla ADVPN 2.0',
        'Weryfikacja stanu shortcut ADVPN 2.0, BGP overlay oraz NP7 offload'
      ],
      expected: 'Symulowana weryfikacja: `get vpn ipsec tunnel summary` pokazuje zarówno nadrzędny tunel Hub, jak i dynamiczny shortcut `H1-ISP1_0` w stanie `UP`, `get router info bgp summary` raportuje `Established`, a `diagnose sys session list` wykazuje flagi `ofld-orig` / `ofld-reply` na NP7.',
      troubleshooting: [
        {
          symptom: 'Shortcut ADVPN 2.0 między Spoke A i Spoke B zestawia się, ale ruch nadal krąży przez Hub.',
          causes: [
            'Na Hub Route Reflector włączono `next-hop-self` dla tras między Spoke, nadpisując adres IP overlay drugiego Spoke adresem Huba.',
            'Reguła SD-WAN preferuje tunel do Huba lub dynamiczny shortcut nie należy do strefy SD-WAN.',
            'Polityka zapory na Spoke blokuje ruch wewnątrz strefy overlay.'
          ],
          resolution: [
            'Sprawdź `get router info bgp network <spoke-prefix>` na Spoke A: BGP next-hop musi wskazywać adres overlay Spoke B, a nie Huba.',
            'Zweryfikuj `diagnose sys sdwan service` i upewnij się, że tunel nadrzędny oraz dynamiczny shortcut należą do strefy SD-WAN.'
          ]
        },
        {
          symptom: 'Duże transfery HTTPS/SMB zawieszają się natychmiast po aktywacji shortcuta ADVPN 2.0 na sprzęcie NP7.',
          causes: [
            'Path MTU na bezpośredniej ścieżce Spoke-to-Spoke różni się od ścieżki przez Hub, a komunikaty ICMP Fragmentation Needed są wycinane.',
            'Asymetryczny timeout NAT-T UDP 4500 na pośrednim CGNAT operatora.'
          ],
          resolution: [
            'Ustaw `set tcp-mss-sender 1350` oraz `set tcp-mss-receiver 1350` na polityce overlay i przetestuj ścieżkę przez `execute ping-options df-bit yes`.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Jaki problem rozwiązuje ADVPN 2.0 względem ADVPN 1.0 w sieciach SD-WAN z wieloma łączami ISP?', a: 'W ADVPN 1.0 tworzenie shortcutów inicjuje Hub, a Spoke nie potrafią niezależnie mierzyć SLA na wielu bezpośrednich ścieżkach shortcut. ADVPN 2.0 (`advpn-version 2`) wprowadza odkrywanie ścieżek po stronie Spoke i bezpośrednie sondy SD-WAN przez tunele shortcut do przełączania aplikacji podczas brownoutów.' },
        { q: 'Dlaczego `next-hop-self` na Hub BGP Route Reflector psuje routing ADVPN shortcut?', a: 'Aby shortcut zadziałał, Spoke A musi widzieć adres IP overlay Spoke B jako BGP next-hop. Jeśli Hub RR nadpisuje next-hop własnym adresem, węzły Spoke nigdy nie poznają swoich adresów overlay do zestawienia bezpośredniego tunelu.' },
        { q: 'Jakie ograniczenia licencyjne i NP7 offload występują przy wdrażaniu ADVPN 2.0 na dużą skalę?', a: 'Podstawowy IPsec, BGP i ADVPN 2.0 nie wymagają licencji na tunel, ale sterowanie FortiGuard ISDB/AppDB oraz inspekcja IPS/AV na shortcutach wymagają aktywnych subskrypcji. Na NP7 tunele na Loopback i błędne MTU/MSS mogą powodować ruch przez CPU lub problemy PMTUD bez weryfikacji `npu-offload` i `tcp-mss`.' }
      ],
      labExercise: {
        title: 'Laboratorium: Zestawienie i weryfikacja shortcuta ADVPN 2.0 BGP-per-Overlay',
        objectives: [
          'Skonfigurować Hub dialup IPsec z `advpn-version 2` oraz iBGP Route Reflector zachowujący next-hop węzłów Spoke.',
          'Wyzwolić bezpośredni shortcut między Spoke i zweryfikować stan sesji oraz BGP next-hop.'
        ],
        steps: [
          'Uruchom 1 Hub i 2 Spoke w izolowanym laboratorium z dwoma overlayami WAN (`ISP1`, `ISP2`).',
          'Potwierdź zestawienie sesji iBGP oraz sprawdź, czy Spoke A uczy się prefiksu LAN Spoke B z adresem overlay Spoke B jako next-hop.',
          'Wygeneruj ruch ze Spoke A do Spoke B i sprawdź `get vpn ipsec tunnel summary`, aby potwierdzić zestawienie dynamicznego shortcuta i spadek opóźnienia.'
        ]
      }
    }
  );

  // =========================================================================
  // FORTINET 2: forti-ot-iec62443-nis2
  // =========================================================================
  reg(
    'fortinet',
    'forti-ot-iec62443-nis2',
    {
      title: 'FortiGate OT / IEC 62443 / NIS2: Zero-Trust сегментація, Virtual Patching і аудит',
      overview: 'Промислові середовища OT (SCADA, PLC, HMI) рідко допускають перезавантаження застарілих контролерів для патчингу ОС, проте директива ЄС NIS2 та стандарт IEC 62443-3-3 вимагають суворої сегментації Zones & Conduits, глибокої інспекції протоколів і незмінних журналів аудиту. FortiGate OT Security Service (Modbus, DNP3, S7comm, OPC-UA, EtherNet/IP) дає змогу впроваджувати Virtual Wire Pair (VWP) без простою, блокувати несанкціоновані команди запису та виконувати віртуальний патчинг.',
      keyConcepts: [
        { term: 'IEC 62443 Zones & Conduits (рівні Purdue 0–3.5)', detail: 'Розподіліть рівень Purdue 3.5 (IT/OT DMZ), рівень 3 (Historian/операції) і рівні 1–2 (комірки PLC/HMI) по ізольованих VDOM або Security Zones FortiGate, дозволяючи лише чітко визначені Conduits (наприклад, опитування Historian через OPC-UA).' },
        { term: 'Virtual Wire Pair (прозоре L2-включення)', detail: 'Щоб сегментувати пласку промислову мережу без зміни IP-адрес PLC або шлюзів, встановіть FortiGate у режимі Virtual Wire Pair (VWP) у розрив між комутатором комірки та ядром заводу — з повною інспекцією IPS/OT на L2.' },
        { term: 'Virtual Patching через OT IPS-сигнатури', detail: 'Якщо PLC/HMI має критичну вразливість (CVE у Siemens S7comm чи Rockwell EtherNet/IP), яку неможливо закрити до планової зупинки заводу, застосуйте сигнатури FortiGuard OT Security в `ips-sensor` для блокування експлойтів у транзиті.' },
        { term: 'Відповідність NIS2 Стаття 21 та аудит', detail: 'NIS2 вимагає MFA для віддаленого доступу підрядників, мережевої сегментації, керування вразливостями та звітування про інциденти за 24/72 год. Зв’язка FortiGate OT + FortiAnalyzer забезпечує незмінні протокольні журнали й інвентаризацію активів.' }
      ],
      architectureDetails: [
        'Безпечний сценарій впровадження в OT: завжди запускайте нові політики OT IPS/Application Control у режимі **Monitor-only** (`set action monitor`) на 14–30 днів, щоб зафіксувати легітимні інтервали опитування PLC і завантаження з інженерної станції (EWS) перед переходом у `block`.',
        'Деталізація кодів функцій: FortiGate OT Application Control розрізняє **Read** (`Modbus Read Holding Registers`) і **Write/Control** (`Modbus Write Single Coil`, `S7comm CPU Stop`). Дозволяйте читання для HMI, блокуючи команди запису з усіх джерел, окрім авторизованої EWS.',
        'Правило IT/OT DMZ (Purdue 3.5): термінуйте весь віддалений доступ вендорів (ZTNA / jump-хост з MFA) у DMZ рівня 3.5 — ніколи не дозволяйте прямий VPN/RDP із корпоративної IT-мережі чи інтернету в підмережі PLC.'
      ],
      cliTitles: [
        'Політика Virtual Wire Pair і OT IPS Virtual Patching',
        'Перевірка виявлення OT-активів, спрацювань IPS та журналів аудиту NIS2'
      ],
      expected: 'Імітація перевірки: `diagnose autoupdate versions` підтверджує активну базу Industrial Security DB, а `execute log display` фіксує дозволені операції читання `Modbus` від HMI та заблоковані несанкціоновані спроби запису без порушення циклічного трафіку PLC.',
      troubleshooting: [
        {
          symptom: 'Циклічна комунікація PLC (PROFINET / EtherNet/IP) отримує джитер або таймаути після включення FortiGate у розрив.',
          causes: [
            'Детерміновані протоколи реального часу L2 (наприклад, PROFINET RT/IRT) із бюджетом <10 мс були пропущені через CPU-інспекцію замість виділення нижче на промислових комутаторах.',
            'IPS-сенсор увімкнули в режимі блокування без попереднього збору базової поведінки HMI.'
          ],
          resolution: [
            'Залишайте детерміновані кільця вводу-виводу рівня 0/1 (PROFINET/MRP/PRP) на промислових комутаторах; розміщуйте Conduit FortiGate на межі комірки/ділянки (Level 2 <-> Level 3).',
            'Використовуйте `set action monitor` під час збору baseline та перевіряйте `diagnose sys session list`.'
          ]
        },
        {
          symptom: 'Сигнатури OT IPS не оновлюються на ізольованому (air-gapped) заводському FortiGate.',
          causes: [
            'Заводський FortiGate не має доступу до FortiGuard і не налаштований на локальний FortiManager або офлайн-пакет `.pkg` Industrial DB.'
          ],
          resolution: [
            'Розгорніть локальний FortiManager у DMZ рівня 3.5 як закритий FDS-сервер або завантажуйте підписані офлайн-пакети Industrial Signature через CLI/GUI.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Як сегментувати діючий заводський OT-сегмент із жорстко прошитими IP на PLC без перемаршрутизації?', a: 'Розгорніть FortiGate у режимі Virtual Wire Pair (VWP) прозоро на Layer 2 між комутатором комірки та розподілом. VWP не вимагає зміни IP-адрес або шлюзів на PLC, але забезпечує повний stateful-контроль, OT Application Control та IPS Virtual Patching.' },
        { q: 'Чому режим "Monitor Mode" обов’язковий перед активацією блокування в OT IPS чи Application Control?', a: 'Застарілі PLC і SCADA часто використовують нестандартні або вендорські послідовності Modbus/S7/OPC-UA. Негайне ввімкнення `block` може зупинити технологічний процес. Робота в `monitor` протягом повного виробничого циклу фіксує всі легітимні коди функцій до блокування.' },
        { q: 'Як архітектура FortiGate OT допомагає відповідати вимогам ЄС NIS2 Стаття 21 та IEC 62443?', a: 'Вона реалізує зони та кондуїти IEC 62443 з ізоляцією IT/OT DMZ (Purdue 3.5), забезпечує Virtual Patching для непатчених PLC, вимагає MFA/ZTNA для підрядників і передає протокольні журнали у FortiAnalyzer для аудиту та звітності NIS2.' }
      ],
      labExercise: {
        title: 'Лабораторна робота: OT-сегментація Virtual Wire Pair і блокування запису Modbus',
        objectives: [
          'Включити FortiGate Virtual Wire Pair між імітованими HMI та PLC.',
          'Зібрати baseline трафіку Modbus у режимі Monitor, а потім заблокувати несанкціоновані коди запису.'
        ],
        steps: [
          'Налаштуйте `VWP-CELL-A`, об’єднавши `port3` і `port4` в ізольованій лабораторії.',
          'Передайте імітовані запити Modbus Read Holding Registers (FC 03) і Write Single Register (FC 06) через VWP з `ips-sensor` у режимі `monitor`.',
          'Перемкніть правило несанкціонованого запису в `block`, повторіть обидва запити й переконайтеся, що FC 03 проходить, а FC 06 журналюється та відкидається.'
        ]
      }
    },
    {
      title: 'FortiGate OT / IEC 62443 / NIS2: segmentacja Zero-Trust, Virtual Patching i audyt',
      overview: 'Środowiska przemysłowe OT (SCADA, PLC, HMI) rzadko pozwalają na restart starszych sterowników w celu instalacji poprawek OS, lecz dyrektywa UE NIS2 i norma IEC 62443-3-3 wymagają ścisłej segmentacji Zones & Conduits, głębokiej inspekcji protokołów i niezmiennych logów audytowych. FortiGate OT Security Service (Modbus, DNP3, S7comm, OPC-UA, EtherNet/IP) umożliwia bezprzerwowe wdrożenie Virtual Wire Pair (VWP), blokowanie nieautoryzowanego zapisu oraz wirtualne łatanie (virtual patching).',
      keyConcepts: [
        { term: 'IEC 62443 Zones & Conduits (poziomy Purdue 0–3.5)', detail: 'Odwzoruj poziom Purdue 3.5 (IT/OT DMZ), poziom 3 (Historian/operacje) oraz poziomy 1–2 (komórki PLC/HMI) w odizolowanych VDOM lub strefach bezpieczeństwa FortiGate, dopuszczając wyłącznie jawnie zdefiniowane Conduits.' },
        { term: 'Virtual Wire Pair (przezroczyste wpięcie L2)', detail: 'Aby posegmentować płaską sieć produkcyjną bez zmiany adresów IP sterowników PLC lub bram domyślnych, wdróż FortiGate w trybie Virtual Wire Pair (VWP) w linii między przełącznikiem komórki a rdzeniem zakładu — z pełną inspekcją IPS/OT na L2.' },
        { term: 'Virtual Patching za pomocą sygnatur OT IPS', detail: 'Gdy PLC/HMI posiada znaną podatność CVE (np. w Siemens S7comm lub Rockwell EtherNet/IP), której nie można załatać do rocznego postoju zakładu, użyj sygnatur FortiGuard OT Security w `ips-sensor`, aby blokować exploity w locie.' },
        { term: 'Zgodność z NIS2 Artykuł 21 i dowody audytowe', detail: 'NIS2 wymaga MFA dla zdalnego dostępu dostawców, segmentacji sieci, zarządzania podatnościami i raportowania incydentów w 24h/72h. Połączenie FortiGate OT + FortiAnalyzer dostarcza niezmienne logi protokołowe i inwentaryzację zasobów.' }
      ],
      architectureDetails: [
        'Bezpieczny wzorzec wdrożenia OT: zawsze uruchamiaj nowe polityki OT IPS/Application Control w trybie **Monitor-only** (`set action monitor`) przez 14–30 dni, aby zarejestrować prawidłowe cykle odpytywania PLC i ruch stacji inżynierskiej (EWS) przed przełączeniem na `block`.',
        'Granulacja kodów funkcji: FortiGate OT Application Control odróżnia **Read** (`Modbus Read Holding Registers`) od **Write/Control** (`Modbus Write Single Coil`, `S7comm CPU Stop`). Zezwalaj HMI na odczyt, blokując zapis z każdego źródła poza autoryzowaną stacją EWS.',
        'Zasada IT/OT DMZ (Purdue 3.5): kończ cały zdalny dostęp serwisowy dostawców (ZTNA / jump-host z MFA) w DMZ poziomu 3.5 — nigdy nie zezwalaj na bezpośredni VPN/RDP z sieci biurowej IT lub internetu do podsieci PLC.'
      ],
      cliTitles: [
        'Polityka Virtual Wire Pair oraz OT IPS Virtual Patching',
        'Weryfikacja wykrywania zasobów OT, trafień IPS i logów audytowych NIS2'
      ],
      expected: 'Symulowana weryfikacja: `diagnose autoupdate versions` potwierdza aktywną bazę Industrial Security DB, a `execute log display` rejestruje dozwolone operacje odczytu `Modbus` z HMI oraz zablokowane nieautoryzowane próby zapisu bez zakłócania cyklicznego ruchu PLC.',
      troubleshooting: [
        {
          symptom: 'Cykliczna komunikacja PLC (PROFINET / EtherNet/IP) doświadcza jittera lub timeoutów po wpięciu FortiGate w tor.',
          causes: [
            'Deterministyczne protokoły czasu rzeczywistego L2 (np. PROFINET RT/IRT) z budżetem <10 ms zostały skierowane przez inspekcję CPU zamiast pozostawienia na przemysłowych przełącznikach poniżej.',
            'Czujnik IPS został włączony w trybie blokowania bez wcześniejszego zebrania bazy ruchu HMI.'
          ],
          resolution: [
            'Pozostaw deterministyczne pierścienie I/O poziomu 0/1 (PROFINET/MRP/PRP) na przełącznikach przemysłowych; umieść Conduit FortiGate na granicy komórki/obszaru (Level 2 <-> Level 3).',
            'Stosuj `set action monitor` podczas tworzenia baseline i sprawdzaj `diagnose sys session list`.'
          ]
        },
        {
          symptom: 'Sygnatury OT IPS nie dopasowują się ani nie aktualizują na odizolowanym (air-gapped) FortiGate w zakładzie.',
          causes: [
            'Zakładowy FortiGate nie ma łączności z FortiGuard i nie korzysta z lokalnego FortiManagera ani paczek offline `.pkg` Industrial DB.'
          ],
          resolution: [
            'Skonfiguruj lokalny FortiManager w DMZ poziomu 3.5 jako zamknięty serwer FDS lub wgrywaj podpisane paczki offline Industrial Signature przez CLI/GUI.'
          ]
        }
      ],
      interviewQA: [
        { q: 'Jak posegmentować istniejącą sieć OT ze sztywno wpisanymi adresami IP w PLC bez przestoju na zmianę routingu?', a: 'Wdróż FortiGate w trybie Virtual Wire Pair (VWP) przezroczystym na warstwie 2 między przełącznikiem komórki a dystrybucją. VWP nie wymaga zmiany adresów IP ani bram, zapewniając jednocześnie pełną zaporę stanową, OT Application Control i IPS Virtual Patching.' },
        { q: 'Dlaczego tryb "Monitor Mode" jest obowiązkowy przed włączeniem blokowania w OT IPS lub Application Control?', a: 'Starsze sterowniki PLC i systemy SCADA często używają niestandardowych sekwencji Modbus/S7/OPC-UA. Natychmiastowe włączenie `block` może zatrzymać proces produkcyjny. Praca w trybie `monitor` przez pełny cykl produkcyjny pozwala spisać legalne kody funkcji przed blokowaniem.' },
        { q: 'W jaki sposób architektura FortiGate OT wspiera wymagania dyrektywy UE NIS2 Artykuł 21 oraz IEC 62443?', a: 'Wymusza strefy i konduity IEC 62443 z izolacją IT/OT DMZ (Purdue 3.5), zapewnia Virtual Patching dla niełatanych PLC, wymusza MFA/ZTNA dla dostępu zdalnego dostawców oraz wysyła logi protokołowe do FortiAnalyzer dla audytu i raportowania NIS2.' }
      ],
      labExercise: {
        title: 'Laboratorium: Segmentacja OT Virtual Wire Pair i blokowanie zapisu Modbus',
        objectives: [
          'Wpiąć FortiGate Virtual Wire Pair między symulowany HMI i PLC.',
          'Zebrać baseline ruchu Modbus w trybie Monitor, a następnie zablokować nieautoryzowane kody zapisu.'
        ],
        steps: [
          'Skonfiguruj `VWP-CELL-A` łącząc `port3` i `port4` w izolowanym laboratorium.',
          'Prześlij symulowane żądania Modbus Read Holding Registers (FC 03) i Write Single Register (FC 06) przez VWP z `ips-sensor` w trybie `monitor`.',
          'Przełącz regułę nieautoryzowanego zapisu na `block`, powtórz oba żądania i potwierdź, że FC 03 przechodzi, a FC 06 jest logowany i odrzucany.'
        ]
      }
    }
  );
})();
