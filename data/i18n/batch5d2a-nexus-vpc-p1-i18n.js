// Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module E (Topics 1-13) Localization
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, config stanzas, protocol acronyms, RFCs, IP/MAC addresses & (Simulated evidence) labels.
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
    'nexus-vpc-mastery',
    {
      name: 'Експертний майстер-клас Cisco vPC та інженерія відмов',
      summary:
        'Комплексна архітектура Cisco Nexus Virtual Port Channel (vPC), порівняння з EtherChannel/SVL/StackWise/MLAG/EVPN-MH, механіка домену/CFSoE/ролей, інженерія Peer-Link і Peer-Keepalive, Orphan Port, перевірки узгодженості Type-1/Type-2, peer-switch, peer-gateway, синхронізація ARP/ND, layer3 peer-router, правила запобігання петлям, аналіз split-brain залежно від порядку відмов, таймери auto-recovery/delay-restore та виведення з експлуатації/траблшутинг у продакшені.'
    },
    {
      name: 'Mistrzowski kurs Cisco vPC i inżynieria awarii',
      summary:
        'Kompleksowa architektura Cisco Nexus Virtual Port Channel (vPC), porównanie z EtherChannel/SVL/StackWise/MLAG/EVPN-MH, mechanika domeny/CFSoE/ról, inżynieria Peer-Link i Peer-Keepalive, Orphan Port, weryfikacja spójności Type-1/Type-2, peer-switch, peer-gateway, synchronizacja ARP/ND, layer3 peer-router, reguły zapobiegania pętlom, analiza split-brain zależna od kolejności awarii, timery auto-recovery/delay-restore oraz bezpieczne odciążanie i diagnostyka w produkcji.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-vpc-why-exists
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-why-exists',
    {
      title: 'Навіщо існує vPC: усунення заблокованих лінків STP та активний/активний L2-multipathing',
      designBrief:
        'Проаналізуйте архітектурну проблему, яку вирішує Cisco Virtual Port Channel (vPC) у мережах Data Center рівня L2: усунення заблокованих аплінків Spanning Tree Protocol (STP) зі збереженням апаратної відмовостійкості двох шасі та активного/активного багатовузлового multipathing для серверів і leaf-комутаторів.',
      overview:
        '**Призначення та архітектура:** Класичний IEEE 802.1D/802.1w Spanning Tree Protocol запобігає петлям комутації L2, переводячи резервні аплінки в стан `BLK` (відкидання кадрів), через що 50% дорогої пропускної здатності ToR/агрегації простоює, а перезбіжність займає 1–30 секунд. **Cisco Virtual Port Channel (vPC)** вирішує цю проблему, представляючи два фізично незалежні комутатори Nexus — кожен зі своєю окремою площиною керування — як єдиного логічного партнера IEEE 802.3ad / LACP для нижчестоящих серверів, гіпервізорів, фаєрволів чи комутаторів доступу. Нижчестоящі вузли хешують потоки по всіх фізичних лінках одночасно без спрацьовування блокування STP, розблоковуючи активний/активний L2-multipathing при збереженні апаратної ізоляції відмов між двома шасі.',
      keyConcepts: [
        {
          term: 'Залежності та усунення блокування STP',
          detail:
            'У традиційній трикутній топології (один комутатор доступу або dual-homed сервер із двома транками до двох комутаторів розподілу без vPC) STP блокує один аплінк, щоб розірвати петлю L2. vPC потребує `feature vpc` і `feature lacp`, а також Peer-Link і позасмугового Peer-Keepalive, щоб обидва аплінки належали одному логічному Port-Channel (`vpc <id>`) і одночасно перебували в стані STP `FWD`.'
        },
        {
          term: 'Пересилання пакетів та симетрія балансування навантаження',
          detail:
            'Нижчестоящі пристрої виконують стандартне хешування LACP/статичного Port-Channel (src/dst IP, L4 port, MAC) по всіх активних лінках до обох пірів Peer-1 і Peer-2. Кожен пір Nexus пересилає локально отримані кадри безпосередньо до власного L3 SVI або вищестоящої фабрики через локальну перевагу (local-preference forwarding) без проходження через Peer-Link у нормальному режимі.'
        },
        {
          term: 'Поведінка при відмовах, операційні ризики та обмеження платформи',
          detail:
            'Хоча vPC усуває блокування STP на портах-учасниках, STP все одно працює всередині домену vPC для захисту від зовнішніх петель (помилкової комутації чи некерованих концентраторів). vPC не робить L2-домен нескінченно масштабованим: флудинг BUM-трафіку все ще охоплює весь L2 VLAN, а Nexus 9000 NX-OS підтримує щонайбільше **два** комутатори в одному домені vPC (тристоронній vPC не підтримується).'
        }
      ],
      architectureDetails: [
        {
          title: 'Базова конфігурація та перевірка',
          detail:
            'Увімкнення активного/активного L2-multipathing потребує `feature vpc`, `feature lacp`, однакового `vpc domain <id>` на обох пірах, виділеного транку `vpc peer-link`, позасмугового `peer-keepalive` та ідентичних Port-Channel `vpc <id>` на обох комутаторах. Перевіряйте активне пересилання на обох аплінках через `show vpc brief`, `show spanning-tree vlan <id>` та `show port-channel summary`.'
        },
        {
          title: 'Відновлення та межі масштабування проти L3 Clos',
          detail:
            'Відновлення після збою одного комутатора або лінка спирається на вилучення учасника LACP (субсекундне виявлення падіння лінка), а не на таймери STP TCN/Max-Age. Втім, vPC залишається технологією межі Layer 2; для масштабування East-West між багатьма стійками понад дві пари агрегації поєднуйте vPC на межі ToR/leaf із VXLAN EVPN або маршрутизованими L3-аплінками Spine-Leaf.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не підключайте нижчестоящий комутатор двома окремими транками без Port-Channel до пари vPC в очікуванні активного/активного пересилання — STP заблокує один лінк, і виникнуть асиметричні збої Orphan Port. Також переконайтеся, що групування NIC на сервері підтримує 802.3ad LACP (mode active), а не відмовостійкий режим active-backup, перед увімкненням `vpc <id>`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед міграцією автономного транку зі STP-блокуванням у vPC Port-Channel створіть `checkpoint pre-vpc-cutover` на обох пірах Nexus і переконайтеся, що вторинний аплінк чисто вимкнений під час перекомутації/переналаштування LACP. Якщо LACP не збирається в агрегат, вимкніть (`shutdown`) щойно доданий порт на Peer-2 для відновлення детермінованого пересилання через один аплінк або виконайте `rollback running-config checkpoint pre-vpc-cutover`.'
        }
      ],
      cliTitles: [
        'Базова активація vPC для активного/активного dual-homed транку (Simulated evidence)',
        'Перевірка відсутності STP-заблокованих аплінків vPC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` повідомляє `peer-status: Peer adjacency formed ok` та `vPC keep-alive status: peer is alive`, `show port-channel summary` показує `Po21(SU)` з активними інтерфейсами `(P)` на обох пірах Nexus, а `show spanning-tree vlan 100` показує `Po21` у стані `FWD` на обох комутаторах без жодних заблокованих vPC-лінків.',
      comparisonTable: {
        title: 'Класичне резервування STP проти Cisco vPC Active/Active Layer 2',
        headers: ['Інженерний критерій', 'Класичний STP (без vPC)', 'Домен Cisco vPC (2x Nexus 9000)'],
        rows: [
          ['Використання аплінків', '50% заблоковано (`BLK`) на VLAN, якщо не ділити MST/PVST', '100% активні (`FWD`) через хешування LACP/Port-Channel'],
          ['Топологія площини керування', 'Єдине дерево шляхів на VLAN/інстанс', 'Незалежні подвійні площини керування, синхронізовані через CFSoE'],
          ['Механізм перемикання', 'Конвергенція STP BPDU / очищення MAC через TCN', 'Апаратне вилучення учасника LACP + локальне пересилання'],
          ['Максимум комутаторів у логічному LAG', '1 фізичне шасі на Port-Channel', 'Рівно 2 піри Nexus на один домен vPC'],
          ['Ризик висхідної петлі', 'Обробляється виключно станами STP', 'Захищено правилом vPC Loop Avoidance + Peer-Link + STP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нижчестоящий dual-homed хост фіксує 50% втрату пакетів і стрибки MAC-адрес між Eth1/1 на Peer-1 і Peer-2',
          causes: [
            'NIC нижчестоящого хоста налаштовані на статичний round-robin або active/active без LACP замість узгодженого LACP (`mode active`) на Nexus `Po21`.',
            'Лише один комутатор Nexus має `vpc 21`, тоді як інший залишає порт як автономний транк.'
          ],
          resolution: [
            'Перевірте через `show lacp neighbor` на обох пірах, що збігається System ID партнера та прапорці `up`.',
            'Забезпечте ідентичну конфігурацію `channel-group 21 mode active` і `vpc 21` на обох пірах та переведіть тімінг NIC на хості в IEEE 802.3ad LACP.'
          ]
        },
        {
          symptom: 'Один Port-Channel vPC залишається в стані `down` або `suspended` (`s`), попри фізично піднятий лінк UP',
          causes: [
            'Peer-Link не працює або глобальна перевірка узгодженості `vpc peer-link` завершилася збоєм.',
            'Партнер LACP надсилає різні System-ID з кожної NIC (кабелі помилково підключені до двох різних серверів замість одного dual-homed хоста).'
          ],
          resolution: [
            'Перевірте `show vpc brief` на наявність `Peer adjacency formed ok` та `show vpc consistency-parameters interface port-channel 21`.',
            'Звірте System ID у `show lacp neighbor` на Peer-1 і Peer-2, щоб упевнитися, що кабелі приходять на один і той самий нижчестоящий хост або комутатор.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: оцінка приросту пропускної здатності та збіжності при переході зі STP на vPC',
        objectives: [
          'Порівняти поведінку STP `BLK` на не-vPC подвійних транках із активним/активним пересиланням `vpc <id>`',
          'Перевірити синхронізацію ідентифікатора партнера LACP між двома незалежними пірами Nexus'
        ],
        steps: [
          'Накресліть трикутник із 2 leaf-комутаторів і 1 комутатора доступу з 2x 25G аплінками без vPC та зафіксуйте, який порт STP переведе в `BLK` для VLAN 100.',
          'Перетворіть обидва аплінки на `port-channel21` із `vpc 21` на обох пірах Nexus і перелічіть 5 обовʼязкових компонентів домену/інтерфейсу, необхідних для переходу обох ніг у `FWD`.',
          'Простежте шлях пакета від сервера до шлюзу, який захешувався на Peer-2, і доведіть, чому він не перетинає Peer-Link за штатної роботи.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому підприємства впровадили Cisco vPC замість розподілу навантаження по непарних і парних VLAN у Per-VLAN Spanning Tree (PVST+)?',
          a: 'B1-B2: Розподіл непарних і парних VLAN усе одно залишає половину пропускної здатності кожного лінка незадіяною для окремого VLAN і потерпає від повільної перезбіжності STP під час збоїв. Деталі Senior: За балансування PVST+ окремий L2-потік або навантаження storage/vMotion в одному VLAN обмежене 50% ємності аплінка, а падіння лінка запускає STP TCN і очищення MAC-таблиць. vPC тримає всі порти-учасники активними в `FWD` для кожного VLAN одночасно, використовуючи субсекундне вилучення учасника LACP при втраті лінка.'
        },
        {
          q: 'Чи вимикає активація vPC протокол Spanning Tree Protocol на комутаторі Nexus 9000?',
          a: 'B1-B2: Ні, STP все одно працює у фоновому режимі як страховка від зовнішніх петель Layer 2. Деталі Senior: Хоча vPC усуває блокування STP між пірами vPC і коректно налаштованими dual-homed Port-Channel, Rapid-PVST+ або MST залишається активним у VLAN для перехоплення випадкових петель на помилково зкомутованих портах доступу, несанкціонованих комутаторах або не-vPC підключеннях. Повне вимкнення STP залишає домен беззахисним до фізичних петель.'
        },
        {
          q: 'Чому домен Cisco vPC обмежує кількість учасників щонайбільше двома комутаторами Nexus?',
          a: 'B1-B2: vPC спроєктований як модель двосторонньої синхронізації між двома пірами з одним Peer-Link і одним Peer-Keepalive між двома площинами керування. Деталі Senior: Синхронізація стану CFSoE, непереривний (non-preemptive) вибір Primary/Secondary, апаратні бітові маски правила запобігання петлям на Peer-Link та перевірки узгодженості Type-1 жорстко розраховані на пару з двох вузлів. Масштабування понад два leaf-комутатори потребує архітектури EVPN-VXLAN Anycast Gateway або EVPN Multi-Homing (ESI-LAG), а не 3-вузлового vPC.'
        },
        {
          q: 'Якщо сервер має два 25G NIC у режимі active/backup, чи все одно обовʼязковий vPC для уникнення петлі Layer 2?',
          a: 'B1-B2: Звʼязка active/backup сама по собі не створить петлю, але без vPC вона втрачає реальну активну/активну пропускну здатність і залежить від обробки STP/Orphan Port. Деталі Senior: Тімінг active/backup передає трафік лише через одну NIC одночасно, тому працює на незалежних access/trunk портах (фактично як одиночні Orphan Port на кожному пірі). Однак якщо залишити їх як не-vPC порти, збій Peer-Link або асиметричне старіння MAC вимагає ретельної інженерії `orphan-port` і STP edge; LACP поверх vPC дає повні 50G сумарної смуги та детерміноване перемикання.'
        }
      ]
    },
    {
      title: 'Dlaczego istnieje vPC: eliminacja blokowanych łączy STP i aktywne/aktywne multipathing L2',
      designBrief:
        'Przeanalizuj problem architektoniczny rozwiązywany przez Cisco Virtual Port Channel (vPC) w centrach danych warstwy L2: usunięcie blokowanych uplinków Spanning Tree Protocol (STP) przy zachowaniu sprzętowej redundancji dwóch obudów oraz aktywnego/aktywnego multipathing dla serwerów i przełączników leaf.',
      overview:
        '**Cel i architektura:** Klasyczny IEEE 802.1D/802.1w Spanning Tree Protocol zapobiega pętlom przełączania L2, wprowadzając redundantne uplinki w stan `BLK` (odrzucanie ramek), co marnuje 50% kosztownej przepustowości ToR/agregacji i powoduje wolną konwergencję rzędu 1–30 sekund. **Cisco Virtual Port Channel (vPC)** rozwiązuje ten problem, prezentując dwa fizycznie niezależne przełączniki Nexus — każdy z własną płaszczyzną sterowania — jako jednego logicznego partnera IEEE 802.3ad / LACP dla podłączonych serwerów, hiperwizorów, zapór ogniowych lub przełączników dostępowych. Węzły podrzędne rozkładają ruch po wszystkich fizycznych łączach jednocześnie bez wyzwalania blokady STP, zapewniając aktywne/aktywne multipathing L2 przy zachowaniu sprzętowej izolacji awarii między dwiema obudowami.',
      keyConcepts: [
        {
          term: 'Zależności i eliminacja blokowania STP',
          detail:
            'W tradycyjnej topologii trójkąta (jeden przełącznik dostępowy lub serwer dual-homed podłączony trunkami do dwóch przełączników dystrybucyjnych bez vPC) STP blokuje jeden uplink, aby przerwać pętlę L2. vPC wymaga `feature vpc` oraz `feature lacp`, a także łącza Peer-Link i pozapasmowego Peer-Keepalive, aby oba uplinki działały w jednym logicznym Port-Channel (`vpc <id>`) i pozostawały jednocześnie w stanie STP `FWD`.'
        },
        {
          term: 'Przekazywanie pakietów i symetria równoważenia obciążenia',
          detail:
            'Urządzenia podrzędne realizują standardowe haszowanie LACP/statycznego Port-Channel (src/dst IP, port L4, MAC) po wszystkich aktywnych łączach do obu peerów Peer-1 i Peer-2. Każdy peer Nexus przekazuje lokalnie odebrane ramki bezpośrednio do własnego interfejsu L3 SVI lub nadrzędnego fabricu przez preferencję lokalną (local-preference forwarding) bez przechodzenia przez Peer-Link w normalnych warunkach.'
        },
        {
          term: 'Zachowanie przy awariach, ryzyka operacyjne i ograniczenia platformy',
          detail:
            'Chociaż vPC eliminuje blokowanie STP na portach członkowskich, STP nadal działa w domenie vPC jako zabezpieczenie przed zewnętrznymi pętlami (błędnym okablowaniem lub niezarządzanymi koncentratorami). vPC nie czyni domeny L2 nieskończenie skalowalną: zalewanie ruchem BUM nadal obejmuje cały VLAN L2, a Nexus 9000 NX-OS obsługuje maksymalnie **dwa** przełączniki w jednej domenie vPC (brak 3-węzłowego vPC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Konfiguracja bazowa i weryfikacja',
          detail:
            'Włączenie aktywnego/aktywnego multipathing L2 wymaga `feature vpc`, `feature lacp`, zgodnego `vpc domain <id>` na obu peerach, dedykowanego trunku `vpc peer-link`, pozapasmowego `peer-keepalive` oraz zgodnych Port-Channel `vpc <id>` na obu przełącznikach. Aktywne przekazywanie na obu uplinkach weryfikuj poleceniami `show vpc brief`, `show spanning-tree vlan <id>` oraz `show port-channel summary`.'
        },
        {
          title: 'Odzyskiwanie i granica skalowania względem L3 Clos',
          detail:
            'Odzyskiwanie po awarii pojedynczego przełącznika lub łącza opiera się na wycofaniu członka LACP (subsekundowe wykrywanie utraty łącza), a nie na timerach STP TCN/Max-Age. Mimo to vPC pozostaje technologią granicy Layer 2; do skalowania ruchu East-West ponad dwie pary agregacji w wielu szafach łącz vPC na brzegu ToR/leaf z VXLAN EVPN lub trasowanymi uplinkami L3 Spine-Leaf.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie podłączaj przełącznika podrzędnego dwoma niezależnymi trunkami bez Port-Channel do pary vPC w oczekiwaniu aktywnego/aktywnego przekazywania — STP zablokuje jedno łącze i mogą wystąpić asymetryczne awarie Orphan Port. Przed włączeniem `vpc <id>` sprawdź także, czy grupowanie NIC na hoście obsługuje 802.3ad LACP (mode active), a nie przełączanie awaryjne active-backup.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed migracją samodzielnego trunku blokowanego przez STP do vPC Port-Channel wykonaj `checkpoint pre-vpc-cutover` na obu peerach Nexus i upewnij się, że zapasowy uplink jest czysto wyłączony na czas przełączania kabli/LACP. Jeśli LACP nie zestawia wiązki, wyłącz (`shutdown`) nowo dodany port na Peer-2, przywracając deterministyczne przekazywanie jednym uplinkiem, lub uruchom `rollback running-config checkpoint pre-vpc-cutover`.'
        }
      ],
      cliTitles: [
        'Bazowa aktywacja vPC dla aktywnego/aktywnego trunku dual-homed (Simulated evidence)',
        'Weryfikacja braku uplinków vPC zablokowanych przez STP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` zgłasza `peer-status: Peer adjacency formed ok` oraz `vPC keep-alive status: peer is alive`, `show port-channel summary` pokazuje `Po21(SU)` z aktywnymi interfejsami `(P)` na obu peerach Nexus, a `show spanning-tree vlan 100` wskazuje `Po21` w stanie `FWD` na obu przełącznikach bez żadnych zablokowanych łączy vPC.',
      comparisonTable: {
        title: 'Klasyczna redundancja STP vs Cisco vPC Active/Active Layer 2',
        headers: ['Kryterium inżynierskie', 'Klasyczny STP (bez vPC)', 'Domena Cisco vPC (2x Nexus 9000)'],
        rows: [
          ['Wykorzystanie uplinków', '50% zablokowane (`BLK`) na VLAN bez podziału MST/PVST', '100% aktywne (`FWD`) przez haszowanie LACP/Port-Channel'],
          ['Topologia płaszczyzny sterowania', 'Pojedyncze drzewo ścieżek na VLAN/instancję', 'Niezależne dwie płaszczyzny sterowania zsynchronizowane przez CFSoE'],
          ['Mechanizm przełączania', 'Konwergencja STP BPDU / czyszczenie MAC przez TCN', 'Sprzętowe wycofanie członka LACP + lokalne przekazywanie'],
          ['Maks. przełączników w logicznym LAG', '1 fizyczna obudowa na Port-Channel', 'Dokładnie 2 peery Nexus na domenę vPC'],
          ['Ryzyko pętli nadrzędnej', 'Obsługiwane wyłącznie przez stany STP', 'Chronione przez regułę vPC Loop Avoidance + Peer-Link + STP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podrzędny host dual-homed doświadcza 50% utraty pakietów i przełączania adresów MAC między Eth1/1 na Peer-1 i Peer-2',
          causes: [
            'Karty NIC hosta są ustawione na statyczny round-robin lub active/active bez LACP zamiast dopasowanego LACP (`mode active`) na Nexus `Po21`.',
            'Tylko jeden przełącznik Nexus ma skonfigurowane `vpc 21`, podczas gdy drugi pozostawia port jako samodzielny trunk.'
          ],
          resolution: [
            'Sprawdź za pomocą `show lacp neighbor` na obu peerach zgodność System ID partnera i flag `up`.',
            'Zapewnij identyczną konfigurację `channel-group 21 mode active` oraz `vpc 21` na obu peerach i przełącz teaming NIC na hoście na IEEE 802.3ad LACP.'
          ]
        },
        {
          symptom: 'Jeden Port-Channel vPC pozostaje w stanie `down` lub `suspended` (`s`) mimo fizycznie podniesionego łącza UP',
          causes: [
            'Łącze Peer-Link nie działa lub globalna weryfikacja spójności `vpc peer-link` zakończyła się niepowodzeniem.',
            'Partner LACP wysyła różne System-ID z poszczególnych NIC (błędne okablowanie do dwóch różnych serwerów zamiast jednego hosta dual-homed).'
          ],
          resolution: [
            'Zweryfikuj `show vpc brief` pod kątem `Peer adjacency formed ok` oraz `show vpc consistency-parameters interface port-channel 21`.',
            'Sprawdź System ID w `show lacp neighbor` na Peer-1 i Peer-2, aby potwierdzić, że kable trafiają do tego samego hosta lub przełącznika podrzędnego.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: kwantyfikacja zysków przepustowości i konwergencji od STP do vPC',
        objectives: [
          'Zestawić zachowanie STP `BLK` na podwójnych trunkach bez vPC z aktywnym/aktywnym przekazywaniem `vpc <id>`',
          'Zweryfikować synchronizację tożsamości partnera LACP między dwoma niezależnymi peerami Nexus'
        ],
        steps: [
          'Naszkicuj trójkąt 2 leafów + 1 przełącznika dostępowego z 2x uplinkami 25G bez vPC i określ, który port STP ustawi w `BLK` dla VLAN 100.',
          'Przekształć oba uplinki w `port-channel21` z `vpc 21` na obu peerach Nexus i wymień 5 obowiązkowych elementów domeny/interfejsu wymaganych do przejścia obu nóg w `FWD`.',
          'Prześledź pakiet od serwera do bramy zhaszowany na Peer-2 i udowodnij, dlaczego w zdrowej pracy nie przechodzi on przez Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przedsiębiorstwa wybrały Cisco vPC zamiast podziału obciążenia parzystych i nieparzystych VLAN w Per-VLAN Spanning Tree (PVST+)?',
          a: 'B1-B2: Podział na parzyste i nieparzyste VLAN nadal zostawia połowę każdego łącza bezczynną dla danego VLAN i cierpi na wolną rekonwergencję STP przy awariach. Szczegóły Senior: Przy podziale PVST+ pojedynczy przepływ L2 lub obciążenie storage/vMotion w jednym VLAN jest nadal ograniczone do 50% pasma uplinku, a każda awaria łącza wywołuje zmiany topologii STP i czyszczenie tablic MAC. vPC utrzymuje wszystkie łącza członkowskie aktywne w `FWD` dla każdego VLAN jednocześnie, wykorzystując subsekundowe wycofanie członka LACP przy utracie łącza.'
        },
        {
          q: 'Czy włączenie vPC wyłącza Spanning Tree Protocol na przełączniku Nexus 9000?',
          a: 'B1-B2: Nie, STP nadal działa w tle jako siatka bezpieczeństwa przed zewnętrznymi pętlami Layer 2. Szczegóły Senior: Choć vPC eliminuje blokowanie STP między peerami vPC i poprawnie skonfigurowanymi portami Port-Channel dual-homed, Rapid-PVST+ lub MST pozostaje aktywne w sieciach VLAN, aby wyłapać przypadkowe pętle na błędnie podłączonych portach dostępowych, nieautoryzowanych przełącznikach lub łączach bez vPC. Całkowite wyłączenie STP naraża domenę na fizyczne pętle.'
        },
        {
          q: 'Dlaczego domena Cisco vPC ogranicza liczbę członków do maksymalnie dwóch przełączników Nexus?',
          a: 'B1-B2: vPC jest zaprojektowany jako model synchronizacji dwóch peerów wykorzystujący jeden Peer-Link i jeden Peer-Keepalive między dwiema płaszczyznami sterowania. Szczegóły Senior: Synchronizacja stanu CFSoE, niewywłaszczający wybór Primary/Secondary, sprzętowe maski bitowe reguły zapobiegania pętlom Peer-Link oraz testy spójności Type-1 zakładają ścisłą relację 2 węzłów. Skalowanie powyżej dwóch leafów wymaga architektury EVPN-VXLAN Anycast Gateway lub EVPN Multi-Homing (ESI-LAG) zamiast 3-węzłowego vPC.'
        },
        {
          q: 'Jeśli serwer ma dwie karty 25G w trybie active/backup, czy vPC jest nadal wymagany do uniknięcia pętli Layer 2?',
          a: 'B1-B2: Zespół active/backup sam nie utworzy pętli, ale bez vPC traci prawdziwą przepustowość active/active i nadal zależy od obsługi STP/Orphan Port. Szczegóły Senior: Teaming active/backup nadaje tylko przez jedną kartę naraz, więc działa na niezależnych portach access/trunk (stając się efektywnie pojedynczymi portami Orphan Port na każdym peerze). Jeśli jednak pozostawimy je jako porty bez vPC, awaria Peer-Link lub asymetryczne wygasanie MAC wymaga starannej konfiguracji `orphan-port` i STP edge; LACP na vPC daje pełne 50G agregatu z deterministycznym przełączaniem.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. nx5d2a-vpc-vs-etherchannel
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-vs-etherchannel',
    {
      title: 'vPC проти традиційного EtherChannel: LACP одного шасі проти розділеної площини керування двох шасі',
      designBrief:
        'Порівняйте одношасійний IEEE 802.3ad EtherChannel/Port-Channel із двошасійним vPC за підміною ідентифікатора LACP, пересиланням в ASIC, радіусом відмови шасі та залежностями від паритету конфігурації.',
      overview:
        '**Призначення та архітектура:** Традиційний **EtherChannel** (Port-Channel) обʼєднує кілька фізичних портів **одного фізичного комутатора** в єдиний логічний інтерфейс, усуваючи одиничну точку відмови на рівні лінка, але залишаючи саме шасі єдиним доменом відмови. **vPC** розширює семантику Port-Channel на **два незалежні шасі Nexus**, синтезуючи спільний LACP System ID і віртуальний образ моста для нижчестоящого партнера, водночас зберігаючи всередині дві незалежні площини керування, дві таблиці MAC/ARP і окремі процеси ОС.',
      keyConcepts: [
        {
          term: 'Залежності: віртуалізація LACP System ID проти власного MAC шасі',
          detail:
            'В одношасійному EtherChannel протокол LACP природно анонсує власний MAC шасі комутатора як LACP System ID. У vPC обидва піри повинні анонсувати ідентичний синтетичний **vPC System MAC** (сформований із `00:23:04:ee:be:<domain-id>`) і однаковий `system-priority` у LACP PDU, щоб нижчестоящий партнер вважав, що обидва плеча завершуються на одному логічному комутаторі.'
        },
        {
          term: 'Пересилання пакетів: локальний ASIC проти міжшасійної синхронізації',
          detail:
            'Одношасійний EtherChannel обчислює хеш вихідного порту суворо в межах локального ASIC/комутаційної матриці. У vPC Peer-1 і Peer-2 вивчають MAC-адреси незалежно на локальних портах і синхронізують записи MAC/ARP через **Peer-Link** за допомогою **CFSoE**; вхідні кадри зазвичай комутуються локально тим піром, який їх отримав, якщо Orphan Port або падіння локального vPC-лінка не вимагають транзиту через Peer-Link.'
        },
        {
          term: 'Поведінка при відмовах та операційні ризики',
          detail:
            'Одношасійний EtherChannel витримує вихід з ладу окремого трансивера чи порту лінійної карти, але збій супервізора чи перезавантаження ОС одночасно обриває 100% агрегованих лінків. vPC усуває одиничну точку відмови шасі, проте додає розподілені сценарії збоїв — ізоляцію Peer-Link, призупинення через несумісність Type-1 та split-brain — які неможливі в автономному EtherChannel.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відмінності конфігурації та верифікації',
          detail:
            'На автономному комутаторі `channel-group 10 mode active` створює `port-channel10` без координації домену. На парі vPC для Port-Channel додатково потрібні `vpc <id>` всередині `interface port-channel<N>`, `feature vpc`, узгоджені налаштування `vpc domain`, а також глобальний і інтерфейсний паритет Type-1, що перевіряється через `show lacp system-identifier` і `show vpc consistency-parameters interface port-channel<N>`.'
        },
        {
          title: 'Обмеження платформи та асиметричне хешування',
          detail:
            'У традиційному EtherChannel номери портів (`Po10`) суто локальні. У vPC номери `Po` технічно можуть відрізнятися між пірами, доки збігається `vpc <id>`, проте операційна дисципліна суворо вимагає однакових `Po<id>` і `vpc <id>` (наприклад, `Po21` -> `vpc 21`) на обох комутаторах. Крім того, алгоритми хешування ECMP/LACP (`src-dst-ip-l4port`) незалежні з кожного боку — зворотні пакети можуть легально проходити через протилежний пір vPC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не налаштовуйте `channel-group <id> mode on` (статичний EtherChannel без LACP) на продакшн-портах vPC, якщо тільки застарілий пристрій суворо не підтримує LACP. Статичний `mode on` не виявляє односпрямованих обривів оптики, помилкового підключення до різних пірів або розбіжностей LACP System-ID, мовчки відкидаючи 50% трафіку в «чорну діру».'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: під час перетворення одношасійного Port-Channel на vPC Port-Channel заздалегідь підготуйте другий пір Nexus із вимкненими (`shutdown`) фізичними портами `port-channel`, спершу застосуйте `vpc <id>` на робочому пірі (очікуючи короткого перемикання партнерського ID LACP при зміні `system-mac`), перевірте `show lacp neighbor` і лише тоді вмикайте Peer-2; для повернення вимкніть порти на Peer-2 та приберіть `no vpc <id>` у вікні обслуговування.'
        }
      ],
      cliTitles: [
        'Перевірка синтезованого vPC LACP System-ID проти локального MAC шасі (Simulated evidence)',
        'Стандартизація активного режиму LACP та хешування Port-Channel на Nexus 9000 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lacp system-identifier` на Peer-1 і Peer-2 показує абсолютно однаковий синтетичний vPC System MAC (`00:23:04:ee:be:0a`) та однаковий пріоритет для `port-channel30`, а `show port-channel summary` відображає `Po30(SU)` з `Eth1/10(P)` на обох пірах.',
      troubleshooting: [
        {
          symptom: 'Нижчестоящий комутатор обʼєднує лінк до Peer-1 у стані `P` (bundled), але переводить лінк до Peer-2 у стан `I` (individual/suspended) у `show port-channel summary`',
          causes: [
            'На Peer-2 забули додати `vpc 30` в `interface port-channel30`, через що Peer-2 анонсує свій локальний фізичний MAC шасі замість спільного vPC System MAC.',
            'vPC Domain ID відрізняється між Peer-1 і Peer-2, генеруючи два різні синтетичні LACP System MAC.'
          ],
          resolution: [
            'Виконайте `show vpc brief` і `show lacp system-identifier` на обох комутаторах.',
            'Налаштуйте однаковий `vpc domain <id>` і додайте `vpc 30` під `interface port-channel30` на Peer-2, щоб обидва комутатори передавали ідентичний LACP System ID.'
          ]
        },
        {
          symptom: 'Асиметричні втрати пакетів на stateful-фаєрволі, підключеному через статичний Port-Channel `mode on` до пари vPC',
          causes: [
            'Одна пара волокон має односпрямовану втрату сигналу RX або неправильний список VLAN на транку, який статичний `mode on` не вилучає з агрегату.',
            'LACP (`mode active`) не було використано, що вимкнуло протокольну перевірку неперервності та ідентифікації піра.'
          ],
          resolution: [
            'Переведіть обидва піри Nexus і фаєрвол у режим `mode active` (LACP) у межах запланованого вікна змін.',
            'Перевірте `show lacp counters` і `show interface ethernet1/10 transceiver details`, щоб ізолювати несправну оптику до повторного ввімкнення порту.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: підміна LACP System-ID та аналіз відмови `mode on`',
        objectives: [
          'Побачити, як vPC перезаписує LACP Actor System ID на Port-Channel із `vpc <id>`',
          'Порівняти виявлення збоїв статичного `mode on` проти LACP `mode active`'
        ],
        steps: [
          'Порівняйте вивід `show lacp system-identifier` для звичайного не-vPC Port-Channel та для Port-Channel із `vpc 30` на одному й тому самому Nexus 93180YC-FX3.',
          'Спрогнозуйте точний стан LACP PDU на нижчестоящому комутаторі Catalyst, якщо на Peer-2 пропущено команду `vpc 30`.',
          'Задокументуйте, чому `channel-group 30 mode active` з `lacp rate fast` (таймери 1 с замість 30 с) слід перевіряти щодо лімітів CPU фаєрвола або гіпервізора перед активацією.'
        ]
      },
      interviewQA: [
        {
          q: 'Як нижчестоящий сервер або комутатор розуміє, що може обʼєднати два кабелі в два різні комутатори Nexus без відхилення другого лінка з боку LACP?',
          a: 'B1-B2: Обидва піри Nexus надсилають абсолютно однаковий віртуальний LACP System ID замість своїх реальних MAC-адрес шасі. Деталі Senior: Коли на Port-Channel налаштовано `vpc <id>`, NX-OS формує спільний System MAC (`00:23:04:ee:be:<hex domain ID>`) і синхронізує `system-priority` у межах домену. Партнер LACP бачить ідентичні Actor System ID від обох комутаторів і безпечно агрегує всі лінки в один логічний LAG.'
        },
        {
          q: 'Якщо Peer-1 використовує `interface port-channel 10` із `vpc 50`, а Peer-2 — `interface port-channel 20` із `vpc 50`, чи сформується vPC?',
          a: 'B1-B2: Так, технічно vPC зіставляє номери `vpc <id>` (`50`), а не локальні номери `port-channel`, хоча розбіжність номерів є поганою операційною практикою. Деталі Senior: NX-OS привʼязує логічний ідентифікатор vPC через Peer-Link саме за `vpc 50`. Проте різні локальні номери `port-channel` збивають з пантелику інженерів під час нічних інцидентів і ламають стандартизовані шаблони автоматизації — завжди тримайте `Po<N>` рівним `vpc <N>`.'
        },
        {
          q: 'Чому Cisco наполегливо не рекомендує статичний `channel-group mode on` на портах-учасниках vPC?',
          a: 'B1-B2: Статичні Port-Channel не обмінюються LACP PDU, тому не виявляють помилкову комутацію, односпрямовані обриви оптики або розбіжності домену vPC. Деталі Senior: У режимі `mode on`, якщо одне плече потрапляє на не-vPC порт, не того піра або має частковий односпрямований збій, комутатор продовжує хешувати трафік у «чорну діру». Режим LACP `mode active` перевіряє ідентичність партнера, паритет домену та двосторонній обмін PDU перед допуском лінка в стан `P`.'
        },
        {
          q: 'Що відбувається з традиційним одношасійним EtherChannel порівняно з vPC Port-Channel під час оновлення ПЗ NX-OS?',
          a: 'B1-B2: Одношасійний EtherChannel повністю падає при перезавантаженні без ISSU, тоді як vPC дозволяє оновлювати піри Nexus по черзі, поки інший продовжує пересилати трафік. Деталі Senior: Оскільки vPC зберігає дві незалежні площини керування NX-OS, можна розвантажити та перезавантажити Peer-2, поки Peer-1 обслуговує 100% продакшн-трафіку на активних лінках LACP, потім відновити Peer-2 і повторити процедуру на Peer-1 — обмежуючи вплив незначним перебалансуванням LACP.'
        }
      ]
    },
    {
      title: 'vPC vs tradycyjny EtherChannel: LACP pojedynczej obudowy vs rozdzielona płaszczyzna sterowania dwóch obudów',
      designBrief:
        'Porównaj jednoobudowowy IEEE 802.3ad EtherChannel/Port-Channel z dwuobudowowym vPC pod kątem wirtualizacji tożsamości LACP, przekazywania ASIC, promienia rażenia obudowy oraz zależności od spójności konfiguracji.',
      overview:
        '**Cel i architektura:** Tradycyjny **EtherChannel** (Port-Channel) łączy wiele portów fizycznych na **jednym fizycznym przełączniku** w jeden interfejs logiczny, usuwając pojedynczy punkt awarii na poziomie łącza, lecz pozostawiając całą obudowę jako jedną domenę awarii. **vPC** rozszerza semantykę Port-Channel na **dwie niezależne obudowy Nexus**, syntetyzując wspólny LACP System ID oraz wirtualny widok mostu dla partnera podrzędnego, przy jednoczesnym zachowaniu wewnętrznie dwóch niezależnych płaszczyzn sterowania, dwóch tablic MAC/ARP i osobnych procesów systemu operacyjnego.',
      keyConcepts: [
        {
          term: 'Zależności: wirtualizacja LACP System ID vs natywny MAC obudowy',
          detail:
            'W jednoobudowowym EtherChannelu LACP naturalnie rozgłasza własny MAC obudowy przełącznika jako LACP System ID. W vPC oba peery muszą rozgłaszać identyczny syntetyczny **vPC System MAC** (wyliczony z `00:23:04:ee:be:<domain-id>`) oraz zgodne `system-priority` w ramkach LACP PDU, aby partner podrzędny uznał, że obie nogi kończą się na jednym logicznym przełączniku.'
        },
        {
          term: 'Przekazywanie pakietów: lokalny ASIC vs synchronizacja między obudowami',
          detail:
            'Jednoobudowowy EtherChannel wyznacza port wyjściowy wyłącznie w lokalnych tablicach ASIC/matrycy. W vPC Peer-1 i Peer-2 uczą się adresów MAC niezależnie na portach lokalnych i synchronizują wpisy MAC/ARP przez **Peer-Link** za pomocą **CFSoE**; ramki przychodzące są zwykle przełączane lokalnie na tym peerze, który je odebrał, chyba że port Orphan Port lub awaria lokalnego łącza vPC wymaga tranzytu przez Peer-Link.'
        },
        {
          term: 'Zachowanie przy awariach i ryzyka operacyjne',
          detail:
            'Jednoobudowowy EtherChannel przetrwa uszkodzenie pojedynczego modułu optycznego czy portu karty liniowej, lecz awaria nadzorcy (supervisor) lub restart OS zrywa jednocześnie 100% połączonych łączy. vPC eliminuje pojedynczy punkt awarii obudowy, ale wprowadza rozproszone tryby awarii — takie jak izolacja Peer-Link, zawieszenie parametrów Type-1 i split-brain — które nie występują w samodzielnym EtherChannelu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Różnice w konfiguracji i weryfikacji',
          detail:
            'Na samodzielnym przełączniku `channel-group 10 mode active` tworzy `port-channel10` bez koordynacji domeny. Na parze vPC Port-Channel wymaga dodatkowo `vpc <id>` pod `interface port-channel<N>`, `feature vpc`, zgodnych ustawień `vpc domain` oraz globalnej i interfejsowej spójności Type-1 weryfikowanej przez `show lacp system-identifier` i `show vpc consistency-parameters interface port-channel<N>`.'
        },
        {
          title: 'Ograniczenia platformy i asymetryczne haszowanie',
          detail:
            'Tradycyjne numery Port-Channel (`Po10`) są czysto lokalne. W vPC numery `Po` mogą technicznie różnić się między peerami, o ile zgadza się `vpc <id>`, lecz dyscyplina operacyjna nakazuje dopasowanie `Po<id>` i `vpc <id>` (np. `Po21` -> `vpc 21`) na obu przełącznikach. Ponadto algorytmy haszowania ECMP/LACP (`src-dst-ip-l4port`) są niezależne po obu stronach — pakiety powrotne mogą legalnie wracać przez przeciwnego peera vPC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie konfiguruj `channel-group <id> mode on` (statyczny EtherChannel bez LACP) na produkcyjnych portach członkowskich vPC, chyba że starsze urządzenie bezwzględnie nie obsługuje LACP. Statyczny `mode on` nie wykrywa jednokierunkowych przerwań światłowodu, błędnego podłączenia do niewłaściwego peera ani niezgodności LACP System-ID, cicho kierując 50% ruchu w czarną dziurę.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: podczas konwersji jednoobudowowego Port-Channel do vPC Port-Channel przygotuj drugiego peera Nexus z portami członkowskimi w stanie `shutdown`, najpierw zastosuj `vpc <id>` na aktywnym peerze (spodziewając się krótkiego przełączenia partner-ID LACP przy zmianie `system-mac`), sprawdź `show lacp neighbor` i dopiero wtedy odblokuj Peer-2; aby wrócić, zamknij porty Peer-2 i usuń `no vpc <id>` w oknie serwisowym.'
        }
      ],
      cliTitles: [
        'Inspekcja syntetycznego vPC LACP System-ID vs lokalny MAC obudowy (Simulated evidence)',
        'Standaryzacja aktywnego trybu LACP i haszowania Port-Channel na Nexus 9000 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lacp system-identifier` na Peer-1 i Peer-2 zwraca dokładnie ten sam syntetyczny vPC System MAC (`00:23:04:ee:be:0a`) oraz zgodny priorytet dla `port-channel30`, natomiast `show port-channel summary` pokazuje `Po30(SU)` z `Eth1/10(P)` na obu peerach.',
      troubleshooting: [
        {
          symptom: 'Przełącznik podrzędny łączy link do Peer-1 w stanie `P` (bundled), ale umieszcza link do Peer-2 w `I` (individual/suspended) w `show port-channel summary`',
          causes: [
            'Na Peer-2 pominięto `vpc 30` pod `interface port-channel30`, przez co Peer-2 rozgłasza swój lokalny fizyczny MAC obudowy zamiast wspólnego vPC System MAC.',
            'vPC Domain ID różni się między Peer-1 i Peer-2, dając dwa różne syntetyczne adresy LACP System MAC.'
          ],
          resolution: [
            'Uruchom `show vpc brief` oraz `show lacp system-identifier` na obu przełącznikach.',
            'Skonfiguruj identyczny `vpc domain <id>` i dodaj `vpc 30` pod `interface port-channel30` na Peer-2, aby oba przełączniki wysyłały ten sam LACP System ID.'
          ]
        },
        {
          symptom: 'Asymetryczne straty pakietów na stanowej zaporze podłączonej przez statyczny Port-Channel `mode on` do pary vPC',
          causes: [
            'Jedna para włókien ma jednokierunkową utratę RX lub błędną listę VLAN na trunku, której statyczny `mode on` nie usuwa z wiązki.',
            'Pominięto LACP (`mode active`), wyłączając protokołową weryfikację ciągłości i tożsamości peera.'
          ],
          resolution: [
            'Przenieś oba peery Nexus i zaporę na `mode active` (LACP) w zaplanowanym oknie zmian.',
            'Sprawdź `show lacp counters` i `show interface ethernet1/10 transceiver details`, aby wyizolować uszkodzoną optykę przed ponownym włączeniem łącza.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: podszywanie LACP System-ID i analiza awarii `mode on`',
        objectives: [
          'Zaobserwować, jak vPC nadpisuje LACP Actor System ID na Port-Channel z `vpc <id>`',
          'Porównać wykrywanie awarii w statycznym `mode on` i LACP `mode active`'
        ],
        steps: [
          'Porównaj wynik `show lacp system-identifier` dla zwykłego Port-Channel bez vPC i dla Port-Channel z `vpc 30` na tym samym przełączniku Nexus 93180YC-FX3.',
          'Przewidź dokładny stan LACP PDU na podrzędnym przełączniku Catalyst, jeśli na Peer-2 pominięto `vpc 30`.',
          'Udokumentuj, dlaczego przed włączeniem `channel-group 30 mode active` z `lacp rate fast` (timery 1 s zamiast 30 s) należy sprawdzić limity CPU zapory ogniowej lub hiperwizora.'
        ]
      },
      interviewQA: [
        {
          q: 'Skąd podrzędny serwer lub przełącznik wie, że może zagregować dwa kable wpięte do dwóch różnych przełączników Nexus bez odrzucenia drugiego łącza przez LACP?',
          a: 'B1-B2: Oba peery Nexus wysyłają dokładnie ten sam wirtualny LACP System ID zamiast swoich rzeczywistych adresów MAC obudów. Szczegóły Senior: Po skonfigurowaniu `vpc <id>` na Port-Channel NX-OS wyznacza wspólny System MAC (`00:23:04:ee:be:<hex domain ID>`) i synchronizuje `system-priority` w domenie. Partner LACP widzi identyczne Actor System ID z obu przełączników i bezpiecznie łączy wszystkie linki w jeden logiczny LAG.'
        },
        {
          q: 'Jeśli Peer-1 używa `interface port-channel 10` z `vpc 50`, a Peer-2 używa `interface port-channel 20` z `vpc 50`, czy vPC się zestawi?',
          a: 'B1-B2: Tak, technicznie vPC dopasowuje numer `vpc <id>` (`50`), a nie lokalny numer `port-channel`, choć rozbieżne numery to zła praktyka operacyjna. Szczegóły Senior: NX-OS mapuje logiczny identyfikator vPC przez Peer-Link właśnie po `vpc 50`. Jednak różne lokalne numery `port-channel` dezorientują inżynierów podczas nocnych awarii i psują ustandaryzowane szablony automatyzacji — zawsze utrzymuj `Po<N>` równe `vpc <N>`.'
        },
        {
          q: 'Dlaczego Cisco stanowczo odradza statyczne `channel-group mode on` na portach członkowskich vPC?',
          a: 'B1-B2: Statyczne Port-Channel nie wymieniają LACP PDU, więc nie potrafią wykryć błędnego okablowania, jednokierunkowych awarii światłowodu ani niezgodności domeny vPC. Szczegóły Senior: Przy `mode on`, jeśli jedna noga trafi na port bez vPC, niewłaściwego peera lub dozna częściowej awarii jednokierunkowej, przełącznik nadal haszuje ruch w czarną dziurę. LACP `mode active` weryfikuje tożsamość partnera, spójność domeny i dwukierunkową ciągłość PDU przed dopuszczeniem łącza do stanu `P`.'
        },
        {
          q: 'Co dzieje się z tradycyjnym jednoobudowowym EtherChannelem w porównaniu z vPC Port-Channel podczas aktualizacji oprogramowania NX-OS?',
          a: 'B1-B2: Jednoobudowowy EtherChannel całkowicie przestaje działać podczas restartu bez ISSU, podczas gdy vPC pozwala aktualizować po jednym peerze Nexus naraz przy zachowaniu ciągłości ruchu na drugim. Szczegóły Senior: Ponieważ vPC utrzymuje dwie niezależne płaszczyzny sterowania NX-OS, możesz odciążyć i zrestartować Peer-2, gdy Peer-1 obsługuje 100% ruchu produkcyjnego na aktywnych nogach LACP, a potem przywrócić Peer-2 i powtórzyć operację na Peer-1 — ograniczając wpływ do drobnego przełączenia LACP.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. nx5d2a-vpc-vs-svl
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-vs-svl',
    {
      title: 'vPC проти Catalyst StackWise Virtual (SVL): подвійна площина керування проти обʼєднаної площини IOS-XE',
      designBrief:
        'Зіставте архітектуру подвійної площини керування Cisco Nexus vPC із єдиною площиною керування SSO у Catalyst 9500/9600 StackWise Virtual (SVL), охоплюючи радіус відмови ISSU/оновлень, DAD проти Peer-Keepalive та паритет маршрутизації/конфігурації.',
      overview:
        '**Призначення та архітектура:** І **Nexus vPC**, і **Catalyst StackWise Virtual (SVL)** забезпечують двошасійний Multi-Chassis EtherChannel (MEC) між двома комутаторами без блокування STP, однак представляють протилежні підходи до площини керування. **SVL** обʼєднує два шасі Catalyst 9500/9600 в один логічний комутатор IOS-XE з **однією активною площиною керування**, одним резервним супервізором (NSF/SSO) та єдиним `running-config`, що синхронізується через StackWise Virtual Link (SVL). **vPC** навмисно зберігає **дві незалежні площини керування NX-OS**, синхронізуючи через CFSoE лише цільовий стан L2/L3/MAC/ARP/vPC, щоб збій площини керування, помилка конфігурації чи падіння BGP/OSPF на Peer-1 не могли автоматично поширитися на Peer-2.',
      keyConcepts: [
        {
          term: 'Площина керування та синхронізація конфігурації (CFSoE проти SSO)',
          detail:
            'У SVL кожна зміна CLI, оновлення таблиці маршрутизації та розрахунок STP виконується один раз на активному комутаторі (Active) і реплікується через Stateful Switchover (SSO) на резервний (Standby) — це виключає дрейф конфігурації, але створює спільний радіус відмови площини керування. У vPC інженери налаштовують обидва піри Nexus окремо (або через NDFC/Ansible) і покладаються на перевірки узгодженості Type-1 для виявлення розбіжностей.'
        },
        {
          term: 'Залежності: Dual-Active Detection (DAD) проти Peer-Keepalive',
          detail:
            'SVL використовує **Dual-Active Detection (DAD)** через ePAGP поверх нижчестоящих MEC Catalyst або виділений Fast-Hello L2-лінк; якщо лінк SVL рветься, колишній Active переходить у **Recovery Mode** (вимикаючи всі порти, крім management/DAD). vPC використовує L3 **Peer-Keepalive** (UDP 3200); якщо Peer-Link падає, поки Keepalive живий, **Operational Secondary** призупиняє свої vPC-порти (та SVI, якщо не виключені), тоді як Operational Primary продовжує пересилати трафік.'
        },
        {
          term: 'Оновлення, ISSU та операційний радіус відмови',
          detail:
            'У SVL перезавантаження чи оновлення без ISSU все одно залежить від перемикання SSO в межах однієї машини станів ОС, і серйозні баги IOS-XE на Active можуть реплікуватися на Standby. У vPC Peer-1 і Peer-2 можуть короткочасно працювати на різних патчах NX-OS під час поетапного оновлення (тимчасова підтримка `N` та `N+1` згідно з release notes Cisco), ізолюючи падіння ОС чи kernel panic межами одного шасі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пересилання пакетів та механіка міжшасійного лінка',
          detail:
            'SVL розглядає StackWise Virtual Link як внутрішнє розширення обʼєднувальної шини, що передає і керуючий трафік, і кадри даних із заголовками StackWise; локальне пересилання (`switch-local`) все одно застосовується, де можливо. vPC розглядає **Peer-Link** як явний транк IEEE 802.1Q, що несе кадри керування CFSoE, трафік Orphan Port і резервні потоки при відмові учасника, керовані апаратним правилом vPC Loop Avoidance Rule.'
        },
        {
          title: 'Обмеження платформи та місце в архітектурі',
          detail:
            'SVL підтримується на кампусних/ядрових платформах **Catalyst 9400/9500/9600** IOS-XE (потребує ліцензії Network Advantage та повного паритету заліза/ПЗ) і пасує до кампусних ядер розподілу, де цінується керування з єдиної консолі. vPC є нативним для дата-центрових комутаторів **Nexus 9000/7000/5000/3000 NX-OS**, підтримуючи розширення VXLAN Anycast VTEP (`fabric peering` / virtual vPC), які SVL не вміє.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не плутайте однокомутаторну операційну модель SVL із двокомутаторною моделлю vPC. У SVL внесення несумісного ACL чи петлі маршрутизації через `conf t` вражає обидва шасі одночасно; у vPC забуте застосування змін VLAN або ACL на Peer-2 створює тиху «чорну діру» або асиметричні втрати через невідповідність Type-2.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: на NX-OS vPC знімайте незалежні знімки `checkpoint` на обох Peer-1 і Peer-2 перед зміною, щоб спершу перевірити Peer-2 і виконати `rollback running-config checkpoint <name>` на одному пірі, не зачіпаючи здоровий Primary. На IOS-XE SVL покладайтеся на `configure terminal revert timer <minutes>` (`archive` config-rollback), щоб випадкове блокування доступу автоматично відкотилося по всій обʼєднаній площині керування.'
        }
      ],
      cliTitles: [
        'Інспекція подвійної площини керування Nexus vPC проти парадигми SVL (Simulated evidence)',
        'Довідник порівняння Dual-Active Detection у Catalyst 9500 SVL (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на Nexus vPC `show bgp all summary` і `show vpc role` показують два окремі router ID і незалежні площини керування, синхронізовані лише на рівні vPC; на Catalyst SVL `show switch virtual` і `show redundancy states` підтверджують одну активну площину керування з Standby SSO, що поділяють єдину логічну конфігурацію.',
      comparisonTable: {
        title: 'Cisco Nexus vPC проти Catalyst 9500/9600 StackWise Virtual (SVL)',
        headers: ['Архітектурний критерій', 'Cisco Nexus vPC (NX-OS)', 'Catalyst StackWise Virtual (IOS-XE)'],
        rows: [
          ['Кількість площин керування', '2 незалежні площини керування (STP, BGP, OSPF, MAC)', '1 єдина площина Active + 1 Standby SSO'],
          ['Керування конфігурацією', 'Налаштовується на кожному пірі (рекомендовано автоматизацію/NDFC)', 'Єдиний спільний `running-config`'],
          ['Міжшасійний лінк', 'vPC Peer-Link (стандартний L2-транк + CFSoE)', 'SVL (лінк керування/даних StackWise 10G/25G/40G/100G)'],
          ['Виявлення split-brain', 'Позасмуговий L3 Peer-Keepalive (UDP 3200)', 'DAD (лінк Fast-Hello або ePAGP поверх MEC)'],
          ['Хто виживає при розриві лінка', 'Operational Primary виживає; Secondary призупиняє vPC', 'Standby стає Active; колишній Active переходить у Recovery Mode'],
          ['Основний сценарій застосування', 'Data Center ToR/Leaf/Aggregation та VXLAN', 'Кампусне ядро / розподіл та агрегація L2/L3 MEC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер із кампусним досвідом змінює `bgp router-id` або додає `vlan 150` на Nexus Peer-1 і вважає, що Peer-2 автоматично успадкує зміну',
          causes: [
            'Інженер застосував ментальну модель єдиної площини керування SVL до пари vPC.',
            'Між пірами vPC немає автосинхронізації конфігурації (`cfs` синхронізує лише робочий стан/MAC/ARP/IGMP і перевіряє паритет Type-1/2).'
          ],
          resolution: [
            'Негайно застосуйте ідентичні блоки VLAN і Port-Channel на Peer-2.',
            'Перевірте паритет через `show vpc consistency-parameters global` та `show vpc consistency-parameters vlans`, а також впровадьте шаблони Ansible/NDFC для пар vPC.'
          ]
        },
        {
          symptom: 'Пара SVL переходить у Dual-Active Recovery Mode після обриву лінка SVL, тоді як інженери очікували поведінки Primary/Secondary як у vPC',
          causes: [
            'SVL DAD переводить старий Active-комутатор у Recovery Mode (блокуючи користувацькі порти), тоді як vPC дозволяє Operational Primary продовжувати пересилання.',
            'Лінк DAD Fast-Hello був відсутній або вийшов з ладу одночасно з SVL.'
          ],
          resolution: [
            'Спершу відновіть фізичну звʼязність лінка SVL, а потім перезавантажте або виведіть комутатор із Dual-Active Recovery Mode за процедурою IOS-XE SVL.',
            'Прокладайте виділені лінки Fast-Hello DAD окремими фізичними трасами від лінків SVL.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: матриця радіуса відмови площини керування — vPC проти SVL',
        objectives: [
          'Зіставити поширення збоїв для падіння процесів керування, помилкових комітів CLI та розривів міжшасійного лінка у vPC та SVL'
        ],
        steps: [
          'Порівняйте, що станеться у vPC та SVL, якщо: (a) процес BGP впаде на Switch-1, (b) інженер випадково видалить VLAN 100 на Switch-1, і (c) міжшасійний лінк буде перерізано при живому DAD/Keepalive.',
          'Визначте, який комутатор залишається активним у кожному сценарії збою (Operational Primary проти SVL Standby, що став Active).',
          'Обґрунтуйте, чи варто розгортати vPC чи SVL для пари leaf-комутаторів фінансового Data Center рівня Tier-1 за критерієм ізоляції відмов.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому архітектори Data Center надають перевагу подвійній площині керування vPC перед обʼєднаною площиною StackWise Virtual?',
          a: 'B1-B2: Збереження двох окремих площин керування означає, що помилка ПЗ, хибне оновлення BGP чи збій ОС на одному комутаторі не виведуть автоматично з ладу другий комутатор. Деталі Senior: У SVL Active і Standby ділять реплікацію стану SSO, тому певні пошкодження памʼяті площини керування чи помилкові конфігурації поширюються на обидва шасі, а великі оновлення IOS-XE тісно звʼязують обидва комутатори. vPC обмінює відмову від автосинхронізації конфігурації на справжню ізоляцію площин керування рівня шасі та незалежні почергові оновлення.'
        },
        {
          q: 'Який комутатор продовжує пересилати трафік при обриві міжшасійного лінка у vPC проти StackWise Virtual (за умови справного Keepalive/DAD)?',
          a: 'B1-B2: У vPC продовжує пересилати Operational Primary; у SVL Standby перебирає роль Active, а колишній Active переходить у Recovery Mode. Деталі Senior: Оскільки vPC Peer-Keepalive дає змогу Operational Secondary переконатися, що Primary живий, Secondary призупиняє свої порти vPC і SVI, а Primary залишається в строю. У SVL DAD змушує Standby стати Active і водночас переводить старий Active у Dual-Active Recovery Mode, щоб дві ідентичні площини керування не передавали одночасно.'
        },
        {
          q: 'Чи синхронізує Cisco vPC автоматично зміни `running-config` із Peer-1 на Peer-2, як це робить StackWise Virtual?',
          a: 'B1-B2: Ні — vPC лише перевіряє, чи збігаються критичні параметри; ви самі (або через автоматизацію) маєте налаштувати обидва Nexus ідентично. Деталі Senior: CFSoE передає лише стан часу виконання (таблиці MAC, ARP/ND за ввімкнення, IGMP snooping, STP BPDU та метадані перевірок узгодженості), але ніколи рядки конфігурації CLI. Експлуатаційні команди використовують NDFC, Terraform або Ansible для запобігання дрейфу конфігурацій Peer-1/Peer-2.'
        },
        {
          q: 'Коли Catalyst StackWise Virtual (SVL) є правильним архітектурним вибором замість Nexus vPC?',
          a: 'B1-B2: У кампусних ядрах та шарі розподілу, де єдина конфігурація, NSF/SSO та кампусний функціонал IOS-XE важливіші за VXLAN у ЦОД або незалежні площини керування. Деталі Senior: Catalyst 9500/9600 SVL спрощує кампусну експлуатацію однією точкою CLI, безшовною агрегацією доступу PoE/StackWise через ePAGP DAD та інтеграцією з SD-Access border/control — можливостями поза фокусом Nexus 9000 для ЦОД.'
        }
      ]
    },
    {
      title: 'vPC vs Catalyst StackWise Virtual (SVL): dwie płaszczyzny sterowania vs połączona płaszczyzna IOS-XE',
      designBrief:
        'Zestaw architekturę podwójnej płaszczyzny sterowania Cisco Nexus vPC z pojedynczą płaszczyzną SSO Catalyst 9500/9600 StackWise Virtual (SVL), uwzględniając promień rażenia ISSU/aktualizacji, DAD vs Peer-Keepalive oraz spójność routingu i konfiguracji.',
      overview:
        '**Cel i architektura:** Zarówno **Nexus vPC**, jak i **Catalyst StackWise Virtual (SVL)** zapewniają dwuobudowowy Multi-Chassis EtherChannel (MEC) między dwoma przełącznikami bez blokowania STP, jednak reprezentują skrajnie odmienne podejścia do płaszczyzny sterowania. **SVL** łączy dwie obudowy Catalyst 9500/9600 w jeden logiczny przełącznik IOS-XE z **jedną aktywną płaszczyzną sterowania**, jednym zapasowym nadzorcą (NSF/SSO) i jedną zunifikowaną konfiguracją `running-config` synchronizowaną przez StackWise Virtual Link (SVL). **vPC** celowo utrzymuje **dwie niezależne płaszczyzny sterowania NX-OS**, synchronizując przez CFSoE wyłącznie wybrany stan L2/L3/MAC/ARP/vPC, aby błąd płaszczyzny sterowania, pomyłka konfiguracyjna czy awaria BGP/OSPF na Peer-1 nie mogła automatycznie przenieść się na Peer-2.',
      keyConcepts: [
        {
          term: 'Płaszczyzna sterowania i synchronizacja konfiguracji (CFSoE vs SSO)',
          detail:
            'W SVL każda zmiana CLI, aktualizacja tablicy routingu i przeliczenie STP wykonuje się raz na przełączniku Active i replikuje przez Stateful Switchover (SSO) na Standby — co eliminuje dryf konfiguracji, ale tworzy wspólny promień rażenia płaszczyzny sterowania. W vPC inżynierowie konfigurują oba peery Nexus oddzielnie (lub przez NDFC/Ansible) i polegają na kontrolach spójności Type-1, aby wykrywać rozbieżności.'
        },
        {
          term: 'Zależności: Dual-Active Detection (DAD) vs Peer-Keepalive',
          detail:
            'SVL używa **Dual-Active Detection (DAD)** przez ePAGP na podrzędnych łączach Catalyst MEC lub dedykowanym łączu Fast-Hello L2; jeśli łącze SVL ulegnie awarii, dawny przełącznik Active wchodzi w **Recovery Mode** (wyłączając wszystkie porty poza management/DAD). vPC korzysta z L3 **Peer-Keepalive** (UDP 3200); gdy Peer-Link zawiedzie przy działającym Keepalive, **Operational Secondary** zawiesza swoje porty vPC (oraz SVI, jeśli nie są wykluczone), a Operational Primary kontynuuje przekazywanie.'
        },
        {
          term: 'Aktualizacje, ISSU i operacyjny promień rażenia',
          detail:
            'W SVL restart lub aktualizacja bez ISSU nadal opiera się na przełączeniu SSO w obrębie jednej maszyny stanów OS, a poważne błędy IOS-XE dotyczące Active mogą replikować się na Standby. W vPC Peer-1 i Peer-2 mogą przejściowo działać na różnych poprawkach NX-OS podczas aktualizacji kroczącej (tymczasowe wsparcie `N` i `N+1` zgodnie z dokumentacją wydania Cisco), izolując awarie OS i kernel panic do jednej obudowy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przekazywanie pakietów i mechanika łącza między obudowami',
          detail:
            'SVL traktuje StackWise Virtual Link jako wewnętrzne rozszerzenie magistrali przenoszące zarówno ruch sterujący, jak i ramki danych z nagłówkami StackWise; przekazywanie lokalne (`switch-local`) nadal obowiązuje tam, gdzie to możliwe. vPC traktuje **Peer-Link** jako jawny trunk IEEE 802.1Q przenoszący ramki sterujące CFSoE, ruch Orphan Port oraz zapasowy ruch awaryjny podlegający sprzętowej regule vPC Loop Avoidance Rule.'
        },
        {
          title: 'Ograniczenia platformy i miejsce w architekturze',
          detail:
            'SVL jest wspierany na kampusowych/rdzeniowych platformach **Catalyst 9400/9500/9600** IOS-XE (wymaga licencji Network Advantage i ścisłej zgodności sprzętu/oprogramowania) oraz sprawdza się w kampusowych rdzeniach dystrybucyjnych ceniących zarządzanie z jednego punktu. vPC jest natywny dla przełączników centrum danych **Nexus 9000/7000/5000/3000 NX-OS** i obsługuje rozszerzenia VXLAN Anycast VTEP (`fabric peering` / virtual vPC), których SVL nie realizuje.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie myl jednoprzełącznikowego modelu operacyjnego SVL z dwuprzełącznikowym modelem vPC. W SVL wprowadzenie błędnego ACL lub pętli routingu przez `conf t` uderza w obie obudowy naraz; w vPC pominięcie aktualizacji VLAN lub ACL na Peer-2 powoduje ciche czarne dziury Type-2 lub asymetryczne straty.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: w NX-OS vPC twórz niezależne migawki `checkpoint` na Peer-1 i Peer-2 przed każdą zmianą, aby przetestować najpierw Peer-2 i móc wykonać `rollback running-config checkpoint <name>` na jednym peerze bez ruszania zdrowego Primary. W IOS-XE SVL stosuj `configure terminal revert timer <minutes>` (`archive` config-rollback), aby przypadkowe odcięcie dostępu automatycznie cofnęło się w całej wspólnej płaszczyźnie sterowania.'
        }
      ],
      cliTitles: [
        'Inspekcja podwójnej płaszczyzny sterowania Nexus vPC vs paradygmat SVL (Simulated evidence)',
        'Porównawczy punkt odniesienia Dual-Active Detection w Catalyst 9500 SVL (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): w Nexus vPC polecenia `show bgp all summary` i `show vpc role` pokazują dwa odrębne router ID i niezależne płaszczyzny sterowania zsynchronizowane wyłącznie w warstwie vPC; w Catalyst SVL `show switch virtual` i `show redundancy states` potwierdzają jedną płaszczyznę Active z Standby SSO dzielącą jedną logiczną konfigurację.',
      comparisonTable: {
        title: 'Cisco Nexus vPC vs Catalyst 9500/9600 StackWise Virtual (SVL)',
        headers: ['Kryterium architektury', 'Cisco Nexus vPC (NX-OS)', 'Catalyst StackWise Virtual (IOS-XE)'],
        rows: [
          ['Liczba płaszczyzn sterowania', '2 niezależne płaszczyzny sterowania (STP, BGP, OSPF, MAC)', '1 wspólna płaszczyzna Active + 1 Standby SSO'],
          ['Zarządzanie konfiguracją', 'Konfigurowane osobno na peerze (zalecana automatyzacja/NDFC)', 'Pojedyncza wspólna `running-config`'],
          ['Łącze między obudowami', 'vPC Peer-Link (standardowy trunk L2 + CFSoE)', 'SVL (łącze sterowania/danych StackWise 10G/25G/40G/100G)'],
          ['Wykrywanie split-brain', 'Pozapasmowy L3 Peer-Keepalive (UDP 3200)', 'DAD (łącze Fast-Hello lub ePAGP na MEC)'],
          ['Ocalały po awarii łącza między obudowami', 'Operational Primary działa dalej; Secondary zawiesza porty vPC', 'Standby przejmuje rolę Active; dawny Active wchodzi w Recovery Mode'],
          ['Główne zastosowanie', 'Data Center ToR/Leaf/Aggregation i VXLAN', 'Kampusowy rdzeń / dystrybucja oraz agregacja L2/L3 MEC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier z doświadczeniem kampusowym zmienia `bgp router-id` lub dodaje `vlan 150` na Nexus Peer-1 i zakłada, że Peer-2 automatycznie to odziedziczy',
          causes: [
            'Inżynier zastosował model myślowy pojedynczej płaszczyzny sterowania SVL do pary vPC.',
            'Między peerami vPC nie ma synchronizacji konfiguracji (`cfs` synchronizuje wyłącznie stan czasu pracy/MAC/ARP/IGMP i sprawdza zgodność Type-1/2).'
          ],
          resolution: [
            'Natychmiast zastosuj identyczne sekcje VLAN i Port-Channel na Peer-2.',
            'Zweryfikuj zgodność przez `show vpc consistency-parameters global` oraz `show vpc consistency-parameters vlans` i wdróż szablony Ansible/NDFC dla par vPC.'
          ]
        },
        {
          symptom: 'Para SVL wchodzi w Dual-Active Recovery Mode po przecięciu łącza SVL, gdy inżynierowie spodziewali się zachowania Primary/Secondary jak w vPC',
          causes: [
            'SVL DAD przełącza dawny przełącznik Active w Recovery Mode (blokując porty użytkowników), podczas gdy vPC pozwala Operational Primary kontynuować przekazywanie.',
            'Brakowało łącza DAD Fast-Hello lub uległo ono awarii jednocześnie z SVL.'
          ],
          resolution: [
            'Najpierw przywróć fizyczną łączność SVL, a następnie zrestartuj lub wyprowadź przełącznik z Dual-Active Recovery Mode zgodnie z procedurą IOS-XE SVL.',
            'Prowadź dedykowane łącza Fast-Hello DAD fizycznie rozdzielonymi trasami względem łącz SVL.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: macierz promienia rażenia płaszczyzny sterowania — vPC vs SVL',
        objectives: [
          'Zmapować propagację awarii dla zawieszenia procesów sterowania, błędnych zmian CLI i przecięcia łącza między obudowami w vPC oraz SVL'
        ],
        steps: [
          'Porównaj zachowanie vPC i SVL, gdy: (a) proces BGP ulegnie awarii na Switch-1, (b) inżynier przypadkowo usunie VLAN 100 na Switch-1 oraz (c) łącze między obudowami zostanie przecięte przy sprawnym DAD/Keepalive.',
          'Wskaż, który przełącznik pozostaje aktywny w każdym scenariuszu awarii (Operational Primary vs SVL Standby promowany do Active).',
          'Zarekomenduj vPC lub SVL dla pary przełączników leaf w centrum danych finansowym Tier-1 i uzasadnij wybór kryteriami izolacji błędów.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego architekci centrów danych przedkładają podwójną płaszczyznę sterowania vPC nad pojedynczą połączoną płaszczyznę StackWise Virtual?',
          a: 'B1-B2: Utrzymanie dwóch osobnych płaszczyzn sterowania sprawia, że błąd oprogramowania, zła aktualizacja BGP czy awaria OS na jednym przełączniku nie unieruchamia automatycznie drugiego przełącznika. Szczegóły Senior: W SVL Active i Standby współdzielą replikację stanu SSO, więc niektóre uszkodzenia pamięci płaszczyzny sterowania lub błędne konfiguracje przenoszą się na obie obudowy, a duże aktualizacje IOS-XE ściśle wiążą oba przełączniki. vPC rezygnuje z automatycznej synchronizacji konfiguracji na rzecz prawdziwej izolacji płaszczyzn sterowania i niezależnych aktualizacji kroczących.'
        },
        {
          q: 'Który przełącznik nadal przekazuje ruch po awarii łącza między obudowami w vPC w porównaniu ze StackWise Virtual (przy sprawnym Keepalive/DAD)?',
          a: 'B1-B2: W vPC dalej przekazuje Operational Primary; w SVL rolę Active przejmuje Standby, a dawny Active przechodzi w Recovery Mode. Szczegóły Senior: Ponieważ vPC Peer-Keepalive pozwala Operational Secondary wykryć, że Primary żyje, Secondary zawiesza swoje porty członkowskie vPC i SVI, a Primary pozostaje online. W SVL DAD powoduje przejęcie roli Active przez obudowę Standby i wymusza przejście starego Active w Dual-Active Recovery Mode, aby dwie identyczne płaszczyzny sterowania nie nadawały naraz.'
        },
        {
          q: 'Czy Cisco vPC automatycznie synchronizuje zmiany `running-config` z Peer-1 na Peer-2 tak jak StackWise Virtual?',
          a: 'B1-B2: Nie — vPC tylko sprawdza, czy krytyczne parametry się zgadzają; musisz skonfigurować oba przełączniki Nexus identycznie samodzielnie (lub przez automatyzację). Szczegóły Senior: CFSoE przenosi stan czasu wykonania (tablice MAC, ARP/ND po włączeniu, IGMP snooping, STP BPDU i metadane testów spójności), nigdy wierszy konfiguracji CLI. Zespoły operacyjne stosują NDFC, Terraform lub Ansible, aby zapobiegać dryfowi konfiguracji Peer-1/Peer-2.'
        },
        {
          q: 'Kiedy Catalyst StackWise Virtual (SVL) jest właściwym wyborem architektonicznym zamiast Nexus vPC?',
          a: 'B1-B2: W rdzeniach kampusowych i warstwach dystrybucji, gdzie zunifikowana konfiguracja, NSF/SSO i kampusowe funkcje IOS-XE są ważniejsze niż VXLAN w centrum danych czy niezależne płaszczyzny sterowania. Szczegóły Senior: Catalyst 9500/9600 SVL upraszcza operacje kampusowe jednym punktem CLI, płynną agregacją dostępu PoE/StackWise przez ePAGP DAD oraz integracją z SD-Access border/control — możliwościami poza obszarem centrum danych Nexus 9000.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. nx5d2a-vpc-vs-physical-stack
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-vs-physical-stack',
    {
      title: 'vPC проти фізичного стекування комутаторів: ізоляція збоїв, оновлення та радіус відмови порівняно з Catalyst 9300 StackWise',
      designBrief:
        'Порівняйте фізичне стекування по обʼєднувальній шині (Catalyst 9300 StackWise-480/1T) із Nexus vPC за простоєм при оновленні, радіусом відмови площини керування, дальністю кабелювання та резервуванням стійок Data Center.',
      overview:
        '**Призначення та архітектура:** Фізичне стекування комутаторів — на прикладі **Catalyst 9300 StackWise-480/1T** — зʼєднує до 8 комутаторів фірмовими задніми стек-кабелями в одне спільне кільце backplane та єдиний образ ОС Active/Standby IOS-XE. Хоча стекування суттєво спрощує керування PoE-доступом у комутаційній шафі, спільний образ ОС, синхронне перезавантаження всього стеку під час великих оновлень і коротка довжина мідних стек-кабелів роблять його непридатним для високонадійних пар ToR/агрегації в Data Center. **vPC** замінює фірмові кільця backplane стандартною волоконною оптикою (10G/25G/40G/100G+), ізолює відмови межами одного комутатора та дозволяє почергове оновлення ОС по одному піру.',
      keyConcepts: [
        {
          term: 'Залежності: фірмові кільцеві кабелі проти стандартного оптичного Peer-Link',
          detail:
            'Фізичне стекування привʼязує комутатори на відстані сантиметрів/метрів за допомогою фірмових мідних кабелів StackWise (макс. ~3 м). vPC використовує стандартні оптичні трансивери SFP28/QSFP28/QSFP-DD по одномодовому або багатомодовому волокну, даючи змогу розміщувати піри vPC у сусідніх стійках, протилежних рядах або навіть у різних будівлях кампусу/метро (в межах бюджету RTT та оптики).'
        },
        {
          term: 'Поведінка при відмовах і радіус відмови при оновленні',
          detail:
            'Оновлення фізичного стеку Catalyst між великими релізами без ISSU зазвичай перезавантажує весь стек одночасно — відключаючи 100% підключених хостів на 5–10 хвилин. У парі vPC кожен Nexus 9000 оновлюється незалежно: Peer-2 розвантажується та перезавантажується, поки Peer-1 підтримує всі dual-homed робочі навантаження vPC.'
        },
        {
          term: 'Операційні ризики та реальність single-homed доступу',
          detail:
            'У комутаційній шафі кінцеві ПК/AP підключені одним кабелем (single-homed), тож фізичне стекування все одно залишає залежність від одного порту на користувача, максимізуючи щільність PoE/портів. У Data Center критичні сервери, СЗД та фаєрволи мають подвійні NIC — тому ізоляція двох шасі у vPC незрівнянно краща за спільну шину стеку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пересилання пакетів: кільце стеку проти локальної переваги vPC',
          detail:
            'Фізичний стек пересилає міжблоковий трафік через кільцеву фабрику StackWise незалежно від того, який учасник прийняв кадр. Пара vPC використовує **локальну перевагу пересилання (local preference forwarding)**: кадри, що приходять на Peer-1 і призначені для вищестоящого маршрутизованого аплінка чи іншого локального vPC, виходять безпосередньо з Peer-1, не витрачаючи смугу Peer-Link.'
        },
        {
          title: 'Обмеження платформи та змішування обладнання',
          detail:
            'Стеки Catalyst вимагають однакових версій IOS-XE та сумісних SKU одного сімейства стеку (наприклад, обмеження між C9300 і C9300X), працюючи як єдиний блок. Nexus vPC потребує однакових апаратних можливостей для узгодженості функцій ASIC (Cisco рекомендує ідентичні моделі Nexus 9300 / лінійні карти на обох пірах), хоча короткочасний перекіс версій NX-OS `N` проти `N+1` підтримується спеціально під час почергових оновлень.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не вважайте фізичний стек Catalyst еквівалентом двох незалежних комутаторів для dual-homed СЗД або кластеризації фаєрволів — один kernel panic IOS-XE, гонка вибору майстра стеку або одночасне оновлення ПЗ стеку переривають роботу кожної NIC, підключеної до цього стеку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: під час оновлення NX-OS у Nexus vPC спершу оновлюйте Secondary командою `install all nxos bootflash:<image>`, залишаючи Primary недоторканим на перевіреному образі; якщо Secondary не проходить післяоновлювальну перевірку (`show vpc brief`, `show vpc consistency-parameters global`), залиште Primary обслуговувати живі навантаження й чисто поверніть Secondary на попередній образ `boot nxos`.'
        }
      ],
      cliTitles: [
        'Незалежний образ шасі Nexus vPC та готовність до почергового оновлення (Simulated evidence)',
        'Аудит локального пересилання та трафіку Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact` перевіряє передумови безрозривного/почергового оновлення на одному шасі Nexus незалежно, а `show interface port-channel 10 counters brief` підтверджує, що Peer-Link не перевантажений зайвим транзитним трафіком east-west під час нормальної dual-homed роботи.',
      comparisonTable: {
        title: 'Фізичне стекування (Catalyst 9300) проти Cisco Nexus vPC',
        headers: ['Вимір', 'Фізичне стекування (C9300 StackWise)', 'Пара Nexus vPC (N9K NX-OS)'],
        rows: [
          ['Середовище зʼєднання', 'Фірмові мідні стек-кабелі (<=3 м)', 'Стандартна оптика Ethernet (10G–400G)'],
          ['ОС / площина керування', '1 спільна площина Active на до 8 комутаторів', '2 незалежні площини керування NX-OS'],
          ['Вплив перезавантаження при ТО', 'Перезавантаження всього стеку при великих оновленнях (усі порти падають)', 'Оновлення по одному піру, поки інший несе vPC'],
          ['Відповідність dual-NIC у ЦОД', 'Погана (спільна SPOF ОС/шини)', 'Ідеальна (незалежні шасі + активний/активний LACP)'],
          ['Відповідність кампусному доступу / PoE', 'Оптимальна (PoE+, один IP, 384+ портів)', 'Не застосовується (ЦОД-комутатори Nexus без PoE)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Високе завантаження Peer-Link після міграції серверів із фізичного стеку на пару vPC',
          causes: [
            'Сервери підключили лише до одного комутатора Nexus (Orphan Port) замість dual-homed Port-Channel LACP `vpc <id>`.',
            'На L3 SVI маршрутизації бракує `peer-gateway` для систем NAS/балансувальників навантаження, які відповідають на фізичні MAC маршрутизатора.'
          ],
          resolution: [
            'Проведіть аудит `show vpc orphan-ports` та переведіть критичні сервери з двома NIC у LACP Port-Channel `vpc <id>`.',
            'Увімкніть `peer-gateway` під `vpc domain <id>` на обох пірах Nexus, щоб прибрати шпильки (hairpinning) через Peer-Link.'
          ]
        },
        {
          symptom: 'Peer-1 і Peer-2 повідомляють про невідповідність статусу узгодженості під час поетапного вікна оновлення NX-OS',
          causes: [
            'Значення за замовчуванням для інтерфейсу чи глобальної функції змінилося між релізами NX-OS, поки Peer-2 працює на цільовому релізі, а Peer-1 ще на старому.',
            'Інженер змінив поточну конфігурацію в проміжному вікні `N`/`N+1`.'
          ],
          resolution: [
            'Заморозьте будь-які зміни конфігурації на час почергових оновлень vPC (дисципліна `config-sync`).',
            'Перевірте `show vpc consistency-parameters global` і завершіть оновлення другого піра для відновлення повного паритету версій NX-OS.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: аудит радіуса відмови — стековий ToR проти пари vPC ToR',
        objectives: [
          'Оцінити фізичну дальність кабелів, час простою на оновлення та домени відмови між стекуванням Catalyst і Nexus vPC'
        ],
        steps: [
          'Обчисліть сумарні хвилини простою серверів під час щорічного циклу патчів безпеки ОС для 10 dual-homed стійок із використанням (a) одного 2-блокового стеку на стійку проти (b) 2x Nexus 93180YC-FX3 у vPC.',
          'Покажіть на схемі, чому Peer-Link між двома сусідніми рядами серверів (`Row A` та `Row B`) фізично неможливий на мідних кабелях StackWise.',
          'Перелічіть 3 попередні перевірки, обовʼязкові перед перезавантаженням Peer-2 для оновлення NX-OS, щоб однопідключені Orphan Port не стали несподіванкою.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому в Data Center уникають фізичного стекування Top-of-Rack комутаторів, навіть якщо вендор продає стекові моделі?',
          a: 'B1-B2: Фізичне стекування створює спільну програмну та шинну одиничну точку відмови, а оновлення часто перезавантажують увесь стек одночасно. Деталі Senior: У фізичному стеку kernel panic, пошкодження стек-кільця або велике оновлення ОС одночасно зачіпають кожен комутатор-учасник — кладучи обидві NIC dual-homed серверів. vPC тримає два незалежні комутатори NX-OS ізольованими, тому одне шасі може впасти або оновитися, поки інше продовжує пересилати продакшн-трафік.'
        },
        {
          q: 'Чи можна розтягнути vPC Peer-Link між різними стійками чи рядами в Data Center?',
          a: 'B1-B2: Так, бо Peer-Link використовує стандартні оптичні Ethernet-лінки замість коротких фірмових стек-кабелів. Деталі Senior: Застосовуючи оптику 25G/100G single-mode або multi-mode, піри vPC можна розмістити в різних стійках із незалежним живленням, у шафах End-of-Row або сусідніх залах ЦОД із винесеним на позасмуговий тракт Peer-Keepalive — що фізично неможливо з мідними кільцями StackWise довжиною 0,5–3 м.'
        },
        {
          q: 'Чому vPC зазвичай споживає значно менше пропускної здатності міжкомутаторного лінка, ніж фізичний стек за симетричного навантаження?',
          a: 'B1-B2: Комутатори vPC залишають більшість трафіку локально на тому комутаторі, який його прийняв, замість ганяти все через спільне кільце backplane. Деталі Senior: Завдяки локальній перевазі пересилання vPC і симетричним L3 ECMP/Anycast SVI на обох leaf-комутаторах кадри, що прийшли на Peer-1, виходять із Peer-1 напряму. Peer-Link переважно несе стан CFSoE, потоки Orphan Port і аварійний трафік при падінні локального плеча vPC.'
        },
        {
          q: 'Якого правила заморожування конфігурації потрібно дотримуватися під час почергового оновлення пари vPC по одному комутатору?',
          a: 'B1-B2: Ніколи не вносьте зміни до конфігурації, поки два комутатори Nexus працюють на різних версіях ПЗ NX-OS. Деталі Senior: Cisco підтримує тимчасову розбіжність версій виключно під час керованих почергових оновлень. Зміна VLAN, Port-Channel або функцій посеред оновлення створює ризик розбіжностей Type-1 чи несумісності CFSoE, доки обидва комутатори не зійдуться на одному релізі NX-OS.'
        }
      ]
    },
    {
      title: 'vPC vs fizyczne stackowanie przełączników: izolacja awarii, aktualizacje i promień rażenia vs Catalyst 9300 StackWise',
      designBrief:
        'Porównaj fizyczne stackowanie po magistrali (Catalyst 9300 StackWise-480/1T) z Nexus vPC w zakresie przestojów aktualizacyjnych, promienia rażenia płaszczyzny sterowania, zasięgu okablowania oraz redundancji szaf w centrum danych.',
      overview:
        '**Cel i architektura:** Fizyczne stackowanie przełączników — na przykładzie **Catalyst 9300 StackWise-480/1T** — łączy do 8 przełączników dedykowanymi tylnymi kablami stackującymi we wspólny pierścień backplane i jeden obraz systemu IOS-XE Active/Standby. Choć stackowanie wyraźnie upraszcza zarządzanie dostępem PoE w szafie dystrybucyjnej, wspólny obraz OS, synchroniczny restart całego stacku przy dużych aktualizacjach oraz krótki zasięg miedzianych kabli wykluczają je z wysokodostępnych par ToR/agregacji w centrach danych. **vPC** zastępuje własnościowe pierścienie backplane standardową optyką światłowodową (10G/25G/40G/100G+), izoluje awarie do pojedynczego przełącznika i pozwala aktualizować OS po jednym peerze naraz.',
      keyConcepts: [
        {
          term: 'Zależności: własnościowe kable pierścieniowe vs standardowy światłowodowy Peer-Link',
          detail:
            'Fizyczne stackowanie wiąże przełączniki na odległość centymetrów/metrów własnościowymi kablami miedzianymi StackWise (maks. ~3 m). vPC używa standardowych transceiverów optycznych SFP28/QSFP28/QSFP-DD na światłowodzie jednomodowym lub wielomodowym, co pozwala umieścić peery vPC w sąsiednich szafach, przeciwległych rzędach lub nawet różnych budynkach kampusu (w granicach budżetu RTT i optyki).'
        },
        {
          term: 'Zachowanie przy awariach i promień rażenia aktualizacji',
          detail:
            'Aktualizacja fizycznego stacku Catalyst między dużymi wydaniami bez ISSU zazwyczaj restartuje cały stack jednocześnie — odcinając 100% podłączonych hostów na 5–10 minut. W parze vPC każdy Nexus 9000 jest aktualizowany niezależnie: Peer-2 zostaje odciążony i zrestartowany, podczas gdy Peer-1 utrzymuje wszystkie obciążenia dual-homed vPC.'
        },
        {
          term: 'Ryzyka operacyjne i realia dostępu single-homed',
          detail:
            'W szafie biurowej komputery i AP są podłączone jednym kablem (single-homed), więc fizyczne stackowanie nadal zostawia zależność od pojedynczego portu na użytkownika przy maksymalizacji gęstości PoE/portów. W centrum danych kluczowe serwery, macierze i zapory mają podwójne karty NIC — dzięki czemu izolacja dwóch obudów w vPC jest znacznie lepsza niż wspólna magistrala stacku.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przekazywanie pakietów: pierścień stacku vs lokalna preferencja vPC',
          detail:
            'Fizyczny stack przekazuje ruch międzymodułowy przez pierścień StackWise niezależnie od tego, który członek odebrał ramkę. Para vPC stosuje **lokalną preferencję przekazywania (local preference forwarding)**: ramki przychodzące na Peer-1 kierowane do nadrzędnego trasowanego uplinku lub innego lokalnego vPC wychodzą bezpośrednio z Peer-1 bez zużywania pasma Peer-Link.'
        },
        {
          title: 'Ograniczenia platformy i mieszanie sprzętu',
          detail:
            'Stacki Catalyst wymagają zgodnych wersji IOS-XE i kompatybilnych modeli z jednej rodziny stacku (np. ograniczenia między C9300 i C9300X), działając jako jedna jednostka. Nexus vPC wymaga zgodnych możliwości sprzętowych dla spójnych funkcji ASIC (Cisco zaleca identyczne modele Nexus 9300 / karty liniowe na obu peerach), choć przejściowa różnica wersji NX-OS `N` vs `N+1` jest wspierana specjalnie podczas aktualizacji kroczących.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie traktuj fizycznego stacku Catalyst jako odpowiednika dwóch niezależnych przełączników dla macierzy dyskowych dual-homed ani klastrów zapór — pojedynczy kernel panic IOS-XE, wyścig elekcji lidera stacku lub jednoczesna aktualizacja oprogramowania przerywają działanie każdej karty NIC wpiętej do tego stacku.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: podczas aktualizacji NX-OS w Nexus vPC najpierw aktualizuj Secondary poleceniem `install all nxos bootflash:<image>`, pozostawiając Primary nietknięty na sprawdzonym obrazie; jeśli Secondary nie przejdzie walidacji po aktualizacji (`show vpc brief`, `show vpc consistency-parameters global`), utrzymaj ruch produkcyjny na Primary i bezpiecznie przywróć Secondary na poprzedni obraz `boot nxos`.'
        }
      ],
      cliTitles: [
        'Niezależny obraz obudowy Nexus vPC i gotowość do aktualizacji kroczącej (Simulated evidence)',
        'Audyt lokalnego przekazywania i ruchu Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact` weryfikuje wymagania bezprzerwowej/kroczącej aktualizacji niezależnie na jednej obudowie Nexus, a `show interface port-channel 10 counters brief` potwierdza, że Peer-Link nie jest wysycony zbędnym ruchem tranzytowym east-west podczas normalnej pracy dual-homed.',
      comparisonTable: {
        title: 'Fizyczne stackowanie (Catalyst 9300) vs Cisco Nexus vPC',
        headers: ['Wymiar', 'Fizyczne stackowanie (C9300 StackWise)', 'Para Nexus vPC (N9K NX-OS)'],
        rows: [
          ['Medium połączeniowe', 'Własnościowe miedziane kable stackowe (<=3 m)', 'Standardowa optyka Ethernet (10G–400G)'],
          ['OS / płaszczyzna sterowania', '1 wspólna płaszczyzna Active dla maks. 8 przełączników', '2 niezależne płaszczyzny sterowania NX-OS'],
          ['Wpływ restartu serwisowego', 'Restart całego stacku przy dużych aktualizacjach (wszystkie porty padają)', 'Aktualizacja jednego peera naraz przy aktywnym vPC na drugim'],
          ['Dopasowanie do dual-NIC w DC', 'Słabe (wspólny SPOF OS/magistrali)', 'Idealne (niezależne obudowy + aktywny/aktywny LACP)'],
          ['Dopasowanie do dostępu kampusowego / PoE', 'Optymalne (PoE+, jedno IP, 384+ portów)', 'Nie dotyczy (przełączniki DC Nexus nie mają PoE)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wysokie obciążenie Peer-Link po migracji serwerów z fizycznego stacku na parę vPC',
          causes: [
            'Serwery podłączono tylko do jednego przełącznika Nexus (Orphan Port) zamiast podwójnych Port-Channel LACP `vpc <id>`.',
            'Na routingu L3 SVI brakuje `peer-gateway` dla urządzeń NAS/load balancerów odpowiadających na fizyczne adresy MAC routera.'
          ],
          resolution: [
            'Wykonaj audyt `show vpc orphan-ports` i przenieś kluczowe serwery z dwiema kartami NIC na LACP Port-Channel `vpc <id>`.',
            'Włącz `peer-gateway` pod `vpc domain <id>` na obu peerach Nexus, aby wyeliminować zawracanie ruchu (hairpinning) przez Peer-Link.'
          ]
        },
        {
          symptom: 'Peer-1 i Peer-2 zgłaszają niezgodność spójności podczas etapowego okna aktualizacji NX-OS',
          causes: [
            'Domyślne ustawienie interfejsu lub funkcji globalnej zmieniło się między wydaniami NX-OS, gdy Peer-2 działa już na wersji docelowej, a Peer-1 na starszej.',
            'Inżynier zmodyfikował bieżącą konfigurację w trakcie okna przejściowego `N`/`N+1`.'
          ],
          resolution: [
            'Zamroź wszelkie zmiany konfiguracji na czas kroczących aktualizacji vPC (dyscyplina `config-sync`).',
            'Sprawdź `show vpc consistency-parameters global` i dokończ aktualizację pozostałego peera, aby przywrócić pełną zgodność wersji NX-OS.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: audyt promienia rażenia — stackowany ToR vs para vPC ToR',
        objectives: [
          'Ocenić zasięg fizyczny kabli, przestoje aktualizacyjne i domeny awarii między stackowaniem Catalyst a Nexus vPC'
        ],
        steps: [
          'Oblicz łączną liczbę minut przestoju serwerów w rocznym cyklu łatania bezpieczeństwa OS dla 10 szaf dual-homed przy użyciu (a) jednego 2-przełącznikowego stacku na szafę vs (b) 2x Nexus 93180YC-FX3 w vPC.',
          'Rozrysuj, dlaczego Peer-Link rozpięty między dwoma sąsiednimi rzędami serwerów (`Row A` i `Row B`) jest fizycznie niemożliwy na miedzianych kablach StackWise.',
          'Wymień 3 weryfikacje wstępne wymagane przed restartem Peer-2 do aktualizacji NX-OS, aby pojedynczo podłączone porty Orphan Port nie zostały zaskoczone.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego centra danych unikają fizycznego stackowania przełączników Top-of-Rack, nawet gdy producent oferuje modele stackowalne?',
          a: 'B1-B2: Fizyczne stackowanie tworzy wspólny programowy i magistralowy pojedynczy punkt awarii, a aktualizacje często restartują cały stack jednocześnie. Szczegóły Senior: W fizycznym stacku kernel panic, uszkodzenie pierścienia stacku lub duża aktualizacja OS dotyka wszystkich przełączników jednocześnie — odcinając obie karty NIC serwerów dual-homed. vPC izoluje dwa niezależne przełączniki NX-OS, dzięki czemu jedna obudowa może ulec awarii lub przejść aktualizację przy ciągłym ruchu na drugiej.'
        },
        {
          q: 'Czy można rozciągnąć vPC Peer-Link między różnymi szafami lub alejkami w centrum danych?',
          a: 'B1-B2: Tak, ponieważ Peer-Link wykorzystuje standardowe łącza światłowodowe Ethernet zamiast krótkich własnościowych kabli stackowych. Szczegóły Senior: Stosując optykę 25G/100G single-mode lub multi-mode, peery vPC można umieścić w osobnych szafach o niezależnym zasilaniu, szafach End-of-Row lub sąsiednich halach DC z Peer-Keepalive na osobnej ścieżce OOB — co jest fizycznie niemożliwe z miedzianymi pierścieniami StackWise 0,5–3 m.'
        },
        {
          q: 'Dlaczego vPC zużywa zazwyczaj znacznie mniej pasma łącza międzyprzełącznikowego niż fizyczny stack przy symetrycznym obciążeniu?',
          a: 'B1-B2: Przełączniki vPC zatrzymują większość ruchu lokalnie na przełączniku, który go odebrał, zamiast przesyłać wszystko przez wspólny pierścień backplane. Szczegóły Senior: Dzięki lokalnej preferencji przekazywania vPC oraz symetrycznym L3 ECMP/Anycast SVI na obu leafach ramki przychodzące na Peer-1 wychodzą bezpośrednio z Peer-1. Peer-Link przenosi głównie stan CFSoE, ruch Orphan Port i ruch awaryjny przy spadku lokalnej nogi vPC.'
        },
        {
          q: 'Jakiej zasady zamrożenia konfiguracji należy przestrzegać podczas aktualizowania pary vPC po jednym przełączniku naraz?',
          a: 'B1-B2: Nigdy nie wprowadzaj zmian konfiguracyjnych, gdy oba przełączniki Nexus działają na różnych wersjach oprogramowania NX-OS. Szczegóły Senior: Cisco wspiera tymczasową rozbieżność wersji wyłącznie podczas kontrolowanych aktualizacji kroczących. Modyfikowanie VLAN, Port-Channel czy funkcji w trakcie aktualizacji grozi niezgodnością Type-1 lub brakiem kompatybilności CFSoE aż do zejścia się obu przełączników na tę samą wersję NX-OS.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. nx5d2a-vpc-vs-mlag
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-vs-mlag',
    {
      title: 'vPC проти індустріальних реалізацій MLAG (Arista MLAG, HPE Aruba VSX та огляд EVPN-MH)',
      designBrief:
        'Порівняйте Cisco vPC з Arista EOS MLAG, HPE Aruba AOS-CX VSX та стандартизованим BGP EVPN Multi-Homing (RFC 7432 ESI-LAG), виділяючи спільні примітиви MLAG проти специфічних механізмів Cisco: Peer-Gateway, перевірок узгодженості та запобігання петлям.',
      overview:
        '**Призначення та архітектура:** Multi-Chassis Link Aggregation (MLAG) — це загальноіндустріальний патерн для Data Center, реалізований без єдиного стандарту площини керування IETF до появи **EVPN Multi-Homing (RFC 7432)**. **Cisco vPC**, **Arista MLAG** та **HPE Aruba AOS-CX VSX** вирішують одну й ту саму задачу — дві незалежні площини керування представляють нижчестоящим пристроям спільний LACP System ID — але помітно відрізняються способом міжпірної синхронізації стану, обробкою split-brain та механізмами асиметричного L3-пересилання, такими як Cisco `peer-gateway` проти Arista **VARP** і Aruba **Active Gateway**. У перспективі **BGP EVPN Multi-Homing (ESI-LAG)** повністю усуває пропрієтарний Peer-Link, кодуючи мультихоум-сегменти безпосередньо в маршрути BGP EVPN Type-1/Type-4.',
      keyConcepts: [
        {
          term: 'Спільні принципи MLAG проти специфіки Cisco vPC',
          detail:
            'Кожна реалізація MLAG (vPC, Arista MLAG, Aruba VSX) потребує: (1) спільного LACP System ID, (2) виділеного міжкомутаторного транку Peer-Link/ISL, (3) позасмугового heartbeat/keepalive та (4) апаратного правила запобігання петлям, що блокує вихід флудованих/транзитних кадрів, отриманих із Peer-Link, у dual-homed порти MLAG. Cisco унікально застосовує явні перевірки узгодженості **Type-1 проти Type-2** та опції `peer-switch` / `peer-gateway`.'
        },
        {
          term: 'Пересилання пакетів: Peer-Gateway проти VARP / Active Gateway',
          detail:
            'У Arista MLAG **VARP** (`ip virtual-router mac-address`) програмує абсолютно однаковий віртуальний MAC шлюзу на обох комутаторах, тому зворотний L3-трафік на MAC шлюзу завжди локальний, хоча відповіді на прямий фізичний MAC усе одно потребують уваги. У Cisco vPC HSRP/VRRP використовують окремі вшиті MAC поряд із віртуальним MAC, через що `peer-gateway` обовʼязковий, щоб будь-який пір перехоплював кадри, адресовані на фізичний MAC маршрутизатора іншого піра.'
        },
        {
          term: 'Огляд EVPN Multi-Homing (ESI-LAG) та обмеження',
          detail:
            '**EVPN-MH (RFC 7432)** замінює виділений Peer-Link стандартною L3 IP-звʼязністю Spine-Leaf: leaf-комутатори поділяють Ethernet Segment Identifier (ESI), обирають Designated Forwarder (DF) для BUM-трафіку через маршрути EVPN Type-4 і підтримують **від 2 до 4+ leaf-вузлів** на один LAG. Традиційний vPC залишається простішим для невеликих 2-вузлових подів L2/L3-агрегації без VXLAN EVPN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відмінності split-brain та синхронізації конфігурації між вендорами',
          detail:
            'Cisco vPC використовує UDP 3200 Peer-Keepalive і призупиняє **Operational Secondary** при падінні Peer-Link; синхронізація конфігурації ручна або зовнішня автоматизована. Arista MLAG використовує TCP keepalive поверх OOB/management-мережі та опційно `reload-delay mlag` і `dual-primary detection` з `errdisable`. Aruba AOS-CX VSX використовує ISL + keepalive і вбудовані опційні правила **`vsx-sync`** для нативної реплікації блоків VLAN/ACL/VSX із Primary на Secondary.'
        },
        {
          title: 'Залежності та обмеження платформи',
          detail:
            'Традиційні реалізації vPC/MLAG/VSX є суворо **пропрієтарними для кожного вендора** — неможливо зібрати vPC між Cisco Nexus 9300 і Arista 7050X, оскільки CFSoE, протокол Arista MLAG та протоколи Aruba VSX ISL не сумісні. Лише стандартизований **EVPN-MH** націлений на мультивендорну сумісність ESI-LAG (за умови суворого паритету профілю EVPN).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: під час міжвендорної міграції (наприклад, із Nexus vPC на Arista MLAG чи EVPN-MH) ніколи не зʼєднуйте домен Cisco vPC і домен Arista MLAG напряму через спільний dual-homed LAG — кожна пара повинна мати власний незалежний LACP System ID та межу STP/L3, інакше виникнуть жорсткі стрибки LACP і петлі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: під час перенесення навантажень із Cisco vPC на Arista MLAG або EVPN-MH тимчасово зʼєднайте дві фабрики транзитним L2/L3-транком з окремими `vpc` / `mlag` domain ID і заздалегідь підготовленими вагами SVI/VRRP/Anycast; мігруйте сервери по одному LACP Port-Channel за раз, щоб будь-який окремий хост можна було за лічені хвилини переключити назад на стару пару Nexus vPC.'
        }
      ],
      cliTitles: [
        'Профіль асиметричного L3 та узгодженості Cisco vPC (Simulated evidence)',
        'Довідник структурного порівняння Arista EOS MLAG + VARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` на Nexus перевіряє явне вирівнювання параметрів Type-1/Type-2 та стан `peer-gateway`, ілюструючи, як Cisco примусово призупиняє порти при розбіжності, тоді як Arista MLAG спирається на SVI-піринг через Peer-Link (`Vlan4094`), VARP та опційний `dual-primary detection`.',
      comparisonTable: {
        title: 'Мультивендорне порівняння MLAG: Cisco vPC проти Arista MLAG проти Aruba VSX проти EVPN-MH',
        headers: ['Характеристика', 'Cisco vPC (NX-OS)', 'Arista MLAG (EOS)', 'Aruba VSX (AOS-CX)', 'BGP EVPN-MH (RFC 7432)'],
        rows: [
          ['Міжпірний протокол керування', 'CFSoE поверх L2 Peer-Link', 'TCP поверх Peer-Link SVI (напр. Vlan4094)', 'ISL + VSX Sync', 'BGP EVPN (MP-BGP поверх IP underlay)'],
          ['Потрібен виділений Peer-Link?', 'Так (обовʼязковий L2-транк)', 'Так (обовʼязковий L2-транк)', 'Так (обовʼязковий ISL)', 'Ні (використовує IP underlay Spine-Leaf)'],
          ['Максимум пірів на LAG', '2 комутатори', '2 комутатори', '2 комутатори', 'Від 2 до 4+ leaf-вузлів (ESI-LAG)'],
          ['Нативна синхронізація конфігу', 'Ні (лише перевірка узгодженості)', 'Опційно (CVP / зовнішня)', 'Так (вибіркова `vsx-sync`)', 'Автоматизовано через контролер фабрики / BGP'],
          ['Виправлення асиметричного L3 MAC', '`peer-gateway`', 'VARP + маршрутизація MLAG', 'Active Gateway', 'Distributed Anycast Gateway']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер із досвідом Arista намагається налаштувати IP-адресу SVI (`vlan 4094`) як канал керування vPC Peer-Link на Nexus 9000',
          causes: [
            'Інженер сплутав `peer-address` через `Vlan4094` в Arista MLAG із механізмом CFSoE у Cisco vPC.',
            'Cisco vPC Peer-Link запускає CFSoE безпосередньо на Layer 2 без IP SVI на Peer-Link, тоді як Peer-Keepalive використовує позасмугову L3 VRF (`mgmt0` або виділену VRF).'
          ],
          resolution: [
            'Приберіть будь-які спроби створити керуючий SVI на Peer-Link; налаштуйте `vpc peer-link` безпосередньо на L2-транку `port-channel` (`spanning-tree port type network`).',
            'Спрямуйте `peer-keepalive destination` на позасмуговий L3-інтерфейс/VRF, повністю ізольований від Peer-Link.'
          ]
        },
        {
          symptom: 'Спроба зібрати змішаний Port-Channel між Nexus 9300 і Arista 7050X не дозволяє сформувати MLAG/vPC',
          causes: [
            'Пропрієтарні протоколи стану CFSoE та Arista MLAG несумісні.',
            'Кожен вендор генерує несумісні метадані system-mac/LACP/запобігання петлям.'
          ],
          resolution: [
            'Ніколи не обʼєднуйте комутатори різних вендорів в один домен vPC/MLAG.',
            'Зʼєднуйте окремі вендорні пари стандартними незалежними транками LACP (`vpc` на Cisco проти `mlag` на Arista — кожна сторона бачить іншу як звичайного партнера LACP).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: переклад архітектури dual-homing між вендорами',
        objectives: [
          'Перекласти кожен компонент Cisco vPC у відповідник Arista MLAG, Aruba VSX та EVPN-MH'
        ],
        steps: [
          'Складіть таблицю відповідності для `CFSoE Peer-Link`, `UDP 3200 Peer-Keepalive`, `peer-switch`, `peer-gateway` та `vPC Loop Avoidance` із їхніми аналогами в Arista EOS та EVPN-MH.',
          'Поясніть, чому МОЖНА зʼєднати пару Cisco vPC з парою Arista MLAG через 4-лінковий перехресний LACP «метелик» (`2x2` back-to-back vPC-to-MLAG), але НЕ МОЖНА зробити один комутатор Cisco та один Arista пірами в одному домені.',
          'Опишіть конкретний крок, на якому EVPN-MH прибирає потребу у виділеному фізичному Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи можна зʼєднати пару Cisco vPC із парою Arista MLAG за допомогою 4-лінкового перехресного Port-Channel?',
          a: 'B1-B2: Так — кожна пара поводиться як єдиний логічний комутатор LACP для протилежної сторони, хоча ви ніколи не зможете змішати вендорів усередині одного домену. Деталі Senior: Міжпарний LACP бачить лише стандартизовані IEEE 802.3ad PDU з одним System ID на пару. Пара Cisco запускає CFSoE всередині зі своїм vPC System MAC, а пара Arista запускає MLAG всередині зі своїм MLAG System ID — утворюючи стандартний мультишасійний «метелик» LACP між ними.'
        },
        {
          q: 'Чим механічно відрізняється міжкомутаторна площина керування Arista MLAG від CFSoE у Cisco vPC?',
          a: 'B1-B2: Cisco vPC обмінюється кадрами CFSoE безпосередньо на Layer 2 поверх Peer-Link, тоді як Arista MLAG тримає TCP-сесію поверх внутрішнього SVI на Peer-Link. Деталі Senior: На Nexus `vpc peer-link` одразу переносить Cisco Fabric Services over Ethernet (синхронізацію MAC/IGMP/ARP/STP/перевірок узгодженості) без IP-адреси на Peer-Link. На Arista EOS інженери явно створюють ізольований SVI (зазвичай `Vlan4094`) поверх MLAG Peer-Link для встановлення TCP-пірингу MLAG.'
        },
        {
          q: 'Чому BGP EVPN Multi-Homing (ESI-LAG) усуває потребу у виділеному vPC Peer-Link?',
          a: 'B1-B2: EVPN-MH поширює стан мультихомінгу та досяжність MAC через BGP underlay Spine-Leaf замість прямого кабелю між двома leaf-комутаторами. Деталі Senior: Згідно з RFC 7432, leaf-вузли зі спільним Ethernet Segment Identifier (ESI) анонсують маршрути Type-1 (Ethernet A-D) і Type-4 (Ethernet Segment) поверх BGP EVPN. Вибір Designated Forwarder для BUM, split-horizon aliasing і синхронізація MAC відбуваються нативно через VXLAN/BGP через спайни — масштабуючись понад два комутатори без обмежень Peer-Link.'
        },
        {
          q: 'Який вендор пропонує вбудовану вибіркову синхронізацію конфігурації між пірами MLAG, і чому Cisco vPC цього уникає?',
          a: 'B1-B2: HPE Aruba VSX має опційну функцію `vsx-sync`, тоді як Cisco vPC тримає конфігурації незалежними для захисту ізоляції площин керування й покладається на перевірки узгодженості. Деталі Senior: Cisco надає пріоритет суворому розділенню доменів відмов, щоб ручна помилка чи баг парсера на Peer-1 не зіпсували наосліп Peer-2, натомість підсвічуючи розбіжності через перевірки Type-1/Type-2 і залишаючи паритет конфігу зовнішній автоматизації, як-от NDFC чи Ansible.'
        }
      ]
    },
    {
      title: 'vPC vs branżowe implementacje MLAG (Arista MLAG, HPE Aruba VSX i zapowiedź EVPN-MH)',
      designBrief:
        'Porównaj Cisco vPC z Arista EOS MLAG, HPE Aruba AOS-CX VSX oraz standardowym BGP EVPN Multi-Homing (RFC 7432 ESI-LAG), podkreślając wspólne prymitywy MLAG vs mechanizmy specyficzne dla Cisco: Peer-Gateway, testy spójności i zapobieganie pętlom.',
      overview:
        '**Cel i architektura:** Multi-Chassis Link Aggregation (MLAG) to powszechny wzorzec w centrach danych, wdrażany bez nadrzędnego standardu płaszczyzny sterowania IETF przed pojawieniem się **EVPN Multi-Homing (RFC 7432)**. **Cisco vPC**, **Arista MLAG** oraz **HPE Aruba AOS-CX VSX** rozwiązują ten sam problem — niezależne dwie płaszczyzny sterowania prezentują podrzędnym urządzeniom jeden wspólny LACP System ID — różnią się jednak istotnie sposobem synchronizacji stanu między peerami, obsługą split-brain i funkcjami asymetrycznego przekazywania L3, takimi jak Cisco `peer-gateway` vs Arista **VARP** i Aruba **Active Gateway**. Patrząc w przyszłość, **BGP EVPN Multi-Homing (ESI-LAG)** całkowicie eliminuje własnościowy Peer-Link, kodując segmenty multi-homed bezpośrednio w trasach BGP EVPN Type-1/Type-4.',
      keyConcepts: [
        {
          term: 'Wspólne zasady MLAG vs specyfika Cisco vPC',
          detail:
            'Każda implementacja MLAG (vPC, Arista MLAG, Aruba VSX) wymaga: (1) wspólnego LACP System ID, (2) dedykowanego trunku między przełącznikami Peer-Link/ISL, (3) pozapasmowego heartbeat/keepalive oraz (4) sprzętowej reguły zapobiegania pętlom blokującej wyjście zalewanych/tranzytowych ramek odebranych z Peer-Link przez porty dual-homed MLAG. Cisco unikalnie wymusza jawne kontrole spójności **Type-1 vs Type-2** oraz opcje `peer-switch` / `peer-gateway`.'
        },
        {
          term: 'Przekazywanie pakietów: Peer-Gateway vs VARP / Active Gateway',
          detail:
            'W Arista MLAG **VARP** (`ip virtual-router mac-address`) programuje dokładnie ten sam wirtualny MAC bramy na obu przełącznikach, więc ruch powrotny L3 na MAC bramy jest zawsze lokalny, choć odpowiedzi na bezpośredni MAC fizyczny nadal wymagają uwagi. W Cisco vPC HSRP/VRRP używa odrębnych wypalonych adresów MAC obok wirtualnego MAC, co czyni `peer-gateway` obowiązkowym, aby każdy peer przechwytywał ramki zaadresowane na fizyczny MAC routera drugiego peera.'
        },
        {
          term: 'Zapowiedź EVPN Multi-Homing (ESI-LAG) i ograniczenia',
          detail:
            '**EVPN-MH (RFC 7432)** zastępuje dedykowany Peer-Link standardową osiągalnością IP L3 Spine-Leaf: leafy współdzielą Ethernet Segment Identifier (ESI), wybierają Designated Forwarder (DF) dla ruchu BUM przez trasy EVPN Type-4 i obsługują **2 do 4+ leafów** na LAG. Tradycyjne vPC pozostaje prostsze przy budowie małych 2-węzłowych podów agregacji L2/L3 bez VXLAN EVPN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Różnice w split-brain i synchronizacji konfiguracji między producentami',
          detail:
            'Cisco vPC używa Peer-Keepalive UDP 3200 i zawiesza **Operational Secondary** przy utracie Peer-Link; synchronizacja konfiguracji jest ręczna lub zewnętrzna. Arista MLAG wykorzystuje keepalive TCP w sieci OOB/zarządzania oraz opcjonalnie `reload-delay mlag` i `dual-primary detection` z `errdisable`. Aruba AOS-CX VSX używa ISL + keepalive oraz wbudowanych opcjonalnych reguł **`vsx-sync`** do natywnej replikacji sekcji VLAN/ACL/VSX z Primary na Secondary.'
        },
        {
          title: 'Zależności i ograniczenia platformy',
          detail:
            'Tradycyjne implementacje vPC/MLAG/VSX są ściśle **własnościowe dla każdego producenta** — nie można utworzyć vPC między Cisco Nexus 9300 a Arista 7050X, ponieważ CFSoE, protokół Arista MLAG i protokoły Aruba VSX ISL nie współpracują ze sobą. Dopiero standardowy **EVPN-MH** celuje w wieloproducencką interoperacyjność ESI-LAG (pod warunkiem ścisłej zgodności profilu EVPN).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: podczas migracji między producentami (np. z Nexus vPC na Arista MLAG lub EVPN-MH) nigdy nie łącz bezpośrednio domeny Cisco vPC i domeny Arista MLAG jednym wspólnym LAG-iem dual-homed — każda para musi zachować własny niezależny LACP System ID oraz granicę STP/L3, w przeciwnym razie dojdzie do gwałtownego przełączania LACP i pętli.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przenosząc obciążenia z Cisco vPC na Arista MLAG lub EVPN-MH, połącz oba fabryki tymczasowym trunkiem tranzytowym L2/L3 z osobnymi identyfikatorami domeny `vpc` / `mlag` i wstępnie przygotowanymi wagami SVI/VRRP/Anycast; migruj serwery po jednym LACP Port-Channel naraz, aby każdy pojedynczy host można było w kilka minut przepiąć z powrotem na starą parę Nexus vPC.'
        }
      ],
      cliTitles: [
        'Profil asymetrycznego L3 i spójności w Cisco vPC (Simulated evidence)',
        'Strukturalny punkt odniesienia Arista EOS MLAG + VARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` na Nexus weryfikuje jawne wyrównanie parametrów Type-1/Type-2 i stan `peer-gateway`, pokazując natywne wymuszanie zawieszenia przez Cisco, podczas gdy Arista MLAG opiera się na peerowaniu SVI po Peer-Link (`Vlan4094`), VARP i opcjonalnym `dual-primary detection`.',
      comparisonTable: {
        title: 'Porównanie multivendor MLAG: Cisco vPC vs Arista MLAG vs Aruba VSX vs EVPN-MH',
        headers: ['Funkcja', 'Cisco vPC (NX-OS)', 'Arista MLAG (EOS)', 'Aruba VSX (AOS-CX)', 'BGP EVPN-MH (RFC 7432)'],
        rows: [
          ['Protokół sterowania między peerami', 'CFSoE na L2 Peer-Link', 'TCP na SVI Peer-Link (np. Vlan4094)', 'ISL + VSX Sync', 'BGP EVPN (MP-BGP na IP underlay)'],
          ['Wymagany dedykowany Peer-Link?', 'Tak (obowiązkowy trunk L2)', 'Tak (obowiązkowy trunk L2)', 'Tak (obowiązkowe ISL)', 'Nie (używa IP underlay Spine-Leaf)'],
          ['Maks. peerów w LAG', '2 przełączniki', '2 przełączniki', '2 przełączniki', '2 do 4+ leafów (ESI-LAG)'],
          ['Natywna synchronizacja konfiguracji', 'Nie (tylko kontrola spójności)', 'Opcjonalnie (CVP / zewnętrzna)', 'Tak (selektywna `vsx-sync`)', 'Zautomatyzowana przez kontroler fabricu / BGP'],
          ['Naprawa asymetrycznego L3 MAC', '`peer-gateway`', 'VARP + routing MLAG', 'Active Gateway', 'Distributed Anycast Gateway']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier ze znajomością Aristy próbuje skonfigurować IP SVI (`vlan 4094`) jako kanał sterowania vPC Peer-Link na Nexus 9000',
          causes: [
            'Inżynier pomylił `peer-address` na `Vlan4094` z Arista MLAG z mechanizmem CFSoE w Cisco vPC.',
            'Cisco vPC Peer-Link uruchamia CFSoE bezpośrednio w Layer 2 bez IP SVI na Peer-Link, podczas gdy Peer-Keepalive korzysta z pozapasmowego L3 VRF (`mgmt0` lub dedykowanego VRF).'
          ],
          resolution: [
            'Usuń wszelkie próby konfiguracji SVI na Peer-Link; skonfiguruj `vpc peer-link` bezpośrednio na trunku L2 `port-channel` (`spanning-tree port type network`).',
            'Skieruj `peer-keepalive destination` na pozapasmowy interfejs/VRF L3 całkowicie odseparowany od Peer-Link.'
          ]
        },
        {
          symptom: 'Próba zestawienia mieszanego Port-Channel między Nexus 9300 a Arista 7050X nie pozwala utworzyć MLAG/vPC',
          causes: [
            'Własnościowe protokoły stanu CFSoE i Arista MLAG są niekompatybilne.',
            'Każdy producent generuje niekompatybilne metadane system-mac/LACP/zapobiegania pętlom.'
          ],
          resolution: [
            'Nigdy nie łącz przełączników różnych producentów w jedną domenę vPC/MLAG.',
            'Łącz osobne pary różnych producentów standardowymi niezależnymi trunkami LACP (`vpc` po stronie Cisco wobec `mlag` po stronie Aristy — każda strona widzi drugą jako zwykłego partnera LACP).'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: tłumaczenie architektury dual-homing między producentami',
        objectives: [
          'Przełożyć każdy komponent Cisco vPC na jego odpowiednik w Arista MLAG, Aruba VSX i EVPN-MH'
        ],
        steps: [
          'Zbuduj tabelę mapowania łączącą `CFSoE Peer-Link`, `UDP 3200 Peer-Keepalive`, `peer-switch`, `peer-gateway` oraz `vPC Loop Avoidance` z ich odpowiednikami w Arista EOS i EVPN-MH.',
          'Wyjaśnij, dlaczego MOŻNA połączyć parę Cisco vPC z parą Arista MLAG 4-łączową „muszką” LACP (`2x2` back-to-back vPC-to-MLAG), ale NIE MOŻNA połączyć jednego przełącznika Cisco i jednego Arista jako peerów w tej samej domenie.',
          'Opisz dokładny moment, w którym EVPN-MH eliminuje potrzebę dedykowanego fizycznego łącza Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy można połączyć parę Cisco vPC z parą Arista MLAG za pomocą 4-łączowego skrosowanego Port-Channel?',
          a: 'B1-B2: Tak — każda para zachowuje się dla drugiej strony jak pojedynczy logiczny przełącznik LACP, choć nigdy nie można mieszać producentów wewnątrz tej samej domeny. Szczegóły Senior: LACP między parami widzi wyłącznie standardowe ramki IEEE 802.3ad PDU niosące po jednym System ID z każdej pary. Para Cisco uruchamia wewnątrz CFSoE z własnym vPC System MAC, a para Arista uruchamia wewnątrz MLAG z własnym MLAG System ID — tworząc między sobą standardową wieloobudowową „muszkę” LACP.'
        },
        {
          q: 'Czym mechanicznie różni się międzyprzełącznikowa płaszczyzna sterowania Arista MLAG od CFSoE w Cisco vPC?',
          a: 'B1-B2: Cisco vPC wymienia ramki CFSoE bezpośrednio w Layer 2 na łączu Peer-Link, podczas gdy Arista MLAG utrzymuje sesję TCP na wewnętrznym SVI nad Peer-Link. Szczegóły Senior: Na Nexusie `vpc peer-link` natychmiast przenosi Cisco Fabric Services over Ethernet (synchronizację MAC/IGMP/ARP/STP/testów spójności) bez adresu IP na Peer-Link. W Arista EOS inżynierowie jawnie tworzą odizolowany SVI (zwykle `Vlan4094`) na MLAG Peer-Link, aby oba przełączniki zestawiły peerowanie TCP MLAG.'
        },
        {
          q: 'Dlaczego BGP EVPN Multi-Homing (ESI-LAG) eliminuje potrzebę dedykowanego łącza vPC Peer-Link?',
          a: 'B1-B2: EVPN-MH współdzieli stan multi-homingu i osiągalność MAC przez BGP underlay Spine-Leaf zamiast bezpośredniego kabla między dwoma leafami. Szczegóły Senior: Zgodnie z RFC 7432 leafy współdzielące Ethernet Segment Identifier (ESI) rozgłaszają trasy Type-1 (Ethernet A-D) oraz Type-4 (Ethernet Segment) przez BGP EVPN. Elekcja Designated Forwarder dla BUM, split-horizon aliasing i synchronizacja MAC odbywają się natywnie przez VXLAN/BGP przez spine’y — skalując się powyżej dwóch przełączników bez ograniczeń Peer-Link.'
        },
        {
          q: 'Który producent oferuje wbudowaną selektywną synchronizację konfiguracji między peerami MLAG i dlaczego Cisco vPC jej unika?',
          a: 'B1-B2: HPE Aruba VSX udostępnia opcjonalne `vsx-sync`, podczas gdy Cisco vPC utrzymuje niezależne konfiguracje dla ochrony izolacji płaszczyzn sterowania i polega na testach spójności. Szczegóły Senior: Cisco stawia na ścisłe rozdzielenie domen awarii, aby ręczna pomyłka czy błąd parsera na Peer-1 nie uszkodziły ślepo Peer-2, ujawniając zamiast tego rozbieżności przez testy Type-1/Type-2 i zostawiając spójność konfiguracji zewnętrznej automatyzacji, takiej jak NDFC czy Ansible.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. nx5d2a-vpc-domain-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-domain-architecture',
    {
      title: 'Архітектура домену vPC: збіг Domain ID, System-MAC та площина керування CFSoE проти площини даних',
      designBrief:
        'Розберіть внутрішню анатомію домену Cisco vPC: номери Domain ID (1–1000), детерміноване формування vPC System-MAC, обмін повідомленнями Cisco Fabric Services over Ethernet (CFSoE) та суворе розділення площин керування й даних.',
      overview:
        '**Призначення та архітектура:** **Домен vPC** визначає логічне партнерство між двома комутаторами Cisco Nexus для координації L2-пересилання, ідентичності LACP і стану відмов без злиття їхніх операційних систем. Кожен домен закріплюється ідентичним цілочисельним **Domain ID (`1–1000`)**, який детерміновано формує спільний **vPC System-MAC** (`00:23:04:ee:be:<hex domain ID>`) для роботи LACP та STP (`peer-switch`). Всередині **Cisco Fabric Services over Ethernet (CFSoE)** працює поверх Peer-Link для синхронізації таблиць MAC, записів IGMP snooping, ARP/ND (коли ввімкнено) і перевірок узгодженості Type-1/Type-2, тоді як фактичне пересилання пакетів площини даних залишається переважно локальним в ASIC кожного комутатора.',
      keyConcepts: [
        {
          term: 'Залежності: збіг Domain ID та детермінований System-MAC',
          detail:
            'Обидва піри повинні мати абсолютно однаковий `vpc domain <1-1000>`. NX-OS автоматично кодує Domain ID у молодший октет `00:23:04:ee:be:<XX>` (наприклад, Domain `10` дає `00:23:04:ee:be:0a`; Domain `100` дає `00:23:04:ee:be:64`). Ніколи не повторюйте однаковий Domain ID на двох різних зʼєднаних одна з одною парах vPC (back-to-back) — обидві пари транслюватимуть однаковий LACP System MAC і конфліктуватимуть.'
        },
        {
          term: 'Площина керування: механіка протоколу CFSoE',
          detail:
            '`feature vpc` автоматично активує **CFSoE** (IP-конфігурація не потрібна) поверх `vpc peer-link`. CFSoE працює на Layer 2 (EtherType/мультикаст MAC `01:80:c2:...` / пропрієтарний Cisco `01:00:0c:cc:cc:cd` / внутрішні кадри CFS) для обміну вибором ролей, даними параметрів узгодженості, сповіщеннями про додавання/видалення MAC та оновленнями ARP/ND.'
        },
        {
          term: 'Ізоляція площини даних і поведінка при відмовах',
          detail:
            'У здоровому стані Peer-Link переносить лише кадри керування CFSoE, трафік Orphan Port і реплікацію broadcast/multicast для однопідключених портів. Якщо CFSoE перестає отримувати hello-кадри по Peer-Link, поки Peer-Keepalive залишається доступним, Operational Secondary негайно призупиняє свої порти vPC для запобігання дублюванню пересилання.'
        }
      ],
      architectureDetails: [
        {
          title: 'Команди конфігурації та перевірки',
          detail:
            'Налаштуйте `vpc domain <id>` глобально на обох комутаторах після `feature vpc`, перевизначаючи `system-mac` вручну лише у виняткових міграціях із колізією. Перевіряйте статус домену, сусідство пірів CFSoE та похідний `system-mac` через `show vpc brief`, `show vpc role`, `show cfs peers` та `show cfs application`.'
        },
        {
          title: 'Обмеження платформи та багатопарні топології',
          detail:
            'При побудові **back-to-back vPC** (наприклад, пара vPC Spine/Aggregation підключена до пари vPC Leaf/ToR) пара агрегації ПОВИННА використовувати окремий Domain ID (наприклад, `vpc domain 10`), а кожна пара доступу — свій окремий Domain ID (`vpc domain 20`, `vpc domain 30`). У фабриках Nexus 9000 VXLAN EVPN із **vPC Fabric Peering** (віртуальний Peer-Link) стан керування CFSoE інкапсулюється поверх L3 spine underlay замість фізичних кабелів Peer-Link.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: зміна `vpc domain <id>` або ручна модифікація `system-mac` на живій парі в продакшені змінює анонсований LACP System ID та STP `peer-switch` Bridge ID одночасно — це спричиняє миттєву повторну узгодженість партнерів LACP і коротке переривання трафіку на кожному dual-homed Port-Channel.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: завжди виділяйте унікальні Domain ID на кожну пару vPC у реєстрі IPAM/DCIM перед розгортанням і знімайте `checkpoint pre-domain-change` на обох комутаторах. Якщо помилковий Domain ID спричинив колізію LACP System-MAC у топології «метелик», поверніть `vpc domain <original-id>` або виконайте `rollback running-config checkpoint pre-domain-change` у вікні змін.'
        }
      ],
      cliTitles: [
        'Конфігурація домену vPC з явним Domain ID, роллю та таймерами (Simulated evidence)',
        'Перевірка пірів CFSoE та сформованого vPC System-MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` відображає `vPC system-mac : 00:23:04:ee:be:64` відповідно до `vpc domain 100` на обох пірах, `show cfs status` показує `Distribution : Enabled` поверх Ethernet, а `show cfs peers` виводить IP/WWN/імʼя комутатора-піра як доступного через Peer-Link.',
      troubleshooting: [
        {
          symptom: 'Зустрічна топологія «метелик» back-to-back vPC між парою Aggregation та парою Access не обʼєднує всі 4 лінки LACP',
          causes: [
            'І пара Aggregation, і пара Access отримали однаковий `vpc domain 10` (обидві генерують `00:23:04:ee:be:0a`).',
            'Партнери LACP відмовляються формувати агрегат, коли Actor і Partner анонсують абсолютно однаковий System MAC.'
          ],
          resolution: [
            'Призначте унікальні Domain ID для кожної пари vPC (`vpc domain 10` на Aggregation, `vpc domain 20` на Access) у запланованому вікні обслуговування.',
            'Перевірте різні значення `vPC system-mac` у `show vpc role` для кожної пари перед повторним увімкненням лінків-учасників.'
          ]
        },
        {
          symptom: '`show vpc brief` показує `Peer-link status: down`, а `show cfs peers` порожній, хоча інтерфейси Peer-Link мають статус UP/UP',
          causes: [
            'Транк Peer-Link відкидає native/default VLAN або кадри CFSoE через проміжну проблему транспорту/MTU/трансивера.',
            'Команда `vpc peer-link` пропущена в `interface port-channel` або `feature vpc` вимкнено на одному з пірів.'
          ],
          resolution: [
            'Перевірте наявність `vpc peer-link` і `spanning-tree port type network` на обох Port-Channel та інспектуйте лічильники помилок/CRC у `show interface port-channel10`.',
            'Перевірте `show cfs status` та `show vpc consistency-parameters global`, щоб упевнитися в чистому завершенні рукостискання CFSoE.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: декодування vPC System-MAC та ізоляція доменів back-to-back',
        objectives: [
          'Конвертувати будь-який `vpc domain <id>` у шістнадцятковий System-MAC `00:23:04:ee:be:<xx>`',
          'Спроєктувати безконфліктні Domain ID для пода з 1 пари Aggregation та 4 стійок ToR'
        ],
        steps: [
          'Обчисліть результуючий `vPC system-mac` для `vpc domain 10`, `vpc domain 64` і `vpc domain 255` (зверніть увагу, як значення > 255 переходять у попередній октет `ee:bf` або вище згідно з мапінгом MAC в NX-OS).',
          'Розподіліть Domain ID між 1 парою Aggregation і 4 парами Access ToR у топології «метелик» та перевірте відсутність спільних ID у суміжних пар.',
          'Простежте, які таблиці стану подорожують через CFSoE, а які пакети пересилаються нативно всередині ASIC кожного комутатора.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco застерігає від повторного використання того самого `vpc domain` ID на двох зʼєднаних між собою парах vPC?',
          a: 'B1-B2: Бо Domain ID генерує спільний `vPC system-mac`, тож дві зʼєднані пари з однаковим ID анонсуватимуть абсолютно однакові MAC-адреси LACP і STP. Деталі Senior: NX-OS обчислює vPC System-MAC детерміновано з Domain ID (`00:23:04:ee:be:<domain>`). У зустрічній топології «метелик» back-to-back vPC, якщо Aggregation і Access використовують `vpc domain 10`, LACP і STP BPDU (`peer-switch`) бачать ідентичні System/Bridge ID з обох боків — це викликає призупинення Port-Channel і плутанину кореня STP.'
        },
        {
          q: 'Який протокол переносить синхронізацію стану vPC між пірами Nexus і чи потребує він IP-адресації на Peer-Link?',
          a: 'B1-B2: Cisco Fabric Services over Ethernet (CFSoE) переносить трафік синхронізації безпосередньо на Layer 2 без потреби в IP-адресі на Peer-Link. Деталі Senior: Щойно активні `feature vpc` і `vpc peer-link`, CFSoE автоматично синхронізує таблиці MAC-адрес, членство IGMP snooping, привʼязки ARP/ND (коли налаштовано) та перевірки узгодженості Type-1/Type-2 за допомогою L2-кадрів прямо поверх транку Peer-Link.'
        },
        {
          q: 'Яка різниця між `vPC system-priority` та `vPC role priority` всередині `vpc domain`?',
          a: 'B1-B2: `role priority` визначає, який комутатор Nexus стане Operational Primary, а `system-priority` керує значенням LACP System Priority, що анонсується нижчестоящим пристроям. Деталі Senior: `role priority` (за замовчуванням 32667, перемагає менше значення) керує внутрішнім пріоритетом перемикання Primary/Secondary і має різнитися між пірами для детермінованого вибору. `system-priority` (за замовчуванням 32667, перемагає менше) повинен бути абсолютно однаковим на обох пірах, щоб партнери LACP приймали обидва комутатори як єдиний вузол LAG.'
        },
        {
          q: 'Якщо Peer-1 і Peer-2 обидва працюють у `vpc domain 100`, чи мають вони спільну таблицю маршрутизації та єдиний процес вивчення MAC?',
          a: 'B1-B2: Ні — вони все одно підтримують дві окремі таблиці маршрутизації та площини керування, синхронізуючи через CFSoE лише стан Layer 2/ARP. Деталі Senior: Кожен пір Nexus обчислює OSPF/BGP/STP незалежно й програмує власні локальні таблиці пересилання ASIC. CFSoE реплікує вивчені MAC та опційні записи ARP/ND через Peer-Link, щоб обидва піри знали розташування хостів без злиття їхніх площин керування ОС.'
        }
      ]
    },
    {
      title: 'Architektura domeny vPC: dopasowanie Domain ID, System-MAC oraz płaszczyzna sterowania CFSoE vs płaszczyzna danych',
      designBrief:
        'Rozłóż na części wewnętrzną anatomię domeny Cisco vPC: identyfikatory Domain ID (1–1000), deterministyczne wyliczanie vPC System-MAC, komunikaty Cisco Fabric Services over Ethernet (CFSoE) oraz ścisły podział płaszczyzny sterowania i danych.',
      overview:
        '**Cel i architektura:** **Domena vPC** definiuje logiczne partnerstwo między dwoma przełącznikami Cisco Nexus, aby koordynowały przekazywanie L2, tożsamość LACP i stan awarii bez łączenia swoich systemów operacyjnych. Każda domena jest zakotwiczona zgodną liczbą całkowitą **Domain ID (`1–1000`)**, z której deterministycznie wylicza się wspólny **vPC System-MAC** (`00:23:04:ee:be:<hex domain ID>`) używany w operacjach LACP i STP (`peer-switch`). Wewnątrz **Cisco Fabric Services over Ethernet (CFSoE)** działa przez Peer-Link, synchronizując tablice MAC, wpisy IGMP snooping, ARP/ND (gdy włączone) i kontrole spójności Type-1/Type-2, podczas gdy właściwe przekazywanie pakietów w płaszczyźnie danych pozostaje w przeważającej mierze lokalne dla układu ASIC każdego przełącznika.',
      keyConcepts: [
        {
          term: 'Zależności: dopasowanie Domain ID i deterministyczny System-MAC',
          detail:
            'Oba peery muszą mieć dokładnie ten sam `vpc domain <1-1000>`. NX-OS automatycznie koduje Domain ID w najmłodszym oktecie `00:23:04:ee:be:<XX>` (np. Domain `10` daje `00:23:04:ee:be:0a`; Domain `100` daje `00:23:04:ee:be:64`). Nigdy nie używaj ponownie tego samego Domain ID w dwóch połączonych ze sobą parach vPC (back-to-back) — obie pary rozgłaszałyby ten sam LACP System MAC i weszły w kolizję.'
        },
        {
          term: 'Płaszczyzna sterowania: mechanika protokołu CFSoE',
          detail:
            '`feature vpc` automatycznie aktywuje **CFSoE** (konfiguracja IP nie jest potrzebna) na łączu `vpc peer-link`. CFSoE działa w Layer 2 (EtherType/multicast MAC `01:80:c2:...` / własnościowy Cisco `01:00:0c:cc:cc:cd` / wewnętrzne ramki CFS), wymieniając elekcję ról, ładunki parametrów spójności, powiadomienia o dodaniu/usunięciu MAC oraz aktualizacje ARP/ND.'
        },
        {
          term: 'Izolacja płaszczyzny danych i zachowanie przy awariach',
          detail:
            'W zdrowym stanie Peer-Link przenosi wyłącznie ramki sterujące CFSoE, ruch Orphan Port oraz replikację broadcast/multicast dla portów pojedynczo podłączonych. Jeśli CFSoE przestanie odbierać pakiety hello z Peer-Link, podczas gdy Peer-Keepalive pozostaje osiągalny, Operational Secondary natychmiast zawiesza swoje porty vPC, aby zapobiec podwójnemu przekazywaniu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Polecenia konfiguracji i weryfikacji',
          detail:
            'Skonfiguruj `vpc domain <id>` globalnie na obu przełącznikach po `feature vpc`, nadpisując `system-mac` ręcznie tylko w rzadkich migracjach kolizyjnych. Weryfikuj status domeny, sąsiedztwo CFSoE i wyliczony `system-mac` za pomocą `show vpc brief`, `show vpc role`, `show cfs peers` oraz `show cfs application`.'
        },
        {
          title: 'Ograniczenia platformy i topologie wieloparowe',
          detail:
            'Budując **back-to-back vPC** (np. para vPC Spine/Aggregation połączona z parą vPC Leaf/ToR), para agregacji MUSI mieć odrębny Domain ID (np. `vpc domain 10`), a każda para dostępowo-brzegowa osobny Domain ID (np. `vpc domain 20`, `vpc domain 30`). W fabrykach Nexus 9000 VXLAN EVPN z **vPC Fabric Peering** (wirtualny Peer-Link) stan sterowania CFSoE jest kapsułkowany w L3 spine underlay zamiast fizycznych kabli Peer-Link.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: zmiana `vpc domain <id>` lub ręczna modyfikacja `system-mac` na aktywnej parze produkcyjnej zmienia jednocześnie rozgłaszany LACP System ID oraz Bridge ID STP `peer-switch` — wywołując natychmiastową renegocjację partnerów LACP i krótką przerwę w ruchu na każdym dual-homed Port-Channel.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zawsze przydzielaj unikalne Domain ID na parę vPC w rejestrze IPAM/DCIM przed wdrożeniem i wykonaj `checkpoint pre-domain-change` na obu przełącznikach. Jeśli błędny Domain ID spowoduje kolizję LACP System-MAC w topologii „muszki”, przywróć `vpc domain <original-id>` lub uruchom `rollback running-config checkpoint pre-domain-change` w oknie zmian.'
        }
      ],
      cliTitles: [
        'Konfiguracja domeny vPC z jawnym Domain ID oraz rolą/timerami (Simulated evidence)',
        'Inspekcja peerów CFSoE i wyliczonego vPC System-MAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` wyświetla `vPC system-mac : 00:23:04:ee:be:64` pasujący do `vpc domain 100` na obu peerach, `show cfs status` pokazuje `Distribution : Enabled` przez Ethernet, a `show cfs peers` wymienia IP/WWN/nazwę przełącznika-peera jako osiągalnego przez Peer-Link.',
      troubleshooting: [
        {
          symptom: 'Topologia „muszki” back-to-back vPC między parą Aggregation i parą Access nie zestawia wszystkich 4 łączy LACP',
          causes: [
            'Zarówno para Aggregation, jak i para Access zostały skonfigurowane z tym samym `vpc domain 10` (obie wysyłają `00:23:04:ee:be:0a`).',
            'Partnerzy LACP odrzucają agregację, gdy Actor i Partner rozgłaszają dokładnie ten sam System MAC.'
          ],
          resolution: [
            'Przydziel unikalne Domain ID dla każdej pary vPC (`vpc domain 10` w Aggregation, `vpc domain 20` w Access) w zaplanowanym oknie serwisowym.',
            'Zweryfikuj rozróżnialne wyniki `vPC system-mac` w `show vpc role` między parami przed ponownym włączeniem łączy.'
          ]
        },
        {
          symptom: '`show vpc brief` pokazuje `Peer-link status: down`, a `show cfs peers` jest puste mimo interfejsów Peer-Link w stanie UP/UP',
          causes: [
            'Trunk Peer-Link gubi natywny/domyślny VLAN lub ramki CFSoE z powodu pośredniego problemu transportu/MTU/transceivera.',
            'Pominięto polecenie `vpc peer-link` pod `interface port-channel` lub `feature vpc` jest wyłączone na jednym peerze.'
          ],
          resolution: [
            'Potwierdź `vpc peer-link` oraz `spanning-tree port type network` na obu Port-Channel i sprawdź liczniki błędów/CRC w `show interface port-channel10`.',
            'Sprawdź `show cfs status` i `show vpc consistency-parameters global`, aby potwierdzić poprawne zakończenie uzgadniania CFSoE.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: dekodowanie vPC System-MAC i izolacja domen back-to-back',
        objectives: [
          'Przeliczyć dowolny `vpc domain <id>` na jego szesnastkowy System-MAC `00:23:04:ee:be:<xx>`',
          'Zaprojektować bezkolizyjne identyfikatory Domain ID dla podu 1-Aggregation + 4-ToR-Rack'
        ],
        steps: [
          'Oblicz wynikowy `vPC system-mac` dla `vpc domain 10`, `vpc domain 64` oraz `vpc domain 255` (zwróć uwagę, jak wartości > 255 przenoszą się do poprzedniego oktetu `ee:bf` lub wyżej zgodnie z mapowaniem MAC w NX-OS).',
          'Przydziel Domain ID w 1 parze Aggregation + 4 parach Access ToR w topologii „muszki” i potwierdź, że żadne sąsiednie pary nie współdzielą tego samego ID.',
          'Prześledź, które tablice stanu wędrują przez CFSoE, a które pakiety podróżują natywnie wewnątrz układu ASIC każdego przełącznika.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco ostrzega przed ponownym użyciem tego samego `vpc domain` ID w dwóch połączonych ze sobą parach vPC?',
          a: 'B1-B2: Ponieważ Domain ID generuje wspólny `vPC system-mac`, więc dwie połączone pary z tym samym ID będą rozgłaszać dokładnie ten sam adres MAC dla LACP i STP. Szczegóły Senior: NX-OS wylicza vPC System-MAC deterministycznie z Domain ID (`00:23:04:ee:be:<domain>`). W „muszce” back-to-back vPC, jeśli Aggregation i Access używają `vpc domain 10`, LACP oraz ramki STP BPDU (`peer-switch`) widzą identyczne System/Bridge ID z obu stron — powodując zawieszenie Port-Channel i zamieszanie z korzeniem STP.'
        },
        {
          q: 'Jaki protokół przenosi synchronizację stanu vPC między peerami Nexus i czy wymaga adresacji IP na łączu Peer-Link?',
          a: 'B1-B2: Cisco Fabric Services over Ethernet (CFSoE) przenosi ruch synchronizacyjny bezpośrednio w warstwie Layer 2 bez potrzeby adresowania IP na Peer-Link. Szczegóły Senior: Gdy aktywne są `feature vpc` i `vpc peer-link`, CFSoE automatycznie synchronizuje tablice adresów MAC, przynależności IGMP snooping, powiązania ARP/ND (gdy skonfigurowano) oraz testy spójności Type-1/Type-2 przy użyciu ramek L2 bezpośrednio przez trunk Peer-Link.'
        },
        {
          q: 'Jaka jest różnica między `vPC system-priority` a `vPC role priority` w obrębie `vpc domain`?',
          a: 'B1-B2: `role priority` decyduje, który przełącznik Nexus zostanie Operational Primary, natomiast `system-priority` steruje wartością LACP System Priority rozgłaszaną urządzeniom podrzędnym. Szczegóły Senior: `role priority` (domyślnie 32667, niższy wygrywa) reguluje wewnętrzne pierwszeństwo przełączania Primary/Secondary i musi się różnić między peerami dla deterministycznej elekcji. `system-priority` (domyślnie 32667, niższy wygrywa) musi być identyczny na obu peerach, aby partnerzy LACP akceptowali oba przełączniki jako jeden spójny aktor LAG.'
        },
        {
          q: 'Jeśli Peer-1 i Peer-2 oba działają w `vpc domain 100`, czy współdzielą jedną wspólną tablicę routingu i jeden proces uczenia MAC?',
          a: 'B1-B2: Nie — nadal utrzymują dwie osobne tablice routingu i płaszczyzny sterowania, dzieląc przez CFSoE jedynie zsynchronizowany stan Layer 2/ARP. Szczegóły Senior: Każdy peer Nexus oblicza OSPF/BGP/STP niezależnie i programuje własne lokalne tablice przekazywania ASIC. CFSoE replikuje nauczone MAC oraz opcjonalne wpisy ARP/ND przez Peer-Link, aby oba peery znały lokalizacje hostów bez łączenia ich płaszczyzn sterowania OS.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. nx5d2a-vpc-primary-secondary-roles
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-primary-secondary-roles',
    {
      title: 'Операційні ролі Primary та Secondary: непереривний вибір (non-preemptive) та активна/активна площина даних',
      designBrief:
        'Розвійте поширену хибну думку в стилі HSRP active/standby щодо ролей vPC Primary проти Secondary, деталізуючи, чим саме керує Operational Primary у площині керування та чому обидва піри однаково пересилають трафік даних.',
      overview:
        '**Призначення та архітектура:** Одне з найдорожчих непорозумінь серед інженерів-початківців у Cisco Nexus — припущення, ніби **vPC Operational Primary** пересилає всі пакети, тоді як **Operational Secondary** простоює, мов HSRP Standby. Насправді **і Operational Primary, і Operational Secondary є 100% активними пересилачами площини даних** одночасно на всіх Port-Channel `vpc <id>` та шлюзах L3 anycast/HSRP. Роль Primary проти Secondary є суворо **арбітражною роллю площини керування та обробки відмов**: вона визначає, хто генерує STP BPDU на портах vPC, хто узгоджує ARP/IGMP, і найголовніше — **який комутатор призупинить свої vPC-порти (`Secondary`) проти продовжить пересилання (`Primary`) у разі падіння Peer-Link при живому Peer-Keepalive**.',
      keyConcepts: [
        {
          term: 'Пересилання пакетів: обидва піри пересилають дані однаково',
          detail:
            'Нижчестоящі сервери та комутатори хешують пакети по портах LACP, що приходять і на Primary, і на Secondary. Кожен пір vPC комутує локальні L2-кадри й маршрутизує L3-трафік локально в апаратному забезпеченні (`local-preference forwarding`); Secondary ніколи не завертає звичайний трафік даних через Peer-Link до Primary лише тому, що Primary тримає роль площини керування.'
        },
        {
          term: 'Обовʼязки Operational Primary у площині керування',
          detail:
            'Operational Primary формує STP BPDU на портах-учасниках vPC (коли ввімкнено `peer-switch`, обидва анонсують однаковий віртуальний Bridge ID, але генерацією BPDU керує Primary) і виступає стороною, що виживає під час збою лише Peer-Link. Зверніть увагу, що `show vpc role` розрізняє **Configured role** (`primary`/`secondary` за `role priority`) та **Operational role** (`primary` / `secondary, operational primary`).'
        },
        {
          term: 'Непереривна (non-preemptive) поведінка та операційні ризики',
          detail:
            'Вибір ролі vPC є суворо **непереривним (non-preemptive)**. Якщо `N9K-1` (пріоритет 100, Operational Primary) перезавантажиться, `N9K-2` (пріоритет 200) підвищується до `secondary, operational primary`. Коли `N9K-1` завантажиться назад, він стає `primary, operational secondary` — запобігаючи зайвому другому збою перезбіжності! Лише перепідключення Peer-Link або ручне переведення/перезавантаження `N9K-2` повертає `N9K-1` статус Operational Primary.'
        }
      ],
      architectureDetails: [
        {
          title: 'Залежності, конфігурація та перевірка',
          detail:
            'Налаштуйте явний асиметричний `role priority` (наприклад, `100` на Peer-1, `200` на Peer-2; за замовчуванням `32667`, перемагає менший) під `vpc domain <id>`. Завжди перевіряйте `show vpc role`, щоб переконатися одночасно в `vPC role` (операційний стан) і `Configured Role` — під час обслуговування ніколи не покладайтеся лише на `running-config`, вважаючи Peer-1 активним Operational Primary.'
        },
        {
          title: 'Поведінка при відмовах і нюанс відновлення',
          detail:
            'Якщо Peer-Link падає, поки Peer-Keepalive залишається UP, свої vPC призупиняє той комутатор, який зараз утримує **Operational Secondary** (`primary, operational secondary` або `secondary`) — навіть якщо його `role priority` у конфігу дорівнює `100`! Аналогічно при інтерфейсних розбіжностях Type-1 із `graceful consistency-check` саме Secondary призупиняє невідповідне плече vPC, поки Primary тримає своє плече в UP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не запускайте `vpc role preempt` і не смикайте Peer-Link в робочі години лише для того, щоб «навести лад» в інвертованій операційній ролі (`primary, operational secondary`). Зверніть увагу також, що `vpc role preempt` не підтримується або поводиться по-різному в різних версіях NX-OS — примусова зміна ролі на живих лінках ризикує короткочасними збуреннями STP/vPC та випадковим призупиненням портів Secondary при флапі Peer-Link.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо інверсія операційної ролі спричинила плутанину під час поетапного вікна ТО (наприклад, інженер забув перевірити `show vpc role` перед перезавантаженням живого Operational Primary), не чіпайте здоровий комутатор, спершу поверніть перезавантажений пір до повного паритету Peer-Link і узгодженості, а будь-яку навмисну нормалізацію ролей (`shutdown`/`no shutdown` на Peer-Link або контрольоване перезавантаження тимчасового Operational Primary) плануйте в окреме погоджене вікно змін.'
        }
      ],
      cliTitles: [
        'Конфігурація асиметричного Role Priority та перевірка операційного стану (Simulated evidence)',
        'Підтвердження активного/активного пересилання на Operational Secondary (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` розрізняє `vPC role : primary, operational secondary` та `secondary, operational primary` після перезавантаження Primary, а `show interface port-channel21 counters brief` доводить, що Operational Secondary продовжує активно пересилати двосторонній трафік даних на своїх локальних лінках vPC.',
      troubleshooting: [
        {
          symptom: 'Після перезавантаження Peer-1 для встановлення патчів Peer-1 повертається як `primary, operational secondary`, і оператори підозрюють, що vPC не відновився',
          causes: [
            'Нормальна непереривна (non-preemptive) поведінка вибору ролі vPC: Peer-2 став Operational Primary, поки Peer-1 був вимкнений, і зберіг роль після повернення Peer-1.',
            'Оператори помилково витлумачили `operational secondary` як пасивний резерв без пересилання.'
          ],
          resolution: [
            'Переконайтеся, що `show vpc brief` показує `Peer adjacency formed ok`, а всі Port-Channel vPC мають статус `up` на обох пірах.',
            'Поясніть команді експлуатації, що `primary, operational secondary` пересилає трафік штатно; перебалансування ролей проводьте лише в погодженому вікні з мінімальним впливом, якщо сувора операційна симетрія обовʼязкова.'
          ]
        },
        {
          symptom: 'Інженер перезавантажує Peer-2, вважаючи його «резервним» комутатором, що призводить до несподіваного падіння Peer-Link або сюрпризу з призупиненням Secondary',
          causes: [
            'Насправді Peer-2 був `secondary, operational primary` після попереднього незадокументованого перезавантаження Peer-1.',
            'У попередній перевірці пропустили `show vpc role`, і Orphan Port на Peer-2 впали при його перезавантаженні.'
          ],
          resolution: [
            'Завжди вимагайте `show vpc role` і `show vpc orphan-ports` у кожному чек-листі перед перезавантаженням будь-якого комутатора Nexus.',
            'Дочекайтеся чистого повернення Peer-2 і підтвердьте стан Peer-Link UP, перш ніж чіпати Peer-1.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: відстеження непереривних ролей та аудит операційної проти налаштованої ролі',
        objectives: [
          'Простежити точні переходи виводу `show vpc role` під час перезавантаження та відновлення Peer-1',
          'Довести, що Operational Secondary безпосередньо пересилає пакети в апаратному забезпеченні'
        ],
        steps: [
          'Маючи Peer-1 (`role priority 100`) як Operational Primary та Peer-2 (`role priority 200`) як Operational Secondary, зафіксуйте `show vpc role` на обох комутаторах.',
          'Змоделюйте перезавантаження Peer-1 і його повернення онлайн через 5 хвилин; запишіть точний рядок `vPC role` на Peer-1 і Peer-2.',
          'Тепер змоделюйте падіння Peer-Link одразу після цього при живому Peer-Keepalive: визначте, ЯКИЙ комутатор (`Peer-1` чи `Peer-2`) призупинить свої порти vPC і чому.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи пересилає комутатор vPC Operational Secondary користувацький трафік даних, чи він простоює як HSRP Standby?',
          a: 'B1-B2: І Operational Primary, і Operational Secondary активно пересилають користувацький трафік даних на повній швидкості. Деталі Senior: Роль Operational Primary проти Secondary керує лише арбітражем площини керування — генерацією BPDU, визначенням переможця при призупиненні невідповідностей Type-1 та рішенням, який пір вимкне порти vPC у разі падіння Peer-Link при живому Peer-Keepalive. За штатної роботи обидва комутатори виконують локальне L2/L3-пересилання на швидкості лінії.'
        },
        {
          q: 'Чому Cisco спроєктувала вибір ролі vPC як непереривний (non-preemptive)?',
          a: 'B1-B2: Щоб не спричиняти друге порушення роботи мережі, коли відремонтований комутатор повертається онлайн. Деталі Senior: Щойно вцілілий пір стає Operational Primary, після відновлення трафік уже плавно тече через обидва піри. Примусове повернення ролі назад на перезавантажений комутатор створює ризик зайвого перерахунку STP/LACP/арбітражу ролей — потенційно викликаючи короткочасний збій у вікні відновлення.'
        },
        {
          q: 'Якщо `N9K-1` (`role priority 100`) перезавантажився й повернувся онлайн, а ПОТІМ падає Peer-Link при живому Peer-Keepalive, який комутатор призупинить порти vPC?',
          a: 'B1-B2: `N9K-1` призупинить свої порти vPC, тому що зараз саме він є Operational Secondary, хоча його налаштований пріоритет кращий (`100`). Деталі Senior: Вибір ролі є non-preemptive, тож `N9K-1` повертається як `primary, operational secondary`, тоді як `N9K-2` залишається `secondary, operational primary`. Під час збою лише Peer-Link NX-OS призупиняє поточного Operational Secondary (`N9K-1`), що доводить обовʼязковість перевірки `show vpc role` перед обслуговуванням.'
        },
        {
          q: 'Чому `show vpc role` виводить два позначення на кшталт `primary, operational secondary`?',
          a: 'B1-B2: Перше слово показує, який комутатор має кращий налаштований `role priority`, а друге — яку роль він фактично утримує зараз. Деталі Senior: NX-OS відстежує налаштований пріоритет (`primary` проти `secondary`) окремо від поточного операційного стану (`operational primary` проти `operational secondary`). Щоразу, коли вони не збігаються, ви знаєте, що після останнього одночасного завантаження домену відбулося перемикання.'
        }
      ]
    },
    {
      title: 'Role operacyjne Primary i Secondary: niewywłaszczająca elekcja i aktywna/aktywna płaszczyzna danych',
      designBrief:
        'Rozwiej częste błędne przekonanie w stylu HSRP active/standby dotyczące ról vPC Primary vs Secondary, precyzując, czym dokładnie steruje Operational Primary w płaszczyźnie sterowania i dlaczego oba peery równie aktywnie przekazują ruch danych.',
      overview:
        '**Cel i architektura:** Jednym z najbardziej kosztownych nieporozumień wśród inżynierów początkujących w Cisco Nexus jest założenie, że **vPC Operational Primary** przekazuje wszystkie pakiety, a **Operational Secondary** stoi bezczynnie jak HSRP Standby. W rzeczywistości **zarówno Operational Primary, jak i Operational Secondary są w 100% aktywnymi przekaźnikami płaszczyzny danych** jednocześnie na wszystkich Port-Channel `vpc <id>` oraz bramach L3 anycast/HSRP. Primary vs Secondary to wyłącznie **rola rozstrzygająca płaszczyzny sterowania i arbitrażu awarii**: określa, kto generuje ramki STP BPDU na portach vPC, kto koordynuje ARP/IGMP oraz — co kluczowe — **który przełącznik zawiesi swoje porty vPC (`Secondary`), a który utrzyma przekazywanie (`Primary`), gdy Peer-Link zawiedzie przy działającym Peer-Keepalive**.',
      keyConcepts: [
        {
          term: 'Przekazywanie pakietów: oba peery przekazują dane równorzędnie',
          detail:
            'Podrzędne serwery i przełączniki haszują pakiety po portach członkowskich LACP trafiających zarówno na Primary, jak i na Secondary. Każdy peer vPC przełącza lokalne ramki L2 i trasuje ruch L3 lokalnie sprzętowo (`local-preference forwarding`); Secondary nigdy nie zawraca normalnego ruchu danych przez Peer-Link do Primary tylko dlatego, że Primary trzyma rolę płaszczyzny sterowania.'
        },
        {
          term: 'Obowiązki Operational Primary w płaszczyźnie sterowania',
          detail:
            'Operational Primary generuje STP BPDU na portach członkowskich vPC (gdy włączone jest `peer-switch`, oba rozgłaszają ten sam wirtualny Bridge ID, ale generowaniem BPDU kieruje Primary) i pełni rolę ocalałego podczas awarii samego Peer-Link. Zauważ, że `show vpc role` rozdziela **Configured role** (`primary`/`secondary` wg `role priority`) od **Operational role** (`primary` / `secondary, operational primary`).'
        },
        {
          term: 'Zachowanie niewywłaszczające (non-preemptive) i ryzyka operacyjne',
          detail:
            'Elekcja roli vPC jest ściśle **niewywłaszczająca (non-preemptive)**. Jeśli `N9K-1` (priorytet 100, Operational Primary) zrestartuje się, `N9K-2` (priorytet 200) awansuje na `secondary, operational primary`. Gdy `N9K-1` wróci online, zostaje `primary, operational secondary` — zapobiegając zbędnemu drugiemu wstrząsowi konwergencji! Dopiero restart Peer-Link lub kontrolowany restart `N9K-2` przywraca `N9K-1` jako Operational Primary.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zależności, konfiguracja i weryfikacja',
          detail:
            'Skonfiguruj jawny asymetryczny `role priority` (np. `100` na Peer-1, `200` na Peer-2; domyślnie `32667`, niższy wygrywa) pod `vpc domain <id>`. Zawsze sprawdzaj `show vpc role`, aby potwierdzić zarówno `vPC role` (stan operacyjny), jak i `Configured Role` — podczas prac serwisowych nigdy nie zakładaj na podstawie samego `running-config`, że Peer-1 jest obecnie Operational Primary.'
        },
        {
          title: 'Zachowanie przy awariach i niuans odzyskiwania',
          detail:
            'Jeśli Peer-Link padnie przy sprawnym Peer-Keepalive, swoje vPC zawiesza ten przełącznik, który aktualnie pełni rolę **Operational Secondary** (`primary, operational secondary` lub `secondary`) — nawet jeśli jego `role priority` w konfiguracji wynosi `100`! Podobnie przy interfejsowych niezgodnościach Type-1 z `graceful consistency-check` to Secondary zawiesza niezgodną nogę vPC, podczas gdy Primary utrzymuje swoją nogę UP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie wywołuj `vpc role preempt` ani nie restartuj Peer-Link w godzinach pracy tylko po to, aby „uporządkować” odwróconą rolę operacyjną (`primary, operational secondary`). Pamiętaj też, że `vpc role preempt` nie jest wspierane lub zachowuje się różnie w wersjach NX-OS — wymuszanie zmiany roli na żywych łączach grozi przejściowymi zawirowaniami STP/vPC i przypadkowym zawieszeniem portów Secondary przy wahnięciu Peer-Link.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: jeśli odwrócenie roli operacyjnej wywołało zamieszanie w trakcie etapowego okna serwisowego (np. inżynier zapomniał sprawdzić `show vpc role` przed restartem aktywnego Operational Primary), pozostaw zdrowy przełącznik nietknięty, najpierw doprowadź zrestartowanego peera do pełnej zgodności Peer-Link i parametrów spójności, a wszelkie celowe wyrównanie ról (`shutdown`/`no shutdown` na Peer-Link lub kontrolowany restart tymczasowego Operational Primary) zaplanuj w zatwierdzonym oknie zmian.'
        }
      ],
      cliTitles: [
        'Konfiguracja asymetrycznego Role Priority i weryfikacja operacyjna (Simulated evidence)',
        'Potwierdzenie aktywnego/aktywnego przekazywania na Operational Secondary (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` odróżnia `vPC role : primary, operational secondary` od `secondary, operational primary` po restarcie Primary, natomiast `show interface port-channel21 counters brief` dowodzi, że Operational Secondary nadal aktywnie przekazuje dwukierunkowy ruch danych na swoich lokalnych łączach członkowskich vPC.',
      troubleshooting: [
        {
          symptom: 'Po restarcie Peer-1 w celu aktualizacji Peer-1 wraca jako `primary, operational secondary`, a operatorzy podejrzewają brak odzyskania vPC',
          causes: [
            'Normalne niewywłaszczające zachowanie elekcji roli vPC: Peer-2 stał się Operational Primary podczas nieobecności Peer-1 i zachował rolę po powrocie Peer-1.',
            'Operatorzy błędnie zinterpretowali `operational secondary` jako stan rezerwowy bez przekazywania ruchu.'
          ],
          resolution: [
            'Zweryfikuj, że `show vpc brief` pokazuje `Peer adjacency formed ok`, a wszystkie Port-Channel vPC zgłaszają `up` na obu peerach.',
            'Wyjaśnij zespołowi operacyjnemu, że `primary, operational secondary` przekazuje ruch normalnie; wyrównuj role wyłącznie w zatwierdzonym oknie niskiego obciążenia, jeśli wymagana jest ścisła symetria operacyjna.'
          ]
        },
        {
          symptom: 'Inżynier restartuje Peer-2, zakładając że to przełącznik „zapasowy”, powodując niespodziewaną przerwę Peer-Link lub zawieszenie na Secondary',
          causes: [
            'Peer-2 był w rzeczywistości `secondary, operational primary` po wcześniejszym nieodnotowanym restarcie Peer-1.',
            'W kontroli wstępnej pominięto `show vpc role`, a porty Orphan Port na Peer-2 spadły przy jego restarcie.'
          ],
          resolution: [
            'Zawsze wymagaj `show vpc role` i `show vpc orphan-ports` na każdej liście kontrolnej przed restartem któregokolwiek przełącznika Nexus.',
            'Poczekaj na czyste dołączenie Peer-2 i potwierdź stan Peer-Link UP przed dotykaniem Peer-1.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: śledzenie niewywłaszczających ról i audyt roli operacyjnej vs skonfigurowanej',
        objectives: [
          'Prześledzić dokładne zmiany wyniku `show vpc role` podczas restartu i powrotu Peer-1',
          'Udowodnić, że Operational Secondary bezpośrednio przekazuje pakiety sprzętowo'
        ],
        steps: [
          'Mając Peer-1 (`role priority 100`) jako Operational Primary i Peer-2 (`role priority 200`) jako Operational Secondary, zapisz wynik `show vpc role` na obu przełącznikach.',
          'Zasymuluj restart Peer-1 i jego powrót online po 5 minutach; zapisz dokładny ciąg `vPC role` wyświetlony na Peer-1 i Peer-2.',
          'Następnie zasymuluj awarię Peer-Link przy działającym Peer-Keepalive: wskaż, KTÓRY przełącznik (`Peer-1` czy `Peer-2`) zawiesi swoje porty vPC i dlaczego.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy przełącznik vPC Operational Secondary przekazuje ruch danych użytkowników, czy stoi bezczynnie jak HSRP Standby?',
          a: 'B1-B2: Zarówno Operational Primary, jak i Operational Secondary aktywnie przekazują ruch danych użytkowników z pełną prędkością. Szczegóły Senior: Operational Primary vs Secondary reguluje wyłącznie arbitraż płaszczyzny sterowania — generowanie BPDU, rozstrzyganie zawieszenia przy niezgodności Type-1 oraz decyzję, który peer zamknie porty vPC, gdy Peer-Link padnie przy sprawnym Peer-Keepalive. Podczas normalnej pracy oba przełączniki wykonują lokalne przekazywanie L2/L3 z prędkością łącza.'
        },
        {
          q: 'Dlaczego Cisco zaprojektowało elekcję roli vPC jako niewywłaszczającą (non-preemptive)?',
          a: 'B1-B2: Aby nie wywoływać drugiego zakłócenia w sieci, gdy naprawiony przełącznik wraca online. Szczegóły Senior: Gdy ocalały peer awansuje na Operational Primary, po powrocie drugiego ruch już płynnie przechodzi przez oba peery. Wywłaszczanie roli z powrotem na zrestartowany przełącznik grozi zbędnym przeliczaniem STP/LACP/arbitrażu ról — mogąc wywołać przejściową przerwę w oknie odzyskiwania.'
        },
        {
          q: 'Jeśli `N9K-1` (`role priority 100`) zrestartuje się i wróci online, a NASTĘPNIE padnie Peer-Link przy działającym Peer-Keepalive, który przełącznik zawiesi porty vPC?',
          a: 'B1-B2: `N9K-1` zawiesi swoje porty vPC, ponieważ jest aktualnie Operational Secondary, mimo że jego skonfigurowany priorytet jest niższy (`100`). Szczegóły Senior: Elekcja ról jest niewywłaszczająca, więc `N9K-1` wraca jako `primary, operational secondary`, a `N9K-2` pozostaje `secondary, operational primary`. Podczas awarii samego Peer-Link NX-OS zawiesza bieżącego Operational Secondary (`N9K-1`), co dowodzi, dlaczego sprawdzenie `show vpc role` przed pracami serwisowymi jest obowiązkowe.'
        },
        {
          q: 'Dlaczego `show vpc role` wyświetla dwa określenia, np. `primary, operational secondary`?',
          a: 'B1-B2: Pierwsze słowo pokazuje, który przełącznik ma lepszy skonfigurowany `role priority`, a drugie — jaką rolę faktycznie pełni w tej chwili. Szczegóły Senior: NX-OS śledzi skonfigurowany priorytet (`primary` vs `secondary`) oddzielnie od bieżącego stanu operacyjnego (`operational primary` vs `operational secondary`). Zawsze gdy się różnią, wiesz, że od ostatniego jednoczesnego rozruchu domeny nastąpiło przełączenie awaryjne.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. nx5d2a-vpc-peer-link-arch
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-peer-link-arch',
    {
      title: 'Архітектура vPC Peer-Link: резервні лінки, різноманіття ASIC, Bridge Assurance та CFSoE',
      designBrief:
        'Спроєктуйте vPC Peer-Link для максимальної апаратної живучості та детермінованої поведінки STP: щонайменше 2x порти 10G/25G/40G/100G на різних ASIC/лінійних картах, Bridge Assurance (`spanning-tree port type network`) та транспорт керування CFSoE.',
      overview:
        '**Призначення та архітектура:** **vPC Peer-Link** — це життєво важлива магістраль домену vPC: виділений L2-транк Port-Channel IEEE 802.1Q (`vpc peer-link`), що напряму зʼєднує Peer-1 і Peer-2. Він переносить три критичні класи трафіку: (1) синхронізацію площини керування **CFSoE** (MAC, IGMP, ARP/ND, перевірки узгодженості, стан hello/ролі vPC), (2) **STP BPDU та транзит HSRP/VRRP/маршрутизації** для комутованих VLAN і (3) **резервний трафік площини даних та трафік Orphan Port**, коли однопідключений хост спілкується між пірами або падає одне плече dual-homed vPC. Оскільки відмова Peer-Link миттєво призупиняє vPC на Secondary, Peer-Link необхідно будувати щонайменше на двох високошвидкісних фізичних лінках, рознесених по різних ASIC, лінійних картах і фізичних оптичних трасах.',
      keyConcepts: [
        {
          term: 'Залежності: фізичне резервування та різноманіття ASIC/модулів',
          detail:
            'Cisco вимагає щонайменше **два** виділені лінки точка-точка (10G, 25G, 40G або 100G; ніколи 1G) у Port-Channel Peer-Link — і ніколи не через проміжний комутатор. На модульних шасі Nexus 9500 розносьте учасників Peer-Link по **різних лінійних картах**; на фіксованих комутаторах Nexus 9300 із кількома ASIC пересилання чи групами портів розносьте учасників по різних діапазонах портів/зрізах ASIC.'
        },
        {
          term: 'Bridge Assurance (`spanning-tree port type network`)',
          detail:
            'NX-OS автоматично примусово активує STP **Bridge Assurance** на `vpc peer-link` через `spanning-tree port type network`. Обидва піри безперервно передають і очікують BPDU на Peer-Link незалежно від ролі порту STP (`Root`/`Designated`), блокуючи лінк, якщо односпрямований збій або зависання ПЗ зупиняють потік BPDU — перехоплюючи тихі зависання лінка до виникнення петель.'
        },
        {
          term: 'Пересилання пакетів, обмеження платформи та операційні ризики',
          detail:
            'Поки здоровий dual-homed трафік залишається локальним, втрата одного учасника нижчестоящого 100G vPC змушує всі вихідні кадри для цього хоста з деградованого піра йти через Peer-Link (виняток `local vPC down`) — тобто недостатньо розрахований Peer-Link переповнюється під час відмов лінків! Також памʼятайте, що `lacp suspend-individual` увімкнений за замовчуванням на Port-Channel NX-OS, а QoS/CoPP захищають кадри CFSoE/STP на Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна конфігурації та верифікації',
          detail:
            'Налаштовуйте ідентичні учасники `channel-group <id> mode active` (`10G/25G/40G/100G`), `switchport mode trunk`, однаковий `switchport trunk allowed vlan`, `spanning-tree port type network` та `vpc peer-link` на обох пірах. Перевіряйте через `show vpc brief`, `show port-channel summary`, `show spanning-tree interface port-channel <id> detail` (перевіряючи `Network port` і `BA`) та `show interface port-channel <id> counters`.'
        },
        {
          title: 'Поведінка при відмовах і механіка відновлення',
          detail:
            'Втрата 1 із 2 учасників Peer-Link залишає Peer-Link у стані UP зі зниженою ємністю (викликаючи syslog-попередження про деградацію смуги та можливі перевантаження під час збою vPC-лінка). Втрата ВСІХ учасників Peer-Link при живому Peer-Keepalive змушує Operational Secondary призупинити всі vPC-порти та SVI (за винятком `dual-active exclude`); щойно відновиться хоча б один лінк Peer-Link, CFSoE повторно синхронізує перевірки узгодженості й піднімає порти vPC на Secondary.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не маршрутизуйте та не пускайте vPC Peer-Keepalive поверх Peer-Link, ніколи не вставляйте проміжний L2-комутатор або неперевірений лінійний оптичний відгалужувач/DWDM-мультиплексор без прозорості LACP/BPDU на Peer-Link і ніколи не обрізайте VLAN вибірково на Peer-Link, залишаючи їх дозволеними на портах-учасниках vPC — це спричинить збій Type-1 або тиху L2 «чорну діру».'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: під час розширення або заміни оптики Peer-Link (наприклад, перехід з 2x25G на 2x100G) спершу додайте нові 100G-лінки до живого Peer-Link Port-Channel або підготуйте паралельний перевірений Port-Channel, переконайтеся в статусі `P` (bundled) у `show port-channel summary`, перш ніж вилучати старі 25G-порти, і тримайте попередні трансивери/патч-корди промаркованими в резерві для миттєвого повернення одного учасника без простою Peer-Link.'
        }
      ],
      cliTitles: [
        'Відмовостійкий 2x100G Peer-Link на різних зрізах портів ASIC (Simulated evidence)',
        'Перевірка Bridge Assurance, LACP та завантаження Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary interface port-channel 10` показує `Po10(SU)` із двома учасниками `100G` `(P)` на різних портах, `show spanning-tree interface port-channel 10 detail` підтверджує тип порту `Network` з активним Bridge Assurance, а `show vpc brief` повідомляє `Peer-link status : up`.',
      troubleshooting: [
        {
          symptom: 'Peer-Link `Po10` переходить у стан блокування `BKN` (Bridge Assurance Inconsistent) і рве сусідство пірів vPC',
          causes: [
            'На одному пірі відсутня команда `spanning-tree port type network` або передавання STP BPDU зупинилося через сильне вичерпання CoPP/CPU.',
            'Проміжний «прозорий» пристрій або невідповідність оптики відкидають IEEE BPDU чи створюють односпрямовану роботу лінка.'
          ],
          resolution: [
            'Підтвердіть ідентичну команду `spanning-tree port type network` на `port-channel10` обох пірів та перевірте пряме фізичне кабелювання.',
            'Перевірте `show policy-map interface control-plane` (`CoPP`) на відкидання STP/CFSoE та `show interface ethernet1/49-52 transceiver details` на рівні RX/TX оптичної потужності.'
          ]
        },
        {
          symptom: 'Трафік для VLAN 200 пропадає через пару vPC щоразу при падінні однієї NIC сервера, хоча VLAN 200 активний на Peer-1',
          causes: [
            'VLAN 200 додали на нижчестоящі порти vPC (`Po21`), забувши додати VLAN 200 до списку дозволених на транку Peer-Link (`Po10`).',
            'Peer-Link не може переносити резервний транзитний трафік для VLAN 200 при падінні локального плеча vPC.'
          ],
          resolution: [
            'Переконайтеся, що кожен vPC VLAN присутній у `switchport trunk allowed vlan` на `port-channel10` (`vpc peer-link`) на обох пірах Nexus.',
            'Перевірте через `show vpc consistency-parameters vlans`, що VLAN 200 активний та узгоджений на обох комутаторах.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: розрахунок ємності та тестування відмов дволінкового vPC Peer-Link',
        objectives: [
          'Розрахувати смугу пропускання Peer-Link для найгіршого випадку відмови нижчестоящих лінків',
          'Перевірити Bridge Assurance та паритет дозволених VLAN на `vpc peer-link`'
        ],
        steps: [
          'Маючи 10 серверів, кожен dual-homed по 2x25G (`50G` на сервер), плюс `40G` single-homed Orphan-сховища на Peer-1, обчисліть найгірше навантаження Peer-Link, якщо 4 сервери одночасно втратять свою NIC до Peer-1.',
          'Проаналізуйте змодельовану конфігурацію `port-channel10` і поясніть, чому видалення VLAN 150 із `Po10` ламає відмовостійкість для dual-homed серверів у VLAN 150.',
          'Задокументуйте точну покрокову процедуру заміни несправного 100G QSFP28 трансивера на `Eth1/49`, поки `Eth1/52` тримає Peer-Link у стані UP.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco вимагає щонайменше два лінки 10G/25G/40G/100G на різних ASIC або лінійних картах для vPC Peer-Link?',
          a: 'B1-B2: Бо втрата всього Peer-Link миттєво змушує комутатор Secondary вимкнути всі свої порти vPC, спричиняючи значне падіння ємності. Деталі Senior: Відмова одного трансивера, лінійної карти або ASIC на 1-лінковому Peer-Link запускає повне призупинення vPC на Secondary та ізолює однопідключені Orphan Port за цим піром. Використання 2+ лінків на різних лінійних картах (N9500) або зрізах портів/ASIC гарантує, що заміна одного модуля чи оптики не покладе Peer-Link.'
        },
        {
          q: 'Що робить `spanning-tree port type network` на vPC Peer-Link і чому це обовʼязково?',
          a: 'B1-B2: Вона вмикає STP Bridge Assurance, завдяки чому обидва піри постійно обмінюються BPDU та блокують лінк, якщо BPDU раптово перестають надходити. Деталі Senior: Звичайний STP надсилає BPDU лише з портів Designated у бік Root-портів. Bridge Assurance примусово запускає двосторонній обмін BPDU на `network`-портах незалежно від ролі STP; якщо односпрямована несправність оптики чи зависання ПЗ зупиняє кадри керування без втрати фізичної несучої, STP миттєво блокує лінк до утворення петлі.'
        },
        {
          q: 'Чи повинні всі vPC VLAN завжди бути дозволені на транку vPC Peer-Link?',
          a: 'B1-B2: Так — кожен VLAN, що передається будь-яким портом-учасником vPC, також повинен бути дозволений на Peer-Link. Деталі Senior: Хоча здоровий dual-homed трафік залишається локальним, флудинг BUM, взаємодія Orphan Port та аварійний транзит при деградації vPC (коли NIC сервера падає на одному пірі) ПОВИННІ проходити через Peer-Link. Виключення vPC VLAN із Peer-Link створює асиметричні «чорні діри» при першій же відмові лінка.'
        },
        {
          q: 'Чи можна оновити 2x10G Peer-Link до 2x100G без вимкнення всього домену vPC?',
          a: 'B1-B2: Так, якщо є вільні порти 100G або можна тимчасово чисто зібрати лінки, чи мігрувати по одному плечу при збігу швидкостей — інакше потрібно планувати кероване переключення Peer-Link. Деталі Senior: LACP Port-Channel вимагає, щоб усі активні згруповані учасники працювали на однаковій швидкості (`10G` не може працювати в одному Port-Channel із `100G`). При зміні швидкості на тому самому `Po10` спершу розвантажте vPC одного піра або підготуйте нову 100G-пару в межах вікна обслуговування.'
        }
      ]
    },
    {
      title: 'Architektura vPC Peer-Link: redundantne łącza, dywersyfikacja ASIC, Bridge Assurance i CFSoE',
      designBrief:
        'Zaprojektuj łącze vPC Peer-Link pod maksymalną przeżywalność sprzętową i deterministyczne zachowanie STP: minimum 2x porty 10G/25G/40G/100G na różnych układach ASIC/kartach liniowych, Bridge Assurance (`spanning-tree port type network`) i transport sterowania CFSoE.',
      overview:
        '**Cel i architektura:** **vPC Peer-Link** to kręgosłup domeny vPC — dedykowany trunk Layer 2 IEEE 802.1Q Port-Channel (`vpc peer-link`) łączący bezpośrednio Peer-1 i Peer-2. Przenosi trzy krytyczne klasy ruchu: (1) synchronizację płaszczyzny sterowania **CFSoE** (MAC, IGMP, ARP/ND, testy spójności, stan hello/ról vPC), (2) **STP BPDU oraz tranzyt HSRP/VRRP/routingu** dla przełączanych sieci VLAN oraz (3) **zapasowy ruch płaszczyzny danych i ruch Orphan Port**, gdy pojedynczo podłączony host komunikuje się między peerami lub gdy zawiedzie jedna noga dual-homed vPC. Ponieważ utrata Peer-Link wywołuje natychmiastowe zawieszenie vPC na Secondary, Peer-Link musi składać się z co najmniej dwóch szybkich łączy fizycznych rozłożonych na różne układy ASIC, karty liniowe i ścieżki światłowodowe.',
      keyConcepts: [
        {
          term: 'Zależności: redundancja fizyczna i dywersyfikacja ASIC/modułów',
          detail:
            'Cisco wymaga minimum **dwóch** dedykowanych łączy punkt-punkt (10G, 25G, 40G lub 100G; nigdy 1G) w Port-Channel Peer-Link — nigdy przez pośredni przełącznik. W modułowych obudowach Nexus 9500 rozkładaj członków Peer-Link na **osobne karty liniowe**; w przełącznikach stałoportowych Nexus 9300 z wieloma układami ASIC lub grupami portów rozkładaj je na odrębne zakresy portów/wycinki ASIC.'
        },
        {
          term: 'Bridge Assurance (`spanning-tree port type network`)',
          detail:
            'NX-OS automatycznie wymusza STP **Bridge Assurance** na `vpc peer-link` poprzez `spanning-tree port type network`. Oba peery nieprzerwanie wysyłają i oczekują ramek BPDU na Peer-Link niezależnie od roli portu STP (`Root`/`Designated`), blokując łącze, jeśli jednokierunkowa awaria lub zawieszenie oprogramowania zatrzyma przepływ BPDU — wychwytując ciche zawieszenia zanim powstaną pętle.'
        },
        {
          term: 'Przekazywanie pakietów, ograniczenia platformy i ryzyka operacyjne',
          detail:
            'Choć zdrowy ruch dual-homed pozostaje lokalny, utrata jednego członka podrzędnego 100G vPC zmusza wszystkie ramki wyjściowe do tego hosta ze zdegradowanego peera do przejścia przez Peer-Link (wyjątek `local vPC down`) — co oznacza, że zbyt wąski Peer-Link wysyci się podczas awarii łączy! Pamiętaj też, że `lacp suspend-individual` jest domyślnie włączone na Port-Channelach NX-OS, a QoS/CoPP chronią ramki CFSoE/STP na Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina konfiguracji i weryfikacji',
          detail:
            'Skonfiguruj identycznych członków `channel-group <id> mode active` (`10G/25G/40G/100G`), `switchport mode trunk`, zgodne `switchport trunk allowed vlan`, `spanning-tree port type network` oraz `vpc peer-link` na obu peerach. Weryfikuj poleceniami `show vpc brief`, `show port-channel summary`, `show spanning-tree interface port-channel <id> detail` (sprawdzając `Network port` i `BA`) oraz `show interface port-channel <id> counters`.'
        },
        {
          title: 'Zachowanie przy awariach i mechanika odzyskiwania',
          detail:
            'Utrata 1 z 2 członków Peer-Link utrzymuje Peer-Link w stanie UP przy zmniejszonej przepustowości (wywołując ostrzeżenia syslog o pojemności i potencjalne przeciążenia podczas awarii nóg vPC). Utrata WSZYSTKICH członków Peer-Link przy sprawnym Peer-Keepalive zmusza Operational Secondary do zawieszenia wszystkich portów vPC i SVI (z wyjątkiem `dual-active exclude`); gdy odzyska się choć jedno łącze Peer-Link, CFSoE ponownie synchronizuje testy spójności i przywraca porty vPC na Secondary.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie trasuj ani nie przenoś vPC Peer-Keepalive przez Peer-Link, nigdy nie wstawiaj pośredniego przełącznika L2 ani niezweryfikowanego pasywnego tapu optycznego/multipleksera DWDM bez przezroczystości LACP/BPDU na Peer-Link i nigdy nie przycinaj wybiórczo sieci VLAN na Peer-Link, pozostawiając je dozwolone na portach członkowskich vPC — powoduje to błędy Type-1 lub ciche czarne dziury L2.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: podczas rozbudowy lub wymiany optyki Peer-Link (np. przejście z 2x25G na 2x100G) dodaj najpierw nowe łącza 100G do działającego Peer-Link Port-Channel lub przygotuj równoległy zweryfikowany Port-Channel, potwierdź status `P` (bundled) w `show port-channel summary` przed usunięciem starych portów 25G i zachowaj opisane poprzednie transceivery/patchcordy pod ręką, aby cofnięcie jednego łącza nie powodowało przestoju Peer-Link.'
        }
      ],
      cliTitles: [
        'Odporny Peer-Link 2x100G na odrębnych wycinkach portów ASIC (Simulated evidence)',
        'Weryfikacja Bridge Assurance, LACP i obciążenia Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary interface port-channel 10` pokazuje `Po10(SU)` z dwoma członkami `100G` `(P)` na zróżnicowanych portach, `show spanning-tree interface port-channel 10 detail` potwierdza typ portu `Network` z aktywnym Bridge Assurance, a `show vpc brief` zgłasza `Peer-link status : up`.',
      troubleshooting: [
        {
          symptom: 'Peer-Link `Po10` wchodzi w stan blokowania `BKN` (Bridge Assurance Inconsistent) i zrywa sąsiedztwo peerów vPC',
          causes: [
            'Na jednym peerze brakuje `spanning-tree port type network` lub wysyłanie STP BPDU zatrzymało się z powodu silnego przeciążenia CoPP/CPU.',
            'Pośrednie urządzenie przezroczyste lub niezgodność optyki odrzucają ramki IEEE BPDU albo powodują jednokierunkowe działanie łącza.'
          ],
          resolution: [
            'Potwierdź identyczne `spanning-tree port type network` na `port-channel10` po obu stronach i zweryfikuj bezpośrednie okablowanie fizyczne.',
            'Sprawdź `show policy-map interface control-plane` (`CoPP`) pod kątem odrzuceń STP/CFSoE oraz `show interface ethernet1/49-52 transceiver details` pod kątem mocy optycznej RX/TX.'
          ]
        },
        {
          symptom: 'Ruch dla VLAN 200 znika w parze vPC zawsze, gdy zawiedzie jedna karta NIC serwera, mimo że VLAN 200 jest UP na Peer-1',
          causes: [
            'VLAN 200 dodano do podrzędnych portów członkowskich vPC (`Po21`) bez dodania VLAN 200 do listy dozwolonych na trunku Peer-Link (`Po10`).',
            'Peer-Link nie może przenosić zapasowego ruchu tranzytowego dla VLAN 200 przy utracie lokalnej nogi vPC.'
          ],
          resolution: [
            'Upewnij się, że każdy vPC VLAN widnieje w `switchport trunk allowed vlan` na `port-channel10` (`vpc peer-link`) na obu peerach Nexus.',
            'Zweryfikuj przez `show vpc consistency-parameters vlans`, że VLAN 200 jest aktywny i spójny na obu przełącznikach.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: wymiarowanie i testy awaryjne dwuczłonowego vPC Peer-Link',
        objectives: [
          'Zwymiarować pasmo Peer-Link pod najgorszy scenariusz awarii łącz podrzędnych',
          'Zweryfikować Bridge Assurance i zgodność trunku VLAN na `vpc peer-link`'
        ],
        steps: [
          'Mając 10 serwerów podłączonych dual-homed 2x25G (`50G` na serwer) plus `40G` jednonogiego Orphan-storage na Peer-1, oblicz najgorsze obciążenie Peer-Link, jeśli 4 serwery jednocześnie stracą kartę NIC do Peer-1.',
          'Przeanalizuj symulowaną konfigurację `port-channel10` i wyjaśnij, dlaczego usunięcie VLAN 150 z `Po10` psuje przełączanie awaryjne dla serwerów dual-homed w VLAN 150.',
          'Opisz dokładną procedurę kroczącej wymiany uszkodzonego modułu 100G QSFP28 na `Eth1/49`, gdy `Eth1/52` utrzymuje Peer-Link w stanie UP.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco wymaga co najmniej dwóch łączy 10G/25G/40G/100G na różnych układach ASIC lub kartach liniowych dla vPC Peer-Link?',
          a: 'B1-B2: Ponieważ utrata całego Peer-Link natychmiast zmusza przełącznik Secondary do zamknięcia wszystkich swoich portów vPC, powodując duży spadek przepustowości. Szczegóły Senior: Awaria pojedynczego transceivera, karty liniowej lub układu ASIC na 1-łączowym Peer-Link wywołuje pełne zawieszenie vPC na Secondary i izoluje pojedynczo podłączone porty Orphan Port za tym peerem. Użycie 2+ łączy na różnych kartach liniowych (N9500) lub wycinkach portów/ASIC gwarantuje, że serwis jednego modułu czy optyki nie zerwie Peer-Link.'
        },
        {
          q: 'Co robi `spanning-tree port type network` na vPC Peer-Link i dlaczego jest obowiązkowe?',
          a: 'B1-B2: Włącza STP Bridge Assurance, dzięki czemu oba peery nieprzerwanie wymieniają BPDU i blokują łącze, jeśli BPDU nagle przestaną docierać. Szczegóły Senior: Zwykły STP wysyła BPDU tylko z portów Designated w kierunku portów Root. Bridge Assurance wymusza dwukierunkową wymianę BPDU na portach `network` niezależnie od roli STP; jeśli jednokierunkowa usterka światłowodu lub zawieszenie oprogramowania zatrzyma ramki sterujące bez utraty nośnej fizycznej, STP natychmiast to wyłapie przed powstaniem pętli.'
        },
        {
          q: 'Czy wszystkie sieci vPC VLAN muszą być zawsze dozwolone na trunku vPC Peer-Link?',
          a: 'B1-B2: Tak — każdy VLAN przenoszony przez dowolny port członkowski vPC musi być również dozwolony na Peer-Link. Szczegóły Senior: Choć zdrowy ruch dual-homed pozostaje lokalny, zalewanie BUM, komunikacja Orphan Port oraz ruch awaryjny przy zdegradowanym vPC (gdy NIC serwera padnie na jednym peerze) MUSZĄ przechodzić przez Peer-Link. Wycięcie vPC VLAN z Peer-Link tworzy asymetryczne czarne dziury przy pierwszej awarii łącza.'
        },
        {
          q: 'Czy można zmodernizować Peer-Link 2x10G do 2x100G bez wyłączania całej domeny vPC?',
          a: 'B1-B2: Tak, jeśli masz wolne porty 100G lub możesz tymczasowo czysto zestawiać łącza, albo migrować po jednej nodze przy zgodnych prędkościach — w przeciwnym razie musisz zaplanować kontrolowane przełączenie Peer-Link. Szczegóły Senior: LACP Port-Channel wymaga, aby wszyscy aktywni członkowie w wiązce działali z tą samą prędkością (`10G` nie może działać razem ze `100G` w tym samym Port-Channel). Przy zmianie prędkości na tym samym `Po10` najpierw odciąż vPC jednego peera lub przygotuj nową parę 100G w oknie serwisowym.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. nx5d2a-vpc-peer-keepalive-arch
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-peer-keepalive-arch',
    {
      title: 'Архітектура vPC Peer-Keepalive: UDP 3200, ізоляція VRF, чому ніколи через Peer-Link і таймери',
      designBrief:
        'Спроєктуйте позасмуговий heartbeat vPC Peer-Keepalive на базі UDP port 3200 через `vrf management` або виділену L3 VRF, проаналізувавши `interval`, `timeout`, `hold-timeout` та чому Peer-Keepalive ніколи не повинен ділити долю відмови з Peer-Link.',
      overview:
        '**Призначення та архітектура:** **vPC Peer-Keepalive** — це легкий позасмуговий L3 UDP-heartbeat (**UDP port 3200**), яким Peer-1 і Peer-2 обмінюються кожні `1000 ms` (за замовчуванням). Він не переносить **жодного користувацького трафіку даних** і **жодного стану CFSoE**; його єдина мета — **розрізнення збоїв**: коли Peer-Link падає, Peer-Keepalive відповідає на одне критичне питання — «Мій сусідній комутатор упав/знеструмився, чи просто порвався кабель Peer-Link, поки мій пір ще живий?». Оскільки точна відповідь на це питання є єдиним барʼєром проти подвійно-активного split-brain, шлях Peer-Keepalive має бути повністю фізично та логічно ізольований від Peer-Link.',
      keyConcepts: [
        {
          term: 'Залежності: позасмуговий `vrf management` проти виділеної L3 VRF',
          detail:
            'Варіант A (найпоширеніший): спрямуйте `peer-keepalive` через інтерфейси `mgmt0` у `vrf management` крізь позасмуговий комутатор керування (або прямий патч-корд `mgmt0`-до-`mgmt0`, коли OOB-комутатора немає). Варіант B (найвища надійність, якщо `mgmt0` ділить нерезервований OOB-комутатор): використовуйте виділений фізичний L3-маршрутизований інтерфейс 1G/10G всередині ізольованої `vrf VPC_KEEPALIVE`, зʼєднаний напряму між пірами.'
        },
        {
          term: 'Чому НІКОЛИ не можна маршрутизувати Peer-Keepalive через Peer-Link',
          detail:
            'Якщо Peer-Keepalive проходить через SVI, маршрутизований поверх `vpc peer-link` (або `default` VRF, що спирається на Peer-Link), один обрив оптики Peer-Link вбиває ОДНОЧАСНО і Peer-Link, і Peer-Keepalive! Жоден із комутаторів не може відрізнити мертвого піра від розірваного кабелю, що запускає **Dual-Active Split-Brain**, коли обидва піри залишаються активними.'
        },
        {
          term: 'Таймери: механіка `interval`, `timeout` та `hold-timeout`',
          detail:
            'Стандартний Peer-Keepalive надсилає UDP 3200 що `1` секунду (`interval 1000`, діапазон 400–10000 ms) і оголошує піра мертвим через `5` секунд (`timeout 5`, діапазон 3–20 s). Критично важливо, що **`hold-timeout`** (за замовчуванням `3` секунди, діапазон 3–10 s) починає відлік у мить **падіння Peer-Link**: NX-OS чекає до `hold-timeout`, перевіряючи, чи досі надходять валідні пакети Keepalive, перш ніж вирішити — вважати піра живим (призупинити Secondary) чи мертвим (підвищити Secondary до Primary).'
        }
      ],
      architectureDetails: [
        {
          title: 'Конфігурація, перевірка та пересилання пакетів',
          detail:
            'Peer-Keepalive не переносить продакшн-трафік користувачів (лише службовий heartbeat `UDP 3200`). Налаштуйте `peer-keepalive destination <peer-ip> source <local-ip> vrf management` (або `vrf VPC_PKL`) симетрично на обох пірах. Перевіряйте двосторонні лічильники UDP 3200 та стани таймерів через `show vpc peer-keepalive` — контролюючи і `Send status: Success`, і `Receive status: Success`.'
        },
        {
          title: 'Поведінка при відмовах і обмеження платформи',
          detail:
            'Якщо Peer-Keepalive падає, поки Peer-Link залишається UP, **негайного збою площини даних не відбувається** — обидва комутатори продовжують штатно пересилати трафік, ОКРІМ того, що домен тепер працює «наосліп» (заряджений на split-brain, якщо згодом впаде Peer-Link!). Зважайте, що `mgmt0` на Nexus 9300 є 1G RJ45/SFP портом керування, привʼязаним до Linux CPU площини керування; сильні широкомовні шторми в OOB або фільтри CoPP/фаєрволів, що блокують UDP 3200, можуть задушити Peer-Keepalive.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не пускайте Peer-Keepalive через OOB-комутатор керування, який сам підключається назад у продакшн-фабрику vPC як залежність Orphan/транку, і ніколи не налаштовуйте `peer-keepalive` у `default` VRF, якщо не перевірено детерміновану маршрутизацію через виділений не-Peer-Link фізичний L3-інтерфейс.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: при міграції `peer-keepalive` із `vrf management` на виділений L3-порт `vrf VPC_PKL` перевірте IP-досяжність (`ping <peer-ip> vrf VPC_PKL`) ДО зміни `vpc domain`; тримайте кабель `mgmt0` підключеним і збереженим у `checkpoint pre-pkl-move`, щоб у разі, якщо `show vpc peer-keepalive` не поверне `peer is alive`, негайно виконати `rollback running-config checkpoint pre-pkl-move`.'
        }
      ],
      cliTitles: [
        'Варіант A: позасмуговий mgmt0 Peer-Keepalive та Варіант B: виділена VRF (Simulated evidence)',
        'Двостороння перевірка UDP 3200 Peer-Keepalive (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc peer-keepalive` повідомляє `vPC keep-alive status : peer is alive`, `Send status: Success`, `Receive status: Success`, `Output/Input interface` відповідає `mgmt0` (або `Eth1/48` у `VPC_KEEPALIVE`), а `UDP port: 3200`.',
      troubleshooting: [
        {
          symptom: '`show vpc peer-keepalive` повідомляє `Send status: Success`, але `Receive status: Receive failed` або `peer is not reachable`',
          causes: [
            'Проміжний ACL/фаєрвол OOB-мережі або CoPP відкидає вхідний `UDP 3200` на одному з пірів.',
            'Помилка в асиметричному `source` / `destination` IP у `vpc domain` на Peer-2 або кабель `mgmt0` відключений/впав на Peer-2.'
          ],
          resolution: [
            'Перевірте `ping <peer-ip> vrf management source <local-ip>` та `show vpc peer-keepalive` на ОБОХ пірах.',
            'Перевірте стан лінка `show interface mgmt0` і дозвольте двосторонній `UDP 3200` між IP keepalive пірів на всіх проміжних OOB-фаєрволах.'
          ]
        },
        {
          symptom: 'Peer-Keepalive періодично блимає під час сплесків трафіку STP/резервного копіювання на комутаторі OOB-керування',
          causes: [
            '`mgmt0` ділить перевантажений 1G OOB-комутатор, через який ідуть великі копії NFS/SCP або флуд логів.',
            'Таймери `interval`/`timeout` підкрутили надто агресивно (`400ms`/`3s`) без ізоляції QoS на комутаторі OOB.'
          ],
          resolution: [
            'Перенесіть `peer-keepalive` на виділений прямо зʼєднаний L3-інтерфейс (`vrf VPC_KEEPALIVE`) або прямий лінк `mgmt0`-до-`mgmt0`, якщо OOB-комутатор ненадійний.',
            'Залишайте стандартні `interval 1000` / `timeout 5`, якщо тільки виділені прямі L3-лінки не вимагають жорсткіших таймерів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: інженерія незалежного за відмовами Peer-Keepalive та аудит таймерів',
        objectives: [
          'Спроєктувати топологію Peer-Keepalive без жодної спільної точки відмови з Peer-Link',
          'Простежити логіку рішень `hold-timeout` під час одночасних і послідовних збоїв'
        ],
        steps: [
          'Порівняйте три топології Peer-Keepalive: (1) `mgmt0` через спільний OOB-комутатор, (2) прямий крос/патч `mgmt0`-до-`mgmt0` та (3) виділений `Eth1/48` у `vrf VPC_KEEPALIVE` — проранжуйте їх за ізоляцією домену відмови.',
          'Поясніть, чому налаштування `peer-keepalive` поверх SVI `Vlan10` у `default` VRF створює гарантовану пастку split-brain у разі падіння Peer-Link.',
          'Простежте, що відбувається протягом `3-секундного` вікна `hold-timeout` одразу після падіння Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Який протокол і порт використовує vPC Peer-Keepalive, і чи проходить через нього хоч якийсь користувацький трафік даних?',
          a: 'B1-B2: Він використовує UDP port 3200 суто для службових повідомлень heartbeat — через лінк Peer-Keepalive ніколи не проходить користувацький трафік даних. Деталі Senior: Що `1000 ms` (за замовчуванням) кожен пір надсилає невеликий пакет keepalive UDP 3200 (`vrf management` або виділена L3 VRF), щоб підтвердити, що ОС віддаленого шасі жива. Він не несе ні MAC-адрес, ні BPDU, ні корисного трафіку.'
        },
        {
          q: 'Чому маршрутизація vPC Peer-Keepalive поверх Peer-Link вважається критичним архітектурним дефектом?',
          a: 'B1-B2: Бо одна відмова Peer-Link одночасно вбʼє і Peer-Link, і Peer-Keepalive, спричинивши подвійно-активний split-brain. Деталі Senior: Peer-Keepalive існує виключно для того, щоб розрізнити при втраті Peer-Link: «помер пір» чи «впав лише Peer-Link». Якщо Peer-Keepalive їде через SVI або маршрутизований шлях поверх Peer-Link, обидва сигнали зникають разом — обидва комутатори думають, що сусід помер, і обидва залишаються активними.'
        },
        {
          q: 'Яке призначення параметра `hold-timeout` під `vpc domain` і коли запускається його таймер?',
          a: 'B1-B2: `hold-timeout` (за замовчуванням 3 секунди) призупиняє оцінку стану Peer-Keepalive одразу після падіння Peer-Link, щоб комутатор не реагував на застарілий стан heartbeat. Деталі Senior: Коли Peer-Link падає, комутатор чекає до `hold-timeout` секунд, перевіряючи, чи справді продовжують надходити валідні UDP 3200 keepalive від живого піра — це запобігає хибному підвищенню ролі під час коротких одночасних подій на лінку й у площині керування.'
        },
        {
          q: 'Коли виділена L3 VRF (`vrf VPC_KEEPALIVE`) краща за `vrf management` (`mgmt0`) для Peer-Keepalive?',
          a: 'B1-B2: Коли OOB-комутатор `mgmt0` є ненадійною одиничною точкою відмови, або коли `mgmt0` сильно завантажений чи зʼєднаний мостом через площину даних. Деталі Senior: Якщо `mgmt0` підключається через OOB-комутатор, який перезавантажується під час патчингу або ділить аплінки з продакшн-фабрикою, виділений L3-порт із прямим патч-кордом в ізольованій VRF усуває всі проміжні вузли й дає детерміноване розділення відмов UDP 3200.'
        }
      ]
    },
    {
      title: 'Architektura vPC Peer-Keepalive: UDP 3200, izolacja VRF, dlaczego nigdy przez Peer-Link i timery',
      designBrief:
        'Zaprojektuj pozapasmowy heartbeat vPC Peer-Keepalive na porcie UDP 3200 przez `vrf management` lub dedykowane VRF L3, analizując `interval`, `timeout`, `hold-timeout` oraz dlaczego Peer-Keepalive nigdy nie może dzielić losu awarii z Peer-Link.',
      overview:
        '**Cel i architektura:** **vPC Peer-Keepalive** to lekki pozapasmowy heartbeat L3 UDP (**UDP port 3200**) wymieniany co `1000 ms` (domyślnie) między Peer-1 i Peer-2. Przenosi **zero ruchu danych** i **zero stanu CFSoE**; jego jedynym celem jest **rozstrzyganie przyczyny awarii**: gdy Peer-Link pada, Peer-Keepalive odpowiada na jedno krytyczne pytanie — „Czy mój przełącznik partnerski uległ awarii/utracił zasilanie, czy przerwał się tylko kabel Peer-Link, podczas gdy peer nadal żyje?”. Ponieważ trafna odpowiedź na to pytanie jest jedyną barierą przed dual-active split-brain, ścieżka Peer-Keepalive musi być całkowicie fizycznie i logicznie odizolowana od Peer-Link.',
      keyConcepts: [
        {
          term: 'Zależności: pozapasmowe `vrf management` vs dedykowane L3 VRF',
          detail:
            'Opcja A (najczęstsza): skieruj `peer-keepalive` przez interfejsy `mgmt0` w `vrf management` przez pozapasmowy przełącznik zarządzania (lub bezpośredni patchcord `mgmt0`-do-`mgmt0`, gdy brak przełącznika OOB). Opcja B (najwyższa odporność, jeśli `mgmt0` dzieli nieredundantny przełącznik OOB): użyj dedykowanego fizycznego interfejsu trasowanego L3 1G/10G w odizolowanym `vrf VPC_KEEPALIVE` spiętym bezpośrednio między peerami.'
        },
        {
          term: 'Dlaczego NIGDY nie trasować Peer-Keepalive przez Peer-Link',
          detail:
            'Jeśli Peer-Keepalive przechodzi przez SVI trasowane po `vpc peer-link` (lub `default` VRF korzystające z Peer-Link), jedno przecięcie światłowodu Peer-Link zabija JEDNOCZEŚNIE i Peer-Link, i Peer-Keepalive! Żaden przełącznik nie odróżni martwego peera od przerwanego kabla, wywołując **Dual-Active Split-Brain**, w którym oba peery pozostają aktywne.'
        },
        {
          term: 'Timery: mechanika `interval`, `timeout` i `hold-timeout`',
          detail:
            'Domyślny Peer-Keepalive wysyła UDP 3200 co `1` sekundę (`interval 1000`, zakres 400–10000 ms) i uznaje peera za martwego po `5` sekundach (`timeout 5`, zakres 3–20 s). Co kluczowe, **`hold-timeout`** (domyślnie `3` sekundy, zakres 3–10 s) zaczyna odliczanie w chwili **utraty Peer-Link**: NX-OS czeka do `hold-timeout`, aby sprawdzić, czy prawidłowe pakiety Keepalive nadal docierają, zanim zdecyduje, czy traktować peera jako żywego (zawiesić Secondary), czy martwego (awansować Secondary do Primary).'
        }
      ],
      architectureDetails: [
        {
          title: 'Konfiguracja, weryfikacja i przekazywanie pakietów',
          detail:
            'Peer-Keepalive nie przenosi produkcyjnego ruchu użytkowników (wyłącznie heartbeat sterowania `UDP 3200`). Skonfiguruj `peer-keepalive destination <peer-ip> source <local-ip> vrf management` (lub `vrf VPC_PKL`) symetrycznie na obu peerach. Weryfikuj dwukierunkowe liczniki UDP 3200 i stany timerów poleceniem `show vpc peer-keepalive` — sprawdzając zarówno `Send status: Success`, jak i `Receive status: Success`.'
        },
        {
          title: 'Zachowanie przy awariach i ograniczenia platformy',
          detail:
            'Jeśli Peer-Keepalive padnie przy działającym Peer-Link, **nie następuje żadna natychmiastowa przerwa w płaszczyźnie danych** — oba przełączniki kontynuują normalne przekazywanie, Z TYM WYJĄTKIEM, że domena działa teraz „na ślepo” (uzbrojona w split-brain, gdyby potem padł Peer-Link!). Pamiętaj, że `mgmt0` na Nexus 9300 to port zarządzania 1G RJ45/SFP podpięty do linuksowego CPU płaszczyzny sterowania; silne burze broadcastowe w OOB lub filtry CoPP/zapór blokujące UDP 3200 mogą zagłodzić Peer-Keepalive.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie prowadź Peer-Keepalive przez przełącznik zarządzania OOB, który sam łączy się z powrotem z produkcyjnym fabrykiem vPC jako zależność Orphan/trunku, i nigdy nie konfiguruj `peer-keepalive` w `default` VRF, chyba że zweryfikowano deterministyczny routing przez dedykowany fizyczny interfejs L3 niezależny od Peer-Link.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przenosząc `peer-keepalive` z `vrf management` na dedykowany port L3 `vrf VPC_PKL`, sprawdź osiągalność IP (`ping <peer-ip> vrf VPC_PKL`) PRZED modyfikacją `vpc domain`; zachowaj podłączony kabel `mgmt0` i stan zapisany w `checkpoint pre-pkl-move`, aby w razie gdyby `show vpc peer-keepalive` nie zwróciło `peer is alive`, natychmiast wykonać `rollback running-config checkpoint pre-pkl-move`.'
        }
      ],
      cliTitles: [
        'Opcja A: pozapasmowy mgmt0 Peer-Keepalive i Opcja B: dedykowane VRF (Simulated evidence)',
        'Dwukierunkowa weryfikacja UDP 3200 Peer-Keepalive (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc peer-keepalive` zgłasza `vPC keep-alive status : peer is alive`, `Send status: Success`, `Receive status: Success`, `Output/Input interface` zgodne z `mgmt0` (lub `Eth1/48` w `VPC_KEEPALIVE`) oraz `UDP port: 3200`.',
      troubleshooting: [
        {
          symptom: '`show vpc peer-keepalive` zgłasza `Send status: Success`, ale `Receive status: Receive failed` lub `peer is not reachable`',
          causes: [
            'Pośredni ACL/zapora przełącznika OOB lub CoPP odrzuca przychodzący ruch `UDP 3200` na jednym z peerów.',
            'Literówka w asymetrycznych adresach `source` / `destination` IP w `vpc domain` na Peer-2 lub kabel `mgmt0` jest odłączony/nieaktywny na Peer-2.'
          ],
          resolution: [
            'Zweryfikuj `ping <peer-ip> vrf management source <local-ip>` i sprawdź `show vpc peer-keepalive` na OBU peerach.',
            'Sprawdź stan łącza `show interface mgmt0` i zezwól na dwukierunkowy `UDP 3200` między adresami keepalive peerów na każdej pośredniej zaporze OOB.'
          ]
        },
        {
          symptom: 'Peer-Keepalive okresowo zanika podczas skoków ruchu STP/kopii zapasowych na przełączniku zarządzania OOB',
          causes: [
            '`mgmt0` dzieli przeciążony przełącznik OOB 1G przenoszący duże kopie NFS/SCP lub zalew logów.',
            'Zbyt agresywnie dostrojono `interval`/`timeout` (`400ms`/`3s`) bez izolacji QoS na przełączniku OOB.'
          ],
          resolution: [
            'Przenieś `peer-keepalive` na dedykowany bezpośrednio połączony interfejs L3 (`vrf VPC_KEEPALIVE`) lub bezpośrednie połączenie `mgmt0`-do-`mgmt0`, jeśli przełącznik OOB jest zawodny.',
            'Pozostaw domyślne `interval 1000` / `timeout 5`, chyba że deterministyczne bezpośrednie łącza L3 wymagają krótszych timerów.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: projektowanie niezależnego awaryjnie Peer-Keepalive i audyt timerów',
        objectives: [
          'Zaprojektować topologię Peer-Keepalive o zerowym wspólnym losie awarii z Peer-Link',
          'Prześledzić logikę decyzji `hold-timeout` podczas jednoczesnych vs sekwencyjnych awarii'
        ],
        steps: [
          'Porównaj trzy topologie Peer-Keepalive: (1) `mgmt0` przez wspólny przełącznik OOB, (2) bezpośredni kabel `mgmt0`-do-`mgmt0` oraz (3) dedykowany `Eth1/48` w `vrf VPC_KEEPALIVE` — uszereguj je według izolacji domeny awarii.',
          'Wyjaśnij, dlaczego konfiguracja `peer-keepalive` przez SVI `Vlan10` w `default` VRF tworzy gwarantowaną pułapkę split-brain przy awarii Peer-Link.',
          'Prześledź, co dzieje się w `3-sekundowym` oknie `hold-timeout` natychmiast po utracie Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakiego protokołu i portu używa vPC Peer-Keepalive oraz czy kiedykolwiek przechodzi przez niego ruch danych użytkowników?',
          a: 'B1-B2: Używa portu UDP 3200 wyłącznie do komunikatów heartbeat — przez łącze Peer-Keepalive nigdy nie przechodzi żaden ruch danych użytkowników. Szczegóły Senior: Co `1000 ms` (domyślnie) każdy peer wysyła mały pakiet keepalive UDP 3200 (`vrf management` lub dedykowane VRF L3), aby potwierdzić, że system operacyjny zdalnej obudowy żyje. Nie przenosi on adresów MAC, ramek BPDU ani ruchu użytkowego.'
        },
        {
          q: 'Dlaczego trasowanie vPC Peer-Keepalive przez Peer-Link uznaje się za krytyczny błąd architektoniczny?',
          a: 'B1-B2: Ponieważ jedna awaria Peer-Link zabiłaby jednocześnie Peer-Link i Peer-Keepalive, wywołując dual-active split-brain. Szczegóły Senior: Peer-Keepalive istnieje wyłącznie po to, aby przy utracie Peer-Link rozstrzygnąć: „czy padł peer”, czy „padł tylko Peer-Link”. Jeśli Peer-Keepalive biegnie przez SVI lub ścieżkę trasowaną po Peer-Link, oba sygnały znikają naraz — oba przełączniki sądzą, że partner umarł, i oba pozostają aktywne.'
        },
        {
          q: 'Do czego służy `hold-timeout` pod `vpc domain` i kiedy uruchamia się jego timer?',
          a: 'B1-B2: `hold-timeout` (domyślnie 3 sekundy) wstrzymuje ocenę statusu Peer-Keepalive tuż po utracie Peer-Link, aby przełącznik nie reagował na przestarzały stan heartbeat. Szczegóły Senior: Gdy Peer-Link spada, przełącznik odczekuje do `hold-timeout` sekund, sprawdzając czy prawidłowe pakiety keepalive UDP 3200 rzeczywiście nadal napływają od żywego peera — zapobiegając fałszywemu awansowaniu podczas przejściowych jednoczesnych zdarzeń łącza i płaszczyzny sterowania.'
        },
        {
          q: 'Kiedy dedykowane VRF L3 (`vrf VPC_KEEPALIVE`) jest lepsze niż `vrf management` (`mgmt0`) dla Peer-Keepalive?',
          a: 'B1-B2: Gdy przełącznik pozapasmowy `mgmt0` stanowi zawodny pojedynczy punkt awarii albo gdy `mgmt0` jest mocno przeciążony lub zmostkowany przez płaszczyznę danych. Szczegóły Senior: Jeśli `mgmt0` łączy się przez przełącznik OOB restartowany podczas łatania lub współdzielący uplinki z produkcyjnym fabrykiem, dedykowany bezpośrednio okablowany port L3 w odizolowanym VRF usuwa wszystkie skoki pośrednie i zapewnia deterministyczną separację losu UDP 3200.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. nx5d2a-vpc-member-ports
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-member-ports',
    {
      title: 'Порти-учасники vPC та семантика Port-Channel: `vpc <id>`, синхронізація LACP і локальна перевага пересилання',
      designBrief:
        'Опануйте побудову Port-Channel учасника vPC: узгодження `vpc <id>`, синхронізацію LACP `system-priority`/`system-mac`, `lacp min-links`/`max-bundle` та апаратне пересилання з локальною перевагою на Nexus.',
      overview:
        '**Призначення та архітектура:** **Port-Channel учасник vPC** — це будь-який dual-homed L2 trunk або access Port-Channel, привʼязаний до домену vPC командою `vpc <id>` (`1–4096`) на обох пірах Nexus. Після привʼязки NX-OS синхронізує ідентичність LACP Actor цього Port-Channel (`system-priority` і `vPC system-mac`), перевіряє інтерфейсну узгодженість Type-1 між обома комутаторами та застосовує **апаратне пересилання з локальною перевагою (local-preference hardware forwarding)** — гарантуючи, що трафік, який надійшов на Peer-1, виходить через локальний vPC або висхідні порти Peer-1 напряму без транзиту через Peer-Link, доки локальне плече Peer-1 не відмовить.',
      keyConcepts: [
        {
          term: 'Залежності: привʼязка `vpc <id>` та паритет Port-Channel',
          detail:
            'Обидва Peer-1 і Peer-2 повинні призначити абсолютно однаковий `vpc <id>` під `interface port-channel<N>`. Хоча NX-OS технічно зіставляє за `<id>`, а не за `<N>`, збіг `Po21` + `vpc 21` на обох пірах є стандартом операційної гігієни. Фізичні порти-учасники повинні мати однакові швидкість, дуплекс, MTU, дозволені транкові/access VLAN та `channel-group <N> mode active`.'
        },
        {
          term: 'Синхронізація LACP System-Priority/ID та `lacp suspend-individual`',
          detail:
            'В NX-OS параметр `lacp suspend-individual` увімкнений за замовчуванням на LACP Port-Channel: якщо партнер (наприклад, сервер під час завантаження PXE до старту драйвера LACP в ОС!) не надсилає LACP PDU, порт Nexus переходить у стан `(I)` individual/suspended замість того, щоб створювати петлю чи автономний міст. Для хостів із PXE-завантаженням обережно налаштовуйте `no lacp suspend-individual` (або `lacp graceful-convergence`) лише після перевірки безпеки від петель.'
        },
        {
          term: 'Пересилання пакетів: правило локальної переваги (Local Preference)',
          detail:
            'В апаратурі Nexus, коли Peer-1 приймає кадр, призначений для MAC-адреси, вивченої на `Po21` (що існує локально на Peer-1 І віддалено на Peer-2), Peer-1 **завжди надає перевагу своєму локальному лінку `Po21`**. Він ніколи не відправляє кадр через Peer-Link на Peer-2, доки не впадуть усі локальні лінки `Po21` на Peer-1.'
        }
      ],
      architectureDetails: [
        {
          title: 'Найкращі практики конфігурації та перевірки',
          detail:
            'Застосовуйте всі атрибути L2 (trunk/access, дозволені VLAN, MTU, `spanning-tree port type edge trunk`, `vpc <id>`) на `interface port-channel<N>` і дозвольте NX-OS поширити сумісну конфігурацію на фізичні Ethernet-інтерфейси (уникаючи ключового слова `force`, якщо налаштування не ідентичні). Перевіряйте через `show vpc <id>`, `show port-channel summary` і `show lacp neighbor`.'
        },
        {
          title: 'Поведінка при відмовах, відновлення та обмеження платформи',
          detail:
            'Якщо Peer-1 втрачає всі локальні учасники `Po21`, поки `Po21` на Peer-2 залишається UP, Peer-1 сповіщає Peer-2 через CFSoE (стан `local vPC down`) і починає пересилати кадри для `Po21` через Peer-Link на Peer-2, де NX-OS тимчасово знімає скидання за правилом запобігання петлям vPC для `Po21`. Враховуйте ліміти масштабування платформи: Nexus 9300 NX-OS накладає обмеження на кількість Port-Channel/vPC на комутатор (звіртеся з scalability guide вашого релізу щодо макс. vPC і макс. учасників у Port-Channel, зазвичай 32/16 активних залежно від SKU/релізу).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не налаштовуйте `no lacp suspend-individual` на dual-homed vPC до комутатора або багатопортового моста — якщо LACP не домовиться, обидва порти можуть перейти в автономне пересилання та викликати короткочасні проблеми комутації до стабілізації STP. Залишайте `no lacp suspend-individual` суворо для перевірених однохостових серверів із PXE-завантаженням, чиї NIC коректно перемикаються.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: при створенні нового Port-Channel `vpc <id>` тримайте фізичні інтерфейси в стані `shutdown` на обох комутаторах, поки `show vpc consistency-parameters interface port-channel <N>` не покаже нуль розбіжностей, потім увімкніть (`no shut`) спершу Peer-1, а потім Peer-2. Якщо LACP не збирається чисто, виконайте `shutdown` порту-учасника на Peer-2 для миттєвого відкату до роботи через одне плече.'
        }
      ],
      cliTitles: [
        'Стандартний dual-homed серверний транковий Port-Channel учасник vPC (Simulated evidence)',
        'Перевірка стану учасника vPC, LACP та локальної переваги (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc 25` повідомляє `Port status : up` і `Consistency status : success`, `show port-channel summary` показує `Po25(SU)` з `Eth1/15(P)`, а `show lacp neighbor` відображає ідентичний Partner System ID на обох Peer-1 і Peer-2.',
      troubleshooting: [
        {
          symptom: 'Хост ESXi / Linux не може завантажитися через PXE поверх dual-homed vPC Port-Channel, хоча працює нормально після старту ОС',
          causes: [
            'Прошивка PXE BIOS не запускає LACP (`802.3ad`), тому стандартний для NX-OS `lacp suspend-individual` переводить `Eth1/15` у призупинений стан `(s)`/`(I)` до завантаження драйвера тімінгу NIC в ОС.',
            'Пакети DHCP/TFTP PXE ніколи не доходять до комутатора.'
          ],
          resolution: [
            'Лише на перевірених портах одиночних серверів (`spanning-tree port type edge trunk` + `bpduguard enable`) налаштуйте `no lacp suspend-individual` під `interface port-channel25` на обох пірах.',
            'Перевірте, що сервер плавно переходить у згрупований стан LACP `(P)` після завантаження ОС, і ніколи не застосовуйте `no lacp suspend-individual` до нижчестоящих комутаторів.'
          ]
        },
        {
          symptom: 'LACP Port-Channel `Po25` блимає або відхиляє інтерфейс-учасник із помилкою `incompatible parameters`',
          causes: [
            'На фізичному Ethernet-інтерфейсі `mtu`, `speed` або `switchport trunk allowed vlan` відрізняються від `interface port-channel25`.',
            'Відсутня `feature lacp` або невідповідний режим `channel-group` (`on` проти `active`).'
          ],
          resolution: [
            'Перевірте `show port-channel compatibility-parameters` і вирівняйте атрибути Ethernet-інтерфейсу з `port-channel25` до повної ідентичності.',
            'Застосуйте `channel-group 25 mode active` з обох боків і підтвердіть, що `feature lacp` увімкнено на обох пірах Nexus.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: узгодженість портів-учасників, PXE `suspend-individual` та локальне пересилання',
        objectives: [
          'Побудувати безпомилковий Port-Channel учасник `vpc <id>`',
          'Пояснити призупинення при PXE-завантаженні та поведінку пересилання з локальною перевагою'
        ],
        steps: [
          'Напишіть ідентичну конфігурацію Peer-1 і Peer-2 для `Po25` (`vpc 25`) із native VLAN 99 і тегованими VLAN 110,120 та MTU 9216.',
          'Спрогнозуйте, що виведе `show port-channel summary` під час завантаження PXE BIOS зі стандартними налаштуваннями NX-OS проти `no lacp suspend-individual`.',
          'Простежте шлях кадру від SVI на Peer-1 до VM на `Po25`, коли обидва плеча UP проти ситуації, коли `Eth1/15` на Peer-1 вимкнено (`shut`).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому щойно підключений dual-homed сервер у vPC іноді не може завантажитися через мережу PXE, хоча чудово працює після завантаження Linux/ESXi?',
          a: 'B1-B2: Бо NX-OS за замовчуванням призупиняє порти LACP (`lacp suspend-individual`), коли NIC сервера не надсилає пакети LACP під час завантаження PXE BIOS. Деталі Senior: Доки не завантажиться драйвер тімінгу/бондингу ОС, PXE BIOS шле звичайні нетеговані кадри без LACP PDU. NX-OS не бачить партнера LACP і переводить порт у призупинений стан. Налаштування `no lacp suspend-individual` на серверних vPC (ніколи між комутаторами!) дозволяє одному порту пропускати PXE-трафік до узгодження LACP.'
        },
        {
          q: 'Коли Peer-1 отримує пакет для dual-homed сервера, підключеного через `vpc 25` на обох пірах, як Peer-1 обирає, який комутатор передасть пакет?',
          a: 'B1-B2: Peer-1 завжди віддає перевагу власному локальному лінку `vpc 25`, щоб пакет не витрачав смугу Peer-Link. Деталі Senior: Апаратура Nexus реалізує пересилання з локальною перевагою vPC: доки на Peer-1 є хоча б один локальний лінк `Po25` у стані UP, Peer-1 пересилає напряму через `Po25`. Він відправляє трафік через Peer-Link на Peer-2 лише тоді, коли на Peer-1 не залишилося жодного активного локального учасника `Po25`.'
        },
        {
          q: 'Чи повинні локальні номери інтерфейсів `port-channel` (`Po25`) збігатися на Peer-1 і Peer-2, щоб vPC працював?',
          a: 'B1-B2: Ні — повинен збігатися номер `vpc <id>`, тоді як локальні номери `port-channel` можуть відрізнятися, хоча робити їх однаковими є найкращою практикою. Деталі Senior: NX-OS ідентифікує логічну звʼязку vPC через Peer-Link суворо за `vpc <id>`. Різні локальні номери `port-channel` створюють зайве когнітивне навантаження під час аварій і ламають стандартизовану автоматизацію NDFC/Ansible.'
        },
        {
          q: 'Чому параметри VLAN, MTU та STP інтерфейсу завжди слід застосовувати до `interface port-channel<N>`, а не до окремих фізичних портів-учасників?',
          a: 'B1-B2: Бо учасники Port-Channel повинні мати абсолютно однакові робочі параметри, інакше NX-OS відмовиться збирати їх у агрегат. Деталі Senior: Застосування атрибутів на інтерфейсі Port-Channel автоматично спускає узгоджені налаштування на згруповані фізичні порти, запобігаючи помилкам часткового допуску учасників (`Eth1/15(I)` або `down`) через дрейф MTU чи списку дозволених VLAN на окремому порту.'
        }
      ]
    },
    {
      title: 'Porty członkowskie vPC i semantyka Port-Channel: `vpc <id>`, synchronizacja LACP oraz lokalna preferencja przekazywania',
      designBrief:
        'Opanuj budowę Port-Channel członkowskiego vPC: dopasowanie `vpc <id>`, synchronizację LACP `system-priority`/`system-mac`, `lacp min-links`/`max-bundle` oraz sprzętowe przekazywanie z lokalną preferencją na Nexusie.',
      overview:
        '**Cel i architektura:** **Port-Channel członkowski vPC** to dowolny dual-homed trunk L2 lub Port-Channel access przypisany do domeny vPC poleceniem `vpc <id>` (`1–4096`) na obu peerach Nexus. Po przypisaniu NX-OS synchronizuje tożsamość LACP Actor danego Port-Channel (`system-priority` i `vPC system-mac`), weryfikuje spójność interfejsową Type-1 między oboma przełącznikami oraz stosuje **sprzętowe przekazywanie z lokalną preferencją (local-preference hardware forwarding)** — zapewniając, że ruch trafiający na Peer-1 wychodzi bezpośrednio lokalnym vPC lub portami nadrzędnymi Peer-1 bez przechodzenia przez Peer-Link, chyba że padnie lokalna noga Peer-1.',
      keyConcepts: [
        {
          term: 'Zależności: powiązanie `vpc <id>` i zgodność Port-Channel',
          detail:
            'Zarówno Peer-1, jak i Peer-2 muszą przypisać dokładnie ten sam `vpc <id>` pod `interface port-channel<N>`. Choć NX-OS technicznie dopasowuje po `<id>`, a nie po `<N>`, zgodność `Po21` + `vpc 21` na obu peerach jest standardem higieny operacyjnej. Fizyczne porty członkowskie muszą mieć identyczną prędkość, dupleks, MTU, VLAN-y trunk/access oraz `channel-group <N> mode active`.'
        },
        {
          term: 'Synchronizacja LACP System-Priority/ID i `lacp suspend-individual`',
          detail:
            'W NX-OS `lacp suspend-individual` jest domyślnie włączone na Port-Channelach LACP: jeśli urządzenie partnerskie (np. serwer podczas startu PXE przed załadowaniem sterownika LACP w OS!) nie wysyła LACP PDU, port Nexusa przechodzi w stan `(I)` individual/suspended zamiast tworzyć pętlę lub samodzielnie mostkować. Dla hostów startujących z PXE konfiguruj `no lacp suspend-individual` (lub `lacp graceful-convergence`) ostrożnie, dopiero po zweryfikowaniu bezpieczeństwa pętli.'
        },
        {
          term: 'Przekazywanie pakietów: reguła lokalnej preferencji (Local Preference)',
          detail:
            'W sprzęcie Nexus, gdy Peer-1 odbierze ramkę kierowaną do adresu MAC nauczonego na `Po21` (który istnieje lokalnie na Peer-1 ORAZ zdalnie na Peer-2), Peer-1 **zawsze preferuje swoje lokalne łącze `Po21`**. Nigdy nie wysyła ramki przez Peer-Link do Peer-2, dopóki nie spadną wszystkie lokalne łącza `Po21` na Peer-1.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dobre praktyki konfiguracji i weryfikacji',
          detail:
            'Stosuj wszystkie atrybuty L2 (trunk/access, dozwolone VLAN-y, MTU, `spanning-tree port type edge trunk`, `vpc <id>`) na `interface port-channel<N>`, pozwalając NX-OS propagować zgodną konfigurację na fizyczne interfejsy Ethernet (unikając słowa kluczowego `force`, jeśli nie są zgodne). Weryfikuj przez `show vpc <id>`, `show port-channel summary` i `show lacp neighbor`.'
        },
        {
          title: 'Zachowanie przy awariach, odzyskiwanie i ograniczenia platformy',
          detail:
            'Jeśli Peer-1 straci wszystkich lokalnych członków `Po21`, podczas gdy `Po21` na Peer-2 jest UP, Peer-1 powiadamia Peer-2 przez CFSoE (stan `local vPC down`) i zaczyna przekazywać ramki dla `Po21` przez Peer-Link do Peer-2, gdzie NX-OS tymczasowo znosi odrzucanie reguły zapobiegania pętlom vPC dla `Po21`. Pamiętaj o limitach skali platformy: Nexus 9300 NX-OS nakłada limity Port-Channel/vPC na przełącznik (sprawdź scalability guide wydania dla maks. liczby vPC i maks. członków w Port-Channel, zwykle 32/16 aktywnych zależnie od modelu/wydania).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie konfiguruj `no lacp suspend-individual` na dual-homed vPC skierowanym do przełącznika lub wieloportowego mostu — jeśli LACP nie wynegocjuje wiązki, oba porty mogą wejść w samodzielne przekazywanie i wywołać przejściowe problemy mostkowania przed ustabilizowaniem STP. Zastrzeż `no lacp suspend-individual` wyłącznie dla zweryfikowanych pojedynczych serwerów PXE, których karty NIC wycofują się bezpiecznie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: podczas tworzenia nowego Port-Channel `vpc <id>` utrzymuj fizyczne interfejsy w stanie `shutdown` na obu przełącznikach, dopóki `show vpc consistency-parameters interface port-channel <N>` nie wykaże zera niezgodności, a następnie odblokuj najpierw Peer-1, a potem Peer-2. Jeśli LACP nie zestawia wiązki czysto, wyłącz (`shutdown`) port członkowski na Peer-2, aby natychmiast wrócić do pracy na jednej nodze.'
        }
      ],
      cliTitles: [
        'Standardowy dual-homed serwerowy trunk Port-Channel członkowski vPC (Simulated evidence)',
        'Inspekcja stanu członka vPC, LACP i statusu lokalnej preferencji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc 25` zgłasza `Port status : up` i `Consistency status : success`, `show port-channel summary` pokazuje `Po25(SU)` z `Eth1/15(P)`, a `show lacp neighbor` wyświetla identyczny Partner System ID na obu Peer-1 i Peer-2.',
      troubleshooting: [
        {
          symptom: 'Host ESXi / Linux nie może uruchomić się przez PXE po dual-homed vPC Port-Channel, ale działa poprawnie po załadowaniu OS',
          causes: [
            'Firmware PXE BIOS nie uruchamia LACP (`802.3ad`), więc domyślne w NX-OS `lacp suspend-individual` wprowadza `Eth1/15` w stan zawieszony `(s)`/`(I)` przed startem sterownika NIC bonding w OS.',
            'Pakiety DHCP/TFTP PXE nigdy nie docierają do przełącznika.'
          ],
          resolution: [
            'Wyłącznie na zweryfikowanych portach pojedynczych serwerów (`spanning-tree port type edge trunk` + `bpduguard enable`) skonfiguruj `no lacp suspend-individual` pod `interface port-channel25` na obu peerach.',
            'Sprawdź, czy serwer płynnie przechodzi w stan złączony LACP `(P)` po starcie OS, i nigdy nie stosuj `no lacp suspend-individual` do podrzędnych przełączników.'
          ]
        },
        {
          symptom: 'LACP Port-Channel `Po25` przerywa lub odrzuca interfejs członkowski komunikatem `incompatible parameters`',
          causes: [
            'Parametry `mtu`, `speed` lub `switchport trunk allowed vlan` na fizycznym interfejsie Ethernet różnią się od `interface port-channel25`.',
            'Brak `feature lacp` lub niezgodny tryb `channel-group` (`on` vs `active`).'
          ],
          resolution: [
            'Sprawdź `show port-channel compatibility-parameters` i wyrównaj atrybuty interfejsu Ethernet do pełnej zgodności z `port-channel25`.',
            'Ustaw `channel-group 25 mode active` po obu stronach i potwierdź, że `feature lacp` jest włączone na obu peerach Nexus.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: spójność portów członkowskich, PXE `suspend-individual` i przekazywanie lokalne',
        objectives: [
          'Zbudować bezbłędny Port-Channel członkowski `vpc <id>`',
          'Wyjaśnić zawieszanie przy rozruchu PXE oraz przekazywanie z lokalną preferencją'
        ],
        steps: [
          'Zapisz identyczną konfigurację Peer-1 i Peer-2 dla `Po25` (`vpc 25`) przenoszącego natywny VLAN 99 oraz tagowane VLAN 110,120 przy MTU 9216.',
          'Przewidź, co wyświetli `show port-channel summary` podczas rozruchu PXE BIOS przy domyślnych ustawieniach NX-OS vs `no lacp suspend-individual`.',
          'Prześledź drogę ramki z SVI na Peer-1 do VM na `Po25`, gdy obie nogi są UP vs gdy `Eth1/15` na Peer-1 jest wyłączone (`shut`).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego nowo podłączony dual-homed serwer w vPC czasem nie startuje z sieci PXE, choć po załadowaniu Linuxa/ESXi działa bez zarzutu?',
          a: 'B1-B2: Ponieważ NX-OS domyślnie zawiesza porty LACP (`lacp suspend-individual`), gdy karta NIC serwera nie wysyła pakietów LACP podczas rozruchu PXE BIOS. Szczegóły Senior: Dopóki nie załaduje się sterownik teamingu/bondingu systemu operacyjnego, PXE BIOS wysyła zwykłe nietagowane ramki bez LACP PDU. NX-OS nie widzi partnera LACP i ustawia port w stan zawieszony. Konfiguracja `no lacp suspend-individual` na serwerowych vPC (nigdy między przełącznikami!) pozwala jednemu portowi przesyłać ruch PXE do czasu negocjacji LACP.'
        },
        {
          q: 'Gdy Peer-1 odbiera pakiet przeznaczony do dual-homed serwera podłączonego przez `vpc 25` na obu peerach, jak Peer-1 wybiera, który przełącznik nada pakiet?',
          a: 'B1-B2: Peer-1 zawsze preferuje własne lokalne łącze `vpc 25`, aby pakiet nie marnował pasma Peer-Link. Szczegóły Senior: Sprzęt Nexus realizuje przekazywanie z lokalną preferencją vPC: dopóki na Peer-1 działa choć jedno lokalne łącze `Po25` w stanie UP, Peer-1 przekazuje ruch bezpośrednio przez `Po25`. Wysyła go przez Peer-Link do Peer-2 dopiero wtedy, gdy Peer-1 nie ma już żadnego aktywnego lokalnego członka `Po25`.'
        },
        {
          q: 'Czy lokalne numery interfejsów `port-channel` (`Po25`) muszą być identyczne na Peer-1 i Peer-2, aby vPC zadziałał?',
          a: 'B1-B2: Nie — musi się zgadzać numer `vpc <id>`, natomiast lokalne numery `port-channel` mogą się różnić, choć trzymanie identycznych jest najlepszą praktyką. Szczegóły Senior: NX-OS identyfikuje logiczną wiązkę vPC przez Peer-Link wyłącznie po `vpc <id>`. Różne lokalne numery `port-channel` tworzą zbędne obciążenie poznawcze podczas awarii i psują ustandaryzowaną automatyzację NDFC/Ansible.'
        },
        {
          q: 'Dlaczego ustawienia VLAN, MTU i STP interfejsu należy zawsze stosować na `interface port-channel<N>`, a nie na pojedynczych portach członkowskich?',
          a: 'B1-B2: Ponieważ członkowie Port-Channel muszą mieć identyczne parametry operacyjne, inaczej NX-OS odmówi dołączenia ich do wiązki. Szczegóły Senior: Konfigurowanie atrybutów na interfejsie Port-Channel automatycznie propaguje spójne ustawienia w dół do połączonych portów fizycznych, zapobiegając błędom częściowego dopuszczenia (`Eth1/15(I)` lub `down`) wywołanym przez dryf MTU lub listy dozwolonych VLAN na porcie.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. nx5d2a-vpc-orphan-ports
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-orphan-ports',
    {
      title: 'Orphan Port і `vpc orphan-port suspend`: однопідключені кінцеві точки та радіус відмови Peer-Link',
      designBrief:
        'Проаналізуйте однопідключені Orphan Port у домені vPC, простеживши, чому відмова Peer-Link утворює «чорну діру» для зворотного трафіку Orphan на пірі Secondary, якщо `vpc orphan-port suspend` не запустить перемикання active/standby NIC або L3.',
      overview:
        '**Призначення та архітектура:** **Orphan Port** — це будь-який не-vPC інтерфейс (однопідключений сервер, пара NIC active/backup, застарілий контролер СЗД або автономний маршрутизатор), підключений лише до **одного** комутатора vPC і належний до VLAN, що проходить через vPC Peer-Link. За нормальної роботи трафік Orphan вільно перетинає Peer-Link, звертаючись до dual-homed хостів або SVI протилежного піра. Проте коли **Peer-Link падає** (при живому Peer-Keepalive), Operational Secondary призупиняє свої dual-homed vPC-порти та SVI (окрім `dual-active exclude`), але **за замовчуванням залишає фізичні Orphan Port у стані UP** — створюючи тиху **«чорну діру»**, коли однопідключений хост продовжує передавати пакети в ізольований комутатор Secondary, чиї висхідні vPC та Peer-Link мертві.',
      keyConcepts: [
        {
          term: 'Залежності: визначення Orphan Device проти Orphan Port',
          detail:
            'У термінології Cisco порт класифікується як **Orphan Port**, коли він НЕ є частиною Port-Channel `vpc <id>` І переносить хоча б один vPC VLAN (VLAN, дозволений на `vpc peer-link`). Порт, що переносить лише локальні не-vPC VLAN, не зачіпається призупиненням vPC, хоча моніторинг `show vpc orphan-ports` критично важливий у спільних стійках.'
        },
        {
          term: 'Поведінка при відмовах без `vpc orphan-port suspend` і з ним',
          detail:
            'Без `vpc orphan-port suspend`, якщо Peer-Link падає на Secondary, Secondary вимикає свої vPC-аплінки/даунлінки та SVI, але залишає `Eth1/20` (підключений до фаєрвола або active/standby хоста) фізично UP! Хост бачить лінк UP і продовжує слати пакети в мертвий острів. Із налаштованим `vpc orphan-port suspend` на `Eth1/20` Secondary миттєво переводить `Eth1/20` у стан `susp` / link down при втраті Peer-Link — змушуючи драйвер active/standby NIC хоста чи кластер HA фаєрвола переключитися на здоровий лінк на Primary!'
        },
        {
          term: 'Пересилання пакетів та операційні ризики',
          detail:
            'Orphan Port створюють значне завантаження Peer-Link у штатному режимі щоразу, коли трафік East-West іде між Orphan на Peer-2 та SVI/шлюзом або vPC-хостом на Peer-1. Крім того, відсутність `vpc orphan-port suspend` на однопідключеному HA-фаєрволі чи вузлі iSCSI-сховища призводить до асиметричної втрати трафіку під час обслуговування Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дисципліна конфігурації та верифікації',
          detail:
            'Виявляйте всі однопідключені порти, що несуть vPC VLAN, командою `show vpc orphan-ports`. На однопідключених портах, які належать до тімінгів active/standby NIC або пар HA-фаєрволів/СЗД, рознесених по обох пірах Nexus, застосовуйте `vpc orphan-port suspend` під фізичним Ethernet-інтерфейсом (або не-vPC Port-Channel) і перевіряйте готовність до призупинення.'
        },
        {
          title: 'Відновлення та обмеження платформи',
          detail:
            'Коли Peer-Link відновлюється й сусідство CFSoE встановлюється знову, NX-OS автоматично знімає призупинення з портів, покладених через `vpc orphan-port suspend` (із урахуванням таймерів `delay restore`, якщо налаштовані). Зважайте: якщо сервер має ЛИШЕ ОДИН кабель загалом (жодної другої NIC до Peer-1), `vpc orphan-port suspend` не створює резервного шляху — він лише запобігає «чорній дірі», якщо сервер входить до HA-кластера; однокабельні не-HA хости втрачають звʼязок при ізоляції свого комутатора чи Peer-Link.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не вмикайте `vpc orphan-port suspend` наосліп на однокабельному нерезервованому сервері керування чи консольному пристрої, підключеному ЛИШЕ до Secondary, якщо цей сервер не має альтернативної NIC на Primary — це навмисно покладе його лінк під час збою Peer-Link навіть для локального VLAN-трафіку на тому комутаторі. Спершу проведіть аудит HA-топології по кожному порту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед застосуванням `vpc orphan-port suspend` на живому Orphan Port перевірте, що резервна NIC хоста на Peer-1 піднята в тих самих VLAN через `show mac address-table` / статус тімінгу хоста. Якщо виникає несподіваний флап лінка чи конфлікт тімінгу, негайно приберіть `no vpc orphan-port suspend` на цьому окремому інтерфейсі — нульовий вплив на Peer-Link.'
        }
      ],
      cliTitles: [
        'Аудит Orphan Port та конфігурація `vpc orphan-port suspend` (Simulated evidence)',
        'Перевірка статусу призупинення Orphan Port під час події на Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc orphan-ports` перелічує кожен не-vPC порт, що поділяє vPC VLAN; після застосування `vpc orphan-port suspend` на `Eth1/20` змодельована відмова Peer-Link на Operational Secondary призупиняє `Eth1/20` разом із портами vPC, тож підключений active/standby хост миттєво перемикається на Operational Primary.',
      troubleshooting: [
        {
          symptom: 'Контролер СЗД active/standby HA, підключений до Peer-2, продовжує слати трафік у «чорну діру» при падінні Peer-Link',
          causes: [
            '`Eth1/20` на Peer-2 є Orphan Port без команди `vpc orphan-port suspend`.',
            'Фізичний лінк залишається UP на Peer-2, хоча Peer-2 призупинив свої висхідні vPC та Peer-Link, тож контролер СЗД не перемикається на резервну NIC на Peer-1.'
          ],
          resolution: [
            'Переконайтеся, що резервна NIC на Peer-1 справна та скоммутована в ідентичні VLAN.',
            'Налаштуйте `vpc orphan-port suspend` на обох Orphan-інтерфейсах Peer-1 і Peer-2, що дивляться на active/standby HA-пари (`show vpc orphan-ports`).'
          ]
        },
        {
          symptom: 'Несподіваний збій однопідключеного сервера під час тесту обслуговування Peer-Link, попри те що сервер не мав конфігурації vPC',
          causes: [
            'Сервер був увімкнений лише в Secondary (Orphan Port) у vPC VLAN; коли Peer-Link впав, Secondary призупинив свої SVI та висхідні vPC, ізолювавши Orphan-сервер.',
            'Навіть без `orphan-port suspend` Orphan на Secondary не може дістатися до dual-homed шлюзів чи хостів за Primary, коли Peer-Link не працює.'
          ],
          resolution: [
            'Підключайте критичні сервери через dual-homed LACP `vpc <id>` на обидва піри замість однопідключеної схеми.',
            'Для неминучих одно-NIC пристроїв враховуйте радіус ізоляції Peer-Link на Secondary або підключайте резервовані пари до обох пірів із `vpc orphan-port suspend`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: трасування «чорної діри» Orphan Port і перемикання `orphan-port suspend`',
        objectives: [
          'Розрізняти Orphan Port і порти-учасники vPC за допомогою `show vpc orphan-ports`',
          'Перевірити поведінку перемикання при втраті Peer-Link на Secondary із `vpc orphan-port suspend` та без нього'
        ],
        steps: [
          'Накресліть пару vPC із сервером active/backup (`NIC-0` активна на Peer-2 `Eth1/20`, `NIC-1` резервна на Peer-1 `Eth1/20`) у VLAN 100.',
          'Простежте доставку пакета від `10.100.0.10` (`NIC-0`) до dual-homed сервера БД (`vpc 21`) при падінні Peer-Link БЕЗ `vpc orphan-port suspend`.',
          'Додайте `vpc orphan-port suspend` на `Eth1/20` обох пірів Nexus і простежте точний перехід стану фізичного лінка та послідовність перемикання NIC.'
        ]
      },
      interviewQA: [
        {
          q: 'Що визначає поняття «Orphan Port» у топології Cisco vPC?',
          a: 'B1-B2: Будь-який однопідключений порт (не в складі vPC), який переносить хоча б один VLAN, що простягається через vPC Peer-Link. Деталі Senior: Orphan Port може бути одиночним Ethernet access/trunk портом або навіть одношасійним Port-Channel, підключеним лише до одного комутатора Nexus. Оскільки його VLAN проходить через Peer-Link, його звʼязність із dual-homed хостами або протилежним комутатором прямо залежить від неперервності Peer-Link.'
        },
        {
          q: 'Навіщо існує `vpc orphan-port suspend` і яку проблему він вирішує при відмові Peer-Link?',
          a: 'B1-B2: Він вимикає Orphan Port на комутаторі Secondary під час падіння Peer-Link, щоб active/standby сервери або HA-фаєрволи зафіксували link-down і переключилися на Primary. Деталі Senior: Без `vpc orphan-port suspend` Secondary призупиняє всі свої vPC-порти та SVI після втрати Peer-Link, але залишає фізичні Orphan Port у стані link-UP. Active/standby NIC або HA-кластер на Secondary продовжує передавати в ізольований комутатор замість перемикання на здорове плече на Operational Primary.'
        },
        {
          q: 'Чи варто ставити `vpc orphan-port suspend` на порт, до якого підключений пристрій із ЛИШЕ ОДНИМ фізичним кабелем у всій стійці?',
          a: 'B1-B2: Лише якщо ви навмисно хочете примусово покласти його лінк при втраті Peer-Link — інакше йому все одно нікуди перемикатися. Деталі Senior: Для однокабельного не-HA пристрою на Secondary втрата Peer-Link уже ізолює його від висхідних vPC і шлюзів; `vpc orphan-port suspend` розроблений спеціально для пристроїв із резервним зʼєднанням на пірі (active/backup NIC, HA-фаєрволи, двоконтролерні СЗД).'
        },
        {
          q: 'Як швидко провести аудит кожного однопідключеного порту на комутаторі Nexus, що переносить vPC VLAN?',
          a: 'B1-B2: Виконайте `show vpc orphan-ports` на обох Peer-1 і Peer-2. Деталі Senior: `show vpc orphan-ports` перелічує кожен VLAN і кожен не-vPC порт, що переносить цей VLAN, дозволяючи інженерам перед оновленнями або обслуговуванням Peer-Link перевірити, які однопідключені хости постраждають при перезавантаженні комутатора чи втраті звʼязку по Peer-Link.'
        }
      ]
    },
    {
      title: 'Orphan Port i `vpc orphan-port suspend`: pojedynczo podłączone punkty końcowe i promień rażenia Peer-Link',
      designBrief:
        'Przeanalizuj pojedynczo podłączone porty Orphan Port w domenie vPC, śledząc, dlaczego awaria Peer-Link kieruje ruch powrotny Orphan w czarną dziurę na peerze Secondary, chyba że `vpc orphan-port suspend` wymusi przełączenie karty active/standby lub warstwy L3.',
      overview:
        '**Cel i architektura:** **Orphan Port** to dowolny interfejs niebędący vPC (pojedynczo podłączony serwer, para kart NIC active/backup, starszy kontroler macierzy dyskowej lub samodzielny router) podłączony wyłącznie do **jednego** przełącznika vPC i należący do sieci VLAN rozciągniętej przez vPC Peer-Link. Podczas normalnej pracy ruch Orphan swobodnie przechodzi przez Peer-Link do hostów dual-homed lub SVI przeciwnego peera. Gdy jednak **Peer-Link ulegnie awarii** (przy sprawnym Peer-Keepalive), Operational Secondary zawiesza swoje porty dual-homed vPC i SVI (poza `dual-active exclude`), lecz **domyślnie pozostawia fizyczne porty Orphan Port w stanie UP** — tworząc cichą **czarną dziurę**, gdzie pojedynczo podłączony host dalej nadaje do odizolowanego przełącznika Secondary, którego nadrzędne vPC i Peer-Link są martwe.',
      keyConcepts: [
        {
          term: 'Zależności: definicja Orphan Device vs Orphan Port',
          detail:
            'W terminologii Cisco port klasyfikuje się jako **Orphan Port**, gdy NIE należy do Port-Channel `vpc <id>` ORAZ przenosi co najmniej jeden vPC VLAN (VLAN dozwolony na `vpc peer-link`). Port obsługujący wyłącznie lokalne sieci VLAN bez vPC nie podlega zawieszeniu vPC, choć monitorowanie `show vpc orphan-ports` ma kluczowe znaczenie we współdzielonych szafach.'
        },
        {
          term: 'Zachowanie przy awariach bez `vpc orphan-port suspend` i z nim',
          detail:
            'Bez `vpc orphan-port suspend`, gdy Peer-Link padnie na Secondary, Secondary wyłącza swoje uplinki/downlinki vPC i SVI, ale pozostawia `Eth1/20` (podpięty do zapory lub hosta active/standby) fizycznie UP! Host widzi aktywny link i wysyła pakiety na martwą wyspę. Z `vpc orphan-port suspend` na `Eth1/20` Secondary natychmiast wymusza przejście `Eth1/20` w stan `susp` / link down po utracie Peer-Link — zmuszając sterownik active/standby NIC hosta lub klaster HA zapory do przełączenia na zdrowe łącze na Primary!'
        },
        {
          term: 'Przekazywanie pakietów i ryzyka operacyjne',
          detail:
            'Porty Orphan Port generują duże zużycie pasma Peer-Link podczas normalnej pracy zawsze wtedy, gdy ruch East-West płynie między Orphan na Peer-2 a SVI/bramą lub hostem vPC na Peer-1. Ponadto pominięcie `vpc orphan-port suspend` na pojedynczo podłączonej zaporze HA lub węźle pamięci iSCSI powoduje asymetryczną utratę ruchu w czasie prac na Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dyscyplina konfiguracji i weryfikacji',
          detail:
            'Zidentyfikuj wszystkie pojedynczo podłączone porty przenoszące sieci vPC VLAN poleceniem `show vpc orphan-ports`. Na pojedynczo podłączonych portach należących do zespołów active/standby NIC lub par HA zapór/macierzy rozpiętych między oboma peerami Nexus zastosuj `vpc orphan-port suspend` pod fizycznym interfejsem Ethernet (lub Port-Channel bez vPC) i zweryfikuj gotowość do zawieszenia.'
        },
        {
          title: 'Odzyskiwanie i ograniczenia platformy',
          detail:
            'Gdy Peer-Link wróci do pracy i sąsiedztwo CFSoE zostanie odbudowane, NX-OS automatycznie odwiesza porty wyłączone przez `vpc orphan-port suspend` (z poszanowaniem timerów `delay restore`, jeśli są ustawione). Pamiętaj: jeśli serwer ma TYLKO JEDEN kabel łącznie (brak drugiej karty NIC do Peer-1), `vpc orphan-port suspend` nie tworzy ścieżki zapasowej — jedynie zapobiega czarnej dziurze w klastrze HA; jednokablowe hosty bez HA tracą łączność przy odizolowaniu ich przełącznika lub Peer-Link.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie włączaj `vpc orphan-port suspend` na ślepo na jednokablowym nieredundantnym serwerze zarządzania czy urządzeniu konsolowym podłączonym TYLKO do Secondary, jeśli taki serwer nie ma alternatywnej karty NIC na Primary — spowoduje to celowe odcięcie jego łącza przy awarii Peer-Link nawet dla lokalnego ruchu VLAN na tym przełączniku. Najpierw wykonaj audyt topologii HA per port.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed dodaniem `vpc orphan-port suspend` na aktywnym porcie Orphan Port sprawdź w `show mac address-table` / statusie teamingu hosta, że zapasowa karta NIC na Peer-1 jest podniesiona w dokładnie tych samych VLAN-ach. Jeśli wystąpi niespodziewane wahnięcie łącza lub konflikt teamingu, natychmiast usuń `no vpc orphan-port suspend` na tym jednym interfejsie — zerowy wpływ na Peer-Link.'
        }
      ],
      cliTitles: [
        'Audyt Orphan Port i konfiguracja `vpc orphan-port suspend` (Simulated evidence)',
        'Inspekcja stanu zawieszenia Orphan Port podczas zdarzenia Peer-Link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc orphan-ports` wylicza każdy port niebędący vPC współdzielący sieci vPC VLAN; po zastosowaniu `vpc orphan-port suspend` na `Eth1/20` symulowana awaria Peer-Link na Operational Secondary zawiesza `Eth1/20` wraz z portami vPC, dzięki czemu podłączony host active/standby natychmiast przełącza się na Operational Primary.',
      troubleshooting: [
        {
          symptom: 'Kontroler macierzy active/standby HA podłączony do Peer-2 nadal wysyła ruch w czarną dziurę, gdy Peer-Link pada',
          causes: [
            '`Eth1/20` na Peer-2 jest portem Orphan Port bez konfiguracji `vpc orphan-port suspend`.',
            'Łącze fizyczne pozostaje UP na Peer-2 mimo zawieszenia nadrzędnych vPC i Peer-Link przez Peer-2, więc kontroler nie przełącza się na zapasową kartę NIC na Peer-1.'
          ],
          resolution: [
            'Potwierdź, że zapasowa karta NIC na Peer-1 jest sprawna i wpięta do identycznych sieci VLAN.',
            'Skonfiguruj `vpc orphan-port suspend` na interfejsach Orphan zarówno na Peer-1, jak i na Peer-2 obsługujących pary active/standby HA (`show vpc orphan-ports`).'
          ]
        },
        {
          symptom: 'Niespodziewana przerwa w pracy pojedynczo podłączonego serwera podczas testu serwisowego Peer-Link, mimo że serwer nie miał konfiguracji vPC',
          causes: [
            'Serwer był podłączony tylko do Secondary (Orphan Port) w vPC VLAN; gdy Peer-Link padł, Secondary zawiesił swoje SVI i nadrzędne vPC, izolując serwer Orphan.',
            'Nawet bez `orphan-port suspend` port Orphan na Secondary nie osiągnie bram dual-homed ani hostów na Primary przy niedziałającym Peer-Link.'
          ],
          resolution: [
            'Podłączaj kluczowe serwery przez dual-homed LACP `vpc <id>` do obu peerów zamiast pojedynczego kabla.',
            'Dla nieuniknionych urządzeń z jedną kartą NIC uwzględnij promień izolacji Peer-Link na Secondary lub podłączaj redundantne pary do obu peerów z `vpc orphan-port suspend`.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: śledzenie czarnej dziury Orphan Port i przełączania `orphan-port suspend`',
        objectives: [
          'Odróżniać porty Orphan Port od portów członkowskich vPC za pomocą `show vpc orphan-ports`',
          'Zweryfikować przełączanie awaryjne przy utracie Peer-Link na Secondary z `vpc orphan-port suspend` i bez niego'
        ],
        steps: [
          'Narysuj parę vPC z serwerem active/backup (`NIC-0` aktywna na Peer-2 `Eth1/20`, `NIC-1` zapasowa na Peer-1 `Eth1/20`) w VLAN 100.',
          'Prześledź dostarczanie pakietu z `10.100.0.10` (`NIC-0`) do dual-homed serwera bazy danych (`vpc 21`), gdy Peer-Link pada BEZ `vpc orphan-port suspend`.',
          'Dodaj `vpc orphan-port suspend` do `Eth1/20` na obu peerach Nexus i prześledź dokładne przejście stanu łącza fizycznego oraz sekwencję przełączenia NIC.'
        ]
      },
      interviewQA: [
        {
          q: 'Co definiuje pojęcie „Orphan Port” w topologii Cisco vPC?',
          a: 'B1-B2: Każdy pojedynczo podłączony port (spoza vPC), który przenosi co najmniej jeden VLAN rozciągnięty przez vPC Peer-Link. Szczegóły Senior: Orphan Port może być pojedynczym portem Ethernet access/trunk albo nawet jednoobudowowym Port-Channel podłączonym tylko do jednego przełącznika Nexus. Ponieważ jego VLAN biegnie przez Peer-Link, osiągalność hostów dual-homed lub przeciwnego przełącznika zależy bezpośrednio od ciągłości Peer-Link.'
        },
        {
          q: 'Po co istnieje `vpc orphan-port suspend` i jaki problem rozwiązuje przy awarii Peer-Link?',
          a: 'B1-B2: Zamyka porty Orphan Port na przełączniku Secondary podczas awarii Peer-Link, aby serwery active/standby lub zapory HA wykryły link-down i przełączyły się na Primary. Szczegóły Senior: Bez `vpc orphan-port suspend` Secondary zawiesza wszystkie swoje porty vPC i SVI po utracie Peer-Link, pozostawiając fizyczne porty Orphan Port w stanie link-UP. Karta active/standby NIC lub klaster HA na Secondary dalej nadaje do odizolowanego przełącznika zamiast przełączyć się na zdrową nogę na Operational Primary.'
        },
        {
          q: 'Czy należy ustawiać `vpc orphan-port suspend` na porcie podłączonym do urządzenia, które ma TYLKO JEDEN kabel fizyczny w całej szafie?',
          a: 'B1-B2: Tylko wtedy, gdy celowo chcesz wymusić spadek jego łącza przy utracie Peer-Link — w przeciwnym razie i tak nie ma drugiego łącza do przełączenia. Szczegóły Senior: Dla jednokablowego urządzenia bez HA na Secondary utrata Peer-Link już izoluje je od nadrzędnych vPC i bram; `vpc orphan-port suspend` zaprojektowano specjalnie dla urządzeń mających zapasowe połączenie na drugim peerze (karty active/backup, zapory HA, dwukontrolerowe macierze).'
        },
        {
          q: 'Jak szybko zrobić audyt każdego pojedynczo podłączonego portu na przełączniku Nexus, który przenosi sieci vPC VLAN?',
          a: 'B1-B2: Uruchom `show vpc orphan-ports` na obu peerach Peer-1 i Peer-2. Szczegóły Senior: `show vpc orphan-ports` wypisuje każdy VLAN oraz każdy port bez vPC przenoszący ten VLAN, pozwalając inżynierom przed aktualizacjami lub pracami na Peer-Link sprawdzić, które pojedynczo podłączone hosty zostaną dotknięte restartem przełącznika lub utratą Peer-Link.'
        }
      ]
    }
  );

  // =========================================================================
  // 12. nx5d2a-vpc-consistency-params
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-consistency-params',
    {
      title: 'Параметри узгодженості vPC та механіка `graceful consistency-check`',
      designBrief:
        'Розгляньте, як CFSoE обмінюється та забезпечує дотримання параметрів узгодженості vPC у глобальній, інтерфейсній і по-VLAN областях, і як `graceful consistency-check` мінімізує радіус відмови під час інтерфейсних розбіжностей Type-1.',
      overview:
        '**Призначення та архітектура:** Оскільки vPC підтримує дві окремі конфігурації NX-OS, тихе розходження між Peer-1 і Peer-2 інакше могло б зламати уявлення про корінь STP, MTU, QoS або агрегацію LACP. NX-OS запобігає цьому за допомогою автоматизованих **перевірок узгодженості vPC (vPC Consistency Checks)**, якими піри обмінюються через CFSoE у трьох окремих областях: **Global** (`vpc domain` і загальносистемні STP/QoS), **Interface** (на кожен Port-Channel `vpc <id>`) і **Per-VLAN** (наявність VLAN, IGMP snooping та по-VLAN стан STP/ACL). Крім того, **`graceful consistency-check`** (увімкнений за замовчуванням у сучасних релізах NX-OS) змінює реакцію на інтерфейсні розбіжності так, що невідповідне плече vPC призупиняє лише пір Secondary, а не ОБИДВА піри одночасно.',
      keyConcepts: [
        {
          term: 'Три області узгодженості: Global, Interface та Per-VLAN',
          detail:
            'NX-OS оцінює параметри окремо на трьох рівнях: `show vpc consistency-parameters global` (режим STP, Bridge Assurance, `peer-switch`, `peer-gateway`, політика QoS), `show vpc consistency-parameters interface port-channel <N>` (режим порту, native VLAN, MTU, швидкість, дуплекс, тип порту STP) та `show vpc consistency-parameters vlans` (стан VLAN і дозволений/активний статус).'
        },
        {
          term: 'Як `graceful consistency-check` захищає живий трафік',
          detail:
            'У ранніх версіях NX-OS без `graceful consistency-check` інтерфейсна розбіжність Type-1 призупиняла vPC Port-Channel на **обох** Primary і Secondary — викликаючи 100% простій для цього сервера! Коли `graceful consistency-check` увімкнений (за замовчуванням на Nexus 9000 NX-OS), **лише Operational Secondary призупиняє невідповідний `vpc <id>`**, залишаючи Operational Primary чисто пересилати трафік із 50% пропускної здатності.'
        },
        {
          term: 'Залежності, обмеження платформи та операційні ризики',
          detail:
            '`graceful consistency-check` захищає **інтерфейсні** розбіжності, а НЕ глобальні! Якщо розходиться **глобальний** параметр Type-1 (наприклад, режим STP `rapid-pvst` проти `mst` або розбіжність черг QoS), **усі vPC на пірі Secondary** (або на обох пірах залежно від параметра/релізу) не піднімуться або призупиняться. Завжди перевіряйте `show vpc consistency-parameters` перед увімкненням нових лінків.'
        }
      ],
      architectureDetails: [
        {
          title: 'Робочий процес конфігурації та верифікації',
          detail:
            'Переконайтеся, що `graceful consistency-check` активний у `vpc domain <id>` (відображається як `Enabled` у `show vpc brief` або `show running-config vpc`). Після кожної зміни запускайте тріаду `show vpc consistency-parameters global`, `show vpc consistency-parameters interface port-channel <N>` і `show vpc consistency-parameters vlans` — цілеспрямовано шукаючи розбіжності `Local Value` проти `Peer Value`.'
        },
        {
          title: 'Поведінка при відмовах і послідовність відновлення',
          detail:
            'Коли виникає інтерфейсна розбіжність Type-1 (наприклад, MTU `9216` на Peer-1 проти `1500` на Peer-2 на `Po21`), Secondary миттєво призупиняє `Po21` і записує `%VPC-2-VPC_SUSP_LOCAL` / збій узгодженості. Щойно інженер вирівняє `mtu 9216` на Peer-2, CFSoE автоматично переоцінює параметри протягом секунд і відновлює `Po21` на Secondary без потреби в ручному `shut`/`no shut`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: ніколи не вважайте, що `graceful consistency-check` запобігає простоям під час **глобальних** змін Type-1 (наприклад, зміна `spanning-tree mode` або системних політик QoS). Завжди плануйте глобальні зміни параметрів у вікнах обслуговування та застосовуйте ідентичні команди на Peer-2 і Peer-1 максимально синхронно.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо додавання чи редагування інтерфейсного параметра призупинило vPC Port-Channel на Secondary, негайно порівняйте `Local Value` проти `Peer Value` у `show vpc consistency-parameters interface port-channel <N>` і поверніть щойно редагованого піра до відповідного `Peer Value` (або виконайте `rollback running-config checkpoint <pre-change>`) — відновлюючи подвійно-активне обʼєднання за лічені секунди.'
        }
      ],
      cliTitles: [
        'Аудит глобальних, інтерфейсних та по-VLAN параметрів узгодженості vPC (Simulated evidence)',
        'Увімкнення Graceful Consistency-Check та перевірка типових значень домену (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` та `interface port-channel 21` показують ідентичні стовпці `Local Value` і `Peer Value` зі статусом `Type 1` `success`, а `show vpc brief` підтверджує `Graceful Consistency Check : Enabled`.',
      troubleshooting: [
        {
          symptom: 'Port-Channel `Po21` працює (UP) на Primary (`Peer-1`), але призупинений (`down`) на Secondary (`Peer-2`) одразу після редагування кабелів/MTU',
          causes: [
            'Інтерфейсний параметр Type-1 (як-от `mtu`, `switchport mode`, `native vlan` або `spanning-tree port type`) відрізняється між Peer-1 і Peer-2.',
            '`graceful consistency-check` зберіг Primary у стані UP, призупинивши `Po21` на Secondary.'
          ],
          resolution: [
            'Виконайте `show vpc consistency-parameters interface port-channel 21` та знайдіть точний рядок `Type 1`, де `Local Value` != `Peer Value`.',
            'Виправте невідповідну команду на відредагованому пірі; CFSoE автоматично відновить `Po21` на Secondary, щойно значення збіжаться.'
          ]
        },
        {
          symptom: 'УСІ vPC Port-Channel не піднімаються після розгортання нової пари Nexus 9300, попри те що конфігурації окремих портів збігаються',
          causes: [
            'Наявна **глобальна** розбіжність Type-1 (наприклад, `spanning-tree mode rapid-pvst` проти `mst`, невідповідний шаблон QoS network-qos або `peer-switch`, увімкнений лише на одному пірі).',
            '`graceful consistency-check` ізолює лише поінтерфейсні розбіжності, а не глобальні загальнодоменні.'
          ],
          resolution: [
            'Виконайте `show vpc consistency-parameters global` і відфільтруйте рядки, де `Local Value` відрізняється від `Peer Value`.',
            'Вирівняйте глобальні налаштування STP, QoS або `vpc domain` на обох комутаторах і перевірте перехід `show vpc brief` у статус `success`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: інспекція параметрів узгодженості та поведінка Graceful Check',
        objectives: [
          'Розрізняти команди узгодженості Global, Interface та Per-VLAN',
          'Спрогнозувати точний масштаб відмови з увімкненим і вимкненим `graceful consistency-check`'
        ],
        steps: [
          'Пройдіться по змодельованому виводу `show vpc consistency-parameters global` і визначте 3 глобальні параметри Type-1, які впливають на кожен vPC одночасно.',
          'Простежте, що станеться з `Po21`, якщо інженер поставить `mtu 9216` на `Po21` Peer-1, поки `Po21` Peer-2 залишається на `mtu 1500`: (a) з увімкненим `graceful consistency-check` і (b) якби було налаштовано `no graceful consistency-check`.',
          'Опишіть, як швидко відновиться `Po21` після застосування `mtu 9216` на Peer-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку проблему вирішує `graceful consistency-check` у Nexus vPC?',
          a: 'B1-B2: Він залишає vPC-порт на Operational Primary у робочому стані під час інтерфейсної розбіжності Type-1 замість того, щоб призупиняти порт на обох комутаторах. Деталі Senior: Без `graceful consistency-check` випадкова розбіжність MTU чи режиму транку на одному пірі змушувала обидва Peer-1 і Peer-2 призупинити `vpc <id>`, повністю відрізаючи хост. З увімкненою функцією (типово на Nexus 9000) невідповідний інтерфейс призупиняє лише Operational Secondary, поки Primary продовжує передавати трафік.'
        },
        {
          q: 'Які три команди дають змогу перевірити параметри узгодженості vPC на кожному рівні?',
          a: 'B1-B2: `show vpc consistency-parameters global`, `interface port-channel <id>` та `vlans`. Деталі Senior: `global` перевіряє загальнодоменні налаштування STP/QoS/vPC, `interface port-channel <id>` порівнює атрибути конкретного vPC-лінка (`mtu`, `mode`, `native vlan`, `duplex`, `stp port type`), а `vlans` інспектує по-VLAN операційний паритет через Peer-Link та учасників.'
        },
        {
          q: 'Чи захистить вас `graceful consistency-check`, якщо інженер змінить `spanning-tree mode` лише на одному пірі?',
          a: 'B1-B2: Ні — зміна режиму STP є глобальною розбіжністю Type-1, яка порушує узгодженість по всьому домену vPC, а не на одному інтерфейсі. Деталі Senior: `graceful consistency-check` ізолює лише поінтерфейсні розбіжності Type-1. Глобальні розбіжності Type-1 (наприклад, `rapid-pvst` проти `mst` чи загальносистемні шаблони QoS) впливають на всі vPC глобально, доки обидва піри не будуть вирівняні.'
        },
        {
          q: 'Після виправлення інтерфейсної розбіжності Type-1 на Peer-2 чи потрібно пересмикувати (`shut`/`no shut`) vPC Port-Channel для його підняття?',
          a: 'B1-B2: Зазвичай ні — CFSoE автоматично повторно перевіряє параметри й піднімає плече vPC на Secondary протягом кількох секунд. Деталі Senior: Щойно виправлений рядок CLI збігається з `Peer Value`, CFSoE знімає прапор збою Type-1 і переводить призупинене плече vPC назад у стан `up`, запускаючи штатну агрегацію LACP на відновленій нозі.'
        }
      ]
    },
    {
      title: 'Parametry spójności vPC i mechanika `graceful consistency-check`',
      designBrief:
        'Przeanalizuj, jak CFSoE wymienia i egzekwuje parametry spójności vPC w zakresach globalnym, interfejsowym i per-VLAN oraz jak `graceful consistency-check` minimalizuje promień rażenia podczas niezgodności interfejsowych Type-1.',
      overview:
        '**Cel i architektura:** Ponieważ vPC utrzymuje dwie oddzielne konfiguracje NX-OS, cichy rozjazd między Peer-1 a Peer-2 mógłby zepsuć spójność korzenia STP, MTU, QoS lub agregacji LACP. NX-OS przeciwdziała temu przez zautomatyzowane **kontrole spójności vPC (vPC Consistency Checks)** wymieniane przez CFSoE w trzech osobnych zakresach: **Global** (`vpc domain` i ogólnosystemowe STP/QoS), **Interface** (dla każdego Port-Channel `vpc <id>`) oraz **Per-VLAN** (istnienie VLAN, IGMP snooping i stan STP/ACL per VLAN). Dodatkowo **`graceful consistency-check`** (domyślnie włączone w nowoczesnych wydaniach NX-OS) modyfikuje reakcję na niezgodności interfejsowe tak, aby tylko peer Secondary zawieszał niezgodną nogę vPC zamiast odcinać OBA peery naraz.',
      keyConcepts: [
        {
          term: 'Trzy zakresy spójności: Global, Interface i Per-VLAN',
          detail:
            'NX-OS ocenia parametry osobno na trzech poziomach: `show vpc consistency-parameters global` (tryb STP, Bridge Assurance, `peer-switch`, `peer-gateway`, polityka QoS), `show vpc consistency-parameters interface port-channel <N>` (tryb portu, natywny VLAN, MTU, prędkość, dupleks, typ portu STP) oraz `show vpc consistency-parameters vlans` (stan VLAN i status dozwolony/aktywny).'
        },
        {
          term: 'Jak `graceful consistency-check` chroni ruch produkcyjny',
          detail:
            'We wcześniejszych wersjach NX-OS bez `graceful consistency-check` interfejsowa niezgodność Type-1 zawieszała vPC Port-Channel na **obu** przełącznikach Primary i Secondary — powodując 100% przestój dla tego serwera! Gdy `graceful consistency-check` jest włączone (domyślnie na Nexus 9000 NX-OS), **tylko Operational Secondary zawiesza niezgodny `vpc <id>`**, pozostawiając Operational Primary czysto przekazujący ruch z 50% przepustowością.'
        },
        {
          term: 'Zależności, ograniczenia platformy i ryzyka operacyjne',
          detail:
            '`graceful consistency-check` chroni niezgodności **interfejsowe**, a NIE globalne! Jeśli rozjedzie się **globalny** parametr Type-1 (np. tryb STP `rapid-pvst` vs `mst` lub niezgodność kolejek QoS), **wszystkie vPC na peerze Secondary** (lub na obu peerach zależnie od parametru/wydania) nie zestawią się lub zostaną zawieszone. Zawsze sprawdzaj `show vpc consistency-parameters` przed odblokowaniem nowych łączy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przebieg konfiguracji i weryfikacji',
          detail:
            'Potwierdź, że `graceful consistency-check` jest aktywne w `vpc domain <id>` (widoczne jako `Enabled` w `show vpc brief` lub `show running-config vpc`). Po każdej zmianie uruchamiaj zestaw `show vpc consistency-parameters global`, `show vpc consistency-parameters interface port-channel <N>` i `show vpc consistency-parameters vlans` — szukając rozbieżności między kolumnami `Local Value` i `Peer Value`.'
        },
        {
          title: 'Zachowanie przy awariach i sekwencja odzyskiwania',
          detail:
            'Gdy wystąpi interfejsowa niezgodność Type-1 (np. MTU `9216` na Peer-1 vs `1500` na Peer-2 na `Po21`), Secondary natychmiast zawiesza `Po21` i loguje `%VPC-2-VPC_SUSP_LOCAL` / błąd spójności. Gdy inżynier wyrówna `mtu 9216` na Peer-2, CFSoE automatycznie przelicza parametry w ciągu sekund i przywraca `Po21` na Secondary bez potrzeby ręcznego `shut`/`no shut`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: nigdy nie zakładaj, że `graceful consistency-check` zapobiegnie przestojom podczas **globalnych** zmian Type-1 (np. zmiany `spanning-tree mode` lub systemowych polityk QoS). Zawsze planuj zmiany parametrów globalnych w oknach serwisowych i wprowadzaj identyczne polecenia na Peer-2 i Peer-1 możliwie równocześnie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: jeśli dodanie lub edycja parametru interfejsu zawiesi vPC Port-Channel na Secondary, porównaj natychmiast `Local Value` z `Peer Value` w `show vpc consistency-parameters interface port-channel <N>` i cofnij edytowanego peera do zgodnej wartości `Peer Value` (lub wykonaj `rollback running-config checkpoint <pre-change>`) — przywracając aktywną agregację obu nóg w kilka sekund.'
        }
      ],
      cliTitles: [
        'Audyt globalnych, interfejsowych i per-VLAN parametrów spójności vPC (Simulated evidence)',
        'Włączenie Graceful Consistency-Check i weryfikacja ustawień domyślnych domeny (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` oraz `interface port-channel 21` wyświetlają identyczne kolumny `Local Value` i `Peer Value` ze statusem `Type 1` `success`, a `show vpc brief` potwierdza `Graceful Consistency Check : Enabled`.',
      troubleshooting: [
        {
          symptom: 'Port-Channel `Po21` działa (UP) na Primary (`Peer-1`), lecz jest zawieszony (`down`) na Secondary (`Peer-2`) tuż po zmianie okablowania/MTU',
          causes: [
            'Parametr interfejsowy Type-1 (taki jak `mtu`, `switchport mode`, `native vlan` lub `spanning-tree port type`) różni się między Peer-1 a Peer-2.',
            '`graceful consistency-check` utrzymał Primary w stanie UP, zawieszając `Po21` na Secondary.'
          ],
          resolution: [
            'Uruchom `show vpc consistency-parameters interface port-channel 21` i wskaż dokładny wiersz `Type 1`, gdzie `Local Value` != `Peer Value`.',
            'Popraw niezgodną linijkę na edytowanym peerze; CFSoE automatycznie przywróci `Po21` na Secondary, gdy wartości się zrównają.'
          ]
        },
        {
          symptom: 'WSZYSTKIE Port-Channel vPC nie wstają po wdrożeniu nowej pary Nexus 9300 mimo zgodności konfiguracji poszczególnych portów',
          causes: [
            'Występuje **globalna** niezgodność Type-1 (np. `spanning-tree mode rapid-pvst` vs `mst`, niezgodny szablon QoS network-qos lub `peer-switch` włączone tylko na jednym peerze).',
            '`graceful consistency-check` izoluje wyłącznie niezgodności per interfejs, a nie globalne w całej domenie.'
          ],
          resolution: [
            'Uruchom `show vpc consistency-parameters global` i odfiltruj wiersze z różnicą między `Local Value` a `Peer Value`.',
            'Wyrównaj globalne ustawienia STP, QoS lub `vpc domain` na obu przełącznikach i sprawdź przejście `show vpc brief` w stan `success`.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: inspekcja parametrów spójności i zachowanie Graceful Check',
        objectives: [
          'Rozróżniać polecenia spójności Global, Interface i Per-VLAN',
          'Przewidzieć dokładny zasięg awarii z włączonym vs wyłączonym `graceful consistency-check`'
        ],
        steps: [
          'Przejrzyj symulowany wynik `show vpc consistency-parameters global` i wskaż 3 globalne parametry Type-1 wpływające na wszystkie vPC naraz.',
          'Prześledź, co stanie się z `Po21`, jeśli inżynier ustawi `mtu 9216` na `Po21` Peer-1, gdy `Po21` Peer-2 pozostaje na `mtu 1500`: (a) z włączonym `graceful consistency-check` oraz (b) gdyby skonfigurowano `no graceful consistency-check`.',
          'Opisz, jak szybko `Po21` odzyska sprawność po zastosowaniu `mtu 9216` na Peer-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje `graceful consistency-check` w Nexus vPC?',
          a: 'B1-B2: Utrzymuje port vPC na Operational Primary w stanie aktywnym podczas niezgodności interfejsowej Type-1 zamiast zawieszać port na obu przełącznikach. Szczegóły Senior: Bez `graceful consistency-check` przypadkowa różnica MTU czy trybu trunk na jednym peerze powodowała zawieszenie `vpc <id>` zarówno na Peer-1, jak i na Peer-2, całkowicie odcinając hosta. Z włączoną funkcją (domyślnie na Nexus 9000) niezgodny interfejs zawiesza tylko Operational Secondary, podczas gdy Primary nadal przenosi ruch.'
        },
        {
          q: 'Które trzy polecenia pozwalają sprawdzić parametry spójności vPC na każdym poziomie?',
          a: 'B1-B2: `show vpc consistency-parameters global`, `interface port-channel <id>` oraz `vlans`. Szczegóły Senior: `global` weryfikuje ogólnodomenowe ustawienia STP/QoS/vPC, `interface port-channel <id>` porównuje atrybuty konkretnego łącza vPC (`mtu`, `mode`, `native vlan`, `duplex`, `stp port type`), a `vlans` kontroluje operacyjną spójność per VLAN na Peer-Link i portach członkowskich.'
        },
        {
          q: 'Czy `graceful consistency-check` chroni cię, jeśli inżynier zmieni `spanning-tree mode` tylko na jednym peerze?',
          a: 'B1-B2: Nie — zmiana trybu STP to globalna niezgodność Type-1, która psuje spójność w całej domenie vPC, a nie na jednym interfejsie. Szczegóły Senior: `graceful consistency-check` izoluje wyłącznie niezgodności Type-1 na poziomie interfejsu. Globalne niezgodności Type-1 (jak `rapid-pvst` vs `mst` czy ogólnosystemowe szablony QoS) dotykają wszystkich vPC globalnie aż do wyrównania obu peerów.'
        },
        {
          q: 'Czy po naprawieniu interfejsowej niezgodności Type-1 na Peer-2 trzeba przeładować (`shut`/`no shut`) vPC Port-Channel, aby wstał?',
          a: 'B1-B2: Zazwyczaj nie — CFSoE automatycznie ponownie weryfikuje parametry i podnosi nogę vPC na Secondary w ciągu kilku sekund. Szczegóły Senior: Gdy poprawiona linijka CLI zrówna się z `Peer Value`, CFSoE czyści flagę błędu Type-1 i przywraca zawieszoną nogę vPC do stanu `up`, uruchamiając normalną agregację LACP na odzyskanej nodze.'
        }
      ]
    }
  );

  // =========================================================================
  // 13. nx5d2a-vpc-type1-vs-type2
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-vpc-type1-vs-type2',
    {
      title: 'Невідповідності Type-1 проти Type-2: сфери призупинення проти тихої «чорної діри» Type-2',
      designBrief:
        'Розрізняйте vPC Type-1 (глобальне, інтерфейсне та по-VLAN призупинення) та Type-2 (лише попередження в syslog із активним відкиданням трафіку в «чорну діру», особливо при розбіжності списку дозволених VLAN на транку та дрейфі SVI/HSRP).',
      overview:
        '**Призначення та архітектура:** Кожен параметр узгодженості vPC класифікується NX-OS як **Type-1** або **Type-2**. Невідповідність **Type-1** вважається критичною для запобігання петлям або фізичного/L2 паритету формування кадрів — тому NX-OS **автоматично призупиняє** уражені порти vPC або конкретні VLAN, щоб уникнути петель пересилання чи пошкодження апаратного стану. Натомість невідповідність **Type-2** (найвідоміший приклад — розбіжність **списку дозволених VLAN на транку** `switchport trunk allowed vlan` у vPC Port-Channel, або розбіжність станів SVI/HSRP) **ніколи не призупиняє порт**: NX-OS записує попередження в syslog і залишає ОБИДВА плеча vPC у стані UP, спричиняючи **тиху 50% втрату трафіку («чорну діру»)** для потоків, захешованих на комутатор без цього VLAN або SVI.',
      keyConcepts: [
        {
          term: 'Сфери Type-1: глобальне, інтерфейсне та по-VLAN призупинення',
          detail:
            'Інженери ніколи не повинні спрощувати Type-1 до «кладе весь комутатор». **Глобальні** розбіжності Type-1 (режим STP, `peer-switch`, QoS) виводять з ладу всі vPC у домені. **Інтерфейсні** розбіжності Type-1 (`mtu`, `switchport mode`, `native vlan`, `speed`, `stp port type`) призупиняють лише конкретний невідповідний `vpc <id>` на Secondary (із `graceful consistency-check`). **По-VLAN** розбіжності Type-1 (наприклад, розбіжність стану STP або IGMP snooping лише для VLAN 50) призупиняють ЛИШЕ VLAN 50 на портах vPC, залишаючи VLAN 10–40 працювати!'
        },
        {
          term: 'Невідповідність Type-2: пастка тихої «чорної діри»',
          detail:
            'Чому `switchport trunk allowed vlan` є перевіркою **Type-2**, а не Type-1? Бо під час живих змін у продакшені оператори часто додають VLAN 300 спершу на Peer-1, а через пʼять секунд на Peer-2; якби список дозволених VLAN був Type-1, додавання одного VLAN на Peer-1 миттєво призупинило б `Po21` на Peer-2! Операційний зворотний бік: якщо інженер забуде додати VLAN 300 на Peer-2, `Po21` залишається UP (`Type-2 warning`), і 50% серверних потоків, захешованих на Peer-2, мовчки зникають!'
        },
        {
          term: 'Залежності, поведінка при відмовах та обмеження платформи',
          detail:
            'Інші класичні перевірки Type-2 включають наявність/стан **SVI (`interface Vlan<N>`)** та розбіжності **ACL/QoS**, коли пересилання ще працює на одному плечі, але ламає політику чи маршрутизацію на іншому. Памʼятайте, що точна класифікація окремих параметрів (наприклад, IGMP snooping або storm-control) як Type-1 проти Type-2 може дещо різнитися між релізами/платформами NX-OS — завжди перевіряйте стовпець `Type` у `show vpc consistency-parameters` на вашому робочому релізі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Команди верифікації та виявлення',
          detail:
            'Ніколи не покладайтеся лише на `Port status: up` у `show vpc brief`! Запускайте `show vpc consistency-parameters interface port-channel <N> | include Type|VLAN|Allowed` та `show logging logfile | include VPC.*TYPE_2|CONSISTENCY`, щоб виявити тихі розбіжності Type-2 щодо дозволених VLAN або SVI.'
        },
        {
          title: 'Вплив на пересилання пакетів при дрейфі Allowed-VLAN Type-2',
          detail:
            'Припустімо, VLAN 300 дозволений на `Po21` на Peer-1, але відсутній на `Po21` на Peer-2. Нижчестоящий сервер `ESXi-01` хешує 50% кадрів VLAN 300 на лінк до Peer-2; вхідний транковий порт Peer-2 миттєво відкидає кожен кадр VLAN 300 (`port VLAN filter drop`), тоді як кадри на Peer-1 проходять — це проявляється як загадкові періодичні таймаути, часткові зависання SSH/TCP та втрати пінгів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Передумова та ризик: додаючи новий VLAN на живий транк vPC, НІКОЛИ не перезаписуйте список командою `switchport trunk allowed vlan <list>` без ключового слова `add` (пропуск `add` миттєво стирає всі наявні продакшн VLAN!), і НІКОЛИ не закривайте заявку на зміну, не переконавшись, що `Allowed VLANs` і `Local Suspended VLANs` ідентичні на обох пірах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зафіксуйте `show running-config interface port-channel <N>` та `show vpc consistency-parameters vlans` до редагування списків VLAN. Якщо після правки виникла розбіжність Type-2 або зник VLAN, негайно чисто додайте відсутній VLAN командою `switchport trunk allowed vlan add <id>` на пірі, що відстає (або `no switchport trunk allowed vlan add <id>`, щоб прибрати помилково доданий VLAN).'
        }
      ],
      cliTitles: [
        'Діагностика по-VLAN Type-1 проти невідповідності Allowed-VLAN Type-2 (Simulated evidence)',
        'Безпечне додавання продакшн VLAN на обох пірах (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc consistency-parameters interface port-channel 21` доводить, що `Allowed VLANs` має тип `Type 2` (ніколи не призупиняє порт при розбіжності) і стає однаковим `10,20,300` на обох пірах після `switchport trunk allowed vlan add 300`, а `show vpc brief` підтверджує відсутність `Local Suspended VLANs`.',
      comparisonTable: {
        title: 'Поведінка при збоях узгодженості vPC Type-1 проти Type-2',
        headers: ['Клас узгодженості', 'Приклади області дії', 'Дія примусу NX-OS', 'Операційний симптом'],
        rows: [
          ['Type-1 (Global)', 'Режим STP (`rapid-pvst` проти `mst`), політика QoS', 'Призупиняє всі vPC у домені', 'Повний простій vPC до вирівнювання'],
          ['Type-1 (Interface)', 'MTU, `switchport mode`, native VLAN, швидкість', 'Призупиняє лише невідповідний `vpc <id>` на Secondary', 'Втрата 50% лінків; Primary пересилає далі'],
          ['Type-1 (Per-VLAN)', 'VLAN відсутній глобально, розбіжність STP для VLAN', 'Призупиняє ЛИШЕ невідповідний VLAN на vPC', 'Інші VLAN на тому самому `Po` залишаються UP'],
          ['Type-2 (Silent Drift)', 'Транкові `Allowed VLANs`, стан SVI/HSRP, ACL', 'ЛИШЕ попередження в syslog — порт лишається UP', 'Тиха періодична ~50% втрата в «чорній дірі»']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно розгорнутий VM VLAN 300 втрачає ~50% пінгів/TCP-сесій, тоді як існуючі VLAN 10 і 20 працюють чисто',
          causes: [
            'Інженер виконав `switchport trunk allowed vlan add 300` на `Po21` Peer-1, але забув Peer-2 (розбіжність Type-2).',
            'VLAN 300 створили в базі VLAN на Peer-1 (`vlan 300`) і дозволили на `Po21`, через що Peer-2 відкидає кадри VLAN 300, захешовані на плече Peer-2.'
          ],
          resolution: [
            'Виконайте `show vpc consistency-parameters interface port-channel 21` та `show vlan id 300` на обох пірах.',
            'Створіть `vlan 300` і додайте `300` до `Po10` (Peer-Link) та `Po21` на Peer-2 командою `switchport trunk allowed vlan add 300`.'
          ]
        },
        {
          symptom: '`Po21` залишається UP для VLAN 10 і 20, але `show vpc brief` показує `50` у `Local Suspended VLANs`',
          causes: [
            'По-VLAN розбіжність Type-1 на VLAN 50 (наприклад, VLAN 50 вимкнений/відсутній на одному пірі або відрізняється STP bridge-assurance/мапінг MST для VLAN 50).',
            'NX-OS ізолював радіус відмови лише до VLAN 50, а не призупинив увесь `Po21`.'
          ],
          resolution: [
            'Перевірте `show vpc consistency-parameters vlans` та `show vlan id 50` на обох пірах.',
            'Переконайтеся, що VLAN 50 існує, перебуває в стані `active` (`no shutdown`) і має однакові налаштування STP/IGMP на Peer-1 та Peer-2.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: виявлення тихих «чорних дір» Type-2 та по-VLAN призупинень Type-1',
        objectives: [
          'Розрізняти всі чотири режими збоїв узгодженості у виводі `show vpc`',
          'Відпрацювати безризикові оновлення через `allowed vlan add`'
        ],
        steps: [
          'Спрогнозуйте точний операційний наслідок 4 помилок на `Po21`: (a) `mtu 9216` проти `1500`, (b) `rapid-pvst` проти `mst`, (c) `vlan 50` відсутній глобально на Peer-2 і (d) `allowed vlan 10,20,300` проти `10,20`.',
          'Поясніть, чому інженери Cisco навмисно класифікували `Allowed VLANs` як Type-2 замість Type-1.',
          'Напишіть фрагмент перевірки з 3 команд після зміни, який перехоплює дрейф Type-2 до закриття вікна змін.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому невідповідність vPC Type-2 у продакшені часто небезпечніша за невідповідність Type-1?',
          a: 'B1-B2: Розбіжність Type-1 миттєво призупиняє зламаний лінк, тож трафік чисто йде через справного піра, тоді як Type-2 залишає обидва лінки UP і мовчки губить половину трафіку. Деталі Senior: З `graceful consistency-check` інтерфейсна розбіжність Type-1 чисто призупиняє Secondary, і 100% трафіку тече через Primary. При розбіжності Type-2 (як-от `Allowed VLANs`) обидва плеча лишаються активними в LACP, викликаючи ~50% періодичної втрати пакетів для потоків, що захешувалися на помилково налаштованого піра.'
        },
        {
          q: 'Чому Cisco зробила `switchport trunk allowed vlan` перевіркою узгодженості Type-2 замість Type-1?',
          a: 'B1-B2: Щоб додавання нового VLAN спершу на Peer-1 не призупиняло миттєво весь Port-Channel на Peer-2 і не клало існуючі VLAN. Деталі Senior: Оскільки комутатори vPC налаштовуються незалежно, інженер завжди додає VLAN на один комутатор на кілька секунд раніше за інший. Якби списки дозволених VLAN були Type-1, додавання VLAN 300 на Peer-1 миттєво обірвало б усі робочі VLAN (`10, 20`) на плечі Peer-2, поки Peer-2 не наздожене.'
        },
        {
          q: 'Чи завжди невідповідність Type-1 призупиняє весь vPC Port-Channel?',
          a: 'B1-B2: Ні — NX-OS розрізняє глобальні, інтерфейсні та по-VLAN розбіжності Type-1, тому помилка одного VLAN призупиняє лише цей VLAN. Деталі Senior: Глобальна розбіжність Type-1 зачіпає всі vPC; інтерфейсна розбіжність Type-1 призупиняє лише той `vpc <id>` на Secondary; а по-VLAN розбіжність Type-1 призупиняє тільки зламаний VLAN (`Local Suspended VLANs`), залишаючи здорові VLAN працювати на тому самому Port-Channel.'
        },
        {
          q: 'Що станеться, якщо на живому транку vPC випадково ввести `switchport trunk allowed vlan 300` замість `switchport trunk allowed vlan add 300`?',
          a: 'B1-B2: Команда миттєво замінить увесь список дозволених VLAN лише одним VLAN 300, відключивши кожен інший продакшн VLAN на плечі цього комутатора! Деталі Senior: Пропуск `add` прибирає всі попередні VLAN на цьому пірі, залишаючи порт у стані UP (викликаючи розбіжність Type-2 за дозволеними VLAN), що миттєво відкидає в «чорну діру» ~50% трафіку всіх наявних VLAN, захешованих на цього піра. Завжди використовуйте `add` і перевіряйте `show running-config interface` перед фіксацією.'
        }
      ]
    },
    {
      title: 'Niezgodności Type-1 vs Type-2: zakresy zawieszenia vs cicha czarna dziura Type-2',
      designBrief:
        'Rozróżnij vPC Type-1 (zawieszenie globalne, interfejsowe i per-VLAN) od Type-2 (wyłącznie ostrzeżenie w syslogu z aktywnym wpadaniem ruchu w czarną dziurę, szczególnie przy niezgodności listy dozwolonych VLAN na trunku oraz dryfie SVI/HSRP).',
      overview:
        '**Cel i architektura:** Każdy parametr spójności vPC jest klasyfikowany przez NX-OS jako **Type-1** albo **Type-2**. Niezgodność **Type-1** uznaje się za krytyczną dla zapobiegania pętlom lub fizycznej/L2 zgodności ramkowania — dlatego NX-OS **automatycznie zawiesza** dotknięte porty vPC lub konkretne sieci VLAN, aby uniknąć pętli przekazywania czy uszkodzenia stanu sprzętowego. Natomiast niezgodność **Type-2** (najbardziej znana przy rozjechaniu **listy dozwolonych VLAN na trunku** `switchport trunk allowed vlan` w Port-Channel vPC lub rozbieżnych stanach SVI/HSRP) **nigdy nie zawiesza portu**: NX-OS loguje ostrzeżenie w syslogu i utrzymuje OBIE nogi vPC w stanie UP, powodując **ciche 50% wycinanie ruchu (czarną dziurę)** dla przepływów zhaszowanych na przełącznik pozbawiony tego VLAN lub SVI.',
      keyConcepts: [
        {
          term: 'Zakresy Type-1: zawieszenie globalne, interfejsowe i per-VLAN',
          detail:
            'Inżynierowie nigdy nie powinni upraszczać Type-1 do „kładzie cały przełącznik”. **Globalne** niezgodności Type-1 (tryb STP, `peer-switch`, QoS) wyłączają wszystkie vPC w domenie. **Interfejsowe** niezgodności Type-1 (`mtu`, `switchport mode`, `native vlan`, `speed`, `stp port type`) zawieszają tylko konkretny niezgodny `vpc <id>` na Secondary (z `graceful consistency-check`). Niezgodności **Per-VLAN** Type-1 (np. rozbieżność stanu STP lub IGMP snooping ograniczona do VLAN 50) zawieszają TYLKO VLAN 50 na portach vPC, zostawiając VLAN 10–40 aktywne!'
        },
        {
          term: 'Niezgodność Type-2: pułapka cichej czarnej dziury',
          detail:
            'Dlaczego `switchport trunk allowed vlan` to test **Type-2** zamiast Type-1? Ponieważ podczas zmian na żywo w produkcji operatorzy często dodają VLAN 300 najpierw na Peer-1, a pięć sekund później na Peer-2; gdyby dozwolone VLAN-y były Type-1, dodanie jednego VLAN na Peer-1 natychmiast zawiesiłoby `Po21` na Peer-2! Koszt operacyjny: jeśli inżynier zapomni dodać VLAN 300 na Peer-2, `Po21` pozostaje UP (`Type-2 warning`), a 50% przepływów serwera zhaszowanych na Peer-2 po cichu znika!'
        },
        {
          term: 'Zależności, zachowanie przy awariach i ograniczenia platformy',
          detail:
            'Inne klasyczne kontrole Type-2 obejmują istnienie/stan **SVI (`interface Vlan<N>`)** oraz niezgodności **ACL/QoS**, gdzie przekazywanie nadal działa na jednej nodze, ale psuje politykę lub routing na drugiej. Pamiętaj, że dokładna klasyfikacja wybranych parametrów (np. IGMP snooping czy storm-control) jako Type-1 vs Type-2 może subtelnie różnić się między wydaniami/platformami NX-OS — zawsze sprawdzaj kolumnę `Type` w `show vpc consistency-parameters` na uruchomionym wydaniu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Polecenia weryfikacji i wykrywania',
          detail:
            'Nigdy nie polegaj wyłącznie na tym, że `show vpc brief` pokazuje `Port status: up`! Uruchamiaj `show vpc consistency-parameters interface port-channel <N> | include Type|VLAN|Allowed` oraz `show logging logfile | include VPC.*TYPE_2|CONSISTENCY`, aby wykryć ciche niezgodności Type-2 dla dozwolonych VLAN lub SVI.'
        },
        {
          title: 'Wpływ na przekazywanie pakietów podczas dryfu Allowed-VLAN Type-2',
          detail:
            'Załóżmy, że VLAN 300 jest dozwolony na `Po21` na Peer-1, ale brakuje go na `Po21` na Peer-2. Podrzędny serwer `ESXi-01` haszuje 50% ramek VLAN 300 na łącze do Peer-2; przychodzący port trunk na Peer-2 natychmiast odrzuca każdą ramkę VLAN 300 (`port VLAN filter drop`), podczas gdy ramki na Peer-1 przechodzą — objawiając się irytującymi losowymi timeoutami, częściowym zawieszaniem SSH/TCP i stratami pingów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Warunek wstępny i ryzyko: dodając nowy VLAN do żywego trunku vPC, NIGDY nie nadpisuj listy poleceniem `switchport trunk allowed vlan <list>` bez `add` (pominięcie `add` natychmiast kasuje wszystkie istniejące produkcyjne VLAN-y!), i NIGDY nie zamykaj zgłoszenia zmiany przed potwierdzeniem, że `Allowed VLANs` i `Local Suspended VLANs` są identyczne na obu peerach.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `show running-config interface port-channel <N>` oraz `show vpc consistency-parameters vlans` przed edycją list VLAN. Jeśli po zmianie pojawi się niezgodność Type-2 lub brakujący VLAN, natychmiast dodaj brakujący VLAN czysto poleceniem `switchport trunk allowed vlan add <id>` na opóźnionym peerze (lub `no switchport trunk allowed vlan add <id>`, aby wycofać omyłkowo dodany VLAN).'
        }
      ],
      cliTitles: [
        'Diagnostyka Type-1 Per-VLAN vs niezgodność Type-2 Allowed-VLAN (Simulated evidence)',
        'Bezpieczne dodawanie produkcyjnego VLAN na obu peerach (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc consistency-parameters interface port-channel 21` dowodzi, że `Allowed VLANs` ma typ `Type 2` (nigdy nie zawiesza portu przy niezgodności) i wyrównuje się do `10,20,300` na obu peerach po `switchport trunk allowed vlan add 300`, a `show vpc brief` potwierdza brak `Local Suspended VLANs`.',
      comparisonTable: {
        title: 'Zachowanie przy awarii spójności vPC Type-1 vs Type-2',
        headers: ['Klasa spójności', 'Przykłady zakresu', 'Akcja wymuszana przez NX-OS', 'Objaw operacyjny'],
        rows: [
          ['Type-1 (Global)', 'Tryb STP (`rapid-pvst` vs `mst`), polityka QoS', 'Zawiesza wszystkie vPC w domenie', 'Całkowity przestój vPC aż do wyrównania'],
          ['Type-1 (Interface)', 'MTU, `switchport mode`, natywny VLAN, prędkość', 'Zawiesza tylko niezgodny `vpc <id>` na Secondary', 'Utrata 50% łączy; Primary dalej przekazuje'],
          ['Type-1 (Per-VLAN)', 'Brakujący globalnie VLAN, niezgodność STP VLAN', 'Zawiesza TYLKO niezgodny VLAN na vPC', 'Pozostałe VLAN na tym samym `Po` działają UP'],
          ['Type-2 (Silent Drift)', 'Trunk `Allowed VLANs`, stan SVI/HSRP, ACL', 'WYŁĄCZNIE ostrzeżenie syslog — port pozostaje UP', 'Cicha okresowa ~50% czarna dziura ruchu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo uruchomiony VLAN VM 300 gubi ~50% pingów/sesji TCP, podczas gdy istniejące VLAN 10 i 20 działają bezbłędnie',
          causes: [
            'Inżynier wykonał `switchport trunk allowed vlan add 300` na `Po21` Peer-1, ale zapomniał o Peer-2 (niezgodność Type-2).',
            'VLAN 300 utworzono w bazie VLAN na Peer-1 (`vlan 300`) i dopuszczono na `Po21`, zostawiając Peer-2 odrzucający ramki VLAN 300 zhaszowane na nogę Peer-2.'
          ],
          resolution: [
            'Uruchom `show vpc consistency-parameters interface port-channel 21` oraz `show vlan id 300` na obu peerach.',
            'Utwórz `vlan 300` i dodaj `300` do `Po10` (Peer-Link) oraz `Po21` na Peer-2 poleceniem `switchport trunk allowed vlan add 300`.'
          ]
        },
        {
          symptom: '`Po21` pozostaje UP dla VLAN 10 i 20, ale `show vpc brief` wypisuje `50` w kolumnie `Local Suspended VLANs`',
          causes: [
            'Niezgodność Per-VLAN Type-1 na VLAN 50 (np. VLAN 50 jest wyłączony/brakujący na jednym peerze lub różni się STP bridge-assurance/mapowanie MST dla VLAN 50).',
            'NX-OS odizolował promień rażenia wyłącznie do VLAN 50 zamiast zawieszać cały `Po21`.'
          ],
          resolution: [
            'Sprawdź `show vpc consistency-parameters vlans` oraz `show vlan id 50` na obu peerach.',
            'Upewnij się, że VLAN 50 istnieje, jest `active` (`no shutdown`) i ma identyczne ustawienia STP/IGMP na Peer-1 i Peer-2.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: wychwytywanie cichych czarnych dziur Type-2 i zawieszeń Per-VLAN Type-1',
        objectives: [
          'Rozróżnić wszystkie cztery tryby awarii spójności w wynikach `show vpc`',
          'Przećwiczyć bezprzerwowe aktualizacje przez `allowed vlan add`'
        ],
        steps: [
          'Przewidź dokładny skutek operacyjny 4 błędów na `Po21`: (a) `mtu 9216` vs `1500`, (b) `rapid-pvst` vs `mst`, (c) `vlan 50` brakujący globalnie na Peer-2 oraz (d) `allowed vlan 10,20,300` vs `10,20`.',
          'Wyjaśnij, dlaczego inżynierowie Cisco celowo sklasyfikowali `Allowed VLANs` jako Type-2 zamiast Type-1.',
          'Napisz 3-poleceniowy zestaw weryfikacji po zmianie, który wychwytuje dryf Type-2 przed zamknięciem okna serwisowego.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego niezgodność vPC Type-2 jest w produkcji często groźniejsza niż niezgodność Type-1?',
          a: 'B1-B2: Niezgodność Type-1 natychmiast zawiesza uszkodzone łącze, więc ruch czysto idzie przez sprawnego peera, natomiast Type-2 zostawia oba łącza UP i po cichu gubi połowę ruchu. Szczegóły Senior: Z `graceful consistency-check` interfejsowa niezgodność Type-1 czysto zawiesza Secondary i 100% ruchu płynie przez Primary. Przy niezgodności Type-2 (jak `Allowed VLANs`) obie nogi pozostają aktywne w LACP, powodując ~50% losowej czarnej dziury dla pakietów zhaszowanych na błędnie skonfigurowanego peera.'
        },
        {
          q: 'Dlaczego Cisco uczyniło `switchport trunk allowed vlan` kontrolą spójności Type-2 zamiast Type-1?',
          a: 'B1-B2: Aby dodanie nowego VLAN najpierw na Peer-1 nie zawieszało natychmiast całego Port-Channel na Peer-2 i nie rozłączało istniejących sieci VLAN. Szczegóły Senior: Ponieważ przełączniki vPC konfiguruje się niezależnie, inżynier zawsze dodaje VLAN na jednym przełączniku kilka sekund przed drugim. Gdyby listy dozwolonych VLAN były Type-1, dodanie VLAN 300 na Peer-1 natychmiast odcięłoby wszystkie działające VLAN (`10, 20`) na nodze Peer-2 aż do jego dogonienia.'
        },
        {
          q: 'Czy niezgodność Type-1 zawsze zawiesza cały Port-Channel vPC?',
          a: 'B1-B2: Nie — NX-OS rozróżnia niezgodności Global, Interface oraz Per-VLAN Type-1, więc błąd pojedynczego VLAN zawiesza tylko ten VLAN. Szczegóły Senior: Globalna niezgodność Type-1 dotyka wszystkich vPC; interfejsowa niezgodność Type-1 zawiesza tylko ten `vpc <id>` na Secondary; natomiast niezgodność Per-VLAN Type-1 zawiesza wyłącznie uszkodzony VLAN (`Local Suspended VLANs`), utrzymując zdrowe sieci VLAN na tym samym Port-Channel.'
        },
        {
          q: 'Co się stanie, jeśli na działającym trunku vPC wpiszesz przypadkowo `switchport trunk allowed vlan 300` zamiast `switchport trunk allowed vlan add 300`?',
          a: 'B1-B2: Natychmiast zastąpi całą listę dozwolonych samym VLAN 300, odcinając każdy inny produkcyjny VLAN na nodze tego przełącznika! Szczegóły Senior: Pominięcie `add` usuwa wszystkie wcześniejsze sieci VLAN na tym peerze, pozostawiając port w stanie UP (wywołując niezgodność Type-2 dla dozwolonych VLAN), co błyskawicznie kieruje w czarną dziurę ~50% ruchu wszystkich istniejących sieci VLAN zhaszowanych na tego peera. Zawsze używaj `add` i weryfikuj `show running-config interface` przed zatwierdzeniem.'
        }
      ]
    }
  );
})();
