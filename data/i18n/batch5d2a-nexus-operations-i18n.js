// Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module H Localization (10 Topics: nexus-ops-lifecycle)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, and acronyms in English.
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
      name: 'Cisco Nexus, NX-OS і майстер-клас дата-центрів рівня Expert',
      summary:
        'Мережі дата-центрів рівня Senior/Principal, платформи Cisco Nexus 9000 Cloud Scale, адміністрування NX-OS, комутація Layer 2, майстер-клас vPC, маршрутизація Layer 3 underlay, фізична оптика та операційний життєвий цикл.'
    },
    {
      name: 'Cisco Nexus, NX-OS i mistrzowski kurs Data Center poziomu Expert',
      summary:
        'Sieci centrów danych poziomu Senior/Principal, platformy Cisco Nexus 9000 Cloud Scale, administracja NX-OS, przełączanie Layer 2, mistrzowski kurs vPC, routing Layer 3 underlay, optyka fizyczna oraz operacje cyklu życia.'
    }
  );

  regSub(
    'cisco',
    'nexus-ops-lifecycle',
    {
      name: 'Експлуатація Nexus, оновлення, обслуговування та RCA інцидентів',
      summary:
        'Виробничі перевірки здоровʼя різних площин, операційні базові лінії та телеметрія мікросплесків, життєвий цикл 64-бітних образів NX-OS (nxos64-cs проти nxos64-msll, SMU, EPLD), планування оновлень, вимоги та обмеження ISSU, послідовність обслуговування vPC GIR, відкат проти даунгрейду та відновлення, планування RMA, діагностика перевантажень і беззвинувачувальний RCA інцидентів.'
    },
    {
      name: 'Operacje Nexus, aktualizacje, utrzymanie i RCA incydentów',
      summary:
        'Produkcyjne przeglądy kondycji wielu płaszczyzn, linie bazowe i telemetria mikroburstów, cykl życia 64-bitowych obrazów NX-OS (nxos64-cs vs nxos64-msll, SMU, EPLD), planowanie aktualizacji, kwalifikacja i ograniczenia ISSU, sekwencjonowanie prac vPC GIR, rollback vs downgrade vs odzyskiwanie, planowanie RMA, diagnostyka przeciążeń oraz bezosobowe RCA incydentów.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-ops-prod-health-checks
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-prod-health-checks',
    {
      title: 'Виробничі перевірки здоровʼя Nexus: багатоплощинний аудит перед змінами та щоденний контроль',
      designBrief:
        'Побудуйте повторюваний процес передпольотної та післязмінної перевірки здоровʼя Cisco Nexus 9000: версія ПЗ і час роботи, модулі обладнання, паритет домену vPC, дельти помилок інтерфейсів та запас CPU/памʼяті супервізора.',
      overview:
        'Щоденний аудит стану парку та передпольотні перевірки перед вікнами змін на **Cisco Nexus 9000** потребують послідовного огляду кількох площин замість покладання на успішний ping чи статус порту up/up. Поєднуючи **`show version`**, **`show module`**, **`show vpc`**, **`show interface counters errors`**, **`show system resources`** та **`show processes cpu`** з історією збоїв і перезавантажень (`show cores`, `show system reset-reason`), інженери формують обʼєктивну золоту базову лінію, яка відділяє приховану деградацію оптики чи обладнання від регресій після змін.',
      keyConcepts: [
        {
          term: 'Ідентичність ПЗ, uptime і форензика перезавантажень (`show version`, `show module`)',
          detail: '`show version` підтверджує завантажений 64-бітний образ NX-OS, PID/серійний номер шасі та причину останнього скидання, тоді як `show module` перевіряє, що кожен супервізор, ASIC пересилання, fabric-модуль і лінійна карта перебувають у стані `ok` / `active`, а не `powered-dn` чи `testing`. Перевірка `show cores` гарантує відсутність накопичених дампів процесів до початку робіт.'
        },
        {
          term: 'Стан пари vPC та консистентність (`show vpc`)',
          detail: 'Навіть коли лінки виглядають як `connected`, деградований Peer-Keepalive, один призупинений VLAN або невідповідність Type-1 перетворюють наступну рутинну зміну на простій. `show vpc` і `show vpc consistency-parameters global` підтверджують суміжність peer, ролі та нуль призупинених портів vPC перед втручанням у будь-який комутатор.'
        },
        {
          term: 'Дельти фізичних помилок і запас control plane',
          detail: '`show interface counters errors` виявляє зростання `CRC`, `Stomped-CRC`, `InDiscards` та `OutDiscards` на оптиці та чергах, тоді як `show system resources` і `show processes cpu` перевіряють запас памʼяті супервізора та гарантують, що user-space демони (`bgp`, `netstack`, `snmpd`) не наближаються до вичерпання.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порядок залежностей між площинами',
          detail: 'Оцінюйте апаратне та екологічне здоровʼя (PSU, вентилятори, модулі, вільне місце на `bootflash:`) до перевірки control plane й overlay. Комутатор, що працює на одному справному PSU або має приховане насичення CPU процесу `netstack`, може здаватися здоровим для L3-сусідів, залишаючись за крок від відмови.'
        },
        {
          title: 'Дисципліна порівняння до та після змін',
          detail: 'Зберігайте структурований вивід шести базових команд здоровʼя разом із `show ip route summary`, `show bgp all summary` і `show mac address-table count` безпосередньо до й після кожного вікна змін. Порівняння точних лічильників маршрутів, MAC-адрес і помилок виключає субʼєктивне оцінювання «ніби все працює».'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: ніколи не починайте оновлення, заміну оптики чи маршрутні роботи, якщо `show cores` містить недавні необроблені падіння демонів, `show vpc` звітує недосяжний Peer-Keepalive або `show environment` сигналізує про збій PSU/вентиляторів. Також уникайте запуску `clear counters` до архівування знімків помилок — стирання накопичених `CRC` чи `OutDiscards` приховує наявні дефекти кабелювання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і локалізація: створіть іменований `checkpoint pre-health-change` на обох комутаторах і збережіть `show tech-support` на `bootflash:` до редагувань. Якщо післязмінні перевірки виявляють нові сплески `CRC`, зростання `processes cpu` або втрату стану vPC/маршрутизації поза плановим периметром, негайно відкотіть зміни через `rollback running-config checkpoint pre-health-change atomic` або поверніть попередні оптичні/патчеві підключення.'
        }
      ],
      cliTitles: [
        'Виробнича перевірка площин — платформа, модулі та vPC (Simulated evidence)',
        'Аудит помилок інтерфейсів і ресурсів супервізора (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` підтверджує цільовий реліз NX-OS і чистий uptime, `show module` звітує `ok` на всіх слотах без файлів у `show cores`, `show vpc brief` показує `Peer adjacency formed ok` та `peer is alive`, `show interface counters errors` не фіксує зростаючих `CRC`/`Stomped-CRC`, а `show system resources` підтверджує достатній обсяг вільної RAM і низьке навантаження CPU.',
      comparisonTable: {
        title: 'Матриця виробничої перевірки здоровʼя: команда, площина та поріг ескалації',
        headers: ['Команда', 'Площина аудиту', 'Здорова базова лінія', 'Тригер зупинки / ескалації'],
        rows: [
          ['`show version` / `show cores`', 'ОС і стан збоїв', 'Цільовий реліз; порожня таблиця core', 'Неочікуваний reset-reason або свіжий core-файл'],
          ['`show module`', 'Шасі та лінійні карти', 'Усі модулі `ok` / `active`', 'Будь-який модуль `powered-dn`, `fail` чи mismatch'],
          ['`show vpc`', 'Двошасійна L2 HA', 'Суміжність `ok`, Keepalive `alive`, 0 suspended', 'Keepalive недосяжний, suspended VLAN або розкол ролей'],
          ['`show interface counters errors`', 'Оптика L1 і черги ASIC', 'Нульові активні прирости `CRC`/`Stomped-CRC`', 'Зростання `CRC` або підйом `OutDiscards`'],
          ['`show system resources` / `show processes cpu`', 'Control plane супервізора', 'Низький load avg, >30% вільної RAM', 'Стійке CPU >75% або тренд витоку памʼяті']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Передпольотний аудит на робочому leaf-комутаторі виявляє 2-денний core dump демона в `show cores`, хоча всі інтерфейси пересилають трафік',
          causes: [
            'Нефорвардинговий user-space процес (`snmpd`, `lldp` або `tacacs`) впав і був непомітно перезапущений `sysmgr` зі збереженням стану.',
            'Відомий дефект ПЗ NX-OS, спровокований пошкодженою телеметрією або сплеском опитувань.'
          ],
          resolution: [
            'Перевірте `show system internal sysmgr service name <daemon>` і `show logging logfile` навколо часу створення core без перезавантаження.',
            'Зупиніть неекстрені зміни функцій, вивантажте core-файл із `bootflash:` для аналізу TAC/bug-scrub і перевірте необхідність цільового SMU.'
          ]
        },
        {
          symptom: 'Щоденний скрипт перевірки парку фіксує зростання `RxNoBuf` / `InDiscards` на одному leaf, тоді як `show processes cpu` нижче 15%',
          causes: [
            'Вичерпання вхідного буфера ASIC або відкидання таблицею VLAN/MAC в апаратурі без передачі трафіку на CPU супервізора.',
            'Невідповідність MTU або вхідний мікросплеск від активного вузла сховища/обчислень.'
          ],
          resolution: [
            'Виконайте `show interface Ethernet1/x counters detailed` і `show queuing interface Ethernet1/x`, щоб розрізнити гігантські кадри MTU та tail-drop черг.',
            'Звірте MTU інтерфейсів (`system jumbomtu`) і лічильники черг QoS із налаштуваннями NIC хоста перед очищенням лічильників.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому виробнича перевірка здоровʼя Nexus має охоплювати `show cores` і `show module`, навіть якщо `show ip route` виглядає нормальним?',
          a: 'B1-B2: Тому що NX-OS автоматично перезапускає впалі демони й приховує минулу нестабільність, доки ви не перевірите дампи збоїв і статус модулів. Детальніше рівня Senior: SysMgr здатен перезапустити аварійний user-space демон (`bgp`, `snmpd`, `vpc`) за секунди, залишаючи маршрутизацію активною, поки витік памʼяті або апаратний дефект прогресує. Перевірка `show cores` і `show module` виявляє приховані збої control plane чи деградацію fabric/лінійних карт до того, як вікно змін посилить проблему.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає операційна небезпека виконання `clear counters all` на початку перевірки здоровʼя?',
          a: 'B1-B2: Це стирає історичні тренди помилок, які показують, чи існувала проблема на лінку до вашої зміни. Детальніше рівня Senior: Без заархівованого знімка до очищення ви втрачаєте накопичені базові показники `CRC`, `Stomped-CRC` і `OutDiscards`, потрібні для виявлення несправної оптики чи попередніх мікросплесків. Завжди спочатку фіксуйте `show interface counters errors`, а потім відстежуйте нові прирости окремо.',
          difficulty: 'Senior'
        },
        {
          q: 'Які знахідки в `show vpc` повинні негайно зупинити заплановане оновлення прошивки чи зміну маршрутизації?',
          a: 'B1-B2: Будь-який недосяжний Peer-Keepalive, призупинені VLAN або невідповідність консистентності на будь-якому комутаторі. Детальніше рівня Senior: Якщо Peer-Keepalive не працює (`peer is not reachable`), перезавантаження чи ізоляція одного комутатора можуть спровокувати dual-active split-brain у разі збою Peer-Link. Аналогічно, помилки Type-1 чи призупинені порти vPC вказують на наявний дрейф конфігурації, який слід усунути до появи різниці версій ПЗ.',
          difficulty: 'Principal'
        },
        {
          q: 'Як `show system resources` і `show processes cpu` доповнюють одне одного під час діагностики супервізора?',
          a: 'B1-B2: `show system resources` показує загальний CPU, load average і використання RAM, а `show processes cpu` вказує, який саме процес навантажує систему. Детальніше рівня Senior: Високий `load avg` при нормальному user-space `%us` може свідчити про очікування I/O або навантаження ядра/переривань (`%sy`/`%hi`), тоді як `show processes cpu sort` точно показує, чи спричиняє навантаження `netstack` (трафік на CPU), `bgp` (перерахунок маршрутів) або `snmpd` (шторм опитувань).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Золотий знімок і чек-лист передпольотної готовності Nexus 9000',
        objectives: [
          'Скласти єдиний повторюваний набір CLI-команд для всіх 6 вимірів здоровʼя',
          'Визначити обʼєктивні критерії Go/No-Go перед втручанням у робочі vPC peer-комутатори'
        ],
        steps: [
          'Зберіть базовий вивід `show version`, `show module`, `show vpc`, `show interface counters errors`, `show system resources` і `show processes cpu` на обох vPC peer.',
          'Додайте перевірки `show cores`, `show environment` та `dir bootflash:` для контролю історії збоїв, резервування живлення/охолодження та вільного місця.',
          'Задокументуйте три чіткі умови No-Go, які автоматично скасовують планове вікно обслуговування до внесення змін.'
        ]
      }
    },
    {
      title: 'Produkcyjne przeglądy kondycji Nexus: wielopłaszczyznowy audyt przedzmianowy i kontrola dzienna',
      designBrief:
        'Zbuduj powtarzalny proces audytu przed- i pozmianowego dla Cisco Nexus 9000 obejmujący wersję systemu i uptime, moduły sprzętowe, spójność domeny vPC, przyrosty błędów interfejsów oraz zapas CPU i pamięci superwizora.',
      overview:
        'Codzienne audyty floty i kontrole przedokienkowe na **Cisco Nexus 9000** wymagają inspekcji wielu płaszczyzn w ustalonej kolejności zamiast polegania na odpowiedzi ping czy statusie up/up. Łącząc **`show version`**, **`show module`**, **`show vpc`**, **`show interface counters errors`**, **`show system resources`** i **`show processes cpu`** z historią awarii i restartów (`show cores`, `show system reset-reason`), inżynierowie budują obiektywną linię bazową oddzielającą ukrytą degradację optyki lub sprzętu od regresji wywołanych zmianą.',
      keyConcepts: [
        {
          term: 'Tożsamość oprogramowania, uptime i analiza restartów (`show version`, `show module`)',
          detail: '`show version` potwierdza uruchomiony 64-bitowy obraz NX-OS, PID/numer seryjny obudowy i powód ostatniego resetu, natomiast `show module` weryfikuje, że każdy superwizor, ASIC przełączający, moduł fabric i karta liniowa są w stanie `ok` / `active`, a nie `powered-dn` lub `testing`. Sprawdzenie `show cores` potwierdza brak nagromadzonych zrzutów procesów przed pracami.'
        },
        {
          term: 'Kondycja pary vPC i spójność parametrów (`show vpc`)',
          detail: 'Nawet gdy łącza wyglądają na `connected`, zdegradowany Peer-Keepalive, zawieszony VLAN lub niezgodność Type-1 zmieniają kolejną rutynową zmianę w awarię. `show vpc` oraz `show vpc consistency-parameters global` potwierdzają sąsiedztwo peer, role i brak zawieszonych portów vPC przed dotknięciem któregokolwiek przełącznika.'
        },
        {
          term: 'Przyrosty błędów fizycznych i zapas control plane',
          detail: '`show interface counters errors` ujawnia rosnące `CRC`, `Stomped-CRC`, `InDiscards` i `OutDiscards` na optyce oraz kolejkach, podczas gdy `show system resources` i `show processes cpu` weryfikują zapas pamięci superwizora i potwierdzają, że demony user-space (`bgp`, `netstack`, `snmpd`) nie zmierzają do wyczerpania.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność zależności między płaszczyznami',
          detail: 'Oceniaj kondycję sprzętową i środowiskową (zasilacze PSU, wentylatory, moduły, wolne miejsce na `bootflash:`) przed stanem control plane i overlay. Przełącznik pracujący na jednym sprawnym PSU lub z ukrytym wysyceniem CPU procesu `netstack` może wyglądać zdrowo dla sąsiadów L3, pozostając o krok od przerwania usług.'
        },
        {
          title: 'Dyscyplina porównań przed i po zmianie',
          detail: 'Zapisuj ustrukturyzowany wynik sześciu podstawowych komend kondycji oraz `show ip route summary`, `show bgp all summary` i `show mac address-table count` bezpośrednio przed każdym oknem zmian i po nim. Porównanie dokładnych liczb tras, adresów MAC i błędów eliminuje subiektywne odbiory prac.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: nigdy nie rozpoczynaj aktualizacji, wymiany optyki ani prac routingowych, jeśli `show cores` pokazuje niedawne nieobsłużone awarie demonów, `show vpc` zgłasza nieosiągalny Peer-Keepalive lub `show environment` alarmuje o uszkodzeniu PSU/wentylatorów. Unikaj również uruchamiania `clear counters` przed archiwizacją zrzutów błędów — wyzerowanie narastających `CRC` lub `OutDiscards` ukrywa istniejące usterki okablowania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i izolacja: utwórz nazwany `checkpoint pre-health-change` na obu przełącznikach oraz zarchiwizuj `show tech-support` na `bootflash:` przed edycjami. Jeśli kontrole pozmianowe wykażą nowe skoki `CRC`, wzrost `processes cpu` lub utratę stanu vPC/routingu poza planowanym zakresem, natychmiast wycofaj konfigurację przez `rollback running-config checkpoint pre-health-change atomic` lub przywróć poprzednie połączenia optyczne/krosowe.'
        }
      ],
      cliTitles: [
        'Produkcyjny przegląd płaszczyzn — platforma, moduły i vPC (Simulated evidence)',
        'Audyt błędów interfejsów i zasobów superwizora (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` potwierdza docelowe wydanie NX-OS i czysty uptime, `show module` raportuje `ok` we wszystkich slotach bez plików w `show cores`, `show vpc brief` potwierdza `Peer adjacency formed ok` i `peer is alive`, `show interface counters errors` wykazuje zero rosnących `CRC`/`Stomped-CRC`, a `show system resources` potwierdza duży zapas RAM i niskie obciążenie CPU.',
      comparisonTable: {
        title: 'Macierz produkcyjnego przeglądu kondycji: komenda, płaszczyzna i próg eskalacji',
        headers: ['Komenda', 'Audytowana płaszczyzna', 'Zdrowa linia bazowa', 'Sygnał wstrzymania / eskalacji'],
        rows: [
          ['`show version` / `show cores`', 'OS i stan awarii', 'Docelowe wydanie; pusta tabela core', 'Nieoczekiwany reset-reason lub świeży plik core'],
          ['`show module`', 'Obudowa i karty liniowe', 'Wszystkie moduły `ok` / `active`', 'Dowolny moduł `powered-dn`, `fail` lub mismatch'],
          ['`show vpc`', 'Podwójna obudowa L2 HA', 'Sąsiedztwo `ok`, Keepalive `alive`, 0 zawieszonych', 'Keepalive nieosiągalny, zawieszone VLAN lub split ról'],
          ['`show interface counters errors`', 'Optyka L1 i kolejki ASIC', 'Brak aktywnych przyrostów `CRC`/`Stomped-CRC`', 'Narastające `CRC` lub rosnące `OutDiscards`'],
          ['`show system resources` / `show processes cpu`', 'Control plane superwizora', 'Niski load avg, >30% wolnego RAM', 'Trwałe CPU >75% lub trend wycieku pamięci']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Audyt przedzmianowy na produkcyjnym przełączniku leaf znajduje 2-dniowy zrzut core demona w `show cores`, mimo że wszystkie interfejsy przekazują ruch',
          causes: [
            'Proces user-space nieuczestniczący bezpośrednio w przekazywaniu pakietów (`snmpd`, `lldp` lub `tacacs`) uległ awarii i został po cichu zrestartowany przez `sysmgr` z zachowaniem stanu.',
            'Znany defekt oprogramowania NX-OS wywołany uszkodzoną telemetrią lub falą zapytań.'
          ],
          resolution: [
            'Sprawdź `show system internal sysmgr service name <daemon>` oraz `show logging logfile` w pobliżu znacznika czasu pliku core bez wykonywania restartu.',
            'Wstrzymaj niekrytyczne zmiany funkcji, skopiuj plik core z `bootflash:` do analizy TAC/bug-scrub i zweryfikuj potrzebę wdrożenia celowanego SMU.'
          ]
        },
        {
          symptom: 'Codzienny skrypt kontroli floty zgłasza rosnące `RxNoBuf` / `InDiscards` na jednym przełączniku leaf, podczas gdy `show processes cpu` pozostaje poniżej 15%',
          causes: [
            'Wyczerpanie wejściowego bufora ASIC lub odrzucenia tablicy VLAN/MAC w sprzęcie bez przekazywania ruchu do CPU superwizora.',
            'Niezgodność MTU lub wejściowy mikroburst z intensywnie pracującego węzła storage/compute.'
          ],
          resolution: [
            'Uruchom `show interface Ethernet1/x counters detailed` oraz `show queuing interface Ethernet1/x`, aby oddzielić ramki giant MTU od odrzuceń kolejek.',
            'Skoreluj MTU interfejsów (`system jumbomtu`) i liczniki kolejkowania QoS z ustawieniami NIC hosta przed wyzerowaniem liczników błędów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjny przegląd kondycji Nexus musi sprawdzać `show cores` i `show module`, nawet gdy `show ip route` wygląda prawidłowo?',
          a: 'B1-B2: Ponieważ NX-OS automatycznie restartuje uszkodzone demony i ukrywa wcześniejszą niestabilność, dopóki nie sprawdzisz logów awarii i stanu modułów. Szczegóły poziomu Senior: SysMgr potrafi zrestartować uszkodzony proces user-space (`bgp`, `snmpd`, `vpc`) w kilka sekund, utrzymując routing, podczas gdy wyciek pamięci lub usterka sprzętowa narasta. Kontrola `show cores` i `show module` ujawnia ukryte awarie control plane lub degradację kart zanim okno zmian pogłębi problem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko operacyjne wiąże się z uruchomieniem `clear counters all` na początku przeglądu kondycji?',
          a: 'B1-B2: Kasuje ono historyczne trendy błędów pokazujące, czy problem z łączem istniał przed zmianą. Szczegóły poziomu Senior: Bez zarchiwizowanego zrzutu sprzed wyzerowania tracisz skumulowane liczniki `CRC`, `Stomped-CRC` i `OutDiscards` potrzebne do izolacji wadliwej optyki lub wcześniejszych mikroburstów. Zawsze najpierw zapisz `show interface counters errors`, a dopiero potem śledź świeże przyrosty.',
          difficulty: 'Senior'
        },
        {
          q: 'Które wyniki z `show vpc` powinny natychmiast zablokować zaplanowaną aktualizację firmware lub zmianę routingu?',
          a: 'B1-B2: Każdy nieosiągalny Peer-Keepalive, zawieszone sieci VLAN lub niezgodność spójności na którymkolwiek przełączniku. Szczegóły poziomu Senior: Jeśli Peer-Keepalive nie działa (`peer is not reachable`), restart lub izolacja jednego przełącznika może wywołać split-brain dual-active przy awarii Peer-Link. Podobnie błędy Type-1 lub zawieszone porty vPC wskazują na istniejący dryf konfiguracji, który trzeba usunąć przed wprowadzeniem różnicy wersji systemu.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak `show system resources` i `show processes cpu` uzupełniają się podczas diagnostyki superwizora?',
          a: 'B1-B2: `show system resources` pokazuje ogólne CPU, load average i użycie RAM, natomiast `show processes cpu` wskazuje konkretny obciążony proces. Szczegóły poziomu Senior: Wysoki `load avg` przy normalnym `%us` może oznaczać oczekiwanie I/O lub obciążenie jądra/przerwań (`%sy`/`%hi`), podczas gdy `show processes cpu sort` precyzuje, czy obciążenie generuje `netstack` (ruch na CPU), `bgp` (przeliczanie tras) czy `snmpd` (burza zapytań).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Złoty zrzut i lista kontrolna gotowości przedzmianowej Nexus 9000',
        objectives: [
          'Zbudować jeden powtarzalny zestaw komend CLI obejmujący wszystkie 6 wymiarów kondycji',
          'Określić obiektywne bramki Go/No-Go przed dotknięciem produkcyjnych par vPC'
        ],
        steps: [
          'Zapisz bazowe wyniki `show version`, `show module`, `show vpc`, `show interface counters errors`, `show system resources` i `show processes cpu` na obu peerach vPC.',
          'Dodaj kontrole `show cores`, `show environment` oraz `dir bootflash:`, aby zweryfikować historię awarii, redundancję zasilania/chłodzenia i wolne miejsce.',
          'Udokumentuj trzy jawne warunki No-Go, które automatycznie wstrzymują planowane okno serwisowe przed zmianami konfiguracji.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. nx5d2a-ops-monitoring-baselines
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-monitoring-baselines',
    {
      title: 'Моніторинг, операційні базові лінії та телеметрія мікросплесків (Syslog, SNMPv3 і gNMI)',
      designBrief:
        'Сформуйте кількісні операційні базові лінії для Nexus 9000, поєднавши регламент RFC 5424 syslog, безпечне опитування SNMPv3 та потокову телеметрію gRPC/gNMI для субсекундної видимості черг і мікросплесків.',
      overview:
        'Сповіщення лише після падіння лінка чи скидання сусіда BGP пропускають ранні ознаки деградації дата-центру. Ефективна спостережуваність Nexus 9000 поєднує кореляцію подій **RFC 5424 syslog** та обмежене опитування **SNMPv3** з **модельно-орієнтованою потоковою телеметрією (gRPC / gNMI)**, здатною експортувати заповненість апаратних буферів, пікові рівні черг і тренди оптики DOM з інтервалом від часток секунди до 5 секунд — виявляючи мікросплески та повільне згасання лазерів задовго до відмов застосунків.',
      keyConcepts: [
        {
          term: 'Кількісні базові лінії поза статусом Up/Down',
          detail: 'Корисна базова лінія фіксує робочі коридори в пікові та пакетні години: процентилі CPU/RAM супервізора, кількість префіксів BGP/EVPN, заповнення таблиць MAC/ARP відносно лімітів TCAM, запаси оптичної потужності Rx/Tx у dBm та фонові скидання черг egress.'
        },
        {
          term: 'Керування Syslog та обмежувачі опитування SNMPv3',
          detail: 'Syslog (`logging level`, `logging source-interface`, `use-vrf management`) миттєво фіксує переходи стану (`%BGP-5-ADJCHANGE`, `%ETHPORT-5-IF_DOWN`, `%PFC-4-WATCHDOG`). Водночас SNMPv3 (`authPriv`) лишається корисним для інвентаризації та повільних лічильників, але агресивні bulk-обходи великих MIB RIB/MAC перевантажують CPU `snmpd` без обмеження view та інтервалів 60–300с.'
        },
        {
          term: 'Потокова телеметрія та видимість мікросплесків',
          detail: 'Традиційні 5-хвилинні середні SNMP згладжують 10-мілісекундні піки сховищ або AI/compute incast. Nexus 9000 NX-OS підтримує `feature telemetry` з експортом шляхів OpenConfig/NX-OS YANG через gRPC (`dial-out` або `gNMI dial-in`) і телеметрією пікових міток буфера для виявлення субсекундного насичення черг.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відокремлення телеметрії control plane від насичення data plane',
          detail: 'Експорт телеметрії та syslog через `mgmt0` (`vrf management`) ізолює моніторинг від перевантаження клієнтських VRF. Утім, якщо `mgmt0` має один канал чи затор, надмірна частота підписок gNMI призведе до втрати пакетів експорту без впливу на робоче пересилання трафіку.'
        },
        {
          title: 'Трендовий контроль оптики DOM і температури',
          detail: 'Відстеження оптичної потужності прийому (`show interface transceiver details`) та температур ASIC упродовж тижнів виявляє старіння лазерів, забруднені LC-конектори й перекритий потік повітря в стійці задовго до появи лавини `CRC` чи теплових аварій.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: підписка на необмежені високочастотні шляхи YANG (наприклад, повна таблиця BGP RIB чи MAC щосекунди) або неконтрольовані SNMP-обходи великих таблиць Nexus 9000 здатні вичерпати CPU супервізора та памʼять демона `telemetry`. Завжди тестуйте навантаження через `show processes cpu` і лічильники CoPP на одному пілотному leaf перед розгортанням на всю фабрику.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і локалізація: створіть `checkpoint pre-telemetry` перед зміною `destination-group` телеметрії чи SNMP view. Якщо після ввімкнення нових підписок зростає CPU `snmpd` чи `telemetry`, негайно виконайте `no sensor-group` / `no destination-group` (або `no feature telemetry` / `rollback running-config checkpoint pre-telemetry`), щоб відновити стабільність супервізора без впливу на data plane.'
        }
      ],
      cliTitles: [
        'Базова конфігурація Syslog у VRF management та безпечний SNMPv3 (Simulated evidence)',
        'Налаштування потокової телеметрії NX-OS і перевірка буферних лічильників (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show logging info` підтверджує мілісекундні мітки часу та позасмуговий експорт через `vrf management`, `show snmp user` показує примусовий `authPriv` AES-128 без v1/v2c community, а `show telemetry transport` підтверджує активні сесії gRPC GPB через `mgmt0` без підвищення CPU процесів `telemetry` чи `snmpd`.',
      comparisonTable: {
        title: 'Канали спостережуваності Nexus 9000: затримка, навантаження та призначення',
        headers: ['Механізм', 'Періодичність / тригер', 'Навантаження на супервізор', 'Основна інженерна цінність'],
        rows: [
          ['Syslog (RFC 5424)', 'Подієвий (<1с)', 'Дуже низьке (з rate-limit)', 'Миттєві зміни стану, автентифікація, апаратні тривоги'],
          ['SNMPv3 (`authPriv`)', 'Опитування 60–300с', 'Помірне–високе на великих таблицях', 'Інвентар, повільні лічильники, інтеграція з класичними NMS'],
          ['Телеметрія gRPC / gNMI', '1–10с / за зміною', 'Низьке–помірне (звужені YANG)', 'Глибина черг, дропи мікросплесків, тренди DOM/TCAM'],
          ['Апаратні мітки буфера', 'Субмілісекундний пік ASIC', 'Мінімальне (збирається ASIC)', 'Виявлення мікросплесків, прихованих 5-хв середніми']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NMS фіксує пропущені зразки телеметрії та періодичні таймаути `telemetry`, хоча ping через `mgmt0` проходить стабільно',
          causes: [
            'Надто глибокий шлях сенсора або замалий інтервал вибірки на тисячах віртуальних інтерфейсів переповнюють чергу експорту gRPC.',
            'Порт колектора TLS/gRPC (`57000`) заблокований або фрагментується за MTU на шляху OOB management.'
          ],
          resolution: [
            'Перевірте `show telemetry transport` на відкинуті/невдалі RPC та `show telemetry event-stats` на зворотний тиск черги.',
            'Явно звузьте шляхи сенсорів, збільште інтервал із 1с до 5–10с для несплескових лічильників і перевірте доступність TCP у `vrf management`.'
          ]
        },
        {
          symptom: 'Стрибки CPU `snmpd` кожні 5 хвилин збігаються з короткочасним гальмуванням CLI на опорних Nexus 9500',
          causes: [
            'Кілька систем моніторингу запускають паралельні SNMP `GetBulk` обходи повних таблиць ARP, MAC або IP-маршрутизації.',
            'Застаріле опитування без фільтрації MIB view.'
          ],
          resolution: [
            'Визначте лідерів CPU через `show processes cpu sort` і перегляньте активні сесії опитувачів (`show snmp sessions`).',
            'Обмежте SNMP MIB view, виключивши висококардинальні таблиці маршрутів/ARP, і перенесіть частий збір лічильників на gNMI-телеметрію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 5-хвилинний графік утилізації SNMP регулярно пропускає втрату пакетів від мікросплесків у дата-центрі?',
          a: 'B1-B2: Тому що 5-хвилинні середні згладжують короткі піки, які переповнюють буфери комутатора за мілісекунди. Детальніше рівня Senior: Порт 25G/100G може мати 10–50 мс 100% насичення від багатьох джерел, переповнюючи спільні пороги буфера Cloud Scale і спричиняючи TCP RTO, тоді як середнє за 300 секунд на SNMP лишається нижчим за 20%. Апаратні пікові мітки буфера та часта телеметрія черг виявляють такі субсекундні сплески.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з продуктивністю супервізора Nexus 9000 при поєднанні необмежених SNMP bulk-обходів з агресивною потоковою телеметрією?',
          a: 'B1-B2: І `snmpd`, і `telemetry` конкурують за CPU супервізора та можуть сповільнювати CLI й реакцію control plane. Детальніше рівня Senior: Обхід величезних MIB на кшталт `ipNetToMediaTable` або `dot1dTpFdbTable` навантажує `snmpd`, а занадто широкі 1-секундні YANG-підписки роздувають серіалізацію `telemetry`. Завжди обмежуйте шляхи YANG/MIB, розділяйте рівні опитування та контролюйте `show processes cpu`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `logging source-interface mgmt0` та `use-vrf management` мають бути обовʼязковими у виробничому моніторингу Nexus?',
          a: 'B1-B2: Вони спрямовують логи та телеметрію через позасмугову мережу керування, щоб проблеми робочого трафіку не блокували моніторинг. Детальніше рівня Senior: Привʼязка syslog, SNMP і телеметрії до `vrf management` не дає збоям маршрутизації клієнтських VRF чи насиченню лінків East-West заглушити сповіщення саме тоді, коли інженерам найбільше потрібна видимість, і забезпечує стабільні source IP для правил фаєрвола колектора.',
          difficulty: 'Senior'
        },
        {
          q: 'Які базові метрики, окрім CPU та завантаження портів, дають найраніше попередження про приховану деградацію обладнання?',
          a: 'B1-B2: Запас оптичної потужності трансиверів, ненульові лічильники CRC, заповнення TCAM і тренди датчиків живлення/вентиляторів. Детальніше рівня Senior: Поступове падіння оптичного Rx на 3–4 dB (`show interface transceiver details`) або стабільне зростання TCAM (`show hardware access-list resource utilization`) прогнозують майбутні флапи лінка чи відмови встановлення маршрутів за дні й тижні до падіння інтерфейсу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування багаторівневого профілю телеметрії та базових ліній Nexus',
        objectives: [
          'Розділити області подійного syslog, повільного SNMPv3 і потокової gRPC-телеметрії',
          'Визначити порогові базові значення для раннього виявлення мікросплесків і деградації оптики'
        ],
        steps: [
          'Налаштуйте RFC 5424 syslog із мілісекундними мітками через `vrf management` і перелічіть 5 критичних мнемонік рівня 3–5 для миттєвого алертингу.',
          'Опишіть звужений профіль сенсорів gRPC/gNMI для відкидань черг інтерфейсів, DOM-потужності трансиверів і TCAM без опитування повних BGP RIB.',
          'Задайте пороги warning і critical для запасу DOM Rx, буферних tail-drop і використання памʼяті супервізора.'
        ]
      }
    },
    {
      title: 'Monitoring, operacyjne linie bazowe i telemetria mikroburstów (Syslog, SNMPv3 i gNMI)',
      designBrief:
        'Zbuduj ilościowe linie bazowe dla Nexus 9000 łączące zarządzanie zdarzeniami RFC 5424 syslog, bezpieczne odpytywanie SNMPv3 oraz strumieniową telemetrię gRPC/gNMI zapewniającą subsekundową widoczność kolejek i mikroburstów.',
      overview:
        'Alarmowanie dopiero po spadku łącza lub resecie sąsiedztwa BGP pomija wczesne symptomy degradacji centrum danych. Skuteczna obserwowalność Nexus 9000 łączy korelację zdarzeń **RFC 5424 syslog** i kontrolowane odpytywanie **SNMPv3** ze **strumieniową telemetrią opartą na modelach (gRPC / gNMI)**, zdolną eksportować zajętość buforów sprzętowych, szczytowe poziomy kolejek oraz trendy optyki DOM z kadencją od ułamków sekundy do 5 sekund — ujawniając mikrobursty i powolne słabnięcie laserów na długo przed awariami aplikacji.',
      keyConcepts: [
        {
          term: 'Ilościowe linie bazowe wykraczające poza stan Up/Down',
          detail: 'Użyteczna linia bazowa rejestruje normalne koperty pracy w godzinach szczytu i oknach wsadowych: percentyle CPU/RAM superwizora, liczbę prefiksów BGP/EVPN, zajętość tablic MAC/ARP względem limitów TCAM, marginesy mocy optycznej Rx/Tx w dBm oraz bazowe odrzucenia kolejek wyjściowych.'
        },
        {
          term: 'Zarządzanie Syslog i bezpieczniki odpytywania SNMPv3',
          detail: 'Syslog (`logging level`, `logging source-interface`, `use-vrf management`) natychmiast rejestruje zmiany stanów (`%BGP-5-ADJCHANGE`, `%ETHPORT-5-IF_DOWN`, `%PFC-4-WATCHDOG`). Z kolei SNMPv3 (`authPriv`) służy do inwentaryzacji i wolnych liczników, jednak agresywne zapytania bulk po dużych tablicach MIB RIB/MAC obciążają CPU `snmpd` bez ograniczenia widoków i interwałów 60–300s.'
        },
        {
          term: 'Strumieniowa telemetria i widoczność mikroburstów',
          detail: 'Tradycyjne 5-minutowe średnie SNMP wygładzają 10-milisekundowe piki ruchu storage lub AI/compute incast. NX-OS na Nexus 9000 obsługuje `feature telemetry` eksportujące ścieżki OpenConfig/NX-OS YANG po gRPC (`dial-out` lub `gNMI dial-in`) wraz z telemetrią szczytów bufora wykrywającą subsekundowe nasycenie kolejek.'
        }
      ],
      architectureDetails: [
        {
          title: 'Oddzielenie telemetrii control plane od nasycenia data plane',
          detail: 'Eksport telemetrii i sysloga przez `mgmt0` (`vrf management`) izoluje ruch monitorujący od przeciążeń w VRF produkcyjnych. Jeśli jednak sam interfejs `mgmt0` ma wąskie gardło, zbyt częste subskrypcje gNMI mogą gubić paczki eksportowe bez wpływu na przekazywanie ruchu produkcyjnego.'
        },
        {
          title: 'Alarmowanie trendów optyki DOM i temperatury',
          detail: 'Śledzenie mocy optycznej odbioru (`show interface transceiver details`) oraz temperatur ASIC przez tygodnie wychwytuje słabnące lasery, zabrudzone złącza LC i zablokowany obieg powietrza w szafie na długo przed wybuchem błędów `CRC` czy alarmów termicznych.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: subskrybowanie nieograniczonych wysokoczęstotliwościowych ścieżek YANG (np. pełnej tablicy BGP RIB lub MAC co sekundę) albo niekontrolowane odpytywanie SNMP dużych tablic Nexus 9000 może wyczerpać CPU superwizora i pamięć demona `telemetry`. Zawsze weryfikuj `show processes cpu` i dropy CoPP na pojedynczym przełączniku pilotażowym przed wdrożeniem na cały fabric.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i izolacja: utwórz `checkpoint pre-telemetry` przed zmianą grup docelowych telemetrii lub widoków SNMP. Jeśli CPU `snmpd` lub `telemetry` nienormalnie wzrośnie po aktywacji nowych subskrypcji, natychmiast wykonaj `no sensor-group` / `no destination-group` (lub `no feature telemetry` / `rollback running-config checkpoint pre-telemetry`), przywracając stabilność superwizora bez wpływu na data plane.'
        }
      ],
      cliTitles: [
        'Konfiguracja Syslog w VRF management i bezpieczny profil SNMPv3 (Simulated evidence)',
        'Strumieniowa telemetria NX-OS i weryfikacja liczników buforów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show logging info` potwierdza milisekundowe znaczniki czasu i eksport OOB przez `vrf management`, `show snmp user` wykazuje wymuszony tryb `authPriv` AES-128 bez community v1/v2c, a `show telemetry transport` potwierdza aktywne sesje gRPC GPB przez `mgmt0` bez podnoszenia CPU procesów `telemetry` ani `snmpd`.',
      comparisonTable: {
        title: 'Kanały obserwowalności Nexus 9000: opóźnienie, narzut i główne zastosowanie',
        headers: ['Mechanizm', 'Kadencja / wyzwalacz', 'Obciążenie superwizora', 'Główna wartość inżynierska'],
        rows: [
          ['Syslog (RFC 5424)', 'Zdarzeniowy (<1s)', 'Bardzo niskie (z rate-limit)', 'Natychmiastowe zmiany stanów, uwierzytelnianie, alarmy sprzętowe'],
          ['SNMPv3 (`authPriv`)', 'Odpytywanie 60–300s', 'Umiarkowane–wysokie przy dużych tablicach', 'Inwentaryzacja, wolne liczniki, integracja ze starszym NMS'],
          ['Telemetria gRPC / gNMI', '1–10s / na zmianę', 'Niskie–umiarkowane (zawężone YANG)', 'Głębokość kolejek, dropy mikroburstów, trendy DOM/TCAM'],
          ['Sprzętowe szczyty bufora', 'Submilisekundowy szczyt ASIC', 'Minimalne (zbierane przez ASIC)', 'Ujawnianie mikroburstów ukrytych przez średnie 5-min']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NMS zgłasza brakujące próbki telemetrii i okresowe timeouty `telemetry`, mimo że ping po `mgmt0` działa stabilnie',
          causes: [
            'Zbyt głęboka ścieżka sensora lub zbyt krótki interwał próbkowania na tysiącach interfejsów wirtualnych przepełniają kolejkę eksportu gRPC.',
            'Port kolektora TLS/gRPC (`57000`) jest blokowany lub ulega fragmentacji MTU na ścieżce OOB management.'
          ],
          resolution: [
            'Sprawdź `show telemetry transport` pod kątem odrzuconych/nieudanych RPC oraz `show telemetry event-stats` pod kątem zatoru kolejki.',
            'Jawnie zawęź ścieżki sensorów, zwiększ interwał z 1s do 5–10s dla liczników nieburstowych i zweryfikuj łączność TCP w `vrf management`.'
          ]
        },
        {
          symptom: 'Skoki CPU `snmpd` co 5 minut korelują z chwilowym spowolnieniem CLI na rdzeniowych przełącznikach Nexus 9500',
          causes: [
            'Wiele narzędzi monitorujących uruchamia nakładające się zapytania SNMP `GetBulk` po pełnych tablicach ARP, MAC lub routingu IP.',
            'Starsze odpytywanie bez filtrowania widoków MIB.'
          ],
          resolution: [
            'Zidentyfikuj procesy obciążające CPU przez `show processes cpu sort` i sprawdź aktywnych klientów (`show snmp sessions`).',
            'Ogranicz widoki SNMP MIB, wykluczając wielkie tablice tras/ARP, a częste zbieranie liczników przenieś do telemetrii gNMI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 5-minutowy wykres obciążenia SNMP rutynowo pomija utratę pakietów spowodowaną mikroburstami w centrum danych?',
          a: 'B1-B2: Ponieważ 5-minutowe średnie wygładzają krótkie skoki, które zapełniają bufory przełącznika w milisekundy. Szczegóły poziomu Senior: Port 25G/100G może przez 10–50 ms pracować ze 100% wysyceniem fan-in, przepełniając współdzielone progi bufora Cloud Scale i wywołując TCP RTO, podczas gdy średnia 300-sekundowa w SNMP pozostaje poniżej 20%. Sprzętowe szczyty bufora i częsta telemetria kolejek ujawniają te subsekundowe skoki.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z wydajnością superwizora Nexus 9000 po połączeniu nieograniczonych zapytań SNMP bulk z agresywną telemetrią strumieniową?',
          a: 'B1-B2: Zarówno `snmpd`, jak i `telemetry` rywalizują o CPU superwizora i mogą spowolnić CLI oraz responsywność control plane. Szczegóły poziomu Senior: Przechodzenie po ogromnych tablicach MIB takich jak `ipNetToMediaTable` czy `dot1dTpFdbTable` mocno obciąża `snmpd`, a zbyt szerokie 1-sekundowe subskrypcje YANG zwiększają narzut serializacji `telemetry`. Zawsze zawężaj ścieżki YANG/MIB, rozdzielaj poziomy odpytywania i monitoruj `show processes cpu`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego parametry `logging source-interface mgmt0` i `use-vrf management` powinny być obowiązkowe w produkcyjnym monitoringu Nexus?',
          a: 'B1-B2: Wymuszają one wysyłanie logów i telemetrii siecią zarządzania OOB, dzięki czemu awarie ruchu produkcyjnego nie blokują monitoringu. Szczegóły poziomu Senior: Powiązanie sysloga, SNMP i telemetrii z `vrf management` zapobiega sytuacji, w której flapy VRF klientów lub wysycenie łączy East-West odcinają alarmy akurat w chwili incydentu, a jednocześnie zapewnia stałe adresy źródłowe dla reguł firewalla kolektora.',
          difficulty: 'Senior'
        },
        {
          q: 'Które linie bazowe poza CPU i zajętością łączy najwcześniej ostrzegają o cichej degradacji sprzętu?',
          a: 'B1-B2: Marginesy mocy optycznej transceiverów, niezerowe liczniki CRC, zajętość TCAM oraz trendy czujników zasilania/wentylatorów. Szczegóły poziomu Senior: Stopniowy spadek mocy odbioru optycznego o 3–4 dB (`show interface transceiver details`) lub stały przyrost TCAM (`show hardware access-list resource utilization`) sygnalizują nadchodzące flapy łączy lub błędy instalacji tras na dni albo tygodnie przed awarią interfejsu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Projektowanie wielowarstwowego profilu telemetrii i linii bazowych Nexus',
        objectives: [
          'Rozdzielić zakresy zdarzeniowego sysloga, wolnego SNMPv3 i strumieniowej telemetrii gRPC',
          'Zdefiniować progi bazowe wykrywające mikrobursty oraz degradację optyki na wczesnym etapie'
        ],
        steps: [
          'Skonfiguruj RFC 5424 syslog ze znacznikami milisekundowymi przez `vrf management` i wypisz 5 krytycznych mnemoników poziomu 3–5 do natychmiastowego alarmowania.',
          'Zdefiniuj zawężony profil sensorów gRPC/gNMI rejestrujący odrzucenia kolejek, moc DOM transceiverów oraz zajętość TCAM bez odpytywania pełnych tablic BGP RIB.',
          'Określ progi warning i critical dla marginesu DOM Rx, tail-dropów bufora i wykorzystania pamięci superwizora.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. nx5d2a-ops-software-lifecycle
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-software-lifecycle',
    {
      title: 'Життєвий цикл ПЗ NX-OS, 64-бітні образи (nxos64-cs проти nxos64-msll), SMU та EPLD',
      designBrief:
        'Орієнтуйтеся у гілках релізів Cisco NX-OS 10.x, обирайте правильний 64-бітний образ платформи (`nxos64-cs` проти `nxos64-msll`), безпечно встановлюйте точкові SMU та керуйте сумісністю прошивок EPLD/BIOS.',
      overview:
        'Сучасні релізи **Cisco NX-OS 10.x** перевели комутатори Nexus 9000 на уніфіковані **64-бітні** системні образи, усунувши обмеження памʼяті старих 32-бітних систем і розділивши лінійки апаратури між **`nxos64-cs`** (комутатори Cloud Scale ASIC) та **`nxos64-msll`** (Merchant+ / застарілі `-R` / 9200/9300-PX/TX платформи). Зріле керування життєвим циклом балансує між стабільними гілками Long-Term Maintenance і функціональними релізами, застосовує точкові **Software Maintenance Upgrades (SMU)** для PSIRT або дефектів без повного стрибка ОС та узгоджує прошивки ПЛІС **EPLD** із цільовою версією NX-OS.',
      keyConcepts: [
        {
          term: 'Сімейства 64-бітних образів (`nxos64-cs` проти `nxos64-msll`)',
          detail: 'У NX-OS 10.2(x)–10.4(x)+ образ **`nxos64-cs.<ver>.bin`** обслуговує платформи Cloud Scale Nexus 9300-EX/FX/FX2/FX3/GX/GX2/H і лінійні карти 9500-EX/FX/GX, тоді як **`nxos64-msll.<ver>.bin`** призначений для лінійних карт Nexus 9500 `-R`/`-R2` із глибокими буферами та старіших моделей на базі merchant silicon. Завжди перевіряйте таблицю сумісності в Release Notes перед завантаженням образу.'
        },
        {
          term: 'Software Maintenance Upgrades (SMU)',
          detail: '**SMU** — це компактний `.rpm`-патч для усунення конкретного дефекту чи вразливості PSIRT без оновлення всієї гілки NX-OS. Залежно від зачепленої підсистеми SMU активується без перезавантаження (`install activate` hot-patch) або вимагає перезавантаження процесу/комутатора (`cold` SMU), що обовʼязково перевіряється в метаданих SMU та `show install all impact`.'
        },
        {
          term: 'Узгодження прошивок EPLD і BIOS',
          detail: '**EPLD** (FPGA/CPLD) керують послідовністю живлення шасі, апаратною телеметрією, оптичними трансиверами та логікою скидання. Образи EPLD (`n9000-epld.<ver>.img`) **не** входять до основного файлу `.bin` NX-OS; оновлення NX-OS без перевірки EPLD залишає апаратні помилки невиправленими, а саме оновлення EPLD завжди є переривчастим (перезавантаження живлення шасі/модулів).'
        }
      ],
      architectureDetails: [
        {
          title: 'Стратегія рекомендованих релізів та End-of-SW-Maintenance',
          detail: 'Корпоративні ЦОД стандартизуються на рекомендованих Cisco релізах Long-Term Maintenance / MD, не ганяючись за експериментальними гілками без прямої потреби в новому обладнанні чи функціях EVPN/телеметрії. Відстежуйте дати End-of-Software-Maintenance (EoSM) і End-of-Vulnerability-Support для кожного апаратного SKU.'
        },
        {
          title: 'Керування RPM-пакетами та чистота bootflash',
          detail: 'Активні SMU та функціональні RPM відображаються у `show install active` і `show install committed`. Забутий `install commit` після активації SMU призводить до зникнення патчу під час наступного позапланового зникнення живлення, а старі `.bin`, `.rpm` та EPLD на `bootflash:` зʼїдають місце для оновлень.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: ніколи не вважайте SMU безперервним без читання Cisco SMU README та метаданих `install add`/`activate`, і ніколи не запускайте оновлення EPLD (`install epld`) у вікні з єдиним активним шляхом — оновлення EPLD перериває пересилання трафіку на час перепрограмування FPGA та перезавантаження. Спроба завантажити `nxos64-cs` на шасі `-R` (і навпаки) не пройде валідацію або заблокує завантаження.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і відновлення: до виконання `install commit` над щойно активованим SMU зберігайте попередній базовий образ і метадані RPM, щоб `install deactivate <package>` чисто прибрав проблемний патч. Для спільних вікон NX-OS + EPLD враховуйте, що NX-OS можна відкотити через `install all` або змінні boot, тоді як EPLD зазвичай зворотно сумісні в межах підтримуваного діапазону й не повинні відкочуватися без прямої вказівки TAC.'
        }
      ],
      cliTitles: [
        'Перевірка 64-бітного образу, активних SMU та версій EPLD (Simulated evidence)',
        'Етапне завантаження SMU, перевірка впливу та фіксація commit (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` підтверджує 64-бітний образ `nxos64-cs` (або `nxos64-msll` для `-R`/legacy), `show install active` та `show install committed` гарантують збереження SMU після перезавантаження, а `show version module 1 epld` показує поточні ревізії FPGA/CPLD для звірки з цільовим комплектом.',
      comparisonTable: {
        title: 'Типи артефактів ПЗ NX-OS: призначення, стійкість і профіль переривання',
        headers: ['Артефакт', 'Приклад назви', 'Типовий профіль переривання', 'Правило збереження / commit'],
        rows: [
          ['Базова 64-бітна ОС (Cloud Scale)', '`nxos64-cs.10.4.x.bin`', 'Переривчастий ребут (крім суворого ISSU)', 'Фіксується через `boot nxos` / `install all`'],
          ['Базова 64-бітна ОС (Merchant/R)', '`nxos64-msll.10.4.x.bin`', 'Переривчастий ребут (залежно від шасі/LC)', 'Фіксується через `boot nxos` / `install all`'],
          ['Патч SMU (`.rpm`)', '`nxos64-cs.<ver>.CSC*.rpm`', 'Hot-patch або ребут (залежить від SMU)', 'Потрібен `install commit` для пережиття ребуту'],
          ['Прошивка EPLD (`.img`)', '`n9000-epld.<ver>.img`', 'Завжди переривчаста (перепрошивка FPGA + ребут)', 'Апаратна памʼять зберігається між змінами ОС']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Критичний патч PSIRT SMU зникає за кілька тижнів після збою електроживлення на leaf-комутаторі Nexus 93180YC-FX3',
          causes: [
            'Інженер виконав `install add` та `install activate` під час вікна змін, але пропустив `install commit`.',
            'Незафіксовані пакети автоматично відкочуються під час наступного холодного старту.'
          ],
          resolution: [
            'Звіряйте `show install active` із `show install committed` одразу після кожної активації SMU.',
            'За потреби повторно додайте/активуйте пакет і виконайте `install commit` після успішних контрольних тестів.'
          ]
        },
        {
          symptom: 'Після оновлення до NX-OS 10.4(x) на комутаторі або новій лінійній карті зʼявляються фантомні збої телеметрії DOM SFP або вентиляторів',
          causes: [
            'Основний образ NX-OS `.bin` оновлено, проте відповідна прошивка `n9000-epld` FPGA/CPLD лишилася на старій версії.',
            'Апаратна помилка логіки виправлена лише у свіжішому релізі EPLD згідно з Release Notes.'
          ],
          resolution: [
            'Порівняйте `show version module <N> epld` із таблицею у Cisco NX-OS 10.4(x) EPLD Release Notes.',
            'Заплануйте вікно обслуговування, виведіть vPC peer із трафіку та виконайте `install epld bootflash:n9000-epld.<ver>.img module all`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між образами `nxos64-cs` та `nxos64-msll` у Cisco NX-OS 10.x?',
          a: 'B1-B2: Це 64-бітні образи NX-OS, зібрані для різних апаратних сімейств Nexus 9000. Детальніше рівня Senior: `nxos64-cs` призначений для платформ Cloud Scale ASIC (Nexus 9300-EX/FX/FX2/FX3/GX/GX2/H і лінійних карт 9500 Cloud Scale), тоді як `nxos64-msll` обслуговує моделі Merchant Silicon / глибокобуферні `-R`/`-R2` та старіші 9200/9300-PX/TX. Використання хибного сімейства не пройде перевірку сумісності.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому патч SMU може зникнути через кілька тижнів після несподіваного перезавантаження живлення, хоча він вже працював у продакшені?',
          a: 'B1-B2: Тому що `install activate` застосовує патч лише в оперативній сесії й не робить його постійним між перезавантаженнями без фіксації commit. Детальніше рівня Senior: NX-OS використовує двофазний процес RPM, де `install activate` перевіряє SMU, а `install commit` записує активацію в постійний стан завантаження. Пропуск `install commit` повертає попередній набір пакетів після ребуту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи входять оновлення EPLD до основного файлу `.bin` NX-OS і чи є вони безперервними?',
          a: 'B1-B2: Ні — прошивка EPLD постачається окремим файлом `.img`, а її оновлення завжди перериває роботу. Детальніше рівня Senior: EPLD оновлюють апаратні FPGA/CPLD, які керують живленням, скиданням і периферійними інтерфейсами. Їх потрібно звіряти за EPLD Release Notes для цільового NX-OS і встановлювати командою `install epld` у виведеному з трафіку вікні змін, оскільки модулі/шасі перезавантажуються.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли команді варто розгортати SMU замість повного оновлення мінорного релізу NX-OS?',
          a: 'B1-B2: Коли потрібно закрити одну термінову вразливість безпеки або відомий дефект без ризику повного оновлення ОС. Детальніше рівня Senior: Повне оновлення ОС потребує широкого регресійного тестування, перевірки проміжних кроків і несе ширші зміни поведінки. SMU ізолює конкретний баг/PSIRT — часто в режимі hot-patch без ребуту — зменшуючи ризик у парку без зміни перевіреної базової гілки.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця життєвого циклу образів NX-OS, SMU та EPLD',
        objectives: [
          'Зіставити апаратні PID з образами `nxos64-cs` проти `nxos64-msll`',
          'Побудувати безпечну процедуру фіксації SMU та узгодження EPLD'
        ],
        steps: [
          'Класифікуйте Nexus 93180YC-FX3, 9364C-GX і лінійні карти 9504 `-R2` за гілками образів `nxos64-cs` і `nxos64-msll`.',
          'Задокументуйте точну послідовність CLI (`install add`, `install activate`, контрольна перевірка, `install commit`) і поясніть наслідки ребуту до `install commit`.',
          'Обґрунтуйте, чому оновлення EPLD планують окремо або у виведеному з трафіку вікні, а не очікують у складі `.bin`.'
        ]
      }
    },
    {
      title: 'Cykl życia oprogramowania NX-OS, obrazy 64-bitowe (nxos64-cs vs nxos64-msll), SMU i EPLD',
      designBrief:
        'Poruszaj się sprawnie po gałęziach wydań Cisco NX-OS 10.x, dobieraj właściwy 64-bitowy obraz sprzętowy (`nxos64-cs` vs `nxos64-msll`), bezpiecznie wdrażaj celowane poprawki SMU i zarządzaj zgodnością firmware EPLD/BIOS.',
      overview:
        'Nowoczesne wydania **Cisco NX-OS 10.x** przeniosły przełączniki Nexus 9000 na zunifikowane obrazy **64-bitowe**, usuwając dawne limity pamięci 32-bitowej i dzieląc rodziny sprzętowe na **`nxos64-cs`** (układy Cloud Scale ASIC) oraz **`nxos64-msll`** (Merchant+ / starsze `-R` / platformy 9200/9300-PX/TX). Dojrzałe zarządzanie cyklem życia równoważy stabilne gałęzie Long-Term Maintenance z wydaniami funkcyjnymi, stosuje celowane **Software Maintenance Upgrades (SMU)** dla podatności PSIRT lub konkretnych błędów bez pełnego skoku OS oraz synchronizuje firmware FPGA/CPLD **EPLD** z docelowym NX-OS.',
      keyConcepts: [
        {
          term: 'Rodziny 64-bitowych obrazów (`nxos64-cs` vs `nxos64-msll`)',
          detail: 'W NX-OS 10.2(x)–10.4(x)+ obraz **`nxos64-cs.<ver>.bin`** obsługuje platformy Cloud Scale Nexus 9300-EX/FX/FX2/FX3/GX/GX2/H oraz karty liniowe 9500-EX/FX/GX, natomiast **`nxos64-msll.<ver>.bin`** przeznaczony jest dla kart liniowych Nexus 9500 `-R`/`-R2` z głębokimi buforami oraz starszych modeli merchant silicon. Zawsze weryfikuj dokładną macierz sprzętową w Release Notes przed wgraniem obrazu.'
        },
        {
          term: 'Software Maintenance Upgrades (SMU)',
          detail: '**SMU** to lekka łatka `.rpm` usuwająca pojedynczy defekt lub podatność PSIRT bez aktualizacji całej gałęzi NX-OS. Zależnie od objętego podsystemu SMU może aktywować się bezprzerwowo (`install activate` hot-patch) albo wymagać restartu procesu/przełącznika (`cold` SMU), co należy zweryfikować w metadanych SMU i `show install all impact` przed planowaniem okna.'
        },
        {
          term: 'Zgodność firmware EPLD i BIOS',
          detail: 'Układy **EPLD** (FPGA/CPLD) sterują sekwencją zasilania obudowy, telemetrią sprzętową, transceiverami optycznymi oraz logiką resetu. Obrazy EPLD (`n9000-epld.<ver>.img`) **nie** są zawarte w głównym pliku `.bin` NX-OS; aktualizacja NX-OS bez sprawdzenia EPLD pozostawia błędy sprzętowe nienaprawione, a sama aktualizacja EPLD zawsze powoduje przerwę w pracy (cykl zasilania modułów/obudowy).'
        }
      ],
      architectureDetails: [
        {
          title: 'Strategia rekomendowanych wydań i End-of-SW-Maintenance',
          detail: 'Korporacyjne centra danych standaryzują się na rekomendowanych wydaniach Long-Term Maintenance / MD zamiast podążania za najnowszymi gałęziami funkcyjnymi bez wyraźnej potrzeby sprzętowej lub EVPN/telemetrii. Śledź daty End-of-Software-Maintenance (EoSM) i End-of-Vulnerability-Support dla każdego PID sprzętu.'
        },
        {
          title: 'Zarządzanie pakietami RPM i higiena bootflash',
          detail: 'Aktywne SMU oraz pakiety funkcyjne RPM widnieją w `show install active` i `show install committed`. Pominięcie `install commit` po aktywacji SMU powoduje zniknięcie łatki przy kolejnym nieplanowanym zaniku zasilania, a zalegające stare pliki `.bin`, `.rpm` i EPLD na `bootflash:` zabierają przestrzeń na kolejne aktualizacje.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: nigdy nie zakładaj, że SMU jest bezprzerwowe bez przeczytania dokumentu Cisco SMU README i metadanych `install add`/`activate`, oraz nigdy nie uruchamiaj aktualizacji EPLD (`install epld`) w oknie z pojedynczą aktywną ścieżką — aktualizacja EPLD przerywa przekazywanie ruchu na czas przeprogramowania FPGA i restartu. Próba wgrania `nxos64-cs` na obudowę `-R` (lub odwrotnie) zakończy się błędem walidacji albo niepowodzeniem startu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i odzyskiwanie: przed zatwierdzeniem nowo aktywowanego SMU (`install commit`) zachowaj poprzedni obraz bazowy i metadane RPM, aby `install deactivate <package>` czysto cofnęło problematyczną łatkę. W oknach łączących NX-OS + EPLD pamiętaj, że NX-OS można wycofać przez `install all` lub zmienne boot, natomiast EPLD są z reguły wstecznie kompatybilne w obsługiwanych zakresach i nie należy ich cofać bez wyraźnego zalecenia TAC.'
        }
      ],
      cliTitles: [
        'Inspekcja obrazu 64-bitowego, aktywnych SMU i wersji EPLD (Simulated evidence)',
        'Wgranie SMU, kontrola wpływu i sekwencja commit (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` potwierdza 64-bitowy obraz `nxos64-cs` (lub `nxos64-msll` dla `-R`/legacy), `show install active` i `show install committed` potwierdzają trwałość SMU po restarcie, a `show version module 1 epld` wyświetla bieżące rewizje FPGA/CPLD gotowe do porównania z docelowym wydaniem.',
      comparisonTable: {
        title: 'Typy artefaktów oprogramowania NX-OS: zakres, trwałość i profil przerwy',
        headers: ['Artefakt', 'Przykład nazwy', 'Typowy profil przerwy', 'Reguła trwałości / commit'],
        rows: [
          ['Bazowy 64-bit OS (Cloud Scale)', '`nxos64-cs.10.4.x.bin`', 'Przerwowy restart (poza ścisłym ISSU)', 'Utrwalany przez `boot nxos` / `install all`'],
          ['Bazowy 64-bit OS (Merchant/R)', '`nxos64-msll.10.4.x.bin`', 'Przerwowy restart (zależny od obudowy/LC)', 'Utrwalany przez `boot nxos` / `install all`'],
          ['Łatka SMU (`.rpm`)', '`nxos64-cs.<ver>.CSC*.rpm`', 'Hot-patch lub restart (zależnie od SMU)', 'Wymaga `install commit`, by przetrwać restart'],
          ['Firmware EPLD (`.img`)', '`n9000-epld.<ver>.img`', 'Zawsze przerwowy (programowanie FPGA + restart)', 'Pamięć sprzętowa trwała między zmianami OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Krytyczna łatka bezpieczeństwa SMU znika kilka tygodni później po zaniku zasilania na przełączniku leaf Nexus 93180YC-FX3',
          causes: [
            'Inżynier wykonał `install add` i `install activate` w oknie zmian, ale pominął `install commit`.',
            'Niezatwierdzone pakiety są automatycznie wycofywane przy kolejnym zimnym starcie.'
          ],
          resolution: [
            'Porównuj `show install active` z `show install committed` natychmiast po każdej aktywacji SMU.',
            'W razie potrzeby ponownie dodaj/aktywuj pakiet i wykonaj `install commit` po przejściu testów walidacyjnych.'
          ]
        },
        {
          symptom: 'Świeżo wymieniona karta liniowa lub przełącznik po aktualizacji do NX-OS 10.4(x) zgłasza błędne odczyty telemetrii DOM SFP lub wentylatorów',
          causes: [
            'Główny plik `.bin` NX-OS został zaktualizowany, lecz dopasowane firmware `n9000-epld` FPGA/CPLD pozostało na starszej wersji.',
            'Błąd logiki sprzętowej naprawiony dopiero w nowszej wersji EPLD zgodnie z Release Notes.'
          ],
          resolution: [
            'Porównaj `show version module <N> epld` z tabelą w Cisco NX-OS 10.4(x) EPLD Release Notes.',
            'Zaplanuj okno serwisowe, odciąż peer vPC z ruchu i uruchom `install epld bootflash:n9000-epld.<ver>.img module all`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między obrazami `nxos64-cs` a `nxos64-msll` w Cisco NX-OS 10.x?',
          a: 'B1-B2: Są to 64-bitowe obrazy NX-OS zbudowane dla różnych rodzin sprzętowych Nexus 9000. Szczegóły poziomu Senior: `nxos64-cs` obsługuje platformy Cloud Scale ASIC (Nexus 9300-EX/FX/FX2/FX3/GX/GX2/H oraz karty liniowe 9500 Cloud Scale), natomiast `nxos64-msll` jest przeznaczony dla modeli Merchant Silicon / głębokobuforowych `-R`/`-R2` i starszych 9200/9300-PX/TX. Użycie niewłaściwej rodziny nie przejdzie testu zgodności.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego łatka SMU potrafi zniknąć kilka tygodni po nieplanowanym zaniku zasilania, mimo że działała już na produkcji?',
          a: 'B1-B2: Ponieważ `install activate` wdraża łatkę tylko w bieżącej sesji i nie utrwala jej po restarcie bez zatwierdzenia commit. Szczegóły poziomu Senior: NX-OS stosuje dwufazowy model RPM, w którym `install activate` uruchamia SMU testowo, a `install commit` zapisuje aktywację w trwałym stanie rozruchowym. Pominięcie `install commit` powoduje powrót do poprzedniego zestawu pakietów przy kolejnym starcie.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy aktualizacje EPLD są zawarte wewnątrz głównego pliku `.bin` NX-OS i czy przebiegają bezprzerwowo?',
          a: 'B1-B2: Nie — firmware EPLD znajduje się w osobnym pliku `.img`, a jego instalacja zawsze powoduje przerwę w pracy. Szczegóły poziomu Senior: EPLD aktualizują sprzętowe układy FPGA/CPLD sterujące zasilaniem, resetem i magistralami peryferyjnymi. Trzeba je weryfikować z tabelą EPLD Release Notes docelowego NX-OS i instalować komendą `install epld` w oknie z odciążonym ruchem, ponieważ moduły/obudowa wykonują restart zasilania.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy zespół inżynierski powinien wdrożyć SMU zamiast pełnej aktualizacji wydania NX-OS?',
          a: 'B1-B2: Gdy trzeba szybko usunąć pojedynczą krytyczną podatność bezpieczeństwa lub znany defekt bez przejmowania ryzyka pełnej zmiany wersji OS. Szczegóły poziomu Senior: Pełna aktualizacja OS wymaga szeroko zakrojonych testów regresyjnych, sprawdzenia ścieżek pośrednich i niesie szersze zmiany zachowania. SMU izoluje konkretny błąd/PSIRT — często jako hot-patch bez restartu — redukując ryzyko we flocie przy zachowaniu sprawdzonej gałęzi bazowej.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Macierz cyklu życia obrazów NX-OS, SMU i EPLD',
        objectives: [
          'Przypisać sprzętowe PID do obrazów `nxos64-cs` vs `nxos64-msll`',
          'Opracować bezpieczną procedurę zatwierdzania SMU i uzgadniania EPLD'
        ],
        steps: [
          'Sklasyfikuj Nexus 93180YC-FX3, 9364C-GX i karty liniowe 9504 `-R2` do właściwych ścieżek obrazów `nxos64-cs` i `nxos64-msll`.',
          'Udokumentuj dokładną sekwencję CLI (`install add`, `install activate`, bramka weryfikacji, `install commit`) i wyjaśnij skutek restartu przed `install commit`.',
          'Wyjaśnij, dlaczego aktualizacje EPLD planuje się osobno lub w odciążonym oknie serwisowym zamiast zakładać, że mieszczą się w `.bin`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. nx5d2a-ops-upgrade-planning
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-upgrade-planning',
    {
      title: 'Планування оновлень NX-OS та передзмінна валідація',
      designBrief:
        'Складіть безсюрпризний ранбук оновлення NX-OS: перевірка вільного місця bootflash, контроль контрольних сум SHA-512/MD5, `show incompatibility nxos`, `show install all impact` та підготовка відкату до початку вікна.',
      overview:
        'Оновлення промислових комутаторів Nexus 9000 значно частіше зриваються через пропущену передзмінну перевірку, ніж через сам процес перезавантаження. Дисциплінований **план оновлення NX-OS** перевіряє шляхи переходу в Release Notes (включно з обовʼязковими проміжними версіями), завантажує образ `.bin` із достатнім запасом місця на `bootflash:`, доводить цілісність файлу через **SHA-512/MD5** і завчасно запускає **`show incompatibility nxos`** та **`show install all impact`**, щоб виявити несумісності конфігурації й вимоги перезавантаження до виведення трафіку.',
      keyConcepts: [
        {
          term: 'Місце на Bootflash та перевірка цілісності (`dir bootflash:`, SHA-512 / MD5)',
          detail: 'Завантаження 2+ ГБ 64-бітного образу NX-OS разом із місцем під розпакування, логи, checkpoint та архіви `show tech-support` зривається, якщо `bootflash:` забитий старими образами й core-дампами. Залишайте достатній запас (зазвичай >=2x розміру образу плюс техпідтримка) і звіряйте `show file bootflash:<image> sha512sum` / `md5sum` із хешем Cisco перед плануванням вікна.'
        },
        {
          term: 'Сумісність функцій і конфігурації (`show incompatibility nxos`)',
          detail: '`show incompatibility nxos bootflash:<image>` сканує робочу конфігурацію щодо бази сумісності цільового релізу, виявляючи застарілі команди, непідтримувані комбінації трансиверів/функцій або обовʼязкові правки синтаксису до початку робіт.'
        },
        {
          term: 'Симуляція впливу та шлях оновлення (`show install all impact`)',
          detail: '`show install all impact nxos bootflash:<image>` виконує сухий прогін інсталятора без зміни робочого стану. Команда показує, чи буде оновлення `disruptive` чи `non-disruptive`, виводить поточні й цільові версії модулів, перевірки BIOS/bootflash і пропущені проміжні кроки.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця шляхів у Release Notes та проміжні переходи',
          detail: 'Великі стрибки версій (наприклад, із 32-бітної 9.3(x) на 64-бітну 10.4(x)) часто потребують проміжного релізу (наприклад, 10.2(x) чи 10.3(x)) для коректної конвертації бінарних баз даних, змінних boot і розмітки файлової системи. Ніколи не вгадуйте шлях переходу — звіряйте точний рядок у Cisco Nexus 9000 Upgrade Guide.'
        },
        {
          title: 'Збереження конфігурації та артефактів перед зміною',
          detail: 'Перед виконанням `install all` збережіть `copy running-config startup-config`, створіть локальний `checkpoint pre-upgrade`, скопіюйте `startup-config` та `show tech-support` на зовнішній сервер через SCP/SFTP та перевірте доступ до консольного сервера OOB (`terminal server`) на випадок проблем із `mgmt0` після перезавантаження.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: ніколи не запускайте `install all`, якщо `show file sha512sum` / `md5sum` не збігається з офіційним хешем Cisco, якщо `show incompatibility nxos` виявляє активні конфлікти конфігурації або якщо на `bootflash:` обмаль місця — вичерпання `bootflash:` під час розпакування чи старт пошкодженого файлу може викинути комутатор у запрошення `loader>`. Також заздалегідь перевірте доступність послідовної консолі OOB.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і повернення: тримайте попередній перевірений `.bin` образ NX-OS на `bootflash:` протягом усього вікна разом із зовнішньою резервною копією конфігурації та `checkpoint pre-upgrade`. Якщо післязмінна перевірка на першому peer не пройдена, залиште трафік на недоторканому peer, перевірте `show install all status` і виконайте відкат через `install all nxos bootflash:<old-image>` (після `show incompatibility-all`) або відновіть змінні завантаження в межах резервного вікна.'
        }
      ],
      cliTitles: [
        'Передзмінна перевірка памʼяті, контрольних сум і сумісності (Simulated evidence)',
        'Збереження конфігурації, checkpoint і контрольний запуск оновлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `dir bootflash:` підтверджує достатній запас місця зі збереженим попереднім `.bin`, `sha512sum`/`md5sum` збігається з контрольним значенням Cisco, `show incompatibility nxos` показує нуль конфліктів конфігурації, а `show install all impact` виводить точну матрицю модулів (`disruptive` або `non-disruptive`) до старту робіт.',
      comparisonTable: {
        title: 'Команди передзмінної перевірки NX-OS та запобігання відмовам',
        headers: ['Етап валідації', 'Команда', 'Що виявляє', 'Дія при помилці'],
        rows: [
          ['Аудит вільного місця', '`dir bootflash:`', 'Брак місця для розпакування та логів', 'Видалити старі core/PCAP/давні образи (лишити N-1)'],
          ['Контроль хешу', '`show file ... sha512sum` / `md5sum`', 'Обрив SCP-передачі або битий бінарник', 'Видалити файл і перезавантажити з перевіреного джерела'],
          ['Сумісність конфігурації', '`show incompatibility nxos ...`', 'Застарілий CLI або конфліктний синтаксис', 'Виправити конфігурацію до відкриття вікна'],
          ['Сухий прогін інсталятора', '`show install all impact ...`', 'Неочікуваний ребут або пропущений проміжний крок', 'Скоригувати вікно/дренаж або додати проміжний реліз']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show install all impact` перериває перевірку з помилкою несумісності або браку місця за 48 годин до вікна змін',
          causes: [
            'Застарілий 32-бітний або знятий з підтримки синтаксис у `running-config` конфліктує з цільовим 64-бітним образом NX-OS.',
            'Старі архіви `show tech-support`, захоплення пакетів або кілька зайвих `.bin` займають місце на `bootflash:`.'
          ],
          resolution: [
            'Запустіть `show incompatibility nxos bootflash:<target.bin>`, щоб отримати точний перелік проблемних рядків і виправити їх до вікна.',
            'Очистіть застарілі `.tar.gz`/`.pcap`/старіші `.bin`, обовʼязково залишивши поточний активний N-1 образ для відкату.'
          ]
        },
        {
          symptom: 'Комутатор падає в запрошення `loader>` під час планового перезавантаження `install all` замість старту нового образу NX-OS',
          causes: [
            'Пошкоджений при передачі образ, бо перевірку SHA-512/MD5 пропустили перед інсталяцією.',
            'Змінна `boot nxos` вказує на неправильну назву або видалений файл.'
          ],
          resolution: [
            'Підключіться через консоль OOB, виконайте `dir bootflash:` з `loader>` та завантажте збережений образ N-1 (`boot nxos64-cs.<old>.bin`).',
            'Після старту NX-OS перевірте змінні `boot nxos`, видаліть битий цільовий файл, завантажте його знову та звірте `sha512sum`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому запуск `show install all impact` за кілька днів до вікна змін є обовʼязковим, навіть якщо ви вже прочитали Release Notes?',
          a: 'B1-B2: Команда тестує конкретний цільовий образ проти живої конфігурації, модулів і bootflash саме цього комутатора без жодних змін. Детальніше рівня Senior: Release Notes описують загальні матриці, а `show install all impact` перевіряє фактичне апаратне шасі, активні функції, залежності BIOS/EPLD і вільне місце — заздалегідь показуючи приховані прапорці `Upgrade will be disruptive` або конфлікти конфігурації.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо перевіряти `sha512sum` або `md5sum` уже на `bootflash:`, замість довіряти успішному завершенню SCP?',
          a: 'B1-B2: Мережевий збій або обрив копіювання можуть залишити на флеші битий образ, який не завантажиться під час ребуту. Детальніше рівня Senior: Звірка `show file bootflash:<img.bin> sha512sum` із контрольним значенням Cisco доводить побітову цілісність уже на носії комутатора до початку вікна, рятуючи від аварійного відновлення через `loader>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке призначення збереження попереднього `.bin` образу N-1 на `bootflash:` під час оновлення?',
          a: 'B1-B2: Він дає миттєвий локальний образ для відновлення, якщо новий реліз не пройде перевірки або не завантажиться. Детальніше рівня Senior: Якщо оновлений комутатор потрапляє в `loader>` чи виявляє критичні дефекти пересилання/протоколів, наявність перевіреного N-1 `.bin` на `bootflash:` дозволяє негайно завантажити чи перевстановити його без очікування повільного пересилання через TFTP/SCP під час простою.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається при спробі перестрибнути напряму через непідтримуваний багатоверсійний розрив NX-OS?',
          a: 'B1-B2: Інсталятор може заблокувати оновлення або виникнуть збої конвертації конфігурації та баз даних після перезавантаження. Детальніше рівня Senior: Переходи на кшталт 32-бітної 9.3(x) до 64-бітної 10.4(x) часто вимагають проміжного релізу NX-OS для міграції постійних баз даних (PSS), змінних завантаження та застарілого синтаксису CLI. Пропуск обовʼязкових проміжних кроків порушує гарантії оновлення.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Контрольна точка готовності до оновлення NX-OS',
        objectives: [
          'Провалідувати цільовий 64-бітний образ NX-OS без перезавантаження комутатора',
          'Сформувати чек-лист артефактів Go/No-Go'
        ],
        steps: [
          'Розрахуйте необхідне вільне місце на `bootflash:` для збереження образу N-1 + завантаження образу N + архіву `show tech-support`.',
          'Складіть точний блок команд перед зміною (`sha512sum`, `show incompatibility nxos`, `show install all impact`, `checkpoint`, `copy run start`).',
          'Опишіть план відновлення через консоль OOB на випадок, якщо комутатор не повернеться в SSH після перезавантаження.'
        ]
      }
    },
    {
      title: 'Planowanie aktualizacji NX-OS i walidacja przedzmianowa',
      designBrief:
        'Zaprojektuj bezawaryjny runbook aktualizacji NX-OS obejmujący kontrolę pojemności bootflash, weryfikację sum SHA-512/MD5, `show incompatibility nxos`, `show install all impact` oraz przygotowanie wycofania przed oknem.',
      overview:
        'Produkcyjne aktualizacje Nexus 9000 znacznie częściej zawodzą z powodu pominiętej walidacji przedzmianowej niż samego restartu. Zdyscyplinowany **plan aktualizacji NX-OS** weryfikuje ścieżki przejścia w Release Notes (w tym obowiązkowe wersje pośrednie), wgrywa obraz `.bin` z dużym zapasem miejsca na `bootflash:`, potwierdza integralność pliku przez **SHA-512/MD5** oraz wyprzedzająco uruchamia **`show incompatibility nxos`** i **`show install all impact`**, ujawniając niezgodności konfiguracji i wymogi restartu przed odciążeniem ruchu.',
      keyConcepts: [
        {
          term: 'Pojemność Bootflash i weryfikacja integralności (`dir bootflash:`, SHA-512 / MD5)',
          detail: 'Wgranie 2+ GB 64-bitowego obrazu NX-OS wraz z przestrzenią na rozpakowanie, logi, checkpointy i archiwa `show tech-support` zawodzi, gdy `bootflash:` jest zapchany starymi obrazami i zrzutami core. Zawsze zachowaj zapas (typowo >=2x rozmiar obrazu plus pakiety diagnostyczne) i zweryfikuj `show file bootflash:<image> sha512sum` / `md5sum` z sumą Cisco przed planowaniem okna.'
        },
        {
          term: 'Zgodność funkcji i konfiguracji (`show incompatibility nxos`)',
          detail: '`show incompatibility nxos bootflash:<image>` skanuje bieżącą konfigurację względem bazy zgodności docelowego wydania, wskazując przestarzałe komendy, nieobsługiwane kombinacje transceiverów/funkcji lub obowiązkowe zmiany składni przed wdrożeniem.'
        },
        {
          term: 'Symulacja wpływu i ścieżka przejścia (`show install all impact`)',
          detail: '`show install all impact nxos bootflash:<image>` wykonuje próbę generalną instalatora bez ingerencji w ruch. Raportuje, czy aktualizacja będzie `disruptive` czy `non-disruptive`, zestawia obecne i docelowe wersje modułów, sprawdza BIOS/bootflash oraz wykrywa brakujące skoki pośrednie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz aktualizacji z Release Notes i skoki pośrednie',
          detail: 'Duże przeskoki wersji (na przykład z 32-bitowego 9.3(x) na 64-bitowe 10.4(x)) często wymagają wydania pośredniego (takiego jak 10.2(x) lub 10.3(x)) do poprawnej konwersji binarnych baz danych, zmiennych rozruchowych i układu plików. Nigdy nie zgaduj ścieżki aktualizacji — sprawdź dokładny wiersz w Cisco Nexus 9000 Upgrade Guide.'
        },
        {
          title: 'Zabezpieczenie artefaktów i konfiguracji przed zmianą',
          detail: 'Przed wykonaniem `install all` zapisz `copy running-config startup-config`, utwórz lokalny `checkpoint pre-upgrade`, skopiuj `startup-config` oraz `show tech-support` poza przełącznik przez SCP/SFTP i zweryfikuj dostępność konsoli szeregowej OOB (`terminal server`) na wypadek problemów z `mgmt0` po restarcie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: nigdy nie uruchamiaj `install all`, jeśli `show file sha512sum` / `md5sum` nie zgadza się z oficjalnym skrótem Cisco, jeśli `show incompatibility nxos` zgłasza aktywne konflikty konfiguracji lub gdy na `bootflash:` brakuje bezpiecznego zapasu miejsca — wyczerpanie `bootflash:` w trakcie rozpakowywania albo rozruch uszkodzonego pliku może zatrzymać przełącznik w trybie `loader>`. Zweryfikuj też wcześniej łączność konsoli OOB.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i powrót: utrzymuj poprzedni sprawdzony obraz `.bin` NX-OS na `bootflash:` przez całe okno wraz z zewnętrzną kopią konfiguracji i `checkpoint pre-upgrade`. Jeśli walidacja po aktualizacji na pierwszym peerze zawiedzie, utrzymaj ruch na nietkniętym peerze, sprawdź `show install all status` i wycofaj wersję przez `install all nxos bootflash:<old-image>` (po `show incompatibility-all`) lub przywróć zmienne rozruchowe w zarezerwowanym oknie wycofania.'
        }
      ],
      cliTitles: [
        'Walidacja pamięci, sum kontrolnych i zgodności przed oknem (Simulated evidence)',
        'Zapis konfiguracji, checkpoint i bramka uruchomienia aktualizacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `dir bootflash:` potwierdza duży zapas miejsca z zachowanym poprzednim `.bin`, `sha512sum`/`md5sum` zgadza się ze skrótem opublikowanym przez Cisco, `show incompatibility nxos` zgłasza zero niezgodnych wpisów konfiguracji, a `show install all impact` wyświetla dokładną tabelę aktualizacji modułów (`disruptive` vs `non-disruptive`) przed wykonaniem zmian.',
      comparisonTable: {
        title: 'Komendy walidacji przedaktualizacyjnej NX-OS i zapobieganie awariom',
        headers: ['Etap walidacji', 'Komenda', 'Co wykrywa', 'Działanie przy błędzie'],
        rows: [
          ['Audyt wolnego miejsca', '`dir bootflash:`', 'Brak przestrzeni na rozpakowanie i logi', 'Usuń stare core/PCAP/archiwalne obrazy (zostaw N-1)'],
          ['Integralność sumy', '`show file ... sha512sum` / `md5sum`', 'Przerwany transfer SCP lub uszkodzony plik', 'Skasuj obraz i skopiuj ponownie z pewnego repozytorium'],
          ['Zgodność konfiguracji', '`show incompatibility nxos ...`', 'Przestarzałe CLI lub nieobsługiwana składnia', 'Popraw konfigurację przed otwarciem okna'],
          ['Próbny test instalatora', '`show install all impact ...`', 'Niespodziewany restart lub brakujący skok pośredni', 'Dostosuj okno/drenaż lub wgraj wydanie pośrednie']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show install all impact` przerywa test z komunikatem o niezgodności lub braku miejsca na 48 godzin przed oknem zmian',
          causes: [
            'Starsza 32-bitowa lub wycofana składnia CLI w `running-config` koliduje z docelowym 64-bitowym obrazem NX-OS.',
            'Stare archiwa `show tech-support`, zrzuty pakietów lub nadmiarowe pliki `.bin` zajmują `bootflash:`.'
          ],
          resolution: [
            'Uruchom `show incompatibility nxos bootflash:<target.bin>`, aby wypisać dokładne kolidujące linie i poprawić je przed oknem.',
            'Usuń zbędne `.tar.gz`/`.pcap`/stare `.bin`, zachowując jednak bieżący obraz N-1 na potrzeby ewentualnego wycofania.'
          ]
        },
        {
          symptom: 'Przełącznik zatrzymuje się w trybie `loader>` podczas planowego restartu `install all` zamiast uruchomić nowy obraz NX-OS',
          causes: [
            'Uszkodzony transfer pliku, ponieważ pominięto weryfikację SHA-512/MD5 przed instalacją.',
            'Zmienna `boot nxos` wskazuje błędną nazwę pliku lub usunięty obraz.'
          ],
          resolution: [
            'Połącz się przez konsolę OOB, wpisz `dir bootflash:` w `loader>` i uruchom zachowany obraz N-1 (`boot nxos64-cs.<old>.bin`).',
            'Po starcie NX-OS zweryfikuj zmienne `boot nxos`, usuń uszkodzony plik docelowy, prześlij go ponownie i sprawdź `sha512sum`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego uruchomienie `show install all impact` na kilka dni przed oknem serwisowym jest kluczowe, nawet jeśli przeczytałeś już Release Notes?',
          a: 'B1-B2: Sprawdza dokładnie docelowy obraz na żywej konfiguracji, modułach i pamięci bootflash tego konkretnego przełącznika bez wprowadzania zmian. Szczegóły poziomu Senior: Release Notes opisują ogólne matryce, natomiast `show install all impact` bada rzeczywistą obudowę, aktywne funkcje, zależności BIOS/EPLD oraz wolną pamięć — wykrywając nieoczekiwane flagi `Upgrade will be disruptive` lub niezgodności CLI zanim otworzy się okno zmian.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego należy weryfikować `sha512sum` lub `md5sum` już na `bootflash:`, zamiast ufać że kopiowanie SCP zakończyło się poprawnie?',
          a: 'B1-B2: Błąd sieci lub przerwane kopiowanie może pozostawić na pamięci flash uszkodzony obraz, który nie wystartuje przy restarcie. Szczegóły poziomu Senior: Porównanie `show file bootflash:<img.bin> sha512sum` z oficjalnym skrótem Cisco potwierdza bitową integralność już po zapisie na docelowym nośniku i przed oknem prac — chroniąc przed ratunkowym odzyskiwaniem z `loader>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest cel pozostawienia poprzedniego obrazu `.bin` N-1 na `bootflash:` w trakcie aktualizacji?',
          a: 'B1-B2: Zapewnia natychmiastowy lokalny obraz ratunkowy, jeśli nowe wydanie zawiedzie testy lub nie wystartuje. Szczegóły poziomu Senior: Gdy zaktualizowany przełącznik trafi do `loader>` albo ujawni krytyczne błędy przekazywania/protokołów, obecność zweryfikowanego `.bin` N-1 na `bootflash:` pozwala natychmiast go uruchomić lub przeinstalować bez czekania na powolne transfery TFTP/SCP w czasie awarii.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie przy próbie bezpośredniego przeskoku przez nieobsługiwaną lukę wielu wydań NX-OS?',
          a: 'B1-B2: Instalator może odrzucić aktualizację albo po restarcie dojdzie do błędów konwersji konfiguracji i baz danych. Szczegóły poziomu Senior: Migracje takie jak 32-bitowy 9.3(x) do 64-bitowego 10.4(x) często wymuszają wydanie pośrednie NX-OS w celu bezpiecznej konwersji trwałych baz danych (PSS), zmiennych rozruchowych oraz wycofanej składni CLI. Pominięcie wymaganego skoku pośredniego łamie wsparcie ścieżki aktualizacji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Bramka gotowości przedaktualizacyjnej NX-OS',
        objectives: [
          'Zwalidować docelowy 64-bitowy obraz NX-OS kompleksowo bez restartowania przełącznika',
          'Zbudować listę kontrolną artefaktów Go/No-Go'
        ],
        steps: [
          'Oblicz wymagane wolne miejsce na `bootflash:` dla zachowania obrazu N-1 + wgrania obrazu N + archiwum `show tech-support`.',
          'Przygotuj dokładny blok komend przedzmianowych (`sha512sum`, `show incompatibility nxos`, `show install all impact`, `checkpoint`, `copy run start`).',
          'Opisz plan odzyskiwania przez konsolę OOB na wypadek, gdyby przełącznik nie odzyskał łączności SSH po restarcie.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. nx5d2a-ops-issu-eligibility
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-issu-eligibility',
    {
      title: 'Умови придатності, передумови та обмеження ISSU на Nexus 9000',
      designBrief:
        'Чесно оцінюйте придатність In-Service Software Upgrade (ISSU) на Cisco Nexus 9000 — розрізняючи типовий переривчастий `install all`, Enhanced ISSU (LXC) і Dual-Supervisor SSO та дотримуючись обмежень релізів, функцій і переходів.',
      overview:
        'Небезпечною помилкою в експлуатації ЦОД є припущення, ніби **ISSU (In-Service Software Upgrade)** доступний скрізь і завжди безперервний на комутаторах Nexus 9000. Насправді **стандартний `install all` на односупервізорних Nexus 9300 за замовчуванням виконує переривчасте перезавантаження**, тоді як **Enhanced ISSU** (швидке перезавантаження LXC-контейнера) та **Dual-Supervisor Nexus 9500 SSO ISSU** працюють лише для обмежених моделей, вузьких матриць переходів версій і сумісних наборів функцій — причому багато протоколів, оновлення EPLD і великі стрибки версій примусово перемикають процес у переривчастий режим.',
      keyConcepts: [
        {
          term: 'Переривчастий `install all` за замовчуванням проти Enhanced ISSU та Dual-Sup ISSU',
          detail: 'На фіксованих Nexus 9300 команда `install all` робить **переривчасте перезавантаження**, доки конкретний SKU, пара вихідної/цільової версій NX-OS і активні функції не підтримують **Enhanced ISSU** (`install all ... non-disruptive`), який тимчасово заморожує ASIC data plane на час перезапуску NX-OS у Linux-контейнері. Модульні Nexus 9500 потребують **двох супервізорів** у режимі `HA standby` — і теж лише за підтримуваним шляхом.'
        },
        {
          term: 'Суворі обмеження за функціями, топологією та проміжними кроками',
          detail: 'Сумісність ISSU крихка: окремі функції (специфічний multicast, масштаби EVPN/VXLAN, режими SPAN/телеметрії, не-ISSU RPM/SMU), невідповідність **EPLD**, зміни топології STP або пропуск проміжного релізу блокують ISSU. Ба більше, Enhanced ISSU передбачає коротку заморозку control plane, під час якої мають втриматися таймери Graceful Restart BGP/LACP/BFD.'
        },
        {
          term: 'Чесне читання `show install all impact`',
          detail: 'Не покладайтеся на здогадки — завжди перевіряйте рядок `Upgrade will be disruptive` проти `Upgrade will be non-disruptive` та поле `Reason` у `show install all impact nxos bootflash:<img.bin>`. Якщо NX-OS попереджає про переривання (наприклад, через оновлення BIOS, непідтримувану функцію чи крок версій), плануйте повноцінне виведення трафіку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Почергове оновлення vPC peer проти компромісу ISSU',
          detail: 'Оскільки сервери та аплінки у правильно спроєктованій фабриці **vPC** або **Clos** підключені до двох незалежних комутаторів, виведення з трафіку й стандартне переривчасте `install all` (через GIR/BGP drain) по одному комутатору часто **безпечніше й передбачуваніше**, ніж покладання на Enhanced ISSU під живим навантаженням — особливо при міжрелізних стрибках або оновленнях BIOS/EPLD.'
        },
        {
          title: 'Таймери утримання control plane та взаємодія з LACP/BFD',
          detail: 'Навіть коли Enhanced ISSU чи Dual-Sup ISSU підтримується, це **не** абсолютний імунітет від втрат пакетів: поки control plane перезапускається чи перемикається, ASIC пересилає пакети за замороженими таблицями FIB/MAC, а сусіди мають витримати Graceful Restart / повільні таймери LACP без розриву суміжності.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: ISSU **не** підтримується універсально на всіх платформах, релізах чи профілях функцій Nexus 9000, а Enhanced ISSU **не** гарантує нульової втрати пакетів у разі вичерпання таймерів control plane або змін топології під час заморозки. Ніколи не плануйте оновлення без виведення трафіку в робочі години лише з припущення про безперервність ISSU без підтвердження `non-disruptive` у `show install all impact` і звірки з офіційною матрицею підтримки Cisco ISSU.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і відновлення: навіть якщо ISSU дозволений, спершу виведіть або ізолюйте критичні одноплечові навантаження і виконуйте оновлення на **одному vPC/Clos peer за раз**, щоб другий peer утримував продакшн. Тримайте `checkpoint pre-issu` і N-1 `.bin` на `bootflash:`; якщо ISSU переривається або погіршує пересилання, залиште комутатор ізольованим/виведеним та встановіть або завантажте N-1 образ.'
        }
      ],
      cliTitles: [
        'Перевірка впливу та придатності до безперервного ISSU (Simulated evidence)',
        'Контрольний вибір між переривчастим і безперервним оновленням та Graceful Restart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact ... non-disruptive` чітко показує або придатність `non-disruptive` (разом із пройденим `show spanning-tree issu-impact`), або конкретний `disruptive` блокер (оновлення BIOS, непідтримувана функція чи несумісний перехід версій), виключаючи хибні припущення до початку вікна.',
      comparisonTable: {
        title: 'Режими оновлення Nexus 9000: вимоги, поведінка та операційна реальність',
        headers: ['Режим', 'Охоплення платформ', 'Поведінка data plane', 'Типові причини блокування'],
        rows: [
          ['Стандартний `install all` (типовий)', 'Усі Nexus 9300/9500', 'Повний ребут ОС (переривчастий на 1-sup)', 'Відсутні — потрібен попередній дренаж peer'],
          ['Enhanced ISSU (LXC)', 'Обрані Nexus 9300-EX/FX/FX2/FX3/GX', 'Коротка пауза CP; ASIC пересилає далі', 'Великі стрибки, BIOS/EPLD, несумісні функції'],
          ['Dual-Sup SSO ISSU', 'Nexus 9500 із 2 супервізорами', 'Перемикання активного супервізора на standby', '1 супервізор, standby не в `ha-standby`, шлях ОС'],
          ['Почерговий дренаж peer-by-peer', 'Резервні пари vPC / Clos', 'Трафік переведено на сусіда перед ребутом', 'Одноплечові порти orphan без дублювання']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Запланований `install all ... non-disruptive` миттєво зупиняється на передперевірці з помилкою `Non-disruptive upgrade not supported`',
          causes: [
            'Перехід між вихідною та цільовою версією NX-OS перетинає межу мажорного релізу або містить обовʼязкове оновлення BIOS.',
            'Активна функція, нестабільний стан STP (`show spanning-tree issu-impact`) або швидкі таймери LACP порушують передумови ISSU.'
          ],
          resolution: [
            'Прочитайте точну причину блокування у виводі `show install all impact ... non-disruptive` і `show spanning-tree issu-impact`.',
            'Переключіться на контрольоване вікно з почерговим дренажем vPC peer і стандартним `install all` замість форсування непідтримуваного ISSU.'
          ]
        },
        {
          symptom: 'Підключені сервери короткочасно флапають LACP port-channel під час дозволеного Enhanced ISSU',
          causes: [
            'Мережеві карти серверів використовують швидкі таймери LACP (**fast rate 1s**), які спливають, поки control plane Nexus заморожений на час перезапуску LXC-контейнера.',
            'Сусіди BGP/OSPF не мають увімкненого Graceful Restart, що спричиняє коротке відкликання маршрутів.'
          ],
          resolution: [
            'Перевірте `show lacp interface` і налаштування бондингу серверів (`lacp rate normal` / 30с slow PDU) перед будь-якими наступними спробами ISSU.',
            'Якщо сервери вимагають 1-секундних таймерів LACP fast, виводьте peer через GIR/відключення vPC до оновлення замість покладання на ISSU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи підтримується ISSU універсально і чи є він завжди безперервним на всіх комутаторах Cisco Nexus 9000 та всіх переходах NX-OS?',
          a: 'B1-B2: Ні — ISSU має суворі вимоги до обладнання, шляху версій і функцій, а стандартний `install all` на односупервізорному Nexus 9300 за замовчуванням є переривчастим. Детальніше рівня Senior: Enhanced ISSU (LXC) на Nexus 9300 та Dual-Supervisor SSO ISSU на Nexus 9500 працюють лише для конкретних підтримуваних пар релізів, сумісного набору функцій та стабільного STP/BIOS. Великі переходи, зміни EPLD/BIOS або виключені функції автоматично роблять оновлення переривчастим.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому багато Principal-інженерів усе одно переводять трафік із vPC peer перед оновленням, навіть якщо `show install all impact` дозволяє Enhanced ISSU?',
          a: 'B1-B2: Переведення трафіку на резервного peer усуває залежність від таймерів заморозки ISSU і дозволяє безпечно перевірити реліз спершу на одному комутаторі. Детальніше рівня Senior: Навіть під час валідного Enhanced ISSU control plane ненадовго завмирає, а ASIC працює за замороженими таблицями; швидкі таймери LACP, BFD чи зміни топології STP усе одно здатні викликати флапи. Дренаж через GIR/BGP детерміновано переносить навантаження на інший peer.',
          difficulty: 'Principal'
        },
        {
          q: 'Що перевіряє `show spanning-tree issu-impact` і чому STP може заблокувати ISSU?',
          a: 'B1-B2: Команда перевіряє, чи достатньо стабільні стани портів і топологія Spanning Tree, щоб пережити паузу control plane без петель і блокувань. Детальніше рівня Senior: Не-edge порти, які переживають TCN або не відповідають ISSU-безпечній конфігурації портів, ризикують втратити безперервність BPDU під час перезапуску/перемикання супервізора. Якщо `show spanning-tree issu-impact` не пройдено, NX-OS скасовує безперервний ISSU.',
          difficulty: 'Senior'
        },
        {
          q: 'Як остаточно довести, чи виконає запланована команда `install all` переривчасте перезавантаження чи ні?',
          a: 'B1-B2: Виконати `show install all impact nxos bootflash:<image> non-disruptive` та переглянути підсумок таблиці оновлення до початку вікна. Детальніше рівня Senior: Ніколи не робіть висновків лише за моделлю комутатора; `show install all impact` аналізує точну поточну й цільову версії, BIOS, активні функції та стан резервування на цьому конкретному пристрої і друкує `Upgrade will be disruptive` з причиною, якщо будь-яка умова не виконана.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит придатності ISSU та матриця Go/No-Go',
        objectives: [
          'Інтерпретувати прапорці `disruptive` проти `non-disruptive` у `show install all impact`',
          'Порівняти ризики Enhanced ISSU з почерговим дренажем vPC peer'
        ],
        steps: [
          'Проаналізуйте вивід `show install all impact nxos bootflash:<img.bin> non-disruptive` та `show spanning-tree issu-impact` і задокументуйте 4 причини, через які NX-OS примусово обирає переривчасте оновлення.',
          'Поясніть, чому 1-секундні таймери `lacp rate fast` конфліктують із вікном заморозки control plane під час Enhanced ISSU.',
          'Сформулюйте правило політики, яке визначає, коли команда обовʼязково використовує повний дренаж vPC замість ISSU.'
        ]
      }
    },
    {
      title: 'Kwalifikacja ISSU, wymagania wstępne i ograniczenia na Nexus 9000',
      designBrief:
        'Rzetelnie oceniaj kwalifikację do In-Service Software Upgrade (ISSU) na Cisco Nexus 9000 — odróżniając domyślnie przerwowy `install all`, Enhanced ISSU (LXC) i Dual-Supervisor SSO oraz egzekwując ograniczenia wydań, funkcji i skoków.',
      overview:
        'Groźnym mitem w operacjach Data Center jest założenie, że **ISSU (In-Service Software Upgrade)** działa wszędzie i zawsze bezprzerwowo na przełącznikach Nexus 9000. W rzeczywistości **standardowe `install all` na jednosuperwizorowych Nexus 9300 domyślnie wykonuje przerwowy restart**, natomiast bezprzerwowe **Enhanced ISSU** (kontenerowy fast-reload LXC) i **Dual-Supervisor Nexus 9500 SSO ISSU** dotyczą wyłącznie wybranych modeli, ścisłych macierzy przejść wersji oraz ograniczonych zestawów funkcji — przy czym wiele protokołów, aktualizacje EPLD i duże przeskoki wydań zawsze wymuszają tryb przerwowy.',
      keyConcepts: [
        {
          term: 'Domyślnie przerwowy `install all` vs Enhanced ISSU vs Dual-Sup ISSU',
          detail: 'Na stałych platformach Nexus 9300 polecenie `install all` realizuje **przerwowy restart**, chyba że dany SKU, para wersji źródłowej/docelowej NX-OS i aktywne funkcje jawnie wspierają **Enhanced ISSU** (`install all ... non-disruptive`), który na krótko zamraża przekazywanie ASIC na czas restartu NX-OS w kontenerze Linux. Obudowy modularne Nexus 9500 wymagają **dwóch superwizorów** w trybie `HA standby` — również wyłącznie na wspieranej ścieżce.'
        },
        {
          term: 'Ścisłe ograniczenia funkcji, topologii i skoków wersji',
          detail: 'Kwalifikacja ISSU jest wrażliwa: wybrane funkcje (określony multicast, profile skali EVPN/VXLAN, tryby SPAN/telemetrii, pakiety RPM/SMU bez wsparcia ISSU), niezgodność **EPLD**, zmiany topologii STP lub pominięcie wydania pośredniego blokują ISSU. Ponadto Enhanced ISSU wprowadza krótkie zamrożenie control plane, które muszą przetrwać timery Graceful Restart BGP/LACP/BFD.'
        },
        {
          term: 'Rzetelna interpretacja `show install all impact`',
          detail: 'Nigdy nie opieraj się na założeniach — zawsze sprawdzaj wpis `Upgrade will be disruptive` vs `Upgrade will be non-disruptive` oraz pole `Reason` w `show install all impact nxos bootflash:<img.bin>`. Jeśli NX-OS ostrzega o przerwie (np. z powodu aktualizacji BIOS, nieobsługiwanej funkcji lub skoku wersji), traktuj okno jako pełny restart z odciążeniem ruchu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Aktualizacja krocząca peer-po-peerze w vPC vs kompromis ISSU',
          detail: 'Ponieważ serwery i uplinki w dobrze zaprojektowanym fabricu **vPC** lub **Clos** są podłączone redundantnie do dwóch niezależnych przełączników, odciążenie ruchu i standardowe przerwowe `install all` (przez GIR/BGP drain) na jednym przełączniku naraz bywa **bezpieczniejsze i bardziej przewidywalne** niż poleganie na Enhanced ISSU na żywym ruchu — szczególnie przy większych skokach wersji lub aktualizacjach BIOS/EPLD.'
        },
        {
          title: 'Timery podtrzymania control plane i interakcja z LACP/BFD',
          detail: 'Nawet gdy Enhanced ISSU lub Dual-Sup ISSU jest wspierane, nie oznacza to absolutnej odporności na utratę pakietów: gdy control plane przechodzi restart/przełączenie, sprzętowe ASIC przekazują ruch na bazie zamrożonych tablic FIB/MAC, a sąsiedzi muszą utrzymać Graceful Restart / wolne timery LACP bez zrywania sesji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: ISSU **nie** jest powszechnie wspierane na wszystkich platformach, wydaniach ani profilach funkcji Nexus 9000, a Enhanced ISSU **nie** gwarantuje zerowej utraty pakietów w razie wygaśnięcia timerów control plane lub zmian topologii w trakcie zamrożenia. Nigdy nie planuj aktualizacji bez odciążenia ruchu w godzinach pracy wyłącznie na podstawie założenia o bezprzerwowym ISSU bez potwierdzenia `non-disruptive` w `show install all impact` i weryfikacji w oficjalnej macierzy wsparcia Cisco ISSU.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i odzyskiwanie: nawet przy kwalifikującym się ISSU najpierw odciąż lub odizoluj krytyczne hosty jednokablowe i wykonuj aktualizację na **jednym peerze vPC/Clos naraz**, aby drugi peer chronił ruch produkcyjny. Zachowaj `checkpoint pre-issu` i obraz N-1 `.bin` na `bootflash:`; jeśli ISSU przerwie pracę lub pogorszy przekazywanie, utrzymaj przełącznik w izolacji i przywróć lub uruchom obraz N-1.'
        }
      ],
      cliTitles: [
        'Weryfikacja wpływu i kwalifikacji do bezprzerwowego ISSU (Simulated evidence)',
        'Bramka decyzji trybu przerwowego vs bezprzerwowego oraz Graceful Restart (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact ... non-disruptive` jednoznacznie raportuje kwalifikację `non-disruptive` (wraz z pozytywnym `show spanning-tree issu-impact`) albo podaje dokładną blokadę `disruptive` (np. aktualizacja BIOS, nieobsługiwana funkcja lub skok wersji), eliminując błędne założenia przed oknem prac.',
      comparisonTable: {
        title: 'Tryby aktualizacji Nexus 9000: wymagania, zachowanie i realia operacyjne',
        headers: ['Tryb', 'Zakres platform', 'Zachowanie data plane', 'Typowe przeszkody kwalifikacji'],
        rows: [
          ['Standardowe `install all` (domyślne)', 'Wszystkie Nexus 9300/9500', 'Pełny restart OS (przerwowy na 1-sup)', 'Brak — wymaga wcześniejszego drenażu peera'],
          ['Enhanced ISSU (LXC)', 'Wybrane Nexus 9300-EX/FX/FX2/FX3/GX', 'Krótka pauza CP; ASIC utrzymuje ruch', 'Duże skoki, zmiany BIOS/EPLD, wyłączone funkcje'],
          ['Dual-Sup SSO ISSU', 'Nexus 9500 z 2 superwizorami', 'Przełączenie aktywnego sup na standby', '1 sup, standby nie w `ha-standby`, nieobsługiwana ścieżka'],
          ['Drenaż kroczący peer-by-peer', 'Redundantne pary vPC / Clos', 'Ruch przeniesiony na peera przed restartem', 'Jednokablowe porty orphan bez redundancji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zaplanowane `install all ... non-disruptive` natychmiast przerywa test wstępny komunikatem `Non-disruptive upgrade not supported`',
          causes: [
            'Przejście między wersją źródłową a docelową NX-OS przekracza granicę głównego wydania lub obejmuje obowiązkową aktualizację BIOS.',
            'Aktywna funkcja, niestabilny stan STP (`show spanning-tree issu-impact`) albo szybkie timery LACP naruszają warunki wstępne ISSU.'
          ],
          resolution: [
            'Odczytaj dokładną przyczynę blokady z wyniku `show install all impact ... non-disruptive` oraz `show spanning-tree issu-impact`.',
            'Przejdź na kontrolowane okno z drenażem kroczącym vPC peer-po-peerze i standardowym `install all` zamiast forsowania niewspieranego ISSU.'
          ]
        },
        {
          symptom: 'Podłączone serwery krótkotrwale flapują port-channele LACP podczas kwalifikowanego Enhanced ISSU',
          causes: [
            'Karty sieciowe serwerów używają szybkich timerów LACP (**fast rate 1s**), które wygasają w czasie zamrożenia control plane Nexus podczas restartu kontenera LXC.',
            'Sąsiedzi BGP/OSPF nie obsługują Graceful Restart, powodując chwilowe wycofanie tras.'
          ],
          resolution: [
            'Sprawdź `show lacp interface` i konfigurację bondingu serwerów (`lacp rate normal` / 30s slow PDU) przed kolejnymi próbami ISSU.',
            'Tam, gdzie serwery wymagają 1-sekundowych timerów LACP fast, odciążaj peera przez GIR/wyłączenie vPC przed aktualizacją zamiast polegać na ISSU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy ISSU jest powszechnie wspierane i zawsze bezprzerwowe na wszystkich przełącznikach Cisco Nexus 9000 oraz przy każdej aktualizacji NX-OS?',
          a: 'B1-B2: Nie — ISSU ma ścisłe wymagania sprzętowe, ścieżkowe i funkcyjne, a standardowe `install all` na jednosuperwizorowym Nexus 9300 domyślnie powoduje przerwę. Szczegóły poziomu Senior: Enhanced ISSU (LXC) na Nexus 9300 oraz Dual-Supervisor SSO ISSU na Nexus 9500 działają tylko dla określonych par wydań, zgodnych profili funkcji oraz stabilnego STP/BIOS. Duże przeskoki, zmiany EPLD/BIOS lub wyłączone funkcje wymuszają tryb przerwowy.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wielu inżynierów Principal nadal odciąża ruch z peera vPC przed aktualizacją, nawet gdy `show install all impact` dopuszcza Enhanced ISSU?',
          a: 'B1-B2: Przeniesienie ruchu na drugiego peera usuwa zależność od timerów zamrożenia ISSU i pozwala bezpiecznie zweryfikować nowe wydanie najpierw na jednym przełączniku. Szczegóły poziomu Senior: Nawet podczas prawidłowego Enhanced ISSU control plane zastyga na krótko przy zamrożonych tablicach ASIC; szybkie timery LACP, BFD czy zmiany topologii STP mogą wciąż wywołać flapy. Drenaż przez GIR/BGP deterministycznie przełącza ruch na nietknięty peer.',
          difficulty: 'Principal'
        },
        {
          q: 'Co weryfikuje `show spanning-tree issu-impact` i dlaczego STP potrafi zablokować ISSU?',
          a: 'B1-B2: Sprawdza, czy stany portów i topologia Spanning Tree są wystarczająco stabilne, aby przetrwać pauzę control plane bez pętli ani blokad. Szczegóły poziomu Senior: Porty non-edge przechodzące zmiany TCN lub niespełniające wymogów bezpieczeństwa ISSU ryzykują utratę ciągłości BPDU podczas przełączenia/restartu superwizora. Jeśli `show spanning-tree issu-impact` zawiedzie, NX-OS blokuje bezprzerwowe ISSU.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ostatecznie potwierdzić, czy zaplanowane polecenie `install all` spowoduje restart z przerwą czy nie?',
          a: 'B1-B2: Uruchomić `show install all impact nxos bootflash:<image> non-disruptive` i przeczytać podsumowanie tabeli aktualizacji przed oknem prac. Szczegóły poziomu Senior: Nigdy nie zgaduj wyłącznie po modelu sprzętu; `show install all impact` bada dokładnie bieżący i docelowy obraz, BIOS, aktywne funkcje i stan redundancji na tym urządzeniu oraz wypisuje `Upgrade will be disruptive` z powodem, jeśli brakuje warunku wstępnego.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt kwalifikacji ISSU i macierz Go/No-Go',
        objectives: [
          'Zinterpretować flagi `disruptive` vs `non-disruptive` w `show install all impact`',
          'Porównać ryzyko Enhanced ISSU z kroczącym drenażem par vPC'
        ],
        steps: [
          'Przeanalizuj wynik `show install all impact nxos bootflash:<img.bin> non-disruptive` oraz `show spanning-tree issu-impact` i opisz 4 powody, dla których NX-OS wymusza przerwowy tryb aktualizacji.',
          'Wyjaśnij, dlaczego 1-sekundowe timery `lacp rate fast` kolidują z oknem zamrożenia control plane podczas Enhanced ISSU.',
          'Zdefiniuj regułę polityki określającą, kiedy zespół obowiązkowo wykonuje pełny drenaż vPC zamiast ISSU.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. nx5d2a-ops-vpc-maint-gir
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-vpc-maint-gir',
    {
      title: 'Послідовність обслуговування vPC та Graceful Insertion and Removal (GIR)',
      designBrief:
        'Автоматизуйте детерміноване виведення та повернення vPC peer за допомогою NX-OS Graceful Insertion and Removal (`system mode maintenance`), плавного дренажу BGP/OSPF, контролю по одному peer за раз та критеріїв аварійної зупинки/відкату.',
      overview:
        'Ручне вимкнення десятків сусідів BGP, інтерфейсів OSPF і портів vPC перед роботами є повільним і ризикованим. **NX-OS Graceful Insertion and Removal (GIR)** через **`system mode maintenance`** перетворює ізоляцію трафіку на відтворюваний автомат станів: застосовує BGP `graceful-maintenance` / AS-path prepending і OSPF `max-metric`, очікує переходу L3-потоків на сусідній peer і чисто ізолює порти vPC/L2 — завжди працюючи з **одним vPC peer за раз** (спочатку Operational Secondary за `show vpc role`) із чіткими точками зупинки та відкату.',
      keyConcepts: [
        {
          term: 'Архітектура GIR (`system mode maintenance` і профілі)',
          detail: 'GIR працює через налаштовувані профілі **maintenance-mode** і **normal-mode** (`configure maintenance profile maintenance-mode`) із відстеженням стану (`show system mode`). Команда `system mode maintenance` виконує впорядковану ізоляцію, а `no system mode maintenance` повертає точно зафіксований стан.'
        },
        {
          term: 'Впорядкована механіка дренажу: спершу L3, потім L2',
          detail: 'У vPC-парі leaf/агрегації зворотний north-south трафік надходить L3-аплінками, а сервери підключені через L2 vPC. GIR спершу виводить **протоколи маршрутизації L3** (BGP `graceful-maintenance`, OSPF `max-metric`), щоб spine/core припинили слати трафік на цільовий комутатор до ізоляції портів vPC, мінімізуючи втрати пакетів.'
        },
        {
          term: 'Дисципліна «один peer за раз» і ворота зупинки',
          detail: 'Перевірте Operational Secondary через `show vpc role`, перевірте `show vpc orphan-ports` на ризик для одноплечових хостів і дренуйте лише Peer-B. Після ребуту/оновлення дочекайтеся завершення `delay restore`, паритету BGP/OSPF/vPC і стабільної роботи під навантаженням, перш ніж запускати GIR на Peer-A.'
        }
      ],
      architectureDetails: [
        {
          title: 'GIR `isolate` проти `reload` і гігієна власних профілів',
          detail: 'Стандартні профілі GIR плавно ізолюють BGP/OSPF/ISIS/EIGRP і домени vPC (`system mode maintenance [dont-generate-profile]`), а власні профілі дають змогу додати явні послідовності чи таймаути (`system mode maintenance timeout <min>`). Завжди перевіряйте `show maintenance profile` перед застосуванням автогенерованих профілів.'
        },
        {
          title: 'Повернення в стрій та збіжність `delay restore`',
          detail: 'Під час виходу з обслуговування (`no system mode maintenance`) GIR відновлює інтерфейси та маршрутні сесії у зворотному порядку — даючи L2 vPC Peer-Link і таблицям SVI/маршрутів стабілізуватися до анонсування найкращих шляхів, щоб уникнути чорних дір через передчасний анонс BGP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: GIR знижує перехідні втрати пакетів, але **не** гарантує нульової втрати пакетів для одноплечових **orphan-портів** (`show vpc orphan-ports`) або асиметричних потоків без резервних L2/L3-шляхів. Ніколи не переводьте обидва vPC peer у `system mode maintenance` одночасно і не починайте роботи, якщо сусідній peer має несправний Peer-Keepalive, деградовані аплінки або брак ємності під 100% навантаження стійки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і аварійна зупинка: задайте явний таймаут скасування (`system mode maintenance timeout`) і створіть `checkpoint pre-gir`. Якщо під час фази дренажу Peer-B показники трафіку погіршуються (наприклад, на сусідньому Peer-A зʼявляються дропи лінків чи зникають маршрути), негайно зупиніть процес і виконайте `no system mode maintenance` (або `rollback running-config checkpoint pre-gir`), щоб повернути Peer-B без перезавантаження.'
        }
      ],
      cliTitles: [
        'Перед-GIR аудит і перевірка профілю режиму обслуговування (Simulated evidence)',
        'Виконання ізоляції GIR, перевірка дренажу трафіку та чисте відновлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mode` плавно переходить зі стану `Normal` у `Maintenance`, завантаження аплінків BGP/OSPF падає майже до нуля зі зміщенням потоків на Operational Primary, а `no system mode maintenance` відновлює суміжності маршрутизації та пересилання vPC без забутих команд `shutdown`.',
      comparisonTable: {
        title: 'Ручне вимкнення портів проти самого L3-дренажу проти NX-OS GIR (`system mode maintenance`)',
        headers: ['Критерій', 'Ручні скрипти `shutdown`', 'Лише L3-дренаж (BGP/OSPF)', 'NX-OS GIR (`system mode maintenance`)'],
        rows: [
          ['Порядок L3 перед L2', 'Часто пропускається операторами', 'Тільки L3 (L2 vPC лишається активним)', 'Гарантується профілем автоматично'],
          ['Симетричність повернення', 'Ризик забути `no shut`', 'Потрібно вручну знімати дренаж', 'Одна команда `no system mode maintenance`'],
          ['Безпека знімків конфігурації', 'Потрібен ручний diff', 'Ручне прибирання route-map', 'Автоматично відстежує normal проти maintenance'],
          ['Вплив на одноплечові orphan', 'Жорсткий обрив при `shut`', 'Потоки лишаються на orphan-порту', 'Ізолюються під час повного GIR (перевірте заздалегідь!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вхід у `system mode maintenance` зависає або зривається посередині ізоляції на leaf-комутаторі Nexus 9300',
          causes: [
            'Автогенерований профіль обслуговування посилається на протокол чи інтерфейс, змінений вручну після кешування профілю.',
            'Таймаут режиму обслуговування сплив до завершення таймерів BGP graceful-shutdown.'
          ],
          resolution: [
            'Перевірте `show system mode` та `show maintenance on-going` / `show logging last 50`, щоб знайти точний рядок збою в профілі.',
            'Огляньте `show maintenance profile maintenance-mode`, перегенеруйте чи оновіть профіль або чисто поверніть стан командою `no system mode maintenance`.'
          ]
        },
        {
          symptom: 'Після виходу з GIR (`no system mode maintenance`) порти L2 vPC піднімаються раніше, ніж сходяться маршрути L3 EVPN/BGP, спричиняючи короткі втрати маршрутного трафіку',
          causes: [
            'Таймер vPC `delay restore` або `delay restore interface-vlan` коротший за час збіжності BGP/IGP.',
            'Профіль normal-mode відновив порти vPC до перевірки встановлення underlay/overlay BGP.'
          ],
          resolution: [
            'Перевірте `show vpc` (`Delay-restore status`) і час збіжності у `show bgp all summary`.',
            'Узгодьте `delay restore` (зазвичай `120–150s`) та `delay restore interface-vlan` зі збіжністю BGP/EVPN, щоб SVI й vPC відкривалися лише після стабілізації маршрутизації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як NX-OS GIR (`system mode maintenance`) знижує ризики порівняно з ручним вимкненням інтерфейсів перед перезавантаженням?',
          a: 'B1-B2: Він автоматично спочатку дренує протоколи маршрутизації, ізолює лінки за відстежуваним профілем і повертає все у зворотному порядку однією командою. Детальніше рівня Senior: Ручні скрипти `shutdown` часто гасять L2 vPC до того, як BGP/OSPF відкличуть доступність — утворюючи чорні діри для north-south трафіку — і ризикують залишити частину портів у `admin down` після робіт. GIR фіксує порядок L3-перед-L2 і забезпечує детерміноване повернення через `no system mode maintenance`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому навіть при використанні `system mode maintenance` обовʼязково перевіряти `show vpc orphan-ports`?',
          a: 'B1-B2: Тому що GIR повністю ізолює комутатор, відключаючи кожен сервер, підключений лише до нього. Детальніше рівня Senior: Порти orphan не мають резервного L2-шляху до сусіднього vPC peer. Попередній аудит `show vpc orphan-ports` дозволяє перемкнути кластерні сервіси або попередити власників застосунків до того, як GIR ізолює їхній єдиний канал.',
          difficulty: 'Senior'
        },
        {
          q: 'Які перевірки мають пройти на сусідньому vPC peer перед переведенням цільового комутатора в GIR?',
          a: 'B1-B2: Підтвердьте активність Peer-Keepalive, справність і запас пропускної здатності сусіднього peer та відсутність призупинених vPC. Детальніше рівня Senior: Перевірте `show vpc peer-keepalive` (`peer is alive`), `show environment` (резервні PSU/вентилятори OK), утилізацію аплінків у `show interface` (<50%, щоб 100% навантаження стійки вмістилося після дренажу) і `show vpc consistency-parameters global` (`success`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `system mode maintenance` виводить BGP та OSPF перед ізоляцією портів vPC?',
          a: 'B1-B2: Щоб вищі маршрутизатори перестали надсилати трафік на цей комутатор до вимкнення його серверних лінків. Детальніше рівня Senior: Якщо порти vPC впадуть, поки маршрути ECMP на Spine/Core ще вказують на комутатор, зворотний трафік прийде на вузол, який втратив локальний звʼязок із сервером — спричиняючи втрати до переспрямування через Peer-Link або збіжності маршрутів. Попередній L3-дренаж переводить потоки заздалегідь.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування безпомилкового вікна GIR для vPC',
        objectives: [
          'Узгодити етапи `system mode maintenance` зі збіжністю L3/vPC',
          'Визначити тригери скасування/відкату між Peer-B та Peer-A'
        ],
        steps: [
          'Запишіть точний перелік перед-GIR перевірок (`show vpc role`, `show vpc peer-keepalive`, `show vpc orphan-ports`, контроль запасу ємності сусіднього peer).',
          'Розберіть модельний профіль `maintenance-mode` і простежте черговість BGP graceful-maintenance, OSPF max-metric та ізоляції vPC.',
          'Сформулюйте 5 контрольних точок після відновлення Peer-B, без проходження яких заборонено вмикати `system mode maintenance` на Peer-A.'
        ]
      }
    },
    {
      title: 'Sekwencjonowanie prac vPC i Graceful Insertion and Removal (GIR)',
      designBrief:
        'Zautomatyzuj deterministyczne odciążanie i przywracanie peera vPC przy użyciu NX-OS Graceful Insertion and Removal (`system mode maintenance`), łagodnego drenażu BGP/OSPF, kontroli peer-po-peerze oraz kryteriów przerwania/wycofania.',
      overview:
        'Ręczne zamykanie dziesiątek sesji BGP, interfejsów OSPF i portów vPC przed pracami serwisowymi jest powolne oraz podatne na błędy. **NX-OS Graceful Insertion and Removal (GIR)** poprzez **`system mode maintenance`** automatyzuje izolację ruchu jako przewidywalną maszynę stanów: uruchamia BGP `graceful-maintenance` / prepending AS-path i OSPF `max-metric`, czeka na przeniesienie przepływów L3 na sąsiedniego peera i czysto izoluje porty vPC/L2 — zawsze operując na **jednym peerze vPC naraz** (najpierw Operational Secondary według `show vpc role`) z jawnymi bramkami przerwania i wycofania.',
      keyConcepts: [
        {
          term: 'Architektura GIR (`system mode maintenance` i profile)',
          detail: 'GIR działa w oparciu o konfigurowalne profile **maintenance-mode** i **normal-mode** (`configure maintenance profile maintenance-mode`) ze śledzeniem stanu (`show system mode`). Polecenie `system mode maintenance` wykonuje uporządkowaną izolację, a `no system mode maintenance` przywraca dokładnie zapamiętany stan.'
        },
        {
          term: 'Uporządkowany drenaż: najpierw L3, potem L2',
          detail: 'W parze leaf/agregacji vPC ruch powrotny north-south napływa uplinkami L3, podczas gdy serwery łączą się przez L2 vPC. GIR najpierw odciąża **protokoły routingu L3** (BGP `graceful-maintenance`, OSPF `max-metric`), aby przełączniki spine/core przestały kierować ruch na ten węzeł przed izolacją portów vPC, minimalizując utratę pakietów.'
        },
        {
          term: 'Dyscyplina jednego peera naraz i bramki przerwania',
          detail: 'Potwierdź Operational Secondary przez `show vpc role`, sprawdź `show vpc orphan-ports` pod kątem hostów jednokablowych i odciąż wyłącznie Peer-B. Po restarcie/aktualizacji odczekaj na zakończenie `delay restore`, pełną spójność BGP/OSPF/vPC i stabilną obsługę ruchu przed włączeniem GIR na Peer-A.'
        }
      ],
      architectureDetails: [
        {
          title: 'GIR `isolate` vs `reload` i higiena profili własnych',
          detail: 'Domyślne profile GIR łagodnie izolują BGP/OSPF/ISIS/EIGRP oraz domeny vPC (`system mode maintenance [dont-generate-profile]`), natomiast profile własne pozwalają dodać jawne sekwencje czy limity czasu (`system mode maintenance timeout <min>`). Zawsze sprawdzaj `show maintenance profile` przed użyciem autogenerowanych profili.'
        },
        {
          title: 'Przywrócenie do pracy i zbieżność `delay restore`',
          detail: 'Przy wychodzeniu z trybu serwisowego (`no system mode maintenance`) GIR podnosi interfejsy i sesje routingu w odwrotnej kolejności — pozwalając L2 vPC Peer-Link oraz tablicom SVI/tras ustabilizować się przed rozgłoszeniem najlepszych ścieżek, by uniknąć czarnych dziur z przedwczesnego ogłoszenia BGP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: GIR ogranicza przejściowe straty pakietów, lecz **nie** gwarantuje zerowej utraty pakietów dla jednokablowych **portów orphan** (`show vpc orphan-ports`) ani przepływów asymetrycznych pozbawionych zapasowych ścieżek L2/L3. Nigdy nie uruchamiaj `system mode maintenance` na obu peerach vPC jednocześnie ani wtedy, gdy drugi peer ma niesprawny Peer-Keepalive, zdegradowane uplinki lub brak zapasu na 100% obciążenia szafy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i przerwanie: ustaw jawny zegar bezpieczeństwa (`system mode maintenance timeout`) i utwórz `checkpoint pre-gir`. Jeśli podczas fazy drenażu Peer-B parametry ruchu ulegają pogorszeniu (np. sąsiedni Peer-A wykazuje dropy na łączach lub braki tras), natychmiast przerwij procedurę i wykonaj `no system mode maintenance` (lub `rollback running-config checkpoint pre-gir`), przywracając Peer-B bez restartu.'
        }
      ],
      cliTitles: [
        'Audyt przed-GIR i weryfikacja profilu trybu utrzymania (Simulated evidence)',
        'Wykonanie izolacji GIR, kontrola drenażu ruchu i czyste przywrócenie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mode` płynnie przechodzi z `Normal` do `Maintenance`, utylizacja uplinków BGP/OSPF spada w okolice zera wraz z przejęciem ruchu przez Operational Primary, a `no system mode maintenance` przywraca sąsiedztwa routingu i przekazywanie vPC bez pozostawionych komend `shutdown`.',
      comparisonTable: {
        title: 'Ręczne zamykanie portów vs sam drenaż L3 vs NX-OS GIR (`system mode maintenance`)',
        headers: ['Aspekt', 'Ręczne pętle `shutdown`', 'Sam drenaż L3 (BGP/OSPF)', 'NX-OS GIR (`system mode maintenance`)'],
        rows: [
          ['Kolejność L3 przed L2', 'Często pomijana przez operatorów', 'Tylko L3 (L2 vPC pozostaje aktywne)', 'Wymuszana automatycznie przez profil'],
          ['Symetria przywracania', 'Ryzyko pominięcia `no shut`', 'Wymaga ręcznego cofania drenażu', 'Jedna komenda `no system mode maintenance`'],
          ['Bezpieczeństwo migawki', 'Wymagany ręczny diff', 'Ręczne czyszczenie route-map', 'Automatyczne śledzenie normal vs maintenance'],
          ['Wpływ na porty orphan', 'Natychmiastowe odcięcie przy `shut`', 'Ruch pozostaje na porcie orphan', 'Izolowane przy pełnym GIR (zbadaj wcześniej!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wejście w `system mode maintenance` zatrzymuje się lub przerywa w połowie izolacji na przełączniku leaf Nexus 9300',
          causes: [
            'Autogenerowany profil utrzymania odwołuje się do protokołu lub interfejsu zmodyfikowanego ręcznie po utworzeniu pamięci podręcznej profilu.',
            'Upłynął timeout trybu utrzymania zanim zakończyły się timery BGP graceful-shutdown.'
          ],
          resolution: [
            'Sprawdź `show system mode` oraz `show maintenance on-going` / `show logging last 50`, aby zlokalizować konkretny wiersz błędu w profilu.',
            'Przejrzyj `show maintenance profile maintenance-mode`, odśwież lub skoryguj profil albo bezpiecznie cofnij stan przez `no system mode maintenance`.'
          ]
        },
        {
          symptom: 'Po wyjściu z GIR (`no system mode maintenance`) porty L2 vPC podnoszą się przed zbieżnością tras L3 EVPN/BGP, chwilowo gubiąc ruch trasowany',
          causes: [
            'Timer vPC `delay restore` lub `delay restore interface-vlan` jest krótszy niż czas zbieżności BGP/IGP.',
            'Profil normal-mode przywrócił porty vPC przed potwierdzeniem nawiązania sesji underlay/overlay BGP.'
          ],
          resolution: [
            'Zweryfikuj `show vpc` (`Delay-restore status`) oraz czasy zbieżności w `show bgp all summary`.',
            'Dopasuj `delay restore` (zwykle `120–150s`) i `delay restore interface-vlan` do zbieżności BGP/EVPN, aby SVI i porty vPC otwierały się dopiero po ustabilizowaniu routingu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób NX-OS GIR (`system mode maintenance`) ogranicza ryzyko w porównaniu z ręcznym zamykaniem interfejsów przed restartem?',
          a: 'B1-B2: Automatycznie najpierw odciąża protokoły routingu, izoluje łącza według śledzonego profilu i przywraca całość w odwrotnej kolejności jedną komendą. Szczegóły poziomu Senior: Ręczne skrypty `shutdown` często wyłączają L2 vPC zanim BGP/OSPF wycofają osiągalność — tworząc czarne dziury dla ruchu north-south — oraz grożą pozostawieniem części portów w `admin down` po pracach. GIR egzekwuje kolejność L3-przed-L2 i daje deterministyczny powrót przez `no system mode maintenance`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nawet przy korzystaniu z `system mode maintenance` trzeba wcześniej sprawdzać `show vpc orphan-ports`?',
          a: 'B1-B2: Ponieważ GIR całkowicie izoluje przełącznik, odcinając każdy serwer podłączony wyłącznie do niego. Szczegóły poziomu Senior: Porty orphan nie mają zapasowej ścieżki L2 do drugiego peera vPC. Wcześniejszy audyt `show vpc orphan-ports` pozwala przełączyć usługi klastrowe lub uprzedzić właścicieli aplikacji zanim GIR odetnie ich jedyne łącze.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kontrole muszą przejść na sąsiednim peerze vPC zanim wprowadzisz docelowy przełącznik w tryb GIR?',
          a: 'B1-B2: Potwierdź działający Peer-Keepalive, dobrą kondycję i zapas przepustowości sąsiedniego peera oraz brak zawieszonych portów vPC. Szczegóły poziomu Senior: Zweryfikuj `show vpc peer-keepalive` (`peer is alive`), `show environment` (redundantne PSU/wentylatory OK), obciążenie uplinków w `show interface` (<50%, aby 100% ruchu szafy zmieściło się po drenażu) oraz `show vpc consistency-parameters global` (`success`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `system mode maintenance` odciąża BGP i OSPF przed izolacją portów vPC?',
          a: 'B1-B2: Aby routery nadrzędne przestały kierować ruch do tego przełącznika zanim jego porty serwerowe zostaną wyłączone. Szczegóły poziomu Senior: Jeśli porty vPC spadną, gdy trasy ECMP na Spine/Core nadal wskazują na przełącznik, ruch powrotny dotrze do węzła pozbawionego lokalnej ścieżki do serwera — powodując dropy do czasu przełączenia przez Peer-Link lub zbieżności routingu. Wcześniejszy drenaż L3 zawczasu przenosi przepływy.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Projektowanie bezbłędnego okna GIR dla vPC',
        objectives: [
          'Zsynchronizować etapy `system mode maintenance` ze zbieżnością L3/vPC',
          'Zdefiniować progi przerwania/wycofania między Peer-B i Peer-A'
        ],
        steps: [
          'Zapisz dokładną listę bramek przed-GIR (`show vpc role`, `show vpc peer-keepalive`, `show vpc orphan-ports`, kontrola zapasu pojemności peera zapasowego).',
          'Przeanalizuj przykładowy profil `maintenance-mode` i prześledź kolejność BGP graceful-maintenance, OSPF max-metric oraz izolacji vPC.',
          'Wypisz 5 testów kontrolnych po przywróceniu Peer-B wymaganych przed zezwoleniem na `system mode maintenance` na Peer-A.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. nx5d2a-ops-backup-downgrade-diff
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-backup-downgrade-diff',
    {
      title: 'Відкат конфігурації проти даунгрейду ПЗ, системного відновлення та апаратного рекавері',
      designBrief:
        'Усуньте плутанину під час аварій, чітко розрізнивши відкат конфігурації NX-OS (`checkpoint`), зниження версії ПЗ (`install all` + `show incompatibility-all`), повне відновлення системи та завантаження через `loader>`.',
      overview:
        'Під тиском інциденту інженери нерідко плутають **відкат конфігурації**, **даунгрейд ПЗ**, **повне відновлення системи** та **відновлення завантаження обладнання**, витрачаючи критичні хвилини або погіршуючи простій зайвим перезавантаженням комутаторів. У **Cisco NX-OS** помилкова зміна CLI потребує атомарного **відкату `checkpoint`** без ребуту; дефектний реліз ОС — **даунгрейду `install all`** після `show incompatibility-all`; пошкоджений конфіг — **системного відновлення** із зовнішнього бекапу; а відсутній чи пошкоджений образ завантаження — відновлення через запрошення **`loader>`**.',
      keyConcepts: [
        {
          term: '1. Відкат конфігурації (`checkpoint` / `rollback running-config`)',
          detail: 'Повертає **лише стан поточної конфігурації** (ACL, політики BGP, VLAN, QoS) до збереженого знімка (`checkpoint <name>`) командою `rollback running-config checkpoint <name> atomic` — без зміни ОС і без перезавантаження комутатора.'
        },
        {
          term: '2. Даунгрейд ПЗ (`show incompatibility-all` та `install all`)',
          detail: 'Повертає **версію операційної системи NX-OS** на попередній образ `.bin` N-1. На відміну від відкату конфігу, даунгрейд обовʼязково перевіряється через `show incompatibility-all nxos bootflash:<old.bin>`, бо новіший реліз міг додати команди CLI або оновити схеми PSS, яких старіша ОС не розуміє.'
        },
        {
          term: '3. Системне відновлення проти 4. Відновлення завантаження (`loader>`)',
          detail: '**Системне відновлення** відбудовує втрачений або пошкоджений `startup-config` / стан конфігурації на `bootflash:` (`write erase` + ребут або `copy scp: startup-config`), тоді як **апаратне/завантажувальне рекавері** рятує комутатор, що застряг у `loader>` або `switch(boot)#`, шляхом виправлення змінних `boot nxos` чи старту з USB/TFTP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Атомарний проти best-effort відкату та Session Manager',
          detail: 'Використання `rollback running-config checkpoint <name> atomic` застосовує відкат лише за умови повного чистого застосування дифу; `best-effort` пропускає конфліктні рядки й потребує аудиту через `show rollback log exec`. Поєднання з `configure session` і `commit` запобігає частково застосованим правкам BGP/ACL.'
        },
        {
          title: 'Гігієна змінних завантаження (`show boot` і `copy run start`)',
          detail: 'Ручна зміна `boot nxos bootflash:<img.bin>` у режимі конфігурації без виконання `copy running-config startup-config` змушує комутатор завантажити старий образ під час наступного зникнення живлення — створюючи прихований розсинхрон версій у парі vPC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: ніколи не запускайте `install all` для даунгрейду NX-OS, не усунувши спершу кожен пункт із виводу `show incompatibility-all nxos bootflash:<old.bin>`; примусовий даунгрейд із несумісними командами нової версії може вимкнути критичні інтерфейси або зірвати старт функцій після ребуту. Ніколи не виконуйте `write erase` без підтвердженої зовнішньої копії конфігу та доступу до консолі OOB.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Правило вибору відновлення: завжди обирайте механізм із найменшим радіусом впливу — `rollback running-config checkpoint` для помилок CLI (секунди, без ребуту), `install deactivate` для проблемного незафіксованого SMU, даунгрейд `install all` (на виведеному з трафіку peer) для регресій ОС і старт через `loader>` USB/TFTP лише при відмові файлів `bootflash:` або змінних `boot nxos`.'
        }
      ],
      cliTitles: [
        'Відкат конфігурації через checkpoint проти передперевірки даунгрейду ПЗ (Simulated evidence)',
        'Перевірка змінних boot та інструкція відновлення з `loader>` (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show diff rollback-patch` показує точні зворотні команди CLI до того, як `rollback running-config ... atomic` застосує їх без перезавантаження; `show incompatibility-all` виявляє версійно-залежні команди до даунгрейду ОС; а `show boot` підтверджує ідентичність `Current` і `Config` змінних завантаження.',
      comparisonTable: {
        title: 'Порівняння механізмів відновлення NX-OS: область, простій та інструмент',
        headers: ['Тип відновлення', 'Що вийшло з ладу', 'Потрібен ребут?', 'Основний інструмент NX-OS'],
        rows: [
          ['Відкат конфігурації', 'Помилкова зміна ACL/BGP/VLAN у CLI', 'Ні (секунди)', '`checkpoint` + `rollback running-config ... atomic`'],
          ['Даунгрейд ПЗ', 'Баг ОС / регресія пересилання в новому `.bin`', 'Так (дренований peer)', '`show incompatibility-all` + `install all`'],
          ['Системне відновлення', 'Пошкоджений `startup-config` / чисте шасі', 'Так / перезавантаження конфігу', 'Зовнішня резервна копія + `copy run start`'],
          ['Апаратне / boot-рекавері', 'Битий образ або збитий вказівник `boot nxos`', 'Так (консоль OOB)', '`loader> boot ...` / USB-рекавері + `boot nxos`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор завантажується назад у стару версію NX-OS після планового тесту живлення за кілька тижнів після оновлення',
          causes: [
            'Інженер оновив змінну `boot nxos` вручну або пропустив `copy running-config startup-config` після перевірки.',
            '`startup-config` усе ще посилався на попередній файл `.bin`.'
          ],
          resolution: [
            'Перевірте `show boot` (`Current Boot Variables` проти `Boot Variables on next reload`) та `show version`.',
            'Узгодьте `boot nxos bootflash:<target.bin>` і виконайте `copy running-config startup-config` на обох vPC peer.'
          ]
        },
        {
          symptom: '`rollback running-config checkpoint <name> atomic` скасовує операцію без повернення зламаної політики маршрутизації',
          causes: [
            'Функція (`feature bgp` або підрежим інтерфейсу) змінила стан так, що `atomic`-відкат зафіксував залежний конфлікт.',
            'Інший адміністратор паралельно змінив `running-config` або перевищено буфер checkpoint.'
          ],
          resolution: [
            'Виконайте `show diff rollback-patch running-config checkpoint <name>`, щоб побачити точну конфліктну секцію.',
            'Усуньте блокувальну залежність (або оцініть безпеку перед `best-effort` + `show rollback log exec`), а не перезавантажуйте комутатор наосліп.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `show incompatibility` та `show incompatibility-all` у NX-OS?',
          a: 'B1-B2: `show incompatibility` перевіряє оновлення до новіших релізів, а `show incompatibility-all` перевіряє сумісність при даунгрейді на старіший реліз. Детальніше рівня Senior: Новіші версії NX-OS додають команди та бінарні структури, невідомі старим релізам. Команда `show incompatibility-all nxos bootflash:<older.bin>` сканує поточну конфігурацію й стан функцій, щоб виявити параметри, які потрібно вимкнути перед зниженням версії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому після невдалої зміни конфігурації завжди слід спершу застосовувати `checkpoint` + `rollback running-config`, а не перезавантажувати комутатор?',
          a: 'B1-B2: Відкат конфігурації скасовує помилки CLI за секунди без втрати трафіку та перезавантаження. Детальніше рівня Senior: Ребут комутатора Nexus знищує леткі логи, перериває порти orphan/активне пересилання й усе одно завантажує `startup-config` (де вже могла зберегтися зламана конфігурація). `show diff rollback-patch` + `rollback ... atomic` чисто виправляють дрейф на місці.',
          difficulty: 'Senior'
        },
        {
          q: 'Як комутатор Nexus може непомітно повернутися на старішу версію NX-OS через місяці після зовні успішного ручного оновлення?',
          a: 'B1-B2: Якщо змінну `boot nxos` змінили в робочій конфігурації без збереження в `startup-config`. Детальніше рівня Senior: `show boot` показує і поточні змінні, і змінні для наступного завантаження. Пропущений `copy running-config startup-config` (або забутий старий файл у `boot nxos`) створює приховану міну сповільненої дії до найближчого вимкнення живлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли Nexus 9000 випадає в запрошення `loader>`, як найшвидше повернути його до роботи?',
          a: 'B1-B2: Підключитися через послідовну консоль OOB, переглянути файли на `bootflash:` і завантажити напряму справний образ `.bin`. Детальніше рівня Senior: У `loader>` виконайте `dir` для переліку `.bin` на `bootflash:` (або `usb1:`), запустіть `boot <known-good.bin>`, а після старту NX-OS перевірте `sha512sum`, виправте `boot nxos` і виконайте `copy running-config startup-config`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Дерево рішень відновлення та тренування відкату',
        objectives: [
          'Обрати найшвидший механізм відновлення з мінімальним впливом для 4 класів збоїв',
          'Перевірити `show diff rollback-patch` та узгодженість `show boot`'
        ],
        steps: [
          'Зіставте 4 сценарії відмов (помилковий BGP route-map, витік памʼяті в новому 10.4(x), стертий `startup-config`, зупинка в `loader>`) із точним механізмом відновлення.',
          'Покажіть використання `show diff rollback-patch running-config checkpoint <name>` перед виконанням атомарного відкату.',
          'Поясніть, чому `show incompatibility-all` обовʼязковий перед даунгрейдом NX-OS, тоді як `show incompatibility` використовують перед апгрейдом.'
        ]
      }
    },
    {
      title: 'Rollback konfiguracji vs downgrade oprogramowania vs przywracanie systemu vs odzyskiwanie sprzętu',
      designBrief:
        'Wyeliminuj chaos podczas awarii, wyraźnie rozróżniając wycofanie konfiguracji NX-OS (`checkpoint`), obniżenie wersji OS (`install all` + `show incompatibility-all`), pełne przywrócenie systemu oraz ratunkowy rozruch z `loader>`.',
      overview:
        'Pod presją incydentu inżynierowie często mylą **rollback konfiguracji**, **downgrade oprogramowania**, **pełne przywrócenie systemu** i **odzyskiwanie rozruchu sprzętu**, tracąc cenne minuty lub pogłębiając awarię zbędnym restartem przełączników. W **Cisco NX-OS** błędna zmiana CLI wymaga atomowego **rollbacku `checkpoint`** bez restartu; wadliwe wydanie OS — **downgrade `install all`** po `show incompatibility-all`; uszkodzony stan konfiguracji — **odtworzenia systemu** z kopii zewnętrznej; a brak lub uszkodzenie pliku startowego — odzyskania z poziomu **`loader>`**.',
      keyConcepts: [
        {
          term: '1. Rollback konfiguracji (`checkpoint` / `rollback running-config`)',
          detail: 'Przywraca **wyłącznie stan bieżącej konfiguracji** (ACL, polityki BGP, VLAN, QoS) do zapisanej migawki (`checkpoint <name>`) poleceniem `rollback running-config checkpoint <name> atomic` — bez zmiany OS i bez restartu przełącznika.'
        },
        {
          term: '2. Downgrade oprogramowania (`show incompatibility-all` i `install all`)',
          detail: 'Cofa **wersję systemu operacyjnego NX-OS** do poprzedniego obrazu `.bin` N-1. W przeciwieństwie do rollbacku konfiguracji, downgrade zawsze wymaga sprawdzenia `show incompatibility-all nxos bootflash:<old.bin>`, ponieważ nowsze wydanie mogło wprowadzić składnię CLI lub schematy PSS niezrozumiałe dla starszej wersji.'
        },
        {
          term: '3. Przywracanie systemu vs 4. Odzyskiwanie rozruchu (`loader>`)',
          detail: '**Przywracanie systemu** odbudowuje wyczyszczony lub uszkodzony `startup-config` / stan na `bootflash:` (`write erase` + restart lub `copy scp: startup-config`), natomiast **odzyskiwanie sprzętowe/rozruchowe** ratuje przełącznik zatrzymany na `loader>` lub `switch(boot)#` poprzez naprawę zmiennych `boot nxos` albo start z USB/TFTP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Rollback atomowy vs best-effort i Session Manager',
          detail: 'Użycie `rollback running-config checkpoint <name> atomic` wycofuje zmiany tylko wtedy, gdy cała różnica stosuje się bez błędów; `best-effort` pomija linie konfliktowe i wymaga audytu w `show rollback log exec`. Łączenie z `configure session` i `commit` zapobiega częściowo wdrożonym zmianom BGP/ACL.'
        },
        {
          title: 'Higiena zmiennych rozruchowych (`show boot` i `copy run start`)',
          detail: 'Ręczna zmiana `boot nxos bootflash:<img.bin>` w trybie konfiguracji bez wykonania `copy running-config startup-config` powoduje powrót przełącznika do starego obrazu przy kolejnym zaniku zasilania — tworząc cichy rozjazd wersji między peerami vPC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: nigdy nie uruchamiaj `install all` w celu downgrade NX-OS bez wcześniejszego usunięcia wszystkich pozycji zgłoszonych przez `show incompatibility-all nxos bootflash:<old.bin>`; wymuszony downgrade z niezgodnymi komendami nowszej wersji może wyłączyć krytyczne interfejsy lub zablokować start funkcji po restarcie. Nigdy też nie wykonuj `write erase` bez potwierdzonej kopii zewnętrznej i dostępu do konsoli OOB.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zasada doboru mechanizmu: zawsze stosuj ścieżkę o najmniejszym promieniu rażenia — `rollback running-config checkpoint` dla błędów CLI (sekundy, bez restartu), `install deactivate` dla wadliwego niezatwierdzonego SMU, downgrade `install all` (na odciążonym peerze) dla regresji OS oraz rozruch `loader>` z USB/TFTP wyłącznie przy awarii plików `bootflash:` lub zmiennych `boot nxos`.'
        }
      ],
      cliTitles: [
        'Rollback konfiguracji przez checkpoint vs walidacja przed downgrade OS (Simulated evidence)',
        'Weryfikacja zmiennych boot oraz procedura odzyskiwania z `loader>` (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show diff rollback-patch` wyświetla dokładne komendy cofające przed bezrestartowym zastosowaniem `rollback running-config ... atomic`; `show incompatibility-all` wskazuje komendy zależne od wersji przed downgrade OS; a `show boot` potwierdza zgodność zmiennych `Current` i `Config`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów odzyskiwania NX-OS: zakres, przestój i narzędzie',
        headers: ['Typ odzyskiwania', 'Co zawiodło', 'Wymaga restartu?', 'Główne narzędzie NX-OS'],
        rows: [
          ['Rollback konfiguracji', 'Błędna edycja ACL/BGP/VLAN w CLI', 'Nie (sekundy)', '`checkpoint` + `rollback running-config ... atomic`'],
          ['Downgrade oprogramowania', 'Błąd OS / regresja ruchu w nowym `.bin`', 'Tak (odciążony peer)', '`show incompatibility-all` + `install all`'],
          ['Przywracanie systemu', 'Uszkodzony `startup-config` / czysta obudowa', 'Tak / przeładowanie config', 'Zewnętrzny backup + `copy run start`'],
          ['Odzyskiwanie rozruchu', 'Uszkodzony obraz lub błędne `boot nxos`', 'Tak (konsola OOB)', '`loader> boot ...` / USB recovery + `boot nxos`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik uruchamia się ponownie na starej wersji NX-OS po teście zasilania kilka tygodni po aktualizacji',
          causes: [
            'Inżynier zmodyfikował `boot nxos` ręcznie lub pominął `copy running-config startup-config` po testach.',
            '`startup-config` nadal wskazywał na poprzedni plik `.bin`.'
          ],
          resolution: [
            'Sprawdź `show boot` (`Current Boot Variables` vs `Boot Variables on next reload`) oraz `show version`.',
            'Wyrównaj `boot nxos bootflash:<target.bin>` i wykonaj `copy running-config startup-config` na obu peerach vPC.'
          ]
        },
        {
          symptom: '`rollback running-config checkpoint <name> atomic` przerywa pracę bez wycofania uszkodzonej polityki routingu',
          causes: [
            'Funkcja (`feature bgp` lub podtryb interfejsu) zmieniła stan w sposób zgłoszony przez tryb `atomic` jako zależny.',
            'Inny operator równolegle edytował `running-config` lub przekroczono limity bufora checkpoint.'
          ],
          resolution: [
            'Uruchom `show diff rollback-patch running-config checkpoint <name>`, aby obejrzeć dokładnie kolidującą sekcję.',
            'Usuń blokującą zależność (lub oceń bezpieczeństwo przed `best-effort` + `show rollback log exec`) zamiast restartować przełącznik w ciemno.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `show incompatibility` a `show incompatibility-all` w NX-OS?',
          a: 'B1-B2: `show incompatibility` sprawdza aktualizacje do nowszych wydań, natomiast `show incompatibility-all` bada zgodność przy obniżaniu wersji do starszego wydania. Szczegóły poziomu Senior: Nowsze wersje NX-OS wprowadzają komendy i struktury binarne nieznane starszym wydaniom. `show incompatibility-all nxos bootflash:<older.bin>` skanuje bieżącą konfigurację i aktywne funkcje, aby wskazać opcje wymagające wyłączenia przed downgrade.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego po błędnej zmianie konfiguracji zawsze należy najpierw użyć `checkpoint` + `rollback running-config`, zamiast restartować przełącznik?',
          a: 'B1-B2: Rollback konfiguracji cofa błędy CLI w kilka sekund bez zrywania ruchu i bez restartu. Szczegóły poziomu Senior: Restart przełącznika Nexus kasuje ulotne logi, zrywa porty orphan/przekazywanie pakietów i i tak ładuje `startup-config` (który mógł już zapisać uszkodzoną konfigurację). `show diff rollback-patch` + `rollback ... atomic` naprawiają dryf czysto w locie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak przełącznik Nexus może po cichu wrócić do starszej wersji NX-OS miesiące po pozornie udanej ręcznej aktualizacji?',
          a: 'B1-B2: Jeśli zmienna `boot nxos` została zmieniona w bieżącej konfiguracji bez zapisu do `startup-config`. Szczegóły poziomu Senior: `show boot` pokazuje zarówno bieżące zmienne startowe, jak i zmienne na kolejny restart. Pominięcie `copy running-config startup-config` (lub pozostawienie starego pliku w `boot nxos`) tworzy ukrytą pułapkę aż do najbliższego cyklu zasilania.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy Nexus 9000 zatrzyma się w trybie `loader>`, jak najszybciej przywrócić go do pracy?',
          a: 'B1-B2: Połączyć się przez szeregową konsolę OOB, wylistować pliki na `bootflash:` i bezpośrednio uruchomić pewny obraz `.bin`. Szczegóły poziomu Senior: Z poziomu `loader>` wpisz `dir`, aby sprawdzić dostępne `.bin` na `bootflash:` (lub `usb1:`), wykonaj `boot <known-good.bin>`, a po starcie NX-OS zweryfikuj `sha512sum`, napraw `boot nxos` i wykonaj `copy running-config startup-config`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Drzewo decyzyjne odzyskiwania i ćwiczenie rollbacku',
        objectives: [
          'Dobrać najszybszy mechanizm odzyskiwania o najniższym wpływie dla 4 klas awarii',
          'Zweryfikować `show diff rollback-patch` oraz spójność `show boot`'
        ],
        steps: [
          'Przypisz 4 scenariusze awarii (błędna route-map BGP, wyciek pamięci w nowym 10.4(x), skasowany `startup-config`, zatrzymanie w `loader>`) do właściwego mechanizmu odzyskiwania.',
          'Zademonstruj użycie `show diff rollback-patch running-config checkpoint <name>` przed wykonaniem atomowego rollbacku.',
          'Wyjaśnij, dlaczego `show incompatibility-all` jest obowiązkowe przed downgrade NX-OS, a `show incompatibility` stosuje się przed upgrade.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. nx5d2a-ops-rma-hardware-replace
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-rma-hardware-replace',
    {
      title: 'Заміна обладнання та планування RMA для комутаторів Nexus 9000',
      designBrief:
        'Сплануйте безпомилкову заміну шасі/FRU Cisco Nexus 9000 за RMA: готовність зовнішніх бекапів і ліцензій, перевірка повітряних потоків/PSU, маркування оптичних портів і попередня стендова підготовка vPC peer.',
      overview:
        'Заміна несправного шасі, супервізора, лінійної карти або блоку живлення **Cisco Nexus 9000** під тиском аварії перетворюється на катастрофу, якщо запасний модуль приходить із невідповідним напрямком повітря, без ліцензій або на іншій версії NX-OS, ніж у живого vPC peer. Ефективне **планування RMA** підтримує щоденні зовнішні бекапи, фіксує точні PID/серійні номери та **port-side exhaust (PSE) проти port-side intake (PSI)**, готує заміну на стенді через `mgmt0`/консоль *до* підключення Peer-Link чи vPC-портів і перевіряє `delay restore` та паритет до прийому трафіку.',
      keyConcepts: [
        {
          term: 'Готовність до RMA: конфігурації, checkpoint та Smart Licensing',
          detail: 'Підтримуйте автоматизовані щоденні зовнішні бекапи `show running-config`, інвентар серійних номерів (`show inventory`) і записи **Smart Licensing / CSSM** чи офлайн-ліцензій PLR/SLR, щоб нове шасі не втратило ліцензовані функції.'
        },
        {
          term: 'Фізична та екологічна звірка (повітряні потоки, PSU й оптика)',
          detail: 'Перевіряйте точні суфікси PID (`-B` / PSE проти `-F` / PSI для вентиляторів і PSU), потужність і кабелі AC/DC PSU (`C13`/`C15`/`C19`), рейки стійки та сумісність трансиверів до відвантаження. Змішування PSI і PSE вентиляторів чи PSU викликає тривоги `Fan/PSU airflow mismatch` та перегрів.'
        },
        {
          term: 'Послідовність RMA для vPC peer (підготовка на стенді до кабелювання)',
          detail: 'Ніколи не втикайте чистий або іншоверсійний RMA-комутатор напряму в живий vPC Peer-Link! Спершу підготуйте RMA-вузол на стенді через консоль/`mgmt0`: вирівняйте точні версії NX-OS та EPLD із живим peer, перевірте `show license usage`, залийте цільовий конфіг (тримаючи Peer-Link і vPC-інтерфейси в `shutdown`), звірте параметри і лише потім монтуйте, кабелюйте та піднімайте Peer-Keepalive -> Peer-Link -> vPC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна карти портів і оптичного патчингу',
          detail: 'Промаркуйте кожен оптичний/DAC-кабель з обох кінців перед відключенням несправного комутатора та збережіть `show interface description`, `show cdp neighbors` / `show lldp neighbors` і `show port-channel summary`. Переплутані `Eth1/49` і `Eth1/50` або порти Peer-Link під час стресової заміни спричиняють стани LACP `(I)` individual або петлі STP.'
        },
        {
          title: 'Роль vPC, `auto-recovery` і `delay restore` під час заміни',
          detail: 'Поки Peer-2 несправний або замінюється, живий Peer-1 працює як `operational primary`. Коли підготовлений на стенді RMA Peer-2 приєднується через Peer-Keepalive і Peer-Link, невитісняльний вибір лишає Peer-1 у ролі Primary, а таймер `delay restore` на Peer-2 утримує порти vPC до стабілізації BGP/SVI/MAC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: ніколи не підключайте неналаштований чи з іншою версією NX-OS RMA-комутатор напряму до активного vPC Peer-Link або робочих LACP-звʼязок серверів — завантаження заводської конфігурації або розбіжність параметрів STP/vPC здатні створити чорну діру або небажане переобрання STP Root. Також ніколи не змішуйте вентилятори/PSU PSE та PSI в одному шасі Nexus.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і локалізація: тримайте живий vPC peer недоторканим зі 100% двоплечових навантажень протягом усієї підготовки RMA. Якщо після підключення кабелів на RMA peer виникають помилки Type-1, відсутні VLAN або сплески L1 `CRC`, негайно виконайте `shutdown` на Peer-Link і vPC-портах RMA-комутатора (зберігаючи Peer-1 ізольованим і стабільним) для усунення проблеми офлайн.'
        }
      ],
      cliTitles: [
        'Перед-RMA збір інвентарю, ліцензій і карти підключень (Simulated evidence)',
        'Стендова перевірка RMA перед підключенням Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show inventory` і `show environment` підтверджують точний PID шасі, серійний номер та узгоджений напрямок потоку вентиляторів/PSU; на підготовленому RMA peer `show version` збігається з релізом живого peer, а `show vpc brief` і `show vpc consistency-parameters global` чисто проходять перевірку паритету після підняття Peer-Link.',
      comparisonTable: {
        title: 'Послідовність RMA Nexus 9000: ризикована заміна в стійці проти стендової підготовки',
        headers: ['Етап', 'Спонтанна заміна в стійці (високий ризик)', 'Стендова підготовка RMA (рекомендовано)'],
        rows: [
          ['Паритет ОС / EPLD', 'Виявляється лише після включення Peer-Link', 'Узгоджується на стенді через консоль/`mgmt0` до монтажу'],
          ['Заливка конфігурації', 'Копіпаст по консолі з увімкненими портами', 'Застосовується й аудитується з ізольованими vPC/аплінками'],
          ['Перевірка повітря / PSU', 'Помічається за аварією перегріву після старту', 'Звіряється за PID (`-B`/`-F`) і `show environment` до стійки'],
          ['Порядок підключення', 'Випадкове втикання кабелів', 'Peer-Keepalive -> Peer-Link -> L3-аплінки -> порти vPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'RMA Nexus 93180YC-FX3 чисто стартує на стенді, але при подачі живлення записує критичну помилку airflow mismatch і розкручує вентилятори на 100%',
          causes: [
            'Замінні модулі вентиляторів або PSU мають невідповідний SKU повітряного потоку (змішано port-side intake і port-side exhaust).',
            'Інженер на майданчику переставив старі PSU одного напрямку в нове RMA-шасі з вентиляторами протилежного напрямку.'
          ],
          resolution: [
            'Виконайте `show environment fan` та `show environment power`, щоб виявити невідповідний FRU PID/напрямок потоку.',
            'Забезпечте однаковий напрямок потоку всіх модулів вентиляторів і PSU під гарячий/холодний коридор стійки (`PSE` або `PSI`) до монтажу.'
          ]
        },
        {
          symptom: 'Після монтажу RMA vPC peer і підключення всіх кабелів vPC лишаються призупиненими, а сервери втрачають половину смуги LACP',
          causes: [
            'RMA-комутатор підключили до відновлення повної конфігурації або до узгодження `vpc domain` / `system-mac` / `peer-switch` із живим peer.',
            'Оптичні патч-корди переплутали між `Eth1/49` та `Eth1/50` відносно мапінгу port-channel на живому peer.'
          ],
          resolution: [
            'Перевірте `show vpc brief`, `show vpc consistency-parameters global` та `show lldp neighbors` на обох peer.',
            'Ізолюйте vPC-порти RMA-комутатора, вирівняйте версію NX-OS/домен/параметри Type-1 і фізичну карту портів, потім підніміть спершу Peer-Keepalive і Peer-Link.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ніколи не можна підключати заводський RMA-комутатор Nexus напряму до живого vPC Peer-Link без підготовки на стенді?',
          a: 'B1-B2: Тому що порожній або іншоверсійний комутатор може зламати живий домен vPC, спровокувати проблеми STP або втратити трафік на підключених портах. Детальніше рівня Senior: Стендова підготовка через консоль/`mgmt0` дає змогу оновити/знизити NX-OS та EPLD до версії живого peer, відновити ліцензії й очищену конфігурацію, перевірити `show boot` і тримати порти Peer-Link/vPC під контролем до вирівнювання Peer-Keepalive і параметрів консистентності.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо в замінному шасі Nexus змішати вентилятори або блоки живлення port-side intake (PSI) і port-side exhaust (PSE)?',
          a: 'B1-B2: Комутатор генерує тривоги невідповідності повітряного потоку, виводить вентилятори на максимум і ризикує перегрітися чи вимкнутися. Детальніше рівня Senior: Nexus 9000 вимагають однакового напрямку потоку для всіх вентиляторів і PSU відповідно до схеми гарячих/холодних коридорів ЦОД (`show environment fan` / `power`). Завжди звіряйте суфікси PID усіх FRU до інсталяції.',
          difficulty: 'Senior'
        },
        {
          q: 'У якому фізичному та логічному порядку слід підключати лінки при поверненні підготовленого RMA vPC peer у продакшн?',
          a: 'B1-B2: Спершу OOB management і Peer-Keepalive, далі Peer-Link, потім L3-аплінки і наостанок серверні порти vPC. Детальніше рівня Senior: Підняття Peer-Keepalive до Peer-Link виключає невизначеність split-brain; підключення L3-аплінків до завершення таймера `delay restore` гарантує збіжність таблиць маршрутизації та SVI перед тим, як хости почнуть надсилати трафік через відновлений peer.',
          difficulty: 'Principal'
        },
        {
          q: 'Які ліцензійні та конфігураційні сюрпризи найчастіше затримують відновлення за RMA за відсутності попередньої документації?',
          a: 'B1-B2: Відсутність зовнішніх бекапів, забуті права Smart License та немарковані кабелі до портів. Детальніше рівня Senior: Без серійних номерів із `show inventory`, процедур перевипуску ліцензій CSSM/SLR і точних карт `show lldp neighbors` / `show interface description` інженери витрачають години на відновлення проводки port-channel та функціональних ліцензій (`LAN_ENTERPRISE_SERVICES_PKG`) під час активного P1.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ранбук стендової підготовки та введення RMA vPC peer',
        objectives: [
          'Побудувати безпростійний чек-лист заміни vPC peer',
          'Перевірити узгодження повітряного потоку, ліцензування, паритету ОС і порядку кабелювання'
        ],
        steps: [
          'Перелічіть усі артефакти, які мають зберігатися поза комутатором до виходу обладнання з ладу (бекап конфігу, ліцензійний токен, карта кабелів, серійний інвентар).',
          'Опишіть 6-крокову процедуру стендової підготовки RMA Nexus 9300 перед перенесенням у робочу стійку.',
          'Задайте точний порядок підключення кабелів (OOB `mgmt0` -> Peer-Keepalive -> Peer-Link -> L3-аплінки -> порти vPC) і обґрунтуйте його.'
        ]
      }
    },
    {
      title: 'Wymiana sprzętu i planowanie RMA dla przełączników Nexus 9000',
      designBrief:
        'Zaplanuj bezbłędną wymianę RMA obudowy lub FRU Cisco Nexus 9000 obejmującą gotowość kopii konfiguracji i licencji, weryfikację kierunku nawiewu/PSU, mapowanie portów optycznych i wstępne przygotowanie peera vPC.',
      overview:
        'Wymiana uszkodzonej obudowy, superwizora, karty liniowej lub zasilacza **Cisco Nexus 9000** pod presją awarii staje się katastrofą, gdy zapasowa jednostka dociera ze złym kierunkiem przepływu powietrza, bez licencji lub z inną wersją NX-OS niż działający peer vPC. Skuteczne **planowanie RMA** utrzymuje codzienne kopie poza urządzeniem, dokumentuje dokładne PID/numery seryjne oraz warianty **port-side exhaust (PSE) vs port-side intake (PSI)**, przygotowuje jednostkę zapasową na stanowisku testowym przez `mgmt0`/konsolę *przed* wpięciem Peer-Link czy portów vPC i weryfikuje `delay restore` przed dopuszczeniem ruchu.',
      keyConcepts: [
        {
          term: 'Gotowość przed-RMA: konfiguracje, checkpointy i Smart Licensing',
          detail: 'Utrzymuj automatyczne codzienne kopie `show running-config` poza przełącznikiem, rejestr numerów seryjnych (`show inventory`) oraz dane uprawnień **Smart Licensing / CSSM** lub licencji offline PLR/SLR, aby nowa obudowa nie utraciła licencjonowanych funkcji.'
        },
        {
          term: 'Weryfikacja fizyczna i środowiskowa (nawiew, PSU i optyka)',
          detail: 'Sprawdź dokładne przyrostki PID (`-B` / PSE vs `-F` / PSI dla wentylatorów i zasilaczy PSU), moc i kable zasilające AC/DC (`C13`/`C15`/`C19`), szyny montażowe oraz listę zgodności transceiverów przed wysyłką. Mieszanie wentylatorów lub PSU PSI i PSE wywołuje alarmy `Fan/PSU airflow mismatch` oraz przegrzewanie.'
        },
        {
          term: 'Sekwencjonowanie RMA dla peera vPC (staging przed okablowaniem)',
          detail: 'Nigdy nie podłączaj pustego lub niezgodnego wersyjnie przełącznika RMA bezpośrednio do działającego vPC Peer-Link! Najpierw przygotuj jednostkę RMA na stole przez konsolę/`mgmt0`: wyrównaj wersję NX-OS i EPLD do działającego peera, zweryfikuj `show license usage`, wgraj docelową konfigurację (utrzymując porty Peer-Link i vPC w `shutdown`), sprawdź spójność i dopiero potem zamontuj w szafie, podłączając kolejno Peer-Keepalive -> Peer-Link -> vPC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina mapowania portów i krosowania optycznego',
          detail: 'Oznacz każdy przewód światłowodowy/DAC po obu stronach przed odpięciem uszkodzonego przełącznika i zapisz `show interface description`, `show cdp neighbors` / `show lldp neighbors` oraz `show port-channel summary`. Zamiana `Eth1/49` z `Eth1/50` lub portów Peer-Link w stresie podczas wymiany wywołuje błędy LACP `(I)` individual albo pętle STP.'
        },
        {
          title: 'Rola vPC, `auto-recovery` i `delay restore` podczas wymiany',
          detail: 'Gdy Peer-2 jest uszkodzony lub wymieniany, ocalały Peer-1 działa jako `operational primary`. Po dołączeniu przygotowanego RMA Peer-2 przez Peer-Keepalive i Peer-Link niewywłaszczeniowy wybór pozostawia Peer-1 jako Primary, a timer `delay restore` na Peer-2 wstrzymuje porty vPC do ustabilizowania BGP/SVI/MAC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: nigdy nie podłączaj nieskonfigurowanego lub niezgodnego wersyjnie przełącznika RMA bezpośrednio do aktywnego vPC Peer-Link ani żywych wiązek LACP serwerów — uruchomienie z konfiguracją fabryczną lub rozjazdem parametrów STP/vPC może wywołać czarną dziurę lub przejęcie STP Root. Nigdy też nie mieszaj wentylatorów/PSU PSE i PSI w jednej obudowie Nexus.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i izolacja: utrzymuj działającego peera vPC bez zmian, obsługując 100% ruchu dwukablowego podczas całego przygotowania RMA. Jeśli nowo okablowany peer RMA zgłosi błędy spójności Type-1, brakujące VLAN lub skoki L1 `CRC` po podniesieniu Peer-Link, natychmiast wykonaj `shutdown` na portach Peer-Link i vPC przełącznika RMA (pozostawiając Peer-1 odizolowany i stabilny), aby usunąć błąd offline.'
        }
      ],
      cliTitles: [
        'Zbiór inwentarza, licencji i okablowania przed RMA (Simulated evidence)',
        'Weryfikacja stanowiskowa RMA przed podpięciem Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show inventory` i `show environment` potwierdzają dokładny PID obudowy, numer seryjny i spójny kierunek nawiewu wentylatorów/PSU; na przygotowanym peerze RMA `show version` odpowiada wydaniu działającego peera, a `show vpc brief` + `show vpc consistency-parameters global` przechodzą kontrolę parzystości po podniesieniu Peer-Link.',
      comparisonTable: {
        title: 'Sekwencja RMA Nexus 9000: ryzykowna wymiana w szafie vs przygotowanie na stanowisku',
        headers: ['Etap', 'Wymiana ad-hoc w szafie (wysokie ryzyko)', 'Przygotowany workflow RMA (zalecany)'],
        rows: [
          ['Zgodność OS / EPLD', 'Wykrywana dopiero po spięciu Peer-Link', 'Wyrównana na stole przez konsolę/`mgmt0` przed montażem'],
          ['Wgrywanie konfiguracji', 'Wklejane po porcie szeregowym przy aktywnych portach', 'Wgrane i sprawdzone z odizolowanymi portami vPC/uplink'],
          ['Kontrola nawiewu i PSU', 'Zauważana po alarmie termicznym po starcie', 'Zweryfikowana przez PID (`-B`/`-F`) i `show environment` przed szafą'],
          ['Kolejność podłączania', 'Przypadkowe wpinanie kabli', 'Peer-Keepalive -> Peer-Link -> uplinki L3 -> porty vPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jednostka RMA Nexus 93180YC-FX3 startuje poprawnie na stole, lecz przy włączeniu loguje krytyczny błąd airflow mismatch i rozpędza wentylatory na 100%',
          causes: [
            'Zapasowe moduły wentylatorów lub PSU mają niezgodne SKU kierunku powietrza (mieszanka port-side intake i port-side exhaust).',
            'Technik na miejscu przełożył stare zasilacze PSU jednego kierunku do nowej obudowy RMA z wentylatorami o przeciwnym kierunku.'
          ],
          resolution: [
            'Uruchom `show environment fan` i `show environment power`, aby zidentyfikować niezgodny PID FRU / kierunek nawiewu.',
            'Upewnij się, że wszystkie moduły wentylatorów i zasilacze PSU odpowiadają orientacji zimnego/gorącego korytarza szafy (`PSE` vs `PSI`) przed montażem.'
          ]
        },
        {
          symptom: 'Po zamontowaniu peera RMA vPC i wpięciu wszystkich kabli porty vPC pozostają zawieszone, a serwery tracą połowę pasma LACP',
          causes: [
            'Przełącznik RMA został okablowany przed wgraniem pełnej konfiguracji lub uzgodnieniem ustawień `vpc domain` / `system-mac` / `peer-switch` z działającym peerem.',
            'Kable światłowodowe zostały zamienione między `Eth1/49` a `Eth1/50` względem mapowania port-channel ocalałego peera.'
          ],
          resolution: [
            'Sprawdź `show vpc brief`, `show vpc consistency-parameters global` oraz `show lldp neighbors` na obu peerach.',
            'Odizoluj porty vPC przełącznika RMA, wyrównaj wersję NX-OS/domenę/parametry Type-1 oraz fizyczną mapę portów, a następnie podnieś najpierw Peer-Keepalive i Peer-Link.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nigdy nie należy wpinać fabrycznie czystego przełącznika RMA Nexus bezpośrednio w działający vPC Peer-Link przed przygotowaniem go na stole?',
          a: 'B1-B2: Ponieważ pusty lub niezgodny wersyjnie przełącznik może zakłócić żywą domenę vPC, wywołać problemy STP albo wyciąć ruch na podłączonych portach. Szczegóły poziomu Senior: Przygotowanie na stanowisku przez konsolę/`mgmt0` pozwala zaktualizować/obniżyć NX-OS i EPLD do wersji ocalałego peera, odtworzyć licencje i oczyszczoną konfigurację, zweryfikować `show boot` oraz utrzymać kontrolę nad portami Peer-Link/vPC aż do zgodności Peer-Keepalive i spójności parametrów.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli w wymienianej obudowie Nexus pomiesza się wentylatory lub zasilacze port-side intake (PSI) i port-side exhaust (PSE)?',
          a: 'B1-B2: Przełącznik zgłosi sprzętowy alarm niezgodności przepływu powietrza, wymusi maksymalne obroty wentylatorów i grozi przegrzaniem lub wyłączeniem. Szczegóły poziomu Senior: Przełączniki Nexus 9000 wymagają jednolitego kierunku nawiewu we wszystkich tackach wentylatorów i PSU dopasowanego do układu gorącego/zimnego korytarza DC (`show environment fan` / `power`). Zawsze sprawdzaj przyrostki PID wszystkich FRU przed montażem.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej kolejności fizycznej i logicznej należy podłączać łącza podczas włączania przygotowanego peera RMA vPC z powrotem do produkcji?',
          a: 'B1-B2: Najpierw zarządzanie OOB i Peer-Keepalive, potem Peer-Link, następnie uplinki L3 i na końcu serwerowe porty vPC. Szczegóły poziomu Senior: Zestawienie Peer-Keepalive przed Peer-Link zapobiega niepewności split-brain; podniesienie uplinków L3 przed zwolnieniem portów vPC przez `delay restore` gwarantuje zbieżność tablic routingu i interfejsów SVI zanim hosty zaczną wysyłać ruch przez odtworzonego peera.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie niespodzianki licencyjne i konfiguracyjne najczęściej opóźniają odzyskiwanie po RMA przy braku dokumentacji?',
          a: 'B1-B2: Brak kopii zapasowych poza urządzeniem, zapomniane uprawnienia Smart License oraz nieopisane kable na portach. Szczegóły poziomu Senior: Bez numerów seryjnych z `show inventory`, procedur przenoszenia licencji CSSM/SLR oraz dokładnych map `show lldp neighbors` / `show interface description` inżynierowie tracą godziny na odtwarzanie wiązek port-channel i licencji funkcji (`LAN_ENTERPRISE_SERVICES_PKG`) w trakcie trwania P1.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Runbook przygotowania stanowiskowego i wdrożenia RMA peera vPC',
        objectives: [
          'Zbudować bezprzerwową listę kontrolną wymiany peera vPC',
          'Zweryfikować spójność nawiewu, licencjonowania, wersji OS i kolejności okablowania'
        ],
        steps: [
          'Wypisz wszystkie artefakty, które muszą istnieć poza przełącznikiem zanim ulegnie awarii (kopia konfiguracji, uprawnienia licencji, mapa kabli, rejestr seryjny).',
          'Opisz 6-etapową procedurę przygotowania jednostki RMA Nexus 9300 na stanowisku testowym przed przeniesieniem do szafy produkcyjnej.',
          'Określ dokładną kolejność wpinania przewodów (OOB `mgmt0` -> Peer-Keepalive -> Peer-Link -> uplinki L3 -> porty vPC) wraz z uzasadnieniem.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. nx5d2a-ops-congestion-perf-tshoot
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-congestion-perf-tshoot',
    {
      title: 'Діагностика перевантажень, мікросплесків і деградації продуктивності у продакшені',
      designBrief:
        'Локалізуйте втрати пакетів і стрибки хвостової затримки в робочих Nexus 9000, зіставляючи апаратні дропи черг egress, піки спільного буфера, пауза-кадри QoS/PFC, дропи CoPP і безпечні захоплення `ethanalyzer`.',
      overview:
        'Проблеми продуктивності застосунків у фабриках Nexus 9000 рідко виглядають як постійне 100% завантаження лінка. Натомість інженери стикаються із **субсекундними мікросплесками**, **звуженням швидкостей (fan-in 100G -> 25G/10G)**, **відкиданням у чергах QoS**, **поширенням пауза-кадрів PFC** або **обмеженням CoPP** на фоні спокійних усереднених графіків. Швидке розвʼязання вимагає відокремити **апаратні буферні дропи ASIC** (`show queuing interface`, `show hardware internal buffer info pkt-stats`) від **фізичних помилок L1 CRC** і точкового аналізу `ethanalyzer` без перевантаження CPU супервізора.',
      keyConcepts: [
        {
          term: 'Апаратні дропи черг проти середньої утилізації лінка',
          detail: 'Порт 25G із середнім завантаженням 15% за 5 хвилин може губити тисячі пакетів усередині 20-мілісекундних сплесків паралельного читання зі сховищ чи RPC. Команди `show queuing interface Ethernet1/x` (`Tx Pkts`, `Tx Dropped Pkts`, `WRED/ECN`) та `show interface counters detailed` відділяють реальне вичерпання буфера від фізичного шуму.'
        },
        {
          term: 'Кадри паузи (`802.3x` / `802.1Qbb` PFC) і блокування Head-of-Line',
          detail: 'Коли черги RoCEv2 чи lossless-сховища генерують безперервні пауза-кадри (`RxPPP` / `TxPPP` у `show interface priority-flow-control`), один завислий NIC може заморозити черги на вищих spine/leaf — викликаючи каскадні затримки на сторонніх потоках, якщо не активовано **PFC Watchdog**.'
        },
        {
          term: 'Хірургічне використання `ethanalyzer` (`inband` проти SPAN для data plane)',
          detail: '`ethanalyzer local interface inband` перехоплює **лише трафік, спрямований до/з CPU супервізора** (ARP, BGP, LACP, ICMP на IP комутатора, CoPP-пакети) — він **не бачить** звичайних пакетів data plane, що комутуються в ASIC! Для аналізу транзитного трафіку серверів без навантаження на CPU використовуйте апаратний **SPAN / ERSPAN** на зовнішній колектор.'
        }
      ],
      architectureDetails: [
        {
          title: 'Класифікація QoS, довіра DSCP та голодування черг',
          detail: 'Перевіряйте `show policy-map interface Ethernet1/x type queuing` та `show policy-map system type qos`. Неправильна класифікація DSCP або монополізація трафіком strict-priority може викликати голодування стандартних черг (`q-default`) під час сплесків, навіть якщо загальна смуга порту не зайнята повністю.'
        },
        {
          title: 'Захист CoPP проти легітимних сплесків control plane',
          detail: 'Якщо скарги на продуктивність повʼязані з повільною збіжністю BGP, затримками ARP чи гальмуванням SSH замість пропускної здатності, перевірте `show policy-map interface control-plane` на лічильники `violated` у класах ARP, glean чи маршрутизації.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: запуск нефільтрованого `ethanalyzer` без `limit-captured-frames` або фільтрів (`capture-filter`) здатен перевантажити CPU супервізора під час штормів control plane. Так само ввімкнення `SPAN` / `ERSPAN` на перевантажених 100G/400G аплінках або вимкнення PFC Watchdog на активних портах RoCEv2/FCoE може посилити втрати пакетів у продакшені.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і локалізація: створіть `checkpoint pre-qos-tshoot` перед зміною черг QoS, WRED/ECN або параметрів PFC watchdog. Видаляйте тимчасові сесії захоплення `monitor session` одразу після аналізу (`no monitor session <id>`), а якщо нова політика QoS/ECN погіршує хвостові дропи, чисто поверніться через `rollback running-config checkpoint pre-qos-tshoot atomic`.'
        }
      ],
      cliTitles: [
        'Тріаж апаратних дропів черг, піків буфера та пауза-кадрів PFC (Simulated evidence)',
        'Інспекція CoPP і безпечне обмежене захоплення `ethanalyzer` (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show queuing interface` ізолює точні показники `dropped` проти `ECN-marked` по кожній черзі, `show interface priority-flow-control` виявляє сплески пауза-кадрів `RxPPP`/`TxPPP` у разі зависання хоста, а обмежений `ethanalyzer` підтверджує кадри control plane на супервізорі без стрибка CPU.',
      comparisonTable: {
        title: 'Сигнатури дропів і затримок на Nexus 9000: від лічильника до першопричини',
        headers: ['Спостережувана сигнатура', 'Домен несправності', 'Головна команда перевірки', 'Напрямок усунення'],
        rows: [
          ['Зростання `CRC` / `Stomped-CRC`', 'Оптика L1 / оптичний патч', '`show interface transceiver details`', 'Почистити/перепідключити чи замінити SFP/QSFP і волокно'],
          ['`OutDiscards` / дропи черг, 0 `CRC`', 'Мікросплеск egress / звуження швидкості', '`show queuing interface`', 'Увімкнути ECN/AFD, підняти лінк хоста, розширити ECMP'],
          ['Стрибок `RxPPP` / `TxPPP`, зупинка потоку', 'Шторм пауз PFC / завислий NIC', '`show queuing pfc-queue`', 'Увімкнути PFC Watchdog; ізолювати несправний NIC'],
          ['Дропи CoPP `violated` + CPU `netstack`', 'Флуд пакетів на control plane', '`show policy-map interface control-plane`', 'Обмежений `ethanalyzer`; заблокувати джерело флуду']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Бази даних і вузли сховища фіксують регулярні стрибки затримки p99 кожні кілька хвилин, тоді як CPU комутатора 8%, а середнє навантаження порту в SNMP — 22%',
          causes: [
            'Паралельне читання зі сховища або звуження 100G -> 25G створює субсекундні мікросплески, що перевищують пороги черги egress.',
            'Типове tail-drop буферизування без ECN/AFD змушує TCP входити в таймаути замість плавного зниження швидкості відправниками.'
          ],
          resolution: [
            'Зніміть `show queuing interface` та `show hardware internal buffer info pkt-stats` під час вікна сплесків, щоб зафіксувати прирости `dropped` і пікову заповненість буфера.',
            'Увімкніть WRED/ECN + AFD/DPP у політиці черг або оновіть вузькі 10G/25G лінки серверів / додайте канали в LACP.'
          ]
        },
        {
          symptom: 'Інженер запускає `ethanalyzer local interface inband` для діагностики повільного SMB/iSCSI між двома серверами й бачить нуль серверних пакетів',
          causes: [
            'Хибне розуміння архітектури NX-OS: транзитний трафік між серверами комутується суто в апаратному ASIC Cloud Scale і не потрапляє на CPU супервізора.',
            '`ethanalyzer local interface inband` перехоплює лише службові пакети та винятки, спрямовані в CPU.'
          ],
          resolution: [
            'Перевірте апаратні відкидання через `show queuing interface` і `show interface counters errors`.',
            'Налаштуйте тимчасову апаратну сесію `monitor session` (SPAN або ERSPAN) для дзеркалювання транзитного трафіку на зовнішній аналізатор.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `ethanalyzer local interface inband` не показує звичайний TCP-трафік між серверами на Nexus 9000?',
          a: 'B1-B2: Тому що `ethanalyzer` бачить лише пакети, доставлені на CPU площини керування комутатора, тоді як серверний трафік пересилається напряму в ASIC. Детальніше рівня Senior: Inband-захоплення перехоплює тільки CPU-пакети (ARP, BGP, OSPF, LACP, ICMP до комутатора, CoPP-трафік). Щоб побачити транзитні потоки data plane без перевантаження супервізора, слід використовувати апаратний SPAN або ERSPAN (`monitor session`).',
          difficulty: 'Senior'
        },
        {
          q: 'Як довести, чи викликана втрата пакетів брудним волокном, чи перевантаженням буфера на виході?',
          a: 'B1-B2: Брудне волокно породжує помилки `CRC` на вході, тоді як мікросплески викликають відкидання черг `OutDiscards` на виході за нульових `CRC`. Детальніше рівня Senior: Спершу перевірте `show interface counters errors` та `show interface transceiver details` на фізичні `CRC`/`FCS` і потужність DOM Rx; далі зніміть `show queuing interface` і `show hardware internal buffer info pkt-stats` для підтвердження буферних tail-drop під час сплесків.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке шторм пауз PFC і як PFC Watchdog захищає решту фабрики?',
          a: 'B1-B2: Несправний пристрій постійно надсилає пауза-кадри, зупиняючи передачу на вищих комутаторах, доки PFC Watchdog не перерве блокування. Детальніше рівня Senior: IEEE 802.1Qbb PFC призупиняє окремі черги CoS замість відкидання пакетів; якщо NIC зависає у стані XOFF, тиск поширюється по кроках через фабрику (`RxPPP`/`TxPPP` різко зростають). PFC Watchdog виявляє черги, заморожені довше за `watch-dog-interval`, і тимчасово відкидає кадри, щоб зняти взаємоблокування.',
          difficulty: 'Principal'
        },
        {
          q: 'Які захисні параметри завжди мають супроводжувати запуск `ethanalyzer` на живому Nexus у продакшені?',
          a: 'B1-B2: Обовʼязково обмежуйте захоплення через `limit-captured-frames` і точний `capture-filter`, щоб не перевантажити CPU комутатора. Детальніше рівня Senior: Необмежений `ethanalyzer` під час шторму control plane витрачає CPU супервізора та I/O диска. Завжди задавайте ліміт кадрів (`limit-captured-frames 100`), BPF `capture-filter` і не залишайте активні трасування без нагляду.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab / Лабораторна: Діагностика мікросплесків, PFC та меж `ethanalyzer`',
        objectives: [
          'Розрізняти апаратні дропи ASIC і дропи CoPP на супервізорі',
          'Безпечно застосовувати `ethanalyzer` лише для CPU-трафіку та SPAN для транзитного трафіку'
        ],
        steps: [
          'Порівняйте `show interface counters errors`, `show queuing interface`, `show interface priority-flow-control` та `show policy-map interface control-plane`, сформувавши 4-гілкове дерево тріажу.',
          'Поясніть, чому `ethanalyzer local interface inband` завжди потребує `limit-captured-frames` і чому він не бачить звичайні потоки серверів через ASIC.',
          'Опишіть кроки відкату після тимчасової сесії ERSPAN або тестової політики QoS ECN.'
        ]
      }
    },
    {
      title: 'Diagnostyka przeciążeń, mikroburstów i spadków wydajności w produkcji',
      designBrief:
        'Izoluj produkcyjne straty pakietów i skoki opóźnień na Nexus 9000, korelując sprzętowe odrzucenia kolejek wyjściowych, szczyty współdzielonego bufora, ramki pauzy QoS/PFC, odrzucenia CoPP oraz bezpieczne przechwytywanie `ethanalyzer`.',
      overview:
        'Spowolnienia aplikacji w produkcyjnych sieciach Nexus 9000 rzadko wyglądają jak ciągłe 100% wysycenie łącza. Zamiast tego inżynierowie napotykają **subsekundowe mikrobursty**, **zwężenia prędkości (fan-in 100G -> 25G/10G)**, **odrzucenia kolejek QoS**, **propagację ramek pauzy PFC** lub **limitowanie CoPP** przy spokojnych średnich wykresach obciążenia. Szybkie rozwiązanie wymaga oddzielenia **sprzętowych odrzuceń bufora ASIC** (`show queuing interface`, `show hardware internal buffer info pkt-stats`) od **błędów fizycznych L1 CRC** oraz precyzyjnej inspekcji `ethanalyzer` bez przeciążania CPU superwizora.',
      keyConcepts: [
        {
          term: 'Sprzętowe odrzucenia kolejek vs średnia utylizacja łącza',
          detail: 'Port 25G obciążony średnio w 15% w oknie 5-minutowym potrafi gubić tysiące pakietów podczas 20-milisekundowych pików równoległego odczytu ze storage lub RPC. Komendy `show queuing interface Ethernet1/x` (`Tx Pkts`, `Tx Dropped Pkts`, `WRED/ECN`) i `show interface counters detailed` odróżniają realne wyczerpanie bufora od szumu warstwy fizycznej.'
        },
        {
          term: 'Ramki pauzy (`802.3x` / `802.1Qbb` PFC) i blokady Head-of-Line',
          detail: 'Gdy kolejki storage lub RoCEv2 emitują ciągłe ramki pauzy (`RxPPP` / `TxPPP` w `show interface priority-flow-control`), pojedyncza zawieszona karta NIC może zamrozić kolejki na wyższych przełącznikach spine/leaf — wywołując kaskadowe opóźnienia dla innych przepływów, o ile nie działa **PFC Watchdog**.'
        },
        {
          term: 'Chirurgiczne użycie `ethanalyzer` (`inband` vs SPAN dla data plane)',
          detail: '`ethanalyzer local interface inband` przechwytuje **wyłącznie ruch kierowany do/z CPU superwizora** (ARP, BGP, LACP, ICMP na IP przełącznika, pakiety CoPP) — **nie widzi** zwykłych pakietów data plane przełączanych w ASIC! Do badania tranzytowego ruchu serwerów bez obciążania CPU używaj sprzętowego **SPAN / ERSPAN** na zewnętrzny kolektor.'
        }
      ],
      architectureDetails: [
        {
          title: 'Klasyfikacja QoS, zaufanie DSCP i głodzenie kolejek',
          detail: 'Sprawdzaj `show policy-map interface Ethernet1/x type queuing` i `show policy-map system type qos`. Błędne mapowanie DSCP lub dominacja kolejki strict-priority może głodzić kolejki domyślne (`q-default`) podczas skoków ruchu, mimo dostępnej łącznej przepustowości portu.'
        },
        {
          title: 'Ochrona CoPP vs uzasadnione skoki ruchu control plane',
          detail: 'Jeśli zgłoszenia wydajnościowe dotyczą wolnej zbieżności BGP, opóźnień ARP lub zacinania SSH zamiast przepustowości masowej, sprawdź `show policy-map interface control-plane` pod kątem liczników `violated` w klasach ARP, glean lub routingu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: uruchomienie niefiltrowanego `ethanalyzer` bez `limit-captured-frames` lub filtrów (`capture-filter`) potrafi wysycić CPU superwizora w trakcie burz control plane. Podobnie aktywacja `SPAN` / `ERSPAN` na obciążonych uplinkach 100G/400G lub wyłączenie PFC Watchdog na aktywnych portach RoCEv2/FCoE może spotęgować straty pakietów na produkcji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i izolacja: utwórz `checkpoint pre-qos-tshoot` przed modyfikacją kolejek QoS, WRED/ECN lub progów PFC watchdog. Usuwaj tymczasowe sesje przechwytywania `monitor session` natychmiast po diagnozie (`no monitor session <id>`), a jeśli nowa polityka QoS/ECN pogarsza odrzucenia końcowe, wycofaj ją czysto przez `rollback running-config checkpoint pre-qos-tshoot atomic`.'
        }
      ],
      cliTitles: [
        'Triaż sprzętowych odrzuceń kolejek, szczytów bufora i ramek pauzy PFC (Simulated evidence)',
        'Inspekcja CoPP oraz bezpieczne ograniczone przechwytywanie `ethanalyzer` (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show queuing interface` wyodrębnia dokładne liczniki `dropped` vs `ECN-marked` dla każdej kolejki, `show interface priority-flow-control` ujawnia skoki ramek pauzy `RxPPP`/`TxPPP` przy zawieszonym hoście, a ograniczony `ethanalyzer` potwierdza ramki control plane na superwizorze bez skoku CPU.',
      comparisonTable: {
        title: 'Sygnatury odrzuceń i opóźnień na Nexus 9000: od licznika do przyczyny źródłowej',
        headers: ['Obserwowana sygnatura', 'Domena usterki', 'Główna komenda weryfikacyjna', 'Kierunek naprawy'],
        rows: [
          ['Rosnące `CRC` / `Stomped-CRC`', 'Optyka L1 / kros światłowodowy', '`show interface transceiver details`', 'Wyczyścić/przepiąć lub wymienić SFP/QSFP i włókno'],
          ['`OutDiscards` / dropy kolejek, 0 `CRC`', 'Mikroburst egress / zwężenie prędkości', '`show queuing interface`', 'Strojony ECN/AFD, wyższy link hosta, szerszy ECMP'],
          ['Skok `RxPPP` / `TxPPP`, zastój ruchu', 'Burza pauz PFC / zawieszony NIC', '`show queuing pfc-queue`', 'Włączyć PFC Watchdog; odizolować wadliwy NIC'],
          ['Dropy CoPP `violated` + CPU `netstack`', 'Powódź pakietów do control plane', '`show policy-map interface control-plane`', 'Ograniczony `ethanalyzer`; odciąć źródło ruchu punt']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Bazy danych i węzły storage zgłaszają powtarzalne skoki opóźnień p99 co kilka minut, podczas gdy CPU przełącznika wynosi 8%, a średnia SNMP portu to 22%',
          causes: [
            'Równoległe odczyty ze storage lub zwężenie 100G -> 25G generuje subsekundowe mikrobursty przekraczające progi kolejki wyjściowej.',
            'Domyślne odrzucanie tail-drop bez ECN/AFD zmusza TCP do timeoutów zamiast płynnego zwalniania po stronie nadawców.'
          ],
          resolution: [
            'Zbierz `show queuing interface` oraz `show hardware internal buffer info pkt-stats` w oknie skoków, potwierdzając przyrosty `dropped` i szczytowe zajęcie bufora.',
            'Włącz WRED/ECN + AFD/DPP w polityce kolejkowania lub podnieś przepustowość wąskich łączy 10G/25G serwerów / dodaj członków LACP.'
          ]
        },
        {
          symptom: 'Inżynier uruchamia `ethanalyzer local interface inband`, aby zdiagnozować wolny ruch SMB/iSCSI między dwoma serwerami i nie widzi żadnych pakietów serwerowych',
          causes: [
            'Błędne rozumienie architektury NX-OS: ruch tranzytowy między serwerami przełączany jest wyłącznie sprzętowo w ASIC Cloud Scale i omija CPU superwizora.',
            '`ethanalyzer local interface inband` rejestruje tylko pakiety sterujące i wyjątki kierowane do CPU.'
          ],
          resolution: [
            'Zweryfikuj sprzętowe odrzucenia komendami `show queuing interface` i `show interface counters errors`.',
            'Skonfiguruj tymczasową sprzętową sesję `monitor session` (SPAN lub ERSPAN), aby przesłać kopię ruchu tranzytowego do dedykowanego analizatora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `ethanalyzer local interface inband` nie pokazuje zwykłego ruchu TCP między serwerami na Nexus 9000?',
          a: 'B1-B2: Ponieważ `ethanalyzer` widzi wyłącznie pakiety dostarczone do CPU płaszczyzny sterowania przełącznika, podczas gdy ruch serwerowy przekazywany jest bezpośrednio w ASIC. Szczegóły poziomu Senior: Przechwytywanie inband rejestruje tylko ruch kierowany do CPU (ARP, BGP, OSPF, LACP, ICMP do przełącznika, pakiety CoPP). Aby zbadać tranzytowe przepływy data plane bez obciążania superwizora, należy użyć sprzętowego SPAN lub ERSPAN (`monitor session`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak udowodnić, czy utrata pakietów wynika z zabrudzonego włókna czy z przeciążenia bufora na wyjściu?',
          a: 'B1-B2: Zabrudzony światłowód generuje błędy `CRC` na wejściu, natomiast mikrobursty powodują odrzucenia kolejek `OutDiscards` na wyjściu przy zerowych błędach `CRC`. Szczegóły poziomu Senior: Najpierw sprawdź `show interface counters errors` i `show interface transceiver details` pod kątem fizycznych `CRC`/`FCS` oraz mocy DOM Rx; następnie użyj `show queuing interface` i `show hardware internal buffer info pkt-stats`, by potwierdzić buforowe tail-dropy w trakcie skoków ruchu.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest burza ramek pauzy PFC i jak PFC Watchdog chroni resztę fabricu?',
          a: 'B1-B2: Wadliwe urządzenie bez przerwy wysyła ramki pauzy, blokując nadawanie na wyższych przełącznikach dopóki PFC Watchdog nie przerwie zastoju. Szczegóły poziomu Senior: IEEE 802.1Qbb PFC zatrzymuje wybrane kolejki CoS zamiast odrzucać pakiety; jeśli NIC zawiesi się w stanie XOFF, wsteczna blokada rozchodzi się skok po skoku przez fabric (`RxPPP`/`TxPPP` gwałtownie rosną). PFC Watchdog wykrywa kolejki wstrzymane dłużej niż `watch-dog-interval` i tymczasowo odrzuca pakiety, przełamując zakleszczenie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie flagi ochronne powinny zawsze towarzyszyć uruchomieniu `ethanalyzer` na produkcyjnym przełączniku Nexus?',
          a: 'B1-B2: Zawsze ograniczaj zrzut przez `limit-captured-frames` i precyzyjny `capture-filter`, aby nie przeciążyć CPU przełącznika. Szczegóły poziomu Senior: Nieograniczony `ethanalyzer` w czasie burzy control plane zużywa CPU superwizora i I/O dysku. Zawsze ustawiaj limit ramek (`limit-captured-frames 100`), wyrażenie BPF `capture-filter` i nie pozostawiaj uruchomionych śladów bez nadzoru.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Diagnostyka mikroburstów, PFC oraz zakresu `ethanalyzer`',
        objectives: [
          'Odróżnić sprzętowe odrzucenia ASIC od odrzuceń CoPP na superwizorze',
          'Bezpiecznie używać `ethanalyzer` wyłącznie dla ruchu CPU oraz SPAN dla ruchu tranzytowego'
        ],
        steps: [
          'Zestaw wyniki `show interface counters errors`, `show queuing interface`, `show interface priority-flow-control` i `show policy-map interface control-plane`, tworząc 4-gałęziowe drzewo triażu.',
          'Wyjaśnij, dlaczego `ethanalyzer local interface inband` zawsze wymaga `limit-captured-frames` oraz czemu nie rejestruje zwykłych przepływów serwerowych przez ASIC.',
          'Opisz kroki wycofania po tymczasowej sesji ERSPAN lub testowej polityce QoS ECN.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. nx5d2a-ops-incident-rca
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-ops-incident-rca',
    {
      title: 'Управління інцидентами в дата-центрі та беззвинувачувальний RCA (Root Cause Analysis)',
      designBrief:
        'Проводьте інциденти P1/P2 на Nexus від локалізації радіуса ураження і збереження летких доказів (`show tech-support`, `show cores`, логи) до ескалації в TAC і системних запобіжників беззвинувачувального RCA.',
      overview:
        'Під час критичних простоїв ЦОД бажання швидко відновити бізнес-сервіси та потреба знайти справжню першопричину конфліктують, якщо оператори перезавантажують комутатори наосліп і знищують леткий стан діагностики. Зріле **управління інцидентами в ЦОД** дотримується чіткої послідовності: **стабілізація та локалізація зони впливу**, **збереження доказів** (`show tech-support`, `show logging logfile`, `show cores`, `show system reset-reason`), **перевірка бізнес-рівня** з власниками застосунків, **ескалація в TAC** із повним пакетом артефактів і **беззвинувачувальний RCA**, що перетворює помилки на автоматизовані інженерні запобіжники.',
      keyConcepts: [
        {
          term: 'Збереження доказів до руйнівного відновлення',
          detail: 'Якщо апаратне зависання не заблокувало CLI повністю, завжди зберігайте `show tech-support details`, `show logging logfile`, `show cores`, `show system reset-reason` і `show processes memory` на `bootflash:` (або через SCP) *до* перезавантаження комутатора чи очищення лічильників. Леткі черги MTS, карти памʼяті й транзиентні логи STP/vPC безповоротно зникають після ребуту.'
        },
        {
          term: 'Ізоляція масштабу та валідація на рівні бізнесу',
          detail: 'Ніколи не закривайте інцидент лише тому, що `show vpc brief` або `show bgp summary` виглядають зеленими. Визначте точні межі інциденту (один leaf, стійка чи вся фабрика; L2, L3 або storage VLAN) і підтвердьте працездатність застосунків, кворуму БД і синтетичних проб разом із власниками сервісів до закриття містка.'
        },
        {
          term: 'Беззвинувачувальний RCA та інженерні коригувальні ворота',
          detail: 'Беззвинувачувальний постмортем відкидає «помилку інженера» як кінцеву причину й шукає, *чому система дозволила одній дії спричинити P1*: відсутня автоматизація `checkpoint`, неперевірений `show install all impact`, брак перевірки Type-2 транків або одноплечові orphan-порти. Кожен RCA завершується вимірюваними інженерними діями з дедлайнами.'
        }
      ],
      architectureDetails: [
        {
          title: 'Комплектація ескалації TAC і синхронізація часу',
          detail: 'Відкриваючи кейс Cisco TAC рівня Severity-1/2, додавайте точні схеми топології, дифи вікна змін, синхронізовані UTC-мітки (`show clock` / NTP на всіх комутаторах), `show tech-support` з *обох* vPC peer і будь-які `.core` файли з `bootflash:` — усуваючи багатогодинну переписку з первинного тріажу.'
        },
        {
          title: 'Розділення треків відновлення сервісу та розслідування причин',
          detail: 'На великих інцидентних дзвінках розподіляйте ролі: **Incident Commander** (комунікації, бізнес-валідація), **Mitigation Lead** (дренаж трафіку, GIR, відкат) і **Forensics Lead** (паралельне збирання доказів), щоб швидко повернути сервіси без втрати фактів для RCA.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Передумова і ризик: сліпе перезавантаження проблемного комутатора Nexus чи запуск `clear counters` / `write erase` під час активного інциденту P1 знищує леткі докази першопричини (буфери `sysmgr` MTS, історію CPU, контекст збоїв) і часто перетворює контрольований збій control plane на повторюваний загадковий інцидент без запобігання рецидиву.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат і локалізація під час інцидентів: якщо збій стався одразу після планової зміни, пріоритетно виконайте безпечну **ізоляцію трафіку або відкат конфігурації** (`system mode maintenance` на підозрілому vPC peer або `rollback running-config checkpoint <pre-change> atomic`) *після* 60-секундного знімка `show logging last 200` і `show tech-support` — чисто повертаючи сервіс зі збереженням повних артефактів RCA.'
        }
      ],
      cliTitles: [
        'Швидкий пакет збереження доказів P1 до будь-якого ребуту (Simulated evidence)',
        'Багатоплощинний знімок для TAC і перевірка дифу змін (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show accounting log` точно вказує нещодавні зміни CLI, `show cores` і `show system reset-reason` фіксують історію падінь/скидань, `show tech-support > bootflash:...` зберігає багатоплощинну діагностику до ребуту, а `show diff rollback-patch` виділяє точні дельти конфігурації для RCA.',
      troubleshooting: [
        {
          symptom: 'Щоденна чи щотижнева зупинка пересилання на leaf-комутаторі не піддається діагностиці, бо чергова зміна одразу перезавантажує пристрій по живленню',
          causes: [
            'Ранбук інцидентів не вимагає збереження `show tech-support`, `show cores` та `show processes cpu history` перед ребутом.',
            'Леткі лічильники ядра/ASIC і стан `sysmgr` стираються при кожному холодному старті, змушуючи Cisco TAC чекати наступної аварії.'
          ],
          resolution: [
            'Оновіть ранбук P1: спершу переведіть трафік на живий vPC peer (`system mode maintenance` / GIR), збережіть `show tech-support` + `show logging logfile` + `show cores` на `bootflash:` і лише тоді перезавантажуйте.',
            'Налаштуйте постійний експорт syslog (`vrf management`) та автоматичне вивантаження core-файлів, щоб перехідні збої залишали сліди поза пристроєм.'
          ]
        },
        {
          symptom: 'Післяінцидентний RCA робить висновок «інженер ввів хибний VLAN», і такий самий простій повторюється через 3 місяці на іншій стійці',
          causes: [
            'Звинувачувальний RCA зупинився на людській помилці замість усунення прогалин у системних запобіжниках.',
            'Не впроваджено автоматичну перевірку паритету між peer, рецензування змін або обовʼязковий `checkpoint` перед зміною.'
          ],
          resolution: [
            'Проведіть беззвинувачувальний аналіз «5 Чому», зосередившись на інструментах і процесах (автоматичний лінтинг CI/CD, передзмінний `show vpc consistency-parameters`, обовʼязковий `checkpoint`).',
            'Відстежуйте коригувальні інженерні дії з відповідальними та тестами верифікації до повного закриття.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому негайне перезавантаження несправного комутатора Nexus часто є найгіршим першим кроком під час незʼясованого інциденту P1?',
          a: 'B1-B2: Перезавантаження стирає логи, стан памʼяті й контекст збою, необхідні для зʼясування причини, і може не усунути проблему конфігурації чи сусіднього peer. Детальніше рівня Senior: Якщо резервний vPC/Clos peer здатен прийняти навантаження через GIR/дренаж, попереднє збереження `show tech-support`, `show cores`, `show logging logfile` і `show accounting log` фіксує леткі докази ASIC/SysMgr для TAC і запобігає сліпим повторним збоям.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку цінність має `show accounting log` у перші пʼять хвилин інциденту в дата-центрі?',
          a: 'B1-B2: Команда показує кожну нещодавню команду CLI чи API, виконану на комутаторі, хто її запустив і коли саме. Детальніше рівня Senior: Зіставлення міток часу `show accounting log` (`show clock`) із подіями syslog `%ETHPORT`/`%BGP`/`%VPC` миттєво доводить, чи спричинена аварія зміною конфігурації — даючи змогу одразу виконати точний відкат `checkpoint` замість здогадок.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому зрілі інженерні організації наполягають на «беззвинувачувальних» RCA замість покарання оператора за хибну команду?',
          a: 'B1-B2: Звинувачення конкретної людини змушує команди приховувати помилки і залишає небезпечний процес незмінним для наступного інженера. Детальніше рівня Senior: Беззвинувачувальний RCA трактує людську помилку як симптом відсутніх запобіжників — стимулюючи системні покращення: автоматичні передпольотні перевірки, `configure session`, шаблони GIR, валідацію транків Type-2 та безпечніші механізми відкату.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перевірки лише мережевого CLI (`show vpc`, `show bgp`) недостатньо перед закриттям містка інциденту P1?',
          a: 'B1-B2: Мережеві протоколи можуть відновитися, поки сервери, сховища чи застосунки все ще завислі або деградовані. Детальніше рівня Senior: Станні фаєрволи, тімінги NIC у VMware/KVM, кластери баз даних чи шляхи iSCSI можуть потребувати скидання сесій або перевірки фейловеру після мережевого збою. Завжди поєднуйте мережеву верифікацію із синтетичним та бізнес-підтвердженням від власників застосунків.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Командування інцидентом P1, збереження доказів і беззвинувачувальний RCA',
        objectives: [
          'Виконати 5-хвилинну послідовність збереження доказів перед перезавантаженням для локалізації',
          'Скласти беззвинувачувальний RCA, перетворивши людську помилку на системні запобіжники'
        ],
        steps: [
          'Запишіть точний 7-командний пакет доказів P1 (`show clock`, `show accounting log`, `show cores`, `show system reset-reason`, `show logging logfile`, `show tech-support > bootflash:...`, `copy ... scp:`) і поясніть роль `show accounting log`.',
          'Визначте 3 перевірки бізнес-рівня, обовʼязкові поруч із CLI перед закриттям мережевого містка P1.',
          'Підготуйте беззвинувачувальний RCA із 3 конкретними інженерними воротами (автоматизація, телеметричний алерт, запобіжник обслуговування) для модельованого блекауту Type-2 VLAN у vPC.'
        ]
      }
    },
    {
      title: 'Zarządzanie incydentami w Data Center i bezosobowa analiza przyczyn źródłowych (RCA)',
      designBrief:
        'Prowadź incydenty P1/P2 na platformie Nexus od opanowania zasięgu awarii i zabezpieczenia ulotnych dowodów (`show tech-support`, `show cores`, logi) po eskalację TAC oraz bezosobowe bramki naprawcze RCA.',
      overview:
        'Podczas krytycznych przestojów centrum danych potrzeba szybkiego przywrócenia usług biznesowych zderza się z potrzebą ustalenia prawdziwej przyczyny źródłowej, gdy operatorzy w ciemno restartują przełączniki i niszczą ulotny stan diagnostyczny. Zdyscyplinowane **zarządzanie incydentami w DC** wymusza uporządkowany proces: **stabilizacja i izolacja zasięgu**, **zabezpieczenie dowodów** (`show tech-support`, `show logging logfile`, `show cores`, `show system reset-reason`), **walidacja biznesowa** z właścicielami aplikacji, **eskalacja do TAC** z kompletną paczką artefaktów oraz **bezosobowe RCA**, które zamienia ludzkie błędy w zautomatyzowane bezpieczniki inżynierskie.',
      keyConcepts: [
        {
          term: 'Zabezpieczenie dowodów przed destrukcyjnym odzyskiwaniem',
          detail: 'O ile zawieszenie sprzętu nie zablokowało CLI całkowicie, zawsze zapisz `show tech-support details`, `show logging logfile`, `show cores`, `show system reset-reason` oraz `show processes memory` na `bootflash:` (lub przez SCP poza urządzenie) *zanim* zrestartujesz przełącznik lub wyzerujesz liczniki. Ulotne kolejki MTS, mapy pamięci procesów i przejściowe logi STP/vPC znikają bezpowrotnie po restarcie.'
        },
        {
          term: 'Izolacja zakresu i walidacja warstwy biznesowej',
          detail: 'Nigdy nie ogłaszaj końca incydentu wyłącznie dlatego, że `show vpc brief` lub `show bgp summary` wyglądają na zielone. Potwierdź granice zasięgu (pojedynczy leaf, szafa czy cały fabric; L2, L3 czy VLAN storage) i zweryfikuj kondycję aplikacji, kworum baz danych oraz testy syntetyczne z właścicielami usług przed zamknięciem mostka.'
        },
        {
          term: 'Bezosobowe RCA i inżynierskie bramki naprawcze',
          detail: 'Bezosobowe postmortem odrzuca „błąd inżyniera” jako przyczynę końcową i pyta, *dlaczego system pozwolił, aby pojedyncza pomyłka wywołała P1*: brak automatyzacji `checkpoint`, pominięte `show install all impact`, brak porównania trunków Type-2 czy jednokablowe porty orphan. Każde RCA zamyka się mierzalnymi, terminowymi działaniami technicznymi.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pakietowanie eskalacji TAC i synchronizacja czasu',
          detail: 'Otwierając zgłoszenie Cisco TAC o priorytecie Severity-1/2, dołącz dokładne diagramy topologii, diffy okna zmian, zsynchronizowane znaczniki czasu UTC (`show clock` / NTP między przełącznikami), `show tech-support` z *obu* peerów vPC oraz wszystkie pliki `.core` z `bootflash:` — eliminując wielogodzinną wymianę wiadomości na wstępnym triażu.'
        },
        {
          title: 'Rozdział ścieżek przywracania usług i zbierania dowodów',
          detail: 'Na dużych mostkach incydentowych rozdzielaj role: **Incident Commander** (komunikacja, walidacja biznesowa), **Mitigation Lead** (drenaż ruchu, GIR, rollback) oraz **Forensics Lead** (równoległe zbieranie artefaktów), aby szybko przywrócić działanie bez utraty dowodów do RCA.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Warunek wstępny i ryzyko: ślepy restart sprawiającego problemy przełącznika Nexus albo uruchomienie `clear counters` / `write erase` w trakcie aktywnego incydentu P1 niszczy ulotne dowody przyczyny źródłowej (bufory `sysmgr` MTS, historię CPU, kontekst zrzutu) i często zmienia odwracalny problem control plane w powracającą tajemniczą awarię bez zapobieżenia nawrotom.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie i izolacja w incydentach: jeśli awaria wystąpiła tuż po planowanej zmianie, nadaj priorytet bezpiecznej **izolacji ruchu lub rollbackowi konfiguracji** (`system mode maintenance` na podejrzanym peerze vPC albo `rollback running-config checkpoint <pre-change> atomic`) *po* 60-sekundowym zrzucie `show logging last 200` i `show tech-support` — czysto przywracając usługę z zachowaniem pełnych artefaktów RCA.'
        }
      ],
      cliTitles: [
        'Szybki pakiet zabezpieczenia dowodów P1 przed jakimkolwiek restartem (Simulated evidence)',
        'Wielopłaszczyznowa migawka dla TAC i kontrola diffu zmian (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show accounting log` wskazuje dokładnie ostatnie polecenia CLI, `show cores` i `show system reset-reason` rejestrują historię awarii/restartów, `show tech-support > bootflash:...` zabezpiecza diagnostykę wielu płaszczyzn poza ścieżką restartu, a `show diff rollback-patch` wyodrębnia dokładne różnice konfiguracji dla RCA.',
      troubleshooting: [
        {
          symptom: 'Powracający co tydzień zastój przekazywania na przełączniku leaf pozostaje nierozpoznany, ponieważ dyżurny zespół natychmiast odłącza zasilanie przy każdym incydencie',
          causes: [
            'Runbook incydentowy nie wymusza zebrania `show tech-support`, `show cores` i `show processes cpu history` przed restartem.',
            'Ulotne liczniki jądra/ASIC i stan `sysmgr` są kasowane przy każdym zimnym starcie, zmuszając Cisco TAC do czekania na kolejną awarię.'
          ],
          resolution: [
            'Zaktualizuj runbook P1: najpierw przenieś ruch na ocalałego peera vPC (`system mode maintenance` / GIR), zapisz `show tech-support` + `show logging logfile` + `show cores` na `bootflash:` i dopiero wtedy restartuj.',
            'Skonfiguruj stały eksport sysloga (`vrf management`) oraz automatyczne kopiowanie plików core, aby przejściowe awarie zostawiały trwałe ślady poza urządzeniem.'
          ]
        },
        {
          symptom: 'Poincydentowe RCA kończy się wnioskiem „inżynier wpisał błędny VLAN”, a dokładnie taki sam przestój powtarza się 3 miesiące później w innej szafie',
          causes: [
            'Obwiniające RCA zatrzymało się na błędzie człowieka zamiast naprawić brakujące bezpieczniki systemowe.',
            'Nie wdrożono automatycznej kontroli spójności między peerami, bramki przeglądu zmian ani obowiązkowego `checkpoint` przed edycją.'
          ],
          resolution: [
            'Przeprowadź bezosobową analizę 5-Whys skupioną na lukach narzędzi i procesów (automatyczny linting konfiguracji CI/CD, przedzmianowy `show vpc consistency-parameters`, obowiązkowy `checkpoint`).',
            'Śledź działania naprawcze z przypisanymi właścicielami i testami weryfikacyjnymi aż do zamknięcia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego natychmiastowy restart sprawiającego problemy przełącznika Nexus bywa najgorszym pierwszym ruchem w trakcie nierozpoznanego incydentu P1?',
          a: 'B1-B2: Restart kasuje logi, stan pamięci i kontekst awarii potrzebny do ustalenia przyczyny, a ponadto może nie naprawić błędu konfiguracji ani problemu po stronie peera. Szczegóły poziomu Senior: Jeśli zapasowy peer vPC/Clos może przejąć ruch przez GIR/drenaż, zebranie `show tech-support`, `show cores`, `show logging logfile` i `show accounting log` przed restartem zabezpiecza ulotne dowody ASIC/SysMgr dla TAC i zapobiega ślepym powtórkom awarii.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką wartość wnosi `show accounting log` w pierwszych pięciu minutach incydentu w centrum danych?',
          a: 'B1-B2: Pokazuje każdą niedawną komendę CLI lub API wykonaną na przełączniku, kto ją uruchomił i dokładnie kiedy. Szczegóły poziomu Senior: Skorelowanie znaczników czasu `show accounting log` (`show clock`) ze zdarzeniami syslog `%ETHPORT`/`%BGP`/`%VPC` natychmiast potwierdza, czy awaria została wywołana zmianą — umożliwiając szybki, celowany rollback `checkpoint` zamiast zgadywania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dojrzałe organizacje inżynierskie wymagają „bezosobowych” analiz RCA zamiast karania operatora za błędną komendę?',
          a: 'B1-B2: Obwinianie człowieka skłania zespoły do ukrywania błędów i pozostawia niebezpieczny proces bez zmian dla kolejnego inżyniera. Szczegóły poziomu Senior: Bezosobowe RCA traktuje błąd ludzki jako objaw brakujących zabezpieczeń — wymuszając poprawki systemowe takie jak automatyczne testy przedzmianowe, `configure session`, szablony GIR, walidacja różnic trunków Type-2 i bezpieczniejsze narzędzia rollbacku.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego samo sprawdzenie CLI sieciowego (`show vpc`, `show bgp`) nie wystarcza przed zamknięciem mostka incydentu P1?',
          a: 'B1-B2: Protokoły sieciowe mogą wrócić do normy, podczas gdy serwery, macierze lub aplikacje wciąż są zawieszone albo zdegradowane. Szczegóły poziomu Senior: Stanowe firewalle, bondingi kart NIC w VMware/KVM, klastry baz danych lub ścieżki iSCSI mogą wymagać resetu sesji albo testu failover po zakłóceniu sieci. Zawsze łącz weryfikację sieciową z testami syntetycznymi i potwierdzeniem biznesowym od właścicieli aplikacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Dowodzenie incydentem P1, zabezpieczenie dowodów i bezosobowe RCA',
        objectives: [
          'Przeprowadzić 5-minutową sekwencję zabezpieczenia dowodów przed restartem izolacyjnym',
          'Opracować bezosobowe RCA przekształcające błąd ludzki w systemowe bezpieczniki'
        ],
        steps: [
          'Zapisz dokładny 7-komendowy pakiet dowodów P1 (`show clock`, `show accounting log`, `show cores`, `show system reset-reason`, `show logging logfile`, `show tech-support > bootflash:...`, `copy ... scp:`) i wyjaśnij rolę `show accounting log`.',
          'Zdefiniuj 3 kontrole biznesowe wymagane obok komend CLI przed zamknięciem sieciowego mostka P1.',
          'Przygotuj bezosobowe RCA z 3 konkretnymi bramkami inżynierskimi (automatyzacja, alert telemetryczny, bezpiecznik utrzymania) dla symulowanej czarnej dziury VLAN Type-2 w vPC.'
        ]
      }
    }
  );

})();
