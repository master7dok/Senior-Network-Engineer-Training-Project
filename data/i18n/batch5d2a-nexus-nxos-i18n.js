// Batch 5D.2A Cisco Nexus & Data Center Networking Masterclass — Module C Localization (12 Topics: nexus-nxos-admin)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON/XML keys, protocol names, RFCs, IP addresses & acronyms in English.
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

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] ??= ukCat;
    ensureVendor('pl', vendorId).categories[id] ??= plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'nexus-dc-masterclass',
    {
      name: 'Cisco Nexus та мережі ЦОД: майстер-клас',
      summary:
        'Архітектура Cisco Nexus 9000 та NX-OS у ЦОД рівня Senior/Principal: модульна будова ОС, позасмугове керування Day-1, захист AAA/RBAC, атомарні checkpoint/rollback, телеметрія, програмованість NX-API, vPC та експлуатація фабрик EVPN VXLAN.'
    },
    {
      name: 'Cisco Nexus i sieci Data Center: kurs mistrzowski',
      summary:
        'Architektura Cisco Nexus 9000 i NX-OS w centrach danych na poziomie Senior/Principal: modułowa budowa OS, zarządzanie OOB Day-1, utwardzanie AAA/RBAC, atomowe checkpoint/rollback, telemetria, programowalność NX-API, vPC oraz operacje fabric EVPN VXLAN.'
    }
  );

  regSub(
    'cisco',
    'nexus-nxos-admin',
    {
      name: 'Основи адміністрування, безпеки та програмованості Cisco NX-OS',
      summary:
        'Модульна архітектура Linux/SysMgr/VSH у NX-OS, відмінності від IOS/IOS-XE, активація feature і ліцензування, ізоляція OOB mgmt0 VRF, AAA (TACACS+ RFC 8907/9887 та RADIUS), ролі RBAC, конфігураційні checkpoint, відкат сесій і відновлення з консолі, NTP/DNS/Syslog, SNMPv3 проти gNMI, NX-API JSON/XML та діагностика здоров’я системи.'
    },
    {
      name: 'Podstawy administracji, bezpieczeństwa i programowalności Cisco NX-OS',
      summary:
        'Modułowa architektura Linux/SysMgr/VSH w NX-OS, różnice względem IOS/IOS-XE, aktywacja feature i licencjonowanie, izolacja OOB mgmt0 VRF, AAA (TACACS+ RFC 8907/9887 i RADIUS), role RBAC, punkty kontrolne konfiguracji, wycofanie sesji i odzyskiwanie z konsoli, NTP/DNS/Syslog, SNMPv3 vs gNMI, NX-API JSON/XML oraz diagnostyka zdrowia systemu.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-nxos-cli-arch-fundamentals
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-cli-arch-fundamentals',
    {
      title: 'Основи CLI та модульної процесної архітектури NX-OS',
      designBrief:
        'Розбери будову ядра Linux у Cisco NX-OS, супервізію процесів SysMgr, обробку команд у Virtual Shell (VSH) та апаратну абстракцію на платформах Nexus 9000 для перевірки Day-1 та локалізації збоїв.',
      overview:
        'На відміну від монолітних образів IOS, де завдання control plane ділять спільний адресний простір, **Cisco NX-OS** працює поверх модифікованого **ядра Linux** із суворою POSIX-ізоляцією процесів. Кожен сервіс control plane — наприклад BGP, OSPF, LACP або vPC — виконується як окремий процес простору користувача під наглядом **System Manager (SysMgr)**. Інженери взаємодіють через **Virtual Shell (VSH)**, що транслює CLI-команди у структуровані міжпроцесні повідомлення (MTS) до окремих демонів, зберігаючи таблиці пересилання в ASIC під час ізольованих перезапусків процесів.',
      keyConcepts: [
        {
          term: 'Ядро Linux + незалежні демони простору користувача',
          detail:
            'Кожен протокол працює у власному захищеному віртуальному адресному просторі. Помилка пам’яті чи збій в ізольованому демоні на кшталт `lldp` або `cdp` не викликає автоматично kernel panic і не зупиняє непов’язані процеси маршрутизації, як-от `bgp`.'
        },
        {
          term: 'System Manager (SysMgr) та Persistent Storage Service (PSS)',
          detail:
            '`sysmgr` запускає, контролює за допомогою heartbeat-перевірок і перезапускає аварійні сервіси. Критичний стан виконання зберігається у **PSS** (Persistent Storage Service) в RAM/tmpfs, щоб перезапущений процес міг коректно відновити стан без розриву активних сусідств.'
        },
        {
          term: 'Virtual Shell (VSH) та Message Transaction Service (MTS)',
          detail:
            '`vsh` — основна CLI-оболонка NX-OS, відокремлена від нижньої оболонки `bash` (`run bash`). VSH розбирає команди, перевіряє права RBAC і передає запити конфігурації чи перегляду через черги **MTS** до цільових сервісів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Базова перевірка обладнання та ПЗ на етапі Day-1',
          detail:
            'Перед розгортанням фабрики чи L2/L3-конфігурацій інженери перевіряють цілісність образу, прошивку EPLD/BIOS, наявність ASIC лінійних карт та інвентаризацію серійних номерів через `show version` і `show module`. На фіксованих комутаторах TOR Nexus 9300 модуль 1 позначає інтегрований супервізор і ASIC пересилання; на модульних шасі 9500 супервізори та fabric-модулі відображаються окремими слотами.'
        },
        {
          title: 'Перезапуск процесів control plane проти апаратного пересилання',
          detail:
            'Оскільки програмування RIB/FIB перебуває в апаратних таблицях ASIC, відокремлених від процесів простору користувача, SysMgr може виконати stateful-перезапуск окремих сервісів, залишаючи data plane активним до завершення таймерів graceful restart.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнення `feature bash-shell` відкриває прямий доступ до root-утиліт Linux. Несанкціоновані зміни в просторах імен Linux, `/isan` або `/bootflash` здатні пошкодити сокети SysMgr, переповнити tmpfs (`df -h`) або обійти облік команд NX-OS RBAC. Обмежуйте `run bash` виключно для аварійної діагностики роллю `network-admin` із фіксацією кожної сесії.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо некритичний демон циклічно перезапускається або в `bash` відбулися несанкціоновані зміни, спершу зберіть `show processes` та `show system internal sysmgr service name <proc>`, вимкніть `no feature bash-shell` і відновіть чисту конфігурацію з попереднього checkpoint або заплануйте контрольоване перезавантаження з перевіреним `startup-config`.'
        }
      ],
      cliTitles: [
        'Базова перевірка версії NX-OS, модулів та стану SysMgr на Day-1 (Simulated evidence)',
        'Діагностика VSH та перевірка завантажувального образу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` показує 64-бітний образ NX-OS 10.4(x) (`nxos64-cs`), `show module` відображає статус `ok` / `active *` для платформи N9K-C93180YC-FX3, `show boot` підтверджує активну змінну bootflash, а `show cores` порожній — це підтверджує відсутність збоїв демонів під час запуску Day-1.',
      comparisonTable: {
        title: 'Монолітний IOS проти модульної процесної архітектури Cisco NX-OS',
        headers: ['Параметр', 'Класичний Cisco IOS', 'Cisco NX-OS (Nexus 9000)'],
        rows: [
          ['Ядро та модель пам’яті', 'Єдиний спільний адресний простір; кооперативний планувальник', 'Ядро Linux із витісняльною багатозадачністю та ізольованими процесами'],
          ['Радіус ураження збою', 'Критична помилка підсистеми зазвичай перезавантажує весь маршрутизатор', 'SysMgr ізолює та перезапускає окремий демон; PSS допомагає відновити стан'],
          ['CLI-оболонка', 'Інтегрований парсер IOS exec', 'Virtual Shell (VSH) поверх шини MTS IPC; опційний `bash-shell` для Linux'],
          ['Пересилання проти керування', 'Тісно зв’язані в ПЗ/CEF на застарілих платформах', 'Демони control plane програмують відокремлені апаратні таблиці ASIC'],
          ['Активація сервісів', 'Більшість протоколів скомпільовані й активуються за вимогою', 'Модульна команда `feature <name>` запускає демон лише після увімкнення']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Демон маршрутизації або L2 припиняє оновлювати сусідів, транзитний трафік спочатку триває, а в syslog з’являються повідомлення перезапуску SysMgr',
          causes: [
            'Тимчасовий витік пам’яті або затор у черзі MTS спричинив тайм-аут heartbeat SysMgr і дамп ядра процесу.',
            'Переповнення bootflash або `/var/sysmgr` tmpfs завадило запису checkpoint у PSS.'
          ],
          resolution: [
            'Виконайте `show cores`, `show processes log` та `show system internal mts buffers summary`, щоб визначити проблемний демон і чергу.',
            'Перевірте `show system resources` та `dir bootflash:`, видаліть старі core-файли або дампи перед зверненням до Cisco TAC із `show tech-support`.'
          ]
        },
        {
          symptom: 'CLI-сесії зависають на командах `show` або повертають `Service not responding` у VSH',
          causes: [
            'Цільовий демон заблокований в очікуванні відповіді IPC через MTS.',
            'Надмірне опитування control plane (наприклад, агресивні SNMP walk або неконтрольовані скрипти) перевантажує CPU VSH/SysMgr.'
          ],
          resolution: [
            'Перевірте `show processes cpu sort` та `show system internal sysmgr service all | include state`, щоб знайти завислі сервіси.',
            'Обмежте частоту зовнішнього опитування або перейдіть на model-driven streaming telemetry; перевірте захист черг через CoPP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит процесів NX-OS та завантажувального образу на Day-1',
        objectives: [
          'Перевірити готовність апаратної та програмної частини Nexus 9300 перед передачею в продакшен',
          'Дослідити межі сервісів SysMgr та стан буферів MTS'
        ],
        steps: [
          'Виконайте `show version`, `show module` і `show boot`, щоб підтвердити точний образ NX-OS 10.4(x) та змінну завантаження відповідно до еталона.',
          'Запустіть `show cores` і `show processes | count`, щоб зафіксувати чистий базовий стан процесів без core-дампів.',
          'Занотуйте вивід `show system resources` і `dir bootflash:` у чек-лист приймання Day-1 перед увімкненням маршрутизації чи фабрики.'
        ]
      },
      interviewQA: [
        {
          q: 'Як NX-OS ізолює збій протоколу інакше, ніж класичний монолітний Cisco IOS?',
          a: 'B1-B2: NX-OS запускає кожен протокол як окремий процес Linux, тому збій одного процесу не зупиняє весь комутатор. Детальніше рівня Senior: у NX-OS SysMgr контролює незалежні демони простору користувача поверх ядра Linux, а PSS зберігає контрольні точки стану. При нефатальному збої SysMgr перезапускає лише цей процес, поки апаратне пересилання ASIC триває протягом таймерів graceful restart.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке VSH і MTS у Cisco NX-OS?',
          a: 'B1-B2: VSH — це командна оболонка NX-OS, а MTS — внутрішня шина обміну повідомленнями між процесами. Детальніше рівня Senior: коли інженер вводить команди у VSH, оболонка перевіряє синтаксис і ролі RBAC, після чого обмінюється структурованими повідомленнями через Message Transaction Service (MTS) із цільовими демонами (`bgp`, `ethpm`). Переповнення черг MTS (`show system internal mts buffers summary`) — типова ознака перевантаження control plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `feature bash-shell` варто залишати вимкненим у штатному режимі експлуатації Nexus 9000?',
          a: 'B1-B2: Постійно увімкнений Linux bash розширює поверхню атаки та створює ризик випадкових змін в обхід захисних механізмів NX-OS. Детальніше рівня Senior: `run bash` відкриває стандартні інструменти файлової системи та процесів Linux в обхід валідації VSH і гранульованого обліку команд NX-OS. Необережне використання root чи sudo може заповнити tmpfs або порушити сокети SysMgr; вмикайте bash лише за заявкою або для аварійної діагностики.',
          difficulty: 'Principal'
        },
        {
          q: 'Які перевірки Day-1 підтверджують справність Nexus 9300 перед налаштуванням робочих VLAN і маршрутизації?',
          a: 'B1-B2: Перевірте версію NX-OS, статус модулів, змінну boot, вільне місце на bootflash і відсутність core-дампів. Детальніше рівня Senior: звірте `show version`, `show module` (`ok`), `show boot` (відповідність `boot nxos`), `show cores` (порожньо), `show environment` (живлення/вентилятори/температура) і `show system resources`, щоб виявити апаратні чи програмні дефекти до подачі продуктивного трафіку.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Podstawy CLI i modułowej architektury procesów NX-OS',
      designBrief:
        'Rozłóż na czynniki pierwsze podstawy jądra Linux w Cisco NX-OS, nadzór procesów SysMgr, przetwarzanie poleceń w Virtual Shell (VSH) oraz abstrakcję sprzętową na platformach Nexus 9000 pod kątem weryfikacji Day-1 i izolacji usterek.',
      overview:
        'W przeciwieństwie do monolitycznych obrazów IOS, w których zadania control plane współdzielą jedną przestrzeń pamięci, **Cisco NX-OS** działa na dostosowanym **jądrze Linux** ze ścisłą izolacją procesów POSIX. Każda usługa control plane — taka jak BGP, OSPF, LACP czy vPC — działa jako niezależny proces przestrzeni użytkownika nadzorowany przez **System Manager (SysMgr)**. Operatorzy pracują przez **Virtual Shell (VSH)**, który tłumaczy polecenia CLI na ustrukturyzowane komunikaty międzyprocesowe (MTS) do poszczególnych demonów, zachowując tablice przekazywania w ASIC podczas izolowanych restartów procesów.',
      keyConcepts: [
        {
          term: 'Jądro Linux + niezależne demony przestrzeni użytkownika',
          detail:
            'Każdy protokół działa we własnej chronionej wirtualnej przestrzeni adresowej. Błąd pamięci lub awaria izolowanego demona, takiego jak `lldp` lub `cdp`, nie wywołuje automatycznie kernel panic i nie zatrzymuje niepowiązanych procesów routingu, takich jak `bgp`.'
        },
        {
          term: 'System Manager (SysMgr) i Persistent Storage Service (PSS)',
          detail:
            '`sysmgr` uruchamia, monitoruje za pomocą sond heartbeat oraz restartuje uszkodzone usługi. Krytyczny stan runtime jest zapisywany w **PSS** (Persistent Storage Service) w pamięci RAM/tmpfs, dzięki czemu zrestartowany proces może odtworzyć stan bez zrywania aktywnych sąsiedztw.'
        },
        {
          term: 'Virtual Shell (VSH) i Message Transaction Service (MTS)',
          detail:
            '`vsh` to podstawowa powłoka CLI systemu NX-OS, odrębna od leżącej poniżej powłoki `bash` (`run bash`). VSH parsuje polecenia, sprawdza uprawnienia RBAC i wysyła żądania konfiguracyjne lub operacyjne przez kolejki **MTS** do docelowych usług.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bazowa weryfikacja sprzętu i oprogramowania Day-1',
          detail:
            'Przed wdrożeniem konfiguracji fabric lub Layer 2/3 operatorzy sprawdzają integralność obrazu, firmware EPLD/BIOS, obecność ASIC kart liniowych i numery seryjne przez `show version` oraz `show module`. Na stałych przełącznikach TOR Nexus 9300 moduł 1 oznacza zintegrowany supervisor i ASIC przekazywania; w obudowach modularnych 9500 supervisory i moduły fabric występują jako osobne sloty.'
        },
        {
          title: 'Restart procesu control plane vs przekazywanie sprzętowe',
          detail:
            'Ponieważ programowanie RIB/FIB znajduje się w sprzętowych tablicach ASIC odseparowanych od demonów przestrzeni użytkownika, SysMgr może wykonać stanowy restart wybranych usług, utrzymując aktywne przekazywanie data plane do wygaśnięcia timerów graceful restart.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włączenie `feature bash-shell` udostępnia niskopoziomowe narzędzia root systemu Linux. Nieautoryzowane zmiany w przestrzeniach nazw Linux, `/isan` lub `/bootflash` mogą uszkodzić gniazda SysMgr, zapełnić tmpfs (`df -h`) lub ominąć rozliczanie NX-OS RBAC. Ogranicz `run bash` wyłącznie do diagnostyki awaryjnej dla roli `network-admin` i audytuj każdą sesję.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli niekrytyczny demon wpada w pętlę restartów lub w `bash` zaszła nieautoryzowana zmiana, najpierw zbierz `show processes` i `show system internal sysmgr service name <proc>`, wyłącz `no feature bash-shell` i przywróć czysty stan z poprzedniego checkpointu lub zaplanuj kontrolowany reload ze zweryfikowanego `startup-config`.'
        }
      ],
      cliTitles: [
        'Bazowe sprawdzenie wersji NX-OS, modułów i SysMgr w dniu Day-1 (Simulated evidence)',
        'Diagnostyka VSH oraz weryfikacja obrazu startowego (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` zgłasza 64-bitowy obraz NX-OS 10.4(x) (`nxos64-cs`), `show module` pokazuje status `ok` / `active *` dla platformy N9K-C93180YC-FX3, `show boot` potwierdza aktywną zmienną bootflash, a `show cores` jest puste — potwierdzając brak awarii demonów przy starcie Day-1.',
      comparisonTable: {
        title: 'Monolityczny IOS vs modułowa architektura procesów Cisco NX-OS',
        headers: ['Wymiar', 'Klasyczny Cisco IOS', 'Cisco NX-OS (Nexus 9000)'],
        rows: [
          ['Model jądra i pamięci', 'Jedna wspólna przestrzeń pamięci; szeregowanie kooperacyjne', 'Jądro Linux z wywłaszczaniem i izolowanymi procesami przestrzeni użytkownika'],
          ['Promień rażenia awarii', 'Poważny błąd podsystemu zwykle restartuje cały router', 'SysMgr izoluje i restartuje pojedynczego demona; PSS wspiera odtworzenie stanu'],
          ['Powłoka CLI', 'Zintegrowany parser IOS exec', 'Virtual Shell (VSH) nad szyną MTS IPC; opcjonalny `bash-shell` dla Linux'],
          ['Przekazywanie vs sterowanie', 'Ściśle sprzężone w oprogramowaniu/CEF na starszych platformach', 'Demony control plane programują odseparowane tablice sprzętowe ASIC'],
          ['Aktywacja usług', 'Większość protokołów wkompilowana i gotowa na żądanie', 'Modułowe `feature <name>` uruchamiające demony dopiero po aktywacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Demon routingu lub L2 przestaje aktualizować sąsiadów przy początkowo działającym ruchu tranzytowym, po czym w syslogu pojawiają się komunikaty restartu SysMgr',
          causes: [
            'Przejściowy wyciek pamięci lub zator kolejki MTS wywołał timeout heartbeat SysMgr i zrzut core procesu.',
            'Wyczerpanie miejsca na bootflash lub `/var/sysmgr` tmpfs uniemożliwiło zapis punktów kontrolnych PSS.'
          ],
          resolution: [
            'Uruchom `show cores`, `show processes log` oraz `show system internal mts buffers summary`, aby wskazać wadliwego demona i kolejkę.',
            'Sprawdź `show system resources` oraz `dir bootflash:`, usuń stare pliki core lub przechwyty przed zgłoszeniem do Cisco TAC z `show tech-support`.'
          ]
        },
        {
          symptom: 'Sesje CLI zawieszają się na poleceniach `show` lub zwracają `Service not responding` w VSH',
          causes: [
            'Docelowy demon usługi jest zablokowany w oczekiwaniu na odpowiedź IPC przez MTS.',
            'Nadmierne odpytywanie control plane (np. agresywne SNMP walk lub nieograniczone skrypty) wysyca CPU VSH/SysMgr.'
          ],
          resolution: [
            'Sprawdź `show processes cpu sort` oraz `show system internal sysmgr service all | include state`, aby zidentyfikować zawieszone usługi.',
            'Ogranicz częstotliwość zewnętrznego odpytywania lub przejdź na model-driven streaming telemetry; zweryfikuj ochronę kolejek przez CoPP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt procesów NX-OS i obrazu startowego w dniu Day-1',
        objectives: [
          'Zweryfikować gotowość sprzętu i oprogramowania na przełączniku Nexus 9300 przed oddaniem do produkcji',
          'Zbadać granice usług SysMgr oraz kondycję buforów MTS'
        ],
        steps: [
          'Uruchom `show version`, `show module` i `show boot`, aby potwierdzić dokładny plik obrazu NX-OS 10.4(x) oraz zmienną boot zgodną ze złotym standardem.',
          'Wykonaj `show cores` oraz `show processes | count`, aby ustalić czysty stan bazowy procesów bez zrzutów core.',
          'Zapisz wynik `show system resources` i `dir bootflash:` w liście kontrolnej przekazania Day-1 przed aktywacją routingu lub fabricu.'
        ]
      },
      interviewQA: [
        {
          q: 'W jaki sposób NX-OS izoluje awarię protokołu inaczej niż klasyczny monolityczny Cisco IOS?',
          a: 'B1-B2: NX-OS uruchamia każdy protokół jako osobny proces Linux, więc awaria jednego procesu nie zatrzymuje całego przełącznika. Szczegóły Senior: w NX-OS SysMgr nadzoruje niezależne demony przestrzeni użytkownika nad jądrem Linux, a PSS przechowuje punkty kontrolne stanu. W razie niefatalnej awarii SysMgr restartuje tylko dany proces, podczas gdy przekazywanie sprzętowe ASIC trwa do wygaśnięcia timerów graceful restart.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym są VSH i MTS w Cisco NX-OS?',
          a: 'B1-B2: VSH to powłoka wiersza poleceń NX-OS, a MTS to wewnętrzna szyna komunikatów między procesami. Szczegóły Senior: gdy inżynier wpisuje polecenia w VSH, powłoka weryfikuje składnię i role RBAC, a następnie wymienia ustrukturyzowane komunikaty przez Message Transaction Service (MTS) z docelowymi demonami (`bgp`, `ethpm`). Zablokowane kolejki MTS (`show system internal mts buffers summary`) to klasyczny objaw przeciążenia control plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `feature bash-shell` powinien pozostać wyłączony w stabilnej produkcji Nexus 9000?',
          a: 'B1-B2: Pozostawienie włączonego basha Linux zwiększa powierzchnię ataku i grozi przypadkowymi zmianami z pominięciem zabezpieczeń NX-OS. Szczegóły Senior: `run bash` udostępnia standardowe narzędzia systemu plików i procesów Linux, które omijają walidację składni VSH oraz szczegółowe rozliczanie poleceń NX-OS. Nieostrożne użycie root lub sudo może zapełnić tmpfs albo uszkodzić gniazda SysMgr; włączaj go wyłącznie w ramach zmiany lub diagnostyki awaryjnej.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie sprawdzenia Day-1 potwierdzają sprawność Nexus 9300 przed konfiguracją produkcyjnych sieci VLAN i routingu?',
          a: 'B1-B2: Zweryfikuj wersję NX-OS, status modułów, zmienną boot, wolne miejsce na bootflash oraz brak zrzutów core. Szczegóły Senior: sprawdź `show version`, `show module` (`ok`), `show boot` (zgodne z `boot nxos`), `show cores` (puste), `show environment` (zasilacze/wentylatory/temperatura) oraz `show system resources`, aby wykryć usterki sprzętu lub obrazu przed podłączeniem ruchu produkcyjnego.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 2. nx5d2a-nxos-vs-ios-iosxe
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-vs-ios-iosxe',
    {
      title: 'NX-OS проти IOS та IOS-XE: як уникнути пасток інженерів Catalyst',
      designBrief:
        'Усуньте типові помилки переходу з Catalyst на Nexus: `copy run start` проти `wr`, початковий стан `switchport`, семантику команди `no`, `vrf context` та виділений інтерфейс OOB `mgmt0`.',
      overview:
        'Досвідчені інженери Catalyst IOS/IOS-XE нерідко спричиняють збої на комутаторах Nexus у перший день через звичні команди, які поводяться інакше або відсутні. У **NX-OS** усталено немає `write memory`, порти Ethernet на багатьох моделях Nexus 9000 за замовчуванням працюють у режимі **Layer 3 (`no switchport`)** або вимкнені, команда `no` очищує параметри строго в межах ієрархії, VRF оголошуються через **`vrf context`**, а OOB-керування живе у виділеному **`vrf management`** на **`interface mgmt0`**.',
      keyConcepts: [
        {
          term: 'Збереження конфігурації (`copy running-config startup-config` проти `wr`)',
          detail:
            'NX-OS не має вбудованої команди `write memory` (хоча інколи створюють CLI-аліас — ніколи не покладайтеся на аліаси у скриптах автоматизації чи відновленні через консоль). Завжди виконуйте `copy running-config startup-config` і перевіряйте збереження.'
        },
        {
          term: 'Режим порту за замовчуванням (`switchport` проти `no switchport`) і семантика `no`',
          detail:
            'На відміну від комутаторів доступу Catalyst, де порти стартують у L2 `switchport`, інтерфейси Nexus 9000 часто завантажуються в L3-режимі (глобально керується `system default switchport`) і у стані `shutdown`. Ба більше, `no <feature>` стирає весь блок конфігурації цієї функції, а не просто ставить його на паузу.'
        },
        {
          term: '`vrf context` та розділення виділеного `mgmt0`',
          detail:
            'IOS/IOS-XE використовує `vrf definition <name>` і `ip vrf forwarding <name>`. NX-OS визначає VRF через `vrf context <name>` та прив’язує інтерфейси командою `vrf member <name>` до призначення `ip address` (зміна VRF стирає IP-адреси інтерфейсу).'
        }
      ],
      architectureDetails: [
        {
          title: 'Іменування інтерфейсів, Port-Channel та підводні камені `switchport`',
          detail:
            'NX-OS одноманітно іменує порти 10G/25G/100G як `Ethernet1/1` (`e1/1`) замість `GigabitEthernet` чи `TenGigabitEthernet`. Застосування `vrf member` після `ip address` видаляє IP-адресу в NX-OS — завжди задавайте спочатку `no switchport` і `vrf member`, а вже потім IPv4/IPv6-адресацію.'
        },
        {
          title: 'Прихована конфігурація та `show running-config all`',
          detail:
            'NX-OS приховує багато налаштувань за замовчуванням у `show running-config`, зокрема `system default switchport` або профілі CoPP. Використання `show running-config all` і `show running-config <feature>` запобігає хибним припущенням щодо режимів інтерфейсу та таймерів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Виконання `no feature vpc`, `no feature bgp` або `no feature ospf` у NX-OS миттєво завершує роботу демона і видаляє кожен пов’язаний рядок із `running-config` — включно з прив’язками vPC на port-channel та сесіями сусідів BGP. Ніколи не вводьте `no feature` для швидкого «перезапуску»; натомість використовуйте `restart <process>` або `shutdown` у межах погодженого вікна змін.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною `system default switchport`, приналежності VRF або вимкненням будь-якої `feature` створіть іменований checkpoint (`checkpoint pre-catalyst-cutover`). Якщо IP-прив’язки або блоки протоколів зникли несподівано, виконайте `rollback running-config checkpoint pre-catalyst-cutover` замість ручного повторного введення.'
        }
      ],
      cliTitles: [
        'Послідовність налаштування L3-порту й VRF у NX-OS проти IOS-XE (Simulated evidence)',
        'Перевірка параметрів за замовчуванням `show running-config all` та L2 switchport (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Ethernet1/49` має `no switchport`, активну приналежність до `CORP-PROD` та збережену адресу `10.10.1.2/30`, бо `vrf member` введено перед `ip address`. Команда `copy running-config startup-config` завершується з `[########################################] 100%`.',
      comparisonTable: {
        title: 'Матриця операційного синтаксису Cisco IOS / IOS-XE проти Cisco NX-OS',
        headers: ['Завдання / Концепція', 'Cisco IOS / IOS-XE (Catalyst)', 'Cisco NX-OS (Nexus 9000)'],
        rows: [
          ['Збереження конфігурації', '`write memory` або `copy run start`', '`copy running-config startup-config` (без вбудованого `wr`)'],
          ['Визначення VRF', '`vrf definition PROD`', '`vrf context PROD`'],
          ['Прив’язка інтерфейсу до VRF', '`vrf forwarding PROD`', '`vrf member PROD` (має передувати `ip address`)'],
          ['Режим порту за замовчуванням', 'L2 `switchport` на комутаторах Catalyst', 'Часто L3 (`no switchport`), якщо не задано `system default switchport`'],
          ['Увімкнення протоколу', 'Завжди доступне (`router bgp`)', 'Спершу потрібна активація модуля (`feature bgp`)'],
          ['Ризик вимкнення протоколу', '`no router bgp` видаляє блок BGP', '`no feature bgp` зупиняє демон і стирає весь BGP глобально'],
          ['OOB-керування', '`GigabitEthernet0/0` у `Mgmt-vrf`', '`interface mgmt0` постійно у `vrf context management`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IPv4-адреса інтерфейсу тихо зникає одразу після призначення `vrf member`',
          causes: [
            'Інженер налаштував `ip address` до `vrf member <name>` за звичкою з IOS-XE, не врахувавши, що NX-OS очищає L3-адреси при зміні VRF.',
            'Скрипт автоматизації застосував `ip address` і `vrf member` у неправильному порядку.'
          ],
          resolution: [
            'Повторно задайте спершу `vrf member <name>`, а потім `ip address <addr>/<mask>`.',
            'Перевірте шаблони автоматизації, щоб детерміновано дотримуватися порядку `no switchport` -> `vrf member` -> `ip address` -> `no shutdown`.'
          ]
        },
        {
          symptom: 'Комутатор втрачає всю конфігурацію BGP/vPC після того, як інженер виконав `no feature vpc` або `no feature bgp` для «скидання» сусіда',
          causes: [
            'Помилкове сприйняття `no feature` як м’якого скидання замість повного демонтажу демона й очищення конфігурації.',
            'Перед діагностикою не було збережено checkpoint.'
          ],
          resolution: [
            'Негайно відновіть стан через `rollback running-config checkpoint <name>` за наявності контрольної точки або звірте `startup-config` через `show diff rollback-patch startup-config running-config`.',
            'Стандартизуйте `clear bgp ... soft` або `shutdown` на рівні сусіда/домену замість `no feature`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Безпечний переклад конфігурації з IOS-XE у NX-OS',
        objectives: [
          'Конвертувати VRF-аплінк і транковий порт доступу Catalyst IOS-XE у коректний синтаксис NX-OS',
          'Перевірити збереження конфігурації без залежності від аліасу `wr`'
        ],
        steps: [
          'Створіть `checkpoint pre-drill` перед редагуванням будь-якого інтерфейсу.',
          'Налаштуйте `vrf context LAB-VRF` і прив’яжіть `Ethernet1/49` у суворому порядку `no switchport`, `vrf member LAB-VRF`, `ip address 198.51.100.2/30`, `no shutdown`.',
          'Перевірте `show running-config interface Ethernet1/49`, збережіть через `copy running-config startup-config` і переконайтеся у відсутності розбіжностей зі startup.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому зміна `vrf member` на активному L3-інтерфейсі NX-OS спричиняє миттєву втрату зв’язності?',
          a: 'B1-B2: Призначення VRF автоматично видаляє поточну IP-адресу інтерфейсу в NX-OS. Детальніше рівня Senior: подібно до IOS-XE `vrf forwarding`, NX-OS ізолює таблиці маршрутизації за VRF-контекстом і очищує `ip address` / `ipv6 address` під час зміни `vrf member`. Завжди об’єднуйте `no switchport`, `vrf member <vrf>` і `ip address` послідовно в одній атомарній зміні.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому операційна небезпека виконання `no feature bgp` або `no feature vpc` під час живої діагностики?',
          a: 'B1-B2: Ця команда повністю видаляє конфігурацію протоколу по всьому комутатору, а не тимчасово призупиняє його. Детальніше рівня Senior: `no feature <name>` наказує SysMgr зупинити демон і стерти кожен залежний блок із `running-config`, включно із сусідами, route-map чи vPC-прив’язками port-channel. Завжди використовуйте `shutdown` на сусіді або команди `clear`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як перевірити, чи Nexus 9000 усталено переводить нові порти в Layer 2 чи в Layer 3?',
          a: 'B1-B2: Перевірте `show running-config all` на наявність `system default switchport`. Детальніше рівня Senior: NX-OS приховує глобальні налаштування за замовчуванням у стандартному `show running-config`. Перегляд `show running-config all | include switchport` покаже, чи активні `system default switchport` і `system default switchport shutdown`, до підключення кабелів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому робочі інструкції повинні забороняти покладатися на `cli alias name wr copy running-config startup-config`?',
          a: 'B1-B2: Користувацькі аліаси відсутні на щойно очищених комутаторах або в аварійних образах консолі. Детальніше рівня Senior: опора на аліас `wr` ламає автоматизацію та м’язову пам’ять під час заміни RMA чи відновлення через `loader>`. Закріплення стандартної команди `copy running-config startup-config` гарантує передбачувану роботу на кожному комутаторі Nexus.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'NX-OS vs IOS i IOS-XE: jak uniknąć pułapek inżynierów Catalyst',
      designBrief:
        'Wyeliminuj kosztowne błędy przejścia z Catalyst na Nexus obejmujące `copy run start` vs `wr`, domyślny tryb `switchport`, semantykę `no`, `vrf context` oraz dedykowany interfejs OOB `mgmt0`.',
      overview:
        'Doświadczeni inżynierowie Catalyst IOS/IOS-XE często powodują przestoje Day-1 na przełącznikach Nexus, ponieważ znane polecenia działają inaczej lub nie istnieją. W **NX-OS** brakuje domyślnie `write memory`, porty Ethernet na wielu platformach Nexus 9000 startują w trybie **Layer 3 (`no switchport`)** lub wyłączone, polecenie `no` usuwa konfigurację ściśle według hierarchii, VRF definiuje się przez **`vrf context`**, a zarządzanie OOB znajduje się w dedykowanym **`vrf management`** na **`interface mgmt0`**.',
      keyConcepts: [
        {
          term: 'Zapis konfiguracji (`copy running-config startup-config` vs `wr`)',
          detail:
            'NX-OS nie posiada wbudowanego polecenia `write memory` (choć czasem tworzy się alias CLI — nigdy nie polegaj na aliasach w skryptach automatyzacji ani odzyskiwaniu przez konsolę). Zawsze używaj `copy running-config startup-config` i weryfikuj zapis.'
        },
        {
          term: 'Domyślny tryb portu (`switchport` vs `no switchport`) oraz semantyka `no`',
          detail:
            'W odróżnieniu od przełączników dostępowych Catalyst, gdzie porty startują w L2 `switchport`, interfejsy Nexus 9000 często startują w trybie trasowanym L3 (steruje tym globalnie `system default switchport`) oraz w stanie `shutdown`. Ponadto `no <feature>` kasuje cały blok konfiguracji danej funkcji — a nie tylko go wstrzymuje.'
        },
        {
          term: '`vrf context` i odseparowany `mgmt0`',
          detail:
            'IOS/IOS-XE używa `vrf definition <name>` oraz `ip vrf forwarding <name>`. NX-OS tworzy VRF przez `vrf context <name>` i przypisuje interfejsy poleceniem `vrf member <name>` przed nadaniem `ip address` (zmiana VRF czyści adresację IP interfejsu).'
        }
      ],
      architectureDetails: [
        {
          title: 'Nazewnictwo interfejsów, Port-Channel i pułapki `switchport`',
          detail:
            'NX-OS nazywa porty 10G/25G/100G jednolicie jako `Ethernet1/1` (`e1/1`) zamiast `GigabitEthernet` czy `TenGigabitEthernet`. Wpisanie `vrf member` po `ip address` usuwa adres IP w NX-OS — zawsze ustaw najpierw `no switchport` i `vrf member`, a dopiero potem adresację IPv4/IPv6.'
        },
        {
          title: 'Ukryta konfiguracja i `show running-config all`',
          detail:
            'NX-OS ukrywa wiele ustawień domyślnych w `show running-config`, w tym `system default switchport` lub profile CoPP. Korzystanie z `show running-config all` i `show running-config <feature>` zapobiega błędnym założeniom dotyczącym trybu portów czy timerów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wykonanie `no feature vpc`, `no feature bgp` lub `no feature ospf` w NX-OS natychmiast zatrzymuje demona i usuwa każdą zależną linię z `running-config` — w tym powiązania port-channel vPC oraz sesje sąsiadów BGP. Nigdy nie używaj `no feature` jako szybkiego „restartu”; stosuj `restart <process>` lub `shutdown` w zatwierdzonym oknie serwisowym.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą `system default switchport`, przypisania VRF lub wyłączeniem jakiejkolwiek `feature` utwórz nazwany checkpoint (`checkpoint pre-catalyst-cutover`). Jeśli przypisania IP lub sekcje protokołów znikną niespodziewanie, uruchom `rollback running-config checkpoint pre-catalyst-cutover` zamiast ręcznego odtwarzania komend.'
        }
      ],
      cliTitles: [
        'Sekwencja konfiguracji portu L3 i VRF w NX-OS vs IOS-XE (Simulated evidence)',
        'Weryfikacja domyślnych ustawień `show running-config all` i L2 switchport (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Ethernet1/49` ma ustawione `no switchport`, aktywną przynależność do `CORP-PROD` oraz zachowany adres `10.10.1.2/30`, ponieważ `vrf member` poprzedziło `ip address`. Polecenie `copy running-config startup-config` kończy się komunikatem `[########################################] 100%`.',
      comparisonTable: {
        title: 'Macierz składni operacyjnej Cisco IOS / IOS-XE vs Cisco NX-OS',
        headers: ['Zadanie / Pojęcie', 'Cisco IOS / IOS-XE (Catalyst)', 'Cisco NX-OS (Nexus 9000)'],
        rows: [
          ['Zapis konfiguracji', '`write memory` lub `copy run start`', '`copy running-config startup-config` (brak natywnego `wr`)'],
          ['Definicja VRF', '`vrf definition PROD`', '`vrf context PROD`'],
          ['Przypisanie interfejsu do VRF', '`vrf forwarding PROD`', '`vrf member PROD` (musi poprzedzać `ip address`)'],
          ['Domyślny tryb portu', 'L2 `switchport` na przełącznikach Catalyst', 'Często L3 (`no switchport`), jeśli brak `system default switchport`'],
          ['Włączenie protokołu', 'Zawsze dostępne (`router bgp`)', 'Wymaga najpierw aktywacji modułu (`feature bgp`)'],
          ['Ryzyko wyłączenia protokołu', '`no router bgp` kasuje sekcję BGP', '`no feature bgp` ubija demona i usuwa cały BGP globalnie'],
          ['Zarządzanie OOB', '`GigabitEthernet0/0` w `Mgmt-vrf`', '`interface mgmt0` trwale w `vrf context management`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Adres IPv4 interfejsu znika po cichu natychmiast po przypisaniu `vrf member`',
          causes: [
            'Inżynier skonfigurował `ip address` przed `vrf member <name>` z przyzwyczajenia z IOS-XE, nie pamiętając, że NX-OS usuwa adresację L3 przy zmianie VRF.',
            'Skrypt automatyzacji zastosował `ip address` i `vrf member` w złej kolejności.'
          ],
          resolution: [
            'Skonfiguruj ponownie najpierw `vrf member <name>`, a następnie `ip address <addr>/<mask>`.',
            'Zweryfikuj szablony, aby deterministycznie wymuszały kolejność `no switchport` -> `vrf member` -> `ip address` -> `no shutdown`.'
          ]
        },
        {
          symptom: 'Przełącznik traci całą konfigurację BGP/vPC po wpisaniu `no feature vpc` lub `no feature bgp` w celu „zresetowania” sąsiada',
          causes: [
            'Pomylenie `no feature` z łagodnym resetem sesji zamiast pełnego zamknięcia demona i wyczyszczenia konfiguracji.',
            'Brak zapisanego punktu kontrolnego przed rozpoczęciem diagnostyki.'
          ],
          resolution: [
            'Odzyskaj stan natychmiast przez `rollback running-config checkpoint <name>`, jeśli istnieje, lub porównaj `startup-config` przez `show diff rollback-patch startup-config running-config`.',
            'Ustandaryzuj `clear bgp ... soft` albo `shutdown` na poziomie sąsiada/domeny zamiast `no feature`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezpieczne tłumaczenie konfiguracji IOS-XE na NX-OS',
        objectives: [
          'Przełożyć uplink VRF i port trunkowy Catalyst IOS-XE na poprawną składnię NX-OS',
          'Zweryfikować trwałość konfiguracji bez polegania na aliasie `wr`'
        ],
        steps: [
          'Utwórz `checkpoint pre-drill` przed edycją jakiegokolwiek interfejsu.',
          'Skonfiguruj `vrf context LAB-VRF` i przypisz `Ethernet1/49` w ścisłej kolejności `no switchport`, `vrf member LAB-VRF`, `ip address 198.51.100.2/30`, `no shutdown`.',
          'Sprawdź `show running-config interface Ethernet1/49`, zapisz przez `copy running-config startup-config` i upewnij się, że brak różnic względem startup.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego zmiana `vrf member` na istniejącym interfejsie L3 w NX-OS powoduje natychmiastową utratę łączności?',
          a: 'B1-B2: Przypisanie interfejsu do VRF automatycznie usuwa jego adres IP w NX-OS. Szczegóły Senior: podobnie jak `vrf forwarding` w IOS-XE, NX-OS rozdziela tablice routingu według kontekstu VRF i czyści `ip address` / `ipv6 address` przy zmianie `vrf member`. Zawsze wykonuj `no switchport`, `vrf member <vrf>` i `ip address` sekwencyjnie w jednej zmianie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko operacyjne niesie wykonanie `no feature bgp` lub `no feature vpc` podczas diagnostyki na żywo?',
          a: 'B1-B2: Usuwa całą konfigurację tego protokołu na całym przełączniku, a nie tylko chwilowo go zatrzymuje. Szczegóły Senior: `no feature <name>` nakazuje SysMgr zakończyć demona i skasować wszystkie zależne sekcje z `running-config`, w tym sąsiadów, route-mapy oraz powiązania port-channel vPC. Zamiast tego używaj `shutdown` na sąsiedzie lub poleceń `clear`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak sprawdzić, czy Nexus 9000 domyślnie ustawia porty w Layer 2 czy Layer 3 po wyjęciu z pudełka?',
          a: 'B1-B2: Sprawdź `show running-config all` pod kątem `system default switchport`. Szczegóły Senior: NX-OS ukrywa domyślne ustawienia globalne w zwykłym `show running-config`. Podgląd `show running-config all | include switchport` ujawnia, czy `system default switchport` i `system default switchport shutdown` są aktywne przed podłączeniem okablowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego procedury produkcyjne powinny zakazywać polegania na `cli alias name wr copy running-config startup-config`?',
          a: 'B1-B2: Własne aliasy nie istnieją na wyczyszczonych przełącznikach ani w obrazach ratunkowych z konsoli. Szczegóły Senior: poleganie na aliasie `wr` tworzy kruche skrypty i błędy pamięci mięśniowej podczas wymian RMA lub odzyskiwania z `loader>`. Wymuszanie natywnego `copy running-config startup-config` gwarantuje spójne zachowanie na każdym Nexusie.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. nx5d2a-nxos-feature-activation
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-feature-activation',
    {
      title: 'Активація функцій (feature), залежності та поведінка ліцензування',
      designBrief:
        'Керуйте набором модульних демонів NX-OS через `feature` і `feature-set`, враховуйте міжфункціональні залежності (`lacp`, `vpc`, `bgp`, `nxapi`) та контролюйте статуси відповідності Smart Licensing.',
      overview:
        'NX-OS застосовує процесну модель **активації за вимогою**: протоколи та сервіси не запускають демонів простору користувача і не відкривають відповідний синтаксис CLI до явного ввімкнення через `feature <name>` або `install feature-set <name>`. Розуміння **попередніх залежностей функцій** (наприклад, `feature lacp` для LACP port-channel, `feature interface-vlan` для SVI та `feature nv overlay` для VXLAN) разом із правилами **Honor / Smart Licensing** запобігає затримкам запуску на Day-1 і порушенням аудиту.',
      keyConcepts: [
        {
          term: '`show feature` та модульний запуск демонів',
          detail:
            'Команда `show feature` виводить кожну доступну функцію, номер її екземпляра та стан `enabled`/`disabled`. Увімкнення `feature ospf`, `feature bgp` чи `feature nxapi` динамічно запускає відповідний процес SysMgr і розблоковує його гілку конфігурації.'
        },
        {
          term: 'Міжфункціональні залежності та `feature-set`',
          detail:
            'Багато можливостей Nexus вимагають багаторівневих передумов: маршрутизація SVI потребує `feature interface-vlan`; active-active vPC port-channel зазвичай вимагають `feature vpc` + `feature lacp`; фабрики EVPN VXLAN потребують `feature bgp`, `feature nv overlay` та `nv overlay evpn`.'
        },
        {
          term: 'Cisco Smart Licensing Using Policy (SLP) і режим Honor',
          detail:
            'Сучасні комутатори NX-OS 10.x перевіряють права на рівні Advantage/Essentials/Premier через **Smart Licensing Using Policy (SLP)** або класичний Smart Licensing. Багато функцій працюють із попередженнями honor/compliance залежно від рівня, а телеметрія фіксує фактичне споживання (`show license usage`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Мінімальна поверхня атаки та споживання пам’яті',
          detail:
            'Залишення невикористовуваних функцій вимкненими (`telnetServer`, `http-server`, `rip`, `eigrp`, `bash-shell`) заощаджує RAM control plane, зменшує трафік MTS IPC і звужує поверхню атаки комутатора під час перевірок вразливостей.'
        },
        {
          title: 'Рівні ліцензій у впровадженнях Nexus 9000',
          detail:
            'Базова L2-комутація, LACP і статична маршрутизація входять до нижчих рівнів; повноцінні OSPF/BGP/PIM/VXLAN EVPN вимагають Data Center Networking Essentials або Advantage (`show license usage`). Завжди перевіряйте наявність ліцензій у Cisco Smart Software Manager (CSSM) до активації функцій Advantage у продакшені.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Деактивація функції (`no feature <name>`) не просто зупиняє процес — вона назавжди видаляє всі залежні налаштування з `running-config` і розриває активне пересилання (наприклад, `no feature interface-vlan` знищує всі SVI). Крім того, окремі зміни розподілу TCAM (`hardware access-list tcam region`) потребують перезавантаження комутатора для набуття чинності.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Збережіть `checkpoint pre-feature-change` і вивід `show feature > bootflash:pre-feature.txt` перед зміною будь-яких функцій. Якщо активація нової функції спричинила несподіване навантаження на пам’ять або попередження ліцензування, вимикайте лише щойно додану функцію за відсутності робочих залежностей або відкотіться до `pre-feature-change`.'
        }
      ],
      cliTitles: [
        'Стандартний профіль активації функцій Nexus 9000 на Day-1 (Simulated evidence)',
        'Перевірка стану функцій та відповідності Smart Licensing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature | include enabled` показує `bgp`, `interface-vlan`, `lacp`, `lldp`, `nxapi`, `ospf` та `vpc` у стані `enabled`, тоді як `telnet` лишається `disabled`. `show license status` підтверджує звітування політики SLP без блокувань оціночного періоду.',
      comparisonTable: {
        title: 'Типові функції NX-OS, призначення та ключові залежності',
        headers: ['Команда функції', 'Демон / Роль', 'Ключова передумова / Застереження'],
        rows: [
          ['`feature interface-vlan`', 'Створює L3 SVI (`interface VlanX`)', 'Потрібна до створення будь-якої IP-адреси шлюзу SVI'],
          ['`feature lacp`', 'Вмикає IEEE 802.3ad LACP', 'Необхідна для `channel-group X mode active`'],
          ['`feature vpc`', 'Вмикає домен Virtual PortChannel', 'Потребує `mgmt0` або L3 keepalive + peer-link'],
          ['`feature bgp`', 'Запускає демон маршрутизації BGP', 'У фабриках поєднується з `nv overlay evpn`'],
          ['`feature nxapi`', 'Відкриває REST/JSON-RPC API через HTTPS', 'Прив’яжіть TLS-сертифікат та обмежте ACL/mgmt VRF'],
          ['`feature telnet`', 'Застаріле відкрите керування', 'Має залишатися вимкненим у захищеному продакшені']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CLI відхиляє `interface Vlan100` або `channel-group 10 mode active` з помилкою `Invalid command` на етапі Day-1',
          causes: [
            'Функції `feature interface-vlan` або `feature lacp` ще не активовані.',
            'Шаблон конфігурації намагався застосувати інтерфейсні блоки до глобальних рядків `feature`.'
          ],
          resolution: [
            'Виконайте `show feature | include vlan|lacp`, щоб перевірити статус активації.',
            'Розміщуйте `feature interface-vlan` і `feature lacp` на самому початку еталонних шаблонів Day-1 перед блоками інтерфейсів.'
          ]
        },
        {
          symptom: 'Syslog фіксує попередження авторизації або звітування Smart Licensing після ввімкнення `feature bgp` чи `feature nv overlay`',
          causes: [
            'Комутатор не має зв’язку з CSSM/CSLU через `vrf management` або не налаштовано офлайн-обмін RUM (Resource Utilization Measurement).',
            'Придбаний рівень ліцензії не покриває функції Data Center Advantage.'
          ],
          resolution: [
            'Перевірте `show license status` та `ping <cslu-ip> vrf management` для перевірки транспорту.',
            'Завантажте офлайн-звіти RUM до CSSM або забезпечте відповідну ліцензію Advantage до запуску в промислову експлуатацію.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Базовий профіль залежностей функцій та захисту',
        objectives: [
          'Активувати необхідні функції Day-1 у правильному порядку залежностей',
          'Перевірити вимкнення небезпечних функцій (`telnet`) та аудит використання ліцензій'
        ],
        steps: [
          'Виконайте `show feature` і задокументуйте, які демони увімкнені за замовчуванням.',
          'Активуйте `feature interface-vlan`, `feature lacp`, `feature lldp` та `feature vpc`, потім підтвердьте вимкнення `feature telnet`.',
          'Перегляньте `show license usage` та звірте кожну активну функцію з погодженим рівнем ліцензування.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому NX-OS відхиляє валідні команди на кшталт `interface Vlan10` або `router bgp` на новому комутаторі?',
          a: 'B1-B2: Ці функції ще не ввімкнені командою `feature`. Детальніше рівня Senior: NX-OS тримає незатребувані демони протоколів вивантаженими до явної активації через `feature interface-vlan` чи `feature bgp`. Поки SysMgr не запустить демон, VSH не реєструє відповідні вузли розбору CLI.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться з комутатором Nexus, якщо виконати `no feature interface-vlan` під час діагностики?',
          a: 'B1-B2: Усі інтерфейси SVI та їхні IP/HSRP-налаштування будуть миттєво видалені. Детальніше рівня Senior: вимкнення функції завершує її сервіс SysMgr і прибирає всю залежну конфігурацію з `running-config`. Завжди використовуйте `shutdown` на окремих SVI або створюйте checkpoint перед зміною глобальних `feature`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як поводиться Smart Licensing Using Policy (SLP) у NX-OS 10.4(x) в ізольованих (air-gapped) ЦОД?',
          a: 'B1-B2: Комутатори ведуть локальний облік використання функцій і звітують офлайн без негайного блокування трафіку. Детальніше рівня Senior: за SLP комутатори Nexus 9000 не потребують постійного прямого доступу до Інтернету й CSSM; адміністратори можуть розгорнути локальний CSLU або періодично експортувати звіти RUM для дотримання ліцензійної відповідності в ізольованих середовищах.',
          difficulty: 'Principal'
        },
        {
          q: 'Які функції слід перевірити як вимкнені під час базового аудиту безпеки Day-1 на Nexus 9000?',
          a: 'B1-B2: Застарілі відкриті протоколи й зайві оболонки, такі як `telnet`, нешифрований HTTP та `bash-shell`. Детальніше рівня Senior: вивід `show feature | include enabled` не має містити `telnet`, нешифрованих слухачів `nxapi` HTTP чи непотрібних протоколів (`rip`, `eigrp`), а `bash-shell` має бути вимкнений поза схваленими вікнами діагностики.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Aktywacja funkcji (feature), zależności i zachowanie licencjonowania',
      designBrief:
        'Kontroluj ślad modułowych demonów NX-OS poprzez aktywację `feature` i `feature-set`, zarządzaj zależnościami między funkcjami (`lacp`, `vpc`, `bgp`, `nxapi`) oraz stanami zgodności Smart Licensing.',
      overview:
        'NX-OS wymusza model procesowy **aktywacji na żądanie**: protokoły i usługi nie uruchamiają demonów przestrzeni użytkownika ani nie udostępniają składni CLI, dopóki nie zostaną jawnie włączone przez `feature <name>` lub `install feature-set <name>`. Zrozumienie **zależności wstępnych** (takich jak `feature lacp` dla port-channeli LACP, `feature interface-vlan` dla SVI oraz `feature nv overlay` dla VXLAN) wraz z regułami **Honor / Smart Licensing** zapobiega przestojom wdrożeniowym Day-1 i niezgodnościom audytowym.',
      keyConcepts: [
        {
          term: '`show feature` i modułowe uruchamianie demonów',
          detail:
            'Wykonanie `show feature` pokazuje każdą dostępną funkcję, numer instancji i status `enabled`/`disabled`. Włączenie `feature ospf`, `feature bgp` lub `feature nxapi` dynamicznie uruchamia odpowiedni proces SysMgr i odblokowuje jego hierarchię konfiguracji.'
        },
        {
          term: 'Zależności między funkcjami i `feature-set`',
          detail:
            'Wiele możliwości Nexus wymaga warstwowych warunków wstępnych: routing SVI wymaga `feature interface-vlan`; port-channele active-active vPC zazwyczaj wymagają `feature vpc` oraz `feature lacp`; fabryki EVPN VXLAN wymagają `feature bgp`, `feature nv overlay` oraz `nv overlay evpn`.'
        },
        {
          term: 'Cisco Smart Licensing Using Policy (SLP) i tryb Honor',
          detail:
            'Nowoczesne przełączniki NX-OS 10.x weryfikują uprawnienia Advantage/Essentials/Premier przez **Smart Licensing Using Policy (SLP)** lub starszy Smart Licensing. Wiele funkcji działa z ostrzeżeniami honor/compliance zależnie od poziomu, a telemetria raportuje użycie (`show license usage`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Minimalna powierzchnia ataku i zużycie pamięci',
          detail:
            'Utrzymywanie nieużywanych funkcji jako wyłączonych (`telnetServer`, `http-server`, `rip`, `eigrp`, `bash-shell`) oszczędza pamięć RAM control plane, redukuje ruch MTS IPC oraz zmniejsza powierzchnię ataku podczas skanów podatności.'
        },
        {
          title: 'Poziomy licencji we wdrożeniach Nexus 9000',
          detail:
            'Podstawowe przełączanie L2, LACP i routing statyczny znajdują się w niższych pakietach; pełny OSPF/BGP/PIM/VXLAN EVPN wymagają licencji Data Center Networking Essentials lub Advantage (`show license usage`). Zawsze potwierdź dostępność uprawnień w Cisco Smart Software Manager (CSSM) przed produkcyjnym włączeniem funkcji Advantage.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wyłączenie funkcji (`no feature <name>`) nie tylko zatrzymuje proces — trwale usuwa całą zależną konfigurację z `running-config` i zrywa aktywne przekazywanie (np. `no feature interface-vlan` kasuje wszystkie SVI). Dodatkowo niektóre zmiany podziału TCAM (`hardware access-list tcam region`) wymagają przeładowania przełącznika.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz `checkpoint pre-feature-change` oraz `show feature > bootflash:pre-feature.txt` przed włączeniem lub wyłączeniem jakiejkolwiek funkcji. Jeśli aktywacja funkcji wywoła nieoczekiwany wzrost użycia pamięci lub ostrzeżenia licencyjne, wyłącz nowo dodaną funkcję tylko przy braku zależności produkcyjnych albo cofnij stan do `pre-feature-change`.'
        }
      ],
      cliTitles: [
        'Standardowy profil aktywacji funkcji Nexus 9000 na Day-1 (Simulated evidence)',
        'Weryfikacja stanu funkcji oraz zgodności Smart Licensing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature | include enabled` wymienia `bgp`, `interface-vlan`, `lacp`, `lldp`, `nxapi`, `ospf` i `vpc` jako `enabled`, podczas gdy `telnet` pozostaje `disabled`. `show license status` potwierdza raportowanie polityki SLP bez blokad ewaluacyjnych.',
      comparisonTable: {
        title: 'Typowe funkcje NX-OS, rola i kluczowe zależności',
        headers: ['Polecenie funkcji', 'Demon / Rola', 'Kluczowy warunek / Ostrzeżenie'],
        rows: [
          ['`feature interface-vlan`', 'Tworzy L3 SVI (`interface VlanX`)', 'Wymagane przed utworzeniem jakiejkolwiek bramy SVI'],
          ['`feature lacp`', 'Włącza IEEE 802.3ad LACP', 'Wymagane dla `channel-group X mode active`'],
          ['`feature vpc`', 'Włącza domenę Virtual PortChannel', 'Wymaga `mgmt0` lub keepalive L3 + peer-link'],
          ['`feature bgp`', 'Uruchamia demona routingu BGP', 'W fabrykach łączone z `nv overlay evpn`'],
          ['`feature nxapi`', 'Udostępnia REST/JSON-RPC API po HTTPS', 'Podepnij certyfikat TLS i ogranicz ACL/mgmt VRF'],
          ['`feature telnet`', 'Nieszyfrowane starsze zarządzanie', 'Musi pozostać wyłączone w utwardzonej produkcji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CLI odrzuca `interface Vlan100` lub `channel-group 10 mode active` komunikatem `Invalid command` podczas uruchomienia Day-1',
          causes: [
            '`feature interface-vlan` lub `feature lacp` nie zostały jeszcze aktywowane.',
            'Szablon konfiguracyjny próbował zastosować sekcje interfejsów przed globalnymi liniami `feature`.'
          ],
          resolution: [
            'Uruchom `show feature | include vlan|lacp`, aby sprawdzić stan aktywacji.',
            'Umieść `feature interface-vlan` i `feature lacp` na górze złotych szablonów Day-1 przed blokami interfejsów.'
          ]
        },
        {
          symptom: 'Syslog zgłasza ostrzeżenia autoryzacji lub raportowania Smart Licensing po włączeniu `feature bgp` albo `feature nv overlay`',
          causes: [
            'Przełącznik nie ma łączności z CSSM/CSLU przez `vrf management` lub brakuje procedury raportowania offline RUM (Resource Utilization Measurement).',
            'Zainstalowany poziom licencji nie obejmuje funkcji Data Center Advantage.'
          ],
          resolution: [
            'Sprawdź `show license status` oraz `ping <cslu-ip> vrf management` pod kątem transportu.',
            'Prześlij raporty RUM offline do CSSM lub zapewnij właściwy poziom Advantage przed akceptacją produkcyjną.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zależności funkcji i profil bazowego utwardzania',
        objectives: [
          'Aktywować wymagane funkcje Day-1 w poprawnej kolejności zależności',
          'Zweryfikować wyłączenie nieużywanych niebezpiecznych funkcji (`telnet`) i audyt użycia licencji'
        ],
        steps: [
          'Wykonaj `show feature` i udokumentuj, które demony są domyślnie włączone.',
          'Aktywuj `feature interface-vlan`, `feature lacp`, `feature lldp` i `feature vpc`, a następnie potwierdź wyłączenie `feature telnet`.',
          'Sprawdź `show license usage` i zweryfikuj przypisanie każdej aktywnej funkcji do zatwierdzonej licencji.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego NX-OS odrzuca poprawne polecenia typu `interface Vlan10` lub `router bgp` na nowym przełączniku?',
          a: 'B1-B2: Te funkcje nie zostały jeszcze włączone poleceniem `feature`. Szczegóły Senior: NX-OS utrzymuje nieużywane demony protokołów wyładowane do czasu jawnej aktywacji przez `feature interface-vlan` lub `feature bgp`. Dopóki SysMgr nie uruchomi demona, VSH nie rejestruje jego węzłów składni CLI.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie z przełącznikiem Nexus po wpisaniu `no feature interface-vlan` w trakcie diagnostyki?',
          a: 'B1-B2: Każdy interfejs SVI wraz z jego konfiguracją IP i HSRP zostanie natychmiast skasowany. Szczegóły Senior: wyłączenie funkcji zatrzymuje jej usługę w SysMgr i usuwa całą zależną konfigurację z `running-config`. Zawsze używaj `shutdown` na pojedynczym SVI lub utwórz checkpoint przed zmianą globalnych wpisów `feature`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zachowuje się Smart Licensing Using Policy (SLP) w NX-OS 10.4(x) w odizolowanych centrach danych (air-gapped)?',
          a: 'B1-B2: Przełączniki zliczają użycie funkcji lokalnie i raportują je offline bez natychmiastowego blokowania ruchu. Szczegóły Senior: w trybie SLP przełączniki Nexus 9000 nie wymagają stałego dostępu do Internetu ani CSSM w czasie rzeczywistym; operatorzy mogą wdrożyć lokalny CSLU lub okresowo eksportować raporty RUM dla zachowania zgodności licencyjnej.',
          difficulty: 'Principal'
        },
        {
          q: 'Które funkcje powinny pozostać wyłączone podczas audytu bezpieczeństwa Day-1 na Nexus 9000?',
          a: 'B1-B2: Przestarzałe protokoły otwartym tekstem i zbędne powłoki, takie jak `telnet`, nieszyfrowany HTTP i `bash-shell`. Szczegóły Senior: wynik `show feature | include enabled` nie powinien zawierać `telnet`, nieszyfrowanego nasłuchu `nxapi` HTTP ani nieużywanych protokołów routingu (`rip`, `eigrp`), a `bash-shell` powinien być wyłączony poza zatwierdzonymi oknami diagnostycznymi.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 4. nx5d2a-nxos-mgmt0-vrf-oob
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-mgmt0-vrf-oob',
    {
      title: 'Інтерфейси керування (mgmt0) та Management VRF: ізоляція OOB на Day-1',
      designBrief:
        'Спроєктуйте позасмугову (OOB) ізоляцію керування через `interface mgmt0` і `vrf context management`, запобігаючи витоку маршрутів control/data plane та забезпечуючи доступність SSH/AAA/NTP з першого дня.',
      overview:
        'Кожен комутатор Cisco Nexus 9000 має виділений позасмуговий Ethernet-порт (**`interface mgmt0`**), постійно прив’язаний до **`vrf context management`**. На відміну від in-band SVI або `Loopback` у `default` VRF, `mgmt0` підключений безпосередньо до мережевої карти керування CPU супервізора та не може комутувати чи маршрутизувати транзитний робочий трафік. Правильне налаштування `mgmt0` і статичного маршруту в `vrf context management` на етапі Day-1 гарантує детермінований OOB-доступ для SSH, AAA, Syslog, NTP та ізоляцію vPC Peer-Keepalive.',
      keyConcepts: [
        {
          term: 'Жорстка ізоляція площин (`mgmt0` не пропускає транзитні дані)',
          detail:
            'Пакети, отримані на `mgmt0`, завершуються виключно на площині керування супервізора; ASIC комутатора Nexus ніколи не пересилатиме продуктивний клієнтський трафік між `mgmt0` та передніми портами `Ethernet1/x`.'
        },
        {
          term: 'Обов’язкове зазначення `use-vrf management`',
          detail:
            'Служби керування — SSH/SCP, TACACS+, RADIUS, Syslog, NTP, SNMP і `ping` — усталено працюють у `default` VRF, якщо не вказано `vrf management`. Пропуск `use-vrf management` є найчастішою причиною збоїв керування на Day-1.'
        },
        {
          term: 'Незалежність OOB-шлюзу та vPC Peer-Keepalive',
          detail:
            '`vrf context management` підтримує власну таблицю `ip route 0.0.0.0/0 <oob-gw>`, повністю відокремлену від таблиць BGP/OSPF площини даних — це дозволяє безпечно мати OOB-доступ і моніторинг vPC Peer-Keepalive навіть за повної відмови маршрутизації фабрики.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запуск Day-1 та доступність POAP / ZTP',
          detail:
            'Під час підготовки Day-1 або PowerOn Auto Provisioning (POAP) порт `mgmt0` підключають до виділеного комутатора керування в OOB VLAN (`192.0.2.x` або `10.250.x.x` у документації). Завжди узгоджуйте параметри `speed`/`duplex` зі старими OOB-комутаторами 100M/1G і перевіряйте статус лінка (`show interface mgmt0`) до віддаленого перемикання.'
        },
        {
          title: 'Проєктування резервного in-band доступу',
          detail:
            'Якщо фізична OOB-мережа вийде з ладу, інженери все одно потребують детермінованого резервного доступу. Налаштуйте ізольований in-band інтерфейс `Loopback` (наприклад, у `default` або окремому VRF `INBAND-MGMT`), захищений ACL площини керування (`access-class`), залишаючи `mgmt0` основним шляхом.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не з’єднуйте `mgmt0` із продуктивним VLAN даних і не призначайте IP-адреси, що перетинаються з підмережами `default` VRF, без суворого міжмережевого екранування. Також не спрямовуйте крізь `mgmt0` масивне передавання файлів чи надмірні потоки телеметрії, якщо порт ділить обмежений 1G OOB-аплінк.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Ніколи не змінюйте IP-адресу `mgmt0`, маску або маршрут за замовчуванням у `vrf context management` через активну SSH-сесію на `mgmt0` без підключеної локальної консолі або перевіреного альтернативного in-band SSH. Створіть `checkpoint pre-mgmt-change` і перевірте нову зв’язність із другого термінала перед збереженням у `startup-config`.'
        }
      ],
      cliTitles: [
        'Налаштування `mgmt0` та `vrf context management` на Day-1 для OOB-ізоляції (Simulated evidence)',
        'Перевірка OOB-доступності та таблиці маршрутизації Management VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface mgmt0` показує `mgmt0 is up`, `Internet Address is 192.0.2.11/24`, `show ip route vrf management` містить `0.0.0.0/0` через `192.0.2.1`, а `ping 192.0.2.100 vrf management` повертає 5/5 відповідей.',
      troubleshooting: [
        {
          symptom: 'Комутатор доступний на `mgmt0` із локальної OOB-підмережі (`192.0.2.0/24`), але недоступний із jump-хостів в інших підмережах',
          causes: [
            'Маршрут за замовчуванням `ip route 0.0.0.0/0 <gw>` помилково ввели в глобальній конфігурації (`default` VRF), а не всередині `vrf context management`.',
            'Вищестоящий OOB-маршрутизатор не має зворотного маршруту або блокує SSH TCP/22.'
          ],
          resolution: [
            'Перевірте `show ip route vrf management` — якщо `0.0.0.0/0` відсутній, додайте його всередині `vrf context management`.',
            'Приберіть помилковий `0.0.0.0/0` із `default` VRF, якщо він конфліктує з маршрутизацією площини даних.'
          ]
        },
        {
          symptom: '`ping 192.0.2.100` завершується невдачею з CLI, попри те що `mgmt0` піднятий і SSH із jump-хоста працює',
          causes: [
            'Інженер пропустив `vrf management` у команді `ping` або `copy scp:`, через що NX-OS відправив трафік із `default` VRF.',
            'У налаштуваннях SCP/TFTP не вказано `vrf management`.'
          ],
          resolution: [
            'Завжди додавайте `vrf management` до операційних команд: `ping 192.0.2.100 vrf management` та `copy scp://... bootflash: vrf management`.',
            'Явно задайте `use-vrf management` для клієнтів DNS та служб адміністрування.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запуск OOB-керування Day-1 та перевірка ізоляції',
        objectives: [
          'Коректно налаштувати `mgmt0` і статичну маршрутизацію у `vrf context management`',
          'Довести відсутність витоку маршрутів між `default` VRF і `management` VRF'
        ],
        steps: [
          'Призначте `192.0.2.11/24` на `interface mgmt0` під `vrf member management` і додайте `ip route 0.0.0.0/0 192.0.2.1` у `vrf context management`.',
          'Порівняйте `show ip route` (default VRF) і `show ip route vrf management`, щоб упевнитися у повній ізоляції таблиць.',
          'Перевірте OOB-зв’язність через `ping 192.0.2.1 vrf management` та синтаксис резервного копіювання `copy running-config scp://... vrf management`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи може порт `mgmt0` на Nexus 9000 коли-небудь пересилати трафік із передніх портів Ethernet?',
          a: 'B1-B2: Ні, `mgmt0` призначений виключно для керування control plane і не може комутувати чи маршрутизувати користувацький трафік. Детальніше рівня Senior: `mgmt0` підключений напряму до інтерфейсу керування CPU супервізора та назавжди ізольований у `vrf context management`. Він ніколи не бере участі в транзитному пересиланні через ASIC між передніми портами.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка найпоширеніша причина недоступності NTP або TACACS+ через `mgmt0` одразу після налаштування IP?',
          a: 'B1-B2: Інженер забув додати маршрут за замовчуванням у `vrf context management` або забув `use-vrf management` у сервісі. Детальніше рівня Senior: у NX-OS глобальні записи `ip route` стосуються `default` VRF, а клієнти адміністрування усталено працюють у `default` VRF, доки їм явно не задати `use-vrf management`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `mgmt0` часто використовують для vPC Peer-Keepalive і коли цього краще уникати?',
          a: 'B1-B2: `mgmt0` дає незалежний позасмуговий шлях для keepalive, якщо тільки OOB-комутатор сам не є єдиною точкою відмови. Детальніше рівня Senior: використання `mgmt0` через `vrf management` відокремлює vPC Peer-Keepalive від Peer-Link і data plane. Однак якщо обидва комутатори підключені через нестабільний спільний OOB-концентратор або віддалений маршрутизований перехід, виділений L3-лінк точка-точка в окремому VRF зменшує ризик хибного split-brain.',
          difficulty: 'Principal'
        },
        {
          q: 'Як безпечно змінити IP-адресу `mgmt0` на віддаленому робочому комутаторі Nexus?',
          a: 'B1-B2: Завжди тримайте напоготові доступ через консоль або резервний in-band SSH перед зміною `mgmt0`. Детальніше рівня Senior: зміна `mgmt0` під час активної SSH-сесії миттєво розірве підключення. Перевірте роботу консольного сервера (або захищеного ACL in-band loopback SSH), зробіть checkpoint, застосуйте нову IP/маршрут атомарно й перевірте зв’язок до `copy running-config startup-config`.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Interfejsy zarządzania (mgmt0) i Management VRF: izolacja OOB Day-1',
      designBrief:
        'Zaprojektuj pozapasmową (OOB) izolację zarządzania przy użyciu `interface mgmt0` i `vrf context management`, eliminując wycieki tras między control/data plane oraz zapewniając osiągalność SSH/AAA/NTP od pierwszego dnia.',
      overview:
        'Każdy przełącznik Cisco Nexus 9000 posiada dedykowany port Ethernet zarządzania poza pasmem (**`interface mgmt0`**), trwale przypisany do **`vrf context management`**. W odróżnieniu od interfejsów SVI lub `Loopback` w domyślnym VRF, `mgmt0` łączy się bezpośrednio z kartą sieciową zarządzania CPU supervisora i nie potrafi przełączać ani trasować ruchu produkcyjnego. Poprawna konfiguracja `mgmt0` i trasy statycznej w `vrf context management` w dniu Day-1 gwarantuje deterministyczny dostęp OOB dla SSH, AAA, Syslog, NTP oraz izolację vPC Peer-Keepalive.',
      keyConcepts: [
        {
          term: 'Twarda izolacja płaszczyzn (`mgmt0` nie przenosi ruchu tranzytowego)',
          detail:
            'Pakiety odebrane na `mgmt0` kończą bieg wyłącznie w płaszczyźnie sterowania supervisora; układ ASIC przełącznika Nexus nigdy nie przekaże ruchu użytkowników między `mgmt0` a przednimi portami `Ethernet1/x`.'
        },
        {
          term: 'Wymóg jawnego `use-vrf management`',
          detail:
            'Usługi zarządzania, takie jak SSH/SCP, TACACS+, RADIUS, Syslog, NTP, SNMP i `ping`, domyślnie korzystają z VRF `default`, jeśli nie wskaże się jawnie `vrf management`. Pominięcie `use-vrf management` to główna przyczyna awarii zarządzania na Day-1.'
        },
        {
          term: 'Niezależność bramy OOB oraz vPC Peer-Keepalive',
          detail:
            '`vrf context management` utrzymuje własną tablicę `ip route 0.0.0.0/0 <oob-gw>` całkowicie oddzieloną od tablic BGP/OSPF płaszczyzny danych — umożliwiając bezpieczny dostęp OOB i monitoring vPC Peer-Keepalive nawet przy całkowitej awarii routingu fabricu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Uruchomienie Day-1 i dostępność POAP / ZTP',
          detail:
            'Podczas wstępnej konfiguracji Day-1 lub PowerOn Auto Provisioning (POAP) `mgmt0` podłącza się do dedykowanego przełącznika zarządzania w sieci OOB VLAN (`192.0.2.x` lub `10.250.x.x` w dokumentacji). Zawsze weryfikuj negocjację `speed`/`duplex` przy starszych przełącznikach OOB 100M/1G i sprawdź stan łącza (`show interface mgmt0`) przed zdalnym przełączeniem.'
        },
        {
          title: 'Projekt zapasowego dostępu in-band',
          detail:
            'Jeśli fizyczna sieć OOB ulegnie awarii, inżynierowie nadal potrzebują deterministycznej ścieżki awaryjnej. Skonfiguruj odizolowany interfejs `Loopback` in-band (np. w `default` lub dedykowanym VRF `INBAND-MGMT`) chroniony listami ACL (`access-class`), utrzymując `mgmt0` jako ścieżkę podstawową.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie mostkuj `mgmt0` do produkcyjnego VLAN-u danych ani nie przypisuj adresów IP nakładających się na podsieci VRF `default` bez rygorystycznego firewalla. Nie kieruj także przez `mgmt0` dużych transferów plików ani ciężkiej telemetrii, jeśli port dzieli ograniczone łącze OOB 1G.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Nigdy nie zmieniaj adresu IP, maski ani trasy domyślnej `mgmt0` w `vrf context management` z poziomu aktywnej sesji SSH przez `mgmt0` bez podłączonej lokalnej konsoli szeregowej lub zweryfikowanego zapasowego SSH in-band. Zapisz `checkpoint pre-mgmt-change` i przetestuj nową osiągalność z drugiego terminala przed zapisem do `startup-config`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Day-1 dla `mgmt0` i `vrf context management` w izolacji OOB (Simulated evidence)',
        'Weryfikacja osiągalności OOB oraz routingu Management VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface mgmt0` pokazuje `mgmt0 is up`, `Internet Address is 192.0.2.11/24`, `show ip route vrf management` wyświetla `0.0.0.0/0` przez `192.0.2.1`, a `ping 192.0.2.100 vrf management` zwraca 5/5 odpowiedzi.',
      troubleshooting: [
        {
          symptom: 'Przełącznik odpowiada przez `mgmt0` z lokalnej podsieci OOB (`192.0.2.0/24`), ale jest nieosiągalny z hostów przesiadkowych w innych podsieciach',
          causes: [
            'Trasa domyślna `ip route 0.0.0.0/0 <gw>` została omyłkowo wpisana w konfiguracji globalnej (VRF `default`) zamiast wewnątrz `vrf context management`.',
            'Nadrzędny router OOB nie ma trasy powrotnej lub blokuje SSH TCP/22.'
          ],
          resolution: [
            'Sprawdź `show ip route vrf management` — jeśli brakuje `0.0.0.0/0`, skonfiguruj ją pod `vrf context management`.',
            'Usuń błędną trasę `0.0.0.0/0` z VRF `default`, jeśli zakłóca routing płaszczyzny danych.'
          ]
        },
        {
          symptom: '`ping 192.0.2.100` nie działa z CLI, mimo że `mgmt0` jest podniesiony i SSH z hosta przesiadkowego działa',
          causes: [
            'Inżynier pominął `vrf management` w poleceniu `ping` lub `copy scp:`, przez co NX-OS wysłał ruch z VRF `default`.',
            'Wybór źródła lub VRF w SCP/TFTP pominął `vrf management`.'
          ],
          resolution: [
            'Zawsze podawaj `vrf management` w poleceniach operacyjnych: `ping 192.0.2.100 vrf management` i `copy scp://... bootflash: vrf management`.',
            'Skonfiguruj jawnie `use-vrf management` dla klientów DNS i demonów zarządzania.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Uruchomienie zarządzania OOB Day-1 i test izolacji',
        objectives: [
          'Poprawnie skonfigurować `mgmt0` oraz routing statyczny w `vrf context management`',
          'Udowodnić brak wycieku tras między VRF `default` a VRF `management`'
        ],
        steps: [
          'Przypisz `192.0.2.11/24` do `interface mgmt0` w `vrf member management` i skonfiguruj `ip route 0.0.0.0/0 192.0.2.1` wewnątrz `vrf context management`.',
          'Porównaj `show ip route` (VRF default) oraz `show ip route vrf management`, potwierdzając pełną separację tablic.',
          'Zweryfikuj osiągalność OOB poleceniem `ping 192.0.2.1 vrf management` i składnię kopii zapasowej `copy running-config scp://... vrf management`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy interfejs `mgmt0` na Nexus 9000 może kiedykolwiek przekazywać ruch z przednich portów Ethernet?',
          a: 'B1-B2: Nie, `mgmt0` służy wyłącznie do zarządzania płaszczyzną sterowania i nie przełącza ani nie trasuje ruchu użytkowników. Szczegóły Senior: `mgmt0` łączy się bezpośrednio z interfejsem zarządzania CPU supervisora i jest trwale odizolowany w `vrf context management`. Nigdy nie uczestniczy w tranzytowym przekazywaniu sprzętowym ASIC między portami przednimi.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest najczęstsza przyczyna braku łączności z serwerem NTP lub TACACS+ przez `mgmt0` tuż po konfiguracji IP?',
          a: 'B1-B2: Pominięcie trasy domyślnej wewnątrz `vrf context management` lub brak `use-vrf management` w konfiguracji usługi. Szczegóły Senior: w NX-OS globalne wpisy `ip route` dotyczą VRF `default`, a klienci administracyjni domyślnie używają VRF `default`, dopóki nie wskaże się jawnie `use-vrf management`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `mgmt0` często wykorzystuje się do vPC Peer-Keepalive i kiedy lepiej tego unikać?',
          a: 'B1-B2: `mgmt0` zapewnia niezależną ścieżkę OOB dla keepalive, o ile sam przełącznik OOB nie stanowi pojedynczego punktu awarii. Szczegóły Senior: użycie `mgmt0` przez `vrf management` izoluje vPC Peer-Keepalive od Peer-Link i data plane. Jeśli jednak oba przełączniki łączą się przez niestabilny wspólny przełącznik OOB lub odległy przeskok trasowany, dedykowane łącze L3 punkt-punkt w osobnym VRF zmniejsza ryzyko fałszywego split-brain.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak bezpiecznie zmienić adres IP `mgmt0` na zdalnym produkcyjnym przełączniku Nexus?',
          a: 'B1-B2: Zawsze miej przygotowaną konsolę szeregową lub zapasowy dostęp SSH in-band przed zmianą `mgmt0`. Szczegóły Senior: zmiana `mgmt0` podczas aktywnej sesji SSH zrywa połączenie w połowie operacji. Zweryfikuj działanie serwera konsoli (lub zabezpieczonego ACL dostępu SSH na loopbacku in-band), utwórz checkpoint, zastosuj nowy adres i trasę atomowo oraz przetestuj łączność przed `copy running-config startup-config`.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 5. nx5d2a-nxos-aaa-tacacs-radius
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-aaa-tacacs-radius',
    {
      title: 'Адміністрування AAA, TACACS+ та RADIUS у NX-OS (RFC 8907 і RFC 9887)',
      designBrief:
        'Розгорніть централізовану автентифікацію, авторизацію й аудит команд AAA у NX-OS через TACACS+ та RADIUS у `vrf management`, компенсуючи ризики застарілої обфускації MD5 XOR за RFC 8907 через RFC 9887 TLS 1.3 або сувору OOB-ізоляцію й локальний fallback.',
      overview:
        'Централізована система **Authentication, Authorization, and Accounting (AAA)** у Cisco NX-OS забезпечує персональну ідентичність, призначення ролей і повний журнал аудиту CLI у ЦОД на базі Nexus. Хоча **TACACS+ (`RFC 8907`)** надає роздільні A-A-A та покрокову авторизацію команд, недоступну в **RADIUS (`RFC 2865`)**, інженери повинні враховувати критичне обмеження протоколу: класичний **RFC 8907** передає **12-байтовий заголовок у відкритому вигляді** та маскує тіло пакета лише **обфускацією MD5 XOR**, а не сучасним автентифікованим шифруванням — тому **`RFC 9887` (TACACS+ поверх TLS 1.3)** або суворо ізольований OOB-транспорт є обов’язковими у захищених архітектурах.',
      keyConcepts: [
        {
          term: 'Застереження безпеки RFC 8907 проти RFC 9887 TLS 1.3',
          detail:
            'Класичний TACACS+ (`RFC 8907`, TCP/49) залишає 12-байтовий заголовок нешифрованим (розкриваючи ідентифікатори сесій, прапорці й довжини пакетів) та приховує тіло операцією XOR із потоком гешів MD5 від session ID, спільного секрету, версії й номера послідовності. Слабкі чи повторно вжиті ключі дають змогу проводити офлайн-підбір; **`RFC 9887`** усуває це, інкапсулюючи TACACS+ у **TLS 1.3** (TCP/300) із взаємною перевіркою сертифікатів.'
        },
        {
          term: 'Функціональний поділ TACACS+ проти RADIUS (`RFC 2865`)',
          detail:
            'RADIUS (`RFC 2865`, UDP/1812-1813) поєднує автентифікацію й авторизацію в одній відповіді Access-Accept і шифрує лише атрибут User-Password (якщо не загорнутий у RadSec/TLS), що робить покомандну авторизацію CLI непрактичною. TACACS+ розділяє A-A-A, даючи змогу індивідуально авторизовувати й журналювати кожну команду `configure terminal`.'
        },
        {
          term: 'Локальний fallback та збереження аварійного доступу через консоль',
          detail:
            'Списки методів AAA у NX-OS (`aaa authentication login default group TACACS_GRP local`) переходять до локальної бази користувачів **лише тоді, коли всі віддалені сервери недоступні за тайм-аутом** — і ніколи при явній відмові `REJECT` через хибний пароль. Вхід із консолі (`console`) має зберігати перевірений локальний аварійний обліковий запис, щоб збій ISE/TACACS+ не заблокував фізичне чи послідовне відновлення.'
        }
      ],
      architectureDetails: [
        {
          title: 'Облік команд та мапінг ролей (`cisco-av-pair`)',
          detail:
            'Налаштуйте `aaa accounting default group TACACS_GRP`, щоб кожна команда конфігурації та exec фіксувалася з ім’ям користувача, міткою часу, джерелом VTY/IP і текстом команди. Передавайте ролі NX-OS через атрибут TACACS+ `shell:roles="network-admin"` або `shell:roles="network-operator"` із Cisco ISE.'
        },
        {
          title: 'Прив’язка до Management VRF і джерельного інтерфейсу',
          detail:
            'Прив’яжіть групу серверів TACACS+ до `use-vrf management` і `source-interface mgmt0`, щоб пакети AAA ніколи не витікали у VRF даних і не змінювали вихідні IP. Використовуйте високоентропійні спільні ключі, ротуйте їх через сховище секретів і ніколи не зберігайте в Git.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Класичний `RFC 8907` TACACS+ у недовірених або спільних WAN/кампусних сегментах вразливий до аналізу трафіку (12-байтовий відкритий заголовок) та атак на слабкі ключі MD5 XOR; розгортайте **`RFC 9887` TLS 1.3** скрізь, де це підтримують комутатор і AAA-сервер (або ізолюйте в окремій OOB-мережі чи IPsec-тунелі). Крім того, помилка в `aaa authentication login default` без `local` fallback або неперевірений локальний `admin` призведуть до миттєвого блокування входу за втрати зв’язку з TACACS+.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди тримайте відкриту перевірену SSH-сесію `network-admin` І готовий доступ через послідовну консоль перед активацією змін AAA. Створіть `checkpoint pre-aaa-cutover` перед застосуванням `aaa authentication`/`aaa authorization`, перевірте вхід і авторизацію команд у другому вікні SSH та виконайте `rollback running-config checkpoint pre-aaa-cutover` із утримуваної сесії в разі відмови нових підключень.'
        }
      ],
      cliTitles: [
        'Налаштування TACACS+ AAA у NX-OS в `vrf management` із локальним fallback (Simulated evidence)',
        'Перевірка доступності AAA-сервера, ролей та аудиту команд (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show tacacs-server` показує активні `192.0.2.50` та `192.0.2.51` на порту 49, `show aaa groups` підтверджує `use-vrf management` і `source-interface mgmt0`, а `show accounting log` фіксує кожну виконану команду з ім’ям користувача та часом.',
      comparisonTable: {
        title: 'TACACS+ (RFC 8907 / RFC 9887) проти RADIUS (RFC 2865) у NX-OS',
        headers: ['Параметр', 'Класичний TACACS+ (RFC 8907)', 'TACACS+ поверх TLS (RFC 9887)', 'RADIUS (RFC 2865)'],
        rows: [
          ['Транспортний протокол', 'TCP порт 49', 'TCP порт 300 (TLS 1.3)', 'UDP порти 1812 / 1813 (або RadSec TCP/2083)'],
          ['Конфіденційність пакетів', '12-байтовий відкритий заголовок + обфускація тіла MD5 XOR', 'Повне автентифіковане шифрування TLS 1.3 + X.509', 'Обфусковано лише атрибут User-Password (якщо без RadSec TLS)'],
          ['Поділ A-A-A', 'Незалежні Auth, Authz, Accounting', 'Незалежні Auth, Authz, Accounting', 'Auth і Authz об’єднані в Access-Accept'],
          ['Покомандна авторизація CLI', 'Вбудована гранулярність на команду', 'Вбудована гранулярність на команду', 'Обмежена (переважно призначення ролі входу)'],
          ['Основний сценарій NX-OS', 'Застаріле ізольоване OOB CLI-керування', 'Сучасне zero-trust шифроване CLI AAA', 'Dot1x / MAB або базовий резерв входу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Авторизованим інженерам миттєво відмовлено у вході попри налаштований `local` fallback, хоча сервер TACACS+ доступний',
          causes: [
            'Сервер TACACS+ повернув явну відмову `FAIL/REJECT` через невідповідність групи AD, прострочений пароль або хибний ключ — це НЕ активує `local` fallback.',
            'Розбіжність спільного секрету спричинила збій деобфускації тіла пакета TACACS+ і відхилення автентифікації.'
          ],
          resolution: [
            'Перевірте ISE/TACACS+ Live Logs і виконайте `show tacacs-server`, щоб звірити статус сервера та збіг спільного ключа.',
            'Упевніться, що `aaa authentication login console local` працює на консольному сервері для аварійного відновлення без залежності від віддаленого fallback.'
          ]
        },
        {
          symptom: 'Вхід через TACACS+ успішний, але користувач потрапляє в режим читання `network-operator` замість `network-admin`',
          causes: [
            'У профілі авторизації TACACS+ пропущено атрибут `shell:roles="network-admin"`.',
            'Неузгодженість `aaa authorization commands default` або імені ролі між політикою ISE та локальним RBAC у NX-OS.'
          ],
          resolution: [
            'Перевірте `show user-account` та `show privilege` (або `show role`) в активній сесії.',
            'Поверніть `shell:roles="network-admin"` (або точне ім’я кастомної ролі) у shell-профілі TACACS+ і перевірте через `test aaa group`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захищене перемикання AAA з перевіркою консольного відновлення',
        objectives: [
          'Налаштувати автентифікацію, авторизацію команд та облік TACACS+ із прив’язкою до `vrf management`',
          'Перевірити детермінований локальний fallback за недоступності віддаленого AAA-сервера'
        ],
        steps: [
          'Створіть `checkpoint pre-aaa` та перевірте наявність локального аварійного акаунта з роллю `network-admin`.',
          'Застосуйте `feature tacacs+`, групу серверів `TACACS_OOB_GRP` із `use-vrf management` та `aaa authentication login console local`.',
          'Переконайтеся, що `show accounting log` фіксує кожну зміну CLI, а потім змоделюйте втрату OOB-доступності AAA (через ACL у лабораторії), щоб підтвердити активацію `local` fallback після deadtime.'
        ]
      },
      interviewQA: [
        {
          q: 'Яка криптографічна слабкість присутня в RFC 8907 TACACS+ і як її усуває RFC 9887?',
          a: 'B1-B2: Класичний TACACS+ залишає 12-байтовий заголовок відкритим і застосовує застарілу обфускацію MD5 XOR, тоді як RFC 9887 загортає TACACS+ у TLS 1.3. Детальніше рівня Senior: за RFC 8907 12-байтовий заголовок TACACS+ передається відкритим текстом, а корисне навантаження лише маскується XOR із псевдовипадковим потоком MD5 від статичного спільного секрету — це вразливо до аналізу метаданих і слабких ключів. RFC 9887 вимагає TLS 1.3 (TCP/300) із сертифікатами X.509 для сучасної конфіденційності та цілісності.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому локальний `local` fallback НЕ захистить вас, якщо сервер TACACS+ відхиляє користувача через хибний ключ або політику?',
          a: 'B1-B2: NX-OS звертається до `local` лише тоді, коли сервер TACACS+ не відповідає, а не коли він активно відмовляє. Детальніше рівня Senior: у списках методів AAA (`group TACACS_OOB_GRP local`) перехід на `local` спрацьовує виключно при помилці/тайм-ауті сервера. Якщо сервер відповідає `FAIL`, автентифікація одразу завершується відмовою. Тому `aaa authentication login console local` і утримувана адмін-сесія обов’язкові під час змін AAA.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому підприємства надають перевагу TACACS+ над RADIUS для адміністрування CLI комутаторів Nexus?',
          a: 'B1-B2: TACACS+ контролює та журналює кожну окрему CLI-команду, тоді як RADIUS здебільшого перевіряє сам вхід. Детальніше рівня Senior: RADIUS (`RFC 2865`) об’єднує автентифікацію й авторизацію в одному пакеті Access-Accept, що ускладнює гранульований дозвіл на кожну команду. TACACS+ розділяє автентифікацію, авторизацію й облік, дозволяючи обмежувати операторів NOC командами `show` та окремими інтерфейсами з повним аудитом.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо пропустити `use-vrf management` всередині `aaa group server tacacs+` на Nexus 9000?',
          a: 'B1-B2: Комутатор намагатиметься дістатися сервера TACACS+ через основний VRF площини даних замість `mgmt0`. Детальніше рівня Senior: оскільки `mgmt0` перебуває у `vrf context management`, відсутність `use-vrf management` змушує пакети AAA маршрутизуватися через `default` VRF — спричиняючи тихі тайм-аути, позначення серверів мертвими та непередбачений перехід на локальні акаунти.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Administracja AAA, TACACS+ i RADIUS w NX-OS (RFC 8907 i RFC 9887)',
      designBrief:
        'Wdróż scentralizowane uwierzytelnianie, autoryzację i rozliczanie poleceń AAA w NX-OS przez TACACS+ i RADIUS w `vrf management`, mitygując ryzyka starszej obfuskacji MD5 XOR z RFC 8907 za pomocą RFC 9887 TLS 1.3 lub ścisłej izolacji OOB i lokalnego fallbacku.',
      overview:
        'Scentralizowane **Authentication, Authorization, and Accounting (AAA)** w Cisco NX-OS egzekwuje indywidualną tożsamość, mapowanie ról i pełny ślad audytowy CLI w centrach danych Nexus. Choć **TACACS+ (`RFC 8907`)** zapewnia rozdzielone A-A-A oraz autoryzację poszczególnych poleceń niedostępną w **RADIUS (`RFC 2865`)**, inżynierowie muszą uwzględnić krytyczne ograniczenie protokołu: klasyczny **RFC 8907** przesyła **12-bajtowy nagłówek otwartym tekstem** i chroni treść jedynie przez **obfuskację MD5 XOR**, a nie nowoczesne uwierzytelnione szyfrowanie — dlatego **`RFC 9887` (TACACS+ nad TLS 1.3)** lub ściśle izolowany transport OOB są obowiązkowe w środowiskach o wysokim bezpieczeństwie.',
      keyConcepts: [
        {
          term: 'Zastrzeżenie bezpieczeństwa RFC 8907 vs RFC 9887 TLS 1.3',
          detail:
            'Klasyczny TACACS+ (`RFC 8907`, TCP/49) pozostawia 12-bajtowy nagłówek nieszyfrowany (ujawniając ID sesji, flagi i długości pakietów) oraz zaciemnia treść operacją XOR ze strumieniem skrótów MD5 z ID sesji, wspólnego sekretu, wersji i numeru sekwencyjnego. Słabe lub współdzielone klucze umożliwiają łamanie offline; **`RFC 9887`** rozwiązuje ten problem przez opakowanie TACACS+ w **TLS 1.3** (TCP/300) z wzajemną weryfikacją certyfikatów.'
        },
        {
          term: 'Podział funkcjonalny TACACS+ vs RADIUS (`RFC 2865`)',
          detail:
            'RADIUS (`RFC 2865`, UDP/1812-1813) łączy uwierzytelnianie i autoryzację w jednej odpowiedzi Access-Accept i szyfruje jedynie atrybut User-Password (o ile nie jest opakowany w RadSec/TLS), co czyni autoryzację pojedynczych komend CLI niepraktyczną. TACACS+ rozdziela A-A-A, umożliwiając indywidualną autoryzację i logowanie każdego polecenia `configure terminal`.'
        },
        {
          term: 'Lokalny fallback i przetrwanie dostępu z konsoli',
          detail:
            'Listy metod AAA w NX-OS (`aaa authentication login default group TACACS_GRP local`) przełączają się na lokalną bazę użytkowników **wyłącznie wtedy, gdy wszystkie zdalne serwery są nieosiągalne/przekroczą timeout** — nigdy przy jawnym `REJECT` dla błędnego hasła. Logowanie z konsoli (`console`) musi zachować przetestowane konto awaryjne, aby awaria ISE/TACACS+ nie zablokowała odzyskiwania fizycznego.'
        }
      ],
      architectureDetails: [
        {
          title: 'Rozliczanie poleceń i mapowanie ról (`cisco-av-pair`)',
          detail:
            'Skonfiguruj `aaa accounting default group TACACS_GRP`, aby każde polecenie konfiguracyjne i exec było rejestrowane z nazwą użytkownika, znacznikiem czasu, źródłem VTY/IP i treścią komendy. Mapuj użytkowników do ról NX-OS przez atrybut TACACS+ `shell:roles="network-admin"` lub `shell:roles="network-operator"` zwracany z Cisco ISE.'
        },
        {
          title: 'Powiązanie z Management VRF i interfejsem źródłowym',
          detail:
            'Powiąż grupę serwerów TACACS+ z `use-vrf management` i `source-interface mgmt0`, aby pakiety AAA nigdy nie wyciekały do VRF danych ani nie zmieniały dynamicznie źródłowych adresów IP. Utrzymuj wysoką entropię kluczy współdzielonych, rotuj je przez sejf haseł i nigdy nie zapisuj ich w Git.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Klasyczny `RFC 8907` TACACS+ w niezaufanych lub współdzielonych sieciach WAN/kampusowych jest podatny na analizę ruchu (12-bajtowy nagłówek jawny) i ataki na słabe klucze MD5 XOR; wdrażaj **`RFC 9887` TLS 1.3** wszędzie tam, gdzie obsługują go przełącznik i serwer AAA (lub izoluj w dedykowanej sieci OOB / tunelu IPsec). Ponadto błędna kolejność `aaa authentication login default` bez `local` lub brak przetestowanego lokalnego `admin` grozi natychmiastową blokadą dostępu przy awarii TACACS+.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze utrzymuj otwartą zweryfikowaną sesję SSH `network-admin` ORAZ gotową konsolę szeregową przed aktywacją zmian AAA. Utwórz `checkpoint pre-aaa-cutover` przed wprowadzeniem `aaa authentication`/`aaa authorization`, przetestuj logowanie i autoryzację komend z drugiego okna SSH oraz uruchom `rollback running-config checkpoint pre-aaa-cutover` z utrzymanej sesji w razie błędów nowych logowań.'
        }
      ],
      cliTitles: [
        'Konfiguracja TACACS+ AAA w NX-OS w `vrf management` z lokalnym fallbackiem (Simulated evidence)',
        'Audyt osiągalności serwera AAA, ról i logów poleceń (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show tacacs-server` wymienia aktywne `192.0.2.50` i `192.0.2.51` na porcie 49, `show aaa groups` potwierdza `use-vrf management` i `source-interface mgmt0`, a `show accounting log` rejestruje każde wykonane polecenie wraz z użytkownikiem i znacznikiem czasu.',
      comparisonTable: {
        title: 'TACACS+ (RFC 8907 / RFC 9887) vs RADIUS (RFC 2865) w NX-OS',
        headers: ['Cecha', 'Klasyczny TACACS+ (RFC 8907)', 'TACACS+ nad TLS (RFC 9887)', 'RADIUS (RFC 2865)'],
        rows: [
          ['Protokół transportowy', 'TCP port 49', 'TCP port 300 (TLS 1.3)', 'UDP porty 1812 / 1813 (lub RadSec TCP/2083)'],
          ['Poufność pakietów', '12-bajtowy nagłówek jawny + obfuskacja treści MD5 XOR', 'Pełne uwierzytelnione szyfrowanie TLS 1.3 + X.509', 'Zaciemniony tylko atrybut User-Password (o ile bez RadSec TLS)'],
          ['Rozdzielenie A-A-A', 'Niezależne Auth, Authz, Accounting', 'Niezależne Auth, Authz, Accounting', 'Auth + Authz połączone w Access-Accept'],
          ['Autoryzacja per polecenie CLI', 'Natywna granularność per komenda', 'Natywna granularność per komenda', 'Ograniczona (głównie przypisanie roli logowania)'],
          ['Główne użycie w NX-OS', 'Starsze izolowane zarządzanie CLI OOB', 'Nowoczesne szyfrowane CLI AAA zero-trust', 'Dot1x / MAB lub podstawowy fallback logowania']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Uprawnieni inżynierowie dostają natychmiastową odmowę logowania mimo skonfigurowanego `local` fallback, gdy serwer TACACS+ odpowiada',
          causes: [
            'Serwer TACACS+ zwrócił jawne `FAIL/REJECT` z powodu niezgodnej grupy AD, wygasłego hasła lub złego klucza — co NIE uruchamia `local` fallback.',
            'Niezgodność wspólnego sekretu powoduje błąd odkodowania treści TACACS+ i odrzucenie uwierzytelniania.'
          ],
          resolution: [
            'Sprawdź ISE/TACACS+ Live Logs oraz uruchom `show tacacs-server`, aby zweryfikować status serwera i zgodność klucza.',
            'Potwierdź działanie `aaa authentication login console local` na serwerze konsolowym dla odzyskiwania awaryjnego bez polegania na zdalnym fallbacku.'
          ]
        },
        {
          symptom: 'Logowanie TACACS+ powodzi się, ale użytkownik trafia w tryb tylko do odczytu `network-operator` zamiast `network-admin`',
          causes: [
            'Profil autoryzacji TACACS+ pominął atrybut `shell:roles="network-admin"`.',
            'Niezgodność `aaa authorization commands default` lub nazwy roli między polityką ISE a lokalnym RBAC w NX-OS.'
          ],
          resolution: [
            'Sprawdź `show user-account` i `show privilege` (lub `show role`) w aktywnej sesji.',
            'Zwróć `shell:roles="network-admin"` (lub dokładną nazwę roli niestandardowej) w profilu powłoki TACACS+ i przetestuj przez `test aaa group`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzone przejście na AAA z weryfikacją konsoli ratunkowej',
        objectives: [
          'Skonfigurować uwierzytelnianie, autoryzację komend i rozliczanie TACACS+ powiązane z `vrf management`',
          'Zweryfikować deterministyczny lokalny fallback przy braku łączności ze zdalnym serwerem AAA'
        ],
        steps: [
          'Utwórz `checkpoint pre-aaa` i potwierdź istnienie lokalnego konta awaryjnego z rolą `network-admin`.',
          'Wdróż `feature tacacs+`, grupę serwerów `TACACS_OOB_GRP` z `use-vrf management` oraz `aaa authentication login console local`.',
          'Potwierdź, że `show accounting log` rejestruje każdą zmianę CLI, a następnie zasymuluj utratę łączności OOB do AAA (blokada ACL w labie), aby zweryfikować aktywację fallbacku `local` po upływie deadtime.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka słabość kryptograficzna występuje w RFC 8907 TACACS+ i jak rozwiązuje ją RFC 9887?',
          a: 'B1-B2: Klasyczny TACACS+ przesyła 12-bajtowy nagłówek jawnym tekstem i stosuje przestarzałą obfuskację MD5 XOR, podczas gdy RFC 9887 opakowuje TACACS+ w TLS 1.3. Szczegóły Senior: zgodnie z RFC 8907 12-bajtowy nagłówek TACACS+ jest jawny, a ładunek jedynie maskowany przez XOR pseudolosowym strumieniem MD5 ze statycznego sekretu — podatny na analizę metadanych i ataki na słabe klucze. RFC 9887 wymusza TLS 1.3 (TCP/300) z certyfikatami X.509 dla pełnej poufności i integralności.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego lokalny fallback `local` NIE ochroni Cię, gdy serwer TACACS+ odrzuci użytkownika z powodu złego klucza lub niezgodnej polityki?',
          a: 'B1-B2: NX-OS używa `local` tylko wtedy, gdy serwer TACACS+ nie odpowiada, a nie wtedy, gdy aktywnie odmawia dostępu. Szczegóły Senior: w listach metod AAA (`group TACACS_OOB_GRP local`) fallback `local` uruchamia się wyłącznie przy błędzie/timeoucie serwera. Jeśli serwer odpowie `FAIL`, uwierzytelnianie kończy się natychmiast. Dlatego `aaa authentication login console local` i utrzymana sesja admina są obowiązkowe przy zmianach AAA.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przedsiębiorstwa wybierają TACACS+ zamiast RADIUS do administracji CLI przełączników Nexus?',
          a: 'B1-B2: TACACS+ kontroluje i loguje pojedyncze polecenia CLI, podczas gdy RADIUS obsługuje głównie samo logowanie. Szczegóły Senior: RADIUS (`RFC 2865`) łączy uwierzytelnianie i autoryzację w jednym pakiecie Access-Accept, co utrudnia autoryzację poszczególnych komend. TACACS+ rozdziela uwierzytelnianie, autoryzację i rozliczanie, pozwalając ograniczyć zespół NOC do poleceń `show` i wybranych interfejsów z pełnym audytem.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli pominiesz `use-vrf management` wewnątrz `aaa group server tacacs+` na Nexus 9000?',
          a: 'B1-B2: Przełącznik spróbuje dotrzeć do serwera TACACS+ przez domyślny VRF płaszczyzny danych zamiast przez `mgmt0`. Szczegóły Senior: ponieważ `mgmt0` znajduje się w `vrf context management`, brak `use-vrf management` kieruje pakiety AAA do VRF `default` — powodując ciche timeouty, oznaczanie serwerów jako martwe i nieoczekiwane przełączenie na konta lokalne.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 6. nx5d2a-nxos-rbac-roles
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-rbac-roles',
    {
      title: 'Контроль доступу на основі ролей (RBAC): власні ролі та аудит найменших привілеїв',
      designBrief:
        'Замініть суцільний доступ рівня 15 системою NX-OS Role-Based Access Control (`role name`, `network-admin`, `network-operator`, `vdc-operator`), задаючи правила для команд/функцій/інтерфейсів і аудит найменших привілеїв.',
      overview:
        'На відміну від класичних рівнів привілеїв IOS (`0–15`), які не мають гнучких меж області дії, **Cisco NX-OS RBAC** оцінює права через **іменовані ролі**, побудовані з упорядкованих правил permit/deny для команд, функцій та інтерфейсів/VLAN. Грамотно спроєктовані ролі не дають операторам Tier-1 або сервісним акаунтам автоматизації випадково змінити BGP, vPC чи AAA, водночас зберігаючи повний доступ до діагностики або портів доступу.',
      keyConcepts: [
        {
          term: 'Вбудовані ролі (`network-admin`, `network-operator`, `vdc-admin`, `vdc-operator`)',
          detail:
            '`network-admin` має необмежений доступ read/write по всьому комутатору (разом із `bash-shell`, якщо той увімкнений). `network-operator` дає глобальний доступ лише на читання `show`. `vdc-admin`/`vdc-operator` обмежують керування межами одного VDC на платформах із VDC (наприклад, Nexus 7000).'
        },
        {
          term: 'Правила власної ролі `role name` та порядок оцінки',
          detail:
            'Кастомні ролі послідовно перевіряють пронумеровані правила `rule <seq> {permit | deny} {read | read-write} {command | feature <name>}`. Політики `interface` або `vlan` (`interface policy deny`, `permit interface Ethernet1/1-24`) додатково звужують область дії.'
        },
        {
          term: 'Сервісні акаунти з найменшими привілеями для автоматизації',
          detail:
            'Ansible, Terraform або збирачі телеметрії через NX-API чи SSH ніколи не повинні автентифікуватися як `network-admin`, якщо достатньо прав `network-operator` або вузької ролі налаштування портів — це обмежує радіус ураження при витоку токена.'
        }
      ],
      architectureDetails: [
        {
          title: 'Об’єднання кількох ролей і пріоритет заборон',
          detail:
            'Локальний користувач або сесія TACACS+ (`shell:roles="roleA roleB"`) отримує **об’єднання (union)** дозволених дій усіх призначених ролей — тобто якщо Role A дозволяє команду, а Role B не згадує її, користувач отримує дозвіл. Явні правила `deny` усередині однієї ролі спрацьовують за найменшим порядковим номером.'
        },
        {
          title: 'Політики області інтерфейсів та VLAN',
          detail:
            'NX-OS RBAC дає змогу командам супроводу серверів налаштовувати граничні порти доступу (`Ethernet1/1-32`) і клієнтські VLAN (`100-199`), блокуючи зміни на аплінках до spine (`Ethernet1/49-54`) і vPC Peer-Link.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не призначайте широку роль запису разом із вузькою роллю з розрахунку, що вузька її обмежить — NX-OS поєднує призначені ролі **адитивно** (через об’єднання). Також неперевірені правила `role` для сервісних акаунтів без тестування області `feature` здатні тихо зупиняти плейбуки Ansible/NX-API посеред виконання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Протестуйте кожну нову кастомну роль на виділеному тестовому обліковому записі (`show role name <role>`) перед впровадженням у профілі TACACS+/ISE. Створіть `checkpoint pre-rbac-update` перед зміною локальних акаунтів або правил ролей, щоб миттєво повернути попередній стан у разі збою адмін-доступу чи автоматизації.'
        }
      ],
      cliTitles: [
        'Власна роль налаштування портів доступу та акаунт телеметрії лише для читання (Simulated evidence)',
        'Команди аудиту матриці ролей RBAC та привілеїв користувачів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show role name TOR-ACCESS-PROVISIONER` показує впорядковані правила, які дозволяють read-write лише на `Ethernet1/1-40` і забороняють глобальні команди `feature` та `vpc`; `show user-account` підтверджує для `svc_telemetry` строго `network-operator`.',
      comparisonTable: {
        title: 'Порівняння вбудованих і кастомних ролей RBAC у NX-OS',
        headers: ['Назва ролі', 'Область запису', 'Типовий споживач', 'Ризик / Контроль аудиту'],
        rows: [
          ['`network-admin`', 'Повна конфігурація + `bash-shell` (якщо ввімкнено)', 'Senior NetEng / аварійний локальний адмін', 'Обмежити старшими інженерами та vault-доступом'],
          ['`network-operator`', 'Лише читання (`show` для всіх функцій)', 'NOC Tier-1, телеметрія / read-only API', 'Не змінює стан; перевірте приховування секретів у `show run`'],
          ['`vdc-admin` / `vdc-operator`', 'Межі одного VDC (модульні шасі)', 'Адмін/спостерігач VDC (N7K)', 'Не застосовується на single-VDC платформах N9K'],
          ['Власна `role name`', 'Гранульовані правила + списки портів/VLAN', 'Боти автоматизації, техніки ЦОД', 'Пам’ятайте: мульти-ролі додаються адитивно (union)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач із власною роллю RBAC отримує `Permission denied for the role` під час зміни опису дозволеного порту доступу',
          causes: [
            'Роль дозволила функцію `interface`, але `interface policy` не охопила потрібний діапазон портів або забракло `permit read-write command configure terminal*`.',
            'Відсутність правила `permit read` завадила VSH опитувати поточний стан.'
          ],
          resolution: [
            'Перегляньте `show role name <role>`, перевірте порядок правил (`rule 10`–`rule 40`) і діапазони `interface policy`.',
            'Додайте явний дозвіл `permit read-write feature interface` та протестуйте інтерактивно під цим акаунтом до закриття заявки.'
          ]
        },
        {
          symptom: 'Користувач, якому через TACACS+ видано і `network-operator`, і `network-admin`, усе одно має повні права запису попри те, що `network-operator` вказано першим',
          causes: [
            'Інженер помилково очікував пріоритету першої або суворішої ролі, тоді як NX-OS надає об’єднання (union) усіх призначених ролей.'
          ],
          resolution: [
            'Проведіть аудит політик авторизації ISE/TACACS+, щоб кожна група AD повертала строго одну цільову роль у `shell:roles`.',
            'Перевіряйте ефективні ролі сесії через `show role` / `show user-account` під тестовим користувачем.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування та аудит RBAC за принципом найменших привілеїв',
        objectives: [
          'Створити обмежену роль для техніків ЦОД, яка захищає аплінки до spine (`Ethernet1/49-54`)',
          'Перевірити адитивне об’єднання ролей і провести аудит локальних облікових записів'
        ],
        steps: [
          'Створіть роль `TOR-ACCESS-PROVISIONER` із глобальним читанням і правом запису суворо на `Ethernet1/1-40`.',
          'Увійдіть як `ops_dc_tech` і переконайтеся, що зміна `description` працює на `Ethernet1/10`, але блокується на `Ethernet1/49` та в `router bgp`.',
          'Виконайте `show user-account` та видаліть невикористовувані або застарілі локальні акаунти, залишивши один перевірений аварійний `network-admin` під керуванням vault.'
        ]
      },
      interviewQA: [
        {
          q: 'Як NX-OS обчислює права, якщо користувачеві одночасно призначено дві різні ролі RBAC?',
          a: 'B1-B2: Користувач отримує сукупні права обох ролей — ширша роль перемагає. Детальніше рівня Senior: NX-OS обчислює ефективну авторизацію як об’єднання (union) усіх призначених сесії ролей (`shell:roles`). Призначення `network-operator` разом із `network-admin` усе одно дає повні права `network-admin`; пріоритет за номерами правил `deny`/`permit` діє лише всередині однієї власної ролі.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між `network-operator` і `network-admin` щодо видимості чутливої конфігурації?',
          a: 'B1-B2: `network-operator` може запускати команди `show`, але не може змінювати конфігурацію комутатора. Детальніше рівня Senior: хоча `network-operator` блокує запис, він може переглядати робочий стан і незамасковані розділи `show running-config`, якщо це не обмежено правилами `deny` чи шифруванням type-6/AES. Завжди перевіряйте, що бачать сервісні акаунти `network-operator`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як обмежити техніка ЦОД налаштуванням портів доступу без доступу до аплінків spine і vPC Peer-Link?',
          a: 'B1-B2: Створіть власну `role name` з `interface policy`, що дозволяє лише граничні порти. Детальніше рівня Senior: визначте кастомну роль із `permit read-write feature interface`, явно забороніть команди `feature`/`vpc` та застосуйте `interface policy deny` із `permit interface Ethernet1/1-40`, щоб аплінки (`1/49-54`) залишалися захищеними.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому NX-OS RBAC краще підходить для акаунтів автоматизації, ніж класичні рівні привілеїв IOS 0–15?',
          a: 'B1-B2: Рівні привілеїв IOS утворюють плоску ієрархію, тоді як NX-OS RBAC обмежує конкретні команди, функції й порти. Детальніше рівня Senior: в IOS рівень 15 надає повний контроль, а нижчі рівні вимагають громіздких перевизначень без ізоляції портів. NX-OS RBAC нативно розділяє дерева функцій, режими читання/запису й політики інтерфейсів/VLAN — ідеально для CI/CD-сервісів.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Kontrola dostępu oparta na rolach (RBAC): role własne i audyt najmniejszych uprawnień',
      designBrief:
        'Zastąp płaski dostęp poziomu 15 przez Cisco NX-OS Role-Based Access Control (`role name`, `network-admin`, `network-operator`, `vdc-operator`), egzekwując reguły dla poleceń/funkcji/interfejsów i audyty najmniejszych uprawnień.',
      overview:
        'W odróżnieniu od klasycznych poziomów uprzywilejowania IOS (`0–15`), którym brakuje precyzyjnych granic zakresu, **Cisco NX-OS RBAC** ocenia uprawnienia użytkowników przez **nazwane role** zbudowane z uporządkowanych reguł permit/deny dla komend, funkcji oraz interfejsów/VLAN-ów. Właściwie zaprojektowane role uniemożliwiają operatorom Tier-1 lub kontom automatyzacji przypadkową modyfikację BGP, vPC czy AAA przy zachowaniu pełnej diagnostyki lub przydzielania portów dostępowych.',
      keyConcepts: [
        {
          term: 'Wbudowane role (`network-admin`, `network-operator`, `vdc-admin`, `vdc-operator`)',
          detail:
            '`network-admin` posiada pełny dostęp read/write do całego przełącznika (włącznie z `bash-shell`, jeśli aktywny). `network-operator` daje globalny podgląd `show` tylko do odczytu. `vdc-admin`/`vdc-operator` ograniczają zakres zarządzania na platformach obsługujących VDC (np. Nexus 7000).'
        },
        {
          term: 'Reguły ról własnych `role name` i kolejność ewaluacji',
          detail:
            'Role niestandardowe oceniają sekwencyjnie numerowane wpisy `rule <seq> {permit | deny} {read | read-write} {command | feature <name>}`. Polityki `interface` lub `vlan` (`interface policy deny`, `permit interface Ethernet1/1-24`) dodatkowo zawężają zakres.'
        },
        {
          term: 'Konta usługowe najmniejszych uprawnień dla automatyzacji',
          detail:
            'Ansible, Terraform lub kolektory telemetrii korzystające z NX-API lub SSH nie powinny uwierzytelniać się jako `network-admin`, gdy wystarczy `network-operator` lub wąska rola konfiguracji portów — ogranicza to skutki ewentualnego wycieku tokena.'
        }
      ],
      architectureDetails: [
        {
          title: 'Suma wielu ról i pierwszeństwo reguł deny',
          detail:
            'Użytkownik lokalny lub sesja TACACS+ (`shell:roles="roleA roleB"`) otrzymuje **sumę (union)** operacji dozwolonych przez wszystkie przypisane role — jeśli Role A zezwala na polecenie, a Role B je pomija, użytkownik ma dostęp. Jawne reguły `deny` wewnątrz jednej roli dopasowywane są według najniższego numeru sekwencji.'
        },
        {
          title: 'Polityki zakresu interfejsów i VLAN-ów',
          detail:
            'NX-OS RBAC pozwala zespołom serwerowym lub technikom szafowym konfigurować brzegowe porty dostępowe (`Ethernet1/1-32`) i VLAN-y klienckie (`100-199`), blokując edycję uplinków spine (`Ethernet1/49-54`) oraz vPC Peer-Link.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie przypisuj szerokiej roli zapisu razem z wąską rolą w przekonaniu, że wąska ją ograniczy — NX-OS łączy role **addytywnie** (suma zbiorów). Ponadto nieprzetestowane reguły `role` dla kont automatyzacji bez sprawdzenia zakresu `feature` mogą po cichu przerywać playbooki Ansible/NX-API w trakcie wdrożenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przetestuj każdą nową rolę własną na dedykowanym koncie testowym (`show role name <role>`) przed wdrożeniem jej do profili TACACS+/ISE. Zapisz `checkpoint pre-rbac-update` przed zmianą kont lokalnych lub reguł ról, aby błyskawicznie cofnąć przypadkową blokadę dostępu admina albo awarię automatyzacji.'
        }
      ],
      cliTitles: [
        'Niestandardowa rola konfiguracji portów dostępowych i konto telemetrii read-only (Simulated evidence)',
        'Polecenia audytu macierzy ról RBAC i uprawnień użytkowników (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show role name TOR-ACCESS-PROVISIONER` wyświetla uporządkowane reguły zezwalające na read-write wyłącznie dla `Ethernet1/1-40` z blokadą globalnych poleceń `feature` i `vpc`; `show user-account` potwierdza dla `svc_telemetry` ściśle `network-operator`.',
      comparisonTable: {
        title: 'Porównanie wbudowanych i własnych ról RBAC w NX-OS',
        headers: ['Nazwa roli', 'Zakres zapisu', 'Typowy odbiorca', 'Ryzyko / Kontrola audytowa'],
        rows: [
          ['`network-admin`', 'Pełna konfiguracja + `bash-shell` (jeśli włączony)', 'Senior NetEng / awaryjny admin lokalny', 'Ogranicz do starszych inżynierów i sejfu haseł'],
          ['`network-operator`', 'Tylko odczyt (`show` we wszystkich funkcjach)', 'NOC Tier-1, telemetria / read-only API', 'Brak zapisu; sprawdź maskowanie sekretów w `show run`'],
          ['`vdc-admin` / `vdc-operator`', 'Zakres jednego VDC (platformy modularne)', 'Admin/obserwator VDC (N7K)', 'Nie dotyczy jednodomenowych platform N9K'],
          ['Własna `role name`', 'Granularne reguły + listy portów/VLAN', 'Boty automatyzacji, technicy DC', 'Pamiętaj: przypisanie wielu ról działa addytywnie (union)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik z własną rolą RBAC otrzymuje `Permission denied for the role` przy zmianie opisu dozwolonego portu dostępowego',
          causes: [
            'Rola zezwoliła na funkcję `interface` bez `interface policy` obejmującej dany zakres portów lub zabrakło `permit read-write command configure terminal*`.',
            'Brak reguły `permit read` uniemożliwił VSH odczytanie bieżącego stanu.'
          ],
          resolution: [
            'Sprawdź `show role name <role>`, zweryfikuj kolejność reguł (`rule 10`–`rule 40`) oraz zakresy `interface policy`.',
            'Dodaj jawnie `permit read-write feature interface` i przetestuj interaktywnie jako dany użytkownik przed zamknięciem zgłoszenia.'
          ]
        },
        {
          symptom: 'Użytkownik mający przez TACACS+ przypisane `network-operator` oraz `network-admin` nadal posiada pełny zapis mimo wpisania `network-operator` jako pierwszego',
          causes: [
            'Inżynier założył pierwszeństwo pierwszej lub bardziej restrykcyjnej roli, podczas gdy NX-OS nadaje sumę (union) wszystkich przypisanych ról.'
          ],
          resolution: [
            'Przeprowadź audyt polityk autoryzacji ISE/TACACS+, aby każda grupa AD zwracała dokładnie jedną zamierzoną rolę w `shell:roles`.',
            'Weryfikuj efektywne role sesji poleceniami `show role` / `show user-account` po zalogowaniu na konto testowe.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie i audyt RBAC najmniejszych uprawnień',
        objectives: [
          'Zbudować ograniczoną rolę dla techników DC chroniącą uplinki spine (`Ethernet1/49-54`)',
          'Zweryfikować addytywne łączenie ról i przeprowadzić audyt kont lokalnych'
        ],
        steps: [
          'Utwórz rolę `TOR-ACCESS-PROVISIONER` z globalnym odczytem i zapisem ograniczonym ściśle do `Ethernet1/1-40`.',
          'Zaloguj się jako `ops_dc_tech` i potwierdź, że zmiana `description` działa na `Ethernet1/10`, ale jest blokowana na `Ethernet1/49` oraz w `router bgp`.',
          'Uruchom `show user-account` i usuń nieużywane lub stare konta lokalne, zachowując jedno zweryfikowane awaryjne konto `network-admin` w sejfie.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak NX-OS ocenia uprawnienia, gdy użytkownik ma przypisane dwie różne role RBAC jednocześnie?',
          a: 'B1-B2: Użytkownik otrzymuje połączone uprawnienia obu ról — szersza rola wygrywa. Szczegóły Senior: NX-OS wylicza efektywną autoryzację jako sumę zbiorów (union) wszystkich ról przypisanych do sesji (`shell:roles`). Przypisanie `network-operator` obok `network-admin` nadal daje pełne prawa `network-admin`; kolejność reguł `deny`/`permit` obowiązuje wyłącznie wewnątrz jednej roli własnej.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `network-operator` a `network-admin` w kwestii widoczności wrażliwej konfiguracji?',
          a: 'B1-B2: `network-operator` może wykonywać polecenia `show`, ale nie może modyfikować konfiguracji przełącznika. Szczegóły Senior: choć `network-operator` blokuje zapis, może odczytywać stan operacyjny i niemaskowane sekcje `show running-config`, o ile nie ograniczą tego własne reguły `deny` lub szyfrowanie haseł type-6/AES. Zawsze audytuj, co mogą odczytać konta automatyzacji `network-operator`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak ograniczyć technika DC do konfiguracji portów dostępowych bez możliwości zmiany uplinków spine czy vPC Peer-Link?',
          a: 'B1-B2: Utwórz własną `role name` z `interface policy` dopuszczającą wyłącznie porty brzegowe. Szczegóły Senior: zdefiniuj rolę niestandardową z `permit read-write feature interface`, jawnie zablokuj komendy `feature`/`vpc` oraz ustaw `interface policy deny` z `permit interface Ethernet1/1-40`, chroniąc uplinki (`1/49-54`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego NX-OS RBAC przewyższa klasyczne poziomy uprzywilejowania IOS 0–15 w przypadku kont automatyzacji?',
          a: 'B1-B2: Poziomy uprzywilejowania IOS tworzą płaską hierarchię, podczas gdy NX-OS RBAC precyzyjnie ogranicza polecenia, funkcje i porty. Szczegóły Senior: w IOS poziom 15 daje pełną władzę, a niższe poziomy wymagają uciążliwych nadpisań bez izolacji portów. NX-OS RBAC natywnie rozdziela drzewa funkcji, tryby odczytu/zapisu oraz polityki interfejsów/VLAN — idealne dla kont CI/CD.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 7. nx5d2a-nxos-config-checkpoints
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-config-checkpoints',
    {
      title: 'Збереження конфігурації, контрольні точки (checkpoints) та аудит змін (`show diff`)',
      designBrief:
        'Опануйте збереження конфігурації NX-OS (`running-config`, `startup-config`, копії на bootflash), іменовані знімки `checkpoint` і аудит до/після змін через `show diff rollback-patch`.',
      overview:
        'Безпечна експлуатація ЦОД вимагає точно знати, **що саме** змінилося між двома моментами часу, і зберігати відновлювані копії конфігурації поза пристроєм. Cisco NX-OS надає вбудовані **контрольні точки конфігурації** (`checkpoint <name>`) та синтаксичний механізм порівняння (**`show diff rollback-patch`**), який формує мінімальний впорядкований CLI-патч між `startup-config`, `running-config` і до 10 користувацькими/системними checkpoint — перетворюючи збереження та рев’ю змін на детермінований інженерний контроль.',
      keyConcepts: [
        {
          term: 'Знімки `checkpoint` (користувацькі проти системних)',
          detail:
            'NX-OS зберігає до 10 створених користувачем checkpoint у постійній пам’яті разом з автоматичними системними контрольними точками перед відкатом чи видаленням функцій. Checkpoint фіксує повний впорядкований стан комутатора на певний момент часу.'
        },
        {
          term: 'Аудит змін через `show diff rollback-patch`',
          detail:
            'На відміну від порядкового текстового `diff`, команда `show diff rollback-patch checkpoint <A> running-config` (або `startup-config running-config`) генерує **точний упорядкований NX-OS CLI-патч** — із підрежимами `interface` і порядком залежностей — для переведення стану B назад у стан A або виявлення незбереженого дрейфу.'
        },
        {
          term: 'Зовнішнє резервне копіювання через `vrf management`',
          detail:
            'Локальні checkpoint переживають редагування `running-config`, але при виході обладнання з ладу потрібні зовнішні копії. Регулярно експортуйте `copy running-config scp://... vrf management` (та передзмінні знімки в `bootflash:`) на сервери резервного копіювання або в Git.'
        }
      ],
      architectureDetails: [
        {
          title: 'Робочий цикл аудиту до та після зміни',
          detail:
            'Кожне продуктивне вікно змін має 4 кроки: (1) перевірте, що `show diff rollback-patch startup-config running-config` порожній (немає прихованого незбереженого дрейфу), (2) створіть `checkpoint CHG1234-PRE`, (3) внесіть зміни та перевірте `show diff rollback-patch checkpoint CHG1234-PRE running-config` для рев’ю колегою, (4) виконайте `copy running-config startup-config` і зовнішню копію SCP.'
        },
        {
          title: 'Ліміт контрольних точок та гігієна іменування',
          detail:
            'Оскільки NX-OS обмежує кількість користувацьких checkpoint (зазвичай 10), застарілі слоти потрібно чистити (`no checkpoint <old>`) або експортувати важливі етапи у `bootflash:backups/` (`checkpoint <name> file bootflash:...`), щоб базові знімки Day-1 не перезаписувалися.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не запускайте `copy running-config startup-config` наосліп на початку вікна змін без попередньої перевірки `show diff rollback-patch startup-config running-config` — інакше ви мовчки зафіксуєте в `startup-config` чиїсь непідтверджені незавершені правки з `running-config`. Також пам’ятайте, що checkpoint не зберігають сторонні файли на `bootflash:`, як-от Python-скрипти чи приватні ключі TLS.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте одночасно іменований внутрішній checkpoint (`checkpoint CHG-PRE`) та ASCII-копію на bootflash (`copy running-config bootflash:pre-chg.cfg`). Якщо слот checkpoint випадково видалять або перевищать ліміт у 10 слотів, `bootflash:pre-chg.cfg` залишиться незалежним резервом для відновлення.'
        }
      ],
      cliTitles: [
        'Передзмінна перевірка дрейфу, створення checkpoint та зовнішній SCP-бекап (Simulated evidence)',
        'Післязмінний аудит і фіксація збереження конфігурації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): передзмінний `show diff rollback-patch startup-config running-config` не показує несподіваних рядків; `show checkpoint summary` містить `CHG4821-PRE`; післязмінний diff відображає лише заплановані рядки BGP route-map; фінальний diff між `startup-config` і `running-config` порожній.',
      comparisonTable: {
        title: 'Механізми знімків конфігурації та порівняння в NX-OS',
        headers: ['Механізм', 'Місце зберігання', 'Збереження / Ліміт', 'Основне призначення'],
        rows: [
          ['`running-config`', 'Енергозалежна RAM', 'Зникає при перезавантаженні без збереження', 'Активна робоча конфігурація комутатора'],
          ['`startup-config`', 'Постійна пам’ять NVRAM / Bootflash', 'Зберігається після рестарту', 'Еталонна конфігурація завантаження'],
          ['`checkpoint <name>`', 'Внутрішня БД checkpoint системи', 'До 10 користувацьких checkpoint', 'Швидкий атомарний відкат і база для `show diff`'],
          ['`checkpoint file bootflash:...`', 'Файлова система bootflash', 'Обмежено лише вільним місцем', 'Довготривалий локальний файл поза лімітом 10 слотів'],
          ['Зовнішній бекап SCP / Git', 'Зовнішній сервер через `vrf management`', 'Безстроково (із версіонуванням)', 'Аварійне відновлення та заміна RMA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спроба створити `checkpoint CHG4822-PRE` завершується помилкою через досягнення максимуму (10 checkpoint)',
          causes: [
            'Накопичені тимчасові checkpoint із попередніх змін не були прибрані.',
            'Скрипти автоматизації створювали нові checkpoint при кожному запуску без очищення.'
          ],
          resolution: [
            'Виконайте `show checkpoint summary`, щоб переглянути дати й описи.',
            'Видаліть застарілі точки (`no checkpoint <old-name>`) або архівуйте їх у bootflash перед створенням `CHG4822-PRE`.'
          ]
        },
        {
          symptom: '`show diff rollback-patch startup-config running-config` виявляє несподівані незбережені зміни безпосередньо перед плановим вікном робіт',
          causes: [
            'Попередній інженер змінив `running-config` вручну і забув виконати `copy running-config startup-config` або перервав часткову зміну.',
            'Запуск автоматизації перервався до фінального збереження.'
          ],
          resolution: [
            'Перегляньте `show accounting log`, щоб з’ясувати, хто вносив незбережені правки та чи є вони частиною робочої конфігурації.',
            'Узгодьте з власником змін перед збереженням чи відкатом — ніколи не перезаписуйте наосліп.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит до/після змін через `checkpoint` та `show diff`',
        objectives: [
          'Виявляти незбережений дрейф конфігурації перед початком редагування',
          'Формувати придатний для рев’ю патч відмінностей і зовнішню резервну копію'
        ],
        steps: [
          'Запустіть `show diff rollback-patch startup-config running-config`, щоб підтвердити чистий базовий стан.',
          'Створіть `checkpoint LAB-PRE`, змініть назву тестового VLAN або опис інтерфейсу і перевірте `show diff rollback-patch checkpoint LAB-PRE running-config`.',
          'Порівняйте напрямок у `show diff rollback-patch running-config checkpoint LAB-PRE`, щоб побачити точні команди повернення.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому інженер ЗАВЖДИ має виконувати `show diff rollback-patch startup-config running-config` перед початком зміни на Nexus?',
          a: 'B1-B2: Вона показує будь-які незбережені правки в `running-config` ще до того, як ви торкнетеся комутатора. Детальніше рівня Senior: якщо попередній інженер забув зберегти валідні робочі зміни — або залишив зламані незавершені рядки незбереженими — сліпе `copy run start` назавжди закріпить збій або спотворить базовий стан. Попередній diff одразу виявляє такий дрейф.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим `show diff rollback-patch` відрізняється від звичайного текстового `diff` у Unix?',
          a: 'B1-B2: Вона видає валідні ієрархічні CLI-команди NX-OS у точному порядку виконання, а не сирі текстові рядки. Детальніше рівня Senior: звичайний текстовий diff ігнорує контекст підрежимів (`vrf context`, `interface`) та порядок залежностей (наприклад, створення route-map до прив’язки). `show diff rollback-patch` аналізує дерево конфігурації і генерує виконуваний патч.',
          difficulty: 'Senior'
        },
        {
          q: 'Який максимальний ліміт користувацьких checkpoint на Nexus 9000 і як зберігати довгострокові базові копії?',
          a: 'B1-B2: NX-OS обмежує внутрішні користувацькі checkpoint до 10, тому довгострокові знімки слід експортувати на `bootflash:` або зовнішній SCP-сервер. Детальніше рівня Senior: `show checkpoint summary` тримає до 10 іменованих слотів; заповнення блокує створення нових. Експортуйте ключові етапи через `checkpoint <name> file bootflash:<file>` та `copy running-config scp://... vrf management` у Git/RANCID/Oxidized.',
          difficulty: 'Senior'
        },
        {
          q: 'Які критичні елементи НЕ потрапляють усередину `checkpoint` чи `startup-config` у NX-OS?',
          a: 'B1-B2: Зовнішні файли на `bootflash:`, зокрема Python-скрипти, приватні ключі/сертифікати TLS або образи прошивок EPLD. Детальніше рівня Senior: контрольні точки зберігають конфігурацію NX-OS, а не довільні файли на `bootflash:` чи `volatile:`. Під час RMA або аварійного відновлення ключі trustpoint, скрипти POAP/телеметрії та бінарні образи NX-OS треба бекапити окремо.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Trwałość konfiguracji, punkty kontrolne (checkpoints) i audyt zmian (`show diff`)',
      designBrief:
        'Opanuj trwałość konfiguracji NX-OS (`running-config`, `startup-config`, kopie na bootflash), nazwane migawki `checkpoint` oraz audyt przed i po zmianie przy użyciu `show diff rollback-patch`.',
      overview:
        'Bezpieczne operacje w centrum danych wymagają wiedzy, **co dokładnie** zmieniło się między dwoma punktami w czasie, oraz posiadania odtwarzalnych kopii poza urządzeniem. Cisco NX-OS oferuje wbudowane **punkty kontrolne konfiguracji** (`checkpoint <name>`) oraz składniowy silnik różnicowy (**`show diff rollback-patch`**), który wylicza minimalną uporządkowaną łatkę CLI między `startup-config`, `running-config` i maksymalnie 10 punktami kontrolnymi — zmieniając trwałość konfiguracji i przegląd zmian w deterministyczną kontrolę inżynierską.',
      keyConcepts: [
        {
          term: 'Migawki `checkpoint` (użytkownika vs systemowe)',
          detail:
            'NX-OS przechowuje do 10 punktów kontrolnych utworzonych przez użytkownika w pamięci trwałej wraz z automatycznymi punktami systemowymi tworzonymi przed rollbackiem lub usunięciem funkcji. Checkpoint zapisuje kompletny, uporządkowany stan przełącznika w danej chwili.'
        },
        {
          term: 'Audyt zmian przez `show diff rollback-patch`',
          detail:
            'W przeciwieństwie do liniowego tekstowego `diff`, `show diff rollback-patch checkpoint <A> running-config` (lub `startup-config running-config`) generuje **dokładną uporządkowaną łatkę CLI NX-OS** — z podtrybami `interface` i kolejnością zależności — potrzebną do przywrócenia stanu A lub wykrycia niezapisanego dryfu.'
        },
        {
          term: 'Trwałość kopii zewnętrznych przez `vrf management`',
          detail:
            'Lokalne punkty kontrolne przetrwają edycje `running-config`, ale awaria sprzętu wymaga kopii poza urządzeniem. Regularnie eksportuj `copy running-config scp://... vrf management` (oraz przedzmianowe migawki do `bootflash:`) na serwery kopii zapasowych lub do Git.'
        }
      ],
      architectureDetails: [
        {
          title: 'Proces audytu przed i po zmianie',
          detail:
            'Każde okno zmian produkcyjnych obejmuje 4 kroki: (1) potwierdź, że `show diff rollback-patch startup-config running-config` jest puste (brak ukrytego niezapisanego dryfu), (2) utwórz `checkpoint CHG1234-PRE`, (3) wdróż zmianę i sprawdź `show diff rollback-patch checkpoint CHG1234-PRE running-config` do akceptacji peer review, (4) wykonaj `copy running-config startup-config` i zewnętrzny eksport SCP.'
        },
        {
          title: 'Limity punktów kontrolnych i higiena nazewnictwa',
          detail:
            'Ponieważ NX-OS ogranicza liczbę checkpointów użytkownika (zwykle do 10), stare punkty należy usuwać (`no checkpoint <old>`) lub eksportować ważne kamienie milowe do `bootflash:backups/` (`checkpoint <name> file bootflash:...`), aby bazowe migawki Day-1 nie zostały nadpisane.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wykonuj na ślepo `copy running-config startup-config` na początku okna serwisowego bez wcześniejszego sprawdzenia `show diff rollback-patch startup-config running-config` — inaczej po cichu zapiszesz do `startup-config` czyjeś niezatwierdzone, niedokończone zmiany z `running-config`. Pamiętaj też, że checkpointy nie zabezpieczają zewnętrznych plików z `bootflash:`, takich jak skrypty Python czy klucze prywatne TLS.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz zarówno wewnętrzny nazwany checkpoint (`checkpoint CHG-PRE`), jak i migawkę ASCII na bootflash (`copy running-config bootflash:pre-chg.cfg`). Jeśli slot checkpointu zostanie przypadkowo usunięty lub przekroczony zostanie limit 10 wpisów, `bootflash:pre-chg.cfg` zachowuje niezależny zapis odtworzeniowy.'
        }
      ],
      cliTitles: [
        'Sprawdzenie dryfu przed zmianą, utworzenie checkpointu i zewnętrzna kopia SCP (Simulated evidence)',
        'Audyt po zmianie i zapis trwałości konfiguracji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przed zmianą `show diff rollback-patch startup-config running-config` nie zwraca nieoczekiwanych linii; `show checkpoint summary` zawiera `CHG4821-PRE`; diff po zmianie pokazuje wyłącznie planowane linie BGP route-map; końcowy diff `startup-config` vs `running-config` jest pusty.',
      comparisonTable: {
        title: 'Mechanizmy migawek konfiguracji i porównywania w NX-OS',
        headers: ['Mechanizm', 'Miejsce przechowywania', 'Retencja / Limit', 'Główne zastosowanie'],
        rows: [
          ['`running-config`', 'Ulotna pamięć RAM', 'Giną przy restarcie bez zapisu', 'Aktywna bieżąca konfiguracja przełącznika'],
          ['`startup-config`', 'Trwała pamięć NVRAM / Bootflash', 'Przetrwa restart', 'Złota konfiguracja startowa'],
          ['`checkpoint <name>`', 'Wewnętrzna baza checkpoint systemu', 'Do 10 checkpointów użytkownika', 'Szybkie atomowe wycofanie i baza do `show diff`'],
          ['`checkpoint file bootflash:...`', 'System plików bootflash', 'Ograniczone tylko miejscem na dysku', 'Długoterminowa kopia lokalna poza limitem 10 slotów'],
          ['Zewnętrzny backup SCP / Git', 'Zewnętrzny serwer przez `vrf management`', 'Bezterminowo (wersjonowane)', 'Odzyskiwanie po awarii i wymiana RMA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Próba utworzenia `checkpoint CHG4822-PRE` kończy się błędem z powodu osiągnięcia limitu (10 checkpointów)',
          causes: [
            'Nagromadzone doraźne checkpointy z poprzednich okien serwisowych nie zostały posprzątane.',
            'Skrypty automatyzacji tworzyły nowe checkpointy przy każdym uruchomieniu bez czyszczenia.'
          ],
          resolution: [
            'Uruchom `show checkpoint summary`, aby przejrzeć znaczniki czasu i opisy.',
            'Usuń przestarzałe checkpointy (`no checkpoint <old-name>`) lub zarchiwizuj je na bootflash przed utworzeniem `CHG4822-PRE`.'
          ]
        },
        {
          symptom: '`show diff rollback-patch startup-config running-config` ujawnia nieoczekiwane niezapisane zmiany tuż przed zaplanowanym oknem serwisowym',
          causes: [
            'Poprzedni inżynier ręcznie edytował `running-config` i zapomniał wykonać `copy running-config startup-config` lub porzucił częściową zmianę.',
            'Poprzednie uruchomienie automatyzacji przerwało się przed zapisem.'
          ],
          resolution: [
            'Sprawdź `show accounting log`, aby ustalić autora niezapisanych edycji i czy stanowią one zamierzony stan produkcyjny.',
            'Uzgodnij z właścicielem zmiany przed zapisem lub wycofaniem — nigdy nie nadpisuj na ślepo.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt przed i po zmianie z `checkpoint` i `show diff`',
        objectives: [
          'Wykryć niezapisany dryf konfiguracji przed rozpoczęciem edycji',
          'Wygenerować łatkę różnic do przeglądu oraz zewnętrzną kopię zapasową'
        ],
        steps: [
          'Uruchom `show diff rollback-patch startup-config running-config`, aby potwierdzić czysty stan bazowy.',
          'Utwórz `checkpoint LAB-PRE`, zmień nazwę testowego VLAN-u lub opis interfejsu i sprawdź `show diff rollback-patch checkpoint LAB-PRE running-config`.',
          'Odwróć kolejność w `show diff rollback-patch running-config checkpoint LAB-PRE`, aby zobaczyć dokładne polecenia wycofania.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego inżynier powinien ZAWSZE uruchomić `show diff rollback-patch startup-config running-config` przed rozpoczęciem zmiany na Nexusie?',
          a: 'B1-B2: Pokazuje to wszelkie niezapisane zmiany leżące w `running-config`, zanim cokolwiek zmodyfikujesz. Szczegóły Senior: jeśli poprzedni inżynier zapomniał zapisać poprawne zmiany produkcyjne — lub zostawił uszkodzone niedokończone wpisy niezapisane — ślepe `copy run start` utrwali awarię lub ukryje prawdziwy punkt odniesienia. Wstępny diff natychmiast ujawnia taki dryf.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym `show diff rollback-patch` różni się od zwykłego tekstowego `diff` w systemie Unix?',
          a: 'B1-B2: Generuje poprawne hierarchiczne polecenia CLI NX-OS w dokładnej kolejności wykonania, a nie surowe linie tekstu. Szczegóły Senior: zwykły tekstowy diff ignoruje kontekst podtrybów (`vrf context`, `interface`) oraz kolejność zależności (np. utworzenie route-map przed przypisaniem). `show diff rollback-patch` analizuje drzewo konfiguracji i tworzy gotową do wykonania łatkę.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest maksymalny limit checkpointów użytkownika na Nexus 9000 i jak zachowywać długoterminowe bazy?',
          a: 'B1-B2: NX-OS ogranicza wewnętrzne checkpointy użytkownika do 10, więc długoterminowe migawki trzeba eksportować na `bootflash:` lub zewnętrzny serwer SCP. Szczegóły Senior: `show checkpoint summary` mieści do 10 nazwanych slotów; zapełnienie limitu blokuje nowe checkpointy. Eksportuj kluczowe etapy przez `checkpoint <name> file bootflash:<file>` oraz `copy running-config scp://... vrf management` do Git/RANCID/Oxidized.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie krytyczne elementy NIE są zapisywane wewnątrz `checkpoint` ani `startup-config` w NX-OS?',
          a: 'B1-B2: Zewnętrzne pliki na `bootflash:`, takie jak skrypty Python, klucze prywatne/certyfikaty TLS czy obrazy firmware EPLD. Szczegóły Senior: punkty kontrolne rejestrują konfigurację NX-OS, a nie dowolne artefakty systemu plików na `bootflash:` lub `volatile:`. Podczas wymiany RMA lub odzyskiwania po awarii klucze trustpoint, skrypty POAP/telemetrii i obrazy NX-OS muszą być archiwizowane osobno.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. nx5d2a-nxos-rollback-recovery
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-rollback-recovery',
    {
      title: 'Відкат конфігурації, Session Manager та локальне відновлення з консолі',
      designBrief:
        'Виконуйте атомарний відкат через `rollback running-config checkpoint`, готуйте багаторядкові зміни безпечно через Configuration Session Manager (`configure session`) і проводьте детерміноване відновлення з локальної консолі або `loader>`.',
      overview:
        'Застосування ризикованих змін маршрутизації, ACL або `mgmt0` рядок за рядком у глобальному `configure terminal` наражає комутатор на часткові збої при розриві SSH. **Cisco NX-OS** надає два захисні механізми: **Configuration Session Manager (`configure session`)** для попередньої перевірки та атомарного `commit` і **`rollback running-config checkpoint`** (`atomic` проти `best-effort` і `stop-at-first-failure`) для детермінованого відкату — у поєднанні з фізичною послідовною консоллю та процедурами **`loader>`** при втраті віддаленого доступу.',
      keyConcepts: [
        {
          term: 'Атомарний відкат (`rollback running-config checkpoint <name> atomic`)',
          detail:
            'NX-OS підтримує три режими відкату: **`atomic`** (перевіряє весь патч відкату і чисто скасовує операцію за будь-якої помилки, не допускаючи напіввідкоченого стану), `best-effort` (пропускає помилкові рядки й застосовує решту) та `stop-at-first-failure`. Завжди починайте з `atomic`.'
        },
        {
          term: 'Configuration Session Manager (`configure session <name>`)',
          detail:
            'На відміну від миттєвого `configure terminal`, `configure session` накопичує редагування в ізольованій чернетці (`verify` перевіряє синтаксис і вільні ресурси/ACL у залізі, `show configuration session <name>` показує зміни, а `commit` застосовує їх атомарно). Пам’ятайте: `configure session` підтримує лише визначений перелік функцій (ACL, QoS, інтерфейси) — перевіряйте сумісність.'
        },
        {
          term: 'Локальна консоль та аварійне відновлення з `loader>`',
          detail:
            'Якщо і OOB `mgmt0`, і in-band SSH недоступні, відновлення спирається на **послідовну консоль RJ-45 / USB** (9600 8N1), підключену до позасмугового консольного сервера. Якщо пошкоджений `startup-config` або втрачена змінна boot зупинили комутатор у `loader>`, інженери завантажують перевірений образ `nxos64` (`boot nxos64-cs...`) або безпечно скидають втрачені облікові дані під час фізичного обслуговування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Системний checkpoint відкату та журнали виконання',
          detail:
            'Щоразу при запуску `rollback running-config` NX-OS автоматично створює `system-rollback-checkpoint` перед застосуванням змін — це дає змогу відкотити навіть помилково запущений відкат. Переглядайте `show rollback log exec` і `show rollback log verify` для аудиту кожної команди.'
        },
        {
          title: 'Запобіжники вікна змін (таймери безпеки та утримання консолі)',
          detail:
            'На відміну від IOS `reload in 10`, NX-OS не має вбудованої команди `reload in` без EEM/планувальника (`feature scheduler`). Тому ризиковані зміни керування/AAA/маршрутизації спираються на (1) перевірену доступність консольного сервера, (2) зв’язку `checkpoint` + `rollback` і/або (3) перевірений на стенді скрипт таймера EEM/Python.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Запуск `rollback running-config checkpoint <name> atomic` через зміни, що перерозподіляють TCAM або видаляють/додають блоки `feature`, може не пройти перевірку через тимчасову зайнятість ресурсів — у такому разі сліпий `best-effort` здатен залишити порти вимкненими або VRF частково прив’язаними. Завжди аналізуйте `show rollback log verify` перед переходом від `atomic` до `best-effort`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Готуйте небезпечні правки ACL чи інтерфейсів у `configure session` із `verify`; тримайте активну сесію послідовної консолі (з перевіреним локальним входом `console`); при будь-якій аномалії запускайте `rollback running-config checkpoint <PRE> atomic`; а якщо втрачено всі площини керування без збереження `running-config`, контрольоване живлення по PDU завантажить недоторканий `startup-config`.'
        }
      ],
      cliTitles: [
        'Поетапне оновлення ACL через Configuration Session Manager та `verify` (Simulated evidence)',
        'Атомарний відкат за checkpoint та перевірка журналу відкату (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `verify` усередині `configure session ACL-MGMT-UPDATE` повертає `Verification successful` до впливу `commit` на живий трафік; `rollback running-config checkpoint CHG4821-PRE atomic` фіксує `Rollback completed successfully` у `show rollback log exec`.',
      troubleshooting: [
        {
          symptom: '`rollback running-config checkpoint <name> atomic` переривається з помилкою валідації без повернення конфігурації',
          causes: [
            'Цільова функція або апаратний ресурс змінилися несумісно (наприклад, зміна профілю TCAM або заблокований стан port-channel) між створенням checkpoint і відкатом.',
            'Інший адміністратор утримує незафіксовану `configure session` для тієї самої функції.'
          ],
          resolution: [
            'Перегляньте `show rollback log verify` і `show configuration session summary`, щоб знайти блокування ресурсів або проблемний рядок.',
            'Очистьте завислі невикористані сесії (`no configure session <stale>`) або усуньте блокування вручну перед повторним запуском `atomic`.'
          ]
        },
        {
          symptom: 'Комутатор зупиняється в запрошенні `loader>` після перезавантаження або оновлення і не завантажує NX-OS автоматично',
          causes: [
            'Адміністратор скопіював образ на `bootflash:`, але не оновив `boot nxos bootflash:<new-image>` і не зберіг `startup-config`.',
            'Пошкоджений або відсутній файл образу на `bootflash:`.'
          ],
          resolution: [
            'Підключіться через послідовну консоль (9600 8N1), перегляньте образи в `loader>` через `dir` і завантажте справний образ командою `boot nxos64-cs.10.4.x.bin`.',
            'Після завантаження NX-OS перевірте контрольну суму MD5/SHA256, задайте `boot nxos bootflash:<image>` та збережіть `copy running-config startup-config`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Підготовка змін у Session Manager та атомарний відкат',
        objectives: [
          'Підготувати й перевірити оновлення ACL усередині `configure session` перед застосуванням',
          'Виконати атомарний відкат і перевірити журнал аудиту'
        ],
        steps: [
          'Створіть `checkpoint PRE-ROLLBACK-LAB` і впевніться, що `show configuration session summary` порожній.',
          'Відкрийте `configure session LAB-ACL`, додайте ACL, запустіть `show configuration session LAB-ACL` і `verify`, потім виконайте `commit`.',
          'Запустіть `rollback running-config checkpoint PRE-ROLLBACK-LAB atomic` і перевірте `show rollback log exec` для підтвердження чистого відновлення.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому різниця між режимами відкату `atomic` і `best-effort` у Cisco NX-OS?',
          a: 'B1-B2: `atomic` або виконується повністю, або чисто скасовується без часткових змін, тоді як `best-effort` пропускає помилки та застосовує все, що вдасться. Детальніше рівня Senior: `rollback running-config checkpoint <name> atomic` попередньо валідує кожну згенеровану команду патчу відносно поточного стану системи; за збою хоча б одного рядка NX-OS припиняє операцію, залишаючи систему стабільною замість непередбачуваної напіввідкоченої конфігурації.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто використовувати `configure session` замість `configure terminal` і яке її обмеження?',
          a: 'B1-B2: Використовуйте `configure session` для підготовки, перевірки й атомарного застосування змін (як-от ACL чи QoS), але її підтримують не всі функції NX-OS. Детальніше рівня Senior: Configuration Session Manager запобігає частковому застосуванню ACL під час введення та перевіряє ємність TCAM до `commit`. Водночас частина глобальних/протокольних команд поза підтримуваним списком усе ще потребує `configure terminal`, тому сумісність перевіряйте на стенді.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо інженер заблокував увесь доступ по SSH і `mgmt0` у `running-config`, не зберігши `startup-config`, які є способи відновлення?',
          a: 'B1-B2: Підключитися через фізичну послідовну консоль або перезавантажити комутатор, щоб він піднявся з недоторканого `startup-config`. Детальніше рівня Senior: спершу спробуйте відновлення через послідовну консоль із `aaa authentication login console local` і виконайте `rollback running-config checkpoint <PRE>`. Якщо й консоль недоступна, контрольоване перезавантаження по живленню (PDU) поверне комутатор до незміненого `startup-config`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як NX-OS захищає вас на випадок помилкового відкату не до того checkpoint?',
          a: 'B1-B2: Перед виконанням будь-якого відкату NX-OS автоматично знімає `system-rollback-checkpoint`. Детальніше рівня Senior: перед застосуванням `rollback running-config` механізм контрольних точок зберігає поточний `running-config` у системний checkpoint, видимий у `show checkpoint summary`, що дає змогу миттєво скасувати сам відкат.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Wycofywanie konfiguracji, Session Manager i lokalne odzyskiwanie z konsoli',
      designBrief:
        'Wykonuj atomowe wycofanie przez `rollback running-config checkpoint`, bezpiecznie przygotowuj wieloliniowe zmiany w Configuration Session Manager (`configure session`) i realizuj deterministyczne odzyskiwanie z lokalnej konsoli lub `loader>`.',
      overview:
        'Wprowadzanie ryzykownych zmian routingu, list ACL lub `mgmt0` linia po linii w globalnym `configure terminal` naraża przełącznik na częściowe awarie przy zerwaniu SSH. **Cisco NX-OS** oferuje dwa mechanizmy ochronne: **Configuration Session Manager (`configure session`)** do buforowanej weryfikacji i atomowego `commit` oraz **`rollback running-config checkpoint`** (`atomic` vs `best-effort` vs `stop-at-first-failure`) do deterministycznego wycofania — w połączeniu z fizyczną konsolą szeregową i procedurami **`loader>`** w razie utraty dostępu zdalnego.',
      keyConcepts: [
        {
          term: 'Atomowe wycofanie (`rollback running-config checkpoint <name> atomic`)',
          detail:
            'NX-OS obsługuje trzy tryby wycofania: **`atomic`** (weryfikuje całą łatkę cofania i przerywa czysto przy jakimkolwiek błędzie, zapobiegając stanowi połowicznego wycofania), `best-effort` (pomija błędne linie i aplikuje resztę) oraz `stop-at-first-failure`. Zawsze preferuj najpierw `atomic`.'
        },
        {
          term: 'Configuration Session Manager (`configure session <name>`)',
          detail:
            'W odróżnieniu od natychmiastowego `configure terminal`, `configure session` buforuje edycje w prywatnej sesji roboczej (`verify` sprawdza składnię oraz dostępność zasobów/ACL w sprzęcie, `show configuration session <name>` prezentuje podgląd, a `commit` wdraża je atomowo). Uwaga: `configure session` obsługuje wybrane funkcje (ACL, QoS, interfejsy) — sprawdź zgodność.'
        },
        {
          term: 'Lokalna konsola i awaryjne odzyskiwanie z `loader>`',
          detail:
            'Gdy zarówno OOB `mgmt0`, jak i SSH in-band są niedostępne, odzyskiwanie opiera się na **konsoli szeregowej RJ-45 / USB** (9600 8N1) podpiętej do pozapasmowego serwera konsolowego. Jeśli uszkodzony `startup-config` lub brak zmiennej boot zatrzyma przełącznik w `loader>`, inżynierowie uruchamiają zweryfikowany obraz `nxos64` (`boot nxos64-cs...`) lub bezpiecznie resetują utracone poświadczenia podczas prac fizycznych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Systemowy punkt wycofania i dzienniki wykonania',
          detail:
            'Za każdym razem przy wywołaniu `rollback running-config` NX-OS automatycznie zapisuje `system-rollback-checkpoint` przed wprowadzeniem cofnięcia — pozwalając cofnąć nawet omyłkowy rollback. Analizuj `show rollback log exec` i `show rollback log verify` do audytu każdego polecenia.'
        },
        {
          title: 'Zabezpieczenia okna zmian (brak natywnego `reload in` i utrzymanie konsoli)',
          detail:
            'W przeciwieństwie do IOS `reload in 10`, NX-OS nie ma wbudowanego polecenia `reload in` bez EEM/harmonogramu (`feature scheduler`). Dlatego ryzykowne zmiany zarządzania/AAA/routingu opierają się na (1) zweryfikowanej łączności z serwerem konsoli, (2) duecie `checkpoint` + `rollback` oraz/lub (3) przetestowanym w labie skrypcie timera EEM/Python.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Uruchomienie `rollback running-config checkpoint <name> atomic` przez zmiany przełączające duży podział TCAM lub usuwające/dodające bloki `feature` może nie przejść weryfikacji przy chwilowym zajęciu zasobów — ślepe przejście na `best-effort` grozi pozostawieniem portów wyłączonych lub VRF powiązanych połowicznie. Zawsze sprawdź `show rollback log verify` przed rezygnacją z `atomic`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przygotuj ryzykowne zmiany ACL lub interfejsów w `configure session` z `verify`; utrzymuj otwartą sesję konsoli szeregowej (z przetestowanym lokalnym logowaniem `console`); w razie anomalii wykonaj `rollback running-config checkpoint <PRE> atomic`; a jeśli odcięte zostaną wszystkie płaszczyzny zarządzania bez zapisu `running-config`, kontrolowany restart zasilania PDU przywróci nienaruszony `startup-config`.'
        }
      ],
      cliTitles: [
        'Buforowana aktualizacja ACL w Configuration Session Manager z `verify` (Simulated evidence)',
        'Atomowe wycofanie z punktu kontrolnego i weryfikacja logów rollbacku (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `verify` wewnątrz `configure session ACL-MGMT-UPDATE` zwraca `Verification successful` przed wpływem `commit` na żywy ruch; `rollback running-config checkpoint CHG4821-PRE atomic` zapisuje `Rollback completed successfully` w `show rollback log exec`.',
      troubleshooting: [
        {
          symptom: '`rollback running-config checkpoint <name> atomic` przerywa pracę błędem weryfikacji bez cofnięcia konfiguracji',
          causes: [
            'Docelowa funkcja lub zasób sprzętowy zmieniły się niekompatybilnie (np. niezgodność regionu TCAM lub zablokowany stan port-channel) między utworzeniem checkpointu a wycofaniem.',
            'Inny administrator utrzymuje niezatwierdzoną blokadę `configure session` dla tej samej funkcji.'
          ],
          resolution: [
            'Sprawdź `show rollback log verify` oraz `show configuration session summary`, aby znaleźć blokadę zasobów lub dokładną błędną linię.',
            'Usuń zaległe nieużywane sesje (`no configure session <stale>`) lub ręcznie usuń przyczynę blokady przed ponowieniem `atomic`.'
          ]
        },
        {
          symptom: 'Przełącznik zatrzymuje się na zachęcie `loader>` po restarcie lub aktualizacji i nie uruchamia automatycznie NX-OS',
          causes: [
            'Administrator wgrał nowy obraz na `bootflash:`, ale nie zaktualizował `boot nxos bootflash:<new-image>` i nie zapisał `startup-config`.',
            'Uszkodzony lub brakujący plik obrazu startowego na `bootflash:`.'
          ],
          resolution: [
            'Połącz się przez konsolę szeregową (9600 8N1), wyświetl obrazy w `loader>` przez `dir` i uruchom sprawny obraz poleceniem `boot nxos64-cs.10.4.x.bin`.',
            'Po starcie NX-OS zweryfikuj sumę kontrolną MD5/SHA256, ustaw `boot nxos bootflash:<image>` oraz zapisz `copy running-config startup-config`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przygotowanie zmian w Session Manager i atomowy rollback',
        objectives: [
          'Przygotować i zweryfikować aktualizację ACL wewnątrz `configure session` przed zatwierdzeniem',
          'Wykonać atomowe wycofanie i sprawdzić dziennik audytowy'
        ],
        steps: [
          'Utwórz `checkpoint PRE-ROLLBACK-LAB` i potwierdź, że `show configuration session summary` jest czyste.',
          'Otwórz `configure session LAB-ACL`, dodaj listę ACL, uruchom `show configuration session LAB-ACL` oraz `verify`, a następnie `commit`.',
          'Wykonaj `rollback running-config checkpoint PRE-ROLLBACK-LAB atomic` i sprawdź `show rollback log exec`, potwierdzając czyste odtworzenie.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między trybami wycofania `atomic` i `best-effort` w Cisco NX-OS?',
          a: 'B1-B2: `atomic` wykonuje się w całości albo przerywa czysto bez zmian częściowych, podczas gdy `best-effort` pomija błędy i stosuje to, co się uda. Szczegóły Senior: `rollback running-config checkpoint <name> atomic` waliduje wstępnie każdą wygenerowaną komendę łatki względem bieżącego stanu systemu; jeśli choć jedna linia zawiedzie, NX-OS przerywa i pozostawia przełącznik nienaruszony zamiast tworzyć nieprzewidywalny stan połowiczny.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy stosować `configure session` zamiast `configure terminal` i jakie jest jej ograniczenie?',
          a: 'B1-B2: Używaj `configure session` do buforowania, sprawdzania i atomowego wdrażania zmian typu ACL czy QoS, ale nie każda funkcja NX-OS ją wspiera. Szczegóły Senior: Configuration Session Manager zapobiega częściowemu wdrożeniu ACL podczas wpisywania i sprawdza pojemność TCAM przed `commit`. Część globalnych komend i protokołów spoza obsługiwanych funkcji nadal wymaga `configure terminal`, więc przetestuj zgodność w labie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli inżynier odciął cały dostęp SSH i `mgmt0` w `running-config` bez zapisu `startup-config`, jakie opcje przywracają przełącznik?',
          a: 'B1-B2: Podłącz się przez fizyczną konsolę szeregową lub zrestartuj przełącznik, aby uruchomił się z nienaruszonego `startup-config`. Szczegóły Senior: najpierw spróbuj odzyskania z konsoli szeregowej przy użyciu `aaa authentication login console local` i uruchom `rollback running-config checkpoint <PRE>`. Jeśli konsola też jest niedostępna, kontrolowany restart zasilania PDU przywróci nietknięty `startup-config`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak NX-OS chroni przed przypadkowym wycofaniem do niewłaściwego checkpointu?',
          a: 'B1-B2: NX-OS automatycznie zapisuje `system-rollback-checkpoint` tuż przed uruchomieniem dowolnego wycofania. Szczegóły Senior: przed wykonaniem `rollback running-config` silnik punktów kontrolnych wykonuje migawkę stanu przed wycofaniem do systemowego checkpointu widocznego w `show checkpoint summary`, co pozwala natychmiast cofnąć sam rollback.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 9. nx5d2a-nxos-ntp-dns-syslog
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-ntp-dns-syslog',
    {
      title: 'NTP, DNS, Syslog та служби адміністрування у vrf management',
      designBrief:
        'Стандартизуйте NTP (RFC 5905), розв’язання DNS та структурований Syslog (RFC 5424) усередині `vrf management` для точної кореляції подій фабрики, валідації сертифікатів X.509 і централізованого аудиту в SIEM.',
      overview:
        'Точна розподілена телеметрія та хронологія розслідування інцидентів залежать від синхронізованих годинників і надійного доставлення логів із кожного Nexus spine та leaf. У **Cisco NX-OS** служби **NTP (`RFC 5905`)**, **DNS (`ip name-server`)** та **Syslog (`RFC 5424`)** потрібно явно прив’язувати до **`use-vrf management`** і джерельного інтерфейсу **`mgmt0`**, щоб позасмугова телеметрія не конкурувала з трафіком клієнтів і не губилася в `default` VRF.',
      keyConcepts: [
        {
          term: 'Точність часу NTP (`RFC 5905`) і довіра до сертифікатів',
          detail:
            'Автентифікований NTP (`ntp server <ip> use-vrf management`, `ntp source-interface mgmt0`) утримує годинники синхронізованими з точністю до мілісекунд по всіх парах leaf/spine — це критично для кореляції збоїв BGP/BFD, перевірки термінів дії TLS/X.509 та розслідувань за `accounting log`.'
        },
        {
          term: 'Syslog (`RFC 5424`), мілісекунди та пересилання до SIEM',
          detail:
            'Команди `logging timestamp milliseconds` і `logging server <ip> 6 use-vrf management` (рівень `informational` або `notifications`) разом із `logging source-interface mgmt0` гарантують субсекундну впорядкованість подій та незмінну IP-адресу джерела на боці SIEM.'
        },
        {
          term: 'Розв’язання імен DNS у межах Management VRF',
          detail:
            'NX-OS розділяє клієнтські DNS-запити за VRF (`vrf context management` -> `ip domain-name ...`, `ip name-server <ip> use-vrf management`). Уникайте зависань CLI через випадкові широкомовні запити, вимикаючи `no ip domain-lookup` у немаршрутизованому `default` VRF.'
        }
      ],
      architectureDetails: [
        {
          title: 'Резервування Stratum-1/2 NTP та автентифікація',
          detail:
            'Завжди налаштовуйте щонайменше **три** незалежні джерела NTP (або два внутрішні Stratum-2 сервери з різними еталонами Stratum-1) із симетричними ключами (`ntp authentication-key`), де це підтримується, щоб збій чи підміна одного джерела не зсунули час усієї фабрики.'
        },
        {
          title: 'Розмір буферів Syslog та обмеження консольного потоку',
          detail:
            'Акуратно налаштовуйте `logging logfile messages 5 size 4194304` і `logging monitor` / `logging console`: увімкнення `logging console 7` (debugging) на послідовному порту під час шторму лінків здатне загальмувати планувальник CPU, тоді як налаштування рівнів `0–4` зберігає критичні аварійні сигнали без перевантаження CPU.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не спрямовуйте `logging console 7` (debug) або недросельовані логи флапів на послідовну консоль 9600 біт/с під час аварії фабрики; повільний буфер UART створює зворотний тиск на VSH і CPU control plane. Також перевіряйте синхронізацію NTP (`RFC 5905`) до ввімкнення суворої перевірки сертифікатів TLS, бо збитий апаратний годинник (наприклад, 1970 рік) відхилить дійсні сертифікати X.509.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Створіть `checkpoint pre-admin-services` перед редагуванням ключів NTP, серверів Syslog або DNS. Якщо надто детальний рівень syslog перевантажує SIEM чи блокує консоль, негайно виконайте `no logging console` (або підніміть поріг до `logging console 3`) і відкотіться до `pre-admin-services`.'
        }
      ],
      cliTitles: [
        'Налаштування NTP, DNS та Syslog у `vrf management` на Day-1 (Simulated evidence)',
        'Перевірка синхронізації NTP, статусу журналювання та DNS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ntp peer-status` позначає `192.0.2.60` зірочкою `*` (синхронізовано) з низьким зміщенням і джитером, `show logging status` підтверджує активність `192.0.2.70` у `vrf management` із джерелом `mgmt0`, а `show logging last 20` виводить UTC-мітки часу з точністю до мілісекунд.',
      comparisonTable: {
        title: 'Служби адміністрування NX-OS: `default` VRF проти прив’язки до `management`',
        headers: ['Служба', 'RFC / Стандарт', 'Синтаксис прив’язки до Management VRF', 'Наслідок без прив’язки'],
        rows: [
          ['NTP', 'RFC 5905', '`ntp server <ip> use-vrf management`', 'Годинник розходиться; TLS-сертифікати й кореляція логів падають'],
          ['Syslog', 'RFC 5424', '`logging server <ip> <sev> use-vrf management`', 'SIEM не отримує жодних OOB-логів під час інцидентів'],
          ['Клієнт DNS', 'RFC 1035', '`vrf context management` -> `ip name-server`', 'Імена хостів не розв’язуються через `mgmt0`'],
          ['SNMP Traps', 'RFC 3414 / 3416', '`snmp-server host <ip> ... use-vrf management`', 'Трапи NMS тихо губляться в `default` VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show ntp peer-status` показує `reach 0` або застрягає у `.INIT.` після додавання NTP-серверів',
          causes: [
            'Пропущено `use-vrf management` у команді `ntp server`.',
            'Міжмережевий екран між `mgmt0` і NTP-сервером блокує UDP порт 123 або асиметричний маршрут губить відповіді.'
          ],
          resolution: [
            'Перевірте `show running-config | include ntp` на наявність `use-vrf management` та `ntp source-interface mgmt0`.',
            'Протестуйте OOB-зв’язність (`ping 192.0.2.60 vrf management`) і відкрийте UDP/123 на OOB-фаєрволі.'
          ]
        },
        {
          symptom: 'SIEM фіксує логи з хаотичними часовими мітками або втратою мілісекундного порядку між парою vPC',
          causes: [
            'На комутаторах різняться локальні часові пояси замість єдиного UTC (`clock timezone UTC 0 0`).',
            'Вимкнено `logging timestamp milliseconds`, що зливає субсекундні флапи port-channel в одну секунду.'
          ],
          resolution: [
            'Уніфікуйте `clock timezone UTC 0 0` і `logging timestamp milliseconds` на всіх комутаторах Nexus.',
            'Перевірте через `show ntp status`, що обидва партнери vPC мають синхронізований stratum.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Уніфікація OOB NTP та Syslog RFC 5424',
        objectives: [
          'Детерміновано прив’язати NTP, DNS і Syslog до `vrf management` та `mgmt0`',
          'Перевірити UTC-мітки з мілісекундами та обмеження рівня консольних повідомлень'
        ],
        steps: [
          'Налаштуйте `clock timezone UTC 0 0`, два `ntp server ... use-vrf management` і `ntp source-interface mgmt0`.',
          'Додайте `logging server 192.0.2.70 6 use-vrf management`, `logging timestamp milliseconds` і обмежте `logging console 3`.',
          'Виконайте `show ntp peer-status` і `show logging status`, щоб підтвердити синхронізацію без витоку в `default` VRF.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому комутатори ЦОД завжди мають використовувати `clock timezone UTC 0 0` та `logging timestamp milliseconds`?',
          a: 'B1-B2: UTC усуває плутанину з переведенням годинників між майданчиками, а мілісекунди показують точний порядок швидких збоїв. Детальніше рівня Senior: під час аварії vPC чи BGP десятки подій link-down, LACP і BFD спрацьовують протягом однієї секунди. Мілісекундні UTC-мітки дають змогу точно корелювати події між пристроями в SIEM без похибок часових поясів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як несинхронізований годинник NTP може порушити роботу TLS у NX-API або gNMI?',
          a: 'B1-B2: Якщо годинник комутатора збитий, справні сертифікати безпеки виглядатимуть простроченими або ще не дійсними. Детальніше рівня Senior: перевірка сертифікатів X.509 (`notBefore` / `notAfter`) спирається на точний системний час. Комутатор зі скинутим годинником відхилятиме валідні CA/серверні сертифікати, доки NTP (`RFC 5905`) не виконає синхронізацію.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо залишити `logging console 7` увімкненим на Nexus 9000 під час інтенсивної події control plane?',
          a: 'B1-B2: Потік налагоджувальних повідомлень на повільний послідовний порт може загальмувати CLI та CPU комутатора. Детальніше рівня Senior: послідовний UART працює на 9600 біт/с; синхронне виведення інтенсивного syslog рівня 6/7 заповнює буфери консолі та підвищує навантаження на CPU супервізора. Промислові стандарти обмежують `logging console` рівнем `3` (`errors`) або `4` (`warnings`), відправляючи `level 6` асинхронно через `mgmt0` до SIEM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `use-vrf management` потрібно вказувати окремо для NTP і Syslog навіть після налаштування `vrf context management`?',
          a: 'B1-B2: Клієнти керування NX-OS усталено працюють у `default` VRF, доки кожній службі явно не вказати `management`. Детальніше рівня Senior: `vrf context management` створює таблицю маршрутизації для `mgmt0`, але окремі демони (`ntpd`, `syslogd`, `tacacs`) відкривають сокети у `default` VRF без явного `use-vrf management` і `source-interface mgmt0`.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'NTP, DNS, Syslog i usługi administracyjne w vrf management',
      designBrief:
        'Ustandaryzuj NTP (RFC 5905), rozwiązywanie nazw DNS oraz ustrukturyzowany Syslog (RFC 5424) wewnątrz `vrf management` dla precyzyjnej korelacji zdarzeń fabricu, walidacji certyfikatów X.509 i centralnego audytu SIEM.',
      overview:
        'Dokładna telemetria rozproszona oraz oś czasu analizy incydentów wymagają zsynchronizowanych zegarów i niezawodnego dostarczania logów z każdego przełącznika Nexus spine i leaf. W **Cisco NX-OS** usługi **NTP (`RFC 5905`)**, **DNS (`ip name-server`)** oraz **Syslog (`RFC 5424`)** muszą być jawnie powiązane z **`use-vrf management`** i interfejsem źródłowym **`mgmt0`**, aby ruch administracyjny OOB nie konkurował z ruchem produkcyjnym ani nie gubił się w VRF `default`.',
      keyConcepts: [
        {
          term: 'Dyscyplina czasu NTP (`RFC 5905`) i zaufanie certyfikatów',
          detail:
            'Uwierzytelniany NTP (`ntp server <ip> use-vrf management`, `ntp source-interface mgmt0`) utrzymuje zegary zsynchronizowane z dokładnością do milisekund w parach leaf/spine — niezbędną do korelacji klapnięć BGP/BFD, weryfikacji ważności TLS/X.509 i osi czasu `accounting log`.'
        },
        {
          term: 'Syslog (`RFC 5424`), milisekundy i wysyłka do SIEM',
          detail:
            'Konfiguracja `logging timestamp milliseconds` oraz `logging server <ip> 6 use-vrf management` (poziom `informational` lub `notifications`) z `logging source-interface mgmt0` zapewnia subsekundową kolejność zdarzeń i spójny adres źródłowy przełącznika w SIEM.'
        },
        {
          term: 'Rozwiązywanie nazw DNS ograniczone do Management VRF',
          detail:
            'NX-OS rozdziela zapytania DNS według VRF (`vrf context management` -> `ip domain-name ...`, `ip name-server <ip> use-vrf management`). Unikaj zawieszania CLI przez przypadkowe zapytania rozgłoszeniowe, wyłączając `no ip domain-lookup` w nietrasowanym VRF `default`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Redundancja NTP Stratum-1/2 i uwierzytelnianie',
          detail:
            'Zawsze konfiguruj co najmniej **trzy** niezależne źródła NTP (lub dwa wewnętrzne serwery Stratum-2 oparte na różnych zegarach Stratum-1) z kluczami symetrycznymi (`ntp authentication-key`), gdzie jest to obsługiwane, aby dryfujący lub fałszywy zegar nie zaburzył czasu całego fabricu.'
        },
        {
          title: 'Rozmiar buforów Syslog i limity konsoli szeregowej',
          detail:
            'Rozważnie dobieraj `logging logfile messages 5 size 4194304` oraz `logging monitor` / `logging console`: pozostawienie `logging console 7` (debugging) na porcie szeregowym podczas burzy klapnięć łączy potrafi zdławić szeregowanie CPU, podczas gdy strojenie poziomów `0–4` zachowuje krytyczne alarmy bez obciążania CPU.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie kieruj `logging console 7` (debug) ani nieograniczonych logów klapnięć na konsolę szeregową 9600 bps podczas awarii fabricu; powolny bufor UART tworzy przeciwciśnienie obciążające VSH i CPU control plane. Zweryfikuj także osiągalność NTP (`RFC 5905`) przed włączeniem ścisłej weryfikacji certyfikatów TLS, ponieważ rozsynchronizowany zegar sprzętowy (np. rok 1970) odrzuci poprawne certyfikaty X.509.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj `checkpoint pre-admin-services` przed zmianą kluczy NTP, celów Syslog lub ustawień DNS. Jeśli zbyt głośny poziom syslog zalewa SIEM lub blokuje konsolę, natychmiast wydaj `no logging console` (lub podnieś próg do `logging console 3`) i wykonaj rollback do `pre-admin-services`.'
        }
      ],
      cliTitles: [
        'Konfiguracja Day-1 dla NTP, DNS i Syslog w `vrf management` (Simulated evidence)',
        'Weryfikacja synchronizacji NTP, logowania i DNS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ntp peer-status` oznacza `192.0.2.60` gwiazdką `*` (zsynchronizowany peer) z niskim offsetem i jitterem, `show logging status` potwierdza aktywny serwer `192.0.2.70` w `vrf management` ze źródłem `mgmt0`, a `show logging last 20` pokazuje znaczniki UTC z dokładnością do milisekund.',
      comparisonTable: {
        title: 'Usługi administracyjne NX-OS: VRF `default` vs powiązanie z `management`',
        headers: ['Usługa', 'RFC / Standard', 'Składnia powiązania z Management VRF', 'Skutek braku powiązania'],
        rows: [
          ['NTP', 'RFC 5905', '`ntp server <ip> use-vrf management`', 'Dryf zegara; awaria certyfikatów TLS i korelacji logów'],
          ['Syslog', 'RFC 5424', '`logging server <ip> <sev> use-vrf management`', 'SIEM nie otrzymuje logów OOB podczas incydentów'],
          ['Klient DNS', 'RFC 1035', '`vrf context management` -> `ip name-server`', 'Nazwy hostów nie rozwiązują się przez `mgmt0`'],
          ['Pułapki SNMP', 'RFC 3414 / 3416', '`snmp-server host <ip> ... use-vrf management`', 'Pułapki NMS po cichu gubią się w VRF `default`']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show ntp peer-status` pokazuje `reach 0` lub utknął w `.INIT.` po dodaniu serwerów NTP',
          causes: [
            'Pominięto `use-vrf management` w poleceniu `ntp server`.',
            'Zapora między `mgmt0` a serwerem NTP blokuje port UDP 123 lub asymetryczny routing gubi odpowiedzi.'
          ],
          resolution: [
            'Sprawdź `show running-config | include ntp` pod kątem obecności `use-vrf management` i `ntp source-interface mgmt0`.',
            'Przetestuj łączność OOB (`ping 192.0.2.60 vrf management`) i zweryfikuj regułę UDP/123 na zaporze OOB.'
          ]
        },
        {
          symptom: 'SIEM odbiera logi z niespójnymi znacznikami czasu lub bez kolejności milisekundowej między parą vPC',
          causes: [
            'Lokalne strefy czasowe różnią się między przełącznikami zamiast ujednoliconego UTC (`clock timezone UTC 0 0`).',
            'Wyłączono `logging timestamp milliseconds`, co spłaszcza subsekundowe klapnięcia port-channel do tej samej sekundy.'
          ],
          resolution: [
            'Ustandaryzuj `clock timezone UTC 0 0` oraz `logging timestamp milliseconds` na wszystkich przełącznikach Nexus.',
            'Sprawdź przez `show ntp status`, że obaj partnerzy vPC utrzymują zsynchronizowany stratum.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Standaryzacja OOB NTP i Syslog RFC 5424',
        objectives: [
          'Powiązać deterministycznie NTP, DNS i Syslog z `vrf management` oraz `mgmt0`',
          'Zweryfikować znaczniki UTC w milisekundach i ochronę poziomu konsoli'
        ],
        steps: [
          'Skonfiguruj `clock timezone UTC 0 0`, dwa serwery `ntp server ... use-vrf management` oraz `ntp source-interface mgmt0`.',
          'Ustaw `logging server 192.0.2.70 6 use-vrf management`, `logging timestamp milliseconds` i ogranicz `logging console 3`.',
          'Uruchom `show ntp peer-status` i `show logging status`, potwierdzając synchronizację bez wycieku do VRF `default`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przełączniki w centrach danych powinny zawsze stosować `clock timezone UTC 0 0` oraz `logging timestamp milliseconds`?',
          a: 'B1-B2: UTC eliminuje zamieszanie ze zmianą czasu między lokalizacjami, a milisekundy ujawniają dokładną kolejność szybkich zdarzeń. Szczegóły Senior: podczas awarii vPC lub BGP dziesiątki zdarzeń link-down, LACP i BFD pojawiają się w jednej sekundzie. Znaczniki UTC w milisekundach umożliwiają dokładną korelację między urządzeniami w SIEM bez błędów stref czasowych.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób niezsynchronizowany zegar NTP może zablokować połączenia TLS dla NX-API lub gNMI?',
          a: 'B1-B2: Gdy zegar przełącznika jest błędny, poprawne certyfikaty bezpieczeństwa wyglądają na wygasłe lub jeszcze nieważne. Szczegóły Senior: walidacja certyfikatów X.509 (`notBefore` / `notAfter`) opiera się na dokładnym czasie systemowym. Przełącznik z wyzerowanym zegarem odrzuci ważne certyfikaty CA/serwera do momentu synchronizacji NTP (`RFC 5905`).',
          difficulty: 'Senior'
        },
        {
          q: 'Co się dzieje, gdy `logging console 7` pozostanie włączone na Nexus 9000 podczas intensywnego zdarzenia control plane?',
          a: 'B1-B2: Zalewanie powolnego portu szeregowego komunikatami debug potrafi spowolnić CLI i CPU przełącznika. Szczegóły Senior: konsola szeregowa UART działa z prędkością 9600 bps; synchroniczne wypisywanie dużego wolumenu logów poziomu 6/7 zapycha bufory wyjściowe i zwiększa obciążenie CPU supervisora. Standardy produkcyjne ograniczają `logging console` do poziomu `3` (`errors`) lub `4` (`warnings`), wysyłając `level 6` asynchronicznie przez `mgmt0` do SIEM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `use-vrf management` trzeba podawać osobno w NTP i Syslog mimo skonfigurowania `vrf context management`?',
          a: 'B1-B2: Klienci zarządzania NX-OS domyślnie używają VRF `default`, dopóki każdej usłudze jawnie nie wskaże się `management`. Szczegóły Senior: `vrf context management` tworzy tablicę routingu dla `mgmt0`, lecz poszczególne demony (`ntpd`, `syslogd`, `tacacs`) otwierają gniazda w VRF `default` bez jawnego `use-vrf management` i `source-interface mgmt0`.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 10. nx5d2a-nxos-snmp-telemetry
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-snmp-telemetry',
    {
      title: 'Основи SNMPv3 та потокової телеметрії на основі моделей (gRPC / gNMI)',
      designBrief:
        'Порівняйте навантаження застарілого опитування SNMP із захищеним SNMPv3 (`authPriv`) і потоковою телеметрією gRPC/gNMI (`feature telemetry`) на комутаторах Nexus 9000.',
      overview:
        'Застаріле опитування **SNMPv1/v2c** витрачає ресурси CPU супервізора на обхід великих дерев MIB кожні 5 хвилин, пропускає субсекундні мікровсплески та передає відкриті community-рядки. У **Cisco NX-OS 10.4(x)** підприємства захищають застарілі NMS за допомогою **SNMPv3 `authPriv` (SHA-2/AES-128)** строго у `vrf management`, водночас впроваджуючи **Model-Driven Streaming Telemetry (`feature telemetry` / gRPC / gNMI)** для передавання структурованих метрик YANG/OpenConfig з інтервалом від часток секунди до 10 секунд із мінімальним навантаженням на control plane.',
      keyConcepts: [
        {
          term: 'SNMPv3 `authPriv` проти відкритого SNMPv1/v2c',
          detail:
            'Ніколи не використовуйте community-рядки SNMPv1/v2c у продакшені. SNMPv3 (`priv` = автентифікація + шифрування) вимагає облікових даних USM із SHA-автентифікацією та шифруванням AES-128 у парі з read-only правами та ACL підмережі керування.'
        },
        {
          term: 'Навантаження опитування SNMP проти push-телеметрії',
          detail:
            'Часті запити `snmpbulkwalk` по тисячах VLAN, ARP і лічильників портів створюють піки CPU на VSH/MTS/SNMPD і грубі 5-хвилинні середні значення. **Потокова телеметрія** передає бінарні метрики Protobuf/GPB або JSON постійними потоками gRPC/HTTP2 безпосередньо з внутрішніх сховищ NX-OS.'
        },
        {
          term: 'Шляхи сенсорів gNMI та YANG (`Cisco-NX-OS-device` і OpenConfig)',
          detail:
            'NX-OS підтримує як вихідну dial-out (`telemetry` destination-group), так і вхідну dial-in **gNMI** (`feature grpc` / `feature telemetry`) підписку на нативні моделі Cisco YANG (`System/intf-items`) або вендор-незалежні OpenConfig (`openconfig-interfaces`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Захист трапів і опитувань SNMPv3 у `vrf management`',
          detail:
            'Завжди прив’язуйте отримувачів SNMPv3-трапів через `use-vrf management`, обмежуйте доступ опитування через `snmp-server user <uname> network-operator auth sha <auth> priv aes-128 <priv> use-ipv4acl MGMT-SNMP-ACL` і уникайте RW-рядків запису без крайньої потреби.'
        },
        {
          title: 'Періодичність телеметрії, мікровсплески та пропускна здатність колектора',
          detail:
            'Потокова телеметрія дає змогу знімати скидання буферів ASIC, глибину черг QoS та лічильники інтерфейсів кожні `5000–10000 ms` (або за подією `on-change` для стану BGP/портів). Оцінюйте продуктивність колекторів (Telegraf/Influx/Prometheus) і канал `mgmt0` перед запуском суб-5-секундних інтервалів на сотнях leaf-комутаторів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Субсекундні інтервали (`sample-interval 1000`) на широких wildcard-шляхах YANG (як-от повні таблиці RIB або MAC) здатні перенаситити 1G-аплінк `mgmt0` або перевантажити CPU демона `telemetry`. Починайте з точкових шляхів інтерфейсів, CPU і BGP-сусідів із кроком `10000 ms` (`10 s`) або `on-change` і ніколи не розгортайте нешифрований/неавтентифікований gRPC у спільних мережах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зробіть `checkpoint pre-telemetry` перед активацією `feature telemetry` або зміною ключів USM у SNMPv3. Якщо підписки телеметрії спричиняють стрибок CPU супервізора (`show processes cpu sort | include telemetry|snmpd`), зупиніть підписку (`no subscription <id>`) або поверніть стан через `rollback running-config checkpoint pre-telemetry`.'
        }
      ],
      cliTitles: [
        'Захищена конфігурація SNMPv3 `authPriv` та ACL керування (Simulated evidence)',
        'Базова підписка потокової телеметрії (gRPC Dial-Out) у `vrf management` (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show snmp user` виводить `nms_ro_v3` із `sha` + `aes-128` та обмеженням `MGMT-SNMP-ACL`; `show telemetry transport` показує сесію `100` у стані `Connected` через `vrf management` із передаванням GPB по gRPC на `192.0.2.76:57500`.',
      comparisonTable: {
        title: 'Опитування SNMPv3 проти потокової телеметрії (gRPC / gNMI)',
        headers: ['Критерій', 'SNMPv3 (Опитування + Трапи)', 'Потокова телеметрія (gRPC / gNMI)'],
        rows: [
          ['Модель збору', 'Синхронне опитування pull (1–5 хв)', 'Потокова передача push dial-out / dial-in (1–10 с / on-change)'],
          ['Кодування даних', 'ASN.1 / BER OID', 'YANG-модельований Protobuf (GPB) або JSON'],
          ['Навантаження на CPU control plane', 'Високе під час масових обходів MIB', 'Низька стабільна серіалізація зі внутрішніх БД'],
          ['Видимість мікровсплесків', 'Низька (усереднення за 5 хв)', 'Висока (інтервали <10 с + події скидання буферів)'],
          ['Профіль безпеки', 'USM SHA/AES-128 + ACL (`authPriv`)', 'Шифрований транспорт HTTP/2 TLS/mTLS + RBAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Запити SNMPv3 від NMS завершуються тайм-аутом попри правильне ім’я користувача та доступність `mgmt0`',
          causes: [
            'У `MGMT-SNMP-ACL` не додано IP колектора NMS або змінився SNMP engineID після заміни шасі.',
            'Незбіг алгоритмів auth/priv (наприклад, NMS налаштовано на MD5/DES, а комутатор вимагає SHA/AES-128).'
          ],
          resolution: [
            'Перевірте `show snmp user`, `show snmp engineID` та лічильники спрацювань `show ip access-lists MGMT-SNMP-ACL`.',
            'Узгодьте профіль NMS суворо на SHA + AES-128 (`authPriv`) та перевірте `use-vrf management` для трапів/інформів.'
          ]
        },
        {
          symptom: '`show telemetry transport` показує `Disconnected` або `Connecting` до gRPC-колектора',
          causes: [
            'У `destination-profile` телеметрії пропущено `use-vrf management`, через що TCP SYN gRPC пішов у `default` VRF.',
            'Невідповідність шифрів/сертифіката TLS або блокування TCP/57500 на фаєрволі.'
          ],
          resolution: [
            'Перевірте наявність `use-vrf management` і `source-interface mgmt0` у `telemetry` -> `destination-profile`.',
            'Перегляньте `show telemetry control stats` та перевірте доступність TCP/57500 із `mgmt0`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захист SNMPv3 та перевірка підписки gRPC-телеметрії',
        objectives: [
          'Замінити відкритий SNMPv2c на захищений SNMPv3 `authPriv` з ACL',
          'Налаштувати 10-секундну підписку потокової телеметрії gRPC із прив’язкою до `vrf management`'
        ],
        steps: [
          'Видаліть усі застарілі рядки `snmp-server community` і створіть `nms_ro_v3` із SHA/AES-128 та `MGMT-SNMP-ACL`.',
          'Увімкніть `feature telemetry`, задайте `destination-profile use-vrf management` і підпишіться на вхідну статистику інтерфейсу з `sample-interval 10000`.',
          'Перегляньте `show telemetry transport` і `show processes cpu sort | include snmpd|telemetry`, щоб порівняти навантаження на CPU.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому потокова телеметрія краще за опитування SNMP виявляє мікровсплески в ЦОД і менше навантажує CPU?',
          a: 'B1-B2: Телеметрія сама надсилає структуровані дані кожні кілька секунд замість повільних опитувань MIB кожні 5 хвилин. Детальніше рівня Senior: опитування SNMP запускає обходи ASN.1/BER через VSH/SNMPD, що створюють піки CPU та згладжують короткі втрати. Потокова телеметрія використовує моделі YANG поверх gRPC/HTTP2 для надсилання GPB/JSON кожні 5–10 с або за подією `on-change`, фіксуючи переповнення черг за меншого навантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Який ризик безпеки залишається, якщо залишити SNMPv2c увімкненим поруч із SNMPv3?',
          a: 'B1-B2: SNMPv2c передає паролі (community) відкритим текстом і обходить шифрування SNMPv3. Детальніше рівня Senior: будь-який активний `snmp-server community` дає змогу перехопити рядок доступу пасивним прослуховуванням і знецінює захист USM `authPriv`. Виробничі стандарти вимагають повного видалення v1/v2c community та обмеження користувачів SNMPv3 через `use-ipv4acl`.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між підписками `on-change` та періодичним `sample-interval` у телеметрії gNMI/NX-OS?',
          a: 'B1-B2: `on-change` надсилає оновлення лише при зміні стану, а `sample-interval` — регулярно за таймером. Детальніше рівня Senior: застосовуйте `on-change` для дискретних подій стану — переходів сусідів BGP, стану vPC чи підняття/падіння портів — щоб тривоги надходили за мілісекунди без зайвого шуму. Використовуйте `sample-interval` (наприклад, `10000 ms`) для безперервних лічильників трафіку, CRC і буферів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому в `telemetry` `destination-profile` необхідно явно задавати `use-vrf management`?',
          a: 'B1-B2: Без цього телеметрія намагатиметься з’єднатися з колектором через робочий `default` VRF замість OOB `mgmt0`. Детальніше рівня Senior: як і NTP чи Syslog, транспорт телеметрії NX-OS усталено працює в `default` VRF. Прив’язка `use-vrf management` і `source-interface mgmt0` спрямовує потоки телеметрії виключно в ізольовану OOB-мережу.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Podstawy SNMPv3 i strumieniowej telemetrii opartej na modelach (gRPC / gNMI)',
      designBrief:
        'Porównaj narzut starszego odpytywania SNMP z utwardzonym SNMPv3 (`authPriv`) oraz strumieniową telemetrią gRPC/gNMI (`feature telemetry`) na przełącznikach Nexus 9000.',
      overview:
        'Starsze odpytywanie **SNMPv1/v2c** marnuje czas procesora supervisora na przemierzanie dużych drzew MIB co 5 minut, gubi subsekundowe mikrowybuchy ruchu i przesyła jawne ciągi community. W **Cisco NX-OS 10.4(x)** organizacje zabezpieczają starsze systemy NMS przez **SNMPv3 `authPriv` (SHA-2/AES-128)** ściśle w `vrf management`, wdrażając równolegle **Model-Driven Streaming Telemetry (`feature telemetry` / gRPC / gNMI)** do wypychania ustrukturyzowanych liczników YANG/OpenConfig co ułamek sekundy do 10 sekund przy znacznie niższym obciążeniu control plane.',
      keyConcepts: [
        {
          term: 'SNMPv3 `authPriv` vs jawny SNMPv1/v2c',
          detail:
            'Nigdy nie używaj ciągów community SNMPv1/v2c w produkcji. SNMPv3 (`priv` = uwierzytelnianie + szyfrowanie) wymusza poświadczenia USM z uwierzytelnianiem SHA i prywatnością AES-128 w połączeniu z widokami tylko do odczytu oraz listami ACL podsieci zarządzania.'
        },
        {
          term: 'Narzut odpytywania SNMP vs telemetria wypychana (push)',
          detail:
            'Powtarzane zapytania `snmpbulkwalk` przez tysiące sieci VLAN, wpisów ARP i liczników portów powodują skoki CPU VSH/MTS/SNMPD oraz zgrubne średnie 5-minutowe. **Telemetria strumieniowa** wypycha binarne metryki Protobuf/GPB lub JSON przez stałe strumienie gRPC/HTTP2 bezpośrednio z wewnętrznych magazynów NX-OS.'
        },
        {
          term: 'Ścieżki sensorów gNMI i YANG (`Cisco-NX-OS-device` oraz OpenConfig)',
          detail:
            'NX-OS obsługuje zarówno wychodzące dial-out (`telemetry` destination-group), jak i przychodzące subskrypcje dial-in **gNMI** (`feature grpc` / `feature telemetry`) dla natywnych ścieżek Cisco YANG (`System/intf-items`) lub niezależnych modeli OpenConfig (`openconfig-interfaces`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Utwardzanie pułapek i odpytywania SNMPv3 w `vrf management`',
          detail:
            'Zawsze wiąż odbiorców pułapek SNMPv3 przez `use-vrf management`, ograniczaj dostęp odpytywania przez `snmp-server user <uname> network-operator auth sha <auth> priv aes-128 <priv> use-ipv4acl MGMT-SNMP-ACL` i unikaj uprawnień zapisu RW bez bezwzględnej potrzeby.'
        },
        {
          title: 'Kadencja telemetrii, mikrowybuchy i wymiarowanie kolektora',
          detail:
            'Telemetria strumieniowa pozwala próbkować odrzucenia buforów ASIC, głębokości kolejek QoS i liczniki interfejsów co `5000–10000 ms` (lub zdarzeniowo `on-change` dla stanu BGP/portów). Oszacuj wydajność kolektorów (Telegraf/Influx/Prometheus) i łącza `mgmt0` przed uruchomieniem interwałów poniżej 5 sekund na setkach przełączników leaf.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Subsekundowe interwały (`sample-interval 1000`) na szerokich ścieżkach wieloznacznych YANG (takich jak pełne tablice RIB lub MAC) mogą wysycić łącze 1G `mgmt0` lub wywołać skok CPU demona `telemetry`. Rozpoczynaj od precyzyjnych ścieżek interfejsów, CPU i sąsiadów BGP z krokiem `10000 ms` (`10 s`) lub `on-change` i nigdy nie wystawiaj nieszyfrowanego/nieuwierzytelnionego gRPC w sieciach współdzielonych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz `checkpoint pre-telemetry` przed aktywacją `feature telemetry` lub zmianą kluczy USM SNMPv3. Jeśli subskrypcje telemetrii obciążają CPU supervisora (`show processes cpu sort | include telemetry|snmpd`), wstrzymaj subskrypcję (`no subscription <id>`) lub wycofaj konfigurację przez `rollback running-config checkpoint pre-telemetry`.'
        }
      ],
      cliTitles: [
        'Utwardzona konfiguracja SNMPv3 `authPriv` oraz ACL zarządzania (Simulated evidence)',
        'Bazowa subskrypcja strumieniowej telemetrii gRPC Dial-Out w `vrf management` (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show snmp user` wyświetla `nms_ro_v3` z `sha` + `aes-128` ograniczony przez `MGMT-SNMP-ACL`; `show telemetry transport` pokazuje sesję `100` w stanie `Connected` przez `vrf management` strumieniującą GPB po gRPC do `192.0.2.76:57500`.',
      comparisonTable: {
        title: 'Odpytywanie SNMPv3 vs strumieniowa telemetria model-driven (gRPC / gNMI)',
        headers: ['Wymiar', 'SNMPv3 (Poll + Trap)', 'Telemetria strumieniowa (gRPC / gNMI)'],
        rows: [
          ['Model zbierania', 'Synchroniczne odpytywanie pull (1–5 min)', 'Wypychanie push dial-out lub dial-in (1–10 s / on-change)'],
          ['Kodowanie danych', 'ASN.1 / BER OID', 'Modelowane w YANG Protobuf (GPB) lub JSON'],
          ['Koszt CPU control plane', 'Wysoki przy masowych przejściach MIB', 'Niska stała serializacja z wewnętrznych baz'],
          ['Widoczność mikrowybuchów', 'Słaba (uśredniona w oknach 5-min)', 'Wysoka (<10 s + zdarzeniowe odrzucenia bufora)'],
          ['Postawa bezpieczeństwa', 'USM SHA/AES-128 + ACL (`authPriv`)', 'Szyfrowany transport HTTP/2 TLS/mTLS + RBAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zapytania SNMPv3 z NMS przekraczają timeout mimo poprawnej nazwy użytkownika i osiągalności `mgmt0`',
          causes: [
            '`MGMT-SNMP-ACL` nie zawiera adresu IP kolektora NMS lub zmienił się SNMP engineID po wymianie obudowy.',
            'Niezgodność algorytmów auth/priv (np. NMS ustawiony na MD5/DES, a przełącznik wymusza SHA/AES-128).'
          ],
          resolution: [
            'Sprawdź `show snmp user`, `show snmp engineID` i liczniki trafień `show ip access-lists MGMT-SNMP-ACL`.',
            'Dopasuj profil NMS ściśle do SHA + AES-128 (`authPriv`) i zweryfikuj `use-vrf management` dla pułapek/informów.'
          ]
        },
        {
          symptom: '`show telemetry transport` zgłasza `Disconnected` lub `Connecting` do kolektora gRPC',
          causes: [
            'W `destination-profile` telemetrii pominięto `use-vrf management`, wysyłając TCP SYN gRPC przez VRF `default`.',
            'Niezgodność szyfrów/certyfikatu TLS lub zapora blokująca TCP/57500.'
          ],
          resolution: [
            'Zweryfikuj `use-vrf management` i `source-interface mgmt0` w `telemetry` -> `destination-profile`.',
            'Sprawdź `show telemetry control stats` i przetestuj osiągalność TCP/57500 z `mgmt0`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie SNMPv3 i weryfikacja subskrypcji telemetrii gRPC',
        objectives: [
          'Zastąpić jawny SNMPv2c przez SNMPv3 `authPriv` ograniczony listą ACL',
          'Zbudować 10-sekundową subskrypcję strumieniowej telemetrii gRPC powiązaną z `vrf management`'
        ],
        steps: [
          'Usuń wszystkie starsze wpisy `snmp-server community` i skonfiguruj `nms_ro_v3` z SHA/AES-128 oraz `MGMT-SNMP-ACL`.',
          'Włącz `feature telemetry`, ustaw `destination-profile use-vrf management` i zasubskrybuj statystyki wejściowe interfejsu z `sample-interval 10000`.',
          'Sprawdź `show telemetry transport` oraz `show processes cpu sort | include snmpd|telemetry`, aby porównać wpływ na CPU.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego telemetria strumieniowa lepiej od SNMP wykrywa mikrowybuchy w centrum danych i mniej obciąża CPU?',
          a: 'B1-B2: Telemetria wypycha ustrukturyzowane dane co kilka sekund zamiast powolnego odpytywania tabel MIB co 5 minut. Szczegóły Senior: odpytywanie SNMP wywołuje wielokrotne przejścia ASN.1/BER przez VSH/SNMPD, obciążając CPU i uśredniając krótkie straty. Telemetria strumieniowa wykorzystuje modele YANG nad gRPC/HTTP2 do wypychania GPB/JSON co 5–10 s lub zdarzeniowo `on-change`, rejestrując przepełnienia kolejek przy niższym narzucie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko bezpieczeństwa pozostaje, jeśli administrator zostawi włączony SNMPv2c obok SNMPv3?',
          a: 'B1-B2: SNMPv2c przesyła hasła (community) jawnym tekstem i omija szyfrowanie SNMPv3. Szczegóły Senior: pozostawienie aktywnego `snmp-server community` pozwala na pasywne podsłuchanie ciągu dostępu i niweczy ochronę USM `authPriv`. Standardy produkcyjne wymagają usunięcia wszystkich community v1/v2c i związania użytkowników SNMPv3 z jawym `use-ipv4acl`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między subskrypcją `on-change` a cyklicznym `sample-interval` w telemetrii gNMI/NX-OS?',
          a: 'B1-B2: `on-change` wysyła aktualizacje tylko przy zmianie stanu, podczas gdy `sample-interval` wysyła liczniki według stałego zegara. Szczegóły Senior: stosuj `on-change` dla dyskretnych zmian stanu — przejść sąsiadów BGP, stanu vPC czy podniesienia/upadku portów — aby alarmy trafiały w milisekundach bez ciągłego ruchu. Używaj `sample-interval` (np. `10000 ms`) dla stale rosnących liczników ruchu, CRC i buforów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `telemetry` `destination-profile` musi jawnie konfigurować `use-vrf management`?',
          a: 'B1-B2: Bez tego telemetria próbuje łączyć się z kolektorem przez produkcyjny VRF `default` zamiast OOB `mgmt0`. Szczegóły Senior: podobnie jak NTP i Syslog, transport telemetrii NX-OS domyślnie korzysta z VRF `default`. Powiązanie `use-vrf management` i `source-interface mgmt0` kieruje strumienie wyłącznie do wydzielonej sieci OOB.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 11. nx5d2a-nxos-nxapi-structured
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-nxapi-structured',
    {
      title: 'NX-API та структурований вивід JSON/XML: безпечна програмованість і дисципліна TLS',
      designBrief:
        'Упровадьте структуровану автоматизацію через CLI-фільтри `| json` / `| xml` та HTTPS REST/JSON-RPC у NX-API, забезпечуючи сувору перевірку TLS-сертифікатів, вимкнення інтерактивного Sandbox у продакшені та захист `mgmt0`.',
      overview:
        '**Cisco NX-API** модернізує автоматизацію Nexus 9000, відкриваючи стандартні операційні та конфігураційні команди CLI через **HTTPS (`JSON-RPC` / `XML`)** і повертаючи детерміновані структуровані схеми, ідентичні локальним CLI-каналам `| json` та `| xml`. Безпечне корпоративне впровадження вимагає вимкнення відкритого HTTP, деактивації **NX-API Sandbox у продакшені**, прив’язки сертифіката TLS від довіреного УЦ та суворої **перевірки TLS-сертифікатів** у кожному клієнті Python/Ansible.',
      keyConcepts: [
        {
          term: 'Локальний структурований вивід (`| json`, `| json pretty`, `| xml`)',
          detail:
            'Ще до виклику REST API інженери можуть перевірити точні імена структурованих ключів безпосередньо в CLI через `show interface status | json pretty` або `show bgp vrf all summary | xml` — це позбавляє від крихкого парсингу тексту регулярними виразами між релізами NX-OS.'
        },
        {
          term: 'Транспорт NX-API HTTPS та JSON-RPC (`cli_show` проти `cli_conf`)',
          detail:
            'Активація `feature nxapi` запускає HTTPS-слухач на базі NGINX (ендпоінт `/ins`). Клієнти надсилають корисні навантаження `cli_show` (ідемпотентне читання), `cli_show_ascii` або `cli_conf` з автентифікацією через облікові записи NX-OS RBAC чи cookie сесії.'
        },
        {
          term: 'Застереження щодо Sandbox і сувора перевірка TLS',
          detail:
            'NX-API містить вбудований вебінтерфейс розробника **Sandbox** (`nxapi sandbox`). У продакшені завжди тримайте **`no nxapi sandbox`** для зменшення поверхні атаки, вимикайте відкритий HTTP (`no nxapi http`), встановлюйте підписаний CA сертифікат (`nxapi certificate`) та **завжди перевіряйте TLS-сертифікати** (`verify="/etc/pki/tls/certs/nxos-ca.pem"`) у коді автоматизації — ніколи не вимикайте валідацію сертифікатів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Облікові дані автоматизації з RBAC та ідемпотентність',
          detail:
            'Призначайте збирачам лише на читання NX-API акаунти `network-operator`, а автоматизації змін — вузькі кастомні ролі RBAC. Використовуйте JSON-відповіді `cli_show` для обчислення різниці бажаного стану до відправлення `cli_conf` і створюйте `checkpoint` через NX-API перед масовими змінами.'
        },
        {
          title: 'Обмеження частоти запитів та захист процесів',
          detail:
            'NX-API транслює JSON-RPC крізь VSH/MTS; сотні одночасних недросельованих запитів `cli_show` за секунду здатні вичерпати сесії VSH або навантажити CPU. Використовуйте пул з’єднань, об’єднуйте команди в один масив JSON-RPC за потреби та обмежуйте HTTPS порт 443 (`nxapi https port 443`) лише довіреними jump-хостами.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнений `nxapi http` передає облікові дані RBAC відкритим текстом у мережі керування, а активний `nxapi sandbox` залишає непотрібну вебконсоль на комутаторі. Так само вимкнення перевірки імені хоста чи кореневого CA TLS у Python `requests` або плейбуках Ansible нівелює захист HTTPS і відкриває шлях до перехоплення паролів атаками Man-in-the-Middle.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Створіть `checkpoint pre-nxapi-change` перед оновленням сертифікатів NX-API, шифрів або запуском автоматизованих змін. Якщо заміна TLS-сертифіката порушила доступ автоматизації, вимикайте `no feature nxapi` лише в разі компрометації самого сервісу або відновіть попередній сертифікат через SSH/консольний відкат (`rollback running-config checkpoint pre-nxapi-change`).'
        }
      ],
      cliTitles: [
        'Захищена конфігурація NX-API HTTPS (Sandbox та HTTP вимкнено) (Simulated evidence)',
        'Структурований вивід CLI та шаблон клієнта Python із перевіркою TLS CA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nxapi` підтверджує увімкнений `HTTPS` на порту `443`, вимкнені `HTTP` і `Sandbox` та активні `SSL strong ciphers`; `show version | json pretty` видає машиночитні ключі (`sys_ver_str`, `chassis_id`), а Python-клієнт перевіряє сертифікат комутатора через `corp-oob-ca.pem`.',
      comparisonTable: {
        title: 'Методи отримання даних із NX-OS: парсинг тексту проти структурованих каналів і NX-API',
        headers: ['Метод', 'Транспорт', 'Формат даних', 'Готовність до продакшену'],
        rows: [
          ['Парсинг SSH (Regex)', 'SSH TCP/22', 'Неструктурований текст ASCII', 'Крихкий при оновленнях NX-OS'],
          ['Локальний `| json` / `| xml`', 'SSH / Консоль', 'Структурований JSON або XML', 'Зручно для швидких перевірок і локальних скриптів'],
          ['NX-API (`cli_show` / `cli_conf`)', 'HTTPS TCP/443 (TLS)', 'JSON-RPC / XML поверх REST', 'Висока; потребує захищеного TLS + RBAC + без Sandbox'],
          ['gNMI / Потокова телеметрія', 'gRPC HTTP/2 (TLS)', 'YANG Protobuf / JSON', 'Оптимально для безперервної масштабної телеметрії']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Python-клієнт NX-API падає з `SSLError: certificate verify failed` при зверненні до `https://192.0.2.11/ins`',
          causes: [
            'Комутатор досі використовує типовий самопідписаний сертифікат, якому не довіряє раннер автоматизації.',
            'У полі SAN (Subject Alternative Name) сертифіката відсутні IP керування або FQDN клієнтського запиту.'
          ],
          resolution: [
            'НІКОЛИ не вимикайте перевірку TLS; натомість встановіть сертифікат, підписаний корпоративним CA, із правильними SAN FQDN/IP через `nxapi certificate`.',
            'Явно передайте шлях до кореневого/проміжного CA PEM у `verify="..."` та перевірте синхронізацію годинника NTP.'
          ]
        },
        {
          symptom: 'NX-API повертає HTTP `401 Unauthorized` або `400 Bad Request` на виклики `cli_conf`',
          causes: [
            'Сервісний акаунт автоматизації має роль `network-operator` (лише читання) замість ролі RBAC із правом запису.',
            'У запиті використано `cli_show` для команд конфігурації замість `cli_conf`.'
          ],
          resolution: [
            'Перевірте `show user-account` / `show role` для акаунта NX-API і протестуйте команду вручну у VSH.',
            'Використовуйте `cli_show` для читання та `cli_conf` для змін конфігурації з обов’язковою перевіркою кожного статусу в `ins_api.outputs`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захищений NX-API та інспекція JSON-схеми',
        objectives: [
          'Отримати структурований вивід JSON та XML безпосередньо з CLI NX-OS',
          'Захистити NX-API вимкненням HTTP і Sandbox та примусовою перевіркою CA для HTTPS'
        ],
        steps: [
          'Виконайте `show interface status | json pretty` та `show module | xml`, щоб зафіксувати точні імена полів.',
          'Налаштуйте `feature nxapi`, `no nxapi http`, `no nxapi sandbox` і перевірте стан командою `show nxapi`.',
          'Спроєктуйте read-only запит `requests.post` (`cli_show`), передавши локальний CA bundle у `verify=`, і підтвердьте запис виклику в `show accounting log`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому на робочих комутаторах Nexus обов’язково вимикати `no nxapi sandbox` і `no nxapi http`?',
          a: 'B1-B2: HTTP передає паролі відкритим текстом, а Sandbox додає непотрібний вебінтерфейс на поверхні атаки. Детальніше рівня Senior: `nxapi http` відкриває передавання облікових даних Basic-auth/сесій без шифрування, тоді як `nxapi sandbox` розгортає інтерактивну вебконсоль розробника на control plane комутатора. Виробничі базові вимоги обмежують NX-API виключно HTTPS (`no nxapi http`, `no nxapi sandbox`) із сильними шифрами.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери мережевої автоматизації не повинні вимикати перевірку TLS-сертифікатів навіть у внутрішній OOB-мережі?',
          a: 'B1-B2: Вимкнення перевірки сертифікатів дозволяє зловмиснику перехопити адмін-паролі комутатора через підроблений HTTPS-сервер. Детальніше рівня Senior: без перевірки CA та імені хоста будь-який скомпрометований вузол в OOB-сегменті може провести атаку MitM і викрасти облікові дані `network-admin` або токен автоматизації. Завжди випускайте внутрішні CA-сертифікати з коректними SAN і передавайте шлях до CA bundle у `verify=`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як CLI-канали `| json` та `| xml` прискорюють написання надійної автоматизації NX-API чи Ansible?',
          a: 'B1-B2: Вони одразу показують точні структуровані ключі, які поверне NX-API, без ручного парсингу тексту. Детальніше рівня Senior: NX-OS використовує одні й ті самі генератори схем XML/JSON як для `show ... | json`, так і для викликів NX-API `cli_show`, даючи змогу відлагодити точні шляхи словників (`TABLE_interface.ROW_interface`) прямо в CLI до запуску плейбуків.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо пакет `cli_conf` у NX-API з п’яти команд зазнає невдачі на третій команді?',
          a: 'B1-B2: Команди 1 і 2 можуть уже застосуватися, якщо не перевірити відповідь і не виконати відкат. Детальніше рівня Senior: стандартний `cli_conf` виконується послідовно, а не транзакційно, якщо його не поєднано з `rollback` чи `configure session`. Завжди знімайте `checkpoint` перед автоматизованими змінами, перевіряйте статус кожного елемента в `ins_api.outputs` і запускайте автоматичний відкат при помилці.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'NX-API i ustrukturyzowany JSON/XML: bezpieczna programowalność i dyscyplina TLS',
      designBrief:
        'Wdróż ustrukturyzowaną programowalność przez filtry CLI `| json` / `| xml` oraz NX-API HTTPS REST/JSON-RPC, egzekwując ścisłą weryfikację certyfikatów TLS, wyłączenie Sandboxa w produkcji i ochronę `mgmt0`.',
      overview:
        '**Cisco NX-API** unowocześnia automatyzację Nexus 9000, udostępniając standardowe polecenia operacyjne i konfiguracyjne CLI przez **HTTPS (`JSON-RPC` / `XML`)** i zwracając deterministyczne schematy identyczne z lokalnymi filtrami `| json` i `| xml`. Bezpieczne wdrożenie korporacyjne wymaga wyłączenia jawnego HTTP, utrzymywania **NX-API Sandbox jako wyłączonego w produkcji**, podpięcia certyfikatu TLS podpisanego przez zaufane CA oraz ścisłej **weryfikacji certyfikatów TLS** w każdym kliencie Python/Ansible.',
      keyConcepts: [
        {
          term: 'Lokalne wyjście ustrukturyzowane (`| json`, `| json pretty`, `| xml`)',
          detail:
            'Jeszcze przed wywołaniem REST API inżynierowie mogą podejrzeć dokładne klucze bezpośrednio w CLI przez `show interface status | json pretty` lub `show bgp vrf all summary | xml` — eliminując kruche parsowanie tekstu wyrażeniami regularnymi między wersjami NX-OS.'
        },
        {
          term: 'Transport NX-API HTTPS i JSON-RPC (`cli_show` vs `cli_conf`)',
          detail:
            'Włączenie `feature nxapi` uruchamia serwer HTTPS oparty na NGINX (punkt `/ins`). Klienci wysyłają żądania `cli_show` (idempotentne odczyty), `cli_show_ascii` lub `cli_conf` uwierzytelniane przez konta NX-OS RBAC bądź ciasteczka sesyjne.'
        },
        {
          term: 'Ograniczenia Sandbox i rygorystyczna weryfikacja TLS',
          detail:
            'NX-OS zawiera wbudowane narzędzie webowe **Sandbox** (`nxapi sandbox`). W produkcji zawsze utrzymuj **`no nxapi sandbox`**, aby zmniejszyć powierzchnię ataku, wyłącz jawny HTTP (`no nxapi http`), zainstaluj certyfikat podpisany przez CA (`nxapi certificate`) i **zawsze weryfikuj certyfikaty TLS** (`verify="/etc/pki/tls/certs/nxos-ca.pem"`) w kodzie automatyzacji — nigdy nie wyłączaj weryfikacji certyfikatów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Poświadczenia automatyzacji oparte na RBAC i idempotentność',
          detail:
            'Łącz kolektory odczytu NX-API z kontami `network-operator`, a automatyzację konfiguracji z niestandardowymi rolami RBAC. Wykorzystuj odpowiedzi JSON z `cli_show` do wyliczenia różnicy stanu przed wysłaniem `cli_conf` i twórz `checkpoint` przez NX-API przed zmianami masowymi.'
        },
        {
          title: 'Limitowanie zapytań i ochrona workerów',
          detail:
            'NX-API tłumaczy żądania JSON-RPC przez VSH/MTS; wysłanie setek równoległych nieograniczonych zapytań `cli_show` na sekundę może wyczerpać sesje VSH lub obciążyć CPU. Stosuj pulę połączeń, łącz polecenia w jedną tablicę JSON-RPC tam, gdzie to zasadne, i ogranicz HTTPS port 443 (`nxapi https port 443`) do zaufanych hostów przesiadkowych.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Pozostawienie włączonego `nxapi http` ujawnia poświadczenia RBAC jawnym tekstem w sieci zarządzania, a aktywny `nxapi sandbox` wystawia zbędny interfejs WWW na płaszczyźnie sterowania. Również wyłączenie weryfikacji nazwy hosta lub CA TLS w Python `requests` czy playbookach Ansible niweczy ochronę HTTPS i umożliwia przechwycenie haseł atakiem Man-in-the-Middle.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utwórz `checkpoint pre-nxapi-change` przed zmianą certyfikatów NX-API, szyfrów lub automatycznych wdrożeń. Jeśli zmiana certyfikatu TLS zerwie połączenia automatyzacji, wyłącz `no feature nxapi` tylko w razie kompromitacji usługi albo przywróć poprzedni certyfikat przez SSH/konsolę (`rollback running-config checkpoint pre-nxapi-change`).'
        }
      ],
      cliTitles: [
        'Utwardzona konfiguracja NX-API HTTPS (wyłączone Sandbox i HTTP) (Simulated evidence)',
        'Ustrukturyzowane wyjście CLI i wzorzec klienta Python z weryfikacją TLS CA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nxapi` potwierdza włączony `HTTPS` na porcie `443`, wyłączone `HTTP` i `Sandbox` oraz aktywne `SSL strong ciphers`; `show version | json pretty` zwraca klucze czytelne maszynowo (`sys_ver_str`, `chassis_id`), a klient Python weryfikuje certyfikat przełącznika przez `corp-oob-ca.pem`.',
      comparisonTable: {
        title: 'Metody pozyskiwania danych z NX-OS: parsowanie tekstu vs potoki ustrukturyzowane i NX-API',
        headers: ['Metoda', 'Transport', 'Format wyjścia', 'Gotowość produkcyjna'],
        rows: [
          ['Parsowanie SSH (Regex)', 'SSH TCP/22', 'Nieustrukturyzowany tekst ASCII', 'Kruche przy aktualizacjach NX-OS'],
          ['Lokalne `| json` / `| xml`', 'SSH / Konsola', 'Ustrukturyzowany JSON lub XML', 'Świetne do szybkich analiz i lokalnych skryptów'],
          ['NX-API (`cli_show` / `cli_conf`)', 'HTTPS TCP/443 (TLS)', 'JSON-RPC / XML przez REST', 'Wysoka; wymaga utwardzonego TLS + RBAC + bez Sandboxa'],
          ['gNMI / Telemetria strumieniowa', 'gRPC HTTP/2 (TLS)', 'YANG Protobuf / JSON', 'Najlepsza do ciągłej telemetrii w dużej skali']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klient Python NX-API zgłasza `SSLError: certificate verify failed` przy połączeniu z `https://192.0.2.11/ins`',
          causes: [
            'Przełącznik nadal używa domyślnego certyfikatu samopodpisanego, któremu nie ufa runner automatyzacji.',
            'Pole SAN (Subject Alternative Name) certyfikatu pomija adres IP zarządzania lub FQDN używany przez klienta.'
          ],
          resolution: [
            'NIE wyłączaj weryfikacji TLS; zamiast tego wgraj certyfikat podpisany przez firmowe CA z poprawnym SAN FQDN/IP przez `nxapi certificate`.',
            'Przekaż jawnie ścieżkę do pakietu CA PEM w `verify="..."` i upewnij się, że zegar NTP jest zsynchronizowany.'
          ]
        },
        {
          symptom: 'NX-API zwraca HTTP `401 Unauthorized` lub `400 Bad Request` dla wywołań `cli_conf`',
          causes: [
            'Konto usługowe automatyzacji posiada rolę `network-operator` (tylko odczyt) zamiast roli RBAC z prawem zapisu.',
            'Żądanie użyło `cli_show` dla poleceń konfiguracyjnych zamiast `cli_conf`.'
          ],
          resolution: [
            'Sprawdź `show user-account` / `show role` dla konta NX-API i przetestuj dokładną komendę ręcznie w VSH.',
            'Używaj `cli_show` do zapytań odczytu oraz `cli_conf` do zmian z jawną kontrolą statusu każdego elementu w `ins_api.outputs`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie NX-API i inspekcja schematu JSON',
        objectives: [
          'Sprawdzić ustrukturyzowane wyjście JSON i XML bezpośrednio w CLI NX-OS',
          'Utwardzić NX-API przez wyłączenie HTTP i Sandboxa z wymuszeniem weryfikacji CA dla HTTPS'
        ],
        steps: [
          'Uruchom `show interface status | json pretty` oraz `show module | xml`, aby zmapować dokładne nazwy pól.',
          'Skonfiguruj `feature nxapi`, `no nxapi http`, `no nxapi sandbox` i zweryfikuj stan poleceniem `show nxapi`.',
          'Przygotuj zapytanie read-only `requests.post` (`cli_show`) przekazujące lokalny plik CA w `verify=` i potwierdź wpis w `show accounting log`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego na produkcyjnych przełącznikach Nexus należy wymuszać `no nxapi sandbox` oraz `no nxapi http`?',
          a: 'B1-B2: HTTP przesyła hasła jawnym tekstem, a Sandbox dokłada zbędny interfejs WWW zwiększający powierzchnię ataku. Szczegóły Senior: `nxapi http` wystawia poświadczenia Basic-auth/sesyjne bez szyfrowania, natomiast `nxapi sandbox` serwuje interaktywną konsolę webową dewelopera na płaszczyźnie sterowania. Standardy produkcyjne ograniczają NX-API wyłącznie do TLS HTTPS (`no nxapi http`, `no nxapi sandbox`) z silnymi szyframi.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynierowie automatyzacji nie powinni wyłączać weryfikacji certyfikatów TLS nawet w wewnętrznej sieci OOB?',
          a: 'B1-B2: Wyłączenie sprawdzania certyfikatów pozwala atakującemu przechwycić hasła admina przez podstawiony serwer HTTPS. Szczegóły Senior: bez walidacji CA i nazwy hosta dowolne skompromitowane urządzenie w segmencie OOB może wykonać atak MitM i przejąć poświadczenia `network-admin` lub automatyzacji. Zawsze wdrażaj wewnętrzne certyfikaty CA z poprawnym SAN i przekazuj ścieżkę pakietu CA do `verify=`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak filtry CLI `| json` i `| xml` przyspieszają pisanie niezawodnej automatyzacji NX-API lub Ansible?',
          a: 'B1-B2: Od razu pokazują dokładne ustrukturyzowane klucze zwracane przez NX-API bez ręcznego parsowania tekstu. Szczegóły Senior: NX-OS używa tych samych generatorów schematów XML/JSON zarówno dla filtrów CLI (`show ... | json`), jak i wywołań NX-API `cli_show`, pozwalając przetestować dokładne ścieżki słowników (`TABLE_interface.ROW_interface`) bezpośrednio w CLI przed uruchomieniem playbooków.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy paczka `cli_conf` w NX-API złożona z pięciu poleceń zawiedzie na trzecim poleceniu?',
          a: 'B1-B2: Polecenia 1 i 2 mogą być już wdrożone, jeśli nie sprawdzisz odpowiedzi i nie cofniesz zmian. Szczegóły Senior: standardowe `cli_conf` wykonuje się sekwencyjnie, a nie transakcyjnie, o ile nie zostanie połączone z `rollback` lub `configure session`. Zawsze twórz `checkpoint` przed zmianami automatycznymi, sprawdzaj każdy kod w `ins_api.outputs` i uruchamiaj automatyczne wycofanie przy błędzie.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 12. nx5d2a-nxos-process-system-health
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-nxos-process-system-health',
    {
      title: 'Діагностика процесів, ПЗ та апаратного здоров’я системи NX-OS',
      designBrief:
        'Побудуйте системну методику тріажу Nexus 9000 за станом CPU, пам’яті, живлення/температури й помилок портів через `show system resources`, `show processes cpu`, `show inventory`, `show environment`, `show interface status` та `show interface counters errors`.',
      overview:
        'Ефективний розбір інцидентів на Nexus 9000 за лічені хвилини відокремлює **перевантаження CPU супервізора** від **фізичної деградації оптики/БЖ/охолодження** та **втрат пакетів у data plane ASIC**. Володіння шістьма базовими командами діагностики — **`show system resources`**, **`show processes cpu`**, **`show inventory`**, **`show environment`**, **`show interface status`** і **`show interface counters errors`** — дає інженерам чітку перевірку здоров’я до/після змін та швидку локалізацію першопричини.',
      keyConcepts: [
        {
          term: 'Стан CPU та пам’яті супервізора (`show system resources`, `show processes cpu`)',
          detail:
            'Розрізняє піки процесів простору користувача (`bgp`, `snmpd`, `netstack`), навантаження ядра/переривань (`%sy` / `%hi`) і вичерпання пам’яті (`MemFree` / `Buffers` / `Cached`). Завжди звіряйте `load avg` та топ споживачів CPU (`show processes cpu sort`).'
        },
        {
          term: 'Фізичне шасі, оптика, живлення й температура (`show inventory`, `show environment`)',
          detail:
            '`show inventory` перевіряє шасі, блоки вентиляторів, БЖ та PID/серійні номери трансиверів (`QSFP-100G-SR4`), а `show environment` контролює резервні вводи БЖ (`Ok`), оберти вентиляторів і датчики температури ASIC/впуску відносно порогів minor/major.'
        },
        {
          term: 'Стан лінків і помилки рівня Layer-1 (`show interface status`, `show interface counters errors`)',
          detail:
            '`show interface status` миттєво показує операційний стан (`connected`, `notconnect`, `sfpAbsent`, `err-disabled`), тоді як `show interface counters errors` виявляє `CRC`, `InDiscards`, `Stomped-CRC` і `Runt`/`Giant`, локалізуючи несправні оптичні модулі чи патч-корди.'
        }
      ],
      architectureDetails: [
        {
          title: 'Втрати data plane в ASIC проти втрат на CPU control plane',
          detail:
            'Високе навантаження `netstack` на CPU свідчить про пакети, підняті (punted) на супервізор (перевіряється через скидання CoPP у `show policy-map interface control-plane`), тоді як зростання `CRC`/`FCS` або `OutDiscards` на `Ethernet1/x` вказує на фізичну деградацію L1 чи переповнення вихідних черг ASIC.'
        },
        {
          title: 'Контрольний рубіж перевірки здоров’я до та після змін',
          detail:
            'Виконуйте ці шість діагностичних команд до й після кожного оновлення/ISSU, заміни оптики чи зміни маршрутизації. Порівнюйте базові значення `InDiscards`/`CRC` і `show environment`, щоб наявні раніше дефекти кабелю не приписали програмній зміні.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Очищення лічильників (`clear counters all`) стирає накопичену статистику помилок портів, потрібну колегам і моніторингу NOC під час активного інциденту; завжди знімайте знімок `show interface counters errors` до скидання лічильників. Також сприймайте сигнали перегріву `major` або відмову одного БЖ (`Fail`) як терміновий фізичний ризик — подвійний перегрів чи втрата живлення спричиняють апаратне вимкнення для захисту ASIC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо зміна ПЗ або політики CoPP збіглася зі зростанням `processes cpu` чи неочікуваними втратами CoPP, спершу збережіть `show tech-support` / `show processes cpu history` як доказову базу, потім виконайте `rollback running-config checkpoint <PRE> atomic` (або акуратно вимкніть проблемний галасливий порт), а не перезавантажуйте комутатор наосліп із втратою оперативної діагностики.'
        }
      ],
      cliTitles: [
        'Комплексна перевірка CPU, пам’яті, інвентаря й оточення супервізора (Simulated evidence)',
        'Діагностика лінків інтерфейсів, рівнів DOM оптики та лічильників помилок (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system resources` показує достатню вільну RAM і низьке середнє навантаження (1/5/15 хв), `show environment` підтверджує `Ok` для БЖ, вентиляторів і датчиків температури, `show interface status` показує аплінки `connected`, а `show interface counters errors` має нульове зростання `CRC` і `Stomped-CRC`.',
      troubleshooting: [
        {
          symptom: 'Високе завантаження CPU супервізора (>80%), що супроводжується повільним CLI/SSH і розривами таймерів утримання BGP',
          causes: [
            'Необмежений потік трафіку (ARP/ND/ICMP/невідомий multicast), що піднімається на CPU до обмеження CoPP.',
            'Агресивні опитування SNMP bulk walk або зациклений демон control plane.'
          ],
          resolution: [
            'Перегляньте `show processes cpu sort` (`netstack` проти `snmpd` і `bgp`) та лічильники `violated` у `show policy-map interface control-plane`.',
            'Визначте джерельний порт за класами CoPP або `ethanalyzer local interface inband` та застосуйте storm-control/ACL на периферії.'
          ]
        },
        {
          symptom: 'Застосунки фіксують періодичні повторні передавання TCP попри статус `connected` на `Ethernet1/49` у `show interface status`',
          causes: [
            'Деградований оптичний трансивер або забруднений оптичний патч-корд спричиняють приховані втрати кадрів із `CRC` / `Stomped-CRC`.',
            'Хвостові скидання через мікровсплески збільшують `OutDiscards` у вихідних буферах порту.'
          ],
          resolution: [
            'Виконайте `show interface counters errors` та `show interface Ethernet1/49 transceiver details`, звіривши Rx/Tx оптичну потужність (dBm) із порогами попереджень/тривог.',
            'Очистьте/перевстановіть або замініть модуль SFP28/QSFP28 і патч-корд у вікно змін; перевірте черги QoS, якщо переважають `OutDiscards` без `CRC`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Чек-лист перевірки системного здоров’я Nexus 9000 до і після змін',
        objectives: [
          'Провести повну 6-командну перевірку стану Nexus до та після обслуговування',
          'Розрізнити дефекти Layer-1 CRC і тиск трафіку на CPU під CoPP'
        ],
        steps: [
          'Зберіть вивід `show system resources`, `show processes cpu sort`, `show inventory` і `show environment` та зафіксуйте базові показники.',
          'Зафіксуйте `show interface status` і `show interface counters errors` (відмітивши всі порти з ненульовими `CRC` чи `InDiscards` до очищення лічильників).',
          'Перевірте `show policy-map interface control-plane`, щоб упевнитися у відсутності критичних скидань `violated` у класах BGP/OSPF/LACP.'
        ]
      },
      interviewQA: [
        {
          q: 'Як розрізнити проблему оптики/кабелю Layer-1 від переповнення вихідних буферів за допомогою `show interface counters errors`?',
          a: 'B1-B2: Зростання `CRC` означає фізично пошкоджені кадри через погану оптику або кабель, а `OutDiscards` — чисті пакети, скинуті через переповнення черги. Детальніше рівня Senior: деградація фізичного рівня (брудне волокно, несправний лазер SFP/QSFP) збільшує `CRC`/`FCS` та `InErrors` разом із відхиленням потужності DOM Rx у `show interface transceiver details`. Вихідні мікровсплески збільшують `OutDiscards` за нульових помилок `CRC`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що означає лічильник `Stomped-CRC` на інтерфейсі Nexus 9000?',
          a: 'B1-B2: Пакет прийшов уже пошкодженим з іншого порту і був спеціально позначений, щоб наступний комутатор чисто його відкинув. Детальніше рівня Senior: у режимі cut-through комутації, коли вхідний ASIC виявляє помилку FCS уже після початку серіалізації на вихід, він навмисно «спотворює» (stomp) вихідну контрольну суму FCS, щоб сусідні пристрої відкинули кадр і зафіксували `Stomped-CRC`, допомагаючи знайти справжній вхідний порт збою.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому потрібно перевіряти `show policy-map interface control-plane`, коли `show processes cpu sort` показує високий CPU процесу `netstack`?',
          a: 'B1-B2: Це показує, який саме трафік доходить до CPU комутатора і чи обмежує його CoPP. Детальніше рівня Senior: `netstack` обробляє IP-пакети, підняті з ASIC на супервізор. Аналіз лічильників CoPP `confirmed` проти `violated` виявляє, чи перевантажують черги CPU шторми ARP, traceroute з TTL=1 або glean-трафік — і чи не потрапляють під полісинг критичні пакети BGP/LACP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час інциденту необхідно зафіксувати `show interface counters errors` перед виконанням `clear counters`?',
          a: 'B1-B2: Очищення лічильників стирає історичні докази того, який саме порт втрачав пакети. Детальніше рівня Senior: накопичені або періодичні помилки CRC доводять, чи існувала проблема до вікна змін і з яким трансивером чи лінком вона пов’язана. Завжди зберігайте базовий звіт перед очищенням лічильників для заміру свіжої інтенсивності помилок.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Diagnostyka procesów, oprogramowania i kondycji systemu NX-OS',
      designBrief:
        'Zbuduj metodyczny proces triażu Nexus 9000 dla CPU, pamięci, zasilania/temperatury i błędów portów z użyciem `show system resources`, `show processes cpu`, `show inventory`, `show environment`, `show interface status` oraz `show interface counters errors`.',
      overview:
        'Skuteczna diagnostyka incydentów na Nexus 9000 w kilka minut oddziela **wyczerpanie CPU supervisora** od **fizycznej degradacji optyki/zasilaczy/chłodzenia** oraz **odrzuceń pakietów w data plane ASIC**. Opanowanie sześciu kluczowych widoków diagnostycznych — **`show system resources`**, **`show processes cpu`**, **`show inventory`**, **`show environment`**, **`show interface status`** i **`show interface counters errors`** — daje inżynierom jasną bramkę walidacji przed i po zmianie oraz szybką izolację przyczyny źródłowej.',
      keyConcepts: [
        {
          term: 'Kondycja CPU i pamięci supervisora (`show system resources`, `show processes cpu`)',
          detail:
            'Rozróżnia skoki procesów przestrzeni użytkownika (`bgp`, `snmpd`, `netstack`), obciążenie jądra/przerwań (`%sy` / `%hi`) oraz wyczerpanie pamięci (`MemFree` / `Buffers` / `Cached`). Zawsze sprawdzaj `load avg` oraz głównych konsumentów CPU (`show processes cpu sort`).'
        },
        {
          term: 'Fizyczna obudowa, optyka oraz zasilanie i termika (`show inventory`, `show environment`)',
          detail:
            '`show inventory` weryfikuje obudowę, tace wentylatorów, zasilacze i kody PID/numery seryjne transceiverów (`QSFP-100G-SR4`), a `show environment` kontroluje redundantne zasilacze (`Ok`), prędkości wentylatorów i czujniki temperatury ASIC/wlotu wobec progów minor/major.'
        },
        {
          term: 'Stan łączy i błędy warstwy Layer-1 (`show interface status`, `show interface counters errors`)',
          detail:
            '`show interface status` pokazuje natychmiastowy stan operacyjny (`connected`, `notconnect`, `sfpAbsent`, `err-disabled`), natomiast `show interface counters errors` ujawnia `CRC`, `InDiscards`, `Stomped-CRC` i `Runt`/`Giant`, wskazując wadliwą optykę lub okablowanie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Odrzucenia w data plane ASIC vs odrzucenia na CPU control plane',
          detail:
            'Wysokie użycie CPU przez `netstack` oznacza pakiety kierowane (punted) do supervisora (weryfikowane przez odrzucenia CoPP w `show policy-map interface control-plane`), podczas gdy rosnące `CRC`/`FCS` lub `OutDiscards` na `Ethernet1/x` wskazują na fizyczne usterki L1 lub zatory kolejek wyjściowych w ASIC.'
        },
        {
          title: 'Bramka weryfikacji kondycji przed i po zmianie',
          detail:
            'Wykonaj te sześć poleceń diagnostycznych przed i po każdym upgradzie/ISSU, wymianie optyki lub zmianie routingu. Porównaj bazowe liczniki `InDiscards`/`CRC` i status `show environment`, aby istniejące wcześniej usterki kablowe nie zostały przypisane zmianie programowej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Czyszczenie liczników (`clear counters all`) kasuje skumulowane historie błędów interfejsów potrzebne zespołowi i monitoringowi NOC podczas aktywnego incydentu; zapisz zrzut `show interface counters errors` przed resetem liczników. Traktuj też alarmy temperatury `major` lub awarię pojedynczego zasilacza (`Fail`) jako pilne ryzyko fizyczne — podwójne przegrzanie lub utrata zasilania wywołuje automatyczne wyłączenie chroniące ASIC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli zmiana oprogramowania lub polityki CoPP zbiegnie się ze wzrostem `processes cpu` albo nieoczekiwanymi odrzuceniami CoPP, najpierw zabezpiecz `show tech-support` / `show processes cpu history` jako dowód, a następnie wykonaj `rollback running-config checkpoint <PRE> atomic` (lub wyłącz podejrzany hałaśliwy port), zamiast restartować przełącznik na ślepo i kasować ulotny stan diagnostyczny.'
        }
      ],
      cliTitles: [
        'Przegląd kondycji CPU, pamięci, inwentarza i środowiska supervisora (Simulated evidence)',
        'Diagnostyka łączy, poziomów optycznych DOM i liczników błędów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system resources` pokazuje zdrową ilość wolnego RAM i niski load average (1/5/15 min), `show environment` potwierdza `Ok` dla zasilaczy, wentylatorów i czujników temperatury, `show interface status` wykazuje uplinki `connected`, a `show interface counters errors` ma zerowy przyrost błędów `CRC` i `Stomped-CRC`.',
      troubleshooting: [
        {
          symptom: 'Wysokie obciążenie CPU supervisora (>80%) połączone z powolnym CLI/SSH i zrywaniem timerów BGP hold',
          causes: [
            'Nielimitowany ruch kierowany do CPU (ARP/ND/ICMP/nieznany multicast) zalewający procesor przed CoPP.',
            'Agresywne odpytywanie SNMP bulk walk lub zapętlony demon control plane.'
          ],
          resolution: [
            'Sprawdź `show processes cpu sort` (`netstack` vs `snmpd` vs `bgp`) oraz liczniki `violated` w `show policy-map interface control-plane`.',
            'Wskaż źródłowy interfejs po klasach CoPP lub `ethanalyzer local interface inband` i wdróż storm-control/ACL na brzegu.'
          ]
        },
        {
          symptom: 'Aplikacje doświadczają okresowych retransmisji TCP mimo statusu `connected` na `Ethernet1/49` w `show interface status`',
          causes: [
            'Zdegradowany transceiver optyczny lub zabrudzony patchcord światłowodowy powodujący ciche straty ramek z `CRC` / `Stomped-CRC`.',
            'Odrzucenia ogonowe z powodu mikrowybuchów zwiększające `OutDiscards` w buforach wyjściowych portu.'
          ],
          resolution: [
            'Uruchom `show interface counters errors` i `show interface Ethernet1/49 transceiver details`, porównując moc optyczną Rx/Tx (dBm) z progami ostrzegawczymi.',
            'Wyczyść/osadź ponownie lub wymień moduł SFP28/QSFP28 i patchcord w oknie serwisowym; zbadaj kolejkowanie QoS, jeśli dominuje `OutDiscards` bez `CRC`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Runbook kondycji systemu Nexus 9000 przed i po zmianie',
        objectives: [
          'Przeprowadzić pełną 6-komendową weryfikację kondycji Nexus przed i po pracach serwisowych',
          'Rozróżnić usterki warstwy Layer-1 CRC od obciążenia CPU przez ruch w CoPP'
        ],
        steps: [
          'Uruchom `show system resources`, `show processes cpu sort`, `show inventory` oraz `show environment` i zapisz wartości bazowe.',
          'Zabezpiecz `show interface status` i `show interface counters errors` (odnotowując porty z niezerowym `CRC` lub `InDiscards` przed czyszczeniem liczników).',
          'Sprawdź `show policy-map interface control-plane`, potwierdzając brak krytycznych odrzuceń `violated` w klasach BGP/OSPF/LACP.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak odróżnić usterkę światłowodu/optyki Layer-1 od przeciążenia buforów wyjściowych za pomocą `show interface counters errors`?',
          a: 'B1-B2: Rosnące błędy `CRC` oznaczają fizycznie uszkodzone ramki przez zły kabel lub optykę, a `OutDiscards` to poprawne pakiety odrzucone przez przepełnioną kolejkę. Szczegóły Senior: degradacja warstwy fizycznej (brudne włókno, uszkodzony laser SFP/QSFP) podnosi `CRC`/`FCS` i `InErrors` wraz z przekroczeniem progów DOM Rx w `show interface transceiver details`. Mikrowybuchy wyjściowe zwiększają `OutDiscards` przy zerowych błędach `CRC`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co oznacza licznik `Stomped-CRC` na interfejsie przełącznika Nexus 9000?',
          a: 'B1-B2: Pakiet dotarł już uszkodzony z innego portu i został oznaczony, aby kolejny przełącznik czysto go odrzucił. Szczegóły Senior: w przełączaniu cut-through, gdy wejściowy ASIC wykryje błędne FCS już po rozpoczęciu nadawania na porcie wyjściowym, celowo zniekształca („stomp”) wyjściowe FCS, aby kolejne urządzenia odrzuciły ramkę i zliczyły `Stomped-CRC`, ułatwiając wskazanie prawdziwego portu wejściowego usterki.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego należy sprawdzić `show policy-map interface control-plane`, gdy `show processes cpu sort` wykazuje wysokie użycie CPU przez `netstack`?',
          a: 'B1-B2: Pokazuje to, jaki ruch trafia do procesora przełącznika i czy CoPP go ogranicza. Szczegóły Senior: `netstack` obsługuje pakiety IP przekazane z ASIC do supervisora. Analiza liczników CoPP `confirmed` vs `violated` ujawnia, czy burze ARP, traceroute z TTL=1 lub ruch glean przeciążają kolejki CPU — oraz czy krytyczny ruch BGP/LACP nie jest również przycinany.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego podczas incydentu trzeba zapisać `show interface counters errors` przed wykonaniem `clear counters`?',
          a: 'B1-B2: Czyszczenie liczników kasuje historyczne dowody pokazujące, który port faktycznie gubił pakiety. Szczegóły Senior: skumulowane lub sporadyczne błędy CRC udowadniają, czy usterka istniała przed oknem zmian i którego dokładnie transceivera lub łącza dotyczy. Zawsze zachowaj wynik bazowy przed wyzerowaniem liczników w celu pomiaru bieżącej dynamiki błędów.',
          difficulty: 'Senior'
        }
      ]
    }
  );

})();
