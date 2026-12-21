// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module A Localization (12 Topics)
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
    'evpn-vxlan-masterclass',
    {
      name: 'VXLAN і BGP EVPN: майстер-клас рівня Expert',
      summary:
        'Проєктування фабрик VXLAN і MP-BGP EVPN рівня Principal на Cisco Nexus 9000 NX-OS 10.4(x): архітектура Clos, розмежування underlay/overlay, механіка control plane і data plane, мультитенантність, домени відмови та стратегії корпоративної міграції.'
    },
    {
      name: 'VXLAN i BGP EVPN: kurs mistrzowski poziomu Expert',
      summary:
        'Inżynieria fabryk VXLAN i MP-BGP EVPN poziomu Principal na Cisco Nexus 9000 NX-OS 10.4(x): architektura Clos, separacja underlay/overlay, mechanika control plane i data plane, wielodostępność, domeny awarii oraz strategie migracji korporacyjnej.'
    }
  );

  regSub(
    'cisco',
    'evpn-fabric-architecture',
    {
      name: 'Архітектура фабрик та основи VXLAN',
      summary:
        'Обмеження STP, математика маршрутизованого Folded Clos, розмаїття шляхів ECMP 5-tuple, ізоляція underlay/overlay, поділ RFC 7348/7432/8365, термінологія VTEP/NVE/IRB/RMAC, масштабування VLAN-to-VNI, мультитенантність, домени відмови, SD-Access проти EVPN, flood-and-learn проти EVPN і вибір архітектури.'
    },
    {
      name: 'Architektura fabryk i fundamenty VXLAN',
      summary:
        'Ograniczenia STP, matematyka trasowanego Folded Clos, różnorodność ścieżek ECMP 5-tuple, izolacja underlay/overlay, podział RFC 7348/7432/8365, leksykon VTEP/NVE/IRB/RMAC, skalowanie VLAN-to-VNI, wielodostępność, domeny awarii, SD-Access vs EVPN, flood-and-learn vs EVPN oraz wybór architektury.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-arch-l2-stp-limitations
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-l2-stp-limitations',
    {
      title: 'Традиційні L2-дизайни ЦОД: блокування STP, радіус флуду та маршрутизовані фабрики',
      designBrief:
        'Розберіть, чому Spanning Tree Protocol заважає сучасній East-West віртуалізації серверів, оцініть втрачену пропускну здатність і шторми TCN та порівняйте мостові дерева з маршрутизованими фабриками Clos.',
      overview:
        'Класичні трирівневі мережі ЦОД розтягували Layer 2 VLAN через десятки стійок доступу, щоб гіпервізори могли мігрувати ВМ через vMotion без зміни IP. Оскільки заголовки Ethernet не мають поля TTL, протокол **Spanning Tree Protocol (STP)** (IEEE 802.1D/802.1w/802.1s) примусово переводив надлишкові аплінки в блокування, залишаючи половину оплаченої оптики простоювати та змушуючи East-West трафік обходити кореневий міст. Будь-яке сповіщення Topology Change Notification (TCN) або сплеск unknown-unicast розливалися всім мостовим доменом, перетворюючи дрібні флапи портів на масові скидання CAM-таблиць і ARP-флуд.',
      keyConcepts: [
        {
          term: 'Нульовий TTL в Ethernet та блокування Active-Standby',
          detail: 'Кадри Ethernet не мають лічильника переходів, тому будь-яка L2-петля миттєво перевантажує ASIC 10G/25G/100G. STP запобігає петлям, переводячи резервні міжкомутаторні лінки в стан **Discarding (Blocking)**, що лишає щонайменше 50% сукупної смуги без роботи.'
        },
        {
          term: 'Скидання MAC через TCN та підсилення Unknown-Unicast флуду',
          detail: 'Коли порт доступу без `portfast` змінює стан, комутатор надсилає STP **TCN (Topology Change Notification)**, скорочуючи таймер старіння CAM із 300 до 15 секунд (`Forward Delay`). MAC-записи передчасно зникають, змушуючи unicast-потоки серверів флудити на всі транки.'
        },
        {
          term: 'Субоптимальний тромбонінг через Root Bridge',
          detail: 'Трафік між сусідніми ToR-комутаторами в різних гілках STP мусить проходити через вузол агрегації з роллю Root Bridge, навіть за наявності коротшого фізичного шляху, що підвищує затримку East-West та перевантажує ядро.'
        },
        {
          term: 'Чому маршрутизовані фабрики замінюють дерева STP',
          detail: 'Заміна міжстійкових L2-транків на L3 маршрутизовані лінки точка-точка залучає декремент IP TTL для обмеження петель, активує **всі** аплінки Spine-Leaf через ECMP та ізолює broadcast/ARP/TCN у межах однієї стійки або оверлейного control plane.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порівняння мостового дерева STP та маршрутизованої топології Spine-Leaf',
          detail:
            'ASCII-діаграма пересилання:\n```\nLegacy STP Bridged Aggregation          Routed Spine-Leaf (All Links Active)\n  [Core-A (Root)]---[Core-B]               [Spine-1]           [Spine-2]\n     |       \\       /   |                   |   \\           /   |\n     |     (BLK)  (BLK)  |                   |  ECMP       ECMP  |\n     v         \\   /     v                   v     \\       /     v\n  [Access-1]         [Access-2]            [Leaf-1]           [Leaf-2]\n  (50% uplinks blocked; TCN floods all)    (100% links active; L3 TTL = loop cap)\n```'
        },
        {
          title: 'Межі перехідного помʼякшення через vPC / MLAG',
          detail:
            'Multi-chassis Link Aggregation (**vPC** у Nexus) усуває блокування STP між ToR і парою вузлів агрегації, але все ще лишає спільний домен відмови L2 для кожного VLAN. Broadcast-шторм, сторонній BPDU або суперечка STP у VLAN 120 поширюється на всі vPC Leaf-комутатори цього VLAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Під час аудиту старої STP-мережі перед міграцією на VXLAN EVPN ніколи не вимикайте STP (`no spanning-tree vlan`) на транках із фізичними L2-петлями й не переводьте аплінк із `switchport` у `no switchport`, доки не будете готові перемкнути обидва кінці одночасно; напівмаршрутизований лінк викликає тихий blackholing або конфлікт STP Root.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зробіть явний знімок NX-OS `checkpoint pre-l3-migration` до перетворення транків на L3-лінки, тримайте цільові SVI на нових EVPN Leaf у стані `shutdown` до завершення міграції хостів і зберігайте позасмуговий консольний доступ для відкату за 60 секунд через `rollback running-config checkpoint pre-l3-migration`.'
        }
      ],
      cliTitles: [
        'Аудит заблокованих портів STP, лічильників TCN та плинності MAC у NX-OS (Simulated evidence)',
        'Зміцнення крайових портів STP перед переходом до маршрутизованого андерлею Leaf-Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree blockedports` виявляє резервні транки `Altn BLK`, що утримують 50% аплінків, `show spanning-tree detail` показує сплески `Topology change count` при перезавантаженні серверів без `port type edge`, а `bpduguard default` ізолює сторонні комутатори без впливу на L3-андерлей.',
      comparisonTable: {
        title: 'Традиційна L2-агрегація STP проти маршрутизованої фабрики Leaf-Spine VXLAN',
        headers: ['Інженерний критерій', 'Традиційний STP / Bridged L2 DC', 'Routed Leaf-Spine + VXLAN EVPN'],
        rows: [
          ['Використання аплінків', '50%+ лінків заблоковано (Discarding) на дерево VLAN', '100% лінків Spine-Leaf активні через L3 ECMP'],
          ['Механізм запобігання петлям', 'Блокування портів у control plane (802.1w/802.1s)', 'Декремент IPv4 TTL + RPF/split-horizon на VTEP'],
          ['Радіус Broadcast і TCN', 'Увесь L2-домен VLAN на всіх транкових стійках', 'Обмежено однією стійкою/VTEP; EVPN пригнічує ARP'],
          ['Швидкість збіжності', 'Від сотень мс до 30 с (при застарілих таймерах/TCN)', 'Субсекундне оновлення IGP/BGP + BFD у локальному ECMP'],
          ['Межа мобільності навантажень', 'Привʼязана до зони простягнутого L2-транка', 'Будь-який Leaf фабрики через хост-маршрути BGP EVPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Періодичні 15-секундні втрати пакетів і високе CPU на вузлах агрегації під час патчингу серверів',
          causes: [
            'Серверні порти доступу не мають `spanning-tree port type edge`, тому кожен перезапуск ОС генерує STP TCN.',
            'TCN скорочує час життя CAM-таблиці з 300 с до 15 с, змиваючи чинні MAC ВМ та викликаючи флуд unicast.'
          ],
          resolution: [
            'Налаштуйте `spanning-tree port type edge` на всіх портах хостів разом із глобальним `spanning-tree port type edge bpduguard default`.',
            'Перевірте `show spanning-tree detail`, щоб переконатися, що `Topology change count` більше не зростає при перезавантаженні серверів.'
          ]
        },
        {
          symptom: 'East-West трафік реплікації сховищ перевантажує один комутатор агрегації, поки лінки партнера простоюють',
          causes: [
            'STP Root Bridge для всіх робочих VLAN закріплено на Aggregation-A, що спричиняє тромбонінг через одне шасі.',
            'Шляхи до Aggregation-B залишаються у стані `Altn BLK` через стандартні вартості STP.'
          ],
          resolution: [
            'Короткостроково: розділіть пріоритети STP Root (`vlan 1-100 priority 4096` проти `101-200`) або перейдіть на vPC.',
            'Довгостроково: перенесіть стійки на L3-андерлей Leaf-Spine із VXLAN EVPN, щоб залучити всі аплінки через ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Ethernet потребує Spanning Tree Protocol у мостових дата-центрах і яку ціну пропускної здатності він накладає?',
          a: 'B1-B2: Кадри Ethernet не мають поля TTL, тому петлі руйнують мережу, якщо STP не блокує резервні лінки. Деталі Senior: Через відсутність лічильника переходів у IEEE 802.3 будь-яка фізична петля нескінченно розмножує BUM-кадри. STP розриває цикли, переводячи резервні аплінки у стан Discarding і заморожуючи 50%+ оплаченої оптики. Уточнення: Як це помʼякшує vPC і яке обмеження лишається? vPC усуває блокування аплінків, але зберігає спільний L2 broadcast-домен.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як сповіщення STP Topology Change Notification (TCN) погіршує East-West продуктивність unicast у великому L2-поді?',
          a: 'B1-B2: Один флап порту запускає TCN, що скорочує таймери MAC і викликає тимчасовий флуд скрізь. Деталі Senior: Отримавши TCN, комутатори знижують таймер старіння CAM до Forward Delay (15 с), вичищаючи вивчені MAC серверів у VLAN. Активні потоки unicast одразу перетворюються на unknown-unicast флуд усіма активними транками до повторного вивчення. Уточнення: Які дві команди NX-OS прибирають TCN від перезавантаження серверів? `spanning-tree port type edge` та `bpduguard default`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час міграції трирівневого ядра STP до маршрутизованої фабрики Clos чому не можна просто запустити OSPF на SVI поверх наявних L2-транків?',
          a: 'B1-B2: Маршрутизація поверх L2-транків лишає STP активним знизу, тож петлі й флуд нікуди не зникають. Деталі Senior: Андерлей на базі SVI покладається на STP для блокування шляхів, тому ECMP не бачить незалежних фізичних L3 next-hop, а broadcast-шторм здатен придушити OSPF Hello. Справжній Clos використовує виділені P2P-лінки `no switchport`. Уточнення: Який MTU потрібен після переходу на VXLAN поверх цих лінків? Щонайменше 9216 (мінімум 1550) для 50–54 байт інкапсуляції VXLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Фінансова компанія наполягає на збереженні розтягнутого на 40 стійок L2 STP-поду для кластеризації старих БД замість переходу на VXLAN EVPN. Як кількісно оцінити архітектурний ризик?',
          a: 'B1-B2: Одна несправна мережева карта, петля або TCN-шторм у VLAN на 40 стійок може одночасно покласти всі кластери БД. Деталі Senior: Зафіксуйте три метрики ризику: (1) 50% заблокованої смуги аплінків, (2) єдиний радіус ураження, де ARP-флуд чи чужий BPDU впливає на всі 40 стійок, і (3) непередбачувана затримка через тромбонінг Root Bridge. Запропонуйте обмежені L2VNI-оверлеї поверх маршрутизованого Clos, що збережуть L2-суміжність без STP. Уточнення: Що станеться, якщо два VTEP не пригнітять ARP у цьому L2VNI? BUM-реплікація безпечно доставить його без петель STP завдяки split-horizon VXLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка втраченої смуги STP та радіуса ураження TCN',
        objectives: [
          'Виміряти заблоковану ємність аплінків у 4-комутаторному трикутнику STP',
          'Спостерігати скидання таблиці MAC під час TCN проти ізоляції edge-портів'
        ],
        steps: [
          'У віртуальній лабораторії або розрахунку з 2 комутаторами розподілу та 4 ToR на лінках 25G обчисліть активну й заблоковану смугу в RSTP проти L3 ECMP.',
          'Спровокуйте флап на не-edge порту доступу й зафіксуйте лічильники TCN у `show spanning-tree detail` та очищення `show mac address-table`.',
          'Увімкніть `spanning-tree port type edge` і `bpduguard default`, повторіть флап хоста та підтвердьте нульове зростання TCN.'
        ]
      }
    },
    {
      title: 'Tradycyjne projekty L2 Data Center: blokowanie STP, promień zalewania vs fabryki trasowane',
      designBrief:
        'Rozłóż na czynniki pierwsze, dlaczego Spanning Tree Protocol zawodzi w nowoczesnej wirtualizacji East-West, policz zamrożoną przepustowość oraz burze TCN i porównaj drzewa mostkowane z trasowanymi fabrykami Clos.',
      overview:
        'Tradycyjne trójwarstwowe sieci centrów danych rozciągały sieci VLAN Layer 2 przez dziesiątki szaf dostępowych, aby umożliwić vMotion maszyn wirtualnych bez zmiany adresów IP. Ponieważ ramki Ethernet nie mają pola TTL, protokół **Spanning Tree Protocol (STP)** (IEEE 802.1D/802.1w/802.1s) musiał blokować nadmiarowe łącza nadrzędne w drzewo bez pętli, marnując połowę opłaconych światłowodów i kierując ruch East-West okrężną drogą przez Root Bridge. Każda zmiana Topology Change Notification (TCN) lub skok ruchu unknown-unicast rozlewały się na całą domenę mostkowaną, zamieniając drobne drgnięcia portów w globalne czyszczenie tablic CAM i fale ARP.',
      keyConcepts: [
        {
          term: 'Brak TTL w ramce Ethernet oraz blokowanie portów Active-Standby',
          detail: 'Ramki Ethernet nie posiadają licznika skoków, więc pojedyncza pętla L2 wysyca układy ASIC 10G/25G/100G w milisekundy. STP zapobiega pętlom, przełączając zapasowe łącza międzyprzełącznikowe w stan **Discarding (Blocking)**, co pozostawia 50% lub więcej pasma bezczynnym.'
        },
        {
          term: 'Czyszczenie MAC przez TCN oraz wzmacnianie zalewania Unknown-Unicast',
          detail: 'Gdy port dostępowy bez `portfast` zmienia stan, wysyła **TCN (Topology Change Notification)**, skracając czas starzenia CAM z 300 s do 15 s (`Forward Delay`). Wpisy MAC wygasają przedwcześnie, zmuszając aktywne przepływy unicast do zalewania wszystkich trunków.'
        },
        {
          term: 'Suboptymalny tromboning przez Root Bridge',
          detail: 'Ruch między sąsiednimi przełącznikami ToR w różnych gałęziach STP musi przechodzić przez przełącznik agregacji pełniący rolę Root Bridge, nawet przy krótszej ścieżce fizycznej, co podnosi opóźnienia East-West i przeciąża połączenia rdzeniowe.'
        },
        {
          term: 'Dlaczego fabryki trasowane zastępują drzewa STP',
          detail: 'Zastąpienie trunków L2 między szafami przez łącza trasowane L3 punkt-punkt wykorzystuje dekrementację IP TTL do ograniczania pętli, aktywuje **wszystkie** łącza Spine-Leaf przez ECMP i ogranicza rozgłoszenia ARP/TCN do pojedynczej szafy lub płaszczyzny sterowania overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Porównanie mostkowanego drzewa STP i trasowanej topologii Spine-Leaf',
          detail:
            'Porównanie przekazywania ASCII:\n```\nLegacy STP Bridged Aggregation          Routed Spine-Leaf (All Links Active)\n  [Core-A (Root)]---[Core-B]               [Spine-1]           [Spine-2]\n     |       \\       /   |                   |   \\           /   |\n     |     (BLK)  (BLK)  |                   |  ECMP       ECMP  |\n     v         \\   /     v                   v     \\       /     v\n  [Access-1]         [Access-2]            [Leaf-1]           [Leaf-2]\n  (50% uplinks blocked; TCN floods all)    (100% links active; L3 TTL = loop cap)\n```'
        },
        {
          title: 'Granice przejściowego łagodzenia przez vPC / MLAG',
          detail:
            'Multi-chassis Link Aggregation (**vPC** w Nexus) usuwa blokowanie STP między ToR a parą węzłów agregacji, ale nadal utrzymuje wspólną domenę awarii L2 na VLAN. Burza rozgłoszeniowa, obcy BPDU lub spór STP w VLAN 120 rozprzestrzenia się na wszystkie przełączniki Leaf vPC współdzielące ten VLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Audytując starszą sieć STP przed migracją do VXLAN EVPN, nigdy nie wyłączaj STP (`no spanning-tree vlan`) na trunkach z fizycznymi pętlami L2 i nie zmieniaj łącza nadrzędnego z `switchport` na `no switchport`, dopóki obie strony nie zostaną przełączone jednocześnie; jednostronnie trasowane łącze wywołuje cichy blackholing lub spór o Root STP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utwórz migawkę NX-OS `checkpoint pre-l3-migration` przed konwersją trunków na łącza L3, utrzymuj docelowe SVI na nowych przełącznikach EVPN Leaf w stanie `shutdown` do zakończenia migracji hostów i zachowaj dostęp konsolowy OOB, aby przywrócić trunki w 60 sekund przez `rollback running-config checkpoint pre-l3-migration`.'
        }
      ],
      cliTitles: [
        'Audyt zablokowanych portów STP, liczników TCN i rotacji MAC w starszym NX-OS (Simulated evidence)',
        'Utwardzanie brzegowych portów STP przed migracją do trasowanego underlay Leaf-Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree blockedports` ujawnia zapasowe trunki `Altn BLK` zajmujące 50% portów uplink, `show spanning-tree detail` pokazuje skoki `Topology change count` przy restartach serwerów bez `port type edge`, a `bpduguard default` izoluje obce przełączniki bez wpływu na trasowany underlay.',
      comparisonTable: {
        title: 'Tradycyjna agregacja mostkowana STP vs trasowana fabryka Leaf-Spine VXLAN',
        headers: ['Kryterium inżynierskie', 'Tradycyjny STP / Bridged L2 DC', 'Routed Leaf-Spine + VXLAN EVPN'],
        rows: [
          ['Wykorzystanie łączy uplink', '50%+ łączy zablokowanych (Discarding) na drzewo VLAN', '100% łączy Spine-Leaf aktywnych przez L3 ECMP'],
          ['Mechanizm przeciw pętlom', 'Blokowanie portów w control plane (802.1w/802.1s)', 'Dekrementacja IPv4 TTL + RPF/split-horizon na VTEP'],
          ['Promień Broadcast i TCN', 'Cała domena L2 VLAN na wszystkich szafach z trunkiem', 'Ograniczony do szafy/VTEP; EVPN tłumi ARP'],
          ['Szybkość konwergencji', 'Setki ms do 30 s (przy starszych timerach/TCN)', 'Subsekundowa aktualizacja IGP/BGP + BFD w ECMP'],
          ['Granica mobilności obciążeń', 'Ograniczona do zasięgu rozciągniętego trunka L2', 'Dowolny Leaf w fabryce przez trasy hostów BGP EVPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Okresowe 15-sekundowe straty pakietów i wysokie CPU na przełącznikach dystrybucji podczas aktualizacji serwerów',
          causes: [
            'Porty dostępowe serwerów nie mają `spanning-tree port type edge`, przez co każdy restart OS emituje STP TCN.',
            'TCN skraca czas starzenia tabeli MAC z 300 s do 15 s, czyszcząc poprawne wpisy MAC VM i zalewając ruch unicast.'
          ],
          resolution: [
            'Zastosuj `spanning-tree port type edge` na wszystkich portach hostów wraz z `spanning-tree port type edge bpduguard default`.',
            'Zweryfikuj w `show spanning-tree detail`, że licznik `Topology change count` pozostaje stały podczas kolejnych restartów serwerów.'
          ]
        },
        {
          symptom: 'Ruch replikacji pamięci masowej East-West wysyca jeden przełącznik agregacji przy bezczynnych łączach sąsiada',
          causes: [
            'STP Root Bridge dla wszystkich produkcyjnych VLAN-ów jest przypięty do Aggregation-A, wymuszając tromboning przez jedno chassis.',
            'Ścieżki do Aggregation-B pozostają w stanie `Altn BLK` z powodu domyślnych kosztów portów STP.'
          ],
          resolution: [
            'Krótkoterminowo: rozdziel priorytety STP Root (`vlan 1-100 priority 4096` vs `101-200`) lub przejdź na vPC.',
            'Długoterminowo: zmigruj szafy do trasowanego underlay Leaf-Spine z VXLAN EVPN, aby wykorzystać wszystkie łącza przez ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Ethernet wymaga Spanning Tree Protocol w mostkowanych centrach danych i jaką karę przepustowości nakłada STP?',
          a: 'B1-B2: Ramki Ethernet nie mają pola TTL, więc pętle niszczą sieć, dopóki STP nie zablokuje zapasowych łączy. Szczegóły Senior: Ponieważ ramki IEEE 802.3 nie mają licznika skoków, pętla fizyczna powiela ramki BUM bez końca. STP przerywa cykle przez przełączanie zapasowych łączy w stan Discarding, marnując co najmniej 50% opłaconego pasma. Pytanie uzupełniające: Jak łagodzi to vPC i jakie ograniczenie pozostaje? vPC usuwa blokowanie łączy, lecz utrzymuje wspólną domenę rozgłoszeniową L2.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób komunikat STP Topology Change Notification (TCN) degraduje wydajność ruchu unicast East-West w dużym podzie L2?',
          a: 'B1-B2: Pojedyncze drgnięcie portu wysyła TCN, który skraca timery MAC i wywołuje tymczasowe zalewanie całej sieci. Szczegóły Senior: Po otrzymaniu TCN przełączniki obniżają timer starzenia CAM do Forward Delay (15 s), usuwając nauczone adresy MAC serwerów w VLAN-ie. Aktywne strumienie unicast natychmiast zamieniają się w zalewanie unknown-unicast po wszystkich trunkach do momentu ponownego nauczenia. Pytanie uzupełniające: Które dwa polecenia NX-OS zapobiegają emisji TCN przy restarcie serwerów? `spanning-tree port type edge` oraz `bpduguard default`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas migracji trójwarstwowego rdzenia STP do trasowanej fabryki Clos dlaczego nie można po prostu uruchomić OSPF na interfejsach SVI nad istniejącymi trunkami L2?',
          a: 'B1-B2: Routing nad trunkami L2 nadal zostawia pod spodem aktywny STP, więc pętle i zalewanie pozostają. Szczegóły Senior: Underlay oparty na SVI nad trunkami polega na STP przy blokowaniu ścieżek, przez co ECMP nie widzi niezależnych fizycznych next-hopów L3, a burza rozgłoszeniowa może zagłuszyć OSPF Hello. Prawdziwy Clos używa dedykowanych łączy P2P `no switchport`. Pytanie uzupełniające: Jaki MTU jest wymagany po wdrożeniu VXLAN na tych łączach? Minimum 9216 (co najmniej 1550) dla 50–54 bajtów narzutu VXLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Instytucja finansowa upiera się przy zachowaniu rozciągniętego na 40 szaf podu L2 STP dla starszego klastra baz danych zamiast przejścia na VXLAN EVPN. Jak skwantyfikujesz ryzyko architektoniczne?',
          a: 'B1-B2: Jedna uszkodzona karta sieciowa, pętla lub burza TCN w VLAN-ie na 40 szaf może jednocześnie zatrzymać wszystkie klastry baz danych. Szczegóły Senior: Zestaw trzy mierzalne ryzyka: (1) 50% zamrożonej przepustowości łączy nadrzędnych, (2) wspólny promień rażenia, w którym zalew ARP lub obcy BPDU uderza w 40 szaf naraz, oraz (3) nieprzewidywalne opóźnienia ogonowe przez tromboning Root Bridge. Zaproponuj izolowane nakładki L2VNI na trasowanym Clos bez STP. Pytanie uzupełniające: Co się stanie, jeśli dwa VTEP nie stłumią ARP w takim L2VNI? Replikacja BUM bezpiecznie go dostarczy bez pętli STP dzięki regule split-horizon VXLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kwantyfikacja zamrożonego pasma STP i promienia rażenia TCN',
        objectives: [
          'Zmierzyć zablokowaną przepustowość w 4-przełącznikowym trójkącie STP',
          'Zaobserwować czyszczenie tablicy MAC przy zdarzeniach TCN vs izolację portów edge'
        ],
        steps: [
          'W laboratorium wirtualnym lub na schemacie z 2 przełącznikami dystrybucji i 4 ToR na łączach 25G policz aktywną i zablokowaną przepustowość w RSTP vs L3 ECMP.',
          'Wywołaj drgnięcie portu nie-edge i zapisz liczniki TCN w `show spanning-tree detail` oraz czyszczenie `show mac address-table`.',
          'Włącz `spanning-tree port type edge` oraz `bpduguard default`, powtórz restart hosta i potwierdź zerowy przyrost TCN.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. evpn5d2b-arch-routed-clos-principles
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-routed-clos-principles',
    {
      title: 'Принципи маршрутизованої Clos-фабрики Leaf-Spine: математика Folded Clos і неблокуюче масштабування',
      designBrief:
        'Застосуйте рівняння 3-рівневої згорнутої топології Charles Clos до фабрик Nexus 9000 Leaf-Spine, розрахуйте точні коефіцієнти oversubscription і підберіть кількість портів Spine для горизонтального розширення.',
      overview:
        'Сформульована Чарльзом Клосом у 1953 році для багатокаскадних телефонних комутаторів топологія **Folded Clos** безпосередньо лягла в основу сучасних фабрик **Leaf-Spine**. Кожен комутатор Leaf зʼєднується з кожним комутатором Spine виключно L3-лінками точка-точка, гарантуючи фіксовану відстань у два переходи (`Leaf -> Spine -> Leaf`) між будь-якими двома стійками. На відміну від модульних шасі, які ростуть вертикально до вичерпання слотів, Clos-фабрика масштабується горизонтально: додавання Leaf нарощує серверні порти, а додавання Spine лінійно примножує бісекційну смугу.',
      keyConcepts: [
        {
          term: '3-каскадна згорнута топологія Clos (Leaf-Spine)',
          detail: 'У класичному 3-каскадному Clos (`Ingress -> Middle -> Egress`) згортання входу й виходу на один рівень **Leaf** перетворює середній каскад на рівень **Spine**. Кожен міжстійковий потік проходить рівно `Leaf -> Spine -> Leaf` із детермінованою затримкою.'
        },
        {
          term: 'Математика Non-Blocking проти Oversubscription',
          detail: 'Oversubscription обчислюється як `(Сумарна смуга серверних портів) : (Сумарна смуга аплінків Spine)` на одному Leaf. Наприклад, 48 x 25G (`1200 Gbps`) на 4 Spine по 100G (`400 Gbps`) дає **3:1 oversubscription**, тоді як 12 x 100G (`1200 Gbps`) забезпечує **1:1 non-blocking**.'
        },
        {
          term: 'Портова ємність (Radix) Spine та максимальна кількість Leaf',
          detail: 'Максимальна кількість комутаторів Leaf у 2-рівневому Clos дорівнює **кількості портів (radix)** одного комутатора Spine. 32-портовий Spine 100G/400G обслуговує до 32 Leaf (по 1x100G на пару) або 16 Leaf при подвійних лінках.'
        },
        {
          term: 'Горизонтальне масштабування (Scale-Out) проти вертикального (Scale-Up)',
          detail: 'Замість купівлі гігантських модульних шасі (Scale-Up) фабрика Clos розширюється дешевими фіксованими 1RU/2RU комутаторами Leaf (Scale-Out), завдяки чому відмова одного пристрою зачіпає лише одну стійку або одну частку Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Бісекція та портова математика згорнутого 3-каскадного Clos',
          detail:
            'ASCII-схема Folded Clos:\n```\n   [Spine-1 (32x100G)]   [Spine-2]   [Spine-3]   [Spine-4]\n      |   |   |   |        |   |       |   |       |   |\n   ---+---+- -+---+--------+---+-------+---+-------+---+---\n   [Leaf-1] (4x100G up = 400G)   ...   [Leaf-32]\n   48x25G down = 1200G  =>  1200G : 400G = 3:1 Oversubscription\n   *Never* connect Leaf-to-Leaf or Spine-to-Spine directly!\n```'
        },
        {
          title: 'Заборона прямих звʼязків Leaf-to-Leaf та Spine-to-Spine',
          detail:
            'Суворий Clos забороняє прямі перехресні лінки між Leaf (окрім виділених vPC peer-link усередині пари) та між Spine. Порушення симетрії створює нерівну кількість переходів, перекіс ECMP та транзит стороннього трафіку через буфери Leaf.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вводьте новий Spine в експлуатацію з несиметричною кількістю лінків (наприклад, підключений до 12 із 16 Leaf) або змішаними швидкостями аплінків (40G поруч зі 100G) без зваженої політики BGP/IGP. Звичайний ECMP балансуватиме трафік на неповний Spine, створюючи тихий blackholing до непідключених Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час розширення з 2 до 4 Spine заздалегідь тримайте порти нових Spine у стані `shutdown` або `bgp graceful-shutdown`, доки всі оптичні траси не пройдуть перевірку LLDP/DOM, і вмикайте по одному Spine із контролем `show ip route summary`. Відкат виконується миттєвим вимкненням P2P-портів нового Spine.'
        }
      ],
      cliTitles: [
        'Перевірка маршрутизованих P2P-лінків Leaf-Spine, топології LLDP та ширини ECMP (Simulated evidence)',
        'Налаштування суворих L3 P2P-аплінків Leaf із MTU 9216 та BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lldp neighbors` показує 100% симетричні звʼязки `Eth1/49..Eth1/52` до `Spine-1..Spine-4`, `show ip route` відображає 4 рівноцінні next-hop до віддалених loopback VTEP, а `mtu 9216` пропускає заголовки VXLAN без фрагментації.',
      comparisonTable: {
        title: 'Профілі Oversubscription Clos для корпоративних дизайнів Nexus 9000 Leaf',
        headers: ['Модель / Профіль Leaf', 'Серверні даунлінки', 'Аплінки Spine (4 Spine)', 'Oversubscription', 'Рекомендований профіль навантажень'],
        rows: [
          ['N9K-C93180YC-FX3 (Низька щільність)', '48 x 10G (480G)', '4 x 100G (400G)', '1.2 : 1 (Майже Non-Blocking)', 'Торгівельні системи, HCI-сховища, NVMe/TCP'],
          ['N9K-C93180YC-FX3 (Стандарт 25G)', '48 x 25G (1200G)', '4 x 100G (400G)', '3 : 1 (Корпоративний стандарт)', 'VMware/KVM, Kubernetes, корпоративні сервіси'],
          ['N9K-C93180YC-FX3 (Висока щільність)', '48 x 25G (1200G)', '2 x 100G (200G)', '6 : 1 (Обмежена смуга)', 'Веб-вузли North-South, архівні та бекап-поди'],
          ['N9K-C9364C-GX2 (AI / High-Radix)', '32 x 100G (3200G)', '32 x 100G або 8 x 400G (3200G)', '1 : 1 (Суворо Non-Blocking)', 'Кластери GPU AI/ML, безвтратні фабрики RoCEv2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Асиметрична пропускна здатність і субоптимальні шляхи між Leaf-5 і Leaf-8 після додавання Spine-3',
          causes: [
            'Оптичний патч Spine-3 -> Leaf-8 не піднявся через рівень сигналу, позбавивши Spine-3 суміжності P2P до Leaf-8.',
            'Spine-3 продовжує анонсувати доступність до інших Leaf, викликаючи транзитні або blackhole-аномалії.'
          ],
          resolution: [
            'Перевірте `show lldp neighbors` та `show interface transceiver details` на всіх портах Spine-3.',
            'Переведіть Spine-3 у дренаж (`shutdown` або BGP overload), поки оптика до Leaf-8 не буде відновлена.'
          ]
        },
        {
          symptom: 'Великі інкапсульовані VXLAN-пакети тихо губляться на лінках Leaf-Spine, хоча звичайний ping працює',
          causes: [
            'Стандартний L3 MTU 1500 байтів лишився на одному чи кількох інтерфейсах `no switchport`.',
            'Прапорець DF на зовнішньому IPv4-заголовку VXLAN змушує Spine/Leaf відкидати кадри 1550+ байтів.'
          ],
          resolution: [
            'Перевірте наскрізний MTU командою `ping <remote-vtep-ip> df-bit packet-size 9000 source loopback0`.',
            'Уніфікуйте `mtu 9216` на всіх фізичних маршрутизованих інтерфейсах і `system jumbomtu 9216` глобально.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку максимальну кількість комутаторів Leaf підтримує 2-рівнева фабрика Folded Clos і яка фізична характеристика її обмежує?',
          a: 'B1-B2: Максимальна кількість Leaf дорівнює кількості портів одного комутатора Spine. Деталі Senior: Оскільки кожен Leaf мусить бути зʼєднаний з кожним Spine для рівномірної двокрокової досяжності, 32-портовий Spine обмежує фабрику 32 одинарними Leaf (або 16 Leaf при подвійних лінках). Понад цей radix потрібні 64/128-портові Spine або 5-каскадна архітектура Super-Spine. Уточнення: Що станеться, якщо зʼєднати два Leaf напряму для обходу radix? Порушиться симетрія Clos і виникне ризик транзитного перевантаження Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як обчислити коефіцієнт oversubscription для Nexus 93180YC-FX3 із 40 активними портами серверів 25G та 4 аплінками 100G до Spine?',
          a: 'B1-B2: Поділіть 1000 Gbps серверної ємності на 400 Gbps аплінків — вийде 2.5:1 oversubscription. Деталі Senior: Активний вхід серверів становить `40 x 25 Gbps = 1000 Gbps`, а смуга до Spine — `4 x 100 Gbps = 400 Gbps`, що дає `2.5:1` у штатному режимі та `3.33:1` (`1000 / 300`) при відмові чи оновленні одного Spine (N-1). Уточнення: Чому проєктують під N-1 Spine? Бо планове оновлення ISSU виводить один Spine з роботи.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому андерлей Clos забороняє зʼєднувати Spine між собою або Leaf між собою (поза vPC peer-link)?',
          a: 'B1-B2: Перехресні лінки ламають однакову довжину шляху у 2 кроки й можуть перетворити Leaf на небажані транзитні маршрутизатори. Деталі Senior: При рівновартісній маршрутизації прямі лінки створюють змінну кількість переходів (`1`, `2` чи `3` кроки), спричиняючи нестабільність ECMP і перенаправлення транзиту на менш буферизовані Leaf під час флапів. Уточнення: Чому vPC peer-link є винятком? Він переносить лише синхронізований L2/orphan-трафік усередині пари Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда AI/HPC вимагає неблокуючу фабрику 1:1 на 64 комутаторах Nexus Leaf з аплінками 400G. Поясніть компроміс у виборі Spine.',
          a: 'B1-B2: Кожен Spine мусить мати щонайменше 64 порти 400G, інакше доведеться ділити фабрику на поди з рівнем Super-Spine. Деталі Senior: Якщо кожен 64-портовий Leaf має `12.8 Tbps` серверної смуги (`32 x 400G`), режим 1:1 потребує `32 x 400G` аплінків через 32 Spine, кожен із 64 портами. За наявності лише 32-портових Spine будують два 32-Leaf поди, зʼєднаних 5-каскадним шаром Super-Spine, приймаючи вищу затримку (`4 кроки`) між подами. Уточнення: Який протокол найчистіше масштабує 5-каскадний Super-Spine? Багато-AS eBGP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок 24-стійкової фабрики Folded Clos і перевірка Non-Blocking математики',
        objectives: [
          'Розрахувати radix портів Spine та oversubscription Leaf для впровадження на 24 стійки',
          'Перевірити MTU 9216 та таймери point-to-point OSPF на аплінках Nexus Leaf'
        ],
        steps: [
          'Маючи 24 стійки з подвійними Leaf 48x25G (48 Leaf) та 4 Spine, розрахуйте мінімальну кількість портів на один Spine і підсумковий oversubscription із лінками 100G проти 400G.',
          'Підготуйте шаблон P2P-інтерфейсу `no switchport` з адресацією `/31` (RFC 3021), `mtu 9216` та `ip ospf network point-to-point`.',
          'Обчисліть залишкову бісекційну пропускну здатність під час дренажу 1 із 4 Spine на оновлення NX-OS 10.4(x).'
        ]
      }
    },
    {
      title: 'Zasady trasowanego Clos Leaf-Spine: matematyka Folded Clos i skalowanie bez blokowania',
      designBrief:
        'Zastosuj równania 3-stopniowej zwiniętej topologii Charlesa Closa do fabryk Nexus 9000 Leaf-Spine, oblicz dokładne współczynniki oversubscription oraz dobierz radix portów Spine pod skalowanie poziome.',
      overview:
        'Sformułowana w 1953 roku przez Charlesa Closa dla wielostopniowych central telefonicznych topologia **Folded Clos** odwzorowuje się bezpośrednio na nowoczesne fabryki **Leaf-Spine**. Każdy przełącznik Leaf łączy się z każdym Spine wyłącznie łączami L3 punkt-punkt, gwarantując stałą odległość dwóch skoków (`Leaf -> Spine -> Leaf`) między dowolnymi szafami. W przeciwieństwie do wielkich obudów modularnych skalowanych pionowo do wyczerpania slotów, fabryka Clos skaluje się poziomo: dodawanie Leaf zwiększa liczbę portów serwerowych, a dodawanie Spine liniowo mnoży pasmo bisekcyjne.',
      keyConcepts: [
        {
          term: '3-stopniowa zwinięta topologia Clos (Leaf-Spine)',
          detail: 'W klasycznym 3-stopniowym Clos (`Ingress -> Middle -> Egress`) złożenie wejścia i wyjścia na jedną warstwę **Leaf** zamienia warstwę środkową w **Spine**. Każdy ruch między szafami pokonuje dokładnie `Leaf -> Spine -> Leaf` z jednolitym opóźnieniem.'
        },
        {
          term: 'Matematyka Non-Blocking vs Oversubscription',
          detail: 'Oversubscription to stosunek `(Łączne pasmo portów serwerowych) : (Łączne pasmo uplinków Spine)` na Leaf. Przykładowo 48 x 25G (`1200 Gbps`) i 4 Spine po 100G (`400 Gbps`) daje **3:1 oversubscription**, podczas gdy 12 x 100G (`1200 Gbps`) osiąga **1:1 non-blocking**.'
        },
        {
          term: 'Radix portów Spine i maksymalna liczba Leaf',
          detail: 'Maksymalna liczba przełączników Leaf w 2-warstwowym Clos równa się **liczbie portów (radix)** pojedynczego Spine. 32-portowy Spine 100G/400G obsługuje do 32 Leaf (1x100G na parę) lub 16 Leaf przy podwójnych łączach.'
        },
        {
          term: 'Skalowanie poziome (Scale-Out) vs pionowe (Scale-Up)',
          detail: 'Zamiast kupować drogie modułowe obudowy (Scale-Up), fabryka Clos rośnie za pomocą stałoportowych przełączników Leaf 1RU/2RU (Scale-Out), dzięki czemu awaria jednego urządzenia dotyka wyłącznie jednej szafy lub wycinka Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bisekcja i matematyka portów zwiniętego 3-stopniowego Clos',
          detail:
            'Schemat ASCII Folded Clos:\n```\n   [Spine-1 (32x100G)]   [Spine-2]   [Spine-3]   [Spine-4]\n      |   |   |   |        |   |       |   |       |   |\n   ---+---+- -+---+--------+---+-------+---+-------+---+---\n   [Leaf-1] (4x100G up = 400G)   ...   [Leaf-32]\n   48x25G down = 1200G  =>  1200G : 400G = 3:1 Oversubscription\n   *Never* connect Leaf-to-Leaf or Spine-to-Spine directly!\n```'
        },
        {
          title: 'Zakaz bezpośrednich łączy Leaf-to-Leaf oraz Spine-to-Spine',
          detail:
            'Ścisły Clos zabrania bezpośrednich połączeń krzyżowych między Leaf (poza dedykowanymi peer-linkami vPC wewnątrz pary) oraz między Spine. Naruszenie symetrii tworzy nierówną liczbę skoków, nierównomierne ECMP i ruch tranzytowy przez przełączniki Leaf podczas drgnięć łączy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj do produkcji nowego przełącznika Spine z niesymetryczną liczbą łączy (np. podłączonego tylko do 12 z 16 Leaf) ani z mieszanymi prędkościami uplinków (40G obok 100G) bez ważonej polityki BGP/IGP. Standardowe ECMP rozłoży ruch na niekompletny Spine, powodując cichy blackholing do niepodłączonych Leaf.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przy rozbudowie z 2 do 4 Spine wstępnie uruchom nowe przełączniki Spine z `bgp graceful-shutdown` lub `shutdown` na portach do czasu weryfikacji LLDP/DOM na wszystkich światłowodach, po czym włączaj po jednym Spine obserwując `show ip route summary`. Wycofanie polega na natychmiastowym wyłączeniu portów P2P nowego Spine.'
        }
      ],
      cliTitles: [
        'Weryfikacja trasowanych łączy P2P Leaf-Spine, topologii LLDP i szerokości ECMP (Simulated evidence)',
        'Konfiguracja ścisłych łączy L3 P2P Leaf z MTU 9216 oraz BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lldp neighbors` pokazuje w 100% symetryczne połączenia `Eth1/49..Eth1/52` do `Spine-1..Spine-4`, `show ip route` wyświetla 4 równorzędne next-hopy do odległych loopbacków VTEP, a `mtu 9216` przenosi nagłówki VXLAN bez fragmentacji.',
      comparisonTable: {
        title: 'Profile Oversubscription Clos dla korporacyjnych projektów Nexus 9000 Leaf',
        headers: ['Model / Profil Leaf', 'Downlinki serwerowe', 'Uplinki Spine (4 Spine)', 'Oversubscription', 'Zalecane obciążenia'],
        rows: [
          ['N9K-C93180YC-FX3 (Niska gęstość)', '48 x 10G (480G)', '4 x 100G (400G)', '1.2 : 1 (Prawie Non-Blocking)', 'Systemy tradingowe, HCI storage, NVMe/TCP'],
          ['N9K-C93180YC-FX3 (Standard 25G)', '48 x 25G (1200G)', '4 x 100G (400G)', '3 : 1 (Złoty środek korporacji)', 'VMware/KVM, Kubernetes, aplikacje biznesowe'],
          ['N9K-C93180YC-FX3 (Wysoka gęstość)', '48 x 25G (1200G)', '2 x 100G (200G)', '6 : 1 (Ograniczone pasmo)', 'Warstwy web North-South, archiwa i kopie zapasowe'],
          ['N9K-C9364C-GX2 (AI / High-Radix)', '32 x 100G (3200G)', '32 x 100G lub 8 x 400G (3200G)', '1 : 1 (Ściśle Non-Blocking)', 'Klastry GPU AI/ML, bezstratne fabryki RoCEv2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Asymetryczna przepustowość i suboptymalne ścieżki między Leaf-5 i Leaf-8 po dodaniu Spine-3',
          causes: [
            'Połączenie światłowodowe Spine-3 do Leaf-8 nie przeszło testu mocy optycznej, pozbawiając Spine-3 sąsiedztwa P2P z Leaf-8.',
            'Spine-3 nadal rozgłasza osiągalność do pozostałych Leaf, powodując anomalie tranzytowe lub blackholing.'
          ],
          resolution: [
            'Sprawdź `show lldp neighbors` oraz `show interface transceiver details` na wszystkich portach Spine-3.',
            'Przełącz Spine-3 w tryb drenowania (`shutdown` lub BGP overload) do momentu naprawy optyki do Leaf-8.'
          ]
        },
        {
          symptom: 'Duże pakiety kapsułkowane w VXLAN giną po cichu na łączach Leaf-Spine mimo działającego pingu',
          causes: [
            'Domyślne L3 MTU 1500 bajtów pozostało na jednym lub kilku interfejsach `no switchport`.',
            'Bit DF w zewnętrznym nagłówku IPv4 VXLAN zmusza Spine/Leaf do odrzucania ramek 1550+ bajtów.'
          ],
          resolution: [
            'Sprawdź MTU end-to-end przez `ping <remote-vtep-ip> df-bit packet-size 9000 source loopback0`.',
            'Ujednolić `mtu 9216` na wszystkich fizycznych interfejsach trasowanych oraz `system jumbomtu 9216` globalnie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaką maksymalną liczbę przełączników Leaf obsługuje 2-warstwowa fabryka Folded Clos i jaki parametr fizyczny ją ogranicza?',
          a: 'B1-B2: Maksymalna liczba Leaf równa się liczbie portów pojedynczego przełącznika Spine. Szczegóły Senior: Ponieważ każdy Leaf musi łączyć się z każdym Spine dla równej 2-skokowej osiągalności, 32-portowy Spine ogranicza fabrykę do 32 pojedynczych Leaf (lub 16 z podwójnymi łączami). Powyżej tego radixu trzeba użyć 64/128-portowych Spine lub 5-stopniowej architektury Super-Spine. Pytanie uzupełniające: Co się stanie, jeśli połączysz dwa Leaf bezpośrednio, aby obejść limit radix? Złamiesz symetrię Clos i narazisz Leaf na przeciążenia tranzytowe.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak policzyć współczynnik oversubscription przełącznika Nexus 93180YC-FX3 z 40 aktywnymi portami serwerów 25G i 4 uplinkami 100G do Spine?',
          a: 'B1-B2: Podziel 1000 Gbps pasma serwerowego przez 400 Gbps uplinków, uzyskując 2.5:1 oversubscription. Szczegóły Senior: Ruch serwerowy to `40 x 25 Gbps = 1000 Gbps`, a łącza do Spine dają `4 x 100 Gbps = 400 Gbps`, czyli `2.5:1` w pracy ciągłej oraz `3.33:1` (`1000 / 300`) przy awarii lub aktualizacji jednego Spine (N-1). Pytanie uzupełniające: Dlaczego projektuje się pod N-1 Spine? Ponieważ planowa aktualizacja ISSU wyłącza jeden Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego underlay Clos zabrania bezpośredniego łączenia Spine ze Spine lub Leaf z Leaf (poza peer-linkiem vPC)?',
          a: 'B1-B2: Połączenia krzyżowe psują równą liczbę 2 skoków i potrafią zmienić przełączniki Leaf w niezamierzone routery tranzytowe. Szczegóły Senior: Przy routingu równokosztowym bezpośrednie łącza tworzą zmienną liczbę skoków (`1`, `2` lub `3`), wywołując niestabilność ECMP i przelewanie ruchu tranzytowego na płytsze bufory Leaf podczas awarii. Pytanie uzupełniające: Dlaczego peer-link vPC jest wyjątkiem? Przenosi wyłącznie zsynchronizowany ruch L2/orphan wewnątrz pary Leaf.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół AI/HPC żąda bezblokującej fabryki 1:1 dla 64 przełączników Nexus Leaf z uplinkami 400G. Omów kompromis doboru Spine.',
          a: 'B1-B2: Każdy Spine potrzebuje minimum 64 portów 400G, inaczej musisz podzielić fabrykę na pody z warstwą Super-Spine. Szczegóły Senior: Jeśli każdy 64-portowy Leaf wystawia `12.8 Tbps` dla serwerów (`32 x 400G`), tryb 1:1 wymaga `32 x 400G` uplinków przez 32 Spine po 64 porty każdy. Mając tylko 32-portowe Spine, budujesz dwa 32-Leaf pody spięte 5-stopniową warstwą Super-Spine, akceptując większe opóźnienie (`4 skoki`) między podami. Pytanie uzupełniające: Jaki protokół najczyściej skaluje 5-stopniowy Super-Spine? Wielo-AS eBGP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wymiarowanie 24-szafowej fabryki Folded Clos i weryfikacja matematyki Non-Blocking',
        objectives: [
          'Obliczyć radix portów Spine i oversubscription Leaf dla wdrożenia 24 szaf',
          'Zweryfikować MTU 9216 oraz timery point-to-point OSPF na uplinkach Nexus Leaf'
        ],
        steps: [
          'Mając 24 szafy z podwójnymi Leaf 48x25G (48 Leaf) i 4 Spine, policz minimalną liczbę portów na jeden Spine oraz wynikowe oversubscription dla łącz 100G vs 400G.',
          'Przygotuj szablon interfejsu P2P `no switchport` z adresacją `/31` (RFC 3021), `mtu 9216` i `ip ospf network point-to-point`.',
          'Policz pozostałe pasmo bisekcyjne podczas drenowania 1 z 4 Spine na aktualizację NX-OS 10.4(x).'
        ]
      }
    }
  );

  // =========================================================================
  // 3. evpn5d2b-arch-ecmp-path-diversity
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-ecmp-path-diversity',
    {
      title: 'ECMP 5-Tuple хешування, розмаїття шляхів, ризик поляризації та детерміноване пересилання',
      designBrief:
        'Спроєктуйте ентропію зовнішнього UDP-порту VXLAN, унікальні сіди хешування Cloud Scale ASIC та стійке ECMP-пересилання, щоб потоки-слони не викликали поляризації лінків.',
      overview:
        'Маршрутизація **ECMP (Equal-Cost Multi-Path)** розкриває всі паралельні аплінки Spine у фабриці Clos, але слабка ентропія хешу швидко перевантажує один лінк при вільному сусідньому. Оскільки **VXLAN** загортає кадр орендаря в зовнішній IP/UDP-заголовок між двома незмінними адресами **VTEP**, звичайне хешування за зовнішніми IP спрямувало б усі потоки між Leaf-1 і Leaf-2 на єдиний Spine. Стандарт RFC 7348 вирішує це обчисленням хешу внутрішнього 5-tuple у зовнішній **UDP source port**, повертаючи повне розмаїття шляхів зі збереженням порядку пакетів.',
      keyConcepts: [
        {
          term: 'Ентропія зовнішнього UDP Source Port (RFC 7348)',
          detail: 'Увесь VXLAN-трафік має порт призначення UDP `4789` і сталі зовнішні IP VTEP. Вхідний VTEP хешує **внутрішній Ethernet/IP/L4 5-tuple** та записує результат у **зовнішній UDP source port** (`49152–65535`), дозволяючи Spine балансувати потоки без глибокого розбору кадру.'
        },
        {
          term: 'Поляризація хешу між рівнями фабрики',
          detail: 'Якщо Leaf і Spine застосовують тотожний алгоритм хешування з однаковим поліноміальним сідом до тих самих полів, потоки, що зійшлися на Uplink-1 на рівні 1, знову зіштовхнуться на одному даунлінку на рівні 2. Cloud Scale ASIC зміщують **зсуви/ротацію хешу** (`universal-id`) на рівень, усуваючи поляризацію.'
        },
        {
          term: 'Потоки-слони (Elephant) проти потоків-мишей (Mice)',
          detail: 'ECMP балансує **попотоково** (ніколи по-пакетно, щоб уникнути перемішування TCP). Тому єдиний потік бекапу або iSCSI на 25G/40G не перевищить смугу одного аплінка Spine і здатен наситити одного учасника, поки 1000 дрібних потоків розподіляться рівно.'
        },
        {
          term: 'Стійке хешування (Resilient Hashing)',
          detail: 'Звичайне `hash % N` перерозподіляє **всі** активні потоки при флапі одного лінка Spine. **Resilient Hashing** відображає потоки на віртуальне кільце бакетів, тож при падінні 1 із 4 лінків зміщуються лише ~25% потоків на втраченому лінку, а інші 75% не зачіпаються.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відображення внутрішнього 5-Tuple у зовнішній UDP Source Port',
          detail:
            'ASCII-потік ентропії VXLAN ECMP:\n```\nInner Flow A (10.20.1.5:51200 -> 10.20.2.8:443)  ==> Outer UDP Src Port 54112 ==> Spine-1\nInner Flow B (10.20.1.5:51201 -> 10.20.2.8:443)  ==> Outer UDP Src Port 61904 ==> Spine-3\n  [Outer Src IP: 10.10.255.1]  [Outer Dst IP: 10.10.255.2]  [Outer UDP Dst: 4789]\n  (Spines hash on Outer Src/Dst IP + Outer UDP Src/Dst Port -> Full ECMP diversity!)\n```'
        },
        {
          title: 'Гарантія порядку в потоці проти розпилення пакетів',
          detail:
            'Детерміноване 5-tuple хешування тримає кожен пакет TCP/QUIC-сесії на одному шляху через Spine, виключаючи позачергові ACK. Адаптивне/динамічне балансування (DLB) доступне на новіших платформах для AI/RoCE, але стандартні корпоративні TCP-фабрики спираються на статичний 5-tuple + Resilient ECMP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте глобально `ip load-sharing address source-destination` (лише 3-tuple L3) на Spine-комутаторі з VXLAN! Виключення L4 UDP-порту з хешу Spine ігнорує ентропійний порт VXLAN і заганяє 100% трафіку між двома VTEP на один єдиний лінк Spine-Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною `port-channel load-balance` чи `ip load-sharing` зафіксуйте `checkpoint pre-ecmp-hash` і базові лічильники `show interface counters`. Якщо поляризація зросла на одному з аплінків, миттєво поверніть налаштування через `rollback running-config checkpoint pre-ecmp-hash`.'
        }
      ],
      cliTitles: [
        'Аудит ліміту ECMP шляхів, режиму хешування та Resilient Hashing у NX-OS (Simulated evidence)',
        'Налаштування 5-tuple ECMP із L4-портами, ротацією хешу та Resilient ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` підтверджує `source-destination port` з унікальним `universal-id`, `show routing ipv4 ecmp-resilient` активний, а `show interface Eth1/49-52 counters` демонструє баланс завантаження Tx/Rx у межах +/-10% на всіх Spine.',
      troubleshooting: [
        {
          symptom: 'Увесь VXLAN-трафік між Leaf-1 і Leaf-2 йде лише через Spine-1, тоді як Spine-2/3/4 не передають інкапсульовані байти',
          causes: [
            'На Spine або транзитному вузлі хешування ECMP обмежене лише IP (`source-destination` без L4 UDP-порту).',
            'Вхідний VTEP має `maximum-paths 1` в OSPF/BGP андерлеї, що не встановлює кілька next-hop Spine.'
          ],
          resolution: [
            'Перевірте `show ip route <remote-vtep-ip>` на Leaf-1 і переконайтеся, що у FIB є всі 4 next-hop Spine.',
            'Задайте `ip load-sharing address source-destination port` на всіх Spine та `maximum-paths 16` у процесі маршрутизації андерлею.'
          ]
        },
        {
          symptom: 'Один 100G-аплінк Spine досягає 95% і скидає хвіст черги, поки сусідні лінки завантажені на 20%',
          causes: [
            'Потік-слон (одиночний TCP-потік реплікації або бекапу) перевищує смугу одного потоку.',
            'Поляризація хешу між рівнями Leaf і Spine через однакові сіди хешування.'
          ],
          resolution: [
            'Перевірте швидкості `show interface Eth1/49-52` та визначте великі TCP-потоки через NetFlow/телеметрію.',
            'Призначте різні `universal-id` / `rotate` на рівнях для усунення поляризації та увімкніть багатопотоковий TCP/SMB/iSCSI на хостах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому VXLAN-трафік не балансується між кількома Spine, якщо Spine хешують виключно за зовнішніми IP-адресами?',
          a: 'B1-B2: Кожен VXLAN-пакет між двома Leaf має однакові зовнішні IP VTEP, тож хешування лише за IP спрямує все на один Spine. Деталі Senior: Між Leaf-1 (`10.10.255.1`) і Leaf-2 (`10.10.255.2`) зовнішні IP і порт призначення UDP (`4789`) незмінні для тисяч ВМ. Змінюється лише зовнішній **UDP source port**, виведений із внутрішнього 5-tuple. Уточнення: Яка команда NX-OS на Spine вмикає облік цієї ентропії? `ip load-sharing address source-destination port`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як виникає поляризація хешу в багаторівневій фабриці Clos і як ASIC Nexus її усувають?',
          a: 'B1-B2: Поляризація стається, коли два рівні комутаторів використовують однакову математику хешу, заганяючи потоки на один піднабір лінків. Деталі Senior: Якщо Leaf обирає Uplink-1 за бітами хешу `[0:1]`, а Spine бере ту саму функцію й ті самі біти, усі потоки з Uplink-1 мають однакові молодші біти й знову зіштовхуються на одному вихідному порту. Зміщення хешу або окремий `universal-id` для рівня руйнує цю кореляцію. Уточнення: Чи повинні всі комутатори одного рівня мати однаковий сід? Leaf можуть ділити один сід, відмінний від Spine, або мати унікальні сіди.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яку проблему вирішує Resilient ECMP Hashing під час флапу лінка Spine у високонавантаженій VXLAN-фабриці?',
          a: 'B1-B2: Resilient hashing залишає незачеплені потоки на їхніх чинних лінках, коли падає один лінк Spine. Деталі Senior: Звичайне `hash % N` при збої одного лінка змінює модуль з `4` на `3`, переміщуючи до 75% усіх активних потоків одночасно та викликаючи короткочасні збої порядку TCP. Resilient hashing фіксує віртуальну таблицю бакетів, перепризначаючи лише ~25% бакетів втраченого шляху. Уточнення: Чи є компроміс у таблицях ASIC? Так, витрачаються додаткові апаратні записи ECMP-груп.',
          difficulty: 'Senior'
        },
        {
          q: 'Кластер сховища NVMe/TCP фіксує мікросплески та втрати на Spine-2, хоча середнє завантаження всіх Spine становить 35%. Поясніть, чому ECMP не врятував.',
          a: 'B1-B2: ECMP балансує по потоках, а не по байтах, тому два великі потоки сховища можуть випадково зійтися на одному аплінку. Деталі Senior: Оскільки 5-tuple хеш детермінований для збереження порядку пакетів, дві 25G сесії NVMe/TCP здатні потрапити на один лінк Spine 40G/100G, переповнюючи спільний буфер під мікросплесками. Вихід — збільшити паралелізм черг/зʼєднань NVMe/TCP (більше 5-tuple), підняти швидкість аплінків Spine або ввімкнути DLB. Уточнення: Чому не перейти на по-пакетний round-robin? По-пакетне розпилення руйнує порядок TCP і викликає лавину ретрансмісій.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ентропії зовнішнього UDP VXLAN та антиполяризаційного хешування',
        objectives: [
          'Побачити, як зовнішній UDP source port розподіляє потоки між 4 Spine',
          'Порівняти поведінку при падінні аплінка Spine з Resilient Hashing і без нього'
        ],
        steps: [
          'Згенеруйте 10 окремих TCP-потоків між двома ВМ на різних Leaf (`10.20.1.10` і `10.20.2.20`) зі змінним вихідним портом.',
          'Перегляньте зовнішні VXLAN-заголовки на транзитному інтерфейсі Spine і зафіксуйте різні зовнішні UDP source порти (`49152–65535`).',
          'Вимкніть один аплінк Spine (`Eth1/49`) і порівняйте вплив на незмінені потоки з `hardware ecmp resilient` та без нього.'
        ]
      }
    },
    {
      title: 'Haszowanie ECMP 5-Tuple, różnorodność ścieżek, ryzyko polaryzacji i deterministyczne przekazywanie',
      designBrief:
        'Zaprojektuj entropię zewnętrznego portu źródłowego UDP w VXLAN, ziarna haszowania układów Cloud Scale ASIC i odporne przekazywanie ECMP, aby przepływy typu elephant nie powodowały polaryzacji łączy.',
      overview:
        'Routing **ECMP (Equal-Cost Multi-Path)** odblokowuje wszystkie równoległe łącza Spine w fabryce Clos, jednak słaba entropia hasza błyskawicznie przeciąża jedno łącze przy bezczynnych sąsiednich. Ponieważ **VXLAN** zamyka oryginalne ramki najemców w zewnętrzny nagłówek IP/UDP między tymi samymi dwoma adresami **VTEP**, naiwne haszowanie po zewnętrznych adresach IP zrzuciłoby cały ruch między Leaf-1 a Leaf-2 na jeden Spine. RFC 7348 rozwiązuje to, wyliczając hasz z *wewnętrznej* piątki (5-tuple) do zewnętrznego **portu źródłowego UDP**, co przywraca pełną różnorodność ścieżek z zachowaniem kolejności pakietów.',
      keyConcepts: [
        {
          term: 'Entropia zewnętrznego portu źródłowego UDP (RFC 7348)',
          detail: 'Cały ruch VXLAN używa docelowego portu UDP `4789` oraz stałych zewnętrznych adresów VTEP. Wejściowy VTEP haszuje **wewnętrzną piątkę Ethernet/IP/L4** i zapisuje wynik w **zewnętrznym porcie źródłowym UDP** (`49152–65535`), umożliwiając przełącznikom Spine rozkładanie obciążenia bez głębokiej inspekcji pakietu.'
        },
        {
          term: 'Polaryzacja hasza między warstwami fabryki',
          detail: 'Gdy przełączniki Leaf i Spine używają tego samego algorytmu haszowania z identycznym ziarnem wielomianu na tych samych polach, przepływy zbiegające się na Uplink-1 w warstwie 1 zderzą się ponownie na tym samym porcie wyjściowym w warstwie 2. Układy Cloud Scale ASIC różnicują **przesunięcia/rotację hasza** (`universal-id`) per warstwa, eliminując polaryzację.'
        },
        {
          term: 'Przepływy Elephant vs Mice',
          detail: 'ECMP równoważy ruch **per przepływ** (nigdy per pakiet, co psułoby kolejność TCP). Pojedynczy strumień backupu lub iSCSI 25G/40G nie przekroczy zatem pasma pojedynczego łącza Spine i może je wysycić, podczas gdy 1000 małych przepływów rozłoży się równomiernie.'
        },
        {
          term: 'Resilient Hashing (Spójne haszowanie)',
          detail: 'Klasyczne `hash % N` przetasowuje **wszystkie** aktywne przepływy po awarii jednego łącza Spine. **Resilient Hashing** mapuje przepływy na wirtualny pierścień kubełków, więc przy utracie 1 z 4 łączy przenosi się jedynie ~25% przepływów z uszkodzonego łącza, a pozostałe 75% pozostaje nienaruszone.'
        }
      ],
      architectureDetails: [
        {
          title: 'Mapowanie wewnętrznego 5-Tuple na zewnętrzny port źródłowy UDP',
          detail:
            'Przepływ entropii ASCII VXLAN ECMP:\n```\nInner Flow A (10.20.1.5:51200 -> 10.20.2.8:443)  ==> Outer UDP Src Port 54112 ==> Spine-1\nInner Flow B (10.20.1.5:51201 -> 10.20.2.8:443)  ==> Outer UDP Src Port 61904 ==> Spine-3\n  [Outer Src IP: 10.10.255.1]  [Outer Dst IP: 10.10.255.2]  [Outer UDP Dst: 4789]\n  (Spines hash on Outer Src/Dst IP + Outer UDP Src/Dst Port -> Full ECMP diversity!)\n```'
        },
        {
          title: 'Gwarancja kolejności w przepływie vs rozpraszanie pakietów',
          detail:
            'Deterministyczne haszowanie 5-tuple gwarantuje, że każdy pakiet danej sesji TCP/QUIC idzie dokładnie tą samą ścieżką przez Spine, zapobiegając duplikatom ACK. Adaptacyjne równoważenie (DLB) pojawia się na nowszych platformach pod AI/RoCE, lecz standardowe fabryki korporacyjne TCP bazują na statycznym 5-tuple + Resilient ECMP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie ustawiaj globalnie `ip load-sharing address source-destination` (tylko 3-tuple L3) na przełączniku Spine przenoszącym VXLAN! Wycięcie portu UDP L4 z hasza Spine ignoruje entropię portu VXLAN i przypina 100% ruchu między dwoma VTEP do jednego łącza Spine-Leaf.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą globalnych ustawień `port-channel load-balance` lub `ip load-sharing` zapisz `checkpoint pre-ecmp-hash` oraz bazowe statystyki `show interface counters`. Jeśli polaryzacja na którymś uplinku wzrośnie, cofnij zmianę przez `rollback running-config checkpoint pre-ecmp-hash`.'
        }
      ],
      cliTitles: [
        'Audyt limitu ścieżek ECMP, trybu haszowania i Resilient Hashing w NX-OS (Simulated evidence)',
        'Konfiguracja ECMP z portami L4, rotacją hasza oraz Resilient ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` potwierdza `source-destination port` z niestandardowym `universal-id`, `show routing ipv4 ecmp-resilient` raportuje aktywny tryb odporny, a `show interface Eth1/49-52 counters` wykazuje zrównoważone obciążenie Tx/Rx w granicach +/-10% na wszystkich Spine.',
      troubleshooting: [
        {
          symptom: 'Cały ruch VXLAN między Leaf-1 i Leaf-2 przechodzi tylko przez Spine-1, podczas gdy Spine-2/3/4 mają zero bajtów kapsułkowanych',
          causes: [
            'Haszowanie ECMP na Spine lub routerze tranzytowym ograniczono wyłącznie do adresów IP (`source-destination` bez portów L4 UDP).',
            'Wejściowy VTEP ma ustawione `maximum-paths 1` w OSPF/BGP underlay, blokując instalację wielu next-hopów Spine.'
          ],
          resolution: [
            'Sprawdź `show ip route <remote-vtep-ip>` na Leaf-1 i upewnij się, że w FIB widnieją wszystkie 4 next-hopy Spine.',
            'Skonfiguruj `ip load-sharing address source-destination port` na wszystkich Spine oraz `maximum-paths 16` w procesie routingu underlay.'
          ]
        },
        {
          symptom: 'Pojedynczy uplink 100G Spine dobija do 95% i gubi pakiety przy obciążeniu 20% na sąsiednich łączach',
          causes: [
            'Przepływ elephant (pojedyncza sesja replikacji TCP lub backup) przekracza przepustowość pojedynczego strumienia.',
            'Polaryzacja hasza między warstwami Leaf i Spine wskutek identycznych ustawień ziarna/wielomianu.'
          ],
          resolution: [
            'Sprawdź bieżące przepływności w `show interface Eth1/49-52` i zidentyfikuj duże strumienie TCP przez NetFlow/telemetrię.',
            'Ustaw unikalne wartości `universal-id` / `rotate` na warstwę dla polaryzacji oraz wielostrumieniowe sesje TCP/SMB/iSCSI na hostach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ruch VXLAN nie równoważy się na wielu przełącznikach Spine, jeśli przełączniki Spine haszują tylko po zewnętrznych adresach IP?',
          a: 'B1-B2: Każdy pakiet VXLAN między dwoma Leaf ma identyczne zewnętrzne adresy VTEP, więc haszowanie po samym IP kieruje wszystko na jeden Spine. Szczegóły Senior: Między Leaf-1 (`10.10.255.1`) i Leaf-2 (`10.10.255.2`) zewnętrzne adresy IP i docelowy port UDP (`4789`) są stałe dla tysięcy maszyn wirtualnych. Zmienia się wyłącznie zewnętrzny **port źródłowy UDP** wyliczony z wewnętrznej piątki. Pytanie uzupełniające: Jakie polecenie NX-OS na Spine włącza uwzględnianie tej entropii? `ip load-sharing address source-destination port`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak powstaje polaryzacja hasza w wielowarstwowej fabryce Clos i jak układy ASIC Nexus ją eliminują?',
          a: 'B1-B2: Polaryzacja zachodzi, gdy dwie warstwy przełączników używają tej samej matematyki hasza, zrzucając przepływy na ten sam podzbiór łączy. Szczegóły Senior: Jeśli Leaf wybiera Uplink-1 po bitach hasza `[0:1]`, a Spine stosuje ten sam algorytm i te same bity, wszystkie przepływy z Uplink-1 mają wspólne młodsze bity i zderzają się na tym samym porcie wyjściowym. Rotacja przesunięć lub osobne `universal-id` per warstwa rozbija korelację. Pytanie uzupełniające: Czy wszystkie przełączniki tej samej warstwy powinny dzielić jedno ziarno? Leaf mogą dzielić jedno ziarno odmienne od Spine albo mieć unikalne ziarna.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaki problem rozwiązuje Resilient ECMP Hashing podczas drgnięcia łącza Spine w mocno obciążonej fabryce VXLAN?',
          a: 'B1-B2: Resilient hashing utrzymuje nienaruszone przepływy na dotychczasowych łączach, gdy jedno łącze Spine ulega awarii. Szczegóły Senior: Standardowe `hash % N` przy awarii jednego łącza zmienia dzielnik z `4` na `3`, przetasowując do 75% aktywnych przepływów naraz i wywołując mikrozakłócenia kolejności TCP. Resilient hashing utrzymuje stałą tablicę wirtualnych kubełków, więc przemieszcza się tylko ~25% kubełków uszkodzonego łącza. Pytanie uzupełniające: Czy istnieje koszt sprzętowy? Tak, zużywa dodatkowe wpisy grup ECMP w ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Klaster pamięci NVMe/TCP doświadcza mikroszoków i strat na Spine-2, mimo że średnie użycie wszystkich Spine wynosi 35%. Wyjaśnij, dlaczego ECMP nie zapobiegło problemowi.',
          a: 'B1-B2: ECMP równoważy po przepływach, a nie po bajtach, więc dwa duże strumienie storage mogą zderzyć się na jednym łączu. Szczegóły Senior: Ponieważ hasz 5-tuple jest deterministyczny dla zachowania kolejności pakietów, dwie sesje NVMe/TCP po 25G mogą wylosować to samo łącze Spine 40G/100G, przepełniając bufor współdzielony podczas mikropików. Pomaga większa równoległość kolejek/połączeń NVMe/TCP (więcej piątek), wyższa prędkość uplinków lub DLB. Pytanie uzupełniające: Dlaczego nie przełączyć na round-robin per pakiet? Rozpraszanie pakietów wywołuje lawinowe retransmisje TCP przez zmianę kolejności.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja entropii zewnętrznego portu UDP VXLAN i haszowania antypolaryzacyjnego',
        objectives: [
          'Zaobserwować rozkład przepływów na 4 Spine przez zewnętrzny port źródłowy UDP',
          'Przetestować zachowanie Resilient Hashing podczas symulowanej awarii uplinku Spine'
        ],
        steps: [
          'Wygeneruj 10 osobnych strumieni TCP między dwiema maszynami VM na różnych Leaf (`10.20.1.10` i `10.20.2.20`) z rosnącymi portami źródłowymi.',
          'Przechwyć lub obejrzyj zewnętrzne nagłówki VXLAN na porcie tranzytowym Spine i zapisz różne zewnętrzne porty źródłowe UDP (`49152–65535`).',
          'Wyłącz jeden uplink Spine (`Eth1/49`) i porównaj zakłócenia przepływów z włączonym oraz wyłączonym `hardware ecmp resilient`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. evpn5d2b-arch-underlay-vs-overlay
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-underlay-vs-overlay',
    {
      title: 'Суворе розмежування IP-транспорту Underlay та віртуальних мереж Overlay',
      designBrief:
        'Ізолюйте фізичний IP-транспорт Clos (Underlay) від віртуальних MAC/IP мереж орендарів (Overlay), спроєктуйте доступність loopback VTEP і забезпечте межі незалежності відмов.',
      overview:
        'Ключовий архітектурний прорив сучасних фабрик VXLAN EVPN — **суворе розмежування Underlay і Overlay**. **Underlay** є простим, надстійким L3 IP-транспортом, чиє єдине завдання — анонсувати loopback `/32` комутаторів Leaf і Spine через лінки точка-точка без жодних підмереж орендарів чи MAC хостів. **Overlay** працює поверх цих loopback через тунелі VXLAN, переносячи всі VRF орендарів, VLAN, Anycast Gateway і тисячі маршрутів `/32` у MP-BGP EVPN без навантаження таблиць Spine.',
      keyConcepts: [
        {
          term: 'Відповідальність Underlay: лише IP-досяжність Loopback',
          detail: 'Протокол маршрутизації андерлею (OSPF, IS-IS або eBGP IPv4 Unicast) працює суворо у VRF `default`. Він анонсує тільки P2P-транзит або loopback `/32` (`Loopback0`/`Loopback1` VTEP), щоб кожен Leaf досягав будь-якого іншого Leaf через ECMP.'
        },
        {
          term: 'Відповідальність Overlay: абстракція орендарів і мобільність хостів',
          detail: 'Підмережі орендарів, шлюзи за замовчуванням, VRF і MAC-адреси живуть виключно в **Overlay** (на Leaf VTEP). Комутатори Spine виступають легкими **BGP EVPN Route Reflector** і ніколи не містять клієнтських SVI, VRF чи інкапсуляції VXLAN.'
        },
        {
          term: 'Безстановість (Statelessness) Spine у площині даних',
          detail: 'Оскільки Spine пересилають лише зовнішні IP-пакети від `Src VTEP` до `Dst VTEP`, ASIC на Spine не розбирає внутрішні кадри орендарів і не вивчає жодного MAC хоста. Кількість маршрутів орендарів може сягати 500 000+ без розширення MAC/ARP таблиць Spine.'
        },
        {
          term: 'Незалежність доменів відмови control plane',
          detail: 'Навіть якщо орендар спричинить ARP-шторм, конфлікт дубльованих IP чи помилку витоку маршрутів VRF, сесії андерлею OSPF/IS-IS/BGP між Leaf і Spine залишаються повністю захищеними.'
        }
      ],
      architectureDetails: [
        {
          title: 'Стек протоколів і станів Underlay проти Overlay',
          detail:
            'ASCII-поділ рівнів:\n```\nOVERLAY  : [Tenant VRF-A / L2VNI 10010] <=== MP-BGP EVPN (iBGP/eBGP) ===> [Tenant VRF-A]\n             (MACs, /32 Host IPs, Anycast GW — exists ONLY on Leaf VTEPs!)\n=========================================================================================\nUNDERLAY : [Leaf-1 Lo0: 10.10.255.1] ---> [Spine IP Routing] ---> [Leaf-2 Lo0: 10.10.255.2]\n             (P2P /31 Links, OSPF/IS-IS/eBGP, MTU 9216, Multicast/BUM Transport)\n```'
        },
        {
          title: 'Дизайн подвійного Loopback: Router-ID проти джерела NVE VTEP',
          detail:
            'Найкраща практика відділяє `Loopback0` (Router-ID для BGP/OSPF та MP-BGP EVPN peering) від `Loopback1` (адреса джерела тунелю `nve1` VTEP). У парах **vPC VTEP** обидва Leaf поділяють ідентичний вторинний Anycast VTEP IP на `Loopback1`, зберігаючи унікальні `Loopback0`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не перерозподіляйте маршрути оверлею орендарів в IGP андерлею (`redistribute bgp` в OSPF/IS-IS) і не використовуйте інтерфейс клієнтського VRF для сесії BGP EVPN. Змішування таблиць андерлею й оверлею руйнує безстановість Spine та породжує рекурсивні петлі тунелю.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Повністю перевірте андерлей (`ping <all-VTEP-Lo1> df-bit packet-size 9000` і збіжність ECMP) *до* налаштування `interface nve1` або `l2vpn evpn`. Якщо зміна оверлею дестабілізує Leaf, вимкніть `interface nve1`, лишивши маршрутизацію андерлею недоторканою.'
        },
            'Відкат (rollback): видаліть тимчасові оверлейні пірінги або прив’язки NVE у зворотному порядку та перевірте чистий ECMP андерлею IGP перед поверненням маршрутів.'
          ],
      cliTitles: [
        'Розділення подвійного Loopback в андерлеї на NX-OS Leaf (Simulated evidence)',
        'Перевірка ізоляції андерлею та відсутності рекурсивних петель (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf default` на Leaf і Spine показує виключно `/31` транзитні лінки та `/32` адреси `Loopback0`/`Loopback1`, `ping ... df-bit packet-size 9000` проходить без фрагментації, а Spine мають нуль клієнтських VRF.',
      comparisonTable: {
        title: 'Межі IP-транспорту Underlay та віртуальної мережі Overlay',
        headers: ['Параметр', 'Underlay (Фізичний IP-транспорт)', 'Overlay (Віртуальна фабрика VXLAN/EVPN)'],
        rows: [
          ['Контекст VRF', 'Лише глобальний `default` VRF', 'VRF орендарів (`VRF-PROD`, `VRF-DEV`) + L2VNI'],
          ['Використані протоколи', 'OSPF, IS-IS або eBGP IPv4 Unicast (+ PIM для mcast)', 'MP-BGP `l2vpn evpn` + VXLAN UDP/4789'],
          ['Префікси в таблиці', 'P2P `/31` лінки + `/32` Loopback0/Loopback1', 'EVPN Type-2 (MAC/IP), Type-3 (IMET), Type-5 (IP Prefix)'],
          ['Участь Spine', 'L3 пересилання зовнішніх IP + Route Reflector', 'У data plane не знає про MAC/VRF орендарів'],
          ['Цільова збіжність', 'Субсекундна на лінках через BFD + ECMP', 'Безшовна міграція VM/IP через EVPN MAC Mobility']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VXLAN-тунель постійно флапає (`NVE peer down/up` кожні кілька секунд) після анонсування супермережі',
          causes: [
            'Віддалений `/32` loopback VTEP випадково вивчено через оверлейний маршрут EVPN Type-5 або сумарний маршрут замість андерлею.',
            'Рекурсивна петля маршрутизації: інкапсуляція до VTEP IP намагається розвʼязати VTEP IP назад через `nve1`.'
          ],
          resolution: [
            'Виконайте `show ip route <remote-vtep-ip>` у VRF `default` і переконайтеся, що next-hop веде на фізичні P2P-інтерфейси Spine, а не на VXLAN/IRB.',
            'Налаштуйте route-map, що забороняє анонсувати діапазон loopback андерлею `10.10.254.0/23` у клієнтські таблиці EVPN Type-5.'
          ]
        },
        {
          symptom: 'На Spine закінчується TCAM або LPM-памʼять після підключення 20 корпоративних орендарів',
          causes: [
            'Інженер помилково налаштував клієнтські SVI та `vrf context` прямо на комутаторах Spine замість Border Leaf.',
            'Клієнтські маршрути протекли в OSPF/BGP андерлею.'
          ],
          resolution: [
            'Перевірте `show vrf` та `show ip route summary` на Spine; видаліть усі VRF орендарів зі Spine і перенесіть зовнішній піринг на Border Leaf.',
            'Запровадьте prefix-list фільтрацію на сесіях андерлею Spine-Leaf, дозволяючи лише loopback та P2P підмережі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо у фабриках Nexus VXLAN EVPN на Leaf виділяють окремі інтерфейси Loopback0 та Loopback1?',
          a: 'B1-B2: Loopback0 ідентифікує комутатор для BGP-пірингу, а Loopback1 слугує адресою тунелю VXLAN VTEP. Деталі Senior: Розділення BGP Router-ID (`Loopback0`) і джерела NVE (`Loopback1`) обовʼязкове для **vPC Anycast VTEP**: обидва vPC Leaf зберігають унікальні `Loopback0` для незалежних сесій BGP EVPN та поділяють спільну вторинну `/32` IP на `Loopback1`. Уточнення: Що зламається, якщо анонсувати `Loopback1` лише сумарним маршрутом? Віддалені VTEP втратять точне `/32` розвʼязання при розділенні Anycast-пари.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що означає «безстановість Spine» (Spine statelessness) в архітектурі Underlay/Overlay та як вона покращує масштабування?',
          a: 'B1-B2: Комутатори Spine маршрутизують лише зовнішні IP-пакети між VTEP і ніколи не вивчають MAC чи VRF орендарів. Деталі Senior: Spine працюють суворо із зовнішніми заголовками IPv4 (`Loopback1` -> `Loopback1`) та обслуговують Route Reflector MP-BGP EVPN без запису клієнтських маршрутів у таблиці FIB/MAC. Памʼять ASIC на Spine масштабується від числа комутаторів, а не кількості ВМ. Уточнення: Де підключаються зовнішні міжмережеві екрани або WAN, якщо Spine безстанові? На виділених вузлах **Border Leaf**.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть, що відбувається, якщо комутатор Leaf вивчає IP віддаленого VTEP Loopback1 через оверлей замість андерлею.',
          a: 'B1-B2: Комутатор потрапляє в рекурсивну петлю маршрутизації й негайно розриває тунель VXLAN. Деталі Senior: Щоб надіслати VXLAN-пакет до `10.10.255.12`, Leaf шукає маршрут на `10.10.255.12`; якщо next-hop вказує назад у VRF оверлею чи `nve1`, інкапсуляція зациклюється, і NX-OS вимикає суміжність NVE. Уточнення: Як назавжди запобігти цьому? Відфільтруйте префікси loopback андерлею від потрапляння в клієнтський BGP/EVPN Type-5.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте OSPF, IS-IS та eBGP як протоколи маршрутизації андерлею для фабрики Nexus 9000 VXLAN на 64 Leaf.',
          a: 'B1-B2: OSPF та IS-IS — прості IGP для loopback, а eBGP дозволяє використовувати один протокол для андерлею й оверлею. Деталі Senior: OSPF знайомий і швидкий із `point-to-point` + BFD; IS-IS не залежить від IP-адресації та масштабує великі зони; багаторівневий **eBGP** усуває подвійний стек протоколів і локалізує збої в межах AS стійки, але вимагає обережності з `next-hop-unchanged` та `retain route-target all` на Spine для EVPN. Уточнення: Які протоколи підтримує Cisco NDFC нативно? OSPF, IS-IS і eBGP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Введення андерлею в експлуатацію та перевірка ізоляції Loopback',
        objectives: [
          'Побудувати чистий андерлей із подвійним loopback перед увімкненням NVE',
          'Довести безстановість Spine перевіркою таблиць MAC та VRF на Spine'
        ],
        steps: [
          'Налаштуйте `Loopback0` (`10.10.254.x/32`) та `Loopback1` (`10.10.255.x/32`) на двох Leaf і одному Spine в OSPF area 0.',
          'Перевірте наскрізну доступність VTEP командою `ping 10.10.255.12 source 10.10.255.11 df-bit packet-size 9000`.',
          'Переконайтеся на Spine, що `show mac address-table` не містить MAC клієнтських ВМ, а `show vrf` показує лише `default` та `management`.'
        ]
      }
    },
    {
      title: 'Ścisła separacja transportu IP Underlay vs sieci wirtualnych Overlay',
      designBrief:
        'Odizoluj fizyczny transport IP Clos (Underlay) od wirtualnych sieci MAC/IP najemców (Overlay), zaprojektuj osiągalność loopbacków VTEP i wymuś ścisłe granice niezależności awarii.',
      overview:
        'Fundamentalnym przełomem nowoczesnych fabryk VXLAN EVPN jest **ścisła separacja warstw Underlay i Overlay**. **Underlay** to prosty, maksymalnie niezawodny transport IP L3, którego jedynym zadaniem jest rozgłaszanie adresów loopback `/32` przełączników Leaf i Spine po łączach punkt-punkt — bez podsieci najemców ani adresów MAC hostów. **Overlay** działa nad tymi loopbackami w tunelach VXLAN, przenosząc wszystkie VRF-y najemców, VLAN-y, bramy Anycast oraz tysiące tras hostów `/32` w MP-BGP EVPN bez obciążania tablic przełączników Spine.',
      keyConcepts: [
        {
          term: 'Odpowiedzialność Underlay: wyłącznie osiągalność IP Loopback',
          detail: 'Protokół routingu underlay (OSPF, IS-IS lub eBGP IPv4 Unicast) działa wyłącznie w VRF `default`. Rozgłasza jedynie łącza P2P lub adresy `/32` `Loopback0`/`Loopback1` VTEP, aby każdy Leaf osiągał każdego innego Leaf przez ECMP.'
        },
        {
          term: 'Odpowiedzialność Overlay: abstrakcja najemców i mobilność hostów',
          detail: 'Podsieci najemców, bramy domyślne, VRF-y oraz adresy MAC żyją wyłącznie w **Overlay** (na Leaf VTEP). Przełączniki Spine pełnią rolę lekkich **BGP EVPN Route Reflector** i nigdy nie utrzymują SVI najemców, VRF-ów najemców ani kapsułkowania VXLAN.'
        },
        {
          term: 'Bezstanowość (Statelessness) Spine w płaszczyźnie danych',
          detail: 'Ponieważ przełączniki Spine przekazują wyłącznie zewnętrzne pakiety IP od `Src VTEP` do `Dst VTEP`, układ ASIC na Spine nie analizuje wewnętrznych ramek najemców i nie uczy się żadnego adresu MAC hosta. Skala najemców może rosnąć do 500 000+ tras bez powiększania tablic MAC/ARP na Spine.'
        },
        {
          term: 'Niezależność domen awarii w płaszczyźnie sterowania',
          detail: 'Jeśli najemca wywoła burzę ARP, zduplikowane IP albo wyciek tras VRF, sesje underlay OSPF/IS-IS/BGP między Leaf i Spine pozostają całkowicie odizolowane i nienaruszone.'
        }
      ],
      architectureDetails: [
        {
          title: 'Stos protokołów i stanów Underlay vs Overlay',
          detail:
            'Separacja warstw ASCII:\n```\nOVERLAY  : [Tenant VRF-A / L2VNI 10010] <=== MP-BGP EVPN (iBGP/eBGP) ===> [Tenant VRF-A]\n             (MACs, /32 Host IPs, Anycast GW — exists ONLY on Leaf VTEPs!)\n=========================================================================================\nUNDERLAY : [Leaf-1 Lo0: 10.10.255.1] ---> [Spine IP Routing] ---> [Leaf-2 Lo0: 10.10.255.2]\n             (P2P /31 Links, OSPF/IS-IS/eBGP, MTU 9216, Multicast/BUM Transport)\n```'
        },
        {
          title: 'Projekt podwójnego Loopback: Router-ID vs źródło NVE VTEP',
          detail:
            'Najlepsza praktyka oddziela `Loopback0` (Router-ID BGP/OSPF i źródło sesji MP-BGP EVPN) od `Loopback1` (adres źródłowy `nve1` VTEP). W parach **vPC VTEP** oba Leaf współdzielą identyczny wtórny adres Anycast VTEP IP na `Loopback1`, zachowując unikalne `Loopback0`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie redystrybuuj tras overlay najemców do IGP underlay (`redistribute bgp` do OSPF/IS-IS) i nie używaj interfejsu VRF najemcy jako źródła sesji BGP EVPN. Pomieszanie tablic underlay i overlay niszczy bezstanowość Spine i wywołuje rekurencyjne pętle tunelu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zweryfikuj underlay w pełni (`ping <all-VTEP-Lo1> df-bit packet-size 9000` oraz pełną zbieżność ECMP) *przed* konfiguracją `interface nve1` lub `l2vpn evpn`. Gdy zmiana overlay destabilizuje Leaf, wyłącz czysto `interface nve1`, pozostawiając routing underlay nietkniętym.'
        },
            'Wycofanie (rollback): usuń tymczasowe sesje nakładki lub powiązania NVE w odwrotnej kolejności i potwierdź czyste ECMP w warstwie podkładowej IGP.'
          ],
      cliTitles: [
        'Separacja podwójnego Loopback w underlay na przełączniku NX-OS Leaf (Simulated evidence)',
        'Weryfikacja izolacji underlay i braku pętli rekurencyjnych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf default` na Leaf i Spine wyświetla wyłącznie łącza `/31` oraz adresy `/32` `Loopback0`/`Loopback1`, `ping ... df-bit packet-size 9000` przechodzi bez fragmentacji, a Spine nie mają żadnych VRF-ów najemców.',
      comparisonTable: {
        title: 'Granice transportu IP Underlay vs sieci wirtualnej Overlay',
        headers: ['Atrybut', 'Underlay (Fizyczny transport IP)', 'Overlay (Wirtualna fabryka VXLAN/EVPN)'],
        rows: [
          ['Kontekst VRF', 'Wyłącznie globalny `default` VRF', 'VRF najemców (`VRF-PROD`, `VRF-DEV`) + L2VNI'],
          ['Używane protokoły', 'OSPF, IS-IS lub eBGP IPv4 Unicast (+ PIM dla mcast)', 'MP-BGP `l2vpn evpn` + VXLAN UDP/4789'],
          ['Przenoszone prefiksy', 'Łącza P2P `/31` + `/32` Loopback0/Loopback1', 'EVPN Type-2 (MAC/IP), Type-3 (IMET), Type-5 (IP Prefix)'],
          ['Udział Spine', 'Przekazywanie zewnętrznych pakietów IP L3 + RR', 'W data plane nieświadomy MAC-ów ani VRF najemców'],
          ['Docelowa konwergencja', 'Subsekundowa awaria łącza przez BFD + ECMP', 'Płynna migracja VM/IP przez EVPN MAC Mobility']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Tunel VXLAN ciągle flappuje (`NVE peer down/up` co kilka sekund) po rozgłoszeniu supernetu',
          causes: [
            'Zdalny adres `/32` loopback VTEP został przypadkowo nauczony przez trasę overlay EVPN Type-5 lub agregat zamiast underlay.',
            'Rekurencyjna pętla routingu: kapsułkowanie do adresu VTEP próbuje rozwiązać ten adres z powrotem w `nve1`.'
          ],
          resolution: [
            'Uruchom `show ip route <remote-vtep-ip>` w VRF `default` i potwierdź, że next-hop wskazuje bezpośrednio na fizyczne interfejsy P2P Spine, a nigdy na VXLAN/IRB.',
            'Dodaj route-mapy blokujące rozgłaszanie przestrzeni loopbacków underlay `10.10.254.0/23` do tabel EVPN Type-5 najemców.'
          ]
        },
        {
          symptom: 'Przełącznik Spine wyczerpuje pamięć TCAM lub LPM po wdrożeniu 20 najemców korporacyjnych',
          causes: [
            'Inżynier błędnie skonfigurował SVI najemców i `vrf context` bezpośrednio na przełącznikach Spine zamiast na Border Leaf.',
            'Trasy najemców wyciekły do tabeli OSPF/BGP underlay.'
          ],
          resolution: [
            'Sprawdź `show vrf` i `show ip route summary` na Spine; usuń wszystkie VRF najemców ze Spine i przenieś zewnętrzny peering na dedykowane Border Leaf.',
            'Wymuś filtrowanie prefix-list na sesjach underlay Spine-Leaf przepuszczające wyłącznie loopbacki underlay i podsieci P2P.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego fabryki Nexus VXLAN EVPN przydzielają osobne interfejsy Loopback0 i Loopback1 na przełącznikach Leaf?',
          a: 'B1-B2: Loopback0 identyfikuje przełącznik dla sesji BGP, a Loopback1 służy jako końcówka tunelu VXLAN VTEP. Szczegóły Senior: Oddzielenie BGP Router-ID (`Loopback0`) od źródła NVE (`Loopback1`) jest obowiązkowe dla **vPC Anycast VTEP**: oba Leaf vPC utrzymują unikalne `Loopback0` dla niezależnych sesji BGP EVPN oraz współdzielą identyczny wtórny adres `/32` na `Loopback1`. Pytanie uzupełniające: Co się zepsuje przy rozgłaszaniu `Loopback1` tylko trasą zbiorczą? Zdalne VTEP utracą dokładne rozwiązywanie `/32` NVE przy rozdzieleniu pary Anycast.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co oznacza „bezstanowość Spine” (Spine statelessness) w architekturze Underlay/Overlay i jak poprawia skalowanie?',
          a: 'B1-B2: Przełączniki Spine trasują wyłącznie zewnętrzne pakiety IP między VTEP i nigdy nie uczą się adresów MAC ani VRF najemców. Szczegóły Senior: Spine operują ściśle na zewnętrznych nagłówkach IPv4 (`Loopback1` do `Loopback1`) oraz utrzymują Route Reflector MP-BGP EVPN bez instalowania tras najemców w sprzętowych tablicach FIB/MAC. Pamięć ASIC na Spine skaluje się z liczbą przełączników, nie maszyn VM. Pytanie uzupełniające: Gdzie podłączać zewnętrzne firewalle lub WAN przy bezstanowych Spine? Na dedykowanych węzłach **Border Leaf**.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij, co dzieje się, gdy przełącznik Leaf nauczy się zdalnego adresu IP Loopback1 VTEP przez overlay zamiast przez underlay.',
          a: 'B1-B2: Przełącznik wpada w rekurencyjną pętlę routingu i natychmiast zrywa tunel VXLAN. Szczegóły Senior: Aby wysłać pakiet VXLAN do `10.10.255.12`, Leaf szuka drogi do `10.10.255.12`; jeśli ten next-hop wskazuje przez VRF overlay lub SVI z powrotem w `nve1`, kapsułkowanie zapętla się bez końca, a NX-OS zrywa sąsiedztwo NVE. Pytanie uzupełniające: Jak trwale temu zapobiec? Odfiltruj prefiksy loopback underlay z redystrybucji najemców i route-map EVPN Type-5.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj OSPF, IS-IS i eBGP jako protokół routingu underlay dla fabryki Nexus 9000 VXLAN na 64 Leaf.',
          a: 'B1-B2: OSPF i IS-IS to proste protokoły IGP dla loopbacków, natomiast eBGP używa jednego ujednoliconego protokołu dla underlay i overlay. Szczegóły Senior: OSPF jest dobrze znany i szybki z `point-to-point` + BFD; IS-IS unika zależności od IP i skaluje duże domeny; dwu- lub wielo-AS **eBGP** eliminuje utrzymanie dwóch osobnych protokołów i izoluje awarie per szafa granicami AS — kosztem bardziej złożonych reguł `next-hop-unchanged` i `retain route-target all` na Spine dla EVPN. Pytanie uzupełniające: Które warianty wspiera natywnie Cisco NDFC? OSPF, IS-IS oraz eBGP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Uruchomienie underlay w pierwszej kolejności i weryfikacja izolacji Loopback',
        objectives: [
          'Zbudować czysty underlay z podwójnym loopbackiem przed włączeniem NVE',
          'Udowodnić bezstanowość Spine przez kontrolę tablic MAC i VRF na Spine'
        ],
        steps: [
          'Skonfiguruj `Loopback0` (`10.10.254.x/32`) oraz `Loopback1` (`10.10.255.x/32`) na dwóch Leaf i jednym Spine w obszarze OSPF 0.',
          'Zweryfikuj pełną osiągalność VTEP-to-VTEP poleceniem `ping 10.10.255.12 source 10.10.255.11 df-bit packet-size 9000`.',
          'Potwierdź na Spine, że `show mac address-table` nie zawiera żadnych MAC-ów VM najemców, a `show vrf` obejmuje wyłącznie `default` i `management`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. evpn5d2b-arch-vxlan-vs-evpn-split
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-vxlan-vs-evpn-split',
    {
      title: 'Площина даних RFC 7348 VXLAN проти площини керування RFC 7432/8365 MP-BGP EVPN',
      designBrief:
        'Розмежуйте межу пакетної інкапсуляції RFC 7348 VXLAN (MAC-in-UDP) від сигналізації MP-BGP EVPN за RFC 7432/8365 та розберіть кожен байт 50-байтного накладного заголовка.',
      overview:
        'Інженери часто змішують **VXLAN** і **EVPN** в один протокол, хоча вони діють у повністю незалежних площинах. **VXLAN (RFC 7348)** — це виключно формат інкапсуляції *площини даних*, що загортає внутрішній кадр Ethernet у UDP-порт `4789` і зовнішній IP-заголовок без жодної площини керування. **MP-BGP EVPN (RFC 7432 та RFC 8365)** — це виключно протокол *площини керування* (Address Family `L2VPN` / `EVPN`, AFI 25 / SAFI 70), який проактивно розповсюджує MAC, IP та multicast-досяжність між VTEP.',
      keyConcepts: [
        {
          term: 'Інкапсуляція VXLAN (RFC 7348) — 50 байтів накладних витрат IPv4',
          detail: 'VXLAN додає спереду: Outer Ethernet (`14B`, або `18B` із тегом 802.1Q) + Outer IPv4 (`20B`, Proto `17` UDP) + Outer UDP (`8B`, Dst Port `4789`) + **Заголовок VXLAN** (`8B`, Flags `0x08` + 24-бітний **VNI**) = **50 байтів** без тегу (**54 байти** з тегом).'
        },
        {
          term: 'Площина керування MP-BGP EVPN (RFC 7432 / RFC 8365)',
          detail: 'Створений спершу для MPLS L2VPN у RFC 7432 та адаптований для IP-оверлеїв (VXLAN, NVGRE) у RFC 8365. EVPN визначає стандартизовані типи маршрутів NLRI — Type-2 (MAC/IP), Type-3 (Inclusive Multicast), Type-5 (IP Prefix) — поверх звичайних сесій MP-BGP.'
        },
        {
          term: 'Гнучкість відвʼязаного транспорту',
          detail: 'Оскільки EVPN сигналізує *намір* (`MAC M1 / IP I1 знаходиться за VTEP V1 у VNI X`) через BGP Extended Communities (`encap:vxlan`), та сама площина керування може сьогодні керувати VXLAN, а завтра SRv6 чи MPLS на DCI без зміни семантики кінцевих вузлів.'
        },
        {
          term: 'Апаратне прискорення на Cloud Scale ASIC',
          detail: 'У NX-OS 10.4(x) директива `nv overlay evpn` звʼязує BGP EVPN RIB/L2RIB із конвеєром VXLAN encap/decap у Cloud Scale ASIC, програмуючи суміжності MAC/IP та віддалені VTEP безпосередньо в апаратні таблиці на швидкості лінії.'
        }
      ],
      architectureDetails: [
        {
          title: 'Побайтова структура кадру RFC 7348 VXLAN',
          detail:
            'ASCII-формат пакета VXLAN (+50B накладних витрат):\n```\n+----------------+------------+---------+--------------+-----------------------+\n| Outer Eth (14B)| Outer IPv4 | Outer   | VXLAN (8B)   | Original Inner Frame  |\n| Dst/Src MAC    | (20B)      | UDP (8B)| Flags: 0x08  | Inner Eth + Payload   |\n| Type: 0x0800   | Proto: 17  | Dst:4789| VNI (24-bit) | (1500B+ -> 1550B tot) |\n+----------------+------------+---------+--------------+-----------------------+\n| <----------------- 50 Bytes Outer Encapsulation -----------------> | (No Inner FCS)\n```'
        },
        {
          title: 'Поділ площин у BGP EVPN AFI/SAFI',
          detail:
            'BGP EVPN (`address-family l2vpn evpn`) використовує AFI `25` і SAFI `70`. Комутатори Nexus Leaf глобально активують `nv overlay evpn` разом із `feature nv overlay` та `feature bgp`, чітко відокремлюючи рефлексію маршрутів (на Spine) від апаратної термінації тунелів (`interface nve1` лише на Leaf).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте `address-family l2vpn evpn` у BGP без глобального `nv overlay evpn` та `send-community extended` на кожному EVPN-сусіді! Відсутність `send-community extended` зрізає Route Target та спільноту інкапсуляції VXLAN (`Encap:8`), через що маршрути EVPN тихо ігноруються й не потрапляють у L2RIB або NVE.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед активацією пірингу `l2vpn evpn` на робочому Leaf перевірте параметри сесії через `show bgp l2vpn evpn summary` у вікні обслуговування та створіть `checkpoint pre-evpn-peering`. При помилкових Route Target або відсутніх спільнотах миттєво очистіть стан через `rollback running-config checkpoint pre-evpn-peering`.'
        }
      ],
      cliTitles: [
        'Активація площини даних VXLAN та площини керування MP-BGP EVPN у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка таблиць площини керування EVPN проти площини даних VXLAN NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` показує стан `Established` із прийнятими префіксами, `show l2route evpn mac all` містить локальні й віддалені привʼязки MAC-to-VTEP, а `show nve peers` підтверджує активних партнерів VXLAN у стані `UP`.',
      comparisonTable: {
        title: 'Поділ за площинами: RFC 7348 VXLAN проти RFC 7432/8365 EVPN',
        headers: ['Вимір', 'VXLAN (RFC 7348)', 'MP-BGP EVPN (RFC 7432 / RFC 8365)'],
        rows: [
          ['Архітектурна площина', 'Площина даних (інкапсуляція та пересилання)', 'Площина керування (сигналізація MAC/IP/VTEP)'],
          ['Формат у мережі', 'Outer Eth + IP + UDP/4789 + 8B VXLAN (24-бітний VNI)', 'TCP/179 BGP AFI=25 SAFI=70 NLRI + Ext Communities'],
          ['Спосіб вивчення MAC', 'Без EVPN: лише multicast flood-and-learn', 'Проактивні анонси BGP Type-2 у control plane'],
          ['Петлі та Split-Horizon', 'VTEP не повертає вхідний VXLAN назад у VXLAN', 'BGP AS-Path / Cluster-ID + EVPN ESI Split-Horizon'],
          ['Вплив на MTU', '+50 байтів IPv4 (+54B при зовнішньому 802.1Q) на кадр', 'Тільки control plane (TCP MSS не залежить від data MTU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Маршрути BGP EVPN є в `show bgp l2vpn evpn`, але ніколи не зʼявляються в `show l2route evpn mac all` або `show mac address-table`',
          causes: [
            'Пропущено `send-community extended` на сесії Leaf або Spine Route Reflector, що обрізає Route Target та спільноту VXLAN.',
            'Невідповідність імпорту Route Target між Leaf-відправником та Leaf-отримувачем у конфігурації VNI.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn <prefix>` на наявність `Extended Community: RT:... ENCAP:8`.',
            'Додайте `send-community extended` під `address-family l2vpn evpn` на всіх Leaf та Spine RR, потім виконайте `clear bgp l2vpn evpn * soft in`.'
          ]
        },
        {
          symptom: 'TCP-трафік усередині VXLAN зависає на великих відповідях HTTP/TLS, хоча ICMP ping 1400 байтів проходить',
          causes: [
            'NIC хоста надсилає 1500-байтні TCP-сегменти з бітом DF; додавання 50 байтів VXLAN дає 1550 байтів, що перевищує лінк 1500 MTU.',
            'ICMP Frag-Needed (PMTUD) блокується міжмережевими екранами або ACL андерлею.'
          ],
          resolution: [
            'Перевірте jumbo-досяжність андерлею: `ping <remote-vtep> df-bit packet-size 1550` та `9000`.',
            'Уніфікуйте `mtu 9216` на всіх фізичних інтерфейсах андерлею на кожному Leaf та Spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які точні накладні витрати в байтах додає RFC 7348 VXLAN поверх IPv4 і які поля заголовка входять до цієї суми?',
          a: 'B1-B2: Стандартний VXLAN поверх IPv4 додає 50 байтів (або 54 байти з тегом 802.1Q на зовнішньому кадрі). Деталі Senior: Сума складається з 14B Outer Ethernet + 20B Outer IPv4 + 8B Outer UDP (порт 4789) + 8B VXLAN (прапорці + 24-бітний VNI) = 50B, оскільки внутрішня контрольна сума FCS відкидається перед інкапсуляцією. Уточнення: Який мінімальний MTU мусить підтримувати андерлей для 1500B кадрів? 1550 байтів (1554B із тегом), хоча стандартом у ЦОД є 9216.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в Nexus NX-OS під `address-family l2vpn evpn` обовʼязково явно вказувати `send-community extended`?',
          a: 'B1-B2: EVPN покладається на розширені спільноти BGP для передачі Route Target, типу інкапсуляції та Router MAC. Деталі Senior: Без `send-community extended` NX-OS відкидає розширені спільноти між iBGP/eBGP сусідами, видаляючи RT (для імпорту VNI/VRF), прапорець `ENCAP:8` VXLAN і `Router MAC` для маршрутизації Symmetric IRB. Уточнення: Яка команда підтверджує отримання спільнот? `show bgp l2vpn evpn vni <vni>`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть взаємозвʼязок між MP-BGP EVPN, L2RIB та `interface nve1` усередині NX-OS 10.4(x).',
          a: 'B1-B2: BGP отримує маршрути з фабрики, L2RIB виступає посередником, а NVE1 програмує тунелі VXLAN в апаратурі. Деталі Senior: BGP `l2vpn evpn` обмінюється NLRI зі Spine/сусідами й передає валідні маршрути MAC/IP у **L2RIB** (`show l2route`). L2RIB арбітрує локальну та віддалену мобільність MAC і записує переможні привʼязки VTEP у `nve` та таблиці ASIC. Уточнення: Як перевірити, чи BGP отримав MAC, який відхилив L2RIB? Порівняйте `show bgp l2vpn evpn` із `show l2route evpn mac all`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому RFC 8365 відділяє сигналізацію EVPN від інкапсуляції VXLAN і як це спрощує майбутній перехід на IPv6-андерлей або SRv6?',
          a: 'B1-B2: Розділення площин керування та даних дає змогу змінити формат тунелю без перероблення маршрутизації BGP EVPN. Деталі Senior: Оскільки RFC 8365 трактує VXLAN лише як один із атрибутів інкапсуляції (`Encap Type 8`) у BGP Extended Communities, міграція з IPv4 VXLAN на IPv6 VXLAN чи SRv6 змінює лише зовнішній транспорт, залишаючи робочі процеси Type-2/Type-5, VRF і автоматизацію незмінними. Уточнення: Чи вимагає NX-OS команди `nv overlay evpn` до активації BGP EVPN AF? Так, вона вмикає звʼязку EVPN control plane.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування маршрутів EVPN control plane у площину даних NVE',
        objectives: [
          'Розрізняти BGP EVPN RIB (`show bgp l2vpn evpn`), L2RIB (`show l2route`) та вузли NVE',
          'Перевірити 50-байтні накладні витрати VXLAN у захоплених пакетах'
        ],
        steps: [
          'Увімкніть `feature nv overlay`, `nv overlay evpn` та `address-family l2vpn evpn` із `send-community extended`.',
          'Знайдіть MAC віддаленої ВМ у `show bgp l2vpn evpn`, простежте його імпорт у `show l2route evpn mac all` і підтвердьте партнера VTEP у `show nve peers`.',
          'Розрахуйте точний MTU андерлею для перенесення внутрішніх 9000-байтних jumbo-кадрів ВМ поверх тегованого зовнішнього VXLAN (`9000 + 14 + 54 = 9068 байтів`).'
        ]
      }
    },
    {
      title: 'Płaszczyzna danych RFC 7348 VXLAN vs płaszczyzna sterowania RFC 7432/8365 MP-BGP EVPN',
      designBrief:
        'Rozdziel granicę kapsułkowania pakietów RFC 7348 VXLAN (MAC-in-UDP) od sygnalizacji MP-BGP EVPN z RFC 7432/8365 oraz przeanalizuj każdy bajt 50-bajtowego narzutu nagłówka.',
      overview:
        'Inżynierowie często łączą **VXLAN** i **EVPN** jako jeden protokół, choć działają w całkowicie rozdzielonych płaszczyznach. **VXLAN (RFC 7348)** jest wyłącznie formatem kapsułkowania *płaszczyzny danych* — zamykającym wewnętrzną ramkę Ethernet w porcie UDP `4789` i zewnętrznym nagłówku IP — bez własnej płaszczyzny sterowania. **MP-BGP EVPN (RFC 7432 i RFC 8365)** jest wyłącznie protokołem *płaszczyzny sterowania* (Address Family `L2VPN` / `EVPN`, AFI 25 / SAFI 70), który proaktywnie dystrybuuje osiągalność MAC, IP i multicast między VTEP.',
      keyConcepts: [
        {
          term: 'Kapsułkowanie VXLAN (RFC 7348) — 50 bajtów narzutu IPv4',
          detail: 'VXLAN dopisuje z przodu: Outer Ethernet (`14B` lub `18B` z tagiem 802.1Q) + Outer IPv4 (`20B`, Proto `17` UDP) + Outer UDP (`8B`, Dst Port `4789`) + **Nagłówek VXLAN** (`8B`, Flags `0x08` + 24-bitowy **VNI**) = **50 bajtów** bez tagu (**54 bajty** z tagiem).'
        },
        {
          term: 'Płaszczyzna sterowania MP-BGP EVPN (RFC 7432 / RFC 8365)',
          detail: 'Zaprojektowany pierwotnie dla MPLS L2VPN w RFC 7432 i zaadaptowany do nakładek IP (VXLAN, NVGRE) w RFC 8365. EVPN definiuje ustandaryzowane typy tras NLRI — Type-2 (MAC/IP), Type-3 (Inclusive Multicast), Type-5 (IP Prefix) — przenoszone przez zwykłe sesje MP-BGP.'
        },
        {
          term: 'Elastyczność rozdzielonego transportu',
          detail: 'Ponieważ EVPN sygnalizuje *intencję* (`MAC M1 / IP I1 znajduje się za VTEP V1 w VNI X`) przez BGP Extended Communities (`encap:vxlan`), ta sama płaszczyzna sterowania może dziś napędzać VXLAN, a jutro SRv6 czy MPLS nad DCI bez zmiany semantyki hostów.'
        },
        {
          term: 'Sprzętowe odciążenie na układach Cloud Scale ASIC',
          detail: 'W NX-OS 10.4(x) polecenie `nv overlay evpn` spina BGP EVPN RIB/L2RIB z potokiem encap/decap VXLAN w układzie Cloud Scale ASIC, programując sąsiedztwa MAC/IP oraz zdalne VTEP bezpośrednio w sprzętowych tablicach z prędkością łącza.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bajt po bajcie: układ ramki RFC 7348 VXLAN',
          detail:
            'Format pakietu ASCII VXLAN (+50B narzutu):\n```\n+----------------+------------+---------+--------------+-----------------------+\n| Outer Eth (14B)| Outer IPv4 | Outer   | VXLAN (8B)   | Original Inner Frame  |\n| Dst/Src MAC    | (20B)      | UDP (8B)| Flags: 0x08  | Inner Eth + Payload   |\n| Type: 0x0800   | Proto: 17  | Dst:4789| VNI (24-bit) | (1500B+ -> 1550B tot) |\n+----------------+------------+---------+--------------+-----------------------+\n| <----------------- 50 Bytes Outer Encapsulation -----------------> | (No Inner FCS)\n```'
        },
        {
          title: 'Separacja płaszczyzn w BGP EVPN AFI/SAFI',
          detail:
            'BGP EVPN (`address-family l2vpn evpn`) używa AFI `25` i SAFI `70`. Przełączniki Nexus Leaf włączają globalnie `nv overlay evpn` wraz z `feature nv overlay` i `feature bgp`, oddzielając odbijanie tras (na Spine) od sprzętowego zakańczania tuneli (`interface nve1` wyłącznie na Leaf).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj `address-family l2vpn evpn` w BGP bez uprzedniego globalnego `nv overlay evpn` oraz `send-community extended` na każdym sąsiedzie EVPN! Brak `send-community extended` wycina Route Targety i społeczności kapsułkowania VXLAN (`Encap:8`), przez co odebrane trasy EVPN są po cichu ignorowane.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed włączeniem peeringu `l2vpn evpn` na produkcyjnym Leaf zweryfikuj zdolności sąsiada przez `show bgp l2vpn evpn summary` w oknie serwisowym i wykonaj `checkpoint pre-evpn-peering`. W razie błędnych Route Targetów lub braku społeczności przywróć stan przez `rollback running-config checkpoint pre-evpn-peering`.'
        }
      ],
      cliTitles: [
        'Włączenie płaszczyzny danych VXLAN i płaszczyzny sterowania MP-BGP EVPN w NX-OS 10.4(x) (Simulated evidence)',
        'Inspekcja tablic sterowania EVPN vs tablic danych VXLAN NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` wykazuje stan `Established` z odebranymi prefiksami, `show l2route evpn mac all` wyświetla lokalne i zdalne powiązania MAC-to-VTEP, a `show nve peers` potwierdza sprzętowo zaprogramowanych partnerów VXLAN w stanie `UP`.',
      comparisonTable: {
        title: 'Rozdział płaszczyzn: RFC 7348 VXLAN vs RFC 7432/8365 EVPN',
        headers: ['Wymiar', 'VXLAN (RFC 7348)', 'MP-BGP EVPN (RFC 7432 / RFC 8365)'],
        rows: [
          ['Płaszczyzna architektoniczna', 'Płaszczyzna danych (kapsułkowanie i przekazywanie)', 'Płaszczyzna sterowania (sygnalizacja MAC/IP/VTEP)'],
          ['Format w sieci', 'Outer Eth + IP + UDP/4789 + 8B VXLAN (24-bit VNI)', 'TCP/179 BGP AFI=25 SAFI=70 NLRI + Ext Communities'],
          ['Sposób nauki zdalnych MAC', 'Bez EVPN: wyłącznie multicast flood-and-learn', 'Proaktywne rozgłoszenia BGP Type-2 w control plane'],
          ['Pętle i Split-Horizon', 'VTEP nie odbija wejściowego VXLAN z powrotem w VXLAN', 'BGP AS-Path / Cluster-ID + EVPN ESI Split-Horizon'],
          ['Wpływ na MTU', '+50 bajtów IPv4 (+54B przy zewnętrznym 802.1Q) na ramkę', 'Wyłącznie control plane (TCP MSS niezależne od data MTU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasy BGP EVPN widnieją w `show bgp l2vpn evpn`, ale nigdy nie trafiają do `show l2route evpn mac all` ani `show mac address-table`',
          causes: [
            'Brak `send-community extended` na sesji BGP przełącznika Leaf lub Spine Route Reflector, co obcina Route Targety i społeczność VXLAN.',
            'Niezgodność importu Route Target między nadającym Leaf a odbierającym Leaf w konfiguracji VNI.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn <prefix>`, szukając `Extended Community: RT:... ENCAP:8`.',
            'Dodaj `send-community extended` pod `address-family l2vpn evpn` na wszystkich Leaf i Spine RR, a następnie wykonaj `clear bgp l2vpn evpn * soft in`.'
          ]
        },
        {
          symptom: 'Ruch TCP wewnątrz VXLAN zawiesza się na dużych payloadach HTTP/TLS, mimo że pingi ICMP 1400 bajtów przechodzą',
          causes: [
            'Karta hosta wysyła 1500-bajtowe segmenty TCP z bitem DF; doliczenie 50 bajtów VXLAN daje 1550 bajtów ponad limit 1500-bajtowego łącza underlay.',
            'Komunikaty ICMP Frag-Needed (PMTUD) są blokowane przez firewalle lub ACL w underlay.'
          ],
          resolution: [
            'Przetestuj osiągalność jumbo w underlay przez `ping <remote-vtep> df-bit packet-size 1550` oraz `9000`.',
            'Wymuś `mtu 9216` na każdym fizycznym interfejsie underlay na wszystkich przełącznikach Leaf i Spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki dokładnie narzut w bajtach wprowadza RFC 7348 VXLAN nad IPv4 i które pola nagłówka składają się na tę wartość?',
          a: 'B1-B2: Standardowy VXLAN nad IPv4 dodaje 50 bajtów (lub 54 bajty, jeśli zewnętrzny Ethernet ma tag 802.1Q). Szczegóły Senior: Narzut składa się z 14B Outer Ethernet + 20B Outer IPv4 + 8B Outer UDP (port docelowy 4789) + 8B nagłówka VXLAN (flagi + 24-bitowy VNI) = 50B, przy czym wewnętrzne FCS jest usuwane przed kapsułkowaniem. Pytanie uzupełniające: Jakie minimalne MTU muszą wspierać łącza underlay dla ramek 1500B? 1550 bajtów (1554B z tagiem), choć standardem DC jest 9216.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w Nexus NX-OS pod `address-family l2vpn evpn` trzeba jawnie skonfigurować `send-community extended`?',
          a: 'B1-B2: EVPN opiera się na rozszerzonych społecznościach BGP do przenoszenia Route Targetów, typu kapsułkowania i adresów Router MAC. Szczegóły Senior: Bez `send-community extended` NX-OS usuwa Extended Communities na granicach iBGP/eBGP, pozbawiając trasy wartości RT potrzebnych do importu VNI/VRF, flagi `ENCAP:8` VXLAN oraz `Router MAC` dla routingu Symmetric IRB. Pytanie uzupełniające: Jakie polecenie potwierdza dotarcie społeczności? `show bgp l2vpn evpn vni <vni>`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij powiązanie między MP-BGP EVPN, L2RIB oraz `interface nve1` wewnątrz NX-OS 10.4(x).',
          a: 'B1-B2: BGP odbiera trasy z fabryki, L2RIB pośredniczy w ich wyborze, a NVE1 programuje tunele VXLAN w sprzęcie. Szczegóły Senior: BGP `l2vpn evpn` wymienia NLRI ze Spine/sąsiadami i przekazuje poprawne trasy MAC/IP do **L2RIB** (`show l2route`). L2RIB rozstrzyga mobilność MAC lokalnych i zdalnych oraz wysyła zwycięskie powiązania VTEP do `nve` i tablic ASIC. Pytanie uzupełniające: Jak sprawdzić, czy BGP przyjął MAC odrzucony przez L2RIB? Porównaj `show bgp l2vpn evpn` z `show l2route evpn mac all`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego RFC 8365 oddziela sygnalizację EVPN od kapsułkowania VXLAN i jak ułatwia to przyszłą migrację na underlay IPv6 lub SRv6?',
          a: 'B1-B2: Rozdzielenie płaszczyzny sterowania od płaszczyzny danych pozwala podmienić format tunelu bez przeprojektowania routingu BGP EVPN. Szczegóły Senior: Ponieważ RFC 8365 traktuje VXLAN wyłącznie jako atrybut kapsułkowania (`Encap Type 8`) w BGP Extended Communities, przejście z IPv4 VXLAN na IPv6 VXLAN lub SRv6 zmienia sam transport zewnętrzny, zachowując procesy Type-2/Type-5, VRF-y i automatyzację. Pytanie uzupełniające: Czy NX-OS wymaga `nv overlay evpn` przed uruchomieniem EVPN AF w BGP? Tak, włącza ono warstwę spinającą EVPN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie tras sterowania EVPN do płaszczyzny danych NVE',
        objectives: [
          'Odróżnić BGP EVPN RIB (`show bgp l2vpn evpn`) od L2RIB (`show l2route`) oraz partnerów NVE',
          'Zweryfikować 50-bajtowy narzut nagłówka VXLAN w przechwyconych pakietach'
        ],
        steps: [
          'Włącz `feature nv overlay`, `nv overlay evpn` oraz `address-family l2vpn evpn` z `send-community extended`.',
          'Zweryfikuj MAC zdalnej VM w `show bgp l2vpn evpn`, prześledź import w `show l2route evpn mac all` i potwierdź sąsiada VTEP w `show nve peers`.',
          'Oblicz dokładne MTU wymagane na łączu underlay przenoszącym wewnętrzne ramki jumbo 9000B nad otagowanym VXLAN (`9000 + 14 + 54 = 9068 bajtów`).'
        ]
      }
    }
  );

  // =========================================================================
  // 6. evpn5d2b-arch-vtep-nve-terminology
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-vtep-nve-terminology',
    {
      title: 'Базова термінологія EVPN: VTEP, логічний інтерфейс NVE, VNID, IRB, RMAC та VRF орендаря',
      designBrief:
        'Опануйте точну обʼєктну модель NX-OS, яка звʼязує VLAN, VNID, логічний інтерфейс NVE1, Distributed Anycast Gateway (IRB), System Router MAC (RMAC) та клієнтські L3VNI VRF.',
      overview:
        'Впевнена експлуатація VXLAN BGP EVPN починається з перекладу абстрактних термінів RFC на конкретні обʼєкти конфігурації **Cisco NX-OS**. **VTEP (VXLAN Tunnel Endpoint)** — це роль вузла, що відкриває й закриває тунелі; в NX-OS вона втілена як логічний інтерфейс **`interface nve1`**, привʼязаний до loopback. Кожен домен L2 відповідає **L2VNI (VNID)**, кожен маршрутизований VRF орендаря має **L3VNI**, інтерфейси SVI виконують **Integrated Routing and Bridging (IRB)**, а кожен VTEP позначає маршрути EVPN своїм **Router MAC (RMAC)** для симетричного L3-пересилання.',
      keyConcepts: [
        {
          term: 'VTEP проти логічного інтерфейсу NVE (`nve1`)',
          detail: '**VTEP** — це архітектурна сутність (апаратний ASIC Leaf або віртуальний vSwitch), що виконує інкапсуляцію/декапсуляцію VXLAN. На Nexus 9000 VTEP створюється як єдиний логічний **`interface nve1`** із `source-interface loopback1` і `host-reachability protocol bgp`.'
        },
        {
          term: 'VNID / VNI: L2VNI проти L3VNI',
          detail: '24-бітний **VXLAN Network Identifier (VNID)** маркує внутрішні кадри. **L2VNI** відповідає 1:1 локальному VLAN (`vn-segment`) для L2-комутації між Leaf; **L3VNI** відповідає 1:1 **VRF орендаря** (`vni 50001` + `associate-vrf`) виключно для маршрутизованого міжпідмережевого трафіку.'
        },
        {
          term: 'IRB (Integrated Routing and Bridging) та Anycast Gateway',
          detail: '**IRB** дозволяє Leaf одночасно комутувати всередині VLAN/L2VNI та маршрутизувати між VLAN через SVI (`interface Vlan10`). Однакова IP та `fabric forwarding anycast-gateway-mac` на кожному Leaf дарують ВМ локальний **Distributed Anycast Gateway**.'
        },
        {
          term: 'System Router MAC (RMAC)',
          detail: 'Кожен VTEP має унікальний **Router MAC** (системний MAC, що передається в BGP Extended Community `Router MAC`). При Symmetric IRB вхідний VTEP переписує внутрішній MAC призначення на RMAC вихідного VTEP у **L3VNI**, щоб той одразу виконав L3 VRF lookup.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ланцюжок привʼязок обʼєктів NX-OS (VLAN -> L2VNI -> NVE -> VRF -> L3VNI)',
          detail:
            'ASCII-мапа обʼєктів:\n```\n[Host VLAN 10] --vn-segment 10010--> [nve1: member vni 10010] (L2VNI)\n      |\n[interface Vlan10] (Anycast GW IP + anycast-gateway-mac)\n      |--vrf member TENANT-A--> [vrf context TENANT-A: vni 50001]\n                                       |\n                     [interface Vlan500: vn-segment 50001] (L3VNI SVI)\n                                       |\n                     [nve1: member vni 50001 associate-vrf]\n```'
        },
        {
          title: 'Послідовність пересилання Symmetric IRB із використанням RMAC',
          detail:
            'Коли ВМ-A (VLAN 10, Leaf-1) пінгує ВМ-B (VLAN 20, Leaf-2) у `TENANT-A`, Leaf-1 маршрутизує локально з VLAN 10 у `VRF TENANT-A`, інкапсулює в **L3VNI 50001** із внутрішнім `Dst-MAC = RMAC Leaf-2` і надсилає до Leaf-2. Leaf-2 розпізнає свій RMAC + L3VNI 50001, маршрутизує у VLAN 20 і віддає ВМ-B.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не повторюйте номер L2VNI як L3VNI й не забувайте `ip forward` (або `ipv6 forward`) на транзитному SVI L3VNI (`interface Vlan500`). Без `ip forward` NX-OS не запускає L3-маршрутизацію для декапсульованих пакетів L3VNI й тихо відкидає увесь міжпідмережевий трафік.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевірте ідентичність `fabric forwarding anycast-gateway-mac` на кожному Leaf до створення клієнтських SVI та зробіть `checkpoint pre-vni-binding`. При помилковій привʼязці `vn-segment` вимкніть проблемний `member vni` під `interface nve1` або виконайте `rollback running-config checkpoint pre-vni-binding`.'
        }
      ],
      cliTitles: [
        'Базові привʼязки VTEP, L2VNI, L3VNI, IRB та Anycast Gateway у NX-OS (Simulated evidence)',
        'Перевірка RMAC, стану NVE VNI та Anycast Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` показує `Source-If: loopback1`, `Host-Reach-Proto: BGP` і дійсний `Router-Mac`, тоді як `show nve vni` виводить `10010` (`L2`, `CP`, `UP`) та `50001` (`L3 [TENANT-A]`, `CP`, `UP`).',
      troubleshooting: [
        {
          symptom: 'L2-комутація всередині VLAN через VNI 10010 між Leaf працює, а L3-маршрутизація між різними VLAN через Leaf повністю відсутня',
          causes: [
            'Транзитний L3VNI SVI (`interface Vlan500`) не має `ip forward` або перебуває в стані shutdown.',
            'Пропущено `member vni 50001 associate-vrf` під `interface nve1` або `vni 50001` у `vrf context TENANT-A`.'
          ],
          resolution: [
            'Перевірте `show nve vni`, щоб `50001` відображався як `Type: L3 [TENANT-A]` і `State: Up`.',
            'Переконайтеся, що `interface Vlan500` має `no shutdown`, `vrf member TENANT-A` та `ip forward`.'
          ]
        },
        {
          symptom: 'ВМ втрачають звʼязок зі шлюзом за замовчуванням після vMotion з Leaf-1 на Leaf-2',
          causes: [
            'Глобальний `fabric forwarding anycast-gateway-mac` відрізняється між Leaf-1 і Leaf-2, ламаючи кеш ARP хоста після міграції.',
            'На Leaf-2 відсутня директива `fabric forwarding mode anycast-gateway` на `interface Vlan10`.'
          ],
          resolution: [
            'Виконайте `show fabric forwarding anycast-gateway-mac` на всіх Leaf та уніфікуйте віртуальний MAC (`0000.2222.3333`).',
            'Перевірте `show ip interface Vlan10`, щоб `Anycast Gateway` був увімкнений скрізь.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між поняттям VTEP та інтерфейсом `interface nve1` у Cisco NX-OS?',
          a: 'B1-B2: VTEP — це архітектурна роль вузла VXLAN-тунелів, а `nve1` — логічний інтерфейс NX-OS, який її реалізує. Деталі Senior: Будь-який комутатор чи гіпервізор, що інкапсулює/декапсулює VXLAN, є VTEP. На Nexus 9000 NX-OS втілює його як єдиний логічний `interface nve1`, привʼязаний до `source-interface loopback1`. Уточнення: Чи підтримує один Nexus 9300 кілька інтерфейсів `nve`? Ні, лише один екземпляр `nve1` на комутатор.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо Symmetric IRB вимагає SVI для L3VNI з командою `ip forward`, хоча в цьому VLAN ніколи немає жодного хоста?',
          a: 'B1-B2: L3VNI SVI створює внутрішню точку маршрутизації NX-OS для обробки декапсульованих пакетів клієнтського VRF. Деталі Senior: Попри те що VLAN 500 не має портів доступу чи IP-адрес, `interface Vlan500` із `vrf member TENANT-A` та `ip forward` привʼязує вхідні кадри L3VNI (адресовані до Router MAC) до таблиці FIB потрібного VRF. Уточнення: Що станеться без `ip forward`? Між-VTEP L3-маршрутизація тихо падатиме.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як System Router MAC (RMAC) повідомляє вихідному VTEP, що вхідний VXLAN-пакет потрібно маршрутизувати, а не комутувати?',
          a: 'B1-B2: Якщо внутрішній MAC призначення збігається з Router MAC вихідного VTEP у межах L3VNI, комутатор маршрутизує пакет замість L2-комутації. Деталі Senior: У Symmetric IRB Leaf-1 підставляє внутрішній Dst-MAC = RMAC комутатора Leaf-2 (отриманий із BGP EVPN Extended Community) і ставить L3VNI орендаря. Leaf-2 бачить власний RMAC + L3VNI, шукає маршрут у VRF і переписує L2-заголовок до ВМ. Уточнення: Чому RMAC має бути унікальним на Leaf (або спільним на vPC-пару)? Щоб ідентифікувати конкретний вузол маршрутизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, чому `fabric forwarding anycast-gateway-mac` повинен бути глобально однаковим на кожному Leaf із Distributed Anycast Gateway.',
          a: 'B1-B2: Щоб ВМ після переміщення між стійками продовжувала користуватися тим самим MAC-адресом шлюзу без очікування старіння ARP. Деталі Senior: Кожен Leaf тримає однакову IP шлюзу (`10.20.10.1/24`) і віртуальний MAC (`0000.2222.3333`). Після міграції ВМ із Leaf-1 на Leaf-2 її кеш ARP усе ще вказує на `0000.2222.3333`; інший MAC на Leaf-2 перервав би звʼязок. Уточнення: Чому однаковий MAC на 50 Leaf не викликає MAC flapping? Бо EVPN не анонсує Anycast Gateway MAC через NVE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова повного ланцюжка обʼєктів NX-OS VTEP та IRB',
        objectives: [
          'Без помилок звʼязати VLAN -> L2VNI -> NVE1 та VRF -> L3VNI -> SVI -> NVE1',
          'Перевірити анонсування Router MAC у маршрутах EVPN Type-2/Type-5'
        ],
        steps: [
          'Задайте `fabric forwarding anycast-gateway-mac 0000.2222.3333` та створіть VLAN 10 (`vn-segment 10010`) і VLAN 500 (`vn-segment 50001`).',
          'Привʼяжіть `vrf context TENANT-A` до `vni 50001`, створіть `interface Vlan500` з `ip forward` та `interface Vlan10` з `fabric forwarding mode anycast-gateway`.',
          'Вивчіть `show nve interface nve1 detail` і `show bgp l2vpn evpn`, щоб побачити `Router-Mac` на експортованих маршрутах.'
        ]
      }
    },
    {
      title: 'Fundamenty leksykonu EVPN: VTEP, interfejs logiczny NVE, VNID, IRB, RMAC i VRF najemcy',
      designBrief:
        'Opanuj dokładny model obiektowy NX-OS łączący VLAN-y, VNID, logiczny interfejs tunelowy NVE1, bramy Distributed Anycast Gateway (IRB), System Router MAC (RMAC) i VRF L3VNI najemców.',
      overview:
        'Biegłość operacyjna w VXLAN BGP EVPN zaczyna się od przełożenia abstrakcyjnych pojęć RFC na konkretne obiekty konfiguracyjne **Cisco NX-OS**. **VTEP (VXLAN Tunnel Endpoint)** to rola przełącznika otwierającego i zamykającego tunele; w NX-OS jest ona tworzona jako logiczny interfejs **`interface nve1`** przypięty do loopbacka. Każda domena rozgłoszeniowa odwzorowuje się na **L2VNI (VNID)**, każdy trasowany VRF najemcy otrzymuje **L3VNI**, interfejsy SVI realizują **Integrated Routing and Bridging (IRB)**, a każdy VTEP podpisuje trasy EVPN swoim adresem **Router MAC (RMAC)** dla symetrycznego przekazywania L3.',
      keyConcepts: [
        {
          term: 'VTEP vs interfejs logiczny NVE (`nve1`)',
          detail: '**VTEP** to byt architektoniczny (sprzętowy ASIC Leaf lub wirtualny vSwitch) wykonujący kapsułkowanie/dekapsułkowanie VXLAN. W Nexus 9000 VTEP konfiguruje się jako pojedynczy interfejs logiczny **`interface nve1`** używający `source-interface loopback1` oraz `host-reachability protocol bgp`.'
        },
        {
          term: 'VNID / VNI: L2VNI vs L3VNI',
          detail: '24-bitowy **VXLAN Network Identifier (VNID)** oznacza ramki wewnętrzne. **L2VNI** mapuje się 1:1 do lokalnego VLAN-u (`vn-segment`) dla mostkowania L2 między Leaf; **L3VNI** mapuje się 1:1 do **VRF najemcy** (`vni 50001` + `associate-vrf`) wyłącznie do ruchu trasowanego między podsieciami.'
        },
        {
          term: 'IRB (Integrated Routing and Bridging) i Anycast Gateway',
          detail: '**IRB** pozwala przełącznikowi Leaf jednocześnie mostkować wewnątrz VLAN/L2VNI i trasować między VLAN-ami przez SVI (`interface Vlan10`). Identyczny adres IP i `fabric forwarding anycast-gateway-mac` na każdym Leaf zapewniają maszynom VM zawsze lokalną bramę **Distributed Anycast Gateway**.'
        },
        {
          term: 'System Router MAC (RMAC)',
          detail: 'Każdy VTEP ma unikalny **Router MAC** (MAC systemowy rozgłaszany w BGP Extended Community `Router MAC`). W Symmetric IRB wejściowy VTEP przepisuje wewnętrzny docelowy MAC na RMAC wyjściowego VTEP wewnątrz **L3VNI**, dzięki czemu wyjściowy VTEP od razu wykonuje lookup w VRF L3.'
        }
      ],
      architectureDetails: [
        {
          title: 'Łańcuch powiązań obiektów NX-OS (VLAN -> L2VNI -> NVE -> VRF -> L3VNI)',
          detail:
            'Mapa obiektów ASCII:\n```\n[Host VLAN 10] --vn-segment 10010--> [nve1: member vni 10010] (L2VNI)\n      |\n[interface Vlan10] (Anycast GW IP + anycast-gateway-mac)\n      |--vrf member TENANT-A--> [vrf context TENANT-A: vni 50001]\n                                       |\n                     [interface Vlan500: vn-segment 50001] (L3VNI SVI)\n                                       |\n                     [nve1: member vni 50001 associate-vrf]\n```'
        },
        {
          title: 'Sekwencja przekazywania Symmetric IRB z użyciem RMAC',
          detail:
            'Gdy VM-A (VLAN 10, Leaf-1) pinguje VM-B (VLAN 20, Leaf-2) w `TENANT-A`, Leaf-1 trasuje lokalnie z VLAN 10 do `VRF TENANT-A`, kapsułkuje w **L3VNI 50001** z wewnętrznym `Dst-MAC = RMAC Leaf-2` i wysyła do Leaf-2. Leaf-2 rozpoznaje swój RMAC + L3VNI 50001, trasuje do VLAN 20 i mostkuje do VM-B.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie używaj numeru L2VNI ponownie jako L3VNI i nigdy nie zapomnij `ip forward` (lub `ipv6 forward`) na SVI tranzytowym L3VNI (`interface Vlan500`). Bez `ip forward` na SVI L3VNI NX-OS pomija routing IP dla zdekapsułowanych pakietów L3VNI i po cichu odrzuca cały ruch między podsieciami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zweryfikuj spójność `fabric forwarding anycast-gateway-mac` na każdym Leaf przed tworzeniem SVI najemców oraz wykonaj `checkpoint pre-vni-binding`. Jeśli błędne `vn-segment` spowoduje wyciek między VLAN-ami, natychmiast wyłącz dany `member vni` w `interface nve1` lub użyj `rollback running-config checkpoint pre-vni-binding`.'
        }
      ],
      cliTitles: [
        'Podstawowe powiązania VTEP, L2VNI, L3VNI, IRB i Anycast Gateway w NX-OS (Simulated evidence)',
        'Inspekcja RMAC, stanu NVE VNI oraz Anycast Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` podaje `Source-If: loopback1`, `Host-Reach-Proto: BGP` oraz prawidłowy `Router-Mac`, a `show nve vni` pokazuje `10010` (`L2`, `CP`, `UP`) oraz `50001` (`L3 [TENANT-A]`, `CP`, `UP`).',
      troubleshooting: [
        {
          symptom: 'Mostkowanie L2 wewnątrz VLAN przez VNI 10010 działa między Leaf, lecz routing L3 między VLAN-ami przez Leaf całkowicie nie działa',
          causes: [
            'Tranzytowy SVI L3VNI (`interface Vlan500`) nie ma `ip forward` lub jest wyłączony administracyjnie.',
            'Brak `member vni 50001 associate-vrf` pod `interface nve1` albo `vni 50001` w `vrf context TENANT-A`.'
          ],
          resolution: [
            'Sprawdź w `show nve vni`, czy `50001` widnieje jako `Type: L3 [TENANT-A]` oraz `State: Up`.',
            'Upewnij się, że `interface Vlan500` ma `no shutdown`, `vrf member TENANT-A` oraz `ip forward`.'
          ]
        },
        {
          symptom: 'Maszyny VM tracą łączność z bramą domyślną po vMotion z Leaf-1 na Leaf-2',
          causes: [
            'Globalny `fabric forwarding anycast-gateway-mac` różni się między Leaf-1 i Leaf-2, psując tablicę ARP hosta po vMotion.',
            'Na Leaf-2 brakuje `fabric forwarding mode anycast-gateway` na `interface Vlan10`.'
          ],
          resolution: [
            'Uruchom `show fabric forwarding anycast-gateway-mac` na wszystkich Leaf i wymuś identyczny wirtualny MAC (`0000.2222.3333`).',
            'Zweryfikuj w `show ip interface Vlan10`, że `Anycast Gateway` jest aktywne na każdym Leaf obsługującym VLAN 10.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między pojęciem VTEP a `interface nve1` w Cisco NX-OS?',
          a: 'B1-B2: VTEP to rola architektoniczna przełącznika tuneli VXLAN, a `nve1` to logiczny interfejs NX-OS, który ją tworzy. Szczegóły Senior: Każdy przełącznik lub hiperwizor kapsułkujący/dekapsułkujący VXLAN to VTEP. Na Nexus 9000 NX-OS powołuje ten VTEP jako jeden logiczny `interface nve1` oparty o `source-interface loopback1`, spinając L2VNI i L3VNI. Pytanie uzupełniające: Czy jeden Nexus 9300 może mieć wiele interfejsów `nve`? Nie, NX-OS wspiera tylko jedną instancję `nve1` na przełącznik.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Symmetric IRB wymaga SVI dla L3VNI z `ip forward`, mimo że w tym VLAN-ie nigdy nie rezydują żadne hosty?',
          a: 'B1-B2: SVI L3VNI tworzy wewnętrzny punkt zaczepienia routingu potrzebny NX-OS do trasowania zdekapsułkowanych pakietów VRF. Szczegóły Senior: Mimo że VLAN 500 dla L3VNI nie ma portów dostępowych ani adresu IP, NX-OS wymaga `interface Vlan500` z `vrf member TENANT-A` oraz `ip forward`, aby układ ASIC powiązał ramki L3VNI (adresowane na Router MAC) z tablicą FIB odpowiedniego VRF. Pytanie uzupełniające: Co się stanie bez `ip forward`? Routing L3 między VTEP będzie cicho odrzucany.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób System Router MAC (RMAC) informuje wyjściowy VTEP, czy przychodzący pakiet VXLAN mostkować, czy trasować?',
          a: 'B1-B2: Jeśli wewnętrzny docelowy MAC równa się Router MAC wyjściowego VTEP wewnątrz L3VNI, przełącznik trasuje pakiet zamiast go mostkować. Szczegóły Senior: W Symmetric IRB Leaf-1 ustawia wewnętrzny Dst-MAC na RMAC przełącznika Leaf-2 (poznany z BGP EVPN Extended Community) i oznacza pakiet numerem L3VNI najemcy. Leaf-2 rozpoznaje swój RMAC + L3VNI, wykonuje lookup w VRF do docelowej VM i przepisuje nagłówki L2. Pytanie uzupełniające: Dlaczego RMAC musi być unikalny per Leaf (lub wspólny dla pary vPC)? Aby wskazać konkretny silnik routingu.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij, dlaczego `fabric forwarding anycast-gateway-mac` musi być globalnie identyczny na każdym Leaf hostującym Distributed Anycast Gateway.',
          a: 'B1-B2: Aby VM po przeniesieniu między szafami nadal korzystała z tego samego adresu MAC bramy bez czekania na wygaśnięcie ARP. Szczegóły Senior: Każdy Leaf wystawia lokalnie ten sam adres bramy (`10.20.10.1/24`) i wirtualny MAC (`0000.2222.3333`). Po migracji na żywo z Leaf-1 na Leaf-2 tablica ARP w OS maszyny VM nadal mapuje `10.20.10.1 -> 0000.2222.3333`; inny MAC na Leaf-2 zerwałby ruch do wygaśnięcia ARP. Pytanie uzupełniające: Dlaczego identyczny MAC na 50 Leaf nie powoduje flappowania MAC? Ponieważ EVPN nie rozgłasza Anycast Gateway MAC przez NVE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konstruowanie kompletnego łańcucha obiektów NX-OS VTEP i IRB',
        objectives: [
          'Powiązać VLAN -> L2VNI -> NVE1 oraz VRF -> L3VNI -> SVI -> NVE1 bez brakujących dyrektyw',
          'Zweryfikować rozgłaszanie Router MAC w trasach EVPN Type-2/Type-5'
        ],
        steps: [
          'Skonfiguruj `fabric forwarding anycast-gateway-mac 0000.2222.3333` oraz utwórz VLAN 10 (`vn-segment 10010`) i VLAN 500 (`vn-segment 50001`).',
          'Powiąż `vrf context TENANT-A` z `vni 50001`, utwórz `interface Vlan500` z `ip forward` oraz `interface Vlan10` z `fabric forwarding mode anycast-gateway`.',
          'Sprawdź `show nve interface nve1 detail` i `show bgp l2vpn evpn`, aby prześledzić obecność `Router-Mac` na eksportowanych trasach.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. evpn5d2b-arch-vlan-vs-vni
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-vlan-vs-vni',
    {
      title: 'Масштабування VLAN проти VNI: межа 12 біт (4094) проти 24 біт (16M) сегментів фабрики',
      designBrief:
        'Порівняйте 12-бітний локальний простір VLAN IEEE 802.1Q із 24-бітним глобальним простором 16 мільйонів VNI, попортовою трансляцією VLAN та реальними межами таблиць ASIC NX-OS.',
      overview:
        'Традиційні мультитенантні хмари жорстко впиралися в **12-бітний заголовок IEEE 802.1Q**, який обмежує всю мостову фабрику **4094 придатними VLAN** (без урахування системних резервів). VXLAN знімає цю стелю завдяки **24-бітному VXLAN Network Identifier (VNI)** на **16 777 216 (`16M`) логічних сегментів**. Водночас, поки VNID є глобальним для всієї фабрики, локальні VLAN ID на комутаторі Leaf набувають **локальної значущості на рівні комутатора або порту**, дозволяючи різним орендарям повторно використовувати тег VLAN 100 на різних портах із різними VNI (`10100` та `20100`).',
      keyConcepts: [
        {
          term: '12-бітний IEEE 802.1Q (~4K) проти 24-бітного VXLAN (16M)',
          detail: '802.1Q резервує 12 бітів (`0–4095`, із яких `0` і `4095` зарезервовані, лишається `1–4094`, плюс системні резерви NX-OS). VXLAN закладає 24-бітний VNI (`0`..`16 777 215`), даючи хмарним операторам і корпораціям мільйони ізольованих сегментів.'
        },
        {
          term: 'Глобальний VNI фабрики проти локального VLAN комутатора',
          detail: 'У фабриці VXLAN EVPN єдиною валютою в мережі є **VNI** (`VNI 10010` означає Web орендаря A на кожному Leaf). Локальні **VLAN ID** лише привʼязують порти хостів до VNI всередині конкретного Leaf (`vlan 10 -> vn-segment 10010` на Leaf-1, або `vlan 50 -> vn-segment 10010` на Leaf-2).'
        },
        {
          term: 'Попортова значущість VLAN (`port-local vlan`)',
          detail: 'Якщо два замовники на *одному* Leaf надсилають тег 802.1Q VLAN 100 на сусідні порти, **трансляція VLAN (`switchport vlan mapping`)** у NX-OS перетворює порт Eth1/1 VLAN 100 -> внутрішній VLAN 2001 (`VNI 10100`), а Eth1/2 VLAN 100 -> внутрішній VLAN 2002 (`VNI 20100`).'
        },
        {
          term: 'Апаратні таблиці ASIC проти теоретичного ліміту 16M',
          detail: 'Хоча заголовок VXLAN має 24 біти (16M VNI), жоден окремий Leaf ASIC не тримає 16M локальних SVI одночасно. Nexus 9300-FX3 масштабується до ~2000–4000 активних локальних VNI на комутатор, тоді як *уся фабрика* легко перевищує 4094 унікальних VNI на сотнях Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Попортова трансляція VLAN у різні глобальні VNI',
          detail:
            'ASCII-відвʼязування VLAN-від-VNI:\n```\nCustomer A (Port Eth1/1, Tag 100) --vlan mapping 100->2001--> [VNI 10100] ==>\nCustomer B (Port Eth1/2, Tag 100) --vlan mapping 100->2002--> [VNI 20100] ==>\n  (Same wire tag 100 on both ports, zero cross-talk in fabric!)\n  Note: Keep internal VLANs 3968-4094 free (NX-OS system reserved range).\n```'
        },
        {
          title: 'Детермінована схема нумерації VLAN-to-VNI',
          detail:
            'Більшість корпорацій використовують передбачувану формулу на кшталт `L2VNI = 10000 + VLAN_ID` (VLAN 25 -> VNI 10025) та `L3VNI = 50000 + VRF_ID`, поки сегментів менше 4000, переходячи до блоків VNI за орендарями (`100000+`) при попортовій трансляції чи масштабуванні.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед увімкненням `switchport vlan mapping` на Nexus 9000 перевірте підтримку апаратної платформи (`9300-EX/FX/FX2/FX3/GX`) та стежте, щоб зарезервовані системні VLAN (`3968–4094`) ніколи не використовувалися як внутрішні цільові VLAN. Також у парі vPC привʼязка VLAN-to-VNI мусить бути ідентичною на обох вузлах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зробіть `checkpoint pre-vlan-vni-map` і перевірте `show system internal vlan` до зміни `vn-segment` або `switchport vlan mapping`. Зміна `vn-segment` на робочому VLAN короткочасно перериває комутацію; поверніть конфіг через `rollback running-config checkpoint pre-vlan-vni-map`.'
        }
      ],
      cliTitles: [
        'Стандартна 1:1 привʼязка VLAN-to-VNI проти попортової трансляції VLAN у NX-OS 10.4(x) (Simulated evidence)',
        'Аудит привʼязок VLAN-to-VNI, зарезервованих VLAN та апаратної ємності (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vlan vn-segment` виводить `2001 -> 10100` і `2002 -> 20100`, `show interface Ethernet1/1 vlan mapping` підтверджує трансляцію вхідного тегу `100` у `2001`, а `show system vlan reserved` підтверджує недоторканність `3968–4094`.',
      comparisonTable: {
        title: 'Порівняння архітектур IEEE 802.1Q VLAN та 24-бітного VXLAN VNI',
        headers: ['Параметр', 'IEEE 802.1Q VLAN', 'VXLAN VNI (VNID)'],
        rows: [
          ['Розрядність у заголовку', '12 бітів (`4096` усього; `~3967` доступних у NX-OS)', '24 біти (`16 777 216` сегментів)'],
          ['Зона значущості', 'Глобальна для фабрики в STP; локальна на Leaf/порту у VXLAN', 'Суворо глобальна для всієї фабрики VTEP'],
          ['Підтримка перекритих ID', 'Неможливо на спільних L2-транках', 'Підтримується через `switchport vlan mapping` на Leaf'],
          ['Апаратне обмеження', 'Кількість інстансів STP + глобальна таблиця (~4K)', 'Кількість локальних BD/SVI на Leaf (~2K–4K), у фабриці >4K']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік замовника B на `Eth1/2` VLAN 100 губиться після увімкнення `switchport vlan mapping 100 2002`',
          causes: [
            'Інженер забув додати трансльований внутрішній VLAN `2002` у `switchport trunk allowed vlan 2002` (залишив `100`).',
            'Не ввімкнено `switchport vlan mapping enable` на фізичному порту або port-channel.'
          ],
          resolution: [
            'Перевірте `show interface Ethernet1/2 vlan mapping` та `show interface Ethernet1/2 trunk`.',
            'Дозвольте в `switchport trunk allowed vlan` *трансльований* внутрішній VLAN (`2002`), а не зовнішній клієнтський тег (`100`).'
          ]
        },
        {
          symptom: 'Міжстійковий vPC-трафік не працює в одному VLAN після розширення адресного простору VNI',
          causes: [
            'Leaf-1 привʼязав VLAN 2001 до VNI `10100`, а партнер vPC Leaf-2 — до VNI `10101` (або пропустив `vn-segment`).',
            'Перевірка узгодженості vPC блокує порт або тихо губить пакети через невідповідність VNI.'
          ],
          resolution: [
            'Порівняйте `show vlan vn-segment` та `show vpc consistency-parameters vlans` на обох вузлах vPC.',
            'Вирівняйте ідентичні значення `vn-segment` на обох Leaf vPC для всіх спільних VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Скільки логічних сегментів підтримує VXLAN порівняно з IEEE 802.1Q і де саме в пакеті розташований цей 24-бітний ідентифікатор?',
          a: 'B1-B2: VXLAN підтримує 16 мільйонів сегментів через 24-бітний VNI проти 4094 VLAN у 12-бітному 802.1Q. Деталі Senior: 24-бітний VNI займає байти 4–6 у 8-байтному заголовку VXLAN (`0`..`16 777 215`), знімаючи обмеження 4094 VLAN на мостових транках. Уточнення: Який діапазон VLAN NX-OS резервує для внутрішніх потреб за замовчуванням? VLAN `3968–4094`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо два комутатори Leaf призначають різні локальні VLAN ID (`VLAN 10` на Leaf-1, `VLAN 50` на Leaf-2) одному `vn-segment 10010`, чи зможуть ВМ спілкуватися?',
          a: 'B1-B2: Так, бо внутрішній тег 802.1Q знімається перед інкапсуляцією VXLAN і по фабриці подорожує лише VNI. Деталі Senior: Вхідний Leaf-1 знімає локальний VLAN 10, загортає кадр у `VNI 10010`, а вихідний Leaf-2 відображає `VNI 10010` у свій локальний бридж-домен `VLAN 50`. Локальні VLAN ID мусять збігатися лише всередині пари vPC для двопідключених хостів. Уточнення: Чому більшість компаній усе ж тримають однакове співвідношення VLAN-to-VNI на всіх Leaf? Для простоти експлуатації та прозорості автоматизації.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Мультитенантний провайдер має 6000 клієнтських мереж на 100 Nexus Leaf, хоча один ASIC Leaf підтримує лише ~3000 локальних VNI. Чи це працездатно?',
          a: 'B1-B2: Так, бо не кожен Leaf підключає всіх клієнтів одночасно, тож загальна кількість VNI у фабриці може перевищувати ліміт одного комутатора. Деталі Senior: Кожен Leaf інстанціює лише ті VNI (`member vni`), клієнти яких фізично присутні в його стійці, залишаючись нижче ~2K–4K локальної стелі ASIC, тоді як уся фабрика та Spine RR несуть 6000+ VNI. Уточнення: Який механізм BGP запобігає витраті памʼяті Leaf на чужі маршрути? Фільтрація Route Target (`retain route-target all` вимкнено на Leaf; автоматичний RTC/RT фільтр).',
          difficulty: 'Senior'
        },
        {
          q: 'На одному Nexus 93180YC-FX3 два клієнти підключені до різних портів і обидва вимагають тег 802.1Q VLAN 100. Опишіть точні механізми трансляції NX-OS та підводні камені.',
          a: 'B1-B2: Застосуйте попортову трансляцію (`switchport vlan mapping`), щоб перетворити зовнішній тег 100 у два унікальні внутрішні VLAN під окремими VNI. Деталі Senior: Увімкніть `switchport vlan mapping enable` та задайте `100 -> 2001` (`VNI 10100`) на `Eth1/1` і `100 -> 2002` (`VNI 20100`) на `Eth1/2`, вказавши в `trunk allowed vlan` саме **внутрішні** VLAN (`2001`, `2002`). Підводний камінь: якщо `Eth1/1` є портом vPC, обидва вузли vPC мусять мати ідентичну трансляцію та внутрішній VLAN. Уточнення: Чи витрачає трансляція додатковий TCAM? Так, ресурси таблиці VLAN translation.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трансляція перекритих клієнтських VLAN 100 у різні глобальні VNI',
        objectives: [
          'Налаштувати попортову трансляцію VLAN у NX-OS',
          'Переконатися, що глобальний простір VNI перевершує межу 4094 VLAN у межах фабрики'
        ],
        steps: [
          'Налаштуйте VLAN 2001 (`vn-segment 10100`) і VLAN 2002 (`vn-segment 20100`) на Leaf-1.',
          'Увімкніть `switchport vlan mapping` на двох транкових портах, щоб зовнішній тег `100` перетворювався на `2001` на `Eth1/1` і на `2002` на `Eth1/2`.',
          'Перевірте вивід `show vlan vn-segment` і поясніть, чому Leaf-2 може привʼязати порт `Eth1/5` із VLAN `100` напряму до `vlan 100 -> vn-segment 10100` без використання VLAN `2001`.'
        ]
      }
    },
    {
      title: 'Skalowanie VLAN vs VNI: limity 12-bitowe (4094) vs 24-bitowe (16M) w skali fabryki',
      designBrief:
        'Porównaj 12-bitową lokalną przestrzeń VLAN IEEE 802.1Q z 24-bitową globalną przestrzenią 16 milionów VNI, translacją VLAN per port oraz rzeczywistymi limitami tablic układów ASIC NX-OS.',
      overview:
        'Tradycyjne chmury wielodostępne zderzały się z limitem **12-bitowego nagłówka IEEE 802.1Q**, który ogranicza całą mostkowaną fabrykę do **4094 użytecznych sieci VLAN** (po odjęciu rezerw wewnętrznych). VXLAN usuwa tę barierę dzięki **24-bitowemu VXLAN Network Identifier (VNI)** dla **16 777 216 (`16M`) segmentów logicznych**. Co najważniejsze, podczas gdy VNID ma znaczenie globalne w całej fabryce, identyfikatory VLAN na przełączniku Leaf zyskują **lokalne znaczenie per przełącznik lub per port**, pozwalając dwóm najemcom używać tagu VLAN 100 na różnych portach w osobnych VNI (`10100` vs `20100`).',
      keyConcepts: [
        {
          term: '12-bitowy IEEE 802.1Q (~4K) vs 24-bitowy VXLAN (16M)',
          detail: '802.1Q rezerwuje 12 bitów (`0–4095`, z czego `0` i `4095` są zastrzeżone, zostawiając `1–4094` plus zakresy systemowe NX-OS). VXLAN przenosi 24-bitowy VNI (`0`..`16 777 215`), dając operatorom chmur i korporacjom miliony odizolowanych segmentów.'
        },
        {
          term: 'Globalny VNI w fabryce vs lokalny VLAN na przełączniku',
          detail: 'W fabryce VXLAN EVPN wspólną walutą w sieci jest **VNI** (`VNI 10010` oznacza warstwę Web najemcy A na każdym Leaf). Lokalne **VLAN ID** łączą jedynie porty hostów z VNI wewnątrz danego Leaf (`vlan 10 -> vn-segment 10010` na Leaf-1 lub `vlan 50 -> vn-segment 10010` na Leaf-2).'
        },
        {
          term: 'Znaczenie VLAN per port (`port-local vlan`)',
          detail: 'Jeśli dwóch klientów na *tym samym* przełączniku Leaf wysyła tag 802.1Q VLAN 100 na różnych portach fizycznych, **translacja VLAN (`switchport vlan mapping`)** w NX-OS tłumaczy Eth1/1 VLAN 100 -> wewnętrzny VLAN 2001 (`VNI 10100`), a Eth1/2 VLAN 100 -> wewnętrzny VLAN 2002 (`VNI 20100`).'
        },
        {
          term: 'Sprzętowe tablice ASIC vs teoretyczny limit 16M',
          detail: 'Choć nagłówek VXLAN ma 24 bity (16M VNI), żaden pojedynczy układ ASIC Leaf nie obsłuży 16M lokalnych SVI naraz. Nexus 9300-FX3 skaluje się zwykle do ~2000–4000 lokalnych VNI na przełącznik, podczas gdy *cała fabryka* przekracza 4094 unikalnych VNI na setkach przełączników Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Mapowanie VLAN per port na osobne globalne VNI',
          detail:
            'Rozdzielenie VLAN-to-VNI ASCII:\n```\nCustomer A (Port Eth1/1, Tag 100) --vlan mapping 100->2001--> [VNI 10100] ==>\nCustomer B (Port Eth1/2, Tag 100) --vlan mapping 100->2002--> [VNI 20100] ==>\n  (Same wire tag 100 on both ports, zero cross-talk in fabric!)\n  Note: Keep internal VLANs 3968-4094 free (NX-OS system reserved range).\n```'
        },
        {
          title: 'Deterministyczna konwencja numeracji VLAN-to-VNI',
          detail:
            'Większość przedsiębiorstw stosuje przewidywalną formułę `L2VNI = 10000 + VLAN_ID` (VLAN 25 -> VNI 10025) oraz `L3VNI = 50000 + VRF_ID`, dopóki liczba segmentów nie przekracza 4000, przechodząc na bloki VNI per najemca (`100000+`) dopiero przy translacji per port lub wielopodowym ponownym użyciu VLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed użyciem `switchport vlan mapping` na Nexus 9000 Cloud Scale sprawdź wsparcie sprzętowe (`9300-EX/FX/FX2/FX3/GX`) i pilnuj, aby zarezerwowane systemowe VLAN-y (`3968–4094`) nigdy nie były mapowane jako wewnętrzne VLAN-y. W parze vPC powiązania VLAN-to-VNI muszą być identyczne na obu węzłach.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz `checkpoint pre-vlan-vni-map` i sprawdź `show system internal vlan` przed zmianą `vn-segment` lub `switchport vlan mapping`. Zmiana `vn-segment` na aktywnym VLAN-ie na chwilę przerywa mostkowanie; wycofaj przez `rollback running-config checkpoint pre-vlan-vni-map`.'
        }
      ],
      cliTitles: [
        'Standardowe mapowanie 1:1 VLAN-to-VNI vs translacja VLAN per port w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt powiązań VLAN-to-VNI, zarezerwowanych VLAN-ów i limitów sprzętowych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vlan vn-segment` wypisuje `2001 -> 10100` oraz `2002 -> 20100`, `show interface Ethernet1/1 vlan mapping` potwierdza translację wejściowego tagu `100` na `2001`, a `show system vlan reserved` pokazuje nienaruszony zakres `3968–4094`.',
      comparisonTable: {
        title: 'Architektura IEEE 802.1Q VLAN vs 24-bitowy VXLAN VNI',
        headers: ['Parametr', 'IEEE 802.1Q VLAN', 'VXLAN VNI (VNID)'],
        rows: [
          ['Szerokość w nagłówku', '12 bitów (`4096` łącznie; `~3967` użytecznych w NX-OS)', '24 bity (`16 777 216` segmentów łącznie)'],
          ['Zakres znaczenia', 'Globalny w STP; lokalny per przełącznik/port w VXLAN', 'Ściśle globalny w całej fabryce VTEP'],
          ['Nakładające się ID', 'Niemożliwe na współdzielonych trunkach L2', 'Wspierane przez `switchport vlan mapping` na Leaf'],
          ['Wąskie gardło sprzętowe', 'Instancje STP + globalna tabela VLAN (~4K)', 'Liczba lokalnych BD/SVI na Leaf (~2K–4K), w fabryce >4K']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch klienta B na `Eth1/2` VLAN 100 ginie po włączeniu `switchport vlan mapping 100 2002`',
          causes: [
            'Inżynier zapomniał dopisać przetłumaczonego wewnętrznego VLAN-u `2002` w `switchport trunk allowed vlan 2002` (pozostało `100`).',
            'Brak `switchport vlan mapping enable` na interfejsie fizycznym lub port-channel.'
          ],
          resolution: [
            'Sprawdź `show interface Ethernet1/2 vlan mapping` oraz `show interface Ethernet1/2 trunk`.',
            'Upewnij się, że `switchport trunk allowed vlan` przepuszcza *przetłumaczony* wewnętrzny VLAN (`2002`), a nie zewnętrzny tag klienta (`100`).'
          ]
        },
        {
          symptom: 'Ruch vPC między przełącznikami Leaf zawodzi dla jednego VLAN-u po rozszerzeniu przestrzeni VNI',
          causes: [
            'Leaf-1 zmapował VLAN 2001 na VNI `10100`, a partner vPC Leaf-2 na VNI `10101` (lub pominął `vn-segment`).',
            'Kontrola spójności vPC blokuje port lub cicho odrzuca niezgodną kapsułkowaną ramkę.'
          ],
          resolution: [
            'Uruchom `show vlan vn-segment` oraz `show vpc consistency-parameters vlans` na obu węzłach vPC.',
            'Ujednolić identyczne wartości `vn-segment` na obu przełącznikach Leaf vPC dla wszystkich współdzielonych VLAN-ów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Ile użytecznych segmentów obsługuje VXLAN w porównaniu do IEEE 802.1Q i gdzie dokładnie znajduje się ten 24-bitowy identyfikator?',
          a: 'B1-B2: VXLAN obsługuje 16 milionów segmentów przez 24-bitowy VNI wobec 4094 VLAN-ów w 12-bitowym 802.1Q. Szczegóły Senior: 24-bitowy VNI zajmuje bajty 4–6 w 8-bajtowym nagłówku VXLAN (`0` do `16 777 215`), przełamując barierę 4094 VLAN-ów na trunkach Ethernet. Pytanie uzupełniające: Jaki zakres VLAN NX-OS rezerwuje domyślnie do celów wewnętrznych? VLAN-y `3968–4094`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli dwa Leaf przypisują różne lokalne identyfikatory VLAN (`VLAN 10` na Leaf-1, `VLAN 50` na Leaf-2) do tego samego `vn-segment 10010`, czy maszyny VM będą rozmawiać?',
          a: 'B1-B2: Tak, ponieważ wewnętrzny tag 802.1Q jest zdejmowany przed kapsułkowaniem VXLAN i przez fabrykę wędruje wyłącznie VNI. Szczegóły Senior: Wejściowy Leaf-1 zdejmuje lokalny VLAN 10, kapsułkuje w `VNI 10010`, a wyjściowy Leaf-2 mapuje `VNI 10010` na własną lokalną domenę `VLAN 50`. Lokalne VLAN ID muszą zgadzać się jedynie między parą vPC obsługującą hosty dual-homed. Pytanie uzupełniające: Dlaczego firmy i tak utrzymują spójne mapowanie VLAN-to-VNI na wszystkich Leaf? Dla prostoty operacyjnej i czytelności automatyzacji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dostawca kolokacji obsługuje 6000 sieci klientów na 100 przełącznikach Nexus Leaf, mimo że pojedynczy układ ASIC Leaf mieści tylko ~3000 lokalnych VNI. Czy to poprawne?',
          a: 'B1-B2: Tak, bo nie każdy Leaf gości wszystkich klientów naraz, więc liczba VNI w fabryce może przekroczyć limit jednego przełącznika. Szczegóły Senior: Każdy Leaf powołuje wyłącznie te VNI (`member vni`), których najemcy są fizycznie wpięci do jego szafy, mieszcząc się poniżej ~2K–4K lokalnych BD w ASIC, podczas gdy cała fabryka i Spine RR obsługują 6000+ VNI. Pytanie uzupełniające: Jaka funkcja BGP oszczędza pamięć Leaf przed obcymi trasami? Filtrowanie Route Target (`retain route-target all` wyłączone na Leaf; automatyczne filtrowanie RT).',
          difficulty: 'Senior'
        },
        {
          q: 'Na jednym Nexus 93180YC-FX3 dwóch najemców podłączonych do osobnych portów wymaga tagu 802.1Q VLAN 100. Opisz dokładnie mechanikę translacji w NX-OS i pułapki.',
          a: 'B1-B2: Użyj translacji VLAN per port (`switchport vlan mapping`), aby zamienić zewnętrzny tag 100 na dwa unikalne wewnętrzne VLAN-y w osobnych VNI. Szczegóły Senior: Włącz `switchport vlan mapping enable` oraz zmapuj `100 -> 2001` (`VNI 10100`) na `Eth1/1` i `100 -> 2002` (`VNI 20100`) na `Eth1/2`, pilnując aby `trunk allowed vlan` dopuszczał **wewnętrzne** VLAN-y (`2001`, `2002`). Pułapka: jeśli `Eth1/1` należy do vPC, oba przełączniki vPC muszą mieć identyczne mapowanie i wewnętrzny VLAN. Pytanie uzupełniające: Czy translacja zużywa dodatkowy TCAM? Tak, wpisy w tablicy translacji VLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Translacja nakładających się VLAN-ów 100 klientów na osobne globalne VNI',
        objectives: [
          'Skonfigurować translację VLAN per port w NX-OS',
          'Potwierdzić, że globalna skala VNI wykracza poza limit 4094 VLAN na wielu przełącznikach Leaf'
        ],
        steps: [
          'Skonfiguruj VLAN 2001 (`vn-segment 10100`) oraz VLAN 2002 (`vn-segment 20100`) na Leaf-1.',
          'Włącz `switchport vlan mapping` na dwóch portach trunk, aby zewnętrzny tag `100` mapował się na `2001` na `Eth1/1` i na `2002` na `Eth1/2`.',
          'Sprawdź wynik `show vlan vn-segment` i wyjaśnij, dlaczego Leaf-2 może przypisać port `Eth1/5` z VLAN `100` bezpośrednio do `vlan 100 -> vn-segment 10100` bez użycia VLAN `2001`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. evpn5d2b-arch-network-virt-tenancy
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-network-virt-tenancy',
    {
      title: 'Віртуалізація мережі та мультитенантність: ізоляція L2VNI/L3VNI і моделі сегментації',
      designBrief:
        'Побудуйте наскрізну мультитенантну сегментацію VXLAN EVPN на базі VRF, L3VNI, Route Target, перекритих просторів RFC 1918 та контрольованої маршрутизації через міжмережевий екран на Border Leaf.',
      overview:
        'До появи VXLAN EVPN сувора мультитенантна ізоляція L2 і L3 вимагала **VRF-Lite** — виснажливого налаштування окремих підінтерфейсів і протоколів маршрутизації на кожному транзитному вузлі. **Віртуалізація мережі** у VXLAN EVPN згортає наскрізний VRF-Lite до крайового розгортання: Spine лишаються нейтральними до клієнтів, а кожен орендар отримує власний **VRF**, окремий **L3VNI** для L3-ізоляції, приватні **L2VNI** та BGP **Route Target (RT)**, що дозволяють одночасно використовувати однакові підмережі `10.0.0.0/8` RFC 1918 без конфліктів.',
      keyConcepts: [
        {
          term: 'Крайова мультитенантність проти покрокового VRF-Lite',
          detail: 'У VRF-Lite додавання одного клієнта вимагало правок на кожному комутаторі доступу, агрегації та ядра. У VXLAN EVPN VRF і L3VNI створюються виключно на тих Leaf, де підключений цей орендар (плюс Border Leaf).'
        },
        {
          term: 'Підтримка перекритих IP RFC 1918 через RD + L3VNI',
          detail: 'Орендарі `CORP-PROD` і `ACQUISITION-LAB` можуть водночас мати `10.20.10.0/24`. Кожен VRF додає унікальний **Route Distinguisher (RD)** (`rd auto`) у MP-BGP EVPN і загортає пакети в окремі **L3VNI** (`50001` проти `50002`), повністю розводячи control і data plane.'
        },
        {
          term: 'Моделі корпоративної сегментації: Макро проти Мікро',
          detail: '**Макросегментація** ізолює середовища (`PROD`, `PCI-CDE`, `DEV`, `DMZ`) в окремі EVPN Tenant VRF із проходженням між-VRF трафіку через зовнішній NGFW на Border Leaf. **Мікросегментація** обмежує потоки *всередині* одного VRF/VLAN через VACL, SGT або розподілені фаєрволи гіпервізорів.'
        },
        {
          term: 'Витік маршрутів через Route Target проти інспекції фаєрволом',
          detail: 'BGP EVPN дозволяє прямий обмін маршрутами між VRF (`route-target import/export`) для спільних сервісів (DNS/AD), але регульовані зони (`PCI`, `OT`) забороняють прямий витік і спрямовують міжклієнтський трафік через stateful NGFW на Border Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Мультитенантні перекриті IP та петля перевірки NGFW на Border Leaf',
          detail:
            'ASCII-модель мультитенантної ізоляції:\n```\n  [Tenant-A: 10.20.10.0/24]  --L3VNI 50001-->  [Border Leaf] ---> VRF-A Sub-If ---> [NGFW]\n                                                                                       |\n  [Tenant-B: 10.20.10.0/24]  <--L3VNI 50002--  [Border Leaf] <--- VRF-B Sub-If <-------+\n  (Overlapping IPs coexist safely; inter-tenant traffic inspected by stateful NGFW)\n```'
        },
        {
          title: 'Автоматична проти явної інженерії RD / Route Target',
          detail:
            'Директиви NX-OS `rd auto` та `route-target both auto evpn` генерують RD (`BGP-RID:VRF-ID`) і RT (`AS:VNI`). У багато-AS eBGP андерлеї, де ASN різний на кожному Leaf, `auto` для RT породжує розбіжні RT, тому слід явно задавати спільний RT (`65000:50001`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте прямий витік маршрутів між двома VRF (`import map` / спільний `route-target`), які містять перекриті підмережі RFC 1918 (`10.20.0.0/16`), і не обходьте політику NGFW для регульованого PCI/HIPAA VRF. Перекритий витік маршрутів спричиняє тихе перехоплення трафіку між орендарями.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Створіть `checkpoint pre-tenant-onboard` до додавання нових Route Target чи політик витоку VRF. Якщо у `show ip route vrf <name>` зʼявилися небажані чужі префікси, видаліть `route-target import` або відкотіться через `rollback running-config checkpoint pre-tenant-onboard`.'
        }
      ],
      cliTitles: [
        'Розгортання двох ізольованих орендарів із перекритими підмережами у NX-OS 10.4(x) (Simulated evidence)',
        'Аудит ізоляції клієнтських VRF, RD та імпортованих маршрутів EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf TENANT-A` і `TENANT-B` тримають `10.20.10.0/24` ізольовано у власних апаратних таблицях VRF, а `show bgp l2vpn evpn` розрізняє перекриті префікси унікальними RD та окремими Route Target (`65000:50001` проти `65000:50002`).',
      troubleshooting: [
        {
          symptom: 'У багато-AS eBGP EVPN фабриці ВМ орендаря Tenant-A на Leaf-1 не бачать ВМ Tenant-A на Leaf-2 через L3VNI 50001',
          causes: [
            'Використано `route-target both auto evpn`, який формує RT із локального ASN кожного Leaf (`65101:50001` проти `65102:50001`), блокуючи імпорт.',
            'На eBGP-сесіях Spine відсутня команда `retain route-target all`.'
          ],
          resolution: [
            'Замініть `route-target both auto evpn` на явний спільний RT, наприклад `route-target both 65000:50001 evpn`.',
            'Додайте `retain route-target all` під `address-family l2vpn evpn` на сесіях Spine.'
          ]
        },
        {
          symptom: 'Префікси спільного сервісу VRF-SHARED несподівано просочилися в ізольований VRF-PCI після правки Route Target',
          causes: [
            'Занадто широкий `import` route-map не містив `prefix-list`, затягнувши всі маршрути `VRF-SHARED`, включно з `0.0.0.0/0`.',
            'Зворотний симетричний RT не був узгоджений, створивши асиметричний обхід.'
          ],
          resolution: [
            'Перевірте `show ip route vrf VRF-PCI` і `show bgp ipv4 unicast vrf VRF-PCI` для виявлення зайвих префіксів.',
            'Обмежте `import map` суворим `prefix-list` або приберіть VRF-витік, спрямувавши між-VRF потоки через stateful фаєрвол на Border Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому VXLAN EVPN масштабує мультитенантність значно краще, ніж традиційний VRF-Lite у дата-центрі?',
          a: 'B1-B2: VRF-Lite вимагає налаштовувати кожного орендаря на кожному транзитному комутаторі, тоді як EVPN конфігурує орендарів лише на крайових Leaf із хостами. Деталі Senior: VRF-Lite змушує піднімати 802.1Q підінтерфейси та окремі OSPF/BGP-сесії по всій висоті дерева. EVPN віртуалізує VRF усередині L3VNI поверх спільного андерлею, лишаючи Spine абсолютно вільними від клієнтських VRF. Уточнення: Які вузли знають про новий VRF, якщо клієнт підключений лише до стійок 3 і 9? Тільки Leaf-3, Leaf-9 та Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як два корпоративні орендарі можуть одночасно використовувати ідентичну підмережу `10.20.10.0/24` в одній фабриці VXLAN EVPN без конфлікту IP?',
          a: 'B1-B2: Унікальні Route Distinguisher розділяють маршрути в BGP, а окремі L3VNI ізолюють пакети в мережі. Деталі Senior: У control plane кожен VRF додає 8-байтний **Route Distinguisher (RD)**, створюючи різні VPN-EVPN NLRI, які імпортуються за різними Route Target. У data plane пакети інкапсулюються в різні 24-бітні L3VNI (`50001` проти `50002`). Уточнення: Як обом орендарям звернутися до одного спільного фаєрвола? Фаєрвол виконує NAT або підключає окремі VRF підінтерфейси.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `route-target both auto evpn` не працює в багато-AS eBGP EVPN фабриці і яке детерміноване виправлення потрібно?',
          a: 'B1-B2: `auto` формує Route Target із локального номера BGP AS кожного Leaf, тому різні ASN дають несумісні RT. Деталі Senior: В iBGP (один AS `65001`) `auto` утворює однаковий `65001:<VNI>` скрізь. В eBGP, де Leaf-1 має AS `65101`, а Leaf-2 — AS `65102`, виходять `65101:50001` проти `65102:50001`, і маршрути не імпортуються. Рішення — явно прописати `route-target both 65000:<VNI> evpn`. Уточнення: Чи ламається також `rd auto` в eBGP? Ні, RD якраз і має бути унікальним на кожен VTEP (`RID:VRF-ID`).',
          difficulty: 'Senior'
        },
        {
          q: 'Коли компанія вимагає мікросегментації всередині одного VXLAN VRF, чому самих L3VNI VRF недостатньо для ізоляції трафіку всередині VLAN?',
          a: 'B1-B2: VRF ізолюють лише трафік між різними доменами маршрутизації L3, а не між двома ВМ в одному VLAN/L2VNI. Деталі Senior: Трафік усередині одного L2VNI комутується на L2 напряму без входу в маршрутизатор L3VNI VRF. Для zero-trust ізоляції всередині L2VNI потрібні Leaf VACL/RACL, Private VLAN, TrustSec SGT (на сумісних платформах) або розподілені фаєрволи гіпервізора/хоста (NSX/Cilium). Уточнення: Який ризик у масового застосування VACL на Leaf? Вичерпання вхідних ACL-зрізів TCAM на Nexus 9300.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання перекритих підмереж RFC 1918 у двох EVPN-орендарях',
        objectives: [
          'Створити ідентичні підмережі `10.20.10.0/24` у `TENANT-A` та `TENANT-B`',
          'Перевірити унікальність RD та повну ізоляцію VRF у MP-BGP EVPN'
        ],
        steps: [
          'Налаштуйте `TENANT-A` (`L3VNI 50001`) та `TENANT-B` (`L3VNI 50002`) з явними Route Target `65000:50001` і `65000:50002`.',
          'Призначте Anycast Gateway `10.20.10.1/24` інтерфейсам VLAN 10 (`TENANT-A`) та VLAN 20 (`TENANT-B`).',
          'Перегляньте `show bgp l2vpn evpn` і переконайтеся, що обидва хост-маршрути `10.20.10.10/32` співіснують у таблицях Spine із різними RD і RT.'
        ]
      }
    },
    {
      title: 'Wirtualizacja sieci i wielodostępność: izolacja L2VNI/L3VNI oraz modele segmentacji korporacyjnej',
      designBrief:
        'Zaprojektuj kompleksową segmentację wielodostępną VXLAN EVPN z użyciem VRF, L3VNI, Route Targetów, nakładających się przestrzeni RFC 1918 oraz kontrolowanego styku z firewallem na Border Leaf.',
      overview:
        'Przed erą VXLAN EVPN osiągnięcie ścisłej izolacji L2 i L3 między najemcami wymagało **VRF-Lite** — żmudnego konfigurowania osobnych podinterfejsów i sąsiedztw routingu na każdym skoku sieci. **Wirtualizacja sieci** nad VXLAN EVPN redukuje wieloskokowe VRF-Lite do brzegów fabryki: przełączniki Spine pozostają w pełni neutralne wobec najemców, a każdy najemca otrzymuje prywatny **VRF**, dedykowany **L3VNI** do izolacji trasowanej, prywatne **L2VNI** i **Route Targety (RT)** obsługujące nakładające się podsieci `10.0.0.0/8` RFC 1918 bez kolizji.',
      keyConcepts: [
        {
          term: 'Brzegowa wielodostępność vs wieloskokowy VRF-Lite',
          detail: 'W VRF-Lite dodanie nowego najemcy wymagało konfiguracji każdego przełącznika dostępu, agregacji i rdzenia nowymi podinterfejsami oraz sesjami OSPF/BGP. W VXLAN EVPN VRF i L3VNI powołuje się wyłącznie na przełącznikach Leaf obsługujących danego najemcę (plus Border Leaf).'
        },
        {
          term: 'Obsługa nakładających się IP RFC 1918 przez RD + L3VNI',
          detail: 'Najemcy `CORP-PROD` oraz `ACQUISITION-LAB` mogą używać `10.20.10.0/24` jednocześnie. Każdy VRF najemcy stosuje unikalny **Route Distinguisher (RD)** (`rd auto`) w MP-BGP EVPN i kapsułkuje pakiety w różne **L3VNI** (`50001` vs `50002`), rozdzielając płaszczyzny sterowania i danych.'
        },
        {
          term: 'Korporacyjne modele segmentacji: Makro vs Mikro',
          detail: '**Makrosegmentacja** rozdziela środowiska (`PROD`, `PCI-CDE`, `DEV`, `DMZ`) do odizolowanych VRF EVPN, kierując ruch między nimi przez zewnętrzny NGFW na Border Leaf. **Mikrosegmentacja** filtruje ruch *wewnątrz* jednego VRF/VLAN przez VACL, znaczniki SGT lub firewalle hiperwizora/eBPF.'
        },
        {
          term: 'Wyciek tras Route Target vs granica inspekcji Firewalla',
          detail: 'Choć BGP EVPN umożliwia bezpośrednie przenikanie tras między VRF (`route-target import/export`) dla usług wspólnych (DNS/AD), strefy regulowane (`PCI`, `OT`) zakazują bezpośredniego wycieku i wymuszają przejście przez stanowy firewall na podinterfejsach Border Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Nakładające się adresy IP wielu najemców i pętla NGFW na Border Leaf',
          detail:
            'Model izolacji wielodostępnej ASCII:\n```\n  [Tenant-A: 10.20.10.0/24]  --L3VNI 50001-->  [Border Leaf] ---> VRF-A Sub-If ---> [NGFW]\n                                                                                       |\n  [Tenant-B: 10.20.10.0/24]  <--L3VNI 50002--  [Border Leaf] <--- VRF-B Sub-If <-------+\n  (Overlapping IPs coexist safely; inter-tenant traffic inspected by stateful NGFW)\n```'
        },
        {
          title: 'Automatyczne vs jawne projektowanie RD / Route Target',
          detail:
            'Polecenia NX-OS `rd auto` i `route-target both auto evpn` generują unikalne RD (`BGP-RID:VRF-ID`) i RT (`AS:VNI`). W underlay wielo-AS eBGP, gdzie ASN różni się per Leaf, automatyczne RT tworzą rozbieżne wartości, dlatego w eBGP należy jawnie ustawiać wspólne RT (`65000:50001`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj bezpośredniego wycieku tras między dwoma VRF (`import map` / wspólny `route-target`), które mają nakładające się podsieci RFC 1918 (`10.20.0.0/16`), i nigdy nie omijaj polityki firewalla na Border Leaf dla regulowanego VRF PCI/HIPAA. Kolizja tras powoduje ciche przejęcie ruchu między najemcami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz `checkpoint pre-tenant-onboard` przed dodaniem nowych Route Targetów lub reguł wycieku VRF. Jeśli w `show ip route vrf <name>` pojawią się niepożądane prefiksy, usuń błędny `route-target import` lub wycofaj przez `rollback running-config checkpoint pre-tenant-onboard`.'
        }
      ],
      cliTitles: [
        'Uruchomienie dwóch odizolowanych najemców z nakładającymi się podsieciami w NX-OS 10.4(x) (Simulated evidence)',
        'Audyt izolacji VRF najemców, RD oraz zaimportowanych tras EVPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf TENANT-A` oraz `TENANT-B` utrzymują `10.20.10.0/24` w osobnych sprzętowych tablicach VRF, a `show bgp l2vpn evpn` odróżnia nakładające się prefiksy unikalnymi RD i osobnymi Route Targetami (`65000:50001` vs `65000:50002`).',
      troubleshooting: [
        {
          symptom: 'W wielo-AS fabryce eBGP EVPN maszyny VM Tenant-A na Leaf-1 nie osiągają VM Tenant-A na Leaf-2 po L3VNI 50001',
          causes: [
            'Konfiguracja użyła `route-target both auto evpn`, co wylicza RT z lokalnego BGP ASN każdego Leaf (`65101:50001` vs `65102:50001`), blokując import.',
            'Sesje eBGP EVPN na Spine nie mają ustawionego `retain route-target all`.'
          ],
          resolution: [
            'Zamień `route-target both auto evpn` na jawny wspólny RT w całej fabryce, np. `route-target both 65000:50001 evpn`.',
            'Dodaj `retain route-target all` pod `address-family l2vpn evpn` na sesjach eBGP na Spine.'
          ]
        },
        {
          symptom: 'Prefiksy usług wspólnych VRF-SHARED wyciekły przypadkiem do odizolowanego VRF-PCI po edycji Route Target',
          causes: [
            'Zbyt szeroki `import` route-map nie zawierał filtra `prefix-list`, importując wszystkie trasy z `VRF-SHARED`, w tym `0.0.0.0/0`.',
            'Pominięto symetryczny zwrotny RT po drugiej stronie, tworząc asymetryczne obejście.'
          ],
          resolution: [
            'Sprawdź `show ip route vrf VRF-PCI` i `show bgp ipv4 unicast vrf VRF-PCI`, aby wykryć nadmiarowe prefiksy.',
            'Zastosuj ścisły `prefix-list` w `import map` albo usuń wyciek VRF i kieruj ruch między VRF przez stanowy firewall na Border Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego VXLAN EVPN skaluje wielodostępność znacznie lepiej niż tradycyjny VRF-Lite w centrum danych?',
          a: 'B1-B2: VRF-Lite wymaga konfiguracji każdego najemcy na każdym skoku przełącznika, podczas gdy EVPN konfiguruje najemców tylko na brzegowych Leaf z hostami. Szczegóły Senior: VRF-Lite wymusza podinterfejsy 802.1Q i osobne sesje OSPF/BGP na każdym skoku. EVPN wirtualizuje VRF-y w L3VNI nad wspólnym underlayem, zostawiając Spine całkowicie nieświadome VRF-ów najemców. Pytanie uzupełniające: Które przełączniki wiedzą o nowym VRF, gdy najemca jest tylko w szafie 3 i 9? Wyłącznie Leaf-3, Leaf-9 oraz Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak dwóch najemców korporacyjnych może używać identycznej podsieci `10.20.10.0/24` w jednej fabryce VXLAN EVPN bez konfliktów IP?',
          a: 'B1-B2: Unikalne Route Distinguisher rozdzielają trasy w BGP, a różne L3VNI izolują pakiety w sieci. Szczegóły Senior: W płaszczyźnie sterowania każdy VRF dokleja 8-bajtowy **Route Distinguisher (RD)** tworząc osobne NLRI VPN-EVPN importowane osobnymi Route Targetami. W płaszczyźnie danych pakiety lecą w różnych 24-bitowych L3VNI (`50001` vs `50002`). Pytanie uzupełniające: Jak obaj najemcy mogą korzystać ze wspólnego firewalla? Firewall wykonuje NAT lub przyjmuje osobne podinterfejsy VRF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `route-target both auto evpn` zawodzi w wielo-AS fabryce eBGP EVPN i jaka jest deterministyczna poprawka?',
          a: 'B1-B2: `auto` wylicza Route Target z lokalnego numeru BGP AS każdego Leaf, więc różne ASN dają niezgodne RT. Szczegóły Senior: W iBGP (jeden AS `65001`) `auto` tworzy wszędzie `65001:<VNI>`. W wielo-AS eBGP, gdzie Leaf-1 ma AS `65101`, a Leaf-2 AS `65102`, powstają `65101:50001` vs `65102:50001` i trasy nie są importowane. Rozwiązanie: jawnie skonfigurować `route-target both 65000:<VNI> evpn`. Pytanie uzupełniające: Czy `rd auto` również psuje się w eBGP? Nie — RD wręcz ma być unikalny na każdy VTEP (`RID:VRF-ID`).',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy firma żąda mikrosegmentacji wewnątrz jednego VXLAN VRF, dlaczego same VRF L3VNI nie wystarczą do izolacji ruchu w obrębie jednego VLAN-u?',
          a: 'B1-B2: VRF izolują wyłącznie ruch między różnymi domenami routingu L3, a nie między dwiema VM w tym samym VLAN/L2VNI. Szczegóły Senior: Ruch wewnątrz jednego L2VNI jest mostkowany bezpośrednio na L2 bez wchodzenia do routera L3VNI VRF. Wymuszenie izolacji zero-trust w L2VNI wymaga VACL/RACL na Leaf, Private VLAN, Cisco SGT (na wspieranych platformach) lub rozproszonych firewalli hiperwizora/hosta (NSX/Cilium). Pytanie uzupełniające: Jakie jest ryzyko masowych VACL na Leaf? Wyczerpanie wycinków TCAM dla wejściowych ACL na Nexus 9300.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie nakładających się podsieci RFC 1918 dla dwóch najemców EVPN',
        objectives: [
          'Uruchomić identyczne podsieci `10.20.10.0/24` w `TENANT-A` i `TENANT-B`',
          'Zweryfikować unikalność RD oraz izolację VRF w MP-BGP EVPN'
        ],
        steps: [
          'Utwórz `TENANT-A` (`L3VNI 50001`) oraz `TENANT-B` (`L3VNI 50002`) z jawnymi Route Targetami `65000:50001` i `65000:50002`.',
          'Przypisz bramy Anycast Gateway `10.20.10.1/24` do VLAN 10 (`TENANT-A`) oraz VLAN 20 (`TENANT-B`).',
          'Sprawdź `show bgp l2vpn evpn` i potwierdź, że oba wpisy `10.20.10.10/32` współistnieją w tablicach BGP na Spine z różnymi RD i RT bez nadpisywania się.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. evpn5d2b-arch-failure-domains
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-failure-domains',
    {
      title: 'Домени відмови фабрики: Spine, Leaf, пари vPC/ESI, поди живлення та локалізація збоїв',
      designBrief:
        'Проаналізуйте домени відмови N-1 на рівні обладнання, control plane та електроживлення через Spine RR, Border Leaf, vPC Anycast VTEP і пари EVPN ESI для усунення єдиних точок відмови.',
      overview:
        'Побудова відмовостійкої фабрики VXLAN EVPN вимагає картографування кожного **домену відмови** — точного радіуса впливу при згорянні трансивера, збої процесу, перезавантаженні BGP Route Reflector чи знеструмленні шини PDU. На відміну від монолітних ядер, правильна фабрика Spine-Leaf обмежує кожен збій: втрата одного **Spine** забирає лише `1/N` смуги аплінків; втрата одного **Leaf** у парі vPC або ESI-MH не зачіпає двопідключених серверів; а рознесення **Border Leaf** і **BGP Route Reflector** по різних групах живлення виключає скорельовані падіння.',
      keyConcepts: [
        {
          term: 'Домен відмови Spine (Data Plane проти RR Control Plane)',
          detail: 'У 4-Spine фабриці втрата Spine-1 забирає лише `25%` бісекційної смуги з субсекундною перебудовою ECMP. Проте якщо Spine-1 тримав єдиний **Route Reflector (RR)**, уся фабрика втратить оновлення MAC/IP — тому обовʼязкові мінімум **два резервні Spine RR**.'
        },
        {
          term: 'Домен відмови пари Leaf (vPC Anycast VTEP проти EVPN ESI-MH)',
          detail: 'Однопідключені сервери втрачають мережу при перезавантаженні свого Leaf. Сервери з подвійним підключенням до **пари vPC Leaf** або **EVPN Multihoming (ESI-MH)** переживають повну втрату одного Leaf без простою, якщо на комутаторі не лишилося критичних **orphan-портів**.'
        },
        {
          term: 'Домен відмови Border Leaf (вузьке місце North-South)',
          detail: 'Оскільки Spine не мають зовнішньої маршрутизації, весь трафік WAN, Інтернету й фаєрволів виходить через **Border Leaf**. Розміщення обох Border Leaf в одній стійці чи на одному ДБЖ/PDU перетворює локальний збій живлення на повну ізоляцію ЦОД.'
        },
        {
          term: 'Ізоляція збоїв між подами / залами (Multi-Pod)',
          detail: 'Великі фабрики (>64–128 Leaf) або розподілені зали ділять домени відмови на **поди** чи **майданчики** через **EVPN Multi-Site** Border Gateway (BGW). Тоді BUM-флуд, BGP-шторм чи помилка OSPF у Поді A зупиняється на межі BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця радіусів відмови для ролей фабрики',
          detail:
            'ASCII-мапа ізоляції відмов:\n```\n[Pod/Power Feed A]                       [Pod/Power Feed B]\n  Spine-1 (RR-1)      Spine-3              Spine-2 (RR-2)      Spine-4\n  Border-Leaf-1       Leaf-1A ==vPC== Leaf-1B              Border-Leaf-2\n    (PDU-A)           (PDU-A)         (PDU-B)                (PDU-B)\n  *Loss of PDU-A leaves RR-2, Spine-2/4, Leaf-1B, and Border-Leaf-2 100% operational*\n```'
        },
        {
          title: 'Ризик розщеплення vPC Peer-Link і Peer-Keepalive (Split-Brain)',
          detail:
            'На парах vPC Anycast VTEP **peer-keepalive** ОБОВʼЯЗКОВО має йти окремою позасмуговою мережею керування або виділеним L3-шляхом — ніколи через peer-link! Одночасна втрата peer-link і keepalive змушує обидва Leaf оголосити себе Primary VTEP з однаковим Anycast VTEP (`Loopback1`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не підключайте обидва BGP EVPN Route Reflector до одного ДБЖ, не прокладайте vPC peer-keepalive через peer-link і не залишайте лише один Border Leaf для виходу North-South. Уникайте помилкового `vpc orphan-port suspend` на серверах, які не підозрюють про одноканальне підключення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед виведенням Spine, Border Leaf чи vPC-вузла на оновлення NX-OS 10.4(x) застосовуйте плавний дренаж BGP/IGP (`system mode maintenance` GIR або `isolate`), контролюйте нульові втрати через `show bgp l2vpn evpn summary` і майте резервний `checkpoint`.'
        }
      ],
      cliTitles: [
        'Налаштування режиму плавного дренажу Graceful Insertion & Removal (GIR) у NX-OS (Simulated evidence)',
        'Аудит резервних Route Reflector, Border Leaf та стану двопідключення vPC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` підтверджує піринг кожного Leaf мінімум із двома Spine RR, `show vpc orphan-ports` підсвічує нерезервовані порти, а `system mode maintenance` плавно ізолює вузол через OSPF max-metric + BGP g-shut без blackholing.',
      comparisonTable: {
        title: 'Порівняння радіуса ураження компонентів фабрики VXLAN EVPN',
        headers: ['Відмовлений компонент', 'Без резервування', 'Інженерний дизайн N-1', 'Очікуваний вплив при правильному проєктуванні'],
        rows: [
          ['Один комутатор Spine', '100% міжстійковий збій при 1 Spine', '4+ Spine та 2+ Spine RR', 'Втрата 1/N смуги; 0 розірваних сесій BGP'],
          ['Комутатор Leaf (ToR)', 'Уся стійка серверів недоступна', 'Пара vPC Leaf або EVPN ESI-MH + 2 NIC', 'Нульовий простій серверів; субсекундний LACP/EVPN'],
          ['Комутатор Border Leaf', 'Утрата всього WAN/Internet/FW', '2+ Border Leaf на різних PDU/стійках', 'Субсекундне перемикання ECMP/BGP для North-South'],
          ['Збій софту Route Reflector', 'Замороження нових маршрутів фабрики', '2–3 незалежні Spine RR у різних подах живлення', 'Живі RR підтримують 100% EVPN control plane'],
          ['Увесь зал ЦОД / Под', 'Поширення L2/L3-штормів на всі зали', 'EVPN Multi-Site BGW на кожен зал', 'Збої BUM та IGP повністю локалізовані в одному залі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Двопідключений сервер vPC втрачає 50% трафіку при перезавантаженні Leaf-1A попри активний LACP на Leaf-1B',
          causes: [
            'Раніше відмовив або був зламаний vPC peer-link, і Leaf-1A/Leaf-1B працювали несинхронно.',
            'NIC сервера налаштована як active/standby без LACP або один порт потрапив у `show vpc orphan-ports`.'
          ],
          resolution: [
            'Перед обслуговуванням переконайтеся, що `show vpc brief` показує `peer-link status: up` і `keepalive status: peer is alive`.',
            'Виконайте `show vpc orphan-ports` і переконайтеся, що жоден критичний сервер не сидить на одиночному порту.'
          ]
        },
        {
          symptom: 'Втрата міжстійкового трафіку на 15–30 секунд при витягуванні оптики на Spine під час робіт',
          causes: [
            'Оптику витягли фізично без активації `system mode maintenance` або без BFD.',
            'OSPF/BGP чекали спливання dead-таймера, бо через оптичний транспорт лінк не одразу зняв carrier.'
          ],
          resolution: [
            'Увімкніть `bfd` на всіх лінках Spine-Leaf і BGP-сесіях для субсекундного виявлення навіть через DWDM/патч-панелі.',
            'Завжди виконуйте `system mode maintenance` (GIR) перед перезавантаженням чи вимкненням вузла фабрики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому фабрика VXLAN EVPN завжди повинна мати щонайменше два Spine BGP Route Reflector, навіть якщо один Spine легко витримує навантаження CPU?',
          a: 'B1-B2: Втрата єдиного Route Reflector заморожує вивчення нових MAC/IP ВМ та оновлення мобільності по всій фабриці. Деталі Senior: Хоча чинні записи FIB ще можуть працювати, будь-який vMotion, запуск контейнера або перезавантаження Leaf не зійдуться без живого RR. Два (або три) RR на різних лініях живлення утримують EVPN control plane під час відмови чи оновлення Spine. Уточнення: Чи повинні Spine RR мати піринг між собою? Так, або працювати як надлишковий кластер RR з унікальними Cluster-ID.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається в парі vPC Anycast VTEP, якщо падає vPC peer-link, поки позасмуговий peer-keepalive залишається живим?',
          a: 'B1-B2: Комутатор vPC Secondary блокує свої порти vPC і вимикає Anycast VTEP, щоб Primary безконфліктно забирав увесь трафік. Деталі Senior: Оскільки keepalive підтверджує, що Primary живий, Secondary запобігає split-brain, припиняючи анонс спільного Anycast VTEP (`Loopback1`) і зупиняючи порти vPC, перенаправляючи двопідключені сервери через Primary. Уточнення: Що станеться, якщо *першим* впаде keepalive, а *потім* peer-link? Обидва вузли увійдуть у split-brain із однаковим Anycast VTEP!',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як NX-OS Graceful Insertion and Removal (GIR) зменшує втрату пакетів порівняно з прямою командою `reload` на Spine?',
          a: 'B1-B2: GIR завчасно сигналізує сусідам перестати слати трафік на вузол *до* того, як упадуть лінки чи зупиняться процеси. Деталі Senior: `system mode maintenance` автоматично застосовує OSPF max-metric (`isolate`) та BGP graceful-shutdown (`g-shut` / зниження local-pref), даючи кожному Leaf час плавно перевести ECMP на вцілілі Spine до перезавантаження. Уточнення: Як повернути вузол у стрій після оновлення? `no system mode maintenance`.',
          difficulty: 'Senior'
        },
        {
          q: 'Підприємство хоче розтягнути одну 2-рівневу EVPN-фабрику через темне волокно між двома будівлями за 15 км. Чому варто наполягати на EVPN Multi-Site?',
          a: 'B1-B2: Розтягнута фабрика ділить кожен збій IGP, BUM-шторм і проблему Route Reflector на обидві будівлі одразу. Деталі Senior: Єдина розтягнута фабрика робить будівлю A вразливою до нестабільності IGP будівлі B, мультикаст-флуду й часткових втрат темного волокна. **EVPN Multi-Site** термінує локальний андерлей, BUM і RR усередині кожної будівлі на резервних **Border Gateway (BGW)**, обмежуючи катастрофічні збої одним майданчиком. Уточнення: Що забезпечує безпетльове пересилання Multi-Site DCI? BGW Anycast VIP та вибір Designated Forwarder.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит радіусів відмови та тренування плавного дренажу GIR',
        objectives: [
          'Перевірити резервування Route Reflector, Border Leaf та orphan-портів vPC',
          'Виконати безвтратне виведення Spine/Leaf через GIR maintenance drain'
        ],
        steps: [
          'Перевірте топологію Leaf і підтвердьте подвійні BGP EVPN сесії до `Spine-1 (RR-1)` та `Spine-2 (RR-2)`.',
          'Виконайте `show vpc orphan-ports` на парі vPC Leaf і зафіксуйте хости з ризиком відмови одного комутатора.',
          'Налаштуйте `maintenance profile` з `isolate` для OSPF і BGP, активуйте `system mode maintenance` та переконайтеся в плавному дренажі трафіку.'
        ]
      }
    },
    {
      title: 'Domeny awarii fabryki: Spine, Leaf, pary vPC/ESI, pody zasilania i ograniczanie zasięgu usterek',
      designBrief:
        'Przeanalizuj domeny awarii N-1 sprzętu, płaszczyzny sterowania i zasilania przez Spine RR, Border Leaf, vPC Anycast VTEP i pary EVPN ESI, aby wyeliminować pojedyncze punkty awarii.',
      overview:
        'Projektowanie odpornej fabryki VXLAN EVPN wymaga zmapowania każdej **domeny awarii** — dokładnego promienia rażenia pojedynczej awarii wkładki optycznej, paniki jądra, restartu BGP Route Reflector czy zaniku PDU. W przeciwieństwie do monolitycznych rdzeni, dobrze zaprojektowana fabryka Spine-Leaf ogranicza każdą usterkę: utrata jednego **Spine** odbiera tylko `1/N` pasma uplinków; utrata jednego **Leaf** w parze vPC lub ESI-MH nie przerywa pracy serwerów dual-homed; a rozdzielenie **Border Leaf** oraz **BGP Route Reflector** między niezależne tory zasilania zapobiega awariom skorelowanym.',
      keyConcepts: [
        {
          term: 'Domena awarii Spine (Data Plane vs RR Control Plane)',
          detail: 'W fabryce z 4 Spine utrata Spine-1 odbiera tylko `25%` pasma bisekcyjnego przy subsekundowej rekonwergencji ECMP. Jeśli jednak Spine-1 utrzymywał jedyny **BGP EVPN Route Reflector (RR)**, cała fabryka traci aktualizacje MAC/IP — stąd obowiązkowe są minimum **dwa redundantne Spine RR**.'
        },
        {
          term: 'Domena awarii pary Leaf (vPC Anycast VTEP vs EVPN ESI-MH)',
          detail: 'Hosty single-homed tracą łączność przy restarcie swojego Leaf. Serwery dual-homed wpięte do **pary vPC Leaf** lub **EVPN Multihoming (ESI-MH)** przetrwają pełną utratę jednego Leaf w czasie subsekundowym, o ile na przełączniku nie ma krytycznych **portów orphan**.'
        },
        {
          term: 'Domena awarii Border Leaf (wąskie gardło North-South)',
          detail: 'Ponieważ Spine unikają zewnętrznego stanu routingu, cały ruch WAN, Internetu i firewalli wychodzi przez **Border Leaf**. Umieszczenie obu Border Leaf w tej samej szafie lub na jednym UPS/PDU zmienia lokalną usterkę zasilania w pełną izolację Data Center.'
        },
        {
          term: 'Izolacja usterek między podami / salami (Multi-Pod)',
          detail: 'Bardzo duże fabryki (>64–128 Leaf) lub wielohalowe centra danych dzielą domeny awarii na **Pody** lub **Lokalizacje** spięte przez **EVPN Multi-Site** Border Gateways (BGW). Burza BUM, sztorm BGP czy błąd OSPF w Podzie A zatrzymuje się czysto na granicy BGW.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz promienia rażenia awarii w rolach fabryki',
          detail:
            'Mapa izolacji usterek ASCII:\n```\n[Pod/Power Feed A]                       [Pod/Power Feed B]\n  Spine-1 (RR-1)      Spine-3              Spine-2 (RR-2)      Spine-4\n  Border-Leaf-1       Leaf-1A ==vPC== Leaf-1B              Border-Leaf-2\n    (PDU-A)           (PDU-A)         (PDU-B)                (PDU-B)\n  *Loss of PDU-A leaves RR-2, Spine-2/4, Leaf-1B, and Border-Leaf-2 100% operational*\n```'
        },
        {
          title: 'Ryzyko split-brain przy vPC Peer-Link i Peer-Keepalive',
          detail:
            'Na parach vPC Anycast VTEP **peer-keepalive** MUSI biec osobną siecią OOB lub dedykowaną ścieżką L3 — nigdy przez peer-link! Jednoczesna utrata peer-link i keepalive powoduje, że oba przełączniki Leaf obejmują rolę Primary VTEP i rozgłaszają identyczny Anycast VTEP IP (`Loopback1`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie podłączaj obu BGP EVPN Route Reflector do tego samego toru UPS, nie prowadź vPC peer-keepalive przez peer-link i nie wdrażaj tylko jednego Border Leaf dla wyjścia North-South. Unikaj też błędnej konfiguracji `vpc orphan-port suspend` na hostach nieświadomych pojedynczego podłączenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed wyłączeniem Spine, Border Leaf lub węzła vPC na aktualizację NX-OS 10.4(x) wykonaj płynne drenowanie BGP (`system mode maintenance` GIR lub `isolate`), zweryfikuj brak utraty sesji w `show bgp l2vpn evpn summary` i zachowaj `checkpoint` z obrazem powrotnym.'
        }
      ],
      cliTitles: [
        'Konfiguracja trybu utrzymaniowego Graceful Insertion & Removal (GIR) w NX-OS (Simulated evidence)',
        'Audyt redundantnych Route Reflector, Border Leaf oraz stanu dual-homed vPC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` potwierdza peering każdego Leaf z co najmniej dwoma Spine RR, `show vpc orphan-ports` wskazuje niechronione hosty single-homed, a `system mode maintenance` czysto izoluje węzeł przez OSPF max-metric + BGP g-shut bez blackholingu.',
      comparisonTable: {
        title: 'Porównanie promienia rażenia w komponentach fabryki VXLAN EVPN',
        headers: ['Awaryjny komponent', 'Brak redundancji', 'Projekt N-1', 'Oczekiwany skutek przy poprawnym projekcie'],
        rows: [
          ['Pojedynczy przełącznik Spine', '100% awarii między szafami przy 1 Spine', '4+ Spine + 2+ Spine RR', 'Utrata 1/N pasma; 0 zerwanych sesji BGP'],
          ['Przełącznik Leaf (Host ToR)', 'Wszystkie serwery w szafie offline', 'Para vPC Leaf lub EVPN ESI-MH + 2 NIC', 'Zero przestoju serwerów; subsekundowe przełączenie'],
          ['Przełącznik Border Leaf', 'Utrata całego WAN/Internet/FW', '2+ Border Leaf na osobnych PDU/szafach', 'Subsekundowe przełączenie ECMP/BGP North-South'],
          ['Błąd oprogramowania RR', 'Zamrożenie nowych tras fabryki', '2–3 niezależne Spine RR (różne zasilanie)', 'Ocalałe RR podtrzymują 100% EVPN control plane'],
          ['Cała hala DC / Pod', 'Propagacja burz L2/L3 między halami', 'EVPN Multi-Site BGW na każdą halę', 'Awarie BUM i IGP ściśle zamknięte w jednej hali']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer dual-homed vPC traci 50% ruchu przy restarcie Leaf-1A mimo aktywnego LACP na Leaf-1B',
          causes: [
            'Peer-link vPC uległ awarii wcześniej lub był źle skonfigurowany, zostawiając Leaf-1A i Leaf-1B rozsynchronizowane.',
            'Karta NIC serwera używa trybu active/standby bez LACP lub jeden port figuruje w `show vpc orphan-ports`.'
          ],
          resolution: [
            'Przed pracami sprawdź, że `show vpc brief` zwraca `peer-link status: up` i `keepalive status: peer is alive`.',
            'Uruchom `show vpc orphan-ports` i upewnij się, że żaden krytyczny serwer nie wisi na pojedynczym porcie.'
          ]
        },
        {
          symptom: 'Blackholing ruchu między szafami na 15–30 sekund po wyciągnięciu światłowodu ze Spine w trakcie prac',
          causes: [
            'Inżynier odłączył fizyczną optykę bez wcześniejszego `system mode maintenance` ani włączonego BFD.',
            'OSPF/BGP czekały na wygaśnięcie dead-timera, ponieważ łącze przez sprzęt optyczny nie zdjęło od razu nośnej.'
          ],
          resolution: [
            'Włącz `bfd` na wszystkich łączach P2P Spine-Leaf i sesjach BGP dla subsekundowej detekcji nawet przez DWDM/patchpanele.',
            'Zawsze wykonuj `system mode maintenance` (GIR) przed restartem lub odpięciem węzła fabryki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego fabryka VXLAN EVPN zawsze musi wdrażać minimum dwa Spine BGP Route Reflector, nawet jeśli jeden Spine bez trudu obsługuje CPU?',
          a: 'B1-B2: Utrata jedynego Route Reflector zamraża naukę nowych MAC/IP maszyn VM i aktualizacje mobilności w całej fabryce. Szczegóły Senior: Choć istniejące wpisy FIB mogą działać chwilę dalej, każdy vMotion, nowy kontener czy restart Leaf nie zbiegną się bez aktywnego RR. Dwa (lub trzy) RR na osobnych torach zasilania utrzymują EVPN przez każdą awarię lub aktualizację Spine. Pytanie uzupełniające: Czy Spine RR powinny mieć peering ze sobą? Tak, lub pracować jako redundantny klaster RR z unikalnymi Cluster-ID.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się w parze vPC Anycast VTEP, gdy padnie vPC peer-link, podczas gdy pozapasmowy peer-keepalive pozostaje żywy?',
          a: 'B1-B2: Przełącznik vPC Secondary zawiesza swoje porty vPC i wyłącza Anycast VTEP, aby Primary przejął cały ruch bez konfliktu. Szczegóły Senior: Ponieważ keepalive potwierdza, że Primary żyje, Secondary unika split-brain, wyłączając swoje łącza vPC oraz Anycast VTEP (`Loopback1`) i kierując serwery dual-homed wyłącznie przez Primary. Pytanie uzupełniające: Co się stanie, jeśli *najpierw* padnie keepalive, a *potem* peer-link? Oba przełączniki wejdą w split-brain, rozgłaszając identyczny Anycast VTEP!',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób NX-OS Graceful Insertion and Removal (GIR) ogranicza straty pakietów względem bezpośredniego `reload` na przełączniku Spine?',
          a: 'B1-B2: GIR grzecznie sygnalizuje sąsiadom, aby przestali wysyłać ruch *zanim* spadną łącza lub zatrzymają się procesy. Szczegóły Senior: `system mode maintenance` automatycznie włącza OSPF max-metric (`isolate`) oraz BGP graceful-shutdown (`g-shut` / obniżenie local-pref), pozwalając każdemu Leaf płynnie przenieść ścieżki ECMP na ocalałe Spine przed restartem. Pytanie uzupełniające: Jak przywrócić przełącznik po aktualizacji? `no system mode maintenance`.',
          difficulty: 'Senior'
        },
        {
          q: 'Przedsiębiorstwo chce rozciągnąć jedną 2-warstwową fabrykę EVPN po ciemnym włóknie między dwoma budynkami oddalonymi o 15 km. Dlaczego należy nalegać na EVPN Multi-Site?',
          a: 'B1-B2: Rozciągnięcie jednej fabryki między budynkami współdzieli każdą awarię IGP, burzę BUM i problem Route Reflector na oba obiekty naraz. Szczegóły Senior: Jedna rozciągnięta fabryka naraża Budynek A na niestabilność IGP Budynku B, zalewanie multicastem BUM i awarie łączy DCI. **EVPN Multi-Site** zamyka lokalne underlaye, domeny BUM i RR wewnątrz każdego budynku na redundantnych **Border Gateway (BGW)**, ograniczając poważne awarie do jednej lokalizacji. Pytanie uzupełniające: Co zapewnia bezpętlowe przekazywanie Multi-Site DCI? BGW Anycast VIP oraz elekcja Designated Forwarder.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt promienia rażenia awarii i ćwiczenie płynnego drenowania GIR',
        objectives: [
          'Zweryfikować redundancję Route Reflector, Border Leaf i portów orphan vPC',
          'Przeprowadzić bezstratne drenowanie utrzymaniowe GIR na Spine lub Leaf'
        ],
        steps: [
          'Zbadaj topologię Leaf i potwierdź podwójne sesje BGP EVPN do `Spine-1 (RR-1)` i `Spine-2 (RR-2)`.',
          'Uruchom `show vpc orphan-ports` na parze vPC Leaf i udokumentuj hosty narażone na awarię pojedynczego przełącznika.',
          'Skonfiguruj `maintenance profile` z `isolate` dla OSPF i BGP, aktywuj `system mode maintenance` i potwierdź płynne zejście ruchu przed wyłączeniem.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. evpn5d2b-arch-campus-sda-vs-evpn
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-campus-sda-vs-evpn',
    {
      title: 'Кампусна проти дата-центрової фабрики: Cisco SD-Access (LISP + VXLAN-GPO) проти Nexus BGP EVPN',
      designBrief:
        'Спростуйте хибне уявлення, ніби спільна інкапсуляція VXLAN робить Cisco SD-Access і Nexus EVPN сумісними; зіставте LISP Pub/Sub + VXLAN-GPO (SGT) із MP-BGP EVPN.',
      overview:
        'Поширена архітектурна помилка виникає, коли інженери бачать інкапсуляцію **VXLAN** як у **Cisco SD-Access (Catalyst 9000 Кампус)**, так і в **Cisco Nexus 9000 (ЦОД)** і вважають їх взаємозамінними. Насправді спільний VXLAN у площині даних **не** означає тотожну площину керування чи однаковий формат заголовка! SD-Access поєднує IS-IS андерлей із **LISP (RFC 6830)** і **VXLAN-GPO (Group Policy Option)**, що несе 16-бітні **Scalable Group Tags (SGT)** для 802.1X-ідентифікації, тоді як Nexus 9000 застосовує **MP-BGP EVPN** та чистий RFC 7348 **L2VNI/L3VNI**.',
      keyConcepts: [
        {
          term: 'LISP Control Plane (SD-Access) проти MP-BGP EVPN (Nexus ЦОД)',
          detail: 'Кампусний **SD-Access** працює через **LISP** (Edge-вузли реєструють EID IP/MAC на Map-Server/Map-Resolver, підтягуючи маршрути за запитом або LISP Pub/Sub). **Nexus ЦОД** використовує **MP-BGP EVPN**, проактивно розсилаючи всі Type-2/Type-5 маршрути через Spine RR.'
        },
        {
          term: 'VXLAN-GPO (поле SGT) проти стандартного RFC 7348 VXLAN',
          detail: 'SD-Access записує 16-бітний **Scalable Group Tag (SGT)** та біти політики в зарезервовані поля прапорців заголовка VXLAN-GPO (порт UDP `4789` із бітом GPO `0x80`). Стандартний Nexus 9000 EVPN використовує чистий RFC 7348 (`0x08`) і маршрутизує суворо за VNI + VRF.'
        },
        {
          term: 'Цілі проєктування: ідентичність користувачів і NAC проти серверної пропускної здатності',
          detail: 'Кампусна фабрика вирішує питання **хто** підключається (802.1X/ISE, PoE Wi-Fi AP, SGT-мікросегментація для 10 000 мобільних працівників). Фабрика ЦОД вирішує задачу **масштабу і швидкості** (сервери без 802.1X, vPC/ESI, Anycast Gateway, 100G/400G сховища).'
        },
        {
          term: 'Чому пряме стикування VXLAN між Кампусом і ЦОД неможливе',
          detail: 'Тунель LISP/VXLAN-GPO з SD-Access не можна термінувати на Nexus 9000 `interface nve1`. Обидві фабрики **мусять** зустрічатися на своїх **межових вузлах** (SD-Access Border <-> Nexus Border Leaf) через чистий IPv4/VRF-Lite або eBGP, опціонально передаючи SGT через SXP або inline TrustSec CMD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Межовий стик між кампусом SD-Access та ЦОД Nexus EVPN',
          detail:
            'ASCII-схема взаємодії двох фабрик:\n```\n[Catalyst 9300 Edge] ===(VXLAN-GPO + SGT + LISP)===> [Cat 9500 SDA Border]\n                                                             |\n                                            (VRF-Lite / eBGP + SXP or Inline CMD)\n                                                             |\n[Nexus 9300 Leaf]   <===(RFC 7348 VXLAN + MP-BGP EVPN)== [Nexus Border Leaf]\n  *NO direct VXLAN tunnel crosses between Catalyst SDA and Nexus EVPN!*\n```'
        },
        {
          title: 'Динаміка масштабування Pull-моделі (LISP) проти Push-моделі (EVPN)',
          detail:
            'Кампусні комутатори доступу (Catalyst 9200/9300) мають менший TCAM і не потребують знати всі 100 000 кінцевих точок кампусу наперед — LISP Map-Cache підтягує лише активні розмови. Nexus 9000 Cloud Scale ASIC утримують сотні тисяч маршрутів, тому BGP EVPN проактивно пушить таблиці без затримки першого пакета.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не налаштовуйте BGP EVPN піринг напряму від Catalyst 9500 SD-Access Border до Spine Route Reflector Nexus 9000, очікуючи спільних VXLAN-тунелів, і не підключайте Catalyst 9300 як VXLAN-вузол до Nexus NVE. Несумісні прапорці VXLAN-GPO та відсутня реєстрація LISP EID призводять до негайного скидання пакетів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час інтеграції кампусних VRF (`VN` у Catalyst Center) з клієнтськими VRF на Nexus Border Leaf піднімайте окремий VRF-Lite eBGP піринг для кожної Virtual Network із чіткими `prefix-list` та `as-path` фільтрами. Фіксуйте `checkpoint pre-campus-handoff` для безпечного відкату.'
        }
      ],
      cliTitles: [
        'Чистий VRF-Lite eBGP стик на Nexus Border Leaf до кампусного SD-Access Border (Simulated evidence)',
        'Перевірка трансляції EVPN-to-VRF-Lite маршрутів на Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast vrf TENANT-A summary` підтверджує чисту IPv4 eBGP суміжність (`172.16.250.2`) до Catalyst SD-Access Border, а Nexus Border Leaf автоматично ре-оригінує отримані кампусні префікси як маршрути EVPN Type-5 у `l2vpn evpn`.',
      comparisonTable: {
        title: 'Cisco SD-Access (Кампус) проти Cisco Nexus VXLAN BGP EVPN (ЦОД)',
        headers: ['Архітектурний вимір', 'Cisco SD-Access (Catalyst 9000)', 'Nexus VXLAN BGP EVPN (Nexus 9000)'],
        rows: [
          ['Протокол Control Plane', 'LISP (RFC 6830) Map-Server / Pub-Sub', 'MP-BGP EVPN (RFC 7432 / RFC 8365)'],
          ['Заголовок Data Plane', 'VXLAN-GPO (несе 16-бітний SGT + VNI)', 'Стандартний RFC 7348 VXLAN (L2VNI / L3VNI)'],
          ['Модель заповнення маршрутів', 'За запитом Pull / Pub-Sub (економія Edge TCAM)', 'Проактивний Push на всі VTEP через Spine RR'],
          ['Автоматизація андерлею', 'IS-IS через Catalyst Center (LAN Automation)', 'OSPF / IS-IS / eBGP (CLI, Ansible або NDFC)'],
          ['Ідентифікація та сегментація', 'ISE 802.1X + SGT (Макро VN + Мікро SGT)', 'VRF орендарів + L2VNI/L3VNI + Border NGFW'],
          ['Типовий міжфабричний стик', 'VRF-Lite eBGP / Fusion Router на Border', 'VRF-Lite eBGP / DCI BGW на Border Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі кампусу SD-Access не досягають серверів ЦОД після підключення Catalyst 9500 Border напряму до Nexus Spine',
          causes: [
            'Межу SD-Access Border помилково увімкнули в Nexus Spine замість Nexus Border Leaf, порушивши безстановість Spine.',
            'Спроба налаштувати прямий VXLAN-тунель між IOS-XE і NX-OS NVE.'
          ],
          resolution: [
            'Перепідключіть стик Кампус–ЦОД виключно на виділені **Nexus Border Leaf**.',
            'Термінуйте VXLAN-GPO на Catalyst Border, а VXLAN EVPN на Nexus Border Leaf, зʼєднавши їх чистими VRF-Lite eBGP підінтерфейсами.'
          ]
        },
        {
          symptom: 'Nexus Border Leaf вивчає кампусні префікси через eBGP VRF-Lite, але обчислювальні Leaf у ЦОД їх не отримують',
          causes: [
            'На Border Leaf пропущено `advertise l2vpn evpn` під `router bgp -> vrf TENANT-A -> address-family ipv4 unicast`.',
            'Не налаштовані `import`/`export` Route Target EVPN на Border Leaf.'
          ],
          resolution: [
            'Перевірте наявність `advertise l2vpn evpn` у `vrf TENANT-A -> address-family ipv4 unicast` на Border Leaf.',
            'Виконайте `show bgp l2vpn evpn` на Border Leaf та переконайтеся у створенні Type-5 префіксів для кампусних підмереж.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'І Cisco SD-Access, і фабрики Nexus ЦОД використовують інкапсуляцію VXLAN. Чому вони не можуть утворювати прямі VXLAN-тунелі між собою?',
          a: 'B1-B2: Вони мають несумісні площини керування (LISP проти BGP EVPN) та різні розширення заголовка VXLAN (VXLAN-GPO з SGT проти стандартного RFC 7348). Деталі Senior: SD-Access спирається на реєстрацію LISP EID і вбудовує 16-бітні TrustSec SGT у VXLAN-GPO, тоді як Nexus EVPN обмінюється BGP Type-2/3/5 маршрутами в чистому VXLAN без бітів GPO. Тому кожна фабрика закриває тунелі на своєму Border і стикується через VRF-Lite IP-маршрутизацію. Уточнення: Як передати політику SGT з Кампусу до ЦОД? Через Cisco ISE SXP або inline TrustSec CMD на межовому лінку.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Cisco SD-Access використовує pull/pub-sub модель LISP, тоді як Nexus EVPN використовує push-модель BGP?',
          a: 'B1-B2: Кампусні комутатори доступу мають менші таблиці пересилання, а Nexus у ЦОД тримають повний стан фабрики для миттєвої доступності серверів. Деталі Senior: Кампус може мати 50 000 мобільних ноутбуків на сотнях 1G/mGig комутаторів; LISP кешує лише активні потоки. У ЦОД Cloud Scale ASIC утримують сотні тисяч записів, а BGP EVPN пушить маршрути наперед, прибираючи затримку першого пакета LISP. Уточнення: Яке покращення прискорило LISP на Catalyst 9000? LISP Pub/Sub (Publish/Subscribe).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо компанія вже експлуатує BGP EVPN у дата-центрі, чому більшість архітекторів не розгортає BGP EVPN на поверхові комутатори кампусу?',
          a: 'B1-B2: Кампусні шафи доступу потребують PoE, бездротової інтеграції та 802.1X/SGT політики на користувача, а не VRF/Anycast-GW масштабу ЦОД. Деталі Senior: Хоча Catalyst 9000 підтримує BGP EVPN в IOS-XE, масова автоматизація 802.1X/ISE SGT мікросегментації, інтеграція з контролерами Wi-Fi (Fabric-Enabled Wireless) і роумінг тисяч користувачів нативно реалізовані через SD-Access LISP + VXLAN-GPO у Catalyst Center. Уточнення: Що відбувається на межі, коли кампусна VN передається у клієнтський VRF ЦОД? 802.1Q VRF-Lite + eBGP перекладає між доменами.',
          difficulty: 'Senior'
        },
        {
          q: 'Простежте шлях пакета від автентифікованого через 802.1X ноутбука (`VLAN 100`, `SGT 10`) на Catalyst 9300 SD-Access Edge до серверної ВМ (`VNI 10020`, `TENANT-A`) на Nexus 93180YC-FX3.',
          a: 'B1-B2: Пакет іде через VXLAN-GPO до Catalyst Border, перетинає чистий VRF-Lite лінк до Nexus Border Leaf і прямує через EVPN VXLAN до Compute Leaf. Деталі Senior: Cat9300 інкапсулює кадр у VXLAN-GPO (`VNID` + `SGT 10`) до Cat9500 Border; Cat9500 знімає VXLAN-GPO, передає через VRF-Lite eBGP до Nexus Border Leaf (опціонально з SXP/CMD). Nexus Border Leaf транслює префікс через EVPN Type-5 (`L3VNI 50001`), інкапсулює в RFC 7348 VXLAN до Compute Leaf і доставляє ВМ. Уточнення: Де зазвичай застосовується правило для `SGT 10`? На Campus Border, DC NGFW або через SXP на Nexus ACL.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування межового переходу з кампусу SD-Access у ЦОД EVPN',
        objectives: [
          'Відрізнити VXLAN-GPO + LISP від RFC 7348 VXLAN + MP-BGP EVPN',
          'Налаштувати ре-оригінацію EVPN Type-5 на Nexus Border Leaf для кампусних префіксів'
        ],
        steps: [
          'Вивчіть специфікацію заголовка VXLAN-GPO і знайдіть зарезервований біт (`G-bit`) та 16-бітне поле SGT, відсутні в стандартному RFC 7348 VXLAN.',
          'Налаштуйте підінтерфейс VRF-Lite (`Eth1/40.100`) на Nexus Border Leaf із eBGP-пірингом до умовного Catalyst Border.',
          'Увімкніть `advertise l2vpn evpn` під IPv4 AF цього VRF і перевірте появу маршрутів Type-5 у напрямку Spine RR.'
        ]
      }
    },
    {
      title: 'Fabryka kampusowa vs DC: Cisco SD-Access (LISP + VXLAN-GPO) vs Nexus VXLAN BGP EVPN',
      designBrief:
        'Obal mit, że wspólne kapsułkowanie VXLAN czyni Cisco SD-Access i Nexus EVPN wymiennymi; porównaj LISP Pub/Sub + VXLAN-GPO (SGT) z MP-BGP EVPN.',
      overview:
        'Klasyczna pułapka architektoniczna pojawia się, gdy inżynierowie zauważą kapsułkowanie **VXLAN** zarówno w **Cisco SD-Access (Catalyst 9000 Kampus)**, jak i w **Cisco Nexus 9000 (Data Center)** i uznają je za zgodne. W rzeczywistości sam VXLAN w płaszczyźnie danych **nie** oznacza wspólnej płaszczyzny sterowania ani identycznego nagłówka! SD-Access łączy underlay IS-IS z płaszczyzną **LISP (RFC 6830)** i **VXLAN-GPO (Group Policy Option)** przenoszącym 16-bitowe znaczniki **SGT** z 802.1X — podczas gdy Nexus 9000 stosuje **MP-BGP EVPN** i czysty RFC 7348 **L2VNI/L3VNI**.',
      keyConcepts: [
        {
          term: 'LISP Control Plane (SD-Access) vs MP-BGP EVPN (Nexus DC)',
          detail: 'Kampusowy **SD-Access** działa na **LISP** (węzły Edge rejestrują EID IP/MAC w Map-Server/Map-Resolver, pobierając trasy na żądanie lub przez LISP Pub/Sub). **Nexus DC** używa **MP-BGP EVPN**, proaktywnie wypychając wszystkie trasy Type-2/Type-5 przez Spine RR.'
        },
        {
          term: 'VXLAN-GPO (pole SGT) vs standardowy RFC 7348 VXLAN',
          detail: 'SD-Access wpisuje 16-bitowy **Scalable Group Tag (SGT)** i bity polityki w zarezerwowane flagi nagłówka VXLAN-GPO (port UDP `4789` z bitem GPO `0x80`). Standardowy Nexus 9000 EVPN używa czystego RFC 7348 (`0x08`) i trasuje wyłącznie po VNI + VRF.'
        },
        {
          term: 'Cele projektowe: tożsamość użytkownika i NAC vs przepustowość serwerów',
          detail: 'Fabryka kampusowa rozwiązuje problem **kto** się wpina (802.1X/ISE, PoE Wi-Fi AP, mikrosegmentacja SGT dla 10 000 mobilnych pracowników). Fabryka DC rozwiązuje **skalę i szybkość** (serwery bez 802.1X, vPC/ESI, bramy Anycast, macierze 100G/400G).'
        },
        {
          term: 'Dlaczego bezpośrednie zszywanie VXLAN między Kampusem a DC zawodzi',
          detail: 'Nie można zakończyć tunelu LISP/VXLAN-GPO z SD-Access na interfejsie `interface nve1` przełącznika Nexus 9000. Obie fabryki **muszą** stykać się na swoich **granicach (Borders)** (SD-Access Border <-> Nexus Border Leaf) przez czysty IPv4 VRF-Lite lub eBGP, opcjonalnie przekazując SGT przez SXP lub inline TrustSec CMD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Styk graniczny między kampusem SD-Access a DC Nexus EVPN',
          detail:
            'Połączenie dwóch fabryk ASCII:\n```\n[Catalyst 9300 Edge] ===(VXLAN-GPO + SGT + LISP)===> [Cat 9500 SDA Border]\n                                                             |\n                                            (VRF-Lite / eBGP + SXP or Inline CMD)\n                                                             |\n[Nexus 9300 Leaf]   <===(RFC 7348 VXLAN + MP-BGP EVPN)== [Nexus Border Leaf]\n  *NO direct VXLAN tunnel crosses between Catalyst SDA and Nexus EVPN!*\n```'
        },
        {
          title: 'Dynamika skalowania: model Pull (LISP) vs model Push (EVPN)',
          detail:
            'Przełączniki dostępowe kampusu (Catalyst 9200/9300) mają płytsze tablice TCAM i nie potrzebują znać od razu wszystkich 100 000 punktów końcowych kampusu; LISP Map-Cache pobiera trasy tylko dla aktywnych rozmów. Układy Nexus 9000 Cloud Scale ASIC mieszczą setki tysięcy tras, więc BGP EVPN wypycha pełną osiągalność z góry bez opóźnienia pierwszego pakietu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zestawiaj sesji BGP EVPN bezpośrednio z Catalyst 9500 SD-Access Border do Spine Route Reflector Nexus 9000 oczekując wspólnych tuneli VXLAN i nie wpinaj Catalyst 9300 bezpośrednio do NVE Nexus. Niezgodne flagi VXLAN-GPO oraz brak rejestracji LISP EID powodują natychmiastowe odrzucanie pakietów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Łącząc kampusowe VRF (`VN` w Catalyst Center) z VRF najemców na Nexus Border Leaf, uruchamiaj osobny peering VRF-Lite eBGP dla każdej Virtual Network za ścisłym filtrem `prefix-list` oraz `as-path`. Wykonaj `checkpoint pre-campus-handoff`, aby bezpiecznie wycofać zmiany.'
        }
      ],
      cliTitles: [
        'Czysty styk VRF-Lite eBGP na Nexus Border Leaf z Catalyst SD-Access Border (Simulated evidence)',
        'Weryfikacja translacji tras EVPN-to-VRF-Lite na Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast vrf TENANT-A summary` potwierdza czyste sąsiedztwo IPv4 eBGP (`172.16.250.2`) do Catalyst SD-Access Border, a Nexus Border Leaf automatycznie re-oryginuje odebrane prefiksy kampusowe jako trasy EVPN Type-5 do `l2vpn evpn`.',
      comparisonTable: {
        title: 'Cisco SD-Access (Kampus) vs Cisco Nexus VXLAN BGP EVPN (Data Center)',
        headers: ['Wymiar architektoniczny', 'Cisco SD-Access (Catalyst 9000)', 'Nexus VXLAN BGP EVPN (Nexus 9000)'],
        rows: [
          ['Protokół Control Plane', 'LISP (RFC 6830) Map-Server / Pub-Sub', 'MP-BGP EVPN (RFC 7432 / RFC 8365)'],
          ['Nagłówek Data Plane', 'VXLAN-GPO (przenosi 16-bitowy SGT + VNI)', 'Standardowy RFC 7348 VXLAN (L2VNI / L3VNI)'],
          ['Model wypełniania tras', 'Na żądanie Pull / Pub-Sub (oszczędza Edge TCAM)', 'Proaktywny Push na wszystkie VTEP przez Spine RR'],
          ['Automatyzacja underlay', 'IS-IS przez Catalyst Center (LAN Automation)', 'OSPF / IS-IS / eBGP (CLI, Ansible lub NDFC)'],
          ['Tożsamość i segmentacja', 'ISE 802.1X + SGT (Makro VN + Mikro SGT)', 'VRF najemców + L2VNI/L3VNI + Border Firewalls'],
          ['Typowy styk między fabrykami', 'VRF-Lite eBGP / Fusion Router na Border', 'VRF-Lite eBGP / DCI BGW na Border Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy kampusu SD-Access nie osiągają serwerów DC po wpięciu Catalyst 9500 Border prosto w Nexus Spine',
          causes: [
            'Architekt podłączył SD-Access Border do Nexus Spine zamiast do Nexus Border Leaf, łamiąc bezstanowość Spine.',
            'Próba zestawienia bezpośredniego tunelu VXLAN między IOS-XE i NX-OS NVE.'
          ],
          resolution: [
            'Przepnij porty połączeniowe Kampus–DC na dedykowane przełączniki **Nexus Border Leaf**.',
            'Zakończ VXLAN-GPO na Catalyst Border, a VXLAN EVPN na Nexus Border Leaf, łącząc je czystym VRF-Lite eBGP na podinterfejsach.'
          ]
        },
        {
          symptom: 'Nexus Border Leaf uczy się prefiksów kampusowych po eBGP VRF-Lite, ale zdalne Compute Leaf w DC ich nie dostają',
          causes: [
            'Na Border Leaf brakuje `advertise l2vpn evpn` pod `router bgp -> vrf TENANT-A -> address-family ipv4 unicast`.',
            'Brak odpowiednich Route Targetów `import`/`export` EVPN w definicji VRF na Border Leaf.'
          ],
          resolution: [
            'Upewnij się, że `advertise l2vpn evpn` jest obecne pod `vrf TENANT-A -> address-family ipv4 unicast` na Border Leaf.',
            'Sprawdź `show bgp l2vpn evpn` na Border Leaf i potwierdź generowanie tras Type-5 dla podsieci kampusowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Zarówno Cisco SD-Access, jak i fabryki Nexus DC używają kapsułkowania VXLAN. Dlaczego nie mogą tworzyć bezpośrednich tuneli VXLAN między sobą?',
          a: 'B1-B2: Używają niekompatybilnych płaszczyzn sterowania (LISP vs BGP EVPN) oraz różnych rozszerzeń nagłówka VXLAN (VXLAN-GPO z SGT vs standardowy RFC 7348). Szczegóły Senior: SD-Access opiera się na rejestracji LISP EID i przenosi 16-bitowe znaczniki TrustSec SGT w nagłówku VXLAN-GPO, podczas gdy Nexus EVPN wymienia trasy BGP Type-2/3/5 w czystym VXLAN bez bitów GPO. Każda fabryka musi więc zakończyć własne tunele na swoim Border i połączyć się trasowaniem IP VRF-Lite. Pytanie uzupełniające: Jak przenieść politykę SGT z Kampusu do DC? Przez Cisco ISE SXP lub inline TrustSec CMD na styku granicznym.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Cisco SD-Access preferuje model pull/pub-sub LISP, a Nexus EVPN wybiera model push BGP?',
          a: 'B1-B2: Przełączniki dostępu kampusu mają mniejsze tablice przekazywania, podczas gdy przełączniki Nexus DC przechowują pełny stan fabryki dla natychmiastowej łączności serwerów. Szczegóły Senior: Kampus może mieć 50 000 mobilnych laptopów na setkach małych przełączników 1G/mGig; LISP buforuje tylko aktywne konwersacje. W DC układy Cloud Scale ASIC mieszczą setki tysięcy wpisów MAC/IP, więc BGP EVPN wypycha trasy z wyprzedzeniem bez opóźnienia pierwszego pakietu LISP. Pytanie uzupełniające: Jaka funkcja przyspieszyła LISP w Catalyst 9000? LISP Pub/Sub (Publish/Subscribe).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Skoro firma ma już BGP EVPN w centrum danych, dlaczego większość architektów nie wdraża BGP EVPN aż do szaf dostępowych kampusu?',
          a: 'B1-B2: Szafy dostępowe kampusu wymagają PoE, integracji z Wi-Fi oraz polityk 802.1X/SGT na użytkownika, a nie skali VRF/Anycast-GW z DC. Szczegóły Senior: Choć Catalyst 9000 obsługuje BGP EVPN w IOS-XE, masowa automatyzacja mikrosegmentacji 802.1X/ISE SGT, integracja z kontrolerami bezprzewodowymi (Fabric-Enabled Wireless) oraz roaming tysięcy użytkowników są natywnie zautomatyzowane przez SD-Access LISP + VXLAN-GPO w Catalyst Center. Pytanie uzupełniające: Co dzieje się na styku, gdy kampusowy VN mapuje się na VRF najemcy DC? Podinterfejsy 802.1Q VRF-Lite + eBGP tłumaczą ruch między domenami.',
          difficulty: 'Senior'
        },
        {
          q: 'Prześledź drogę pakietu od uwierzytelnionego przez 802.1X laptopa pracownika (`VLAN 100`, `SGT 10`) na Catalyst 9300 SD-Access Edge do bazodanowej VM (`VNI 10020`, `TENANT-A`) na Nexus 93180YC-FX3.',
          a: 'B1-B2: Pakiet leci przez VXLAN-GPO do Catalyst Border, przechodzi czystym łączem VRF-Lite do Nexus Border Leaf i trafia przez EVPN VXLAN do Compute Leaf. Szczegóły Senior: Cat9300 kapsułkuje ramkę w VXLAN-GPO (`VNID` + `SGT 10`) do Cat9500 Border; Cat9500 zdejmuje VXLAN-GPO i trasuje po VRF-Lite eBGP (opcjonalnie z SXP/CMD) do Nexus Border Leaf. Nexus Border Leaf przekazuje prefiks przez EVPN Type-5 (`L3VNI 50001`), kapsułkuje w RFC 7348 VXLAN do Compute Leaf i dostarcza do VM. Pytanie uzupełniające: Gdzie egzekwuje się regułę dla `SGT 10`? Na Campus Border, DC NGFW lub przez ACL z SXP na Nexus.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie styku granicznego między kampusem SD-Access a DC EVPN',
        objectives: [
          'Odróżnić VXLAN-GPO + LISP od RFC 7348 VXLAN + MP-BGP EVPN',
          'Skonfigurować re-oryginację EVPN Type-5 na Nexus Border Leaf dla prefiksów kampusowych'
        ],
        steps: [
          'Przejrzyj specyfikację nagłówka VXLAN-GPO i wskaż zarezerwowany bit (`G-bit`) oraz 16-bitowe pole SGT nieobecne w standardowym RFC 7348 VXLAN.',
          'Skonfiguruj podinterfejs VRF-Lite (`Eth1/40.100`) na Nexus Border Leaf z sesją eBGP do symulowanego Catalyst Border.',
          'Włącz `advertise l2vpn evpn` pod IPv4 AF tego VRF i potwierdź generowanie tras Type-5 w stronę Spine RR.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. evpn5d2b-arch-flood-learn-vs-evpn
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-flood-learn-vs-evpn',
    {
      title: 'Multicast Flood-and-Learn VXLAN проти MP-BGP EVPN Control-Plane Learning та ARP Suppression',
      designBrief:
        'Порівняйте застарілий RFC 7348 Flood-and-Learn у площині даних (із PIM multicast в андерлеї) з навчанням у control plane MP-BGP EVPN, Ingress Replication та локальним пригніченням ARP.',
      overview:
        'Ранні впровадження RFC 7348 VXLAN не мали жодної площини керування й працювали за принципом **Multicast Flood-and-Learn**, коли unknown-unicast, broadcast і ARP-запити розсилалися по **PIM-ASM / PIM-Bidir** деревах андерлею, щоб віддалені VTEP вивчали привʼязки MAC-to-VTEP із площини даних. **MP-BGP EVPN** замінює сліпий флуд детермінованим **навчанням у control plane**: щойно ВМ надсилає перший пакет або Gratuitous ARP, її Leaf публікує маршрут **EVPN Type-2 (MAC/IP)** та заповнює кеш **ARP Suppression** на всіх Leaf, зменшуючи BUM-флуд понад 90%.',
      keyConcepts: [
        {
          term: 'Data-Plane Flood-and-Learn (Застарілий VXLAN)',
          detail: 'Без EVPN (без `host-reachability protocol bgp`) VTEP привʼязують кожен L2VNI до **IP Multicast групи** андерлею. Unknown-unicast і ARP флудять по PIM-деревах на *всі* підписані VTEP, додаючи складність Multicast RP та паразитний трафік.'
        },
        {
          term: 'Навчання в Control Plane EVPN (Type-2 MAC та MAC/IP)',
          detail: 'З `host-reachability protocol bgp` перше локальне вивчення MAC/ARP змушує Leaf створити маршрут BGP **EVPN Type-2** із `{MAC, IP, L2VNI, Next-Hop VTEP}`. Усі віддалені Leaf заздалегідь записують MAC у CAM до першого пакета даних.'
        },
        {
          term: 'Механіка ARP Suppression (`suppress-arp`)',
          detail: 'Коли маршрути EVPN Type-2 несуть і MAC, і IP, кожен Leaf формує локальний **ARP Suppression Cache**. Коли ВМ-A надсилає ARP-запит для ВМ-B, Leaf-1 перехоплює broadcast і відповідає локально через **Proxy ARP** замість флуду через фабрику.'
        },
        {
          term: 'Транспорт BUM у EVPN: Multicast проти Ingress Replication',
          detail: 'Навіть коли EVPN прибрав флуд ARP та unknown-unicast, решта Broadcast/Multicast (DHCP, кластерні heartbeat) потребує доставки: через **Multicast в андерлеї** (`mcast-group`) або без-PIM **Head-End / Ingress Replication (`ingress-replication protocol bgp`)** за маршрутами EVPN **Type-3 (IMET)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Потік пакета Flood-and-Learn проти EVPN + ARP Suppression',
          detail:
            'ASCII-порівняння обробки ARP:\n```\nFlood-and-Learn: [VM-A] --ARP Who-Has VM-B?--> [Leaf-1] ==PIM Multicast Flood==> [ALL Leaves]\nEVPN Suppress  : [VM-A] --ARP Who-Has VM-B?--> [Leaf-1: Lookup ARP Cache (Type-2 Hit!)]\n                 [VM-A] <--Local Proxy ARP Reply-- [Leaf-1]   (0 BUM packets sent to fabric!)\n```'
        },
        {
          title: 'Апаратні передумови NX-OS для ARP Suppression',
          detail:
            'Активація `suppress-arp` на Nexus 9300-EX/FX/FX2/FX3/GX потребує наявності виділеного регіону TCAM **ARP-Ether** (`hardware access-list tcam region arp-ether 256 double-wide` на ранніх серіях або перевіреного дефолтного виділення в NX-OS 10.4(x) FX3/GX).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вмикайте `suppress-arp` на VNI без перевірки достатнього виділення TCAM `arp-ether` (`show hardware access-list tcam region`) і **ніколи** не розгортайте Flood-and-Learn у сучасній мультитенантній EVPN-фабриці. При нульовому `arp-ether` TCAM NX-OS відхилить `suppress-arp` або вимагатиме перезавантаження після перерозподілу TCAM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Впроваджуйте `suppress-arp` поетапно по VNI з базовим `checkpoint pre-arp-suppress`. Якщо застарілий кластерний пристрій покладається на досягнення широкомовного L2 ARP до кожного вузла, миттєво виконайте `no suppress-arp` під `member vni <id>` без розриву сесій NVE.'
        }
      ],
      cliTitles: [
        'Налаштування навчання EVPN Control Plane, Ingress Replication та ARP Suppression (Simulated evidence)',
        'Перевірка кешу ARP Suppression, маршрутів EVPN Type-2/Type-3 і TCAM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip arp suppression-cache detail` показує привʼязки віддалених ВМ `{IP, MAC, Remote-VTEP}`, заповнені через Type-2, `show bgp l2vpn evpn route-type 3` виводить сусідів IMET Ingress Replication, а `arp-ether` TCAM підтверджує активну памʼять.',
      comparisonTable: {
        title: 'Multicast Flood-and-Learn VXLAN проти MP-BGP EVPN Control Plane',
        headers: ['Експлуатаційний критерій', 'Flood-and-Learn VXLAN (Тільки RFC 7348)', 'MP-BGP EVPN VXLAN (RFC 7432 / 8365)'],
        rows: [
          ['Механізм вивчення MAC', 'Реактивне навчання в data plane із флудованих кадрів', 'Проактивний BGP EVPN Type-2 push у control plane'],
          ['Вимога Multicast андерлею', 'Обовʼязкова (PIM-ASM/Bidir + RP по всьому андерлею)', 'Опціональна (PIM АБО без-PIM Ingress Replication)'],
          ['Поведінка ARP Broadcast', 'Кожен запит ARP флудить на всі VTEP', 'Локальний `suppress-arp` Proxy-ARP відповідає на вхідному Leaf'],
          ['Флуд Unknown Unicast', 'Заливає кожен VTEP у групі multicast', 'Усунено для відомих хостів; флудить лише для мовчазних'],
          ['Мобільність ВМ', 'Застарілі MAC до таймауту CAM 300 с', 'Миттєві номери послідовності EVPN MAC Mobility']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NX-OS відхиляє команду `suppress-arp` під `interface nve1 -> member vni 10010` із помилкою TCAM',
          causes: [
            'Апаратний регіон TCAM `arp-ether` має значення `0` на комутаторі Nexus 9300.',
            'У сусідніх регіонах TCAM бракує вільних зрізів без скорочення невикористовуваного регіону.'
          ],
          resolution: [
            'Перевірте `show hardware access-list tcam region`, щоб побачити розмір `arp-ether` і загальний запас TCAM.',
            'Зменште невикористовуваний регіон (наприклад `span` або `racl`), задайте `hardware access-list tcam region arp-ether 256 double-wide`, збережіть конфіг і перезавантажте вузол у вікні змін.'
          ]
        },
        {
          symptom: 'ARP-запити все одно флудять через фабрику попри ввімкнений `suppress-arp` на Leaf-1',
          causes: [
            'Віддалена ВМ є мовчазним хостом або ще не надсилала ARP/IP, тож Leaf-2 створив лише MAC-only Type-2 (без IP у кеші).',
            'На Leaf-2 відсутній SVI (`interface Vlan10`) для L2-only VNI без механізму вивчення ARP.'
          ],
          resolution: [
            'Перевірте `show ip arp suppression-cache detail`, чи присутня IP цільової ВМ.',
            'Забезпечте активний SVI або вивчення ARP на Leaf цього VNI, або ініціюйте Gratuitous ARP від мовчазного вузла.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ранні мережі Flood-and-Learn VXLAN вимагали PIM multicast в андерлеї, тоді як MP-BGP EVPN може обходитися без нього?',
          a: 'B1-B2: Flood-and-Learn потребував multicast для розсилання невідомих MAC та ARP між VTEP, тоді як EVPN поширює MAC через BGP і може передавати решту BUM через unicast Ingress Replication. Деталі Senior: Без control plane VTEP змушені були реплікувати unknown-unicast і broadcast по деревах PIM в андерлеї для виявлення віддалених MAC. EVPN вивчає MAC у BGP Type-2 і формує список VTEP через Type-3 IMET для Head-End Replication без PIM. Уточнення: Коли андерлей PIM multicast усе ще вигідний навіть з EVPN? У великих фабриках із масивним live-мультикастом відео чи сховищ.',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть покроково, як `suppress-arp` на Nexus 9000 Leaf зупиняє широкомовні ARP-шторми у фабриці.',
          a: 'B1-B2: Вхідний Leaf перехоплює ARP-запит ВМ і відповідає на нього локально з кешу ARP Suppression, наповненого BGP. Деталі Senior: Коли Leaf-2 вивчає MAC і IP ВМ-B через локальний ARP, він анонсує маршрут EVPN Type-2 MAC+IP до Leaf-1, який записує `{VM-B IP -> VM-B MAC}` у TCAM `arp-ether`. На запит ВМ-A `Who has VM-B?` Leaf-1 апаратно перехоплює кадр і відповідає MAC-ом ВМ-B. Уточнення: Що буде, якщо `VM-B` ще жодного разу не виходила на звʼязок? При промаху кешу Leaf-1 безпечно передає запит через BUM-реплікацію Type-3 IMET.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яка різниця між маршрутами EVPN Type-2 та EVPN Type-3 у виводі `show bgp l2vpn evpn`?',
          a: 'B1-B2: Type-2 анонсує конкретні MAC та IP хостів, а Type-3 формує список реплікації для broadcast/multicast трафіку в кожному VNI. Деталі Senior: Type-2 (`MAC/IP Advertisement`) передає `{MAC, опц. IP, L2VNI, опц. L3VNI, RMAC}` для unicast комутації/маршрутизації та ARP suppression. Type-3 (`IMET`) оголошує `{Originating VTEP IP, L2VNI}`, щоб кожен Leaf знав усіх учасників VNI для Ingress Replication. Уточнення: Чому маршрути Type-3 зʼявляються ще до ввімкнення першої ВМ? Бо NVE піднімає кожен налаштований `member vni` одразу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому резервний кластерний пристрій, який мовчить до моменту перемикання, може спричинити проблеми під час суворого EVPN `suppress-arp` і як це нейтралізувати?',
          a: 'B1-B2: Якщо пристрій мовчить, локальний Leaf не вивчає його IP/MAC для Type-2; але справжній ризик виникає при перемиканні VIP без Gratuitous ARP, коли кеш віддає старий MAC. Деталі Senior: Поки мовчазний вузол невідомий, промах кешу просто флудить через Type-3 IMET. Проте якщо кластерний VIP переїжджає на резервний вузол без надсилання GARP, віддалені Leaf мають застарілий Type-2 і `suppress-arp` далі відповідає *старим* MAC/VTEP до старіння ARP! Захист — обовʼязковий GARP при фейловері VIP або знижені таймери ARP. Уточнення: Як EVPN MAC Mobility опрацьовує GARP? Інкрементує послідовний номер `MAC Mobility` у розширеній спільноті.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вимірювання ефективності ARP Suppression і таблиць EVPN Type-2/Type-3',
        objectives: [
          'Порівняти маршрути Type-2 MAC-IP та Type-3 IMET у `show bgp l2vpn evpn`',
          'Підтвердити відсутність флуду ARP через фабрику при спрацюванні `suppress-arp`'
        ],
        steps: [
          'Увімкніть `host-reachability protocol bgp`, `ingress-replication protocol bgp` та `suppress-arp` для VNI 10010.',
          'Ініціюйте трафік від ВМ-A на Leaf-1 до ВМ-B на Leaf-2 і перевірте `show ip arp suppression-cache detail` на Leaf-1.',
          'Очистьте локальний ARP на ВМ-A (`arp -d`), знову пропінгуйте ВМ-B і переконайтеся за лічильниками Spine, що жоден зовнішній broadcast/IMET VXLAN-пакет не перетнув Spine.'
        ]
      }
    },
    {
      title: 'Multicast Flood-and-Learn VXLAN vs nauka w control plane MP-BGP EVPN i ARP Suppression',
      designBrief:
        'Porównaj starsze uczenie flood-and-learn RFC 7348 w płaszczyźnie danych (wymagające PIM multicast w underlay) z nauką MP-BGP EVPN w płaszczyźnie sterowania, Ingress Replication i lokalnym tłumieniem ARP.',
      overview:
        'Pierwotne wdrożenia VXLAN (RFC 7348) nie posiadały żadnej płaszczyzny sterowania — opierały się na **Multicast Flood-and-Learn**, gdzie ruch unknown-unicast, broadcast oraz ARP zalewał drzewa **PIM-ASM / PIM-Bidir** w underlay, aby zdalne VTEP mogły uczyć się powiązań MAC-to-VTEP z płaszczyzny danych. **MP-BGP EVPN** zastępuje ślepe zalewanie deterministyczną **nauką w płaszczyźnie sterowania**: w chwili pierwszego pakietu lub Gratuitous ARP maszyny VM jej Leaf rozgłasza trasę **EVPN Type-2 (MAC/IP)** i zasila lokalny **ARP Suppression Cache** na każdym Leaf, redukując zalewanie BUM o ponad 90%.',
      keyConcepts: [
        {
          term: 'Data-Plane Flood-and-Learn (Starszy VXLAN)',
          detail: 'Bez EVPN (brak `host-reachability protocol bgp`) każdy L2VNI mapuje się na **grupę IP Multicast** w underlay. Unknown-unicast i ARP zalewają drzewa PIM do *wszystkich* subskrybowanych VTEP, wprowadzając złożoność Multicast RP oraz niekontrolowane zalewanie.'
        },
        {
          term: 'Nauka w Control Plane EVPN (Type-2 MAC i MAC/IP)',
          detail: 'Z `host-reachability protocol bgp` pierwsze lokalne nauczenie MAC/ARP powoduje wygenerowanie trasy BGP **EVPN Type-2** wiążącej `{MAC, IP, L2VNI, Next-Hop VTEP}`. Zdalne przełączniki Leaf wstępnie wpisują ten MAC w CAM, zanim popłynie pierwszy pakiet danych.'
        },
        {
          term: 'Mechanika ARP Suppression (`suppress-arp`)',
          detail: 'Gdy trasy EVPN Type-2 niosą zarówno MAC, jak i IP, każdy Leaf buduje lokalny **ARP Suppression Cache**. Kiedy VM-A wysyła żądanie ARP o VM-B, Leaf-1 przechwytuje broadcast i odpowiada lokalnie przez **Proxy ARP** w imieniu VM-B — nie zalewając fabryki.'
        },
        {
          term: 'Transport BUM w EVPN: Multicast vs Ingress Replication',
          detail: 'Nawet gdy EVPN wyeliminuje zalewanie ARP i unknown-unicast, pozostały ruch Broadcast/Multicast (DHCP, heartbeaty klastrów) wymaga transportu: przez **Multicast w underlay** (`mcast-group`) lub bez-PIM **Head-End / Ingress Replication (`ingress-replication protocol bgp`)** oparte na trasach EVPN **Type-3 (IMET)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ pakietu Flood-and-Learn vs EVPN + ARP Suppression',
          detail:
            'Porównanie obsługi ARP ASCII:\n```\nFlood-and-Learn: [VM-A] --ARP Who-Has VM-B?--> [Leaf-1] ==PIM Multicast Flood==> [ALL Leaves]\nEVPN Suppress  : [VM-A] --ARP Who-Has VM-B?--> [Leaf-1: Lookup ARP Cache (Type-2 Hit!)]\n                 [VM-A] <--Local Proxy ARP Reply-- [Leaf-1]   (0 BUM packets sent to fabric!)\n```'
        },
        {
          title: 'Wymagania sprzętowe NX-OS dla ARP Suppression',
          detail:
            'Włączenie `suppress-arp` na Nexus 9300-EX/FX/FX2/FX3/GX wymaga wydzielenia sprzętowego regionu TCAM **ARP-Ether** (`hardware access-list tcam region arp-ether 256 double-wide` na starszych generacjach lub zweryfikowanego domyślnego przydziału w NX-OS 10.4(x) FX3/GX).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie włączaj `suppress-arp` na VNI bez potwierdzenia przydziału TCAM `arp-ether` (`show hardware access-list tcam region`) i **nigdy** nie wdrażaj trybu Flood-and-Learn w nowoczesnej wielodostępnej fabryce EVPN. Jeśli region `arp-ether` ma wartość zero na platformie wymagającej podziału, NX-OS odrzuci `suppress-arp` lub zażąda restartu po zmianie TCAM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdrażaj `suppress-arp` etapowo per VNI w oknie serwisowym z bazowym `checkpoint pre-arp-suppress`. Jeśli starsze urządzenie klastrowe wymaga dotarcia surowych sond L2 broadcast ARP do każdego węzła, natychmiast wyłącz `no suppress-arp` pod `member vni <id>` bez przerywania sesji NVE.'
        }
      ],
      cliTitles: [
        'Konfiguracja nauki EVPN Control Plane, Ingress Replication i ARP Suppression (Simulated evidence)',
        'Weryfikacja pamięci ARP Suppression, tras EVPN Type-2/Type-3 oraz TCAM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip arp suppression-cache detail` wyświetla powiązania zdalnych VM `{IP, MAC, Remote-VTEP}` zasilone przez Type-2, `show bgp l2vpn evpn route-type 3` listuje sąsiadów IMET Ingress Replication, a region TCAM `arp-ether` potwierdza aktywny przydział.',
      comparisonTable: {
        title: 'Multicast Flood-and-Learn VXLAN vs MP-BGP EVPN Control Plane',
        headers: ['Wymiar operacyjny', 'Flood-and-Learn VXLAN (Samo RFC 7348)', 'MP-BGP EVPN VXLAN (RFC 7432 / 8365)'],
        rows: [
          ['Mechanizm nauki MAC', 'Reaktywna nauka w data plane z zalewanych ramek', 'Proaktywny push BGP EVPN Type-2 w control plane'],
          ['Wymóg Multicast w underlay', 'Obowiązkowy (PIM-ASM/Bidir + RP w całym underlay)', 'Opcjonalny (PIM LUB bez-PIM Ingress Replication)'],
          ['Zachowanie rozgłoszeń ARP', 'Każde pytanie ARP zalewa wszystkie VTEP', 'Lokalny `suppress-arp` Proxy-ARP odpowiada na wejściowym Leaf'],
          ['Zalewanie Unknown Unicast', 'Zalewa każdy VTEP w grupie multicast', 'Wyeliminowane dla znanych hostów; tylko ciche hosty'],
          ['Mobilność VM', 'Przestarzałe MAC do wygaśnięcia CAM (300 s)', 'Natychmiastowe numery sekwencyjne EVPN MAC Mobility']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NX-OS odrzuca `suppress-arp` pod `interface nve1 -> member vni 10010` z błędem TCAM',
          causes: [
            'Sprzętowy region TCAM `arp-ether` jest ustawiony na `0` na przełączniku Nexus 9300.',
            'Sąsiednie regiony TCAM nie mają wolnych wycinków bez zmniejszenia nieużywanego regionu.'
          ],
          resolution: [
            'Sprawdź `show hardware access-list tcam region`, aby ocenić `arp-ether` oraz całkowite zużycie TCAM.',
            'Zmniejsz nieużywany region (np. `span` lub `racl`), ustaw `hardware access-list tcam region arp-ether 256 double-wide`, zapisz konfigurację i zrestartuj przełącznik w oknie serwisowym.'
          ]
        },
        {
          symptom: 'Zapytania ARP nadal zalewają fabrykę mimo włączonego `suppress-arp` na Leaf-1',
          causes: [
            'Zdalna VM jest cichym hostem lub nie wysłała jeszcze ARP/IP, więc Leaf-2 wygenerował tylko Type-2 bez IP w pamięci tłumienia.',
            'Brak SVI (`interface Vlan10`) na Leaf-2 przy VNI czysto L2 bez nauki ARP.'
          ],
          resolution: [
            'Sprawdź `show ip arp suppression-cache detail`, czy pojawia się docelowy adres IP maszyny VM.',
            'Zapewnij aktywny SVI lub mechanizm nauki ARP na przełącznikach Leaf tego VNI albo wywołaj Gratuitous ARP z cichego hosta.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wczesne sieci Flood-and-Learn VXLAN wymagały PIM multicast w underlay, podczas gdy MP-BGP EVPN potrafi obejść się bez niego?',
          a: 'B1-B2: Flood-and-Learn potrzebował multicastu do rozsyłania nieznanych MAC i ARP między VTEP, a EVPN dzieli się MAC-ami przez BGP i do reszty BUM może użyć unicastowej Ingress Replication. Szczegóły Senior: Bez płaszczyzny sterowania VTEP musiały powielać unknown-unicast i broadcast po drzewach PIM w underlay, aby odkrywać zdalne MAC. EVPN uczy MAC w BGP Type-2 i używa tras Type-3 IMET dla Head-End Replication bez PIM. Pytanie uzupełniające: Kiedy PIM multicast w underlay wciąż jest lepszy nawet z EVPN? W dużych fabrykach z intensywnym ruchem multicast wideo lub storage.',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij krok po kroku, jak `suppress-arp` na Nexus 9000 Leaf zatrzymuje burze rozgłoszeniowe ARP w fabryce.',
          a: 'B1-B2: Wejściowy Leaf przechwytuje zapytanie ARP maszyny VM i odpowiada lokalnie z pamięci tłumienia ARP zasilonej przez BGP. Szczegóły Senior: Gdy Leaf-2 pozna MAC i IP VM-B przez lokalny ARP, rozgłasza trasę EVPN Type-2 MAC+IP do Leaf-1, który zapisuje `{VM-B IP -> VM-B MAC}` w TCAM `arp-ether`. Gdy VM-A pyta `Who has VM-B?`, Leaf-1 sprzętowo przechwytuje ARP i odpowiada bezpośrednio adresem MAC VM-B. Pytanie uzupełniające: Co się stanie, jeśli `VM-B` jeszcze nigdy nie nadawała? Przy pudle w cache Leaf-1 bezpiecznie przechodzi do replikacji BUM przez Type-3 IMET.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest różnica między trasą EVPN Type-2 a trasą EVPN Type-3 w wyniku `show bgp l2vpn evpn`?',
          a: 'B1-B2: Type-2 rozgłasza konkretne adresy MAC i IP hostów, a Type-3 buduje listę zalewania dla ruchu broadcast/multicast w danym VNI. Szczegóły Senior: Type-2 (`MAC/IP Advertisement`) niesie `{MAC, opcj. IP, L2VNI, opcj. L3VNI, RMAC}` dla mostkowania/routingu unicast i tłumienia ARP. Type-3 (`IMET`) ogłasza `{Originating VTEP IP, L2VNI}`, aby każdy Leaf znał zdalne VTEP uczestniczące w VNI X dla Ingress Replication. Pytanie uzupełniające: Dlaczego trasy Type-3 widać jeszcze przed włączeniem pierwszej VM? Ponieważ NVE podnosi każdy skonfigurowany `member vni` od razu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zapasowe urządzenie klastrowe milczące aż do przełączenia może zawieść przy ścisłym EVPN `suppress-arp` i jak temu zapobiec?',
          a: 'B1-B2: Jeśli urządzenie milczy, jego Leaf nie zna IP/MAC dla Type-2; główny problem powstaje jednak przy przejęciu VIP bez Gratuitous ARP, gdy cache podaje stary MAC. Szczegóły Senior: Gdy cichy host jest nieznany, pudło w cache wywołuje bezpieczny zalew Type-3 IMET. Jeśli jednak wirtualny VIP przenosi się między węzłami bez wysłania GARP, zdalne Leaf mają stary wpis Type-2 i `suppress-arp` odpowiada *poprzednim* MAC/VTEP aż do wygaśnięcia ARP! Rozwiązaniem jest wymuszenie GARP przy przełączeniu VIP lub krótsze timery ARP. Pytanie uzupełniające: Jak EVPN MAC Mobility obsługuje GARP? Zwiększa numer sekwencyjny `MAC Mobility` w rozszerzonej społeczności.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Pomiar skuteczności ARP Suppression i tablic EVPN Type-2/Type-3',
        objectives: [
          'Odróżnić trasy Type-2 MAC-IP od Type-3 IMET w `show bgp l2vpn evpn`',
          'Potwierdzić brak zalewania ARP przez fabrykę przy trafieniu `suppress-arp`'
        ],
        steps: [
          'Włącz `host-reachability protocol bgp`, `ingress-replication protocol bgp` oraz `suppress-arp` na VNI 10010.',
          'Wygeneruj ruch z VM-A na Leaf-1 do VM-B na Leaf-2 i sprawdź `show ip arp suppression-cache detail` na Leaf-1.',
          'Wyczyść lokalny ARP na VM-A (`arp -d`), spinguj VM-B ponownie i zweryfikuj na licznikach Spine, że żaden zewnętrzny pakiet broadcast/IMET VXLAN nie przeszedł przez Spine.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. evpn5d2b-arch-standalone-vs-aci-mlag
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-arch-standalone-vs-aci-mlag',
    {
      title: 'Вибір архітектури: Standalone NX-OS EVPN проти Cisco ACI, класичного MLAG/vPC та EVPN-MH',
      designBrief:
        'Оцініть Standalone NX-OS EVPN (CLI/NDFC), Cisco ACI (контролер APIC/COOP/OpFlex), традиційний MLAG/vPC і стандартизований EVPN Multihoming (ESI-MH) на прикладах реальних корпоративних навантажень.',
      overview:
        'Вибір архітектури фабрики ЦОД є настільки ж організаційним та експлуатаційним рішенням, наскільки мережевим. Архітектори, обираючи між **Standalone NX-OS VXLAN EVPN** (CLI/Ansible/NDFC), **Cisco ACI** (політики контролера APIC із COOP/IS-IS), **традиційним L2/L3 vPC/MLAG** та **EVPN Multihoming (ESI-MH)**, зважують навички команди, мультивендорну сумісність, прозорість діагностики Day-2, масштабування та різнорідність робочих навантажень — від кластерів VMware/Kubernetes до безвтратних AI-подів.',
      keyConcepts: [
        {
          term: 'Standalone NX-OS EVPN (CLI / Ansible / NDFC)',
          detail: 'Відкрита стандартизована фабрика RFC 7348/7432/8365 на базі NX-OS 10.4(x). Пропонує повну прозорість CLI, автоматизацію Ansible/Terraform або оркестратор **NDFC** і нативний мультивендорний BGP EVPN піринг з Arista/Juniper/SONiC.'
        },
        {
          term: 'Cisco ACI (Контролер APIC, COOP і модель EPG/Contract)',
          detail: 'Пропрієтарна intent-фабрика зі спеціальною ACI OS на базі Nexus 9000 під виключним керуванням кластера **APIC**. Всередині працює через IS-IS + COOP (не BGP EVPN) із моделлю білих списків **EPG + Contract**; потужна для централізованого керування політиками, але привʼязує обладнання до ACI.'
        },
        {
          term: 'Класичний под vPC / MLAG (Без VXLAN EVPN)',
          detail: 'Проста 2-рівнева або згорнута пара Nexus зі звичайними VLAN та HSRP/OSPF без VXLAN. Оптимальна для малих стійок (2–6 стійок) або колокейшн-кліток, де складність VXLAN EVPN не приносить бізнес-цінності.'
        },
        {
          term: 'vPC Anycast VTEP проти EVPN Multihoming (ESI-MH, Type-1 і Type-4)',
          detail: 'Усередині NX-OS EVPN **vPC Anycast VTEP** спирається на фізичний peer-link і спільний `Loopback1` (зрілий та масовий стандарт). **EVPN Multihoming (ESI-MH)** прибирає фізичний peer-link повністю завдяки 10-байтним `ESI` та маршрутам EVPN Type-1/Type-4 — дозволяючи 3/4-сторонній LACP та різновендорні пари Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Корпоративна матриця вибору архітектури за профілем навантажень',
          detail:
            'ASCII-спектр вибору:\n```\n[2-4 Racks / Simple SMB]      --> Legacy NX-OS vPC Collapsed Core (Lowest complexity)\n[10-200 Racks / Open/Multi-DC]--> Standalone NX-OS EVPN + NDFC/IaC (vPC or ESI-MH)\n[Strict Whitelist App/SecOps] --> Cisco ACI (APIC EPG/Contracts, centralized GUI)\n[Multi-Vendor / No Peer-Link] --> Standards EVPN ESI-MH (Type-1/4, zero vPC link)\n```'
        },
        {
          title: 'Реальні корпоративні сценарії (VMware, Kubernetes, Storage, AI)',
          detail:
            '1) **Корпоративна хмара VMware/OpenShift**: Standalone NX-OS EVPN із vPC Anycast VTEP (простий LACP, швидкий vMotion через Type-2, автоматизація NDFC). 2) **Kubernetes BGP MetalLB / Cilium**: Standalone NX-OS EVPN Type-5 + Border Leaf із BGP до worker-вузлів. 3) **Мультивендорний Scale-Out без peer-link**: стандартизований EVPN ESI-MH.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розгортайте Cisco ACI без підготовленої команди для життєвого циклу APIC, гігієни політик EPG/Bridge-Domain і контролю TCAM `vzAny`/контрактів — зворотний перехід з ACI на Standalone NX-OS вимагає повного перепрошивання та перезавантаження комутаторів. І навпаки, не навʼязуйте EVPN VXLAN крихітній 2-комутаторній стійці.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'При міграції з класичного vPC до NX-OS EVPN будуйте новий EVPN-под паралельно, тимчасово стикуйте VLAN через контрольований міграційний лінк по одній стійці/VLAN за раз і тримайте старі SVI HSRP напоготові для миттєвого `no shutdown` відкату, доки навантаження не стабілізуються на EVPN Anycast Gateway.'
        }
      ],
      cliTitles: [
        'Порівняння конфігурації NX-OS vPC VTEP проти стандартизованого EVPN ESI Multihoming (Simulated evidence)',
        'Аудит маршрутів EVPN Multihoming Type-1/Type-4 та вибору DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 1` та `route-type 4` показують маршрути Ethernet Auto-Discovery та Ethernet Segment між Leaf без жодного vPC peer-link, а `show evpn ethernet-segment detail` підтверджує вибір Designated Forwarder (DF) для BUM-трафіку.',
      comparisonTable: {
        title: 'Порівняння архітектур ЦОД: класичний vPC проти Standalone EVPN, ESI-MH і Cisco ACI',
        headers: ['Критерій', 'Класичний NX-OS vPC (Без VXLAN)', 'NX-OS EVPN + vPC VTEP', 'NX-OS EVPN + ESI-MH', 'Cisco ACI (Фабрика APIC)'],
        rows: [
          ['Мультивендорна сумісність', 'Пропрієтарний MLAG у парі', 'Відкритий EVPN; локальний vPC', '100% відкриті стандарти (RFC 7432)', 'Закрита екосистема Cisco ACI'],
          ['Кабелювання Peer-Link', 'Обовʼязковий фізичний peer-link', 'Обовʼязковий фізичний peer-link', 'Без peer-link (через фабрику Spine)', 'Без peer-link (APIC/COOP)'],
          ['Масштаб / Кількість стійок', '2–8 стійок (межа STP/L2)', '100+ стійок (Clos L3 + EVPN)', '100+ стійок + 3/4-сторонній LAG', '200+ стійок (масштаб APIC)'],
          ['Налагодження CLI та IaC', 'Рідний NX-OS CLI / Ansible', 'Рідний NX-OS CLI / Ansible / NDFC', 'Рідний NX-OS CLI / Ansible / NDFC', 'APIC GUI / REST / Moquery'],
          ['Вбудована мікросегментація', 'Лише VACL / зовнішній NGFW', 'VRF + VACL / зовнішній NGFW', 'VRF + VACL / зовнішній NGFW', 'Нативні білі списки EPG + Contract']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Двопідключений сервер у EVPN ESI-MH отримує дублікати BUM-пакетів або втрачає BUM в один бік',
          causes: [
            'LACP `system-mac` або 10-байтний `ESI` різняться між Leaf-1 і Leaf-2, зриваючи вибір Type-4 Designated Forwarder (DF).',
            'LACP на сервері не узгодив спільний system-ID.'
          ],
          resolution: [
            'Перевірте `show evpn ethernet-segment detail` і переконайтеся в однаковому ESI та чіткому статусі `DF` (`Designated` на одному Leaf, `Non-Designated` на другому).',
            'Уніфікуйте `system-mac` та ідентифікатор `ethernet-segment` на обох Leaf.'
          ]
        },
        {
          symptom: 'Міграція з класичного vPC на EVPN викликає шторми ARP та конфлікт дубльованого шлюзу під час перемикання',
          causes: [
            'Старий vPC HSRP SVI та новий EVPN Anycast Gateway SVI були активними (`no shutdown`) одночасно через міграційний L2-транк.',
            'Конфлікт віртуальних MAC VRRP/HSRP або L2-петля через тимчасовий стик.'
          ],
          resolution: [
            'Увімкніть `storm-control` і фільтруйте пакети FHRP (`HSRP/VRRP`) на тимчасовому міграційному лінку або мігруйте по одному VLAN атомарно.',
            'Тримайте цільовий EVPN Anycast SVI у `shutdown`, доки старий HSRP SVI не буде вимкнений у момент перемикання.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли простий класичний дизайн NX-OS vPC є інженерно кращим вибором, ніж VXLAN BGP EVPN?',
          a: 'B1-B2: Для невеликих середовищ на 2–6 стійок без складної мультитенантності звичайний vPC уникає зайвої складності VXLAN/BGP. Деталі Senior: Розгортання андерлею OSPF/BGP, Spine RR, привʼязок L2VNI/L3VNI й тюнінгу jumbo MTU для клітки з двох комутаторів додає операційних витрат, не вирішуючи реального вузького місця. Чиста пара vPC з SVI/OSPF повністю закриває задачу. Уточнення: Який шлях розвитку згодом? Додавання Spine та поетапна міграція Leaf на EVPN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку головну архітектурну перевагу надає EVPN Multihoming (ESI-MH) порівняно з vPC Anycast VTEP і який компроміс із цим повʼязаний?',
          a: 'B1-B2: ESI-MH прибирає фізичний vPC peer-link і дозволяє мультивендорне або 3+ стороннє активне підключення серверів ціною додаткового стану BGP Type-1/Type-4. Деталі Senior: vPC вимагає однакових моделей Nexus зі спільним 100G/400G peer-link і обмежується парою комутаторів. ESI-MH використовує маршрути Type-1 (aliasing + mass withdrawal) і Type-4 (вибір DF) через Spine без peer-link — підтримуючи різні вендори та 3/4-сторонній LAG, проте трафік між orphan-портами в одній стійці мусить іти через Spine. Уточнення: Який варіант найзріліший у корпоративному Nexus? vPC Anycast VTEP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Порівняйте Cisco ACI та Standalone NX-OS VXLAN EVPN для компанії, що робить ставку на NetDevOps GitOps і мультивендорність.',
          a: 'B1-B2: Standalone NX-OS EVPN природно підтримує GitOps та мультивендорне обладнання, тоді як ACI привʼязує до контролерів APIC і пропрієтарних політик. Деталі Senior: Standalone NX-OS базується на відкритих RFC 7348/7432/8365 EVPN, дозволяючи автоматизувати через Terraform/Ansible/NDFC, нативно дебажити BGP/L2RIB і будувати стики з Arista чи Juniper. ACI пропонує потужну централізовану EPG/Contract мікросегментацію через APIC, але використовує закриті COOP/OpFlex і виключає змішані вендори у фабриці. Уточнення: Чи можна перевести комутатори ACI в NX-OS пізніше? Так, через чисте перепрошивання з простоєм.',
          difficulty: 'Senior'
        },
        {
          q: 'Підприємство експлуатує старий 6-стійковий ЦОД на vPC і має перенести 80 VLAN у нову 24-стійкову фабрику NX-OS VXLAN EVPN без зміни IP на ВМ. Спроєктуйте перехід і відкат.',
          a: 'B1-B2: Зʼєднайте стару й нову фабрики тимчасовим міграційним лінком, відфільтруйте HSRP між ними й перемикайте шлюзи по одному VLAN. Деталі Senior: Побудуйте нову фабрику EVPN паралельно з тими самими VLAN і вимкненими цільовими Anycast Gateway SVI (`shutdown`). Прокиньте мігровані VLAN через тимчасовий L2-лінк (із фільтрацією HSRP/BPDU), перенесіть ВМ через vMotion на стійки EVPN, а потім атомарно зробіть `shutdown` старого HSRP SVI та `no shutdown` EVPN Anycast SVI. Залиште старий SVI для миттєвого відкату. Уточнення: Чому не можна тримати HSRP і EVPN Anycast GW активними водночас на одному VLAN? Це спричинить жорстке перехоплення MAC/ARP і асиметричні втрати.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка компромісів архітектур і порівняння ESI-MH проти vPC',
        objectives: [
          'Підготувати обґрунтування вибору архітектури для трьох різних корпоративних профілів',
          'Перевірити стан Designated Forwarder у маршрутах EVPN Type-1/Type-4 для ESI-MH'
        ],
        steps: [
          'Складіть 1-сторінковий ADR із вибором між Legacy vPC, Standalone NX-OS EVPN (vPC VTEP), EVPN ESI-MH та Cisco ACI для: (а) 3-стійкової клітки, (б) 40-стійкової мультивендорної хмари K8s/VMware, (в) банківського ядра з жорсткими білими списками контрактів.',
          'Напишіть конфіг NX-OS `evpn esi multihoming` для двопідключеного сервера Linux (`port-channel 10`) і простежте роль Type-1 та Type-4 замість peer-link.',
          'Задокументуйте атомарне перемикання й відкат міграції VLAN 10 зі старого HSRP на EVPN Distributed Anycast Gateway.'
        ]
      }
    },
    {
      title: 'Wybór architektury: Standalone NX-OS EVPN vs Cisco ACI vs tradycyjny MLAG/vPC vs EVPN-MH',
      designBrief:
        'Oceń Standalone NX-OS EVPN (CLI/NDFC), Cisco ACI (polityki APIC/COOP/OpFlex), tradycyjny MLAG/vPC oraz standardowy EVPN Multihoming (ESI-MH) na realistycznych przykładach korporacyjnych.',
      overview:
        'Wybór architektury fabryki Data Center jest w równym stopniu decyzją organizacyjną i operacyjną, co sieciową. Architekci wybierający między **Standalone NX-OS VXLAN EVPN** (CLI/Ansible/NDFC), **Cisco ACI** (polityki sterowane kontrolerem APIC z COOP/IS-IS), **tradycyjnym L2/L3 vPC/MLAG** oraz **standardowym EVPN Multihoming (ESI-MH)** muszą wyważyć kompetencje zespołu, interoperacyjność wielodostawczą, przejrzystość diagnostyki Day-2, skalę oraz różnorodność obciążeń — od klastrów VMware/Kubernetes po bezstratne pody AI/RoCEv2.',
      keyConcepts: [
        {
          term: 'Standalone NX-OS EVPN (CLI / Ansible / NDFC)',
          detail: 'Otwarta fabryka zgodna z RFC 7348/7432/8365 działająca na NX-OS 10.4(x). Zapewnia pełną przejrzystość CLI, czystą automatyzację Ansible/Terraform lub opcjonalną orkiestrację **NDFC** oraz natywny wielodostawczy peering BGP EVPN z Arista/Juniper/SONiC.'
        },
        {
          term: 'Cisco ACI (Kontroler APIC, COOP i model EPG/Contract)',
          detail: 'Własnościowa fabryka intent-based z dedykowanym ACI OS na sprzęcie Nexus 9000 zarządzana wyłącznie przez klaster **APIC**. Wewnętrznie używa IS-IS + COOP (nie BGP EVPN) i modelu białych list **EPG + Contract**; mocna w centralnej polityce, lecz zamyka fabrykę w sprzęcie Cisco ACI.'
        },
        {
          term: 'Tradycyjny pod vPC / MLAG (Bez VXLAN EVPN)',
          detail: 'Prosta 2-warstwowa lub zwinięta para Nexus ze zwykłymi VLAN-ami i HSRP/OSPF bez VXLAN. Idealna dla małych wdrożeń 2–6 szaf lub klatek kolokacyjnych, gdzie narzut operacyjny VXLAN EVPN nie przynosi wartości biznesowej.'
        },
        {
          term: 'vPC Anycast VTEP vs EVPN Multihoming (ESI-MH, Type-1 i Type-4)',
          detail: 'Wewnątrz NX-OS EVPN **vPC Anycast VTEP** używa fizycznego peer-linka i wspólnego `Loopback1` (dojrzały standard korporacyjny). **EVPN Multihoming (ESI-MH)** usuwa peer-link całkowicie dzięki 10-bajtowym `ESI` i trasom EVPN Type-1/Type-4 — umożliwiając 3/4-kierunkowy LAG oraz pary Leaf różnych dostawców.'
        }
      ],
      architectureDetails: [
        {
          title: 'Korporacyjne ramy wyboru architektury dla obciążeń',
          detail:
            'Spektrum doboru obciążeń ASCII:\n```\n[2-4 Racks / Simple SMB]      --> Legacy NX-OS vPC Collapsed Core (Lowest complexity)\n[10-200 Racks / Open/Multi-DC]--> Standalone NX-OS EVPN + NDFC/IaC (vPC or ESI-MH)\n[Strict Whitelist App/SecOps] --> Cisco ACI (APIC EPG/Contracts, centralized GUI)\n[Multi-Vendor / No Peer-Link] --> Standards EVPN ESI-MH (Type-1/4, zero vPC link)\n```'
        },
        {
          title: 'Realistyczne mapowanie obciążeń korporacyjnych (VMware, K8s, Storage, AI)',
          detail:
            '1) **Korporacyjna chmura VMware/OpenShift**: Standalone NX-OS EVPN z vPC Anycast VTEP (proste LACP, szybki vMotion przez Type-2, automatyzacja NDFC). 2) **Kubernetes BGP MetalLB / Cilium**: Standalone NX-OS EVPN Type-5 + Border Leaf z BGP do węzłów worker. 3) **Wielodostawczy Scale-Out bez peer-linka**: standardowy EVPN ESI-MH.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj Cisco ACI bez dedykowanego zespołu znającego cykl życia APIC, higienę EPG/Bridge-Domain oraz budżetowanie TCAM dla `vzAny`/kontraktów — powrót z ACI do Standalone NX-OS wymaga pełnego wyczyszczenia i przeinstalowania przełączników. Z drugiej strony nie narzucaj VXLAN EVPN na małą 2-przełącznikową szafę oddziałową.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przy migracji brownfield ze starszego vPC do NX-OS EVPN postaw nowy pod EVPN równolegle, mostkuj VLAN-y tymczasowo kontrolowanym łączem migracyjnym po jednej szafie/VLAN-ie naraz i utrzymuj dotychczasowe SVI HSRP gotowe do natychmiastowego `no shutdown` do momentu potwierdzenia stabilności na bramach EVPN Anycast.'
        }
      ],
      cliTitles: [
        'Porównanie konfiguracji NX-OS vPC VTEP vs standardowego EVPN ESI Multihoming (Simulated evidence)',
        'Audyt tras EVPN Multihoming Type-1/Type-4 oraz elekcji DF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 1` oraz `route-type 4` prezentują trasy Ethernet Auto-Discovery i Ethernet Segment między Leaf bez fizycznego peer-linka vPC, a `show evpn ethernet-segment detail` potwierdza elekcję Designated Forwarder (DF) dla ruchu BUM.',
      comparisonTable: {
        title: 'Porównanie architektur Data Center: tradycyjny vPC vs Standalone EVPN vs ESI-MH vs Cisco ACI',
        headers: ['Kryterium', 'Tradycyjny NX-OS vPC (Bez VXLAN)', 'NX-OS EVPN + vPC VTEP', 'NX-OS EVPN + ESI-MH', 'Cisco ACI (Fabryka APIC)'],
        rows: [
          ['Interoperacyjność', 'Własnościowy MLAG w parze', 'Otwarty EVPN; lokalne vPC', '100% otwarte standardy (RFC 7432)', 'Zamknięty ekosystem Cisco ACI'],
          ['Okablowanie Peer-Link', 'Obowiązkowy fizyczny peer-link', 'Obowiązkowy fizyczny peer-link', 'Brak peer-linka (przez Spine)', 'Brak peer-linka (APIC/COOP)'],
          ['Maks. skala / Liczba szaf', '2–8 szaf (limit STP/L2)', '100+ szaf (Clos L3 + EVPN)', '100+ szaf + 3/4-drożny LAG hosta', '200+ szaf (skala podu APIC)'],
          ['Diagnostyka CLI i IaC', 'Natywne NX-OS CLI / Ansible', 'Natywne NX-OS CLI / Ansible / NDFC', 'Natywne NX-OS CLI / Ansible / NDFC', 'APIC GUI / REST / Moquery'],
          ['Wbudowana mikrosegmentacja', 'Tylko VACL / zewnętrzny FW', 'VRF + VACL / zewnętrzny FW', 'VRF + VACL / zewnętrzny FW', 'Natywne białe listy EPG + Contract']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer dual-homed w EVPN ESI-MH dostaje zduplikowane pakiety BUM lub jednostronnie gubi BUM',
          causes: [
            'LACP `system-mac` lub 10-bajtowy `ESI` różnią się między Leaf-1 i Leaf-2, psując elekcję Type-4 Designated Forwarder (DF).',
            'Łącza LACP serwera nie wynegocjowały wspólnego system-ID.'
          ],
          resolution: [
            'Sprawdź `show evpn ethernet-segment detail` i potwierdź identyczny ESI oraz jednoznaczny status `DF` (`Designated` na jednym Leaf, `Non-Designated` na drugim).',
            'Ujednolić `system-mac` oraz identyfikator `ethernet-segment` na obu wielodomowych przełącznikach Leaf.'
          ]
        },
        {
          symptom: 'Migracja ze starszego vPC do EVPN wywołuje burze ARP i zduplikowaną bramę podczas przełączenia',
          causes: [
            'Stary vPC HSRP SVI i nowy EVPN Anycast Gateway SVI były aktywne (`no shutdown`) jednocześnie przez mostkowane łącze migracyjne L2.',
            'Konflikty wirtualnych MAC VRRP/HSRP lub pętle przez tymczasowe łącze migracyjne.'
          ],
          resolution: [
            'Ustaw `storm-control` i filtruj pakiety FHRP (`HSRP/VRRP`) na tymczasowym łączu migracyjnym albo migruj po jednym VLAN-ie atomowo.',
            'Utrzymuj docelowy EVPN Anycast SVI w stanie `shutdown` aż do wyłączenia starego HSRP SVI w oknie przełączenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy prosty tradycyjny projekt NX-OS vPC jest lepszym wyborem inżynierskim niż VXLAN BGP EVPN?',
          a: 'B1-B2: W małych środowiskach 2–6 szaf o minimalnej wielodostępności zwykłe vPC unika zbędnej złożoności VXLAN/BGP. Szczegóły Senior: Wdrażanie underlay OSPF/BGP, Spine RR, mapowań L2VNI/L3VNI i strojenie jumbo MTU dla 2-przełącznikowej klatki kolokacyjnej dokłada pracy operacyjnej bez rozwiązywania realnego problemu skali. Czysta para vPC z SVI/OSPF wystarczy, dopóki nie planujesz wielu najemców, >4K VLAN lub rozrostu Spine-Leaf. Pytanie uzupełniające: Jaka jest późniejsza ścieżka rozwoju? Dodanie przełączników Spine i stopniowa migracja Leaf do EVPN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaką główną przewagę architektoniczną daje EVPN Multihoming (ESI-MH) nad vPC Anycast VTEP i z jakim kompromisem się wiąże?',
          a: 'B1-B2: ESI-MH usuwa fizyczny peer-link vPC i pozwala na wielodostawcze lub 3+ drogowe aktywne łączenie serwerów kosztem dodatkowego stanu BGP Type-1/Type-4. Szczegóły Senior: W vPC para Leaf musi być identycznymi modelami Nexus spiętymi dedykowanym peer-linkiem 100G/400G i ograniczonymi do 2 węzłów. ESI-MH używa tras Type-1 (aliasing + mass withdrawal) oraz Type-4 (elekcja DF) przez Spine bez peer-linka — wspiera różnych dostawców i 3/4-drożne LAG-i, lecz ruch między portami orphan w jednej szafie musi przejść przez Spine. Pytanie uzupełniające: Które rozwiązanie jest dojrzalsze w korporacyjnych sieciach Nexus? vPC Anycast VTEP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Porównaj Cisco ACI ze Standalone NX-OS VXLAN EVPN dla organizacji stawiającej na automatyzację NetDevOps GitOps i otwartość wielodostawczą.',
          a: 'B1-B2: Standalone NX-OS EVPN naturalnie pasuje do GitOps i sprzętu wielu producentów, natomiast ACI wiąże z kontrolerami APIC i własnościowym modelem polityk. Szczegóły Senior: Standalone NX-OS korzysta z otwartych standardów RFC 7348/7432/8365 EVPN, umożliwiając automatyzację przez Terraform/Ansible/NDFC, standardową inspekcję BGP/L2RIB i peering z Aristą czy Juniperem. ACI oferuje potężną centralną mikrosegmentację EPG/Contract z APIC, ale opiera się na zamkniętym COOP/OpFlex i wyklucza mieszanie dostawców w fabryce. Pytanie uzupełniające: Czy przełączniki ACI można później przekonwertować na NX-OS? Tak, przez czysty boot/re-image w oknie serwisowym.',
          difficulty: 'Senior'
        },
        {
          q: 'Firma posiada 6-szafowe centrum danych na starym vPC i musi przenieść 80 VLAN-ów do nowej 24-szafowej fabryki NX-OS VXLAN EVPN bez zmiany IP maszyn VM. Zaprojektuj przełączenie i wycofanie.',
          a: 'B1-B2: Połącz starą i nową fabrykę tymczasowym łączem migracyjnym, odfiltruj HSRP między nimi i przełączaj bramy po jednym VLAN-ie. Szczegóły Senior: Zbuduj nową fabrykę EVPN równolegle z identycznymi VLAN ID oraz wyłączonymi docelowymi bramami Anycast Gateway SVI (`shutdown`). Przekaż migrowane VLAN-y przez tymczasowe łącze L2 (z filtrowaniem HSRP/BPDU), wykonaj vMotion maszyn VM do szaf EVPN, a następnie atomowo wykonaj `shutdown` starego HSRP SVI i `no shutdown` EVPN Anycast SVI per VLAN. Zachowaj stary SVI gotowy do natychmiastowego `no shutdown` jako rollback. Pytanie uzupełniające: Dlaczego nigdy nie wolno zostawić aktywnych HSRP i EVPN Anycast GW jednocześnie na jednym VLAN-ie? Powoduje to gwałtowne nadpisywanie MAC/ARP i asymetryczne gubienie pakietów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ocena kompromisów architektonicznych oraz porównanie ESI-MH vs vPC',
        objectives: [
          'Opracować rekomendację architektoniczną dla trzech różnych obciążeń korporacyjnych',
          'Zweryfikować stan Designated Forwarder w trasach EVPN Type-1/Type-4 dla ESI-MH'
        ],
        steps: [
          'Napisz 1-stronicowy dokument ADR wybierający między Legacy vPC, Standalone NX-OS EVPN (vPC VTEP), EVPN ESI-MH i Cisco ACI dla: (a) 3-szafowej klatki oddziałowej, (b) 40-szafowej wielodostawczej chmury K8s/VMware oraz (c) rdzenia bankowego wymagającego centralnych białych list kontraktów.',
          'Przygotuj konfigurację NX-OS `evpn esi multihoming` dla serwera Linux dual-homed (`port-channel 10`) i prześledź rolę Type-1 oraz Type-4 zamiast peer-linka vPC.',
          'Udokumentuj atomowe przełączenie i wycofanie migracji VLAN 10 ze starszego HSRP na EVPN Distributed Anycast Gateway.'
        ]
      }
    }
  );
})();
