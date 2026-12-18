// Localized Batch 5B Enterprise Multicast, QoS, IPv6 Transition & Routing High Availability (1 subcategory, 17 topics)
// in Ukrainian (uk) and Polish (pl).
// Note: Does NOT call regCat for 'routing-sdwan' because 'routing-sdwan' is already registered.
// CLI commands, IOS-XE syntax, interface names, protocol names, and industry acronyms remain strictly in English.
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
  // SUBCATEGORY UNDER routing-sdwan (1)
  // =========================================================================
  regSub(
    'cisco',
    'mcast-qos-ipv6-routha',
    {
      name: 'Multicast, корпоративний QoS, перехід на IPv6 та висока доступність маршрутизації',
      summary:
        'Інженерія L2/L3 Multicast (IGMPv2/v3, PIM-SM, Anycast-RP/MSDP, SSM, BiDir-PIM), довіра й апаратні черги QoS (UADP 2P6Q3T проти Cat8K QFP HQoS), Dual-Stack IPv6/6PE/6VPE/NAT64, FHRP, BFD, NSF+SSO проти NSR та збіжність до 300 мс.'
    },
    {
      name: 'Multicast, korporacyjny QoS, migracja IPv6 i wysoka dostępność routingu',
      summary:
        'Inżynieria L2/L3 Multicast (IGMPv2/v3, PIM-SM, Anycast-RP/MSDP, SSM, BiDir-PIM), granice zaufania i kolejkowanie QoS (UADP 2P6Q3T vs Cat8K QFP HQoS), Dual-Stack IPv6/6PE/6VPE/NAT64, FHRP, BFD, NSF+SSO vs NSR oraz konwergencja poniżej 300 ms.'
    }
  );

  // -------------------------------------------------------------------------
  // 1. rt-mcast-igmp-snooping-querier
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mcast-igmp-snooping-querier',
    {
      title: 'L2 Multicast: IGMPv2 проти v3, IGMP Snooping, Proxy Reporting, детерміноване розміщення Querier і помилки заливання',
      designBrief:
        'Запобігайте тихому заливанню VLAN-мультикастом і передчасному завершенню груп на Catalyst 9200/9300/9500 через узгодження IGMPv2/v3 snooping, explicit host tracking, детермінованого L2 querier та уникнення аліасингу MAC 32:1.',
      overview:
        'Комутатори Ethernet рівня Layer 2 заливають широкомовний і мультикастний трафік на всі порти VLAN, якщо IGMP snooping не обмежує пересилання портами зацікавлених приймачів і аплінками маршрутизаторів мультикасту (`mrouter`). Хоча на Catalyst 9000 IOS-XE IGMP snooping увімкнений глобально за замовчуванням, ізольовані L2 VLAN без SVI з PIM не мають генератора періодичних General Query — унаслідок чого таблиці snooping пропускають звіти або протухають, доки в ядрі агрегації не буде розміщено детермінований IGMP Snooping Querier. Архітектори також повинні розрізняти придушення звітів IGMPv2 та явне відстеження IGMPv3 (`224.0.0.22`) і уникати пастки аліасингу IPv4-у-MAC 32:1 (`239.0.0.x` / `239.128.0.x` потрапляє в діапазон `0100.5e00.00xx`, що заливає всі порти).',
      keyConcepts: [
        {
          term: 'Механіка членства IGMPv2 (RFC 2236) проти IGMPv3 (RFC 3376)',
          detail:
            'IGMPv2 надсилає Membership Reports на саму адресу групи (`(*,G)` ASM), застосовує придушення звітів хостів (відповідає лише один хост на запит) і шле Leave на `224.0.0.2`, що запускає 2-секундну затримку Last-Member Query без Fast-Leave (`immediate-leave`). IGMPv3 надсилає Membership Reports на `224.0.0.22` без придушення звітів, кодуючи списки джерел `(S,G)` `INCLUDE`/`EXCLUDE`, потрібні для SSM і детермінованого відстеження хостів.'
        },
        {
          term: 'IGMP Snooping та динамічне виявлення портів `mrouter`',
          detail:
            'ASIC UADP на Catalyst 9000 перенаправляють (punt) службові пакети IGMP на CPU, щоб IOS-XE заповнював апаратні таблиці реплікації L2 multicast (списки портів `OIF`) для кожної пари `(VLAN, Group)` і динамічно вивчав порти `mrouter` із вхідних PIM Hello (`224.0.0.13`) чи IGMP General Query (`224.0.0.1`). Якщо комутатор розподілу не має порту `mrouter`, приймачі ніколи не дістануться джерел апстріму.'
        },
        {
          term: 'Proxy Reporting проти придушення звітів та Explicit Tracking',
          detail:
            'У режимі IGMPv2 snooping комутатор придушує дублікати звітів у бік апстрім-маршрутизатора (`Report Suppression`), пропускаючи лише один консолідований звіт на VLAN, що захищає площину керування від штормів. Увімкнення IGMPv3 або `ip igmp snooping vlan <id> explicit-tracking` вимикає придушення та відстежує кожен порт/хост у памʼяті, забезпечуючи субсекундне видалення порту після IGMPv3 Leave без очікування таймерів Group-Specific Query.'
        },
        {
          term: 'Детерміноване розміщення IGMP Querier (правило найменшого IP)',
          detail:
            'В ізольованому L2 VLAN (наприклад, камери, IPTV або сегменти OT PLC без активного PIM SVI) команда `ip igmp snooping querier` дає змогу комутатору Catalyst генерувати General Queries (з `0.0.0.0` або заданим `address <ip>`). Серед кількох querier перемагає найменша IP-адреса джерела; узгоджуйте querier зі STP Root Bridge / основним комутатором розподілу, щоб запити не гуляли зайвий раз через резервні міжкомутаторні лінки.'
        },
        {
          term: 'Аліасинг MAC 32:1 і баг заливання link-local (`239.0.0.x`)',
          detail:
            'IPv4 Multicast відображає лише молодші 23 біти 28-бітної адреси групи в MAC `0100.5e00.0000`–`0100.5e7f.ffff`, тобто 32 різні мультикаст-IP ділять один L2 MAC. Гірше того, групи, чиї 2-й і 3-й октети мають вигляд `0.0` чи `128.0` (наприклад, `239.0.0.10`, `239.128.1.5`), перетинаються з `0100.5e00.00xx` — точним діапазоном link-local керуючих протоколів `224.0.0.x`, що змушує ASIC Catalyst заливати такі кадри на кожен порт VLAN навіть за активного IGMP snooping.'
        }
      ],
      architectureDetails: [
        'Передумови: переконайтеся, що `ip igmp snooping` увімкнений глобально, перевірте, чи кінцеві пристрої використовують IGMPv2 або IGMPv3 (ніколи не підключайте IGMPv3 SSM-хости до застарілого комутатора з IGMPv2-only snooping), і гарантуйте наявність явного `ip igmp snooping querier address <ip>` у кожному L2 multicast VLAN без PIM, узгодженого зі STP root.',
        'Обмеження платформи: Catalyst 9200 (`UADP 2.0 Mini`) підтримує близько ~1,000–2,000 L2-груп IGMP snooping залежно від шаблону SDM, тоді як Catalyst 9300/9500 (`UADP 2.0/3.0`) масштабуються вище (`~8K–32K` записів). `immediate-leave` ДОЗВОЛЕНО вмикати лише на портах доступу з одним хостом; увімкнення на транках із кількома хостами чи ланцюжку IP-телефон+ПК обірве трафік іншим приймачам, щойно вийде один хост.',
        'Попередження про операційний ризик: вибір адрес `239.0.0.x`, `239.128.0.x`, `224.0.0.x` або `239.0.1.x` у корпоративному відео чи OT викликає неминуче апаратне заливання всіх портів доступу через MAC-аліасинг із `0100.5e00.00xx` / `0100.5e00.01xx`. Також `ip igmp snooping querier` з адресою `0.0.0.0` може ігноруватися суворими стеками IGMPv3 або непередбачувано програвати вибори іншому комутатору.',
        'Детермінований відкат: зафіксуйте базові `show ip igmp snooping` та `show ip igmp snooping mrouter` до змін. Якщо immediate-leave або розміщення querier порушує роботу приймачів, негайно зніміть `no ip igmp snooping vlan <id> immediate-leave` чи `no ip igmp snooping querier` і використовуйте `clear ip igmp snooping membership` лише у вікні обслуговування, якщо зависли старі записи.'
      ],
      cliTitles: [
        'Детермінований IGMPv3 Snooping, розміщення Querier та безпечна адресація груп',
        'Перевірка IGMP Snooping, Querier, mrouter та апаратної реплікації'
      ],
      expected:
        'Simulated evidence: `show ip igmp snooping querier vlan 140` підтверджує детерміновані вибори `10.140.0.2` у версії `v3`, `show ip igmp snooping mrouter` показує `Po1(dynamic)` у напрямку апстрім-маршрутизатора, а `show ip igmp snooping groups` доводить звуження `239.10.20.50` строго до `Gi1/0/12` і `Po1` без заливання сторонніх портів.',
      comparisonTable: {
        title: 'Порівняння IGMPv2 проти IGMPv3 та режимів Snooping',
        headers: ['Атрибут', 'IGMPv2 (RFC 2236)', 'IGMPv3 (RFC 3376)', 'Архітектурний вплив'],
        rows: [
          ['IP призначення звітів', 'IP групи (`239.x.x.x`)', '`224.0.0.22` (All IGMPv3 Routers)', 'Застарілі L2-комутатори без підтримки `224.0.0.22` гублять запити IGMPv3'],
          ['Фільтрація джерел `(S,G)`', 'Не підтримується (лише `(*,G)` ASM)', 'Підтримується (`INCLUDE` / `EXCLUDE`)', 'IGMPv3 потрібен для нативного SSM (`232.0.0.0/8`)'],
          ['Придушення звітів', 'Увімкнено (відповідає 1 хост на VLAN)', 'Вимкнено (звітують усі хости)', 'IGMPv3 вмикає `explicit-tracking` без втрати переліку хостів'],
          ['Затримка Leave (типово)', '~2–3 с Group-Specific Query', 'Субсекундна з `explicit-tracking`', 'Запобігає збоям `immediate-leave` на багатохостових портах'],
          ['Ризик MAC-аліасингу (`239.0.0.x`)', 'Заливає всі порти (`0100.5e00.00xx`)', 'Заливає всі порти (`0100.5e00.00xx`)', 'Ніколи не виділяйте групи `x.0.0.y` чи `x.128.0.y`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Мультикаст-потік IPTV/SCADA працює стабільно 3 хвилини після старту приймача, а потім повністю зупиняється в ізольованому L2 VLAN',
          causes: [
            'У VLAN відсутній SVI з PIM і не ввімкнено `ip igmp snooping querier` — періодичні General Queries не стимулюють звіти хостів до завершення 260-секундного таймера.',
            'Неавторизований нижній комутатор із меншим IP перехопив вибори querier через транк, і після зміни топології локальний комутатор втратив стан `mrouter`.'
          ],
          resolution: [
            'Перевірте `show ip igmp snooping querier` та `show ip igmp snooping mrouter`.',
            'Увімкніть `ip igmp snooping vlan <id> querier` і призначте детермінований низький `querier address` на основному комутаторі ядра/розподілу.'
          ]
        },
        {
          symptom:
            'Попри ввімкнений IGMP snooping відеопотік 40 Mbps (`239.0.0.45`) заливає кожен 100M порт доступу на Catalyst 9200/9300',
          causes: [
            'Група `239.0.0.45` відображає молодші 23 біти у MAC `0100.5e00.002d`, що накладається на зарезервований link-local діапазон `0100.5e00.00xx` (`224.0.0.x`), який комутатори безумовно заливають в апаратурі.'
          ],
          resolution: [
            'Перевірте відображення MAC (`show mac address-table multicast vlan <id>`), де `0100.5e00.002d` позначений для заливання.',
            'Перенумеруйте групу поза `x.0.0.y`, `x.128.0.y`, `x.0.1.y` і `x.128.1.y` у чистий корпоративний блок `239.10.x.y`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому призначення мультикаст-групи `239.0.0.50` або `239.128.0.50` повністю нейтралізує IGMP snooping на комутаторі Catalyst 9300 навіть за повністю справної конфігурації snooping?',
          a: 'Перетворення IPv4 multicast у MAC Ethernet відкидає біти 4–8 32-бітної адреси, копіюючи лише молодші 23 біти після `0100.5e`. І `239.0.0.50`, і `239.128.0.50` дають MAC `0100.5e00.0032` — колізію із зарезервованим діапазоном link-local керування `0100.5e00.00xx` (`224.0.0.x`). Оскільки комутатори зобовʼязані заливати кадри `OSPF`, `PIM` і `VRRP`, ASIC обходить фільтрацію IGMP snooping і заливає `239.0.0.50` на всі порти VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Що ламається операційно, якщо ввімкнути `ip igmp snooping vlan 10 immediate-leave` на порту комутатора, підключеному до гіпервізора або ланцюжка IP-телефон + ПК?',
          a: '`immediate-leave` наказує комутатору видалити порт із `(VLAN, Group)` миттєво після отримання одного IGMPv2 Leave без запиту Group-Specific Query. Якщо дві ВМ на гіпервізорі або телефон і ПК слухають одну групу, вихід одного миттєво обриває трафік іншому до наступного General Query (до 60–125 секунд). Натомість використовуйте IGMPv3 з `explicit-tracking`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як придушення звітів IGMPv2 взаємодіє з функцією explicit host tracking у IGMPv3 на комутаторі доступу?',
          a: 'IGMPv2 застосовує придушення звітів (`Proxy Reporting`), щоб на кожен цикл запитів до апстрім-маршрутизатора доходив лише один звіт, приховуючи реальну кількість хостів. IGMPv3 архітектурно скасовує придушення на рівні хостів і шле звіти на `224.0.0.22`, даючи змогу `explicit-tracking` на Catalyst 9000 обліковувати стан кожного `(Host IP, Port, Source, Group)` для миттєвого IGMPv3 pruning.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо два комутатори розподілу працюють з `ip igmp snooping querier` у VLAN 140, де також присутній апстрім-маршрутизатор PIM, який пристрій стане активним Querier?',
          a: 'За правилами RFC 2236/3376 вибори виграє пристрій, що генерує IGMP General Queries із найменшою ненульовою IPv4-адресою. Зауважте, що SVI з увімкненим PIM (`ip pim sparse-mode`) стає активним IGMP Querier автоматично; якщо L2 snooping querier має менший IP за PIM SVI, L2-комутатор виграє роль Querier, тоді як PIM-маршрутизатор лишиться `mrouter` — тому тримайте IP PIM SVI нижчими за резервні L2 snooping querier IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Детермінований IGMPv3 Snooping Querier та аудит MAC-аліасингу',
        objectives: [
          'Налаштувати детермінований IGMPv3 snooping з `explicit-tracking` і перевірити вивчення порту `mrouter`.',
          'Перевірити колізію IPv4-у-MAC 32:1 для `239.0.0.10` проти `239.10.10.10`.'
        ],
        steps: [
          'Увімкніть `ip igmp snooping vlan 140 querier address 10.140.0.2` і `explicit-tracking` на Switch 1, задавши `address 10.140.0.3` на Switch 2.',
          'Виконайте `show ip igmp snooping querier vlan 140` на обох комутаторах, переконавшись у перемозі `10.140.0.2`.',
          'Порівняйте `show ip igmp snooping groups` і `show mac address-table multicast` під час приєднання до `239.0.0.10` та `239.10.10.10`.'
        ]
      }
    },
    {
      title: 'L2 Multicast: IGMPv2 vs v3, IGMP Snooping, Proxy Reporting, deterministyczny Querier i błędy zalewania',
      designBrief:
        'Zapobiegaj cichemu zalewaniu VLAN-ów ruchem multicast oraz przedwczesnym wygasaniom grup na Catalyst 9200/9300/9500 poprzez zgranie IGMPv2/v3 snooping, explicit host tracking, deterministycznej elekcji Queriera L2 i unikanie aliasingu MAC 32:1.',
      overview:
        'Przełączniki Ethernet warstwy 2 zalewają ramki broadcast i multicast na wszystkie porty VLAN-u, o ile IGMP snooping nie ograniczy przekazywania do portów zainteresowanych odbiorców oraz portów `mrouter` w górę sieci. Choć na Catalyst 9000 IOS-XE IGMP snooping jest domyślnie włączony globalnie, czyste VLAN-y L2 bez interfejsu SVI z PIM nie mają generatora cyklicznych zapytań General Query — przez co tablice snooping gubią raporty lub wygasają, dopóki w rdzeniu dystrybucyjnym nie wdrożysz deterministycznego IGMP Snooping Queriera. Architekci muszą także rozróżniać tłumienie raportów IGMPv2 od śledzenia IGMPv3 (`224.0.0.22`) oraz omijać pułapkę aliasingu IPv4-na-MAC 32:1 (`239.0.0.x` / `239.128.0.x` wpada w zakres `0100.5e00.00xx` zalewający wszystkie porty).',
      keyConcepts: [
        {
          term: 'Mechanika członkostwa IGMPv2 (RFC 2236) vs IGMPv3 (RFC 3376)',
          detail:
            'IGMPv2 wysyła Membership Reports na adres samej grupy (`(*,G)` ASM), stosuje tłumienie raportów hostów (odpowiada tylko jeden host na zapytanie) i wysyła Leave na `224.0.0.2`, co wywołuje 2-sekundowe opóźnienie Last-Member Query bez Fast-Leave (`immediate-leave`). IGMPv3 kieruje Membership Reports na `224.0.0.22` bez tłumienia raportów, przenosząc listy źródeł `(S,G)` `INCLUDE`/`EXCLUDE` niezbędne dla SSM i deterministycznego śledzenia hostów.'
        },
        {
          term: 'IGMP Snooping i dynamiczne wykrywanie portów `mrouter`',
          detail:
            'Układy ASIC UADP w Catalyst 9000 kierują (punt) pakiety sterujące IGMP do CPU, aby IOS-XE budował sprzętowe tablice replikacji L2 multicast (listy portów `OIF`) dla każdej pary `(VLAN, Group)` oraz uczył się dynamicznie portów `mrouter` z nadchodzących komunikatów PIM Hello (`224.0.0.13`) lub IGMP General Query (`224.0.0.1`). Brak portu `mrouter` odcina odbiorców od źródeł w górze sieci.'
        },
        {
          term: 'Proxy Reporting vs tłumienie raportów oraz Explicit Tracking',
          detail:
            'W IGMPv2 snooping przełącznik tłumi zduplikowane raporty w stronę routera (`Report Suppression`), przekazując tylko jeden zbiorczy raport na VLAN i chroniąc płaszczyznę sterowania. Włączenie IGMPv3 lub `ip igmp snooping vlan <id> explicit-tracking` wyłącza tłumienie i śledzi każdy port/host w pamięci, umożliwiając subsekundowe odcinanie portu przy IGMPv3 Leave bez czekania na timery Group-Specific Query.'
        },
        {
          term: 'Deterministyczne umieszczanie IGMP Querier (reguła najniższego IP)',
          detail:
            'W izolowanym VLAN-ie L2 (np. kamery, IPTV lub segmenty OT PLC bez aktywnego SVI z PIM) komenda `ip igmp snooping querier` pozwala przełącznikowi Catalyst wysyłać General Queries (z `0.0.0.0` lub jawnego `address <ip>`). Spośród wielu querierów wygrywa najniższy adres IP źródła; umieszczaj querier na głównym przełączniku dystrybucyjnym / STP Root, by zapytania nie krążyły zbędnie po łączach zapasowych.'
        },
        {
          term: 'Aliasing MAC 32:1 i błąd zalewania link-local (`239.0.0.x`)',
          detail:
            'IPv4 Multicast mapuje tylko młodsze 23 bity z 28-bitowego adresu grupy na MAC `0100.5e00.0000`–`0100.5e7f.ffff`, więc 32 różne adresy IP dzielą ten sam adres MAC L2. Co gorsza, grupy z drugim i trzecim oktetem `0.0` lub `128.0` (np. `239.0.0.10`, `239.128.1.5`) nakładają się na `0100.5e00.00xx` — dokładny zakres protokołów link-local `224.0.0.x`, wymuszając sprzętowe zalewanie wszystkich portów w VLAN-ie mimo działającego IGMP snooping.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: upewnij się, że `ip igmp snooping` jest włączony globalnie, zweryfikuj obsługę IGMPv2 lub IGMPv3 przez punkty końcowe (nie łącz hostów IGMPv3 SSM ze starszym przełącznikiem wykonującym wyłącznie IGMPv2 snooping) i zapewnij jawny `ip igmp snooping querier address <ip>` w każdym VLAN-ie L2 multicast bez PIM, spójny ze STP Root.',
        'Ograniczenia platformy: Catalyst 9200 (`UADP 2.0 Mini`) skaluje się do ~1,000–2,000 grup L2 IGMP snooping zależnie od szablonu SDM, podczas gdy Catalyst 9300/9500 (`UADP 2.0/3.0`) obsługuje większą skalę (`~8K–32K` wpisów). `immediate-leave` WOLNO włączać wyłącznie na portach dostępowych z pojedynczym hostem; na trunkach z wieloma hostami lub gniazdach telefon+PC zerwie ruch pozostałym odbiorcom natychmiast po opuszczeniu grupy przez jednego hosta.',
        'Ostrzeżenie o ryzyku operacyjnym: przydzielanie adresów `239.0.0.x`, `239.128.0.x`, `224.0.0.x` lub `239.0.1.x` w sieciach wideo i OT wywołuje nieuniknione sprzętowe zalewanie wszystkich portów dostępowych wskutek aliasingu MAC z `0100.5e00.00xx` / `0100.5e00.01xx`. Również `ip igmp snooping querier` z IP `0.0.0.0` bywa ignorowany przez restrykcyjne stosy IGMPv3 lub nieprzewidywalnie przegrywa elekcję.',
        'Deterministyczny rollback: zapisz przed zmianą `show ip igmp snooping` i `show ip igmp snooping mrouter`. Jeśli `immediate-leave` lub querier zakłóca odbiór, natychmiast cofnij komendą `no ip igmp snooping vlan <id> immediate-leave` lub `no ip igmp snooping querier`, a `clear ip igmp snooping membership` stosuj wyłącznie w oknie serwisowym.'
      ],
      cliTitles: [
        'Deterministyczny IGMPv3 Snooping, rozmieszczenie Querier oraz bezpieczna adresacja grup',
        'Weryfikacja IGMP Snooping, Querier, portów mrouter i replikacji sprzętowej'
      ],
      expected:
        'Simulated evidence: `show ip igmp snooping querier vlan 140` potwierdza deterministyczną elekcję `10.140.0.2` w wersji `v3`, `show ip igmp snooping mrouter` pokazuje `Po1(dynamic)` w stronę routera nadrzędnego, a `show ip igmp snooping groups` dowodzi zawężenia `239.10.20.50` wyłącznie do `Gi1/0/12` i `Po1` bez zalewania innych portów.',
      comparisonTable: {
        title: 'Porównanie IGMPv2 vs IGMPv3 oraz trybów Snooping',
        headers: ['Cecha', 'IGMPv2 (RFC 2236)', 'IGMPv3 (RFC 3376)', 'Skutek architektoniczny'],
        rows: [
          ['Docelowy IP raportów', 'IP grupy (`239.x.x.x`)', '`224.0.0.22` (All IGMPv3 Routers)', 'Starsze przełączniki L2 ignorujące `224.0.0.22` gubią zgłoszenia IGMPv3'],
          ['Filtrowanie źródeł `(S,G)`', 'Brak (wyłącznie `(*,G)` ASM)', 'Obsługiwane (`INCLUDE` / `EXCLUDE`)', 'IGMPv3 wymagany dla natywnego SSM (`232.0.0.0/8`)'],
          ['Tłumienie raportów', 'Włączone (odpowiada 1 host na VLAN)', 'Wyłączone (raportują wszystkie hosty)', 'IGMPv3 umożliwia `explicit-tracking` bez utraty listy odbiorców'],
          ['Opóźnienie Leave (domyślne)', '~2–3 s Group-Specific Query', 'Subsekundowe z `explicit-tracking`', 'Unika przerw `immediate-leave` na portach współdzielonych'],
          ['Ryzyko aliasingu MAC (`239.0.0.x`)', 'Zalewa wszystkie porty (`0100.5e00.00xx`)', 'Zalewa wszystkie porty (`0100.5e00.00xx`)', 'Nigdy nie przydzielaj grup `x.0.0.y` ani `x.128.0.y`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Strumień multicast IPTV/SCADA działa poprawnie przez 3 minuty po uruchomieniu odbiornika, a potem całkowicie zamiera w izolowanym VLAN-ie L2',
          causes: [
            'W VLAN-ie brakuje SVI z PIM i nie skonfigurowano `ip igmp snooping querier` — brak cyklicznych General Queries powoduje wygaśnięcie członkostwa po 260 sekundach.',
            'Nieautoryzowany przełącznik w dole sieci z niższym adresem IP przejął elekcję queriera przez trunk, przez co lokalny przełącznik utracił stan `mrouter` po zmianie topologii.'
          ],
          resolution: [
            'Sprawdź `show ip igmp snooping querier` oraz `show ip igmp snooping mrouter`.',
            'Włącz `ip igmp snooping vlan <id> querier` i ustaw deterministycznie niski `querier address` na głównym przełączniku rdzeniowym/dystrybucyjnym.'
          ]
        },
        {
          symptom:
            'Mimo włączonego IGMP snooping strumień wideo 40 Mbps (`239.0.0.45`) zalewa każdy port dostępowy 100M na Catalyst 9200/9300',
          causes: [
            'Grupa `239.0.0.45` mapuje młodsze 23 bity na MAC `0100.5e00.002d`, co koliduje z zastrzeżonym zakresem link-local `0100.5e00.00xx` (`224.0.0.x`), który układy ASIC zalewają bezwarunkowo.'
          ],
          resolution: [
            'Sprawdź mapowanie MAC (`show mac address-table multicast vlan <id>`), widząc `0100.5e00.002d` oznaczone jako flood.',
            'Przenumeruj grupy aplikacji poza zakresy `x.0.0.y`, `x.128.0.y`, `x.0.1.y` i `x.128.1.y` do czystej puli `239.10.x.y`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przydzielenie grupy multicast `239.0.0.50` lub `239.128.0.50` całkowicie obchodzi IGMP snooping na przełączniku Catalyst 9300 mimo włączonej i zdrowej konfiguracji snooping?',
          a: 'Mapowanie IPv4 multicast na Ethernet MAC odrzuca bity 4–8 adresu IP, kopiując jedynie młodsze 23 bity po prefiksie `0100.5e`. Zarówno `239.0.0.50`, jak i `239.128.0.50` mapują się na `0100.5e00.0032` — wchodząc w kolizję z zastrzeżonym zakresem sterowania link-local `0100.5e00.00xx` (`224.0.0.x`). Ponieważ przełączniki muszą zalewać ramki sterujące (`OSPF`, `PIM`, `VRRP`), układ ASIC pomija filtrowanie IGMP snooping i zalewa `239.0.0.50` na wszystkie porty VLAN-u.',
          difficulty: 'Principal'
        },
        {
          q: 'Co psuje się operacyjnie po włączeniu `ip igmp snooping vlan 10 immediate-leave` na porcie podłączonym do hypervisora lub zestawu telefon IP + PC?',
          a: '`immediate-leave` nakazuje przełącznikowi natychmiast usunąć port z wpisu `(VLAN, Group)` po odebraniu pojedynczego IGMPv2 Leave bez wysyłania zapytania Group-Specific Query. Jeśli dwie maszyny wirtualne lub telefon i PC słuchają tej samej grupy, wyjście jednego klienta natychmiast odcina drugiego aż do kolejnego General Query (nawet 60–125 sekund). Zamiast tego użyj IGMPv3 z `explicit-tracking`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak tłumienie raportów IGMPv2 współdziała z funkcją explicit host tracking w IGMPv3 na przełączniku dostępowym?',
          a: 'IGMPv2 używa tłumienia raportów (`Proxy Reporting`), dzięki czemu w jednym cyklu zapytań do routera nadrzędnego trafia tylko jeden raport, co ukrywa rzeczywistą liczbę odbiorców. IGMPv3 wyłącza tłumienie na poziomie hostów z założenia standardu i kieruje raporty na `224.0.0.22`, pozwalając funkcji `explicit-tracking` na Catalyst 9000 zapisywać stan każdego `(Host IP, Port, Source, Group)` dla natychmiastowego odcinania IGMPv3.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli dwa przełączniki dystrybucyjne mają włączone `ip igmp snooping querier` w VLAN-ie 140, a w tym samym VLAN-ie działa także router PIM, który sprzęt faktycznie wygra rolę aktywnego Queriera?',
          a: 'Zgodnie z regułami elekcji RFC 2236/3376 wygrywa urządzenie wysyłające IGMP General Queries z najniższym niezerowym adresem IPv4. Co istotne, SVI z uruchomionym PIM (`ip pim sparse-mode`) automatycznie staje się aktywnym IGMP Querierem; jeśli L2 snooping querier ma niższy adres IP niż SVI PIM, przełącznik L2 przejmuje funkcję Queriera, a router PIM pozostaje `mrouter` — dlatego adresy SVI PIM powinny być zawsze niższe niż zapasowe adresy L2 querierów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Deterministyczny IGMPv3 Snooping Querier i audyt aliasingu MAC',
        objectives: [
          'Skonfigurować deterministyczny IGMPv3 snooping z `explicit-tracking` oraz zweryfikować naukę portu `mrouter`.',
          'Zweryfikować kolizję IPv4-na-MAC 32:1 dla `239.0.0.10` w porównaniu z `239.10.10.10`.'
        ],
        steps: [
          'Włącz `ip igmp snooping vlan 140 querier address 10.140.0.2` oraz `explicit-tracking` na Switch 1, a na Switch 2 ustaw `address 10.140.0.3`.',
          'Wykonaj `show ip igmp snooping querier vlan 140` na obu przełącznikach, potwierdzając wygraną `10.140.0.2`.',
          'Porównaj `show ip igmp snooping groups` i `show mac address-table multicast` po dołączeniu do `239.0.0.10` vs `239.10.10.10`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. rt-mcast-pim-sm-rp-rpf
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mcast-pim-sm-rp-rpf',
    {
      title: 'PIM Sparse Mode (перехід з `(*,G)` на `(S,G)` SPT), перевірки RPF, вибори DR і правила PIM Assert',
      designBrief:
        'Опануйте скінченний автомат PIM-SM в IOS-XE: інкапсуляцію PIM Register на FHR, перехід від спільного дерева RP до дерева джерела LHR (`spt-threshold`), перевірку RPF та ECMP, пріоритет DR і запобігання PIM Assert у спільних VLAN.',
      overview:
        'Protocol Independent Multicast Sparse Mode (PIM-SM, RFC 7761) будує дерева розподілу мультикасту суворо за вимогою без заливання всього кампусу. Розуміння того, як трафік стартує на дереві Rendezvous Point (`(*,G)` RPT) через інкапсуляцію PIM Register першим маршрутизатором (FHR), а потім перемикається на найкоротше дерево джерела (`(S,G)` SPT), критично важливе для усунення чорних дір і дублікатів потоків. На кожному кроці маршрутизатор звіряє вхідний інтерфейс із таблицею маршрутизації unicast RIB/MRIB через Reverse Path Forwarding (RPF), а багатодоступні сегменти обирають Designated Router (DR) і усувають паралельну передачу правилами PIM Assert.',
      keyConcepts: [
        {
          term: 'FHR PIM Register та перехід з `(*,G)` на `(S,G)` SPT',
          detail:
            'Коли джерело `S` надсилає пакети в групу `G`, FHR DR інкапсулює перші пакети в юнікастні повідомлення PIM Register (`IP proto 103`) до RP. RP розінкапсульовує їх і пересилає деревом `(*,G)` RPT, одночасно надсилаючи `(S,G)` Join до `S` і `Register-Stop` на FHR. Коли потік доходить до LHR, IOS-XE негайно запускає перехід на SPT (`ip pim spt-threshold 0` типово) після 1-го пакета — шле `(S,G)` Join напряму до `S` і `(S,G,rpt)` Prune у бік RP.'
        },
        {
          term: 'Reverse Path Forwarding (RPF) та розвʼязання ECMP',
          detail:
            'Перед пересиланням будь-якого мультикаст-пакета PIM-маршрутизатор шукає IP джерела (для `(S,G)`) або IP RP (для `(*,G)`) в таблиці unicast RIB/MRIB. Якщо пакет прийшов НЕ на очікуваний інтерфейс RPF (`IIF`), апаратура миттєво його відкидає для захисту від L3-петель. За наявності рівновагових шляхів ECMP IOS-XE типово обирає сусіда з найбільшим IP, якщо не ввімкнено `ip multicast multipath`.'
        },
        {
          term: 'Вибори PIM Designated Router (DR) (`найбільший IP` / пріоритет)',
          detail:
            'У спільних Ethernet-сегментах PIM-маршрутизатори обирають єдиний DR за `ip pim dr-priority <0-4294967295>` (типово `1`), розвʼязуючи нічию за найбільшим IP інтерфейсу — прямо протилежно до IGMP Querier (найменший IP). Лише FHR DR шле PIM Register для локальних джерел, і лише LHR DR шле `(*,G)`/`(S,G)` Join нагору для локальних IGMP-приймачів.'
        },
        {
          term: 'Правила переможця PIM Assert (`AD`, `Metric`, `найбільший IP`)',
          detail:
            'Якщо два апстрім-маршрутизатори PIM підключені до спільного VLAN приймачів і обидва пересилають `(S,G)` (наприклад, один по `(*,G)`, інший по `(S,G)`), приймачі отримують дублікати до завершення PIM Assert. Маршрутизатори порівнюють `(Administrative Distance до S, метрику IGP до S, найбільший IP інтерфейсу)` — перемагає найменший AD, далі найменша метрика, далі найбільший IP, згортаючи OIF переможеного.'
        },
        {
          term: 'Поріг переходу на SPT (`0` проти `infinity`) та перевизначення `ip mroute`',
          detail:
            '`ip pim spt-threshold infinity` утримує всі потоки постійно на `(*,G)` RPT через RP, економлячи записи TCAM `(S,G)` на периферійних комутаторах ціною перевантаження RP високошвидкісними потоками. Коли юнікастна маршрутизація навмисно відрізняється від шляху мультикасту (обхід фаєрвола), статичний `ip mroute <src> <mask> <rpf-nh>` перевизначає лише RPF без зміни юнікаст-таблиці.'
        }
      ],
      architectureDetails: [
        'Передумови: увімкніть `ip multicast-routing` глобально та `ip pim sparse-mode` на кожному L3-інтерфейсі/SVI як на шляху до RP, так і на шляху до джерела `S`. Переконайтеся, що Loopback-інтерфейси RP або звʼязки IGP також мають PIM.',
        'Обмеження платформи: Catalyst 9300 (`UADP 2.0`) масштабується до `4K–8K` маршрутів mroute залежно від `sdm prefer`, тоді як Catalyst 9500/9600 (`UADP 3.0`/`Q200`) тримає до `32K` mroute. Памʼятайте, що `ip multicast multipath` балансує потоки за хешем `(S,G)` чи `(S,G,next-hop)` — кожен окремий потік `(S,G)` жорстко привʼязаний до одного детермінованого `IIF`.',
        'Попередження про операційний ризик: пропуск `ip pim sparse-mode` навіть на одному транзитному P2P-лінку в ядрі призводить до тихої відмови RPF (`0.0.0.0` RPF nbr), хоча юнікаст OSPF/BGP працює на 100%. А невідповідність HSRP Active на Switch A й випадково більшого PIM DR IP на Switch B спрямовує мультикаст через Switch B при зворотному юнікасті через Switch A — спричиняючи PIM Assert і джиттер.',
        'Детермінований відкат: збережіть `show ip pim neighbor`, `show ip rpf <source>` і `show ip mroute` перед зміною `spt-threshold`, `dr-priority` чи `ip mroute`. Відкатіть налаштування через `no ip pim spt-threshold infinity` або `no ip mroute ...` і за потреби очистіть старий запис точково `clear ip mroute <group>` (ніколи не запускайте `clear ip mroute *` на живому проді!).'
      ],
      cliTitles: [
        'Розгортання PIM-SM у ядрі та доступі з вирівнюванням DR і RPF ECMP',
        'Перевірка сусідів PIM, виборів DR, RPF і стану mroute'
      ],
      expected:
        'Simulated evidence: `show ip pim neighbor` підтверджує сусідство `v2` (`S P G`), `show ip rpf 172.16.50.10` підтверджує `TenGigabitEthernet1/0/1` через `ospf 10`, а `show ip mroute 239.10.20.50` показує обидва стани — `(*,G)` (`flags: SJC`) і перемкнутий `(S,G)` (`flags: JT`, прапор `T` означає активний SPT), що пересилаються у `Vlan120`.',
      comparisonTable: {
        title: 'Прапори стану PIM-SM, вибори та правила розвʼязання нічиєї',
        headers: ['Механізм', 'Критерії порівняння', 'Розвʼязання нічиєї', 'Ключовий операційний наслідок'],
        rows: [
          ['Вибори PIM DR', 'Заданий `ip pim dr-priority` (типово `1`)', 'Найбільший IP інтерфейсу', 'Лише DR шле Register (FHR) і Join (LHR)'],
          ['Вибори IGMP Querier', 'Найменший ненульовий IPv4 інтерфейсу', 'Н/З (унікальний IP)', 'Незалежний від DR; розбіжність дає неоптимальний шлях'],
          ['Переможець PIM Assert', '1. Найменший AD до Source, 2. Найменша метрика IGP', 'Найбільший IP інтерфейсу', 'Запобігає дублюванню `(S,G)` у спільному L2-сегменті'],
          ['Вибір RPF на ECMP', 'Найменший AD / найдовший префікс у RIB', 'Найбільший Next-Hop IP (типово)', '`ip multicast multipath` розподіляє `(S,G)` по ECMP'],
          ['Дерево `(*,G)` vs `(S,G)`', 'RPT будується до RP; SPT — до Source `S`', '`spt-threshold` (типово `0`)', 'Прапор `T` підтверджує успішний перехід на SPT']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show ip mroute` показує `(*, 239.10.20.50)` із `RPF nbr 0.0.0.0` або `Incoming interface: Null`, і приймачі не отримують пакетів',
          causes: [
            'Адреса RP (`10.255.255.100`) недосяжна в таблиці юнікаст-маршрутизації, або на транзитному інтерфейсі до RP не ввімкнено `ip pim sparse-mode`.',
            'Якщо на LHR `RPF nbr` коректний, але `(S,G)` не зʼявляється, інтерфейсу FHR до джерела `S` бракує `ip pim sparse-mode` або DR-ом обрано маршрутизатор без шляху до RP.'
          ],
          resolution: [
            'Виконайте `show ip rpf <RP_IP>` і `show ip rpf <Source_IP>` на кожному переході LHR -> RP -> FHR.',
            'Переконайтеся, що `ip pim sparse-mode` активний на всіх L3-лінках і Loopback, і перевірте сусідство PIM на кожному хопі.'
          ]
        },
        {
          symptom:
            'Приймачі у `Vlan120` фіксують подвоєну частоту мультикаст-кадрів (`200%` PPS) протягом 3–5 секунд після переходу на SPT',
          causes: [
            'Обидва PIM-маршрутизатори у `Vlan120` тримають `Vlan120` у своїх OIF (`(*,G)` через RP на Switch B і `(S,G)` через SPT на Switch A), доки не відпрацює PIM Assert.',
            'На одному з маршрутизаторів не узгоджений PIM DR або завис стан HSRP/IGMP.'
          ],
          resolution: [
            'Перегляньте `show ip pim interface Vlan120 detail` і шукайте записи syslog `%PIM-5-ASSERT`.',
            'Узгодьте `ip pim dr-priority 200` на тому ж комутаторі розподілу, де знаходяться HSRP Active і STP Root.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show ip mroute` може показувати здоровий запис `(S,G)` на RP, тоді як Last-Hop Router застрягає лише з `(*,G)` і перестає отримувати трафік одразу після переходу на SPT?',
          a: 'Під час переходу на SPT (`spt-threshold 0`) LHR надсилає `(S,G)` Join напряму до джерела `S` за юнікастним маршрутом до `S` — який топологічно часто відрізняється від шляху через RP — та одночасно шле `(S,G,rpt)` Prune до RP. Якщо транзитний маршрутизатор на прямому шляху до `S` не має `ip pim sparse-mode`, блокує PIM Join або не проходить перевірку RPF до `S`, запит SPT застрягає, а RP припиняє пересилання по RPT.',
          difficulty: 'Principal'
        },
        {
          q: 'У спільній підмережі з двома шлюзами Catalyst 9500 (`R1 = 10.120.0.2`, `R2 = 10.120.0.3`), чому PIM Assert може обрати переможцем `R2`, попри те що `R1` є HSRP Active і PIM DR із пріоритетом 200?',
          a: 'PIM Assert повністю ігнорує `dr-priority` та пріоритет HSRP! Автомат Assert оцінює виключно `(1) найменшу Administrative Distance до Source S, (2) найменшу метрику IGP до S, (3) найбільшу IP-адресу інтерфейсу`. Якщо `R1` і `R2` мають однаковий AD OSPF (`110`) й однакову метрику до `S`, `R2` (`10.120.0.3`) виграє Assert у `R1` (`10.120.0.2`) суто за вищою IP-адресою.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка операційна різниця між глобальним налаштуванням `ip pim spt-threshold infinity` та збереженням типового значення `0`?',
          a: 'Типове значення `0` переводить кожного приймача на виділене дерево джерела `(S,G)` негайно після першого пакета, зменшуючи затримку та розвантажуючи RP — ціною споживання `(S,G)` у TCAM ядра. `spt-threshold infinity` назавжди залишає потоки на спільному дереві `(*,G)` через RP, заощаджуючи `(S,G)` TCAM слабких комутаторів, але перетворюючи RP на вузьке місце пропускної здатності.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли інженер має застосувати статичний маршрут `ip mroute` замість зміни метрик OSPF для виправлення збою RPF?',
          a: 'Коли юнікаст-трафік повинен навмисно йти асиметричним маршрутом — наприклад, юнікаст проходить через stateful firewall або виділений WAN-канал, тоді як високобітрейтний мультикаст іде в обхід фаєрвола або прямим темним волокном. `ip mroute` змінює виключно таблицю MRIB для перевірок RPF у PIM, не зачіпаючи юнікастну маршрутизацію RIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження FHR Register, переходу на SPT та детермінованого переможця PIM Assert',
        objectives: [
          'Перевірити перехід `(*,G)` -> `(S,G)` SPT (прапор `T`) між FHR, RP і LHR.',
          'Спровокувати умову подвійного рівновагового апстріму на LAN та підтвердити вибір переможця PIM Assert.'
        ],
        steps: [
          'Налаштуйте `ip multicast-routing` і `ip pim sparse-mode` у кільці з 4 маршрутизаторів зі статичним RP.',
          'Ініціюйте IGMP join на LHR і подайте UDP-мультикаст із джерела за FHR; порівняйте `show ip mroute` до та після 1-го пакета (поява прапора `T`).',
          'Внесіть невідповідність `ip mroute` на одному вузлі, зафіксуйте збій RPF у `show ip mroute count` і `show ip rpf`, а потім відновіть роботу.'
        ]
      }
    },
    {
      title: 'PIM Sparse Mode (przełączenie z `(*,G)` na `(S,G)` SPT), kontrola RPF, elekcja DR i reguły PIM Assert',
      designBrief:
        'Opanuj maszynę stanów PIM-SM w IOS-XE — enkapsulację PIM Register na FHR, przełączenie ze współdzielonego drzewa RP na drzewo źródła LHR (`spt-threshold`), weryfikację RPF z ECMP, priorytet DR i unikanie PIM Assert we współdzielonych VLAN-ach.',
      overview:
        'Protocol Independent Multicast Sparse Mode (PIM-SM, RFC 7761) buduje drzewa dystrybucji multicast wyłącznie na żądanie bez zalewania całego kampusu. Zrozumienie, jak ruch startuje na drzewie Rendezvous Point (`(*,G)` RPT) przez enkapsulację PIM Register z pierwszego routera (FHR), a następnie przełącza się na najkrótsze drzewo źródła (`(S,G)` SPT), jest kluczowe dla eliminacji czarnych dziur i duplikatów. Każdy przeskok weryfikuje interfejs wejściowy względem tabeli unicast RIB/MRIB poprzez Reverse Path Forwarding (RPF), a segmenty wielodostępne wybierają Designated Routera (DR) i rozstrzygają nadmiarowych nadawców regułami PIM Assert.',
      keyConcepts: [
        {
          term: 'FHR PIM Register oraz przełączenie z `(*,G)` na `(S,G)` SPT',
          detail:
            'Gdy źródło `S` wysyła ruch do grupy `G`, FHR DR enkapsuluje pierwsze pakiety w komunikaty unicast PIM Register (`IP proto 103`) do RP. RP dekapsuluje je i rozsyła w dół drzewem `(*,G)` RPT, wysyłając `(S,G)` Join w stronę `S` oraz `Register-Stop` do FHR. Po dotarciu pakietów do LHR IOS-XE wyzwala natychmiastowe przełączenie SPT (`ip pim spt-threshold 0` domyślnie) po 1. pakiecie, wysyłając `(S,G)` Join wprost do `S` i `(S,G,rpt)` Prune w stronę RP.'
        },
        {
          term: 'Reverse Path Forwarding (RPF) i rozstrzyganie remisów ECMP',
          detail:
            'Przed przekazaniem pakietu multicast router PIM wyszukuje adres źródła (dla `(S,G)`) lub RP (dla `(*,G)`) w tablicy unicast RIB/MRIB. Jeśli pakiet NIE dotarł właściwym interfejsem RPF (`IIF`), sprzęt natychmiast go odrzuca, aby zapobiec pętlom L3. Przy równych ścieżkach ECMP IOS-XE wybiera sąsiada o najwyższym IP, chyba że włączono `ip multicast multipath`.'
        },
        {
          term: 'Elekcja PIM Designated Router (DR) (`najwyższe IP` / priorytet)',
          detail:
            'W segmentach współdzielonych routery PIM wybierają jeden DR na podstawie `ip pim dr-priority <0-4294967295>` (domyślnie `1`), rozstrzygając remisy przez najwyższy adres IP interfejsu — dokładnie odwrotnie niż w IGMP Querier (najniższe IP). Tylko FHR DR wysyła PIM Register dla lokalnych źródeł i tylko LHR DR wysyła `(*,G)`/`(S,G)` Join w górę drzewa dla lokalnych odbiorców.'
        },
        {
          term: 'Reguły zwycięzcy PIM Assert (`AD`, `Metric`, `najwyższe IP`)',
          detail:
            'Jeśli dwa routery PIM powyżej tego samego VLAN-u odbiorców wysyłają `(S,G)` równocześnie (np. jeden po `(*,G)`, drugi po `(S,G)`), odbiorcy dostają duplikaty aż do rozstrzygnięcia PIM Assert. Routery porównują `(Administrative Distance do S, metrykę IGP do S, najwyższe IP interfejsu)` — wygrywa najniższy AD, potem najniższa metryka, na końcu najwyższe IP, wycinając OIF przegranego.'
        },
        {
          term: 'Próg przełączenia SPT (`0` vs `infinity`) i nadpisania `ip mroute`',
          detail:
            'Konfiguracja `ip pim spt-threshold infinity` utrzymuje cały ruch na stałe na wspólnym drzewie `(*,G)` przez RP, oszczędzając wpisy TCAM `(S,G)` na przełącznikach brzegowych kosztem obciążenia RP. Gdy ścieżka unicast celowo różni się od topologii multicast (ominięcie firewalla), statyczny wpis `ip mroute <src> <mask> <rpf-nh>` nadpisuje wyłącznie RPF bez ingerencji w routing unicast.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: włącz `ip multicast-routing` globalnie oraz `ip pim sparse-mode` na każdym interfejsie L3/SVI na ścieżce do RP ORAZ do źródła `S`. Zweryfikuj, czy interfejsy Loopback dla RP i łącza IGP również mają włączony PIM.',
        'Ograniczenia platformy: Catalyst 9300 (`UADP 2.0`) skaluje się do `4K–8K` wpisów mroute zależnie od `sdm prefer`, a Catalyst 9500/9600 (`UADP 3.0`/`Q200`) do `32K` mroute. Pamiętaj, że `ip multicast multipath` rozdziela ruch per hash `(S,G)` lub `(S,G,next-hop)` — każdy pojedynczy strumień `(S,G)` jest na sztywno przypisany do jednego deterministycznego `IIF`.',
        'Ostrzeżenie o ryzyku operacyjnym: brak `ip pim sparse-mode` choćby na jednym tranzytowym łączu P2P w rdzeniu powoduje cichą porażkę RPF (`0.0.0.0` RPF nbr) przy w pełni działającym unicastcie OSPF/BGP. Z kolei pozostawienie HSRP Active na Switch A przy wyższym IP PIM DR na Switch B powoduje asymetryczny routing multicast i wywołuje PIM Assert.',
        'Deterministyczny rollback: zapisz `show ip pim neighbor`, `show ip rpf <source>` i `show ip mroute` przed strojeniem `spt-threshold`, `dr-priority` lub `ip mroute`. Wycofaj zmiany natychmiast przez `no ip pim spt-threshold infinity` lub `no ip mroute ...`, a nieaktualne wpisy czyść selektywnie przez `clear ip mroute <group>` (nigdy `clear ip mroute *` na żywej sieci!).'
      ],
      cliTitles: [
        'Wdrożenie PIM-SM w rdzeniu i dostępie z wyrównaniem DR oraz RPF ECMP',
        'Weryfikacja sąsiadów PIM, elekcji DR, testu RPF i tablicy mroute'
      ],
      expected:
        'Simulated evidence: `show ip pim neighbor` potwierdza relacje `v2` (`S P G`), `show ip rpf 172.16.50.10` weryfikuje `TenGigabitEthernet1/0/1` z `ospf 10`, a `show ip mroute 239.10.20.50` pokazuje oba wpisy `(*,G)` (`flags: SJC`) oraz przełączony `(S,G)` (`flags: JT`, bit `T` oznacza aktywny SPT) przekazujące ruch na `Vlan120`.',
      comparisonTable: {
        title: 'Flagi stanu PIM-SM, elekcje i reguły rozstrzygania remisów',
        headers: ['Mechanizm', 'Kryteria wyboru / porównania', 'Rozstrzygnięcie remisu', 'Kluczowy skutek operacyjny'],
        rows: [
          ['Elekcja PIM DR', 'Skonfigurowany `ip pim dr-priority` (domyślnie `1`)', 'Najwyższy IP interfejsu', 'Tylko DR wysyła Register (FHR) i Join (LHR)'],
          ['Elekcja IGMP Querier', 'Najniższy niezerowy adres IPv4 interfejsu', 'Nd. (unikalne IP)', 'Niezależny od DR; rozjazd tworzy nieoptymalne trasy'],
          ['Zwycięzca PIM Assert', '1. Najniższe AD do Source, 2. Najniższa metryka IGP', 'Najwyższy IP interfejsu', 'Zapobiega duplikatom `(S,G)` w segmencie L2'],
          ['Wybór RPF dla ECMP', 'Najniższe AD / najdłuższa maska w RIB', 'Najwyższy Next-Hop IP (domyślnie)', '`ip multicast multipath` rozkłada `(S,G)` na ECMP'],
          ['Drzewo `(*,G)` vs `(S,G)`', 'RPT budowane do RP; SPT budowane do Source `S`', '`spt-threshold` (domyślnie `0`)', 'Flaga `T` potwierdza udane przełączenie na SPT']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show ip mroute` pokazuje `(*, 239.10.20.50)` z `RPF nbr 0.0.0.0` lub `Incoming interface: Null`, a odbiorcy nie dostają żadnych pakietów',
          causes: [
            'Adres RP (`10.255.255.100`) jest nieosiągalny w tablicy unicast albo interfejs tranzytowy w kierunku RP nie ma `ip pim sparse-mode`.',
            'Jeśli na LHR `RPF nbr` jest poprawny, ale `(S,G)` nie powstaje, interfejs FHR od strony źródła `S` nie ma `ip pim sparse-mode` lub wybrano DR bez ścieżki do RP.'
          ],
          resolution: [
            'Wykonaj `show ip rpf <RP_IP>` i `show ip rpf <Source_IP>` na każdym przeskoku LHR -> RP -> FHR.',
            'Upewnij się, że `ip pim sparse-mode` działa na wszystkich łączach L3 i Loopbackach oraz zweryfikuj sąsiedztwa PIM.'
          ]
        },
        {
          symptom:
            'Odbiorcy w `Vlan120` dostają podwojoną liczbę ramek multicast (`200%` PPS) przez 3–5 sekund po przełączeniu SPT',
          causes: [
            'Dwa routery PIM w `Vlan120` mają jednocześnie `Vlan120` na listach OIF (`(*,G)` przez RP na Switch B oraz `(S,G)` przez SPT na Switch A) zanim zadziała PIM Assert.',
            'Jeden z routerów ma błędny priorytet PIM DR lub niespójny stan HSRP/IGMP.'
          ],
          resolution: [
            'Sprawdź `show ip pim interface Vlan120 detail` i logi `%PIM-5-ASSERT`.',
            'Wyrównaj `ip pim dr-priority 200` na tym samym przełączniku dystrybucyjnym, który utrzymuje HSRP Active i STP Root.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show ip mroute` może pokazywać zdrowy wpis `(S,G)` na RP, podczas gdy Last-Hop Router pozostaje jedynie z `(*,G)` i przestaje otrzymywać ruch natychmiast po przełączeniu SPT?',
          a: 'Podczas przełączenia SPT (`spt-threshold 0`) LHR wysyła `(S,G)` Join wprost ku źródłu `S` wzdłuż trasy unicast — która topologicznie bywa inna niż droga do RP — i jednocześnie wysyła `(S,G,rpt)` Prune w stronę RP. Jeśli któryś router tranzytowy na bezpośredniej ścieżce do `S` nie ma `ip pim sparse-mode`, odrzuca PIM Join albo nie przechodzi kontroli RPF dla `S`, gałąź SPT nie powstaje, a RP przestaje przekazywać ruch po RPT.',
          difficulty: 'Principal'
        },
        {
          q: 'W podsieci współdzielonej z dwiema bramami Catalyst 9500 (`R1 = 10.120.0.2`, `R2 = 10.120.0.3`), dlaczego PIM Assert potrafi wybrać `R2` na zwycięzcę mimo że `R1` jest HSRP Active i PIM DR z priorytetem 200?',
          a: 'PIM Assert całkowicie ignoruje `dr-priority` i priorytet HSRP! Maszyna stanów Assert porównuje wyłącznie `(1) najniższy Administrative Distance do Source S, (2) najniższą metrykę IGP do S, (3) najwyższy adres IP interfejsu`. Jeśli `R1` i `R2` mają identyczny AD OSPF (`110`) i równą metrykę do `S`, `R2` (`10.120.0.3`) wygrywa elekcję Assert nad `R1` (`10.120.0.2`) samym wyższym adresem IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica operacyjna między globalnym ustawieniem `ip pim spt-threshold infinity` a pozostawieniem domyślnej wartości `0`?',
          a: 'Domyślne `0` natychmiast po pierwszym pakiecie przełącza każdego odbiorcę na dedykowane drzewo źródła `(S,G)`, skracając opóźnienia i odciążając RP — kosztem zużycia wpisów `(S,G)` w TCAM rdzenia. `spt-threshold infinity` na stałe przypina odbiorców do współdzielonego drzewa `(*,G)` przez RP, oszczędzając TCAM `(S,G)` na słabszych przełącznikach, lecz zamieniając RP w wąskie gardło przepustowości.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy inżynier powinien użyć statycznej trasy `ip mroute` zamiast modyfikacji metryk OSPF w celu naprawy błędu RPF?',
          a: 'Gdy ruch unicast celowo biegnie ścieżką asymetryczną — na przykład unicast przechodzi przez stanowy firewall lub łącze WAN, podczas gdy szerokopasmowy multicast omija firewall dedykowanym łączem światłowodowym. Komenda `ip mroute` zmienia wyłącznie tabelę MRIB wykorzystywaną przez kontrolę RPF w PIM, pozostawiając routing unicast RIB nietknięty.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Prześledź FHR Register, przełączenie SPT i deterministycznego zwycięzcę PIM Assert',
        objectives: [
          'Zweryfikować przełączenie `(*,G)` -> `(S,G)` SPT (flaga `T`) między FHR, RP i LHR.',
          'Wywołać warunek podwójnego ruchu w segmencie LAN i zweryfikować wybór zwycięzcy PIM Assert.'
        ],
        steps: [
          'Skonfiguruj `ip multicast-routing` oraz `ip pim sparse-mode` w pierścieniu 4 routerów ze statycznym RP.',
          'Wyślij zgłoszenie IGMP na LHR i uruchom strumień UDP ze źródła za FHR; sprawdź `show ip mroute` przed i po 1. pakiecie (flaga `T`).',
          'Wprowadź niezgodność `ip mroute` na jednym przeskoku, zaobserwuj błąd RPF w `show ip mroute count` i `show ip rpf`, a następnie usuń awarię.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. rt-mcast-anycast-rp-msdp
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mcast-anycast-rp-msdp',
    {
      title: 'Відмовостійкі архітектури RP: Static RP проти BSR/Auto-RP проти Anycast-RP з MSDP Mesh у ядрі кампусу',
      designBrief:
        'Усуньте єдину точку відмови Rendezvous Point, порівнявши Static RP, Auto-RP, BSR, MSDP Anycast-RP і RFC 4610 PIM Anycast-RP — включно з обміном MSDP Source-Active, `originator-id` і швидкістю перемикання.',
      overview:
        'Оскільки PIM-SM спирається на Rendezvous Point (RP) для зустрічі нових джерел і приймачів, розміщення одного Static RP на єдиному комутаторі ядра створює катастрофічну точку відмови мультикасту при його перезавантаженні. Традиційні механізми динамічного виявлення — Cisco Auto-RP (`224.0.1.39`/`224.0.1.40`) і стандартний BSR (RFC 5059) — обирають лише один активний RP на діапазон груп і потребують 60–180 секунд очікування таймера hold-time для перемикання. Корпоративні ядра досягають субсекундної відмовостійкості RP силами IGP через Anycast-RP: два або більше вузли ядра ділять ідентичний `/32` Loopback IP в OSPF/IS-IS і синхронізують активні реєстрації джерел через mesh MSDP (`TCP/639`) або нативний набір RFC 4610 PIM Anycast-RP.',
      keyConcepts: [
        {
          term: 'Static RP проти Auto-RP (`224.0.1.39/40`) проти BSR (RFC 5059)',
          detail:
            'Static RP (`ip pim rp-address`) не навантажує площину керування й не має поверхні підміни, але вимагає однаковості на всіх маршрутизаторах. Auto-RP використовує dense-заливання `224.0.1.39/40` (вимагає `ip pim autorp listener` у чистому SM) без пріоритетів (перемагає найбільший IP). BSR розсилає PIM Bootstrap між сусідами з пріоритетом RP (`0–255`, менший виграє) і хеш-балансуванням, проте й Auto-RP, і BSR страждають від хвилинних пауз таймера при падінні RP.'
        },
        {
          term: 'Топологія Anycast-RP (спільний `/32` Loopback + IGP Anycast)',
          detail:
            'Обидва вузли `Core-1` і `Core-2` налаштовують однаковий `/32` Loopback (наприклад, `Loopback10: 10.255.255.100/32`) та анонсують його в OSPF/IS-IS, а всі маршрутизатори статично задають `ip pim rp-address 10.255.255.100`. Кожен FHR і LHR автоматично звертається до топологічно найближчого ядра. Якщо `Core-1` перезавантажується, IGP/BFD миттєво переводить `/32` на `Core-2` без жодних змін конфігурації RP по мережі.'
        },
        {
          term: 'Повний mesh MSDP (`TCP/639`) і механіка `originator-id`',
          detail:
            'Без синхронізації між Anycast-RP перший маршрутизатор FHR реєструє джерело `S` на `Core-1`, тоді як LHR шле `(*,G)` Join до `Core-2`, і обидва RP не знають один про одного. Сесія MSDP (`ip msdp peer <Core2-Lo0> connect-source Loopback0`) поверх унікальних `Loopback0` обмінюється TLV `Source-Active (SA)` із `(S,G)`. Налаштування `ip msdp originator-id Loopback0` запобігає відкиданню SA через RPF, коли `Core-2` відхилив би SA зі спільною адресою Anycast `/32`!'
        },
        {
          term: 'RFC 4610 PIM Anycast-RP (альтернатива для IPv4 і IPv6 без MSDP)',
          detail:
            'IOS-XE підтримує RFC 4610 PIM Anycast-RP (`ip pim anycast-rp <anycast-ip> <peer-unique-ip>`), де RP, отримавши PIM Register, копіює його безпосередньо всім партнерським RP у наборі Anycast-RP поверх їхніх унікальних Loopback-адрес. Це прибирає MSDP (`TCP/639`), кеш SA й обмеження IPv4-only — підтримуючи IPv6 PIM-SM Anycast-RP нативно.'
        },
        {
          term: 'Фільтрація MSDP SA, кешування та правила RPF-петель',
          detail:
            'Промисловий mesh MSDP повинен застосовувати `ip msdp sa-filter in/out` ACL для відсіювання Auto-RP (`224.0.1.39/40`), link-local (`224.0.0.0/24`) і приватних витоків, а також вмикати `ip msdp cache-sa-state`, щоб пізні LHR миттєво дізнавалися про активні джерела без очікування до 60 секунд наступного періодичного оновлення SA.'
        }
      ],
      architectureDetails: [
        'Передумови: виділіть кожному RP ядра глобально унікальний `Loopback0` (для пірингу MSDP / `originator-id` / набору RFC 4610) окремо від спільного Anycast `/32` (`Loopback10`). Увімкніть `ip pim sparse-mode` на обох Loopback, дозвольте `TCP/639` в ACL ядра/CoPP для MSDP і ввімкніть `ip msdp cache-sa-state` на всіх вузлах MSDP.',
        'Обмеження платформи: MSDP без проблем працює у повному mesh між 2–6 RP кампусного/WAN-ядра (`ip msdp mesh-group` прибирає зайву ретрансляцію всередині mesh); більші мережі вимагають узгодження MSDP RPF із BGP. Враховуйте, що MSDP існує лише для IPv4 — IPv6 PIM-SM потребує BSR, RFC 4610 `ipv6 pim anycast-rp` або Embedded-RP. Перевірте ліцензування Network Advantage на Catalyst 9200/9300 для MSDP.',
        'Попередження про операційний ризик: конфігурація `ip msdp peer` зі спільним Anycast `/32` як `connect-source` або пропуск `ip msdp originator-id Loopback0` змушує кожне прийняте повідомлення SA не проходити перевірку MSDP RPF/self-origin і тихо дропатися, ламаючи міжʼядерний мультикаст щоразу, коли FHR і LHR обирають різні RP.',
        'Детермінований відкат: збережіть знімки `show ip msdp peer`, `show ip msdp sa-cache` і `show ip pim rp mapping` до перемикання. Якщо MSDP чи RFC 4610 провокує петлі або втрату реєстрацій, тимчасово примусьте маршрутизатори звертатися до унікального `Loopback0` вцілілого RP через `ip pim rp-address <Core1-Lo0> override` або зніміть Anycast `/32` з IGP на несправному ядрі.'
      ],
      cliTitles: [
        'Anycast-RP ядра кампусу з MSDP Mesh (приклад `Core-1`)',
        'Варіант RFC 4610 PIM Anycast-RP без MSDP та діагностика MSDP'
      ],
      expected:
        'Simulated evidence: `show ip msdp summary` підтверджує стан `Up` для `Core-2` (`10.255.0.2`) із `42` активними записами SA й `0` скидань, а `show ip msdp sa-cache` показує `(172.16.50.10, 239.10.20.50)` із міткою `RP 10.255.0.2` (`originator-id Loopback0`), завдяки чому `Core-1` одразу будує `(S,G)` Join по ядру.',
      comparisonTable: {
        title: 'Порівняння моделей резервування RP у корпоративних мережах',
        headers: ['Архітектура RP', 'Час перемикання', 'Синхронізація стану', 'Підтримка IPv6', 'Найкраще застосування'],
        rows: [
          ['Одиночний Static RP', 'Відсутнє (SPOF)', 'Відсутня', 'Так', 'Лише лабораторія або один граничний вузол'],
          ['Auto-RP (`224.0.1.39/40`)', '60–180 с (hold-time)', 'Dense-mode заливання', 'Ні (лише IPv4)', 'Застарілі кампуси Cisco; уникати у нових проєктах'],
          ['BSR (RFC 5059)', '60–180 с (C-RP hold)', 'PIM hop-by-hop', 'Так', 'Мультивендорний розподіл навантаження RP за допустимих таймерів'],
          ['MSDP Anycast-RP', 'Субсекундне (IGP + BFD)', 'MSDP (`TCP/639`) SA mesh', 'Ні (лише IPv4)', 'Дво-/чотиривузлові IPv4 ядра кампусів і між-AS звʼязки'],
          ['RFC 4610 PIM Anycast-RP', 'Субсекундне (IGP + BFD)', 'Ретрансляція PIM Register', 'Так (IPv4 і IPv6)', 'Нові Dual-Stack ядра IOS-XE без складності MSDP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Сесія MSDP між `Core-1` і `Core-2` перебуває у стані `Up`, але `show ip msdp sa-cache` лишається порожнім (`0 entries`), попри активну передачу джерел на `Core-1`',
          causes: [
            'Відсутня команда `ip msdp originator-id Loopback0`, через що SA-пакети несуть спільний Anycast IP (`10.255.255.100`) як адресу RP і `Core-2` відкидає їх як власний локальний RP (петля/RPF).',
            'Перевірка RPF сусіда MSDP не проходить, бо `10.255.0.2` не має коректного BGP/IGP/mesh-group збігу (наприклад, різні AS без шляху eBGP або забутий `ip msdp mesh-group`).'
          ],
          resolution: [
            'Перевірте лічильники `show ip msdp peer 10.255.0.2` (`RPF failures`, `SA messages filtered`).',
            'Додайте `ip msdp originator-id Loopback0` та `ip msdp mesh-group CORE_ANYCAST <peer>` на обох комутаторах ядра.'
          ]
        },
        {
          symptom:
            'Після додавання BSR `ip pim bsr-candidate` неавторизований комутатор філії стає RP і руйнує робочий Anycast-RP',
          causes: [
            'Маршрутизатори без ключового слова `override` у `ip pim rp-address <anycast> override` віддають перевагу динамічним BSR-привʼязкам над статичним RP, або на межах WAN/доступу забуто `ip pim bsr-border`.'
          ],
          resolution: [
            'Налаштуйте `ip pim bsr-border` на всіх WAN, партнерських і недовірених межах кампусу.',
            'Додайте `override` (`ip pim rp-address 10.255.255.100 override`) або вимкніть BSR/Auto-RP у статичних інсталяціях Anycast-RP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому MSDP Anycast-RP зазнає тихої відмови, якщо на обох RP ядра не налаштовано `ip msdp originator-id Loopback0`?',
          a: 'Типово RP записує власний RP IP (спільний Anycast `/32`, наприклад `10.255.255.100`) у поле RP-address TLV MSDP SA. Коли `Core-2` приймає такий SA, він бачить свій власний локальний RP IP `10.255.255.100` як відправника і відкидає SA для захисту від петель. Команда `originator-id Loopback0` підставляє унікальний `Loopback0` кожного RP (`10.255.0.1` vs `10.255.0.2`), проходячи перевірку peer RPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте швидкість відновлення між резервуванням BSR candidate-RP та Anycast-RP при падінні основного комутатора ядра.',
          a: 'BSR виявляє відмову активного RP лише після спливу таймера Candidate-RP Hold-Time (типово `150` секунд), після чого розсилає новий набір RP по мережі — створюючи багатомінутну чорну діру для нових підключень. Anycast-RP повністю делегує перемикання протоколу IGP (`OSPF`/`IS-IS` + `BFD`), переспрямовуючи спільний `/32` RP на вціліле ядро за частку секунди без впливу на активні дерева `(S,G)`.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто обрати RFC 4610 PIM Anycast-RP замість MSDP Anycast-RP, а коли MSDP лишається обовʼязковим?',
          a: 'Обирайте RFC 4610 PIM Anycast-RP у межах єдиного автономного ядра підприємства (зокрема для IPv6!), оскільки це прибирає піринг TCP/639 MSDP, памʼять кешу SA та діагностику MSDP RPF — RP просто клонує PIM Register на колег зі списку `ip pim anycast-rp`. MSDP обовʼязковий при обміні повідомленнями `(S,G)` між окремими доменами PIM або різними AS, де немає спільного набору Anycast-RP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому на вузлах Anycast-RP слід увімкнути `ip msdp cache-sa-state`, попри додаткове використання памʼяті площини керування?',
          a: 'MSDP розсилає періодичні анонси SA лише кожні ~60 секунд. Без `cache-sa-state`, якщо LHR надішле новий `(*,G)` Join до `Core-2` через 5 секунд після отримання SA від `Core-1` для вже активного джерела, `Core-2` відкине попередній SA й утримуватиме приймача без трафіку до 55 секунд до наступного SA. Кешування дозволяє `Core-2` миттєво генерувати `(S,G)` Join при отриманні `(*,G)`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання Dual-Core MSDP Anycast-RP і перевірка асиметричної реєстрації FHR/LHR',
        objectives: [
          'Побудувати спільний Anycast `/32` RP між двома вузлами ядра з пірингом MSDP через унікальні `Loopback0`.',
          'Довести, що FHR, зареєстрований на Core-1, зʼєднується з LHR на Core-2 через кеш MSDP SA.'
        ],
        steps: [
          'Налаштуйте `Loopback10` (`10.255.255.100/32`) на `Core-1` і `Core-2`, анонсуйте в OSPF і задайте `ip pim rp-address 10.255.255.100` глобально.',
          'Підніміть `ip msdp peer` між адресами `Loopback0` з `originator-id Loopback0`, `mesh-group` і `cache-sa-state`.',
          'Надішліть тестовий потік з-за `Core-1` до приймача за `Core-2` та перевірте `show ip msdp sa-cache` і `show ip mroute`.'
        ]
      }
    },
    {
      title: 'Odporne architektury RP: Static RP vs BSR/Auto-RP vs Anycast-RP z siatką MSDP w rdzeniu kampusu',
      designBrief:
        'Wyeliminuj pojedynczy punkt awarii Rendezvous Point, porównując Static RP, Auto-RP, BSR, MSDP Anycast-RP i RFC 4610 PIM Anycast-RP — w tym wymianę MSDP Source-Active, `originator-id` i konwergencję po awarii.',
      overview:
        'Ponieważ PIM-SM opiera się na Rendezvous Point (RP) przy łączeniu nowych źródeł i odbiorców, umieszczenie pojedynczego Static RP na jednym przełączniku rdzeniowym tworzy krytyczny punkt awarii multicastu podczas jego restartu. Starsze mechanizmy dynamicznego odkrywania — Cisco Auto-RP (`224.0.1.39`/`224.0.1.40`) oraz standardowy BSR (RFC 5059) — wybierają tylko jeden aktywny RP na zakres grup i potrzebują 60–180 sekund wygaśnięcia timera hold-time na przełączenie. Rdzenie korporacyjne osiągają subsekundową odporność RP sterowaną przez IGP poprzez Anycast-RP: dwa lub więcej przełączników rdzeniowych współdzieli ten sam `/32` Loopback IP w OSPF/IS-IS, synchronizując rejestracje źródeł siatką MSDP (`TCP/639`) lub natywnym zestawem RFC 4610 PIM Anycast-RP.',
      keyConcepts: [
        {
          term: 'Static RP vs Auto-RP (`224.0.1.39/40`) vs BSR (RFC 5059)',
          detail:
            'Static RP (`ip pim rp-address`) nie obciąża płaszczyzny sterowania i eliminuje wektor podszywania, lecz wymaga spójności na wszystkich routerach. Auto-RP zalewa w trybie dense `224.0.1.39/40` (wymaga `ip pim autorp listener` w czystym SM) i wybiera najwyższy IP bez priorytetów. BSR rozsyła wiadomości PIM Bootstrap z priorytetem RP (`0–255`, niższy wygrywa) i równoważeniem hashem, ale zarówno Auto-RP, jak i BSR cierpią na minutowe przestoje podczas awarii RP.'
        },
        {
          term: 'Topologia Anycast-RP (wspólny `/32` Loopback + IGP Anycast)',
          detail:
            'Zarówno `Core-1`, jak i `Core-2` konfigurują identyczny `/32` Loopback (np. `Loopback10: 10.255.255.100/32`) rozgłaszany w OSPF/IS-IS, a każdy router statycznie wskazuje `ip pim rp-address 10.255.255.100`. Każdy FHR i LHR automatycznie kieruje ruch do topologicznie najbliższego rdzenia. Gdy `Core-1` ulegnie awarii, IGP/BFD przekierowuje `/32` do `Core-2` bez żadnej zmiany konfiguracji RP.'
        },
        {
          term: 'Pełna siatka MSDP (`TCP/639`) i mechanizm `originator-id`',
          detail:
            'Bez synchronizacji między Anycast-RP pierwszy router FHR rejestruje źródło `S` w `Core-1`, podczas gdy LHR wysyła `(*,G)` Join do `Core-2`, zostawiając oba RP ślepe na siebie. Sesja MSDP (`ip msdp peer <Core2-Lo0> connect-source Loopback0`) na unikalnych adresach `Loopback0` wymienia komunikaty `Source-Active (SA)` dla `(S,G)`. Ustawienie `ip msdp originator-id Loopback0` zapobiega błędom RPF w SA, gdzie `Core-2` odrzuciłby SA pochodzący rzekomo ze wspólnego Anycast `/32`!'
        },
        {
          term: 'RFC 4610 PIM Anycast-RP (alternatywa IPv4 i IPv6 bez MSDP)',
          detail:
            'IOS-XE obsługuje RFC 4610 PIM Anycast-RP (`ip pim anycast-rp <anycast-ip> <peer-unique-ip>`), w którym RP odbierający PIM Register przekazuje skopiowane komunikaty Register wprost do pozostałych RP z zestawu Anycast-RP po ich unikalnych adresach Loopback. Eliminuje to MSDP (`TCP/639`), pamięć SA i ograniczenie do IPv4 — wspierając natywnie IPv6 PIM-SM Anycast-RP.'
        },
        {
          term: 'Filtrowanie MSDP SA, cache oraz pętle RPF',
          detail:
            'Produkcyjna siatka MSDP musi stosować listy ACL `ip msdp sa-filter in/out` do blokowania Auto-RP (`224.0.1.39/40`), ruchu link-local (`224.0.0.0/24`) i wycieków prywatnych, oraz włączać `ip msdp cache-sa-state`, by późniejsi odbiorcy LHR odkrywali aktywne źródła natychmiast bez czekania do 60 s na kolejne okresowe odświeżenie SA.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przydziel każdemu RP w rdzeniu globalnie unikalny `Loopback0` (do sesji MSDP / `originator-id` / zestawu RFC 4610) niezależny od wspólnego Anycast `/32` (`Loopback10`). Włącz `ip pim sparse-mode` na obu interfejsach Loopback, dopuść `TCP/639` w ACL rdzenia/CoPP dla MSDP i włącz `ip msdp cache-sa-state` na wszystkich partnerach MSDP.',
        'Ograniczenia platformy: MSDP skaluje się łatwo między 2–6 RP w pełnej siatce (`ip msdp mesh-group` pomija zbędne rozsyłanie SA w siatce); większe wdrożenia operatorskie wymagają topologii MSDP RPF spójnej z BGP. Pamiętaj, że MSDP dotyczy wyłącznie IPv4 — IPv6 PIM-SM wymaga BSR, RFC 4610 `ipv6 pim anycast-rp` lub Embedded-RP. Sprawdź też wymóg licencji Network Advantage na Catalyst 9200/9300 dla MSDP.',
        'Ostrzeżenie o ryzyku operacyjnym: wskazanie wspólnego Anycast `/32` jako `connect-source` dla `ip msdp peer` lub pominięcie `ip msdp originator-id Loopback0` sprawia, że każdy odebrany komunikat SA zawodzi kontrolę MSDP RPF/self-origin i jest po cichu odrzucany, zrywając multicast zawsze, gdy FHR i LHR wybiorą inne RP.',
        'Deterministyczny rollback: zachowaj zrzuty `show ip msdp peer`, `show ip msdp sa-cache` i `show ip pim rp mapping` przed cięciem. Jeśli MSDP lub RFC 4610 powoduje pętle bądź utratę rejestracji, tymczasowo wymuś kierowanie na unikalny `Loopback0` sprawnego RP przez `ip pim rp-address <Core1-Lo0> override` lub wycofaj Anycast `/32` z IGP na wadliwym rdzeniu.'
      ],
      cliTitles: [
        'Anycast-RP w rdzeniu kampusu z siatką MSDP (przykład `Core-1`)',
        'Opcja RFC 4610 PIM Anycast-RP bez MSDP i diagnostyka MSDP'
      ],
      expected:
        'Simulated evidence: `show ip msdp summary` potwierdza sesję `Core-2` (`10.255.0.2`) w stanie `Up` z `42` aktywnymi wpisami SA i `0` resetów, a `show ip msdp sa-cache` pokazuje `(172.16.50.10, 239.10.20.50)` z `RP 10.255.0.2` (`originator-id Loopback0`), dzięki czemu `Core-1` natychmiast buduje `(S,G)` Join przez rdzeń.',
      comparisonTable: {
        title: 'Porównanie korporacyjnych modeli redundancji RP',
        headers: ['Architektura RP', 'Czas przełączenia', 'Synchronizacja stanu', 'Wsparcie IPv6', 'Najlepsze zastosowanie'],
        rows: [
          ['Pojedynczy Static RP', 'Brak (SPOF)', 'Brak', 'Tak', 'Tylko lab lub pojedynczy router brzegowy'],
          ['Auto-RP (`224.0.1.39/40`)', '60–180 s (hold-time)', 'Zalewanie Dense-mode', 'Nie (tylko IPv4)', 'Starsze kampusy Cisco; unikać w nowych projektach'],
          ['BSR (RFC 5059)', '60–180 s (C-RP hold)', 'PIM hop-by-hop', 'Tak', 'Środowiska wielodostawcowe akceptujące dłuższe timery'],
          ['MSDP Anycast-RP', 'Subsekundowe (IGP + BFD)', 'Siatka MSDP (`TCP/639`) SA', 'Nie (tylko IPv4)', 'Rdzenie kampusów IPv4 z 2–4 rdzeniami i połączenia inter-AS'],
          ['RFC 4610 PIM Anycast-RP', 'Subsekundowe (IGP + BFD)', 'Przekazywanie PIM Register', 'Tak (IPv4 i IPv6)', 'Nowe rdzenie Dual-Stack IOS-XE bez złożoności MSDP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Sesja MSDP między `Core-1` i `Core-2` jest w stanie `Up`, lecz `show ip msdp sa-cache` pozostaje puste (`0 entries`), mimo że źródła aktywnie nadają do `Core-1`',
          causes: [
            'Brakuje `ip msdp originator-id Loopback0`, więc pakiety SA niosą wspólny Anycast IP (`10.255.255.100`) jako adres RP, a `Core-2` odrzuca je jako własny lokalny RP (ochrona przed pętlą/RPF).',
            'Kontrola MSDP RPF zawodzi, bo zdalne `10.255.0.2` nie ma poprawnego dopasowania BGP/IGP/mesh-group (np. różne numery AS bez ścieżki eBGP lub brak `ip msdp mesh-group`).'
          ],
          resolution: [
            'Sprawdź liczniki `show ip msdp peer 10.255.0.2` (`RPF failures`, `SA messages filtered`).',
            'Dodaj `ip msdp originator-id Loopback0` i `ip msdp mesh-group CORE_ANYCAST <peer>` na obu przełącznikach rdzenia.'
          ]
        },
        {
          symptom:
            'Po dodaniu BSR `ip pim bsr-candidate` nieautoryzowany przełącznik w oddziale przejmuje rolę RP i zakłóca produkcyjny Anycast-RP',
          causes: [
            'Routery bez słowa kluczowego `override` w `ip pim rp-address <anycast> override` preferują dynamiczne mapowania BSR nad statyczne RP, lub na brzegach WAN/dostępu pominięto `ip pim bsr-border`.'
          ],
          resolution: [
            'Skonfiguruj `ip pim bsr-border` na wszystkich łączach WAN, partnerskich i niezaufanych krawędziach kampusu.',
            'Dodaj `override` (`ip pim rp-address 10.255.255.100 override`) albo wyłącz całkowicie BSR/Auto-RP w środowiskach Anycast-RP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego MSDP Anycast-RP zawodzi bez błędu w logach, jeśli na obu RP w rdzeniu nie skonfigurujesz `ip msdp originator-id Loopback0`?',
          a: 'Domyślnie RP wpisuje własny adres RP (wspólny Anycast `/32`, np. `10.255.255.100`) w pole RP-address komunikatu MSDP SA TLV. Gdy `Core-2` odbiera ten SA, widzi własny lokalny adres RP `10.255.255.100` jako nadawcę i odrzuca SA, aby uniknąć pętli. Ustawienie `originator-id Loopback0` podstawia unikalne adresy `Loopback0` każdego RP (`10.255.0.1` vs `10.255.0.2`), przechodząc walidację RPF sąsiada.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj szybkość przełączania pomiędzy redundancją BSR candidate-RP a Anycast-RP przy awarii głównego przełącznika rdzeniowego.',
          a: 'BSR wykrywa awarię aktywnego RP dopiero po wygaśnięciu timera Candidate-RP Hold-Time (domyślnie `150` sekund), a potem rozsyła nowy zestaw RP po sieci — powodując kilkuminutową czarną dziurę dla nowych subskrypcji. Anycast-RP deleguje przełączenie w pełni do protokołu IGP (`OSPF`/`IS-IS` + `BFD`), konwergując wspólny `/32` RP na ocalały rdzeń w ułamku sekundy bez wpływu na istniejące drzewa `(S,G)`.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy architekt powinien wybrać RFC 4610 PIM Anycast-RP zamiast MSDP Anycast-RP, a kiedy MSDP pozostaje niezbędne?',
          a: 'Wybieraj RFC 4610 PIM Anycast-RP wewnątrz pojedynczego autonomicznego rdzenia firmy (w tym dla IPv6!), ponieważ usuwa sesje TCP/639 MSDP, buforowanie SA i debugowanie MSDP RPF — RP po prostu klonuje PIM Register do pozostałych RP z listy `ip pim anycast-rp`. MSDP jest obowiązkowe przy wymianie ogłoszeń `(S,G)` między oddzielnymi domenami PIM lub odrębnymi numerami AS bez wspólnego zbioru Anycast-RP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynier musi włączyć `ip msdp cache-sa-state` na węzłach Anycast-RP mimo większego zużycia pamięci płaszczyzny sterowania?',
          a: 'MSDP wysyła okresowe komunikaty SA co około 60 sekund. Bez `cache-sa-state`, jeśli LHR wyśle nowy `(*,G)` Join do `Core-2` 5 sekund po tym, jak `Core-1` rozesłał SA dla już działającego źródła, `Core-2` odrzuci tamten SA i zablokuje odbiorcę nawet na 55 sekund do kolejnego odświeżenia SA. Cache pozwala `Core-2` natychmiast wygenerować `(S,G)` Join po otrzymaniu `(*,G)`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie Dual-Core MSDP Anycast-RP i weryfikacja asymetrycznej rejestracji FHR/LHR',
        objectives: [
          'Zbudować wspólny Anycast `/32` RP na dwóch rdzeniach z sesjami MSDP po unikalnych `Loopback0`.',
          'Udowodnić, że FHR zarejestrowany w Core-1 łączy się z LHR w Core-2 przez pamięć MSDP SA.'
        ],
        steps: [
          'Skonfiguruj `Loopback10` (`10.255.255.100/32`) na `Core-1` i `Core-2`, rozgłoś w OSPF i włącz `ip pim rp-address 10.255.255.100` globalnie.',
          'Uruchom `ip msdp peer` między adresami `Loopback0` z `originator-id Loopback0`, `mesh-group` oraz `cache-sa-state`.',
          'Nadaj testowy strumień zza `Core-1` do odbiorcy za `Core-2` i zweryfikuj `show ip msdp sa-cache` oraz `show ip mroute`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. rt-mcast-ssm-bidir-pim
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mcast-ssm-bidir-pim',
    {
      title: 'Source-Specific Multicast (`SSM 232.0.0.0/8`), вибори BiDir-PIM DF і відмова від залежності від спільного дерева RP',
      designBrief:
        'Позбудьтеся крихкості спільного дерева ASM і вичерпання TCAM `(S,G)` на масштабі, правильно обираючи між SSM (`RFC 4607`) для трансляцій із відомими джерелами та BiDir-PIM (`RFC 5015`) із виборами DF для фабрик багато-до-багатьох.',
      overview:
        'Традиційний PIM-SM Any-Source Multicast (ASM) створює подвійну проблему масштабування: розсилки один-до-багатьох (IPTV, біржові котирування) несуть зайві витрати на реєстрацію RP і спільне дерево, тоді як навантаження багато-до-багатьох (торгові зали, underlay-реплікація BUM у VXLAN/ACI, розподілена телеметрія) вибухово заповнюють апаратний стан `(S,G)` на комутаторах ядра (`N джерел * M груп`). Source-Specific Multicast (SSM, RFC 4607) узагалі прибирає RP і дерева `(*,G)`, привʼязуючи приймачів напряму до `(S,G)` через IGMPv3/MLDv2. Навпаки, Bidirectional PIM (BiDir-PIM) повністю скасовує дерева `(S,G)`, залишаючи виключно `(*,G)` під керуванням поінтерфейсних виборів Designated Forwarder (DF).',
      keyConcepts: [
        {
          term: 'Source-Specific Multicast (SSM, `232.0.0.0/8` / `FF3x::/32`)',
          detail:
            'В SSM кожен мультикаст-канал однозначно задається парою `(S,G)` (`Джерело + Група`). Приймачі дізнаються IP джерела `S` позасмугово (через SDP, REST чи довідник застосунку) й надсилають `IGMPv3 INCLUDE(S,G)` безпосередньо на LHR, який будує найкоротше дерево `(S,G)` прямо до `S` — повністю оминаючи RP, MSDP, PIM Register і спільні дерева `(*,G)`.'
        },
        {
          term: 'Вимога IGMPv3 і обхідний шлях IGMPv2 SSM-Mapping',
          detail:
            'Оскільки IGMPv2 не здатен передати IP джерела `S`, старі приймачі IGMPv2 для груп `232.x.x.x` зазнають тихої відмови, якщо LHR не транслює запити IGMPv2 через `ip igmp ssm-map` (статична привʼязка `G -> S` або DNS). Важливо: ніколи не призначайте RP для `232.0.0.0/8` — IOS-XE відхиляє стан RP у діапазонах SSM (`ip pim ssm default` або `ip pim ssm range <acl>`).'
        },
        {
          term: 'Bidirectional PIM (`BiDir-PIM`, RFC 5015) лише з `(*,G)`',
          detail:
            'BiDir-PIM дозволяє двонапрямний рух трафіку вгору ТА вниз єдиним деревом `(*,G)`, вкоріненим у RP (чи Anycast/Phantom RP). Джерела ніколи не запускають PIM Register, а LHR ніколи не перемикаються на SPT — кожен комутатор ядра зберігає лише `1` запис `(*,G)` на групу навіть за `5,000` активних відправників, уникаючи переповнення `(S,G)` TCAM.'
        },
        {
          term: 'Вибори BiDir-PIM Designated Forwarder (DF) (`Offer / Winner / Backoff`)',
          detail:
            'Оскільки `(*,G)` у BiDir-PIM приймає пакети від джерел без перевірок RPF для конкретного джерела, петлі у спільних Ethernet-сегментах унеможливлюються виборами єдиного Designated Forwarder (DF) на кожен RP і лінк. Маршрутизатори обмінюються повідомленнями PIM DF Offer/Winner, порівнюючи `(AD до RP, метрику до RP, найбільший IP)`. Лише DF пересилає пакети вгору в бік RP.'
        },
        {
          term: 'Схема резервування "Phantom RP" для BiDir-PIM',
          detail:
            'Оскільки BiDir-PIM НЕ використовує повідомлень PIM Register, класичний MSDP Anycast-RP для нього не працює! Натомість розгортають **Phantom RP**: `Core-1` анонсує loopback `/30`, що містить RP IP (наприклад, `10.255.255.2/30`, RP=`10.255.255.1`), тоді як `Core-2` анонсує менш специфічний `/29` (`10.255.255.2/29`). Адреса `.1` фізично не призначена жодному пристрою — проте весь трафік симетрично прямує до ядра з найдовшим префіксом без потреби в MSDP.'
        }
      ],
      architectureDetails: [
        'Передумови: для SSM увімкніть `ip igmp version 3` на кожному SVI/L3-порту приймача та однаковий `ip pim ssm default` (або користувацький ACL при розширенні SSM на `239.x.x.x`) на всіх маршрутизаторах. Для BiDir-PIM увімкніть `ip pim bidir-enable` глобально на КОЖНОМУ PIM-маршрутизаторі домену (змішування звичайних маршрутизаторів без BiDir на транзиті ламає вибори DF).',
        'Обмеження платформи: Catalyst 9300/9500/9600 (`IOS-XE 17.x`) і Catalyst 8000/ASR1K підтримують SSM апаратно та в QFP; для `BiDir-PIM` обовʼязково перевіряйте підтримку конкретного SKU/ASIC (`C9500/C9600/C9300X` проти обмежених `C9200/C9200L`, які можуть не підтримувати або перекидати BiDir на CPU). Також BiDir-PIM не суміщає один і той самий RP IP зі звичайним ASM MSDP Anycast-RP.',
        'Попередження про операційний ризик: неузгоджене налаштування `ip pim ssm range <acl>` (коли `239.100.0.0/16` позначено як SSM на LHR, але в ядрі лишається ASM) змушує LHR слати `(S,G)` Join у ядро без єдиного RP або конфліктувати з приймачами `(*,G)`. Так само увімкнення BiDir лише на половині маршрутизаторів призводить до тихих чорних дір `RPF`/`DF`.',
        'Детермінований відкат: зафіксуйте `show ip pim rp mapping`, `show ip pim interface df` і `show ip igmp groups` перед зміною політик. Поверніть кастомні SSM ACL до `ip pim ssm default` та приберіть тестові групи BiDir через `no ip pim rp-address <bidir-rp> bidir` перед вимкненням `ip pim bidir-enable`.'
      ],
      cliTitles: [
        'SSM (`232/8` + розширений діапазон) із IGMPv3 та BiDir-PIM з виборами DF',
        'Перевірка каналу SSM, переможця BiDir DF та статусу SSM-Map'
      ],
      expected:
        'Simulated evidence: `show ip mroute 232.10.10.5` підтверджує чистий канал SSM `(S,G)` (`flags: sTIZ`, де `s` = SSM без жодного `(*,G)`), а `show ip pim interface df` підтверджує, що `Core-9500` (`*10.255.1.1` / `*10.150.0.2`) обраний Designated Forwarder у BiDir для `10.255.255.1`.',
      comparisonTable: {
        title: 'Матриця порівняння PIM-SM (ASM) проти SSM проти BiDir-PIM',
        headers: ['Параметр проєкту', 'PIM-SM (ASM)', 'PIM-SSM (RFC 4607)', 'BiDir-PIM (RFC 5015)'],
        rows: [
          ['Типи дерев у таблиці', '`(*,G)` RPT + `(S,G)` SPT', 'Лише `(S,G)` SPT', 'Лише спільне дерево `(*,G)`'],
          ['Потреба в RP та MSDP?', 'Так (RP + MSDP/4610 для HA)', 'Ні (нуль RP, нуль MSDP)', 'Так (RP / Phantom RP; без MSDP)'],
          ['Інкапсуляція PIM Register', 'Так (FHR -> RP)', 'Ні', 'Ні (завжди нативний `(*,G)` угору)'],
          ['Сигналізація хостів', 'IGMPv2 або IGMPv3', 'IGMPv3 (`INCLUDE`) або `ssm-map`', 'IGMPv2 або IGMPv3'],
          ['Оптимальне навантаження', 'Загальний кампусний ASM (<5K `(S,G)`)', '1-до-багатьох відео/котирування (нульова атака на RP)', 'Багато-до-багатьох (трейдинг, VXLAN/ACI IPN, N>1000 джерел)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Приймачі шлють запити IGMP для `232.10.10.5` (`SSM`), але `show ip mroute` порожній і трансляція не стартує',
          causes: [
            'Застосунок або ОС приймача досі генерує IGMPv2 `(*,G)` Membership Reports (`232.10.10.5`), які IOS-XE відкидає для діапазону SSM за відсутності `ip igmp ssm-map`.',
            'Версія IGMP на інтерфейсі залишилася на типовому `v2` (`show ip igmp interface`) або на застарілому вузлі забуто `ip pim ssm default`.'
          ],
          resolution: [
            'Перевірте `show ip igmp interface <if>` і `show ip igmp groups detail`, щоб переконатися у приході `Flags: v3` проти `v2`.',
            'Увімкніть `ip igmp version 3` на SVI приймача й виправте стек хоста або налаштуйте `ip igmp ssm-map static` як документований місток для старого обладнання IGMPv2.'
          ]
        },
        {
          symptom:
            'У фабриці BiDir-PIM трафік від джерела доходить до RP, але обривається перед новим сегментом унизу або зациклюється через резервний лінк',
          causes: [
            'Транзитний комутатор чи маршрутизатор на шляху не має глобального `ip pim bidir-enable`, тому відхиляє вхідний `(*,G)` трафік із не-RPF інтерфейсів або ігнорує вибори DF.',
            'Для BiDir-груп помилково налаштовано класичний MSDP Anycast-RP замість Phantom RP `/30` проти `/29`.'
          ],
          resolution: [
            'Виконайте `show ip pim interface df` на кожному вузлі, перевіривши єдиного узгодженого `*DF Winner` на лінк.',
            'Підтвердьте `ip pim bidir-enable` на всіх маршрутизаторах і переведіть резервування BiDir RP на маршрутизацію найдовшого префікса Phantom RP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому SSM (`232.0.0.0/8`) принципово посилює безпеку мультикасту від підміни джерела порівняно з PIM-SM ASM?',
          a: 'У PIM-SM ASM будь-який зловмисний хост у мережі може надіслати пакети на `239.10.10.1` і запустити PIM Register на RP, перехопивши або засмітивши спільне дерево `(*,G)` всіх приймачів. В SSM приймачі явно підписуються на `(S,G)` через `IGMPv3 INCLUDE(S,G)`, будуючи дерево виключно до легітимного джерела `S` без жодного RP — пакети несанкціонованого відправника `S2` на ту саму групу `G` не збігаються з підпискою `(S,G)` та відкидаються на FHR.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому BiDir-PIM не можна поєднувати з MSDP Anycast-RP для високої доступності Rendezvous Point і яка архітектура його замінює?',
          a: 'MSDP Anycast-RP покладається на інкапсуляцію трафіку в PIM Register від FHR до RP, що запускає анонси MSDP `Source-Active` між RP. BiDir-PIM узагалі не шле PIM Register і не створює `(S,G)`! Замість цього в BiDir-PIM застосовують **Phantom RP**: два вузли ядра анонсують перекриті підмережі різної довжини (`/30` на Primary, `/29` на Secondary), що містять віртуальний RP IP, якого фізично немає на інтерфейсах — весь `(*,G)` трафік детерміновано прямує до ядра з довшим префіксом.',
          difficulty: 'Principal'
        },
        {
          q: 'Як BiDir-PIM запобігає L2/L3-петлям на спільних деревах `(*,G)` без використання перевірок RPF за адресою джерела?',
          a: 'Звичайний RPF звіряє вхідний інтерфейс із маршрутом до конкретного джерела `S`, чого немає в моделі `(*,G)` BiDir-PIM. Натомість BiDir-PIM проводить поінтерфейсні вибори **Designated Forwarder (DF)** для кожного RP (`Offer/Winner/Backoff`). На будь-якому сегменті лише один обраний маршрутизатор DF має право приймати кадри знизу та пересилати їх угору до RP, детерміновано розриваючи потенційні петлі.',
          difficulty: 'Senior'
        },
        {
          q: 'Що ламається миттєво при міграції корпоративної трансляції з `239.50.50.50` (ASM) на `232.50.50.50` (SSM), якщо польові датчики підтримують лише IGMPv2?',
          a: 'Звіти IGMPv2 Membership Reports не вміють вказувати IP джерела `S`, тому IOS-XE відкидає підписки IGMPv2 для груп SSM `232.0.0.0/8`. Поки датчики не оновлять до IGMPv3 (`224.0.0.22`), на шлюзі LHR слід увімкнути `ip igmp ssm-map enable` та `ip igmp ssm-map static <acl> <source-ip>` для синтезу `(S,G)` Join із вхідних звітів IGMPv2.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння побудови каналу PIM-SSM і виборів BiDir-PIM DF',
        objectives: [
          'Підтвердити чисту побудову дерева `(S,G)` у `232.0.0.0/8` без налаштованого RP.',
          'Спостерігати стан `(*,G)` BiDir-PIM і вибори переможця DF у спільному мультимаршрутизаторному сегменті.'
        ],
        steps: [
          'Увімкніть `ip pim ssm default` та `ip igmp version 3` на SVI приймача; підпишіться на `(172.16.80.10, 232.10.10.5)` і перевірте `flags: sTIZ` у `show ip mroute`.',
          'Увімкніть `ip pim bidir-enable` та привʼяжіть `239.200.0.0/16` до Phantom RP `/30` проти `/29` на двох ядрах.',
          'Перегляньте `show ip pim interface df`, вимкніть аплінк переможця DF і перевірте безперебійні повторні вибори DF.'
        ]
      }
    },
    {
      title: 'Source-Specific Multicast (`SSM 232.0.0.0/8`), elekcja BiDir-PIM DF i eliminacja zależności od wspólnego drzewa RP',
      designBrief:
        'Usuń kruchość wspólnego drzewa ASM oraz wyczerpanie TCAM `(S,G)` na dużej skali, dobierając świadomie SSM (`RFC 4607`) dla transmisji o znanym źródle oraz BiDir-PIM (`RFC 5015`) z elekcją DF dla struktur wiele-do-wielu.',
      overview:
        'Tradycyjny PIM-SM Any-Source Multicast (ASM) niesie podwójny koszt skalowania: transmisje jeden-do-wielu (IPTV, dane giełdowe) generują zbędny narzut rejestracji RP i wspólnego drzewa, podczas gdy ruch wiele-do-wielu (sale tradingowe, podkład VXLAN/ACI dla ruchu BUM, rozproszona telemetria) lawinowo zapełnia wpisy sprzętowe `(S,G)` w przełącznikach rdzenia (`N źródeł * M grup`). Source-Specific Multicast (SSM, RFC 4607) całkowicie eliminuje RP oraz drzewa `(*,G)`, wiążąc odbiorców wprost z `(S,G)` poprzez IGMPv3/MLDv2. Odwrotnie, Bidirectional PIM (BiDir-PIM) usuwa drzewa `(S,G)`, zachowując wyłącznie `(*,G)` nadzorowane przez elekcję Designated Forwarder (DF).',
      keyConcepts: [
        {
          term: 'Source-Specific Multicast (SSM, `232.0.0.0/8` / `FF3x::/32`)',
          detail:
            'W SSM każdy kanał multicast jest jednoznacznie identyfikowany przez parę `(S,G)` (`Źródło + Grupa`). Odbiorcy poznają adres `S` poza pasmem (SDP, REST lub katalog aplikacji) i wysyłają `IGMPv3 INCLUDE(S,G)` wprost do LHR, który buduje najkrótsze drzewo `(S,G)` bezpośrednio do `S` — z pominięciem RP, MSDP, PIM Register i drzew `(*,G)`.'
        },
        {
          term: 'Wymóg IGMPv3 oraz obejście IGMPv2 SSM-Mapping',
          detail:
            'Ponieważ IGMPv2 nie potrafi zakodować adresu źródła `S`, starsze odbiorniki IGMPv2 dołączające do `232.x.x.x` zawodzą po cichu, dopóki LHR nie przetłumaczy ich raportów przez `ip igmp ssm-map` (statyczna mapa `G -> S` lub DNS). Ważne: nigdy nie dodawaj RP dla `232.0.0.0/8` — IOS-XE blokuje stan RP dla zakresów SSM (`ip pim ssm default` lub `ip pim ssm range <acl>`).'
        },
        {
          term: 'Bidirectional PIM (`BiDir-PIM`, RFC 5015) wyłącznie z `(*,G)`',
          detail:
            'BiDir-PIM umożliwia dwukierunkowy ruch w górę i w dół jednego drzewa `(*,G)` zakotwiczonego w RP (lub Anycast/Phantom RP). Źródła nigdy nie wywołują PIM Register, a LHR nigdy nie przechodzi na SPT — każdy przełącznik rdzenia utrzymuje tylko `1` wpis `(*,G)` na grupę nawet przy `5,000` nadawcach, chroniąc TCAM `(S,G)`.'
        },
        {
          term: 'Elekcja BiDir-PIM Designated Forwarder (DF) (`Offer / Winner / Backoff`)',
          detail:
            'Ponieważ `(*,G)` w BiDir-PIM przyjmuje pakiety bez kontroli RPF per źródło, pętlom w segmentach Ethernet zapobiega wybór dokładnie jednego Designated Forwarder (DF) na RP i łącze. Routery wymieniają komunikaty PIM DF Offer/Winner, porównując `(AD do RP, metrykę do RP, najwyższe IP)`. Tylko DF przekazuje pakiety w górę w kierunku RP.'
        },
        {
          term: 'Wzorzec redundancji "Phantom RP" dla BiDir-PIM',
          detail:
            'Ponieważ BiDir-PIM NIE używa komunikatów PIM Register, klasyczny MSDP Anycast-RP nie zadziała! Zamiast niego stosuje się **Phantom RP**: `Core-1` rozgłasza loopback `/30` obejmujący adres RP (np. `10.255.255.2/30`, RP=`10.255.255.1`), podczas gdy `Core-2` rozgłasza mniej szczegółową maskę `/29` (`10.255.255.2/29`). Adres `.1` nie jest skonfigurowany na żadnym routerze — cały ruch kieruje się jednak symetrycznie do rdzenia z dłuższym prefiksem bez MSDP.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: dla SSM włącz `ip igmp version 3` na każdym SVI/porcie odbiorcy oraz spójne `ip pim ssm default` (lub niestandardową ACL rozszerzającą SSM na `239.x.x.x`) na wszystkich routerach. Dla BiDir-PIM włącz `ip pim bidir-enable` globalnie na KAŻDYM routerze PIM w domenie (mieszanie routerów bez BiDir na tranzycie łamie elekcję DF).',
        'Ograniczenia platformy: Catalyst 9300/9500/9600 (`IOS-XE 17.x`) i Catalyst 8000/ASR1K obsługują SSM sprzętowo oraz w QFP; dla `BiDir-PIM` zweryfikuj jawnie wsparcie sprzętowe konkretnego SKU/ASIC (`C9500/C9600/C9300X` vs ograniczone `C9200/C9200L`, które mogą nie obsługiwać BiDir lub kierować go do CPU). Ponadto BiDir-PIM nie może dzielić dokładnie tego samego RP IP ze zwykłym ASM MSDP Anycast-RP.',
        'Ostrzeżenie o ryzyku operacyjnym: niespójne wdrożenie `ip pim ssm range <acl>` (np. `239.100.0.0/16` jako SSM na LHR, lecz jako ASM w rdzeniu) powoduje wysyłanie `(S,G)` Join w rdzeń bez spójnego RP lub konflikty z odbiornikami `(*,G)`. Również włączenie BiDir tylko na części trasy powoduje ciche czarne dziury `RPF`/`DF`.',
        'Deterministyczny rollback: przed zmianą polityk zapisz `show ip pim rp mapping`, `show ip pim interface df` oraz `show ip igmp groups`. Przywróć standardowy SSM przez `ip pim ssm default` oraz usuń grupy testowe BiDir przez `no ip pim rp-address <bidir-rp> bidir` przed wyłączeniem `ip pim bidir-enable`.'
      ],
      cliTitles: [
        'Wdrożenie SSM (`232/8` + zakres własny) z IGMPv3 oraz BiDir-PIM z elekcją DF',
        'Weryfikacja kanału SSM, zwycięzcy BiDir DF oraz stanu SSM-Map'
      ],
      expected:
        'Simulated evidence: `show ip mroute 232.10.10.5` potwierdza natywny kanał SSM `(S,G)` (`flags: sTIZ`, gdzie `s` = SSM bez wpisu `(*,G)`), natomiast `show ip pim interface df` dowodzi wyboru `Core-9500` (`*10.255.1.1` / `*10.150.0.2`) jako BiDir Designated Forwarder dla `10.255.255.1`.',
      comparisonTable: {
        title: 'Macierz porównawcza PIM-SM (ASM) vs SSM vs BiDir-PIM',
        headers: ['Kryterium projektowe', 'PIM-SM (ASM)', 'PIM-SSM (RFC 4607)', 'BiDir-PIM (RFC 5015)'],
        rows: [
          ['Utrzymywane typy drzew', '`(*,G)` RPT + `(S,G)` SPT', 'Wyłącznie `(S,G)` SPT', 'Wyłącznie wspólne drzewo `(*,G)`'],
          ['Czy wymaga RP i MSDP?', 'Tak (RP + MSDP/4610 dla HA)', 'Nie (zero RP, zero MSDP)', 'Tak (RP / Phantom RP; bez MSDP)'],
          ['Enkapsulacja PIM Register', 'Tak (FHR -> RP)', 'Nie', 'Nie (zawsze natywne `(*,G)` w górę)'],
          ['Sygnalizacja hostów', 'IGMPv2 lub IGMPv3', 'IGMPv3 (`INCLUDE`) lub `ssm-map`', 'IGMPv2 lub IGMPv3'],
          ['Docelowa skala obciążeń', 'Ogólny kampus ASM (<5K `(S,G)`)', '1-do-wielu Wideo/Dane giełdowe (brak wektora na RP)', 'Wiele-do-wielu (Trading, VXLAN/ACI IPN, N>1000 źródeł)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Odbiorniki wysyłają zgłoszenia IGMP dla `232.10.10.5` (`SSM`), lecz `show ip mroute` jest puste i transmisja wideo nie rusza',
          causes: [
            'Aplikacja lub system odbiornika nadal nadaje raporty IGMPv2 `(*,G)` (`232.10.10.5`), które IOS-XE ignoruje w zakresie SSM bez skonfigurowanego `ip igmp ssm-map`.',
            'Wersja IGMP na interfejsie została domyślnie na `v2` (`show ip igmp interface`) lub pominięto `ip pim ssm default` w starszej konfiguracji.'
          ],
          resolution: [
            'Sprawdź `show ip igmp interface <if>` i `show ip igmp groups detail`, weryfikując `Flags: v3` vs `v2`.',
            'Włącz `ip igmp version 3` na SVI odbiornika i zaktualizuj stos hosta lub wdróż `ip igmp ssm-map static` jako udokumentowany pomost dla urządzeń IGMPv2.'
          ]
        },
        {
          symptom:
            'W sieci BiDir-PIM ruch ze źródła dociera do RP, lecz zamiera przed nowo podpiętym segmentem poniżej lub zapętla się przez łącze zapasowe',
          causes: [
            'Przełącznik lub router tranzytowy na trasie nie ma włączonego `ip pim bidir-enable`, przez co odrzuca ruch `(*,G)` z interfejsów niebędących RPF lub ignoruje komunikaty elekcji DF.',
            'Zamiast Phantom RP `/30` vs `/29` skonfigurowano błędnie klasyczny MSDP Anycast-RP dla grup BiDir.'
          ],
          resolution: [
            'Wykonaj `show ip pim interface df` na każdym przeskoku, potwierdzając spójnego `*DF Winner` na łączu.',
            'Zweryfikuj globalne `ip pim bidir-enable` na wszystkich routerach i przenieś HA dla BiDir RP na najdłuższy prefiks Phantom RP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego SSM (`232.0.0.0/8`) fundamentalnie wzmacnia odporność multicastu na podszywanie nieautoryzowanych źródeł względem PIM-SM ASM?',
          a: 'W PIM-SM ASM każdy nieuprawniony host w sieci może wysłać ruch na `239.10.10.1` i wywołać PIM Register do RP, wstrzykując fałszywy ruch na wspólne drzewo `(*,G)` wszystkich odbiorców. W SSM odbiorcy jawnie subskrybują `(S,G)` przez `IGMPv3 INCLUDE(S,G)`, budując drzewo wyłącznie do prawowitego źródła `S` bez żadnego RP — pakiety od obcego nadawcy `S2` na tę samą grupę `G` nie pasują do żadnej subskrypcji i są odrzucane na FHR.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nie można połączyć BiDir-PIM z MSDP Anycast-RP dla wysokiej dostępności Rendezvous Point i jaka architektura to zastępuje?',
          a: 'MSDP Anycast-RP opiera się na enkapsulacji pakietów w PIM Register od FHR do RP, co generuje ogłoszenia MSDP `Source-Active` między RP. BiDir-PIM w ogóle nie wysyła PIM Register i nie tworzy wpisów `(S,G)`! Zamiast tego stosuje się **Phantom RP**: dwa rdzenie rozgłaszają zachodzące na siebie podsieci różnej długości (`/30` na Primary, `/29` na Secondary) zawierające wirtualny RP IP nieprzypisany do żadnego interfejsu — cały ruch `(*,G)` trafia deterministycznie do rdzenia o dłuższym prefiksie.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób BiDir-PIM zapobiega pętlom przekazywania na wspólnych drzewach `(*,G)` bez sprawdzania RPF względem adresu źródła?',
          a: 'Klasyczny RPF weryfikuje interfejs wejściowy względem konkretnego źródła `S`, które w modelu `(*,G)` BiDir-PIM nie występuje. Zamiast tego BiDir-PIM przeprowadza na każdym łączu per-RP elekcję **Designated Forwarder (DF)** (`Offer/Winner/Backoff`). W każdej podsieci wyłącznie jeden wybrany router DF ma prawo odbierać ramki z dołu i przekazywać je w górę do RP, deterministycznie przerywając pętle.',
          difficulty: 'Senior'
        },
        {
          q: 'Co psuje się natychmiast podczas migracji transmisji z `239.50.50.50` (ASM) na `232.50.50.50` (SSM), gdy starsze czujniki terenowe mówią wyłącznie w IGMPv2?',
          a: 'Raporty IGMPv2 Membership Reports nie zawierają adresu źródła `S`, więc IOS-XE odrzuca zgłoszenia IGMPv2 dla grup SSM `232.0.0.0/8`. Dopóki czujniki nie przejdą na IGMPv3 (`224.0.0.22`), należy włączyć na bramie LHR `ip igmp ssm-map enable` i `ip igmp ssm-map static <acl> <source-ip>`, syntetyzując `(S,G)` Join z raportów IGMPv2.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie budowy kanału PIM-SSM oraz elekcji BiDir-PIM DF',
        objectives: [
          'Potwierdzić budowę czystego drzewa `(S,G)` w `232.0.0.0/8` bez skonfigurowanego RP.',
          'Zaobserwować stan `(*,G)` BiDir-PIM oraz wybór zwycięzcy DF w segmencie współdzielonym.'
        ],
        steps: [
          'Włącz `ip pim ssm default` i `ip igmp version 3` na SVI odbiornika; dołącz do `(172.16.80.10, 232.10.10.5)` i zweryfikuj `flags: sTIZ` przez `show ip mroute`.',
          'Włącz `ip pim bidir-enable` i powiąż `239.200.0.0/16` z Phantom RP `/30` vs `/29` na dwóch routerach rdzenia.',
          'Sprawdź `show ip pim interface df`, wyłącz uplink zwycięskiego DF i zweryfikuj płynną reelekcję DF.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. rt-mcast-ot-scada-video-tshoot
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mcast-ot-scada-video-tshoot',
    {
      title: 'Діагностика промислового OT SCADA/відео-мультикасту: збої RPF, пороги TTL, зависання mroute та заливання',
      designBrief:
        'Виконуйте системний траблшутинг L1-до-ASIC для зламаного OT SCADA (CIP/EtherNet-IP/IEC 61850) і IP-відеомультикасту на Catalyst 9000 — виявляючи типові TTL=1, асиметричні RPF-відкидання, тайм-аути неактивності mroute та розсинхронізацію OIF у UADP.',
      overview:
        'Діагностика промислового мультикасту зазнає провалу, коли інженери застосовують підходи юнікасту (`ping` і `traceroute` не показують стану мультикастного пересилання). У виробничих мережах OT (Allen-Bradley EtherNet/IP Class 1 I/O, IEC 61850 MMS, сервери SCADA) та системах IP-відеонагляду домінують чотири класи відмов: контролери/камери шлють IP-пакети з `TTL=1` (дропаються на першому L3-шлюзі), асиметрія через фаєрволи/WAN провокує тихі збої RPF, пульсуюча телеметрія потрапляє на 3-хвилинне старіння `(S,G)` (`mroute` stall), а розсинхронізація `OIF` в ASIC UADP або заливання snooping виводять із ладу 100M інтерфейси PLC.',
      keyConcepts: [
        {
          term: 'Пастка `TTL=1` і порогу `ip pim multicast-boundary`',
          detail:
            'Багато OT PLC, IP-камер і RTP-кодерів типово виставляють у заголовку IP `TTL=1`, щоб не випускати кадри за межі підмережі. На першому L3 SVI IOS-XE зменшує TTL до `0` і тихо відкидає пакет (до PIM Register і маршрутизації!). Навпаки, команда `ip multicast ttl-threshold <n>` на інтерфейсі навмисно блокує транзитний мультикаст із нижчим TTL — корисно для периметра, фатально за помилки.'
        },
        {
          term: 'Асиметрична маршрутизація й ознаки збою RPF (`RPF failed`)',
          detail:
            'Якщо юнікаст від сервера SCADA проходить крізь фаєрвол (`FW1`), а мультикаст прямує обхідним ядром (`R2`), `R2` приймає потік на інтерфейсі, що суперечить його юнікастному RIB (`FW1`). `show ip mroute count` одразу показує зростання лічильника `RPF failed`, а `show ip rpf <source>` точно вказує на розбіжність інтерфейсів.'
        },
        {
          term: '3-хвилинне старіння `(S,G)` і втрати на рідкісній телеметрії SCADA',
          detail:
            'PIM-SM видаляє неактивний стан `(S,G)` через 180 секунд (`00:03:00`), якщо потік падає до нуля. Рідкісна OT-телеметрія (наприклад, 1 сплеск кожні 4 хвилини) руйнує SPT `(S,G)` між циклами, змушуючи FHR щоразу повторно реєструватися через RP і перемикати SPT — нерідко гублячи перші 1–2 UDP-пакети на початку передачі.'
        },
        {
          term: 'Розсинхронізація апаратного ASIC і площини керування (аудит `FED` OIF)',
          detail:
            'На комутаторах Catalyst 9300/9500 UADP `show ip mroute` відображає намір площини керування, тоді як `show platform software fed switch active ip multicast groups` показує реальний запрограмований в ASIC індекс реплікації (`RI`) і маску портів `OIF`. Відсутній `OIF` або прапор `CPU` у FED пояснює, чому ASIC дропає чи перекидає на CPU потік, який у RIB виглядає справним.'
        },
        {
          term: 'Робочий процес `mtrace` та безпечний тест `ip igmp static-group`',
          detail:
            'Ніколи не чекайте на тестування камер користувачами. Для перевірки дерева L3 використовуйте тимчасовий `ip igmp static-group <group>` (пересилає в ASIC без навантаження на CPU!) або `mtrace <src> <dst> <group>`, щоб миттєво розмежувати поламку в L3 PIM (`FHR -> RP -> LHR`) та в L2 доступі (`LHR -> IGMP Snooping -> Приймач`), і приберіть тестовий запис після діагностики.'
        }
      ],
      architectureDetails: [
        'Передумови: перед розбором інциденту OT/відео уточніть точні `(Source IP, Group IP, VLAN ID)`, зʼясуйте версію IGMP приймачів (`v2` чи `v3`) і зніміть базовий `show ip mroute <group> count` за 10 секунд, щоб відділити відсутність вхідного потоку від RPF-відмов чи порожнього OIF.',
        'Обмеження платформи: комутатори доступу Catalyst 9200/9300, підключені до старих `100 Mbps` PLC, не витримають залитих багатомегабітних відеопотоків — завжди перевіряйте `show interfaces` input/output drops. Також памʼятайте, що `ip igmp join-group` перенаправляє трафік на CPU switch (`punt`), тож НІКОЛИ не лишайте `ip igmp join-group` на високобітрейтних (>5–10 Mbps) потоках — застосовуйте `ip igmp static-group`!',
        'Попередження про операційний ризик: глобальне вимкнення IGMP snooping (`no ip igmp snooping`) як «швидкий фікс» у цеху OT заливає кожен відеопотік на всі 100M порти PLC, часто доводячи вбудовані Ethernet-стеки PLC до перевантаження watchdog і зупинки виробничої лінії.',
        'Детермінований відкат: приберіть усі тимчасові діагностичні `ip igmp join-group`, `ip igmp static-group` або перевизначення `ip mroute` одразу після локалізації хопа (`no ip igmp static-group <g>`). Відновіть змінені пороги `ttl-threshold` чи ACL `multicast-boundary` зі знімків до інциденту.'
      ],
      cliTitles: [
        'Безпечне L3-закріплення мультикасту (`static-group` vs `join-group`) та периметрове обмеження',
        'Послідовність CLI-тріажу мультикасту та модельні сигнатури несправностей'
      ],
      expected:
        'Simulated evidence: `show ip mroute 239.160.10.20 count` виявляє `4806` відкидань `RPF failed` із `4820` отриманих пакетів від `10.200.5.50`, чітко локалізуючи асиметричний маршрут ще до перевірки нижнього IGMP snooping або кінцевих камер.',
      comparisonTable: {
        title: 'Матриця симптомів та першопричин аварій мультикасту',
        headers: ['Спостережуваний симптом', 'Ключова команда діагностики', 'Сигнатура першопричини', 'Точне виправлення'],
        rows: [
          ['FHR не створює `(S,G)`, хоч кодер шле трафік', 'SPAN/EPC на вхідному порту FHR', 'Вхідний IP-пакет має `TTL=1`', 'Підвищити `TTL >= 16` на камері/PLC'],
          ['`Packets received` росте, `Forwarding` = 0', '`show ip mroute <g> count`', 'Зростає стовпець `RPF failed`', 'Вирівняти IGP або додати `ip mroute`'],
          ['`(S,G)` є, `OIF` порожній (`Null`)', '`show ip mroute <g>` / `show ip igmp groups`', 'Немає запиту LHR або блок у `boundary` ACL', 'Виправити IGMP querier/версію чи `multicast boundary`'],
          ['`OIF` містить `Vlan160`, але приймачі глухі', '`show ip igmp snooping groups vlan 160`', 'Брак порту `mrouter` чи колізія `239.0.0.x`', 'Перевірити PIM/Querier або винести з `x.0.0.y`'],
          ['Площина керування ОК, ASIC губить кадри', '`show platform software fed ... multicast`', 'Розсинхрон `OIF` чи `RI` в UADP FED', 'Перевірити шаблон SDM або оновити групу']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Відеопотік H.264 10 Mbps (`TTL=16`) заходить у `Vlan10` на FHR, `show ip mroute` показує `(10.200.5.50, 239.160.10.20)` з `0 packets forwarded`, а CPU FHR підскакує до 70%',
          causes: [
            'Інженер залишив на SVI ядра діагностичну команду `ip igmp join-group 239.160.10.20`, змушуючи ASIC UADP відправляти всі 10 Mbps UDP-кадрів на CPU комутатора.',
            'Або на FHR помилково задано `ip multicast boundary` / надто низький `ip pim register-rate-limit`.'
          ],
          resolution: [
            'Перевірте `show running-config | include join-group` та `show processes cpu platform sorted`.',
            'Негайно замініть `ip igmp join-group` на `ip igmp static-group` (пересилається виключно в ASIC без punt на CPU) для імітації приймачів.'
          ]
        },
        {
          symptom:
            'Пакети EtherNet/IP multicast I/O від PLC Rockwell проходять L2-транк без проблем, але зникають на першому ж L3-маршрутизованому переході',
          causes: [
            'Заводські налаштування EtherNet/IP Class 1 multicast ставлять у IP-заголовок `TTL=1`, тому L3 SVI зменшує TTL до `0` і тихо відкидає кадри.',
            'Або адреса групи `239.192.x.x` заблокована периметровим ACL `ip multicast boundary`.'
          ],
          resolution: [
            'Зробіть захоплення Embedded Packet Capture (`monitor capture`) на вхідному порту PLC, щоб побачити точний `TTL` і адресу призначення.',
            'Збільште параметр `TTL` на адаптері PLC (`>= 8`) або перемкніть зʼєднання вводу/виводу з Multicast на Unicast.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому команда `ip igmp join-group 239.160.10.20`, залишена на SVI ядра Catalyst 9500 під час тесту 150 Mbps відеопотоку, навантажує CPU маршрутизації, і яка команда тестує безпечно в апаратурі?',
          a: '`ip igmp join-group` перетворює сам комутатор на IP-приймача, наказуючи ASIC UADP перенаправляти кожен пакет потоку в інтерфейс CPU (`process-switched`) для обробки сокетами. На потоках 150 Mbps це забиває черги CoPP і блокує маршрутні протоколи. Натомість завжди застосовуйте `ip igmp static-group <group>`, який формує апаратну маску портів `OIF` без підйому пакетів на CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Як за 15 секунд із CLI IOS-XE довести, чи нульовий прийом мультикасту спричинений асиметричним шляхом фаєрвола або ж відсутністю запиту IGMP знизу?',
          a: 'Виконайте `show ip mroute <group> count` і порівняйте `Other: RPF failed` зі списком `OIF`. Якщо `RPF failed` швидко росте поруч із `Packets received`, трафік приходить не з того інтерфейсу через асиметрію юнікаст/мультикаст (`show ip rpf <src>` покаже де саме). Якщо `RPF failed` = `0`, пакети входять чисто, а `Outgoing interface list` = `Null` — проблема в підписці IGMP/snooping нижче.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому промислові системи OT SCADA й IP-камери часто справно працюють у межах одного VLAN, але миттєво відмовляють через один L3-перехід попри здорові PIM-SM і RP?',
          a: 'Багато протоколів OT PLC (наприклад, EtherNet/IP Class 1 I/O) і IP-камери типово формують IP-пакети з `TTL=1` для локалізації в цеховій підмережі. Щойно такий пакет потрапляє на L3 SVI, IOS-XE зменшує TTL з `1` до `0` і відкидає його до PIM Register — причому без утворення жодного запису `(S,G)` в `mroute`, тож лише захоплення вхідних кадрів викриває `ttl 1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що діагностує утиліта `mtrace <source> <receiver> <group>`, чого зовсім не бачить звичайний ICMP `traceroute`?',
          a: 'Звичайний `traceroute` відстежує прямий юнікастний шлях від джерела до отримувача. Натомість `mtrace` рухається **у зворотному напрямку** активним деревом мультикасту від Last-Hop Router (`receiver`) до `source` через запити IGMP Traceroute, звітуючи на кожному кроці сусіда RPF, протокол PIM/IGMP, пороги TTL і точні покрокові втрати чи причини відмови.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика модельованих збоїв TTL=1, асиметричного RPF та `static-group`',
        objectives: [
          'Відрізнити відкидання `RPF failed` від втрат `Null OIF` через `show ip mroute count`.',
          'Перевірити суто апаратну симуляцію приймача через `ip igmp static-group` без punt на CPU.'
        ],
        steps: [
          'Додайте асиметричний статичний юнікаст-маршрут на транзитному вузлі, щоб `show ip rpf` суперечив реальному вхідному лінку мультикасту.',
          'Зафіксуйте зростання `RPF failed` у `show ip mroute <g> count`, виправте маршрут через `ip mroute` і переконайтеся у зростанні `Forwarding`.',
          'Застосуйте `ip igmp static-group` на ізольованому SVI та перевірте активацію `OIF` у `show platform software fed ... multicast`.'
        ]
      }
    },
    {
      title: 'Rozwiązywanie problemów multicast OT SCADA i wideo: błędy RPF, progi TTL, zastoje mroute i zalewanie',
      designBrief:
        'Prowadź metodyczny triage od L1 do ASIC dla uszkodzonego ruchu multicast OT SCADA (CIP/EtherNet-IP/IEC 61850) i monitoringu IP na Catalyst 9000 — wykrywając domyślne TTL=1, asymetryczne porażki RPF, wygasanie mroute oraz desynchronizację OIF w UADP.',
      overview:
        'Rozwiązywanie problemów multicast zawodzi, gdy inżynierowie traktują go jak ruch unicast (`ping` i `traceroute` nie pokazują stanu przekazywania multicast). W zakładach OT (Allen-Bradley EtherNet/IP Class 1 I/O, IEC 61850 MMS, historyzatory SCADA) oraz sieciach kamer IP dominują cztery klasy awarii: sterowniki/kamery nadające pakiety IP z `TTL=1` (odrzucane na pierwszej bramie L3), asymetryczny routing przez firewalle/WAN wywołujący ciche dropy RPF, impulsowa telemetria trafiająca w 3-minutowe wygaszanie `(S,G)` (`mroute` stall) oraz desynchronizacja `OIF` w ASIC UADP lub zalewanie snooping nasycające porty 100M PLC.',
      keyConcepts: [
        {
          term: 'Pułapka `TTL=1` i progu `ip pim multicast-boundary`',
          detail:
            'Wiele sterowników OT PLC, kamer IP i koderów RTP domyślnie ustawia w nagłówku IP `TTL=1`, aby ruch nie opuszczał lokalnej podsieci. Na pierwszym SVI L3 IOS-XE zmniejsza TTL do `0` i po cichu odrzuca pakiet (zanim zajdzie PIM Register lub routing!). Z kolei `ip multicast ttl-threshold <n>` na interfejsie celowo wycina tranzytowy multicast z niższym TTL — świetne na brzegu, zgubne przy omyłkowej konfiguracji.'
        },
        {
          term: 'Asymetryczny routing i sygnatury awarii RPF (`RPF failed`)',
          detail:
            'Gdy ruch unicast z serwera SCADA przechodzi przez firewall (`FW1`), a multicast płynie łączem omijającym w rdzeniu (`R2`), `R2` odbiera strumień na interfejsie niezgodnym z własną tablicą unicast RIB (`FW1`). `show ip mroute count` pokazuje rosnący licznik `RPF failed`, a `show ip rpf <source>` wskazuje dokładny rozjazd interfejsów.'
        },
        {
          term: '3-minutowe wygaszanie `(S,G)` i zaniki rzadkiej telemetrii SCADA',
          detail:
            'PIM-SM usuwa nieaktywny wpis `(S,G)` po 180 sekundach (`00:03:00`), gdy transmisja ustanie. Rzadka telemetria OT (np. 1 seria co 4 minuty) zrywa drzewo SPT `(S,G)` pomiędzy cyklami, wymuszając na FHR każdorazową ponowną rejestrację przez RP i przełączenie SPT — często gubiąc pierwsze 1–2 ramki UDP każdej transmisji.'
        },
        {
          term: 'Desynchronizacja sprzętowego ASIC względem płaszczyzny sterowania (audyt `FED` OIF)',
          detail:
            'Na przełącznikach Catalyst 9300/9500 UADP `show ip mroute` pokazuje intencję płaszczyzny sterowania, natomiast `show platform software fed switch active ip multicast groups` ujawnia realnie zaprogramowany w ASIC indeks replikacji (`RI`) i maskę portów `OIF`. Brak `OIF` lub flaga `CPU` w FED tłumaczy, dlaczego ASIC gubi lub kieruje do CPU strumień wyglądający zdrowo w RIB.'
        },
        {
          term: 'Procedura `mtrace` i bezpieczny test sprzętowy `ip igmp static-group`',
          detail:
            'Nigdy nie czekaj na testy kamer przez użytkowników. Do izolacji L3 używaj tymczasowego `ip igmp static-group <group>` (działa w ASIC bez obciążania CPU!) lub `mtrace <src> <dst> <group>`, rozdzielając uszkodzenia L3 PIM (`FHR -> RP -> LHR`) od dostępu L2 (`LHR -> IGMP Snooping -> Odbiorca`), i posprzątaj wpis po teście.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed analizą incydentu OT/wideo potwierdź dokładną trójkę `(Source IP, Group IP, VLAN ID)`, sprawdź wersję IGMP odbiorników (`v2` vs `v3`) i zbierz bazowy `show ip mroute <group> count` z 10 sekund, aby oddzielić brak ruchu wejściowego od porażki RPF czy pustego OIF.',
        'Ograniczenia platformy: przełączniki dostępowe Catalyst 9200/9300 obsługujące starsze `100 Mbps` PLC nie przetrwają zalania wielomegabajtowymi strumieniami wideo — zawsze sprawdzaj liczniki `show interfaces` input/output drops. Pamiętaj też, że `ip igmp join-group` kieruje ruch na CPU przełącznika (`punt`), więc NIGDY nie zostawiaj `ip igmp join-group` dla szybkiego ruchu (>5–10 Mbps) — używaj wyłącznie `ip igmp static-group`!',
        'Ostrzeżenie o ryzyku operacyjnym: globalne wyłączenie IGMP snooping (`no ip igmp snooping`) jako „szybka naprawa” w fabryce OT zalewa każdy strumień wideo na wszystkie porty 100M PLC, wielokrotnie zawieszając wbudowane stosy Ethernet sterowników PLC i zatrzymując linie produkcyjne.',
        'Deterministyczny rollback: usuń tymczasowe polecenia `ip igmp join-group`, `ip igmp static-group` lub nadpisania `ip mroute` zaraz po izolacji usterki (`no ip igmp static-group <g>`). Przywróć zmodyfikowane progi `ttl-threshold` i listy ACL `multicast-boundary` ze zrzutów sprzed zmiany.'
      ],
      cliTitles: [
        'Bezpieczne przypięcie multicast L3 (`static-group` vs `join-group`) i izolacja brzegowa',
        'Sekwencja komend triage multicast i symulowane sygnatury błędów'
      ],
      expected:
        'Simulated evidence: `show ip mroute 239.160.10.20 count` ujawnia `4806` odrzuceń `RPF failed` spośród `4820` odebranych pakietów od `10.200.5.50`, precyzyjnie lokalizując asymetrię tras jeszcze przed sprawdzeniem IGMP snooping lub kamer.',
      comparisonTable: {
        title: 'Macierz objawów awarii multicast i przyczyn źródłowych',
        headers: ['Obserwowany objaw', 'Główna komenda diagnostyczna', 'Sygnatura przyczyny', 'Właściwa naprawa'],
        rows: [
          ['FHR nie tworzy `(S,G)`, choć koder nadaje', 'SPAN/EPC na porcie wejściowym FHR', 'Pakiet IP źródła ma `TTL=1`', 'Podnieś `TTL >= 16` w kamerze/PLC'],
          ['`Packets received` rośnie, `Forwarding` = 0', '`show ip mroute <g> count`', 'Rośnie kolumna `RPF failed`', 'Napraw symetrię IGP lub dodaj `ip mroute`'],
          ['`(S,G)` istnieje, `OIF` jest puste (`Null`)', '`show ip mroute <g>` / `show ip igmp groups`', 'Brak zgłoszenia LHR lub blokada `boundary` ACL', 'Napraw IGMP querier/wersję lub `multicast boundary`'],
          ['`OIF` zawiera `Vlan160`, odbiorcy nic nie mają', '`show ip igmp snooping groups vlan 160`', 'Brak portu `mrouter` lub kolizja `239.0.0.x`', 'Napraw PIM/Querier lub przenieś spoza `x.0.0.y`'],
          ['Płaszczyzna sterowania OK, ASIC gubi ramki', '`show platform software fed ... multicast`', 'Rozjazd `OIF` lub `RI` w UADP FED', 'Sprawdź skalę SDM lub odśwież wpis']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Strumień kamery H.264 10 Mbps (`TTL=16`) dociera do `Vlan10` na FHR, `show ip mroute` wykazuje `(10.200.5.50, 239.160.10.20)` z `0 packets forwarded`, a CPU FHR skacze do 70%',
          causes: [
            'Inżynier zostawił na SVI rdzenia komendę testową `ip igmp join-group 239.160.10.20`, zmuszając ASIC UADP do przesyłania wszystkich 10 Mbps ramek UDP do CPU przełącznika.',
            'Lub skonfigurowano błędną listę `ip multicast boundary` / zbyt niski `ip pim register-rate-limit` na FHR.'
          ],
          resolution: [
            'Sprawdź `show running-config | include join-group` oraz `show processes cpu platform sorted`.',
            'Natychmiast zamień `ip igmp join-group` na `ip igmp static-group` (przełączane sprzętowo w ASIC bez angażowania CPU) podczas symulowania odbiorców.'
          ]
        },
        {
          symptom:
            'Ramki EtherNet/IP multicast I/O ze sterownika PLC Rockwell przechodzą płynnie przez trunk L2, lecz znikają na pierwszym przeskoku routowanym L3',
          causes: [
            'Domyślne pakiety EtherNet/IP Class 1 multicast opuszczają PLC z nagłówkiem IP `TTL=1`, więc SVI L3 zmniejsza TTL do `0` i po cichu je odrzuca.',
            'Lub adres grupy `239.192.x.x` jest wycięty przez ACL `ip multicast boundary`.'
          ],
          resolution: [
            'Uruchom Embedded Packet Capture (`monitor capture`) na porcie wejściowym PLC, aby odczytać dokładny `TTL` i grupę docelową.',
            'Podnieś parametr `TTL` multicastu na karcie PLC (`>= 8`) albo przełącz połączenie I/O z Multicast na Unicast.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pozostawienie `ip igmp join-group 239.160.10.20` na SVI rdzenia Catalyst 9500 podczas testu strumienia wideo 150 Mbps obciąża CPU routingu i jaka komenda testuje bezpiecznie w sprzęcie?',
          a: '`ip igmp join-group` czyni sam przełącznik odbiorcą IP, nakazując ASIC UADP kierować każdy pasujący pakiet do CPU (`process-switched`), by przełącznik mógł odpowiadać na gniazda/ping. Przy 150 Mbps wysyca to kolejki CoPP multicast i dusi ruch sterujący. Zawsze używaj w zamian `ip igmp static-group <group>`, która wpisuje port do sprzętowej maski `OIF` bez kierowania ruchu na CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak w 15 sekund z CLI IOS-XE udowodnić, czy brak ruchu multicast wynika z asymetrycznej ścieżki przez firewall, czy z braku zgłoszenia IGMP w warstwie dostępowej?',
          a: 'Wykonaj `show ip mroute <group> count` i porównaj `Other: RPF failed` ze stanem `OIF`. Jeśli `RPF failed` rośnie równo z `Packets received`, pakiety wchodzą niewłaściwym interfejsem z powodu asymetrii unicast/multicast (`show ip rpf <src>` wskaże dokładnie gdzie). Gdy `RPF failed` = `0`, a `Outgoing interface list` = `Null`, ścieżka w górę jest sprawna i zawiódł dół (IGMP/snooping).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przemysłowe systemy OT SCADA i kamery IP działają bez zarzutu w jednym VLAN-ie, ale zawodzą za jednym przeskokiem L3 mimo zdrowych PIM-SM i RP?',
          a: 'Wiele protokołów OT PLC (EtherNet/IP Class 1 I/O) oraz kamer IP domyślnie nadaje z IP `TTL=1`, by ograniczyć multicast do podsieci lokalnej. Gdy pakiet trafia na SVI L3, IOS-XE dekrementuje TTL z `1` do `0` i wyrzuca ramkę jeszcze przed PIM Register — bez utworzenia żadnego wpisu `(S,G)` w `mroute`, więc dopiero przechwycenie ruchu wejściowego ujawnia `ttl 1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co diagnozuje narzędzie `mtrace <source> <receiver> <group>`, czego całkowicie nie widzi standardowy ICMP `traceroute`?',
          a: 'Standardowy `traceroute` bada ścieżkę unicast w przód od źródła do odbiorcy. `mtrace` wędruje **wstecz** po aktywnym drzewie multicast od Last-Hop Routera (`receiver`) w stronę `source` przy użyciu pakietów IGMP Traceroute, raportując na każdym przeskoku sąsiada RPF, protokoły PIM/IGMP, progi TTL oraz dokładną liczbę straconych pakietów lub powód odrzucenia.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnoza symulowanych awarii TTL=1, asymetrycznego RPF oraz `static-group`',
        objectives: [
          'Rozdzielić odrzucenia `RPF failed` od braków `Null OIF` za pomocą `show ip mroute count`.',
          'Zweryfikować wyłącznie sprzętową symulację odbiorcy poprzez `ip igmp static-group` bez obciążenia CPU.'
        ],
        steps: [
          'Dodaj asymetryczną statyczną trasę unicast na routerze tranzytowym, tak aby `show ip rpf` nie zgadzał się z rzeczywistym łączem wejściowym multicastu.',
          'Obserwuj wzrost `RPF failed` w `show ip mroute <g> count`, skoryguj poprzez `ip mroute` i potwierdź wzrost licznika `Forwarding`.',
          'Zastosuj `ip igmp static-group` na odizolowanym SVI i zweryfikuj aktywację `OIF` w `show platform software fed ... multicast`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. rt-qos-trust-dscp-cos-boundary
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-qos-trust-dscp-cos-boundary',
    {
      title: 'Межі довіри QoS підприємства (телефон/AP/комутатор), відображення DSCP-у-CoS і Table-Map на Catalyst 9000',
      designBrief:
        'Запровадьте межі нульової довіри QoS на шафах Catalyst 9000 через MQC `trust device`, профілі Auto-QoS/RFC 8325 для точок доступу й трансляцію `table-map` DSCP/CoS — без помилок застарілого `mls qos`.',
      overview:
        'Якість обслуговування (QoS) руйнується в той момент, коли комутатор доступу або скидає легітимні мітки голосу/відео на порту точки доступу, або сліпо довіряє довільним тегам `DSCP 46 (EF)` від некерованої робочої станції. На відміну від старих платформ Catalyst 3750/4500 із глобальним `mls qos`, Catalyst 9000 IOS-XE працює виключно на Modular QoS CLI (MQC) із політиками `table-map`. Архітектори повинні будувати чіткі межі довіри за ролями пристроїв: недовірені порти ПК (скидання у `DSCP 0`), умовна довіра CDP/LLDP-MED для IP-телефонів (`trust device cisco-phone`), транки Wi-Fi AP зі збереженням DSCP/WMM (RFC 8325) і перетворення `table-map` між 6-бітним L3 DSCP та 3-бітним L2 `802.1p CoS`.',
      keyConcepts: [
        {
          term: 'Умовна проти безумовної межі довіри QoS',
          detail:
            'ПК та IoT-пристрої є **недовіреними** — вхідна `service-policy` обнуляє DSCP/CoS до `0` (`default`) або класифікує довірені софтфони строго за ACL/IP. IP-телефони в ланцюжку перед ПК використовують умовну довіру (`trust device cisco-phone`), зберігаючи `CoS 5`/`DSCP 46` ЛИШЕ у голосовому VLAN при очищенні трафіку ПК у `0`. Точки доступу Wi-Fi та міжкомутаторні транки використовують безумовний `trust dscp`.'
        },
        {
          term: 'Заміна застарілого `mls qos` на IOS-XE MQC',
          detail:
            'На Catalyst 9000 (`UADP 2.0/3.0`) команд `mls qos` не існує. Типово (без привʼязаної політики QoS) Catalyst 9000 **зберігають вхідні значення DSCP** недоторканими через L2/L3 переходи (`довіра неявна` до перемаркування), одночасно обслуговуючи черги за мітками (`CS6`/`EF`). Саме явне приєднання вхідної MQC `service-policy` створює примусову межу довіри й контролю швидкості.'
        },
        {
          term: 'Механіка перетворення DSCP-у-CoS та CoS-у-DSCP через `table-map`',
          detail:
            'DSCP займає 6 біт (`0–63`), тоді як `802.1Q` `CoS` має лише 3 біти (`0–7`). Типово старші 3 біти DSCP (IP Precedence `DSCP >> 3`) задають CoS: `EF (46)` -> `CoS 5`, `AF41 (34)` -> `CoS 4`, `CS6 (48)` -> `CoS 6`, `AF21 (18)` -> `CoS 2`. Явні `table-map` змінюють стандартну відповідність (наприклад, точно переводячи сигналізацію SIP `AF31/CS3` у `CoS 3` або уніфікуючи нестандартні мітки).'
        },
        {
          term: 'Транки точок доступу Wi-Fi та узгодження WMM за RFC 8325',
          detail:
            'Оскільки точки доступу Cisco Catalyst 9100 інкапсулюють клієнтські Wi-Fi кадри в CAPWAP (`UDP 5246/5247`), порт комутатора доступу бачить лише зовнішні заголовки IP (`DSCP`) і Ethernet `CoS`. Узгодження категорій WMM (`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`) за RFC 8325 на контролері 9800 WLC із `trust dscp` на порту AP зберігає пріоритет голосу між проводом і ефіром.'
        },
        {
          term: 'Захист площини керування (дисципліна довіри `CS6/CS7`)',
          detail:
            'Ніколи не перемарковуйте масово `DSCP 48 (CS6)` або `DSCP 56 (CS7)` у `0` на маршрутних/інфраструктурних транках — hello-пакети OSPF, BGP, BFD і PIM використовують `CS6` (`IPP 6`), щоб виживати під час перевантаження лінку. Натомість на клієнтських портах доступу очищайте надіслані робочими станціями `CS6/CS7` до `DSCP 0`.'
        }
      ],
      architectureDetails: [
        'Передумови: зафіксуйте єдину корпоративну матрицю PHB (`EF 46` Голос, `CS4 32`/`AF41 34` Відео, `CS3 24`/`AF31 26` Сигналізація + `CS6` Керування, `AF21 18` Транзакції, `CS1 8` Фоновий, `DF 0` Загальний), перевірте роботу CDP/LLDP на портах IP-телефонів і звірте шаблони MQC перед розгортанням.',
        'Обмеження платформи: апаратура UADP на Catalyst 9200/9300 перевикористовує спільні мітки QoS TCAM між інтерфейсами з ідентичним `policy-map` — уникайте створення індивідуальних policy-map на кожен порт, інакше вичерпаєте таблицю міток! Памʼятайте також, що нетегований native VLAN на 802.1Q-транках не містить заголовка `802.1Q` і не несе бітів `CoS` — спирайтеся на `DSCP`.',
        'Попередження про операційний ризик: випадкове застосування політики «обнулити все до DSCP 0» на порт точки доступу AP або магістральний порт-канал знищує всі мітки Teams/VoIP/CAPWAP ще до виходу на WAN-маршрутизатор. А залишення портів ПК повністю довіреними без обмежувача `EF` дає змогу одній станції переповнити голосову чергу.',
        'Детермінований відкат: збережіть базові `show running-config` і `show policy-map interface`. Відкотіть помилкову політику довіри через `interface range ...` -> `no service-policy input <policy-name>` (ніколи не видаляйте глобальний обʼєкт `policy-map`, доки він прикріплений до інтерфейсів!).'
      ],
      cliTitles: [
        'Межі довіри MQC на Catalyst 9300: недовірений ПК, телефон+ПК і порт AP',
        'Перевірка активної межі довіри, Table-Map та лічильників маркування MQC'
      ],
      expected:
        'Simulated evidence: `show policy-map interface GigabitEthernet1/0/10 input` підтверджує умовну довіру `Device Trust: cisco-phone`, автентифіковану через CDP (`SEP001EBD441122`), зі збереженням голосових міток у VLAN 110, тоді як недовірені порти очищують сторонні теги політикою `PM_UNTRUSTED_ACCESS`.',
      comparisonTable: {
        title: 'Матриця меж довіри QoS підприємства (Catalyst 9000 IOS-XE)',
        headers: ['Роль порту', 'Рекомендована довіра MQC', 'Дія за відсутності пристрою', 'Головний ризик при помилці'],
        rows: [
          ['Звичайний ПК / принтер', 'Недовірений (`set dscp default`)', 'Н/З', 'Станція підміняє `EF 46` / `CS6 48`, душачи голос і маршрутизацію'],
          ['IP-телефон + ПК у ланцюжку', 'Умовний (`trust device cisco-phone`)', 'Недовірений (скидає у `0`)', 'Статичний `trust cos` без CDP дає змогу ПК підробити `CoS 5`'],
          ['Корпоративна Wi-Fi AP (CAPWAP)', '`trust dscp` (`PM_TRUST_DSCP`)', 'Збереження DSCP на VLAN AP', 'Скидання у `0` знищує пріоритети WMM RFC 8325'],
          ['Транки L2 802.1Q / L3 аплінки', '`trust dscp` (збереження PHB)', 'Н/З', 'Нетегований native VLAN не має бітів `CoS` (потрібен `DSCP`)'],
          ['Софтфон Teams на довіреному ПК', 'Класифікація L3/L4 ACL + полісер', 'Обнулення немаркованого трафіку', 'Сліпий `trust dscp` відкриває весь ПК для підробки DSCP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Користувачі на точках доступу Catalyst 9130 скаржаться на уривчастий звук Microsoft Teams на бездротово-дротовій ділянці попри справний профіль QoS на 9800 WLC',
          causes: [
            'Порт комутатора доступу перед точкою Catalyst 9130 успадкував недовірену політику для ПК `PM_UNTRUSTED_ACCESS`, яка скидає зовнішній заголовок CAPWAP із `DSCP 46` у `0` (`DF`).',
            'Або WLC/комутатор не вирівняв DSCP-у-UP за RFC 8325, скинувши голос із `AC_VO` до `AC_BE`.'
          ],
          resolution: [
            'Перевірте `show policy-map interface <ap-port> input`, знайшовши небажаний `set dscp default`.',
            'Застосуйте `PM_TRUST_DSCP` (`trust dscp`) на всі порти точок доступу AP і підтвердьте збереження зовнішнього CAPWAP `EF`.'
          ]
        },
        {
          symptom:
            'Сторонній SIP-телефон (Poly/Yealink) через LLDP-MED підключено до порту з `trust device cisco-phone`, але його голос падає в best-effort при навантаженні',
          causes: [
            '`trust device cisco-phone` покладається виключно на оголошення можливостей Cisco CDP — сторонні SIP-телефони з самим лише LLDP-MED не проходять перевірку CDP, тому комутатор вважає їх недовіреними.'
          ],
          resolution: [
            'Перевірте через `show cdp neighbors` проти `show lldp neighbors detail`.',
            'Застосуйте явний клас MQC за голосовим VLAN (`match vlan 110`) або ACL підмережі VoIP + полісер, або `trust cos` строго в межах Voice VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `trust cos` тихо відмовляє на маршрутизованих аплінках і нетегованих native VLAN, тоді як `trust dscp` зберігається наскрізно?',
          a: '`802.1p CoS` існує лише всередині 4-байтового заголовка тегу Ethernet `802.1Q`. Нетеговані кадри native VLAN, чисті L3-інтерфейси (`no switchport`) та тунелі MPLS/IPsec повністю знімають або переписують L2-заголовки — знищуючи `CoS`. Натомість `DSCP` міститься в L3 IP-заголовку (байт `ToS`) і незмінно переживає всі L2/L3 переходи через комутатори, маршрутизатори й WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Catalyst 9000 IOS-XE поводиться зі вхідними мітками DSCP/CoS на інтерфейсі БЕЗ привʼязаної `service-policy` порівняно зі старими Catalyst під `mls qos`?',
          a: 'На старих комутаторах Catalyst 3750/6500 глобальний `mls qos` робив усі порти недовіреними за замовчуванням, обнуляючи вхідні `DSCP` і `CoS` до явного налаштування. Catalyst 9000 IOS-XE повністю відмовився від `mls qos` і **зберігає (довіряє) вхідний DSCP за замовчуванням** на всіх портах — тому адміністратор зобовʼязаний явно приєднувати вхідну `service-policy`, щоб створити недовірену межу на портах доступу.',
          difficulty: 'Principal'
        },
        {
          q: 'Що ламається, якщо застосувати `trust device cisco-phone` на порту, куди підключений сторонній SIP-телефон, що використовує лише LLDP-MED?',
          a: '`trust device cisco-phone` перевіряє ідентичність пристрою виключно за TLV Cisco CDP (біт можливості `Phone`). Не-Cisco телефони лише з LLDP-MED не проходять перевірку CDP, тому комутатор вважає їх недовіреними клієнтами й обнуляє їхній голосовий трафік `DSCP 46 (EF)` до `0` — потрібно класифікувати їх явно за голосовим VLAN/підмережею ACL + полісером.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому згортання кількох значень DSCP (`CS4 32`, `AF41 34`, `AF42 36`) за формулою `DSCP >> 3` в одне значення `CoS 4` може створювати проблеми черг на проміжному L2-комутаторі?',
          a: 'Оскільки `802.1p CoS` має лише 8 значень (`0–7`), зведення `AF41` (`34`), `AF42` (`36`) і `AF43` (`38`) до єдиного `CoS 4` стирає градацію ймовірності відкидання (`low/med/high`) на межі черг чистого L2-CoS — хоча якщо наступний маршрутизатор довіряє `DSCP`, а не перераховує його з `CoS`, початкові біти `DSCP` всередині IP-пакета збережуться.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запровадження меж довіри MQC і `table-map` на Catalyst 9000',
        objectives: [
          'Налаштувати обнулення міток на портах ПК проти умовної довіри CDP на портах IP-телефонів.',
          'Перевірити трансляцію `table-map` `DSCP`-у-`CoS` на транку 802.1Q.'
        ],
        steps: [
          'Привʼяжіть `PM_UNTRUSTED_ACCESS` (`set dscp default`) до порту ПК і надішліть тестові пакети `DSCP 46`; підтвердьте вихідний `DSCP 0` на транку.',
          'Застосуйте `PM_PHONE_TRUST` (`trust device cisco-phone`) на комбінованому порту та перевірте `show policy-map interface` з активним і вимкненим CDP.',
          'Увімкніть `PM_TRUST_DSCP` на порту AP і переконайтеся, що `DSCP 46` і `34` проходять без змін.'
        ]
      }
    },
    {
      title: 'Granice zaufania QoS (telefon/AP/przełącznik), mapowanie DSCP-na-CoS i Table-Map na Catalyst 9000',
      designBrief:
        'Wymuś granice zaufania zero-trust QoS w szafach Catalyst 9000 za pomocą MQC `trust device`, mapowań Auto-QoS/RFC 8325 dla AP oraz translacji `table-map` DSCP/CoS — unikając pułapek przestarzałego `mls qos`.',
      overview:
        'Jakość usług (QoS) załamuje się w chwili, gdy przełącznik dostępowy czyści legalne oznaczenia głosu/wideo na trunku AP albo ślepo ufa dowolnym tagom `DSCP 46 (EF)` generowanym przez niezaufaną stację roboczą. W przeciwieństwie do starszych przełączników Catalyst 3750/4500 używających globalnego `mls qos`, Catalyst 9000 IOS-XE działa wyłącznie na Modular QoS CLI (MQC) z politykami `table-map`. Architekci muszą ustawiać precyzyjne granice zaufania zależnie od roli portu: porty PC bez zaufania (zerowanie do `DSCP 0`), warunkowe zaufanie CDP/LLDP-MED dla telefonów IP (`trust device cisco-phone`), trunki Wi-Fi AP zachowujące DSCP/WMM (RFC 8325) oraz tłumaczenie `table-map` między 6-bitowym L3 DSCP i 3-bitowym L2 `802.1p CoS`.',
      keyConcepts: [
        {
          term: 'Warunkowe vs bezwarunkowe granice zaufania QoS',
          detail:
            'Komputery PC i urządzenia IoT są **niezaufane** — wejściowa `service-policy` resetuje przychodzące DSCP/CoS do `0` (`default`) lub klasyfikuje zaufane softfony wąskimi listami ACL/IP. Telefony IP w szeregu przed PC używają zaufania warunkowego (`trust device cisco-phone`), zachowując `CoS 5`/`DSCP 46` TYLKO dla Voice VLAN przy jednoczesnym zerowaniu ruchu PC do `0`. Punkty dostępowe Wi-Fi i łącza między przełącznikami używają bezwarunkowego `trust dscp`.'
        },
        {
          term: 'Zastąpienie starszego `mls qos` przez MQC w IOS-XE',
          detail:
            'Na Catalyst 9000 (`UADP 2.0/3.0`) polecenia `mls qos` nie istnieją. Domyślnie (bez dołączonej polityki QoS) przełączniki Catalyst 9000 **zachowują przychodzące wartości DSCP** nienaruszone przez przeskoki L2/L3 (niejawne zaufanie aż do przeklasyfikowania), honorując przy tym kolejkowanie (`CS6`/`EF`). Dopiero jawne podpięcie wejściowej MQC `service-policy` ustanawia egzekwowalną granicę zaufania i ograniczanie pasma.'
        },
        {
          term: 'Mechanika konwersji DSCP-na-CoS i CoS-na-DSCP przez `table-map`',
          detail:
            'DSCP używa 6 bitów (`0–63`), podczas gdy `802.1Q` `CoS` ma tylko 3 bity (`0–7`). Domyślnie 3 najstarsze bity DSCP (IP Precedence `DSCP >> 3`) mapują się na CoS: `EF (46)` -> `CoS 5`, `AF41 (34)` -> `CoS 4`, `CS6 (48)` -> `CoS 6`, `AF21 (18)` -> `CoS 2`. Jawne obiekty `table-map` nadpisują domyślne mapowania (np. przypisując sygnalizację SIP `AF31/CS3` bezpośrednio do `CoS 3`).'
        },
        {
          term: 'Trunki Wi-Fi AP i spójność WMM według RFC 8325',
          detail:
            'Ponieważ punkty dostępowe Cisco Catalyst 9100 enkapsulują ruch klientów Wi-Fi w tunele CAPWAP (`UDP 5246/5247`), port przełącznika dostępowego widzi wyłącznie zewnętrzny nagłówek IP (`DSCP`) oraz zewnętrzny Ethernet `CoS`. Wyrównanie kategorii WMM (`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`) zgodnie z RFC 8325 na kontrolerze 9800 WLC oraz `trust dscp` na porcie AP chroni jakość głosu.'
        },
        {
          term: 'Ochrona płaszczyzny sterowania (dyscyplina zaufania `CS6/CS7`)',
          detail:
            'Nigdy nie zeruj hurtowo `DSCP 48 (CS6)` ani `DSCP 56 (CS7)` na łączach szkieletowych czy między przełącznikami — pakiety hello OSPF, BGP, BFD i PIM korzystają z `CS6` (`IPP 6`), by przetrwać przeciążenia łącza. Na portach dostępowych stacji roboczych bezwzględnie redukuj generowane przez PC `CS6/CS7` do `DSCP 0`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: udokumentuj jednolitą korporacyjną macierz PHB (`EF 46` Głos, `CS4 32`/`AF41 34` Wideo, `CS3 24`/`AF31 26` Sygnalizacja + `CS6` Sterowanie, `AF21 18` Dane transakcyjne, `CS1 8` Ruch tła, `DF 0` Best-Effort), sprawdź działanie CDP/LLDP na portach telefonów IP i zweryfikuj szablony MQC przed wdrożeniem masowym.',
        'Ograniczenia platformy: sprzęt UADP w Catalyst 9200/9300 współdzieli etykiety QoS TCAM między interfejsami z tym samym `policy-map` — unikaj tworzenia unikalnych policy-map dla każdego portu, by nie wyczerpać pamięci etykiet QoS! Pamiętaj też, że nietagowany native VLAN na trunku 802.1Q nie posiada nagłówka `802.1Q`, a więc ma ZERO bitów `CoS` — na łączach szkieletowych opieraj się na `DSCP`.',
        'Ostrzeżenie o ryzyku operacyjnym: omyłkowe przypięcie polityki zerującej do `DSCP 0` na port punktu dostępowego AP lub port-channel w górę natychmiast usuwa wszystkie znaczniki Teams/VoIP/CAPWAP przed wyjściem na router WAN. Z kolei pozostawienie portów PC w pełnym zaufaniu bez policera `EF` pozwala jednej stacji zagłodzić kolejki głosowe.',
        'Deterministyczny rollback: zapisz `show running-config` i `show policy-map interface` przed modyfikacją. Wycofaj wadliwą politykę zaufania poleceniem `interface range ...` -> `no service-policy input <policy-name>` (nigdy nie usuwaj globalnego `policy-map`, dopóki jest podpięty do interfejsów!).'
      ],
      cliTitles: [
        'Granice zaufania MQC na Catalyst 9300: niezaufany PC, telefon+PC oraz port AP',
        'Weryfikacja aktywnej granicy zaufania, Table-Map i liczników znakowania MQC'
      ],
      expected:
        'Simulated evidence: `show policy-map interface GigabitEthernet1/0/10 input` potwierdza warunkowe zaufanie `Device Trust: cisco-phone` uwierzytelnione przez CDP (`SEP001EBD441122`), zachowując oznaczenia głosowe w VLAN 110, podczas gdy porty niezaufane zerują fałszywe znaczniki polityką `PM_UNTRUSTED_ACCESS`.',
      comparisonTable: {
        title: 'Macierz granic zaufania QoS w sieci korporacyjnej (Catalyst 9000 IOS-XE)',
        headers: ['Rola portu', 'Zalecane zaufanie MQC', 'Fallback przy braku urządzenia', 'Główne ryzyko przy błędzie'],
        rows: [
          ['Zwykły PC / drukarka', 'Niezaufany (`set dscp default`)', 'Nd.', 'Stacja podszywa `EF 46` / `CS6 48`, głodząc głos i routing'],
          ['Telefon IP + PC w szeregu', 'Warunkowe (`trust device cisco-phone`)', 'Niezaufany (zeruje do `0`)', 'Statyczny `trust cos` bez CDP pozwala PC podszyć `CoS 5`'],
          ['Punkt dostępowy Wi-Fi (CAPWAP)', '`trust dscp` (`PM_TRUST_DSCP`)', 'Zachowanie DSCP w VLAN AP', 'Zerowanie do `0` kasuje priorytety WMM RFC 8325'],
          ['Trunki L2 802.1Q / uplinki L3', '`trust dscp` (zachowanie PHB)', 'Nd.', 'Nietagowany native VLAN nie ma bitów `CoS` (wymaga `DSCP`)'],
          ['Softfon Teams na zaufanym PC', 'Klasyfikacja ACL L3/L4 + policer', 'Zerowanie nieoznakowanego ruchu', 'Ślepy `trust dscp` wystawia cały PC na fałszowanie DSCP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Użytkownicy na punktach dostępowych Catalyst 9130 zgłaszają zniekształcony głos Microsoft Teams na styku bezprzewodowo-przewodowym mimo poprawnego profilu QoS na 9800 WLC',
          causes: [
            'Port przełącznika dostępowego podłączony do Catalyst 9130 odziedziczył politykę niezaufanego portu PC `PM_UNTRUSTED_ACCESS`, resetującą zewnętrzny nagłówek CAPWAP z `DSCP 46` do `0` (`DF`).',
            'Lub WLC/przełącznik pominął wyrównanie DSCP-na-UP wg RFC 8325, zrzucając głos z `AC_VO` do `AC_BE`.'
          ],
          resolution: [
            'Sprawdź `show policy-map interface <ap-port> input`, szukając nieoczekiwanej akcji `set dscp default`.',
            'Zastosuj `PM_TRUST_DSCP` (`trust dscp`) na wszystkie porty punktów AP i potwierdź zachowanie zewnętrznego `EF` dla CAPWAP.'
          ]
        },
        {
          symptom:
            'Zewnętrzny telefon SIP (Poly/Yealink) używający LLDP-MED podłączony do portu z `trust device cisco-phone` spada do kolejki best-effort podczas szczytów ruchu',
          causes: [
            '`trust device cisco-phone` weryfikuje tożsamość wyłącznie przez komunikaty Cisco CDP — telefony innych producentów ogłaszające się tylko przez LLDP-MED nie przechodzą walidacji CDP, więc przełącznik traktuje je jako niezaufane.'
          ],
          resolution: [
            'Potwierdź przez `show cdp neighbors` vs `show lldp neighbors detail`.',
            'Użyj jawnej klasy MQC dopasowującej Voice VLAN (`match vlan 110`) albo ACL podsieci VoIP + policer, lub `trust cos` ograniczonego wyłącznie do Voice VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `trust cos` zawodzi po cichu na łączach routowanych L3 oraz nietagowanych VLAN-ach natywnych, podczas gdy `trust dscp` przechodzi spójnie przez całą sieć?',
          a: '`802.1p CoS` mieści się wyłącznie w 4-bajtowym nagłówku taga Ethernet `802.1Q`. Nietagowane ramki native VLAN, czyste interfejsy L3 (`no switchport`) oraz tunele MPLS/IPsec usuwają lub zastępują nagłówek L2 — niszcząc bity `CoS`. `DSCP` znajduje się w nagłówku L3 IP (bajt `ToS`) i przetrwa nienaruszony każdą granicę L2/L3 przez przełączniki, routery i sieci WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak Catalyst 9000 IOS-XE traktuje przychodzące znaczniki DSCP/CoS na interfejsie bez przypiętej `service-policy` w porównaniu do starszych przełączników Catalyst z `mls qos`?',
          a: 'Starsze przełączniki Catalyst 3750/6500 z globalnym `mls qos` ustawiały każdy port jako niezaufany, zerując wszystkie przychodzące `DSCP` i `CoS` aż do jawnej konfiguracji zaufania. Catalyst 9000 IOS-XE usunął `mls qos` i **domyślnie zachowuje (ufa) przychodzący DSCP** na wszystkich portach — dlatego administrator musi świadomie przypiąć wejściową `service-policy`, by wymusić granicę niezaufaną na portach dostępowych.',
          difficulty: 'Principal'
        },
        {
          q: 'Co psuje się po użyciu `trust device cisco-phone` na porcie obsługującym telefon SIP innego producenta mówiący wyłącznie w LLDP-MED?',
          a: '`trust device cisco-phone` weryfikuje telefon wyłącznie poprzez rekordy Cisco CDP TLV (bit zdolności `Phone`). Telefony firm trzecich używające samego LLDP-MED nie przechodzą kontroli CDP, przez co przełącznik klasyfikuje je jako urządzenia niezaufane i zeruje ich ruch głosowy `DSCP 46 (EF)` do `0` — wymagana jest jawna klasyfikacja po Voice VLAN/podsieci ACL + policer.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zwężanie kilku wartości DSCP (`CS4 32`, `AF41 34`, `AF42 36`) przez przesunięcie `DSCP >> 3` do jednego `CoS 4` może powodować problemy kolejkowania na pośrednim przełączniku L2?',
          a: 'Ponieważ `802.1p CoS` dysponuje tylko 8 wartościami (`0–7`), zrzucenie `AF41` (`34`), `AF42` (`36`) i `AF43` (`38`) do tego samego `CoS 4` zaciera różnicę pierwszeństwa odrzucania (`low/med/high`) na granicy czystych kolejek L2 CoS — chociaż jeśli kolejny router ufa `DSCP`, a nie przelicza go z `CoS`, oryginalne bity `DSCP` w pakiecie IP przetrwają bez zmian.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie granic zaufania MQC i `table-map` na Catalyst 9000',
        objectives: [
          'Wymusić zerowanie znaczników na portach PC vs warunkowe zaufanie CDP na portach telefonów IP.',
          'Zweryfikować tłumaczenie `table-map` `DSCP`-na-`CoS` przez trunk 802.1Q.'
        ],
        steps: [
          'Zastosuj `PM_UNTRUSTED_ACCESS` (`set dscp default`) na porcie PC i wyślij pakiety testowe `DSCP 46`; potwierdź zredukowanie do `DSCP 0` na trunku.',
          'Podepnij `PM_PHONE_TRUST` (`trust device cisco-phone`) na porcie głos+dane i sprawdź `show policy-map interface` przy włączonym i odpiętym CDP.',
          'Wdróż `PM_TRUST_DSCP` na porcie AP i potwierdź nienaruszone przejście `DSCP 46` i `34`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. rt-qos-mqc-llq-cbwfq-wred
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-qos-mqc-llq-cbwfq-wred',
    {
      title: 'Трирівнева політика MQC (`class-map`, `policy-map`, `service-policy`), обмеження суворого пріоритету LLQ та уникнення WRED/ECN',
      designBrief:
        'Будуйте прогнозовані вихідні політики IOS-XE Modular QoS CLI (MQC), поєднуючи обмежений суворий пріоритет LLQ (`priority level 1/2`), `bandwidth remaining percent` у CBWFQ і правила WRED/WTD + ECN без WRED на голосових чергах.',
      overview:
        'Modular QoS CLI (MQC) уніфікує класифікацію трафіку (`class-map`), дії планування/обмеження (`policy-map`) і привʼязку до інтерфейсів (`service-policy`) між комутаторами Catalyst і маршрутизаторами Catalyst 8000. Та на практиці аварії трапляються регулярно, коли інженери вмикають необмежений `priority` без полісера доступу, змішують несумісні `bandwidth percent` і `bandwidth remaining percent` або вмикають WRED (`random-detect`) на чергах UDP голосу/відео. Старші інженери повинні обмежувати суворий пріоритет гарантіями зважених черг і розрізняти апаратний Weighted Tail Drop (WTD) на Catalyst 9000 від QFP WRED/ECN на Catalyst 8000.',
      keyConcepts: [
        {
          term: 'Трирівнева структура MQC (`class-map` -> `policy-map` -> `service-policy`)',
          detail:
            '`class-map match-any/match-all` відбирає DSCP, CoS, ACL або протоколи NBAR2 (лише Cat8K/QFP). `policy-map` призначає класам дії (`priority`, `bandwidth`, `police`, `shape`, `random-detect`) зверху вниз до першого збігу, залишаючи некласифікований трафік у `class-default`. `service-policy input/output` прикріплює політику до фізичних портів, port-channel або L3-субінтерфейсів.'
        },
        {
          term: 'Суворий пріоритет LLQ та обовʼязковий полісер доступу (`level 1` / `level 2`)',
          detail:
            'Low Latency Queuing (`priority`) обслуговує голос (`EF 46`, `level 1`) попереду всіх інших черг під час перевантаження. Завжди задавайте верхню межу (`priority level 1 percent 15` або `priority` + `police cir ...`), щоб неконтрольовані сплески не задушили OSPF/BGP/BFD (`CS6`) та черги CBWFQ. На Catalyst 9000 `2P6Q3T` доступні два рівні суворого пріоритету (`level 1` Голос + `level 2` Інтерактивне відео/керування).'
        },
        {
          term: 'Планування CBWFQ (`bandwidth remaining percent` проти `bandwidth percent`)',
          detail:
            'Після того як LLQ забирає свій лімітований бюджет, решта смуги ділиться між непріоритетними чергами (`AF41/CS4`, `AF31/CS3`, `AF21`, `class-default`) через Deficit Round Robin / SRR. Використання `bandwidth remaining percent` чітко розподіляє частки того, що лишилося після віднімання стелі пріоритету, і IOS-XE забороняє змішувати `bandwidth percent` із `bandwidth remaining percent` в одній `policy-map`.'
        },
        {
          term: 'WRED (`random-detect dscp-based`) і уникнення ECN на голосі/UDP',
          detail:
            'Weighted Random Early Detection (WRED) імовірнісно відкидає або позначає ECN (`random-detect ecn`) пакети до заповнення черги, спонукаючи TCP зменшувати вікно (`AIMD`) та запобігаючи глобальній синхронізації TCP. **НІКОЛИ не вмикайте WRED на чергах `EF` Voice або реального UDP-відео**: UDP не знижує швидкість від втрат, тому раннє відкидання лише додає клацання й провали звуку.'
        },
        {
          term: 'Апаратний WTD (`3T`) на Catalyst 9000 проти QFP WRED на Catalyst 8000',
          detail:
            'На комутаторах Catalyst 9200/9300/9500 UADP вихідні черги реалізують **Weighted Tail Drop (WTD)** через 3 налаштовувані пороги (`queue-buffers ratio` / `queue-limit dscp ... percent`) замість програмного ймовірнісного WRED. Справжній імовірнісний `random-detect dscp-based` + RFC 3168 `ECN` застосовується переважно на WAN-маршрутизаторах Catalyst 8000 / ASR 1000 QFP та платформах Silicon One.'
        }
      ],
      architectureDetails: [
        'Передумови: уніфікуйте 4-, 6- або 8-класовий профіль QoS по всій мережі (`EF` Голос, `AF41/CS4` Інтерактивне відео, `AF31/CS3` Сигналізація + `CS6` Керування, `AF21` Транзакції, `DF` Загальний, `CS1` Фоновий) і перевірте, чи цільова платформа використовує UADP WTD (`queue-limit`) чи QFP `random-detect`.',
        'Обмеження платформи: Catalyst 9200/9300 UADP вимагає сумарного ліміту пріоритету + CBWFQ `<= 100%`; комутатори доступу Catalyst 9000 НЕ підтримують класифікацію NBAR2 (`match protocol ms-teams`) в апаратних чергах — маркуйте на кінцевих точках/WLC/Cat8K. На Catalyst 9300/9500 `service-policy output` виконується в ASIC лише за використання підтримуваних UADP дій.',
        'Попередження про операційний ризик: завдання `priority` без відсотка/стелі швидкості або виділення `70%` під `priority` на перевантаженому WAN-лінку дозволяє відео-/голосовим штормам задушити keepalive OSPF/BGP/BFD (`CS6`), спричиняючи хибні розриви маршрутизації на піку навантаження! І навпаки, потрапляння `CS6` у `class-default` підставляє протоколи керування під tail-drop.',
        'Детермінований відкат: збережіть `show policy-map interface <if>` і `show platform hardware fed switch active qos queue stats interface <if>` перед змінами. Відʼєднуйте хибні політики через `no service-policy output <name>` на інтерфейсах без видалення спільних `class-map`, доки їх використовують живі політики.'
      ],
      cliTitles: [
        '6-класова апаратна вихідна політика MQC Catalyst 9500 (`2P6Q3T` + пороги WTD)',
        'Дочірня WAN-політика Catalyst 8000 QFP (`WRED` + `ECN`) і вивід лічильників черг'
      ],
      expected:
        'Simulated evidence: `show policy-map interface TenGigabitEthernet1/0/1 output` підтверджує активність `CM_VOICE_EF` у `priority level 1` (`10%`, `0` втрат), обмежений `CM_VIDEO_AF41` у `priority level 2` та роботу порогів WTD у `CM_TRANS_AF21` (`af21 100%` -> `af22 80%` -> `af23 60%`), поки `CM_CTRL_SIGNAL` захищає службові пакети `CS6`.',
      comparisonTable: {
        title: 'Інженерний довідник: LLQ проти CBWFQ, WTD та WRED/ECN',
        headers: ['Механізм', 'Цільовий трафік', 'Поведінка відкидання / планування', 'Критична помилка'],
        rows: [
          ['LLQ (`priority level 1`)', 'Голос (`EF 46`)', 'Суворий пріоритет із полісером доступу', 'Відсутність межі дозволяє штормам задушити маршрутизацію'],
          ['LLQ (`priority level 2`)', 'Інтерактивне відео (`AF41/CS4`)', 'Обслуговується після `level 1` перед CBWFQ', 'Надмірний `level 2` голодує `CBWFQ` під час відео-піків'],
          ['CBWFQ (`bandwidth remaining`)', 'Керування (`CS6`), дані (`AF21`), Default', 'Гарантована частка залишкової смуги поза LLQ', 'Змішування `bandwidth %` і `remaining %` не приймається CLI'],
          ['WTD (`queue-limit dscp`)', 'Черги даних ASIC Catalyst 9000', '3 детерміновані пороги (`100%/80%/60%`)', 'Без налаштування всі AFx дропаються однаково'],
          ['WRED + ECN (`random-detect`)', 'TCP-черги Catalyst 8000 QFP', 'Імовірнісне раннє відкидання/ECN до заповнення', 'НІКОЛИ не вмикайте на UDP-чергах голосу чи відео']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Комутатор Catalyst 9300 відхиляє прикріплення `service-policy output` із помилкою `%QOS-6-POLICY_INST_FAILED: service policy configuration failed`',
          causes: [
            'Політика `policy-map` поєднала `bandwidth percent` і `bandwidth remaining percent`, перевищила `100%` сумарного бюджету або містила функції Catalyst 8000 (`random-detect ecn` чи NBAR `match protocol`), непідтримувані в апаратному вихідному QoS Catalyst 9300.'
          ],
          resolution: [
            'Уніфікуйте політику строго на `bandwidth remaining percent` із сумою `<= 100%` для непріоритетних класів (тримаючи суму `priority level 1/2 <= 35%`).',
            'На Catalyst 9000 замініть `random-detect` на апаратні пороги WTD `queue-limit dscp ... percent`.'
          ]
        },
        {
          symptom:
            'Під час масових копіювань SMB/HTTPS на межі WAN Catalyst 8300 сусідства OSPF і BFD (`CS6`) періодично рвуться, хоч голос `EF` має 0 втрат',
          causes: [
            'Службовий трафік `CS6` не був явно виділений у `CM_CTRL_SIGNAL` із гарантованим `bandwidth remaining percent` і впав у `class-default`, де масові потоки TCP витіснили hello BFD/OSPF.',
            'Або клас `CM_VIDEO_AF41` стояв у необмеженому `priority`, забираючи 100% пропускної здатності в піки.'
          ],
          resolution: [
            'Створіть явний клас `CM_CTRL_SIGNAL` для `dscp cs6` (і `cs3`/`af31`) із мінімум `bandwidth remaining percent 10`.',
            'Тримайте сумарний суворий пріоритет (`level 1 + level 2`) строго `<= 35%–40%` від WAN CIR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ввімкнення `random-detect dscp-based` (WRED) у черзі голосу або відео реального часу погіршує якість дзвінка ще до заповнення черги на 50%?',
          a: 'WRED розрахований на зворотний звʼязок керування перевантаженням TCP (`AIMD`): втрата 1 сегмента змушує відправника TCP зменшити вікно `cwnd` удвічі, плавно розвантажуючи буфер. Голосовий (`RTP/UDP`) та відеотрафік реального часу не мають механізму зниження швидкості — вони продовжують генерувати сталий бітрейт, тож WRED у черзі `EF` просто вносить штучні випадкові втрати (`клацання` й випадіння звуку).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому IOS-XE вимагає використовувати `bandwidth remaining percent` у непріоритетних класах і забороняє мішати `bandwidth percent` та `bandwidth remaining percent` в одній `policy-map`?',
          a: '`bandwidth percent` обчислює частку від **повної пропускної здатності інтерфейсу**, тоді як `bandwidth remaining percent` рахує частку від **залишкової смуги після віднімання лімітів суворого пріоритету LLQ**. Змішування двох різних баз відліку в одному планувальнику призводить до конфліктної арифметики під час шейпінгу або зміни швидкості порту, тому MQC вимагає єдиної системи одиниць.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим апаратна обробка `AF21`, `AF22` і `AF23` у чергах Catalyst 9000 `2P6Q3T` відрізняється від маршрутизатора Catalyst 8000 QFP із `random-detect dscp-based`?',
          a: 'ASIC UADP на Catalyst 9000 виконують детерміноване **Weighted Tail Drop (WTD)** із трьома апаратними порогами (`3T`) на чергу: коли заповнення буфера перетинає `60%`, безумовно відкидається `AF23`; на `80%` — `AF22`; і лише `AF21` доживає до `100%`. Маршрутизатори Catalyst 8000 QFP виконують справжній **WRED + ECN**, рахуючи ймовірнісну криву дропів/позначок за середнім ковзним заповненням черги.',
          difficulty: 'Principal'
        },
        {
          q: 'Що захищає решту черг від голодування під час несанкціонованого сплеску `EF`, коли на маршрутизаторі IOS-XE задано `priority level 1 percent 15` проти аналогічного рядка на комутаторі Catalyst 9300?',
          a: 'На маршрутизаторах IOS-XE команда `priority level 1 percent 15` активує **неявний умовний полісер**, який вступає в дію ЛИШЕ під час перевантаження інтерфейсу — дозволяючи `EF` перевищувати `15%`, коли канал вільний, і обрізаючи до `15%` у заторах, щоб черги CBWFQ зберегли `85%`. На апаратних комутаторах Catalyst 9000 `priority level 1 percent 15` задає **безумовний апаратний полісер** (`15%` стеля постійно).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова та валідація 6-класової вихідної політики MQC з обмеженим LLQ і WTD',
        objectives: [
          'Налаштувати `priority level 1/2` поряд із `bandwidth remaining percent` і порогами WTD `queue-limit dscp`.',
          'Перевірити захист пріоритетної черги проти tail-drop у `class-default` під модельованим перевантаженням.'
        ],
        steps: [
          'Створіть `CM_VOICE_EF`, `CM_VIDEO_AF41`, `CM_CTRL_SIGNAL`, `CM_TRANS_AF21` та `PM_CAMPUS_EGRESS_6Q`.',
          'Привʼяжіть `service-policy output PM_CAMPUS_EGRESS_6Q` і перегляньте `show policy-map interface`, перевіривши розраховані швидкості в kbps.',
          'Переконайтеся, що сума `bandwidth remaining percent` непріоритетних класів дорівнює `100%`, і перевірте пороги WTD.'
        ]
      }
    },
    {
      title: 'Trójwarstwowa polityka MQC (`class-map`, `policy-map`, `service-policy`), limitowanie ścisłego priorytetu LLQ oraz unikanie WRED/ECN',
      designBrief:
        'Projektuj przewidywalne wyjściowe polityki IOS-XE Modular QoS CLI (MQC) — łącząc ograniczony ścisły priorytet LLQ (`priority level 1/2`), `bandwidth remaining percent` w CBWFQ i reguły WRED/WTD + ECN z dala od kolejek głosowych.',
      overview:
        'Modular QoS CLI (MQC) standaryzuje klasyfikację ruchu (`class-map`), akcje kolejkowania/limitowania (`policy-map`) i przypięcie do interfejsów (`service-policy`) na przełącznikach Catalyst oraz routerach WAN Catalyst 8000. W praktyce awarie zdarzają się nagminnie, gdy inżynierowie włączają nieograniczony `priority` bez policera dostępu, mieszają niezgodne `bandwidth percent` z `bandwidth remaining percent` albo wpinają WRED (`random-detect`) do kolejek głosowych/wideo UDP. Starsi architekci muszą łączyć limity ścisłego priorytetu z gwarancjami pasma oraz odróżniać sprzętowy Weighted Tail Drop (WTD) w Catalyst 9000 od QFP WRED/ECN w Catalyst 8000.',
      keyConcepts: [
        {
          term: 'Trójwarstwowa struktura MQC (`class-map` -> `policy-map` -> `service-policy`)',
          detail:
            '`class-map match-any/match-all` dopasowuje DSCP, CoS, ACL lub protokoły NBAR2 (wyłącznie Cat8K/QFP). `policy-map` przypisuje klasom akcje (`priority`, `bandwidth`, `police`, `shape`, `random-detect`) oceniane z góry na dół do pierwszego trafienia, kierując resztę do `class-default`. `service-policy input/output` wpina politykę na port fizyczny, port-channel lub subinterfejs L3.'
        },
        {
          term: 'Ścisły priorytet LLQ i obowiązkowy policer dostępu (`level 1` / `level 2`)',
          detail:
            'Low Latency Queuing (`priority`) obsługuje głos (`EF 46`, `level 1`) przed wszystkimi innymi kolejkami w czasie przeciążenia. Zawsze definiuj sufit pasma (`priority level 1 percent 15` lub `priority` + `police cir ...`), by skoki ruchu nie zagłodziły protokołów OSPF/BGP/BFD (`CS6`) i CBWFQ. W Catalyst 9000 `2P6Q3T` dostępne są dwa poziomy priorytetowe (`level 1` Głos + `level 2` Wideo interaktywne).'
        },
        {
          term: 'Szeregowanie CBWFQ (`bandwidth remaining percent` vs `bandwidth percent`)',
          detail:
            'Gdy LLQ pobierze swój limitowany budżet, reszta pasma jest dzielona między kolejki niepriorytetowe (`AF41/CS4`, `AF31/CS3`, `AF21`, `class-default`) w ramach Deficit Round Robin / SRR. `bandwidth remaining percent` przydziela ułamki z pojemności pozostałej po odjęciu sufitu LLQ, a IOS-XE zabrania mieszania `bandwidth percent` z `bandwidth remaining percent` w jednym `policy-map`.'
        },
        {
          term: 'WRED (`random-detect dscp-based`) oraz zakaz ECN na kolejkach Voice/UDP',
          detail:
            'Weighted Random Early Detection (WRED) losowo odrzuca lub oznacza ECN (`random-detect ecn`) pakiety przed zapełnieniem kolejki, zmuszając TCP do redukcji okna (`AIMD`) i unikania globalnej synchronizacji TCP. **NIGDY nie włączaj WRED w kolejce `EF` Voice ani dla wideo UDP**: UDP nie zmniejsza szybkości nadawania po stracie pakietu, więc wczesne dropy powodują wyłącznie zaniki głosu.'
        },
        {
          term: 'Sprzętowy WTD (`3T`) w Catalyst 9000 vs QFP WRED w Catalyst 8000',
          detail:
            'W przełącznikach Catalyst 9200/9300/9500 UADP sprzętowe kolejki wyjściowe realizują **Weighted Tail Drop (WTD)** przez 3 progi odrzucania (`queue-buffers ratio` / `queue-limit dscp ... percent`) zamiast probabilistycznego WRED. Prawdziwy probabilistyczny `random-detect dscp-based` + RFC 3168 `ECN` działa głównie na routerach Catalyst 8000 / ASR 1000 QFP oraz układach Silicon One.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: ustandaryzuj spójny 4-, 6- lub 8-klasowy profil QoS w całej sieci (`EF` Głos, `AF41/CS4` Wideo, `AF31/CS3` Sygnalizacja + `CS6` Sterowanie, `AF21` Transakcje, `DF` Domyślny, `CS1` Scavenger) oraz sprawdź, czy docelowa platforma używa UADP WTD (`queue-limit`) czy QFP `random-detect`.',
        'Ograniczenia platformy: Catalyst 9200/9300 UADP wymaga sumy priorytetów i CBWFQ `<= 100%`; przełączniki dostępowe Catalyst 9000 NIE obsługują klasyfikacji NBAR2 (`match protocol ms-teams`) w kolejkach sprzętowych — znakuj na punktach końcowych/WLC/Cat8K. Na Catalyst 9300/9500 `service-policy output` działa w ASIC tylko dla akcji obsługiwanych przez UADP.',
        'Ostrzeżenie o ryzyku operacyjnym: skonfigurowanie `priority` bez limitu procentowego lub ustawienie `70%` pod `priority` na przeciążonym łączu WAN pozwala skokom wideo/głosu zagłodzić keepalive OSPF/BGP/BFD (`CS6`), wywołując fałszywe zrywanie sąsiedztw! Z drugiej strony wrzucenie `CS6` do `class-default` naraża protokoły sterowania na tail-drop.',
        'Deterministyczny rollback: zapisz `show policy-map interface <if>` i `show platform hardware fed switch active qos queue stats interface <if>` przed zmianami. Wycofuj błędną politykę poleceniem `no service-policy output <name>` na interfejsach bez usuwania współdzielonych `class-map`, gdy są używane przez aktywne polityki.'
      ],
      cliTitles: [
        '6-klasowa sprzętowa polityka wyjściowa MQC Catalyst 9500 (`2P6Q3T` + progi WTD)',
        'Polityka podrzędna WAN Catalyst 8000 QFP (`WRED` + `ECN`) i weryfikacja liczników kolejek'
      ],
      expected:
        'Simulated evidence: `show policy-map interface TenGigabitEthernet1/0/1 output` potwierdza aktywną klasę `CM_VOICE_EF` w `priority level 1` (`10%`, `0` odrzuceń), ograniczoną `CM_VIDEO_AF41` w `priority level 2` i progi WTD w `CM_TRANS_AF21` (`af21 100%` -> `af22 80%` -> `af23 60%`), podczas gdy `CM_CTRL_SIGNAL` chroni ruch sterujący `CS6`.',
      comparisonTable: {
        title: 'Porównanie inżynieryjne: LLQ vs CBWFQ vs WTD vs WRED/ECN',
        headers: ['Mechanizm', 'Docelowy ruch', 'Działanie szeregowania / odrzucania', 'Typowa pułapka'],
        rows: [
          ['LLQ (`priority level 1`)', 'Głos (`EF 46`)', 'Ścisły priorytet z limitem policera', 'Brak limitu pozwala zatorom zagłodzić routing'],
          ['LLQ (`priority level 2`)', 'Wideo interaktywne (`AF41/CS4`)', 'Obsługiwane po `level 1`, przed CBWFQ', 'Zbyt duży `level 2` głodzi `CBWFQ` w szczycie wideo'],
          ['CBWFQ (`bandwidth remaining`)', 'Sterowanie (`CS6`), Dane (`AF21`), Default', 'Gwarantowany udział pozostałego pasma poza LLQ', 'Mieszanie `bandwidth %` i `remaining %` odrzucone przez CLI'],
          ['WTD (`queue-limit dscp`)', 'Kolejki danych ASIC Catalyst 9000', '3 deterministyczne progi (`100%/80%/60%`)', 'Brak konfiguracji odrzuca wszystkie AFx równo'],
          ['WRED + ECN (`random-detect`)', 'Kolejki TCP Catalyst 8000 QFP', 'Wczesne losowe dropy/ECN przed końcem kolejki', 'NIGDY nie włączaj dla kolejek UDP głosu i wideo']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Przełącznik Catalyst 9300 odrzuca przypięcie `service-policy output` komunikatem `%QOS-6-POLICY_INST_FAILED: service policy configuration failed`',
          causes: [
            'W `policy-map` połączono `bandwidth percent` z `bandwidth remaining percent`, przekroczono `100%` łącznego przydziału albo użyto opcji Catalyst 8000 (`random-detect ecn` lub NBAR `match protocol`) nieobsługiwanych w sprzęcie Catalyst 9300.'
          ],
          resolution: [
            'Ujednolić politykę wyłącznie na `bandwidth remaining percent` sumujących się do `<= 100%` dla klas niepriorytetowych (utrzymując sumę `priority level 1/2 <= 35%`).',
            'Zastąp `random-detect` sprzętowymi progami WTD `queue-limit dscp ... percent` na Catalyst 9000.'
          ]
        },
        {
          symptom:
            'Podczas masowych transferów SMB/HTTPS na brzegu WAN Catalyst 8300 sesje OSPF i BFD (`CS6`) okresowo zrywają się mimo `0` strat na klasie głosu `EF`',
          causes: [
            'Ruch sterujący `CS6` nie został jawnie dopasowany w `CM_CTRL_SIGNAL` z gwarantowanym `bandwidth remaining percent`, przez co wpadł do `class-default`, gdzie duże strumienie TCP wyrzuciły pakiety hello BFD/OSPF.',
            'Lub klasa `CM_VIDEO_AF41` miała zbyt wysoki/nieograniczony `priority`, pochłaniając 100% pasma podczas przeciążenia.'
          ],
          resolution: [
            'Wydziel klasę `CM_CTRL_SIGNAL` dopasowującą `dscp cs6` (oraz `cs3`/`af31`) z minimum `bandwidth remaining percent 10`.',
            'Utrzymuj sumaryczny ścisły priorytet (`level 1 + level 2`) poniżej `35%–40%` CIR łącza WAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie `random-detect dscp-based` (WRED) na kolejce głosowej lub wideo czasu rzeczywistego pogarsza jakość połączeń jeszcze przed zapełnieniem kolejki w 50%?',
          a: 'WRED wykorzystuje pętlę sterowania przeciążeniem protokołu TCP (`AIMD`): odrzucenie 1 segmentu TCP skłania nadawcę do zmniejszenia okna `cwnd` o połowę, płynnie odciążając bufor. Głos (`RTP/UDP`) i wideo na żywo nie mają mechanizmu wycofywania prędkości — nadają ze stałym przepływem, więc WRED w kolejce `EF` wprowadza wyłącznie losową utratę pakietów (`trzaski` i przerwy w dźwięku).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego IOS-XE nakazuje stosowanie `bandwidth remaining percent` dla klas niepriorytetowych i zabrania łączenia `bandwidth percent` z `bandwidth remaining percent` w jednym `policy-map`?',
          a: '`bandwidth percent` wylicza udział od **całkowitego pasma interfejsu**, natomiast `bandwidth remaining percent` odnosi się do **pozostałej przepustowości po odjęciu sufitów ścisłego priorytetu LLQ**. Łączenie obu różnych baz obliczeniowych w jednym harmonogramie tworzy sprzeczne przydziały przy zmianach prędkości lub kształtowaniu, więc MQC wymaga jednej spójnej jednostki.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym sprzętowa obsługa `AF21`, `AF22` i `AF23` na przełącznikach Catalyst 9000 `2P6Q3T` różni się od routera Catalyst 8000 QFP z `random-detect dscp-based`?',
          a: 'Układy ASIC UADP w Catalyst 9000 stosują deterministyczny **Weighted Tail Drop (WTD)** oparty o 3 programowalne progi sprzętowe (`3T`) na kolejkę: po przekroczeniu `60%` bufora odrzucany jest `AF23`; przy `80%` — `AF22`; jedynie `AF21` dociera do `100%`. Routery Catalyst 8000 QFP wykonują prawdziwy **WRED + ECN**, wyliczając krzywe probabilistycznego odrzucania/znakowania ze średniej kroczącej kolejki.',
          difficulty: 'Principal'
        },
        {
          q: 'Co chroni pozostałe kolejki przed zagłodzeniem podczas niekontrolowanego zalewu `EF`, gdy skonfigurujesz `priority level 1 percent 15` na routerze IOS-XE w porównaniu z przełącznikiem Catalyst 9300?',
          a: 'Na routerach IOS-XE `priority level 1 percent 15` uruchamia **niejawny policer warunkowy**, który działa WYŁĄCZNIE przy przeciążeniu interfejsu — pozwalając `EF` przekroczyć `15%`, gdy łącze ma wolne pasmo, ale ścinając do `15%` podczas zatorów, by klasy CBWFQ zachowały `85%`. Na sprzętowych przełącznikach Catalyst 9000 `priority level 1 percent 15` działa jako **bezwarunkowy policer sprzętowy** (sztywny sufit `15%` cały czas).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbuduj i zweryfikuj 6-klasową politykę wyjściową MQC z ograniczonym LLQ i WTD',
        objectives: [
          'Skonfigurować `priority level 1/2` z `bandwidth remaining percent` oraz progami WTD `queue-limit dscp`.',
          'Zweryfikować ochronę kolejki priorytetowej vs odrzucanie końcowe w `class-default` przy przeciążeniu.'
        ],
        steps: [
          'Utwórz `CM_VOICE_EF`, `CM_VIDEO_AF41`, `CM_CTRL_SIGNAL`, `CM_TRANS_AF21` oraz `PM_CAMPUS_EGRESS_6Q`.',
          'Podepnij `service-policy output PM_CAMPUS_EGRESS_6Q` i sprawdź `show policy-map interface`, kontrolując wyliczone przepustowości kbps.',
          'Upewnij się, że suma `bandwidth remaining percent` klas niepriorytetowych wynosi `100%`, i zweryfikuj progi WTD.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. rt-qos-cat9k-uadp-vs-cat8k-hqos
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-qos-cat9k-uadp-vs-cat8k-hqos',
    {
      title: 'Апаратне вихідне чергування Catalyst 9000 2P6Q3T проти ієрархічного шейпінгу QFP HQoS на Catalyst 8000',
      designBrief:
        'Опануйте архітектурну різницю між спільним вихідним буфером UADP ASIC `2P6Q3T` (і Silicon One `VoQ`) на Catalyst 9000 та ієрархічним QoS (`HQoS`) QFP із сублінійним шейпінгом на маршрутизаторах WAN Catalyst 8000 / ASR 1000.',
      overview:
        'Спроба перенести кампусну конфігурацію QoS Catalyst 9300 напряму на WAN-маршрутизатор Catalyst 8300 — або навпаки — миттєво руйнує SLA голосу й критичних застосунків. ASIC UADP у Catalyst 9200/9300/9500 спираються на лінійні апаратні черги `2P6Q3T`, оптимізовані під мікросекундні сплески на фізичних портах `1G/10G/25G/100G` з обмеженим субінтерфейсним шейпінгом. Натомість процесори Quantum Flow Processor (QFP) на Catalyst 8000 (`C8200/C8300/C8500`) і ASR 1000 виконують глибокий **Hierarchical QoS (HQoS)**: батьківський шейпер узгоджує сублінійний CIR провайдера (наприклад, `200 Mbps` через фізичний порт `1 Gbps` SFP) або тунельний вузол SD-WAN/DMVPN, створюючи керований зворотний тиск (backpressure), щоб дочірня політика `LLQ/CBWFQ` спрацьовувала ДО сліпого вхідного полісера оператора.',
      keyConcepts: [
        {
          term: 'Апаратна архітектура черг Catalyst 9000 UADP `2P6Q3T` і пули буферів',
          detail:
            'Порти UADP 2.0/3.0 надають 8 апаратних вихідних черг (`2` Strict Priority `P1/P2` + `6` зважених черг `SRR/DRR`) із `3` порогами Weighted Tail-Drop (`3T`) на кожну чергу (`2P6Q3T`). Пакети розміщуються у спільних буферних пулах ASIC (`16–36 MB` UADP проти `8 GB HBM` VoQ на Silicon One `C9500X`), а `qos queue-softmax-multiplier` розширює еластичне запозичення буфера під короткі сплески.'
        },
        {
          term: 'Обмеження L3-субінтерфейсів і портового шейпінгу на Catalyst 9000',
          detail:
            'На відміну від WAN-маршрутизаторів, стандартні комутатори Catalyst 9000 UADP не підтримують довільного незалежного по-субінтерфейсного HQoS (крім вузьких режимів суб-інтерфейсів `C9500` у свіжих релізах IOS-XE) — кампусний QoS планує черги виключно на рівні **фізичного порту / port-channel**.'
        },
        {
          term: '2- та 3-рівневий Hierarchical QoS (`HQoS`) на Catalyst 8000 QFP',
          detail:
            'Мікрокод QFP на Catalyst 8000 підтримує багаторівневі дерева планування (тисячі віртуальних черг у памʼяті пакетів QFP): Рівень 1 шейпить фізичний транк або загальний канал провайдера (`shape average 200000000`), Рівень 2 шейпить кожен субінтерфейс/VRF/тунель (`NHRP/DMVPN` чи CIR сайту `SD-WAN`), а Рівень 3 планує дочірні `LLQ` (`EF`) + `CBWFQ` (`AF41/AF21/DF`).'
        },
        {
          term: 'Чому сублінійні канали Metro-E відмовляють без батьківського шейпера',
          detail:
            'Коли WAN-канал `200 Mbps` Metro-E передається фізичним оптичним стиком `1 Gbps`, фізичне кільце передачі маршрутизатора ніколи не заповнюється нижче `1 Gbps`. Без батьківської політики `shape average 200000000` (оптимально `190–194 Mbps` із запасом на службовий оверхед VLAN/L2!) маршрутизатор вистрілює пакети на швидкості `1 Gbps`, повністю обходячи дочірній LLQ і віддаючи голосовий трафік на поталу полісеру провайдера!'
        },
        {
          term: 'Перехід від `UADP 3.0` (`C9500`) до `Silicon One Q200` (`C9500X`) VoQ',
          detail:
            'Комутатори Catalyst 9500X (`C9500X-28C8D`) замінюють спільні вихідні буфери UADP на **Virtual Output Queuing (VoQ)** Silicon One Q200 із `80 MB` накристальної SRAM + `8 GB` HBM (`configuring_qos_c9500x.html`). VoQ запобігає блокуванню Head-of-Line між вихідними портами при перевантаженнях `100G -> 25G` без агресивного крутіння `softmax`.'
        }
      ],
      architectureDetails: [
        'Передумови: перед запуском граничного WAN-маршрутизатора або сублінійного L3 Metro-E зʼясуйте у провайдера точний `CIR`, інкапсуляційні накладні витрати (`QinQ`/`MPLS`/`IPsec`) та допуск сплесків (`Bc`/`Be`), і перевірте, чи працює пристрій на UADP (Cat9K) чи QFP (Cat8K/ASR1K).',
        'Обмеження платформи: Catalyst 9200 (`UADP 2.0 Mini`) має скорочену кількість черг (`1P3Q3T`/`2P6Q3T` залежно від SKU) і мізерний буфер `~6 MB` — ніколи не ставте Catalyst 9200 прямо перед сублінійним полісером оператора замість QFP HQoS! Catalyst 8300/8500 QFP підтримує десятки тисяч черг HQoS, але шейпінг нижче `~1 Mbps` чи масовий IPsec+HQoS вимагають перевірки навантаження QFP (`show platform hardware qfp active feature qos`).',
        'Попередження про операційний ризик: завдання батьківського `shape average` рівним `100%` договірного CIR оператора (наприклад, `200,000,000 bps` на `200M` каналі) без віднімання `5%` на преамбулу Ethernet, FCS, теги QinQ чи IPsec призводить до того, що пакети приходять до оператора вище його token bucket — і оператор тихо дропає `EF`-голос попри чисту статистику `show policy-map` на роутері!',
        'Детермінований відкат: збережіть `show policy-map interface` і `show platform hardware qfp active feature qos config` (Cat8K) або `show platform hardware fed switch active qos` (Cat9K). Відкотіть зміни HQoS чи шейпінгу, повернувши попередню привʼязку `service-policy` або знявши обгортку батьківського `shape`.'
      ],
      cliTitles: [
        'Дворівневий QFP HQoS на Catalyst 8300 для каналу 200M CIR на оптичному порту 1G',
        'Аудит апаратних черг Catalyst 9500 UADP `2P6Q3T` проти перевірки Cat8K QFP HQoS'
      ],
      expected:
        'Simulated evidence: `show policy-map interface GigabitEthernet0/0/0 output` доводить роботу батьківського шейпера QFP на `192000000 bps` з інтервалом `4 ms` (`768000 bits` `Bc`), коректно гальмуючи `class-default` (`1842` контрольованих дропи) всередині роутера при `0` втратах голосу `CM_VOICE_EF` (`priority level 1`).',
      comparisonTable: {
        title: 'Порівняння Catalyst 9000 UADP, Catalyst 9500X Q200 і Catalyst 8000 QFP QoS',
        headers: ['Архітектурний параметр', 'Catalyst 9300/9500 (UADP 2.0/3.0)', 'Catalyst 9500X (Silicon One Q200)', 'Catalyst 8300/8500 (QFP)'],
        rows: [
          ['Модель чергування', 'Вихідні `2P6Q3T` зі спільним буфером (`WTD`)', 'Вхідний `VoQ` (`80 MB` SRAM + `8 GB` HBM)', 'Ієрархічний `HQoS` (`LLQ/CBWFQ/WRED`)'],
          ['Сублінійний WAN-шейпінг', 'Лише рівень порту (обмежені L3 subif)', 'Обмежений апаратний шейпінг', 'Нативний 2/3-рівневий HQoS (per-CIR/VRF/tunnel)'],
          ['Керування перевантаженням', 'Детермінований WTD (`3T` пороги)', 'VoQ tail-drop / ECN / WTD', 'Імовірнісний WRED + RFC 3168 ECN'],
          ['NBAR2 (`match protocol`)', 'Не підтримується в чергуванні', 'Не підтримується в чергуванні', 'Повне QFP DPI-розпізнавання NBAR2'],
          ['Основна роль', 'Доступ / агрегація / ядро кампусу', 'Високонавантажене `100G/400G` ядро', 'Межа WAN, IPsec/SD-WAN та операторські сервіси']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Філія на WAN-каналі `200 Mbps` Metro-E показує НУЛЬ втрат на маршрутизаторі Catalyst 8300 (`show policy-map interface`), але дзвінки Microsoft Teams заїкаються щоразу під час завантаження в OneDrive',
          causes: [
            'Інженер привʼязав `PM_WAN_200M_CHILD` безпосередньо до фізичного `1 Gbps` інтерфейсу (`service-policy output PM_WAN_200M_CHILD`) без батьківського шейпера (`shape average 192000000`).',
            'Оскільки `GigabitEthernet0/0/0` працює на `1000 Mbps`, маршрутизатор не відчуває заповнення TX-кільця, ігнорує дочірній `LLQ` і врізається в полісер провайдера на `200M`.'
          ],
          resolution: [
            'Огорніть дочірню політику в `PM_WAN_200M_PARENT` із `shape average` на рівні `94%–96%` від CIR провайдера (`192000000`) та `Bc = 4ms`.',
            'Перевірте `Interval (ms): 4` у `Sustain bits/int` і переконайтеся, що сплески поглинаються керованими дропами в `class-default`.'
          ]
        },
        {
          symptom:
            'Перенесення вузла агрегації `100G -> 25G` із Catalyst 9500 (`UADP 3.0`) на Catalyst 9300 (`UADP 2.0`) збільшує дропи вихідного буфера в `show platform hardware fed ... qos` під час резервного копіювання',
          causes: [
            'UADP 2.0 (`C9300`) має лише `~16 MB` спільного буфера на ASIC проти `36 MB` на UADP 3.0 (`C9500`) і `8 GB HBM` на Silicon One (`C9500X`), вичерпуючи глибину `queue-buffers` на різких перепадах швидкості `10G/25G -> 1G`.'
          ],
          resolution: [
            'Перерозподіліть `queue-buffers ratio` на користь масових/транзакційних черг (`class-default` / `AF21`) і помірно підвищте `qos queue-softmax-multiplier` (`200–400`) на проблемних портах.',
            'Приберіть різкі перепади швидкості, перевівши серверні/агрегаційні лінки з `1G` на `10G/25G` або перейшовши на `C9500X` Q200.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому накладання плоскої політики `LLQ + CBWFQ` прямо на `1 Gbps` порт Catalyst 8300, підключений до `200 Mbps` каналу Metro-E, практично не дає жодного ефекту при перевантаженні?',
          a: 'Плоский планувальник `CBWFQ/LLQ` вмикається лише тоді, коли черга передавача фізичного порту відчуває затор на його номінальній лінійній швидкості (`1 Gbps`). Оскільки оператор обрізає потік вище `200 Mbps` далі на своєму вході, Catalyst 8300 при трафіку `200 Mbps` бачить свій `1 Gbps` інтерфейс вільним на `80%`, відправляє кадри FIFO миттєво без запуску LLQ і дозволяє оператору хаотично дропати голос. Батьківський `shape average` на `~192 Mbps` обовʼязковий для створення штучного backpressure всередині маршрутизатора.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому батьківський `shape average` слід ставити на `~94%–96%` від контрактного CIR провайдера (наприклад, `192 Mbps` для `200 Mbps` лінку), а не рівно `200,000,000 bps`?',
          a: 'Ethernet-шейпери IOS-XE рахують L3+L2 байти кадру (`14B` заголовок + IP), тоді як полісери операторів Metro-E враховують повне обрамлення Layer 1: `8B` преамбулу/SFD, `12B` міжкадровий інтервал IFG, `4B` FCS та операторські теги QinQ/MPLS. На коротких 64–200-байтових голосових пакетах цей ~24+-байтовий оверхед виводить потік роутера `200 Mbps` за стелю полісера оператора `200 Mbps` — провокуючи тихі втрати `EF`-трафіку в мережі провайдера.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим Virtual Output Queuing (`VoQ`) у Silicon One Q200 (`C9500X`) архітектурно відрізняється від вихідних черг `2P6Q3T` у UADP 3.0 (`C9500`) під час перевантаження через невідповідність швидкостей?',
          a: 'UADP 3.0 буферизує кадри у спільному **вихідному** буфері ASIC (`36 MB`), тому один сильно перевантажений вихідний порт `10G` здатен вичерпати загальний резерв пулу або створити зворотний тиск. Silicon One Q200 буферизує перевантажені кадри на **вхідному** конвеєрі в ізольованих чергах `VoQ` під кожен вихідний порт на базі `80 MB` SRAM + `8 GB` HBM — унеможливлюючи Head-of-Line Blocking сусідніх здорових портів і поглинаючи масивні мікросплески `100G -> 10G` без втрат.',
          difficulty: 'Senior'
        },
        {
          q: 'Як 3-рівневий HQoS на хабі SD-WAN / DMVPN Catalyst 8000 запобігає тому, щоб один хаб `1 Gbps` перевантажив віддалену філію `50 Mbps`?',
          a: 'Трирівнева політика HQoS на Рівні 1 обмежує загальний фізичний порт хаба (`1 Gbps` або CIR каналу), на Рівні 2 шейпить кожного динамічного тунельного сусіда DMVPN/SD-WAN окремо (`nhrp map group` / по-тунельний `shape average 48000000`), а на Рівні 3 планує дочірні `LLQ/CBWFQ` для кожної філії — гарантуючи пріоритет голосу до кожного сайту без взаємного перевантаження.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування сублінійного QFP HQoS-шейпінгу та аудит апаратних черг `2P6Q3T`',
        objectives: [
          'Загорнути дочірню політику підприємства в `4ms`-батьківський шейпер на `95%` сублінійного CIR.',
          'Перевірити лічильники пріоритетної черги та `class-default` в CLI QFP і UADP.'
        ],
        steps: [
          'Створіть `PM_WAN_200M_CHILD` і вкладіть у `PM_WAN_200M_PARENT` (`shape average 192000000 768000 0`).',
          'Перегляньте `show policy-map interface`, переконавшись у `Interval (ms) = 4` (`Tc = Bc / CIR = 768k / 192M = 0.004s`).',
          'На Catalyst 9300/9500 перевірте апаратний розподіл черг `2P6Q3T` через `show platform hardware fed switch active qos queue stats interface ...`.'
        ]
      }
    },
    {
      title: 'Sprzętowe kolejkowanie wyjściowe Catalyst 9000 2P6Q3T vs hierarchiczne kształtowanie QFP HQoS na Catalyst 8000',
      designBrief:
        'Opanuj różnicę architektoniczną między współdzielonym buforem wyjściowym UADP ASIC `2P6Q3T` (oraz Silicon One `VoQ`) na Catalyst 9000 a hierarchicznym QoS (`HQoS`) QFP z kształtowaniem sub-rate na routerach WAN Catalyst 8000 / ASR 1000.',
      overview:
        'Próba skopiowania kampusowej konfiguracji QoS z Catalyst 9300 wprost na router WAN Catalyst 8300 — albo odwrotnie — natychmiast rujnuje SLA dla głosu i aplikacji SaaS. Układy ASIC UADP w Catalyst 9200/9300/9500 opierają się na liniowym kolejkowaniu wyjściowym `2P6Q3T`, dostrojonym pod mikrosekundowe skoki na fizycznych portach `1G/10G/25G/100G` przy ograniczonym kształtowaniu subinterfejsów. Tymczasem procesory Quantum Flow Processor (QFP) w Catalyst 8000 (`C8200/C8300/C8500`) i ASR 1000 realizują głęboki **Hierarchical QoS (HQoS)**: nadrzędny shaper dopasowuje pasmo do CIR operatora (np. `200 Mbps` na fizycznym porcie `1 Gbps` SFP) lub tunelowego węzła SD-WAN/DMVPN, wywołując kontrolowane ciśnienie zwrotne, aby podrzędna polityka `LLQ/CBWFQ` zadziałała ZANIM ruch uderzy w ślepy policer operatora.',
      keyConcepts: [
        {
          term: 'Architektura sprzętowych kolejek Catalyst 9000 UADP `2P6Q3T` i pule buforów',
          detail:
            'Porty UADP 2.0/3.0 wystawiają 8 sprzętowych kolejek wyjściowych (`2` Strict Priority `P1/P2` + `6` ważonych kolejek `SRR/DRR`) z `3` progami Weighted Tail-Drop (`3T`) na kolejkę (`2P6Q3T`). Pakiety trafiają do współdzielonych pul buforów ASIC (`16–36 MB` UADP vs `8 GB HBM` VoQ na Silicon One `C9500X`), a `qos queue-softmax-multiplier` rozszerza elastyczne pożyczanie bufora pod nagłe skoki.'
        },
        {
          term: 'Ograniczenia subinterfejsów L3 oraz kształtowania portowego na Catalyst 9000',
          detail:
            'W przeciwieństwie do routerów WAN standardowe przełączniki Catalyst 9000 UADP nie obsługują swobodnego niezależnego HQoS per VLAN/subinterfejs (poza wybranymi trybami subinterfejsów `C9500` w nowszym IOS-XE) — kampusowy QoS szereguje kolejki ściśle na poziomie **fizycznego portu / port-channel**.'
        },
        {
          term: '2- i 3-poziomowy Hierarchical QoS (`HQoS`) w Catalyst 8000 QFP',
          detail:
            'Mikrokod QFP w Catalyst 8000 obsługuje głębokie drzewa harmonogramowania (tysiące wirtualnych kolejek w pamięci QFP): Poziom 1 kształtuje fizyczny trunk lub sumaryczne pasmo operatora (`shape average 200000000`), Poziom 2 kształtuje każdy subinterfejs/VRF/tunel (`NHRP/DMVPN` lub CIR oddziału `SD-WAN`), a Poziom 3 szereguje podrzędne klasy `LLQ` (`EF`) + `CBWFQ` (`AF41/AF21/DF`).'
        },
        {
          term: 'Dlaczego łącza Metro-E sub-rate zawodzą bez nadrzędnego shapera',
          detail:
            'Gdy łącze WAN `200 Mbps` Metro-E dostarczane jest na fizycznym porcie światłowodowym `1 Gbps`, fizyczna kolejka TX routera nigdy nie zapełnia się poniżej `1 Gbps`. Bez polityki nadrzędnej `shape average 200000000` (optymalnie `190–194 Mbps`, by uwzględnić narzut VLAN/L2!) router wypycha serie z prędkością `1 Gbps`, całkowicie omija podrzędne LLQ i oddaje głos na losowe cięcie przez policer ISP!'
        },
        {
          term: 'Zmiana paradygmatu z `UADP 3.0` (`C9500`) na `Silicon One Q200` (`C9500X`) VoQ',
          detail:
            'Przełączniki Catalyst 9500X (`C9500X-28C8D`) zastępują współdzielone bufory wyjściowe UADP architekturą **Virtual Output Queuing (VoQ)** układu Silicon One Q200 z `80 MB` wbudowanej SRAM + `8 GB` HBM (`configuring_qos_c9500x.html`). VoQ eliminuje blokowanie Head-of-Line między portami wyjściowymi przy ostrych zatorach `100G -> 25G` bez agresywnego kręcenia `softmax`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed uruchomieniem brzegowego routera WAN lub sub-rate L3 Metro-E pozyskaj od operatora dokładny `CIR`, narzut enkapsulacji (`QinQ`/`MPLS`/`IPsec`) oraz tolerancję impulsów (`Bc`/`Be`), i upewnij się, czy platforma pracuje na UADP (Cat9K) czy QFP (Cat8K/ASR1K).',
        'Ograniczenia platformy: Catalyst 9200 (`UADP 2.0 Mini`) ma zredukowaną liczbę kolejek (`1P3Q3T`/`2P6Q3T` zależnie od SKU) i skromny bufor `~6 MB` — nigdy nie stawiaj Catalyst 9200 wprost przed sub-rate policerem operatora zamiast QFP HQoS! Catalyst 8300/8500 QFP obsługuje dziesiątki tysięcy kolejek HQoS, choć kształtowanie poniżej `~1 Mbps` lub gęsty IPsec+HQoS wymaga kontroli CPU/QFP (`show platform hardware qfp active feature qos`).',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie nadrzędnego `shape average` równego `100%` umownego CIR operatora (np. `200,000,000 bps` na łączu `200M`) bez odjęcia `5%` na preambułę Ethernet, FCS, tagi QinQ czy IPsec sprawia, że ramki trafiają do operatora powyżej jego token bucketu — powodując ciche odrzucanie głosu `EF` przez ISP mimo czystego `show policy-map` na routerze!',
        'Deterministyczny rollback: przed zmianą zapisz `show policy-map interface` oraz `show platform hardware qfp active feature qos config` (Cat8K) lub `show platform hardware fed switch active qos` (Cat9K). Wycofuj błędy HQoS/kształtowania przez przywrócenie poprzedniego `service-policy` lub zdjęcie nadrzędnej otoczki `shape`.'
      ],
      cliTitles: [
        '2-poziomowe QFP HQoS na Catalyst 8300 dla CIR 200M na porcie światłowodowym 1G',
        'Audyt kolejek sprzętowych Catalyst 9500 UADP `2P6Q3T` vs weryfikacja Cat8K QFP HQoS'
      ],
      expected:
        'Simulated evidence: `show policy-map interface GigabitEthernet0/0/0 output` potwierdza nadrzędne kształtowanie QFP przy `192000000 bps` z interwałem `4 ms` (`768000 bits` `Bc`), tłumiące `class-default` (`1842` kontrolowanych odrzuceń) w samym routerze przy jednoczesnych `0` stratach w kolejce głosu `CM_VOICE_EF` (`priority level 1`).',
      comparisonTable: {
        title: 'Porównanie Catalyst 9000 UADP vs Catalyst 9500X Q200 vs Catalyst 8000 QFP QoS',
        headers: ['Cecha architektoniczna', 'Catalyst 9300/9500 (UADP 2.0/3.0)', 'Catalyst 9500X (Silicon One Q200)', 'Catalyst 8300/8500 (QFP)'],
        rows: [
          ['Model kolejkowania', 'Wyjściowe `2P6Q3T` ze wspólnym buforem (`WTD`)', 'Wejściowe `VoQ` (`80 MB` SRAM + `8 GB` HBM)', 'Hierarchiczny `HQoS` (`LLQ/CBWFQ/WRED`)'],
          ['Kształtowanie WAN sub-rate', 'Tylko poziom portu (ograniczone subif L3)', 'Ograniczone kształtowanie sprzętowe', 'Natywny 2/3-poziomowy HQoS (per-CIR/VRF/tunel)'],
          ['Reakcja na przeciążenie', 'Deterministyczny WTD (`3T` progi)', 'VoQ tail-drop / ECN / WTD', 'Probabilistyczny WRED + RFC 3168 ECN'],
          ['NBAR2 (`match protocol`)', 'Brak w kolejkowaniu sprzętowym', 'Brak w kolejkowaniu sprzętowym', 'Pełne QFP DPI NBAR2 obsługiwane'],
          ['Główna rola', 'Dostęp / agregacja / rdzeń kampusu', 'Obciążony mikroimpulsami rdzeń `100G/400G`', 'Krawędź WAN, IPsec/SD-WAN i usługi operatorskie']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Oddział na łączu WAN `200 Mbps` Metro-E wykazuje ZERO odrzuceń na routerze Catalyst 8300 (`show policy-map interface`), lecz rozmowy Microsoft Teams zacinają się przy każdym starcie wysyłania plików OneDrive',
          causes: [
            'Inżynier podpiął `PM_WAN_200M_CHILD` bezpośrednio pod fizyczny port `1 Gbps` (`service-policy output PM_WAN_200M_CHILD`) bez nadrzędnego shapera (`shape average 192000000`).',
            'Ponieważ `GigabitEthernet0/0/0` działa z prędkością `1000 Mbps`, router nigdy nie odczuwa zatoru w kolejce TX, ignoruje podrzędne `LLQ` i uderza w policer ISP `200M`.'
          ],
          resolution: [
            'Owiń politykę podrzędną w `PM_WAN_200M_PARENT` ze `shape average` na poziomie `94%–96%` CIR operatora (`192000000`) i `Bc = 4ms`.',
            'Zweryfikuj `Interval (ms): 4` w `Sustain bits/int` i obserwuj kontrolowane odrzucenia w `class-default` chroniące ruch priorytetowy.'
          ]
        },
        {
          symptom:
            'Przeniesienie węzła agregacji `100G -> 25G` z Catalyst 9500 (`UADP 3.0`) na Catalyst 9300 (`UADP 2.0`) zwiększa odrzucenia bufora wyjściowego w `show platform hardware fed ... qos` podczas backupów',
          causes: [
            'UADP 2.0 (`C9300`) dysponuje tylko `~16 MB` wspólnego bufora na ASIC w porównaniu z `36 MB` w UADP 3.0 (`C9500`) i `8 GB HBM` w Silicon One (`C9500X`), co wyczerpuje `queue-buffers` na ostrych przejściach prędkości `10G/25G -> 1G`.'
          ],
          resolution: [
            'Zwiększ `queue-buffers ratio` dla kolejek masowych/transakcyjnych (`class-default` / `AF21`) i umiarkowanie podnieś `qos queue-softmax-multiplier` (`200–400`) na przeciążonych portach.',
            'Eliminuj strome redukcje prędkości, migrując uplinki serwerów/agregacji z `1G` na `10G/25G` lub stosując `C9500X` Q200.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przypięcie płaskiej polityki `LLQ + CBWFQ` bezpośrednio na port `1 Gbps` Catalyst 8300 podpięty do łącza Metro-E `200 Mbps` nie daje praktycznie żadnej ochrony w czasie zatoru?',
          a: 'Płaski harmonogram `CBWFQ/LLQ` uruchamia się dopiero wtedy, gdy pierścień TX fizycznego portu doświadcza przeciążenia przy własnej prędkości liniowej (`1 Gbps`). Ponieważ operator wycina nadmiar ponad `200 Mbps` dalej na swoim policerze wejściowym, Catalyst 8300 przy `200 Mbps` widzi swój interfejs `1 Gbps` jako zajęty w `20%`, wysyła pakiety natychmiast kolejką FIFO bez aktywacji LLQ i pozwala ISP losowo zrzucać głos. Nadrzędny `shape average` na `~192 Mbps` jest konieczny do wymuszenia zatoru wewnątrz routera.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nadrzędny `shape average` należy ustawić na `~94%–96%` kontraktowego CIR operatora (np. `192 Mbps` dla łącza `200 Mbps`), a nie dokładnie `200,000,000 bps`?',
          a: 'Ethernetowe shapery IOS-XE liczą bajty ramki L3+L2 (`14B` nagłówka + IP), podczas gdy policery Metro-E operatorów mierzą pełne taktowanie drutu Layer 1: `8B` preambuły/SFD, `12B` przerwy międzyramkowej IFG, `4B` FCS oraz tagi QinQ/MPLS operatora. Na małych 64–200-bajtowych pakietach VoIP ten narzut `~24+` bajtów wypycha kształtowane `200 Mbps` ponad limit policera `200 Mbps` po stronie ISP — powodując ciche dropy głosu `EF`.',
          difficulty: 'Principal'
        },
        {
          q: 'Co odróżnia architektonicznie Virtual Output Queuing (`VoQ`) układu Silicon One Q200 (`C9500X`) od wyjściowego kolejkowania `2P6Q3T` w UADP 3.0 (`C9500`) podczas przeciążeń przy różnicy prędkości portów?',
          a: 'UADP 3.0 buforuje ramki we wspólnym **wyjściowym** buforze ASIC (`36 MB`), przez co jeden mocno zatkany port `10G` może wyczerpać wspólną pulę lub wywołać cofanie kolejki. Silicon One Q200 buforuje przeciążone ramki po stronie **wejściowej** w osobnych kolejkach `VoQ` przypisanych do każdego portu wyjściowego, wspartych `80 MB` SRAM + `8 GB` HBM — co całkowicie eliminuje blokowanie Head-of-Line zdrowych portów i pochłania ogromne mikroimpulsy `100G -> 10G` bez strat.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób 3-poziomowy HQoS na koncentratorze SD-WAN / DMVPN Catalyst 8000 zapobiega zalaniu oddziału `50 Mbps` przez centralny hub `1 Gbps`?',
          a: 'Polityka 3-poziomowego HQoS na Poziomie 1 kształtuje fizyczny port WAN huba (`1 Gbps` lub CIR centrali), na Poziomie 2 kształtuje indywidualnie każdy dynamiczny tunel DMVPN/SD-WAN oddziału (`nhrp map group` / per-tunel `shape average 48000000`), a na Poziomie 3 szereguje podrzędne `LLQ/CBWFQ` dla każdego oddziału — gwarantując priorytet głosu bez zatykania pojedynczego zdalnego łącza.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt kształtowania sub-rate QFP HQoS i audyt sprzętowych kolejek `2P6Q3T`',
        objectives: [
          'Owinąć podrzędną politykę korporacyjną w `4ms` nadrzędny shaper na `95%` CIR operatora.',
          'Zweryfikować liczniki kolejek priorytetowych oraz `class-default` w CLI QFP i UADP.'
        ],
        steps: [
          'Skonfiguruj `PM_WAN_200M_CHILD` i zagnieźdź w `PM_WAN_200M_PARENT` (`shape average 192000000 768000 0`).',
          'Sprawdź `show policy-map interface`, potwierdzając `Interval (ms) = 4` (`Tc = Bc / CIR = 768k / 192M = 0.004s`).',
          'Na Catalyst 9300/9500 zweryfikuj przydział sprzętowych kolejek `2P6Q3T` poleceniem `show platform hardware fed switch active qos queue stats interface ...`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. rt-qos-voip-teams-microbursts
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-qos-voip-teams-microbursts',
    {
      title: 'Розрахунок QoS для Teams/SIP голосу й відео, математика Token Bucket `Bc/Be`, втрати від різниці швидкостей та аудит мікросплесків',
      designBrief:
        'Точно розраховуйте смугу для VoIP/Microsoft Teams, обирайте `Bc = Tc * CIR` для утримання джиттера голосу до 10 мс і викривайте субмілісекундні втрати від мікросплесків, приховані за низькими 5-хвилинними середніми SNMP.',
      overview:
        'Навіть бездоганно структуровані політики MQC втрачають аудіо або гальмують TCP-завантаження, якщо інженери вгадують параметри token bucket (`Bc`/`Be`), ігнорують оверхед L2/IPsec на потоках G.711/Opus або не бачать мікросплесків від різниці швидкостей (`10G -> 1G` чи `100G -> 25G`). Оскільки SNMP опитує лічильники кожні 5 хвилин, усереднюючи 100-мікросекундні переповнення буферів, лінк із середнім завантаженням `22%` може одночасно накопичувати тисячі `output drops`. Головні архітектори точно рахують бюджети кодеків, тримають інтервал шейпера `Tc` в межах `4–10 мс` і за 60 секунд відокремлюють реальні буферні мікросплески від фізичних помилок L1.',
      keyConcepts: [
        {
          term: 'Розрахунок медіапотоків голосу й Microsoft Teams (кодек + оверхед)',
          detail:
            'Дзвінок `G.711` (`64 kbps` корисного навантаження) при `20 мс` пакуванні (`50 pps`) виростає до `87.2 kbps` в Ethernet (`14B Eth + 20B IP + 8B UDP + 12B RTP + 4B FCS + 160B payload = 218B * 8 * 50`) і до `~110–130 kbps` усередині тунелів IPsec/SD-WAN! Microsoft Teams маркує аудіо як `EF (DSCP 46)` (~30–100 kbps), відео як `AF41 (DSCP 34)` (`1.5–4 Mbps`) і демонстрацію екрана як `AF21 (DSCP 18)`.'
        },
        {
          term: 'Математика Token Bucket шейпера (`Tc = Bc / CIR`, нульовий `Be` для голосу)',
          detail:
            'У шейпері (`shape average CIR Bc Be`) маршрутизатор випускає до `Bc` біт за кожен інтервал `Tc = Bc / CIR`. IOS-XE підбирає `Tc` динамічно (~4–32 мс), що на повільних каналах (`<= 10 Mbps`) перевищує `10 мс`. Явне завдання `Bc = 0.004 * CIR` (із `Be = 0`) фіксує `Tc = 4 мс`, не даючи великим неголосовим чергам вносити затримки й джиттер для голосу.'
        },
        {
          term: 'Token Bucket полісера (`Bc` / `Be`) та допуск сплесків',
          detail:
            'На відміну від шейперів (які буферизують надлишок), полісери (`police cir <bps> bc <bytes>`) миттєво відкидають або перемарковують сплески. Ніколи не ставте `Bc` полісера меншим за `2x` MTU чи очікуваний мілісекундний сплеск (орієнтир: `Bc = CIR_bytes_per_sec * 0.25s..0.5s` для TCP; щільніше `10–25 мс` для CBR-голосу), інакше TCP зазнає передчасних дропів при `30%` завантаження.'
        },
        {
          term: 'Фізика мікросплесків і звуження швидкості (`10G -> 1G` / `100G -> 25G`)',
          detail:
            'Коли чотири сервери `10 Gbps` або магістраль `100 Gbps` одночасно передають на порт `1 Gbps` або `10 Gbps` NAS, трафік надходить у `4–100` разів швидше, ніж вихідний порт дренує чергу — заповнюючи `1–2 MB` портового буфера за `< 200 мікросекунд`! 5-хвилинний `show interfaces` показує `15%`, хоч `output drops` безперервно зростає.'
        },
        {
          term: 'Телеметрія аудиту мікросплесків (`FED` лічильники черг і субсекундний gNMI)',
          detail:
            'Доведіть мікросплески на Catalyst 9000 за `show interfaces <if> | include output drops|rate` + `show platform hardware fed switch active qos queue stats interface <if>` (`Enqueued` проти `Dropped` у чергах `0–7`), зіставивши із `show interfaces counters errors` (`0` CRC/FCS доводить чисту оптику проти переповнення буферів черги).'
        }
      ],
      architectureDetails: [
        'Передумови: облікуйте пікову кількість одночасних голосових і HD-відеосесій Teams/SIP на філію (`N_calls * 100 kbps` + `N_video * 2.5 Mbps` + `20%` запас під сигналізацію/IPsec), зафіксуйте всі переходи `100G->25G` та `10G->1G` у топології та переконайтеся у `0` помилок CRC перед крутінням буферів QoS.',
        'Обмеження платформи: НЕ зменшуйте `Tc` нижче `4 мс` (надто малий `Bc` відносно `1500B` MTU = `12,000 біт` ламає математику токенів на каналах до 3 Mbps!). На Catalyst 9200/9300 сліпе виставлення `qos queue-softmax-multiplier 1200` витягує спільний пул памʼяті ASIC глобально й здатне позбавити буферів сусідні порти під час одночасних сплесків.',
        'Попередження про операційний ризик: полісінг TCP `AF21` або `class-default` із крихітним типовим `Bc` (`8000` байт) на швидкісних лінках ріже віконні сплески TCP навпіл, викликаючи хронічні ретрансміти і скарги користувачів на «повільну файлову шару на порожньому гігабітному каналі».',
        'Детермінований відкат: зафіксуйте початкові `Bc`/`Be` у `show policy-map` та `qos queue-softmax-multiplier`. Відкочуйте налаштування буферів і шейпера через `no qos queue-softmax-multiplier` або відновлення точних попередніх значень `shape average`.'
      ],
      cliTitles: [
        'Розрахунок шейпера Teams/VoIP (`Tc = 4ms` на 50M WAN) і тюнінг буферів Catalyst 9K',
        'Діагностика мікросплесків проти Layer 1 (`FED` статистика черг і розділення помилок)'
      ],
      expected:
        'Simulated evidence: `show interfaces` показує `5 minute output rate 1.84 Gbps` (`18.4%` від `10G`) із `0 CRC` та `84210` output drops, а `show platform hardware fed ... qos queue stats` ізолює 100% втрачених байтів строго в `Queue 6 (DF)` при `0` втратах голосової `Queue 0 (P1)`.',
      comparisonTable: {
        title: 'Довідник розрахунку Voice/Video, Token Bucket та діагностики мікросплесків',
        headers: ['Сценарій / параметр', 'Інженерна формула / правило', 'Приклад (50M WAN)', 'Відмова при порушенні'],
        rows: [
          ['Дзвінок G.711 через Ethernet', '`218 B * 8 * 50 pps = 87.2 kbps`', '30 дзвінків = `2.62 Mbps` (+IPsec = `3.9M`)', 'Розрахунок лише за `64 kbps` занижує LLQ на 36%'],
          ['Teams HD Відео + Screen Share', '`1.5–4 Mbps` відео + `0.5 Mbps` share', '`AF41` `25–30%` + `AF21` `35%`', 'Брак `AF41` руйнує чіткість камери й демонстрації'],
          ['Низькоджиттерний шейпер `Bc`', '`Bc = CIR * 0.004` (`Tc = 4 мс`), `Be = 0`', '`48M * 0.004 = 192,000 bits`', '`Tc > 25 мс` гальмує голос за великими кадрами TCP'],
          ['Аудит мікросплесків', 'Порівняння `CRC` та `FED Queue Drops`', '`0 CRC` + дропи в `Queue 6`', 'Заміна справної оптики марно витрачає вікно робіт']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'WAN-канал `10 Mbps` демонструє спокійне `5-minute load 40%`, але TCP-бекапи зависають, а голос ікає щоразу під час великої серії кадрів у шейпері',
          causes: [
            'Інженер задав `shape average 9500000` із надто великим ручним `Bc` (наприклад, `Bc = 950000` біт -> `Tc = 100 мс`) і ненульовим `Be`, дозволивши 100-мілісекундним серіям монополізувати канал перед LLQ.',
            'Або 1500-байтовий кадр TCP (`~1.2 мс` серіалізації на 10M) не обмежений `4–10 мс` інтервалом `Tc`.'
          ],
          resolution: [
            'Перерахуйте `Bc` для `Tc = 10 мс` (або `4 мс`, де `Bc >= 12000 bits` уміщує 1 повний MTU-кадр): для `9.5M` встановіть `shape average 9500000 95000 0` (`Tc = 10 мс`).',
            'Переконайтеся, що `CM_VOICE_EF` сидить у `priority level 1` з `0` втратами у `show policy-map interface`.'
          ]
        },
        {
          symptom:
            'Сервери iSCSI/SMB на `10G` портах при записі на `1G` сервери філій скаржаться на різке падіння пропускної здатності TCP попри завантаження `1G` порту `< 20%` у SNMP',
          causes: [
            'Класичний мікросплеск від `10:1` різниці швидкостей: `10G`-сервери генерують `10x` лінійні сплески, які переповнюють вихідну чергу `2P6Q3T` `Queue 6 (DF)` на `1G`-порту за 150 мікросекунд, лишаючись невидимими для 5-хвилинних графіків SNMP.'
          ],
          resolution: [
            'Підтвердіть через `show platform hardware fed switch active qos queue stats` зростання `Dropped(bytes)` у `Queue 6` за `CRC = 0`.',
            'Тимчасово задайте `qos queue-softmax-multiplier 400` і більшу частку `queue-buffers ratio` для `AF21`/`DF`, запланувавши перехід порту приймача з `1G` на `10G` (або ввімкнення TCP pacing / ECN).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `10G` аплінк Catalyst 9300 при середньому завантаженні `18%` у SolarWinds/SNMP може губити десятки тисяч пакетів на годину — і яка одна команда CLI доводить це за 10 секунд?',
          a: 'SNMP опитує лічильники октетів раз на 300 секунд, повністю згладжуючи 100-мікросекундні мікросплески `100G -> 10G` чи `4x 10G -> 10G`, які миттєво переповнюють `~2 MB` портового буфера ASIC. Команда `show platform hardware fed switch active qos queue stats interface <if>` одразу показує апаратні `Dropped(bytes)` по кожній черзі поруч із `0` помилок CRC у `show interfaces`.',
          difficulty: 'Principal'
        },
        {
          q: 'Налаштовуючи `shape average 50000000 Bc Be` для каналу філії Microsoft Teams, чому ви обчислюєте `Bc = 200000` (`Tc = 4 мс`) із `Be = 0`, а не задаєте великий розмір сплеску?',
          a: 'У шейпері token bucket співвідношення `Tc = Bc / CIR` визначає максимальний часовий інтервал, протягом якого сплеск нижчого пріоритету може займати токени передачі. Якщо `Bc` дає `Tc = 50–100 мс`, голос відчуває стрибки затримок `50–100 мс`. Утримання `Tc = 4 мс` (`Bc = 50M * 0.004 = 200,000 bits`) і `Be = 0` жорстко обмежує джиттер нижче `10 мс`, вільно пропускаючи повні `1500B` (`12,000 біт`) кадри MTU.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому розрахунок черги `EF` Voice LLQ за формулою `64 kbps * N_calls` недооцінює реальний дзвінок G.711 на понад 35% в Ethernet і на понад 50% поверх SD-WAN IPsec?',
          a: '`64 kbps` — це лише чисте корисне навантаження кодека G.711. За інтервалу `20 мс` (`50 pps`) кожні `160` байт голосу обростають `12B RTP + 8B UDP + 20B IP + 18B Eth/FCS` = `218 байт` (`87.2 kbps` у LAN). Додавання `802.1Q` (`4B`), CAPWAP або IPsec ESP/UDP-NAT-T піднімає споживання одного дзвінка до `~110–130 kbps` — тож 50 розмов потребують `~5.5–6.5 Mbps`, а не `3.2 Mbps`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому бездумне викручування `qos queue-softmax-multiplier` на `1200` на всіх портах Catalyst 9300 здатне погіршити загальну стабільність комутатора?',
          a: 'ASIC Catalyst 9300 виділяє буферну памʼять зі спільного пулу (`~16 MB` на UADP 2.0). Підняття `softmax-multiplier` до `1200` дозволяє одному перевантаженому порту вичерпати надмірну частку спільного буфера ASIC під час шторму, забираючи запас у сусідніх здорових портів того ж ядра ASIC і провокуючи супутні втрати на неповʼязаних лінках.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок `Bc` Token Bucket та аудит мікросплесків у лічильниках черг `FED`',
        objectives: [
          'Розрахувати бюджет LLQ для одночасних дзвінків G.711/Teams та значення `Bc` при `Tc = 4 мс`.',
          'Відокремити апаратні дропи мікросплесків у `Queue 6` від фізичних помилок CRC L1 через `FED` CLI.'
        ],
        steps: [
          'Розрахуйте `PM_TEAMS_50M_PARENT` під 30 IPsec-дзвінків G.711 (`4.0 Mbps` LLQ `10%`) + `48 Mbps` CIR (`Bc = 192,000 bits`, `Be = 0`).',
          'Проведіть аудит `show interfaces` (`CRC` = 0, `Total output drops` > 0) разом із `show platform hardware fed switch active qos queue stats`.',
          'Застосуйте помірний `qos queue-softmax-multiplier 400` і скоригуйте `queue-buffers ratio`, повторно замірявши втрати.'
        ]
      }
    },
    {
      title: 'Wymiarowanie QoS dla głosu i wideo Teams/SIP, matematyka Token Bucket `Bc/Be`, spadki prędkości i audyt mikroimpulsów',
      designBrief:
        'Precyzyjnie wyliczaj pasmo dla VoIP/Microsoft Teams, dobieraj `Bc = Tc * CIR` dla utrzymania jittera poniżej 10 ms i wykrywaj submilisekundowe dropy z mikroimpulsów ukryte za niskimi 5-minutowymi średnimi SNMP.',
      overview:
        'Nawet dobrze zbudowane polityki MQC gubią audio lub dławią transfery TCP, gdy inżynierowie zgadują parametry token bucketu (`Bc`/`Be`), ignorują narzut L2/IPsec na strumieniach G.711/Opus albo błędnie diagnozują mikroimpulsy z redukcji prędkości (`10G -> 1G` lub `100G -> 25G`). Ponieważ SNMP odpytuje liczniki co 5 minut, wygładzając 100-mikrosekundowe przepełnienia buforów, łącze obciążone średnio w `22%` może jednocześnie generować tysiące `output drops`. Główni architekci wyliczają dokładne budżety kodeków, trzymają interwał shapera `Tc` na poziomie `4–10 ms` i w 60 sekund oddzielają realne mikroimpulsy buforowe od fizycznych błędów warstwy L1.',
      keyConcepts: [
        {
          term: 'Wymiarowanie głosu i wideo Microsoft Teams (kodek + narzut nagłówków)',
          detail:
            'Połączenie `G.711` (`64 kbps` samego dźwięku) przy próbkowaniu `20 ms` (`50 pps`) rośnie do `87.2 kbps` w Ethernecie (`14B Eth + 20B IP + 8B UDP + 12B RTP + 4B FCS + 160B payload = 218B * 8 * 50`) oraz do `~110–130 kbps` w tunelach IPsec/SD-WAN! Microsoft Teams klasyfikuje Audio jako `EF (DSCP 46)` (~30–100 kbps), Wideo jako `AF41 (DSCP 34)` (`1.5–4 Mbps`) i Udostępnianie Ekranu jako `AF21 (DSCP 18)`.'
        },
        {
          term: 'Matematyka Token Bucket shapera (`Tc = Bc / CIR`, zero `Be` dla głosu)',
          detail:
            'W kształtowaniu ruchu (`shape average CIR Bc Be`) router wypuszcza maksymalnie `Bc` bitów w jednym oknie czasu `Tc = Bc / CIR`. IOS-XE dobiera `Tc` automatycznie (~4–32 ms), co na wolniejszych łączach (`<= 10 Mbps`) przekracza `10 ms`. Jawne ustawienie `Bc = 0.004 * CIR` (przy `Be = 0`) wymusza `Tc = 4 ms`, blokując wprowadzanie jittera głosowego przez kolejki danych.'
        },
        {
          term: 'Token Bucket policera (`Bc` / `Be`) i tolerancja skoków ruchu',
          detail:
            'W przeciwieństwie do shaperów (buforujących nadwyżkę), policery (`police cir <bps> bc <bytes>`) natychmiast odrzucają lub przemarkowują nadmiarowe skoki. Nigdy nie ustawiaj `Bc` policera poniżej `2x` MTU lub spodziewanej serii milisekundowej (typowo: `Bc = CIR_bytes_per_sec * 0.25s..0.5s` dla impulsowego TCP; ciaśniej `10–25 ms` dla CBR głosu), inaczej TCP straci wydajność już przy `30%` wysycenia.'
        },
        {
          term: 'Fizyka redukcji prędkości (`10G -> 1G` / `100G -> 25G`) i mikroimpulsów',
          detail:
            'Gdy cztery serwery `10 Gbps` lub rdzeń `100 Gbps` nadają jednocześnie na pojedynczy port `1 Gbps` albo `10 Gbps` NAS, ruch napływa `4–100x` szybciej niż port wyjściowy potrafi go opróżnić — zapełniając `1–2 MB` bufora portowego poniżej `200 mikrosekund`! 5-minutowe obciążenie w `show interfaces` wynosi `15%`, mimo stale rosnącego `output drops`.'
        },
        {
          term: 'Telemetria audytu mikroimpulsów (liczniki kolejek `FED` i gNMI sub-second)',
          detail:
            'Udowodnij mikroimpulsy na Catalyst 9000 przez `show interfaces <if> | include output drops|rate` + `show platform hardware fed switch active qos queue stats interface <if>` (`Enqueued` vs `Dropped` per kolejka sprzętowa `0–7`), zestawione z `show interfaces counters errors` (`0` CRC/FCS dowodzi czystej optyki vs wyczerpania buforów kolejki).'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: policz szczytową liczbę jednoczesnych sesji głosu i wideo HD Teams/SIP na oddział (`N_calls * 100 kbps` + `N_video * 2.5 Mbps` + `20%` zapasu na sygnalizację/IPsec), zidentyfikuj wszystkie zwężenia prędkości `100G->25G` i `10G->1G` w topologii oraz upewnij się o braku błędów CRC warstwy L1 przed strojeniem buforów.',
        'Ograniczenia platformy: NIE zmniejszaj `Tc` poniżej `4 ms` (zbyt mały `Bc` względem `1500B` MTU = `12,000 bitów` psuje odnawianie tokenów na łączach poniżej 3 Mbps!). Na Catalyst 9200/9300 ustawienie w ciemno `qos queue-softmax-multiplier 1200` zagarnia globalną pulę bufora ASIC i może zagłodzić sąsiednie porty podczas równoczesnych zatorów.',
        'Ostrzeżenie o ryzyku operacyjnym: limitowanie TCP `AF21` lub `class-default` za pomocą mikroskopijnego domyślnego `Bc` (`8000` bajtów) na szybkich łączach przecina okna transmisji TCP w połowie, wywołując lawinę retransmisji i zgłoszenia użytkowników o „powolnych dyskach sieciowych na pustym łączu 1G”.',
        'Deterministyczny rollback: zapisz przed zmianą wartości `Bc`/`Be` z `show policy-map` oraz `qos queue-softmax-multiplier`. Przywracaj bufory i kształtowanie przez `no qos queue-softmax-multiplier` lub cofnięcie dokładnych parametrów `shape average`.'
      ],
      cliTitles: [
        'Wymiarowanie shapera Teams/VoIP (`Tc = 4ms` na 50M WAN) i strojenie buforów Catalyst 9K',
        'Diagnostyka mikroimpulsów vs Layer 1 (statystyki kolejek `FED` i separacja błędów)'
      ],
      expected:
        'Simulated evidence: `show interfaces` wykazuje `5 minute output rate 1.84 Gbps` (`18.4%` z `10G`) przy `0 CRC` i `84210` odrzuceniach wyjściowych, podczas gdy `show platform hardware fed ... qos queue stats` izoluje 100% odrzuconych bajtów wyłącznie w `Queue 6 (DF)` przy `0` odrzuceń głosu w `Queue 0 (P1)`.',
      comparisonTable: {
        title: 'Poradnik wymiarowania Voice/Video, Token Bucket i diagnostyki mikroimpulsów',
        headers: ['Scenariusz / parametr', 'Wzór inżynierski / zasada', 'Przykład (50M WAN)', 'Awaria przy naruszeniu'],
        rows: [
          ['Rozmowa G.711 w Ethernecie', '`218 B * 8 * 50 pps = 87.2 kbps`', '30 rozmów = `2.62 Mbps` (+IPsec = `3.9M`)', 'Liczenie z samego `64 kbps` niedoszacowuje LLQ o 36%'],
          ['Teams HD Wideo + Screen Share', '`1.5–4 Mbps` wideo + `0.5 Mbps` share', '`AF41` `25–30%` + `AF21` `35%`', 'Głodzenie `AF41` degraduje ostrość kamery i prezentacji'],
          ['Shaper o niskim jitterze `Bc`', '`Bc = CIR * 0.004` (`Tc = 4 ms`), `Be = 0`', '`48M * 0.004 = 192,000 bits`', '`Tc > 25 ms` blokuje głos za dużymi paczkami TCP'],
          ['Audyt mikroimpulsów', 'Porównanie `CRC` vs `FED Queue Drops`', '`0 CRC` + dropy w `Queue 6`', 'Wymiana sprawnej optyki marnuje okno serwisowe']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Łącze WAN `10 Mbps` raportuje spokojne `5-minute load 40%`, lecz backupy TCP stają, a głos tnie się przy każdej większej serii ramek wpadającej w shaper',
          causes: [
            'Inżynier ustawił `shape average 9500000` ze zbyt dużym ręcznym `Bc` (np. `Bc = 950000` bitów -> `Tc = 100 ms`) i niezerowym `Be`, pozwalając 100-milisekundowym seriom zmonopolizować łącze przed kolejnym cyklem LLQ.',
            'Lub pojedynczy pakiet TCP 1500B (`~1.2 ms` serializacji na 10M) nie jest ograniczony oknem `Tc = 4–10 ms`.'
          ],
          resolution: [
            'Przelicz `Bc` dla `Tc = 10 ms` (lub `4 ms`, o ile `Bc >= 12000 bits` mieści pełną ramkę MTU): dla `9.5M` ustaw `shape average 9500000 95000 0` (`Tc = 10 ms`).',
            'Zweryfikuj brak odrzuceń w `CM_VOICE_EF` (`priority level 1`) w `show policy-map interface`.'
          ]
        },
        {
          symptom:
            'Serwery iSCSI/SMB na portach `10G` przesyłające dane do serwerów `1G` w oddziale doświadczają gwałtownych spadków TCP mimo utylizacji portu `1G` `< 20%` w SNMP',
          causes: [
            'Klasyczny mikroimpuls ze zwężenia `10:1`: serwery `10G` wysyłają serie z prędkością `10x` szybszą niż port odbiorczy, przepełniając wyjściową kolejkę `2P6Q3T` `Queue 6 (DF)` portu `1G` w 150 mikrosekund — zupełnie niewidocznie dla 5-minutowego SNMP.'
          ],
          resolution: [
            'Potwierdź przez `show platform hardware fed switch active qos queue stats`, widząc wzrost `Dropped(bytes)` w `Queue 6` przy `CRC = 0`.',
            'Tymczasowo wdróż `qos queue-softmax-multiplier 400` i większy `queue-buffers ratio` dla `AF21`/`DF`, planując upgrade portu odbiornika z `1G` na `10G` (lub włączenie TCP pacing / ECN).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego uplink `10G` na Catalyst 9300 przy średnim obciążeniu `18%` w SolarWinds/SNMP potrafi gubić dziesiątki tysięcy pakietów na godzinę — i jaka pojedyncza komenda CLI dowodzi tego w 10 sekund?',
          a: 'SNMP pobiera liczniki oktetów co 300 sekund, całkowicie wygładzając 100-mikrosekundowe mikroimpulsy `100G -> 10G` czy `4x 10G -> 10G`, które błyskawicznie zalewają `~2 MB` bufora portowego ASIC. Polecenie `show platform hardware fed switch active qos queue stats interface <if>` natychmiast pokazuje sprzętowe `Dropped(bytes)` per kolejka obok `0` błędów CRC w `show interfaces`.',
          difficulty: 'Principal'
        },
        {
          q: 'Konfigurując `shape average 50000000 Bc Be` dla łącza Microsoft Teams w oddziale, dlaczego wyliczasz `Bc = 200000` (`Tc = 4 ms`) z `Be = 0` zamiast ustawić duży rozmiar serii?',
          a: 'W shaperze token bucket zależność `Tc = Bc / CIR` określa maksymalny czas, na jaki seria ruchu o niższym priorytecie może przejąć tokeny nadawania. Gdy `Bc` daje `Tc = 50–100 ms`, pakiety głosowe doświadczają skoków opóźnienia rzędu `50–100 ms`. Utrzymanie `Tc = 4 ms` (`Bc = 50M * 0.004 = 200,000 bits`) i `Be = 0` utrzymuje jitter głosu wyraźnie poniżej `10 ms`, swobodnie mieszcząc pełne ramki MTU `1500B` (`12,000 bitów`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wymiarowanie kolejki `EF` Voice LLQ wzorem `64 kbps * N_calls` zaniża realne zapotrzebowanie rozmowy G.711 o ponad 35% w Ethernecie i ponad 50% w tunelu SD-WAN IPsec?',
          a: '`64 kbps` to jedynie czyste dane audio kodeka G.711. Przy pakowaniu `20 ms` (`50 pps`) każde `160B` głosu zyskuje `12B RTP + 8B UDP + 20B IP + 18B Eth/FCS` = `218 bajtów` (`87.2 kbps` w LAN). Dodanie tagu `802.1Q` (`4B`), CAPWAP lub nagłówków IPsec ESP/UDP-NAT-T podnosi pasmo jednego połączenia do `~110–130 kbps` — więc 50 jednoczesnych rozmów wymaga `~5.5–6.5 Mbps`, a nie `3.2 Mbps`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego bezmyślne podkręcenie `qos queue-softmax-multiplier` do `1200` na każdym porcie Catalyst 9300 może pogorszyć stabilność całego przełącznika?',
          a: 'Układ ASIC Catalyst 9300 przydziela pamięć bufora ze wspólnej puli (`~16 MB` na UADP 2.0). Podniesienie `softmax-multiplier` do `1200` pozwala jednemu zatkanemu portowi przejąć nadmierną część wspólnego bufora ASIC podczas skoku ruchu, pozbawiając zapasu sąsiednie zdrowe porty tego samego rdzenia ASIC i wywołując wtórne straty na niepowiązanych łączach.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obliczanie `Bc` Token Bucket oraz audyt mikroimpulsów w statystykach kolejek `FED`',
        objectives: [
          'Wyliczyć budżet LLQ dla równoczesnych rozmów G.711/Teams oraz wartości `Bc` dla `Tc = 4 ms`.',
          'Odróżnić sprzętowe odrzucenia mikroimpulsów w `Queue 6` od fizycznych błędów CRC L1 poprzez `FED` CLI.'
        ],
        steps: [
          'Zwymiaruj `PM_TEAMS_50M_PARENT` dla 30 rozmów G.711 po IPsec (`4.0 Mbps` LLQ `10%`) + `48 Mbps` CIR (`Bc = 192,000 bits`, `Be = 0`).',
          'Porównaj `show interfaces` (`CRC` = 0, `Total output drops` > 0) ze statystykami `show platform hardware fed switch active qos queue stats`.',
          'Zastosuj ostrożnie `qos queue-softmax-multiplier 400` oraz skoryguj `queue-buffers ratio`, a następnie ponownie zmierz odrzucenia.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. rt-ipv6-addressing-ndp-dad-slaac
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ipv6-addressing-ndp-dad-slaac',
    {
      title: 'Корпоративна адресація IPv6 (ULA проти GUA), маршрутизація Link-Local, NDP/DAD/SLAAC, прапори `M/O/A` та Stateful DHCPv6',
      designBrief:
        'Проєктуйте відмовостійкі Dual-Stack підмережі IPv6 — обираючи GUA проти ULA (пастки `RFC 6724`), P2P-лінки RFC 6164 `/127`, детерміновані шлюзи Link-Local і сумісність прапорів RA `M/O/A` на Android/Windows/macOS.',
      overview:
        'Впровадження IPv6 з підходами IPv4 призводить до зламаного перемикання Dual-Stack, ізоляції Wi-Fi пристроїв Android та привʼязки маршрутизації до префіксів провайдера. Корпоративні архітектори розділяють IPv6 на три рівні: Global Unicast Addresses (`GUA`, `/48` на майданчик із `/64` на VLAN — НІКОЛИ `/65–/126` у SLAAC VLAN, тоді як RFC 6164 `/127` є стандартом для P2P), Unique Local Addresses (`ULA fc00::/7` з критичним ризиком пріоритету RFC 6724 проти IPv4) та незмінні Link-Local (`fe80::/10`) для сусідств IGP/FHRP. У клієнтських VLAN точне керування прапорами `M`, `O`, `A` в Router Advertisement (`RA`) і `RDNSS` (`RFC 8106`) запобігає тихим збоям різних ОС.',
      keyConcepts: [
        {
          term: 'GUA (`2000::/3`) проти ULA (`fd00::/8`) та пастка пріоритету RFC 6724',
          detail:
            'Завжди призначайте `/64` на багатодоступних клієнтських VLAN (потрібно для SLAAC, EUI-64 і масштабування Catalyst FHS) та виділяйте неперервний `/48` на кампус (`256` x `/56` чи `65,536` x `/64`). Остерігайтеся ULA (`fd00::/8` RFC 4193): **RFC 6724 надає IPv4 (`::ffff:0:0/96`) ВИЩИЙ пріоритет за ULA (`fc00::/7`)** — тому клієнти Dual-Stack з ULA тихо скочуються назад на IPv4 для внутрішніх сервісів, якщо не використовувати GUA/PI!'
        },
        {
          term: 'P2P-лінки RFC 6164 `/127` і захист від вичерпання кешу NDP',
          detail:
            'Призначення `/64` на P2P-зʼєднання між двома маршрутизаторами відкриває `2^64` адрес сусідів; сканер портів по такому `/64` викликає лавину `NS`-запитів на CPU, переповнюючи Neighbor Cache. **RFC 6164** вимагає `/127` (або `/126`) на P2P-лінках маршрутизаторів (разом із `ipv6 nd ra suppress all`), прибираючи вразливість кешу сусідів і будь-які суперечки anycast.'
        },
        {
          term: 'Детерміновані Next-Hop і шлюзи FHRP на базі Link-Local (`fe80::`)',
          detail:
            'На відміну від IPv4, маршрутизатори IPv6 ЗАВЖДИ формують сусідства (`OSPFv3`, `EIGRPv6`, `RIPng`) та видають шлюз за замовчуванням у RA через адреси Link-Local (`fe80::1`, `fe80::2`, задані вручну на кожному пристрої). Оскільки `fe80::` обмежена каналом, зміна глобального префікса GUA `/64` не розриває таблиць IGP або стану NDP шлюзу.'
        },
        {
          term: 'Механіка NDP (`RS/RA/NS/NA`) і Duplicate Address Detection (`DAD`)',
          detail:
            'NDP замінює ARP і ICMP Router Discovery за допомогою ICMPv6 Types `133 (RS)`, `134 (RA)`, `135 (NS)` і `136 (NA)` поверх Solicited-Node Multicast (`ff02::1:ffxx:xxxx` без L2 broadcast!). Перед активацією будь-якої IPv6-адреси (`Tentative`) хост шле `NS` із `::` на власну Solicited-Node Multicast адресу (`DAD`). Отримання `NA` переводить інтерфейс у `DUPLICATE` і блокує адресу.'
        },
        {
          term: 'Прапори RA `M/O/A`, `RDNSS` (`RFC 8106`) та реальність DHCPv6 на Android',
          detail:
            'Хости НІКОЛИ не отримують шлюз за замовчуванням із DHCPv6 — їм ОБОВʼЯЗКОВО потрібен ICMPv6 Router Advertisement (`RA`). У RA: `A=1` (`autoconfig`) вмикає адресацію SLAAC; `O=1` (`other-config-flag`) запитує Stateless DHCPv6 для DNS/домену; `M=1` (`managed-config-flag`) вимагає Stateful DHCPv6. Критично: **Android принципово ігнорує Stateful DHCPv6 (`M=1, A=0`)** — тож корпоративний Wi-Fi мусить давати SLAAC (`A=1`) + `RDNSS` (`ipv6 nd ra dns server`), за потреби поєднаний з `O=1`/`M=1`.'
        }
      ],
      architectureDetails: [
        'Передумови: увімкніть `ipv6 unicast-routing` глобально в IOS-XE (необхідно, щоб маршрутизатори генерували ICMPv6 RA й маршрутизували IPv6!), затвердіть план IPAM по `/48` на сайт (`RFC 6177`) і призначте детерміновані `ipv6 address fe80::... link-local` на всіх інфраструктурних SVI/аплінках.',
        'Обмеження платформи: Catalyst 9200/9300/9500 використовують шаблони `sdm prefer`, що виділяють TCAM під IPv6 FIB/ACL (сучасні типові шаблони на 9300/9500 підтримують Dual-Stack нативно). Враховуйте, що кожен префікс/правило IPv6 займає `2x` слотів TCAM порівняно з 32-бітним IPv4 на старіших блоках UADP.',
        'Попередження про операційний ризик: вимкнення `A` (`no-autoconfig`) за `M=1` на корпоративному чи гостьовому Wi-Fi VLAN відрізає 100% смартфонів Android від IPv6! І навпаки, залишення `ipv6 nd ra suppress` вимкненим чи `/64` на WAN P2P-лінках відкриває CPU маршрутизатора під DoS-атаку сканування NDP.',
        'Детермінований відкат: збережіть базові `show ipv6 interface` та `show ipv6 neighbors`. Зніміть помилкові прапори RA або релей DHCPv6 через `no ipv6 nd managed-config-flag` / `no ipv6 nd prefix ... no-autoconfig` — зважайте, що хости триматимуть видані префікси SLAAC до кінця таймера `Preferred/Valid`, якщо RA не надішле відкликання з `0 0`.'
      ],
      cliTitles: [
        'Корпоративний Dual-Stack SVI (SLAAC + RDNSS + Stateless DHCPv6) та `/127` P2P',
        'Перевірка прапорів інтерфейсу IPv6, кешу NDP і підписки Solicited-Node'
      ],
      expected:
        'Simulated evidence: `show ipv6 interface Vlan120` підтверджує активний `ipv6 unicast-routing` із детермінованим `FE80::10:120:0:2`, увімкненим `ND DAD`, групою `FF02::1:FF00:2` та прапорами `Hosts use stateless autoconfig` + `Hosts use DHCP to obtain other configuration` (`A=1, O=1, M=0`) з RDNSS.',
      comparisonTable: {
        title: 'Порівняння механізмів адресації та підключення хостів IPv6',
        headers: ['Механізм / прапор', 'Прапори RA (`A/M/O`)', 'Джерело шлюзу (Gateway)', 'Корпоративна сумісність і зауваження'],
        rows: [
          ['Чистий SLAAC + RDNSS (RFC 8106)', '`A=1, M=0, O=0`', 'ICMPv6 RA (`fe80::...`)', 'Універсальний (Windows, macOS, Linux, iOS, Android); privacy IP'],
          ['SLAAC + Stateless DHCPv6', '`A=1, M=0, O=1`', 'ICMPv6 RA (`fe80::...`)', 'Рекомендований стандарт кампусу (+ RDNSS для Android)'],
          ['Лише Stateful DHCPv6', '`A=0, M=1, O=1`', 'ICMPv6 RA (`fe80::...`) — НЕ DHCPv6!', 'Лише серверні VLAN; **Android повністю ігнорує DHCPv6**'],
          ['ULA (`fd00::/8`) Dual-Stack', 'Внутрішній приватний IPv6', 'ICMPv6 RA (`fe80::...`)', 'RFC 6724 ставить IPv4 вище ULA без правки політики ОС!'],
          ['P2P-лінк RFC 6164 `/127`', 'Н/З (`ra suppress all`)', 'IGP / статичний Link-Local', 'Обовʼязковий на P2P-лінках маршрутизаторів проти NDP DoS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Робочі станції Windows отримують валідну `/128` адресу IPv6 від Infoblox/ISC DHCPv6 у `Vlan200`, але `ping6` до серверів падає з `No route to destination`',
          causes: [
            'DHCPv6 НЕ передає опцію шлюзу за замовчуванням (`Router Option`)! Хтось увімкнув `ipv6 nd ra suppress all` у `Vlan200`, вважаючи що DHCPv6 повністю замінює Router Advertisement.',
            'Або глобально не ввімкнено `ipv6 unicast-routing`, тому маршрутизатор узагалі не шле RA (`ff02::1`).'
          ],
          resolution: [
            'Перевірте `show ipv6 interface Vlan200` (не повинно бути `ND router advertisements are suppressed`).',
            'Увімкніть `ipv6 unicast-routing` глобально та зніміть `ipv6 nd ra suppress all` на клієнтських/серверних SVI (використовуйте `no-autoconfig` на префіксі, зберігаючи RA активним!).'
          ]
        },
        {
          symptom:
            'Інтерфейс SVI показує `[TEN]` або `[DUP]` (`Duplicate`) біля IPv6-адреси у `show ipv6 interface`, блокуючи весь IPv6-трафік після міграції',
          causes: [
            'Процедура DAD (`Duplicate Address Detection`) отримала Neighbor Advertisement (`NA`) від іншого вузла з таким самим Link-Local (`fe80::1`) чи Global IP — часто через петлю L2 або однакові вручну задані `fe80::1` на двох комутаторах в одному VLAN!'
          ],
          resolution: [
            'Перевірте `show ipv6 interface <if>` і `show logging | include DAD|DUP` для виявлення конфліктного MAC.',
            'Задайте кожному маршрутизатору унікальний фізичний Link-Local (`fe80::10:120:0:2` проти `:3`, лишаючи `fe80::1` виключно для VIP HSRP/VRRP) та усуньте L2-петлю.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому видача ULA (`fd00::/8`) корпоративним робочим станціям Dual-Stack зазвичай призводить до того, що 99% внутрішніх підключень тихо повертаються на IPv4?',
          a: 'Таблиця вибору адрес RFC 6724 за замовчуванням надає глобальному IPv6 GUA пріоритет `40`, IPv4 (`::ffff:0:0/96`) пріоритет `35`, а ULA (`fc00::/7`) лише пріоритет **`3`**! Коли хост розпізнає внутрішнє імʼя з записами `A` та `fd00::` `AAAA`, Happy Eyeballs / `getaddrinfo()` ОС детерміновано обирає IPv4 замість ULA, доки адміністратори не перепишуть політику префіксів на всіх клієнтах.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративні архітектори НІКОЛИ не повинні налаштовувати `ipv6 nd ra suppress all` на серверному VLAN із Stateful DHCPv6 (`M=1, A=0`)?',
          a: 'Протокол DHCPv6 не має жодного механізму для передачі шлюзу за замовчуванням або маски префікса! Навіть у чистому Stateful DHCPv6 (`M=1, A=0`) хости на 100% залежать від періодичних ICMPv6 Router Advertisement (`RA`), щоб дізнатися шлюз (`fe80::...`) і статус on-link. Придушення RA лишає хости з адресою `/128` без маршруту за замовчуванням — залишайте RA ввімкненим із `no-autoconfig` (`A=0`) і `managed-config-flag` (`M=1`).',
          difficulty: 'Senior'
        },
        {
          q: 'Яка вразливість безпеки виникає при використанні `/64` підмереж на P2P-лінках між маршрутизаторами замість RFC 6164 `/127`, і як захистити інтерфейс P2P?',
          a: 'Підмережа `/64` містить `18 квінтильйонів` валідних on-link адрес. Якщо зовнішній сканер перебирає випадкові IP із цього `/64`, маршрутизатор бачить безпосередньо підключені адреси, створює записи `INCOMPLETE` в NDP, піднімає запити `NS` на CPU і здатний переповнити апаратний Neighbor Cache, блокуючи легітимні сусідства. Налаштовуйте RFC 6164 `/127` + `ipv6 nd ra suppress all` на всіх P2P-лінках.',
          difficulty: 'Principal'
        },
        {
          q: 'Що миттєво ламається, якщо два комутатори розподілу HSRP/VRRP у `Vlan120` пропишуть на власних інтерфейсах однаковий `ipv6 address fe80::1 link-local`?',
          a: 'Кожен інтерфейс IPv6 при старті виконує Duplicate Address Detection (DAD) і для Link-Local, і для Global адрес. Якщо обидва комутатори мають фізичну `fe80::1`, другий комутатор фіксує конфлікт (`DUP`), повністю вимикає IPv6 на `Vlan120` і руйнує OSPFv3/EIGRPv6/FHRP! Призначайте унікальні фізичні link-local (`fe80::2` і `fe80::3`), залишаючи `fe80::1` суто для віртуального VIP FHRP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування SLAAC + RDNSS + `/127` P2P та перевірка стану DAD/NDP',
        objectives: [
          'Розгорнути P2P-адресацію RFC 6164 `/127` із придушенням RA та клієнтські SVI з `A=1, O=1` + `RDNSS`.',
          'Перевірити стан DAD, підписку Solicited-Node Multicast і таблицю NDP.'
        ],
        steps: [
          'Увімкніть `ipv6 unicast-routing` і налаштуйте `Ten1/0/1` як `2001:db8:100:1::0/127` з `ipv6 nd ra suppress all`.',
          'Налаштуйте `Vlan120` із `fe80::10:120:0:2`, `2001:db8:100:120::2/64`, `ipv6 nd other-config-flag` і `ipv6 nd ra dns server`.',
          'Перегляньте `show ipv6 interface Vlan120` і `show ipv6 neighbors`, перевіривши прапори, групу `FF02::1:FF...` та відсутність `DUP`.'
        ]
      }
    },
    {
      title: 'Korporacyjne adresowanie IPv6 (ULA vs GUA), routing Link-Local, NDP/DAD/SLAAC, flagi `M/O/A` i Stateful DHCPv6',
      designBrief:
        'Projektuj odporne podsieci Dual-Stack IPv6 — dobierając GUA vs ULA (pułapki `RFC 6724`), łącza P2P RFC 6164 `/127`, deterministyczne bramy Link-Local oraz spójność flag RA `M/O/A` na Androidzie/Windows/macOS.',
      overview:
        'Wdrażanie IPv6 z nawykami z IPv4 prowadzi do zepsutego przełączania Dual-Stack, odcięcia urządzeń Android na Wi-Fi i uzależnienia routingu od prefiksów operatora. Architekci projektują IPv6 w trzech warstwach: Global Unicast Addresses (`GUA`, `/48` na lokalizację dzielone na `/64` per VLAN — NIGDY `/65–/126` w sieciach SLAAC, natomiast RFC 6164 `/127` na łączach P2P), Unique Local Addresses (`ULA fc00::/7` z krytycznym ryzykiem pierwszeństwa RFC 6724 względem IPv4) oraz niezmienne Link-Local (`fe80::/10`) dla sąsiedztw IGP/FHRP. W VLAN-ach klienckich precyzyjna kontrola flag `M`, `O`, `A` w Router Advertisement (`RA`) i `RDNSS` (`RFC 8106`) zapobiega cichym awariom w heterogenicznych systemach końcowych.',
      keyConcepts: [
        {
          term: 'GUA (`2000::/3`) vs ULA (`fd00::/8`) i pułapka pierwszeństwa RFC 6724',
          detail:
            'Zawsze przydzielaj `/64` w VLAN-ach wielodostępnych hostów (wymagane dla SLAAC, EUI-64 i skalowania Catalyst FHS) oraz rezerwuj spójny blok `/48` na kampus (`256` x `/56` lub `65,536` x `/64`). Uważaj na ULA (`fd00::/8` RFC 4193): **RFC 6724 przedkłada IPv4 (`::ffff:0:0/96`) PONAD ULA (`fc00::/7`)** w domyślnej tablicy polityki — więc hosty Dual-Stack z ULA po cichu wracają do IPv4 dla usług wewnętrznych bez stosowania GUA/PI!'
        },
        {
          term: 'Łącza punkt-punkt RFC 6164 `/127` i ochrona przed wyczerpaniem tablicy NDP',
          detail:
            'Przydzielenie `/64` na łącze P2P między dwoma routerami wystawia `2^64` nieprzydzielonych adresów sąsiadów; skan portów takiego `/64` wyzwala lawinę zapytań `NS` na CPU i wyczerpuje Neighbor Cache. **RFC 6164** nakazuje maskę `/127` (lub `/126`) na łączach P2P routerów (wraz z `ipv6 nd ra suppress all`), eliminując ryzyko wyczerpania cache i konflikty anycast.'
        },
        {
          term: 'Deterministyczne Next-Hop i bramy FHRP oparte o Link-Local (`fe80::`)',
          detail:
            'Odwrotnie niż w IPv4, routery IPv6 ZAWSZE nawiązują przyległości (`OSPFv3`, `EIGRPv6`, `RIPng`) i ogłaszają bramy domyślne w komunikatach RA przy użyciu adresów Link-Local (`fe80::1`, `fe80::2` ręcznie przypisanych per urządzenie). Ponieważ `fe80::` ma zasięg pojedynczego łącza, zmiana globalnego prefiksu GUA `/64` nie zrywa sąsiedztw IGP ani wpisów NDP bramy.'
        },
        {
          term: 'Mechanika NDP (`RS/RA/NS/NA`) oraz Duplicate Address Detection (`DAD`)',
          detail:
            'NDP zastępuje ARP i ICMP Router Discovery przez komunikaty ICMPv6 Type `133 (RS)`, `134 (RA)`, `135 (NS)` i `136 (NA)` wraz z Solicited-Node Multicast (`ff02::1:ffxx:xxxx` bez rozgłaszania L2!). Przed aktywacją dowolnego adresu IPv6 (`Tentative`) host wysyła `NS` z `::` na własny adres Solicited-Node Multicast (`DAD`). Odpowiedź `NA` oznacza adres jako `DUPLICATE` i blokuje interfejs.'
        },
        {
          term: 'Flagi RA `M/O/A`, `RDNSS` (`RFC 8106`) oraz rzeczywistość DHCPv6 na Androidzie',
          detail:
            'Hosty NIGDY nie uczą się bramy domyślnej z DHCPv6 — MUSZĄ otrzymać ICMPv6 Router Advertisement (`RA`). W RA: `A=1` (`autoconfig`) włącza adresację SLAAC; `O=1` (`other-config-flag`) kieruje po DNS/domenę do Stateless DHCPv6; `M=1` (`managed-config-flag`) nakazuje Stateful DHCPv6. Co kluczowe, **Android celowo ignoruje Stateful DHCPv6 (`M=1, A=0`)** — dlatego korporacyjne Wi-Fi musi włączać SLAAC (`A=1`) + `RDNSS` (`ipv6 nd ra dns server`), opcjonalnie łącząc je z `O=1`/`M=1`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: włącz globalnie `ipv6 unicast-routing` w IOS-XE (wymagane zanim routery zaczną rozsyłać RA lub przekazywać pakiety IPv6!), przygotuj plan IPAM `/48` na lokalizację (`RFC 6177`) i skonfiguruj deterministyczne `ipv6 address fe80::... link-local` na wszystkich interfejsach SVI/uplinkach.',
        'Ograniczenia platformy: Catalyst 9200/9300/9500 wykorzystują szablony `sdm prefer` rezerwujące TCAM pod IPv6 FIB/ACL (współczesne domyślne szablony na 9300/9500 obsługują Dual-Stack natywnie). Pamiętaj, że każdy prefiks/reguła IPv6 zużywa `2x` wpisów TCAM względem 32-bitowego IPv4 na starszych blokach UADP.',
        'Ostrzeżenie o ryzyku operacyjnym: wyłączenie flagi `A` (`no-autoconfig`) przy `M=1` w VLAN-ach korporacyjnych lub gościnnych Wi-Fi odcina 100% smartfonów Android od IPv6! Z drugiej strony wyłączenie `ipv6 nd ra suppress` lub zostawienie `/64` na łączach WAN P2P naraża CPU routerów na ataki DoS przez skanowanie NDP.',
        'Deterministyczny rollback: zapisz przed zmianami `show ipv6 interface` i `show ipv6 neighbors`. Usuwaj błędne flagi RA lub przekierowania DHCPv6 przez `no ipv6 nd managed-config-flag` / `no ipv6 nd prefix ... no-autoconfig` — pamiętaj, że hosty zachowują adresy SLAAC do wygaśnięcia czasów `Preferred/Valid`, chyba że RA jawnie je unieważni czasem `0 0`.'
      ],
      cliTitles: [
        'Korporacyjny Dual-Stack SVI (SLAAC + RDNSS + Stateless DHCPv6) oraz `/127` P2P',
        'Weryfikacja flag interfejsu IPv6, tablicy NDP i przynależności Solicited-Node'
      ],
      expected:
        'Simulated evidence: `show ipv6 interface Vlan120` potwierdza włączony `ipv6 unicast-routing` z deterministycznym `FE80::10:120:0:2`, aktywnym `ND DAD`, dołączeniem do `FF02::1:FF00:2` oraz flagami `Hosts use stateless autoconfig` + `Hosts use DHCP to obtain other configuration` (`A=1, O=1, M=0`) z RDNSS.',
      comparisonTable: {
        title: 'Porównanie mechanizmów adresowania i onboardingu IPv6',
        headers: ['Mechanizm / flaga', 'Flagi RA (`A/M/O`)', 'Źródło bramy domyślnej', 'Zgodność korporacyjna i zastrzeżenia'],
        rows: [
          ['Czysty SLAAC + RDNSS (RFC 8106)', '`A=1, M=0, O=0`', 'ICMPv6 RA (`fe80::...`)', 'Uniwersalny (Windows, macOS, Linux, iOS, Android); privacy IP'],
          ['SLAAC + Stateless DHCPv6', '`A=1, M=0, O=1`', 'ICMPv6 RA (`fe80::...`)', 'Zalecany standard kampusowy (+ RDNSS dla Androida)'],
          ['Wyłącznie Stateful DHCPv6', '`A=0, M=1, O=1`', 'ICMPv6 RA (`fe80::...`) — NIE DHCPv6!', 'Tylko VLAN-y serwerowe; **Android całkowicie ignoruje DHCPv6**'],
          ['ULA (`fd00::/8`) Dual-Stack', 'Prywatne wewnętrzne IPv6', 'ICMPv6 RA (`fe80::...`)', 'RFC 6724 preferuje IPv4 ponad ULA bez zmian polityki hostów!'],
          ['Łącze P2P RFC 6164 `/127`', 'Nd. (`ra suppress all`)', 'IGP / statyczny Link-Local', 'Obowiązkowe na łączach P2P routerów przeciw NDP DoS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Laptopy Windows otrzymują poprawny adres `/128` IPv6 z Infoblox/ISC DHCPv6 w `Vlan200`, lecz `ping6` do serwerów kończy się błędem `No route to destination`',
          causes: [
            'DHCPv6 NIE dostarcza opcji bramy domyślnej (`Router Option`)! Ktoś uruchomił `ipv6 nd ra suppress all` na `Vlan200`, sądząc błędnie, że DHCPv6 w pełni zastępuje Router Advertisement.',
            'Lub nie włączono globalnie `ipv6 unicast-routing`, więc router w ogóle nie wysyła RA (`ff02::1`).'
          ],
          resolution: [
            'Sprawdź `show ipv6 interface Vlan200` (nie może zawierać `ND router advertisements are suppressed`).',
            'Włącz `ipv6 unicast-routing` globalnie i usuń `ipv6 nd ra suppress all` na klienckich/serwerowych SVI (dla trybu stateful-only użyj `no-autoconfig` na prefiksie przy włączonym RA!).'
          ]
        },
        {
          symptom:
            'Interfejs SVI wyświetla `[TEN]` lub `[DUP]` (`Duplicate`) przy adresie IPv6 w `show ipv6 interface`, blokując cały ruch IPv6 po wdrożeniu',
          causes: [
            'Mechanizm DAD (`Duplicate Address Detection`) odebrał Neighbor Advertisement (`NA`) od innego urządzenia używającego tego samego Link-Local (`fe80::1`) lub Global IP — często wskutek pętli L2 albo ręcznego wpisania identycznego `fe80::1` na dwóch routerach w jednym VLAN-ie!'
          ],
          resolution: [
            'Sprawdź `show ipv6 interface <if>` oraz `show logging | include DAD|DUP`, aby namierzyć kolidujący MAC.',
            'Ustaw każdemu routerowi unikalny fizyczny Link-Local (`fe80::10:120:0:2` vs `:3`, rezerwując `fe80::1` wyłącznie dla VIP-ów HSRP/VRRP) i usuń ewentualną pętlę L2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przydzielenie ULA (`fd00::/8`) korporacyjnym stacjom Dual-Stack skutkuje tym, że 99% połączeń wewnętrznych po cichu wraca na IPv4?',
          a: 'Domyślna tabela wyboru adresów RFC 6724 przypisuje globalnemu IPv6 GUA pierwszeństwo `40`, adresom IPv4 (`::ffff:0:0/96`) pierwszeństwo `35`, a przestrzeni ULA (`fc00::/7`) zaledwie **`3`**! Gdy host rozwiązuje wewnętrzną nazwę zwracającą rekordy `A` i `fd00::` `AAAA`, Happy Eyeballs / `getaddrinfo()` deterministycznie wybiera IPv4 ponad ULA, chyba że rozprowadzisz własne tabele polityki na wszystkie systemy operacyjne.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci sieciowi NIGDY nie powinni ustawiać `ipv6 nd ra suppress all` w serwerowym VLAN-ie korzystającym ze Stateful DHCPv6 (`M=1, A=0`)?',
          a: 'DHCPv6 nie posiada żadnego pola do ogłoszenia bramy domyślnej ani długości prefiksu podsieci! Nawet przy czystym Stateful DHCPv6 (`M=1, A=0`) punkty końcowe polegają w 100% na okresowych komunikatach ICMPv6 Router Advertisement (`RA`), aby poznać swoją bramę (`fe80::...`) i reguły on-link. Wyciszenie RA zostawia hosty z adresem `/128` z DHCPv6 bez trasy domyślnej — zamiast tego zachowaj RA z `no-autoconfig` (`A=0`) i `managed-config-flag` (`M=1`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka podatność bezpieczeństwa powstaje po użyciu podsieci `/64` na łączach punkt-punkt między routerami zamiast RFC 6164 `/127` oraz jak zabezpieczyć taki interfejs?',
          a: 'Podsieć `/64` zawiera `18 trylionów` (`2^64`) ważnych adresów docelowych on-link. Gdy zewnętrzny skaner zacznie odpytywać losowe adresy w tym `/64`, router widzi adresy bezpośrednio podpięte, tworzy wpisy `INCOMPLETE` w tablicy NDP, wysyła zapytania `NS` przez CPU i może przepełnić sprzętowy Neighbor Cache — odcinając prawidłowe sesje. Wdróż RFC 6164 `/127` + `ipv6 nd ra suppress all` na wszystkich łączach P2P.',
          difficulty: 'Principal'
        },
        {
          q: 'Co psuje się natychmiast, gdy dwa przełączniki dystrybucyjne HSRP/VRRP w `Vlan120` mają wpisane na sztywno identyczne `ipv6 address fe80::1 link-local` na swoich interfejsach?',
          a: 'Każdy interfejs IPv6 uruchamia przy starcie Duplicate Address Detection (DAD) zarówno dla adresów Link-Local, jak i Global. Gdy oba przełączniki współdzielą fizyczny adres `fe80::1`, drugi wykrywa kolizję (`DUP`), wyłącza całkowicie IPv6 na `Vlan120` i zrywa OSPFv3/EIGRPv6/FHRP! Przypisz unikalne fizyczne link-local (`fe80::2` i `fe80::3`), rezerwując `fe80::1` wyłącznie dla wirtualnego VIP FHRP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja SLAAC + RDNSS + `/127` P2P oraz weryfikacja DAD i NDP',
        objectives: [
          'Wdrożyć adresację P2P RFC 6164 `/127` z wyciszeniem RA oraz klienckie SVI z `A=1, O=1` + `RDNSS`.',
          'Zweryfikować stan DAD, grupy Solicited-Node Multicast i tablicę sąsiadów NDP.'
        ],
        steps: [
          'Włącz `ipv6 unicast-routing` i skonfiguruj `Ten1/0/1` jako `2001:db8:100:1::0/127` z `ipv6 nd ra suppress all`.',
          'Skonfiguruj `Vlan120` z `fe80::10:120:0:2`, `2001:db8:100:120::2/64`, `ipv6 nd other-config-flag` i `ipv6 nd ra dns server`.',
          'Sprawdź `show ipv6 interface Vlan120` i `show ipv6 neighbors`, weryfikując flagi, grupy `FF02::1:FF...` i brak `DUP`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 11. rt-ipv6-bgp-ospfv3-eigrpv6
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ipv6-bgp-ospfv3-eigrpv6',
    {
      title: 'Маршрутизація Dual-Stack кампусу через MP-BGP IPv6 Unicast, OSPFv3 та іменований режим EIGRPv6',
      designBrief:
        'Розгортайте чисту маршрутизацію Dual-Stack IPv4+IPv6 на IOS-XE — ізолюючи адресні сімейства MP-BGP (`no bgp default ipv4-unicast`), налаштовуючи OSPFv3 RFC 5340/5838 з Link-Local next-hop і автентифікацією AT/IPsec та EIGRPv6 Named Mode.',
      overview:
        'Побудова Dual-Stack у корпоративній мережі вимагає знання тонких відмінностей площини керування між IPv4 та IPv6. В MP-BGP IOS-XE автоматично активує `ipv4 unicast` для кожного сусіда, якщо не задати `no bgp default ipv4-unicast` — що засмічує чисті IPv6-сесії або призводить до помилок рекурсивного next-hop. На рівні IGP протокол OSPFv3 (`RFC 5340` / `RFC 5838`) відокремлює топологічні LSA (`Type 1/2`) від префіксів (`Type 8 Link` + `Type 9 Intra-Area-Prefix`) і замінює MD5 на IPsec або Authentication Trailer, тоді як EIGRPv6 Named Mode обʼєднує IPv4 й IPv6 під єдиним ієрархічним `router eigrp <NAME>` із 64-бітною Wide Metrics.',
      keyConcepts: [
        {
          term: 'MP-BGP `no bgp default ipv4-unicast` та роздільні транспортні сесії',
          detail:
            'Завжди прописуйте `no bgp default ipv4-unicast` у `router bgp <ASN>`, щоб IPv6-сусід (`neighbor 2001:db8::2 remote-as ...`) НЕ намагався автоматично узгодити `IPv4 Unicast` AF! Найкраща практика — тримати **окремі** BGP-сесії IPv4 поверх IPv4-сусідів та IPv6 поверх IPv6-сусідів (`address-family ipv6` -> `neighbor ... activate`), забезпечуючи чисте визначення `NEXT_HOP`, ізоляцію відмов і роздільні фільтри `prefix-list` / `route-map` на кожен AF.'
        },
        {
          term: 'Еволюція LSA OSPFv3 (`Type 8` і `Type 9`) та обовʼязковий 32-бітний Router-ID',
          detail:
            'На відміну від OSPFv2, OSPFv3 (`RFC 5340`) працює поверх Link-Local (`fe80::`) пакетів (`FF02::5` / `FF02::6`) і прибирає IP-префікси з Router/Network LSA (`Type 1/2`), виносячи їх у **Type 8 Link LSA** (link-local + інтерфейсні префікси) та **Type 9 Intra-Area-Prefix LSA** — завдяки чому поява нового `/64` запускає лише частковий перерахунок `PRC` замість повного SPF! Проте OSPFv3 ВСЕ ОДНО вимагає 32-бітний `router-id` (`x.x.x.x`), без якого процес на чистому IPv6-роутері не стартує.'
        },
        {
          term: 'Мультисімейний OSPFv3 (`RFC 5838`) і Authentication Trailer (`RFC 7166`)',
          detail:
            'IOS-XE підтримує класичний `ipv6 router ospf <pid>` (лише IPv6) та уніфікований `router ospfv3 <pid>` (`RFC 5838`), що несе і `address-family ipv4 unicast`, і `address-family ipv6 unicast` (вимагаючи наявність `fe80::` навіть для IPv4 AF!). Оскільки OSPFv3 видалив поля відкритої/MD5-автентифікації із заголовка, сусідів захищають через `ospfv3 authentication key-chain` (RFC 7166 Authentication Trailer) або IPsec AH/ESP.'
        },
        {
          term: 'Ієрархія EIGRPv6 Named Mode та Wide Metrics',
          detail:
            'Класичний `ipv6 router eigrp <ASN>` не мав сучасного HMAC-SHA-256 і широких метрик. **EIGRPv6 Named Mode** (`router eigrp CORP_NET` -> `address-family ipv6 unicast autonomous-system 100`) обʼєднує `af-interface default` (`passive-interface`, `authentication mode hmac-sha-256`), `topology base` і 64-бітні Wide Metrics (розрізнення `10G/25G/100G`) в єдиній структурі.'
        },
        {
          term: 'Пастки `route-map` Dual-Stack і BGP `NEXT_HOP`',
          detail:
            'Якщо адміністратор анонсує IPv6-префікси поверх IPv4-пірингу iBGP/eBGP (антипатерн поза 6PE), BGP кодує next-hop як `::ffff:<IPv4>` — вимагаючи явного `route-map` (`set ipv6 next-hop <IPv6>`), інакше пересилання повністю зламається! Памʼятайте також, що `maximum-prefix` і Route-Refresh задаються окремо всередині `address-family ipv6`.'
        }
      ],
      architectureDetails: [
        'Передумови: увімкніть `ipv6 unicast-routing` глобально, задайте явні 32-бітні `router-id` для OSPFv3, EIGRPv6 і BGP, перевірте наявність Link-Local (`fe80::`) на кожному транзитному лінку і додайте `no bgp default ipv4-unicast` перед конфігуруванням IPv6-сусідів BGP.',
        'Обмеження платформи: Catalyst 9200 (`UADP 2.0 Mini`) має меншу ємність IPv6 FIB (`~8K–16K` маршрутів залежно від шаблону SDM проти `32K+` IPv4), тоді як Catalyst 9500 (`UADP 3.0`) / `C9500X` (`Q200`) / Catalyst 8300 масштабуються на сотні тисяч IPv6-префіксів. Один IPv6-маршрут займає `2x` місця у FIB порівняно з IPv4 на UADP (`128-bit` проти `32-bit`).',
        'Попередження про операційний ризик: активація IPv6-сусіда BGP без явних вхідних/вихідних `ipv6 prefix-list` — особливо коли забуто `no bgp default ipv4-unicast` — може залити кампусні комутатори повною глобальною таблицею або зачепити сусідні IPv4-сесії при скиданні. Пропуск `passive-interface default` в OSPFv3/EIGRPv6 дозволяє підключатися небажаним вузлам через link-local multicast.',
        'Детермінований відкат: збережіть `show bgp ipv6 unicast summary`, `show ospfv3 neighbor` і `show eigrp address-family ipv6 neighbors`. Відкотіть помилкові піри чи сімейства через `no neighbor <ipv6>` всередині `address-family ipv6` або `shutdown` на процесі OSPFv3/EIGRPv6.'
      ],
      cliTitles: [
        'Dual-Stack MP-BGP (`no bgp default ipv4-unicast`), OSPFv3 Auth-Trailer та EIGRPv6 Named Mode',
        'Команди перевірки Dual-Stack MP-BGP, OSPFv3 і EIGRPv6'
      ],
      expected:
        'Simulated evidence: `show bgp ipv6 unicast summary` підтверджує встановлену сесію з `2001:DB8:1::1` і `24` прийняті IPv6-префікси (`no bgp default ipv4-unicast` виключив змішування AF), а `show ospfv3 neighbor` показує стан `FULL/ -` на Link-Local `TenGigabitEthernet1/0/1` з активними Auth-Trailer і BFD.',
      comparisonTable: {
        title: 'Порівняння протоколів маршрутизації IPv6 на платформі IOS-XE',
        headers: ['Параметр', 'MP-BGP IPv6 Unicast', 'OSPFv3 (`RFC 5340/5838`)', 'EIGRPv6 Named Mode'],
        rows: [
          ['Транспорт / мультикаст', 'TCP/179 поверх IPv6-адреси піра', 'Link-Local (`FF02::5` / `FF02::6`)', 'Link-Local (`FF02::A`)'],
          ['Вимога Router-ID', '32-бітний IPv4-формат обовʼязковий', '32-бітний IPv4-формат обовʼязковий', '32-бітний IPv4-формат обовʼязковий'],
          ['Автентифікація', 'TCP MD5 (`password`) / AO', 'RFC 7166 Auth Trailer / IPsec', 'HMAC-SHA-256 (`af-interface`)'],
          ['Розділення топології й префіксів', 'NLRI + атрибут `MP_REACH_NLRI`', 'Type 1/2 (топо) vs Type 8/9 (префікси)', 'Топологія DUAL + Wide Metrics'],
          ['Типова помилка впровадження', 'Забутий `no bgp default ipv4-unicast`', 'Брак `fe80::` або `passive-interface`', 'Змішування Classic і Named синтаксису']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'BGP-сусід `2001:db8:1::1` у стані `Established` в `show bgp ipv6 unicast summary` і приймає префікси, але нуль IPv6-маршрутів потрапляє до `show ipv6 route` (недоступний next-hop)',
          causes: [
            'Інженер підняв IPv6 Unicast AF поверх **IPv4**-піра BGP без підміни `ipv6 next-hop`, через що маршрути отримали немаршрутизовані IPv4-відображені next-hop `::FFFF:198.51.100.1`.',
            'Або iBGP отримав зовнішній префікс eBGP, чий зовнішній лінк відсутній в OSPFv3 (забутий `next-hop-self` саме в `address-family ipv6`).'
          ],
          resolution: [
            'Перегляньте `show bgp ipv6 unicast <prefix>`, перевіривши поле `Next Hop`.',
            'Використовуйте нативний IPv6-піринг (`2001:db8:1::1`) для IPv6 AF і додавайте `neighbor <ibgp-peer> next-hop-self` строго всередині `address-family ipv6`.'
          ]
        },
        {
          symptom:
            'OSPFv3 не піднімає сусідство на новому IPv6-only маршрутизаторі з повідомленням `%OSPFv3-4-NORTRID: Could not pick a router-id`',
          causes: [
            'Оскільки пристрій не має жодного активного IPv4-інтерфейсу чи loopback (`no ip address`), IOS-XE не може автоматично обрати 32-бітний Router-ID для OSPFv3 чи EIGRPv6.'
          ],
          resolution: [
            'Явно пропишіть `router-id 10.255.0.1` у `router ospfv3 10` (та `eigrp router-id 10.255.0.1` в EIGRPv6 Named Mode).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому команда `no bgp default ipv4-unicast` обовʼязкова в кожній Dual-Stack конфігурації `router bgp` в IOS-XE до додавання IPv6-сусідів?',
          a: 'Без `no bgp default ipv4-unicast` IOS-XE автоматично активує `address-family ipv4 unicast` для кожного рядка `neighbor` — навіть для IPv6-сусіда на кшталт `2001:db8:1::1`! Це змушує BGP узгоджувати IPv4 Unicast поверх IPv6 TCP-сесії, обмінюючись некоректними `0.0.0.0` або непридатними IPv4 next-hop, якщо не прибирати привʼязку вручну в `address-family ipv4`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як розділення OSPFv3 на Type 8 (Link LSA) і Type 9 (Intra-Area-Prefix LSA) підвищує стабільність CPU у великому Dual-Stack кампусі порівняно з OSPFv2?',
          a: 'В OSPFv2 кожна підмережа інтерфейсу міститься прямо всередині Type 1 Router LSA, тому додавання чи падіння одного периферійного `/24` змушує кожен маршрутизатор зони заново рахувати повний Dijkstra SPF. OSPFv3 виносить IPv6-префікси з топологічних Type 1/2 LSA в Type 8 (у межах лінку) та Type 9 (у межах зони) — тому зміна клієнтських `/64` викликає лише дешевий Partial Route Calculation (`PRC`) без перерахунку дерева SPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому архітектор повинен налаштовувати окремі BGP-сесії для IPv4 та IPv6 замість передавання IPv6 NLRI усередині IPv4 MP-BGP-сесії (чи навпаки)?',
          a: 'Роздільні сесії забезпечують чисту ізоляцію відмов і нативне визначення `NEXT_HOP`: кожен протокол іде власним транспортом (`IPv4` для `IPv4`, `IPv6` для `IPv6`), виключає поломки `::FFFF:<ipv4>`, ізолює помилки політик у межах одного сімейства AF і гарантує, що суто IPv6-аварія лінку обірве виключно IPv6 BGP-сесію.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається із сусідствами OSPFv3 під час міграції автентифікації зі старого IPsec (`ipv6 ospf authentication ipsec`) на RFC 7166 Authentication Trailer (`ospfv3 authentication key-chain`) між двома маршрутизаторами ядра?',
          a: 'Зміна методу автентифікації **не є безшовною (not hitless)**: IOS-XE відкидає вхідні Hello OSPFv3, чий формат автентифікації не збігається (`IPsec ESP/AH` проти криптографічного дайджесту `AT` у кінцівці пакета OSPFv3). Для мінімізації простою виконуйте міграцію по черзі на резервованих рівновагових лінках ядра у вікні обслуговування.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування Dual-Stack MP-BGP, OSPFv3 RFC 5838 та EIGRPv6 Named Mode',
        objectives: [
          'Перевірити ізольовані IPv4/IPv6 сесії MP-BGP із `no bgp default ipv4-unicast`.',
          'Підтвердити роботу OSPFv3 Type 8/9 LSA і `PRC`, а також підняття сусідів EIGRPv6 із HMAC-SHA-256.'
        ],
        steps: [
          'Налаштуйте `router bgp 65100` із `no bgp default ipv4-unicast` та окремими пірами IPv4 (`198.51.100.1`) і IPv6 (`2001:db8:1::1`).',
          'Підніміть `router ospfv3 10` із `router-id`, `passive-interface default` та `ospfv3 authentication key-chain`.',
          'Додайте новий IPv6 `/64` loopback і переконайтеся через `show ospfv3 database intra-prefix`, що префікс оновився без зростання лічильника повного SPF.'
        ]
      }
    },
    {
      title: 'Routing Dual-Stack w kampusie z MP-BGP IPv6 Unicast, OSPFv3 oraz EIGRPv6 Named Mode',
      designBrief:
        'Wdróż czysty routing Dual-Stack IPv4+IPv6 w IOS-XE — izolując rodziny adresowe MP-BGP (`no bgp default ipv4-unicast`), uruchamiając OSPFv3 RFC 5340/5838 z next-hopami Link-Local i uwierzytelnianiem AT/IPsec oraz EIGRPv6 Named Mode.',
      overview:
        'Wdrożenie Dual-Stack w sieci korporacyjnej wymaga znajomości subtelnych różnic płaszczyzny sterowania między IPv4 a IPv6. W MP-BGP IOS-XE automatycznie aktywuje `ipv4 unicast` dla każdego zdefiniowanego sąsiada bez dyrektywy `no bgp default ipv4-unicast` — zaśmiecając sesje IPv6 lub psując rekurencyjne rozwiązywanie next-hop. W warstwie IGP protokół OSPFv3 (`RFC 5340` / `RFC 5838`) oddziela LSA topologii (`Type 1/2`) od informacji o prefiksach (`Type 8 Link` + `Type 9 Intra-Area-Prefix`) i zastępuje MD5 przez IPsec/Authentication Trailer, natomiast EIGRPv6 Named Mode konsoliduje IPv4 i IPv6 pod wspólnym hierarchicznym `router eigrp <NAME>` z 64-bitowymi metrykami Wide Metrics.',
      keyConcepts: [
        {
          term: 'MP-BGP `no bgp default ipv4-unicast` oraz osobne sesje transportowe',
          detail:
            'Zawsze wpisuj `no bgp default ipv4-unicast` wewnątrz `router bgp <ASN>`, aby sąsiad IPv6 (`neighbor 2001:db8::2 remote-as ...`) NIE negocjował automatycznie `IPv4 Unicast` AF! Dobrą praktyką są **oddzielne** sesje BGP IPv4 po sąsiadach IPv4 oraz IPv6 po sąsiadach IPv6 (`address-family ipv6` -> `neighbor ... activate`), co gwarantuje czyste `NEXT_HOP`, izolację awarii i osobne listy `prefix-list`/`route-map` per AF.'
        },
        {
          term: 'Ewolucja LSA w OSPFv3 (`Type 8` i `Type 9`) oraz obowiązkowy 32-bitowy Router-ID',
          detail:
            'W odróżnieniu od OSPFv2, OSPFv3 (`RFC 5340`) działa po adresach Link-Local (`fe80::`, `FF02::5`/`FF02::6`) i wyprowadza prefiksy IP z Router/Network LSA (`Type 1/2`) do **Type 8 Link LSA** oraz **Type 9 Intra-Area-Prefix LSA** — więc dodanie nowego `/64` wyzwala tylko tanie Partial Route Calculation (`PRC`) zamiast pełnego SPF! Mimo to OSPFv3 NADAL wymaga 32-bitowego `router-id` (`x.x.x.x`) na routerach IPv6-only.'
        },
        {
          term: 'Wielorodzinny OSPFv3 (`RFC 5838`) i Authentication Trailer (`RFC 7166`)',
          detail:
            'IOS-XE obsługuje klasyczny `ipv6 router ospf <pid>` (tylko IPv6) oraz zunifikowany `router ospfv3 <pid>` (`RFC 5838`) wspierający zarówno `address-family ipv4 unicast`, jak i `address-family ipv6 unicast` (wymagający `fe80::` nawet dla IPv4 AF!). Ponieważ OSPFv3 usunął uwierzytelnianie z nagłówka, sąsiedztwa zabezpiecza `ospfv3 authentication key-chain` (RFC 7166 Authentication Trailer) lub IPsec AH/ESP.'
        },
        {
          term: 'Hierarchia EIGRPv6 Named Mode i Wide Metrics',
          detail:
            'Klasyczny `ipv6 router eigrp <ASN>` nie obsługiwał HMAC-SHA-256 ani szerokich metryk. **EIGRPv6 Named Mode** (`router eigrp CORP_NET` -> `address-family ipv6 unicast autonomous-system 100`) scala `af-interface default` (`passive-interface`, `authentication mode hmac-sha-256`), `topology base` oraz 64-bitowe Wide Metrics (rozróżniające `10G/25G/100G`) w jednym przejrzystym bloku.'
        },
        {
          term: 'Pułapki `route-map` Dual-Stack i BGP `NEXT_HOP`',
          detail:
            'Jeśli inżynier rozgłasza prefiksy IPv6 wewnątrz sesji IPv4 iBGP/eBGP (antywzorzec poza 6PE), BGP zapisuje next-hop jako `::ffff:<IPv4>` — wymuszając jawny `route-map` (`set ipv6 next-hop <IPv6>`), inaczej ruch staje w miejscu! Pamiętaj również, że `maximum-prefix` oraz Route-Refresh działają osobno wewnątrz `address-family ipv6`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: włącz globalnie `ipv6 unicast-routing`, przypisz jawne 32-bitowe `router-id` dla OSPFv3, EIGRPv6 i BGP, aktywuj Link-Local (`fe80::`) na każdym łączu tranzytowym oraz dodaj `no bgp default ipv4-unicast` przed dopisaniem sąsiadów BGP IPv6.',
        'Ograniczenia platformy: Catalyst 9200 (`UADP 2.0 Mini`) ma mniejszą skalę tablicy IPv6 FIB (`~8K–16K` tras zależnie od SDM vs `32K+` IPv4), podczas gdy Catalyst 9500 (`UADP 3.0`) / `C9500X` (`Q200`) / Catalyst 8300 mieszczą setki tysięcy prefiksów IPv6. Pojedyncza trasa IPv6 zajmuje `2x` wpisów FIB względem IPv4 w UADP (`128-bit` vs `32-bit`).',
        'Ostrzeżenie o ryzyku operacyjnym: aktywacja sąsiada BGP IPv6 bez jawnych filtrów `ipv6 prefix-list` na wejściu i wyjściu — zwłaszcza przy braku `no bgp default ipv4-unicast` — może wpuścić pełną tablicę Internetu na przełączniki kampusowe lub zrywać sąsiedztwa IPv4 przy flapach. Pominięcie `passive-interface default` w OSPFv3/EIGRPv6 wystawia IGP na wrogich sąsiadów link-local multicast.',
        'Deterministyczny rollback: zapisz `show bgp ipv6 unicast summary`, `show ospfv3 neighbor` i `show eigrp address-family ipv6 neighbors`. Cofaj wadliwych sąsiadów przez `no neighbor <ipv6>` wewnątrz `address-family ipv6` lub `shutdown` w instancji OSPFv3/EIGRPv6.'
      ],
      cliTitles: [
        'Dual-Stack MP-BGP (`no bgp default ipv4-unicast`), OSPFv3 Auth-Trailer oraz EIGRPv6 Named Mode',
        'Komendy weryfikacyjne Dual-Stack MP-BGP, OSPFv3 i EIGRPv6'
      ],
      expected:
        'Simulated evidence: `show bgp ipv6 unicast summary` potwierdza zestawioną sesję z `2001:DB8:1::1` i `24` przyjęte prefiksy IPv6 (`no bgp default ipv4-unicast` zapobiegło wyciekowi AF), a `show ospfv3 neighbor` weryfikuje `FULL/ -` na adresach Link-Local `TenGigabitEthernet1/0/1` z aktywnym Auth-Trailer i BFD.',
      comparisonTable: {
        title: 'Porównanie protokołów routingu IPv6 na IOS-XE',
        headers: ['Cecha', 'MP-BGP IPv6 Unicast', 'OSPFv3 (`RFC 5340/5838`)', 'EIGRPv6 Named Mode'],
        rows: [
          ['Transport / multicast', 'TCP/179 po adresie IPv6 sąsiada', 'Link-Local (`FF02::5` / `FF02::6`)', 'Link-Local (`FF02::A`)'],
          ['Wymóg Router-ID', '32-bitowy format IPv4 obowiązkowy', '32-bitowy format IPv4 obowiązkowy', '32-bitowy format IPv4 obowiązkowy'],
          ['Metoda uwierzytelniania', 'TCP MD5 (`password`) / AO', 'RFC 7166 Auth Trailer / IPsec', 'HMAC-SHA-256 (`af-interface`)'],
          ['Podział topologia vs prefiksy', 'NLRI + atrybut `MP_REACH_NLRI`', 'Type 1/2 (topo) vs Type 8/9 (prefiksy)', 'Topologia DUAL + Wide Metrics'],
          ['Najczęstszy błąd wdrożenia', 'Brak `no bgp default ipv4-unicast`', 'Brak `fe80::` lub `passive-interface`', 'Mieszanie składni Classic i Named']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Sąsiad BGP `2001:db8:1::1` ma stan `Established` w `show bgp ipv6 unicast summary` i odbiera prefiksy, ale zero tras IPv6 trafia do `show ipv6 route` (nieosiągalny next-hop)',
          causes: [
            'Inżynier uruchomił IPv6 Unicast AF nad sąsiadem **IPv4** BGP bez nadpisania `ipv6 next-hop`, przez co trasy niosą nieroutowalne mapowane next-hopy `::FFFF:198.51.100.1`.',
            'Lub iBGP odebrało zewnętrzny prefiks eBGP, którego łącze styku nie jest w OSPFv3 (brak `next-hop-self` wewnątrz `address-family ipv6`).'
          ],
          resolution: [
            'Sprawdź pole `Next Hop` w `show bgp ipv6 unicast <prefix>`.',
            'Stosuj natywny peering IPv6 (`2001:db8:1::1`) dla IPv6 AF oraz konfiguruj `neighbor <ibgp-peer> next-hop-self` jawnie w `address-family ipv6`.'
          ]
        },
        {
          symptom:
            'OSPFv3 nie nawiązuje sąsiedztwa na nowo wdrożonym routerze IPv6-only z błędem `%OSPFv3-4-NORTRID: Could not pick a router-id`',
          causes: [
            'Ponieważ router nie posiada żadnego aktywnego interfejsu ani loopbacka IPv4 (`no ip address`), IOS-XE nie może automatycznie wyznaczyć 32-bitowego Router-ID dla OSPFv3 lub EIGRPv6.'
          ],
          resolution: [
            'Skonfiguruj jawnie `router-id 10.255.0.1` w `router ospfv3 10` (oraz `eigrp router-id 10.255.0.1` w EIGRPv6 Named Mode).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dyrektywa `no bgp default ipv4-unicast` musi znaleźć się w każdej konfiguracji Dual-Stack `router bgp` na IOS-XE przed dodaniem sąsiadów IPv6?',
          a: 'Bez `no bgp default ipv4-unicast` IOS-XE automatycznie aktywuje `address-family ipv4 unicast` dla każdej instrukcji `neighbor` — nawet sąsiada IPv6 takiego jak `2001:db8:1::1`! Zmusza to BGP do negocjacji IPv4 Unicast po sesji TCP IPv6, wymieniając bezużyteczne `0.0.0.0` lub błędne next-hopy IPv4, dopóki nie wyłączysz tego ręcznie w `address-family ipv4`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób rozdzielenie LSA w OSPFv3 na Type 8 (Link LSA) i Type 9 (Intra-Area-Prefix LSA) poprawia stabilność CPU w dużym kampusie Dual-Stack względem OSPFv2?',
          a: 'W OSPFv2 każdy adres i podsieć interfejsu tkwi bezpośrednio w Type 1 Router LSA, więc dodanie lub flap jednego brzegowego `/24` zmusza każdy router w obszarze do pełnego przeliczenia Dijkstra SPF. OSPFv3 przenosi prefiksy IPv6 z topologicznych Type 1/2 LSA do Type 8 (zasięg łącza) i Type 9 (zasięg obszaru) — przez co zmiany liści `/64` uruchamiają jedynie lekkie Partial Route Calculation (`PRC`) bez ruszania drzewa SPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekt powinien budować oddzielne sesje BGP dla IPv4 i IPv6 zamiast przenoszenia IPv6 NLRI wewnątrz sesji IPv4 MP-BGP (lub odwrotnie)?',
          a: 'Oddzielne sesje gwarantują czystą separację awarii i natywne rozwiązywanie `NEXT_HOP`: każda rodzina idzie własnym transportem (`IPv4` dla `IPv4`, `IPv6` dla `IPv6`), unika pułapek `::FFFF:<ipv4>`, izoluje błędy polityk do jednej rodziny AF i zapewnia, że awaria samego transportu IPv6 rozłącza wyłącznie sesję BGP IPv6.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się z sąsiedztwami OSPFv3 podczas migracji uwierzytelniania ze starszego IPsec (`ipv6 ospf authentication ipsec`) na RFC 7166 Authentication Trailer (`ospfv3 authentication key-chain`) na parze routerów rdzeniowych?',
          a: 'Zmiana mechanizmu uwierzytelniania **nie jest bezprzerwowa (not hitless)**: IOS-XE odrzuca przychodzące pakiety Hello OSPFv3 o niezgodnym formacie uwierzytelniania (`IPsec ESP/AH` vs skrót kryptograficzny `AT` w stopce pakietu OSPFv3). Aby ograniczyć wpływ, przeprowadzaj migrację kolejno na zapasowych ścieżkach ECMP rdzenia w oknie serwisowym.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja Dual-Stack MP-BGP, OSPFv3 RFC 5838 oraz EIGRPv6 Named Mode',
        objectives: [
          'Zweryfikować odseparowane sesje IPv4/IPv6 MP-BGP z `no bgp default ipv4-unicast`.',
          'Potwierdzić działanie OSPFv3 Type 8/9 LSA i `PRC` oraz zestawienie sąsiadów EIGRPv6 z HMAC-SHA-256.'
        ],
        steps: [
          'Skonfiguruj `router bgp 65100` z `no bgp default ipv4-unicast` oraz osobnymi sąsiadami IPv4 (`198.51.100.1`) i IPv6 (`2001:db8:1::1`).',
          'Uruchom `router ospfv3 10` z `router-id`, `passive-interface default` i `ospfv3 authentication key-chain`.',
          'Dodaj nowy loopback IPv6 `/64` i potwierdź w `show ospfv3 database intra-prefix`, że prefiks zaktualizował się bez przyrostu pełnych obliczeń SPF.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 12. rt-ipv6-nat64-6pe-6vpe
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ipv6-nat64-6pe-6vpe',
    {
      title: 'Інженерія переходу на IPv6: Stateless/Stateful NAT64+DNS64, 6PE і 6VPE поверх IPv4 MPLS-магістралей',
      designBrief:
        'Зʼєднуйте IPv6-only сегменти зі спадковими IPv4-островами — впроваджуючи Stateful NAT64 (`64:ff9b::/96`) + DNS64 проти 464XLAT поряд із MPLS 6PE (`RFC 4798`) і 6VPE (`RFC 4659`) поверх недоторканих IPv4 MPLS P-ядер.',
      overview:
        'Підприємства рідко переводять усю глобальну мережу на чистий IPv6 за один вихідний день. На багаторічному етапі переходу домінують два архітектурні сценарії: доступ **IPv6-only клієнтів** до старих IPv4-only серверів через **NAT64 + DNS64** (`RFC 6146/6147`, підсилений `464XLAT` для жорстко вшитих IPv4-літералів), а також перенесення **глобального або VRF IPv6-трафіку** через наявну IPv4 MPLS-магістраль за допомогою **6PE** (`RFC 4798`) і **6VPE** (`RFC 4659`) без оновлення ядрових P-маршрутизаторів до IPv6. Знання точних стеків міток, поведінки `Explicit-Null (Label 2)` і збоїв NAT64/DNSSEC усуває критичні помилки міграції.',
      keyConcepts: [
        {
          term: 'Механіка Stateful NAT64 (`64:ff9b::/96`) + синтез DNS64',
          detail:
            'Коли IPv6-only хост запитує `legacy.corp.com` і не бачить запису `AAAA`, сервер **DNS64** отримує запис `A` (наприклад, `192.0.2.50`) і синтезує уявний `AAAA` із Well-Known Prefix `64:ff9b::/96` (`64:ff9b::c000:0232`). Пакети до `64:ff9b::/96` приходять на транслятор **Stateful NAT64** (Catalyst 8300/ASR1K), який перекладає молодші 32 біти у цільовий IPv4 `192.0.2.50` і транслює IPv6-відправника у пул IPv4 PAT.'
        },
        {
          term: 'Stateless NAT64 проти 464XLAT (`CLAT` + `PLAT`) для IPv4-літералів',
          detail:
            'Stateless NAT64 відображає адреси `1:1` алгоритмічно (без економії IPv4-адрес). Stateful NAT64 економить IPv4 через N:1 overload, але **ламає застосунки з IPv4-літералами** (`http://192.0.2.50` в обхід DNS64) та клієнтську валідацію DNSSEC! Додавання `464XLAT` (`CLAT` на клієнті локально перекладає `IPv4 -> IPv6 64:ff9b::`, а `PLAT` у мережі робить Stateful NAT64) відновлює роботу IPv4-літералів.'
        },
        {
          term: '6PE (`RFC 4798`): глобальний IPv6 поверх IPv4 MPLS-ядра',
          detail:
            '6PE дає змогу Dual-Stack маршрутизаторам PE обмінюватися глобальними IPv6-префіксами поверх недоторканого **IPv4-only MPLS P-ядра** (LDP/SR-MPLS). Граничні PE будують піринг `IPv4` MP-BGP для `address-family ipv6` із `neighbor <pe> send-label` (`AFI 2 / SAFI 4`), кодуючи BGP next-hop як IPv4-mapped IPv6 (`::ffff:10.255.0.2`). Пересилання накладає стек із 2 міток: зовнішню транспортну мітку LDP до `PE2` + внутрішню BGP IPv6-мітку (або `IPv6 Explicit-Null Label 2`).'
        },
        {
          term: '6VPE (`RFC 4659`): по-VRF IPv6 L3VPN поверх IPv4 MPLS',
          detail:
            '6VPE розширює мультитенантність MPLS L3VPN (`VRF`) на IPv6 без змін на P-маршрутизаторах ядра. PE обмінюються маршрутами через `address-family vpnv6` (`RD` + `RT`) у тій самій сітці IPv4 Route Reflector, що обслуговує `vpnv4`, накладаючи зовнішню транспортну мітку LDP і внутрішню мітку VPNv6 — транзитні P-вузли підміняють лише зовнішню IPv4-мітку й ніколи не читають внутрішній IPv6-заголовок!'
        },
        {
          term: 'Нюанси MPLS MTU для 6PE/6VPE та `Explicit-Null` (`Label 2`)',
          detail:
            'Оскільки 6PE/6VPE додає 2+ мітки MPLS (`8+` байтів) поверх уже більшого `40-байтового` заголовка IPv6 (разом `>= 1508–1524B`), інтерфейси P/PE ПОВИННІ тримати MPLS MTU `>= 1530` (краще `9000`), інакше PMTUD IPv6 упреться в чорну діру! До того ж PHP (`Penultimate Hop Popping`) на останньому P-маршрутизаторі не повинен знімати обидві мітки до голого IPv6 — мітка `send-label` або `Explicit-Null (Label 2)` зберігає обрамлення до вихідного PE.'
        }
      ],
      architectureDetails: [
        'Передумови: для NAT64 маршрутизуйте `64:ff9b::/96` (чи власний `/96` NSP) строго до транслятора NAT64 (`Cat8K/ASR1K` QFP; звірте підтримку платформи!) і виключіть його зі сторонніх витоків. Для 6PE/6VPE перевірте наскрізні IPv4 LDP LSP між `/32` Loopback-адресами PE (`show mpls forwarding-table`) і MPLS MTU `>= 1530` байтів у ядрі.',
        'Обмеження платформи: апаратний Stateful NAT64 в IOS-XE QFP (`Catalyst 8300 / ASR 1000`) обслуговує мільйони сесій у QFP, тоді як **комутатори Catalyst 9200/9300 не підтримують загальний Stateful NAT64**, а **Catalyst 9500 MPLS 6PE/6VPE** потребує ліцензії Network Advantage і відповідного профілю SDM/MPLS (`show mpls label range`). Ніколи не розраховуйте на NAT64 або 6VPE на комутаторах доступу Catalyst 9300!',
        'Попередження про операційний ризик: глобальне ввімкнення DNS64 без `RFC 8781 (PREF64)` ламає клієнтів із локальною валідацією DNSSEC (бо DNS64 підмінює непідписаний запис `AAAA`!). А запуск 6PE крізь ядро MPLS, де хоча б один P-маршрутизатор має типовий `mpls mtu 1500`, мовчки знищує 1500-байтові IPv6-пакети через перевищення MTU мітками.',
        'Детермінований відкат: тримайте знімки `show nat64 translations` / `show bgp vpnv6 unicast all summary`. Приберіть `64:ff9b::/96` із DNS64/маршрутизації для миттєвого повернення Dual-Stack клієнтів на IPv4 або деактивуйте `address-family vpnv6` / `send-label` на PE у разі проблем із мітками чи MTU.'
      ],
      cliTitles: [
        'Stateful NAT64 (`64:ff9b::/96`) на маршрутизаторі Catalyst 8300 QFP',
        'Конфігурація PE 6PE (`send-label`) і 6VPE (`vpnv6`) + змодельований вивід MPLS'
      ],
      expected:
        'Simulated evidence: `show bgp ipv6 unicast 2001:db8:200::/48` підтверджує розвʼязання 6PE через IPv4-відображений `::FFFF:10.255.0.2` із міткою BGP `27`, яка рекурсивно спирається на зовнішню мітку LDP `19` (`show mpls forwarding-table 10.255.0.2`) поверх чистого IPv4 MPLS-ядра.',
      comparisonTable: {
        title: 'Порівняння архітектур переходу на IPv6',
        headers: ['Технологія', 'Розвʼязувана задача', 'Вимоги до ядра мережі', 'Головне обмеження / ризик'],
        rows: [
          ['Stateful NAT64 + DNS64', 'IPv6-only клієнти -> IPv4-сервери', 'Маршрутизований `64:ff9b::/96` + QFP (`Cat8K`)', 'Ламає IPv4-літерали і DNSSEC stub-валідацію'],
          ['464XLAT (`CLAT + PLAT`)', 'Додає підтримку IPv4-літералів до NAT64', 'Клієнтський `CLAT` + мережевий `NAT64`', 'Потребує CLAT в ОС (вбудовано в Android/iOS/Win11)'],
          ['Stateless NAT64', 'Детермінована 1:1 трансляція високої шкали', 'Алгоритмічно вбудований IPv4 в IPv6', 'Нульова економія IPv4-адрес (витрата 1:1)'],
          ['6PE (`RFC 4798`)', 'Глобальний IPv6 поверх IPv4 MPLS-ядра', 'IPv4 LDP/SR + `send-label` на PE', 'Вимагає MPLS MTU >= 1530 і IPv4-mapped NH'],
          ['6VPE (`RFC 4659`)', 'Ізольовані VRF IPv6 VPN поверх IPv4 MPLS', 'IPv4 LDP/SR + `vpnv6` на PE', 'Потребує Network Advantage та ємності міток на PE']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'BGP-сесії 6PE і 6VPE перебувають у стані `Established` та обмінюються префіксами з `::FFFF:10.255.0.2`, але IPv6 `ping` розміром понад `1450` байт тихо зникає в ядрі MPLS',
          causes: [
            'Один із ядрових P-маршрутизаторів має стандартний `mpls mtu 1500` (або `ip mtu 1500`), відкидаючи `1500B` IPv6-пакети з 8 байтами міток LDP + 6PE/6VPE (`1508B`).',
            'Або `::FFFF:10.255.0.2` не розвʼязується рекурсивно, бо `/32` Loopback маршрутизатора PE було сумаризовано в OSPF (`LDP` ламається при сумаризації `/32` FEC!).'
          ],
          resolution: [
            'Перевірте наскрізний мітковий MTU командою `ping mpls ipv4 10.255.0.2/32 size 1520` і підніміть фізичний/MPLS MTU `>= 1530` (оптимально `9000`) на всіх транках P/PE.',
            'Переконайтеся у наявності точних `/32` маршрутів Loopback усіх PE (`show mpls ldp bindings` + `show mpls forwarding-table`).'
          ]
        },
        {
          symptom:
            'IPv6-only клієнти за Stateful NAT64 бездоганно відкривають `https://portal.corp.example` через DNS64, але старий клієнт-серверний монітор, що стукає на `192.0.2.50:8443`, миттєво падає',
          causes: [
            'Жорстко прописані IPv4-літерали минають запити DNS64 — на IPv6-only хості відсутній локальний стек IPv4 для відправлення пакетів на `192.0.2.50`.'
          ],
          resolution: [
            'Переведіть програму на доменне імʼя FQDN (`DNS64` синтезує `64:ff9b::c000:0232`) АБО ввімкніть **CLAT** (`464XLAT` через опцію RA RFC 8781 `PREF64`) на кінцевих пристроях, щоб клієнт локально перетворював `192.0.2.50` -> `64:ff9b::c000:0232`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як 6PE пересилає IPv6-пакети крізь MPLS-магістраль, P-маршрутизатори якої працюють виключно на IPv4 + LDP без жодного інтерфейсу чи маршруту IPv6?',
          a: 'На граничних PE команда `neighbor <remote-pe> send-label` передає префікси IPv6 (`AFI 2 / SAFI 4`) поверх IPv4 MP-BGP сесії, кодуючи IPv4 Loopback PE у форматі `::FFFF:<PE-IPv4>` разом із внутрішньою міткою MPLS (`Label 2` Explicit-Null або динамічною міткою BGP). Вхідний PE додає `[Зовнішня LDP мітка до PE2] + [Внутрішня 6PE мітка]` — транзитні P-маршрутизатори міняють лише зовнішню LDP-мітку, не читаючи IPv6-заголовок.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому сумаризація `/32` Loopback-адрес PE на межі зони OSPF миттєво руйнує передавання трафіку 6PE і 6VPE попри те, що префікси IPv6 BGP залишаються `Valid/Best`?',
          a: 'LDP привʼязує транспортні мітки до точних хостових FEC `/32` (`10.255.0.2/32`). Якщо ABR сумаризує `10.255.0.0/24` замість точних `/32` Loopback, LDP не будує наскрізного LSP до `10.255.0.2/32`, і маршрутизатор відкочується до неміченого пересилання в P-ядрі — де P-вузли не знають IPv6 і одразу дропають пакет.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, чому чистий Stateful NAT64 + DNS64 ламає ОДНОЧАСНО й жорстко вшиті IPv4-літерали, і DNSSEC-валідуючих клієнтів, та які стандарти вирішують кожну проблему.',
          a: 'IPv4-літерали (`192.0.2.50`) не звертаються до DNS, оминаючи DNS64 — це вирішує **464XLAT** (`CLAT` на хості + Stateful NAT64 `PLAT`). Валідуючі DNSSEC stub-резолвери відхиляють синтезовані DNS64 записи `AAAA` (`64:ff9b::...`), бо DNS64 змінює відповідь без закритого ключа RRSIG домену — це вирішує передача префікса NAT64 клієнту через **RFC 8781 (`PREF64` у RA)** або **RFC 7050 (`ipv4only.arpa`)**, щоб клієнт синтезував `64:ff9b::` сам після перевірки DNSSEC.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте 6PE та 6VPE операційно: коли архітектор обирає 6VPE навіть для єдиної корпоративної мережі підприємства?',
          a: 'Обирайте 6PE для транспорту єдиної глобальної таблиці IPv6 поверх IPv4 MPLS (`Internet/Global`). Обирайте **6VPE** (`address-family vpnv6`) щоразу, коли підприємство ізолює IPv6-трафік у кількох VRF (`Corp`, `OT`, `Guest`, `DMZ`) із різними політиками `RD`/`RT` — утримуючи повну ізоляцію тенантів наскрізно за тією самою операційною моделлю, що й `vpnv4`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування Stateful NAT64 і перевірка дворівневого стека міток MPLS 6PE/6VPE',
        objectives: [
          'Перевірити трансляцію з префіксом `64:ff9b::/96` на IOS-XE QFP.',
          'Простежити внутрішні BGP-мітки 6PE/6VPE, рекурсивно привʼязані до зовнішніх транспортних міток IPv4 LDP.'
        ],
        steps: [
          'Налаштуйте `nat64 prefix stateful 64:ff9b::/96` і `nat64 v6v4 list ... pool ... overload` на шлюзі Cat8K; перевірте `show nat64 translations`.',
          'Увімкніть `neighbor 10.255.0.2 send-label` (`address-family ipv6`) та `address-family vpnv6` між двома MPLS PE.',
          'Виконайте `show bgp ipv6 unicast` і `show mpls forwarding-table`, підтвердивши двомітковий стек транспорт+сервіс.'
        ]
      }
    },
    {
      title: 'Inżynieria przejścia na IPv6: Stateless/Stateful NAT64+DNS64, 6PE i 6VPE na szkieletach IPv4 MPLS',
      designBrief:
        'Połącz bezpiecznie sieci IPv6-only ze starszymi wyspami IPv4 — wdrażając Stateful NAT64 (`64:ff9b::/96`) + DNS64 vs 464XLAT wraz z MPLS 6PE (`RFC 4798`) i 6VPE (`RFC 4659`) na nienaruszonych rdzeniach IPv4 MPLS.',
      overview:
        'Firmy rzadko przełączają całą globalną sieć na czyste IPv6 w jeden weekend. Wieloletni okres przejściowy opiera się na dwóch wzorcach architektonicznych: łączeniu **klientów IPv6-only** ze starszymi serwerami IPv4 poprzez **NAT64 + DNS64** (`RFC 6146/6147`, uzupełnione o `464XLAT` dla literałów IPv4) oraz przenoszeniu **globalnego lub VRF-owego ruchu IPv6** przez istniejący szkielet IPv4 MPLS za pomocą **6PE** (`RFC 4798`) i **6VPE** (`RFC 4659`) bez modernizacji routerów rdzeniowych P do IPv6. Znajomość dokładnego stosu etykiet, zachowania `Explicit-Null (Label 2)` i błędów NAT64/DNSSEC zapobiega poważnym awariom wdrożeniowym.',
      keyConcepts: [
        {
          term: 'Mechanika Stateful NAT64 (`64:ff9b::/96`) + synteza DNS64',
          detail:
            'Gdy host IPv6-only odpytuje `legacy.corp.com` i nie znajduje rekordu `AAAA`, serwer **DNS64** pobiera rekord `A` (np. `192.0.2.50`) i syntetyzuje rekord `AAAA` z prefiksem Well-Known Prefix `64:ff9b::/96` (`64:ff9b::c000:0232`). Pakiety kierowane do `64:ff9b::/96` trafiają do translatora **Stateful NAT64** (Catalyst 8300/ASR1K), który wyciąga młodsze 32 bity jako docelowe IPv4 `192.0.2.50` i tłumaczy źródło IPv6 na pulę IPv4 PAT.'
        },
        {
          term: 'Stateless NAT64 vs 464XLAT (`CLAT` + `PLAT`) dla literałów IPv4',
          detail:
            'Stateless NAT64 mapuje adresy `1:1` algorytmicznie (brak oszczędności adresów IPv4). Stateful NAT64 oszczędza IPv4 poprzez overload N:1, lecz **psuje aplikacje z zaszytymi literałami IPv4** (`http://192.0.2.50` omijające DNS64) oraz walidujące resolwery DNSSEC! Dodanie `464XLAT` (`CLAT` na hoście tłumaczy lokalnie `IPv4 -> IPv6 64:ff9b::`, a `PLAT` w sieci wykonuje Stateful NAT64) przywraca pełną kompatybilność literałów.'
        },
        {
          term: '6PE (`RFC 4798`): Globalny ruch IPv6 przez rdzeń IPv4 MPLS',
          detail:
            '6PE pozwala dwustosowym routerom PE wymieniać globalne prefiksy IPv6 przez nienaruszony **rdzeń IPv4-only MPLS** (LDP/SR-MPLS). Brzegowe PE nawiązują sesję `IPv4` MP-BGP przenoszącą `address-family ipv6` z `neighbor <pe> send-label` (`AFI 2 / SAFI 4`), kodując next-hop BGP jako adres mapowany IPv4 (`::ffff:10.255.0.2`). Przekazywanie nakłada 2 etykiety: zewnętrzną etykietę transportową LDP do `PE2` + wewnętrzną etykietę BGP IPv6 (lub `IPv6 Explicit-Null Label 2`).'
        },
        {
          term: '6VPE (`RFC 4659`): Wielodostępny IPv6 L3VPN przez IPv4 MPLS',
          detail:
            '6VPE przenosi izolację VRF MPLS L3VPN na IPv6 bez ingerencji w routery rdzeniowe P. Routery PE wymieniają trasy w `address-family vpnv6` (`RD` + `RT`) po tej samej siatce IPv4 Route Reflector co `vpnv4`, nakładając zewnętrzną etykietę transportową LDP + wewnętrzną etykietę VPNv6 dla danego VRF — routery tranzytowe P zamieniają tylko zewnętrzną etykietę IPv4, nigdy nie analizując nagłówka IPv6!'
        },
        {
          term: 'Narzut MPLS MTU dla 6PE/6VPE oraz `Explicit-Null` (`Label 2`)',
          detail:
            'Ponieważ 6PE/6VPE dokłada 2+ etykiety MPLS (`8+ bajtów`) do dłuższego `40-bajtowego` nagłówka IPv6 (łącznie `>= 1508–1524B`), interfejsy P/PE MUSZĄ mieć MPLS MTU `>= 1530` (zalecane `9000` jumbo), inaczej PMTUD IPv6 wpadnie w czarną dziurę! Co więcej, PHP (`Penultimate Hop Popping`) na ostatnim P nie może zdjąć stosu do gołego IPv6 — `send-label` lub `Explicit-Null (Label 2)` utrzymuje ramkę MPLS do wyjściowego PE.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: dla NAT64 rozgłoś `64:ff9b::/96` (lub własny `/96` NSP) wprost do translatora NAT64 (`Cat8K/ASR1K` QFP; zweryfikuj obsługę sprzętową!) i wyklucz go z obcych wycieków tras. Dla 6PE/6VPE sprawdź pełną łączność IPv4 LDP LSP między `/32` Loopbackami PE (`show mpls forwarding-table`) i MPLS MTU `>= 1530` bajtów w rdzeniu.',
        'Ograniczenia platformy: sprzętowy Stateful NAT64 w IOS-XE QFP (`Catalyst 8300 / ASR 1000`) skaluje się do milionów sesji, podczas gdy **przełączniki Catalyst 9200/9300 nie obsługują Stateful NAT64**, a **Catalyst 9500 MPLS 6PE/6VPE** wymaga licencji Network Advantage oraz właściwego profilu SDM/MPLS (`show mpls label range`). Nigdy nie zakładaj obsługi NAT64 ani 6VPE na przełączniku dostępowym Catalyst 9300!',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie DNS64 globalnie bez `RFC 8781 (PREF64)` psuje stacje walidujące lokalnie DNSSEC (bo DNS64 modyfikuje odpowiedź `AAAA` bez posiadania podpisu RRSIG!). Również uruchomienie 6PE przez rdzeń MPLS, w którym choć jeden router P ma domyślne `mpls mtu 1500`, po cichu odrzuca pakiety IPv6 1500B po doliczeniu etykiet.',
        'Deterministyczny rollback: zachowaj zrzuty `show nat64 translations` / `show bgp vpnv6 unicast all summary`. Wycofaj `64:ff9b::/96` z DNS64 i routingu, by natychmiast przywrócić klientom Dual-Stack ścieżkę IPv4, lub wyłącz `address-family vpnv6` / `send-label` na PE przy problemach z etykietami czy MTU.'
      ],
      cliTitles: [
        'Stateful NAT64 (`64:ff9b::/96`) na routerze Catalyst 8300 QFP',
        'Konfiguracja PE 6PE (`send-label`) oraz 6VPE (`vpnv6`) i symulowany wynik MPLS'
      ],
      expected:
        'Simulated evidence: `show bgp ipv6 unicast 2001:db8:200::/48` potwierdza rozwiązanie 6PE przez mapowany adres `::FFFF:10.255.0.2` z etykietą BGP `27`, która rekurencyjnie opiera się na zewnętrznej etykiecie LDP `19` (`show mpls forwarding-table 10.255.0.2`) w rdzeniu IPv4-only MPLS.',
      comparisonTable: {
        title: 'Porównanie architektur migracyjnych IPv6',
        headers: ['Technologia', 'Rozwiązywany problem', 'Wymagania wobec rdzenia', 'Kluczowe ograniczenie / ryzyko'],
        rows: [
          ['Stateful NAT64 + DNS64', 'Klienci IPv6-only -> serwery IPv4', 'Routowane `64:ff9b::/96` + QFP (`Cat8K`)', 'Łamie literały IPv4 i walidację DNSSEC na stubie'],
          ['464XLAT (`CLAT + PLAT`)', 'Dodaje obsługę literałów IPv4 do NAT64', 'Kliencki `CLAT` + sieciowy `NAT64`', 'Wymaga CLAT w systemie (wbudowany w Android/iOS/Win11)'],
          ['Stateless NAT64', 'Deterministyczne mapowanie 1:1 dużej skali', 'Prefiks z zaszytym algorytmicznie IPv4', 'Brak oszczędności adresów IPv4 (zużycie 1:1)'],
          ['6PE (`RFC 4798`)', 'Globalny IPv6 przez rdzeń IPv4 MPLS', 'IPv4 LDP/SR + `send-label` na PE', 'Wymaga MPLS MTU >= 1530 i mapowanych NH IPv4'],
          ['6VPE (`RFC 4659`)', 'Izolowane VPN IPv6 per VRF na IPv4 MPLS', 'IPv4 LDP/SR + `vpnv6` na PE', 'Wymaga Network Advantage i pojemności etykiet PE']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Sesje BGP 6PE i 6VPE są w stanie `Established` i wymieniają trasy z `::FFFF:10.255.0.2`, lecz `ping` IPv6 powyżej `1450` bajtów ginie po cichu w rdzeniu MPLS',
          causes: [
            'Jeden z routerów P w rdzeniu ma domyślne `mpls mtu 1500` (lub `ip mtu 1500`), odrzucając pakiety IPv6 `1500B` powiększone o 8 bajtów etykiet LDP + 6PE/6VPE (`1508B`).',
            'Lub `::FFFF:10.255.0.2` nie znajduje ścieżki rekurencyjnej, ponieważ `/32` Loopback PE został zsumaryzowany w OSPF (`LDP` przestaje budować LSP przy sumaryzacji `/32` FEC!).'
          ],
          resolution: [
            'Zweryfikuj MTU ścieżki etykietowej przez `ping mpls ipv4 10.255.0.2/32 size 1520` i ustaw fizyczne/MPLS MTU `>= 1530` (optymalnie `9000`) na wszystkich łączach P/PE.',
            'Potwierdź obecność dokładnych tras `/32` dla wszystkich Loopbacków PE (`show mpls ldp bindings` + `show mpls forwarding-table`).'
          ]
        },
        {
          symptom:
            'Klienci IPv6-only za Stateful NAT64 bez problemu łączą się z `https://portal.corp.example` przez DNS64, ale aplikacja monitorująca wskazująca `192.0.2.50:8443` natychmiast zawodzi',
          causes: [
            'Zaszyte na sztywno literały IPv4 całkowicie omijają zapytania DNS64 — na stacji IPv6-only brakuje lokalnego stosu IPv4, by wysłać pakiet do `192.0.2.50`.'
          ],
          resolution: [
            'Przejdź w aplikacji na nazwę FQDN (`DNS64` zsyntetyzuje `64:ff9b::c000:0232`) ALBO włącz **CLAT** (`464XLAT` przez opcję RA RFC 8781 `PREF64`) na punktach końcowych, by lokalnie tłumaczyć `192.0.2.50` -> `64:ff9b::c000:0232`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób 6PE przenosi pakiety IPv6 przez szkielet MPLS, którego routery rdzeniowe P działają wyłącznie na IPv4 + LDP bez interfejsów i routingu IPv6?',
          a: 'Na brzegowych routerach PE komenda `neighbor <remote-pe> send-label` ogłasza prefiksy IPv6 (`AFI 2 / SAFI 4`) w sesji IPv4 MP-BGP, kodując IPv4 Loopback PE jako `::FFFF:<PE-IPv4>` wraz z wewnętrzną etykietą MPLS (`Label 2` Explicit-Null lub dynamiczną etykietą BGP). Wejściowy PE dokleja `[Zewnętrzna etykieta LDP do PE2] + [Wewnętrzna etykieta 6PE]` — routery tranzytowe P zamieniają wyłącznie zewnętrzną etykietę LDP bez zaglądania w nagłówek IPv6.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego sumaryzacja adresów Loopback `/32` routerów PE na granicy obszaru OSPF natychmiast zrywa ruch 6PE i 6VPE, choć prefiksy IPv6 w BGP pozostają `Valid/Best`?',
          a: 'Protokół LDP wiąże etykiety transportowe z dokładnymi wpisami hostowymi `/32` FEC (`10.255.0.2/32`). Jeśli ABR zsumaryzuje `10.255.0.0/24` zamiast ogłaszać dokładne `/32` loopbacki, LDP nie zbuduje tunelu LSP do `10.255.0.2/32`, a ruch spadnie do nieetykietowanego IPv4 w rdzeniu P — gdzie routery P nie mają tras IPv6 i natychmiast odrzucą pakiet.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, dlaczego pojedynczy translator Stateful NAT64 + DNS64 psuje ZARÓWNO zaszyte literały IPv4, jak i klientów walidujących DNSSEC oraz jakie standardy rozwiązują oba problemy.',
          a: 'Literały IPv4 (`192.0.2.50`) nie generują zapytań DNS, więc omijają DNS64 — problem rozwiązuje **464XLAT** (`CLAT` na kliencie + Stateful NAT64 `PLAT`). Walidujące resolwery stub DNSSEC odrzucają zsyntetyzowane przez DNS64 rekordy `AAAA` (`64:ff9b::...`), ponieważ DNS64 modyfikuje odpowiedź bez klucza podpisu RRSIG domeny — rozwiązaniem jest dostarczenie prefiksu NAT64 do hosta przez **RFC 8781 (`PREF64` w RA)** lub **RFC 7050 (`ipv4only.arpa`)**, aby system dokonał syntezy lokalnie po weryfikacji DNSSEC.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj operacyjnie 6PE i 6VPE: kiedy architekt wybiera 6VPE nawet przy pojedynczej sieci korporacyjnej?',
          a: '6PE stosuje się do przeniesienia pojedynczej globalnej tablicy routingu IPv6 przez istniejący rdzeń IPv4 MPLS (`Internet/Global`). **6VPE** (`address-family vpnv6`) wybieraj zawsze wtedy, gdy przedsiębiorstwo dzieli ruch IPv6 pomiędzy izolowane VRF-y (`Corp`, `OT`, `Guest`, `DMZ`) z osobnymi politykami `RD`/`RT` — utrzymując pełną izolację tenantów w dokładnie tym samym modelu operacyjnym co `vpnv4`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja Stateful NAT64 oraz weryfikacja dwuetykietowego stosu MPLS 6PE/6VPE',
        objectives: [
          'Zweryfikować stanową translację `64:ff9b::/96` na IOS-XE QFP.',
          'Prześledzić wewnętrzne etykiety BGP 6PE/6VPE rozwiązane rekurencyjnie po zewnętrznych etykietach transportowych IPv4 LDP.'
        ],
        steps: [
          'Skonfiguruj `nat64 prefix stateful 64:ff9b::/96` oraz `nat64 v6v4 list ... pool ... overload` na bramie Cat8K; sprawdź `show nat64 translations`.',
          'Włącz `neighbor 10.255.0.2 send-label` (`address-family ipv6`) i `address-family vpnv6` pomiędzy dwoma PE MPLS.',
          'Wykonaj `show bgp ipv6 unicast` i `show mpls forwarding-table`, potwierdzając dwuetapowy stos etykiet transport+usługa.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 13. rt-ipv6-pmtud-ra-guard-tshoot
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ipv6-pmtud-ra-guard-tshoot',
    {
      title: 'Діагностика IPv6 у продакшені: фільтрація ICMPv6 Packet-Too-Big, підміна RA-Guard та вичерпання кешу сусідів NDP',
      designBrief:
        'Усувайте критичні аварії IPv6 у виробничих мережах — виправляйте чорні діри ICMPv6 Type 2 PTB на тунелях/WAN, захищайте Catalyst 9000 FHS від обходу RA-Guard через заголовки розширень та обмежуйте вичерпання кешу NDP.',
      overview:
        'Оскільки IPv6 забороняє проміжну фрагментацію на маршрутизаторах (RFC 8200) і переносить розпізнавання адрес у ICMPv6 Neighbor Discovery (NDP), три типові інциденти масово ламають мережі Dual-Stack після запуску: периметрові ACL, які блокують ICMPv6 `Type 2 (Packet-Too-Big)`, утворюють чорні діри PMTUD на тунелях GRE/IPsec/PPPoE; неавторизовані чи зловмисні хости перехоплюють шлюз VLAN підробленими Router Advertisement (`RA`); а зовнішнє сканування `/64` переповнює таблицю Neighbor Cache комутатора. Захист IPv6 спирається на точні ACL ICMPv6, політики First-Hop Security (`FHS`) RA-Guard на Catalyst 9000 та поінтерфейсні ліміти кешу NDP.',
      keyConcepts: [
        {
          term: 'Чорні діри PMTUD через блокування ICMPv6 Type 2 (`Packet-Too-Big`)',
          detail:
            'В IPv4 маршрутизатори фрагментують великі пакети, якщо `DF=0`. В IPv6 транзитні маршрутизатори **ніколи не фрагментують** (`RFC 8200`); вони відкидають кадри понад вихідний MTU і повертають `ICMPv6 Type 2 Code 0 (PTB)`. Якщо фаєрвол сліпо блокує весь ICMPv6, 3-сторонній TCP-хендшейк і малі DNS/пінги проходять, тоді як TLS `ServerHello` чи велике завантаження HTTPS зависають назавжди! Дозвольте ICMPv6 Types `1, 2, 3, 4` у транзитних ACL і налаштуйте `ipv6 tcp adjust-mss 1360` на тунелях.'
        },
        {
          term: 'Підміна RA (Rogue RA) та обхід через заголовки розширень (`RA-Guard`)',
          detail:
            'Будь-який неавтентифікований хост, що шле небажаний ICMPv6 `RA` (`Type 134`), може стати шлюзом за замовчуванням усього VLAN (`MitM` або чорна діра). Прості статичні L2 ACL проти `ICMPv6 134` безсилі, коли зловмисник вставляє ланцюжок заголовків розширень IPv6 (`Hop-by-Hop` + `Fragment Header`), ховаючи заголовок ICMPv6 глибше за парсер ASIC. Catalyst 9000 `FHS` (`ipv6 nd raguard policy`) розбирає повний ланцюжок заголовків і блокує підроблені/фрагментовані RA на портах `device-role host`.'
        },
        {
          term: 'Атака вичерпання кешу сусідів NDP та захист від сканування',
          detail:
            'Сканування випадкових адрес у підмережі `/64` змушує останній маршрутизатор створювати записи `INCOMPLETE` у кеші NDP та піднімати запити `NS` на CPU. Захищайте SVI через **NDP Cache Management** на Catalyst 9000 (`ipv6 nd cache interface-limit`, `ipv6 nd cache expire`), ліміти CoPP (`system-cpp-police-l3mcast`/`arp-nd`), `ipv6 source-guard` (`FHS`) та RFC 6164 `/127` на лінках P2P.'
        },
        {
          term: 'Архітектура таблиці привʼязок IPv6 First-Hop Security (`FHS`)',
          detail:
            'Catalyst 9000 FHS поєднує `RA-Guard` (`ipv6 nd raguard`), `DHCPv6 Guard` (`ipv6 dhcp guard`), `NDP Inspection` (`ipv6 nd inspection`) та `IPv6 Source Guard` (`ipv6 source-guard`) на базі спільної таблиці `device-tracking` IPv6 — аналог DHCP Snooping + DAI + IPSG у світі IPv4 без крихкості ручних статичних ACL.'
        },
        {
          term: 'Перевірка PMTUD через розмір IPv6 `ping` (`size 1450` проти `1500`)',
          detail:
            'У команді `ping` IPv6 на IOS-XE фрагментація на транзитних вузлах уже заборонена (`RFC 8200`), хоча стек відправника може фрагментувати пакет локально, якщо не перевіряти межу payload (`ping ipv6 <dst> size 1450` проти `1500`). Зіставлення успіху `1400B` із тайм-аутом `1500B` за нульових лічильників `ICMPv6 Type 2` безпомилково викриває фільтрацію PMTUD.'
        }
      ],
      architectureDetails: [
        'Передумови: дозвольте обовʼязкові транзитні повідомлення помилок/PMTUD ICMPv6 (`Type 1 Destination Unreachable`, `Type 2 Packet-Too-Big`, `Type 3 Time Exceeded`, `Type 4 Parameter Problem`) та link-local NDP (`133–136`) в усіх ACL маршрутизаторів/фаєрволів, налаштуйте політики `ipv6 device-tracking` у VLAN доступу Catalyst 9000 і розмежуйте транки та порти користувачів перед запуском `ipv6 nd raguard`.',
        'Обмеження платформи: таблиці привʼязки FHS на Catalyst 9200/9300 масштабуються до `~2,000–4,000` записів IPv6 залежно від SKU/SDM — памʼятайте, що кожен пристрій Dual-Stack реєструє по кілька тимчасових приватних адрес IPv6 (`RFC 8981`) на один MAC, тому обмежуйте `device-tracking` `limit address-count` на порт (наприклад, `6–10` на MAC), щоб не переповнити таблицю.',
        'Попередження про операційний ризик: прикріплення політики `RA-Guard` із роллю `device-role host` на транк аплінку до комутаторів розподілу чи маршрутизатора миттєво блокує легітимні RA на всьому комутаторі доступу, залишаючи робочі станції без шлюзів IPv6! На перевірених маршрутизаторних аплінках завжди ставте `device-role router` (або не прикріплюйте host-політику).',
        'Детермінований відкат: збережіть базові ACL і `show ipv6 nd raguard policy`. Миттєво знімайте помилково повішений на транк `RA-Guard` через `no ipv6 nd raguard attach-policy ...` і помʼякшіть надто суворий `ipv6 nd cache interface-limit`, якщо легітимний щільний серверний/VDI VLAN впирається в ліміт.'
      ],
      cliTitles: [
        'Політики FHS `RA-Guard` на Catalyst 9300, ліміти кешу NDP та безпечний транзитний ACL ICMPv6',
        'Клемпінг MSS на тунелях та діагностика FHS/NDP/PMTUD'
      ],
      expected:
        'Simulated evidence: `show ipv6 nd raguard policy RAGUARD_HOST` підтверджує чисте блокування `148` підроблених/фрагментованих RA на порту доступу `Gi1/0/14`, поки `Port-channel1` пропускає легітимні RA маршрутизатора через `device-role router`, а `show ipv6 traffic` фіксує активні лічильники `Packet Too Big` (`412` отримано / `1294` надіслано) без придушення ACL.',
      comparisonTable: {
        title: 'Матриця діагностики та захисту IPv6 у продакшені',
        headers: ['Збій / вектор атаки', 'Ознака симптому', 'Чому ламаються звички IPv4', 'Виправлення в IOS-XE'],
        rows: [
          ['Заблокований ICMPv6 `PTB`', 'SSH/TLS-хендшейк минає, великий HTTPS висне', 'IPv4 фрагментує по дорозі; IPv6 — ніколи', 'Дозволити `packet-too-big` + `ipv6 tcp adjust-mss`'],
          ['Підміна RA / Windows ICS', 'Клієнти шлють IPv6 на чужий `fe80::`', 'Статичний L2 ACL обходять заголовки розширень', '`ipv6 nd raguard` (`host` проти `router`)'],
          ['DoS-сканування NDP у `/64`', 'CPU punt зашкалює + чесні хости втрачають NDP', 'В IPv4 `/24` (`254` хости), а не `2^64`', '`ipv6 nd cache interface-limit` + `/127` P2P'],
          ['Переповнення FHS privacy-адресами', 'Нові хости не отримують IPv6 у щільному Wi-Fi VLAN', 'IPv4 має 1 IP/MAC; IPv6 плодить тимчасові RFC 8981', 'Задати адекватний `limit address-count` на порт']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після посилення периметрових ACL на межі WAN IPv6 `ping` і SSH працюють справно, але `git clone`, завантаження HTTPS та вхід через SAML назавжди зависають поверх IPsec/GRE',
          causes: [
            'Периметровий ACL заблокував `ICMPv6 Type 2 (Packet-Too-Big)`, не давши Path MTU Discovery знизити розмір сегментів відправника з `1500` до тунельного MTU `1420`.'
          ],
          resolution: [
            'Перегляньте `show ipv6 traffic | include Too Big` і захоплення пакетів на межі WAN.',
            'Додайте явні дозволи `permit icmp any any packet-too-big` (разом із Types 1, 3, 4) на всіх WAN/DMZ ACL і пропишіть `ipv6 tcp adjust-mss 1360` на тунельних інтерфейсах.'
          ]
        },
        {
          symptom:
            'Одразу після ввімкнення `ipv6 nd raguard` на всіх інтерфейсах шафи IDF ноутбуки Dual-Stack втратили маршрути IPv6 за замовчуванням і перейшли виключно на IPv4',
          causes: [
            'Політику `RAGUARD_HOST` (`device-role host`) помилково повісили й на аплінк розподілу (`Port-channel1`), заблокувавши кожен легітимний Router Advertisement із ядра!'
          ],
          resolution: [
            'Перевірте `show ipv6 nd raguard policy` і `show running-config interface Port-channel1`.',
            'Замініть `RAGUARD_HOST` на всіх транках до маршрутизаторів/ядра на `RAGUARD_ROUTER_UPLINK` (`device-role router`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому повне блокування ICMPv6 на корпоративному периметровому фаєрволі пропускає TCP-хендшейк (`SYN`/`SYN-ACK`/`ACK`) і дрібні DNS-пінги, але тихо вішає будь-яке завантаження файлів по HTTPS?',
          a: 'IPv6 забороняє транзитним маршрутизаторам фрагментувати пакети (`RFC 8200`). Короткі керуючі пакети TCP (`60 байт`) без перешкод проходять `1420-байтовий` тунель WAN/VPN, завершуючи хендшейк. Щойно вебсервер надсилає `1500-байтовий` TLS `Certificate` або HTTP-відповідь, тунельний маршрутизатор відкидає пакет і шле назад `ICMPv6 Type 2 (Packet-Too-Big)` — якщо фаєрвол дропає `Type 2`, сервер нескінченно повторює `1500-байтові` кадри до тайм-ауту TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як атакуючий обходить простий порт-ACL Catalyst, що блокує `ICMPv6 Type 134`, і чому `ipv6 nd raguard` в IOS-XE зупиняє таку атаку?',
          a: 'Вставляючи ланцюжок заголовків розширень IPv6 (`Hop-by-Hop` + `Routing` або `Fragment Header`) перед заголовком `ICMPv6`, зловмисник відсуває `Type 134` глибше, ніж перевіряють примітивні безстанових ACL за зміщенням L4 — або розрізає RA на два дрібні фрагменти (заборонено `RFC 6980`). `FHS` `RA-Guard` на Catalyst 9000 проходить весь ланцюжок заголовків розширень і блокує і нелегітимні, і фрагментовані RA на портах `device-role host`.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, чому сканування вільних адрес у користувацькому VLAN `/64` становить значно серйознішу загрозу вичерпання CPU/кешу NDP, ніж сканування IPv4 `/24`.',
          a: 'IPv4 `/24` містить щонайбільше `254` хостові адреси, що природно обмежує таблицю ARP. IPv6 `/64` має `18.4 квінтильйона` адрес; сканування лише `50,000` вільних IP за 2 секунди породжує `50,000` CPU-запитів `NS` та алокацій `INCOMPLETE` у кеші NDP на шлюзі — витісняючи легітимні записи або забиваючи CoPP, якщо не задати `ipv6 nd cache interface-limit` і полісери CoPP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому встановлення `limit address-count 1` у привʼязці `ipv6 device-tracking` на порті доступу корпоративного кампусу ламає станції Windows і macOS, хоч для IPv4 працює бездоганно?',
          a: 'Кожна сучасна робоча станція Dual-Stack тримає на одному мережевому адаптері одразу кілька IPv6-адрес: `fe80::` link-local, сталу GUA зі SLAAC/DHCPv6, а також кілька ротованих тимчасових адрес конфіденційності RFC 8981 (`2–7` одночасних `/128` привʼязок протягом 24 годин!). Ліміт `1` на порт/MAC блокує privacy-розширення й ламає вихідний IPv6 — ставте мінімум `6–10` на одиночний порт користувача.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запровадження FHS `RA-Guard`, лімітів кешу NDP і діагностика фільтрації ICMPv6 PTB',
        objectives: [
          'Переконатися, що `RA-Guard` дропає нелегітимні/фрагментовані RA на хостових портах, пропускаючи RA маршрутизатора на транку `device-role router`.',
          'Перевірити відновлення PMTUD при дозволі `ICMPv6 Type 2`.'
        ],
        steps: [
          'Налаштуйте `RAGUARD_HOST` (`device-role host`) на портах доступу та `RAGUARD_ROUTER_UPLINK` (`device-role router`) на `Po1`.',
          'Застосуйте `ipv6 nd cache interface-limit 1024` на `Vlan120` та перевірте `show ipv6 nd raguard policy`.',
          'Змоделюйте тунельне звуження `1400B` із блокуванням проти дозволу `packet-too-big` в `ACL_WAN_EDGE_IN` і звірте лічильники `show ipv6 traffic`.'
        ]
      }
    },
    {
      title: 'Diagnostyka IPv6 w produkcji: filtrowanie ICMPv6 Packet-Too-Big, podszywanie RA-Guard i wyczerpanie tablicy NDP',
      designBrief:
        'Rozwiązuj krytyczne awarie produkcyjne IPv6 — usuwając czarne dziury ICMPv6 Type 2 PTB na tunelach/WAN, zabezpieczając Catalyst 9000 FHS przed omijaniem RA-Guard nagłówkami rozszerzeń oraz limitując wyczerpanie pamięci podręcznej NDP.',
      overview:
        'Ponieważ IPv6 zabrania routerom pośrednim fragmentacji pakietów (RFC 8200) i przenosi odnajdywanie adresów do ICMPv6 Neighbor Discovery (NDP), trzy typowe awarie paraliżują sieci Dual-Stack po uruchomieniu: brzegowe listy ACL wycinające ICMPv6 `Type 2 (Packet-Too-Big)` powodują ciche czarne dziury PMTUD w tunelach GRE/IPsec/PPPoE; nieautoryzowane stacje przejmują bramę VLAN-u fałszywymi Router Advertisement (`RA`); a zewnętrzne skany `/64` przepełniają tablicę Neighbor Cache przełącznika. Utwardzenie IPv6 wymaga precyzyjnych list ACL ICMPv6, polityk First-Hop Security (`FHS`) RA-Guard na Catalyst 9000 i per-interfejsowych limitów NDP.',
      keyConcepts: [
        {
          term: 'Czarne dziury PMTUD przez wycięcie ICMPv6 Type 2 (`Packet-Too-Big`)',
          detail:
            'W IPv4 routery fragmentują przerośnięte pakiety, jeśli `DF=0`. W IPv6 routery tranzytowe **nigdy nie fragmentują** (`RFC 8200`); odrzucają ramki ponad wyjściowe MTU i zwracają `ICMPv6 Type 2 Code 0 (PTB)`. Gdy firewall zablokuje cały ICMPv6, 3-etapowe uzgodnienie TCP (`SYN`/`ACK`) i małe pingi działają, lecz TLS `ServerHello` lub większe transfery HTTPS wiszą w nieskończoność! Dopuść ICMPv6 Types `1, 2, 3, 4` na tranzycie oraz ustaw `ipv6 tcp adjust-mss 1360` na tunelach.'
        },
        {
          term: 'Fałszywe RA (Rogue RA) oraz omijanie przez nagłówki rozszerzeń (`RA-Guard`)',
          detail:
            'Dowolny nieuprawniony host rozsyłający niechciane komunikaty ICMPv6 `RA` (`Type 134`) może zostać domyślną bramą całego VLAN-u (`MitM` lub czarna dziura). Proste bezstanowe ACL blokujące `ICMPv6 134` zawodzą, gdy atakujący wstawi łańcuch nagłówków rozszerzeń IPv6 (`Hop-by-Hop` + `Fragment Header`), ukrywając ICMPv6 poza zasięgiem prostego parsera ASIC. Catalyst 9000 `FHS` (`ipv6 nd raguard policy`) analizuje pełny łańcuch nagłówków i blokuje fałszywe/fragmentowane RA na portach `device-role host`.'
        },
        {
          term: 'Wyczerpanie tablicy sąsiadów NDP i obrona przed skanowaniem DoS',
          detail:
            'Skanowanie losowych adresów w podsieci `/64` zmusza ostatni router do tworzenia wpisów `INCOMPLETE` w cache NDP i podbijania zapytań `NS` na CPU. Chroń SVI poprzez **NDP Cache Management** na Catalyst 9000 (`ipv6 nd cache interface-limit`, `ipv6 nd cache expire`), limity CoPP (`system-cpp-police-l3mcast`/`arp-nd`), `ipv6 source-guard` (`FHS`) oraz RFC 6164 `/127` na łączach P2P.'
        },
        {
          term: 'Architektura tabeli powiązań IPv6 First-Hop Security (`FHS`)',
          detail:
            'Catalyst 9000 FHS łączy `RA-Guard` (`ipv6 nd raguard`), `DHCPv6 Guard` (`ipv6 dhcp guard`), `NDP Inspection` (`ipv6 nd inspection`) oraz `IPv6 Source Guard` (`ipv6 source-guard`) nad jedną wspólną bazą powiązań `device-tracking` IPv6 — odpowiednik DHCP Snooping + DAI + IPSG bez kruchości ręcznych statycznych ACL.'
        },
        {
          term: 'Weryfikacja PMTUD poprzez rozmiar `ping` IPv6 (`1450` vs `1500`)',
          detail:
            'W `ping` IPv6 na IOS-XE fragmentacja w sieci jest z definicji zabroniona (`RFC 8200`), lecz lokalny stos źródłowy pofragmentuje pakiet przed wysłaniem, chyba że wymusisz test dokładnego progu payloadu (`ping ipv6 <dst> size 1450` vs `1500`). Zestawienie sukcesu `1400B` z blokadą `1500B` przy braku przyrostu `ICMPv6 Type 2` dowodzi wycinania PMTUD.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: dopuść obowiązkowe tranzytowe komunikaty błędów/PMTUD ICMPv6 (`Type 1 Destination Unreachable`, `Type 2 Packet-Too-Big`, `Type 3 Time Exceeded`, `Type 4 Parameter Problem`) oraz link-local NDP (`133–136`) w listach ACL routerów i firewalli, uruchom `ipv6 device-tracking` w VLAN-ach dostępowych Catalyst 9000 i rozróżnij trunki od portów użytkowników przed włączeniem `ipv6 nd raguard`.',
        'Ograniczenia platformy: tablica powiązań FHS na Catalyst 9200/9300 skaluje się do `~2,000–4,000` wpisów IPv6 zależnie od SKU/SDM — pamiętaj, że pojedyncza stacja Dual-Stack rejestruje wiele tymczasowych adresów prywatności (`RFC 8981`) na jednym MAC, co wymaga rozsądnego limitu `device-tracking` `limit address-count` na port (`6–10` na MAC), aby nie wyczerpać pamięci powiązań.',
        'Ostrzeżenie o ryzyku operacyjnym: przypięcie polityki `RA-Guard` z rolą `device-role host` do trunku prowadzącego w górę do przełączników dystrybucyjnych lub routera natychmiast wycina wszystkie prawidłowe RA w całym przełączniku dostępowym, odcinając stacjom bramy IPv6! Na zaufanych trunkach do routerów zawsze ustawiaj `device-role router` (lub nie przypinaj polityki hostowej).',
        'Deterministyczny rollback: zapisz wcześniejsze ACL i `show ipv6 nd raguard policy`. Natychmiast zdejmuj błędnie przypięty do trunku `RA-Guard` przez `no ipv6 nd raguard attach-policy ...` i poluźnij zbyt restrykcyjny `ipv6 nd cache interface-limit`, jeśli gęsty VLAN serwerowy/VDI przekroczy próg.'
      ],
      cliTitles: [
        'Polityki FHS `RA-Guard` na Catalyst 9300, limity tablicy NDP i bezpieczna tranzytowa ACL ICMPv6',
        'Korekcja MSS na tunelach oraz diagnostyka FHS, NDP i PMTUD'
      ],
      expected:
        'Simulated evidence: `show ipv6 nd raguard policy RAGUARD_HOST` wykazuje zablokowanie `148` fałszywych/fragmentowanych RA na porcie dostępowym `Gi1/0/14`, podczas gdy `Port-channel1` przepuszcza legalne RA routera przez `device-role router`, a `show ipv6 traffic` potwierdza aktywne liczniki `Packet Too Big` (`412` odebranych / `1294` wysłanych) bez wycinania przez ACL.',
      comparisonTable: {
        title: 'Macierz diagnostyki i utwardzania IPv6 w produkcji',
        headers: ['Awaria / wektor ataku', 'Objaw widoczny dla użytkowników', 'Dlaczego nawyki z IPv4 zawodzą', 'Rozwiązanie w IOS-XE'],
        rows: [
          ['Wycięty ICMPv6 `PTB`', 'SSH/TLS startuje, duży HTTPS wisi', 'IPv4 fragmentuje po drodze; IPv6 — nigdy', 'Dopuść `packet-too-big` + `ipv6 tcp adjust-mss`'],
          ['Fałszywe RA / Windows ICS', 'Hosty wysyłają ruch przez obcy `fe80::`', 'Proste ACL L2 omijane przez nagłówki rozszerzeń', '`ipv6 nd raguard` (`host` vs `router`)'],
          ['Skan DoS tablicy NDP w `/64`', 'Skoki CPU punt + klienci gubią NDP', 'IPv4 ma `/24` (`254` hostów), nie `2^64`', '`ipv6 nd cache interface-limit` + `/127` P2P'],
          ['Wyczerpanie FHS przez privacy IP', 'Nowi klienci nie dostają IPv6 w Wi-Fi VLAN', 'IPv4 ma 1 IP/MAC; IPv6 tworzy tymczasowe RFC 8981', 'Ustaw zapas `limit address-count` na port']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po zaostrzeniu brzegowej listy ACL na łączu WAN ruch `ping` IPv6 oraz logowanie SSH działają poprawnie, lecz `git clone`, pobieranie HTTPS i SAML zawieszają się na tunelach IPsec/GRE',
          causes: [
            'Lista ACL na brzegu zablokowała komunikaty `ICMPv6 Type 2 (Packet-Too-Big)`, uniemożliwiając mechanizmowi Path MTU Discovery obniżenie rozmiaru segmentów z `1500` do tunelowego MTU `1420`.'
          ],
          resolution: [
            'Sprawdź `show ipv6 traffic | include Too Big` i przechwytywanie pakietów na krawędzi WAN.',
            'Dodaj jawne reguły `permit icmp any any packet-too-big` (oraz Types 1, 3, 4) na wszystkich ACL WAN/DMZ i włącz `ipv6 tcp adjust-mss 1360` na interfejsach tunelowych.'
          ]
        },
        {
          symptom:
            'Chwilę po włączeniu `ipv6 nd raguard` na wszystkich portach szafy IDF laptopy Dual-Stack straciły domyślne trasy IPv6 i przeszły w 100% na IPv4',
          causes: [
            'Polityka `RAGUARD_HOST` (`device-role host`) została omyłkowo podpięta również do trunku dystrybucyjnego (`Port-channel1`), wycinając wszystkie prawidłowe Router Advertisements płynące z rdzenia!'
          ],
          resolution: [
            'Sprawdź `show ipv6 nd raguard policy` oraz `show running-config interface Port-channel1`.',
            'Zastąp `RAGUARD_HOST` na wszystkich trunkach w stronę routerów/rdzenia polityką `RAGUARD_ROUTER_UPLINK` (`device-role router`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego bezwarunkowe zablokowanie ICMPv6 na brzegowym firewallu przepuszcza 3-etapowe uzgodnienie TCP (`SYN`/`SYN-ACK`/`ACK`) i małe zapytania DNS, lecz cicho zawiesza każde pobieranie dużych plików HTTPS?',
          a: 'IPv6 zabrania routerom pośrednim fragmentowania pakietów (`RFC 8200`). Małe pakiety sterujące TCP (`60 bajtów`) bez trudu przechodzą przez tunel WAN/VPN `1420B`, kończąc handshake. W chwili gdy serwer wysyła `1500-bajtowy` certyfikat TLS lub blok HTTP, router tunelowy odrzuca go i odsyła `ICMPv6 Type 2 (Packet-Too-Big)` — jeśli firewall wyrzuci `Type 2`, serwer ponawia `1500-bajtowe` segmenty aż do zerwania sesji TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób atakujący omija prostą portową listę ACL na przełączniku Catalyst blokującą `ICMPv6 Type 134` i dlaczego `ipv6 nd raguard` w IOS-XE blokuje taki atak?',
          a: 'Wstawiając łańcuch nagłówków rozszerzeń IPv6 (`Hop-by-Hop` + `Routing` lub `Fragment Header`) przed nagłówkiem `ICMPv6`, napastnik przesuwa `Type 134` głębiej niż sięga stałe przesunięcie bezstanowej reguły ACL — albo dzieli RA na dwa małe fragmenty (`RFC 6980` zabrania fragmentacji RA). `FHS` `RA-Guard` na Catalyst 9000 analizuje cały łańcuch nagłówków rozszerzeń i odrzuca zarówno nieautoryzowane, jak i fragmentowane RA na portach `device-role host`.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, dlaczego skanowanie wolnych adresów w klienckim VLAN-ie `/64` stanowi znacznie większe zagrożenie wyczerpania CPU i pamięci podręcznej NDP niż skanowanie sieci IPv4 `/24`.',
          a: 'Sieć IPv4 `/24` mieści co najwyżej `254` adresy hostów, co naturalnie ogranicza rozmiar tablicy ARP. Podsieć IPv6 `/64` zawiera `18.4 tryliona` adresów; przeskanowanie zaledwie `50,000` pustych adresów w 2 sekundy generuje `50,000` zapytań `NS` do CPU i wpisów `INCOMPLETE` w cache NDP bramy — wypierając prawidłowe wpisy lub wysycając CoPP, jeśli nie zastosujesz `ipv6 nd cache interface-limit` i limitów CoPP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ustawienie `limit address-count 1` w `ipv6 device-tracking` na porcie dostępowym w kampusie psuje stacje Windows i macOS, mimo że działało świetnie w IPv4?',
          a: 'Każda nowoczesna stacja Dual-Stack utrzymuje jednocześnie kilka adresów IPv6 na jednej karcie sieciowej: `fe80::` link-local, stały GUA ze SLAAC/DHCPv6 oraz rotowane tymczasowe adresy prywatności RFC 8981 (`2–7` równoległych powiązań `/128` w ciągu doby!). Limit `1` na port/MAC blokuje rozszerzenia prywatności i zrywa ruch wychodzący IPv6 — ustawiaj co najmniej `6–10` dla pojedynczego gniazda użytkownika.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie FHS `RA-Guard`, limitów cache NDP oraz diagnoza wycinania ICMPv6 PTB',
        objectives: [
          'Zweryfikować blokowanie fałszywych/fragmentowanych RA przez `RA-Guard` na portach hostowych przy przepuszczaniu RA routera na trunku `device-role router`.',
          'Potwierdzić odzyskanie działania PMTUD po dopuszczeniu `ICMPv6 Type 2`.'
        ],
        steps: [
          'Skonfiguruj `RAGUARD_HOST` (`device-role host`) na portach dostępowych i `RAGUARD_ROUTER_UPLINK` (`device-role router`) na `Po1`.',
          'Ustaw `ipv6 nd cache interface-limit 1024` na `Vlan120` i sprawdź `show ipv6 nd raguard policy`.',
          'Zasymuluj zwężenie tunelu `1400B` z blokowaniem vs dopuszczeniem `packet-too-big` w `ACL_WAN_EDGE_IN` i porównaj statystyki `show ipv6 traffic`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 14. rt-fhrp-hsrp-vrrp-glbp
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-fhrp-hsrp-vrrp-glbp',
    {
      title: 'Інженерія FHRP: відстеження обʼєктів HSRPv2, VRRPv3 і GLBP, затримка витіснення та субсекундна звʼязка з BFD',
      designBrief:
        'Проєктуйте передбачуване перемикання шлюзу за замовчуванням на корпоративних SVI і WAN-маршрутизаторах — порівнюючи HSRPv2, VRRPv3 (IPv4/IPv6) і GLBP поруч із булевим Object Tracking, `preempt delay minimum` і звʼязкою BFD.',
      overview:
        'Протоколи резервування першого переходу (FHRP) захищають клієнтські L2 VLAN від відмови єдиного шлюзу, але необачні типові параметри створюють багатомукундні чорні діри, подвійних Active (`split-brain`) або хронічну асиметрію маршрутів. Вибір між пропрієтарним Cisco `HSRPv2` (UDP `1985`, `224.0.0.102`), мультивендорним `VRRPv3` (RFC 5798, IP proto `112`, єдиний для IPv4+IPv6) та застарілим `GLBP` (`AVG`/`AVF` — не підтримується на сучасних SVI Catalyst SVL/EVPN!) потребує точного знання платформи. Не менш критично: поєднання булевого `track` аплінку з `preempt delay minimum` не дає маршрутизатору після рестарту перехопити VIP до завершення збіжності OSPF/BGP, а `standby bfd` скорочує перемикання з 10 секунд до частки секунди.',
      keyConcepts: [
        {
          term: 'Механіка та віртуальні MAC у HSRPv2 проти VRRPv3 проти GLBP',
          detail:
            '`HSRPv2` (`standby version 2`) розширює групи до `0–4095`, розділяє IPv4 (`224.0.0.102`) та IPv6 (`FF02::66`), і використовує vMAC `0000.0c9f.fxxx` (`IPv4`) / `0005.73a0.0xxx` (`IPv6`). `VRRPv3` (`fhrp version vrrp v3`) застосовує стандартний IP proto `112` (`224.0.0.18` / `FF02::12`), єдину підтримку IPv4+IPv6 і vMAC `0000.5e00.01xx`/`02xx` (дозволяючи використовувати реальний IP інтерфейсу як VIP із пріоритетом `255`). `GLBP` обирає одного AVG, який роздає до 4 vMAC AVF (`0007.b400.xxyy`) у відповідях ARP.'
        },
        {
          term: 'Булеве відстеження обʼєктів (`track ... list boolean and/or`)',
          detail:
            'Відстеження лише одного фізичного аплінку (`track 1 interface Te1/0/1 line-protocol`) хибно спрацьовує, якщо комутатор має два аплінки (падає при втраті лише 1-го!), або не помічає програмного збою оператора за фізичного `up/up`. Обʼєднуйте два аплінки у `track 10 list boolean or` (залишається UP, доки живий ХОЧА Б ОДИН аплінк!) або поєднуйте `ip route ... reachability` + `ip sla` перед зменшенням пріоритету HSRP/VRRP.'
        },
        {
          term: '`preempt delay minimum 60–180` (запобігання чорним дірам після перезавантаження)',
          detail:
            'Типово HSRP вимикає `preempt`, тоді як VRRP вмикає `preempt` одразу! Активація `preempt` без `delay minimum` змушує основний шлюз після перезавантаження забрати VIP назад **через 3 секунди** після підняття SVI — на `20–45 секунд` РАНІШЕ, ніж OSPF/BGP синхронізують сусідів і заповнять FIB, влаштовуючи чорну діру всьому VLAN! Завжди прописуйте `preempt delay minimum 60` (або `120–180` для повної таблиці BGP).'
        },
        {
          term: 'Субсекундна звʼязка FHRP із BFD (`standby bfd`) проти агресивних Hello',
          detail:
            'Зниження таймерів HSRP до `msec 200` / hold `msec 600` створює потужне навантаження переривань CPU на десятках VLAN і викликає хибні перемикання при піках CPU супервізора. Натомість лишайте спокійні таймери HSRP (`1s / 3s` або `3s / 10s`) і підключайте `standby bfd` (одна спільна апаратна сесія BFD між парою комутаторів!), щоб `150ms` відмова BFD миттєво перемикала всі привʼязані SVI.'
        },
        {
          term: 'Вирівнювання зі STP Root і заміна FHRP на SVL / Anycast у Catalyst 9000',
          detail:
            'У класичній парі L2-розподілу ЗАВЖДИ ставте STP Root Bridge і HSRP/VRRP Active на один і той самий комутатор, щоб висхідний трафік не перетинав міжкомутаторний L2-транк даремно. Водночас на **Catalyst 9500/9600 StackWise Virtual (`SVL`)** або **EVPN VXLAN** потреба у FHRP зникає повністю — працює єдиний активний SVL SVI або Distributed Anycast Gateway!'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте однаковий номер версії FHRP (`standby version 2` або `fhrp version vrrp v3`) і групи на обох шлюзах, закріпіть STP Root на комутаторі HSRP/VRRP Active (`spanning-tree vlan <x> root primary`) і переконайтеся в роботі `bfd` на транзитному L2/L3 лінку до ввімкнення `standby bfd`.',
        'Обмеження платформи: Catalyst 9200/9300/9500 підтримують HSRPv2 і VRRPv3 нативно; **GLBP не підтримується на L2/SVI-комутаторах Catalyst 9000** (це функція маршрутизаторів/WAN IOS-XE на кшталт Cat8K/ASR1K) і погано сумісна з багатьма HA-кластерами фаєрволів та port-security через кілька MAC AVF в одному VLAN. Також памʼятайте про ліміт груп HSRPv1 `0–255` проти `0–4095` у HSRPv2.',
        'Попередження про операційний ризик: використання `preempt` із `delay minimum 0` на межі WAN BGP гарантовано спричиняє паузу втрати пакетів після кожного ребуту маршрутизатора, доки BGP завантажує префікси. А пропуск `224.0.0.102`/`224.0.0.18` у транках чи VACL створює `split-brain` із двома Active VIP!',
        'Детермінований відкат: збережіть `show standby brief` / `show vrrp brief` і `show track`. Помилковий обʼєкт трекінгу або BFD-звʼязку знімайте через `no standby <grp> track <id>` чи `no standby bfd` — залишаючи вцілілий шлюз у ролі Active до стабілізації площини керування.'
      ],
      cliTitles: [
        'Dual-Stack HSRPv2 з булевим Object Tracking, Preempt Delay і звʼязкою BFD',
        'Мультивендорний варіант VRRPv3 та верифікація FHRP/Track/BFD'
      ],
      expected:
        'Simulated evidence: `show standby brief` підтверджує `Vl120` Групу `120` (`HSRPv2` IPv4 + IPv6) Active локально з `priority 110`, прапором `P` (`preempt delay minimum 90`) та Standby-сусідом `10.120.0.3`, тоді як `show track 10` звітує `List boolean or` у стані `Up` на обох аплінках ядра.',
      comparisonTable: {
        title: 'Архітектурне порівняння HSRPv2, VRRPv3 та GLBP',
        headers: ['Параметр', 'HSRPv2', 'VRRPv3 (`RFC 5798`)', 'GLBP'],
        rows: [
          ['Підтримка вендорів', 'Пропрієтарний Cisco', 'Відкритий мультивендорний стандарт', 'Пропрієтарний Cisco (спадкові WAN-роутери)'],
          ['Транспорт і мультикаст', 'UDP `1985` (`224.0.0.102`/`FF02::66`)', 'IP Proto `112` (`224.0.0.18`/`FF02::12`)', 'UDP `3222` (`224.0.0.102`)'],
          ['Діапазон номерів груп', '`0–4095` (відповідає VLAN ID 802.1Q)', '`1–255` (на кожне адресне сімейство)', '`0–1023`'],
          ['Типове витіснення (Preempt)', 'Вимкнене (вмикати лише з `delay`)', 'Увімкнене типово (додавайте `delay`!)', 'Вимкнене для AVG; увімкнене для AVF'],
          ['Балансування Active/Active', 'Потребує парних/непарних груп на VLAN', 'Потребує парних/непарних груп на VLAN', 'Одна група AVG+4x AVF (не на Catalyst 9K SVI)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після заміни чи перезавантаження основного комутатора розподілу `Dist-Core1` вузли VLAN 120 втрачають звʼязок із WAN/ЦОД на `45 секунд` одразу після завершення старту `Dist-Core1`',
          causes: [
            '`standby 120 preempt` (або типовий preempt VRRP) мав нульовий `delay minimum`, тому `Dist-Core1` перехопив роль HSRP Active у ту саму секунду, коли піднявся `Vlan120` — за 45 секунд до того, як OSPF/BGP відновили маршрути апстріму!'
          ],
          resolution: [
            'Пропишіть `standby 120 preempt delay minimum 90` (чи `vrrp ... preempt delay minimum 90`) на всіх групах FHRP, вибираючи затримку більшою за повну збіжність IGP+BGP FIB.'
          ]
        },
        {
          symptom:
            'І `Dist-Core1`, і `Dist-Core2` одночасно показують `State: Active` на `Vlan120`, спричиняючи флепінг MAC і зникнення дзвінків',
          causes: [
            'Невідповідність `switchport trunk allowed vlan` (відсутній `120`), блокування STP чи фільтрація VACL/port-ACL зарізала `224.0.0.102` (`UDP 1985`) / `224.0.0.18` (`proto 112`) між сусідами.',
            'Або один сусід працював на HSRPv1 (`224.0.0.2`), а інший — на HSRPv2 (`224.0.0.102`).'
          ],
          resolution: [
            'Перевірте наскрізність VLAN 120 на міжкомутаторному port-channel (`show interfaces trunk`) та ідентичність `standby version 2` і ключів автентифікації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому типова конфігурація `vrrp` preemption або `standby preempt` без `delay minimum` створює 30–60-секундний простій щоразу, коли основний маршрутизатор ядра повертається після перезавантаження?',
          a: 'Інтерфейси (`Vlan120`) піднімаються при завантаженні миттєво, ще до того як демони маршрутизації (`OSPF`/`BGP`) встановлять сусідство і запишуть маршрути у CEF FIB. Без `preempt delay minimum` маршрутизатор, що щойно завантажився, одразу відбирає Virtual IP у здорового резервного сусіда й створює чорну діру для пакетів, доки триває збіжність IGP/BGP. `preempt delay minimum 90` утримує його у Standby до повної готовності маршрутизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженер має використовувати `track 10 list boolean or` над двома аплінками ядра (`Te1/0/1`, `Te1/0/2`) замість зменшення пріоритету HSRP на `25` при падінні одного лише `Te1/0/1`?',
          a: 'Якщо `Dist-Core1` має два `10G` аплінки до ядра і падає лише `Te1/0/1`, `Dist-Core1` УСЕ ЩЕ має 100% справну маршрутизацію через `Te1/0/2`! Зменшення пріоритету від втрати одного лінку провокує зайве перемикання HSRP на `Dist-Core2` — рвучи потоки або відриваючи HSRP Active від STP Root Bridge без потреби. `list boolean or` знижує пріоритет ТІЛЬКИ за одночасного падіння **обох** аплінків.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте звʼязку HSRP через `standby bfd` із прямим зменшенням hello/hold таймерів HSRP до `msec 250 / msec 750` на 80 SVI комутатора Catalyst 9500.',
          a: 'Агресивні `250 ms` таймери HSRP на 80 SVI генерують `320` мультикастних hello на секунду через програмний CPU (`CoPP`), навантажуючи процесор і викликаючи хибні split-brain під час SNMP-опитувань чи оновлень. `standby bfd` запускає єдину легку апаратно-розвантажену сесію BFD на L2/L3-інтерконекті між парою комутаторів — забезпечуючи детерміноване `150 ms` перемикання всіх 80 SVI одразу майже без навантаження на CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому протокол GLBP здебільшого не використовують у сучасних кампусних ядрах Catalyst 9000 та EVPN-фабриках, попри балансування Active/Active у межах однієї групи?',
          a: 'L2/SVI-комутатори Catalyst 9000 не підтримують GLBP на користь `HSRPv2`/`VRRPv3`, StackWise Virtual (`SVL`) або EVPN Distributed Anycast Gateway. Окрім того, циклічна роздача різних віртуальних MAC AVF у відповідях ARP ускладнює відстеження NAC/port-security, ламає перевірку зворотного шляху на фаєрволах при асиметрії та не балансує трафік, коли клієнти кешують один ARP або працюють через L3.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування HSRPv2 з булевим Object Tracking, Preempt Delay та BFD',
        objectives: [
          'Переконатися, що `track list boolean or` блокує зайве перемикання при падінні одного з двох аплінків.',
          'Перевірити утримання `preempt delay minimum` і субсекундний тригер `standby bfd`.'
        ],
        steps: [
          'Налаштуйте `HSRPv2` Групу `120` із `priority 110`, `preempt delay minimum 90`, `track 10 decrement 25` та `standby bfd`.',
          'Вимкніть лише `Te1/0/1` і переконайтеся, що `show track 10` лишається `Up`, а HSRP не мігрує.',
          'Вимкніть також `Te1/0/2` (`track 10` -> `Down`) та перевірте миттєве падіння пріоритету (`110 -> 85`) і чисте перемикання на Standby.'
        ]
      }
    },
    {
      title: 'Inżynieria FHRP: HSRPv2, VRRPv3 i GLBP — śledzenie obiektów, opóźnienie wywłaszczania i sprzężenie z BFD',
      designBrief:
        'Projektuj przewidywalne przełączanie bramy domyślnej na SVI i routerach brzegowych WAN — porównując HSRPv2, VRRPv3 (IPv4/IPv6) i GLBP obok logicznego Object Tracking, `preempt delay minimum` oraz sprzężenia z BFD.',
      overview:
        'Protokoły redundancji pierwszego przeskoku (FHRP) chronią sieci VLAN warstwy 2 przed awarią bramy, jednak nieostrożne ustawienia domyślne prowadzą do wielosekundowych czarnych dziur, rozdwojenia ról Active (`split-brain`) lub asymetrycznego routingu. Wybór między zastrzeżonym `HSRPv2` (UDP `1985`, `224.0.0.102`), wielodostawcowym `VRRPv3` (RFC 5798, IP proto `112`, wspólny dla IPv4+IPv6) a starszym `GLBP` (`AVG`/`AVF` — nieobsługiwanym na nowoczesnych SVI Catalyst SVL/EVPN!) wymaga znajomości ograniczeń platformy. Równie kluczowe jest łączenie śledzenia uplinków `track` z `preempt delay minimum` (chroniącym przed przedwczesnym powrotem bramy przed zbieżnością OSPF/BGP) oraz `standby bfd` skracającym przełączenie z 10 s do ułamka sekundy.',
      keyConcepts: [
        {
          term: 'Mechanika i wirtualne adresy MAC w HSRPv2 vs VRRPv3 vs GLBP',
          detail:
            '`HSRPv2` (`standby version 2`) rozszerza grupy do `0–4095`, rozdziela IPv4 (`224.0.0.102`) i IPv6 (`FF02::66`) i używa vMAC `0000.0c9f.fxxx` (`IPv4`) / `0005.73a0.0xxx` (`IPv6`). `VRRPv3` (`fhrp version vrrp v3`) działa na IP proto `112` (`224.0.0.18` / `FF02::12`), obsługuje spójnie IPv4+IPv6 i vMAC `0000.5e00.01xx`/`02xx` (pozwalając użyć realnego IP interfejsu jako VIP z priorytetem `255`). `GLBP` wybiera jednego AVG rozdzielającego do 4 vMAC AVF (`0007.b400.xxyy`) w odpowiedziach ARP.'
        },
        {
          term: 'Logiczne śledzenie obiektów (`track ... list boolean and/or`)',
          detail:
            'Śledzenie pojedynczego uplinku (`track 1 interface Te1/0/1 line-protocol`) zawodzi, gdy przełącznik ma dwa uplinki (przełącza już przy awarii jednego!) lub nie wykrywa miękkich awarii po stronie operatora przy aktywnej nośnej `up/up`. Zestawiaj pary uplinków w `track 10 list boolean or` (pozostaje UP, dopóki działa KTÓRYKOLWIEK uplink!) lub łącz `ip route ... reachability` + `ip sla` przed obniżeniem priorytetu.'
        },
        {
          term: '`preempt delay minimum 60–180` (ochrona przed czarną dziurą po restarcie)',
          detail:
            'Domyślnie HSRP ma wyłączone `preempt`, natomiast VRRP ma `preempt` włączone natychmiast! Włączenie `preempt` bez `delay minimum` sprawia, że wracający po restarcie router przejmuje VIP **3 sekundy** po podniesieniu SVI — czyli na `20–45 sekund` ZANIM OSPF/BGP odbudują sąsiedztwa i wpiszą trasy do FIB, tworząc czarną dziurę w całym VLAN-ie! Zawsze stosuj `preempt delay minimum 60` (lub `120–180` dla pełnej tablicy BGP).'
        },
        {
          term: 'Subsekundowe sprzężenie FHRP z BFD (`standby bfd`) vs krótkie Hello',
          detail:
            'Skracanie timerów HSRP do `msec 200` / hold `msec 600` generuje lawinę przerwań CPU w kilkudziesięciu VLAN-ach i powoduje fałszywe przełączenia przy skokach obciążenia nadzorcy. Zamiast tego zachowaj spokojne timery HSRP (`1s / 3s` lub `3s / 10s`) i włącz `standby bfd` (jedna współdzielona sesja BFD między parą przełączników!), aby `150ms` wykrycie BFD błyskawicznie przełączyło wszystkie powiązane SVI.'
        },
        {
          term: 'Wyrównanie ze STP Root i zastąpienie FHRP przez SVL / Anycast w Catalyst 9000',
          detail:
            'W klasycznych parach dystrybucyjnych L2 ZAWSZE utrzymuj STP Root Bridge i HSRP/VRRP Active na dokładnie tym samym przełączniku, by ruch wychodzący nie krążył zbędnie po trunku między przełącznikami. Natomiast na **Catalyst 9500/9600 StackWise Virtual (`SVL`)** i w **EVPN VXLAN** eliminujesz FHRP całkowicie na rzecz pojedynczego aktywnego SVL SVI lub Distributed Anycast Gateway!'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zweryfikuj identyczną wersję FHRP (`standby version 2` lub `fhrp version vrrp v3`) i numery grup na obu bramach, przypnij STP Root do przełącznika HSRP/VRRP Active (`spanning-tree vlan <x> root primary`) i upewnij się, że `bfd` działa na wspólnym łączu L2/L3 przed aktywacją `standby bfd`.',
        'Ograniczenia platformy: Catalyst 9200/9300/9500 obsługują natywnie HSRPv2 i VRRPv3; **GLBP nie jest obsługiwany na przełącznikach L2/SVI Catalyst 9000** (funkcja platform routerowych/WAN jak Cat8K/ASR1K) i koliduje z wieloma klastrowymi firewallami oraz port-security przez rozdawanie wielu vMAC AVF. Pamiętaj też o limicie grup HSRPv1 `0–255` vs `0–4095` w HSRPv2.',
        'Ostrzeżenie o ryzyku operacyjnym: użycie `preempt` z `delay minimum 0` na brzegowym routerze BGP powoduje przerwę w transmisji przy każdym restarcie, dopóki BGP nie załaduje prefiksów. Z kolei wycięcie multicastów `224.0.0.102`/`224.0.0.18` na trunku albo w VACL tworzy stan `split-brain` z dwoma aktywnymi VIP-ami!',
        'Deterministyczny rollback: zapisz `show standby brief` / `show vrrp brief` i `show track`. Wycofuj błędny obiekt śledzenia lub powiązanie BFD przez `no standby <grp> track <id>` lub `no standby bfd`, pozostawiając ocalałą bramę aktywną aż do ustabilizowania płaszczyzny sterowania.'
      ],
      cliTitles: [
        'Dual-Stack HSRPv2 ze śledzeniem logicznym, Preempt Delay oraz sprzężeniem BFD',
        'Wielodostawcowa alternatywa VRRPv3 oraz weryfikacja FHRP, Track i BFD'
      ],
      expected:
        'Simulated evidence: `show standby brief` potwierdza, że `Vl120` Grupa `120` (`HSRPv2` IPv4 + IPv6) jest Active lokalnie z `priority 110`, flagą `P` (`preempt delay minimum 90`) i zapasowym `10.120.0.3`, podczas gdy `show track 10` raportuje `List boolean or` w stanie `Up` na obu uplinkach rdzeniowych.',
      comparisonTable: {
        title: 'Porównanie architektoniczne HSRPv2 vs VRRPv3 vs GLBP',
        headers: ['Cecha', 'HSRPv2', 'VRRPv3 (`RFC 5798`)', 'GLBP'],
        rows: [
          ['Wsparcie producentów', 'Własnościowy Cisco', 'Otwarty standard wielodostawcowy', 'Własnościowy Cisco (starsze routery WAN)'],
          ['Transport i multicast', 'UDP `1985` (`224.0.0.102`/`FF02::66`)', 'IP Proto `112` (`224.0.0.18`/`FF02::12`)', 'UDP `3222` (`224.0.0.102`)'],
          ['Zakres numerów grup', '`0–4095` (spójny z VLAN ID 802.1Q)', '`1–255` (na rodzinę adresową)', '`0–1023`'],
          ['Domyślne wywłaszczanie', 'Wyłączone (włączaj wyłącznie z `delay`)', 'Włączone domyślnie (dodaj `delay`!)', 'Wyłączone na AVG; włączone na AVF'],
          ['Równoważenie Active/Active', 'Wymaga podziału parzystych/nieparzystych VLAN', 'Wymaga podziału parzystych/nieparzystych VLAN', 'Jedna grupa AVG+4x AVF (brak na Catalyst 9K SVI)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po wymianie lub restarcie głównego przełącznika dystrybucyjnego `Dist-Core1` stacje w VLAN 120 tracą łączność z WAN/DC na `45 sekund` natychmiast po zakończeniu bootowania `Dist-Core1`',
          causes: [
            '`standby 120 preempt` (lub domyślny preempt w VRRP) nie miał ustawionego `delay minimum`, więc `Dist-Core1` odebrał rolę HSRP Active w chwili podniesienia `Vlan120` — 45 sekund zanim OSPF/BGP odbudowały trasy w górę sieci!'
          ],
          resolution: [
            'Dodaj `standby 120 preempt delay minimum 90` (lub `vrrp ... preempt delay minimum 90`) we wszystkich grupach FHRP, dobierając czas dłuższy od pełnej konwergencji IGP+BGP FIB.'
          ]
        },
        {
          symptom:
            'Zarówno `Dist-Core1`, jak i `Dist-Core2` pokazują jednocześnie `State: Active` dla `Vlan120`, wywołując migotanie MAC i zrywanie połączeń',
          causes: [
            'Niezgodna lista `switchport trunk allowed vlan` (brak `120`), blokada STP lub reguła VACL/port-ACL odcięła pakiety `224.0.0.102` (`UDP 1985`) / `224.0.0.18` (`proto 112`) między sąsiadami.',
            'Lub jeden przełącznik używał HSRPv1 (`224.0.0.2`), a drugi HSRPv2 (`224.0.0.102`).'
          ],
          resolution: [
            'Zweryfikuj ciągłość VLAN 120 na łączu między przełącznikami (`show interfaces trunk`) oraz spójność `standby version 2` i kluczy uwierzytelniania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie wywłaszczania `vrrp` (domyślne) lub `standby preempt` bez `delay minimum` powoduje 30–60-sekundowy zanik ruchu po każdym restarcie głównego routera rdzeniowego?',
          a: 'Interfejsy (`Vlan120`) podnoszą się podczas startu natychmiast, zanim jeszcze demony routingu (`OSPF`/`BGP`) zestawią sąsiedztwa i zapiszą trasy w CEF FIB. Bez `preempt delay minimum` podnoszący się główny router błyskawicznie odbiera Virtual IP zdrowemu sąsiadowi zapasowemu, po czym wrzuca wszystkie pakiety w czarną dziurę aż do zakończenia konwergencji IGP/BGP. Parametr `preempt delay minimum 90` zatrzymuje go w stanie Standby do pełnej gotowości tablicy tras.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynier powinien stosować `track 10 list boolean or` na dwóch uplinkach rdzeniowych (`Te1/0/1`, `Te1/0/2`) zamiast obniżania priorytetu HSRP o `25` po awarii samego `Te1/0/1`?',
          a: 'Jeśli `Dist-Core1` posiada dwa uplinki `10G` do rdzenia i padnie tylko `Te1/0/1`, to `Dist-Core1` WCIĄŻ dysponuje pełną ścieżką przez `Te1/0/2`! Obniżenie priorytetu przy awarii pojedynczego łącza wywołuje zbędne przełączenie HSRP na `Dist-Core2` — zrywając sesje lub rozdzielając HSRP Active od STP Root Bridge bez żadnego powodu. `list boolean or` obniża priorytet WYŁĄCZNIE po równoczesnej awarii **obu** uplinków.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj sprzężenie HSRP przez `standby bfd` z bezpośrednim skróceniem timerów hello/hold HSRP do `msec 250 / msec 750` na 80 interfejsach SVI przełącznika Catalyst 9500.',
          a: 'Agresywne timery `250 ms` na 80 interfejsach SVI generują `320` pakietów multicast hello na sekundę w programowym CPU (`CoPP`), obciążając procesor i powodując fałszywe split-brain podczas odpytywania SNMP lub obciążeń nadzorcy. `standby bfd` utrzymuje pojedynczą lekką sprzętową sesję BFD na łączu między parą przełączników — wyzwalając deterministyczne `150 ms` przełączenie wszystkich 80 powiązanych SVI jednocześnie przy minimalnym koszcie CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego protokół GLBP jest w praktyce unikany w nowoczesnych rdzeniach kampusowych Catalyst 9000 oraz sieciach EVPN mimo oferowania równoważenia Active/Active w pojedynczej grupie?',
          a: 'Przełączniki L2/SVI Catalyst 9000 pomijają GLBP na rzecz `HSRPv2`/`VRRPv3`, StackWise Virtual (`SVL`) lub EVPN Distributed Anycast Gateway. Ponadto karuzela ARP w GLBP przydzielająca różne wirtualne adresy MAC AVF komplikuje śledzenie NAC/port-security, psuje kontrolę ścieżki powrotnej na firewallach przy asymetrii i przestaje równoważyć ruch, gdy klienci pamiętają jeden wpis ARP lub komunikują się przez L3.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja HSRPv2 ze śledzeniem logicznym, Preempt Delay i BFD',
        objectives: [
          'Zweryfikować, że `track list boolean or` zapobiega zbędnemu przełączeniu po awarii pojedynczego uplinku.',
          'Sprawdzić wstrzymanie przez `preempt delay minimum` oraz subsekundowy wyzwalacz `standby bfd`.'
        ],
        steps: [
          'Skonfiguruj `HSRPv2` Grupę `120` z `priority 110`, `preempt delay minimum 90`, `track 10 decrement 25` i `standby bfd`.',
          'Wyłącz wyłącznie `Te1/0/1` i potwierdź, że `show track 10` pozostaje `Up`, a HSRP nadal jest Active lokalnie.',
          'Wyłącz również `Te1/0/2` (`track 10` -> `Down`), obserwując spadek priorytetu (`110 -> 85`) i czyste przełączenie na Standby.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 15. rt-bfd-async-echo-multihop
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-bfd-async-echo-multihop',
    {
      title: 'Поглиблений розбір BFD: режими Async проти Echo, математика `min_rx`/`multiplier`, Multihop eBGP BFD і придушення флепів',
      designBrief:
        'Будуйте детерміноване субсекундне виявлення збоїв лінків і пірів через Bidirectional Forwarding Detection (RFC 5880) — розрізняючи режими Async і Echo, узгодження `min_rx`, Multihop eBGP BFD та придушення флепів (dampening).',
      overview:
        'Коли два корпоративні маршрутизатори зʼєднані через L2-комутатор провайдера Metro-E, транспондер DWDM або медіаконвертер, обрив волокна за кілька кілометрів лишає локальний оптичний порт `up/up` — змушуючи BGP (180 с hold) чи OSPF (40 с dead) створювати чорну діру на десятки секунд. Bidirectional Forwarding Detection (`BFD`, RFC 5880) відокремлює швидкий контроль життєздатності від важких таймерів маршрутизації. Та інженери нерідко вмикають BFD наосліп, не знаючи, чому single-hop BFD в IOS-XE віддає перевагу режиму Echo (`UDP 3785`) над Asynchronous Control (`UDP 3784`), чому Multihop eBGP BFD не здатен працювати в Echo і як брудний оптичний конектор без BFD dampening провокує шторми IGP/BGP.',
      keyConcepts: [
        {
          term: 'Асинхронний режим BFD (`UDP 3784`) і формула віддаленого/локального `Detect Mult` (`RFC 5880 Sec 6.8.4`)',
          detail:
            'Згідно з **RFC 5880 Section 6.8.4**, вузол A передає з інтервалом `max(A.desired_min_tx, B.required_min_rx)` і виявляє відмову вузла B за **`B.DetectMult * max(A.required_min_rx, B.desired_min_tx)`** (за **`Detect Mult` віддаленого сусіда B**, а НЕ локальним!). Аналогічно B виявляє A за `A.DetectMult * max(B.required_min_rx, A.desired_min_tx)`. Наприклад, при `A(tx=100, rx=300, mult=3)` і `B(tx=200, rx=50, mult=5)` A фіксує відмову B за `5 * max(300, 200) = 1500 мс`, тоді як B фіксує A за `3 * max(50, 100) = 300 мс`. Важлива межа: це ЛИШЕ час виявлення відмови; повне відновлення трафіку включає також реакцію IGP/BGP/FHRP, перерахунок RIB, оновлення CEF/FIB і таймаути застосунків (`BFD != zero packet loss`), а в режимі `Echo` (`UDP 3785`) швидке зондування розвантажується окремо від Async Control.'
        },
        {
          term: 'Апаратна петля пересилання в режимі BFD Echo (`UDP 3785`)',
          detail:
            'Активний типово на однохопових інтерфейсах IOS-XE (`bfd echo`), **Echo Mode** шле пакети BFD Echo, адресовані *самому собі* (`src=local, dst=local`) поверх L2 MAC сусіда! Сусід розвертає Echo-пакет прямо у своєму **ASIC/QFP конвеєрі пересилання** без передавання на CPU площини керування — даючи змогу керуючим пакетам Async (`UDP 3784`) перейти в повільний режим `1000 мс`, тоді як апаратні Echo бʼють із кроком `50 мс x 3`.'
        },
        {
          term: 'Коли режим Echo ламається (вимоги `no bfd echo`)',
          detail:
            'Оскільки пакети Echo повертаються `src=local -> dst=local` крізь вхідний інтерфейс сусіда, **Echo Mode ОБОВʼЯЗКОВО вимикати** (`no bfd echo`), коли: (1) суворий **uRPF** (`ip verify unicast source reachable-via rx`) дропає пакети із самоадресою сусіда, (2) заблоковані або штормлять `ip redirects`, (3) трафік іде крізь тунелі GRE/IPsec/MPLS/WAN, або (4) працює **Multihop BFD** (`UDP 4784`).'
        },
        {
          term: 'Multihop eBGP BFD (`RFC 5883`, `UDP 4784`)',
          detail:
            'Коли сесія eBGP встановлюється між адресами `Loopback0` через проміжний фаєрвол або ISP (`ebgp-multihop 2`), звичайний single-hop BFD відмовляє (`TTL=255` GTSM). Налаштуйте `bfd-template multi-hop` із `bfd map <dst-prefix> <src-prefix> <template>` та `neighbor <ip> fall-over bfd multi-hop` — памʼятайте, що Multihop BFD ЗАВЖДИ працює суто в режимі Async (`UDP 4784`), тому тримайте консервативніші таймери (`150–300 мс x 3`) поверх багатокрокового WAN.'
        },
        {
          term: 'Придушення флепів BFD Dampening (`dampening half-life`) та нюанс C-Bit / ISSU',
          detail:
            'Брудний оптичний модуль, що блимає кожні 200 мс, змушує BFD десятки разів за хвилину рвати й відновлювати OSPF/BGP/FHRP, навантажуючи CPU. Команда `dampening half-life <sec> reuse <thresh> max-suppress <sec> suppress <thresh>` всередині `bfd-template` експоненціально утримує нестабільну сесію BFD вимкненою до стабілізації фізики. Також перевіряйте прапор **`C-bit` (`Control Plane Independent`)** при поєднанні BFD із Graceful Restart чи ISSU!'
        }
      ],
      architectureDetails: [
        'Передумови: дозвольте `UDP 3784` (single-hop Control), `UDP 3785` (Echo) і `UDP 4784` (multihop Control) у всіх інтерфейсних/CoPP ACL між пірами BFD (`src port 49152–65535 -> dst 3784/3785/4784`), переконайтеся в чистих оптичних рівнях (`DOM`) і перевірте, чи не блокує суворий `uRPF` режим Echo (`no bfd echo`).',
        'Обмеження платформи: Catalyst 9500/9300 UADP апаратно розвантажують BFD (`50 мс x 3` стабільно на виділених P2P-лінках), тоді як віртуальні маршрутизатори (C8000V/CSR) чи навантажені тунелі на CPU не втримають `50 мс` без хибних спрацювань — налаштовуйте WAN IPsec/віртуальний BFD на `300 мс x 3 = 900 мс` або `500 мс x 3 = 1500 мс`. Завжди перевіряйте ліміт кількості сесій BFD платформи (`~256–1000`).',
        'Попередження про операційний ризик: запуск `50 мс x 3` BFD поверх перевантаженого WAN-каналу БЕЗ гарантованого QoS для `CS6` (`CM_CTRL_SIGNAL`) або через спільну шину комутатора з мікросплесками CPU викликає катастрофічні хибні обриви маршрутизації під піковим трафіком! Ніколи не ставте `neighbor ... fall-over bfd` на BGP-пір без перевірки сумісності C-bit під час ISSU/NSF.',
        'Детермінований відкат: збережіть знімки `show bfd neighbors details` та `show bfd drops`. Якщо агресивні таймери BFD провокують хибні падіння під навантаженням або обслуговуванням, миттєво підвищте `interval min-tx / min-rx` у `bfd-template` (наприклад, `50 -> 300`) або точково зніміть `fall-over bfd` / `bfd all-interfaces` без розриву фізичних лінків.'
      ],
      cliTitles: [
        'Single-Hop BFD із Dampening + Multihop eBGP BFD (`UDP 4784`)',
        'Аудит стану сесій BFD, режиму Echo проти Async і узгоджених таймерів'
      ],
      expected:
        'Simulated evidence: `show bfd neighbors details` підтверджує `10.255.1.2` із `Session Host: Hardware` та `echo function with 50 ms interval` (поки керуючий Control `MinTxInt: 1000000` мкс = повільний режим `1000 мс`!), тоді як Multihop `198.51.100.2` (`MH`) працює у чистому Async `300 мс x 3 = 900 мс` без Echo для BGP.',
      comparisonTable: {
        title: 'Порівняння режимів та правил впровадження BFD',
        headers: ['Параметр BFD', 'Single-Hop Async (`no bfd echo`)', 'Single-Hop Echo (типово в IOS-XE)', 'Multihop BFD (`RFC 5883`)'],
        rows: [
          ['Порти UDP', '`UDP 3784`', '`UDP 3784` (`1s`) + `UDP 3785` (`50ms`)', '`UDP 4784`'],
          ['Навантаження CPU сусіда на `50ms`', 'Вище (керуючі пакети йдуть на CPU)', 'Мінімальне (Echo розвертається в ASIC сусіда)', 'Помірне (лише Async; тримайте `>= 150–300ms`)'],
          ['Сумісність із суворим uRPF', 'Сумісний', '**Відмовляє** (`src=self` дропає uRPF!)', 'Сумісний (лише Async)'],
          ['Робота поверх GRE / IPsec / WAN?', 'Так (`no bfd echo` рекомендовано)', 'Ні (вмикайте Async на тунелях)', 'Так (`bfd map` + `fall-over bfd multi-hop`)'],
          ['Перевіряє зависання Data Plane?', 'Лише площина керування', 'Тестує реальний ASIC Data Plane сусіда!', 'Наскрізний маршрутизований шлях']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Single-hop BFD-сесія (`10.255.1.2`) піднімається в `Up`, але падає кожні `150 мс` або відкочується до повільного виявлення одразу після ввімкнення `ip verify unicast source reachable-via rx` (суворий uRPF) чи граничного ACL',
          causes: [
            'У режимі IOS-XE Echo (`типово`) `10.255.1.1` шле пакети `UDP 3785` Echo із `Source IP = 10.255.1.1` і `Destination IP = 10.255.1.1` на MAC сусіда; суворий `uRPF` на сусіді бачить власну адресу `10.255.1.1`, що прибула ззовні, і дропає кожен Echo-пакет!'
          ],
          resolution: [
            'Явно вимкніть режим Echo на інтерфейсах із uRPF або тунелях командою `no bfd echo` на обох кінцях, перевівши сесію чисто в Asynchronous BFD (`UDP 3784`).'
          ]
        },
        {
          symptom:
            'BGP-сусід `198.51.100.2` у стані `Established`, але `show bfd neighbors` не показує жодної BFD-сесії для `198.51.100.2` попри налаштований `neighbor 198.51.100.2 fall-over bfd`',
          causes: [
            'Оскільки `198.51.100.2` — це багатокроковий Loopback-пір eBGP (`ebgp-multihop`), IOS-XE вимагає ОДНОЧАСНО `fall-over bfd multi-hop` І явної привʼязки `bfd map ipv4 <dst/32> <src/32> <mh-template>` — звичайний single-hop `fall-over bfd` ігнорує multihop-сесії!'
          ],
          resolution: [
            'Створіть `bfd-template multi-hop`, привʼяжіть `bfd map ipv4 <peer-lo/32> <local-lo/32> <template>` і змініть команду в BGP на `neighbor 198.51.100.2 fall-over bfd multi-hop`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show bfd neighbors details` на інтерфейсі IOS-XE з налаштованим `interval min-tx 50 min-rx 50 multiplier 3` показує `MinTxInt: 1000000` (1000 мс), але все одно виявляє відмову за `150 мс`?',
          a: 'Коли активний **BFD Echo Mode** (типово для однохопових Ethernet-інтерфейсів в IOS-XE), IOS-XE автоматично уповільнює керуючі пакети Async (`UDP 3784`) до `1000 мс` (`1000000 мкс`) для економії CPU, а швидкий моніторинг із кроком `50 мс` запускає в пакетах **Echo** `UDP 3785` (`echo function with 50 ms interval`), які повертаються прямо через апаратну площину пересилання сусіда.',
          difficulty: 'Principal'
        },
        {
          q: 'Як увімкнення суворого `uRPF` (`ip verify unicast source reachable-via rx`) або блокування ICMP Redirects у сусіда ламає BFD Echo Mode в IOS-XE — і як це виправити?',
          a: 'Пакети BFD Echo виходять із Router A з `Source IP = Router A` та `Destination IP = Router A` на L2 MAC-адресу Router B, щоб Router B завернув їх назад. Якщо Router B вмикає суворий `uRPF` або відхиляє пакети, адресовані назовні з самоадресою, Router B дропає кожен Echo-кадр і BFD зривається кожні `150 мс`. Команда `no bfd echo` переводить BFD чисто на Async `UDP 3784`, миттєво повертаючи сумісність із uRPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо Router A задає `min-tx 50 min-rx 50 multiplier 3`, а Router B задає `min-tx 200 min-rx 200 multiplier 5` (режим Async), який точний час виявлення відмови на Router A проти Router B — і як працює повністю асиметричний приклад?',
          a: 'За **RFC 5880 Section 6.8.4** кожна сторона оголошує піра Down за **`Detect Mult` віддаленого сусіда** (переданим у вхідних пакетах BFD): `Detection_A = B.DetectMult * max(A.required_min_rx, B.desired_min_tx)` і `Detection_B = A.DetectMult * max(B.required_min_rx, A.desired_min_tx)`. Отже, Router A виявить падіння Router B за **`5 * max(50, 200) = 1000 мс`**, а Router B виявить падіння Router A за **`3 * max(200, 50) = 600 мс`**. За асиметричних TX/RX (`A: tx=100, rx=300, mult=3`; `B: tx=200, rx=50, mult=5`) A виявляє B за `5 * 300 = 1500 мс`, а B виявляє A за `3 * 100 = 300 мс`. Час виявлення BFD — це ЛИШЕ детекція; реальне відновлення потоку включає реакцію протоколів, RIB, FIB/CEF та застосунку.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто вмикати BFD `dampening`, і яку операційну загрозу створює його відсутність на деградованому оптичному каналі?',
          a: 'Забруднений SFP або пошкоджене волокно можуть блимати кожні 300–500 мс — швидше за фізичний таймер `carrier-delay`, але постійно зриваючи та піднімаючи `150 ms` BFD. Без `bfd dampening` кожен перехід BFD вгору/вниз запускає шторм перерахунків OSPF SPF, BGP best-path і MPLS LDP. Dampening експоненціально затримує відновлення BFD після серії збоїв, доки фізика не стабілізується.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння апаратного Single-Hop Echo BFD, Multihop Async BFD та Dampening',
        objectives: [
          'Спостерігати поведінку `MinTxInt: 1000000` + `50 ms` Echo проти чистого Async після `no bfd echo`.',
          'Перевірити `bfd map` + `fall-over bfd multi-hop` для eBGP поверх Loopback.'
        ],
        steps: [
          'Налаштуйте `BFD_CORE_150MS` із dampening на `Te1/0/1` і перегляньте `show bfd neighbors details` (активний `echo function`).',
          'Тимчасово додайте `no bfd echo` та перегляньте зниження `MinTxInt` до `50000 us` (`50 ms` Async Mode).',
          'Підніміть Loopback eBGP через 2-кроковий маршрут із `bfd map ipv4` + `fall-over bfd multi-hop` і підтвердьте сесію `MH` у стані `Up`.'
        ]
      }
    },
    {
      title: 'Głęboka analiza BFD: tryb Async vs Echo, matematyka `min_rx`/`multiplier`, Multihop eBGP BFD i tłumienie flapów',
      designBrief:
        'Projektuj deterministyczne subsekundowe wykrywanie awarii łączy i sąsiadów za pomocą Bidirectional Forwarding Detection (RFC 5880) — rozróżniając tryb Async i Echo, negocjację `min_rx`, Multihop eBGP BFD oraz tłumienie niestabilności (dampening).',
      overview:
        'Gdy dwa routery korporacyjne łączą się przez przełącznik Metro-E operatora, transponder DWDM lub konwerter mediów, przerwanie światłowodu kilka kilometrów dalej zostawia lokalny port SFP w stanie `up/up` — skazując BGP (180 s hold) lub OSPF (40 s dead) na kilkudziesięciosekundowe czarne dziury. Bidirectional Forwarding Detection (`BFD`, RFC 5880) oddziela błyskawiczne sprawdzanie żywotności od ciężkich timerów protokołów routingu. Mimo to inżynierowie często wdrażają BFD na ślepo, nie wiedząc, czemu single-hop BFD w IOS-XE preferuje tryb Echo (`UDP 3785`) nad Asynchronous Control (`UDP 3784`), czemu Multihop eBGP BFD nie działa w Echo oraz jak zabrudzony światłowód bez BFD dampening wywołuje burze OSPF/BGP.',
      keyConcepts: [
        {
          term: 'Tryb asynchroniczny BFD (`UDP 3784`) i formuła zdalnego/lokalnego `Detect Mult` (`RFC 5880 Sec 6.8.4`)',
          detail:
            'Zgodnie z **RFC 5880 Section 6.8.4** router A nadaje co `max(A.desired_min_tx, B.required_min_rx)` i wykrywa awarię B po czasie **`B.DetectMult * max(A.required_min_rx, B.desired_min_tx)`** (używając mnożnika **`Detect Mult` partnera B**, a NIE własnego!). Analogicznie B wykrywa A po `A.DetectMult * max(B.required_min_rx, A.desired_min_tx)`. Przykład: gdy `A(tx=100, rx=300, mult=3)` i `B(tx=200, rx=50, mult=5)`, A wykrywa awarię B w `5 * max(300, 200) = 1500 ms`, a B wykrywa A w `3 * max(50, 100) = 300 ms`. Krytyczna granica: jest to WYŁĄCZNIE czas detekcji — pełne przywrócenie ruchu zależy dodatkowo od reakcji IGP/BGP/FHRP, przeliczenia RIB, aktualizacji FIB/CEF oraz aplikacji (`BFD != zero packet loss`), a tryb `Echo` (`UDP 3785`) odciąża Async Control osobno.'
        },
        {
          term: 'Sprzętowa pętla przekazywania w trybie BFD Echo (`UDP 3785`)',
          detail:
            'Domyślnie aktywny na jednohopowych interfejsach IOS-XE (`bfd echo`), **Echo Mode** wysyła pakiety BFD Echo zaadresowane do *samego siebie* (`src=local, dst=local`) przez MAC sąsiada! Sąsiad zawraca pakiet Echo wprost w swojej **płaszczyźnie przekazywania ASIC/QFP** bez kierowania do CPU płaszczyzny sterowania — pozwalając pakietom Async (`UDP 3784`) zwolnić do spokojnego `1000 ms`, podczas gdy sprzętowe Echo biją z interwałem `50 ms x 3`.'
        },
        {
          term: 'Kiedy tryb Echo zawodzi (wymóg `no bfd echo`)',
          detail:
            'Ponieważ pakiety Echo wracają jako `src=local -> dst=local` przez interfejs wejściowy sąsiada, **Echo Mode MUSI być wyłączony** (`no bfd echo`), gdy: (1) ścisły **uRPF** (`ip verify unicast source reachable-via rx`) odrzuca pakiety przychodzące z własnym IP nadawcy, (2) blokowane są lub generują burze `ip redirects`, (3) ruch idzie przez tunele GRE/IPsec/MPLS/WAN lub (4) działa **Multihop BFD** (`UDP 4784`).'
        },
        {
          term: 'Multihop eBGP BFD (`RFC 5883`, `UDP 4784`)',
          detail:
            'Gdy sesja eBGP zestawiana jest między adresami `Loopback0` przez zaporę lub sieć pośrednią (`ebgp-multihop 2`), klasyczny single-hop BFD zawodzi (kontrola `TTL=255` GTSM). Skonfiguruj `bfd-template multi-hop` z `bfd map <dst-prefix> <src-prefix> <template>` oraz `neighbor <ip> fall-over bfd multi-hop` — pamiętając, że Multihop BFD ZAWSZE używa czystego trybu Async (`UDP 4784`), więc dobieraj ostrożniejsze timery (`150–300 ms x 3`) przez WAN.'
        },
        {
          term: 'Tłumienie flapów BFD Dampening (`dampening half-life`) i niuans C-Bit / ISSU',
          detail:
            'Niestabilny moduł optyczny migoczący co 200 ms zmusza BFD do zrywania i podnoszenia OSPF/BGP/FHRP kilkadziesiąt razy na minutę, wysycając CPU. Instrukcja `dampening half-life <sec> reuse <thresh> max-suppress <sec> suppress <thresh>` w `bfd-template` wykładniczo wstrzymuje niestabilną sesję BFD aż do ustabilizowania warstwy fizycznej. Zawsze sprawdzaj też bit **`C-bit` (`Control Plane Independent`)**, łącząc BFD z Graceful Restart lub ISSU!'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przepuść `UDP 3784` (single-hop Control), `UDP 3785` (Echo) i `UDP 4784` (multihop Control) na listach ACL interfejsów i CoPP między sąsiadami BFD (`src port 49152–65535 -> dst 3784/3785/4784`), sprawdź parametry optyki (`DOM`) i zweryfikuj, czy ścisły `uRPF` nie wymusza `no bfd echo`.',
        'Ograniczenia platformy: Catalyst 9500/9300 UADP sprzętowo odciąża BFD (`50 ms x 3` niezawodne na dedykowanych łączach P2P), podczas gdy routery wirtualne (C8000V/CSR) czy gęste tunele CPU nie utrzymają `50 ms` bez fałszywych alarmów — dla WAN IPsec/VM ustawiaj `300 ms x 3 = 900 ms` lub `500 ms x 3 = 1500 ms`. Kontroluj maksymalną liczbę sesji BFD (`~256–1000` zależnie od SKU/licencji).',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie BFD `50 ms x 3` na przeciążonym łączu WAN BEZ ochrony QoS dla `CS6` (`CM_CTRL_SIGNAL`) lub przez magistralę z mikroimpulsami CPU wywołuje katastrofalne fałszywe rozłączenia routingu pod dużym ruchem! Nie łącz `neighbor ... fall-over bfd` z sesją BGP bez sprawdzenia wsparcia C-bit podczas ISSU/NSF.',
        'Deterministyczny rollback: zachowaj zrzuty `show bfd neighbors details` oraz `show bfd drops`. Gdy agresywne timery BFD powodują fałszywe zrywania w godzinach szczytu lub pracach serwisowych, natychmiast zwiększ `interval min-tx / min-rx` w `bfd-template` (np. `50 -> 300`) lub selektywnie zdejmij `fall-over bfd` / `bfd all-interfaces` bez rozłączania portów fizycznych.'
      ],
      cliTitles: [
        'Single-Hop BFD z Dampening oraz Multihop eBGP BFD (`UDP 4784`)',
        'Audyt stanu sesji BFD, trybu Echo vs Async i wynegocjowanych timerów'
      ],
      expected:
        'Simulated evidence: `show bfd neighbors details` potwierdza sąsiada `10.255.1.2` działającego jako `Session Host: Hardware` z `echo function with 50 ms interval` (gdy pakiety sterujące Control `MinTxInt: 1000000` us pracują wolno co `1000 ms`!), podczas gdy Multihop `198.51.100.2` (`MH`) używa czystego Async `300 ms x 3 = 900 ms` bez Echo dla BGP.',
      comparisonTable: {
        title: 'Porównanie trybów i zasad wdrażania BFD',
        headers: ['Cecha BFD', 'Single-Hop Async (`no bfd echo`)', 'Single-Hop Echo (domyślne w IOS-XE)', 'Multihop BFD (`RFC 5883`)'],
        rows: [
          ['Porty UDP', '`UDP 3784`', '`UDP 3784` (`1s`) + `UDP 3785` (`50ms`)', '`UDP 4784`'],
          ['Obciążenie CPU sąsiada przy `50ms`', 'Wyższe (pakiety sterujące trafiają na CPU)', 'Minimalne (Echo zawracane w ASIC sąsiada)', 'Umiarkowane (tylko Async; stosuj `>= 150–300ms`)'],
          ['Zgodność ze ścisłym uRPF', 'Zgodny', '**Zawodzi** (`src=self` odrzucane przez uRPF!)', 'Zgodny (tylko Async)'],
          ['Praca przez GRE / IPsec / WAN?', 'Tak (zalecane `no bfd echo`)', 'Nie (wymuś Async w tunelach)', 'Tak (`bfd map` + `fall-over bfd multi-hop`)'],
          ['Wykrywa zawieszenie Data Plane?', 'Tylko płaszczyzna sterowania', 'Bada rzeczywisty układ przekazywania ASIC sąsiada!', 'Pełna trasa routowana end-to-end']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Sesja single-hop BFD (`10.255.1.2`) podnosi się do `Up`, lecz natychmiast zrywa co `150 ms` lub spada do wolnego wykrywania tuż po włączeniu `ip verify unicast source reachable-via rx` (ścisły uRPF) lub ACL brzegowej',
          causes: [
            'W trybie IOS-XE Echo (`domyślnie`) router `10.255.1.1` wysyła pakiety `UDP 3785` Echo z `Source IP = 10.255.1.1` i `Destination IP = 10.255.1.1` na MAC sąsiada; ścisły `uRPF` u sąsiada widzi obcy ruch z własnym adresem źródłowym `10.255.1.1` i wyrzuca każdy pakiet Echo!'
          ],
          resolution: [
            'Wyłącz jawnie tryb Echo na interfejsach chronionych przez uRPF lub tunelach za pomocą `no bfd echo` na obu końcach, wymuszając czysty tryb Asynchronous BFD (`UDP 3784`).'
          ]
        },
        {
          symptom:
            'Sąsiad BGP `198.51.100.2` jest `Established`, jednak `show bfd neighbors` nie wykazuje żadnej sesji BFD dla `198.51.100.2` mimo skonfigurowanego `neighbor 198.51.100.2 fall-over bfd`',
          causes: [
            'Ponieważ `198.51.100.2` to wieloskokowy sąsiad eBGP przez Loopback (`ebgp-multihop`), IOS-XE wymaga JEDNOCZEŚNIE `fall-over bfd multi-hop` ORAZ jawnego powiązania `bfd map ipv4 <dst/32> <src/32> <mh-template>` — zwykłe single-hop `fall-over bfd` pomija sesje wieloskokowe!'
          ],
          resolution: [
            'Zdefiniuj `bfd-template multi-hop`, powiąż `bfd map ipv4 <peer-lo/32> <local-lo/32> <template>` i zmień komendę BGP na `neighbor 198.51.100.2 fall-over bfd multi-hop`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show bfd neighbors details` na interfejsie IOS-XE z ustawionym `interval min-tx 50 min-rx 50 multiplier 3` wyświetla `MinTxInt: 1000000` (1000 ms), a mimo to wykrywa awarie w `150 ms`?',
          a: 'Gdy aktywny jest **BFD Echo Mode** (domyślny na jednohopowych interfejsach Ethernet w IOS-XE), IOS-XE celowo cofa pakiety sterujące Async (`UDP 3784`) do `1000 ms` (`1000000 us`) dla odciążenia CPU i uruchamia szybkie sprawdzanie co `50 ms` w pakietach **Echo** `UDP 3785` (`echo function with 50 ms interval`), które zawracają sprzętowo w płaszczyźnie przekazywania sąsiada.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób włączenie ścisłego `uRPF` (`ip verify unicast source reachable-via rx`) lub blokowanie ICMP Redirects na sąsiednim routerze psuje BFD Echo Mode w IOS-XE — i jak to naprawić?',
          a: 'Pakiety BFD Echo opuszczają Router A z `Source IP = Router A` oraz `Destination IP = Router A` skierowane na adres MAC Routera B, aby Router B natychmiast je zawrócił. Jeśli Router B ma włączony ścisły `uRPF` lub regułę bezpieczeństwa odrzucającą pakiety z adresem własnego sąsiada do siebie samego, Router B wyrzuci każdą ramkę Echo i BFD zerwie się co `150 ms`. Komenda `no bfd echo` przełącza BFD wyłącznie na Async `UDP 3784`, rozwiązując konflikt uRPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli Router A ma `min-tx 50 min-rx 50 multiplier 3`, a Router B ma `min-tx 200 min-rx 200 multiplier 5` (tryb Async), jaki jest dokładny czas wykrycia awarii po stronie Routera A vs Routera B — oraz dla pełnej asymetrii?',
          a: 'Zgodnie z **RFC 5880 Section 6.8.4** każda strona uznaje sąsiada za Down na podstawie **zdalnego `Detect Mult` partnera** (przesyłanego w przychodzących pakietach BFD): `Detection_A = B.DetectMult * max(A.required_min_rx, B.desired_min_tx)` oraz `Detection_B = A.DetectMult * max(B.required_min_rx, A.desired_min_tx)`. Zatem Router A wykryje awarię Routera B w **`5 * max(50, 200) = 1000 ms`**, a Router B wykryje awarię Routera A w **`3 * max(200, 50) = 600 ms`**. Dla asymetrii TX/RX (`A: tx=100, rx=300, mult=3`; `B: tx=200, rx=50, mult=5`) A wykrywa B w `5 * 300 = 1500 ms`, natomiast B wykrywa A w `3 * 100 = 300 ms`. Czas BFD to wyłącznie detekcja; pełna konwergencja obejmuje też protokoły routingu, RIB, FIB/CEF i warstwę aplikacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy warto włączyć BFD `dampening` i jakie zagrożenie operacyjne powoduje jego brak na zdegradowanym łączu optycznym?',
          a: 'Zabrudzony port SFP lub niestabilny spaw światłowodowy potrafi klapować co 300–500 ms — poniżej czasu wyciszenia `carrier-delay`, ale nieustannie zrywając i podnosząc `150 ms` BFD. Bez `bfd dampening` każda zmiana stanu BFD wyzwala burzę przeliczeń OSPF SPF, BGP best-path i MPLS LDP. Dampening wykładniczo tłumi powrót BFD po serii flapów aż do ustabilizowania warstwy fizycznej.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie sprzętowego Single-Hop Echo BFD vs Multihop Async BFD i Dampening',
        objectives: [
          'Zaobserwować zachowanie `MinTxInt: 1000000` + `50 ms` Echo vs czysty Async po użyciu `no bfd echo`.',
          'Zweryfikować `bfd map` + `fall-over bfd multi-hop` dla sesji eBGP po adresach Loopback.'
        ],
        steps: [
          'Skonfiguruj `BFD_CORE_150MS` z dampening na `Te1/0/1` i sprawdź `show bfd neighbors details` (`echo function` aktywne).',
          'Dodaj tymczasowo `no bfd echo` i zobacz spadek `MinTxInt` do `50000 us` (`50 ms` tryb Async).',
          'Zestaw sesję eBGP po Loopback przez trasę 2-skokową z `bfd map ipv4` + `fall-over bfd multi-hop` i potwierdź stan `Up` sesji `MH`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 16. rt-ha-nsf-sso-vs-nsr-gr
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-ha-nsf-sso-vs-nsr-gr',
    {
      title: 'Резервування супервізорів і HA маршрутизації: NSF+SSO проти справжнього Non-Stop Routing (`NSR`) проти компромісів Graceful Restart',
      designBrief:
        'Розрізняйте SSO, NSF+Graceful Restart (`RFC 4724/3623`) та справжній Non-Stop Routing (`NSR`) на шасі Catalyst 9400/9600 Dual-SUP, SVL 9500 і ASR1K Dual-RP — чесно оцінюючи реальні паузи, конфлікти BFD C-bit і залежність від Helper-сусідів.',
      overview:
        'Маркетингові описи резервування часто обіцяють «безшовне перемикання супервізора», вводячи архітекторів в оману щодо нульових втрат під час будь-якої аварії. У промислових ядрах IOS-XE (`C9400/C9600` Dual-SUP, `C9500` StackWise Virtual, `ASR1K` Dual-RP) рівень L2 і стан шасі забезпечує **SSO (`Stateful Switchover`)**, тоді як виживання L3-маршрутизації поділяється на дві принципово різні архітектури: **NSF + Graceful Restart (GR)**, де перезапущений комутатор просить сусідні маршрутизатори ("Helpers") заморозити видалення маршрутів на `120–180 с`, продовжуючи пересилання за застарілим FIB, та **справжній Non-Stop Routing (`NSR`)**, де активний супервізор безперервно дзеркалить стан TCP, BGP і OSPF на резервний SUP, тож сусіди взагалі не помічають перемикання.',
      keyConcepts: [
        {
          term: 'Межі SSO (`Stateful Switchover`) та його обмеження на L3',
          detail:
            'SSO тримає Standby-супервізор завантаженим із синхронізованими конфігураціями, таблицями L2 MAC, станом Port-Channel/LACP та апаратним CEF FIB — даючи L2-пересиланню змогу пережити відмову активного RP/SUP менш ніж за `1 секунду`. **Критично: сам по собі SSO скидає всі сусідства BGP/OSPF**, змушуючи пірів відкликати маршрути, якщо SSO не поєднати з NSF або NSR!'
        },
        {
          term: 'Механіка NSF + Graceful Restart (`RFC 4724` BGP / `RFC 3623` OSPF)',
          detail:
            'Коли активний SUP падає за **NSF+SSO**, новий активний SUP зберігає чинні апаратні маршрути CEF FIB (stale-forwarding) та надсилає повідомлення Graceful Restart / OSPF Grace-LSA із проханням до сусідів (**NSF Helpers**) НЕ розривати сусідство і не вилучати префікси протягом `~120–180с` вікна ресинхронізації. **Чесна правда**: NSF НЕ захищає від змін топології посеред перемикання (нові маршрути не сходятся, доки таблиця заморожена!) і повністю відмовляє, якщо сусід вимкнув режим Helper.'
        },
        {
          term: 'Справжній Non-Stop Routing (`NSR`): реплікація стану без Helper-сусідів',
          detail:
            'На відміну від NSF/GR, **NSR** (`nsr` в OSPF/BGP) у реальному часі реплікує живий стан протоколів — номери послідовностей TCP/ACK, BGP Adj-RIB-In/Out і OSPF LSDB — з Active SUP на Standby SUP. При перемиканні Standby SUP безшовно підхоплює самі TCP-сокети та послідовність hello OSPF; **зовнішнім сусідам BGP/OSPF не потрібна підтримка GR/Helper і вони не фіксують жодного розриву**.'
        },
        {
          term: 'Конфлікт BFD `C-bit` із NSF/Graceful Restart',
          detail:
            'Коли активний супервізор аварійно зупиняється й переходить у SSO-перемикання, площина керування CPU замирає на `~0.5–3 секунди`, поки Standby SUP підхоплює протоколи. Якщо активний BFD без збереження **`C-bit` (`Control Plane Independent`)** — або Echo-пакети призупиняються під час скидання карти/SUP — BFD оголошує піра мертвим за `150 мс`, **миттєво рвучи BGP/OSPF** і скасовуючи Graceful Restart ще до початку 120-секундного таймера!'
        },
        {
          term: 'Платформна правда: ціна CPU/памʼяті та межі безперервності',
          detail:
            'NSR помітно більше навантажує CPU й RAM обох RP/SUP, оскільки кожне оновлення BGP, TCP ACK і OSPF LSA має синхронно фіксуватися через бекплейн або лінк SVL. Ба більше, **ЖОДЕН** механізм (`SSO`, `NSF` чи `NSR`) не гарантує `"нульової втрати пакетів"` при раптовому жорсткому зникненні живлення чи збої шасі — реалістично очікуйте `50 мс – ~2 секунди` короткого переривання транзиту (плановий `ISSU` звужує цей проміжок).'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте `redundancy mode sso` у стані `STANDBY HOT` (`show redundancy`) між ідентичними супервізорами/вузлами SVL перед увімкненням NSF чи NSR. Уточніть, чи підтримують усі суміжні маршрутизатори (особливо мультивендорні WAN ISP або фаєрволи!) режим Graceful Restart Helper для NSF, або ж використовуйте NSR там, де платформа це дозволяє.',
        'Обмеження платформи: IOS-XE **OSPF NSR** (`nsr` у `router ospf`) і **BGP NSR** (`neighbor <ip> ha-mode sso`) суворо залежать від платформи та ліцензії (`C9400/C9600/C9500-SVL/ASR1K` підтримують OSPF/BGP NSR/SSO; односупервізорні `C9200` не мають ані SSO, ані NSR, а стеки `C9300` виконують NSF/SSO між учасниками). Не змішуйте `NSR` (`ha-mode sso`) і `Graceful Restart` на одному й тому ж сусіді одночасно, якщо реліз явно це забороняє!',
        'Попередження про операційний ризик: увімкнення `router ospf` `nsf cisco`/`ietf` у парі із зовнішнім фаєрволом (де `Helper` вимкнено!) змушує фаєрвол миттєво скинути OSPF-сусідство при перемиканні SUP, поки комутатор Catalyst тримає застарілі маршрути — створюючи асиметричні чорні діри! А поєднання `50ms` BFD із NSF/GR без апаратної стійкості `C-bit` повністю ламає GR.',
        'Детермінований відкат: збережіть знімки `show redundancy`, `show ip ospf nsf` і `show ip bgp neighbors | include Graceful|NSR|SSO`. Вимикайте NSR/NSF (`no nsr` / `no nsf`) виключно у вікні обслуговування — зняття `ha-mode sso` чи `nsr` в низці релізів IOS-XE скидає поточну сесію BGP/OSPF!'
      ],
      cliTitles: [
        'OSPF NSR проти NSF+SSO та BGP NSR (`ha-mode sso`) проти Graceful Restart',
        'Перевірка стану SSO STANDBY HOT, OSPF NSR та BGP HA'
      ],
      expected:
        'Simulated evidence: `show redundancy states` підтверджує `my state = 13 -ACTIVE` і `peer state = 8 -STANDBY HOT` у режимі `sso`, тоді як `show ip ospf 10` звітує `Non-Stop Routing (NSR) Enabled`, а `show ip bgp neighbors` підтверджує `Stateful switchover support enabled` (`ha-mode sso`).',
      comparisonTable: {
        title: 'Порівняння SSO, NSF+Graceful Restart та справжнього Non-Stop Routing (`NSR`)',
        headers: ['Можливість HA', 'Лише SSO', 'NSF + Graceful Restart (GR)', 'Справжній Non-Stop Routing (`NSR`)'],
        rows: [
          ['Виживання L2 MAC / LACP', 'Так (`< 1 с`)', 'Так (через SSO)', 'Так (через SSO)'],
          ['Маршрутні сусідства при перемиканні', 'Скидаються повністю', 'Зберігаються логічно через Helper freeze', 'Не перериваються (дзеркало `TCP/LSA`)'],
          ['Потрібна підтримка на сусідах?', 'Н/З', '**Так** (сусід мусить бути NSF/GR Helper)', '**Ні** (на 100% прозоро для сусіда)'],
          ['Витрати CPU й RAM на RP', 'Низькі', 'Низькі–помірні', 'Вищі (активне дзеркалювання TCP/RIB)'],
          ['Зміни топології під час перемикання', 'Збіжність після скидання', 'Застарілий FIB заморожено до кінця GR', 'Продовжує нативно перераховувати маршрути'],
          ['Чутливість до BFD `C-bit`', 'BFD падає одразу', 'Зриває GR, якщо BFD розірве піра!', 'Потребує збереження апаратного BFD крізь SSO']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Під час планового перемикання супервізора (`redundancy force-switchover`) на ядрі C9600 з OSPF/BGP NSF+GR усі сесії WAN eBGP рвуться за 150 мс замість Graceful Restart',
          causes: [
            'До сесій BGP/OSPF було привʼязано агресивний `50 ms x 3` BFD, і під час короткої паузи передавання керування SSO (`~500 мс`) BFD Echo/Control замовк довше за `150 мс`, оголосивши піра Dead — скасувавши Graceful Restart миттєво!'
          ],
          resolution: [
            'Перевірте підтримку апаратного збереження BFD крізь SSO (`C-bit` незалежний від RP) на конкретних лінійних картах/SUP, або послабте таймери BFD (`> 1500 мс`) / покладайтеся на `NSF` + `LFA` без жорсткого BFD там, де потрібний GR.'
          ]
        },
        {
          symptom:
            '`show redundancy states` показує `peer state = DISABLED` або `COLD` замість `STANDBY HOT`, і `ha-mode sso` / `nsr` не рятує маршрутизацію при збої',
          causes: [
            'Резервний супервізор чи вузол SVL завантажився з іншим образом IOS-XE, рівнем ліцензії або шаблоном SDM, скинувши режим SSO у холодний `RPR` (`Route Processor Redundancy`).'
          ],
          resolution: [
            'Звірте `show redundancy` і `show version` на обох SUP/шасі, щоб виявити розбіжність образу чи ліцензії.',
            'Вирівняйте ідентичний `packages.conf` у режимі Install і ліцензії Advantage на обох вузлах та перезавантажте резервний SUP до появи `STANDBY HOT`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому поєднання BGP `Graceful Restart` (`NSF`) із суворим `50 ms x 3` BFD може спричинити повний розрив маршрутизації BGP під час перемикання супервізора?',
          a: 'BGP Graceful Restart наказує сусідам заморозити маршрути на `120 секунд` *тільки* якщо TCP-сесія BGP розірвалась або вичерпався BGP Hold Timer. Якщо під час паузи передавання керування SSO BFD фіксує переривання `150 мс` (бо BFD не повністю ізольовано від RP із прапором `C-bit`), BFD миттєво сповіщає BGP про падіння лінку — змушуючи і роутер, і піра негайно викинути всі маршрути замість переходу в Graceful Restart!',
          difficulty: 'Principal'
        },
        {
          q: 'У чому полягає принципова архітектурна різниця між NSF+Graceful Restart і справжнім Non-Stop Routing (`NSR`) при пірингу із зовнішнім ISP або мультивендорним фаєрволом?',
          a: 'NSF+Graceful Restart **вимагає кооперації від кожного сусіднього маршрутизатора** (режим `Helper`), щоб утримувати застарілі записи FIB, доки вузол після перемикання відновлює площину керування — якщо фаєрвол ISP вимикає GR Helper, NSF провалюється. **NSR** безперервно дзеркалить живі номери TCP, стан BGP і OSPF LSA на Standby SUP, тож сусід не бачить ані скидання TCP, ані збою LSA і взагалі не потребує жодного налаштування Helper.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо ядро Catalyst 9600 працює з `STANDBY HOT` SSO + `OSPF NSF`, а десь у кампусі рветься оптичний лінк прямо посеред 15-секундного вікна перемикання супервізора, що станеться з трафіком?',
          a: 'За NSF+GR перезапущений маршрутизатор пересилає пакети виключно за замороженими до перемикання записами CEF FIB (`stale paths`), доки OSPF не завершить відбудову LSDB і SPF (а `strict-lsa-checking` узагалі перериває GR при зміні LSA!). Отже, NSF не здатен обійти паралельний обрив зовнішнього лінку до завершення відновлення — ніколи не обіцяйте `"нульову втрату пакетів"` при перемиканні NSF.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому статус `RPR` замість `STANDBY HOT` у `show redundancy states` миттєво анулює захист і `NSF`, і `NSR`?',
          a: 'У режимі `RPR` (Route Processor Redundancy) — зазвичай через невідповідність версій IOS-XE чи ліцензій на резервному супервізорі — Standby SUP заздалегідь не синхронізує лінійні карти, таблиці CEF чи стан TCP/LSA. При відмові резервний SUP мусить холодно ініціалізувати інтерфейси й піднімати всі протоколи з нуля, спричиняючи 1–3-хвилинний простій.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит SSO `STANDBY HOT`, OSPF NSR проти NSF Helper та BGP `ha-mode sso`',
        objectives: [
          'Перевірити готовність `STANDBY HOT` SSO та конфігурацію NSR проти NSF.',
          'Порівняти поведінку пірів під час імітованого перемикання: NSR (`0` скидань) проти NSF (залежність від `Helper`).'
        ],
        steps: [
          'Виконайте `show redundancy states` на парі Dual-SUP / SVL для підтвердження `STANDBY HOT` в операційному `sso`.',
          'Увімкніть `nsr` у `router ospf 10` та `neighbor ... ha-mode sso` у BGP; перевірте `show ip ospf` і `show ip bgp neighbors`.',
          'Задокументуйте план відкату (`no nsr` / `nsf ietf`) і перевірте взаємодію з таймерами BFD до запуску вікна обслуговування.'
        ]
      }
    },
    {
      title: 'Redundancja nadzorców i HA routingu: NSF+SSO vs prawdziwy Non-Stop Routing (`NSR`) vs kompromisy Graceful Restart',
      designBrief:
        'Rozróżniaj SSO, NSF+Graceful Restart (`RFC 4724/3623`) oraz prawdziwy Non-Stop Routing (`NSR`) na Catalyst 9400/9600 Dual-SUP, SVL 9500 i ASR1K Dual-RP — uczciwie oceniając realne przerwy, konflikty BFD C-bit i pułapki trybu Helper.',
      overview:
        'Opisy wysokiej dostępności często obiecują „bezprzerwowe przełączenie nadzorcy”, wprowadzając architektów w błąd co do zerowej utraty pakietów w każdych warunkach. W produkcyjnych rdzeniach IOS-XE (`C9400/C9600` Dual-SUP, `C9500` StackWise Virtual, `ASR1K` Dual-RP) warstwa L2 i stan obudowy opierają się na **SSO (`Stateful Switchover`)**, podczas gdy przetrwanie routingu L3 dzieli się na dwie zupełnie różne architektury: **NSF + Graceful Restart (GR)**, gdzie przełączony węzeł prosi sąsiednie routery („Helpers”) o zamrożenie usuwania tras na `120–180 s` przy przekazywaniu po nieświeżym FIB, oraz **prawdziwy Non-Stop Routing (`NSR`)**, gdzie aktywny nadzorca na bieżąco replikuje stan TCP, BGP i OSPF do nadzorcy zapasowego, dzięki czemu sąsiedzi w ogóle nie widzą przełączenia.',
      keyConcepts: [
        {
          term: 'Zakres SSO (`Stateful Switchover`) i ograniczenie w warstwie L3',
          detail:
            'SSO utrzymuje zapasowego nadzorcę uruchomionego z zsynchronizowaną konfiguracją, tablicami L2 MAC, stanem Port-Channel/LACP i sprzętowym CEF FIB — pozwalając warstwie L2 przetrwać awarię aktywnego RP/SUP poniżej `1 sekundy`. **Co kluczowe, samo SSO resetuje wszystkie sąsiedztwa BGP/OSPF**, zmuszając partnerów do wycofania tras, o ile nie połączysz go z NSF albo NSR!'
        },
        {
          term: 'Mechanizm NSF + Graceful Restart (`RFC 4724` BGP / `RFC 3623` OSPF)',
          detail:
            'Gdy aktywny SUP pada przy **NSF+SSO**, nowy aktywny SUP zachowuje dotychczasowe trasy sprzętowe CEF FIB (stale-forwarding) i wysyła komunikaty Graceful Restart / OSPF Grace-LSA prosząc sąsiadów (**NSF Helpers**), by NIE zrywali przyległości i nie usuwali prefiksów w czasie `~120–180s` okna resynchronizacji. **Szczera prawda**: NSF NIE chroni przed zmianami topologii w trakcie przełączania (nowe ścieżki stoją!) i całkowicie zawodzi, gdy sąsiad wyłączył tryb Helper.'
        },
        {
          term: 'Prawdziwy Non-Stop Routing (`NSR`): replikacja stanu bez wsparcia Helperów',
          detail:
            'W przeciwieństwie do NSF/GR, **NSR** (`nsr` w OSPF/BGP) w czasie rzeczywistym replikuje bieżący stan protokołów — numery sekwencyjne/ACK TCP, BGP Adj-RIB-In/Out i stan OSPF LSDB — z Active SUP do Standby SUP. Podczas przełączenia Standby SUP bezszwowo przejmuje te same gniazda TCP i sekwencję hello OSPF; **zewnętrzni sąsiedzi BGP/OSPF nie potrzebują obsługi GR/Helper i nie notują żadnego resetu**.'
        },
        {
          term: 'Konflikt BFD `C-bit` z NSF/Graceful Restart',
          detail:
            'Gdy aktywny nadzorca ulegnie awarii i uruchamia przełączenie SSO, jego CPU sterowania zamiera na `~0.5–3 sekundy`, zanim Standby SUP przejmie protokoły. Jeśli BFD działa BEZ flagi **`C-bit` (`Control Plane Independent`)** — lub pakiety Echo zatrzymają się przy resecie karty/SUP — BFD ogłasza śmierć sąsiada po `150 ms`, **natychmiast zrywając BGP/OSPF** i anulując Graceful Restart zanim jeszcze ruszy 120-sekundowy timer!'
        },
        {
          term: 'Prawda platformowa: koszt CPU/RAM i granice przełączenia bezstratnego',
          detail:
            'NSR wyraźnie zwiększa obciążenie CPU i pamięci obu RP/SUP, ponieważ każda aktualizacja BGP, TCP ACK i OSPF LSA musi być synchronicznie rejestrowana przez backplane lub łącze SVL. Ponadto **ŻADEN** mechanizm (`SSO`, `NSF` czy `NSR`) nie gwarantuje „zerowej utraty pakietów” przy nagłym odcięciu zasilania czy awarii płyty — realnie licz się z przerwą tranzytu rzędu `50 ms – ~2 sekundy` (planowane `ISSU` zawęża tę lukę).'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zweryfikuj stan `redundancy mode sso` jako `STANDBY HOT` (`show redundancy`) na dopasowanych nadzorcach/członkach SVL przed włączeniem NSF lub NSR. Sprawdź, czy sąsiednie routery (szczególnie wielodostawcowe WAN ISP czy firewalle!) wspierają tryb Graceful Restart Helper dla NSF, lub wdróż NSR na wspieranych platformach bez żadnej zależności od sąsiadów.',
        'Ograniczenia platformy: **OSPF NSR** (`nsr` w `router ospf`) i **BGP NSR** (`neighbor <ip> ha-mode sso`) w IOS-XE zależą ściśle od modelu i licencji (`C9400/C9600/C9500-SVL/ASR1K` wspierają OSPF/BGP NSR/SSO; pojedyncze nadzorce `C9200` nie mają ani SSO, ani NSR, a stosy `C9300` realizują NSF/SSO między jednostkami). Nie łącz równocześnie `NSR` (`ha-mode sso`) i `Graceful Restart` na tym samym sąsiedzie, jeśli dokumentacja wydania tego zabrania!',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `router ospf` `nsf cisco`/`ietf` naprzeciw zewnętrznego firewalla (z wyłączonym `Helper`!) powoduje natychmiastowe zerwanie przyległości OSPF przez firewall przy przełączeniu SUP, podczas gdy przełącznik Catalyst trzyma stare trasy — tworząc asymetryczne czarne dziury! Podobnie połączenie `50ms` BFD z NSF/GR bez sprzętowej ciągłości `C-bit` niszczy GR.',
        'Deterministyczny rollback: zapisz `show redundancy`, `show ip ospf nsf` i `show ip bgp neighbors | include Graceful|NSR|SSO`. Wyłączaj NSR/NSF (`no nsr` / `no nsf`) wyłącznie w oknie serwisowym — w niektórych wydaniach IOS-XE usunięcie `ha-mode sso` lub `nsr` resetuje aktywną sesję BGP/OSPF!'
      ],
      cliTitles: [
        'OSPF NSR vs NSF+SSO oraz BGP NSR (`ha-mode sso`) vs Graceful Restart',
        'Weryfikacja stanu SSO STANDBY HOT, OSPF NSR i BGP HA'
      ],
      expected:
        'Simulated evidence: `show redundancy states` potwierdza `my state = 13 -ACTIVE` i `peer state = 8 -STANDBY HOT` w trybie `sso`, natomiast `show ip ospf 10` wykazuje `Non-Stop Routing (NSR) Enabled`, a `show ip bgp neighbors` potwierdza `Stateful switchover support enabled` (`ha-mode sso`).',
      comparisonTable: {
        title: 'Porównanie SSO vs NSF+Graceful Restart vs prawdziwy Non-Stop Routing (`NSR`)',
        headers: ['Możliwość HA', 'Samo SSO', 'NSF + Graceful Restart (GR)', 'Prawdziwy Non-Stop Routing (`NSR`)'],
        rows: [
          ['Przetrwanie L2 MAC / LACP', 'Tak (`< 1 s`)', 'Tak (przez SSO)', 'Tak (przez SSO)'],
          ['Przyległości routingu przy przełączeniu', 'Resetują się całkowicie', 'Utrzymane logicznie przez zamrożenie Helpera', 'Nieprzerwane (lustro `TCP/LSA`)'],
          ['Wymaga wsparcia sąsiadów?', 'Nd.', '**Tak** (sąsiad musi być NSF/GR Helperem)', '**Nie** (w 100% przezroczyste dla sąsiada)'],
          ['Narzut CPU i pamięci RP', 'Niski', 'Niski–umiarkowany', 'Wyższy (ciągła replikacja TCP/RIB)'],
          ['Zmiany topologii w trakcie przełączania', 'Zbieżność po resecie', 'Zamrożony stary FIB do zakończenia GR', 'Kontynuuje natywną konwergencję tras'],
          ['Wrażliwość na BFD `C-bit`', 'BFD spada natychmiast', 'Przerywa GR, jeśli BFD zrzuci sąsiada!', 'Wymaga sprzętowej ciągłości BFD przez SSO']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Podczas planowego przełączenia nadzorcy (`redundancy force-switchover`) na rdzeniu C9600 z OSPF/BGP NSF+GR wszystkie sesje WAN eBGP zrywają się w 150 ms zamiast wejść w Graceful Restart',
          causes: [
            'Do sesji BGP/OSPF przypięty był agresywny BFD `50 ms x 3`, a podczas krótkiej pauzy przekazania sterowania SSO (`~500 ms`) BFD Echo/Control ucichł na dłużej niż `150 ms`, ogłaszając śmierć sąsiada — i natychmiast przerywając Graceful Restart!'
          ],
          resolution: [
            'Zweryfikuj sprzętową niezależność BFD w trakcie SSO (`C-bit`) dla konkretnych kart liniowych/SUP albo poluzuj timery BFD (`> 1500 ms`) / stosuj `NSF` + `LFA` bez agresywnego BFD tam, gdzie wymagany jest GR.'
          ]
        },
        {
          symptom:
            '`show redundancy states` pokazuje `peer state = DISABLED` lub `COLD` zamiast `STANDBY HOT`, a `ha-mode sso` / `nsr` nie chroni routingu podczas awarii',
          causes: [
            'Zapasowy nadzorca lub członek SVL wystartował z innym obrazem IOS-XE, poziomem licencji albo szablonem SDM, wymuszając tryb zimny `RPR` (`Route Processor Redundancy`) zamiast SSO.'
          ],
          resolution: [
            'Porównaj `show redundancy` oraz `show version` na obu SUP/obudowach w celu wykrycia niezgodności obrazu lub licencji.',
            'Ujednolić identyczny `packages.conf` w trybie Install i licencję Advantage na obu jednostkach, a następnie przeładuj zapasowy SUP aż pojawi się `STANDBY HOT`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie BGP `Graceful Restart` (`NSF`) równocześnie z restrykcyjnym `50 ms x 3` BFD potrafi wywołać całkowite zerwanie routingu BGP podczas przełączenia nadzorcy?',
          a: 'BGP Graceful Restart nakazuje sąsiadom zamrozić trasy na `120 sekund` *tylko wtedy*, gdy połączenie TCP BGP zostanie rozłączone lub wygaśnie BGP Hold Timer. Jeśli podczas krótkiej przerwy w przełączeniu SSO mechanizm BFD wykryje `150 ms` zaniku (gdy BFD nie jest w pełni sprzętowo odseparowany z zachowaniem `C-bit`), BFD natychmiast zgłasza BGP zerwanie łącza — zmuszając oba routery do natychmiastowego wyczyszczenia wszystkich tras zamiast przejścia w Graceful Restart!',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest fundamentalna różnica architektoniczna między NSF+Graceful Restart a prawdziwym Non-Stop Routing (`NSR`) podczas peeringu z zewnętrznym ISP lub firewallem innego producenta?',
          a: 'NSF+Graceful Restart **wymaga współpracy od każdego sąsiedniego routera** (tryb `Helper`), aby przetrzymał nieświeże wpisy FIB w czasie odzyskiwania płaszczyzny sterowania po przełączeniu — jeśli firewall ISP wyłączy GR Helpera, NSF zawodzi. **NSR** ciągle replikuje żywe numery TCP, stan BGP i OSPF LSA na Standby SUP, więc sąsiad nie widzi resetu TCP ani luki w LSA i nie wymaga żadnej konfiguracji Helper.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie z ruchem w kampusie, jeśli rdzeń Catalyst 9600 pracuje w trybie `STANDBY HOT` SSO + `OSPF NSF`, a łącze światłowodowe w innej części sieci zostanie przerwane dokładnie w trakcie 15-sekundowego przełączania nadzorcy?',
          a: 'W trybie NSF+GR restartujący router przekazuje pakiety wyłącznie po zamrożonych sprzed awarii wpisach CEF FIB (`stale paths`), dopóki OSPF nie odbuduje LSDB i nie policzy SPF (a `strict-lsa-checking` potrafi wręcz przerwać GR przy zmianie LSA!). Tym samym NSF nie ominie równoległego zerwania łącza zewnętrznego przed zakończeniem pełnej odbudowy sterowania — nigdy nie obiecuj „zerowej utraty pakietów” przy przełączeniu NSF.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego status `RPR` zamiast `STANDBY HOT` w `show redundancy states` natychmiast unieważnia ochronę zarówno `NSF`, jak i `NSR`?',
          a: 'W trybie `RPR` (Route Processor Redundancy) — najczęściej wywołanym rozbieżnością wersji IOS-XE lub licencji na zapasowym nadzorcy — Standby SUP nie synchronizuje z góry kart liniowych, tablic CEF ani stanu TCP/LSA. W razie awarii Standby SUP musi na zimno zainicjalizować interfejsy i zestawić wszystkie protokoły od zera, powodując 1–3 minut przestoju.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt SSO `STANDBY HOT`, OSPF NSR vs NSF Helper oraz BGP `ha-mode sso`',
        objectives: [
          'Zweryfikować gotowość `STANDBY HOT` SSO oraz konfigurację NSR vs NSF.',
          'Porównać zachowanie sąsiadów przy symulowanym przełączeniu: NSR (`0` resetów) vs NSF (zależność od `Helper`).'
        ],
        steps: [
          'Wykonaj `show redundancy states` na parze Dual-SUP / SVL, potwierdzając `STANDBY HOT` w trybie operacyjnym `sso`.',
          'Włącz `nsr` w `router ospf 10` oraz `neighbor ... ha-mode sso` w BGP; sprawdź `show ip ospf` i `show ip bgp neighbors`.',
          'Udokumentuj procedurę rollbacku (`no nsr` / `nsf ietf`) i zbadaj interakcję z timerami BFD przed otwarciem okna serwisowego.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 17. rt-routing-subsecond-convergence
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-routing-subsecond-convergence',
    {
      title: 'Проєктування наскрізної збіжності кампусу й WAN до 300 мс: BFD + LFA/TI-LFA + BGP PIC + таймери FHRP',
      designBrief:
        'Збирайте цілісний бюджет збіжності до 300 мс між доступом, ядром і WAN — поєднуючи виявлення L1/BFD, IGP IP-FRR (`LFA`/`TI-LFA` RFC 8402), вирівнювання вказівників `BGP PIC Core/Edge` і таймери FHRP/STP/LACP без штормів флепінгу.',
      overview:
        'Досягнення перемикання швидше за 300 мс для фінансового трейдингу, медичної телеметрії та VoIP вимагає налаштування кожного ланцюжка пересилання, а не просто зменшення одного таймера hello OSPF. Класична реактивна маршрутизація (`Виявити -> Розіслати LSA -> Порахувати Dijkstra SPF -> Пройти 200,000 префіксів BGP -> Оновити FIB`) займає секунди навіть із BFD. Сучасна архітектура до 300 мс замінює реактивний перерахунок на **заздалегідь обчислений захист FIB**: виявлення L1/`BFD` за 50–150 мс миттєво перемикає **IP FRR / LFA / TI-LFA** (`< 50 мс` локальний резерв IGP) і **BGP PIC Core & Edge** (`O(1)` перекидання непрямого вказівника для `100K+` маршрутів за `< 100 мс`), узгоджені з таймерами FHRP і доступу L2. І чесно визнаємо: затримка виявлення `150 мс` на `10 Gbps` усе одно губить транзитні кадри — універсальної `"нульової втрати пакетів"` на реактивних IP-лінках не існує.',
      keyConcepts: [
        {
          term: '4-етапний бюджет збіжності (`Виявлення + Тригер + Передобчислення + Перемикання`)',
          detail:
            'Сумарний простій = `T_detect` (`L1 carrier-delay msec 0` або `BFD 50ms x 3 = 150ms`) + `T_trigger` (сповіщення FIB/IGP) + `T_recompute` (`0 мс` завдяки LFA/TI-LFA/PIC!) + `T_program` (`< 20–50 мс` перемикання апаратного вказівника FIB). Реактивний SPF із повним проходом RIB BGP розтягується на `1,500–5,000 мс`, тоді як заздалегідь обчислені вказівники FIB вкладаються у `150–250 мс`.'
        },
        {
          term: 'IGP Fast Reroute: попрефіксний `LFA`, `Remote-LFA` та `TI-LFA` (`RFC 8402`)',
          detail:
            'Стандартний IP **LFA** (`fast-reroute per-prefix enable`) заздалегідь записує в CEF безпетльовий резервний next-hop (`show ip cef <prefix>`), ТІЛЬКИ якщо сусід не повертає трафік назад (`Умова: Metric(N,D) < Metric(N,S) + Metric(S,D)`). Квадратні кільця часто ламають стандартний LFA, вимагаючи **Remote-LFA** (`RLFA` MPLS/LDP PQ-тунель) або **TI-LFA** (`Topology-Independent LFA` зі стеками Segment Routing SID) для `100%` покриття будь-якої топології за `< 50 мс`!'
        },
        {
          term: 'BGP PIC Core і BGP PIC Edge (`O(1)` плаский вказівник FIB)',
          detail:
            'Без BGP PIC втрата віддаленого PE (`Next-Hop`) чи основного eBGP-бордера змушує IOS-XE послідовно оновлювати у FIB усі `100,000–900,000` префіксів (`O(N)` = багатосекундна чорна діра!). **BGP PIC Core** (`bgp recursion host`) розвʼязує префікси BGP через спільний рівень непрямої адресації (`Path-list -> Next-hop`): коли IGP-шлях падає, **1 оновлення вказівника** переводить усі `900,000` маршрутів за `< 50–100 мс`. **BGP PIC Edge** (`bgp additional-paths` + `maximum-paths` / резервний шлях) наперед готує запасний вихідний PE у CEF.'
        },
        {
          term: 'Тюнінг SPF/LSA Throttling OSPF і `carrier-delay msec 0`',
          detail:
            'Попри миттєвий захист FRR за `< 50 мс`, фоновий OSPF SPF повинен швидко збиратися через `timers throttle spf 10 100 5000`, `timers throttle lsa all 10 100 5000` і `timers lsa arrival 50` (а не типові `1000 мс`!). На прямому P2P темному волокні поєднуйте `carrier-delay msec 0` (вниз) із `carrier-delay up 2` (затримка підняття проти брязкоту контактів), щоб обрив світла негайно запускав FRR.'
        },
        {
          term: 'Наскрізне узгодження L2/FHRP (`LACP` / `RSTP` / `HSRP BFD`)',
          detail:
            'Швидка збіжність BGP/IGP у ядрі марна, якщо клієнтський VLAN 10 секунд чекає на таймер HSRP Dead або 30 секунд на STP! Поєднуйте `HSRP/VRRP` зі `standby bfd`, використовуйте `RSTP` (`802.1w`) із `spanning-tree portfast` на портах доступу й тверезо оцінюйте `LACP rate fast` (`3 с` проти `30 с` — обережно під час ISSU!).'
        }
      ],
      architectureDetails: [
        'Передумови: проєктуйте симетричні резервовані L3-топології (`ECMP` + трикутні чи кільцеві резервні шляхи, перевірені LFA/TI-LFA), вмикайте `ip cef` + BGP PIC recursion + IGP FRR на всіх вузлах ядра й розподілу та гарантуйте апаратний BFD із `CS6` QoS до стиснення таймерів.',
        'Обмеження платформи: Catalyst 9200 (`UADP 2.0 Mini`) не підтримує повноцінних MPLS/SR `TI-LFA` та великих таблиць `BGP PIC` — розгортайте L3 кампусний FRR (`OSPF LFA` + `BFD`) на Catalyst 9300/9500/9600, а WAN `BGP PIC` / `TI-LFA` на Catalyst 8300/ASR 1000/IOS-XR. Зважайте, що `BGP PIC Edge` витрачає ~2x памʼяті BGP для зберігання резервних шляхів через Route Reflector (`Add-Path`).',
        'Попередження про операційний ризик: завдання `carrier-delay msec 0` одночасно на падіння І на підняття (`up 0`) чи прибирання початкового утримання SPF у `0` на миготливій оптиці породжує неперервні шторми SPF/RIB! Завжди лишайте затримку підняття (`carrier-delay up 2–5` с) + `BFD dampening` + експоненційний throttling SPF (`10 100 5000`). І ніколи не обіцяйте `"нульової втрати пакетів"` — будь-який реактивний збій губить кадри за час `T_detect`.',
        'Детермінований відкат: збережіть базові `show ip cef <prefix> internal` (перевірка шляхів ремонту), `show ip ospf fast-reroute` і `show bgp ipv4 unicast`. За небажаного стрибка CPU негайно вимкніть FRR через `no fast-reroute per-prefix` або поверніть стандартний `timers throttle spf`.'
      ],
      cliTitles: [
        'Наскрізний профіль ядра IOS-XE до 300 мс: Carrier-Delay + BFD + OSPF LFA + BGP PIC',
        'Перевірка заздалегідь обчисленого шляху ремонту LFA та вказівників BGP PIC у CEF'
      ],
      expected:
        'Simulated evidence: `show ip route repair-paths 10.255.0.4` підтверджує основний маршрут через `TenGigabitEthernet1/0/1` у парі з передобчисленим LFA `[RPR]10.255.2.2` через `TenGigabitEthernet1/0/2`, а `show ip cef 203.0.113.0/24 detail` засвідчує вбудований у CEF резервний вказівник `BGP PIC` на `10.255.0.5` — забезпечуючи повне перемикання за `< 200 мс` при спрацюванні BFD/L1.',
      comparisonTable: {
        title: 'Бюджет наскрізної збіжності за рівнями мережі',
        headers: ['Рівень збіжності', 'Повільні типові таймери', 'Інженерний механізм до 300 мс', 'Реалістичне вікно переривання'],
        rows: [
          ['Фізичний обрив L1', '`carrier-delay` типово (~10–2000 мс)', '`carrier-delay msec 0` (down) + `up 2s`', '`~1–5 мс` локального виявлення'],
          ['Прихований збій L2/DWDM', 'IGP Dead (`40 с`) / BGP Hold (`180 с`)', 'Апаратний BFD (`50ms x 3`) + dampening', '`~150 мс` віддаленого виявлення'],
          ['Перемикання ядра IGP', 'Очікування LSA + SPF (`1–5 с`)', 'OSPF/IS-IS `IP-FRR LFA` / `TI-LFA`', '`< 50 мс` перемикання ремонту FIB'],
          ['Масштаб WAN/ядра BGP (`100K+`)', 'Лінійний прохід RIB/FIB (`5–30 с`)', '`BGP PIC Core` + `PIC Edge` + `Add-Path`', '`< 100 мс` `O(1)` зміна вказівника'],
          ['Шлюз доступу (`SVI`)', 'Таймери HSRP `3с / 10с` (`10 с`)', 'HSRP + `standby bfd` (`150 мс`)', '`~150–250 мс` перехоплення VIP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'OSPF `fast-reroute per-prefix enable` увімкнений без помилок, але `show ip route repair-paths` не показує жодного `[RPR]` резервного шляху для критичних Loopback у 4-вузловому квадратному кільці',
          causes: [
            'У 4-маршрутизаторному квадратному кільці (`A-B`, `A-C`, `B-D`, `C-D` рівної вартості) найкоротший шлях сусіда `C` до `D` може проходити через `A` — порушуючи нерівність відсутності петель стандартного IP LFA (`Metric(C,D) < Metric(C,A) + Metric(A,D)` за певних метрик)!',
            'Або обмеження `fast-reroute per-prefix tie-break srlg required` відсіяло єдиного кандидата LFA зі спільним тегом `SRLG`.'
          ],
          resolution: [
            'Перевірте відсоток покриття через `show ip ospf fast-reroute` (`Coverage %`).',
            'Впровадьте **Remote-LFA** (`fast-reroute per-prefix remote-lfa tunnel mpls-ldp`) або **TI-LFA** (Segment Routing) у квадратних/кільцевих топологіях для гарантованого 100% безпетльового покриття.'
          ]
        },
        {
          symptom:
            'Після ввімкнення `BGP PIC Edge` на парі прикордонних маршрутизаторів WAN за iBGP Route Reflector (`RR`) відмова `Border-1` усе одно дає `4–8 секунд` втрат до резервного `Border-2`',
          causes: [
            'Без **BGP Add-Path** (`RFC 7911`) на Route Reflector сам RR оголошує внутрішнім вузлам лише один свій найкращий маршрут (`Border-1`) — залишаючи маршрутизатори сліпими щодо запасного шляху через `Border-2`, тож `PIC Edge` не має кандидата для запису в CEF!'
          ],
          resolution: [
            'Увімкніть `bgp additional-paths select backup` / `send` / `receive` на RR і PE/прикордонних маршрутизаторах (або `bgp advertise-best-external` на `Border-2`), щоб CEF тримав обидва шляхи.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `fast-reroute per-prefix enable` (стандартний IP LFA) досягає `100%` покриття ремонтом у трикутній топології, але може впасти до `0%` для певних цілей у 4-вузловому квадратному кільці?',
          a: 'Стандартний IP LFA (`RFC 5286`) потребує сусіда `N`, чий найкоротший шлях до цілі `D` НЕ зациклюється назад через початковий вузол `S` (`Dist(N,D) < Dist(N,S) + Dist(S,D)`). В асиметричних за вартістю 4-вузлових кільцях сусід із протилежного боку квадрата часто бачить найкоротший маршрут саме через `S`, не проходячи перевірку LFA. Remote-LFA (тунелювання до `PQ-node`) або Segment Routing **TI-LFA** (`RFC 8402`) гарантують `100%` покриття у будь-якій топології.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть алгоритмічно, як `BGP PIC Core` (`bgp recursion host`) досягає збіжності `< 100 мс` для `900,000` префіксів WAN/Інтернету при падінні одного лінку IGP у ядрі.',
          a: 'Без PIC усі `900,000` записів CEF прямо привʼязані до вихідного ланцюжка `TenGigabitEthernet1/0/1` — тож при збої CPU мусить виконати `O(N)` обхід, оновлюючи `900,000` апаратних слотів суміжності (`5–20 секунд`). `BGP PIC Core` вставляє єдиний спільний непрямий обʼєкт Next-Hop (`Path-List -> BGP Next-Hop Loopback -> IGP Adjacency`): при збої оновлення **цього одного** вказівника `O(1)` миттєво перемикає всі `900,000` префіксів в апаратурі за мілісекунди.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер НІКОЛИ не має права обіцяти `"нульову втрату пакетів"` для промислового проєкту `BFD + LFA + BGP PIC`, навіть якщо реальна збіжність вкладається у `180 мс`?',
          a: 'На швидкості `10 Gbps` (~812K–1.48M pps або `1.25 GB/s`) за `180 мс` виявлення BFD (`3 x 50 мс` + апаратне перемикання) у канал до активації резерву губиться до `~225 MB` трафіку (`~150,000` пакетів)! Чесна інженерна специфікація називає обмежене вікно виявлення й відновлення (`~150–250 мс`), а не неможливу `"нульову втрату"` (яка досяжна лише активним дублюванням пакетів PRP/HSR).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `carrier-delay msec 0` на магістралі P2P темного волокна ОБОВʼЯЗКОВО потрібно поєднувати з додатною затримкою підняття (`carrier-delay up 2`)?',
          a: '`carrier-delay msec 0` прискорює реакцію **падіння лінку**, щоб LFA/FRR миттєво врятував трафік при обриві оптичного кабелю. Проте нульова затримка на підняття (`up 0`) при пошкодженому оптичному розʼємі змушує порт сотні разів на секунду скакати up/down — зриваючи захист FRR і запускаючи руйнівні шторми перерахунку IGP/LDP/BGP. Пауза `2–5 секунд` при піднятті стабілізує флепуючу фізику.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація наскрізного бюджету відмови до 300 мс (`BFD + LFA + BGP PIC`)',
        objectives: [
          'Перевірити наперед обчислені шляхи ремонту OSPF LFA `[RPR]` та непрямі вказівники BGP PIC у CEF.',
          'Оцінити змодельоване вікно розриву під час BFD + FRR проти стандартних реактивних таймерів.'
        ],
        steps: [
          'Налаштуйте `BFD_SUBSECOND` (`50ms x 3`), `carrier-delay msec 0` + `up 2`, OSPF `fast-reroute per-prefix enable` і BGP `bgp recursion host` + `additional-paths install`.',
          'Перевірте `show ip route repair-paths` і `show ip cef <prefix> detail` до внесення несправності, переконавшись у наявності активних резервів.',
          'Зімітуйте падіння основного лінку (`shut` або транспортна чорна діра) і переконайтеся в миттєвому переході трафіку на `[RPR]` / резерв PIC.'
        ]
      }
    },
    {
      title: 'Projektowanie konwergencji kampusu i WAN poniżej 300 ms: BFD + LFA/TI-LFA + BGP PIC + timery FHRP end-to-end',
      designBrief:
        'Zbuduj spójny budżet konwergencji poniżej 300 ms między dostępem, rdzeniem i WAN — łącząc detekcję L1/BFD, IGP IP-FRR (`LFA`/`TI-LFA` RFC 8402), spłaszczenie wskaźników `BGP PIC Core/Edge` oraz timery FHRP/STP/LACP bez burz niestabilności.',
      overview:
        'Osiągnięcie przełączenia poniżej 300 ms dla systemów tradingowych, telemetrii szpitalnej i VoIP wymaga zestrojenia każdego ogniwa ścieżki przekazywania, a nie samego skrócenia timera hello w OSPF. Klasyczny routing reaktywny (`Wykryj -> Rozgłoś LSA -> Policz Dijkstra SPF -> Przejdź 200,000 prefiksów BGP -> Zaktualizuj FIB`) zajmuje sekundy nawet z BFD. Nowoczesna architektura sub-300ms zastępuje reaktywne przeliczanie **wstępnie obliczonym zabezpieczeniem FIB**: detekcja L1/`BFD` w 50–150 ms wyzwala **IP FRR / LFA / TI-LFA** (`< 50 ms` lokalnego przełączenia IGP) oraz **BGP PIC Core i Edge** (`O(1)` zamiana pośredniego wskaźnika dla `100K+` tras w `< 100 ms`), spięte z FHRP i dostępem L2. Uczciwie podkreślamy też fakt fizyki: wykrycie w `150 ms` na łączu `10 Gbps` wciąż gubi ramki w locie — uniwersalna „zerowa utrata pakietów” na reaktywnych łączach IP nie istnieje.',
      keyConcepts: [
        {
          term: '4-etapowy budżet konwergencji (`Wykrycie + Wyzwalacz + Prekalkulacja + Przełączenie`)',
          detail:
            'Całkowita przerwa = `T_detect` (`L1 carrier-delay msec 0` lub `BFD 50ms x 3 = 150ms`) + `T_trigger` (powiadomienie FIB/IGP) + `T_recompute` (`0 ms`, gdy policzone zawczasu przez LFA/TI-LFA/PIC!) + `T_program` (`< 20–50 ms` zmiany sprzętowego wskaźnika FIB). Reaktywny SPF z przejściem pełnego RIB BGP zabiera `1,500–5,000 ms`, podczas gdy wstępne wskaźniki FIB mieszczą się w `150–250 ms`.'
        },
        {
          term: 'IGP Fast Reroute: per-prefiksowe `LFA`, `Remote-LFA` i `TI-LFA` (`RFC 8402`)',
          detail:
            'Standardowe IP **LFA** (`fast-reroute per-prefix enable`) wpisuje z góry do CEF bezpętlowy zapasowy next-hop (`show ip cef <prefix>`), O ILE sąsiad nie odeśle pakietu z powrotem (`Warunek: Metric(N,D) < Metric(N,S) + Metric(S,D)`). Topologie pierścieniowe lub kwadratowe zawodzą w klasycznym LFA, wymagając **Remote-LFA** (`RLFA` tunel MPLS/LDP do węzła PQ) lub **TI-LFA** (`Topology-Independent LFA` ze stosami Segment Routing SID) dla `100%` pokrycia w `< 50 ms`!'
        },
        {
          term: 'BGP PIC Core i BGP PIC Edge (spłaszczenie wskaźników FIB `O(1)`)',
          detail:
            'Bez BGP PIC awaria odległego PE (`Next-Hop`) lub głównego routera brzegowego eBGP zmusza IOS-XE do sekwencyjnego przejścia po wszystkich `100,000–900,000` prefiksach w FIB (`O(N)` = wielosekundowa czarna dziura!). **BGP PIC Core** (`bgp recursion host`) rozłącza prefiksy BGP od interfejsów poprzez pośrednią tabelę wskaźników (`Path-list -> Next-hop`): przy awarii IGP **1 zmiana wskaźnika** przekierowuje `900,000` tras w `< 50–100 ms`. **BGP PIC Edge** (`bgp additional-paths` + `maximum-paths` / zapas) przygotowuje w CEF drugi brzegowy PE.'
        },
        {
          term: 'Strojenie OSPF SPF/LSA Throttling i `carrier-delay msec 0`',
          detail:
            'Choć FRR chroni ruch w `< 50 ms`, proces OSPF SPF w tle musi szybko odświeżyć topologię przez `timers throttle spf 10 100 5000`, `timers throttle lsa all 10 100 5000` i `timers lsa arrival 50` (zamiast domyślnych `1000 ms`!). Na bezpośrednim ciemnym włóknie łącz `carrier-delay msec 0` (w dół) z `carrier-delay up 2` (opóźnienie powrotu dla tłumienia drgań styku), by cięcie optyki natychmiast wyzwalało FRR.'
        },
        {
          term: 'Spójne zestrojenie L2/FHRP (`LACP` / `RSTP` / `HSRP BFD`)',
          detail:
            'Błyskawiczny BGP/IGP w rdzeniu nie pomoże, jeśli VLAN dostępowy czeka 10 sekund na wygaśnięcie HSRP Dead lub 30 sekund na STP! Łącz `HSRP/VRRP` ze `standby bfd`, utrzymuj `RSTP` (`802.1w`) z `spanning-tree portfast` na portach końcowych i świadomie rozważ `LACP rate fast` (`3 s` vs `30 s` — ostrożnie przy ISSU!).'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: projektuj symetryczne, redundantne topologie L3 (`ECMP` + zapasowe ścieżki w trójkątach lub pierścieniach zweryfikowanych pod kątem LFA/TI-LFA), włącz `ip cef` + rekurencję BGP PIC + IGP FRR na wszystkich węzłach rdzenia i dystrybucji oraz upewnij się co do sprzętowego odciążania BFD i ochrony QoS `CS6` przed zacieśnianiem timerów.',
        'Ograniczenia platformy: Catalyst 9200 (`UADP 2.0 Mini`) pomija pełne MPLS/SR `TI-LFA` oraz duże tablice `BGP PIC` — wdrażaj kampusowy FRR L3 (`OSPF LFA` + `BFD`) na Catalyst 9300/9500/9600, a `BGP PIC` / `TI-LFA` dla WAN na Catalyst 8300/ASR 1000/IOS-XR. Pamiętaj też, że `BGP PIC Edge` zużywa ~2x więcej pamięci BGP, przechowując ścieżki zapasowe z Route Reflectora (`Add-Path`).',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `carrier-delay msec 0` zarówno przy spadku, JAK I podniesieniu (`up 0`) albo zerowanie początkowego opóźnienia SPF na niestabilnej optyce wywołuje nieustanne burze przeliczeń SPF/RIB! Zawsze zostawiaj tłumienie powrotu (`carrier-delay up 2–5` s) + `BFD dampening` + wykładnicze dławienie SPF (`10 100 5000`). Nigdy też nie obiecuj „zerowej utraty pakietów” — każda reaktywna detekcja gubi pakiety przez czas `T_detect`.',
        'Deterministyczny rollback: zapisz przed zmianami `show ip cef <prefix> internal` (ścieżki naprawcze), `show ip ospf fast-reroute` i `show bgp ipv4 unicast`. W razie skoku CPU natychmiast wyłącz FRR przez `no fast-reroute per-prefix` lub przywróć standardowe `timers throttle spf`.'
      ],
      cliTitles: [
        'Kompletny profil rdzenia IOS-XE poniżej 300 ms: Carrier-Delay + BFD + OSPF LFA + BGP PIC',
        'Weryfikacja wstępnych ścieżek naprawczych LFA i wskaźników zapasowych BGP PIC w CEF'
      ],
      expected:
        'Simulated evidence: `show ip route repair-paths 10.255.0.4` potwierdza trasę główną przez `TenGigabitEthernet1/0/1` wraz ze wstępnie obliczonym LFA `[RPR]10.255.2.2` przez `TenGigabitEthernet1/0/2`, a `show ip cef 203.0.113.0/24 detail` dowodzi obecności wskaźnika naprawczego `BGP PIC` na `10.255.0.5` — dając całkowite przełączenie w `< 200 ms` przy wyzwoleniu BFD/L1.',
      comparisonTable: {
        title: 'Zestawienie budżetu konwergencji end-to-end po warstwach',
        headers: ['Warstwa konwergencji', 'Powolne czasy domyślne', 'Mechanizm inżynieryjny sub-300ms', 'Realne okno przerwania ruchu'],
        rows: [
          ['Fizyczne cięcie L1', '`carrier-delay` domyślne (~10–2000 ms)', '`carrier-delay msec 0` (down) + `up 2s`', '`~1–5 ms` lokalnej detekcji'],
          ['Cicha awaria L2/DWDM', 'IGP Dead (`40 s`) / BGP Hold (`180 s`)', 'Sprzętowy BFD (`50ms x 3`) + dampening', '`~150 ms` zdalnej detekcji'],
          ['Przełączenie rdzenia IGP', 'Czekanie na LSA + SPF (`1–5 s`)', 'OSPF/IS-IS `IP-FRR LFA` / `TI-LFA`', '`< 50 ms` przełączenie ścieżki w FIB'],
          ['Skala BGP WAN/rdzeń (`100K+`)', 'Liniowe przejście RIB/FIB (`5–30 s`)', '`BGP PIC Core` + `PIC Edge` + `Add-Path`', '`< 100 ms` zmiana wskaźnika `O(1)`'],
          ['Brama dostępu (`SVI`)', 'Timery HSRP `3 s / 10 s` (`10 s`)', 'HSRP + `standby bfd` (`150 ms`)', '`~150–250 ms` przejęcie VIP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'OSPF `fast-reroute per-prefix enable` działa poprawnie w konfiguracji, lecz `show ip route repair-paths` nie pokazuje ścieżki zapasowej `[RPR]` dla kluczowych Loopbacków w 4-węzłowym pierścieniu kwadratowym',
          causes: [
            'W 4-routerowym pierścieniu kwadratowym (`A-B`, `A-C`, `B-D`, `C-D` o równej cenie) najkrótsza trasa sąsiada `C` do `D` potrafi prowadzić przez `A` — łamiąc warunek bezpętlowości klasycznego IP LFA (`Metric(C,D) < Metric(C,A) + Metric(A,D)` przy określonych metrykach)!',
            'Lub warunek `fast-reroute per-prefix tie-break srlg required` odrzucił jedynego kandydata LFA współdzielącego ten sam tag `SRLG`.'
          ],
          resolution: [
            'Sprawdź procent pokrycia LFA w `show ip ospf fast-reroute` (`Coverage %`).',
            'Wdróż **Remote-LFA** (`fast-reroute per-prefix remote-lfa tunnel mpls-ldp`) lub **TI-LFA** (Segment Routing) w topologiach kwadratowych/pierścieniowych dla gwarantowanego 100% pokrycia.'
          ]
        },
        {
          symptom:
            'Po włączeniu `BGP PIC Edge` na parze routerów brzegowych WAN za iBGP Route Reflectorem (`RR`) awaria `Border-1` nadal powoduje `4–8 sekund` strat do zapasowego `Border-2`',
          causes: [
            'Bez **BGP Add-Path** (`RFC 7911`) na Route Reflectorze, sam RR rozsyła wewnętrznym routerom wyłącznie jedną najlepszą trasę (`Border-1`) — zostawiając je ślepe na zapasową ścieżkę przez `Border-2`, więc `PIC Edge` nie ma kandydata do wpisania w CEF!'
          ],
          resolution: [
            'Włącz `bgp additional-paths select backup` / `send` / `receive` zarówno na RR, jak i na routerach PE/brzegowych (lub `bgp advertise-best-external` na `Border-2`), aby CEF przechowywał obie ścieżki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `fast-reroute per-prefix enable` (standardowe IP LFA) osiąga `100%` pokrycia w topologii trójkąta, a potrafi spaść do `0%` dla wybranych celów w 4-węzłowym pierścieniu kwadratowym?',
          a: 'Klasyczne IP LFA (`RFC 5286`) wymaga sąsiada `N`, którego najkrótsza ścieżka do celu `D` NIE zawraca przez uszkodzony router źródłowy `S` (`Dist(N,D) < Dist(N,S) + Dist(S,D)`). W asymetrycznych kosztowo 4-węzłowych pierścieniach sąsiad po przeciwnej stronie kwadratu często ma najkrótszą drogę właśnie przez `S`, oblewając warunek LFA. Remote-LFA (tunel do `PQ-node`) lub Segment Routing **TI-LFA** (`RFC 8402`) gwarantują `100%` pokrycia w dowolnej topologii.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij algorytmicznie, w jaki sposób `BGP PIC Core` (`bgp recursion host`) osiąga konwergencję `< 100 ms` dla `900,000` prefiksów Internetu/WAN po awarii pojedynczego łącza IGP w rdzeniu.',
          a: 'Bez PIC wszystkie `900,000` wpisów CEF wskazuje płasko w dół aż do `TenGigabitEthernet1/0/1` — więc awaria wymusza przejście CPU rzędu `O(N)` aktualizujące `900,000` sprzętowych wpisów przyległości (`5–20 sekund`). `BGP PIC Core` wstawia jeden współdzielony pośredni obiekt Next-Hop (`Path-List -> BGP Next-Hop Loopback -> IGP Adjacency`): przy awarii podmiana **jednego** wskaźnika `O(1)` przełącza wszystkie `900,000` prefiksów w sprzęcie w kilka milisekund.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowi NIGDY nie wolno obiecywać „zerowej utraty pakietów” dla produkcyjnego projektu `BFD + LFA + BGP PIC`, nawet jeśli konwergencja kończy się w `180 ms`?',
          a: 'Przy prędkości liniowej `10 Gbps` (~812K–1.48M pps lub `1.25 GB/s`), w ciągu `180 ms` detekcji BFD (`3 x 50 ms` + przełączenie sprzętowe) sprzed aktywacji ścieżki zapasowej znika nawet `~225 MB` danych w locie (`~150,000` pakietów)! Uczciwa specyfikacja podaje gwarantowane okno detekcji i przełączenia (`~150–250 ms`), zamiast nierealnych obietnic zerowych strat (osiągalnych jedynie przy aktywnym dublowaniu ramek PRP/HSR).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `carrier-delay msec 0` na ciemnym włóknie P2P MUSI zawsze występować w parze z dodatnim opóźnieniem powrotu (`carrier-delay up 2`)?',
          a: '`carrier-delay msec 0` przyspiesza wykrycie **awarii łącza**, aby LFA/FRR natychmiast przejął ruch przy cięciu kabla optycznego. Ustawienie zerowego czasu również dla powrotu (`up 0`) przy niestabilnej wtyczce lub brudnym porcie powoduje setki przejść up/down na sekundę — niszcząc zysk z FRR i wywołując burze przeliczeń IGP/LDP/BGP. Okno `2–5 sekund` przy podniesieniu skutecznie tłumi migotanie warstwy fizycznej.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja budżetu konwergencji end-to-end poniżej 300 ms (`BFD + LFA + BGP PIC`)',
        objectives: [
          'Zweryfikować wstępnie policzone ścieżki naprawcze OSPF LFA `[RPR]` i pośrednie wskaźniki BGP PIC w CEF.',
          'Zmierzyć symulowaną lukę konwergencji przy BFD + FRR w porównaniu z timerami reaktywnymi.'
        ],
        steps: [
          'Skonfiguruj `BFD_SUBSECOND` (`50ms x 3`), `carrier-delay msec 0` + `up 2`, OSPF `fast-reroute per-prefix enable` oraz BGP `bgp recursion host` + `additional-paths install`.',
          'Sprawdź `show ip route repair-paths` oraz `show ip cef <prefix> detail` przed wprowadzeniem usterki, potwierdzając obecność ścieżek zapasowych.',
          'Zasymuluj awarię łącza głównego (`shut` lub czarna dziura transportu) i potwierdź płynne przejście ruchu na `[RPR]` / zapas PIC.'
        ]
      }
    }
  );
})();
