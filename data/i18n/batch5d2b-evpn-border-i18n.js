// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module I Localization (8 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic (NO regCat).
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
    'evpn-border-external',
    {
      name: 'Border Leaf і зовнішнє підключення',
      summary:
        'Архітектура виходу North-South для фабрики EVPN: Border Leaf проти Border Spine, мультитенантний VRF-Lite eBGP, оголошення Type-5 і маршруту за замовчуванням із vPC PIP, спільні сервіси через route leaking проти fusion router, інтеграція stateful NGFW, WAN/SD-WAN/Campus, симетрія ECMP та діагностика зовнішніх відмов.'
    },
    {
      name: 'Border Leaf i łączność zewnętrzna',
      summary:
        'Architektura ruchu wychodzącego North-South dla sieci EVPN: Border Leaf vs Border Spine, wielonajemczy VRF-Lite eBGP, rozgłaszanie Type-5 i trasy domyślnej z vPC PIP, usługi współdzielone przez route leaking vs fusion router, integracja stanowych NGFW, WAN/SD-WAN/Campus, symetria ECMP oraz diagnostyka awarii zewnętrznych.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-bl-border-leaf-vs-spine
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-border-leaf-vs-spine',
    {
      title: 'Архітектура Border Leaf проти Border Spine: виділений ToR, суміщений Border і домени відмови',
      designBrief:
        'Оцініть топології Dedicated Border Leaf, Collapsed Border-and-Service Leaf і Border Spine для виходу North-South в EVPN-VXLAN, балансуючи масштаб TCAM, ізоляцію відмов і межу з Multi-Site BGW/DCI (Batch 5D.2C).',
      overview:
        'Кожна фабрика VXLAN BGP EVPN має завершувати інкапсуляцію overlay і обмінюватися IP-префіксами із зовнішніми мережами — ядрами кампусу, корпоративними маршрутизаторами WAN або периметровими міжмережевими екранами. Архітектори обирають між трьома основними варіантами розміщення: **Dedicated Border Leafs** (звичайні Leaf-комутатори Clos, зʼєднані лише зі зовнішніми шлюзами та Spine), **Collapsed Border Leafs** (подвійного призначення, що обслуговують сервери/екрани разом з аплайнками WAN) і **Border Spines** (Spine з інтерфейсами VTEP NVE і VRF-Lite/eBGP пірингом). Помилковий вибір змішує домени відмови транзитного underlay з таблицями маршрутизації орендарів і створює вузькі місця TCAM чи зони ураження під час оновлень.',
      keyConcepts: [
        {
          term: 'Dedicated Border Leaf (узгоджений із Clos вихід)',
          detail: 'У референтних архітектурах Cisco Clos **Dedicated Border Leafs** працюють як стандартні VTEP (`interface nve1`) на один крок нижче Spine. Вони не містять серверних VLAN, тримають лише потрібні для North-South VRF орендарів (`L3VNI` + `VRF`) та ізолюють зовнішню нестабільність BGP/OSPF, ACL захисту від DDoS і обслуговування міжмережевих екранів від обчислювальних стійок.'
        },
        {
          term: 'Компроміс Collapsed Border Leaf проти Dedicated Border',
          detail: 'Невеликі та середні фабрики часто розгортають **Collapsed Border Leafs**, поєднуючи на одній парі комутаторів порти серверів чи DMZ та зовнішні канали WAN. Це економить два комутатори Nexus 9300, але обʼєднує апаратні таблиці **LPM/Host TCAM**, буферні пули та радіус ураження ISSU/перезавантаження між доступом серверів і виходом із фабрики.'
        },
        {
          term: 'Ризики Border Spine та межа з Multi-Site',
          detail: 'Розміщення VTEP, VRF орендарів і зовнішньої маршрутизації на **Border Spines** змушує Spine виконувати інкапсуляцію/декапсуляцію VXLAN і зберігати кожен маршрут L3VNI, руйнуючи чистий поділ транзитного underlay і overlay. Зауважте, що **Multi-Site Border Gateways (BGW)** для міжфабричного DCI VXLAN-до-VXLAN є окремою роллю і розглядаються в Batch 5D.2C.'
        }
      ],
      architectureDetails: [
        {
          title: 'Профіль TCAM і апаратного масштабування',
          detail: 'Border Leaf зберігають зовнішні префікси BGP (зведені маршрути WAN, маршрути за замовчуванням до Інтернету або партнерські маршрути) в усіх вихідних VRF поряд із фабричними Type-2 `/32` і Type-5. Dedicated Border Leafs (наприклад, Nexus 93180YC-FX3 чи 9336C-FX2) можуть виділяти LPM-орієнтовані шаблони памʼяті (`system routing template-vxlan-scale`) без вичерпання таблиць MAC/хостів на обчислювальних ToR.'
        },
        {
          title: 'Чистота транзитного underlay на рівні Spine',
          detail: 'Утримання Spine виключно у **default VRF** як IP-маршрутизаторів underlay і BGP EVPN Route Reflector (`retain route-target all`) гарантує детерміновану апаратну комутацію, безшовне обслуговування Spine (`graceful-shutdown`) та рівномірний ECMP-розподіл у бік резервованих пар Border Leaf.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перетворюйте робочий Spine на Border Spine без перевірки апаратної підтримки інкапсуляції/декапсуляції VXLAN на лінійних картах (наприклад, Nexus 9500 `-EX`/`-FX`/`-GX` проти чисто транзитних модулів) і ємності LPM TCAM. Змішування зовнішніх флепів BGP безпосередньо на Spine створює ризик перевантаження CPU control plane і дестабілізації внутрішньофабричного EVPN Route Reflection.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час впровадження Dedicated Border Leafs у наявну фабрику або міграції виходу з Collapsed Leafs спершу оголошуйте зовнішні префікси з вищим `MED` / довшим `AS-Path` на новій парі Border, зніміть `checkpoint pre-border-role` та тримайте попередній зовнішній піринг активним у резерві для миттєвого зворотного перемикання.'
        }
      ],
      cliTitles: [
        'Базовий профіль EVPN та underlay Spine-аплайнків для Dedicated Border Leaf (Simulated evidence)',
        'Перевірка ролі Border: аудит underlay, NVE L3VNI та ізоляції Spine RR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` показує `State: Up` із `Source-Interface: loopback1 (10.255.1.21)`, `show nve vni` виводить лише `L3 [VRF]` VNI (`50001`, `50002`) у стані `Up` на Dedicated Border Leaf, а `show bgp l2vpn evpn summary` підтверджує встановлені iBGP-сесії до stateless Spine Route Reflector.',
      comparisonTable: {
        title: 'Порівняння Border Leaf, Collapsed Border, Border Spine і межі Multi-Site BGW',
        headers: ['Архітектурна роль', 'Розміщення VTEP (`nve1`)', 'Радіус ураження та вплив на TCAM', 'Рекомендований сценарій'],
        rows: [
          ['Dedicated Border Leaf', 'Виділена пара Leaf (без серверних портів)', 'Ізольована зовнішня нестабільність; максимум LPM/ACL ресурсу', 'Середні й великі корпоративні та мультитенантні фабрики ЦОД'],
          ['Collapsed Border Leaf', 'Спільно з портами обчислень або DMZ', 'Збої WAN і перезавантаження впливають на локальні хости', 'Компактні поди на 4–8 Leaf за жорстких лімітів стійок/бюджету'],
          ['Border Spine', 'На Spine-комутаторах разом з underlay', 'Високий ризик: Spine тримають VRF FIB та VXLAN encap', 'Невеликі застарілі фабрики без вільних портів Leaf'],
          ['Multi-Site BGW (Batch 5D.2C)', 'Виділена пара шлюзів між фабриками', 'Термінує VXLAN сайту та переінкапсулює DCI VXLAN', 'Міжмайданчикове active/active розтягнення та мультирегіональний DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік North-South не досягає Border Leaf після додавання Dedicated Border Leafs, хоча пінги Spine-Leaf underlay працюють',
          causes: [
            'На Dedicated Border Leaf пропущено `member vni 50001 associate-vrf` під `interface nve1` або команду `nv overlay evpn`.',
            'На Spine Route Reflector відсутня команда `retain route-target all` у `address-family l2vpn evpn`, тому маршрути Type-5 відкидаються через відсутність локальних VRF.'
          ],
          resolution: [
            'Переконайтеся через `show nve vni` на Border Leafs, що `L3 [VRF_CORP]` перебуває у стані `Up`, а транзитний SVI `vlan 3001` має статус `up/up` з `ip forward`.',
            'Перевірте наявність `retain route-target all` у секції `router bgp 65100 -> address-family l2vpn evpn` на кожному Spine RR.'
          ]
        },
        {
          symptom: 'На Collapsed Border Leaf зʼявляються втрати пакетів або збої встановлення маршрутів BGP L2VPN після імпорту 40 000 маршрутів WAN',
          causes: [
            'Таблиця зовнішніх префіксів WAN вичерпала стандартні сегменти host/LPM TCAM, спільні з локальними MAC/ARP записами серверів.',
            'Профіль `system routing` за замовчуванням виділив занадто багато місця під L2-хости замість LPM-префіксів.'
          ],
          resolution: [
            'Перевірте заповнення LPM-таблиці через `show hardware profile status` / `show system internal forwarding table utilization`.',
            'Агрегуйте зовнішні префікси на межі WAN або перенесіть зовнішній піринг на Dedicated Border Leafs із LPM-оптимізованими шаблонами.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Введення Dedicated Border Leaf та перевірка stateless-архітектури Spine',
        objectives: [
          'Розгорнути пару Dedicated Border Leaf (`BL1`/`BL2`), підключену лише до Spine і зовнішніх маршрутизаторів',
          'Переконатися, що Spine RR залишаються без VRF, віддзеркалюючи маршрути Type-5 між Compute Leafs і Border Leafs'
        ],
        steps: [
          'Налаштуйте `loopback0`, `loopback1`, `nv overlay evpn` та `interface nve1` із `member vni 50001 associate-vrf` на `BL1` і `BL2`.',
          'Перевірте на Spine-1/Spine-2, що `show vrf` містить лише `default` і `management`, тоді як `show bgp l2vpn evpn` зберігає префікси Type-5 від `BL1`/`BL2`.',
          'Виміряйте збіжність перемикання North-South під час виведення `BL1` командою `router bgp 65100 -> graceful-shutdown`, коли Compute Leafs переходять на `BL2`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому референтні дизайни Cisco Nexus 9000 EVPN надають перевагу Dedicated Border Leafs замість Border Spines?',
          a: 'B1-B2: Винесення зовнішньої маршрутизації зі Spine зберігає простоту рівня Spine і захищає всю фабрику від зовнішніх збоїв. Деталі Senior: Dedicated Border Leafs функціонують як стандартні VTEP на рівні Leaf, тому Spine залишаються чистими транзитними IP-маршрутизаторами default VRF та EVPN Route Reflector без VRF орендарів, L3VNI чи зовнішніх ACL/NAT. Це ізолює флепи BGP, навантаження TCAM та обслуговування міжмережевих екранів від внутрішньофабричного трафіку East-West.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли прийнятним є Collapsed Border Leaf і яке операційне обмеження він створює?',
          a: 'B1-B2: Collapsed Border Leaf економить обладнання в малих подах, але порти хостів і канали WAN ділять один домен відмови. Деталі Senior: У стартовому Clos на 4 Leaf розміщення серверів або DMZ на Border Leaf дозволяє не купувати додаткову пару комутаторів. Проте будь-яке оновлення NX-OS, вичерпання LPM TCAM маршрутами WAN або DDoS по зовнішньому каналу безпосередньо зачіпає підключені сервери.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається на Spine Route Reflector, якщо на ньому немає жодного локального VRF орендаря і пропущено `retain route-target all`?',
          a: 'B1-B2: Spine відкидає маршрути EVPN перед тим, як передати їх іншим Leaf. Деталі Senior: За замовчуванням реалізації BGP VPN/EVPN виконують автоматичну фільтрацію Route Target (RFC 4684 / NX-OS RT retention) і відхиляють вхідні Type-2/Type-5 NLRI, чиї Route Target не збігаються з жодним локальним VRF. Оскільки stateless Spine не мають tenant VRF, `retain route-target all` під `address-family l2vpn evpn` є обовʼязковою.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим архітектурно відрізняється Border Leaf однієї фабрики від Multi-Site Border Gateway (BGW)?',
          a: 'B1-B2: Border Leaf знімає заголовок VXLAN для виходу звичайного IP назовні, тоді як Multi-Site BGW зʼєднує VXLAN між двома окремими сайтами EVPN. Деталі Senior: Звичайний Border Leaf термінує VXLAN на `nve1` і передає нативні IP/802.1Q пакети через VRF-Lite eBGP до WAN, кампусу чи NGFW. Multi-Site BGW із Batch 5D.2C використовує спеціальні інтерфейси `multisite border-gateway` для переінкапсуляції VXLAN між майданчиками з переписом VTEP next-hop і збереженням наскрізної ізоляції VNI/EVPN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura Border Leaf vs Border Spine: dedykowany ToR, Collapsed Border i domeny awarii',
      designBrief:
        'Oceń topologie Dedicated Border Leaf, Collapsed Border-and-Service Leaf i Border Spine dla ruchu North-South w EVPN-VXLAN, równoważąc skalę TCAM, izolację awarii oraz granicę względem Multi-Site BGW/DCI (Batch 5D.2C).',
      overview:
        'Każda sieć VXLAN BGP EVPN musi w pewnym punkcie zakończyć enkapsulację overlay i wymieniać prefiksy IP z sieciami zewnętrznymi — rdzeniami kampusu, routerami WAN lub zaporami brzegowymi. Architekci wybierają spośród trzech głównych ról: **Dedicated Border Leafs** (standardowe przełączniki Leaf w Clos podłączone wyłącznie do bram zewnętrznych i warstwy Spine), **Collapsed Border Leafs** (łączące porty serwerowe/zapór z łączami WAN) oraz **Border Spines** (przełączniki Spine utrzymujące interfejsy VTEP NVE oraz peering VRF-Lite/eBGP). Błędny wybór miesza domeny awarii tranzytowego underlay z tablicami routingu najemców, tworząc wąskie gardła TCAM i szerszy promień rażenia przy aktualizacjach.',
      keyConcepts: [
        {
          term: 'Dedicated Border Leaf (wyjście spójne z architekturą Clos)',
          detail: 'W referencyjnych projektach Cisco Clos **Dedicated Border Leafs** działają jako standardowe VTEP (`interface nve1`) jeden skok poniżej Spine. Nie obsługują serwerowych sieci VLAN, przechowują wyłącznie VRF najemców wymagające wyjścia North-South (`L3VNI` + `VRF`) oraz izolują zewnętrzne zmiany BGP/OSPF, reguły ACL i prace na zaporach od szaf obliczeniowych.'
        },
        {
          term: 'Kompromis Collapsed Border Leaf vs Dedicated Border',
          detail: 'Mniejsze i średnie wdrożenia często stosują **Collapsed Border Leafs**, łącząc na jednej parze przełączników porty obliczeniowe lub DMZ z łączami WAN. Pozwala to zaoszczędzić parę przełączników Nexus 9300, lecz współdzieli sprzętowe tablice **LPM/Host TCAM**, pule buforów oraz strefę awarii przy aktualizacjach ISSU lub restartach między dostępem serwerów a brzegiem sieci.'
        },
        {
          term: 'Ryzyka Border Spine i granica z Multi-Site',
          detail: 'Umieszczenie VTEP, VRF najemców i routingu zewnętrznego na **Border Spines** zmusza warstwę Spine do enkapsulacji/dekapsulacji VXLAN oraz utrzymywania wszystkich tras L3VNI, zacierając rozdział między bezstanowym underlay a warstwą overlay. **Multi-Site Border Gateways (BGW)** dla międzylokalizacyjnego DCI VXLAN-do-VXLAN stanowią odrębną rolę omawianą w Batch 5D.2C.'
        }
      ],
      architectureDetails: [
        {
          title: 'Profil TCAM i skalowanie sprzętowe',
          detail: 'Border Leaf przechowują zewnętrzne prefiksy BGP (agregacje WAN, trasy domyślne do Internetu lub prefiksy partnerskie) we wszystkich VRF wyjściowych obok tras fabric Type-2 `/32` i Type-5. Dedicated Border Leafs (np. Nexus 93180YC-FX3 lub 9336C-FX2) mogą wykorzystywać profile nastawione na LPM (`system routing template-vxlan-scale`) bez ograniczania miejsca na adresy MAC/hosty w przełącznikach ToR.'
        },
        {
          title: 'Czystość tranzytowego underlay na warstwie Spine',
          detail: 'Utrzymywanie warstwy Spine wyłącznie w **default VRF** jako routerów IP underlay oraz BGP EVPN Route Reflector (`retain route-target all`) zapewnia przewidywalne przekazywanie sprzętowe, bezprzerwowe utrzymanie (`graceful-shutdown`) oraz równomierne rozkładanie ruchu ECMP do redundantnych par Border Leaf.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przekształcaj produkcyjnego przełącznika Spine w Border Spine bez weryfikacji sprzętowej obsługi enkapsulacji/dekapsulacji VXLAN na kartach liniowych (np. Nexus 9500 `-EX`/`-FX`/`-GX` vs moduły bez VTEP) oraz pojemności LPM TCAM. Mieszanie zewnętrznych zmian BGP bezpośrednio na Spine grozi przeciążeniem CPU control plane i niestabilnością EVPN Route Reflection.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wdrażając Dedicated Border Leafs w istniejącej sieci lub przenosząc wyjście z Collapsed Leafs, najpierw rozgłaszaj zewnętrzne prefiksy z wyższym `MED` / dłuższym `AS-Path` na nowej parze Border, utwórz `checkpoint pre-border-role` i zachowaj stary peering w gotowości do natychmiastowego powrotu.'
        }
      ],
      cliTitles: [
        'Bazowy profil EVPN oraz łączy underlay Spine dla Dedicated Border Leaf (Simulated evidence)',
        'Weryfikacja roli Border: audyt underlay, NVE L3VNI oraz izolacji Spine RR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` zgłasza `State: Up` z `Source-Interface: loopback1 (10.255.1.21)`, `show nve vni` wymienia wyłącznie `L3 [VRF]` VNI (`50001`, `50002`) jako `Up` na Dedicated Border Leaf, a `show bgp l2vpn evpn summary` potwierdza zestawione sesje iBGP do bezstanowych Spine Route Reflector.',
      comparisonTable: {
        title: 'Porównanie Border Leaf, Collapsed Border, Border Spine oraz granicy Multi-Site BGW',
        headers: ['Rola architektoniczna', 'Umiejscowienie VTEP (`nve1`)', 'Zasięg awarii i wpływ na TCAM', 'Zalecane zastosowanie'],
        rows: [
          ['Dedicated Border Leaf', 'Dedykowana para Leaf (bez portów serwerowych)', 'Izolacja zmian zewnętrznych; maksimum zasobów LPM/ACL', 'Średnie i duże korporacyjne oraz wielonajemcze centra danych'],
          ['Collapsed Border Leaf', 'Współdzielony z portami obliczeniowymi lub DMZ', 'Awarie WAN i restarty wpływają na lokalne hosty', 'Małe pody 4–8 Leaf przy ścisłych limitach szaf/budżetu'],
          ['Border Spine', 'Na przełącznikach Spine obok routingu underlay', 'Wysokie ryzyko: Spine utrzymuje VRF FIB i VXLAN encap', 'Małe starsze wdrożenia bez wolnych portów Leaf'],
          ['Multi-Site BGW (Batch 5D.2C)', 'Dedykowana para bram między sieciami', 'Terminuje VXLAN lokalizacji i reenkapsuluje DCI VXLAN', 'Rozciągnięcie active/active między DC oraz DCI wieloregionalne']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch North-South nie dociera do Border Leaf po dodaniu Dedicated Border Leafs, mimo że pingi underlay Spine-Leaf działają',
          causes: [
            'Na Dedicated Border Leaf pominięto `member vni 50001 associate-vrf` pod `interface nve1` lub polecenie `nv overlay evpn`.',
            'Spine Route Reflector nie ma `retain route-target all` pod `address-family l2vpn evpn`, przez co odrzuca trasy Type-5 z powodu braku lokalnych VRF.'
          ],
          resolution: [
            'Sprawdź poleceniem `show nve vni` na Border Leafs, że `L3 [VRF_CORP]` ma stan `Up`, a tranzytowy SVI `vlan 3001` jest `up/up` z `ip forward`.',
            'Potwierdź konfigurację `retain route-target all` w `router bgp 65100 -> address-family l2vpn evpn` na każdym Spine RR.'
          ]
        },
        {
          symptom: 'Collapsed Border Leaf gubi pakiety lub nie instaluje tras BGP L2VPN po imporcie 40 000 tras WAN',
          causes: [
            'Tablica zewnętrznych prefiksów WAN wyczerpała domyślne sekcje host/LPM TCAM współdzielone z lokalnymi wpisami MAC/ARP serwerów.',
            'Domyślny profil `system routing` przydzielił zbyt dużo miejsca na hosty L2 kosztem najdłuższych prefiksów LPM.'
          ],
          resolution: [
            'Zweryfikuj wykorzystanie tablicy LPM przez `show hardware profile status` / `show system internal forwarding table utilization`.',
            'Zagreguj prefiksy zewnętrzne na brzegu WAN lub przenieś peering zewnętrzny na Dedicated Border Leafs z profilami LPM.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie Dedicated Border Leaf i walidacja bezstanowości warstwy Spine',
        objectives: [
          'Wdrożyć parę Dedicated Border Leaf (`BL1`/`BL2`) podłączoną wyłącznie do Spine i routerów zewnętrznych',
          'Potwierdzić, że Spine RR pozostają wolne od VRF, przekazując trasy Type-5 między Compute Leafs a Border Leafs'
        ],
        steps: [
          'Skonfiguruj `loopback0`, `loopback1`, `nv overlay evpn` oraz `interface nve1` z `member vni 50001 associate-vrf` na `BL1` i `BL2`.',
          'Sprawdź na Spine-1/Spine-2, że `show vrf` zawiera tylko `default` i `management`, natomiast `show bgp l2vpn evpn` przechowuje prefiksy Type-5 z `BL1`/`BL2`.',
          'Zmierz czas zbieżności ruchu North-South podczas odciążania `BL1` przez `router bgp 65100 -> graceful-shutdown`, gdy Compute Leafs przełączają się na `BL2`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego projekty referencyjne Cisco Nexus 9000 EVPN preferują Dedicated Border Leafs zamiast Border Spines?',
          a: 'B1-B2: Usunięcie routingu zewnętrznego ze Spine utrzymuje prostotę warstwy Spine i chroni całą sieć przed zewnętrznymi zakłóceniami. Szczegóły Senior: Dedicated Border Leafs działają jako standardowe VTEP w warstwie Leaf, dzięki czemu Spine pozostają czystymi routerami tranzytowymi IP w default VRF i Route Reflectorami EVPN bez VRF najemców, L3VNI czy zewnętrznych ACL/NAT. Izoluje to wahania BGP, obciążenie TCAM i prace na zaporach od ruchu East-West.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy Collapsed Border Leaf jest akceptowalny i jakie ograniczenie operacyjne wprowadza?',
          a: 'B1-B2: Collapsed Border Leaf oszczędza sprzęt w małych podach, ale porty serwerowe i łącza WAN dzielą tę samą domenę awarii. Szczegóły Senior: W małym Clos złożonym z 4 Leaf umieszczenie serwerów lub DMZ na Border Leaf eliminuje koszt dodatkowej pary przełączników. Jednak każda aktualizacja NX-OS, wyczerpanie LPM TCAM przez trasy WAN lub atak DDoS na łączu zewnętrznym bezpośrednio wpływa na podpięte serwery.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się dzieje na Spine Route Reflector, jeśli nie posiada lokalnych VRF najemców i brakuje `retain route-target all`?',
          a: 'B1-B2: Spine odrzuca trasy EVPN przed ich odbiciem do pozostałych przełączników Leaf. Szczegóły Senior: Domyślnie implementacje BGP VPN/EVPN stosują automatyczne filtrowanie Route Target (RFC 4684 / NX-OS RT retention) i odrzucają przychodzące NLRI Type-2/Type-5, których Route Target nie pasuje do żadnego lokalnego VRF. Ponieważ bezstanowe Spine nie konfigurują VRF najemców, `retain route-target all` w `address-family l2vpn evpn` jest obowiązkowe.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym architektonicznie różni się Border Leaf pojedynczej sieci od Multi-Site Border Gateway (BGW)?',
          a: 'B1-B2: Border Leaf zdejmuje VXLAN, aby wysłać zwykły ruch IP na zewnątrz, podczas gdy Multi-Site BGW łączy VXLAN między dwiema odrębnymi sieciami EVPN. Szczegóły Senior: Klasyczny Border Leaf kończy nagłówek VXLAN na `nve1` i przekazuje natywne pakiety IP/802.1Q przez VRF-Lite eBGP do WAN, kampusu lub NGFW. Multi-Site BGW z Batch 5D.2C wykorzystuje interfejsy `multisite border-gateway` do reenkapsulacji VXLAN między lokalizacjami z przepisaniem next-hopów VTEP i zachowaniem pełnej izolacji VNI/EVPN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-bl-vrf-lite-ebgp-handoff
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-vrf-lite-ebgp-handoff',
    {
      title: 'Зовнішнє підключення з урахуванням орендарів: VRF-Lite eBGP-передача та інтеграція L3VNI',
      designBrief:
        'Побудуйте наскрізне мультитенантне розділення Layer 3 від EVPN L3VNI до зовнішніх маршрутизаторів або міжмережевих екранів за допомогою 802.1Q VRF-Lite субінтерфейсів, виділених маршрутизованих портів та eBGP-сесій для кожного VRF.',
      overview:
        'Збереження ізоляції орендарів за межами EVPN-VXLAN вимагає **VRF-Lite**: відображення кожного фабричного IP-VRF (`L3VNI`) на окремий зовнішній маршрутизований інтерфейс або 802.1Q субінтерфейс (`Ethernet1/49.3901`, `Port-Channel10.3901`) у парі з незалежною eBGP-сесією всередині `router bgp -> vrf <tenant>`. На Border Leaf NX-OS прозоро поєднує два світи: всередині фабрики префікси орендаря прямують через VXLAN з інкапсуляцією VRF L3VNI (`50001`, `50002`); за межами фабрики звичайні IP-пакети з тегами 802.1Q проходять окремими L3-субінтерфейсами, тому перекривні адреси RFC 1918 (`10.10.10.0/24`) ніколи не стикаються.',
      keyConcepts: [
        {
          term: '802.1Q субінтерфейси VRF-Lite (`encapsulation dot1q`)',
          detail: 'Один фізичний маршрутизований аплайнк 25G/100G (`no switchport`) або L3 Port-Channel обслуговує багато VRF орендарів через логічні субінтерфейси (`interface Ethernet1/49.3901`, `encapsulation dot1q 3901`, `vrf member VRF_CORP`). Кожен субінтерфейс має власну `/30` або `/31` підмережу пірингу та незалежний контекст ARP/FIB.'
        },
        {
          term: 'Двонапрямлена трансляція EVPN у eBGP',
          detail: 'На Border Leaf у `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` працює `advertise l2vpn evpn`. Маршрути, отримані через eBGP від зовнішнього сусіда (`10.250.101.2`), потрапляють до `VRF_CORP` IPv4 RIB і автоматично експортуються в `l2vpn evpn` як **EVPN Route Type-5** із мітками `L3VNI 50001` та `RT 65100:50001`. І навпаки, фабричні Type-2 `/32` та Type-5 підмережі передаються назовні до eBGP-сусіда.'
        },
        {
          term: 'Обовʼязковість транзитного SVI L3VNI на Border Leafs',
          detail: 'Навіть якщо Dedicated Border Leaf не має серверних VLAN, на ньому **обовʼязково** потрібно налаштувати `vlan 3001 -> vn-segment 50001`, `interface Vlan3001 -> vrf member VRF_CORP -> ip forward` і `interface nve1 -> member vni 50001 associate-vrf`. Без транзитного SVI L3VNI мікросхема Cloud Scale ASIC не зможе виконувати Symmetric IRB encap/decap для цього орендаря.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запобігання роздуванню зовнішніх eBGP-таблиць маршрутами `/32`',
          detail: 'Оскільки Symmetric IRB імпортує хостові маршрути Type-2 `/32` у таблицю `VRF_CORP` на Border Leaf, пряме оголошення `VRF_CORP` на зовнішній WAN-маршрутизатор виллє туди тисячі `/32` маршрутів. Застосовуйте вихідний `route-map` або `aggregate-address 10.10.0.0/16 summary-only` на зовнішньому eBGP-сусіді, щоб фабрику залишали лише чисті зведені підмережі.'
        },
        {
          title: 'Гігієна AS-Path і Next-Hop-Self',
          detail: 'В iBGP EVPN фабриці (`AS 65100`) Border Leaf отримують фабричні маршрути Type-5 із next-hop віддалених Leaf VTEP і автоматично оголошують їх зовнішнім eBGP-сусідам (`AS 65200`) зі своєю IP-адресою субінтерфейсу як next-hop. При роботі зі сторонніми ASN переконайтеся, що `send-community extended` не передається назовні без потреби.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не використовуйте для `encapsulation dot1q <id>` на L3-субінтерфейсі VRF-Lite той **самий** VLAN ID, що вже зайнятий активним L2 `vlan <id>` із `vn-segment` або транком на тому ж комутаторі — NX-OS відхилить перетин або викличе конфлікт апаратного розподілу VLAN. Виділіть окремий діапазон VLAN (наприклад, `3900–3999`) виключно під теги L3-субінтерфейсів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед додаванням нових субінтерфейсів VRF-Lite або зміною вихідних фільтрів BGP виконайте `checkpoint pre-vrflite-handoff` і піднімайте нові eBGP-сесії у `shutdown` (або з блокуючим `route-map`) до перевірки параметрів `show bgp vrf <name> neighbors`; відкат виконується однією командою `rollback running-config checkpoint pre-vrflite-handoff`.'
        }
      ],
      cliTitles: [
        '802.1Q субінтерфейси VRF-Lite та eBGP-передача для кожного орендаря на Border Leaf (Simulated evidence)',
        'Перевірка eBGP-сусідів VRF-Lite, субінтерфейсів та експорту EVPN Type-5 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf VRF_CORP ipv4 unicast summary` показує сусіда `10.250.101.2` у стані `Established`, `advertised-routes` містить агрегат `10.10.0.0/16` (пригнічуючи `/32` хостові маршрути), а `show bgp l2vpn evpn route-type 5 vrf VRF_CORP` підтверджує переоголошення зовнішніх префіксів у EVPN з `L3VNI 50001`.',
      comparisonTable: {
        title: 'Варіанти фізичних інтерфейсів VRF-Lite на Border Leafs Cisco Nexus 9000',
        headers: ['Модель передачі', 'Конструкція конфігурації', 'Переваги', 'Обмеження та режими відмови'],
        rows: [
          ['802.1Q L3-субінтерфейси', '`no switchport` + `Eth1/49.3901` (`encap dot1q`)', 'Масштабує десятки VRF через один лінк 25G/100G', 'Відмова одного порту зачіпає всі VRF на лінку; резервуйте VLAN ID'],
          ['L3 Port-Channel субінтерфейси', '`interface port-channel 10.3901` (`LACP`)', 'Резервування лінків + масштаб мультитенантності', 'Потребує LACP на сусіді; ризик поляризації хешу за малої кількості потоків'],
          ['Окремі фізичні порти на VRF', 'Окремий `no switchport` лінк на кожен VRF', 'Жорстка фізична ізоляція та QoS на орендаря', 'Витрачає 2x порти на орендаря на кожен Border Leaf; низька щільність'],
          ['SVI поверх vPC-транку', 'L2 vPC-транк + `interface Vlan3901`', 'Дозволяє active/active L2 подвійне підключення до кластера', 'Вимагає `layer3 peer-router` та уважного контролю STP/симетрії маршрутизації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішня eBGP-сесія у `VRF_CORP` застрягає в `Active` або `Idle`, хоча порт `Eth1/49` має статус `up/up`',
          causes: [
            'Розбіжність тегу 802.1Q між `encapsulation dot1q 3901` на Border Leaf і субінтерфейсом зовнішнього сусіда.',
            'VLAN ID `3901` субінтерфейсу конфліктує з наявним L2 `vlan 3001`/`3901` на комутаторі Nexus 9000.'
          ],
          resolution: [
            'Переконайтеся через `show interface Ethernet1/49.3901`, що статус `up/up`, і звірте точний тег `dot1q` з обох боків.',
            'Перевірте `show vlan id 3901`, чи не активний він як L2 VLAN, та за потреби перенесіть у незайнятий зарезервований діапазон.'
          ]
        },
        {
          symptom: 'Зовнішні префікси присутні в `show ip route vrf VRF_CORP` на Border Leaf, але Compute Leafs їх не отримують',
          causes: [
            'Пропущено `advertise l2vpn evpn` у `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`.',
            'На Border Leaf бракує `route-target export 65100:50001 evpn` або Spine RR відкидає цей RT.'
          ],
          resolution: [
            'Додайте `advertise l2vpn evpn` у `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Виконайте `show bgp l2vpn evpn route-type 5` на Border Leaf і Compute Leaf для перевірки генерації Type-5 та збігу RT.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Двотенантний VRF-Lite eBGP на субінтерфейсах із пригніченням хостових маршрутів',
        objectives: [
          'Налаштувати `VRF_CORP` і `VRF_PCI` поверх `Eth1/49.3901` і `Eth1/49.3902`',
          'Пригнітити `/32` хостові маршрути EVPN у бік зовнішнього ядра та експортувати зовнішні маршрути як Type-5 у EVPN'
        ],
        steps: [
          'Створіть транзитні L3VNI VLAN/SVI (`Vlan3001`/`Vlan3002`) і привʼяжіть `Eth1/49.3901` (`VRF_CORP`) та `Eth1/49.3902` (`VRF_PCI`) до зовнішнього маршрутизатора.',
          'Увімкніть `advertise l2vpn evpn` та `aggregate-address ... summary-only` в обох VRF під `router bgp 65100`.',
          'Переконайтеся, що зовнішній маршрутизатор бачить лише агрегати `/16` на VRF, а Compute Leafs отримують зовнішні префікси через `L3VNI 50001`/`50002`.'
        ]
      },
      interviewQA: [
        {
          q: 'Як VRF-Lite зберігає мультитенантну ізоляцію при виході з фабрики EVPN-VXLAN?',
          a: 'B1-B2: VRF-Lite використовує окремі субінтерфейси та BGP-сесії для кожного VRF орендаря, щоб IP-простори клієнтів не перетинались за межами фабрики. Деталі Senior: Усередині фабрики орендарі розділені заголовками L3VNI та таблицями IP-VRF. На Border Leaf кожен tenant VRF привʼязується до власного 802.1Q субінтерфейсу (`encapsulation dot1q`) або виділеного L3-порту й веде ізольовану eBGP-сесію в `router bgp -> vrf <name>`, унеможливлюючи злиття перекривних адрес RFC 1918.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо Dedicated Border Leaf без жодного локального сервера все одно потребує L3VNI VLAN та `interface Vlan<id>` з `ip forward`?',
          a: 'B1-B2: NX-OS використовує транзитний VLAN і SVI для привʼязки VRF до апаратної VXLAN-комутації. Деталі Senior: Навіть за відсутності портів доступу до хостів Cloud Scale ASIC у NX-OS відображає кожен `L3VNI` (`member vni 50001 associate-vrf`) через внутрішній транзитний bridge-domain (`vlan 3001 -> vn-segment 50001`) та `interface Vlan3001` із `vrf member VRF_CORP` і `ip forward`. Без цього апаратна інкапсуляція/декапсуляція Symmetric IRB Type-5 не працюватиме.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому перед оголошенням tenant VRF на зовнішній WAN-маршрутизатор через VRF-Lite необхідно пригнічувати хостові маршрути EVPN Type-2 `/32`?',
          a: 'B1-B2: Інакше тисячі окремих IP-маршрутів серверів заповнять таблицю WAN і створюватимуть флепи під час запуску чи міграції кожної ВМ. Деталі Senior: Symmetric IRB наповнює RIB кожного VRF на Border Leaf маршрутами `/32` з оновлень Type-2 MAC/IP. Без `aggregate-address <subnet> summary-only` або prefix-list фільтрації на вихідному VRF-Lite eBGP-сусіді маршрутизатори WAN зазнають масового навантаження під час подій vMotion.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо адміністратор повторно використає ID фабричного L2 VLAN як `encapsulation dot1q` ID на L3-субінтерфейсі Border Leaf?',
          a: 'B1-B2: NX-OS відхилить перетин або порушить пересилання трафіку в цьому VLAN. Деталі Senior: На Cisco Nexus 9000 ідентифікатори VLAN належать до спільного простору імен платформи. Повторне використання активного L2 `vn-segment` VLAN ID на субінтерфейсі `no switchport` призводить до помилок резервування у control plane або конфліктів bridge-domain в апаратурі. Найкраща практика — резервувати окремий блок (наприклад, `3900–3999`) виключно для dot1q-тегів VRF-Lite.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Łączność zewnętrzna z separacją najemców: VRF-Lite eBGP i integracja L3VNI',
      designBrief:
        'Zbuduj pełną wielonajemczą separację Layer 3 od EVPN L3VNI do zewnętrznych routerów lub zapór sieciowych przy użyciu podinterfejsów 802.1Q VRF-Lite, dedykowanych portów routowanych oraz sesji eBGP dla każdego VRF.',
      overview:
        'Zachowanie izolacji najemców poza granicą EVPN-VXLAN wymaga mechanizmu **VRF-Lite**: przypisania każdego fabrycznego IP-VRF (`L3VNI`) do dedykowanego zewnętrznego interfejsu routowanego lub podinterfejsu 802.1Q (`Ethernet1/49.3901`, `Port-Channel10.3901`) wraz z niezależną sesją eBGP wewnątrz `router bgp -> vrf <tenant>`. Na Border Leaf NX-OS płynnie łączy dwa światy: wewnątrz sieci prefiksy najemcy wędrują w tunelach VXLAN z nagłówkiem L3VNI (`50001`, `50002`), natomiast na zewnątrz natywne pakiety IP z tagami 802.1Q przechodzą osobnymi podinterfejsami L3, dzięki czemu nakładające się adresy RFC 1918 (`10.10.10.0/24`) nigdy nie kolidują.',
      keyConcepts: [
        {
          term: 'Podinterfejsy 802.1Q VRF-Lite (`encapsulation dot1q`)',
          detail: 'Pojedyncze fizyczne łącze routowane 25G/100G (`no switchport`) lub L3 Port-Channel obsługuje wielu najemców poprzez logiczne podinterfejsy (`interface Ethernet1/49.3901`, `encapsulation dot1q 3901`, `vrf member VRF_CORP`). Każdy podinterfejs ma własną podsieć `/30` lub `/31` oraz niezależną tablicę ARP i FIB.'
        },
        {
          term: 'Dwukierunkowa translacja EVPN do eBGP',
          detail: 'Na Border Leaf w `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` działa `advertise l2vpn evpn`. Trasy otrzymane przez eBGP od sąsiada zewnętrznego (`10.250.101.2`) trafiają do `VRF_CORP` IPv4 RIB i są automatycznie eksportowane do `l2vpn evpn` jako **trasy Type-5** z `L3VNI 50001` oraz `RT 65100:50001`. W drugą stronę trasy Type-2 `/32` i Type-5 są rozgłaszane na zewnątrz.'
        },
        {
          term: 'Wymóg tranzytowego SVI L3VNI na Border Leafs',
          detail: 'Mimo że Dedicated Border Leaf nie posiada serwerowych sieci VLAN, **musi** mieć skonfigurowane `vlan 3001 -> vn-segment 50001`, `interface Vlan3001 -> vrf member VRF_CORP -> ip forward` oraz `interface nve1 -> member vni 50001 associate-vrf`. Bez tranzytowego SVI układ Cloud Scale ASIC nie wykona sprzętowej enkapsulacji i dekapsulacji Symmetric IRB dla tego najemcy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zapobieganie rozrostowi tras `/32` u zewnętrznych sąsiadów eBGP',
          detail: 'Ponieważ Symmetric IRB importuje trasy hostów Type-2 `/32` do tablicy `VRF_CORP` na Border Leaf, bezpośrednie rozgłoszenie `VRF_CORP` do routera WAN wypchnęłoby tysiące tras `/32`. Zastosuj wychodzącą `route-map` lub `aggregate-address 10.10.0.0/16 summary-only` na zewnętrznym sąsiedzie eBGP, aby sieć opuszczały wyłącznie czyste agregaty podsieci.'
        },
        {
          title: 'Higiena AS-Path i Next-Hop-Self',
          detail: 'W sieci iBGP EVPN (`AS 65100`) Border Leaf odbierają trasy Type-5 z adresami next-hop zdalnych Leaf VTEP i automatycznie rozgłaszają je do zewnętrznych sąsiadów eBGP (`AS 65200`) z własnym adresem podinterfejsu jako next-hop. W relacji z obcymi ASN upewnij się, że `send-community extended` nie wycieka na zewnątrz bez wyraźnej potrzeby.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie używaj dla `encapsulation dot1q <id>` na podinterfejsie L3 VRF-Lite tego **samego** identyfikatora VLAN, który jest już używany jako aktywny L2 `vlan <id>` z `vn-segment` lub trunkiem na tym samym przełączniku — NX-OS odrzuci konflikt albo wywoła nieprzewidywalne błędy przydziału VLAN. Zarezerwuj oddzielny zakres VLAN (np. `3900–3999`) wyłącznie dla tagów L3.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed dodaniem nowych podinterfejsów VRF-Lite lub zmianą wychodzących filtrów BGP wykonaj `checkpoint pre-vrflite-handoff` i wstępnie utrzymuj nowe sesje eBGP w trybie `shutdown` (lub z blokującą `route-map`) do czasu weryfikacji `show bgp vrf <name> neighbors`; powrót odbywa się przez `rollback running-config checkpoint pre-vrflite-handoff`.'
        }
      ],
      cliTitles: [
        'Podinterfejsy 802.1Q VRF-Lite i peering eBGP per najemca na Border Leaf (Simulated evidence)',
        'Weryfikacja sąsiadów eBGP VRF-Lite, podinterfejsów i eksportu EVPN Type-5 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf VRF_CORP ipv4 unicast summary` pokazuje sąsiada `10.250.101.2` w stanie `Established`, `advertised-routes` prezentuje zagregowany prefiks `10.10.0.0/16` (tłumiąc trasy `/32`), a `show bgp l2vpn evpn route-type 5 vrf VRF_CORP` potwierdza rozgłaszanie tras zewnętrznych w EVPN z `L3VNI 50001`.',
      comparisonTable: {
        title: 'Opcje fizycznych interfejsów VRF-Lite na Border Leafs Cisco Nexus 9000',
        headers: ['Model przekazania', 'Konstrukcja konfiguracji', 'Zalety', 'Ograniczenia i tryby awarii'],
        rows: [
          ['Podinterfejsy 802.1Q L3', '`no switchport` + `Eth1/49.3901` (`encap dot1q`)', 'Skaluje dziesiątki VRF na jednym łączu 25G/100G', 'Awaria jednego portu dotyka wszystkich VRF na łączu; rezerwuj VLAN ID'],
          ['Podinterfejsy L3 Port-Channel', '`interface port-channel 10.3901` (`LACP`)', 'Redundancja łączy + wysoka gęstość VRF', 'Wymaga LACP u sąsiada; ryzyko polaryzacji hasha przy małej liczbie przepływów'],
          ['Dedykowane porty fizyczne na VRF', 'Osobne łącze `no switchport` dla każdego VRF', 'Ścisła izolacja fizyczna i QoS per najemca', 'Zużywa 2x porty na najemcę na każdy Border Leaf; niska gęstość portów'],
          ['SVI na trunku vPC', 'Trunk L2 vPC + `interface Vlan3901`', 'Umożliwia aktywno-aktywne podłączenie L2 do klastra', 'Wymaga `layer3 peer-router` oraz ścisłej kontroli STP i symetrii routingu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzna sesja eBGP w `VRF_CORP` pozostaje w stanie `Active` lub `Idle`, mimo że `Eth1/49` jest `up/up`',
          causes: [
            'Niezgodność tagu 802.1Q między `encapsulation dot1q 3901` na Border Leaf a podinterfejsem zewnętrznego sąsiada.',
            'ID VLAN `3901` podinterfejsu koliduje z istniejącym VLAN L2 `3901` na przełączniku Nexus 9000.'
          ],
          resolution: [
            'Sprawdź przez `show interface Ethernet1/49.3901`, czy stan to `up/up`, i dopasuj identyczny tag `dot1q` po obu stronach.',
            'Zweryfikuj `show vlan id 3901`, aby upewnić się, że nie jest aktywny jako VLAN L2; w razie konfliktu zmień na wolny zakres.'
          ]
        },
        {
          symptom: 'Zewnętrzne prefiksy są obecne w `show ip route vrf VRF_CORP` na Border Leaf, lecz Compute Leafs ich nie otrzymują',
          causes: [
            'Brakuje `advertise l2vpn evpn` w `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Border Leaf nie posiada `route-target export 65100:50001 evpn` lub Spine RR odrzuca ten RT.'
          ],
          resolution: [
            'Dodaj `advertise l2vpn evpn` wewnątrz `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Uruchom `show bgp l2vpn evpn route-type 5` na Border Leaf i Compute Leaf, aby potwierdzić generowanie Type-5 i zgodność RT.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dwunajemczy VRF-Lite eBGP na podinterfejsach z tłumieniem tras hostów',
        objectives: [
          'Skonfigurować `VRF_CORP` i `VRF_PCI` na `Eth1/49.3901` i `Eth1/49.3902`',
          'Stłumić trasy hostów `/32` EVPN na wyjściu do rdzenia zewnętrznego przy eksporcie tras zewnętrznych jako Type-5 do EVPN'
        ],
        steps: [
          'Utwórz tranzytowe VLAN/SVI L3VNI (`Vlan3001`/`Vlan3002`) i powiąż `Eth1/49.3901` (`VRF_CORP`) oraz `Eth1/49.3902` (`VRF_PCI`) z zewnętrznym routerem.',
          'Włącz `advertise l2vpn evpn` i `aggregate-address ... summary-only` w obu VRF w `router bgp 65100`.',
          'Potwierdź, że router zewnętrzny widzi wyłącznie agregaty `/16` per VRF, a Compute Leafs odbierają prefiksy zewnętrzne przez `L3VNI 50001`/`50002`.'
        ]
      },
      interviewQA: [
        {
          q: 'W jaki sposób VRF-Lite zachowuje izolację wielonajemczą przy wyjściu z sieci EVPN-VXLAN?',
          a: 'B1-B2: VRF-Lite używa osobnych podinterfejsów i sesji BGP dla każdego VRF najemcy, utrzymując rozdział adresacji poza siecią. Szczegóły Senior: Wewnątrz sieci najemcy są izolowani przez nagłówki L3VNI i tablice IP-VRF. Na Border Leaf każdy VRF najemcy jest przypisany do własnego podinterfejsu 802.1Q (`encapsulation dot1q`) lub dedykowanego portu L3 i prowadzi oddzielną sesję eBGP w `router bgp -> vrf <name>`, co wyklucza mieszanie nakładających się sieci RFC 1918.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Dedicated Border Leaf bez żadnych lokalnych serwerów nadal wymaga VLAN L3VNI oraz `interface Vlan<id>` z `ip forward`?',
          a: 'B1-B2: NX-OS potrzebuje tranzytowego VLAN i SVI do powiązania VRF ze sprzętowym przekazywaniem VXLAN. Szczegóły Senior: Nawet bez portów dostępowych dla hostów układ Cloud Scale ASIC mapuje każdy `L3VNI` (`member vni 50001 associate-vrf`) poprzez wewnętrzny bridge-domain (`vlan 3001 -> vn-segment 50001`) oraz `interface Vlan3001` z `vrf member VRF_CORP` i `ip forward`. Bez tego sprzętowa enkapsulacja/dekapsulacja Symmetric IRB Type-5 nie działa.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego należy tłumić trasy hostów EVPN Type-2 `/32` przed rozgłoszeniem VRF najemcy do zewnętrznego routera WAN przez VRF-Lite?',
          a: 'B1-B2: W przeciwnym razie tysiące pojedynczych tras serwerów zaleją tablicę WAN i wywołają przeliczenia przy każdym starcie lub migracji VM. Szczegóły Senior: Symmetric IRB zasila RIB każdego VRF na Border Leaf trasami `/32` z komunikatów Type-2 MAC/IP. Bez `aggregate-address <subnet> summary-only` lub filtrowania prefix-list na wyjściowym sąsiedzie VRF-Lite eBGP routery WAN odbierają gwałtowne zmiany `/32` podczas vMotion.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli administrator ponownie użyje ID fabrycznego VLAN L2 jako `encapsulation dot1q` na podinterfejsie L3 Border Leaf?',
          a: 'B1-B2: NX-OS odrzuci nakładanie się identyfikatorów lub uszkodzi przekazywanie ruchu w tym VLAN. Szczegóły Senior: Na platformie Cisco Nexus 9000 identyfikatory VLAN dzielą globalną przestrzeń nazw. Użycie aktywnego L2 `vn-segment` VLAN ID na podinterfejsie `no switchport` powoduje błędy rezerwacji w control plane lub konflikty sprzętowych bridge-domain. Dobrą praktyką jest rezerwacja osobnego bloku (np. `3900–3999`) wyłącznie dla tagów dot1q VRF-Lite.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-bl-default-route-type5
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-default-route-type5',
    {
      title: 'Маршрут за замовчуванням (0.0.0.0/0), зовнішні префікси Type-5 та vPC Border PIP',
      designBrief:
        'Керуйте потраплянням зовнішніх IP-префіксів і маршрутів за замовчуванням у EVPN як RFC 9136 Type-5 NLRI, оцінюйте вибір між `0.0.0.0/0` та конкретними префіксами й налаштуйте `advertise-pip` на vPC Border Leafs для запобігання чорним дірам зворотного шляху.',
      overview:
        'Оголошення зовнішньої досяжності у фабрику EVPN спирається на **EVPN Route Type-5 (IP Prefix Route, RFC 9136)**, який містить IP-префікс, довжину маски, Gateway IP (або нуль), Route Target, L3VNI та Router MAC комутатора Border Leaf. Хоча інʼєкція `0.0.0.0/0` на окремих Border Leaf виглядає простою, розгортання **пар vPC Border Leaf** приховує класичну пастку: оскільки vPC-сусіди ділять спільний **Anycast VTEP VIP** (`secondary-ip` на `nve1`), оголошення зовнішніх маршрутів Type-5 із VIP змушує віддалені Compute Leafs балансувати трафік через ECMP на **обидва** vPC Border-вузли — навіть коли зовнішній екран або канал WAN підключено лише до **одного** вузла, що спричиняє зайвий транзит через vPC peer-link або втрату пакетів без увімкненого **`advertise-pip`** (Primary IP).',
      keyConcepts: [
        {
          term: 'Генерація EVPN Route Type-5 за RFC 9136 (`advertise l2vpn evpn`)',
          detail: 'У NX-OS у секції `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` команда `advertise l2vpn evpn` перетворює префікси з VRF RIB (зовнішні eBGP-маршрути, статичні маршрути чи `default-information originate`) у EVPN Type-5 NLRI з тегами `L3VNI` (`50001`) та extended community `Router MAC`.'
        },
        {
          term: 'Безпечна генерація `0.0.0.0/0` (`default-information originate` проти eBGP)',
          detail: 'Надавайте перевагу динамічному отриманню `0.0.0.0/0` від вищого NGFW або ядра WAN через eBGP: у разі відмови аплайнку чи екрану `0.0.0.0/0` миттєво відкликається з EVPN Type-5. Уникайте безумовного статичного `ip route 0.0.0.0/0 Null0` + `default-information originate` без трекінгу IP SLA/BFD, який перетворює ізольований Border Leaf на магніт чорної діри для всієї фабрики.'
        },
        {
          term: 'Чому vPC Border Leafs потребують `advertise-pip`',
          detail: 'Пара vPC VTEP зазвичай оголошує спільний **Anycast VIP** (`secondary-ip` на `loopback1`) як BGP EVPN next-hop для подвійно підключених хостів (Type-2). Проте для **зовнішніх префіксів Type-5** (і orphan-портів на одному Border Leaf) налаштування `advertise-pip` під `interface nve1` та `router bgp -> address-family l2vpn evpn` змушує NX-OS генерувати маршрути Type-5 з унікальним **Primary IP (PIP)** і **System RMAC** кожного Border Leaf, спрямовуючи трафік виключно на вузол з активним зовнішнім eBGP-каналом.'
        }
      ],
      architectureDetails: [
        {
          title: 'Компроміс між `0.0.0.0/0` і конкретними зовнішніми префіксами',
          detail: 'Оголошення лише `0.0.0.0/0` в EVPN мінімізує споживання LPM TCAM на Leaf та ізолює Compute Leafs від флепів WAN, якщо весь зовнішній трафік виходить через ту саму пару Border. Оголошення зведених префіксів кампусу/WAN (`10.50.0.0/16`, `172.16.0.0/12`) разом із `0.0.0.0/0` забезпечує точний вибір виходу, коли різні пари Border підключені до WAN і до Інтернет-NGFW.'
        },
        {
          title: 'Розділення PIP + System-RMAC проти VIP + Virtual-RMAC у NX-OS 10.4(x)',
          detail: 'Коли `advertise-pip` активовано в `interface nve1` та `address-family l2vpn evpn`, маршрути Type-2 для vPC-хостів продовжують використовувати Anycast VIP + Virtual RMAC, а **зовнішні маршрути Type-5** та **orphan Type-2** несуть індивідуальний **PIP** кожного Border Leaf (`10.255.1.21` проти `10.255.1.22`) і фізичний system RMAC. Compute Leafs чесно виконують вибір шляху BGP (`BL1` проти `BL2`) без трафіку через peer-link.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'На парі vPC Border Leaf **ніколи** не вмикайте `advertise-pip` без гарантії, що **PIP (`loopback1` primary IP)** обох сусідів оголошується в IGP underlay (`OSPF`/`IS-IS`/`eBGP`), а `advertise-pip` увімкнено узгоджено в `interface nve1` і `router bgp -> address-family l2vpn evpn` на обох вузлах vPC. Активація `advertise-pip` викликає коротке переоголошення next-hop Type-5.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `advertise-pip` чи політик генерації `0.0.0.0/0` на робочих Border Leaf зніміть `checkpoint pre-type5-pip` і перевірте next-hop у `show bgp l2vpn evpn 0.0.0.0` із тестового Compute Leaf. За втрати досяжності відкотіть зміни командою `rollback running-config checkpoint pre-type5-pip`.'
        },
          'Передумова та ризик: застосовуйте суворі route-map фільтри (`default-information originate`) на Border Leaf, щоб при втраті WAN-лінку в фабрику не потрапляв фіктивний 0.0.0.0/0 Type-5.'
        ],
      cliTitles: [
        'Налаштування `advertise-pip`, маршруту за замовчуванням Type-5 та умовної генерації на vPC Border Leaf (Simulated evidence)',
        'Перевірка Type-5 Next-Hop (PIP проти VIP) і поширення маршруту за замовчуванням на Compute Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` підтверджує `Advertise-PIP: Enabled` із `Primary IP: 10.255.1.21` і `Secondary IP: 10.255.1.20`. На Compute Leaf-1 `show bgp l2vpn evpn 0.0.0.0/0` показує два шляхи Type-5 безпосередньо на `10.255.1.21` (BL1 PIP) та `10.255.1.22` (BL2 PIP), а не на спільний VIP `10.255.1.20`.',
      comparisonTable: {
        title: 'Стратегії оголошення зовнішніх префіксів і поведінка vPC Next-Hop',
        headers: ['Проєктне рішення', 'Механізм Control Plane', 'Переваги', 'Ризики та пастки'],
        rows: [
          ['Динамічний eBGP `0.0.0.0/0` -> Type-5', 'Імпорт eBGP default у VRF + `advertise l2vpn evpn`', 'Автоматично зникає за відмови NGFW/WAN', 'Потребує надійного оголошення default від сусіда'],
          ['Статичний `0.0.0.0/0` + `default-information`', 'Статика у VRF, експортована в BGP EVPN', 'Просто, якщо сусід працює без BGP', 'Створює чорну діру при падінні сусіда без BFD/SLA'],
          ['Конкретні зведення + `0.0.0.0/0`', '`/16` кампусу/WAN + default Інтернету', 'Оптимальний вихід через різні WAN та Інтернет Border', 'Вище споживання Leaf LPM TCAM без фільтрації'],
          ['vPC Border **з** `advertise-pip`', 'Type-5 несе індивідуальний PIP (`10.255.1.21` / `.22`)', 'Трафік іде лише на Border Leaf із живим каналом', 'Underlay має маршрутизувати кожен PIP `/32` окремо'],
          ['vPC Border **без** `advertise-pip`', 'Type-5 несе спільний Anycast VIP (`10.255.1.20`)', 'Простий єдиний VIP next-hop за симетричних лінків', 'Чорні діри або транзит peer-link за втрати WAN на одному вузлі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'На Border-Leaf-1 падає зовнішній канал WAN, але Compute Leafs продовжують слати 50% зовнішнього трафіку на BL1, де він губиться',
          causes: [
            'Пара vPC Border працює без `advertise-pip`, тому `0.0.0.0/0` від BL2 несе спільний Anycast VIP (`10.255.1.20`), досяжний через ECMP до обох BL1 і BL2.',
            'BL1 не має локального `0.0.0.0/0` і L3-маршруту через vPC peer-link до BL2, відкидаючи інкапсульовані пакети на VIP.'
          ],
          resolution: [
            'Увімкніть `advertise-pip` під `interface nve1` та `router bgp -> address-family l2vpn evpn` на обох vPC Border Leaf, щоб BL2 оголошував власний PIP (`10.255.1.22`).',
            'Додатково організуйте резервний внутрішньо-VRF iBGP-піринг між BL1 і BL2 через окремий L3-лінк або SVI з `layer3 peer-router`.'
          ]
        },
        {
          symptom: 'Маршрут `0.0.0.0/0` отримано через eBGP на Border Leaf у `VRF_CORP`, але він відсутній у `show bgp l2vpn evpn`',
          causes: [
            'У NX-OS BGP відсутня `default-information originate` у `router bgp -> vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Вихідний `route-map` або `table-map` випадково фільтрує `0.0.0.0/0` перед експортом у EVPN.'
          ],
          resolution: [
            'Перевірте наявність обох команд `default-information originate` та `advertise l2vpn evpn` під `vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Перегляньте `show bgp vrf VRF_CORP ipv4 unicast 0.0.0.0/0`, переконавшись, що шлях має позначку `best` (`*>`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання відмови vPC Border Leaf з `advertise-pip` проти чорної діри Anycast VIP',
        objectives: [
          'Порівняти поведінку next-hop для Type-5 `0.0.0.0/0` на Compute Leafs із `advertise-pip` і без нього',
          'Довести нульові втрати пакетів при відключенні зовнішнього eBGP-аплайнку на одному vPC Border Leaf'
        ],
        steps: [
          'Налаштуйте vPC Border Leafs `BL1` і `BL2` спершу БЕЗ `advertise-pip`, вимкніть зовнішній лінк `BL1` (`Eth1/49`) і зафіксуйте, як Compute Leaf ECMP далі хешує потоки в бік `BL1` через Anycast VIP.',
          'Увімкніть `advertise-pip` під `interface nve1` та `router bgp 65100 -> address-family l2vpn evpn` на `BL1` і `BL2`.',
          'Повторіть `show bgp l2vpn evpn 0.0.0.0/0` на Compute Leaf-1, переконайтеся у переході next-hop на `BL2` PIP (`10.255.1.22`) та безперервності зовнішнього пінгу.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку проблему вирішує `advertise-pip` на парі vPC Border Leaf у мережі EVPN-VXLAN?',
          a: 'B1-B2: Вона запобігає надсиланню зовнішнього трафіку з віддалених Leaf на той Border Leaf, у якого впав зовнішній канал WAN чи екран. Деталі Senior: Без `advertise-pip` пара vPC Border оголошує спільний Anycast VIP для всіх маршрутів EVPN. Якщо `BL1` втрачає одинарний зовнішній eBGP-аплайнк, а `BL2` зберігає `0.0.0.0/0`, `BL2` усе одно оголошує спільний VIP, тому Compute Leafs розкладають половину вихідного трафіку на `BL1` (чорна діра або транзит через peer-link). `advertise-pip` змушує маршрути Type-5 нести унікальний Primary IP кожного вузла.',
          difficulty: 'Senior'
        },
        {
          q: 'Які ключові поля в EVPN Route Type-5 (RFC 9136) повідомляють Compute Leaf, як інкапсулювати пакет до зовнішньої підмережі?',
          a: 'B1-B2: Зовнішній IP-префікс, IP-адреса VTEP Border Leaf як next-hop, L3VNI орендаря та Router MAC комутатора Border Leaf. Деталі Senior: EVPN Type-5 NLRI містить IP Prefix/Length, RD і GW-IP (зазвичай `0.0.0.0`) у поєднанні з BGP Next-Hop (Border VTEP IP), Route Target, Encapsulation Extended Community (`VXLAN`), міткою L3VNI (`50001`) та `Router MAC` extended community для перепису внутрішнього Ethernet-призначення у Symmetric IRB.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому безумовне оголошення `0.0.0.0/0` через статичний Null0 на Border Leaf є небезпечним?',
          a: 'B1-B2: Якщо Border Leaf втрачає зовнішній звʼязок, він усе одно притягує Інтернет-трафік фабрики до себе, створюючи чорну діру. Деталі Senior: Невідстежуваний статичний `0.0.0.0/0` лишається в RIB, доки увімкнений комутатор, тому `advertise l2vpn evpn` продовжує генерувати Type-5 default навіть після відмови вищого маршрутизатора чи NGFW. Завжди отримуйте `0.0.0.0/0` динамічно через eBGP або привʼязуйте статику до IP SLA / BFD.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли фабрика має оголошувати конкретні зовнішні префікси в EVPN поряд із `0.0.0.0/0`?',
          a: 'B1-B2: Коли різні зовнішні напрямки виходять через різні пари Border, наприклад окремо WAN та Інтернет-екрани. Деталі Senior: Якщо одна пара Border підключена до MPLS/SD-WAN (`10.50.0.0/16`), а інша — до Інтернет-NGFW (`0.0.0.0/0`), оголошення лише `0.0.0.0/0` породжує асиметрію або неоптимальну маршрутизацію. Оголошення зведених префіксів кампусу/WAN дозволяє Compute Leafs обирати точний Border PIP на кожен напрямок без роздування TCAM.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Trasa domyślna (0.0.0.0/0), zewnętrzne prefiksy Type-5 oraz vPC Border PIP',
      designBrief:
        'Kontroluj sposób wprowadzania zewnętrznych prefiksów IP i tras domyślnych do EVPN jako RFC 9136 Type-5 NLRI, oceń kompromisy między trasą domyślną a konkretnymi prefiksami oraz skonfiguruj `advertise-pip` na vPC Border Leafs, aby wyeliminować czarne dziury ścieżki powrotnej.',
      overview:
        'Rozgłaszanie osiągalności zewnętrznej do sieci EVPN opiera się na **EVPN Route Type-5 (IP Prefix Route, RFC 9136)**, przenoszącym prefiks IP, długość maski, Gateway IP (lub zero), Route Target, L3VNI oraz Router MAC przełącznika Border Leaf. Choć wstrzyknięcie `0.0.0.0/0` na pojedynczych Border Leaf wydaje się proste, wdrożenie **par vPC Border Leaf** skrywa klasyczną pułapkę: ponieważ partnerzy vPC współdzielą **Anycast VTEP VIP** (`secondary-ip` na `nve1`), rozgłaszanie tras zewnętrznych Type-5 z VIP sprawia, że zdalne Compute Leafs równoważą ruch przez ECMP do **obu** węzłów Border — nawet jeśli zewnętrzna zapora lub łącze WAN jest podłączone tylko do **jednego** z nich, powodując ruch przez peer-link lub czarną dziurę bez włączonego **`advertise-pip`** (Primary IP).',
      keyConcepts: [
        {
          term: 'Generowanie EVPN Route Type-5 wg RFC 9136 (`advertise l2vpn evpn`)',
          detail: 'W NX-OS w sekcji `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` polecenie `advertise l2vpn evpn` przekształca prefiksy z VRF RIB (trasy zewnętrzne eBGP, statyczne lub `default-information originate`) w komunikaty EVPN Type-5 NLRI z etykietą `L3VNI` (`50001`) oraz atrybutem `Router MAC`.'
        },
        {
          term: 'Bezpieczne generowanie `0.0.0.0/0` (`default-information originate` vs eBGP)',
          detail: 'Preferuj dynamiczne uczenie `0.0.0.0/0` od nadrzędnego NGFW lub rdzenia WAN przez eBGP, aby w razie awarii łącza lub zapory trasa `0.0.0.0/0` natychmiast zniknęła z EVPN Type-5. Unikaj bezwarunkowej trasy statycznej `ip route 0.0.0.0/0 Null0` + `default-information originate` bez śledzenia IP SLA/BFD, która zamienia odizolowany Border Leaf w czarną dziurę dla całej sieci.'
        },
        {
          term: 'Dlaczego vPC Border Leafs wymagają `advertise-pip`',
          detail: 'Para vPC VTEP standardowo rozgłasza wspólny **Anycast VIP** (`secondary-ip` na `loopback1`) jako BGP EVPN next-hop dla hostów podłączonych dwukierunkowo (Type-2). Jednak dla **zewnętrznych prefiksów Type-5** (oraz portów orphan na jednym Border Leaf) konfiguracja `advertise-pip` pod `interface nve1` i `router bgp -> address-family l2vpn evpn` nakazuje NX-OS rozgłaszać Type-5 z unikalnym **Primary IP (PIP)** i **System RMAC** każdego Border Leaf, kierując ruch wyłącznie do węzła posiadającego aktywną ścieżkę eBGP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompromis między `0.0.0.0/0` a konkretnymi prefiksami zewnętrznymi',
          detail: 'Rozgłaszanie jedynie `0.0.0.0/0` do EVPN minimalizuje zużycie LPM TCAM na Leaf i izoluje Compute Leafs od wahań WAN, o ile cały ruch zewnętrzny wychodzi tą samą parą Border. Rozgłaszanie zagregowanych prefiksów kampusu/WAN (`10.50.0.0/16`, `172.16.0.0/12`) obok `0.0.0.0/0` umożliwia inteligentny wybór ścieżki, gdy osobne pary Border obsługują WAN oraz zapory internetowe.'
        },
        {
          title: 'Rozdział PIP + System-RMAC vs VIP + Virtual-RMAC w NX-OS 10.4(x)',
          detail: 'Po włączeniu `advertise-pip` pod `interface nve1` i `address-family l2vpn evpn` trasy Type-2 dla hostów vPC nadal używają Anycast VIP + Virtual RMAC, podczas gdy **zewnętrzne trasy Type-5** oraz **orphan Type-2** rozgłaszają indywidualny **PIP** każdego Border Leaf (`10.255.1.21` vs `10.255.1.22`) i jego fizyczny system RMAC. Compute Leafs honorują wtedy prawdziwy wybór ścieżki BGP (`BL1` vs `BL2`) bez kierowania ruchu przez peer-link.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Na parze vPC Border Leaf **nigdy** nie włączaj `advertise-pip` bez upewnienia się, że **PIP (`loopback1` primary IP)** obu partnerów jest rozgłaszany w IGP underlay (`OSPF`/`IS-IS`/`eBGP`), a `advertise-pip` jest spójnie włączony zarówno pod `interface nve1`, jak i `router bgp -> address-family l2vpn evpn` na obu węzłach vPC. Włączenie `advertise-pip` wywołuje krótkie ponowne rozgłoszenie next-hopów Type-5.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed zmianą `advertise-pip` lub reguł generowania `0.0.0.0/0` na produkcyjnych Border Leaf utwórz `checkpoint pre-type5-pip` i zweryfikuj next-hopy w `show bgp l2vpn evpn 0.0.0.0` na testowym Compute Leaf. W razie utraty osiągalności wycofaj zmianę przez `rollback running-config checkpoint pre-type5-pip`.'
        },
          'Warunek wstępny i ryzyko: stosuj ścisłe filtry route-map (`default-information originate`) na Border Leaf, aby awaria WAN nie pozostawiła czarnej dziury 0.0.0.0/0 Type-5.'
        ],
      cliTitles: [
        'Konfiguracja `advertise-pip`, trasy domyślnej Type-5 oraz warunkowego rozgłaszania na vPC Border Leaf (Simulated evidence)',
        'Weryfikacja next-hop Type-5 (PIP vs VIP) oraz propagacji trasy domyślnej na Compute Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` potwierdza `Advertise-PIP: Enabled` z `Primary IP: 10.255.1.21` i `Secondary IP: 10.255.1.20`. Na Compute Leaf-1 `show bgp l2vpn evpn 0.0.0.0/0` prezentuje dwie ścieżki Type-5 wskazujące bezpośrednio na `10.255.1.21` (BL1 PIP) i `10.255.1.22` (BL2 PIP) zamiast współdzielonego VIP `10.255.1.20`.',
      comparisonTable: {
        title: 'Strategie rozgłaszania prefiksów zewnętrznych i zachowanie vPC Next-Hop',
        headers: ['Wybór projektowy', 'Mechanizm Control Plane', 'Zalety', 'Ryzyka i pułapki'],
        rows: [
          ['Dynamiczny eBGP `0.0.0.0/0` -> Type-5', 'Import eBGP default do VRF + `advertise l2vpn evpn`', 'Automatycznie znika przy awarii NGFW/WAN', 'Wymaga niezawodnego rozgłaszania default przez sąsiada'],
          ['Statyczny `0.0.0.0/0` + `default-information`', 'Trasa statyczna w VRF eksportowana do BGP EVPN', 'Proste, gdy sąsiad nie używa BGP', 'Tworzy czarną dziurę przy awarii za łączem bez BFD/SLA'],
          ['Konkretne agregaty + `0.0.0.0/0`', '`/16` kampusu/WAN + default Internetu', 'Optymalne wyjście przez osobne pary WAN i Internet', 'Większe zużycie Leaf LPM TCAM bez filtrowania'],
          ['vPC Border **z** `advertise-pip`', 'Type-5 niesie indywidualny PIP (`10.255.1.21` / `.22`)', 'Ruch trafia tylko do Border Leaf z aktywnym łączem', 'Underlay musi routować każdy PIP `/32` niezależnie'],
          ['vPC Border **bez** `advertise-pip`', 'Type-5 niesie wspólny Anycast VIP (`10.255.1.20`)', 'Prostszy pojedynczy VIP next-hop przy symetrii łączy', 'Czarne dziury lub przejście przez peer-link po utracie WAN na jednym węźle']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Border-Leaf-1 traci zewnętrzne łącze WAN, lecz Compute Leafs nadal kierują 50% ruchu zewnętrznego na BL1, gdzie pakiety giną',
          causes: [
            'Para vPC Border działa bez `advertise-pip`, więc `0.0.0.0/0` z BL2 niesie wspólny Anycast VIP (`10.255.1.20`) osiągalny przez ECMP na BL1 i BL2.',
            'BL1 nie ma lokalnego `0.0.0.0/0` ani trasy L3 przez vPC peer-link do BL2, odrzucając pakiety przychodzące na VIP.'
          ],
          resolution: [
            'Włącz `advertise-pip` pod `interface nve1` oraz `router bgp -> address-family l2vpn evpn` na obu vPC Border Leaf, aby BL2 rozgłaszał swój unikalny PIP (`10.255.1.22`).',
            'Zapewnij również zapasowy peering iBGP wewnątrz VRF przez dedykowane łącze L3 lub SVI z `layer3 peer-router`.'
          ]
        },
        {
          symptom: 'Trasa `0.0.0.0/0` jest odbierana przez eBGP na Border Leaf w `VRF_CORP`, ale nie pojawia się w `show bgp l2vpn evpn`',
          causes: [
            'W NX-OS BGP brakuje `default-information originate` w `router bgp -> vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Wychodząca `route-map` lub `table-map` przypadkowo filtruje `0.0.0.0/0` przed eksportem EVPN.'
          ],
          resolution: [
            'Upewnij się, że zarówno `default-information originate`, jak i `advertise l2vpn evpn` znajdują się w `vrf VRF_CORP -> address-family ipv4 unicast`.',
            'Sprawdź `show bgp vrf VRF_CORP ipv4 unicast 0.0.0.0/0`, potwierdzając status `best` (`*>`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przełączenie awaryjne vPC Border Leaf z `advertise-pip` vs czarna dziura Anycast VIP',
        objectives: [
          'Porównać zachowanie next-hop Type-5 `0.0.0.0/0` na Compute Leafs z włączonym i wyłączonym `advertise-pip`',
          'Udowodnić brak utraty pakietów po wyłączeniu zewnętrznego łącza eBGP na jednym z vPC Border Leaf'
        ],
        steps: [
          'Skonfiguruj vPC Border Leafs `BL1` i `BL2` najpierw BEZ `advertise-pip`, wyłącz zewnętrzny port `BL1` (`Eth1/49`) i zaobserwuj, jak Compute Leaf ECMP nadal wysyła połowę przepływów do `BL1` przez Anycast VIP.',
          'Włącz `advertise-pip` pod `interface nve1` i `router bgp 65100 -> address-family l2vpn evpn` na `BL1` oraz `BL2`.',
          'Powtórz `show bgp l2vpn evpn 0.0.0.0/0` na Compute Leaf-1, potwierdź przełączenie next-hop na `BL2` PIP (`10.255.1.22`) i nieprzerwany ping zewnętrzny.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki problem rozwiązuje `advertise-pip` na parze vPC Border Leaf w sieci EVPN-VXLAN?',
          a: 'B1-B2: Zapobiega wysyłaniu ruchu zewnętrznego ze zdalnych przełączników Leaf do Border Leaf, którego łącze WAN lub zapora uległy awarii. Szczegóły Senior: Bez `advertise-pip` para vPC Border rozgłasza wspólny Anycast VIP dla wszystkich tras EVPN. Gdy `BL1` straci pojedyncze łącze eBGP, a `BL2` zachowa `0.0.0.0/0`, `BL2` nadal rozgłasza wspólny VIP, przez co Compute Leafs równoważą połowę ruchu do `BL1`, powodując czarne dziury lub ruch przez peer-link. `advertise-pip` wymusza unikalny Primary IP w trasach Type-5.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kluczowe pola w EVPN Route Type-5 (RFC 9136) informują Compute Leaf, jak enkapsulować pakiet do podsieci zewnętrznej?',
          a: 'B1-B2: Zewnętrzny prefiks IP, adres IP VTEP Border Leaf jako next-hop, L3VNI najemcy oraz Router MAC przełącznika Border Leaf. Szczegóły Senior: EVPN Type-5 NLRI przenosi IP Prefix/Length, RD i GW-IP (zwykle `0.0.0.0`), powiązane z BGP Next-Hop (Border VTEP IP), Route Target, Encapsulation Extended Community (`VXLAN`), etykietą L3VNI (`50001`) i `Router MAC` extended community do przepisania docelowego adresu MAC w Symmetric IRB.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego bezwarunkowe rozgłaszanie `0.0.0.0/0` przez statyczny Null0 na Border Leaf jest niebezpieczne?',
          a: 'B1-B2: Jeśli Border Leaf straci łączność zewnętrzną, nadal przyciąga ruch internetowy całej sieci i tworzy czarną dziurę. Szczegóły Senior: Nieśledzona trasa statyczna `0.0.0.0/0` pozostaje w RIB tak długo, jak działa przełącznik, przez co `advertise l2vpn evpn` nadal generuje Type-5 default nawet po awarii zapory lub routera WAN. Zawsze pozyskuj `0.0.0.0/0` dynamicznie przez eBGP lub powiąż trasę statyczną z IP SLA / BFD.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy sieć powinna rozgłaszać konkretne prefiksy zewnętrzne do EVPN obok `0.0.0.0/0`?',
          a: 'B1-B2: Gdy różne kierunki zewnętrzne wychodzą przez różne pary Border, np. osobno WAN i zapory internetowe. Szczegóły Senior: Jeśli jedna para Border łączy się z MPLS/SD-WAN (`10.50.0.0/16`), a druga z zaporami Internet (`0.0.0.0/0`), rozgłaszanie wyłącznie `0.0.0.0/0` powoduje asymetrię lub nieoptymalny routing. Rozgłaszanie zagregowanych prefiksów kampusu/WAN pozwala Compute Leafs wybrać właściwy Border PIP dla celu bez przeciążenia TCAM.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-bl-shared-services-dns-ad
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-shared-services-dns-ad',
    {
      title: 'Спільні сервіси (DNS, AD, NTP, моніторинг): EVPN Route Leaking проти зовнішнього VRF Fusion Router',
      designBrief:
        'Підключіть ізольовані VRF орендарів до спільної інфраструктури (DNS, Active Directory, NTP, SIEM/SNMP) за допомогою вибіркового NX-OS EVPN VRF Route Leaking або зовнішнього VRF Fusion Router чи міжмережевого екрану.',
      overview:
        'Сувора мультитенантність ізолює `VRF_CORP`, `VRF_PCI` і `VRF_DEV`, але майже кожен сервіс потребує доступу до **спільної корпоративної інфраструктури** — контролерів Active Directory, внутрішніх DNS-резолверів, серверів NTP, PKI та колекторів моніторингу (`VRF_SHARED`, наприклад `10.100.10.0/24`). Інженери обирають між **внутрішньофабричним EVPN VRF Route Leaking** (вибірковий імпорт/експорт Route Target безпосередньо у `vrf context` + `router bgp` NX-OS) та **зовнішнім VRF Fusion Router / NGFW** на Border Leaf (виведення між-VRF трафіку через VRF-Lite на зовнішній маршрутизатор або міжмережевий екран). Кожен підхід балансує між апаратною швидкістю line-rate та інспекцією стану чи підтримкою перекривних IP.',
      keyConcepts: [
        {
          term: 'Внутрішньофабричний EVPN VRF Route Leaking (апаратний line-rate)',
          detail: 'У NX-OS 10.4(x) `VRF_SHARED` експортує `10.100.10.10/32` (DNS) із `RT 65100:50009` і фільтром `export map`, тоді як `VRF_CORP` та `VRF_PCI` імпортують `RT 65100:50009` із жорстким `import map` (плюс зворотний імпорт маршрутів клієнтів у `VRF_SHARED`). Compute Leafs встановлюють leaked `/32` або `/24` записи напряму в апаратну FIB, комутуючи East-West на швидкості порту через VXLAN без участі Border Leafs.'
        },
        {
          term: 'Зовнішній VRF Fusion Router / NGFW Hairpinning',
          detail: 'Коли комплаєнс вимагає **інспекції L7 зі збереженням стану** (наприклад, доступ `VRF_PCI` до `VRF_SHARED` AD/DNS лише по TCP/UDP 53, 88, 389, 636) або NAT для перекривних IP орендарів, route leaking на фабриці **не використовують**. Натомість `VRF_CORP`, `VRF_PCI` та `VRF_SHARED` піряться через VRF-Lite eBGP на зовнішній **Fusion Router** або **NGFW**, який застосовує політики та маршрутизує між VRF.'
        },
        {
          term: 'Вимога симетричного двонапрямного витоку маршрутів',
          detail: 'Route leaking **ніколи не буває одностороннім**. Якщо `VRF_CORP` імпортує `10.100.10.0/24` із `VRF_SHARED` для запитів DNS, то `VRF_SHARED` теж має імпортувати `10.10.0.0/16` із `VRF_CORP` для зворотних відповідей. Водночас `VRF_CORP` і `VRF_PCI` **ніколи** не повинні імпортувати RT один одного, зберігаючи ізоляцію hub-and-spoke.'
        }
      ],
      architectureDetails: [
        {
          title: 'Безпека перекривних IP та інспекція зі станом проти без стану',
          detail: 'Внутрішньофабричний EVPN VRF Route Leaking не виконує NAT для перекривних IP клієнтів (`10.10.10.0/24` одночасно у `VRF_CORP` і `VRF_PCI`) — спроба імпортувати обидва в `VRF_SHARED` спричинить колізію та чорну діру. На фабриці можна робити leak лише унікальних підмереж; перекривні орендарі потребують NAT на зовнішньому Fusion NGFW.'
        },
        {
          title: 'Виділені RT для Hub-and-Spoke (`65100:50900` проти `65100:50901`)',
          detail: 'Використовуйте окремі Route Target для обміну (`65100:50900` для Shared-у-Spoke, `65100:50901` для Spoke-у-Shared) у поєднанні з `route-map` фільтрацією префіксів усередині `vrf context`. Відокремлення leak RT від основних L3VNI RT орендарів виключає випадковий витік усіх внутрішніх підмереж або `0.0.0.0/0`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не додавайте `route-target import` між `VRF_SHARED` та VRF орендарів без жорсткого `import map` / `export map` із prefix-list. Нефільтрований `route-target import` перенесе **всі** маршрути — включно з `0.0.0.0/0` — між VRF, мовчки зламавши шлюзи за замовчуванням або обʼєднавши ізольовані зони PCI/Dev.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-shared-leak` перед редагуванням `route-target` або `export map` на будь-якому Leaf чи Border Leaf. Якщо у `show ip route vrf VRF_SHARED` зʼявляться зайві міжтенантні маршрути, негайно виконайте `rollback running-config checkpoint pre-shared-leak`.'
        }
      ],
      cliTitles: [
        'Вибірковий EVPN Route Leaking у NX-OS 10.4(x) для спільних DNS/AD/NTP (Simulated evidence)',
        'Модель зовнішнього VRF Fusion / NGFW пірингу та аудит спільних сервісів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.100.10.0/24 vrf VRF_CORP` показує маршрут, імпортований через BGP EVPN (`encap: VXLAN, L3VNI 50009`), `VRF_SHARED` містить `10.10.0.0/16`, `0.0.0.0/0` НЕ перетік між VRF, а `VRF_CORP` не має жодного маршруту до `VRF_PCI` (`10.20.10.0/24`).',
      comparisonTable: {
        title: 'Моделі інтеграції спільних сервісів: фабричний Route Leaking проти зовнішнього Fusion',
        headers: ['Критерій', 'Фабричний EVPN Route Leaking', 'Зовнішній VRF Fusion Router', 'Зовнішній Stateful NGFW Fusion'],
        rows: [
          ['Шлях у Data Plane', 'Прямий Leaf-to-Leaf VXLAN (Line rate)', 'Leaf -> Border Leaf -> Router -> Border Leaf', 'Leaf -> Border Leaf -> NGFW -> Border Leaf'],
          ['Затримка та пропускна здатність', 'Менше 10 мкс East-West; без навантаження Border', 'Витрачає смугу портів Border/WAN', 'Додатковий hairpin і затримка інспекції екрану'],
          ['Stateful L4/L7 інспекція', 'Відсутня (лише stateless SVI/VACL)', 'Відсутня (лише stateless ACL)', 'Повний stateful firewall, IPS, App-ID'],
          ['Перекривні IP орендарів', 'Не підтримується (колізія RIB)', 'Не підтримується без NAT', 'Підтримується через NAT на VRF'],
          ['Комплаєнс (PCI/HIPAA)', 'Зазвичай заборонено через межу CDE', 'Слабке розділення без екрану', 'Переважний варіант для PCI-CDE до AD/SIEM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти в `VRF_CORP` надсилають DNS-запити до `10.100.10.10`, `tcpdump` на DNS їх бачить, але клієнти отримують тайм-аут',
          causes: [
            'Асиметричний витік маршрутів: `VRF_CORP` імпортував `10.100.10.0/24`, але у `VRF_SHARED` бракує зворотного `route-target import 65100:50901 evpn` для підмереж `VRF_CORP`.',
            'Зворотний трафік у `VRF_SHARED` влучає у `0.0.0.0/0` і виходить на зовнішній міжмережевий екран замість повернення через EVPN.'
          ],
          resolution: [
            'Переконайтеся, що `show ip route <corp-client-ip> vrf VRF_SHARED` розвʼязується через EVPN (`L3VNI 50001`), а не через маршрут за замовчуванням.',
            'Додайте взаємний `export map` у `VRF_CORP` та `route-target import` у `VRF_SHARED` (або спрямуйте обидва напрямки через NGFW).'
          ]
        },
        {
          symptom: 'Після увімкнення route leaking спільних сервісів `VRF_CORP` раптово починає слати Інтернет-трафік через екран `VRF_SHARED`',
          causes: [
            'Пропущено `import map` у `VRF_CORP` або в ньому був `permit any`, що імпортував `0.0.0.0/0` із `VRF_SHARED`.',
            'Обидва VRF імпортували однаковий нативний RT замість окремих leak RT.'
          ],
          resolution: [
            'Застосуйте окремий leak RT (`65100:50900`) і суворий `prefix-list`, що дозволяє лише `10.100.10.0/24` (явно виключаючи `0.0.0.0/0`).',
            'Виконайте `clear bgp l2vpn evpn * soft in` та перевірте `show ip route 0.0.0.0/0 vrf VRF_CORP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибірковий Hub-and-Spoke EVPN Route Leaking без витоку маршруту за замовчуванням',
        objectives: [
          'Передати `10.100.10.0/24` із `VRF_SHARED` у `VRF_CORP` та `VRF_PCI` за повної ізоляції між `VRF_CORP` і `VRF_PCI`',
          'Перевірити, що `0.0.0.0/0` лишається суворо ізольованим у межах кожного VRF'
        ],
        steps: [
          'Налаштуйте `PL_SHARED_SERVICES` та окремі hub-and-spoke RT (`65100:50900`, `65100:50901`) у `VRF_SHARED` і `VRF_CORP`.',
          'Перевірте, що `VRF_CORP` досягає `10.100.10.10` (`VRF_SHARED`) через `L3VNI 50009` напряму між Compute Leafs без участі Border Leafs.',
          'Спробуйте пінг із `VRF_CORP` у `VRF_PCI`, переконайтеся у блокуванні та відсутності `0.0.0.0/0` під leak RT.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли слід обирати зовнішній VRF Fusion Firewall замість внутрішньофабричного EVPN Route Leaking для спільних сервісів?',
          a: 'B1-B2: Обирайте зовнішній екран, коли потрібна stateful-інспекція безпеки або NAT між орендарями та спільними серверами. Деталі Senior: Фабричний EVPN route leaking дає комутацію VXLAN на швидкості порту, але не має stateful-екранування й ламається за перекривних діапазонів RFC 1918 у двох орендарів. Регульовані зони (PCI-CDE до AD/DNS) або клієнти з перекривними IP потребують зовнішнього NGFW чи Fusion Router на Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Навіщо EVPN VRF route leaking потребує окремих hub-and-spoke Route Target разом з `import map` / `export map`?',
          a: 'B1-B2: Повторне використання основного RT орендаря призведе до витоку всіх підмереж — включно з `0.0.0.0/0` — і поєднає орендарів між собою. Деталі Senior: Імпорт нативного RT центрального VRF затягує всі його префікси (включно з маршрутами за замовчуванням та транзитними підмережами). Використання виділених leak RT (`65100:50900` / `65100:50901`) у парі з prefix-list у `export map` та `import map` пропускає лише `10.100.10.0/24`, зберігаючи ізоляцію spoke-до-spoke.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Який L3VNI записується в заголовок VXLAN, коли `Host-C1` у `VRF_CORP` надсилає пакет на `DNS-1` у `VRF_SHARED` через route leaking?',
          a: 'B1-B2: L3VNI цільового VRF (`50009` для `VRF_SHARED`). Деталі Senior: У режимі Symmetric IRB вхідний Compute Leaf шукає `10.100.10.10` у таблиці FIB `VRF_CORP`, знаходить імпортований запис EVPN Type-5/Type-2, який несе `L3VNI 50009` від `VRF_SHARED` і RMAC віддаленого Leaf, та інкапсулює пакет із `VNI 50009`, щоб вихідний Leaf декапсулював його безпосередньо в `VRF_SHARED`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому зворотний трафік із `VRF_SHARED` може не доходити, навіть якщо `VRF_CORP` успішно імпортував `10.100.10.0/24`?',
          a: 'B1-B2: Тому що route leaking додає маршрути лише в один бік, якщо не налаштувати зворотний імпорт. Деталі Senior: IP-маршрутизація не зберігає стану сесій і є двонапрямленою. Якщо `VRF_SHARED` не імпортує підмережі `VRF_CORP` (або має `0.0.0.0/0` на зовнішній екран), DNS-відповіді йдуть за маршрутом `0.0.0.0/0` на міжмережевий екран, де відкидаються як асиметричні або невідомі сесії.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Usługi współdzielone (DNS, AD, NTP, monitoring): EVPN Route Leaking vs zewnętrzny VRF Fusion Router',
      designBrief:
        'Połącz izolowane VRF najemców ze wspólną infrastrukturą (DNS, Active Directory, NTP, SIEM/SNMP) poprzez selektywny NX-OS EVPN VRF Route Leaking lub zewnętrzny VRF Fusion Router / zaporę NGFW.',
      overview:
        'Ścisła wielonajemczość izoluje `VRF_CORP`, `VRF_PCI` i `VRF_DEV`, lecz niemal każde obciążenie potrzebuje dostępu do **wspólnej infrastruktury korporacyjnej** — kontrolerów Active Directory, wewnętrznych serwerów DNS, czasu NTP, PKI oraz kolektorów monitoringu (`VRF_SHARED`, np. `10.100.10.0/24`). Inżynierowie wybierają między **wewnątrzfabrycznym EVPN VRF Route Leaking** (selektywny import/eksport Route Target bezpośrednio w `vrf context` + `router bgp` NX-OS) a **zewnętrznym VRF Fusion Routerem / NGFW** na Border Leaf (przekierowanie ruchu między VRF przez VRF-Lite do zewnętrznego routera lub zapory). Wybór ten równoważy sprzętową wydajność line-rate ze stanową inspekcją bezpieczeństwa i obsługą nakładających się adresów IP.',
      keyConcepts: [
        {
          term: 'Wewnątrzfabryczny EVPN VRF Route Leaking (sprzętowy line-rate)',
          detail: 'W NX-OS 10.4(x) `VRF_SHARED` eksportuje `10.100.10.10/32` (DNS) z `RT 65100:50009` i filtrem `export map`, natomiast `VRF_CORP` oraz `VRF_PCI` importują `RT 65100:50009` ze ścisłą `import map` (plus wzajemny import tras powrotnych do `VRF_SHARED`). Compute Leafs instalują te wpisy `/32` lub `/24` bezpośrednio w sprzętowym FIB, przekazując ruch East-West z pełną prędkością przez VXLAN bez udziału Border Leafs.'
        },
        {
          term: 'Zewnętrzny VRF Fusion Router / NGFW Hairpinning',
          detail: 'Gdy wymogi zgodności nakazują **stanową inspekcję L7** (np. dostęp `VRF_PCI` do `VRF_SHARED` AD/DNS wyłącznie na portach TCP/UDP 53, 88, 389, 636) lub NAT dla nakładających się adresów najemców, nie stosuje się route leaking w sieci. Zamiast tego `VRF_CORP`, `VRF_PCI` i `VRF_SHARED` zestawiają peering VRF-Lite eBGP z zewnętrznym **Fusion Routerem** lub **NGFW**, który egzekwuje polityki i routuje między VRF.'
        },
        {
          term: 'Wymóg symetrycznego dwukierunkowego przekazywania tras',
          detail: 'Route leaking **nigdy nie działa jednokierunkowo**. Jeśli `VRF_CORP` importuje `10.100.10.0/24` z `VRF_SHARED` dla zapytań DNS, to `VRF_SHARED` musi również importować `10.10.0.0/16` z `VRF_CORP` dla odpowiedzi. Jednocześnie `VRF_CORP` i `VRF_PCI` **nigdy** nie mogą importować swoich wzajemnych RT, utrzymując izolację hub-and-spoke.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezpieczeństwo nakładających się IP i inspekcja stanowa vs bezstanowa',
          detail: 'Wewnątrzfabryczny EVPN VRF Route Leaking nie wykonuje NAT dla nakładających się adresów klientów (`10.10.10.0/24` obecne zarówno w `VRF_CORP`, jak i `VRF_PCI`) — próba zaimportowania obu do `VRF_SHARED` powoduje kolizję i czarną dziurę. W sieci można udostępniać wyłącznie unikalne podsieci; nakładający się najemcy wymagają NAT na zewnętrznym Fusion NGFW.'
        },
        {
          title: 'Dedykowane RT dla Hub-and-Spoke (`65100:50900` vs `65100:50901`)',
          detail: 'Stosuj osobne Route Target dla wymiany (`65100:50900` dla Shared-do-Spoke, `65100:50901` dla Spoke-do-Shared) w połączeniu z filtrowaniem `route-map` wewnątrz `vrf context`. Oddzielenie leak RT od natywnych L3VNI RT najemców zapobiega przypadkowemu wyciekowi wszystkich podsieci lub trasy `0.0.0.0/0`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie dodawaj `route-target import` między `VRF_SHARED` a VRF najemców bez ścisłego `import map` / `export map` opartego na prefix-list. Niefiltrowany `route-target import` przeniesie **wszystkie** trasy — włącznie z `0.0.0.0/0` — między VRF, cicho psując bramy domyślne lub łącząc izolowane strefy PCI/Dev.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Utwórz `checkpoint pre-shared-leak` przed edycją `route-target` lub `export map` na dowolnym Leaf lub Border Leaf. Jeśli w `show ip route vrf VRF_SHARED` pojawią się niepożądane trasy między najemcami, natychmiast wywołaj `rollback running-config checkpoint pre-shared-leak`.'
        }
      ],
      cliTitles: [
        'Selektywny EVPN Route Leaking w NX-OS 10.4(x) dla współdzielonych usług DNS/AD/NTP (Simulated evidence)',
        'Model zewnętrznego VRF Fusion / NGFW i audyt usług współdzielonych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.100.10.0/24 vrf VRF_CORP` pokazuje trasę zaimportowaną przez BGP EVPN (`encap: VXLAN, L3VNI 50009`), `VRF_SHARED` zawiera `10.10.0.0/16`, `0.0.0.0/0` NIE wyciekło między VRF, a `VRF_CORP` nie ma żadnej trasy do `VRF_PCI` (`10.20.10.0/24`).',
      comparisonTable: {
        title: 'Modele integracji usług współdzielonych: Route Leaking w sieci vs zewnętrzny Fusion',
        headers: ['Kryterium', 'Fabryczny EVPN Route Leaking', 'Zewnętrzny VRF Fusion Router', 'Zewnętrzny Stateful NGFW Fusion'],
        rows: [
          ['Ścieżka w Data Plane', 'Bezpośredni Leaf-to-Leaf VXLAN (Line rate)', 'Leaf -> Border Leaf -> Router -> Border Leaf', 'Leaf -> Border Leaf -> NGFW -> Border Leaf'],
          ['Opóźnienie i przepustowość', 'Poniżej 10 µs East-West; brak obciążenia Border', 'Zużywa pasmo portów Border/WAN', 'Dodatkowy hairpin i opóźnienie inspekcji zapory'],
          ['Stanowa inspekcja L4/L7', 'Brak (tylko bezstanowe SVI/VACL)', 'Brak (tylko bezstanowe ACL)', 'Pełna zapora stanowa, IPS, App-ID'],
          ['Nakładające się IP najemców', 'Nieobsługiwane (kolizja RIB)', 'Nieobsługiwane bez NAT', 'Obsługiwane przez NAT per VRF'],
          ['Zgodność (PCI/HIPAA)', 'Zwykle niedozwolone przez granicę CDE', 'Słaba separacja bez zapory', 'Preferowane dla PCI-CDE do współdzielonego AD/SIEM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci w `VRF_CORP` wysyłają zapytania DNS do `10.100.10.10`, `tcpdump` na serwerze DNS je widzi, lecz klienci dostają timeout',
          causes: [
            'Asymetryczny route leaking: `VRF_CORP` zaimportował `10.100.10.0/24`, lecz w `VRF_SHARED` brakuje wzajemnego `route-target import 65100:50901 evpn` dla podsieci `VRF_CORP`.',
            'Ruch powrotny w `VRF_SHARED` trafia w `0.0.0.0/0` i wychodzi przez zewnętrzną zaporę zamiast wrócić przez EVPN.'
          ],
          resolution: [
            'Sprawdź, czy `show ip route <corp-client-ip> vrf VRF_SHARED` wskazuje na EVPN (`L3VNI 50001`), a nie trasę domyślną.',
            'Dodaj wzajemną `export map` w `VRF_CORP` oraz `route-target import` w `VRF_SHARED` (lub kieruj oba kierunki przez NGFW).'
          ]
        },
        {
          symptom: 'Po włączeniu route leaking usług współdzielonych `VRF_CORP` niespodziewanie zaczyna wysyłać ruch internetowy przez zaporę `VRF_SHARED`',
          causes: [
            'Pominięto `import map` w `VRF_CORP` albo zawierała ona `permit any`, importując `0.0.0.0/0` z `VRF_SHARED`.',
            'Oba VRF importowały ten sam natywny RT zamiast dedykowanych leak RT.'
          ],
          resolution: [
            'Wymuś dedykowany leak RT (`65100:50900`) i restrykcyjną `prefix-list` przepuszczającą tylko `10.100.10.0/24` (jawnie wykluczając `0.0.0.0/0`).',
            'Wykonaj `clear bgp l2vpn evpn * soft in` i potwierdź `show ip route 0.0.0.0/0 vrf VRF_CORP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Selektywny Hub-and-Spoke EVPN Route Leaking bez wycieku trasy domyślnej',
        objectives: [
          'Udostępnić `10.100.10.0/24` z `VRF_SHARED` do `VRF_CORP` i `VRF_PCI` przy zerowej komunikacji między `VRF_CORP` a `VRF_PCI`',
          'Zweryfikować, że `0.0.0.0/0` pozostaje ściśle izolowane w obrębie każdego VRF'
        ],
        steps: [
          'Skonfiguruj `PL_SHARED_SERVICES` i oddzielne RT hub-and-spoke (`65100:50900`, `65100:50901`) w `VRF_SHARED` i `VRF_CORP`.',
          'Potwierdź, że `VRF_CORP` osiąga `10.100.10.10` (`VRF_SHARED`) przez `L3VNI 50009` bezpośrednio między Compute Leafs bez udziału Border Leafs.',
          'Wykonaj testowy ping z `VRF_CORP` do `VRF_PCI` i potwierdź blokadę oraz brak `0.0.0.0/0` w leak RT.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy należy wybrać zewnętrzny VRF Fusion Firewall zamiast wewnątrzfabrycznego EVPN Route Leaking dla usług współdzielonych?',
          a: 'B1-B2: Wybierz zewnętrzną zaporę, gdy potrzebujesz stanowej inspekcji bezpieczeństwa lub NAT między najemcami a wspólnymi serwerami. Szczegóły Senior: Route leaking w EVPN zapewnia przekazywanie VXLAN z prędkością łącza, ale nie oferuje zapory stanowej i zawodzi przy nakładających się zakresach RFC 1918 u dwóch najemców. Strefy regulowane (PCI-CDE do AD/DNS) lub najemcy z nakładającymi się adresami IP wymagają zewnętrznego NGFW lub Fusion Routera na Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego EVPN VRF route leaking wymaga osobnych Route Target hub-and-spoke oraz `import map` / `export map`?',
          a: 'B1-B2: Ponowne użycie głównego RT najemcy spowoduje wyciek wszystkich podsieci — w tym `0.0.0.0/0` — i połączy najemców ze sobą. Szczegóły Senior: Import natywnego RT centralnego VRF pobiera wszystkie jego prefiksy (włącznie z trasą domyślną i podsieciami tranzytowymi). Użycie dedykowanych leak RT (`65100:50900` / `65100:50901`) w parze z prefix-list w `export map` i `import map` gwarantuje przeniesienie tylko `10.100.10.0/24` przy zachowaniu izolacji spoke-do-spoke.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaki L3VNI jest umieszczany w nagłówku VXLAN, gdy `Host-C1` w `VRF_CORP` wysyła pakiet do `DNS-1` w `VRF_SHARED` przez route leaking?',
          a: 'B1-B2: L3VNI docelowego VRF (`50009` dla `VRF_SHARED`). Szczegóły Senior: W modelu Symmetric IRB wejściowy Compute Leaf sprawdza `10.100.10.10` w tablicy FIB `VRF_CORP`, znajduje zaimportowany wpis EVPN Type-5/Type-2 niosący `L3VNI 50009` z `VRF_SHARED` i RMAC zdalnego Leaf, po czym enkapsuluje pakiet z `VNI 50009`, aby wyjściowy Leaf zdekapsulował go wprost do `VRF_SHARED`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ruch powrotny z `VRF_SHARED` może zawodzić mimo poprawnego zaimportowania `10.100.10.0/24` przez `VRF_CORP`?',
          a: 'B1-B2: Ponieważ route leaking dodaje trasy tylko w jednym kierunku, jeśli nie skonfiguruje się również trasy powrotnej. Szczegóły Senior: Routing IP jest bezstanowy i dwukierunkowy. Jeśli `VRF_SHARED` nie importuje podsieci `VRF_CORP` (albo ma `0.0.0.0/0` skierowane na zewnętrzną zaporę), odpowiedzi DNS wybierają `0.0.0.0/0` przez zaporę, gdzie zostają odrzucone jako asymetryczne lub nieznane sesje.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-bl-stateful-ngfw-integration
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-stateful-ngfw-integration',
    {
      title: 'Інтеграція Stateful NGFW на Border Leafs: Active/Passive проти Active/Active і нюанси vPC L3',
      designBrief:
        'Підключайте кластери міжмережевих екранів наступного покоління (Palo Alto, Cisco Secure Firewall, Fortinet) до vPC Border Leafs без асиметричних дропів стану TCP, чорних дір FHRP або помилок маршрутизації vPC peer-router.',
      overview:
        'Підключення **stateful Next-Generation Firewall (NGFW)** кластера до пари vPC Border Leafs є однією з найризикованіших точок інтеграції в мережах ЦОД. На відміну від маршрутизаторів без збереження стану, NGFW веде суворі таблиці **стану TCP-сесій** (SYN -> SYN/ACK -> ACK) і привʼязки до зон безпеки. Якщо Border Leaf 1 надішле вихідний `SYN` клієнта на Firewall Unit A, а Border Leaf 2 скерує зворотний `SYN/ACK` на незалежний Firewall Unit B — або якщо vPC Border Leafs піряться поверх SVI без `layer3 peer-router` і `peer-gateway` — екран тихо відкине пакети з лічильниками `TCP non-SYN` чи `asymmetric flow`.',
      keyConcepts: [
        {
          term: 'Кластер Active/Passive HA NGFW (детермінована єдина логіка)',
          detail: 'У режимі **Active/Passive HA** лише активний вузол володіє віртуальними/плаваючими IP та MAC кластера, а пасивний тримає синхронізовану таблицю сесій у гарячому резерві. Обидва vPC Border Leafs підключаються через єдиний L2/L3 vPC Port-Channel (або VRF-Lite поверх vPC SVI) до HA-пари; кожен потік автоматично потрапляє на **один активний екран**, усуваючи міжшасійну асиметрію.'
        },
        {
          term: 'Active/Active кластери NGFW і пастки власника сесії',
          detail: 'У топологіях **Active/Active HA** або з двома незалежними екранами обидва вузли передають трафік одночасно. Якщо Border Leaf 1 хешує прямий трафік на `NGFW-A`, а зворотний потрапляє на `NGFW-B`, `NGFW-B` відкине пакети, якщо між ними не працює апаратний **session-owner forwarding** (наприклад, Cisco FTD Spanned EtherChannel Cluster або PAN-OS HA3) — що часто подвоює міжвузлове навантаження.'
        },
        {
          term: 'vPC Border L3 + `layer3 peer-router` і `peer-gateway`',
          detail: 'Коли NGFW піднімає BGP/OSPF поверх **SVI на vPC-транку** (`interface Vlan3910`) замість point-to-point L3-портів, NX-OS **відкидає** пакети на MAC SVI партнера vPC або блокує динамічне сусідство через vPC peer-link, доки під `vpc domain` явно не ввімкнено **`peer-gateway`** та **`layer3 peer-router`**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порівняння P2P маршрутизованих субінтерфейсів і SVI-поверх-vPC пірингу',
          detail: 'Найкращою практикою для пар **Active/Passive NGFW** є: (1) **vPC L2-транк** до обох екранів із SVI на `BL1`/`BL2`, увімкненими `layer3 peer-router` + `peer-gateway` та eBGP-пірингом від **обох** SVI до плаваючого IP NGFW; АБО (2) **HSRP** на SVI `BL1`/`BL2`, якщо екран використовує статичну маршрутизацію. Уникайте протоколів маршрутизації поверх vPC SVI без `layer3 peer-router`.'
        },
        {
          title: 'Міжзоновий Firewall Sandwich (схема VRF-Split)',
          detail: 'Щоб інспектувати трафік **між** `VRF_CORP` і `VRF_PCI` або між зонами Untrust/DMZ та Inside, розмістіть NGFW у схемі **VRF-Split Sandwich**: зовнішній субінтерфейс Untrust (`Eth1/49.3901` у `VRF_EXT`) та внутрішній Trusted (`Eth1/49.3902` у `VRF_CORP`), пропускаючи кожен міжзоновий пакет крізь рушій інспекції екрану.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте BGP/OSPF-піринг з NGFW поверх vPC SVI за вимкненого **`layer3 peer-router`** — за правилами запобігання петлям vPC пакети, що прийшли по vPC peer-link і мають вийти у vPC-порт, відкидаються, а пакети на MAC SVI сусіда потрапляють у чорну діру або на CPU. Також перевірте увімкнення `peer-gateway` на обох вузлах vPC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед увімкненням `layer3 peer-router` або перемиканням пірингу NGFW на vPC Border Leafs перевірте синхронізацію сесій на NGFW (`show high-availability` / `show cluster info`), зніміть `checkpoint pre-ngfw-vpc` і підготуйте обхідний `route-map` для миттєвого відкату через `rollback running-config checkpoint pre-ngfw-vpc`.'
        }
      ],
      cliTitles: [
        'Готовність vPC Border Leaf до L3-пірингу (`peer-gateway` + `layer3 peer-router`) для Active/Passive NGFW (Simulated evidence)',
        'Перевірка стану vPC L3 Peer-Router та симетрії BGP-пірингу NGFW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` підтверджує `Peer-gateway: Enabled` і `Layer3 Peer-router: Enabled`. Обидва комутатори `BL1` (`10.250.201.2`) і `BL2` (`10.250.201.3`) тримають `Established` eBGP-сесії до плаваючого IP активного NGFW (`10.250.201.1`), а ARP розвʼязується на віртуальний HA MAC через `port-channel50`.',
      comparisonTable: {
        title: 'Топології кластерів NGFW, підключених до vPC Border Leafs',
        headers: ['Архітектура NGFW', 'Схема підключення до vPC', 'Ризик асиметрії', 'Операційний вердикт'],
        rows: [
          ['Active/Passive HA пара', 'Двосторонній vPC-транк + SVI (`layer3 peer-router`)', 'Нульовий (один активний рушій пересилання)', 'Золотий стандарт для детермінованого периметра ЦОД'],
          ['Active/Active кластер (єдина логіка)', 'Spanned EtherChannel vPC + синхронізація стану', 'Низький за справного cluster-лінку; високе службове навантаження', 'Застосовувати лише за перевищення пропускної здатності одного шасі'],
          ['Два незалежні Active/Active екрани', 'Окремі L3-субінтерфейси на BL1 і BL2', 'Критичні дропи TCP non-SYN без SNAT або active/standby пінування', 'Уникати для stateful-інспекції без SNAT або L4-фіксації'],
          ['NGFW за HSRP Border Gateway', 'Статика за замовчуванням на HSRP VIP `BL1`/`BL2`', 'Низький, але перемикання залежить від HSRP + трекінгу', 'Резервний варіант, якщо екран не підтримує BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP-сесія між `BL1`/`BL2` та Active/Passive NGFW переривається або зворотний трафік губиться через `port-channel50`',
          causes: [
            'Відсутній `layer3 peer-router` або `peer-gateway` у `vpc domain 20`, що спричиняє vPC-дропи на peer-link.',
            'VLAN `3910` не додано до транку vPC peer-link (`port-channel1`), що ламає досяжність SVI під час відмови лінків.'
          ],
          resolution: [
            'Налаштуйте `peer-gateway` та `layer3 peer-router` однаково на обох `BL1` і `BL2` під `vpc domain 20`.',
            'Дозвольте `vlan 3910` на vPC peer-link і `port-channel50` та переконайтеся через `show vpc consistency-parameters vpc 50` у статусі `success`.'
          ]
        },
        {
          symptom: 'TCP-зʼєднання (HTTPS/SQL) зависають після першого пакета (`SYN` проходить, `SYN/ACK` відкидається на екрані) у схемі з двома Active/Active NGFW',
          causes: [
            'Вихідний `SYN` пішов через `BL1 -> NGFW-1`, а зворотний `SYN/ACK` повернувся через `BL2 -> NGFW-2`, який не має запису про TCP-сесію.',
            'Екрани не синхронізують таблиці станів або Border Leafs балансують ECMP без симетричної привʼязки.'
          ],
          resolution: [
            'Переведіть NGFW у режим **Active/Passive HA** або підтримуваний кластер зі спільним станом сесій.',
            'Або закріпіть `MED`/`Local-Pref` так, щоб один NGFW був активним, а другий працював у гарячому резерві.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Active/Passive NGFW поверх vPC Border SVI із `layer3 peer-router`',
        objectives: [
          'Налаштувати `vpc domain` із `peer-gateway` та `layer3 peer-router` для eBGP-пірингу поверх SVI',
          'Зімітувати HA-перемикання NGFW і підтвердити нульовий розрив TCP-сесій для хостів на Compute Leafs'
        ],
        steps: [
          'Увімкніть `peer-gateway` та `layer3 peer-router` на `BL1`/`BL2` і встановіть eBGP від обох SVI (`10.250.201.2`, `.3`) до `NGFW-HA` (`10.250.201.1`).',
          'Запустіть безперервний потік TCP/HTTPS від хоста на Compute Leaf через `BL1`/`BL2` до зовнішнього сервера за NGFW.',
          'Виконайте перемикання Active-на-Passive на кластері NGFW і перевірте оновлення ARP/MAC на `port-channel50` та збереження `0.0.0.0/0` у BGP.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому stateful NGFW часто відкидають трафік при розміщенні за двома Active/Active Border Leafs?',
          a: 'B1-B2: Прямі й зворотні пакети можуть потрапити на різні міжмережеві екрани, і другий екран відкине невідоме зʼєднання. Деталі Senior: Якщо екрани не працюють в Active/Passive HA чи єдиному кластері зі спільним станом, незалежні `NGFW-1` і `NGFW-2` тримають окремі таблиці TCP. Коли `BL1` спрямовує `SYN` на `NGFW-1`, а `BL2` отримує `SYN/ACK` через `NGFW-2`, `NGFW-2` дропає його як невалідний non-SYN пакет.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку точну проблему вирішують `peer-gateway` і `layer3 peer-router` на vPC Border Leaf при пірингу з NGFW поверх SVI?',
          a: 'B1-B2: Вони дозволяють обом vPC-комутаторам маршрутизувати пакети на MAC партнера та тримати BGP/OSPF-сусідства через vPC. Деталі Senior: Без `peer-gateway`, якщо NGFW кешує SVI MAC `BL1`, але хешує пакет у лінк `BL2` у складі vPC, `BL2` пересилає його через peer-link, де спрацьовує правило захисту від петель vPC і пакет губиться. `layer3 peer-router` дозволяє протоколам маршрутизації безпечно працювати поверх vPC SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому пара Active/Passive NGFW HA поверх vPC-транку зазвичай безпечніша за два незалежні Active/Active екрани на межі фабрики?',
          a: 'B1-B2: Active/Passive гарантує проходження всього трафіку через одну активну таблицю стану за збереження апаратної надмірності обох комутаторів. Деталі Senior: В Active/Passive HA обидва `BL1` і `BL2` лишаються active/active для VXLAN і vPC, тоді як усі потоки сходяться на єдине активне шасі NGFW. Перемикання відбувається за долі секунди через синхронізацію станів і GARP без ризиків асиметрії ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як забезпечити stateful-інспекцію NGFW між двома tenant VRF у EVPN без порушення мультитенантності?',
          a: 'B1-B2: Підключіть обидва VRF окремо до екрану через субінтерфейси VRF-Lite і дозвольте екрану маршрутизувати між ними. Деталі Senior: Використовуючи VRF-Split Sandwich (`Eth1/49.3901` у `VRF_CORP`, `Eth1/49.3902` у `VRF_PCI`), ви повністю відмовляєтеся від фабричного route leaking. `VRF_CORP` дізнається про підмережі `VRF_PCI` лише через eBGP від NGFW, гарантуючи перевірку кожного між-VRF пакета рушієм L7.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Integracja stanowych NGFW na Border Leafs: Active/Passive vs Active/Active i pułapki vPC L3',
      designBrief:
        'Podłącz klastry zapór Next-Generation Firewall (Palo Alto, Cisco Secure Firewall, Fortinet) do vPC Border Leafs bez asymetrycznego odrzucania sesji TCP, czarnych dziur FHRP czy błędów routingu vPC peer-router.',
      overview:
        'Podłączenie stanowego klastra **Next-Generation Firewall (NGFW)** do pary dwukierunkowo połączonych vPC Border Leafs to jeden z najbardziej ryzykownych punktów integracji w sieci Data Center. W przeciwieństwie do bezstanowych routerów, NGFW utrzymuje ścisłe tablice **stanu sesji TCP** (SYN -> SYN/ACK -> ACK) i powiązania stref bezpieczeństwa. Jeśli Border Leaf 1 wyśle wychodzący `SYN` klienta do jednostki Firewall A, a Border Leaf 2 skieruje powracający `SYN/ACK` do niezależnej jednostki Firewall B — lub jeśli vPC Border Leafs zestawią peering po SVI bez `layer3 peer-router` i `peer-gateway` — zapora po cichu odrzuci pakiety jako `TCP non-SYN` lub `asymmetric flow`.',
      keyConcepts: [
        {
          term: 'Para Active/Passive HA NGFW (deterministyczny pojedynczy silnik)',
          detail: 'W trybie **Active/Passive HA** wyłącznie aktywna zapora utrzymuje wirtualne/pływające adresy IP i MAC klastra, podczas gdy pasywna synchronizuje tablicę sesji w trybie gotowości. Oba vPC Border Leafs łączą się jednym trunkiem L2/L3 vPC Port-Channel (lub VRF-Lite na vPC SVI) do pary HA; każdy przepływ automatycznie trafia do **tej samej aktywnej zapory**, eliminując asymetrię między obudowami.'
        },
        {
          term: 'Klastry Active/Active NGFW i pułapki właściciela sesji',
          detail: 'W architekturze **Active/Active HA** lub z dwiema niezależnymi zaporami oba węzły przekazują ruch równolegle. Jeśli Border Leaf 1 wyśle ruch wychodzący do `NGFW-A`, a powrotny trafi do `NGFW-B`, `NGFW-B` odrzuci pakiety, o ile nie działa sprzętowy **session-owner forwarding** (np. Cisco FTD Spanned EtherChannel Cluster lub PAN-OS HA3) — co często podwaja ruch między zaporami.'
        },
        {
          term: 'vPC Border L3 + `layer3 peer-router` i `peer-gateway`',
          detail: 'Gdy NGFW zestawia peering BGP/OSPF przez **SVI na trunku vPC** (`interface Vlan3910`) zamiast portów routowanych punkt-punkt, NX-OS **odrzuca** pakiety kierowane na MAC SVI partnera vPC lub blokuje sąsiedztwa routingu przez vPC peer-link, dopóki w `vpc domain` nie zostaną jawnie włączone **`peer-gateway`** oraz **`layer3 peer-router`**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Porównanie podinterfejsów P2P i peeringu SVI na vPC',
          detail: 'Najlepszą praktyką dla par **Active/Passive NGFW** jest: (1) **trunk L2 vPC** do obu zapór z SVI na `BL1`/`BL2`, włączonym `layer3 peer-router` + `peer-gateway` i peeringiem eBGP z **obu** SVI do pływającego IP zapory; LUB (2) **HSRP** na SVI `BL1`/`BL2`, gdy zapora używa routingu statycznego. Unikaj protokołów routingu na surowych vPC SVI bez `layer3 peer-router`.'
        },
        {
          title: 'Międzystrefowy Firewall Sandwich (projekt VRF-Split)',
          detail: 'Aby kontrolować ruch **między** `VRF_CORP` i `VRF_PCI` lub strefami Untrust/DMZ i Inside, umieść NGFW w układzie **VRF-Split Sandwich**: zewnętrzny podinterfejs Untrust (`Eth1/49.3901` w `VRF_EXT`) oraz wewnętrzny Trusted (`Eth1/49.3902` w `VRF_CORP`), wymuszając przejście każdego pakietu międzystrefowego przez silnik inspekcji zapory.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zestawiaj peeringu BGP/OSPF z NGFW przez vPC SVI przy wyłączonym **`layer3 peer-router`** — reguły zapobiegania pętlom vPC odrzucą pakiety przychodzące przez vPC peer-link i wychodzące portem vPC, a ruch na MAC SVI sąsiada trafi na CPU lub przepadnie. Zweryfikuj też obecność `peer-gateway` na obu przełącznikach vPC.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed włączeniem `layer3 peer-router` lub przeniesieniem peeringu NGFW na vPC Border Leafs sprawdź synchronizację stanu na NGFW (`show high-availability` / `show cluster info`), wykonaj `checkpoint pre-ngfw-vpc` i przygotuj awaryjną `route-map`, aby móc cofnąć konfigurację przez `rollback running-config checkpoint pre-ngfw-vpc`.'
        }
      ],
      cliTitles: [
        'Gotowość vPC Border Leaf do peeringu L3 (`peer-gateway` + `layer3 peer-router`) dla Active/Passive NGFW (Simulated evidence)',
        'Weryfikacja stanu vPC L3 Peer-Router oraz symetrii peeringu BGP NGFW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` potwierdza `Peer-gateway: Enabled` i `Layer3 Peer-router: Enabled`. Zarówno `BL1` (`10.250.201.2`), jak i `BL2` (`10.250.201.3`) utrzymują sesje eBGP `Established` do pływającego IP aktywnego NGFW (`10.250.201.1`), a ARP wskazuje na wirtualny HA MAC poprzez `port-channel50`.',
      comparisonTable: {
        title: 'Topologie klastrów NGFW podłączonych do vPC Border Leafs',
        headers: ['Architektura NGFW', 'Schemat połączenia z vPC', 'Ryzyko asymetrii', 'Ocena operacyjna'],
        rows: [
          ['Para Active/Passive HA', 'Dwukierunkowy trunk vPC + SVI (`layer3 peer-router`)', 'Zerowe (jeden aktywny silnik przekazywania)', 'Złoty standard dla deterministycznego brzegu DC'],
          ['Klaster Active/Active (jedna logika)', 'Spanned EtherChannel vPC + synchronizacja stanu', 'Niskie przy sprawnym łączu klastra; duży narzut east-west', 'Stosować tylko po przekroczeniu wydajności jednej obudowy'],
          ['Dwie niezależne zapory Active/Active', 'Osobne podinterfejsy L3 na BL1 i BL2', 'Poważne odrzucenia TCP non-SYN bez SNAT lub przypięcia A/S', 'Unikać dla inspekcji stanowej bez SNAT lub utrwalenia L4'],
          ['NGFW za bramą HSRP Border', 'Trasa statyczna na HSRP VIP `BL1`/`BL2`', 'Niskie, lecz przełączenie zależy od HSRP + śledzenia', 'Opcja awaryjna, gdy zapora nie obsługuje BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja BGP między `BL1`/`BL2` a Active/Passive NGFW zrywa się okresowo lub ruch powrotny ginie na `port-channel50`',
          causes: [
            'Brak `layer3 peer-router` lub `peer-gateway` w `vpc domain 20`, co wywołuje odrzucenia na vPC peer-link.',
            'VLAN `3910` nie został dopuszczony na trunku vPC peer-link (`port-channel1`), przerywając dostępność SVI podczas awarii łącza.'
          ],
          resolution: [
            'Skonfiguruj `peer-gateway` oraz `layer3 peer-router` identycznie na `BL1` i `BL2` w `vpc domain 20`.',
            'Dopuść `vlan 3910` na vPC peer-link oraz `port-channel50` i sprawdź status `success` w `show vpc consistency-parameters vpc 50`.'
          ]
        },
        {
          symptom: 'Połączenia TCP (HTTPS/SQL) zamierają po pierwszym pakiecie (`SYN` przechodzi, `SYN/ACK` odrzucany przez zaporę) w układzie dwóch Active/Active NGFW',
          causes: [
            'Wychodzący `SYN` przeszedł przez `BL1 -> NGFW-1`, a powrotny `SYN/ACK` wrócił przez `BL2 -> NGFW-2`, który nie ma wpisu o sesji TCP.',
            'Zapory nie współdzielą tablic stanu albo Border Leafs rozkładają ECMP bez symetrycznego przypięcia.'
          ],
          resolution: [
            'Przełącz NGFW w tryb **Active/Passive HA** lub wspierany tryb klastrowy z synchronizacją sesji.',
            'Ewentualnie przypnij `MED`/`Local-Pref` tak, by jeden NGFW był aktywny, a drugi pełnił rolę gorącej rezerwy.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Active/Passive NGFW na vPC Border SVI z `layer3 peer-router`',
        objectives: [
          'Skonfigurować `vpc domain` z `peer-gateway` i `layer3 peer-router` dla peeringu eBGP przez SVI',
          'Zasymulować przełączenie HA zapory NGFW i potwierdzić brak utraty sesji TCP dla hostów na Compute Leafs'
        ],
        steps: [
          'Włącz `peer-gateway` oraz `layer3 peer-router` na `BL1`/`BL2` i zestaw eBGP z obu SVI (`10.250.201.2`, `.3`) do `NGFW-HA` (`10.250.201.1`).',
          'Uruchom ciągły przepływ TCP/HTTPS z hosta na Compute Leaf przez `BL1`/`BL2` do serwera zewnętrznego za NGFW.',
          'Wywołaj przełączenie Active-na-Passive w klastrze NGFW i zweryfikuj aktualizację ARP/MAC na `port-channel50` oraz ciągłość trasy `0.0.0.0/0` w BGP.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego stanowe NGFW często odrzucają ruch po umieszczeniu za dwoma Border Leafs w trybie Active/Active?',
          a: 'B1-B2: Pakiety wychodzące i powrotne mogą trafić na różne zapory, a druga zapora odrzuci nieznane połączenie. Szczegóły Senior: Jeśli zapory nie pracują w Active/Passive HA ani w klastrze ze współdzielonym stanem, niezależne `NGFW-1` i `NGFW-2` utrzymują osobne tablice TCP. Gdy `BL1` wysyła `SYN` do `NGFW-1`, a `BL2` odbiera `SYN/ACK` przez `NGFW-2`, `NGFW-2` odrzuca go jako nieoczekiwany pakiet non-SYN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaki dokładnie problem rozwiązują `peer-gateway` i `layer3 peer-router` na vPC Border Leaf zestawiającym peering z NGFW przez SVI?',
          a: 'B1-B2: Umożliwiają obu przełącznikom vPC routowanie pakietów kierowanych na MAC partnera oraz utrzymywanie sąsiedztw BGP/OSPF przez vPC. Szczegóły Senior: Bez `peer-gateway`, jeśli NGFW zapamięta SVI MAC `BL1`, lecz wyśle pakiet na łącze `BL2` w port-channel vPC, `BL2` przekaże go przez peer-link, gdzie reguła ochrony przed pętlami vPC odrzuci ramkę. `layer3 peer-router` pozwala protokołom routingu bezpiecznie działać nad vPC SVI.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego para Active/Passive NGFW HA na trunku vPC jest zwykle bezpieczniejsza niż dwie niezależne zapory Active/Active na brzegu?',
          a: 'B1-B2: Active/Passive gwarantuje przejście całego ruchu przez jedną aktywną tablicę sesji przy zachowaniu redundancji sprzętowej obu przełączników. Szczegóły Senior: W Active/Passive HA oba przełączniki `BL1` i `BL2` pozostają active/active dla VXLAN i vPC, podczas gdy cały ruch skupia się na jednej aktywnej zaporze NGFW. Przełączenie trwa ułamek sekundy dzięki synchronizacji sesji i GARP bez ryzyka asymetrii ECMP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak wymusić stanową inspekcję NGFW między dwoma VRF najemców w EVPN bez naruszania wielonajemczości?',
          a: 'B1-B2: Podłącz oba VRF osobno do zapory podinterfejsami VRF-Lite i pozwól zaporze routować między nimi. Szczegóły Senior: Stosując VRF-Split Sandwich (`Eth1/49.3901` w `VRF_CORP`, `Eth1/49.3902` w `VRF_PCI`), całkowicie pomijasz route leaking w sieci EVPN. `VRF_CORP` poznaje podsieci `VRF_PCI` wyłącznie przez eBGP z NGFW, gwarantując inspekcję L7 dla każdego przepływu między VRF.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-bl-wan-sdwan-campus-handoff
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-wan-sdwan-campus-handoff',
    {
      title: 'Підключення до Enterprise WAN, Catalyst SD-WAN і Campus Core: тегування та запобігання петлям',
      designBrief:
        'Зʼєднайте фабрики EVPN-VXLAN з мережами MPLS WAN, маршрутизаторами Cisco Catalyst SD-WAN Edge (OMP-у-BGP) і ядрами кампусу Catalyst (OSPF/eBGP), запобігаючи петлям маршрутизації між подвійними Border Leafs та небезпекам взаємної редистрибуції.',
      overview:
        'У реальних корпоративних мережах Border Leafs рідко спілкуються лише з одним маршрутизатором; вони одночасно стикуються з **маршрутизаторами MPLS/DIA WAN**, **Cisco Catalyst SD-WAN Edges (cEdge/vEdge)**, що транслюють OMP у BGP, та **ядрами кампусу Catalyst 9500/9600** на OSPF або eBGP. Оскільки Border Leafs розгортаються парами (`BL1` і `BL2`) і часто підключаються до парних шлюзів WAN/SD-WAN/Campus, **взаємна редистрибуція** або некоректні маніпуляції `AS-Path` у контурі `BL1 <-> WAN <-> BL2` породжують критичні петлі маршрутизації, якщо на кожній межі не застосовані **BGP community / route tagging**, **гігієна ASN** і **фільтри запобігання петлям**.',
      keyConcepts: [
        {
          term: 'Ризик петлі на подвійному Border із Catalyst SD-WAN Edge (OMP <-> BGP)',
          detail: 'Коли `BL1` і `BL2` піднімають eBGP до двох **Catalyst SD-WAN cEdges** (`cEdge-1`, `cEdge-2`), OMP перерозподіляє префікси ЦОД (`10.10.0.0/16`) у SD-WAN overlay і назад у BGP на сусідньому cEdge. Без фільтрації за **BGP community / route-tag (`65100:1000`)** або узгодженої політики Site-ID/ASN `cEdge-2` може повернути підмережу ЦОД назад на `BL2` з кращою метрикою або зміненим AS-Path.'
        },
        {
          term: 'Небезпека взаємної редистрибуції OSPF-у-BGP на межі з ядром кампусу',
          detail: 'Старі ядра кампусу, підключені по **OSPF** до Border Leafs, створюють **інверсію Administrative Distance (AD)**: eBGP (`AD 20`) перемагає OSPF (`AD 110`), тоді як iBGP (`AD 200`) програє OSPF (`AD 110`). Якщо `BL1` редистрибує префікси EVPN у кампусний OSPF, а `BL2` отримує їх назад через OSPF (`AD 110 < iBGP 200`), `BL2` почне слати внутрішньофабричний трафік через кампус!'
        },
        {
          term: 'Детерміноване тегування та гігієна `allowas-in` / `as-override`',
          detail: 'Позначайте кожен префікс, згенерований фабрикою EVPN на Border Leaf, окремим **BGP Community** (`65100:1000`) і/або **OSPF Tag** (`1010`), і явно **блокуйте** ці теги на вході всіх Border Leafs. Ніколи не вмикайте `allowas-in` без жорсткого блокування власних спільнот і префіксів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Унікальний ASN проти спільного ASN на межі фабрики',
          detail: 'Оскільки обидва `BL1` і `BL2` належать до фабричного `AS 65100`, стандартна перевірка `AS-Path` у BGP автоматично відкидає префікси з `65100`, що повертаються на `BL2` із WAN/SD-WAN. Уникайте `as-override` у бік SD-WAN/WAN, якщо тільки кілька сайтів не ділять `AS 65100` — у такому разі обовʼязково застосовуйте **Site-of-Origin (SoO)** (`extcommunity soo 65100:1`).'
        },
        {
          title: 'Схема тегування маршрутів для WAN, SD-WAN і кампусу',
          detail: 'Призначте чіткі мітки меж: `65100:1000` (походження з ЦОД), `65100:2000` (WAN/MPLS), `65100:3000` (SD-WAN Overlay), `65100:4000` (ядро кампусу). Вхідний `route-map` на `BL1`/`BL2` відхиляє `65100:1000` від зовнішніх сусідів, унеможливлюючи петлю через WAN або кампус.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не налаштовуйте взаємну редистрибуцію між **OSPF** і **BGP** на парі Border Leaf без двосторонніх правил блокування за тегами (`deny tag 1010`) **та** жорстких обмежень за prefix-list. Незахищене порівняння iBGP (`AD 200`) проти OSPF (`AD 110`) змусить `BL2` ганяти внутрішньо-ЦОД трафік петлею через ядро кампусу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Розгортайте нові `route-map` для WAN/SD-WAN/кампусу в режимі аудиту `soft-reconfiguration inbound`, перевіряйте співвідношення `received-routes` та прийнятих префіксів і зніміть `checkpoint pre-wan-handoff` перед зняттям початкових захисних фільтрів.'
        },
          'Відкат (rollback): відновіть попередні політики сусідства BGP VRF-Lite на Border Leaf і відкличте нові префікси Type-5 із перевіркою симетрії зворотного шляху.'
        ],
      cliTitles: [
        'Тегування спільнот BGP та політика антипетлі для SD-WAN / WAN сусідів на Border Leaf (Simulated evidence)',
        'Аудит тегів OSPF-у-EVPN та пріоритету AD на межі з ядром кампусу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2` підтверджує, що вихідні агрегати ЦОД несуть `65100:1000`, `RM_FROM_SDWAN` відхиляє будь-які віддзеркалені префікси ЦОД із `CL_DC_ORIGINATED`, а `show ip route vrf VRF_CORP 10.10.0.0/16 detail` показує локальний маршрут `BGP/EVPN` замість зовнішнього OSPF кампусу.',
      comparisonTable: {
        title: 'Порівняння стиків зовнішньої інфраструктури на EVPN Border Leafs',
        headers: ['Зовнішній домен', 'Бажаний протокол', 'Головний ризик петлі / субоптимальності', 'Ключовий запобіжник'],
        rows: [
          ['Enterprise MPLS WAN', 'eBGP поверх VRF-Lite', 'WAN PE віддзеркалює префікс ЦОД на сусідній Border', 'Унікальний DC ASN (`AS-Path`) + `SoO` / фільтр community'],
          ['Catalyst SD-WAN Edge', 'eBGP поверх VRF-Lite (`OMP <-> BGP`)', 'OMP може змінювати атрибути BGP між двома cEdge', 'Явне BGP community (`65100:1000`) + фільтр OMP-тегів'],
          ['Campus Core (Catalyst 9500/9600)', 'Переважно eBGP; OSPF для legacy', 'OSPF `AD 110` перемагає iBGP `AD 200` на Border', 'Мігрувати стик кампусу на eBGP або фільтрувати теги OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Внутрішній трафік ЦОД до `10.10.20.0/24` починає ходити петлею через ядро кампусу після перезавантаження чи флепу `BL2`',
          causes: [
            'Взаємна редистрибуція між EVPN iBGP (`AD 200`) і кампусним OSPF (`AD 110`) змусила `BL2` обрати OSPF-шлях на `10.10.20.0/24` замість EVPN.',
            'Ядро кампусу не зберегло або не відфільтрувало зовнішній тег OSPF (`1010`) назад у бік фабрики.'
          ],
          resolution: [
            'Переведіть стик із ядром кампусу на **eBGP** (`AD 20`) або налаштуйте сувору фільтрацію вхідного OSPF із забороною `tag 1010`.',
            'Перевірте через `show ip route vrf VRF_CORP`, що маршрути EVPN/BGP мають перевагу над OSPF на обох Border Leafs.'
          ]
        },
        {
          symptom: 'Маршрути філій Catalyst SD-WAN зникають після застосування `RM_FROM_SDWAN` на Border Leaf',
          causes: [
            'У `PL_SDWAN_ALLOWED` забули додати нові зведені блоки філій (`10.70.0.0/16`).',
            'Вихідна політика cEdge видалила або не проставила очікувані community, чи пропущено `send-community`.'
          ],
          resolution: [
            'Перевірте `show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2 received-routes` або відповідність фільтрів.',
            'Додайте відсутні префікси філій у `PL_SDWAN_ALLOWED` та переконайтеся в наявності `send-community both`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запобігання петлям на подвійному Border при стику з SD-WAN і кампусом',
        objectives: [
          'Зімітувати відбиття маршруту з OMP/OSPF назад у `BL2` і довести, що фільтр community `65100:1000` блокує петлю',
          'Перевірити перевагу eBGP (`AD 20`) над OSPF (`AD 110`) на стику з ядром кампусу'
        ],
        steps: [
          'Налаштуйте `RM_TO_SDWAN` (`set community 65100:1000`) і `RM_FROM_SDWAN` (`deny CL_DC_ORIGINATED`) на `BL1` і `BL2`.',
          'Подайте `10.10.0.0/16` назад із симульованого SD-WAN сусіда з community `65100:1000` і підтвердіть відхилення на `BL2`.',
          'Перевірте через `show ip route vrf VRF_CORP`, що фабричні шляхи EVPN/eBGP переважають над резервним OSPF кампусу.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому eBGP значно кращий за OSPF для підключення EVPN Border Leafs до ядра кампусу Catalyst?',
          a: 'B1-B2: eBGP усуває пастки Administrative Distance і суттєво спрощує фільтрацію маршрутів та захист від петель. Деталі Senior: В iBGP EVPN фабриці маршрути EVPN мають `AD 200`, а OSPF — `AD 110`. Якщо `BL1` редистрибує маршрути ЦОД у кампусний OSPF і `BL2` отримує їх назад через OSPF, `BL2` обере обхідний шлях через кампус замість VXLAN. eBGP (`AD 20`) знімає інверсію AD і зберігає перевірку `AS-Path`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Який ризик петлі виникає, коли два EVPN Border Leafs піряться по eBGP із двома Catalyst SD-WAN cEdge?',
          a: 'B1-B2: Маршрути ЦОД, передані в SD-WAN OMP, можуть повернутися назад у другий Border Leaf без фільтрації тегів чи спільнот. Деталі Senior: SD-WAN OMP переносить маршрути через WAN overlay і при повторній генерації на сусідньому cEdge може змінити атрибути BGP. Маркування префіксів ЦОД через BGP community (`65100:1000`) та заборона цієї спільноти на вході `BL1`/`BL2` гарантують відсутність петель.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли на eBGP-пірингу Border Leaf потрібно налаштовувати `Site-of-Origin (SoO)`?',
          a: 'B1-B2: Щоразу, коли два сайти або маршрутизатори мають однаковий BGP ASN і доводиться обходити стандартну перевірку AS-Path. Деталі Senior: Якщо на MPLS WAN застосовується `as-override` або `allowas-in` для сайтів зі спільним `AS 65100`, базовий захист `AS-Path` вимикається. Призначення `extcommunity soo 65100:1` на сайт блокує імпорт на `BL2` маршрутів, що вийшли з `BL1` через WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Як під час міграції межі Кампус–ЦОД з OSPF на BGP гарантувати відсутність петель, доки працюють обидва протоколи?',
          a: 'B1-B2: Використовуйте унікальні теги маршрутів із кожного боку і блокуйте повернення маршрутів із власним тегом походження. Деталі Senior: Застосуйте двостороннє тегування (`tag 1010` ЦОД->Кампус, `tag 4010` Кампус->ЦОД), забороніть `tag 1010` на зворотному вході з кампусу та узгодьте `AD` через `distance bgp` або роздільні префікси до повного вимкнення OSPF.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Połączenie z Enterprise WAN, Catalyst SD-WAN i Campus Core: tagowanie tras i ochrona przed pętlami',
      designBrief:
        'Połącz sieci EVPN-VXLAN z sieciami MPLS WAN, routerami Cisco Catalyst SD-WAN Edge (OMP-do-BGP) oraz rdzeniami kampusu Catalyst (OSPF/eBGP), eliminując pętle routingu na podwójnych Border Leafs oraz pułapki wzajemnej redystrybucji.',
      overview:
        'W produkcyjnych sieciach korporacyjnych przełączniki Border Leaf rzadko współpracują z pojedynczym routerem; obsługują jednocześnie **routery Enterprise MPLS/DIA WAN**, **bramy Cisco Catalyst SD-WAN Edge (cEdge/vEdge)** tłumaczące OMP na BGP oraz **rdzenie kampusu Catalyst 9500/9600** oparte na OSPF lub eBGP. Ponieważ Border Leafs występują parami (`BL1` i `BL2`) i często łączą się z parzystymi bramami WAN/SD-WAN/Campus, **wzajemna redystrybucja** lub nieostrożna manipulacja `AS-Path` w pętli `BL1 <-> WAN <-> BL2` wywołuje poważne pętle routingu, jeśli na każdej granicy brakuje deterministycznego **tagowania społecznościami BGP / tagami tras**, **higieny ASN** oraz **filtrów przeciw-pętlowych**.',
      keyConcepts: [
        {
          term: 'Ryzyko pętli podwójnego brzegu z Catalyst SD-WAN Edge (OMP <-> BGP)',
          detail: 'Gdy `BL1` i `BL2` utrzymują eBGP z dwoma **Catalyst SD-WAN cEdges** (`cEdge-1`, `cEdge-2`), OMP przenosi prefiksy DC (`10.10.0.0/16`) przez sieć SD-WAN i ogłasza je z powrotem do BGP na drugim cEdge. Bez filtrowania po **BGP community / tagu trasy (`65100:1000`)** lub spójnej polityki Site-ID/ASN `cEdge-2` może wstrzyknąć podsieć DC z powrotem do `BL2` z lepszą metryką lub zmienionym AS-Path.'
        },
        {
          term: 'Zagrożenia wzajemnej redystrybucji OSPF-do-BGP na styku z kampusem',
          detail: 'Starsze rdzenie kampusu łączące się przez **OSPF** z Border Leafs wprowadzają **odwrócenie Administrative Distance (AD)**: eBGP (`AD 20`) wygrywa z OSPF (`AD 110`), lecz iBGP (`AD 200`) przegrywa z OSPF (`AD 110`). Jeśli `BL1` redystrybuuje prefiksy EVPN do kampusu przez OSPF, a `BL2` odbierze je zwrotnie przez OSPF (`AD 110 < iBGP 200`), `BL2` skieruje ruch wewnętrzny DC okrężną drogą przez kampus!'
        },
        {
          term: 'Deterministyczne tagowanie i higiena `allowas-in` / `as-override`',
          detail: 'Oznaczaj każdy prefiks pochodzący z sieci EVPN na Border Leaf dedykowaną **społecznością BGP** (`65100:1000`) oraz/lub **tagiem OSPF** (`1010`), a następnie jawnie **odrzucaj** te znaczniki na wejściu wszystkich Border Leafs. Nigdy nie włączaj `allowas-in` bez ścisłej listy blokującej własne społeczności i prefiksy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Unikalny ASN vs współdzielony ASN na brzegu',
          detail: 'Ponieważ oba `BL1` i `BL2` działają w tym samym `AS 65100`, natywna kontrola `AS-Path` w BGP automatycznie blokuje powrót prefiksów zawierających `65100` do `BL2` z WAN/SD-WAN. Unikaj `as-override` w stronę SD-WAN/WAN, chyba że wiele lokalizacji współdzieli `AS 65100` — wtedy obowiązkowy jest atrybut **Site-of-Origin (SoO)** (`extcommunity soo 65100:1`).'
        },
        {
          title: 'Plan tagowania tras między WAN, SD-WAN i kampusem',
          detail: 'Przypisz czytelne znaczniki granic: `65100:1000` (pochodzenie z DC), `65100:2000` (WAN/MPLS), `65100:3000` (SD-WAN Overlay), `65100:4000` (rdzeń kampusu). Przychodząca `route-map` na `BL1`/`BL2` odrzuca `65100:1000` od sąsiadów zewnętrznych, blokując pętlę przez WAN lub kampus.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie konfiguruj wzajemnej redystrybucji między **OSPF** i **BGP** na parze Border Leaf bez dwustronnych reguł blokujących tagi (`deny tag 1010`) **oraz** precyzyjnych filtrów prefix-list. Niechronione starcie iBGP (`AD 200`) z OSPF (`AD 110`) sprawi, że `BL2` przekieruje ruch wewnątrz DC przez rdzeń kampusu.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wdrażaj nowe `route-map` dla WAN/SD-WAN/kampusu w trybie audytu `soft-reconfiguration inbound`, porównuj liczniki `received-routes` z trasami przyjętymi i wykonaj `checkpoint pre-wan-handoff` przed zdjęciem początkowych filtrów blokujących.'
        },
          'Wycofanie (rollback): przywróć poprzednie polityki sąsiedztwa BGP VRF-Lite na Border Leaf i wycofaj nowe prefiksy Type-5, weryfikując symetrię ścieżki powrotnej.'
        ],
      cliTitles: [
        'Tagowanie społeczności BGP i polityka przeciw-pętlowa dla sąsiadów SD-WAN / WAN na Border Leaf (Simulated evidence)',
        'Audyt tagów OSPF-do-EVPN i priorytetu AD na styku z rdzeniem kampusu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2` potwierdza, że wychodzące agregaty DC niosą `65100:1000`, `RM_FROM_SDWAN` blokuje odbite prefiksy DC z `CL_DC_ORIGINATED`, a `show ip route vrf VRF_CORP 10.10.0.0/16 detail` pokazuje lokalną trasę `BGP/EVPN` zamiast zewnętrznej OSPF kampusu.',
      comparisonTable: {
        title: 'Porównanie styków infrastruktury zewnętrznej na EVPN Border Leafs',
        headers: ['Domena zewnętrzna', 'Preferowany protokół', 'Główne ryzyko pętli / suboptymalności', 'Kluczowe zabezpieczenie'],
        rows: [
          ['Enterprise MPLS WAN', 'eBGP przez VRF-Lite', 'WAN PE odbija prefiks DC na bliźniaczy Border', 'Unikalny DC ASN (`AS-Path`) + `SoO` / filtr community'],
          ['Catalyst SD-WAN Edge', 'eBGP przez VRF-Lite (`OMP <-> BGP`)', 'OMP może zmieniać atrybuty BGP między dwoma cEdge', 'Jawne BGP community (`65100:1000`) + filtr tagów OMP'],
          ['Campus Core (Catalyst 9500/9600)', 'Preferowany eBGP; OSPF w starszych sieciach', 'OSPF `AD 110` wygrywa z iBGP `AD 200` na Border', 'Migracja styku kampusu do eBGP lub filtrowanie tagów OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch wewnątrz DC do `10.10.20.0/24` zaczyna krążyć przez rdzeń kampusu po restarcie lub niestabilności `BL2`',
          causes: [
            'Wzajemna redystrybucja między EVPN iBGP (`AD 200`) i kampusowym OSPF (`AD 110`) skłoniła `BL2` do wyboru OSPF zamiast EVPN dla `10.10.20.0/24`.',
            'Rdzeń kampusu nie zachował lub nie odfiltrował zewnętrznego tagu OSPF (`1010`) w drodze powrotnej.'
          ],
          resolution: [
            'Zmień protokół na styku z kampusem na **eBGP** (`AD 20`) lub wdróż ścisłe filtrowanie przychodzącego OSPF blokujące `tag 1010`.',
            'Zweryfikuj przez `show ip route vrf VRF_CORP`, że trasy EVPN/BGP są preferowane względem OSPF na obu Border Leafs.'
          ]
        },
        {
          symptom: 'Trasy oddziałów Catalyst SD-WAN znikają po włączeniu `RM_FROM_SDWAN` na Border Leaf',
          causes: [
            'Lista `PL_SDWAN_ALLOWED` pominęła nowe bloki adresowe oddziałów (`10.70.0.0/16`).',
            'Polityka wychodząca na cEdge usunęła lub nie dodała oczekiwanej społeczności albo pominięto `send-community`.'
          ],
          resolution: [
            'Sprawdź `show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2 received-routes` i dopasowanie reguł.',
            'Uzupełnij `PL_SDWAN_ALLOWED` o brakujące agregaty oddziałów oraz potwierdź `send-community both` po obu stronach.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ochrona przed pętlami na podwójnym Border dla styku SD-WAN i kampusu',
        objectives: [
          'Zasymulować odbicie trasy z OMP/OSPF z powrotem do `BL2` i wykazać blokadę pętli przez filtr `65100:1000`',
          'Zweryfikować pierwszeństwo eBGP (`AD 20`) przed OSPF (`AD 110`) na styku z rdzeniem kampusu'
        ],
        steps: [
          'Skonfiguruj `RM_TO_SDWAN` (`set community 65100:1000`) i `RM_FROM_SDWAN` (`deny CL_DC_ORIGINATED`) na `BL1` i `BL2`.',
          'Wstrzyknij `10.10.0.0/16` z symulowanego sąsiada SD-WAN ze społecznością `65100:1000` i potwierdź odrzucenie na `BL2`.',
          'Potwierdź przez `show ip route vrf VRF_CORP`, że ścieżki EVPN/eBGP wygrywają z zapasowym OSPF kampusu.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego eBGP jest zdecydowanie lepsze od OSPF przy łączeniu EVPN Border Leafs z rdzeniem kampusu Catalyst?',
          a: 'B1-B2: eBGP eliminuje pułapki Administrative Distance oraz znacznie upraszcza filtrowanie tras i ochronę przed pętlami. Szczegóły Senior: W sieci iBGP EVPN trasy EVPN mają `AD 200`, a OSPF ma `AD 110`. Jeśli `BL1` redystrybuuje trasy DC do kampusowego OSPF i `BL2` odbierze je przez OSPF, `BL2` wybierze objazd przez kampus zamiast VXLAN. eBGP (`AD 20`) usuwa odwrócenie AD i zachowuje weryfikację `AS-Path`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie ryzyko pętli pojawia się, gdy dwa EVPN Border Leafs prowadzą peering eBGP z dwoma Catalyst SD-WAN cEdge?',
          a: 'B1-B2: Trasy DC przekazane do SD-WAN OMP mogą wrócić do drugiego Border Leaf, jeśli nie filtruje się tagów ani społeczności. Szczegóły Senior: SD-WAN OMP przenosi trasy przez sieć WAN i przy ponownym rozgłoszeniu na sąsiednim cEdge może zmodyfikować atrybuty BGP. Oznaczanie prefiksów DC społecznością BGP (`65100:1000`) i blokowanie jej na wejściu `BL1`/`BL2` gwarantuje brak pętli.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy na peeringu eBGP na Border Leaf należy skonfigurować `Site-of-Origin (SoO)`?',
          a: 'B1-B2: Zawsze wtedy, gdy dwie lokalizacje lub routery współdzielą ten sam BGP ASN i trzeba ominąć standardowe sprawdzanie AS-Path. Szczegóły Senior: Jeśli w sieci MPLS WAN używa się `as-override` lub `allowas-in` przy wspólnym `AS 65100`, podstawowa ochrona `AS-Path` przestaje działać. Przypisanie `extcommunity soo 65100:1` dla lokalizacji zapobiega importowi na `BL2` tras rozgłoszonych przez `BL1` przez WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak podczas migracji granicy Kampus–DC z OSPF na BGP zagwarantować brak pętli, dopóki działają oba protokoły?',
          a: 'B1-B2: Stosuj unikalne tagi tras po każdej ze stron i blokuj powrót tras niosących własny tag pochodzenia. Szczegóły Senior: Wdróż obustronne tagowanie (`tag 1010` DC->Kampus, `tag 4010` Kampus->DC), odrzucaj `tag 1010` przy imporcie z kampusu oraz dostosuj `AD` przez `distance bgp` lub rozłączne prefiksy aż do pełnego wygaszenia OSPF.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-bl-return-path-ecmp-symmetry
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-return-path-ecmp-symmetry',
    {
      title: 'Симетрія зворотного шляху та ECMP між подвійними Border Leafs: MED, AS-Path і пастки поляризації',
      designBrief:
        'Забезпечте передбачувану симетрію Active/Active ECMP або детермінованого Active/Standby виходу/входу через подвійні Border Leafs, уникаючи розбіжностей BGP MED/AS-Path/вартості IGP та поляризації ECMP-хешування до зовнішніх пристроїв.',
      overview:
        'Подвійні Border Leafs (`BL1` та `BL2`) розгортаються для резервування 2N, проте асиметрична зовнішня маршрутизація мовчки руйнує stateful-пристрої, перевантажує один аплайнк при простої сусіднього або спричиняє стрибки затримки. Справжня **симетрія ECMP** вимагає узгодження обох площин: (1) усередині фабрики Compute Leafs мають інсталювати рівноцінні Type-5 шляхи до `BL1` і `BL2` (`maximum-paths 2` + однакові довжина `AS-Path` та `MED`); (2) ззовні маршрутизатори WAN/Campus/Firewall мають мати рівноцінні шляхи назад до `BL1` і `BL2` — або, коли stateful-інспекція вимагає одного активного вузла, **вихідний `Local-Pref` і вхідний `MED`/`AS-Path` prepend** повинні привʼязувати обидва напрямки до того самого Border Leaf.',
      keyConcepts: [
        {
          term: 'Фабричний EVPN Multipath (`maximum-paths` і `multipath-relax`)',
          detail: 'За замовчуванням BGP у NX-OS встановлює в `VRF` RIB та EVPN лише **1 найкращий шлях** (`maximum-paths 1`). Для Active/Active балансування North-South на `BL1` і `BL2` на Compute Leafs потрібні `maximum-paths 2` (або `4`) під `router bgp -> vrf <name> -> address-family ipv4 unicast` (і `maximum-paths ibgp 2`), а також `bestpath as-path multipath-relax`, якщо `BL1`/`BL2` отримують маршрути через різні AS-Path.'
        },
        {
          term: 'Пастка асиметрії BGP `MED` і вартості IGP',
          detail: 'В iBGP EVPN фабриці BGP після `AS-Path`, `Origin` і `MED` порівнює **IGP-метрику до BGP Next-Hop (Border PIP)**. Якщо `BL1` має іншу вартість OSPF до Spine або отримує `MED 10` від `WAN-1`, а `BL2` отримує `MED 20` від `WAN-2`, Compute Leafs одностайно спрямують **100% виходу** на `BL1`, тоді як `WAN-2` може далі повертати 50% трафіку на `BL2`!'
        },
        {
          term: 'Поляризація ECMP між подвійними Border і екранами',
          detail: 'Коли Compute Leafs хешують потоки до `BL1`/`BL2` тим самим **5-кортежним seed хешування**, що й Spine underlay або зовнішній Port-Channel NGFW, **ECMP polarization** зганяє всі великі потоки на одні й ті самі фізичні лінки. Зміна **hash offset/seed** між рівнями Spine і Leaf усуває систематичне перевантаження окремих лінків.'
        }
      ],
      architectureDetails: [
        {
          title: 'Детерміноване закріплення Active/Standby (режим Stateful Middlebox)',
          detail: 'Коли зовнішні пристрої NAT/IPS не синхронізують стан між `BL1` і `BL2`, відмовтеся від Active/Active ECMP і налаштуйте **узгоджений Active/Standby**: задайте вхідний `local-preference 200` на `BL1` (проти `100` на `BL2`) для виходу та вихідний `MED 50` (або без prepend) на `BL1` (проти `MED 200` + `prepend 65100` на `BL2`) для зворотного шляху.'
        },
        {
          title: 'Використання `bgp graceful-shutdown` для безшовного обслуговування',
          detail: 'Перед оновленням NX-OS на `BL1` увімкніть `router bgp 65100 -> graceful-shutdown activate` (RFC 8326 `GSHUT` `65535:0` / знижений `local-pref 0`). Compute Leafs і зовнішні eBGP-маршрутизатори плавно переведуть потоки на `BL2` ще до вимкнення жодного інтерфейсу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте `maximum-paths eibgp` чи `bestpath as-path multipath-relax` наосліп без перевірки, що **обидва** Border Leafs ведуть через маршрутизатори без збереження стану або через синхронізовані кластери NGFW. Увімкнення Active/Active ECMP перед несинхронізованими stateful-екранами спричинить миттєві випадкові обриви TCP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зніміть `checkpoint pre-ecmp-policy` перед зміною `maximum-paths`, `local-preference` або `MED` `route-map` на Border чи Compute Leafs. Перевірте симетрію шляхів з обох боків командою `show bgp vrf VRF_CORP` і в разі перекосу відкотіть через `rollback running-config checkpoint pre-ecmp-policy`.'
        }
      ],
      cliTitles: [
        'Active/Active EVPN Border ECMP проти детермінованого Active/Standby закріплення (Simulated evidence)',
        'Перевірка інсталяції ECMP Multipath, паритету вартості IGP та розподілу хешу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): У режимі Active/Active ECMP команда `show ip route 0.0.0.0/0 vrf VRF_CORP` на Compute Leaf-1 показує два рівні шляхи (`via 10.255.1.21` і `via 10.255.1.22`), а `show forwarding ipv4 route` підтверджує програмування обох VXLAN-суміжностей в апаратний ECMP. У режимі Standby-закріплення 100% прямого та зворотного трафіку детерміновано фіксується на `BL1` (`10.255.1.21`).',
      comparisonTable: {
        title: 'Моделі симетрії виходу/входу на подвійних Nexus 9000 Border Leafs',
        headers: ['Модель симетрії', 'Прямий шлях (DC -> Ext)', 'Зворотний шлях (Ext -> DC)', 'Коли застосовувати'],
        rows: [
          ['Active/Active EVPN ECMP', '5-tuple ECMP між PIP `BL1` і `BL2`', 'eBGP ECMP від зовнішнього ядра до `BL1` і `BL2`', 'Безстанові ядра WAN/Campus або A/P чи кластерні NGFW'],
          ['Узгоджений Active/Standby', '`local-pref 200` на `BL1` (`100` на `BL2`)', 'Нижчий `MED` / без prepend на `BL1`', 'Два незалежні stateful-екрани або асиметричний ISP/NAT'],
          ['Симетричний поділ за VRF', '`VRF_CORP` активний на `BL1`; `VRF_PCI` на `BL2`', 'Узгоджені `MED`/prepend окремо на кожен VRF', 'Балансує смугу між 2 Border без попотокового ECMP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Compute Leaf-1 спрямовує 100% зовнішнього трафіку лише на `BL1`, хоча на всіх Leaf налаштовано `maximum-paths ibgp 4`',
          causes: [
            '`BL1` отримує `0.0.0.0/0` із `MED 10` від `WAN-1`, а `BL2` — із `MED 20` від `WAN-2`, що порушує рівність для BGP multipath.',
            'Вартість OSPF в underlay від Compute Leaf-1 до `BL1` PIP (`10.255.1.21`) нижча, ніж до `BL2` PIP (`10.255.1.22`), через падіння аплайнку до Spine.'
          ],
          resolution: [
            'Вирівняйте вхідний `MED` (наприклад, `set metric 0` на вході `BL1` і `BL2`) або узгодьте зовнішні метрики.',
            'Перевірте через `show ip route 10.255.1.21` і `10.255.1.22` на Compute Leaf-1 рівність OSPF-метрик через усі Spine-лінки.'
          ]
        },
        {
          symptom: 'Один аплайнк 100G на `BL1` завантажений на 85%, тоді як аналогічний на `BL2` простоює нижче 10% під час резервного копіювання',
          causes: [
            'Поляризація ECMP-хешування між Spine underlay та Border Port-Channel скеровує довгоживучі потоки бекапу на той самий лінк.',
            'Сервери резервного копіювання використовують поодинокі TCP-потоки або хешування лише за IP (`src-dst-ip`) замість L4 (`src-dst-ip-port`).'
          ],
          resolution: [
            'Перевірте `port-channel load-balance src-dst ip-l4port` і змініть зміщення ECMP-хешування між рівнями Spine та Leaf.',
            'Забезпечте багатопотоковий режим резервного копіювання та звірте лічильники інтерфейсів усіх учасників ECMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика асиметрії MED та плавне виведення через BGP Graceful-Shutdown',
        objectives: [
          'Відтворити перекіс трафіку на один Border через нерівні зовнішні значення `MED` та відновити повноцінний ECMP',
          'Виконати безшовне виведення `BL1` за допомогою `bgp graceful-shutdown`'
        ],
        steps: [
          'Налаштуйте `maximum-paths 2` і `maximum-paths ibgp 2` на Compute Leaf-1 та переконайтеся в рівноцінних маршрутах `0.0.0.0/0` на PIP `BL1` і `BL2`.',
          'Задайте `MED 50` на зовнішньому маршруті `BL2` і зафіксуйте згортання ECMP на `BL1`; нормалізуйте `MED` на вході для відновлення ECMP.',
          'Активуйте `graceful-shutdown activate` на `BL1` і переконайтеся у плавному переході трафіку на `BL2` без втрати пакетів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Compute Leaf за замовчуванням надсилає весь трафік North-South лише на один Border Leaf, навіть коли два Border Leafs оголошують `0.0.0.0/0`?',
          a: 'B1-B2: За замовчуванням BGP встановлює тільки один найкращий шлях, доки не ввімкнено multipath, і будь-яка нерівність метрик ламає баланс. Деталі Senior: У NX-OS BGP за замовчуванням `maximum-paths 1`. Навіть після додавання `maximum-paths ibgp 2` обидва шляхи мають збігатися за `Weight`, `Local-Pref`, довжиною `AS-Path`, `Origin`, `MED` і **вартістю IGP до Border PIP** — одна відмінність `MED` або падіння аплайнку до Spine згортає ECMP до одного вузла.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як гарантувати проходження прямого і зворотного трафіку через той самий Border Leaf, якщо зовні стоять некластеризовані stateful-екрани?',
          a: 'B1-B2: Зробіть один Border Leaf пріоритетним одночасно для виходу й входу за допомогою `Local-Preference` та `AS-Path`/`MED`. Деталі Senior: Встановіть вищий `local-preference` (`200` проти `100`) на `BL1` для виходу з фабрики, а префікси ЦОД із `BL1` оголошуйте з меншим `MED` і коротшим `AS-Path` (prepend `65100` на `BL2`) для входу зовні, жорстко фіксуючи обидва напрямки на `BL1`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що таке поляризація ECMP-хешування у фабриці Clos + Border Leaf і як їй запобігти?',
          a: 'B1-B2: Коли послідовні рівні комутаторів використовують однаковий алгоритм хешування, потоки збиваються на одні й ті самі лінки замість рівномірного розподілу. Деталі Senior: Оскільки VXLAN кодує потоки зовнішнім UDP source-port + IP/L4, при однаковій функції та seed хешу на Spine і Border Port-Channel частина потоків постійно потрапляє в один і той самий фізичний порт. Зміна seed/offset між рівнями Spine і Leaf вирівнює навантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `bgp graceful-shutdown` кращий за просте вимкнення `Ethernet1/49` під час оновлення NX-OS на Border Leaf?',
          a: 'B1-B2: Він заздалегідь попереджає сусідні маршрутизатори переключити шляхи до розриву лінків, виключаючи чорні діри під час збіжності BGP. Деталі Senior: Раптове вимкнення порту чи перезавантаження створює вікно втрат, поки Compute Leafs тримають старі Type-5 маршрути в кеші. `graceful-shutdown` додає `GSHUT` (`65535:0`) і знижує `local-pref`, даючи всім сусідам чисто перейти на `BL2` до падіння інтерфейсів.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Symetria ścieżki powrotnej i ECMP na dwóch Border Leafs: MED, AS-Path i pułapki polaryzacji',
      designBrief:
        'Zaprojektuj przewidywalną symetrię Active/Active ECMP lub deterministycznego Active/Standby dla ruchu wychodzącego i przychodzącego na dwóch Border Leafs, unikając rozbieżności BGP MED/AS-Path/kosztu IGP oraz polaryzacji hashowania ECMP.',
      overview:
        'Podwójne Border Leafs (`BL1` i `BL2`) zapewniają nadmiarowość 2N, jednak asymetryczny routing zewnętrzny po cichu psuje stanowe urządzenia pośredniczące, wysyca jedno łącze przy bezczynnym drugim albo wywołuje skoki opóźnień. Prawdziwa **symetria ECMP** wymaga zgrania obu płaszczyzn: (1) wewnątrz sieci Compute Leafs muszą instalować równoważne ścieżki Type-5 do `BL1` i `BL2` (`maximum-paths 2` + identyczna długość `AS-Path` i `MED`); (2) na zewnątrz routery WAN/Campus/Firewall muszą utrzymywać równoważne ścieżki powrotne do `BL1` i `BL2` — lub, gdy inspekcja stanowa wymusza pojedynczy węzeł aktywny, **wychodzące `Local-Pref` oraz przychodzące `MED`/`AS-Path` prepend** muszą przypinać oba kierunki do tego samego Border Leaf.',
      keyConcepts: [
        {
          term: 'Fabryczny EVPN Multipath (`maximum-paths` i `multipath-relax`)',
          detail: 'Domyślnie BGP w NX-OS instaluje w `VRF` RIB i EVPN tylko **1 najlepszą ścieżkę** (`maximum-paths 1`). Aby uzyskać równoważenie Active/Active North-South na `BL1` i `BL2`, Compute Leafs wymagają `maximum-paths 2` (lub `4`) w `router bgp -> vrf <name> -> address-family ipv4 unicast` (oraz `maximum-paths ibgp 2`), a także `bestpath as-path multipath-relax`, jeśli `BL1`/`BL2` odbierają trasy przez różne ścieżki AS-Path.'
        },
        {
          term: 'Pułapka asymetrii BGP `MED` oraz kosztu IGP',
          detail: 'W sieci iBGP EVPN BGP po `AS-Path`, `Origin` i `MED` porównuje **metrykę IGP do BGP Next-Hop (Border PIP)**. Jeśli `BL1` ma inny koszt OSPF do Spine albo otrzymuje `MED 10` z `WAN-1`, a `BL2` dostaje `MED 20` z `WAN-2`, Compute Leafs jednogłośnie skierują **100% ruchu wychodzącego** na `BL1`, podczas gdy `WAN-2` nadal może zwracać 50% ruchu na `BL2`!'
        },
        {
          term: 'Polaryzacja ECMP między podwójnym Border a zaporami',
          detail: 'Gdy Compute Leafs hashują przepływy do `BL1`/`BL2` tym samym **5-krotkowym ziarnem hasha**, co warstwa Spine underlay lub zewnętrzny Port-Channel NGFW, **polaryzacja ECMP** kieruje wszystkie duże przepływy na te same fizyczne łącza. Zmiana **hash offset/seed** między warstwami Spine i Leaf zapobiega systematycznemu przeciążaniu wybranych portów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Deterministyczne przypięcie Active/Standby (tryb Stateful Middlebox)',
          detail: 'Gdy zewnętrzne urządzenia NAT/IPS nie współdzielą stanu między `BL1` i `BL2`, zrezygnuj z Active/Active ECMP i zastosuj **zsynchronizowane Active/Standby**: ustaw `local-preference 200` na wejściu `BL1` (vs `100` na `BL2`) dla ruchu wychodzącego ORAZ `MED 50` (bez prepend) na wyjściu `BL1` (vs `MED 200` + `prepend 65100` na `BL2`) dla ruchu powrotnego.'
        },
        {
          title: 'Użycie `bgp graceful-shutdown` do bezprzerwowych prac utrzymaniowych',
          detail: 'Przed aktualizacją NX-OS na `BL1` aktywuj `router bgp 65100 -> graceful-shutdown activate` (RFC 8326 `GSHUT` `65535:0` / obniżone `local-pref 0`). Compute Leafs i zewnętrzne routery eBGP płynnie przeniosą ruch na `BL2` zanim jakikolwiek port zostanie wyłączony.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj na ślepo `maximum-paths eibgp` ani `bestpath as-path multipath-relax` bez upewnienia się, że **oba** Border Leafs prowadzą przez bezstanowe routery lub zsynchronizowane klastry NGFW. Włączenie Active/Active ECMP przed niezsynchronizowanymi zaporami stanowymi wywoła natychmiastowe zrywanie sesji TCP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Utwórz `checkpoint pre-ecmp-policy` przed zmianą `maximum-paths`, `local-preference` lub `route-map` z `MED` na Border czy Compute Leafs. Zweryfikuj symetrię ścieżek z obu stron przez `show bgp vrf VRF_CORP` i w razie zachwiania przywróć stan przez `rollback running-config checkpoint pre-ecmp-policy`.'
        }
      ],
      cliTitles: [
        'Active/Active EVPN Border ECMP vs deterministyczne przypięcie Active/Standby (Simulated evidence)',
        'Weryfikacja instalacji ECMP Multipath, zgodności kosztu IGP i rozkładu hashowania (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): W trybie Active/Active ECMP `show ip route 0.0.0.0/0 vrf VRF_CORP` na Compute Leaf-1 pokazuje dwie równe ścieżki (`via 10.255.1.21` i `via 10.255.1.22`), a `show forwarding ipv4 route` potwierdza zaprogramowanie obu sąsiedztw VXLAN w sprzętowym ECMP. W trybie Standby 100% ruchu w obie strony deterministycznie trafia na `BL1` (`10.255.1.21`).',
      comparisonTable: {
        title: 'Modele symetrii wyjścia/wejścia na podwójnych Nexus 9000 Border Leafs',
        headers: ['Model symetrii', 'Ścieżka wychodząca (DC -> Ext)', 'Ścieżka powrotna (Ext -> DC)', 'Kiedy stosować'],
        rows: [
          ['Active/Active EVPN ECMP', '5-tuple ECMP między PIP `BL1` i `BL2`', 'eBGP ECMP z rdzenia zewnętrznego do `BL1` i `BL2`', 'Bezstanowe rdzenie WAN/Campus lub klastry/A-P NGFW'],
          ['Spójne Active/Standby', '`local-pref 200` na `BL1` (`100` na `BL2`)', 'Niższy `MED` / brak prepend na `BL1`', 'Dwie niezależne zapory stanowe lub asymetryczny ISP/NAT'],
          ['Symetryczny podział per VRF', '`VRF_CORP` aktywny na `BL1`; `VRF_PCI` na `BL2`', 'Dopasowane `MED`/prepend per VRF', 'Równoważy pasmo na 2 Border bez per-flow ECMP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Compute Leaf-1 wysyła 100% ruchu zewnętrznego tylko do `BL1`, mimo że wszystkie Leaf mają `maximum-paths ibgp 4`',
          causes: [
            '`BL1` otrzymuje `0.0.0.0/0` z `MED 10` od `WAN-1`, a `BL2` otrzymuje `MED 20` od `WAN-2`, co łamie remis BGP multipath.',
            'Koszt OSPF w underlay z Compute Leaf-1 do `BL1` PIP (`10.255.1.21`) jest niższy niż do `BL2` PIP (`10.255.1.22`) z powodu awarii łącza Spine.'
          ],
          resolution: [
            'Wyrównaj przychodzący `MED` (np. `set metric 0` na wejściu `BL1` i `BL2`) albo ujednolić zewnętrzne metryki.',
            'Sprawdź przez `show ip route 10.255.1.21` oraz `10.255.1.22` na Compute Leaf-1 identyczność metryk OSPF na łączach Spine.'
          ]
        },
        {
          symptom: 'Jedno łącze 100G na `BL1` ma 85% obciążenia, podczas gdy bliźniacze na `BL2` pozostaje poniżej 10% podczas backupów',
          causes: [
            'Polaryzacja hasha ECMP między warstwą Spine underlay a Port-Channel na Border kieruje długie strumienie backupu w ten sam port.',
            'Serwery backupowe używają pojedynczych strumieni TCP lub hashowania tylko po IP (`src-dst-ip`) zamiast L4 (`src-dst-ip-port`).'
          ],
          resolution: [
            'Zweryfikuj `port-channel load-balance src-dst ip-l4port` oraz zmień przesunięcie hasha ECMP między warstwami Spine i Leaf.',
            'Włącz wielostrumieniowe sesje backupowe i sprawdź liczniki na wszystkich łączach ECMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka asymetrii MED i bezprzerwowe opróżnianie przez BGP Graceful-Shutdown',
        objectives: [
          'Odtworzyć przekierowanie ruchu na jeden Border z powodu nierównych zewnętrznych wartości `MED` i przywrócić pełny ECMP',
          'Wykonać bezprzerwowe wycofanie `BL1` za pomocą `bgp graceful-shutdown`'
        ],
        steps: [
          'Skonfiguruj `maximum-paths 2` i `maximum-paths ibgp 2` na Compute Leaf-1 oraz sprawdź równoważne trasy `0.0.0.0/0` do PIP `BL1` i `BL2`.',
          'Ustaw `MED 50` na zewnętrznej trasie `BL2` i zaobserwuj zredukowanie ECMP do samego `BL1`; ujednolić `MED` na wejściu, aby przywrócić ECMP.',
          'Aktywuj `graceful-shutdown activate` na `BL1` i potwierdź płynne przejście ruchu na `BL2` bez utraty pakietów.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Compute Leaf domyślnie kieruje cały ruch North-South tylko do jednego Border Leaf, nawet gdy oba rozgłaszają `0.0.0.0/0`?',
          a: 'B1-B2: Domyślnie BGP instaluje tylko jedną najlepszą ścieżkę bez włączonego multipath, a każda różnica metryk rozstrzyga remis. Szczegóły Senior: W NX-OS BGP domyślnie obowiązuje `maximum-paths 1`. Nawet po ustawieniu `maximum-paths ibgp 2` obie ścieżki muszą być równe pod względem `Weight`, `Local-Pref`, długości `AS-Path`, `Origin`, `MED` oraz **kosztu IGP do Border PIP** — pojedyncza różnica `MED` lub kosztu OSPF redukuje ECMP do jednego Border.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak zagwarantować, że ruch wychodzący i powrotny korzysta z tego samego Border Leaf przy nieklastrowanych zaporach stanowych?',
          a: 'B1-B2: Uczyń jeden Border Leaf preferowanym zarówno dla wyjścia, jak i powrotu za pomocą `Local-Preference` oraz `AS-Path`/`MED`. Szczegóły Senior: Ustaw wyższy `local-preference` (`200` vs `100`) na `BL1` dla ruchu wychodzącego oraz rozgłaszaj prefiksy DC z `BL1` z niższym `MED` i krótszym `AS-Path` (prepend `65100` na `BL2`) dla ruchu wracającego, przypinając oba kierunki do `BL1`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym jest polaryzacja hashowania ECMP w sieci Clos + Border Leaf i jak jej przeciwdziałać?',
          a: 'B1-B2: Gdy kolejne warstwy przełączników używają identycznej funkcji hashowania, przepływy skupiają się na tych samych łączach zamiast rozkładać równomiernie. Szczegóły Senior: Ponieważ VXLAN koduje przepływy przez zewnętrzny port źródłowy UDP + nagłówki IP/L4, identyczne ziarno i wejście hasha na Spine i Port-Channel na Border utrzymują część strumieni na jednym porcie fizycznym. Obrót ziaren/offsetów hasha między warstwami Spine i Leaf przywraca równomierne obciążenie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `bgp graceful-shutdown` jest lepszy od wyłączenia `Ethernet1/49` podczas aktualizacji NX-OS na Border Leaf?',
          a: 'B1-B2: Uprzedza sąsiednie routery o konieczności zmiany tras przed rozłączeniem portów, eliminując czarne dziury w trakcie zbieżności BGP. Szczegóły Senior: Nagłe zamknięcie łącza lub restart tworzy okno utraty pakietów, gdy Compute Leafs nadal utrzymują stare wpisy Type-5. `graceful-shutdown` dodaje społeczność `GSHUT` (`65535:0`) i obniża `local-pref`, pozwalając wszystkim sąsiadom spokojnie przełączyć się na `BL2` przed wyłączeniem interfejsów.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-bl-external-outage-triage
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bl-external-outage-triage',
    {
      title: 'Діагностика збоїв на Border Leaf: коли EVPN overlay та underlay здорові, але застосунки не працюють зовні',
      designBrief:
        'Систематично ізолюйте тихі P1-відмови North-South, за яких `show nve peers`, underlay OSPF/BGP і внутрішньофабричні пінги на 100% зелені — виявляючи чорні діри VIP проти PIP, асиметричні дропи NGFW, відсутні зворотні зведення та помилки vPC L3.',
      overview:
        'Найпідступніші P1-інциденти в дата-центрах EVPN-VXLAN виникають тоді, коли **кожна внутрішньофабрична перевірка зелена**: `show nve peers` має стан `Up`, пінги East-West між Compute Leafs проходять із субмілісекундною затримкою, а Spine underlay ECMP бездоганний — проте користувачі з кампусу чи WAN не можуть достукатися до застосунків ЦОД. Оскільки трафік North-South перетинає чотири різні межі (Compute Leaf IRB -> VXLAN L3VNI -> Border Leaf VRF-Lite/vPC -> зовнішній NGFW/WAN), збої Border майже завжди спричинені **асиметрією напрямків** або **сліпими зонами інкапсуляції/пірингу**, невидимими у базових звітах control plane.',
      keyConcepts: [
        {
          term: 'Сигнатура 1: Чорна діра VIP через відсутність `advertise-pip`',
          detail: 'Коли `BL1` втрачає одинарний зовнішній лінк (`Eth1/49` down), а `BL2` працює, `show nve peers` на Compute Leafs усе ще показує спільний Anycast VIP у стані `Up`! Оскільки Type-5 `0.0.0.0/0` веде на спільний VIP, Compute Leafs скидають 50% вихідних потоків на `BL1`, який не має зовнішнього маршруту.'
        },
        {
          term: 'Сигнатура 2: Асиметричний дроп TCP-стану на NGFW',
          detail: 'ICMP `ping` може працювати (або періодично зникати), тоді як TCP/HTTPS зависає після `SYN`, бо вихідний пакет пройшов через `BL1 -> NGFW-A`, а зворотний `SYN/ACK` повернувся через `BL2 -> NGFW-B` або оминув екран через витік маршрутів.'
        },
        {
          term: 'Сигнатура 3: Відсутній зворотний агрегат або пригнічений `/24`',
          detail: 'Compute Leaf бачить `0.0.0.0/0` через Border PIP, і пакети доходять до зовнішнього сервера — але `aggregate-address 10.10.0.0/16 summary-only` було пропущено або `/24` підмережу відфільтровано в `RM_EXT_OUT_CORP` (чи зник останній підтримувальний маршрут під агрегат), залишаючи зовнішні маршрутизатори без зворотного шляху!'
        },
        {
          term: 'Сигнатура 4: Піринг поверх vPC SVI без `layer3 peer-router`',
          detail: 'eBGP поверх vPC-транку (`port-channel50`) постійно флепає або губить пакети, які приходять на `BL2` із призначенням на MAC SVI `BL1`, через відсутність `peer-gateway` чи `layer3 peer-router` у `vpc domain`.'
        }
      ],
      architectureDetails: [
        {
          title: '6-крокова послідовність ізоляції Border зверху вниз',
          detail: 'Локалізуйте збій North-South за 5 хвилин: (1) Перевірте на **Compute Leaf** `show ip route <ext> vrf <vrf>` на **PIP** Border (не спільний VIP за асиметричних лінків); (2) Перевірте на **Border Leaf** `show nve vni` (`L3 [VRF]` Up) + `Vlan3001` (`ip forward`); (3) Звірте на **Border VRF RIB** наявність і зовнішніх, і локальних підмереж (`show bgp vrf <vrf> neighbors ... advertised-routes`); (4) Перевірте прапорці **vPC** (`peer-gateway`, `layer3 peer-router`); (5) Огляньте лічильники **NGFW** (`non-SYN drop` / `asymmetric`); (6) Зніміть **SPAN / Ethanalyzer** на `Eth1/49`.'
        },
        {
          title: 'Пастка підтримки агрегату (`aggregate-address` вимагає дочірнього маршруту)',
          detail: 'У BGP `aggregate-address 10.10.0.0/16 summary-only` **генерується лише тоді**, коли в BGP-таблиці `VRF_CORP` на Border Leaf існує хоча б один точніший маршрут (`10.10.10.0/24`)! Якщо Compute Leafs експортують тільки `/32` Type-2 (без SVI `/24` Type-5) і всі хости в `10.10.10.0/24` вимкнуться чи скинуть ARP, `10.10.0.0/16` зникне з WAN!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не перезапускайте `interface nve1` і не скидайте всі BGP EVPN сесії (`clear bgp *`) під час P1-інциденту на Border Leaf — це одночасно покладе **всі** здорові сервіси East-West і зітре ефемерні докази ARP/MAC/сесій, необхідні для виявлення напрямку втрати.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед внесенням аварійних виправлень (додаванням `advertise-pip`, правкою `aggregate-address` або `layer3 peer-router`) на живому Border Leaf зніміть `checkpoint pre-bl-emergency`, щоб миттєво повернути попередній стан через `rollback running-config checkpoint pre-bl-emergency`.'
        }
      ],
      cliTitles: [
        'Комплексний набір діагностичних команд North-South збою на Border Leaf (Simulated evidence)',
        'Захоплення пакетів у Data Plane (`ethanalyzer`) та перевірка апаратних дропів на Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Порівняння `advertised-routes` із `show bgp l2vpn evpn 0.0.0.0/0` одразу виявляє першопричину — відсутній вихідний агрегат (`10.10.0.0/16`), відсутність `advertise-pip` із чорною дірою на VIP чи вимкнений `layer3 peer-router` на парі vPC Border.',
      comparisonTable: {
        title: 'Матриця P1-збоїв Border Leaf: зелений overlay -> першопричина -> виправлення',
        headers: ['Спостережуваний симптом', 'Прихована першопричина', 'Вирішальна перевірка', 'Детерміноване виправлення'],
        rows: [
          ['50% втрат зовні після падіння одного лінку WAN', 'Відсутній `advertise-pip` на `nve1` vPC Border', '`show bgp l2vpn evpn 0.0.0.0/0` показує Anycast VIP', 'Увімкнути `advertise-pip` на `nve1` та `bgp l2vpn evpn`'],
          ['ICMP проходить або миготить, HTTPS/TCP зависає на SYN', 'Асиметричний шлях через два активні NGFW', 'Лічильники NGFW `non-SYN drop` / `session not found`', 'Перевести NGFW в A/P HA або узгодити `Local-Pref` + `MED`'],
          ['Трафік доходить до сервера, відповідей немає', 'Відсутній префікс/агрегат орендаря в `advertised-routes`', '`show bgp vrf <vrf> neighbors ... advertised-routes`', 'Виправити `RM_EXT_OUT` або експорт SVI `/24` у Type-5'],
          ['BGP через vPC SVI флепає / дропи по peer-link', 'Відсутній `peer-gateway` або `layer3 peer-router`', '`show vpc brief` показує вимкнені прапорці', 'Увімкнути `peer-gateway` і `layer3 peer-router` на обох вузлах'],
          ['Трафік усередині ЦОД іде обходом через кампус', 'OSPF `AD 110` перемагає EVPN iBGP `AD 200` на Border', '`show ip route vrf <vrf>` показує зовнішній OSPF', 'Перевести кампус на eBGP або блокувати теги ЦОД в OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі хости в `10.10.10.0/24` одночасно втрачають зовнішній доступ після робіт, хоча SVI `Vlan10` активний на Leaf',
          causes: [
            'На Border Leaf налаштовано `aggregate-address 10.10.0.0/16 summary-only`, але Compute Leafs не оголосили `/24` підмережу SVI, а останній `/32` Type-2 запис застарів.',
            'Без жодного дочірнього маршруту в таблиці BGP `VRF_CORP` на Border Leaf агрегат `10.10.0.0/16` було відкликано з WAN.'
          ],
          resolution: [
            'Увімкніть `advertise l2vpn evpn` (разом із `redistribute direct` або `network` для SVI) у `router bgp 65100 -> vrf VRF_CORP` на Compute Leafs, щоб `/24` Type-5 був завжди активним, доки SVI `up`.',
            'Переконайтеся, що `show bgp vrf VRF_CORP ipv4 unicast 10.10.0.0/16` присутній на обох Border Leafs.'
          ]
        },
        {
          symptom: 'Traceroute із кампусу до ЦОД зупиняється на зовнішньому інтерфейсі NGFW, хоча `BL1` і `BL2` мають валідні маршрути до `10.10.10.0/24`',
          causes: [
            'NGFW прийняв пакет через vPC `port-channel50` і відправив на MAC SVI `BL1` через порт `BL2`, де через відсутність `peer-gateway` спрацював дроп vPC peer-link.',
            'Або `Vlan3910` не входить до списку дозволених VLAN на vPC peer-link.'
          ],
          resolution: [
            'Увімкніть `peer-gateway` і `layer3 peer-router` у `vpc domain` на обох Border Leafs та перевірте `show vpc consistency-parameters`.',
            'Переконайтеся, що `Vlan3910` дозволено на vPC peer-link, а `show mac address-table vlan 3910` бачить віртуальний MAC NGFW.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Пошук 4 прихованих несправностей Border Leaf шляхом інʼєкції збоїв',
        objectives: [
          'Діагностувати живі внесені збої за умови, що `show nve peers` і внутрішньофабричні пінги на 100% зелені',
          'Застосувати мінімальні неруйнівні виправлення з перевіркою через `advertised-routes` і наскрізний TCP'
        ],
        steps: [
          'Внесіть Збій A (вимкніть `advertise-pip` + покладіть WAN-лінк `BL1`) і зафіксуйте сигнатуру чорної діри VIP на Compute Leaf-1.',
          'Внесіть Збій B (видаліть префікс із `RM_EXT_OUT` на `BL1`/`BL2`) і доведіть одностороннє проходження за допомогою `advertised-routes`.',
          'Внесіть Збій C (приберіть `layer3 peer-router` на `BL2` при SVI eBGP-пірингу) і відновіть роботу всіх вузлів через контрольні точки.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому `show nve peers` і пінги East-West між Compute Leafs можуть виглядати на 100% здоровими під час повної зупинки зовнішніх застосунків?',
          a: 'B1-B2: Трафік East-West не виходить за межі фабрики EVPN, тому збої на зовнішніх каналах Border Leaf, фільтрах BGP або екранах зачіпають лише North-South. Деталі Senior: Внутрішньофабричний VXLAN спирається на Type-2 `/32` маршрути Compute Leaf, OSPF underlay і `nve1` сусідів. Проблеми North-South локалізуються на межі Border — відсутній Type-5 `0.0.0.0/0`, зниклий зворотний агрегат, чорна діра VIP без PIP, відсутній `layer3 peer-router` або асиметричний дроп на NGFW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `aggregate-address 10.10.0.0/16 summary-only` може раптово зникнути з таблиць WAN, навіть коли сам дата-центр працює?',
          a: 'B1-B2: BGP не оголошує агреговане зведення, якщо в його таблиці не залишилося жодного меншого маршруту з цього діапазону. Деталі Senior: Якщо Compute Leafs не експортують підключену підмережу SVI `/24` як EVPN Type-5 (а лише хостові `/32` Type-2), то при вимкненні всіх хостів у `10.10.10.0/24` або старінні ARP Border Leaf втрачає останній дочірній маршрут у `VRF_CORP` і відкликає `10.10.0.0/16` з WAN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яка одна команда на Border Leaf під час розслідування збою North-South одразу показує, чи винен брак зворотного маршруту?',
          a: 'B1-B2: `show bgp vrf <vrf> neighbors <peer-ip> advertised-routes` показує, які саме підмережі ЦОД Border Leaf фактично передає на WAN або міжмережевий екран. Деталі Senior: Порівняння `show bgp l2vpn evpn` (що Border знає з фабрики) з `advertised-routes` (що реально виходить до зовнішнього сусіда) за секунди виявляє дропи вихідних `route-map`, зниклі агрегати або фільтрацію AS-Path.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час аварії на Border Leaf інженер ніколи не повинен перезапускати `interface nve1` як перший крок усунення несправності?',
          a: 'B1-B2: Перезапуск `nve1` обриває всі тунелі VXLAN на комутаторі та знищує докази для діагностики. Деталі Senior: Команда `shutdown`/`no shutdown` на `nve1` скидає всі апаратні відображення L2VNI/L3VNI і порушує справний трафік East-West та спільних сервісів для всіх орендарів на комутаторі, стираючи дані ARP, Type-5 next-hop і стану NGFW без усунення зовнішніх збоїв eBGP чи vPC.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Diagnostyka awarii Border Leaf: gdy EVPN overlay i underlay są zdrowe, a aplikacje zawodzą na zewnątrz',
      designBrief:
        'Systematycznie izoluj ciche awarie P1 North-South, w których `show nve peers`, OSPF/BGP underlay oraz pingi wewnątrz sieci są w 100% zielone — lokalizując czarne dziury VIP vs PIP, asymetryczne odrzucenia NGFW, brakujące agregaty powrotne i błędy vPC L3.',
      overview:
        'Najbardziej podstępne awarie P1 w centrach danych EVPN-VXLAN występują wtedy, gdy **każdy test wewnątrz sieci jest zielony**: `show nve peers` ma status `Up`, pingi East-West między Compute Leafs przechodzą z submilisekundowym opóźnieniem, a Spine underlay ECMP działa wzorowo — lecz użytkownicy z kampusu lub WAN nie mogą połączyć się z aplikacjami w DC. Ponieważ ruch North-South pokonuje cztery odrębne granice (Compute Leaf IRB -> VXLAN L3VNI -> Border Leaf VRF-Lite/vPC -> zewnętrzny NGFW/WAN), awarie brzegu niemal zawsze wynikają z **asymetrii kierunkowej** lub **martwych punktów enkapsulacji/peeringu**, niewidocznych w prostych podsumowaniach control plane.',
      keyConcepts: [
        {
          term: 'Sygnatura 1: Czarna dziura VIP przez brak `advertise-pip`',
          detail: 'Gdy `BL1` traci pojedyncze łącze zewnętrzne (`Eth1/49` down), a `BL2` działa dalej, `show nve peers` na Compute Leafs nadal pokazuje wspólny Anycast VIP jako `Up`! Ponieważ Type-5 `0.0.0.0/0` wskazuje na współdzielony VIP, Compute Leafs odrzucają 50% ruchu wychodzącego na `BL1`, który nie ma trasy zewnętrznej.'
        },
        {
          term: 'Sygnatura 2: Asymetryczne odrzucenie stanu TCP na NGFW',
          detail: 'ICMP `ping` może przechodzić (lub przerywać), podczas gdy TCP/HTTPS wisi po `SYN`, ponieważ ruch wychodzący przeszedł przez `BL1 -> NGFW-A`, a powrotny `SYN/ACK` wrócił przez `BL2 -> NGFW-B` albo ominął zaporę przez wyciek tras.'
        },
        {
          term: 'Sygnatura 3: Brakujący agregat powrotny lub stłumione `/24`',
          detail: 'Compute Leaf widzi `0.0.0.0/0` przez Border PIP i pakiety docierają do serwera zewnętrznego — lecz pominięto `aggregate-address 10.10.0.0/16 summary-only` lub podsieć `/24` została wycięta w `RM_EXT_OUT_CORP` (albo zniknęła ostatnia trasa podtrzymująca agregat), zostawiając routery zewnętrzne bez trasy powrotnej!'
        },
        {
          term: 'Sygnatura 4: Peering przez vPC SVI bez `layer3 peer-router`',
          detail: 'Sesja eBGP na trunku vPC (`port-channel50`) zrywa się okresowo lub gubi pakiety przychodzące na `BL2` i kierowane na MAC SVI `BL1`, ponieważ w `vpc domain` brakuje `peer-gateway` lub `layer3 peer-router`.'
        }
      ],
      architectureDetails: [
        {
          title: '6-krokowa sekwencja izolacji Border z góry na dół',
          detail: 'Zlokalizuj awarię North-South w 5 minut: (1) Sprawdź na **Compute Leaf**, czy `show ip route <ext> vrf <vrf>` wskazuje **PIP** Border (nie wspólny VIP przy asymetrycznych łączach); (2) Sprawdź na **Border Leaf** `show nve vni` (`L3 [VRF]` Up) + `Vlan3001` (`ip forward`); (3) Porównaj w **Border VRF RIB** prefiksy zewnętrzne i własne (`show bgp vrf <vrf> neighbors ... advertised-routes`); (4) Zweryfikuj opcje **vPC** (`peer-gateway`, `layer3 peer-router`); (5) Sprawdź liczniki **NGFW** (`non-SYN drop` / `asymmetric`); (6) Wykonaj **SPAN / Ethanalyzer** na `Eth1/49`.'
        },
        {
          title: 'Pułapka podtrzymania agregatu (`aggregate-address` wymaga trasy składowej)',
          detail: 'W BGP `aggregate-address 10.10.0.0/16 summary-only` jest **rozgłaszany tylko wtedy**, gdy w tablicy BGP `VRF_CORP` na Border Leaf istnieje co najmniej jedna bardziej szczegółowa trasa (`10.10.10.0/24`)! Jeśli Compute Leafs eksportują wyłącznie hostowe `/32` Type-2 (bez SVI `/24` Type-5) i wszystkie hosty w `10.10.10.0/24` znikną lub wygaśnie ARP, `10.10.0.0/16` zniknie z WAN!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie restartuj `interface nve1` ani nie czyść wszystkich sesji BGP EVPN (`clear bgp *`) podczas awarii P1 na Border Leaf — przerwie to jednocześnie **wszystkie** zdrowe przepływy East-West i zmaże ulotne dowody ARP/MAC/sesji potrzebne do wykrycia kierunku strat.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed zastosowaniem doraźnych poprawek (włączeniem `advertise-pip`, zmianą `aggregate-address` lub `layer3 peer-router`) na produkcyjnym Border Leaf zapisz `checkpoint pre-bl-emergency`, aby w razie niepowodzenia cofnąć zmianę jednym poleceniem `rollback running-config checkpoint pre-bl-emergency`.'
        }
      ],
      cliTitles: [
        'Kompleksowy zestaw poleceń diagnostycznych dla awarii North-South na Border Leaf (Simulated evidence)',
        'Przechwytywanie pakietów w Data Plane (`ethanalyzer`) i kontrola odrzuceń sprzętowych na Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Porównanie `advertised-routes` z `show bgp l2vpn evpn 0.0.0.0/0` natychmiast wskazuje źródło awarii — brakujący agregat wychodzący (`10.10.0.0/16`), brak `advertise-pip` powodujący czarną dziurę VIP na zdegradowanym węźle albo wyłączony `layer3 peer-router` na parze vPC Border.',
      comparisonTable: {
        title: 'Macierz awarii P1 Border Leaf: zielony overlay -> ukryta przyczyna -> naprawa',
        headers: ['Obserwowany objaw', 'Ukryta przyczyna źródłowa', 'Rozstrzygający test', 'Deterministyczna naprawa'],
        rows: [
          ['50% strat na zewnątrz po padzie jednego łącza WAN', 'Brak `advertise-pip` na `nve1` vPC Border', '`show bgp l2vpn evpn 0.0.0.0/0` pokazuje Anycast VIP', 'Włączyć `advertise-pip` na `nve1` i `bgp l2vpn evpn`'],
          ['ICMP działa lub przerywa, HTTPS/TCP wisi na SYN', 'Asymetryczna ścieżka przez dwa aktywne NGFW', 'Liczniki NGFW `non-SYN drop` / `session not found`', 'Przełączyć NGFW na A/P HA lub zrównać `Local-Pref` + `MED`'],
          ['Ruch dociera do serwera, brak odpowiedzi powrotnych', 'Brak podsieci/agregatu najemcy w `advertised-routes`', '`show bgp vrf <vrf> neighbors ... advertised-routes`', 'Poprawić `RM_EXT_OUT` lub eksport SVI `/24` do Type-5'],
          ['BGP po vPC SVI faluje / odrzucenia na peer-link', 'Brak `peer-gateway` lub `layer3 peer-router`', '`show vpc brief` wykazuje wyłączone flagi', 'Włączyć `peer-gateway` i `layer3 peer-router` na obu węzłach'],
          ['Ruch wewnątrz DC okrąża przez rdzeń kampusu', 'OSPF `AD 110` wygrywa z EVPN iBGP `AD 200` na Border', '`show ip route vrf <vrf>` pokazuje zewnętrzny OSPF', 'Przenieść kampus na eBGP lub blokować tagi DC w OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie hosty w `10.10.10.0/24` jednocześnie tracą łączność zewnętrzną po pracach serwisowych, mimo że SVI `Vlan10` działa na przełącznikach Leaf',
          causes: [
            'Border Leaf używa `aggregate-address 10.10.0.0/16 summary-only`, ale Compute Leafs nie rozgłosiły podsieci `/24` SVI, a ostatni wpis `/32` Type-2 wygasł.',
            'Bez żadnej trasy składowej w tablicy BGP `VRF_CORP` na Border Leaf agregat `10.10.0.0/16` został wycofany z sieci WAN.'
          ],
          resolution: [
            'Włącz `advertise l2vpn evpn` (wraz z `redistribute direct` lub `network` dla SVI) w `router bgp 65100 -> vrf VRF_CORP` na Compute Leafs, aby prefiks `/24` Type-5 pozostawał aktywny, dopóki SVI jest `up`.',
            'Potwierdź obecność `show bgp vrf VRF_CORP ipv4 unicast 10.10.0.0/16` na obu Border Leafs.'
          ]
        },
        {
          symptom: 'Traceroute z kampusu do DC zatrzymuje się na zewnętrznym interfejsie NGFW, mimo że `BL1` i `BL2` mają poprawne trasy do `10.10.10.0/24`',
          causes: [
            'NGFW odebrał pakiet przez vPC `port-channel50` i wysłał na MAC SVI `BL1` przez łącze `BL2`, gdzie brak `peer-gateway` spowodował odrzucenie na vPC peer-link.',
            'Albo `Vlan3910` nie znajduje się na liście dozwolonych VLAN na vPC peer-link.'
          ],
          resolution: [
            'Włącz `peer-gateway` i `layer3 peer-router` w `vpc domain` na obu Border Leafs i sprawdź `show vpc consistency-parameters`.',
            'Potwierdź, że `Vlan3910` jest dopuszczony na vPC peer-link, a `show mac address-table vlan 3910` rozpoznaje wirtualny MAC zapory NGFW.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka 4 ukrytych usterek Border Leaf metodą wstrzykiwania błędów',
        objectives: [
          'Zdiagnozować wstrzyknięte awarie w sytuacji, gdy `show nve peers` i pingi wewnątrz sieci są w 100% zielone',
          'Zastosować minimalne, bezinwazyjne poprawki zweryfikowane przez `advertised-routes` oraz pełny przepływ TCP'
        ],
        steps: [
          'Wstrzyknij Usterkę A (wyłącz `advertise-pip` + zablokuj łącze WAN na `BL1`) i zarejestruj sygnaturę czarnej dziury VIP na Compute Leaf-1.',
          'Wstrzyknij Usterkę B (usuń prefiks z `RM_EXT_OUT` na `BL1`/`BL2`) i udowodnij ruch jednokierunkowy przy użyciu `advertised-routes`.',
          'Wstrzyknij Usterkę C (usuń `layer3 peer-router` na `BL2` przy peeringu eBGP po SVI) i przywróć działanie wszystkich usterek za pomocą punktów kontrolnych.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego `show nve peers` i pingi East-West między Compute Leafs mogą wyglądać w 100% poprawnie podczas całkowitej awarii aplikacji zewnętrznych?',
          a: 'B1-B2: Ruch East-West nie opuszcza sieci EVPN, więc błędy na zewnętrznych łączach Border Leaf, filtrach BGP lub zaporach dotyczą wyłącznie ruchu North-South. Szczegóły Senior: Ruch wewnątrz sieci opiera się na trasach Type-2 `/32` na Compute Leaf, OSPF underlay i sąsiadach `nve1`. Awarie North-South leżą na granicy Border — brakujący Type-5 `0.0.0.0/0`, wycofany agregat powrotny, czarna dziura VIP bez PIP, brak `layer3 peer-router` lub asymetryczne odrzucenia NGFW.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak `aggregate-address 10.10.0.0/16 summary-only` może nagle zniknąć z sieci WAN, nawet gdy centrum danych działa?',
          a: 'B1-B2: BGP nie rozgłasza agregatu zbiorczego, jeśli w jego tablicy nie istnieje żadna mniejsza trasa z tego zakresu. Szczegóły Senior: Jeśli Compute Leafs nie eksportują podłączonej podsieci SVI `/24` jako EVPN Type-5 (a jedynie hostowe `/32` Type-2), to po wyłączeniu wszystkich hostów w `10.10.10.0/24` lub wygaśnięciu ARP Border Leaf traci ostatnią trasę składową w `VRF_CORP` i wycofuje `10.10.0.0/16` z WAN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Które pojedyncze polecenie na Border Leaf podczas diagnozy awarii North-South od razu potwierdza, czy winny jest brak trasy powrotnej?',
          a: 'B1-B2: `show bgp vrf <vrf> neighbors <peer-ip> advertised-routes` pokazuje dokładnie, jakie podsieci DC Border Leaf wysyła do WAN lub zapory. Szczegóły Senior: Porównanie `show bgp l2vpn evpn` (co Border wie z sieci EVPN) z `advertised-routes` (co faktycznie wychodzi do zewnętrznego sąsiada) w kilka sekund ujawnia odrzucenia w `route-map`, brakujące agregaty lub filtrowanie AS-Path.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego podczas awarii Border Leaf inżynier nigdy nie powinien restartować `interface nve1` jako pierwszego kroku diagnostycznego?',
          a: 'B1-B2: Restart `nve1` zrywa wszystkie tunele VXLAN na przełączniku i niszczy dowody diagnostyczne. Szczegóły Senior: Wykonanie `shutdown`/`no shutdown` na `nve1` czyści wszystkie mapowania sprzętowe L2VNI/L3VNI i przerywa zdrowy ruch East-West oraz usług współdzielonych dla wszystkich najemców na tym przełączniku, zacierając stan ARP, next-hopy Type-5 i sesje NGFW bez naprawy zewnętrznych błędów eBGP lub vPC.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
