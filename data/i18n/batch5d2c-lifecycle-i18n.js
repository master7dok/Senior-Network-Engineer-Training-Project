// Batch 5D.2C EVPN Multi-Site, DCI & NDFC Operations Masterclass — Lifecycle Localization (8 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, EuroForge hostnames, and acronyms in English.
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
    'evpn-multisite-dci-ndfc-masterclass',
    {
      name: 'EVPN Multi-Site, DCI та NDFC: майстер-клас операцій',
      summary:
        'Інженерія EVPN Multi-Site на Cisco Nexus 9000 рівня Principal, побудова андерлею/оверлею DCI, оркестрація через Nexus Dashboard Fabric Controller (NDFC) та детерміновані операції життєвого циклу NX-OS 10.x (GIR/ISSU) між кількома ЦОД.'
    },
    {
      name: 'EVPN Multi-Site, DCI i NDFC: kurs mistrzowski operacji',
      summary:
        'Inżynieria EVPN Multi-Site na Cisco Nexus 9000 poziomu Principal, projektowanie underlay/overlay DCI, orkiestracja Nexus Dashboard Fabric Controller (NDFC) oraz deterministyczne operacje cyklu życia NX-OS 10.x (GIR/ISSU) w środowiskach wielo-DC.'
    }
  );

  regSub(
    'cisco',
    'ms-gir-issu-lifecycle',
    {
      name: 'GIR, ISSU та інженерія життєвого циклу',
      summary:
        'NX-OS 10.3(x)/10.4(x) Graceful Insertion and Removal (GIR), придатність та обмеження ISSU, передзмінні перевірки цілісності, відкат конфігурації проти даунгрейду ПЗ, послідовність обслуговування vPC Leaf/Spine/BGW/DCI, правила зупинки при деградації та управління CAB.'
    },
    {
      name: 'GIR, ISSU i inżynieria cyklu życia',
      summary:
        'NX-OS 10.3(x)/10.4(x) Graceful Insertion and Removal (GIR), kwalifikowalność i ograniczenia ISSU, bramki walidacji przed zmianą, rollback konfiguracji vs downgrade oprogramowania, sekwencjonowanie vPC Leaf/Spine/BGW/DCI, zasady przerywania przy degradacji oraz nadzór CAB.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-lc-gir-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-gir-architecture',
    {
      title: 'Внутрішня механіка Graceful Insertion and Removal (GIR): system mode maintenance, snapshot create, власні профілі та застереження',
      designBrief:
        'Спроєктуйте прогнозований дренаж control plane на комутаторах EuroForge Nexus 9000 за допомогою GIR у NX-OS 10.3/10.4, власних профілів обслуговування та порівняння операційних знімків без хибного припущення про нульові втрати.',
      overview:
        'У фабриці Cisco NX-OS 10.3(x)/10.4(x) EVPN, як-от EuroForge (`DC-ALPHA`), раптове перезавантаження або вимкнення комутатора спричиняє одночасні таймаути BFD, сплески перезбіжності IGP та масове відкликання EVPN MAC/IP. **Graceful Insertion and Removal (GIR)** автоматизує впорядковану ізоляцію control plane перед фізичним втручанням і структуроване повернення в роботу після нього. За командою `system mode maintenance` NX-OS переводить підтримувані протоколи маршрутизації (BGP, OSPF/OSPFv3, IS-IS, EIGRP, RIP та PIM у середовищах vPC) і ролі vPC на резервні шляхи, а `snapshot create` та `show snapshots compare` забезпечують детерміноване порівняння стану. Водночас **GIR не гарантує автоматично обслуговування без жодної втрати пакетів**: короткочасні втрати все одно трапляються через розбіжність таймерів, single-homed порти або асиметрію збіжності.',
      keyConcepts: [
        {
          term: 'Двофазний автомат станів GIR (Maintenance проти Normal)',
          detail: 'Перехід у режим обслуговування застосовує профіль ізоляції, який встановлює для OSPF/IS-IS overload або max-metric, застосовує BGP `isolate` (максимальний MED або відкликання маршрутів через `include-local`) і передає операційну роль vPC партнеру. Вихід через `no system mode maintenance` скасовує ці зміни у зворотному порядку.'
        },
        {
          term: 'Автогенеровані проти власних профілів Maintenance/Normal',
          detail: 'Усталено NX-OS автоматично створює профіль ізоляції для активних протоколів (`dont-generate-profile` вимикає це). Коли в EuroForge потрібен точний контроль — наприклад зберегти доступність VRF керування чи окремих BGP-сесій — інженери задають явні шаблони `maintenance-mode profile` та `normal-mode profile`.'
        },
        {
          term: 'Знімки операційного стану (`snapshot create` та Diff)',
          detail: 'До ізоляції команда `snapshot create pre-maint` фіксує структуровані таблиці CLI (сусідів BGP EVPN, OSPF, узгодженість vPC, лічильники інтерфейсів). Після `no system mode maintenance` команди `snapshot create post-maint` і `show snapshots compare pre-maint post-maint` миттєво виявляють зниклі маршрути чи завислі сесії.'
        },
        {
          term: 'Критичні нюанси GIR: Timeout, Shutdown та реальність без гарантії lossless',
          detail: 'GIR підтримує `timeout <minutes>` (автоповернення у Normal при втраті доступу), `shutdown` (адміністративне вимкнення протоколів/портів) та `on-reload reset-reason` (завантаження одразу в режим обслуговування після критичних збоїв). Проте GIR не захищає одноплечові orphan-порти, несинхронізоване старіння ARP/MAC чи повільну віддалену збіжність BGP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовність ізоляції та повернення GIR на EuroForge ALPHA-LEAF-101',
          detail:
            'ASCII-таймлайн життєвого циклу:\n```\n[Normal] --(1) snapshot create pre-maint\n   |\n   +--(2) system mode maintenance [timeout 60]\n   |       -> OSPF max-metric / BGP isolate / vPC role shift to ALPHA-LEAF-102\n   |       -> Verify traffic drained (counters idle; peer carries load)\n   |\n[Maintenance] --(3) Perform HW/SW task; keep OOB console active\n   |\n   +--(4) no system mode maintenance\n   |       -> Wait for IGP/BGP EVPN convergence & vPC delay restore\n   |\n[Normal] --(5) snapshot create post-maint & show snapshots compare\n```'
        },
        {
          title: 'Механіка ізоляції по протоколах у NX-OS 10.3/10.4',
          detail:
            'У режимі GIR OSPF оголошує stub/транзитні лінки з `max-metric` (`65535`), щоб сусіди перебудували маршрути до розриву суміжності, IS-IS виставляє overload bit, а BGP застосовує `isolate` (або `isolate include-local` для відкликання локально згенерованих префіксів). Безпосередньо підключені підмережі залишаються активними без `shutdown`, що захищає керування від блокування.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте справність вузла-партнера (`ALPHA-LEAF-102` або `ALPHA-BGW-02`), підтвердьте >=50% запасу пропускної здатності та перевірте позасмуговий консольний доступ `mgmt0` перед переходом у режим обслуговування. **Ризик і чесне обмеження**: GIR НЕ гарантує нульової втрати пакетів — асиметричне відкликання маршрутів BGP EVPN, orphan-хости vPC без резервування або перемикання multicast RP можуть спричинити короткі втрати. Негайно зупиніть роботи, якщо `system mode maintenance` викликає перевантаження CPU на партнері або >80% завантаження вцілілих аплінків.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед застосуванням будь-якого власного `maintenance-mode profile` створіть `checkpoint pre-gir-maint`. Якщо дренаж `ALPHA-LEAF-101` викликає небажані втрати, виконайте `no system mode maintenance` (або дочекайтеся автоматичного спрацювання `system mode maintenance timeout 45`) і перевірте `show snapshots compare` проти `pre-maint`. Незворотний нюанс: якщо вже розпочалося руйнівне оновлення бінарника NX-OS або прошивка EPLD, переривати запис на флеш небезпечно — завершіть етап або відкочуйтеся за процедурою downgrade.'
        }
      ],
      cliTitles: [
        'Зняття передзмінного знімка та вхід у режим GIR на ALPHA-LEAF-101 (Simulated evidence)',
        'Налаштування власного профілю GIR, вихід із режиму обслуговування та порівняння знімків (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mode maintenance` показує `System Mode: Maintenance` із таймером, сусіди BGP EVPN коректно дренуються через `isolate`, а фінальний `show snapshots compare pre-gir-alpha101 post-gir-alpha101` підтверджує ідентичні лічильники OSPF/BGP/vPC після повернення.',
      comparisonTable: {
        title: 'Автогенерований профіль GIR проти власного профілю та ручного дренажу',
        headers: ['Інженерний критерій', 'Типовий GIR (`system mode maintenance`)', 'Власний профіль GIR', 'Ручний дренаж (`shutdown` / `max-metric`)'],
        rows: [
          ['Складність налаштування', 'Нульова: автоматично знаходить активні протоколи', 'Помірна: потребує явних блоків `maintenance-mode` та `normal-mode`', 'Висока: ручні зміни кожного протоколу легко пропустити'],
          ['Гранулярність по VRF/процесах', 'Ізолює всі підтримувані протоколи глобально', 'Повний контроль на рівні екземплярів (напр., лишити OOB)', 'Ручний контроль по сусідах і SVI'],
          ['Таймер авто-відновлення', 'Вбудований запобіжник `timeout <minutes>`', 'Вбудований запобіжник `timeout <minutes>`', 'Відсутній штатно без скриптів EEM/Kron'],
          ['Звірка стану (Diff)', 'Штатні `snapshot create` і `show snapshots compare`', 'Штатні `snapshot create` і `show snapshots compare`', 'Ручне порівняння виводів CLI поза NX-OS'],
          ['Гарантія відсутності втрат', 'Немає — мінімізує вплив, не виключає втрат повністю', 'Немає — мінімізує вплив, не виключає втрат повністю', 'Немає — вищий ризик асиметричного blackholing']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після виходу з GIR (`no system mode maintenance`) на `ALPHA-LEAF-101` бракує маршрутів BGP EVPN або не збігається `show snapshots compare`',
          causes: [
            'У власному `normal-mode profile` пропущено `no isolate` для одного з процесів маршрутизації або VRF, тож у `running-config` лишився `isolate`.',
            'Таймери BGP або vPC `delay restore` ще не завершили збіжність на момент створення знімка `post-gir`.'
          ],
          resolution: [
            'Перевірте `show running-config | include isolate` та `show maintenance profile normal-mode`, щоб упевнитися у відновленні всіх протоколів.',
            'Дочекайтеся завершення `delay restore` і синхронізації BGP EVPN RIB, видаліть залишкові `isolate` та повторіть `snapshot create post-gir-verify`.'
          ]
        },
        {
          symptom: 'Команда `system mode maintenance` відхиляється при переході з власного профілю назад на автогенерований',
          causes: [
            'Залишкові записи `maintenance-mode profile` або `normal-mode profile` конфліктують із правилами автогенерації NX-OS.',
            'Комутатор лишився в стані `Maintenance` після перерваної сесії або спрацювання `on-reload`.'
          ],
          resolution: [
            'Перевірте `show system mode maintenance` і `show maintenance profile`, щоб знайти застарілі власні профілі.',
            'Видаліть застарілі блоки профілів у стані `Normal`, перш ніж повторно запускати `system mode maintenance`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи гарантує увімкнення NX-OS GIR (`system mode maintenance`) нульову втрату пакетів під час обслуговування комутатора?',
          a: 'B1-B2: Ні, GIR мінімізує переривання за рахунок плавного дренажу протоколів, але не гарантує 100% роботи без втрат. Деталі Senior: GIR акуратно переводить L3-маршрутизацію через OSPF max-metric, BGP `isolate` і передачу ролі vPC, проте single-homed orphan-порти, мікровсплески під час перерахунку ECMP, повільна віддалена збіжність EVPN або зміна multicast RP все одно дають короткі втрати. Уточнення: Як захистити single-homed хости? Перенести їх на двоплечовий vPC або погодити вікно простою.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка операційна різниця між `bgp isolate` та `bgp isolate include-local` усередині NX-OS GIR?',
          a: 'B1-B2: Стандартний `isolate` знижує пріоритет шляхів BGP, тоді як `include-local` додатково відкликає локально згенеровані маршрути. Деталі Senior: У фабриках EVPN залишення локально анонсованих префіксів (або VIP/PIP) із погіршеними метриками все ще може притягувати трафік у разі флапу альтернативного шляху; `include-local` гарантує чисте відкликання, коли партнер на кшталт `ALPHA-BGW-02` володіє тими самими anycast-префіксами. Уточнення: Що буде, якщо `ALPHA-BGW-02` не працює під час `include-local` на `ALPHA-BGW-01`? Повний розрив міжсайтового звʼязку — спершу перевіряйте партнера.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому на віддаленому Leaf у EuroForge варто поєднувати `system mode maintenance timeout <minutes>` зі `snapshot create`?',
          a: 'B1-B2: Таймаут рятує від вічної ізоляції при втраті OOB-доступу, а знімки доводять повне відновлення комутатора. Деталі Senior: Якщо профіль обслуговування випадково зачепить шлях керування або в інженера впаде сесія, таймер `timeout` автоматично запустить `no system mode maintenance`. Тим часом `show snapshots compare` виявляє приховані регресії (зниклого сусіда EVPN чи впалий L2VNI), які не видно звичайним `ping`. Уточнення: Коли `timeout` не ставлять? Під час фізичної заміни шасі, де передчасне ввімкнення до завершення комутації небезпечне.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час повернення `ALPHA-LEAF-103` із GIR сусіди OSPF підіймаються миттєво, але маршрути BGP EVPN Type-2 MAC/IP зʼявляються на 45 секунд пізніше, спричиняючи тимчасовий blackholing. Чому і як запобігти?',
          a: 'B1-B2: Андерлей IGP зійшовся швидше за оверлей EVPN, притягнувши трафік до того, як інсталювалися хост-маршрути VXLAN. Деталі Senior: Коли `no system mode maintenance` одночасно знімає OSPF max-metric та ізоляцію BGP, досяжність loopback NVE на `ALPHA-LEAF-103` відновлюється миттєво, тоді як синхронізація MAC/ARP і BGP EVPN RIB ще триває. Помʼякшуйте через послідовне відновлення в `normal-mode` разом із vPC `delay restore` та перевіркою `show bgp l2vpn evpn summary`. Уточнення: Який параметр vPC затримує підняття порт-каналу для синхронізації оверлею? `delay restore <seconds>` і `delay restore interface-vlan`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування профілю GIR у EuroForge та звірка знімків',
        objectives: [
          'Створити знімки до та після обслуговування на симульованому Leaf NX-OS 10.4',
          'Перевірити поведінку ізоляції протоколів (`max-metric` проти `isolate include-local`) та запобіжник `timeout`'
        ],
        steps: [
          'На `ALPHA-LEAF-101` зніміть базовий стан `snapshot create pre-gir-alpha101` і перевірте `show snapshots`.',
          'Активуйте `system mode maintenance timeout 30` і перевірте `show maintenance profile maintenance-mode`, підтвердивши ізоляцію OSPF та BGP EVPN.',
          'Вийдіть через `no system mode maintenance`, зачекайте 60 с на збіжність EVPN/vPC, зробіть `post-gir-alpha101` і переконайтеся в нульовому дрейфі через `show snapshots compare`.'
        ]
      }
    },
    {
      title: 'Mechanika wewnętrzna Graceful Insertion and Removal (GIR): system mode maintenance, snapshot create, własne profile i zastrzeżenia',
      designBrief:
        'Zaprojektuj przewidywalne drenowanie control plane na przełącznikach EuroForge Nexus 9000 przy użyciu NX-OS 10.3/10.4 GIR, własnych profili serwisowych i porównywania migawek stanu bez fałszywego założenia bezstratności.',
      overview:
        'W fabryce Cisco NX-OS 10.3(x)/10.4(x) EVPN takiej jak EuroForge (`DC-ALPHA`), nagły restart lub wyłączenie przełącznika wywołuje jednoczesne wygaśnięcia BFD, fale rekonwergencji IGP i masowe wycofania EVPN MAC/IP. **Graceful Insertion and Removal (GIR)** automatyzuje uporządkowaną izolację control plane przed pracami fizycznymi oraz kontrolowane przywrócenie do produkcji po nich. Polecenie `system mode maintenance` przenosi obsługiwane protokoły routingu (BGP, OSPF/OSPFv3, IS-IS, EIGRP, RIP oraz PIM w środowiskach vPC) i role domeny vPC na ścieżki zapasowe, natomiast `snapshot create` i `show snapshots compare` zapewniają deterministyczne porównanie stanu. Co kluczowe, **GIR nie gwarantuje automatycznie bezstratnego utrzymania**: krótkie straty pakietów nadal występują z powodu różnic timerów, portów single-homed lub asymetrii konwergencji.',
      keyConcepts: [
        {
          term: 'Dwufazowy automat stanów GIR (Maintenance vs Normal)',
          detail: 'Wejście w tryb serwisowy uruchamia profil izolacji ustawiający stan overload/max-metric dla OSPF/IS-IS, BGP `isolate` (maksymalny MED lub wycofanie tras przez `include-local`) oraz przełączenie roli vPC na sąsiada. Wyjście przez `no system mode maintenance` cofa te komendy w kontrolowanej kolejności.'
        },
        {
          term: 'Profile generowane automatycznie vs własne profile Maintenance/Normal',
          detail: 'Domyślnie NX-OS automatycznie generuje profil izolacji dla aktywnych protokołów (`dont-generate-profile` to wyłącza). Gdy EuroForge wymaga precyzyjnej sekwencji — np. utrzymania VRF zarządzania lub wybranych sesji BGP — inżynierowie definiują jawne szablony `maintenance-mode profile` i `normal-mode profile`.'
        },
        {
          term: 'Migawki stanu operacyjnego (`snapshot create` i Diff)',
          detail: 'Przed izolacją `snapshot create pre-maint` zapisuje przeanalizowane tabele CLI (sąsiedztwa BGP EVPN, OSPF, spójność vPC, liczniki interfejsów). Po `no system mode maintenance` polecenia `snapshot create post-maint` oraz `show snapshots compare pre-maint post-maint` natychmiast wskazują brakujące trasy lub zawieszone sesje.'
        },
        {
          term: 'Kluczowe zastrzeżenia GIR: Timeout, Shutdown i brak gwarancji bezstratności',
          detail: 'GIR obsługuje `timeout <minutes>` (automatyczne wyjście z trybu serwisowego przy utracie dostępu), `shutdown` (administracyjne zamknięcie protokołów/portów) oraz `on-reload reset-reason` (start w trybie serwisowym po awarii krytycznej). GIR nigdy jednak nie chroni jednorodnych portów orphan, niesynchronizowanego starzenia ARP/MAC ani wolnej zdalnej konwergencji BGP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencja izolacji i przywrócenia GIR na EuroForge ALPHA-LEAF-101',
          detail:
            'Oś czasu cyklu życia ASCII:\n```\n[Normal] --(1) snapshot create pre-maint\n   |\n   +--(2) system mode maintenance [timeout 60]\n   |       -> OSPF max-metric / BGP isolate / vPC role shift to ALPHA-LEAF-102\n   |       -> Verify traffic drained (counters idle; peer carries load)\n   |\n[Maintenance] --(3) Perform HW/SW task; keep OOB console active\n   |\n   +--(4) no system mode maintenance\n   |       -> Wait for IGP/BGP EVPN convergence & vPC delay restore\n   |\n[Normal] --(5) snapshot create post-maint & show snapshots compare\n```'
        },
        {
          title: 'Mechanika izolacji protokołów w NX-OS 10.3/10.4',
          detail:
            'Podczas GIR protokół OSPF rozgłasza łącza stub/tranzytowe z `max-metric` (`65535`), aby sąsiedzi zmienili ścieżki przed zerwaniem sesji, IS-IS ustawia bit overload, a BGP stosuje `isolate` (lub `isolate include-local` do wycofania prefiksów lokalnych). Podsieci bezpośrednio podłączone pozostają aktywne bez `shutdown`, co zapobiega odcięciu dostępu zarządzającego.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj stan węzła partnerskiego (`ALPHA-LEAF-102` lub `ALPHA-BGW-02`), potwierdź >=50% zapasu pasma i sprawdź dostęp konsolowy OOB `mgmt0` przed wejściem w tryb serwisowy. **Ryzyko i uczciwe ograniczenie**: GIR NIE gwarantuje zerowej utraty pakietów — asymetryczne wycofanie tras BGP EVPN, pojedyncze porty orphan vPC lub przełączenia multicast RP mogą spowodować krótkie spadki ruchu. Przerwij natychmiast, jeśli `system mode maintenance` przeciąża CPU partnera lub podnosi utylizację zapasowych łączy powyżej 80%.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed wdrożeniem własnego `maintenance-mode profile` utwórz `checkpoint pre-gir-maint`. Jeśli drenowanie `ALPHA-LEAF-101` wywoła nieoczekiwane straty, wydaj `no system mode maintenance` (lub pozwól wygasnąć `system mode maintenance timeout 45`) i porównaj `show snapshots compare` z `pre-maint`. Zastrzeżenie nieodwracalności: jeśli ruszyła już destrukcyjna aktualizacja pliku binarnego NX-OS lub flashowanie EPLD, przerywanie w połowie zapisu jest niebezpieczne — dokończ lub wykonaj kontrolowany downgrade.'
        }
      ],
      cliTitles: [
        'Zapis migawki przedserwisowej i wejście w tryb GIR na ALPHA-LEAF-101 (Simulated evidence)',
        'Konfiguracja własnego profilu GIR, wyjście z trybu serwisowego i porównanie migawek (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mode maintenance` zgłasza `System Mode: Maintenance` z aktywnym odliczaniem limitu czasu, sąsiedzi BGP EVPN wycofują się czysto przez `isolate`, a `show snapshots compare pre-gir-alpha101 post-gir-alpha101` potwierdza identyczne liczniki OSPF/BGP/vPC po powrocie.',
      comparisonTable: {
        title: 'Domyślny profil GIR vs własny profil serwisowy vs ręczny drenaż',
        headers: ['Kryterium inżynierskie', 'Domyślny GIR (`system mode maintenance`)', 'Własny profil GIR', 'Ręczny drenaż (`shutdown` / `max-metric`)'],
        rows: [
          ['Narzut konfiguracyjny', 'Zerowy: automatycznie wykrywa aktywne protokoły', 'Umiarkowany: wymaga jawnych bloków `maintenance-mode` i `normal-mode`', 'Wysoki: ręczna edycja każdego protokołu grozi przeoczeniem'],
          ['Kontrola per VRF/proces', 'Izoluje wszystkie obsługiwane protokoły globalnie', 'Pełna kontrola per instancja (np. zostaw OOB)', 'Pełna ręczna kontrola per sąsiad lub SVI'],
          ['Zabezpieczenie czasowe', 'Wbudowany bezpiecznik `timeout <minutes>`', 'Wbudowany bezpiecznik `timeout <minutes>`', 'Brak natywnie bez skryptów EEM/Kron'],
          ['Porównanie stanu (Diff)', 'Natywne `snapshot create` i `show snapshots compare`', 'Natywne `snapshot create` i `show snapshots compare`', 'Ręczne porównywanie wyjść CLI poza NX-OS'],
          ['Gwarancja bezstratności', 'Brak — minimalizuje wpływ, nie eliminuje strat w 100%', 'Brak — minimalizuje wpływ, nie eliminuje strat w 100%', 'Brak — wyższe ryzyko asymetrycznego blackholingu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wyjściu z GIR (`no system mode maintenance`) na `ALPHA-LEAF-101` brakuje tras BGP EVPN lub `show snapshots compare` wykazuje różnice',
          causes: [
            'Własny `normal-mode profile` pominął `no isolate` dla jednego z procesów routingu lub VRF, pozostawiając `isolate` w `running-config`.',
            'Timery BGP lub vPC `delay restore` nie zdążyły zakończyć konwergencji przed wykonaniem migawki `post-gir`.'
          ],
          resolution: [
            'Sprawdź `show running-config | include isolate` oraz `show maintenance profile normal-mode`, aby zweryfikować przywrócenie wszystkich protokołów.',
            'Odczekaj na zakończenie `delay restore` i synchronizacji BGP EVPN RIB, usuń pozostałe `isolate` i powtórz `snapshot create post-gir-verify`.'
          ]
        },
        {
          symptom: 'Polecenie `system mode maintenance` kończy się błędem podczas powrotu z własnego profilu do profilu automatycznego',
          causes: [
            'Pozostałości własnych bloków `maintenance-mode profile` lub `normal-mode profile` kolidują z regułami automatycznego generowania NX-OS.',
            'Przełącznik nadal znajduje się w stanie `Maintenance` po przerwanej sesji lub wyzwalaczu `on-reload`.'
          ],
          resolution: [
            'Sprawdź `show system mode maintenance` i `show maintenance profile`, aby namierzyć nieaktualne definicje własne.',
            'Usuń zbędne profile własne w stanie `Normal` przed ponownym wywołaniem `system mode maintenance`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy włączenie NX-OS GIR (`system mode maintenance`) gwarantuje zerową utratę pakietów podczas prac serwisowych?',
          a: 'B1-B2: Nie, GIR minimalizuje zakłócenia dzięki uporządkowanemu drenowaniu protokołów, ale nie gwarantuje w 100% bezstratnej operacji. Szczegóły Senior: GIR płynnie przełącza routing L3 przez OSPF max-metric, BGP `isolate` oraz przekazanie roli vPC, jednak pojedyncze porty orphan, mikro-skoki przy przeliczaniu ECMP, wolniejsza zdalna konwergencja EVPN lub zmiana RP multicast nadal mogą powodować krótkie straty. Pytanie uzupełniające: Jak chronić hosty single-homed? Przenieść je na vPC dual-homed lub zaplanować okno przestoju.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica operacyjna między `bgp isolate` a `bgp isolate include-local` w ramach NX-OS GIR?',
          a: 'B1-B2: Domyślne `isolate` obniża preferencję ścieżek BGP, natomiast `include-local` wycofuje również trasy generowane lokalnie. Szczegóły Senior: W fabrykach EVPN pozostawienie lokalnie rozgłaszanych prefiksów (lub VIP/PIP) z gorszą metryką może nadal przyciągać ruch w razie niestabilności łącza zapasowego; `include-local` zapewnia ich czyste wycofanie, gdy partner taki jak `ALPHA-BGW-02` posiada identyczne prefiksy anycast. Pytanie uzupełniające: Co się stanie, jeśli `ALPHA-BGW-02` nie działa podczas `include-local` na `ALPHA-BGW-01`? Całkowita utrata łączności między ośrodkami — zawsze najpierw sprawdź partnera.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego na zdalnym przełączniku Leaf w EuroForge należy łączyć `system mode maintenance timeout <minutes>` ze `snapshot create`?',
          a: 'B1-B2: Limit czasu chroni przed trwałą izolacją w razie utraty dostępu OOB, a migawki dowodzą pełnego powrotu do normy. Szczegóły Senior: Jeśli profil serwisowy przypadkowo odetnie ścieżkę zarządzania lub inżynier straci sesję, timer `timeout` automatycznie wywoła `no system mode maintenance`. Z kolei `show snapshots compare` wykrywa subtelne regresje (np. brakującego sąsiada EVPN lub nieaktywny L2VNI), których nie ujawni sam `ping`. Pytanie uzupełniające: Kiedy pominąć `timeout`? Podczas fizycznej wymiany obudowy, gdzie przedwczesny powrót przed okablowaniem byłby niebezpieczny.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas wychodzenia `ALPHA-LEAF-103` z GIR sąsiedztwa OSPF wracają natychmiast, lecz trasy BGP EVPN Type-2 MAC/IP pojawiają się 45 sekund później, wywołując chwilowy blackholing. Dlaczego i jak temu zapobiec?',
          a: 'B1-B2: Underlay IGP zbiegł szybciej niż overlay EVPN, przyciągając ruch zanim zainstalowały się trasy hostów VXLAN. Szczegóły Senior: Gdy `no system mode maintenance` znosi jednocześnie OSPF max-metric i izolację BGP, osiągalność loopbacka NVE na `ALPHA-LEAF-103` wraca od razu, podczas gdy synchronizacja tabel MAC/ARP i BGP EVPN RIB wciąż trwa. Ogranicz ten efekt przez sekwencjonowanie przywracania w `normal-mode`, odpowiednie `delay restore` vPC oraz bramkowanie powrotu w oparciu o `show bgp l2vpn evpn summary`. Pytanie uzupełniające: Który parametr vPC opóźnia podniesienie port-channela do czasu synchronizacji overlay? `delay restore <seconds>` i `delay restore interface-vlan`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt profilu GIR w EuroForge i weryfikacja porównania migawek',
        objectives: [
          'Utworzyć migawki przed- i po-serwisowe na symulowanym Leaf NX-OS 10.4',
          'Zweryfikować izolację protokołów (`max-metric` vs `isolate include-local`) oraz bezpiecznik `timeout`'
        ],
        steps: [
          'Na `ALPHA-LEAF-101` zapisz stan bazowy `snapshot create pre-gir-alpha101` i zweryfikuj `show snapshots`.',
          'Włącz `system mode maintenance timeout 30` i sprawdź `show maintenance profile maintenance-mode`, potwierdzając izolację OSPF oraz BGP EVPN.',
          'Wyjdź przez `no system mode maintenance`, odczekaj 60 s na konwergencję EVPN/vPC, wykonaj `post-gir-alpha101` i potwierdź brak różnic poleceniem `show snapshots compare`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-lc-issu-eligibility
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-issu-eligibility',
    {
      title: 'Придатність до NX-OS ISSU, апаратні/функціональні обмеження, режим завантаження та багатокрокові шляхи оновлення',
      designBrief:
        'Оцінюйте реальну придатність NX-OS In-Service Software Upgrade (ISSU) на обладнанні EuroForge Nexus 9000, розпізнавайте обовʼязкові руйнівні межі та безпечно плануйте багатокрокові переходи.',
      overview:
        'Інженери часто сприймають **In-Service Software Upgrade (ISSU)** на Cisco Nexus 9000 як універсальну кнопку оновлення без простою. Насправді NX-OS ISSU (`install all nxos bootflash:<image>`) **суворо обмежений поколінням ASIC, форм-фактором платформи, увімкненими функціями та розривом між поточною й цільовою версіями**. На фіксованих платформах Nexus 9300 Cloud Scale безперервний ISSU швидко перезапускає control plane, поки ASIC тимчасово утримують таблиці пересилання — але активні функції (як-от EVPN Multi-Site BGW, окремі топології vPC/FEX, MPLS/SR або великі стрибки ядра) змушують `show install all impact` оголосити **disruptive upgrade**. Проміжні кроки та окремі оновлення EPLD/BIOS додатково визначають, чи можливе безшовне оновлення, чи потрібен дренаж GIR вузол за вузлом.',
      keyConcepts: [
        {
          term: 'ISSU залежить від платформи й функцій і ніколи не є універсальним',
          detail: 'Безперервний ISSU на Nexus 9000 вимагає сумісного ASIC/шасі (напр., підтримувані Nexus 9300-EX/FX/FX2/FX3/GX або модульні 9500 із двома супервізорами) І відсутності блокуючих функцій. FEX, окремі профілі TRM/multicast, роль EVPN Multi-Site BGW або міжрелізні стрибки регулярно блокують ISSU у `show install all impact`.'
        },
        {
          term: 'Обовʼязкова передперевірка: `show install all impact`',
          detail: 'Ніколи не запускайте `install all` всліпу. Команда `show install all impact nxos bootflash:<target.bin>` моделює сумісність BIOS, EPLD, модулів, boot-mode та ISSU — чітко виводячи `non-disruptive` або `disruptive` для кожного модуля.'
        },
        {
          term: 'Boot-Mode, EPLD/BIOS та багатокрокові переходи',
          detail: 'Перехід через далекі гілки NX-OS (напр., 9.3(x) -> 10.3(x) -> 10.4(x)) часто вимагає проміжного релізу згідно з Cisco Nexus 9000 Upgrade and ISSU Matrix. Крім того, оновлення BIOS/EPLD (`install epld`) **завжди руйнівні** та можуть містити незворотні зміни прошивки FPGA.'
        },
        {
          term: 'Enhanced ISSU / Graceful Reload проти істинно безперервного ISSU',
          detail: 'Коли безперервний ISSU недоступний (напр., на `ALPHA-BGW-01` із EVPN Multi-Site), команди поєднують **ізоляцію GIR** (`system mode maintenance`) із послідовним обслуговуванням резервної пари (`ALPHA-BGW-01`, потім `ALPHA-BGW-02`) для збереження сервісу попри перезавантаження вузла.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дерево рішень оновлення EuroForge (ISSU проти Multi-Step проти GIR Reload)',
          detail:
            'ASCII-потік рішень:\n```\n[Check Upgrade & ISSU Matrix: Current -> Target 10.4(x)]\n   |\n   +-- Direct path supported? --NO--> Schedule 2-step hop (e.g., -> 10.3(x) -> 10.4(x))\n   | YES\n   v\n[Run: show install all impact nxos bootflash:<target>]\n   |\n   +-- Reports "non-disruptive" AND zero ISSU-blocking features? \n   |     +-- YES -> Execute ISSU (still drain/backup first; monitor timers)\n   |     +-- NO  -> Disruptive! Must isolate via GIR (system mode maintenance)\n   |                and upgrade redundant pair sequentially (N-1 verified).\n```'
        },
        {
          title: 'Незворотні кроки та критерії зупинки під час оновлень NX-OS',
          detail:
            'Критичні незворотні етапи включають: (1) запис оновленого EPLD/FPGA або BIOS, що забороняє повернення на старі гілки NX-OS без драйверів, (2) збереження нової структури `startup-config` (`copy running-config startup-config`) після оновлення, і (3) видалення попереднього робочого `.bin` із `bootflash:`. **Критерії зупинки**: зупиняйте ДО підтвердження `install all`, якщо `show install all impact` несподівано перемкнувся з `non-disruptive` на `disruptive`, бракує місця на `bootflash:` для обох образів або партнер HA/vPC деградований.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: звірте точний шлях переходу в офіційній матриці Cisco Upgrade & ISSU Matrix, тримайте в `bootflash:` і поточний, і цільовий образи NX-OS та перевірте OOB-консоль. **Попередження про ризик**: спроба непідтримуваного ISSU або запуск `install all`, коли `show install all impact` попереджає про руйнівне перезавантаження, покладе control plane і data plane на 3–8 хвилин — катастрофа на неізольованому Spine або BGW.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед будь-яким оновленням на `ALPHA-SPINE-01` чи `ALPHA-LEAF-101` зробіть `checkpoint pre-upg-104` і збережіть чинний образ NX-OS у `bootflash:`. Якщо `show install all impact` провалюється до підтвердження — зупиняйтеся без жодного впливу. Якщо ISSU завис або після оновлення виявлено регресію, дренуйте вузол через GIR та виконайте регламентний даунгрейд (`install all nxos bootflash:<prior.bin>` або `boot nxos` + `reload`), попередньо звіривши його підтримку в Upgrade Matrix.'
        }
      ],
      cliTitles: [
        'Оцінка впливу ISSU та сумісності на EuroForge ALPHA-LEAF-101 (Simulated evidence)',
        'Виконання перевіреного оновлення та інспекція статусу ISSU/Install (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact` виводить чітку таблицю по модулях із розмежуванням `non-disruptive` проти `disruptive` та попереджає про вимоги BIOS/EPLD ще до початку інсталяції.',
      comparisonTable: {
        title: 'Режими оновлення NX-OS: безперервний ISSU проти GIR-ізольованого та EPLD/Multi-Step',
        headers: ['Характеристика', 'Безперервний ISSU', 'GIR-ізольоване руйнівне оновлення', 'EPLD / багатокроковий перехід'],
        rows: [
          ['Вимоги до заліза й функцій', 'Сувора підмножина ASIC, платформ і фіч', 'Усі платформи Nexus 9000 та фічі EVPN/Multi-Site', 'Залежить від платформи; EPLD завжди руйнівне'],
          ['Поведінка Control Plane', 'Короткий stateful-перезапуск зі збереженням таймерів', 'Повний перезапуск NX-OS після дренажу GIR на партнера', 'Кілька перезавантажень на кожному кроці NX-OS/EPLD'],
          ['Пересилання Data Plane', 'Мінімальний збій (секунди) за повної сумісності', 'Вузол офлайн 3–8 хв; трафік несе партнер', 'Вузол офлайн на кожен крок; довге вікно CAB'],
          ['Складність відкату', 'Середня (даунгрейд ПЗ може бути руйнівним)', 'Середня (GIR дренаж + повернення на збережений `.bin`)', 'Висока — зміни EPLD/BIOS можуть бути незворотними'],
          ['Рекомендація для EuroForge', 'Сумісні мінорні патчі на парах vPC Leaf', 'BGW (`ALPHA-BGW-01/02`), Spine або заблоковані Leaf', 'Великі стрибки релізів (напр., 9.3/10.2 -> 10.4)']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show install all impact` несподівано повідомляє `Upgrade will be disruptive` на EVPN vPC Leaf',
          causes: [
            'На комутаторі активна несумісна з ISSU функція (напр., EVPN Multi-Site, FEX, PTP або певна шкала маршрутів).',
            'Стрибок між версіями NX-OS перетинає непідтримувану межу ISSU або обовʼязковий патч BIOS/EPLD вимагає холодного скидання.'
          ],
          resolution: [
            'Перевірте колонку `Reason` у виводі `show install all impact` та звірте з Cisco Nexus 9000 Upgrade and ISSU Matrix.',
            'Скасуйте inline ISSU; переплануйте як послідовне обслуговування з GIR (`system mode maintenance` на `ALPHA-LEAF-101`, поки `ALPHA-LEAF-102` тримає трафік).'
          ]
        },
        {
          symptom: '`install all` переривається на передперевірці через брак місця на `bootflash:` або розбіжність `bootvar`',
          causes: [
            'Старі образи NX-OS, дампи пакетів або файли знімків залишили замало вільного місця в `bootflash:` для розпакування.',
            'Поточний вказівник `boot nxos` посилається на видалений або інший файл `.bin`.'
          ],
          resolution: [
            'Виконайте `dir bootflash:` і `show system internal flash`, видаліть застарілі дампи/неактуальні образи (зберігаючи активний `.bin`!).',
            'Повторіть `show install all impact`, щоб переконатися у чистому проходженні передперевірок.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому небезпечно обіцяти CAB, що NX-OS ISSU робить кожне оновлення Nexus 9000 абсолютно без простою?',
          a: 'B1-B2: ISSU підтримується не на всіх платформах Nexus, наборах функцій та переходах між версіями. Деталі Senior: Окремі покоління ASIC, конфігурації EVPN Multi-Site BGW, FEX, великі зміни ядра ОС та обовʼязкові прошивки BIOS/EPLD примусово переводять оновлення в руйнівний режим. Завжди перевіряйте `show install all impact` і Cisco Upgrade & ISSU Matrix до обіцянок hitless-робіт. Уточнення: Що робити, якщо ISSU не підтримується? Дренуйте вузол через GIR і оновлюйте пару послідовно.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що саме перевіряє `show install all impact`, чого оминає прямий запуск `boot nxos` + `reload`?',
          a: 'B1-B2: `show install all impact` перевіряє сумісність, придатність до ISSU, місце на флеші та вплив BIOS/EPLD до внесення будь-яких змін. Деталі Senior: Звичайний `boot nxos` + `reload` пропускає перевірку сумісності фіч/модулів, валідацію EPLD та оркестрацію ISSU, ризикуючи невдалим завантаженням чи синтаксичними помилками конфігурації після рестарту. `install all` атомарно валідує й оновлює змінні завантаження та BIOS за потреби. Уточнення: Чи змінює `show install all impact` стан комутатора? Ні, це команда лише для читання.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час багатокрокового оновлення NX-OS (9.3 -> 10.3 -> 10.4) на `ALPHA-SPINE-01` які незворотні кроки слід винести в реєстр ризиків CAB?',
          a: 'B1-B2: Прошивка EPLD/BIOS, збережений `startup-config` із новим синтаксисом та видалення старих образів унеможливлюють миттєвий відкат. Деталі Senior: Щойно проміжний або цільовий реліз оновлює FPGA EPLD/BIOS чи записує несумісний зі старим ПЗ CLI у `startup-config`, повернення простим `reload` неможливе — потрібен повний регламентний даунгрейд (а частина прошивок FPGA взагалі односторонні). Завжди тримайте старий `.bin` і копію `startup-config` поза пристроєм. Уточнення: Коли виконувати `copy running-config startup-config`? Лише після повної верифікації оновлення.',
          difficulty: 'Senior'
        },
        {
          q: 'На `ALPHA-LEAF-101` (vPC EVPN Leaf) команда `show install all impact` дозволяє `non-disruptive` ISSU, але ви все одно готуєте GIR або перевірку резерву. Чому?',
          a: 'B1-B2: Навіть підтримуваний ISSU може спричинити коротку паузу control plane або натрапити на дефект ПЗ, тож готовність резерву обовʼязкова. Деталі Senior: Під час безперервного ISSU control plane перезапускається, поки ASIC утримують відомі потоки, і таймери graceful restart BGP/OSPF та стан peer-link vPC повинні витримати паузу без збою. Якщо `ALPHA-LEAF-102` несправний або таймери BFD/GR налаштовані хибно, ISSU спричинить збій. Попередня перевірка партнера й готовність GIR захищають SLA. Уточнення: Яка функція затримує підняття портів після швидкого перезавантаження при ініціалізації peer-link? `delay restore`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит придатності до ISSU та планування багатокрокового переходу',
        objectives: [
          'Інтерпретувати вивід `show install all impact`, розрізняючи сумісний ISSU та примусовий руйнівний рестарт',
          'Спроєктувати двокроковий маршрут оновлення з резервом GIR для EuroForge BGW'
        ],
        steps: [
          'Для `ALPHA-BGW-01` на NX-OS 10.2(5)M із `evpn multisite border-gateway 100` і цільовою 10.4(3)F визначте за логікою Cisco Upgrade Matrix необхідність прямого переходу або проміжного кроку 10.3(x).',
          'Опишіть послідовність передпольотних команд (`show boot`, `dir bootflash:`, `show install all impact`) і точне правило зупинки при появі `disruptive`.',
          'Обґрунтуйте, чому `ALPHA-BGW-01` і `ALPHA-BGW-02` ніколи не можна оновлювати одночасно.'
        ]
      }
    },
    {
      title: 'Kwalifikowalność NX-OS ISSU, ograniczenia sprzętowe/funkcyjne, tryb rozruchu i ścieżki wieloetapowe',
      designBrief:
        'Oceniaj rzeczywistą kwalifikowalność NX-OS In-Service Software Upgrade (ISSU) na sprzęcie EuroForge Nexus 9000, rozpoznawaj obowiązkowe granice przestoju i bezpiecznie planuj przejścia wieloetapowe.',
      overview:
        'Inżynierowie często mylą **In-Service Software Upgrade (ISSU)** na Cisco Nexus 9000 z uniwersalnym przyciskiem aktualizacji bez przestoju. W rzeczywistości NX-OS ISSU (`install all nxos bootflash:<image>`) jest **ściśle ograniczone przez generację układu ASIC, obudowę, włączone funkcje oraz różnicę między wersją źródłową i docelową**. Na stałych przełącznikach Nexus 9300 Cloud Scale bezprzerwowy ISSU wykonuje szybki restart control plane przy podtrzymaniu tablic ASIC — jednak włączenie funkcji takich jak EVPN Multi-Site BGW, wybrane topologie vPC/FEX, MPLS/SR czy duże przeskoki jądra zmusza `show install all impact` do ogłoszenia **disruptive upgrade**. Kroki pośrednie i osobne aktualizacje EPLD/BIOS dodatkowo decydują o tym, czy możliwy jest upgrade hitless, czy konieczny jest drenaż GIR węzeł po węźle.',
      keyConcepts: [
        {
          term: 'ISSU zależy od platformy i funkcji — nigdy nie jest uniwersalne',
          detail: 'Bezprzerwowy ISSU na Nexus 9000 wymaga zweryfikowanej generacji ASIC/platformy (np. kwalifikujących się Nexus 9300-EX/FX/FX2/FX3/GX lub 9500 z podwójnym supem) ORAZ braku funkcji blokujących ISSU. FEX, wybrane profile TRM/multicast, rola EVPN Multi-Site BGW czy przeskoki wersji jądra regularnie wykluczają ISSU w `show install all impact`.'
        },
        {
          term: 'Obowiązkowa kontrola wstępna: `show install all impact`',
          detail: 'Nigdy nie uruchamiaj `install all` w ciemno. Polecenie `show install all impact nxos bootflash:<target.bin>` symuluje BIOS, EPLD, zgodność modułów, boot-mode i kwalifikowalność ISSU — podając wprost `non-disruptive` albo `disruptive` dla każdego modułu.'
        },
        {
          term: 'Boot-Mode, EPLD/BIOS i wieloetapowe ścieżki aktualizacji',
          detail: 'Przeskok między odległymi wydaniami NX-OS (np. 9.3(x) -> 10.3(x) -> 10.4(x)) często wymaga wersji pośredniej zgodnie z Cisco Nexus 9000 Upgrade and ISSU Matrix. Dodatkowo aktualizacje BIOS/EPLD (`install epld`) są **zawsze destrukcyjne** i mogą wiązać się z nieodwracalnymi zmianami firmware FPGA.'
        },
        {
          term: 'Enhanced ISSU / Graceful Reload vs prawdziwy bezprzerwowy ISSU',
          detail: 'Gdy bezprzerwowy ISSU nie jest obsługiwany (np. na `ALPHA-BGW-01` z EVPN Multi-Site), zespoły łączą **izolację GIR** (`system mode maintenance`) z sekwencyjną aktualizacją pary redundantnej (`ALPHA-BGW-01`, potem `ALPHA-BGW-02`), aby zachować ciągłość usług mimo restartu węzła.'
        }
      ],
      architectureDetails: [
        {
          title: 'Drzewo decyzyjne aktualizacji EuroForge (ISSU vs Multi-Step vs GIR Reload)',
          detail:
            'Przepływ decyzji ASCII:\n```\n[Check Upgrade & ISSU Matrix: Current -> Target 10.4(x)]\n   |\n   +-- Direct path supported? --NO--> Schedule 2-step hop (e.g., -> 10.3(x) -> 10.4(x))\n   | YES\n   v\n[Run: show install all impact nxos bootflash:<target>]\n   |\n   +-- Reports "non-disruptive" AND zero ISSU-blocking features? \n   |     +-- YES -> Execute ISSU (still drain/backup first; monitor timers)\n   |     +-- NO  -> Disruptive! Must isolate via GIR (system mode maintenance)\n   |                and upgrade redundant pair sequentially (N-1 verified).\n```'
        },
        {
          title: 'Kroki nieodwracalne i kryteria przerwania podczas aktualizacji NX-OS',
          detail:
            'Kluczowe kamienie nieodwracalne obejmują: (1) wgranie nowego firmware EPLD/FPGA lub BIOS uniemożliwiającego powrót do starszych linii NX-OS bez sterowników, (2) zapisanie nowej składni `startup-config` (`copy running-config startup-config`) po aktualizacji oraz (3) usunięcie poprzedniego obrazu `.bin` z `bootflash:`. **Kryteria przerwania**: przerwij PRZED potwierdzeniem `install all`, jeśli `show install all impact` niespodziewanie zmieni wynik z `non-disruptive` na `disruptive`, brakuje miejsca na `bootflash:` dla obu obrazów lub partner HA/vPC jest zdegradowany.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj dokładną ścieżkę w oficjalnej macierzy Cisco Upgrade & ISSU Matrix, utrzymuj w `bootflash:` zarówno bieżący, jak i docelowy obraz NX-OS oraz potwierdź dostęp konsolowy OOB. **Ostrzeżenie o ryzyku**: próba nieobsługiwanego ISSU lub wymuszenie `install all`, gdy `show install all impact` ostrzega przed destrukcyjnym restartem, przerwie ruch control plane i data plane na 3–8 minut — katastrofalnie na nieizolowanym Spine lub BGW.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed aktualizacją na `ALPHA-SPINE-01` lub `ALPHA-LEAF-101` utwórz `checkpoint pre-upg-104` i zachowaj działający obraz NX-OS w `bootflash:`. Jeśli `show install all impact` zawiedzie przed zatwierdzeniem, przerwij bez wpływu na ruch. Gdy ISSU zatrzyma się lub po aktualizacji pojawi się regresja, zdrenuj węzeł przez GIR i wykonaj zaplanowany downgrade (`install all nxos bootflash:<prior.bin>` lub `boot nxos` + `reload`) po sprawdzeniu obsługi downgrade w Upgrade Matrix.'
        }
      ],
      cliTitles: [
        'Ocena wpływu ISSU i zgodności na EuroForge ALPHA-LEAF-101 (Simulated evidence)',
        'Wykonanie zweryfikowanej aktualizacji i sprawdzenie statusu ISSU/Install (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show install all impact` generuje czytelną tabelę per moduł rozróżniającą `non-disruptive` od `disruptive` oraz ostrzega o wymaganiach BIOS/EPLD przed zatwierdzeniem instalacji.',
      comparisonTable: {
        title: 'Tryby aktualizacji NX-OS: bezprzerwowy ISSU vs izolowany GIR vs EPLD/Multi-Step',
        headers: ['Atrybut', 'Bezprzerwowy ISSU', 'Aktualizacja destrukcyjna z GIR', 'EPLD / przejście wieloetapowe'],
        rows: [
          ['Kwalifikacja sprzętu i funkcji', 'Ścisły podzbiór ASIC, platform i funkcji', 'Wszystkie platformy Nexus 9000 oraz funkcje EVPN/Multi-Site', 'Zależnie od platformy; EPLD zawsze destrukcyjne'],
          ['Zachowanie Control Plane', 'Krótki stateful restart z utrzymaniem timerów sąsiedztw', 'Pełny restart NX-OS po zdrenowaniu ruchu przez GIR na partnera', 'Wielokrotne restarty między krokami NX-OS/EPLD'],
          ['Przekazywanie Data Plane', 'Minimalne przycięcie (sekundy) przy zgodności', 'Węzeł offline 3–8 min; partner przenosi ruch', 'Węzeł offline na każdy krok; długie okno CAB'],
          ['Złożoność wycofania', 'Średnia (downgrade bywa destrukcyjny)', 'Średnia (drenaż GIR + powrót do zachowanego `.bin`)', 'Wysoka — zmiany EPLD/BIOS bywają nieodwracalne'],
          ['Zalecenie dla EuroForge', 'Kwalifikujące się łatki minor na parach vPC Leaf', 'BGW (`ALPHA-BGW-01/02`), Spine lub zablokowane Leaf', 'Duże przeskoki wydań (np. 9.3/10.2 -> 10.4)']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show install all impact` nieoczekiwanie zgłasza `Upgrade will be disruptive` na przełączniku EVPN vPC Leaf',
          causes: [
            'Na przełączniku działa funkcja wykluczająca ISSU (np. EVPN Multi-Site, FEX, PTP lub określona skala konfiguracji).',
            'Przeskok między wersjami NX-OS przekracza granicę obsługiwaną przez ISSU lub wymagana poprawka BIOS/EPLD wymusza zimny reset.'
          ],
          resolution: [
            'Sprawdź kolumnę `Reason` w wyniku `show install all impact` i porównaj z Cisco Nexus 9000 Upgrade and ISSU Matrix.',
            'Anuluj inline ISSU; przeplanuj prace jako sekwencyjne okno z GIR (`system mode maintenance` na `ALPHA-LEAF-101`, gdy `ALPHA-LEAF-102` przenosi ruch).'
          ]
        },
        {
          symptom: '`install all` przerywa wstępną weryfikację z powodu braku miejsca w `bootflash:` lub niezgodności `bootvar`',
          causes: [
            'Stare obrazy NX-OS, zrzuty pakietów lub migawki pozostawiły za mało wolnego miejsca w `bootflash:` na rozpakowanie obrazu.',
            'Bieżący wskaźnik `boot nxos` odwołuje się do usuniętego lub niezgodnego pliku `.bin`.'
          ],
          resolution: [
            'Uruchom `dir bootflash:` i `show system internal flash`, usuń stare przechwycenia oraz zbędne starsze obrazy (zostawiając aktywny `.bin`!).',
            'Ponów `show install all impact`, aby potwierdzić przejście kontroli wstępnych przed instalacją.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego niebezpiecznie jest zapewniać CAB, że NX-OS ISSU czyni każdą aktualizację Nexus 9000 całkowicie bezprzestojową?',
          a: 'B1-B2: ISSU nie jest uniwersalnie obsługiwane na wszystkich platformach Nexus, zestawach funkcji ani ścieżkach aktualizacji. Szczegóły Senior: Określone generacje sprzętu, konfiguracje EVPN Multi-Site BGW, FEX, duże przeskoki jądra OS i obowiązkowe aktualizacje BIOS/EPLD wymuszają destrukcyjne restarty. Zawsze sprawdzaj wynik `show install all impact` oraz Cisco Upgrade & ISSU Matrix przed obietnicą trybu hitless. Pytanie uzupełniające: Co zrobić, gdy ISSU nie jest obsługiwane? Zdrenuj węzeł przez GIR i aktualizuj parę sekwencyjnie.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co sprawdza `show install all impact`, a co pomija ręczne użycie `boot nxos` + `reload`?',
          a: 'B1-B2: `show install all impact` weryfikuje zgodność, kwalifikowalność ISSU, przestrzeń flash oraz wpływ BIOS/EPLD przed jakąkolwiek zmianą. Szczegóły Senior: Zwykłe `boot nxos` + `reload` omija kontrolę zgodności funkcji/modułów, walidację EPLD i sekwencjonowanie ISSU, grożąc błędem rozruchu lub parsera konfiguracji po restarcie. `install all` waliduje oraz atomowo aktualizuje zmienne startowe i BIOS w razie potrzeby. Pytanie uzupełniające: Czy `show install all impact` modyfikuje przełącznik? Nie, działa wyłącznie w trybie odczytu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas wieloetapowej aktualizacji NX-OS (9.3 -> 10.3 -> 10.4) na `ALPHA-SPINE-01`, jakie nieodwracalne kroki trzeba wpisać do rejestru ryzyka CAB?',
          a: 'B1-B2: Zapis firmware EPLD/BIOS, zapisanie nowej składni `startup-config` oraz usunięcie starych obrazów uniemożliwiają natychmiastowe cofnięcie. Szczegóły Senior: Gdy wydanie pośrednie lub docelowe zaktualizuje firmware FPGA EPLD/BIOS albo zapisze nieobsługiwane wcześniej polecenia w `startup-config`, powrót przez zwykły `reload` jest niemożliwy — wymaga pełnej procedury downgrade (a część zmian FPGA jest jednokierunkowa). Zawsze utrzymuj stary `.bin` i kopię `startup-config` poza urządzeniem. Pytanie uzupełniające: Kiedy wykonać `copy running-config startup-config`? Dopiero po pozytywnej weryfikacji po aktualizacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Na `ALPHA-LEAF-101` (vPC EVPN Leaf) `show install all impact` dopuszcza `non-disruptive` ISSU, ale mimo to planujesz GIR lub walidację redundancji. Dlaczego?',
          a: 'B1-B2: Nawet obsługiwane ISSU może wprowadzić krótką przerwę control plane lub trafić na błąd oprogramowania, więc gotowość zapasu jest obowiązkowa. Szczegóły Senior: Podczas bezprzerwowego ISSU control plane restartuje się, gdy ASIC nadal przekazują znane przepływy, a timery graceful restart BGP/OSPF i stan peer-link vPC muszą przetrwać bez przerwania. Jeśli `ALPHA-LEAF-102` ma usterkę lub timery BFD/GR są źle dobrane, ISSU nadal wywoła awarię. Kontrola partnera i gotowość GIR chronią SLA. Pytanie uzupełniające: Która funkcja opóźnia podniesienie portów po szybkim restarcie podczas inicjalizacji peer-link? `delay restore`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt kwalifikacji ISSU i planowanie ścieżki wieloetapowej',
        objectives: [
          'Zinterpretować wynik `show install all impact`, rozdzielając kwalifikowany ISSU od wymuszonego restartu',
          'Zaprojektować dwuetapową ścieżkę aktualizacji z rezerwą GIR dla EuroForge BGW'
        ],
        steps: [
          'Dla `ALPHA-BGW-01` na NX-OS 10.2(5)M z `evpn multisite border-gateway 100` celującego w 10.4(3)F ustal według logiki Cisco Upgrade Matrix, czy wymagany jest krok bezpośredni, czy pośredni 10.3(x).',
          'Zredaguj przedstartową sekwencję CLI (`show boot`, `dir bootflash:`, `show install all impact`) i wskaż dokładny warunek przerwania przy pojawieniu się `disruptive`.',
          'Uzasadnij, dlaczego `ALPHA-BGW-01` i `ALPHA-BGW-02` nigdy nie mogą być aktualizowane równolegle.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-lc-prechecks-integrity
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-prechecks-integrity',
    {
      title: 'Передзмінні контрольні ворота: вільне місце Flash, перевірка SHA-512/MD5, матриця сумісності та Release Notes',
      designBrief:
        'Запровадьте детерміновані ворота перевірки на комутаторах EuroForge та `ND-CLUSTER-01`, щоб пошкоджені образи, переповнені розділи bootflash і відомі дефекти з Release Notes ніколи не потрапляли в активне вікно змін.',
      overview:
        'Більшість провальних вікон обслуговування NX-OS закладаються **ще до першого перезавантаження** — коли інженер пропускає перевірку запасу `bootflash:`, копіює обрізаний файл `.bin` без криптографічної звірки або ігнорує застереження в Release Notes щодо EVPN Multi-Site чи vPC. Передзмінні контрольні ворота перетворюють підготовку на повторюваний, аудитований конвеєр у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`. Кожен образ-кандидат, завантажений локально або через `ND-CLUSTER-01` (NDFC Image Management), мусить пройти чотири обовʼязкові перевірки: бюджет памʼяті (`bootflash:` + `/var/tmp`), звірку цілісності SHA-512/MD5 із офіційними хешами Cisco, перевірку Upgrade Matrix і дефектів DDTS у Release Notes та зняття живого базового стану control plane і заліза.',
      keyConcepts: [
        {
          term: 'Бюджет флеш-памʼяті та розділу `/var`',
          detail: 'Під час `install all` NX-OS розпаковує ядро й rootfs у RAM/flash. Перевірка `dir bootflash:` і `show system internal flash` гарантує достатній запас під новий образ, збережений `.bin` для відкату та тимчасові файли розпакування (ніколи не видаляйте поточно завантажений образ!).'
        },
        {
          term: 'Криптографічна перевірка образу (SHA-512 проти MD5)',
          detail: 'Обірване передавання через SCP/HTTPS призводить до критичних збоїв завантаження. Перевіряйте `show file bootflash:<image.bin> sha512sum` (пріоритетна криптостійкість проти підміни) та `md5sum` із даними Cisco Software Download **до** відкриття вікна змін.'
        },
        {
          term: 'Матриця сумісності та аудит відомих багів DDTS у Release Notes',
          detail: 'Кожен точковий реліз (напр., `10.4(3)F`) має власні Cisco Release Notes із переліком Open Caveats, Resolved Bugs та обмежень оптики/апаратури. Звірка фіч EuroForge (EVPN Multi-Site, vPC, TRM, оптика 400G, сумісність із версією NDFC) відловлює критичні баги DDTS до схвалення CAB.'
        },
        {
          term: 'Підготовка образів і передперевірка через NDFC (`ND-CLUSTER-01`)',
          detail: 'У керованих контролером фабриках `ND-CLUSTER-01` розкладає образи на `ALPHA-LEAF-101..104` та виконує паралельні передперевірки ISSU і сховища, але інженери все одно самостійно звіряють `show module`, `show environment` та `show bgp l2vpn evpn summary`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чотирьохетапний конвеєр передзмінних воріт у EuroForge',
          detail:
            'ASCII-конвеєр воріт:\n```\n[Gate 1: Matrix & DDTS] -> Confirm 10.3->10.4 path, NDFC support, & zero Sev-1/2 bugs\n         |\n[Gate 2: Flash Budget]  -> dir bootflash: + show system internal flash (>= 2x image size free)\n         |\n[Gate 3: Crypto Hash]   -> show file bootflash:<img.bin> sha512sum == Cisco.com SHA-512\n         |\n[Gate 4: Baseline]      -> show module / environment / vpc / bgp evpn / install all impact\n```'
        },
        {
          title: 'Готовність апаратури, оптики та живлення/охолодження',
          detail:
            'Комутатор із несправним БЖ, деградованим вентилятором, перегрівом ASIC або нещільною платою ніколи не має йти в планове оновлення ПЗ. Перезавантаження заліза, яке вже має апаратні помилки, ризикує не пройти POST при циклі живлення чи розгоні кулерів на 100%.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: виконайте всі чотири етапи мінімум за 24 години до відкриття вікна CAB (`T-24h`) і повторно перевірте Gate 4 у момент `T-0`. **Критерії зупинки**: зупиняйте негайно, якщо SHA-512 не збігається побайтово, якщо `/bootflash` або `/mnt/pss` заповнені >85%, якщо відкритий caveat впливає на активні фічі EuroForge або `show module` показує стан відмінний від `ok`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Передперевірки працюють лише на читання й не впливають на трафік; при провалі будь-яких воріт видаляйте лише застарілі несуттєві файли (старі дампи, образи старіші за `N-1`, старі архіви tech-support), залишаючи активний `.bin` недоторканим, перезалийте пошкоджені файли через перевірений SCP/HTTPS і перенесіть вікно без жодного впливу на продакшн.'
        },
        { term: 'Детермінований відкат (Rollback)', title: 'Детермінований відкат (Rollback)', detail: 'Відкат (rollback): якщо перевірка SHA-512, вільного місця `bootflash:` або `install all impact` не пройдена, скасуйте вікно змін і видаліть завантажений образ без впливу на трафік.' }
      ],
      cliTitles: [
        'Перевірка місткості Flash, активного образу та хешів SHA-512/MD5 (Simulated evidence)',
        'Зняття базового стану заліза, живлення й EVPN перед вікном обслуговування (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system internal flash` підтверджує вільний резерв у `bootflash:` та `/var/tmp`, `sha512sum` дослівно збігається з контрольним хешем Cisco, `show cores` порожній, а базові стани EVPN/NVE/vPC чисті перед початком робіт.',
      comparisonTable: {
        title: 'Контрольний список передзмінних воріт і жорсткі пороги зупинки',
        headers: ['Контрольні ворота', 'Основна перевірка NX-OS / NDFC', 'Критерій проходження', 'Тригер жорсткої зупинки'],
        rows: [
          ['Запас сховища', '`dir bootflash:` і `show system internal flash`', 'Місце для активного `.bin` + нового `.bin` + розпакування', 'Bootflash або `/var/tmp` >85%; бракує активного `.bin`'],
          ['Цілісність образу', '`show file ... sha512sum` і `md5sum`', '100% побайтовий збіг із таблицею релізу Cisco', 'Будь-яка розбіжність хешу або обрив передачі'],
          ['Матриця й DDTS', 'Upgrade Matrix + Release Notes + матриця NDFC', 'Прямий/поетапний шлях підтверджено; 0 Sev-1/2 багів', 'Непідтримуваний шлях, розбіжність NDFC або активний баг'],
          ['Стан заліза', '`show module`, `show environment`, `show cores`', 'Усі модулі `ok`, БЖ/кулери в нормі, 0 core-дампів', 'Свіжі crash cores, відмова БЖ або деградована плата'],
          ['Резервування фабрики', '`show vpc`, `show bgp l2vpn evpn summary`', 'Обидва партнери vPC справні; усі Spine/BGW `Established`', 'Деградований партнер (уже втрачено `N-1`)']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show system internal flash` показує ~95% зайнятості `/var/sysmgr` чи `/bootflash` навіть після видалення старих `.bin`',
          causes: [
            'Приховані чи забуті core-дампи, ротовані архіви `tech-support` або захоплення пакетів у `bootflash:/vdc_1` чи `/logflash` займають місце.',
            'Кілька попередніх знімків NX-OS або налагоджувальних логів накопичилися за місяці.'
          ],
          resolution: [
            'Перевірте підкаталоги командами `dir bootflash:/` і `show cores`; перенесіть потрібні core-файли на сервер і приберіть застарілі дампи.',
            'Ніколи не видаляйте поточний активний образ `boot nxos`; повторно перевірте `show system internal flash` перед завантаженням нового.'
          ]
        },
        {
          symptom: 'Хеш `show file bootflash:nxos64-cs.10.4.3.F.bin sha512sum` не збігається зі значенням на Cisco Software Center',
          causes: [
            'Передавання через SCP/SFTP або HTTP було обірване чи пошкоджене, або завантажено не той варіант платформи (`32-bit` проти `64-bit` `nxos64-cs`).',
            'Проміжний проксі кешував або змінив потік завантаження.'
          ],
          resolution: [
            'Негайно видаліть пошкоджений файл (`delete bootflash:nxos64-cs.10.4.3.F.bin no-prompt`), щоб виключити його випадкове завантаження.',
            'Повторно завантажте точний бінарник із Cisco, звірте SHA-512 на jump-хості, перенесіть на `bootflash:` і звірте ще раз на комутаторі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ніколи не можна видаляти поточно запущений файл NX-OS `.bin` із `bootflash:`, щоб звільнити місце під новий образ?',
          a: 'B1-B2: Видалення активного образу позбавляє вас локального резерву, якщо оновлення перерветься або знадобиться терміновий даунгрейд. Деталі Senior: Якщо новий образ не пройде перевірку, викличе критичний баг після рестарту чи вимагатиме відкату, `boot nxos` потребує попереднього перевіреного `.bin` на `bootflash:`. Без нього відновлення змусить піднімати TFTP/USB/loader через OOB-порт, перетворюючи 10-хвилинний відкат на годинний простій. Уточнення: Які файли безпечно видаляти? Старі бінарники `N-2`, давні архіви `tech-support` і старі pcap-дампи.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому під час перевірки образів NX-OS на комутаторах EuroForge перевага надається `sha512sum`, а не лише `md5sum`?',
          a: 'B1-B2: MD5 добре виявляє випадкові збої передавання, тоді як SHA-512 забезпечує криптографічний захист від навмисної підміни. Деталі Senior: Хоча MD5 ловить обірвані копії SCP, його колізійна стійкість зламана. Перевірка SHA-512 за офіційним порталом Cisco гарантує як цілісність каналу, так і автентичність бінарника між серверами підготовки та `ND-CLUSTER-01`. Уточнення: Яка команда NX-OS обчислює SHA-512 безпосередньо на комутаторі? `show file bootflash:<filename> sha512sum`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому окрім Release Notes самого NX-OS потрібно звіряти матрицю сумісності NDFC (`ND-CLUSTER-01`)?',
          a: 'B1-B2: Оновлення комутатора до версії NX-OS, яку ще не підтримує NDFC, ламає контроль відповідності шаблонів, телеметрію й автоматизацію. Деталі Senior: NDFC спирається на конкретний синтаксис CLI NX-OS, схеми NX-API та моделі телеметрії; переведення комутаторів на новітній 10.4(x) до оновлення `ND-CLUSTER-01` часто породжує хибні тривоги `Out-of-Sync` або блокує розгортання VRF/мереж. Завжди узгоджуйте матрицю NDFC-to-NX-OS заздалегідь. Уточнення: Що зазвичай оновлюють спершу у фабриці під керуванням NDFC? Звірте матрицю NDFC — типово спершу оновлюється NDFC до версії, що підтримує цільовий NX-OS.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час передперевірок `T-0` на `ALPHA-SPINE-02` команда `show cores` показує дамп `bgp` триденної давності, хоча зараз BGP працює. Чи продовжувати оновлення?',
          a: 'B1-B2: Поставте на паузу й розслідуйте — незʼясований свіжий збій свідчить про нестабільність або активний баг, здатний загостритися при перезавантаженні. Деталі Senior: Проаналізуйте час збою, звірте стек із базою DDTS поточного релізу та підтвердьте, чи усуває цільова версія NX-OS саме цей дефект. Ніколи не вважайте вузол із нерозслідуваним core-дампом достатньо надійним для режиму `N-1` під час обслуговування партнера. Уточнення: Який крок зберігає докази збою перед очищенням флешу? Скопіювати core-файл через SCP для аналізу в Cisco TAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит підготовки образів і тренування воріт зупинки для EuroForge',
        objectives: [
          'Перевірити розділи флешу, контрольну суму й базовий стан заліза перед обслуговуванням',
          'Розпізнати приховані відмови передперевірок, що вимагають зупинки до перезавантаження'
        ],
        steps: [
          'Проаналізуйте симульовані виводи `dir bootflash:` і `show system internal flash` на `ALPHA-LEAF-104` та розрахуйте мінімальний резерв місця для одночасного зберігання бінарників 10.3(x) і 10.4(x).',
          'Порівняйте процеси верифікації `md5sum` проти `sha512sum` і поясніть, чому перевірка в `ND-CLUSTER-01` не скасовує звірки на самому комутаторі.',
          'Складіть чекліст Go/No-Go із 5 пунктів, який блокує `install all`, якщо `show cores` виявляє свіжий збій BGP.'
        ]
      }
    },
    {
      title: 'Bramki walidacji przed utrzymaniem: pamięć Flash, weryfikacja SHA-512/MD5, macierz zgodności i Release Notes',
      designBrief:
        'Wymuś deterministyczne bramki walidacji na przełącznikach EuroForge oraz `ND-CLUSTER-01`, aby uszkodzone obrazy, pełne partycje bootflash i znane błędy z Release Notes nigdy nie trafiły do aktywnego okna zmian.',
      overview:
        'Większość nieudanych okien serwisowych NX-OS ponosi porażkę **jeszcze przed pierwszym restartem** — bo inżynier pominął kontrolę zapasu `bootflash:`, skopiował urwany plik `.bin` bez kontroli kryptograficznej albo zignorował zastrzeżenia Release Notes dotyczące EVPN Multi-Site czy vPC. Bramki walidacji przed zmianą zamieniają doraźne przygotowania w powtarzalny, audytowalny proces w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`. Każdy obraz kandydat, dostarczony lokalnie lub przez `ND-CLUSTER-01` (NDFC Image Management), musi przejść cztery twarde bramki: zapas miejsca (`bootflash:` + `/var/tmp`), zgodność sumy SHA-512/MD5 z sumami Cisco, przegląd Upgrade Matrix i błędów DDTS w Release Notes oraz żywe bazowe odczyty control plane i sprzętu.',
      keyConcepts: [
        {
          term: 'Budżet pamięci Flash oraz partycji `/var`',
          detail: 'Podczas `install all` NX-OS wypakowuje jądro i rootfs do RAM/flash. Sprawdzenie `dir bootflash:` oraz `show system internal flash` gwarantuje miejsce na nowy obraz, zachowany `.bin` do wycofania i pliki tymczasowe (nigdy nie usuwaj aktualnie uruchomionego obrazu!).'
        },
        {
          term: 'Kryptograficzna weryfikacja obrazu (SHA-512 vs MD5)',
          detail: 'Przerwane transfery SCP/HTTPS powodują ciche błędy rozruchu. Zweryfikuj `show file bootflash:<image.bin> sha512sum` (preferowana odporność na manipulację) oraz `md5sum` z oficjalną sumą Cisco Software Download **przed** otwarciem okna zmian.'
        },
        {
          term: 'Macierz zgodności i przegląd błędów DDTS w Release Notes',
          detail: 'Każde wydanie punktowe (np. `10.4(3)F`) ma własne Cisco Release Notes opisujące Open Caveats, Resolved Bugs oraz ograniczenia sprzętu/optyki. Krzyżowe sprawdzenie funkcji EuroForge (EVPN Multi-Site, vPC, TRM, optyka 400G, wersja NDFC) wyłapuje krytyczne defekty DDTS przed zgodą CAB.'
        },
        {
          term: 'Dystrybucja obrazów i wstępne testy w NDFC (`ND-CLUSTER-01`)',
          detail: 'W fabrykach zarządzanych przez kontroler `ND-CLUSTER-01` dystrybuuje obrazy na `ALPHA-LEAF-101..104` i wykonuje równoległe testy ISSU/miejsca, ale inżynierowie nadal niezależnie audytują `show module`, `show environment` oraz `show bgp l2vpn evpn summary`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Czterobramkowy potok przygotowania przed zmianą w EuroForge',
          detail:
            'Potok bramek ASCII:\n```\n[Gate 1: Matrix & DDTS] -> Confirm 10.3->10.4 path, NDFC support, & zero Sev-1/2 bugs\n         |\n[Gate 2: Flash Budget]  -> dir bootflash: + show system internal flash (>= 2x image size free)\n         |\n[Gate 3: Crypto Hash]   -> show file bootflash:<img.bin> sha512sum == Cisco.com SHA-512\n         |\n[Gate 4: Baseline]      -> show module / environment / vpc / bgp evpn / install all impact\n```'
        },
        {
          title: 'Gotowość sprzętu, optyki i środowiska zasilania/chłodzenia',
          detail:
            'Przełącznik z uszkodzonym zasilaczem, zdegradowanym wentylatorem, przegrzanym ASIC lub niestabilną kartą liniową nigdy nie powinien wchodzić w okno aktualizacji oprogramowania. Restart sprzętu z istniejącą usterką grozi niepowodzeniem POST przy cyklu zasilania lub rozpędzeniu wentylatorów do 100%.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: wykonaj wszystkie cztery bramki minimum 24 godziny przed startem okna CAB (`T-24h`) i powtórz Gate 4 w chwili `T-0`. **Kryteria przerwania**: przerwij natychmiast, jeśli SHA-512 nie zgadza się co do bajta, gdy `/bootflash` lub `/mnt/pss` przekracza >85% zajętości, gdy otwarty caveat dotyka aktywnych funkcji EuroForge lub `show module` zgłasza stan inny niż `ok`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Kontrole wstępne są wyłącznie do odczytu i bezwpływowe; jeśli któraś bramka zawiedzie, usuń wyłącznie zbędne stare pliki (stare przechwycenia pakietów, obrazy starsze niż `N-1`, stare paczki tech-support), zachowując aktywny `.bin`, prześlij ponownie uszkodzony obraz przez zweryfikowane SCP/HTTPS i przesuń okno bez żadnego wpływu na produkcję.'
        },
        { term: 'Deterministyczne wycofanie (Rollback)', title: 'Deterministyczne wycofanie (Rollback)', detail: 'Wycofanie (rollback): w razie błędu sumy SHA-512, miejsca w `bootflash:` lub `install all impact` anuluj okno serwisowe i usuń wgrany obraz bez wpływu na ruch produkcyjny.' }
      ],
      cliTitles: [
        'Weryfikacja miejsca Flash, aktywnego obrazu i sum SHA-512/MD5 (Simulated evidence)',
        'Zebranie bazowego stanu sprzętu, zasilania i EVPN przed oknem serwisowym (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system internal flash` potwierdza wolny zapas na `bootflash:` i `/var/tmp`, `sha512sum` zgadza się dokładnie z sumą wydania Cisco, `show cores` jest puste, a bazowe stany EVPN/NVE/vPC są czyste przed otwarciem okna zmian.',
      comparisonTable: {
        title: 'Lista kontrolna bramek wstępnych i twarde progi przerwania',
        headers: ['Bramka walidacji', 'Podstawowe polecenie NX-OS / NDFC', 'Kryterium zaliczenia', 'Wyzwalacz twardego przerwania'],
        rows: [
          ['Zapas pamięci', '`dir bootflash:` i `show system internal flash`', 'Miejsce na aktywny `.bin` + docelowy `.bin` + rozpakowanie', 'Bootflash lub `/var/tmp` >85%; brak aktywnego `.bin`'],
          ['Integralność obrazu', '`show file ... sha512sum` i `md5sum`', '100% zgodności co do bajta z tabelą Cisco', 'Dowolna niezgodność sumy lub przerwany transfer'],
          ['Macierz i DDTS', 'Upgrade Matrix + Release Notes + macierz NDFC', 'Ścieżka bezpośrednia/etapowa potwierdzona; 0 błędów Sev-1/2', 'Nieobsługiwana ścieżka, konflikt NDFC lub trafiony błąd'],
          ['Zdrowie sprzętu', '`show module`, `show environment`, `show cores`', 'Wszystkie moduły `ok`, zasilacze/wentylatory sprawne, 0 core', 'Świeże zrzuty crash, awaria PSU lub karty liniowej'],
          ['Redundancja fabryki', '`show vpc`, `show bgp l2vpn evpn summary`', 'Obaj partnerzy vPC zdrowi; wszystkie Spine/BGW `Established`', 'Zdegradowany partner (utracone już `N-1`)']
        ]
      },
      troubleshooting: [
        {
          symptom: '`show system internal flash` wykazuje ~95% zajętości `/var/sysmgr` lub `/bootflash` mimo usunięcia starych plików `.bin`',
          causes: [
            'Ukryte lub zapomniane zrzuty core, zrotowane archiwa `tech-support` albo zrzuty pakietów w `bootflash:/vdc_1` lub `/logflash` zajmują miejsce.',
            'Kilkumiesięczne nagromadzenie starych migawek NX-OS i logów debugowania.'
          ],
          resolution: [
            'Sprawdź podkatalogi przez `dir bootflash:/` i `show cores`; skopiuj potrzebne zrzuty core poza urządzenie i usuń przestarzałe pliki.',
            'Nigdy nie usuwaj bieżącego aktywnego obrazu `boot nxos`; zweryfikuj miejsce przez `show system internal flash` przed kopiowaniem.'
          ]
        },
        {
          symptom: '`show file bootflash:nxos64-cs.10.4.3.F.bin sha512sum` nie zgadza się z wartością z Cisco Software Center',
          causes: [
            'Transfer SCP/SFTP lub HTTP został przerwany/uszkodzony albo pobrano niewłaściwy wariant platformy (`32-bit` vs `64-bit` `nxos64-cs`).',
            'Pośredniczące proxy zbuforowało lub zmodyfikowało strumień pobierania.'
          ],
          resolution: [
            'Natychmiast usuń uszkodzony plik (`delete bootflash:nxos64-cs.10.4.3.F.bin no-prompt`), aby wykluczyć przypadkowy rozruch.',
            'Pobierz ponownie właściwy plik binarny z Cisco, zweryfikuj SHA-512 na hoście przesiadkowym, skopiuj na `bootflash:` i sprawdź na przełączniku.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nigdy nie należy usuwać aktualnie działającego pliku NX-OS `.bin` z `bootflash:`, aby zrobić miejsce na nowy obraz?',
          a: 'B1-B2: Usunięcie działającego obrazu pozbawia Cię lokalnej ścieżki powrotu, gdy aktualizacja zawiedzie lub konieczny będzie natychmiastowy downgrade. Szczegóły Senior: Jeśli nowy obraz nie przejdzie weryfikacji, wywoła błąd po restarcie lub wymaga wycofania, `boot nxos` potrzebuje poprzedniego sprawdzonego `.bin` w `bootflash:`. Bez niego odzyskiwanie wymusza TFTP/USB/loader przez port OOB, wydłużając 10-minutowy powrót do godzinnego przestoju. Pytanie uzupełniające: Które pliki można bezpiecznie usunąć? Stare obrazy `N-2`, przestarzałe archiwa `tech-support` i stare pliki pcap.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przy walidacji obrazów NX-OS na przełącznikach EuroForge preferuje się `sha512sum` zamiast samego `md5sum`?',
          a: 'B1-B2: MD5 wykrywa przypadkowe błędy transferu, natomiast SHA-512 zapewnia kryptograficzną odporność na celową manipulację. Szczegóły Senior: Choć MD5 wychwytuje urwane transfery SCP, jest kryptograficznie złamane pod kątem kolizji. Weryfikacja SHA-512 z oficjalnego portalu Cisco gwarantuje zarówno integralność przesyłu, jak i autentyczność binarki między serwerem pośrednim a `ND-CLUSTER-01`. Pytanie uzupełniające: Jakie polecenie NX-OS liczy SHA-512 bezpośrednio na przełączniku? `show file bootflash:<filename> sha512sum`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego oprócz Release Notes samego NX-OS trzeba sprawdzać macierz zgodności NDFC (`ND-CLUSTER-01`)?',
          a: 'B1-B2: Aktualizacja przełącznika do wydania NX-OS nieobsługiwanego przez NDFC psuje zgodność szablonów, telemetrię i automatyczne wdrażanie. Szczegóły Senior: NDFC opiera się na konkretnej składni CLI NX-OS, schematach NX-API i modelach telemetrii; podniesienie przełączników do świeżego 10.4(x) przed aktualizacją `ND-CLUSTER-01` często generuje fałszywe alarmy `Out-of-Sync` lub blokuje push sieci/VRF. Zawsze najpierw dopasuj macierz NDFC-to-NX-OS. Pytanie uzupełniające: Co zazwyczaj aktualizuje się najpierw w fabryce NDFC? Sprawdź macierz NDFC — zwykle najpierw NDFC do wersji obsługującej docelowy NX-OS.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas kontroli wstępnej `T-0` na `ALPHA-SPINE-02` polecenie `show cores` ujawnia zrzut `bgp` sprzed 3 dni, choć obecnie BGP działa. Czy kontynuować aktualizację?',
          a: 'B1-B2: Wstrzymaj prace i zbadaj przyczynę — niewyjaśniony świeży zrzut wskazuje na niestabilność lub aktywny błąd, który może nasilić się po restarcie. Szczegóły Senior: Sprawdź znacznik czasu, porównaj ślad stosu z listą DDTS obecnego wydania i potwierdź, czy docelowy NX-OS jednoznacznie usuwa ten błąd. Nigdy nie zakładaj, że węzeł z nierozwiązanym core dumpem wytrzyma tryb `N-1` podczas prac na partnerze. Pytanie uzupełniające: Jak zabezpieczyć dowody awarii przed czyszczeniem flash? Skopiować plik core przez SCP do analizy Cisco TAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt przygotowania obrazów i ćwiczenie bramek przerwania dla EuroForge',
        objectives: [
          'Zweryfikować partycje flash, sumy kontrolne i bazowy stan sprzętu przed oknem prac',
          'Wykryć ukryte niespełnione warunki wstępne wymagające przerwania przed restartem'
        ],
        steps: [
          'Przeanalizuj symulowane wyjścia `dir bootflash:` oraz `show system internal flash` na `ALPHA-LEAF-104` i oblicz minimalny zapas potrzebny do jednoczesnego utrzymania binarki 10.3(x) i 10.4(x).',
          'Porównaj procedury weryfikacji `md5sum` i `sha512sum` oraz wyjaśnij, dlaczego kontrola w `ND-CLUSTER-01` nie zwalnia z weryfikacji na samym przełączniku.',
          'Przygotuj 5-punktową listę kontrolną Go/No-Go blokującą `install all`, gdy `show cores` zgłasza niedawny crash BGP.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-lc-rollback-vs-downgrade
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-rollback-vs-downgrade',
    {
      title: 'Checkpoint/Rollback конфігурації проти даунгрейду ПЗ NX-OS, перезавантаження та оркестрації контролера',
      designBrief:
        'Обирайте точний механізм відновлення під кожен сценарій відмови в EuroForge — розрізняючи атомарний відкат конфігурації, перезавантаження до `startup-config`, даунгрейд бінарника та узгодження намірів NDFC без конфліктів синхронізації.',
      overview:
        'Під тиском інциденту інженери нерідко плутають **відкат конфігурації** з **даунгрейдом ПЗ** або **перезавантаженням** — марнуючи критичні хвилини чи поглиблюючи збій. Cisco NX-OS надає чотири різні площини відновлення: (1) `checkpoint` + `rollback running-config` обчислює різницю конфігів і повертає CLI-стан за секунди **без рестарту**, (2) `reload` без попереднього `copy r s` скидає незбережені помилки `running-config` назад до `startup-config` ціною перезавантаження шасі, (3) **даунгрейд ПЗ NX-OS** (`install all nxos bootflash:<prior.bin>`) повертає сам бінарник ОС (часто руйнівний і обмежений незворотними змінами EPLD/схеми), а (4) **оркестрація NDFC (`ND-CLUSTER-01`)** штовхає декларативні шаблони — які здатні тихо **перезаписати** ручний аварійний CLI-відкат, якщо реконсиліація лишається активною!',
      keyConcepts: [
        {
          term: 'NX-OS `checkpoint` та `rollback running-config` (лише конфіг, без перезавантаження)',
          detail: 'Команда `checkpoint <name>` фіксує атомарний знімок `running-config`. Виклик `rollback running-config checkpoint <name> atomic` застосовує лише мінімальну дельту для повернення попереднього CLI-стану без рестарту — проте не відкочує версію ОС чи прошивку FPGA/EPLD.'
        },
        {
          term: 'Енергозалежний `running-config` проти `reload` до `startup-config`',
          detail: 'Якщо зміна заблокувала OOB-керування чи підвісила процес, а `copy running-config startup-config` **не** виконувалося, `reload` чисто повертає збережений `startup-config`. Враховуйте 3–8 хв простою та золоте правило: ніколи не зберігайте `running-config` до повної верифікації.'
        },
        {
          term: 'Даунгрейд бінарного ПЗ NX-OS і незворотні межі',
          detail: 'Повернення з 10.4(3)F назад на 10.3(x) вимагає `show install all impact nxos bootflash:<old.bin>` і `install all`. Даунгрейди зазвичай **руйнівні**, блокуються за наявності нових команд у `running-config` і не здатні автоматично повернути односторонні прошивки EPLD/BIOS.'
        },
        {
          term: 'Синхронізація NDFC (`ND-CLUSTER-01`) проти аварійного CLI-відкату',
          detail: 'Якщо `ALPHA-LEAF-101` керується `ND-CLUSTER-01`, ручний відкат через CLI `rollback` залишає хибний намір у базі NDFC — NDFC показує `Out-of-Sync` і під час наступного деплою здатен повторно накатити зламану конфігурацію, доки намір не буде відкочено в самому NDFC (або комутатор не переведено в maintenance/заморожено).'
        }
      ],
      architectureDetails: [
        {
          title: 'Чотири механізми відновлення, зіставлені з масштабом збою',
          detail:
            'ASCII-карта вибору відновлення:\n```\nFailure Scope                 -> Correct Recovery Mechanism\n------------------------------------------------------------------------\nBad BGP/EVPN/VRF CLI edit     -> rollback running-config checkpoint <name> atomic\nWedged CLI / lost MGMT (unsaved)-> reload (reverts to startup-config)\nNX-OS 10.4 bug post-upgrade   -> GIR drain + install all nxos bootflash:<10.3.bin>\nNDFC bad policy/network push  -> Revert intent in ND-CLUSTER-01 & Deploy (not CLI-only!)\n```'
        },
        {
          title: 'Незворотні кроки та критерії зупинки',
          detail:
            'Незворотні дії: (1) перезапис `startup-config` через `copy r s` до перевірки знищує відкат через перезавантаження, (2) оновлення EPLD/FPGA або BIOS можуть забороняти даунгрейд до старіших NX-OS без підтримки нового заліза, (3) оновлення схеми/БД `ND-CLUSTER-01` не відкочується тривіально без відновлення передзмінних бекапів ВМ/кластера. **Критерії зупинки**: зупиняйте передполіт даунгрейду, якщо `show install all impact` виявляє нові непідтримувані фічі в `running-config` — спершу видаліть їх.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перед кожною зміною створюйте `checkpoint pre-change` І архівуйте `show running-config` поза комутатором; використовуйте запобіжники `system mode maintenance timeout` де доречно. **Попередження про ризик**: запуск `rollback running-config` із `best-effort` замість `atomic` може залишити частково застосовану зламану конфігурацію; натомість `atomic` чисто перериває відкат при помилці хоча б одного рядка.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Для змін конфігурації: перевірте `show diff rollback-patch checkpoint pre-change` до запуску `rollback running-config checkpoint pre-change atomic`. Для змін під контролем NDFC: відкотіть політику/намір у `ND-CLUSTER-01` (або призупиніть автосинхронізацію під час CLI-аварії), щоб контролер і комутатор зійшлися в одному стані. Для даунгрейду ОС: спершу ізолюйте через GIR, перевірте SHA-512 старого образу на `bootflash:` і виконайте `install all`.'
        }
      ],
      cliTitles: [
        'Створення checkpoint, попередній перегляд різниці та атомарний rollback (Simulated evidence)',
        'Передперевірка та запуск даунгрейду ПЗ NX-OS після дренажу GIR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show diff rollback-patch` виводить точні зворотні команди CLI до виконання, `rollback ... atomic` відновлює `running-config` без перезавантаження, а `show install all impact` сигналізує про команди рівня 10.4, які блокували б чистий даунгрейд до 10.3(x).',
      comparisonTable: {
        title: 'Порівняння засобів відновлення: Checkpoint Rollback проти Reload, Binary Downgrade і NDFC',
        headers: ['Вимір', 'Checkpoint / Rollback конфігурації', 'Reload (незбережений running)', 'Даунгрейд бінарника NX-OS', 'Повторний деплой NDFC (`ND-CLUSTER-01`)'],
        rows: [
          ['Що саме відкочується', 'Лише дельта CLI у `running-config`', 'Увесь енергозалежний `running-config` -> `startup-config`', 'Ядро ОС, системні бінарники й драйвери', 'Декларативні шаблони й наміри по фабриці'],
          ['Вплив на сервіс', 'Hitless / лише перезбіжність змінених параметрів', 'Повний простій шасі (3–8 хв)', 'Зазвичай руйнівний рестарт (3–8 хв)', 'Мінімальне оновлення конфігу (якщо без рестарту)'],
          ['Відкочує версію NX-OS?', 'Ні', 'Ні (якщо `bootvar` не змінювали вручну)', 'Так', 'Ні (образами керує NDFC SWIM окремо)'],
          ['Відкочує EPLD / FPGA?', 'Ні', 'Ні', 'Зазвичай ні (часто односторонні)', 'Ні'],
          ['Ризик розбіжності з контролером', 'Високий, якщо намір у NDFC не змінено', 'Високий, якщо NDFC повторно накотить старий намір', 'Середній (звірте матрицю NDFC-to-NX-OS)', 'Нульовий дрейф — NDFC лишається джерелом істини']
        ]
      },
      troubleshooting: [
        {
          symptom: '`rollback running-config checkpoint pre-change atomic` завершується помилкою й переривається',
          causes: [
            'Було вимкнено базову функцію (`feature bgp` або `feature nv overlay`) чи змінено тип порту (`switchport` / `no switchport`) у порядку, який атомарний відкат не здатен обернути за один прохід.',
            'Інший користувач або NDFC утримує блокування конфігураційної сесії.'
          ],
          resolution: [
            'Перегляньте `show diff rollback-patch checkpoint pre-change running-config`, щоб знайти конфліктну залежність (напр., видалення VRF до видалення його SVI).',
            'Усуньте блокуючу залежність вручну або обережно застосуйте `rollback ... best-effort` із подальшою покроковою перевіркою `show running-config`.'
          ]
        },
        {
          symptom: 'Після аварійного CLI-відкату на `ALPHA-LEAF-101` зламана політика BGP знову зʼявляється через 15 хвилин',
          causes: [
            '`ND-CLUSTER-01` (NDFC) виявив розбіжність `Out-of-Sync` і плановий/ручний `Recalculate & Deploy` повторно накотив хибний намір контролера.',
            'Інженер відкотив CLI на комутаторі, не відкотивши мережевий/шаблонний поліс у NDFC.'
          ],
          resolution: [
            'Призупиніть авто-деплой або переведіть комутатор у режим обслуговування NDFC на час аварійного CLI-відновлення.',
            'Виправте чи відкотіть помилковий шаблон усередині `ND-CLUSTER-01` і запустіть `Deploy`, щоб намір і комутатор збігалися.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `rollback running-config checkpoint <name> atomic` надійніший за ручне вставлення старих рядків конфігурації?',
          a: 'B1-B2: Атомарний відкат обчислює точну різницю й чисто переривається при помилці будь-якого рядка, уникаючи напівзастосованих конфігів. Деталі Senior: Ручне копіювання команд часто падає на залежностях порядку (напр., видалення інтерфейсу, на який посилається route-map) або лишає зайві нові команди. NX-OS `atomic` перевіряє й застосовує мінімальну дельту транзакційно — у разі збою все повертається в початковий стан без руйнування форвардингу. Уточнення: Як заздалегідь подивитися патч відкату? `show diff rollback-patch`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо інженер застосував хибний ACL і відрізав SSH/NDFC, коли рятує звичайний `reload`, а коли він не спрацює?',
          a: 'B1-B2: `reload` спрацює лише тоді, коли після хибної правки НЕ виконували `copy running-config startup-config`. Деталі Senior: Оскільки NX-OS розділяє енергозалежний `running-config` і постійний `startup-config`, перезавантаження повертає останню збережену робочу конфігурацію — ціною 3–8 хвилин простою. Якщо `copy r s` уже натиснули, `reload` знову підніме зламаний ACL, вимагаючи OOB-консолі або відкату через checkpoint. Уточнення: Який механізм допомагає уникнути вічного блокування при віддаленому CLI? `checkpoint` + `rollback` або таймерні запобіжники `scheduler`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що найчастіше блокує даунгрейд ПЗ NX-OS через `install all` під час передперевірки?',
          a: 'B1-B2: Нові команди конфігурації з версії 10.4(x) або несумісні прошивки EPLD/BIOS блокують повернення на 10.3(x). Деталі Senior: Якщо `running-config` містить параметри CLI чи розширення EVPN, яких не існує в старому бінарнику, перевірка даунгрейду видає помилку сумісності. Крім того, окремі оновлення EPLD чи форматування флешу є незворотними. Завжди перевіряйте `show install all impact` проти старого `.bin` і спершу приберіть нові блоки CLI. Уточнення: Чи треба дренувати трафік через GIR перед даунгрейдом? Так, даунгрейди типово руйнівні.',
          difficulty: 'Senior'
        },
        {
          q: 'У EuroForge (`ND-CLUSTER-01` керує `DC-ALPHA`) як узгодити швидкий аварійний CLI-відкат і плановий відкат через NDFC?',
          a: 'B1-B2: Ніколи не залишайте CLI відкоченим, поки NDFC зберігає старий хибний намір, інакше контролер перезапише ваше виправлення. Деталі Senior: Для негайної локалізації інциденту відкотіть комутатор через CLI `checkpoint` (перевівши вузол у NDFC maintenance/заблокувавши деплой), а потім одразу повторіть відкат у шаблонах політик `ND-CLUSTER-01` і перегляньте diff перед `Deploy`, щоб контролер і фабрика знову зійшлися. Уточнення: Який статус NDFC попереджає про розходження CLI і контролера? `Out-of-Sync`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір механізму відновлення та перевірка атомарного diff',
        objectives: [
          'Використати `show diff rollback-patch` для перевірки точності відкату перед застосуванням',
          'Розвʼязати сценарій конфлікту між NDFC і CLI-відкатом'
        ],
        steps: [
          'На лабораторному комутаторі створіть `checkpoint pre-lab`, змініть EVPN route-map і MTU на SVI, після чого перегляньте `show diff rollback-patch checkpoint pre-lab running-config`.',
          'Застосуйте `rollback running-config checkpoint pre-lab atomic` і підтвердьте нульову залишкову різницю.',
          'Задокументуйте точну послідовність відкату невдалого оновлення `10.4(3)F` назад на `10.3(4a)M` на `ALPHA-BGW-01` без перезапису з боку NDFC.'
        ]
      }
    },
    {
      title: 'Checkpoint/Rollback konfiguracji vs downgrade oprogramowania NX-OS vs restart vs orkiestracja kontrolera',
      designBrief:
        'Dobierz właściwy prymityw odzyskiwania do każdego rodzaju awarii w EuroForge — rozróżniając atomowy rollback konfiguracji, restart do `startup-config`, downgrade binarki oraz uzgadnianie intencji w NDFC bez kolizji synchronizacji.',
      overview:
        'Pod presją awarii inżynierowie często mylą **rollback konfiguracji** z **downgrade’em oprogramowania** lub **restartem** — tracąc cenne minuty albo pogłębiając przestój. Cisco NX-OS udostępnia cztery odrębne płaszczyzny odzyskiwania: (1) `checkpoint` + `rollback running-config` wylicza różnicę konfiguracji i cofa stan CLI w sekundy **bez restartu**, (2) `reload` bez wcześniejszego `copy r s` odrzuca niezapisane błędy `running-config` do `startup-config` kosztem restartu obudowy, (3) **downgrade NX-OS** (`install all nxos bootflash:<prior.bin>`) cofa sam obraz OS (często destrukcyjny i ograniczony nieodwracalnymi zmianami EPLD/schematu), a (4) **orkiestracja NDFC (`ND-CLUSTER-01`)** wdraża szablony deklaratywne — które potrafią po cichu **nadpisać** ręczny awaryjny rollback CLI, jeśli uzgadnianie pozostaje aktywne!',
      keyConcepts: [
        {
          term: 'NX-OS `checkpoint` i `rollback running-config` (tylko konfiguracja, bez restartu)',
          detail: 'Polecenie `checkpoint <name>` zapisuje atomową migawkę `running-config`. Wywołanie `rollback running-config checkpoint <name> atomic` aplikuje jedynie minimalną deltę przywracającą poprzedni stan CLI bez restartu — nie cofa jednak wersji OS ani firmware FPGA/EPLD.'
        },
        {
          term: 'Ulotny `running-config` vs `reload` do `startup-config`',
          detail: 'Jeśli zmiana odcięła zarządzanie OOB lub zawiesiła proces, a `copy running-config startup-config` **nie** zostało wykonane, `reload` czysto przywraca zapisany `startup-config`. Wiąże się to z 3–8 min przestoju oraz żelazną zasadą: nigdy nie zapisuj `running-config` przed pełną weryfikacją.'
        },
        {
          term: 'Binarny downgrade NX-OS i granice nieodwracalności',
          detail: 'Powrót z 10.4(3)F na 10.3(x) wymaga `show install all impact nxos bootflash:<old.bin>` i `install all`. Downgrade’y są zazwyczaj **destrukcyjne**, zawodzą przy obecności nowych funkcji w `running-config` i nie cofają automatycznie jednokierunkowych zmian EPLD/BIOS.'
        },
        {
          term: 'Synchronizacja NDFC (`ND-CLUSTER-01`) vs awaryjny rollback CLI',
          detail: 'Jeśli `ALPHA-LEAF-101` jest zarządzany przez `ND-CLUSTER-01`, ręczne cofnięcie przez CLI `rollback` zostawia błędną intencję w bazie NDFC — NDFC raportuje `Out-of-Sync` i przy kolejnym wdrożeniu może ponownie wysłać wadliwą konfigurację, dopóki intencja nie zostanie cofnięta również w NDFC (lub przełącznik nie zostanie zamrożony/w trybie serwisowym).'
        }
      ],
      architectureDetails: [
        {
          title: 'Cztery mechanizmy odzyskiwania dopasowane do zakresu awarii',
          detail:
            'Mapa zakresu odzyskiwania ASCII:\n```\nFailure Scope                 -> Correct Recovery Mechanism\n------------------------------------------------------------------------\nBad BGP/EVPN/VRF CLI edit     -> rollback running-config checkpoint <name> atomic\nWedged CLI / lost MGMT (unsaved)-> reload (reverts to startup-config)\nNX-OS 10.4 bug post-upgrade   -> GIR drain + install all nxos bootflash:<10.3.bin>\nNDFC bad policy/network push  -> Revert intent in ND-CLUSTER-01 & Deploy (not CLI-only!)\n```'
        },
        {
          title: 'Kroki nieodwracalne i kryteria przerwania',
          detail:
            'Operacje nieodwracalne: (1) nadpisanie `startup-config` przez `copy r s` przed weryfikacją niszczy możliwość powrotu przez restart, (2) aktualizacje EPLD/FPGA lub BIOS mogą blokować powrót do starszych wersji NX-OS bez wsparcia sprzętowego, (3) aktualizacja schematu/bazy `ND-CLUSTER-01` nie cofa się łatwo bez kopii zapasowej VM/klastra sprzed zmiany. **Kryteria przerwania**: przerwij przygotowania do downgrade, jeśli `show install all impact` zgłasza nieobsługiwane nowe funkcje w `running-config` — najpierw je usuń.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: przed każdą zmianą utwórz `checkpoint pre-change` ORAZ zarchiwizuj `show running-config` poza urządzeniem; stosuj zabezpieczenia czasowe `system mode maintenance timeout` tam, gdzie to właściwe. **Ostrzeżenie o ryzyku**: uruchomienie `rollback running-config` w trybie `best-effort` zamiast `atomic` może zostawić częściowo wdrożoną konfigurację przy błędzie zależności; natomiast `atomic` przerywa czysto przy błędzie choćby jednej linii.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Dla zmian konfiguracji: sprawdź `show diff rollback-patch checkpoint pre-change` przed wykonaniem `rollback running-config checkpoint pre-change atomic`. Dla zmian z NDFC: cofnij politykę/intencję w `ND-CLUSTER-01` (lub wstrzymaj automatyczną synchronizację na czas ratunkowego CLI), aby kontroler i przełącznik osiągnęły ten sam stan. Dla downgrade OS: najpierw odizoluj przez GIR, sprawdź SHA-512 starszej binarki na `bootflash:` i wykonaj `install all`.'
        }
      ],
      cliTitles: [
        'Utworzenie checkpointu, podgląd różnicy i atomowy rollback (Simulated evidence)',
        'Kontrola wstępna i wykonanie downgrade oprogramowania NX-OS po drenażu GIR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show diff rollback-patch` pokazuje dokładne odwrotne komendy CLI przed wykonaniem, `rollback ... atomic` przywraca `running-config` bez restartu, a `show install all impact` flaguje funkcje 10.4 blokujące czysty powrót do 10.3(x).',
      comparisonTable: {
        title: 'Porównanie prymitywów odzyskiwania: Checkpoint Rollback vs Reload vs Downgrade vs NDFC',
        headers: ['Wymiar', 'Checkpoint / Rollback konfiguracji', 'Reload (niezapisany running)', 'Binarny downgrade NX-OS', 'Ponowne wdrożenie NDFC (`ND-CLUSTER-01`)'],
        rows: [
          ['Cofany zakres', 'Wyłącznie delta CLI w `running-config`', 'Cały ulotny `running-config` -> `startup-config`', 'Jądro systemu OS, binarki i sterowniki', 'Deklaratywne szablony i intencje fabryki'],
          ['Wpływ na ruch', 'Hitless / wyłącznie konwergencja zmienionych wpisów', 'Pełny przestój obudowy (3–8 min)', 'Zwykle destrukcyjny restart (3–8 min)', 'Minimalny push konfiguracji (chyba że wymaga restartu)'],
          ['Cofa wersję NX-OS?', 'Nie', 'Nie (chyba że ręcznie zmieniono `bootvar`)', 'Tak', 'Nie (obrazami zarządza osobno NDFC SWIM)'],
          ['Cofa EPLD / FPGA?', 'Nie', 'Nie', 'Zwykle nie (często jednokierunkowe)', 'Nie'],
          ['Ryzyko rozjazdu kontrolera', 'Wysokie, jeśli intencja w NDFC nie zostanie cofnięta', 'Wysokie, jeśli NDFC wypchnie zapisaną intencję', 'Średnie (sprawdź macierz NDFC-to-NX-OS)', 'Zerowy dryf — NDFC pozostaje źródłem prawdy']
        ]
      },
      troubleshooting: [
        {
          symptom: '`rollback running-config checkpoint pre-change atomic` kończy się błędem i przerywa działanie',
          causes: [
            'Wyłączono bazową funkcję (`feature bgp` lub `feature nv overlay`) albo zmieniono tryb portu (`switchport` vs `no switchport`) w kolejności niemożliwej do odwrócenia w jednym przebiegu atomowym.',
            'Inny administrator lub NDFC utrzymuje blokadę sesji konfiguracyjnej.'
          ],
          resolution: [
            'Sprawdź `show diff rollback-patch checkpoint pre-change running-config`, aby wskazać blokującą zależność (np. usunięcie VRF przed jego SVI).',
            'Usuń ręcznie blokującą zależność lub ostrożnie użyj `rollback ... best-effort`, a następnie dokładnie zweryfikuj `show running-config`.'
          ]
        },
        {
          symptom: 'Po awaryjnym rollbacku CLI na `ALPHA-LEAF-101` błędna polityka BGP wraca po 15 minutach',
          causes: [
            '`ND-CLUSTER-01` (NDFC) wykrył rozbieżność `Out-of-Sync`, a cykliczny lub ręczny `Recalculate & Deploy` ponownie wypchnął wadliwą intencję kontrolera.',
            'Inżynier cofnął CLI na przełączniku bez cofnięcia szablonu/polityki w samym NDFC.'
          ],
          resolution: [
            'Wstrzymaj automatyczne wdrażanie lub przełącz urządzenie w tryb serwisowy NDFC na czas ratunkowego CLI.',
            'Cofnij wadliwy szablon w `ND-CLUSTER-01` i uruchom `Deploy`, aby zsynchronizować kontroler z przełącznikiem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `rollback running-config checkpoint <name> atomic` chroni lepiej niż ręczne wklejanie starych linii konfiguracji?',
          a: 'B1-B2: Atomowy rollback wylicza dokładną różnicę i przerywa czysto przy błędzie jednej linii, unikając połowicznie wdrożonej konfiguracji. Szczegóły Senior: Ręczne wklejanie często zawodzi na kolejności zależności (np. usunięcie interfejsu używanego przez route-map) lub pozostawia nowe polecenia. NX-OS `atomic` wylicza i wdraża minimalną deltę transakcyjnie — w razie błędu zatrzymuje się bez psucia przekazywania. Pytanie uzupełniające: Jak obejrzeć zmiany przed wykonaniem rollbacku? `show diff rollback-patch`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli inżynier skonfigurował błędny ACL blokujący SSH/NDFC, kiedy ratuje zwykły `reload`, a kiedy zawiedzie?',
          a: 'B1-B2: `reload` działa tylko wtedy, gdy po błędnej zmianie NIE wykonano `copy running-config startup-config`. Szczegóły Senior: Ponieważ NX-OS oddziela ulotny `running-config` od trwałego `startup-config`, restart przywraca ostatnią dobrą konfigurację — kosztem 3–8 minut przestoju. Jeśli `copy r s` już wykonano, `reload` uruchomi przełącznik ponownie z błędnym ACL, wymagając konsoli OOB lub rollbacku checkpointem. Pytanie uzupełniające: Jaki mechanizm chroni przed trwałym odcięciem przy zdalnym CLI? `checkpoint` + `rollback` lub automatyczne bezpieczniki `scheduler`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co najczęściej blokuje downgrade oprogramowania NX-OS przez `install all` na etapie kontroli wstępnej?',
          a: 'B1-B2: Nowe polecenia z wersji 10.4(x) lub niezgodne aktualizacje EPLD/BIOS uniemożliwiają powrót do 10.3(x). Szczegóły Senior: Jeśli `running-config` używa opcji CLI lub rozszerzeń EVPN nieobecnych w starszej binarce, kontrola downgrade zgłasza niezgodność. Ponadto część zmian EPLD lub formatu bootflash jest nieodwracalna. Zawsze sprawdzaj `show install all impact` ze starszym `.bin` i najpierw usuń nowsze wpisy CLI. Pytanie uzupełniające: Czy przed downgrade’em należy drenować ruch przez GIR? Tak, downgrade jest zwykle destrukcyjny.',
          difficulty: 'Senior'
        },
        {
          q: 'W EuroForge (`ND-CLUSTER-01` zarządza `DC-ALPHA`), jak połączyć szybki awaryjny rollback CLI z planowym wycofaniem w NDFC?',
          a: 'B1-B2: Nigdy nie zostawiaj wycofanego CLI na przełączniku, gdy NDFC wciąż trzyma złą intencję, bo kontroler nadpisze poprawkę. Szczegóły Senior: Aby natychmiast opanować awarię, cofnij stan przez CLI `checkpoint` (ustawiając przełącznik w NDFC maintenance/wstrzymując deploy), a następnie od razu odwróć zmianę w szablonach `ND-CLUSTER-01` i obejrzyj diff przed `Deploy`, aby kontroler i urządzenie znów były spójne. Pytanie uzupełniające: Jaki status NDFC ostrzega o rozjeździe CLI i kontrolera? `Out-of-Sync`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór prymitywu odzyskiwania i podgląd atomowego diffu rollbacku',
        objectives: [
          'Użyć `show diff rollback-patch` do sprawdzenia dokładności wycofania przed aplikacją',
          'Rozwiązać scenariusz konfliktu między NDFC a ręcznym rollbackiem CLI'
        ],
        steps: [
          'Na przełączniku labowym utwórz `checkpoint pre-lab`, zmień EVPN route-map oraz MTU na SVI, a następnie przeanalizuj `show diff rollback-patch checkpoint pre-lab running-config`.',
          'Wykonaj `rollback running-config checkpoint pre-lab atomic` i potwierdź brak różnic.',
          'Opisz dokładną sekwencję wycofania nieudanego upgrade’u `10.4(3)F` z powrotem do `10.3(4a)M` na `ALPHA-BGW-01` bez nadpisania ze strony NDFC.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-lc-leaf-vpc-maintenance
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-leaf-vpc-maintenance',
    {
      title: 'Послідовність обслуговування пари Leaf і vPC (Orphan-порти, дренаж Peer-Link, delay restore, часткова місткість)',
      designBrief:
        'Вибудовуйте безпомилкову послідовність обслуговування на парах vPC EVPN Leaf у EuroForge (`ALPHA-LEAF-101/102`), захищаючи orphan-порти, смугу peer-link та таймери післярестартної збіжності.',
      overview:
        'Навіть у фабриці EVPN VXLAN стійкова **пара vPC Leaf** (`ALPHA-LEAF-101` і `ALPHA-LEAF-102` у `DC-ALPHA`) лишається найтоншою зоною для обслуговування, адже поєднує L3-оверлей EVPN VTEP із L2-агрегацією та одноплечовими **orphan-портами**. Дренаж `ALPHA-LEAF-101` перекидає всі двоплечові потоки серверів на `ALPHA-LEAF-102` і змушує трафік orphan-портів іти через vPC peer-link, поки `101` лишається частково в мережі. Ще гірше: після перезавантаження `ALPHA-LEAF-101` передчасне підняття vPC-портів **до** завершення збіжності OSPF, BGP EVPN Type-2/Type-5 і синхронізації CFS MAC/ARP породжує важкий blackholing, якщо не налаштовані `delay restore` та GIR.',
      keyConcepts: [
        {
          term: 'Аудит orphan-портів та `vpc orphan-port suspend`',
          detail: 'Двоплечові хости переживають обслуговування Leaf через LACP; одноплечові **orphan-порти**, підключені лише до `ALPHA-LEAF-101`, **втрачають звʼязок** під час перезавантаження. Команда `vpc orphan-port suspend` примусово вимикає критичні не-vPC порти при падінні peer-link, запобігаючи split-brain blackholing.'
        },
        {
          term: 'Дренаж Peer-Link і перенесення навантаження East-West',
          detail: 'Коли `ALPHA-LEAF-101` входить у GIR (`system mode maintenance`), vPC передає активне пересилання та ролі multicast/HSRP/PIM на `ALPHA-LEAF-102` і призупиняє ноги vPC на `101`. Перед роботами переконайтеся, що аплінки й peer-link на `102` витримають 100% навантаження.'
        },
        {
          term: 'Запобіжники збіжності `delay restore` та `delay restore interface-vlan`',
          detail: 'Після перезавантаження `ALPHA-LEAF-101` таймер `delay restore <seconds>` (типово 30 с; у великих EVPN-фабриках збільшують до `60–180 с`) утримує ноги vPC вимкненими до стабілізації OSPF/BGP EVPN та CFS. Аналогічно `delay restore interface-vlan` захищає маршрутизацію SVI/Anycast до завершення синхронізації L2 MAC/ARP.'
        },
        {
          term: 'Сувора послідовність пари (ніколи одночасно)',
          detail: 'Ніколи не починайте роботи на `ALPHA-LEAF-102`, доки `ALPHA-LEAF-101` не покаже `vPC status: peer adjacency formed ok`, нуль помилок узгодженості Type-1/Type-2, повні префікси `show bgp l2vpn evpn summary` і чисті лічильники трафіку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовне обслуговування пари EuroForge ALPHA-LEAF-101 / 102',
          detail:
            'ASCII-послідовність:\n```\n[ALPHA-LEAF-101] <=== vPC Peer-Link + Keepalive ===> [ALPHA-LEAF-102]\n       |                                                    |\n   (vPC Po10) + [Orphan Port Eth1/12!]                  (vPC Po10)\n       |                                                    |\nStep 1: Verify vPC Type-1/2 consistency & identify Orphan Port Eth1/12 owners!\nStep 2: GIR on ALPHA-LEAF-101 -> Po10 drains to 102; Eth1/12 impacted on reload\nStep 3: Upgrade/Reload 101 -> delay restore (120s) waits for EVPN + CFS sync\nStep 4: Exit GIR on 101, verify 100% Po10 active/active BEFORE touching 102\n```'
        },
        {
          title: 'Правило черговості: Secondary-First проти Primary-First у vPC',
          detail:
            'Найкраща практика — оновлювати **операційний secondary** вузол першим (`show vpc role`), повністю перевіряти його повернення, і лише потім чіпати **операційний primary**. Коли операційний primary входить у GIR або перезавантажується, логіка peer-link спирається на 100% справний `peer-keepalive`, щоб secondary перехопив роль без dual-active або взаємного блокування.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте `vPC peer-keepalive status` (`peer is alive`), узгодженість `Type-1` (`success`) і переконайтеся, що кожен orphan-порт на цільовому Leaf або мігрований, або включений у повідомлення CAB про простій. **Попередження про ризик**: перезавантаження vPC Leaf за непрацюючого `peer-keepalive` або надто короткого `delay restore` (`<30с` при великих таблицях EVPN) спричиняє тихий blackholing зворотного трафіку до завершення повторного вивчення маршрутів Type-2.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед ізоляцією `ALPHA-LEAF-101` підтвердьте чистий `show vpc` на `ALPHA-LEAF-102` і зробіть `snapshot create pre-vpc-101`. Якщо після рестарту `101` не проходить перевірку узгодженості vPC або губить пакети при поверненні, негайно поверніть `101` в ізоляцію (`system mode maintenance` або чисто вимкніть його vPC member Po), щоб `102` ніс 100% двоплечового трафіку під час діагностики Type-1/Type-2 або даунгрейду ПЗ.'
        }
      ],
      cliTitles: [
        'Передзмінний аудит ролі vPC, узгодженості та orphan-портів (Simulated evidence)',
        'Налаштування vPC delay restore та послідовність ізоляції GIR на ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc orphan-ports` виявляє всі одноплечові хости для узгодження простою, `delay restore 120` утримує ноги vPC після рестарту до збіжності EVPN/CFS, а `show vpc brief` підтверджує живий `peer-keepalive` перед переходом до другого вузла.',
      comparisonTable: {
        title: 'Поведінка підключень хостів під час дренажу GIR та перезавантаження vPC Leaf',
        headers: ['Тип підключення', 'Під час дренажу GIR', 'Під час перезавантаження Leaf', 'Ризик при поверненні після рестарту'],
        rows: [
          ['Двоплечовий vPC LACP Port-Channel', 'Дренується на партнера (`ALPHA-LEAF-102`)', 'Працює на партнері на 50% смуги NIC', 'Blackhole, якщо `delay restore` < часу збіжності EVPN'],
          ['Одноплечовий Orphan-порт (без `suspend`)', 'Лишається up без `shutdown`; трафік іде через peer-link', '100% недоступний під час рестарту Leaf', 'Orphan-трафік падає при збої peer-link, поки `101` живий'],
          ['Orphan-порт із `vpc orphan-port suspend`', 'Активний при живому peer-link; вимикається при його втраті', '100% недоступний під час рестарту Leaf', 'Запобігає split-brain при збої peer-link посеред робіт'],
          ['Двоплечовий Active/Standby NIC (без LACP)', 'Standby перемикається лише при падінні лінку (потрібен `shutdown`)', 'Перемикається при вимкненні портів чи рестарті', 'Непланове зворотне перемикання при увімкненому `auto-failback`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери на `ALPHA-LEAF-101/102` зазнають 15–40 секунд втрат вхідного трафіку одразу після перезавантаження `101`',
          causes: [
            'Таймер vPC `delay restore` завершився раніше, ніж установилися маршрути BGP EVPN Type-2/Type-5 і тунелі NVE VXLAN.',
            'LACP на сервері підняв ногу до `101` до повної готовності андерлею/оверлею, викликавши blackholing зхешованих зворотних потоків.'
          ],
          resolution: [
            'Заміряйте фактичний час збіжності BGP EVPN + OSPF + NVE на тестах і встановіть `delay restore` (напр., `120–180` с) вище найгіршого значення.',
            'Використовуйте `system mode maintenance on-reload` або перевіряйте готовність EVPN перед розблокуванням vPC-портів.'
          ]
        },
        {
          symptom: 'Після оновлення `ALPHA-LEAF-101` до NX-OS 10.4(3)F, поки `ALPHA-LEAF-102` ще на 10.3(x), блокуються VLAN через Type-1 vPC',
          causes: [
            'Тимчасова розбіжність типованих налаштувань або параметрів за замовчуванням між 10.3(x) і 10.4(x) спричинила збій узгодженості `Type-1`.',
            'Було вимкнено `graceful consistency-check` або змінився параметр SVI/VNI під час оновлення.'
          ],
          resolution: [
            'Виконайте `show vpc consistency-parameters global` і `show vpc consistency-parameters vlans` на обох вузлах, щоб знайти розбіжний атрибут.',
            'Вирівняйте параметр або якнайшвидше оновіть `102` у межах того самого затвердженого вікна після відновлення сервісу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому перед дренажем vPC Leaf потрібно перевіряти `show vpc orphan-ports`, навіть якщо більшість серверів підключені двома кабелями?',
          a: 'B1-B2: Одноплечові пристрої на одному Leaf (orphan-порти) повністю втрачають мережу під час його перезавантаження. Деталі Senior: Старі прилади, OOB-контролери чи сервери з одним згорілим SFP виглядають як orphan-порти на `ALPHA-LEAF-101`. Сліпа віра в «безперервність vPC» призводить до неоголошених простоїв цих хостів. Перевірка `show vpc orphan-ports` змушує або виправити кабелювання, або чесно попередити про вікно простою в CAB. Уточнення: Що робить `vpc orphan-port suspend`? Вимикає orphan-порт при втраті vPC peer-link, запобігаючи blackholing.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку проблему вирішує `delay restore` при рестарті VXLAN EVPN vPC Leaf і чому 30 секунд за замовчуванням часто замало?',
          a: 'B1-B2: `delay restore` утримує порт-канали vPC вимкненими після рестарту до завершення маршрутизації андерлею та синхронізації EVPN. Деталі Senior: У великих фабриках із тисячами маршрутів EVPN Type-2/Type-5 і VNI підняття OSPF, BGP EVPN, NVE та синхронізація CFS MAC/ARP часто тривають понад 30 секунд. Якщо порти vPC піднімуться раніше, сервери відправлять трафік на Leaf, який ще не може його інкапсулювати. Збільшення `delay restore` до 120–180 с усуває цей blackhole. Уточнення: Який додатковий таймер затримує SVI? `delay restore interface-vlan`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому перед переведенням операційного primary vPC Leaf у режим обслуговування критично переконатися, що `vPC peer-keepalive` має статус `alive`?',
          a: 'B1-B2: Без справного keepalive вузол secondary не може відрізнити перезавантаження партнера від розриву peer-link у режимі split-brain. Деталі Senior: Якщо peer-link падає при неробочому `peer-keepalive`, vPC secondary вважає primary досі живим (ризик `dual-active`) і самостійно вимикає всі власні vPC-порти — викликаючи повний простій стійки в момент вимкнення primary на обслуговування. Уточнення: Де має проходити vPC peer-keepalive? Окремим OOB `mgmt0` або ізольованим L3-лінком, ніколи не через vPC peer-link.',
          difficulty: 'Senior'
        },
        {
          q: 'У `DC-ALPHA` ви чисто оновили `ALPHA-LEAF-101`, але бачите, що `ALPHA-LEAF-102` зараз тримає 100% трафіку vPC при 72% завантаженні аплінків. Чи можна одразу переходити до оновлення `102`?',
          a: 'B1-B2: Ні — спершу переконайтеся, що `101` повністю повернувся в роботу в режимі active-active і витримає 100% навантаження, перш ніж вимикати `102`. Деталі Senior: Оновлення `102` у момент, коли `101` ще має незведені таблиці EVPN або відключені аплінки, покладе всю стійку. Спочатку вийдіть із GIR на `101`, перевірте збалансоване хешування LACP (~36% на Leaf), нуль помилок Type-1 та готовність `101` прийняти 72% навантаження. Уточнення: Що буде з orphan-портами на `101` і `102`? Orphan-порти на `101` уже пройшли своє вікно простою, а orphan-порти на `102` впадуть під час перезавантаження `102`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Послідовне обслуговування пари vPC Leaf та захист orphan-портів',
        objectives: [
          'Виявити orphan-порти та налаштувати `delay restore` під збіжність EVPN VTEP',
          'Перевірити критерії узгодженості vPC до переходу на другий вузол пари'
        ],
        steps: [
          'На `ALPHA-LEAF-101` та `ALPHA-LEAF-102` перегляньте `show vpc role` і `show vpc orphan-ports`, щоб визначити порядок оновлення та хости під впливом.',
          'Налаштуйте `delay restore 120` та `delay restore interface-vlan 30` у `vpc domain 101`.',
          'Змоделюйте ізоляцію вузла secondary, перевірте навантаження peer-link і стан keepalive та задокументуйте контрольний лист перед роботами на primary.'
        ]
      }
    },
    {
      title: 'Sekwencjonowanie utrzymania par Leaf i vPC (porty orphan, drenaż Peer-Link, delay restore, częściowa pojemność)',
      designBrief:
        'Uporządkuj prace serwisowe na parach przełączników vPC EVPN Leaf w EuroForge (`ALPHA-LEAF-101/102`), chroniąc porty orphan, pasmo peer-link oraz timery konwergencji po restarcie.',
      overview:
        'Nawet w fabryce EVPN VXLAN para **vPC Leaf** (`ALPHA-LEAF-101` i `ALPHA-LEAF-102` w `DC-ALPHA`) pozostaje najwrażliwszą domeną utrzymania, ponieważ łączy warstwę L3 EVPN VTEP z agregacją L2 oraz jednoramiennymi **portami orphan**. Drenowanie `ALPHA-LEAF-101` przenosi cały ruch serwerów dual-homed na `ALPHA-LEAF-102` i kieruje ruch portów orphan przez vPC peer-link, dopóki `101` działa częściowo. Co gorsza, po restarcie `ALPHA-LEAF-101` przedwczesne podniesienie portów vPC **zanim** zbiegną się OSPF, trasy BGP EVPN Type-2/Type-5 i synchronizacja CFS MAC/ARP powoduje dotkliwy blackholing bez poprawnego `delay restore` i GIR.',
      keyConcepts: [
        {
          term: 'Audyt portów orphan i `vpc orphan-port suspend`',
          detail: 'Hosty dual-homed przeżywają prace na Leaf dzięki LACP; jednoramienne **porty orphan** podłączone wyłącznie do `ALPHA-LEAF-101` **tracą łączność** podczas jego restartu. Ustawienie `vpc orphan-port suspend` wymusza natychmiastowe wyłączenie krytycznych portów non-vPC przy awarii peer-link, eliminując split-brain blackholing.'
        },
        {
          term: 'Drenaż Peer-Link i przejęcie obciążenia East-West',
          detail: 'Gdy `ALPHA-LEAF-101` wchodzi w GIR (`system mode maintenance`), vPC przenosi aktywne przekazywanie oraz role multicast/HSRP/PIM na `ALPHA-LEAF-102` i zawiesza nogi vPC na `101`. Przed rozpoczęciem prac potwierdź, że łącza nadrzędne `102` i peer-link pomieszczą 100% ruchu.'
        },
        {
          term: 'Strażnicy konwergencji `delay restore` i `delay restore interface-vlan`',
          detail: 'Po restarcie `ALPHA-LEAF-101` timer `delay restore <seconds>` (domyślnie 30 s; w dużych fabrykach EVPN zwiększany do `60–180 s`) wstrzymuje porty vPC do czasu stabilizacji OSPF/BGP EVPN oraz CFS. Analogicznie `delay restore interface-vlan` chroni routing SVI/Anycast do zakończenia synchronizacji L2 MAC/ARP.'
        },
        {
          term: 'Ścisła kolejność szeregowa (nigdy równolegle)',
          detail: 'Nigdy nie zaczynaj prac na `ALPHA-LEAF-102`, dopóki `ALPHA-LEAF-101` nie zgłosi `vPC status: peer adjacency formed ok`, zera błędów spójności Type-1/Type-2, pełnych prefiksów `show bgp l2vpn evpn summary` i czystych liczników ruchu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencyjny przepływ prac na parze EuroForge ALPHA-LEAF-101 / 102',
          detail:
            'Sekwencja ASCII:\n```\n[ALPHA-LEAF-101] <=== vPC Peer-Link + Keepalive ===> [ALPHA-LEAF-102]\n       |                                                    |\n   (vPC Po10) + [Orphan Port Eth1/12!]                  (vPC Po10)\n       |                                                    |\nStep 1: Verify vPC Type-1/2 consistency & identify Orphan Port Eth1/12 owners!\nStep 2: GIR on ALPHA-LEAF-101 -> Po10 drains to 102; Eth1/12 impacted on reload\nStep 3: Upgrade/Reload 101 -> delay restore (120s) waits for EVPN + CFS sync\nStep 4: Exit GIR on 101, verify 100% Po10 active/active BEFORE touching 102\n```'
        },
        {
          title: 'Reguła kolejności vPC: Secondary-First vs Primary-First',
          detail:
            'Dobra praktyka zakłada aktualizację **operacyjnego węzła secondary** w pierwszej kolejności (`show vpc role`), pełną weryfikację jego powrotu i dopiero wtedy przejście do **operacyjnego primary**. Gdy operacyjny primary wchodzi w GIR lub restartuje się, mechanizmy peer-link wymagają w 100% sprawnego `peer-keepalive`, aby secondary przejął kontrolę bez dual-active ani obustronnego zawieszenia.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź `vPC peer-keepalive status` (`peer is alive`), spójność `Type-1` (`success`) oraz to, że każdy port orphan na docelowym Leaf został przeniesiony albo objęty komunikatem przestoju CAB. **Ostrzeżenie o ryzyku**: restart przełącznika vPC Leaf przy niedziałającym `peer-keepalive` lub zbyt krótkim `delay restore` (`<30s` w dużych tabelach EVPN) wywołuje cichy blackholing ruchu powrotnego zanim odbudują się trasy BGP EVPN Type-2.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed izolacją `ALPHA-LEAF-101` potwierdź czysty stan `show vpc` na `ALPHA-LEAF-102` i utwórz `snapshot create pre-vpc-101`. Jeśli po restarcie `101` zawodzi kontrola spójności vPC lub giną pakiety po powrocie, natychmiast ponownie odizoluj `101` (`system mode maintenance` lub wyłącz czysto jego porty Po vPC), aby `102` przenosił 100% ruchu dual-homed na czas diagnozy Type-1/Type-2 lub downgrade’u.'
        }
      ],
      cliTitles: [
        'Audyt roli vPC, spójności oraz portów orphan przed pracami (Simulated evidence)',
        'Strojenie vPC delay restore i sekwencja izolacji GIR na ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc orphan-ports` ujawnia wszystkie hosty jednoramienne wymagające okna przestoju, `delay restore 120` utrzymuje nogi vPC po restarcie do pełnej zbieżności EVPN/CFS, a `show vpc brief` potwierdza sprawny `peer-keepalive` przed pracami na drugim węźle.',
      comparisonTable: {
        title: 'Zachowanie podłączeń hostów podczas drenażu GIR i restartu vPC Leaf',
        headers: ['Typ podłączenia', 'Podczas drenażu GIR', 'Podczas restartu Leaf', 'Ryzyko przy powrocie po restarcie'],
        rows: [
          ['Port-Channel vPC LACP Dual-Homed', 'Drenowany na partnera (`ALPHA-LEAF-102`)', 'Działa na partnerze przy 50% pasma NIC', 'Blackhole, jeśli `delay restore` < czasu konwergencji EVPN'],
          ['Jednoramienny port Orphan (bez `suspend`)', 'Pozostaje up bez `shutdown`; ruch idzie przez peer-link', '100% niedostępny podczas restartu Leaf', 'Ruch orphan ginie przy awarii peer-link, gdy `101` żyje'],
          ['Port Orphan z `vpc orphan-port suspend`', 'Aktywny przy sprawnym peer-link; zawiesza się przy utracie', '100% niedostępny podczas restartu Leaf', 'Zapobiega split-brain w razie awarii peer-link w oknie'],
          ['NIC Active/Standby Dual-Homed (bez LACP)', 'Standby przełącza się dopiero po utracie linku (wymaga `shutdown`)', 'Przełącza się po zamknięciu portów lub restarcie', 'Nieplanowany powrót przy aktywnym `auto-failback`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery podłączone do `ALPHA-LEAF-101/102` tracą ruch przychodzący przez 15–40 sekund zaraz po restarcie `101`',
          causes: [
            'Timer vPC `delay restore` wygasł zanim zdążyły zestawić się trasy BGP EVPN Type-2/Type-5 i tunele NVE VXLAN.',
            'LACP serwera włączył łącze do `101` przed pełną gotowością underlay/overlay, powodując blackholing hashowanych przepływów powrotnych.'
          ],
          resolution: [
            'Zmierz rzeczywisty czas zbieżności BGP EVPN + OSPF + NVE w testach i ustaw `delay restore` (np. `120–180` s) powyżej najgorszego czasu.',
            'Użyj `system mode maintenance on-reload` lub zweryfikuj stan EVPN przed odblokowaniem nóg vPC.'
          ]
        },
        {
          symptom: 'Po aktualizacji `ALPHA-LEAF-101` do NX-OS 10.4(3)F, gdy `ALPHA-LEAF-102` nadal ma 10.3(x), sieci VLAN zostają zawieszone przez Type-1 vPC',
          causes: [
            'Przejściowa niezgodność konfiguracji lub domyślnych parametrów między 10.3(x) i 10.4(x) wywołała błąd spójności `Type-1`.',
            'Wyłączono `graceful consistency-check` albo zmienił się parametr SVI/VNI podczas aktualizacji.'
          ],
          resolution: [
            'Uruchom `show vpc consistency-parameters global` oraz `show vpc consistency-parameters vlans` na obu węzłach, aby wskazać rozbieżny atrybut.',
            'Wyrównaj parametr lub sprawnie zaktualizuj `102` w tym samym zatwierdzonym oknie po przywróceniu usługi.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przed drenowaniem vPC Leaf trzeba sprawdzić `show vpc orphan-ports`, nawet jeśli większość serwerów ma podwójne łącza?',
          a: 'B1-B2: Urządzenia jednoramienne podłączone tylko do jednego Leaf (porty orphan) całkowicie tracą łączność na czas jego restartu. Szczegóły Senior: Starsze urządzenia, kontrolery OOB lub serwery z jedną uszkodzoną wkładką SFP widnieją jako porty orphan na `ALPHA-LEAF-101`. Założenie „vPC zawsze działa bez przestoju” prowadzi do niezapowiedzianych awarii tych hostów. Sprawdzenie `show vpc orphan-ports` wymusza naprawę okablowania lub jawne zgłoszenie przestoju w CAB. Pytanie uzupełniające: Co robi `vpc orphan-port suspend`? Wyłącza port orphan po utracie vPC peer-link, aby nie wpaść w blackholing.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaki problem rozwiązuje `delay restore` podczas restartu VXLAN EVPN vPC Leaf i dlaczego domyślne 30 sekund często nie wystarcza?',
          a: 'B1-B2: `delay restore` wstrzymuje podniesienie port-channeli vPC po restarcie aż do zakończenia routingu underlay i synchronizacji EVPN. Szczegóły Senior: W dużych fabrykach z tysiącami tras EVPN Type-2/Type-5 i mapowań VNI uruchomienie OSPF, BGP EVPN, tuneli NVE oraz synchronizacji CFS MAC/ARP trwa często ponad 30 sekund. Wcześniejsze podniesienie portów vPC kieruje ruch na Leaf niegotowy do enkapsulacji. Wydłużenie `delay restore` do 120–180 s eliminuje ten blackhole. Pytanie uzupełniające: Który timer analogicznie opóźnia interfejsy SVI? `delay restore interface-vlan`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego przed przełączeniem operacyjnego primary vPC Leaf w tryb serwisowy trzeba potwierdzić, że `vPC peer-keepalive` ma status `alive`?',
          a: 'B1-B2: Bez sprawnego keepalive węzeł secondary nie odróżni restartu partnera od awarii peer-link w scenariuszu split-brain. Szczegóły Senior: Jeśli peer-link padnie przy niedziałającym `peer-keepalive`, vPC secondary uznaje, że primary nadal pracuje (ryzyko `dual-active`) i sam zawiesza wszystkie swoje porty vPC — powodując całkowity przestój szafy w chwili wyłączenia primary do prac. Pytanie uzupełniające: Którędy powinien biec vPC peer-keepalive? Dedykowanym łączem OOB `mgmt0` lub odizolowanym L3, nigdy przez vPC peer-link.',
          difficulty: 'Senior'
        },
        {
          q: 'W `DC-ALPHA` zaktualizowałeś czysto `ALPHA-LEAF-101`, ale widzisz, że `ALPHA-LEAF-102` obsługuje 100% ruchu vPC przy 72% obciążenia uplinków. Czy od razu aktualizujesz `102`?',
          a: 'B1-B2: Nie — najpierw potwierdź, że `101` w pełni wrócił do trybu active-active i bezpiecznie uniesie 100% obciążenia przed dotknięciem `102`. Szczegóły Senior: Aktualizacja `102`, gdy `101` ma jeszcze niepełną synchronizację EVPN lub wyłączone uplinki, wywoła całkowity przestój szafy. Najpierw wyjdź z GIR na `101`, zweryfikuj równomierne haszowanie LACP (~36% na Leaf), zero błędów spójności Type-1 i zdolność `101` do udźwignięcia 72% ruchu. Pytanie uzupełniające: Co dzieje się z portami orphan na `101` i `102`? Porty orphan na `101` przeszły już swoje okno przestoju, a te na `102` spadną podczas restartu `102`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Sekwencyjne utrzymanie pary vPC Leaf i ochrona portów orphan',
        objectives: [
          'Zidentyfikować porty orphan oraz dostroić `delay restore` pod zbieżność EVPN VTEP',
          'Zweryfikować spójność vPC przed przejściem do drugiego węzła pary'
        ],
        steps: [
          'Na `ALPHA-LEAF-101` i `ALPHA-LEAF-102` sprawdź `show vpc role` oraz `show vpc orphan-ports`, aby ustalić kolejność aktualizacji i listę zagrożonych hostów.',
          'Skonfiguruj `delay restore 120` oraz `delay restore interface-vlan 30` w `vpc domain 101`.',
          'Zasymuluj izolację węzła secondary, zweryfikuj obciążenie peer-link i status keepalive oraz spisz bramkę kontrolną wymaganą przed pracami na primary.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-lc-spine-bgw-dci-maint
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-spine-bgw-dci-maint',
    {
      title: 'Обслуговування Spine, Border Gateway (ALPHA-BGW-01) і каналів DCI без сліпого blackholing трафіку',
      designBrief:
        'Координуйте роботи на Spine/Route-Reflector, шлюзах EVPN Multi-Site (`ALPHA-BGW-01`) та лініях DCI між `DC-ALPHA`, `DC-BETA` і `DR-GAMMA` без прихованих асиметричних або міжсайтових втрат.',
      overview:
        'Обслуговування Leaf зачіпає окрему стійку; обслуговування **Spine (`ALPHA-SPINE-01/02`)**, **шлюзів EVPN Multi-Site (`ALPHA-BGW-01/02`)** або **магістралей DCI** зачіпає всю фабрику чи звʼязок між ЦОД. **Сліпий blackholing трафіку** виникає, коли вузол чи операторський канал перестає передавати пакети data plane, поки control plane і далі оголошує досяжність (напр., недренований BGW втратив DCI без `evpn multisite dci-tracking`, або оптичний канал DWDM зник односторонньо без падіння порту). Безпечне обслуговування тримається на симетричному резервуванні Route-Reflector/Spine, `dci-tracking`/`fabric-tracking`, переведенні трафіку через BGP `graceful-shutdown` і підтвердженні того, що BGW у `DC-BETA` і `DR-GAMMA` перемкнулися на `ALPHA-BGW-02` **до** перезавантаження `ALPHA-BGW-01`.',
      keyConcepts: [
        {
          term: 'Обслуговування Spine: дренаж ECMP андерлею + неперервність EVPN Route Reflector',
          detail: 'Spine у EuroForge (`ALPHA-SPINE-01/02`) водночас дають 50% ECMP андерлею І працюють як BGP EVPN Route Reflector (та часто Anycast-RP для PIM). Дренаж `ALPHA-SPINE-01` через GIR переводить ECMP на `ALPHA-SPINE-02`, але лише якщо кожен Leaf має встановлену EVPN RR-сесію та RP-піринг до `ALPHA-SPINE-02`.'
        },
        {
          term: 'Механіка дренажу Border Gateway (`ALPHA-BGW-01`) у Multi-Site',
          detail: 'Anycast/vPC BGW має спільний **VIP (Virtual IP)** для міжсайтової термінації VXLAN і унікальний **PIP (Primary IP)** для внутрішньосайтового NVE/виборів DF. Переведення `ALPHA-BGW-01` у GIR (і/або чисте закриття DCI/fabric-лінків після BGP `graceful-shutdown`) відкликає шлях до VIP `ALPHA-BGW-01` і передає роль Designated Forwarder (DF) для BUM на `ALPHA-BGW-02`.'
        },
        {
          term: 'Запобігання blackholing через `evpn multisite dci-tracking` і `fabric-tracking`',
          detail: 'Якщо всі лінки DCI на `ALPHA-BGW-01` впали, поки звʼязок із фабрикою активний, `dci-tracking` автоматично знімає Multi-Site VIP із `ALPHA-BGW-01` всередині `DC-ALPHA`, щоб Leaf-комутатори не слали трафік у тупиковий BGW. Аналогічно `fabric-tracking` відкликає досяжність у бік DCI при втраті аплінків фабрики.'
        },
        {
          term: 'Обслуговування оператора DCI без сліпих провалів',
          detail: 'Роботи оператора на DWDM/L2-VPN можуть зупинити проходження пакетів без втрати фізичного лінку carrier-detect на порту BGW. Завжди попередньо дренуйте цільовий канал DCI командою `bgp graceful-shutdown` (спільнота RFC 8326 `65535:0` або зниження local-pref + AS-path prepend) і апаратним BFD до втручання оператора.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дренаж Multi-Site у EuroForge перед роботами на ALPHA-BGW-01 або каналі DCI',
          detail:
            'ASCII-схема дренажу Multi-Site:\n```\n  [DC-ALPHA Leafs] ---> (PIP/VIP) ---> [ALPHA-BGW-01] ===X DCI-Link-1 (Maint) ===> [DC-BETA BGWs]\n         |                                 (Drained)                                    ^\n         +------------> (VIP) -------> [ALPHA-BGW-02] === Active DCI-Link-2 ===========+\n\nVerify on DC-BETA & DR-GAMMA BGWs BEFORE reload:\n 1) Multi-Site DF election shifted to ALPHA-BGW-02\n 2) Remote Type-2/Type-5 next-hop = ALPHA-BGW-02 VIP/DCI path\n 3) DCI-Link-1 counters = 0 pps user traffic\n```'
        },
        {
          title: 'Застереження щодо Anycast-RP та мультикаст-андерлею на Spine',
          detail:
            'Якщо `DC-ALPHA` використовує PIM ASM Anycast-RP на `ALPHA-SPINE-01/02` для реплікації VXLAN BUM, перевірте піринг MSDP/Anycast-RP і стани PIM DR на `ALPHA-SPINE-02` перед ізоляцією `ALPHA-SPINE-01`. Інакше нові мультикаст-групи L2VNI можуть втратити доставку BUM на час робіт.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: підтвердьте, що `ALPHA-SPINE-02` (для робіт на Spine) або `ALPHA-BGW-02` (для робіт на BGW) на 100% справні з усіма EVPN/DCI сесіями `Established`, а піковий трафік DCI вміщується у вцілілу ємність (`<45%` до дренажу). **Попередження про ризик**: ніколи не перезавантажуйте `ALPHA-BGW-01`, не переконавшись, що BGW у `DC-BETA` і `DR-GAMMA` перевели маршрути EVPN на `ALPHA-BGW-02`; відсутній `dci-tracking` або недренований DCI eBGP дають тривалий міжсайтовий blackholing.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед застосуванням BGP `graceful-shutdown` або GIR на `ALPHA-BGW-01` / `ALPHA-SPINE-01` збережіть `checkpoint pre-bgw-drain` і `snapshot create pre-bgw-01`. Якщо дренаж DCI Link-1 спричиняє втрати чи перевантаження на DCI Link-2, негайно зніміть `graceful-shutdown` / вийдіть із режиму обслуговування (`no system mode maintenance`) на справному вузлі, відновивши подвійний ECMP за лічені секунди.'
        }
      ],
      cliTitles: [
        'Перевірка Multi-Site Tracking, стану DF та застосування BGP Graceful Shutdown на ALPHA-BGW-01 (Simulated evidence)',
        'Дренаж через GIR і перевірка після дренажу на EuroForge BGW / Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite dci-links` та `fabric-links` підтверджують активне відстеження, `graceful-shutdown` плавно зміщує пріоритет DCI eBGP на `ALPHA-BGW-02` до розриву лінку, а `show interface counters brief` падає до службових keepalive перед рестартом.',
      comparisonTable: {
        title: 'Механіка обслуговування Spine проти Border Gateway (BGW) і каналу DCI',
        headers: ['Цільовий компонент', 'Основний радіус впливу', 'Ключовий ризик blackholing', 'Обовʼязкові механізми дренажу/відстеження'],
        rows: [
          ['Fabric Spine (`ALPHA-SPINE-01`)', '50% ECMP фабрики + 1 RR + вузол Anycast-RP', 'Асиметрія андерлею/RR або збій PIM RP', 'GIR `system mode maintenance`; спершу перевірити RR і RP на `SPINE-02`'],
          ['Border Gateway (`ALPHA-BGW-01`)', 'Міжсайтовий VIP/PIP, DCI eBGP, Multi-Site BUM DF', 'Тупиковий VIP притягує трафік фабрики при мертвому DCI', '`evpn multisite dci-tracking` + `fabric-tracking` + BGP `graceful-shutdown` + GIR'],
          ['Операторський канал DCI', 'Міжмайданчиковий WAN/DWDM між `DC-ALPHA` і `DC-BETA`', 'Тихе одностороннє/L2 зникнення без падіння лінку', 'Апаратний BFD на андерлеї DCI + BGP `graceful-shutdown` до сплайсингу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Міжсайтовий трафік із `DC-ALPHA` у `DC-BETA` пропадає в blackhole під час робіт оператора на каналі DCI `ALPHA-BGW-01`',
          causes: [
            'На фізичних DCI-інтерфейсах `ALPHA-BGW-01` не налаштовано `evpn multisite dci-tracking`, тож BGW продовжував анонсувати Multi-Site VIP у `DC-ALPHA`.',
            'Операторський збій зупинив прозорий транспорт L2 Ethernet без опускання фізичного SFP на `ALPHA-BGW-01`.'
          ],
          resolution: [
            'Налаштуйте `evpn multisite dci-tracking` на всіх DCI-інтерфейсах і `evpn multisite fabric-tracking` на всіх аплінках фабрики.',
            'Увімкніть швидкий BFD (`bfd interval 100 min_rx 100 multiplier 3`) на андерлеї DCI BGP та дренуйте трафік через `graceful-shutdown` до робіт оператора.'
          ]
        },
        {
          symptom: 'Після повернення `ALPHA-BGW-01` із обслуговування між `DC-ALPHA` і `DR-GAMMA` короткочасно дублюється або губиться BUM-трафік',
          causes: [
            '`ALPHA-BGW-01` перебрав на себе роль Multi-Site Designated Forwarder (DF) раніше, ніж синхронізувалися таблиці NVE/BGP EVPN із боку фабрики.',
            'GIR `no system mode maintenance` одночасно відновив фабричні й DCI-сусідства без затримки.'
          ],
          resolution: [
            'Перевірте таймер затримки `delay-restore time <seconds>` під `nve multisite border-gateway` (напр., `180–300с`), щоб BGW дочекався повної збіжності до активації VIP/DF.',
            'Підтвердьте повну кількість префіксів у `show nve multisite dci-links` і `show bgp l2vpn evpn summary` до закриття вікна.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що таке «сліпий blackholing трафіку» під час робіт оператора на каналі DCI і чому фізичний link-down не рятує від нього?',
          a: 'B1-B2: Оптичні чи L2-роботи оператора можуть обірвати передачу пакетів тихо, поки локальний SFP-порт комутатора лишається `up`, спричиняючи blackhole до завершення таймерів маршрутизації. Деталі Senior: Коли DWDM-транспондер або L2-хмара переривають транзит без падіння PHY-сигналу на `ALPHA-BGW-01`, BGP тримає маршрути до 90–180 с Hold-Time. BFD поверх DCI-андерлею та превентивний `bgp graceful-shutdown` до втручання оператора прибирають цю сліпу зону. Уточнення: Яка опція Multi-Site знімає VIP BGW при падінні DCI-портів? `evpn multisite dci-tracking`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо Border Gateway у EuroForge потребують одночасно `evpn multisite dci-tracking` та `evpn multisite fabric-tracking`?',
          a: 'B1-B2: `dci-tracking` не дає Leaf-комутаторам слати міжсайтовий трафік на BGW без DCI, а `fabric-tracking` зупиняє вхідний трафік із віддалених сайтів на BGW без звʼязку зі своєю фабрикою. Деталі Senior: Без `dci-tracking` `ALPHA-BGW-01` приймає потоки з `DC-ALPHA` в тупик. Без `fabric-tracking` `DC-BETA` шле пакети на `ALPHA-BGW-01`, який не досягає Leaf у `DC-ALPHA`. Обидві функції привʼязують анонс Multi-Site VIP до наскрізної працездатності. Уточнення: Де застосовуються ці команди — на SVI чи на фізичних/port-channel інтерфейсах? На фізичних/port-channel інтерфейсах у бік фабрики й DCI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час обслуговування `ALPHA-SPINE-01` у `DC-ALPHA` чому перед запуском GIR треба перевірити Route Reflector і Anycast-RP на `ALPHA-SPINE-02`?',
          a: 'B1-B2: Spine зазвичай поєднують ECMP-транзит із ролями BGP EVPN Route Reflector та PIM Anycast-RP, тому збій уцілілого Spine ламає control plane. Деталі Senior: Навіть якщо фізичні лінки на `ALPHA-SPINE-02` активні, завислий процес BGP EVPN RR або відсутній піринг MSDP/Anycast-RP на `SPINE-02` означає, що ізоляція `SPINE-01` миттєво зупинить обмін маршрутами EVPN чи доставку мультикасту L2VNI BUM. Спершу перевірте `show bgp l2vpn evpn summary` і `show ip pim rp` на `SPINE-02`. Уточнення: Яка частка ємності Spine лишається при роботах на `SPINE-01` у 2-Spine фабриці? 50%.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли `ALPHA-BGW-01` завершує руйнівне оновлення NX-OS 10.4 і завантажується, що не дає йому перехопити ролі Multi-Site VIP/DF до готовності таблиць EVPN?',
          a: 'B1-B2: Таймер затримки Multi-Site `delay-restore` утримує BGW поза активним пересиланням VIP/DF до стабілізації сесій BGP фабрики й DCI. Деталі Senior: Подібно до vPC `delay restore`, EVPN Multi-Site має таймер `delay-restore` під `evpn multisite border-gateway` (типово 180–300 с), щоб `ALPHA-BGW-01` завершив збіжність OSPF/BGP і синхронізував маршрути Type-2/Type-3/Type-5 із `DC-ALPHA` та `DC-BETA` перед оголошенням VIP і участю у виборах DF. Уточнення: Що станеться, якщо перезавантажити `ALPHA-BGW-02` до спливу цього таймера на `01`? Повний розрив Multi-Site між `DC-ALPHA` та `DC-BETA/DR-GAMMA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Послідовність дренажу BGW і каналу DCI без blackholing',
        objectives: [
          'Перевірити поведінку `evpn multisite dci-tracking` та `fabric-tracking` при втраті лінків',
          'Відпрацювати попередній дренаж через BGP `graceful-shutdown` до робіт оператора'
        ],
        steps: [
          'Перевірте конфігурацію `ALPHA-BGW-01` на наявність `evpn multisite dci-tracking` на DCI-портах і `evpn multisite fabric-tracking` на портах до Spine.',
          'Застосуйте `graceful-shutdown 300 activate` на DCI eBGP-сусіді до `DC-BETA` і переконайтеся на BGW у `DC-BETA`, що `ALPHA-BGW-02` став найкращим next-hop.',
          'Переведіть `ALPHA-BGW-01` у `system mode maintenance`, зафіксуйте 0 pps користувацького трафіку на дренованому DCI-лінку й задокументуйте перевірку `nve multisite` delay-restore.'
        ]
      }
    },
    {
      title: 'Utrzymanie Spine, Border Gateway (ALPHA-BGW-01) i łączy DCI bez ślepego blackholingu ruchu',
      designBrief:
        'Koordynuj prace na Spine/Route-Reflector, bramach EVPN Multi-Site (`ALPHA-BGW-01`) oraz łączach operatorskich DCI między `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` bez cichej asymetrycznej lub międzyośrodkowej utraty pakietów.',
      overview:
        'Prace na przełącznikach Leaf dotyczą jednej szafy; prace na **Spine (`ALPHA-SPINE-01/02`)**, **bramach EVPN Multi-Site (`ALPHA-BGW-01/02`)** lub **łączach DCI** obejmują całą fabrykę albo łączność między centrami danych. **Ślepy blackholing ruchu** zachodzi wtedy, gdy urządzenie lub operator przestaje przekazywać pakiety data plane, podczas gdy control plane nadal rozgłasza osiągalność (np. niedrenowany BGW stracił DCI bez `evpn multisite dci-tracking` lub obwód DWDM padł jednokierunkowo bez spadku sygnału portu). Bezpieczne utrzymanie opiera się na symetrycznej redundancji Route-Reflector/Spine, `dci-tracking`/`fabric-tracking`, wygaszaniu przez BGP `graceful-shutdown` oraz potwierdzeniu, że BGW w `DC-BETA` i `DR-GAMMA` przełączyły się na `ALPHA-BGW-02` **przed** restartem `ALPHA-BGW-01`.',
      keyConcepts: [
        {
          term: 'Utrzymanie Spine: drenaż ECMP underlay + ciągłość EVPN Route Reflector',
          detail: 'Przełączniki Spine w EuroForge (`ALPHA-SPINE-01/02`) zapewniają jednocześnie 50% przepustowości ECMP underlay ORAZ pełnią rolę BGP EVPN Route Reflector (i często Anycast-RP dla multicastu PIM). Drenaż `ALPHA-SPINE-01` przez GIR przenosi ECMP na `ALPHA-SPINE-02`, o ile każdy Leaf posiada aktywną sesję EVPN RR i peering RP z `ALPHA-SPINE-02`.'
        },
        {
          term: 'Mechanika drenażu Border Gateway (`ALPHA-BGW-01`) w Multi-Site',
          detail: 'Anycast/vPC BGW posiada współdzielony adres **VIP (Virtual IP)** dla terminacji VXLAN między ośrodkami oraz unikatowy **PIP (Primary IP)** wewnątrz ośrodka i dla wyborów DF. Wprowadzenie `ALPHA-BGW-01` w GIR (i/lub czyste zamknięcie portów DCI/fabric po BGP `graceful-shutdown`) wycofuje ścieżkę VIP `ALPHA-BGW-01` i przenosi rolę Designated Forwarder (DF) dla BUM na `ALPHA-BGW-02`.'
        },
        {
          term: 'Zapobieganie blackholingowi przez `evpn multisite dci-tracking` i `fabric-tracking`',
          detail: 'Gdy wszystkie łącza DCI na `ALPHA-BGW-01` padną przy sprawnych łączach do fabryki, `dci-tracking` automatycznie wycofuje Multi-Site VIP `ALPHA-BGW-01` w `DC-ALPHA`, aby przełączniki Leaf nie wysyłały ruchu do ślepego BGW. Odwrotnie, `fabric-tracking` wycofuje osiągalność po stronie DCI przy utracie uplinków fabryki.'
        },
        {
          term: 'Utrzymanie łączy operatorskich DCI bez ślepych dziur',
          detail: 'Prace operatorskie na DWDM/L2-VPN mogą zatrzymać przesył pakietów bez zdjęcia wykrywania nośnej Ethernet na porcie BGW. Zawsze wcześniej zdrenuj docelowe łącze DCI za pomocą `bgp graceful-shutdown` (społeczność RFC 8326 `65535:0` lub spadek local-pref + AS-path prepend) oraz sprzętowego BFD zanim operator dotknie światłowodu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Drenaż Multi-Site w EuroForge przed pracami na ALPHA-BGW-01 lub łączu DCI',
          detail:
            'Schemat drenażu Multi-Site ASCII:\n```\n  [DC-ALPHA Leafs] ---> (PIP/VIP) ---> [ALPHA-BGW-01] ===X DCI-Link-1 (Maint) ===> [DC-BETA BGWs]\n         |                                 (Drained)                                    ^\n         +------------> (VIP) -------> [ALPHA-BGW-02] === Active DCI-Link-2 ===========+\n\nVerify on DC-BETA & DR-GAMMA BGWs BEFORE reload:\n 1) Multi-Site DF election shifted to ALPHA-BGW-02\n 2) Remote Type-2/Type-5 next-hop = ALPHA-BGW-02 VIP/DCI path\n 3) DCI-Link-1 counters = 0 pps user traffic\n```'
        },
        {
          title: 'Zastrzeżenie dotyczące Anycast-RP i underlay multicast na Spine',
          detail:
            'Jeśli `DC-ALPHA` używa PIM ASM Anycast-RP na `ALPHA-SPINE-01/02` do replikacji VXLAN BUM, zweryfikuj peering MSDP/Anycast-RP i stany PIM DR na `ALPHA-SPINE-02` przed izolacją `ALPHA-SPINE-01`. W przeciwnym razie nowe grupy multicast L2VNI mogą tracić ruch BUM podczas prac na Spine.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź, że `ALPHA-SPINE-02` (dla prac na Spine) lub `ALPHA-BGW-02` (dla prac na BGW) są w 100% sprawne ze wszystkimi sesjami EVPN/DCI w stanie `Established`, a szczytowy ruch DCI mieści się w ocalałym łączu (`<45%` przed drenażem). **Ostrzeżenie o ryzyku**: nigdy nie restartuj `ALPHA-BGW-01` przed potwierdzeniem, że BGW w `DC-BETA` i `DR-GAMMA` przełączyły trasy EVPN na `ALPHA-BGW-02`; brak `dci-tracking` lub niedrenowany DCI eBGP powodują długotrwały blackholing między ośrodkami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed użyciem BGP `graceful-shutdown` lub GIR na `ALPHA-BGW-01` / `ALPHA-SPINE-01` zapisz `checkpoint pre-bgw-drain` i `snapshot create pre-bgw-01`. Jeśli drenaż DCI Link-1 wywoła straty lub przeciążenie na DCI Link-2, natychmiast wycofaj `graceful-shutdown` / wyjdź z trybu serwisowego (`no system mode maintenance`) na sprawnym węźle, przywracając podwójny ECMP w kilka sekund.'
        }
      ],
      cliTitles: [
        'Weryfikacja Multi-Site Tracking, stanu DF i włączenie BGP Graceful Shutdown na ALPHA-BGW-01 (Simulated evidence)',
        'Drenaż przez GIR oraz weryfikacja po drenażu na EuroForge BGW / Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show evpn multisite dci-links` oraz `fabric-links` potwierdzają aktywne śledzenie, `graceful-shutdown` płynnie przesuwa preferencję DCI eBGP na `ALPHA-BGW-02` przed zdjęciem łącza, a `show interface counters brief` spada do samego ruchu kontrolnego przed restartem.',
      comparisonTable: {
        title: 'Mechanika utrzymania Spine vs Border Gateway (BGW) vs łącza operatorskiego DCI',
        headers: ['Docelowy element', 'Główny promień rażenia', 'Kluczowe ryzyko blackholingu', 'Obowiązkowe mechanizmy drenażu i śledzenia'],
        rows: [
          ['Fabric Spine (`ALPHA-SPINE-01`)', '50% ECMP fabryki + 1 RR + węzeł Anycast-RP', 'Asymetria underlay/RR lub awaria PIM RP', 'GIR `system mode maintenance`; najpierw sprawdź RR i RP na `SPINE-02`'],
          ['Border Gateway (`ALPHA-BGW-01`)', 'Międzyośrodkowy VIP/PIP, DCI eBGP, Multi-Site BUM DF', 'Martwy VIP przyciągający ruch fabryki przy padłym DCI', '`evpn multisite dci-tracking` + `fabric-tracking` + BGP `graceful-shutdown` + GIR'],
          ['Łącze operatorskie DCI', 'Transport WAN/DWDM między `DC-ALPHA` i `DC-BETA`', 'Cicha jednokierunkowa/L2 utrata bez link-down', 'Sprzętowy BFD w underlay DCI + BGP `graceful-shutdown` przed pracami na włóknie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch między `DC-ALPHA` i `DC-BETA` wpada w blackhole, gdy łącze DCI na `ALPHA-BGW-01` spada podczas prac operatora',
          causes: [
            'Na fizycznych interfejsach DCI `ALPHA-BGW-01` nie skonfigurowano `evpn multisite dci-tracking`, więc BGW nadal rozgłaszał Multi-Site VIP w `DC-ALPHA`.',
            'Awaria operatora przerwała transport L2 Ethernet bez wygaszenia fizycznego portu SFP na `ALPHA-BGW-01`.'
          ],
          resolution: [
            'Skonfiguruj `evpn multisite dci-tracking` na wszystkich interfejsach DCI oraz `evpn multisite fabric-tracking` na uplinkach fabryki.',
            'Włącz agresywny BFD (`bfd interval 100 min_rx 100 multiplier 3`) na sąsiadach underlay DCI BGP i wcześniej zdrenuj ruch przez `graceful-shutdown`.'
          ]
        },
        {
          symptom: 'Po przywróceniu `ALPHA-BGW-01` ruch BUM między `DC-ALPHA` i `DR-GAMMA` przejściowo duplikuje się lub ginie',
          causes: [
            '`ALPHA-BGW-01` odzyskał status Multi-Site Designated Forwarder (DF), zanim zsynchronizowały się jego tabele NVE/BGP EVPN po stronie fabryki.',
            'Polecenie GIR `no system mode maintenance` przywróciło sąsiedztwa fabryczne i DCI jednocześnie bez opóźnienia.'
          ],
          resolution: [
            'Zweryfikuj timer `delay-restore time <seconds>` w `nve multisite border-gateway` (np. `180–300s`), aby BGW odczekał na pełną konwergencję przed przejęciem VIP/DF.',
            'Potwierdź pełne liczby prefiksów w `show nve multisite dci-links` i `show bgp l2vpn evpn summary` przed zamknięciem okna.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym jest „ślepy blackholing ruchu” podczas prac operatora na łączu DCI i dlaczego fizyczne wykrywanie link-down przed nim nie chroni?',
          a: 'B1-B2: Prace optyczne lub L2 operatora mogą po cichu przerwać przesył pakietów, podczas gdy port SFP przełącznika pozostaje `up`, wywołując blackholing do czasu wygaśnięcia timerów routingu. Szczegóły Senior: Gdy transponder DWDM lub sieć Ethernet operatora przerwie tranzyt bez zdjęcia sygnału PHY na `ALPHA-BGW-01`, BGP utrzymuje trasy aż do wygaśnięcia 90–180 s Hold-Time. BFD nad underlay DCI oraz wcześniejszy `bgp graceful-shutdown` przed dotknięciem światłowodu likwidują tę ślepą plamę. Pytanie uzupełniające: Która opcja Multi-Site wycofuje VIP BGW po padzie portów DCI? `evpn multisite dci-tracking`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego bramy Border Gateway w EuroForge wymagają jednocześnie `evpn multisite dci-tracking` i `evpn multisite fabric-tracking`?',
          a: 'B1-B2: `dci-tracking` powstrzymuje przełączniki Leaf przed wysyłaniem ruchu międzyośrodkowego do BGW bez DCI, a `fabric-tracking` zatrzymuje ruch ze zdalnych ośrodków do BGW bez łączności z własną fabryką. Szczegóły Senior: Bez `dci-tracking` `ALPHA-BGW-01` nadal przyciąga ruch z `DC-ALPHA` w ślepą uliczkę. Bez `fabric-tracking` `DC-BETA` kieruje pakiety do `ALPHA-BGW-01`, mimo że nie sięga on przełączników Leaf w `DC-ALPHA`. Obie polityki wiążą rozgłaszanie Multi-Site VIP z pełną osiągalnością end-to-end. Pytanie uzupełniające: Czy śledzenie konfiguruje się na SVI, czy na interfejsach fizycznych/port-channel? Na interfejsach fizycznych/port-channel od strony fabryki i DCI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas prac na `ALPHA-SPINE-01` w `DC-ALPHA`, dlaczego przed uruchomieniem GIR musisz sprawdzić Route Reflector i Anycast-RP na `ALPHA-SPINE-02`?',
          a: 'B1-B2: Węzły Spine często łączą tranzyt ECMP z rolami BGP EVPN Route Reflector i PIM Anycast-RP, więc usterka ocalałego Spine łamie control plane. Szczegóły Senior: Nawet jeśli fizyczne łącza na `ALPHA-SPINE-02` działają, zawieszony proces BGP EVPN RR lub brak peeringu MSDP/Anycast-RP na `SPINE-02` sprawi, że izolacja `SPINE-01` natychmiast przerwie dystrybucję tras EVPN lub ruch multicast L2VNI BUM. Najpierw zweryfikuj `show bgp l2vpn evpn summary` oraz `show ip pim rp` na `SPINE-02`. Pytanie uzupełniające: Ile pojemności Spine zostaje w trakcie prac na `SPINE-01` w fabryce z 2 Spine? 50%.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy `ALPHA-BGW-01` kończy destrukcyjną aktualizację NX-OS 10.4 i wraca po restarcie, co powstrzymuje go przed przejęciem ról Multi-Site VIP/DF zanim tabele EVPN będą gotowe?',
          a: 'B1-B2: Timer opóźnienia Multi-Site `delay-restore` wstrzymuje BGW poza aktywnym przekazywaniem VIP/DF do stabilizacji sesji BGP fabryki i DCI. Szczegóły Senior: Podobnie jak vPC `delay restore`, EVPN Multi-Site udostępnia `delay-restore` w `evpn multisite border-gateway` (zwykle 180–300 s), dzięki czemu `ALPHA-BGW-01` kończy konwergencję OSPF/BGP i synchronizuje stan Type-2/Type-3/Type-5 z `DC-ALPHA` i `DC-BETA` przed ogłoszeniem VIP i udziałem w wyborach DF. Pytanie uzupełniające: Co się stanie, jeśli zrestartujesz `ALPHA-BGW-02` przed upływem tego timera na `01`? Całkowita utrata Multi-Site między `DC-ALPHA` a `DC-BETA/DR-GAMMA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Sekwencja drenażu BGW i łącza DCI bez blackholingu',
        objectives: [
          'Zweryfikować zachowanie `evpn multisite dci-tracking` i `fabric-tracking` przy utracie łączy',
          'Przećwiczyć wstępny drenaż przez BGP `graceful-shutdown` przed pracami operatora'
        ],
        steps: [
          'Przejrzyj konfigurację `ALPHA-BGW-01`, potwierdzając `evpn multisite dci-tracking` na portach DCI i `evpn multisite fabric-tracking` na portach do Spine.',
          'Zastosuj `graceful-shutdown 300 activate` na sąsiedzie DCI eBGP w kierunku `DC-BETA` i sprawdź na BGW w `DC-BETA`, czy `ALPHA-BGW-02` stał się preferowanym next-hopem.',
          'Przełącz `ALPHA-BGW-01` w `system mode maintenance`, potwierdź 0 pps ruchu użytkowników na drenowanym łączu DCI i udokumentuj weryfikację `nve multisite` delay-restore.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-lc-degraded-capacity-ops
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-degraded-capacity-ops',
    {
      title: 'Робота та зупинка обслуговування в умовах зниженого резервування (деградовані Spine, одиничний BGW, насичений DCI)',
      designBrief:
        'Оцінюйте пороги пропускної здатності та дотримуйтеся жорстких правил зупинки Go/Abort, коли EuroForge уже працює в деградованому стані `N-1` по Spine, Border Gateway або перевантажених DCI-каналах.',
      overview:
        'Стандартні регламенти обслуговування розраховані на здоровий старт `2N` або `N+1`. На практиці корпоративні ЦОД нерідко входять у вікно змін **уже деградованими**: один оптичний модуль на `ALPHA-SPINE-02` сипле CRC-помилками, `ALPHA-BGW-02` очікує заміни RMA, або канал DCI між `DC-ALPHA` і `DC-BETA` завантажений на 70% у піку. Планове обслуговування вцілілого близнюка перетворює аномалію `N-1` на **повне розщеплення фабрики або колапс перевантаження >100%**. Інженери рівня Principal спираються на точну математику ємності, жорсткі тригери зупинки та аварійну інженерію трафіку.',
      keyConcepts: [
        {
          term: 'Нульова толерантність до SPOF: правило обовʼязкової зупинки',
          detail: 'Ніколи не ізолюйте і не перезавантажуйте єдиний вцілілий Spine (`ALPHA-SPINE-01`, коли `02` не працює), єдиний BGW (`ALPHA-BGW-01`, коли `02` офлайн) чи єдиний живий вузол vPC, окрім аварійного відновлення, явно погодженого як повний простій сервісу.'
        },
        {
          term: 'Стеля завантаження лінків перед дренажем (правило <= 45%)',
          detail: 'У симетричній схемі з двома шляхами (2 Spine, 2 BGW або 2 DCI) дренаж одного шляху подвоює навантаження на вцілілий. Якщо пікове завантаження до дренажу перевищує **45–50%**, дренаж викликає миттєве перевантаження (>90–100%), що загрожує падінням BGP/BFD, доки трафік не буде розвантажено.'
        },
        {
          term: 'Pause-and-Hold проти Roll-Forward і негайної зупинки посеред вікна',
          detail: 'Якщо під час дренажу `ALPHA-LEAF-101` виникає друга відмова: (1) якщо `101` ще НЕ почав прошиватися/перезавантажуватися — **Abort і негайний вихід із GIR**; (2) якщо `101` уже в рестарті — **Pause на `102`** і спершу відновіть `101`; (3) ніколи не накладайте другу руйнівну дію на деградовану зону.'
        },
        {
          term: 'QoS і захист Control Plane на насиченому DCI',
          detail: 'Якщо критичні роботи доводиться вести при високому завантаженні DCI, перевірте, що черги QoS надають пріоритет пакетам CS6/NC1 (маршрутизація/BFD/EVPN) та управлінню `ND-CLUSTER-01` вище за масову реплікацію сховищ, аби перевантаження не розірвало піринг BGP Multi-Site.'
        }
      ],
      architectureDetails: [
        {
          title: 'Математика ємності та ризик розщеплення при деградації EuroForge',
          detail:
            'ASCII-перевірка ємності та ризику:\n```\nHealthy 2-DCI Baseline:   DCI-1 (35% of 100G) + DCI-2 (35% of 100G) = 70G total\n  -> Drain DCI-1 => DCI-2 carries 70G (70%) -> SAFE (30% burst headroom)\n\nDegraded 2-DCI Baseline:  DCI-1 (65% of 100G) + DCI-2 (65% of 100G) = 130G total\n  -> Drain DCI-1 => DCI-2 demands 130G/100G (130%!) -> CONGESTION COLLAPSE!\n  => MANDATORY ABORT until bulk replication throttled < 45% per link.\n```'
        },
        {
          title: 'Часткова деградація Spine (асиметрична втрата плати або оптики)',
          detail:
            'Якщо `ALPHA-SPINE-02` втратив 4 з 16 аплінків до Leaf, `show bgp l2vpn evpn summary` може здаватися зеленим, поки ECMP перевантажує решту портів. Виведення `ALPHA-SPINE-01` на обслуговування залишає відключені Leaf-комутатори з **нулем** шляхів до Spine — тому перед роботами перевіряйте >=1 живий аплінк від кожного Leaf до вцілілого Spine.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: обчисліть очікуване завантаження після дренажу (`Сума активного трафіку / Ємність вцілілого лінку`), підтвердьте незалежний шлях кожного Leaf/BGW через партнера та отримайте керівне схвалення простою за будь-якого SPOF. **Попередження про ризик**: ні GIR, ні ISSU не здатні обійти фізику пропускної здатності чи відсутнє залізо; перевантаження вцілілого DCI під час робіт часто рве сесії BFD/BGP, перетворюючи затор на повне відключення Multi-Site.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'За першої ознаки насичення вцілілого лінку (>85% або output-queue drops) чи нестабільності партнера під час дренажу негайно виконайте `no system mode maintenance` (або зніміть BGP `graceful-shutdown`), повернувши ECMP на всі шляхи за секунди. Якщо оновлення вже в середині перезавантаження, обмежте некритичну реплікацію на рівні серверів/СХД і заморозьте всі наступні вузли (`ALPHA-LEAF-102`, `ALPHA-BGW-02`) до відновлення резерву `2N`.'
        }
      ],
      cliTitles: [
        'Аудит насичення лінків, скидань черг і досяжності Spine з кожного Leaf перед дренажем (Simulated evidence)',
        'Екстрена зупинка дренажу GIR та перевірка QoS Control Plane (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): перевірки швидкості та помилок виявляють приховані CRC-збої або >45% завантаження до старту дренажу, а екстрена зупинка через `no system mode maintenance` + `no graceful-shutdown` миттєво повертає балансування ECMP.',
      comparisonTable: {
        title: 'Матриця рішень Go / Hold / Abort за деградованого резервування',
        headers: ['Виявлена несправність до або під час вікна', 'Наслідок у разі продовження робіт', 'Обовʼязкова інженерна дія', 'Шлях виправлення / виняток'],
        rows: [
          ['`ALPHA-SPINE-02` не працює або бракує аплінків Leaf', '100% внутрішньофабрична ізоляція відповідних Leaf', 'HARD ABORT — не дренувати `ALPHA-SPINE-01`', 'Спершу відновити апаратуру `SPINE-02`'],
          ['`ALPHA-BGW-02` офлайн або DCI-лінки лежать', 'Повний розрив `DC-ALPHA <-> DC-BETA/DR-GAMMA`', 'HARD ABORT — не чіпати `ALPHA-BGW-01`', 'Аварійне схвалення простою CAB + перемикання на `DR-GAMMA`'],
          ['Кожен DCI завантажений >50% тривало', '>100% перевантаження і tail-drop на вцілілому DCI', 'HOLD / ABORT до зниження <45% на лінк', 'Зупинити/обмежити міжсайтову реплікацію СХД'],
          ['`ALPHA-LEAF-102` має впалий vPC keepalive', 'Ризик dual-active або блокування всієї стійки', 'HOLD — відновити `peer-keepalive` до робіт на `101`', 'Перевірити OOB `mgmt0` і маршрутизацію VRF'],
          ['CRC-помилки на вцілілому лінку під час дренажу', 'Мовчазне пошкодження 100% перекинутого трафіку', 'ABORT дренажу; замінити оптику/патч до повтору', 'Замінити SFP/патчкорд на деградованому партнері']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дренаж DCI-1 при 55% завантаженні викликає постійні флапи сесій BGP EVPN через DCI-2',
          causes: [
            'Сумарний трафік (`110%` ємності одного DCI) переповнив вихідні черги DCI-2, витісняючи непріоритетні пакети BGP keepalive або BFD.',
            'Масовий VXLAN-трафік і службові пакети control plane ділили одну стандартну чергу без захисту CoPP/egress QoS.'
          ],
          resolution: [
            'Негайно зупиніть дренаж (`no graceful-shutdown` / поверніть DCI-1), щоб зняти перевантаження.',
            'Перед новим вікном обмежте міжсайтову реплікацію нижче 45% на лінк і перевірте виділення черг DSCP CS6/EF для BGP/BFD.'
          ]
        },
        {
          symptom: 'Після переведення `ALPHA-SPINE-01` у GIR комутатор `ALPHA-LEAF-104` повністю втрачає звʼязок VXLAN EVPN, хоча `ALPHA-SPINE-02` працює',
          causes: [
            'Фізичний аплінк `ALPHA-LEAF-104` до `ALPHA-SPINE-02` уже був мертвим (`err-disabled` або обрив оптики) до початку робіт і залишився непоміченим.',
            'Після дренажу `ALPHA-SPINE-01` вузол `ALPHA-LEAF-104` опинився в повній ізоляції.'
          ],
          resolution: [
            'Негайно виведіть `ALPHA-SPINE-01` із GIR (`no system mode maintenance`), відновивши звʼязок `ALPHA-LEAF-104`.',
            'Полагодьте лінк `ALPHA-LEAF-104 <-> ALPHA-SPINE-02` і підтвердьте повне N-Spine резервування на всіх Leaf перед повтором.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 45–50% пікового завантаження — це максимальна безпечна стеля перед дренажем одного з двох шляхів Spine чи DCI?',
          a: 'B1-B2: Дренаж одного з двох рівних шляхів подвоює трафік на вцілілому лінку, тому >50% до дренажу перевищить 100% каналу. Деталі Senior: Поріг 45% залишає 10% буфера під мікровсплески, інкапсуляцію VXLAN та неідеальне хешування потоків. Перевищення 100% спричиняє відкидання в чергах, що здатно звалити BFD/BGP keepalive й покласти вцілілий канал. Уточнення: Що робити, якщо бізнес-трафік тримається на рівні 65%? Обмежити фонову реплікацію або перенести вікно на години найменшого навантаження.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка прихована передумова перетворює рутинне оновлення `ALPHA-SPINE-01` на повну ізоляцію стійки `ALPHA-LEAF-104`?',
          a: 'B1-B2: Непомічений раніше мертвий аплінк між `ALPHA-LEAF-104` і `ALPHA-SPINE-02` робить цей Leaf повністю відрізаним після дренажу `SPINE-01`. Деталі Senior: У великій фабриці втрата 1 із 2 аплінків на одному Leaf не викликає простою, тому попередження іноді пропускають. Перед роботами на Spine обовʼязково перевірте, що кожен Leaf має активну суміжність OSPF/BGP/BFD до вцілілих Spine. Уточнення: Які команди на `SPINE-02` підтверджують підключення всіх Leaf? Звірка лічильників `show ip ospf neighbors` і `show lldp neighbors`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Припустімо, `ALPHA-BGW-01` уже вийшов із ладу й чекає RMA, а `ALPHA-BGW-02` потребує термінового патчу безпеки. Як це проводити?',
          a: 'B1-B2: Оформлювати як плановий простій без резервування з явним схваленням CAB/керівництва та перемиканням сервісів на `DR-GAMMA`, а не як безшовне обслуговування. Деталі Senior: Оскільки `ALPHA-BGW-02` є єдиною точкою відмови Multi-Site для `DC-ALPHA`, його патч або рестарт розірве всі канали `DC-ALPHA <-> DC-BETA` на час перезавантаження. Або відкладіть до повернення `BGW-01`, або перенесіть stateful-застосунки в `DC-BETA`/`DR-GAMMA` перед патчем. Уточнення: Чи допоможе тут GIR? Ні — у `DC-ALPHA` не лишилося партнера BGW для перенесення трафіку.',
          difficulty: 'Senior'
        },
        {
          q: 'Посеред вікна ви щойно дренували `ALPHA-LEAF-101` через GIR і збираєтеся його перезавантажувати, аж раптом прилітає алерт про високі CRC-помилки на аплінку `ALPHA-LEAF-102`. Ваше рішення?',
          a: 'B1-B2: Негайно зупиніться — виведіть `101` із GIR без перезавантаження, відновіть подвійне резервування й спершу замініть оптику на `102`. Деталі Senior: Оскільки `101` ще не увійшов у незворотну фазу рестарту/прошивки, скасування займає секунди командою `no system mode maintenance`. Перезавантаження `101` змусить 100% трафіку стійки йти через деградоване волокно на `102`, що загрожує масовим пошкодженням пакетів або падінням лінку. Завжди застосовуйте правило зупинки до точки неповернення. Уточнення: А якщо `101` уже перезавантажувався? Не чіпайте `102`, дочекайтеся повернення `101`, і вже потім дренуйте `102` для заміни оптики.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання Go/Abort при деградованій ємності та розрахунок насичення',
        objectives: [
          'Розрахувати навантаження після дренажу в асиметричних і деградованих топологіях',
          'Виконати екстрене переривання GIR посеред вікна при появі помилок на вцілілому лінку'
        ],
        steps: [
          'Маючи `DC-ALPHA <-> DC-BETA` із трафіком 118 Гбіт/с на двох лінках 100G DCI (~59 Гбіт/с на кожен), обчисліть навантаження на вцілілий канал при дренажі одного DCI та визначте цільовий ліміт обмеження реплікації.',
          'Проаналізуйте симульований `show ip ospf neighbors` на `ALPHA-LEAF-101..104`, щоб виявити Leaf зі втраченим лінком до `ALPHA-SPINE-02`.',
          'Запишіть послідовність із 3 команд екстреного скасування для відновлення `ALPHA-SPINE-01` і перевірки повернення BGP EVPN.'
        ]
      }
    },
    {
      title: 'Praca i przerywanie utrzymania przy ograniczonej redundancji (zdegradowane Spine, pojedynczy BGW, wysycone DCI)',
      designBrief:
        'Określaj progi przepustowości i egzekwuj twarde reguły przerwania Go/Abort, gdy EuroForge pracuje już w zdegradowanym stanie `N-1` na Spine, Border Gateway lub wysyconych łączach DCI.',
      overview:
        'Standardowe procedury serwisowe zakładają zdrowy punkt wyjścia `2N` lub `N+1`. Rzeczywiste centra danych często wchodzą w okno zmian **już zdegradowane**: jeden moduł optyczny na `ALPHA-SPINE-02` sypie błędami CRC, `ALPHA-BGW-02` czeka na wymianę RMA albo łącze DCI między `DC-ALPHA` i `DC-BETA` pracuje przy 70% obciążenia szczytowego. Rutynowe wyłączenie sprawnego bliźniaka zamienia anomalię `N-1` w **całkowity podział fabryki lub zapaść przeciążeniową >100%**. Inżynierowie Principal egzekwują ścisłą matematykę pasma, twarde wyzwalacze przerwania oraz awaryjne odciążenie ruchu.',
      keyConcepts: [
        {
          term: 'Zero tolerancji dla SPOF: reguła obowiązkowego przerwania',
          detail: 'Nigdy nie izoluj ani nie restartuj jedynego działającego Spine (`ALPHA-SPINE-01`, gdy `02` nie działa), jedynego BGW (`ALPHA-BGW-01`, gdy `02` jest offline) ani jedynego aktywnego węzła vPC, chyba że wykonujesz awaryjną naprawę jawnie zatwierdzoną jako pełny przestój usługi.'
        },
        {
          term: 'Limit obciążenia przed drenażem (zasada <= 45%)',
          detail: 'W symetrycznym układzie dwóch ścieżek (2 Spine, 2 BGW lub 2 DCI) drenowanie jednej podwaja obciążenie ocalałego toru. Jeśli szczytowe obciążenie przed drenażem przekracza **45–50%**, drenaż wywołuje natychmiastowe przeciążenie (>90–100%), grożąc zrywaniem BFD/BGP do czasu odciążenia ruchu.'
        },
        {
          term: 'Pause-and-Hold vs Roll-Forward i przerwanie w trakcie okna',
          detail: 'Jeśli w trakcie drenażu `ALPHA-LEAF-101` pojawi się druga usterka: (1) jeśli `101` NIE rozpoczął jeszcze flashowania/restartu — **Abort i natychmiastowe wyjście z GIR**; (2) jeśli `101` jest w trakcie restartu — **Pause na `102`** i najpierw przywróć `101`; (3) nigdy nie nakładaj drugiej destrukcyjnej operacji na zdegradowaną domenę.'
        },
        {
          term: 'QoS i ochrona Control Plane na wysyconym DCI',
          detail: 'Gdy pilne prace muszą odbyć się na wysoko obciążonym DCI, upewnij się, że kolejki QoS priorytetyzują ruch CS6/NC1 (routing/BFD/EVPN) i zarządzanie `ND-CLUSTER-01` ponad masową replikacją pamięci masowych, aby zator nie zerwał sesji BGP Multi-Site.'
        }
      ],
      architectureDetails: [
        {
          title: 'Matematyka pojemności i ryzyko podziału przy degradacji EuroForge',
          detail:
            'Kontrola pojemności i ryzyka ASCII:\n```\nHealthy 2-DCI Baseline:   DCI-1 (35% of 100G) + DCI-2 (35% of 100G) = 70G total\n  -> Drain DCI-1 => DCI-2 carries 70G (70%) -> SAFE (30% burst headroom)\n\nDegraded 2-DCI Baseline:  DCI-1 (65% of 100G) + DCI-2 (65% of 100G) = 130G total\n  -> Drain DCI-1 => DCI-2 demands 130G/100G (130%!) -> CONGESTION COLLAPSE!\n  => MANDATORY ABORT until bulk replication throttled < 45% per link.\n```'
        },
        {
          title: 'Częściowa degradacja Spine (asymetryczna utrata karty lub optyki)',
          detail:
            'Jeśli `ALPHA-SPINE-02` stracił 4 z 16 uplinków do Leaf, `show bgp l2vpn evpn summary` może wyglądać poprawnie, podczas gdy ECMP przeciąża pozostałe porty. Wyłączenie `ALPHA-SPINE-01` do prac pozbawia odłączone przełączniki Leaf **wszelkich** ścieżek Spine — wymagając kontroli wstępnej, że każdy Leaf ma >=1 zdrowy uplink do ocalałego Spine.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: oblicz prognozowane obciążenie po drenażu (`Suma aktywnego ruchu / Pojemność ocalałego łącza`), zweryfikuj niezależną ścieżkę każdego Leaf/BGW przez partnera oraz uzyskaj akceptację przestoju dla każdego SPOF. **Ostrzeżenie o ryzyku**: ani GIR, ani ISSU nie przeskoczą fizyki pasma ani brakującego sprzętu; przeciążenie ocalałego łącza DCI podczas prac często zrywa BFD/BGP, zmieniając zator w całkowite odcięcie Multi-Site.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przy pierwszym objawie wysycenia ocalałego łącza (>85% lub odrzucenia w kolejkach wyjściowych) albo niestabilności partnera podczas drenażu natychmiast uruchom `no system mode maintenance` (lub usuń BGP `graceful-shutdown`), przywracając ECMP na wszystkie ścieżki w kilka sekund. Jeśli aktualizacja trwa już w trakcie restartu, zdław niekrytyczną replikację po stronie serwerów/storage i zamroź kolejne węzły (`ALPHA-LEAF-102`, `ALPHA-BGW-02`) do powrotu pełnego `2N`.'
        }
      ],
      cliTitles: [
        'Audyt wysycenia łączy, odrzuceń kolejek i osiągalności Spine z każdego Leaf przed drenażem (Simulated evidence)',
        'Awaryjne przerwanie drenażu GIR i weryfikacja QoS Control Plane (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): kontrola obciążenia i błędów ujawnia ukryte błędy CRC lub wysycenie >45% przed drenażem, a przerwanie przez `no system mode maintenance` + `no graceful-shutdown` natychmiast przywraca podział ruchu ECMP.',
      comparisonTable: {
        title: 'Macierz decyzji Go / Hold / Abort przy zdegradowanej redundancji',
        headers: ['Wykryta usterka przed lub w trakcie okna', 'Skutek kontynuowania prac', 'Obowiązkowa decyzja inżynierska', 'Ścieżka naprawy / wyjątek'],
        rows: [
          ['`ALPHA-SPINE-02` nie działa lub brakuje uplinków Leaf', '100% odcięcia wewnątrz fabryki dla części Leaf', 'HARD ABORT — nie drenuj `ALPHA-SPINE-01`', 'Najpierw przywróć sprzęt `SPINE-02`'],
          ['`ALPHA-BGW-02` offline lub padły łącza DCI', 'Całkowita przerwa `DC-ALPHA <-> DC-BETA/DR-GAMMA`', 'HARD ABORT — nie dotykaj `ALPHA-BGW-01`', 'Awaryjna zgoda CAB na przestój + przełączenie na `DR-GAMMA`'],
          ['Łącza DCI trwale obciążone >50% każde', '>100% przeciążenia i tail-drop na ocalałym DCI', 'HOLD / ABORT aż ruch spadnie <45% na łącze', 'Wstrzymaj/zdław międzyośrodkową replikację storage'],
          ['`ALPHA-LEAF-102` ma uszkodzony vPC keepalive', 'Ryzyko dual-active lub zawieszenia szafy', 'HOLD — napraw `peer-keepalive` przed pracami na `101`', 'Sprawdź dostęp OOB `mgmt0` i routing VRF'],
          ['Błędy CRC na ocalałym łączu w trakcie drenażu', 'Ciche uszkodzenie 100% przełączonego ruchu', 'ABORT drenażu; wymień optykę/kabel przed ponowieniem', 'Wymień SFP/patchcord na zdegradowanym bliźniaku']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Drenowanie DCI-1 przy 55% obciążenia wywołuje ciągłe flapy sesji BGP EVPN przez DCI-2',
          causes: [
            'Łączny ruch (`110%` pojemności pojedynczego DCI) wysycił kolejki wyjściowe DCI-2, głodząc niepriorytetyzowane pakiety BGP keepalive lub BFD.',
            'Masowy ruch VXLAN i pakiety control plane dzieliły domyślną kolejkę bez separacji CoPP/egress QoS.'
          ],
          resolution: [
            'Natychmiast przerwij drenaż (`no graceful-shutdown` / przywróć DCI-1), aby zdjąć zator.',
            'Przed ponowieniem okna ogranicz replikację między DC poniżej 45% pojemności łącza i potwierdź kolejkowanie DSCP CS6/EF dla BGP/BFD.'
          ]
        },
        {
          symptom: 'Po przejściu `ALPHA-SPINE-01` w GIR przełącznik `ALPHA-LEAF-104` całkowicie traci łączność VXLAN EVPN, mimo że `ALPHA-SPINE-02` działa',
          causes: [
            'Fizyczny uplink `ALPHA-LEAF-104` do `ALPHA-SPINE-02` był już wcześniej martwy (`err-disabled` lub uszkodzony światłowód) i umknął uwadze.',
            'Po zdrenowaniu `ALPHA-SPINE-01` przełącznik `ALPHA-LEAF-104` został odcięty jak wyspa.'
          ],
          resolution: [
            'Natychmiast wyprowadź `ALPHA-SPINE-01` z GIR (`no system mode maintenance`), przywracając łączność `ALPHA-LEAF-104`.',
            'Napraw łącze `ALPHA-LEAF-104 <-> ALPHA-SPINE-02` i potwierdź pełną redundancję `N`-Spine na wszystkich Leaf przed ponowną próbą.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 45–50% szczytowego obciążenia to bezpieczne maksimum przed drenażem jednej ze ścieżek w parze Spine lub DCI?',
          a: 'B1-B2: Drenaż jednej z dwóch równych ścieżek podwaja ruch na ocalałym łączu, więc >50% przed drenażem przekroczy 100% pasma. Szczegóły Senior: Próg 45% zostawia 10% bufora na mikro-skoki, narzut nagłówka VXLAN i niedoskonałe haszowanie przepływów. Przekroczenie 100% powoduje zrzuty w kolejkach, zdolne zerwać BFD/BGP keepalive i położyć ocalałe łącze. Pytanie uzupełniające: Co zrobić, jeśli ruch biznesowy utrzymuje się na poziomie 65%? Ograniczyć replikację w tle lub przenieść okno na porę niższego ruchu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaki ukryty warunek wstępny zamienia rutynową aktualizację `ALPHA-SPINE-01` w całkowite odcięcie szafy `ALPHA-LEAF-104`?',
          a: 'B1-B2: Przeoczone wcześniej martwe łącze między `ALPHA-LEAF-104` a `ALPHA-SPINE-02` zostawia ten Leaf bez żadnej ścieżki po drenażu `SPINE-01`. Szczegóły Senior: W dużej fabryce utrata 1 z 2 uplinków na pojedynczym Leaf nie wywołuje przestoju, więc alarmy bywają lekceważone. Przed pracami na Spine MUSISZ sprawdzić, czy każdy pojedynczy Leaf ma aktywne sąsiedztwo OSPF/BGP/BFD do ocalałych Spine. Pytanie uzupełniające: Które polecenia na `SPINE-02` potwierdzają podłączenie wszystkich Leaf? Kontrola liczby sąsiadów w `show ip ospf neighbors` i `show lldp neighbors`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Załóżmy, że `ALPHA-BGW-01` jest już wyłączony do RMA, a `ALPHA-BGW-02` wymaga pilnej łatki bezpieczeństwa. Jak przeprowadzić ten proces?',
          a: 'B1-B2: Potraktuj to jako planowany przestój bez redundancji wymagający jawnej zgody CAB/zarządu i przełączenia aplikacji na `DR-GAMMA`, a nie jako prace bezprzerwowe. Szczegóły Senior: Ponieważ `ALPHA-BGW-02` jest pojedynczym punktem awarii Multi-Site dla `DC-ALPHA`, jego łatka lub restart przetnie łączność `DC-ALPHA <-> DC-BETA` na czas rozruchu. Albo odłóż prace do powrotu `BGW-01`, albo przenieś aplikacje stanowe do `DC-BETA`/`DR-GAMMA` przed aktualizacją. Pytanie uzupełniające: Czy GIR cokolwiek tu da? Nie — w `DC-ALPHA` nie ma już drugiego BGW do przejęcia ruchu.',
          difficulty: 'Senior'
        },
        {
          q: 'W połowie okna właśnie zdrenowałeś `ALPHA-LEAF-101` przez GIR i masz wykonać restart, gdy pojawia się alarm wysokich błędów CRC na łączu `ALPHA-LEAF-102`. Jaka jest Twoja decyzja?',
          a: 'B1-B2: Przerwij natychmiast — wyjdź z GIR na `101` przed restartem, przywróć pełną redundancję i najpierw wymień optykę na `102`. Szczegóły Senior: Ponieważ `101` nie wszedł jeszcze w nieodwracalny restart ani zapis flash, wycofanie trwa sekundy przez `no system mode maintenance`. Kontynuacja restartu `101` wrzuciłaby 100% ruchu szafy na psujący się światłowód na `102`, grożąc masowym uszkodzeniem pakietów lub zerwaniem linku. Zawsze stosuj zasadę zatrzymania przed punktem bez powrotu. Pytanie uzupełniające: A jeśli `101` był już w trakcie restartu? Nie dotykaj `102`, poczekaj na powrót `101`, a potem zdrenuj `102` do wymiany wkładki.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja Go/Abort przy zdegradowanej pojemności i matematyka wysycenia',
        objectives: [
          'Obliczyć obciążenie po drenażu w asymetrycznych i zdegradowanych topologiach',
          'Wykonać awaryjne przerwanie GIR w trakcie okna przy błędach na ocalałym łączu'
        ],
        steps: [
          'Mając `DC-ALPHA <-> DC-BETA` przenoszące 118 Gbps na dwóch łączach 100G DCI (~59 Gbps każde), policz obciążenie po drenażu jednego DCI i określ wymagany limit dławienia replikacji.',
          'Przeanalizuj symulowane wyjście `show ip ospf neighbors` dla `ALPHA-LEAF-101..104`, aby wykryć Leaf z uszkodzonym łączem do `ALPHA-SPINE-02`.',
          'Zapisz sekwencję 3 poleceń awaryjnego przerwania przywracającą `ALPHA-SPINE-01` oraz weryfikującą powrót BGP EVPN.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-lc-cab-validation-gate
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-lc-cab-validation-gate',
    {
      title: 'Пакет доказів Change Advisory Board (CAB), бізнес-валідація, обовʼязкові критерії Go/Hold/No-Go та вікна відкату',
      designBrief:
        'Сформуйте аудитований пакет доказів CAB і бізнес-валідацію SLA для змін життєвого циклу EuroForge, поєднуючи чесні лабораторні/симульовані свідчення, ворота Go/Hold/No-Go та захищені вікна відкату.',
      overview:
        'Технічна досконалість розсипається без дисципліни управління змінами. Інженер рівня Principal, подаючи оновлення NX-OS або топологічну зміну Multi-Site у EuroForge на розгляд **Change Advisory Board (CAB)**, надає обʼєктивний, спростовний **Пакет доказів (Evidence Pack)** — а не туманні обіцянки на кшталт «ISSU проходить непомітно». Повноцінний пакет CAB поєднує карту радіуса ураження, точні шляхи Upgrade Matrix, перевірку багів DDTS, підтверджені SHA-512 і **чітко розмежовані симульовані/лабораторні та живі продакшн-перевірки** разом із хронометрованими воротами **Go / Hold / No-Go** та **захищеним вікном відкату (Point of No Return)**, щоб EuroForge ніколи не увійшов у робочий ранок напів-оновленим.',
      keyConcepts: [
        {
          term: 'Склад пакета доказів CAB і чесність свідчень',
          detail: 'Кожен запис CAB містить: (1) точний інвентар і радіус ураження (`ALPHA-BGW-01/02`, `ND-CLUSTER-01`), (2) шлях у Cisco Matrix + звіт по DDTS у Release Notes, (3) логи SHA-512 завантажених образів, (4) явний перелік незворотних кроків (напр., EPLD), і (5) чесне маркування **Simulated/Lab evidence** окремо від **живих передперевірок**.'
        },
        {
          term: 'Захищене вікно відкату та Точка неповернення (PONR)',
          detail: '4-годинне вікно CAB (`00:00–04:00`) **не** означає оновлення до `03:55`. Останні 60–90 хвилин (`02:30` чи `03:00` — жорстке відсікання) резервуються виключно під відкат і перевірку. Якщо етап N вибивається з графіка за межу PONR, команда негайно запускає детермінований відкат замість ризику в робочі години.'
        },
        {
          term: 'Обовʼязкові ворота Go / Hold / No-Go (`T-24h`, `T-0`, `T+Drain`, `T+Insert`)',
          detail: 'Чотири формальні барʼєри запобігають каскадним помилкам: `T-24h` (заливка та SHA-512/flash), `T-0` (живе резервування `2N` і трафік <=45%), `T+Drain` (нуль неочікуваних втрат і партнер несе навантаження до рестарту) та `T+Insert` (чистий diff знімків + бізнес-проби до переходу на партнера).'
        },
        {
          term: 'Бізнес-валідація понад `show bgp`',
          detail: 'Зеленого `show bgp l2vpn evpn summary` недостатньо. Фінальне закриття вимагає синтетичних L2/L3-проб застосунків між `DC-ALPHA <-> DC-BETA <-> DR-GAMMA`, перевірки затримки кластерів БД/vMotion, статусу `In-Sync` у `ND-CLUSTER-01` і втрат пакетів `< 0.01%`.'
        }
      ],
      architectureDetails: [
        {
          title: '4-годинне вікно CAB у EuroForge і таймлайн відкату',
          detail:
            'ASCII-бюджет часу вікна:\n```\n[T-24h] Pre-stage images, SHA-512, Upgrade Matrix, checkpoint backups\n   |\n[00:00 T-0 Gate]      Confirm 2N health, 0 cores, DCI <45% -> GO / NO-GO\n[00:15 T+Drain]     GIR on Node-1 -> Verify peer carries 100% -> GO / ABORT\n[00:30-01:30]       Upgrade & verify Node-1 + business probes -> PASS / BACKOUT\n[01:30-02:45]       GIR & Upgrade Node-2 + full fabric probes\n[02:45 HARD PONR]   Point of No Return: If Node-2 or fabric unverified -> BACKOUT!\n[02:45-04:00]       Protected Backout & Final Business SLA Sign-off Buffer\n```'
        },
        {
          title: 'Чому чесність доказів захищає інженерну репутацію',
          detail:
            'Ніколи не видавайте синтетичні результати симулятора або шаблони dry-run за перевірені результати продакшн-пристроїв. Документація CAB повинна явно позначати будь-які лабораторні прогони як **Simulated evidence**, тоді як реальні перевірки з `ALPHA-LEAF-101` чи `ND-CLUSTER-01` додаються з мітками часу й контрольними сумами.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: письмове затвердження CAB, перевірений доступ до консольного OOB-сервера, черговий власник застосунків для синтетичних тестів та відкритий міст Go/No-Go. **Попередження про ризик**: запуск оновлення другої половини резервної пари (`ALPHA-BGW-02` чи `ALPHA-LEAF-102`) після Точки неповернення (`PONR`) без достатнього буфера відкату — найчастіша причина затяжних денних інцидентів P1.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зафіксуйте покрокові процедури відкату в пакеті CAB до `T-0`: (1) збій конфігурації -> `rollback running-config checkpoint <name> atomic` + відкат наміру в NDFC (< 5 хв), (2) проблема під час дренажу до рестарту -> `no system mode maintenance` (< 2 хв), (3) регресія ПЗ після оновлення -> GIR-дренаж + `install all nxos bootflash:<prior.bin>` (< 20 хв на вузол у межах захищеного 75-хвилинного буфера).'
        }
      ],
      cliTitles: [
        'Формування аудитованого передзмінного архіву доказів на комутаторі EuroForge (Simulated evidence)',
        'Команди післязмінної перевірки Control Plane, diff знімків і валідації SLA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): передзмінний архів зберігає конфігурацію, checkpoint, хеш SHA-512 і вивід `install all impact`; післязмінні `show snapshots compare`, `show nve peers` та міжсайтовий `ping` у VRF підтверджують відсутність регресій перед закриттям CAB.',
      comparisonTable: {
        title: 'Етапні ворота життєвого циклу CAB у EuroForge та критерії підписання',
        headers: ['Етапні ворота', 'Час', 'Обовʼязкові артефакти перевірки', 'Тригер No-Go / відкату'],
        rows: [
          ['`T-24h` Підготовка', 'За 24 год до вікна', 'Upgrade Matrix, аудит DDTS, `sha512sum`, вільний Flash', 'Відсутній шлях у матриці, повний Flash або помилка хешу'],
          ['`T-0` Відкриття вікна', '`00:00`', 'Резерв `2N` справний, `0` core-дампів, DCI/Spine <45%, OOB OK', 'Деградований партнер, активна аварія або >50% навантаження'],
          ['`T+Drain` Після GIR', 'Після GIR', 'Лічильники дренованого вузла порожні, партнер несе потік', 'Вцілілий лінк >85%, втрата пакетів або приховані orphan-порти'],
          ['`T+Insert` Після Вузол-1', 'Після Вузол-1', 'Чистий `show snapshots compare`, NDFC `In-Sync`, проби застосунків OK', 'Брак маршрутів EVPN, помилка vPC або падіння SLA застосунків'],
          ['`PONR` Відсікання відкату', '`T-75хв` до кінця', 'Обидва вузли перевірено АБО запуск детермінованого відкату', 'Відставання від графіка за межу з неперевіреним партнером']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі мережеві перевірки CLI (`show bgp l2vpn evpn summary`, `show vpc`) зелені після оновлення, але власники застосунків фіксують таймаути кластера БД між `DC-ALPHA` і `DC-BETA`',
          causes: [
            'Регресія MTU або розбіжність інкапсуляції VXLAN на оновленому інтерфейсі/NVE відкидає великі кадри БД, поки малі пакети BGP/ICMP проходять.',
            'Асиметричний зворотний шлях через частково повернутий BGW влучає у stateful-фаєрвол між майданчиками.'
          ],
          resolution: [
            'Виконайте `ping <dst> df-bit packet-size 8972 vrf EUROFORGE-PROD` між `DC-ALPHA <-> DC-BETA`, щоб виявити blackhole MTU/PMTUD.',
            'Перевірте відповідність у NDFC (`In-Sync`) і MTU інтерфейсів (`9216`), за потреби ізолюючи або відкочуючи проблемний вузол.'
          ]
        },
        {
          symptom: 'Оновлення Вузол-1 затягнулося на 75 хвилин довше плану, зсунувши старт Вузол-2 за Точку неповернення (PONR)',
          causes: [
            'Непередбачене оновлення EPLD або розбір затримки `delay restore` зʼїли часовий буфер.',
            'Тиск «обовʼязково добити пару сьогодні» штовхає команду зʼїсти час, зарезервований під відкат.'
          ],
          resolution: [
            'Дотримуйтеся жорсткого правила PONR у CAB: зупиніться на перевіреному Вузол-1 (тимчасово співіснуючі версії, якщо допустимо, або відкат Вузол-1 у межах буфера).',
            'Ніколи не стартуйте Вузол-2 після PONR; перенесіть Вузол-2 на окреме узгоджене вікно CAB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому у вікні CAB необхідно резервувати формальну Точку неповернення (PONR) за 60–90 хвилин до завершення вікна?',
          a: 'B1-B2: Без жорсткого відсікання PONR пізній збій не залишає часу на відкат, переводячи зламану або напівоновлену фабрику в робочі години. Деталі Senior: Якщо 4-годинне вікно триває `00:00–04:00`, запуск Вузол-2 о `03:15` не лишає запасу на випадок зависання завантаження чи 20-хвилинного даунгрейду `install all` зі збіжністю EVPN. Відсікання о `02:45` гарантує детерміноване відновлення до приходу користувачів. Уточнення: Що робити, якщо о `02:45` Вузол-1 здоровий і перевірений? Заморозити Вузол-2 на нове вікно (якщо змішані версії підтримуються) або відкотити Вузол-1 у межах буфера.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `ping` та `show bgp l2vpn evpn summary` не можуть бути єдиними критеріями виходу з вікна обслуговування Multi-Site?',
          a: 'B1-B2: Control plane та малі ICMP-пакети можуть проходити без проблем, поки jumbo-кадри застосунків, мультикаст BUM або stateful-потоки падають. Деталі Senior: Бізнес-валідація мусить перевіряти реальні тракти даних: jumbo-тести DF-bit (`8972`+ байт через VXLAN), синтетичні HTTP/SQL-проби у tenant VRF між `DC-ALPHA` і `DC-BETA`, статус `In-Sync` у NDFC і відсутність tail-drop на DCI. Уточнення: Хто має підтверджувати рівень застосунків? Призначений черговий SRE/власник застосунку через синтетичні проби.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що входить до пакета доказів CAB рівня Principal для оновлення NX-OS 10.4 Multi-Site і як позначати симульовані дані проти реальних?',
          a: 'B1-B2: Пакет включає карту радіуса впливу, підтвердження Upgrade Matrix, аналіз DDTS, логи SHA-512, список незворотних кроків і чесне маркування лабораторних та продакшн-виводів. Деталі Senior: Змішування прогонів симулятора зі справжньою телеметрією вводить рецензентів в оману. Позначайте будь-які перевірки Containerlab/симулятора як `Simulated evidence`, додавайте реальні `sha512sum` і `show install all impact` із цільових комутаторів EuroForge та чітко виділяйте односторонні кроки EPLD/схеми. Уточнення: Навіщо явно перелічувати незворотні кроки? Щоб CAB розумів реальну вартість і час відкату після фіксації.',
          difficulty: 'Senior'
        },
        {
          q: 'Ви чисто оновили `ALPHA-LEAF-101` і `ALPHA-LEAF-102`, `show snapshots compare` має нульову різницю, але `ND-CLUSTER-01` позначає обидва Leaf як `Out-of-Sync`. Чи можна закривати заявку CAB?',
          a: 'B1-B2: Ні — залишення NDFC у стані `Out-of-Sync` загрожує тим, що майбутні автоматичні деплої тихо перезапишуть або зламають конфігурацію фабрики. Деталі Senior: Негайно відкрийте diff відповідності у NDFC (`Preview` / `View Pending Config`). Часто 10.4(x) змінює форматування CLI або додає нові рядки за замовчуванням, які парсер NDFC фіксує до запуску `Recalculate` чи оновлення політики. Узгодьте й перевірте розбіжність перед закриттям CAB. Уточнення: Чи можна наосліп натискати `Deploy` у NDFC без перегляду diff? Ніколи — спершу завжди інспектуйте згенеровані зміни CLI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Складання пакета доказів CAB для EuroForge та бізнес-воріт валідації',
        objectives: [
          'Зібрати повний чекліст CAB із чесним розмежуванням симульованих і живих доказів',
          'Розрахувати жорстку Точку неповернення (PONR) для 4-годинного вікна оновлення пари BGW'
        ],
        steps: [
          'Складіть 1-сторінковий регламент CAB для оновлення `ALPHA-BGW-01` і `ALPHA-BGW-02` з NX-OS `10.3(4a)M` до `10.4(3)F` у вікні `00:00–04:00`.',
          'Вкажіть точні часові мітки `T-0`, `T+Drain`, `T+Insert` і `PONR` (`02:45`), а також чіткі тригери зупинки/відкату.',
          'Додайте критерії виходу як рівня control plane (`show bgp l2vpn evpn`, `show snapshots compare`), так і бізнес-рівня (jumbo VRF ping із `df-bit`, синтетичні тести застосунків, відповідність `ND-CLUSTER-01`).'
        ]
      }
    },
    {
      title: 'Pakiet dowodowy Change Advisory Board (CAB), walidacja biznesowa, obowiązkowe kryteria Go/Hold/No-Go i okna wycofania',
      designBrief:
        'Zbuduj audytowalny pakiet dowodów CAB oraz bramkę walidacji SLA biznesowego dla zmian cyklu życia EuroForge, łącząc uczciwe rozróżnienie dowodów lab/sim od produkcyjnych, punkty Go/Hold/No-Go i chronione okna powrotu.',
      overview:
        'Doskonałość techniczna upada bez dyscypliny zarządzania zmianą. Inżynier Principal składający aktualizację NX-OS lub zmianę topologii Multi-Site EuroForge przed **Change Advisory Board (CAB)** dostarcza obiektywny, weryfikowalny **Pakiet Dowodowy (Evidence Pack)** — nigdy ogólnikowych zapewnień w rodzaju „ISSU jest bezprzerwowe”. Pełny pakiet CAB łączy mapę promienia rażenia, dokładne ścieżki Upgrade Matrix, przegląd błędów DDTS, zweryfikowane sumy SHA-512 oraz **jawnie oddzielone dowody symulowane/labowe od odczytów produkcyjnych** z czasowymi bramkami **Go / Hold / No-Go** i **chronionym oknem wycofania (Point of No Return)**, aby EuroForge nigdy nie wszedł w poranne godziny szczytu w połowie aktualizacji.',
      keyConcepts: [
        {
          term: 'Skład Pakietu Dowodowego CAB i uczciwość dowodów',
          detail: 'Każdy rekord CAB zawiera: (1) dokładną inwentaryzację i promień rażenia (`ALPHA-BGW-01/02`, `ND-CLUSTER-01`), (2) ścieżkę Cisco Matrix + analizę DDTS z Release Notes, (3) logi SHA-512 wgranych obrazów, (4) jawną listę kroków nieodwracalnych (np. flash EPLD) oraz (5) uczciwe oznaczenie **Simulated/Lab evidence** osobno od **żywych kontroli wstępnych**.'
        },
        {
          term: 'Chronione okno wycofania i Punkt Bez Powrotu (PONR)',
          detail: 'Czterogodzinne okno CAB (`00:00–04:00`) **nie** oznacza aktualizowania do `03:55`. Ostatnie 60–90 minut (`02:30` lub `03:00` jako twarde odcięcie) rezerwuje się wyłącznie na wycofanie i walidację. Jeśli krok N przekroczy harmonogram poza PONR, zespół natychmiast uruchamia deterministyczny powrót zamiast ryzykować przestój w godzinach pracy.'
        },
        {
          term: 'Obowiązkowe bramki Go / Hold / No-Go (`T-24h`, `T-0`, `T+Drain`, `T+Insert`)',
          detail: 'Cztery formalne progi zapobiegają błędom kaskadowym: `T-24h` (dystrybucja i SHA-512/flash), `T-0` (żywa redundancja `2N` i obciążenie <=45%), `T+Drain` (zero niespodziewanych strat i przejęcie ruchu przez partnera przed restartem) oraz `T+Insert` (czysty diff migawek + testy biznesowe przed przejściem do drugiego węzła).'
        },
        {
          term: 'Walidacja warstwy biznesowej ponad `show bgp`',
          detail: 'Zielone `show bgp l2vpn evpn summary` jest warunkiem koniecznym, lecz niewystarczającym. Ostateczne zamknięcie wymaga syntetycznych sond aplikacyjnych L2/L3 między `DC-ALPHA <-> DC-BETA <-> DR-GAMMA`, testów opóźnień klastrów baz danych/vMotion, statusu `In-Sync` w `ND-CLUSTER-01` i strat pakietów `< 0.01%`.'
        }
      ],
      architectureDetails: [
        {
          title: '4-godzinne okno CAB w EuroForge i oś czasu wycofania',
          detail:
            'Budżet czasu okna ASCII:\n```\n[T-24h] Pre-stage images, SHA-512, Upgrade Matrix, checkpoint backups\n   |\n[00:00 T-0 Gate]      Confirm 2N health, 0 cores, DCI <45% -> GO / NO-GO\n[00:15 T+Drain]     GIR on Node-1 -> Verify peer carries 100% -> GO / ABORT\n[00:30-01:30]       Upgrade & verify Node-1 + business probes -> PASS / BACKOUT\n[01:30-02:45]       GIR & Upgrade Node-2 + full fabric probes\n[02:45 HARD PONR]   Point of No Return: If Node-2 or fabric unverified -> BACKOUT!\n[02:45-04:00]       Protected Backout & Final Business SLA Sign-off Buffer\n```'
        },
        {
          title: 'Dlaczego uczciwość dowodowa chroni wiarygodność inżyniera',
          detail:
            'Nigdy nie przedstawiaj syntetycznych wyników z symulatora ani próbnych szablonów jako zweryfikowanych rezultatów produkcyjnych. Dokumentacja CAB musi wyraźnie oznaczać wszelkie testy Containerlab/symulatora jako **Simulated evidence**, podczas gdy rzeczywiste odczyty z `ALPHA-LEAF-101` lub `ND-CLUSTER-01` zawierają znaczniki czasu i sumy kontrolne.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: pisemna zgoda CAB, zweryfikowany dostęp do serwera konsolowego OOB, dyżurny właściciel aplikacji do testów syntetycznych oraz aktywny mostek Go/No-Go. **Ostrzeżenie o ryzyku**: rozpoczęcie aktualizacji drugiej połowy pary redundantnej (`ALPHA-BGW-02` lub `ALPHA-LEAF-102`) po Punkcie Bez Powrotu (`PONR`) bez odpowiedniego bufora wycofania to najczęstsza przyczyna długich porannych awarii P1.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zdefiniuj procedury powrotu dla każdego etapu w pakiecie CAB przed `T-0`: (1) błąd konfiguracji -> `rollback running-config checkpoint <name> atomic` + wycofanie intencji w NDFC (< 5 min), (2) problem podczas drenażu przed restartem -> `no system mode maintenance` (< 2 min), (3) regresja oprogramowania po aktualizacji -> drenaż GIR + `install all nxos bootflash:<prior.bin>` (< 20 min na węzeł w obrębie chronionego 75-minutowego bufora).'
        }
      ],
      cliTitles: [
        'Generowanie audytowalnego pakietu dowodowego przed zmianą na przełączniku EuroForge (Simulated evidence)',
        'Polecenia kontroli po zmianie: Control Plane, diff migawek i walidacja SLA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): archiwum przed zmianą zabezpiecza konfigurację, checkpoint, sumę SHA-512 i log `install all impact`; po zmianie `show snapshots compare`, `show nve peers` i międzyośrodkowy `ping` w VRF potwierdzają brak regresji przed zamknięciem CAB.',
      comparisonTable: {
        title: 'Bramki fazowe cyklu życia CAB EuroForge i obowiązkowe kryteria akceptacji',
        headers: ['Bramka fazowa', 'Czas', 'Wymagane artefakty weryfikacji', 'Wyzwalacz No-Go / powrotu'],
        rows: [
          ['`T-24h` Przygotowanie', '24h przed oknem', 'Upgrade Matrix, przegląd DDTS, `sha512sum`, wolny Flash', 'Brak ścieżki w macierzy, pełny Flash lub zła suma'],
          ['`T-0` Otwarcie okna', '`00:00`', 'Redundancja `2N` zdrowa, `0` zrzutów core, DCI/Spine <45%, OOB OK', 'Zdegradowany partner, aktywna awaria lub ruch >50%'],
          ['`T+Drain` Po GIR', 'Po GIR', 'Liczniki drenowanego węzła zerowe, partner niesie ruch', 'Ocalałe łącze >85%, utrata pakietów lub ukryte orphan-porty'],
          ['`T+Insert` Po Węźle-1', 'Po Węźle-1', 'Czysty `show snapshots compare`, NDFC `In-Sync`, sondy aplikacji OK', 'Brak tras EVPN, niezgodność vPC lub błąd SLA aplikacji'],
          ['`PONR` Granica powrotu', '`T-75m` do końca', 'Oba węzły zweryfikowane LUB start deterministycznego wycofania', 'Opóźnienie poza limit z niezweryfikowanym partnerem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie polecenia sieciowe CLI (`show bgp l2vpn evpn summary`, `show vpc`) są zielone po aktualizacji, ale właściciele aplikacji zgłaszają timeouty klastra DB między `DC-ALPHA` i `DC-BETA`',
          causes: [
            'Regresja MTU lub niezgodność enkapsulacji VXLAN na zaktualizowanym interfejsie/NVE odrzuca duże ramki DB, podczas gdy małe pakiety BGP/ICMP przechodzą.',
            'Asymetryczna ścieżka powrotna przez częściowo przywrócony BGW trafia na stanową zaporę firewall między ośrodkami.'
          ],
          resolution: [
            'Uruchom `ping <dst> df-bit packet-size 8972 vrf EUROFORGE-PROD` między `DC-ALPHA <-> DC-BETA`, aby wykryć blackhole MTU/PMTUD.',
            'Zweryfikuj zgodność w NDFC (`In-Sync`) oraz MTU interfejsów (`9216`), izolując lub wycofując problematyczny węzeł, jeśli testy SLA zawodzą.'
          ]
        },
        {
          symptom: 'Aktualizacja Węzła-1 trwała o 75 minut dłużej niż zakładano, spychając start Węzła-2 za Punkt Bez Powrotu (PONR)',
          causes: [
            'Nieprzewidziane wgrywanie EPLD lub diagnostyka opóźnienia `delay restore` pochłonęły zapas czasowy.',
            'Presja, by „dokończyć parę tej nocy”, skłania zespół do naruszenia bufora wycofania.'
          ],
          resolution: [
            'Egzekwuj twardą zasadę PONR z CAB: zatrzymaj się na zweryfikowanym Węźle-1 (tymczasowa koegzystencja wersji, jeśli dopuszczalna, albo powrót Węzła-1 w pozostałym buforze).',
            'Nigdy nie rozpoczynaj Węzła-2 po PONR; zaplanuj osobne okno CAB dla Węzła-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego okno CAB musi rezerwować formalny Punkt Bez Powrotu (PONR) na 60–90 minut przed końcem okna?',
          a: 'B1-B2: Bez twardego odcięcia PONR późna awaria nie zostawia czasu na wycofanie, wprowadzając uszkodzoną lub na wpół zaktualizowaną fabrykę w godziny biznesowe. Szczegóły Senior: Jeśli 4-godzinne okno trwa `00:00–04:00`, start Węzła-2 o `03:15` nie daje marginesu na zawieszenie rozruchu czy 20-minutowy downgrade `install all` z konwergencją EVPN. Granica o `02:45` gwarantuje deterministyczne odzyskanie zanim przyjdą użytkownicy. Pytanie uzupełniające: Co zrobić, jeśli o `02:45` Węzeł-1 jest zdrowy i zweryfikowany? Zamrozić Węzeł-2 na kolejne okno (przy wsparciu wersji mieszanych) lub wycofać Węzeł-1 w ramach bufora.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `ping` oraz `show bgp l2vpn evpn summary` nie wystarczają jako jedyne kryteria zakończenia okna serwisowego Multi-Site?',
          a: 'B1-B2: Sesje control plane i małe pakiety ICMP mogą przechodzić bez błędu, gdy ramki jumbo aplikacji, multicast BUM lub przepływy stanowe zawodzą. Szczegóły Senior: Walidacja biznesowa musi testować rzeczywiste ścieżki ruchu: testy jumbo DF-bit (`8972`+ bajtów przez VXLAN), syntetyczne sondy HTTP/SQL w tenant VRF między `DC-ALPHA` i `DC-BETA`, stan `In-Sync` w NDFC i brak odrzuceń na DCI. Pytanie uzupełniające: Kto powinien podpisać odbiór warstwy aplikacyjnej? Wyznaczony dyżurny SRE/właściciel aplikacji na podstawie sond syntetycznych.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co wchodzi w skład Pakietu Dowodowego CAB poziomu Principal dla aktualizacji NX-OS 10.4 Multi-Site i jak odróżniać dane symulowane od produkcyjnych?',
          a: 'B1-B2: Zawiera mapę promienia rażenia, dowód z Upgrade Matrix, przegląd DDTS, logi SHA-512, listę kroków nieodwracalnych oraz uczciwe oznaczenie wyników labowych vs produkcyjnych. Szczegóły Senior: Mieszanie prób z symulatora z realną telemetrią wprowadza recenzentów w błąd. Oznaczaj wszelkie testy Containerlab/symulatora jako `Simulated evidence`, dołączaj prawdziwe `sha512sum` i `show install all impact` z docelowych przełączników EuroForge oraz jawnie wyszczególniaj jednokierunkowe zmiany EPLD/schematu. Pytanie uzupełniające: Dlaczego jawnie wypisywać kroki nieodwracalne? Aby CAB znał realny czas i koszt powrotu po zatwierdzeniu.',
          difficulty: 'Senior'
        },
        {
          q: 'Zakończyłeś czystą aktualizację `ALPHA-LEAF-101` i `ALPHA-LEAF-102`, `show snapshots compare` ma zero różnic, ale `ND-CLUSTER-01` oznacza oba przełączniki jako `Out-of-Sync`. Czy możesz zamknąć CAB?',
          a: 'B1-B2: Nie — pozostawienie NDFC w stanie `Out-of-Sync` grozi tym, że przyszłe wdrożenia automatyczne po cichu nadpiszą lub zepsują konfigurację fabryki. Szczegóły Senior: Natychmiast sprawdź różnicę zgodności w NDFC (`Preview` / `View Pending Config`). Często wersja 10.4(x) zmienia formatowanie CLI lub dodaje nowe domyślne linie wykrywane przez parser NDFC do czasu wykonania `Recalculate` albo aktualizacji polityki. Uzgodnij lub usuń rozjazd przed zamknięciem wniosku. Pytanie uzupełniające: Czy można ślepo kliknąć `Deploy` w NDFC bez podglądu diffu? Nigdy — zawsze najpierw przejrzyj wygenerowane CLI.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przygotowanie Pakietu Dowodowego CAB dla EuroForge i bramki walidacji biznesowej',
        objectives: [
          'Zestawić pełną listę kontrolną CAB z uczciwym rozdziałem dowodów symulowanych i żywych',
          'Wyznaczyć twardy Punkt Bez Powrotu (PONR) dla 4-godzinnego okna aktualizacji pary BGW'
        ],
        steps: [
          'Opracuj 1-stronicowy plan CAB dla aktualizacji `ALPHA-BGW-01` oraz `ALPHA-BGW-02` z NX-OS `10.3(4a)M` do `10.4(3)F` w oknie `00:00–04:00`.',
          'Określ dokładne znaczniki czasu `T-0`, `T+Drain`, `T+Insert` i `PONR` (`02:45`) oraz jednoznaczne wyzwalacze przerwania/powrotu.',
          'Uwzględnij kryteria wyjścia zarówno z warstwy control plane (`show bgp l2vpn evpn`, `show snapshots compare`), jak i warstwy biznesowej (jumbo VRF ping z `df-bit`, syntetyczne testy aplikacji, zgodność `ND-CLUSTER-01`).'
        ]
      }
    }
  );
})();
