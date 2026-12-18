// Localized Batch 5B Enterprise Routing Core, Forwarding Pipeline & Advanced OSPFv2/OSPFv3
// (2 subcategories, 16 topics) in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, hardware/daemon names, protocol attributes, and acronyms remain strictly in English.
// NOTE: Category 'routing-sdwan' already exists in cisco-uk.js / cisco-pl.js — do NOT call regCat for it.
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

  for (const vendorId of ['cisco']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // SUBCATEGORIES UNDER routing-sdwan (2)
  // =========================================================================
  regSub(
    'cisco',
    'routing-forwarding-fundamentals',
    {
      name: 'Конвеєр пересилання, RIB/FIB/CEF та архітектура ядра Layer 2–Layer 3',
      summary:
        'Проходження записів від RIB площини керування до CEF FIB і таблиці суміжності на Catalyst 9000 UADP та Catalyst 8000 QFP, LPM/AD/рекурсія й поляризація ECMP, перевірки uRPF, MTU/MSS/PMTUD у тунелях, відмовостійкі статичні маршрути з IP SLA/EOT/EEM, міграція L2-до-L3 та діагностика асиметрії й blackhole.'
    },
    {
      name: 'Potok przekazywania, RIB/FIB/CEF oraz architektura rdzenia Layer 2–Layer 3',
      summary:
        'Ścieżka programowania z RIB płaszczyzny sterowania do CEF FIB i tablicy sąsiedztwa na Catalyst 9000 UADP vs Catalyst 8000 QFP, LPM/AD/rekurencja oraz polaryzacja ECMP, wymuszanie uRPF, MTU/MSS/PMTUD w tunelach, niezawodny routing statyczny z IP SLA/EOT/EEM, migracja L2-do-L3 oraz diagnostyka asymetrii i czarnych dziur.'
    }
  );

  regSub(
    'cisco',
    'ospf-enterprise-engineering',
    {
      name: 'Поглиблене проєктування OSPFv2 та OSPFv3 у корпоративних мережах',
      summary:
        'Інженерія OSPFv2 і OSPFv3 в IOS-XE: збої станів FSM та невідповідність MTU, анатомія LSA типів 1–7 і правила Forwarding Address, дизайн зон Stub/NSSA та вибори транслятора Type-7/5, порядок вибору шляхів RFC 2328/3101, агрегація на ABR/ASBR, Virtual/Sham-Link, швидка збіжність і IP-FRR/TI-LFA, адресні родини OSPFv3 та масштабування у VRF-Lite.'
    },
    {
      name: 'Zaawansowana inżynieria OSPFv2 i OSPFv3 w sieciach korporacyjnych',
      summary:
        'Produkcyjne projektowanie OSPFv2 i OSPFv3 w IOS-XE: awarie maszyny stanów FSM i niezgodność MTU, anatomia LSA typów 1–7 oraz reguły Forwarding Address, obszary Stub/NSSA i elekcja translatora Type-7/5, kolejność wyboru ścieżek RFC 2328/3101, sumaryzacja na ABR/ASBR, łącza Virtual i Sham-Link, szybka zbieżność oraz IP-FRR/TI-LFA, rodziny adresów OSPFv3 i skalowanie VRF-Lite.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 1: FORWARDING PIPELINE, RIB/FIB/CEF & L2-TO-L3 CORE ARCHITECTURE
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. rt-rib-fib-cef-hardware-walk
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-rib-fib-cef-hardware-walk',
    {
      title: 'RIB площини керування проти CEF FIB і таблиці суміжності: апаратний шлях (Cat9K UADP проти Cat8K QFP)',
      designBrief:
        'Простежте шлях пакета в IOS-XE від RIB у процесі IOSd до CEF FIB і таблиць перезапису суміжностей — порівнюючи програмування FED/AOM на Catalyst 9000 UADP із конвеєрами FMAN-FP на Catalyst 8000 / ASR1000 QFP, обмеженням glean та перевіркою апаратної узгодженості.',
      overview:
        'Мережеві інженери часто помилково прирівнюють валідний запис у `show ip route` до гарантованого апаратного пересилання. У Cisco IOS-XE таблиця RIB (Routing Information Base) живе всередині демона площини керування `iosd`, тоді як транзитні пакети ніколи не звертаються безпосередньо до `iosd` чи RIB. Натомість Cisco Express Forwarding (CEF) компілює найкращі маршрути в префіксну базу FIB (`Forwarding Information Base`) та заздалегідь зібрані заголовки Layer 2 у таблиці суміжності (`Adjacency Table`), після чого асинхронно завантажує ці обʼєкти в апаратний рівень платформи — через `FED` і `AOM` у памʼять UADP ALPM/TCAM на комутаторах Catalyst 9000, або через `FMAN-RP`/`FMAN-FP` у мікрокод PPE та DRAM/TCAM процесора Quantum Flow Processor (QFP) на маршрутизаторах Catalyst 8300/8500 та ASR1000. Розуміння спеціальних записів `Glean`, `Receive`, `Null0`/`Discard` і `Punt`, а також своєчасне виявлення розсинхронізації між RIB та ASIC відрізняє старшого архітектора від роботи навмання.',
      keyConcepts: [
        {
          term: 'RIB площини керування (`show ip route`) проти CEF FIB площини даних (`show ip cef`)',
          detail:
            'Таблиця RIB агрегує найкращі маршрути протоколів (Connected, Static, OSPF, EIGRP, BGP) для кожного VRF усередині `iosd`. CEF розгортає рекурсивні next-hop у деревоподібну структуру FIB (`fib`), жорстко привʼязану до фізичних вихідних інтерфейсів та індексів суміжності, щоб апаратний конвеєр виконував пошук L3 за детермінований час O(1).'
        },
        {
          term: 'Перезапис у таблиці суміжності та спеціальні записи (`Glean`, `Receive`, `Null0`, `Punt`)',
          detail:
            '`show adjacency` зберігає готовий заголовок L2 (MAC призначення, MAC джерела, тег 802.1Q або інкапсуляцію) для кожного розвʼязаного next-hop. Спеціальні типи обробляють винятки: `Glean` позначає локально підключені підмережі без запису ARP/ND (відправляючи перший пакет у RP для ARP), `Receive` обслуговує власні IP маршрутизатора, `Discard`/`Null0` відкидає трафік у кремнії, а `Punt` передає виняткові пакети (TTL=1, IP options) на CPU.'
        },
        {
          term: 'Апаратний шлях Catalyst 9000 UADP (`IOSd -> FMFP -> AOM -> FED -> UADP`)',
          detail:
            'На Catalyst 9300/9500 оновлення RIB/CEF передаються з `iosd` через `FMAN-RP`/`FMFP` до драйвера `FED` та менеджера `AOM` (Asynchronous Object Manager), який програмує таблиці L3 ALPM/TCAM і памʼять перезаписів L2 в UADP. Синхронізацію перевіряйте командами `show platform software fed switch active aom summary` та `show platform software fed switch active ip route`.'
        },
        {
          term: 'Апаратний шлях Catalyst 8000 / ASR1000 QFP (`IOSd -> FMAN-RP -> IPC -> FMAN-FP -> QFP`)',
          detail:
            'На Catalyst 8300/8500 та ASR1000 демон `FMAN-RP` розсилає обʼєкти CEF і суміжності через внутрішній IPC до `FMAN-FP` (`fman_fp_image`), який формує структури даних QFP у високошвидкісній DRAM/TCAM для паралельних потоків мікрокоду PPE. Стан перевіряється через `show platform software object-manager fp active statistics` та `show platform hardware qfp active feature cef-mpls ...`.'
        },
        {
          term: 'Обмеження ARP Glean Throttling та захист від DoS',
          detail:
            'Коли сканер перебирає тисячі неіснуючих хостів усередині великого підключеного SVI `/22`, кожне звернення влучає в суміжність `Glean` і перевантажує CPU запитами ARP. Політика CoPP на Catalyst 9000 (`system-cpp-police-forus` / ARP policer) і апаратний обмежувач glean на QFP стримують потік punt-пакетів, а архітектори додатково захищають транзитні сегменти адресацією `/31`, граничними ACL та захисними маршрутами `Null0`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: в IOS-XE розділення RIB і FIB означає, що CPU площини керування (`iosd`) ніколи не обробляє транзитні пакети, доки активний CEF і не виникла виняткова суміжність (`Glean`, `Punt`, `No-route`, IP options). На співбесіді очікують чіткого розрізнення двох половин пошуку: `FIB` відповідає на питання "який префікс переміг і який індекс суміжності застосувати?", а `Adjacency` надає точні байти L2-перезапису для вихідного кадру.',
        'Передумови: переконайтеся, що `ip cef` (і `ipv6 cef`) увімкнено глобально, звірте відповідність визначень VRF і привʼязок підінтерфейсів та зніміть базові показники `show ip route summary`, `show ip cef summary` і `show platform software object-manager fp active statistics` (Cat8K) або `show platform software fed switch active aom summary` (Cat9K) перед змінами маршрутизації чи шаблонів SDM.',
        'Обмеження платформи: Catalyst 9300 на базі UADP 2.0 уміщує близько 32K–64K маршрутів IPv4 залежно від `sdm prefer` (`default` проти `nat`/`custom`), тоді як Catalyst 9500/9500X масштабується від 256K до 2M+ записів FIB, а Catalyst 8300/8500 QFP зберігає мільйони маршрутів FIB у DRAM. Переповнення апаратної ALPM/TCAM або буферів AOM залишає обʼєкти в `Pending`/`Failed` чи перекидає трафік на CPU (`punt-to-cpu`), обвалюючи пропускну здатність.',
        'Попередження про операційний ризик: ніколи не виконуйте `no ip cef` або `no ip route-cache cef` на продуктивному пристрої — вимкнення CEF переводить пакети в програмну комутацію процесу (`iosd`), ламаючи апаратний VRF-форвардинг, MPLS/EVPN, uRPF і ECMP та навантажуючи CPU до 100%.',
        'Детермінований відкат: у разі випадкового вимкнення негайно поверніть `ip cef`; при зависанні апаратного стану AOM/CEF після флапу суміжності спершу оновіть динамічного сусіда (`clear arp-cache <ip>` або `clear ip cef <prefix>`), переконайтеся, що лічильники `pending-issue`/`error-object` повернулися до `0`, або заплануйте контрольоване перемикання на резервний RP/шасі, якщо таблиці FED/FMAN-FP залишаються заблокованими.'
      ],
      cliTitles: [
        'Базове налаштування CEF, перевірки узгодженості та захисту від Glean-штормів',
        'Перевірка RIB, FIB, таблиці суміжності, Cat9K FED/AOM і Cat8K QFP + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip cef 10.40.20.0 255.255.255.0 detail` привʼязує префікс до `nexthop 10.254.0.1 TwentyFiveGigE1/0/1`, `show adjacency` відображає готовий 14-байтовий MAC-перезапис Ethernet (`70EA1A22010270EA1A1100010800`), а `show platform software fed switch active aom summary` підтверджує `Pending-issue: 0` та `Error objects: 0` в апаратурі UADP.',
      comparisonTable: {
        title: 'Порівняння площини керування та апаратних конвеєрів пересилання: Cat9K UADP проти Cat8K QFP',
        headers: ['Компонент конвеєра', 'Площина керування (IOSd)', 'Catalyst 9000 (UADP 2.0/3.0)', 'Catalyst 8000 / ASR1K (QFP)'],
        rows: [
          ['Основна таблиця / рушій', 'RIB (`show ip route`)', 'FED + UADP ALPM/TCAM FIB', 'FMAN-FP + QFP PPE DRAM/TCAM'],
          ['Зберігання перезапису L2', 'CEF `show adjacency`', 'UADP Adjacency Rewrite Table', 'QFP PPE Adjacency + Encap Memory'],
          ['Демон синхронізації обʼєктів', 'CEF Broker / FMAN-RP', 'AOM (`fed ... aom summary`)', 'FMAN Object Manager (`object-manager fp`)'],
          ['Апаратна CLI-діагностика', '`show ip cef` / `show adjacency`', '`show platform software fed switch active ip route`', '`show platform hardware qfp active feature cef-mpls ...`'],
          ['Нерозвʼязаний локальний хост', 'Суміжність `Glean` у CEF', 'Punt через CoPP `system-cpp-police-forus`', 'QFP Glean policer -> процес ARP у RP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Трафік до `10.40.20.15` зникає на ядрі Catalyst 9500, хоча `show ip route` і `show ip cef` показують валідний next-hop',
          causes: [
            'Менеджер `AOM` не зміг запрограмувати маршрут або суміжність у кремній UADP через вичерпання ALPM/TCAM чи блокування залежного обʼєкта.',
            'Застарілий MAC-перезапис у апаратній таблиці суміжності після тихого переміщення порту L2 або розбіжності ARP.'
          ],
          resolution: [
            'Виконайте `show platform software fed switch active aom summary` і `show platform software fed switch active ip route 10.40.20.0/24`, щоб перевірити наявність `Pending`/`Error` обʼєктів або відсутність запису в ASIC.',
            'Запустіть `show consistency-checker l3 ipv4` і оновіть суміжність через `clear arp-cache 10.254.0.1` (або `clear ip cef 10.40.20.0 255.255.255.0`).'
          ]
        },
        {
          symptom:
            'Граничний маршрутизатор Catalyst 8300 зазнає різких стрибків CPU в `IOSd` і лічильниках punt у `FMAN`, а транзитний трафік сповільнюється',
          causes: [
            'Зовнішнє сканування портів по нерозподіленому діапазону підключеного SVI `/22` генерує безперервний потік `Glean`-запитів на RP CPU для генерації ARP.',
            'Пакети з IP options або невідповідним MTU тунелю змушують платформу обробляти винятки програмно.'
          ],
          resolution: [
            'Перевірте `show platform hardware qfp active statistics drop` і `show ip cef summary`, щоб підтвердити високу інтенсивність подій `Glean` або `Punt`.',
            'Звузьте транзитні інтерфейси до `/31`, застосуйте граничні ACL для відсіювання сканування та налаштуйте `ip options drop` там, де IP options не використовуються.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як розходиться внутрішній шлях програмування пересилання в IOS-XE між Catalyst 9500 (`UADP`) і Catalyst 8300 (`QFP`) після того, як `IOSd` додає маршрут у RIB?',
          a: 'На Catalyst 9500 процес `IOSd` формує записи CEF FIB/суміжності й передає їх через `FMAN-RP` та `AOM` до драйвера `FED`, який програмує таблиці ALPM/TCAM і памʼять перезапису UADP ASIC. На Catalyst 8300 `FMAN-RP` надсилає обʼєкти через IPC до `FMAN-FP`, який будує структури в DRAM/TCAM для виконання паралельними потоками мікрокоду PPE у процесорі QFP.',
          difficulty: 'Principal'
        },
        {
          q: 'Які саме 14 байтів показує `show adjacency detail` на маршрутизованому Ethernet-аплінку і чому на підінтерфейсі зʼявляється `Encap length 18`?',
          a: 'На нетегованому L3-інтерфейсі (`no switchport`) 14-байтовий рядок перезапису складається з 6 байтів MAC призначення, 6 байтів MAC джерела та 2 байтів EtherType (`0x0800` для IPv4). На тегованому підінтерфейсі 802.1Q (`encapsulation dot1Q 100`) CEF заздалегідь додає 4-байтовий тег `0x8100 + VLAN ID` безпосередньо в шаблон суміжності, збільшуючи довжину інкапсуляції до 18 байтів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `show platform software fed switch active aom summary` може показувати `Pending-issue: 42`, навіть коли `show ip route` виглядає цілком здоровим?',
          a: 'AOM керує порядком залежностей між апаратними обʼєктами (інтерфейс -> суміжність -> запис FIB -> маршрут). Якщо нижча суміжність, дескриптор балансування ECMP або таблиця TCAM/ALPM вичерпали ресурс чи зависли на залежності, батьківські обʼєкти FIB лишаються в черзі `Pending-issue` — програмний `iosd` показує маршрут, а UADP фактично дропає або маршрутизує пакети неправильно.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому мережеві архітектори рекомендують адресацію `/31` на транзитних L3-лінках замість `/29` або `/24`, окрім простої економії адрес IPv4?',
          a: 'Кожна нерозподілена адреса всередині підключеної підмережі отримує суміжність `Glean` у CEF. Підмережі `/24` або `/29` залишають десятки чи сотні порожніх адрес, за зверненням до яких трафік перенаправляється на CPU для генерації ARP під час сканувань, тоді як `/31` (RFC 3021) не містить жодних вільних або broadcast-адрес для зловживання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проходження RIB, CEF FIB, таблиці суміжності та апаратна верифікація в IOS-XE',
        objectives: [
          'Зіставити `show ip route`, `show ip cef detail` і `show adjacency detail` для багатокрокового префікса.',
          'Перевірити синхронізацію `AOM` / `object-manager` і спостерігати суміжність `Glean` проти `Null0`.'
        ],
        steps: [
          'Налаштуйте P2P-лінк `/31` між двома вузлами IOS-XE та перевірте `show ip cef <remote-loopback> detail` і `show adjacency <if> detail`.',
          'Додайте статичний маршрут відкидання `ip route 192.0.2.0 255.255.255.0 Null0` і переконайтеся, що `show ip cef 192.0.2.0/24` напряму вказує на `discard` / `Null0`.',
          'Перевірте, що `show platform software fed switch active aom summary` (Cat9K) або `show platform software object-manager fp active statistics` (Cat8K) звітує нуль обʼєктів у стані pending або error.'
        ]
      }
    },
    {
      title: 'RIB płaszczyzny sterowania vs CEF FIB i tablica sąsiedztwa: ścieżka sprzętowa (Cat9K UADP vs Cat8K QFP)',
      designBrief:
        'Prześledź drogę pakietu w IOS-XE od RIB w procesie IOSd do CEF FIB i tablic przepisywania sąsiedztwa — porównując programowanie FED/AOM na Catalyst 9000 UADP z potokami FMAN-FP na Catalyst 8000 / ASR1000 QFP, limitowaniem glean i weryfikacją spójności sprzętowej.',
      overview:
        'Inżynierowie sieciowi często mylnie utożsamiają poprawny wpis w `show ip route` z gwarantowanym przekazywaniem sprzętowym. W Cisco IOS-XE baza RIB (Routing Information Base) działa w demonie płaszczyzny sterowania `iosd`, natomiast pakiety tranzytowe nigdy nie odpytują `iosd` ani RIB bezpośrednio. Zamiast tego Cisco Express Forwarding (CEF) kompiluje najlepsze ścieżki do struktury FIB (`Forwarding Information Base`) oraz gotowych nagłówków warstwy 2 w tablicy sąsiedztwa (`Adjacency Table`), po czym asynchronicznie wgrywa te obiekty do warstwy krzemowej — poprzez `FED` i `AOM` do pamięci UADP ALPM/TCAM na przełącznikach Catalyst 9000 albo przez `FMAN-RP`/`FMAN-FP` do mikrokodu PPE i pamięci DRAM/TCAM procesora Quantum Flow Processor (QFP) w routerach Catalyst 8300/8500 i ASR1000. Opanowanie specjalnych wpisów `Glean`, `Receive`, `Null0`/`Discard` oraz `Punt`, a także wykrywanie dryfu między RIB a ASIC odróżnia architekta od zgadywania.',
      keyConcepts: [
        {
          term: 'RIB płaszczyzny sterowania (`show ip route`) vs CEF FIB płaszczyzny danych (`show ip cef`)',
          detail:
            'RIB gromadzi najlepsze ścieżki z protokołów (Connected, Static, OSPF, EIGRP, BGP) per VRF wewnątrz `iosd`. CEF spłaszcza rekurencyjne next-hopy w zoptymalizowane drzewo FIB (`fib`) powiązane z fizycznymi interfejsami wyjściowymi i indeksami sąsiedztwa, dzięki czemu sprzęt realizuje wyszukiwanie L3 w deterministycznym czasie O(1).'
        },
        {
          term: 'Przepisywanie w tablicy sąsiedztwa i wpisy specjalne (`Glean`, `Receive`, `Null0`, `Punt`)',
          detail:
            '`show adjacency` przechowuje gotowy ciąg przepisywania L2 (docelowy MAC, źródłowy MAC, znacznik 802.1Q lub enkapsulację) dla rozwiązanego next-hopa. Wpisy specjalne obsługują wyjątki: `Glean` oznacza bezpośrednio podłączoną podsieć bez rozwiązanego ARP/ND (wysyłając pierwszy pakiet do RP dla ARP), `Receive` obsługuje lokalne adresy routera, `Discard`/`Null0` odrzuca ruch sprzętowo, a `Punt` kieruje wyjątki (TTL=1, IP options) na CPU.'
        },
        {
          term: 'Ścieżka sprzętowa Catalyst 9000 UADP (`IOSd -> FMFP -> AOM -> FED -> UADP`)',
          detail:
            'Na Catalyst 9300/9500 aktualizacje RIB/CEF trafiają z `iosd` przez `FMAN-RP`/`FMFP` do sterownika `FED` oraz menedżera `AOM` (Asynchronous Object Manager), który programuje tablice L3 ALPM/TCAM i pamięć przepisywania L2 w UADP. Synchronizację weryfikuje się poleceniami `show platform software fed switch active aom summary` oraz `show platform software fed switch active ip route`.'
        },
        {
          term: 'Ścieżka sprzętowa Catalyst 8000 / ASR1000 QFP (`IOSd -> FMAN-RP -> IPC -> FMAN-FP -> QFP`)',
          detail:
            'Na Catalyst 8300/8500 i ASR1000 proces `FMAN-RP` dystrybuuje obiekty CEF i sąsiedztwa przez wewnętrzne IPC do `FMAN-FP` (`fman_fp_image`), który buduje struktury QFP w szybkiej pamięci DRAM/TCAM dla równoległych wątków mikrokodu PPE. Stan sprawdza się komendami `show platform software object-manager fp active statistics` oraz `show platform hardware qfp active feature cef-mpls ...`.'
        },
        {
          term: 'Limitowanie ARP Glean Throttling i ochrona przed DoS',
          detail:
            'Gdy skaner odpytuje tysiące nieużywanych adresów w podłączonej podsieci SVI `/22`, każde trafienie wpada w sąsiedztwo `Glean` i obciąża CPU generowaniem zapytań ARP. Polityka CoPP na Catalyst 9000 (`system-cpp-police-forus` / ARP policer) oraz sprzętowy limiter glean w QFP ograniczają strumień puntów, a architekci dodatkowo zabezpieczają łącza tranzytowe adresacją `/31`, listami ACL i trasami `Null0`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w IOS-XE rozdzielenie RIB od FIB oznacza, że CPU płaszczyzny sterowania (`iosd`) nie przetwarza ruchu tranzytowego, dopóki działa CEF i nie wystąpi wpis wyjątkowy (`Glean`, `Punt`, `No-route`, IP options). Na rozmowach wymaga się jasnego rozróżnienia dwóch etapów: `FIB` odpowiada na pytanie „który prefiks wygrał i jaki indeks sąsiedztwa zastosować?”, a `Adjacency` dostarcza dokładne bajty przepisywania nagłówka L2.',
        'Warunki wstępne: potwierdź globalną aktywność `ip cef` (oraz `ipv6 cef`), zweryfikuj spójność definicji VRF z podinterfejsami i zapisz wartości bazowe `show ip route summary`, `show ip cef summary` oraz `show platform software object-manager fp active statistics` (Cat8K) lub `show platform software fed switch active aom summary` (Cat9K) przed zmianą routingu lub szablonu SDM.',
        'Ograniczenia platformy: Catalyst 9300 z UADP 2.0 mieści około 32K–64K tras IPv4 zależnie od `sdm prefer` (`default` vs `nat`/`custom`), podczas gdy Catalyst 9500/9500X skaluje się od 256K do 2M+ wpisów FIB, a Catalyst 8300/8500 QFP utrzymuje miliony tras FIB w DRAM. Przekroczenie pojemności ALPM/TCAM lub kolejek AOM pozostawia obiekty jako `Pending`/`Failed` lub zrzuca ruch na CPU (`punt-to-cpu`), gwałtownie obniżając przepustowość.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie wpisuj `no ip cef` ani `no ip route-cache cef` na urządzeniu produkcyjnym — wyłączenie CEF kieruje pakiety na programowe przełączanie procesowe (`iosd`), niszcząc sprzętowy routing VRF, MPLS/EVPN, uRPF oraz ECMP i wysycając CPU do 100%.',
        'Deterministyczny rollback: po przypadkowym wyłączeniu natychmiast przywróć `ip cef`; przy zaciętym stanie sprzętowym AOM/CEF po awarii sąsiedztwa najpierw odśwież dynamicznego sąsiada (`clear arp-cache <ip>` lub `clear ip cef <prefix>`), potwierdź powrót `pending-issue`/`error-object` do `0` i zaplanuj kontrolowane przełączenie na zapasowy RP/obudowę, jeśli tabele FED/FMAN-FP pozostają zablokowane.'
      ],
      cliTitles: [
        'Konfiguracja bazowa CEF, weryfikacji spójności oraz ochrony przed burzami Glean',
        'Weryfikacja RIB, FIB, tablicy sąsiedztwa, Cat9K FED/AOM i Cat8K QFP + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip cef 10.40.20.0 255.255.255.0 detail` wiąże prefiks z `nexthop 10.254.0.1 TwentyFiveGigE1/0/1`, `show adjacency` prezentuje gotowy 14-bajtowy nagłówek MAC Ethernet (`70EA1A22010270EA1A1100010800`), a `show platform software fed switch active aom summary` potwierdza `Pending-issue: 0` oraz `Error objects: 0` w układzie UADP.',
      comparisonTable: {
        title: 'Porównanie płaszczyzny sterowania i potoków sprzętowych: Cat9K UADP vs Cat8K QFP',
        headers: ['Element potoku', 'Płaszczyzna sterowania (IOSd)', 'Catalyst 9000 (UADP 2.0/3.0)', 'Catalyst 8000 / ASR1K (QFP)'],
        rows: [
          ['Główna tabela / silnik', 'RIB (`show ip route`)', 'FED + UADP ALPM/TCAM FIB', 'FMAN-FP + QFP PPE DRAM/TCAM'],
          ['Przechowywanie przepisywania L2', 'CEF `show adjacency`', 'UADP Adjacency Rewrite Table', 'QFP PPE Adjacency + Encap Memory'],
          ['Demon synchronizacji obiektów', 'CEF Broker / FMAN-RP', 'AOM (`fed ... aom summary`)', 'FMAN Object Manager (`object-manager fp`)'],
          ['Sprzętowe komendy CLI', '`show ip cef` / `show adjacency`', '`show platform software fed switch active ip route`', '`show platform hardware qfp active feature cef-mpls ...`'],
          ['Nierozwiązany host lokalny', 'Sąsiedztwo `Glean` w CEF', 'Punt przez CoPP `system-cpp-police-forus`', 'QFP Glean policer -> proces ARP w RP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ruch do `10.40.20.15` ginie na rdzeniu Catalyst 9500, mimo że `show ip route` i `show ip cef` wskazują poprawny next-hop',
          causes: [
            'Menedżer `AOM` nie zaprogramował trasy ani sąsiedztwa w układzie UADP z powodu wyczerpania ALPM/TCAM lub blokady obiektu nadrzędnego.',
            'Nieaktualny wpis MAC w sprzętowej tablicy sąsiedztwa po cichej migracji portu L2 lub niezgodności ARP.'
          ],
          resolution: [
            'Uruchom `show platform software fed switch active aom summary` i `show platform software fed switch active ip route 10.40.20.0/24`, szukając obiektów `Pending`/`Error` lub braku wpisu w ASIC.',
            'Wykonaj `show consistency-checker l3 ipv4` i odśwież sąsiedztwo poleceniem `clear arp-cache 10.254.0.1` (lub `clear ip cef 10.40.20.0 255.255.255.0`).'
          ]
        },
        {
          symptom:
            'Router brzegowy Catalyst 8300 notuje nagłe skoki obciążenia CPU w `IOSd` oraz liczników punt w `FMAN`, a ruch tranzytowy zwalnia',
          causes: [
            'Zewnętrzny skan portów odpytujący nieużywane adresy w podsieci podłączonego interfejsu SVI `/22` wyzwala ciągłe punty `Glean` do RP CPU w celu rozwiązania ARP.',
            'Pakiety z IP options lub niedopasowanym MTU tunelu zmuszają platformę do obsługi wyjątków programowo.'
          ],
          resolution: [
            'Sprawdź `show platform hardware qfp active statistics drop` i `show ip cef summary`, aby potwierdzić wysoki wolumen zdarzeń `Glean` lub `Punt`.',
            'Zawęź łącza tranzytowe do `/31`, wdróż listy ACL na brzegu wycinające skanowanie oraz włącz `ip options drop` tam, gdzie IP options nie są uprawnione.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak rozchodzi się wewnętrzna ścieżka programowania przekazywania w IOS-XE między Catalyst 9500 (`UADP`) a Catalyst 8300 (`QFP`) po wpisaniu trasy do RIB przez `IOSd`?',
          a: 'Na Catalyst 9500 demon `IOSd` tworzy wpisy CEF FIB/sąsiedztwa i przekazuje je przez `FMAN-RP` i `AOM` do sterownika `FED`, który programuje tabele ALPM/TCAM oraz pamięć przepisywania w UADP ASIC. Na Catalyst 8300 `FMAN-RP` przesyła obiekty przez IPC do `FMAN-FP`, który kompiluje struktury w DRAM/TCAM wykonywane równolegle przez wątki mikrokodu PPE procesora QFP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie dokładnie 14 bajtów pokazuje `show adjacency detail` na trasowanym uplinku Ethernet i dlaczego na podinterfejsie pojawia się `Encap length 18`?',
          a: 'Na nietagowanym interfejsie warstwy 3 (`no switchport`) 14-bajtowy ciąg przepisywania składa się z 6 bajtów docelowego MAC, 6 bajtów źródłowego MAC i 2 bajtów EtherType (`0x0800` dla IPv4). Na podinterfejsie 802.1Q (`encapsulation dot1Q 100`) CEF z góry umieszcza 4-bajtowy znacznik `0x8100 + VLAN ID` w rekordzie sąsiedztwa, zwiększając długość enkapsulacji do 18 bajtów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `show platform software fed switch active aom summary` może raportować `Pending-issue: 42`, podczas gdy `show ip route` wygląda na całkowicie sprawne?',
          a: 'AOM pilnuje kolejności zależności między obiektami sprzętowymi (interfejs -> sąsiedztwo -> wpis FIB -> trasa). Jeśli zależne sąsiedztwo, uchwyt równoważenia ECMP albo tablica TCAM/ALPM wyczerpały pamięć lub zablokowały zależność, nadrzędne obiekty FIB czekają w kolejce `Pending-issue` — programowy `iosd` pokazuje trasę, lecz układ UADP nadal gubi lub błędnie kieruje pakiety.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci sieci zalecają adresację `/31` na tranzytowych łączach warstwy 3 zamiast `/29` lub `/24`, poza samą oszczędnością adresów IPv4?',
          a: 'Każdy nieprzydzielony adres wewnątrz bezpośrednio podłączonej podsieci otrzymuje w CEF wpis `Glean`. Podsieci `/24` czy `/29` wystawiają dziesiątki lub setki pustych adresów, dla których pakiety skanujące trafiają na CPU w celu wysłania ARP, podczas gdy `/31` (RFC 3021) nie ma żadnych wolnych ani rozgłoszeniowych adresów możliwych do nadużycia.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Prześledzenie RIB, CEF FIB, tablicy sąsiedztwa oraz weryfikacja sprzętowa w IOS-XE',
        objectives: [
          'Powiązać wyniki `show ip route`, `show ip cef detail` oraz `show adjacency detail` dla prefiksu wieloskokowego.',
          'Zweryfikować synchronizację `AOM` / `object-manager` i zaobserwować wpis `Glean` vs `Null0`.'
        ],
        steps: [
          'Skonfiguruj łącze P2P `/31` między dwoma węzłami IOS-XE i porównaj `show ip cef <remote-loopback> detail` z `show adjacency <if> detail`.',
          'Dodaj statyczną trasę odrzucania `ip route 192.0.2.0 255.255.255.0 Null0` i potwierdź, że `show ip cef 192.0.2.0/24` wskazuje bezpośrednio na sąsiedztwo `discard` / `Null0`.',
          'Zweryfikuj, że `show platform software fed switch active aom summary` (Cat9K) lub `show platform software object-manager fp active statistics` (Cat8K) raportuje zero obiektów pending i error.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. rt-lpm-ad-recursive-ecmp
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-lpm-ad-recursive-ecmp',
    {
      title: 'Longest Prefix Match, пріоритет Administrative Distance, рекурсивний пошук та поляризація ECMP',
      designBrief:
        'Розмежуйте пріоритет ухвалення рішень між площиною пересилання та керування — домінування LPM над Administrative Distance, пастки рекурсивного розвʼязання next-hop (зокрема GRE `%TUN-5-RECURDOWN`) та усунення багаторівневої поляризації хешу CEF ECMP за рахунок урахування портів L4 і унікальних seed-значень.',
      overview:
        'Дві найдорожчі помилки корпоративної маршрутизації виникають через плутанину між вибором записів у RIB і пошуком у FIB, а також через нерозуміння хешування ECMP у багаторівневих фабриках. У площині даних Longest Prefix Match (LPM) ЗАВЖДИ перемагає незалежно від Administrative Distance (AD) — префікс `/25` з iBGP (`AD 200`) щоразу обходить статичний маршрут `/24` (`AD 1`), тоді як AD лише розвʼязує конкуренцію між різними джерелами для *ідентичного* префікса й маски в RIB. Тим часом рекурсивний пошук розгортає непрямі next-hop через IGP під час програмування CEF, проте неправильно ізольовані оголошення GRE легко запускають осциляцію `%TUN-5-RECURDOWN`. Нарешті, однакове стандартне хешування CEF `universal` L3 на комутаторах Distribution і Core спричиняє жорстку поляризацію ECMP, залишаючи половину паралельних аплінків 25G/100G повністю без трафіку.',
      keyConcepts: [
        {
          term: 'Пріоритет Longest Prefix Match (LPM) над Administrative Distance',
          detail:
            'У площині даних CEF спершу шукає найдовшу маску підмережі (`/32 > /25 > /24 > /0`). Administrative Distance (Connected `0`, Static `1`, eBGP `20`, EIGRP internal `90`, OSPF `110`, IS-IS `115`, RIP `120`, EIGRP external `170`, iBGP `200`) виступає арбітром у RIB ЛИШЕ тоді, коли два протоколи пропонують абсолютно однаковий префікс і маску.'
        },
        {
          term: 'Рекурсивне розвʼязання next-hop та ієрархічний CEF',
          detail:
            'Коли BGP або статичний маршрут вказує на непрямий next-hop (`ip route 10.50.0.0 255.255.0.0 10.255.0.2`), IOS-XE рекурсивно шукає `10.255.0.2` через IGP аж до фізичного вихідного інтерфейсу. CEF згортає цей вказівник у FIB (а на Cat9500/Cat8K використовує ієрархічний PIC, щоб зміна батьківського IGP-шляху миттєво оновила тисячі маршрутів BGP).'
        },
        {
          term: 'Рекурсивна петля маршрутизації GRE (`%TUN-5-RECURDOWN`)',
          detail:
            'Якщо протокол маршрутизації поверх тунелю (OSPF/EIGRP/BGP через GRE) випадково отримує специфічніший або нижчий за AD маршрут до зовнішнього `tunnel destination` через сам тунель, CEF намагається інкапсулювати пакет сам у себе — викликаючи `%TUN-5-RECURDOWN: Tunnel0 temporarily disabled due to recursive routing`.'
        },
        {
          term: 'Поляризація хешу CEF ECMP у багаторівневих топологіях',
          detail:
            'Стандартний алгоритм `ip cef load-sharing algorithm universal` обчислює 32-бітний хеш над `(src-ip, dst-ip)` із апаратним початковим зерном (seed). Якщо сусідні рівні (Access -> Distribution -> Core) отримують однакові потоки з однаковим seed і полями хешу, усі потоки, що потрапили в кошик 0 на Tier 1, також потраплять у кошик 0 на Tier 2 — залишаючи половину аплінків Tier 2 простоювати.'
        },
        {
          term: 'Усунення поляризації та неприпустимість `per-packet` переупорядкування',
          detail:
            'Налаштовуйте `ip cef load-sharing algorithm include-ports source destination` (додає ентропію портів TCP/UDP L4) та змінюйте початкові seed між рівнями де це підтримується, перевіряючи розподіл через `show ip cef exact-route <src> <dst>`. Ніколи не вмикайте `ip load-sharing per-packet` — це призводить до позачергової доставки TCP-сегментів і джитеру для голосу/відео.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: старші архітектори чітко відокремлюють *додавання в RIB* (AD порівнює ідентичні префікси між протоколами; метрика протоколу вирішує рівність усередині одного протоколу) від *пересилання через FIB* (LPM завжди перемагає для різних довжин масок). У багаторівневих фабриках пояснення того, як однаковий залишок від ділення `hash(flow) mod N` перенаправляє звужену підмножину кошиків у Tier 2, демонструє глибоке розуміння конвеєра пакетів.',
        'Передумови: перевірте значення AD протоколів (`show ip protocols`), узгодьте `maximum-paths` у OSPF/BGP/EIGRP (зазвичай 4–32 залежно від ліцензії та платформи) й ізолюйте кінцеві точки тунелів (`tunnel destination`) в окремий VRF підмережі транспорту (`tunnel vrf`) або неоголошувані в оверлей статичні маршрути.',
        'Обмеження платформи: Catalyst 9300/9500 типово мають `maximum-paths 4` в OSPF (з можливістю збільшення до 8–32 залежно від покоління UADP) і підтримують апаратне балансування L3+L4 у CEF. Увага: деякі комутатори Catalyst 9000 використовують спільний глобальний CEF hash seed у межах стеку, тому варто доповнювати їх хешем `src-dst-mixed-ip-port` на EtherChannel.',
        'Попередження про операційний ризик: глобальна зміна `distance` без фільтрації префіксів або додавання перекриваючого статичного/сумарного `/25` тихо перехоплює трафік у всього `/24` з OSPF/BGP, оскільки LPM безумовно переважає AD `1` проти `200`. Аналогічно, увімкнення `ip load-sharing per-packet` на швидкісних лінках ECMP руйнує пропускну здатність шифрованих і TCP-потоків через масову перестановку пакетів.',
        'Детермінований відкат: збережіть базову конфігурацію CEF (`show running-config | include cef|distance|maximum-paths`) і перевірте маршрути через `show ip cef exact-route`. У разі перекосу ECMP чи перехоплення маршрутів поверніть попередній `ip cef load-sharing algorithm` або видаліть зайвий вужчий префікс/перевизначення AD та підтвердіть відновлення через `show ip cef <prefix>`.'
      ],
      cliTitles: [
        'Антиполяризаційне L4 CEF ECMP, захист рекурсивних статичних маршрутів та ізоляція тунелів',
        'Перевірка LPM проти AD, рекурсивного розвʼязання і точного вибору шляху ECMP + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip cef 172.20.10.0/24 internal` демонструє рекурсивне розвʼязання через `10.255.0.12` з розгалуженням на дві термінальні суміжності ECMP (`Te0/0/0` і `Te0/0/1`), а `show ip cef exact-route` із портами L4 `51204 -> 443` детерміновано хешує потік на `TenGigabitEthernet0/0/1` завдяки `include-ports`.',
      comparisonTable: {
        title: 'Ієрархія ухвалення рішень маршрутизації та режими балансування CEF',
        headers: ['Механізм', 'Етап оцінювання', 'Основний критерій', 'Типова операційна пастка'],
        rows: [
          ['Administrative Distance (AD)', 'Запис у RIB (площина керування)', 'Найменше AD для *абсолютно* тотожного префікса/маски', 'Програш вужчому `/25` навіть при `AD 1`'],
          ['Метрика протоколу', 'Запис у RIB (всередині протоколу)', 'Найменший cost / атрибути BGP', 'Ігнорування LPM або різниці AD між протоколами'],
          ['Longest Prefix Match (LPM)', 'Пошук у CEF FIB (площина даних)', 'Найдовша відповідна маска (`/32` перемагає `/24`)', 'Випадковий вужчий префікс перехоплює трафік'],
          ['CEF `universal` (лише L3)', 'Вибір кошика ECMP', 'Src/Dst IP + хеш-зерно пристрою', 'Багаторівнева поляризація ECMP при збігу алгоритмів'],
          ['CEF `include-ports` (L3+L4)', 'Вибір кошика ECMP', 'Src/Dst IP + Src/Dst порти TCP/UDP', 'Одиночні GRE/IPsec тунелі без L4-портів лишаються на 1 шляху']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Статичний маршрут `ip route 10.80.0.0 255.255.0.0 198.51.100.1` (`AD 1`) є в конфігурації, але трафік до `10.80.5.10` усе одно йде через маршрут iBGP (`AD 200`)',
          causes: [
            'iBGP анонсував вужчий префікс `/24` (`10.80.5.0/24`), тоді як статичний маршрут охоплює `/16` (`10.80.0.0/16`), тому LPM обирає `/24` ще до порівняння AD.',
            'Або next-hop статичного маршруту `198.51.100.1` недоступний у RIB, через що статик не потрапляє до RIB.'
          ],
          resolution: [
            'Виконайте `show ip route 10.80.5.10` і `show ip cef 10.80.5.10`, щоб побачити точний найдовший активний префікс у FIB.',
            'Узгодьте довжину маски (`/24` проти `/16`) або відфільтруйте небажаний специфічніший префікс BGP на вході через `ip prefix-list`.'
          ]
        },
        {
          symptom:
            'Подвійні аплінки ядра 25G працюють у режимі `OSPF` ECMP (`maximum-paths 4`), але `TenGigabitEthernet1/0/1` завантажений на 92%, тоді як `TenGigabitEthernet1/0/2` — менш ніж на 8%',
          causes: [
            'У трафіку домінують потоки між фіксованою парою NAT/тунелю/проксі (однакові `src-ip`, `dst-ip`), а CEF використовує стандартний L3-хеш `universal`.',
            'Сусідній рівень комутаторів має тотожні параметри хешування CEF, що породжує багаторівневу поляризацію ECMP.'
          ],
          resolution: [
            'Перевірте розподіл потоків командою `show ip cef exact-route <src> <dst> <sport> <dport>` і перегляньте 30-секундні лічильники `show interface`.',
            'Увімкніть `ip cef load-sharing algorithm include-ports source destination` на маршрутизаторах/комутаторах IOS-XE та налаштуйте на суміжних EtherChannel комплементарне хешування `src-dst-mixed-ip-port`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо iBGP-сусід анонсує `10.60.12.0/24` (`AD 200`), а ви налаштовуєте `ip route 10.60.0.0 255.255.0.0 192.0.2.1` (`AD 1`), який шлях пересилатиме пакет до `10.60.12.45` і чому?',
          a: 'Пакет піде шляхом iBGP. Administrative Distance (`1` проти `200`) оцінюється ЛИШЕ тоді, коли два джерела маршрутів конкурують за абсолютно однаковий префікс і маску (`10.60.12.0/24` проти `10.60.12.0/24`). Оскільки `/24` є довшим збігом за `/16`, обидва записи потрапляють до RIB, і CEF LPM детерміновано обирає `10.60.12.0/24`.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть механіку того, як поляризація ECMP залишає лінки порожніми у 3-рівневому кампусі (Access -> Distribution -> Core), навіть коли кожен вузол має по 4 рівновартісні шляхи.',
          a: 'Коли рівень 1 розкидає потоки по 4 лінках за допомогою детермінованого хешу `(src-ip, dst-ip)`, весь трафік на аплінках 1 та 2 відповідає лише кошикам хешу `{0, 1}`. Якщо рівень 2 Distribution використовує ту саму хеш-функцію та seed, ці пакети повторно хешуються в ті самі кошики `{0, 1}` — залишаючи аплінки 3 та 4 рівня 2 повністю бездіяльними.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому додавання `tunnel vrf UNDERLAY-WAN` на інтерфейсі GRE назавжди запобігає осциляції `%TUN-5-RECURDOWN`?',
          a: 'Винесення зовнішніх адрес джерела/призначення тунелю в `UNDERLAY-WAN` ізолює таблицю маршрутизації фізичного транспорту від оверлейного VRF (`global` або `CORP`), у якому працюють OSPF/BGP всередині тунелю. Навіть якщо оверлей анонсує префікс зовнішнього `tunnel destination`, цей маршрут лишається в оверлейному VRF і ніколи не перезаписує рекурсивний next-hop андерлею.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `ip cef load-sharing algorithm include-ports source destination` виявляється безсилим для балансування сайт-до-сайту тунелів IPsec ESP або GRE між двома хабами?',
          a: 'Інкапсульовані пакети GRE (IP protocol 47) та ESP (IP protocol 50) не мають заголовків портів Layer 4 TCP/UDP у зовнішньому IP-пакеті, а кожен пакет між двома кінцевими точками тунелю несе однакові зовнішні `(src-ip, dst-ip)`. Балансування агрегованого тунельного трафіку потребує кількох зовнішніх IP (мультиточка/DMVPN TLOC), ентропії ключів GRE або міток ентропії L2/MPLS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка пріоритету LPM проти AD, рекурсивних статичних маршрутів і хешування ECMP',
        objectives: [
          'Продемонструвати домінування LPM над Administrative Distance `1` проти `200` і `110` у таблиці CEF FIB.',
          'Спостерігати зміну кошиків `show ip cef exact-route` до та після увімкнення `include-ports source destination`.'
        ],
        steps: [
          'Налаштуйте статичний маршрут `/16` `ip route 10.99.0.0 255.255.0.0 <next-hop-A>` (`AD 1`) разом із підмережею `/24` `10.99.10.0/24` через iBGP (`AD 200`); переконайтеся, що `show ip cef 10.99.10.5` обирає `/24` шлях iBGP попри вище AD.',
          'Підніміть два рівновартісні лінки `/31` і перевірте `show ip cef exact-route` для двох потоків з однаковими `(src-ip, dst-ip)`, але різними портами TCP (`443` проти `8443`).',
          'Увімкніть `ip cef load-sharing algorithm include-ports source destination` і підтвердіть розподіл обох потоків по різних аплінках.'
        ]
      }
    },
    {
      title: 'Longest Prefix Match, rozstrzyganie Administrative Distance, rekurencja i polaryzacja ECMP',
      designBrief:
        'Opanuj pierwszeństwo decyzji w płaszczyźnie przekazywania vs sterowania — przewagę LPM nad Administrative Distance, pułapki rekurencyjnego rozwiązywania next-hop (w tym GRE `%TUN-5-RECURDOWN`) oraz eliminację wielopoziomowej polaryzacji hasza CEF ECMP dzięki portom L4 i zróżnicowanym ziarnom.',
      overview:
        'Dwa najkosztowniejsze błędy routingu korporacyjnego wynikają z mylenia wyboru do RIB z wyszukiwaniem w FIB oraz z niezrozumienia haszowania ECMP w warstwach szkieletowych. W płaszczyźnie danych Longest Prefix Match (LPM) ZAWSZE wygrywa niezależnie od Administrative Distance (AD) — prefiks `/25` z iBGP (`AD 200`) za każdym razem pokona trasę statyczną `/24` (`AD 1`), podczas gdy AD rozstrzyga spory w RIB wyłącznie dla *identycznego* prefiksu i maski. Tymczasem wyszukiwanie rekurencyjne spłaszcza pośrednie next-hopy przez IGP na etapie programowania CEF, lecz błędnie odseparowane rozgłoszenia GRE wywołują oscylację `%TUN-5-RECURDOWN`. Wreszcie identyczne domyślne haszowanie CEF `universal` L3 na przełącznikach Distribution i Core powoduje silną polaryzację ECMP, przez co połowa równoległych łączy 25G/100G pozostaje bezczynna.',
      keyConcepts: [
        {
          term: 'Pierwszeństwo Longest Prefix Match (LPM) przed Administrative Distance',
          detail:
            'W płaszczyźnie danych CEF najpierw dopasowuje najdłuższą maskę podsieci (`/32 > /25 > /24 > /0`). Administrative Distance (Connected `0`, Static `1`, eBGP `20`, EIGRP internal `90`, OSPF `110`, IS-IS `115`, RIP `120`, EIGRP external `170`, iBGP `200`) rozstrzyga o wpisie do RIB TYLKO wtedy, gdy dwa źródła dostarczają identyczny prefiks wraz z maską.'
        },
        {
          term: 'Rekurencyjne rozwiązywanie tras i hierarchiczny CEF',
          detail:
            'Gdy BGP lub trasa statyczna wskazuje na niepodłączony bezpośrednio next-hop (`ip route 10.50.0.0 255.255.0.0 10.255.0.2`), IOS-XE rekurencyjnie odnajduje `10.255.0.2` poprzez IGP aż do fizycznego interfejsu wyjściowego. CEF spłaszcza ten wskaźnik w FIB (a na Cat9500/Cat8K stosuje hierarchiczny PIC, by zmiana ścieżki IGP jednym ruchem przełączyła tysiące tras BGP).'
        },
        {
          term: 'Rekurencyjna pętla routingu GRE (`%TUN-5-RECURDOWN`)',
          detail:
            'Jeśli protokół routingu (OSPF/EIGRP/BGP) działający *wewnątrz* tunelu GRE przypadkowo nauczy się bardziej szczegółowej lub niższej w AD trasy do zewnętrznego `tunnel destination` przez sam tunel, CEF próbuje enkapsulować pakiet w samego siebie — wywołując `%TUN-5-RECURDOWN: Tunnel0 temporarily disabled due to recursive routing`.'
        },
        {
          term: 'Polaryzacja hasza CEF ECMP w topologiach wielowarstwowych',
          detail:
            'Domyślny algorytm `ip cef load-sharing algorithm universal` liczy 32-bitowy hasz po `(src-ip, dst-ip)` ze sprzętowym ziarnem (seed). Jeśli dwie sąsiednie warstwy (Access -> Distribution -> Core) otrzymują te same podzbiory przepływów i mają identyczne wejścia/ziarno haszujące, każdy przepływ trafiający do kubełka 0 na Warstwie 1 trafi również do kubełka 0 na Warstwie 2 — głodząc połowę uplinków Warstwy 2.'
        },
        {
          term: 'Eliminacja polaryzacji oraz zakaz `per-packet` w produkcji',
          detail:
            'Skonfiguruj `ip cef load-sharing algorithm include-ports source destination` (dodaje entropię portów TCP/UDP L4) i różnicuj ziarna między warstwami tam, gdzie to wspierane, weryfikując wynik poleceniem `show ip cef exact-route <src> <dst>`. Nigdy nie włączaj `ip load-sharing per-packet` — powoduje ono dostarczanie pakietów TCP poza kolejnością i jitter dla głosu/wideo.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: doświadczeni architekci ściśle oddzielają *wstawianie do RIB* (AD porównuje identyczne prefiksy między protokołami; metryka rozstrzyga w obrębie jednego protokołu) od *przekazywania w FIB* (LPM zawsze wygrywa przy różnych długościach masek). W wielowarstwowych strukturach Clos/kampusowych wyjaśnienie, jak redukcja modulo `hash(flow) mod N` kieruje zawężony zbiór kubełków do Warstwy 2, dowodzi pełnego zrozumienia potoku pakietów.',
        'Warunki wstępne: zweryfikuj wartości AD protokołów (`show ip protocols`), ujednolić `maximum-paths` w OSPF/BGP/EIGRP (4–32 zależnie od licencji i platformy) oraz odseparuj końcówki tuneli (`tunnel destination`) w osobnym VRF transportowym (`tunnel vrf`) lub w trasach statycznych nigdy nieogłaszanych do nakładki.',
        'Ograniczenia platformy: Catalyst 9300/9500 domyślnie używają `maximum-paths 4` w OSPF (skalowalne do 8–32 zależnie od generacji UADP) i obsługują sprzętowe balansowanie L3+L4 w CEF. Uwaga: niektóre przełączniki Catalyst 9000 współdzielą globalne ziarno CEF w stosie, dlatego warto łączyć je ze zróżnicowanym haszowaniem `src-dst-mixed-ip-port` na kanałach EtherChannel.',
        'Ostrzeżenie o ryzyku operacyjnym: globalna modyfikacja `distance` bez filtrowania prefiksów lub wprowadzenie nakładającego się statycznego/agregowanego `/25` po cichu przejmuje ruch dla całego `/24` z OSPF/BGP, gdyż LPM bezwarunkowo wygrywa z AD `1` vs `200`. Z kolei włączenie `ip load-sharing per-packet` na szybkich łączach ECMP degraduje ruch szyfrowany i TCP wskutek masowej zmiany kolejności pakietów.',
        'Deterministyczny rollback: zachowaj przed zmianą kopię `show running-config | include cef|distance|maximum-paths` i weryfikuj trasy przez `show ip cef exact-route`. Jeśli dojdzie do niezrównoważenia ECMP lub przejęcia ruchu, przywróć poprzedni `ip cef load-sharing algorithm` albo usuń błędny bardziej szczegółowy prefiks/zmianę AD i potwierdź stan komendą `show ip cef <prefix>`.'
      ],
      cliTitles: [
        'Antypolaryzacyjne L4 CEF ECMP, ochrona tras rekurencyjnych oraz izolacja pętli tunelowych',
        'Weryfikacja LPM vs AD, rozwiązywania rekurencyjnego i wyboru ścieżki ECMP + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip cef 172.20.10.0/24 internal` prezentuje rekurencyjne rozwiązanie przez `10.255.0.12` rozłożone na dwa końcowe sąsiedztwa ECMP (`Te0/0/0` i `Te0/0/1`), podczas gdy `show ip cef exact-route` z portami L4 `51204 -> 443` deterministycznie kieruje przepływ na `TenGigabitEthernet0/0/1` dzięki opcji `include-ports`.',
      comparisonTable: {
        title: 'Hierarchia decyzji routingu i tryby równoważenia CEF',
        headers: ['Mechanizm', 'Etap oceny', 'Kryterium nadrzędne', 'Pułapka operacyjna'],
        rows: [
          ['Administrative Distance (AD)', 'Wpis do RIB (sterowanie)', 'Najniższe AD dla *identycznego* prefiksu i maski', 'Przegrana z węższym `/25` nawet przy `AD 1`'],
          ['Metryka protokołu', 'Wpis do RIB (wewnątrz protokołu)', 'Najniższy koszt / atrybuty BGP', 'Pominięcie różnic LPM lub AD między protokołami'],
          ['Longest Prefix Match (LPM)', 'Wyszukiwanie w CEF FIB (dane)', 'Najdłuższa pasująca maska (`/32` bije `/24`)', 'Przypadkowa węższa trasa przechwytuje ruch'],
          ['CEF `universal` (tylko L3)', 'Wybór kubełka ECMP', 'Src/Dst IP + ziarno hasza urządzenia', 'Wielowarstwowa polaryzacja ECMP przy zbieżnych ziarnach'],
          ['CEF `include-ports` (L3+L4)', 'Wybór kubełka ECMP', 'Src/Dst IP + porty Src/Dst TCP/UDP', 'Pojedyncze tunele GRE/IPsec bez portów L4 idą 1 łączem']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Trasa statyczna `ip route 10.80.0.0 255.255.0.0 198.51.100.1` (`AD 1`) znajduje się w konfiguracji, lecz ruch do `10.80.5.10` nadal opuszcza router ścieżką iBGP (`AD 200`)',
          causes: [
            'iBGP rozgłosiło bardziej szczegółowy prefiks `/24` (`10.80.5.0/24`), podczas gdy trasa statyczna obejmuje `/16` (`10.80.0.0/16`), więc LPM wybiera `/24` przed porównaniem AD.',
            'Ewentualnie next-hop trasy statycznej `198.51.100.1` jest nieosiągalny w RIB, przez co wpis statyczny nie wchodzi do RIB.'
          ],
          resolution: [
            'Uruchom `show ip route 10.80.5.10` i `show ip cef 10.80.5.10`, aby wskazać dokładny najdłuższy prefiks obecny w FIB.',
            'Wyrównaj długość maski (`/24` vs `/16`) albo odfiltruj na wejściu niepożądany węższy prefiks BGP listą `ip prefix-list`.'
          ]
        },
        {
          symptom:
            'Podwójne uplinki rdzeniowe 25G pracują w ECMP `OSPF` (`maximum-paths 4`), lecz `TenGigabitEthernet1/0/1` przenosi 92% ruchu, a `TenGigabitEthernet1/0/2` poniżej 8%',
          causes: [
            'W ruchu dominują przepływy z pojedynczych par NAT/tuneli/proxy (identyczne `src-ip`, `dst-ip`) przy domyślnym haszowaniu CEF L3 `universal`.',
            'Sąsiednia warstwa dystrybucji stosuje identyczne parametry i ziarno hasza CEF, tworząc wielowarstwową polaryzację ECMP.'
          ],
          resolution: [
            'Zweryfikuj haszowanie konkretnego przepływu przez `show ip cef exact-route <src> <dst> <sport> <dport>` i porównaj liczniki 30-sekundowe `show interface`.',
            'Włącz `ip cef load-sharing algorithm include-ports source destination` na routerach/przełącznikach IOS-XE oraz zastosuj uzupełniające haszowanie `src-dst-mixed-ip-port` na kanałach EtherChannel.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli sąsiad iBGP ogłasza `10.60.12.0/24` (`AD 200`), a Ty skonfigurujesz `ip route 10.60.0.0 255.255.0.0 192.0.2.1` (`AD 1`), która ścieżka przekaże pakiet do `10.60.12.45` i dlaczego?',
          a: 'Pakiet przekaże ścieżka iBGP. Administrative Distance (`1` vs `200`) porównuje się WYŁĄCZNIE wtedy, gdy dwa źródła routingu rywalizują o ten sam prefiks wraz z maską (`10.60.12.0/24` vs `10.60.12.0/24`). Ponieważ `/24` jest dłuższym dopasowaniem niż `/16`, obie trasy trafiają do RIB, a LPM w CEF deterministycznie wybiera `10.60.12.0/24`.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij mechanicznie, jak polaryzacja ECMP głodzi łącza w 3-warstwowym kampusie (Access -> Distribution -> Core), mimo że każdy router posiada 4 równokosztowe ścieżki.',
          a: 'Gdy Warstwa 1 rozkłada ruch na 4 łącza deterministycznym haszem po `(src-ip, dst-ip)`, cały ruch trafiający na uplinki 1 i 2 pochodzi wyłącznie z kubełków `{0, 1}`. Jeśli Warstwa 2 Distribution stosuje identyczną funkcję haszującą i ziarno, te same pakiety przeliczają się ponownie do kubełków `{0, 1}` — pozostawiając uplinki 3 i 4 na Warstwie 2 całkowicie bezczynne.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ustawienie `tunnel vrf UNDERLAY-WAN` na interfejsie GRE trwale zapobiega oscylacji `%TUN-5-RECURDOWN`?',
          a: 'Wydzielenie zewnętrznych adresów źródła i celu tunelu do `UNDERLAY-WAN` izoluje tablicę routingu fizycznego transportu od nakładkowego VRF (`global` lub `CORP`), w którym wewnątrz tunelu działa OSPF/BGP. Nawet jeśli nakładka rozgłosi prefiks zewnętrznego `tunnel destination`, wpis ten pozostanie w nakładkowym VRF i nigdy nie nadpisze rekurencyjnego next-hopa warstwy transportowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `ip cef load-sharing algorithm include-ports source destination` nie rozkłada zbiorczego ruchu tuneli site-to-site IPsec ESP lub GRE między dwoma hubami?',
          a: 'Pakiety enkapsulowane w GRE (protokół IP 47) oraz ESP (protokół IP 50) nie zawierają nagłówków portów TCP/UDP warstwy 4 w zewnętrznym pakiecie IP, a każdy pakiet między tą samą parą końcówek tunelu ma identyczne zewnętrzne `(src-ip, dst-ip)`. Zrównoważenie ruchu tunelowego wymaga wielu zewnętrznych adresów IP (multipoint/DMVPN TLOC), entropii klucza GRE lub etykiet entropii L2/MPLS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przetestuj pierwszeństwo LPM vs AD, rekurencyjne trasy statyczne i rozkład hasza ECMP',
        objectives: [
          'Udowodnić wyższość LPM nad Administrative Distance `1` vs `200` i `110` w CEF FIB.',
          'Zaobserwować zmianę kubełków w `show ip cef exact-route` przed i po włączeniu `include-ports source destination`.'
        ],
        steps: [
          'Skonfiguruj trasę statyczną `/16` `ip route 10.99.0.0 255.255.0.0 <next-hop-A>` (`AD 1`) obok rozgłaszanego przez iBGP podzbioru `/24` `10.99.10.0/24` (`AD 200`); potwierdź, że `show ip cef 10.99.10.5` wybiera trasę `/24` z iBGP pomimo wyższego AD.',
          'Uruchom dwa równokosztowe łącza `/31` i sprawdź `show ip cef exact-route` dla dwóch przepływów o identycznych `(src-ip, dst-ip)` i różnych portach TCP (`443` vs `8443`).',
          'Włącz `ip cef load-sharing algorithm include-ports source destination` i potwierdź rozłożenie tych przepływów na oba uplinki.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. rt-urpff-asymmetric-ecmp
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-urpff-asymmetric-ecmp',
    {
      title: 'Strict проти Loose uRPF, пастки асиметричної маршрутизації та діагностика відкидань у ACL/CEF',
      designBrief:
        'Впроваджуйте Unicast Reverse Path Forwarding (`rx` Strict проти `any` Loose, `allow-default`, виключні ACL) без дропу легітимного асиметричного мультихомінгового трафіку, DHCP-запитів чи VRF-потоків — та знаходьте апаратні відкидання uRPF в UADP і QFP.',
      overview:
        'Unicast Reverse Path Forwarding (uRPF, RFC 3704 / BCP 38) використовує CEF FIB безпосередньо в кремнії пересилання, щоб відкидати пакети зі спуфінгом джерела ще до того, як вони навантажать міжмережеві екрани, NAT або сервери. Проте сліпе увімкнення Strict uRPF (`ip verify unicast source reachable-via rx`) на дводімних граничних WAN-вузлах, кампусних транках HSRP або асиметричних стиках з ISP миттєво призводить до прихованого блекауту щоразу, коли зворотний трафік приходить не на той інтерфейс, куди вказує найкращий вихідний шлях CEF. З іншого боку, додавання `allow-default` до Loose uRPF за наявності маршруту `0.0.0.0/0` фактично знешкоджує антиспуфінг (залишаючи лише відкидання явних `Null0`). Старші інженери точно підбирають режим під симетрію топології, коректно додають DHCP/виключні ACL та зчитують лічильники апаратних дропів uRPF в UADP і QFP.',
      keyConcepts: [
        {
          term: 'Strict uRPF (`reachable-via rx`) і вимога топологічної симетрії',
          detail:
            'Strict uRPF перевіряє IP джерела в CEF FIB вхідного VRF і пропускає пакет ЛИШЕ тоді, коли *той самий вхідний інтерфейс* є активним вихідним шляхом до цієї адреси (включно з учасниками ECMP). Ідеально для однодомних портів доступу чи клієнтських стиків (`BCP 38`); згубно при асиметричній маршрутизації на дводімних периметрах.'
        },
        {
          term: 'Loose uRPF (`reachable-via any`) та пастка `allow-default`',
          detail:
            'Loose uRPF перевіряє лише те, чи існує в VRF FIB *будь-який* валідний не-`Null0` маршрут до IP джерела незалежно від вихідного інтерфейсу — це безпечно для асиметричних інтернет-стиків і фільтрації RTBH (`Null0`). КРИТИЧНА ПАСТКА: додавання `allow-default` за наявності `0.0.0.0/0` збігається з БУДЬ-ЯКОЮ нерозподіленою адресою джерела, зводячи Loose uRPF лише до перевірки `Null0`!'
        },
        {
          term: 'Виключні ACL та обробка DHCP (`0.0.0.0`)',
          detail:
            'Додавання стандартного або розширеного ACL (`ip verify unicast ... <acl>`) передає на перевірку ACL лише пакети, які *провалили* uRPF: записи `permit` пропускаються й логуються, а `deny` відкидаються. Хоча DHCP `DISCOVER`/`REQUEST` (`src 0.0.0.0`) зазвичай мають виняток для BOOTP/relay, перевіряйте нюанси платформи на SVI із DHCP Snooping.'
        },
        {
          term: 'Взаємодія з Multi-VRF та асиметричним ECMP',
          detail:
            'uRPF оцінюється виключно за таблицею FIB того VRF, якому належить вхідний інтерфейс. При ECMP (`maximum-paths >= 2`) Strict uRPF пропускає пакети з *будь-якого* активного ECMP-інтерфейсу для префікса джерела, АЛЕ ламається, якщо різна політика BGP Local-Preference або вартість OSPF робить маршрут жорстко одностороннім.'
        },
        {
          term: 'Апаратне виконання й телеметрія відкидань (`show ip interface` / QFP / FED)',
          detail:
            'uRPF працює в апаратному забезпеченні на лінійній швидкості як на Catalyst 9000 UADP, так і на Catalyst 8000 QFP — тобто дропнуті пакети ніколи не потрапляють у `debug ip packet` на CPU! Діагностуйте втрати через `show ip interface <if> | include verify` (`verification drops`) та `show platform hardware qfp active statistics drop` (`IpUrpf`).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: в IOS-XE uRPF повторно використовує ту саму префіксну таблицю CEF ALPM/radix, додаючи пошук за адресою джерела у вхідному конвеєрі. Архітектор чітко розділяє Strict (захист від спуфінгу на межі клієнт/доступ) і Loose (межа ISP, що приймає асиметричні BGP-потоки, але відкидає богони та RTBH `Null0`).',
        'Передумови: переконайтеся, що `ip cef` увімкнено, перевірте симетрію маршрутизації на всіх резервних лінках (`show ip route` + `show ip bgp` + `show ip cef exact-route`), звірте легітимні `Null0` або `0.0.0.0/0` і під час пілотного розгортання спершу підключіть виключний ACL з `permit ip any any log`, перш ніж вмикати жорсткі дропи.',
        'Обмеження платформи: Catalyst 9300/9500 UADP підтримує апаратний IPv4/IPv6 uRPF (`ipv6 verify unicast source reachable-via ...`), проте молодші лінійки Catalyst 9200 мають жорсткіші обмеження TCAM/функціоналу при поєднанні uRPF із ACL на десятках SVI. На тунелях GRE/IPsec uRPF, налаштований на `Tunnel`, перевіряє *внутрішній* розшифрований пакет, а на фізичному WAN — *зовнішній* IP.',
        'Попередження про операційний ризик: увімкнення Strict uRPF (`rx`) на SVI кампусу з HSRP, де вихідний трафік іде через Switch A, а зворотний приходить на Switch B, або на дводімному ISP без симетричних шляхів призводить до миттєвої тихої втрати легітимного трафіку без жодних syslog-повідомлень (видно лише за лічильником `verification drops`).',
        'Детермінований відкат: вилучіть `no ip verify unicast source reachable-via ...` (або замініть `rx` на `any` без `allow-default`) на проблемному інтерфейсі — апаратне пересилання відновлюється миттєво без розриву сесій і перезавантаження протоколів.'
      ],
      cliTitles: [
        'Strict uRPF на однодомному стику проти Loose uRPF + RTBH на дводімному ISP-краї',
        'Діагностика апаратних відкидань uRPF через лічильники інтерфейсу та QFP/FED + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip interface TenGigabitEthernet0/1/0` підтверджує `184920 verification drops`, спричинених `IP verify source reachable-via RX` на асиметричному пірингу з ISP, що точно збігається з лічильником `IpUrpf 184920` у `show platform hardware qfp active statistics drop`. Переведення інтерфейсу на `reachable-via any` миттєво зупиняє помилкові втрати.',
      comparisonTable: {
        title: 'Матриця режимів uRPF та їхньої відповідності топологіям',
        headers: ['Конфігурація uRPF', 'Правило перевірки FIB', 'Поведінка при асиметрії', 'Рекомендована межа застосування'],
        rows: [
          ['`reachable-via rx` (Strict)', 'IP джерела існує і вихід = вхідний інтерфейс', 'Митаєво ДРОПАЄ асиметричний трафік', 'Однодомні порти клієнтів, SVI доступу'],
          ['`reachable-via rx allow-default`', 'Дозволяє вхід, якщо `0.0.0.0/0` іде туди ж', 'Пропускає лише при збігу шляху default', 'Тільки одноканальна філія до одного ISP'],
          ['`reachable-via any` (Loose)', 'IP джерела є в VRF FIB (не `Null0`)', 'ПРОПУСКАЄ асиметричні потоки різних ISP', 'Дводімний DFZ-край + захист RTBH (`Null0`)'],
          ['`reachable-via any allow-default`', 'Збігається з будь-яким маршрутом включно з `0/0`', 'Пропускає майже все (слабкий захист!)', 'Уникати, хіба що лише для відкидання явних `Null0`'],
          ['`rx/any <ACL>`', 'Невдалі пакети перевіряються по `permit` ACL', 'Гнучко пропускає зазначені винятки', 'Аудит із `log` перед стартом або відомі винятки']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після увімкнення `ip verify unicast source reachable-via rx` на двох граничних маршрутизаторах (`EDGE-1`, `EDGE-2`) половина вхідних SaaS-зʼєднань тихо зависає, попри те що ICMP-пінги з `EDGE-1` проходять на 100%',
          causes: [
            'Вихідний трафік надає перевагу `EDGE-1` (вищий BGP Local-Preference), а провайдери повертають відповідь через `EDGE-2` (коротший `AS-Path`) — провалюючи перевірку Strict `rx` на `EDGE-2`.',
            'ICMP-пінги, запущені з `EDGE-1`, виходять із `EDGE-1` і часто повертаються безпосередньо на пірингову підмережу `EDGE-1`, приховуючи транзитну асиметрію.'
          ],
          resolution: [
            'Перевірте `show ip interface <wan-if> | include verify` на `EDGE-2` на швидке зростання `verification drops` та лічильника `IpUrpf` у QFP.',
            'Перемкніть зовнішні інтерфейси до ISP з `reachable-via rx` на `reachable-via any` (без `allow-default` при наявності маршрутів провайдера) або приберіть Strict uRPF із несиметричних WAN-каналів.'
          ]
        },
        {
          symptom:
            'Loose uRPF (`reachable-via any allow-default`) не блокує підроблені пакети з джерелами RFC 1918 чи нерозподіленими IP із недовіреного партнерського каналу',
          causes: [
            'У VRF присутній маршрут за замовчуванням `0.0.0.0/0` і було додано `allow-default`, через що кожен не-`Null0` IP-адрес джерела збігається з `0.0.0.0/0` і проходить uRPF.',
            'Відсутній явний маршрут відкидання `Null0` або вхідний ACL проти богонів / RFC 1918.'
          ],
          resolution: [
            'Приберіть `allow-default`, якщо партнер/ISP передає конкретні префікси, або додайте явні чорні діри `Null0` (`ip route 10.0.0.0 255.0.0.0 Null0`) у парі зі строгим вхідним `ip access-group`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому додавання `allow-default` до Loose uRPF (`ip verify unicast source reachable-via any allow-default`) фактично вимикає захист від спуфінгу богонів, коли в таблиці є маршрут за замовчуванням?',
          a: 'Loose uRPF перевіряє лише наявність *будь-якого* маршруту до IP джерела. Коли увімкнено `allow-default` і в FIB присутній `0.0.0.0/0`, будь-яка підроблена адреса, що не влучає у вужчу чорну діру `Null0`, збігається з `0.0.0.0/0` та проходить перевірку — залишаючи Loose uRPF корисним лише для явних RTBH-записів `Null0`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Strict uRPF поводиться на дводімному комутаторі Catalyst 9300 з OSPF ECMP у порівнянні з активною/резервною парою HSRP у кампусі?',
          a: 'За наявності OSPF ECMP (`maximum-paths 2`) CEF вносить обидва фізичні аплінки до списку шляхів FIB для префікса джерела, тому Strict uRPF приймає пакети з обох інтерфейсів ECMP. Натомість у парі HSRP активний комутатор тримає вихідний шлях, тоді як зворотний трафік на резервний комутатор дивиться через міжкомутаторний лінк замість вхідного аплінку — ламаючи Strict uRPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `debug ip packet detail` не показує жодного рядка, поки Strict uRPF тихо дропає клієнтські пакети, де довести факт втрат за 15 секунд?',
          a: 'Апаратний CEF відкидає невдалі перевірки uRPF безпосередньо в конвеєрі UADP або QFP ще до перенаправлення пакетів на CPU `IOSd`. Доказ миттєво видно через `show ip interface <if> | include verify` (`verification drops`) та `show platform hardware qfp active statistics drop` (`IpUrpf`) на Cat8K або `show platform hardware fed switch active fwd-asic drops` на Cat9K.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно впровадити Strict uRPF на 40 філіальних WAN-інтерфейсах без ризику несподіваного збою через приховану асиметрію?',
          a: 'Спершу підключіть виключний ACL із повним дозволом і логуванням (`ip verify unicast source reachable-via rx ACL_URPF_LOG_ONLY` зі стрічкою `permit ip any any log`). Кожен пакет, що провалить RPF, пройде через `permit` у ACL замість дропу й зафіксує у syslog точні проблемні IP-джерела, даючи змогу вирівняти симетрію до ввімкнення блокування.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення асиметричного дропу Strict uRPF, Loose RTBH і аудит виключного ACL',
        objectives: [
          'Побачити в апаратних лічильниках, як Strict `rx` uRPF дропає асиметричний зворотний трафік.',
          'Підтвердити, що Loose `any` uRPF пропускає асиметрію, але блокує явне джерело `Null0` RTBH.'
        ],
        steps: [
          'Побудуйте трикутну топологію (`R1` підключений до `R2` і `R3`), де `R1` на вихід обирає `R2` (`OSPF cost 10`), а `R3` шле трафік до `R1` напряму (`cost 50` на `R1->R3`).',
          'Застосуйте `ip verify unicast source reachable-via rx` на `R1` у бік `R3`; запустіть тестовий трафік із `R3` і спостерігайте зростання `verification drops` у `show ip interface`.',
          'Змініть режим на `reachable-via any`, переконайтеся у відновленні трафіку, а потім додайте `ip route <spoofed-src> 255.255.255.255 Null0` на `R1` і перевірте, що Loose uRPF блокує пакети від джерела `Null0`.'
        ]
      }
    },
    {
      title: 'Strict vs Loose uRPF, pułapki routingu asymetrycznego oraz diagnostyka odrzuceń ACL/CEF',
      designBrief:
        'Wdrażaj Unicast Reverse Path Forwarding (`rx` Strict vs `any` Loose, `allow-default`, listy wyjątków ACL) bez wycinania prawidłowego asymetrycznego ruchu multi-homed, zapytań DHCP czy VRF — oraz lokalizuj sprzętowe odrzucenia uRPF w UADP i QFP.',
      overview:
        'Unicast Reverse Path Forwarding (uRPF, RFC 3704 / BCP 38) wykorzystuje bezpośrednio CEF FIB w układach przekazywania do odrzucania pakietów ze sfałszowanym adresem źródłowym, zanim obciążą zapory, NAT lub serwery. Jednak bezrefleksyjne włączenie Strict uRPF (`ip verify unicast source reachable-via rx`) na wielołączowych brzegach WAN, kampusowych trunkach HSRP lub asymetrycznych stykach z ISP wywołuje natychmiastową cichą przerwę zawsze wtedy, gdy ruch powrotny trafia przez interfejs inny niż wybrana ścieżka wyjściowa CEF. Z kolei dodanie `allow-default` do trybu Loose uRPF przy istnieniu trasy `0.0.0.0/0` praktycznie znosi ochronę antyspoofingową poza jawnymi czarnymi dziurami `Null0`. Starsi inżynierowie precyzyjnie dobierają tryb do symetrii topologii, poprawnie konfigurują wyjątki DHCP/ACL oraz odczytują sprzętowe liczniki odrzuceń uRPF w UADP i QFP.',
      keyConcepts: [
        {
          term: 'Strict uRPF (`reachable-via rx`) i wymóg symetrii topologicznej',
          detail:
            'Strict uRPF sprawdza adres źródłowy w CEF FIB wejściowego VRF i przepuszcza pakiet WYŁĄCZNIE wtedy, gdy *ten sam interfejs wejściowy* jest aktywną ścieżką wyjściową do tego źródła (wliczając ścieżki ECMP). Idealny dla jednołączowych portów dostępowych lub styków klienckich (`BCP 38`); zabójczy na wielołączowym brzegu przy asymetrii routingu.'
        },
        {
          term: 'Loose uRPF (`reachable-via any`) oraz pułapka `allow-default`',
          detail:
            'Loose uRPF wymaga jedynie, aby w VRF FIB istniała *dowolna* poprawna trasa niebędąca `Null0` do adresu źródłowego niezależnie od interfejsu wyjściowego — jest więc bezpieczny dla brzegów multi-homed i filtrowania RTBH (`Null0`). KRYTYCZNA PUŁAPKA: dopisanie `allow-default` przy obecności `0.0.0.0/0` dopasowuje KAŻDY nieprzydzielony adres źródłowy, sprowadzając Loose uRPF wyłącznie do kontroli `Null0`!'
        },
        {
          term: 'Listy wyjątków ACL oraz obsługa DHCP (`0.0.0.0`)',
          detail:
            'Dodanie standardowej lub rozszerzonej listy ACL (`ip verify unicast ... <acl>`) kieruje na ocenę ACL pakiety, które *nie przeszły* testu RPF: wpisy `permit` są przepuszczane i logowane, a `deny` odrzucane. Choć DHCP `DISCOVER`/`REQUEST` (`src 0.0.0.0`) omija uRPF dla BOOTP/relay, należy weryfikować zastrzeżenia platformowe na SVI z DHCP Snooping.'
        },
        {
          term: 'Współpraca z Multi-VRF i asymetrycznym ECMP',
          detail:
            'uRPF sprawdza wyłącznie FIB tego VRF, do którego przypisany jest interfejs wejściowy. Przy ECMP (`maximum-paths >= 2`) Strict uRPF przepuści pakiety przychodzące na *którykolwiek* z aktywnych interfejsów ECMP dla danego prefiksu, CHYBA ŻE różne polityki BGP Local-Preference lub koszty OSPF wymuszają ściśle jednostronny przepływ.'
        },
        {
          term: 'Egzekwowanie sprzętowe i telemetria odrzuceń (`show ip interface` / QFP / FED)',
          detail:
            'uRPF działa sprzętowo z pełną prędkością łącza zarówno na Catalyst 9000 UADP, jak i Catalyst 8000 QFP — dlatego odrzucone pakiety nigdy nie trafiają do `debug ip packet` na CPU! Odrzucenia potwierdzisz przez `show ip interface <if> | include verify` (`verification drops`) oraz `show platform hardware qfp active statistics drop` (`IpUrpf`).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w IOS-XE uRPF korzysta z tej samej tablicy CEF ALPM/radix utrzymywanej dla adresów docelowych, dokładając wsteczne wyszukiwanie źródłowego IP w potoku wejściowym. Architekci wyraźnie rozgraniczają tryb Strict (antyspoofing dla krawędzi dostępowej/klienckiej) od Loose (brzeg ISP akceptujący asymetryczne ścieżki BGP przy jednoczesnym wycinaniu bogonów i źródeł RTBH `Null0`).',
        'Warunki wstępne: potwierdź aktywność `ip cef`, zweryfikuj symetrię tras na wszystkich łączach nadmiarowych (`show ip route` + `show ip bgp` + `show ip cef exact-route`), zmapuj uprawnione trasy `Null0` lub domyślne i podczas pilotażu podepnij listę wyjątków z `permit ip any any log`, zanim wymusisz twarde odrzucenia.',
        'Ograniczenia platformy: Catalyst 9300/9500 UADP obsługują sprzętowy uRPF dla IPv4/IPv6 (`ipv6 verify unicast source reachable-via ...`), choć tańsze modele Catalyst 9200 mają mniejsze zasoby TCAM przy łączeniu uRPF z ACL na kilkudziesięciu SVI. Na tunelach GRE/IPsec uRPF sprawdza *wewnętrzny* odszyfrowany pakiet tylko po konfiguracji na interfejsie `Tunnel`, a *zewnętrzny* IP na fizycznym WAN.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie Strict uRPF (`rx`) na kampusowym SVI z HSRP, gdzie ruch wychodzi przez Switch A, a powraca przez Switch B, albo na łączach dwóch ISP bez pełnej symetrii tras wywołuje natychmiastową cichą czarną dziurę bez wpisów syslog (widoczną tylko w `verification drops`).',
        'Deterministyczny rollback: usuń `no ip verify unicast source reachable-via ...` (lub przełącz `rx` -> `any` bez `allow-default`) na dotkniętym interfejsie wejściowym; przekazywanie sprzętowe wraca natychmiast bez resetu sesji czy protokołów.'
      ],
      cliTitles: [
        'Strict uRPF na styku klienckim vs Loose uRPF + RTBH na asymetrycznym brzegu dwóch ISP',
        'Diagnostyka sprzętowych odrzuceń uRPF w licznikach interfejsu oraz QFP/FED + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip interface TenGigabitEthernet0/1/0` wykazuje `184920 verification drops` wywołane przez `IP verify source reachable-via RX` na asymetrycznym peerze ISP, co pokrywa się z licznikiem `IpUrpf 184920` w `show platform hardware qfp active statistics drop`. Zmiana trybu na `reachable-via any` natychmiast zatrzymuje fałszywe odrzucenia.',
      comparisonTable: {
        title: 'Macierz trybów uRPF i dopasowania do topologii',
        headers: ['Konfiguracja uRPF', 'Reguła walidacji FIB', 'Zachowanie przy asymetrii', 'Zalecana granica wdrożenia'],
        rows: [
          ['`reachable-via rx` (Strict)', 'Źródło istnieje i wyjście = interfejs wejściowy', 'Natychmiast ODRZUCA ruch asymetryczny', 'Jednołączowe porty klienckie, SVI dostępu'],
          ['`reachable-via rx allow-default`', 'Przepuszcza, jeśli `0.0.0.0/0` idzie tym samym łączem', 'Przepuszcza tylko przy zgodnej trasie domyślnej', 'Wyłącznie oddziały z jednym łączem ISP'],
          ['`reachable-via any` (Loose)', 'Źródło istnieje w VRF FIB (nie `Null0`)', 'PRZEPUSZCZA ścieżki asymetryczne wielu ISP', 'Dwudomny brzeg DFZ + łagodzenie RTBH (`Null0`)'],
          ['`reachable-via any allow-default`', 'Pasuje do każdej trasy wraz z `0.0.0.0/0`', 'Przepuszcza niemal wszystko (słaba ochrona!)', 'Unikać, chyba że celem są wyłącznie jawne `Null0`'],
          ['`rx/any <ACL>`', 'Odrzucone pakiety sprawdzane w ACL `permit`', 'Przepuszcza jawne wyjątki z listy', 'Audyt z `log` lub znane asymetryczne peery']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po utwardzeniu obu routerów brzegowych (`EDGE-1`, `EDGE-2`) komendą `ip verify unicast source reachable-via rx` połowa połączeń przychodzących z SaaS milcząco zamiera, mimo że pingi z `EDGE-1` działają w 100%',
          causes: [
            'Ruch wychodzący wybiera `EDGE-1` (wyższy BGP Local-Preference), podczas gdy operatorzy zwracają pakiety przez `EDGE-2` (krótszy `AS-Path`) — oblewając test Strict `rx` uRPF na `EDGE-2`.',
            'Pingi z `EDGE-1` wychodzą przez `EDGE-1` i wracają wprost na jego podsieć peeringową, maskując asymetrię ruchu tranzytowego.'
          ],
          resolution: [
            'Sprawdź `show ip interface <wan-if> | include verify` na `EDGE-2`, potwierdzając rosnące `verification drops` oraz licznik `IpUrpf` w QFP.',
            'Przełącz zewnętrzne interfejsy ISP z `reachable-via rx` na `reachable-via any` (bez `allow-default`, gdy otrzymujesz prefiksy od ISP) lub usuń Strict uRPF z asymetrycznych łączy WAN.'
          ]
        },
        {
          symptom:
            'Loose uRPF (`reachable-via any allow-default`) nie zatrzymuje sfałszowanego ruchu ze źródeł RFC 1918 lub nieprzydzielonych adresów na niezaufanym łączu partnerskim',
          causes: [
            'W VRF obecna jest trasa domyślna `0.0.0.0/0` i dodano `allow-default`, przez co każdy nie-`Null0` adres źródłowy dopasowuje trasę domyślną i przechodzi test.',
            'Brak jawnej trasy odrzucającej `Null0` lub wejściowego ACL przeciw bogonom / RFC 1918.'
          ],
          resolution: [
            'Usuń `allow-default`, jeśli partner/ISP ogłasza konkretne prefiksy, albo skonfiguruj jawne czarne dziury `Null0` (`ip route 10.0.0.0 255.0.0.0 Null0`) wraz ze ścisłym wejściowym `ip access-group`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dodanie `allow-default` do Loose uRPF (`ip verify unicast source reachable-via any allow-default`) faktycznie wyłącza ochronę przed spoofingiem bogonów, gdy istnieje trasa domyślna?',
          a: 'Loose uRPF sprawdza wyłącznie, czy w tablicy istnieje *jakakolwiek* trasa dla źródłowego IP. Gdy aktywne jest `allow-default`, a w FIB widnieje `0.0.0.0/0`, każdy sfałszowany adres nietrafiający w węższą czarną dziurę `Null0` dopasowuje się do `0.0.0.0/0` i przechodzi — pozostawiając Loose uRPF użytecznym tylko dla jawnych wpisów RTBH `Null0`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zachowuje się Strict uRPF na dwu-uplinkowym Catalyst 9300 z OSPF ECMP w porównaniu do aktywnej/zapasowej pary HSRP w kampusie?',
          a: 'Przy OSPF ECMP (`maximum-paths 2`) CEF umieszcza oba fizyczne uplinki na liście ścieżek FIB dla prefiksu źródłowego, więc Strict uRPF akceptuje pakiety z każdego z interfejsów ECMP. W parze HSRP natomiast aktywny przełącznik obsługuje ścieżkę wyjściową, a ruch powrotny trafiający na przełącznik zapasowy wskazuje na łącze międzyprzełącznikowe zamiast na uplink wejściowy — zrywając Strict uRPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `debug ip packet detail` nie wyświetla ani jednego wpisu podczas cichego wycinania pakietów przez Strict uRPF, gdzie udowodnisz odrzucenia w 15 sekund?',
          a: 'Sprzętowy CEF odrzuca błędne pakiety uRPF bezpośrednio w potoku UADP lub QFP, zanim trafią do CPU `IOSd`. Dowód uzyskasz natychmiast poprzez `show ip interface <if> | include verify` (`verification drops`) oraz `show platform hardware qfp active statistics drop` (`IpUrpf`) na Cat8K lub `show platform hardware fed switch active fwd-asic drops` na Cat9K.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie wdrożyć Strict uRPF na 40 oddziałowych interfejsach WAN bez ryzyka nieoczekiwanej awarii przy ukrytej asymetrii ruchu?',
          a: 'Najpierw podepnij listę wyjątków ACL z pełnym zezwoleniem i logowaniem (`ip verify unicast source reachable-via rx ACL_URPF_LOG_ONLY` z wpisem `permit ip any any log`). Każdy przepływ oblewający RPF trafi w `permit` zamiast zostać odrzucony i zapisze w syslogu dokładne adresy źródłowe wymagające wyrównania przed wymuszeniem blokady.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie asymetrycznego odrzucenia Strict uRPF, Loose RTBH i audyt wyjątków ACL',
        objectives: [
          'Zaobserwować w licznikach sprzętowych odrzucanie asymetrycznego ruchu powrotnego przez Strict `rx` uRPF.',
          'Potwierdzić przepuszczanie ścieżek asymetrycznych przez Loose `any` przy jednoczesnym blokowaniu źródła `Null0` RTBH.'
        ],
        steps: [
          'Zbuduj topologię trójkąta (`R1` połączony z `R2` i `R3`), gdzie `R1` wybiera na wyjście `R2` (`OSPF cost 10`), a `R3` kieruje ruch do `R1` bezpośrednio (`cost 50` na `R1->R3`).',
          'Włącz `ip verify unicast source reachable-via rx` na `R1` w stronę `R3`; wyślij ruch z `R3` i obserwuj przyrost `verification drops` w `show ip interface`.',
          'Przełącz tryb na `reachable-via any`, potwierdź powrót komunikacji, a następnie dodaj `ip route <spoofed-src> 255.255.255.255 Null0` na `R1` i zweryfikuj blokowanie pakietów ze źródła `Null0`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. rt-mtu-mss-pmtud-tunnels
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mtu-mss-pmtud-tunnels',
    {
      title: 'IPv4/IPv6 MTU, TCP MSS Clamping, біт DF, чорні діри PMTUD і фрагментація GRE/IPsec',
      designBrief:
        'Усуньте тихі зависання TLS/SMB/API через GRE, IPsec і MPLS/VXLAN за допомогою точного бюджету L2/L3 MTU, `ip tcp adjust-mss` / `ipv6 tcp adjust-mss`, збереження ICMP Type 3 Code 4 / ICMPv6 Type 2 PTB і контролю фрагментації DF.',
      overview:
        'Небагато мережевих збоїв збивають команди з пантелику швидше, ніж ситуація «пінг проходить, TCP підключається, але HTTPS/API/SAML намертво зависає». Кожен рівень інкапсуляції — GRE (`24B`), IPsec ESP AES-GCM (`50–62B` + опційний `8B` NAT-T), VXLAN (`50B`) чи операторський QinQ (`4B`) — відкушує місце від 1500-байтового корисного навантаження Ethernet. Коли хости встановлюють в IPv4 прапорець Donʼt Fragment (`DF=1`) або працюють по IPv6 (де `RFC 8200` категорично забороняє транзитним маршрутизаторам фрагментувати пакети), завеликі кадри покладаються на Path MTU Discovery (PMTUD) — повернення ICMP Type 3 Code 4 (*Fragmentation Needed*) чи ICMPv6 Type 2 (*Packet Too Big*). Будь-який фаєрвол або полісер CoPP, що ріже ці повідомлення ICMP, створює тиху чорну діру PMTUD. Точна математика накладних витрат тунелів, двонапрямний `ip tcp adjust-mss` та грамотна політика фрагментації виключають зависання площини даних.',
      keyConcepts: [
        {
          term: 'Арифметика L2 MTU проти L3 `ip mtu` і TCP MSS',
          detail:
            'Фізичний Ethernet MTU (`1500B`, або jumbo `9198B`/`9216B`) задає межу L3-пакета перед апаратним дропом на L2; `ip mtu` обмежує IP-пакет перед фрагментацією IPv4 на L3; TCP `MSS` (Maximum Segment Size = `IP MTU - 20B IP - 20B TCP = 1460B` для IPv4, або `- 40B IPv6 - 20B TCP = 1440B`) обрізає корисне навантаження ще під час обміну `SYN`/`SYN-ACK`.'
        },
        {
          term: 'Накладні витрати GRE + IPsec та безпечний еталон `1400/1360`',
          detail:
            'Стандартний GRE додає `24B` (20B зовнішній IP + 4B GRE); тунельний режим IPsec ESP з AES-256-GCM + UDP NAT-T додає `~54–66B` (до `~73B` із заповненням AES-CBC-SHA256). На каналі ISP із MTU `1500B` конфігурація `ip mtu 1400` і `ip tcp adjust-mss 1360` на інтерфейсі `Tunnel` залишає безпечний запас під опції/мітки часу TCP без зовнішньої фрагментації.'
        },
        {
          term: 'IPv4 PMTUD (`DF=1`) проти обовʼязкової фрагментації на джерелі в IPv6 (`RFC 8200`)',
          detail:
            'В IPv4 пакети з `DF=0` фрагментуються проміжними маршрутизаторами (навантажуючи CPU/QFP), а з `DF=1` викликають ICMP Type 3 Code 4 (*Frag Needed, Next-Hop MTU*). В IPv6 (`RFC 8200`) проміжні маршрутизатори НІКОЛИ не фрагментують пакети — кожен пакет понад `ipv6 mtu` відкидається і вимагає доставки ICMPv6 Type 2 (*Packet Too Big*) відправнику.'
        },
        {
          term: 'Чому `ip tcp adjust-mss` захищає лише TCP (а не UDP/QUIC/IKE/DTLS)',
          detail:
            '`ip tcp adjust-mss 1360` перезаписує опцію MSS у пакетах `SYN` і `SYN-ACK` в обох напрямках на інтерфейсі — стабілізуючи HTTPS, SSH, SMB і SQL навіть при заблокованому ICMP PMTUD. Натомість протоколи UDP (QUIC/HTTP3, великі відповіді DNSSEC, Kerberos UDP, WireGuard/DTLS) не мають узгодження SYN MSS і ДАЛІ тихо падають, якщо ICMP PTB заблокований!'
        },
        {
          term: 'Компроміси `tunnel path-mtu-discovery` проти `crypto ipsec df-bit clear`',
          detail:
            '`tunnel path-mtu-discovery` дає тунелю GRE/IPsec динамічно відстежувати зменшення зовнішнього MTU та відбивати ICMP PTB внутрішнім відправникам. `crypto ipsec df-bit clear` примусово очищує `DF=1` перед шифруванням як тимчасовий костиль, коли ISP ріже PMTUD ICMP — змушуючи QFP/CPU маршрутизатора фрагментувати трафік ціною помітного падіння продуктивності.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: старші архітектори перевіряють усі три рівні одночасно — фізичний L2 транспорт (`mtu`), віртуальний тунельний `ip mtu` / `ipv6 mtu` і TCP clamping (`adjust-mss`). Вони також пояснюють, чому звичайний `ping` (64 байти) проходить на 100%, а TLS зависає одразу після `ClientHello`: `ServerHello` із ланцюжком сертифікатів X.509 перевищує `~1420B` з `DF=1` і мовчки зникає на вході в тунель.',
        'Передумови: виміряйте реальний наскрізний MTU фізичного каналу через `ping <peer> size 1500 df-bit` в IOS-XE (повна IPv4-датаграма 1500 байтів), перевірте CoPP та периметрові ACL на наявність явного дозволу ICMP Type 3 Code 4 й ICMPv6 Type 2 в обидва боки й узгодьте jumbo MTU (`system mtu 9198` на Cat9K) на всіх кампусних/ЦОД транках.',
        'Обмеження платформи: комутатори Catalyst 9300/9500 НЕ мають апаратного шифрування IPsec (окрім спеціалізованих моделей на кшталт `C9300X` з UADP 2.0sec залежно від релізу), тоді як Catalyst 8300/8500 QFP виконує шифрування IPsec і попередню фрагментацію на лінійній швидкості. Також зміна `system mtu` на деяких платформах Cat9200/9300 потребує перезавантаження.',
        'Попередження про операційний ризик: надмірне глобальне заниження `ip tcp adjust-mss` на високошвидкісних інтерфейсах ЦОД знижує корисне завантаження пакетів і подвоює навантаження PPS на міжмережеві екрани, а блокування ICMPv6 Type 2 на периметровому фаєрволі тихо ламає ВСІ зʼєднання IPv6 UDP/QUIC і великі TLS-транзакції в мережі.',
        'Детермінований відкат: тримайте задокументованими вихідні рядки `mtu`, `ip mtu` і `adjust-mss`; зніміть `no ip tcp adjust-mss` або поверніть `ip mtu 1500` у разі несподіваних змін інкапсуляції, і приберіть тимчасовий `crypto ipsec df-bit clear` одразу після виправлення фільтрації ICMP Type 3 Code 4 / Type 2.'
      ],
      cliTitles: [
        'Захищений MTU тунелю GRE/IPsec, двостековий TCP MSS Clamping і ACL для PMTUD',
        'Зондування MTU з DF-бітом, діагностика тунелю та змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: прохід по андерлею успішно пропускає `size 1500 df-bit` (`1500B`), тоді як усередині `Tunnel100` (`ip mtu 1400`, `ip tcp adjust-mss 1360`) IPv4-датаграма розміром `1401` байт повертає `M` (`ICMP Fragmentation Needed`), підтверджуючи, що сигнал PMTUD доходить до відправника без утворення тихої чорної діри.',
      comparisonTable: {
        title: 'Таблиця накладних витрат інкапсуляції та безпечного IP MTU / TCP MSS',
        headers: ['Тип транспорту / оверлею', 'Накладні витрати заголовків', 'Макс. IP MTU (1500B L2)', 'Безпечний `adjust-mss` (IPv4)', 'Ключове правило фрагментації'],
        rows: [
          ['Звичайний Ethernet (без тегу)', '0B додатково', '1500B', '1460B (стандарт)', 'Базовий кадр Ethernet RFC 894'],
          ['GRE (стандартний IPv4)', '+24B (20 IP + 4 GRE)', '1476B', '1436B', 'Вмикайте `tunnel path-mtu-discovery`'],
          ['Тунель IPsec (AES-GCM-256)', '+54B до +62B (з NAT-T)', '~1420B', '1380B', 'Дозвольте ICMP Type 3 Code 4 в обидва боки'],
          ['GRE поверх IPsec (з NAT-T)', '+78B до +90B', '1400B', '1360B', 'Еталон для філіальних WAN (`1400/1360`)'],
          ['VXLAN (оверлей кампус/ЦОД)', '+50B (зовнішній Eth+IP+UDP+VXLAN)', '1500B (вимагає >=1550B андерлей)', 'Н/Д (підніміть андерлей >=1600B/9198B)', 'Ніколи не фрагментуйте VXLAN; підніміть фізичний MTU']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після міграції філії на GRE+IPsec банери SSH і короткі запити `curl` працюють, але вхід через HTTPS (SAML/Entra ID) та відкриття SMB-файлів намертво зависають',
          causes: [
            'Тристороннє рукостискання TCP проходить (`SYN`/`SYN-ACK` мають 60 байтів), однак відповідь TLS `ServerHello` із сертифікатами (`1460B` MSS із `DF=1`) перевищує межу тунелю `1400B`.',
            'Проміжний фаєрвол відкидає відповіді ICMP Type 3 Code 4 (*Fragmentation Needed*), зриваючи Path MTU Discovery.'
          ],
          resolution: [
            'Перевірте шлях крізь тунель командами `ping <remote-lan> size 1400 df-bit` проти `size 1401 df-bit` в IOS-XE, щоб визначити точну межу L3 у байтах.',
            'Налаштуйте `ip mtu 1400` та `ip tcp adjust-mss 1360` на `Tunnel` (або вхідному LAN-інтерфейсі) і явно дозвольте `packet-too-big` у периметрових ACL.'
          ]
        },
        {
          symptom:
            'IPv4 HTTPS працює стабільно з `ip tcp adjust-mss 1360`, однак IPv6 HTTP/3 (QUIC по UDP/443) і Kerberos-UDP падають через тунель WAN із MTU 1420 байтів',
          causes: [
            '`ipv6 tcp adjust-mss` впливає лише на TCP `SYN` — трафік UDP/QUIC не має опції MSS і дотримується заборони фрагментації в транзиті за `RFC 8200`.',
            'Периметровий фаєрвол блокує вхідні повідомлення ICMPv6 Type 2 (*Packet Too Big*), не даючи клієнту чи серверу зменшити розмір дейтаграм QUIC.'
          ],
          resolution: [
            'Дозвольте ICMPv6 Type 2 (`packet-too-big`) в обох напрямках на всіх фаєрволах і WAN ACL (`permit icmp any any packet-too-big`).',
            'Перевірте `ipv6 mtu 1380` на тунелі та підтвердьте, що QUIC PMTUD (`DPLPMTUD`) коректно зменшує UDP-пакети.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому команда `ping 10.250.100.2 size 1401 df-bit` в IOS-XE перевіряє 1401-байтовий IP-пакет і який односимвольний вивід доводить роботу PMTUD замість чорної діри?',
          a: 'Параметр `ping size` у Cisco IOS-XE задає повний розмір IPv4-датаграми рівня 3 (включно з 20 байтами заголовка IP і 8 байтами заголовка ICMP), тому `size 1401 df-bit` перевищує 1400-байтовий MTU тунелю на 1 байт. Коли вхід у тунель чи проміжний маршрутизатор повертає ICMP Type 3 Code 4 (*Fragmentation Needed*), IOS-XE друкує `M` замість `.` (тайм-аут), доводячи доставку зворотного сигналу PMTUD.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте `ping size` у Cisco IOS-XE з `ping -s` у Linux: яке точне число потрібно ввести на обох платформах, щоб сформувати рівно 1400-байтовий пакет рівня 3 IPv4?',
          a: 'У Cisco IOS-XE параметр `size` визначає повну L3 IPv4-датаграму (`ping 10.1.1.1 size 1400 df-bit` відправляє в мережу рівно `1400` байтів L3). У Linux (`iputils`) прапорець `-s` задає лише корисне навантаження ICMP, тому слід відняти 28 байтів (`ping -M do -s 1372 10.1.1.1`), щоб отримати ідентичний 1400-байтовий L3-пакет.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому налаштування `ip tcp adjust-mss 1360` не захищає трафік QUIC (HTTP/3) на базі UDP або фрагментацію IPsec IKEv2 через тунель GRE зі зменшеним MTU?',
          a: '`ip tcp adjust-mss` перевіряє та змінює виключно опцію `MSS` усередині TCP-пакетів `SYN`/`SYN-ACK`. Протоколи поверх UDP не мають рукостискання TCP чи опції MSS — вони повністю покладаються на Path MTU Discovery (`ICMP Type 3 Code 4` / `ICMPv6 Type 2`) або прикладний DPLPMTUD (`RFC 8899`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому за RFC 8200 пропуск ICMPv6 Type 2 (`Packet Too Big`) є категорично обовʼязковим порівняно зі старими мережами IPv4, які виживали за рахунок обхідних маневрів на кшталт `df-bit clear`?',
          a: 'RFC 8200 прямо забороняє проміжним маршрутизаторам IPv6 фрагментувати пакети в дорозі — фрагментацію може виконувати виключно вузол-джерело. Якщо фаєрвол відкидає повідомлення ICMPv6 Type 2, маршрутизатор не має жодного резервного механізму фрагментації (аналога `df-bit clear`), що гарантує незворотну чорну діру для великих UDP і не-clamped пакетів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка MTU тунелю, TCP MSS Clamping та усунення чорних дір PMTUD',
        objectives: [
          'Визначити точну межу L3-датаграми на тунелі IOS-XE GRE за допомогою `ping size <N> df-bit`.',
          'Підтвердити двонапрямний перезапис TCP MSS (`1460 -> 1360`) та коректну передачу ICMP PTB.'
        ],
        steps: [
          'Побудуйте GRE-тунель (`Tunnel10`) поверх фізичного лінку `1500` байтів, задайте `ip mtu 1400` і `tunnel path-mtu-discovery`, а потім виконайте `ping <remote> size 1401 df-bit`, щоб зафіксувати повернення `M`.',
          'Додайте `ip tcp adjust-mss 1360` на `Tunnel10` і перевірте захопленням трафіку (`monitor capture` або Wireshark), що опція MSS у `SYN` і `SYN-ACK` переписується до `1360`.',
          'Змоделюйте блокування ICMP `packet-too-big` через ACL і переконайтеся, що TCP продовжує працювати з MSS `1360`, тоді як великі `df-bit`-пінги зависають (`.` замість `M`).'
        ]
      }
    },
    {
      title: 'MTU w IPv4/IPv6, TCP MSS Clamping, bit DF, czarne dziury PMTUD i fragmentacja GRE/IPsec',
      designBrief:
        'Eliminuj ciche zawieszanie sesji TLS/SMB/API przez tunele GRE, IPsec i MPLS/VXLAN dzięki precyzyjnemu budżetowaniu MTU L2/L3, `ip tcp adjust-mss` / `ipv6 tcp adjust-mss`, zachowaniu ICMP Type 3 Code 4 / ICMPv6 Type 2 PTB i kontroli fragmentacji DF.',
      overview:
        'Niewiele awarii sieciowych równie skutecznie myli zespoły jak objaw „ping przechodzi, TCP nawiązuje sesję, ale HTTPS/API/SAML zamiera bez końca”. Każda warstwa enkapsulacji — GRE (`24B`), IPsec ESP AES-GCM (`50–62B` + opcjonalnie `8B` NAT-T), VXLAN (`50B`) czy operatorski QinQ (`4B`) — odbiera miejsce z 1500-bajtowego limitu ramki Ethernet. Gdy hosty ustawiają bit Donʼt Fragment (`DF=1`) w IPv4 albo korzystają z IPv6 (gdzie `RFC 8200` bezwzględnie zabrania routerom pośrednim fragmentacji), zbyt duże pakiety polegają na Path MTU Discovery (PMTUD) i powrocie komunikatów ICMP Type 3 Code 4 (*Fragmentation Needed*) lub ICMPv6 Type 2 (*Packet Too Big*). Każdy firewall lub policer CoPP blokujący te komunikaty ICMP tworzy cichą czarną dziurę PMTUD. Dokładna arytmetyka narzutów tunelowych, kierunkowy `ip tcp adjust-mss` oraz świadoma polityka fragmentacji eliminują zatory w płaszczyźnie danych.',
      keyConcepts: [
        {
          term: 'Arytmetyka L2 MTU vs L3 `ip mtu` i TCP MSS',
          detail:
            'Fizyczne MTU Ethernetu (`1500B` lub jumbo `9198B`/`9216B`) określa maksimum pakietu L3 przed odrzuceniem w L2; `ip mtu` limituje rozmiar pakietu IP przed fragmentacją IPv4 w L3; TCP `MSS` (Maximum Segment Size = `IP MTU - 20B IP - 20B TCP = 1460B` dla IPv4, albo `- 40B IPv6 - 20B TCP = 1440B`) ogranicza ładunek już w fazie uzgadniania `SYN`/`SYN-ACK`.'
        },
        {
          term: 'Narzut GRE + IPsec oraz bezpieczny standard `1400/1360`',
          detail:
            'Zwykły GRE dokłada `24B` (20B zewnętrzny IP + 4B GRE); tryb tunelowy IPsec ESP z AES-256-GCM + UDP NAT-T dokłada `~54–66B` (do `~73B` z dopełnieniem AES-CBC-SHA256). Na łączu ISP o MTU `1500B` konfiguracja `ip mtu 1400` i `ip tcp adjust-mss 1360` na interfejsie `Tunnel` zachowuje bezpieczny zapas na opcje i znaczniki czasu TCP bez fragmentacji zewnętrznej.'
        },
        {
          term: 'IPv4 PMTUD (`DF=1`) vs obowiązkowa fragmentacja u źródła w IPv6 (`RFC 8200`)',
          detail:
            'W IPv4 pakiety z `DF=0` są fragmentowane na routerach pośrednich (obciążając CPU/QFP), natomiast pakiety z `DF=1` wymuszają odpowiedź ICMP Type 3 Code 4 (*Frag Needed, Next-Hop MTU*). W IPv6 (`RFC 8200`) routery pośrednie NIGDY nie fragmentują pakietów — każdy datagram przekraczający `ipv6 mtu` jest odrzucany i wymaga dotarcia ICMPv6 Type 2 (*Packet Too Big*) do nadawcy.'
        },
        {
          term: 'Dlaczego `ip tcp adjust-mss` chroni wyłącznie TCP (nie UDP/QUIC/IKE/DTLS)',
          detail:
            '`ip tcp adjust-mss 1360` przepisuje opcję MSS w pakietach `SYN` i `SYN-ACK` w obu kierunkach na interfejsie — uzdrawiając HTTPS, SSH, SMB i SQL nawet przy wyciętym ICMP PMTUD. Natomiast aplikacje UDP (QUIC/HTTP3, duże odpowiedzi DNSSEC, Kerberos UDP, WireGuard/DTLS) nie posiadają negocjacji SYN MSS i NADAL cicho zawodzą przy blokadzie ICMP PTB!'
        },
        {
          term: 'Kompromisy `tunnel path-mtu-discovery` vs `crypto ipsec df-bit clear`',
          detail:
            '`tunnel path-mtu-discovery` pozwala tunelowi GRE/IPsec dynamicznie śledzić spadki zewnętrznego MTU i odbijać komunikaty ICMP PTB do wewnętrznych nadawców. `crypto ipsec df-bit clear` zeruje bit `DF=1` przed szyfrowaniem jako taktyczne obejście, gdy operator wycina PMTUD ICMP — zmuszając QFP/CPU routera do fragmentacji kosztem wyraźnego spadku przepustowości.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: starsi architekci weryfikują wszystkie trzy warstwy równocześnie — transport L2 (`mtu`), wirtualny `ip mtu` / `ipv6 mtu` na tunelu oraz przycinanie TCP (`adjust-mss`). Potrafią też wyjaśnić, dlaczego zwykły `ping` (64 bajty) działa w 100%, a TLS zamiera zaraz po `ClientHello`: `ServerHello` z łańcuchem certyfikatów X.509 przekracza `~1420B` z `DF=1` i ginie bez śladu na wejściu do tunelu.',
        'Warunki wstępne: zmierz rzeczywiste fizyczne MTU ścieżki end-to-end poleceniem `ping <peer> size 1500 df-bit` w IOS-XE (pełny 1500-bajtowy datagram IPv4), sprawdź CoPP oraz brzegowe listy ACL pod kątem jawnego zezwolenia dla ICMP Type 3 Code 4 i ICMPv6 Type 2 w obu kierunkach i ujednolić jumbo MTU (`system mtu 9198` na Cat9K) na wszystkich trunkach kampusu/DC.',
        'Ograniczenia platformy: przełączniki Catalyst 9300/9500 NIE posiadają sprzętowego szyfrowania IPsec (z wyjątkiem wybranych modeli jak `C9300X` z UADP 2.0sec zależnie od wydania), podczas gdy Catalyst 8300/8500 QFP realizuje IPsec i pre-fragmentację z pełną prędkością łącza. Ponadto zmiana `system mtu` na części platform Cat9200/9300 wymaga restartu urządzenia.',
        'Ostrzeżenie o ryzyku operacyjnym: zbyt niskie globalne `ip tcp adjust-mss` na szybkich interfejsach w centrum danych zmniejsza efektywność ładunku i podwaja liczbę pakietów na sekundę (PPS) obciążających zapory, a wycięcie ICMPv6 Type 2 na zaporze brzegowej po cichu zrywa WSZYSTKIE połączenia IPv6 UDP/QUIC oraz duże sesje TLS.',
        'Deterministyczny rollback: zachowaj sprzed zmiany oryginalne wpisy `mtu`, `ip mtu` i `adjust-mss`; usuń `no ip tcp adjust-mss` lub przywróć `ip mtu 1500` w razie nieoczekiwanych zmian narzutu, a tymczasowy wpis `crypto ipsec df-bit clear` wycofaj niezwłocznie po naprawieniu reguł przepuszczania ICMP Type 3 Code 4 / Type 2.'
      ],
      cliTitles: [
        'Utwardzone MTU tunelu GRE/IPsec, dwustopniowy TCP MSS Clamping i ACL dla PMTUD',
        'Sondowanie MTU z bitem DF, diagnostyka tunelu i symulowany wynik CLI w IOS-XE'
      ],
      expected:
        'Simulated evidence: test warstwy transportowej przechodzi `size 1500 df-bit` (`1500B`), natomiast wewnątrz `Tunnel100` (`ip mtu 1400`, `ip tcp adjust-mss 1360`) datagram IPv4 o rozmiarze `1401` bajtów zwraca `M` (`ICMP Fragmentation Needed`), potwierdzając, że sygnał zwrotny PMTUD dociera do nadawcy zamiast tworzyć cichą czarną dziurę.',
      comparisonTable: {
        title: 'Tabela narzutu enkapsulacji oraz bezpiecznego IP MTU / TCP MSS',
        headers: ['Typ transportu / nakładki', 'Narzut nagłówków', 'Maks. IP MTU (1500B L2)', 'Bezpieczny `adjust-mss` (IPv4)', 'Kluczowa zasada fragmentacji'],
        rows: [
          ['Natywny Ethernet (bez tagu)', '0B dodatkowo', '1500B', '1460B (domyślnie)', 'Bazowa ramka Ethernet RFC 894'],
          ['GRE (standardowy IPv4)', '+24B (20 IP + 4 GRE)', '1476B', '1436B', 'Stosuj `tunnel path-mtu-discovery`'],
          ['Tunel IPsec (AES-GCM-256)', '+54B do +62B (z NAT-T)', '~1420B', '1380B', 'Przepuszczaj ICMP Type 3 Code 4 w obie strony'],
          ['GRE nad IPsec (z NAT-T)', '+78B do +90B', '1400B', '1360B', 'Standard dla oddziałów WAN (`1400/1360`)'],
          ['VXLAN (nakładka kampus/DC)', '+50B (zewn. Eth+IP+UDP+VXLAN)', '1500B (wymaga >=1550B podkładu)', 'N/D (podnieś podkład >=1600B/9198B)', 'Nigdy nie fragmentuj VXLAN; podnieś fizyczne MTU']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po migracji oddziału na GRE+IPsec banery SSH i krótkie żądania `curl` działają, lecz logowania HTTPS (SAML/Entra ID) i otwieranie udziałów SMB zawieszają się na stałe',
          causes: [
            'Uzgadnianie TCP 3-way handshake przechodzi (`SYN`/`SYN-ACK` mają 60 bajtów), ale odpowiedź TLS `ServerHello` z certyfikatami (`1460B` MSS z `DF=1`) przekracza limit tunelu `1400B`.',
            'Zapora brzegowa odrzuca komunikaty zwrotne ICMP Type 3 Code 4 (*Fragmentation Needed*), blokując Path MTU Discovery.'
          ],
          resolution: [
            'Przetestuj ścieżkę tunelu poleceniami `ping <remote-lan> size 1400 df-bit` vs `size 1401 df-bit` w IOS-XE, aby wyznaczyć dokładny sufit bajtowy L3.',
            'Skonfiguruj `ip mtu 1400` i `ip tcp adjust-mss 1360` na interfejsie `Tunnel` (lub wejściowym LAN) oraz jawnie zezwól na `packet-too-big` na listach ACL.'
          ]
        },
        {
          symptom:
            'IPv4 HTTPS działa płynnie przy `ip tcp adjust-mss 1360`, ale ruch IPv6 HTTP/3 (QUIC po UDP/443) oraz Kerberos-UDP zawodzą przez tunel WAN 1420B',
          causes: [
            '`ipv6 tcp adjust-mss` modyfikuje wyłącznie pakiety TCP `SYN` — protokoły UDP/QUIC nie używają opcji MSS i zgodnie z `RFC 8200` nie podlegają fragmentacji w drodze.',
            'Zapora brzegowa wycina przychodzące pakiety ICMPv6 Type 2 (*Packet Too Big*), uniemożliwiając nadawcy zmniejszenie datagramów QUIC.'
          ],
          resolution: [
            'Przepuść ICMPv6 Type 2 (`packet-too-big`) dwukierunkowo na wszystkich zaporach i listach ACL WAN (`permit icmp any any packet-too-big`).',
            'Zweryfikuj `ipv6 mtu 1380` na tunelu i potwierdź, że mechanizm QUIC PMTUD (`DPLPMTUD`) redukuje rozmiar pakietów UDP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `ping 10.250.100.2 size 1401 df-bit` w IOS-XE testuje 1401-bajtowy pakiet IP i jaki pojedynczy znak wyniku dowodzi działania PMTUD zamiast czarnej dziury?',
          a: 'Opcja `ping size` w Cisco IOS-XE określa całkowity rozmiar datagramu IPv4 warstwy 3 (łącznie z 20 bajtami nagłówka IP i 8 bajtami nagłówka ICMP), więc `size 1401 df-bit` przekracza 1400-bajtowe MTU tunelu o 1 bajt. Gdy wejście tunelu lub router pośredni odeśle ICMP Type 3 Code 4 (*Fragmentation Needed*), IOS-XE wypisuje `M` zamiast `.` (timeout), potwierdzając zwrot informacji PMTUD.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj `ping size` w Cisco IOS-XE z `ping -s` w Linuksie: jaką dokładną liczbę wpiszesz na obu platformach, aby wyemitować dokładnie 1400-bajtowy pakiet IPv4 warstwy 3?',
          a: 'W Cisco IOS-XE parametr `size` oznacza cały rozmiar datagramu L3 (`ping 10.1.1.1 size 1400 df-bit` wysyła w sieć dokładnie `1400` bajtów na poziomie L3). W Linuksie (`iputils`) flaga `-s` określa wyłącznie ładunek ICMP, dlatego należy odjąć 28 bajtów (`ping -M do -s 1372 10.1.1.1`), by wygenerować identyczny 1400-bajtowy pakiet L3.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ustawienie `ip tcp adjust-mss 1360` nie chroni ruchu QUIC (HTTP/3) opartego na UDP ani fragmentacji IPsec IKEv2 przez tunel GRE o zmniejszonym MTU?',
          a: '`ip tcp adjust-mss` analizuje i modyfikuje wyłącznie opcję `MSS` w pakietach TCP `SYN`/`SYN-ACK`. Protokoły UDP nie mają uzgadniania TCP ani opcji MSS — polegają całkowicie na Path MTU Discovery (`ICMP Type 3 Code 4` / `ICMPv6 Type 2`) albo mechanizmie aplikacyjnym DPLPMTUD (`RFC 8899`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego według RFC 8200 przepuszczanie ICMPv6 Type 2 (`Packet Too Big`) jest bezwzględnie konieczne w porównaniu ze starszymi sieciami IPv4 ratowanymi obejściami typu `df-bit clear`?',
          a: 'RFC 8200 kategorycznie zabrania routerom pośrednim IPv6 fragmentowania pakietów w tranzycie — fragmentować może wyłącznie oryginalny host nadawczy. Jeśli zapora odrzuci komunikaty ICMPv6 Type 2, po stronie routera nie istnieje żaden mechanizm awaryjnej fragmentacji (odpowiednik `df-bit clear`), co gwarantuje nieodwracalną czarną dziurę dla dużych pakietów UDP i nieprzyciętych strumieni.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja MTU tunelu, przycinania TCP MSS i usuwania czarnych dziur PMTUD',
        objectives: [
          'Zweryfikować dokładny limit datagramu L3 w tunelu IOS-XE GRE przy użyciu `ping size <N> df-bit`.',
          'Potwierdzić dwukierunkowe przepisywanie TCP MSS (`1460 -> 1360`) oraz poprawne przekazywanie ICMP PTB.'
        ],
        steps: [
          'Utwórz tunel GRE (`Tunnel10`) nad fizycznym łączem `1500` bajtów, ustaw `ip mtu 1400` i `tunnel path-mtu-discovery`, po czym wykonaj `ping <remote> size 1401 df-bit`, aby zaobserwować odpowiedź `M`.',
          'Włącz `ip tcp adjust-mss 1360` na `Tunnel10` i zweryfikuj w przechwycie (`monitor capture` lub Wireshark), że opcja MSS w `SYN` i `SYN-ACK` zmniejsza się do `1360`.',
          'Zasymuluj blokadę ICMP `packet-too-big` na liście ACL i potwierdź, że sesje TCP nadal przechodzą z MSS `1360`, podczas gdy duże pingi z `df-bit` zamierają (`.` zamiast `M`).'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. rt-static-sla-eem-track
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-static-sla-eem-track',
    {
      title: 'Відмовостійка статична маршрутизація, IP SLA Tracked Objects, Enhanced Object Tracking та політики EEM',
      designBrief:
        'Побудуйте детерміноване перемикання WAN без BGP за допомогою зондів IP SLA, зафіксованих маршрутів `/32`, Enhanced Object Tracking (`boolean or` / гістерезис `threshold`), плаваючих статичних маршрутів і аплетів EEM для очищення NAT без флапу зондів.',
      overview:
        'Звичайний статичний маршрут за замовчуванням (`ip route 0.0.0.0 0.0.0.0 198.51.100.1`) залишається активним у RIB IOS-XE, доки локальний Ethernet-інтерфейс показує `up/up` — через що філія повністю втрачає звʼязок щоразу, коли ONT оператора, медіаконвертер або маршрутизатор агрегації ISP тихо втрачає транзит. Поєднання активних зондів IP SLA із Enhanced Object Tracking (EOT) перетворює статичні та PBR-маршрути на керовані доступністю шляхи. Водночас наївні конфігурації IP SLA нерідко спричиняють нескінченні шторми осциляції: відсутність привʼязки цілі зонда через `/32` маршрут до основного ISP дозволяє зонду пройти через резервний канал і повернути зламаний основний маршрут, а перевірка одного-єдиного зовнішнього ICMP-сервера загрожує хибними перемиканнями при обмеженні ICMP. Булеве відстеження кількох цілей, гістерезис `delay down/up` та точкові аплети Embedded Event Manager (EEM) забезпечують надійне детерміноване перемикання.',
      keyConcepts: [
        {
          term: 'Обовʼязкова фіксація `/32` маршруту для зонда IP SLA',
          detail:
            'Якщо `ip sla 10` пінгує `1.1.1.1` без привʼязаного статичного маршруту (`ip route 1.1.1.1 255.255.255.255 <ISP-A-GW>`) або PBR-маршрутизації, то в мить перемикання ISP-A на ISP-B (`0.0.0.0/0`) зонд піде через ISP-B, отримає відповідь, підніме `track 10` назад у Up, відновить зламаний маршрут ISP-A, знову впаде й увійде в нескінченну осциляцію.'
        },
        {
          term: 'Enhanced Object Tracking (`track list boolean or/and` і пороги)',
          detail:
            'Ніколи не довіряйте одній віддаленій адресі (`8.8.8.8`) для перемикання ISP. Відстежуйте дві незалежні цілі (`track 11` для `1.1.1.1` через ISP-A і `track 12` для `9.9.9.9` через ISP-A) й обʼєднуйте їх у `track 100 list boolean or` — канал ISP-A залишатиметься активним, доки відповідає *хоча б одна* ціль, перемикаючись ЛИШЕ при одночасній відмові обох.'
        },
        {
          term: 'Гістерезис (`delay down 10 up 30`) та `ip route ... track`',
          detail:
            'Параметр `delay down 10 up 30` на `track 100` ігнорує короткочасні 2-секундні мікророзриви, зберігаючи сесії, і гарантує 30-секундне вікно стабілізації перед поверненням на ISP-A. Привʼяжіть `track 100` до основного статичного маршруту (`AD 1`) поряд із плаваючим резервом (`AD 200`).'
        },
        {
          term: 'Інтеграція EOT із маршрутами/інтерфейсами (`track ip route reachability`, HSRP/VRRP, PBR)',
          detail:
            'EOT виходить за межі IP SLA: `track <n> ip route <prefix> reachability` контролює наявність запису в RIB, `track <n> interface <if> line-protocol` стежить за станом лінку, а `set ip next-hop verify-availability` привʼязує рішення PBR напряму до tracked-обʼєктів (`standby 10 track 100 decrement 30` для преемпту шлюзу FHRP).'
        },
        {
          term: 'Автоматизація очищення NAT через EEM (`event track` і сесії UDP)',
          detail:
            'Коли вихідний NAT перемикається із зовнішньої IP-адреси ISP-A на ISP-B, активні трансляції UDP для VoIP/SIP/IPsec лишаються привʼязаними до мертвої адреси ISP-A до завершення тайм-ауту. Аплет EEM за тригером `event track 100 state down` виконує точковий `clear ip nat translation udp forced`, записує syslog/SNMP і захищається через `maxrun`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть, як IP SLA (`icmp-echo`/`tcp-connect`), EOT (`track`) та EEM утворюють трирівневий контур керування: IP SLA генерує синтетичну телеметрію доступності, EOT згладжує імпульси падінь через булеву агрегацію й асиметричне демпфірування `down/up`, а EEM виконує разове очищення стану (наприклад, застарілих NAT-трансляцій), недоступне звичайному RIB.',
        'Передумови: переконайтеся, що проміжний ISP-A пропускає зонди `ip sla`, пропишіть привʼязані `/32` статичні маршрути (або `ip local policy` PBR) до цілей моніторингу, які НІКОЛИ не використовуються продакшн-клієнтами, та звірте підтримку EEM/IP SLA у вашому рівні ліцензування IOS-XE 17.15.',
        'Обмеження платформи: Catalyst 9200/9300 Network Essentials підтримує базовий IP SLA (`icmp-echo`) та EOT, тоді як розширені джитер-зонди й складні політики EEM/Tcl краще масштабуються на Network Advantage і маршрутизаторах Catalyst 8000. Надмірно часті зонди (раз на 1 с) у великій кількості навантажують процес `IP SLA` на CPU — тримайте `frequency` >= 5–10 с для інтернет-резервування без BFD.',
        'Попередження про операційний ризик: привʼязка публічних DNS (`1.1.1.1/32` або `8.8.8.8/32`) жорстким статичним маршрутом через ISP-A призводить до того, що *клієнти LAN втрачають доступ до цих DNS-серверів щоразу при відмові ISP-A*! Завжди зондуйте окремі тестові IP-адреси або застосовуйте `ip local policy route-map`, що привʼязує до ISP-A лише локально згенерований трафік маршрутизатора.',
        'Детермінований відкат: приберіть `track 100` із основного `ip route` (`ip route 0.0.0.0 0.0.0.0 198.51.100.1`), вимкніть аплет EEM (`event none` або `no event manager applet <name>`) і видаліть привʼязані `/32` маршрути зондів, щоб миттєво повернути стандартну маршрутизацію без перезавантаження.'
      ],
      cliTitles: [
        'Багатоцільовий булевий IP SLA + гістерезис EOT + точковий EEM-аплет перемикання',
        'Перевірка IP SLA, списку track, історії EEM та RIB + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip sla summary` фіксує тайм-аут зонда `12` при успішному зонді `11` (`RTT=14 ms OK`), а `show track 100` зберігає `Boolean OR is Up`, утримуючи основний маршрут `ISP-A` стабільним без хибного перемикання через збій однієї зовнішньої адреси.',
      comparisonTable: {
        title: 'Механізми резервування статичних маршрутів: звичайний static проти IP SLA/EOT і динаміки/BFD',
        headers: ['Механізм', 'Виявляє тихий збій вище?', 'Швидкість перемикання', 'Ризик осциляції', 'Оптимальна сфера застосування'],
        rows: [
          ['Звичайний Static + Floating Static', 'Ні (лише падіння L1)', 'Миттєво при падінні L1', 'Низький', 'Пряме темне волокно P2P з оптичною втратою сигналу'],
          ['Одиночний IP SLA + `track`', 'Так (наскрізний L3/L4)', '10–15 с (зонд + затримка)', 'Високий без привʼязки `/32`', 'Уникати однієї цілі; вразливо до дропу ICMP'],
          ['Багатоцільовий Boolean EOT + EEM', 'Так (резерв за цілями)', '10–20 с із гістерезисом', 'Низький при `/32` + delay', 'Філії з двома ISP без BGP або SD-WAN'],
          ['eBGP + апаратний BFD', 'Так (керування + дані)', '<150–300 мс', 'Мінімальний із BFD damping', 'Корпоративний WAN / MPLS / дводімний BGP-край']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Основний маршрут за замовчуванням кожні 15–30 секунд стрибає між `ISP-A` та `ISP-B`, коли `ISP-A` втрачає звʼязок в інтернеті при активному фізичному порту `up/up`',
          causes: [
            'Немає привʼязаного `/32` статичного маршруту або `ip local policy`, що спрямовує зонд IP SLA виключно через `ISP-A` — тож після переходу на `ISP-B` зонд проходить крізь `ISP-B` і піднімає `track 10` назад.',
            'Відсутність гістерезису `delay down/up` призводить до постійного дрижання на нестабільному каналі.'
          ],
          resolution: [
            'Додайте явні статичні `/32` маршрути до цілей зондування через вихідний інтерфейс `ISP-A` (`ip route <probe-ip> 255.255.255.255 <ISP-A-if> <ISP-A-gw>`) або скеруйте локальний трафік через `ip local policy route-map`.',
            'Налаштуйте `delay down 10 up 30` під `track 100` і переконайтеся, що `show track` показує `Tracked by: Static IP Routing`.'
          ]
        },
        {
          symptom:
            'Після перемикання `track 100` на `ISP-B` нові HTTPS-сайти відкриваються, але телефони SIP та UDP-тунелі філії не працюють до ручного перезавантаження',
          causes: [
            'Активні записи NAT (`show ip nat translations`) залишаються привʼязаними до старої зовнішньої IP-адреси `ISP-A` для UDP-потоків, що продовжують передавати пакети до вичерпання тайм-ауту.'
          ],
          resolution: [
            'Перевірте завислі трансляції через `show ip nat translations | include <ISP-A-public-IP>`.',
            'Додайте EEM-аплет на події `event track 100 state down` і `state up` із командою `clear ip nat translation udp forced`, не чіпаючи активні TCP-сесії керування/SSH.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому непривʼязаний зонд IP SLA (`icmp-echo 8.8.8.8`) запускає нескінченну 15-секундну петлю перемикань, щойно основний ISP-A втрачає вищестоящий звʼязок?',
          a: 'Коли `track 10` падає, IOS-XE прибирає основний `0.0.0.0/0` через ISP-A й активує плаваючий `0.0.0.0/0` через ISP-B. На наступному циклі зонда пакет до `8.8.8.8` іде через новий маршрут ISP-B, отримує відповідь, піднімає `track 10` назад у Up, повертає зламаний маршрут ISP-A і повторює збій нескінченно.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому жорстка привʼязка `8.8.8.8/32` чи `1.1.1.1/32` через статичний маршрут на ISP-A є небезпечною пасткою і яка існує безпечна альтернатива?',
          a: 'Прописування `/32` маршруту до `8.8.8.8` через ISP-A означає, що *всі* клієнти LAN, які використовують `8.8.8.8` як DNS, ідуть за цим маршрутом і повністю втрачають DNS при збої ISP-A! Альтернативно слід зондувати неробочі для клієнтів моніторингові адреси або налаштувати `ip local policy route-map` за IP-адресою джерела самого маршрутизатора.',
          difficulty: 'Principal'
        },
        {
          q: 'Як поєднання `track 100 list boolean or` і `delay down 10 up 30` усуває хибні перемикання як при тротлінгу цілі, так і при короткочасній деградації каналу?',
          a: '`boolean or` тримає `track 100` активним, доки відповідає хоча б одна з незалежних адрес-рефлекторів, унеможливлюючи перемикання через лімітування ICMP на одному зовнішньому сервері. Асиметричний `delay down 10 up 30` ігнорує втрату 1–2 пакетів, але утримує трафік на резерві мінімум 30 стабільних секунд перед поверненням на основний лінк.',
          difficulty: 'Senior'
        },
        {
          q: 'Який серйозний ризик виникає, якщо EEM-аплет виконує `clear ip nat translation *` під час перемикання, і як звузити цю дію безпечно?',
          a: '`clear ip nat translation *` примусово обриває й динамічні TCP-сесії (зокрема завантаження HTTPS та сесії адміністрування, якщо вони проходять через NAT), тоді як `clear ip nat translation udp forced` (або очищення лише трансляцій, привʼязаних до старої зовнішньої IP) скидає завислі UDP-сесії SIP/VoIP без розриву решти TCP-трафіку.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова безпетльового багатоцільового перемикання IP SLA з Boolean EOT та EEM',
        objectives: [
          'Продемонструвати надійне перемикання без осциляції за допомогою привʼязаних `/32` маршрутів і `boolean or`.',
          'Спостерігати асиметричний гістерезис `delay down/up` та виконання EEM-аплета.'
        ],
        steps: [
          'Налаштуйте два імітовані канали (`ISP-A` основний, `ISP-B` резервний з AD `200`) і створіть зонди IP SLA `11` та `12` до виділених привʼязаних `/32` адрес через `ISP-A`.',
          'Обʼєднайте зонди під `track 100 list boolean or` із `delay down 5 up 15`, привʼяжіть `track 100` до основного `0.0.0.0/0` і налаштуйте EEM-логер на `event track 100 state down`.',
          'Заблокуйте ціль `11` на стороні ISP та переконайтеся, що `track 100` залишається Up; потім заблокуйте обидві цілі `11` і `12` й переконайтеся, що через 5 секунд активується `ISP-B` без жодних коливань.'
        ]
      }
    },
    {
      title: 'Niezawodny routing statyczny, IP SLA Tracked Objects, Enhanced Object Tracking i polityki EEM',
      designBrief:
        'Zaprojektuj deterministyczne przełączanie WAN bez BGP z użyciem sond IP SLA, przypiętych tras `/32`, Enhanced Object Tracking (`boolean or` / histereza `threshold`), pływających tras statycznych oraz apletów EEM do czyszczenia NAT bez oscylacji.',
      overview:
        'Zwykła statyczna trasa domyślna (`ip route 0.0.0.0 0.0.0.0 198.51.100.1`) pozostaje aktywna w RIB systemu IOS-XE tak długo, jak fizyczny port Ethernet widnieje jako `up/up` — odcinając oddział od sieci za każdym razem, gdy terminal ONT operatora, konwerter mediów lub router brzegowy ISP po cichu utraci tranzyt. Połączenie aktywnych sond IP SLA z Enhanced Object Tracking (EOT) uzależnia trasy statyczne i PBR od realnej osiągalności. Jednak naiwne konfiguracje IP SLA często wywołują pętle oscylacji: brak przypięcia celu sondy dedykowaną trasą `/32` przez głównego ISP sprawia, że po przełączeniu sonda wychodzi przez łącze zapasowe, wraca z odpowiedzią, podnosi główną trasę z powrotem w uszkodzoną pętlę i powtarza cykl w nieskończoność. Agregacja logiczna wielu celów, histereza `delay down/up` i punktowe aplety Embedded Event Manager (EEM) zapewniają w pełni przewidywalne przełączanie awaryjne.',
      keyConcepts: [
        {
          term: 'Nakaz przypięcia trasy `/32` dla celu sondy IP SLA',
          detail:
            'Jeśli `ip sla 10` odpytuje `1.1.1.1` bez przypiętej trasy statycznej (`ip route 1.1.1.1 255.255.255.255 <ISP-A-GW>`) lub polityki PBR, w chwili przełączenia ruchu z ISP-A na ISP-B (`0.0.0.0/0`) sonda wychodzi przez ISP-B, odbiera odpowiedź, podnosi `track 10` z powrotem na Up, przywraca zepsuty ISP-A, znowu pada i oscyluje bez końca.'
        },
        {
          term: 'Enhanced Object Tracking (`track list boolean or/and` i progi)',
          detail:
            'Nigdy nie opieraj przełączania ISP na jednym zdalnym adresie (`8.8.8.8`). Monitoruj dwa niezależne cele (`track 11` dla `1.1.1.1` przez ISP-A i `track 12` dla `9.9.9.9` przez ISP-A) i połącz je w `track 100 list boolean or` — ISP-A pozostaje aktywny, dopóki odpowiada *którykolwiek* z celów, przełączając się DOPIERO przy jednoczesnej awarii obu.'
        },
        {
          term: 'Histereza (`delay down 10 up 30`) oraz `ip route ... track`',
          detail:
            'Parametr `delay down 10 up 30` na obiekcie `track 100` tłumi krótkie 2-sekundowe mikroprzerwy bez zrywania sesji i wymusza 30-sekundowe okno stabilizacji przed powrotem na ISP-A. Podepnij `track 100` pod główną trasę statyczną (`AD 1`) obok pływającej trasy zapasowej (`AD 200`).'
        },
        {
          term: 'Integracja EOT z trasami i interfejsami (`track ip route reachability`, HSRP/VRRP, PBR)',
          detail:
            'EOT wykracza poza IP SLA: `track <n> ip route <prefix> reachability` obserwuje obecność wpisu w RIB, `track <n> interface <if> line-protocol` śledzi stan łącza, a `set ip next-hop verify-availability` wiąże reguły PBR bezpośrednio z obiektami track (`standby 10 track 100 decrement 30` dla wywłaszczenia bramy FHRP).'
        },
        {
          term: 'Automatyzacja czyszczenia NAT przez EEM (`event track` i sesje UDP)',
          detail:
            'Gdy przełączenie awaryjne zmienia publiczny adres NAT z ISP-A na ISP-B, aktywne translacje UDP dla VoIP/SIP/IPsec pozostają przypięte do martwego adresu ISP-A aż do wygaśnięcia liczników bezczynności. Aplet EEM wyzwalany przez `event track 100 state down` wykonuje selektywne `clear ip nat translation udp forced`, loguje alert i działa w bezpiecznych granicach `maxrun`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wyjaśnij, jak IP SLA (`icmp-echo`/`tcp-connect`), EOT (`track`) i EEM tworzą trzywarstwową pętlę sterowania: IP SLA dostarcza syntetyczną telemetrię osiągalności, EOT wygładza surowe skoki przez agregację logiczną i asymetryczne tłumienie `down/up`, a EEM wykonuje jednorazowe sprzątanie stanu (np. przeterminowanych wpisów NAT), którego sama podmiana RIB nie potrafi.',
        'Warunki wstępne: upewnij się, że łącze ISP-A przepuszcza sondy `ip sla`, skonfiguruj przypięte trasy `/32` (lub `ip local policy` PBR) dla dedykowanych adresów testowych, których NIGDY nie używają klienci produkcyjni, oraz zweryfikuj poziom licencji EEM/IP SLA w IOS-XE 17.15.',
        'Ograniczenia platformy: Catalyst 9200/9300 Network Essentials obsługuje podstawowe IP SLA (`icmp-echo`) i EOT, natomiast pełne sondy jitter i rozbudowane skrypty EEM/Tcl skalują się szerzej na Network Advantage oraz routerach Catalyst 8000. Zbyt gęste sondowanie (co 1 s) dziesiątek celów obciąża CPU procesem `IP SLA` — utrzymuj `frequency` >= 5–10 s dla zapasu internetowego bez BFD.',
        'Ostrzeżenie o ryzyku operacyjnym: przypięcie publicznych resolverów DNS (`1.1.1.1/32` lub `8.8.8.8/32`) sztywną trasą statyczną przez ISP-A oznacza, że *użytkownicy LAN stracą dostęp do tych DNS w chwili każdej awarii ISP-A*! Zawsze odpytuj adresy wyłącznie monitorujące albo użyj `ip local policy route-map`, aby kierować przez ISP-A tylko ruch wygenerowany lokalnie przez sam router.',
        'Deterministyczny rollback: usuń `track 100` z głównej trasy (`ip route 0.0.0.0 0.0.0.0 198.51.100.1`), wyłącz aplet EEM przez `event none` lub `no event manager applet <name>` i skasuj przypięte trasy `/32`, przywracając natychmiast zwykły routing bez restartu.'
      ],
      cliTitles: [
        'Wielocelowy logiczny IP SLA + histereza EOT + punktowy aplet EEM do przełączania',
        'Weryfikacja IP SLA, listy track, historii EEM i RIB + symulowany wynik CLI w IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip sla summary` zgłasza przekroczenie czasu sondy `12` przy poprawnej odpowiedzi sondy `11` (`RTT=14 ms OK`), a `show track 100` utrzymuje stan `Boolean OR is Up`, zachowując stabilną główną trasę `ISP-A` bez niepotrzebnego przełączania po awarii pojedynczego celu.',
      comparisonTable: {
        title: 'Mechanizmy przełączania statycznego: zwykły static vs IP SLA/EOT vs routing dynamiczny/BFD',
        headers: ['Mechanizm', 'Wykrywa cichą awarię wyżej?', 'Czas przełączenia', 'Ryzyko oscylacji', 'Najlepsze zastosowanie'],
        rows: [
          ['Zwykły Static + Floating Static', 'Nie (tylko zanik warstwy L1)', 'Natychmiast przy spadku L1', 'Niskie', 'Bezpośrednie ciemne włókno P2P z zanikiem optyki'],
          ['Pojedynczy IP SLA + `track`', 'Tak (end-to-end L3/L4)', '10–15 s (sonda + opóźnienie)', 'Wysokie bez przypięcia `/32`', 'Unikać jednego celu; wrażliwe na limitowanie ICMP'],
          ['Wielocelowy Boolean EOT + EEM', 'Tak (odporność na jeden cel)', '10–20 s z histerezą', 'Niskie z `/32` i opóźnieniem', 'Oddziały z dwoma ISP bez BGP i SD-WAN'],
          ['eBGP + sprzętowy BFD', 'Tak (sterowanie + dane)', '<150–300 ms', 'Minimalne z tłumieniem BFD', 'Korporacyjny WAN / MPLS / dwudomny brzeg BGP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Główna trasa domyślna co 15–30 sekund przeskakuje między `ISP-A` a `ISP-B`, gdy `ISP-A` traci tranzyt internetowy przy aktywnym interfejsie fizycznym `up/up`',
          causes: [
            'Brak przypiętej trasy `/32` lub `ip local policy` wymuszającej wyjście sondy IP SLA wyłącznie przez `ISP-A` — po przełączeniu na `ISP-B` sonda wychodzi przez `ISP-B`, dostaje odpowiedź i podnosi `track 10` z powrotem.',
            'Brak histerezy `delay down/up` powoduje ciągłe klapanie na niestabilnym łączu.'
          ],
          resolution: [
            'Dodaj jawne statyczne trasy `/32` wskazujące cele sond przez interfejs wyjściowy `ISP-A` (`ip route <probe-ip> 255.255.255.255 <ISP-A-if> <ISP-A-gw>`) lub kieruj lokalne sondy przez `ip local policy route-map`.',
            'Ustaw `delay down 10 up 30` w `track 100` i zweryfikuj w `show track` obecność `Tracked by: Static IP Routing`.'
          ]
        },
        {
          symptom:
            'Po przełączeniu `track 100` na `ISP-B` nowe sesje HTTPS otwierają się poprawnie, ale telefony SIP i tunele UDP w oddziale nie działają aż do ręcznego restartu',
          causes: [
            'Aktywne wpisy w tablicy NAT (`show ip nat translations`) pozostają powiązane ze starym publicznym adresem `ISP-A` dla ciągle nadających przepływów UDP przed wygaśnięciem ich czasu życia.'
          ],
          resolution: [
            'Sprawdź zaległe translacje poleceniem `show ip nat translations | include <ISP-A-public-IP>`.',
            'Skonfiguruj aplet EEM wyzwalany przez `event track 100 state down` i `state up` z poleceniem `clear ip nat translation udp forced`, zachowując w spokoju sesje zarządzania SSH/TCP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nieprzypięta sonda IP SLA (`icmp-echo 8.8.8.8`) wywołuje niekończącą się 15-sekundową pętlę przełączeń w chwili awarii ruchu powyżej głównego ISP-A?',
          a: 'Gdy `track 10` spada na Down, IOS-XE usuwa główną trasę `0.0.0.0/0` przez ISP-A i instaluje zapasową trasę `0.0.0.0/0` przez ISP-B. W kolejnym interwale IP SLA pakiet sondy do `8.8.8.8` podąża nową trasą przez ISP-B, dostaje odpowiedź, przywraca `track 10` na Up, włącza z powrotem zepsuty ISP-A i zapętla awarię bez końca.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przypięcie `8.8.8.8/32` lub `1.1.1.1/32` trasą statyczną przez ISP-A na potrzeby sondowania jest pułapką operacyjną i jaka jest czysta alternatywa?',
          a: 'Statyczna trasa `/32` dla `8.8.8.8` przez ISP-A powoduje, że *wszyscy* klienci LAN korzystający z `8.8.8.8` jako DNS używają tej trasy i całkowicie tracą rozwiązywanie nazw przy każdej awarii ISP-A! Zamiast tego odpytuj dedykowane adresy niestosowane w ruchu DNS lub użyj `ip local policy route-map` dopasowującej źródłowy IP routera.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób zestawienie `track 100 list boolean or` z `delay down 10 up 30` eliminuje fałszywe przełączenia zarówno przy przycinaniu ICMP u celu, jak i przy chwilowych spadkach jakości łącza?',
          a: '`boolean or` utrzymuje `track 100` w stanie Up, dopóki odpowiada przynajmniej jeden z niezależnych reflektorów, chroniąc przed pojedynczym serwerem ograniczającym ICMP. Asymetryczne `delay down 10 up 30` ignoruje utratę 1–2 pakietów, lecz utrzymuje ruch na łączu zapasowym przez co najmniej 30 czystych sekund przed powrotem na główne.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie poważne ryzyko niesie wywołanie `clear ip nat translation *` przez aplet EEM podczas przełączania awaryjnego i jak zawęzić tę operację?',
          a: '`clear ip nat translation *` zrywa również dynamiczne sesje TCP (np. trwające pobierania HTTPS czy sesje administracyjne przechodzące przez NAT), podczas gdy `clear ip nat translation udp forced` (lub czyszczenie wyłącznie translacji powiązanych z adresem publicznym uszkodzonego łącza) usuwa zablokowane sesje UDP SIP/VoIP bez przerywania pozostałego ruchu TCP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbudowanie bezpętlowego wielocelowego failoveru IP SLA z Boolean EOT i EEM',
        objectives: [
          'Zademonstrować przełączanie awaryjne bez oscylacji z wykorzystaniem przypiętych tras `/32` i `boolean or`.',
          'Zaobserwować asymetryczną histerezę `delay down/up` oraz uruchomienie apletu EEM.'
        ],
        steps: [
          'Skonfiguruj dwa symulowane uplinki (`ISP-A` główny, `ISP-B` zapasowy z AD `200`) oraz utwórz sondy IP SLA `11` i `12` kierowane przypiętymi trasami `/32` przez `ISP-A`.',
          'Zgrupuj sondy w `track 100 list boolean or` z `delay down 5 up 15`, podepnij `track 100` do głównej trasy domyślnej oraz dodaj logger EEM dla `event track 100 state down`.',
          'Zablokuj cel `11` po stronie operatora i potwierdź utrzymanie `track 100` w stanie Up; następnie zablokuj oba cele `11` i `12`, weryfikując stabilne przejście na `ISP-B` po 5 sekundach bez oscylacji.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. rt-campus-l2-to-l3-migration
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-campus-l2-to-l3-migration',
    {
      title: 'Міграція кампусного ядра/розподілу зі STP на Layer 3 Routed Access без збою робочих VLAN',
      designBrief:
        'Виконуйте безвідмовну міграцію від L2-транків STP та шлюзів HSRP на Layer 3 Routed Access (`no switchport` ECMP + OSPF/BFD) — враховуючи обмеження ліцензії Network Essentials, передачу шлюзів DHCP/SVI та залежності L2.',
      overview:
        'Традиційні кампусні топології рівня розподілу Layer 2 пропускають транки кожної шафи доступу IDF через Spanning Tree (`Rapid-PVST+`/`MSTP`) і централізовані шлюзи HSRP/VRRP — блокуючи 50% дорогих резервних аплінків, ризикуючи широкомовними штормами між будівлями та піддаючи цілі поверхи масовим скиданням MAC через STP TCN. Перехід на Layer 3 Routed Access опускає межу L3 на кожен стек доступу (`Catalyst 9300`), перетворюючи подвійні аплінки на активні порти `/31` (`no switchport`) під керуванням OSPF (`ip ospf network point-to-point`) + BFD + ECMP. Однак brownfield-міграції зриваються, коли архітектори пропускають три речі: ліміт ~1 000 маршрутів OSPF на ліцензії Catalyst 9300 `Network Essentials`, застарілі хости зі спільною підмережею L2 між шафами та гонку ARP/DHCP при перенесенні шлюзу SVI.',
      keyConcepts: [
        {
          term: 'Усунення блокувань STP та обʼєднання аплінків у ECMP через `no switchport`',
          detail:
            'Переведення лінків Distribution-Access із `switchport trunk` у маршрутизовані `/31` інтерфейси `no switchport` повністю прибирає Spanning Tree з міжшафових аплінків. Обидва лінки 10G/25G стають одночасно активними шляхами ECMP (`maximum-paths 4`) із субсекундною збіжністю BFD + OSPF LFA/TI-LFA замість 2–30-секундних таймерів STP/HSRP.'
        },
        {
          term: 'Ліцензійна межа Catalyst 9300 (`Network Essentials` проти `Network Advantage`)',
          detail:
            'Перед проєктуванням Routed Access перевіряйте `show license summary`! Catalyst 9200/9300 `Network Essentials` підтримує лише обмежений OSPF Routed Access (~1 000 динамічних маршрутів, прості одиночні/stub-топології), тоді як повний масштаб OSPF, `VRF-Lite`, BGP, EIGRP, IS-IS та EVPN/SDA вимагають `Network Advantage`.'
        },
        {
          term: 'Ізоляція широкомовних доменів і аудит застарілих L2-залежностей',
          detail:
            'У Routed Access VLAN 10 на IDF-1 та VLAN 10 на IDF-2 МУСЯТЬ мати окремі L3-підмережі (`10.10.11.0/24` проти `10.10.12.0/24`) — L2-broadcast не перетинає маршрутизовані аплінки! До перемикання перевірте системи BMS, принтери, служби `mDNS` і контролери СКУД на приховану залежність від спільної L2-мережі.'
        },
        {
          term: 'Послідовність перенесення шлюзу SVI та DHCP (без split-brain двох шлюзів)',
          detail:
            'Ніколи не залишайте SVI однієї підмережі одночасно в стані `up/up` на Distribution (HSRP) і Access (`C9300`) — подвійні шлюзи викликають конфлікти ARP і втрату 50% пакетів. Зменште оренду DHCP (`8d -> 2h`) за 10 днів, завчасно підготуйте Access SVI у `shutdown` із `ip helper-address`, перемикайте по одній підмережі шафи, гасіть Distribution SVI, вмикайте Access SVI і чекайте оголошення `/24` в OSPF.'
        },
        {
          term: 'Поетапне перемикання подвійних аплінків (другий аплінк маршрутизований під час роботи першого)',
          detail:
            'Для шаф, чиї VLAN уже існують як унікальні підмережі, можна завчасно перевести один аплінк (`Twe1/0/2`) у `/31` маршрутизований режим для перевірки суміжності OSPF + BFD до Core/Dist ЩЕ ДО вимкнення останнього L2-транку (`Twe1/0/1`) та перенесення SVI-шлюзу вниз.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть, чому Routed Access одночасно розвʼязує проблеми надійності й утилізації: петлі STP фізично неможливі на аплінках (замінені TTL та безпетльовим графом IGP), домен відмови стискається до однієї шафи доступу, а обидва аплінки розподіляють навантаження через ECMP. Чесно зазначайте обмеження: кожна шафа потребує власних підмереж (або оверлею VXLAN EVPN, якщо L2-мобільність між будівлями обовʼязкова).',
        'Передумови: підтвердьте `Network Advantage` (або дотримання ліміту 1 000 маршрутів Essentials), скоротіть термін оренди DHCP (`2h`) перед вікном міграції, проведіть інвентаризацію всіх пристроїв зі статичним IP, виділіть детерміновані `/31` для аплінків і `/24` для шаф та закріпіть `passive-interface default` + `auto-cost reference-bandwidth 100000` на кожному вузлі OSPF.',
        'Обмеження платформи: Catalyst 9300 `Network Essentials` обмежує OSPF ~1 000 маршрутами й блокує `VRF-Lite` та BGP — при перевищенні ліміту нові маршрути тихо не потрапляють у RIB/FIB. Всі платформи Catalyst 9200/9300/9500 підтримують `no switchport` та апаратний BFD (`bfd interval 100 min_rx 100 multiplier 3`), хоча слід ураховувати взаємодію `bfd` зі `stackwise` під час перезавантаження.',
        'Попередження про операційний ризик: спроба перенести на L3 одну підмережу (`10.10.20.0/24`), що розтягнута між двома шафами, розрізає підмережу навпіл — хости в межах одного `/24` перестають бачити один одного й інʼєктують конфліктні оголошення в OSPF! Так само забута команда `ip helper-address` на новому Access SVI позбавляє DHCP усіх клієнтів і точок доступу.',
        'Детермінований відкат: тримайте старі Distribution SVI та HSRP-конфігурацію переведеними в `shutdown` (не видаленими!) під час вікна міграції і майте напоготові шаблон L2 trunk. Якщо критична система BMS/OT не працює без L2-розтягування, виконайте `shutdown` на Access SVI, `no shutdown` на Distribution SVI та відновіть L2-транк менш ніж за 3 хвилини.'
      ],
      cliTitles: [
        'Шаблон L3 Routed Access для стеку Catalyst 9300 (OSPF + BFD + Passive Access)',
        'Передаудит ліцензії/STP та післяміграційна перевірка ECMP + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip ospf neighbor` підтверджує стан `FULL/ -` (без очікування DR/BDR на P2P-лінках) на обох `Twe1/0/1` і `Twe2/0/1`, `show bfd neighbors` показує `Up` на обох сесіях, а `show ip route 10.200.10.0` підтверджує активне подвійне ECMP-балансування за обмеження Spanning Tree виключно портами `Vlan110`.',
      comparisonTable: {
        title: 'Порівняння L2-розподілу (STP + HSRP) і L3 Routed Access',
        headers: ['Критерій проєктування', 'Класичний L2-доступ (STP + HSRP)', 'L3 Routed Access (`no switchport` + OSPF)', 'Передумова міграції'],
        rows: [
          ['Утилізація аплінків', '50% заблоковано альтернативним портом STP (без vPC/SVL)', '100% Active-Active ECMP по всіх аплінках', 'Унікальний `/31` на кожен аплінк'],
          ['Швидкість відновлення', '1–3 с RSTP / таймери HSRP + скидання MAC TCN', '<150–300 мс BFD + OSPF / <50 мс IP-FRR', 'Увімкнути `bfd` + `ospf network point-to-point`'],
          ['Радіус широкомовного збою', 'Весь поверх/будівля в межах VLAN', 'Локалізований у межах однієї шафи', 'Унікальні `/24` на кожну шафу (без спільних VLAN)'],
          ['Вимога до ліцензії IOS-XE', 'Network Essentials', 'Essentials (<=1K OSPF маршрутів) / Advantage (VRF/BGP)', 'Перевірити `show license summary` перед купівлею'],
          ['Розтягування L2 між шафами', 'Рідне Ethernet VLAN-транкування', 'Неможливе напряму (потрібен EVPN/VXLAN)', 'Переадресувати або винести старі L2-сервери/BMS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після перенесення VLAN 110 шафи `IDF-1` на маршрутизований Access SVI ноутбуки отримують IP, але половина не може досягнути серверів ЦОД (`10.200.10.0/24`) протягом 20 хвилин',
          causes: [
            'Старий інтерфейс `Vlan110` SVI залишився `up/up` (або активним у HSRP) на `DIST-02`, коли `IDF-1` уже підняв `10.11.10.1/24` — породивши дублювання ARP шлюзу й суперечливі оголошення OSPF.',
            'Комутатори Distribution утримують старий connected `/24` через забутий L2-порт.'
          ],
          resolution: [
            'Миттєво виконайте `show ip route 10.11.10.0` на ядрі, щоб переконатися, що `10.11.10.0/24` анонсує ТІЛЬКИ `IDF-1`, і вимкніть (`shutdown`) застарілі `Vlan110` SVI на `DIST-01` і `DIST-02`.',
            'Виконайте `clear arp-cache` на `IDF-1` для прискорення оновлення ARP-записів клієнтів.'
          ]
        },
        {
          symptom:
            'Комутатор Catalyst 9300 із ліцензією `Network Essentials` посеред розгортання L3 Routed Access перестає встановлювати нові маршрути ядра та філій (`O`/`O IA`)',
          causes: [
            'Ліцензія `Network Essentials` на Catalyst 9300 обмежує динамічну таблицю OSPF приблизно 1 000 маршрутами (та блокує VRF-Lite OSPF).',
            'Маршрутизатори ядра злили в зону доступу тисячі корпоративних/BGP-префіксів без агрегації на ABR чи режиму Totally Stubby.'
          ],
          resolution: [
            'Перевірте `show license summary` та `show ip route summary` на стеку доступу.',
            'Налаштуйте `area 10 stub no-summary` (Totally Stubby) на ABR розподілу й шафах доступу, щоб кожен `C9300` тримав лише локальні префікси й один маршрут `0.0.0.0/0`, або оновіть ліцензію до `Network Advantage`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не можна поетапно, по одній шафі за вихідні, перевести на L3 Routed Access єдиний розтягнутий корпоративний VLAN (`VLAN 20`, `10.20.0.0/24` у 6 шафах) без перенумерації IP?',
          a: 'L3 Routed Access прибирає L2-транки між шафами й рівнем розподілу, перетворюючи кожну шафу на ізольований широкомовний домен зі своєю підмережею. Якщо дві шафи триматимуть `10.20.0.0/24` за L3-аплінками, OSPF інʼєктує конфліктні маршрути `/24` із двох різних комутаторів, а хости в одному `/24` не зможуть пройти ARP крізь L3-межу.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке ліцензійне обмеження часто стає неприємним сюрпризом при переведенні шаф Catalyst 9300 із L2 STP на OSPF Routed Access?',
          a: 'Ліцензія Catalyst 9300 `Network Essentials` обмежує OSPF ("OSPF Routed Access") межею ~1 000 маршрутів і повністю забороняє VRF-Lite та BGP. Якщо ядро передає в зону доступу 1 500+ корпоративних маршрутів без агрегації або зони Totally Stubby (`area X stub no-summary`), зайві маршрути тихо не інсталюються до придбання `Network Advantage`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як правильно розпланувати послідовність перемикання DHCP та SVI вночі під час вікна робіт, щоб клієнти не втратили оренду адрес і не потрапили у split-brain шлюзів?',
          a: 'За кілька днів зменшіть термін оренди DHCP до `2 годин`; заздалегідь створіть новий Access SVI (разом з `ip helper-address`) у стані `shutdown`; під час вікна переведіть HSRP SVI та L2-транки на Distribution у `shutdown`, зачекайте 5 секунд, увімкніть `no shutdown` на Access SVI й `/31` аплінках та перевірте `FULL` OSPF і єдиного власника `/24` на ядрі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на кожному L3-аплінку доступу варто поєднувати `ip ospf network point-to-point`, `passive-interface default` і `prefix-suppression`?',
          a: 'Режим `point-to-point` на лінках `/31` скасовує 40-секундне очікування DR/BDR і прибирає зайві Type-2 LSA; `passive-interface default` унеможливлює несанкціоноване встановлення OSPF-сусідства на клієнтських SVI; а `prefix-suppression` очищає таблиці RIB/FIB ядра від сотень транзитних `/31` підмереж.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Міграція комутатора доступу з двома аплінками від Rapid-PVST+ та HSRP до L3 Routed Access',
        objectives: [
          'Замінити L2-транк і HSRP SVI на розподілі парою `/31` маршрутизованих аплінків OSPF P2P + BFD ECMP.',
          'Перевірити стримання таблиці маршрутизації режимом Totally Stubby (`area 10 stub no-summary`).'
        ],
        steps: [
          'Переконайтеся у звʼязності хоста доступу через початковий L2-транк і HSRP на Distribution (`VLAN 110`).',
          'Переведіть `Vlan110` SVI на Distribution у `shutdown`, переконфігуруйте обидва аплінки на `ACC-1` і `DIST-1/2` у `no switchport` `/31` з `ip ospf network point-to-point` і `bfd interval 100 min_rx 100 multiplier 3`.',
          'Увімкніть `Vlan110` SVI на `ACC-1`, перевірте `show ip ospf neighbor` (`FULL/ -`), `show bfd neighbors` (`Up`) та активне дводільне балансування ECMP.'
        ]
      }
    },
    {
      title: 'Migracja rdzenia/dystrybucji kampusu ze STP na Layer 3 Routed Access bez przerywania produkcyjnych VLAN',
      designBrief:
        'Przeprowadź przewidywalną migrację z trunków L2 STP i bram HSRP na Layer 3 Routed Access (`no switchport` ECMP + OSPF/BFD) — uwzględniając limity licencji Network Essentials, przekazanie bram DHCP/SVI oraz zależności L2.',
      overview:
        'Tradycyjne kampusowe topologie dystrybucyjne Layer 2 przepuszczają trunki każdej szafy dostępowej IDF przez Spanning Tree (`Rapid-PVST+`/`MSTP`) oraz centralne bramy HSRP/VRRP — blokując 50% kosztownych uplinków nadmiarowych, wystawiając budynki na burze broadcastowe i wymuszając czyszczenie MAC przy każdym STP TCN. Migracja do Layer 3 Routed Access sprowadza granicę L3 bezpośrednio na każdy stos dostępowy (`Catalyst 9300`), zamieniając oba uplinki w aktywne porty trasowane `/31` (`no switchport`) z OSPF (`ip ospf network point-to-point`) + BFD + ECMP. Wdrożenia w sieciach zastanych zawodzą jednak gwałtownie, gdy architekci przeoczą trzy wymogi: limit ~1000 tras OSPF w licencji Catalyst 9300 `Network Essentials`, stare urządzenia polegające na rozciągniętej podsieci L2 między szafami oraz wyścig ARP/DHCP podczas przenoszenia bramy SVI.',
      keyConcepts: [
        {
          term: 'Eliminacja blokad STP i pełne ECMP dzięki `no switchport`',
          detail:
            'Zamiana łączy Distribution-Access ze `switchport trunk` na trasowane interfejsy `/31` (`no switchport`) całkowicie usuwa Spanning Tree z uplinków szafowych. Oba łącza 10G/25G pracują jednocześnie jako aktywne ścieżki ECMP (`maximum-paths 4`) z subsekundową zbieżnością BFD + OSPF LFA/TI-LFA zamiast 2–30-sekundowych timerów STP/HSRP.'
        },
        {
          term: 'Granica licencyjna Catalyst 9300 (`Network Essentials` vs `Network Advantage`)',
          detail:
            'Przed zaprojektowaniem Routed Access sprawdź `show license summary`! Licencja Catalyst 9200/9300 `Network Essentials` obsługuje OSPF Routed Access w ograniczonym zakresie (~1000 tras dynamicznych i proste topologie pojedyncze/stub), podczas gdy pełna skala OSPF, `VRF-Lite`, BGP, EIGRP, IS-IS oraz EVPN/SDA wymagają licencji `Network Advantage`.'
        },
        {
          term: 'Izolacja domen rozgłoszeniowych i audyt starych zależności L2',
          detail:
            'W Routed Access VLAN 10 na IDF-1 i VLAN 10 na IDF-2 MUSZĄ stać się odrębnymi podsieciami L3 (`10.10.11.0/24` vs `10.10.12.0/24`) — ruch rozgłoszeniowy L2 nie przechodzi przez trasowane uplinki! Przed cięciem zweryfikuj systemy BMS, drukarki, usługi `mDNS` i kontrolery dostępu pod kątem ukrytych wymagań wspólnej domeny L2.'
        },
        {
          term: 'Sekwencja przejęcia bramy SVI i DHCP (brak split-brain dwóch bram)',
          detail:
            'Nigdy nie utrzymuj aktywnych `up/up` interfejsów SVI tej samej podsieci jednocześnie na Distribution (HSRP) i Access (`C9300`) — podwójna brama powoduje zatrucie ARP i gubienie połowy pakietów. Obniż dzierżawę DHCP (`8d -> 2h`) na 10 dni przed zmianą, przygotuj SVI dostępowe w `shutdown` z `ip helper-address`, migruj po jednej podsieci szafy, wyłącz SVI na dystrybucji, podnieś SVI dostępowe i potwierdź rozgłoszenie `/24` w OSPF.'
        },
        {
          term: 'Etapowane cięcie dwóch uplinków (drugi uplink trasowany podczas opróżniania pierwszego)',
          detail:
            'W szafach, gdzie sieci VLAN mają już unikalne podsieci, można wcześniej przełączyć jeden uplink (`Twe1/0/2`) w tryb trasowany `/31` i przetestować zbieżność OSPF + BFD z Core/Dist JESZCZE PRZED zamknięciem ostatniego trunka L2 (`Twe1/0/1`) i przeniesieniem bramy SVI w dół.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wyjaśnij, dlaczego Routed Access poprawia naraz stabilność i wykorzystanie pasma: pętle STP na uplinkach stają się fizycznie niemożliwe (zastępuje je TTL i bezpętlowy graf IGP), domena awarii kurczy się do pojedynczego stosu szafowego, a oba uplinki dystrybucyjne przenoszą ruch równolegle przez ECMP. Uczciwie wskaż warunek: każda szafa wymaga osobnych podsieci (lub nakładki VXLAN EVPN, jeśli mobilność L2 między budynkami jest bezwzględnie konieczna).',
        'Warunki wstępne: potwierdź `Network Advantage` (lub zmieszczenie się w limicie 1000 tras Essentials), obniż czasy dzierżaw DHCP (`2h`) w migrowanych zakresach, zinwentaryzuj urządzenia ze statycznymi IP, przypisz deterministyczne `/31` na uplinki i `/24` dla podsieci szaf oraz skonfiguruj `passive-interface default` + `auto-cost reference-bandwidth 100000` na każdym węźle OSPF.',
        'Ograniczenia platformy: Catalyst 9300 `Network Essentials` narzuca limit ~1000 tras OSPF i wyłącza `VRF-Lite` oraz BGP — przekroczenie limitu powoduje ciche pomijanie tras w RIB/FIB. Wszystkie modele Catalyst 9200/9300/9500 wspierają `no switchport` i sprzętowy BFD (`bfd interval 100 min_rx 100 multiplier 3`), choć należy pilnować zachowania `bfd` ze `stackwise` przy przeładowaniach.',
        'Ostrzeżenie o ryzyku operacyjnym: próba cięcia podsieci (`10.10.20.0/24`) rozciągniętej między dwoma szafami przecina ją w poprzek granicą L3 — hosty w obrębie jednego `/24` przestają się widzieć i rozgłaszają sprzeczne prefiksy do OSPF! Równie groźne jest zapomnienie `ip helper-address` na nowym SVI dostępowym, co odcina od DHCP punkty dostępowe i stacje robocze.',
        'Deterministyczny rollback: pozostaw stare SVI dystrybucyjne i konfigurację HSRP w stanie `shutdown` (nie usunięte!) podczas okna serwisowego oraz zachowaj gotowy szablon trunka L2. Jeśli stary system BMS/OT przestanie działać bez rozciągnięcia L2, wyłącz (`shutdown`) SVI dostępowe, podnieś (`no shutdown`) SVI dystrybucyjne i przywróć port-channel L2 w mniej niż 3 minuty.'
      ],
      cliTitles: [
        'Szablon L3 Routed Access dla stosu Catalyst 9300 (OSPF + BFD + Passive Access)',
        'Audyt licencji/STP przed cięciem oraz weryfikacja ECMP po migracji + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip ospf neighbor` potwierdza stan `FULL/ -` (bez czekania na DR/BDR na łączach P2P) na obu portach `Twe1/0/1` i `Twe2/0/1`, `show bfd neighbors` raportuje stan `Up`, a `show ip route 10.200.10.0` potwierdza aktywne dwutorowe równoważenie ECMP przy zamknięciu Spanning Tree wyłącznie do portów brzegowych `Vlan110`.',
      comparisonTable: {
        title: 'Porównanie dystrybucji L2 (STP + HSRP) i L3 Routed Access',
        headers: ['Wymiar projektowy', 'Tradycyjny dostęp L2 (STP + HSRP)', 'L3 Routed Access (`no switchport` + OSPF)', 'Warunek migracji'],
        rows: [
          ['Wykorzystanie uplinków', '50% zablokowane przez alternatywny port STP (bez vPC/SVL)', '100% Active-Active ECMP na wszystkich uplinkach', 'Unikalne `/31` na każdy uplink'],
          ['Czas zbieżności awarii', '1–3 s RSTP / timery HSRP + czyszczenie MAC TCN', '<150–300 ms BFD + OSPF / <50 ms IP-FRR', 'Włącz `bfd` + `ospf network point-to-point`'],
          ['Zasięg awarii rozgłoszeniowej', 'Całe piętro/budynek dla danego VLAN', 'Zamknięty w pojedynczym stosie szafowym', 'Osobne podsieci `/24` per szafa (bez dzielenia VLAN)'],
          ['Wymagana licencja IOS-XE', 'Network Essentials', 'Essentials (<=1K tras OSPF) / Advantage (VRF/BGP)', 'Sprawdź `show license summary` przed zakupem'],
          ['Rozciąganie L2 między szafami', 'Natywny trunk Ethernet VLAN', 'Nieobsługiwane natywnie (wymaga EVPN/VXLAN)', 'Przenumeruj lub przenieś stare serwery L2/BMS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po przełączeniu VLAN 110 w szafie `IDF-1` na trasowane SVI dostępowe laptopy dostają IP, lecz połowa nie ma dostępu do serwerów DC (`10.200.10.0/24`) przez 20 minut',
          causes: [
            'Stare `Vlan110` SVI pozostało `up/up` (lub aktywne w HSRP) na `DIST-02`, gdy `IDF-1` podniosło już `10.11.10.1/24` — wywołując duplikację ARP bramy i sprzeczne rozgłoszenia OSPF.',
            'Przełączniki dystrybucyjne utrzymują przestarzałą trasę connected `/24` na porzuconym porcie L2.'
          ],
          resolution: [
            'Natychmiast uruchom `show ip route 10.11.10.0` na rdzeniu, upewniając się, że TYLKO `IDF-1` ogłasza `10.11.10.0/24`, i wyłącz (`shutdown`) stare `Vlan110` SVI na `DIST-01` i `DIST-02`.',
            'Wykonaj `clear arp-cache` na `IDF-1`, aby przyspieszyć odświeżenie wpisów ARP po stronie stacji.'
          ]
        },
        {
          symptom:
            'Przełącznik Catalyst 9300 z licencją `Network Essentials` przestaje instalować nowe trasy rdzenia i oddziałów (`O`/`O IA`) w połowie wdrożenia L3 Routed Access',
          causes: [
            'Licencja `Network Essentials` na Catalyst 9300 nakłada sufit ~1000 tras dynamicznych OSPF (i wyłącza multi-VRF OSPF).',
            'Przełączniki rdzeniowe wprowadziły do obszaru dostępowego ponad tysiąc tras korporacyjnych/BGP bez sumaryzacji ABR lub trybu Totally Stubby.'
          ],
          resolution: [
            'Zweryfikuj `show license summary` oraz `show ip route summary` na stosie dostępowym.',
            'Wdróż `area 10 stub no-summary` (Totally Stubby) na ABR dystrybucji i stosach dostępowych, ograniczając pamięć `C9300` do lokalnych podsieci i jednej trasy `0.0.0.0/0`, albo podnieś licencję do `Network Advantage`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nie można migrować do L3 Routed Access po jednej szafie w weekend pojedynczego rozciągniętego VLAN (`VLAN 20`, `10.20.0.0/24` w 6 szafach) bez zmiany adresacji IP?',
          a: 'L3 Routed Access likwiduje trunki L2 między szafami a dystrybucją, zamieniając każdą szafę w izolowaną domenę rozgłoszeniową wymagającą własnej podsieci L3. Jeśli dwie szafy utrzymają `10.20.0.0/24` za trasowanymi uplinkami, OSPF wstrzyknie sprzeczne prefiksy `/24` z dwóch przełączników, a hosty w tej samej `/24` nie rozwiążą ARP przez granicę L3.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ograniczenie licencyjne zaskakuje zespoły podczas konwersji szaf Catalyst 9300 ze STP L2 na OSPF Routed Access?',
          a: 'Catalyst 9300 `Network Essentials` ogranicza OSPF („OSPF Routed Access”) do ok. 1000 tras i wyklucza VRF-Lite oraz BGP. Jeśli rdzeń wpuszcza do obszaru dostępowego ponad 1500 tras korporacyjnych bez sumaryzacji lub Totally Stubby (`area X stub no-summary`), nadmiarowe trasy po cichu nie wchodzą do tablicy aż do aktualizacji licencji do `Network Advantage`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ułożyć kolejność cięcia DHCP i SVI w oknie serwisowym, aby klienci nie stracili dzierżaw ani nie doświadczyli split-brain bram domyślnych?',
          a: 'Na kilka dni wcześniej skróć dzierżawy DHCP do `2 godzin`; przygotuj nowe SVI dostępowe (z `ip helper-address`) w stanie `shutdown`; w oknie serwisowym wyłącz (`shutdown`) SVI HSRP i trunki L2 na dystrybucji, odczekaj 5 sekund, podnieś (`no shutdown`) SVI dostępowe oraz uplinki `/31` i zweryfikuj `FULL` OSPF wraz z jednym źródłem `/24` na rdzeniu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego na każdym trasowanym uplinku dostępowym należy jednocześnie konfigurować `ip ospf network point-to-point`, `passive-interface default` oraz `prefix-suppression`?',
          a: 'Tryb `point-to-point` na łączach `/31` pomija 40-sekundowy timer oczekiwania DR/BDR i eliminuje zbędne LSA Type-2; `passive-interface default` chroni przed przypadkowym nawiązaniem sąsiedztwa OSPF na portach użytkowników; a `prefix-suppression` odciąża RIB/FIB rdzenia z setek tranzytowych podsieci `/31`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Migracja przełącznika dostępowego z dwoma uplinkami z Rapid-PVST+ i HSRP na L3 Routed Access',
        objectives: [
          'Zastąpić trunk L2 i HSRP SVI na dystrybucji parą trasowanych uplinków `/31` OSPF P2P + BFD ECMP.',
          'Zweryfikować ograniczenie tablicy tras przez Totally Stubby (`area 10 stub no-summary`).'
        ],
        steps: [
          'Potwierdź łączność hosta przez początkowy trunk L2 i HSRP na dystrybucji (`VLAN 110`).',
          'Wyłącz (`shutdown`) `Vlan110` SVI na dystrybucji, przestaw oba uplinki na `ACC-1` i `DIST-1/2` na `no switchport` `/31` z `ip ospf network point-to-point` oraz `bfd interval 100 min_rx 100 multiplier 3`.',
          'Podnieś `Vlan110` SVI na `ACC-1`, zweryfikuj `show ip ospf neighbor` (`FULL/ -`), `show bfd neighbors` (`Up`) oraz aktywne równoważenie ECMP na obu łączach.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. rt-blackhole-asymmetry-triage
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-blackhole-asymmetry-triage',
    {
      title: 'Діагностика асиметричної маршрутизації, тихих чорних дір і неоптимального транзиту через CEF, Traceroute та NetFlow',
      designBrief:
        'Методично локалізуйте тихі чорні діри, дропи окремих лінків ECMP, асиметрію через stateful-фаєрволи та регіональні петлі-гаки за допомогою двонапрямного traceroute, `show ip cef exact-route`, апаратних перевірок узгодженості, Flexible NetFlow та EPC.',
      overview:
        'Коли користувачі скаржаться: «половина вебсесій зависає по тайм-ауту, або резервне копіювання між серверами у Варшаві ходить через Франкфурт із затримкою 80 мс», звичайний `ping` зазвичай звітує 100% успіху й збиває команду з правильного сліду. Втрати пакетів і зайва затримка в корпоративному ядрі найчастіше походять із чотирьох джерел: часткова чорна діра в ECMP (коли несправний 1 із 4 лінків), асиметричне проходження через stateful-фаєрволи (`SYN` іде через FW-A, `SYN-ACK` повертається через FW-B і тихо дропається), розбіжність між RIB площини керування та FIB в ASIC, або відсутність summary-маршрутів `Null0`, що запускає петлі. Старші інженери замінюють сліпі правки метрик чотирикроковим тріажем: двонапрямний `traceroute` із фіксованим джерелом, `show ip cef exact-route`, аудит кортежів у Flexible NetFlow та точковий перехват пакетів через `EPC`.',
      keyConcepts: [
        {
          term: 'Двонапрямний `traceroute` та сліпота щодо окремого лінку ECMP',
          detail:
            'Односторонній `traceroute` показує ЛИШЕ *вхідні* IP-адреси хопів на прямому шляху — і НІЧОГО не каже про зворотний шлях (`ICMP TTL Exceeded` повертається іншим маршрутом!). Ба більше, стандартний traceroute змінює порти UDP на кожному зонді, тому при падінні 1 із 4 шляхів ECMP виводить суперечливі зірочки `*`, не вказуючи точний проблемний лінк.'
        },
        {
          term: 'Локалізація чорної діри одного потоку командою `show ip cef exact-route`',
          detail:
            'Коли 25% або 50% потоків зависають поверх пучка ECMP, виконайте `show ip cef exact-route <src-ip> <dst-ip> <sport> <dport>` на IOS-XE, щоб визначити *точний* вихідний інтерфейс і суміжність за апаратним хешем проблемного потоку — після чого звірте `show adjacency` та лічильники помилок саме на цьому лінку.'
        },
        {
          term: 'Сигнатури асиметрії через stateful-фаєрвол та uRPF',
          detail:
            'У топологіях з незалежними або активними/резервними вузлами вихідний `SYN` крізь Firewall-1 створює стан лише на Firewall-1; якщо асиметрична вартість OSPF чи BGP MED повертає `SYN-ACK` через Firewall-2 (або інтерфейс зі Strict uRPF), Firewall-2 тихо відкидає не-SYN пакет. Шукайте однобічні потоки у Flexible NetFlow (`show flow monitor`), де вхід фіксується на Router-A, а зворотний маршрут прямує через Router-B.'
        },
        {
          term: 'Неоптимальний транзит-тромбон і ознаки відсутності `Null0`',
          detail:
            'Коли філія анонсує `/24` через ЦОД-1 (`E2 20`) і втрачає агрегат `/16` із `Null0` на ЦОД-2, звернення до неіснуючих адрес у `/16` починають відбиватися туди-сюди між ЦОД-1 і ЦОД-2 за маршрутом `0.0.0.0/0` до `TTL=0` — проявляючись у `traceroute` як зациклена пара хопів (`10.1.0.1 -> 10.1.0.2 -> 10.1.0.1`).'
        },
        {
          term: 'Безінвазивний доказ через Flexible NetFlow та Embedded Packet Capture (`EPC`)',
          detail:
            'Flexible NetFlow (`flow record` із полями `interface input`, `interface output`, `ipv4 src/dst`, `transport ports`, `bytes`) наживо виявляє асиметрію інтерфейсів із мінімальним навантаженням, а `monitor capture` (`EPC` на Cat9K/Cat8K) знімає точні кадри в памʼяті маршрутизатора, доводячи, чи залишив пакет пристрій.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: подайте структуровану лійку тріажу: (1) відтворення з точним 5-кортежем (`src`, `dst`, `proto`, `sport`, `dport`) і двонапрямним `traceroute source <if>`, (2) перевірка паритету площин через `show ip route`, `show ip cef exact-route` та `show consistency-checker l3 ipv4`, (3) підтвердження симетрії на міжмережевих екранах через Flexible NetFlow (`input/output` інтерфейси), (4) захоплення живих пакетів через звужений `EPC` або Cat8K `debug platform packet-trace` до будь-якої зміни метрик.',
        'Передумови: синхронізуйте NTP на всіх маршрутизаторах, фаєрволах і колекторах NetFlow; переконайтеся, що обмеження ICMP на інтерфейсах керування не спотворює результати `traceroute`; перевірте наявність місця у flash (`>=50 MB`) перед записом `EPC`.',
        'Обмеження платформи: `EPC` (`monitor capture`) на Catalyst 9300/9500 перехоплює транзитні кадри шляхом копіювання/punt на буфер CPU — ЗАВЖДИ додавайте вузький ACL (`match ipv4 <host/32> <host/32>`) і жорстке обмеження (`limit duration 30 packets 1000`)! Нефільтрований EPC на ядрі 10G/100G миттєво перевантажить черги `punt` на CPU.',
        'Попередження про операційний ризик: спроба «полагодити» асиметричну чорну діру навмання через зниження вартості OSPF чи додавання статичних `/32` маршрутів без виявлення першопричини приховує міжсайтові петлі та часто спричиняє нову чорну діру в сусідньому VLAN або зриває конвергенцію.',
        'Детермінований відкат: зупиніть і видаліть активні захоплення (`monitor capture CAP1 stop`, `no monitor capture CAP1`), приберіть тимчасові фільтри `packet-trace` (`no debug platform packet-trace`) та за потреби відкотіть точкову правку метрик за збереженим diff до змін.'
      ],
      cliTitles: [
        'Монітор асиметрії Flexible NetFlow і безпечно обмежений перехват EPC',
        'Багатоплощинна CLI-ізоляція чорної діри + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip cef exact-route` спрямовує вихідний потік `(10.40.20.15:54120 -> 172.16.50.80:443)` на `Te1/0/2` (шлях Firewall-1), тоді як `show flow monitor MON-ASYM-AUDIT` доводить, що зворотні пакети надходять через `Te1/0/5` (шлях Firewall-2) і відкидаються асиметрично, чітко ізолюючи розрив симетрії без здогадок.',
      comparisonTable: {
        title: 'Інструменти тріажу маршрутизації: що доводить кожен і де його сліпа зона',
        headers: ['Інструмент діагностики', 'Що доводить беззаперечно', 'Критична сліпа зона', 'Правило безпеки в продакшні'],
        rows: [
          ['`traceroute` (односторонній)', 'Прямий ланцюжок хопів і RTT', 'Приховує зворотний шлях і маскує збої в ECMP', 'Завжди запускайте з ОБОХ кінців (`source` зафіксовано)'],
          ['`show ip cef exact-route`', 'Точний лінк ECMP та суміжність для 5-кортежу', 'Стан таблиці FIB, а не фактична оптика/порт', 'Доповнюйте `show consistency-checker l3 ipv4`'],
          ['Flexible NetFlow (`MON-ASYM`)', 'Реальні інтерфейси входу й виходу кожного потоку', 'Агрегація кешу має затримку ~60 с', 'Фіксуйте обидва поля `input` та `output`'],
          ['`EPC` (`monitor capture`)', 'Побайтове прибуття/відправлення кадру', 'Копіює збіги на CPU комутатора', 'Обовʼязкові ACL `/32` + ліміт `limit packets`'],
          ['Cat8K `packet-trace`', 'Точна причина дропу по фічах у QFP', 'Лише для Cat8000 / ASR1000 (не Cat9K UADP)', 'Вузький IP-фільтр і вимкнення одразу після тесту']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '50% HTTP-клієнтів не можуть відкрити внутрішній портал ERP (`TCP 443`), хоча `ping 172.16.50.80` із комутатора ядра проходить на 100%',
          causes: [
            'Один із двох лінків ECMP (`Te1/0/2`) веде до порту або фаєрвола з тихими дропами L1/MAC/ACL, або спрямовує вихідний потік на `FW-1`, а зворотний приймає через `FW-2`.',
            'ICMP-пінги з loopback ядра хешуються на справний `Te1/0/1`, приховуючи чорну діру на `Te1/0/2`.'
          ],
          resolution: [
            'Виконайте `show ip cef exact-route <client> <server> <sport> 443` для проблемних і вдалих сесій, щоб привʼязати збої виключно до `Te1/0/2`.',
            'Перевірте `show interface Te1/0/2`, `show adjacency Te1/0/2 detail` і відповідність `input/output` у NetFlow; вирівняйте метрики/MED або ізолюйте несправний лінк.'
          ]
        },
        {
          symptom:
            'Трафік між двома регіональними кампусами (`10.30.0.0/16` у Варшаві та `10.40.0.0/16` у Кракові) раптово підскочив із 6 мс до 85 мс без жодних логів падіння лінків',
          causes: [
            'Зниклий конкретний `/24` на прямому MPLS/SD-WAN-хабі змусив один із регіонів скористатися ширшим `/16` або `0.0.0.0/0`, оголошеним через центральний шлюз у Франкфурті.',
            'Асиметрична метрика редистрибуції OSPF `E1` проти `E2` або перевизначення BGP `Local-Preference`.'
          ],
          resolution: [
            'Запустіть двонапрямний `traceroute` із варшавського джерела в Краків і навпаки, щоб визначити, який бік робить гак через Франкфурт.',
            'Перевірте `show ip route <prefix>` і `show ip bgp <prefix>` на регіональному вузлі, відновлюючи локальний анонс чи коректні метрики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому односторонній `traceroute` від Клієнта A до Сервера B може показувати бездоганні затримки 1 мс, а зʼєднання однаково рветься через асиметрію або фаєрвол?',
          a: '`traceroute` відображає виключно *прямий* шлях L3, збираючи відповіді ICMP Time Exceeded від проміжних маршрутизаторів. Навіть якщо прямий шлях ідеальний аж до сервера, *зворотні* пакети Сервера B (`SYN-ACK`) можуть іти геть іншим асиметричним WAN-каналом через другий stateful-фаєрвол, який їх мовчки відкидає.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли 1 із 4 лінків ECMP тихо губить пакети на ядрі Catalyst 9500, як за 30 секунд виявити збійний лінк без вимикання портів навмання?',
          a: 'Візьміть 5-кортеж проблемної та успішної сесій (`src-ip`, `dst-ip`, `sport`, `dport`) і виконайте `show ip cef exact-route <src> <dst> <sport> <dport>` для обох. Якщо всі збійні потоки хешуються на `TenGigabitEthernet1/0/3`, а робочі — на `1/0/1`, `1/0/2` і `1/0/4`, негайно перевіряйте апаратну суміжність, DOM оптики та `consistency-checker` саме на `1/0/3`.',
          difficulty: 'Principal'
        },
        {
          q: 'Що робить одночасний запис `interface input` та `interface output` у правилі Flexible NetFlow незамінним доказом при пошуку stateful-асиметрії?',
          a: 'Поєднання `IPV4 SRC/DST`, `TRNS SRC/DST`, `INTF INPUT` та `INTF OUTPUT` у єдиній таблиці потоків миттєво показує, чи прямі пакети входять на `Te1/0/10` і виходять через `Te1/0/2` (`FW-1`), тоді як зворотні `(DST->SRC)` прибувають через `Te1/0/5` (`FW-2`) — або викриває `INTF OUTPUT = Null0` при тихому відкиданні.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженер НІКОЛИ не повинен запускати нефільтрований `monitor capture` (`EPC`) на завантаженому 100G-ядрі Catalyst 9500?',
          a: 'На комутаторах Catalyst 9000 `EPC` захоплює транзитні кадри площини даних шляхом їхнього копіювання/перенаправлення (`punt`) у буфер CPU. Запуск `match any` на багатогігабітному аплінку миттєво забиває черги punt до CPU, зриває полісери CoPP і викликає падіння сусідств OSPF/BGP/STP — завжди обмежуйте EPC вузьким ACL за парою хостів і `limit duration 30 packets 500`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція змодельованого асиметричного дропу фаєрвола та чорної діри на одному лінку ECMP',
        objectives: [
          'Використати `show ip cef exact-route` для привʼязки збійного 5-кортежу до одного несправного лінку ECMP.',
          'Налаштувати монітор `Flexible NetFlow` і безпечно обмежений перехват `EPC`.'
        ],
        steps: [
          'Підніміть 2-шляховий ECMP між `CORE-1` і `DIST-1/2` (`Te1/0/1` та `Te1/0/2`) і повісьте тихий drop ACL на один шлях (`Te1/0/2`), імітуючи прихований обрив.',
          'Перевірте кілька портів L4, доки один не впаде, а потім запустіть `show ip cef exact-route <src> <dst> <sport> <dport>`, підтверджуючи, що збійний 5-кортеж вказує на `Te1/0/2`.',
          'Налаштуйте `flow monitor` із фіксацією `(src, dst, ports, input, output)` і точковий `monitor capture` (`limit packets 100`), щоб зафіксувати асиметрію або відсутність виходу.'
        ]
      }
    },
    {
      title: 'Diagnostyka routingu asymetrycznego, cichych czarnych dziur i nieoptymalnego tranzytu przez CEF, Traceroute i NetFlow',
      designBrief:
        'Metodycznie lokalizuj ciche czarne dziury, wybiórcze straty na łączach ECMP, asymetrię zapór stanowych oraz regionalne pętle objazdowe przy użyciu dwukierunkowego traceroute, `show ip cef exact-route`, kontrolerów spójności sprzętowej, Flexible NetFlow i EPC.',
      overview:
        'Gdy użytkownicy zgłaszają: „połowa sesji HTTP zawiesza się po czasie, albo backup między serwerami w Warszawie krąży przez Frankfurt z opóźnieniem 80 ms”, zwykły `ping` często wykazuje 100% skuteczności i myli zespoły. Utrata pakietów lub nadmiarowa latencja w rdzeniu korporacyjnym wynika zazwyczaj z jednego z czterech mechanizmów: częściowej czarnej dziury ECMP (uszkodzone 1 z 4 łączy), asymetrii na zaporach stanowych (`SYN` przechodzi przez FW-A, `SYN-ACK` wraca przez FW-B i ginie po cichu), rozbieżności między RIB w warstwie sterowania a FIB w ASIC albo braku tras odrzucających `Null0` dla sumaryzacji. Starsi inżynierowie zastępują ślepe zmiany metryk czterostopniowym triażem: dwukierunkowym `traceroute` z przypiętym źródłem, `show ip cef exact-route`, weryfikacją krotek w Flexible NetFlow oraz zawężonym przechwytem `EPC`.',
      keyConcepts: [
        {
          term: 'Dwukierunkowy `traceroute` oraz ślepota na pojedyncze łącze ECMP',
          detail:
            'Jednostronny `traceroute` pokazuje WYŁĄCZNIE *wejściowe* adresy IP kolejnych skoków na drodze tam — i NIE mówi NIC o ścieżce powrotnej (`ICMP TTL Exceeded` wraca niezależnie!). Co więcej, klasyczny traceroute zmienia porty UDP na każdej sondzie, więc przy awarii 1 z 4 łączy ECMP wypisuje mylące gwiazdki `*`, zamiast wskazać konkretny uszkodzony port.'
        },
        {
          term: 'Wskazywanie czarnej dziury jednego przepływu przez `show ip cef exact-route`',
          detail:
            'Gdy 25% lub 50% przepływów zamiera nad wiązką ECMP, wykonaj `show ip cef exact-route <src-ip> <dst-ip> <sport> <dport>` w IOS-XE, aby wyznaczyć *dokładny* interfejs wyjściowy i sąsiedztwo wybrane przez sprzętowy hasz dla zablokowanej sesji — po czym sprawdź `show adjacency` i liczniki błędów właśnie tego łącza.'
        },
        {
          term: 'Sygnatury asymetrii zapór stanowych oraz uRPF',
          detail:
            'W architekturach active/standby lub niezależnych brzegów wychodzący `SYN` przez Firewall-1 otwiera stan wyłącznie na Firewall-1; jeśli asymetryczny koszt OSPF albo BGP MED zwraca `SYN-ACK` przez Firewall-2 (lub interfejs ze Strict uRPF), Firewall-2 po cichu odrzuca pakiet bez flagi SYN. Szukaj jednostronnych wpisów w Flexible NetFlow (`show flow monitor`), gdzie ruch wpływa na Router-A, lecz wraca przez Router-B.'
        },
        {
          term: 'Nieoptymalny tranzyt-puzon oraz oznaki braku strażnika `Null0`',
          detail:
            'Gdy oddział rozgłasza `/24` przez DC-1 (`E2 20`) i traci zbiorczą trasę `/16` z `Null0` na DC-2, pakiety do nieprzydzielonych adresów w `/16` odbijają się tam i z powrotem między DC-1 i DC-2 trasą `0.0.0.0/0` aż do `TTL=0` — widoczne w `traceroute` jako zapętlona para skoków (`10.1.0.1 -> 10.1.0.2 -> 10.1.0.1`).'
        },
        {
          term: 'Nieinwazyjny dowód dzięki Flexible NetFlow i Embedded Packet Capture (`EPC`)',
          detail:
            'Flexible NetFlow (`flow record` z `interface input`, `interface output`, `ipv4 src/dst`, `transport ports`, `bytes`) na żywo ujawnia asymetrię interfejsów przy minimalnym narzucie, natomiast `monitor capture` (`EPC` na Cat9K/Cat8K) zapisuje dokładne ramki w pamięci routera, dowodząc, czy pakiet faktycznie opuścił urządzenie.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw uporządkowany lejek diagnostyczny: (1) odtworzenie dokładnej piątki (`src`, `dst`, `proto`, `sport`, `dport`) i dwukierunkowy `traceroute source <if>`, (2) porównanie płaszczyzn przez `show ip route`, `show ip cef exact-route` oraz `show consistency-checker l3 ipv4`, (3) weryfikacja symetrii na zaporach przez Flexible NetFlow (interfejsy `input/output`), (4) przechwyt pakietów przez zawężony `EPC` lub Cat8K `debug platform packet-trace` przed jakąkolwiek zmianą metryk.',
        'Warunki wstępne: zsynchronizuj NTP na wszystkich routerach, zaporach i kolektorach NetFlow; upewnij się, że limitowanie ICMP na interfejsach zarządzania nie zafałszowuje gwiazdek `*` w traceroute; zweryfikuj wolne miejsce we flash (`>=50 MB`) przed eksportem `EPC`.',
        'Ograniczenia platformy: `EPC` (`monitor capture`) na Catalyst 9300/9500 przechwytuje ruch tranzytowy przez kopiowanie/punt dopasowanych ramek do bufora CPU — ZAWSZE stosuj wąską listę ACL (`match ipv4 <host/32> <host/32>`) i limit (`limit duration 30 packets 1000`)! Niefiltrowany EPC na rdzeniu 10G/100G natychmiast wysyci kolejki `punt` procesora.',
        'Ostrzeżenie o ryzyku operacyjnym: „naprawianie” asymetrycznej czarnej dziury pochopnym obniżeniem kosztu OSPF lub dopisaniem statycznych `/32` bez poznania przyczyny źródłowej maskuje pętle międzylokalizacyjne i często wywołuje wtórną czarną dziurę w sąsiednim VLAN lub psuje zbieżność awaryjną.',
        'Deterministyczny rollback: zatrzymaj i skasuj aktywne przechwyty (`monitor capture CAP1 stop`, `no monitor capture CAP1`), usuń tymczasowe filtry `packet-trace` (`no debug platform packet-trace`) i cofnij ewentualną punktową korektę metryk na podstawie zapisanego diffu przed zmianą.'
      ],
      cliTitles: [
        'Monitor asymetrii Flexible NetFlow oraz bezpiecznie zawężony przechwyt EPC',
        'Wieloplanowa izolacja czarnej dziury w CLI + symulowany wynik IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip cef exact-route` mapuje wychodzący przepływ `(10.40.20.15:54120 -> 172.16.50.80:443)` na `Te1/0/2` (ścieżka Firewall-1), natomiast `show flow monitor MON-ASYM-AUDIT` dowodzi, że ruch powrotny wpływa przez `Te1/0/5` (ścieżka Firewall-2) z odrzuceniami po drodze, bezbłędnie izolując asymetrię.',
      comparisonTable: {
        title: 'Narzędzia diagnostyki routingu: co dowodzą i gdzie są ślepe',
        headers: ['Narzędzie diagnostyczne', 'Co jednoznacznie dowodzi', 'Krytyczny martwy punkt', 'Zasada bezpieczeństwa w produkcji'],
        rows: [
          ['`traceroute` (jednostronny)', 'Sekwencja skoków w przód i opóźnienie', 'Ukrywa drogę powrotną i maskuje awarie ECMP', 'Zawsze uruchamiaj z OBU końców (`source` przypięte)'],
          ['`show ip cef exact-route`', 'Dokładny link ECMP i sąsiedztwo dla 5-krotki', 'Widok tablicy FIB, a nie fizyczna transmisja w kablu', 'Łącz z `show consistency-checker l3 ipv4`'],
          ['Flexible NetFlow (`MON-ASYM`)', 'Faktyczne interfejsy wejścia i wyjścia per sesja', 'Agregacja bufora opóźniona o ~60 s', 'Zbieraj oba pola `input` oraz `output`'],
          ['`EPC` (`monitor capture`)', 'Bajtowy dowód przybycia i wyjścia ramki', 'Przekierowuje dopasowane pakiety na CPU przełącznika', 'Obowiązkowe ACL `/32` + limit `limit packets`'],
          ['Cat8K `packet-trace`', 'Dokładna przyczyna odrzucenia per funkcja w QFP', 'Tylko Cat8000 / ASR1000 (nie Cat9K UADP)', 'Wąski filtr IP i wyłączenie natychmiast po teście']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '50% klientów HTTP nie może otworzyć wewnętrznego systemu ERP (`TCP 443`), choć `ping 172.16.50.80` z przełącznika rdzeniowego przechodzi w 100%',
          causes: [
            'Jedno z dwóch łączy ECMP (`Te1/0/2`) trafia na port lub zaporę z cichymi odrzuceniami L1/MAC/ACL albo kieruje ruch wychodzący do `FW-1`, podczas gdy powrót wchodzi przez `FW-2`.',
            'Pingi ICMP z loopbacka rdzenia haszują się na sprawne łącze `Te1/0/1`, ukrywając usterkę na `Te1/0/2`.'
          ],
          resolution: [
            'Uruchom `show ip cef exact-route <client> <server> <sport> 443` dla sesji zepsutych i działających, przypisując awarię wyłącznie do `Te1/0/2`.',
            'Sprawdź `show interface Te1/0/2`, `show adjacency Te1/0/2 detail` oraz zgodność `input/output` w NetFlow; skoryguj metryki/BGP MED albo odizoluj wadliwe łącze.'
          ]
        },
        {
          symptom:
            'Ruch między dwoma kampusami regionalnymi (`10.30.0.0/16` w Warszawie i `10.40.0.0/16` w Krakowie) skoczył nagle z 6 ms RTT do 85 ms bez żadnych alarmów upadku łącza',
          causes: [
            'Utracony węższy `/24` na bezpośrednim hubie MPLS/SD-WAN zmusił jeden region do dopasowania szerszej sumy `/16` lub `0.0.0.0/0` rozgłaszanej przez centralny wyłom we Frankfurcie.',
            'Asymetryczna metryka redystrybucji OSPF `E1` vs `E2` albo nadpisanie BGP `Local-Preference`.'
          ],
          resolution: [
            'Wykonaj dwukierunkowy `traceroute` ze źródła w Warszawie do Krakowa i odwrotnie, wskazując stronę robiącą pętlę przez Frankfurt.',
            'Zweryfikuj `show ip route <prefix>` i `show ip bgp <prefix>` na routerze objazdowym, przywracając lokalne rozgłoszenie lub poprawne metryki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego jednokierunkowy `traceroute` od Klienta A do Serwera B może pokazywać idealne 1 ms skoki, podczas gdy połączenie nadal zrywa się z powodu asymetrii lub zapory?',
          a: '`traceroute` bada wyłącznie ścieżkę *w przód* warstwy 3, zbierając komunikaty ICMP Time Exceeded z kolejnych routerów. Nawet gdy droga do serwera jest czysta i optymalna, pakiety *powrotne* z Serwera B (`SYN-ACK`) mogą iść zupełnie inną asymetryczną ścieżką WAN przez drugą zaporę stanową, która odrzuca je po cichu.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy 1 z 4 łączy ECMP po cichu gubi pakiety na rdzeniu Catalyst 9500, jak w 30 sekund wskażesz uszkodzone łącze bez wyłączania portów na ślepo?',
          a: 'Pobierz 5-krotkę niedziałającej oraz sprawnej sesji (`src-ip`, `dst-ip`, `sport`, `dport`) i uruchom `show ip cef exact-route <src> <dst> <sport> <dport>` dla obu. Jeśli wszystkie uszkodzone przepływy haszują się na `TenGigabitEthernet1/0/3`, a sprawne na `1/0/1`, `1/0/2` i `1/0/4`, natychmiast sprawdź na `1/0/3` sąsiedztwo sprzętowe, DOM optyki i `consistency-checker`.',
          difficulty: 'Principal'
        },
        {
          q: 'Co sprawia, że rejestrowanie zarówno `interface input`, jak i `interface output` w rekordzie Flexible NetFlow tak skutecznie demaskuje asymetrię stanową?',
          a: 'Zestawienie `IPV4 SRC/DST`, `TRNS SRC/DST`, `INTF INPUT` i `INTF OUTPUT` obok siebie dla aktywnych sesji natychmiast ujawnia, czy pakiety wychodzące wpadają na `Te1/0/10` i opuszczają router przez `Te1/0/2` (`FW-1`), podczas gdy zwrotne `(DST->SRC)` wracają na `Te1/0/5` (`FW-2`) — albo pokazuje wprost `INTF OUTPUT = Null0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynier NIGDY nie powinien uruchamiać niefiltrowanego `monitor capture` (`EPC`) na produkcyjnym rdzeniu 100G Catalyst 9500?',
          a: 'Na przełącznikach Catalyst 9000 `EPC` przechwytuje pakiety płaszczyzny danych przez kopiowanie/przekazywanie (`punt`) dopasowanego ruchu do buforów CPU. Uruchomienie `match any` na wielogigabitowym łączu zalewa kolejkę punt do procesora, uruchamia policery CoPP i zrywa legalne sesje OSPF/BGP/STP — zawsze ograniczaj EPC wąską listą ACL dla pary hostów oraz `limit duration 30 packets 500`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja symulowanego odrzucenia na zaporze asymetrycznej oraz czarnej dziury pojedynczego łącza ECMP',
        objectives: [
          'Wykorzystać `show ip cef exact-route` do powiązania zepsutej 5-krotki z jedną wadliwą ścieżką ECMP.',
          'Skonfigurować monitor `Flexible NetFlow` oraz bezpiecznie ograniczony przechwyt `EPC`.'
        ],
        steps: [
          'Zbuduj dwukierunkowy ECMP między `CORE-1` a `DIST-1/2` (`Te1/0/1` i `Te1/0/2`) oraz podepnij cichą listę ACL drop na jednym łączu (`Te1/0/2`), symulując częściową usterkę.',
          'Przetestuj kilka portów L4 aż jeden zawiedzie, po czym sprawdź przez `show ip cef exact-route <src> <dst> <sport> <dport>`, że uszkodzona 5-krotka trafia właśnie na `Te1/0/2`.',
          'Włącz `flow monitor` zbierający `(src, dst, ports, input, output)` oraz punktowy `monitor capture` (`limit packets 100`), aby potwierdzić brak wyjścia lub asymetrię powrotu.'
        ]
      }
    }
  );

  // =========================================================================
  // SUBCATEGORY 2: ADVANCED OSPFv2 & OSPFv3 ENTERPRISE ENGINEERING
  // =========================================================================

  // -------------------------------------------------------------------------
  // 8. rt-ospf-adjacency-fsm-mtu
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-adjacency-fsm-mtu',
    {
      title: 'Збої автомата станів OSPF (INIT/EXSTART/EXCHANGE), невідповідність MTU, типи мереж та автентифікація',
      designBrief:
        'Розшифруйте кожне зависання FSM сусідства OSPFv2 (`INIT`, `2-WAY`, `EXSTART`, `EXCHANGE`, `LOADING`), зрозумійте, чому розбіжність `Broadcast` проти `Point-to-Point` доходить до `FULL`, але не встановлює жодного маршруту, замініть костилі `mtu-ignore` і впровадьте HMAC-SHA-256.',
      overview:
        'Кожен стан сусіда OSPF є точною діагностичною підказкою, яка вказує на конкретний етап протоколу, що зазнав збою. Зависання в `INIT` свідчить про однобічну видимість Hello або асиметрію ACL/автентифікації; зависання всіх сусідів у `2-WAY` вказує, що всі мають `priority 0`; застрягання в `EXSTART`/`EXCHANGE` майже завжди викриває невідповідність IP MTU у заголовках Database Description (`DBD`) чи дубльований Router-ID; а зупинка в `LOADING` виявляє втрату або фрагментацію оновлень `LSU`. Ще підступнішою є класична виробнича пастка, коли одна сторона працює в стандартному режимі `Broadcast`, а інша — у `Point-to-Point`: обидва маршрутизатори досягають `FULL`, але маршрути не встановлюються взагалі, бо один чекає Type-2 Network LSA, який інший не генерує. Досконале знання переходів FSM, типів мереж та автентифікації `key chain` SHA-256 робить діагностику сусідств миттєвою.',
      keyConcepts: [
        {
          term: '7-становий автомат FSM OSPF як карта діагностики',
          detail:
            '`Down -> Attempt (NBMA) -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> Full`. Застрягання в `INIT`: однобічний дроп на L1/ACL (`224.0.0.5`) або наш RID відсутній у списку сусідів Hello партнера. Застрягання в `2-WAY`: норма між `DROTHER <-> DROTHER`; аварія, лише якщо всі поставили `priority 0`. Застрягання в `EXSTART`: зрив виборів Master/Slave DBD (невідповідність MTU або дублікат RID).'
        },
        {
          term: 'Чому `EXSTART` зривається на розбіжності IP MTU й чим небезпечний `ip ospf mtu-ignore`',
          detail:
            'На етапі `EXSTART` сусіди обмінюються початковими порожніми пакетами DBD із полем локального `Interface MTU` (`RFC 2328`). Якщо MTU сусіда перевищує локальний `ip mtu`, IOS-XE відхиляє DBD і зациклюється (`EXSTART` -> `DOWN`). Команда `ip ospf mtu-ignore` обходить ЛИШЕ цю початкову перевірку заголовка DBD — подальші багатозаписні пакети `LSU` однаково роздуваються до MTU і тихо гинуть у вузькому каналі!'
        },
        {
          term: 'Типи мереж OSPF та пастка `Broadcast` проти `Point-to-Point` у стані `FULL` без маршрутів',
          detail:
            '`Broadcast` (`10s/40s`, обирає DR/BDR) і `Point-to-Point` (`10s/40s`, без DR/BDR) мають тотожні таймери Hello/Dead! Через це при невідповідності `Broadcast` на Router-A і `Point-to-Point` на Router-B сусідство спокійно доходить до `FULL`! Проте Router-A описує сегмент як транзит із посиланням на Type-2 Network LSA від DR, а Router-B будує чистий P2P-лінк без Type-2 LSA — граф SPF розривається і відкидає всі маршрути.'
        },
        {
          term: '`Point-to-Point` на Ethernet-лінках `/30`/`/31` та режими NBMA/P2MP',
          detail:
            'За замовчуванням Ethernet-інтерфейси працюють як `Broadcast` (змушуючи чекати 40-секундний таймер `Wait` на вибори DR і плодячи зайві Type-2 LSA). Застосування `ip ospf network point-to-point` на всіх `/30`/`/31` лінках скасовує вибори DR/BDR, прискорює старт і зменшує LSDB. Над багатоточковими оверлеями (DMVPN) `point-to-multipoint` (`30s/120s`) безпечно зберігає next-hop без DR.'
        },
        {
          term: 'Міграція з MD5 на криптографічний `key chain` HMAC-SHA-256 (`RFC 5709`)',
          detail:
            'Застарілий `ip ospf message-digest-key` використовує слабкий MD5 без зручної безшовної ротації. IOS-XE 17.15 підтримує `key chain` (`cryptographic-algorithm hmac-sha-256`) через `ip ospf authentication key-chain <name>`, що дозволяє задавати перекривні вікна `send-lifetime` / `accept-lifetime` і ротувати ключі без розриву сусідств.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: побудуйте пояснення навколо двоетапної перевірки параметрів Hello (`Area ID`, `Mask` у Broadcast/NBMA, `Hello/Dead`, прапорці `Stub/NSSA E/N`, `Authentication`) для досягнення `2-WAY`, далі перевірок унікальності `RID` і збігу `MTU` на `EXSTART -> EXCHANGE -> FULL`, і нарешті узгодженості графа Type-1/Type-2 LSDB для реального встановлення маршрутів SPF.',
        'Передумови: уніфікуйте `ip mtu` (`1500` або `9000` у кампусі/ЦОД, `1400` на тунелях GRE/IPsec) по обидва боки ще до запуску OSPF, задайте унікальні `/32` `router-id` на `Loopback0`, увімкніть `ip ospf network point-to-point` на всіх `/30`/`/31` P2P-лінках і підготуйте ідентичні `key chain` HMAC-SHA-256.',
        'Обмеження платформи: Catalyst 9000 і Catalyst 8000 дотримуються однакової машини станів OSPF IOS-XE, проте на `C9200`/`C9300` політика CoPP (`system-cpp-police-routing-control`) обмежує швидкість обробки мультикасту `224.0.0.5`/`224.0.0.6`, тож утримання >50 сусідів в одному плоскому VLAN сповільнює розсилку DR і навантажує CPU.',
        'Попередження про операційний ризик: постійне використання `ip ospf mtu-ignore` лише приховує реальний дефект MTU на рівні L2 QinQ чи тунелю — усе показує `FULL` при малій базі LSDB, але розвалюється саме під час масової аварійної збіжності, коли маршрутизатори надсилають повні `LSU`-пакети максимального розміру!',
        'Детермінований відкат: збережіть вихідні налаштування `show running-config interface <if>`. Якщо ротація ключа або зміна типу мережі зірвала сусідство, поверніть попередній `key-chain` чи вирівняйте `ip ospf network point-to-point` з обох боків, використовуючи точковий `debug ip ospf adj` лише коротко з обовʼязковим `no debug all`.'
      ],
      cliTitles: [
        'Захищений P2P-інтерфейс OSPFv2 з автентифікацією Key-Chain HMAC-SHA-256',
        'Діагностика FSM, MTU, типу мережі та автентифікації + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip ospf neighbor detail` фіксує сусіда `10.255.0.2` у завислому стані `EXSTART` (`6 state changes`), а `show ip ospf statistics error` одразу вказує точну першопричину `142 MTU mismatch on DBD received (Peer MTU 1500, Local MTU 9000)` без запуску небезпечного CPU-дебагу.',
      comparisonTable: {
        title: 'Типи мереж OSPF та сигнатури типових зависань FSM',
        headers: ['Тип мережі / стан FSM', 'Таймери (Hello/Dead)', 'Обирається DR / BDR?', 'Головна причина збою'],
        rows: [
          ['`Broadcast` (стандарт Ethernet)', '10 с / 40 с', 'Так (`224.0.0.6` DR/BDR)', 'Різні маски підмережі або всюди `priority 0` (висять у `2-WAY`)'],
          ['`Point-to-Point` (Serial / тюнінг Eth)', '10 с / 40 с', 'Ні (швидша збіжність)', 'У сусіда `Broadcast` -> статус `FULL`, але НУЛЬ маршрутів!'],
          ['`Point-to-Multipoint` (DMVPN/Hub)', '30 с / 120 с', 'Ні (зберігає next-hop)', 'Розбіжність таймерів проти `Broadcast` (`10s` vs `30s`)'],
          ['Зависання в `INIT`', 'Н/Д', 'Н/Д', 'Однобічний дроп L1/ACL (`224.0.0.5`) або пропущений `neighbor` в NBMA'],
          ['Зависання в `EXSTART` / `EXCHANGE`', 'Н/Д', 'Н/Д', 'Різний IP MTU в DBD (пастка `mtu-ignore`) або дубль RID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show ip ospf neighbor` показує `FULL/ -` на `Router-A` і `FULL/DR` на `Router-B`, але жоден із маршрутизаторів не додає в RIB префікси, вивчені через цей лінк',
          causes: [
            '`Router-A` налаштований із `ip ospf network point-to-point`, тоді як `Router-B` працює в режимі `Broadcast`; таймери `10s/40s` збігаються, сусідство доходить до `FULL`, але `Router-B` очікує Type-2 LSA, який `Router-A` не формує.'
          ],
          resolution: [
            'Перевірте `show ip ospf interface <if> | include Network Type` на обох кінцях.',
            'Приведіть обидва боки до єдиного `ip ospf network point-to-point` на `/30`/`/31` лінках (або `Broadcast`, якщо це реальний багатоточковий сегмент із DR/BDR).'
          ]
        },
        {
          symptom:
            'Сусід OSPF кожні 40 секунд стрибає між `INIT` і `DOWN` одразу після увімкнення автентифікації `key chain` HMAC-SHA-256',
          causes: [
            'Ідентифікатор ключа (`key <id>`), секретний рядок чи `cryptographic-algorithm hmac-sha-256` відрізняються з одного боку, або термін `accept-lifetime`/`send-lifetime` збіг через розсинхронізований NTP.'
          ],
          resolution: [
            'Перевірте `show ip ospf statistics error` (`Auth type/key mismatch`) та `show clock` / `show key chain <name>` (`valid now`).',
            'Синхронізуйте NTP та вирівняйте `key <id>`, `key-string` і алгоритм `hmac-sha-256` на обох сусідах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як два безпосередньо зʼєднані маршрутизатори OSPFv2 з невідповідністю `ip ospf network point-to-point` проти `Broadcast` успішно досягають стану `FULL`, але при цьому відкидають 100% транзитних маршрутів?',
          a: 'Обидва режими (`Point-to-Point` і `Broadcast`) мають ідентичні таймери 10 с / 40 с і не передають тип мережі у Hello, тому автомат FSM без перешкод доходить до `FULL`. Однак маршрутизатор у режимі `Broadcast` описує лінк як Transit зі звʼязком до Type-2 Network LSA (DR), тоді як `Point-to-Point` не генерує Type-2 LSA — унаслідок невідповідності графа SPF усі маршрути через цей лінк відсіюються.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому команда `show ip ospf statistics error` виявляє збій `EXSTART` через MTU або помилку автентифікації швидше й безпечніше, ніж `debug ip ospf adj` на навантаженому ядрі?',
          a: '`show ip ospf statistics error` — це пасивний перегляд лічильників демона, який прямо фіксує `MTU mismatch on DBD`, `Authentication mismatch` і `Area mismatch` по кожному інтерфейсу без жодного навантаження на CPU, тоді як увімкнення `debug ip ospf` на живому ядрі з десятками сусідів загрожує переповненням консолі й CPU.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається операційно, якщо інженер додає `ip ospf mtu-ignore`, щоб обійти зависання `EXSTART` через занижений MTU на каналі GRE або QinQ?',
          a: '`mtu-ignore` відключає лише початкову перевірку заголовка DBD, дозволяючи сусідству перейти в `FULL`, доки обсяг LSDB невеликий. Щойно топологічна зміна породить пакет `LSU` повного розміру (`>1400B`), вузький андерлей тихо відкине цей `LSU`, спричиняючи повторні передачі та зависання в `LOADING` посеред реальної аварії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco рекомендує `key chain` із `hmac-sha-256` замість застарілого `ip ospf message-digest-key <id> md5` у сучасних впровадженнях IOS-XE 17.x?',
          a: '`key chain` забезпечує криптографічно стійкий HMAC-SHA-256 (`RFC 5709`), що відповідає сучасним аудитам безпеки, І підтримує перекривні часові інтервали `send-lifetime`/`accept-lifetime`, даючи змогу змінювати ключі OSPF на робочих ядрах без розриву сусідств.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення зависання `EXSTART` через MTU, пастки `Broadcast`-проти-`P2P` та ротації SHA-256',
        objectives: [
          'Зафіксувати збій `EXSTART` через `show ip ospf statistics error` при розбіжності `ip mtu` (`1500` проти `1400`).',
          'Відтворити втрату маршрутів у стані `FULL` при невідповідності `Broadcast` і `Point-to-Point`.'
        ],
        steps: [
          'Налаштуйте `ip mtu 1400` на `R1` та `1500` на `R2`; перевірте зависання `show ip ospf neighbor` у `EXSTART` і перегляньте `show ip ospf statistics error`.',
          'Вирівняйте `ip mtu 1500`, а потім додайте `ip ospf network point-to-point` ТІЛЬКИ на `R1` (залишивши `R2` в `Broadcast`); переконайтеся, що стан став `FULL`, але в `show ip route ospf` немає маршрутів через цей лінк.',
          'Налаштуйте `ip ospf network point-to-point` на `R2` і додайте спільний `key chain` HMAC-SHA-256 з обох боків для перевірки чистого встановлення маршрутів.'
        ]
      }
    },
    {
      title: 'Awarie automatu stanów OSPF (INIT/EXSTART/EXCHANGE), niezgodność MTU, typy sieci i uwierzytelnianie',
      designBrief:
        'Rozszyfruj każde zawieszenie FSM sąsiedztwa OSPFv2 (`INIT`, `2-WAY`, `EXSTART`, `EXCHANGE`, `LOADING`), zrozum, czemu rozbieżność `Broadcast` vs `Point-to-Point` dochodzi do `FULL`, lecz wycina trasy, zastąp obejście `mtu-ignore` i wdróż HMAC-SHA-256.',
      overview:
        'Każdy stan sąsiada OSPF jest precyzyjną wskazówką diagnostyczną pokazującą dokładny etap protokołu, na którym nastąpił błąd. Zatrzymanie w `INIT` oznacza jednostronną widoczność Hello albo asymetrię ACL/uwierzytelniania; utknięcie wszystkich sąsiadów w `2-WAY` sygnalizuje `priority 0` na każdym routerze; pętla w `EXSTART`/`EXCHANGE` niemal zawsze wynika z niezgodności IP MTU w nagłówkach Database Description (`DBD`) lub zduplikowanego Router-ID; a zastój w `LOADING` obnaża zgubione lub pofragmentowane pakiety `LSU`. Jeszcze bardziej podstępna jest klasyczna pułapka produkcyjna, w której jedna strona pracuje jako domyślny `Broadcast`, a druga jako `Point-to-Point` — obie osiągają stan `FULL`, lecz żadna nie instaluje tras, ponieważ jedna oczekuje Type-2 Network LSA, której druga nigdy nie generuje. Biegłość w FSM, typach sieci i uwierzytelnianiu `key chain` SHA-256 zamienia triaż OSPF w czystą procedurę.',
      keyConcepts: [
        {
          term: '7-stanowa maszyna FSM OSPF jako mapa diagnostyczna',
          detail:
            '`Down -> Attempt (NBMA) -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> Full`. Zastój w `INIT`: jednostronne odrzucanie L1/ACL (`224.0.0.5`) albo brak naszego RID na liście sąsiadów w Hello partnera. Zastój w `2-WAY`: normalne między `DROTHER <-> DROTHER`; awaria tylko wtedy, gdy wszyscy mają `priority 0`. Zastój w `EXSTART`: niepowodzenie elekcji Master/Slave DBD (różne MTU lub duplikat RID).'
        },
        {
          term: 'Dlaczego `EXSTART` zawodzi przy różnicy IP MTU i czemu `ip ospf mtu-ignore` szkodzi',
          detail:
            'W stanie `EXSTART` sąsiedzi wymieniają początkowe puste pakiety DBD niosące lokalne pole `Interface MTU` (`RFC 2328`). Jeśli MTU sąsiada przewyższa lokalne `ip mtu`, IOS-XE odrzuca DBD i zapętla sesję (`EXSTART` -> `DOWN`). Opcja `ip ospf mtu-ignore` omija WYŁĄCZNIE ten początkowy test nagłówka DBD — późniejsze wielokrotne pakiety `LSU` nadal rosną do pełnego MTU i po cichu giną na węższym łączu!'
        },
        {
          term: 'Typy sieci OSPF oraz pułapka `Broadcast` vs `Point-to-Point` w stanie `FULL` bez tras',
          detail:
            '`Broadcast` (`10s/40s`, wybór DR/BDR) oraz `Point-to-Point` (`10s/40s`, bez DR/BDR) mają identyczne timery Hello/Dead! W efekcie przy zestawieniu `Broadcast` na Router-A przeciw `Point-to-Point` na Router-B sesja bez problemu przechodzi do `FULL`! Jednak Router-A modeluje segment jako tranzyt wymagający Type-2 Network LSA od DR, podczas gdy Router-B wysyła tylko opis P2P — co rozrywa graf SPF i odrzuca wszystkie trasy.'
        },
        {
          term: '`Point-to-Point` na łączach Ethernet `/30`/`/31` i tryby NBMA/P2MP',
          detail:
            'Domyślnie porty Ethernet działają w trybie `Broadcast` (wymuszając 40-sekundowy timer `Wait` na elekcję DR i generując nadmiarowe Type-2 LSA). Ustawienie `ip ospf network point-to-point` na każdym łączu `/30`/`/31` eliminuje wybór DR/BDR, skraca start i odchudza LSDB. W nakładkach wielopunktowych (DMVPN) tryb `point-to-multipoint` (`30s/120s`) bezpiecznie zachowuje next-hop bez DR.'
        },
        {
          term: 'Migracja z MD5 na kryptograficzny `key chain` HMAC-SHA-256 (`RFC 5709`)',
          detail:
            'Przestarzałe `ip ospf message-digest-key` korzysta ze słabego MD5 bez wygodnej bezprzerwowej rotacji kluczy. IOS-XE 17.15 wspiera `key chain` (`cryptographic-algorithm hmac-sha-256`) podpinany przez `ip ospf authentication key-chain <name>`, co pozwala na nakładające się okna `send-lifetime` / `accept-lifetime` i płynną wymianę kluczy bez zrywania sąsiedztw.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: oprzyj odpowiedź na dwustopniowym sprawdzaniu parametrów Hello (`Area ID`, `Mask` na Broadcast/NBMA, `Hello/Dead`, flagi `Stub/NSSA E/N`, `Authentication`) dla przejścia w `2-WAY`, następnie weryfikacji unikalności `RID` i zgodności `MTU` przy `EXSTART -> EXCHANGE -> FULL`, a na końcu spójności grafu Type-1/Type-2 LSDB wymaganej do instalacji tras w SPF.',
        'Warunki wstępne: ujednolić `ip mtu` (`1500` lub `9000` w kampusie/DC, `1400` na tunelach GRE/IPsec) po obu stronach przed uruchomieniem OSPF, ustaw unikalne `/32` `router-id` na `Loopback0`, włącz `ip ospf network point-to-point` na wszystkich P2P `/30`/`/31` i przygotuj zgodne klucze `key chain` HMAC-SHA-256.',
        'Ograniczenia platformy: Catalyst 9000 i Catalyst 8000 współdzielą identyczny automat stanów OSPF w IOS-XE, jednak na `C9200`/`C9300` polityka CoPP (`system-cpp-police-routing-control`) limituje szybkość dostarczania multicastu `224.0.0.5`/`224.0.0.6`, przez co ponad 50 sąsiadów w jednym płaskim VLAN spowalnia zalewanie z DR i obciąża CPU.',
        'Ostrzeżenie o ryzyku operacyjnym: pozostawienie `ip ospf mtu-ignore` na stałe jedynie maskuje usterkę MTU w warstwie L2 QinQ lub tunelu — w prostych testach wszystko widnieje jako `FULL`, po czym rozpada się dokładnie podczas dużej zbieżności awaryjnej, gdy routery wysyłają pełnorozmiarowe pakiety `LSU`!',
        'Deterministyczny rollback: zapisz przed zmianą oryginalną konfigurację `show running-config interface <if>`. Jeśli rotacja klucza lub zmiana typu sieci zawiesi sąsiedztwo, przywróć poprzedni `key-chain` lub ujednolić `ip ospf network point-to-point` po obu stronach, używając punktowego `debug ip ospf adj` wyłącznie krótko z obowiązkowym `no debug all`.'
      ],
      cliTitles: [
        'Utwardzony interfejs P2P OSPFv2 z uwierzytelnianiem Key-Chain HMAC-SHA-256',
        'Diagnostyka FSM, MTU, typu sieci i uwierzytelniania + symulowany wynik CLI w IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip ospf neighbor detail` pokazuje sąsiada `10.255.0.2` zatrzymanego w `EXSTART` (`6 state changes`), a `show ip ospf statistics error` natychmiast ujawnia `142 MTU mismatch on DBD received (Peer MTU 1500, Local MTU 9000)` bez potrzeby uruchamiania obciążających debugów CPU.',
      comparisonTable: {
        title: 'Typy sieci OSPF oraz sygnatury typowych zatrzymań FSM',
        headers: ['Typ sieci / stan FSM', 'Timery (Hello/Dead)', 'Elekcja DR / BDR?', 'Główna przyczyna awarii'],
        rows: [
          ['`Broadcast` (domyślny Ethernet)', '10 s / 40 s', 'Tak (`224.0.0.6` DR/BDR)', 'Niezgodna maska podsieci lub wszędzie `priority 0` (`2-WAY`)'],
          ['`Point-to-Point` (Serial / tuning Eth)', '10 s / 40 s', 'Nie (szybsza zbieżność)', 'Sąsiad w `Broadcast` -> stan `FULL`, lecz ZERO tras!'],
          ['`Point-to-Multipoint` (DMVPN/Hub)', '30 s / 120 s', 'Nie (zachowuje next-hop)', 'Niezgodność timerów z `Broadcast` (`10s` vs `30s`)'],
          ['Zatrzymanie w `INIT`', 'N/D', 'N/D', 'Jednostronne odrzucanie L1/ACL (`224.0.0.5`) lub brak `neighbor` NBMA'],
          ['Zatrzymanie w `EXSTART` / `EXCHANGE`', 'N/D', 'N/D', 'Różne IP MTU w DBD (pułapka `mtu-ignore`) lub duplikat RID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show ip ospf neighbor` raportuje `FULL/ -` na `Router-A` oraz `FULL/DR` na `Router-B`, jednak żaden z routerów nie instaluje tras poznanych przez to łącze',
          causes: [
            '`Router-A` ma ustawiony `ip ospf network point-to-point`, podczas gdy `Router-B` działa w domyślnym trybie `Broadcast`; oba dzielą timery `10s/40s`, więc FSM osiąga `FULL`, ale `Router-B` czeka na Type-2 LSA, którego `Router-A` nigdy nie tworzy.'
          ],
          resolution: [
            'Sprawdź `show ip ospf interface <if> | include Network Type` po obu stronach.',
            'Ujednolić obie strony na `ip ospf network point-to-point` dla łączy `/30`/`/31` (albo `Broadcast`, gdy segment wielodostępny rzeczywiście wymaga DR/BDR).'
          ]
        },
        {
          symptom:
            'Sąsiad OSPF co 40 sekund oscyluje między `INIT` i `DOWN` zaraz po włączeniu uwierzytelniania `key chain` HMAC-SHA-256',
          causes: [
            'Identyfikator klucza (`key <id>`), hasło lub `cryptographic-algorithm hmac-sha-256` różnią się po jednej ze stron, albo okna `accept-lifetime`/`send-lifetime` wygasły wskutek rozjazdu zegarów NTP.'
          ],
          resolution: [
            'Zweryfikuj `show ip ospf statistics error` (`Auth type/key mismatch`) oraz `show clock` / `show key chain <name>` (`valid now`).',
            'Zsynchronizuj NTP i uzgodnij identyczne `key <id>`, `key-string` oraz algorytm `hmac-sha-256` na obu urządzeniach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób dwa bezpośrednio połączone routery OSPFv2 z niezgodnym `ip ospf network point-to-point` vs `Broadcast` skutecznie osiągają stan `FULL`, a mimo to tworzą czarną dziurę dla 100% tras tranzytowych?',
          a: 'Zarówno `Point-to-Point`, jak i `Broadcast` używają identycznych timerów 10 s / 40 s i nie negocjują typu sieci w pakietach Hello, dlatego sąsiedztwo dochodzi do `FULL`. Jednak router `Broadcast` modeluje łącze jako Transit wskazujące na Type-2 Network LSA (DR), podczas gdy `Point-to-Point` nie tworzy Type-2 LSA — powodując niezgodność grafu SPF i odrzucenie wszystkich tras przez ten link.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `show ip ospf statistics error` wykrywa niezgodność MTU w `EXSTART` lub błąd uwierzytelniania szybciej i bezpieczniej niż włączenie `debug ip ospf adj` na zajętym rdzeniu?',
          a: '`show ip ospf statistics error` jest pasywnym odczytem liczników demona, wskazującym dokładne sumy `MTU mismatch on DBD`, `Authentication mismatch` i `Area mismatch` na interfejs bez narzutu na CPU, podczas gdy `debug ip ospf` na żywym rdzeniu z dziesiątkami sąsiadów grozi przeciążeniem konsoli i procesora.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się operacyjnie, gdy inżynier konfiguruje `ip ospf mtu-ignore`, aby obejść zastój `EXSTART` nad niedoszacowanym tunelem GRE lub łączem QinQ?',
          a: '`mtu-ignore` pomija wyłącznie wstępne sprawdzenie pola MTU w nagłówku DBD, dopuszczając przejście do `FULL` przy małej bazie LSDB. Gdy tylko zmiana topologii wygeneruje pełnorozmiarowy pakiet `LSU` (`>1400B`), zaniżony transport po cichu odrzuci przerośnięty `LSU`, wywołując retransmisje i zawieszenia w `LOADING` podczas realnej awarii.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco zaleca `key chain` z `hmac-sha-256` zamiast przestarzałego `ip ospf message-digest-key <id> md5` w nowoczesnych sieciach IOS-XE 17.x?',
          a: '`key chain` obsługuje silniejsze skróty HMAC-SHA-256 (`RFC 5709`) wymagane przez audyty bezpieczeństwa ORAZ udostępnia nakładające się harmonogramy `send-lifetime`/`accept-lifetime`, umożliwiając bezprzerwową rotację kluczy OSPF na produkcyjnych rdzeniach bez zrywania sąsiedztw.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wywołanie i diagnoza zastoju `EXSTART` z powodu MTU, pułapki `Broadcast`-vs-`P2P` i rotacji kluczy SHA-256',
        objectives: [
          'Zaobserwować zastój `EXSTART` w `show ip ospf statistics error` przy niezgodności `ip mtu` (`1500` vs `1400`).',
          'Odtworzyć brak tras w stanie `FULL` przy asymetrycznym typie `Broadcast` vs `Point-to-Point`.'
        ],
        steps: [
          'Ustaw `ip mtu 1400` na `R1` i `1500` na `R2`; potwierdź zawieszenie `show ip ospf neighbor` w stanie `EXSTART` i odczytaj `show ip ospf statistics error`.',
          'Wyrównaj `ip mtu 1500`, a następnie włącz `ip ospf network point-to-point` TYLKO na `R1` (zostawiając `R2` w `Broadcast`); sprawdź stan `FULL` i jednoczesny brak tras w `show ip route ospf`.',
          'Skonfiguruj `ip ospf network point-to-point` na `R2` oraz dopasowany `key chain` HMAC-SHA-256 po obu stronach, weryfikując czystą instalację tras.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. rt-ospf-lsa-1-to-7-lsdb
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-lsa-1-to-7-lsdb',
    {
      title: 'Анатомія LSA типів 1–7 в OSPFv2, Forwarding Address (0.0.0.0 проти ненульового) та захист LSDB від перевантаження',
      designBrief:
        'Опануйте будову бази LSDB OSPFv2 для LSA типів 1–7, зрозумійте, коли ненульовий `Forwarding Address` усуває зайві переходи до ASBR — або тихо створює чорні діри для зовнішніх маршрутів — і захистіть памʼять IOS-XE через `max-lsa`, `redistribute maximum-prefix` і `max-metric router-lsa`.',
      overview:
        'Глибоке розуміння OSPF починається з уміння читати безпосередньо Link-State Database (`show ip ospf database`), а не лише покладатися на `show ip route`. Кожен із семи базових типів LSA OSPFv2 (`Type 1` Router, `Type 2` Network, `Type 3` Summary, `Type 4` ASBR Summary, `Type 5` AS External, `Type 7` NSSA External, плюс `Type 6` MOSPF / `Type 9–11` Opaque LSA для MPLS-TE/SR) підпорядковується жорстким правилам поширення та володіння полем `Advertising Router`. Особливе практичне значення має поле `Forwarding Address` (`FA`) у Type 5 та Type 7 LSA: будучи ненульовим, `FA` оминає ASBR і веде трафік прямо до оптимального зовнішнього next-hop, але якщо `FA` стає недосяжним усередині OSPF (`O` або `O IA`) через пасивну фільтрацію або пригнічення префіксів, зовнішній маршрут мовчки висить в LSDB й не потрапляє до RIB! Поєднайте це із захистом `max-lsa` та дренажем обслуговування через `max-metric router-lsa`.',
      keyConcepts: [
        {
          term: 'Межі поширення та власник Advertising Router для LSA типів 1–5 і 7',
          detail:
            '`Type 1` (Router) і `Type 2` (Network DR) живуть суворо всередині однієї зони. `Type 3` (Summary) і `Type 4` (ASBR Summary) перегенеруються від стрибка до стрибка кожним ABR (`Advertising Router` змінюється на кожному ABR!). `Type 5` (AS External) поширюється по всьому домену з *незмінним* `Advertising Router` початкового ASBR (крім Stub/NSSA). `Type 7` (NSSA External) створюється всередині NSSA і транслюється у `Type 5` обраним ABR.'
        },
        {
          term: 'Forwarding Address (`FA = 0.0.0.0` проти ненульового `FA`) у Type 5 і Type 7 LSA',
          detail:
            'Коли `FA = 0.0.0.0`, маршрутизатори пересилають трафік до Router-ID самого ASBR (`Type 1` або `Type 4`). Для `Type 5` IOS-XE записує в `FA` next-hop IP редистрибуйованого маршруту ЛИШЕ при виконанні всіх 3 умов: інтерфейс next-hop увімкнений в OSPF, не позначений `passive-interface` і має тип мережі `Broadcast`/`NBMA` (`не-P2P`). Для `Type 7` (NSSA) `FA` ЗАВЖДИ ненульовий (переважно активний OSPF-інтерфейс, інакше OSPF loopback/адреса), щоб трансльовані Type 5 легко оминали зайві ABR.'
        },
        {
          term: 'Тиха чорна діра ненульового Forwarding Address',
          detail:
            'За `RFC 2328` / `RFC 3101`, якщо Type 5 або трансльований Type 5 LSA має ненульовий `FA`, кожен маршрутизатор OSPF МУСИТЬ знайти *внутрішньозоновий або міжзоновий маршрут OSPF (`O` чи `O IA`)* до цього `FA` — статичні, BGP чи зовнішні (`E1/E2`) маршрути не приймаються! Якщо увімкнути `prefix-suppression` на лінку з `FA` або відфільтрувати `FA` на ABR через `area range ... not-advertise`, усі нижчі маршрутизатори мовчки відкинуть зовнішній префікс!'
        },
        {
          term: 'Захист LSDB від перевантаження (`max-lsa`) та обмеження редистрибуції',
          detail:
            'Випадкова редистрибуція повної таблиці BGP в OSPF заливає десятки тисяч Type-5 LSA, перевантажуючи CPU частими прогонами SPF і вичерпуючи RAM. Задавайте `max-lsa <limit> [threshold%] [warning-only | ignore-time]` усередині `router ospf` разом із `redistribute ... route-map` + `redistribute maximum-prefix <limit>`, щоб зупиняти витоки маршрутів до краху ядра.'
        },
        {
          term: 'Плавне дренування через `max-metric router-lsa` (`RFC 6987` Stub Router)',
          detail:
            'Перед перезавантаженням чи оновленням маршрутизатора ядра команда `max-metric router-lsa` встановлює вартість усіх не-stub транзитних лінків у Type-1 LSA в `65535` (`0xFFFF`), плавно відводячи транзитний трафік на паралельні вузли при збереженні доступності власних підключених підмереж — а `max-metric router-lsa on-startup wait-for-bgp` захищає від передчасного залучення транзиту до завершення конвергенції BGP після старту!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розберіть вивід `show ip ospf database external <prefix>` по полях: `Link State ID` (мережа), `Advertising Router` (RID ASBR або транслятора NSSA), `Metric Type` (`1` чи `2`) і `Forward Address` (`0.0.0.0` проти ненульового). Поясніть чітко, чому `Type 3` змінює `Advertising Router` на кожному ABR (векторна поведінка на межі зон), тоді як `Type 5` зберігає початковий RID ASBR (через що й потрібен `Type 4`, коли `FA = 0.0.0.0`).',
        'Передумови: тегуйте всі редистрибуйовані маршрути (`set tag`) і лімітуйте обсяг через `redistribute maximum-prefix` перед увімкненням порогів `max-lsa`; перевіряйте, що кожен NSSA ABR та ASBR у спільному DMZ безперебійно анонсує підмережу або loopback `FA` в Area 0 як `O`/`O IA`.',
        'Обмеження платформи: Catalyst 9300 Network Essentials обмежує загальну кількість динамічних маршрутів OSPF (~1 000) незалежно від `max-lsa`; на Catalyst 9500/8300/8500 захист `max-lsa` за замовчуванням вимкнено (`0` / без ліміту), залишаючи пристрій уразливим до лавини BGP-в-OSPF без явного налаштування (наприклад `max-lsa 12000 75`).',
        'Попередження про операційний ризик: занадто низький ліміт `max-lsa` без режиму `warning-only` примусово гасить УСІ сусідства OSPF на маршрутизаторі (стан `ignore` на 5 хвилин за замовчуванням!), перетворюючи часткову помилку редистрибуції на повну ізоляцію вузла ядра.',
        'Детермінований відкат: не забудьте виконати `no max-metric router-lsa` одразу після завершення технічного вікна; якщо `max-lsa` спрацював у стан `ignore`, спершу видаліть аварійне джерело редистрибуції, а потім негайно відновіть роботу командою `clear ip ospf process` або `no max-lsa`.'
      ],
      cliTitles: [
        'Захист LSDB від перевантаження, ліміт редистрибуції та плавний дренаж Stub-Router',
        'Інспекція Type-1/3/4/5/7 LSA, Forwarding Address і лічильників overload + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip ospf database external 192.168.50.0` засвідчує наявність Type-5 LSA у базі LSDB (`Age: 412`, `Forward Address: 10.10.99.254`, `Tag: 65200`), проте `show ip ospf rib 192.168.50.0` повертає порожній результат, оскільки адреса `10.10.99.254` відсутня серед внутрішніх/міжзонових маршрутів OSPF (`O` або `O IA`).',
      comparisonTable: {
        title: 'Довідкова матриця типів LSA OSPFv2 (Type 1–7)',
        headers: ['Тип LSA', 'Офіційна назва', 'Хто генерує', 'Область поширення', 'Ключова роль / застереження'],
        rows: [
          ['Type 1', 'Router LSA', 'Кожен маршрутизатор OSPF', 'Лише всередині зони', 'Несе лінки P2P/Transit/Stub/VLink; `65535` = Stub Router'],
          ['Type 2', 'Network LSA', 'DR у Broadcast/NBMA', 'Лише всередині зони', 'Не створюється при `ip ospf network point-to-point`'],
          ['Type 3', 'Summary LSA', 'ABR', 'Між зонами (через Area 0)', 'Adv Router перезаписується на кожному ABR; агрегується `area range`'],
          ['Type 4', 'ASBR Summary LSA', 'ABR', 'Між зонами (через Area 0)', 'Вказує на RID ASBR; ігнорується, якщо `FA != 0.0.0.0`'],
          ['Type 5', 'AS External LSA', 'ASBR (або NSSA ABR)', 'Весь домен (крім Stub/NSSA)', 'Adv Router незмінний; `FA` має розвʼязуватися через `O`/`O IA`'],
          ['Type 7', 'NSSA External LSA', 'ASBR усередині NSSA', 'Лише вихідна NSSA', 'Транслюється у Type 5 (`P-bit`) ABR із найбільшим RID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Редистрибуйований маршрут `192.168.50.0/24` присутній у `show ip ospf database external` на кожному маршрутизаторі ядра, але `show ip route 192.168.50.0` порожній скрізь за межами ASBR',
          causes: [
            'Type-5 (або трансльований із Type-7) LSA містить ненульовий `Forward Address` (`10.10.99.254`), а сама адреса `10.10.99.254` НЕДОСЯЖНА через маршрут OSPF `O` або `O IA` (прихована через `prefix-suppression`, відфільтрована на ABR через `area range ... not-advertise` або не включена в OSPF).'
          ],
          resolution: [
            'Перегляньте `show ip ospf database external 192.168.50.0`, зчитайте поле `Forward Address` та перевірте `show ip route <FA>` на сусідніх маршрутизаторах.',
            'Анонсуйте підмережу або loopback `FA` в OSPF (`O`/`O IA`) без пригнічення префіксів, АБО застосуйте `area <id> nssa translate type7 suppress-fa` на трансляторі ABR для підстановки `FA = 0.0.0.0`.'
          ]
        },
        {
          symptom:
            'Усі сусідства OSPF падають одночасно з повідомленням `%OSPF-4-MAX_LSA_EXCEEDED` одразу після правки route-map редистрибуції на граничному вузлі',
          causes: [
            'Пропущений оператор `match` у `route-map` редистрибуції злив тисячі маршрутів BGP/static у OSPF, перевищив `max-lsa` без `warning-only` і перевів процес у режим утримання `ignore`.'
          ],
          resolution: [
            'Спершу усуньте або виправте зламаний `redistribute` на ASBR (`no redistribute bgp ...`), щоб знизити кількість Type-5 LSA.',
            'Перевірте стан через `show ip ospf max-lsa` і виконайте `clear ip ospf process` для негайного відновлення сусідств.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'За яких саме трьох умов на інтерфейсі Cisco IOS-XE записує ненульовий `Forwarding Address` усередину зовнішнього Type-5 LSA?',
          a: 'IOS-XE встановлює ненульовий Forwarding Address (рівний IP next-hop зовнішнього маршруту) у Type-5 LSA ЛИШЕ тоді, коли вихідний інтерфейс до цього next-hop на ASBR: (1) бере участь у процесі OSPF, (2) НЕ налаштований як `passive-interface`, і (3) має тип мережі `Broadcast` або `NBMA` (не `point-to-point`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `show ip ospf database external` може показувати валідний Type-5 LSA на маршрутизаторі ядра, тоді як `show ip ospf rib` та `show ip route` повністю пропускають цей маршрут?',
          a: 'Якщо Type-5 LSA має ненульовий `Forwarding Address`, RFC 2328 зобовʼязує кожен приймаючий маршрутизатор мати активний маршрут OSPF `O` або `O IA` до цієї адреси `FA` (статичний, connected без анонсу, BGP чи зовнішній маршрут не підходять). Коли `FA` пригнічений або відсутній в OSPF, зовнішній LSA залишається сиротою в LSDB.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `max-metric router-lsa on-startup wait-for-bgp` запобігає тихим транзитним чорним дірам під час перезавантаження маршрутизатора ядра?',
          a: 'Після перезавантаження OSPF зазвичай сходиться за секунди, тоді як повні таблиці iBGP/eBGP завантажуються 30–90 секунд. Без `max-metric router-lsa on-startup wait-for-bgp` OSPF миттєво завертає транзит крізь напівзібраний вузол, дропаючи пакети до ще не отриманих BGP-префіксів. Оголошення вартості `65535` до завершення конвергенції BGP безпечно тримає трафік на резервному ядрі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому на ядрах продакшну варто спочатку запускати `max-lsa <limit> 75 warning-only` (у парі з `redistribute maximum-prefix`) замість жорсткого вимкнення процесу при `max-lsa`?',
          a: 'Жорсткий `max-lsa` рятує памʼять при масштабних витоках, проте занижений поріг руйнує *всі* сусідства OSPF на пристрої одночасно (`ignore` state) — перетворюючи локальну помилку редистрибуції на тотальний блекаут кампусу. Режим `warning-only` + `redistribute maximum-prefix` обмежує вхідний витік прямо на ASBR і негайно сигналізує в syslog.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення чорної діри ненульового Forwarding Address і плавного дренування Stub-Router',
        objectives: [
          'Дослідити поведінку ненульового `Forwarding Address` для Type-5/Type-7 у `show ip ospf database` та `show ip ospf rib`.',
          'Перевірити відведення транзитного трафіку через `max-metric router-lsa` без втрати локальних stub-підмереж.'
        ],
        steps: [
          'Налаштуйте NSSA (`area 20 nssa`) у ланцюжку `ASBR-1 -> ABR-1 -> CORE-1` і редистрибуйте `192.168.50.0/24` в OSPF на `ASBR-1`; перевірте ненульовий `FA` у `show ip ospf database external` на `CORE-1`.',
          'Відфільтруйте підмережу `FA` з Area 0 на `ABR-1` (`area 20 range ... not-advertise`) і переконайтеся, що `192.168.50.0/24` лишається в LSDB `CORE-1`, але зникає з `show ip route`.',
          'Відновіть доступність `FA` (або увімкніть `area 20 nssa translate type7 suppress-fa`), потім застосуйте `max-metric router-lsa` на `CORE-1` і зафіксуйте негайний перехід транзиту на `CORE-2`.'
        ]
      }
    },
    {
      title: 'Anatomia LSA typów 1–7 w OSPFv2, Forwarding Address (0.0.0.0 vs niezerowy) i ochrona LSDB przed przeciążeniem',
      designBrief:
        'Opanuj budowę bazy LSDB OSPFv2 dla LSA typów 1–7, zrozum, kiedy niezerowy `Forwarding Address` eliminuje zbędne skoki do ASBR — lub po cichu tworzy czarne dziury dla tras zewnętrznych — oraz chroń pamięć IOS-XE przez `max-lsa`, `redistribute maximum-prefix` i `max-metric router-lsa`.',
      overview:
        'Prawdziwe zrozumienie OSPF zaczyna się od czytania bezpośrednio bazy Link-State Database (`show ip ospf database`), zamiast polegania wyłącznie na `show ip route`. Każdy z siedmiu podstawowych typów LSA w OSPFv2 (`Type 1` Router, `Type 2` Network, `Type 3` Summary, `Type 4` ASBR Summary, `Type 5` AS External, `Type 7` NSSA External oraz dodatkowo `Type 6` MOSPF / `Type 9–11` Opaque LSA dla MPLS-TE/SR) podlega ścisłym regułom zalewania i własności pola `Advertising Router`. Krytyczne znaczenie operacyjne ma pole `Forwarding Address` (`FA`) w Type 5 i Type 7 LSA: gdy jest niezerowe, kieruje ruch wprost do optymalnego zewnętrznego next-hopa z pominięciem ASBR — jeśli jednak `FA` przestanie być osiągalny w OSPF (`O` lub `O IA`) wskutek pasywnego filtrowania albo tłumienia prefiksów, trasa zewnętrzna wisi bezczynnie w LSDB i nigdy nie trafia do RIB! Połącz tę wiedzę z ochroną `max-lsa` oraz kontrolowanym drenażem serwisowym przez `max-metric router-lsa`.',
      keyConcepts: [
        {
          term: 'Zasięg zalewania i własność Advertising Router dla LSA typów 1–5 i 7',
          detail:
            '`Type 1` (Router) i `Type 2` (Network DR) pozostają wyłącznie w obrębie jednego obszaru. `Type 3` (Summary) i `Type 4` (ASBR Summary) są odtwarzane skok po skoku przez kolejne ABR (`Advertising Router` zmienia się na każdym ABR!). `Type 5` (AS External) zalewa całą domenę z *niezmienionym* `Advertising Router` pierwotnego ASBR (poza Stub/NSSA). `Type 7` (NSSA External) powstaje w NSSA i jest tłumaczony na `Type 5` przez wybranego ABR.'
        },
        {
          term: 'Forwarding Address (`FA = 0.0.0.0` vs niezerowy `FA`) w Type 5 i Type 7 LSA',
          detail:
            'Gdy `FA = 0.0.0.0`, routery kierują ruch do Router-ID samego ASBR (`Type 1` lub `Type 4`). Dla `Type 5` IOS-XE wpisuje do `FA` adres next-hop redystrybuowanej trasy WYŁĄCZNIE wtedy, gdy spełnione są 3 warunki: interfejs next-hop bierze udział w OSPF, NIE ma `passive-interface` i ma typ sieci `Broadcast`/`NBMA` (`nie-P2P`). Dla `Type 7` (NSSA) `FA` jest ZAWSZE niezerowy (preferowany aktywny interfejs OSPF, inaczej OSPF loopback/adres), aby przetłumaczone Type 5 omijały zbędne ABR.'
        },
        {
          term: 'Pułapka cichej czarnej dziury niezerowego Forwarding Address',
          detail:
            'Zgodnie z `RFC 2328` / `RFC 3101`, jeśli Type 5 lub przetłumaczony Type 5 LSA niesie niezerowy `FA`, każdy router OSPF MUSI odnaleźć do tego `FA` *wewnątrzobszarową lub międzyobszarową trasę OSPF (`O` albo `O IA`)* — trasy statyczne, BGP czy zewnętrzne (`E1/E2`) są odrzucane! Włączenie `prefix-suppression` na łączu z `FA` albo wycięcie `FA` na ABR przez `area range ... not-advertise` sprawia, że wszystkie dalsze routery po cichu gubią trasę zewnętrzną!'
        },
        {
          term: 'Ochrona LSDB przed przeciążeniem (`max-lsa`) i limity redystrybucji',
          detail:
            'Przypadkowa redystrybucja pełnej tablicy BGP do OSPF wprowadza dziesiątki tysięcy Type-5 LSA, wysycając CPU ciągłymi obliczeniami SPF i pamięć RAM. Konfiguruj `max-lsa <limit> [threshold%] [warning-only | ignore-time]` w `router ospf` obok `redistribute ... route-map` + `redistribute maximum-prefix <limit>`, aby odcinać niekontrolowane wycieki przed awarią rdzenia.'
        },
        {
          term: 'Kontrolowany drenaż ruchem przez `max-metric router-lsa` (`RFC 6987` Stub Router)',
          detail:
            'Przed restartem lub aktualizacją routera rdzeniowego polecenie `max-metric router-lsa` ustawia koszt wszystkich łączy tranzytowych w Type-1 LSA na `65535` (`0xFFFF`), płynnie przekierowując ruch tranzytowy na równoległe węzły przy zachowaniu osiągalności lokalnych podsieci stub — a `max-metric router-lsa on-startup wait-for-bgp` chroni przed przedwczesnym przejęciem tranzytu zanim BGP zbiegnie po starcie!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przeanalizuj wynik `show ip ospf database external <prefix>` pole po polu: `Link State ID` (sieć), `Advertising Router` (RID ASBR lub translatora NSSA), `Metric Type` (`1` vs `2`) i `Forward Address` (`0.0.0.0` vs niezerowy). Jasno rozgranicz, dlaczego `Type 3` zmienia `Advertising Router` na każdym ABR (granica wektorowa między obszarami), podczas gdy `Type 5` zachowuje oryginalny RID ASBR (stąd potrzeba `Type 4` przy `FA = 0.0.0.0`).',
        'Warunki wstępne: oznaczaj wszystkie redystrybuowane trasy tagiem (`set tag`) i nakładaj limity `redistribute maximum-prefix` przed aktywacją progów `max-lsa`; upewnij się, że każdy NSSA ABR oraz ASBR we wspólnym DMZ niezawodnie ogłasza podsieć lub loopback `FA` do Area 0 jako `O`/`O IA`.',
        'Ograniczenia platformy: Catalyst 9300 Network Essentials nakłada limit ~1000 dynamicznych tras OSPF niezależnie od `max-lsa`; na Catalyst 9500/8300/8500 ochrona `max-lsa` jest domyślnie wyłączona (`0` / brak limitu), wystawiając urządzenie na zalanie tablicą BGP bez jawnej konfiguracji (np. `max-lsa 12000 75`).',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie zbyt niskiego progu `max-lsa` bez `warning-only` zrywa WSZYSTKIE sąsiedztwa OSPF na routerze równocześnie (domyślny stan `ignore` przez 5 minut!), zamieniając częściowy błąd redystrybucji w pełną izolację routera rdzeniowego.',
        'Deterministyczny rollback: pamiętaj o wykonaniu `no max-metric router-lsa` natychmiast po zakończeniu okna prac; jeśli `max-lsa` wprowadził proces w stan `ignore`, najpierw usuń błędną redystrybucję, po czym natychmiast przywróć sąsiedztwa przez `clear ip ospf process` lub `no max-lsa`.'
      ],
      cliTitles: [
        'Ochrona LSDB przed przeciążeniem, limit redystrybucji i płynny drenaż Stub-Router',
        'Inspekcja LSA Type-1/3/4/5/7, Forwarding Address i liczników overload + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip ospf database external 192.168.50.0` potwierdza obecność Type-5 LSA w LSDB (`Age: 412`, `Forward Address: 10.10.99.254`, `Tag: 65200`), lecz `show ip ospf rib 192.168.50.0` jest puste, ponieważ adres `10.10.99.254` nie posiada trasy wewnątrz- ani międzyobszarowej OSPF (`O` lub `O IA`).',
      comparisonTable: {
        title: 'Macierz referencyjna typów LSA w OSPFv2 (Type 1–7)',
        headers: ['Typ LSA', 'Oficjalna nazwa', 'Nadawca', 'Zasięg zalewania', 'Kluczowa rola / zastrzeżenie'],
        rows: [
          ['Type 1', 'Router LSA', 'Każdy router OSPF', 'Tylko własny obszar', 'Przenosi łącza P2P/Transit/Stub/VLink; `65535` = Stub Router'],
          ['Type 2', 'Network LSA', 'DR w Broadcast/NBMA', 'Tylko własny obszar', 'Pomijany przy `ip ospf network point-to-point`'],
          ['Type 3', 'Summary LSA', 'ABR', 'Między obszarami (przez Area 0)', 'Adv Router przepisywany na każdym ABR; sumaryzowany przez `area range`'],
          ['Type 4', 'ASBR Summary LSA', 'ABR', 'Między obszarami (przez Area 0)', 'Wskazuje na RID ASBR; nieużywany przy `FA != 0.0.0.0`'],
          ['Type 5', 'AS External LSA', 'ASBR (lub NSSA ABR)', 'Cała domena (poza Stub/NSSA)', 'Adv Router bez zmian; `FA` wymaga trasy `O`/`O IA`'],
          ['Type 7', 'NSSA External LSA', 'ASBR wewnątrz NSSA', 'Tylko macierzyste NSSA', 'Tłumaczony na Type 5 (`P-bit`) przez ABR z najwyższym RID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Redystrybuowana trasa `192.168.50.0/24` widnieje w `show ip ospf database external` na każdym routerze rdzeniowym, lecz `show ip route 192.168.50.0` nie istnieje poza ASBR',
          causes: [
            'LSA Type-5 (lub przetłumaczony z Type-7) niesie niezerowy `Forward Address` (`10.10.99.254`), a adres `10.10.99.254` NIE jest osiągalny trasą OSPF `O` ani `O IA` (wycięty przez `prefix-suppression`, odfiltrowany na ABR przez `area range ... not-advertise` lub nieogłaszany w OSPF).'
          ],
          resolution: [
            'Uruchom `show ip ospf database external 192.168.50.0`, odczytaj pole `Forward Address` i sprawdź `show ip route <FA>` na routerach docelowych.',
            'Ogłoś podsieć lub loopback `FA` w OSPF (`O`/`O IA`) bez tłumienia prefiksów ALBO włącz `area <id> nssa translate type7 suppress-fa` na translatorach ABR, aby wymusić `FA = 0.0.0.0`.'
          ]
        },
        {
          symptom:
            'Wszystkie sąsiedztwa OSPF zrywają się równocześnie z komunikatem `%OSPF-4-MAX_LSA_EXCEEDED` zaraz po modyfikacji route-map redystrybucji na routerze brzegowym',
          causes: [
            'Pominięta klauzula `match` w `route-map` redystrybucji wpuściła tysiące tras BGP/static do OSPF, przekraczając limit `max-lsa` bez `warning-only` i wprowadzając proces w stan wstrzymania `ignore`.'
          ],
          resolution: [
            'Najpierw usuń lub popraw błędny wpis `redistribute` na ASBR (`no redistribute bgp ...`), aby zbić liczbę LSA Type-5.',
            'Zweryfikuj stan komendą `show ip ospf max-lsa` i wywołaj `clear ip ospf process`, by natychmiast odbudować sąsiedztwa.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dokładnie trzy warunki na interfejsie sprawiają, że Cisco IOS-XE wpisuje niezerowy `Forwarding Address` do zewnętrznego LSA Type-5?',
          a: 'IOS-XE ustawia niezerowy Forwarding Address (równy adresowi next-hop trasy zewnętrznej) w Type-5 LSA WYŁĄCZNIE wtedy, gdy interfejs wyjściowy do tego next-hopa na ASBR: (1) ma włączony OSPF, (2) NIE jest skonfigurowany jako `passive-interface`, oraz (3) używa typu sieci `Broadcast` lub `NBMA` (nie `point-to-point`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `show ip ospf database external` na routerze rdzeniowym może pokazywać poprawny wpis Type-5 LSA, podczas gdy `show ip ospf rib` i `show ip route` całkowicie go pomijają?',
          a: 'Gdy Type-5 LSA zawiera niezerowy `Forwarding Address`, RFC 2328 wymaga od każdego routera posiadania aktywnej trasy OSPF `O` lub `O IA` prowadzącej do tego adresu `FA` (trasa statyczna, connected nieogłoszona, BGP czy zewnętrzna nie wystarczą). Jeśli `FA` został stłumiony lub usunięty z OSPF, zewnętrzny LSA zostaje osierocony w LSDB.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `max-metric router-lsa on-startup wait-for-bgp` zapobiega cichym czarnym dziurom tranzytowym po restarcie routera rdzeniowego?',
          a: 'Po przeładowaniu OSPF zbiega zwykle w kilka sekund, natomiast pełne tablice iBGP/eBGP ładują się 30–90 sekund. Bez `max-metric router-lsa on-startup wait-for-bgp` OSPF natychmiast przyciąga ruch tranzytowy przez na wpół zbieżny router — gubiąc pakiety do jeszcze niepobranych prefiksów BGP. Ogłaszanie metryki `65535` do czasu pełnej zbieżności BGP bezpiecznie utrzymuje tranzyt na zapasowym rdzeniu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego na produkcyjnych rdzeniach należy wdrażać najpierw `max-lsa <limit> 75 warning-only` (obok `redistribute maximum-prefix`) zamiast twardego wyłączenia procesu przez `max-lsa`?',
          a: 'Twardy `max-lsa` chroni pamięć przed wielkimi wyciekami, jednak zaniżony próg zrywa *wszystkie* sąsiedztwa OSPF na urządzeniu jednocześnie (stan `ignore`), zamieniając lokalny błąd redystrybucji w pełny blackout kampusu. Tryb `warning-only` + `redistribute maximum-prefix` ogranicza wyciek już na brzegu ASBR i alarmuje przez syslog.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie czarnej dziury niezerowego Forwarding Address oraz płynnego drenażu Stub-Router',
        objectives: [
          'Zaobserwować zachowanie niezerowego `Forwarding Address` dla Type-5/Type-7 w `show ip ospf database` i `show ip ospf rib`.',
          'Zweryfikować przełączenie ruchu tranzytowego przez `max-metric router-lsa` przy zachowaniu podsieci stub.'
        ],
        steps: [
          'Skonfiguruj NSSA (`area 20 nssa`) w łańcuchu `ASBR-1 -> ABR-1 -> CORE-1` i redystrybuuj `192.168.50.0/24` do OSPF na `ASBR-1`; sprawdź niezerowy `FA` w `show ip ospf database external` na `CORE-1`.',
          'Odfiltruj podsieć `FA` z Area 0 na `ABR-1` (`area 20 range ... not-advertise`) i potwierdź, że `192.168.50.0/24` widnieje w LSDB `CORE-1`, lecz znika z `show ip route`.',
          'Przywróć osiągalność `FA` (lub ustaw `area 20 nssa translate type7 suppress-fa`), a następnie włącz `max-metric router-lsa` na `CORE-1`, obserwując natychmiastowe przerzucenie tranzytu na `CORE-2`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. rt-ospf-area-design-stub-nssa
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-area-design-stub-nssa',
    {
      title: 'Проєктування багатозонового OSPF: неперервність магістралі, Stub, Totally Stubby, NSSA і вибори транслятора Type-7/5',
      designBrief:
        'Будуйте масштабовані багатозонові домени OSPF з урахуванням правил неперервності магістралі Area 0, порівняння Stub, Totally Stubby та NSSA (`no-summary`, `default-information-originate`) і детермінованих виборів транслятора Type-7/5 за RFC 3101.',
      overview:
        'Дворівнева ієрархія OSPF (`Area 0` магістраль плюс не-магістральні зони `1..N`) масштабує корпоративну маршрутизацію, ізолюючи лавини Type-1/2 LSDB всередині зон та обмінюючись стиснутими Type-3 префіксами через ABR. Однак багатозонові проєкти тихо ламаються при розриві звʼязності Area 0 (коли ABR за правилом запобігання петлям відкидають Type-3 LSA з не-магістральної зони) або коли інженери вмикають `NSSA`, очікуючи автоматичний маршрут за замовчуванням — і виявляють, що звичайний NSSA не інʼєктує *жодного* default-маршруту без явного `default-information-originate` чи режиму Totally NSSA (`no-summary`)! Так само критично у вузлах із двома NSSA ABR розуміти вибори транслятора Type-7-у-Type-5 за `RFC 3101` (перемагає найбільший Router-ID), скидання `P-bit` (`no-redistribution`) та поведінку `translate type7 always`.',
      keyConcepts: [
        {
          term: 'Неперервність Area 0 та правило ABR щодо запобігання міжзоновим петлям',
          detail:
            'Кожна не-магістральна зона МУСИТЬ підключатися безпосередньо (або через Virtual Link) до Area 0, а сама Area 0 має бути єдиним неперервним фрагментом. За `RFC 2328` / `RFC 3509` справжній ABR Cisco (що має активний інтерфейс в Area 0 ТА іншій зоні X) відмовляється будувати маршрути з Type-3 Summary LSA, отриманих усередині не-магістральної зони X — це блокує петлі, але ізолює зону X, якщо її ABR втратить усі робочі канали в Area 0!'
        },
        {
          term: 'Stub проти Totally Stubby (`area X stub no-summary`)',
          detail:
            'Звичайний `Stub` (`area X stub` на ВСІХ маршрутизаторах зони) блокує Type 4 і 5 LSA, а ABR вводить Type-3 `0.0.0.0/0` за замовчуванням (зберігаючи міжзонові Type-3 префікси). `Totally Stubby` додає `no-summary` ТІЛЬКИ на ABR — відсікаючи Type 3, 4 і 5 LSA, щоб філіальні маршрутизатори тримали лише внутрішньозонові префікси та єдиний Type-3 `0.0.0.0/0`.'
        },
        {
          term: 'NSSA (`area X nssa`) і пастка відсутнього маршруту за замовчуванням',
          detail:
            'На відміну від Stub, `area X nssa` (на ВСІХ маршрутизаторах усередині NSSA) дозволяє локальну редистрибуцію на ASBR у вигляді `Type 7` LSA, блокуючи зовнішні `Type 4/5` із магістралі. КРИТИЧНИЙ НЮАНС: стандартний `area X nssa` НЕ генерує `0.0.0.0/0` автоматично! Потрібно явно додати `area X nssa default-information-originate` (вводить Type-7 `0.0.0.0/0`) або увімкнути Totally NSSA (`area X nssa no-summary` на ABR, що створює Type-3 `0.0.0.0/0`).'
        },
        {
          term: 'Вибори транслятора Type-7 у Type-5 за RFC 3101 та семантика `P-bit`',
          detail:
            'Коли два резервні ABR зʼєднують NSSA з Area 0, лише ОДИН ABR транслює `Type 7` у `Type 5` задля уникнення дублювання в LSDB — автоматично перемагає ABR із **найвищим Router-ID**. Type-7 LSA транслюється ЛИШЕ при встановленому біті `P-bit` (Propagate); опції `redistribute ... nssa-only` або `no-redistribution` на ABR-ASBR керують тим, чи залишаються маршрути локальними, чи потрапляють у Area 0.'
        },
        {
          term: 'Узгодження бітів `E-bit` / `N-bit` у Hello та `no-redistribution` на ABR-ASBR',
          detail:
            'Кожен маршрутизатор на лінку OSPF ПОВИНЕН мати ідентичні прапорці зони в пакетах Hello (`E=1, N=0` Standard; `E=0, N=0` Stub; `E=0, N=1` NSSA) — інакше сусідство не вийде навіть зі стану `DOWN`! Коли ABR одночасно виступає ASBR, `area X nssa no-redistribution` забороняє редистрибуйованим маршрутам потрапляти всередину NSSA як Type 7, залишаючи їхній експорт як Type 5 в Area 0.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: лаконічно порівняйте всі 4 спеціальні типи зон за фільтрацією LSA та генерацією `0.0.0.0/0`: `Stub` ріже `4/5` (+ Type-3 default); `Totally Stubby` ріже `3/4/5` (+ Type-3 default); `NSSA` ріже `4/5`, дозволяє локальний `Type 7` і НЕ дає default без окремої команди; `Totally NSSA` ріже `3/4/5`, дозволяє `Type 7` і автоматично додає Type-3 default.',
        'Передумови: забезпечте фізичну/резервну неперервність Area 0 (мінімум два шляхи, щоб магістраль не розпалася), зафіксуйте передбачувані `router-id` на подвійних NSSA ABR для детермінованої трансляції Type-7/5 та переконайтеся в наявності єдиних команд `area X stub` чи `area X nssa` на всіх маршрутизаторах зони.',
        'Обмеження платформи: модифікатор `no-summary` — це розширення Cisco, яке вводиться ВИКЛЮЧНО на ABR (`area X stub no-summary` / `area X nssa no-summary`), тоді як внутрішні маршрутизатори тримають базові `area X stub` / `area X nssa`. Catalyst 9300 Network Essentials достатній для простих stub-зон доступу, а складні схеми з кількома NSSA ABR і VRF краще будувати на Network Advantage або Catalyst 9500/8300.',
        'Попередження про операційний ризик: переведення робочої стандартної зони в `stub` чи `nssa` наживо миттєво розриває ВСІ сусідства всередині зони (`E-bit`/`N-bit` невідповідність у Hello), доки команду не буде введено на кожному учаснику! Виконуйте таку конверсію виключно у вікні обслуговування (від периферії до ABR або пакетною автоматизацією).',
        'Детермінований відкат: збережіть початкові блоки `area <id>` до змін; якщо сусідства застрягли через невідповідність `E/N` (`show ip ospf statistics error`), або завершіть команду на відсталому сусідові, або негайно скасуйте `no area X stub`/`no area X nssa` на ABR.'
      ],
      cliTitles: [
        'Подвійні ABR у режимі Totally NSSA з фіксованим пріоритетом транслятора та Default Originate',
        'Перевірка ролі NSSA, виборів транслятора Type-7/5 і зменшення LSDB + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip ospf 100` на `C9500-ABR-02` (`RID 10.255.0.20`) підтверджує `It is a NSSA area`, `Generating default route into NSSA area (Type-3, no-summary)` та активний статус `Perform type-7/type-5 LSA translation` для філіального Type-7 LSA `172.30.99.0` із тегом `3000`.',
      comparisonTable: {
        title: 'Порівняльна матриця типів зон OSPF',
        headers: ['Тип зони', 'Дозволені всередині LSA', 'Локальний ASBR дозволено?', 'Поведінка маршруту за замовчуванням', 'Обсяг налаштування'],
        rows: [
          ['Standard Area', 'Type 1, 2, 3, 4, 5', 'Так (Type 5)', 'Немає без `default-information originate`', 'Режим за замовчуванням'],
          ['Stub Area', 'Type 1, 2, 3 (+ Type 3 `0/0`)', 'Ні', 'Автоматичний Type-3 `0.0.0.0/0` (cost 1)', '`area X stub` на ВСІХ маршрутизаторах'],
          ['Totally Stubby', 'Type 1, 2 (+ лише Type 3 `0/0`)', 'Ні', 'Автоматичний Type-3 `0.0.0.0/0`', '`area X stub no-summary` лише на ABR'],
          ['NSSA', 'Type 1, 2, 3, 7', 'Так (Type 7)', 'НЕМАЄ авто-default! Додайте `default-information-originate`', '`area X nssa` на ВСІХ маршрутизаторах'],
          ['Totally NSSA', 'Type 1, 2, 7 (+ Type 3 `0/0`)', 'Так (Type 7)', 'Автоматичний Type-3 `0.0.0.0/0`', '`area X nssa no-summary` лише на ABR']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після переведення філії (`Area 30`) у стандартний `area 30 nssa` локальні маршрутизатори бачать міжзонові префікси Type-3 з Area 0, але повністю втрачають маршрут `0.0.0.0/0` в інтернет',
          causes: [
            'Стандартний режим `area 30 nssa` (без `no-summary`) блокує вхідні Type-5 `0.0.0.0/0` із Area 0 і НЕ генерує маршрут за замовчуванням автоматично з боку ABR.'
          ],
          resolution: [
            'Додайте `area 30 nssa default-information-originate` на NSSA ABR (інʼєкція Type-7 `0.0.0.0/0`), АБО переведіть ABR на Totally NSSA (`area 30 nssa no-summary`), який автоматично генерує Type-3 `0.0.0.0/0`.'
          ]
        },
        {
          symptom:
            'Редистрибуйований статичний маршрут філії `172.30.99.0/24` видно в `Area 30` як Type-7 LSA, але маршрутизатори Area 0 не отримують його як Type-5 LSA',
          causes: [
            'Обраний транслятор NSSA ABR (найвищий RID) відмовив або мав `no area 30 nssa translate`, або ж у Type-7 LSA було скинуто `P-bit = 0` (`nssa-only` / ABR-ASBR).',
            'Ненульовий Forwarding Address усередині NSSA недосяжний з Area 0.'
          ],
          resolution: [
            'Перевірте `show ip ospf 100 | section Area 30` на обох ABR щодо наявності `Perform type-7/type-5 LSA translation` та виконайте `show ip ospf database nssa-external 172.30.99.0`, перевіряючи `Options: (Type-7, P-bit set)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому переведення існуючої філіальної зони зі `Stub` у стандартний `NSSA` (`area X nssa`) миттєво обриває інтернет-трафік за замовчуванням, якщо пропустити одне додаткове ключове слово?',
          a: 'У зоні `Stub` ABR автоматично вводить Type-3 `0.0.0.0/0`. Стандартний `area X nssa` блокує зовнішні Type-5 LSA (включно з магістральним `0.0.0.0/0`), але НЕ створює жодного маршруту за замовчуванням автоматично! Слід явно додати `area X nssa default-information-originate` (Type-7 default) або застосувати `area X nssa no-summary` (Type-3 default).',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається всередині OSPF ABR при падінні його останнього активного лінку в Area 0 — чому віддалені маршрутизатори в Area 10 припиняють приймати Type-3 Summary LSA по іншому вцілілому шляху Area 10?',
          a: 'Доки ABR має *хоча б один* налаштований піднятий інтерфейс в Area 0 (або за `RFC 3509` активне сусідство в Area 0), він виконує правило антипетльової безпеки: ніколи не встановлювати маршрути з Type-3 Summary LSA, прийнятих із не-магістральної зони (`Area 10`). При розпаді Area 0 за цим ABR міжзоновий трафік падає, доки Virtual Link або ремонт каналу не відновлять неперервність магістралі.',
          difficulty: 'Principal'
        },
        {
          q: 'Між двома резервними NSSA ABR (`ABR-1 RID 10.255.0.10` та `ABR-2 RID 10.255.0.20`) як RFC 3101 обирає транслятора Type-7-у-Type-5 і коли варто примусово вказати `translate type7 always`?',
          a: 'RFC 3101 детерміновано обирає NSSA ABR із **найвищим Router-ID** (`ABR-2`) для трансляції Type-7 у Type-5, щоб не дублювати однакові Type-5 LSA в Area 0. При падінні `ABR-2` роль плавно переймає `ABR-1`; параметр `translate type7 always` використовують лише тоді, коли обидва ABR свідомо мають транслювати одночасно задля специфічної асиметричної сумісності.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка саме розбіжність у заголовках Hello блокує вихід двох напряму зʼєднаних комутаторів зі стану `DOWN`, якщо лише один із них має `area 30 stub`?',
          a: 'Кожен Hello-пакет OSPF несе прапорці можливостей включно з `E-bit` (ExternalRoutingCapability) і `N-bit` (NSSA). Стандартна зона виставляє `E=1, N=0`, а Stub — `E=0, N=0`. Оскільки прапорці зобовʼязані збігатися перед формуванням сусідства, IOS-XE відкидає Hello сусіда (`Stub/NSSA mismatch` у `show ip ospf statistics error`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова подвійного ABR Totally NSSA та перевірка перемикання транслятора Type-7/5 за RFC 3101',
        objectives: [
          'Продемонструвати відсутність маршруту `0.0.0.0/0` у стандартному `NSSA` проти автоматичного Type-3 default у `Totally NSSA`.',
          'Спостерігати перехід ролі транслятора Type-7/5 за RFC 3101 від ABR із найбільшим RID до резервного ABR.'
        ],
        steps: [
          'Зберіть `Area 30` за двома ABR (`ABR-1 RID 10.255.0.10`, `ABR-2 RID 10.255.0.20`) і увімкніть `area 30 nssa` на всіх інтерфейсах Area 30; переконайтеся, що `show ip route` філії не містить `0.0.0.0/0`.',
          'Додайте `no-summary` на обох ABR (`area 30 nssa no-summary`), редистрибуйте `172.30.99.0/24` на філіальному ASBR і підтвердьте, що `ABR-2` отримує `Perform type-7/type-5 LSA translation`.',
          'Ізолюйте `ABR-2` від Area 0 й переконайтеся, що `ABR-1` автоматично перебирає роль транслятора Type-7/5 і зберігає `172.30.99.0/24` в Area 0.'
        ]
      }
    },
    {
      title: 'Projektowanie wieloobszarowego OSPF: ciągłość szkieletu, Stub, Totally Stubby, NSSA oraz elekcja translatora Type-7/5',
      designBrief:
        'Projektuj skalowalne wieloobszarowe domeny OSPF w oparciu o ciągłość szkieletu Area 0, porównanie Stub, Totally Stubby i NSSA (`no-summary`, `default-information-originate`) oraz deterministyczną elekcję translatora Type-7/5 wg RFC 3101.',
      overview:
        'Dwupoziomowa hierarchia OSPF (szkielet `Area 0` oraz obszary spoza szkieletu `1..N`) skaluje sieci korporacyjne, zamykając zalewanie Type-1/2 LSDB wewnątrz obszarów i wymieniając skrócone prefiksy Type-3 przez ABR. Projekty wieloobszarowe zawodzą jednak po cichu, gdy `Area 0` utraci ciągłość (wtedy ABR zgodnie z regułą zapobiegania pętlom odrzucają Type-3 LSA z obszarów nieszkeletowych) albo gdy inżynier wdraża `NSSA`, oczekując automatycznej trasy domyślnej — po czym odkrywa, że zwykłe NSSA nie wstrzykuje *żadnego* `0.0.0.0/0` bez jawnego `default-information-originate` lub trybu Totally NSSA (`no-summary`)! Równie kluczowe przy parze NSSA ABR jest opanowanie elekcji translatora Type-7-na-Type-5 wg `RFC 3101` (wygrywa najwyższy Router-ID), zerowania `P-bit` (`no-redistribution`) oraz zachowania `translate type7 always`.',
      keyConcepts: [
        {
          term: 'Ciągłość Area 0 i reguła ABR zapobiegania pętlom międzyobszarowym',
          detail:
            'Każdy obszar nieszkeletowy MUSI łączyć się bezpośrednio (lub przez Virtual Link) z Area 0, a samo Area 0 musi pozostać spójne. Zgodnie z `RFC 2328` / `RFC 3509` prawdziwy ABR Cisco (mający aktywny interfejs w Area 0 ORAZ innym obszarze X) odmawia obliczania tras z Type-3 Summary LSA odebranych wewnątrz obszaru X — zapobiega to pętlom, lecz odcina obszar X, jeśli jego ABR utraci wszystkie działające łącza w Area 0!'
        },
        {
          term: 'Stub vs Totally Stubby (`area X stub no-summary`)',
          detail:
            'Zwykły `Stub` (`area X stub` na WSZYSTKICH routerach obszaru) blokuje LSA Type 4 i 5, a ABR wstrzykuje Type-3 `0.0.0.0/0` (z zachowaniem międzyobszarowych prefiksów Type-3). `Totally Stubby` dodaje `no-summary` WYŁĄCZNIE na ABR — wycinając LSA Type 3, 4 i 5, aby routery oddziałowe przechowywały tylko trasy lokalne oraz jedną trasę Type-3 `0.0.0.0/0`.'
        },
        {
          term: 'NSSA (`area X nssa`) i pułapka braku trasy domyślnej',
          detail:
            'W przeciwieństwie do Stub, `area X nssa` (konfigurowane na WSZYSTKICH routerach w NSSA) zezwala na lokalną redystrybucję na ASBR w postaci `Type 7` LSA, blokując przychodzące `Type 4/5` ze szkieletu. KRYTYCZNY NIUANS: standardowe `area X nssa` NIE generuje automatycznie trasy domyślnej! Musisz jawnie dopisać `area X nssa default-information-originate` (wstrzykuje Type-7 `0.0.0.0/0`) albo użyć Totally NSSA (`area X nssa no-summary` na ABR, które tworzy Type-3 `0.0.0.0/0`).'
        },
        {
          term: 'Elekcja translatora Type-7 na Type-5 wg RFC 3101 oraz semantyka `P-bit`',
          detail:
            'Gdy dwa nadmiarowe ABR łączą NSSA z Area 0, tylko JEDEN ABR tłumaczy `Type 7` na `Type 5`, aby nie dublować zalewania LSDB — automatycznie wygrywa ABR o **najwyższym Router-ID**. LSA Type-7 jest tłumaczone WYŁĄCZNIE wtedy, gdy ma ustawiony bit `P-bit` (Propagate); opcje `redistribute ... nssa-only` lub `no-redistribution` na ABR-ASBR decydują, czy trasy pozostają lokalne, czy trafiają do Area 0.'
        },
        {
          term: 'Zgodność flag `E-bit` / `N-bit` w Hello oraz `no-redistribution` na ABR-ASBR',
          detail:
            'Wszystkie routery na łączu OSPF MUSZĄ uzgadniać flagi obszaru w pakietach Hello (`E=1, N=0` Standard; `E=0, N=0` Stub; `E=0, N=1` NSSA) — niezgodność zatrzymuje sąsiedztwo jeszcze przed wyjściem ze stanu `DOWN`! Gdy NSSA ABR pełni też rolę ASBR, `area X nssa no-redistribution` blokuje wejście redystrybuowanych tras do NSSA jako Type 7, nadal eksportując je jako Type 5 do Area 0.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zwięźle zestaw cztery specjalne typy obszarów pod kątem filtrowania LSA i trasy domyślnej: `Stub` odrzuca `4/5` (+ Type-3 default); `Totally Stubby` odrzuca `3/4/5` (+ Type-3 default); `NSSA` odrzuca `4/5`, dopuszcza lokalne `Type 7` i NIE tworzy trasy domyślnej bez jawnej opcji; `Totally NSSA` odrzuca `3/4/5`, dopuszcza `Type 7` i automatycznie generuje Type-3 default.',
        'Warunki wstępne: zapewnij nadmiarowość szkieletu Area 0 (minimum dwie ścieżki, by szkielet nigdy nie uległ podziałowi), ustal deterministyczne `router-id` na parze NSSA ABR dla przewidywalnej elekcji translatora Type-7/5 oraz zweryfikuj jednakowe polecenia `area X stub` lub `area X nssa` na każdym routerze obszaru.',
        'Ograniczenia platformy: modyfikator `no-summary` to rozszerzenie Cisco wpisywane WYŁĄCZNIE na ABR (`area X stub no-summary` / `area X nssa no-summary`), podczas gdy routery wewnętrzne zachowują samo `area X stub` / `area X nssa`. Catalyst 9300 Network Essentials wystarcza do prostych obszarów stub dostępowych, natomiast wielokrotne tłumaczenia NSSA i VRF wymagają Network Advantage lub platform Catalyst 9500/8300.',
        'Ostrzeżenie o ryzyku operacyjnym: konwersja aktywnego obszaru standardowego na `stub` lub `nssa` na żywo natychmiast zrywa WSZYSTKIE sąsiedztwa w tym obszarze (niezgodność flag `E-bit`/`N-bit` w Hello), dopóki nie zaktualizujesz każdego routera! Zawsze wykonuj zmianę w oknie serwisowym, zaczynając od routerów brzegowych lub przez równoczesne wdrożenie z automatyzacji.',
        'Deterministyczny rollback: zachowaj sprzed zmiany sekcje `area <id>`; jeśli sąsiedztwa utkną na niezgodności `E/N` (`show ip ospf statistics error`), uzupełnij polecenie `area X stub`/`nssa` na pominiętym sąsiedzie albo natychmiast wycofaj `no area X stub`/`no area X nssa` na ABR.'
      ],
      cliTitles: [
        'Podwójny ABR w trybie Totally NSSA z jawnym priorytetem translatora i Default Originate',
        'Weryfikacja roli NSSA, elekcji translatora Type-7/5 oraz redukcji LSDB + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip ospf 100` na `C9500-ABR-02` (`RID 10.255.0.20`) potwierdza `It is a NSSA area`, `Generating default route into NSSA area (Type-3, no-summary)` oraz aktywne `Perform type-7/type-5 LSA translation` dla oddziałowego LSA Type-7 `172.30.99.0` z tagiem `3000`.',
      comparisonTable: {
        title: 'Macierz porównawcza typów obszarów OSPF',
        headers: ['Typ obszaru', 'Dozwolone typy LSA wewnątrz', 'Lokalny ASBR dozwolony?', 'Zachowanie trasy domyślnej', 'Zakres konfiguracji'],
        rows: [
          ['Standard Area', 'Type 1, 2, 3, 4, 5', 'Tak (Type 5)', 'Brak bez `default-information originate`', 'Tryb domyślny'],
          ['Stub Area', 'Type 1, 2, 3 (+ Type 3 `0/0`)', 'Nie', 'Auto Type-3 `0.0.0.0/0` (koszt 1)', '`area X stub` na WSZYSTKICH routerach'],
          ['Totally Stubby', 'Type 1, 2 (+ tylko Type 3 `0/0`)', 'Nie', 'Auto Type-3 `0.0.0.0/0`', '`area X stub no-summary` tylko na ABR'],
          ['NSSA', 'Type 1, 2, 3, 7', 'Tak (Type 7)', 'BRAK auto-default! Dodaj `default-information-originate`', '`area X nssa` na WSZYSTKICH routerach'],
          ['Totally NSSA', 'Type 1, 2, 7 (+ Type 3 `0/0`)', 'Tak (Type 7)', 'Auto Type-3 `0.0.0.0/0`', '`area X nssa no-summary` tylko na ABR']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po konwersji oddziału (`Area 30`) do standardowego `area 30 nssa` routery lokalne widzą trasy międzyobszarowe Type-3 z Area 0, lecz tracą całkowicie trasę domyślną `0.0.0.0/0` do internetu',
          causes: [
            'Standardowe `area 30 nssa` (bez `no-summary`) blokuje przychodzące Type-5 `0.0.0.0/0` z Area 0 i NIE wstrzykuje automatycznie trasy domyślnej z ABR.'
          ],
          resolution: [
            'Dodaj `area 30 nssa default-information-originate` na NSSA ABR (wstrzykując Type-7 `0.0.0.0/0`), ALBO przełącz ABR na Totally NSSA (`area 30 nssa no-summary`), które samoczynnie generuje Type-3 `0.0.0.0/0`.'
          ]
        },
        {
          symptom:
            'Redystrybuowana trasa statyczna oddziału `172.30.99.0/24` pojawia się w `Area 30` jako Type-7 LSA, jednak routery w Area 0 nigdy nie otrzymują jej jako Type-5 LSA',
          causes: [
            'Wybrany translator NSSA ABR (najwyższy RID) uległ awarii lub miał `no area 30 nssa translate`, albo w Type-7 LSA wyzerowano `P-bit = 0` (`nssa-only` / ABR jako ASBR).',
            'Niezerowy Forwarding Address w NSSA jest nieosiągalny z Area 0.'
          ],
          resolution: [
            'Sprawdź `show ip ospf 100 | section Area 30` na obu ABR pod kątem `Perform type-7/type-5 LSA translation` oraz uruchom `show ip ospf database nssa-external 172.30.99.0`, weryfikując `Options: (Type-7, P-bit set)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełączenie istniejącego obszaru oddziałowego ze `Stub` na standardowe `NSSA` (`area X nssa`) natychmiast przerywa ruch do internetu przez trasę domyślną, jeśli pominie się jedno dodatkowe słowo kluczowe?',
          a: 'ABR w obszarze `Stub` automatycznie generuje Type-3 `0.0.0.0/0`. Standardowe `area X nssa` wycina zewnętrzne Type-5 LSA (w tym szkieletową trasę `0.0.0.0/0`), ale NIE tworzy samoczynnie żadnej trasy domyślnej! Konieczne jest dopisanie `area X nssa default-information-originate` (Type-7 default) lub użycie `area X nssa no-summary` (Type-3 default).',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się wewnątrz OSPF ABR po utracie ostatniego aktywnego łącza w Area 0 — dlaczego odległe routery w Area 10 nagle przestają przyjmować Type-3 Summary LSA inną działającą drogą przez Area 10?',
          a: 'Dopóki ABR utrzymuje *jakikolwiek* skonfigurowany działający interfejs w Area 0 (lub wg `RFC 3509` aktywne sąsiedztwo w Area 0), stosuje regułę anty-pętlową: nigdy nie instalować tras z Type-3 Summary LSA odebranych z obszaru spoza szkieletu (`Area 10`). Jeśli Area 0 ulegnie podziałowi za tym ABR, ruch międzyobszarowy zanika do czasu przywrócenia spójności szkieletu przez Virtual Link lub naprawę łącza.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak RFC 3101 wybiera translatora Type-7-na-Type-5 między dwoma nadmiarowymi NSSA ABR (`ABR-1 RID 10.255.0.10` i `ABR-2 RID 10.255.0.20`) i kiedy warto wymusić `translate type7 always`?',
          a: 'RFC 3101 deterministycznie wybiera NSSA ABR o **najwyższym Router-ID** (`ABR-2`) do tłumaczenia Type-7 na Type-5, zapobiegając duplikatom LSA w Area 0. Po awarii `ABR-2` rolę płynnie przejmuje `ABR-1`; opcję `translate type7 always` stosuje się tylko wtedy, gdy oba ABR celowo muszą tłumaczyć równocześnie dla specyficznej asymetrii lub starszego sprzętu.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka dokładnie niezgodność w pakietach Hello blokuje dwa bezpośrednio połączone przełączniki w stanie `DOWN`, gdy tylko jeden z nich skonfigurował `area 30 stub`?',
          a: 'Każdy pakiet OSPF Hello przenosi flagi opcji obejmujące `E-bit` (ExternalRoutingCapability) i `N-bit` (NSSA). Obszar standardowy ustawia `E=1, N=0`, a Stub `E=0, N=0`. Ponieważ bity opcji muszą się zgadzać przed nawiązaniem sąsiedztwa, IOS-XE odrzuca pakiety Hello (`Stub/NSSA mismatch` w `show ip ospf statistics error`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie podwójnego ABR Totally NSSA i weryfikacja przełączenia translatora Type-7/5 wg RFC 3101',
        objectives: [
          'Zademonstrować brak trasy `0.0.0.0/0` w zwykłym `NSSA` vs automatyczny Type-3 default w `Totally NSSA`.',
          'Zaobserwować przejęcie roli translatora Type-7/5 wg RFC 3101 po awarii ABR z najwyższym RID.'
        ],
        steps: [
          'Zbuduj `Area 30` za parą ABR (`ABR-1 RID 10.255.0.10`, `ABR-2 RID 10.255.0.20`) z `area 30 nssa` na wszystkich interfejsach Area 30; potwierdź brak `0.0.0.0/0` w `show ip route` oddziału.',
          'Dodaj `no-summary` na obu ABR (`area 30 nssa no-summary`), redystrybuuj `172.30.99.0/24` na oddziałowym ASBR i zweryfikuj, że `ABR-2` przejmuje `Perform type-7/type-5 LSA translation`.',
          'Odizoluj `ABR-2` od Area 0 i potwierdź, że `ABR-1` płynnie awansuje do roli translatora Type-7/5, utrzymując `172.30.99.0/24` w Area 0.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 11. rt-ospf-path-selection-e1-e2
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-path-selection-e1-e2',
    {
      title: 'Порядок вибору шляхів OSPF за RFC 2328 / RFC 3101 (O > O IA > Type-1 [E1/N1] > Type-2 [E2/N2]), RFC 1583 і пастки метрик',
      designBrief:
        'Опануйте сувору ієрархію маршрутів OSPF (`O > O IA > E1/N1 > E2/N2`), правила розвʼязання рівності між RFC 3101 та RFC 1587, запобігання міжзоновим петлям через `no compatible rfc1583`, стандартизацію `auto-cost reference-bandwidth` і пастки асиметричних виходів `E1` проти `E2`.',
      overview:
        'Інженери, які переходять з EIGRP чи BGP на багатозоновий OSPF, часто вважають, що «найменша метрика завжди перемагає» — аж поки 10-гігабітний міжзоновий канал безумовно не програє 10-мегабітному внутрішньозоновому лінку з вартістю 10 000! OSPF жорстко дотримується спершу топологічної ієрархії шляхів (`Intra-Area O > Inter-Area O IA > Type-1 External [E1, N1] > Type-2 External [E2, N2]`) і лише потім порівнює числові метрики (`N1` належить до Type-1 поруч із `E1` — НІКОЛИ не ставте `E2 > N1`!). Тонкі нюанси `RFC 3101` (`Type-7 P-bit=1 > Type-5 > Type-7 P-bit=0` при точному збігу вартості зовнішнього маршруту), `no compatible rfc1583` (усунення петель ASBR при кількох ABR), стандартна пропускна здатність відліку `100 Mbps`, що зрівнює `1G/10G/25G/100G` до вартості `1`, та типова метрика `E2 20`, яка ігнорує внутрішні хопи WAN, регулярно спричиняють асиметричну маршрутизацію й приховані петлі.',
      keyConcepts: [
        {
          term: 'Сувора ієрархія вибору маршрутів за RFC 2328 / RFC 3101',
          detail:
            'OSPF порівнює допустимі шляхи до того самого префікса у непорушному порядку рівнів: (1) `O` (Intra-Area) бʼє `O IA`; (2) `O IA` бʼє всі зовнішні маршрути (`E1/N1/E2/N2`); (3) Type-1 External (`E1` і `N1`, сума внутрішньої та зовнішньої вартості) ЗАВЖДИ бʼють Type-2 External (`E2` і `N2`) попри метрику; (4) ЛИШЕ коли рівновартісні `Type-5` і `Type-7` збігаються за рівнем, зовнішньою метрикою ТА внутрішньою вартістю до FA/ASBR, `RFC 3101 Sec 2.5(6)(e)` застосовує `Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > найвищий RID` (`N1 > E1` і `N2 > E2` при точній нічиї — зворотне правило до старого `RFC 1587`!).'
        },
        {
          term: 'External Type 1 (`E1`) проти External Type 2 (`E2`) і правила розвʼязання рівності',
          detail:
            '`E2` (типово при `redistribute` в IOS-XE, початкова метрика `20` — або `1` з BGP!) несе незмінну зовнішню метрику, ігноруючи внутрішні переходи OSPF — використовуючи внутрішню вартість до ASBR/FA ЛИШЕ як tie-breaker при однаковій зовнішній метриці `E2`. `E1` (`metric-type 1`) додає внутрішні лінки до початкової метрики, гарантуючи вибір найближчого виходу WAN/ЦОД.'
        },
        {
          term: '`compatible rfc1583` проти `no compatible rfc1583` (стандарт `RFC 2328`)',
          detail:
            'Застарілий `RFC 1583` дозволяв обчислювати досяжність ASBR через не-магістральні шляхи нарівні з магістральними, що призводило до міжзонових петель за наявності кількох ABR із різною вартістю до ASBR. Сучасний IOS-XE за замовчуванням тримає `no compatible rfc1583` (`RFC 2328`), надаючи перевагу внутрішньозоновим шляхам і відсікаючи петлі — НІКОЛИ не змішуйте режими `rfc1583` на різних вузлах!'
        },
        {
          term: 'Пастка стандартизації `auto-cost reference-bandwidth`',
          detail:
            'Застаріла опорна смуга IOS-XE `100 Mbps` (`100`) за формулою `ref / bw` обчислює `cost = 1` однаково для `100M`, `1G`, `10G`, `25G`, `40G` та `100G`! Налаштування `auto-cost reference-bandwidth 1000000` (`1 Tbps`, де `100G=10`, `25G=40`, `10G=100`, `1G=1000`) ОБОВʼЯЗКОВО застосовується синхронно на КОЖНОМУ маршрутизаторі домену OSPF, інакше виникне асиметрія.'
        },
        {
          term: 'Пастка початкової метрики BGP-в-OSPF (`1`) та ручне перевизначення `ip ospf cost`',
          detail:
            'Важлива тонкість IOS-XE: `redistribute static/connected/eigrp` ставлять `E2` метрику `20`, тоді як `redistribute bgp` ставить `E2` метрику `1`! Оскільки `E2` ігнорує внутрішні переходи, випадкова редистрибуція з BGP з метрикою `1` перетягне на себе трафік усього кампусу, якщо не прикрити її `metric-type 1`, `metric` і `route-map` тегуванням.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розберіть задачку вибору маршруту крок за кроком: спершу `Prefix/Mask` (LPM завжди перший!), далі `Intra-Area O` > `Inter-Area O IA` > `Type-1 External (E1 vs N1)` > `Type-2 External (E2 vs N2)`, показуючи, коли `E2` дивиться на внутрішній шлях до ASBR/FA (лише при однаковому seed!) і чому `E1` є стандартом для резервованих виходів WAN.',
        'Передумови: уніфікуйте `auto-cost reference-bandwidth` (`100000` або `1000000`) на кожному пристрої OSPF із першого дня, перевірте однаковий режим `no compatible rfc1583` на змішаному парку (IOS/IOS-XE/NX-OS/FRR) та стандартизуйте `metric-type 1` + `set tag` у кожній `route-map` редистрибуції.',
        'Обмеження платформи: параметр `auto-cost reference-bandwidth` в IOS-XE приймає значення до `4,294,967` Mbps (~4.29 Tbps), а вартість інтерфейсу обмежена 16-бітним цілим `65535`. При `1 Tbps` (`1000000`) старий 10-мегабітний канал чисто упирається в межу `65535` без переповнення.',
        'Попередження про операційний ризик: зміна `auto-cost reference-bandwidth` лише на комутаторах Core при збереженні значення `100` на Distribution/Access миттєво породжує асиметричну маршрутизацію: Core рахує 25G як `40`, а Access як `1`, потенційно завертаючи потоки в обхід фаєрволів або через повільні резервні лінки.',
        'Детермінований відкат: збережіть базові `show ip ospf | include Reference|RFC|compatible` і `show ip route` перед коригуванням опорної смуги чи типу зовнішньої метрики; у разі зсуву шляхів повертайте `auto-cost reference-bandwidth <old>` або `metric-type 2` одночасно від периферії до ядра.'
      ],
      cliTitles: [
        'Уніфікована опорна смуга 1 Tbps, відповідність RFC 2328 та тегована редистрибуція E1',
        'Перевірка Reference Bandwidth, прапорця RFC 1583 і вибору E1/E2 + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip ospf 100` підтверджує єдину `Reference bandwidth unit is 1000000 mbps` і вимкнену сумісність `RFC 1583 compatibility is disabled`, а `show ip route 172.31.10.0` показує `type extern 1` із сумарною метрикою `60` (`50` базова + `10` за 100G внутрішній перехід) і тегом `65100` через найближчий `ASBR 10.255.0.11`.',
      comparisonTable: {
        title: 'Правила вибору шляхів OSPF і типові пастки метрик',
        headers: ['Сценарій порівняння', 'Переможний маршрут', 'Чому він перемагає', 'Типова операційна пастка'],
        rows: [
          ['`O` (cost 5000) проти `O IA` (cost 10)', '`O` (Intra-Area)', 'Внутрішньозоновий завжди бʼє міжзоновий', 'Сподівання, що менший cost примусить обрати `O IA`'],
          ['`O IA` (cost 2000) проти `E1` (cost 20)', '`O IA` (Inter-Area)', 'Міжзоновий завжди бʼє будь-який зовнішній', 'Backdoor `O` витісняє MPLS `O IA`!'],
          ['`E1` (разом 500) проти `E2` (cost 20)', '`E1` (External Type 1)', '`E1` завжди бʼє `E2` незалежно від метрики', 'Один ASBR з `E1` перетягує весь трафік від `E2`-ASBR'],
          ['`E2` (20, fwd 100) проти `E2` (10, fwd 5000)', '`E2` (seed 10)', 'Перемагає менша зовнішня `E2`-метрика', 'Трафік перетинає повільний WAN заради нижчого seed `E2`'],
          ['`N1` (разом 450) проти `E2` (seed 5)', '`N1` (Type-1 External)', 'Type-1 (`E1`/`N1`) ЗАВЖДИ бʼє Type-2 (`E2`/`N2`)', 'Помилкове ранжування `E2 > N1`'],
          ['`N1 (P=1)` проти `E1` (рівний cost 60)', '`N1` (Type-7, P-bit=1)', 'RFC 3101 Sec 2.5 обирає `Type-7 P=1 > Type-5 > Type-7 P=0` при точній нічиї', 'Хибне уявлення, що Type-5 бʼє Type-7 як у старому RFC 1587']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після запуску прямого оптичного лінку 25G між корпусами A і B поруч зі старим 1G-резервом `show ip route` ставить ОБИДВА лінки в рівновартісний ECMP (`1G + 25G`) і втрачає пакети',
          causes: [
            '`auto-cost reference-bandwidth` лишився на стандартному `100` Mbps — тому і `1G` (`100/1000 -> 1`), і `25G` (`100/25000 -> 1`) дають однакову вартість `1`.'
          ],
          resolution: [
            'Задайте `auto-cost reference-bandwidth 1000000` (`1 Tbps`) на КОЖНОМУ маршрутизаторі домену OSPF (`25G = 40`, `1G = 1000`), щоб канал 25G став однозначно пріоритетним.'
          ]
        },
        {
          symptom:
            'Кампусний трафік до партнерського префікса `198.18.0.0/16` йде крізь перевантажений трансатлантичний WAN до віддаленого ЦОД, хоча локальний ЦОД також його анонсує',
          causes: [
            'Віддалений ЦОД інʼєктував `198.18.0.0/16` із `metric-type 1` (`E1`) або нижчим `E2` (`metric 1` через `redistribute bgp`), тоді як локальний ЦОД інʼєктував стандартний `E2` (`metric 20`).',
            'Через те що `E1` безумовно перемагає `E2`, а `E2 1` перемагає `E2 20` незважаючи на затримки WAN, локальні клієнти роблять гак через океан.'
          ],
          resolution: [
            'Перегляньте `show ip ospf database external 198.18.0.0` на предмет розбіжностей `Metric Type` (`1` проти `2`) та `Metric` між обома `Advertising Router`.',
            'Уніфікуйте обидва ЦОД на `metric-type type-1` з однаковою початковою метрикою (`50`), щоб внутрішня вартість OSPF WAN детерміновано привʼязала регіон до найближчого ЦОД.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо `ASBR-1` редистрибує `10.90.0.0/16` як `E1` (`seed 50`, внутрішня вартість `1000`), а `ASBR-2` редистрибує той самий `/16` як `E2` (`seed 20`, внутрішня вартість `1`), який шлях потрапить у RIB?',
          a: 'Безумовно інсталюється шлях `ASBR-1` (`E1`, сумарна метрика `1050`). За RFC 2328 маршрути External Type 1 (`E1`) ЗАВЖДИ переважають над маршрутами External Type 2 (`E2`) без огляду на порівняння числових метрик (`1050` проти `20`).',
          difficulty: 'Senior'
        },
        {
          q: 'За якої саме умови RFC 3101 змінює порядок RFC 1587 при порівнянні маршруту NSSA `Type-7` проти `Type-5`, і чому `no compatible rfc1583` також критичний?',
          a: 'Коли допустимі Type-7 (`N1`/`N2`) та Type-5 (`E1`/`E2`) маршрути належать до одного рівня Type-1 чи Type-2, мають однакову зовнішню метрику ТА однакову внутрішню вартість до своїх ASBR/Forwarding Address (`FA`), **RFC 3101 Sec 2.5(6)(e)** розвʼязує рівність у порядку **`Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > найвищий Advertising Router RID`** — отже, за точної нічиєї `N1`/`N2` із `P-bit=1` перемагає `E1`/`E2` (зворотне правило до **RFC 1587**, де Type-5 завжди переважав Type-7!). Маршрути з недосяжним ненульовим `FA` чи недосяжним `ASBR` відкидаються наперед, а різні довжини префіксів узагалі не конкурують в OSPF (перемагає LPM). Окремо `no compatible rfc1583` (`RFC 2328 Sec 16.4.1`) віддає перевагу внутрішньозоновому не-магістральному шляху до ASBR перед cost, запобігаючи петлям при кількох ABR.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому залишення стандартної метрики у `redistribute bgp 65100 subnets` часто стає пасткою порівняно з `redistribute static subnets`?',
          a: 'У Cisco IOS-XE `redistribute static` або `eigrp` використовують початкову метрику `E2 20`, тоді як `redistribute bgp` має початкову метрику `E2 1`! Якщо один вузол вводить префікси з BGP із `E2 1`, а інший тримає резервні static/connected із `E2 20`, шлях BGP перемагає по всьому домену OSPF незалежно від внутрішньої вартості каналів.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо підняти `auto-cost reference-bandwidth` до `1000000` (`1 Tbps`) лише на парі ядра Catalyst 9500, залишивши 20 стеків доступу Catalyst 9300 на стандартних `100`?',
          a: 'Ядро `C9500` анонсуватиме вартості `10` (`100G`) / `40` (`25G`) / `100` (`10G`), тоді як стеки `C9300` і далі виставлятимуть `1` як для `25G`, так і для `1G`. Оскільки кожен маршрутизатор рахує вартість своїх вихідних інтерфейсів у Type-1 LSA самостійно, прямі шляхи від ядра слідуватимуть метрикам `C9500`, а зворотні — метрикам `C9300`, ламаючи симетрію та ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ієрархії RFC 2328, налаштування Reference Bandwidth і перемикання E1 проти E2',
        objectives: [
          'Довести пріоритет `O > O IA > E1 > E2` попри штучне завищення метрики.',
          'Усунути хибний ECMP `1G + 25G` єдиним `auto-cost reference-bandwidth 1000000`.'
        ],
        steps: [
          'Зафіксуйте стандартну вартість `cost = 1` одночасно на `1G` і `10G` OSPF-лінках (`show ip ospf interface`), а потім увімкніть `auto-cost reference-bandwidth 1000000` на всіх вузлах лабораторії (`10G = 100`, `1G = 1000`).',
          'Інʼєктуйте `172.31.10.0/24` як `E2 metric 10` з далекого ASBR та як `E1 metric 500` із ближнього ASBR; перевірте, що `show ip route 172.31.10.0` безумовно обирає `E1`.',
          'Переведіть обидва ASBR на однаковий `E1` (`metric 50`) із тегом `65100` і підтвердіть оптимальний вибір локального ASBR та плавне перемикання.'
        ]
      }
    },
    {
      title: 'Kolejność wyboru ścieżek OSPF wg RFC 2328 / RFC 3101 (O > O IA > Type-1 [E1/N1] > Type-2 [E2/N2]), RFC 1583 i pułapki metryk',
      designBrief:
        'Opanuj ścisłą hierarchię tras OSPF (`O > O IA > E1/N1 > E2/N2`), reguły rozstrzygania remisów między RFC 3101 a RFC 1587, zapobieganie pętlom przez `no compatible rfc1583`, standaryzację `auto-cost reference-bandwidth` oraz pułapki asymetrycznych wyjść `E1` vs `E2`.',
      overview:
        'Inżynierowie przechodzący z EIGRP lub BGP do wieloobszarowego OSPF często zakładają, że „najniższa metryka zawsze wygrywa” — aż nagle łącze międzyobszarowe 10 Gbps bezwarunkowo przegrywa z łączem wewnątrzobszarowym 10 Mbps o koszcie 10 000! OSPF bezwzględnie ocenia najpierw topologiczną hierarchię typów tras (`Intra-Area O > Inter-Area O IA > Type-1 External [E1, N1] > Type-2 External [E2, N2]`), a dopiero później porównuje wartości liczbowe metryk (`N1` należy do Type-1 razem z `E1` — NIGDY nie stawiaj `E2 > N1`!). Subtelne zależności `RFC 3101` (`Type-7 P-bit=1 > Type-5 > Type-7 P-bit=0` przy dokładnym remisie kosztu zewnętrznego), `no compatible rfc1583` (eliminacja pętli do ASBR przy wielu ABR), domyślne `100 Mbps` pasma referencyjnego spłaszczające `1G/10G/25G/100G` do kosztu `1` oraz domyślne `E2 metric 20` ignorujące wewnętrzne skoki WAN regularnie powodują asymetrię i pętle.',
      keyConcepts: [
        {
          term: 'Ścisła hierarchia preferencji tras wg RFC 2328 / RFC 3101',
          detail:
            'OSPF zestawia kwalifikujące się ścieżki do tego samego prefiksu w nienaruszalnym porządku poziomów: (1) `O` (Intra-Area) bije `O IA`; (2) `O IA` bije trasy zewnętrzne (`E1/N1/E2/N2`); (3) Type-1 External (`E1` oraz `N1`, suma kosztu wewnętrznego i zewnętrznego) ZAWSZE biją Type-2 External (`E2` oraz `N2`) niezależnie od metryki; (4) WYŁĄCZNIE gdy równokosztowe `Type-5` i `Type-7` zremisują na poziomie, metryce zewnętrznej ORAZ koszcie wewnętrznym do FA/ASBR, `RFC 3101 Sec 2.5(6)(e)` stosuje `Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > najwyższy RID` (`N1 > E1` oraz `N2 > E2` przy pełnym remisie — odwrotnie niż historyczne `RFC 1587`!).'
        },
        {
          term: 'External Type 1 (`E1`) vs External Type 2 (`E2`) i rozstrzyganie remisów',
          detail:
            '`E2` (domyślne dla `redistribute` w IOS-XE, ziarno `20` — lub `1` z BGP!) przenosi stałą metrykę zewnętrzną i ignoruje skoki wewnętrzne OSPF — używając kosztu wewnętrznego do ASBR/FA WYŁĄCZNIE jako rozstrzygnięcia remisu przy identycznej metryce `E2`. `E1` (`metric-type 1`) dolicza koszt łączy wewnętrznych do metryki początkowej, gwarantując wybór najbliższego wyjścia WAN/DC.'
        },
        {
          term: '`compatible rfc1583` vs `no compatible rfc1583` (domyślne w `RFC 2328`)',
          detail:
            'Historyczne `RFC 1583` pozwalało wyliczać osiągalność ASBR przez ścieżki spoza szkieletu na równi ze szkieletem, co rodziło pętle międzyobszarowe przy wielu ABR o różnych kosztach do ASBR. Nowoczesny IOS-XE domyślnie stosuje `no compatible rfc1583` (`RFC 2328`), preferując ścieżki wewnątrzobszarowe i ucinając pętle — NIGDY nie mieszaj trybów `rfc1583` między routerami!'
        },
        {
          term: 'Pułapka standaryzacji `auto-cost reference-bandwidth`',
          detail:
            'Domyślne pasmo referencyjne IOS-XE `100 Mbps` (`100`) ze wzoru `ref / bw` daje `cost = 1` dla `100M`, `1G`, `10G`, `25G`, `40G` i `100G`! Ustawienie `auto-cost reference-bandwidth 1000000` (`1 Tbps`: `100G=10`, `25G=40`, `10G=100`, `1G=1000`) MUSI zostać wdrożone jednolicie na KAŻDYM routerze w domenie OSPF, aby uniknąć rozjazdów asymetrycznych.'
        },
        {
          term: 'Domyślna metryka BGP-do-OSPF (`1`) i ręczne nadpisanie `ip ospf cost`',
          detail:
            'Ważny niuans IOS-XE: `redistribute static/connected/eigrp` przyjmuje `E2` z metryką `20`, natomiast `redistribute bgp` przyjmuje `E2` z metryką `1`! Ponieważ `E2` ignoruje skoki wewnętrzne, przypadkowa redystrybucja z BGP z kosztem `1` przejmie ruch z całego kampusu, jeśli nie wymusisz `metric-type 1`, własnej metryki i tagowania w `route-map`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: rozwiąż zadanie wyboru trasy krok po kroku: najpierw `Prefix/Mask` (LPM zawsze wygrywa!), następnie `Intra-Area O` > `Inter-Area O IA` > `Type-1 External (E1 vs N1)` > `Type-2 External (E2 vs N2)`, pokazując dokładnie, kiedy `E2` uwzględnia koszt wewnętrzny do ASBR/FA (wyłącznie przy identycznym seedzie) i dlaczego `E1` jest standardem dla nadmiarowych wyjść WAN.',
        'Warunki wstępne: ujednolić `auto-cost reference-bandwidth` (`100000` lub `1000000`) na każdym urządzeniu OSPF od pierwszego dnia, potwierdź jednakowe ustawienie `no compatible rfc1583` w środowiskach mieszanych (IOS/IOS-XE/NX-OS/FRR) oraz wymuś `metric-type 1` + `set tag` w każdej `route-map` redystrybucji.',
        'Ograniczenia platformy: parametr `auto-cost reference-bandwidth` w IOS-XE przyjmuje wartości do `4,294,967` Mbps (~4.29 Tbps), a koszt pojedynczego interfejsu zamyka się w 16-bitowej liczbie `65535`. Przy `1 Tbps` (`1000000`) stare łącze `10 Mbps` bezpiecznie zatrzymuje się na `65535` bez przekręcenia licznika.',
        'Ostrzeżenie o ryzyku operacyjnym: zmiana `auto-cost reference-bandwidth` wyłącznie na przełącznikach rdzeniowych przy pozostawieniu `100` na warstwie dystrybucji/dostępu wywołuje natychmiastowy routing asymetryczny — rdzeń wycenia 25G na `40`, a dostęp na `1`, kierując strumienie bokiem przez powolne łącza zapasowe lub omijając zapory.',
        'Deterministyczny rollback: przed zmianą pasma referencyjnego lub typu metryk zewnętrznych zapisz bazę `show ip ospf | include Reference|RFC|compatible` oraz `show ip route`; w razie niepożądanego przesunięcia ruchu przywróć `auto-cost reference-bandwidth <old>` lub `metric-type 2` równomiernie od brzegu ku rdzeniowi.'
      ],
      cliTitles: [
        'Ujednolicone pasmo referencyjne 1 Tbps, zgodność z RFC 2328 i otagowana redystrybucja E1',
        'Weryfikacja Reference Bandwidth, flagi RFC 1583 i wyboru E1/E2 + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip ospf 100` potwierdza jednolite `Reference bandwidth unit is 1000000 mbps` oraz `RFC 1583 compatibility is disabled`, a `show ip route 172.31.10.0` wykazuje `type extern 1` o łącznym koszcie `60` (`50` bazowy + `10` za wewnętrzny skok 100G) z tagiem `65100` przez najbliższy `ASBR 10.255.0.11`.',
      comparisonTable: {
        title: 'Reguły wyboru ścieżek OSPF i typowe pułapki metryk',
        headers: ['Scenariusz porównania', 'Zwycięska trasa', 'Powód wygranej', 'Typowa pułapka operacyjna'],
        rows: [
          ['`O` (koszt 5000) vs `O IA` (koszt 10)', '`O` (Intra-Area)', 'Trasa wewnątrzobszarowa zawsze bije międzyobszarową', 'Założenie, że niższy koszt wymusi wybór `O IA`'],
          ['`O IA` (koszt 2000) vs `E1` (koszt 20)', '`O IA` (Inter-Area)', 'Trasa międzyobszarowa zawsze bije zewnętrzną', 'Łącze backdoor `O` wypiera MPLS `O IA`!'],
          ['`E1` (suma 500) vs `E2` (koszt 20)', '`E1` (External Type 1)', '`E1` zawsze bije `E2` niezależnie od metryki', 'Jeden ASBR z `E1` przechwytuje cały ruch z `E2`-ASBR'],
          ['`E2` (20, fwd 100) vs `E2` (10, fwd 5000)', '`E2` (seed 10)', 'Wygrywa niższa metryka zewnętrzna `E2`', 'Ruch idzie przez wolny WAN dla niższego seeda `E2`'],
          ['`N1` (suma 450) vs `E2` (seed 5)', '`N1` (Type-1 External)', 'Type-1 (`E1`/`N1`) ZAWSZE bije Type-2 (`E2`/`N2`)', 'Błędne szeregowanie `E2 > N1`'],
          ['`N1 (P=1)` vs `E1` (równy koszt 60)', '`N1` (Type-7, P-bit=1)', 'RFC 3101 Sec 2.5 wybiera `Type-7 P=1 > Type-5 > Type-7 P=0` przy dokładnym remisie', 'Błędne założenie, że Type-5 bije Type-7 jak w dawnym RFC 1587']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po uruchomieniu bezpośredniego łącza 25G między budynkami A i B obok istniejącego zapasu 1G `show ip route` instaluje OBA łącza jako równokosztowe ECMP (`1G + 25G`), powodując straty pakietów',
          causes: [
            '`auto-cost reference-bandwidth` pozostało na domyślnym `100` Mbps — sprawiając, że zarówno `1G` (`100/1000 -> 1`), jak i `25G` (`100/25000 -> 1`) wyliczają identyczny koszt OSPF `1`.'
          ],
          resolution: [
            'Wdróż `auto-cost reference-bandwidth 1000000` (`1 Tbps`) jednolicie na KAŻDYM routerze w domenie OSPF (`25G = 40`, `1G = 1000`), czyniąc łącze 25G bezwzględnie preferowanym.'
          ]
        },
        {
          symptom:
            'Ruch kampusowy do prefiksu partnerskiego `198.18.0.0/16` krąży przez przeciążony transatlantycki WAN do zapasowego DC, mimo że lokalne DC również go ogłasza',
          causes: [
            'Zdalne DC wstrzyknęło `198.18.0.0/16` z `metric-type 1` (`E1`) albo niższą metryką `E2` (`metric 1` z `redistribute bgp`), podczas gdy lokalne DC podało domyślne `E2` (`metric 20`).',
            'Ponieważ `E1` bezwarunkowo pokonuje `E2`, a `E2 1` pokonuje `E2 20` mimo opóźnień WAN, lokalni użytkownicy robią objazd przez ocean.'
          ],
          resolution: [
            'Sprawdź `show ip ospf database external 198.18.0.0` pod kątem rozbieżności `Metric Type` (`1` vs `2`) i `Metric` pomiędzy oboma `Advertising Router`.',
            'Ujednolić oba DC na `metric-type type-1` z równą metryką początkową (`50`), aby wewnętrzny koszt WAN OSPF deterministycznie kierował region do bliższego DC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli `ASBR-1` redystrybuuje `10.90.0.0/16` jako `E1` (`seed 50`, koszt wewnętrzny `1000`), a `ASBR-2` ogłasza ten sam `/16` jako `E2` (`seed 20`, koszt wewnętrzny `1`), która ścieżka wejdzie do RIB?',
          a: 'Bezwarunkowo wejdzie ścieżka `ASBR-1` (`E1`, łączny koszt `1050`). Zgodnie z RFC 2328 trasy External Type 1 (`E1`) są ZAWSZE preferowane przed External Type 2 (`E2`) bez względu na porównanie wartości liczbowych metryk (`1050` vs `20`).',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej dokładnie sytuacji RFC 3101 odwraca regułę RFC 1587 przy porównywaniu trasy NSSA `Type-7` z `Type-5`, i dlaczego `no compatible rfc1583` jest równie krytyczne?',
          a: 'Gdy kwalifikujące się trasy Type-7 (`N1`/`N2`) oraz Type-5 (`E1`/`E2`) dzielą ten sam poziom preferencji Type-1/Type-2, identyczną metrykę zewnętrzną ORAZ identyczny koszt wewnętrzny do swoich ASBR/Forwarding Address (`FA`), **RFC 3101 Sec 2.5(6)(e)** rozstrzyga remis kolejnością **`Type-7 (P-bit=1) > Type-5 > Type-7 (P-bit=0) > najwyższy Advertising Router RID`** — zatem przy pełnym remisie `N1`/`N2` z `P-bit=1` wygrywa z `E1`/`E2` (odwrócenie historycznego **RFC 1587**, które przedkładało Type-5 nad Type-7!). Pamiętaj też o wcześniejszym odrzuceniu tras z nieosiągalnym niezerowym `FA` lub nieosiągalnym `ASBR` oraz o tym, że różne długości prefiksów w ogóle nie konkurują w OSPF (decyduje LPM). Osobno `no compatible rfc1583` (`RFC 2328 Sec 16.4.1`) przedkłada ścieżki wewnątrzobszarowe spoza szkieletu nad trasy przez Area 0, eliminując pętle przy wielu ABR.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego pozostawienie domyślnej metryki przy `redistribute bgp 65100 subnets` stanowi podstępną pułapkę w porównaniu z `redistribute static subnets`?',
          a: 'W Cisco IOS-XE `redistribute static` lub `eigrp` przyjmują domyślną metrykę `E2 20`, podczas gdy `redistribute bgp` przyjmuje domyślnie `E2 1`! Jeśli wyjście BGP wstrzyknie prefiksy jako `E2 1`, a inne węzły trzymają zapas static/connected jako `E2 20`, ścieżka BGP wygrywa globalnie w całej domenie OSPF bez względu na wewnętrzne koszty łączy.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli podniesiesz `auto-cost reference-bandwidth` do `1000000` (`1 Tbps`) wyłącznie na parze rdzeniowej Catalyst 9500, pozostawiając 20 stosów dostępowych Catalyst 9300 na domyślnym `100`?',
          a: 'Rdzeń `C9500` rozgłosi koszty tranzytu `10` (`100G`) / `40` (`25G`) / `100` (`10G`), podczas gdy stosy `C9300` nadal będą ogłaszać `1` zarówno dla `25G`, jak i dla `1G`. Ponieważ każdy router sam oblicza koszt swoich wychodzących interfejsów w Type-1 LSA, ścieżki od rdzenia pójdą wg kosztów `C9500`, a powrotne wg kosztów `C9300` — niszcząc symetrię oraz ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja hierarchii RFC 2328, strojenia Reference Bandwidth i przełączania E1 vs E2',
        objectives: [
          'Udowodnić pierwszeństwo `O > O IA > E1 > E2` mimo sztucznego zawyżania metryk.',
          'Zlikwidować fałszywy ECMP `1G + 25G` jednolitym `auto-cost reference-bandwidth 1000000`.'
        ],
        steps: [
          'Zaobserwuj domyślny `cost = 1` zarówno na łączu OSPF `1G`, jak i `10G` (`show ip ospf interface`), a potem wdróż `auto-cost reference-bandwidth 1000000` na wszystkich routerach w labie (`10G = 100`, `1G = 1000`).',
          'Wstrzyknij `172.31.10.0/24` jako `E2 metric 10` na odległym ASBR oraz jako `E1 metric 500` na lokalnym ASBR; potwierdź, że `show ip route 172.31.10.0` bezwzględnie wybiera ścieżkę `E1`.',
          'Ujednolić oba ASBR na `E1` (`metric 50`) z tagami `65100` i potwierdź optymalny wybór lokalnego ASBR oraz czyste przełączenie awaryjne.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 12. rt-ospf-abr-summarization-fa
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-abr-summarization-fa',
    {
      title: 'Міжзонова агрегація на ABR (area range), зовнішня агрегація ASBR (summary-address) та неоптимальна маршрутизація',
      designBrief:
        'Проєктуйте відмовостійку агрегацію на ABR (`area range`) і ASBR (`summary-address`) з автоматичними захисними маршрутами `Null0`, уникайте хибної фільтрації LSA через `distribute-list` і попереджайте 50% чорні діри при розділенні зони за двома ABR.',
      overview:
        'Без дисциплінованої агрегації маршрутів на межах зон і кордонах зовнішньої редистрибуції кожне короткочасне блимання користувацького VLAN у віддаленій будівлі запускає лавину Type-3 чи Type-5 LSA та перерахунок SPF по всьому ядру мережі. На відміну від дистанційно-векторних протоколів, що агрегують довільно на будь-якому інтерфейсі, OSPF дозволяє агрегацію ВИКЛЮЧНО на двох суворих архітектурних межах: на ABR при експорті внутрішньозонових маршрутів із зони (`area <id> range`), і на ASBR (або трансляторі NSSA Type-7/5 ABR) для зовнішніх маршрутів (`summary-address`). Так само важливо розуміти, чому IOS-XE автоматично додає відкидаючий маршрут `Null0` до кожного агрегату, чому `distribute-list` не зупиняє поширення LSA далі й чому агрегація розірваного пулу `/24` за двома ABR викликає тиху втрату половини трафіку.',
      keyConcepts: [
        {
          term: 'Міжзонова агрегація на ABR (`area <src-area> range <net> <mask>`)',
          detail:
            'Налаштовується ВИКЛЮЧНО на ABR для вихідної зони (`src-area`) — ніколи на внутрішніх маршрутизаторах чи на приймаючій зоні! Доки в `src-area` жива хоча б одна внутрішня (`Type-1`/`Type-2`) підмережа з діапазону, ABR генерує ОДИН агрегований Type-3 Summary LSA в Area 0 (пригнічуючи окремі `/24`), успадковуючи за RFC 2328 *найбільшу* (найгіршу) метрику компонентів.'
        },
        {
          term: 'Зовнішня агрегація на ASBR (`summary-address <net> <mask>`) і трансляція NSSA',
          detail:
            'Налаштовується ВИКЛЮЧНО на ASBR, що вводить зовнішні маршрути Type-5/Type-7 (`summary-address 172.24.0.0 255.255.248.0`), або на обраному NSSA ABR, що перекладає Type-7 у Type-5. Додавання `not-advertise` повністю приховує внутрішній чи зовнішній блок (`area range ... not-advertise` / `summary-address ... not-advertise`).'
        },
        {
          term: 'Автоматичний захисний маршрут `Null0` проти петель',
          detail:
            'Щойно ABR або ASBR оголошує агрегат (`10.20.0.0/16`), IOS-XE автоматично додає `O 10.20.0.0/16 is a summary, Null0` (`AD 110`, керується `discard-route internal`/`external`). Якщо надійде пакет до неіснуючої підмережі `10.20.99.5` усередині `/16`, `Null0` миттєво скидає його замість нескінченного пінг-понгу до маршруту `0.0.0.0/0`!'
        },
        {
          term: 'Чому `distribute-list` в OSPF фільтрує ТІЛЬКИ локальний RIB (а не заливання LSA!)',
          detail:
            'Оскільки link-state протокол вимагає ідентичних LSDB на всіх вузлах зони, `distribute-list PL_BLOCK in` забороняє інсталяцію маршруту ЛИШЕ у локальний RIB *цього* маршрутизатора — сам LSA однаково транслюється сусідам далі! Сусіди будують найкоротший шлях *крізь* цей маршрутизатор і потрапляють у миттєву чорну діру! Справжня фільтрація LSA робиться лише через `area <id> filter-list prefix` на ABR або `ip ospf database-filter all out` на інтерфейсі.'
        },
        {
          term: 'Пастка асиметричного розділення зони за двома ABR',
          detail:
            'Якщо `ABR-1` і `ABR-2` обидва агрегують `10.20.0.0/16` із `Area 20` в `Area 0`, а внутрішній обрив усередині `Area 20` ізолює `10.20.5.0/24` ТІЛЬКИ за `ABR-1`, то `ABR-2` УСЕ ОДНО продовжує оголошувати `10.20.0.0/16` в `Area 0` (бо `10.20.1.0/24` ще жива)! Трафік до `10.20.5.0/24`, що пішов через `ABR-2`, влучає в його агрегатний `Null0` і гине, якщо між `ABR-1 <-> ABR-2` немає прямого внутрішнього лінку в Area 20!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко розділіть три межі фільтрації в OSPF: (1) внутрішньозонова фільтрація LSA неможлива (`distribute-list` фільтрує лише RIB і створює чорні діри!), (2) міжзонова фільтрація Type-3 на ABR виконується через `area <id> range ... not-advertise` або `area <id> filter-list prefix`, і (3) зовнішня фільтрація працює на ASBR через `redistribute route-map` або `summary-address ... not-advertise`.',
        'Передумови: плануйте суцільні діапазони IP на кожну зону OSPF (`10.20.0.0/16` суворо в `Area 20`), прокладайте прямий внутрішньозоновий лінк між парними ABR (`ABR-1 <-> ABR-2` у Area 20) проти розпаду зони й залишайте увімкненим `discard-route internal`/`external`.',
        'Обмеження платформи: агрегація в IOS-XE працює в площині керування `iosd`; `area range` стискає ЛИШЕ внутрішньозонові (`Type 1/2`) маршрути вихідної зони, НІКОЛИ міжзонові Type-3 LSA з Area 0! Так само `summary-address` на звичайному ABR (не ASBR і не транслятор NSSA) не впливає на вхідні Type-5 LSA.',
        'Попередження про операційний ризик: застосування `distribute-list in` на транзитному маршрутизаторі OSPF для «приховування» мережі негайно створює чорну діру, щойно сусіди обирають шлях крізь нього, а вимкнення `no discard-route` запускає петлі зациклення `0.0.0.0/0` при зверненні до вільних IP усередині агрегату.',
        'Детермінований відкат: видаліть `no area <id> range <net> <mask>` або `no summary-address <net> <mask>` — окремі компонентні Type-3/Type-5 LSA відновляться в домені за лічені секунди без розриву сусідств.'
      ],
      cliTitles: [
        'Агрегація на ABR (`area range`), фільтр префіксів та зовнішня агрегація ASBR (`summary-address`)',
        'Перевірка сумарних LSA, захисту `Null0` і компонентних метрик + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip route 10.20.0.0` підтверджує автоматично створений запобіжний маршрут `Null0` (`O 10.20.0.0/16 is a summary, Null0`) поряд із `Area ranges are 10.20.0.0/16 Active(1) advertise cost 10`, надійно блокуючи флуд `/24` коливань у бік Area 0.',
      comparisonTable: {
        title: 'Порівняння механізмів агрегації та фільтрації OSPF',
        headers: ['Команда', 'Де застосовується', 'На які LSA впливає', 'Створює `Null0`?', 'Зупиняє заливання LSA?'],
        rows: [
          ['`area <id> range <net> <mask>`', 'ABR (на вихідній зоні)', 'Type 1/2 -> зведений Type 3', 'Так (`discard-route internal`)', 'Так (прибирає вузькі `/24` у Area 0)'],
          ['`summary-address <net> <mask>`', 'ASBR (або NSSA транслятор ABR)', 'Type 5 / трансльовані Type 5', 'Так (`discard-route external`)', 'Так (стискає зовнішні Type 5)'],
          ['`area <id> filter-list prefix`', 'ABR (межа Type-3)', 'Лише Type 3 Summary LSA', 'Ні', 'Так (блокує генерацію Type-3 на ABR)'],
          ['`distribute-list <acl> in`', 'Будь-який маршрутизатор OSPF', 'Жодні (тільки локальний RIB!)', 'Ні', 'НІ! LSA летять далі (ризик чорної діри!)'],
          ['`ip ospf database-filter all out`', 'Окремий інтерфейс OSPF', 'Усі вихідні LSA на лінку', 'Ні', 'Так (глушить заливання на одному лінку)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після додавання `area 0 range 10.20.0.0 255.255.0.0` на ABR зони 20 маршрутизатори ядра `Area 0` однаково отримують усі 32 окремі `/24` Type-3 LSA',
          causes: [
            'Команду `range` вказано під `area 0` (приймаючою зоною) замість `area 20` (вихідної зони, де розміщені префікси Type-1/2).'
          ],
          resolution: [
            'Перенесіть команду з `area 0 range ...` на `area 20 range 10.20.0.0 255.255.0.0`, перевірте `Active(1)` у `show ip ospf | section Ranges` і стиснення LSDB Area 0 до одного Type-3 LSA.'
          ]
        },
        {
          symptom:
            'Користувач у ядрі отримує `Destination Host Unreachable` від `ABR-2` при зверненні до `10.20.5.50`, хоча `10.20.5.0/24` справді працює за `ABR-1`',
          causes: [
            'Обрив лінку всередині `Area 20` відрізав `10.20.5.0/24` за `ABR-1`, зробивши його недосяжним із `ABR-2`.',
            'Оскільки `ABR-2` досі бачить `10.20.1.0/24`, він продовжує анонсувати `10.20.0.0/16` у Area 0 і тримає `Null0` для всього `/16` — дропаючи трафік до `10.20.5.50`, що прийшов на `ABR-2`!'
          ],
          resolution: [
            'Виконайте `show ip route 10.20.5.0` на `ABR-2` (відсутній конкретний `/24`, влучання лише в `10.20.0.0/16 -> Null0`).',
            'Відновіть прямий внутрішньозоновий лінк між `ABR-1` та `ABR-2` усередині `Area 20` (або вимкніть агрегат `/16` на ізольованому ABR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому налаштування `distribute-list 10 in` під `router ospf 100` для приховування чутливої підмережі часто створює тиху чорну діру замість безпечної фільтрації?',
          a: 'OSPF вимагає ідентичної LSDB на всіх вузлах зони для побудови безпетльового графа Dijkstra. `distribute-list in` блокує ЛИШЕ додавання маршруту в локальний RIB цього маршрутизатора, але не зупиняє подальше заливання LSA сусідам; сусіди розраховують найкоротший шлях через цей вузол і відправляють пакети в чорну діру.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому прямий внутрішньозоновий лінк в Area 20 між парою резервних ABR (`ABR-1 <-> ABR-2`) стає обовʼязковим щоразу при використанні `area 20 range 10.20.0.0 255.255.0.0`?',
          a: 'При розпаді Area 20 на дві частини (`10.20.5.0/24` за `ABR-1`, а `10.20.1.0/24` за `ABR-2`) *обидва* ABR продовжать оголошувати `10.20.0.0/16` в Area 0 із локальним `Null0`. Половина трафіку до `10.20.5.0/24` влучить в `ABR-2`, спрацює `Null0` і впаде! Прямий лінк Area 20 дозволяє `ABR-2` бачити `10.20.5.0/24` внутрішньозоново через `ABR-1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як за RFC 2328 ABR обчислює анонсовану Type-3 метрику для `area 20 range 10.20.0.0 255.255.0.0`, якщо `10.20.1.0/24` має вартість `10`, а `10.20.2.0/24` — `100`, і що станеться при флапі `10.20.2.0/24`?',
          a: 'За RFC 2328 (стандарт в IOS-XE, на відміну від мінімальної вартості у старому RFC 1583) сумарний LSA бере **найбільшу** (найгіршу) вартість серед активних компонентів (`100`). При падінні `10.20.2.0/24` метрика агрегату впаде до `10`, генеруючи оновлення Type-3 в Area 0 — щоб цього уникнути, фіксують вартість командою `area 20 range ... cost 100`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому команда `summary-address 172.24.0.0 255.255.248.0`, додана на центральному ABR в Area 0 для стиснення зовнішніх Type-5 LSA віддаленого ASBR, не стискає жодного маршруту?',
          a: 'Тому що зовнішні Type-5 LSA заливаються по всьому домену з незмінним Advertising Router першоджерела ASBR. Команда `summary-address` діє ВИКЛЮЧНО на самому вихідному ASBR — або на обраному трансляторі NSSA ABR у момент перетворення Type-7 у Type-5.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування агрегації на ABR/ASBR і спостереження дропу `Null0` при розділенні пари ABR',
        objectives: [
          'Агрегувати підмережі Area 20 через `area 20 range` і зовнішні маршрути через `summary-address`, дослідивши появу `Null0`.',
          'Змоделювати розпад Area 20 між двома ABR для спостереження дропу в `Null0` та усунути його прямим лінком.'
        ],
        steps: [
          'Створіть чотири loopback `/24` (`10.20.1.0/24`–`10.20.4.0/24`) в `Area 20` за `ABR-1` і `ABR-2`, додайте `area 20 range 10.20.0.0 255.255.0.0` на обох ABR і перевірте, що `Area 0` бачить один Type-3 LSA.',
          'Перегляньте `show ip route 10.20.0.0` на `ABR-1`, щоб підтвердити інсталяцію маршруту `Null0`.',
          'Розірвіть внутрішній звʼязок в `Area 20`, щоб `10.20.4.0/24` лишився лише за `ABR-1`; простежте з `Area 0` через `ABR-2`, як пакети до `10.20.4.x` зникають на `Null0` у `ABR-2`, і відновіть внутрішній лінк `ABR-1 <-> ABR-2`.'
        ]
      }
    },
    {
      title: 'Sumaryzacja międzyobszarowa na ABR (area range), zewnętrzna na ASBR (summary-address) i nieoptymalny routing',
      designBrief:
        'Projektuj odporną agregację na ABR (`area range`) i ASBR (`summary-address`) z automatyczną ochroną przed pętlami `Null0`, unikaj błędnego filtrowania LSA przez `distribute-list` i zapobiegaj 50% czarnym dziurom przy podziale obszaru za dwoma ABR.',
      overview:
        'Bez zdyscyplinowanej sumaryzacji tras na granicach obszarów i redystrybucji każde przelotne mignięcie klienckiego VLAN w odległym budynku wywołuje falę aktualizacji Type-3 lub Type-5 LSA oraz przeliczenia SPF w całym rdzeniu sieci. W przeciwieństwie do protokołów wektora odległości, które agregują dowolnie na każdym interfejsie, OSPF dopuszcza sumaryzację WYŁĄCZNIE na dwóch ścisłych granicach: na ABR przy wyjściu tras wewnątrzobszarowych z obszaru (`area <id> range`) oraz na ASBR (lub translatorze NSSA Type-7/5 ABR) dla tras zewnętrznych (`summary-address`). Równie kluczowe jest zrozumienie, dlaczego IOS-XE automatycznie tworzy trasę odrzucającą `Null0` dla każdej sumy, dlaczego `distribute-list` nigdy nie powstrzymuje zalewania LSA dalej i czemu agregacja podzielonej puli `/24` za parą ABR wywołuje cichą utratę połowy ruchu.',
      keyConcepts: [
        {
          term: 'Sumaryzacja międzyobszarowa na ABR (`area <src-area> range <net> <mask>`)',
          detail:
            'Konfigurowana WYŁĄCZNIE na ABR po stronie obszaru źródłowego (`src-area`) — nigdy na routerach wewnętrznych ani w obszarze docelowym! Dopóki w `src-area` istnieje choć jedna aktywna podsieć wewnątrzobszarowa (`Type-1`/`Type-2`) z zakresu, ABR wysyła do Area 0 JEDEN zagregowany Type-3 Summary LSA (tłumiąc składowe `/24`), przejmując zgodnie z RFC 2328 *najwyższą* (najgorszą) metrykę składników.'
        },
        {
          term: 'Sumaryzacja zewnętrzna na ASBR (`summary-address <net> <mask>`) i tłumaczenie NSSA',
          detail:
            'Konfigurowana WYŁĄCZNIE na ASBR wstrzykującym trasy zewnętrzne Type-5/Type-7 (`summary-address 172.24.0.0 255.255.248.0`) albo na wybranym NSSA ABR tłumaczącym Type-7 na Type-5. Dopisek `not-advertise` całkowicie ukrywa blok wewnętrzny lub zewnętrzny (`area range ... not-advertise` / `summary-address ... not-advertise`).'
        },
        {
          term: 'Automatyczny strażnik pętli `Null0` dla sumaryzacji',
          detail:
            'Gdy tylko ABR lub ASBR rozgłosi sumę (`10.20.0.0/16`), IOS-XE samoczynnie instaluje `O 10.20.0.0/16 is a summary, Null0` (`AD 110`, zarządzane przez `discard-route internal`/`external`). Gdy nadejdzie pakiet do nieistniejącej podsieci `10.20.99.5` w ramach `/16`, `Null0` natychmiast go odrzuca, zamiast odbijać go w stronę `0.0.0.0/0` aż do wyczerpania TTL!'
        },
        {
          term: 'Dlaczego `distribute-list` w OSPF filtruje TYLKO lokalny RIB (nie zalewanie LSA!)',
          detail:
            'Ponieważ routing link-state wymaga identycznych baz LSDB na wszystkich routerach w obszarze, `distribute-list PL_BLOCK in` blokuje dodanie prefiksu WYŁĄCZNIE w lokalnym RIB *tego* routera — samo LSA nadal zalewa sąsiadów bez zmian! Sąsiedzi wyliczają najkrótszą ścieżkę *przez* ten router, wpadając w natychmiastową czarną dziurę! Prawdziwe filtrowanie LSA wymaga `area <id> filter-list prefix` na ABR lub `ip ospf database-filter all out` na interfejsie.'
        },
        {
          term: 'Pułapka asymetrycznego podziału obszaru za parą ABR',
          detail:
            'Jeśli `ABR-1` i `ABR-2` oba sumaryzują `10.20.0.0/16` z `Area 20` do `Area 0`, a wewnętrzna przerwa w `Area 20` odetnie `10.20.5.0/24` WYŁĄCZNIE za `ABR-1`, to `ABR-2` NADAL rozgłasza `10.20.0.0/16` do `Area 0` (bo `10.20.1.0/24` wciąż działa)! Ruch do `10.20.5.0/24` trafiający na `ABR-2` wpada w jego trasę zbiorczą `Null0` i ginie, chyba że istnieje bezpośrednie łącze w Area 20 między `ABR-1 <-> ABR-2`!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wyraźnie rozdziel trzy zakresy filtrowania OSPF: (1) filtrowanie LSA wewnątrz obszaru jest niemożliwe (`distribute-list` filtruje tylko RIB i tworzy czarne dziury!), (2) międzyobszarowe filtrowanie Type-3 na ABR realizują `area <id> range ... not-advertise` lub `area <id> filter-list prefix`, a (3) filtrowanie zewnętrzne na ASBR wykonują `redistribute route-map` lub `summary-address ... not-advertise`.',
        'Warunki wstępne: zaplanuj ciągłą adresację IP na każdy obszar OSPF (`10.20.0.0/16` przypisane wyłącznie do `Area 20`), zapewnij bezpośrednie łącze wewnątrzobszarowe między nadmiarowymi ABR (`ABR-1 <-> ABR-2` w Area 20) i pozostaw włączone `discard-route internal`/`external`.',
        'Ograniczenia platformy: sumaryzacja w IOS-XE działa w procesie sterowania `iosd`; `area range` agreguje WYŁĄCZNIE trasy wewnątrzobszarowe (`Type 1/2`) z danego obszaru, NIGDY międzyobszarowe Type-3 LSA odebrane z Area 0! Analogicznie `summary-address` na zwykłym ABR niebędącym ASBR (ani translatorem NSSA) nie wpływa na przelotowe Type-5 LSA.',
        'Ostrzeżenie o ryzyku operacyjnym: użycie `distribute-list in` na pośrednim routerze OSPF w celu „ukrycia” podsieci natychmiast wywołuje cichą czarną dziurę, gdy tylko sąsiedzi skierują przez niego ruch, a wyłączenie `no discard-route` otwiera pętle ping-pongowe przez `0.0.0.0/0` dla nieprzydzielonych adresów wewnątrz agregatu.',
        'Deterministyczny rollback: usuń `no area <id> range <net> <mask>` albo `no summary-address <net> <mask>`; szczegółowe rekordy Type-3/Type-5 LSA ponownie zaleją domenę w kilka sekund bez zrywania żadnego sąsiedztwa.'
      ],
      cliTitles: [
        'Agregacja na ABR (`area range`), filtr prefiksów oraz agregacja zewnętrzna ASBR (`summary-address`)',
        'Weryfikacja zbiorczych LSA, strażnika `Null0` i brakujących składników + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip route 10.20.0.0` potwierdza automatycznie zainstalowaną trasę odrzucającą `Null0` (`O 10.20.0.0/16 is a summary, Null0`) wraz z `Area ranges are 10.20.0.0/16 Active(1) advertise cost 10`, skutecznie izolując szum pojedynczych `/24` od Area 0.',
      comparisonTable: {
        title: 'Porównanie mechanizmów sumaryzacji i filtrowania OSPF',
        headers: ['Polecenie', 'Gdzie stosowane', 'Które LSA obejmuje', 'Tworzy trasę `Null0`?', 'Zatrzymuje zalewanie LSA?'],
        rows: [
          ['`area <id> range <net> <mask>`', 'ABR (na obszarze źródłowym)', 'Type 1/2 -> zbiorcze Type 3', 'Tak (`discard-route internal`)', 'Tak (tłumi szczegółowe `/24` do Area 0)'],
          ['`summary-address <net> <mask>`', 'ASBR (lub NSSA translator ABR)', 'Type 5 / przetłumaczone Type 5', 'Tak (`discard-route external`)', 'Tak (agreguje zewnętrzne Type 5)'],
          ['`area <id> filter-list prefix`', 'ABR (granica Type-3)', 'Tylko Type 3 Summary LSA', 'Nie', 'Tak (blokuje generowanie Type-3 na ABR)'],
          ['`distribute-list <acl> in`', 'Dowolny router OSPF', 'Żadne (tylko lokalny RIB!)', 'Nie', 'NIE! LSA płyną dalej (ryzyko czarnej dziury!)'],
          ['`ip ospf database-filter all out`', 'Konkretny interfejs OSPF', 'Wszystkie wychodzące LSA na łączu', 'Nie', 'Tak (blokuje zalewanie na tym jednym łączu)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po dodaniu `area 0 range 10.20.0.0 255.255.0.0` na ABR obszaru 20 routery rdzeniowe w `Area 0` nadal otrzymują wszystkie 32 osobne `/24` Type-3 LSA',
          causes: [
            'Polecenie `range` zostało wpisane pod `area 0` (obszarem docelowym) zamiast pod `area 20` (obszarem źródłowym, z którego pochodzą trasy Type-1/2).'
          ],
          resolution: [
            'Przenieś konfigurację z `area 0 range ...` na `area 20 range 10.20.0.0 255.255.0.0`, potwierdź `Active(1)` w `show ip ospf | section Ranges` oraz redukcję LSDB w Area 0 do jednego wpisu Type-3.'
          ]
        },
        {
          symptom:
            'Użytkownik w rdzeniu dostaje `Destination Host Unreachable` bezpośrednio od `ABR-2` przy próbie połączenia z `10.20.5.50`, choć `10.20.5.0/24` normalnie działa za `ABR-1`',
          causes: [
            'Przerwanie łącza wewnątrz `Area 20` odizolowało `10.20.5.0/24` wyłącznie za `ABR-1`, odcinając tę podsieć od `ABR-2`.',
            'Ponieważ `ABR-2` nadal widzi `10.20.1.0/24`, nie przestaje rozgłaszać `10.20.0.0/16` do Area 0 i utrzymuje zbiorcze `Null0` — odrzucając pakiety do `10.20.5.50` kierowane przez `ABR-2`!'
          ],
          resolution: [
            'Sprawdź `show ip route 10.20.5.0` na `ABR-2` (brak szczegółowego `/24`, dopasowanie wyłącznie do `10.20.0.0/16 -> Null0`).',
            'Przywróć bezpośrednie łącze wewnątrz `Area 20` pomiędzy `ABR-1` a `ABR-2` (albo wycofaj sumę `/16` na odizolowanym ABR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dodanie `distribute-list 10 in` w `router ospf 100` w celu ukrycia wrażliwej podsieci często tworzy cichą czarną dziurę zamiast bezpiecznego odfiltrowania?',
          a: 'OSPF wymaga identycznej bazy LSDB na każdym routerze w obszarze, by algorytm Dijkstry zbudował spójny bezpętlowy graf. `distribute-list in` blokuje WYŁĄCZNIE instalację trasy w lokalnym RIB tego jednego routera, nadal zalewając niezmienione LSA sąsiadom; sąsiedzi wciąż liczą najkrótszą ścieżkę przez ten router i kierują ruch w czarną dziurę.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego bezpośrednie łącze wewnątrz Area 20 między parą nadmiarowych ABR (`ABR-1 <-> ABR-2`) jest obowiązkowe zawsze wtedy, gdy konfigurujesz `area 20 range 10.20.0.0 255.255.0.0`?',
          a: 'Jeśli Area 20 podzieli się tak, że `10.20.5.0/24` zostanie za `ABR-1`, a `10.20.1.0/24` za `ABR-2`, *oba* ABR będą dalej rozgłaszać `10.20.0.0/16` do Area 0 wraz z lokalnym `Null0`. Połowa ruchu z rdzenia do `10.20.5.0/24` trafi na `ABR-2`, uderzy w `Null0` i przepadnie! Bezpośrednie łącze w Area 20 pozwala `ABR-2` poznać `10.20.5.0/24` wewnątrz obszaru przez `ABR-1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak wg RFC 2328 ABR wylicza rozgłaszaną metrykę Type-3 dla `area 20 range 10.20.0.0 255.255.0.0`, gdy `10.20.1.0/24` ma koszt `10`, a `10.20.2.0/24` koszt `100` — i co dzieje się przy niestabilności `10.20.2.0/24`?',
          a: 'Zgodnie z RFC 2328 (domyślne w IOS-XE, w przeciwieństwie do minimalnego kosztu w RFC 1583) zbiorczy LSA przejmuje **najwyższy** (najgorszy) koszt spośród aktywnych składników (`100`). Gdy `10.20.2.0/24` zniknie, metryka sumy spadnie do `10`, wymuszając aktualizację Type-3 w Area 0 — dlatego w produkcji warto przypiąć stały koszt (`area 20 range ... cost 100`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli inżynier skonfiguruje `summary-address 172.24.0.0 255.255.248.0` na rdzeniowym ABR w Area 0, aby ścisnąć Type-5 LSA pochodzące z odległego ASBR, dlaczego nic nie ulega sumaryzacji?',
          a: 'Ponieważ zewnętrzne Type-5 LSA zalewają całą domenę z niezmienionym polem Advertising Router pierwotnego ASBR. Polecenie `summary-address` działa WYŁĄCZNIE na samym źródłowym ASBR — albo na wybranym translatorze NSSA ABR dokładnie w miejscu zamiany Type-7 na Type-5.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja agregacji ABR/ASBR oraz obserwacja odrzuceń `Null0` przy podziale pary ABR',
        objectives: [
          'Zsumaryzować podsieci Area 20 przez `area 20 range` i prefiksy zewnętrzne przez `summary-address`, analizując wpisy `Null0`.',
          'Zasymulować podział Area 20 między dwoma ABR, obserwując zrzuty `Null0`, i naprawić sytuację łączem między-ABR.'
        ],
        steps: [
          'Utwórz cztery interfejsy Loopback `/24` (`10.20.1.0/24`–`10.20.4.0/24`) w `Area 20` za `ABR-1` i `ABR-2`, dodaj `area 20 range 10.20.0.0 255.255.0.0` na obu ABR i potwierdź, że `Area 0` otrzymuje jeden Type-3 LSA.',
          'Sprawdź `show ip route 10.20.0.0` na `ABR-1`, weryfikując instalację trasy odrzucającej `Null0`.',
          'Przerwij połączenie wewnątrz `Area 20`, izolując `10.20.4.0/24` wyłącznie za `ABR-1`; wykonaj traceroute z `Area 0` przez `ABR-2`, obserwując zrzut na `Null0` w `ABR-2`, a następnie przywróć łącze `ABR-1 <-> ABR-2` w Area 20.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 13. rt-ospf-sham-virtual-link-transit
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-sham-virtual-link-transit',
    {
      title: 'Virtual Links, Sham-Links поверх MPLS L3VPN і уникнення петель через резервні IGP-лінки (Backdoor)',
      designBrief:
        'Відновлюйте розірвану неперервність Area 0 через Virtual Links (`DNA` LSA, успадкування автентифікації Area 0, `capability transit`) та перемагайте перехоплення трафіку повільними backdoor-лінками в MPLS L3VPN за допомогою Sham-Links, `/32` BGP-only loopback та правил `DN-bit`.',
      overview:
        'Дві спеціалізовані тунельні конструкції OSPF постійно трапляються під час злиттів компаній та міграцій корпоративних мереж MPLS WAN: Virtual Links (`area <transit> virtual-link <rid>`) і Sham-Links в MPLS L3VPN (`area <id> sham-link <src> <dst>`). Virtual Link зшиває ізольовану зону або розірвану Area 0 крізь *стандартну* транзитну зону через ненумероване сусідство Area 0 та LSA `DoNotAge` (`DNA`), приховуючи пастки щодо заборони Stub/NSSA і успадкування автентифікації Area 0. Натомість, коли дві площадки працюють поверх операторського MPLS L3VPN («superbackbone»), PE-маршрутизатори передають маршрути крізь ядро MPLS як міжзонові Type-3 (`O IA`) — через що БУДЬ-ЯКИЙ повільний резервний канал Metro-E чи DMVPN у межах Area 0, який несе внутрішньозонові (`O`) LSA, миттєво перетягує на себе 100% робочого трафіку! Розгортання Sham-Link піднімає магістраль MPLS до рівня внутрішньозонового (`O`) маршруту без петель перерозподілу.',
      keyConcepts: [
        {
          term: 'Правила Virtual Link, `DNA` LSA та успадкування автентифікації Area 0',
          detail:
            'Налаштовується між двома ABR, що мають спільну *стандартну* не-магістральну транзитну зону (`area 10 virtual-link <peer-rid>` — зони Stub і NSSA суворо заборонені!). Логічно віртуальний лінк належить `Area 0`, пригнічує періодичні Hello через `DoNotAge` (`DNA`) LSA й критично успадковує автентифікацію **Area 0** (`area 0 authentication key-chain ...`) — додавання автентифікації на Area 0 миттєво зриває неавтентифіковані віртуальні лінки!'
        },
        {
          term: '`capability transit` та неочікуване скорочення шляху через транзитну зону',
          detail:
            'Увімкнений за замовчуванням у IOS-XE параметр `capability transit` дозволяє ABR, що термінує virtual-link, прокладати коротші маршрути напряму крізь транзитну зону (`Area 10`) замість довшої петлі через `Area 0` — завжди перевіряйте зсув потоків по транзитних маршрутизаторах при роботі віртуального лінку.'
        },
        {
          term: 'Супермагістраль MPLS L3VPN OSPF (`O IA` / `O E2`) та семантика Domain-ID',
          detail:
            'Коли PE запускають `router ospf <pid> vrf <name>` із перерозподілом в MP-BGP VPNv4 (`RFC 4577`), BGP переносить тип маршруту OSPF, метрику та `Domain-ID` у розширених спільнотах. Якщо `Domain-ID` приймаючого PE збігається з вихідним PE, маршрути входять на віддалений майданчик як Type-3 `O IA`; при розбіжності `Domain-ID` (наприклад, різні номери процесів без явного `domain-id`) маршрути деградують у Type-5 `O E2`!'
        },
        {
          term: 'Чому повільний backdoor-лінк перехоплює трафік MPLS L3VPN і як Sham-Link це виправляє',
          detail:
            'Оскільки супермагістраль MPLS віддає на сайти міжзонові маршрути Type-3 `O IA`, а повільний резервний канал у межах Area 0 передає внутрішньозонові `O` LSA, правило `O > O IA` безумовно завертає ВЕСЬ трафік на повільний backdoor попри будь-яку метрику! Налаштування **Sham-Link** (`area 0 sham-link <PE1-lo> <PE2-lo> cost 10`) створює логічне внутрішньозонове `O`-сусідство поверх MP-BGP, тож MPLS (`O cost 10`) чисто перемагає backdoor (`O cost 5000`).'
        },
        {
          term: 'Ізоляція `/32` loopback Sham-Link і захист від петель `DN-bit` / `VPN Route Tag`',
          detail:
            'КРИТИЧНЕ ПРАВИЛО SHAM-LINK: адреси `/32` VRF loopback, що служать кінцевими точками Sham-Link (`PE1-lo`, `PE2-lo`), МУСЯТЬ оголошуватися ТІЛЬКИ через MP-BGP VPNv4 — НІКОЛИ в PE-CE процесі OSPF! Інакше Sham-Link почне маршрутизуватися сам через CE OSPF і впаде (`%OSPF-4-SHAM_LINK_DOWN`). Тим часом PE маркують LSA бітом `DN-bit` і тегом `VPN Route Tag` (`0xD000 + BGP_AS`) проти петель на дводімних CE.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко розрізняйте сферу застосування обох інструментів: Virtual Link — це *тимчасовий тактичний міст* через транзитну IGP-зону під час злиттів чи обривів магістрального волокна (не постійний дизайн, бо нестабільність транзитної зони валить Area 0), тоді як Sham-Link — це *стандартний шаблон MPLS L3VPN*, необхідний щоразу при співіснуванні MPLS PE-CE OSPF із внутрішньозоновим backdoor-лінком.',
        'Передумови: для Virtual Link переконайтеся, що транзитна зона є стандартною (не Stub/NSSA), узгодьте автентифікацію `area 0` на обох ABR і вкажіть точний `Router-ID` партнера (не IP інтерфейсу!). Для Sham-Link створіть окремі `/32` VRF loopback на PE, оголошені виключно в MP-BGP VPNv4, вирівняйте `domain-id` на обох PE і перевірте звʼязність `/32` у `show bgp vpnv4 unicast vrf <VRF>`.',
        'Обмеження платформи: Virtual Link та Sham-Link працюють у площині керування `iosd`; на MPLS PE-платформах Catalyst 9500/8300/ASR1000 `sham-link` вимагає ліцензування VRF/MPLS L3VPN (`Network Advantage` / `DNA Advantage` + підтримка MPLS — комутатори Catalyst 9200/9300 Essentials не працюють як MPLS L3VPN PE!).',
        'Попередження про операційний ризик: анонсування `/32` адреси кінцевої точки Sham-Link у процес PE-CE OSPF призводить до рекурсивної маршрутизації Sham-Link через клієнтський backdoor замість MPLS, викликаючи безперервний флап. Аналогічно, увімкнення `capability vrf-lite` на реальному MPLS PE вимикає перевірку `DN-bit` і породжує руйнівну петлю MP-BGP<->OSPF!',
        'Детермінований відкат: видаліть `no area <id> sham-link <src> <dst>` або `no area <id> virtual-link <rid>` без зачіпання фізичних BGP/MPLS-сесій андерлею; при відмові від Sham-Link підніміть вартість backdoor-інтерфейсу (`ip ospf cost 65000`) або переведіть backdoor в окрему зону/політику BGP.'
      ],
      cliTitles: [
        'Еталонна конфігурація PE MPLS L3VPN OSPF Sham-Link і тактичного Virtual Link',
        'Перевірка стану Up/DNA для Sham-Link, Domain-ID і вартості backdoor + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip ospf sham-links` підтверджує піднятий `OSPF_SL0 to address 10.255.100.2 is up` в `Area 0` із `Cost 10` та `DoNotAge LSA allowed`, тоді як `show ip ospf 100 neighbor vrf CORP` показує `FULL/ -` поверх `OSPF_SL0` (`Dead Time -`), завдяки чому внутрішньозонові `O` маршрути MPLS переважають дорожчий backdoor-канал.',
      comparisonTable: {
        title: 'Порівняння OSPF Virtual Link та MPLS L3VPN Sham-Link',
        headers: ['Архітектурний критерій', 'OSPF Virtual Link', 'MPLS L3VPN Sham-Link'],
        rows: [
          ['Яку проблему розвʼязує', 'Зʼєднує розірвану Area 0 через стандартну зону', 'Не дає повільному backdoor (`O`) бити MPLS (`O IA`)'],
          ['Базовий транспорт', 'Транзитна зона OSPF (`Area X`, не Stub/NSSA)', 'Ядро MPLS L3VPN MP-BGP VPNv4 між PE'],
          ['Адресація кінців', '`Router-ID` суміжного ABR (`area X virtual-link <rid>`)', 'VRF `/32` loopback PE (лише в BGP, не в OSPF!)'],
          ['Старіння / флуд LSA', '`Demand Circuit` (пригнічення LSA `DoNotAge`)', '`Demand Circuit` (`DoNotAge` LSA на `OSPF_SL*`)'],
          ['Головна причина збою', 'Транзитна зона є Stub/NSSA або забута auth Area 0', 'Витік `/32` loopback Sham-Link у PE-CE OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після додавання `area 0 sham-link 10.255.100.1 10.255.100.2` на обох MPLS PE інтерфейс `OSPF_SL0` безперервно флапає або висить у `DOWN`/`INIT`',
          causes: [
            'Підмережа loopback `/32` `10.255.100.1/32` випадково потрапила під оператор `network` у `router ospf 100 vrf CORP` — змусивши точки Sham-Link шукати одна одну через CE OSPF замість MP-BGP MPLS!',
            'Або в MP-BGP VPNv4 бракує маршруту до `10.255.100.2/32` (пропущений `network` чи RT import/export).'
          ],
          resolution: [
            'Виконайте `show ip route vrf CORP 10.255.100.2` на `PE-01` і переконайтеся, що джерелом значиться `Known via "bgp 65000"`, а НЕ `ospf 100`.',
            'Вилучіть `/32` Sham-Link з операторів `network` OSPF (`passive-interface` не рятує — префікс узагалі не має потрапляти до OSPF!) і оголошуйте його виключно в `router bgp` `address-family ipv4 vrf CORP`.'
          ]
        },
        {
          symptom:
            'OSPF Virtual Link (`area 10 virtual-link 10.255.0.2`) не піднімається, хоча обидва ABR перебувають у `FULL` усередині Area 10',
          causes: [
            'Area 10 налаштована як `stub` або `nssa` (Virtual Link не може проходити крізь Stub/NSSA), АБО в Area 0 увімкнена автентифікація `message-digest` / `key-chain`, не продубльована на Virtual Link.'
          ],
          resolution: [
            'Переконайтеся, що Area 10 стандартна (`show ip ospf | section Area 10`), `virtual-link` вказує на точний `Router-ID` (не інтерфейсний IP), та налаштуйте ідентичний `area 10 virtual-link <rid> authentication ...` під політику Area 0.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому прокладання повільного шифрованого резервного каналу 50 Mbps Metro-E між двома майданчиками MPLS миттєво перетягує 100% трафіку з 10 Gbps MPLS L3VPN PE-CE OSPF WAN?',
          a: 'За стандартом (`RFC 4577`) PE-маршрутизатори MPLS перетворюють маршрути сайтів крізь супермагістраль MP-BGP на міжзонові Type-3 (`O IA`) LSA. Якщо резервний 50 Mbps канал зʼєднує обидва майданчики безпосередньо в `Area 0`, він передає внутрішньозонові (`O`) LSA — і правило `O > O IA` примусово завертає весь трафік через 50 Mbps backdoor незалежно від вартості!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `/32` loopback Sham-Link (`10.255.100.1/32`) НІКОЛИ не можна оголошувати через оператор `network` у процесі PE-CE OSPF?',
          a: 'Sham-Link тунелює OSPF Hello поверх тунелів MPLS LSP, спираючись на `/32` VRF-адреси PE, отримані виключно через MP-BGP VPNv4. Якщо ж OSPF (`AD 110`) також оголосить `10.255.100.2/32` крізь клієнтський backdoor, OSPF (`AD 110`) витіснить iBGP (`AD 200`) у VRF RIB — і Sham-Link почне ходити через той самий backdoor, який мав перекрити, руйнуючись у петлі.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбудеться, якщо на `PE-1` запущено `router ospf 10 vrf CORP`, а на `PE-2` — `router ospf 20 vrf CORP` без явного налаштування `domain-id` на жодному PE?',
          a: 'За відсутності явного `domain-id` IOS-XE кодує локальний номер процесу OSPF (`0.0.0.10` проти `0.0.0.20`) у розширену BGP-спільноту `OSPF Domain ID`. Через невідповідність Domain-ID маршрутизатор `PE-2` сприймає внутрішні маршрути `PE-1` як чужі зовнішні й інʼєктує їх як Type-5 `O E2` замість Type-3 `O IA`!',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо ви вмикаєте `area 0 authentication key-chain KC_CORE` у магістралі OSPF, залишаючи `Area 10` без автентифікації, чому робочий `area 10 virtual-link` обривається миттєво?',
          a: 'Логічно OSPF Virtual Link — це ненумерований точка-точка лінк, який належить **Area 0**, а не транзитній зоні (`Area 10`). Тому за `RFC 2328` він успадковує політику автентифікації `Area 0` і рве сусідство, доки обидва ABR не отримають відповідну команду `area 10 virtual-link <rid> authentication key-chain KC_CORE`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення перехоплення трафіку backdoor-лінком у MPLS L3VPN та усунення через OSPF Sham-Link',
        objectives: [
          'Продемонструвати перевагу `O` backdoor-каналу над маршрутами MPLS `O IA` супермагістралі.',
          'Налаштувати BGP-only `/32` loopback та перевірити внутрішньозонову перевагу `OSPF_SL0` `FULL` для MPLS.'
        ],
        steps: [
          'Зʼєднайте `CE-1` і `CE-2` через MPLS L3VPN `PE-1`/`PE-2` (`ospf 100 vrf CORP`) ТА прямим backdoor-лінком Area 0 (`ip ospf cost 5000`); зафіксуйте вибір `CE-1` на користь дорогого backdoor (`O`) замість MPLS (`O IA`).',
          'Створіть `Loopback100` у VRF `CORP` на `PE-1` і `PE-2`, оголосіть їх ЛИШЕ в `router bgp` `address-family ipv4 vrf CORP` та переконайтеся через `show ip route vrf CORP`, що адреса сусіда вивчена через `bgp`.',
          'Додайте `area 0 sham-link <lo-1> <lo-2> cost 10` на обох PE, перевірте `show ip ospf sham-links` (`up`) і підтвердьте повернення трафіку `CE-1` у MPLS (`O cost < backdoor`).'
        ]
      }
    },
    {
      title: 'Virtual Links, Sham-Links nad MPLS L3VPN oraz unikanie pętli przez zapasowe łącza IGP (Backdoor)',
      designBrief:
        'Naprawiaj podzielony szkielet Area 0 łączami Virtual Link (`DNA` LSA, dziedziczenie uwierzytelniania Area 0, `capability transit`) i pokonuj przejmowanie ruchu przez wolne łącza backdoor w MPLS L3VPN za pomocą Sham-Link, `/32` BGP-only loopback i reguł `DN-bit`.',
      overview:
        'Dwie wyspecjalizowane konstrukcje tunelowe OSPF regularnie powracają podczas przejęć firmowych oraz migracji sieci WAN opartych na MPLS: Virtual Links (`area <transit> virtual-link <rid>`) i Sham-Links w MPLS L3VPN (`area <id> sham-link <src> <dst>`). Virtual Link zszywa odcięty obszar albo podzielone Area 0 poprzez *standardowy* obszar tranzytowy za pomocą nienumerowanego sąsiedztwa Area 0 oraz LSA `DoNotAge` (`DNA`) — kryjąc pułapki zakazu Stub/NSSA i dziedziczenia uwierzytelniania z Area 0. Z kolei gdy dwa oddziały działają nad operatorskim MPLS L3VPN („superbackbone”), routery PE wymieniają trasy przez rdzeń MPLS jako międzyobszarowe Type-3 (`O IA`) — co sprawia, że KAŻDE wolne łącze zapasowe Metro-E czy DMVPN należące do Area 0 i niosące trasy wewnątrzobszarowe (`O`) natychmiast przechwytuje 100% ruchu produkcyjnego! Zastosowanie Sham-Link podnosi szkielet MPLS do statusu wewnątrzobszarowego (`O`) bez pętli redystrybucji.',
      keyConcepts: [
        {
          term: 'Reguły Virtual Link, `DNA` LSA i dziedziczenie uwierzytelniania Area 0',
          detail:
            'Konfigurowany między dwoma ABR dzielącymi *standardowy* obszar tranzytowy (`area 10 virtual-link <peer-rid>` — obszary Stub i NSSA są surowo zabronione!). Logicznie łącze wirtualne należy do `Area 0`, wycisza okresowe Hello przez `DoNotAge` (`DNA`) LSA i krytycznie dziedziczy uwierzytelnianie z **Area 0** (`area 0 authentication key-chain ...`) — włączenie autoryzacji na Area 0 natychmiast zrywa nieuwierzytelnione Virtual Linki!'
        },
        {
          term: '`capability transit` i nieoczekiwane skróty przez obszar tranzytowy',
          detail:
            'Domyślnie aktywne w IOS-XE `capability transit` pozwala routerowi ABR terminującemu virtual-link wyliczać krótsze ścieżki bezpośrednio przez obszar tranzytowy (`Area 10`) zamiast okrężnej drogi przez `Area 0` — zawsze weryfikuj przesunięcie ruchu przez routery tranzytowe podczas pracy Virtual Link.'
        },
        {
          term: 'Superszkielet MPLS L3VPN OSPF (`O IA` / `O E2`) i semantyka Domain-ID',
          detail:
            'Gdy routery PE uruchamiają `router ospf <pid> vrf <name>` z redystrybucją do MP-BGP VPNv4 (`RFC 4577`), BGP przenosi typ trasy OSPF, metrykę oraz `Domain-ID` w rozszerzonych społecznościach. Jeśli `Domain-ID` odbierającego PE zgadza się z nadawczym PE, trasy wchodzą do odległego oddziału jako Type-3 `O IA`; niezgodność `Domain-ID` (np. różne numery procesów bez jawnego `domain-id`) degraduje je do Type-5 `O E2`!'
        },
        {
          term: 'Dlaczego wolny backdoor przejmuje ruch MPLS L3VPN i jak Sham-Link temu zapobiega',
          detail:
            'Ponieważ superszkielet MPLS emituje trasy międzyobszarowe Type-3 `O IA`, a wolne łącze zapasowe w Area 0 przenosi wewnątrzobszarowe LSA `O`, zasada `O > O IA` bezwzględnie przerzuca CAŁY ruch na wolny backdoor niezależnie od kosztu! Skonfigurowanie **Sham-Link** (`area 0 sham-link <PE1-lo> <PE2-lo> cost 10`) tworzy logiczne sąsiedztwo wewnątrzobszarowe `O` ponad MP-BGP, dzięki czemu MPLS (`O cost 10`) wygrywa z backdoorem (`O cost 5000`).'
        },
        {
          term: 'Izolacja `/32` loopback Sham-Link i strażnicy pętli `DN-bit` / `VPN Route Tag`',
          detail:
            'KRYTYCZNA ZASADA SHAM-LINK: adresy `/32` VRF loopback używane jako końcówki Sham-Link (`PE1-lo`, `PE2-lo`) MUSZĄ być ogłaszane WYŁĄCZNIE przez MP-BGP VPNv4 — NIGDY w procesie PE-CE OSPF! W przeciwnym razie Sham-Link rozwiąże się przez OSPF po backdoorze zamiast przez MPLS i padnie (`%OSPF-4-SHAM_LINK_DOWN`). Równolegle routery PE stemplują LSA bitem `DN-bit` oraz `VPN Route Tag` (`0xD000 + BGP_AS`), blokując pętle na dwudomnych CE.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wyraźnie rozdziel rolę obu mechanizmów: Virtual Link jest *tymczasowym mostem taktycznym* przez obszar tranzytowy IGP przy fuzjach lub przerwaniu światłowodu szkieletu (nigdy docelową architekturą, bo niestabilność obszaru tranzytowego psuje Area 0), natomiast Sham-Link stanowi *standardowy wzorzec MPLS L3VPN*, konieczny zawsze wtedy, gdy równolegle z MPLS PE-CE OSPF istnieje wewnątrzobszarowe łącze backdoor.',
        'Warunki wstępne: dla Virtual Link upewnij się, że obszar tranzytowy jest standardowy (nie Stub/NSSA), uzgodnij uwierzytelnianie `area 0` na obu ABR i podaj dokładny `Router-ID` sąsiada (nie IP interfejsu!). Dla Sham-Link przydziel dedykowane `/32` VRF loopback na PE ogłaszane wyłącznie w MP-BGP VPNv4, uzgodnij `domain-id` na PE i zweryfikuj osiągalność `/32` w `show bgp vpnv4 unicast vrf <VRF>`.',
        'Ograniczenia platformy: Virtual Link i Sham-Link działają w warstwie sterowania `iosd`; na platformach MPLS PE (Catalyst 9500/8300/ASR1000) `sham-link` wymaga licencji VRF/MPLS L3VPN (`Network Advantage` / `DNA Advantage` + obsługa MPLS — przełączniki Catalyst 9200/9300 Essentials nie pełnią roli MPLS L3VPN PE!).',
        'Ostrzeżenie o ryzyku operacyjnym: rozgłoszenie `/32` końcówki Sham-Link do procesu PE-CE OSPF powoduje rekurencyjne kierowanie Sham-Linka po klienckim backdoorze zamiast po MPLS, wywołując ciągłe klapanie łącza. Z kolei włączenie `capability vrf-lite` na produkcyjnym routerze MPLS PE wyłącza kontrolę `DN-bit` i uruchamia natychmiastową pętlę MP-BGP<->OSPF!',
        'Deterministyczny rollback: usuń `no area <id> sham-link <src> <dst>` lub `no area <id> virtual-link <rid>` bez ruszania fizycznych sesji BGP/MPLS w podkładzie; po wycofaniu Sham-Linka podbij koszt łącza backdoor (`ip ospf cost 65000`) lub wydziel je do odrębnego obszaru/polityki BGP.'
      ],
      cliTitles: [
        'Wzorcowa konfiguracja PE MPLS L3VPN OSPF Sham-Link oraz taktycznego Virtual Link',
        'Weryfikacja stanu Up/DNA Sham-Link, Domain-ID i wyboru kosztu backdoor + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ip ospf sham-links` potwierdza działający `OSPF_SL0 to address 10.255.100.2 is up` w `Area 0` z `Cost 10` i `DoNotAge LSA allowed`, a `show ip ospf 100 neighbor vrf CORP` prezentuje `FULL/ -` na `OSPF_SL0` (`Dead Time -`), dzięki czemu trasy wewnątrzobszarowe `O` przez MPLS wygrywają z droższym łączem backdoor.',
      comparisonTable: {
        title: 'Porównanie OSPF Virtual Link i MPLS L3VPN Sham-Link',
        headers: ['Atrybut architektoniczny', 'OSPF Virtual Link', 'MPLS L3VPN Sham-Link'],
        rows: [
          ['Rozwiązywany problem', 'Łączy podzielone Area 0 przez standardowy obszar', 'Blokuje wygraną wolnego backdoor (`O`) z MPLS (`O IA`)'],
          ['Transport bazowy', 'Obszar tranzytowy OSPF (`Area X`, nie Stub/NSSA)', 'Rdzeń MPLS L3VPN MP-BGP VPNv4 między PE'],
          ['Adresacja końcówek', '`Router-ID` sąsiedniego ABR (`area X virtual-link <rid>`)', 'VRF `/32` loopback PE (tylko w BGP, nigdy w OSPF!)'],
          ['Starzenie / zalewanie LSA', '`Demand Circuit` (wyciszenie LSA `DoNotAge`)', '`Demand Circuit` (`DoNotAge` LSA przez `OSPF_SL*`)'],
          ['Najczęstsza przyczyna awarii', 'Obszar tranzytowy w Stub/NSSA lub brak auth Area 0', 'Wyciek `/32` loopback Sham-Link do PE-CE OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po skonfigurowaniu `area 0 sham-link 10.255.100.1 10.255.100.2` na obu MPLS PE interfejs `OSPF_SL0` nieustannie klapie co kilka sekund lub wisi w `DOWN`/`INIT`',
          causes: [
            'Podsieć `/32` loopbacka `10.255.100.1/32` została przypadkowo objęta wpisem `network` wewnątrz `router ospf 100 vrf CORP` — wymuszając rozwiązywanie końcówek Sham-Link przez CE OSPF zamiast MP-BGP MPLS!',
            'Lub w MP-BGP VPNv4 brakuje trasy do `10.255.100.2/32` (pominięty `network` lub import/eksport RT).'
          ],
          resolution: [
            'Uruchom `show ip route vrf CORP 10.255.100.2` na `PE-01` i potwierdź wpis `Known via "bgp 65000"`, NIGDY `Known via "ospf 100"`.',
            'Usuń adres `/32` Sham-Linka z komend `network` OSPF (`passive-interface` nie wystarcza — nie może w ogóle trafić do OSPF!) i ogłaszaj go wyłącznie w `router bgp` `address-family ipv4 vrf CORP`.'
          ]
        },
        {
          symptom:
            'OSPF Virtual Link (`area 10 virtual-link 10.255.0.2`) nie wstaje mimo stanu `FULL` obu ABR wewnątrz Area 10',
          causes: [
            'Obszar 10 ustawiono jako `stub` lub `nssa` (Virtual Link nie przechodzi przez Stub ani NSSA), ALBO na Area 0 włączono uwierzytelnianie `message-digest` / `key-chain`, pomijając je na Virtual Linku.'
          ],
          resolution: [
            'Zweryfikuj, czy Area 10 jest standardowym obszarem (`show ip ospf | section Area 10`), czy `virtual-link` wskazuje dokładny `Router-ID` (nie adres IP interfejsu) i skonfiguruj `area 10 virtual-link <rid> authentication ...` zgodnie z polityką Area 0.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zestawienie wolnego szyfrowanego łącza zapasowego 50 Mbps Metro-E między dwoma oddziałami MPLS natychmiast przechwytuje 100% ruchu z 10 Gbps MPLS L3VPN PE-CE OSPF WAN?',
          a: 'Domyślnie (`RFC 4577`) routery PE MPLS konwertują trasy oddziałowe przez superszkielet MP-BGP na międzyobszarowe Type-3 (`O IA`) LSA. Jeśli łącze zapasowe 50 Mbps łączy oba oddziały bezpośrednio w `Area 0`, przenosi wewnątrzobszarowe LSA (`O`) — a reguła `O > O IA` bezwarunkowo kieruje cały ruch przez wolny backdoor niezależnie od przepustowości czy kosztu!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `/32` loopback Sham-Link (`10.255.100.1/32`) NIGDY nie może zostać ogłoszony instrukcją `network` do procesu PE-CE OSPF?',
          a: 'Sham-Link tuneluje pakiety OSPF Hello przez etykiety MPLS LSP, opierając się na `/32` adresach VRF PE rozgłaszanych wyłącznie w MP-BGP VPNv4. Jeśli OSPF (`AD 110`) ogłosi `10.255.100.2/32` przez kliencki backdoor, OSPF (`AD 110`) wygrywa w VRF RIB z iBGP (`AD 200`) — sprawiając, że Sham-Link zaczyna biec po tym samym backdoorze, który miał zastąpić, i wpada w pętlę awarii.',
          difficulty: 'Principal'
        },
        {
          q: 'Co stanie się, gdy `PE-1` uruchamia `router ospf 10 vrf CORP`, a `PE-2` używa `router ospf 20 vrf CORP` bez jawnego ustawienia `domain-id` na żadnym z PE?',
          a: 'Bez jawnego `domain-id` IOS-XE koduje lokalny numer procesu OSPF (`0.0.0.10` vs `0.0.0.20`) w rozszerzonej społeczności BGP `OSPF Domain ID`. Ponieważ wartości Domain-ID są różne, `PE-2` traktuje wewnętrzne prefiksy z `PE-1` jako obce trasy zewnętrzne i wstrzykuje je jako Type-5 `O E2` zamiast Type-3 `O IA`!',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli włączysz `area 0 authentication key-chain KC_CORE` w szkielecie OSPF przy pozostawieniu `Area 10` bez uwierzytelniania, dlaczego działający `area 10 virtual-link` natychmiast upada?',
          a: 'Logicznie OSPF Virtual Link to nienumerowane łącze punkt-punkt należące do **Area 0**, a nie do obszaru tranzytowego (`Area 10`). Tym samym podlega polityce uwierzytelniania `Area 0` (`RFC 2328`) i zrywa sąsiedztwo, dopóki oba ABR nie otrzymają pasującego wpisu `area 10 virtual-link <rid> authentication key-chain KC_CORE`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie przejęcia ruchu przez backdoor w MPLS L3VPN i naprawa przez OSPF Sham-Link',
        objectives: [
          'Zademonstrować wygraną łącza backdoor `O` nad trasami MPLS `O IA` z superszkieletu.',
          'Skonfigurować `/32` loopbacki BGP-only i potwierdzić preferencję wewnątrzobszarową `OSPF_SL0` `FULL` przez MPLS.'
        ],
        steps: [
          'Połącz `CE-1` i `CE-2` przez MPLS L3VPN `PE-1`/`PE-2` (`ospf 100 vrf CORP`) ORAZ bezpośrednim backdoorem Area 0 (`ip ospf cost 5000`); zaobserwuj wybór drogiego backdoora (`O`) na `CE-1` zamiast MPLS (`O IA`).',
          'Utwórz `Loopback100` w VRF `CORP` na `PE-1` i `PE-2`, rozgłoś je WYŁĄCZNIE w `router bgp` `address-family ipv4 vrf CORP` i potwierdź w `show ip route vrf CORP`, że adres sąsiada pochodzi z `bgp`.',
          'Dodaj `area 0 sham-link <lo-1> <lo-2> cost 10` na obu PE, zweryfikuj status `up` w `show ip ospf sham-links` i potwierdź powrót ruchu `CE-1` na MPLS (`O cost < backdoor`).'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 14. rt-ospf-timers-spf-ti-lfa
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-timers-spf-ti-lfa',
    {
      title: 'Швидка збіжність OSPF: тротлінг LSA/SPF, Incremental SPF, Prefix-Suppression та IP-FRR/LFA',
      designBrief:
        'Реалізуйте субсекундну конвергенцію OSPF без штормів CPU: поєднайте апаратний BFD + carrier-delay, мілісекундний `timers throttle spf/lsa`, `ispf`, `prefix-suppression` і заздалегідь обчислені в CEF шляхи відновлення IP-FRR/LFA/TI-LFA за <50 мс.',
      overview:
        'З типовими налаштуваннями OSPFv2 витрачає 40 секунд лише на виявлення тихого оптичного обриву, чекає ще 5 секунд перед запуском алгоритму Дейкстри (`spf-delay`) і послідовно перезаписує RIB/FIB — створюючи неприпустимі багатосекундні розриви для голосу, фінансових систем та ERP. Водночас агресивне зменшення таймерів Hello/Dead (`ip ospf dead-interval minimal`) на CPU `iosd` регулярно обвалює великі ядра під час навантажень чи оновлень ISSU! Сучасна субсекундна збіжність в IOS-XE поділяє завдання на чотири апаратно прискорені рівні: (1) миттєве виявлення відмов через апаратний **BFD** + асиметричний `carrier-delay`, (2) мілісекундний експоненційний тротлінг LSA/SPF (`50/200/5000 мс`), (3) **Incremental SPF** (`ispf`) + **`prefix-suppression`** для зменшення графа LSDB, і (4) заздалегідь обчислені резервні шляхи **IP-FRR / LFA / Remote-LFA / TI-LFA**, що перемикають вказівники CEF менш ніж за `50 мс` ще *до* завершення SPF.',
      keyConcepts: [
        {
          term: 'Апаратний BFD (`100 мс x 3`) проти привʼязаного до CPU `dead-interval minimal`',
          detail:
            'Застарілий `ip ospf dead-interval minimal hello-multiplier 4` шле 250-мс пакети Hello через CPU `iosd` — один стрибок CPU чи полісер CoPP призводить до хибного падіння сусідів. Апаратний BFD (`bfd interval 100 min_rx 100 multiplier 3`) виконує перевірку активності безпосередньо в кремнії UADP/QFP незалежно від навантаження площини керування, гарантуючи стабільну детекцію за 300 мс.'
        },
        {
          term: 'Експоненційний тротлінг LSA і SPF (`timers throttle spf` / `lsa`) та інтервал приймання',
          detail:
            'Стандартний `timers throttle spf 5000 10000 10000` гальмує перший перерахунок на цілі 5 секунд! Профіль `timers throttle spf 50 200 5000` і `timers throttle lsa all 50 200 5000` запускає першу реакцію за `50 мс` при одиничній відмові й експоненційно пригальмовує (`200ms -> 400ms ... -> 5000ms`) при штормі флапів. Тримайте `timers lsa arrival` (`<= 80 мс`) не вище половини `lsa-hold` сусіда (`200 мс`), щоб не дропати валідні оновлення!'
        },
        {
          term: 'Incremental SPF (`ispf`) та оптимізація `prefix-suppression`',
          detail:
            '`ispf` перераховує ЛИШЕ зачеплене піддерево найкоротших шляхів при зміні кінцевих префіксів (уникаючи повного Дейкстри для 500+ вузлів), а `prefix-suppression` прибирає транзитні підмережі `/30`/`/31` із Type-1/Type-2 LSA — різко скорочуючи FIB і час SPF (вимикайте локально через `ip ospf prefix-suppression disable` на лінках із ненульовим Forwarding Address!).'
        },
        {
          term: 'Заздалегідь обчислений захист `<50 мс`: LFA проти Remote-LFA і TI-LFA',
          detail:
            '`fast-reroute per-prefix enable` заздалегідь зберігає в CEF безпетльовий альтернативний шлях (`LFA`, нерівність `RFC 5286`: `Dist(N, D) < Dist(N, S) + Dist(S, D)`). Класичний LFA не працює в симетричних квадратних кільцях, де сусід досягає цілі назад через $S$; **Remote-LFA (`RFC 7490`)** будує цільовий LDP-тунель до вузла `PQ`, а **TI-LFA** поверх Segment Routing гарантує 100% топологічного покриття в будь-якому графі!'
        },
        {
          term: 'Запобігання тимчасовим мікропетлям (`microloop avoidance`)',
          detail:
            'Коли LFA недоступний або після відновлення каналу сусідні маршрутизатори оновлюють FIB асинхронно, між ними може виникнути коротка 10–100 мс мікропетля. `microloop avoidance` (`rib-update-delay` або тунелі SR) координує оновлення FIB до завершення збіжності сусідів.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розкладіть повний бюджет збіжності (`T_total = T_detect + T_flood + T_spf + T_fib`) і зіставте реактивний SPF (`~250–500 мс` із BFD і `50ms` SPF) проти проактивного **IP-FRR / LFA** (`<50 мс` перемикання вказівника CEF одразу при падінні порту/BFD без очікування розсилки LSA чи SPF!). Завжди чесно зазначайте: покриття стандартного LFA залежить від топології — у квадратному кільці без Remote-LFA/TI-LFA воно падає до 0% для певних напрямків.',
        'Передумови: уніфікуйте `timers throttle spf`, `timers throttle lsa all` і `timers lsa arrival` на кожному маршрутизаторі зони (`arrival <= 0.5 * hold`), поєднайте `carrier-delay msec 0` down / `2000` up на оптиці з демпфіруванням BFD та виміряйте фактичний відсоток покриття резервних шляхів через `show ip ospf fast-reroute` перед обіцянкою SLA `<50 мс`.',
        'Обмеження платформи: IP-FRR (`fast-reroute per-prefix`) на Catalyst 9500/8300 вимагає `Network Advantage` і споживає додаткову памʼять CEF для ремонтних шляхів (`~2x` захищених префіксів). Не застосовуйте `prefix-suppression` до інтерфейсів, чиї адреси служать ненульовим `Forwarding Address` для ASBR (`ip ospf prefix-suppression disable`).',
        'Попередження про операційний ризик: виставлення `timers lsa arrival` *вище* за мінімальний `hold` інтервал на сусідньому маршрутизаторі змушує локальний вузол тихо відкидати повторні швидкі LSA під час справжнього каскадного перемикання — затримуючи збіжність на повний `max-wait`! Також відсутність затримки відновлення `carrier-delay up` (`2000 мс`) на мерехтливому SFP породжує шторми BFD/OSPF.',
        'Детермінований відкат: приберіть `no fast-reroute per-prefix ...`, поверніть `no timers throttle spf` / `no timers throttle lsa all` до заводських значень без розриву сусідств і вимкніть `no prefix-suppression`, якщо виникне потреба відновити досяжність транзитних `/31` адрес для моніторингу або Forwarding Address.'
      ],
      cliTitles: [
        'Субсекундна збіжність OSPF: BFD, тротлінг, iSPF, Prefix-Suppression та IP-FRR/LFA',
        'Перевірка резервних шляхів LFA в CEF, таймінгів SPF + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: обидві команди `show ip route 10.255.0.50` і `show ip cef 10.255.0.50 detail` підтверджують заздалегідь підготовлений апаратний резервний шлях `Repair Path: 10.254.0.9, via TwentyFiveGigE1/0/2` поруч з основним `TwentyFiveGigE1/0/1`, забезпечуючи перемикання в CEF швидше ніж за `50 мс` до завершення перерахунку SPF.',
      comparisonTable: {
        title: 'Матриця прискорення збіжності OSPF і захисту IP-FRR',
        headers: ['Механізм / функція', 'Роль у збіжності', 'Типовий час відновлення', 'Головне обмеження / передумова'],
        rows: [
          ['Апаратний BFD (`100 мс x 3`)', 'Субсекундна детекція відмови', '~300 мс виявлення', 'Потрібен BFD на обох сусідах; перевіряйте C-біт із NSF'],
          ['`timers throttle spf 50 200 5000`', 'Прибирає 5-с початкову паузу SPF', '~50–250 мс повна збіжність керування', 'Тримайте `arrival <= 0.5 * lsa-hold` усюди'],
          ['`ispf` + `prefix-suppression`', 'Зменшує LSDB і частковий прогін SPT', 'Скорочує час CPU SPF на 30–70%', 'Не пригнічуйте лінки з ненульовим Forwarding Address'],
          ['Per-Prefix LFA (`RFC 5286`)', 'Заздалегідь записаний резерв у CEF', '<50 мс перемикання площини даних', 'Топологічно не працює в симетричних квадратних кільцях'],
          ['TI-LFA (Segment Routing)', 'Пост-конвергентний список SR-міток', '<50 мс у 100% топологій', 'Вимагає розгорнутого Segment Routing (`SR-MPLS`/`SRv6`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після увімкнення `fast-reroute per-prefix enable area 0` у квадратному кільці з 4 комутаторів (`SW1-SW2-SW3-SW4`) команда `show ip route 10.255.0.50` не показує жодного `Repair Path`',
          causes: [
            'У симетричному квадратному кільці з однаковими вартостями `10` альтернативний сусід `SW4` для `SW1` досягає `SW3` за однакову вартість (`20`) крізь сам `SW1` — порушуючи сувору безпетльову нерівність RFC 5286 (`Dist(N,D) < Dist(N,S) + Dist(S,D)`).'
          ],
          resolution: [
            'Перевірте реальне покриття через `show ip ospf fast-reroute`.',
            'Додайте діагональну перемичку в ядрі (перетворивши квадрат на трикутники), або розгорніть MPLS Remote-LFA чи Segment Routing TI-LFA для 100% захисту кільця.'
          ]
        },
        {
          symptom:
            'Під час тестів перемикання сусідні маршрутизатори OSPF отримують оновлення топології із 5-секундною затримкою, попри налаштований `timers throttle lsa all 50 200 5000` на відправнику',
          causes: [
            'На приймаючому сусіді залишився стандартний `timers lsa arrival 1000` (`1000 мс`), що перевищує `200 мс` hold-час відправника, змушуючи приймача відкидати повторне оновлення LSA до експоненційного відкату відправника.'
          ],
          resolution: [
            'Уніфікуйте `timers lsa arrival 80` (`<= 0.5 * hold`) на ВСІХ маршрутизаторах OSPF поряд із `timers throttle lsa all 50 200 5000`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому налаштування `timers lsa arrival` у `1000 мс`, коли сусіди використовують `timers throttle lsa all 50 200 5000`, викликає загадкові 5-секундні паузи збіжності при каскадних змінах?',
          a: 'Коли сусід генерує LSA #1 у `0 мс`, а LSA #2 (`hold=200 мс`) у `200 мс`, приймач із `arrival = 1000 мс` відкидає LSA #2 як такий, що прийшов раніше вікна прийому `1000 мс` — змушуючи відправника чекати експоненційного зростання таймера повторної передачі аж до `5000 мс`. Завжди ставте `arrival <= 0.5 * hold` (`<= 80 мс`).',
          difficulty: 'Principal'
        },
        {
          q: 'Як `prefix-suppression` прискорює OSPF і які дві експлуатаційні речі ламаються при сліпому ввімкненні без винятків?',
          a: '`prefix-suppression` виключає транзитні `/30`/`/31` підмережі інтерфейсів із Type-1 та Type-2 LSA, зменшуючи LSDB й FIB для швидшого SPF. Сліпе пригнічення ламає: (1) пряму досяжність інтерфейсних IP проміжних хопів для NMS-моніторингу чи source-pinned `traceroute`, та (2) зовнішні Type-5/Type-7 маршрути, чий ненульовий `Forwarding Address` лежить на цьому пригніченому лінку!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco рекомендує апаратний BFD + `carrier-delay down msec 0` замість `ip ospf dead-interval minimal hello-multiplier 4` на великих корпоративних ядрах?',
          a: 'Швидкі Hello OSPF (`250 мс`) обробляються в CPU процесу `iosd` через спільні черги CoPP; будь-який сплеск CPU чи перегляд BGP-таблиці призводить до пропуску Hello й каскадних хибних розривів сусідств. Апаратний BFD виконує мілісекундні контрольні пакети в кремнії UADP/QFP незалежно від завантаження CPU.',
          difficulty: 'Senior'
        },
        {
          q: 'Який саме діагностичний доказ у CLI підтверджує, що IP-FRR (`LFA`) реально захищає префікс у площині даних ще до настання відмови?',
          a: 'Команда `show ip route <prefix>` прямо виводить рядок `Repair Path: <backup-nh>, via <backup-if>` під основним блоком дескриптора, а `show ip cef <prefix> detail` підтверджує наявність запрограмованого у CEF FIB вказівника `repair: attached-nexthop <backup-nh> <backup-if>`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тюнінг субсекундної збіжності OSPF та перевірка резервних шляхів LFA в CEF',
        objectives: [
          'Налаштувати узгоджені `timers throttle spf/lsa` + `arrival`, `ispf`, `prefix-suppression` і `fast-reroute`.',
          'Перевірити наявність заздалегідь записаних шляхів LFA в `show ip route` та `show ip cef detail` у трикутному ядрі.'
        ],
        steps: [
          'Зберіть трикутник із 3 маршрутизаторів (`R1-R2-R3`) з адресами `Loopback0` і встановіть `timers throttle spf 50 200 5000`, `timers throttle lsa all 50 200 5000`, `timers lsa arrival 80`, `ispf` та `prefix-suppression`.',
          'Переконайтеся, що транзитні `/31` підмережі зникли з `show ip route` на сусідніх маршрутизаторах при збереженні звʼязності loopback.',
          'Увімкніть `fast-reroute per-prefix enable area 0` на `R1` і підтвердьте появу `repair: attached-nexthop` через `R2` у виводі `show ip cef <R3-lo0> detail`.'
        ]
      }
    },
    {
      title: 'Szybka zbieżność OSPF: tłumienie LSA/SPF, Incremental SPF, Prefix-Suppression oraz IP-FRR/LFA',
      designBrief:
        'Osiągaj subsekundową zbieżność OSPF bez przeciążania CPU: połącz sprzętowy BFD + carrier-delay, milisekundowy `timers throttle spf/lsa`, `ispf`, `prefix-suppression` i wyliczone z góry ścieżki naprawcze IP-FRR/LFA/TI-LFA w CEF w <50 ms.',
      overview:
        'Domyślnie skonfigurowany OSPFv2 potrzebuje aż 40 sekund na wykrycie cichego zaniku optycznego, czeka kolejnych 5 sekund z uruchomieniem algorytmu Dijkstry (`spf-delay`) i sekwencyjnie przepisuje RIB/FIB — powodując wielosekundowe przerwy nieakceptowalne dla głosu, systemów transakcyjnych i ERP. Z drugiej strony agresywne skracanie timerów Hello/Dead (`ip ospf dead-interval minimal`) na CPU `iosd` regularnie destabilizuje duże rdzenie podczas skoków obciążenia lub aktualizacji ISSU! Nowoczesna subsekundowa zbieżność w IOS-XE dzieli zadanie na cztery warstwy wspierane sprzętowo: (1) błyskawiczną detekcję awarii przez sprzętowy **BFD** + asymetryczny `carrier-delay`, (2) milisekundowe wykładnicze tłumienie LSA/SPF (`50/200/5000 ms`), (3) **Incremental SPF** (`ispf`) + **`prefix-suppression`** odchudzające graf LSDB oraz (4) wyliczone zawczasu trasy zapasowe **IP-FRR / LFA / Remote-LFA / TI-LFA**, które przełączają wskaźniki CEF w `<50 ms` jeszcze *zanim* zakończy się SPF.',
      keyConcepts: [
        {
          term: 'Sprzętowy BFD (`100 ms x 3`) vs obciążający CPU `dead-interval minimal`',
          detail:
            'Starsze `ip ospf dead-interval minimal hello-multiplier 4` przetwarza 250-ms pakiety Hello w procesorze `iosd` — pojedynczy skok CPU lub policer CoPP zrywa sąsiedztwo. Sprzętowy BFD (`bfd interval 100 min_rx 100 multiplier 3`) obsługuje pakiety kontrolne bezpośrednio w układach UADP/QFP niezależnie od płaszczyzny sterowania, zapewniając przewidywalne wykrycie w 300 ms.'
        },
        {
          term: 'Wykładnicze tłumienie LSA i SPF (`timers throttle spf` / `lsa`) oraz odstęp odbioru',
          detail:
            'Domyślny `timers throttle spf 5000 10000 10000` wstrzymuje pierwsze obliczenie na 5 pełnych sekund! Zestaw `timers throttle spf 50 200 5000` i `timers throttle lsa all 50 200 5000` wyzwala pierwszą reakcję w `50 ms` przy pojedynczej usterce i wykładniczo wydłuża przerwy (`200ms -> 400ms ... -> 5000ms`) przy burzy klapania. Utrzymuj `timers lsa arrival` (`<= 80 ms`) <= połowy czasu `lsa-hold` sąsiada (`200 ms`), by nie gubić poprawnych aktualizacji!'
        },
        {
          term: 'Incremental SPF (`ispf`) i optymalizacja `prefix-suppression`',
          detail:
            '`ispf` przelicza WYŁĄCZNIE dotknięte poddrzewo najkrótszych ścieżek po zmianie prefiksu brzegowego (unikając pełnego Dijkstry na 500+ węzłach), a `prefix-suppression` usuwa tranzytowe podsieci `/30`/`/31` z LSA Type-1/Type-2 — radykalnie zmniejszając FIB i czas SPF (wyłącz lokalnie przez `ip ospf prefix-suppression disable` na łączach z niezerowym Forwarding Address!).'
        },
        {
          term: 'Z góry przygotowana ochrona `<50 ms`: LFA vs Remote-LFA vs TI-LFA',
          detail:
            '`fast-reroute per-prefix enable` zapisuje z wyprzedzeniem w CEF bezpętlową ścieżkę zapasową (`LFA`, nierówność `RFC 5286`: `Dist(N, D) < Dist(N, S) + Dist(S, D)`). Zwykłe LFA zawodzi w symetrycznych pierścieniach kwadratowych, gdzie ścieżka sąsiada wraca przez $S$; **Remote-LFA (`RFC 7490`)** tuneluje celowanym LDP do węzła `PQ`, natomiast **TI-LFA** w Segment Routing gwarantuje 100% pokrycia topologicznego w dowolnym grafie!'
        },
        {
          term: 'Unikanie przejściowych mikropętli (`microloop avoidance`)',
          detail:
            'Gdy LFA jest niedostępne lub po powrocie naprawionego łącza sąsiednie routery aktualizują FIB asynchronicznie, pakiety mogą przez 10–100 ms krążyć w mikropętli. `microloop avoidance` (`rib-update-delay` albo tunele SR) porządkuje zapis FIB do czasu zbieżności sąsiadów.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: rozpisz pełny budżet czasu zbieżności (`T_total = T_detect + T_flood + T_spf + T_fib`) i przeciwstaw reaktywny SPF (`~250–500 ms` z BFD + `50ms` SPF) proaktywnemu **IP-FRR / LFA** (`<50 ms` przełączenie wskaźnika CEF natychmiast po awarii portu/BFD bez czekania na zalanie LSA ani SPF!). Zawsze mów wprost prawdę inżynierską: pokrycie LFA zależy od topologii — w symetrycznym kwadracie bez Remote-LFA/TI-LFA pokrycie spada do 0% dla części celów.',
        'Warunki wstępne: ujednolić `timers throttle spf`, `timers throttle lsa all` oraz `timers lsa arrival` na każdym routerze w obszarze (`arrival <= 0.5 * hold`), połącz `carrier-delay msec 0` down / `2000` up na łączach optycznych z tłumieniem BFD i sprawdź realny procent pokrycia ścieżek naprawczych w `show ip ospf fast-reroute` przed obietnicą SLA `<50 ms`.',
        'Ograniczenia platformy: IP-FRR (`fast-reroute per-prefix`) na Catalyst 9500/8300 wymaga licencji `Network Advantage` i zużywa dodatkową pamięć CEF na ścieżki naprawcze (`~2x` chronionych prefiksów). Nie stosuj `prefix-suppression` na interfejsach pełniących rolę niezerowego `Forwarding Address` dla ASBR (`ip ospf prefix-suppression disable`).',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `timers lsa arrival` na wartość *wyższą* niż minimalny czas `hold` sąsiada zmusza lokalny router do cichego odrzucania kolejnych szybkich aktualizacji LSA podczas wieloskokowych awarii — wydłużając zbieżność o pełne `max-wait` sekund! Brak opóźnienia `carrier-delay up` (`2000 ms`) na niestabilnym SFP wywołuje z kolei burze klapania BFD/OSPF.',
        'Deterministyczny rollback: usuń `no fast-reroute per-prefix ...`, przywróć domyślne `no timers throttle spf` / `no timers throttle lsa all` bez zrywania sąsiedztw i wyłącz `no prefix-suppression`, jeśli konieczne stanie się odzyskanie osiągalności adresów tranzytowych `/31` dla monitoringu lub Forwarding Address.'
      ],
      cliTitles: [
        'Subsekundowa zbieżność OSPF: BFD, tłumienie, iSPF, Prefix-Suppression i IP-FRR/LFA',
        'Weryfikacja ścieżek zapasowych LFA w CEF i czasów SPF + symulowany wynik CLI w IOS-XE'
      ],
      expected:
        'Simulated evidence: zarówno `show ip route 10.255.0.50`, jak i `show ip cef 10.255.0.50 detail` potwierdzają gotową sprzętową ścieżkę zapasową `Repair Path: 10.254.0.9, via TwentyFiveGigE1/0/2` tuż obok podstawowej `TwentyFiveGigE1/0/1`, umożliwiając przełączenie w CEF poniżej `50 ms` jeszcze przed wykonaniem SPF.',
      comparisonTable: {
        title: 'Macierz funkcji szybkiej zbieżności OSPF i ochrony IP-FRR',
        headers: ['Funkcja / mechanizm', 'Rola w zbieżności', 'Typowy czas reakcji', 'Kluczowe ograniczenie / warunek'],
        rows: [
          ['Sprzętowy BFD (`100 ms x 3`)', 'Subsekundowe wykrywanie awarii', '~300 ms detekcji', 'Wymaga BFD po obu stronach; pilnuj bitu C przy NSF'],
          ['`timers throttle spf 50 200 5000`', 'Usuwa 5-s początkową zwłokę SPF', '~50–250 ms pełna zbieżność sterowania', 'Utrzymuj `arrival <= 0.5 * lsa-hold` na każdym sąsiedzie'],
          ['`ispf` + `prefix-suppression`', 'Odchudza LSDB i częściowe przebiegi SPT', 'Redukcja czasu CPU SPF o 30–70%', 'Wyklucz łącza z niezerowym Forwarding Address'],
          ['Per-Prefix LFA (`RFC 5286`)', 'Zapisana w CEF ścieżka zapasowa', '<50 ms przełączenie płaszczyzny danych', 'Zawodzi w symetrycznych pierścieniach kwadratowych'],
          ['TI-LFA (Segment Routing)', 'Lista etykiet naprawczych SR po zbieżności', '<50 ms w 100% topologii', 'Wymaga wdrożonego Segment Routing (`SR-MPLS`/`SRv6`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po włączeniu `fast-reroute per-prefix enable area 0` w pierścieniu kwadratowym 4 przełączników (`SW1-SW2-SW3-SW4`) komenda `show ip route 10.255.0.50` nie wykazuje żadnej ścieżki `Repair Path`',
          causes: [
            'W symetrycznym pierścieniu kwadratowym o równych kosztach `10` alternatywny sąsiad `SW4` z punktu widzenia `SW1` osiąga `SW3` równym kosztem (`20`) przez sam `SW1` — łamiąc ścisłą nierówność RFC 5286 LFA (`Dist(N,D) < Dist(N,S) + Dist(S,D)`).'
          ],
          resolution: [
            'Sprawdź realne pokrycie poleceniem `show ip ospf fast-reroute`.',
            'Dodaj przekątne łącze krzyżowe w rdzeniu (zamieniając kwadrat w trójkąty) albo wdróż MPLS Remote-LFA / Segment Routing TI-LFA dla 100% ochrony pierścienia.'
          ]
        },
        {
          symptom:
            'Podczas szybkich testów łączy sąsiednie routery OSPF odbierają zmianę topologii z 5-sekundowym opóźnieniem mimo konfiguracji `timers throttle lsa all 50 200 5000` u nadawcy',
          causes: [
            'Na routerze odbierającym pozostało domyślne `timers lsa arrival 1000` (`1000 ms`), przewyższające czas `200 ms` hold nadawcy, przez co odbiorca odrzuca kolejne przychodzące LSA aż do wygaśnięcia wykładniczego opóźnienia nadawcy.'
          ],
          resolution: [
            'Wdróż jednolicie `timers lsa arrival 80` (`<= 0.5 * hold`) na WSZYSTKICH routerach OSPF obok `timers throttle lsa all 50 200 5000`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pozostawienie `timers lsa arrival` na poziomie `1000 ms`, gdy sąsiedzi stosują `timers throttle lsa all 50 200 5000`, powoduje tajemnicze 5-sekundowe zastoje zbieżności przy kaskadowych awariach?',
          a: 'Gdy sąsiad wysyła LSA #1 w `0 ms`, a LSA #2 (`hold=200 ms`) w `200 ms`, odbiornik z `arrival = 1000 ms` odrzuca LSA #2 jako przybyłe przed końcem okna `1000 ms` — zmuszając nadawcę do czekania na kolejne wykładnicze próby aż do `5000 ms`. Zawsze ustawiaj `arrival <= 0.5 * hold` (`<= 80 ms`).',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób `prefix-suppression` przyspiesza zbieżność OSPF i jakie dwie funkcje operacyjne psują się przy ślepym włączeniu bez wyjątków?',
          a: '`prefix-suppression` usuwa tranzytowe podsieci `/30`/`/31` interfejsów z LSA Type-1 i Type-2, odchudzając LSDB i FIB dla szybszego SPF. Ślepe tłumienie psuje: (1) bezpośrednią osiągalność interfejsowych adresów IP pośrednich skoków dla monitoringu NMS lub `traceroute` ze wskazanym źródłem, oraz (2) zewnętrzne trasy Type-5/Type-7, których niezerowy `Forwarding Address` leży na tym stłumionym łączu!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco zaleca sprzętowy BFD + `carrier-delay down msec 0` zamiast dostrajania `ip ospf dead-interval minimal hello-multiplier 4` w dużych rdzeniach korporacyjnych?',
          a: 'Szybkie pakiety OSPF Hello (`250 ms`) przetwarza procesor `iosd` we wspólnych kolejkach CoPP; chwilowy skok obciążenia CPU lub skan tablicy BGP gubi Hello i wywołuje lawinowe fałszywe zrywanie sąsiedztw. Sprzętowy BFD utrzymuje milisekundowe pakiety w układach UADP/QFP niezależnie od kondycji CPU.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki dokładny dowód diagnostyczny w CLI potwierdza, że IP-FRR (`LFA`) aktywnie chroni prefiks w płaszczyźnie danych jeszcze przed wystąpieniem awarii?',
          a: 'Polecenie `show ip route <prefix>` wypisuje wprost `Repair Path: <backup-nh>, via <backup-if>` pod głównym blokiem deskryptora, a `show ip cef <prefix> detail` potwierdza wpisanie wskaźnika `repair: attached-nexthop <backup-nh> <backup-if>` bezpośrednio w CEF FIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie subsekundowej zbieżności OSPF i walidacja ścieżek naprawczych LFA w CEF',
        objectives: [
          'Skonfigurować zsynchronizowane `timers throttle spf/lsa` + `arrival`, `ispf`, `prefix-suppression` oraz `fast-reroute`.',
          'Zweryfikować obecność zapasowych ścieżek LFA w `show ip route` i `show ip cef detail` w topologii trójkąta.'
        ],
        steps: [
          'Zbuduj trójkąt 3 routerów (`R1-R2-R3`) z adresami `Loopback0` i wdróż `timers throttle spf 50 200 5000`, `timers throttle lsa all 50 200 5000`, `timers lsa arrival 80`, `ispf` oraz `prefix-suppression`.',
          'Potwierdź zniknięcie tranzytowych podsieci `/31` z `show ip route` na zdalnych routerach przy zachowaniu osiągalności loopbacków.',
          'Włącz `fast-reroute per-prefix enable area 0` na `R1` i sprawdź w `show ip cef <R3-lo0> detail` obecność wpisu `repair: attached-nexthop` przez `R2`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 15. rt-ospfv3-address-families-sec
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospfv3-address-families-sec',
    {
      title: 'Адресні родини OSPFv3 (IPv4 + IPv6 єдиним протоколом) та IPsec проти Auth-Trailer автентифікації',
      designBrief:
        'Обʼєднайте двостекову маршрутизацію IPv4 та IPv6 в єдиному процесі `router ospfv3` за RFC 5838, опануйте розділення LSA Type-8/Type-9 із PRC, обовʼязковість link-local `FE80::` і впровадження RFC 7166 Auth-Trailer замість жорстких IPsec SPI.',
      overview:
        'Класичні двостекові мережі підтримують поруч два незалежні протокольні рушії — `router ospf` для IPv4 та `ipv6 router ospf` для IPv6 — подвоюючи обсяг конфігурації, ротацію ключів і діагностику. Адресні родини OSPFv3 (`RFC 5838`, `router ospfv3 <pid>`) обʼєднують керування топологіями IPv4 та IPv6 в одному протоколі, зберігаючи при цьому суворо ізольовані LSDB для кожної родини (`instance-id 64` для IPv4, `0` для IPv6) й окремі RIB. Архітектурно OSPFv3 також відокремлює чистий граф (`Type 1/2`) від префіксів (`Type 8 Link LSA` + `Type 9 Intra-Area-Prefix LSA`), запускаючи швидкий Partial Route Calculation (`PRC`) замість повного SPF на зміну крайових підмереж, і замінює громіздкі статичні IPsec SPI на сучасний `RFC 7166` Cryptographic Authentication Trailer із `key chain` HMAC-SHA-256.',
      keyConcepts: [
        {
          term: 'Класичний `ipv6 router ospf` (`RFC 5340`) проти уніфікованих AF `router ospfv3` (`RFC 5838`)',
          detail:
            'Традиційний `ipv6 router ospf <pid>` обслуговує ВИКЛЮЧНО IPv6. Уніфікований `router ospfv3 <pid>` містить `address-family ipv4 unicast` і `address-family ipv6 unicast` (плюс VRF-режими), привʼязуючи інтерфейси через `ospfv3 <pid> ipv4 area <id>` та `ospfv3 <pid> ipv6 area <id>`. Окремі ідентифікатори екземпляра (`instance-id 0` = IPv6, `64` = IPv4) ділять транспортний формат, утримуючи незалежні бази LSDB.'
        },
        {
          term: 'Обовʼязкова наявність IPv6 Link-Local (`FE80::`) навіть для чисто IPv4-AF інтерфейсів',
          detail:
            'УСІ пакети OSPFv3 — включно з `address-family ipv4 unicast` — передаються виключно поверх IPv6 (джерело `FE80::` link-local, мультикаст `FF02::5` / `FF02::6`)! Тому команда `ipv6 enable` (або явна IPv6-адреса, що генерує `FE80::`) є **абсолютно обовʼязковою** навіть на чисто IPv4-AF лінках, а CoPP/ACL мусять пропускати `FF02::5`/`FF02::6`.'
        },
        {
          term: 'OSPFv3 Type-8 (`Link`) і Type-9 (`Intra-Area-Prefix`) LSA та швидкий PRC',
          detail:
            'OSPFv3 очистив `Type 1` Router і `Type 2` Network LSA від префіксів, перетворивши їх на чисту топологічну карту Router-ID. Link-local IPv6 та підключені префікси переїхали в `Type 8` (область дії лінк, містить також IPv4 next-hop для IPv4 AF) і `Type 9` (усередині зони), завдяки чому додавання loopback запускає легкий **PRC**, а не повний перерахунок SPF.'
        },
        {
          term: 'Автентифікація OSPFv3: IPsec (`RFC 4552`) проти Auth-Trailer (`RFC 7166`)',
          detail:
            'В OSPFv3 прибрали старе поле автентифікації з основного заголовка. Раніше `RFC 4552` вимагав ручного задання IPsec AH/ESP `SPI`, що ускладнювало безперервну ротацію ключів і Virtual Link. Сучасний IOS-XE 17.15 рекомендує **Authentication Trailer (`RFC 7166`)**: `ospfv3 authentication key-chain <name>` із HMAC-SHA-256 у хвості пакета для безшовної ротації ключів.'
        },
        {
          term: '`router-id` в OSPFv3 та розвʼязання IPv4 next-hop через `Link-LSA`',
          detail:
            'Навіть у суто IPv6-мережі OSPFv3 використовує 32-бітний `router-id` (`10.255.0.1`). Для `address-family ipv4 unicast` інтерфейс має як IPv4-адресу (`ip address`), так і `ipv6 enable`: OSPFv3 кодує IPv4-адресу інтерфейсу в `Type 8 Link-LSA`, щоб сусіди будували коректні IPv4 next-hop у таблиці IPv4 RIB/FIB!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: підкресліть три ключові переваги переходу з OSPFv2 на OSPFv3 Address-Families: (1) відділення графа (`Type 1/2`) від префіксів (`Type 8/9` -> `PRC` замість повного SPF), (2) єдиний двостековий процес (`RFC 5838`), що все одно потребує IPv6 `FE80::` для IPv4 AF, і (3) `RFC 7166` Auth-Trailer із `key chain` HMAC-SHA-256 замість негнучкого IPsec SPI.',
        'Передумови: увімкніть `ipv6 unicast-routing` глобально, активуйте `ipv6 enable` на кожному інтерфейсі OSPFv3 (включно з транзитними лінками лише під IPv4 AF), задайте явний 32-бітний `router-id` у `router ospfv3` та перевірте підтримку `RFC 7166` Auth-Trailer на всьому парку сусіднього обладнання (`IOS-XE`, `NX-OS`, `Junos`, `EOS`, `FRR`).',
        'Обмеження платформи: не запускайте одночасно `ipv6 router ospf <pid>` та `router ospfv3 <pid>` (`address-family ipv6`) на одному інтерфейсі без розведення instance ID. Catalyst 9300 Network Essentials зберігає аналогічне ліцензійне обмеження ~1 000 маршрутів, тоді як Catalyst 9500/8300 підтримують повний масштаб `ospfv3` AF, `ospfv3 bfd`, NSR і `max-metric router-lsa`.',
        'Попередження про операційний ризик: видалення `ipv6 enable` з інтерфейсу, де працює `ospfv3 10 ipv4 area 0` (бо інженер вирішив «на цьому порті лише IPv4!»), миттєво руйнує транспорт OSPFv3 та обриває IPv4-сусідство! Так само змішування `RFC 4552` IPsec з одного боку проти `RFC 7166` Auth-Trailer з іншого призводить до тихої втрати Hello.',
        'Детермінований відкат: зберігайте попередні конфігурації `router ospf` / `ipv6 router ospf` під час міграції на `router ospfv3`; тестуйте паралельно з вищою AD або оперативно відновіть старі привʼязки інтерфейсів замість `ospfv3 <pid> ipv4/ipv6 area`.'
      ],
      cliTitles: [
        'Уніфікований двостековий RFC 5838 OSPFv3 (IPv4 + IPv6) із RFC 7166 Auth-Trailer і BFD',
        'Перевірка сусідств OSPFv3 AF, Type-8/Type-9 LSA і Auth-Trailer + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ospfv3 neighbor` відображає незалежні сусідства `FULL/ -` одночасно для `address-family ipv4` (`Instance ID 64`) та `address-family ipv6` (`Instance ID 0`) поверх link-local `FE80::72EA:1AFF:FE11:1`, захищених автентифікацією `HMAC-SHA-256` Auth-Trailer (`KC_OSPFV3_SHA256`).',
      comparisonTable: {
        title: 'OSPFv2 проти класичного OSPFv3 (RFC 5340) та уніфікованого OSPFv3 AF (RFC 5838)',
        headers: ['Характеристика', 'OSPFv2 (RFC 2328)', 'OSPFv3 Legacy (`ipv6 router ospf`)', 'OSPFv3 AF (`router ospfv3` RFC 5838)'],
        rows: [
          ['Підтримувані адресні родини', 'Лише IPv4 Unicast', 'Лише IPv6 Unicast', 'IPv4 Unicast + IPv6 Unicast (окремі LSDB)'],
          ['Транспортна інкапсуляція', 'IPv4 (`224.0.0.5/.6`)', 'IPv6 Link-Local (`FE80::`, `FF02::5/.6`)', 'IPv6 Link-Local (`FE80::`, `FF02::5/.6`) для ОБОХ AF!'],
          ['Вплив зміни кінцевої підмережі', 'Повний прогін SPF у зоні', 'Частковий перерахунок (`Type 9` PRC)', 'Частковий перерахунок (`Type 9` PRC)'],
          ['Механізм автентифікації', 'Cleartext / MD5 / SHA-256 `key chain`', 'IPsec AH/ESP (`RFC 4552`) або Auth-Trailer', 'RFC 7166 Auth-Trailer (`key chain` HMAC-SHA-256)'],
          ['Розділення за Instance ID', 'Лише різні номери процесів', 'Інтерфейсний `instance` ID (`0` типово)', '`0` (IPv6 AF) проти `64` (IPv4 AF) нативно']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після додавання `ospfv3 10 ipv4 area 0` на чисто IPv4-інтерфейсі (`ip address 10.254.20.0/31`) таблиця `show ospfv3 neighbor` лишається порожньою без жодного відправленого Hello',
          causes: [
            'Пропущена команда `ipv6 enable` (або IPv6-адреса) на інтерфейсі — лінк не має link-local адреси `FE80::`, необхідної для транспорту OSPFv3 IPv4-AF.',
            'Або глобально не увімкнено `ipv6 unicast-routing`.'
          ],
          resolution: [
            'Увімкніть `ipv6 unicast-routing` глобально та додайте `ipv6 enable` на кожен інтерфейс із `ospfv3 <pid> ipv4 area <id>`.',
            'Перевірте наявність активної `FE80::` у `show ipv6 interface brief <if>` і перехід `show ospfv3 interface` у стан `UP`.'
          ]
        },
        {
          symptom:
            'Комутатор `C9500` з `ospfv3 authentication key-chain` (RFC 7166 Auth-Trailer) не встановлює сусідство з маршрутизатором, де увімкнено `ospfv3 authentication ipsec spi` (RFC 4552)',
          causes: [
            'RFC 7166 Authentication Trailer додає криптографічний хвіст до пакетів OSPFv3 і виставляє прапорець `AT-bit`, що на рівні дроту несумісно з інкапсуляцією IPsec ESP/AH за RFC 4552.'
          ],
          resolution: [
            'Переведіть обидва боки на єдиний стандарт **RFC 7166 Authentication Trailer** (`ospfv3 authentication key-chain ...`) з однаковими ключами `hmac-sha-256` та `key-id`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як процес `router ospfv3` тримає топології маршрутизації IPv4 та IPv6 повністю незалежними, коли обидві працюють під одним `ospfv3 10` на одному інтерфейсі?',
          a: 'Згідно з RFC 5838 OSPFv3 призначає різні значення `Instance ID` у заголовку пакета (`Instance ID 64` для IPv4 unicast, `0` для IPv6 unicast) і веде повністю окремі LSDB, дерева SPF та записи RIB для кожної родини — вимкнення IPv6 AF на транзитному каналі не зачіпає маршрутизацію IPv4 AF.',
          difficulty: 'Senior'
        },
        {
          q: 'Як маршрутизатор OSPFv3 в `address-family ipv4 unicast` дізнається IPv4-адресу next-hop свого сусіда, якщо всі Hello OSPFv3 пересилаються виключно поверх IPv6 `FE80::`?',
          a: 'Кожен вузол OSPFv3 записує локальну IPv4-адресу інтерфейсу всередину свого `Type 8 Link-LSA` (у форматі IPv4 AF). Приймаючі сусіди витягують цей IPv4 next-hop саме з `Type 8 Link-LSA` партнера, а не з зовнішнього заголовка IPv6 `FE80::`, формуючи валідні IPv4 суміжності в CEF.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративні архітектори масово відмовляються від IPsec SPI (`RFC 4552`) на користь Cryptographic Authentication Trailer (`RFC 7166`) для OSPFv3?',
          a: 'RFC 4552 вимагає ручного налаштування статичних IPsec SA (`SPI`, шістнадцяткові ключі) на інтерфейсах чи зонах, незручний у міжоператорській безперервній ротації ключів та ускладнює Virtual Link і CoPP. RFC 7166 Auth-Trailer працює через стандартний `key chain` HMAC-SHA-256 із перекривними вікнами ротації без розриву сусідств.',
          difficulty: 'Senior'
        },
        {
          q: 'Що ламається в OSPFv3, якщо периметровий чи CoPP ACL блокує мультикаст `FF02::5` / `FF02::6`, пропускаючи всі глобальні IPv4 та IPv6 юнікаст-підмережі?',
          a: 'Обидві адресні родини OSPFv3 — і IPv6, і IPv4 — надсилають Hello та оновлення LSDB поверх link-local мультикасту (`FF02::5` AllSPFRouters, `FF02::6` AllDRouters) від джерела `FE80::/10` (`Next Header 89`). Відкидання `FF02::5`/`FF02::6` чи `FE80::/10` миттєво обвалює ОДНОЧАСНО й IPv6, й IPv4 OSPF-сусідства.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання єдиного RFC 5838 OSPFv3 Dual-Stack з Auth-Trailer і перевірка IPv4 Next-Hop',
        objectives: [
          'Запустити маршрутизацію IPv4 та IPv6 у єдиному процесі `router ospfv3 10` поверх link-local `FE80::`.',
          'Налаштувати `RFC 7166` HMAC-SHA-256 Auth-Trailer і дослідити `Instance ID 64` проти `0` у `show ospfv3`.'
        ],
        steps: [
          'Увімкніть `ipv6 unicast-routing`, призначте IPv4 `/31` + `ipv6 enable` між `R1` і `R2` і переконайтеся, що без `ipv6 enable` сусідство IPv4-only AF не формується.',
          'Додайте `ospfv3 10 ipv4 area 0` і `ospfv3 10 ipv6 area 0` разом із `key chain` HMAC-SHA-256 на обох вузлах.',
          'Перевірте `show ospfv3 neighbor`, знайдіть IPv4 next-hop у `show ospfv3 database link` (`Type-8`) і протестуйте звʼязність як IPv4, так і IPv6 loopback-адрес.'
        ]
      }
    },
    {
      title: 'Rodziny adresów OSPFv3 (IPv4 + IPv6 w jednym protokole) oraz IPsec vs Auth-Trailer',
      designBrief:
        'Skonsoliduj routing dual-stack IPv4 i IPv6 w jednolitym `router ospfv3` wg RFC 5838, opanuj separację LSA Type-8/Type-9 z PRC oraz wymóg link-local `FE80::` i wdróż RFC 7166 Auth-Trailer zamiast sztywnych IPsec SPI.',
      overview:
        'Starsze sieci dwustosowe utrzymują obok siebie dwa całkowicie niezależne silniki routingu — `router ospf` dla IPv4 oraz `ipv6 router ospf` dla IPv6 — podwajając wysiłek diagnostyczny, rotację kluczy i zarządzanie timerami. Rodziny adresów OSPFv3 (`RFC 5838`, `router ospfv3 <pid>`) scalają obsługę IPv4 i IPv6 w jednym protokole, zachowując ściśle odseparowane bazy LSDB (`instance-id 64` dla IPv4, `0` dla IPv6) oraz odrębne tablice RIB. Architektonicznie OSPFv3 oddziela też czysty graf topologii (`Type 1/2`) od prefiksów (`Type 8 Link LSA` + `Type 9 Intra-Area-Prefix LSA`), umożliwiając szybkie obliczenia cząstkowe (`PRC`) przy zmianach podsieci brzegowych, i zastępuje kłopotliwe statyczne klucze IPsec SPI nowoczesnym `RFC 7166` Cryptographic Authentication Trailer z `key chain` HMAC-SHA-256.',
      keyConcepts: [
        {
          term: 'Tradycyjny `ipv6 router ospf` (`RFC 5340`) vs zunifikowany `router ospfv3` AF (`RFC 5838`)',
          detail:
            'Klasyczny `ipv6 router ospf <pid>` obsługuje WYŁĄCZNIE IPv6. Zunifikowany `router ospfv3 <pid>` definiuje `address-family ipv4 unicast` oraz `address-family ipv6 unicast` (plus warianty VRF), wiążąc interfejsy poleceniami `ospfv3 <pid> ipv4 area <id>` i `ospfv3 <pid> ipv6 area <id>`. Odrębne identyfikatory instancji (`instance-id 0` = IPv6, `64` = IPv4) współdzielą format pakietu przy całkowicie rozłącznych LSDB.'
        },
        {
          term: 'Obowiązkowy adres IPv6 Link-Local (`FE80::`) nawet dla łącz wyłącznie IPv4-AF',
          detail:
            'WSZYSTKIE pakiety OSPFv3 — także dla `address-family ipv4 unicast` — wędrują nad IPv6 (źródło link-local `FE80::`, multicast `FF02::5` / `FF02::6`)! Dlatego `ipv6 enable` (albo jawny adres IPv6 generujący `FE80::`) jest **bezwzględnie wymagany** nawet na łączach niosących wyłącznie IPv4 AF, a listy CoPP/ACL muszą przepuszczać `FF02::5`/`FF02::6`.'
        },
        {
          term: 'OSPFv3 Type-8 (`Link`) i Type-9 (`Intra-Area-Prefix`) LSA oraz szybkie PRC',
          detail:
            'OSPFv3 usunął wszystkie prefiksy IP z LSA `Type 1` Router i `Type 2` Network, zostawiając je jako czysty graf Router-ID. Adresy link-local IPv6 oraz podsieci interfejsów trafiły do `Type 8` (zasięg lokalnego łącza, przekazuje też next-hop IPv4 dla IPv4 AF) i `Type 9` (wewnątrz obszaru), dzięki czemu dodanie loopbacka uruchamia lekkie **PRC** zamiast pełnego SPF.'
        },
        {
          term: 'Uwierzytelnianie OSPFv3: IPsec (`RFC 4552`) vs Auth-Trailer (`RFC 7166`)',
          detail:
            'OSPFv3 usunął starsze pole uwierzytelniania ze wspólnego nagłówka. Historycznie `RFC 4552` wymagał ręcznych `SPI` IPsec AH/ESP, utrudniając bezprzerwową rotację kluczy i Virtual Linki. Nowoczesny IOS-XE 17.15 zaleca **Authentication Trailer (`RFC 7166`)**: `ospfv3 authentication key-chain <name>` z HMAC-SHA-256 dopisanym na końcu pakietu dla płynnej wymiany kluczy.'
        },
        {
          term: '`router-id` w OSPFv3 i odczyt next-hopa IPv4 poprzez `Link-LSA`',
          detail:
            'Nawet w sieci czysto IPv6 proces OSPFv3 zachowuje 32-bitowy `router-id` (`10.255.0.1`). Dla `address-family ipv4 unicast` interfejs ma adres IPv4 (`ip address`) ORAZ `ipv6 enable`: OSPFv3 koduje adres IPv4 interfejsu w `Type 8 Link-LSA`, dzięki czemu sąsiedzi wpisują poprawne next-hopy IPv4 do IPv4 RIB/FIB!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wskaż trzy kluczowe postępy względem OSPFv2: (1) separacja grafu (`Type 1/2`) od prefiksów (`Type 8/9` -> `PRC` zamiast pełnego SPF na krawędziach), (2) jeden silnik dual-stack (`RFC 5838`) wciąż wymagający IPv6 `FE80::` dla transportu IPv4 AF oraz (3) `RFC 7166` Auth-Trailer z `key chain` HMAC-SHA-256 zamiast sztywnych IPsec SPI.',
        'Warunki wstępne: włącz `ipv6 unicast-routing` globalnie, ustaw `ipv6 enable` na każdym interfejsie OSPFv3 (także na łączach tranzytowych wyłącznie IPv4 AF), przypisz jawny 32-bitowy `router-id` w `router ospfv3` i sprawdź wsparcie `RFC 7166` Auth-Trailer na sąsiednich urządzeniach (`IOS-XE`, `NX-OS`, `Junos`, `EOS`, `FRR`).',
        'Ograniczenia platformy: nie uruchamiaj naraz `ipv6 router ospf <pid>` i `router ospfv3 <pid>` (`address-family ipv6`) na tym samym interfejsie bez osobnych instance ID. Catalyst 9300 Network Essentials zachowuje limit ~1000 tras dual-stack, podczas gdy Catalyst 9500/8300 wspierają pełną skalę `ospfv3` AF, `ospfv3 bfd`, NSR i `max-metric router-lsa`.',
        'Ostrzeżenie o ryzyku operacyjnym: usunięcie `ipv6 enable` z interfejsu z aktywnym `ospfv3 10 ipv4 area 0` (ponieważ ktoś uznał „to łącze obsługuje tylko IPv4!”) natychmiast odcina warstwę transportową OSPFv3 i zrywa sąsiedztwo IPv4! Równie groźne jest pomieszanie `RFC 4552` IPsec po jednej stronie z `RFC 7166` Auth-Trailer po drugiej.',
        'Deterministyczny rollback: zachowaj dawne sekcje `router ospf` / `ipv6 router ospf` podczas migracji na `router ospfv3`; w fazie przejściowej testuj z wyższym AD lub błyskawicznie przywróć poprzednie wpisy interfejsowe w miejsce `ospfv3 <pid> ipv4/ipv6 area`.'
      ],
      cliTitles: [
        'Zunifikowany dual-stack RFC 5838 OSPFv3 (IPv4 + IPv6) z RFC 7166 Auth-Trailer i BFD',
        'Weryfikacja sąsiadów OSPFv3 AF, LSA Type-8/Type-9 oraz Auth-Trailer + symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show ospfv3 neighbor` wykazuje niezależne sąsiedztwa `FULL/ -` jednocześnie dla `address-family ipv4` (`Instance ID 64`) oraz `address-family ipv6` (`Instance ID 0`) ponad link-local `FE80::72EA:1AFF:FE11:1`, uwierzytelnione przez `HMAC-SHA-256` Auth-Trailer (`KC_OSPFV3_SHA256`).',
      comparisonTable: {
        title: 'OSPFv2 vs klasyczne OSPFv3 (RFC 5340) vs zunifikowane OSPFv3 AF (RFC 5838)',
        headers: ['Cecha', 'OSPFv2 (RFC 2328)', 'OSPFv3 Legacy (`ipv6 router ospf`)', 'OSPFv3 AF (`router ospfv3` RFC 5838)'],
        rows: [
          ['Obsługiwane rodziny adresów', 'Tylko IPv4 Unicast', 'Tylko IPv6 Unicast', 'IPv4 Unicast + IPv6 Unicast (osobne LSDB)'],
          ['Enkapsulacja transportowa', 'IPv4 (`224.0.0.5/.6`)', 'IPv6 Link-Local (`FE80::`, `FF02::5/.6`)', 'IPv6 Link-Local (`FE80::`, `FF02::5/.6`) dla OBU AF!'],
          ['Skutek zmiany podsieci brzegowej', 'Pełny przebieg SPF w obszarze', 'Obliczenie cząstkowe (`Type 9` PRC)', 'Obliczenie cząstkowe (`Type 9` PRC)'],
          ['Metoda uwierzytelniania', 'Cleartext / MD5 / SHA-256 `key chain`', 'IPsec AH/ESP (`RFC 4552`) lub Auth-Trailer', 'RFC 7166 Auth-Trailer (`key chain` HMAC-SHA-256)'],
          ['Separacja po Instance ID', 'Tylko różne numery procesów', 'Interfejsowe `instance` ID (`0` domyślnie)', '`0` (IPv6 AF) vs `64` (IPv4 AF) natywnie']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po skonfigurowaniu `ospfv3 10 ipv4 area 0` na łączu wyłącznie IPv4 (`ip address 10.254.20.0/31`) wynik `show ospfv3 neighbor` pozostaje całkowicie pusty bez wysłania ani jednego Hello',
          causes: [
            'Pominięto `ipv6 enable` (lub adres IPv6) na interfejsie, przez co port nie ma adresu link-local `FE80::` do przenoszenia pakietów OSPFv3 IPv4-AF.',
            'Lub brak globalnej komendy `ipv6 unicast-routing`.'
          ],
          resolution: [
            'Włącz `ipv6 unicast-routing` globalnie oraz dodaj `ipv6 enable` na każdym interfejsie z `ospfv3 <pid> ipv4 area <id>`.',
            'Zweryfikuj obecność `FE80::` w `show ipv6 interface brief <if>` i przejście `show ospfv3 interface` w stan `UP`.'
          ]
        },
        {
          symptom:
            'Przełącznik `C9500` używający `ospfv3 authentication key-chain` (RFC 7166 Auth-Trailer) nie zestawia relacji z sąsiadem skonfigurowanym przez `ospfv3 authentication ipsec spi` (RFC 4552)',
          causes: [
            'RFC 7166 Authentication Trailer dokleja kryptograficzny zwiastun do pakietu OSPFv3 z bitem `AT-bit`, co jest niekompatybilne na łączu z enkapsulacją IPsec ESP/AH według RFC 4552.'
          ],
          resolution: [
            'Ujednolić oba urządzenia na standard **RFC 7166 Authentication Trailer** (`ospfv3 authentication key-chain ...`) z pasującymi kluczami `hmac-sha-256` oraz `key-id`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `router ospfv3` utrzymuje topologie routingu IPv4 oraz IPv6 całkowicie niezależnymi, gdy obie działają w tym samym procesie `ospfv3 10` na tym samym porcie?',
          a: 'Zgodnie z RFC 5838 OSPFv3 wpisuje różne wartości `Instance ID` w nagłówku pakietu (`Instance ID 64` dla IPv4 unicast, `0` dla IPv6 unicast) i buduje odrębne bazy LSDB, drzewa SPF oraz wpisy RIB dla każdej rodziny — dzięki czemu wyłączenie IPv6 AF na jednym łączu nie przerywa routingu IPv4 AF.',
          difficulty: 'Senior'
        },
        {
          q: 'Skąd router OSPFv3 pracujący w `address-family ipv4 unicast` poznaje adres IPv4 next-hop swojego sąsiada, skoro pakiety OSPFv3 Hello wędrują wyłącznie nad IPv6 `FE80::`?',
          a: 'Każdy router OSPFv3 zapisuje adres IPv4 swojego interfejsu wewnątrz własnego `Type 8 Link-LSA` (w kodowaniu rodziny IPv4). Odbierający sąsiedzi pobierają ten adres IPv4 next-hop z `Type 8 Link-LSA` sąsiada zamiast z zewnętrznego nagłówka IPv6 `FE80::`, budując poprawne sąsiedztwa IPv4 w CEF.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci sieci powszechnie rezygnują z IPsec SPI (`RFC 4552`) na rzecz Cryptographic Authentication Trailer (`RFC 7166`) w OSPFv3?',
          a: 'RFC 4552 wymusza ręczne utrzymywanie statycznych IPsec SA (`SPI`, kluczy hex) na interfejsach lub obszarach, utrudnia płynną rotację kluczy między różnymi dostawcami oraz komplikuje Virtual Linki i CoPP. RFC 7166 Auth-Trailer wykorzystuje zwykły `key chain` HMAC-SHA-256 z nakładającymi się oknami ważności dla bezprzerwowej wymiany kluczy.',
          difficulty: 'Senior'
        },
        {
          q: 'Co przestaje działać w OSPFv3, gdy lista ACL na obwodzie lub CoPP wycina multicast `FF02::5` / `FF02::6`, przepuszczając jednocześnie wszystkie globalne podsieci IPv4 i IPv6?',
          a: 'Obie rodziny adresów OSPFv3 (IPv6 i IPv4) wysyłają Hello oraz zalania aktualizacji za pomocą multicastu link-local (`FF02::5` AllSPFRouters, `FF02::6` AllDRouters) ze źródła `FE80::/10` (`IPv6 Next Header 89`). Wycięcie `FF02::5`/`FF02::6` lub `FE80::/10` natychmiast zrywa ZARÓWNO sąsiedztwa IPv6, jak i IPv4 OSPF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie zunifikowanego RFC 5838 OSPFv3 Dual-Stack z Auth-Trailer i weryfikacja next-hopów IPv4',
        objectives: [
          'Uruchomić routing IPv4 i IPv6 w jednym procesie `router ospfv3 10` ponad transportem link-local `FE80::`.',
          'Skonfigurować `RFC 7166` HMAC-SHA-256 Auth-Trailer i zbadać `Instance ID 64` vs `0` w `show ospfv3`.'
        ],
        steps: [
          'Włącz `ipv6 unicast-routing`, ustaw `/31` IPv4 + `ipv6 enable` na łączu `R1 <-> R2` i sprawdź, że usunięcie `ipv6 enable` uniemożliwia nawiązanie sąsiedztwa IPv4-only AF.',
          'Podepnij `ospfv3 10 ipv4 area 0` i `ospfv3 10 ipv6 area 0` wraz z `key chain` HMAC-SHA-256 na obu routerach.',
          'Zweryfikuj `show ospfv3 neighbor`, odszukaj next-hop IPv4 w `show ospfv3 database link` (`Type-8`) i przetestuj ping między loopbackami IPv4 oraz IPv6.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 16. rt-ospf-scale-vrf-troubleshooting
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ospf-scale-vrf-troubleshooting',
    {
      title: 'Межі масштабування OSPF, петлі Sham/Domain-ID, стримування LSDB Churn і покроковий плейбук тріажу',
      designBrief:
        'Проєктуйте великі багато-VRF мережі OSPF без прихованих збоїв — долайте чорну діру `DN-bit` у VRF-Lite через `capability vrf-lite` (не чіпаючи MPLS PE!), стримуйте шторми LSDB, обирайте NSR проти NSF/SSO та застосовуйте 6-кроковий плейбук тріажу.',
      overview:
        'Коли корпоративна мережа OSPF розростається до десятків сегментів VRF-Lite, сотень стеків доступу та багатосайтових меж MPLS/SD-WAN, дрібні стандартні налаштування перетворюються на множники аварій. Найвідоміша пастка VRF-Lite OSPF виникає тоді, коли інженер запускає `router ospf 10 vrf CORP` на двох кампусних комутаторах Catalyst 9500 без MPLS — сусіди виходять у `FULL`, а `show ip ospf database` чітко показує всі Type-3 та Type-5 LSA, проте **жоден маршрут не інсталюється в `show ip route vrf CORP`**, бо IOS-XE проставив MPLS-прапорець `DN-bit` (`Down Bit`) і `VPN Route Tag`, змусивши сусіда відкинути LSA як нібито петлю MPLS, доки не увімкнено `capability vrf-lite`! Окрім правил VRF-Lite, старший архітектор має балансувати `NSR` проти `NSF/SSO`, обмежувати LSDB churn (`retransmission-limit`, `max-lsa`) і володіти 6-кроковою діагностикою від LSDB до FIB.',
      keyConcepts: [
        {
          term: 'Пастка VRF-Lite `DN-bit` і `VPN Route Tag` (`capability vrf-lite`)',
          detail:
            'Кожного разу, коли IOS-XE бачить `router ospf 10 vrf CORP`, він вважає себе PE-маршрутизатором MPLS L3VPN й автоматично активує перевірку `Down Bit` (`DN-bit`) на Type-3/5/7 LSA і `VPN Route Tag` (`0xD000 + AS`)! На кампусних комутаторах VRF-Lite без MP-BGP будь-які Type-3/5/7 LSA від сусіда VRF-Lite відхиляються, доки не додано **`capability vrf-lite`**! Водночас НІКОЛИ не вмикайте `capability vrf-lite` на справжньому MPLS PE — це миттєво породить петлю MP-BGP<->OSPF!'
        },
        {
          term: 'Межі масштабу зон та стримування штормів (`max-lsa`, `retransmission-limit`)',
          detail:
            'Обмежуйте окремі зони OSPF (орієнтовно `<=50–100` маршрутизаторів і `<2 000–5 000` LSA) з агрегацією на ABR, `passive-interface default`, `ip ospf network point-to-point` і `prefix-suppression`. Захищайте черги розсилки від застряглих сусідів за допомогою `retransmission-limit <max>` (обриває нескінченне утримання черг повторної передачі) і лімітів `max-lsa`.'
        },
        {
          term: 'Висока доступність OSPF: `NSF/SSO` (`ietf`/`cisco`) проти `NSR` (Non-Stop Routing)',
          detail:
            '`NSF` (`nsf cisco` або `nsf ietf`, що потребує `SSO` на подвійних RP/SVL) покладається на *сусідів-помічників* (helpers), які тимчасово тримають старі шляхи під час перемикання RP (уразливо, якщо BFD не має C-біту!). `NSR` (`nsr` на подвійних RP `C9400`/`C9600`/`ASR1K` і `C9500 SVL`) безперервно реплікує сусідства й LSDB на резервний RP без жодної залежності від сусідів ціною вищого синхронізаційного навантаження CPU/памʼяті.'
        },
        {
          term: 'Захист площини керування (`Router-ID` стабільність та CoPP `routing-control`)',
          detail:
            'Ніколи не залишайте вибір `router-id` на автоматику за фізичними/SVI інтерфейсами — флап цього інтерфейсу скине всі LSA вузла й запустить повний SPF по мережі! Жорстко привʼязуйте `router-id` (унікальний у межах кожного VRF) до стабільного `Loopback` і контролюйте черги `system-cpp-police-routing-control` на Catalyst 9000, щоб сплески `224.0.0.5` не дропалися.'
        },
        {
          term: '6-кроковий плейбук тріажу багатозонового OSPF',
          detail:
            '1) Перевірка L1/MTU/CoPP і `show ip ospf neighbor` (FSM); 2) Перевірка `show ip ospf interface` (Area, Network Type, таймери, auth, passive); 3) `show ip ospf statistics error`; 4) Інспекція `show ip ospf database` (`Adv Router`, `Seq`, `DN-bit`, `P-bit`, `Forward Address`); 5) `show ip ospf rib` (`local-rib`) проти `show ip route` (AD, `distribute-list`, ліміти маршрутів); 6) Перевірка `show ip cef` та синхронізації UADP/QFP.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: подайте контракт VRF-Lite проти MPLS PE з хірургічною точністю: MPLS PE ЗОБОВʼЯЗАНИЙ перевіряти `DN-bit` і `VPN Route Tag` (`no capability vrf-lite`, за замовчуванням), щоб дводімні сайти не завертали маршрути MP-BGP назад у другий PE; чисті VRF-Lite CE/кампусні комутатори без MP-BGP МУСЯТЬ мати `capability vrf-lite` під кожним `router ospf <pid> vrf <name>`.',
        'Передумови: чітко класифікуйте ролі VRF (PE проти VRF-Lite CE) перед запуском OSPF у VRF, зафіксуйте унікальні `router-id` на кожен процес VRF OSPF, перевірте ліцензію `Network Advantage` (`C9300/C9500`) і зніміть базові лічильники `show ip ospf database database-summary`.',
        'Обмеження платформи: кожен процес VRF OSPF споживає окрему памʼять `iosd`, таймери Hello та таблиці RIB/FIB — Catalyst 9300 підтримує до 64–256 VRF (залежно від моделі/релізу, лише з Network Advantage!), а Catalyst 9500/8300 масштабуються понад 1 000 VRF. Також IOS-XE обмежує сумарну кількість одночасних процесів OSPF (часто до 32 на молодших комутаторах), а `NSR` потребує додаткової пропускної здатності IPC до резервного RP.',
        'Попередження про операційний ризик: копіювання `capability vrf-lite` на реальний маршрутизатор MPLS L3VPN PE вимикає антипетльовий захист `RFC 4577` — маршрути з MP-BGP доходять через сайт до другого PE, приймаються в OSPF (`AD 110`) попри `DN-bit`, перебивають `iBGP` (`AD 200`) і повертаються назад у MP-BGP в руйнівній петлі! Натомість пропуск `capability vrf-lite` на кампусних VRF-Lite ядрах викликає 100% втрату міжзонових і зовнішніх VRF-маршрутів.',
        'Детермінований відкат: додайте або зніміть `capability vrf-lite` із подальшим контрольованим `clear ip ospf <pid> process` (у вікні обслуговування), щоб оновити прапорці LSA в LSDB; при перевантаженні IPC у режимі `nsr` поверніть `no nsr` на користь `nsf ietf`.'
      ],
      cliTitles: [
        'Кампусне ядро VRF-Lite OSPF (`capability vrf-lite` + NSR + захист від LSDB Churn)',
        '6-кроковий тріаж багатозонового та VRF OSPF + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip ospf 110 database summary 10.40.0.0` викриває `Options: (No TOS-capability, DC, Downward)` (`DN-bit` виставлено на Type-3 LSA у `VRF CORP`), що прямо пояснює повідомлення `% Network not in table` у `show ip route vrf CORP 10.40.0.0` до моменту додавання `capability vrf-lite` на VRF-Lite комутаторі.',
      comparisonTable: {
        title: 'Ролі VRF в OSPF і механізми високої доступності',
        headers: ['Функція / режим', 'Правильне місце', 'Поведінка / ефект', 'Фатальна помилка конфігурації'],
        rows: [
          ['`no capability vrf-lite` (типово)', 'ЛИШЕ маршрутизатори MPLS L3VPN PE', 'Ставить і перевіряє `DN-bit` + VPN Tag проти петель', 'Залишено на VRF-Lite CE -> Type 3/5/7 відкидаються!'],
          ['`capability vrf-lite`', 'Кампусні/філіальні VRF-Lite CE без MPLS', 'Вимикає перевірку `DN-bit`/VPN-Tag для Type 3/5/7', 'Увімкнено на MPLS PE -> жорстка петля BGP<->OSPF!'],
          ['`nsf ietf` / `nsf cisco`', '1 або 2 RP за наявності сусідів-помічників', 'Сусіди утримують маршрути під час рестарту RP', 'BFD без C-біту миттєво рве сесію, обнуляючи NSF'],
          ['`nsr` (Non-Stop Routing)', 'Подвійні RP (`C9400/C9600/ASR1K`) і `C9500 SVL`', 'Резервний RP тримає стан OSPF без допомоги сусідів', 'Перевантаження CPU/IPC при надмірному churn LSDB'],
          ['`max-lsa` + `retransmit-limit`', 'Кожен корпоративний маршрутизатор OSPF', 'Стримує витоки памʼяті й завислі черги ретрансміту', 'Жорсткий `max-lsa` без `warning-only` гасить ядро']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Два кампусні комутатори VRF-Lite (`router ospf 110 vrf CORP`) показують стан сусідства `FULL` і мають Type-3 та Type-5 LSA в `show ip ospf database`, але `show ip route vrf CORP` порожній щодо міжзонових і зовнішніх маршрутів',
          causes: [
            'Без команди `capability vrf-lite` IOS-XE вважає будь-який VRF-процес OSPF вузлом MPLS PE і відхиляє Type-3/5/7 LSA із прапорцем `Downward` (`DN-bit`) або відповідним VPN Route Tag.'
          ],
          resolution: [
            'Переконайтеся через `show ip ospf 110 database summary`, що в `Options` є `Downward` (`DN-bit`), підтвердьте, що комутатори працюють у чистому VRF-Lite (без MP-BGP MPLS), та додайте `capability vrf-lite` у `router ospf 110 vrf CORP` на всіх VRF-Lite вузлах.'
          ]
        },
        {
          symptom:
            'Перемикання активного вузла на `C9500` SVL усе одно короткочасно обриває сусідів OSPF, попри увімкнений `nsf ietf` по всьому ядру',
          causes: [
            'Програмний або echo-режим BFD не підтримав прапорець Control-Plane Independent (`C-bit`) під час зміни активного супервізора, розірвавши сусідство ще до спрацювання NSF grace LSA.',
            'Або сусідні пристрої не підтримували роль помічника `nsf`.'
          ],
          resolution: [
            'Перевірте `show bfd neighbors details` (`Control plane independent` під час SSO) й увімкніть `nsr` поряд з `nsf ietf` там, де платформа/SVL підтримує Non-Stop Routing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два кампусні комутатори VRF-Lite можуть мати сусідство `FULL` та ідентичні Type-3 Summary LSA в `show ip ospf database`, але навідріз відмовлятися встановлювати ці маршрути в `show ip route vrf CORP`?',
          a: 'IOS-XE за замовчуванням вважає кожен процес `router ospf <pid> vrf <name>` маршрутизатором MPLS L3VPN PE (`RFC 4577`), активуючи перевірку `Downward` (`DN`) біта та VPN Route Tag (`0xD000 + AS`) у Type-3/5/7 LSA. Коли сусідній VRF-Lite комутатор бачить ці прапорці петлезахисту, він не допускає LSA до розрахунку RIB, доки ви не пропишете `capability vrf-lite` на не-PE пристроях.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка катастрофічна аварія виникає, якщо інженер помилково перенесе `capability vrf-lite` на реальний маршрутизатор MPLS L3VPN PE, підключений до дводімного клієнтського майданчика?',
          a: 'Команда `capability vrf-lite` вимикає перевірку `DN-bit` і `VPN Route Tag` на PE. Маршрути, редистрибуйовані з MP-BGP в OSPF з боку `PE-1`, проходять крізь сайт клієнта до `PE-2`, де `PE-2` без перевірки `DN-bit` приймає їх у OSPF (`AD 110`), перебиває `iBGP` (`AD 200`) і знову зливає назад у MP-BGP у нескінченній петлі маршрутизації.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте, чим OSPF `NSR` принципово відрізняється від `NSF/SSO` при перемиканні подвійного супервізора Catalyst 9600 у парі зі сторонніми фаєрволами без підтримки OSPF Graceful Restart.',
          a: '`NSF` вимагає від сусідніх пристроїв підтримки ролі помічника Graceful Restart, щоб тримати застарілі маршрути на час рестарту; сторонні фаєрволи без такої підтримки миттєво рвуть сусідство і дропають трафік. `NSR` безперервно реплікує живі стани сусідств і послідовності LSDB на резервний супервізор, тому сусід не бачить жодного скидання й не потребує helper-функцій.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть точну послідовність перевірок у вашому плейбуку тріажу OSPF, коли префікс є в `show ip ospf database`, але відсутній у `show ip route`.',
          a: 'Спершу перевірте `show ip ospf database` на доступність ненульового `Forwarding Address` (`O`/`O IA`), `DN-bit` (`Downward` у VRF) або `P-bit` (`NSSA`); далі порівняйте `show ip ospf rib` (`local-rib`), щоб відділити збій розрахунку SPF від витіснення за `AD` (`static`/`BGP` проти `110`) чи `distribute-list`; наприкінці перевірте неперервність Area 0 на ABR (`RFC 3509`) та ліміти маршрутів/ліцензії.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення дропу маршрутів через `DN-Bit` у VRF-Lite та повний тріаж від LSDB до CEF',
        objectives: [
          'Побачити, як Type-3 `Downward` (`DN-bit`) блокує встановлення маршрутів у VRF-Lite OSPF до додавання `capability vrf-lite`.',
          'Пройти 6-кроковий шлях діагностики від `show ip ospf database` через `show ip ospf rib` до `show ip cef`.'
        ],
        steps: [
          'Створіть `vrf definition CORP` і `router ospf 110 vrf CORP` на двох комутаторах (`ABR` та `Core`) із префіксом Type-3 з `Area 10` (`10.40.0.0/24`); підтвердьте стан `FULL` у `show ip ospf neighbor`.',
          'Запустіть `show ip ospf database summary 10.40.0.0`, щоб побачити `Options: (... Downward)`, і зафіксуйте `% Network not in table` у `show ip route vrf CORP 10.40.0.0`.',
          'Додайте `capability vrf-lite` на вузли VRF-Lite (без MPLS), виконайте `clear ip ospf 110 process` та підтвердьте появу `10.40.0.0/24` у `show ip ospf rib`, `show ip route vrf CORP` і `show ip cef vrf CORP`.'
        ]
      }
    },
    {
      title: 'Granice skalowania OSPF, pętle Sham/Domain-ID, tłumienie LSDB Churn oraz podręcznik triażu',
      designBrief:
        'Projektuj duże sieci wielo-VRF OSPF bez ukrytych pułapek — pokonuj czarną dziurę `DN-bit` w VRF-Lite przez `capability vrf-lite` (chroniąc MPLS PE!), ograniczaj burze LSDB, dobieraj NSR vs NSF/SSO i stosuj 6-krokowy schemat diagnozy.',
      overview:
        'Gdy firmowe wdrożenie OSPF rośnie do kilkudziesięciu VRF-Lite, setek stosów dostępowych i wielooddziałowych styków MPLS/SD-WAN, drobne ustawienia domyślne zamieniają się w mnożniki awarii. Najsłynniejsza pułapka VRF-Lite OSPF pojawia się wtedy, gdy inżynier konfiguruje `router ospf 10 vrf CORP` na dwóch przełącznikach dystrybucyjnych Catalyst 9500 bez MPLS — sąsiedzi wchodzą w `FULL`, `show ip ospf database` wyraźnie pokazuje wszystkie LSA Type-3 i Type-5, lecz **żadna trasa nie trafia do `show ip route vrf CORP`**, ponieważ IOS-XE ustawił bit `DN-bit` (`Down Bit`) oraz `VPN Route Tag`, zmuszając sąsiada do odrzucenia LSA jako podejrzenia pętli MPLS aż do włączenia `capability vrf-lite`! Oprócz zasad VRF-Lite starszy architekt musi wyważyć `NSR` vs `NSF/SSO`, ograniczać LSDB churn (`retransmission-limit`, `max-lsa`) oraz opanować 6-etapowy triaż od LSDB aż do FIB.',
      keyConcepts: [
        {
          term: 'Pułapka VRF-Lite `DN-bit` i `VPN Route Tag` (`capability vrf-lite`)',
          detail:
            'Zawsze gdy IOS-XE widzi `router ospf 10 vrf CORP`, traktuje sam siebie jak router MPLS L3VPN PE i automatycznie włącza sprawdzanie `Down Bit` (`DN-bit`) na LSA Type-3/5/7 oraz `VPN Route Tag` (`0xD000 + AS`)! Na kampusowych przełącznikach VRF-Lite bez MP-BGP każde LSA Type-3/5/7 od drugiego urządzenia VRF-Lite zostanie odrzucone, dopóki nie dodasz **`capability vrf-lite`**! Z drugiej strony NIGDY nie wpisuj `capability vrf-lite` na prawdziwym MPLS PE — grozi to natychmiastową pętlą MP-BGP<->OSPF!'
        },
        {
          term: 'Granice skali obszarów i tłumienie niestabilności (`max-lsa`, `retransmission-limit`)',
          detail:
            'Utrzymuj pojedyncze obszary OSPF w bezpiecznych ryzach (zwykle `<=50–100` routerów i `<2000–5000` LSA) z sumaryzacją na ABR, `passive-interface default`, `ip ospf network point-to-point` oraz `prefix-suppression`. Chroń kolejki zalewania przed zawieszonymi sąsiadami dzięki `retransmission-limit <max>` (przerywa nieskończone trzymanie kolejek retransmisji) i progom `max-lsa`.'
        },
        {
          term: 'Wysoka dostępność OSPF: `NSF/SSO` (`ietf`/`cisco`) vs `NSR` (Non-Stop Routing)',
          detail:
            '`NSF` (`nsf cisco` lub `nsf ietf`, wymagające `SSO` na parach RP/SVL) polega na *sąsiednich routerach pomocniczych* (helpers), które tymczasowo utrzymują nieświeże trasy podczas przełączenia RP (wrażliwe, jeśli BFD nie ma bitu C!). `NSR` (`nsr` na podwójnych RP `C9400`/`C9600`/`ASR1K` i `C9500 SVL`) na bieżąco synchronizuje sąsiedztwa i LSDB na zapasowy RP bez zależności od sąsiadów kosztem większego obciążenia pamięci/CPU.'
        },
        {
          term: 'Ochrona płaszczyzny sterowania (stabilność `Router-ID` i CoPP `routing-control`)',
          detail:
            'Nigdy nie pozwól OSPF wybierać `router-id` z interfejsu fizycznego lub SVI — klapnięcie takiego portu unieważnia wszystkie LSA routera i uruchamia pełny SPF w całej sieci! Zawsze przypisuj unikalny `router-id` per VRF do niezawodnego `Loopback` i monitoruj kolejkę `system-cpp-police-routing-control` na Catalyst 9000, by nie gubić zalewania `224.0.0.5`.'
        },
        {
          term: '6-etapowy podręcznik triażu wieloobszarowego OSPF',
          detail:
            '1) Sprawdź L1/MTU/CoPP i `show ip ospf neighbor` (FSM); 2) Sprawdź `show ip ospf interface` (Area, typ sieci, timery, auth, passive); 3) Uruchom `show ip ospf statistics error`; 4) Przeanalizuj `show ip ospf database` (`Adv Router`, `Seq`, `DN-bit`, `P-bit`, `Forward Address`); 5) Porównaj `show ip ospf rib` (`local-rib`) z `show ip route` (AD, `distribute-list`, limity tras); 6) Potwierdź `show ip cef` i synchronizację UADP/QFP.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw z chirurgiczną precyzją rozdział VRF-Lite od MPLS PE: router MPLS PE MUSI sprawdzać `DN-bit` oraz `VPN Route Tag` (`no capability vrf-lite`, domyślnie), aby dwudomne oddziały nie zawracały tras MP-BGP z powrotem do drugiego PE; czyste przełączniki VRF-Lite CE bez MP-BGP MUSZĄ mieć `capability vrf-lite` pod każdym `router ospf <pid> vrf <name>`.',
        'Warunki wstępne: zinwentaryzuj role VRF (PE vs VRF-Lite CE) przed wdrożeniem OSPF w VRF, zablokuj unikalne `router-id` dla każdego procesu VRF OSPF, zweryfikuj licencję `Network Advantage` (`C9300/C9500`) oraz zbierz bazowe statystyki `show ip ospf database database-summary`.',
        'Ograniczenia platformy: każdy proces VRF OSPF alokuje osobną pamięć `iosd`, timery Hello oraz tablice RIB/FIB — Catalyst 9300 obsługuje do 64–256 VRF (zależnie od modelu/wydania, tylko z Network Advantage!), podczas gdy Catalyst 9500/8300 skalują się ponad 1000 VRF. IOS-XE limituje też łączną liczbę równoległych procesów OSPF (często 32 na mniejszych przełącznikach), a `NSR` obciąża pasmo IPC do zapasowego RP przy dużym LSDB churn.',
        'Ostrzeżenie o ryzyku operacyjnym: skopiowanie `capability vrf-lite` na produkcyjny router MPLS L3VPN PE wyłącza ochronę przed pętlami `RFC 4577` — trasy z MP-BGP wracają przez oddział do drugiego PE, przechodzą do OSPF (`AD 110`) mimo `DN-bit`, pokonują `iBGP` (`AD 200`) i wpadają z powrotem do MP-BGP w niszczycielskiej pętli! Odwrotnie, pominięcie `capability vrf-lite` na kampusowym rdzeniu VRF-Lite powoduje 100% czarnej dziury dla tras międzyobszarowych i zewnętrznych VRF.',
        'Deterministyczny rollback: dodaj lub usuń `capability vrf-lite` wraz z kontrolowanym `clear ip ospf <pid> process` (w oknie serwisowym), by odświeżyć flagi LSA w LSDB; przy przeciążeniu IPC w trybie `nsr` cofnij `no nsr` na rzecz `nsf ietf`.'
      ],
      cliTitles: [
        'Kampusowy rdzeń VRF-Lite OSPF (`capability vrf-lite` + NSR + ochrona przed LSDB Churn)',
        '6-etapowy triaż wieloobszarowy i VRF OSPF + symulowany wynik CLI w IOS-XE'
      ],
      expected:
        'Simulated evidence: `show ip ospf 110 database summary 10.40.0.0` ujawnia `Options: (No TOS-capability, DC, Downward)` (`DN-bit` ustawiony na LSA Type-3 w `VRF CORP`), co wyjaśnia bezpośrednio komunikat `% Network not in table` w `show ip route vrf CORP 10.40.0.0` aż do dodania `capability vrf-lite` na przełączniku VRF-Lite.',
      comparisonTable: {
        title: 'Role VRF w OSPF oraz mechanizmy wysokiej dostępności',
        headers: ['Funkcja / tryb', 'Właściwe miejsce', 'Działanie / wpływ', 'Krytyczny błąd konfiguracji'],
        rows: [
          ['`no capability vrf-lite` (domyślnie)', 'WYŁĄCZNIE routery MPLS L3VPN PE', 'Ustawia i sprawdza `DN-bit` + VPN Tag przeciw pętlom', 'Pozostawienie na VRF-Lite CE -> odrzuca Type 3/5/7!'],
          ['`capability vrf-lite`', 'Kampusowe/oddziałowe VRF-Lite CE bez MPLS', 'Omija kontrolę `DN-bit`/VPN-Tag dla Type 3/5/7', 'Włączenie na MPLS PE -> katastrofalna pętla BGP<->OSPF!'],
          ['`nsf ietf` / `nsf cisco`', '1 lub 2 RP z sąsiadami pomocniczymi', 'Sąsiedzi trzymają trasy podczas restartu RP', 'BFD bez bitu C natychmiast zrywa sesję, psując NSF'],
          ['`nsr` (Non-Stop Routing)', 'Podwójne RP (`C9400/C9600/ASR1K`) i `C9500 SVL`', 'Zapasowy RP utrzymuje stan OSPF bez pomocy sąsiadów', 'Przeciążenie CPU/IPC przy gwałtownym LSDB churn'],
          ['`max-lsa` + `retransmit-limit`', 'Każdy korporacyjny router OSPF', 'Ogranicza wycieki pamięci i zablokowane retransmisje', 'Twardy `max-lsa` bez `warning-only` wyłącza rdzeń']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dwa przełączniki dystrybucyjne VRF-Lite (`router ospf 110 vrf CORP`) wykazują sąsiedztwo `FULL` oraz LSA Type-3 i Type-5 w `show ip ospf database`, ale `show ip route vrf CORP` nie zawiera żadnych tras międzyobszarowych ani zewnętrznych',
          causes: [
            'Bez polecenia `capability vrf-lite` IOS-XE traktuje każdą instancję VRF OSPF jak MPLS PE — odrzucając LSA Type-3/5/7 z flagą `Downward` (`DN-bit`) lub dopasowanym VPN Route Tag.'
          ],
          resolution: [
            'Potwierdź w `show ip ospf 110 database summary` obecność flagi `Downward` (`DN-bit`) w `Options`, zweryfikuj, że przełączniki pracują jako czysty VRF-Lite (bez MP-BGP MPLS), i dodaj `capability vrf-lite` w `router ospf 110 vrf CORP` na wszystkich węzłach VRF-Lite.'
          ]
        },
        {
          symptom:
            'Przełączenie aktywnego nadzorcy na `C9500` SVL mimo włączonego `nsf ietf` w całym rdzeniu nadal na krótko zrywa sąsiedztwa OSPF',
          causes: [
            'Programowy lub echo-tryb BFD nie posiadał wsparcia flagi Control-Plane Independent (`C-bit`) podczas przełączenia SSO, zrywając sesję zanim zadziałały pakiety NSF grace LSA.',
            'Lub sąsiednie urządzenia nie wspierały trybu helper dla `nsf`.'
          ],
          resolution: [
            'Zweryfikuj `show bfd neighbors details` (`Control plane independent` podczas SSO) oraz aktywuj `nsr` obok `nsf ietf` wszędzie tam, gdzie platforma/SVL wspiera Non-Stop Routing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa kampusowe przełączniki VRF-Lite mogą utrzymywać sąsiedztwo `FULL` i identyczne Type-3 Summary LSA w `show ip ospf database`, a mimo to całkowicie odmawiać wpisania tych tras do `show ip route vrf CORP`?',
          a: 'IOS-XE domyślnie zakłada, że każdy proces `router ospf <pid> vrf <name>` jest routerem MPLS L3VPN PE (`RFC 4577`), włączając kontrolę bitu `Downward` (`DN`) i VPN Route Tag (`0xD000 + AS`) na LSA Type-3/5/7. Ponieważ sąsiedni router VRF-Lite widzi te znaczniki anty-pętlowe, odrzuca LSA z obliczeń RIB aż do skonfigurowania `capability vrf-lite` na węzłach niebędących PE.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka katastrofa sieciowa nastąpi, jeśli inżynier omyłkowo skopiuje `capability vrf-lite` na prawdziwy router MPLS L3VPN PE podłączony do dwudomnej lokalizacji klienta?',
          a: 'Polecenie `capability vrf-lite` wyłącza weryfikację `DN-bit` i `VPN Route Tag` na PE. Trasy redystrybuowane z MP-BGP do OSPF przez `PE-1` przechodzą przez sieć klienta na `PE-2`, gdzie `PE-2` bez kontroli `DN-bit` akceptuje je w OSPF (`AD 110`), pokonuje `iBGP` (`AD 200`) i wstrzykuje z powrotem do MP-BGP w niekończącej się pętli routingu.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj zachowanie OSPF `NSR` z `NSF/SSO` podczas przełączenia podwójnego nadzorcy Catalyst 9600 w sąsiedztwie zapór innych firm nieobsługujących OSPF Graceful Restart.',
          a: '`NSF` wymaga, aby sąsiedzi pełnili rolę pomocników Graceful Restart i utrzymywali stare ścieżki na czas restartu; zapory nieobsługujące roli helper zrywają relację i gubią ruch. `NSR` na bieżąco replikuje stany sąsiedztw i numery sekwencyjne LSDB do zapasowego nadzorcy, dzięki czemu sąsiad nie widzi żadnego resetu i nie potrzebuje wsparcia helpera.',
          difficulty: 'Senior'
        },
        {
          q: 'Przedstaw dokładną kolejność weryfikacji w podręczniku triażu OSPF, gdy prefiks znajduje się w `show ip ospf database`, lecz nie ma go w `show ip route`.',
          a: 'Najpierw sprawdź `show ip ospf database` pod kątem osiągalności niezerowego `Forwarding Address` (`O`/`O IA`), `DN-bit` (`Downward` w VRF) albo `P-bit` (`NSSA`); następnie porównaj `show ip ospf rib` (`local-rib`), oddzielając błędy wyliczeń SPF od wyparcia przez `AD` (`static`/`BGP` vs `110`) lub `distribute-list`; na końcu zweryfikuj ciągłość Area 0 na ABR (`RFC 3509`) oraz limity tras i licencji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie odrzucenia tras przez `DN-Bit` w VRF-Lite i pełny triaż od LSDB do CEF',
        objectives: [
          'Zaobserwować, jak Type-3 `Downward` (`DN-bit`) blokuje instalację tras w VRF-Lite OSPF przed dodaniem `capability vrf-lite`.',
          'Przeprowadzić 6-etapową ścieżkę diagnostyczną od `show ip ospf database` przez `show ip ospf rib` do `show ip cef`.'
        ],
        steps: [
          'Skonfiguruj `vrf definition CORP` i `router ospf 110 vrf CORP` na dwóch przełącznikach (`ABR` i `Core`) z prefiksem Type-3 z `Area 10` (`10.40.0.0/24`); potwierdź stan `FULL` w `show ip ospf neighbor`.',
          'Wykonaj `show ip ospf database summary 10.40.0.0`, obserwując `Options: (... Downward)`, i potwierdź komunikat `% Network not in table` w `show ip route vrf CORP 10.40.0.0`.',
          'Dodaj `capability vrf-lite` na węzłach VRF-Lite (bez MPLS), wywołaj `clear ip ospf 110 process` i zweryfikuj obecność `10.40.0.0/24` w `show ip ospf rib`, `show ip route vrf CORP` oraz `show ip cef vrf CORP`.'
        ]
      }
    }
  );
})();
