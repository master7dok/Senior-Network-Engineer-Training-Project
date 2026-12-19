// Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Module: LISP Control Plane & VXLAN-GPO Data Plane Localization (20 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON keys, Python identifiers, protocol names, RFCs, and acronyms in English.
// Never includes cliConfigs inside i18n overlays.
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
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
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
    'sda-enterprise-fabric-masterclass',
    {
      name: 'Cisco SD-Access Enterprise Fabric Masterclass',
      summary:
        'Промислова архітектура кампусної фабрики Cisco SD-Access: ролі вузлів, VNs/SGTs, multi-site transit, IS-IS underlay, LAN Automation, MTU 9100, BFD, multicast, безпека та глибокий troubleshooting.'
    },
    {
      name: 'Cisco SD-Access Enterprise Fabric Masterclass',
      summary:
        'Produkcyjna architektura kampusowej fabryki Cisco SD-Access: role węzłów, VNs/SGTs, multi-site transit, IS-IS underlay, LAN Automation, MTU 9100, BFD, multicast, bezpieczeństwo i zaawansowany troubleshooting.'
    }
  );

  regSub(
    'cisco',
    'sda-lisp-control-plane',
    {
      name: 'Внутрішня будова LISP Control Plane, Pub/Sub та механіка кінцевих точок',
      summary:
        'LISP Pub/Sub проти класичного Map-Request/Reply, реєстрація MS/MR, відображення IID у VN, онбординг хостів SISF, мобільність, Anycast Gateway, витік extranet, негативні відповіді, масштабування та CLI-діагностика.'
    },
    {
      name: 'Mechanizmy wewnętrzne LISP Control Plane, Pub/Sub i obsługa endpointów',
      summary:
        'LISP Pub/Sub kontra klasyczny Map-Request/Reply, rejestracja MS/MR, mapowanie IID do VN, onboarding hostów SISF, mobilność, Anycast Gateway, wycieki extranet, odpowiedzi negatywne, skalowanie i diagnostyka CLI.'
    }
  );

  regSub(
    'cisco',
    'sda-vxlan-data-plane-mtu',
    {
      name: 'VXLAN-GPO Data Plane, бюджетування MTU, конвеєр ASIC та аналіз пакетів',
      summary:
        'Кодування заголовка VXLAN-GPO (UDP 4789), BUM/HER flooding, точний бюджет накладних витрат MTU, чорні діри PMTUD, конвеєр Catalyst 9000 UADP/Silicon One, QoS, ентропія ECMP, MACsec, Wireshark та лічильники дропів.'
    },
    {
      name: 'VXLAN-GPO Data Plane, budżetowanie MTU, potok ASIC i analiza pakietów',
      summary:
        'Kodowanie nagłówka VXLAN-GPO (UDP 4789), flooding BUM/HER, dokładny budżet narzutu MTU, czarne dziury PMTUD, przetwarzanie Catalyst 9000 UADP/Silicon One, QoS, entropia ECMP, MACsec, Wireshark i liczniki odrzuceń.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 1: sda-lisp-control-plane (Topics 1–10)
  // =========================================================================

  // 1. sda5c4-lisp-pubsub-vs-classic
  regTopic(
    'cisco',
    'sda5c4-lisp-pubsub-vs-classic',
    {
      title: 'LISP Pub/Sub проти класичного Map-Request/Map-Reply: масштабування сесій та еволюція IOS XE',
      designBrief:
        'Проєктуйте та експлуатуйте перехід від класичного pull-підходу LISP (UDP 4342) до push-моделі LISP Publish/Subscribe (надійний транспорт TCP 4342) у фабриках Cisco SD-Access із розумінням еволюції релізів IOS XE, семантики RFC 9300/9301 та збоїв конвергенції.',
      overview:
        'Ранні фабрики Cisco SD-Access покладалися на **класичний LISP** (похідний від RFC 6830/6833, пізніше оновлений у **RFC 9300** data plane та **RFC 9301** control plane), де вхідні вузли Fabric Edge (xTR) запитували відображення EID-to-RLOC за вимогою через повідомлення UDP/4342 **Map-Request** і **Map-Reply**. На великому масштабі UDP pull-запити страждали від затримок втрати першого пакета, складної інвалідації Solicit-Map-Request (SMR) під час роумінгу та непідтверджених оновлень реєстрації. Сучасний SD-Access (IOS XE 17.3.x+ із Catalyst Center 2.2+/2.3+) використовує **LISP Publish/Subscribe (Pub/Sub)** поверх надійного транспорту **TCP port 4342** — надсилаючи досяжність префіксів/підмереж (передусім для Border/default/extranet/summary оновлень, поряд із вибірковими чи повними моделями підписки) безпосередньо з вузлів Control Plane (MS/MR) до підписаних Fabric Edge та Border xTR.',
      keyConcepts: [
        {
          term: 'Класична pull-модель (UDP 4342) і шторми SMR',
          detail: 'У класичному LISP маршрутизатор ITR без запису в map-cache надсилає UDP Map-Request до Map-Resolver (MR). MR інкапсулює або пересилає його до Map-Server/вихідного xTR. Під час переміщення кінцевих точок MS ініціює SMR-повідомлення, змушуючи застарілі ITR повторно виконувати запити — це викликає тимчасові втрати UDP-пакетів і сплески CPU під час масового роумінгу або перемикань Wi-Fi-контролера.'
        },
        {
          term: 'Надійний транспорт LISP та Pub/Sub (TCP 4342)',
          detail: 'Pub/Sub встановлює постійну TCP/4342 сесію зі станом між кожним xTR і налаштованими вузлами Control Plane. Оновлення реєстрації використовують підтверджений надійний транспорт замість сліпого періодичного надсилання UDP Map-Register, а підписані xTR отримують інкрементальні Map-Notify/Publication push-оновлення щоразу, коли підписані EID (наприклад, `0.0.0.0/0`, префікси extranet або спільні пули) змінюються.'
        },
        {
          term: 'RFC 9300 проти RFC 9301 проти реальності SD-Access',
          detail: 'RFC 9300 стандартизує LISP Data Plane (інкапсуляція UDP 4341), тоді як RFC 9301 стандартизує Control Plane (UDP 4342). Важливо: Cisco SD-Access використовує **control plane у стилі RFC 9301** (плюс розширення Cisco Pub/Sub і BGP/extranet) у парі з **data plane VXLAN-GPO (UDP 4789)** — а НЕ інкапсуляцію LISP data plane на UDP 4341.'
        },
        {
          term: 'Еволюція версій IOS XE та обережність зі змішаним режимом',
          detail: 'Класичний UDP LISP домінував у IOS XE 16.x (SD-Access 1.x). LISP Pub/Sub зʼявився в IOS XE 17.3.x для фабрик SD-Access і розширився в 17.6.x/17.9.x/17.12.x підтримкою IPv6 underlay, спрощеним BGP-less border та покращеним multicast/масштабуванням. Поєднання класичної та Pub/Sub семантики на несумісних гілках IOS XE вимагає явної перевірки шаблонів Catalyst Center.'
        }
      ],
      architectureDetails: [
        'Розрахунок розгалуження TCP-сесій: кожен комутатор Fabric Edge відкриває одну постійну сесію TCP/4342 до кожного вузла Control Plane (типово 2 сесії для HA). Кампусна фабрика на 500 edge-комутаторів створює 1 000 сесій control plane на пару Control Plane — значно легше за повний iBGP mesh (124 750 пірингів), одночасно усуваючи шторми UDP Map-Request.',
        'Що передається push-моделлю, а що pull-моделлю у продакшені: навіть з увімкненим Pub/Sub SD-Access НЕ надсилає сліпо кожен окремий `/32` хост-маршрут на кожен комутатор Fabric Edge (це витратило б TCAM на малих комутаторах доступу). Натомість Pub/Sub розповсюджує записи рівня default/border/extranet/subnet, тоді як внутрішньофабричні `/32` хости залишаються запитуваними за вимогою або вибірково підписаними залежно від проєкту фабрики.',
        'Передумова та попередження про ризик: міграція існуючої класичної UDP-фабрики SD-Access на LISP Pub/Sub є переривчастим переходом control plane і має виконуватися виключно через Catalyst Center у вікно обслуговування. Перевірте, що underlay ACL/міжмережеві екрани дозволяють **обидва протоколи — TCP 4342 та UDP 4342** — між кожним loopback Fabric Edge/Border (`Loopback0`) і кожним loopback Control Plane.',
        'Детермінований відкат: експортуйте знімки `show lisp session` і `show lisp all instance-id * map-cache` до змін, а також резервну копію Catalyst Center. Якщо TCP-сесії не доходять до стану `Established` через MTU або блокування міжмережевим екраном, відновіть правила дозволу для TCP/4342 або відкотіть режим control plane сайту фабрики через Catalyst Center до повторного ввімкнення edge-портів.'
      ],
      cliTitles: [
        'Fabric Control Plane — перевірка надійного транспорту та сесій LISP Pub/Sub (Simulated)',
        'Fabric Edge — довідковий фрагмент конфігурації LISP Router Pub/Sub (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show lisp session` відображає кожен loopback Fabric Edge і Border у стані `Up` поверх TCP/4342 із ненульовими двонапрямними лічильниками повідомлень (`In/Out`), а `show lisp instance-id 4099 ipv4 publication` підтверджує активну публікацію підписаних префіксів (`0.0.0.0/0`, підсумкових маршрутів border) без штормів UDP SMR.',
      comparisonTable: {
        title: 'Класичний LISP (UDP 4342) проти LISP Pub/Sub (TCP 4342) у SD-Access',
        headers: ['Вимір', 'Класичний LISP (IOS XE 16.x)', 'LISP Pub/Sub (IOS XE 17.3+)', 'Операційний вплив'],
        rows: [
          ['Транспортний протокол', '`UDP/4342` (без встановлення зʼєднання)', '`TCP/4342` надійний транспорт + сумісність `UDP/4342`', 'Усуває втрачені оновлення; вимагає відкритого TCP/4342 у underlay'],
          ['Механізм пошуку', 'Pull за вимогою (Map-Request/Reply)', 'Push-підписки для префіксів + вибірковий pull', 'Швидша конвергенція для маршрутів border/extranet/default'],
          ['Інвалідація під час мобільності', 'Шторми SMR (Solicit-Map-Request)', 'Цільове відкликання/оновлення Publication', 'Менший сплеск CPU control plane під час масового роумінгу'],
          ['Стан сесії', 'Soft-state періодичні keepalive (60s)', 'TCP-сесія зі станом і швидким виявленням збоїв', 'Миттєва видимість падіння піра через `show lisp session`'],
          ['Відповідність RFC', 'Спадщина RFC 6830 / 6833', 'RFC 9301 + `draft-ietf-lisp-pubsub`', 'Data plane залишається VXLAN-GPO (UDP 4789), а не UDP 4341']
        ]
      },
      troubleshooting: [
        {
          symptom: 'На Fabric Edge команда `show lisp session` застрягає у стані `Idle` або `Init` після оновлення до IOS XE 17.x або зміни underlay ACL',
          causes: [
            'Міжмережевий екран underlay або loopback ACL дозволяє `UDP/4342` (застаріле правило), але відкидає `TCP/4342`.',
            'Недосяжний `Loopback0` Control Plane або асиметрична маршрутизація спричиняють збій TCP 3-way handshake.',
            'Розбіжність pre-shared ключа автентифікації або невідповідність годинника/FIPS під час провіжинінгу Catalyst Center.'
          ],
          resolution: [
            'Перевірте досяжність underlay між loopback edge та CP (`ping 192.0.2.1 source Loopback0`).',
            'Перевірте лічильники збігів underlay ACL і дозвольте `tcp any any eq 4342` (обмежено підмережею loopback фабрики) в обох напрямках.',
            'Перевірте `show lisp session detail` і повторно синхронізуйте налаштування пристрою control plane із Catalyst Center лише після проходження перевірки TCP-досяжності.'
          ]
        },
        {
          symptom: 'На Fabric Edge зберігається втрата перших пакетів і періодичний blackhole, попри увімкнений Pub/Sub',
          causes: [
            'Вузол працює на старішій гілці IOS XE, де конкретне сімейство адрес (наприклад, IPv6 або L2) відкотилося до класичного pull-режиму.',
            'Записи map-cache перевищують апаратну стелю TCAM, змушуючи виконувати software punt або повторний glean.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id <iid> ipv4 subscription` та `show lisp all statistics`, щоб підтвердити активність Pub/Sub для ураженого IID.',
            'Перевірте апаратне масштабування (`show platform software fed switch active matm` / завантаження TCAM) і звірте версію IOS XE із матрицею сумісності Catalyst Center.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco SD-Access перейшов із класичного UDP Map-Request/Map-Reply на LISP Pub/Sub поверх TCP 4342?',
          a: 'B1-B2: Класичний LISP запитував маршрути за вимогою через UDP, що могло губити пакети й повільно реагувати на переміщення кінцевих точок. Pub/Sub використовує надійні TCP-сесії, щоб вузли Control Plane миттєво надсилали оновлення. Детальніше рівня Senior: надійний транспорт TCP/4342 усуває сліпий 60-секундний soft-state трафік оновлень і замінює широкомовні шторми SMR під час масового роумінгу на цільові дельта-публікації — зменшуючи джитер конвергенції для змін border/extranet/default і надаючи операторам чітку телеметрію сесій `Up/Down`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи регулює RFC 9300 інкапсуляцію data plane у фабриках Cisco SD-Access?',
          a: 'B1-B2: Ні — SD-Access використовує VXLAN-GPO на UDP 4789 для data plane, а не нативний LISP UDP 4341. Детальніше рівня Senior: RFC 9300 описує LISP Data Plane (UDP 4341), тоді як RFC 9301 визначає LISP Control Plane (UDP 4342). Cisco SD-Access бере концепції control plane із RFC 9301 (плюс Pub/Sub і розширення Cisco) разом із **VXLAN-GPO (UDP 4789)**, щоб ASIC Catalyst 9000 могли кодувати одночасно VNI (VN/BD) і 16-бітний TrustSec SGT в одному апаратно прискореному заголовку.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо LISP Pub/Sub проактивно надсилає оновлення, чому комутатор доступу Fabric Edge у мережі на 500 комутаторів не падає від зберігання 500 000 `/32` хост-маршрутів?',
          a: 'B1-B2: Комутаторам доступу не потрібно підписуватися на кожен окремий `/32` хост в усьому кампусі. Детальніше рівня Senior: SD-Access ретельно обмежує обсяг підписок — вузли Fabric Edge отримують префікси default/border/extranet/summary через Pub/Sub, тоді як віддалені `/32` внутрішньофабричні хости можуть і надалі вивчатися ліниво за вимогою в map-cache або агрегуватися за записами підмережі/default залежно від режиму LISP і типу Border, захищаючи обмежений LPM/host TCAM Catalyst 9300.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка єдина помилка в правилах міжмережевого екрана найчастіше ламає міграцію SD-Access із класичного режиму на Pub/Sub?',
          a: 'B1-B2: Забувають відкрити порт TCP 4342, коли раніше був дозволений лише UDP 4342. Детальніше рівня Senior: Underlay ACL між loopback Fabric Edge та Control Plane історично дозволяли лише `udp 4342` (і `udp 4789` data plane). Без двонапрямного `tcp 4342` (та належної роботи underlay PMTUD для повних TCP-сегментів) сесії надійного транспорту зависають у `Init`/`Idle`, а опубліковані маршрути ніколи не заповнюються.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит вимог до транспорту класичного та Pub/Sub LISP Control Plane',
        objectives: [
          'Розрізняти ролі UDP 4342, TCP 4342 і UDP 4789 у SD-Access',
          'Перевіряти здоровʼя сесій і стан публікацій за симульованими виводами CLI'
        ],
        steps: [
          'Складіть underlay loopback ACL, що дозволяє мінімально необхідний трафік control plane (`TCP/UDP 4342`) та data plane (`UDP 4789`) виключно між loopback фабрики `192.0.2.0/26`.',
          'Простежте послідовність пакетів під час перезавантаження Fabric Edge: TCP 3-way handshake -> сесія `Up` -> реєстрація підписки -> публікація `0.0.0.0/0` border RLOC.',
          'Поясніть, чому блокування ICMP Fragmentation Needed у underlay може зупинити початкове вивантаження великої таблиці Pub/Sub через TCP 4342, навіть коли малі keepalive проходять.'
        ]
      }
    },
    {
      title: 'LISP Pub/Sub vs klasyczny Map-Request/Map-Reply: skalowanie sesji i ewolucja IOS XE',
      designBrief:
        'Projektuj i utrzymuj przejście od klasycznego modelu pull LISP (UDP 4342) do modelu push LISP Publish/Subscribe (niezawodny transport TCP 4342) w fabrykach Cisco SD-Access, rozumiejąc ewolucję wydań IOS XE, semantykę RFC 9300/9301 oraz awarie konwergencji.',
      overview:
        'Wczesne fabryki Cisco SD-Access opierały się na **klasycznym LISP** (wywodzącym się z RFC 6830/6833, później zaktualizowanym w **RFC 9300** data plane i **RFC 9301** control plane), w którym wejściowe węzły Fabric Edge (xTR) pobierały mapowania EID-to-RLOC na żądanie poprzez komunikaty UDP/4342 **Map-Request** i **Map-Reply**. W dużej skali zapytania UDP pull powodowały opóźnienia wynikające z utraty pierwszego pakietu, skomplikowaną inwalidację Solicit-Map-Request (SMR) podczas roamingu oraz niepotwierdzane odświeżenia rejestracji. Nowoczesny SD-Access (IOS XE 17.3.x+ z Catalyst Center 2.2+/2.3+) wykorzystuje **LISP Publish/Subscribe (Pub/Sub)** nad niezawodnym transportem **TCP port 4342** — wypychając osiągalność prefiksów/podsieci (głównie dla aktualizacji Border/default/extranet/summary wraz z selektywnymi lub pełnymi modelami subskrypcji) bezpośrednio z węzłów Control Plane (MS/MR) do subskrybujących Fabric Edge i Border xTR.',
      keyConcepts: [
        {
          term: 'Klasyczny model pull (UDP 4342) i szum SMR',
          detail: 'W klasycznym LISP router ITR bez wpisu w map-cache wysyła UDP Map-Request do Map-Resolver (MR). MR enkapsuluje lub przekazuje go do Map-Server/wyjściowego xTR. Podczas przemieszczeń endpointów MS wysyła komunikaty SMR zmuszające przestarzałe ITR do ponownego zapytania — wywołuje to przejściową utratę pakietów UDP i skoki CPU przy masowym roamingu lub przełączeniach kontrolera Wi-Fi.'
        },
        {
          term: 'Niezawodny transport LISP i Pub/Sub (TCP 4342)',
          detail: 'Pub/Sub zestawia trwałą, stanową sesję TCP/4342 między każdym xTR a skonfigurowanymi węzłami Control Plane. Aktualizacje rejestracji korzystają z potwierdzanego niezawodnego transportu zamiast ślepych okresowych UDP Map-Register, a subskrybujące xTR otrzymują przyrostowe aktualizacje push Map-Notify/Publication przy każdej zmianie subskrybowanych EID (np. `0.0.0.0/0`, prefiksy extranet lub pule współdzielone).'
        },
        {
          term: 'RFC 9300 vs RFC 9301 vs rzeczywistość SD-Access',
          detail: 'RFC 9300 standaryzuje LISP Data Plane (enkapsulacja UDP 4341), natomiast RFC 9301 standaryzuje Control Plane (UDP 4342). Kluczowe: Cisco SD-Access stosuje **control plane w stylu RFC 9301** (plus rozszerzenia Cisco Pub/Sub i BGP/extranet) w parze z **data plane VXLAN-GPO (UDP 4789)** — NIE enkapsulację LISP data plane na UDP 4341.'
        },
        {
          term: 'Ewolucja wersji IOS XE i ostrożność w trybie mieszanym',
          detail: 'Klasyczny UDP LISP dominował w IOS XE 16.x (SD-Access 1.x). LISP Pub/Sub pojawił się w IOS XE 17.3.x dla fabryk SD-Access i rozszerzył się w 17.6.x/17.9.x/17.12.x o IPv6 underlay, uproszczenie BGP-less border oraz lepszy multicast/skalę. Mieszanie semantyki klasycznej i Pub/Sub między niezgodnymi gałęziami IOS XE wymaga jawnej weryfikacji szablonów Catalyst Center.'
        }
      ],
      architectureDetails: [
        'Kalkulacja liczby sesji TCP: każdy przełącznik Fabric Edge otwiera jedną trwałą sesję TCP/4342 na każdy węzeł Control Plane (typowo 2 sesje dla HA). Kampusowa fabryka z 500 przełącznikami edge tworzy 1 000 sesji control plane na parę Control Plane — znacznie lżej niż pełny mesh iBGP (124 750 peeringów), przy jednoczesnym usunięciu burz UDP Map-Request.',
        'Co jest wypychane (push), a co pobierane (pull) w produkcji: nawet przy włączonym Pub/Sub SD-Access NIE wypycha bezkrytycznie każdego pojedynczego wpisu hosta `/32` do każdego Fabric Edge (zmarnowałoby to TCAM na małych przełącznikach dostępowych). Zamiast tego Pub/Sub dystrybuuje mapowania poziomu default/border/extranet/subnet, podczas gdy wewnątrzfabryczne hosty `/32` pozostają rozwiązywane na żądanie lub selektywnie subskrybowane zależnie od projektu.',
        'Warunek wstępny i ostrzeżenie o ryzyku: migracja istniejącej klasycznej fabryki UDP SD-Access do LISP Pub/Sub jest zakłócającą zmianą control plane i musi być orkiestrowana przez Catalyst Center w oknie serwisowym. Zweryfikuj, że ACL/firewalle underlay zezwalają na **oba protokoły — TCP 4342 i UDP 4342** — między każdym loopbackiem Fabric Edge/Border (`Loopback0`) a każdym loopbackiem Control Plane.',
        'Deterministyczny rollback: wyeksportuj przed zmianą zrzuty `show lisp session` i `show lisp all instance-id * map-cache` oraz backup Catalyst Center. Jeśli sesje TCP nie osiągają stanu `Established` z powodu MTU lub blokady na firewallu, przywróć reguły zezwalające dla TCP/4342 lub wycofaj tryb control plane dla site fabryki przez Catalyst Center przed ponownym włączeniem portów edge.'
      ],
      cliTitles: [
        'Fabric Control Plane — weryfikacja niezawodnego transportu i sesji LISP Pub/Sub (Simulated)',
        'Fabric Edge — przykładowy fragment konfiguracji LISP Router Pub/Sub (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show lisp session` wyświetla każdy loopback Fabric Edge i Border w stanie `Up` na TCP/4342 z niezerowymi dwukierunkowymi licznikami komunikatów (`In/Out`), a `show lisp instance-id 4099 ipv4 publication` potwierdza aktywną publikację subskrybowanych prefiksów (`0.0.0.0/0`, podsumowań border) bez szumu UDP SMR.',
      comparisonTable: {
        title: 'Klasyczny LISP (UDP 4342) vs LISP Pub/Sub (TCP 4342) w SD-Access',
        headers: ['Wymiar', 'Klasyczny LISP (IOS XE 16.x)', 'LISP Pub/Sub (IOS XE 17.3+)', 'Wpływ operacyjny'],
        rows: [
          ['Protokół transportowy', '`UDP/4342` (bezpołączeniowy)', '`TCP/4342` niezawodny transport + zgodność `UDP/4342`', 'Eliminuje utracone odświeżenia; wymaga otwartego TCP/4342 w underlay'],
          ['Mechanizm wyszukiwania', 'Pull na żądanie (Map-Request/Reply)', 'Subskrypcje push dla prefiksów + selektywny pull', 'Szybsza konwergencja tras border/extranet/default'],
          ['Inwalidacja przy mobilności', 'Burze SMR (Solicit-Map-Request)', 'Celowane wycofanie/aktualizacja Publication', 'Niższy skok CPU control plane przy masowym roamingu'],
          ['Stan sesji', 'Soft-state okresowe keepalive (60s)', 'Stanowa sesja TCP z szybkim wykrywaniem awarii', 'Natychmiastowa widoczność awarii peera w `show lisp session`'],
          ['Zgodność z RFC', 'Dziedzictwo RFC 6830 / 6833', 'RFC 9301 + `draft-ietf-lisp-pubsub`', 'Data plane pozostaje VXLAN-GPO (UDP 4789), nie UDP 4341']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Na Fabric Edge `show lisp session` pozostaje w stanie `Idle` lub `Init` po aktualizacji do IOS XE 17.x albo zmianie underlay ACL',
          causes: [
            'Firewall underlay lub loopback ACL przepuszcza `UDP/4342` (stara reguła), ale odrzuca `TCP/4342`.',
            'Nieosiągalny `Loopback0` Control Plane lub asymetryczny routing powodują niepowodzenie TCP 3-way handshake.',
            'Niezgodność klucza uwierzytelniania pre-shared lub rozbieżność zegara/FIPS w trakcie provisioningu Catalyst Center.'
          ],
          resolution: [
            'Zweryfikuj osiągalność underlay między loopbackami edge i CP (`ping 192.0.2.1 source Loopback0`).',
            'Sprawdź liczniki trafień underlay ACL i zezwól na `tcp any any eq 4342` (zawężone do podsieci loopbacków fabryki) w obu kierunkach.',
            'Sprawdź `show lisp session detail` i ponownie zsynchronizuj konfigurację control plane z Catalyst Center dopiero po przywróceniu łączności TCP.'
          ]
        },
        {
          symptom: 'Utrata pierwszego pakietu i przerywany blackhole utrzymują się na Fabric Edge mimo włączonego Pub/Sub',
          causes: [
            'Węzeł działa na starszej wersji IOS XE, w której konkretna rodzina adresów (np. IPv6 lub L2) wróciła do klasycznego trybu pull.',
            'Liczba wpisów map-cache przekracza limit sprzętowy TCAM, wymuszając software punt lub wielokrotny glean.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id <iid> ipv4 subscription` oraz `show lisp all statistics`, aby potwierdzić aktywność Pub/Sub dla danego IID.',
            'Zweryfikuj skalę sprzętową (`show platform software fed switch active matm` / użycie TCAM) i porównaj wersję IOS XE z macierzą zgodności Catalyst Center.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco SD-Access przeszedł z klasycznego UDP Map-Request/Map-Reply na LISP Pub/Sub nad TCP 4342?',
          a: 'B1-B2: Klasyczny LISP pobierał trasy na żądanie przez UDP, co mogło gubić pakiety i wolniej reagować na przemieszczenia endpointów. Pub/Sub używa niezawodnych sesji TCP, dzięki czemu węzły Control Plane natychmiast wypychają aktualizacje. Szczegół poziomu Senior: niezawodny transport TCP/4342 usuwa ślepy ruch odświeżania soft-state co 60 sekund i zastępuje rozgłoszeniowe burze SMR podczas masowego roamingu celowanymi publikacjami różnicowymi — zmniejszając jitter konwergencji dla zmian border/extranet/default i zapewniając jawną telemetrię sesji `Up/Down`.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy RFC 9300 reguluje enkapsulację data plane używaną wewnątrz fabryk Cisco SD-Access?',
          a: 'B1-B2: Nie — SD-Access używa VXLAN-GPO na UDP 4789 jako data plane, a nie natywnego LISP UDP 4341. Szczegół poziomu Senior: RFC 9300 definiuje LISP Data Plane (UDP 4341), natomiast RFC 9301 definiuje LISP Control Plane (UDP 4342). Cisco SD-Access wykorzystuje koncepcje control plane z RFC 9301 (plus Pub/Sub i rozszerzenia Cisco) w połączeniu z **VXLAN-GPO (UDP 4789)**, aby układy ASIC Catalyst 9000 mogły kodować jednocześnie VNI (VN/BD) i 16-bitowy TrustSec SGT w jednym nagłówku wspieranym sprzętowo.',
          difficulty: 'Principal'
        },
        {
          q: 'Skoro LISP Pub/Sub proaktywnie wypycha aktualizacje, dlaczego przełącznik dostępowy Fabric Edge w sieci na 500 przełączników nie zawiesza się od 500 000 tras hostów `/32`?',
          a: 'B1-B2: Przełączniki dostępowe nie muszą subskrybować każdego pojedynczego hosta `/32` w całym kampusie. Szczegół poziomu Senior: SD-Access starannie ogranicza zakres subskrypcji — węzły Fabric Edge otrzymują prefiksy default/border/extranet/summary przez Pub/Sub, natomiast zdalne hosty `/32` wewnątrz fabryki nadal mogą być poznawane leniwie na żądanie w map-cache lub agregowane pod wpisami podsieci/default zależnie od trybu LISP i typu Border, chroniąc ograniczony TCAM LPM/host w Catalyst 9300.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki pojedynczy błąd w regule firewalla najczęściej psuje migrację SD-Access z trybu klasycznego do Pub/Sub?',
          a: 'B1-B2: Pominięcie otwarcia portu TCP 4342, gdy wcześniej dozwolony był wyłącznie UDP 4342. Szczegół poziomu Senior: ACL w underlay między loopbackami Fabric Edge a Control Plane historycznie przepuszczały jedynie `udp 4342` (oraz `udp 4789` dla data plane). Bez dwukierunkowego `tcp 4342` (i poprawnego działania PMTUD w underlay dla pełnych segmentów TCP) sesje niezawodnego transportu pozostają w `Init`/`Idle`, a publikowane trasy nigdy się nie pojawiają.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt wymagań transportowych klasycznego i Pub/Sub LISP Control Plane',
        objectives: [
          'Rozróżnić role UDP 4342, TCP 4342 oraz UDP 4789 w SD-Access',
          'Zweryfikować zdrowie sesji i stan publikacji na podstawie symulowanych danych CLI'
        ],
        steps: [
          'Przygotuj underlay loopback ACL zezwalający na minimalny ruch control plane (`TCP/UDP 4342`) i data plane (`UDP 4789`) wyłącznie między loopbackami fabryki `192.0.2.0/26`.',
          'Prześledź sekwencję pakietów po restarcie Fabric Edge: TCP 3-way handshake -> sesja `Up` -> rejestracja subskrypcji -> publikacja `0.0.0.0/0` border RLOC.',
          'Wyjaśnij, dlaczego blokowanie ICMP Fragmentation Needed w underlay może zatrzymać początkowy zrzut dużej tabeli Pub/Sub przez TCP 4342, nawet gdy małe keepalive działają.'
        ]
      }
    }
  );

  // 2. sda5c4-lisp-ms-mr-registration
  regTopic(
    'cisco',
    'sda5c4-lisp-ms-mr-registration',
    {
      title: 'LISP Map-Server (MS), Map-Resolver (MR) і потік реєстрації Control Plane (UDP/TCP 4342)',
      designBrief:
        'Простежте точний наскрізний потік пакетів між Fabric Edge (xTR), Map-Server (MS), Map-Resolver (MR) і вузлами Fabric Border під час реєстрації кінцевих точок, автентифікації та розвʼязання запитів EID.',
      overview:
        'Кожен вузол SD-Access Control Plane суміщає дві логічні ролі LISP: **Map-Server (MS)** та **Map-Resolver (MR)**. MS виступає авторитетною базою даних, яка приймає автентифіковані повідомлення **Map-Register** від xTR (вузлів Fabric Edge і Border) та підтверджує їх через **Map-Notify**. MR приймає запити **Map-Request** (або інкапсульовані Map-Request) від вхідних xTR і або відповідає напряму в режимі proxy-reply (стандарт для SD-Access), або пересилає їх до авторитетного MS/вихідного xTR.',
      keyConcepts: [
        {
          term: 'Роль Map-Server (MS) та автентифікація сайту',
          detail: 'MS підтримує загальнофабричну базу **Site Registration Database** (`EID -> RLOC(s)`). Кожен xTR автентифікує свій Map-Register ключем HMAC-SHA-1/SHA-256 для сайту/IID (`key 6` / шифрування Type-6). Неавтентифіковані реєстрації або реєстрації з невідповідним ключем тихо відкидаються — що призводить до blackhole для кінцевих точок.'
        },
        {
          term: 'Роль Map-Resolver (MR) і Proxy-Reply',
          detail: 'Класичний Internet LISP пересилає інкапсульовані Map-Request (`ECMR`) до вихідного xTR-власника, щоб ETR відповів напряму. Cisco SD-Access налаштовує MS із **proxy-reply** (або станом Pub/Sub), тому вузол CP авторитетно відповідає від імені фабрики — захищаючи комутатори доступу від потоків Map-Request і зменшуючи затримку пошуку.'
        },
        {
          term: 'Правило подвійної реєстрації на CP (Active-Active)',
          detail: 'У резервованій фабриці з 2 CP КОЖЕН вузол Fabric Edge та Border одночасно реєструється на **обох** Map-Server (`192.0.2.1` і `192.0.2.2`). Вузли Control Plane у стандартному SD-Access НЕ мають нативного протоколу синхронізації баз east-west між собою; симетрія тримається виключно на тому, що кожен xTR реєструється на всіх MS!'
        },
        {
          term: 'Цикл підтвердження Map-Notify',
          detail: 'Коли xTR встановлює біт `M` (Want-Map-Notify) у Map-Register, MS повертає **Map-Notify**, підтверджуючи прийняття привʼязки (та оновлюючи пріоритет/вагу або виявляючи застарілі дублікати на іншому xTR).'
        }
      ],
      architectureDetails: [
        'Інкапсульовані керуючі повідомлення UDP 4342: Encapsulated Map-Request додає зовнішній заголовок IP/UDP 4342 із типом повідомлення LISP `8` (ECM), обгортаючи внутрішній IP/UDP 4342 Map-Request (тип `1`). Під час аналізу захоплень пакетів потрібно враховувати подвійні заголовки UDP при діагностиці пересилання MR.',
        'Пастка відсутності нативної синхронізації MS-to-MS: якщо частковий збій underlay дозволяє Edge-1 досягати CP-01 (`192.0.2.1`), але відкидає пакети до CP-02 (`192.0.2.2`), то CP-01 знає Endpoint A, а CP-02 — НІ! Будь-який віддалений Edge, що запитує CP-02, отримає негативну відповідь або застарілу локацію — класичний симптом split-brain.',
        'Передумова та попередження про ризик: завжди перевіряйте симетричну досяжність від кожного loopback xTR до ВСІХ loopback Control Plane перед підключенням продакшен-хостів. Ручна зміна ключа автентифікації LISP Map-Server на одному вузлі негайно ламає реєстрації та обриває трафік до всіх хостів за цим xTR.',
        'Детермінований відкат: тримайте Catalyst Center єдиним джерелом правди для ключів CP/MS/MR. Перед зміною underlay-маршрутизації до loopback CP збережіть кількість записів `show lisp site` на обох CP-01 і CP-02; якщо лічильники розійшлися більш ніж на 1%, негайно скасуйте зміну маршрутизації або ACL.'
      ],
      cliTitles: [
        'Control Plane — перевірка реєстрацій сайтів і ключів Map-Server (Simulated)',
        'Fabric Edge — підтвердження лічильників Map-Register і Map-Notify (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Обидва CP-01 і CP-02 показують однакову кількість сайтів і EID (`3840`), `Authentication failures: 0`, `Proxy reply: Yes` і `State: complete`. На Fabric Edge значення `Map-Registers out` (`48210`) майже збігається з `Map-Notifies in` (`48204`).',
      comparisonTable: {
        title: 'Типи повідомлень LISP Control Plane (RFC 9301, Port 4342)',
        headers: ['Код типу', 'Назва повідомлення', 'Напрямок', 'Основна роль у SD-Access'],
        rows: [
          ['`1`', 'Map-Request', 'ITR → MR / ETR', 'Запитує привʼязку RLOC для невідомого цільового EID'],
          ['`2`', 'Map-Reply', 'MS (Proxy) / ETR → ITR', 'Повертає привʼязку EID-to-RLOC, priority, weight і TTL'],
          ['`3`', 'Map-Register', 'ETR → MS', 'Реєструє локально підключені EID кінцевих точок із RLOC `Loopback0`'],
          ['`4`', 'Map-Notify', 'MS → ETR', 'Підтверджує отримання Map-Register (або сповіщає старий ETR про роумінг)'],
          ['`8`', 'Encapsulated Control Msg (ECM)', 'ITR → MR → ETR', 'Обгортає Map-Request для пересилання через Map-Resolver']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кінцеві точки на FE-11 працюють для половини кампусу та не працюють для іншої половини',
          causes: [
            'CP-01 містить реєстрацію для `10.10.20.55/32`, а CP-02 — ні через асиметричний збій underlay або неправильний ключ MS для CP-02.',
            'Памʼятайте: стандартні вузли SD-Access CP НЕ реплікують реєстрації EID напряму між собою.'
          ],
          resolution: [
            'Виконайте `show lisp site eid-record instance-id 4099 10.10.20.55/32` на ОБОХ вузлах — CP-01 і CP-02.',
            'Перевірте, чи доходять `Map-Registers` до loopback відсутнього CP, і перегляньте лічильник `Authentication failures`; відновіть досяжність underlay або повторно застосуйте конфігурацію CP із Catalyst Center.'
          ]
        },
        {
          symptom: 'У `show lisp site` на Control Plane швидко зростає лічильник `Authentication failures`',
          causes: [
            'Невідповідний спільний ключ HMAC між xTR та Map-Server (типово після ручної правки CLI або часткового повторного провіжинінгу).',
            'Пошкоджені пакети реєстрації або неправильний `xTR-ID` після повторного використання loopback IP під час RMA без очищення.'
          ],
          resolution: [
            'Звірте стан ключів сайту LISP, наданих Catalyst Center, на обох вузлах (ніколи не вставляйте відкриті ключі в тікети!).',
            'Повторно виконайте провіжинінг ураженого Fabric Edge через Catalyst Center і переконайтеся, що `Authentication failures` припинив зростати.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як два вузли SD-Access Control Plane залишаються синхронізованими один з одним?',
          a: 'B1-B2: Вони не синхронізують таблиці кінцевих точок напряму — кожен комутатор Fabric Edge та Border одночасно реєструється на обох вузлах Control Plane. Детальніше рівня Senior: така active-active модель shared-nothing уникає помилок синхронізації east-west, але створює важливий сценарій збою: якщо поділ underlay дозволяє Edge-A бачити CP-1, але не CP-2, обидва Map-Server негайно розходяться, спричиняючи періодичні збої трафіку залежно від того, який MR опитує інший Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SD-Access вмикає `proxy-reply` на Map-Server замість пересилання Map-Request на кожен комутатор Fabric Edge?',
          a: 'B1-B2: Proxy-reply дозволяє Control Plane відповідати на запити напряму, не навантажуючи комутатор доступу. Детальніше рівня Senior: пересилання інкапсульованих Map-Request на edge ETR додає затримку зайвого хопа, піддає CPU комутаторів доступу штормам віддалених запитів і ускладнює асиметричну фільтрацію. Із `proxy-reply` (або Pub/Sub) вузол CP відповідає авторитетно зі своєї повної бази сайтів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке призначення поля `xTR-ID` всередині пакета LISP Map-Register?',
          a: 'B1-B2: Воно унікально ідентифікує конкретний комутатор, який надіслав реєстрацію. Детальніше рівня Senior: коли кілька ETR поділяють один RLOC або під час подій dual-homing чи бездротової мобільності, `xTR-ID` (128-бітний унікальний ідентифікатор) дозволяє Map-Server розрізняти реєстрації різних комутаторів, не даючи одному комутатору випадково видалити чи обʼєднати запис EID іншого.',
          difficulty: 'Principal'
        },
        {
          q: 'У захопленні пакетів порту 4342 чим відрізняється Map-Register від Map-Notify?',
          a: 'B1-B2: Map-Register (Type 3) іде від Edge/Border до Map-Server; Map-Notify (Type 4) повертається від Map-Server для підтвердження. Детальніше рівня Senior: Map-Register містить біт `M` (Want-Map-Notify) та дані автентифікації HMAC; Map-Notify повторює відповідний **nonce** і підпис автентифікації, щоб ETR міг криптографічно підтвердити збереження точної реєстрації (і виявляти сповіщення про дереєстрацію при роумінгу).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тренування виявлення split-brain між двома CP',
        objectives: [
          'Виявляти розбіжність реєстрацій MS між CP-01 і CP-02',
          'Перевіряти цілісність nonce/ключів через симульовані лічильники'
        ],
        steps: [
          'Порівняйте кількість записів у `show lisp site summary` на CP-01 і CP-02 та позначте будь-яку різницю понад 0 EID у стабільному стані.',
          'Простежте, що відбувається з потоком від FE-12 до FE-11, якщо FE-11 втрачає досяжність до CP-02, тоді як CP-01 працює.',
          'Задокументуйте, чому збільшення TTL `map-cache` без усунення поділу underlay лише тимчасово маскує збій до моменту роумінгу хостів.'
        ]
      }
    },
    {
      title: 'LISP Map-Server (MS), Map-Resolver (MR) i przepływ rejestracji Control Plane (UDP/TCP 4342)',
      designBrief:
        'Prześledź dokładny przepływ pakietów end-to-end między Fabric Edge (xTR), Map-Server (MS), Map-Resolver (MR) i węzłami Fabric Border podczas rejestracji endpointów, uwierzytelniania oraz rozwiązywania zapytań EID.',
      overview:
        'Każdy węzeł SD-Access Control Plane łączy dwie logiczne role LISP: **Map-Server (MS)** i **Map-Resolver (MR)**. MS działa jako autorytatywna baza danych przyjmująca uwierzytelnione komunikaty **Map-Register** od xTR (węzłów Fabric Edge i Border) oraz potwierdzająca je poprzez **Map-Notify**. MR odbiera zapytania **Map-Request** (lub enkapsulowane Map-Request) od wejściowych xTR i odpowiada bezpośrednio w trybie proxy-reply (standard w SD-Access) albo przekazuje je do autorytatywnego MS/wyjściowego xTR.',
      keyConcepts: [
        {
          term: 'Rola Map-Server (MS) i uwierzytelnianie site',
          detail: 'MS utrzymuje ogólnofabryczną bazę **Site Registration Database** (`EID -> RLOC(s)`). Każdy xTR uwierzytelnia swój Map-Register kluczem HMAC-SHA-1/SHA-256 przypisanym do site/IID (`key 6` / szyfrowanie Type-6). Nieuwierzytelnione rejestracje lub niezgodny klucz są po cichu odrzucane — powodując blackhole endpointów.'
        },
        {
          term: 'Rola Map-Resolver (MR) i Proxy-Reply',
          detail: 'Klasyczny Internet LISP przekazuje enkapsulowane Map-Request (`ECMR`) do wyjściowego xTR będącego właścicielem, aby ETR odpowiedział bezpośrednio. Cisco SD-Access konfiguruje MS z opcją **proxy-reply** (lub stanem Pub/Sub), dzięki czemu węzeł CP odpowiada autorytatywnie w imieniu fabryki — chroniąc przełączniki dostępowe przed burzami Map-Request i przyspieszając wyszukiwanie.'
        },
        {
          term: 'Zasada podwójnej rejestracji do CP (Active-Active)',
          detail: 'W redundantnej fabryce z 2 CP KAŻDY węzeł Fabric Edge i Border rejestruje się jednocześnie na **obu** Map-Serverach (`192.0.2.1` i `192.0.2.2`). Węzły Control Plane w standardowym SD-Access NIE uruchamiają natywnego protokołu synchronizacji baz east-west między sobą; symetria opiera się na tym, że każdy xTR rejestruje się we wszystkich MS!'
        },
        {
          term: 'Pętla potwierdzenia Map-Notify',
          detail: 'Gdy xTR ustawi bit `M` (Want-Map-Notify) w Map-Register, MS odsyła **Map-Notify**, potwierdzając przyjęcie powiązania (oraz aktualizując priorytet/wagę lub wykrywając nieaktualne duplikaty na innym xTR).'
        }
      ],
      architectureDetails: [
        'Enkapsulowane komunikaty sterujące UDP 4342: Encapsulated Map-Request dodaje zewnętrzny nagłówek IP/UDP 4342 z typem komunikatu LISP `8` (ECM), opakowując wewnętrzny IP/UDP 4342 Map-Request (typ `1`). W analizie przechwyconych pakietów trzeba uwzględnić podwójne nagłówki UDP podczas diagnozowania przekazywania przez MR.',
        'Pułapka braku natywnej synchronizacji MS-to-MS: jeśli częściowa awaria underlay pozwala Edge-1 osiągnąć CP-01 (`192.0.2.1`), ale odrzuca pakiety do CP-02 (`192.0.2.2`), CP-01 zna Endpoint A, natomiast CP-02 NIE! Dowolny zdalny Edge pytający CP-02 otrzyma odpowiedź negatywną lub nieaktualną lokalizację — klasyczny objaw split-brain.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zawsze weryfikuj symetryczną osiągalność z każdego loopbacka xTR do WSZYSTKICH loopbacków Control Plane przed włączeniem produkcyjnych endpointów. Ręczna zmiana klucza uwierzytelniania LISP Map-Server na jednym węźle natychmiast zrywa rejestracje i odcina ruch do wszystkich hostów tego xTR.',
        'Deterministyczny rollback: utrzymuj Catalyst Center jako jedyne źródło prawdy dla kluczy CP/MS/MR. Przed zmianą routingu underlay w stronę loopbacków CP zapisz liczby z `show lisp site` na obu CP-01 i CP-02; jeśli różnica przekroczy 1%, natychmiast wycofaj politykę routingu lub ACL.'
      ],
      cliTitles: [
        'Control Plane — weryfikacja rejestracji site i kluczy Map-Server (Simulated)',
        'Fabric Edge — potwierdzenie liczników Map-Register i Map-Notify (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Zarówno CP-01, jak i CP-02 pokazują zgodną liczbę site i EID (`3840`), `Authentication failures: 0`, `Proxy reply: Yes` oraz `State: complete`. Na Fabric Edge licznik `Map-Registers out` (`48210`) ściśle odpowiada `Map-Notifies in` (`48204`).',
      comparisonTable: {
        title: 'Typy komunikatów LISP Control Plane (RFC 9301, Port 4342)',
        headers: ['Kod typu', 'Nazwa komunikatu', 'Kierunek', 'Główna rola w SD-Access'],
        rows: [
          ['`1`', 'Map-Request', 'ITR → MR / ETR', 'Żąda mapowania RLOC dla nieznanego docelowego EID'],
          ['`2`', 'Map-Reply', 'MS (Proxy) / ETR → ITR', 'Zwraca mapowanie EID-to-RLOC, priority, weight i TTL'],
          ['`3`', 'Map-Register', 'ETR → MS', 'Rejestruje lokalnie podłączone EID endpointów z RLOC `Loopback0`'],
          ['`4`', 'Map-Notify', 'MS → ETR', 'Potwierdza odbiór Map-Register (lub powiadamia stary ETR o roamingu)'],
          ['`8`', 'Encapsulated Control Msg (ECM)', 'ITR → MR → ETR', 'Opakowuje Map-Request do przekazania przez Map-Resolver']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Endpointy podłączone do FE-11 działają dla połowy kampusu, a dla drugiej połowy nie działają',
          causes: [
            'CP-01 posiada rejestrację dla `10.10.20.55/32`, a CP-02 jej nie ma z powodu asymetrycznej awarii underlay lub błędnego klucza MS dla CP-02.',
            'Pamiętaj: standardowe węzły SD-Access CP NIE replikują rejestracji EID między sobą peer-to-peer.'
          ],
          resolution: [
            'Uruchom `show lisp site eid-record instance-id 4099 10.10.20.55/32` na OBU węzłach — CP-01 i CP-02.',
            'Sprawdź, czy `Map-Registers` docierają do brakującego loopbacka CP oraz zweryfikuj licznik `Authentication failures`; przywróć osiągalność underlay lub ponownie wypchnij konfigurację CP z Catalyst Center.'
          ]
        },
        {
          symptom: 'Licznik `Authentication failures` w `show lisp site` szybko rośnie na Control Plane',
          causes: [
            'Niezgodny współdzielony klucz HMAC między xTR a Map-Server (częste po ręcznej edycji CLI lub częściowym reprovisioningu).',
            'Uszkodzone pakiety rejestracyjne lub błędny `xTR-ID` po ponownym użyciu IP loopbacka przy RMA bez wyczyszczenia.'
          ],
          resolution: [
            'Porównaj stan klucza LISP site dostarczonego przez Catalyst Center na obu węzłach (nigdy nie wklejaj kluczy w jawnym tekście do zgłoszeń!).',
            'Przeprowadź ponowny provisioning dotkniętego Fabric Edge przez Catalyst Center i potwierdź zatrzymanie przyrostu `Authentication failures`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób dwa węzły SD-Access Control Plane pozostają ze sobą zsynchronizowane?',
          a: 'B1-B2: Nie synchronizują bezpośrednio tablic endpointów między sobą — każdy przełącznik Fabric Edge i Border rejestruje się jednocześnie w obu węzłach Control Plane. Szczegół poziomu Senior: ten model shared-nothing active-active eliminuje błędy synchronizacji east-west, lecz wprowadza istotny scenariusz awarii: jeśli podział underlay pozwoli Edge-A osiągać CP-1 bez CP-2, oba Map-Servery natychmiast się rozchodzą, powodując przerywane błędy ruchu zależnie od tego, który MR odpyta inny Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego SD-Access włącza `proxy-reply` na Map-Server zamiast przekazywać Map-Request do każdego przełącznika Fabric Edge?',
          a: 'B1-B2: Proxy-reply pozwala Control Plane odpowiadać bezpośrednio bez obciążania przełącznika dostępowego. Szczegół poziomu Senior: przekazywanie Encapsulated Map-Request do brzegowych ETR zwiększa opóźnienie o dodatkowy skok, naraża CPU przełączników dostępowych na burze zdalnych zapytań i komplikuje asymetryczny firewalling. Przy `proxy-reply` (lub Pub/Sub) węzeł CP odpowiada autorytatywnie z pełnej bazy site.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest rola pola `xTR-ID` w pakiecie LISP Map-Register?',
          a: 'B1-B2: Unikalnie identyfikuje konkretny przełącznik, który wysłał rejestrację. Szczegół poziomu Senior: gdy wiele ETR współdzieli ten sam RLOC albo podczas zdarzeń dual-homing lub mobilności bezprzewodowej, `xTR-ID` (128-bitowy unikalny identyfikator) umożliwia Map-Serverowi rozróżnianie rejestracji z osobnych przełączników, zapobiegając przypadkowemu usunięciu lub scaleniu cudzego wpisu EID.',
          difficulty: 'Principal'
        },
        {
          q: 'Co odróżnia Map-Register od Map-Notify w przechwytywaniu pakietów na porcie 4342?',
          a: 'B1-B2: Map-Register (Type 3) płynie z Edge/Border do Map-Servera; Map-Notify (Type 4) wraca z Map-Servera jako potwierdzenie. Szczegół poziomu Senior: Map-Register zawiera bit `M` (Want-Map-Notify) oraz dane uwierzytelniania HMAC; Map-Notify odbija zgodny **nonce** i podpis uwierzytelniania, dzięki czemu ETR kryptograficznie potwierdza zapisanie dokładnej rejestracji (oraz wykrywa powiadomienia o wyrejestrowaniu przy roamingu).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ćwiczenie wykrywania split-brain w dual-CP',
        objectives: [
          'Wykryć rozbieżność rejestracji MS między CP-01 a CP-02',
          'Zweryfikować spójność nonce/kluczy na podstawie symulowanych liczników'
        ],
        steps: [
          'Porównaj liczby z `show lisp site summary` na CP-01 i CP-02 oraz oznacz każdą różnicę większą niż 0 EID w stanie ustalonym.',
          'Prześledź, co stanie się z przepływem z FE-12 do FE-11, jeśli FE-11 utraci łączność z CP-02, podczas gdy CP-01 działa.',
          'Opisz, dlaczego zwiększenie TTL `map-cache` bez naprawy podziału underlay jedynie maskuje awarię do czasu roamingu hostów.'
        ]
      }
    }
  );

  // 3. sda5c4-lisp-eid-rloc-iid-af
  regTopic(
    'cisco',
    'sda5c4-lisp-eid-rloc-iid-af',
    {
      title: 'Структура бази LISP EID-to-RLOC, відображення Instance ID (IID) у VN та сімейства адрес',
      designBrief:
        'Розберіться, як Cisco SD-Access ізолює трафік орендарів і розділяє пересилання L2 та L3, відображаючи кожну Virtual Network (VN/VRF) і Bridge Domain (VLAN) в унікальний LISP Instance ID (IID) для сімейств адрес IPv4, IPv6 та MAC.',
      overview:
        'LISP чітко розділяє **хто/що** є кінцевою точкою (**EID** — Endpoint Identifier: IPv4 `/32`, IPv6 `/128` або MAC `/48`) і **де** вона підключена в underlay (**RLOC** — Routing Locator: `Loopback0` вузла Fabric Edge або Border). Щоб підтримувати мультиорендність із перекриттям IP-просторів, LISP додає **24-бітний Instance ID (IID)** до кожного запиту EID. У Cisco SD-Access **L3 Virtual Networks (VNs)** відображаються `1:1` у L3 **IID** (за домовленістю починаючи з `4099` для користувацьких VN, `4097` для `INFRA_VN`, `4098` для `DEFAULT_VN` — завжди звіряйте реальний розподіл у Catalyst Center!), і той самий IID напряму відповідає **VXLAN VNI** у data plane.',
      keyConcepts: [
        {
          term: 'L3 IID (VN/VRF) проти L2 IID (Bridge Domain / VLAN)',
          detail: 'Кожна маршрутизована Virtual Network (`CORP_VN`, `OT_VN`, `GUEST_VN`) отримує окремий **L3 Instance ID** (`4099`, `4100` тощо), що підтримує сімейства адрес EID `IPv4` і `IPv6` (`AFI 1` і `AFI 2`). Водночас кожен сегмент L2 flooding (підмережа/VLAN) отримує власний **L2 Instance ID** (зазвичай `8188+` за зростанням у Catalyst Center), що несе відображення **MAC Address Family** (`L2-MAC`) EID-to-RLOC для L2-комутації та пошуку ARP.'
        },
        {
          term: 'Сімейства адрес (AFI) і Canonical Address Format (LCAF)',
          detail: 'LISP кодує префікси за номерами IANA Address Family Numbers (`1 = IPv4`, `2 = IPv6`, `16387 = LCAF`). **LCAF Type 2 (Instance ID)** обгортає 24-бітний IID навколо IPv4/IPv6/MAC EID, щоб перекривні хости `10.10.20.15/32` у `CORP_VN` (IID `4099`) і `OT_VN` (IID `4100`) ніколи не стикалися в базі Map-Server.'
        },
        {
          term: 'Priority, Weight RLOC та розподіл навантаження Active-Active',
          detail: 'Кожна привʼязка EID-to-RLOC містить один або кілька RLOC із **Priority** (менше значення виграє: `1` краще за `2`, `255` = не використовувати) та **Weight** (пропорційна частка ECMP-трафіку між RLOC з однаковим пріоритетом, наприклад `50/50` між двома вузлами Border). Це нативно керує відмовостійкістю та балансуванням Border у control plane LISP.'
        },
        {
          term: 'INFRA_VN (глобальна таблиця) проти користувацьких VN (VRF)',
          detail: 'Точки доступу й extended nodes часто перебувають у `INFRA_VN` (відображеному у глобальну таблицю маршрутизації / прилеглий до underlay overlay залежно від релізу, традиційно IID `4097` або виділений VRF), тоді як кінцеві точки перебувають в ізольованих користувацьких VRF. Перевіряйте точні виділення IID на живій фабриці Catalyst Center замість припущення фіксованих чисел між оновленнями.'
        }
      ],
      architectureDetails: [
        'Паритет IID-to-VNI у SD-Access: коли Fabric Edge FE-11 розвʼязує `10.10.30.44/32` у `CORP_VN` (L3 IID `4099`), він ставить **VNI `4099`** у заголовок VXLAN-GPO для маршрутизованих пакетів. Для L2-трафіку всередині підмережі (той самий VLAN/підмережа) він запитує L2 IID (наприклад, `8192`) за **MAC призначення** і ставить **VNI `8192`** у заголовок VXLAN-GPO.',
        'Незалежність Dual-Stack: у dual-stack фабриках один ноутбук реєструє **три** окремі записи EID одночасно: свій `IPv4 /32` у L3 IID `4099`, `IPv6 /128` у L3 IID `4099` і `MAC /48` у L2 IID `8192`. IPv4 може повністю працювати, тоді як IPv6 не працюватиме, якщо неправильно налаштований лише блок сервісу IPv6.',
        'Передумова та попередження про ризик: ніколи не призначайте вручну перекривні значення VNI або LISP Instance ID під час інтеграції SD-Access із зовнішніми ЦОД BGP EVPN або власними CLI-шаблонами. Колізія IID тихо змішує трафік орендарів або ламає звірку (reconciliation) у Catalyst Center.',
        'Детермінований відкат: експортуйте `show lisp all instance-id` та `show run | section instance-id` перед додаванням будь-якого нового VN або пулу IP; видаляйте помилкові привʼязки VN/підмережі виключно через Catalyst Center Fabric Provisioning, а не ручними командами `no instance-id` у CLI.'
      ],
      cliTitles: [
        'Control Plane — огляд відображень L3 IPv4/IPv6 і L2 MAC Instance-ID (Simulated)',
        'Fabric Edge — перевірка локальної бази EID та ваг двох Border (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Кожен орендарський VN займає унікальний L3 IID (`4099`, `4100`), відображений 1:1 на його VRF і VXLAN VNI; домени L2 flooding займають окремі L2 IID (`8192`) для розвʼязання MAC; подвійні Border RLOC мають спільні `Priority 1 / Weight 50` для active-active виходу.',
      comparisonTable: {
        title: 'Сімейства адрес LISP та рівні відображення SD-Access',
        headers: ['AFI / Тип', 'Тип LISP Instance', 'Формат EID', 'Типове використання в SD-Access'],
        rows: [
          ['`IPv4 (AFI 1)`', 'L3 IID (`4099+`)', '`10.10.20.15/32`', 'Міжпідмережевий маршрутизований unicast всередині VN'],
          ['`IPv6 (AFI 2)`', 'L3 IID (`4099+`)', '`2001:db8:20::15/128`', 'Dual-stack IPv6 маршрутизований unicast (незалежний від IPv4)'],
          ['`MAC (Ethernet)`', 'L2 IID (`8192+`)', '`0050.56ab.1122/48`', 'L2-комутація всередині підмережі та пошуки для придушення ARP'],
          ['`LCAF Type 2`', 'Конверт Control Plane', '`[IID + AFI + EID]`', 'Несе 24-бітний IID, щоб перекривні IP ніколи не конфліктували']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост має робочу звʼязність IPv4 по фабриці, але IPv6 не досягає інших комутаторів Fabric Edge',
          causes: [
            'Відсутній сервісний блок IPv6 або dynamic-EID під `instance-id` відповідного VN на власнику Fabric Edge чи CP.',
            'Хост-запис IPv6 (`::/128`) не зареєструвався через відсутність IPv6 ND snooping / політики SISF на порту доступу.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id 4099 ipv6 database` на edge і `show lisp instance-id 4099 ipv6 map-cache` на CP.',
            'Переконайтеся, що `device-tracking policy` відстежує адреси IPv6 (SLAAC/DHCPv6) поряд з IPv4 на порту доступу.'
          ]
        },
        {
          symptom: 'Помилка перекриття підмереж або між-VN маршрутизації показує неправильний `Encap-IID` у map-cache',
          causes: [
            'Неправильне правило імпорту LISP extranet/політики або випадкове ручне призначення спільного IID.',
            'Застаріле правило витоку Border, яке несподівано переписує `Encap-IID`.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id <iid> ipv4 map-cache <prefix>` і переконайтеся, що колонка `Encap-IID` відповідає цільовому VN.',
            'Проведіть аудит політик Catalyst Center Extranet / Virtual Network mapping і чисто повторіть провіжинінг.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть різницю між EID, RLOC і IID у Cisco SD-Access.',
          a: 'B1-B2: EID — це ідентичність кінцевої точки (IP або MAC), RLOC — loopback IP комутатора фабрики, до якого вона підключена, а IID розділяє різні Virtual Networks. Детальніше рівня Senior: відділення ідентичності від розташування означає, що кінцева точка зберігає свій IP під час роумінгу між комутаторами, а в LISP змінюється лише привʼязка EID-to-RLOC. 24-бітний Instance ID (обгорнутий через LCAF Type 2) гарантує мультиорендність для перекривних підмереж RFC 1918 і відображається `1:1` у VXLAN-GPO VNI у data plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому один dual-stack клієнт реєструє записи одночасно І в L3 IID, І в L2 IID?',
          a: 'B1-B2: L3-маршрутизація шукає IP призначення, тоді як L2-комутація в тій самій підмережі шукає MAC призначення. Детальніше рівня Senior: у SD-Access `CORP_VN` (L3 IID `4099`) зберігає `/32` IPv4 та `/128` IPv6 EID для маршрутизованих пакетів; bridge domain VLAN/підмережі (L2 IID `8192`) зберігає `/48` MAC EID для L2-пересилання всередині підмережі та розвʼязання ARP/ND.',
          difficulty: 'Senior'
        },
        {
          q: 'Як LISP Priority і Weight керують роботою Fabric Border у режимах active-active проти active-standby?',
          a: 'B1-B2: Менший Priority виграє; серед однакових пріоритетів трафік ділиться пропорційно до Weight. Детальніше рівня Senior: встановлення Border-1 у `Pri 1 / Wgt 50` та Border-2 у `Pri 1 / Wgt 50` дає active-active балансування для `0.0.0.0/0` (залежно від CEF/хешу). Встановлення Border-1 у `Pri 1` і Border-2 у `Pri 2` примусово забезпечує детермінований active-standby вихід для привʼязки до stateful firewall.',
          difficulty: 'Principal'
        },
        {
          q: 'Що таке LCAF Type 2 і навіщо він знадобився LISP у корпоративних кампусних фабриках?',
          a: 'B1-B2: Це кодування, яке додає ідентифікатор Virtual Network до IP-адреси всередині повідомлень LISP. Детальніше рівня Senior: стандартні AFI IPv4/IPv6 не несуть контексту орендаря. LCAF (LISP Canonical Address Format) Type 2 додає 24-бітний Instance ID попереду, щоб Map-Server розрізняв `10.10.20.5/32` у `CORP_VN` від ідентичної `10.10.20.5/32` в `OT_VN` у межах одного екземпляра control plane.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування таблиці відображення L3/L2 IID-to-VNI',
        objectives: [
          'Зіставити dual-stack хости кількох VN із точними L3 та L2 IID',
          'Розрахувати розподіл вихідного трафіку Border із пар Priority/Weight'
        ],
        steps: [
          'Для 2 VN (`CORP_VN`, `GUEST_VN`) із 3 підмережами кожен і dual-stack IPv4/IPv6 обчисліть загальну кількість необхідних окремих LISP Instance ID.',
          'Визначте, який IID (`L3` чи `L2`) запитується для: (a) пінгу в одній підмережі між FE-11 і FE-12, та (b) міжпідмережевого пінгу до сервера за Border-21.',
          'Оцініть розподіл трафіку, якщо Border-21 має `Pri 1 / Wgt 80`, Border-22 — `Pri 1 / Wgt 20`, а Border-23 — `Pri 2 / Wgt 100`.'
        ]
      }
    },
    {
      title: 'Struktura bazy LISP EID-to-RLOC, mapowanie Instance ID (IID) do VN i rodziny adresów',
      designBrief:
        'Zrozum, jak Cisco SD-Access izoluje ruch najemców i rozdziela przekazywanie L2 od L3, mapując każdą Virtual Network (VN/VRF) oraz Bridge Domain (VLAN) na unikalny LISP Instance ID (IID) dla rodzin adresów IPv4, IPv6 i MAC.',
      overview:
        'LISP wyraźnie oddziela **kto/co** jest endpointem (**EID** — Endpoint Identifier: IPv4 `/32`, IPv6 `/128` lub MAC `/48`) od tego, **gdzie** jest podłączony w underlay (**RLOC** — Routing Locator: `Loopback0` węzła Fabric Edge lub Border). Aby obsłużyć wielodostępność z nakładającymi się adresacjami IP, LISP poprzedza każde wyszukiwanie EID **24-bitowym Instance ID (IID)**. W Cisco SD-Access **L3 Virtual Networks (VNs)** mapują się `1:1` na L3 **IID** (konwencyjnie od `4099` dla VN użytkowników, `4097` dla `INFRA_VN`, `4098` dla `DEFAULT_VN` — zawsze sprawdzaj realną alokację w Catalyst Center!), a ten sam IID odpowiada bezpośrednio **VXLAN VNI** w data plane.',
      keyConcepts: [
        {
          term: 'L3 IID (VN/VRF) vs L2 IID (Bridge Domain / VLAN)',
          detail: 'Każda routowana Virtual Network (`CORP_VN`, `OT_VN`, `GUEST_VN`) otrzymuje dedykowany **L3 Instance ID** (`4099`, `4100` itd.) obsługujący rodziny adresów EID `IPv4` i `IPv6` (`AFI 1` i `AFI 2`). Jednocześnie każdy segment L2 flooding (podsieć/VLAN) dostaje dedykowany **L2 Instance ID** (typowo od `8188+` rosnąco w Catalyst Center), przenosząc mapowania **MAC Address Family** (`L2-MAC`) EID-to-RLOC dla mostkowania L2 i zapytań ARP.'
        },
        {
          term: 'Rodziny adresów (AFI) i Canonical Address Format (LCAF)',
          detail: 'LISP koduje prefiksy za pomocą numerów IANA Address Family Numbers (`1 = IPv4`, `2 = IPv6`, `16387 = LCAF`). **LCAF Type 2 (Instance ID)** owija 24-bitowy IID wokół EID IPv4/IPv6/MAC, aby nakładające się hosty `10.10.20.15/32` w `CORP_VN` (IID `4099`) i `OT_VN` (IID `4100`) nigdy nie kolidowały w bazie Map-Servera.'
        },
        {
          term: 'Priority, Weight RLOC oraz równoważenie obciążenia Active-Active',
          detail: 'Każde powiązanie EID-to-RLOC wymienia jeden lub więcej RLOC z parametrami **Priority** (niższy wygrywa: `1` lepszy od `2`, `255` = nie używaj) i **Weight** (proporcjonalny udział ECMP wśród RLOC o równym priorytecie, np. `50/50` między dwoma węzłami Border). Napędza to natywnie failover i równoważenie obciążenia Border w control plane LISP.'
        },
        {
          term: 'INFRA_VN (Global Table) vs VN użytkowników (VRFs)',
          detail: 'Punkty dostępowe i extended nodes często znajdują się w `INFRA_VN` (mapowanym do globalnej tablicy routingu / overlay sąsiadującego z underlay zależnie od wydania, tradycyjnie IID `4097` lub dedykowany VRF), natomiast endpointy działają w odizolowanych VRF użytkowników. Sprawdzaj dokładne alokacje IID na żywej fabryce Catalyst Center zamiast zakładać stałe numery po aktualizacjach.'
        }
      ],
      architectureDetails: [
        'Zgodność IID-to-VNI w SD-Access: gdy Fabric Edge FE-11 rozwiązuje `10.10.30.44/32` w `CORP_VN` (L3 IID `4099`), umieszcza **VNI `4099`** w nagłówku VXLAN-GPO dla pakietów routowanych. Dla ruchu L2 w obrębie tej samej podsieci/VLAN odpytuje L2 IID (np. `8192`) po **docelowym adresie MAC** i wpisuje **VNI `8192`** do nagłówka VXLAN-GPO.',
        'Niezależność Dual-Stack: w fabrykach dual-stack pojedynczy laptop rejestruje jednocześnie **trzy** osobne wpisy EID: `IPv4 /32` w L3 IID `4099`, `IPv6 /128` w L3 IID `4099` oraz `MAC /48` w L2 IID `8192`. IPv4 może działać całkowicie poprawnie, podczas gdy IPv6 zawiedzie przy błędnej konfiguracji samego bloku usługi IPv6.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie przypisuj ręcznie nakładających się wartości VNI lub LISP Instance ID przy integracji SD-Access z zewnętrznymi centrami danych BGP EVPN lub własnymi szablonami CLI. Kolizje IID po cichu mieszają ruch najemców lub powodują błędy uzgadniania w Catalyst Center.',
        'Deterministyczny rollback: wyeksportuj `show lisp all instance-id` i `show run | section instance-id` przed dodaniem nowego VN lub puli IP; usuwaj błędne powiązania VN/podsieci wyłącznie przez Catalyst Center Fabric Provisioning zamiast ręcznego `no instance-id` w CLI.'
      ],
      cliTitles: [
        'Control Plane — inspekcja mapowań L3 IPv4/IPv6 oraz L2 MAC Instance-ID (Simulated)',
        'Fabric Edge — weryfikacja lokalnej bazy EID i wag obu Borderów (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Każdy VN najemcy zajmuje unikalny L3 IID (`4099`, `4100`) mapowany 1:1 do swojego VRF i VXLAN VNI; domeny L2 flooding zajmują osobne L2 IID (`8192`) do rozwiązywania MAC; oba RLOC Border współdzielą `Priority 1 / Weight 50` dla wyjścia active-active.',
      comparisonTable: {
        title: 'Rodziny adresów LISP i warstwy mapowania SD-Access',
        headers: ['AFI / Typ', 'Typ instancji LISP', 'Format EID', 'Typowe zastosowanie w SD-Access'],
        rows: [
          ['`IPv4 (AFI 1)`', 'L3 IID (`4099+`)', '`10.10.20.15/32`', 'Międzypodsieciowy routowany unicast w ramach VN'],
          ['`IPv6 (AFI 2)`', 'L3 IID (`4099+`)', '`2001:db8:20::15/128`', 'Routowany unicast dual-stack IPv6 (niezależny od IPv4)'],
          ['`MAC (Ethernet)`', 'L2 IID (`8192+`)', '`0050.56ab.1122/48`', 'Mostkowanie L2 w podsieci i zapytania dla tłumienia ARP'],
          ['`LCAF Type 2`', 'Koperta Control Plane', '`[IID + AFI + EID]`', 'Przenosi 24-bitowy IID, by nakładające się IP nie kolidowały']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host ma poprawną łączność IPv4 przez fabrykę, ale IPv6 nie dociera do innych przełączników Fabric Edge',
          causes: [
            'Brak bloku usługi IPv6 lub dynamic-EID pod `instance-id` danego VN na właścicielu Fabric Edge lub CP.',
            'Wpis hosta IPv6 (`::/128`) nie został zarejestrowany z powodu braku IPv6 ND snooping / polityki SISF na porcie dostępowym.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id 4099 ipv6 database` na edge i `show lisp instance-id 4099 ipv6 map-cache` na CP.',
            'Zweryfikuj, czy `device-tracking policy` śledzi adresy IPv6 (SLAAC/DHCPv6) obok IPv4 na porcie dostępowym.'
          ]
        },
        {
          symptom: 'Błąd nakładających się podsieci lub routingu między VN pokazuje błędny `Encap-IID` w map-cache',
          causes: [
            'Błędna reguła importu LISP extranet/polityki lub przypadkowo ręcznie przypisany współdzielony IID.',
            'Starsza reguła wycieku na Borderze nieoczekiwanie przepisująca `Encap-IID`.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id <iid> ipv4 map-cache <prefix>` i potwierdź, że kolumna `Encap-IID` odpowiada docelowemu VN.',
            'Przeprowadź audyt polityk Catalyst Center Extranet / Virtual Network mapping i czysto ponów provisioning.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij różnicę między EID, RLOC i IID w Cisco SD-Access.',
          a: 'B1-B2: EID to tożsamość endpointa (IP lub MAC), RLOC to IP loopbacka przełącznika fabryki, do którego jest podłączony, a IID rozdziela różne Virtual Networks. Szczegół poziomu Senior: oddzielenie tożsamości od lokalizacji sprawia, że endpoint zachowuje swoje IP podczas roamingu między przełącznikami, a zmienia się jedynie powiązanie EID-to-RLOC w LISP. 24-bitowy Instance ID (opakowany przez LCAF Type 2) gwarantuje wielodostępność dla nakładających się podsieci RFC 1918 i mapuje się `1:1` na VXLAN-GPO VNI w data plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pojedynczy klient dual-stack rejestruje wpisy ZARÓWNO w L3 IID, jak i w L2 IID?',
          a: 'B1-B2: Routing L3 wyszukuje docelowe IP, natomiast przełączanie L2 w tej samej podsieci wyszukuje docelowy adres MAC. Szczegół poziomu Senior: w SD-Access `CORP_VN` (L3 IID `4099`) przechowuje EID `/32` IPv4 oraz `/128` IPv6 dla pakietów routowanych; domena rozgłoszeniowa VLAN/podsieć (L2 IID `8192`) przechowuje EID `/48` MAC dla przekazywania L2 w tej samej podsieci i rozwiązywania ARP/ND.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak LISP Priority i Weight sterują trybem active-active vs active-standby dla Fabric Borderów?',
          a: 'B1-B2: Niższy Priority wygrywa; przy równych priorytetach ruch dzieli się proporcjonalnie do Weight. Szczegół poziomu Senior: ustawienie Border-1 na `Pri 1 / Wgt 50` oraz Border-2 na `Pri 1 / Wgt 50` daje równoważenie active-active dla `0.0.0.0/0` (zgodnie z CEF/hashem). Ustawienie Border-1 na `Pri 1` i Border-2 na `Pri 2` wymusza deterministyczne wyjście active-standby na potrzeby stanowego firewalla.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym jest LCAF Type 2 i dlaczego był potrzebny protokołowi LISP w fabrykach kampusowych enterprise?',
          a: 'B1-B2: To kodowanie dołączające identyfikator Virtual Network do adresu IP wewnątrz komunikatów LISP. Szczegół poziomu Senior: standardowe AFI IPv4/IPv6 nie niosą kontekstu najemcy. LCAF (LISP Canonical Address Format) Type 2 poprzedza adres 24-bitowym Instance ID, dzięki czemu Map-Server rozróżnia `10.10.20.5/32` w `CORP_VN` od identycznego `10.10.20.5/32` w `OT_VN` w jednej instancji control plane.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie tabeli mapowania L3/L2 IID-to-VNI',
        objectives: [
          'Przyporządkować hosty dual-stack z wielu VN do dokładnych L3 i L2 IID',
          'Obliczyć rozkład ruchu wyjściowego Border na podstawie krotek Priority/Weight'
        ],
        steps: [
          'Dla 2 VN (`CORP_VN`, `GUEST_VN`) po 3 podsieci każdy w trybie dual-stack IPv4/IPv6 oblicz łączną wymaganą liczbę unikalnych LISP Instance ID.',
          'Określ, który IID (`L3` czy `L2`) jest odpytywany dla: (a) pingu w tej samej podsieci między FE-11 i FE-12 oraz (b) pingu międzypodsieciowego do serwera za Border-21.',
          'Oceń podział ruchu, jeśli Border-21 ma `Pri 1 / Wgt 80`, Border-22 `Pri 1 / Wgt 20`, a Border-23 `Pri 2 / Wgt 100`.'
        ]
      }
    }
  );

  // 4. sda5c4-lisp-host-onboarding-sisf
  regTopic(
    'cisco',
    'sda5c4-lisp-host-onboarding-sisf',
    {
      title: 'Онбординг кінцевих точок у SD-Access (SISF, ARP, DHCP Snooping, IPDT) та тихі хости (Silent Hosts)',
      designBrief:
        'Зрозумійте, як Catalyst 9300 Fabric Edge виявляє, перевіряє, привʼязує та реєструє MAC і IP кінцевих точок у LISP за допомогою SISF/IPDT, і як організувати детерміноване відновлення тихих хостів (принтери, OT PLC, сканери зі статичними IP).',
      overview:
        'Перш ніж Fabric Edge зможе зареєструвати `IP /32` і `MAC /48` кінцевої точки у LISP Map-Server, він має спершу **дізнатися про існування кінцевої точки та довести, який IP належить якому MAC**. На відміну від традиційних кампусів, що покладаються лише на навчання таблиці MAC + flooding, комутатори SD-Access Fabric Edge покладаються на **Switch Integrated Security Features (SISF)** — зокрема **IP Device Tracking (IPDT)** на основі **DHCP Snooping**, **ARP glean/snooping** та **IPv6 NDP/DHCPv6 snooping** — щоб побудувати локальну таблицю привʼязок, яка динамічно запускає повідомлення LISP `Map-Register`.',
      keyConcepts: [
        {
          term: 'Конвеєр таблиці привʼязок SISF (DHCP → ARP → Data)',
          detail: 'Кожен порт доступу фабрики підключає керовану Catalyst Center політику `device-tracking policy` (`IPDT_POLICY`). Вона пасивно вивчає привʼязки з `DHCP ACK` (найвища довіра), пакетів `ARP/GARP`, `IPv6 NS/NA/RS/DHCPv6` і — за відповідного налаштування — з пакетів даних (`data-glean`). Після перевірки (`REACHABLE`) локальний `EID` передається до бази LISP dynamic-EID.'
        },
        {
          term: 'Переміщення MAC проти захисту від дублювання IP (безпека SISF)',
          detail: 'SISF запобігає спуфінгу й отруєнню дублікатами IP: якщо порт `Gi1/0/10` уже утримує `10.10.20.55` у стані `REACHABLE`, підроблений ARP із тим самим IP на `Gi1/0/22` перевіряється (ARP probe на оригінальний порт). Тільки якщо початковий хост перестає відповідати, право власності переходить — захищаючи LISP-привʼязки серверів від захоплення.'
        },
        {
          term: 'Проблема тихих хостів (статичні IP та пристрої лише на прийом)',
          detail: '**Тихий хост** (наприклад, промисловий PLC, зчитувач перепусток, застарілий принтер або резервний сервер із двома NIC) зі статичним IP рідко надсилає DHCP або ARP після завантаження. Без запису в SISF (`show device-tracking database`) Fabric Edge **ніколи не реєструє `/32` хоста у LISP**, залишаючи його недосяжним із віддалених комутаторів!'
        },
        {
          term: 'Зворотний gleaning і зонди, згенеровані комутатором',
          detail: 'Коли віддалений трафік до незареєстрованого статичного хоста доходить до **Border або віддаленого Edge**, Control Plane повертає негативну відповідь або **резерв рівня підмережі** залежно від конфігурації. Щоб розбудити тихі хости у SD-Access, комутатори Fabric Edge використовують **ARP-зондування Anycast Gateway** (коли це підтримується правилами subnet-to-edge/broadcast flooding) АБО інженери вмикають явний L2 flooding / статичний ARP/EID / wake-up трафік.'
        }
      ],
      architectureDetails: [
        'Послідовність онбордингу хоста (звичайний DHCP-клієнт): (1) 802.1X/MAB автентифікує порт через ISE → ISE повертає **VLAN/Pool + SGT**; (2) клієнт надсилає DHCP Discover → Fabric Edge ретранслює через `ip helper-address` з **Option 82** (разом із circuit-id/remote-id для зворотного маршруту саме до цього Edge!) → DHCP Offer/ACK перехоплюється; (3) SISF позначає MAC+IP як `REACHABLE`; (4) Dynamic-EID запускає LISP `Map-Register` до обох CP; (5) віддалені хости отримують доступ до точки.',
        'Критичність Option 82: оскільки однакова **IP-адреса Anycast Gateway** (`10.10.20.1`) існує одночасно на КОЖНОМУ Fabric Edge, DHCP-сервери отримують ретрансльовані пакети з **relay IP** (або `giaddr` + Option 82 `suboption 11` / `152` link-selection/server-id override). Без належних зворотних шляхів relay/Option 82 пакети DHCP `OFFER`/`ACK` потрапляють не на той комутатор!',
        'Передумова та попередження про ризик: увімкнення `data-glean` або агресивного опитування `arp` на тисячах портів підвищує завантаження CPU комутатора. НЕ вимикайте SISF (`no device-tracking attach-policy`) на продакшен-порті Fabric Edge — це тихо зупиняє реєстрацію хостів у LISP і блокує весь вхідний трафік до порту.',
        'Детермінований відкат: збережіть `show device-tracking database interface Gi1/0/x` і `show lisp instance-id <iid> ipv4 database` перед зміною політик IPDT або таймерів silent host; негайно поверніть стандартну політику Catalyst Center, якщо легітимні клієнти переходять у `STALE` або не реєструються.'
      ],
      cliTitles: [
        'Fabric Edge — огляд бази привʼязок SISF / IPDT і політики порту (Simulated)',
        'Fabric Edge — зонд відновлення тихого хоста та перевірка Dynamic-EID (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Активні кінцеві точки відображаються як `REACHABLE` у `show device-tracking database` з відповідними записами в `show lisp instance-id 4099 ipv4 database`. Тихий статичний хост (`10.10.20.99`) переходить у `REACHABLE` і реєструється в LISP одразу після відповіді на локальний ARP-зонд SVI.',
      comparisonTable: {
        title: 'Джерела вивчення кінцевих точок у Catalyst 9000 SISF (пріоритет / довіра)',
        headers: ['Джерело', 'Рівень довіри SISF', 'Працює для тихого хоста?', 'Операційна примітка'],
        rows: [
          ['`DHCPv4 / DHCPv6`', 'Найвищий (`0005`/`0006`)', 'Ні (статичний IP пропускає DHCP)', 'Вимагає зворотного шляху DHCP relay Option 82 на Anycast GW'],
          ['`ARP / GARP / NDP`', 'Середній (`0004`/`0005`)', 'Лише якщо хост надсилає ARP', 'Gratuitous ARP при піднятті лінку розвʼязує більшість хостів під час старту'],
          ['`data-glean`', 'Нижчий (`0003`)', 'Лише якщо хост надсилає IP-трафік', 'Вища ціна CPU; типово вимкнено на частині профілів портів'],
          ['`SVI ARP Probe / L2 Flood`', 'Ініціюється локально', '**Так** (якщо хост відповідає на ARP)', 'Вимагає увімкненого **L2 Flooding** у підмережі або відомого wake-up']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Принтер зі статичним IP або OT PLC відповідає на локальний пінг із власного SVI Fabric Edge, але недосяжний з інших комутаторів чи WAN',
          causes: [
            'Тихий хост жодного разу не надсилав DHCP/ARP після завантаження або флепу порту, тому SISF не має запису і LISP не зареєстрував `/32`.',
            'L2 flooding вимкнено в підмережі, що заважає широкомовним ARP-зондам будити тихий пристрій на віддалених edge.'
          ],
          resolution: [
            'Перевірте `show device-tracking database address <ip>` та `show lisp instance-id <iid> ipv4 database <ip>/32`.',
            'Увімкніть **L2 Flooding** (якщо доречно для малих пулів OT/принтерів), налаштуйте DHCP-резервування або заплануйте детерміновані keepalive/ARP-зонди; перевірте перехід `STALE` → `REACHABLE`.'
          ]
        },
        {
          symptom: 'DHCP-клієнт надсилає DISCOVER, сервер відповідає OFFER, але клієнт не отримує IP-адресу',
          causes: [
            'Зворотна маршрутизація Option 82 / `giaddr` надсилає DHCP OFFER на *інший* Fabric Edge із тією самою IP Anycast Gateway (`10.10.20.1`).',
            'Відсутній `ip helper-address` DHCP relay або неправильний VRF/source-interface на SVI Fabric Edge.'
          ],
          resolution: [
            'Переконайтеся, що DHCP-сервер підтримує RFC 3527 Option 82 / link-selection для повернення на `Loopback0` RLOC вихідного Fabric Edge.',
            'Перевірте лічильники `show ip dhcp snooping statistics` та `show ip dhcp relay` на edge-комутаторі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому тихий хост зі статичним IP може не працювати в SD-Access, хоча чудово працює у традиційному VLAN-кампусі?',
          a: 'B1-B2: SD-Access реєструє хост у LISP лише після того, як виявить його IP на порту комутатора. Якщо пристрій ніколи не говорить першим, решта фабрики не знає, де він розташований. Детальніше рівня Senior: традиційні L2/L3 кампуси просто розсилають ARP по VLAN-транку та покладаються на єдиний core SVI. У SD-Access `10.10.20.0/24` розтягнута на десятки Edge-комутаторів; без привʼязки SISF/IPDT (`DHCP`/`ARP`/`NDP`) жоден `/32` `Map-Register` не надходить до Control Plane, тому віддалені комутатори не можуть знайти хост без L2 flooding або локального ARP-зонда.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку проблему вирішує DHCP Option 82 усередині фабрики SD-Access Anycast Gateway?',
          a: 'B1-B2: Він повідомляє DHCP-серверу, до якого саме комутатора Fabric Edge підключений клієнт. Детальніше рівня Senior: кожен Fabric Edge має ту саму IP-адресу Anycast Gateway (`10.10.20.1`). Якби DHCP використовував `10.10.20.1` як `giaddr`, зворотні `OFFER`/`ACK` потрапляли б на довільний Fabric Edge. Використання унікального `Loopback0` цього Edge (через Option 82 Suboption 5 / Link Selection + Suboption 11 Server ID Override або механіку fabric relay agent) спрямовує відповідь саме до початкового Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Як SISF заважає сторонньому пристрою на іншому порту перехопити IP активного користувача у LISP?',
          a: 'B1-B2: Він перевіряє початковий порт, перш ніж дозволити новому порту заявити вже активну IP-адресу. Детальніше рівня Senior: коли IP перебуває у стані `REACHABLE` на `Gi1/0/12`, SISF перевіряє непідтверджену заявку на `Gi1/0/22`, опитуючи початкового власника. Оскільки записи, вивчені через DHCP, мають вищий рівень довіри, ніж небажаний ARP, підроблений ARP не витіснить легітимного власника, доки той відповідає.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `reachable-lifetime` у політиці `device-tracking policy` на Catalyst 9000 є тонким операційним параметром?',
          a: 'B1-B2: Він визначає, як довго комутатор довіряє мовчазному пристрою перед перевіркою, чи він ще на місці. Детальніше рівня Senior: якщо `reachable-lifetime` надто малий у кампусі з тисячами неактивних IoT-пристроїв, агресивне unicast ARP-зондування навантажує CPU комутатора. Якщо він надто великий, вимкнені або переміщені хости довше висять як застарілі записи у SISF і LISP до повторного підключення чи закінчення stale-таймера.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Простежування онбордингу DHCP та тихого хоста у LISP',
        objectives: [
          'Відобразити 5-кроковий конвеєр реєстрації від DHCP до LISP',
          'Порівняти стратегії відновлення для тихих OT-хостів'
        ],
        steps: [
          'Простежте заголовки пакетів (`src/dst IP`, `giaddr`, `Option 82`) для DHCP Discover від `FE-11` (`Loopback0 192.0.2.11`) до центрального DHCP-сервера `198.51.100.50`.',
          'Назвіть три переваги та недоліки ввімкнення **L2 Flooding** проти переведення тихих статичних принтерів на **DHCP-резервування**.',
          'Опишіть послідовність доказів у CLI, що підтверджує: тихий хост живий локально, але відсутній у control plane фабрики.'
        ]
      }
    },
    {
      title: 'Onboarding endpointów w SD-Access (SISF, ARP, DHCP Snooping, IPDT) i ciche hosty (Silent Hosts)',
      designBrief:
        'Zrozum, w jaki sposób Catalyst 9300 Fabric Edge wykrywa, waliduje, wiąże i rejestruje adresy MAC oraz IP endpointów w LISP za pomocą SISF/IPDT, oraz jak deterministycznie przywracać ciche hosty (drukarki, OT PLC, skanery ze statycznym IP).',
      overview:
        'Zanim Fabric Edge zarejestruje `IP /32` oraz `MAC /48` endpointa w Map-Serverze LISP, musi najpierw **wykryć istnienie endpointa i udowodnić, które IP należy do którego MAC**. W przeciwieństwie do tradycyjnych kampusów polegających wyłącznie na nauce tablicy MAC i floodingu, przełączniki SD-Access Fabric Edge korzystają z **Switch Integrated Security Features (SISF)** — szczególnie **IP Device Tracking (IPDT)** wspieranego przez **DHCP Snooping**, **ARP glean/snooping** oraz **IPv6 NDP/DHCPv6 snooping** — do budowy lokalnej tablicy powiązań dynamicznie wyzwalającej komunikaty LISP `Map-Register`.',
      keyConcepts: [
        {
          term: 'Potok tablicy powiązań SISF (DHCP → ARP → Data)',
          detail: 'Każdy port dostępowy fabryki ma przypiętą zarządzaną przez Catalyst Center politykę `device-tracking policy` (`IPDT_POLICY`). Uczy się ona powiązań pasywnie z `DHCP ACK` (najwyższe zaufanie), pakietów `ARP/GARP`, `IPv6 NS/NA/RS/DHCPv6` oraz — gdy skonfigurowano — pakietów danych (`data-glean`). Po walidacji (`REACHABLE`) lokalny `EID` trafia do bazy LISP dynamic-EID.'
        },
        {
          term: 'Przeniesienie MAC vs ochrona przed duplikacją IP (bezpieczeństwo SISF)',
          detail: 'SISF chroni przed spoofingiem i zatruwaniem duplikatami IP: jeśli port `Gi1/0/10` utrzymuje już `10.10.20.55` w stanie `REACHABLE`, fałszywy ARP z tym samym IP na `Gi1/0/22` jest weryfikowany (ARP probe do oryginalnego portu). Własność przenosi się dopiero, gdy pierwotny host przestaje odpowiadać — uniemożliwiając przejęcie wpisów LISP serwerów.'
        },
        {
          term: 'Problem cichych hostów (statyczne IP i urządzenia tylko odbierające)',
          detail: '**Cichy host** (np. przemysłowy PLC, czytnik kart, starsza drukarka lub serwer standby dual-NIC) ze statycznym IP rzadko wysyła DHCP lub niezapowiedziany ARP po uruchomieniu. Bez wpisu w SISF (`show device-tracking database`) Fabric Edge **nigdy nie rejestruje `/32` hosta w LISP**, przez co jest on nieosiągalny ze zdalnych przełączników!'
        },
        {
          term: 'Reverse-path gleaning i sondy generowane przez przełącznik',
          detail: 'Gdy zdalny ruch do niezarejestrowanego statycznego hosta dociera do **Border lub zdalnego Edge**, Control Plane wysyła odpowiedź negatywną lub **fallback na poziom podsieci** zależnie od konfiguracji. Aby obudzić ciche hosty w SD-Access, Fabric Edge wykorzystują **sondowanie ARP z Anycast Gateway** (gdy zezwalają na to reguły subnet-to-edge/broadcast flooding) ALBO inżynierowie stosują jawny L2 flooding / statyczne ARP/EID / ruch wake-up.'
        }
      ],
      architectureDetails: [
        'Sekwencja onboardingu hosta (zwykły klient DHCP): (1) 802.1X/MAB uwierzytelnia port przez ISE → ISE zwraca **VLAN/Pool + SGT**; (2) klient wysyła DHCP Discover → Fabric Edge przekazuje przez `ip helper-address` z **Option 82** (z circuit-id/remote-id dla trasy powrotnej dokładnie do tego Edge!) → przejęcie DHCP Offer/ACK; (3) SISF oznacza MAC+IP jako `REACHABLE`; (4) Dynamic-EID wyzwala LISP `Map-Register` do obu CP; (5) zdalne hosty mogą się połączyć.',
        'Kluczowe znaczenie Option 82: ponieważ dokładnie ten sam adres **Anycast Gateway IP** (`10.10.20.1`) istnieje jednocześnie na KAŻDYM Fabric Edge, serwery DHCP otrzymują pakiety relay z **relay IP** (lub `giaddr` + Option 82 `suboption 11` / `152` link-selection/server-id override). Bez właściwych tras powrotnych relay/Option 82 pakiety DHCP `OFFER`/`ACK` trafiają do ZŁEGO przełącznika!',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie `data-glean` lub agresywnego odpytywania `arp` na tysiącach portów podnosi obciążenie CPU przełącznika. NIE wyłączaj SISF (`no device-tracking attach-policy`) na produkcyjnym porcie Fabric Edge — po cichu zatrzyma to rejestrację hostów w LISP i odetnie cały ruch przychodzący do portu.',
        'Deterministyczny rollback: zapisz `show device-tracking database interface Gi1/0/x` i `show lisp instance-id <iid> ipv4 database` przed zmianą polityk IPDT lub timerów cichych hostów; natychmiast podepnij z powrotem domyślną politykę Catalyst Center, jeśli legalni klienci spadają do `STALE` lub nie rejestrują się.'
      ],
      cliTitles: [
        'Fabric Edge — inspekcja bazy powiązań SISF / IPDT i polityki portu (Simulated)',
        'Fabric Edge — sonda odzyskiwania cichego hosta i weryfikacja Dynamic-EID (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Aktywne endpointy są w stanie `REACHABLE` w `show device-tracking database` z pasującymi wpisami w `show lisp instance-id 4099 ipv4 database`. Cichy statyczny host (`10.10.20.99`) przechodzi do `REACHABLE` i rejestruje się w LISP natychmiast po odpowiedzi na lokalną sondę ARP SVI.',
      comparisonTable: {
        title: 'Źródła nauki endpointów w Catalyst 9000 SISF (priorytet / zaufanie)',
        headers: ['Źródło', 'Poziom zaufania SISF', 'Działa dla cichego hosta?', 'Uwaga operacyjna'],
        rows: [
          ['`DHCPv4 / DHCPv6`', 'Najwyższy (`0005`/`0006`)', 'Nie (statyczne IP pomija DHCP)', 'Wymaga ścieżki powrotnej DHCP relay Option 82 na Anycast GW'],
          ['`ARP / GARP / NDP`', 'Średni (`0004`/`0005`)', 'Tylko gdy host wysyła ARP', 'Gratuitous ARP przy podniesieniu linku rozwiązuje większość hostów przy starcie'],
          ['`data-glean`', 'Niższy (`0003`)', 'Tylko gdy host wysyła ruch IP', 'Wyższy koszt CPU; domyślnie wyłączone w części profili portów'],
          ['`SVI ARP Probe / L2 Flood`', 'Wyzwalane lokalnie', '**Tak** (jeśli host odpowiada na ARP)', 'Wymaga włączonego **L2 Flooding** w podsieci lub znanego wake-up']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Drukarka ze statycznym IP lub OT PLC odpowiada na lokalny ping z własnego SVI Fabric Edge, lecz jest nieosiągalna z innych przełączników lub WAN',
          causes: [
            'Cichy host nie wysłał DHCP/ARP od startu lub flapu portu, więc SISF nie ma wpisu i LISP nigdy nie zarejestrował `/32`.',
            'L2 flooding jest wyłączony w podsieci, przez co rozgłoszeniowe sondy ARP nie budzą cichego urządzenia ze zdalnych edge.'
          ],
          resolution: [
            'Sprawdź `show device-tracking database address <ip>` oraz `show lisp instance-id <iid> ipv4 database <ip>/32`.',
            'Włącz **L2 Flooding** (jeśli uzasadnione dla małych pul OT/drukarek), skonfiguruj rezerwację DHCP lub harmonogram deterministycznych keepalive/sond ARP; potwierdź przejście `STALE` → `REACHABLE`.'
          ]
        },
        {
          symptom: 'Klient DHCP wysyła DISCOVER, serwer odpowiada OFFER, ale klient nigdy nie dostaje adresu IP',
          causes: [
            'Routing powrotny Option 82 / `giaddr` kieruje DHCP OFFER do *innego* Fabric Edge z tym samym IP Anycast Gateway (`10.10.20.1`).',
            'Brak `ip helper-address` DHCP relay lub błędny VRF/source-interface na SVI Fabric Edge.'
          ],
          resolution: [
            'Upewnij się, że serwer DHCP obsługuje RFC 3527 Option 82 / link-selection do zwrotu na `Loopback0` RLOC źródłowego Fabric Edge.',
            'Sprawdź liczniki `show ip dhcp snooping statistics` i `show ip dhcp relay` na przełączniku edge.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego cichy host ze statycznym IP może przestać działać w SD-Access, mimo że działa świetnie w tradycyjnym kampusie VLAN?',
          a: 'B1-B2: SD-Access rejestruje hosta w LISP dopiero po wykryciu jego IP na porcie przełącznika. Jeśli urządzenie nigdy nie odezwie się pierwsze, reszta fabryki nie wie, gdzie ono jest. Szczegół poziomu Senior: tradycyjne kampusy L2/L3 po prostu floodują ARP po trunku VLAN i polegają na jednym SVI rdzenia. W SD-Access `10.10.20.0/24` jest rozciągnięta na dziesiątki przełączników Edge; bez powiązania SISF/IPDT (`DHCP`/`ARP`/`NDP`) żaden `/32` `Map-Register` nie trafia do Control Plane, więc zdalne przełączniki nie znajdą hosta bez L2 flooding lub lokalnej sondy ARP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki problem rozwiązuje DHCP Option 82 w fabryce SD-Access Anycast Gateway?',
          a: 'B1-B2: Informuje serwer DHCP, do którego dokładnie przełącznika Fabric Edge podłączony jest klient. Szczegół poziomu Senior: każdy Fabric Edge współdzieli identyczny adres Anycast Gateway (`10.10.20.1`). Gdyby DHCP używało `10.10.20.1` jako `giaddr`, zwrotne `OFFER`/`ACK` trafiłyby do przypadkowego Fabric Edge. Użycie unikalnego `Loopback0` tego Edge (przez Option 82 Suboption 5 / Link Selection + Suboption 11 Server ID Override lub semantykę fabric relay agent) kieruje odpowiedź dokładnie do właściwego Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak SISF zapobiega przejęciu IP aktywnego użytkownika w LISP przez złośliwe urządzenie na innym porcie?',
          a: 'B1-B2: Sprawdza oryginalny port, zanim pozwoli nowemu portowi przejąć już aktywny adres IP. Szczegół poziomu Senior: gdy IP jest w stanie `REACHABLE` na `Gi1/0/12`, SISF kwestionuje niezweryfikowane żądanie z `Gi1/0/22`, wysyłając sondę do pierwotnego właściciela. Ponieważ wpisy z DHCP mają wyższy poziom zaufania niż niezapowiedziany ARP, sfałszowany ARP nie zastąpi prawowitego właściciela, dopóki ten odpowiada.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `reachable-lifetime` w polityce `device-tracking policy` na Catalyst 9000 jest subtelnym parametrem operacyjnym?',
          a: 'B1-B2: Kontroluje, jak długo przełącznik ufa cichemu urządzeniu, zanim sprawdzi, czy nadal jest aktywne. Szczegół poziomu Senior: zbyt krótkie `reachable-lifetime` w kampusie z tysiącami bezczynnych urządzeń IoT powoduje agresywne sondowanie ARP obciążające CPU przełącznika. Zbyt długie sprawia, że wyłączone lub przeniesione hosty zalegają jako nieaktualne wpisy w SISF i LISP aż do ponownego połączenia lub wygaśnięcia timera stale.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie onboardingu DHCP i cichego hosta do LISP',
        objectives: [
          'Zmapować 5-etapowy potok rejestracji od DHCP do LISP',
          'Porównać strategie naprawcze dla cichych hostów OT'
        ],
        steps: [
          'Prześledź nagłówki pakietów (`src/dst IP`, `giaddr`, `Option 82`) dla DHCP Discover z `FE-11` (`Loopback0 192.0.2.11`) do centralnego serwera DHCP `198.51.100.50`.',
          'Wymień trzy zalety i wady włączenia **L2 Flooding** względem zamiany cichych statycznych drukarek na **rezerwacje DHCP**.',
          'Opisz sekwencję dowodów z CLI potwierdzającą, że cichy host żyje lokalnie, ale brakuje go w control plane fabryki.'
        ]
      }
    }
  );

  // 5. sda5c4-lisp-host-mobility-roaming
  regTopic(
    'cisco',
    'sda5c4-lisp-host-mobility-roaming',
    {
      title: 'Мобільність хостів і роумінг у LISP: виявлення L2/L3-роумінгу, дереєстрація/сповіщення та застарілі кеші',
      designBrief:
        'Проаналізуйте, як SD-Access забезпечує безшовну мобільність зі збереженням IP між будівлями без VLAN-транків і тунелів-тромбонів, розбираючи точний процес дереєстрації LISP, сповіщення `away`/`roam`, бездротові хендофи та ризики застарілого map-cache.',
      overview:
        'Однією з головних переваг Cisco SD-Access є **безшовна мобільність хостів по всьому кампусу** зі збереженням IP-адреси та підмережі кінцевої точки — навіть між різними фізичними комутаторами доступу або точками доступу Wi-Fi у різних будівлях! Коли дротовий ноутбук відʼєднується від `FE-11` і підключається до `FE-12` (або Wi-Fi-клієнт переходить від `AP-1` на `FE-11` до `AP-2` на `FE-12`), **новий** Fabric Edge виявляє хост, реєструє нову привʼязку `EID → RLOC` у Control Plane та запускає **сповіщення про роумінг / дереєстрацію** щодо `FE-11`, щоб трафік переключився за частки секунди.',
      keyConcepts: [
        {
          term: 'Семантика L2 проти L3-роумінгу у фабриці',
          detail: 'У традиційному кампусі роумінг на інший комутатор/кросову вимагає розтягування VLAN-транка (ризик STP) або привʼязки CAPWAP-тунелю назад до зовнішнього WLC (hairpinning). У SD-Access та сама підмережа Anycast Gateway (`10.10.20.0/24`) існує на КОЖНОМУ Fabric Edge — тому **навіть роумінг між будівлями залишається L2/same-subnet роумінгом** в overlay і потребує лише перемикання покажчика `EID → RLOC` (`192.0.2.11 → 192.0.2.12`).'
        },
        {
          term: 'Потік: реєстрація нового Edge → дереєстрація/Map-Notify від CP',
          detail: 'Коли `10.10.20.15/32` зʼявляється на `FE-12`, `FE-12` надсилає **Map-Register** із новим RLOC (`192.0.2.12`) і `xTR-ID`. Map-Server бачить, що раніше EID належав `FE-11` (`192.0.2.11`), негайно оновлює авторитетний запис і надсилає **Map-Notify / SMR / Pub/Sub withdraw**, наказуючи `FE-11` видалити локальний запис і припинити локальне пересилання — усуваючи дублювання власності.'
        },
        {
          term: 'Мобільність Fabric Wireless (push від WLC до CP)',
          detail: 'У SD-Access Fabric Wireless контролер **Embedded/Catalyst 9800 WLC** спілкується напряму з Control Plane (MS/MR) через LISP, реєструючи `Client EID → AP Fabric Edge RLOC`. Під час переходу між AP контролер оновлює RLOC комутатора-власника клієнта одним оновленням control plane — що значно швидше за очікування ARP-кадрів клієнта!'
        },
        {
          term: 'Застарілий Map-Cache і ризик blackhole на старому RLOC',
          detail: 'Якщо віддалений комутатор (`FE-15`) під час переходу все ще кешує `10.10.20.15/32 → 192.0.2.11`, пакети короткий час приходять на `FE-11`. Без push-оновлень Pub/Sub або належного **очищення старого RLOC / SMR / bounce** комутатор `FE-11` або відкидає кадр (blackhole), або зациклює його, якщо локальний RIB/CEF ще не замінив локальну суміжність `/32` на новий віддалений RLOC `192.0.2.12`.'
        }
      ],
      architectureDetails: [
        'Таймінг спрацьовування дротового роумінгу: дротове переміщення завершується лише після (a) очищення link-down на `FE-11` (або отримання 802.1X/DHCP/ARP новим `FE-12`), (b) позначення `REACHABLE` у SISF на `FE-12`, (c) реєстрації `FE-12` на CP-01 і CP-02 та (d) оновлення CP віддалених/підписаних xTR. Якщо ноутбук переїжджає зі **статичним IP** і без GARP, крок (b) зупиняється, доки не піде трафік або ARP-зонд.',
        'Ризик split-brain із дубльованими записами: якщо `FE-12` успішно зареєструвався на CP-01, тоді як пакети до CP-02 губляться, CP-01 вказує на `FE-12`, а CP-02 досі на `FE-11` — що спричиняє 50% періодичних втрат пакетів після кожного роумінгу, доки CP-02 не отримає реєстрацію.',
        'Передумова та попередження про ризик: швидке флепування портів або шторми VM vMotion через транковані/extended nodes викликають інтенсивний churn LISP дереєстрацій/сповіщень. Завжди тримайте увімкненим **port security / storm control** і переконайтеся, що AP Fabric Wireless мають чисту underlay-досяжність і до WLC, і до вузлів Control Plane.',
        'Детермінований відкат: під час діагностики штормів роумінгу зафіксуйте історію `show lisp instance-id <iid> ipv4 server detail` та `show platform software fed switch active matm` до зміни таймерів SISF; ніколи не очищуйте весь LISP map-cache (`clear lisp`) на живому продакшен-ядрі в робочі години.'
      ],
      cliTitles: [
        'Control Plane — перевірка історії роумінгу та події зміни xTR-ID (Simulated)',
        'Старий Fabric Edge (FE-11) — підтвердження видалення застарілого запису та оновлення CEF (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Після роумінгу з `FE-11` (`192.0.2.11`) на `FE-12` (`192.0.2.12`) CP-01 показує виключно новий `xTR-ID`/RLOC (`192.0.2.12`), на `FE-11` хост відсутній у локальній базі, а map-cache/CEF на `FE-11` чисто вказують на `192.0.2.12`.',
      comparisonTable: {
        title: 'Порівняння мобільності кінцевих точок: традиційний кампус проти SD-Access LISP',
        headers: ['Сценарій мобільності', 'Традиційний кампус VLAN/WLC', 'Фабрика Cisco SD-Access'],
        rows: [
          ['Дротове переміщення між будівлями', 'Вимагає розтягнутого VLAN (STP) або нового IP', 'Той самий IP зберігається; RLOC `/32` перемикається у LISP'],
          ['Бездротовий роумінг між AP', 'Петля CAPWAP-тунелю до anchor WLC', 'WLC оновлює CP; прямий VXLAN Edge-to-Edge'],
          ['Механізм конвергенції', 'GARP + очищення CAM + мобільність WLC', 'Map-Register + дереєстрація Map-Notify + Pub/Sub/SMR'],
          ['Основний режим збою', 'STP TCN flood / CAM flap / вузьке місце тунелю', 'Застарілий віддалений map-cache або розщеплена реєстрація dual-CP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після відʼєднання дротової робочої станції й переходу на інший поверх вона надсилає вихідні пінги, але не отримує відповідей 30–60 секунд',
          causes: [
            'Старий Fabric Edge (`FE-11`) досі утримує точку в SISF/локальній базі, тоді як віддалені комутатори тримають застарілі записи map-cache.',
            'Дереєстраційний Map-Notify або SMR від Control Plane затримався/загубився на перевантаженому underlay.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id 4099 ipv4 database 10.10.20.15/32` на ОБОХ `FE-11` і `FE-12`.',
            'Переконайтеся, що `FE-11` звільнив запис, і перевірте `show lisp instance-id 4099 ipv4 map-cache` на віддаленому комутаторі-співрозмовнику щодо застарілого RLOC `192.0.2.11`.'
          ]
        },
        {
          symptom: 'Дзвінок VoIP/Teams втрачає пакети ~2 секунди при кожному бездротовому роумінгу AP у Fabric Wireless',
          causes: [
            'Затримка реєстрації LISP між WLC і CP або асиметрична досяжність CP під час переходу AP між різними Edge.',
            'MAC кінцевої точки переміщується швидше за синхронізацію двох CP при неправильному налаштуванні Pub/Sub або перевантаженні CPU.'
          ],
          resolution: [
            'Перевірте `show wireless client mac-address <mac> detail` на C9800 на предмет статусу `Fabric` handoff і стан сесії CP `Up` на WLC.',
            'Переконайтеся, що і C9800, і Fabric Edge з підключеними AP мають симетричні шляхи з низьким RTT до CP-01 і CP-02.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як старий Fabric Edge дізнається, що кінцева точка перемістилася на новий Fabric Edge в іншому кінці кампусу?',
          a: 'B1-B2: Control Plane сповіщає старий комутатор прибрати точку, коли її реєструє новий комутатор. Детальніше рівня Senior: коли `FE-12` надсилає Map-Register із новим RLOC (`192.0.2.12`) і `xTR-ID`, Map-Server фіксує зміну власника з `FE-11` (`192.0.2.11`). Він запускає дереєстрацію/Map-Notify до `FE-11` (видаляючи застарілий локальний запис EID/CEF) та оновлює віддалені ITR через Pub/Sub withdraw/update або класичний SMR.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи інкапсулює контролер Catalyst 9800 WLC пакети даних клієнта через CAPWAP у SD-Access Fabric Wireless?',
          a: 'B1-B2: Ні — у Fabric Wireless пакети даних ідуть напряму як VXLAN-GPO від AP до комутатора Fabric Edge, оминаючи WLC. Детальніше рівня Senior: трафік керування (`CAPWAP` control) і надалі завершується на Catalyst 9800 WLC, який реєструє EID клієнтів у SD-Access Control Plane від імені AP. Користувацькі дані повністю оминають WLC, усуваючи hairpinning і вузькі місця пропускної здатності центрального контролера.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо новий комутатор роумінгового клієнта успішно зареєструвався на CP-01, але втратив звʼязок із CP-02?',
          a: 'B1-B2: Половина комутаторів надсилає трафік у нове місце, а половина — у старе неактивне. Детальніше рівня Senior: оскільки стандартні вузли SD-Access CP зберігають незалежні бази, наповнені кожним xTR, CP-02 продовжує оголошувати застарілий RLOC `192.0.2.11`. Будь-який Edge, що запитує CP-02, відправляє зворотні пакети в blackhole, доки CP-02 не отримає оновлену реєстрацію або не завершить таймаут старого запису.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженери обережно ставляться до запуску `clear lisp` на живому продакшен-комутаторі Fabric Edge?',
          a: 'B1-B2: Команда стирає кешовані маршрути і провокує раптові повторні запити для всіх активних користувачів. Детальніше рівня Senior: очищення всього map-cache одночасно видаляє кешовані покажчики EID-to-RLOC, створюючи сплеск Map-Request до Control Plane, тимчасові втрати перших пакетів для активних потоків голосу/відео/SQL та потенційно знищуючи першопричину до збору криміналістичних даних.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит послідовності дротового та бездротового роумінгу',
        objectives: [
          'Простежити кожен пакет LISP під час роумінгу між двома Edge',
          'Визначити радіус ураження застарілого кешу за асиметрії двох CP'
        ],
        steps: [
          'Накресліть діаграму послідовності для переміщення `10.10.20.15` із `FE-11` на `FE-12` під час звʼязку з `198.51.100.10` через `Border-21`.',
          'Виділіть точне місце втрати пакетів, якщо `Border-21` має застарілий кеш із вказівкою на `FE-11`.',
          'Запропонуйте дві безпечні (непереривчасті) команди перевірки на `FE-11`, `FE-12` та `CP-01` для підтвердження чистої конвергенції після роумінгу.'
        ]
      }
    },
    {
      title: 'Mobilność hostów i roaming w LISP: wykrywanie roamingu L2/L3, wyrejestrowanie/powiadomienia i nieaktualne cache',
      designBrief:
        'Przeanalizuj, w jaki sposób SD-Access zapewnia płynną mobilność z zachowaniem IP między budynkami bez trunków VLAN i tuneli hairpin, rozkładając na czynniki pierwsze wyrejestrowanie LISP, powiadomienia `away`/`roam`, przełączenia Wi-Fi oraz zagrożenia ze strony nieaktualnego map-cache.',
      overview:
        'Jedną z głównych zalet Cisco SD-Access jest **płynna mobilność hostów w całym kampusie** przy zachowaniu adresu IP i podsieci endpointa — nawet między różnymi fizycznymi przełącznikami dostępowymi lub punktami dostępowymi Wi-Fi w osobnych budynkach! Gdy przewodowy laptop odłącza się od `FE-11` i wpina do `FE-12` (albo klient Wi-Fi przechodzi z `AP-1` na `FE-11` do `AP-2` na `FE-12`), **nowy** Fabric Edge wykrywa hosta, rejestruje nowe powiązanie `EID → RLOC` w Control Plane i uruchamia **powiadomienie o roamingu / wyrejestrowanie** wobec `FE-11`, aby ruch przełączył się w czasie poniżej sekundy.',
      keyConcepts: [
        {
          term: 'Semantyka roamingu L2 vs L3 w fabryce',
          detail: 'W tradycyjnym kampusie roaming do innego przełącznika/szafy wymaga rozciągania trunka VLAN (ryzyko STP) lub kotwiczenia tunelu CAPWAP do obcego WLC (hairpinning). W SD-Access ta sama podsieć Anycast Gateway (`10.10.20.0/24`) istnieje na KAŻDYM Fabric Edge — dlatego **nawet roaming między budynkami pozostaje roamingiem L2/w tej samej podsieci** w overlay, wymagając jedynie przestawienia wskaźnika `EID → RLOC` (`192.0.2.11 → 192.0.2.12`).'
        },
        {
          term: 'Przepływ: rejestracja nowego Edge → wyrejestrowanie/Map-Notify z CP',
          detail: 'Gdy `10.10.20.15/32` pojawi się na `FE-12`, `FE-12` wysyła **Map-Register** z nowym RLOC (`192.0.2.12`) i `xTR-ID`. Map-Server zauważa, że EID należał wcześniej do `FE-11` (`192.0.2.11`), natychmiast aktualizuje wpis autorytatywny i wysyła **Map-Notify / SMR / Pub/Sub withdraw**, polecając `FE-11` usunąć wpis lokalny i zaprzestać lokalnego przekazywania — eliminując podwójną własność.'
        },
        {
          term: 'Mobilność Fabric Wireless (push z WLC do CP)',
          detail: 'W SD-Access Fabric Wireless kontroler **Embedded/Catalyst 9800 WLC** komunikuje się bezpośrednio z Control Plane (MS/MR) przez LISP, rejestrując `Client EID → AP Fabric Edge RLOC`. Podczas roamingu między AP kontroler WLC aktualizuje RLOC właściwego Fabric Edge jednym komunikatem control plane — znacznie szybciej niż czekanie na ramki ARP klienta!'
        },
        {
          term: 'Nieaktualny map-cache i ryzyko blackhole na starym RLOC',
          detail: 'Jeśli zdalny przełącznik (`FE-15`) w trakcie przełączenia nadal buforuje `10.10.20.15/32 → 192.0.2.11`, pakiety chwilowo trafiają na `FE-11`. Bez aktualizacji push Pub/Sub lub poprawnego **czyszczenia starego RLOC / SMR / bounce** przełącznik `FE-11` odrzuci ramkę (blackhole) albo ją zapętli, jeśli jego lokalny RIB/CEF jeszcze nie podmienił lokalnego sąsiedztwa `/32` na nowy zdalny RLOC `192.0.2.12`.'
        }
      ],
      architectureDetails: [
        'Czasowanie roamingu przewodowego: przeniesienie przewodowe kończy się dopiero po (a) wyczyszczeniu link-down na `FE-11` (lub odebraniu 802.1X/DHCP/ARP na nowym `FE-12`), (b) oznaczeniu `REACHABLE` w SISF na `FE-12`, (c) rejestracji `FE-12` na CP-01 i CP-02 oraz (d) aktualizacji zdalnych/subskrybujących xTR przez CP. Jeśli laptop przenosi się ze **statycznym IP** bez GARP, krok (b) stoi aż do ruchu lub sondy ARP.',
        'Zagrożenie split-brain podwójnymi wpisami: jeśli `FE-12` zarejestruje się poprawnie na CP-01, a pakiety do CP-02 zginą, CP-01 wskazuje na `FE-12`, podczas gdy CP-02 nadal na `FE-11` — powodując 50% przerywanej utraty pakietów po każdym roamingu aż do aktualizacji CP-02.',
        'Warunek wstępny i ostrzeżenie o ryzyku: szybki flapping portów lub burze VM vMotion na trunkowanych/extended nodes wywołują duży churn wyrejestrowań i powiadomień LISP. Zawsze utrzymuj włączone **port security / storm control** i sprawdź, czy AP Fabric Wireless mają czystą osiągalność underlay zarówno do WLC, jak i do węzłów Control Plane.',
        'Deterministyczny rollback: diagnozując burze roamingu, zapisz historię `show lisp instance-id <iid> ipv4 server detail` oraz `show platform software fed switch active matm` przed zmianą timerów SISF; nigdy nie czyść całego map-cache LISP (`clear lisp`) na żywym rdzeniu produkcyjnym w godzinach pracy.'
      ],
      cliTitles: [
        'Control Plane — weryfikacja historii roamingu i zdarzenia zmiany xTR-ID (Simulated)',
        'Stary Fabric Edge (FE-11) — potwierdzenie usunięcia starego wpisu i aktualizacji CEF (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Po roamingu z `FE-11` (`192.0.2.11`) na `FE-12` (`192.0.2.12`) CP-01 pokazuje wyłącznie nowy `xTR-ID`/RLOC (`192.0.2.12`), `FE-11` nie ma hosta w lokalnej bazie, a map-cache/CEF na `FE-11` wskazują czysto na `192.0.2.12`.',
      comparisonTable: {
        title: 'Porównanie mobilności endpointów: tradycyjny kampus vs SD-Access LISP',
        headers: ['Scenariusz mobilności', 'Tradycyjny kampus VLAN/WLC', 'Fabryka Cisco SD-Access'],
        rows: [
          ['Przewodowe przeniesienie między budynkami', 'Wymaga rozciągniętego VLAN (STP) lub nowego IP', 'To samo IP zachowane; RLOC `/32` zmienia się w LISP'],
          ['Bezprzewodowy roaming między AP', 'Tunel CAPWAP hairpin do anchor WLC', 'WLC aktualizuje CP; bezpośredni VXLAN Edge-to-Edge'],
          ['Mechanizm konwergencji', 'GARP + czyszczenie CAM + mobilność WLC', 'Map-Register + wyrejestrowanie Map-Notify + Pub/Sub/SMR'],
          ['Główny tryb awarii', 'STP TCN flood / CAM flap / wąskie gardło tunelu', 'Nieaktualny zdalny map-cache lub rozjechana rejestracja dual-CP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po przepięciu stacji przewodowej na inne piętro wysyła ona pingi wychodzące, lecz przez 30–60 sekund nie dostaje odpowiedzi',
          causes: [
            'Stary Fabric Edge (`FE-11`) nadal trzyma endpoint w SISF/lokalnej bazie, podczas gdy zdalne przełączniki trzymają nieaktualne wpisy map-cache.',
            'Wyrejestrowujący Map-Notify lub SMR z Control Plane został opóźniony/odrzucony w przeciążonym underlay.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id 4099 ipv4 database 10.10.20.15/32` na OBU `FE-11` i `FE-12`.',
            'Potwierdź zwolnienie wpisu na `FE-11` i sprawdź `show lisp instance-id 4099 ipv4 map-cache` na zdalnym przełączniku rozmówcy pod kątem starego RLOC `192.0.2.11`.'
          ]
        },
        {
          symptom: 'Połączenie VoIP/Teams traci pakiety przez ~2 sekundy przy każdym roamingu AP w Fabric Wireless',
          causes: [
            'Opóźnienie rejestracji LISP WLC-do-CP lub asymetryczna osiągalność CP podczas przełączenia AP między przełącznikami Edge.',
            'MAC endpointa przenosi się szybciej niż synchronizacja obu CP przy błędnej konfiguracji Pub/Sub lub dławieniu CPU.'
          ],
          resolution: [
            'Sprawdź `show wireless client mac-address <mac> detail` na C9800 pod kątem statusu `Fabric` handoff i stanu sesji CP `Up` na WLC.',
            'Zweryfikuj, czy zarówno C9800, jak i Fabric Edge z podłączonymi AP mają symetryczne ścieżki o niskim RTT do CP-01 i CP-02.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Skąd stary Fabric Edge wie, że endpoint przeniósł się na nowy Fabric Edge w innym budynku kampusu?',
          a: 'B1-B2: Control Plane powiadamia stary przełącznik o usunięciu endpointa, gdy nowy przełącznik go zarejestruje. Szczegół poziomu Senior: gdy `FE-12` wyśle Map-Register z nowym RLOC (`192.0.2.12`) i `xTR-ID`, Map-Server wykrywa zmianę właściciela z `FE-11` (`192.0.2.11`). Wysyła wyrejestrowanie/Map-Notify do `FE-11` (usuwając stary lokalny wpis EID/CEF) i aktualizuje zdalne ITR przez Pub/Sub withdraw/update albo klasyczny SMR.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy w SD-Access Fabric Wireless kontroler Catalyst 9800 WLC enkapsuluje pakiety danych klientów w CAPWAP?',
          a: 'B1-B2: Nie — w Fabric Wireless pakiety danych biegną bezpośrednio jako VXLAN-GPO z AP do przełącznika Fabric Edge, omijając WLC. Szczegół poziomu Senior: ruch sterujący (`CAPWAP` control) nadal kończy się na Catalyst 9800 WLC, który rejestruje EID klientów w SD-Access Control Plane w imieniu AP. Dane użytkowników całkowicie omijają WLC, eliminując hairpinning i wąskie gardła wydajności centralnego kontrolera.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli nowy przełącznik klienta w roamingu zarejestruje się poprawnie na CP-01, ale straci łączność z CP-02?',
          a: 'B1-B2: Połowa przełączników wysyła ruch do nowej lokalizacji, a połowa do starej nieaktywnej. Szczegół poziomu Senior: ponieważ standardowe węzły SD-Access CP przechowują niezależne bazy wypełniane przez każdy xTR, CP-02 dalej ogłasza nieaktualny RLOC `192.0.2.11`. Dowolny Edge pytający CP-02 kieruje ruch powrotny w blackhole, dopóki CP-02 nie dostanie aktualnej rejestracji lub nie wygaśnie stary wpis.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowie obawiają się uruchamiania `clear lisp` na żywym produkcyjnym przełączniku Fabric Edge?',
          a: 'B1-B2: Kasuje buforowane trasy i wymusza nagłe ponowne wyszukiwania dla wszystkich aktywnych użytkowników. Szczegół poziomu Senior: wyczyszczenie całego map-cache usuwa jednocześnie zapisane wskaźniki EID-to-RLOC, generując falę Map-Request do Control Plane, chwilową utratę pierwszych pakietów dla aktywnych połączeń głosowych/wideo/SQL oraz potencjalnie zacierając przyczynę źródłową przed zebraniem dowodów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt sekwencji roamingu przewodowego i bezprzewodowego',
        objectives: [
          'Prześledzić każdy pakiet LISP podczas roamingu między Edge',
          'Określić zasięg awarii nieaktualnego cache przy asymetrii dual-CP'
        ],
        steps: [
          'Narysuj diagram sekwencji dla `10.10.20.15` przenoszącego się z `FE-11` na `FE-12` podczas komunikacji z `198.51.100.10` przez `Border-21`.',
          'Wskaż dokładny punkt utraty pakietów, jeśli `Border-21` posiada nieaktualny cache wskazujący na `FE-11`.',
          'Zaproponuj dwie nieinwazyjne komendy weryfikacyjne na `FE-11`, `FE-12` i `CP-01`, potwierdzające czystą konwergencję po roamingu.'
        ]
      }
    }
  );
  // 6. sda5c4-lisp-anycast-gateway
  regTopic(
    'cisco',
    'sda5c4-lisp-anycast-gateway',
    {
      title: 'Anycast Gateway L2/L3-пересилання та механіка розподіленого шлюзу за замовчуванням у SD-Access',
      designBrief:
        'Опануйте те, як кожен Fabric Edge одночасно обслуговує ідентичний IP шлюзу Layer 3 та віртуальний MAC (Anycast Gateway) без протоколів HSRP/VRRP — забезпечуючи оптимальну маршрутизацію першого хопа, відсутність hairpinning east-west та детерміновані рішення пересилання L2 проти L3.',
      overview:
        'Традиційні кампусні проєкти розміщували шлюзи за замовчуванням на парі комутаторів distribution/core із **HSRP/VRRP** — змушуючи навіть сусідні комутатори доступу гнати міжпідмережевий трафік вгору до активного шасі FHRP. У Cisco SD-Access **кожен комутатор Fabric Edge створює ідентичну IP-адресу SVI та спільний віртуальний Anycast MAC** (наприклад, `10.10.20.1/24` із MAC `0000.0c9f.fxxx` або призначеним Catalyst Center `0000.0c07.acxx`/користувацьким Anycast MAC) усередині орендарського VRF! Немає **жодного обміну hello FHRP** і жодного вузького місця active/standby: найперший хоп кожного хоста маршрутизується безпосередньо в апаратурі його власного комутатора доступу.',
      keyConcepts: [
        {
          term: 'Спільний Anycast IP + спільний Anycast MAC (нуль FHRP)',
          detail: 'Кожен Fabric Edge, налаштований для підмережі `10.10.20.0/24`, поділяє ідентичний SVI IP (`10.10.20.1`) та ідентичний віртуальний MAC (`mac-address 0000.0c9f.f001` — налаштовується автоматично Catalyst Center; перевіряйте точний MAC через `show interface VlanX`). Коли хост переміщується з `FE-11` на `FE-12`, його запис ARP для `10.10.20.1` **залишається на 100% дійсним негайно** без повторного ARP!'
        },
        {
          term: 'Розподілена маршрутизація першого хопа (Intra-Edge проти Inter-Edge)',
          detail: 'Коли Host A (`10.10.20.15`) надсилає трафік до Host B (`10.10.30.20` в іншій підмережі того самого VN): (1) Host A виконує ARP локально для `10.10.20.1` — `FE-11` відповідає локально; (2) `FE-11` виконує L3-пошук у `CORP_VN` (L3 IID `4099`) прямо на межі доступу; (3) якщо Host B на тому самому `FE-11`, кадр комутується напряму без фабричної інкапсуляції; (4) якщо Host B на `FE-12`, `FE-11` миттєво маршрутизує в VXLAN-GPO напряму до `FE-12` (TTL зменшується один раз!).'
        },
        {
          term: 'L2-комутація всередині підмережі проти L3-маршрутизації між підмережами',
          detail: 'Кадри в одній підмережі (`10.10.20.15 → 10.10.20.16`) ніколи не використовують MAC шлюзу; `FE-11` перевіряє таблицю MAC у **L2 IID**. Якщо Host C на `FE-12`, `FE-11` інкапсулює початковий Ethernet-кадр L2 (зберігаючи TTL і SMAC/DMAC) у VXLAN-GPO за **L2 VNI**. Кадри до іншої підмережі потрапляють на Anycast Gateway MAC, запускаючи **L3-маршрутизацію** за **L3 VNI** (`4099`) та переписуючи внутрішні SMAC/DMAC на SVI/хост MAC вихідного комутатора.'
        },
        {
          term: 'Придушення ICMP Redirect і чому не виникають петлі FHRP',
          detail: 'Оскільки той самий IP/MAC існує на кожному Edge, SD-Access придушує заплутані `ICMP Redirects` та ізолює Anycast SVI кожного Edge суворо для його **локально підключених хостів**. Комутатори Fabric Edge ніколи не оголошують `/24` Anycast SVI як неінкапсульований маршрут underlay; лише привʼязки LISP `dynamic-eid` оголошують хости в overlay.'
        }
      ],
      architectureDetails: [
        'Узгодженість Dual-Stack Anycast (IPv4 + IPv6): dual-stack SVI поділяють IPv4 Anycast IP (`10.10.20.1/24`), глобальний IPv6 Anycast IP (`2001:db8:20::1/64`) та link-local Anycast IPv6 адресу (`fe80::...`). Збереження однакових link-local адрес на всіх Edge запобігає перемиканню маршрутизатора за замовчуванням RA під час роумінгу.',
        'Без hairpinning через ядро для east-west трафіку: трафік між двома користувачами у `CORP_VN` на `FE-11` і `FE-12` іде напряму через underlay за ECMP між `192.0.2.11` і `192.0.2.12` — жодного разу не торкаючись Control Plane, Border чи активного HSRP-шасі ядра.',
        'Передумова та попередження про ризик: кожен Fabric Edge, що обслуговує певну підмережу, МАЄ використовувати **абсолютно однаковий** Anycast Gateway MAC і маску підмережі! Навіть один комутатор із невідповідним MAC або маскою `/25` замість `/24` ламає безперервність ARP при роумінгу і створює важкодіагностовні односпрямовані blackhole.',
        'Детермінований відкат: ніколи не змінюйте вручну призначені Catalyst Center MAC-адреси SVI. Зафіксуйте `show interface Vlan<x> | include address|Internet` на уражених Edge перед діагностикою; відновіть через push Catalyst Center Host Onboarding у разі виявлення дрейфу.'
      ],
      cliTitles: [
        'Fabric Edge — огляд розподіленого SVI Anycast Gateway (Simulated)',
        'Перевірка ідентичності MAC і локального розвʼязання ARP між Edge (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Обидва `FE-11` і `FE-12` відображають ідентичний `Vlan1021` IP (`10.10.20.1/24`) та MAC (`0000.0c9f.f451`) суворо всередині `vrf CORP_VN` з увімкненими `no ip redirects` і `lisp mobility` — жодних сусідів HSRP/VRRP немає.',
      comparisonTable: {
        title: 'Моделі шлюзу першого хопа: HSRP/VRRP проти SD-Access Anycast Gateway',
        headers: ['Атрибут', 'HSRP / VRRP (класичний кампус)', 'SD-Access Anycast Gateway'],
        rows: [
          ['Розташування шлюзу', 'Лише 2 шасі distribution/core', 'Кожен комутатор Fabric Edge одночасно'],
          ['Накладні витрати керування', 'Періодичні multicast hello-таймери', 'Нуль hello FHRP (завжди активний локально)'],
          ['Неоптимальний hairpin', 'Асиметрія Active/Standby + захід у ядро', 'Нуль — маршрутизація на вхідному комутаторі доступу'],
          ['Вплив роумінгу на ARP', 'Працює лише через розтягнутий L2-транк', 'Той самий IP+MAC всюди — нуль повторного ARP'],
          ['Радіус відмови', 'Перезавантаження активного шасі FHRP = короткий збій', 'Ізольовано одним Edge, що втратив живлення']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост плавно переходить на `FE-12` і пінгує сусідів у тій самій підмережі, але на хвилини втрачає звʼязок зі шлюзом до виконання `arp -d`',
          causes: [
            '`FE-12` має невідповідний `mac-address` Anycast Gateway на `Vlan1021` порівняно з `FE-11`.',
            'Хост закешував старий MAC із `FE-11`, надсилаючи L3-кадри на MAC, який `FE-12` не розпізнає як власний інтерфейс маршрутизатора.'
          ],
          resolution: [
            'Виконайте `show interfaces Vlan1021 | include Hardware` на обох комутаторах і порівняйте MAC-адреси посимвольно.',
            'Повторно виконайте провіжинінг `FE-12` із Catalyst Center для відновлення канонічного Anycast Gateway MAC.'
          ]
        },
        {
          symptom: 'Локальний Fabric Edge відкидає вихідний пінг від кінцевої точки до її власного IP шлюзу `10.10.20.1`',
          causes: [
            '`Vlan1021` перебуває в `administratively down` або відсутня привʼязка `vrf forwarding CORP_VN`.',
            'Control-plane policing (CoPP) або SGACL/DACL на порту блокує ICMP до SVI шлюзу.'
          ],
          resolution: [
            'Перевірте `show ip interface brief Vlan1021` та належність до `show vrf CORP_VN`.',
            'Перевірте сесію автентифікації порту (`show authentication sessions interface Gi1/0/x details`) на предмет блокуючих записів dACL/SGACL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco SD-Access НЕ запускає HSRP або VRRP на своїх SVI Anycast Gateway?',
          a: 'B1-B2: Кожен комутатор Fabric Edge діє як активний шлюз за замовчуванням одночасно з тим самим IP та MAC, тому протокол перемикання на резерв не потрібен. Детальніше рівня Senior: HSRP/VRRP потрібен для вибору одного активного маршрутизатора на підмережу у спільному L2 broadcast-домені. У SD-Access кожен Edge відповідає на ARP локально для своїх портів і миттєво маршрутизує в L3 overlay — прибираючи hello-трафік FHRP, вузькі місця active/standby та розтягнуті L2-домени відмов.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з Ethernet Destination MAC та IP TTL, коли Host A на FE-11 звертається до Host B на FE-12 у (a) тій самій підмережі проти (b) іншої підмережі?',
          a: 'B1-B2: У тій самій підмережі MAC і TTL зберігаються; в іншій підмережі MAC переписується на шлюз, а TTL зменшується на 1. Детальніше рівня Senior: трафік у тій самій підмережі використовує **L2 VNI** (`8192`) і зберігає внутрішній Ethernet-кадр (`DMAC = Host B`, `TTL` без змін). Міжпідмережевий трафік влучає в Anycast Gateway MAC на `FE-11`, зменшує `TTL` на 1, переходить на **L3 VNI** (`4099`) і прибуває на `FE-12` для фінального локального переписування MAC на Host B.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `no ip redirects` має бути завжди налаштований на SVI Anycast Gateway у SD-Access?',
          a: 'B1-B2: Щоб зупинити надсилання клієнтам заплутаних повідомлень ICMP Redirect із вказівкою на інші шлюзи. Детальніше рівня Senior: оскільки `FE-11` маршрутизує пакети в тунель overlay, логічно відображений назад у ту саму підмережу/VRF або до іншого Edge, IOS XE інакше надсилав би ICMP Redirect — потенційно змушуючи кінцеві точки оминати політики/SGT або вказуючи на недосяжні next hop.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Anycast Gateway забезпечує безшовний dual-stack IPv6-роумінг?',
          a: 'B1-B2: Кожен Edge-комутатор поділяє ту саму IPv6-адресу шлюзу та link-local адресу, тому пристрої не чекають нових Router Advertisements. Детальніше рівня Senior: якби Edge-комутатори оголошували унікальні EUI-64 `fe80::` link-local адреси, клієнти під час переходу втрачали б шлюз за замовчуванням до наступного циклу RA. Спільна link-local IPv6 адреса + MAC робить роумінг прозорим на IPv6 L3.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розбір пересилання Anycast Gateway (Same-Edge, Inter-Edge L2, Inter-Edge L3)',
        objectives: [
          'Розрізнити поведінку заголовків L2 VNI проти L3 VNI',
          'Виявляти дрейф Anycast MAC між двома Fabric Edge'
        ],
        steps: [
          'Простежте SMAC, DMAC, TTL і VXLAN VNI для `10.10.20.15 → 10.10.20.16` (та сама підмережа, інший Edge) проти `10.10.20.15 → 10.10.30.20` (інша підмережа, інший Edge).',
          'Поясніть, чому `show ip route 10.10.20.0` у глобальній таблиці маршрутизації має повертати `% Network not in table`.',
          'Складіть 5-рядковий чек-лист аудиту узгодженості Anycast перед додаванням нового комутатора Fabric Edge.'
        ]
      }
    },
    {
      title: 'Przekazywanie L2/L3 Anycast Gateway i mechanika rozproszonej bramy domyślnej w SD-Access',
      designBrief:
        'Opanuj sposób, w jaki każdy Fabric Edge jednocześnie udostępnia identyczne IP bramy warstwy 3 i wirtualny MAC (Anycast Gateway) bez protokołów HSRP/VRRP — uzyskując optymalny routing pierwszego skoku, brak hairpinningu east-west i deterministyczne decyzje przekazywania L2 vs L3.',
      overview:
        'Tradycyjne projekty kampusowe umieszczały bramy domyślne na parze przełączników distribution/core z **HSRP/VRRP** — zmuszając nawet sąsiednie przełączniki dostępowe do przesyłania ruchu międzypodsieciowego w górę do aktywnego chassis FHRP. W Cisco SD-Access **każdy przełącznik Fabric Edge tworzy dokładnie ten sam adres IP SVI i współdzielony wirtualny Anycast MAC** (np. `10.10.20.1/24` z MAC `0000.0c9f.fxxx` lub przypisanym przez Catalyst Center `0000.0c07.acxx`/niestandardowym Anycast MAC) wewnątrz VRF najemcy! Nie ma **wymiany hello FHRP** ani wąskiego gardła active/standby: pierwszy skok każdego hosta jest routowany sprzętowo bezpośrednio na jego własnym przełączniku dostępowym.',
      keyConcepts: [
        {
          term: 'Współdzielone Anycast IP + współdzielony Anycast MAC (zero FHRP)',
          detail: 'Każdy Fabric Edge obsługujący podsieć `10.10.20.0/24` współdzieli identyczne IP SVI (`10.10.20.1`) oraz identyczny wirtualny MAC (`mac-address 0000.0c9f.f001` — konfigurowane automatycznie przez Catalyst Center; dokładny MAC sprawdź przez `show interface VlanX`). Gdy host przechodzi z `FE-11` na `FE-12`, jego wpis ARP dla `10.10.20.1` **pozostaje natychmiast w 100% ważny** bez ponownego ARP!'
        },
        {
          term: 'Rozproszony routing pierwszego skoku (Intra-Edge vs Inter-Edge)',
          detail: 'Gdy Host A (`10.10.20.15`) wysyła ruch do Host B (`10.10.30.20` w innej podsieci tego samego VN): (1) Host A wykonuje lokalny ARP dla `10.10.20.1` — `FE-11` odpowiada lokalnie; (2) `FE-11` wykonuje wyszukiwanie L3 w `CORP_VN` (L3 IID `4099`) już na brzegu dostępowym; (3) jeśli Host B jest na tym samym `FE-11`, przełącza bezpośrednio bez enkapsulacji fabryki; (4) jeśli Host B jest na `FE-12`, `FE-11` natychmiast routuje w VXLAN-GPO prosto do `FE-12` (TTL zmniejszone raz!).'
        },
        {
          term: 'Mostkowanie L2 w podsieci vs routing L3 między podsieciami',
          detail: 'Ramki w tej samej podsieci (`10.10.20.15 → 10.10.20.16`) nigdy nie używają MAC bramy; `FE-11` sprawdza tablicę MAC w **L2 IID**. Jeśli Host C jest na `FE-12`, `FE-11` enkapsuluje oryginalną ramkę Ethernet L2 (zachowując TTL i SMAC/DMAC) w VXLAN-GPO z użyciem **L2 VNI**. Ramki do innej podsieci trafiają w Anycast Gateway MAC, wywołując **routing L3** po **L3 VNI** (`4099`) i przepisanie wewnętrznych SMAC/DMAC na MAC SVI/hosta przełącznika wyjściowego.'
        },
        {
          term: 'Tłumienie ICMP Redirect i brak pętli FHRP',
          detail: 'Ponieważ identyczne IP/MAC istnieje na każdym Edge, SD-Access tłumi mylące komunikaty `ICMP Redirects` i ogranicza Anycast SVI każdego Edge ściśle do jego **lokalnie podłączonych hostów**. Przełączniki Fabric Edge nigdy nie ogłaszają `/24` Anycast SVI jako nieenkapsulowanej trasy w underlay; wyłącznie wpisy LISP `dynamic-eid` ogłaszają hosty w overlay.'
        }
      ],
      architectureDetails: [
        'Spójność Dual-Stack Anycast (IPv4 + IPv6): SVI dual-stack współdzielą adres IPv4 Anycast (`10.10.20.1/24`), globalny IPv6 Anycast (`2001:db8:20::1/64`) oraz link-local IPv6 Anycast (`fe80::...`). Identyczne adresy link-local na wszystkich Edge zapobiegają zmianie domyślnego routera RA podczas roamingu.',
        'Brak hairpinningu przez rdzeń dla ruchu east-west: ruch między dwoma użytkownikami `CORP_VN` na `FE-11` i `FE-12` płynie prosto przez underlay z ECMP między `192.0.2.11` a `192.0.2.12` — nigdy nie dotyka Control Plane, Bordera ani aktywnego chassis HSRP w rdzeniu.',
        'Warunek wstępny i ostrzeżenie o ryzyku: każdy Fabric Edge obsługujący daną podsieć MUSI używać **identycznego** MAC Anycast Gateway i maski podsieci! Nawet jeden przełącznik z niezgodnym MAC lub maską `/25` zamiast `/24` psuje ciągłość ARP przy roamingu i tworzy trudne do wykrycia jednokierunkowe blackhole.',
        'Deterministyczny rollback: nigdy nie modyfikuj ręcznie adresów MAC SVI przypisanych przez Catalyst Center. Zapisz `show interface Vlan<x> | include address|Internet` na dotkniętych Edge przed diagnozą; przywróć przez push Catalyst Center Host Onboarding przy wykryciu rozbieżności.'
      ],
      cliTitles: [
        'Fabric Edge — inspekcja rozproszonego SVI Anycast Gateway (Simulated)',
        'Weryfikacja identycznego MAC i lokalnego rozwiązywania ARP na Edge (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Zarówno `FE-11`, jak i `FE-12` prezentują identyczne `Vlan1021` IP (`10.10.20.1/24`) i MAC (`0000.0c9f.f451`) wyłącznie w `vrf CORP_VN` z aktywnymi `no ip redirects` i `lisp mobility` — nie istnieją sąsiedzi HSRP/VRRP.',
      comparisonTable: {
        title: 'Modele bramy pierwszego skoku: HSRP/VRRP vs SD-Access Anycast Gateway',
        headers: ['Atrybut', 'HSRP / VRRP (klasyczny kampus)', 'SD-Access Anycast Gateway'],
        rows: [
          ['Lokalizacja bramy', 'Tylko 2 chassis distribution/core', 'Każdy przełącznik Fabric Edge jednocześnie'],
          ['Narzut sterowania', 'Okresowe multicastowe timery hello', 'Zero hello FHRP (zawsze lokalnie aktywne)'],
          ['Suboptymalny hairpin', 'Asymetria Active/Standby + skok przez rdzeń', 'Zero — routing na wejściowym przełączniku dostępowym'],
          ['Wpływ roamingu na ARP', 'Działa tylko po rozciągniętym trunku L2', 'Te same IP+MAC wszędzie — zero ponownego ARP'],
          ['Promień awarii', 'Restart aktywnego chassis FHRP = krótka przerwa', 'Ograniczony do pojedynczego Edge po utracie zasilania']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host płynnie przechodzi na `FE-12` i pinguje sąsiadów w tej samej podsieci, lecz na minuty traci bramę domyślną aż do uruchomienia `arp -d`',
          causes: [
            '`FE-12` ma niezgodny `mac-address` Anycast Gateway na `Vlan1021` względem `FE-11`.',
            'Host zbuforował stary MAC z `FE-11`, wysyłając ramki L3 na MAC nierozpoznawany przez `FE-12` jako własny interfejs routera.'
          ],
          resolution: [
            'Uruchom `show interfaces Vlan1021 | include Hardware` na obu przełącznikach i porównaj adresy MAC znak po znaku.',
            'Ponownie wykonaj provisioning `FE-12` z Catalyst Center, aby przywrócić kanoniczny Anycast Gateway MAC.'
          ]
        },
        {
          symptom: 'Lokalny Fabric Edge odrzuca ping wychodzący z endpointa do własnego IP bramy `10.10.20.1`',
          causes: [
            '`Vlan1021` jest `administratively down` albo brakuje powiązania `vrf forwarding CORP_VN`.',
            'Control-plane policing (CoPP) lub SGACL/DACL na porcie blokuje ICMP do SVI bramy.'
          ],
          resolution: [
            'Sprawdź `show ip interface brief Vlan1021` i przynależność do `show vrf CORP_VN`.',
            'Zweryfikuj sesję uwierzytelniania portu (`show authentication sessions interface Gi1/0/x details`) pod kątem blokujących wpisów dACL/SGACL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco SD-Access NIE uruchamia HSRP ani VRRP na swoich SVI Anycast Gateway?',
          a: 'B1-B2: Każdy przełącznik Fabric Edge działa jednocześnie jako aktywna brama domyślna z tym samym IP i MAC, więc protokół przełączania standby nie jest potrzebny. Szczegół poziomu Senior: HSRP/VRRP służy do wyboru jednego aktywnego routera dla podsieci w domenie L2. W SD-Access każdy Edge odpowiada na ARP lokalnie dla swoich portów i od razu routuje do L3 overlay — usuwając ruch hello FHRP, wąskie gardła active/standby oraz rozciągnięte domeny awarii L2.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z Ethernet Destination MAC i IP TTL, gdy Host A na FE-11 komunikuje się z Host B na FE-12 w (a) tej samej podsieci vs (b) innej podsieci?',
          a: 'B1-B2: W tej samej podsieci MAC i TTL pozostają bez zmian; w innej podsieci MAC zmienia się na bramę, a TTL spada o 1. Szczegół poziomu Senior: ruch w tej samej podsieci używa **L2 VNI** (`8192`) i zachowuje wewnętrzną ramkę Ethernet (`DMAC = Host B`, `TTL` bez zmian). Ruch międzypodsieciowy trafia w Anycast Gateway MAC na `FE-11`, zmniejsza `TTL` o 1, przełącza na **L3 VNI** (`4099`) i dociera na `FE-12` w celu lokalnego przepisania MAC na Host B.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `no ip redirects` musi być zawsze skonfigurowane na SVI Anycast Gateway w SD-Access?',
          a: 'B1-B2: Aby przełącznik nie wprowadzał klientów w błąd komunikatami ICMP Redirect wskazującymi inne bramy. Szczegół poziomu Senior: ponieważ `FE-11` routuje pakiety w tunel overlay logicznie powiązany z tą samą podsiecią/VRF lub do innego Edge, IOS XE wysyłałby ICMP Redirect — potencjalnie skłaniając endpointy do obejścia polityk/SGT lub kierując ruch do nieosiągalnych next hopów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak Anycast Gateway obsługuje płynny roaming dual-stack IPv6?',
          a: 'B1-B2: Każdy przełącznik Edge współdzieli ten sam adres bramy IPv6 i adres link-local, więc urządzenia nie czekają na nowe Router Advertisements. Szczegół poziomu Senior: gdyby przełączniki Edge ogłaszały unikalne adresy EUI-64 `fe80::`, klienci przechodzący między przełącznikami traciliby domyślny router do kolejnego cyklu RA. Wspólny adres link-local IPv6 + MAC czyni roaming przezroczystym w IPv6 L3.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza przekazywania Anycast Gateway (Same-Edge, Inter-Edge L2, Inter-Edge L3)',
        objectives: [
          'Rozróżnić zachowanie nagłówków L2 VNI vs L3 VNI',
          'Wykryć rozbieżność Anycast MAC na dwóch Fabric Edge'
        ],
        steps: [
          'Prześledź SMAC, DMAC, TTL i VXLAN VNI dla `10.10.20.15 → 10.10.20.16` (ta sama podsieć, inny Edge) względem `10.10.20.15 → 10.10.30.20` (inna podsieć, inny Edge).',
          'Wyjaśnij, dlaczego `show ip route 10.10.20.0` w globalnej tablicy routingu powinno zwrócić `% Network not in table`.',
          'Przygotuj 5-punktową checklistę audytu spójności Anycast przed dodaniem nowego przełącznika Fabric Edge.'
        ]
      }
    }
  );

  // 7. sda5c4-lisp-extranet-policy-leaking
  regTopic(
    'cisco',
    'sda5c4-lisp-extranet-policy-leaking',
    {
      title: 'Політика LISP Extranet та витік маршрутів: компроміси Extranet проти Fusion Firewall / VRF-Lite',
      designBrief:
        'Проєктуйте між-VN (inter-VRF) взаємодію всередині SD-Access із хірургічною точністю — оцінюючи, коли впроваджувати нативний витік LISP Extranet Policy на рівні Control Plane, а коли пропускати трафік через зовнішній Fusion Firewall або маршрутизатор VRF-Lite.',
      overview:
        'За замовчуванням Virtual Networks (`CORP_VN`, `GUEST_VN`, `OT_VN`) є **100% ізольованими L3-островами** у SD-Access. Проте реальним підприємствам завжди потрібні спільні сервіси — DNS, DHCP, Active Directory, ISE або jump-сервери — доступні з кількох VN! SD-Access пропонує два принципово різні механізми: **(1) Нативна політика LISP Extranet (Control-Plane Leaking)**, коли Map-Server передає привʼязки EID-to-RLOC напряму між IID (забезпечуючи пряме пересилання VXLAN Edge-to-Edge із контролем SGT/SGACL), та **(2) Зовнішній Fusion Firewall / VRF-Lite Hairpin**, коли трафік виходить із вузла Border на окремих per-VN VLAN/VRF handoff для stateful інспекції L4–L7 і витоку маршрутів поза фабрикою.',
      keyConcepts: [
        {
          term: 'LISP Extranet Policy (Provider VN → Subscriber VNs)',
          detail: 'У Catalyst Center **Extranet Policy** (раніше Virtual Network Extranet) один VN виступає **Provider** (наприклад, `SHARED_VN` із `10.10.99.0/24` DNS/ISE), а один чи кілька VN — **Subscribers** (`CORP_VN`, `IOT_VN`). CP передає префікс Provider у IID Subscriber з `Encap-IID = Provider IID` — тому пакети йдуть **напряму** Edge-to-Edge усередині VXLAN-GPO, ніколи не потрапляючи на вузол Border!'
        },
        {
          term: 'Реальність контролю безпеки (SGACL проти Stateful NGFW)',
          detail: 'LISP Extranet дає **нуль stateful-інспекції L4–L7, IPS, URL-фільтрації чи NAT**. Його єдиним inline-захистом є **stateless TrustSec SGACL** (порти IP/TCP/UDP + теги SGT). Щоразу, коли комплаєнс (PCI, OT/IT Purdue, Guest-to-DMZ) вимагає відстеження стану TCP, видимості застосунків або IDS/IPS, трафік **повинен** проходити через зовнішній **Fusion Firewall**!'
        },
        {
          term: 'Симетричне пересилання `Encap-IID`',
          detail: 'Під час витоку між IID протокол LISP повертає **цільовий `Encap-IID`** призначення всередині Map-Reply (`CORP_VN` IID `4099` запитує `10.10.99.10` й отримує `Encap-IID 4105`, що вказує на Edge сервера). Вхідний Edge інкапсулює напряму з VNI `4105` і **незміненим вихідним SGT**, дозволяючи вихідному Edge застосувати клітинку SGACL `(Source SGT → Dest SGT)`.'
        },
        {
          term: 'Обмеження перекриття IP та масштабування',
          detail: 'LISP Extranet суворо забороняє перекривні префікси між Provider і Subscriber VN! Також витік величезних таблиць у десятки VN експоненційно множить памʼять Control Plane та записи map-cache на edge (`N_prefixes × N_VNs`).'
        }
      ],
      architectureDetails: [
        'Коли надавати перевагу нативному LISP Extranet: (a) внутрішньофабричні спільні сервіси з наднизькою затримкою (локальний NTP, друк, DNS/AD у `SHARED_VN`); (b) уникнення вузьких місць пропускної здатності Fusion Firewall для довірених внутрішніх потоків east-west; (c) stateless політика SGT/SGACL задовольняє вимоги безпеки.',
        'Коли надавати перевагу Fusion Firewall / VRF-Lite: (a) регульовані зони (`OT_VN ↔ CORP_VN`, `GUEST_VN ↔ Internet/DMZ`, `PCI_VN`); (b) обовʼязкові stateful-інспекція, DPI, розшифрування TLS, NAT або журнали сесій аудиту; (c) перекривні підмережі вимагають NAT на межі.',
        'Передумова та попередження про ризик: увімкнення LISP Extranet між `GUEST_VN` і `CORP_VN` повністю обходить периметровий міжмережевий екран! Переконайтеся, що діє і перевірена **матриця SGACL із явною забороною за замовчуванням** ДО публікації будь-якої політики extranet у Catalyst Center.',
        'Детермінований відкат: збережіть знімок `show lisp instance-id <iid> ipv4 map-cache` і активні лічильники збігів SGACL перед розгортанням політики Extranet. Видалення Extranet Policy у Catalyst Center негайно зупиняє між-IID Map-Reply та відновлює жорстку ізоляцію VRF.'
      ],
      cliTitles: [
        'Control Plane — перевірка фрагмента політики LISP Extranet (Simulated)',
        'Fabric Border — порівняння handoff VRF-Lite на Fusion Firewall (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. За нативного LISP Extranet `show lisp instance-id 4099 ipv4 map-cache 10.10.99.10/32` показує `Encap-IID 4105` прямо на `192.0.2.14` (в обхід Border). За handoff на Fusion Firewall мережі VN залишаються жорстко ізольованими всередині фабрики та покладаються на BGP VRF-Lite сабінтерфейси (`dot1Q 3001`, `3002`) до `AS 65099`.',
      comparisonTable: {
        title: 'Між-VN взаємодія: LISP Extranet проти Fusion Firewall (VRF-Lite)',
        headers: ['Критерій рішення', 'Нативний LISP Extranet Policy', 'Зовнішній Fusion Firewall (VRF-Lite)'],
        rows: [
          ['Шлях пересилання', 'Прямий VXLAN Edge-to-Edge (нуль hairpin)', 'Edge → Border → NGFW → Border → Edge'],
          ['Глибина інспекції', 'Лише stateless SGT/SGACL', 'Повний stateful NGFW L4–L7, IPS, DPI, логи'],
          ['Затримка / пропускна здатність', 'Швидкість ASIC (~мікросекунди)', 'Обмежена NGFW + додатковими хопами'],
          ['Перекривні IP', 'Не підтримується (суворо заборонено)', 'Підтримується через NGFW NAT на зону'],
          ['Найкращий сценарій', 'Внутрішні спільні сервіси AD/DNS/ISE/NTP', 'OT↔IT, Guest↔DMZ, зони PCI/комплаєнсу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після ввімкнення LISP Extranet трафік проходить лише в один бік (запит досягає сервера у `SHARED_VN`), а відповіді завершуються за таймаутом',
          causes: [
            'Витік Extranet асиметричний — Provider VN не має дійсного зворотного маршруту/підписки до префікса Subscriber VN.',
            'Політика SGACL дозволяє `CORP → SHARED` на портах 53/443, але не має зворотного дозволу чи stateless TCP `established` правила.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id 4105 ipv4 map-cache <subscriber-ip>` на Edge-комутаторі сервера на предмет правильного `Encap-IID 4099`.',
            'Перевірте обидва напрямки клітинок TrustSec SGACL (`src→dst` І `dst→src`), оскільки SGACL на Catalyst 9000 є **stateless**!'
          ]
        },
        {
          symptom: 'Аудитор виявляє, що `OT_VN` спілкується напряму з `CORP_VN` без жодних логів сесій міжмережевого екрана',
          causes: [
            'Інженер використав LISP Extranet замість маршрутизації між-VN трафіку через Fusion Firewall для відповідності Purdue/IEC 62443.'
          ],
          resolution: [
            'Видаліть політику LISP Extranet `OT_VN ↔ CORP_VN` у Catalyst Center і оголошуйте потрібні підсумкові маршрути виключно через BGP VRF-Lite піринги Fusion Firewall.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли Principal Architect має обрати Fusion Firewall замість нативного LISP Extranet для між-VN трафіку?',
          a: 'B1-B2: Використовуйте LISP Extranet для швидких внутрішніх спільних сервісів; використовуйте Fusion Firewall всюди, де потрібні stateful-безпека, логування чи NAT. Детальніше рівня Senior: LISP Extranet покладається виключно на **stateless** TrustSec SGACL — без таблиці станів TCP, IPS, Application-ID або журналу сесій аудиту. Будь-яка межа комплаєнсу (`OT↔IT`, `PCI`, `Guest`) або міграція з перекривними IP вимагає проходження per-VRF BGP/VRF-Lite handoff через зовнішній NGFW.',
          difficulty: 'Principal'
        },
        {
          q: 'На що вказує значення `Encap-IID`, відмінне від прочерку, у `show lisp map-cache` під час діагностики?',
          a: 'B1-B2: Воно показує, що комутатор загорне пакет із VNI *іншої* Virtual Network під час надсилання через фабрику. Детальніше рівня Senior: звичайні внутрішньо-VN записи показують `Encap-IID -` (той самий IID). Коли `CORP_VN` (`4099`) показує `Encap-IID 4105`, це підтверджує, що витік LISP Extranet переписує вихідний VXLAN-GPO VNI на `4105` (`SHARED_VN`) для прямого між-VN пересилання Edge-to-Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженери часто ламають TCP-застосунки, коли вмикають SGACL разом із LISP Extranet?',
          a: 'B1-B2: Тому що SGACL є stateless і блокують зворотні пакети, якщо забути зворотне правило. Детальніше рівня Senior: на відміну від NGFW, який автоматично пропускає зворотні SYN-ACK/ACK за своєю таблицею сесій, Catalyst 9000 SGACL оцінює кожен напрямок незалежно за `(src-SGT, dst-SGT)`. Якщо забути дозволити зворотні ефемерні порти або прапори `established` у клітинці `(Server-SGT → Client-SGT)`, TCP тихо зламається.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з масштабом фабрики, якщо ви пропускаєте 5 000 префіксів через 20 Virtual Networks за допомогою LISP Extranet?',
          a: 'B1-B2: Памʼять і таблиці кешу множаться на кожну Virtual Network. Детальніше рівня Senior: витоки Extranet реплікують записи EID для кожного IID підписника — множачи навантаження бази сайтів CP і тиск на Edge map-cache/TCAM до `20×`. Найкраща практика обмежує Extranet компактними підсумковими блоками (наприклад, `/24` спільних сервісів) або виносить великі між-VN таблиці на зовнішній маршрутизатор Border/Fusion.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір архітектури — Extranet проти Fusion NGFW',
        objectives: [
          'Класифікувати 4 реальні кампусні потоки між LISP Extranet та Fusion Firewall',
          'Перевірити двонапрямну симетрію `Encap-IID`'
        ],
        steps: [
          'Призначте **LISP Extranet** або **Fusion NGFW** (з обґрунтуванням) для: (a) `CORP_VN → ISE/DNS`, (b) `OT_VN → CORP_VN Historian`, (c) `GUEST_VN → Internet`, (d) `BRANCH_VN → PCI_POS_VN`.',
          'Простежте точні поля `VNI` та `SGT` усередині VXLAN-GPO для потоку (a) від `FE-11` (`CORP_VN`, IID `4099`) до `FE-14` (`SHARED_VN`, IID `4105`).',
          'Поясніть, чим проєктування stateless SGACL відрізняється від політик безпеки Palo Alto/FTD для зворотного трафіку.'
        ]
      }
    },
    {
      title: 'Polityka LISP Extranet i wycieki tras: kompromisy Extranet vs Fusion Firewall / VRF-Lite',
      designBrief:
        'Projektuj komunikację między VN (inter-VRF) wewnątrz SD-Access z chirurgiczną precyzją — oceniając, kiedy wdrożyć natywny wyciek LISP Extranet Policy w Control Plane, a kiedy przekierować ruch przez zewnętrzny Fusion Firewall lub router VRF-Lite.',
      overview:
        'Domyślnie Virtual Networks (`CORP_VN`, `GUEST_VN`, `OT_VN`) są w SD-Access w **100% odizolowanymi wyspami L3**. Rzeczywiste przedsiębiorstwa zawsze jednak potrzebują usług współdzielonych — DNS, DHCP, Active Directory, ISE czy serwerów jump — dostępnych z wielu VN! SD-Access oferuje dwa fundamentalnie różne mechanizmy: **(1) Natywna polityka LISP Extranet (Control-Plane Leaking)**, gdzie Map-Server przekazuje powiązania EID-to-RLOC bezpośrednio między IID (pozwalając na bezpośredni VXLAN Edge-to-Edge z egzekwowaniem SGT/SGACL), oraz **(2) Zewnętrzny Fusion Firewall / VRF-Lite Hairpin**, gdzie ruch opuszcza Border na osobnych handoffach per-VN VLAN/VRF dla stanowej inspekcji L4–L7 i wycieku tras poza fabryką.',
      keyConcepts: [
        {
          term: 'LISP Extranet Policy (Provider VN → Subscriber VNs)',
          detail: 'W Catalyst Center **Extranet Policy** (dawniej Virtual Network Extranet) jeden VN działa jako **Provider** (np. `SHARED_VN` hostujący `10.10.99.0/24` DNS/ISE), a jeden lub więcej VN jako **Subscribers** (`CORP_VN`, `IOT_VN`). CP przekazuje prefiks Provider do IID subskrybenta z `Encap-IID = Provider IID` — pakiety biegną więc **bezpośrednio** Edge-to-Edge w VXLAN-GPO bez dotykania węzła Border!'
        },
        {
          term: 'Rzeczywistość egzekwowania bezpieczeństwa (SGACL vs Stateful NGFW)',
          detail: 'LISP Extranet zapewnia **zero inspekcji stanowej L4–L7, IPS, filtrowania URL czy NAT**. Jego jedyną zaporą inline jest **bezstanowy TrustSec SGACL** (porty IP/TCP/UDP + tagi SGT). Ilekroć zgodność (PCI, OT/IT Purdue, Guest-to-DMZ) wymaga śledzenia sesji TCP, widoczności aplikacji lub IDS/IPS, ruch **musi** przechodzić przez zewnętrzny **Fusion Firewall**!'
        },
        {
          term: 'Symetryczne przekazywanie `Encap-IID`',
          detail: 'Przy wycieku między IID protokół LISP zwraca **docelowy `Encap-IID`** w Map-Reply (`CORP_VN` IID `4099` odpytuje `10.10.99.10` i otrzymuje `Encap-IID 4105` wskazujący Edge serwera). Wejściowy Edge enkapsuluje bezpośrednio z VNI `4105` i **nienaruszonym źródłowym SGT**, pozwalając wyjściowemu Edge zastosować komórkę SGACL `(Source SGT → Dest SGT)`.'
        },
        {
          term: 'Ograniczenia nakładania się IP i skali',
          detail: 'LISP Extranet surowo zabrania nakładających się prefiksów między Provider i Subscriber VN! Ponadto przekazywanie ogromnych tablic do dziesiątek VN wykładniczo mnoży pamięć Control Plane oraz wpisy map-cache na edge (`N_prefixes × N_VNs`).'
        }
      ],
      architectureDetails: [
        'Kiedy wybrać natywny LISP Extranet: (a) wewnętrzne usługi współdzielone o bardzo małym opóźnieniu (lokalny NTP, drukowanie, DNS/AD w `SHARED_VN`); (b) unikanie wąskiego gardła przepustowości Fusion Firewalla dla zaufanych przepływów wewnętrznych east-west; (c) bezstanowa polityka SGT/SGACL spełnia wymagania bezpieczeństwa.',
        'Kiedy wybrać Fusion Firewall / VRF-Lite: (a) strefy regulowane (`OT_VN ↔ CORP_VN`, `GUEST_VN ↔ Internet/DMZ`, `PCI_VN`); (b) obowiązkowe stanowe śledzenie, DPI, deszyfrowanie TLS, NAT lub logi sesji do audytu; (c) nakładające się podsieci wymagają NAT na granicy.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie LISP Extranet między `GUEST_VN` a `CORP_VN` całkowicie omija firewall brzegowy! Zweryfikuj działanie i testy **macierzy SGACL z jawną blokadą domyślną** PRZED opublikowaniem jakiejkolwiek polityki extranet w Catalyst Center.',
        'Deterministyczny rollback: zapisz `show lisp instance-id <iid> ipv4 map-cache` i aktywne liczniki trafień SGACL przed wdrożeniem polityki Extranet. Usunięcie Extranet Policy w Catalyst Center natychmiast zatrzymuje odpowiedzi Map-Reply między IID i przywraca twardą izolację VRF.'
      ],
      cliTitles: [
        'Control Plane — weryfikacja fragmentu polityki LISP Extranet (Simulated)',
        'Fabric Border — porównanie handoffu VRF-Lite do Fusion Firewalla (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. W natywnym LISP Extranet `show lisp instance-id 4099 ipv4 map-cache 10.10.99.10/32` pokazuje `Encap-IID 4105` prosto do `192.0.2.14` (omijając Border). Przy handoffie na Fusion Firewall VN pozostają twardo odizolowane w fabryce i korzystają z podinterfejsów BGP VRF-Lite (`dot1Q 3001`, `3002`) do `AS 65099`.',
      comparisonTable: {
        title: 'Komunikacja między VN: LISP Extranet vs Fusion Firewall (VRF-Lite)',
        headers: ['Kryterium decyzyjne', 'Natywny LISP Extranet Policy', 'Zewnętrzny Fusion Firewall (VRF-Lite)'],
        rows: [
          ['Ścieżka przekazywania', 'Bezpośredni VXLAN Edge-to-Edge (zero hairpin)', 'Edge → Border → NGFW → Border → Edge'],
          ['Głębokość inspekcji', 'Wyłącznie bezstanowy SGT/SGACL', 'Pełny stanowy NGFW L4–L7, IPS, DPI, logi'],
          ['Opóźnienie / przepustowość', 'Prędkość ASIC (~mikrosekundy)', 'Ograniczona przez NGFW + dodatkowe skoki'],
          ['Nakładające się IP', 'Nieobsługiwane (surowo zabronione)', 'Obsługiwane przez NGFW NAT na strefę'],
          ['Najlepsze zastosowanie', 'Wewnętrzne usługi wspólne AD/DNS/ISE/NTP', 'OT↔IT, Guest↔DMZ, strefy PCI/zgodności']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po włączeniu LISP Extranet ruch płynie jednostronnie (żądanie dociera do serwera w `SHARED_VN`), lecz odpowiedzi przekraczają timeout',
          causes: [
            'Wyciek Extranet jest asymetryczny — Provider VN nie posiada poprawnej trasy/subskrypcji powrotnej do prefiksu Subscriber VN.',
            'Polityka SGACL zezwala na `CORP → SHARED` na portach 53/443, ale brakuje reguły powrotnej lub bezstanowej reguły TCP `established`.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id 4105 ipv4 map-cache <subscriber-ip>` na przełączniku Edge serwera pod kątem poprawnego `Encap-IID 4099`.',
            'Przeprowadź audyt obu kierunków komórek TrustSec SGACL (`src→dst` ORAZ `dst→src`), ponieważ SGACL na Catalyst 9000 są **bezstanowe**!'
          ]
        },
        {
          symptom: 'Audytor wykazuje, że `OT_VN` komunikuje się bezpośrednio z `CORP_VN` bez żadnych logów sesji na firewallu',
          causes: [
            'Inżynier zastosował LISP Extranet zamiast kierować ruch między VN przez Fusion Firewall dla zgodności z Purdue/IEC 62443.'
          ],
          resolution: [
            'Usuń politykę LISP Extranet `OT_VN ↔ CORP_VN` w Catalyst Center i ogłaszaj wymagane trasy sumaryczne wyłącznie przez sesje BGP VRF-Lite do Fusion Firewalla.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy Principal Architect powinien wybrać Fusion Firewall zamiast natywnego LISP Extranet dla ruchu między VN?',
          a: 'B1-B2: Użyj LISP Extranet dla szybkich wewnętrznych usług wspólnych; użyj Fusion Firewalla wszędzie tam, gdzie potrzebujesz bezpieczeństwa stanowego, logowania lub NAT. Szczegół poziomu Senior: LISP Extranet opiera się wyłącznie na **bezstanowych** TrustSec SGACL — bez tablicy sesji TCP, IPS, Application-ID ani dzienników audytu. Każda granica zgodności (`OT↔IT`, `PCI`, `Guest`) lub migracja z nakładającymi się IP wymaga kierowania handoffów per-VRF BGP/VRF-Lite przez zewnętrzny NGFW.',
          difficulty: 'Principal'
        },
        {
          q: 'Co oznacza wartość `Encap-IID` różna od myślnika w wyniku `show lisp map-cache` podczas diagnostyki?',
          a: 'B1-B2: Pokazuje, że przełącznik opakuje pakiet z VNI *innej* Virtual Network podczas wysyłania przez fabrykę. Szczegół poziomu Senior: zwykłe wpisy wewnątrz VN mają `Encap-IID -` (ten sam IID). Gdy `CORP_VN` (`4099`) wyświetla `Encap-IID 4105`, potwierdza to, że wyciek LISP Extranet przepisuje wychodzący VXLAN-GPO VNI na `4105` (`SHARED_VN`) dla bezpośredniego przekazywania między VN Edge-to-Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowie często psują aplikacje TCP, włączając SGACL razem z LISP Extranet?',
          a: 'B1-B2: Ponieważ SGACL są bezstanowe i blokują pakiety powrotne, jeśli zapomnisz o regule odwrotnej. Szczegół poziomu Senior: w przeciwieństwie do NGFW, który automatycznie przepuszcza powrotne SYN-ACK/ACK z tablicy sesji, SGACL w Catalyst 9000 ocenia każdy kierunek niezależnie według `(src-SGT, dst-SGT)`. Brak zezwolenia na powrotne porty efemeryczne lub flagi `established` w komórce `(Server-SGT → Client-SGT)` po cichu zrywa TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się ze skalą fabryki, jeśli przekażesz 5 000 prefiksów do 20 Virtual Networks przy użyciu LISP Extranet?',
          a: 'B1-B2: Pamięć i tablice cache mnożą się przez liczbę Virtual Networks. Szczegół poziomu Senior: wycieki Extranet replikują wpisy EID na każdy IID subskrybenta — mnożąc obciążenie bazy site CP oraz presję na Edge map-cache/TCAM nawet `20×`. Najlepsza praktyka ogranicza Extranet do zwięzłych bloków sumarycznych (np. `/24` usług wspólnych) lub przenosi duże tablice między VN na zewnętrzny router Border/Fusion.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wybór architektury — Extranet vs Fusion NGFW',
        objectives: [
          'Sklasyfikować 4 rzeczywiste przepływy kampusowe między LISP Extranet a Fusion Firewall',
          'Zweryfikować dwukierunkową symetrię `Encap-IID`'
        ],
        steps: [
          'Przypisz **LISP Extranet** albo **Fusion NGFW** (z uzasadnieniem) dla: (a) `CORP_VN → ISE/DNS`, (b) `OT_VN → CORP_VN Historian`, (c) `GUEST_VN → Internet`, (d) `BRANCH_VN → PCI_POS_VN`.',
          'Prześledź dokładne pola `VNI` i `SGT` w VXLAN-GPO dla przepływu (a) z `FE-11` (`CORP_VN`, IID `4099`) do `FE-14` (`SHARED_VN`, IID `4105`).',
          'Wyjaśnij, dlaczego projektowanie bezstanowych SGACL różni się od polityk bezpieczeństwa Palo Alto/FTD dla ruchu powrotnego.'
        ]
      }
    }
  );

  // 8. sda5c4-lisp-default-route-negative-reply
  regTopic(
    'cisco',
    'sda5c4-lisp-default-route-negative-reply',
    {
      title: 'Маршрут за замовчуванням LISP (0.0.0.0/0), негативні Map-Reply та дії Drop проти Natively-Forward',
      designBrief:
        'Розберіть, як комутатори SD-Access Fabric Edge маршрутизують невідомі зовнішні адреси до Fabric Border, як працюють Negative Map-Replies і чому правильний вибір `forward-native` проти `drop` проти `send-map-request` запобігає blackhole та петлям маршрутизації.',
      overview:
        'Коли кінцева точка надсилає пакет на `203.0.113.50` (адресу Інтернету або WAN, що НЕ перебуває всередині фабрики), Fabric Edge запитує Control Plane. Оскільки `203.0.113.50` відсутній у жодній реєстрації EID, Map-Server повертає **Negative Map-Reply** — валідну відповідь LISP із **нулем RLOC** та явним **кодом дії (Action Code)**: `forward-native` (перейти до локального RIB/default route, або в SD-Access до Border `0.0.0.0/0`!), `send-map-request`, `drop` чи `no-action`. Розуміння різниці між **типами Border** (**External/Anywhere Border** проти **Internal Border**) та **діями Negative Map-Reply** є обовʼязковим для запобігання тихим blackhole і петлям маршрутизації.',
      keyConcepts: [
        {
          term: 'Чотири коди дій RFC 9301 Negative Map-Reply',
          detail: 'Коли Locator Count = `0`: (0) **No-Action** (залишити запис), (1) **Natively-Forward (`forward-native`)** (НЕ інкапсулювати — надіслати пакет звичайним локальним пошуком RIB/global/VRF), (2) **Send-Map-Request** (повторити пошук), (3) **Drop** (тихо відкинути — не допускає витоку незареєстрованого RFC 1918 трафіку фабрики в хибному напрямку!).'
        },
        {
          term: 'Загальний перехоплювач SD-Access `0.0.0.0/0` (реєстрація Border)',
          detail: 'У SD-Access **External/Anywhere Fabric Borders** реєструють `0.0.0.0/0` (або `::/0`) у LISP із вказівкою на власні `Loopback0` RLOC Border! На **Fabric Edge** цей catch-all запис спрямовує невідомий трафік на ті Border RLOC поверх VXLAN-GPO замість відкидання чи маршрутизації через underlay.'
        },
        {
          term: 'Чому `drop` запобігає петлям для незареєстрованих підмереж фабрики',
          detail: 'Припустімо, `10.10.20.0/24` є підмережею фабрики, і Host A пінгує *неіснуючий* IP `10.10.20.250`. Без правила покриваючого негативного префікса пакет відскочив би до **Border** (`0.0.0.0/0`), який бачить `10.10.20.0/24` назад у фабрику — створюючи **пінг-понг петлю маршрутизації** до обнулення TTL! Реєстрація покриваючого `/24` або повернення дії `drop` чисто зупиняє трафік до мертвого хоста на вхідному Edge.'
        },
        {
          term: 'Internal Border проти External Border (володіння маршрутом за замовчуванням)',
          detail: '**Internal Border** реєструє *відомі* корпоративні/ЦОД-префікси (наприклад, `10.100.0.0/16`) з BGP, не претендуючи на `0.0.0.0/0`. **External (або Anywhere) Border** реєструє `0.0.0.0/0` для невідомого/інтернет-трафіку. Якщо Internal Border раптово припиняє оголошувати конкретні ЦОД-префікси або External Border оголошує `0.0.0.0/0` із неправильною вагою, трафік іде небажаним виходом або губиться.'
        }
      ],
      architectureDetails: [
        'Агрегація Map-Cache і Longest-Prefix Match: LISP оцінює записи map-cache за найдовшим збігом префікса (`LPM`), як і IP-маршрутизація. Хост-запис `/32` перемагає dynamic-EID `/24`, той перемагає префікс Internal Border `/16`, а той перемагає `0.0.0.0/0` External Border.',
        'TTL негативного кешу (типово 15 хвилин): коли надходить Negative Map-Reply, ITR кешує його ненадовго (типово ~15 хв в IOS XE, коротше за 24-годинний позитивний TTL), щоб не перевантажувати Map-Server повторними запитами для того самого недосяжного зовнішнього скану.',
        'Передумова та попередження про ризик: ніколи не видаляйте покриваючу реєстрацію `0.0.0.0/0` і не задавайте вручну `natively-forward` на комутаторі Fabric Edge, якщо тільки Edge явно не має коректного виходу VRF (у SD-Access це майже ніколи не так!). Помилковий `forward-native` відправляє трафік орендарського VRF прямо в drop/default маршрут underlay.',
        'Детермінований відкат: перевіряйте `show lisp instance-id <iid> ipv4 map-cache 0.0.0.0/0` на Edge-вузлах та політики `route-map`/BGP редистрибуції на Border перед зміною ролей Border; негайно відкочуйте через Catalyst Center, якщо ваги Border RLOC або записи `forward-native` зникають.'
      ],
      cliTitles: [
        'Fabric Edge — огляд Negative Map-Reply (`drop` проти `forward-native`) (Simulated)',
        'Fabric Border — перевірка експорту префікса BGP-to-LISP (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Мертві хости всередині керованих фабрикою підмереж повертають `negative drop` (запобігаючи пінг-понг петлям із Border), тоді як `0.0.0.0/0` містить активні Border RLOC (`192.0.2.21`, `192.0.2.22`), отримані з перевірених BGP-дефолтів у `vrf CORP_VN` на Border.',
      comparisonTable: {
        title: 'Дії RFC 9301 Negative Map-Reply (Locator Count = 0)',
        headers: ['Код дії', 'Стан у CLI', 'Поведінка пересилання', 'Ризик / призначення в SD-Access'],
        rows: [
          ['`0`', '`no-action`', 'Залишити поведінку без змін / чекати', 'Рідко використовується в кампусному продакшені'],
          ['`1`', '`forward-native`', 'Оминути VXLAN; пошук локального RIB/default', 'Безпечно на Border; ламає ізоляцію на чистому Edge!'],
          ['`2`', '`send-map-request`', 'Повторити запит до Map-Resolver', 'Ризик навантаження CPU за наявності петлі'],
          ['`3`', '`drop`', 'Тихо відкинути пакет на ITR', 'Запобігає TTL-петлі Border↔Edge для відсутніх `/32` хостів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Traceroute на невикористаний IP всередині кампусної підмережі (`10.10.20.250`) нескінченно стрибає між Fabric Edge та Border до обнулення TTL',
          causes: [
            'Відсутня покриваюча поведінка negative-drop `/24` — трафік влучає в `0.0.0.0/0` Border, Border відбиває назад у фабрику, повторюючи цикл до вичерпання TTL.'
          ],
          resolution: [
            'Переконайтеся, що `show lisp site` покриває `10.10.20.0/24` як префікс dynamic-EID, і перевірте статичні/підсумкові маршрути Border на відсутність null0.',
            'Перевірте, що для незареєстрованих адрес усередині власних підмереж фабрики спрацьовує дія негативної відповіді `drop`.'
          ]
        },
        {
          symptom: 'Весь інтернет-трафік миттєво зникає після втрати Border-21 висхідного BGP-пірингу, попри справний Border-22',
          causes: [
            'Border-21 продовжує оголошувати `0.0.0.0/0` у LISP, оскільки тригер відкликання `import` / `bgp` не відстежив висхідний маршрут за замовчуванням.'
          ],
          resolution: [
            'Перевірте `show ip route vrf CORP_VN 0.0.0.0` на Border-21 та `show lisp instance-id 4099 ipv4 database 0.0.0.0/0`.',
            'Переконайтеся, що Border-21 налаштований як **External/Anywhere Border**, чия реєстрація `0.0.0.0/0` у LISP автоматично відкликається при втраті `0.0.0.0/0` у BGP (або перевірте швидкий failover BFD до Fusion-маршрутизатора).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що таке LISP Negative Map-Reply і чому він містить нуль RLOC?',
          a: 'B1-B2: Це відповідь Control Plane «цей IP не зареєстрований усередині фабрики» разом з інструкцією, що робити з пакетом. Детальніше рівня Senior: коли запит EID не знаходить жодного зареєстрованого сайту, Map-Server повертає Map-Reply із `Locator Count = 0` та полем Action (`forward-native`, `drop`, `no-action` чи `send-map-request`), кешуючи рішення ненадовго (~15 хв), щоб Edge не флудив CP на кожному пакеті.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Fabric Edge потрібна дія `drop` для незареєстрованих IP усередині підмережі `/24` фабрики?',
          a: 'B1-B2: Щоб зупинити стрибки пакетів туди-сюди між Edge та Border. Детальніше рівня Senior: якщо `10.10.20.250` не існує, перехід на `0.0.0.0/0` відправляє пакет до Border. Border володіє підсумковим маршрутом `10.10.20.0/24` назад у фабрику, створюючи класичну петлю до вичерпання TTL. Повернення `negative drop` одразу відкидає трафік до мертвого хоста на вхідному Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть різницю маршрутизації між SD-Access Internal Border та External/Anywhere Border.',
          a: 'B1-B2: Internal Border оголошує лише конкретні відомі корпоративні підмережі; External/Anywhere Border обробляє `0.0.0.0/0` (невідомі та інтернет-трафік). Детальніше рівня Senior: Internal Border отримує явні корпоративні/ЦОД-маршрути через BGP і реєструє у LISP лише ці префікси (ніколи `0.0.0.0/0`). External Border володіє `0.0.0.0/0`, а Anywhere Border обʼєднує обидві ролі (рекомендовано в більшості сучасних проєктів Catalyst Center для простоти).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому поява `forward-native` на чистому комутаторі Fabric Edge зазвичай свідчить про помилку конфігурації?',
          a: 'B1-B2: Комутатори Fabric Edge не мають зовнішніх WAN або інтернет-маршрутів усередині орендарських VRF. Детальніше рівня Senior: `forward-native` наказує ASIC оминути VXLAN-інкапсуляцію й шукати у локальному VRF/глобальному RIB. На Border (підключеному до BGP/Fusion) це правильно виводить трафік із фабрики; на Edge без зовнішнього VRF-пірингу це тихо відкидає трафік або помилково пропускає пакети.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Простежування Negative Map-Reply і запобігання петлям Border',
        objectives: [
          'Розрізнити `forward-native`, `drop` та catch-all `0.0.0.0/0` Border',
          'Діагностувати TTL-петлю до мертвого хоста'
        ],
        steps: [
          'Простежте долю пакета для: (a) `10.10.20.15 → 10.10.20.250` (мертвий хост у фабриці), (b) `10.10.20.15 → 10.200.5.5` (ЦОД за Internal Border), (c) `10.10.20.15 → 203.0.113.50` (Інтернет).',
          'Перевірте, що відбувається, якщо Border-21 втрачає висхідний BGP `0.0.0.0/0`, але залишається зареєстрованим у LISP.',
          'Складіть 3-пунктну перевірку підтвердження, що дія `drop` запобігає пінг-понг петлям.'
        ]
      }
    },
    {
      title: 'Trasa domyślna LISP (0.0.0.0/0), negatywne Map-Reply oraz akcje Drop vs Natively-Forward',
      designBrief:
        'Wyjaśnij, w jaki sposób przełączniki SD-Access Fabric Edge kierują nieznane adresy zewnętrzne do Fabric Borderów, jak działają Negative Map-Replies oraz dlaczego wybór `forward-native` vs `drop` vs `send-map-request` zapobiega blackhole i pętlom routingu.',
      overview:
        'Gdy endpoint wysyła pakiet do `203.0.113.50` (adresu w Internecie lub WAN SPOZA fabryki), Fabric Edge odpytuje Control Plane. Ponieważ `203.0.113.50` nie występuje w żadnej rejestracji EID, Map-Server zwraca **Negative Map-Reply** — poprawną odpowiedź LISP zawierającą **zero RLOC** oraz jawny **kod akcji (Action Code)**: `forward-native` (wróć do lokalnego RIB/default route albo w SD-Access do Bordera `0.0.0.0/0`!), `send-map-request`, `drop` lub `no-action`. Zrozumienie różnicy między **typami Borderów** (**External/Anywhere Border** vs **Internal Border**) oraz **akcjami Negative Map-Reply** jest kluczowe, aby uniknąć cichych blackhole i pętli routingu.',
      keyConcepts: [
        {
          term: 'Cztery kody akcji RFC 9301 Negative Map-Reply',
          detail: 'Gdy Locator Count = `0`: (0) **No-Action** (zostaw wpis), (1) **Natively-Forward (`forward-native`)** (NIE enkapsuluj — wyślij pakiet przez zwykłe lokalne wyszukiwanie RIB/global/VRF), (2) **Send-Map-Request** (ponów zapytanie), (3) **Drop** (po cichu odrzuć — zapobiega wyciekowi niezarejestrowanego ruchu RFC 1918 fabryki w złym kierunku!).'
        },
        {
          term: 'Reguła domyślna SD-Access `0.0.0.0/0` (rejestracja Bordera)',
          detail: 'W SD-Access **External/Anywhere Fabric Borders** rejestrują `0.0.0.0/0` (lub `::/0`) w LISP wskazując na własne `Loopback0` RLOC Bordera! Na **Fabric Edge** wpis catch-all wysyła nieznany ruch do tych Border RLOC przez VXLAN-GPO zamiast go odrzucać lub routować w underlay.'
        },
        {
          term: 'Dlaczego `drop` zapobiega pętlom dla niezarejestrowanych podsieci fabryki',
          detail: 'Załóżmy, że `10.10.20.0/24` jest podsiecią fabryki, a Host A pinguje *nieistniejące* IP `10.10.20.250`. Bez reguły pokrywającego prefiksu negatywnego pakiet odbiłby się do **Bordera** (`0.0.0.0/0`), który ma trasę `10.10.20.0/24` z powrotem do fabryki — tworząc **pętlę ping-pong** aż do wygaszenia TTL! Rejestracja pokrywającego `/24` lub zwrot akcji `drop` czysto zatrzymuje ruch do martwego hosta na wejściowym Edge.'
        },
        {
          term: 'Internal Border vs External Border (własność trasy domyślnej)',
          detail: '**Internal Border** rejestruje *znane* prefiksy firmowe/DC (np. `10.100.0.0/16`) z BGP bez ogłaszania `0.0.0.0/0`. **External (lub Anywhere) Border** rejestruje `0.0.0.0/0` dla ruchu nieznanego/internetowego. Jeśli Internal Border przestanie ogłaszać konkretne prefiksy DC albo External Border ogłosi `0.0.0.0/0` z błędną wagą, ruch wybierze niechciane wyjście lub zniknie.'
        }
      ],
      architectureDetails: [
        'Agregacja map-cache i Longest-Prefix Match: LISP ocenia wpisy map-cache według najdłuższego dopasowania prefiksu (`LPM`), tak samo jak routing IP. Wpis hosta `/32` wygrywa z dynamic-EID `/24`, ten wygrywa z prefiksem Internal Border `/16`, a ten z `0.0.0.0/0` External Border.',
        'TTL negatywnego cache (typowo 15 minut): po odebraniu Negative Map-Reply ITR buforuje go krótko (typowo ~15 min w IOS XE, krócej niż 24h pozytywny TTL), aby nie zalewać Map-Servera ponownymi zapytaniami o ten sam nieosiągalny cel skanowania zewnętrznego.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie usuwaj pokrywającej rejestracji `0.0.0.0/0` ani nie wymuszaj ręcznie `natively-forward` na przełączniku Fabric Edge, chyba że Edge rzeczywiście ma poprawną ścieżkę wyjścia VRF (w SD-Access prawie nigdy!). Błędny `forward-native` wysyła pakiety VRF najemcy prosto w drop/trasę domyślną underlay.',
        'Deterministyczny rollback: sprawdzaj `show lisp instance-id <iid> ipv4 map-cache 0.0.0.0/0` na Edge oraz polityki `route-map`/redystrybucji BGP na Borderach przed zmianą ról Borderów; natychmiast wycofuj przez Catalyst Center, jeśli znikną wagi Border RLOC lub pojawią się wpisy `forward-native`.'
      ],
      cliTitles: [
        'Fabric Edge — inspekcja Negative Map-Reply (`drop` vs `forward-native`) (Simulated)',
        'Fabric Border — weryfikacja eksportu prefiksów BGP-to-LISP (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Martwe hosty w podsieciach zarządzanych przez fabrykę zwracają `negative drop` (blokując pętle ping-pong z Borderem), natomiast `0.0.0.0/0` niesie aktywne Border RLOC (`192.0.2.21`, `192.0.2.22`) pochodzące ze zweryfikowanych tras domyślnych BGP w `vrf CORP_VN` na Borderach.',
      comparisonTable: {
        title: 'Akcje RFC 9301 Negative Map-Reply (Locator Count = 0)',
        headers: ['Kod akcji', 'Stan CLI', 'Zachowanie przekazywania', 'Ryzyko / przeznaczenie w SD-Access'],
        rows: [
          ['`0`', '`no-action`', 'Pozostaw zachowanie bez zmian / czekaj', 'Rzadko używane w produkcji kampusowej'],
          ['`1`', '`forward-native`', 'Omiń VXLAN; sprawdź lokalny RIB/default', 'Bezpieczne na Borderze; łamie izolację na czystym Edge!'],
          ['`2`', '`send-map-request`', 'Ponów zapytanie do Map-Resolvera', 'Ryzyko skoku CPU przy pętli'],
          ['`3`', '`drop`', 'Po cichu odrzuć pakiet na ITR', 'Zapobiega pętli TTL Border↔Edge dla brakujących `/32` hostów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Traceroute do nieużywanego IP w podsieci fabryki (`10.10.20.250`) odbija się bez końca między Fabric Edge i Borderem aż do wygaśnięcia TTL',
          causes: [
            'Brak pokrywającego zachowania negative-drop `/24` — ruch trafia w `0.0.0.0/0` Bordera, który odsyła go do fabryki, powtarzając pętlę aż TTL osiągnie 0.'
          ],
          resolution: [
            'Sprawdź, czy `show lisp site` pokrywa `10.10.20.0/24` jako prefiks dynamic-EID, i zweryfikuj trasy statyczne/sumaryczne na Borderze pod kątem braku null0.',
            'Upewnij się, że dla niezarejestrowanych adresów wewnątrz podsieci fabryki wyzwala się akcja negative map-reply `drop`.'
          ]
        },
        {
          symptom: 'Cały ruch internetowy pada natychmiast po utracie przez Border-21 nadrzędnego peeringu BGP mimo sprawnego Border-22',
          causes: [
            'Border-21 dalej ogłasza `0.0.0.0/0` w LISP, ponieważ wyzwalacz wycofania `import` / `bgp` nie śledził nadrzędnej trasy domyślnej.'
          ],
          resolution: [
            'Sprawdź `show ip route vrf CORP_VN 0.0.0.0` na Border-21 oraz `show lisp instance-id 4099 ipv4 database 0.0.0.0/0`.',
            'Upewnij się, że Border-21 działa jako **External/Anywhere Border**, którego rejestracja `0.0.0.0/0` w LISP wycofuje się automatycznie przy utracie `0.0.0.0/0` w BGP (lub sprawdź szybki failover BFD do routera Fusion).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym jest LISP Negative Map-Reply i dlaczego zawiera zero RLOC?',
          a: 'B1-B2: To odpowiedź Control Plane „to IP nie jest zarejestrowane w fabryce” wraz z instrukcją, co zrobić z pakietem. Szczegół poziomu Senior: gdy zapytanie EID nie trafi w żaden zarejestrowany site, Map-Server odsyła Map-Reply z `Locator Count = 0` i polem Action (`forward-native`, `drop`, `no-action` lub `send-map-request`), buforując decyzję krótko (~15 min), aby Edge nie zalewał CP przy każdym pakiecie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Fabric Edge potrzebuje akcji `drop` dla niezarejestrowanych IP wewnątrz podsieci `/24` fabryki?',
          a: 'B1-B2: Aby zatrzymać odbijanie pakietów tam i z powrotem między Edge a Borderem. Szczegół poziomu Senior: jeśli `10.10.20.250` nie istnieje, fallback do `0.0.0.0/0` wysyła pakiet do Bordera. Border posiada trasę sumaryczną `10.10.20.0/24` prowadzącą z powrotem do fabryki, tworząc klasyczną pętlę wygasania TTL. Zwrot `negative drop` odrzuca ruch do martwego hosta od razu na wejściowym Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij różnicę w routingu między SD-Access Internal Border a External/Anywhere Border.',
          a: 'B1-B2: Internal Border ogłasza wyłącznie konkretne znane podsieci firmowe; External/Anywhere Border obsługuje `0.0.0.0/0` (ruch nieznany i internetowy). Szczegół poziomu Senior: Internal Border uczy się jawnych tras firmowych/DC przez BGP i rejestruje tylko te prefiksy w LISP (nigdy `0.0.0.0/0`). External Border jest właścicielem `0.0.0.0/0`, a Anywhere Border łączy obie role (zalecane dla prostoty w większości nowoczesnych projektów Catalyst Center).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `forward-native` na czystym przełączniku Fabric Edge zwykle oznacza błędną konfigurację?',
          a: 'B1-B2: Przełączniki Fabric Edge nie mają zewnętrznych tras WAN ani Internetu w VRF najemców. Szczegół poziomu Senior: `forward-native` każe układowi ASIC ominąć enkapsulację VXLAN i przeszukać lokalny RIB VRF/global. Na Borderze (podłączonym do BGP/Fusion) poprawnie wyprowadza to ruch z fabryki; na Edge bez zewnętrznego peeringu VRF cicho gubi ruch lub błędnie przepuszcza pakiety.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie Negative Map-Reply i zapobieganie pętlom Bordera',
        objectives: [
          'Rozróżnić `forward-native`, `drop` oraz regułę `0.0.0.0/0` Bordera',
          'Zdiagnozować pętlę TTL do martwego hosta'
        ],
        steps: [
          'Prześledź los pakietu dla: (a) `10.10.20.15 → 10.10.20.250` (martwy host w fabryce), (b) `10.10.20.15 → 10.200.5.5` (DC za Internal Border), (c) `10.10.20.15 → 203.0.113.50` (Internet).',
          'Sprawdź, co stanie się, jeśli Border-21 straci nadrzędną trasę BGP `0.0.0.0/0`, pozostając zarejestrowanym w LISP.',
          'Przygotuj 3-punktową kontrolę potwierdzającą, że akcja `drop` zapobiega pętlom ping-pong.'
        ]
      }
    }
  );

  // 9. sda5c4-lisp-cp-scaling-sharding
  regTopic(
    'cisco',
    'sda5c4-lisp-cp-scaling-sharding',
    {
      title: 'Масштабування LISP Control Plane, синхронізація кількох CP та узгоджене хешування/шардинг',
      designBrief:
        'Масштабуйте фабрики Cisco SD-Access на понад 50 000 кінцевих точок і 1 000+ комутаторів Fabric Edge шляхом розрахунку CPU/RAM/TCAM вузлів Control Plane, усунення асиметричного split-brain між парами CP та розуміння **Consistent Hashing / EID Sharding** (2+ пари CP) проти простого active-active дублювання.',
      overview:
        'Одна пара виділених вузлів **Catalyst 9500/9600 Control Plane (CP)** обслуговує величезні кампусні навантаження — часто десятки тисяч кінцевих точок — бо CP обробляє лише реєстрації та запити control plane (ніколи не пересилаючи масові користувацькі дані, якщо не суміщений із Border!). Проте коли підприємства перевищують **25 000–100 000+ кінцевих точок** (або обʼєднують багато будівель в один великий сайт фабрики), сплески CPU, ліміти памʼяті та розгалуження TCP-сесій вимагають архітектурної строгості: **виділений CP проти Border-in-a-Box**, **active-active симетрія dual-CP** та **LISP Prefix Sharding (consistent hashing)** між кількома парами CP.',
      keyConcepts: [
        {
          term: 'Суміщений CP+Border проти виділеного вузла CP',
          detail: 'Малі й середні сайти суміщають Control Plane + Border на двох шасі Catalyst 9300/9500 для економії місця в стійці. Великі підприємства **виділяють** окремі вузли CP (C9500/C9600 або віртуальні CSR/Cat8000v/appliance моделі, якщо підтримані матрицею релізів Catalyst Center), щоб важкий BGP churn на Border, буфери data plane або DoS-сплески не голодували CPU LISP control plane.'
        },
        {
          term: 'Горизонтальне масштабування через кілька пар CP та шардинг',
          detail: 'Стандартна HA із 2 CP реплікує 100% EID на обох CP-01 і CP-02 (це відмовостійкість, а НЕ додатковий обсяг памʼяті!). Щоб масштабуватися *понад* ліміт EID/памʼяті одного CP, **LISP Extranet/Sharding** розділяє префікси EID між кількома парами CP (наприклад, CP-Pair A володіє `10.0.0.0/9`, CP-Pair B — `10.128.0.0/9`, або опції consistent-hash / Catalyst Center multi-CP scale у відповідних релізах), пропорційно ділячи памʼять і CPU.'
        },
        {
          term: 'Реальність асиметрії проти синхронізації',
          detail: 'Памʼятайте: стандартні вузли SD-Access CP працюють за моделлю **shared-nothing**. Кожен Fabric Edge і Border відкриває сесії до ВСІХ CP, що володіють його префіксами. Якщо додати 3-й CP для масштабу без узгодженого призначення префіксів на ВСІХ Edge/Border (автоматизованого Catalyst Center), пошуки почнуть непередбачувано падати!'
        },
        {
          term: 'Розгалуження TCP-сесій і розрахунок keepalive',
          detail: 'У Pub/Sub кожен Edge підтримує TCP/4342 сесію до кожного CP. `1 000` комутаторів Edge × `2` CP = `1 000` TCP-сокетів на CP; додайте Fabric WLC і Border. Суворо налаштовуйте ліміти CoPP — ніколи випадково не обмежуйте легітимний керуючий трафік `TCP/4342` або `UDP/4342` під час шторму відновлення живлення всієї фабрики!'
        }
      ],
      architectureDetails: [
        'Інженерія шторму завантаження після відновлення живлення: коли вся будівля кампусу одночасно отримує живлення, сотні комутаторів доступу перепідключаються і генерують 20 000+ подій DHCP + ISE 802.1X + LISP Map-Register за 90 секунд. Виділені вузли CP із достатнім запасом CoPP запобігають обривам сесій і каскадним повторам.',
        'Фізичне рознесення двох CP: розміщуйте CP-01 і CP-02 у різних фізичних стійках, на різних живленнях і в ідеалі в різних будівлях, зʼєднаних резервованими лінками underlay — це усуває спільну точку відмови при RTT усередині сайту значно нижче `< 20 ms` (типово `< 2 ms`).',
        'Передумова та попередження про ризик: перевіряйте **точну матрицю масштабування Cisco SD-Access** для вашої комбінації Catalyst Center + Catalyst 9000 IOS XE перед розгортанням сайту понад 10 000 кінцевих точок. Ліміти платформ (C9300 проти C9500-40X/48Y4C проти C9600) суттєво різняться за DRAM і версією ПЗ.',
        'Детермінований відкат: заміряйте `show processes cpu sorted | exclude 0.00` і `show memory statistics` на обох CP перед підключенням нових будівель до діючого сайту фабрики; зупиніть хвилі онбордингу, якщо памʼять CP перевищує 70% або процес `LISP` стабільно тримає >60% CPU.'
      ],
      cliTitles: [
        'Control Plane — аудит запасу CPU, памʼяті, сесій і масштабу EID (Simulated)',
        'Control Plane — перевірка дропів CoPP, що впливають на LISP Control Plane (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Виділений CP-01 показує здоровий сталий CPU (`14%` загальний, `6.2%` процес LISP), ~46% вільної процесорної RAM, `248/248` встановлених сесій Pub/Sub та **`0` дропів перевищення CoPP** у `system-cpp-police-lisp`.',
      comparisonTable: {
        title: 'Рівні проєктування Control Plane у Cisco SD-Access',
        headers: ['Рівень розгортання', 'Ролі та кількість вузлів', 'Перевага масштабування', 'Ключовий ризик / обмеження'],
        rows: [
          ['Малий / філія', '2× суміщених CP + Border', 'Найнижча вартість / місце у стійці', 'BGP/data churn ділить CPU із LISP'],
          ['Великий кампус', '2× виділених CP + 2× Border', 'Ізолює CPU/RAM LISP від Border BGP', 'Не множить памʼять (обидва тримають 100%)'],
          ['Мега-кампус', 'Кілька пар CP (шардинг / поділ сайтів)', 'Горизонтальне масштабування RAM/CPU', 'Вимагає суворої оркестрації Catalyst Center'],
          ['Multi-Site Transit', 'SD-Access Transit CP (регіональний)', 'Зʼєднує незалежні сайти фабрики', 'Додає хоп Transit CP для міжсайтових запитів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час ранкової хвилі логінів `show lisp session` одночасно флепує на багатьох Fabric Edge',
          causes: [
            'Control Plane Policing (`system-cpp-police-lisp`) перевищив ліміт pps, відкидаючи TCP keepalive або реєстрації.',
            'Суміщений Border BGP churn або шторм опитувань SNMP насичує CPU понад 90%.'
          ],
          resolution: [
            'Виконайте `show policy-map control-plane input` і перевірте дропи `exceeded` у класах LISP/маршрутизації.',
            'Перевірте `show processes cpu history` і винесіть роль CP на виділені Catalyst 9500/9600 або розділіть мега-сайт на окремі сайти фабрики SD-Access.'
          ]
        },
        {
          symptom: 'Додавання 3-го вузла Control Plane призводить до випадкових збоїв розвʼязання половини підмереж кампусу на віддалених сайтах',
          causes: [
            'Неузгоджений шардинг префіксів / відсутність конфігурації реєстрації Fabric Edge, що вказує на 3-й CP.'
          ],
          resolution: [
            'Перевірте `show lisp site summary` на ВСІХ вузлах CP і переконайтеся, що Catalyst Center розіслав однакові списки локаторів CP/MS/MR на кожен Edge і Border.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи подвоює додавання другого вузла Control Plane (CP-01 + CP-02) загальну ємність кінцевих точок фабрики SD-Access?',
          a: 'B1-B2: Ні — обидва вузли зберігають абсолютно однакову повну базу для високої доступності, а не для додаткової ємності. Детальніше рівня Senior: dual-CP HA використовує shared-nothing active-active реєстрацію, де кожен Edge реєструє 100% своїх EID і на CP-01, і на CP-02. Це подвоює стійкість/пропускну здатність *запитів* (балансуючи пошуки між MR), але **не** подвоює RAM або ліміт реєстрацій EID — справжнє масштабування памʼяті вимагає шардингу чи поділу на кілька сайтів фабрики.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Principal Architects відокремлюють вузли Control Plane від вузлів Border у великих кампусах?',
          a: 'B1-B2: Щоб важкі оновлення маршрутизації Border і збої трафіку не гальмували й не валили мозок пошуку фабрики. Детальніше рівня Senior: суміщений CP+Border ділить той самий CPU control plane і черги CoPP. Під час флепування WAN, імпорту великих таблиць BGP або широкомовних/punt-штормів на Border пакети keepalive і реєстрації LISP можуть голодувати — спричиняючи флепи сесій по всьому сайту.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо CoPP відкидає пакети `TCP/4342` під час шторму відновлення живлення будівлі?',
          a: 'B1-B2: Комутатори не можуть зареєструватися або підтримувати сесії Control Plane, затримуючи відновлення користувачів. Детальніше рівня Senior: одночасне перезавантаження 200 комутаторів генерує сплески `Map-Register`, `Pub/Sub` і встановлення `TCP`-сесій. Якщо `system-cpp-police-lisp` перевищує поріг pps, втрачені SYN/ACK запускають експоненційний backoff TCP, перетворюючи 2-хвилинне відновлення на 15-хвилинний збій.',
          difficulty: 'Principal'
        },
        {
          q: 'Як SD-Access Transit вирішує масштабування за межі одного сайту фабрики?',
          a: 'B1-B2: Він ділить один гігантський кампус на незалежні менші сайти фабрики, зʼєднані через Transit Control Plane. Детальніше рівня Senior: замість розтягування однієї плоскої таблиці реєстрацій LISP на 100 000+ точок глобально кожен сайт тримає компактну власну базу CP, а виділений **Transit Control Plane** обмінюється міжсайтовою досяжністю summary/EID між вузлами Border — обмежуючи радіус відмови та споживання памʼяті.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит масштабу та HA для кампусної фабрики на 35 000 кінцевих точок',
        objectives: [
          'Порівняти архітектуру виділеного CP проти суміщеного Border',
          'Розрахувати розгалуження TCP-сесій Pub/Sub і запас на шторм'
        ],
        steps: [
          'Розрахуйте загальну кількість сесій `TCP/4342` на один CP для фабрики з 600 комутаторів Fabric Edge, 4 Border і 2 пар C9800 WLC із 2 виділеними CP.',
          'Порівняйте радіус відмови перезавантаження одного CP проти шторму відновлення живлення будівлі, що бʼє в `system-cpp-police-lisp`.',
          'Обґрунтуйте, залишити 1 гігантський сайт фабрики чи розділити на 2 сайти через SD-Access Transit, навівши 3 кількісні критерії.'
        ]
      }
    },
    {
      title: 'Skalowanie LISP Control Plane, synchronizacja wielu CP oraz consistent hashing/sharding',
      designBrief:
        'Skaluj fabryki Cisco SD-Access powyżej 50 000 endpointów i 1 000+ przełączników Fabric Edge poprzez wymiarowanie CPU/RAM/TCAM węzłów Control Plane, eliminowanie asymetrycznego split-brain między parami CP oraz zrozumienie **Consistent Hashing / EID Sharding** (2+ pary CP) względem prostego duplikowania active-active.',
      overview:
        'Pojedyncza para dedykowanych węzłów **Catalyst 9500/9600 Control Plane (CP)** obsługuje ogromne obciążenia kampusowe — często dziesiątki tysięcy endpointów — ponieważ CP przetwarza wyłącznie rejestracje i zapytania control plane (nigdy nie przesyła masowego ruchu użytkowników, chyba że współdzieli rolę z Borderem!). Jednak po przekroczeniu **25 000–100 000+ endpointów** (lub połączeniu wielu budynków w jeden duży site) skoki CPU, limity pamięci i liczba sesji TCP wymagają dyscypliny architektonicznej: **dedykowany CP vs Border-in-a-Box**, **symetria active-active dual-CP** oraz **LISP Prefix Sharding (consistent hashing)** na wielu parach CP.',
      keyConcepts: [
        {
          term: 'Współdzielony CP+Border vs dedykowany węzeł CP',
          detail: 'Małe i średnie lokalizacje łączą Control Plane + Border na dwóch chassis Catalyst 9300/9500, oszczędzając miejsce w szafie. Duże przedsiębiorstwa **dedykują** osobne węzły CP (C9500/C9600 lub wirtualne modele CSR/Cat8000v/appliance, jeśli wspiera je macierz wydań Catalyst Center), aby ciężki BGP churn na Borderze, bufory data plane lub burze DoS nie zagłodziły CPU LISP control plane.'
        },
        {
          term: 'Skalowanie poziome przez wiele par CP i sharding',
          detail: 'Standardowe HA z 2 CP replikuje 100% EID na obu CP-01 i CP-02 (odporność, NIE dodatkowa pamięć!). Aby wyjść *ponad* limit EID/pamięci pojedynczego CP, **LISP Extranet/Sharding** dzieli prefiksy EID między wiele par CP (np. CP-Pair A obsługuje `10.0.0.0/9`, CP-Pair B obsługuje `10.128.0.0/9` albo opcje consistent-hash / multi-CP scale z Catalyst Center), dzieląc proporcjonalnie pamięć i CPU.'
        },
        {
          term: 'Asymetria vs rzeczywistość synchronizacji',
          detail: 'Pamiętaj: standardowe węzły SD-Access CP działają w modelu **shared-nothing**. Każdy Fabric Edge i Border otwiera sesje do WSZYSTKICH CP przechowujących jego prefiksy. Dodanie 3. CP dla skali bez spójnego przypisania prefiksów na WSZYSTKICH Edge/Border (zautomatyzowanego przez Catalyst Center) prowadzi do nieprzewidywalnych błędów wyszukiwania!'
        },
        {
          term: 'Skala sesji TCP i dobór keepalive',
          detail: 'W Pub/Sub każdy Edge utrzymuje sesję TCP/4342 do każdego CP. `1 000` przełączników Edge × `2` CP = `1 000` gniazd TCP na CP; dolicz Fabric WLC i Bordery. Ściśle dostrój limity CoPP — nigdy przypadkowo nie limituj uprawnionego ruchu sterującego `TCP/4342` ani `UDP/4342` podczas burzy po powrocie zasilania w całej fabryce!'
        }
      ],
      architectureDetails: [
        'Inżynieria burzy rozruchowej po powrocie zasilania: gdy cały budynek kampusu odzyskuje zasilanie naraz, setki przełączników dostępowych wracają i wyzwalają 20 000+ zdarzeń DHCP + ISE 802.1X + LISP Map-Register w 90 sekund. Dedykowane węzły CP z zapasem CoPP zapobiegają zrywaniu sesji i kaskadowym ponowieniom.',
        'Różnorodność fizycznego rozmieszczenia dual-CP: umieszczaj CP-01 i CP-02 w osobnych szafach, na osobnych liniach zasilania i najlepiej w osobnych budynkach połączonych redundantnymi łączami underlay — eliminuje to wspólną domenę awarii przy zachowaniu RTT w site daleko poniżej `< 20 ms` (typowo `< 2 ms`).',
        'Warunek wstępny i ostrzeżenie o ryzyku: sprawdź **dokładną macierz skali Cisco SD-Access** dla swojej pary Catalyst Center + Catalyst 9000 IOS XE przed uruchomieniem fabryki powyżej 10 000 endpointów. Limity platform (C9300 vs C9500-40X/48Y4C vs C9600) mocno różnią się w zakresie DRAM i wydania oprogramowania.',
        'Deterministyczny rollback: zmierz `show processes cpu sorted | exclude 0.00` i `show memory statistics` na obu CP przed podłączeniem kolejnych budynków do istniejącego site fabryki; wstrzymaj fale onboardingu, jeśli pamięć CP przekracza 70% lub proces `LISP` stale utrzymuje >60% CPU.'
      ],
      cliTitles: [
        'Control Plane — audyt zapasu CPU, pamięci, sesji i skali EID (Simulated)',
        'Control Plane — inspekcja dropów CoPP wpływających na LISP Control Plane (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Dedykowany CP-01 wykazuje zdrowe ustalone obciążenie CPU (`14%` łącznie, `6.2%` proces LISP), ~46% wolnej pamięci procesora, `248/248` zestawionych sesji Pub/Sub oraz **`0` dropów przekroczenia CoPP** w `system-cpp-police-lisp`.',
      comparisonTable: {
        title: 'Poziomy projektowe Control Plane w Cisco SD-Access',
        headers: ['Poziom wdrożenia', 'Rola i liczba węzłów', 'Zaleta skalowania', 'Kluczowe ryzyko / ograniczenie'],
        rows: [
          ['Mały / oddział', '2× współdzielone CP + Border', 'Najniższy koszt sprzętu / miejsca w szafie', 'BGP/data churn dzieli CPU z LISP'],
          ['Duży kampus', '2× dedykowane CP + 2× Border', 'Izoluje CPU/RAM LISP od Border BGP', 'Brak mnożenia pamięci (oba trzymają 100%)'],
          ['Mega-kampus', 'Wiele par CP (sharding / podział site)', 'Poziome skalowanie RAM/CPU', 'Wymaga ścisłej orkiestracji Catalyst Center'],
          ['Multi-Site Transit', 'SD-Access Transit CP (regionalny)', 'Łączy niezależne site fabryki', 'Dodaje skok Transit CP dla zapytań między site']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas porannej fali logowań `show lisp session` jednocześnie flapuje na wielu Fabric Edge',
          causes: [
            'Control Plane Policing (`system-cpp-police-lisp`) przekroczył limit pps, odrzucając keepalive TCP lub rejestracje.',
            'Współdzielony Border BGP churn lub burza SNMP wysyca CPU powyżej 90%.'
          ],
          resolution: [
            'Uruchom `show policy-map control-plane input` i sprawdź dropy `exceeded` w klasach LISP/routingu.',
            'Sprawdź `show processes cpu history` i wydziel rolę CP na dedykowane Catalyst 9500/9600 lub podziel mega-site na osobne site fabryki SD-Access.'
          ]
        },
        {
          symptom: 'Dodanie 3. węzła Control Plane powoduje losowe błędy rozwiązywania połowy podsieci kampusu ze zdalnych site',
          causes: [
            'Niespójny sharding prefiksów / brakująca konfiguracja rejestracji Fabric Edge wskazująca na 3. węzeł CP.'
          ],
          resolution: [
            'Przeprowadź audyt `show lisp site summary` na WSZYSTKICH węzłach CP i potwierdź, że Catalyst Center wypchnął identyczne listy lokatorów CP/MS/MR na każdy Edge i Border.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy dodanie drugiego węzła Control Plane (CP-01 + CP-02) podwaja całkowitą pojemność endpointów fabryki SD-Access?',
          a: 'B1-B2: Nie — oba węzły przechowują dokładnie tę samą pełną bazę dla wysokiej dostępności, a nie dodatkowej pojemności. Szczegół poziomu Senior: HA dual-CP używa rejestracji shared-nothing active-active, gdzie każdy Edge rejestruje 100% swoich EID na CP-01 i CP-02. Podwaja to odporność/przepustowość *zapytań* (rozdzielając zapytania na MR), ale **nie** podwaja RAM ani limitu rejestracji EID — prawdziwe skalowanie pamięci wymaga shardingu lub podziału na wiele site fabryki.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Principal Architects oddzielają węzły Control Plane od Borderów w dużych kampusach?',
          a: 'B1-B2: Aby ciężkie aktualizacje routingu na Borderze i problemy z ruchem nie spowalniały ani nie kładły mózgu wyszukiwania fabryki. Szczegół poziomu Senior: współdzielony CP+Border korzysta z tego samego CPU control plane i kolejek CoPP. Podczas flapowania WAN, dużego importu tablic BGP lub burz broadcast/punt na Borderze keepalive i rejestracje LISP mogą zostać zagłodzone — wywołując flapy sesji w całym site.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli CoPP odrzuca pakiety `TCP/4342` podczas burzy po przywróceniu zasilania w budynku?',
          a: 'B1-B2: Przełączniki nie mogą się zarejestrować ani utrzymać sesji Control Plane, co opóźnia powrót użytkowników. Szczegół poziomu Senior: jednoczesny restart 200 przełączników generuje fale `Map-Register`, `Pub/Sub` oraz zestawiania sesji `TCP`. Jeśli `system-cpp-police-lisp` przekroczy próg pps, utracone SYN/ACK uruchamiają wykładniczy backoff TCP, zmieniając 2-minutowe podnoszenie w 15-minutową awarię.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób SD-Access Transit rozwiązuje skalowanie poza pojedynczy site fabryki?',
          a: 'B1-B2: Dzieli jeden olbrzymi kampus na niezależne mniejsze site fabryki połączone przez Transit Control Plane. Szczegół poziomu Senior: zamiast rozciągać jedną płaską tablicę rejestracji LISP na ponad 100 000 endpointów globalnie, każdy site utrzymuje własną zwięzłą bazę CP, a dedykowany **Transit Control Plane** wymienia między site osiągalność summary/EID między Borderami — ograniczając zasięg awarii i zużycie pamięci.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt skali i HA dla kampusowej fabryki na 35 000 endpointów',
        objectives: [
          'Zestawić dedykowany CP ze współdzielonym Borderem',
          'Obliczyć liczbę sesji TCP Pub/Sub i zapas na burzę rozruchową'
        ],
        steps: [
          'Oblicz całkowitą liczbę sesji `TCP/4342` na węzeł CP dla fabryki z 600 przełącznikami Fabric Edge, 4 Borderami i 2 parami C9800 WLC przy 2 dedykowanych CP.',
          'Porównaj zasięg awarii restartu pojedynczego CP vs burzy po powrocie zasilania w budynku uderzającej w `system-cpp-police-lisp`.',
          'Zarekomenduj pozostawienie 1 dużego site fabryki albo podział na 2 site przez SD-Access Transit, podając 3 kryteria ilościowe.'
        ]
      }
    }
  );

  // 10. sda5c4-lisp-debugging-ops-cli
  regTopic(
    'cisco',
    'sda5c4-lisp-debugging-ops-cli',
    {
      title: 'Діагностика LISP та операційний ранбук: `instance-id`, `database`, `map-cache`, `session` і `debug`',
      designBrief:
        'Побудуйте повторюваний, безпечний для продакшену CLI-плейбук тріажу інцидентів LISP control plane у SD-Access — знаючи точну послідовність команд `show` для ізоляції проблем баз, реєстрацій, публікацій, кешу та пересилання до того, як торкнутися команди `debug`.',
      overview:
        'Коли в міст інциденту прилітає тікет SD-Access («користувач A у корпусі 1 не бачить сервер B»), сліпе захоплення пакетів марнує дорогоцінні хвилини. Дисциплінований Principal Engineer проходить **5-рівневу драбину верифікації LISP** суворо зверху вниз від безпечних команд читання `show`: **(1) Сесії (`show lisp session`) → (2) Локальна власність EID (`show lisp instance-id X ipv4 database`) → (3) Реєстрація сайтів CP (`show lisp site eid-record`) → (4) Віддалений Map-Cache (`show lisp instance-id X ipv4 map-cache`) → (5) Апаратна привʼязка CEF/VXLAN data plane**. Умовний `debug lisp control-plane` залишайте **лише** як обмежений за швидкістю останній засіб!',
      keyConcepts: [
        {
          term: 'Крок 1 — `show lisp session` (спочатку здоровʼя транспорту)',
          detail: 'Перш ніж довіряти будь-яким виводам баз чи кешу, переконайтеся, що сесії надійного транспорту TCP/4342 між Edge, Border та **обома** вузлами CP мають стан `Up` з активним приростом лічильників `In/Out`. Стан `Idle` або флепування миттєво пояснюють відсутність публікацій.'
        },
        {
          term: 'Крок 2 — ментальна модель `database` проти `map-cache`',
          detail: '**`database`** = кінцеві точки, якими володію *я* і які оголошую в Control Plane (мої локальні dynamic-EID + підключені хости, або `0.0.0.0/0` на Border). **`map-cache`** = кінцеві точки *інших*, які я розвʼязав через Control Plane, щоб знати, на який віддалений RLOC інкапсулювати. Ніколи їх не плутайте!'
        },
        {
          term: 'Крок 3 — `show lisp site` (авторитетна правда CP)',
          detail: 'Виконується на **ОБОХ CP-01 і CP-02**: перевіряє авторитетне `EID → RLOC`, підтверджує `Proxy reply: Yes`, контролює `Authentication failures: 0` і виявляє невідповідності `xTR-ID` або розбіжність реєстрацій split-brain.'
        },
        {
          term: 'Умовний debug без падіння CPU',
          detail: 'Нефільтрований `debug lisp control-plane all` на навантаженому вузлі Control Plane може загнати CPU у 100% і скинути keepalive BGP/LISP! Завжди звужуйте через `debug lisp filter` (або `conditional` збіг за `eid-prefix` / `instance-id` / `rloc`) ТА пишіть вивід у буфер памʼяті `logging buffered` — ніколи в повільну послідовну консоль.'
        }
      ],
      architectureDetails: [
        'Правило 60-секундного тріажу інциденту: перевірте (a) `FE-Src` `map-cache` для IP призначення, (b) `FE-Dst` `database` для IP призначення, (c) `CP-01` і `CP-02` `site` для ОБОХ IP — джерела й призначення. Ця серія з 4 команд вирішує >80% тікетів пересилання LISP за одну хвилину.',
        'Окрема перевірка IPv4, IPv6 і MAC: завжди перевіряйте точне ключове слово AFI (`ipv4`, `ipv6` або `ethernet`) і точний IID (`4099` проти `8192`). Запит `ipv4` при проблемі L2 ARP/комутації повністю приховує зламаний `ethernet` L2 IID.',
        'Передумова та попередження про ризик: НІКОЛИ не запускайте нефільтрований `debug lisp` або `terminal monitor` на продакшен-вузлі Control Plane у робочі години! Вивід у консоль блокує потоки планувальника IOS XE на високочастотних подіях і може дестабілізувати активні сесії фабрики.',
        'Детермінований відкат: вмикаючи будь-який фільтрований `debug`, заздалегідь підготуйте **`undebug all`** (аліас `u all`) у буфері обміну перед натисканням Enter, поставте таймер захоплення на 30 секунд і переконайтеся, що `show debug` одразу повертає порожній список.'
      ],
      cliTitles: [
        '5-крокова безпечна для продакшену перевірка LISP (Simulated)',
        'Обмежений фільтрований LISP Debug (лише як останній засіб) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. 5-кроковий read-only огляд ізолює відсутні реєстрації, split-brain між CP, хибний `Encap-IID` або стани `negative drop` без впливу на CPU. Фільтрований `debug lisp` пише виключно в буфер 64 KB і чисто завершується з порожнім `show debug`.',
      comparisonTable: {
        title: 'Шпаргалка основних операційних команд SD-Access LISP',
        headers: ['Команда CLI', 'Де запускати', 'На яке питання відповідає'],
        rows: [
          ['`show lisp session`', 'Edge / Border / CP', 'Чи перебувають сесії надійного транспорту TCP/4342 у `Up`?'],
          ['`show lisp instance-id X ipv4 database`', 'Edge / Border', 'Якими EID володію *я* локально і які реєструю?'],
          ['`show lisp instance-id X ipv4 map-cache`', 'Edge / Border', 'На який віддалений RLOC *я* інкапсулюватиму?'],
          ['`show lisp site eid-record ...`', 'CP-01 І CP-02', 'Чи погоджуються *обидва* Control Plane щодо власника й ключів?'],
          ['`show lisp instance-id X ethernet ...`', 'Edge / CP', 'Чи здорові L2 MAC-привʼязки для трафіку в одній підмережі?']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер запускає `show lisp instance-id 4099 ipv4 map-cache` на `CP-01` і панікує, бо кінцева точка відсутня',
          causes: [
            'Переплутано **базу сайтів Map-Server** (`show lisp site`) із **xTR map-cache** (`map-cache`). Виділені вузли CP відповідають на запити з бази сайтів, а не обовʼязково з map-cache пересилання!'
          ],
          resolution: [
            'На вузлах Control Plane завжди запускайте `show lisp site eid-record instance-id 4099 <prefix>` (та `publication` / `subscription`) замість очікування кожного хоста у `map-cache`.'
          ]
        },
        {
          symptom: 'Термінал CLI зависає, а CPU стрибає до 98% одразу після запуску LISP debugging',
          causes: [
            'Увімкнено нефільтрований `debug lisp control-plane all` на навантаженому комутаторі з активним `terminal monitor` або консольним логуванням.'
          ],
          resolution: [
            'Негайно виконайте `undebug all` (або дочекайтеся відповіді SSH і введіть `u all`), перевірте `show debug` і натомість використовуйте Catalyst Center Assurance / фільтрований `debug lisp filter` + `logging buffered`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точну різницю між `show lisp database` і `show lisp map-cache` під час дзвінка про збій.',
          a: 'B1-B2: `database` показує кінцеві точки, підключені до *цього* комутатора; `map-cache` показує віддалені точки на *інших* комутаторах, які цей комутатор навчився досягати. Детальніше рівня Senior: перевірка не тієї таблиці викликає хибні тривоги — відсутність IP у `database` на `FE-11` нормальна, якщо хост на `FE-12`. Щоб перевірити власність, дивіться `database` на edge хоста і `site` на обох CP; щоб перевірити розвʼязання виходу, дивіться `map-cache` на edge-*відправнику*.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку команду ви запустите ПЕРШОЮ на вузлі Control Plane, щоб перевірити, чи зареєстрована кінцева точка?',
          a: 'B1-B2: `show lisp site eid-record` (на ОБОХ CP-01 і CP-02). Детальніше рівня Senior: вузли Control Plane зберігають вхідні привʼязки `Map-Register` у **Site Registration Database**, а не в xTR `map-cache`. Порівняння `show lisp site eid-record` між CP-01 і CP-02 миттєво виявляє відсутні реєстрації, збої автентифікації, колізії `xTR-ID` та розбіжність split-brain.',
          difficulty: 'Senior'
        },
        {
          q: 'Які запобіжники слід застосувати перед ввімкненням `debug lisp` на живому продакшен-комутаторі?',
          a: 'B1-B2: Звузити фільтр debug до одного хоста або VN, писати логи в буфер памʼяті замість консолі та вимкнути одразу через `undebug all`. Детальніше рівня Senior: високочастотні оновлення LISP перевантажують послідовну консоль і черги планувальника. Завжди налаштовуйте `no logging console`, `logging buffered 64000 debugging`, застосовуйте `debug lisp filter instance-id` та `eid`, тестуйте суворо 15–30 секунд і перевіряйте, що `show debug` повністю порожній.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `show lisp map-cache` може виглядати ідеально здоровим, тоді як пакети все одно губляться в дроті?',
          a: 'B1-B2: Тому що control plane лише каже комутатору, *куди* надсилати пакети — апаратні таблиці, MTU, маршрутизація underlay або політики безпеки все одно можуть їх відкидати. Детальніше рівня Senior: щойно LISP розвʼязує `EID → RLOC`, пересилання переходить до **underlay CEF**, **MTU/фрагментації**, **ASIC VXLAN encap/decap** і **TrustSec SGACL**. Поєднуйте `show lisp` із `show ip cef`, `ping Loopback0 size 1550 df-bit` і лічильниками дропів `show platform hardware fed`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання 5-крокового дерева рішень ізоляції збоїв LISP',
        objectives: [
          'Визначити першопричину для 3 симульованих тікетів control plane мінімумом CLI',
          'Відпрацювати безпечну гігієну фільтрованого debug'
        ],
        steps: [
          'Для Тікета A (`FE-11` → `FE-12` не працює, `map-cache` показує `negative drop`) визначте, який саме комутатор і команда йдуть наступними.',
          'Для Тікета B (`FE-11` досягає `10.10.30.44` лише через CP-01, втрачаючи 50% часу) доведіть, чому запуск `show lisp site` *лише* на CP-01 пропускає першопричину.',
          'Напишіть точний 7-рядковий фрагмент безпечного фільтрованого `debug lisp` із обовʼязковою гігієною логування до debug і перевіркою після.'
        ]
      }
    },
    {
      title: 'Debugowanie LISP i runbook operacyjny: `instance-id`, `database`, `map-cache`, `session` i `debug`',
      designBrief:
        'Zbuduj powtarzalny, bezpieczny produkcyjnie playbook CLI do diagnozy incydentów LISP control plane w SD-Access — znając dokładną kolejność poleceń `show` izolujących błędy bazy, rejestracji, publikacji, cache oraz przekazywania przed użyciem jakiejkolwiek komendy `debug`.',
      overview:
        'Gdy na bridge call wpada zgłoszenie SD-Access („użytkownik A w budynku 1 nie widzi serwera B”), ślepe przechwytywanie pakietów marnuje cenne minuty. Zdyscyplinowany Principal Engineer przechodzi **5-stopniową drabinę weryfikacji LISP** ściśle od poleceń tylko do odczytu `show`: **(1) Sesje (`show lisp session`) → (2) Lokalna własność EID (`show lisp instance-id X ipv4 database`) → (3) Rejestracja site CP (`show lisp site eid-record`) → (4) Zdalny Map-Cache (`show lisp instance-id X ipv4 map-cache`) → (5) Sprzętowe powiązanie CEF/VXLAN data plane**. Warunkowy `debug lisp control-plane` traktuj **wyłącznie** jako limitowaną ostateczność!',
      keyConcepts: [
        {
          term: 'Krok 1 — `show lisp session` (najpierw zdrowie transportu)',
          detail: 'Zanim zaufasz jakiejkolwiek bazie czy cache, potwierdź, że sesje niezawodnego transportu TCP/4342 między Edge, Borderami i **oboma** węzłami CP mają stan `Up` z rosnącymi licznikami `In/Out`. Stan `Idle` lub flapowanie natychmiast tłumaczy brak publikacji.'
        },
        {
          term: 'Krok 2 — model mentalny `database` vs `map-cache`',
          detail: '**`database`** = endpointy, których jestem *właścicielem* i które ogłaszam do Control Plane (moje lokalne dynamic-EID + podłączone hosty lub `0.0.0.0/0` na Borderze). **`map-cache`** = endpointy *innych*, które rozwiązałem z Control Plane, aby wiedzieć, do którego zdalnego RLOC enkapsulować. Nigdy ich nie myl!'
        },
        {
          term: 'Krok 3 — `show lisp site` (autorytatywna prawda CP)',
          detail: 'Uruchamiane na **OBU CP-01 i CP-02**: weryfikuje autorytatywne `EID → RLOC`, potwierdza `Proxy reply: Yes`, sprawdza `Authentication failures: 0` oraz ujawnia niezgodności `xTR-ID` lub rozbieżność rejestracji split-brain.'
        },
        {
          term: 'Warunkowe debugowanie bez przeciążenia CPU',
          detail: 'Niefiltrowany `debug lisp control-plane all` na zajętym węźle Control Plane potrafi wysycić CPU do 100% i zerwać keepalive BGP/LISP! Zawsze zawężaj przez `debug lisp filter` (lub dopasowanie `conditional` po `eid-prefix` / `instance-id` / `rloc`) ORAZ kieruj wyjście do bufora pamięci `logging buffered` — nigdy na wolną konsolę szeregową.'
        }
      ],
      architectureDetails: [
        'Zasada 60-sekundowego triażu incydentu: sprawdź (a) `FE-Src` `map-cache` dla docelowego IP, (b) `FE-Dst` `database` dla docelowego IP, (c) `CP-01` i `CP-02` `site` dla OBU IP źródła i celu. Ta seria 4 komend rozwiązuje >80% zgłoszeń przekazywania LISP w minutę.',
        'Oddzielne sprawdzanie IPv4, IPv6 i MAC: zawsze sprawdzaj właściwe słowo kluczowe AFI (`ipv4`, `ipv6` lub `ethernet`) oraz właściwy IID (`4099` vs `8192`). Odpytanie `ipv4` przy problemie mostkowania/ARP L2 całkowicie ukrywa zepsuty `ethernet` L2 IID.',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIGDY nie uruchamiaj niefiltrowanego `debug lisp` ani `terminal monitor` na produkcyjnym węźle Control Plane w godzinach pracy! Logowanie na konsolę blokuje wątki planisty IOS XE przy dużej liczbie zdarzeń i może zdestabilizować aktywne sesje fabryki.',
        'Deterministyczny rollback: przed włączeniem filtrowanego `debug` przygotuj w schowku **`undebug all`** (alias `u all`), ustaw 30-sekundowy limit przechwytywania i bezpośrednio po teście upewnij się, że `show debug` jest puste.'
      ],
      cliTitles: [
        '5-etapowy bezpieczny produkcyjnie przegląd LISP (Simulated)',
        'Limitowany filtrowany debug LISP (wyłącznie ostateczność) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. 5-etapowy przegląd tylko do odczytu izoluje brakujące rejestracje, split-brain CP, błędny `Encap-IID` lub stany `negative drop` bez wpływu na CPU. Filtrowany `debug lisp` zapisuje wyłącznie do bufora 64 KB i kończy się czysto z pustym `show debug`.',
      comparisonTable: {
        title: 'Ściągawka kluczowych komend operacyjnych SD-Access LISP',
        headers: ['Komenda CLI', 'Gdzie uruchomić', 'Na jakie pytanie odpowiada'],
        rows: [
          ['`show lisp session`', 'Edge / Border / CP', 'Czy sesje niezawodnego transportu TCP/4342 są `Up`?'],
          ['`show lisp instance-id X ipv4 database`', 'Edge / Border', 'Które EID *ja* posiadam lokalnie i rejestruję?'],
          ['`show lisp instance-id X ipv4 map-cache`', 'Edge / Border', 'Do którego zdalnego RLOC będę enkapsulować?'],
          ['`show lisp site eid-record ...`', 'CP-01 I CP-02', 'Czy *oba* Control Plane zgadzają się co do właściciela i kluczy?'],
          ['`show lisp instance-id X ethernet ...`', 'Edge / CP', 'Czy powiązania L2 MAC są zdrowe dla ruchu w jednej podsieci?']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier uruchamia `show lisp instance-id 4099 ipv4 map-cache` na `CP-01` i wpada w panikę z powodu braku endpointa',
          causes: [
            'Pomylono **bazę site Map-Servera** (`show lisp site`) z **xTR map-cache** (`map-cache`). Dedykowane węzły CP odpowiadają na zapytania z bazy site, a niekoniecznie z map-cache przekazywania!'
          ],
          resolution: [
            'Na węzłach Control Plane zawsze uruchamiaj `show lisp site eid-record instance-id 4099 <prefix>` (oraz `publication` / `subscription`) zamiast oczekiwać każdego hosta w `map-cache`.'
          ]
        },
        {
          symptom: 'Terminal CLI zamiera, a CPU skacze do 98% tuż po uruchomieniu debugowania LISP',
          causes: [
            'Włączono niefiltrowany `debug lisp control-plane all` na obciążonym przełączniku z aktywnym `terminal monitor` lub logowaniem konsoli.'
          ],
          resolution: [
            'Natychmiast wpisz `undebug all` (lub poczekaj na odpowiedź SSH i wpisz `u all`), sprawdź `show debug` i zamiast tego używaj Catalyst Center Assurance / filtrowanego `debug lisp filter` + `logging buffered`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną różnicę między `show lisp database` a `show lisp map-cache` podczas narady awaryjnej.',
          a: 'B1-B2: `database` pokazuje endpointy podłączone do *tego* przełącznika; `map-cache` pokazuje zdalne endpointy na *innych* przełącznikach, które ten przełącznik nauczył się osiągać. Szczegół poziomu Senior: sprawdzanie złej tablicy powoduje fałszywe alarmy — brak IP w `database` na `FE-11` jest normalny, jeśli host leży na `FE-12`. Aby potwierdzić własność, sprawdzaj `database` na edge hosta i `site` na obu CP; aby potwierdzić rozwiązywanie wyjścia, sprawdzaj `map-cache` na edge-*nadawcy*.',
          difficulty: 'Senior'
        },
        {
          q: 'Którą komendę uruchomisz jako PIERWSZĄ na węźle Control Plane, aby sprawdzić rejestrację endpointa?',
          a: 'B1-B2: `show lisp site eid-record` (na OBU CP-01 i CP-02). Szczegół poziomu Senior: węzły Control Plane zapisują przychodzące powiązania `Map-Register` w **Site Registration Database**, a nie w xTR `map-cache`. Porównanie `show lisp site eid-record` między CP-01 i CP-02 natychmiast wykrywa brakujące rejestracje, błędy uwierzytelniania, kolizje `xTR-ID` oraz rozbieżność split-brain.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie zabezpieczenia musisz zastosować przed włączeniem `debug lisp` na żywym przełączniku produkcyjnym?',
          a: 'B1-B2: Zawęzić filtr debug do jednego hosta lub VN, logować do bufora pamięci zamiast konsoli i natychmiast wyłączyć przez `undebug all`. Szczegół poziomu Senior: szybkie aktualizacje LISP przepełniają konsolę szeregową i kolejki planisty. Zawsze ustawiaj `no logging console`, `logging buffered 64000 debugging`, nałóż `debug lisp filter instance-id` i `eid`, testuj ściśle 15–30 sekund i potwierdź puste `show debug`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `show lisp map-cache` może wyglądać całkowicie poprawnie, podczas gdy pakiety nadal giną w sieci?',
          a: 'B1-B2: Ponieważ control plane mówi przełącznikowi jedynie, *dokąd* wysyłać pakiety — tablice sprzętowe, MTU, routing underlay lub polityki bezpieczeństwa nadal mogą je odrzucać. Szczegół poziomu Senior: gdy LISP rozwiąże `EID → RLOC`, przekazywanie przechodzi na **underlay CEF**, **MTU/fragmentację**, **ASIC VXLAN encap/decap** oraz **TrustSec SGACL**. Łącz `show lisp` z `show ip cef`, `ping Loopback0 size 1550 df-bit` i licznikami dropów `show platform hardware fed`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonaj 5-etapowe drzewo decyzyjne izolacji awarii LISP',
        objectives: [
          'Wskazać przyczynę źródłową dla 3 symulowanych zgłoszeń control plane przy użyciu minimalnego CLI',
          'Przećwiczyć bezpieczną higienę filtrowanego debugowania'
        ],
        steps: [
          'Dla Zgłoszenia A (`FE-11` → `FE-12` nie działa, `map-cache` pokazuje `negative drop`) określ dokładny kolejny przełącznik i komendę.',
          'Dla Zgłoszenia B (`FE-11` dociera do `10.10.30.44` tylko przez CP-01, tracąc 50% ruchu) wykaż, dlaczego uruchomienie `show lisp site` *wyłącznie* na CP-01 pomija przyczynę źródłową.',
          'Napisz dokładny 7-liniowy fragment bezpiecznego filtrowanego `debug lisp` wraz z obowiązkową higieną logowania przed debugiem i weryfikacją po nim.'
        ]
      }
    }
  );
  // =========================================================================
  // SUBCATEGORY 2: sda-vxlan-data-plane-mtu (Topics 11–20)
  // =========================================================================

  // 11. sda5c4-vxlan-gpo-packet-format
  regTopic(
    'cisco',
    'sda5c4-vxlan-gpo-packet-format',
    {
      title: 'Формат пакета VXLAN-GPO (Group Policy Option), UDP 4789, кодування полів VNI та SGT',
      designBrief:
        'Розберіть кожен біт і байт заголовка data plane Cisco SD-Access VXLAN-GPO (`UDP 4789`), розуміючи, як біти `G-bit`, `I-bit`, `D-bit`, `A-bit`, 16-бітний TrustSec SGT (Group Policy ID) і 24-бітний VNI разом несуть макро- та мікросегментацію inline на повній швидкості лінку.',
      overview:
        'Стандартний **RFC 7348 VXLAN** переносить 24-бітний **VNI** (макросегментація: Virtual Network / Bridge Domain) у 8-байтному заголовку поверх **UDP destination port 4789**, залишаючи 32 зарезервовані біти невикористаними. Cisco SD-Access реалізує **VXLAN-GPO** (Group Policy Option, на основі `draft-smith-vxlan-group-policy`), залучаючи ці зарезервовані біти для вбудовування **16-бітного TrustSec Scalable Group Tag (SGT)** поруч із VNI! Це усуває потребу в окремих inline-тегах Cisco Meta Data (`CMD`, EtherType `0x8909`) на лінках underlay фабрики — переносячи *одночасно* ідентичність орендаря (VNI) та ідентичність групи безпеки (SGT) в одному зручному для ASIC заголовку.',
      keyConcepts: [
        {
          term: 'Точна структура 8-байтного заголовка VXLAN-GPO',
          detail: 'Байт 0 (`Flags`): **Bit 0 = `G`** (`0x80`, Group Policy ID Present), **Bit 4 = `I`** (`0x08`, VNI Present) → Байт 0 = **`0x88`**. Байт 1 (`Flags`): **Bit 11 = `D`** (`0x10`, Donʼt Learn), **Bit 14 = `A`** (`0x02`, Policy Applied). Байти 2–3 (16 біт): **Group Policy ID = Source SGT**. Байти 4–6 (24 біти): **VNI** (L3 VN IID або L2 BD IID). Байт 7: **Reserved (`0x00`)**.'
        },
        {
          term: 'D-Bit (Donʼt Learn) та A-Bit (Policy Applied)',
          detail: 'У SD-Access `D=1` сигналізує вихідному комутатору не виконувати традиційне навчання MAC у data plane для внутрішнього source MAC (навчанням керує LISP у control plane). `A=1` означає, що **вихідна перевірка SGACL уже виконана на вхідному комутаторі** (оптимізація ingress enforcement), запобігаючи повторній перевірці політики на вихідному VTEP — точне використання бітів може дещо відрізнятися залежно від апаратури/ревізії драфту та релізу IOS XE.'
        },
        {
          term: 'Порт призначення UDP 4789 та ефемерний порт джерела',
          detail: 'Зовнішній порт призначення UDP завжди **`4789`** (стандарт IANA RFC 7348). Зовнішній **порт джерела** UDP — *не* 4789, а обчислений хеш (типово ефемерний `49152–65535`) від **5-tuple внутрішнього пакета**, щоб лінки underlay ECMP рівномірно розподіляли важкі потоки без перевпорядкування пакетів!'
        },
        {
          term: 'Чому всередині VXLAN-GPO немає внутрішнього тегу 802.1Q чи CMD',
          detail: 'Перед інкапсуляцією вхідний Fabric Edge **видаляє внутрішній FCS** і зазвичай **видаляє будь-який внутрішній тег VLAN 802.1Q** (VNI уже ідентифікує VN/BD). Оскільки SGT лежить безпосередньо у байтах 2–3 VXLAN-GPO, транзитним комутаторам underlay потрібно **нуль апаратної підтримки TrustSec/SGT** — вони просто маршрутизують звичайні IPv4/IPv6 пакети UDP/4789!'
        }
      ],
      architectureDetails: [
        'Макро- + мікросегментація в одному заголовку: приклад: ноутбук працівника (`SGT 4`) у `CORP_VN` (`VNI 4099`), що надсилає HTTPS через `FE-11` (`192.0.2.11`) до сервера на `FE-12` (`192.0.2.12`), утворює: `Outer IP (192.0.2.11 → 192.0.2.12) | UDP (hash → 4789) | VXLAN-GPO (G=1, I=1, SGT=4, VNI=4099) | Inner Eth | Inner IP | TCP/443`.',
        'Застереження щодо сумісності ревізій драфту: різні вендори та старіші дисектори Wireshark позначають VXLAN-GPO як **VXLAN-GBP** (Group-Based Policy). Перевірте, що ваша версія Wireshark правильно розбирає `vxlan.flags.gbp` (`0x88`), а не повідомляє «Reserved bits non-zero»!',
        'Передумова та попередження про ризик: кожен проміжний комутатор/маршрутизатор underlay між RLOC МАЄ пересилати `UDP 4789` без змін із достатнім MTU (мінімум `>= 1550` байт IPv4, рекомендовано `9100`). Міжмережеві екрани underlay, що інспектують UDP/4789 або нормалізують «зарезервовані» біти VXLAN, **тихо обнулять SGT**, зламавши сегментацію TrustSec!',
        'Детермінований відкат: перевіряйте цілісність заголовка `vxlan` через неінвазивне захоплення пакетів SPAN/EPC, перш ніж звинувачувати ISE чи SGACL, коли віддалені SGT приходять як `0` (`Unknown`).'
      ],
      cliTitles: [
        'Довідник бітового рівня VXLAN-GPO та Python-декодер (Simulated)',
        'Fabric Edge — огляд інтерфейсу інкапсуляції VXLAN і привʼязки SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Python-декодер виводить `G_bit_group_policy: True`, `I_bit_vni_present: True`, `group_policy_id_sgt: 4`, `vni: 4099`, `reserved_byte7: 0x00`. CLI підтверджує `Encapsulation: vxlan`, RLOC джерела `192.0.2.11` і локальний SGT `4`, зіставлений із `10.10.20.15`.',
      comparisonTable: {
        title: 'Стандартний VXLAN (RFC 7348) проти Cisco SD-Access VXLAN-GPO',
        headers: ['Поле заголовка', 'RFC 7348 VXLAN', 'SD-Access VXLAN-GPO'],
        rows: [
          ['Байт 0 Flags', '`0x08` (лише `I=1`)', '`0x88` (`G=1` + `I=1`)'],
          ['Байт 1 Flags', '`0x00` (Reserved)', 'Підтримує `D` (Donʼt Learn) і `A` (Policy Applied)'],
          ['Байти 2–3 (16 біт)', 'Reserved (`0x0000`)', '**Group Policy ID (16-бітний Source SGT)**'],
          ['Байти 4–6 (24 біти)', '24-бітний VNI', '24-бітний VNI (= LISP IID)'],
          ['Байт 7 (8 біт)', 'Reserved (`0x00`)', 'Reserved (`0x00`)'],
          ['Вимоги до SGT в underlay', 'Потрібен окремий CMD `0x8909` або SXP', '**Жодних** — звичайний транспорт IP/UDP 4789!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кінцеві точки мають повну L3-звʼязність по фабриці, але SGACL на вихідному Fabric Edge трактують увесь віддалений трафік як `SGT 0` (`Unknown`)',
          causes: [
            'Проміжний міжмережевий екран/фільтр очищує або обнуляє «зарезервовані» байти поза RFC7348 усередині UDP 4789.',
            'Нефабричний хоп або Border handoff знімає VXLAN-GPO без налаштованого inline CMD (`0x8909`) чи SXP.'
          ],
          resolution: [
            'Зробіть захоплення пакетів на висхідному лінку вихідного Edge і перевірте `Flags Byte 0 = 0x88` (`G=1`) і ненульове поле `Group Policy ID`.',
            'Вимкніть глибоку нормалізацію UDP/4789 на транзитних пристроях безпеки; на handoff Border перевірте inline TrustSec CMD або піринг SXP до ISE/Fusion.'
          ]
        },
        {
          symptom: 'Застарілий аналізатор пакетів позначає кожен кадр SD-Access як «Malformed VXLAN Header / Reserved bits set»',
          causes: [
            'Старіша збірка Wireshark або апаратний тап розбирає лише RFC 7348 (`0x08`) і не розпізнає `draft-smith-vxlan-group-policy` (`0x88`).'
          ],
          resolution: [
            'Оновіть Wireshark або увімкніть декодування дисектора VXLAN-GBP у налаштуваннях; перевірте сирі байти `88 00 <SGT-16> <VNI-24> 00`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco SD-Access використовує VXLAN-GPO замість звичайного RFC 7348 VXLAN?',
          a: 'B1-B2: Стандартний VXLAN несе лише ідентифікатор Virtual Network (VNI); VXLAN-GPO також несе 16-бітний TrustSec SGT у тому самому заголовку. Детальніше рівня Senior: вбудовування SGT у байти 2–3 (`G-bit = 1`, прапори `0x88`) усуває потребу в TrustSec-сумісних транзитних комутаторах або додаткових 8-байтних L2-тегах `CMD (0x8909)` в underlay — будь-який звичайний маршрутизатор IPv4/IPv6 із UDP/4789 доставляє макросегментацію (VNI) та мікросегментацію (SGT) наскрізно.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке значення байта ви очікуєте в Байті 0 валідного заголовка SD-Access VXLAN-GPO?',
          a: 'B1-B2: `0x88` — оскільки встановлені обидва біти: Group Policy (`G`) та VNI Present (`I`). Детальніше рівня Senior: стандартний RFC 7348 встановлює лише біт 4 (`I-bit = 0x08`). Встановлення біта 0 (`G-bit = 0x80`, що позначає присутність Group Policy ID у байтах 2–3) у поєднанні з `I-bit` дає `0x88`.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке призначення біта `A-bit` (Policy Applied) усередині VXLAN-GPO?',
          a: 'B1-B2: Він каже комутатору-отримувачу, що політику безпеки вже перевірено, тому повторна перевірка не потрібна. Детальніше рівня Senior: коли вхідний комутатор уже знає SGT призначення (наприклад, із локальної привʼязки/кешу) і застосовує SGACL до інкапсуляції, встановлення `A=1` дозволяє вихідному комутатору пропустити зайвий пошук вихідного SGACL — економлячи цикли TCAM/конвеєра при збереженні узгодженого контролю.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому зовнішній порт джерела UDP змінюється для кожного потоку, а порт призначення фіксований на 4789?',
          a: 'B1-B2: Щоб рівноцінні лінки underlay могли розподіляти різні потоки між усіма шляхами без перевпорядкування пакетів одного потоку. Детальніше рівня Senior: оскільки VXLAN загортає кожен внутрішній потік між тими самими loopback двох комутаторів (однакові `src IP`/`dst IP`) із `dst port 4789`, маршрутизатори underlay закріпили б 100% трафіку на одному лінку ECMP без ентропії. Хешування внутрішнього 5-tuple в ефемерний зовнішній порт джерела UDP забезпечує рівномірний розподіл при збереженні порядку всередині TCP-потоків.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кодування та декодування заголовків VXLAN-GPO вручну й на Python',
        objectives: [
          'Перетворювати шістнадцяткові заголовки VXLAN-GPO у точні прапори, SGT і VNI',
          'Миттєво виявляти збої зрізання `SGT=0`'
        ],
        steps: [
          'Вручну закодуйте 8-байтний заголовок VXLAN-GPO для `G=1`, `I=1`, `D=0`, `A=1`, `SGT=18`, `VNI=4100` (`0x001004`).',
          'Перевірте свої шістнадцяткові байти за допомогою наданої Python-функції `decode_vxlan_gpo()`.',
          'Поясніть, чому транзитним маршрутизаторам ядра underlay (чистим IP/IS-IS комутаторам) не потрібна жодна конфігурація TrustSec для збереження `SGT=18`.'
        ]
      }
    },
    {
      title: 'Format pakietu VXLAN-GPO (Group Policy Option), UDP 4789 oraz kodowanie pól VNI i SGT',
      designBrief:
        'Rozszyfruj każdy bit i bajt nagłówka data plane Cisco SD-Access VXLAN-GPO (`UDP 4789`), rozumiejąc, jak bity `G-bit`, `I-bit`, `D-bit`, `A-bit`, 16-bitowy TrustSec SGT (Group Policy ID) oraz 24-bitowy VNI łączą makro- i mikrosegmentację inline z pełną prędkością łącza.',
      overview:
        'Standardowy **RFC 7348 VXLAN** przenosi 24-bitowy **VNI** (makrosegmentacja: Virtual Network / Bridge Domain) w 8-bajtowym nagłówku nad **UDP destination port 4789**, pozostawiając 32 zarezerwowane bity nieużyte. Cisco SD-Access implementuje **VXLAN-GPO** (Group Policy Option, na podstawie `draft-smith-vxlan-group-policy`), wykorzystując te bity do osadzenia **16-bitowego TrustSec Scalable Group Tag (SGT)** tuż obok VNI! Eliminuje to potrzebę stosowania osobnych tagów inline Cisco Meta Data (`CMD`, EtherType `0x8909`) na łączach underlay fabryki — przenosząc *zarówno* tożsamość najemcy (VNI), jak i grupy bezpieczeństwa (SGT) w jednym nagłówku przyjaznym dla układów ASIC.',
      keyConcepts: [
        {
          term: 'Dokładny układ 8-bajtowego nagłówka VXLAN-GPO',
          detail: 'Bajt 0 (`Flags`): **Bit 0 = `G`** (`0x80`, Group Policy ID Present), **Bit 4 = `I`** (`0x08`, VNI Present) → Bajt 0 = **`0x88`**. Bajt 1 (`Flags`): **Bit 11 = `D`** (`0x10`, Donʼt Learn), **Bit 14 = `A`** (`0x02`, Policy Applied). Bajty 2–3 (16 bitów): **Group Policy ID = Source SGT**. Bajty 4–6 (24 bity): **VNI** (L3 VN IID lub L2 BD IID). Bajt 7: **Reserved (`0x00`)**.'
        },
        {
          term: 'D-Bit (Donʼt Learn) oraz A-Bit (Policy Applied)',
          detail: 'W SD-Access `D=1` sygnalizuje wyjściowemu przełącznikowi, aby nie wykonywał tradycyjnej nauki MAC w data plane dla wewnętrznego source MAC (nauką zajmuje się LISP w control plane). `A=1` oznacza, że **wyjściowe egzekwowanie SGACL zostało już wykonane na przełączniku wejściowym** (optymalizacja ingress enforcement), zapobiegając podwójnej ewaluacji polityki na wyjściowym VTEP — dokładne użycie bitów może się nieznacznie różnić w zależności od sprzętu/wersji draftu i IOS XE.'
        },
        {
          term: 'Port docelowy UDP 4789 i efemeryczny port źródłowy',
          detail: 'Zewnętrzny port docelowy UDP to zawsze **`4789`** (standard IANA RFC 7348). Zewnętrzny **port źródłowy** UDP to *nie* 4789, lecz hash (typowo efemeryczny `49152–65535`) z **5-krotki wewnętrznego pakietu**, dzięki czemu łącza underlay ECMP równomiernie rozkładają duże przepływy bez zmiany kolejności pakietów!'
        },
        {
          term: 'Dlaczego w VXLAN-GPO nie ma wewnętrznego tagu 802.1Q ani CMD',
          detail: 'Przed enkapsulacją wejściowy Fabric Edge **usuwa wewnętrzny FCS** i standardowo **usuwa wewnętrzny tag VLAN 802.1Q** (VNI identyfikuje już VN/BD). Ponieważ SGT leży bezpośrednio w bajtach 2–3 VXLAN-GPO, tranzytowe przełączniki underlay nie potrzebują **żadnego wsparcia sprzętowego dla TrustSec/SGT** — routują zwykłe pakiety IPv4/IPv6 UDP/4789!'
        }
      ],
      architectureDetails: [
        'Makro- i mikrosegmentacja w jednym nagłówku: przykład: laptop pracownika (`SGT 4`) w `CORP_VN` (`VNI 4099`) wysyłający HTTPS przez `FE-11` (`192.0.2.11`) do serwera na `FE-12` (`192.0.2.12`) tworzy: `Outer IP (192.0.2.11 → 192.0.2.12) | UDP (hash → 4789) | VXLAN-GPO (G=1, I=1, SGT=4, VNI=4099) | Inner Eth | Inner IP | TCP/443`.',
        'Uwaga o zgodności wersji draftu: różni dostawcy i starsze disektory Wiresharka oznaczają VXLAN-GPO jako **VXLAN-GBP** (Group-Based Policy). Upewnij się, że Twoja wersja Wiresharka poprawnie dekoduje `vxlan.flags.gbp` (`0x88`) zamiast zgłaszać „Reserved bits non-zero”!',
        'Warunek wstępny i ostrzeżenie o ryzyku: każdy pośredni przełącznik/router underlay między RLOC MUSI przekazywać `UDP 4789` bez modyfikacji z odpowiednim MTU (minimum `>= 1550` bajtów IPv4, zalecane `9100`). Firewalle underlay inspekcjonujące UDP/4789 lub normalizujące „zarezerwowane” bity VXLAN **po cichu wyzerują SGT**, łamiąc segmentację TrustSec!',
        'Deterministyczny rollback: weryfikuj integralność nagłówka `vxlan` przez nieinwazyjne przechwycenie SPAN/EPC przed obwinianiem ISE lub SGACL, ilekroć zdalne SGT pojawiają się jako `0` (`Unknown`).'
      ],
      cliTitles: [
        'Referencja bitowa VXLAN-GPO i dekoder Python (Simulated)',
        'Fabric Edge — inspekcja interfejsu enkapsulacji VXLAN i powiązania SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Dekoder Python wypisuje `G_bit_group_policy: True`, `I_bit_vni_present: True`, `group_policy_id_sgt: 4`, `vni: 4099`, `reserved_byte7: 0x00`. CLI potwierdza `Encapsulation: vxlan`, źródłowy RLOC `192.0.2.11` i lokalny SGT `4` przypisany do `10.10.20.15`.',
      comparisonTable: {
        title: 'Standardowy VXLAN (RFC 7348) vs Cisco SD-Access VXLAN-GPO',
        headers: ['Pole nagłówka', 'RFC 7348 VXLAN', 'SD-Access VXLAN-GPO'],
        rows: [
          ['Bajt 0 Flags', '`0x08` (tylko `I=1`)', '`0x88` (`G=1` + `I=1`)'],
          ['Bajt 1 Flags', '`0x00` (Reserved)', 'Wspiera `D` (Donʼt Learn) i `A` (Policy Applied)'],
          ['Bajty 2–3 (16 bitów)', 'Reserved (`0x0000`)', '**Group Policy ID (16-bitowy Source SGT)**'],
          ['Bajty 4–6 (24 bity)', '24-bitowy VNI', '24-bitowy VNI (= LISP IID)'],
          ['Bajt 7 (8 bitów)', 'Reserved (`0x00`)', 'Reserved (`0x00`)'],
          ['Wymóg SGT w underlay', 'Wymaga osobnego CMD `0x8909` lub SXP', '**Brak** — zwykły transport IP/UDP 4789!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Endpointy mają pełną łączność L3 w fabryce, lecz wyjściowe SGACL na Fabric Edge traktują cały zdalny ruch jako `SGT 0` (`Unknown`)',
          causes: [
            'Pośredni firewall/scrubbing usuwa lub zeruje bajty spoza RFC7348 oznaczone jako „zarezerwowane” wewnątrz UDP 4789.',
            'Skok spoza fabryki lub handoff Bordera usuwa VXLAN-GPO bez skonfigurowanego inline CMD (`0x8909`) ani mapowania SXP.'
          ],
          resolution: [
            'Wykonaj przechwytywanie pakietów na uplinku wyjściowego Edge i potwierdź `Flags Byte 0 = 0x88` (`G=1`) oraz niezerowe pole `Group Policy ID`.',
            'Wyłącz głęboką normalizację UDP/4789 na tranzytowych urządzeniach bezpieczeństwa; na handoffach Bordera zweryfikuj inline TrustSec CMD lub peering SXP z ISE/Fusion.'
          ]
        },
        {
          symptom: 'Starszy analizator pakietów oznacza każdą ramkę SD-Access jako „Malformed VXLAN Header / Reserved bits set”',
          causes: [
            'Starsza kompilacja Wiresharka lub sprzętowy tap parsuje jedynie RFC 7348 (`0x08`) i nie rozpoznaje `draft-smith-vxlan-group-policy` (`0x88`).'
          ],
          resolution: [
            'Zaktualizuj Wiresharka lub włącz dekodowanie disektora VXLAN-GBP w preferencjach; sprawdź surowe bajty `88 00 <SGT-16> <VNI-24> 00`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco SD-Access używa VXLAN-GPO zamiast zwykłego RFC 7348 VXLAN?',
          a: 'B1-B2: Standardowy VXLAN przenosi tylko identyfikator Virtual Network (VNI); VXLAN-GPO przenosi dodatkowo 16-bitowy TrustSec SGT w tym samym nagłówku. Szczegół poziomu Senior: osadzenie SGT w bajtach 2–3 (`G-bit = 1`, flagi `0x88`) eliminuje potrzebę stosowania przełączników tranzytowych świadomych TrustSec lub dodatkowych 8-bajtowych tagów L2 `CMD (0x8909)` w underlay — dowolny zwykły router IPv4/IPv6 przenoszący UDP/4789 dostarcza makrosegmentację (VNI) i mikrosegmentację (SGT) end-to-end.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakiej wartości bajtu oczekujesz w Bajcie 0 poprawnego nagłówka SD-Access VXLAN-GPO?',
          a: 'B1-B2: `0x88` — ponieważ ustawione są oba bity: Group Policy (`G`) i VNI Present (`I`). Szczegół poziomu Senior: standardowy RFC 7348 ustawia wyłącznie bit 4 (`I-bit = 0x08`). Ustawienie bitu 0 (`G-bit = 0x80`, sygnalizującego obecność Group Policy ID w bajtach 2–3) w połączeniu z `I-bit` daje `0x88`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest rola bitu `A-bit` (Policy Applied) w VXLAN-GPO?',
          a: 'B1-B2: Informuje przełącznik odbierający, że polityka bezpieczeństwa została już sprawdzona, więc nie musi jej weryfikować drugi raz. Szczegół poziomu Senior: gdy przełącznik wejściowy zna już docelowy SGT (np. z lokalnego powiązania/cache) i egzekwuje SGACL przed enkapsulacją, ustawienie `A=1` pozwala wyjściowemu przełącznikowi pominąć zbędne wyszukiwanie wyjściowego SGACL — oszczędzając cykle TCAM/potoku przy spójnej polityce.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zewnętrzny port źródłowy UDP jest losowany dla każdego przepływu, podczas gdy port docelowy jest stały (4789)?',
          a: 'B1-B2: Aby równokosztowe łącza underlay mogły rozkładać różne przepływy na wszystkie ścieżki bez zmiany kolejności pakietów w jednym przepływie. Szczegół poziomu Senior: ponieważ VXLAN opakowuje każdy przepływ wewnętrzny między tymi samymi loopbackami dwóch przełączników (te same `src IP`/`dst IP`) z `dst port 4789`, routery underlay przypięłyby 100% ruchu do jednego łącza ECMP bez entropii. Hashowanie wewnętrznej 5-krotki do efemerycznego portu źródłowego UDP zapewnia równomierny rozkład przy zachowaniu kolejności segmentów TCP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ręczne i pythonowe kodowanie/dekodowanie nagłówków VXLAN-GPO',
        objectives: [
          'Przeliczać szesnastkowe nagłówki VXLAN-GPO na dokładne flagi, SGT i VNI',
          'Natychmiast wykrywać błędy zerowania `SGT=0`'
        ],
        steps: [
          'Ręcznie zakoduj 8-bajtowy nagłówek VXLAN-GPO dla `G=1`, `I=1`, `D=0`, `A=1`, `SGT=18`, `VNI=4100` (`0x001004`).',
          'Zweryfikuj bajty szesnastkowe przy użyciu udostępnionej funkcji Python `decode_vxlan_gpo()`.',
          'Wyjaśnij, dlaczego routery tranzytowe rdzenia underlay (czyste przełączniki IP/IS-IS) nie wymagają żadnej konfiguracji TrustSec do zachowania `SGT=18`.'
        ]
      }
    }
  );

  // 12. sda5c4-vxlan-l2-flooding-bum-her
  regTopic(
    'cisco',
    'sda5c4-vxlan-l2-flooding-bum-her',
    {
      title: 'L2 Flooding, обробка ARP/BUM, придушення broadcast та Head-End Replication у SD-Access',
      designBrief:
        'Спроєктуйте ефективну обробку трафіку Broadcast, Unknown Unicast та Multicast (BUM) у фабриці SD-Access — порівнюючи стандартний режим LISP із придушенням ARP проти **Layer 2 Flooding** із **Head-End Replication (HER)** та **Underlay Multicast (ASM/SSM)**.',
      overview:
        'За замовчуванням Cisco SD-Access **вимикає широкомовний L2-флудинг**! Натомість комутатори Edge локально перехоплюють `ARP`-запити, опитують LISP Control Plane (L2/L3 IID) щодо цільового MAC/IP і або відповідають локально (ARP proxy/suppression), або розвʼязують тихо — зберігаючи фабрику чистою від широкомовних штормів. Проте специфічні корпоративні протоколи — застарілий Wake-on-LAN, mDNS/Bonjour, промислове виявлення OT/BACnet/PROFINET, тихі статичні хости або кластерні heartbeat — **потребують L2 BUM flooding**. Коли його вмикають для конкретної підмережі в Catalyst Center, SD-Access реплікує BUM-пакети між відповідними Fabric Edge через **Underlay Multicast** (краще на масштабі) або **Head-End Replication (HER)** (unicast-реплікація).',
      keyConcepts: [
        {
          term: 'Стандартний режим: придушення L2 broadcast (без флудингу)',
          detail: 'Без увімкненого L2 flooding комутатори Fabric Edge придушують широкомовний ARP, розвʼязуючи цілі через LISP (`L3 IID` IP → `MAC`) та відповідаючи локально клієнту. Unknown unicast відкидається локально (якщо не зареєстрований у LISP), різко зменшуючи широкомовний шум у кампусах на 500 комутаторів.'
        },
        {
          term: 'Head-End Replication (HER / вхідна реплікація)',
          detail: 'У режимі HER вхідний Fabric Edge робить `N` окремих unicast-копій VXLAN-GPO кожного BUM-кадру — по одній копії до *кожного* віддаленого RLOC Fabric Edge, що обслуговує ту саму підмережу! Це потребує **нуль multicast-маршрутизації underlay (PIM/MSDP)**, що просто для малих підмереж, але погано масштабується (`O(N)` вихідних копій на uplink на кожен broadcast-кадр).'
        },
        {
          term: 'Реплікація Underlay Multicast (PIM ASM / SSM)',
          detail: 'Коли L2 flooding працює поверх **Underlay Multicast**, вхідний Fabric Edge інкапсулює BUM-кадр **один раз** у виділену multicast-групу underlay (наприклад, `239.x.x.x` або SSM), дозволяючи маршрутизаторам ядра/розподілу реплікувати копії лише в гілки з активними отримувачами — критично для великих кампусів і multicast-відео/OT.'
        },
        {
          term: 'Ціна розтягування підмережі та гігієна broadcast-домену',
          detail: 'Увімкнення L2 flooding розтягує broadcast-домен однієї підмережі на кожен Edge-комутатор, де є хоча б ОДИН порт цього пулу. Обмежуйте L2 flooding суворо малими пулами OT/будівлі/принтерів — ніколи не вмикайте його сліпо на корпоративній Wi-Fi підмережі `/19` із 6 000 клієнтів!'
        }
      ],
      architectureDetails: [
        'Кількісна оцінка штрафу розгалуження HER: один широкомовний сплеск на 100 pps у підмережі, розтягнутій на 200 комутаторів Fabric Edge, змушує ASIC вхідного Edge відправити `100 × 199 = 19 900 pps` дубльованих unicast-пакетів VXLAN-GPO на свій uplink! Underlay multicast зменшує цю кількість зі `199` копій до **`1` копії**.',
        'Чому Catalyst Center автоматично налаштовує Underlay Multicast (LAN Automation): найкраща практика Cisco SD-Access віддає перевагу **нативному Underlay Multicast** (`PIM Sparse Mode` з Anycast-RP / SSM на ядрі/spine underlay) щоразу, коли потрібен L2 flooding або overlay multicast для >20–50 Edge-комутаторів.',
        'Передумова та попередження про ризик: увімкнення L2 Flooding на застарілій підмережі `/20` із балакучими NetBIOS/mDNS/ARP-клієнтами може наситити uplink-лінки доступу і завантажити CPU на кожному задіяному Fabric Edge. Завжди спочатку перевіряйте пороги **storm-control** на портах доступу.',
        'Детермінований відкат: вимкніть **Layer 2 Flooding** на ураженому пулі підмереж у Catalyst Center Host Onboarding (повертаючи стандартне ARP/LISP розвʼязання) одразу, якщо лічильники BUM PPS різко зросли після підключення пулу OT/legacy.'
      ],
      cliTitles: [
        'Fabric Edge — перевірка L2 Flooding, L2 IID та пірів HER / Multicast (Simulated)',
        'Fabric Edge — захист Storm Control на порту доступу та лічильники BUM (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. У режимі HER L2 IID містить список віддалених пір-RLOC (`192.0.2.12`, `.13`, `.14`) для unicast-розсилки; у режимі Underlay Multicast `show ip mroute` показує активне дерево multicast для `239.255.10.50`. Storm-control обмежує паразитні broadcast-сплески на рівні 5% пропускної здатності інтерфейсу.',
      comparisonTable: {
        title: 'Режими BUM-трафіку у Cisco SD-Access',
        headers: ['Режим', 'Вимоги до underlay', 'Копії на вхідному Edge', 'Найкращий сценарій'],
        rows: [
          ['**За замовчуванням (Flooding вимкнено)**', 'Лише unicast IP', '`0` (ARP розвʼязується через LISP)', 'Сучасний корпоративний IT, VoIP, Wi-Fi (default)'],
          ['**L2 Flood — HER**', 'Лише unicast IP (без PIM)', '`N - 1` unicast-копій', 'Малі пули OT/принтерів (<20 Edge-комутаторів)'],
          ['**L2 Flood — Multicast**', 'PIM-SM / SSM + RP в underlay', '`1` multicast-копія', 'Великий кампусний L2 flood, WoL, OT/BMS, IPTV']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Застарілий Wake-on-LAN або пакети виявлення автоматики будівель працюють між двома портами `FE-11`, але не доходять до `FE-12`',
          causes: [
            'Стандартний режим SD-Access **придушує L2 flooding** — широкомовні/link-local кадри виявлення ніколи не переходять через VXLAN до віддалених Edge.',
            'Якщо L2 flooding увімкнено через multicast, сусід PIM або RP в underlay між `FE-11` і `FE-12` не працює.'
          ],
          resolution: [
            'Перевірте, чи ввімкнено **Layer 2 Flooding** для цього пулу в Catalyst Center Host Onboarding.',
            'Якщо використовується multicast-транспорт, перевірте `show ip pim neighbor` та `show ip mroute` уздовж шляху spine/core underlay.'
          ]
        },
        {
          symptom: 'Uplink комутатора короткочасно насичується, а CPU підскакує щоразу, коли промисловий пристрій надсилає broadcast виявлення',
          causes: [
            'Підмережа розтягнута на 100+ Edge із **HER** (підсилення пакетів `O(N)`) замість underlay multicast.',
            'Відсутній `storm-control` на проблемному порту доступу.'
          ],
          resolution: [
            'Обмежте призначення підмережі меншою кількістю Edge або мігруйте транспорт L2 flooding на **Underlay Multicast (PIM)**.',
            'Застосуйте обмеження `storm-control broadcast/multicast` на шумних портах OT/IoT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи розсилає Cisco SD-Access широкомовні ARP-запити (flooding) по всій фабриці за замовчуванням?',
          a: 'B1-B2: Ні — L2 broadcast flooding вимкнено за замовчуванням для захисту мережі від широкомовних штормів. Детальніше рівня Senior: комутатори Fabric Edge перехоплюють ARP-запити, розвʼязують IP призначення через LISP control plane (`L3 IID`) і надсилають proxy/unicast ARP-відповідь напряму запитувачу. L2 flooding вмикається явно для окремого пулу IP лише для legacy/OT-протоколів або тихих хостів.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте Head-End Replication (HER) проти Underlay Multicast при ввімкненому L2 flooding.',
          a: 'B1-B2: HER надсилає окрему копію кожному іншому комутатору (просто, multicast не потрібен, велике навантаження на uplink); Underlay Multicast надсилає одну копію, а маршрутизатори ядра дублюють її (масштабовано, потрібен PIM). Детальніше рівня Senior: на 150 Fabric Edge HER перетворює кожен потік 1 000 pps broadcast у 149 000 pps на виході uplink вхідного комутатора. Underlay Multicast (`PIM-SM`/`SSM`) зберігає вихідне навантаження на рівні `1×` і чисто масштабується.',
          difficulty: 'Principal'
        },
        {
          q: 'Який прихований ризик має ввімкнення L2 flooding на великій корпоративній Wi-Fi підмережі?',
          a: 'B1-B2: Широкомовні пакети кожного активного пристрою копіюються на кожен комутатор, де існує ця Wi-Fi підмережа. Детальніше рівня Senior: увімкнення L2 flooding перетворює ізольований кампусний overlay назад на гігантський розтягнутий L2 broadcast-домен — зʼїдаючи смугу uplink, будячи сплячі бездротові клієнти (розряд батареї / витрата ефірного часу) та підсилюючи будь-який шторм broadcast чи ARP/mDNS на десятки кросових.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SD-Access іноді покладається на L2 flooding як обхідний шлях для тихих хостів зі статичними IP?',
          a: 'B1-B2: Тому що широкомовний ARP-запит доходить до кожного комутатора, будить мовчазний пристрій, щоб той відповів і зареєструвався у LISP. Детальніше рівня Senior: при вимкненому flooding статичний PLC, що не надсилає DHCP/GARP, не потрапляє до SISF/LISP. Увімкнення L2 flooding дозволяє віддаленим кадрам ARP Who-Has проходити через L2 IID на всі задіяні Edge — викликаючи ARP-відповідь, яка запускає вивчення SISF і реєстрацію `/32` у LISP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок підсилення HER проти реплікації Multicast',
        objectives: [
          'Оцінити накладні витрати uplink у PPS і Mbps для HER',
          'Рекомендувати стратегію флудингу для кожного профілю підмережі'
        ],
        steps: [
          'Обчисліть сумарні PPS і Mbps на uplink вхідного Edge (приймаючи 128-байтні кадри + 50B інкапсуляції VXLAN-GPO) для broadcast OT 500 pps на `8`, `50` та `250` Fabric Edge у режимах HER проти Underlay Multicast.',
          'Визначте, які 2 підмережі у типовому кампусі виправдовують L2 flooding, а які 2 мають тримати його ВИМКНЕНИМ.',
          'Напишіть перевірку `storm-control` для виявлення проблемних шумних портів.'
        ]
      }
    },
    {
      title: 'L2 Flooding, obsługa ARP/BUM, tłumienie broadcastów oraz Head-End Replication w SD-Access',
      designBrief:
        'Zaprojektuj wydajną obsługę ruchu Broadcast, Unknown Unicast i Multicast (BUM) w fabryce SD-Access — zestawiając domyślny tryb LISP z tłumieniem ARP wobec **Layer 2 Flooding** z **Head-End Replication (HER)** oraz **Underlay Multicast (ASM/SSM)**.',
      overview:
        'Domyślnie Cisco SD-Access **WYŁĄCZA zalewanie broadcastami L2**! Zamiast tego przełączniki Edge przechwytują zapytania `ARP` lokalnie, odpytują LISP Control Plane (L2/L3 IID) o docelowy MAC/IP i odpowiadają lokalnie (ARP proxy/suppression) lub rozwiązują po cichu — chroniąc fabrykę przed burzami rozgłoszeniowymi. Niemniej specyficzne protokoły firmowe — starszy Wake-on-LAN, mDNS/Bonjour, przemysłowe wykrywanie OT/BACnet/PROFINET, ciche statyczne hosty lub heartbeat klastrów — **wymagają L2 BUM flooding**. Po włączeniu dla konkretnej podsieci w Catalyst Center SD-Access replikuje pakiety BUM do uczestniczących Fabric Edge za pomocą **Underlay Multicast** (preferowane w dużej skali) albo **Head-End Replication (HER)** (replikacja unicast).',
      keyConcepts: [
        {
          term: 'Tryb domyślny: tłumienie broadcastu L2 (brak floodingu)',
          detail: 'Bez włączonego L2 flooding przełączniki Fabric Edge tłumią broadcastowy ARP, rozwiązując cele przez LISP (`L3 IID` IP → `MAC`) i odpowiadając klientowi lokalnie. Unknown unicast jest odrzucany lokalnie (o ile nie jest zarejestrowany w LISP), drastycznie ograniczając szum rozgłoszeniowy w kampusach na 500 przełączników.'
        },
        {
          term: 'Head-End Replication (HER / replikacja wejściowa)',
          detail: 'W trybie HER wejściowy Fabric Edge tworzy `N` osobnych unicastowych kopii VXLAN-GPO każdej ramki BUM — po jednej do *każdego* zdalnego RLOC Fabric Edge obsługującego tę samą podsieć! Nie wymaga to **żadnego routingu multicast w underlay (PIM/MSDP)**, co upraszcza małe podsieci, ale słabo się skaluje (`O(N)` kopii na uplink na każdą ramkę broadcast).'
        },
        {
          term: 'Replikacja Underlay Multicast (PIM ASM / SSM)',
          detail: 'Gdy L2 flooding działa nad **Underlay Multicast**, wejściowy Fabric Edge enkapsuluje ramkę BUM **raz** do dedykowanej grupy multicast underlay (np. `239.x.x.x` lub SSM), pozwalając routerom core/spine replikować kopie wyłącznie w gałęzie z aktywnymi odbiorcami — kluczowe w dużych kampusach oraz przy wideo multicast/OT.'
        },
        {
          term: 'Koszt rozciągania podsieci i higiena domeny rozgłoszeniowej',
          detail: 'Włączenie L2 flooding rozciąga domenę rozgłoszeniową pojedynczej podsieci na każdy przełącznik Edge mający choćby JEDEN port w tej puli. Ograniczaj L2 flooding ściśle do małych pul OT/budynku/drukarek — nigdy nie włączaj go ślepo na firmowej podsieci Wi-Fi `/19` dla 6 000 klientów!'
        }
      ],
      architectureDetails: [
        'Kwantyfikacja narzutu replikacji HER: pojedynczy impuls broadcast 100 pps w podsieci rozciągniętej na 200 przełączników Fabric Edge zmusza ASIC wejściowego Edge do wysłania `100 × 199 = 19 900 pps` powielonych pakietów unicast VXLAN-GPO na uplink! Underlay multicast redukuje to ze `199` kopii do **`1` kopii**.',
        'Dlaczego Catalyst Center konfiguruje Underlay Multicast automatycznie (LAN Automation): najlepsza praktyka Cisco SD-Access preferuje **natywny Underlay Multicast** (`PIM Sparse Mode` z Anycast-RP / SSM w core/spine underlay) zawsze, gdy L2 flooding lub multicast overlay obejmuje >20–50 przełączników Edge.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie L2 Flooding na starszej podsieci `/20` pełnej głośnych klientów NetBIOS/mDNS/ARP może wysycić uplinki dostępowe i obciążyć CPU na każdym uczestniczącym Fabric Edge. Zawsze najpierw zweryfikuj progi **storm-control** na portach dostępowych.',
        'Deterministyczny rollback: wyłącz **Layer 2 Flooding** na dotkniętej puli podsieci w Catalyst Center Host Onboarding (przywracając domyślne rozwiązywanie ARP/LISP) natychmiast po zauważeniu skoku liczników BUM PPS.'
      ],
      cliTitles: [
        'Fabric Edge — weryfikacja L2 Flooding, L2 IID oraz peerów HER / Multicast (Simulated)',
        'Fabric Edge — ochrona Storm Control portu dostępowego i liczniki BUM (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. W trybie HER L2 IID wymienia zdalne peer RLOC (`192.0.2.12`, `.13`, `.14`) dla replikacji unicast; w trybie Underlay Multicast `show ip mroute` pokazuje aktywne drzewo multicast dla `239.255.10.50`. Storm-control ogranicza niepożądane impulsy broadcast do 5% przepustowości interfejsu.',
      comparisonTable: {
        title: 'Tryby ruchu BUM w Cisco SD-Access',
        headers: ['Tryb', 'Wymóg underlay', 'Kopie na wejściowym Edge', 'Najlepszy scenariusz'],
        rows: [
          ['**Domyślny (Flooding wyłączony)**', 'Wyłącznie unicast IP', '`0` (ARP rozwiązywane przez LISP)', 'Nowoczesne IT firmowe, VoIP, Wi-Fi (default)'],
          ['**L2 Flood — HER**', 'Wyłącznie unicast IP (bez PIM)', '`N - 1` kopii unicast', 'Małe pule OT/drukarek (<20 przełączników Edge)'],
          ['**L2 Flood — Multicast**', 'PIM-SM / SSM + RP w underlay', '`1` kopia multicast', 'Duży kampusowy L2 flood, WoL, OT/BMS, IPTV']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Starszy Wake-on-LAN lub pakiety wykrywania automatyki budynkowej działają między dwoma portami na `FE-11`, ale nie docierają do `FE-12`',
          causes: [
            'Domyślny tryb SD-Access **tłumi L2 flooding** — ramki broadcast/link-local wykrywania nigdy nie przechodzą przez VXLAN do zdalnych Edge.',
            'Jeśli L2 flooding działa po multicast, sąsiad PIM lub RP w underlay między `FE-11` i `FE-12` nie działa.'
          ],
          resolution: [
            'Sprawdź, czy pula ma włączony **Layer 2 Flooding** w Catalyst Center Host Onboarding.',
            'Przy transporcie multicast zweryfikuj `show ip pim neighbor` oraz `show ip mroute` na ścieżce spine/core underlay.'
          ]
        },
        {
          symptom: 'Uplink przełącznika chwilowo się wysyca i rośnie CPU za każdym razem, gdy urządzenie przemysłowe wysyła rozgłoszenia wykrywania',
          causes: [
            'Podsieć rozciągnięta na 100+ Edge z użyciem **HER** (wzmocnienie pakietów `O(N)`) zamiast underlay multicast.',
            'Brak `storm-control` na głośnym porcie dostępowym.'
          ],
          resolution: [
            'Ogranicz przypisanie podsieci do mniejszej liczby przełączników Edge lub przenieś transport L2 flooding na **Underlay Multicast (PIM)**.',
            'Zastosuj limity `storm-control broadcast/multicast` na głośnych portach OT/IoT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy Cisco SD-Access domyślnie zalewa całą fabrykę broadcastami ARP?',
          a: 'B1-B2: Nie — zalewanie broadcastami L2 jest domyślnie wyłączone w celu ochrony sieci przed burzami rozgłoszeniowymi. Szczegół poziomu Senior: przełączniki Fabric Edge przechwytują żądania ARP, rozwiązują docelowe IP przez LISP control plane (`L3 IID`) i odsyłają odpowiedź proxy/unicast ARP bezpośrednio do pytającego. L2 flooding jest opcjonalny per pula IP wyłącznie dla starszych protokołów OT lub cichych hostów.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj Head-End Replication (HER) względem Underlay Multicast przy włączonym L2 flooding.',
          a: 'B1-B2: HER wysyła osobną kopię do każdego innego przełącznika (proste, nie wymaga multicastu, duże obciążenie uplinka); Underlay Multicast wysyła jedną kopię, a routery rdzenia ją powielają (skalowalne, wymaga PIM). Szczegół poziomu Senior: na 150 Fabric Edge HER mnoży każdy strumień broadcast 1 000 pps do 149 000 pps opuszczających uplink wejściowego przełącznika. Underlay Multicast (`PIM-SM`/`SSM`) utrzymuje obciążenie wyjściowe na poziomie `1×` i czysto się skaluje.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ukryte ryzyko wiąże się z włączeniem L2 flooding na dużej firmowej podsieci Wi-Fi?',
          a: 'B1-B2: Pakiety rozgłoszeniowe każdego głośnego urządzenia są kopiowane na każdy przełącznik, gdzie istnieje ta podsieć Wi-Fi. Szczegół poziomu Senior: włączenie L2 flooding zamienia odizolowany overlay kampusowy z powrotem w gigantyczną rozciągniętą domenę rozgłoszeniową L2 — zjadając pasmo uplinków, wybudzając uśpione klienty bezprzewodowe (zużycie baterii / czasu antenowego) i potęgując każdą burzę broadcast lub ARP/mDNS na dziesiątki szaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego SD-Access bywa konfigurowany z L2 flooding jako obejście dla cichych hostów ze statycznym IP?',
          a: 'B1-B2: Ponieważ broadcastowy ARP dociera do każdego przełącznika i budzi ciche urządzenie, żeby odpowiedziało i zarejestrowało się w LISP. Szczegół poziomu Senior: przy wyłączonym floodingu statyczny PLC nie wysyłający DHCP/GARP nigdy nie trafia do SISF/LISP. Włączenie L2 flooding pozwala zdalnym ramkom ARP Who-Has przechodzić przez L2 IID do wszystkich uczestniczących Edge — wywołując odpowiedź ARP uruchamiającą naukę SISF i rejestrację `/32` w LISP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalkulacja wzmocnienia HER vs replikacji Multicast',
        objectives: [
          'Policz narzut PPS i Mbps na uplinku dla HER',
          'Zarekomenduj strategię floodingu dla profilu podsieci'
        ],
        steps: [
          'Oblicz łączny ruch PPS i Mbps na uplinku wejściowego Edge (przyjmując ramki 128 B + 50B enkapsulacji VXLAN-GPO) dla broadcastu OT 500 pps na `8`, `50` i `250` Fabric Edge w trybie HER vs Underlay Multicast.',
          'Wskaż, które 2 podsieci w typowym kampusie uzasadniają L2 flooding, a które 2 muszą mieć go WYŁĄCZONY.',
          'Przygotuj weryfikację `storm-control` wykrywającą głośne porty.'
        ]
      }
    }
  );

  // 13. sda5c4-vxlan-mtu-overhead-budgeting
  regTopic(
    'cisco',
    'sda5c4-vxlan-mtu-overhead-budgeting',
    {
      title: 'Точне бюджетування MTU та накладних витрат: Ethernet + 802.1Q + VXLAN-GPO + Outer IPv4/IPv6 + CMD/MACsec/IPsec',
      designBrief:
        'Розраховуйте накладні витрати інкапсуляції з точністю до байта для кожної комбінації underlay SD-Access (IPv4 проти IPv6), внутрішнього тегування 802.1Q, опційного TrustSec CMD (`0x8909`), IEEE 802.1AE MACsec та WAN IPsec — і безпечно налаштовуйте уніфікований `system mtu 9100` на Catalyst 9000.',
      overview:
        'Кожен пакет overlay SD-Access загортає повний внутрішній Ethernet-кадр усередину **VXLAN-GPO + Outer UDP + Outer IP**. Це означає, що стандартний `1500`-байтний IP-пакет кінцевої точки миттєво перевищує типовий `1500`-байтний лінк underlay! Якщо хоча б ОДИН транзитний транк, лінк ядра, радіорелейний проліт чи інтерфейс міжмережевого екрана працює з `MTU 1500`, SD-Access ламається з підступними **чорними дірами PMTUD** (пінги працюють, банер SSH видно, TLS/HTTPS зависає!). Інженери рівня Principal бюджетують **кожен байт явно** — розрізняючи **IP MTU** (корисне навантаження L3) та **L2 Wire Frame Size** (включаючи заголовок Ethernet, 802.1Q, CMD, MACsec SecTAG/ICV і FCS).',
      keyConcepts: [
        {
          term: 'Базові накладні витрати SD-Access (IPv4 underlay = +50 байт)',
          detail: 'Відштовхуючись від внутрішнього IP-навантаження `1500 B`: внутрішній заголовок Ethernet (`14 B`, DMAC 6 + SMAC 6 + EtherType 2; внутрішній FCS видаляється!) + VXLAN-GPO (`8 B`) + Outer UDP (`8 B`) + Outer IPv4 (`20 B`, без опцій) = **разом `50 байт`** → мінімальний зовнішній **IP MTU = `1550 байт`**. Якщо зберігається внутрішній тег `802.1Q` (`+4 B`), мінімум стає **`1554 байт`**.'
        },
        {
          term: 'Накладні витрати IPv6 underlay (+70 байт)',
          detail: 'Заміна `20 B` заголовка Outer IPv4 на `40 B` Outer IPv6 додає `+20 B`: `14 + 8 + 8 + 40 =` **`70 байт`** → мінімальний зовнішній **IP MTU = `1570 байт`** (`1574 байт` із внутрішнім `802.1Q`). Ніколи не забувайте про це під час міграції underlay SD-Access на IPv6!'
        },
        {
          term: 'Опційні заголовки безпеки: CMD (+8B), MACsec (+32B), IPsec (+52–88B)',
          detail: '**TrustSec CMD (`0x8909`)** на нефабричних inline-хопах додає **`8 B`** (`2B` EtherType + `1B` Ver + `1B` Len + `2B` OptType + `2B` SGT). **MACsec (802.1AE GCM-AES)** додає **`32 B`** у дроті (`16 B` SecTAG із `8 B` SCI + `16 B` ICV; `24 B` без SCI). **IPsec Tunnel Mode** на транзиті Border/WAN додає **`~52 B` (фіксований AES-GCM)** до **`~73–88 B`** (CBC+HMAC+padding+NAT-T).'
        },
        {
          term: 'Золотий стандарт Catalyst 9000: `system mtu 9100`',
          detail: 'CVD Cisco SD-Access стандартизує **`system mtu 9100`** (underlay **IP MTU = 9100**, глобальний L2 MTU комутатора `9100` або `9198` на окремих платформах C9500/C9600 — завжди перевіряйте максимум платформи!). Значення `9100` залишає величезний запас для VXLAN-GPO, IPv6, MPLS/SR, MACsec, IPsec ТА наскрізних jumbo-кадрів за потреби.'
        }
      ],
      architectureDetails: [
        'IP MTU проти L2 Wire Frame Size (не плутайте їх!): для внутрішнього IP-пакета `1500 B` поверх IPv4 underlay SD-Access: **Outer IP MTU = `1550 B`**; **Outer L2 Wire Frame (без тегу + FCS) = `1550 + 14 + 4 = 1568 B`**; додайте зовнішній `802.1Q` (`+4 B`) = `1572 B`; додайте `MACsec w/ SCI` (`+32 B`) = **`1604 B` у дроті**!',
        'Найгірший складений приклад (IPv6 underlay + внутрішній 802.1Q + VXLAN-GPO + зовнішній 802.1Q + MACsec + FCS): `1500 + 4 (in-dot1q) + 14 (in-Eth) + 8 (VXLAN-GPO) + 8 (UDP) + 40 (IPv6) + 14 (out-Eth) + 4 (out-dot1q) + 32 (MACsec) + 4 (FCS) =` **`1628 байт` у дроті** (без preamble/IFG).',
        'Передумова та попередження про ризик: зміна `system mtu` на Catalyst 9300/9200/9500 впливає на **суміжності L2/маршрутизації** (зокрема невідповідність MTU **OSPF ExStart/Exchange** і відкидання **IS-IS padded Hello**!). Змінюйте MTU симетрично на обох кінцях кожного лінку underlay у заплановане вікно обслуговування.',
        'Детермінований відкат: зафіксуйте `show system mtu`, `show ip ospf neighbor` та `show isis neighbors` на кожному хопі до збільшення MTU; якщо сусід IGP застряг у `EXSTART` або губить Hello, відновіть узгодженість на інтерфейсі (`no ip mtu` / базова конфігурація) або використайте `ip ospf mtu-ignore` ЛИШЕ як тимчасовий аварійний міст — ніколи як постійне рішення.'
      ],
      cliTitles: [
        'Catalyst 9000 — налаштування та перевірка underlay MTU 9100 (Simulated)',
        'Python 3.15 — точний калькулятор накладних витрат і розміру кадру SD-Access (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `ping 192.0.2.12 source Loopback0 size 9100 df-bit` проходить 5/5 (100%), а Python виводить: IPv4 baseline `min_ip_mtu: 1550` (`wire: 1568`), IPv6 baseline `min_ip_mtu: 1570` (`wire: 1588`), IPv4+dot1q+MACsec `min_ip_mtu: 1554` (`wire: 1608`), IPv6+MACsec+IPsec `min_ip_mtu: 1626` (`wire: 1676`).',
      comparisonTable: {
        title: 'Точна матриця накладних витрат MTU для SD-Access (внутрішнє IP-навантаження 1500 B)',
        headers: ['Профіль стека', 'IP-накладні витрати', 'Мін. зовнішній IP MTU', 'Повний кадр у дроті (з FCS)'],
        rows: [
          ['IPv4 underlay + VXLAN-GPO (стандарт)', '`+50 B`', '`1550 B`', '`1568 B` (без тегу) / `1572 B` (зовнішній 802.1Q)'],
          ['IPv4 + внутрішній 802.1Q + VXLAN-GPO', '`+54 B`', '`1554 B`', '`1572 B` (без тегу) / `1576 B` (зовнішній 802.1Q)'],
          ['IPv6 underlay + VXLAN-GPO', '`+70 B`', '`1570 B`', '`1588 B` (без тегу) / `1592 B` (зовнішній 802.1Q)'],
          ['IPv4 + VXLAN-GPO + TrustSec CMD (`0x8909`)', '`+50 B` (IP) / `+8 B` (L2)', '`1550 B`', '`1576 B` (примітка: CMD не потрібен на лінках фабрики)'],
          ['IPv4 + VXLAN-GPO + MACsec (802.1AE з SCI)', '`+50 B` (IP) / `+32 B` (L2)', '`1550 B`', '`1600 B` (`1604 B` із зовнішнім 802.1Q)'],
          ['IPv4 + VXLAN-GPO + IPsec AES-GCM (Border/WAN)', '`~106 B`', '`~1606 B`', '`~1624 B` (без урахування змінного padding)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Суміжності OSPF між двома комутаторами фабрики застрягають у `EXSTART/EXCHANGE` одразу після зміни `system mtu 9100`',
          causes: [
            'Один кінець лінку underlay оновився до `MTU 9100`, тоді як інтерфейс піра залишився на `1500` (або `9000` проти `9100`).'
          ],
          resolution: [
            'Порівняйте `show interfaces <intf> | include MTU` на обох кінцях; вирівняйте обидва інтерфейси ідентично на `9100`.',
            'Переконайтеся, що `show ip ospf neighbor` досягає `FULL` без постійної опори на `ip ospf mtu-ignore`.'
          ]
        },
        {
          symptom: 'Операторський dark-fiber або канал Metro-E underlay пропускає пінг `1500` байт, але тихо відкидає пакети `1550` байт із `df-bit`',
          causes: [
            'Провайдерський канал Ethernet має стелю baby-giant `1522` або `1548` — замало для `1568 B` кадрів SD-Access у дроті!'
          ],
          resolution: [
            'Виконайте бінарний пошук точної стелі через `ping <peer> source Loopback0 size <X> df-bit` (наприклад, `1548`, `1550`, `1560`).',
            'Попросіть оператора підняти L2 MTU порту/EVC до `>= 1600` (в ідеалі `9198`+) — або зменште overlay TCP MSS / внутрішній IP MTU лише як тимчасове полегшення.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Розкладіть точні 50 байт накладних витрат інкапсуляції, які додає Cisco SD-Access поверх IPv4 underlay.',
          a: 'B1-B2: Внутрішній Ethernet (14 B) + VXLAN-GPO (8 B) + зовнішній UDP (8 B) + зовнішній IPv4 (20 B) = 50 байт. Детальніше рівня Senior: памʼятайте, що внутрішній **4-байтний Ethernet FCS видаляється** перед інкапсуляцією (зовнішній кадр отримує новий FCS). Тому внутрішній IP-пакет `1500 B` потребує зовнішнього **IP MTU `1550 B`** (`1568 B` у дроті разом із зовнішнім Ethernet `14 B` + FCS `4 B`, або `1572 B` із зовнішнім `802.1Q`).',
          difficulty: 'Principal'
        },
        {
          q: 'Як перехід underlay SD-Access з IPv4 на IPv6 змінює мінімальний IP MTU underlay?',
          a: 'B1-B2: Він додає 20 додаткових байт, піднімаючи мінімальний IP MTU із 1550 до 1570 байт. Детальніше рівня Senior: зовнішній IPv6 використовує фіксований `40 B` заголовок замість `20 B` IPv4, роблячи витрати інкапсуляції `14 + 8 + 8 + 40 = 70 B`. Додавання внутрішнього тегу 802.1Q піднімає IP MTU до `1574 B` (плюс зовнішній Ethernet/802.1Q/MACsec у дроті).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Cisco рекомендує `system mtu 9100` у SD-Access замість того, щоб виставити рівно `1550`?',
          a: 'B1-B2: Щоб залишити достатній запас для додаткових заголовків (IPv6, MACsec, IPsec, внутрішні теги VLAN) і jumbo-застосунків без майбутніх збоїв. Детальніше рівня Senior: жорстке бюджетування рівно `1550` не лишає жодного запасу, коли пізніше вмикають IPv6 underlay (`+20 B`), внутрішній `dot1q` (`+4 B`), WAN IPsec (`+52–88 B`) чи медичні/сховищні jumbo-кадри. Уніфікація `9100` на лінках Catalyst 9000 прибирає постійну гонитву за MTU.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи додає ввімкнення inline TrustSec CMD (`0x8909`) 8 байт на кожному лінку всередині фабрики SD-Access?',
          a: 'B1-B2: Зазвичай ні — тому що SD-Access уже несе SGT усередині VXLAN-GPO, тож CMD не додається на лінках underlay. Детальніше рівня Senior: CMD (`8 B`: EtherType `0x8909` + Ver + Len + OptType + SGT) використовується на **не-VXLAN** inline-лінках TrustSec (наприклад, Border-to-Fusion або застарілі хопи distribution-to-access). Усередині фабрики байти 2–3 VXLAN-GPO переносять 16-бітний SGT без жодних додаткових витрат у дроті.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Повний аркуш бюджету MTU для SD-Access',
        objectives: [
          'Обчислити IP MTU та розмір кадру в дроті для 4 профілів безпеки/транспорту',
          'Виявити `EXSTART` і ліміти операторського baby-giant'
        ],
        steps: [
          'Використайте `sda_mtu_budget()` для перевірки підсумків байт для: (a) IPv4 baseline, (b) IPv6 baseline, (c) IPv4 + внутрішній 802.1Q + зовнішній 802.1Q + MACsec, (d) IPv4 + WAN IPsec AES-GCM.',
          'Поясніть, чому провайдер, що заявляє «L2 MTU 1550 байт», **НЕ** забезпечує достатнього розміру для внутрішнього IP-пакета `1500 B` поверх IPv4 SD-Access (підказка: `1568 B`!).',
          'Визначте найбезпечніший розмір тесту `ping df-bit`, що доводить наскрізну відповідність для IPv6 underlay + MACsec.'
        ]
      }
    },
    {
      title: 'Dokładne budżetowanie MTU i narzutu: Ethernet + 802.1Q + VXLAN-GPO + Outer IPv4/IPv6 + CMD/MACsec/IPsec',
      designBrief:
        'Obliczaj narzut enkapsulacji co do bajta dla każdej kombinacji underlay SD-Access (IPv4 vs IPv6), wewnętrznego tagowania 802.1Q, opcjonalnego TrustSec CMD (`0x8909`), IEEE 802.1AE MACsec i WAN IPsec — oraz bezpiecznie konfiguruj ujednolicony `system mtu 9100` na Catalyst 9000.',
      overview:
        'Każdy pakiet overlay SD-Access opakowuje pełną wewnętrzną ramkę Ethernet wewnątrz **VXLAN-GPO + Outer UDP + Outer IP**. Oznacza to, że standardowy `1500`-bajtowy pakiet IP endpointa natychmiast przekracza domyślne `1500`-bajtowe łącze underlay! Jeśli choćby JEDEN tranzytowy trunk, link rdzenia, radiolinia lub interfejs firewalla działa z `MTU 1500`, SD-Access psuje się z podstępnymi **czarnymi dziurami PMTUD** (pingi przechodzą, baner SSH się pojawia, TLS/HTTPS wisi!). Inżynierowie Principal budżetują **każdy bajt jawnie** — odróżniając **IP MTU** (payload L3) od **L2 Wire Frame Size** (włącznie z nagłówkiem Ethernet, 802.1Q, CMD, MACsec SecTAG/ICV oraz FCS).',
      keyConcepts: [
        {
          term: 'Bazowy narzut enkapsulacji SD-Access (IPv4 underlay = +50 bajtów)',
          detail: 'Startując od wewnętrznego payloadu IP `1500 B`: wewnętrzny nagłówek Ethernet (`14 B`, DMAC 6 + SMAC 6 + EtherType 2; wewnętrzny FCS jest usuwany!) + VXLAN-GPO (`8 B`) + Outer UDP (`8 B`) + Outer IPv4 (`20 B`, bez opcji) = **łącznie `50 bajtów`** → minimalny zewnętrzny **IP MTU = `1550 bajtów`**. Jeśli zachowany jest wewnętrzny tag `802.1Q` (`+4 B`), minimum rośnie do **`1554 bajtów`**.'
        },
        {
          term: 'Narzut enkapsulacji IPv6 underlay (+70 bajtów)',
          detail: 'Zastąpienie `20 B` nagłówka Outer IPv4 nagłówkiem `40 B` Outer IPv6 dodaje `+20 B`: `14 + 8 + 8 + 40 =` **`70 bajtów`** → minimalny zewnętrzny **IP MTU = `1570 bajtów`** (`1574 bajty` z wewnętrznym `802.1Q`). Nigdy o tym nie zapominaj podczas migracji underlay SD-Access do IPv6!'
        },
        {
          term: 'Opcjonalne nagłówki bezpieczeństwa: CMD (+8B), MACsec (+32B), IPsec (+52–88B)',
          detail: '**TrustSec CMD (`0x8909`)** na niefabrycznych skokach inline dodaje **`8 B`** (`2B` EtherType + `1B` Ver + `1B` Len + `2B` OptType + `2B` SGT). **MACsec (802.1AE GCM-AES)** dodaje **`32 B`** w przewodzie (`16 B` SecTAG z `8 B` SCI + `16 B` ICV; `24 B` bez SCI). **IPsec Tunnel Mode** na tranzycie Border/WAN dodaje **`~52 B` (stały AES-GCM)** do **`~73–88 B`** (CBC+HMAC+padding+NAT-T).'
        },
        {
          term: 'Złoty standard Catalyst 9000: `system mtu 9100`',
          detail: 'CVD Cisco SD-Access standaryzuje **`system mtu 9100`** (underlay **IP MTU = 9100**, globalny L2 MTU przełącznika `9100` lub `9198` na wybranych platformach C9500/C9600 — zawsze sprawdzaj maksimum platformy!). Ustawienie `9100` zostawia ogromny zapas dla VXLAN-GPO, IPv6, MPLS/SR, MACsec, IPsec ORAZ ramek jumbo end-to-end tam, gdzie są potrzebne.'
        }
      ],
      architectureDetails: [
        'IP MTU vs L2 Wire Frame Size (nie myl tych wartości!): dla wewnętrznego pakietu IP `1500 B` nad IPv4 underlay SD-Access: **Outer IP MTU = `1550 B`**; **Outer L2 Wire Frame (bez tagu + FCS) = `1550 + 14 + 4 = 1568 B`**; dodaj zewnętrzny `802.1Q` (`+4 B`) = `1572 B`; dodaj `MACsec w/ SCI` (`+32 B`) = **`1604 B` w przewodzie**!',
        'Najgorszy złożony przypadek (IPv6 underlay + wewnętrzny 802.1Q + VXLAN-GPO + zewnętrzny 802.1Q + MACsec + FCS): `1500 + 4 (in-dot1q) + 14 (in-Eth) + 8 (VXLAN-GPO) + 8 (UDP) + 40 (IPv6) + 14 (out-Eth) + 4 (out-dot1q) + 32 (MACsec) + 4 (FCS) =` **`1628 bajtów` łącznie w przewodzie** (bez preambuły/IFG).',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana `system mtu` na Catalyst 9300/9200/9500 wpływa na **sąsiedztwa L2/routingu** (szczególnie niezgodność MTU **OSPF ExStart/Exchange** i odrzucanie **IS-IS padded Hello**!). Zmieniaj MTU symetrycznie na obu końcach każdego łącza underlay w zaplanowanym oknie serwisowym.',
        'Deterministyczny rollback: zapisz `show system mtu`, `show ip ospf neighbor` oraz `show isis neighbors` na każdym skoku przed podniesieniem MTU; jeśli sąsiad IGP utknie w `EXSTART` lub odrzuca Hello, wycofaj zmianę na niezgodnym łączu (`no ip mtu` / przywrócenie wartości bazowej) albo użyj `ip ospf mtu-ignore` WYŁĄCZNIE jako tymczasowego mostu awaryjnego — nigdy na stałe.'
      ],
      cliTitles: [
        'Catalyst 9000 — konfiguracja i weryfikacja underlay MTU 9100 (Simulated)',
        'Python 3.15 — dokładny kalkulator narzutu i rozmiaru ramki SD-Access (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `ping 192.0.2.12 source Loopback0 size 9100 df-bit` przechodzi 5/5 (100%), a Python wypisuje: IPv4 baseline `min_ip_mtu: 1550` (`wire: 1568`), IPv6 baseline `min_ip_mtu: 1570` (`wire: 1588`), IPv4+dot1q+MACsec `min_ip_mtu: 1554` (`wire: 1608`), IPv6+MACsec+IPsec `min_ip_mtu: 1626` (`wire: 1676`).',
      comparisonTable: {
        title: 'Dokładna macierz narzutu MTU dla SD-Access (wewnętrzny payload IP 1500 B)',
        headers: ['Profil stosu', 'Narzut IP', 'Min. zewnętrzny IP MTU', 'Pełna ramka w przewodzie (z FCS)'],
        rows: [
          ['IPv4 underlay + VXLAN-GPO (standard)', '`+50 B`', '`1550 B`', '`1568 B` (bez tagu) / `1572 B` (zewnętrzny 802.1Q)'],
          ['IPv4 + wewnętrzny 802.1Q + VXLAN-GPO', '`+54 B`', '`1554 B`', '`1572 B` (bez tagu) / `1576 B` (zewnętrzny 802.1Q)'],
          ['IPv6 underlay + VXLAN-GPO', '`+70 B`', '`1570 B`', '`1588 B` (bez tagu) / `1592 B` (zewnętrzny 802.1Q)'],
          ['IPv4 + VXLAN-GPO + TrustSec CMD (`0x8909`)', '`+50 B` (IP) / `+8 B` (L2)', '`1550 B`', '`1576 B` (uwaga: CMD zbędne na łączach fabryki)'],
          ['IPv4 + VXLAN-GPO + MACsec (802.1AE z SCI)', '`+50 B` (IP) / `+32 B` (L2)', '`1550 B`', '`1600 B` (`1604 B` z zewnętrznym 802.1Q)'],
          ['IPv4 + VXLAN-GPO + IPsec AES-GCM (Border/WAN)', '`~106 B`', '`~1606 B`', '`~1624 B` (bez zmienności paddingu)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedztwa OSPF między dwoma przełącznikami fabryki utykają w `EXSTART/EXCHANGE` tuż po zmianie `system mtu 9100`',
          causes: [
            'Jeden koniec łącza underlay zaktualizowano do `MTU 9100`, podczas gdy interfejs peera pozostał na `1500` (albo `9000` vs `9100`).'
          ],
          resolution: [
            'Porównaj `show interfaces <intf> | include MTU` na obu końcach i ustaw oba interfejsy identycznie na `9100`.',
            'Potwierdź dojście `show ip ospf neighbor` do stanu `FULL` bez polegania na stałe na `ip ospf mtu-ignore`.'
          ]
        },
        {
          symptom: 'Operatorskie łącze dark-fiber lub Metro-E underlay przepuszcza ping `1500` bajtów, ale cicho odrzuca pakiety `1550` bajtów z `df-bit`',
          causes: [
            'Łącze Ethernet dostawcy wymusza limit baby-giant `1522` lub `1548` — za mało dla `1568 B` ramek SD-Access w przewodzie!'
          ],
          resolution: [
            'Wykonaj wyszukiwanie binarne dokładnego limitu przez `ping <peer> source Loopback0 size <X> df-bit` (np. `1548`, `1550`, `1560`).',
            'Poproś operatora o podniesienie L2 MTU EVC/portu do `>= 1600` (optymalnie `9198`+) — albo ogranicz TCP MSS / wewnętrzny IP MTU jedynie tymczasowo.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Rozbij dokładne 50 bajtów narzutu enkapsulacji dodawanego przez Cisco SD-Access w underlay IPv4.',
          a: 'B1-B2: Wewnętrzny Ethernet (14 B) + VXLAN-GPO (8 B) + zewnętrzny UDP (8 B) + zewnętrzny IPv4 (20 B) = 50 bajtów. Szczegół poziomu Senior: pamiętaj, że wewnętrzny **4-bajtowy FCS Ethernet jest usuwany** przed enkapsulacją (zewnętrzna ramka otrzymuje nowy FCS). Dlatego wewnętrzny pakiet IP `1500 B` wymaga zewnętrznego **IP MTU `1550 B`** (`1568 B` w przewodzie włącznie z zewnętrznym Ethernetem `14 B` + FCS `4 B` lub `1572 B` z zewnętrznym `802.1Q`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zmiana underlay SD-Access z IPv4 na IPv6 wpływa na minimalny IP MTU underlay?',
          a: 'B1-B2: Dodaje 20 dodatkowych bajtów, podnosząc minimalny IP MTU z 1550 do 1570 bajtów. Szczegół poziomu Senior: zewnętrzny IPv6 ma stały `40 B` nagłówek zamiast `20 B` IPv4, co daje narzut `14 + 8 + 8 + 40 = 70 B`. Dodanie wewnętrznego tagu 802.1Q zwiększa IP MTU do `1574 B` (plus zewnętrzny Ethernet/802.1Q/MACsec w przewodzie).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco zaleca `system mtu 9100` w całym SD-Access zamiast ustawiania dokładnie `1550`?',
          a: 'B1-B2: Aby zostawić duży zapas na dodatkowe nagłówki (IPv6, MACsec, IPsec, wewnętrzne tagi VLAN) i aplikacje jumbo bez przyszłych awarii. Szczegół poziomu Senior: ciasny budżet dokładnie `1550` nie daje marginesu, gdy później włączysz IPv6 underlay (`+20 B`), wewnętrzny `dot1q` (`+4 B`), WAN IPsec (`+52–88 B`) lub ramki jumbo medyczne/storage. Standaryzacja `9100` na łączach Catalyst 9000 kończy doraźne gonienie za MTU.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy włączenie inline TrustSec CMD (`0x8909`) dodaje 8 bajtów na każdym łączu wewnątrz fabryki SD-Access?',
          a: 'B1-B2: Zazwyczaj nie — ponieważ SD-Access przenosi SGT już w VXLAN-GPO, więc CMD nie jest dodawany na łączach underlay. Szczegół poziomu Senior: CMD (`8 B`: EtherType `0x8909` + Ver + Len + OptType + SGT) stosuje się na łączach **bez VXLAN** (np. Border-to-Fusion albo starsze skoki distribution-to-access). Wewnątrz fabryki bajty 2–3 VXLAN-GPO niosą 16-bitowy SGT bez dodatkowego narzutu w przewodzie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kompletny arkusz budżetu MTU dla SD-Access',
        objectives: [
          'Obliczyć IP MTU i rozmiary ramek w przewodzie dla 4 profili bezpieczeństwa/transportu',
          'Wykryć `EXSTART` i ograniczenia operatorskie baby-giant'
        ],
        steps: [
          'Użyj `sda_mtu_budget()` do sprawdzenia sum bajtów dla: (a) IPv4 baseline, (b) IPv6 baseline, (c) IPv4 + wewnętrzny 802.1Q + zewnętrzny 802.1Q + MACsec, (d) IPv4 + WAN IPsec AES-GCM.',
          'Wyjaśnij, dlaczego operator oferujący „L2 MTU 1550 bajtów” **NIE** wystarcza dla wewnętrznego pakietu IP `1500 B` nad IPv4 SD-Access (wskazówka: `1568 B`!).',
          'Określ najbezpieczniejszy rozmiar testu `ping df-bit` dowodzący pełnej zgodności dla IPv6 underlay + MACsec.'
        ]
      }
    }
  );

  // 14. sda5c4-vxlan-fragmentation-pmtud
  regTopic(
    'cisco',
    'sda5c4-vxlan-fragmentation-pmtud',
    {
      title: 'Фрагментація та чорні діри PMTUD в overlay SD-Access (DF-Bit, MSS Clamping та симптоми)',
      designBrief:
        'Діагностуйте й повністю усувайте тихі чорні діри Path MTU Discovery (PMTUD) в overlay SD-Access, на WAN-бордерах і транзитних IPsec-лінках — застосовуючи детерміновані тести `df-bit`, аудит ICMP PTB і безпечні розрахунки TCP MSS clamping.',
      overview:
        'Чорні діри PMTUD — це класичний збій «у мережі завелися привиди»: **ICMP-пінг проходить, DNS працює, TCP 3-way handshake завершується, але сторінки HTTPS зависають посеред завантаження, TLS-рукостискання замирають, копіювання файлів SMB зупиняється, а RDP миттєво рветься!** У SD-Access це трапляється щоразу, коли занадто великий пакет VXLAN-GPO потрапляє на `1500`-байтний лінк underlay, операторський канал чи IPsec-тунель Border із встановленим бітом **Donʼt Fragment (`DF`)** — а відповідне повідомлення **ICMP Type 3 Code 4 («Fragmentation Needed»)** або **ICMPv6 Type 2 («Packet Too Big»)** або відкидається міжмережевим екраном, або маршрутизується назад на RLOC комутатора замість кінцевої точки.',
      keyConcepts: [
        {
          term: 'Поведінка зовнішнього біта DF під час інкапсуляції VXLAN-GPO',
          detail: 'VTEP ASIC Catalyst 9000 зазвичай встановлюють `DF=1` на зовнішньому IPv4-заголовку VXLAN-GPO (а **маршрутизатори IPv6 НІКОЛИ не фрагментують пакети в транзиті**, RFC 8200!). Як наслідок, завеликий зовнішній пакет (`1550 B`), що потрапляє на `1500 B` лінк underlay, **негайно відкидається** — транзитна маршрутизація його не фрагментує!'
        },
        {
          term: 'Чому ICMP PTB не спрацьовує в overlay (пастка чорної діри)',
          detail: 'Навіть якщо маршрутизатор underlay генерує `ICMP Type 3 Code 4` (`Next-Hop MTU = 1500`), це повідомлення адресоване на **`Loopback0` (RLOC) Fabric Edge** — а НЕ на IP початкової кінцевої точки! Кінцеві точки ніколи не дізнаються, що пакети треба зменшити, тому TCP повторно надсилає той самий `1500 B` кадр до таймауту сесії.'
        },
        {
          term: 'Формула TCP MSS Clamping (аварійне/WAN-помʼякшення)',
          detail: 'MSS = `Effective Path MTU - IP Header - TCP Header`. Для стандартного внутрішнього IPv4 `1500 B` на зламаному `1500 B` лінку з `50 B` витрат SD-Access: доступний внутрішній IP = `1450 B`, мінус `20 B` IPv4 - `20 B` TCP = **`MSS 1410`** (або **`1390`** поверх IPv6 underlay; **`1360`** поверх IPsec+VXLAN). Примітка: MSS clamping виправляє **ЛИШЕ TCP** — він **НЕ** допомагає UDP (QUIC/HTTP3, VoIP DTLS, Kerberos UDP, IPsec)!'
        },
        {
          term: 'PLPMTUD / DPLPMTUD (RFC 4821 / RFC 8899)',
          detail: 'Сучасні стеки (TLS/QUIC/Linux/Windows) дедалі частіше визначають Path MTU внутрішньосмуговими зондами (`DPLPMTUD`), а не довіряють заблокованим повідомленням ICMP. Утім, виправлення **underlay MTU до `9100`** є ЄДИНИМ постійним рішенням усередині кампусу SD-Access.'
        }
      ],
      architectureDetails: [
        'Характерний почерк симптомів («малі пакети проходять, великі помирають»): малі керуючі кадри (DNS ~80B, TCP SYN 60B, TLS ClientHello ~300B, типовий ping 100B) проходять миттєво; **ServerHello + ланцюжок сертифікатів X.509 (~1450B+)**, читання SMB і завантаження HTTP тихо зависають.',
        'Чому MSS Clamping — це пластир, а не ліки: виправлення MTU underlay (`9100`) усуває фрагментацію для **TCP, UDP, QUIC (UDP/443!), Kerberos, LDAP та jumbo NFS**. Покладання лише на `ip tcp adjust-mss` залишає HTTP/3 (QUIC) і великі пакети RADIUS/TLS/EAP повністю зламаними!',
        'Передумова та попередження про ризик: НЕ застосовуйте сліпо `ip tcp adjust-mss` на SVI доступу Fabric Edge, якщо операторський шлях WAN/IPsec справді не обмежений нижче `1550 B`. Надмірне заниження MSS глобально зменшує пропускну здатність і витрачає ресурси переписування/punt на платформах, що обробляють MSS програмно.',
        'Детермінований відкат: спочатку протестуйте `ping <dst> source Loopback0 size 1550 df-bit` (та `1500` усередині VRF); якщо `ip tcp adjust-mss` встановлено на WAN-сабінтерфейсі Border, зафіксуйте початкову конфігурацію й видаліть через `no ip tcp adjust-mss` після підняття оператором L2 MTU.'
      ],
      cliTitles: [
        'Бінарний пошук DF-Bit Path MTU по underlay та overlay (Simulated)',
        'WAN-сабінтерфейс Border — тимчасовий TCP MSS Clamping (IPsec/обмежений WAN) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Усередині `CORP_VN` `size 1500 df-bit` падає `0/3`, тоді як `size 1450 df-bit` проходить `3/3` — точно вказуючи на **50-байтний дефіцит SD-Access VXLAN-GPO** (лінк underlay затиснуто на `MTU 1500`). Підняття лінку underlay до `MTU 9100` одразу виправляє і TCP, і UDP/QUIC.',
      comparisonTable: {
        title: 'Швидка діагностична сигнатура: чорна діра PMTUD проти дропу маршрутизації/ACL',
        headers: ['Зонд / застосунок', 'Дроп маршрутизації / ACL', 'Чорна діра SD-Access MTU / PMTUD'],
        rows: [
          ['Звичайний Ping (100 B)', 'Падає (`0%`)', '**Проходить (`100%`)**'],
          ['`ping size 1500 df-bit`', 'Падає (`0%`)', '**Падає (`0%`)**, тоді як `size 1450` **проходить**'],
          ['TCP 3-Way Handshake', 'Таймаут (SYN відкинуто)', '**Успішно** миттєво!'],
          ['Сесія HTTPS / TLS', 'Не зʼєднується', 'Зависає одразу після `ClientHello` / передачі сертифіката'],
          ['UDP / QUIC (HTTP/3)', 'Повністю падає', 'Падає випадково (MSS clamp НЕ виправляє!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі відкривають легкі внутрішні текстові сторінки та SSH, але завантаження SharePoint/HTTPS/Teams зависають через 1–2 секунди',
          causes: [
            'Один транзитний транк underlay або хоп Metro-E обмежений `MTU 1500`, відкидаючи `1550 B` кадри VXLAN-GPO з `DF=1`.',
            'Міжмережевий екран блокує `ICMP Type 3 Code 4` або `ICMPv6 Type 2 (Packet Too Big)`.'
          ],
          resolution: [
            'Виконайте бінарний пошук `ping <remote-rloc> source Loopback0 size 1550 df-bit` по хопах traceroute для ізоляції проблемного лінку.',
            'Підніміть MTU цього лінку/EVC до `9100` (мінімум `1550` IPv4 / `1570` IPv6) і переконайтеся, що ICMP Frag-Needed/PTB дозволено.'
          ]
        },
        {
          symptom: 'Інженер додає `ip tcp adjust-mss 1360`, і HTTPS починає працювати, але QUIC (HTTP/3) і входи Kerberos все одно зависають',
          causes: [
            'TCP MSS clamping змінює ЛИШЕ опції TCP `SYN`/`SYN-ACK`; протоколи на базі UDP його повністю ігнорують!'
          ],
          resolution: [
            'Виправте фактичний MTU underlay/каналу наскрізно замість опори на MSS clamping; перевірте Kerberos/QUIC тестами UDP із `df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `1500`-байтний лінк underlay ламає HTTPS у SD-Access, хоча звичайні пінги та SSH працюють?',
          a: 'B1-B2: Звичайні пінги й початкові TCP-пакети малі, тому проходять навіть із 50-байтним заголовком VXLAN-GPO. Повнорозмірні пакети HTTPS/TLS сягають 1550 байт і тихо відкидаються. Детальніше рівня Senior: за `DF=1` на зовнішньому заголовку (та відсутності транзитної фрагментації в IPv6) затиснутий `1500 B` хоп відкидає великі кадри. ICMP `Fragmentation Needed` повертається на **RLOC Edge**, а не на кінцеву точку — створюючи класичну чорну діру PMTUD уже після завершення TCP 3-way handshake.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, чому успіх `ping vrf CORP_VN <ip> size 1450 df-bit` за падіння `size 1500 df-bit` є незаперечним доказом невідповідності MTU у SD-Access.',
          a: 'B1-B2: Тому що точна різниця — 50 байт — збігається з витратами інкапсуляції VXLAN-GPO поверх IPv4 underlay. Детальніше рівня Senior: внутрішній IP-пакет `1450 B` + `50 B` (`14 Eth + 8 VXLAN-GPO + 8 UDP + 20 outer IPv4`) = рівно **`1500 B`**, що протискається через неправильний `1500 B` лінк underlay! Навіть `1451 B` падає (`1501 B > 1500 B`). (Для IPv6 underlay межа зміщується на 20 байт униз до `1430 B`.)',
          difficulty: 'Principal'
        },
        {
          q: 'Які точні недоліки має `ip tcp adjust-mss` як постійне рішення всередині фабрики SD-Access?',
          a: 'B1-B2: Воно виправляє лише TCP-трафік — UDP-застосунки далі ламаються — і знижує продуктивність, глобально зменшуючи пакети. Детальніше рівня Senior: сучасні корпоративні протоколи, зокрема **QUIC/HTTP-3 (`UDP/443`)**, **Kerberos**, **DTLS/VoIP** та **великі RADIUS/TLS**, повністю оминають заголовки TCP MSS. Також програмне переписування MSS на окремих платформах збільшує навантаження punt; MSS clamping доречний лише на обмежених WAN/IPsec бордерах, ніколи на кампусних spine.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ICMPv6 Type 2 («Packet Too Big») ще критичніший за IPv4 ICMP Type 3 Code 4 в IPv6 underlay?',
          a: 'B1-B2: Тому що маршрутизаторам IPv6 заборонено фрагментувати пакети в транзиті — лише відправник може їх фрагментувати або зменшувати. Детальніше рівня Senior: згідно з RFC 8200 проміжні маршрутизатори IPv6 ніколи не фрагментують транзитні пакети. Блокування `ICMPv6 Type 2` перетворює кожне звуження MTU на шляху IPv6 SD-Access underlay на гарантовану жорстку чорну діру без жодного резервного механізму.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика та усунення тихої 50-байтної чорної діри',
        objectives: [
          'Довести точний дефіцит 50 байт IPv4 (або 70 байт IPv6) серією `df-bit`',
          'Обчислити безпечні значення TCP MSS для обмежених WAN-бордерів'
        ],
        steps: [
          'Для WAN-лінку `1500 B`, що несе VXLAN-GPO + IPv4 IPsec AES-GCM (`56 B` у найгіршому випадку), розрахуйте безпечний внутрішній IP MTU і точне значення TCP MSS.',
          'Поясніть, чому `ping` із `Loopback0` `FE-11` на `Loopback0` `FE-12` чисто тестує underlay MTU, тоді як `ping` кінцевої точки автоматично додає 50B інкапсуляції.',
          'Назвіть 3 типи/коди ICMP, які команди міжмережевих екранів НІКОЛИ не повинні блокувати для IPv4 + IPv6 PMTUD.'
        ]
      }
    },
    {
      title: 'Fragmentacja i czarne dziury PMTUD w overlay SD-Access (DF-Bit, MSS Clamping i objawy)',
      designBrief:
        'Diagnozuj i eliminuj ciche czarne dziury Path MTU Discovery (PMTUD) w overlay SD-Access, na Borderach WAN i tranzytowych łączach IPsec — stosując deterministyczne testy `df-bit`, audyt ICMP PTB oraz bezpieczne wyliczenia TCP MSS clamping.',
      overview:
        'Czarne dziury PMTUD to klasyczna awaria typu „w sieci straszy”: **ping ICMP działa, DNS działa, 3-way handshake TCP kończy się powodzeniem, ale strony HTTPS zamierają w połowie ładowania, handshake TLS wisi, kopiowanie plików SMB staje, a RDP natychmiast zrywa połączenie!** W SD-Access dzieje się tak zawsze, gdy przerośnięty pakiet VXLAN-GPO trafia na `1500`-bajtowe łącze underlay, kanał operatorski lub tunel IPsec na Borderze z ustawionym bitem **Donʼt Fragment (`DF`)** — a wynikowy komunikat **ICMP Type 3 Code 4 („Fragmentation Needed”)** albo **ICMPv6 Type 2 („Packet Too Big”)** jest blokowany przez firewall lub kierowany do RLOC przełącznika zamiast endpointa.',
      keyConcepts: [
        {
          term: 'Zachowanie zewnętrznego bitu DF podczas enkapsulacji VXLAN-GPO',
          detail: 'Układy ASIC VTEP Catalyst 9000 typowo ustawiają `DF=1` w zewnętrznym nagłówku IPv4 VXLAN-GPO (a **routery IPv6 NIGDY nie fragmentują pakietów w tranzycie**, RFC 8200!). W rezultacie przerośnięty pakiet zewnętrzny (`1550 B`) trafiający na łącze underlay `1500 B` jest **natychmiast odrzucany** — router tranzytowy go nie fragmentuje!'
        },
        {
          term: 'Dlaczego ICMP PTB zawodzi w overlay (pułapka czarnej dziury)',
          detail: 'Nawet jeśli router underlay wyemituje `ICMP Type 3 Code 4` (`Next-Hop MTU = 1500`), komunikat ten jest zaadresowany do **`Loopback0` (RLOC) Fabric Edge** — a NIE do źródłowego IP endpointa! Endpointy nigdy nie dowiadują się, że trzeba zmniejszyć pakiety, więc TCP retransmituje tę samą ramkę `1500 B` aż do wygaśnięcia sesji.'
        },
        {
          term: 'Wzór TCP MSS Clamping (awaryjne/WAN łagodzenie skutków)',
          detail: 'MSS = `Effective Path MTU - IP Header - TCP Header`. Dla standardowego wewnętrznego IPv4 `1500 B` na zepsutym łączu `1500 B` z `50 B` narzutu SD-Access: dostępne wewnętrzne IP = `1450 B`, minus `20 B` IPv4 - `20 B` TCP = **`MSS 1410`** (lub **`1390`** nad IPv6 underlay; **`1360`** nad IPsec+VXLAN). Uwaga: MSS clamping naprawia **WYŁĄCZNIE TCP** — **NIE** pomaga dla UDP (QUIC/HTTP3, VoIP DTLS, Kerberos UDP, IPsec)!'
        },
        {
          term: 'PLPMTUD / DPLPMTUD (RFC 4821 / RFC 8899)',
          detail: 'Nowoczesne stosy (TLS/QUIC/Linux/Windows) coraz częściej sondują Path MTU pakietami w paśmie (`DPLPMTUD`), zamiast ufać blokowanym komunikatom ICMP. Mimo to naprawa **MTU underlay do `9100`** pozostaje JEDYNYM trwałym rozwiązaniem w kampusie SD-Access.'
        }
      ],
      architectureDetails: [
        'Charakterystyczna sygnatura objawów („małe pakiety przechodzą, duże giną”): małe ramki sterujące (DNS ~80B, TCP SYN 60B, TLS ClientHello ~300B, domyślny ping 100B) przechodzą błyskawicznie; **ServerHello + łańcuch certyfikatów X.509 (~1450B+)**, odczyty SMB i pobieranie HTTP cicho zawisają.',
        'Dlaczego MSS Clamping to plaster, a nie lekarstwo: naprawa MTU underlay (`9100`) eliminuje fragmentację dla **TCP, UDP, QUIC (UDP/443!), Kerberos, LDAP oraz jumbo NFS**. Poleganie wyłącznie na `ip tcp adjust-mss` zostawia HTTP/3 (QUIC) i duże pakiety RADIUS/TLS/EAP całkowicie zepsute!',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIE włączaj ślepo `ip tcp adjust-mss` na SVI dostępowych Fabric Edge, chyba że operatorska trasa WAN/IPsec naprawdę nie przenosi `>= 1550 B`. Zbyt niskie MSS globalnie obniża przepustowość i obciąża zasoby punt/rewrite na platformach przetwarzających MSS programowo.',
        'Deterministyczny rollback: najpierw wykonaj test `ping <dst> source Loopback0 size 1550 df-bit` (i `1500` w VRF); jeśli `ip tcp adjust-mss` wdrożono na podinterfejsie WAN Bordera, zapisz oryginalną konfigurację i usuń `no ip tcp adjust-mss`, gdy operator podniesie L2 MTU.'
      ],
      cliTitles: [
        'Binarne przeszukiwanie DF-Bit Path MTU w underlay i overlay (Simulated)',
        'Podinterfejs WAN Bordera — tymczasowy TCP MSS Clamping (IPsec/ograniczony WAN) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. W `CORP_VN` test `size 1500 df-bit` kończy się `0/3`, podczas gdy `size 1450 df-bit` przechodzi `3/3` — wskazując dokładnie **50-bajtowy deficyt SD-Access VXLAN-GPO** (łącze underlay ograniczone do `MTU 1500`). Podniesienie łącza underlay do `MTU 9100` natychmiast naprawia zarówno TCP, jak i UDP/QUIC.',
      comparisonTable: {
        title: 'Szybka sygnatura diagnostyczna: czarna dziura PMTUD vs drop routingu/ACL',
        headers: ['Sonda / aplikacja', 'Drop routingu / ACL', 'Czarna dziura SD-Access MTU / PMTUD'],
        rows: [
          ['Domyślny Ping (100 B)', 'Nie działa (`0%`)', '**Przechodzi (`100%`)**'],
          ['`ping size 1500 df-bit`', 'Nie działa (`0%`)', '**Nie działa (`0%`)**, gdy `size 1450` **przechodzi**'],
          ['TCP 3-Way Handshake', 'Timeout (SYN odrzucony)', '**Udaje się** natychmiast!'],
          ['Sesja HTTPS / TLS', 'Nigdy nie łączy', 'Wisi zaraz po `ClientHello` / transferze certyfikatu'],
          ['UDP / QUIC (HTTP/3)', 'Całkowicie nie działa', 'Zrywa losowo (MSS clamp NIE naprawia!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy ładują lekkie wewnętrzne strony tekstowe i SSH, ale pobieranie SharePoint/HTTPS/Teams staje po 1–2 sekundach',
          causes: [
            'Pojedynczy tranzytowy trunk underlay lub skok Metro-E ograniczony do `MTU 1500` odrzuca `1550 B` ramki VXLAN-GPO z `DF=1`.',
            'Firewall blokuje `ICMP Type 3 Code 4` lub `ICMPv6 Type 2 (Packet Too Big)`.'
          ],
          resolution: [
            'Przeprowadź binarne `ping <remote-rloc> source Loopback0 size 1550 df-bit` skok po skoku wzdłuż traceroute, aby wskazać dokładnie ograniczające łącze.',
            'Podnieś MTU tego łącza/EVC do `9100` (min. `1550` IPv4 / `1570` IPv6) i potwierdź przepuszczanie ICMP Frag-Needed/PTB.'
          ]
        },
        {
          symptom: 'Inżynier dodaje `ip tcp adjust-mss 1360` i HTTPS rusza, ale QUIC (HTTP/3) oraz logowania Kerberos nadal wiszą',
          causes: [
            'TCP MSS clamping modyfikuje WYŁĄCZNIE opcje TCP `SYN`/`SYN-ACK`; protokoły oparte na UDP całkowicie je ignorują!'
          ],
          resolution: [
            'Napraw rzeczywiste MTU underlay/łącza end-to-end zamiast polegać na MSS clamping; zweryfikuj Kerberos/QUIC testami UDP z `df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `1500`-bajtowe łącze underlay psuje HTTPS w SD-Access, mimo że domyślne pingi i logowania SSH działają?',
          a: 'B1-B2: Domyślne pingi i początkowe pakiety TCP są małe, więc mieszczą się nawet z 50-bajtowym nagłówkiem VXLAN-GPO. Pełnowymiarowe pakiety HTTPS/TLS osiągają 1550 bajtów i są po cichu odrzucane. Szczegół poziomu Senior: przy `DF=1` w nagłówku zewnętrznym (i braku fragmentacji w tranzycie IPv6) wąskie gardło `1500 B` odrzuca duże ramki. ICMP `Fragmentation Needed` wraca do **RLOC Edge**, nie endpointa — tworząc klasyczną czarną dziurę PMTUD po zakończeniu 3-way handshake TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij, dlaczego przechodzenie `ping vrf CORP_VN <ip> size 1450 df-bit` przy niepowodzeniu `size 1500 df-bit` jest niepodważalnym dowodem niezgodności MTU w SD-Access.',
          a: 'B1-B2: Ponieważ dokładna różnica — 50 bajtów — odpowiada narzutowi enkapsulacji VXLAN-GPO nad IPv4 underlay. Szczegół poziomu Senior: wewnętrzny pakiet IP `1450 B` + `50 B` (`14 Eth + 8 VXLAN-GPO + 8 UDP + 20 outer IPv4`) = dokładnie **`1500 B`**, przechodząc przez źle skonfigurowane łącze underlay `1500 B`! Nawet `1451 B` pada (`1501 B > 1500 B`). (Dla IPv6 underlay granica spada o 20 bajtów do `1430 B`.)',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie dokładnie wady ma stosowanie `ip tcp adjust-mss` jako trwałego rozwiązania wewnątrz fabryki SD-Access?',
          a: 'B1-B2: Naprawia tylko ruch TCP — aplikacje UDP nadal nie działają — i obniża wydajność przez globalne zmniejszanie pakietów. Szczegół poziomu Senior: współczesne protokoły firmowe, w tym **QUIC/HTTP-3 (`UDP/443`)**, **Kerberos**, **DTLS/VoIP** oraz **duże RADIUS/TLS**, całkowicie omijają nagłówki TCP MSS. Ponadto programowe przepisywanie MSS na wybranych platformach podnosi obciążenie punt; MSS clamping należy stosować wyłącznie na ograniczonych Borderach WAN/IPsec, nigdy na kampusowych spine.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ICMPv6 Type 2 („Packet Too Big”) jest jeszcze bardziej krytyczny niż IPv4 ICMP Type 3 Code 4 w underlay IPv6?',
          a: 'B1-B2: Ponieważ routerom IPv6 nie wolno fragmentować pakietów w tranzycie — tylko nadawca może je fragmentować lub zmniejszać. Szczegół poziomu Senior: zgodnie z RFC 8200 pośrednie routery IPv6 nigdy nie fragmentują przekazywanych pakietów. Blokowanie `ICMPv6 Type 2` zamienia każde zwężenie MTU w underlay IPv6 SD-Access w gwarantowaną twardą czarną dziurę bez żadnego mechanizmu zapasowego.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnoza i naprawa cichej 50-bajtowej czarnej dziury',
        objectives: [
          'Udowodnić dokładny deficyt 50 bajtów IPv4 (lub 70 bajtów IPv6) testami `df-bit`',
          'Obliczyć bezpieczne wartości TCP MSS dla ograniczonych Borderów WAN'
        ],
        steps: [
          'Dla łącza WAN `1500 B` przenoszącego VXLAN-GPO + IPv4 IPsec AES-GCM (`56 B` w najgorszym przypadku) oblicz bezpieczny wewnętrzny IP MTU i dokładne TCP MSS.',
          'Wyjaśnij, dlaczego `ping` z `Loopback0` `FE-11` do `Loopback0` `FE-12` czysto bada underlay MTU, natomiast `ping` endpointa automatycznie dodaje 50B enkapsulacji.',
          'Wymień 3 typy/kody ICMP, których zespoły firewalli NIGDY nie mogą blokować dla IPv4 + IPv6 PMTUD.'
        ]
      }
    }
  );

  // 15. sda5c4-vxlan-asic-forwarding-pipeline
  regTopic(
    'cisco',
    'sda5c4-vxlan-asic-forwarding-pipeline',
    {
      title: 'Апаратний конвеєр пересилання ASIC на Catalyst 9000 (UADP / Silicon One Encap/Decap і TCAM)',
      designBrief:
        'Простежте шлях пакета всередині апаратури Catalyst 9300/9400/9500/9600 — розуміючи етапи інкапсуляції/декапсуляції VXLAN-GPO на **UADP 2.0/3.0** та **Silicon One (Q200)**, шаблони SDM TCAM (`core`/`distribution`/`sda`) і чому **рециркуляція** або **вичерпання TCAM** руйнують продуктивність.',
      overview:
        'Програмно комутований VXLAN миттєво падає під кампусною пропускною здатністю. Комутатори Cisco Catalyst 9000 досягають **пересилання SD-Access на повній швидкості лінку**, бо програмовані ASIC — **UADP 2.0 / 3.0** (Catalyst 9200/9300/9400/9500) і **Cisco Silicon One Q200** (Catalyst 9500X/9600X) — виконують інкапсуляцію, декапсуляцію VXLAN-GPO, пошук L2/L3 LISP і полісинг TrustSec SGACL безпосередньо в кремнії! Розуміння **апаратного конвеєра** та **шаблонів SDM TCAM** дозволяє Principal Engineers уникати тихого обриву у software punt, оптимізувати масштаб `Border` і точно трактувати `show platform hardware fed`.',
      keyConcepts: [
        {
          term: 'Вхідний/вихідний конвеєр UADP (потік інкапсуляції)',
          detail: 'На **Fabric Edge**, що приймає кадр із порту користувача: (1) **Ingress L2/Security**: перевірка 802.1X/dACL + визначення **Source SGT** (із привʼязки порт/IP-SGT); (2) **L2/L3 Forwarding**: пошук внутрішнього DMAC (L2 IID) або DIP (L3 IID/VRF `CORP_VN`) у FIB/LISP map-cache; (3) **VXLAN-GPO Encap**: формування зовнішнього Eth + IP + UDP `4789` (хешований src port) + `8 B` VXLAN-GPO (`G=1, I=1, SGT, VNI`); (4) **Egress Queuing**: копіювання внутрішнього DSCP у зовнішній IP-заголовок і передача на next-hop ECMP underlay.'
        },
        {
          term: 'Конвеєр декапсуляції UADP і вихідне застосування SGACL',
          detail: 'На вихідному **Fabric Edge**: (1) зовнішній IP/UDP `4789` влучає в локальну термінацію VTEP `Loopback0`; (2) ASIC **декапсулює** VXLAN-GPO, витягує **`VNI`** (обирає цільовий VRF/BD) та **`Source SGT`** (передається внутрішньою шиною метаданих); (3) внутрішнє L2/L3 пересилання визначає вихідний порт користувача + **Destination SGT**; (4) **Egress SGACL TCAM** оцінює `(Src SGT, Dst SGT, L4 port)` на повній швидкості лінку (якщо `A-bit=1` уже не виконав перевірку).'
        },
        {
          term: 'Апаратна рециркуляція (двопрохідна проти однопрохідної)',
          detail: 'Складні функції — як-от **Border VRF-Lite handoff після декапсуляції VXLAN**, **між-VNI LISP Extranet** або певні комбінації **NAT/QoS/SPAN** на раніших ревізіях UADP — вимагають **внутрішньої петлі/рециркуляції ASIC**, що вдвічі знижує ефективну пропускну здатність у PPS для таких потоків! Silicon One Q200 мінімізує вузькі місця рециркуляції на масштабі Border 100G/400G.'
        },
        {
          term: 'Розподіл шаблонів SDM (масштаб Access проти Border/CP)',
          detail: 'Switch Database Manager (**SDM**) нарізає обмежений внутрішньокристальний TCAM/SRAM між L2 MAC, L3-маршрутами, записами SGT/SGACL та ACL. Невідповідний шаблон SDM (наприклад, застарілий default замість `core` / `distribution` / `sda` / `nat` за вимогами платформи) вичерпує TCAM хостів `/32` або SGACL задовго до того, як RAM чи CPU виглядають заповненими!'
        }
      ],
      architectureDetails: [
        'Реальність платформ Catalyst 9200 проти 9300 проти 9500X/9600X: **C9200** (UADP Mini) орієнтований на менший масштаб доступу/Fabric Edge (ретельно звіряйте підтримку SD-Access і ліміти SGACL/VN за матрицею IOS XE). **C9300/C9400** (UADP 2.0/3.0) — робочі конячки кампусного Fabric Edge. **C9500X/C9600X** (Silicon One Q200) ідеальні як надмасштабні Border / Spine / суміщені хаби з глибоким HBM і великими таблицями.',
        'Обрив у software punt (тихий убивця): щойно апаратна таблиця (суміжність, L3 `/32` host, LISP map-cache або SGACL TCAM) досягає **100% заповнення**, нові потоки або **відкидаються в апаратурі**, або **піднімаються на CPU (`punt-cause`)**, забиваючи CPU IOS XE і псуючи затримку для *стороннього* трафіку!',
        'Передумова та попередження про ризик: зміна **`sdm prefer`** на Catalyst 9000 **вимагає повного перезавантаження комутатора** для перерозподілу банків ASIC TCAM! Ніколи не виконуйте `sdm prefer` на живому ядрі чи стеку без вікна обслуговування.',
        'Детермінований відкат: зафіксуйте `show sdm prefer` та `show platform hardware fed switch active fwd-asic resource tcam utilization` перед підключенням нових великих VN або матриць SGACL; тримайте пороги алертів апаратних ресурсів на **75% warning / 85% critical**.'
      ],
      cliTitles: [
        'Catalyst 9300 — перевірка завантаження ASIC TCAM і шаблону SDM (Simulated)',
        'Catalyst 9300 — перевірка апаратно запрограмованих обʼєктів VXLAN/LISP і стека (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show platform hardware fed switch active fwd-asic resource tcam utilization` показує здоровий запас (`19.06%` LPM, `22.35%` egress SGACL), `show sdm prefer` підтверджує сумісний із SD-Access шаблон, а `fwd-asic drops exceptions` показує нуль помилок переповнення TCAM.',
      comparisonTable: {
        title: 'Сімейства ASIC Catalyst 9000 у Cisco SD-Access',
        headers: ['Сімейство платформ', 'Покоління ASIC', 'Типова роль у фабриці', 'Примітка щодо масштабу / архітектури'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP Mini / 2.0 Mini', 'Малий філійний Fabric Edge', 'Менший масштаб VN, SGT і TCAM; перевіряйте матрицю CVD'],
          ['**Catalyst 9300 / 9400**', 'UADP 2.0 / 3.0', 'Стандартний кампусний Fabric Edge', 'Повний line-rate VXLAN-GPO + SGACL SD-Access'],
          ['**Catalyst 9500 / 9600**', 'UADP 3.0', 'Core / CP / Border / Spine', 'Висока щільність 10/25/40/100G; HA StackWise Virtual'],
          ['**Catalyst 9500X / 9600X**', 'Silicon One Q200', 'Mega-Border / Spine / Core', 'Глибокі буфери HBM, 100/400G, величезний FIB/LPM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CPU комутатора різко стрибає, і випадкові нові користувачі втрачають звʼязність, попри 50% вільної RAM у control plane',
          causes: [
            'Апаратна таблиця TCAM (`SGACL`, `LPM` або `Exact_Match` host) досягла 100%, скидаючи переповнені пошуки на програмний punt CPU або тихі дропи.'
          ],
          resolution: [
            'Негайно виконайте `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
            'Консолідуйте зайві правила SGACL/dACL, агрегуйте маршрути BGP на вході Border або заплануйте зміну `sdm prefer` / апгрейд на Silicon One/UADP 3.0.'
          ]
        },
        {
          symptom: 'Пропускна здатність на вузлі Border несподівано впирається нижче сумарної швидкості портів під час інтенсивного VXLAN↔VRF-Lite трафіку east-west',
          causes: [
            'Штраф проходу рециркуляції ASIC, викликаний поєднанням декапсуляції VXLAN + функцій політики/NAT/SPAN на UADP.'
          ],
          resolution: [
            'Перевірте лічильники рециркуляції / `show platform hardware fed switch active qos` і перенесіть важкий NGFW/SPAN/NAT із Border на виділені аплаєнси або C9500X/9600X.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор Catalyst 9000 пересилає трафік SD-Access VXLAN-GPO на повній швидкості лінку замість повільного CPU?',
          a: 'B1-B2: Тому що власний чип ASIC комутатора (UADP або Silicon One) загортає й розгортає заголовки VXLAN-GPO і перевіряє політики SGT безпосередньо в апаратурі. Детальніше рівня Senior: вхідний пошук SGT, збіг L2/L3 LISP FIB, вставка заголовка VXLAN-GPO (разом із хешуванням ентропії UDP і копіюванням DSCP) та вихідна перевірка SGACL TCAM виконуються у виділених кремнієвих конвеєрах на швидкості лінку без підняття кадрів на CPU IOS XE.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається операційно, коли комутатор SD-Access Border досягає 100% заповнення TCAM для SGACL або LPM?',
          a: 'B1-B2: Нові маршрути або політики безпеки не вміщуються у швидку апаратну памʼять, тому трафік або відкидається, або спрямовується на повільний головний CPU. Детальніше рівня Senior: апаратні таблиці відмовляють тихо з погляду програмного `show ip route` — маршрут є в RIB, але пакети губляться чи навантажують CPU через software punt (`punt-cause`). Проактивний моніторинг `fwd-asic resource tcam utilization` запобігає раптовим продакшен-збоям.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому запуск `sdm prefer` вимагає ретельного планування вікна змін?',
          a: 'B1-B2: Тому що він набуває чинності лише після повного перезавантаження комутатора. Детальніше рівня Senior: шаблони SDM фізично перерозподіляють банки TCAM/SRAM на ASIC під час завантаження між таблицями MAC, LPM, host та ACL/SGACL. На продакшен-стеку Fabric Edge або парі Border зміна SDM спричиняє повний простой — перевірте сумісність із Catalyst Center і виконуйте на парах HA по одному вузлу.',
          difficulty: 'Senior'
        },
        {
          q: 'Як оптимізація `A-bit` взаємодіє з вхідним проти вихідного SGACL TCAM на UADP?',
          a: 'B1-B2: Якщо комутатор-відправник уже перевірив політику, він позначає пакет, щоб отримувач пропустив повторну перевірку. Детальніше рівня Senior: зазвичай SGACL застосовується на **виході** (де SGT призначення гарантовано відомий). Коли вхідний Fabric Edge уже знає SGT призначення (наприклад, із кешу/навчання), inline-перевірка на вході зі встановленням `A=1` економить цикли вихідного конвеєра SGACL та уникає подвійних спрацювань ACL.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Огляд конвеєра ASIC та ємності TCAM',
        objectives: [
          'Відобразити кожен етап інкапсуляції та декапсуляції на UADP 2.0/3.0',
          'Виявляти вичерпання TCAM на ранній стадії за лічильниками `fed`'
        ],
        steps: [
          'Накресліть 4 апаратні етапи конвеєра для пакета `CORP_VN`, що входить у `FE-11 Gi1/0/12` (`SGT 4`) і виходить із `FE-12 Gi1/0/20` (`SGT 10`).',
          'Визначте, на які конкретні рядки `tcam utilization` слід ставити алерти 75% warning проти 85% critical на вузлі Border проти Fabric Edge.',
          'Поясніть, чому для mega-border кампусу на 40 000 кінцевих точок обирають `C9500X` (Silicon One Q200), а не `C9300`.'
        ]
      }
    },
    {
      title: 'Sprzętowy potok przekazywania ASIC na Catalyst 9000 (UADP / Silicon One Encap/Decap i TCAM)',
      designBrief:
        'Prześledź pakiet wewnątrz sprzętu Catalyst 9300/9400/9500/9600 — rozumiejąc etapy enkapsulacji i dekapsulacji VXLAN-GPO na **UADP 2.0/3.0** oraz **Silicon One (Q200)**, szablony SDM TCAM (`core`/`distribution`/`sda`) oraz dlaczego **recyrkulacja** lub **wyczerpanie TCAM** degradują wydajność.',
      overview:
        'Programowo przełączany VXLAN załamuje się pod przepustowością kampusową. Przełączniki Cisco Catalyst 9000 osiągają **przekazywanie SD-Access z pełną prędkością łącza**, ponieważ programowalne układy ASIC — **UADP 2.0 / 3.0** (Catalyst 9200/9300/9400/9500) i **Cisco Silicon One Q200** (Catalyst 9500X/9600X) — realizują enkapsulację/dekapsulację VXLAN-GPO, wyszukiwanie L2/L3 LISP oraz egzekwowanie TrustSec SGACL bezpośrednio w krzemie! Zrozumienie **potoku sprzętowego** i **szablonów SDM TCAM** pozwala inżynierom Principal unikać cichego spadku do software punt, optymalizować skalę `Bordera` i trafnie interpretować `show platform hardware fed`.',
      keyConcepts: [
        {
          term: 'Wejściowy/wyjściowy potok UADP (przepływ enkapsulacji)',
          detail: 'Na **Fabric Edge** odbierającym ramkę z portu użytkownika: (1) **Ingress L2/Security**: sprawdzenie 802.1X/dACL + wyznaczenie **Source SGT** (z powiązania port/IP-SGT); (2) **L2/L3 Forwarding**: wyszukanie wewnętrznego DMAC (L2 IID) lub DIP (L3 IID/VRF `CORP_VN`) w FIB/LISP map-cache; (3) **VXLAN-GPO Encap**: zbudowanie zewnętrznego Eth + IP + UDP `4789` (hashowany src port) + `8 B` VXLAN-GPO (`G=1, I=1, SGT, VNI`); (4) **Egress Queuing**: skopiowanie wewnętrznego DSCP do zewnętrznego nagłówka IP i wysłanie do next-hopa ECMP underlay.'
        },
        {
          term: 'Potok dekapsulacji UADP i wyjściowe egzekwowanie SGACL',
          detail: 'Na wyjściowym **Fabric Edge**: (1) zewnętrzny IP/UDP `4789` trafia w lokalną terminację VTEP `Loopback0`; (2) ASIC **dekapsuluje** VXLAN-GPO, odczytuje **`VNI`** (wybór docelowego VRF/BD) oraz **`Source SGT`** (przenoszony wewnętrzną szyną metadanych); (3) wewnętrzne przekazywanie L2/L3 wyznacza port wyjściowy + **Destination SGT**; (4) **Egress SGACL TCAM** ocenia `(Src SGT, Dst SGT, L4 port)` z prędkością łącza (chyba że `A-bit=1` już sprawdził politykę).'
        },
        {
          term: 'Recyrkulacja sprzętowa (dwuprzebiegowa vs jednoprzebiegowa)',
          detail: 'Złożone funkcje — takie jak **handoff Border VRF-Lite po dekapsulacji VXLAN**, **między-VNI LISP Extranet** albo niektóre połączenia **NAT/QoS/SPAN** w starszych rewizjach UADP — wymagają **pętli/recyrkulacji w ASIC**, co zmniejsza o połowę przepustowość PPS dla takich przepływów! Silicon One Q200 minimalizuje wąskie gardła recyrkulacji w skali Border 100G/400G.'
        },
        {
          term: 'Alokacja szablonów SDM (skala Access vs Border/CP)',
          detail: 'Switch Database Manager (**SDM**) dzieli skończoną pamięć TCAM/SRAM układu między MAC L2, trasy L3, wpisy SGT/SGACL i ACL. Nieodpowiedni szablon SDM (np. starszy default zamiast `core` / `distribution` / `sda` / `nat` wymagany przez platformę) wyczerpuje TCAM hostów `/32` lub SGACL znacznie wcześniej, niż zapełnią się RAM czy CPU!'
        }
      ],
      architectureDetails: [
        'Realia platform Catalyst 9200 vs 9300 vs 9500X/9600X: **C9200** (UADP Mini) celuje w mniejszą skalę dostępu/Fabric Edge (sprawdzaj dokładnie wsparcie SD-Access i limity SGACL/VN w macierzy IOS XE). **C9300/C9400** (UADP 2.0/3.0) to główne jednostki kampusowe Fabric Edge. **C9500X/C9600X** (Silicon One Q200) świetnie sprawdzają się jako ultra-skalowalne Bordery / Spine / huby z głębokim HBM i dużymi tablicami.',
        'Próg software punt (cichy zabójca): w chwili gdy tablica sprzętowa (sąsiedztwa, hosty L3 `/32`, LISP map-cache lub SGACL TCAM) osiąga **100%**, nowe przepływy są albo **odrzucane sprzętowo**, albo **kierowane do CPU (`punt-cause`)**, wysycając CPU IOS XE i podnosząc opóźnienia dla *niezwiązanego* ruchu!',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana **`sdm prefer`** na Catalyst 9000 **wymaga pełnego restartu przełącznika** w celu ponownego partycjonowania banków ASIC TCAM! Nigdy nie wpisuj `sdm prefer` na żywym rdzeniu lub stosie bez okna serwisowego.',
        'Deterministyczny rollback: zapisz `show sdm prefer` oraz `show platform hardware fed switch active fwd-asic resource tcam utilization` przed wdrożeniem dużych nowych VN lub macierzy SGACL; ustaw alarmy użycia sprzętu na **75% warning / 85% critical**.'
      ],
      cliTitles: [
        'Catalyst 9300 — inspekcja użycia ASIC TCAM i szablonu SDM (Simulated)',
        'Catalyst 9300 — weryfikacja sprzętowych obiektów VXLAN/LISP i stosu (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show platform hardware fed switch active fwd-asic resource tcam utilization` wykazuje zdrowy zapas (`19.06%` LPM, `22.35%` egress SGACL), `show sdm prefer` potwierdza szablon zgodny z SD-Access, a `fwd-asic drops exceptions` pokazuje zero błędów przepełnienia TCAM.',
      comparisonTable: {
        title: 'Rodziny ASIC Catalyst 9000 w Cisco SD-Access',
        headers: ['Rodzina platform', 'Generacja ASIC', 'Typowa rola w fabryce', 'Uwaga dot. skali / architektury'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP Mini / 2.0 Mini', 'Mały oddziałowy Fabric Edge', 'Mniejsza skala VN, SGT i TCAM; sprawdź macierz CVD'],
          ['**Catalyst 9300 / 9400**', 'UADP 2.0 / 3.0', 'Standardowy kampusowy Fabric Edge', 'Pełny line-rate VXLAN-GPO + SGACL SD-Access'],
          ['**Catalyst 9500 / 9600**', 'UADP 3.0', 'Core / CP / Border / Spine', 'Duża gęstość 10/25/40/100G; HA StackWise Virtual'],
          ['**Catalyst 9500X / 9600X**', 'Silicon One Q200', 'Mega-Border / Spine / Core', 'Głębokie bufory HBM, 100/400G, ogromny FIB/LPM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CPU przełącznika gwałtownie rośnie i losowi nowi użytkownicy tracą łączność mimo 50% wolnej pamięci RAM w control plane',
          causes: [
            'Sprzętowa tablica TCAM (`SGACL`, `LPM` lub `Exact_Match` host) osiągnęła 100%, spychając nadmiarowe wyszukiwania do software punt na CPU lub cichych dropów.'
          ],
          resolution: [
            'Natychmiast uruchom `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
            'Skonsoliduj zbędne reguły SGACL/dACL, podsumuj trasy BGP wchodzące na Bordery albo zaplanuj zmianę `sdm prefer` / upgrade do Silicon One/UADP 3.0.'
          ]
        },
        {
          symptom: 'Przepustowość na Borderze niespodziewanie zatrzymuje się poniżej łącznej prędkości portów przy dużym ruchu VXLAN↔VRF-Lite east-west',
          causes: [
            'Kara przejścia recyrkulacji ASIC wywołana połączeniem dekapsulacji VXLAN oraz funkcji polityki/NAT/SPAN na UADP.'
          ],
          resolution: [
            'Sprawdź liczniki recyrkulacji / `show platform hardware fed switch active qos` i przenieś ciężki NGFW/SPAN/NAT z Bordera na dedykowane urządzenia albo C9500X/9600X.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik Catalyst 9000 przekazuje ruch SD-Access VXLAN-GPO z pełną prędkością łącza zamiast zwalniać na CPU?',
          a: 'B1-B2: Ponieważ dedykowany układ ASIC przełącznika (UADP lub Silicon One) opakowuje i rozpakowuje nagłówki VXLAN-GPO oraz sprawdza polityki SGT bezpośrednio w sprzęcie. Szczegół poziomu Senior: wejściowe wyszukiwanie SGT, dopasowanie L2/L3 LISP FIB, wstawienie nagłówka VXLAN-GPO (z hashowaniem entropii UDP i kopiowaniem DSCP) oraz wyjściowe egzekwowanie SGACL TCAM wykonują się w dedykowanych potokach krzemowych z prędkością drutu bez kierowania ramek do CPU IOS XE.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się dzieje operacyjnie, gdy przełącznik SD-Access Border osiąga 100% zajętości TCAM dla SGACL lub LPM?',
          a: 'B1-B2: Nowe trasy lub polityki bezpieczeństwa nie mieszczą się w szybkiej pamięci sprzętowej, więc ruch jest odrzucany albo trafia na wolne główne CPU. Szczegół poziomu Senior: tablice sprzętowe zawodzą po cichu z perspektywy programowego `show ip route` — trasa jest w RIB, ale pakiety giną lub wysycają CPU przez software punt (`punt-cause`). Proaktywne monitorowanie `fwd-asic resource tcam utilization` zapobiega niespodziewanym awariom produkcyjnym.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego uruchomienie `sdm prefer` wymaga starannego planowania zmiany?',
          a: 'B1-B2: Ponieważ działa dopiero po pełnym restarcie przełącznika. Szczegół poziomu Senior: szablony SDM fizycznie repartycjonują banki TCAM/SRAM w ASIC przy starcie między tablicami MAC, LPM, host oraz ACL/SGACL. Na produkcyjnym stosie Fabric Edge lub parze Borderów zmiana SDM wywołuje pełną przerwę — sprawdź zgodność z Catalyst Center i wdrażaj na parach HA pojedynczo.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak optymalizacja `A-bit` współdziała z wejściowym i wyjściowym SGACL TCAM w UADP?',
          a: 'B1-B2: Jeśli przełącznik nadający sprawdził już politykę, oznacza pakiet, aby odbiorca pominął ponowne sprawdzenie. Szczegół poziomu Senior: normalnie SGACL egzekwuje się na **wyjściu** (gdzie docelowy SGT jest na pewno znany). Gdy wejściowy Fabric Edge zna już docelowy SGT (np. z cache/nauki), egzekwowanie inline na wejściu z ustawieniem `A=1` oszczędza cykle wyjściowego potoku SGACL i unika podwójnych trafień ACL.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przegląd potoku ASIC i pojemności TCAM',
        objectives: [
          'Zmapować każdy etap enkapsulacji i dekapsulacji na UADP 2.0/3.0',
          'Wykryć wczesne wyczerpanie TCAM z liczników `fed`'
        ],
        steps: [
          'Narysuj 4 etapy sprzętowego potoku dla pakietu `CORP_VN` wchodzącego na `FE-11 Gi1/0/12` (`SGT 4`) i wychodzącego przez `FE-12 Gi1/0/20` (`SGT 10`).',
          'Wskaż dokładne wiersze `tcam utilization`, na których ustawisz alarmy 75% warning vs 85% critical dla Bordera oraz dla Fabric Edge.',
          'Wyjaśnij, dlaczego `C9500X` (Silicon One Q200) wybiera się zamiast `C9300` na mega-border kampusu dla 40 000 endpointów.'
        ]
      }
    }
  );
  // 16. sda5c4-vxlan-qos-preservation
  regTopic(
    'cisco',
    'sda5c4-vxlan-qos-preservation',
    {
      title: 'Збереження QoS при інкапсуляції VXLAN-GPO (довіра DSCP, копіювання у зовнішній заголовок і черги)',
      designBrief:
        'Зберігайте наскрізні SLA для голосу, відео та критичних застосунків через overlay SD-Access, опанувавши копіювання DSCP у режимі **Uniform Mode** під час інкапсуляції VXLAN-GPO, межі довіри, черги 1P7Q3T (Catalyst 9000) та зіставлення QoS між бездротовою і дротовою мережами.',
      overview:
        'Комутатори underlay у Cisco SD-Access **ніколи не заглядають усередину корисного навантаження VXLAN-GPO**! Якщо вхідний Fabric Edge залишить DSCP зовнішнього IP-заголовка рівним `0` (`BE` / Best Effort), кожен голосовий дзвінок (`EF` / `DSCP 46`) і відеопотік (`AF41` / `DSCP 34`) буде розчавлений у черзі best-effort під час перевантаження underlay! За замовчуванням SD-Access на Catalyst 9000 застосовує **копіювання DSCP у стилі Uniform (RFC 2983)**: значення **DSCP** внутрішнього IP-пакета дослівно копіюється у **зовнішній IP-заголовок VXLAN-GPO** при інкапсуляції, щоб комутатори underlay застосовували ідентичні апаратні черги пріоритету (`PQ`) і планування WRR.',
      keyConcepts: [
        {
          term: 'Копіювання DSCP у зовнішній заголовок (семантика Encap і Decap)',
          detail: 'Під час вхідної **інкапсуляції** ASIC копіює **пост-політичний внутрішній DSCP** (після полісингу/перемаркування на порту доступу!) у байт `DSCP` зовнішнього IPv4 або `Traffic Class` зовнішнього IPv6. Під час вихідної **декапсуляції** стандартний SD-Access відновлює/зберігає внутрішній DSCP (або правила перемаркування в режимі Uniform, якщо транзит змінив зовнішній заголовок — перевіряйте точну модель політики IOS XE!).'
        },
        {
          term: 'Zero-Trust межа доступу (класифікація та перемаркування до інкапсуляції)',
          detail: 'Ніколи сліпо не довіряйте DSCP від некерованих ноутбуків користувачів чи IoT-сенсорів! Застосовуйте **вхідні QoS policy-map** (`Catalyst Center Application Policy`) на портах доступу Fabric Edge, щоб класифікувати Teams/Voice (`EF 46`), Video (`AF41 34`), Signaling (`CS3 24`) і Scavenger (`CS1 8`) **до** того, як інкапсуляція VXLAN-GPO скопіює мітку в underlay.'
        },
        {
          term: 'Модель черг underlay (Catalyst 9000 `1P7Q3T` / `2P6Q3T`)',
          detail: 'Кожен лінк underlay (uplink Edge ↔ Spine/Core ↔ Border) МАЄ працювати із симетричними **чергами AutoQoS/Catalyst Center** — призначаючи `EF (46)` у сувору **Priority Queue 1 (`PQ1`)** з обмеженим полісингом, щоб голос не міг заморити голодом керуючий трафік маршрутизації (`CS6 48` / `CS7 56` для IS-IS, BGP, LISP TCP/4342!).'
        },
        {
          term: 'Захист керуючого трафіку LISP і underlay (`CS6`)',
          detail: 'Ніколи не змішуйте `TCP/4342` LISP Pub/Sub, `IS-IS`, `OSPF` чи `BGP` у типову чергу `BE (0)`! Кадри control plane Catalyst 9000 маркуються як `CS6 (48)`, щоб keepalive маршрутизації та LISP виживали при 100% насиченні лінку.'
        }
      ],
      architectureDetails: [
        'Узгодження зіставлення Wi-Fi → дротова мережа: на точках доступу Fabric Wireless клієнтський **802.11e WMM User Priority (`UP 6`/`UP 5`)** відображається за **RFC 8325** у DSCP (`EF 46` / `AF41 34`) *усередині* зовнішнього заголовка VXLAN-GPO від AP — гарантуючи суворий пріоритет Teams/VoIP від радіоефіру через дротовий uplink Fabric Edge!',
        'Попередження про голодування Priority Queue: сувора черга пріоритету (`PQ1`) без верхнього ліміту полісингу дозволяє підробленому трафіку `DSCP 46` заморити навіть keepalive `CS6`! Завжди обмежуйте `PQ` (зазвичай `10–30%` смуги лінку) та класифікуйте/знижуйте пріоритет на недовірених портах.',
        'Передумова та попередження про ризик: асиметрична політика QoS (наприклад, перемаркування `EF → 0` на одному транзитному лінку ядра) тихо руйнує якість голосу в усьому кампусі без жодного алерту про падіння лінку!',
        'Детермінований відкат: збережіть лічильники дропів `show policy-map interface <uplink>` до зміни шаблонів QoS Catalyst Center Application Policy; негайно відкотіть зміни, якщо дропи в чергах `PQ` чи `CS6` почнуть рости за звичайного навантаження.'
      ],
      cliTitles: [
        'Fabric Edge — огляд перемаркування на порту доступу та черг DSCP на uplink (Simulated)',
        'Fabric Edge — підтвердження збереження DSCP усередині VXLAN-GPO тестовим пінгом (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Надсилання `20` пакетів із міткою `TOS 184 (DSCP EF 46)` збільшує лічильники `VOICE_EF` Priority Level 1 на uplink `Te1/1/1` із **`0` дропів**, тоді як дропи масового перевантаження лишаються суворо ізольованими у `class-default` (`14209`).',
      comparisonTable: {
        title: 'Стандартне корпоративне відображення DSCP → черга underlay у SD-Access',
        headers: ['Клас трафіку', 'DSCP (Dec / Назва)', 'Копія у зовнішній заголовок?', 'Роль черги underlay'],
        rows: [
          ['Network Control (LISP/IS-IS/BGP)', '`48 (CS6)`', 'Генерується на зовнішньому IP', 'Гарантована черга смуги (нуль дропів)'],
          ['Real-Time Voice (VoIP/Teams)', '`46 (EF)`', 'Копіюється внутрішній → зовнішній', 'Strict Priority (`PQ1`, обмежена)'],
          ['Interactive Video', '`34 (AF41)`', 'Копіюється внутрішній → зовнішній', 'Гарантована смуга / `PQ2` (низький джитер)'],
          ['Call Signaling', '`24 (CS3)`', 'Копіюється внутрішній → зовнішній', 'Захищена черга смуги'],
          ['Scavenger / Bulk Backup', '`8 (CS1)`', 'Копіюється внутрішній → зовнішній', 'Мінімальна смуга / перша під дроп']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Якість голосу погіршується (джитер/ривки) під час великих резервних копіювань, хоча QoS на портах доступу налаштований',
          causes: [
            'На uplink underlay відсутня відповідна вихідна політика черг, або зовнішня мітка DSCP перезаписується в `0` (`BE`) на транзитному комутаторі.',
            'Неправильно налаштована мапа WMM-to-DSCP на бездротовій AP, через що голос маркується `BE` до інкапсуляції VXLAN-GPO.'
          ],
          resolution: [
            'Виконайте `show policy-map interface <uplink> output` на кожному хопі між `FE-11` і `FE-12` — переконайтеся, що лічильники `VOICE_EF` ростуть, а дропи залишаються `0`.',
            'Захопіть зовнішній IP DSCP на тапі underlay, щоб перевірити `0xB8` (`TOS 184` = `DSCP 46` з `ECN 0`).'
          ]
        },
        {
          symptom: 'Користувач на порту доступу запускає торент/бекап, вручну помічений як `DSCP 46`, і легітимні голосові дзвінки рвуться',
          causes: [
            'Комутатор сліпо довіряє міткам `EF` від клієнта без вхідного полісингу/перемаркування на порту користувача.'
          ],
          resolution: [
            'Застосуйте zero-trust вхідний QoS на портах доступу, перемарковуючи невідомі обʼємні потоки в `BE (0)` / `CS1 (8)` до інкапсуляції VXLAN-GPO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Fabric Edge має копіювати внутрішнє значення DSCP у зовнішній IP-заголовок VXLAN-GPO?',
          a: 'B1-B2: Тому що комутатори ядра underlay дивляться лише на зовнішній IP-заголовок — вони не відкривають тунель, щоб читати внутрішні мітки голосу/відео. Детальніше рівня Senior: без копіювання зовнішнього DSCP (у стилі Uniform RFC 2983) увесь інкапсульований трафік виглядає як Best Effort (`DSCP 0`) для транзиту underlay. Копіювання *пост-політичного* внутрішнього DSCP у байт зовнішнього IPv4 `DSCP` / IPv6 `Traffic Class` зберігає черги суворого пріоритету (`EF 46`, `AF41 34`) наскрізно.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між `TOS 184` у розширеному пінгу IOS і `DSCP 46 (EF)`?',
          a: 'B1-B2: Це однакова мітка пріоритету; `TOS` включає два молодші біти ECN. Детальніше рівня Senior: 6-бітний DSCP розташований у старших бітах 8-бітного байта IPv4 Type-of-Service / IPv6 Traffic Class. Множення `DSCP 46` на `4` (зсув уліво на 2 біти з `ECN=00`) дає десяткове **`184`** (`0xB8`).',
          difficulty: 'Senior'
        },
        {
          q: 'Як не дати ворожому ноутбуку маркувати бекап як `DSCP 46` і заморити голодом кампусний VoIP?',
          a: 'B1-B2: Ніколи не довіряйте клієнтським міткам DSCP на портах доступу — повторно класифікуйте та перемарковуйте трафік до входу у фабрику. Детальніше рівня Senior: застосовуйте вхідну класифікацію/полісинг QoS на портах доступу Fabric Edge за перевіреними сигнатурами голосу/відео або довіреною межею IP-телефона через CDP/LLDP; перемарковуйте неавторизований `EF` у `BE (0)` або `CS1 (8)` *до* інкапсуляції VXLAN-GPO, щоб зовнішній заголовок ніс очищений DSCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `TCP/4342` (LISP) і `IS-IS/OSPF` мають лишатися ізольованими у черзі `CS6`, а не ділити `PQ1` із голосом?',
          a: 'B1-B2: Важкий голосовий трафік міг би заморити пакети керування, а великі сплески маршрутизації додали б джитер дзвінкам. Детальніше рівня Senior: голосу потрібна наднизька затримка/джитер (суворий пріоритет `PQ1` з лімітом). Трафіку control plane (`CS6`) потрібна гарантована смуга без втрат (наприклад, мінімум 5% смуги), щоб keepalive і дампи LISP Pub/Sub виживали при перевантаженнях без впливу на аудіо.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Наскрізний аудит маркування QoS у VXLAN-GPO',
        objectives: [
          'Перевірити байтову арифметику `TOS ↔ DSCP`',
          'Ізолювати відсутні зовнішні черги на хопах underlay'
        ],
        steps: [
          'Обчисліть точні шістнадцяткові та десяткові значення `TOS` (за `ECN=0`) для `EF (46)`, `AF41 (34)`, `CS3 (24)`, `CS6 (48)` і `CS1 (8)`.',
          'Поясніть, чому маркування голосу `EF` на порту доступу `C9300` не захищає аудіо, якщо **комутатор ядра underlay** використовує типову чергу FIFO.',
          'Простежте, де саме ламається пріоритет `EF`, якщо клієнт `Wi-Fi 6E` не має узгодженого відображення `WMM UP → DSCP`.'
        ]
      }
    },
    {
      title: 'Zachowanie QoS w enkapsulacji VXLAN-GPO (zaufanie DSCP, kopiowanie nagłówka zewnętrznego i kolejkowanie)',
      designBrief:
        'Zachowaj SLA end-to-end dla głosu, wideo i aplikacji krytycznych w overlay SD-Access, opanowując kopiowanie DSCP w trybie **Uniform Mode** przy enkapsulacji VXLAN-GPO, granice zaufania, kolejkowanie 1P7Q3T (Catalyst 9000) oraz mapowanie QoS między siecią bezprzewodową i przewodową.',
      overview:
        'Przełączniki underlay w Cisco SD-Access **nigdy nie zaglądają do wnętrza payloadu VXLAN-GPO**! Jeśli wejściowy Fabric Edge zostawi DSCP zewnętrznego nagłówka IP równe `0` (`BE` / Best Effort), każde połączenie głosowe (`EF` / `DSCP 46`) i strumień wideo (`AF41` / `DSCP 34`) zostanie zdławione w kolejce best-effort podczas przeciążenia underlay! Domyślnie SD-Access na Catalyst 9000 stosuje **kopiowanie DSCP w stylu Uniform (RFC 2983)**: wartość **DSCP** wewnętrznego pakietu IP jest dosłownie kopiowana do **zewnętrznego nagłówka IP VXLAN-GPO** podczas enkapsulacji, aby przełączniki underlay stosowały identyczne sprzętowe kolejkowanie priorytetowe (`PQ`) i harmonogramowanie WRR.',
      keyConcepts: [
        {
          term: 'Kopiowanie DSCP do nagłówka zewnętrznego (semantyka Encap i Decap)',
          detail: 'Podczas wejściowej **enkapsulacji** ASIC kopiuje **wewnętrzny DSCP po polityce** (po ewentualnym policingu/remarkowaniu na porcie dostępowym!) do bajtu `DSCP` zewnętrznego IPv4 lub `Traffic Class` zewnętrznego IPv6. Przy wyjściowej **dekapsulacji** standardowy SD-Access przywraca/zachowuje wewnętrzny DSCP (albo reguły remarkowania w trybie Uniform, jeśli tranzyt zmienił nagłówek zewnętrzny — sprawdź dokładny model polityki IOS XE!).'
        },
        {
          term: 'Brzeg dostępowy Zero-Trust (klasyfikacja i remarking przed enkapsulacją)',
          detail: 'Nigdy ślepo nie ufaj DSCP z niezarządzanych laptopów użytkowników ani czujników IoT! Stosuj **wejściowe QoS policy-map** (`Catalyst Center Application Policy`) na portach dostępowych Fabric Edge, klasyfikując Teams/Voice (`EF 46`), Video (`AF41 34`), Signaling (`CS3 24`) i Scavenger (`CS1 8`) **zanim** enkapsulacja VXLAN-GPO skopiuje znacznik do underlay.'
        },
        {
          term: 'Model kolejkowania underlay (Catalyst 9000 `1P7Q3T` / `2P6Q3T`)',
          detail: 'Każde łącze underlay (uplink Edge ↔ Spine/Core ↔ Border) MUSI mieć symetryczne **kolejkowanie AutoQoS/Catalyst Center** — kierujące `EF (46)` do ścisłej **Priority Queue 1 (`PQ1`)** z ograniczonym policingiem, aby głos nie zagłodził ruchu sterującego routingu (`CS6 48` / `CS7 56` dla IS-IS, BGP, LISP TCP/4342!).'
        },
        {
          term: 'Ochrona ruchu sterującego LISP i underlay (`CS6`)',
          detail: 'Nigdy nie wrzucaj `TCP/4342` LISP Pub/Sub, `IS-IS`, `OSPF` ani `BGP` do domyślnego `BE (0)`! Ramki control plane Catalyst 9000 są oznaczane jako `CS6 (48)`, aby keepalive routingu i LISP przetrwały 100% wysycenie łącza.'
        }
      ],
      architectureDetails: [
        'Wyrównanie mapowania Wi-Fi → sieć przewodowa: na punktach dostępowych Fabric Wireless kliencki **802.11e WMM User Priority (`UP 6`/`UP 5`)** mapuje się zgodnie z **RFC 8325** na DSCP (`EF 46` / `AF41 34`) *w* zewnętrznym nagłówku VXLAN-GPO wysyłanym przez AP — utrzymując ścisły priorytet Teams/VoIP od powietrza po przewodowy uplink Fabric Edge!',
        'Ostrzeżenie przed zagłodzeniem Priority Queue: ścisły priorytet (`PQ1`) bez ograniczenia policingiem pozwala złośliwemu ruchowi `DSCP 46` zagłodzić nawet keepalive `CS6`! Zawsze limituj `PQ` (typowo `10–30%` pasma łącza) i klasyfikuj/obniżaj priorytet na niezaufanych portach.',
        'Warunek wstępny i ostrzeżenie o ryzyku: asymetryczna polityka QoS (np. remarkowanie `EF → 0` na pojedynczym łączu tranzytowym rdzenia) po cichu psuje jakość głosu w całym kampusie bez żadnego alarmu o padnięciu portu!',
        'Deterministyczny rollback: zapisz liczniki dropów `show policy-map interface <uplink>` przed zmianą szablonów QoS Catalyst Center Application Policy; natychmiast wycofaj zmianę, jeśli dropy w kolejkach `PQ` lub `CS6` rosną pod normalnym obciążeniem.'
      ],
      cliTitles: [
        'Fabric Edge — inspekcja remarkowania portu dostępowego i kolejkowania DSCP na uplinku (Simulated)',
        'Fabric Edge — potwierdzenie zachowania DSCP w VXLAN-GPO testowym pingiem (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Wysłanie `20` pakietów oznaczonych `TOS 184 (DSCP EF 46)` zwiększa liczniki `VOICE_EF` Priority Level 1 na uplinku `Te1/1/1` przy **`0` dropów**, podczas gdy dropy przeciążenia masowego pozostają ściśle odizolowane w `class-default` (`14209`).',
      comparisonTable: {
        title: 'Standardowe mapowanie DSCP → kolejka underlay w SD-Access enterprise',
        headers: ['Klasa ruchu', 'DSCP (Dec / Nazwa)', 'Kopia do nagłówka zewnętrznego?', 'Rola kolejki underlay'],
        rows: [
          ['Network Control (LISP/IS-IS/BGP)', '`48 (CS6)`', 'Generowane w zewnętrznym IP', 'Gwarantowana kolejka pasma (zero dropów)'],
          ['Real-Time Voice (VoIP/Teams)', '`46 (EF)`', 'Kopiowane wewnętrzny → zewnętrzny', 'Strict Priority (`PQ1`, limitowana)'],
          ['Interactive Video', '`34 (AF41)`', 'Kopiowane wewnętrzny → zewnętrzny', 'Gwarantowane pasmo / `PQ2` (niski jitter)'],
          ['Call Signaling', '`24 (CS3)`', 'Kopiowane wewnętrzny → zewnętrzny', 'Chroniona kolejka pasma'],
          ['Scavenger / Bulk Backup', '`8 (CS1)`', 'Kopiowane wewnętrzny → zewnętrzny', 'Minimalne pasmo / odrzucana jako pierwsza']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jakość głosu spada (jitter/przerywanie) podczas dużych kopii zapasowych mimo istnienia polityk QoS na portach użytkowników',
          causes: [
            'Na uplinku underlay brakuje pasującej wyjściowej polityki kolejkowania lub zewnętrzny DSCP jest nadpisywany do `0` (`BE`) na przełączniku tranzytowym.',
            'Błędna mapa WMM-to-DSCP na AP, zostawiająca głos oznaczony jako `BE` przed enkapsulacją VXLAN-GPO.'
          ],
          resolution: [
            'Uruchom `show policy-map interface <uplink> output` na każdym skoku między `FE-11` a `FE-12` — potwierdź przyrost liczników `VOICE_EF` i `0` dropów.',
            'Przechwyć zewnętrzne IP DSCP na tapie underlay, aby sprawdzić `0xB8` (`TOS 184` = `DSCP 46` przy `ECN 0`).'
          ]
        },
        {
          symptom: 'Użytkownik na porcie dostępowym uruchamia torrent/backup ręcznie oznaczony jako `DSCP 46`, zrywając prawdziwe rozmowy głosowe',
          causes: [
            'Przełącznik ślepo ufa znacznikom `EF` od klienta bez wejściowego policingu/remarkowania na porcie użytkownika.'
          ],
          resolution: [
            'Wdróż wejściowy QoS zero-trust na portach dostępowych, remarkując nieznany ruch masowy na `BE (0)` / `CS1 (8)` przed enkapsulacją VXLAN-GPO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Fabric Edge musi kopiować wewnętrzną wartość DSCP do zewnętrznego nagłówka IP VXLAN-GPO?',
          a: 'B1-B2: Ponieważ przełączniki rdzenia underlay patrzą tylko na zewnętrzny nagłówek IP — nie otwierają tunelu, by odczytać wewnętrzne oznaczenia głosu/wideo. Szczegół poziomu Senior: bez kopiowania zewnętrznego DSCP (w stylu Uniform RFC 2983) cały enkapsulowany ruch wygląda jak Best Effort (`DSCP 0`) dla tranzytu underlay. Kopiowanie *wewnętrznego DSCP po polityce* do bajtu zewnętrznego IPv4 `DSCP` / IPv6 `Traffic Class` zachowuje kolejki ścisłego priorytetu (`EF 46`, `AF41 34`) end-to-end.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `TOS 184` w rozszerzonym pingu IOS a `DSCP 46 (EF)`?',
          a: 'B1-B2: Oznaczają dokładnie ten sam priorytet; `TOS` obejmuje dodatkowo dwa młodsze bity ECN. Szczegół poziomu Senior: 6-bitowy DSCP zajmuje górne bity 8-bitowego bajtu IPv4 Type-of-Service / IPv6 Traffic Class. Pomnożenie `DSCP 46` przez `4` (przesunięcie w lewo o 2 bity z `ECN=00`) daje dziesiętnie **`184`** (`0xB8`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak powstrzymać nieuprawniony laptop przed oznaczaniem backupu jako `DSCP 46` i zagłodzeniem kampusowego VoIP?',
          a: 'B1-B2: Nigdy nie ufaj tagom DSCP klienta na portach dostępowych — przeklasyfikuj i remarkuj ruch przed wejściem do fabryki. Szczegół poziomu Senior: zastosuj wejściową klasyfikację/policing QoS na portach dostępowych Fabric Edge według zweryfikowanych sygnatur głosu/wideo lub zaufanej granicy telefonu IP przez CDP/LLDP; remarkuj nieautoryzowany `EF` na `BE (0)` lub `CS1 (8)` *przed* enkapsulacją VXLAN-GPO, aby nagłówek zewnętrzny przenosił oczyszczony DSCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `TCP/4342` (LISP) i `IS-IS/OSPF` powinny pozostać w kolejce `CS6` zamiast dzielić `PQ1` z głosem?',
          a: 'B1-B2: Ciężki ruch głosowy mógłby zagłodzić pakiety sterujące, a duże impulsy routingu dodałyby jitter do rozmów. Szczegół poziomu Senior: głos wymaga bardzo małych opóźnień/jittera (`PQ1` ścisły priorytet z limitem). Ruch control plane (`CS6`) potrzebuje gwarantowanego pasma bez strat (np. minimum 5%), aby keepalive i zrzuty LISP Pub/Sub przetrwały przeciążenia bez psucia jakości audio.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt znakowania QoS end-to-end w VXLAN-GPO',
        objectives: [
          'Zweryfikować matematykę bajtową `TOS ↔ DSCP`',
          'Wyizolować brakujące kolejkowanie zewnętrzne na skokach underlay'
        ],
        steps: [
          'Oblicz dokładne wartości szesnastkowe i dziesiętne `TOS` (dla `ECN=0`) dla `EF (46)`, `AF41 (34)`, `CS3 (24)`, `CS6 (48)` i `CS1 (8)`.',
          'Wyjaśnij, dlaczego oznaczenie głosu jako `EF` na porcie dostępowym `C9300` nie chroni audio, jeśli **przełącznik rdzenia underlay** używa domyślnej kolejki FIFO.',
          'Wskaż miejsce, w którym najpierw pęka ochrona priorytetu `EF`, gdy klient `Wi-Fi 6E` nie ma dopasowanego mapowania `WMM UP → DSCP`.'
        ]
      }
    }
  );

  // 17. sda5c4-vxlan-ecmp-entropy-hashing
  regTopic(
    'cisco',
    'sda5c4-vxlan-ecmp-entropy-hashing',
    {
      title: 'Хешування VXLAN ECMP в underlay, ентропія порту джерела UDP та запобігання поляризації',
      designBrief:
        'Усувайте перевантажені поодинокі лінки та недовантажені паралельні транки underlay, розуміючи, як SD-Access обчислює хеш ентропії **зовнішнього порту джерела UDP VXLAN** і як запобігти **поляризації хешу ECMP** на багаторівневих топологіях spine/core.',
      overview:
        'Уявіть топологію spine/core із **чотирма рівноцінними лінками 100G** — але один лінк завантажений на 94% із дропами, тоді як три інші простоюють на 8%! Такий класичний збій трапляється з тунелями щоразу, коли маршрутизатори underlay хешують **лише** зовнішній IP-заголовок (`192.0.2.11 → 192.0.2.12`) і фіксований порт призначення (`4789`). Cisco SD-Access розвʼязує ентропію потоків, хешуючи **5-tuple внутрішнього пакета** у **зовнішній ефемерний порт джерела UDP** (`49152–65535`). Утім, **поляризація хешу ECMP** все одно можлива, якщо два послідовні рівні маршрутизаторів запускають **абсолютно однаковий алгоритм і seed хешування**!',
      keyConcepts: [
        {
          term: 'Чому хешування лише зовнішніх полів не працює для VXLAN',
          detail: 'Кожен потік між `FE-11` і `Border-21` має **абсолютно однакові** Outer Src IP (`192.0.2.11`), Outer Dst IP (`192.0.2.21`), Protocol (`UDP 17`) і Outer Dst Port (`4789`). Без зміни **зовнішнього порту джерела UDP** 10 000 користувацьких потоків виглядають для ECMP/LACP underlay як *один гігантський elephant-потік*!'
        },
        {
          term: 'Ентропія порту джерела UDP VXLAN (RFC 7348 §5)',
          detail: 'Під час інкапсуляції ASIC вхідного Fabric Edge хешує **внутрішній пакет** (`Src IP, Dst IP, Proto, L4 Src/Dst Port`) у детермінований ефемерний **зовнішній UDP Source Port** (`49152–65535` за рекомендацією RFC 7348). Оскільки хеш детермінований для кожного потоку, усі пакети сесії TCP X отримують **той самий** зовнішній порт — уникаючи перевпорядкування пакетів та рівномірно розподіляючи тисячі потоків!'
        },
        {
          term: 'Поляризація хешу ECMP та Port-Channel',
          detail: 'Припустімо, Tier-1 (Distribution) і Tier-2 (Core) обидва налаштовують ідентичне хешування `src-dst-mixed-ip-port` з **абсолютно однаковим типовим seed**. Кожен потік, направлений на лінк `0` рівня Tier-1, потрапляє в той самий кошик за модулем, тож Tier-2 знову хешує їх УСІ на свій лінк `0`! Використання **унікальних per-switch hash seed** (автоматично з MAC шасі/universal ID в IOS XE `platform load-balance` / `port-channel load-balance`) ламає поляризацію!'
        },
        {
          term: 'Симетричне хешування проти stateful-пристроїв',
          detail: 'Прямий (`A→B`) і зворотний (`B→A`) потоки дають різні внутрішні хеші, отже й **різні** зовнішні порти джерела UDP — цілком нормально для stateless-маршрутизаторів underlay! Лише стежте, щоб stateful NGFW стояли *поза* фабрикою VXLAN (за Border) або мали увімкнену симетричну інспекцію сесій.'
        }
      ],
      architectureDetails: [
        'Критичне правило хешування underlay: кожен комутатор/маршрутизатор underlay (разом із LACP EtherChannel!) МАЄ включати **порти Layer 4 (`UDP source port`)** в алгоритм балансування (`src-dst-mixed-ip-port`). Якщо хоча б один комутатор ядра впаде назад до самого лише `src-dst-ip`, **100% трафіку VXLAN-GPO між двома loopback зафіксується на одному лінку**!',
        'Гарантія порядку пакетів усередині потоку: ніколи не використовуйте по-пакетне (per-packet round-robin) балансування на underlay SD-Access! Мікроскопічна різниця затримок між паралельною оптикою перевпорядковує сегменти TCP, руйнуючи пропускну здатність через потрійні дубльовані ACK.',
        'Передумова та попередження про ризик: зміна `port-channel load-balance` або політики хешування CEF на живому ядрі короткочасно переносить активні потоки на інші лінки (можливий мінімальний джитер перевпорядкування на 1 пакет). Плануйте зміни на ядрі у вікно низького навантаження.',
        'Детермінований відкат: зафіксуйте `show etherchannel load-balance` та `show interfaces <member> | include rate` на всіх паралельних гілках ECMP/LACP перед налаштуванням методів хешування чи унікальних seed.'
      ],
      cliTitles: [
        'Ядро underlay — перевірка L4-обізнаного хешування ECMP і Port-Channel (Simulated)',
        'Ядро underlay — налаштування L4-хешу та унікального universal seed (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show etherchannel load-balance` підтверджує `src-dst-mixed-ip-port` (із урахуванням Layer 4), а паралельні лінки 10G/100G показують збалансоване 5-хвилинне завантаження (у межах ±10–15% за звичайної кількості корпоративних потоків) замість одного перевантаженого лінку.',
      comparisonTable: {
        title: 'Вплив налаштувань хешування underlay на VXLAN-GPO',
        headers: ['Режим хешу в underlay', 'Бачить зовнішній UDP Src Port?', 'Розподіл на 4 лінках', 'Вердикт'],
        rows: [
          ['`src-dst-mac`', 'Ні', 'Жахливо (увесь трафік на 1 лінку)', 'Зламано для VXLAN'],
          ['`src-dst-ip`', 'Ні', 'Погано (різниться лише по парах Edge↔Border)', 'Часте залипання elephant-потоків'],
          ['`src-dst-mixed-ip-port`', '**Так** (читає порт ентропії!)', 'Відмінно для тисяч потоків', '**Рекомендовано**'],
          ['Per-packet round-robin', 'Н/З', 'Рівно, **але перевпорядковує TCP**', '**Заборонено**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Один лінк 10G/40G у 4-портовому LACP-бандлі завантажений на 95% із дропами, а інші 3 стоять нижче 5%',
          causes: [
            'Комутатор underlay використовує балансування `src-dst-ip` або `src-dst-mac`, ігноруючи динамічний зовнішній порт джерела UDP VXLAN.',
            'Один величезний потік бекапу (один внутрішній 5-tuple) легітимно лягає на один лінк (неможливо чисто розрізати один TCP-потік без перевпорядкування).'
          ],
          resolution: [
            'Виконайте `show etherchannel load-balance` і `show interfaces <member> | include rate`.',
            'Якщо налаштовано лише IP/MAC, переключіть на `src-dst-mixed-ip-port`; якщо домінує один elephant-потік, регулюйте QoS/лімітування бекапів, а не per-packet хешування.'
          ]
        },
        {
          symptom: 'Лінки Tier-1 балансуються рівномірно, але лінки ядра Tier-2 стабільно використовують лише 2 із 4 рівноцінних шляхів',
          causes: [
            'Класична **поляризація хешу ECMP** — ідентичний поліном і seed хешування на послідовних рівнях комутаторів.'
          ],
          resolution: [
            'Переконайтеся, що `ip cef load-sharing algorithm include-ports` використовує `universal` (унікальний seed із шасі) на обох рівнях Tier-1 і Tier-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутаторам underlay потрібне хешування за портами Layer 4 (`src-dst-mixed-ip-port`) при перенесенні VXLAN-GPO?',
          a: 'B1-B2: Тому що кожен тунельний пакет між двома комутаторами має однакові зовнішні IP та порт призначення `4789`; змінюється лише зовнішній порт джерела UDP для кожного потоку. Детальніше рівня Senior: за RFC 7348 §5 інкапсулюючий ASIC хешує внутрішній 5-tuple у зовнішній ефемерний порт джерела UDP (`49152–65535`). Якщо комутатор underlay хешує лише `src-dst-ip`, він згортає тисячі користувацьких потоків в один лінк ECMP або LACP.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке поляризація хешу ECMP і чому вона шкодить дворівневим кампусним ядрам?',
          a: 'B1-B2: Вона стається, коли два рівні комутаторів використовують ту саму формулу вибору лінків, випадково зганяючи весь трафік на кілька шляхів. Детальніше рівня Senior: якщо Distribution і Core мають однакові алгоритми та seed хешування, трафік, уже відфільтрований у кошик `k` на Tier-1, повторно хешується прямо в кошик `k` на Tier-2 — залишаючи паралельні лінки Tier-2 порожніми. Унікальні per-switch seed (алгоритм CEF `universal`) розкорельовують сусідні хопи.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому не можна використати по-пакетне балансування round-robin для розвантаження одного забитого лінку в underlay SD-Access?',
          a: 'B1-B2: Тому що пакети одного TCP-зʼєднання можуть приходити не по порядку, різко сповільнюючи зʼєднання. Детальніше рівня Senior: найменша різниця затримок/черг між паралельною оптикою викликає прибуття сегментів TCP поза порядком — запускаючи потрійні дубльовані ACK, хибне зменшення вікна перевантаження та обвал пропускної здатності. Хешування per-flow зберігає порядок усередині кожного внутрішнього потоку.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому одна TCP-сесія бекапу на `10G` не отримує `40G` через чотири обʼєднані `10G` лінки у SD-Access?',
          a: 'B1-B2: Тому що всі пакети цієї однієї сесії мають однаковий хеш, тож усі йдуть одним лінком. Детальніше рівня Senior: порт ентропії VXLAN обчислюється детерміновано з внутрішнього 5-tuple. Один потік бекапу TCP породжує один фіксований зовнішній UDP source port і тому йде одним `10G` лінком — щоб задіяти всі чотири гілки, потрібні багатопотокові бекапи або паралельні TCP-сокети.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка underlay ECMP і поляризації',
        objectives: [
          'Перевірити L4-хешування уздовж шляху Edge → Distribution → Core',
          'Відрізнити один elephant-потік від помилки хешування лише за IP'
        ],
        steps: [
          'Якщо 500 одночасних потоків HTTPS між `FE-11` і `Border-21` на 100% закріплені на `Te1/0/1` у 4-лінковому бандлі, назвіть точну команду, що доводить провину `src-dst-ip`.',
          'Порівняйте рішення для (a) 500 потоків на 1 лінку проти (b) 1 єдиного потоку бекапу SMB на 1 лінку.',
          'Поясніть, чому seed хешування `universal` у CEF усувають поляризацію на двох рівнях.'
        ]
      }
    },
    {
      title: 'Hashowanie ECMP VXLAN w underlay, entropia portu źródłowego UDP i zapobieganie polaryzacji',
      designBrief:
        'Wyeliminuj przeciążone pojedyncze łącza i niedociążone równoległe trunki underlay, rozumiejąc sposób obliczania hasha entropii **zewnętrznego portu źródłowego UDP VXLAN** oraz zapobiegania **polaryzacji hasha ECMP** w wielowarstwowych topologiach spine/core.',
      overview:
        'Wyobraź sobie topologię spine/core z **czterema równokosztowymi łączami 100G** — lecz jedno łącze ma 94% zajętości i dropy, podczas gdy pozostałe trzy stoją na 8%! Taka klasyczna awaria występuje w tunelach zawsze, gdy routery underlay hashują **tylko** zewnętrzny nagłówek IP (`192.0.2.11 → 192.0.2.12`) i stały port docelowy (`4789`). Cisco SD-Access rozwiązuje entropię przepływów, hashując **5-krotkę wewnętrznego pakietu** do **zewnętrznego efemerycznego portu źródłowego UDP** (`49152–65535`). Mimo to **polaryzacja hasha ECMP** nadal może zajść, gdy dwie kolejne warstwy routerów używają **identycznego algorytmu i ziarna (seed) hashowania**!',
      keyConcepts: [
        {
          term: 'Dlaczego hashowanie samych pól zewnętrznych zawodzi dla VXLAN',
          detail: 'Każdy przepływ między `FE-11` a `Border-21` dzieli **identyczne** Outer Src IP (`192.0.2.11`), Outer Dst IP (`192.0.2.21`), Protocol (`UDP 17`) i Outer Dst Port (`4789`). Bez zmiennego **zewnętrznego portu źródłowego UDP** 10 000 przepływów użytkowników wygląda dla ECMP/LACP underlay jak *jeden ogromny przepływ elephant*!'
        },
        {
          term: 'Entropia portu źródłowego UDP VXLAN (RFC 7348 §5)',
          detail: 'Przy enkapsulacji układ ASIC wejściowego Fabric Edge hashuje **wewnętrzny pakiet** (`Src IP, Dst IP, Proto, L4 Src/Dst Port`) na deterministyczny efemeryczny **zewnętrzny UDP Source Port** (`49152–65535` wg RFC 7348). Ponieważ hash jest deterministyczny dla przepływu, wszystkie pakiety sesji TCP X otrzymują **ten sam** port zewnętrzny — bez zmiany kolejności pakietów i z równym rozłożeniem tysięcy przepływów!'
        },
        {
          term: 'Polaryzacja hasha ECMP i Port-Channel',
          detail: 'Załóżmy, że Tier-1 (Distribution) i Tier-2 (Core) oba stosują identyczne `src-dst-mixed-ip-port` z **identycznym domyślnym ziarnem (seed)**. Każdy przepływ skierowany na łącze `0` w Tier-1 wpada do tego samego koszyka modulo, więc Tier-2 ponownie hashuje je WSZYSTKIE na swoje łącze `0`! Użycie **unikalnych per-switch hash seed** (wyprowadzanych automatycznie z MAC chassis/universal ID w IOS XE `platform load-balance` / `port-channel load-balance`) łamie polaryzację!'
        },
        {
          term: 'Symetryczne hashowanie vs urządzenia stanowe',
          detail: 'Przepływ w przód (`A→B`) i powrotny (`B→A`) dają inne wewnętrzne hashe, a więc **inne** zewnętrzne porty źródłowe UDP — zupełnie poprawnie dla bezstanowych routerów underlay! Upewnij się jedynie, że stanowe NGFW leżą *poza* fabryką VXLAN (za Borderami) lub mają włączoną symetryczną inspekcję sesji.'
        }
      ],
      architectureDetails: [
        'Krytyczna zasada hashowania underlay: każdy przełącznik/router underlay (włącznie z LACP EtherChannel!) MUSI uwzględniać **porty warstwy 4 (`UDP source port`)** w algorytmie równoważenia (`src-dst-mixed-ip-port`). Jeśli choć jeden przełącznik rdzenia wróci do samego `src-dst-ip`, **100% ruchu VXLAN-GPO między parą loopbacków przypnie się do jednego łącza**!',
        'Gwarancja kolejności pakietów per flow: nigdy nie używaj równoważenia per-packet round-robin w underlay SD-Access! Drobne różnice opóźnień między równoległą optyką przestawiają kolejność segmentów TCP, załamując przepustowość przez zduplikowane ACK.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana `port-channel load-balance` lub polityki hashowania CEF na żywym rdzeniu chwilowo przesuwa aktywne przepływy na inne łącza (możliwy drobny jitter 1 pakietu). Planuj takie zmiany w oknie niskiego ruchu.',
        'Deterministyczny rollback: zapisz `show etherchannel load-balance` i `show interfaces <member> | include rate` na wszystkich równoległych nogach ECMP/LACP przed strojeniem metod hashowania lub unikalnych seedów.'
      ],
      cliTitles: [
        'Rdzeń underlay — weryfikacja hashowania L4-aware ECMP i Port-Channel (Simulated)',
        'Rdzeń underlay — konfiguracja hasha L4 i unikalnego universal seed (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show etherchannel load-balance` potwierdza `src-dst-mixed-ip-port` (świadome warstwy 4), a równoległe łącza 10G/100G wykazują wyrównane 5-minutowe wykorzystanie (w granicach ±10–15% przy typowej liczbie przepływów firmowych) zamiast jednego wysyconego łącza.',
      comparisonTable: {
        title: 'Wpływ konfiguracji hashowania underlay na VXLAN-GPO',
        headers: ['Tryb hasha w underlay', 'Widzi zewnętrzny UDP Src Port?', 'Rozkład na 4 łączach', 'Werdykt'],
        rows: [
          ['`src-dst-mac`', 'Nie', 'Fatalny (cały ruch na 1 łączu)', 'Zepsute dla VXLAN'],
          ['`src-dst-ip`', 'Nie', 'Słaby (różni się tylko per para Edge↔Border)', 'Częste przyklejanie przepływów elephant'],
          ['`src-dst-mixed-ip-port`', '**Tak** (czyta port entropii!)', 'Doskonały dla tysięcy przepływów', '**Zalecane**'],
          ['Per-packet round-robin', 'Nd.', 'Równy, **ale miesza kolejność TCP**', '**Zabronione**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pojedyncze łącze 10G/40G w 4-portowym bundle LACP ma 95% z dropami, a pozostałe 3 są poniżej 5%',
          causes: [
            'Przełącznik underlay używa równoważenia `src-dst-ip` lub `src-dst-mac`, ignorując zmienny zewnętrzny port źródłowy UDP VXLAN.',
            'Jeden ogromny przepływ backupu (jedna wewnętrzna 5-krotka) poprawnie trafia na jedno łącze (nie da się podzielić jednego przepływu TCP bez zmiany kolejności).'
          ],
          resolution: [
            'Sprawdź `show etherchannel load-balance` oraz `show interfaces <member> | include rate`.',
            'Jeśli używane jest samo IP/MAC, zmień na `src-dst-mixed-ip-port`; jeśli dominuje jeden przepływ elephant, dostrój QoS/limity backupu zamiast hashowania per-packet.'
          ]
        },
        {
          symptom: 'Łącza Tier-1 rozkładają ruch równomiernie, ale łącza rdzenia Tier-2 konsekwentnie wykorzystują tylko 2 z 4 równokosztowych ścieżek',
          causes: [
            'Klasyczna **polaryzacja hasha ECMP** — identyczny wielomian i seed hashowania na kolejnych warstwach przełączników.'
          ],
          resolution: [
            'Upewnij się, że `ip cef load-sharing algorithm include-ports` używa `universal` (unikalny seed z chassis) na obu warstwach Tier-1 i Tier-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełączniki underlay potrzebują hashowania po portach warstwy 4 (`src-dst-mixed-ip-port`) dla VXLAN-GPO?',
          a: 'B1-B2: Ponieważ każdy pakiet tunelu między dwoma przełącznikami ma te same zewnętrzne IP i port docelowy `4789`; zmienia się tylko zewnętrzny port źródłowy UDP per przepływ. Szczegół poziomu Senior: zgodnie z RFC 7348 §5 enkapsulujący ASIC hashuje wewnętrzną 5-krotkę do efemerycznego portu źródłowego UDP (`49152–65535`). Gdy przełącznik underlay hashuje tylko `src-dst-ip`, zwija tysiące przepływów użytkowników na jedno łącze ECMP lub LACP.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest polaryzacja hasha ECMP i dlaczego szkodzi dwuwarstwowym rdzeniom kampusowym?',
          a: 'B1-B2: Zdarza się, gdy dwie warstwy przełączników używają dokładnie tego samego wzoru do wyboru łączy, przypadkowo spychając cały ruch na nieliczne ścieżki. Szczegół poziomu Senior: jeśli Distribution i Core mają identyczne algorytmy i seedy hasha, ruch odfiltrowany do koszyka `k` na Tier-1 zostaje ponownie zhashowany wprost do koszyka `k` na Tier-2 — zostawiając równoległe łącza Tier-2 puste. Unikalne per-switch seedy (algorytm CEF `universal`) dekorelują kolejne skoki.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nie można użyć równoważenia per-packet round-robin do odciążenia jednego wysyconego łącza w underlay SD-Access?',
          a: 'B1-B2: Ponieważ pakiety z jednej sesji TCP mogą dotrzeć w złej kolejności, dramatycznie spowalniając połączenie. Szczegół poziomu Senior: niewielkie różnice opóźnień/kolejek na równoległej optyce powodują przemieszanie segmentów TCP — wywołując potrójne duplikaty ACK, fałszywy backoff przeciążeniowy i załamanie przepustowości. Hashowanie per-flow zachowuje kolejność w obrębie każdego przepływu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pojedyncza sesja backupu TCP `10G` nie dostaje `40G` na czterech połączonych łączach `10G` w SD-Access?',
          a: 'B1-B2: Ponieważ wszystkie pakiety tej jednej sesji mają ten sam hash, więc idą jednym łączem. Szczegół poziomu Senior: port entropii VXLAN jest wyliczany deterministycznie z wewnętrznej 5-krotki. Pojedynczy strumień backupu TCP generuje jeden stały zewnętrzny UDP source port i dlatego korzysta z jednego łącza `10G` — do wykorzystania czterech nóg potrzebne są wielostrumieniowe backupy lub równoległe gniazda TCP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ćwiczenie weryfikacji ECMP i polaryzacji w underlay',
        objectives: [
          'Przeprowadzić audyt hashowania L4 na trasie Edge → Distribution → Core',
          'Odróżnić pojedynczy przepływ elephant od błędu hashowania po samym IP'
        ],
        steps: [
          'Dla 500 równoczesnych przepływów HTTPS między `FE-11` a `Border-21` przypiętych w 100% do `Te1/0/1` w 4-łączowym bundle podaj dokładną komendę dowodzącą winy `src-dst-ip`.',
          'Porównaj naprawę dla (a) 500 przepływów na 1 łączu vs (b) 1 pojedynczego przepływu backupu SMB na 1 łączu.',
          'Wyjaśnij, dlaczego seedy hashowania `universal` w CEF usuwają polaryzację dwuwarstwową.'
        ]
      }
    }
  );

  // 18. sda5c4-vxlan-macsec-8021ae-combined
  regTopic(
    'cisco',
    'sda5c4-vxlan-macsec-8021ae-combined',
    {
      title: 'MACsec (IEEE 802.1AE) у поєднанні з SD-Access VXLAN-GPO: безпека underlay проти кінцевих точок',
      designBrief:
        'Накладайте **IEEE 802.1AE MACsec** (`GCM-AES-128/256`) на повній швидкості лінку прямо під SD-Access VXLAN-GPO — розрізняючи **міжкомутаторний MACsec underlay** та **клієнтський EAP-MKA MACsec**, точні правила накладних витрат/MTU і нюанси операторських лінків WAN/Metro-E.',
      overview:
        'Запамʼятайте ключову істину безпеки: **VXLAN-GPO НЕ дає жодного шифрування!** Він інкапсулює користувацьке корисне навантаження, VNI орендарів і TrustSec SGT відкритим текстом по underlay. Щоб захиститися від прослуховування оптики, перехоплення dark-fiber або несанкціонованих підключень у кросовій, підприємства поєднують SD-Access з **IEEE 802.1AE MACsec** (узгоджується через **MKA**, IEEE 802.1X-2010) на швидкості лінку у кремнії Catalyst 9000. Оскільки MACsec шифрує **по-хопово на Layer 2** — *поверх* заголовка VXLAN-GPO + Outer IP — кожен лінк між Edge, Distribution, Core і Border отримує повну конфіденційність та цілісність із **нульовою втратою продуктивності** та без втручання у LISP/ECMP/QoS!',
      keyConcepts: [
        {
          term: 'Міжкомутаторний MACsec underlay (статичний PSK / MKA)',
          detail: 'Кожен L3-лінк точка-точка в underlay запускає **MKA** (попередньо спільні ключі CKN/CAK, що автоматично ротуються через Catalyst Center або CLI). Апаратура шифрує весь зовнішній IP + UDP `4789` + VXLAN-GPO (`SGT` + `VNI`!) + внутрішній пакет на виході та розшифровує на наступному комутаторі — зберігаючи повну L3-маршрутизацію, ECMP-хешування і черги DSCP усередині ядра!'
        },
        {
          term: 'Клієнтський / хостовий MACsec (EAP-MKA через ISE)',
          detail: 'Окремо від underlay! Захищені робочі станції запускають **802.1X EAP-TLS**, виводячи динамічний ключ MACsec (`MSK → CAK`) із портом доступу Fabric Edge. Лінк хоста шифрується від NIC до порту доступу; Edge розшифровує його, застосовує SGT/SGACL, перепаковує у **VXLAN-GPO** та передає через **MACsec-лінки underlay** — два незалежні по-хопові шари шифрування.'
        },
        {
          term: 'Накладні витрати в дроті та захист від повтору (+32 байти)',
          detail: 'GCM-AES-128/256 із **8-байтним SCI** додає **`32 байти`** у дроті (`16 B` SecTAG + `16 B` ICV; `24 B` без SCI). Примітка: у сумі з `50 B` накладних витрат VXLAN-GPO IPv4 мінімальний кадр у дроті для внутрішнього IP-пакета `1500 B` становить **`1600 байт`** (`1604 B` із зовнішнім `802.1Q`) — легко вміщується у `system mtu 9100`, але смертельно для неналаштованих `1500 B` лінків Metro-E!'
        },
        {
          term: 'Застереження щодо операторського WAN / Metro-E MACsec',
          detail: 'Міжкомутаторний MACsec вимагає **прямої суміжності Layer 2** (прозорість EtherType `0x88E5` / EAPOL `0x888E`)! Стандартні операторські L3 MPLS/VRF WAN відкидають кадри MACsec; для L3-транзиту між будівлями/сайтами використовуйте **WAN MACsec** (якщо оператор пропускає `0x888E`/`0x88E5` із `>= 1600 B` MTU) АБО **IPsec** (`SD-Access IP Transit` / VPN маршрутизатора).'
        }
      ],
      architectureDetails: [
        'Чому MACsec кращий за IPsec усередині кампусного underlay: MACsec працює нативно на **повній швидкості 10G/25G/40G/100G** на портах Catalyst 9300/9500/9600 із **мікросекундною затримкою**, без зоопарку тунельних інтерфейсів і без погіршення ECMP (кожний комутатор розшифровує по-хопово, щоб нормально інспектувати зовнішній IP, QoS та ECMP, тоді як пасивні відводи оптики бачать лише шифротекст!).',
        'Синергія TrustSec + MACsec (захист SGT!): без MACsec зловмисник на відводі оптики читає `SGT` кожного хоста і відкритий внутрішній кадр усередині UDP `4789`. Із MACsec underlay і **VNI**, і **SGT** криптографічно автентифіковані через GCM ICV — блокуючи підробку SGT!',
        'Передумова та попередження про ризик: перевіряйте **рівень ліцензії** (**Network Advantage** проти **DNA Advantage**) та **апаратний SKU** (`C9200` проти `C9200L` проти `C9300` проти `C9300L` — деякі `-L` / Essentials SKU не мають MACsec 256-bit!). Увімкнення `macsec` у режимі `must-secure` із невідповідним CKN/CAK або блокуванням EAPOL оператором **негайно кладе лінк**!',
        'Детермінований відкат: розгортайте нові MKA-лінки спершу в режимі **`should-secure`** (перевірте, що `show macsec interface` + `show mka sessions` доходять до `Secured`, перш ніж затягувати в `must-secure`). Завжди тримайте out-of-band консоль/керування перед віддаленою активацією `must-secure`.'
      ],
      cliTitles: [
        'Catalyst 9300/9500 — міжкомутаторний MACsec underlay (`should-secure` → `must-secure`) (Simulated)',
        'Перевірка сесії MKA, шифронабору та лічильників цілісності ICV (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show mka sessions` показує `Secured` із `GCM-AES-256`, лічильники `Packets Encrypted` / `Packets Validated` стабільно зростають, **`Decrypted Error 0`**, а `Include SCI: yes` підтверджує накладні витрати `+32 B` у дроті (комфортно всередині `mtu 9100`).',
      comparisonTable: {
        title: 'Порівняння шарів безпеки у Cisco SD-Access',
        headers: ['Шар / механізм', 'Шифрує трафік?', 'Захищає SGT/VNI?', 'Вплив на MTU', 'Швидкість лінку?'],
        rows: [
          ['**Лише VXLAN-GPO**', '**Ні** (відкритий текст!)', 'Ні (читається в дроті)', '`+50 B` IPv4 / `+70 B` IPv6', 'Так'],
          ['**Underlay MACsec (802.1AE)**', '**Так** (по-хопово L2)', '**Так** (шифр + ICV)', '`+32 B` у дроті (з SCI)', '**Так** (до 100G+)'],
          ['**Хостовий MACsec (EAP-MKA)**', '**Так** (NIC ↔ порт Edge)', 'Н/З (межа доступу)', '`+32 B` у дроті на порту хоста', 'Так (NIC/порт)'],
          ['**IPsec (Border / WAN Transit)**', '**Так** (L3 наскрізно)', 'Так (усередині ESP)', '`~52–88 B` IP-витрат', 'Залежить від платформи']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія MKA застрягає в `Pending` або лінк негайно падає після ввімкнення `macsec` на орендованому dark-fiber / Metro-E',
          causes: [
            'Оператор блокує multicast-призначення EAPOL (`0x888E`) `0180.c200.0003`, потрібне для узгодження ключів MKA.',
            'Невідповідність `key-chain` CKN/CAK, шифронабору (`gcm-aes-128` проти `gcm-aes-256`) або блокування `must-secure` до конвергенції MKA.'
          ],
          resolution: [
            'Переконайтеся, що оператор прозоро пропускає `0x888E` і `0x88E5` із `>= 1604 B` L2 MTU.',
            'Перевірте `show mka sessions interface <intf> detail` і тимчасово відкотіться до `should-secure` ЛИШЕ якщо дозволяє політика, поки виправляються ключі/правила оператора.'
          ]
        },
        {
          symptom: 'Маршрутизація underlay працює через MACsec, але jumbo-пакети SD-Access (`9100 B`) відкидаються на одному шифрованому лінку',
          causes: [
            'Фізична стеля L2-кадру лінку дорівнює `9100` (нуль місця для `+32 B` SecTAG+ICV), тоді як пір шле повний `9100`-байтний IP-пакет!'
          ],
          resolution: [
            'Перевірте, чи підтримує фізичний максимум апаратури (`9198` / `9216`) розмір `9100 + 14 + 32 + 4 = 9150 B` — або встановіть IP MTU трохи нижче максимуму L2 (`9000`–`9100`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи шифрує Cisco SD-Access VXLAN-GPO користувацькі дані в кампусному underlay за замовчуванням?',
          a: 'B1-B2: Ні — VXLAN-GPO це лише інкапсуляція, а не шифрування. Усе всередині (включно з SGT і корисним навантаженням) іде відкритим текстом, доки не додати MACsec або IPsec. Детальніше рівня Senior: для захисту від пасивного перехоплення оптики або підробки SGT накладайте **IEEE 802.1AE MACsec** (`GCM-AES-256`) по-хопово на лінках underlay. Кожен комутатор розшифровує/перевіряє ICV на вході, нормально маршрутизує/ECMP/чергує в апаратурі та повторно шифрує на виході.',
          difficulty: 'Senior'
        },
        {
          q: 'Скільки додаткових байт у дроті додає MACsec (802.1AE з SCI) поверх SD-Access VXLAN-GPO?',
          a: 'B1-B2: 32 додаткових байти у дроті (16-байтний заголовок + 16-байтна перевірка цілісності). Детальніше рівня Senior: разом із внутрішнім IP-навантаженням `1500 B` + `50 B` інкапсуляції VXLAN-GPO IPv4 + `14 B` зовнішнього Eth + `4 B` FCS = **`1600 B` повний кадр у дроті** (`1604 B` із зовнішнім `802.1Q`). Це робить `system mtu 9100` обовʼязковим на шифрованих кампусних underlay.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між міжкомутаторним MACsec underlay і клієнтським EAP-MKA MACsec?',
          a: 'B1-B2: MACsec underlay захищає лінки між комутаторами; клієнтський MACsec захищає кабель між ПК користувача і портом комутатора доступу. Детальніше рівня Senior: MACsec underlay використовує статичні PSK MKA під керуванням Catalyst Center (`macsec network-link`). Клієнтський MACsec виводить динамічні ключі на сесію через ISE 802.1X EAP-TLS (`MSK → CAK`). Вони працюють незалежно — поєднання обох дає суцільне по-хопове шифрування від NIC ноутбука до Border кампусу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому MACsec не працює поверх звичайного L3 MPLS WAN між двома будівлями кампусу?',
          a: 'B1-B2: Тому що MACsec працює лише безпосередньо між двома комутаторами зі спільним L2-лінком — маршрутизатори MPLS знімають L2-заголовки. Детальніше рівня Senior: MKA домовляється через `EAPOL (0x888E)`, а MACsec несе `SecTAG (0x88E5)` суворо на Ethernet L2-хопах. Через маршрутизовані канали WAN/MPLS без прозорості Layer 2 переходьте на **IPsec** (наприклад, SD-Access IP Transit або VPN маршрутизатора WAN).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит готовності MACsec underlay та MTU',
        objectives: [
          'Розрізнити вимоги до апаратури/ліцензій для GCM-AES-256',
          'Спланувати безшовний перехід `should-secure` → `must-secure`'
        ],
        steps: [
          'Напишіть 4-кроковий чек-лист робіт для ввімкнення `GCM-AES-256` MACsec на діючому живому uplink `Te1/1/1` SD-Access без втрати доступу керування.',
          'Обчисліть точний розмір кадру в дроті для внутрішнього пакета IPv4 `1500 B` поверх `IPv6 Underlay + VXLAN-GPO + зовнішній 802.1Q + MACsec з SCI + FCS`.',
          'Поясніть, чому `C9300` MACsec `must-secure` падає на каналі Metro-E провайдера, який вирізає кадри `0180.c200.0003`.'
        ]
      }
    },
    {
      title: 'MACsec (IEEE 802.1AE) w połączeniu z SD-Access VXLAN-GPO: bezpieczeństwo underlay vs endpointów',
      designBrief:
        'Nałóż **IEEE 802.1AE MACsec** (`GCM-AES-128/256`) z pełną prędkością łącza dokładnie pod SD-Access VXLAN-GPO — odróżniając **MACsec switch-to-switch w underlay** od **klienckiego EAP-MKA MACsec**, dokładne zasady narzutu/MTU oraz ograniczenia operatorskie WAN/Metro-E.',
      overview:
        'Zapamiętaj kluczową prawdę bezpieczeństwa: **VXLAN-GPO NIE zapewnia żadnego szyfrowania!** Enkapsuluje dane użytkowników, VNI najemców oraz TrustSec SGT jawnym tekstem w underlay. Aby bronić się przed podsłuchem światłowodu, dark-fiber lub nieautoryzowanym wpięciem w szafie, firmy łączą SD-Access z **IEEE 802.1AE MACsec** (negocjowanym przez **MKA**, IEEE 802.1X-2010) w krzemie Catalyst 9000 z pełną prędkością łącza. Ponieważ MACsec szyfruje **skok po skoku w warstwie 2** — *na zewnątrz* nagłówka VXLAN-GPO + Outer IP — każde łącze między Edge, Distribution, Core i Border zyskuje poufność i integralność przy **zerowej stracie wydajności** oraz bez ingerencji w LISP/ECMP/QoS!',
      keyConcepts: [
        {
          term: 'MACsec switch-to-switch w underlay (statyczny PSK / MKA)',
          detail: 'Każde łącze L3 punkt-punkt w underlay uruchamia **MKA** (współdzielone klucze CKN/CAK rotowane automatycznie przez Catalyst Center lub CLI). Sprzęt szyfruje cały zewnętrzny IP + UDP `4789` + VXLAN-GPO (`SGT` + `VNI`!) + pakiet wewnętrzny na wyjściu i deszyfruje na kolejnym przełączniku — zachowując pełny routing L3, hashowanie ECMP i kolejkowanie DSCP w rdzeniu!'
        },
        {
          term: 'MACsec po stronie endpointa / hosta (EAP-MKA przez ISE)',
          detail: 'Oddzielnie od underlay! Chronione stacje robocze uruchamiają **802.1X EAP-TLS**, wyprowadzając dynamiczny klucz MACsec (`MSK → CAK`) z portem dostępowym Fabric Edge. Łącze hosta jest szyfrowane od NIC do portu dostępowego; Edge deszyfruje je, stosuje SGT/SGACL, opakowuje w **VXLAN-GPO** i przesyła po **łączach MACsec underlay** — dwie niezależne warstwy szyfrowania skok po skoku.'
        },
        {
          term: 'Narzut w przewodzie i ochrona przed powtórzeniami (+32 bajty)',
          detail: 'GCM-AES-128/256 z **8-bajtowym SCI** dodaje **`32 bajty`** w przewodzie (`16 B` SecTAG + `16 B` ICV; `24 B` bez SCI). Uwaga: razem z `50 B` narzutu VXLAN-GPO IPv4 minimalna ramka w przewodzie dla wewnętrznego pakietu IP `1500 B` ma **`1600 bajtów`** (`1604 B` z zewnętrznym `802.1Q`) — swobodnie mieści się w `system mtu 9100`, lecz jest zabójcza dla nieskonfigurowanych łączy Metro-E `1500 B`!'
        },
        {
          term: 'Ograniczenie WAN / Metro-E dla MACsec',
          detail: 'MACsec switch-to-switch wymaga **bezpośredniej przyległości warstwy 2** (przezroczystości EtherType `0x88E5` / EAPOL `0x888E`)! Standardowe operatorskie sieci WAN L3 MPLS/VRF odrzucają ramki MACsec; dla tranzytu L3 między budynkami/oddziałami stosuj **WAN MACsec** (gdy operator przepuszcza `0x888E`/`0x88E5` z MTU `>= 1600 B`) ALBO **IPsec** (`SD-Access IP Transit` / VPN routera).'
        }
      ],
      architectureDetails: [
        'Dlaczego MACsec wygrywa z IPsec w kampusowym underlay: MACsec działa natywnie z **pełną prędkością 10G/25G/40G/100G** na portach Catalyst 9300/9500/9600 z **mikrosekundowym opóźnieniem**, bez rozrostu interfejsów tunelowych i bez degradacji ECMP (każdy przełącznik deszyfruje skok po skoku, by poprawnie obsługiwać zewnętrzny IP, QoS i ECMP, podczas gdy pasywne tapy optyczne widzą wyłącznie szyfrogram!).',
        'Synergia TrustSec + MACsec (ochrona SGT!): bez MACsec atakujący podsłuchujący światłowód odczytuje `SGT` każdego endpointa i jawną ramkę wewnętrzną w UDP `4789`. Przy MACsec underlay zarówno **VNI**, jak i **SGT** są kryptograficznie uwierzytelnione przez GCM ICV — blokując fałszowanie SGT!',
        'Warunek wstępny i ostrzeżenie o ryzyku: sprawdź **poziom licencji** (**Network Advantage** vs **DNA Advantage**) oraz **sprzętowy SKU** (`C9200` vs `C9200L` vs `C9300` vs `C9300L` — część wersji `-L` / Essentials nie obsługuje MACsec 256-bit!). Włączenie `macsec` w trybie `must-secure` przy błędnym CKN/CAK lub blokowaniu EAPOL przez operatora **natychmiast kładzie łącze**!',
        'Deterministyczny rollback: wdrażaj nowe łącza MKA początkowo w trybie **`should-secure`** (potwierdź dojście `show macsec interface` + `show mka sessions` do `Secured`, zanim przełączysz na `must-secure`). Zachowaj dostęp out-of-band do konsoli/zarządzania przed zdalnym włączeniem `must-secure`.'
      ],
      cliTitles: [
        'Catalyst 9300/9500 — MACsec switch-to-switch w underlay (`should-secure` → `must-secure`) (Simulated)',
        'Weryfikacja sesji MKA, szyfru i liczników integralności ICV (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show mka sessions` zgłasza `Secured` z `GCM-AES-256`, liczniki `Packets Encrypted` / `Packets Validated` stale rosną, **`Decrypted Error 0`**, a `Include SCI: yes` potwierdza narzut `+32 B` w przewodzie (komfortowo w ramach `mtu 9100`).',
      comparisonTable: {
        title: 'Porównanie warstw bezpieczeństwa w Cisco SD-Access',
        headers: ['Warstwa / mechanizm', 'Szyfruje ruch?', 'Chroni SGT/VNI?', 'Wpływ na MTU', 'Pełna prędkość łącza?'],
        rows: [
          ['**Sam VXLAN-GPO**', '**Nie** (jawny tekst!)', 'Nie (czytelne na kablu)', '`+50 B` IPv4 / `+70 B` IPv6', 'Tak'],
          ['**Underlay MACsec (802.1AE)**', '**Tak** (skok po skoku L2)', '**Tak** (szyfr + ICV)', '`+32 B` w przewodzie (z SCI)', '**Tak** (do 100G+)'],
          ['**MACsec dla hosta (EAP-MKA)**', '**Tak** (NIC ↔ port Edge)', 'Nd. (brzeg dostępowy)', '`+32 B` na porcie hosta', 'Tak (NIC/port)'],
          ['**IPsec (Border / WAN Transit)**', '**Tak** (L3 end-to-end)', 'Tak (wewnątrz ESP)', '`~52–88 B` narzutu IP', 'Zależy od platformy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja MKA wisi w `Pending` lub łącze natychmiast pada po włączeniu `macsec` na dzierżawionym dark-fiber / Metro-E',
          causes: [
            'Operator blokuje multicastowe ramki EAPOL (`0x888E`) `0180.c200.0003` niezbędne do negocjacji kluczy MKA.',
            'Niezgodność `key-chain` CKN/CAK, szyfru (`gcm-aes-128` vs `gcm-aes-256`) albo blokada `must-secure` przed konwergencją MKA.'
          ],
          resolution: [
            'Upewnij się, że operator przepuszcza `0x888E` i `0x88E5` przezroczyście przy L2 MTU `>= 1604 B`.',
            'Sprawdź `show mka sessions interface <intf> detail` i tymczasowo wróć do `should-secure` WYŁĄCZNIE za zgodą polityki podczas poprawy kluczy/reguł operatora.'
          ]
        },
        {
          symptom: 'Routing underlay działa przez MACsec, ale pakiety jumbo SD-Access (`9100 B`) giną na jednym szyfrowanym łączu',
          causes: [
            'Limit ramki L2 łącza wynosi `9100` (zero miejsca na `+32 B` SecTAG+ICV), podczas gdy peer wysyła pełny `9100`-bajtowy payload IP!'
          ],
          resolution: [
            'Potwierdź, że sprzętowy limit ramki (`9198` / `9216`) mieści `9100 + 14 + 32 + 4 = 9150 B` — albo ustaw IP MTU nieco poniżej maksimum L2 (`9000`–`9100`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy Cisco SD-Access VXLAN-GPO domyślnie szyfruje dane użytkowników w kampusowym underlay?',
          a: 'B1-B2: Nie — VXLAN-GPO to czysta enkapsulacja, nie szyfrowanie. Wszystko w środku (łącznie z SGT i payloadem) jest jawnym tekstem, dopóki nie dodasz MACsec lub IPsec. Szczegół poziomu Senior: aby chronić się przed pasywnym podsłuchem światłowodu i fałszowaniem SGT, zastosuj **IEEE 802.1AE MACsec** (`GCM-AES-256`) skok po skoku na łączach underlay. Każdy przełącznik deszyfruje/sprawdza ICV na wejściu, normalnie routuje/ECMP/kolejkuje sprzętowo i ponownie szyfruje na wyjściu.',
          difficulty: 'Senior'
        },
        {
          q: 'Ile dodatkowych bajtów w przewodzie dodaje MACsec (802.1AE z SCI) na wierzchu SD-Access VXLAN-GPO?',
          a: 'B1-B2: 32 dodatkowe bajty w przewodzie (16-bajtowy nagłówek + 16-bajtowa suma integralności). Szczegół poziomu Senior: w połączeniu z wewnętrznym payloadem IP `1500 B` + `50 B` enkapsulacji VXLAN-GPO IPv4 + `14 B` zewnętrznego Eth + `4 B` FCS = **`1600 B` pełnej ramki w przewodzie** (`1604 B` z zewnętrznym `802.1Q`). Dlatego `system mtu 9100` jest obowiązkowe na szyfrowanych kampusowych underlay.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między MACsec switch-to-switch w underlay a klienckim EAP-MKA MACsec?',
          a: 'B1-B2: MACsec underlay chroni łącza między przełącznikami; kliencki MACsec chroni kabel między komputerem użytkownika a portem przełącznika dostępowego. Szczegół poziomu Senior: MACsec underlay używa statycznych kluczy PSK MKA zarządzanych przez Catalyst Center (`macsec network-link`). Kliencki MACsec wyprowadza dynamiczne klucze per sesja przez ISE 802.1X EAP-TLS (`MSK → CAK`). Działają niezależnie — wdrożenie obu daje szyfrowanie skok po skoku od karty NIC laptopa do Bordera kampusu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego MACsec nie działa na zwykłym łączu L3 MPLS WAN między dwoma budynkami kampusu?',
          a: 'B1-B2: Ponieważ MACsec działa tylko bezpośrednio między dwoma przełącznikami współdzielącymi łącze warstwy 2 — routery MPLS zdejmują nagłówki L2. Szczegół poziomu Senior: MKA negocjuje przez `EAPOL (0x888E)`, a MACsec przenosi `SecTAG (0x88E5)` ściśle na skokach Ethernet warstwy 2. Na routowanych łączach WAN/MPLS bez przezroczystości L2 przejdź na **IPsec** (np. SD-Access IP Transit lub VPN routera WAN).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt gotowości MACsec underlay i MTU',
        objectives: [
          'Rozróżnić wymagania sprzętowe/licencyjne dla GCM-AES-256',
          'Zaplanować bezprzerwowe przejście `should-secure` → `must-secure`'
        ],
        steps: [
          'Przygotuj 4-punktową checklistę włączenia `GCM-AES-256` MACsec na żywym uplinku `Te1/1/1` SD-Access bez utraty dostępu zarządzającego.',
          'Oblicz dokładny rozmiar ramki w przewodzie dla wewnętrznego pakietu IPv4 `1500 B` nad `IPv6 Underlay + VXLAN-GPO + zewnętrzny 802.1Q + MACsec z SCI + FCS`.',
          'Wyjaśnij, dlaczego `C9300` MACsec `must-secure` zawodzi u operatora Metro-E usuwającego ramki `0180.c200.0003`.'
        ]
      }
    }
  );

  // 19. sda5c4-vxlan-wireshark-pcap-analysis
  regTopic(
    'cisco',
    'sda5c4-vxlan-wireshark-pcap-analysis',
    {
      title: 'Захоплення та аналіз пакетів VXLAN-GPO + LISP у Wireshark (EPC, фільтри відображення та декодування)',
      designBrief:
        'Безпечно захоплюйте живий трафік control plane (`TCP/UDP 4342`) і data plane (`UDP 4789`) SD-Access безпосередньо на комутаторах Catalyst 9000 за допомогою **Embedded Packet Capture (EPC)** та точно розбирайте поля `VNI`, `SGT`, `G-bit`, повідомлення `LISP` і аномалії внутрішнього корисного навантаження за допомогою фільтрів Wireshark.',
      overview:
        'Коли лічильники CLI суперечать тікетам користувачів («ISE каже `SGT 4`, CP каже `RLOC 192.0.2.12`, але пінги все одно гинуть!»), **пакети ніколи не брешуть**. Сучасні комутатори Catalyst 9000 дозволяють захоплювати і control plane underlay, і data plane VXLAN-GPO прямо на борту через **Embedded Packet Capture (`monitor capture`)** — експортуючи файл `.pcap` у Wireshark без зовнішніх тапів! Знання точних **фільтрів відображення Wireshark** (`vxlan.flags.gbp`, `vxlan.vni`, `lisp.type`, `ip.src` усередині зовнішнього проти внутрішнього IP!) перетворює хаотичний дамп на 200 MB на чітку першопричину менш ніж за 30 секунд.',
      keyConcepts: [
        {
          term: 'Пастка подвійного IP у фільтрах Wireshark (`ip.addr` збігається з обома!)',
          detail: 'В інкапсульованому кадрі VXLAN-GPO Wireshark розбирає **два заголовки IP** (Outer RLOC IP + Inner Endpoint IP). Простий фільтр на кшталт `ip.addr == 10.10.20.15` добре ловить внутрішні хости, `udp.port == 4789` ізолює VXLAN-GPO, А `vxlan.vni == 4099` миттєво виділяє одну конкретну Virtual Network!'
        },
        {
          term: 'Основні фільтри Wireshark для VXLAN-GPO',
          detail: 'Перевірка біта GPO: `vxlan.flags.gbp == 1` (Байт 0 `0x88`). Перевірка значення SGT: `vxlan.group_policy == 4` (перевірте точне імʼя поля у вашій версії Wireshark — старі збірки показують `vxlan.gbp`!). Ізоляція помилок `SGT 0`: `vxlan.vni == 4099 && vxlan.group_policy == 0`. Пошук внутрішніх скидань TCP: `vxlan && tcp.flags.reset == 1`.'
        },
        {
          term: 'Основні фільтри Wireshark для LISP Control Plane',
          detail: 'Весь керуючий трафік LISP: `lisp` (або `tcp.port == 4342 || udp.port == 4342`). Фільтр конкретних типів повідомлень: `lisp.type == 1` (Map-Request), `lisp.type == 2` (Map-Reply), `lisp.type == 3` (Map-Register), `lisp.type == 4` (Map-Notify), `lisp.type == 8` (ECM). Швидкий пошук негативних відповідей: `lisp.type == 2 && lisp.record.count > 0 && lisp.locator.count == 0`.'
        },
        {
          term: 'Ліміти швидкості та напрямку EPC на Catalyst 9000',
          detail: 'Завжди додавайте **суворий фільтр ACL за IP/портами** до `monitor capture`, задавайте **ліміт розміру буфера** (`buffer size 100`, лінійний режим — НЕ кільцевий, хіба ви навмисно полюєте на рідкісні дропи!) та **негайно зупиняйте захоплення**. Памʼятайте: апаратно переслані пакети на деяких платформах чисто захоплюються лише в окремих напрямках `IN`/`OUT` — перевіряйте `control-plane` проти `interface both`!'
        }
      ],
      architectureDetails: [
        'Застереження про сліпоту через MACsec: якщо на `Te1/1/1` увімкнений MACsec underlay, зовнішній пасивний оптичний тап бачить лише **зашифрований шифротекст `0x88E5`**! Запускайте **бортовий EPC** на інтерфейсі CPU/ASIC Catalyst 9000 (після розшифрування / до шифрування), щоб інспектувати читабельні заголовки VXLAN-GPO.',
        'Візуальна перевірка DSCP і фрагментації: розгорніть заголовок **Outer IPv4**, щоб підтвердити `Differentiated Services Field: CS6/EF/AF41` (збігається з внутрішнім!) і `Flags: Donʼt fragment (DF=1)`. Розгорніть **Inner TCP**, щоб помітити `TCP Retransmission` або зупинки великих `TLS ServerHello` (класична чорна діра PMTUD!).',
        'Передумова та попередження про ризик: нефільтрований `monitor capture` на завантаженому 10G/40G uplink Fabric Border копіює гігабайти пакетів через буфер памʼяті CPU — погіршуючи роботу control plane комутатора! Завжди прикріплюйте ACL-фільтр (`match ipv4 ...`) і явну тривалість (`limit duration 30`).',
        'Детермінований відкат: негайно зупиняйте та прибирайте тимчасові захоплення через `monitor capture CAP_SDA stop` і `no monitor capture CAP_SDA`, а також видаляйте великі `.pcap` файли з `flash:`, щоб оновлення IOS XE мали вільне місце на диску.'
      ],
      cliTitles: [
        'Catalyst 9300 — безпечне бортове EPC-захоплення VXLAN-GPO і LISP (Simulated)',
        'Шпаргалка фільтрів відображення Wireshark (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. EPC записує обмежений 30-секундний трейс (`flash:sda_tshoot.pcap`, `packet-len 128`, що захоплює зовнішні + VXLAN-GPO + внутрішні заголовки IP/TCP без збереження корисного навантаження), а фільтри Wireshark чисто ізолюють `VNI 4099`, `SGT`, `lisp.type` і помилки PMTUD ICMP.',
      comparisonTable: {
        title: 'Швидкий чек-лист полів захопленого пакета (що перевіряти спершу)',
        headers: ['Рівень протоколу', 'Поле для перевірки', 'Здорове значення', 'Ознака збою'],
        rows: [
          ['**Outer IPv4/IPv6**', '`Src / Dst IP`, `DSCP`, `DF`', 'RLOC, скопійований DSCP, `DF=1`', 'DSCP `0` (QoS втрачено) або хибний RLOC'],
          ['**Outer UDP**', '`Src Port / Dst Port`', 'Хешований ефемерний → `4789`', 'Статичний Src Port = зламана ентропія ECMP'],
          ['**VXLAN-GPO**', '`Flags`, `GBP/SGT`, `VNI`', '`0x88`, очікуваний SGT, IID', '`0x08` або `SGT 0` = зрізаний/відсутній тег'],
          ['**Inner Packet**', '`IP`, `TCP`, `ICMP`', 'Чистий SYN→SYN-ACK→data', 'Зупинка після `ClientHello` = проблема PMTUD'],
          ['**LISP (4342)**', '`Type`, `Locator Count`', 'Type `3/4` або `1/2`, Loc `>=1`', '`Loc=0` = Negative Reply (`drop`/native)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішній пасивний оптичний тап захоплює нечитабельні пакети `EtherType 0x88E5` замість VXLAN-GPO',
          causes: [
            'Міжкомутаторний **MACsec (802.1AE)** в underlay шифрує трафік у дроті по-хопово.'
          ],
          resolution: [
            'Використовуйте бортовий **Catalyst 9000 EPC (`monitor capture`)** на інтерфейсі/control-plane комутатора (після розшифрування / до шифрування) замість пасивного фізичного сплітера.'
          ]
        },
        {
          symptom: 'Буфер EPC заповнюється за 0.5 секунди й пропускає фактичний тестовий пінг',
          causes: [
            'Захоплення не має ACL-фільтра `match` і працює в режимі `linear` на завантаженому uplink 10G/40G.'
          ],
          resolution: [
            'Завжди звужуйте `match ipv4 host <RLOC-A> host <RLOC-B>` (або `packet-len 128` лише для заголовків) і запускайте безпосередньо перед відтворенням проблеми.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери задають `packet-len 128` під час бортового EPC-захоплення для діагностики VXLAN-GPO?',
          a: 'B1-B2: Це зберігає лише заголовки пакетів, тому буфера захоплення вистачає набагато довше, а дані залишаються компактними та приватними. Детальніше рівня Senior: Outer Eth (`14 B`) + Outer IPv4 (`20 B`) + UDP (`8 B`) + VXLAN-GPO (`8 B`) + Inner Eth (`14 B`) + Inner IPv4 (`20 B`) + Inner TCP (`20 B`) дають разом **`104 байти`** (`124 байти` для IPv6 underlay). Захоплення `128–160 байт` зберігає всі поля маршрутизації, VNI, SGT, QoS і прапори TCP без роздування дампу й без чутливих даних користувачів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як за 5 секунд виявити у Wireshark міжмережевий екран, що обрізає TrustSec SGT?',
          a: 'B1-B2: Відфільтруйте за `vxlan.vni == <id>` і перевірте, чи зник `G-bit` або чи перетворився Group Policy ID на `0`. Детальніше рівня Senior: порівняйте **вихідний** pcap із `FE-11` (`Flags 0x88`, `GBP=4`) проти **вхідного** pcap на `FE-12` (`Flags 0x08` або `GBP=0`). Таке порівняння заголовків пліч-о-пліч одразу доводить, що проміжний пристрій безпеки нормалізував або стер заголовок VXLAN-GPO.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається з пасивним оптичним тапом, якщо на underlay SD-Access увімкнений MACsec?',
          a: 'B1-B2: Тап захоплює лише зашифровану нісенітницю — прочитати IP, VXLAN чи SGT неможливо. Детальніше рівня Senior: MACsec шифрує все після `SecTAG (0x88E5)` по-хопово на дроті. Інженери повинні переключитися на **бортовий Catalyst 9000 EPC** (або SPAN після розшифрування), щоб бачити відкриті заголовки VXLAN-GPO і LISP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому після завершення Catalyst 9000 EPC-захоплення потрібно завжди видаляти файли `.pcap` із `flash:`?',
          a: 'B1-B2: Великі файли захоплень заповнюють сховище комутатора і пізніше блокують оновлення ПЗ. Детальніше рівня Senior: розділи `flash:` на Catalyst 9300/9500 зберігають активні образи встановлення IOS XE та пакети відкату; залишені сотні мегабайт pcap спричиняють помилки `Insufficient space` під час хвиль оновлення SWIM через Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Збірка хірургічного набору тріажу EPC + Wireshark',
        objectives: [
          'Розрахувати `packet-len` лише для заголовків на IPv4 і IPv6 underlay',
          'Скласти точні фільтри Wireshark для 4 типів інцидентів SD-Access'
        ],
        steps: [
          'Обчисліть мінімальний `packet-len` для захоплення включно з **внутрішнім заголовком TCP** (20B) поверх: (a) IPv4 underlay, (b) IPv6 underlay.',
          'Складіть точні фільтри відображення Wireshark для: (1) `SGT 0` у `VNI 4100`, (2) `LISP Map-Notify`, (3) `ICMPv6 Packet Too Big`, (4) `TCP RST` усередині `VNI 4099`.',
          'Поясніть, чому `no monitor capture` і `delete flash:sda_tshoot.pcap` обовʼязкові наприкінці кожного SOP діагностики.'
        ]
      }
    },
    {
      title: 'Przechwytywanie i analiza pakietów VXLAN-GPO + LISP w Wireshark (EPC, filtry i dekodowanie nagłówków)',
      designBrief:
        'Bezpiecznie przechwytuj żywy ruch control plane (`TCP/UDP 4342`) i data plane (`UDP 4789`) SD-Access bezpośrednio na przełącznikach Catalyst 9000 przy użyciu **Embedded Packet Capture (EPC)** oraz precyzyjnie analizuj pola `VNI`, `SGT`, `G-bit`, komunikaty `LISP` i anomalie payloadu za pomocą filtrów wyświetlania Wireshark.',
      overview:
        'Gdy liczniki CLI przeczą zgłoszeniom użytkowników („ISE pokazuje `SGT 4`, CP pokazuje `RLOC 192.0.2.12`, a pingi dalej giną!”), **pakiety nigdy nie kłamią**. Nowoczesne przełączniki Catalyst 9000 pozwalają przechwytywać zarówno control plane underlay, jak i data plane VXLAN-GPO lokalnie za pomocą **Embedded Packet Capture (`monitor capture`)** — eksportując plik `.pcap` prosto do Wiresharka bez zewnętrznych tapów! Znajomość dokładnych **filtrów wyświetlania Wireshark** (`vxlan.flags.gbp`, `vxlan.vni`, `lisp.type`, `ip.src` w nagłówku zewnętrznym vs wewnętrznym!) zamienia chaotyczny ślad 200 MB w jasną przyczynę źródłową w poniżej 30 sekund.',
      keyConcepts: [
        {
          term: 'Pułapka podwójnego IP w filtrach Wireshark (`ip.addr` pasuje do obu!)',
          detail: 'W enkapsulowanej ramce VXLAN-GPO Wireshark dekoduje **dwa nagłówki IP** (Outer RLOC IP + Inner Endpoint IP). Prosty filtr `ip.addr == 10.10.20.15` dobrze wyłapuje hosty wewnętrzne, `udp.port == 4789` izoluje VXLAN-GPO — A `vxlan.vni == 4099` od razu wyodrębnia jedną konkretną Virtual Network!'
        },
        {
          term: 'Kluczowe filtry Wireshark dla VXLAN-GPO',
          detail: 'Potwierdzenie flagi GPO: `vxlan.flags.gbp == 1` (Bajt 0 `0x88`). Sprawdzenie wartości SGT: `vxlan.group_policy == 4` (sprawdź nazwę pola w swojej wersji Wiresharka — starsze kompilacje używają `vxlan.gbp`!). Izolacja błędów `SGT 0`: `vxlan.vni == 4099 && vxlan.group_policy == 0`. Wewnętrzne resety TCP: `vxlan && tcp.flags.reset == 1`.'
        },
        {
          term: 'Kluczowe filtry Wireshark dla LISP Control Plane',
          detail: 'Cały ruch sterujący LISP: `lisp` (lub `tcp.port == 4342 || udp.port == 4342`). Filtrowanie konkretnych typów: `lisp.type == 1` (Map-Request), `lisp.type == 2` (Map-Reply), `lisp.type == 3` (Map-Register), `lisp.type == 4` (Map-Notify), `lisp.type == 8` (ECM). Szybkie wyłapanie odpowiedzi negatywnych: `lisp.type == 2 && lisp.record.count > 0 && lisp.locator.count == 0`.'
        },
        {
          term: 'Limity szybkości i kierunku EPC na Catalyst 9000',
          detail: 'Zawsze przypinaj **ścisły filtr ACL IP/port** do `monitor capture`, ustaw **limit rozmiaru bufora** (`buffer size 100`, tryb liniowy — NIE kołowy, chyba że celowo polujesz na rzadkie dropy!) i **niezwłocznie zatrzymaj przechwytywanie**. Pamiętaj: pakiety przełączane sprzętowo na części platform zapisują się czysto tylko w wybranych kierunkach `IN`/`OUT` — sprawdź `control-plane` vs `interface both`!'
        }
      ],
      architectureDetails: [
        'Uwaga o ślepocie przy MACsec: gdy na `Te1/1/1` działa MACsec underlay, zewnętrzny pasywny tap optyczny widzi jedynie **zaszyfrowany ruch `0x88E5`**! Uruchamiaj **lokalny EPC** na interfejsie CPU/ASIC Catalyst 9000 (po deszyfrowaniu / przed szyfrowaniem), aby zobaczyć czytelne nagłówki VXLAN-GPO.',
        'Wizualne sprawdzenie DSCP i fragmentacji: rozwiń nagłówek **Outer IPv4**, potwierdzając `Differentiated Services Field: CS6/EF/AF41` (zgodne z wewnętrznym!) oraz `Flags: Donʼt fragment (DF=1)`. Rozwiń **Inner TCP**, wypatrując `TCP Retransmission` lub zatrzymań dużych `TLS ServerHello` (klasyczna czarna dziura PMTUD!).',
        'Warunek wstępny i ostrzeżenie o ryzyku: niefiltrowany `monitor capture` na obciążonym uplinku 10G/40G Fabric Bordera kopiuje gigabajty pakietów przez pamięć CPU — degradując control plane przełącznika! Zawsze dołączaj filtr ACL (`match ipv4 ...`) i jawny czas trwania (`limit duration 30`).',
        'Deterministyczny rollback: zatrzymaj i posprzątaj tymczasowe przechwytywanie przez `monitor capture CAP_SDA stop` i `no monitor capture CAP_SDA`, oraz usuń duże pliki `.pcap` z `flash:`, aby przyszłe aktualizacje IOS XE miały miejsce.'
      ],
      cliTitles: [
        'Catalyst 9300 — bezpieczne lokalne przechwytywanie EPC VXLAN-GPO i LISP (Simulated)',
        'Ściągawka filtrów wyświetlania Wireshark (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. EPC zapisuje ograniczony 30-sekundowy plik (`flash:sda_tshoot.pcap`, `packet-len 128` zapisujący nagłówki zewnętrzne + VXLAN-GPO + wewnętrzne IP/TCP bez przechowywania masowego payloadu), a filtry Wireshark czysto wyodrębniają `VNI 4099`, `SGT`, `lisp.type` i błędy PMTUD ICMP.',
      comparisonTable: {
        title: 'Szybka checklista pól przechwyconego pakietu (co sprawdzać najpierw)',
        headers: ['Warstwa protokołu', 'Pole do sprawdzenia', 'Poprawna wartość', 'Wskazówka awarii'],
        rows: [
          ['**Outer IPv4/IPv6**', '`Src / Dst IP`, `DSCP`, `DF`', 'RLOC, skopiowany DSCP, `DF=1`', 'DSCP `0` (QoS utracone) lub zły RLOC'],
          ['**Outer UDP**', '`Src Port / Dst Port`', 'Hashowany efemeryczny → `4789`', 'Statyczny Src Port = brak entropii ECMP'],
          ['**VXLAN-GPO**', '`Flags`, `GBP/SGT`, `VNI`', '`0x88`, oczekiwany SGT, IID', '`0x08` lub `SGT 0` = wyzerowany/brakujący tag'],
          ['**Inner Packet**', '`IP`, `TCP`, `ICMP`', 'Czysty SYN→SYN-ACK→data', 'Zatrzymanie po `ClientHello` = problem PMTUD'],
          ['**LISP (4342)**', '`Type`, `Locator Count`', 'Type `3/4` lub `1/2`, Loc `>=1`', '`Loc=0` = Negative Reply (`drop`/native)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzny pasywny tap światłowodowy przechwytuje nieczytelne pakiety `EtherType 0x88E5` zamiast VXLAN-GPO',
          causes: [
            'Międzyprzełącznikowy **MACsec (802.1AE)** w underlay szyfruje kabel skok po skoku.'
          ],
          resolution: [
            'Użyj lokalnego **Catalyst 9000 EPC (`monitor capture`)** na interfejsie/control-plane przełącznika (po deszyfrowaniu / przed szyfrowaniem) zamiast pasywnego splittera optycznego.'
          ]
        },
        {
          symptom: 'Bufor EPC zapełnia się w 0.5 sekundy i gubi rzeczywisty testowy ping',
          causes: [
            'Przechwytywanie nie ma filtra ACL `match` i działa w trybie `linear` na zajętym uplinku 10G/40G.'
          ],
          resolution: [
            'Zawsze zawężaj `match ipv4 host <RLOC-A> host <RLOC-B>` (lub `packet-len 128` dla samych nagłówków) i uruchamiaj tuż przed reprodukcją problemu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie ustawiają `packet-len 128` podczas lokalnego przechwytywania EPC dla diagnostyki VXLAN-GPO?',
          a: 'B1-B2: Zapisuje wyłącznie nagłówki pakietów, więc bufor wystarcza znacznie dłużej, a ślad jest mały i bezpieczny dla prywatności. Szczegół poziomu Senior: Outer Eth (`14 B`) + Outer IPv4 (`20 B`) + UDP (`8 B`) + VXLAN-GPO (`8 B`) + Inner Eth (`14 B`) + Inner IPv4 (`20 B`) + Inner TCP (`20 B`) daje razem **`104 bajty`** (`124 bajty` dla IPv6 underlay). Przechwycenie `128–160 bajtów` zachowuje wszystkie pola routingu, VNI, SGT, QoS i flagi TCP bez gromadzenia payloadu oraz danych użytkowników.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak w 5 sekund namierzyć w Wiresharku firewall zerujący TrustSec SGT?',
          a: 'B1-B2: Przefiltruj po `vxlan.vni == <id>` i sprawdź, czy zniknął `G-bit` albo Group Policy ID zmieniło się na `0`. Szczegół poziomu Senior: porównaj **wychodzący** pcap z `FE-11` (`Flags 0x88`, `GBP=4`) z **przychodzącym** pcap na `FE-12` (`Flags 0x08` lub `GBP=0`). Takie zestawienie nagłówków obok siebie natychmiast dowodzi, że pośrednie urządzenie bezpieczeństwa znormalizowało lub wyczyściło nagłówek VXLAN-GPO.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się z pasywnym tapem światłowodowym, jeśli na underlay SD-Access działa MACsec?',
          a: 'B1-B2: Tap zapisuje tylko zaszyfrowany szum — nie odczytasz IP, VXLAN ani SGT. Szczegół poziomu Senior: MACsec szyfruje wszystko za `SecTAG (0x88E5)` skok po skoku na kablu. Inżynierowie muszą przejść na **lokalny Catalyst 9000 EPC** (lub SPAN po deszyfrowaniu), aby oglądać jawne nagłówki VXLAN-GPO i LISP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego po zakończeniu przechwytywania EPC na Catalyst 9000 zawsze trzeba usuwać pliki `.pcap` z `flash:`?',
          a: 'B1-B2: Duże pliki pcap zapełniają pamięć przełącznika i później blokują aktualizacje oprogramowania. Szczegół poziomu Senior: partycje `flash:` Catalyst 9300/9500 przechowują aktywne obrazy instalacyjne IOS XE oraz paczki rollbacku; pozostawione kilkusetmegabajtowe pliki pcap wywołują błędy `Insufficient space` podczas aktualizacji SWIM przez Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbuduj precyzyjny zestaw triażu EPC + Wireshark',
        objectives: [
          'Dobierać `packet-len` dla samych nagłówków w underlay IPv4 i IPv6',
          'Napisać dokładne filtry Wireshark dla 4 typów incydentów SD-Access'
        ],
        steps: [
          'Oblicz minimalny `packet-len`, aby objąć również **wewnętrzny nagłówek TCP** (20B) w: (a) IPv4 underlay, (b) IPv6 underlay.',
          'Zapisz dokładne filtry wyświetlania Wireshark dla: (1) `SGT 0` w `VNI 4100`, (2) `LISP Map-Notify`, (3) `ICMPv6 Packet Too Big`, (4) `TCP RST` w `VNI 4099`.',
          'Wyjaśnij, dlaczego `no monitor capture` i `delete flash:sda_tshoot.pcap` muszą kończyć każdą procedurę diagnostyczną SOP.'
        ]
      }
    }
  );

  // 20. sda5c4-vxlan-dataplane-drop-counters
  regTopic(
    'cisco',
    'sda5c4-vxlan-dataplane-drop-counters',
    {
      title: 'Верифікація Data Plane та лічильники дропів у SD-Access (`show platform hardware fed`, CEF і VXLAN)',
      designBrief:
        'Ізолюйте тихі апаратні дропи ASIC, які ніколи не зʼявляються в лічильниках `show interfaces` — проходячи **суміжності CEF**, **програмні обʼєкти FED VXLAN/LISP**, **лічильники виключень ASIC** та **телеметрію спрацювань/дропів SGACL** на комутаторах Catalyst 9000.',
      overview:
        'Один із найприкріших корпоративних збоїв виглядає так: `show interfaces` показує **`0 input errors, 0 output drops`**, `show lisp` показує **`complete`**, але пакети безслідно зникають усередині комутатора! Чому? Тому що сучасні ASIC Catalyst 9000 відкидають пакети внутрішньо через **політики/заголовки/пошук** (`SGACL deny`, `LISP negative drop`, `MTU exceeded`, `TTL=0`, `RPF check fail`, `missing adjacency`, `non-existent VNI`) — нарощуючи **внутрішні лічильники дропів виключень FED** замість лічильників помилок інтерфейсу. Уміння читати **`show platform hardware fed switch active fwd-asic drops exceptions`** перетворює сліпі здогадки на точну хірургічну першопричину.',
      keyConcepts: [
        {
          term: 'Трирівнева істина Data Plane (CEF → FED Software → ASIC)',
          detail: 'Йдіть систематично зверху вниз: **(1) Control/CEF**: `show ip cef vrf CORP_VN 10.10.30.44` доводить, що комутатор *має намір* інкапсулювати на `192.0.2.12`; **(2) FED Software (`show platform software fed`)**: доводить, що IOS XE запрограмував тунель/SGT/суміжність у демон пересилання; **(3) FED Hardware (`show platform hardware fed`)**: доводить, що **фізичний ASIC** пересилає трафік, або показує точний **лічильник причини дропу**!'
        },
        {
          term: 'Безпечне читання `fwd-asic drops exceptions` (метод дельти!)',
          detail: 'Лічильники дропів є **накопичувальними від моменту завантаження** — число `48 291` біля `TTL Expired` може бути ще торішнім! Ніколи не очищайте глобальні лічильники недбало; зробіть **Знімок A**, відтворіть 20 невдалих пінгів, зробіть **Знімок B** і дивіться виключно, **який саме лічильник виріс на ~20**!'
        },
        {
          term: 'Типові сигнатури дропів ASIC у SD-Access',
          detail: '**`SecurityAclDrop` / `EgressSgaclDrop`**: відмова TrustSec SGACL або dACL! **`Ipv4MtuExceeded`**: зовнішній пакет VXLAN перевищив MTU underlay із `DF=1`! **`LispDrop` / `DropAdj`**: негативний Map-Reply `drop` або невирішений glean! **`IpTtlExpired`**: петля маршрутизації (наприклад, відсутнє покриваюче `/24` negative drop між Edge і Border)! **`RpfFail`**: асиметрична/підроблена перевірка IP!'
        },
        {
          term: 'Перевірка застосування та логування SGACL',
          detail: 'Коли зростає `EgressSgaclDrop`, одразу зіставте його з **`show cts role-based counters`** (лічильник відмов `from SGT → to SGT`!), щоб довести, яка саме клітинка матриці TrustSec блокує трафік.'
        }
      ],
      architectureDetails: [
        'Таргетинг учасника стека StackWise: на стеку Catalyst 9300/9200 завжди перевіряйте **`active`** проти **номера конкретного фізичного комутатора** (`switch 2`), де фізично підключений порт користувача чи uplink! Перевірка лише `active` пропускає дропи на локальному ASIC учасника `2`.',
        'Бортове трасування пакетів (`show platform packet-trace` / `fed`): новіші релізи IOS XE 17.x мають апаратне трасування пересилання / статистику виключень і `show ip cef exact-route` для точного визначення суміжності та вихідного порту без впливу на живий трафік.',
        'Передумова та попередження про ризик: уникайте запуску `clear platform hardware fed ...` у продакшені, якщо інші інженери або кейси TAC покладаються на базові лічильники від завантаження — натомість завжди знімайте **дельта-знімки A/B**!',
        'Детермінований відкат: підтвердивши точний шар дропу (наприклад, `SGACL`, `MTU`, `CEF`), змініть лише той єдиний проблемний обʼєкт (оновіть клітинку матриці в ISE, підніміть MTU або виправте реєстрацію LISP) і повторіть **той самий дельта-тест із 20 пінгів**, довівши `+0` нових дропів.'
      ],
      cliTitles: [
        'Catalyst 9300 — 3-рівневий аудит Data Plane (CEF → FED → дропи ASIC) (Simulated)',
        'Кореляція дропів SGACL і перевірка лічильників пакетів на клітинку SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. CEF підтверджує, що VRF `CORP_VN` вказує через `VXLAN-GPO VNI 4099` на `192.0.2.12`. Дельта-тест A/B на 20 пакетів точно ізолює зростаючі лічильники (`I_MTU_EXCEEDED +20` для завеликих DF-bit кадрів або `E_SGACL_DENY +412`, напряму скорельований із клітинкою TrustSec `4 → 10 HW-Denied`).',
      comparisonTable: {
        title: 'Довідник лічильників дропів FED Catalyst 9000 → першопричина',
        headers: ['Виключення / лічильник FED', 'Безпосереднє значення', 'Наступна точна дія'],
        rows: [
          ['`I_MTU_EXCEEDED`', 'Пакет перевищив вихідний MTU із `DF=1`', 'Перевірте `show interfaces MTU` і тест `df-bit`'],
          ['`E_SGACL_DENY` / `I_SGACL_DENY`', 'Заблоковано матрицею TrustSec SGACL', 'Виконайте `show cts role-based counters from X to Y`'],
          ['`I_LISP_DROP`', 'LISP Negative `drop` або відсутня привʼязка', 'Перевірте `show lisp instance-id X ipv4 map-cache`'],
          ['`I_IPV4_TTL_EXPIRED`', 'Петля маршрутизації (відскок Edge↔Border)', 'Перевірте покриваючий `/24` negative drop і traceroute'],
          ['`RPF_FAIL` / `I_SIP_ZERO`', 'Перевірка підробленого / асиметричного src IP', 'Перевірте безпеку порту / симетрію handoff VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтерфейс показує `0 errors, 0 drops` і `show lisp` виглядає цілком коректним, але застосунок не передає жодного пакета',
          causes: [
            'Тихий апаратний дроп усередині ASIC (`E_SGACL_DENY`, `I_MTU_EXCEEDED` або `I_LISP_DROP`), який ніколи не збільшує лічильники помилок фізичного інтерфейсу.'
          ],
          resolution: [
            'Виконайте дельта-тест A/B на 20 пакетів для `show platform hardware fed switch <member> fwd-asic drops exceptions`, щоб за хвилину вказати точну причину дропу.'
          ]
        },
        {
          symptom: 'Інженер дивиться `fwd-asic drops` на `switch active` у стеку з 4 комутаторів C9300 і бачить нульовий приріст, тоді як користувач на `Gi2/0/14` не працює',
          causes: [
            'Пакети відкидалися локально всередині ASIC **учасника стека 2** — не проходячи через StackWise до `switch active`!'
          ],
          resolution: [
            'Повторно виконайте `show platform hardware fed switch 2 fwd-asic drops exceptions`, націлившись на точний фізичний комутатор стека, що обслуговує порт і uplink.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пакет може повністю зникнути всередині Catalyst 9300, навіть коли `show interfaces` показує нуль помилок і нуль дропів?',
          a: 'B1-B2: Тому що лічильники інтерфейсів фіксують лише кабельні/чергові помилки — вони не показують дропи політики, MTU, петель чи пошуку, які тихо виконує ASIC. Детальніше рівня Senior: логічні дропи на кшталт `E_SGACL_DENY`, `I_MTU_EXCEEDED`, `I_LISP_DROP` і `I_IPV4_TTL_EXPIRED` відбуваються чисто всередині конвеєра UADP і зʼявляються виключно у `show platform hardware fed switch <num> fwd-asic drops exceptions` (та `show cts role-based counters`).',
          difficulty: 'Principal'
        },
        {
          q: 'Який найбезпечніший спосіб читати накопичувальні лічильники `fwd-asic drops` під час живого інциденту?',
          a: 'B1-B2: Зробити знімок «до», відтворити проблему відомою кількістю тестових пінгів і зробити знімок «після», щоб побачити, який саме лічильник підскочив. Детальніше рівня Senior: очищення глобальних апаратних лічильників у продакшені знищує історичні докази для паралельних тікетів і розслідувань TAC. **Дельта-знімок A/B** чисто відокремлює старий шум від завантаження (`TTL_EXPIRED: 14`) від точної активної причини (`+20`).',
          difficulty: 'Senior'
        },
        {
          q: 'Як підтвердити, що дроп пакета викликаний саме TrustSec SGACL, а не зламаним тунелем VXLAN?',
          a: 'B1-B2: Перевірте `show cts role-based counters from <src-SGT> to <dst-SGT>` і подивіться, чи зростає `HW-Denied`. Детальніше рівня Senior: зіставте `E_SGACL_DENY` у дропах FED із `show cts role-based permissions from X to Y`, щоб визначити точну заблоковану клітинку та правило — памʼятаючи, що SGACL є stateless, тож перевіряйте обидва напрямки `X → Y` І `Y → X`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на стеку Catalyst 9300 потрібно вказувати `switch <member>`, а не завжди писати `switch active`?',
          a: 'B1-B2: Тому що кожен фізичний комутатор у стеку має власний чип ASIC, який рахує свої власні дропи. Детальніше рівня Senior: трафік, що входить у `Gi2/0/14` і виходить у `Te2/1/1` (або відкидається на вході учасника 2), проходить виключно через **локальний UADP ASIC учасника 2** — лічильники `switch active` для цих дропів лишаються абсолютно нерухомими!',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Повна 3-рівнева дельта-ізоляція Data Plane',
        objectives: [
          'Розрізнити CEF, FED software та FED hardware дропи',
          'Скорелювати `E_SGACL_DENY` в ASIC із точними клітинками матриці TrustSec'
        ],
        steps: [
          'Якщо `I_MTU_EXCEEDED` стрибає на `+5` під час тесту 5 пакетів із `df-bit`, напишіть наступні 2 команди перевірки, що вкажуть точний проблемний хоп.',
          'Поясніть, чому очищення лічильників дропів FED під час P1-дзвінка небажане порівняно зі зняттям дельта-знімка A/B.',
          'Окресліть повну наскрізну послідовність верифікації від **LISP Control Plane** (`session` → `site` → `map-cache`) прямо через **VXLAN-GPO Data Plane** (`CEF` → `FED` → `SGACL` → `EPC`).'
        ]
      }
    },
    {
      title: 'Weryfikacja Data Plane i liczniki odrzuceń w SD-Access (`show platform hardware fed`, CEF i VXLAN)',
      designBrief:
        'Izoluj ciche sprzętowe dropy ASIC, które nigdy nie pojawiają się w licznikach `show interfaces` — przechodząc kolejno **sąsiedztwa CEF**, **obiekty programowe FED VXLAN/LISP**, **liczniki wyjątków ASIC** oraz **telemetrię trafień/odmów SGACL** na przełącznikach Catalyst 9000.',
      overview:
        'Jedna z najbardziej frustrujących awarii firmowych wygląda tak: `show interfaces` pokazuje **`0 input errors, 0 output drops`**, `show lisp` pokazuje **`complete`**, a mimo to pakiety znikają wewnątrz przełącznika! Dlaczego? Ponieważ nowoczesne układy ASIC Catalyst 9000 odrzucają pakiety wewnętrznie z powodów **polityk/nagłówków/wyszukiwań** (`SGACL deny`, `LISP negative drop`, `MTU exceeded`, `TTL=0`, `RPF check fail`, `missing adjacency`, `non-existent VNI`) — zwiększając **wewnętrzne liczniki wyjątków FED** zamiast liczników błędów interfejsu. Znajomość polecenia **`show platform hardware fed switch active fwd-asic drops exceptions`** zamienia zgadywanie w precyzyjną przyczynę źródłową.',
      keyConcepts: [
        {
          term: 'Trójwarstwowa prawda Data Plane (CEF → FED Software → ASIC)',
          detail: 'Schodź systematycznie w dół: **(1) Control/CEF**: `show ip cef vrf CORP_VN 10.10.30.44` potwierdza, że przełącznik *zamierza* enkapsulować w stronę `192.0.2.12`; **(2) FED Software (`show platform software fed`)**: potwierdza, że IOS XE zaprogramował tunel/SGT/sąsiedztwo w demonie przekazywania; **(3) FED Hardware (`show platform hardware fed`)**: potwierdza, że **fizyczny ASIC** przekazuje ruch albo wskazuje dokładny **licznik przyczyny dropu**!'
        },
        {
          term: 'Bezpieczny odczyt `fwd-asic drops exceptions` (metoda delty!)',
          detail: 'Liczniki dropów są **kumulatywne od startu systemu** — wartość `48 291` przy `TTL Expired` może pochodzić sprzed roku! Nigdy nie czyść globalnych liczników lekkomyślnie; zapisz **Migawkę A**, wywołaj 20 nieudanych pingów, zapisz **Migawkę B** i patrz wyłącznie na to, **który dokładnie licznik urósł o ~20**!'
        },
        {
          term: 'Typowe sygnatury dropów ASIC w SD-Access',
          detail: '**`SecurityAclDrop` / `EgressSgaclDrop`**: odmowa TrustSec SGACL lub dACL! **`Ipv4MtuExceeded`**: zewnętrzny pakiet VXLAN przekroczył MTU underlay przy `DF=1`! **`LispDrop` / `DropAdj`**: negatywny Map-Reply `drop` lub nierozwiązany glean! **`IpTtlExpired`**: pętla routingu (np. brak pokrywającego negative drop `/24` między Edge i Border)! **`RpfFail`**: asymetryczne/fałszywe źródłowe IP!'
        },
        {
          term: 'Weryfikacja egzekwowania i logowania SGACL',
          detail: 'Gdy rośnie `EgressSgaclDrop`, od razu skoreluj go z **`show cts role-based counters`** (licznik odmów `from SGT → to SGT`!), aby udowodnić, która dokładnie komórka macierzy TrustSec blokuje ruch.'
        }
      ],
      architectureDetails: [
        'Celowanie w członka stosu StackWise: na stosie Catalyst 9300/9200 zawsze porównuj **`active`** z **numerem konkretnego fizycznego przełącznika** (`switch 2`), do którego podpięty jest port użytkownika lub uplink! Sprawdzenie samego `active` pomija dropy zachodzące na lokalnym ASIC przełącznika `2`.',
        'Lokalne śledzenie pakietów (`show platform packet-trace` / `fed`): nowsze wydania IOS XE 17.x oferują sprzętowe statystyki wyjątków/śledzenia przekazywania i `show ip cef exact-route`, aby bez zakłócania ruchu wyznaczyć dokładne sąsiedztwo i port wyjściowy.',
        'Warunek wstępny i ostrzeżenie o ryzyku: unikaj uruchamiania `clear platform hardware fed ...` w produkcji, jeśli inni inżynierowie lub zgłoszenia TAC korzystają z historycznych liczników od startu — zawsze używaj **migawek różnicowych A/B**!',
        'Deterministyczny rollback: po ustaleniu dokładnej warstwy dropów (np. `SGACL`, `MTU`, `CEF`) zmień wyłącznie ten jeden wadliwy obiekt (komórka macierzy w ISE, podniesienie MTU lub poprawa rejestracji LISP) i powtórz **ten sam test różnicowy 20 pingów**, potwierdzając `+0` nowych dropów.'
      ],
      cliTitles: [
        'Catalyst 9300 — 3-warstwowy audyt Data Plane (CEF → FED → dropy ASIC) (Simulated)',
        'Korelacja dropów SGACL i sprawdzenie liczników pakietów per komórka SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. CEF potwierdza, że VRF `CORP_VN` wskazuje przez `VXLAN-GPO VNI 4099` do `192.0.2.12`. Test różnicowy A/B na 20 pakietach wyodrębnia dokładnie rosnące liczniki (`I_MTU_EXCEEDED +20` dla przerośniętych ramek DF-bit lub `E_SGACL_DENY +412` skorelowane bezpośrednio z komórką TrustSec `4 → 10 HW-Denied`).',
      comparisonTable: {
        title: 'Słownik liczników dropów FED Catalyst 9000 → przyczyna źródłowa',
        headers: ['Wyjątek / licznik FED', 'Bezpośrednie znaczenie', 'Dokładna kolejna akcja'],
        rows: [
          ['`I_MTU_EXCEEDED`', 'Pakiet przekroczył wyjściowe MTU z `DF=1`', 'Sprawdź `show interfaces MTU` i test `df-bit`'],
          ['`E_SGACL_DENY` / `I_SGACL_DENY`', 'Zablokowane przez macierz TrustSec SGACL', 'Uruchom `show cts role-based counters from X to Y`'],
          ['`I_LISP_DROP`', 'LISP Negative `drop` lub brak powiązania', 'Sprawdź `show lisp instance-id X ipv4 map-cache`'],
          ['`I_IPV4_TTL_EXPIRED`', 'Pętla routingu (odbicie Edge↔Border)', 'Sprawdź pokrywający negative drop `/24` i traceroute'],
          ['`RPF_FAIL` / `I_SIP_ZERO`', 'Fałszywe / asymetryczne źródłowe IP', 'Sprawdź port security / symetrię handoffu VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Interfejs pokazuje `0 errors, 0 drops`, a `show lisp` wygląda poprawnie, lecz aplikacja nie przepuszcza żadnego pakietu',
          causes: [
            'Cichy sprzętowy drop w ASIC (`E_SGACL_DENY`, `I_MTU_EXCEEDED` lub `I_LISP_DROP`), który nigdy nie zwiększa liczników błędów portu fizycznego.'
          ],
          resolution: [
            'Wykonaj test różnicowy A/B 20 pakietów na `show platform hardware fed switch <member> fwd-asic drops exceptions`, aby w minutę wskazać dokładną przyczynę dropu.'
          ]
        },
        {
          symptom: 'Inżynier sprawdza `fwd-asic drops` na `switch active` 4-przełącznikowego stosu C9300 i widzi zero przyrostów, podczas gdy użytkownik na `Gi2/0/14` nie działa',
          causes: [
            'Pakiety były odrzucane lokalnie w ASIC **członka stosu 2** — nigdy nie przechodząc przez StackWise do `switch active`!'
          ],
          resolution: [
            'Powtórz `show platform hardware fed switch 2 fwd-asic drops exceptions`, celując dokładnie w fizycznego członka stosu obsługującego port użytkownika i uplink.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pakiet może całkowicie zniknąć wewnątrz Catalyst 9300, mimo że `show interfaces` pokazuje zero błędów i zero dropów?',
          a: 'B1-B2: Ponieważ liczniki interfejsów rejestrują wyłącznie błędy kablowe/kolejkowe — nie pokazują odrzuceń polityk, MTU, pętli czy wyszukiwania wykonywanych po cichu w ASIC. Szczegół poziomu Senior: dropy logiczne, takie jak `E_SGACL_DENY`, `I_MTU_EXCEEDED`, `I_LISP_DROP` i `I_IPV4_TTL_EXPIRED`, zachodzą czysto w potoku UADP i występują wyłącznie w `show platform hardware fed switch <num> fwd-asic drops exceptions` (oraz `show cts role-based counters`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest najbezpieczniejszy sposób odczytywania kumulatywnych liczników `fwd-asic drops` podczas żywego incydentu?',
          a: 'B1-B2: Zrób migawkę „przed”, odtwórz problem znaną liczbą testowych pingów i zrób migawkę „po”, sprawdzając, który dokładnie licznik skoczył. Szczegół poziomu Senior: czyszczenie globalnych liczników sprzętowych na produkcji niszczy dowody historyczne dla innych zgłoszeń i przypadków TAC. **Migawka różnicowa A/B** czysto oddziela stary szum od startu (`TTL_EXPIRED: 14`) od aktualnej przyczyny (`+20`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak potwierdzić, że odrzucenie pakietu spowodował TrustSec SGACL, a nie uszkodzony tunel VXLAN?',
          a: 'B1-B2: Sprawdź `show cts role-based counters from <src-SGT> to <dst-SGT>` i zobacz, czy rośnie `HW-Denied`. Szczegół poziomu Senior: połącz `E_SGACL_DENY` w dropach FED z `show cts role-based permissions from X to Y`, aby wskazać dokładną blokowaną komórkę i regułę — pamiętając, że SGACL są bezstanowe, więc sprawdź oba kierunki `X → Y` ORAZ `Y → X`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego na stosie Catalyst 9300 musisz podawać `switch <member>` zamiast zawsze wpisywać `switch active`?',
          a: 'B1-B2: Ponieważ każdy fizyczny przełącznik w stosie ma własny układ ASIC z własnymi licznikami dropów. Szczegół poziomu Senior: ruch wchodzący na `Gi2/0/14` i wychodzący przez `Te2/1/1` (albo odrzucany na wejściu członka 2) trafia wyłącznie do **lokalnego UADP ASIC członka 2** — liczniki `switch active` pozostają dla tych dropów całkowicie płaskie!',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonaj pełną 3-warstwową izolację różnicową Data Plane',
        objectives: [
          'Rozróżnić dropy CEF, FED software i FED hardware',
          'Skorelować `E_SGACL_DENY` w ASIC z dokładnymi komórkami macierzy TrustSec'
        ],
        steps: [
          'Jeśli `I_MTU_EXCEEDED` rośnie o `+5` podczas testu 5 pakietów z `df-bit`, zapisz kolejne 2 polecenia weryfikujące dokładnie ograniczający skok.',
          'Wyjaśnij, dlaczego czyszczenie liczników dropów FED podczas rozmowy P1 jest niewskazane względem wykonania migawki różnicowej A/B.',
          'Naszkicuj pełną sekwencję weryfikacji end-to-end od **LISP Control Plane** (`session` → `site` → `map-cache`) wprost przez **VXLAN-GPO Data Plane** (`CEF` → `FED` → `SGACL` → `EPC`).'
        ]
      }
    }
  );
})();
