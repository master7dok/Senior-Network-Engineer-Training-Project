// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module H Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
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
    'evpn-vpc-multihoming',
    {
      name: 'Відмовостійкість, vPC Anycast VTEP та EVPN Multihoming',
      summary:
        'Архітектура vPC Anycast VTEP, розмежування PIP/VIP/Virtual-RMAC, orphan-порти та правила system nve infra-vlans, vPC Fabric Peering, збіжність при відмовах vPC/VTEP, стандарти RFC 7432/8365/8584 EVPN ESI-LAG, вибір DF/Aliasing/Mass Withdrawal, порівняльна матриця архітектур та матриця 25 відмов EVPN.'
    },
    {
      name: 'Niezawodność, vPC Anycast VTEP oraz EVPN Multihoming',
      summary:
        'Architektura vPC Anycast VTEP, zakres PIP/VIP/Virtual-RMAC, porty orphan i reguły system nve infra-vlans, vPC Fabric Peering, zbieżność przy awariach vPC/VTEP, standardy RFC 7432/8365/8584 EVPN ESI-LAG, elekcja DF/Aliasing/Mass Withdrawal, macierz porównawcza architektur oraz 25-przypadkowa macierz awarii EVPN.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-red-vpc-anycast-vtep
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-vpc-anycast-vtep',
    {
      title: 'Архітектура vPC Anycast VTEP: спільний VIP проти унікального PIP і подвійний control plane',
      designBrief:
        'Зрозумійте, як пари Cisco Nexus 9000 vPC утворюють єдиний логічний Anycast VTEP у площині даних VXLAN, зберігаючи дві повністю незалежні площини керування NX-OS для маршрутизації, BGP EVPN та L2RIB.',
      overview:
        'У фабриках Cisco NX-OS BGP EVPN двопідключена відмовостійкість серверів і комутаторів рівня Layer 2 традиційно реалізується через **vPC (Virtual Port Channel) Anycast VTEP**. Обидва вузли пари vPC спільно використовують ідентичну вторинну адресу `/32` IPv4 (**Anycast VIP**) на своєму loopback-інтерфейсі NVE (`interface loopback1`), виступаючи як єдина логічна точка VTEP для віддалених Leaf. Водночас кожен Leaf зберігає власну унікальну первинну адресу `/32` IPv4 (**PIP — Primary IP**) на тому самому NVE loopback і запускає **незалежну площину керування NX-OS** (окремі процеси IGP, BGP EVPN, L2RIB та NVE). Таке розділення запобігає одночасній відмові обох вузлів і дозволяє віддаленим VTEP балансувати тунелі VXLAN через ECMP.',
      keyConcepts: [
        {
          term: 'Унікальний Primary IP (PIP) проти спільного Anycast VIP',
          detail: 'На `interface loopback1` (привʼязаному до `interface nve1` через `source-interface loopback1`) **первинний IP** є унікальним для кожного Leaf (напр., `10.255.1.11/32` на Leaf-1A та `10.255.1.12/32` на Leaf-1B), тоді як `ip address 10.255.1.100/32 secondary` **ідентичний на обох вузлах** (Anycast VIP). IGP мережі underlay анонсує обидва `/32` префікси, тому віддалені Leaf досягають `10.255.1.100/32` через ECMP через Spine.'
        },
        {
          term: 'Чому вузли vPC залишаються двома незалежними площинами керування',
          detail: 'На відміну від VSS/StackWise Virtual, NX-OS vPC ніколи не обʼєднує бази BGP, OSPF/IS-IS чи L2RIB. Кожен Leaf веде власну сесію BGP EVPN до Spine Route Reflector, формує власні Type-2/Type-3/Type-5 NLRI з власним Route Distinguisher (`rd auto`) і незалежно програмує таблиці ASIC. Через **CFS поверх vPC Peer-Link** синхронізується лише локальний стан L2 (MAC, ARP/ND, IGMP snooping та членство портів vPC).'
        },
        {
          term: 'Head-End Replication, Multicast Underlay та ролі NVE Loopback',
          detail: 'Для реплікації BUM-трафіку EVPN Type-3 multicast underlay (PIM ASM/BiDir) або Ingress Replication мають виключати дублювання BUM-пакетів до двопідключених хостів. У vPC Anycast VTEP обидва вузли ділять VIP, і лише vPC Primary (або правило split-horizon Peer-Link) запобігає петлям BUM на портах vPC, тоді як PIP обслуговує вузлові анонси Type-3/Type-5.'
        }
      ],
      architectureDetails: [
        {
          title: 'Як віддалені VTEP інкапсулюють трафік у бік пари vPC',
          detail: 'Коли Host-1 підключено до Leaf-1A та Leaf-1B через `vpc 10`, синхронізація CFS гарантує, що обидва Leaf знають MAC/IP хоста й анонсують маршрути EVPN Type-2 із Next-Hop = `10.255.1.100` (Anycast VIP). Віддалений Leaf-3 встановлює `10.255.1.100/32` в underlay RIB з ECMP-шляхами через Spine-1 і Spine-2.'
        },
        {
          title: 'Правила маршрутизації underlay для VIP та PIP',
          detail: 'Як унікальний PIP, так і спільний Anycast VIP на `loopback1` повинні анонсуватися в IGP/eBGP underlay з однаковою вартістю/метрикою, щоб Spine зберігали симетричні ECMP-шляхи до VIP. Loopback0 зазвичай виділяють під BGP/IGP Router-ID (`update-source loopback0`), а Loopback1 ізолює джерело NVE VTEP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не налаштовуйте Anycast VIP (`secondary` IP на NVE source loopback) до підняття робочого домену vPC, Peer-Link і Peer-Keepalive. Якщо два комутатори анонсують однаковий `/32` Anycast VIP без синхронізації CFS і split-horizon на Peer-Link, віддалені VTEP спрямують половину пакетів на вузол без MAC-запису чи транзиту, спричинивши 50% втрату пакетів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед переведенням окремих Leaf у пару vPC Anycast VTEP тримайте `interface nve1` вимкненим або без `secondary` VIP, доки `show vpc` не підтвердить `peer-adjacency formed` і проходження перевірки Type-1. Збережіть `checkpoint pre-vpc-vtep`, щоб команда `rollback running-config checkpoint pre-vpc-vtep` чисто повернула попередні параметри.'
        }
      ],
      cliTitles: [
        'Конфігурація Loopback і джерела NVE для vPC Anycast VTEP (Simulated evidence)',
        'Перевірка вузлів NVE із подвійним control plane та ECMP до VIP в underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` показує `Source-Interface: loopback1 (primary: 10.255.1.11, secondary: 10.255.1.100)` з активною можливістю vPC (`VPC-VIP-Only` або `VPC-VIP-PIP`), `show vpc brief` звітує `peer-status: peer adjacency formed ok`, а віддалені Leaf бачать два рівновартісні шляхи underlay до `10.255.1.100/32`.',
      comparisonTable: {
        title: 'Поведінка control plane і data plane: Standalone VTEP проти vPC Anycast VTEP',
        headers: ['Параметр', 'Standalone Leaf VTEP', 'Пара vPC Anycast VTEP'],
        rows: [
          ['Адресація NVE Loopback', 'Один унікальний `/32` PIP на Leaf', 'Унікальний `/32` PIP на кожен Leaf + спільний `/32` Anycast VIP'],
          ['Екземпляри control plane', '1 незалежний NX-OS на Leaf', '2 незалежні екземпляри NX-OS із синхронізацією CFS через Peer-Link'],
          ['Генерація маршрутів BGP EVPN', 'Один Leaf генерує Type-2/3/5', 'Обидва Leaf ведуть власні BGP-сесії та формують NLRI'],
          ['L2-відмовостійкість хостів', 'Лише single-homed (якщо не ESI-LAG)', 'Двопідключений active-active LACP port-channel (`vpc <id>`)'],
          ['Ціль ECMP віддаленого Leaf', 'Один VTEP `/32` через кілька Spine', 'Спільний Anycast VIP `/32`, збалансований між обома vPC Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений VTEP бачить лише один шлях через Spine до Anycast VIP `10.255.1.100/32` замість ECMP на Leaf-1A і Leaf-1B',
          causes: [
            'На Leaf-1B пропущено `ip router ospf UNDERLAY area 0.0.0.0` або вторинну адресу `10.255.1.100/32 secondary` на `loopback1`.',
            'Вартість інтерфейсів OSPF на аплінках Leaf-1B відрізняється, створюючи асиметрію метрики SPF.'
          ],
          resolution: [
            'Перевірте `show ip ospf database router` (або LSP IS-IS) зі Spine, щоб підтвердити анонс `10.255.1.100/32` з однаковою метрикою від обох Leaf.',
            'Перегляньте `show run interface loopback1` на обох вузлах vPC та вирівняйте анонси OSPF/BGP і метрики портів.'
          ]
        },
        {
          symptom: '50% втрата пакетів до хостів за парою vPC одразу після підняття NVE',
          causes: [
            'vPC Peer-Link не працює або ще не сформований, тоді як обидва Leaf уже анонсують спільний Anycast VIP `10.255.1.100/32`.',
            'Orphan-хост підключено лише до Leaf-1A без `advertise-pip`, а віддалений трафік хешується на Leaf-1B, де транк Peer-Link блокує VLAN.'
          ],
          resolution: [
            'Виконайте `show vpc brief` і `show interface port-channel <peer-link> trunk`, щоб перевірити сусідство Peer-Link та дозвіл усіх VXLAN VLAN.',
            'Увімкніть `advertise-pip` + `advertise virtual-rmac` для коректної ізоляції orphan/Type-5 через PIP та перевірте привʼязки `vpc`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит розподілу VIP і PIP на парі vPC Anycast VTEP',
        objectives: [
          'Налаштувати окремі Loopback0 (BGP/RID) та Loopback1 (PIP + спільний Anycast VIP) на двох vPC Leaf',
          'Порівняти незалежні таблиці BGP EVPN та синхронізовані через CFS записи L2RIB MAC/ARP'
        ],
        steps: [
          'Призначте `10.255.1.11/32` + `10.255.1.100/32 secondary` на `loopback1` Leaf-1A та `10.255.1.12/32` + `10.255.1.100/32 secondary` на `loopback1` Leaf-1B.',
          'Перевірте через `show nve interface nve 1 detail` відображення Primary і Secondary IP та активне спарювання vPC.',
          'Простежте на віддаленому Leaf-3 `show ip route 10.255.1.100/32` і `show bgp l2vpn evpn`, щоб переконатися в наявності окремих RD від обох Leaf із Next-Hop `10.255.1.100`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco Nexus vPC VTEP зберігають дві повністю окремі площини керування BGP EVPN та IGP замість злиття в одну?',
          a: 'B1-B2: Дві окремі площини означають, що програмний збій чи помилка маршрутизації на одному комутаторі не покладе інший. Деталі Senior: NX-OS vPC навмисно уникає кластеризації зі спільним мозком: Leaf-1A та Leaf-1B ведуть автономні процеси IGP, BGP EVPN, L2RIB і NVE з різними `rd auto`. Через CFS на Peer-Link синхронізується лише локальний стан L2/MAC/ARP/IGMP, що зберігає незалежні оновлення та обмежує радіус відмови.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому операційна різниця між Primary IP (PIP) та Secondary IP (Anycast VIP) на `interface loopback1` у vPC VTEP?',
          a: 'B1-B2: Primary IP унікально ідентифікує кожен окремий комутатор, тоді як Secondary Anycast VIP спільно використовується обома як єдиний VTEP. Деталі Senior: Віддалені VTEP інкапсулюють трафік до двопідключених vPC-хостів на спільний Anycast VIP (`10.255.1.100/32`), використовуючи ECMP в underlay. Унікальний PIP (`10.255.1.11` / `10.255.1.12`) позначає фізичний вузол для вузлових маршрутів Type-5, orphan-портів із `advertise-pip` та RPF/BFD.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається в площині даних, якщо обидва vPC Leaf анонсують спільний Anycast VIP до формування vPC Peer-Link?',
          a: 'B1-B2: Віддалені комутатори відправляють половину трафіку на вузол, який не має синхронізованих MAC-адрес або доступу до одиночних хостів, спричиняючи 50% втрат. Деталі Senior: Без активного Peer-Link CFS не може синхронізувати MAC/ARP, а NVE не має транзитного резерву через Peer-Link. Якщо `delay restore` чи блокування NVE не придушать VIP, Spine-комутатори захешують половину пакетів на вузол, що їх відкине.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Cisco рекомендує розділяти Loopback0 (BGP/IGP RID) і Loopback1 (NVE VTEP PIP/VIP) у фабриках NX-OS EVPN?',
          a: 'B1-B2: Розділення Loopback0 і Loopback1 не дає збоям Anycast VIP чи змінам NVE розривати BGP-сесії. Деталі Senior: MP-BGP EVPN встановлює піринг між унікальними адресами Loopback0 (`update-source loopback0`), зберігаючи незалежний ідентифікатор control plane і RD (`RID:VNI`). Loopback1 несе data-plane PIP і Anycast VIP, тому пригнічення VIP на Secondary при втраті Peer-Link не скидає BGP EVPN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura vPC Anycast VTEP: wspólny VIP vs unikalny PIP i podwójna płaszczyzna sterowania',
      designBrief:
        'Zrozum, jak pary Cisco Nexus 9000 vPC tworzą jeden logiczny Anycast VTEP w płaszczyźnie danych VXLAN, zachowując dwie całkowicie niezależne płaszczyzny sterowania NX-OS dla routingu, BGP EVPN i L2RIB.',
      overview:
        'W fabricach Cisco NX-OS BGP EVPN nadmiarowość serwerów i przełączników Layer 2 w trybie dual-homed realizuje się tradycyjnie przez **vPC (Virtual Port Channel) Anycast VTEP**. Oba węzły pary vPC współdzielą identyczny wtórny adres `/32` IPv4 (**Anycast VIP**) na swoim interfejsie loopback dla NVE (`interface loopback1`), prezentując się zdalnym Leafom jako jeden logiczny VTEP. Jednocześnie każdy Leaf utrzymuje własny unikalny adres główny `/32` IPv4 (**PIP — Primary IP**) na tym samym loopbacku NVE i uruchamia **niezależną płaszczyznę sterowania NX-OS** (osobne procesy IGP, BGP EVPN, L2RIB i NVE).',
      keyConcepts: [
        {
          term: 'Unikalny Primary IP (PIP) vs wspólny Anycast VIP',
          detail: 'Na `interface loopback1` (powiązanym z `interface nve1` przez `source-interface loopback1`) **główny IP** jest unikalny dla każdego Leafa (np. `10.255.1.11/32` na Leaf-1A i `10.255.1.12/32` na Leaf-1B), natomiast `ip address 10.255.1.100/32 secondary` jest **identyczny na obu węzłach** (Anycast VIP). IGP w underlay rozgłasza oba prefiksy `/32`, więc zdalne Leafy osiągają `10.255.1.100/32` poprzez ECMP przez Spine.'
        },
        {
          term: 'Dlaczego węzły vPC pozostają dwiema niezależnymi płaszczyznami sterowania',
          detail: 'W przeciwieństwie do VSS/StackWise Virtual, NX-OS vPC nigdy nie scala baz BGP, OSPF/IS-IS ani L2RIB. Każdy Leaf prowadzi własną sesję BGP EVPN do Spine Route Reflector, generuje własne NLRI Type-2/Type-3/Type-5 z własnym Route Distinguisher (`rd auto`) i niezależnie programuje tablice ASIC. Przez **CFS nad vPC Peer-Link** synchronizowany jest wyłącznie lokalny stan L2 (MAC, ARP/ND, IGMP snooping i przynależność portów vPC).'
        },
        {
          term: 'Head-End Replication, Multicast Underlay oraz role NVE Loopback',
          detail: 'Dla replikacji ruchu BUM EVPN Type-3 multicast underlay (PIM ASM/BiDir) lub Ingress Replication muszą zapobiegać duplikowaniu pakietów BUM do hostów dual-homed. W vPC Anycast VTEP oba węzły dzielą VIP i tylko vPC Primary (lub reguła split-horizon Peer-Link) blokuje pętle BUM na portach vPC, podczas gdy PIP obsługuje rozgłoszenia per węzeł (Type-3/Type-5).'
        }
      ],
      architectureDetails: [
        {
          title: 'Jak zdalne VTEP enkapsulują ruch w kierunku pary vPC',
          detail: 'Gdy Host-1 jest podłączony do Leaf-1A i Leaf-1B na `vpc 10`, synchronizacja CFS zapewnia, że oba Leafy znają MAC/IP hosta i ogłaszają trasy EVPN Type-2 z Next-Hop = `10.255.1.100` (Anycast VIP). Zdalny Leaf-3 instaluje `10.255.1.100/32` w underlay RIB ze ścieżkami ECMP przez Spine-1 i Spine-2.'
        },
        {
          title: 'Reguły routingu underlay dla VIP i PIP',
          detail: 'Zarówno unikalny PIP, jak i wspólny Anycast VIP na `loopback1` muszą być rozgłaszane w IGP/eBGP underlay z identycznym kosztem/metryką, aby przełączniki Spine utrzymywały symetryczny ECMP do VIP. Loopback0 służy zwykle jako BGP/IGP Router-ID (`update-source loopback0`), a Loopback1 izoluje źródło NVE VTEP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie konfiguruj Anycast VIP (`secondary` IP na loopbacku NVE) przed ustanowieniem działającej domeny vPC, Peer-Link i Peer-Keepalive. Jeśli dwa przełączniki ogłoszą ten sam `/32` Anycast VIP bez synchronizacji CFS i split-horizon na Peer-Link, zdalne VTEP skierują połowę pakietów na węzeł bez wpisu MAC, powodując 50% utratę pakietów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed konwersją osobnych Leafów w parę vPC Anycast VTEP utrzymuj `interface nve1` wyłączony lub bez `secondary` VIP, aż `show vpc` potwierdzi `peer-adjacency formed` oraz zgodność Type-1. Zapisz `checkpoint pre-vpc-vtep`, aby `rollback running-config checkpoint pre-vpc-vtep` przywrócił stan bazowy.'
        }
      ],
      cliTitles: [
        'Konfiguracja Loopback i źródła NVE dla vPC Anycast VTEP (Simulated evidence)',
        'Weryfikacja węzłów NVE z podwójną płaszczyzną sterowania oraz ECMP do VIP w underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` wyświetla `Source-Interface: loopback1 (primary: 10.255.1.11, secondary: 10.255.1.100)` z aktywną obsługą vPC (`VPC-VIP-Only` lub `VPC-VIP-PIP`), `show vpc brief` raportuje `peer-status: peer adjacency formed ok`, a zdalne Leafy widzą dwie równoważne ścieżki underlay do `10.255.1.100/32`.',
      comparisonTable: {
        title: 'Zachowanie control plane i data plane: Standalone VTEP vs vPC Anycast VTEP',
        headers: ['Atrybut', 'Standalone Leaf VTEP', 'Para vPC Anycast VTEP'],
        rows: [
          ['Adresacja NVE Loopback', 'Jeden unikalny `/32` PIP na Leaf', 'Unikalny `/32` PIP na każdy Leaf + wspólny `/32` Anycast VIP'],
          ['Instancje control plane', '1 niezależny NX-OS na Leaf', '2 niezależne instancje NX-OS synchronizowane przez CFS po Peer-Link'],
          ['Źródło tras BGP EVPN', 'Jeden Leaf generuje Type-2/3/5', 'Oba Leafy utrzymują osobne sesje BGP i generują NLRI'],
          ['Nadmiarowość L2 hostów', 'Tylko single-homed (poza ESI-LAG)', 'Dual-homed active-active LACP port-channel (`vpc <id>`)'],
          ['Cel ECMP zdalnego Leafa', 'Pojedynczy VTEP `/32` przez wiele Spine', 'Wspólny Anycast VIP `/32` równoważony na oba Leafy vPC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny VTEP widzi tylko jedną ścieżkę przez Spine do Anycast VIP `10.255.1.100/32` zamiast ECMP na Leaf-1A i Leaf-1B',
          causes: [
            'Na Leaf-1B brakuje `ip router ospf UNDERLAY area 0.0.0.0` lub wtórnego adresu `10.255.1.100/32 secondary` na `loopback1`.',
            'Koszty interfejsów OSPF na uplinkach Leaf-1B różnią się, powodując asymetrię metryki SPF.'
          ],
          resolution: [
            'Sprawdź `show ip ospf database router` (lub LSP IS-IS) ze Spine, aby potwierdzić rozgłaszanie `10.255.1.100/32` z równą metryką przez oba Leafy.',
            'Zweryfikuj `show run interface loopback1` na obu węzłach vPC i wyrównaj ogłoszenia OSPF/BGP oraz koszty interfejsów.'
          ]
        },
        {
          symptom: '50% utrata pakietów do hostów za parą vPC natychmiast po uruchomieniu NVE',
          causes: [
            'vPC Peer-Link nie działa lub nie utworzył sąsiedztwa, gdy oba Leafy rozgłaszają już wspólny Anycast VIP `10.255.1.100/32`.',
            'Host orphan podłączony tylko do Leaf-1A bez `advertise-pip`, a ruch zdalny trafia hashowaniem na Leaf-1B, gdzie trunk Peer-Link blokuje VLAN.'
          ],
          resolution: [
            'Uruchom `show vpc brief` i `show interface port-channel <peer-link> trunk`, aby potwierdzić sąsiedztwo Peer-Link oraz dozwolenie wszystkich VLAN-ów VXLAN.',
            'Włącz `advertise-pip` + `advertise virtual-rmac` dla poprawnego zakresu orphan/Type-5 przez PIP i zweryfikuj powiązania `vpc`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt alokacji VIP i PIP w parze vPC Anycast VTEP',
        objectives: [
          'Skonfigurować odrębne Loopback0 (BGP/RID) i Loopback1 (PIP + wspólny Anycast VIP) na dwóch Leafach vPC',
          'Porównać niezależne tabele BGP EVPN z wpisami L2RIB MAC/ARP synchronizowanymi przez CFS'
        ],
        steps: [
          'Przypisz `10.255.1.11/32` + `10.255.1.100/32 secondary` na `loopback1` Leaf-1A oraz `10.255.1.12/32` + `10.255.1.100/32 secondary` na `loopback1` Leaf-1B.',
          'Sprawdź w `show nve interface nve 1 detail` obecność Primary i Secondary IP oraz aktywne parowanie vPC.',
          'Zweryfikuj na zdalnym Leaf-3 `show ip route 10.255.1.100/32` i `show bgp l2vpn evpn`, potwierdzając osobne RD z obu Leafów wskazujące na `10.255.1.100`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco Nexus vPC VTEP utrzymują dwie całkowicie osobne płaszczyzny sterowania BGP EVPN i IGP zamiast łączyć je w jedną?',
          a: 'B1-B2: Dwie osobne płaszczyzny sprawiają, że błąd oprogramowania lub awaria routingu na jednym przełączniku nie wyłącza drugiego. Szczegóły Senior: NX-OS vPC celowo unika klastrowania ze wspólnym mózgiem: Leaf-1A i Leaf-1B prowadzą autonomiczne procesy IGP, BGP EVPN, L2RIB i NVE z osobnymi `rd auto`. Przez CFS na Peer-Link synchronizowany jest tylko lokalny stan L2/MAC/ARP/IGMP, co pozwala na bezprzerwowe aktualizacje i ogranicza zasięg awarii.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest operacyjna różnica między Primary IP (PIP) a Secondary IP (Anycast VIP) na `interface loopback1` w vPC VTEP?',
          a: 'B1-B2: Primary IP jednoznacznie identyfikuje pojedynczy przełącznik, a Secondary Anycast VIP jest współdzielony przez oba przełączniki jako jeden VTEP. Szczegóły Senior: Zdalne VTEP enkapsulują ruch do hostów dual-homed vPC na wspólny Anycast VIP (`10.255.1.100/32`), korzystając z ECMP w underlay. Unikalny PIP (`10.255.1.11` / `10.255.1.12`) oznacza fizyczny węzeł dla tras Type-5, portów orphan (z `advertise-pip`) oraz BFD/RPF.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się w płaszczyźnie danych, gdy oba Leafy vPC ogłoszą ten sam Anycast VIP przed zestawieniem vPC Peer-Link?',
          a: 'B1-B2: Zdalne przełączniki wysyłają połowę ruchu do przełącznika bez zsynchronizowanych adresów MAC ani ścieżki zapasowej, powodując 50% utraty pakietów. Szczegóły Senior: Bez aktywnego Peer-Link CFS nie synchronizuje MAC/ARP, a NVE nie może używać Peer-Link jako ścieżki tranzytowej. Jeśli `delay restore` lub blokada NVE nie wstrzymają VIP, Spine rozłożą połowę pakietów VXLAN na węzeł, który je odrzuci.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco zaleca rozdzielenie Loopback0 (BGP/IGP RID) od Loopback1 (NVE VTEP PIP/VIP) w fabricach NX-OS EVPN?',
          a: 'B1-B2: Oddzielenie Loopback0 i Loopback1 chroni sesje BGP przed resetem przy awarii Anycast VIP lub zmianach NVE. Szczegóły Senior: Sesje MP-BGP EVPN zestawiane są między unikalnymi adresami Loopback0 (`update-source loopback0`), utrzymując niezależną tożsamość control plane i RD (`RID:VNI`). Loopback1 obsługuje PIP i Anycast VIP w data plane, dzięki czemu wycofanie VIP na Secondary przy awarii Peer-Link nie zrywa BGP EVPN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-red-pip-vip-rmac
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-pip-vip-rmac',
    {
      title: 'advertise-pip і advertise virtual-rmac: розмежування Type-2/Type-5 та ризики Border',
      designBrief:
        'Опануйте точну взаємодію `advertise-pip` (BGP EVPN AF) і `advertise virtual-rmac` (інтерфейс NVE), правила застосування PIP проти VIP у Type-2, вимоги PIP на Border Leaf для Type-5 та ризики асиметричного повернення трафіку.',
      overview:
        'За замовчуванням на vPC VTEP без `advertise-pip` NX-OS підставляє спільний **Anycast VIP** як BGP Next-Hop у **всі** маршрути EVPN (Type-2 і Type-5). Якщо для двопідключених L2-портів vPC Anycast VIP працює коректно, то використання Anycast VIP для **зовнішніх IP-префіксів EVPN Type-5** на Border Leaf або для **одиночних orphan/SVI-хостів** створює небезпечну асиметрію маршрутизації, зайвий транзит через Peer-Link та тихий blackholing при втраті зовнішнього пірингу на одному Border Leaf. Увімкнення **`advertise-pip`** разом із **`advertise virtual-rmac`** чітко розділяє VIP-маршрути vPC та PIP-маршрути Type-5/orphan.',
      keyConcepts: [
        {
          term: 'Подвійна привʼязка RMAC: System RMAC (PIP) проти Virtual RMAC (VIP)',
          detail: 'У Symmetric IRB кожен VTEP додає розширену спільноту **Router MAC (RMAC)** (`encap=VXLAN`) в EVPN-маршрути, щоб віддалені Leaf переписували внутрішній Ethernet DMAC перед інкапсуляцією VXLAN. Коли на `interface nve1` увімкнено `advertise virtual-rmac`, NX-OS формує спільний **Virtual RMAC** для маршрутів із **VIP**, тоді як кожен вузол зберігає власний **System RMAC** для маршрутів із **PIP**.'
        },
        {
          term: 'Правила розмежування PIP проти VIP для Type-2',
          detail: 'За активних `advertise-pip` + `advertise virtual-rmac`: хости на **двопідключених портах vPC** анонсуються в EVPN Type-2 з **Next-Hop = Anycast VIP** і **RMAC = Virtual RMAC**. Хости на **одиночних orphan-портах**, локальних SVI або зовнішніх маршрутах Type-5 анонсуються з **Next-Hop = PIP** та **RMAC = System RMAC**.'
        },
        {
          term: 'Вимога PIP на Border Leaf для Type-5 і ризик асиметричного повернення',
          detail: 'Якщо Border-1 і Border-2 працюють у vPC з окремими eBGP-сесіями до WAN, то без `advertise-pip` обидва анонсують Type-5 зі спільним Anycast VIP. Коли WAN-сесія Border-1 падає, внутрішні Leaf усе одно хешують 50% трафіку на VIP Border-1, спричиняючи транзит через Peer-Link або втрату пакетів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому `advertise-pip` обовʼязково потребує `advertise virtual-rmac`',
          detail: 'Якщо увімкнути `advertise-pip` у `router bgp` без `advertise virtual-rmac` на `interface nve1`, маршрути Type-2 для vPC-хостів нестимуть спільний VIP разом із фізичним System RMAC вузла A. Коли віддалений Leaf захешує VXLAN-пакет на вузол B через VIP, ASIC вузла B побачить чужий System RMAC і тихо відкине внутрішній кадр.'
        },
        {
          title: 'Матриця Next-Hop і RMAC за типами маршрутів EVPN',
          detail: 'Коли обидві команди активні в NX-OS 10.4(x): (1) vPC Type-2 MAC/IP -> VIP + Virtual RMAC; (2) Orphan/не-vPC Type-2 -> PIP + System RMAC; (3) Type-3 IMET -> PIP (або VIP залежно від режиму реплікації); (4) Type-5 IP Prefix -> PIP + System RMAC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Увімкнення `advertise-pip` або `advertise virtual-rmac` змінює BGP Next-Hop і RMAC-спільноти для всієї фабрики, викликаючи оновлення EVPN-таблиць. Не перемикайте ці параметри поза вікном змін і застосовуйте обидві директиви симетрично на обох вузлах пари vPC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною зафіксуйте `checkpoint pre-pip-rmac` і поточні Next-Hop/RMAC у `show bgp l2vpn evpn`. Якщо виникають дропи L3VNI, виконайте `rollback running-config checkpoint pre-pip-rmac` на обох вузлах vPC і `clear bgp l2vpn evpn * soft`.'
        }
      ],
      cliTitles: [
        'Увімкнення advertise-pip і advertise virtual-rmac на vPC Border/Leaf (Simulated evidence)',
        'Перевірка VIP/PIP Next-Hop і розширених спільнот RMAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` показує одночасно `Router-Mac` (System RMAC) і `Virtual-Router-Mac` (спільний для пари vPC), записи Type-2 vPC у `show bgp l2vpn evpn` мають Next-Hop `10.255.1.100` (VIP) із Virtual RMAC, а записи Type-5 мають Next-Hop `10.255.1.11` / `10.255.1.12` (PIP) з індивідуальним System RMAC.',
      comparisonTable: {
        title: 'Поведінка Next-Hop і RMAC у vPC VTEP: за замовчуванням проти advertise-pip + virtual-rmac',
        headers: ['Тип маршруту EVPN / Трафік', 'Типовий vPC VTEP (без advertise-pip)', 'Із advertise-pip + advertise virtual-rmac'],
        rows: [
          ['vPC Dual-Homed Type-2 MAC/IP', 'Next-Hop = Anycast VIP, RMAC = System RMAC', 'Next-Hop = Anycast VIP, RMAC = Virtual RMAC'],
          ['Orphan / локальний SVI Type-2', 'Next-Hop = Anycast VIP (50% через Peer-Link)', 'Next-Hop = унікальний PIP, RMAC = System RMAC'],
          ['Border Leaf Type-5 IP Prefix', 'Next-Hop = Anycast VIP (ризик транзиту/дропів)', 'Next-Hop = унікальний PIP, RMAC = System RMAC'],
          ['Відмова зовнішнього eBGP на Border-1', 'Внутрішні Leaf досі шлють 50% на VIP Border-1', 'Border-1 відкликає Type-5 PIP; 100% іде на Border-2'],
          ['Рекомендація Cisco', 'Лише прості L2 vPC Leaf без ролі Border', 'Обовʼязково на vPC Border Leaf; рекомендовано для всіх NX-OS 10.x']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений VTEP губить маршрутизований трафік L3VNI до vPC-хостів після увімкнення `advertise-pip`',
          causes: [
            'На одному або обох вузлах vPC пропущено `advertise virtual-rmac` під `interface nve1`.',
            '`advertise-pip` налаштовано лише на Peer-A, що створює неконсистентні анонси RMAC/Next-Hop.'
          ],
          resolution: [
            'Перевірте `show nve interface nve 1 detail` на обох вузлах і переконайтеся в наявності `advertise virtual-rmac` та ідентичного `Virtual-Router-Mac`.',
            'Застосуйте `advertise-pip` симетрично під `address-family l2vpn evpn` на обох вузлах vPC.'
          ]
        },
        {
          symptom: 'Вихідний North-South трафік частково зникає, коли Border-Leaf-1 втрачає зовнішній WAN-піринг',
          causes: [
            'vPC Border Leaf анонсують Type-5 без `advertise-pip`, тому внутрішні Leaf досі хешують пакети на спільний Anycast VIP.',
            'На Border-Leaf-1 відсутній резервний L3-транзит через Peer-Link до Border-Leaf-2.'
          ],
          resolution: [
            'Налаштуйте `advertise-pip` і `advertise virtual-rmac` на обох Border Leaf, щоб кожен Border анонсував Type-5 від свого унікального PIP.',
            'Перевірте на внутрішньому Leaf (`show bgp l2vpn evpn route-type 5`) наявність двох окремих шляхів PIP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка розмежування VIP/PIP та асиметричного фейловеру Border',
        objectives: [
          'Порівняти Next-Hop і RMAC до та після увімкнення `advertise-pip` + `advertise virtual-rmac`',
          'Перевірити перемикання Type-5 при вимкненні зовнішнього eBGP-лінка на одному Border Leaf'
        ],
        steps: [
          'Зафіксуйте на Spine RR значення Next-Hop і RMAC для Type-2 vPC та Type-5 за типових налаштувань vPC VTEP.',
          'Увімкніть `advertise virtual-rmac` на `nve1` і `advertise-pip` у `address-family l2vpn evpn` на обох Border Leaf.',
          'Переконайтеся, що vPC Type-2 зберегли VIP + Virtual RMAC, а Type-5 перейшли на PIP + System RMAC, після чого вимкніть WAN eBGP на Border-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку проблему вирішує `advertise-pip` на парі Cisco Nexus vPC Border Leaf?',
          a: 'B1-B2: Кожен Border починає анонсувати зовнішні маршрути через власний унікальний IP замість спільного VIP, не пускаючи трафік на вузол із мертвим зовнішнім лінком. Деталі Senior: Без `advertise-pip` обидва Border рекламують Type-5 зі спільним Anycast VIP; при втраті WAN eBGP на Border-1 внутрішні Leaf продовжують хешувати туди 50% трафіку. Із `advertise-pip` Type-5 іде від унікального PIP, і відкликання Border-1 миттєво переводить весь потік на PIP Border-2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `advertise virtual-rmac` на `interface nve1` обовʼязковий у парі з `advertise-pip`?',
          a: 'B1-B2: Обом комутаторам потрібен спільний Virtual Router MAC для пакетів на спільний VIP, але власний апаратний MAC для пакетів на унікальний PIP. Деталі Senior: Із `advertise-pip` vPC Type-2 використовують VIP, тоді як Type-5 та orphan — PIP. Без `advertise virtual-rmac` VIP-маршрути несуть фізичний System RMAC одного з вузлів, через що другий вузол vPC відкидає розінкапсульовані пакети в ASIC через невідповідність DMAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `advertise-pip` змінює анонси Type-2 для двопідключених vPC-хостів порівняно з одиночними orphan-хостами?',
          a: 'B1-B2: Двопідключені vPC-хости залишаються на спільному VIP, а одиночні orphan-хости переходять на унікальний PIP свого комутатора. Деталі Senior: NX-OS класифікує локальні MAC за типом інтерфейсу: вивчені на `vpc <id>` анонсуються з Next-Hop = VIP та Virtual RMAC для ECMP, тоді як вивчені на orphan-портах або локальних SVI використовують PIP і System RMAC, усуваючи зайвий транзит через Peer-Link.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому виникає втрата трафіку на Border Leaf, якщо `advertise-pip` увімкнено лише на Border-1 і забуто на Border-2?',
          a: 'B1-B2: Один Border використовує свій PIP і System RMAC, а інший — спільний VIP, що плутає віддалені Leaf і призводить до дропів. Деталі Senior: Віддалені комутатори отримують PIP-маршрут від Border-1 і VIP-маршрут від Border-2 (чиї ECMP-шляхи по VIP ведуть на обидва Border!). Пакети до VIP Border-2 можуть потрапити на Border-1 із System RMAC Border-2, викликаючи відкидання кадру в ASIC.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'advertise-pip i advertise virtual-rmac: zakres Type-2/Type-5 oraz ryzyka Border',
      designBrief:
        'Opanuj dokładne współdziałanie `advertise-pip` (BGP EVPN AF) i `advertise virtual-rmac` (interfejs NVE), zasady przypisywania PIP vs VIP w Type-2, wymogi PIP na Border Leaf dla Type-5 oraz ryzyka asymetrycznego powrotu ruchu.',
      overview:
        'Domyślnie na vPC VTEP bez `advertise-pip` NX-OS wstawia wspólny **Anycast VIP** jako BGP Next-Hop do **wszystkich** tras EVPN (Type-2 i Type-5). O ile Anycast VIP działa świetnie dla dwukierunkowych portów vPC L2, o tyle używanie go dla **zewnętrznych prefiksów IP EVPN Type-5** na Border Leafach lub dla **pojedynczych hostów orphan/SVI** stwarza poważne ryzyko asymetrii routingu, zbędnego tranzytu przez Peer-Link i cichego blackholingu przy utracie sesji WAN na jednym Borderze. Włączenie **`advertise-pip`** wraz z **`advertise virtual-rmac`** precyzyjnie oddziela trasy VIP vPC od tras PIP Type-5/orphan.',
      keyConcepts: [
        {
          term: 'Podwójne powiązanie RMAC: System RMAC (PIP) vs Virtual RMAC (VIP)',
          detail: 'W Symmetric IRB każdy VTEP dołącza rozszerzoną społeczność **Router MAC (RMAC)** (`encap=VXLAN`) do tras EVPN, aby zdalne Leafy przepisały wewnętrzny Ethernet DMAC przed enkapsulacją VXLAN. Gdy na `interface nve1` włączone jest `advertise virtual-rmac`, NX-OS generuje wspólny **Virtual RMAC** dla tras z **VIP**, zachowując unikalny **System RMAC** każdego węzła dla tras z **PIP**.'
        },
        {
          term: 'Reguły zakresu PIP vs VIP dla Type-2',
          detail: 'Przy aktywnych `advertise-pip` + `advertise virtual-rmac`: hosty na **portach dual-homed vPC** są ogłaszane w EVPN Type-2 z **Next-Hop = Anycast VIP** i **RMAC = Virtual RMAC**. Hosty na **portach orphan**, lokalnych SVI lub zewnętrznych prefiksach Type-5 używają **Next-Hop = PIP** oraz **RMAC = System RMAC**.'
        },
        {
          term: 'Wymóg PIP na Border Leaf dla Type-5 i ryzyko asymetrii powrotu',
          detail: 'Gdy Border-1 i Border-2 działają w vPC z osobnymi sesjami eBGP do WAN, brak `advertise-pip` sprawia, że oba ogłaszają Type-5 ze wspólnym Anycast VIP. Po zerwaniu WAN na Border-1 wewnętrzne Leafy nadal kierują tam hashowaniem 50% ruchu, wymuszając hairpin po Peer-Link lub powodując odrzucenia.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego `advertise-pip` wymaga `advertise virtual-rmac`',
          detail: 'Skonfigurowanie `advertise-pip` w `router bgp` bez `advertise virtual-rmac` pod `interface nve1` powoduje, że trasy Type-2 hostów vPC niosą wspólny VIP z fizycznym System RMAC węzła A. Gdy zdalny Leaf wyśle ruch VXLAN do węzła B przez VIP, ASIC węzła B zobaczy obcy System RMAC i cicho odrzuci ramkę wewnętrzną.'
        },
        {
          title: 'Macierz Next-Hop i RMAC według typów tras EVPN',
          detail: 'Gdy obie komendy działają w NX-OS 10.4(x): (1) vPC Type-2 MAC/IP -> VIP + Virtual RMAC; (2) Orphan/nie-vPC Type-2 -> PIP + System RMAC; (3) Type-3 IMET -> PIP (lub VIP zależnie od trybu replikacji); (4) Type-5 IP Prefix -> PIP + System RMAC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Włączenie `advertise-pip` lub `advertise virtual-rmac` zmienia BGP Next-Hop i społeczności RMAC w całym fabricu, wywołując przeładowanie tras EVPN. Zmianę wykonuj wyłącznie w oknie serwisowym i identycznie na obu węzłach pary vPC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą zapisz `checkpoint pre-pip-rmac` oraz aktualne Next-Hop/RMAC z `show bgp l2vpn evpn`. W razie problemów L3VNI wykonaj `rollback running-config checkpoint pre-pip-rmac` na obu węzłach vPC oraz `clear bgp l2vpn evpn * soft`.'
        }
      ],
      cliTitles: [
        'Włączenie advertise-pip i advertise virtual-rmac na vPC Border/Leaf (Simulated evidence)',
        'Inspekcja Next-Hopów VIP/PIP oraz rozszerzonych społeczności RMAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` pokazuje zarówno `Router-Mac` (System RMAC), jak i `Virtual-Router-Mac` (wspólny dla pary vPC), wpisy Type-2 vPC w `show bgp l2vpn evpn` wskazują na Next-Hop `10.255.1.100` (VIP) z Virtual RMAC, a wpisy Type-5 wskazują na `10.255.1.11` / `10.255.1.12` (PIP) z właściwym System RMAC.',
      comparisonTable: {
        title: 'Zachowanie Next-Hop i RMAC w vPC VTEP: domyślne vs advertise-pip + virtual-rmac',
        headers: ['Zakres trasy EVPN / Ruch', 'Domyślny vPC VTEP (bez advertise-pip)', 'Z advertise-pip + advertise virtual-rmac'],
        rows: [
          ['vPC Dual-Homed Type-2 MAC/IP', 'Next-Hop = Anycast VIP, RMAC = System RMAC', 'Next-Hop = Anycast VIP, RMAC = Virtual RMAC'],
          ['Orphan / lokalny SVI Type-2', 'Next-Hop = Anycast VIP (50% przez Peer-Link)', 'Next-Hop = unikalny PIP, RMAC = System RMAC'],
          ['Border Leaf Type-5 IP Prefix', 'Next-Hop = Anycast VIP (ryzyko hairpin/dropów)', 'Next-Hop = unikalny PIP, RMAC = System RMAC'],
          ['Awaria zewnętrznego eBGP na Border-1', 'Wewnętrzne Leafy nadal ślą 50% na VIP Border-1', 'Border-1 wycofuje Type-5 PIP; 100% trafia na Border-2'],
          ['Zalecenie Cisco', 'Wyłącznie proste L2 vPC Leafy bez roli Border', 'Obowiązkowe na vPC Border Leafach; zalecane w NX-OS 10.x']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny VTEP odrzuca ruch routowany L3VNI do hostów vPC po włączeniu `advertise-pip`',
          causes: [
            'Brak `advertise virtual-rmac` pod `interface nve1` na jednym lub obu węzłach vPC.',
            '`advertise-pip` włączono tylko na Peer-A, powodując niespójne rozgłoszenia RMAC/Next-Hop.'
          ],
          resolution: [
            'Sprawdź `show nve interface nve 1 detail` na obu węzłach i potwierdź `advertise virtual-rmac` oraz identyczny `Virtual-Router-Mac`.',
            'Włącz `advertise-pip` symetrycznie w `address-family l2vpn evpn` na obu przełącznikach vPC.'
          ]
        },
        {
          symptom: 'Ruch wychodzący North-South częściowo zanika po utracie zewnętrznego sąsiedztwa WAN na Border-Leaf-1',
          causes: [
            'Para vPC Border Leaf ogłasza trasy Type-5 bez `advertise-pip`, więc wewnętrzne Leafy nadal kierują ruch na wspólny Anycast VIP.',
            'Na Border-Leaf-1 brakuje zapasowej ścieżki L3 przez Peer-Link do Border-Leaf-2.'
          ],
          resolution: [
            'Skonfiguruj `advertise-pip` i `advertise virtual-rmac` na obu Border Leafach, aby każdy ogłaszał Type-5 ze swojego unikalnego PIP.',
            'Zweryfikuj na wewnętrznym Leafie (`show bgp l2vpn evpn route-type 5`) obecność dwóch odrębnych ścieżek PIP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja zakresu VIP/PIP i asymetrycznego przełączenia Border',
        objectives: [
          'Porównać wartości Next-Hop i RMAC przed oraz po włączeniu `advertise-pip` + `advertise virtual-rmac`',
          'Przetestować przełączenie tras Type-5 po wyłączeniu zewnętrznego łącza eBGP na jednym Border Leafie'
        ],
        steps: [
          'Sprawdź na Spine RR wartości Next-Hop i RMAC dla trasy Type-2 vPC i Type-5 przy domyślnej konfiguracji vPC VTEP.',
          'Włącz `advertise virtual-rmac` na `nve1` oraz `advertise-pip` w `address-family l2vpn evpn` na obu Border Leafach.',
          'Potwierdź, że vPC Type-2 zachowały VIP + Virtual RMAC, a Type-5 przeszły na PIP + System RMAC, po czym wyłącz sesję WAN eBGP na Border-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje `advertise-pip` na parze Cisco Nexus vPC Border Leaf?',
          a: 'B1-B2: Sprawia, że każdy Border ogłasza trasy zewnętrzne swoim unikalnym IP zamiast wspólnego VIP, unikając kierowania ruchu na węzeł z uszkodzonym łączem WAN. Szczegóły Senior: Bez `advertise-pip` oba Bordery rozgłaszają Type-5 ze wspólnym Anycast VIP; po awarii WAN eBGP na Border-1 wewnętrzne Leafy nadal wysyłają tam 50% ruchu. Z `advertise-pip` Type-5 niesie unikalny PIP, więc wycofanie trasy przez Border-1 natychmiast przełącza cały ruch na PIP Border-2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `advertise virtual-rmac` na `interface nve1` musi towarzyszyć `advertise-pip`?',
          a: 'B1-B2: Oba przełączniki potrzebują wspólnego Virtual Router MAC dla ruchu na VIP oraz własnego sprzętowego MAC dla ruchu na PIP. Szczegóły Senior: Z `advertise-pip` trasy vPC Type-2 używają VIP, a Type-5 i orphan używają PIP. Bez `advertise virtual-rmac` trasy VIP niosą fizyczny System RMAC jednego węzła, przez co drugi węzeł vPC odrzuca dekapsulowane ramki w ASIC z powodu niezgodności DMAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak `advertise-pip` zmienia rozgłoszenia Type-2 dla hostów dual-homed vPC względem pojedynczych hostów orphan?',
          a: 'B1-B2: Hosty dual-homed vPC zachowują wspólny VIP, natomiast pojedyncze hosty orphan przechodzą na unikalny PIP swojego przełącznika. Szczegóły Senior: NX-OS rozróżnia lokalne adresy MAC po typie portu: nauczone na `vpc <id>` otrzymują Next-Hop = VIP i Virtual RMAC dla ECMP, a nauczone na portach orphan lub lokalnych SVI używają PIP i System RMAC, eliminując zbędny tranzyt przez Peer-Link.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dochodzi do utraty ruchu na Border Leafach, jeśli `advertise-pip` włączono na Border-1, a pominięto na Border-2?',
          a: 'B1-B2: Jeden Border używa swojego PIP i System RMAC, a drugi wspólnego VIP, co powoduje błędne dopasowanie MAC i odrzucenia pakietów. Szczegóły Senior: Zdalne Leafy dostają trasę PIP z Border-1 i trasę VIP z Border-2 (który przez ECMP na VIP prowadzi też do Border-1!). Ruch z Border-2 VIP trafiający na Border-1 niesie System RMAC Border-2, co skutkuje odrzuceniem ramki wewnętrznej w ASIC.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-red-orphan-peerlink-infra
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-orphan-peerlink-infra',
    {
      title: 'Orphan-порти, транзит через Peer-Link і правила system nve infra-vlans',
      designBrief:
        'Розберіть поведінку двопідключених портів vPC проти одиночних orphan-портів, механіку резервного транзиту Peer-Link, `vpc orphan-port suspend` і суворі правила `system nve infra-vlans` для не-VXLAN SVI на Cloud Scale ASIC.',
      overview:
        'Навіть у високорезервованих фабриках vPC EVPN трапляються одиночні пристрої (out-of-band сервери, плечі active/standby файрволів, застарілі маршрутизатори), підключені до **orphan-портів** на окремому Leaf. Коректна робота orphan-портів, резервного транзиту **vPC Peer-Link** та **не-VXLAN VLAN/SVI** вимагає суворого дотримання апаратних правил NX-OS. Найкритичніше правило: будь-який не-VXLAN VLAN із налаштованим SVI або L3-пірингом через vPC Peer-Link на комутаторі з VXLAN потребує явного оголошення **`system nve infra-vlans`**.',
      keyConcepts: [
        {
          term: 'Двопідключені порти vPC проти одиночних orphan-портів',
          detail: 'Порт **vPC** привʼязано до `vpc <id>` на обох вузлах; при падінні Peer-Link Secondary призупиняє порти vPC, переводячи трафік на Primary. **Orphan-порт** підключено лише до одного Leaf (`no vpc <id>`): при втраті Peer-Link на Secondary він за замовчуванням залишається UP і спричиняє blackholing, якщо не задано **`vpc orphan-port suspend`**.'
        },
        {
          term: 'Транзит через Peer-Link і резервна маршрутизація underlay',
          detail: 'У парі VXLAN EVPN vPC Peer-Link переносить: (1) кадри керування CFS (синхронізація MAC/ARP/IGMP), (2) класичні не-VXLAN L2 VLAN та (3) резервний транзит при втраті всіх аплінків до Spine або для трафіку orphan-портів. Для **резервного L3 underlay** (OSPF/eBGP через SVI між Peer-A і Peer-B поверх Peer-Link) використовується не-VXLAN VLAN.'
        },
        {
          term: 'system nve infra-vlans та правила для не-VXLAN SVI',
          detail: 'На платформі Nexus 9300/9500 Cloud Scale із `feature nv overlay` будь-який **не-VXLAN VLAN**, що має **SVI (`interface vlan`)** або передає маршрутизований L3-трафік через vPC Peer-Link, MUST бути оголошений глобально через **`system nve infra-vlans <vlan-id>`**. Водночас **ніколи** не додавайте до `system nve infra-vlans` VLAN із привʼязкою `vn-segment`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому Cloud Scale ASIC вимагають system nve infra-vlans',
          detail: 'Коли NVE активний на Cloud Scale ASIC, апаратний конвеєр налаштовує спеціальні внутрішні шляхи інкапсуляції на Peer-Link і SVI. Команда `system nve infra-vlans` перемикає апаратне програмування SVI та Peer-Link для вказаного VLAN у стандартний режим L2/L3 (зокрема для `layer3 peer-router` і резервного OSPF/BGP SVI).'
        },
        {
          title: 'Поведінка orphan-портів з `advertise-pip` і без нього',
          detail: 'Із `advertise-pip` трафік до orphan-хоста напряму йде на PIP власника без транзиту через Peer-Link. Проте якщо на вузлі Secondary падає Peer-Link (при живому Keepalive), його Anycast VIP вимикається; без `vpc orphan-port suspend` active/standby файрвол не ініціює failover на Primary.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вносьте VLAN із `vn-segment <id>` у `system nve infra-vlans` і не перевищуйте ліміт платформи на кількість infra-VLAN SVI. Завжди оголошуйте `system nve infra-vlans` ДО створення самого `interface vlan`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `system nve infra-vlans` або додаванням `vpc orphan-port suspend` перевірте готовність резервного вузла HA-пристрою, збережіть `checkpoint pre-infra-vlan` і перевірте `show system nve infra-vlans` + `show vpc orphan-ports`.'
        }
      ],
      cliTitles: [
        'Налаштування system nve infra-vlans і резервного SVI underlay через Peer-Link (Simulated evidence)',
        'Захист orphan-портів та апаратна перевірка (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system nve infra-vlans` показує `3999`, `show ip ospf neighbor` підтверджує `FULL` сусідство через `Vlan3999` із високою резервною вартістю `1000`, а `show vpc orphan-ports` фіксує `Eth1/10` із захистом `Suspend`.',
      comparisonTable: {
        title: 'Класифікація портів і VLAN на комутаторах vPC EVPN VTEP',
        headers: ['Елемент', 'Двопідключений порт vPC', 'Одиночний orphan-порт', 'Не-VXLAN резервний / піринговий SVI'],
        rows: [
          ['Привʼязка інтерфейсу', '`vpc <id>` на port-channel', 'Без `vpc` (фізичний або port-channel)', '`interface vlan <id>` (не-VXLAN)'],
          ['EVPN Type-2 Next-Hop (з `advertise-pip`)', 'Спільний Anycast VIP + Virtual RMAC', 'PIP власника + System RMAC', 'Не застосовується (Underlay / зовнішній L3)'],
          ['Втрата Peer-Link (вузол Secondary)', 'Автоматично блокується vPC', 'Залишається UP без `vpc orphan-port suspend`', 'Маршрутизується через Peer-Link за `infra-vlans`'],
          ['Обовʼязкова глобальна конфігурація', 'Ідентичні параметри vPC Type-1', '`advertise-pip` + опційно `orphan-port suspend`', '`system nve infra-vlans <vlan>` + `layer3 peer-router`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Резервний SVI (`Vlan3999`) для OSPF/BGP underlay через vPC Peer-Link застрягає в `EXSTART` або губить пакети при стані UP/UP',
          causes: [
            'Не налаштовано `system nve infra-vlans 3999` на одному чи обох вузлах vPC, через що Cloud Scale ASIC блокує SVI-трафік на Peer-Link.',
            'VLAN 3999 не дозволено в `switchport trunk allowed vlan` на port-channel vPC Peer-Link.'
          ],
          resolution: [
            'Додайте `system nve infra-vlans 3999` глобально на обох вузлах vPC і перевірте `show system nve infra-vlans`.',
            'Переконайтеся, що VLAN 3999 активний у `show vlan id 3999` та пропущений у `show interface port-channel <peer-link> trunk`.'
          ]
        },
        {
          symptom: 'Active/Standby файрвол не перемикається при втраті Peer-Link на підключеному Leaf vPC Secondary',
          causes: [
            'Інтерфейс файрвола на Leaf-1B є orphan-портом без `vpc orphan-port suspend`, тому порт залишається UP.',
            'Оскільки Anycast VIP на Leaf-1B вимкнено через втрату Peer-Link, трафік потрапляє в blackhole на Leaf-1B.'
          ],
          resolution: [
            'Додайте `vpc orphan-port suspend` на всіх критичних orphan-портах HA-пристроїв на обох вузлах vPC.',
            'Перевірте через `show vpc orphan-ports`, що кожен такий порт має політику `Suspend`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Не-VXLAN резервний SVI underlay та перевірка блокування orphan-порту',
        objectives: [
          'Налаштувати `system nve infra-vlans` для не-VXLAN Peer-Link L3 SVI і перевірити сусідство OSPF',
          'Протестувати поведінку `vpc orphan-port suspend` при імітації обриву Peer-Link'
        ],
        steps: [
          'Налаштуйте `system nve infra-vlans 3999` та `interface vlan3999` із вартістю OSPF `1000` через vPC Peer-Link на обох вузлах.',
          'Налаштуйте тестовий orphan-порт `Eth1/10` із `vpc orphan-port suspend` на вузлі vPC Secondary.',
          'Вимкніть port-channel Peer-Link при активному Keepalive і переконайтеся, що `Eth1/10` перейшов у `suspended by vpc`.'
        ]
      },
      interviewQA: [
        {
          q: 'Що таке orphan-порт у фабриці Cisco vPC VXLAN і навіщо потрібна команда `vpc orphan-port suspend`?',
          a: 'B1-B2: Orphan-порт — це пристрій, підключений лише до одного комутатора vPC, а `vpc orphan-port suspend` вимикає його на Secondary при втраті Peer-Link. Деталі Senior: На відміну від портів vPC, orphan-порти залишаються UP при обриві Peer-Link. Оскільки Secondary блокує свій Anycast VIP, активний orphan-порт призводить до blackholing або блокує failover HA-файрвола на Primary.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли `system nve infra-vlans` є обовʼязковою на Cisco Nexus 9000 VXLAN VTEP?',
          a: 'B1-B2: Завжди, коли на комутаторі з VXLAN є звичайні не-VXLAN VLAN із SVI або L3-маршрутизацією через vPC Peer-Link. Деталі Senior: На Cloud Scale ASIC із `feature nv overlay` не-VXLAN SVI, що проходять через Peer-Link (резервні OSPF/BGP SVI або `layer3 peer-router`), потребують глобального оголошення `system nve infra-vlans <vlan>` для коректного апаратного пересилання.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому НІКОЛИ не можна додавати VLAN із `vn-segment` до `system nve infra-vlans`?',
          a: 'B1-B2: Це ламає VXLAN-пересилання для такого VLAN. Деталі Senior: `system nve infra-vlans` перемикає апаратний конвеєр Peer-Link і SVI для VLAN у класичний режим без VXLAN. Внесення VXLAN-сегмента спричиняє помилку CLI або пошкодження інкапсуляції/декапсуляції NVE.',
          difficulty: 'Senior'
        },
        {
          q: 'Як резервний SVI underlay через vPC Peer-Link рятує ізольований Leaf при втраті всіх аплінків до Spine?',
          a: 'B1-B2: Він дає ізольованому Leaf обхідний L3-шлях високої вартості через сусідній комутатор до Spine. Деталі Senior: Якщо Leaf-1B втрачає всі Spine-лінки при живому Peer-Link, OSPF/BGP через `system nve infra-vlans` SVI (`cost 1000`) перенаправляє VXLAN-пакети через Peer-Link на Leaf-1A і далі на Spine (якщо `track` не призупинив порти vPC).',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Porty orphan, tranzyt przez Peer-Link oraz reguły system nve infra-vlans',
      designBrief:
        'Przeanalizuj różnice między portami dual-homed vPC a pojedynczymi portami orphan, mechanikę tranzytu Peer-Link, `vpc orphan-port suspend` oraz ścisłe reguły `system nve infra-vlans` dla SVI nie-VXLAN na Cloud Scale ASIC.',
      overview:
        'Nawet w wysoce nadmiarowych fabricach vPC EVPN pojedyncze urządzenia (serwery OOB, aktywno-pasywne firewalle, starsze routery) trafiają na **porty orphan** jednego Leafa. Obsługa portów orphan, tranzytu **vPC Peer-Link** oraz **VLAN-ów/SVI niebędących VXLAN** wymaga przestrzegania rygorystycznych reguł sprzętowych NX-OS. Najważniejsza z nich: każdy nie-VXLAN VLAN posiadający SVI lub ruch L3 przez Peer-Link na przełączniku z NVE wymaga jawnej deklaracji **`system nve infra-vlans`**.',
      keyConcepts: [
        {
          term: 'Porty dual-homed vPC vs pojedyncze porty orphan',
          detail: 'Port **vPC** jest przypisany do `vpc <id>` na obu węzłach; po awarii Peer-Link Secondary zawiesza porty vPC, kierując cały ruch na Primary. **Port orphan** łączy się tylko z jednym Leafem (`no vpc <id>`): po utracie Peer-Link na Secondary pozostaje domyślnie UP i powoduje blackholing, jeśli brak **`vpc orphan-port suspend`**.'
        },
        {
          term: 'Tranzyt przez Peer-Link i zapasowy routing underlay',
          detail: 'W parze VXLAN EVPN Peer-Link przenosi: (1) ramki sterujące CFS (synchronizacja MAC/ARP/IGMP), (2) klasyczne VLAN-y L2 nie-VXLAN oraz (3) ruch zapasowy po utracie wszystkich uplinków Spine lub dla portów orphan. Do **zapasowego routingu L3 underlay** (OSPF/eBGP na SVI przez Peer-Link) służy VLAN nie-VXLAN.'
        },
        {
          term: 'system nve infra-vlans oraz reguły SVI nie-VXLAN',
          detail: 'Na układach Cloud Scale z `feature nv overlay` każdy **nie-VXLAN VLAN** z aktywnym **SVI (`interface vlan`)** lub ruchem L3 przez Peer-Link MUSI zostać globalnie zadeklarowany przez **`system nve infra-vlans <vlan-id>`**. Jednocześnie **nigdy** nie wolno umieszczać w `infra-vlans` VLAN-u z przypisanym `vn-segment`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego Cloud Scale ASIC wymagają system nve infra-vlans',
          detail: 'Przy aktywnym NVE układ ASIC programuje specjalne ścieżki wewnętrznej pętli VXLAN na Peer-Link i SVI. Dyrektywa `system nve infra-vlans` nakazuje zaprogramować klasyczne przekazywanie L2/L3 przez Peer-Link (m.in. dla `layer3 peer-router` i zapasowych SVI OSPF/BGP).'
        },
        {
          title: 'Zachowanie portów orphan z `advertise-pip` i bez niego',
          detail: 'Z `advertise-pip` ruch do hosta orphan kierowany jest bezpośrednio na PIP właściciela z pominięciem Peer-Link. Jeśli jednak na Secondary padnie Peer-Link przy żywym Keepalive, Anycast VIP zostaje wyłączony; bez `vpc orphan-port suspend` firewall HA nie przełączy roli na Primary.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dodawaj VLAN-u z `vn-segment <id>` do `system nve infra-vlans` i nie przekraczaj limitu platformy dla SVI infra-VLAN. Zawsze deklaruj `system nve infra-vlans` PRZED utworzeniem `interface vlan`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `system nve infra-vlans` lub dodaniem `vpc orphan-port suspend` potwierdź gotowość pasywnego węzła HA, wykonaj `checkpoint pre-infra-vlan` i zweryfikuj `show system nve infra-vlans` + `show vpc orphan-ports`.'
        }
      ],
      cliTitles: [
        'Konfiguracja system nve infra-vlans i zapasowego SVI underlay na Peer-Link (Simulated evidence)',
        'Ochrona portów orphan oraz weryfikacja sprzętowa (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system nve infra-vlans` wypisuje `3999`, `show ip ospf neighbor` potwierdza sąsiedztwo `FULL` na `Vlan3999` z wysokim kosztem zapasowym `1000`, a `show vpc orphan-ports` wymienia `Eth1/10` z włączoną ochroną `Suspend`.',
      comparisonTable: {
        title: 'Klasyfikacja portów i VLAN-ów na przełącznikach vPC EVPN VTEP',
        headers: ['Element', 'Port dual-homed vPC', 'Pojedynczy port orphan', 'Zapasowy / peeringowy SVI nie-VXLAN'],
        rows: [
          ['Powiązanie interfejsu', '`vpc <id>` na port-channel', 'Brak `vpc` (fizyczny lub port-channel)', '`interface vlan <id>` (nie-VXLAN)'],
          ['EVPN Type-2 Next-Hop (z `advertise-pip`)', 'Wspólny Anycast VIP + Virtual RMAC', 'PIP właściciela + System RMAC', 'Nie dotyczy (Underlay / zewnętrzny L3)'],
          ['Awaria Peer-Link (węzeł Secondary)', 'Zawieszany automatycznie przez vPC', 'Pozostaje UP bez `vpc orphan-port suspend`', 'Routowany przez Peer-Link z `infra-vlans`'],
          ['Wymagana konfiguracja globalna', 'Zgodne parametry vPC Type-1', '`advertise-pip` + opcjonalnie `orphan-port suspend`', '`system nve infra-vlans <vlan>` + `layer3 peer-router`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zapasowy SVI (`Vlan3999`) dla OSPF/BGP underlay na Peer-Link zatrzymuje się w `EXSTART` lub gubi ruch mimo stanu UP/UP',
          causes: [
            'Brak `system nve infra-vlans 3999` na jednym lub obu węzłach vPC powoduje odrzucanie ramek SVI przez Cloud Scale ASIC.',
            'VLAN 3999 nie jest dopuszczony w `switchport trunk allowed vlan` na port-channelu Peer-Link.'
          ],
          resolution: [
            'Skonfiguruj `system nve infra-vlans 3999` globalnie na obu węzłach vPC i sprawdź `show system nve infra-vlans`.',
            'Zweryfikuj aktywność VLAN 3999 w `show vlan id 3999` oraz jego obecność na `show interface port-channel <peer-link> trunk`.'
          ]
        },
        {
          symptom: 'Firewall Active/Standby nie przełącza roli po awarii Peer-Link na podłączonym Leafie vPC Secondary',
          causes: [
            'Port firewalla na Leaf-1B jest portem orphan bez `vpc orphan-port suspend`, więc pozostaje w stanie UP.',
            'Ponieważ Anycast VIP na Leaf-1B został wyłączony po awarii Peer-Link, ruch wpada w czarną dziurę.'
          ],
          resolution: [
            'Skonfiguruj `vpc orphan-port suspend` na wszystkich krytycznych portach orphan urządzeń HA na obu węzłach vPC.',
            'Potwierdź w `show vpc orphan-ports`, że wszystkie krytyczne porty raportują tryb `Suspend`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zapasowy SVI underlay nie-VXLAN i test zawieszania portu orphan',
        objectives: [
          'Skonfigurować `system nve infra-vlans` dla SVI L3 na Peer-Link i zweryfikować sąsiedztwo OSPF',
          'Przetestować działanie `vpc orphan-port suspend` podczas symulowanej utraty Peer-Link'
        ],
        steps: [
          'Skonfiguruj `system nve infra-vlans 3999` oraz `interface vlan3999` z kosztem OSPF `1000` przez Peer-Link na obu węzłach.',
          'Skonfiguruj testowy port orphan `Eth1/10` z `vpc orphan-port suspend` na węźle vPC Secondary.',
          'Wyłącz port-channel Peer-Link przy działającym Keepalive i potwierdź przejście `Eth1/10` w stan `suspended by vpc`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czym jest port orphan w fabricu Cisco vPC VXLAN i dlaczego `vpc orphan-port suspend` ma kluczowe znaczenie?',
          a: 'B1-B2: Port orphan to urządzenie podłączone tylko do jednego przełącznika vPC, a `vpc orphan-port suspend` wyłącza go na Secondary przy awarii Peer-Link. Szczegóły Senior: W przeciwieństwie do portów vPC porty orphan domyślnie pozostają UP po utracie Peer-Link. Ponieważ Secondary wygasza swój Anycast VIP, aktywny port orphan powoduje blackholing lub blokuje failover firewalla HA na Primary.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy dyrektywa `system nve infra-vlans` jest obowiązkowa na Cisco Nexus 9000 VXLAN VTEP?',
          a: 'B1-B2: Zawsze gdy na przełączniku z VXLAN działają zwykłe VLAN-y nie-VXLAN z SVI lub routingiem L3 przez Peer-Link. Szczegóły Senior: Na Cloud Scale ASIC z `feature nv overlay` interfejsy SVI nie-VXLAN przechodzące przez Peer-Link (zapasowe SVI OSPF/BGP lub `layer3 peer-router`) wymagają globalnej rejestracji `system nve infra-vlans <vlan>` do poprawnego programowania sprzętowego.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego NIGDY nie wolno dodawać VLAN-u z `vn-segment` do `system nve infra-vlans`?',
          a: 'B1-B2: Powoduje to uszkodzenie przekazywania VXLAN dla tego VLAN-u. Szczegóły Senior: `system nve infra-vlans` przełącza ścieżkę sprzętową Peer-Link i SVI w tryb klasyczny bez VXLAN. Umieszczenie tam VLAN-u z `vn-segment` kończy się odrzuceniem konfiguracji lub awarią enkapsulacji/dekapsulacji NVE.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób zapasowy SVI underlay przez vPC Peer-Link chroni izolowany Leaf po utracie wszystkich uplinków Spine?',
          a: 'B1-B2: Zapewnia izolowanemu Leafowi zapasową ścieżkę L3 o wysokim koszcie przez sąsiedni przełącznik do Spine. Szczegóły Senior: Jeśli Leaf-1B straci wszystkie uplinki Spine przy działającym Peer-Link, OSPF/BGP przez SVI w `system nve infra-vlans` (`cost 1000`) przekierowuje pakiety VXLAN przez Peer-Link do Leaf-1A i dalej w górę do Spine (o ile `track` nie zawiesił portów vPC).',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-red-vpc-fabric-peering
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-vpc-fabric-peering',
    {
      title: 'vPC Fabric Peering (virtual peer-link): обмеження платформ, Spine QoS і розділення Keepalive',
      designBrief:
        'Оцініть Cisco vPC Fabric Peering (`virtual peer-link`) як заміну фізичного Peer-Link поверх Spine-Leaf Clos, включно із залежностями від платформи та релізу NX-OS, захистом DSCP/QoS через Spine і суворою ізоляцією Peer-Keepalive.',
      overview:
        'Традиційні пари vPC потребують щонайменше двох виділених фізичних інтерфейсів (часто 40G/100G QSFP28) виключно під **vPC Peer-Link**, витрачаючи дорогі порти Leaf та оптику між шафами. **Cisco vPC Fabric Peering** усуває фізичний Peer-Link, тунелюючи службовий трафік vPC (CFS/CFSoE) і резервні дані через **IP-фабрику Spine-Leaf** за допомогою **`virtual peer-link`**. Така архітектура висуває жорсткі вимоги до **підтримуваних платформ і версій NX-OS**, **пріоритезації DSCP/QoS на Spine** та повної **out-of-band ізоляції Peer-Keepalive**.',
      keyConcepts: [
        {
          term: 'Як virtual peer-link працює поверх Spine underlay',
          detail: 'У `vpc domain <id>` заміна фізичного Peer-Link на **`virtual peer-link destination <peer-pip> source <local-pip> dscp <val>`** створює VXLAN-тунель між унікальними Primary IP (PIP) обох Leaf через Spine ECMP для передачі CFS і резервного транзиту без витрати портів Leaf-to-Leaf.'
        },
        {
          term: 'Явні залежності від платформи та релізу NX-OS',
          detail: 'vPC Fabric Peering є функцією категорії **Cisco implementation-specific**, **Platform-dependent** та **Release-dependent**. Вона підтримується на комутаторах **Cloud Scale** Nexus 9300-EX, 9300-FX, 9300-FX2, 9300-FX3 і 9300-GX/GX2 у NX-OS 9.3(x)/10.x (зокрема 10.4(x)), але **не підтримується** на першому поколінні 9300-E, лінійних картах 9500 R-серії чи змішаних моделях.'
        },
        {
          term: 'Захист тунелю на Spine (DSCP/QoS) та ізоляція Peer-Keepalive',
          detail: 'Оскільки службові кадри CFS ділять лінки Spine з масовим трафіком серверів, Spine **зобовʼязані довіряти DSCP** і ставити позначений `dscp` (напр., `56` / CS6) у чергу високого пріоритету. Водночас **vPC Peer-Keepalive** MUST працювати окремим out-of-band шляхом (`mgmt0` VRF `management`), **ніколи** не проходячи через Spine underlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому Peer-Keepalive ніколи не повинен іти через Spine underlay',
          detail: 'Якщо і `virtual peer-link`, і `peer-keepalive` проходять через Spine, то ізоляція Spine або обслуговування призведе до одночасної втрати обох каналів — це спричинить **dual-active split-brain** із двома однаковими Anycast VIP. Виділений `mgmt0` (VRF `management`) зберігає незалежність детекції збоїв.'
        },
        {
          title: 'Вимоги до underlay та обмеження порівняно з фізичним Peer-Link',
          detail: 'vPC Fabric Peering вимагає **BGP EVPN VXLAN** із `peer-gateway`, `ip arp synchronize`, `ipv6 nd synchronize` і маршрутизованої доступності між PIP обох Leaf. Кожен VLAN у парі має бути привʼязаний до VXLAN `vn-segment`; класичні не-VXLAN L2 VLAN не підтримуються.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте vPC Fabric Peering без end-to-end QoS на кожному Spine-комутаторі для захисту мітки `dscp` віртуального Peer-Link. Під час мікросплесків без QoS пакети CFS втрачатимуться на Spine, що викличе розрив Peer-Link та блокування портів Secondary.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перехід між фізичним і віртуальним Peer-Link є **сервісно переривним**. Зберігайте знімки `checkpoint` і майте напоготові фізичні кабелі Peer-Link під час пілотного запуску, щоб у межах вікна змін повернутися через `rollback running-config checkpoint pre-fabric-peering`.'
        }
      ],
      cliTitles: [
        'Конфігурація vPC Fabric Peering (virtual peer-link) на Leaf-1A (Simulated evidence)',
        'Пріоритезація DSCP QoS на Spine та перевірка virtual peer-link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` звітує `vPC Peer-link status: up` через віртуальний Peer-Link (`VP`) і `Peer-keepalive status: peer is alive` у VRF `management`, `show vpc virtual-peerlink vlan consistency` проходить успішно, а лічильники QoS на Spine підтверджують потрапляння `dscp 56` у пріоритетний `qos-group 3`.',
      comparisonTable: {
        title: 'Фізичний vPC Peer-Link проти vPC Fabric Peering (virtual peer-link)',
        headers: ['Критерій', 'Фізичний vPC Peer-Link', 'vPC Fabric Peering (virtual peer-link)'],
        rows: [
          ['Витрата портів і кабелів', 'Потребує 2+ виділених портів 40G/100G і оптики', 'Нуль виділених між-Leaf портів; іде через Spine'],
          ['Платформа / реліз NX-OS', 'Усі платформи Nexus 9000 із vPC', 'Platform- і release-dependent (9300-EX/FX/FX2/FX3/GX/GX2, NX-OS 9.3+/10.x)'],
          ['Не-VXLAN L2 VLAN', 'Повна підтримка на фізичному транку', 'Не підтримується (кожен VLAN вимагає `vn-segment`)'],
          ['Залежність від Spine QoS', 'Відсутня (окремий фізичний канал)', 'Обовʼязкові довіра DSCP і пріоритетна черга на Spine'],
          ['Шлях Peer-Keepalive', 'Окремий out-of-band `mgmt0` (рекомендовано)', 'Суворий out-of-band `mgmt0` обовʼязковий (без Spine)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'vPC Fabric Peering періодично переривається під час резервного копіювання сховищ або інтенсивного East-West трафіку',
          causes: [
            'На комутаторах Spine відсутня довіра DSCP або пріоритетна черга для пакетів `virtual peer-link` (`dscp 56`), через що кадри CFS відкидаються в буферах.',
            'Underlay MTU на інтерфейсах Spine/Leaf менше 9216 байтів, що фрагментує або дропає VXLAN-інкапсульовані кадри.'
          ],
          resolution: [
            'Перевірте `show policy-map system type qos` та `show queuing interface` на Spine щодо втрат і налаштуйте DSCP QoS пріоритет.',
            'Підтвердьте `mtu 9216` на всіх underlay-інтерфейсах Leaf-to-Spine.'
          ]
        },
        {
          symptom: '`virtual peer-link` не встановлює сусідство, хоча `show ip route 10.255.1.12` показує маршрутизацію через Spine',
          causes: [
            'У команді `virtual peer-link` помилково вказано спільний Anycast VIP (`10.255.1.100`) замість унікальних PIP обох вузлів.',
            'Апаратна платформа чи версія NX-OS не підтримує програмування virtual peer-link.'
          ],
          resolution: [
            'Переконайтеся, що `virtual peer-link destination <peer-PIP> source <local-PIP>` використовує лише унікальні `/32` Primary IP на `loopback1`.',
            'Перевірте `show vpc consistency-parameters global` та матрицю сумісності NX-OS 10.4(x).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання vPC Fabric Peering і захисту DSCP на Spine',
        objectives: [
          'Налаштувати `virtual peer-link` між двома Nexus 9300-FX3/GX2 через адреси PIP',
          'Забезпечити out-of-band `mgmt0` Peer-Keepalive і пріоритезацію DSCP на Spine'
        ],
        steps: [
          'Перевірте звʼязність underlay між PIP Leaf-1A (`10.255.1.11`) і PIP Leaf-1B (`10.255.1.12`) через Spine.',
          'Налаштуйте `vpc domain 10` із `virtual peer-link destination 10.255.1.12 source 10.255.1.11 dscp 56` та `peer-keepalive` у VRF `management`.',
          'Застосуйте QoS-політику на Spine для `dscp 56` і переконайтеся через `show vpc brief`, що virtual peer-link перебуває у стані UP.'
        ]
      },
      interviewQA: [
        {
          q: 'Що саме усуває Cisco vPC Fabric Peering (`virtual peer-link`) і що використовує натомість?',
          a: 'B1-B2: Він прибирає фізичні кабелі між двома комутаторами vPC, передаючи службовий трафік Peer-Link через Spine по VXLAN. Деталі Senior: Замість двох 40G/100G портів під фізичний Peer-Link `virtual peer-link` будує VXLAN-тунель між унікальними Primary IP (PIP) обох Leaf через Spine underlay для синхронізації CFS і резервного транзиту.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому пріоритезація QoS на Spine критично необхідна для vPC Fabric Peering?',
          a: 'B1-B2: Без QoS на Spine важкий серверний трафік може відкидати службові повідомлення vPC і розривати Peer-Link. Деталі Senior: Пакетний обмін CFS ділить лінки Spine з масовими потоками даних; при перевантаженні без довіри й суворої черги для позначеного DSCP (`56`) серцебиття CFS губляться, викликаючи збій Peer-Link та блокування Secondary.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `peer-keepalive` НІКОЛИ не повинен проходити через Spine underlay при використанні `virtual peer-link`?',
          a: 'B1-B2: Якщо і Peer-Link, і Keepalive ідуть через Spine, збій Spine покладе обидва одразу і спричинить split-brain. Деталі Senior: Peer-Keepalive існує для незалежної перевірки стану партнера при обриві Peer-Link. Розміщення його в тому самому Spine underlay створює спільну точку відмови й конфлікт Anycast VIP; обовʼязковий виділений out-of-band `mgmt0` (VRF `management`).',
          difficulty: 'Senior'
        },
        {
          q: 'Які апаратні та VLAN-обмеження діють для vPC Fabric Peering у NX-OS 10.4(x)?',
          a: 'B1-B2: Функція працює лише на підтримуваних моделях Cloud Scale Nexus 9300 і не може передавати не-VXLAN L2 VLAN. Деталі Senior: vPC Fabric Peering залежить від платформи та релізу (9300-EX/FX/FX2/FX3/GX/GX2 у NX-OS 9.3+/10.x; не працює на старих 9300-E чи R-серії), вимагає VXLAN `vn-segment` для кожного VLAN і перериває сервіс при конвертації з фізичного Peer-Link.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'vPC Fabric Peering (virtual peer-link): limity platform, QoS na Spine i separacja Keepalive',
      designBrief:
        'Oceń Cisco vPC Fabric Peering (`virtual peer-link`) jako zamiennik fizycznego Peer-Link nad fabricem Spine-Leaf Clos, wraz z zależnościami sprzętowymi i NX-OS, ochroną DSCP/QoS na Spine oraz separacją Peer-Keepalive.',
      overview:
        'Tradycyjne pary vPC wymagają co najmniej dwóch dedykowanych portów fizycznych (często 40G/100G QSFP28) wyłącznie na **vPC Peer-Link**, zużywając cenne porty Leafów i światłowody między szafami. **Cisco vPC Fabric Peering** eliminuje fizyczny Peer-Link, tunelując ruch sterujący vPC (CFS/CFSoE) oraz zapasowy tranzyt przez **underlay IP Spine-Leaf** za pomocą **`virtual peer-link`**. Wymaga to jednak ścisłego spełnienia **zależności platformowych i wersji NX-OS**, **priorytetyzacji DSCP/QoS na Spine** oraz bezwzględnej **separacji Peer-Keepalive out-of-band**.',
      keyConcepts: [
        {
          term: 'Jak działa virtual peer-link nad underlayem Spine',
          detail: 'W `vpc domain <id>` zastąpienie fizycznego Peer-Link dyrektywą **`virtual peer-link destination <peer-pip> source <local-pip> dscp <val>`** tworzy tunel VXLAN między unikalnymi Primary IP (PIP) obu Leafów przez ścieżki ECMP na Spine, przenosząc CFS i zapasowy tranzyt bez zużycia portów Leaf-to-Leaf.'
        },
        {
          term: 'Jawne zależności od platformy i wydania NX-OS',
          detail: 'vPC Fabric Peering to mechanizm **Cisco implementation-specific**, **Platform-dependent** i **Release-dependent**. Jest wspierany na układach **Cloud Scale** Nexus 9300-EX, 9300-FX, 9300-FX2, 9300-FX3 oraz 9300-GX/GX2 w NX-OS 9.3(x)/10.x (w tym 10.4(x)), natomiast **nie jest obsługiwany** na starszych 9300-E, kartach 9500 R-series ani parach mieszanych.'
        },
        {
          term: 'Ochrona tunelu DSCP/QoS na Spine i separacja Peer-Keepalive',
          detail: 'Ponieważ ramki CFS współdzielą łącza Spine z masowym ruchem serwerowym, Spine **muszą ufać DSCP** i kierować oznaczony ruch (`dscp 56` / CS6) do kolejki wysokiego priorytetu. Jednocześnie **vPC Peer-Keepalive** MUSI działać osobną ścieżką out-of-band (`mgmt0` VRF `management`), **nigdy** przez underlay Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego Peer-Keepalive nie może nigdy iść przez underlay Spine',
          detail: 'Jeśli zarówno `virtual peer-link`, jak i `peer-keepalive` biegną przez Spine, izolacja lub prace na Spine zerwą oba mechanizmy naraz — prowadząc do **split-brain dual-active** i kolizji Anycast VIP. Osobny `mgmt0` (VRF `management`) gwarantuje niezależną detekcję awarii.'
        },
        {
          title: 'Wymagania underlay i ograniczenia względem fizycznego Peer-Link',
          detail: 'vPC Fabric Peering wymaga **BGP EVPN VXLAN** z `peer-gateway`, `ip arp synchronize`, `ipv6 nd synchronize` i osiągalności tras między PIP obu Leafów. Każdy VLAN w parze musi mieć mapowanie `vn-segment`; klasyczne VLAN-y L2 nie-VXLAN nie są wspierane.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj vPC Fabric Peering bez konfiguracji QoS end-to-end na każdym Spine w celu ochrony wartości `dscp` wirtualnego Peer-Link. Podczas mikropików bez QoS pakiety CFS zostaną odrzucone w buforach Spine, powodując rozłączenie Peer-Link i zawieszenie portów na Secondary.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przejście między fizycznym a wirtualnym Peer-Link jest **przerwowe dla ruchu**. Zachowaj migawki `checkpoint` oraz fizyczne okablowanie Peer-Link na etapie testów, aby w oknie serwisowym wycofać zmianę komendą `rollback running-config checkpoint pre-fabric-peering`.'
        }
      ],
      cliTitles: [
        'Konfiguracja vPC Fabric Peering (virtual peer-link) na Leaf-1A (Simulated evidence)',
        'Priorytetyzacja DSCP QoS na Spine i weryfikacja virtual peer-link (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` raportuje `vPC Peer-link status: up` przez wirtualny Peer-Link (`VP`) oraz `Peer-keepalive status: peer is alive` w VRF `management`, `show vpc virtual-peerlink vlan consistency` przechodzi poprawnie, a liczniki QoS na Spine potwierdzają mapowanie `dscp 56` do priorytetowego `qos-group 3`.',
      comparisonTable: {
        title: 'Fizyczny vPC Peer-Link vs vPC Fabric Peering (virtual peer-link)',
        headers: ['Kryterium projektu', 'Fizyczny vPC Peer-Link', 'vPC Fabric Peering (virtual peer-link)'],
        rows: [
          ['Zużycie portów i okablowania', 'Wymaga 2+ dedykowanych portów 40G/100G i optyki', 'Zero dedykowanych portów między Leafami; używa uplinków Spine'],
          ['Zakres platform / wydań', 'Wszystkie platformy Nexus 9000 z vPC', 'Platform- i release-dependent (9300-EX/FX/FX2/FX3/GX/GX2, NX-OS 9.3+/10.x)'],
          ['VLAN-y L2 nie-VXLAN', 'Natywna obsługa na fizycznym trunku L2', 'Nieobsługiwane (każdy VLAN wymaga `vn-segment`)'],
          ['Zależność od QoS na Spine', 'Brak (dedykowane łącze fizyczne)', 'Obowiązkowe zaufanie DSCP i kolejka priorytetowa na Spine'],
          ['Ścieżka Peer-Keepalive', 'Osobny out-of-band `mgmt0` (zalecany)', 'Ścisły out-of-band `mgmt0` obowiązkowy (nigdy przez Spine)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'vPC Fabric Peering zrywa nieregularnie podczas backupów storage lub dużych przepływów East-West',
          causes: [
            'Przełączniki Spine nie ufają DSCP lub nie priorytetyzują ruchu `virtual peer-link` (`dscp 56`), gubiąc pakiety CFS przy zatorach.',
            'MTU w underlay na Spine/Leaf wynosi poniżej 9216 bajtów, odrzucając ramki VXLAN CFS.'
          ],
          resolution: [
            'Sprawdź `show policy-map system type qos` oraz `show queuing interface` na Spine pod kątem odrzuceń i włącz kolejkę priorytetową dla DSCP.',
            'Potwierdź `mtu 9216` end-to-end na wszystkich łączach underlay Leaf-to-Spine.'
          ]
        },
        {
          symptom: '`virtual peer-link` nie buduje sąsiedztwa mimo poprawnej trasy w `show ip route 10.255.1.12` przez Spine',
          causes: [
            'W `virtual peer-link` omyłkowo podano wspólny Anycast VIP (`10.255.1.100`) zamiast unikalnych PIP obu węzłów.',
            'Platforma sprzętowa lub wersja NX-OS nie obsługuje programowania virtual peer-link.'
          ],
          resolution: [
            'Upewnij się, że `virtual peer-link destination <peer-PIP> source <local-PIP>` wskazuje wyłącznie na unikalne `/32` Primary IP na `loopback1`.',
            'Sprawdź `show vpc consistency-parameters global` i macierz zgodności NX-OS 10.4(x).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie vPC Fabric Peering i ochrony DSCP na Spine',
        objectives: [
          'Skonfigurować `virtual peer-link` między dwoma Nexus 9300-FX3/GX2 z użyciem adresów PIP',
          'Wymusić out-of-band `mgmt0` Peer-Keepalive oraz priorytetyzację DSCP na Spine'
        ],
        steps: [
          'Zweryfikuj osiągalność underlay między PIP Leaf-1A (`10.255.1.11`) a PIP Leaf-1B (`10.255.1.12`) przez przełączniki Spine.',
          'Skonfiguruj `vpc domain 10` z `virtual peer-link destination 10.255.1.12 source 10.255.1.11 dscp 56` i `peer-keepalive` w VRF `management`.',
          'Zastosuj politykę QoS na Spine dla `dscp 56` i potwierdź w `show vpc brief`, że virtual peer-link ma status UP.'
        ]
      },
      interviewQA: [
        {
          q: 'Co eliminuje Cisco vPC Fabric Peering (`virtual peer-link`) i co wykorzystuje w zamian?',
          a: 'B1-B2: Eliminuje fizyczne kable między dwoma przełącznikami vPC, przesyłając ruch Peer-Link przez przełączniki Spine w VXLAN. Szczegóły Senior: Zamiast poświęcać dwa porty 40G/100G na fizyczny Peer-Link, `virtual peer-link` zestawia tunel VXLAN między unikalnymi Primary IP (PIP) obu Leafów przez underlay Spine do synchronizacji CFS i ruchu zapasowego.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego priorytetyzacja QoS na Spine jest krytyczna przy stosowaniu vPC Fabric Peering?',
          a: 'B1-B2: Bez priorytetu QoS na Spine intensywny ruch serwerowy może odrzucać komunikaty sterujące vPC i zerwać Peer-Link. Szczegóły Senior: Pakiety CFS dzielą łącza Spine z masowym ruchem East-West; przy braku zaufania i kolejki ścisłego priorytetu dla oznaczonego DSCP (`56`) pakiety keepalive CFS giną w buforach, wywołując awarię Peer-Link i zawieszenie portów Secondary.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego `peer-keepalive` NIGDY nie może korzystać z underlay Spine przy włączonym `virtual peer-link`?',
          a: 'B1-B2: Gdyby oba mechanizmy szły przez Spine, awaria Spine przerwałaby oba naraz i wywołała split-brain. Szczegóły Senior: Peer-Keepalive służy do niezależnego sprawdzenia, czy partner żyje podczas awarii Peer-Link. Wspólna ścieżka przez Spine tworzy pojedynczy punkt awarii i kolizję Anycast VIP; wymagany jest osobny out-of-band `mgmt0` (VRF `management`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ograniczenia sprzętowe i VLAN-owe zawężają użycie vPC Fabric Peering w NX-OS 10.4(x)?',
          a: 'B1-B2: Działa wyłącznie na wspieranych modelach Cloud Scale Nexus 9300 i nie obsługuje klasycznych VLAN-ów L2 bez VXLAN. Szczegóły Senior: vPC Fabric Peering zależy od platformy i wydania (9300-EX/FX/FX2/FX3/GX/GX2 w NX-OS 9.3+/10.x; brak wsparcia na starszych 9300-E i serii R), wymaga mapowania `vn-segment` dla każdego VLAN-u, a konwersja z fizycznego Peer-Link przerywa ruch.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-red-vpc-vtep-failures
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-vpc-vtep-failures',
    {
      title: 'Механіка відмов vPC VTEP: втрата вузла, Peer-Link, NVE та порядок збіжності',
      designBrief:
        'Простежте точну хронологію відмови та відновлення при втраті вузла vPC, обриві Peer-Link, вимкненні NVE та ізоляції аплінків до Spine, включно з обʼєктами `track` і таймерами `delay restore`.',
      overview:
        'Проєктування пари vPC Anycast VTEP вимагає розуміння не лише сталого ECMP-пересилання, а й точної **хронологічної послідовності подій control plane та data plane** під час аварії й відновлення. У фабриці EVPN VXLAN дві окремі підсистеми — **vPC** (на рівні доступу) та **OSPF/BGP/NVE** (в underlay/overlay) — сходяться за різний час. Якщо vPC розблокує порти доступу раніше, ніж NVE та BGP EVPN завантажать маршрути, трафік потрапить у чорну діру.',
      keyConcepts: [
        {
          term: 'Втрата Peer-Link (при живому Keepalive) і пригнічення Anycast VIP',
          detail: 'Коли Peer-Link падає при живому Peer-Keepalive, **vPC Secondary** виконує дві критичні дії: (1) призупиняє всі свої порти `vpc` (та `vpc orphan-port suspend`), переводячи весь трафік на Primary; (2) **вимикає свій Anycast VIP**, щоб віддалені VTEP припинили хешувати VXLAN-пакети на Secondary.'
        },
        {
          term: 'Ізоляція аплінків та відстеження обʼєктів (`track` на NVE / аплінках)',
          detail: 'Якщо Leaf-1A втрачає **всі аплінки до Spine**, але Peer-Link і порти серверів залишаються UP, без `track` Leaf-1A продовжує приймати кадри й губить їх або перевантажує Peer-Link. Налаштування **`track <id> interface nve1 line-protocol`** у парі з **`boolean or`** по всіх Spine-аплінках та привʼязка `track` у `vpc domain` примусово блокують порти ізольованого Leaf.'
        },
        {
          term: 'Запобіжники порядку відновлення: delay restore, interface-vlan і orphan-port',
          detail: 'Після перезавантаження Leaf фізичні порти й Peer-Link піднімаються за лічені секунди — **раніше** за збіжність OSPF/BGP EVPN і програмування таблиць NVE. Таймери **`delay restore <sec>`** (зазвичай 60–120 с у великих EVPN-фабриках), **`delay restore interface-vlan <sec>`** та **`delay restore orphan-port <sec>`** утримують порти доступу до повної готовності overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовність відмови: повна втрата вузла vPC проти вимкнення NVE',
          detail: 'При повному вимкненні Leaf-1B LACP-порт падає на хостах, IGP/BFD знімає шляхи Leaf-1B, а BGP EVPN відкликає його PIP-маршрути, поки VIP на Leaf-1A працює. Натомість адмін-вимкнення `interface nve1` зупиняє декапсуляцію при живих портах серверів, якщо відсутній `track interface nve1`!'
        },
        {
          title: 'Послідовність відновлення: чому overlay має зійтися до доступу',
          detail: 'Правильний порядок після перезавантаження: (1) `mgmt0` Peer-Keepalive UP -> (2) Аплінки Spine і IGP underlay UP -> (3) Peer-Link UP і синхронізація CFS -> (4) MP-BGP EVPN `Established` і заповнення L2RIB/FIB -> (5) Завершення `delay restore` -> (6) Відкриття SVI (`delay restore interface-vlan`) і портів vPC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не задавайте `delay restore 0` і не встановлюйте таймер меншим за реальний час повної збіжності BGP EVPN. Передчасне підняття портів vPC спричинить 50% втрату трафіку на щойно завантаженому Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною таймерів `delay restore` чи `track` зніміть `checkpoint pre-vpc-timers`. Якщо помилкова логіка `track` (`boolean and` замість `boolean or` на аплінках) хибно блокує vPC при втраті одного лінка, зніміть `track` або відкотіться через `rollback running-config checkpoint pre-vpc-timers`.'
        }
      ],
      cliTitles: [
        'Таймери збіжності vPC і відстеження аплінків/NVE через track (Simulated evidence)',
        'Аудит стану track, пригнічення VIP і таймерів відновлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show track brief` показує `Track 30` у стані `UP` (`boolean and` від NVE та `boolean or` обох Spine-аплінків), `show vpc brief` відображає `Delay restore` = `90s` і `Track object` = `30`, а вимкнення обох Spine-аплінків переводить `Track 30` у `DOWN`, чисто блокуючи порти vPC.',
      troubleshooting: [
        {
          symptom: 'Після перезавантаження Leaf vPC спостерігається 15–40 секунд втрати пакетів попри статус `up` у `show vpc`',
          causes: [
            'Значення `delay restore` замале (напр., `10` чи `0` секунд), через що порти vPC відкриваються до завершення завантаження маршрутів BGP EVPN.',
            '`delay restore interface-vlan` закінчився до синхронізації L3VNI та Anycast Gateway SVI.'
          ],
          resolution: [
            'Виміряйте час повної збіжності BGP EVPN + NVE і задайте `delay restore 90` (або `120`) і `delay restore orphan-port 90`.',
            'Перевірте, що таймери BGP `graceful-restart` / `update-delay` не перевищують `delay restore`.'
          ]
        },
        {
          symptom: 'Один vPC Leaf втратив усі аплінки до Spine (`Eth1/49`, `Eth1/50`), але тримає серверні порти vPC у стані UP',
          causes: [
            'У `vpc domain <id>` не налаштовано `track` для моніторингу Spine-аплінків та `interface nve1`.',
            'У списку `track` помилково використано `boolean and` замість `boolean or` для аплінків.'
          ],
          resolution: [
            'Створіть `track 10` (`boolean or`) для всіх Spine-аплінків у звʼязці з `interface nve1` (`boolean and`) і привʼяжіть `track <id>` у `vpc domain`.',
            'Перевірте `show track`: втрата одного аплінка має тримати `Track 10` у `UP`, а втрата всіх — переводити `Track 30` у `DOWN`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка порядку відмови та відновлення на vPC VTEP',
        objectives: [
          'Налаштувати комбінований `boolean or` + `boolean and` `track` для Spine-аплінків і `nve1`',
          'Простежити затримку `delay restore` під час імітованого відновлення вузла'
        ],
        steps: [
          'Налаштуйте `track 10` (`boolean or` для Spine-аплінків), `track 20` (`interface nve1`) і `track 30` (`boolean and`) у `vpc domain 10`.',
          'Вимкніть один Spine-аплінк і переконайтеся, що vPC лишається UP; вимкніть усі Spine-аплінки й зафіксуйте спрацювання `Track 30`.',
          'Поверніть аплінки або перезавантажте Secondary, звіривши час збіжності BGP EVPN із відліком `delay restore`.'
        ]
      },
      interviewQA: [
        {
          q: 'Що відбувається зі спільним Anycast VIP на вузлі vPC Secondary, коли падає Peer-Link при живому Peer-Keepalive?',
          a: 'B1-B2: Вузол Secondary блокує свої порти vPC і вимикає спільний Anycast VIP, щоб віддалені комутатори перестали слати йому VXLAN-трафік. Деталі Senior: При обриві Peer-Link і живому Keepalive Secondary призупиняє всі порти `vpc` (та `orphan-port suspend`) і придушує анонс/пересилання Anycast VIP, змушуючи віддалені VTEP перейти по underlay на Primary.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо використовувати `boolean or` для Spine-аплінків усередині обʼєкта `track` для домену vPC?',
          a: 'B1-B2: Щоб комутатор блокував серверні порти лише при падінні ВСІХ аплінків до Spine, а не одного з них. Деталі Senior: Якщо використати `boolean and` або трекати один інтерфейс, відмова єдиного лінка до Spine помилково покладе весь vPC Leaf. Комбінація `boolean or` по всіх аплінках спрацьовує в `DOWN` лише при повній ізоляції від Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому `delay restore` критично важливий під час відновлення vPC VTEP після перезавантаження?',
          a: 'B1-B2: Він тримає серверні порти закритими, доки BGP EVPN і VXLAN-таблиці повністю не завантажаться. Деталі Senior: Інтерфейси LACP і Peer-Link піднімаються значно швидше за сесії OSPF/BGP EVPN і програмування RIB/L2RIB. Без достатнього `delay restore` (60–120 с) хости почнуть слати 50% трафіку на Leaf із порожньою таблицею маршрутів.',
          difficulty: 'Senior'
        },
        {
          q: 'У якому точному порядку мають зійтися control і data plane при поверненні vPC VTEP в роботу?',
          a: 'B1-B2: Спершу Keepalive і Spine underlay, далі Peer-Link та BGP EVPN, і лише наприкінці — серверні порти vPC. Деталі Senior: Детермінований порядок: (1) `mgmt0` Peer-Keepalive, (2) Spine-аплінки й IGP, (3) Peer-Link і синхронізація CFS MAC/ARP, (4) BGP EVPN `Established` та інсталяція маршрутів NVE/FIB, (5) закінчення `delay restore` для SVI і портів vPC/orphan.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Mechanika awarii vPC VTEP: utrata węzła, Peer-Link, NVE oraz kolejność zbieżności',
      designBrief:
        'Prześledź dokładną chronologię awarii i odzyskiwania przy utracie węzła vPC, zerwaniu Peer-Link, wyłączeniu NVE oraz izolacji uplinków Spine, z uwzględnieniem obiektów `track` i timerów `delay restore`.',
      overview:
        'Projektowanie pary vPC Anycast VTEP wymaga zrozumienia nie tylko statycznego ECMP, lecz także ścisłej **kolejności zdarzeń w control plane i data plane** podczas awarii i powrotu do pracy. W fabricu EVPN VXLAN dwie warstwy — **vPC** (na brzegu dostępowym) i **OSPF/BGP/NVE** (w underlay/overlay) — osiągają zbieżność w różnym czasie. Odblokowanie portów hostów przed załadowaniem tras EVPN powoduje czarny otwór w ruchu.',
      keyConcepts: [
        {
          term: 'Utrata Peer-Link (przy żywym Keepalive) i wygaszenie Anycast VIP',
          detail: 'Gdy Peer-Link padnie przy aktywnym Peer-Keepalive, **vPC Secondary** wykonuje dwie akcje: (1) zawiesza wszystkie porty `vpc` (oraz `vpc orphan-port suspend`), przenosząc ruch na Primary; (2) **wyłącza swój Anycast VIP**, aby zdalne VTEP przestały kierować pakiety VXLAN do Secondary.'
        },
        {
          term: 'Izolacja uplinków i śledzenie obiektów (`track` na NVE / uplinkach)',
          detail: 'Jeśli Leaf-1A straci **wszystkie uplinki do Spine**, ale Peer-Link i porty serwerów pozostają UP, bez `track` Leaf-1A nadal przyjmuje ruch i gubi go lub wysyca Peer-Link. Konfiguracja **`track <id> interface nve1 line-protocol`** w parze z **`boolean or`** na uplinkach Spine i podpięciem `track` w `vpc domain` automatycznie zawiesza porty odizolowanego Leafa.'
        },
        {
          term: 'Bezpieczniki kolejności powrotu: delay restore, interface-vlan i orphan-port',
          detail: 'Po restarcie Leafa porty fizyczne i Peer-Link podnoszą się w kilka sekund — **zanim** zbiegną się OSPF/BGP EVPN i NVE zaprogramuje tablice. Timery **`delay restore <sec>`** (typowo 60–120 s w dużych fabricach EVPN), **`delay restore interface-vlan <sec>`** i **`delay restore orphan-port <sec>`** wstrzymują porty dostępowe do pełnej gotowości overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencja awarii: pełna utrata węzła vPC vs wyłączenie NVE',
          detail: 'Przy całkowitym zaniku Leaf-1B porty LACP hostów padają, IGP/BFD usuwa ścieżki Leaf-1B, a BGP EVPN wycofuje jego trasy PIP przy utrzymanym VIP na Leaf-1A. Natomiast administracyjne `shutdown` na `interface nve1` wyłącza dekapsulację przy żywych portach serwerowych, jeśli brak `track interface nve1`!'
        },
        {
          title: 'Sekwencja powrotu: dlaczego overlay musi zbiec się przed dostępem',
          detail: 'Właściwa kolejność po restarcie: (1) `mgmt0` Peer-Keepalive UP -> (2) Uplinki Spine i IGP underlay UP -> (3) Peer-Link UP i synchronizacja CFS -> (4) MP-BGP EVPN `Established` oraz zapełnienie L2RIB/FIB -> (5) Wygaśnięcie `delay restore` -> (6) Otwarcie SVI (`delay restore interface-vlan`) i portów vPC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie ustawiaj `delay restore 0` ani wartości niższej niż rzeczywisty czas pełnej zbieżności BGP EVPN. Zbyt wczesne odblokowanie portów vPC powoduje 50% utraty pakietów na świeżo uruchomionym Leafie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą timerów `delay restore` lub `track` wykonaj `checkpoint pre-vpc-timers`. Gdy błędna logika `track` (`boolean and` zamiast `boolean or` na uplinkach) fałszywie zawiesza vPC przy utracie jednego łącza, usuń `track` lub cofnij przez `rollback running-config checkpoint pre-vpc-timers`.'
        }
      ],
      cliTitles: [
        'Timery zbieżności vPC i śledzenie uplinków/NVE przez track (Simulated evidence)',
        'Audyt stanu track, wygaszenia VIP oraz timerów odzyskiwania (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show track brief` pokazuje `Track 30` w stanie `UP` (`boolean and` dla NVE oraz `boolean or` obu uplinków Spine), `show vpc brief` wyświetla `Delay restore` = `90s` i `Track object` = `30`, a wyłączenie obu uplinków Spine zmienia `Track 30` na `DOWN`, czysto zawieszając porty vPC.',
      troubleshooting: [
        {
          symptom: 'Po restarcie Leafa vPC występuje 15–40 sekund utraty pakietów mimo statusu `up` w `show vpc`',
          causes: [
            'Wartość `delay restore` jest za krótka (np. `10` lub `0` sekund), przez co porty vPC podnoszą się przed pobraniem pełnych tras BGP EVPN.',
            '`delay restore interface-vlan` wygasł przed synchronizacją L3VNI i Anycast Gateway SVI.'
          ],
          resolution: [
            'Zmierz pełny czas zbieżności BGP EVPN + NVE i ustaw `delay restore 90` (lub `120`) oraz `delay restore orphan-port 90`.',
            'Upewnij się, że timery BGP `graceful-restart` / `update-delay` nie przekraczają `delay restore`.'
          ]
        },
        {
          symptom: 'Jeden Leaf vPC stracił wszystkie uplinki Spine (`Eth1/49`, `Eth1/50`), ale utrzymuje porty serwerowe vPC w stanie UP',
          causes: [
            'W `vpc domain <id>` nie skonfigurowano obiektu `track` monitorującego uplinki Spine oraz `interface nve1`.',
            'W liście `track` użyto `boolean and` zamiast `boolean or` dla uplinków.'
          ],
          resolution: [
            'Zbuduj `track 10` (`boolean or`) dla wszystkich uplinków Spine w połączeniu z `interface nve1` (`boolean and`) i podepnij `track <id>` pod `vpc domain`.',
            'Sprawdź `show track`: awaria jednego uplinku musi utrzymywać `Track 10` w `UP`, a awaria wszystkich — przełączyć `Track 30` na `DOWN`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja kolejności awarii i odzyskiwania na vPC VTEP',
        objectives: [
          'Skonfigurować złożony obiekt `track` (`boolean or` + `boolean and`) dla uplinków Spine i `nve1`',
          'Zaobserwować działanie wstrzymania `delay restore` podczas symulowanego powrotu węzła'
        ],
        steps: [
          'Skonfiguruj `track 10` (`boolean or` na uplinkach Spine), `track 20` (`interface nve1`) oraz `track 30` (`boolean and`) w `vpc domain 10`.',
          'Wyłącz jeden uplink Spine i potwierdź utrzymanie vPC w UP; wyłącz wszystkie uplinki Spine i sprawdź zadziałanie `Track 30`.',
          'Przywróć uplinki lub zrestartuj Secondary, porównując czas zbieżności BGP EVPN z odliczaniem `delay restore`.'
        ]
      },
      interviewQA: [
        {
          q: 'Co dzieje się ze wspólnym Anycast VIP na węźle vPC Secondary, gdy Peer-Link ulegnie awarii przy działającym Peer-Keepalive?',
          a: 'B1-B2: Węzeł Secondary wyłącza swoje porty vPC i dezaktywuje wspólny Anycast VIP, aby zdalne przełączniki przestały wysyłać mu ruch VXLAN. Szczegóły Senior: Po utracie Peer-Link przy żywym Keepalive Secondary zawiesza wszystkie porty `vpc` (oraz `orphan-port suspend`) i wygasza Anycast VIP w NVE, zmuszając zdalne VTEP do przejścia po underlay na Primary.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego używamy `boolean or` dla uplinków Spine wewnątrz obiektu `track` dla domeny vPC?',
          a: 'B1-B2: Aby przełącznik zawiesił porty serwerowe dopiero po awarii WSZYSTKICH uplinków Spine, a nie jednego łącza. Szczegóły Senior: Użycie `boolean and` lub śledzenie pojedynczego portu spowodowałoby fałszywe wyłączenie całego Leafa przy awarii jednego kabla do Spine. Lista `boolean or` przechodzi w `DOWN` wyłącznie przy pełnej izolacji od warstwy Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego parametr `delay restore` jest kluczowy podczas powrotu vPC VTEP po restarcie?',
          a: 'B1-B2: Przytrzymuje porty serwerowe wyłączone do czasu pełnego załadowania tras BGP EVPN i tablic VXLAN. Szczegóły Senior: Porty LACP oraz Peer-Link podnoszą się dużo szybciej niż sesje OSPF/BGP EVPN i programowanie sprzętowego RIB/L2RIB. Bez odpowiedniego `delay restore` (60–120 s) hosty skierują 50% ruchu w pustą tablicę routingu.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej dokładnej kolejności muszą zbiec się płaszczyzny control i data plane podczas powrotu vPC VTEP do służby?',
          a: 'B1-B2: Najpierw Keepalive i underlay Spine, następnie Peer-Link i BGP EVPN, a na końcu porty serwerowe vPC. Szczegóły Senior: Deterministyczna kolejność to: (1) `mgmt0` Peer-Keepalive, (2) uplinki Spine i IGP, (3) Peer-Link i synchronizacja CFS MAC/ARP, (4) BGP EVPN `Established` oraz instalacja tras NVE/FIB, (5) wygaśnięcie `delay restore` otwierające SVI i porty vPC/orphan.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-red-esi-lag-fundamentals
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-esi-lag-fundamentals',
    {
      title: 'Стандартний EVPN Multihoming (ESI-LAG): RFC 7432/8365 Type-1 і Type-4 та ліміти NX-OS',
      designBrief:
        'Опануйте стандартний EVPN Multihoming (RFC 7432 / RFC 8365): 10-байтовий Ethernet Segment Identifier (ESI), маршрути Type-1 (AD-per-ESI і AD-per-EVI) та Type-4 (ES), режими Single-Active vs All-Active і явні обмеження платформ/релізів Cisco NX-OS.',
      overview:
        'Попри домінування vPC Anycast VTEP у мережах Nexus 9000, стандарти **RFC 7432 та RFC 8365** описують відкриту вендор-незалежну альтернативу — **EVPN Multihoming (ESI-LAG)**. Замість пропрієтарних vPC Peer-Link і Peer-Keepalive підключені Leaf-комутатори ділять **10-байтовий Ethernet Segment Identifier (ESI)** на LACP-бандлі й координуються виключно через **MP-BGP EVPN Type-1 та Type-4**. Це масштабує резервування на 2, 3, 4+ вузлів, але в Cisco NX-OS накладає суворі **обмеження платформ, релізів і взаємодії функцій**.',
      keyConcepts: [
        {
          term: 'Структура 10-байтового Ethernet Segment Identifier (ESI)',
          detail: 'Кожен багатоплечовий сегмент доступу отримує глобально унікальний 10-байтовий **ESI** (`Type [1B] + Value [9B]`). **Type 0** (`00:...`) задається вручну, **Type 1** (`01:...`) виводиться з LACP System MAC + Admin Key, **Type 3** (`03:...`) — з MAC-адреси комутатора та дискримінатора. Нульовий ESI позначає single-homed порт.'
        },
        {
          term: 'EVPN Route Type-1 (AD-per-ESI і AD-per-EVI) та Route Type-4 (ES)',
          detail: '**Type-1 AD-per-ESI** (Ethernet Tag = `0xFFFFFFFF`, несе режим Single/All-Active і ESI Label) забезпечує швидке масове відкликання маршрутів. **Type-1 AD-per-EVI** (привʼязаний до VNI/EVI) вмикає **Aliasing** (ECMP між PE). **Type-4 ES** передає ESI + Originating Router IP зі спеціальним **ES-Import Route Target** для взаємного виявлення PE і вибору DF.'
        },
        {
          term: 'Single-Active проти All-Active та обмеження Cisco NX-OS',
          detail: 'У **All-Active** сервер балансує трафік по всіх LACP-лінках одночасно; у **Single-Active** на сегмент працює один активний вузол. **Уточнення для Cisco NX-OS**: стандартний `evpn multihoming` на NX-OS є **Platform-dependent і Release-dependent** (окремі Nexus 9300-EX/FX/FX2/FX3/GX на NX-OS 10.2(x)/10.3(x)/10.4(x)), **несумісний із `feature vpc` на тому самому комутаторі** й має окремі ліміти масштабу L2VNI/L3VNI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Як ESI-LAG прибирає vPC Peer-Link і відкриває N-стороннє резервування',
          detail: 'Оскільки Type-2 MAC/IP містить **10-байтовий ESI**, а Type-1 AD рекламує доступність цього ESI від кожного підключеного PE, сам BGP EVPN синхронізує мобільність MAC та Aliasing ECMP між **довільною кількістю N вузлів** (2, 3, 4+ Leaf) без фізичного або віртуального Peer-Link.'
        },
        {
          title: 'ES-Import Route Target і фільтрація на Spine RR',
          detail: 'Маршрути Type-4 несуть автоматичний **ES-Import Route Target** (`06:02:<6-байтовий MAC>`), який імпортують лише вузли з тим самим ESI. Якщо Spine Route Reflector не має `retain route-target all` або фільтрує розширені спільноти, Type-4 не дійде до партнерів і вибір DF зламається.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте одночасно `feature vpc` і `evpn multihoming` на одному Nexus 9000 — NX-OS блокує їх через конфлікт конвеєрів L2RIB/NVE. В All-Active ESI-LAG усі PE сегмента MUST мати ідентичний **LACP System-ID (`lacp system-mac` / `lacp system-priority`)**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Міграція з vPC на EVPN ESI-LAG вимагає повної перебудови вузлів (функції взаємовиключні). Перед активацією перевірте сумісність платформи в NX-OS 10.4(x), зніміть `checkpoint pre-evpn-mh` і тримайте шлях відкату через `rollback running-config checkpoint pre-evpn-mh`.'
        }
      ],
      cliTitles: [
        'Конфігурація EVPN Multihoming (ESI-LAG) у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка Type-1 AD, Type-4 ES і привʼязки ESI в NX-OS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve ethernet-segment` показує ESI `03aa.bbcc.dd00.0100.0010` у стані `Up` (`All-Active`) з однаковим LACP System-ID на Leaf-1A і Leaf-1B; `show bgp l2vpn evpn route-type 1` містить AD-per-ESI (`[0xffffffff]`) і AD-per-EVI, а `route-type 4` підтверджує виявлення обох PE через ES-Import RT.',
      comparisonTable: {
        title: 'Ролі маршрутів EVPN Type-1 і Type-4 у механізмі ESI-LAG',
        headers: ['Тип маршруту EVPN', 'Ключові поля NLRI', 'Область Route Target', 'Основна функція відмовостійкості'],
        rows: [
          ['Type-1 (AD per-ESI)', '`RD`, `ESI (10B)`, `Eth-Tag = MAX (0xFFFFFFFF)`', 'Усі RT EVI/VNI на цьому ES', 'Швидке масове відкликання і режим (All-Active vs Single-Active)'],
          ['Type-1 (AD per-EVI)', '`RD`, `ESI (10B)`, `Eth-Tag (0/VLAN)`, `VNI/Label`', 'RT конкретного EVI / L2VNI', 'Aliasing (балансування ECMP між PE) і резервний шлях'],
          ['Type-2 (MAC/IP з ESI)', '`RD`, `ESI (10B)`, `MAC`, `IP`, `VNI`', 'RT конкретного EVI / L2VNI', 'Синхронізація вивченого MAC/IP хоста з ненульовим ESI'],
          ['Type-4 (Ethernet Segment)', '`RD`, `ESI (10B)`, `Originating Router IP`', 'ES-Import RT (із ESI)', 'Виявлення партнерів на спільному ES для вибору DF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Двопідключений сервер переводить один лінк port-channel у `suspended` або `individual` на Leaf із ESI-LAG',
          causes: [
            'Leaf-1A та Leaf-1B надсилають серверу різні LACP System-ID (`lacp system-mac` / `lacp system-priority`).',
            'На двох Leaf налаштовано різні 10-байтові рядки `esi`.'
          ],
          resolution: [
            'Налаштуйте ідентичні `lacp system-mac` і `lacp system-priority` на всіх PE, що обслуговують спільний ESI.',
            'Перевірте однаковий 10-байтовий `esi` через `show evpn multihoming ethernet-segment`.'
          ]
        },
        {
          symptom: 'Маршрути Type-4 є на Spine RR, але Leaf-1B не бачить Leaf-1A як партнера на Ethernet Segment',
          causes: [
            'Spine RR або route-map ріже Extended Communities чи не має `retain route-target all`, через що губиться `ES-Import RT`.',
            'Невідповідність типу форматування ESI (Type-0 проти Type-3) сформувала різні ES-Import RT.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn route-type 4 detail` на обох Leaf та Spine RR на збіг `ES-Import RT` і `send-community extended`.',
            'Увімкніть `retain route-target all` на Spine RR під `address-family l2vpn evpn`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інспекція control plane RFC 7432 Type-1 та Type-4 в ESI-LAG',
        objectives: [
          'Налаштувати спільний 10-байтовий ESI та LACP System-MAC на двох Leaf без vPC',
          'Перевірити маршрути Type-1 AD-per-ESI, Type-1 AD-per-EVI та Type-4 ES у BGP EVPN'
        ],
        steps: [
          'Переконайтеся, що `feature vpc` вимкнено, й активуйте `evpn multihoming` на Leaf-1A та Leaf-1B.',
          'Налаштуйте `port-channel10` з ідентичним `lacp system-mac 0000.5e00.5301` та `esi 03aa.bbcc.dd00.0100.0010` на обох Leaf.',
          'Перегляньте `show bgp l2vpn evpn route-type 1` і `route-type 4`, підтвердивши обмін ES-Import RT і маршрутами AD.'
        ]
      },
      interviewQA: [
        {
          q: 'Яке призначення 10-байтового Ethernet Segment Identifier (ESI) у стандартному RFC 7432 EVPN Multihoming?',
          a: 'B1-B2: ESI — це унікальний ідентифікатор спільного пучка лінків до сервера, завдяки якому комутатори координуються без Peer-Link. Деталі Senior: Усі Leaf одного багатоплечового доступу поділяють ідентичний 10-байтовий ESI (Type 0/1/3). BGP EVPN вкладає ESI в маршрути Type-1, Type-2 і Type-4 для вибору DF, Aliasing ECMP і Split-Horizon.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чим відрізняються маршрути EVPN Type-1 AD-per-ESI та Type-1 AD-per-EVI?',
          a: 'B1-B2: AD-per-ESI забезпечує швидке масове відкликання для всього пучка, а AD-per-EVI — балансування ECMP для кожного VLAN/VNI. Деталі Senior: Type-1 AD-per-ESI має Ethernet Tag = `0xFFFFFFFF`, несе режим (All-Active/Single-Active) і дозволяє одним відкликанням прибрати тисячі MAC. Type-1 AD-per-EVI привʼязаний до конкретного EVI/VNI й дає змогу віддаленим Leaf робити Aliasing ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яку роль виконує EVPN Route Type-4 і як ES-Import Route Target оптимізує масштабування?',
          a: 'B1-B2: Type-4 допомагає комутаторам одного сервера знайти одне одного для вибору DF, а ES-Import RT відсікає зайві комутатори. Деталі Senior: Кожен PE генерує Type-4 із ESI та своїм Originating Router IP, позначений автоматичним ES-Import RT із 6 байтів MAC у ESI. Маршрут імпортують лише PE, налаштовані на той самий ESI.',
          difficulty: 'Senior'
        },
        {
          q: 'Які основні платформні й архітектурні обмеження має EVPN Multihoming (ESI-LAG) у Cisco NX-OS 10.4(x) порівняно з vPC?',
          a: 'B1-B2: На Nexus 9000 EVPN-MH підтримується лише на певних моделях Cloud Scale і версіях NX-OS та не поєднується з vPC на одному комутаторі. Деталі Senior: Функція `evpn multihoming` є platform- і release-dependent (9300-EX/FX/FX2/FX3/GX на NX-OS 10.2+/10.4+), взаємовиключна з `feature vpc`, вимагає єдиного LACP `system-mac` та має окремі ліміти реплікації й кількості VNI у реліз-нотах 10.4(x).',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Standardowy EVPN Multihoming (ESI-LAG): RFC 7432/8365 Type-1 i Type-4 oraz limity NX-OS',
      designBrief:
        'Opanuj standardowy EVPN Multihoming (RFC 7432 / RFC 8365): 10-bajtowy Ethernet Segment Identifier (ESI), trasy Type-1 (AD-per-ESI i AD-per-EVI) oraz Type-4 (ES), tryby Single-Active vs All-Active i jawne limity platform/wydań Cisco NX-OS.',
      overview:
        'Choć w sieciach Nexus 9000 dominuje vPC Anycast VTEP, standardy **RFC 7432 i RFC 8365** definiują otwartą, niezależną od producenta alternatywę: **EVPN Multihoming (ESI-LAG)**. Zamiast własnościowych mechanizmów vPC Peer-Link i Peer-Keepalive podłączone Leafy współdzielą **10-bajtowy identyfikator Ethernet Segment Identifier (ESI)** na wiązce LACP i koordynują pracę wyłącznie poprzez **MP-BGP EVPN Type-1 i Type-4**. Skaluje to nadmiarowość na 2, 3, 4+ węzłów, lecz w NX-OS podlega ścisłym **limitom platform, wydań i wykluczeń funkcji**.',
      keyConcepts: [
        {
          term: 'Struktura 10-bajtowego Ethernet Segment Identifier (ESI)',
          detail: 'Każda wielodostępowa wiązka otrzymuje globalnie unikalny 10-bajtowy **ESI** (`Type [1B] + Value [9B]`). **Type 0** (`00:...`) jest konfigurowany ręcznie, **Type 1** (`01:...`) pochodzi z LACP System MAC + Admin Key, a **Type 3** (`03:...`) z MAC przełącznika i dyskryminatora. Zerowy ESI oznacza port single-homed.'
        },
        {
          term: 'EVPN Route Type-1 (AD-per-ESI i AD-per-EVI) oraz Route Type-4 (ES)',
          detail: '**Type-1 AD-per-ESI** (Ethernet Tag = `0xFFFFFFFF`, niesie tryb Single/All-Active i ESI Label) umożliwia szybkie masowe wycofanie tras. **Type-1 AD-per-EVI** (w zakresie VNI/EVI) uruchamia **Aliasing** (ECMP między PE). **Type-4 ES** przenosi ESI + Originating Router IP ze specjalnym **ES-Import Route Target** do wzajemnego odkrywania PE i elekcji DF.'
        },
        {
          term: 'Single-Active vs All-Active oraz limity Cisco NX-OS',
          detail: 'W trybie **All-Active** host równoważy ruch po wszystkich łączach LACP naraz; w **Single-Active** aktywny jest jeden węzeł. **Wyjaśnienie dla Cisco NX-OS**: standardowy `evpn multihoming` w NX-OS jest **Platform-dependent i Release-dependent** (wybrane Nexus 9300-EX/FX/FX2/FX3/GX w NX-OS 10.2(x)/10.3(x)/10.4(x)), **wyklucza się z `feature vpc` na tym samym przełączniku** i ma odrębne limity skali L2VNI/L3VNI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Jak ESI-LAG eliminuje vPC Peer-Link i odblokowuje N-drożną nadmiarowość',
          detail: 'Ponieważ trasy Type-2 MAC/IP zawierają **10-bajtowy ESI**, a Type-1 AD ogłaszają osiągalność tego ESI z każdego podłączonego PE, sam protokół BGP EVPN obsługuje synchronizację MAC oraz Aliasing ECMP między **dowolną liczbą N węzłów** (2, 3, 4+ Leafy) bez fizycznego ani wirtualnego Peer-Link.'
        },
        {
          title: 'ES-Import Route Target i filtrowanie na Spine RR',
          detail: 'Trasy Type-4 niosą automatyczny **ES-Import Route Target** (`06:02:<6-bajtowy MAC>`), importowany wyłącznie przez węzły z tym samym ESI. Jeśli Spine Route Reflector nie ma `retain route-target all` lub wycina rozszerzone społeczności, Type-4 nie dotrze do partnerów, psując elekcję DF.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj jednocześnie `feature vpc` i `evpn multihoming` na jednym Nexus 9000 — NX-OS wymusza wzajemne wykluczenie ze względu na kolizję ścieżek L2RIB/NVE. W All-Active ESI-LAG wszystkie PE muszą prezentować identyczny **LACP System-ID (`lacp system-mac` / `lacp system-priority`)**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Migracja z vPC do EVPN ESI-LAG wymaga przebudowy pary Leafów (funkcje się wykluczają). Przed aktywacją zweryfikuj zgodność sprzętową w NX-OS 10.4(x), wykonaj `checkpoint pre-evpn-mh` i zachowaj wycofanie przez `rollback running-config checkpoint pre-evpn-mh`.'
        }
      ],
      cliTitles: [
        'Konfiguracja EVPN Multihoming (ESI-LAG) w NX-OS 10.4(x) (Simulated evidence)',
        'Inspekcja tras Type-1 AD, Type-4 ES i powiązań ESI w NX-OS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve ethernet-segment` wyświetla ESI `03aa.bbcc.dd00.0100.0010` w stanie `Up` (`All-Active`) z identycznym LACP System-ID na Leaf-1A i Leaf-1B; `show bgp l2vpn evpn route-type 1` zawiera AD-per-ESI (`[0xffffffff]`) oraz AD-per-EVI, a `route-type 4` potwierdza wykrycie obu PE przez ES-Import RT.',
      comparisonTable: {
        title: 'Role tras EVPN Type-1 i Type-4 w architekturze ESI-LAG',
        headers: ['Typ trasy EVPN', 'Kluczowe pola NLRI', 'Zakres Route Target', 'Główna funkcja niezawodności'],
        rows: [
          ['Type-1 (AD per-ESI)', '`RD`, `ESI (10B)`, `Eth-Tag = MAX (0xFFFFFFFF)`', 'Wszystkie RT EVI/VNI na tym ES', 'Szybkie masowe wycofanie i tryb (All-Active vs Single-Active)'],
          ['Type-1 (AD per-EVI)', '`RD`, `ESI (10B)`, `Eth-Tag (0/VLAN)`, `VNI/Label`', 'RT konkretnego EVI / L2VNI', 'Aliasing (równoważenie ECMP między PE) i ścieżka zapasowa'],
          ['Type-2 (MAC/IP z ESI)', '`RD`, `ESI (10B)`, `MAC`, `IP`, `VNI`', 'RT konkretnego EVI / L2VNI', 'Synchronizacja nauczonego MAC/IP hosta z niezerowym ESI'],
          ['Type-4 (Ethernet Segment)', '`RD`, `ESI (10B)`, `Originating Router IP`', 'ES-Import RT (z ESI)', 'Wykrywanie partnerów na wspólnym ES do elekcji DF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer dual-homed przełącza jeden port wiązki port-channel w stan `suspended` lub `individual` na Leafach ESI-LAG',
          causes: [
            'Leaf-1A i Leaf-1B rozgłaszają różne LACP System-ID (`lacp system-mac` / `lacp system-priority`) do serwera.',
            'Na obu Leafach skonfigurowano niezgodne 10-bajtowe ciągi `esi`.'
          ],
          resolution: [
            'Skonfiguruj identyczne `lacp system-mac` i `lacp system-priority` na wszystkich PE współdzielących dany ESI.',
            'Potwierdź identyczny 10-bajtowy `esi` poleceniem `show evpn multihoming ethernet-segment`.'
          ]
        },
        {
          symptom: 'Trasy Type-4 są widoczne w tabeli Spine RR, ale Leaf-1B nie widzi Leaf-1A jako partnera na Ethernet Segment',
          causes: [
            'Spine RR lub route-map wycina Extended Communities bądź nie ma `retain route-target all`, gubiąc `ES-Import RT`.',
            'Niezgodne formatowanie ESI (Type-0 vs Type-3) wygenerowało inne ES-Import RT na węzłach.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn route-type 4 detail` na obu Leafach i Spine RR pod kątem identycznego `ES-Import RT` i `send-community extended`.',
            'Włącz `retain route-target all` na Spine RR w `address-family l2vpn evpn`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inspekcja control plane RFC 7432 Type-1 i Type-4 w ESI-LAG',
        objectives: [
          'Skonfigurować wspólny 10-bajtowy ESI oraz LACP System-MAC na dwóch Leafach bez vPC',
          'Zweryfikować trasy Type-1 AD-per-ESI, Type-1 AD-per-EVI i Type-4 ES w BGP EVPN'
        ],
        steps: [
          'Potwierdź wyłączenie `feature vpc` i aktywuj `evpn multihoming` na Leaf-1A oraz Leaf-1B.',
          'Skonfiguruj `port-channel10` z identycznym `lacp system-mac 0000.5e00.5301` i `esi 03aa.bbcc.dd00.0100.0010` na obu Leafach.',
          'Sprawdź `show bgp l2vpn evpn route-type 1` oraz `route-type 4`, potwierdzając wymianę ES-Import RT i tras AD.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakie jest zadanie 10-bajtowego Ethernet Segment Identifier (ESI) w standardowym RFC 7432 EVPN Multihoming?',
          a: 'B1-B2: ESI to unikalny identyfikator wspólnej wiązki łączy do serwera, dzięki któremu przełączniki współpracują bez Peer-Link. Szczegóły Senior: Wszystkie Leafy w danym segmencie dzielą identyczny 10-bajtowy ESI (Type 0/1/3). BGP EVPN osadza ESI w trasach Type-1, Type-2 i Type-4 na potrzeby elekcji DF, Aliasing ECMP oraz Split-Horizon.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czym różnią się trasy EVPN Type-1 AD-per-ESI i Type-1 AD-per-EVI?',
          a: 'B1-B2: AD-per-ESI służy do szybkiego masowego wycofywania tras całej wiązki, a AD-per-EVI do równoważenia ECMP per VLAN/VNI. Szczegóły Senior: Type-1 AD-per-ESI ma Ethernet Tag = `0xFFFFFFFF`, przenosi tryb (All-Active/Single-Active) i jednym wycofaniem usuwa tysiące MAC. Type-1 AD-per-EVI dotyczy konkretnego EVI/VNI, umożliwiając zdalnym Leafom Aliasing ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaką rolę pełni EVPN Route Type-4 i jak ES-Import Route Target optymalizuje skalowanie?',
          a: 'B1-B2: Type-4 pozwala przełącznikom jednego serwera odkryć się wzajemnie do wyboru DF, a ES-Import RT odfiltrowuje zbędne węzły. Szczegóły Senior: Każdy PE generuje Type-4 z ESI i swoim Originating Router IP, oznaczony automatycznym ES-Import RT wyliczonym z 6 bajtów MAC w ESI. Trasę importują wyłącznie PE skonfigurowane z tym samym ESI.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kluczowe ograniczenia platformowe i architektoniczne ma EVPN Multihoming (ESI-LAG) w Cisco NX-OS 10.4(x) względem vPC?',
          a: 'B1-B2: Na Nexus 9000 EVPN-MH działa tylko na wybranych modelach Cloud Scale i wersjach NX-OS oraz nie może współistnieć z vPC na tym samym przełączniku. Szczegóły Senior: `evpn multihoming` jest platform- i release-dependent (9300-EX/FX/FX2/FX3/GX w NX-OS 10.2+/10.4+), wzajemnie wykluczające się z `feature vpc`, wymaga jednolitego LACP `system-mac` i podlega limitom replikacji oraz VNI w notatkach wydania 10.4(x).',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-red-df-aliasing-withdrawal
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-df-aliasing-withdrawal',
    {
      title: 'Вибір DF (RFC 7432/8584 HRW), Aliasing, швидке масове відкликання і Split-Horizon',
      designBrief:
        'Проаналізуйте чотири опори коректності й збіжності EVPN Multihoming: вибір Designated Forwarder (Modulo vs HRW), Aliasing ECMP, швидке масове відкликання Type-1 та MPLS Split-Horizon Label проти VXLAN Local Bias.',
      overview:
        'В All-Active EVPN Multihoming кілька Leaf PE одночасно пересилають юнікаст-трафік до одного двопідключеного хоста. Без суворих механізмів запобігання петлям і балансування навантаження трафік **BUM (Broadcast, Unknown Unicast, Multicast)** дублювався б або зациклювався назад в Ethernet Segment, а асиметричне вивчення MAC руйнувало б ECMP. Стандарти RFC 7432, RFC 8365 та RFC 8584 розвʼязують це через **вибір DF**, **Aliasing**, **швидке масове відкликання** і **Split-Horizon**.',
      keyConcepts: [
        {
          term: 'Вибір Designated Forwarder (DF): Modulo (RFC 7432) проти HRW (RFC 8584)',
          detail: 'Для кожної пари `{ESI, VLAN/EVI}` лише ОДИН PE (**DF**) має право передавати **BUM-трафік** із ядра вниз у сегмент; решта не-DF блокують BUM із ядра. **RFC 7432 Modulo (`V mod N`)** при падінні будь-якого PE перетасовує DF майже для всіх VLAN. **RFC 8584 Highest Random Weight (HRW)** детерміновано хешує `(PE_IP, V)`, переміщуючи лише `1/N` EVI.'
        },
        {
          term: 'Aliasing для юнікастного балансування ECMP',
          detail: 'Через хешування LACP сервер може слати кадри лише на Leaf-1A, тому тільки Leaf-1A вивчить `MAC-S` і надішле Type-2 з `ESI-10`. Віддалений Leaf-3 бачить **Type-1 AD-per-ESI + AD-per-EVI** для `ESI-10` від **обох** Leaf-1A і Leaf-1B та виконує **Aliasing** — встановлюючи ECMP на обидва PE.'
        },
        {
          term: 'Швидке масове відкликання та Split-Horizon (MPLS ESI Label проти VXLAN Local Bias)',
          detail: '**Fast Mass Withdrawal**: при збої лінка ES із 5000 MAC Leaf-1A відкликає **один Type-1 AD-per-ESI**, а не 5000 Type-2. **Split-Horizon**: у MPLS-EVPN використовується внутрішня **ESI MPLS-мітка**, а в VXLAN-EVPN (без такої мітки) RFC 8365 визначає **Local Bias** — DF перевіряє зовнішній VTEP Source IP (`Leaf-1B`) за таблицею Type-4 для `ESI-10` і не випускає BUM назад в `ESI-10`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Алгоритми DF: Highest/Lowest Preference проти Modulo та HRW',
          detail: 'Крім Modulo (`V mod N`) і HRW, RFC 8584 описує **Preference / AC-Influenced DF**, де оператор задає числовий пріоритет PE й виключає неактивні AC. Таймер очікування (`df-election-wait-time`, типово 3 с) не дає вузлу стати DF до обміну Type-4.'
        },
        {
          title: 'Чому VXLAN Local Bias ламається при втраті маршрутів Type-4',
          detail: 'У VXLAN EVPN (RFC 8365, розділ 8.3.1) Local Bias покладається на список віддалених VTEP IP з **маршрутів Type-4** для того самого ESI. Якщо Leaf-1A не отримав Type-4 від Leaf-1B, він віддзеркалить BUM-пакет від Leaf-1B назад в `ESI-10`, створивши L2-петлю.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте алгоритми вибору DF (напр., Modulo на Leaf-1A і HRW на Leaf-1B) в одному сегменті. Різні алгоритми породжують або **подвійний DF** (дублювання BUM), або **нульовий DF** (повне блокування ARP/BUM).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте однаковість алгоритму DF (`show nve ethernet-segment`) на всіх PE до підключення серверів. Перед зміною алгоритму чи пріоритету DF зніміть `checkpoint pre-df-policy` для миттєвого `rollback running-config checkpoint pre-df-policy`.'
        }
      ],
      cliTitles: [
        'Налаштування HRW/Preference вибору DF та перевірка Aliasing/Split-Horizon (Simulated evidence)',
        'Перевірка Aliasing ECMP і масового відкликання на віддаленому Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve ethernet-segment` підтверджує `DF Election Method: HRW` із детермінованим переможцем DF по VLAN і заповненим списком `Local-Bias` з Type-4; на віддаленому Leaf-3 `show l2route evpn mac` розвʼязує `0050.56aa.1122` через ECMP на обидва Leaf-1A і Leaf-1B завдяки Type-1 Aliasing.',
      comparisonTable: {
        title: 'Порівняння алгоритмів вибору DF та механізмів Split-Horizon',
        headers: ['Механізм', 'Стандарт / RFC', 'Поведінка при додаванні/відмові PE', 'Операційний компроміс'],
        rows: [
          ['Modulo DF (`V mod N`)', 'RFC 7432 (типово)', 'Перераховує до 100% VLAN при зміні складу PE', 'Простий, але порушує здорові VLAN при відмові сусіда'],
          ['HRW DF (`Highest Random Weight`)', 'RFC 8584', 'Переміщує лише `1/N` VLAN зміненого PE', 'Мінімальна турбулентність; потребує єдиної конфігурації на ES'],
          ['Preference / Highest-Lowest', 'RFC 8584', 'Детермінований active/backup пріоритет PE', 'Прогнозованість, але нерівномірне BUM-навантаження без розподілу по VLAN'],
          ['MPLS ESI Split-Horizon Label', 'RFC 7432', 'Внутрішня MPLS-мітка ESI явно позначає джерело', 'Надійно навіть при зміні Next-Hop; лише для MPLS'],
          ['VXLAN Local Bias Split-Horizon', 'RFC 8365', 'Звіряє зовнішній VTEP SIP зі списком Type-4 на ES', 'Стандарт для VXLAN EVPN; ламається при фільтрації Type-4']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений Leaf-3 шле 100% юнікаст-трафіку на Leaf-1A, хоча сервер працює в All-Active на Leaf-1A та Leaf-1B',
          causes: [
            'Маршрут Type-1 AD-per-EVI від Leaf-1B відсутній або має невідповідний `ESI` чи Route Target `L2VNI`, блокуючи Aliasing.',
            'Параметр `maximum-paths` у `address-family l2vpn evpn` дорівнює `1` замість `>= 2`.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn route-type 1` на Leaf-3 на наявність AD-per-ESI і AD-per-EVI від ОБОХ Leaf-1A і Leaf-1B.',
            'Налаштуйте `maximum-paths 4` (або `maximum-paths ibgp 4`) під `address-family l2vpn evpn`.'
          ]
        },
        {
          symptom: 'На двопідключеному сервері за ESI-LAG виникає широкомовний шторм або дублювання ARP-відповідей',
          causes: [
            'Leaf-1A та Leaf-1B мають різні методи вибору DF (Modulo проти HRW), обравши **обидва** ролі DF для одного VLAN.',
            'Маршрут Type-4 від Leaf-1B відфільтровано, що вимкнуло Local Bias split-horizon на Leaf-1A.'
          ],
          resolution: [
            'Перевірте `show nve ethernet-segment` на обох Leaf на збіг `DF Election Method` і єдиного переможця DF на VLAN.',
            'Переконайтеся, що `show bgp l2vpn evpn route-type 4` бачить обох партнерів для роботи Local Bias.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спостереження HRW DF, Aliasing ECMP і швидкого масового відкликання',
        objectives: [
          'Перевірити детермінований розподіл DF за HRW для VLAN 10–13 на парі ESI-LAG',
          'Зімітувати падіння port-channel на Leaf-1A і зафіксувати масове відкликання Type-1 AD-per-ESI'
        ],
        steps: [
          'Налаштуйте `df-election method hrw` на `port-channel10` обох Leaf-1A і Leaf-1B.',
          'Згенеруйте трафік із сервера так, щоб MAC вивчив лише Leaf-1A, і перевірте на Leaf-3 установку ECMP через Type-1 Aliasing.',
          'Вимкніть `port-channel10` на Leaf-1A і зафіксуйте миттєве відкликання одного Type-1 AD-per-ESI маршруту.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо потрібен вибір Designated Forwarder (DF) в All-Active EVPN Multihoming?',
          a: 'B1-B2: Щоб лише один комутатор передавав широкомовний і невідомий трафік вниз до сервера без дублювання та петель. Деталі Senior: В All-Active обидва PE тримають активний LACP-лінк до хоста. Коли віддалений Leaf заливає BUM через VXLAN, обидва PE отримують копію; лише обраний DF для `{ESI, VLAN}` пересилає кадр у сегмент, а не-DF відкидають його.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чим вибір DF за RFC 8584 HRW кращий за стандартний RFC 7432 Modulo?',
          a: 'B1-B2: HRW не дає здоровим VLAN зайво перемикатися на інший комутатор при додаванні або падінні Leaf. Деталі Senior: Modulo (`V mod N`) змінює дільник `N` при кожній зміні складу PE, перетасовуючи майже всі VLAN і спричиняючи короткі втрати BUM. HRW обчислює вагу `(PE_IP, V)` незалежно й переносить лише `1/N` VLAN зміненого PE.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть механізм EVPN Aliasing, коли MAC-адресу сервера вивчив лише один PE.',
          a: 'B1-B2: Навіть якщо MAC знає один комутатор, віддалені вузли бачать маршрути Type-1 від обох і балансують трафік на обидва. Деталі Senior: Через LACP-хешування сервери часто шлють кадри тільки на Leaf-1A, тому Type-2 (із `ESI-10`) генерує лише Leaf-1A. Віддалений Leaf-3 зіставляє `ESI-10` з Type-1 AD-per-ESI та AD-per-EVI від обох PE й будує ECMP на Leaf-1A і Leaf-1B.',
          difficulty: 'Senior'
        },
        {
          q: 'Як VXLAN EVPN (RFC 8365) виконує Split-Horizon без MPLS-мітки ESI та що може його зламати?',
          a: 'B1-B2: VXLAN перевіряє зовнішній IP відправника VTEP, чи належить він комутатору з того самого серверного пучка, і відкидає такі пакети. Деталі Senior: Без MPLS-мітки VXLAN застосовує **Local Bias**: DF звіряє зовнішній VTEP SIP зі списком партнерів із маршрутів Type-4 для цього ESI й блокує відправку BUM назад у сегмент. Фільтрація Type-4 або переписування зовнішнього SIP ламає Local Bias і створює петлю.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Elekcja DF (RFC 7432/8584 HRW), Aliasing, szybkie masowe wycofanie i Split-Horizon',
      designBrief:
        'Przeanalizuj cztery filary poprawności i zbieżności EVPN Multihoming: wybór Designated Forwarder (Modulo vs HRW), Aliasing ECMP, szybkie masowe wycofanie Type-1 oraz etykietę MPLS Split-Horizon vs VXLAN Local Bias.',
      overview:
        'W All-Active EVPN Multihoming wiele Leafów PE jednocześnie przekazuje ruch unicast do tego samego hosta dual-homed. Bez ścisłych mechanizmów ochrony przed pętlami i równoważenia ruchu pakiety **BUM (Broadcast, Unknown Unicast, Multicast)** ulegałyby duplikacji lub zapętleniu z powrotem do Ethernet Segment, a asymetryczne uczenie MAC zaburzałoby ECMP. Standardy RFC 7432, RFC 8365 i RFC 8584 rozwiązują to przez **elekcję DF**, **Aliasing**, **masowe wycofanie** i **Split-Horizon**.',
      keyConcepts: [
        {
          term: 'Elekcja Designated Forwarder (DF): Modulo (RFC 7432) vs HRW (RFC 8584)',
          detail: 'Dla każdej pary `{ESI, VLAN/EVI}` wyłącznie JEDEN PE (**DF**) może przesyłać ruch **BUM** z rdzenia w dół do segmentu; pozostałe non-DF blokują BUM z rdzenia. **RFC 7432 Modulo (`V mod N`)** przy awarii dowolnego PE przetasowuje DF dla większości VLAN-ów. **RFC 8584 Highest Random Weight (HRW)** deterministycznie hashuje `(PE_IP, V)`, przenosząc tylko `1/N` EVI.'
        },
        {
          term: 'Aliasing dla równoważenia ECMP ruchu unicast',
          detail: 'Z powodu hashowania LACP serwer może wysyłać ramki tylko do Leaf-1A, więc tylko Leaf-1A nauczy się `MAC-S` i ogłosi Type-2 z `ESI-10`. Zdalny Leaf-3 widzi **Type-1 AD-per-ESI + AD-per-EVI** dla `ESI-10` z **obu** węzłów Leaf-1A i Leaf-1B oraz stosuje **Aliasing** — instalując ECMP do obu PE.'
        },
        {
          term: 'Szybkie masowe wycofanie oraz Split-Horizon (MPLS ESI Label vs VXLAN Local Bias)',
          detail: '**Fast Mass Withdrawal**: po awarii łącza ES z 5000 MAC Leaf-1A wycofuje **jedną trasę Type-1 AD-per-ESI** zamiast 5000 Type-2. **Split-Horizon**: w MPLS-EVPN służy do tego wewnętrzna **etykieta MPLS ESI**, a w VXLAN-EVPN (bez takiej etykiety) RFC 8365 definiuje **Local Bias** — DF sprawdza zewnętrzny VTEP Source IP (`Leaf-1B`) na liście Type-4 dla `ESI-10` i blokuje odesłanie BUM w `ESI-10`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Algorytmy DF: Preference / Highest-Lowest vs Modulo i HRW',
          detail: 'Poza Modulo (`V mod N`) i HRW standard RFC 8584 definiuje **Preference / AC-Influenced DF**, gdzie operator nadaje priorytety PE i wyklucza nieaktywne AC. Timer oczekiwania (`df-election-wait-time`, domyślnie 3 s) wstrzymuje objęcie roli DF do czasu wymiany Type-4.'
        },
        {
          title: 'Dlaczego VXLAN Local Bias zawodzi przy braku tras Type-4',
          detail: 'W VXLAN EVPN (RFC 8365 sekcja 8.3.1) Local Bias polega na liście zdalnych adresów VTEP IP z **tras Type-4** dla tego samego ESI. Jeśli Leaf-1A nie zaimportuje Type-4 od Leaf-1B, odbije pakiet BUM pochodzący z Leaf-1B z powrotem w `ESI-10`, tworząc pętlę L2.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj algorytmów wyboru DF (np. Modulo na Leaf-1A i HRW na Leaf-1B) w tym samym segmencie. Niezgodne algorytmy prowadzą do **podwójnego DF** (duplikaty BUM) albo **braku DF** (całkowite wycięcie ARP/BUM).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed podłączeniem hostów produkcyjnych potwierdź jednolity algorytm DF (`show nve ethernet-segment`) na wszystkich PE. Przed zmianą algorytmu lub priorytetu DF wykonaj `checkpoint pre-df-policy`, aby cofnąć zmianę przez `rollback running-config checkpoint pre-df-policy`.'
        }
      ],
      cliTitles: [
        'Konfiguracja elekcji DF HRW/Preference oraz weryfikacja Aliasing/Split-Horizon (Simulated evidence)',
        'Weryfikacja Aliasing ECMP i masowego wycofania na zdalnym Leafie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve ethernet-segment` potwierdza `DF Election Method: HRW` z deterministycznym zwycięzcą DF per VLAN oraz listą `Local-Bias` zasilaną z Type-4; na zdalnym Leaf-3 `show l2route evpn mac` rozwiązuje `0050.56aa.1122` przez ECMP do obu Leaf-1A i Leaf-1B dzięki Type-1 Aliasing.',
      comparisonTable: {
        title: 'Porównanie algorytmów elekcji DF i mechanizmów Split-Horizon',
        headers: ['Mechanizm', 'Standard / RFC', 'Zachowanie przy dodaniu/awarii PE', 'Kompromis operacyjny'],
        rows: [
          ['Modulo DF (`V mod N`)', 'RFC 7432 (domyślnie)', 'Przelicza do 100% VLAN-ów przy zmianie liczby PE', 'Prosty, lecz zakłóca zdrowe VLAN-y przy awarii sąsiada'],
          ['HRW DF (`Highest Random Weight`)', 'RFC 8584', 'Przenosi wyłącznie `1/N` VLAN-ów zmienionego PE', 'Minimalna niestabilność; wymaga zgodnej konfiguracji na ES'],
          ['Preference / Highest-Lowest', 'RFC 8584', 'Deterministyczny priorytet active/backup PE', 'Przewidywalny, ale nierównomierny ruch BUM bez podziału per VLAN'],
          ['MPLS ESI Split-Horizon Label', 'RFC 7432', 'Wewnętrzna etykieta MPLS ESI jawnie oznacza źródło', 'Działa nawet przy zmianie Next-Hop; tylko dla MPLS'],
          ['VXLAN Local Bias Split-Horizon', 'RFC 8365', 'Porównuje zewnętrzny VTEP SIP z listą Type-4 na ES', 'Standard w VXLAN EVPN; zawodzi przy wycięciu Type-4']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny Leaf-3 wysyła 100% ruchu unicast do Leaf-1A mimo trybu All-Active serwera na Leaf-1A i Leaf-1B',
          causes: [
            'Brak trasy Type-1 AD-per-EVI z Leaf-1B lub niezgodny `ESI` / Route Target `L2VNI`, blokujący Aliasing.',
            'Wartość `maximum-paths` w `address-family l2vpn evpn` wynosi `1` zamiast `>= 2`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn route-type 1` na Leaf-3 pod kątem obecności AD-per-ESI i AD-per-EVI z OBU węzłów Leaf-1A i Leaf-1B.',
            'Skonfiguruj `maximum-paths 4` (lub `maximum-paths ibgp 4`) w `address-family l2vpn evpn`.'
          ]
        },
        {
          symptom: 'Na serwerze dual-homed za ESI-LAG występuje burza broadcastowa lub zduplikowane odpowiedzi ARP',
          causes: [
            'Leaf-1A i Leaf-1B mają różne metody wyboru DF (Modulo vs HRW), wybierając **oba** jako DF dla tego samego VLAN-u.',
            'Trasa Type-4 z Leaf-1B została odfiltrowana, psując Local Bias split-horizon na Leaf-1A.'
          ],
          resolution: [
            'Sprawdź `show nve ethernet-segment` na obu Leafach, upewniając się co do zgodności `DF Election Method` i jednego DF per VLAN.',
            'Potwierdź w `show bgp l2vpn evpn route-type 4` obecność obu partnerów dla działania Local Bias.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obserwacja HRW DF, Aliasing ECMP i masowego wycofania',
        objectives: [
          'Zweryfikować deterministyczny podział DF metodą HRW dla VLAN 10–13 na parze ESI-LAG',
          'Wywołać awarię port-channelu na Leaf-1A i zaobserwować masowe wycofanie Type-1 AD-per-ESI'
        ],
        steps: [
          'Skonfiguruj `df-election method hrw` na `port-channel10` na Leaf-1A i Leaf-1B.',
          'Wygeneruj ruch z serwera hashowany wyłącznie na Leaf-1A i sprawdź na Leaf-3 instalację ECMP przez Type-1 Aliasing.',
          'Wyłącz `port-channel10` na Leaf-1A i potwierdź natychmiastowe wycofanie jednej trasy Type-1 AD-per-ESI.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego elekcja Designated Forwarder (DF) jest konieczna w All-Active EVPN Multihoming?',
          a: 'B1-B2: Wybiera jeden przełącznik do wysyłania ruchu broadcast i nieznanego unicastu do serwera, zapobiegając duplikatom i pętlom. Szczegóły Senior: W trybie All-Active oba PE mają aktywne łącze LACP do hosta. Gdy zdalny Leaf zalewa BUM przez VXLAN, oba PE dostają ramkę; tylko wybrany DF dla `{ESI, VLAN}` przekazuje ją w głąb segmentu, a non-DF ją odrzuca.',
          difficulty: 'Foundation'
        },
        {
          q: 'W czym elekcja DF RFC 8584 HRW przewyższa domyślny algorytm RFC 7432 Modulo?',
          a: 'B1-B2: HRW zapobiega zbędnemu przenoszeniu zdrowych VLAN-ów przy awarii lub dołączeniu przełącznika. Szczegóły Senior: Modulo (`V mod N`) zmienia dzielnik `N` przy każdej zmianie liczby PE, przetasowując niemal wszystkie VLAN-y i wywołując przejściowe straty BUM. HRW oblicza hash `(PE_IP, V)` niezależnie i przesuwa jedynie `1/N` VLAN-ów należących do zmienionego PE.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij działanie EVPN Aliasing, gdy adres MAC serwera został poznany tylko przez jeden PE.',
          a: 'B1-B2: Nawet gdy MAC zna jeden przełącznik, zdalne węzły widzą trasy Type-1 z obu i rozkładają ruch na oba. Szczegóły Senior: Przez hashowanie LACP serwer może wysyłać ramki tylko do Leaf-1A, więc tylko Leaf-1A ogłosi Type-2 (z `ESI-10`). Zdalny Leaf-3 łączy `ESI-10` z trasami Type-1 AD-per-ESI i AD-per-EVI z obu PE, instalując ECMP do Leaf-1A i Leaf-1B.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak VXLAN EVPN (RFC 8365) realizuje Split-Horizon bez etykiety MPLS ESI i co może ten mechanizm zepsuć?',
          a: 'B1-B2: VXLAN porównuje zewnętrzne źródłowe IP VTEP pakietu z przełącznikami w tej samej wiązce serwera i odrzuca dopasowane pakiety. Szczegóły Senior: Bez etykiety MPLS VXLAN stosuje **Local Bias**: DF sprawdza zewnętrzny VTEP SIP na liście partnerów z tras Type-4 dla tego ESI i blokuje odesłanie BUM w segment. Odfiltrowanie Type-4 lub nadpisanie zewnętrznego SIP psuje Local Bias i tworzy pętlę L2.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-red-arch-comparison-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-arch-comparison-matrix',
    {
      title: 'Матриця архітектур відмовостійкості: Standalone VTEP vs vPC Anycast vs ESI-LAG vs MLAG',
      designBrief:
        'Зведіть остаточну архітектурну матрицю порівняння Traditional MLAG, Standalone VTEP, Cisco vPC Anycast VTEP та RFC 7432/8365 EVPN ESI-LAG Multihoming із точною класифікацією кожної можливості за стандартами й обмеженнями платформ/релізів.',
      overview:
        'Архітектори ЦОД рівня Principal мають чітко розрізняти **стандартну поведінку IETF**, **пропрієтарні механізми Cisco NX-OS**, **залежності апаратних ASIC** та **обмеження релізів ПЗ**. Вибір між класичним L2 MLAG, Standalone VTEP, Cisco vPC Anycast VTEP і стандартним EVPN ESI-LAG вимагає класифікації кожної функції за пʼятьма критеріями: `Standard-defined`, `Cisco implementation-specific`, `Release-dependent`, `Platform-dependent` або `Unsupported`.',
      keyConcepts: [
        {
          term: 'Таксономія класифікації для архітектурних ревʼю',
          detail: 'Кожна функція отримує точний маркер: **Визначено стандартом (`Standard-defined`)** за RFC 7432/8365/8584, **Специфіка Cisco (`Cisco implementation-specific`)** для механізмів CFS/vPC/Anycast VIP, **Залежить від платформи (`Platform-dependent`)** для Cloud Scale ASIC (9300-EX/FX/FX2/FX3/GX/GX2), **Залежить від релізу (`Release-dependent`)** для NX-OS 9.3/10.2/10.3/10.4+ або **Не підтримується (`Unsupported`)**.'
        },
        {
          term: 'Коли Cisco vPC Anycast VTEP залишається стандартом підприємства',
          detail: 'Для однорідних фабрик Cisco Nexus 9000 зі зрілою інтеграцією Border Leaf, потребою в не-VXLAN `infra-vlans`, FEX і відпрацьованими процедурами TAC **vPC Anycast VTEP** (із `advertise-pip` + `advertise virtual-rmac`) є найменш ризикованим вибором — попри статус `Cisco implementation-specific` і ліміт у 2 вузли.'
        },
        {
          term: 'Коли перемагає стандартний EVPN ESI-LAG',
          detail: 'Коли потрібна мультивендорна сумісність Leaf-комутаторів, відмова від виділених Peer-Link кабелів або **3- чи 4-стороннє підключення серверів**, цільовою архітектурою стає **EVPN ESI-LAG** (`Standard-defined`) — за умови перевірки лімітів платформи й релізу NX-OS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому традиційний L2 MLAG не масштабується в сучасних мульти-тенантних Clos',
          detail: 'Традиційний MLAG (класичний vPC без VXLAN EVPN) покладається на L2-транки та STP у ядрі, створюючи великі домени відмови L2, неоптимальний active/standby FHRP без Anycast Gateway та відсутність VRF-ізоляції поверх L3 Spine.'
        },
        {
          title: 'Чому Standalone VTEP досі виграють у cloud-native і гіперконвергентних подах',
          detail: 'В архітектурах Kubernetes, Ceph чи BGP-on-the-host (eBGP до ToR), де відмовостійкість працює на рівні L3 ECMP або застосунків, **Standalone VTEP** повністю прибирають Peer-Link, ESI-LAG та синхронізацію станів CFS.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не проєктуйте пару Leaf із комутатора Cisco та іншого вендора в режимі vPC — CFS і Virtual RMAC є суворо `Cisco implementation-specific`. Так само заборонено поєднувати `vPC` і `ESI-LAG` на одному Nexus 9000.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зафіксуйте модель (`Standalone`, `vPC Anycast VTEP` чи `EVPN ESI-LAG`) на етапі HLD та перевірте в пілоті на цільовому ПЗ. Перехід між vPC та ESI-LAG після запуску вимагає повного виведення Leaf з трафіку й переконфігурації.'
        },
          'Відкат (rollback): поверніть тестові порти доступу до початкової конфігурації standalone або vPC з резервної копії перед зміною бойових пар.'
        ],
      cliTitles: [
        'Аудит можливостей режиму відмовостійкості та платформних лімітів NX-OS (Simulated evidence)',
        'Перевірка взаємовиключення vPC vs EVPN-MH і лімітів масштабу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature` підтверджує чистий поділ між vPC (`vpc` активний, `evpn multihoming` відсутній) або EVPN-MH (`evpn multihoming` активний, `vpc` вимкнено), `show hardware capacity forwarding` перевіряє ресурси Cloud Scale ASIC, а `show nve interface nve 1 detail` фіксує режим VTEP.',
      comparisonTable: {
        title: 'Комплексна матриця відмовостійкості: класифікація функцій у чотирьох архітектурах',
        headers: ['Функція / Критерій', 'Класифікація', 'Традиційний MLAG (L2 vPC)', 'Standalone VTEP', 'vPC Anycast VTEP (Cisco EVPN)', 'EVPN ESI-LAG (RFC 7432/8365)'],
        rows: [
          ['Двопідключений LACP Port-Channel', 'Визначено стандартом / Специфіка Cisco (`Standard-defined` / `Cisco implementation-specific`)', 'Так (2-вузловий MLAG)', 'Не підтримується (`Unsupported`, лише single-homed)', 'Так (2-вузловий Cisco vPC)', 'Так (N-вузловий RFC 7432 ESI-LAG)'],
          ['Peer-Link / синхронізація CFS', 'Специфіка Cisco (`Cisco implementation-specific`)', 'Обовʼязковий фізичний Peer-Link', 'Не підтримується (`Unsupported`, не потрібен)', 'Обовʼязковий (фізичний або virtual Peer-Link)', 'Не підтримується (`Unsupported`, координація через BGP EVPN)'],
          ['Мультивендорна пара Leaf', 'Визначено стандартом (`Standard-defined`)', 'Не підтримується (`Unsupported`, привʼязка до вендора)', 'Стандартна (`Standard-defined`, без dual-homing)', 'Не підтримується (`Unsupported`, лише Cisco)', 'Стандартна (`Standard-defined`, RFC 7432/8365)'],
          ['>2-сторонній Active-Active доступ', 'Визначено стандартом (`Standard-defined`)', 'Не підтримується (`Unsupported`, макс. 2)', 'Не підтримується (`Unsupported`, макс. 1)', 'Не підтримується (`Unsupported`, макс. 2)', 'Стандартна (`Standard-defined`, 2, 3, 4+ PE)'],
          ['Спільний Anycast VIP + Virtual RMAC', 'Специфіка Cisco (`Cisco implementation-specific`)', 'Не підтримується (`Unsupported`, без VXLAN)', 'Не підтримується (`Unsupported`, один PIP)', 'Так (`secondary` VIP + `advertise virtual-rmac`)', 'Не підтримується (`Unsupported`, PIP + Type-1 Aliasing)'],
          ['Швидке масове відкликання Type-1', 'Визначено стандартом (`Standard-defined`)', 'Не підтримується (`Unsupported`)', 'Не підтримується (`Unsupported`)', 'Не підтримується (`Unsupported`, зняття VIP при падінні Peer-Link)', 'Стандартне (`Standard-defined`, Type-1 AD-per-ESI)'],
          ['Type-1 Aliasing (ECMP без MAC)', 'Визначено стандартом (`Standard-defined`)', 'Не підтримується (`Unsupported`)', 'Не підтримується (`Unsupported`)', 'Специфіка Cisco (CFS MAC-синк + VIP)', 'Стандартне (`Standard-defined`, Type-1 AD-per-EVI)'],
          ['Вибір DF (Modulo / HRW)', 'Визначено стандартом (`Standard-defined`)', 'Не підтримується (`Unsupported`, STP / vPC Primary)', 'Не підтримується (`Unsupported`)', 'Не підтримується (`Unsupported`, правила Peer-Link/Primary)', 'Стандартний (`Standard-defined`, RFC 7432 / RFC 8584 HRW)'],
          ['Захист Split-Horizon', 'Визначено стандартом / Специфіка Cisco (`Standard-defined` / `Cisco implementation-specific`)', 'Біт Peer-Link Cisco vPC', 'Не підтримується (`Unsupported`, не потрібен)', 'Правила Cisco vPC Peer-Link / Anycast VIP', 'Стандартний (`Standard-defined`, VXLAN Local Bias / MPLS Label)'],
          ['vPC Fabric Peering (virtual peer-link)', 'Залежить від платформи / релізу (`Platform-dependent` / `Release-dependent`)', 'Не підтримується (`Unsupported`)', 'Не підтримується (`Unsupported`)', '9300-EX/FX/FX2/FX3/GX (NX-OS 9.3+/10.x)', 'Не підтримується (`Unsupported`)'],
          ['EVPN-MH на Cisco Nexus 9000', 'Залежить від платформи / релізу (`Platform-dependent` / `Release-dependent`)', 'Не підтримується (`Unsupported`)', 'Не підтримується (`Unsupported`)', 'Взаємовиключно з `evpn multihoming`', '9300-EX/FX/FX2/FX3/GX (NX-OS 10.2+/10.4+)'],
          ['Не-VXLAN Infra-VLAN SVI через Peer-Link', 'Специфіка Cisco (`Cisco implementation-specific`)', 'Нативний L2-транк SVI', 'Не підтримується (`Unsupported`)', 'Так (`system nve infra-vlans`)', 'Не підтримується (`Unsupported`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спроба налаштувати `evpn multihoming` на чинному vPC Leaf завершується помилкою взаємовиключення в CLI',
          causes: [
            'На Nexus 9000 увімкнено `feature vpc`, що NX-OS забороняє поєднувати зі стандартним `evpn multihoming`.',
            'Платформа або версія NX-OS не підтримує EVPN Multihoming.'
          ],
          resolution: [
            'Визначте цільову архітектуру: лишіться на `vPC Anycast VTEP` (прибравши `evpn multihoming`) або мігруйте на чисті Leaf без `feature vpc`.',
            'Перевірте сумісність платформи й релізу в примітках до NX-OS 10.4(x).'
          ]
        },
        {
          symptom: 'Спроба обʼєднати Nexus Leaf та комутатор іншого виробника в одну пару vPC повністю не працює',
          causes: [
            'Протокол CFS Peer-Link, синхронізація Anycast VIP та Virtual RMAC є пропрієтарними (`Cisco implementation-specific`).',
            'У проєкті сплутано vPC зі стандартним RFC 7432 ESI-LAG.'
          ],
          resolution: [
            'Будуйте vPC-пари виключно з однорідних Cisco Nexus або переходьте на стандартний **EVPN ESI-LAG (RFC 7432/8365)**.',
            'Протестуйте сумісність Type-1, Type-4 та HRW DF між вендорами в лабораторії перед продом.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір архітектури та аудит класифікації для RFP',
        objectives: [
          'Класифікувати кожну вимогу відмовостійкості за 5 категоріями (стандарт, специфіка Cisco, платформа, реліз, не підтримується)',
          'Обрати оптимальну модель резервування для трьох різних сценаріїв ЦОД'
        ],
        steps: [
          'Оцініть Сценарій A (однорідна фабрика Nexus 9300-FX3 із не-VXLAN VLAN до файрвола) та обґрунтуйте vPC Anycast VTEP + `advertise-pip` + `system nve infra-vlans`.',
          'Оцініть Сценарій B (мультивендорний Clos із 3-стороннім підключенням серверів без між-Leaf кабелів) та обґрунтуйте RFC 7432/8365 EVPN ESI-LAG із HRW DF.',
          'Оцініть Сценарій C (кластер Kubernetes із BGP-on-the-host) та обґрунтуйте Standalone VTEP без зайвого L2-резервування.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли архітектору варто обрати Cisco vPC Anycast VTEP замість стандартного EVPN ESI-LAG у фабриці Nexus 9000?',
          a: 'B1-B2: Обирайте vPC в однорідних мережах Cisco Nexus, де потрібні зрілі функції Border Leaf, не-VXLAN VLAN або звична експлуатація NX-OS. Деталі Senior: Попри статус специфіки Cisco та ліміт у 2 вузли, vPC підтримує `system nve infra-vlans`, FEX, високий масштаб NX-OS 10.4(x) і простішу діагностику, тоді як NX-OS EVPN-MH має вужчі рамки платформ і релізів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Які функції відмовостійкості є `Standard-defined` за RFC 7432/8365/8584, а які — `Cisco implementation-specific`?',
          a: 'B1-B2: ESI-LAG, маршрути Type-1/Type-4, вибір DF, Aliasing і Local Bias — це відкриті стандарти, тоді як vPC, CFS, Anycast VIP і Virtual Peer-Link — специфіка Cisco. Деталі Senior: RFC визначають 10-байтовий ESI, Type-1 AD, Type-4 ES, Modulo/HRW DF і VXLAN Local Bias; пропрієтарними для NX-OS є vPC Peer-Link CFS, спільний `secondary` VIP, `advertise virtual-rmac`, `system nve infra-vlans` і `virtual peer-link`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Standalone VTEP можуть перевершувати і vPC, і ESI-LAG у сучасних cloud-native або BGP-on-the-host подах?',
          a: 'B1-B2: Якщо сервери самі тримають BGP чи кластеризацію застосунків, Standalone VTEP прибирає всю складність і домени відмови L2 MLAG. Деталі Senior: Багатоплечовий L2 додає синхронізацію CFS, DF, Split-Horizon і LACP. При BGP-to-the-ToR або L3 ECMP Standalone VTEP максимально ізолює кожен Leaf і спрощує оновлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Як обмеження `Platform-dependent` і `Release-dependent` впливають на проєктування vPC Fabric Peering та EVPN-MH на Nexus 9000?',
          a: 'B1-B2: Обидві технології працюють лише на новіших комутаторах Cloud Scale і певних версіях NX-OS, тому старе залізо чи ПЗ блокує проєкт. Деталі Senior: І `virtual peer-link`, і `evpn multihoming` потребують Cloud Scale ASIC (9300-EX/FX/FX2/FX3/GX/GX2) і релізів 9.3+/10.2+/10.4+, не поєднуються зі старими лінійними картами й мають взаємне виключення та ліміти VNI у реліз-нотах Cisco.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Macierz architektur niezawodności: Standalone VTEP vs vPC Anycast vs ESI-LAG vs MLAG',
      designBrief:
        'Stwórz ostateczną macierz porównawczą dla Traditional MLAG, Standalone VTEP, Cisco vPC Anycast VTEP oraz RFC 7432/8365 EVPN ESI-LAG Multihoming — klasyfikując każdą funkcję według standardu i ograniczeń platform/wydań.',
      overview:
        'Architekci centrów danych poziomu Principal muszą precyzyjnie oddzielać **zachowania standardów IETF** od **własnościowych mechanizmów Cisco NX-OS**, **zależności sprzętowych ASIC** oraz **limitów wydań oprogramowania**. Wybór między tradycyjnym MLAG L2, Standalone VTEP, Cisco vPC Anycast VTEP a standardowym EVPN ESI-LAG wymaga przypisania każdej możliwości jednej z pięciu klasyfikacji: `Standard-defined`, `Cisco implementation-specific`, `Release-dependent`, `Platform-dependent` lub `Unsupported`.',
      keyConcepts: [
        {
          term: 'Taksonomia klasyfikacji dla przeglądów architektury',
          detail: 'Każda funkcja otrzymuje ścisłą etykietę: **Zdefiniowane standardem (`Standard-defined`)** wg RFC 7432/8365/8584, **Specyficzne dla Cisco (`Cisco implementation-specific`)** dla mechanizmów CFS/vPC/Anycast VIP, **Zależne od platformy (`Platform-dependent`)** dla układów Cloud Scale (9300-EX/FX/FX2/FX3/GX/GX2), **Zależne od wydania (`Release-dependent`)** dla NX-OS 9.3/10.2/10.3/10.4+ lub **Niewspierane (`Unsupported`)**.'
        },
        {
          term: 'Kiedy Cisco vPC Anycast VTEP pozostaje standardem korporacyjnym',
          detail: 'W jednorodnych fabricach Cisco Nexus 9000 wymagających dojrzałej integracji Border Leaf, obsługi nie-VXLAN `infra-vlans`, FEX oraz sprawdzonych procedur TAC **vPC Anycast VTEP** (z `advertise-pip` + `advertise virtual-rmac`) pozostaje rozwiązaniem o najniższym ryzyku — mimo statusu `Cisco implementation-specific` i limitu 2 węzłów.'
        },
        {
          term: 'Kiedy wygrywa standardowy EVPN ESI-LAG',
          detail: 'Gdy wymagana jest wielowendorowa interoperacyjność Leafów, rezygnacja z dedykowanych kabli Peer-Link lub **3- albo 4-drożne podłączanie serwerów**, docelową architekturą staje się **EVPN ESI-LAG** (`Standard-defined`) — po weryfikacji limitów platformy i wydania NX-OS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego tradycyjny MLAG L2 nie skaluje się we współczesnych multi-tenant Clos',
          detail: 'Tradycyjny MLAG (klasyczne vPC bez VXLAN EVPN) polega na trunkach L2 i STP w rdzeniu, tworząc rozległe domeny awarii L2, suboptymalne FHRP active/standby bez Anycast Gateway oraz brak izolacji VRF nad L3 Spine.'
        },
        {
          title: 'Dlaczego Standalone VTEP nadal wygrywają w podach cloud-native i HCI',
          detail: 'W środowiskach Kubernetes, Ceph czy BGP-on-the-host (eBGP do ToR), gdzie niezawodność leży w L3 ECMP lub warstwie aplikacji, **Standalone VTEP** eliminują Peer-Link, złożoność ESI-LAG oraz synchronizację stanu CFS.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie projektuj pary Leafów złożonej z Cisco i innego producenta w trybie vPC — protokół CFS i Virtual RMAC są ściśle `Cisco implementation-specific`. Zabronione jest również łączenie `vPC` i `ESI-LAG` na tym samym Nexus 9000.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zablokuj wybór modelu (`Standalone`, `vPC Anycast VTEP` lub `EVPN ESI-LAG`) na etapie zatwierdzenia HLD po testach PoC na docelowym sprzęcie/NX-OS. Zmiana między vPC a ESI-LAG po wdrożeniu wymaga pełnego wycofania Leafa z ruchu i rekonfiguracji.'
        },
          'Wycofanie (rollback): przywróć testowe porty dostępowe do bazowej konfiguracji standalone lub vPC z kopii zapasowej przed zmianami na parach produkcyjnych.'
        ],
      cliTitles: [
        'Audyt możliwości trybu niezawodności i ograniczeń platformowych NX-OS (Simulated evidence)',
        'Weryfikacja wzajemnego wykluczenia vPC vs EVPN-MH oraz limitów skali (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature` potwierdza czysty podział między vPC (`vpc` aktywny, brak `evpn multihoming`) a EVPN-MH (`evpn multihoming` aktywny, `vpc` wyłączony), `show hardware capacity forwarding` weryfikuje zasoby Cloud Scale ASIC, a `show nve interface nve 1 detail` potwierdza tryb VTEP.',
      comparisonTable: {
        title: 'Kompleksowa macierz niezawodności: klasyfikacja funkcji w czterech architekturach',
        headers: ['Funkcja / Wymiar', 'Klasyfikacja', 'Tradycyjny MLAG (L2 vPC)', 'Standalone VTEP', 'vPC Anycast VTEP (Cisco EVPN)', 'EVPN ESI-LAG (RFC 7432/8365)'],
        rows: [
          ['Dual-homed LACP Port-Channel', 'Standardowe / Specyfika Cisco (`Standard-defined` / `Cisco implementation-specific`)', 'Tak (2-węzłowy MLAG)', 'Niewspierane (`Unsupported`, tylko single-homed)', 'Tak (2-węzłowy Cisco vPC)', 'Tak (N-węzłowy RFC 7432 ESI-LAG)'],
          ['Peer-Link / synchronizacja CFS', 'Specyfika Cisco (`Cisco implementation-specific`)', 'Obowiązkowy fizyczny Peer-Link', 'Niewspierane (`Unsupported`, zbędny)', 'Obowiązkowy (fizyczny lub virtual Peer-Link)', 'Niewspierane (`Unsupported`, koordynacja przez BGP EVPN)'],
          ['Wielowendorowa para Leafów', 'Standardowe (`Standard-defined`)', 'Niewspierane (`Unsupported`, zamknięte na dostawcę)', 'Standardowe (`Standard-defined`, brak dual-homing)', 'Niewspierane (`Unsupported`, tylko Cisco)', 'Standardowe (`Standard-defined`, RFC 7432/8365)'],
          ['>2-drożny dostęp Active-Active', 'Standardowe (`Standard-defined`)', 'Niewspierane (`Unsupported`, maks. 2)', 'Niewspierane (`Unsupported`, maks. 1)', 'Niewspierane (`Unsupported`, maks. 2)', 'Standardowe (`Standard-defined`, 2, 3, 4+ PE)'],
          ['Wspólny Anycast VIP + Virtual RMAC', 'Specyfika Cisco (`Cisco implementation-specific`)', 'Niewspierane (`Unsupported`, brak VXLAN)', 'Niewspierane (`Unsupported`, jeden PIP)', 'Tak (`secondary` VIP + `advertise virtual-rmac`)', 'Niewspierane (`Unsupported`, PIP + Type-1 Aliasing)'],
          ['Szybkie masowe wycofanie Type-1', 'Standardowe (`Standard-defined`)', 'Niewspierane (`Unsupported`)', 'Niewspierane (`Unsupported`)', 'Niewspierane (`Unsupported`, zdjęcie VIP przy awarii Peer-Link)', 'Standardowe (`Standard-defined`, Type-1 AD-per-ESI)'],
          ['Type-1 Aliasing (ECMP bez MAC)', 'Standardowe (`Standard-defined`)', 'Niewspierane (`Unsupported`)', 'Niewspierane (`Unsupported`)', 'Specyfika Cisco (CFS MAC sync + VIP)', 'Standardowe (`Standard-defined`, Type-1 AD-per-EVI)'],
          ['Elekcja DF (Modulo / HRW)', 'Standardowe (`Standard-defined`)', 'Niewspierane (`Unsupported`, STP / vPC Primary)', 'Niewspierane (`Unsupported`)', 'Niewspierane (`Unsupported`, reguły Peer-Link/Primary)', 'Standardowe (`Standard-defined`, RFC 7432 / RFC 8584 HRW)'],
          ['Ochrona Split-Horizon', 'Standardowe / Specyfika Cisco (`Standard-defined` / `Cisco implementation-specific`)', 'Bit Peer-Link Cisco vPC', 'Niewspierane (`Unsupported`, zbędny)', 'Reguły Cisco vPC Peer-Link / Anycast VIP', 'Standardowe (`Standard-defined`, VXLAN Local Bias / MPLS Label)'],
          ['vPC Fabric Peering (virtual peer-link)', 'Zależne od platformy / wydania (`Platform-dependent` / `Release-dependent`)', 'Niewspierane (`Unsupported`)', 'Niewspierane (`Unsupported`)', '9300-EX/FX/FX2/FX3/GX (NX-OS 9.3+/10.x)', 'Niewspierane (`Unsupported`)'],
          ['EVPN-MH na Cisco Nexus 9000', 'Zależne od platformy / wydania (`Platform-dependent` / `Release-dependent`)', 'Niewspierane (`Unsupported`)', 'Niewspierane (`Unsupported`)', 'Wyklucza się z `evpn multihoming`', '9300-EX/FX/FX2/FX3/GX (NX-OS 10.2+/10.4+)'],
          ['Nie-VXLAN Infra-VLAN SVI przez Peer-Link', 'Specyfika Cisco (`Cisco implementation-specific`)', 'Natywny trunk L2 SVI', 'Niewspierane (`Unsupported`)', 'Tak (`system nve infra-vlans`)', 'Niewspierane (`Unsupported`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Próba włączenia `evpn multihoming` na działającym Leafie vPC kończy się błędem wzajemnego wykluczenia w CLI',
          causes: [
            'Na Nexus 9000 aktywna jest funkcja `feature vpc`, czego NX-OS zabrania łączyć ze standardowym `evpn multihoming`.',
            'Platforma sprzętowa lub wydanie NX-OS nie wspiera EVPN Multihoming.'
          ],
          resolution: [
            'Ustal docelową architekturę: pozostań na `vPC Anycast VTEP` (usuwając `evpn multihoming`) albo przejdź na nowe Leafy bez `feature vpc`.',
            'Zweryfikuj zgodność sprzętową i programową w dokumentacji wydania NX-OS 10.4(x).'
          ]
        },
        {
          symptom: 'Próba sparowania Leafa Cisco Nexus z przełącznikiem innego producenta jako pary vPC kończy się całkowitym niepowodzeniem',
          causes: [
            'Protokół CFS Peer-Link, synchronizacja Anycast VIP oraz Virtual RMAC są własnościowe (`Cisco implementation-specific`).',
            'W projekcie pomylono vPC ze standardowym RFC 7432 ESI-LAG.'
          ],
          resolution: [
            'Twórz pary vPC wyłącznie z jednorodnych urządzeń Cisco Nexus lub przejdź na standardowy **EVPN ESI-LAG (RFC 7432/8365)**.',
            'Przetestuj współpracę Type-1, Type-4 oraz HRW DF między producentami w laboratorium przed produkcją.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór architektury i audyt klasyfikacji dla zapytań RFP',
        objectives: [
          'Sklasyfikować każde wymaganie niezawodności według 5 kategorii (standard, specyfika Cisco, platforma, wydanie, niewspierane)',
          'Wybrać optymalny model nadmiarowości dla trzech różnych środowisk Data Center'
        ],
        steps: [
          'Oceń Scenariusz A (jednorodny fabric Nexus 9300-FX3 z VLAN-ami nie-VXLAN do firewalla) i uzasadnij vPC Anycast VTEP + `advertise-pip` + `system nve infra-vlans`.',
          'Oceń Scenariusz B (wielowendorowy Clos z 3-drożnym podpięciem serwerów bez kabli między Leafami) i uzasadnij RFC 7432/8365 EVPN ESI-LAG z HRW DF.',
          'Oceń Scenariusz C (klaster Kubernetes z BGP-on-the-host) i uzasadnij Standalone VTEP bez zbędnej złożoności L2.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy architekt powinien wybrać Cisco vPC Anycast VTEP zamiast standardowego EVPN ESI-LAG w fabricu Nexus 9000?',
          a: 'B1-B2: Wybierz vPC w jednolitym środowisku Cisco Nexus wymagającym dojrzałych funkcji Border Leaf, VLAN-ów nie-VXLAN lub standardowych procedur NX-OS. Szczegóły Senior: Mimo statusu specyfiki Cisco i limitu 2 węzłów, vPC oferuje `system nve infra-vlans`, FEX, wysoką skalę w NX-OS 10.4(x) i prostsze wsparcie operacyjne, podczas gdy NX-OS EVPN-MH ma węższe limity sprzętowe i wydaniowe.',
          difficulty: 'Foundation'
        },
        {
          q: 'Które funkcje niezawodności są `Standard-defined` wg RFC 7432/8365/8584, a które `Cisco implementation-specific`?',
          a: 'B1-B2: ESI-LAG, trasy Type-1/Type-4, elekcja DF, Aliasing i Local Bias to otwarte standardy, natomiast vPC, CFS, Anycast VIP i Virtual Peer-Link są specyficzne dla Cisco. Szczegóły Senior: Standardy RFC definiują 10-bajtowy ESI, Type-1 AD, Type-4 ES, Modulo/HRW DF oraz VXLAN Local Bias; mechanizmy własnościowe NX-OS to vPC Peer-Link CFS, wspólny `secondary` VIP, `advertise virtual-rmac`, `system nve infra-vlans` i `virtual peer-link`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Standalone VTEP mogą przewyższać zarówno vPC, jak i ESI-LAG w nowoczesnych podach cloud-native lub BGP-on-the-host?',
          a: 'B1-B2: Gdy serwery same utrzymują BGP lub klastry aplikacyjne, Standalone VTEP usuwają całą złożoność i domeny awarii L2 MLAG. Szczegóły Senior: Wielodostęp L2 dokłada synchronizację CFS, DF, Split-Horizon i LACP. Przy BGP-to-the-ToR lub L3 ECMP Standalone VTEP maksymalnie izolują każdego Leafa i upraszczają aktualizacje.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ograniczenia `Platform-dependent` i `Release-dependent` wpływają na projektowanie vPC Fabric Peering i EVPN-MH na Nexus 9000?',
          a: 'B1-B2: Obie technologie działają wyłącznie na nowszych układach Cloud Scale i określonych wersjach NX-OS, więc starszy sprzęt lub kod blokuje projekt. Szczegóły Senior: Zarówno `virtual peer-link`, jak i `evpn multihoming` wymagają Cloud Scale ASIC (9300-EX/FX/FX2/FX3/GX/GX2) oraz wydań 9.3+/10.2+/10.4+, nie łączą się ze starszymi kartami i podlegają wzajemnemu wykluczeniu oraz limitom VNI w dokumentacji Cisco.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 9. evpn5d2b-red-25case-failure-matrix-p1
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-25case-failure-matrix-p1',
    {
      title: 'Матриця відмов відмовостійкості EVPN, частина 1 (кейси #01–#13): лінки, vPC, PIP/RMAC і ESI',
      designBrief:
        'Діагностуйте та побудуйте детермінований порядок відмови й відновлення для перших 13 індексованих сценаріїв збоїв EVPN (#01–#13): втрата аплінків, порядок Peer-Link/Keepalive, ізоляція orphan-портів, падіння NVE, пропуски PIP/RMAC, збої ESI DF/масового відкликання та ізоляція Border.',
      overview:
        'Серйозні інциденти в EVPN рідко спричинені одним простим розривом кабелю — вони виникають через взаємодію **порядку відмов**, **відсутніх запобіжників** і **розбіжностей control/data plane**. Перша частина **Матриці 25 відмов EVPN (кейси #01–#13)** фіксує точні симптоми, радіус ураження, хронологічний **порядок відмови** та **детермінований порядок відновлення** для одинарного/подвійного обриву аплінків, послідовності Peer-Link vs Keepalive, orphan-портів, вимкнення `nve1`, пропусків `advertise-pip`/`virtual-rmac`, незбігів Type-1/2, перевиборів DF, масового відкликання та ізоляції Border.',
      keyConcepts: [
        {
          term: 'Порядок відмови має значення: Keepalive-потім-PeerLink (#04) проти PeerLink-потім-Keepalive (#05)',
          detail: 'У **кейсі #04 (`keepalive-then-peerlink`)** першим падає Peer-Keepalive (без впливу на трафік), а потім падає Peer-Link: vPC Secondary не бачить Keepalive, вважає Primary мертвим і **підвищує себе до Primary** — виникає **dual-active split-brain** із дублюванням Anycast VIP! У **кейсі #05 (`peerlink-then-keepalive`)** спершу падає Peer-Link при живому Keepalive, тож Secondary **вже заблокував** порти vPC та VIP і безпечно лишається вимкненим.'
        },
        {
          term: 'Приховані конфігураційні помилки: відсутні PIP (#08) та Virtual-RMAC (#09)',
          detail: 'У **кейсі #08** пропуск `advertise-pip` на vPC Border Leaf залишає віддалені VTEP хешувати Type-5 на спільний VIP навіть після падіння WAN на одному Border. У **кейсі #09** увімкнення `advertise-pip` без `advertise virtual-rmac` змушує віддалені Leaf інкапсулювати VIP-трафік із фізичним System RMAC вузла A; 50% трафіку на вузол B тихо губиться в ASIC.'
        },
        {
          term: 'Кейси збіжності ESI-LAG (#11 і #12)',
          detail: 'У **кейсі #11 (шторм перевиборів DF)** нестабільний PE з алгоритмом Modulo (`V mod N`) перетасовує DF для всіх VLAN і перериває BUM/ARP — рішенням є **RFC 8584 HRW** + `df-election-wait-time`. У **кейсі #12 (масове відкликання при збої ES)** падіння пучка ES викликає відкликання **одного Type-1 AD-per-ESI** замість тисяч Type-2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кейси #01–#06: Аплінки underlay, порядок Peer-Link і orphan-порти',
          detail: '**#01 Одинарний аплінк**: зменшення ECMP без втрат. **#02 Усі Spine-аплінки**: ізоляція Leaf; `track` блокує vPC. **#03 Втрата Peer-Link (Keepalive UP)**: Secondary блокує vPC + VIP. **#04 Keepalive-then-PeerLink**: split-brain VIP. **#05 PeerLink-then-Keepalive**: безпечне блокування Secondary. **#06 Ізоляція orphan-порту**: blackhole без `vpc orphan-port suspend`.'
        },
        {
          title: 'Кейси #07–#13: NVE Down, PIP/RMAC, консистентність, ESI та Border',
          detail: '**#07 NVE Admin Down**: декапсуляція зупиняється, потрібен `track interface nve1`. **#08 Без `advertise-pip`**: хибний транзит Type-5. **#09 Без `virtual-rmac`**: дропи RMAC на Peer-B. **#10 Розбіжність Type-1/2**: `vn-segment`/MTU блокує vPC. **#11 ESI DF-шторм**: Modulo проти HRW. **#12 Масове відкликання ES**: Type-1 AD-per-ESI. **#13 Ізоляція Border**: Border-1 знімає Type-5 PIP за наявності `advertise-pip`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Під час **кейсу #04 (Dual-Active Split-Brain)** ніколи не піднімайте Peer-Link наосліп до перевірки того, який вузол має активну маршрутизацію/WAN; відновлення Peer-Link між двома Operational Primary спричиняє миттєвий скид ролі на одному з вузлів.'
        },
        {
          title: 'Детермінований порядок відновлення та відкату',
          detail: 'Завжди відновлюйте **out-of-band Peer-Keepalive та Spine underlay першими**, **Peer-Link другим** (з перевіркою ролі `show vpc` і CFS), **BGP EVPN / NVE третім** і **порти доступу vPC / orphan останніми** (через `delay restore` або ручне `no shutdown`).'
        }
      ],
      cliTitles: [
        'Команди швидкої діагностики для кейсів #01–#13 (Simulated evidence)',
        'Детермінована послідовність перевірки відновлення після збою Peer-Link / NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` точно визначає Primary/Secondary, `show track brief` підтверджує стан аплінків/NVE, `show nve interface nve 1 detail` перевіряє збіг `Virtual-Router-Mac`, а 3-крокова перевірка гарантує збіжність underlay + EVPN до відкриття портів хостів.',
      comparisonTable: {
        title: 'Матриця відмов EVPN, частина 1: кейси #01–#13 (порядок відмови та відновлення)',
        headers: ['Кейс', 'Сценарій збою', 'Порядок відмови й реакція control plane', 'Вплив на трафік і радіус дії', 'Детермінований порядок відновлення'],
        rows: [
          ['#01', 'Втрата одного аплінка Leaf-to-Spine', 'IGP/BFD прибирає 1 ECMP-шлях; NVE/vPC працюють', 'Нульові втрати (менша пропускна здатність Leaf)', 'Відновити лінк -> IGP/BGP ECMP автоматично вирівняється'],
          ['#02', 'Падіння всіх Spine-аплінків на 1 vPC Leaf', 'Leaf ізольовано від Spine; `track` блокує vPC і VIP', '100% трафіку хостів переходить на сусідній vPC Leaf', 'Відновити аплінки -> збіжність IGP/BGP EVPN -> `delay restore`'],
          ['#03', 'Втрата vPC Peer-Link (Keepalive UP)', 'Secondary блокує порти vPC + пригнічує Anycast VIP', '50% перехешування LACP на Primary; orphan лишається UP без захисту', 'Відновити Peer-Link -> синхронізація CFS -> `delay restore`'],
          ['#04', 'Втрата Keepalive, ПОТІМ втрата Peer-Link', 'Падає Keepalive -> падає Peer-Link -> Secondary стає Primary', 'КРИТИЧНО: Dual-active split-brain VIP (50% blackhole)', 'Відновити Keepalive ПЕРШИМ -> Peer-Link -> перевірити єдиний Primary'],
          ['#05', 'Втрата Peer-Link, ПОТІМ втрата Keepalive', 'Peer-Link падає першим (Secondary блокує vPC/VIP) -> падає Keepalive', 'Чистий фейловер на Primary; Secondary безпечно заблокований', 'Відновити Keepalive -> Peer-Link -> CFS і `delay restore`'],
          ['#06', 'Ізоляція orphan-порту на Secondary', 'Peer-Link впав; VIP Secondary вимкнено; orphan UP без `suspend`', 'Orphan-хост на Secondary у blackhole (HA-файрвол не перемикається)', 'Додати `vpc orphan-port suspend` -> Peer-Link -> `delay restore orphan-port`'],
          ['#07', 'Адмін-вимкнення `nve1` або Loopback1', 'Декапсуляція NVE зупинена; `track interface nve1` блокує vPC', 'Трафік іде на партнера; без `track` — тихий VXLAN blackhole', 'Перевірити Loopback1/IGP -> `no shut nve1` -> BGP EVPN -> vPC up'],
          ['#08', 'Пропущено `advertise-pip` на vPC Border', 'Border-1 втрачає WAN eBGP; віддалені Leaf досі шлють на VIP', '50% North-South blackhole або транзит через Peer-Link', 'Увімкнути `advertise-pip` + `advertise virtual-rmac` на обох Border'],
          ['#09', 'Пропущено `advertise virtual-rmac` з `advertise-pip`', 'VIP Type-2 несе System RMAC вузла A', '50% тихих дропів RMAC в ASIC вузла B для L3VNI', 'Додати `advertise virtual-rmac` на `nve1` обох вузлів + soft clear BGP'],
          ['#10', 'Розбіжність Type-1 / Type-2 на vPC VTEP', 'Type-1 (`vn-segment`/MTU) блокує vPC; Type-2 пише попередження', 'Одноплечий port-channel або blackhole VLAN на незбіжному вузлі', 'Вирівняти `vn-segment`/VLAN/MTU ідентично -> vPC сам відновиться'],
          ['#11', 'Шторм перевиборів DF при флапі PE (ESI-LAG)', 'Флап PE -> оновлення Type-4 перетасовують Modulo `V mod N`', 'Короткочасний збій BUM/ARP на здорових VLAN сегмента', 'Стабілізувати лінк PE -> перейти на RFC 8584 `hrw` + wait-time'],
          ['#12', 'Масове відкликання при відмові ES (ESI-LAG)', 'PE-1 відкликає 1 маршрут Type-1 AD-per-ESI для пучка', 'Субсекундне перемикання всіх MAC на PE-2 без шторму Type-2', 'Полагодити ES LAG -> LACP up -> Type-1 AD і Type-4 повертають DF/Aliasing'],
          ['#13', 'Зовнішня WAN/eBGP ізоляція Border VTEP', 'Border-1 знімає маршрути Type-5 PIP (за `advertise-pip`)', '100% вихідного трафіку чисто переходить на PIP Border-2', 'Відновити WAN eBGP -> Border-1 отримує префікси -> анонсує Type-5 PIP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виявлено Dual-active split-brain (`обидва Leaf у статусі Operational Primary`) після кейсу #04 (`keepalive-then-peerlink`)',
          causes: [
            'Out-of-band `mgmt0` Peer-Keepalive не працював ще до розриву Peer-Link.',
            'Secondary побачив мертвий Keepalive при падінні Peer-Link і підвищив себе до Primary з дубльованим Anycast VIP.'
          ],
          resolution: [
            'Негайно відновіть звʼязність Peer-Keepalive (`show vpc peer-keepalive`) ДО повернення Peer-Link.',
            'Після підтвердження Keepalive підніміть Peer-Link і переконайтеся через `show vpc role`, що один вузол повернувся у `Secondary`.'
          ]
        },
        {
          symptom: 'Port-channel `vpc 10` лишається у `suspended` на Leaf-1B після міграції VNI (кейс #10)',
          causes: [
            'VLAN 10 привʼязано до `vn-segment 10010` на Leaf-1A, але не привʼязано або має інший VNI на Leaf-1B (розбіжність Type-1).',
            'MTU на `interface port-channel10` відрізняється між Leaf-1A та Leaf-1B.'
          ],
          resolution: [
            'Виконайте `show vpc consistency-parameters vpc 10` і `show vpc consistency-parameters global` для точного пошуку розбіжності Type-1.',
            'Виправте `vn-segment` або MTU на Leaf-1B; vPC автоматично розблокує порт-канал.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення та відновлення кейсів #03, #04, #08 і #10',
        objectives: [
          'Порівняти поведінку `peerlink-then-keepalive` (#05) проти `keepalive-then-peerlink` (#04)',
          'Діагностувати розбіжність Type-1 `vn-segment` (#10) і відсутній `advertise virtual-rmac` (#09)'
        ],
        steps: [
          'Перевірте кейс #05 (вимкніть спершу Peer-Link, потім Keepalive) і зафіксуйте безпечне блокування Secondary.',
          'Відновіть усе у суворому порядку (Keepalive -> Peer-Link -> `delay restore`), далі змоделюйте #04 і зафіксуйте split-brain.',
          'Внесіть розбіжність `vn-segment` на одному VLAN між Leaf-1A і Leaf-1B та перевірте `show vpc consistency-parameters global`.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому критична різниця між кейсом #04 (Keepalive падає першим, потім Peer-Link) і кейсом #05 (Peer-Link падає першим, потім Keepalive)?',
          a: 'B1-B2: Якщо Keepalive зникає першим, а потім падає Peer-Link, обидва комутатори стають активними й конфліктують; якщо Peer-Link падає першим, Secondary безпечно вимикає порти. Деталі Senior: У #04 Secondary при обриві Peer-Link бачить мертвий Keepalive і проголошує себе Primary — виникає дублювання Anycast VIP. У #05 живий Keepalive змушує Secondary призупинити vPC і VIP першим, тож подальша втрата Keepalive не створює split-brain.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому розбіжність `vn-segment` між двома vPC Leaf належить до відмови Type-1 консистентності в кейсі #10?',
          a: 'B1-B2: Різні VNI для одного VLAN зʼєднали б трафік у чужий оверлей тенанта, тому vPC негайно блокує порт. Деталі Senior: Відображення `vn-segment` є параметром Type-1 у NX-OS EVPN. Якщо Leaf-1A мапить VLAN 10 на VNI 10010, а Leaf-1B на 10099, CFS виявляє розбіжність Type-1 і блокує порти vPC на Secondary.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому в кейсі #09 пакети тихо губляться, якщо увімкнути `advertise-pip` без `advertise virtual-rmac`?',
          a: 'B1-B2: Трафік, що приходить на другий комутатор, несе апаратний MAC першого комутатора всередині VXLAN-пакета, тому другий комутатор його відкидає. Деталі Senior: Маршрути Type-2 VIP несуть System RMAC вузла A; коли Spine ECMP відправляє пакет через VIP на вузол B, ASIC вузла B бачить чужий RMAC і тихо дропає внутрішній кадр.',
          difficulty: 'Senior'
        },
        {
          q: 'Яким є точний безпечний порядок відновлення після dual-active split-brain (кейс #04) у фабриці vPC EVPN?',
          a: 'B1-B2: Спершу поверніть звʼязок Keepalive для out-of-band координації, потім підніміть Peer-Link і перевірте EVPN до відкриття серверних портів. Деталі Senior: Крок 1 — відновити `mgmt0` Peer-Keepalive (`peer is alive`). Крок 2 — відновити Spine underlay і Peer-Link для узгодження ролі та синхронізації CFS. Крок 3 — перевірити BGP EVPN і NVE VIP/PIP перед закінченням `delay restore`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Macierz awarii niezawodności EVPN, część 1 (przypadki #01–#13): łącza, vPC, PIP/RMAC i ESI',
      designBrief:
        'Diagnozuj i projektuj deterministyczną kolejność awarii oraz odzyskiwania dla pierwszych 13 indeksowanych scenariuszy awarii EVPN (#01–#13): utrata uplinków, kolejność Peer-Link/Keepalive, izolacja orphan, wyłączenie NVE, braki PIP/RMAC, błędy ESI DF/masowego wycofania oraz izolacja Bordera.',
      overview:
        'Poważne awarie EVPN rzadko wynikają z pojedynczego prostego przerwania kabla — powstają przez zderzenie **kolejności awarii**, **braku bezpieczników** i **rozjazdów control/data plane**. Pierwsza część **25-przypadkowej macierzy awarii EVPN (#01–#13)** ustala dokładne objawy, zasięg skutków, chronologiczną **kolejność awarii** i **deterministyczną kolejność odzyskiwania** dla utraty pojedynczego/wszystkich uplinków, kolejności Peer-Link vs Keepalive, portów orphan, wyłączenia `nve1`, braków `advertise-pip`/`virtual-rmac`, niezgodności Type-1/2, elekcji DF, masowego wycofania oraz izolacji Bordera.',
      keyConcepts: [
        {
          term: 'Kolejność awarii ma znaczenie: Keepalive-potem-PeerLink (#04) vs PeerLink-potem-Keepalive (#05)',
          detail: 'W **przypadku #04 (`keepalive-then-peerlink`)** najpierw pada Peer-Keepalive (bez wpływu na ruch), a potem Peer-Link: Secondary nie widzi Keepalive, uznaje Primary za martwy i **awansuje się na Primary** — wywołując **split-brain dual-active** z duplikacją Anycast VIP! W **przypadku #05 (`peerlink-then-keepalive`)** najpierw pada Peer-Link przy żywym Keepalive, więc Secondary **już zawiesił** porty vPC oraz VIP i pozostaje bezpiecznie zablokowany.'
        },
        {
          term: 'Ciche błędy konfiguracji: brak PIP (#08) oraz brak Virtual-RMAC (#09)',
          detail: 'W **przypadku #08** brak `advertise-pip` na vPC Border Leafach powoduje, że zdalne VTEP nadal kierują Type-5 na wspólny VIP po utracie WAN na jednym Borderze. W **przypadku #09** włączenie `advertise-pip` bez `advertise virtual-rmac` sprawia, że zdalne Leafy enkapsulują ruch VIP z fizycznym System RMAC węzła A; 50% ruchu trafiającego na węzeł B ginie cicho w ASIC.'
        },
        {
          term: 'Przypadki zbieżności ESI-LAG (#11 i #12)',
          detail: 'W **przypadku #11 (burza reelekcji DF)** niestabilny PE z algorytmem Modulo (`V mod N`) przetasowuje DF dla wszystkich VLAN-ów, przerywając BUM/ARP — rozwiązaniem jest **RFC 8584 HRW** + `df-election-wait-time`. W **przypadku #12 (masowe wycofanie po awarii ES)** padnięcie wiązki ES wycofuje **jedną trasę Type-1 AD-per-ESI** zamiast tysięcy Type-2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przypadki #01–#06: Uplinki underlay, kolejność Peer-Link i porty orphan',
          detail: '**#01 Pojedynczy uplink**: redukcja ECMP bez strat. **#02 Wszystkie uplinki Spine**: izolacja Leafa; `track` zawiesza vPC. **#03 Utrata Peer-Link (Keepalive UP)**: Secondary zawiesza vPC + VIP. **#04 Keepalive-then-PeerLink**: split-brain VIP. **#05 PeerLink-then-Keepalive**: czyste zawieszenie Secondary. **#06 Izolacja orphan**: blackhole bez `vpc orphan-port suspend`.'
        },
        {
          title: 'Przypadki #07–#13: NVE Down, PIP/RMAC, spójność, ESI i Border',
          detail: '**#07 NVE Admin Down**: zatrzymanie dekapsulacji, wymaga `track interface nve1`. **#08 Brak `advertise-pip`**: błędny tranzyt Type-5. **#09 Brak `virtual-rmac`**: odrzucenia RMAC na Peer-B. **#10 Niezgodność Type-1/2**: `vn-segment`/MTU zawiesza vPC. **#11 Burza DF ESI**: Modulo vs HRW. **#12 Masowe wycofanie ES**: Type-1 AD-per-ESI. **#13 Izolacja Border**: Border-1 wycofuje Type-5 PIP przy `advertise-pip`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Podczas **przypadku #04 (Split-Brain Dual-Active)** nigdy nie przywracaj Peer-Link na ślepo przed weryfikacją, który węzeł utrzymuje routing WAN; połączenie Peer-Link między dwoma Operational Primary natychmiast zresetuje rolę jednego z nich.'
        },
        {
          title: 'Deterministyczna kolejność odzyskiwania i wycofania',
          detail: 'Zawsze przywracaj **out-of-band Peer-Keepalive i underlay Spine jako pierwsze**, **Peer-Link jako drugi** (sprawdzając rolę `show vpc` i CFS), **BGP EVPN / NVE jako trzecie** oraz **porty dostępowe vPC / orphan na samym końcu** (przez `delay restore` lub ręczne `no shutdown`).'
        }
      ],
      cliTitles: [
        'Polecenia szybkiej diagnostyki dla przypadków #01–#13 (Simulated evidence)',
        'Deterministyczna sekwencja weryfikacji powrotu po awarii Peer-Link / NVE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc role` wskazuje dokładnie Primary/Secondary, `show track brief` potwierdza kondycję uplinków/NVE, `show nve interface nve 1 detail` weryfikuje zgodny `Virtual-Router-Mac`, a 3-etapowe sprawdzenie gwarantuje zbieżność underlay + EVPN przed otwarciem portów serwerowych.',
      comparisonTable: {
        title: 'Macierz awarii EVPN, część 1: przypadki #01–#13 (kolejność awarii i odzyskiwania)',
        headers: ['ID', 'Scenariusz awarii', 'Kolejność awarii i akcja control plane', 'Wpływ na ruch i zasięg awarii', 'Deterministyczna kolejność odzyskiwania'],
        rows: [
          ['#01', 'Utrata jednego uplinku Leaf-to-Spine', 'IGP/BFD usuwa 1 ścieżkę ECMP; NVE/vPC działają', 'Zero strat (nieco mniejsza przepustowość Leafa)', 'Przywróć łącze -> IGP/BGP ECMP wyrówna się automatycznie'],
          ['#02', 'Wszystkie uplinki Spine padają na 1 Leafie vPC', 'Leaf odizolowany od Spine; `track` zawiesza vPC i VIP', '100% ruchu hostów przejmuje drugi Leaf vPC', 'Przywróć uplinki -> zbieżność IGP/BGP EVPN -> `delay restore`'],
          ['#03', 'Utrata vPC Peer-Link (Keepalive UP)', 'Secondary zawiesza porty vPC + wygasza Anycast VIP', '50% przełączenie LACP na Primary; orphan zostaje UP bez ochrony', 'Napraw Peer-Link -> synchronizacja CFS -> `delay restore`'],
          ['#04', 'Utrata Keepalive, POTEM utrata Peer-Link', 'Pada Keepalive -> pada Peer-Link -> Secondary staje się Primary', 'KRYTYCZNE: Dual-active split-brain VIP (50% blackhole)', 'Przywróć Keepalive NAJPIERW -> Peer-Link -> sprawdź jednego Primary'],
          ['#05', 'Utrata Peer-Link, POTEM utrata Keepalive', 'Peer-Link pada pierwszy (Secondary zawiesza vPC/VIP) -> pada Keepalive', 'Czysty failover na Primary; Secondary bezpiecznie zawieszony', 'Przywróć Keepalive -> Peer-Link -> CFS i `delay restore`'],
          ['#06', 'Izolacja portu orphan na Secondary', 'Peer-Link leży; VIP Secondary wyłączony; orphan UP bez `suspend`', 'Host orphan na Secondary w blackhole (firewall HA nie przełącza się)', 'Włącz `vpc orphan-port suspend` -> Peer-Link -> `delay restore orphan-port`'],
          ['#07', 'Admin-down `nve1` lub Loopback1', 'Dekapsulacja NVE zatrzymana; `track interface nve1` zawiesza vPC', 'Ruch przechodzi na partnera; bez `track` cichy blackhole VXLAN', 'Sprawdź Loopback1/IGP -> `no shut nve1` -> BGP EVPN -> vPC up'],
          ['#08', 'Brak `advertise-pip` na vPC Borderach', 'Border-1 traci WAN eBGP; zdalne Leafy nadal ślą na VIP', '50% blackhole North-South lub hairpin po Peer-Link', 'Skonfiguruj `advertise-pip` + `advertise virtual-rmac` na obu Borderach'],
          ['#09', 'Brak `advertise virtual-rmac` przy `advertise-pip`', 'VIP Type-2 niesie System RMAC węzła A', '50% cichych odrzuceń RMAC w ASIC węzła B dla L3VNI', 'Dodaj `advertise virtual-rmac` na `nve1` obu węzłów + soft clear BGP'],
          ['#10', 'Niezgodność Type-1 / Type-2 na vPC VTEP', 'Type-1 (`vn-segment`/MTU) zawiesza vPC; Type-2 loguje ostrzeżenie', 'Jednonożny port-channel lub blackhole VLAN na niezgodnym węźle', 'Wyrównaj `vn-segment`/VLAN/MTU identycznie -> vPC wstanie sam'],
          ['#11', 'Burza reelekcji DF przy niestabilnym PE (ESI-LAG)', 'Flap PE -> zmiany Type-4 przetasowują Modulo `V mod N`', 'Przejściowy zanik BUM/ARP na zdrowych VLAN-ach w ES', 'Ustabilizuj łącze PE -> przejdź na RFC 8584 `hrw` + wait-time'],
          ['#12', 'Masowe wycofanie po awarii ES (ESI-LAG)', 'PE-1 wycofuje 1 trasę Type-1 AD-per-ESI dla całej wiązki', 'Subsekundowe przeniesienie wszystkich MAC na PE-2 bez fali Type-2', 'Napraw ES LAG -> LACP up -> Type-1 AD i Type-4 przywrócą DF/Aliasing'],
          ['#13', 'Zewnętrzna izolacja WAN/eBGP Border VTEP', 'Border-1 wycofuje trasy Type-5 PIP (gdy `advertise-pip` aktywny)', '100% ruchu wychodzącego płynnie przechodzi na PIP Border-2', 'Przywróć WAN eBGP -> Border-1 odbierze prefiksy -> ogłosi Type-5 PIP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wykryto Dual-active split-brain (`oba Leafy pokazują Operational Primary`) po przypadku #04 (`keepalive-then-peerlink`)',
          causes: [
            'Out-of-band `mgmt0` Peer-Keepalive był niesprawny jeszcze przed przerwaniem Peer-Link.',
            'Secondary zobaczył martwy Keepalive w chwili utraty Peer-Link i awansował się na Primary ze zduplikowanym Anycast VIP.'
          ],
          resolution: [
            'Natychmiast przywróć osiągalność Peer-Keepalive (`show vpc peer-keepalive`) PRZED ponownym podniesieniem Peer-Link.',
            'Po potwierdzeniu Keepalive podnieś Peer-Link i sprawdź w `show vpc role`, czy jeden węzeł przeszedł w `Secondary`.'
          ]
        },
        {
          symptom: 'Port-channel `vpc 10` pozostaje w stanie `suspended` na Leaf-1B po migracji VNI (przypadek #10)',
          causes: [
            'VLAN 10 jest zmapowany do `vn-segment 10010` na Leaf-1A, lecz nie jest lub ma inny VNI na Leaf-1B (błąd Type-1).',
            'MTU na `interface port-channel10` różni się między Leaf-1A i Leaf-1B.'
          ],
          resolution: [
            'Uruchom `show vpc consistency-parameters vpc 10` i `show vpc consistency-parameters global`, aby wskazać niezgodny parametr Type-1.',
            'Skoryguj `vn-segment` lub MTU na Leaf-1B; vPC automatycznie odblokuje port-channel.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtwarzanie i naprawa przypadków #03, #04, #08 i #10',
        objectives: [
          'Porównać zachowanie `peerlink-then-keepalive` (#05) względem `keepalive-then-peerlink` (#04)',
          'Zdiagnozować niezgodność Type-1 `vn-segment` (#10) oraz brak `advertise virtual-rmac` (#09)'
        ],
        steps: [
          'Przetestuj przypadek #05 (wyłącz najpierw Peer-Link, potem Keepalive) i potwierdź bezpieczne zawieszenie Secondary.',
          'Przywróć układ w ścisłej kolejności (Keepalive -> Peer-Link -> `delay restore`), następnie wywołaj #04 i zaobserwuj split-brain.',
          'Wprowadź niezgodność `vn-segment` na jednym VLAN-ie między Leaf-1A i Leaf-1B oraz sprawdź `show vpc consistency-parameters global`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest krytyczna różnica między przypadkiem #04 (Keepalive pada pierwszy, potem Peer-Link) a przypadkiem #05 (Peer-Link pada pierwszy, potem Keepalive)?',
          a: 'B1-B2: Jeśli Keepalive padnie pierwszy, a potem Peer-Link, oba przełączniki stają się aktywne i kolidują; jeśli pierwszy padnie Peer-Link, Secondary bezpiecznie wyłącza porty. Szczegóły Senior: W #04 Secondary przy utracie Peer-Link widzi martwy Keepalive i promuje się na Primary — powodując kolizję Anycast VIP. W #05 żywy Keepalive każe Secondary najpierw zawiesić vPC i VIP, więc późniejsza utrata Keepalive utrzymuje go bezpiecznie zawieszonym.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego niezgodność `vn-segment` między dwoma Leafami vPC jest błędem spójności Type-1 w przypadku #10?',
          a: 'B1-B2: Różne VNI dla tego samego VLAN-u połączyłyby ruch w niewłaściwym overlayu najemcy, więc vPC natychmiast blokuje port. Szczegóły Senior: Mapowanie `vn-segment` to parametr Type-1 w NX-OS EVPN. Gdy Leaf-1A mapuje VLAN 10 na VNI 10010, a Leaf-1B na 10099, CFS wykrywa niezgodność Type-1 i zawiesza porty vPC na Secondary.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego w przypadku #09 pakiety giną po cichu, gdy włączono `advertise-pip` bez `advertise virtual-rmac`?',
          a: 'B1-B2: Ruch docierający do drugiego przełącznika niesie sprzętowy MAC pierwszego przełącznika wewnątrz pakietu VXLAN, więc drugi przełącznik go odrzuca. Szczegóły Senior: Trasy Type-2 VIP przenoszą System RMAC węzła A; gdy Spine ECMP skieruje pakiet przez VIP na węzeł B, ASIC węzła B widzi obcy RMAC i cicho odrzuca ramkę wewnętrzną.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest ścisła bezpieczna kolejność przywracania fabricu vPC EVPN po awarii dual-active split-brain (przypadek #04)?',
          a: 'B1-B2: Najpierw przywróć łącze Keepalive dla komunikacji out-of-band, potem podnieś Peer-Link i zweryfikuj EVPN przed otwarciem portów serwerowych. Szczegóły Senior: Krok 1 — przywróć `mgmt0` Peer-Keepalive (`peer is alive`). Krok 2 — przywróć underlay Spine i Peer-Link, aby rozstrzygnąć role i zsynchronizować CFS. Krok 3 — sprawdź BGP EVPN oraz stan VIP/PIP w NVE przed upłynięciem `delay restore`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. evpn5d2b-red-25case-failure-matrix-p2
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-red-25case-failure-matrix-p2',
    {
      title: 'Матриця відмов відмовостійкості EVPN, частина 2 (кейси #14–#25): гонки, Fabric Peering і Post-RMA',
      designBrief:
        'Завершіть матрицю 25 відмов EVPN (#14–#25): одночасна гонка Peer-Link+Keepalive, подвійне холодне перезавантаження й `auto-recovery`, `delay restore 0`, голодування QoS у Fabric Peering, пропуск `infra-vlans`, незбіг IRB RMAC, флап BFD, асиметрія Border, фільтр Type-4 RT, петля Split-Horizon, CRC-brownout Spine та порядок Post-RMA.',
      overview:
        'Найскладніші інциденти ЦОД виникають через **гонки під час завантаження**, **сірі відмови (brownouts)** із пошкодженням пакетів без падіння лінка, **помилки фільтрації control plane** та **заміну обладнання (RMA)**. Друга частина **Матриці 25 відмов EVPN (кейси #14–#25)** розбирає найважчі сценарії рівня Principal — включно з гонкою одночасного обриву Peer-Link+Keepalive, `delay restore 0`, голодуванням DSCP у vPC Fabric Peering, пропуском `infra-vlans`, незбігом RMAC, CRC-браунаутом на Spine і суворою послідовністю **відновлення Post-RMA**.',
      keyConcepts: [
        {
          term: 'Гонки завантаження та таймерів (#14, #15, #16)',
          detail: 'У **кейсі #14** одночасна втрата Peer-Link + Keepalive провокує гонку підвищення обох вузлів до Primary. У **кейсі #15** при перезавантаженні обох вузлів `auto-recovery reload-delay` (240 с) має перевищувати час підняття оптики/Peer-Link. У **кейсі #16 (`delay restore 0`)** порти хостів відкриваються до завантаження BGP EVPN, даючи 50% blackhole.'
        },
        {
          term: 'Приховані помилки політик і апаратного стану (#18, #19, #22, #23)',
          detail: '**#18**: відсутність `system nve infra-vlans` ламає не-VXLAN SVI на Peer-Link. **#19**: невідповідність **L3VNI Router-MAC** дропає кадри на egress VTEP. **#22**: фільтрація **Type-4 ES-Import RT** на Spine RR руйнує вибір DF. **#23**: злам **VXLAN Local Bias** віддзеркалює BUM назад у сегмент.'
        },
        {
          term: 'Сірі відмови (Brownouts) і дисципліна Post-RMA (#24 і #25)',
          detail: 'У **кейсі #24 (частковий brownout Spine ECMP)** пошкоджена оптика на Spine-1 дає 5% CRC-дропів при живому OSPF/BGP, руйнуючи потоки, захешовані туди за UDP-портом VXLAN. У **кейсі #25 (відновлення Post-RMA)** вставка нового комутатора з відкритими портами хостів спричиняє миттєвий збій без **поетапного підняття**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кейси #14–#19: Гонки, Fabric Peering, Infra-VLAN та IRB RMAC',
          detail: '**#14 Гонка Peer-Link + Keepalive**: відновіть Keepalive до Peer-Link. **#15 Подвійний ребут + Auto-Recovery**: тримайте `reload-delay >= 240`. **#16 `delay restore 0`**: передчасне відкриття портів. **#17 Fabric Peering QoS**: пріоритетна черга DSCP 56/48 на Spine. **#18 Без `infra-vlans`**: дропи SVI в ASIC. **#19 Незбіг IRB RMAC**: відкидання L3VNI через хибний внутрішній DMAC.'
        },
        {
          title: 'Кейси #20–#25: Флап BFD, асиметрія Border, Type-4, Split-Horizon, Brownout і Post-RMA',
          detail: '**#20 Флап BFD underlay**: `ip event-dampening` + заміна оптики. **#21 Асиметрія Border BGP**: `advertise-pip` + backdoor-лінк між Border. **#22 Фільтр Type-4 RT**: `retain route-target all` на RR. **#23 Злам Split-Horizon**: збереження зовнішнього VTEP SIP і Type-4. **#24 Brownout Spine ECMP**: `counters errors` + DOM -> `shutdown` лінка. **#25 Post-RMA**: порти хостів `shut` -> Keepalive -> Underlay/Peer-Link -> EVPN/NVE -> `no shut`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Під час **кейсу #25 (заміна Post-RMA)** **ніколи** не заливайте повний бекап на новий комутатор із розблокованими портами `vpc` і `nve1` до перевірки Peer-Keepalive, Peer-Link, `role priority` та `virtual-rmac`.'
        },
        {
          title: 'Детермінована стратегія відкату при Brownout і Post-RMA',
          detail: 'У **кейсі #24** негайно виведіть підозрілий лінк Spine через `shutdown` (перевівши 100% ECMP на здорові Spine). У **кейсі #25** тримайте порти доступу у `shutdown`, доки `show vpc consistency-parameters global` = `success`, `show bgp l2vpn evpn summary` = `Established` і `show nve peers` = `Up`.'
        },
          'Передумова та ризик: ніколи не тестуйте одночасну ізоляцію peer-link і аплінків на бойових vPC VTEP без затвердженого вікна обслуговування та перевірки delay-restore.'
        ],
      cliTitles: [
        'Команди діагностики Brownout Spine ECMP та IRB RMAC (Simulated evidence)',
        'Поетапний чекліст відновлення Post-RMA vPC VTEP (кейс #25) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface counters errors` виявляє CRC/input-помилки на деградованому лінку Spine `Eth1/49` (#24), `show bgp l2vpn evpn route-type 2 detail` підтверджує збіг спільнот `Router MAC` (#19), а поетапний чекліст Post-RMA гарантує повне завантаження таблиць EVPN до відкриття портів хостів (#25).',
      comparisonTable: {
        title: 'Матриця відмов EVPN, частина 2: кейси #14–#25 (гонки, браунаути і Post-RMA)',
        headers: ['Кейс', 'Сценарій збою', 'Порядок відмови / Тригер гонки', 'Вплив на пересилання', 'Порядок відновлення та запобіжник'],
        rows: [
          ['#14', 'Одночасна гонка Peer-Link + Keepalive', 'Обидва зникають за мілісекунди; Secondary конкурує за Primary', 'Колізія dual-active VIP / періодичний split-brain', 'Відновити Keepalive ПЕРШИМ -> Peer-Link ДРУГИМ -> `show vpc role`'],
          ['#15', 'Холодний ребут обох вузлів / `auto-recovery`', 'Перший вузол стартує швидше; `auto-recovery` спрацьовує при повільному Peer-Link', 'Один вузол піднімає vPC; ризик split-brain при затримці Keepalive', 'Тримати `auto-recovery reload-delay >= 240` -> перевірити Peer-Link'],
          ['#16', '`delay restore 0` передчасне підняття NVE', 'Порти vPC відкриваються до завантаження маршрутів BGP EVPN', '50% blackholing на завантаженому Leaf до заповнення FIB', 'Задати `delay restore 90` і `delay restore orphan-port 90`'],
          ['#17', 'Втрата Spine-шляху / QoS-голодування Fabric Peering', 'Перевантаження Spine відкидає CFS (`virtual peer-link`)', 'Флапи Peer-Link -> Secondary блокує всі vPC', 'Жорстка черга DSCP 56/48 на Spine + `mgmt0` Keepalive'],
          ['#18', 'Пропущено `system nve infra-vlans` на vPC VTEP', 'Додано не-VXLAN SVI без глобального `infra-vlans`', 'ASIC дропає маршрутизований транзит через Peer-Link', 'Оголосити `system nve infra-vlans <id>` ДО активації SVI'],
          ['#19', 'Невідповідність Symmetric IRB L3VNI RMAC', 'Внутрішній DMAC містить хибний/застарілий System або Virtual RMAC', 'Egress VTEP ASIC тихо відкидає L3VNI пакети', 'Вирівняти `advertise virtual-rmac` + `advertise-pip` на обох вузлах'],
          ['#20', 'Флап BFD / IGP в underlay на одному плечі vPC', 'Нестабільна оптика постійно смикає BFD/IGP', 'Безперервне перетрушування ECMP для VIP і мікровтрати', 'Увімкнути `ip event-dampening` / BFD dampening -> замінити оптику'],
          ['#21', 'Асиметричне падіння зовнішнього Border BGP', 'Вхідний WAN іде на Border-1, а повернення через Border-2', 'Асиметричне повернення або дропи без backdoor-шляху', 'Увімкнути `advertise-pip` + iBGP/eBGP лінк між Border-вузлами'],
          ['#22', 'Помилка фільтрації ESI Type-4 ES-Import RT', 'Spine RR чи route-map вирізає `ES-Import RT` на Type-4', 'PE не бачать сусідів ES -> подвійний DF і зламаний Local Bias', 'Задати `retain route-target all` + `send-community extended` на RR'],
          ['#23', 'Збій VXLAN Split-Horizon (Local Bias)', 'Втрата Type-4 або зміна зовнішнього SIP ховає партнера ES', 'BUM-пакети хоста зациклюються назад в ES -> широкомовний шторм', 'Зберігати зовнішній VTEP SIP + перевіряти список Type-4 у `show nve`'],
          ['#24', 'Частковий brownout Spine ECMP (CRC-дропи)', 'Битий трансивер губить 5% кадрів при живому OSPF/BGP', 'Частина VXLAN-потоків за UDP-хешем втрачає TCP-пропускну здатність', 'Перевірити `counters errors` і DOM -> `shutdown` дефектний Spine-лінк'],
          ['#25', 'Заміна vPC VTEP після RMA', 'Непоетапне заливання конфігу відкриває порти хостів до Peer-Link/EVPN', 'Миттєвий 50% blackhole трафіку або блокування vPC', 'Порти хостів `shut` -> Keepalive -> Underlay/Peer-Link -> EVPN -> `no shut`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери скаржаться на масові ретрансміти TCP на окремих потоках, хоча всі лінки Spine у `up/up` і BGP не падав (кейс #24)',
          causes: [
            'Брудний конектор або деградований трансивер QSFP28 на одному лінку Spine дає приховані FCS/CRC втрати без падіння лінка.',
            'Ентропія UDP-порту VXLAN постійно привʼязує ті самі TCP-потоки до дефектного лінка Spine.'
          ],
          resolution: [
            'Перегляньте `show interface counters errors` та `show interface transceiver details` на всіх аплінках Leaf і Spine.',
            'Негайно виконайте `shutdown` на пошкодженому лінку Spine, щоб перевести 100% ECMP на здорові лінки, і замініть оптику.'
          ]
        },
        {
          symptom: 'Замінений після RMA Nexus 9300 спричиняє короткий збій фабрики одразу після підключення патч-кордів (кейс #25)',
          causes: [
            'Стартовий конфіг містив порти `vpc` до серверів у стані `no shutdown` до сходження Peer-Link і BGP EVPN.',
            'Версія NX-OS чи `system nve infra-vlans` відрізнялися від живого партнера vPC, спричинивши незбіг Type-1.'
          ],
          resolution: [
            'Вимкніть (`shutdown`) усі порти до серверів перед підключенням аплінків і Peer-Link на комутаторі після RMA.',
            'Перевірте версію NX-OS, `show vpc consistency-parameters global`, `show bgp l2vpn evpn summary` і `show nve peers` перед `no shutdown` портів хостів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція brownout Spine (#24) та тренування поетапного Post-RMA (#25)',
        objectives: [
          'Відпрацювати пошук сірої відмови на лінку Spine через лічильники помилок і DOM-телеметрію',
          'Виконати 5-етапний чекліст безперебійного введення в роботу після RMA'
        ],
        steps: [
          'Змоделюйте CRC/полісі-дропи на одному лінку Spine і зафіксуйте команди (`show interface counters errors`, `show interface transceiver details`) для точного виявлення проблемного плеча ECMP.',
          'Складіть 5-кроковий сценарій Post-RMA, утримуючи порти хостів у `shutdown` до проходження Keepalive, Peer-Link, Underlay і BGP EVPN/NVE.',
          'Переконайтеся у наявності `delay restore 90` і `show vpc consistency-parameters global` = `success` перед відкриттям серверних портів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому частковий brownout Spine ECMP (кейс #24) руйнує одні потоки серверів, майже не зачіпаючи інші?',
          a: 'B1-B2: VXLAN хешує кожен потік на один конкретний шлях Spine, тому страждають лише потоки, що потрапили на пошкоджений лінк, який досі виглядає як UP. Деталі Senior: NX-OS формує сталий зовнішній UDP-порт джерела VXLAN із 5-tuple; тому деградована оптика з 5% CRC-дропів не скидає OSPF/BGP, але руйнує TCP-потоки саме цього хешу до примусового `shutdown`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається в кейсі #16, якщо інженер встановлює `delay restore 0` на Leaf vPC EVPN?',
          a: 'B1-B2: Серверні порти відкриваються після ребуту миттєво — ще до того, як BGP EVPN вивчить маршрути, і трафік губиться. Деталі Senior: Із `delay restore 0` LACP-порти піднімаються одразу після Peer-Link — на 20–60 секунд раніше за завантаження Type-2/Type-5 у BGP EVPN і NVE FIB, через що 50% трафіку одразу падає в порожню таблицю.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як фільтрація ES-Import Route Target на Spine Route Reflector (кейс #22) провокує L2 широкомовний шторм (кейс #23)?',
          a: 'B1-B2: Вирізання цього Route Target ховає маршрути Type-4 між комутаторами одного сервера, ламаючи і вибір DF, і Split-Horizon. Деталі Senior: Без Type-4 обидва PE можуть стати DF для одного VLAN, і жоден не заносить IP сусіда до таблиці Local Bias — у результаті BUM-кадри через ядро VXLAN повертаються назад у той самий сегмент.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть точну безпечну послідовність повернення в живу фабрику EVPN комутатора vPC VTEP після заміни RMA (кейс #25).',
          a: 'B1-B2: Тримайте серверні порти вимкненими, поки не піднімуться менеджмент, Spine-аплінки, Peer-Link і BGP EVPN, і відкривайте порти хостів лише після повної перевірки. Деталі Senior: (1) Звірити реліз NX-OS і залізо, тримаючи порти хостів у `shutdown`; (2) Перевірити `mgmt0` Peer-Keepalive; (3) Підняти Spine-лінки та Peer-Link, перевіривши IGP і `show vpc consistency-parameters global` = `success`; (4) Дочекатися BGP EVPN `Established` і `show nve peers` = `Up`; (5) Лише потім виконати `no shutdown` на портах доступу.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Macierz awarii niezawodności EVPN, część 2 (przypadki #14–#25): wyścigi, Fabric Peering i Post-RMA',
      designBrief:
        'Dokończ 25-przypadkową macierz awarii EVPN (#14–#25): równoczesny wyścig Peer-Link+Keepalive, zimny restart obu węzłów i `auto-recovery`, `delay restore 0`, głód QoS w Fabric Peering, brak `infra-vlans`, niezgodność IRB RMAC, flap BFD, asymetria Border, filtr Type-4 RT, pętla Split-Horizon, brownout CRC Spine oraz kolejność Post-RMA.',
      overview:
        'Najtrudniejsze incydenty Data Center wynikają z **wyścigów startowych**, **szarych awarii (brownout)** z uszkodzeniami pakietów bez utraty linku, **błędów polityk control plane** i **wymiany sprzętu (RMA)**. Druga część **25-przypadkowej macierzy awarii EVPN (#14–#25)** omawia najcięższe scenariusze klasy Principal — w tym równoczesny zanik Peer-Link+Keepalive, `delay restore 0`, zagłodzenie DSCP w vPC Fabric Peering, brak `infra-vlans`, niezgodność RMAC, brownout CRC na Spine oraz ścisłą kolejność **odzyskiwania Post-RMA**.',
      keyConcepts: [
        {
          term: 'Wyścigi startowe i timery (#14, #15, #16)',
          detail: 'W **przypadku #14** równoczesna utrata Peer-Link + Keepalive grozi wyścigiem promocji obu węzłów na Primary. W **przypadku #15** po restarcie obu węzłów `auto-recovery reload-delay` (240 s) musi być dłuższy niż start optyki/Peer-Link. W **przypadku #16 (`delay restore 0`)** porty hostów otwierają się przed pobraniem tras BGP EVPN, dając 50% blackhole.'
        },
        {
          term: 'Ciche błędy polityk i stanu sprzętowego (#18, #19, #22, #23)',
          detail: '**#18**: brak `system nve infra-vlans` psuje SVI nie-VXLAN na Peer-Link. **#19**: niezgodny **L3VNI Router-MAC** powoduje odrzucenia na egress VTEP. **#22**: filtrowanie **Type-4 ES-Import RT** na Spine RR psuje elekcję DF. **#23**: uszkodzenie **VXLAN Local Bias** odbija BUM z powrotem w segment.'
        },
        {
          term: 'Szare awarie (Brownout) oraz dyscyplina Post-RMA (#24 i #25)',
          detail: 'W **przypadku #24 (częściowy brownout Spine ECMP)** uszkodzony światłowód na Spine-1 gubi 5% ramek CRC przy żywym OSPF/BGP, dusząc przepływy hashowane na ten port UDP VXLAN. W **przypadku #25 (odzyskiwanie Post-RMA)** wpięcie nowego przełącznika z odblokowanymi portami hostów powoduje natychmiastową awarię bez **etapowego uruchomienia**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przypadki #14–#19: Wyścigi, Fabric Peering, Infra-VLAN i IRB RMAC',
          detail: '**#14 Wyścig Peer-Link + Keepalive**: przywróć Keepalive przed Peer-Link. **#15 Podwójny restart + Auto-Recovery**: utrzymuj `reload-delay >= 240`. **#16 `delay restore 0`**: przedwczesne otwarcie portów. **#17 Fabric Peering QoS**: kolejka ścisłego priorytetu DSCP 56/48 na Spine. **#18 Brak `infra-vlans`**: odrzucenia SVI w ASIC. **#19 Niezgodny IRB RMAC**: odrzucenia L3VNI przez zły wewnętrzny DMAC.'
        },
        {
          title: 'Przypadki #20–#25: Flap BFD, asymetria Border, Type-4, Split-Horizon, Brownout i Post-RMA',
          detail: '**#20 Flap BFD underlay**: `ip event-dampening` + wymiana optyki. **#21 Asymetria Border BGP**: `advertise-pip` + łącze backdoor między Borderami. **#22 Filtr Type-4 RT**: `retain route-target all` na RR. **#23 Błąd Split-Horizon**: zachowanie zewnętrznego VTEP SIP i Type-4. **#24 Brownout Spine ECMP**: `counters errors` + DOM -> `shutdown` łącza. **#25 Post-RMA**: porty hostów `shut` -> Keepalive -> Underlay/Peer-Link -> EVPN/NVE -> `no shut`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Podczas **przypadku #25 (wymiana Post-RMA)** **nigdy** nie wgrywaj pełnej konfiguracji na nowy przełącznik z odblokowanymi portami `vpc` i `nve1` przed zweryfikowaniem Peer-Keepalive, Peer-Link, `role priority` oraz `virtual-rmac`.'
        },
        {
          title: 'Deterministyczna strategia wycofania przy Brownout i Post-RMA',
          detail: 'W **przypadku #24** natychmiast wyłącz podejrzane łącze Spine przez `shutdown` (przenosząc 100% ECMP na zdrowe Spine). W **przypadku #25** utrzymuj porty dostępowe w `shutdown`, aż `show vpc consistency-parameters global` = `success`, `show bgp l2vpn evpn summary` = `Established` oraz `show nve peers` = `Up`.'
        },
          'Warunek wstępny i ryzyko: nigdy nie testuj jednoczesnej izolacji peer-link i łączy nadrzędnych na produkcyjnych vPC VTEP bez okna serwisowego i weryfikacji delay-restore.'
        ],
      cliTitles: [
        'Polecenia diagnostyczne Brownout Spine ECMP i IRB RMAC (Simulated evidence)',
        'Etapowa lista kontrolna odzyskiwania Post-RMA vPC VTEP (przypadek #25) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface counters errors` wskazuje błędy CRC/input na zdegradowanym łączu Spine `Eth1/49` (#24), `show bgp l2vpn evpn route-type 2 detail` weryfikuje zgodność społeczności `Router MAC` (#19), a etapowa checklista Post-RMA gwarantuje pełne pobranie tras EVPN przed otwarciem portów hostów (#25).',
      comparisonTable: {
        title: 'Macierz awarii EVPN, część 2: przypadki #14–#25 (wyścigi, brownouty i Post-RMA)',
        headers: ['ID', 'Scenariusz awarii', 'Kolejność awarii / Wyzwalacz wyścigu', 'Wpływ na przekazywanie', 'Kolejność odzyskiwania i bezpiecznik'],
        rows: [
          ['#14', 'Równoczesny wyścig Peer-Link + Keepalive', 'Oba giną w milisekundach; Secondary ściga się o rolę Primary', 'Kolizja dual-active VIP / przejściowy split-brain', 'Przywróć Keepalive NAJPIERW -> Peer-Link DRUGI -> `show vpc role`'],
          ['#15', 'Zimny restart obu węzłów / `auto-recovery`', 'Jeden węzeł wstaje szybciej; `auto-recovery` wygasa przy wolnym Peer-Link', 'Jeden węzeł otwiera vPC; ryzyko split-brain przy opóźnieniu Keepalive', 'Ustaw `auto-recovery reload-delay >= 240` -> sprawdź Peer-Link'],
          ['#16', '`delay restore 0` przedwczesny start NVE', 'Porty vPC otwierają się przed pobraniem tras BGP EVPN', '50% blackholing na uruchomionym Leafie do wypełnienia FIB', 'Ustaw `delay restore 90` i `delay restore orphan-port 90`'],
          ['#17', 'Utrata ścieżki Spine / głód QoS Fabric Peering', 'Zator na Spine odrzuca CFS (`virtual peer-link`)', 'Flapowanie Peer-Link -> Secondary zawiesza wszystkie vPC', 'Kolejka ścisłego priorytetu DSCP 56/48 na Spine + `mgmt0` Keepalive'],
          ['#18', 'Brak `system nve infra-vlans` na vPC VTEP', 'Dodano SVI nie-VXLAN bez globalnego `infra-vlans`', 'ASIC odrzuca tranzyt routowany przez Peer-Link', 'Zadeklaruj `system nve infra-vlans <id>` PRZED włączeniem SVI'],
          ['#19', 'Niezgodność Symmetric IRB L3VNI RMAC', 'Wewnętrzny DMAC niesie błędny/nieaktualny System lub Virtual RMAC', 'Egress VTEP ASIC cicho odrzuca pakiety L3VNI', 'Wyrównaj `advertise virtual-rmac` + `advertise-pip` na obu węzłach'],
          ['#20', 'Flap BFD / IGP w underlay na jednej nodze vPC', 'Niestabilna optyka cyklicznie zrywa BFD/IGP', 'Ciągłe przeliczanie ECMP dla VIP i mikrostraty w fabricu', 'Włącz `ip event-dampening` / BFD dampening -> wymień optykę'],
          ['#21', 'Asymetryczna awaria zewnętrznego Border BGP', 'Ruch przychodzący WAN trafia na Border-1, powrót przez Border-2', 'Asymetryczny powrót lub dropy bez ścieżki backdoor', 'Włącz `advertise-pip` + łącze iBGP/eBGP między Borderami'],
          ['#22', 'Błąd filtrowania ESI Type-4 ES-Import RT', 'Spine RR lub route-map wycina `ES-Import RT` dla Type-4', 'PE nie widzą partnerów ES -> podwójny DF i uszkodzony Local Bias', 'Ustaw `retain route-target all` + `send-community extended` na RR'],
          ['#23', 'Awaria VXLAN Split-Horizon (Local Bias)', 'Brak Type-4 lub zmiana zewnętrznego SIP ukrywa partnera ES', 'Ruch BUM z hosta zapętla się z powrotem w ES -> burza broadcastowa', 'Zachowaj zewnętrzny VTEP SIP + sprawdzaj listę Type-4 w `show nve`'],
          ['#24', 'Częściowy brownout Spine ECMP (błędy CRC)', 'Uszkodzony moduł gubi 5% ramek przy działającym OSPF/BGP', 'Część przepływów VXLAN po hashu UDP cierpi na załamanie TCP', 'Sprawdź `counters errors` i DOM -> `shutdown` wadliwe łącze Spine'],
          ['#25', 'Wymiana vPC VTEP po procedurze RMA', 'Wgranie configu bez etapów otwiera porty hostów przed Peer-Link/EVPN', 'Natychmiastowy 50% blackhole ruchu lub zawieszenie vPC', 'Porty hostów `shut` -> Keepalive -> Underlay/Peer-Link -> EVPN -> `no shut`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery zgłaszają liczne retransmisje TCP na wybranych przepływach mimo statusu `up/up` wszystkich łączy Spine i braku resetów BGP (przypadek #24)',
          causes: [
            'Zabrudzone złącze lub uszkodzony transceiver QSFP28 na jednym łączu Spine powoduje ciche straty FCS/CRC bez zdjęcia linku.',
            'Entropia źródłowego portu UDP VXLAN przypina te same sesje TCP konsekwentnie do zdegradowanej ścieżki Spine.'
          ],
          resolution: [
            'Sprawdź `show interface counters errors` i `show interface transceiver details` na wszystkich uplinkach Leaf i Spine.',
            'Natychmiast wykonaj `shutdown` uszkodzonego łącza Spine, przerzucając 100% ECMP na zdrowe ścieżki, a następnie wymień optykę.'
          ]
        },
        {
          symptom: 'Przełącznik Nexus 9300 wymieniony w ramach RMA wywołuje krótką awarię fabricu zaraz po wpięciu światłowodów (przypadek #25)',
          causes: [
            'Konfiguracja startowa zawierała serwerowe porty `vpc` w stanie `no shutdown` przed zbieżnością Peer-Link i BGP EVPN.',
            'Wersja NX-OS lub `system nve infra-vlans` różniła się od działającego partnera vPC, wywołując niezgodność Type-1.'
          ],
          resolution: [
            'Wyłącz (`shutdown`) wszystkie porty dostępowe przed podłączeniem uplinków i Peer-Link na przełączniku RMA.',
            'Potwierdź zgodną wersję NX-OS, `show vpc consistency-parameters global`, `show bgp l2vpn evpn summary` i `show nve peers` przed `no shutdown` portów hostów.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja brownoutu Spine (#24) i ćwiczenie etapowego Post-RMA (#25)',
        objectives: [
          'Przećwiczyć wykrywanie szarej awarii łącza Spine przez liczniki błędów i telemetrię DOM',
          'Wykonać 5-etapową listę kontrolną bezprzerwowego uruchomienia po RMA'
        ],
        steps: [
          'Zasymuluj odrzucenia CRC/polisy na jednym łączu Spine i wskaż polecenia (`show interface counters errors`, `show interface transceiver details`) izolujące wadliwą nogę ECMP.',
          'Przygotuj 5-etapowy skrypt Post-RMA utrzymujący porty hostów w `shutdown` do czasu przejścia Keepalive, Peer-Link, Underlay oraz BGP EVPN/NVE.',
          'Zweryfikuj `delay restore 90` oraz `show vpc consistency-parameters global` = `success` przed otwarciem portów serwerowych.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego częściowy brownout Spine ECMP (przypadek #24) niszczy wybrane sesje serwerowe, nie wpływając na pozostałe?',
          a: 'B1-B2: VXLAN hashuje każdy przepływ na jedną konkretną ścieżkę Spine, więc cierpią tylko sesje trafiające na uszkodzone łącze, które wciąż wygląda na UP. Szczegóły Senior: NX-OS wylicza stały zewnętrzny port źródłowy UDP VXLAN z 5-tuple; dlatego zdegradowana optyka gubiąca 5% ramek CRC nie zrywa OSPF/BGP, lecz dusi ruch TCP z tego hasha aż do wyłączenia portu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się w przypadku #16, jeśli inżynier ustawi `delay restore 0` na Leafie vPC EVPN?',
          a: 'B1-B2: Porty serwerowe wstają po restarcie natychmiast — zanim BGP EVPN pobierze trasy, powodując utratę ruchu. Szczegóły Senior: Przy `delay restore 0` porty LACP odblokowują się zaraz po starcie Peer-Link — o 20–60 sekund przed załadowaniem Type-2/Type-5 w BGP EVPN i FIB NVE, przez co 50% ruchu wpada w pustą tablicę.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak wycięcie ES-Import Route Target na Spine Route Reflector (przypadek #22) wywołuje burzę broadcastową L2 (przypadek #23)?',
          a: 'B1-B2: Odfiltrowanie tego Route Targetu ukrywa trasy Type-4 między przełącznikami tego samego serwera, psując zarówno wybór DF, jak i Split-Horizon. Szczegóły Senior: Bez Type-4 oba PE mogą zostać DF dla tego samego VLAN-u i żaden nie wpisze IP sąsiada do tabeli Local Bias — w efekcie ramki BUM przechodzące przez rdzeń VXLAN wracają w ten sam segment.',
          difficulty: 'Senior'
        },
        {
          q: 'Opisz dokładną bezpieczną kolejność włączenia przełącznika vPC VTEP po wymianie RMA do produkcyjnego fabricu EVPN (przypadek #25).',
          a: 'B1-B2: Utrzymuj porty serwerowe wyłączone podczas podnoszenia zarządzania, uplinków Spine, Peer-Link i BGP EVPN, a otwórz je dopiero po pełnej weryfikacji. Szczegóły Senior: (1) Dopasuj wersję NX-OS i sprzęt przy portach hostów w `shutdown`; (2) Sprawdź `mgmt0` Peer-Keepalive; (3) Podłącz uplinki Spine i Peer-Link, sprawdzając IGP i `show vpc consistency-parameters global` = `success`; (4) Potwierdź BGP EVPN `Established` i `show nve peers` = `Up`; (5) Dopiero wtedy wykonaj `no shutdown` na portach dostępowych.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
