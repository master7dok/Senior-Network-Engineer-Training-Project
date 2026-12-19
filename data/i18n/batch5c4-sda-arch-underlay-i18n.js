// Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Module 1 Localization (20 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON keys, Python identifiers, protocol names, RFCs, IP addresses & acronyms in English.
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
      name: 'Cisco SD-Access: майстер-клас корпоративного фабричного кампусу',
      summary:
        'Промислова архітектура кампусної фабрики Cisco SD-Access: ролі вузлів, VN/SGT, багаторайонний транзит (multi-site), underlay IS-IS, LAN Automation, MTU 9100, BFD, multicast, безпека та глибокий пошук несправностей.'
    },
    {
      name: 'Cisco SD-Access: mistrzowski kurs korporacyjnego fabricu kampusowego',
      summary:
        'Produkcyjna architektura kampusowego fabricu Cisco SD-Access: role węzłów, VN/SGT, tranzyt multi-site, underlay IS-IS, LAN Automation, MTU 9100, BFD, multicast, bezpieczeństwo i zaawansowana diagnostyka.'
    }
  );

  regSub(
    'cisco',
    'sda-architecture-roles',
    {
      name: 'Архітектура SD-Access, ролі фабрики та дизайн сегментації',
      summary:
        'Еволюція кампусної фабрики, ролі Edge/CP/Border/FIAB, матриця Catalyst 9000, Virtual Networks, Anycast Gateway, макро-/мікросегментація, multi-site транзит, Shared Services VRF і мультивендорне порівняння.'
    },
    {
      name: 'Architektura SD-Access, role fabricu i projektowanie segmentacji',
      summary:
        'Ewolucja fabricu kampusowego, role Edge/CP/Border/FIAB, macierz Catalyst 9000, Virtual Networks, Anycast Gateway, makro-/mikrosegmentacja, tranzyt multi-site, Shared Services VRF oraz porównanie multivendor.'
    }
  );

  regSub(
    'cisco',
    'sda-underlay-isis-lanauto',
    {
      name: 'Underlay SD-Access: IS-IS, LAN Automation, MTU, BFD і захист',
      summary:
        'Проєктування маршрутизованого IP underlay, плоский Level-2 IS-IS, LAN Automation проти brownfield, інженерія MTU 9100, тюнінг BFD, правила Loopback0 RLOC, реплікація multicast, безпека/CoPP та тріаж збоїв.'
    },
    {
      name: 'Underlay SD-Access: IS-IS, LAN Automation, MTU, BFD i utwardzanie',
      summary:
        'Projektowanie trasowanego IP underlay, płaski Level-2 IS-IS, LAN Automation vs brownfield, inżynieria MTU 9100, strojenie BFD, reguły Loopback0 RLOC, replikacja multicast, bezpieczeństwo/CoPP i triaż awarii.'
    }
  );

  // =========================================================================
  // 1. sda5c4-arch-campus-evolution
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-campus-evolution',
    {
      title: 'Еволюція кампусної фабрики проти 3-рівневого кампусу STP/L2',
      designBrief:
        'Оцініть, чому великі підприємства мігрують із традиційних 3-рівневих проєктів access/distribution/core зі STP на маршрутизовані overlay-мережі Cisco SD-Access, кількісно порівнявши операційну складність, локалізацію радіуса відмови та компроміси сегментації.',
      overview:
        'Класичні **3-рівневі кампусні мережі** жорстко привʼязують користувацькі VLAN та IP-підмережі до фізичних транків комутаторів, змушуючи Spanning Tree Protocol (STP) блокувати резервні аплінки й перетворюючи переїзди кабінетів на заявки з обрізання транків. **Cisco SD-Access** відокремлює ідентичність кінцевої точки від фізичного розташування, будуючи вільний від петель L3-маршрутизований underlay і запускаючи поверх нього **LISP/VXLAN-GPO overlay** — змінюючи розростання STP/VLAN на централізоване керування Catalyst Center, залежність від ISE та вищий рівень абстракції під час діагностики.',
      keyConcepts: [
        {
          term: 'Домен відмови та заблокована смуга пропускання',
          detail: 'У традиційному дизайні L2-access/L3-distribution широкомовні шторми та BPDU поширюються на кожен комутатор із відповідним VLAN, а STP блокує 50% резервних аплінків (якщо це не компенсовано StackWise/SVL/VSS/vPC). Маршрутизований L3 underlay усуває STP на аплінках і перетворює всі паралельні лінки на активні шляхи пересилання ECMP.'
        },
        {
          term: 'Мобільність без розтягування VLAN',
          detail: 'Класичні кампуси розтягують VLAN між будівлями заради роумінгу Wi-Fi, перенесення принтерів чи застарілих систем BMS. SD-Access усуває розтягування L2-транків через **Distributed Anycast Gateway** — кожен комутатор Edge обслуговує ту саму IP/MAC-адресу шлюзу, а LISP відстежує маршрут хоста `/32` або `/128`.'
        },
        {
          term: 'Операційний компроміс: зміщення складності',
          detail: 'SD-Access прибирає ручний дрейф VLAN/ACL/trunk, але додає **звʼязаність площин керування та платформ**: Catalyst Center (оркестрація), ISE (ідентичність/SGT), IS-IS underlay, LISP map-cache та інкапсуляцію VXLAN. Невеликі кампуси з простими вимогами (<500 кінцевих точок) часто мають вищий TCO, ніж класичний routed access.'
        }
      ],
      architectureDetails: [
        {
          title: 'Локалізація Broadcast та Unknown Unicast',
          detail: 'Традиційні L2 VLAN розсилають ARP, DHCP і кадри BUM по всіх транкованих комутаційних шафах. SD-Access термінує ARP локально на комутаторі Edge через Anycast Gateway і запит до control plane LISP; L2-флудинг вмикається явно лише за потреби (наприклад, mDNS/OT-протоколи) через head-end replication або underlay multicast.'
        },
        {
          title: 'Ефективність використання IP-адресного простору',
          detail: 'Класичні проєкти «шафа на VLAN» фрагментують простір IPv4 на безліч напівпорожніх `/24` підмереж для кожного поверху й функції. SD-Access Fabric Site дозволяє обʼєднати цілу будівлю чи кампус у меншу кількість більших `/22` або `/21` Anycast-підмереж, спільних для Edge-вузлів, зберігаючи мікросегментацію через SGT.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Міграція з 3-рівневого STP на SD-Access **не є** безшовним перемиканням CLI на місці: лінки underlay стають L3-маршрутизованими з MTU 9100, а апаратне забезпечення має відповідати вимогам ролей Catalyst 9000 для SD-Access. Змішування нефабричних транків у комутатори Edge без Fabric Enabled / L2 Handoff порушує цілісність ідентичності й може спричинити петлі комутації.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Використовуйте міграцію **пошагово по шафах або через співіснування з greenfield-ядром**: залиште старі SVI рівня distribution авторитетним шлюзом під час пілотних хвиль, мігруйте комутатори доступу за Border L2 Handoff і зберігайте резервні копії startup-config до переключення, щоб повернути Edge-комутатор у класичний режим access-port VLAN у межах одного вікна змін.'
        }
      ],
      cliTitles: [
        'Перевірка класичного 3-рівневого STP/SVI проти SD-Access Routed-Access (Simulated evidence)',
        'Перевірка мобільності overlay та Anycast Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на застарілому комутаторі `show spanning-tree summary` показує заблоковані порти Rapid-PVST/MST і десятки розтягнутих VLAN; на SD-Access Edge `show interfaces trunk` порожній на аплінках, `show isis neighbors` показує дві паралельні P2P L3-сусідства в стані UP, а `show ip cef 10.100.0.10 detail` підтверджує рівноцінне балансування ECMP.',
      comparisonTable: {
        title: '3-рівневий STP-кампус проти Routed Access проти Cisco SD-Access',
        headers: ['Параметр', 'Класичний 3-рівневий (L2 Access)', 'Класичний Routed Access (L3)', 'Фабрика Cisco SD-Access'],
        rows: [
          ['Використання аплінків', '50% заблоковано без SVL/VSS/MLAG', '100% ECMP активні', '100% ECMP активні'],
          ['Мобільність IP-підмережі', 'Ручне розтягування VLAN по транках', 'Ні (підмережа привʼязана до шафи)', 'Так (Anycast GW + LISP EID)'],
          ['Макросегментація', 'Ручне налаштування VRF-Lite по хопах', 'VRF-Lite / MPLS-in-Campus', 'Автоматизована VN (VXLAN VNID 1:1 VRF)'],
          ['Мікросегментація', 'Розподілені ACL на портах/VLAN', 'dACL / port ACL / SGT', 'Вбудований VXLAN-GPO SGT + матриця SGACL'],
          ['Основна залежність', 'Лише тюнінг STP/FHRP', 'Лише тюнінг IGP/DHCP', 'Catalyst Center + ISE + IS-IS + LISP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Застарілі комутатори після міграції шафи все ще мають повільний failover (~30s) або періодичні втрати пакетів після додавання вузла Edge',
          causes: [
            'Старий L2-порт залишився зʼєднаним мостом із попереднім рівнем distribution, тоді як SD-Access очікує чистий маршрутизований аплінк або контрольований L2 handoff.',
            'BPDU Guard або PortFast вимкнено на портах Edge до кінцевих точок, що спричиняє затримки listening/learning STP.'
          ],
          resolution: [
            'Перевірте `show interfaces trunk` і `show cdp neighbors`, щоб виключити випадкові L2-кабелі до старих комутаторів.',
            'Увімкніть `spanning-tree portfast` і `bpduguard` через шаблони closed/low-impact у Catalyst Center на клієнтських портах; тримайте аплінки чисто L3 `no switchport`.'
          ]
        },
        {
          symptom: 'Команда експлуатації фіксує довший час відновлення (MTTR) після переходу на SD-Access порівняно з 3-рівневими VLAN',
          causes: [
            'NOC не бачить межі між underlay і overlay та намагається налагоджувати проблеми LISP/VXLAN лише через `show mac address-table` і `show ip arp`.',
            'Недостатнє навчання роботі з Catalyst Center Assurance / телеметрією до запуску в експлуатацію.'
          ],
          resolution: [
            'Стандартизуйте 4-рівневий чек-лист тріажу: (1) Underlay IS-IS/MTU/BFD, (2) Endpoint Auth/ISE/SGT, (3) LISP EID DB та Map-Cache, (4) VXLAN NVE і Border BGP.',
            'Навчіть персонал Tier-1/2 роботі з `show access-session`, `show lisp instance-id` та Catalyst Center Client 360 Path Trace перед масштабуванням за межі пілотних будівель.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку головну архітектурну проблему 3-рівневого STP-кампусу вирішує Cisco SD-Access без втрати резервних аплінків?',
          a: 'B1-B2: SD-Access замінює L2-аплінки зі STP на маршрутизований L3 underlay, тому всі лінки активно передають трафік, а користувачі все одно зберігають свій IP при переміщенні між шафами. Детальніше рівня Senior: традиційний 3-рівневий дизайн змушує вибирати між блокуванням резервних шляхів через STP або розтягуванням VLAN (розширюючи радіус broadcast/TCN). SD-Access поєднує плоский Level-2 IS-IS ECMP underlay із LISP/VXLAN-GPO overlay та Anycast Gateway, локалізуючи збої на рівні лінка/вузла й зберігаючи мобільність у всьому кампусі.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви б прямо рекомендували НЕ впроваджувати Cisco SD-Access і залишитися на класичному routed access?',
          a: 'B1-B2: Коли майданчик малий, простий і не потребує динамічної сегментації чи загальнокампусної IP-мобільності. Детальніше рівня Senior: якщо кампус має менше ~500 портів, мінімальні вимоги до east-west мікросегментації, не має виділеної команди для Catalyst Center/ISE або використовує різнорідні мультивендорні комутатори доступу, класичний L3 routed access (з опційним IBNS 2.0 + dACL) дає нижчий TCO, простішу діагностику й менше критичних залежностей control plane.',
          difficulty: 'Principal'
        },
        {
          q: 'Як SD-Access усуває «марнування IP-адрес», типове для проєктів VLAN на кожну шафу?',
          a: 'B1-B2: Одна велика підмережа використовується спільно багатьма комутаторами доступу замість нарізання малих підмереж на кожен поверх. Детальніше рівня Senior: оскільки кожен Edge-вузол обслуговує ту саму IP/MAC-адресу Anycast Gateway для пулу VN, єдина підмережа `/22` (1 022 хости) може охопити всю будівлю без розтягування транків. Ізоляція за ролями всередині цієї підмережі переноситься з IP/VLAN на SGT, різко зменшуючи вичерпання підмереж і розростання ACL на фаєрволах.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому стейкхолдери недооцінюють операційні зміни під час переходу зі STP на SD-Access?',
          a: 'B1-B2: Тому що мережа поводиться як автоматизована програмна система, а не набір окремих коробок із CLI. Детальніше рівня Senior: діагностика змінюється з читання CLI одного комутатора на кореляцію пʼяти площин: underlay IGP/MTU, шаблонів Catalyst Center, авторизації ISE AAA/SGT, реєстрації хостів LISP Pub/Sub та інкапсуляції VXLAN-GPO. Без ранбуків, Assurance і чітких меж brownfield MTTR різко зростає на перших інцидентах.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка архітектурних компромісів — 3-рівневий STP проти Routed Access проти SD-Access',
        objectives: [
          'Побудувати карту доменів відмови для кампусу на 20 шаф у всіх трьох архітектурах',
          'Кількісно оцінити економію IP-підмереж та операційні передумови для SD-Access'
        ],
        steps: [
          'Накресліть кампус із 2 будівель (по 10 шаф, 4 VLAN: Corp, Voice, IoT, Guest) у класичному 3-рівневому STP і виділіть кожен заблокований лінк та розтягнутий транк.',
          'Перепроєктуйте той самий кампус під SD-Access: обчисліть зменшення кількості підмереж при переході від `/24` на шафу до `/22` Anycast на будівлю.',
          'Перелічіть 5 обовʼязкових операційних передумов (ліцензування, HA Catalyst Center/ISE, обладнання з MTU 9100, ранбуки NOC, вікно відкату) перед погодженням Wave 1.'
        ]
      }
    },
    {
      title: 'Ewolucja fabricu kampusowego vs 3-warstwowy kampus STP/L2',
      designBrief:
        'Oceń, dlaczego duże przedsiębiorstwa migrują z tradycyjnych 3-warstwowych projektów access/distribution/core ze STP do trasowanych sieci overlay Cisco SD-Access, kwantyfikując złożoność operacyjną, ograniczenie obszaru awarii oraz kompromisy segmentacji.',
      overview:
        'Klasyczne **3-warstwowe sieci kampusowe** ściśle wiążą sieci VLAN użytkowników i podsieci IP z fizycznymi trunkami przełączników, zmuszając Spanning Tree Protocol (STP) do blokowania redundantnych uplinków i zamieniając przeprowadzki biur w zlecenia przycinania trunków. **Cisco SD-Access** oddziela tożsamość punktu końcowego od lokalizacji fizycznej dzięki bezpętlowemu trasowanemu L3 underlay oraz uruchomionemu na nim **LISP/VXLAN-GPO overlay** — zamieniając rozrost STP/VLAN na scentralizowane zarządzanie Catalyst Center, zależność od ISE i wyższy poziom abstrakcji w diagnostyce.',
      keyConcepts: [
        {
          term: 'Domena awarii i zablokowane pasmo',
          detail: 'W tradycyjnym projekcie L2-access/L3-distribution burze broadcastowe i BPDU obejmują każdy przełącznik przenoszący dany VLAN, a STP blokuje 50% redundantnych uplinków (o ile nie kompensuje tego StackWise/SVL/VSS/vPC). Trasowany L3 underlay eliminuje STP na uplinkach i zamienia wszystkie równoległe łącza w aktywne ścieżki ECMP.'
        },
        {
          term: 'Mobilność bez rozciągania VLAN',
          detail: 'Klasyczne kampusy rozciągają VLAN między budynkami dla roamingu Wi-Fi, przenoszenia drukarek lub starszych systemów BMS. SD-Access eliminuje rozciąganie trunków L2 przez **Distributed Anycast Gateway** — każdy przełącznik Edge obsługuje ten sam adres IP/MAC bramy, a LISP śledzi trasę hosta `/32` lub `/128`.'
        },
        {
          term: 'Kompromis operacyjny: przesunięcie złożoności',
          detail: 'SD-Access usuwa ręczny dryf VLAN/ACL/trunk, lecz wprowadza **powiązanie płaszczyzn sterowania i platform**: Catalyst Center (orkiestracja), ISE (tożsamość/SGT), IS-IS underlay, LISP map-cache oraz enkapsulację VXLAN. Małe kampusy o prostych wymaganiach (<500 endpointów) często mają wyższy TCO niż klasyczny routed access.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ograniczanie Broadcast i Unknown Unicast',
          detail: 'Tradycyjne L2 VLAN zalewają ramkami ARP, DHCP i BUM każdą szafę połączoną trunkiem. SD-Access terminuje ARP lokalnie na przełączniku Edge przez Anycast Gateway i zapytanie do control plane LISP; zalewanie L2 włącza się jawnie tylko w razie potrzeby (np. mDNS/OT) za pomocą head-end replication lub underlay multicast.'
        },
        {
          title: 'Efektywność przestrzeni adresowej IP',
          detail: 'Klasyczne projekty z osobnym VLAN na szafę rozdrabniają przestrzeń IPv4 na dziesiątki na wpół pustych podsieci `/24` dla każdego piętra i funkcji. SD-Access Fabric Site pozwala skonsolidować cały budynek lub kampus w mniej licznych, większych podsieciach Anycast `/22` lub `/21` współdzielonych przez węzły Edge przy zachowaniu mikrosegmentacji przez SGT.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Migracja z 3-warstwowego STP do SD-Access **nie jest** bezprzerwowym przełączeniem CLI w miejscu: łącza underlay stają się trasowane L3 z MTU 9100, a sprzęt musi spełniać wymagania ról Catalyst 9000 dla SD-Access. Mieszanie niefabricowych trunków z przełącznikami Edge bez Fabric Enabled / L2 Handoff łamie spójność tożsamości i grozi pętlami L2.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Stosuj migrację **szafa po szafie lub współistnienie z rdzeniem greenfield**: zachowaj stare SVI warstwy distribution jako autorytatywną bramę w falach pilotażowych, migruj przełączniki dostępowe za Border L2 Handoff i utrzymuj kopie startup-config sprzed przełączenia, aby móc przywrócić Edge do klasycznego trybu access-port VLAN w jednym oknie serwisowym.'
        }
      ],
      cliTitles: [
        'Porównanie klasycznego 3-warstwowego STP/SVI vs SD-Access Routed-Access (Simulated evidence)',
        'Weryfikacja mobilności overlay i Anycast Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na starszym przełączniku `show spanning-tree summary` zgłasza porty blokujące Rapid-PVST/MST i dziesiątki rozciągniętych VLAN; na SD-Access Edge `show interfaces trunk` jest puste na uplinkach, `show isis neighbors` pokazuje dwa równoległe sąsiedztwa P2P L3 w stanie UP, a `show ip cef 10.100.0.10 detail` potwierdza równoważenie ECMP.',
      comparisonTable: {
        title: '3-warstwowy kampus STP vs Routed Access vs Cisco SD-Access',
        headers: ['Wymiar', 'Klasyczny 3-warstwowy (L2 Access)', 'Klasyczny Routed Access (L3)', 'Fabric Cisco SD-Access'],
        rows: [
          ['Wykorzystanie uplinków', '50% zablokowane bez SVL/VSS/MLAG', '100% ECMP aktywne', '100% ECMP aktywne'],
          ['Mobilność podsieci IP', 'Ręczne rozciąganie VLAN po trunkach', 'Nie (podsieć przypisana do szafy)', 'Tak (Anycast GW + LISP EID)'],
          ['Makrosegmentacja', 'Ręczny VRF-Lite skok po skoku', 'VRF-Lite / MPLS-in-Campus', 'Zautomatyzowana VN (VXLAN VNID 1:1 VRF)'],
          ['Mikrosegmentacja', 'Rozproszone ACL na portach/VLAN', 'dACL / port ACL / SGT', 'Liniowy VXLAN-GPO SGT + macierz SGACL'],
          ['Główna zależność', 'Tylko strojenie STP/FHRP', 'Tylko strojenie IGP/DHCP', 'Catalyst Center + ISE + IS-IS + LISP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Starsze przełączniki po migracji szafy wciąż doświadczają wolnego failover (~30s) lub przerywanej utraty pakietów po dodaniu węzła Edge',
          causes: [
            'Stary port L2 pozostał połączony mostkiem do poprzedniej warstwy distribution, podczas gdy SD-Access oczekuje czystego trasowanego uplinku lub kontrolowanego L2 handoff.',
            'BPDU Guard lub PortFast wyłączone na portach klienckich Edge, co powoduje opóźnienia listening/learning STP.'
          ],
          resolution: [
            'Zweryfikuj `show interfaces trunk` i `show cdp neighbors`, aby wykluczyć niepożądane kable L2 do starszych przełączników.',
            'Włącz `spanning-tree portfast` i `bpduguard` przez szablony closed/low-impact w Catalyst Center na portach hostów; utrzymuj uplinki jako czyste L3 `no switchport`.'
          ]
        },
        {
          symptom: 'Zespół operacyjny raportuje dłuższy czas naprawy (MTTR) po przejściu na SD-Access względem 3-warstwowych VLAN',
          causes: [
            'NOC nie rozróżnia underlay od overlay i próbuje diagnozować problemy LISP/VXLAN wyłącznie przez `show mac address-table` i `show ip arp`.',
            'Niewystarczające szkolenie z Catalyst Center Assurance / telemetrii przed uruchomieniem produkcyjnym.'
          ],
          resolution: [
            'Ustandaryzuj 4-warstwową listę kontrolną triażu: (1) Underlay IS-IS/MTU/BFD, (2) Endpoint Auth/ISE/SGT, (3) LISP EID DB i Map-Cache, (4) VXLAN NVE oraz Border BGP.',
            'Przeszkol zespół Tier-1/2 z `show access-session`, `show lisp instance-id` i Catalyst Center Client 360 Path Trace przed rozszerzeniem wdrożenia poza budynki pilotażowe.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki kluczowy problem architektoniczny 3-warstwowego kampusu STP rozwiązuje Cisco SD-Access bez rezygnacji z redundantnych uplinków?',
          a: 'B1-B2: SD-Access zastępuje uplinki L2 ze STP trasowanym L3 underlay, więc wszystkie łącza aktywnie przesyłają ruch, a użytkownicy zachowują adres IP przy przemieszczaniu między szafami. Szczegóły poziomu Senior: tradycyjne projekty 3-warstwowe wymuszają wybór między blokowaniem redundantnych ścieżek przez STP a rozciąganiem VLAN (powiększając promień awarii broadcast/TCN). SD-Access łączy płaski Level-2 IS-IS ECMP underlay z nakładką LISP/VXLAN-GPO i Anycast Gateway, izolując awarie per łącze/węzeł przy zachowaniu pełnej mobilności.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy wyraźnie odradziłbyś wdrożenie Cisco SD-Access i pozostał przy klasycznym routed access?',
          a: 'B1-B2: Gdy lokalizacja jest mała, prosta i nie wymaga dynamicznej segmentacji ani kampusowej mobilności IP. Szczegóły poziomu Senior: jeśli kampus ma mniej niż ~500 portów, minimalne wymagania mikrosegmentacji east-west, brak dedykowanego zespołu do obsługi Catalyst Center/ISE lub heterogeniczne przełączniki dostępowe różnych dostawców, klasyczny L3 routed access (z opcjonalnym IBNS 2.0 + dACL) zapewnia niższy TCO, prostszą diagnostykę i mniej krytycznych zależności control plane.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób SD-Access eliminuje „marnotrawstwo IP” typowe dla projektów z osobnym VLAN na każdą szafę?',
          a: 'B1-B2: Współdzieli jedną dużą podsieć między wieloma przełącznikami dostępowymi zamiast wycinać osobne małe podsieci na każde piętro. Szczegóły poziomu Senior: ponieważ każdy węzeł Edge obsługuje ten sam adres IP/MAC Anycast Gateway dla puli VN, jedna podsieć `/22` (1 022 hosty) może objąć cały budynek bez rozciągania trunków. Izolacja ról wewnątrz podsieci przechodzi z IP/VLAN na SGT, drastycznie ograniczając wyczerpanie adresacji i rozrost ACL na firewallach.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego interesariusze nie doceniają zmiany operacyjnej przy przejściu ze STP na SD-Access?',
          a: 'B1-B2: Ponieważ sieć zachowuje się jak zautomatyzowany system programowy, a nie zestaw niezależnych pudełek z CLI. Szczegóły poziomu Senior: diagnostyka przesuwa się z analizy CLI pojedynczego przełącznika na korelację pięciu płaszczyzn: underlay IGP/MTU, szablonów Catalyst Center, autoryzacji ISE AAA/SGT, rejestracji hostów LISP Pub/Sub oraz enkapsulacji VXLAN-GPO. Bez runbooków, Assurance i ścisłych granic brownfield MTTR gwałtownie rośnie przy pierwszych incydentach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Punktacja kompromisów architektonicznych — 3-warstwowy STP vs Routed Access vs SD-Access',
        objectives: [
          'Odwzorować domeny awarii dla kampusu na 20 szaf w każdej z trzech architektur',
          'Policzyć oszczędności podsieci IP oraz wymagania operacyjne dla SD-Access'
        ],
        steps: [
          'Rozrysuj kampus złożony z 2 budynków (po 10 szaf, 4 VLAN: Corp, Voice, IoT, Guest) w klasycznym 3-warstwowym STP i zaznacz każde zablokowane łącze oraz rozciągnięty trunk.',
          'Przeprojektuj ten sam kampus pod SD-Access: oblicz redukcję liczby podsieci przy przejściu z pul `/24` na szafę na budynkowe pule Anycast `/22`.',
          'Wypisz 5 obowiązkowych warunków wstępnych (licencjonowanie, HA Catalyst Center/ISE, sprzęt MTU 9100, runbooki NOC, okno wycofania) przed zatwierdzeniem Wave 1.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. sda5c4-arch-node-roles
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-node-roles',
    {
      title: 'Ролі вузлів фабрики: Edge, Control Plane, Borders і Intermediate',
      designBrief:
        'Розрізняйте кожну роль вузла фабрики Cisco SD-Access — Edge, Control Plane, Internal/External/Anywhere Border та Intermediate — і коректно вирішуйте, коли розділяти чи поєднувати ролі з урахуванням масштабу й профілю трафіку.',
      overview:
        'Кожен комутатор усередині SD-Access Fabric Site виконує одну або кілька чітко визначених **ролей control plane або data plane**. Розуміння того, який вузол працює як LISP Map-Server/Map-Resolver, який інкапсулює VXLAN-GPO, а який маршрутизує невідомі зовнішні префікси, запобігає асиметрії трафіку, неоптимальному тромбонінгу та переповненню таблиць CPU/TCAM.',
      keyConcepts: [
        {
          term: 'Fabric Edge Node (xTR)',
          detail: 'Підключає дротові кінцеві точки та Fabric AP. Виступає як LISP ITR/ETR і VXLAN VTEP, містить Anycast Gateway SVI, виконує автентифікацію 802.1X/MAB в ISE, призначає SGT і застосовує вхідні/вихідні SGACL.'
        },
        {
          term: 'Control Plane Node (CP / MS-MR)',
          detail: 'Підтримує **Host Tracking Database (HTDB)**, яка відображає кожен Endpoint ID (EID: IPv4, IPv6, MAC) на RLOC (`Loopback0`) відповідного вузла Edge. **НЕ** пересилає користувацький data-plane трафік, якщо не суміщений із Border або Intermediate.'
        },
        {
          term: 'Вузли Border (Internal / External / Anywhere)',
          detail: '**Internal Border** вивчає відомі корпоративні префікси (DC, філії) і реєструє їх у CP — ніколи не анонсує `0.0.0.0/0` для невідомих напрямків. **External Border** тримає маршрут за замовчуванням (`0.0.0.0/0` -> Internet/WAN/невідоме ззовні) і працює як Proxy-xTR (PxTR). **Anywhere Border** обʼєднує обидві ролі, коли корпоративні маршрути та вихід в Інтернет проходять через одну верхню пару.'
        },
        {
          term: 'Intermediate Node (лише Underlay)',
          detail: 'Чистий L3-транзитний маршрутизатор (зазвичай aggregation/core C9500/C9600/C9300), що запускає IS-IS і jumbo MTU 9100. Він має **нульову** обізнаність про LISP/VXLAN/VN/SGT і просто маршрутизує зовнішні IP-пакети між `Loopback0` RLOC на швидкості лінії.'
        }
      ],
      architectureDetails: [
        {
          title: 'Потік трафіку Internal проти External Border',
          detail: 'У кампусі з розділеними Border вузол Edge запитує в CP відомий префікс DC `198.51.100.0/24` і отримує RLOC **Internal Border**. Для невідомої публічної адреси, як-от `203.0.113.50`, CP повертає негативну/default Proxy-ETR відповідь, спрямовуючи трафік на **External Border** — це запобігає тромбонінгу інтернет-трафіку через внутрішні фаєрволи DC.'
        },
        {
          title: 'Практика суміщення ролей залежно від розміру майданчика',
          detail: 'Малі та середні майданчики зазвичай суміщають **CP + Border** на парі комутаторів Catalyst 9500/9600 заради економії місця та вартості. Дуже великі кампуси (>10 000–25 000 кінцевих точок або інтенсивна нестабільність BGP на Border) варто будувати з **окремими** виділеними CP-вузлами й продуктивними Border, щоб сплески BGP/data-plane не блокували реєстрацію LISP MS/MR.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Випадковий імпорт `0.0.0.0/0` на **Internal Border** перетворює його на фактичний External Border, перенаправляючи вихід в Інтернет до DC або спричиняючи blackhole, якщо він відкидає некорпоративні маршрути. Завжди перевіряйте перемикачі `import external routes` та BGP prefix-list перед провізіонінгом Border у Catalyst Center.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною ролі вузла або видаленням суміщеної ролі в Catalyst Center переконайтеся, що резервний справний вузол володіє цією роллю (наприклад, активний вторинний CP/Border). Збережіть `show lisp site`, `show lisp session` і `show bgp vrf all summary`, щоб відкат через Provision -> Fabric Infrastructure пройшов без ізоляції живих Edge.'
        }
      ],
      cliTitles: [
        'Інспекція ролей Control Plane та Anywhere Border (Simulated evidence)',
        'Перевірка чистого underlay на вузлі Intermediate (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на парі CP+Border команда `show lisp service ipv4 server summary` показує активні RLOC-сесії Edge і лічильники зареєстрованих EID, а `show bgp vrf Corp_VN ipv4 unicast summary` — сусідів у стані Established. На Intermediate `show running-config | section router lisp|interface nve` порожній, тоді як IS-IS маршрутизує всі `/32` `Loopback0` з MTU 9100.',
      comparisonTable: {
        title: 'Огляд ролей вузлів фабрики SD-Access',
        headers: ['Роль', 'Функція LISP', 'Інкапсуляція/декапсуляція VXLAN', 'До кінцевих точок', 'Рекомендоване залізо'],
        rows: [
          ['Edge Node', 'xTR (ITR + ETR)', 'Так (VTEP)', 'Так (дротові + Fabric AP)', 'C9200*, C9300, C9400'],
          ['Control Plane Node', 'MS/MR (HTDB)', 'Ні (лише control plane)', 'Ні', 'C9500, C9600 (C9300 малі)'],
          ['Internal Border', 'PxTR (відомі префікси)', 'Так (VTEP)', 'Ні (VRF-Lite/SD-Access Transit)', 'C9500, C9600'],
          ['External Border', 'PxTR (`0.0.0.0/0` Default)', 'Так (VTEP)', 'Ні (вихід Internet/WAN)', 'C9500, C9600'],
          ['Anywhere Border', 'PxTR (відомі + Default)', 'Так (VTEP)', 'Ні (комбінований вихід)', 'C9500, C9600'],
          ['Intermediate Node', 'Немає', 'Немає', 'Ні (лише underlay L3)', 'C9300/C9500/C9600']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти кампусу нормально досягають внутрішніх серверів (`198.51.100.0/24`), але інтернет-трафік (`203.0.113.50`) не працює або йде на неправильний фаєрвол',
          causes: [
            'Не налаштовано External/Anywhere Border для генерування default-ETR/Proxy-ETR маршруту у фабрику.',
            'BGP-пір на Border анонсує `0.0.0.0/0` у неправильний VRF або бракує `default-originate` / схвалення route-map.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id <id> ipv4 map-cache 0.0.0.0/0` на комутаторі Edge, щоб побачити активний PxTR RLOC.',
            'Перевірте призначення ролі External Border та досяжність `show bgp vrf <VN> ipv4 unicast 0.0.0.0/0` до наступного фаєрвола/WAN-маршрутизатора.'
          ]
        },
        {
          symptom: 'Комутатор ядра Intermediate відкидає VXLAN-трафік або відхиляє провізіонінг Catalyst Center із помилкою невідповідності ролі',
          causes: [
            'Intermediate помилково додали до фабрики з атрибутами Edge/Border або на лінках ядра відсутній L3 MTU 9100.',
            'Призначено непідтримуваний ASIC/рівень ліцензії при спробі сумістити роль Border на комутаторі рівня доступу.'
          ],
          resolution: [
            'Приберіть помилкові overlay-ролі з вузла Intermediate, залишивши його виключно в інвентаризації IS-IS underlay.',
            'Переконайтеся, що на кожному маршрутизованому інтерфейсі задано `mtu 9100`, і перевірте симетричне проходження `ping <edge-rloc> source loopback0 size 1600 df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому вузол SD-Access Intermediate НЕ потребує апаратної підтримки LISP, VXLAN чи SGT?',
          a: 'B1-B2: Тому що він лише пересилає зовнішні IP-пакети між loopback-інтерфейсами комутаторів. Детальніше рівня Senior: щойно Edge або Border огортає кадр користувача у VXLAN-GPO (UDP 4789), ядро Intermediate бачить звичайні unicast (або underlay multicast) IPv4-пакети між `Loopback0` RLOC. Йому потрібні лише високошвидкісна L3-маршрутизація, ECMP, QoS trust/PHB та jumbo MTU 9100.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте Internal Border, External Border та Anywhere Border у корпоративному кампусі з кількома виходами.',
          a: 'B1-B2: Internal обслуговує відомі корпоративні маршрути, External — маршрут за замовчуванням до Інтернету/невідомих сайтів, а Anywhere — обидва. Детальніше рівня Senior: розділення Internal та External Border запобігає тромбонінгу інтернет-трафіку через фаєрволи DC, гарантуючи при цьому маршрутизацію RFC 1918 префіксів через MPLS/SD-WAN. Anywhere Border обʼєднує обидві функції, коли одна верхня пара фаєрволів/маршрутизаторів термінує всі зовнішні виходи.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи проходить користувацький трафік даних через виділений вузол SD-Access Control Plane?',
          a: 'B1-B2: Ні — трафік даних іде напряму між комутаторами Edge і Border через underlay. Детальніше рівня Senior: вузол CP — це виключно каталог control plane (LISP MS/MR із HTDB). Edge опитує його (або підписується через LISP Pub/Sub) для отримання RLOC призначення й інкапсулює VXLAN-GPO напряму на вихідний Edge чи Border. Фізично дані проходять через CP лише тоді, коли він суміщений із Border або лежить на шляху IP underlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли варто фізично відокремлювати вузли Control Plane від вузлів Border?',
          a: 'B1-B2: У великих кампусах із десятками тисяч кінцевих точок або значною нестабільністю зовнішньої маршрутизації. Детальніше рівня Senior: виділені CP-вузли ізолюють памʼять HTDB, масштаб LISP TCP/TLS-сесій і CPU реєстрації від флапів BGP, сплесків NAT/фаєрвол-хендофу та великого east-west трафіку Border. Це також дозволяє незалежні хвилі оновлення IOS-XE та чистішу локалізацію збоїв.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План розміщення ролей для кампусу зі split-Border',
        objectives: [
          'Призначити ролі Edge, CP, Internal Border, External Border та Intermediate у специфікації 4-рівневого кампусу',
          'Простежити точні пакети для потоків intra-VN, до DC та до Інтернету'
        ],
        steps: [
          'Для 12 шаф доступу, 2 комутаторів агрегації, 2 комутаторів ядра, 1 пари фаєрволів DC та 1 пари периметральних фаєрволів Інтернету призначте ролі SD-Access та обґрунтуйте кожне суміщення.',
          'Простежте потік A (`Corp -> Corp` на різних Edge), потік B (`Corp -> DC 198.51.100.10`) і потік C (`Corp -> Internet 203.0.113.50`), указавши, який RLOC відповідає на кожен запит LISP.',
          'Виявіть єдині точки відмови та перевірте, що відбувається при втраті BGP-піра на одному Internal Border.'
        ]
      }
    },
    {
      title: 'Role węzłów fabricu: Edge, Control Plane, Borders i Intermediate',
      designBrief:
        'Rozróżnij każdą rolę węzła fabricu Cisco SD-Access — Edge, Control Plane, Internal/External/Anywhere Border oraz Intermediate — i właściwie decyduj o rozdzielaniu lub kolokacji ról na podstawie skali i profilu ruchu.',
      overview:
        'Każdy przełącznik wewnątrz SD-Access Fabric Site pełni jedną lub więcej jasno zdefiniowanych **ról control plane lub data plane**. Zrozumienie, który węzeł działa jako LISP Map-Server/Map-Resolver, który enkapsuluje VXLAN-GPO, a który trasuje nieznane prefiksy zewnętrzne, zapobiega asymetrii ruchu, nieoptymalnemu tromboningowi i przepełnieniu tabel CPU/TCAM.',
      keyConcepts: [
        {
          term: 'Fabric Edge Node (xTR)',
          detail: 'Podłącza przewodowe endpointy i Fabric AP. Działa jako LISP ITR/ETR oraz VXLAN VTEP, hostuje Anycast Gateway SVI, realizuje uwierzytelnianie 802.1X/MAB w ISE, przypisuje SGT i egzekwuje wejściowe/wyjściowe SGACL.'
        },
        {
          term: 'Control Plane Node (CP / MS-MR)',
          detail: 'Utrzymuje **Host Tracking Database (HTDB)** mapującą każdy Endpoint ID (EID: IPv4, IPv6, MAC) na RLOC (`Loopback0`) właściwego węzła Edge. **NIE** przesyła ruchu danych użytkowników, chyba że jest współdzielony z rolą Border lub Intermediate.'
        },
        {
          term: 'Węzły Border (Internal / External / Anywhere)',
          detail: '**Internal Border** uczy się znanych prefiksów korporacyjnych (DC, oddziały) i rejestruje je w CP — nigdy nie rozgłasza `0.0.0.0/0` do nieznanych celów. **External Border** utrzymuje trasę domyślną (`0.0.0.0/0` -> Internet/WAN/nieznane na zewnątrz) i pełni rolę Proxy-xTR (PxTR). **Anywhere Border** łączy obie role, gdy trasy korporacyjne i wyjście do Internetu współdzielą tę samą parę urządzeń nadrzędnych.'
        },
        {
          term: 'Intermediate Node (wyłącznie Underlay)',
          detail: 'Czysty router tranzytowy L3 (zwykle aggregation/core C9500/C9600/C9300) uruchamiający IS-IS i jumbo MTU 9100. Nie ma **żadnej** świadomości LISP/VXLAN/VN/SGT — po prostu trasuje zewnętrzne pakiety IP między `Loopback0` RLOC z szybkością linii.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ ruchu Internal vs External Border',
          detail: 'W kampusie z rozdzielonymi Borderami węzeł Edge pyta CP o znany prefiks DC `198.51.100.0/24` i otrzymuje RLOC **Internal Border**. Dla nieznanego celu publicznego, np. `203.0.113.50`, CP odpowiada negatywnym/domyślnym wpisem Proxy-ETR kierującym ruch do **External Border** — chroniąc ruch internetowy przed tromboningiem przez wewnętrzne firewalle DC.'
        },
        {
          title: 'Dobra praktyka kolokacji ról według wielkości lokalizacji',
          detail: 'Małe i średnie lokalizacje zwykle łączą **CP + Border** na parze przełączników Catalyst 9500/9600 dla oszczędności miejsca i kosztów. Bardzo duże kampusy (>10 000–25 000 endpointów lub duża zmienność BGP na Border) powinny **oddzielać** dedykowane węzły CP od wydajnych Borderów, aby skoki BGP/data-plane nie blokowały rejestracji LISP MS/MR.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przypadkowy import `0.0.0.0/0` na **Internal Border** zmienia go w faktyczny External Border, kierując wyjście internetowe do DC lub powodując blackhole przy odrzucaniu tras niekorporacyjnych. Zawsze weryfikuj opcje `import external routes` oraz prefix-listy BGP przed provisionowaniem Borderów w Catalyst Center.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą roli węzła lub usunięciem kolokowanej roli w Catalyst Center potwierdź, że sprawny partner utrzymuje tę rolę (np. aktywny zapasowy CP/Border). Zapisz `show lisp site`, `show lisp session` i `show bgp vrf all summary`, aby bezpiecznie wykonać rollback przez Provision -> Fabric Infrastructure bez izolowania aktywnych Edge.'
        }
      ],
      cliTitles: [
        'Inspekcja ról Control Plane i Anywhere Border (Simulated evidence)',
        'Weryfikacja czystego underlay na węźle Intermediate (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na parze CP+Border `show lisp service ipv4 server summary` wykazuje aktywne sesje RLOC Edge oraz liczniki zarejestrowanych EID, a `show bgp vrf Corp_VN ipv4 unicast summary` — sąsiadów w stanie Established. Na Intermediate `show running-config | section router lisp|interface nve` jest puste, a IS-IS trasuje wszystkie `/32` `Loopback0` z MTU 9100.',
      comparisonTable: {
        title: 'Zestawienie ról węzłów fabricu SD-Access',
        headers: ['Rola', 'Funkcja LISP', 'Enkapsulacja/dekapsulacja VXLAN', 'Porty klienckie', 'Zalecany sprzęt'],
        rows: [
          ['Edge Node', 'xTR (ITR + ETR)', 'Tak (VTEP)', 'Tak (przewodowe + Fabric AP)', 'C9200*, C9300, C9400'],
          ['Control Plane Node', 'MS/MR (HTDB)', 'Nie (tylko control plane)', 'Nie', 'C9500, C9600 (C9300 małe)'],
          ['Internal Border', 'PxTR (znane prefiksy)', 'Tak (VTEP)', 'Nie (VRF-Lite/SD-Access Transit)', 'C9500, C9600'],
          ['External Border', 'PxTR (`0.0.0.0/0` Default)', 'Tak (VTEP)', 'Nie (wyjście Internet/WAN)', 'C9500, C9600'],
          ['Anywhere Border', 'PxTR (znane + Default)', 'Tak (VTEP)', 'Nie (wyjście połączone)', 'C9500, C9600'],
          ['Intermediate Node', 'Brak', 'Brak', 'Nie (wyłącznie underlay L3)', 'C9300/C9500/C9600']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci kampusowi osiągają serwery wewnętrzne (`198.51.100.0/24`) poprawnie, lecz ruch internetowy (`203.0.113.50`) zawodzi lub trafia na niewłaściwy firewall',
          causes: [
            'Brak skonfigurowanego External/Anywhere Border rozgłaszającego ścieżkę default-ETR/Proxy-ETR do fabricu.',
            'Sąsiad BGP na Border rozgłasza `0.0.0.0/0` do błędnego VRF lub brakuje `default-originate` / zgody route-map.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id <id> ipv4 map-cache 0.0.0.0/0` na przełączniku Edge, aby potwierdzić aktywny PxTR RLOC.',
            'Zweryfikuj rolę External Border i osiągalność `show bgp vrf <VN> ipv4 unicast 0.0.0.0/0` do kolejnego firewalla/routera WAN.'
          ]
        },
        {
          symptom: 'Przełącznik rdzeniowy Intermediate odrzuca ruch VXLAN lub kończy provisioning Catalyst Center błędem niezgodności roli',
          causes: [
            'Węzeł Intermediate został błędnie dodany z atrybutami Edge/Border lub brakuje L3 MTU 9100 na uplinkach rdzenia.',
            'Przypisano nieobsługiwany ASIC/poziom licencji przy próbie kolokacji funkcji Border na przełączniku dostępowym.'
          ],
          resolution: [
            'Usuń niezamierzone role overlay z węzła Intermediate i zostaw go wyłącznie w inwentarzu IS-IS underlay.',
            'Potwierdź `mtu 9100` na każdym trasowanym interfejsie i zweryfikuj symetryczny test `ping <edge-rloc> source loopback0 size 1600 df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego węzeł SD-Access Intermediate NIE wymaga sprzętowego wsparcia dla LISP, VXLAN ani SGT?',
          a: 'B1-B2: Ponieważ przekazuje wyłącznie zewnętrzne pakiety IP między interfejsami loopback przełączników. Szczegóły poziomu Senior: gdy Edge lub Border opakuje ramkę użytkownika w VXLAN-GPO (UDP 4789), rdzeń Intermediate widzi standardowe pakiety IPv4 unicast (lub underlay multicast) kierowane między `Loopback0` RLOC. Potrzebuje jedynie szybkiego routingu L3, ECMP, QoS trust/PHB oraz jumbo MTU 9100.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj Internal Border, External Border i Anywhere Border w kampusie korporacyjnym z wieloma wyjściami.',
          a: 'B1-B2: Internal obsługuje znane trasy firmowe, External trasę domyślną do Internetu/nieznanych lokalizacji, a Anywhere łączy obie funkcje. Szczegóły poziomu Senior: rozdzielenie Internal i External Border zapobiega tromboningowi ruchu internetowego przez firewalle DC, gwarantując jednocześnie kierowanie prefiksów RFC 1918 przez MPLS/SD-WAN. Anywhere Border konsoliduje obie role, gdy jedna para firewalli/routerów terminuje wszystkie wyjścia zewnętrzne.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy ruch danych użytkowników przechodzi przez dedykowany węzeł SD-Access Control Plane?',
          a: 'B1-B2: Nie — ruch danych płynie bezpośrednio między przełącznikami Edge i Border przez underlay. Szczegóły poziomu Senior: węzeł CP jest wyłącznie katalogiem control plane (LISP MS/MR z HTDB). Przełączniki Edge odpytują go (lub subskrybują przez LISP Pub/Sub) o docelowy RLOC, po czym enkapsulują VXLAN-GPO prosto do docelowego Edge lub Border. Fizycznie ruch przechodzi przez CP tylko przy kolokacji z Borderem lub na trasie IP underlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy należy fizycznie oddzielić węzły Control Plane od węzłów Border?',
          a: 'B1-B2: W dużych kampusach z dziesiątkami tysięcy endpointów lub intensywnymi zmianami routingu zewnętrznego. Szczegóły poziomu Senior: dedykowane węzły CP izolują pamięć HTDB, skalę sesji LISP TCP/TLS i CPU rejestracji od flapów BGP, pików NAT/handoffu firewalla i wysokiego ruchu east-west Border. Umożliwia to także niezależne fale aktualizacji IOS-XE i czystsze ograniczenie wpływu awarii.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt rozmieszczenia ról dla kampusu ze split-Border',
        objectives: [
          'Przypisać role Edge, CP, Internal Border, External Border i Intermediate w BOM 4-warstwowego kampusu',
          'Prześledzić dokładne pakiety dla przepływów intra-VN, do DC i do Internetu'
        ],
        steps: [
          'Dla 12 szaf dostępowych, 2 przełączników agregacji, 2 przełączników rdzenia, 1 pary firewalli DC i 1 pary firewalli internetowych przypisz role SD-Access i uzasadnij każdą kolokację.',
          'Prześledź Przepływ A (`Corp -> Corp` na różnych Edge), Przepływ B (`Corp -> DC 198.51.100.10`) i Przepływ C (`Corp -> Internet 203.0.113.50`), wskazując, który RLOC odpowiada na każde zapytanie LISP.',
          'Wskaż pojedyncze punkty awarii i określ, co stanie się po utracie sąsiada BGP na jednym Internal Border.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. sda5c4-arch-cp-scale-redundancy
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-cp-scale-redundancy',
    {
      title: 'Масштабування Control Plane, резервування (>=2 CP) і домени відмови',
      designBrief:
        'Спроєктуйте високодоступний Control Plane SD-Access на базі двох або більше вузлів CP у режимі active-active у різних доменах відмови з урахуванням лімітів HTDB EID, масштабу сесій LISP Pub/Sub та уникнення split-brain.',
      overview:
        'Вузол **Control Plane (CP)** — це авторитетний «мозок» SD-Access Fabric Site: якщо всі CP-вузли стають недоступними, нові кінцеві точки не реєструються, роумінг зупиняється, а промахи кешу ведуть до blackhole. Промислові проєкти **завжди розгортають щонайменше два виділені або суміщені CP-вузли** у режимі **active-active** (кожен Edge і Border реєструється одночасно на всіх CP, а НЕ active/standby).',
      keyConcepts: [
        {
          term: 'Одночасна реєстрація Active-Active',
          detail: 'Кожен вузол Edge і Border підтримує одночасні LISP-сесії до **обох** вузлів CP-1 і CP-2 (або до 6 CP на майданчик у надвеликих кампусах). Оскільки кожен CP тримає ідентичну копію HTDB, втрата одного CP не спричиняє втрати реєстрацій і забезпечує субсекундний failover запитів.'
        },
        {
          term: 'Виміри масштабу (не лише кількість пристроїв!)',
          detail: 'Сайзинг CP залежить від **чотирьох** незалежних факторів: (1) сумарна кількість IPv4/IPv6/MAC EID у HTDB (dual-stack множить записи у 2–3×!), (2) кількість вузлів фабрики/xTR із TCP/Pub-Sub сесіями, (3) кількість VN/інстансів і (4) інтенсивність змін (роумінг, оновлення DHCP, перезавантаження VDI).'
        },
        {
          term: 'Рознесення доменів відмови',
          detail: 'Розміщення CP-1 і CP-2 в **одній стійці, на одному UPS або в одному шасі SVL** створює корельовану відмову! Завжди розташовуйте CP на окремому фізичному залізі в різних зонах живлення та охолодження (в ідеалі в різних MDF/будівлях із резервованими волоконними каналами).'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому два окремі комутатори кращі за одну пару SVL для CP',
          detail: 'Пара StackWise Virtual (SVL) ділить **один control plane** (процес `IOSd`/LISP). Програмні баги, збої ISSU або невдалі конфігураційні пуші можуть покласти обидва шасі одночасно. Для максимальної доступності розгортайте **два автономні вузли CP** (`CP-01` і `CP-02`) з незалежними інстансами IOS-XE та оновлюйте їх у різних хвилях.'
        },
        {
          title: 'Синхронізація LISP Pub/Sub і відновлення стану',
          detail: 'За LISP Pub/Sub (Catalyst Center 2.3.x + IOS-XE 17.9+) надійні TCP-сесії Map-Register/Subscribe швидко передають оновлення. Коли збійний CP перезавантажується, вузли Edge/Border автоматично повторно реєструють свої локальні EID після відновлення сесії, коректно відбудовуючи HTDB без ручного втручання.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Звіртеся з **Cisco SD-Access Compatibility Matrix** щодо точних підтверджених лімітів EID і Fabric Nodes на кожній платформі (наприклад, C9500-48Y4C проти C9500X проти C9600 SUP-1/SUP-2). Перевищення стелі CPU/памʼяті на недооціненому CP під час ранкового шторму входів викликає затримки Map-Reply та масові флапи звʼязності.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час оновлення IOS-XE на CP або заміни вузла: (1) переконайтеся, що ВСІ Edge/Border мають сесії `Established` з обома CP, (2) виведіть/оновіть **один** CP, контролюючи стабільність `show lisp site` на другому, (3) підтвердіть повний паритет кількості EID на оновленому CP перед переходом до другого.'
        }
      ],
      cliTitles: [
        'Аудит паритету та реєстрацій на парі CP (Simulated evidence)',
        'Перевірка подвійних CP-сесій і стану Pub/Sub на вузлі Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): обидва `CP-01` і `CP-02` показують однаковий `Total Registered EIDs` (із тимчасовою дельтою роумінгу <1%), ідентичну кількість `Established`-сесій для всіх Edge/Border і низьке завантаження CPU (<20%). Кожен Edge відображає дві активні LISP-сесії (`10.100.0.1` та `10.100.0.2`).',
      troubleshooting: [
        {
          symptom: 'CP-01 і CP-02 показують істотно різну кількість зареєстрованих EID (наприклад, 12 400 проти 8 100)',
          causes: [
            'Асиметрична досяжність underlay або фаєрвол/ACL блокує TCP/UDP 4342 між частиною шаф Edge і CP-02.',
            'Відсутній `Loopback0` вузла CP-02 у шаблоні провізіонінгу Edge (частковий збій завдання Catalyst Center).'
          ],
          resolution: [
            'На Edge, відсутньому на CP-02, виконайте `show lisp session`, `ping 10.100.0.2 source loopback0` та traceroute.',
            'Після усунення блокування в underlay відновіть конфігурацію через Catalyst Center Provision -> Reprovision Fabric Node.'
          ]
        },
        {
          symptom: 'Ранковий шторм входів о 08:30 викликає піки CPU на CP (>85%) і повільні перші пінги протягом 2–5 хвилин',
          causes: [
            'Застарілий pull-режим без Pub/Sub, надмірний silent-host polling або заслабка платформа CP (наприклад, C9300 для >500 комутаторів / dual-stack).',
            'Нестабільність BGP на суміщеному Border конкурує за цикли CPU `IOSd`.'
          ],
          resolution: [
            'Перевірте, чи активовано LISP Pub/Sub на всьому майданчику, і перегляньте лічильники змін `show lisp service ipv4 map-cache`.',
            'Винесіть CP на виділене залізо C9500/C9600 (або додайте 3-й/4-й CP за лімітами CVD) та обмежте зайві зовнішні флапи BGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco рекомендує два автономні комутатори замість однієї пари StackWise Virtual (SVL) для резервування SD-Access Control Plane?',
          a: 'B1-B2: Два автономні комутатори лишаються незалежними при програмному збої чи оновленні одного з них. Детальніше рівня Senior: SVL обʼєднує два фізичні шасі в єдиний логічний control plane (процес `IOSd`/LISP). Критичний баг IOS-XE, помилка пушу конфігурації або перевантаження CPU зупиняють обидва учасники SVL одразу, знищуючи весь HTDB сайту. Окремі CP-01 і CP-02 гарантують справжню ізоляцію відмов і поетапні оновлення без простою.',
          difficulty: 'Principal'
        },
        {
          q: 'Як поводяться комутатори Edge, якщо один із двох вузлів SD-Access Control Plane раптово вимикається?',
          a: 'B1-B2: Трафік іде далі, тому що Edge реєструються одразу на обох CP. Детальніше рівня Senior: резервування CP у SD-Access є active-active, а не active/standby. Кожен Edge і Border тримає паралельні TCP/Pub-Sub сесії та реєструє всі локальні EID на CP-01 і CP-02. Після відмови CP-01 вузол CP-02 уже володіє повним HTDB і миттєво обслуговує нові запити й оновлення мобільності, тоді як наявний кеш пересилання працює безперервно.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ввімкнення dual-stack IPv6 різко впливає на сайзинг HTDB Control Plane?',
          a: 'B1-B2: Кожен пристрій реєструє одразу кілька адрес замість однієї IPv4. Детальніше рівня Senior: одна робоча станція dual-stack зазвичай створює IPv4 EID, одну або кілька IPv6 global/ULA EID, link-local адресу (якщо відстежується) і MAC EID — це множить кількість записів HTDB у 2–4× порівняно з IPv4-only кампусами. Завжди розраховуйте памʼять і ліміти EID за найгіршим сценарієм dual-stack.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо на майданчику розгорнуто ЛИШЕ один вузол Control Plane і він падає у робочі години?',
          a: 'B1-B2: Наявні закешовані зʼєднання ще можуть коротко працювати, але нові користувачі та роумінг перестають функціонувати. Детальніше рівня Senior: поточне пересилання тримається на закешованих RLOC у map-cache до закінчення таймерів або зміни призначень. Проте нові пристрої DHCP/802.1X не можуть зареєструватися, клієнти в роумінгу не оновлюють RLOC, а будь-який промах кешу завершується збоєм — один збій перетворюється на частковий блекаут усього кампусу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка паритету Control Plane і тренування failover пари CP',
        objectives: [
          'Підтвердити паритет кількості EID у HTDB між CP-01 та CP-02',
          'Задокументувати точні CLI-докази безвтратного failover CP'
        ],
        steps: [
          'Складіть короткий чек-лист звірки `show lisp service ipv4/ipv6 server summary` і `show lisp session established` на двох CP-вузлах.',
          'Змоделюйте dual-stack кампус на 15 000 кінцевих точок (1.0 IPv4 + 2.0 IPv6 + 1.0 MAC на пристрій) і зіставте підсумкову кількість EID із матрицею сумісності Catalyst 9500/9600.',
          'Підготуйте 5-кроковий MOP поетапного оновлення IOS-XE, що гарантує 100% покриття сесій щонайменше одним здоровим CP протягом усього вікна.'
        ]
      }
    },
    {
      title: 'Skalowanie Control Plane, redundancja (>=2 CP) i domeny awarii',
      designBrief:
        'Zaprojektuj wysokodostępny Control Plane SD-Access z użyciem dwóch lub więcej węzłów CP w trybie active-active w rozdzielnych domenach awarii, respektując limity HTDB EID, skalę sesji LISP Pub/Sub i unikanie split-brain.',
      overview:
        'Węzeł **Control Plane (CP)** to autorytatywny „mózg” SD-Access Fabric Site — jeśli wszystkie węzły CP staną się nieosiągalne, nowe endpointy nie zarejestrują się, roaming zatrzyma się, a nietrafienia w cache skończą się blackhole. Projekty produkcyjne **zawsze wdrażają minimum dwa dedykowane lub kolokowane węzły CP** w trybie **active-active** (każdy Edge i Border rejestruje się jednocześnie na wszystkich CP, a NIE active/standby).',
      keyConcepts: [
        {
          term: 'Jednoczesna rejestracja Active-Active',
          detail: 'Każdy węzeł Edge i Border utrzymuje równoczesne sesje LISP do **obu** węzłów CP-1 i CP-2 (lub do 6 CP na lokalizację w bardzo dużych kampusach). Ponieważ każdy CP przechowuje identyczną kopię HTDB, utrata jednego CP nie powoduje utraty rejestracji i zapewnia subsekundowe przełączenie zapytań.'
        },
        {
          term: 'Wymiary skali (nie tylko liczba endpointów!)',
          detail: 'Wymiarowanie CP zależy od **czterech** niezależnych czynników: (1) łącznej liczby IPv4/IPv6/MAC EID w HTDB (dual-stack mnoży wpisy 2–3×!), (2) liczby węzłów fabricu/xTR utrzymujących sesje TCP/Pub-Sub, (3) liczby VN/instancji oraz (4) tempa zmian (roaming, odnowienia DHCP, restarty VDI).'
        },
        {
          term: 'Rozdzielność domen awarii',
          detail: 'Uruchomienie CP-1 i CP-2 w **jednej szafie, na jednym UPS lub w jednej parze SVL** tworzy skorelowaną awarię! Zawsze umieszczaj CP na osobnym sprzęcie fizycznym w odrębnych strefach zasilania i chłodzenia (optymalnie w osobnych MDF/budynkach połączonych redundantnym światłowodem).'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego dwa osobne przełączniki są lepsze niż jedna para SVL dla CP',
          detail: 'Para StackWise Virtual (SVL) współdzieli **jeden control plane** (proces `IOSd`/LISP). Błędy oprogramowania, problemy ISSU lub błędny push konfiguracji mogą jednocześnie zatrzymać obie obudowy. Dla maksymalnej dostępności wdrażaj **dwa niezależne węzły CP** (`CP-01` i `CP-02`) z osobnymi instancjami IOS-XE i aktualizuj je w osobnych falach.'
        },
        {
          title: 'Synchronizacja LISP Pub/Sub i odzyskiwanie stanu',
          detail: 'W trybie LISP Pub/Sub (Catalyst Center 2.3.x + IOS-XE 17.9+) niezawodne sesje TCP Map-Register/Subscribe szybko propagują aktualizacje. Po restarcie uszkodzonego węzła CP przełączniki Edge/Border automatycznie ponownie rejestrują lokalne EID po nawiązaniu sesji, czysto odbudowując HTDB bez ingerencji operatora.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Sprawdź **Cisco SD-Access Compatibility Matrix** pod kątem dokładnych zweryfikowanych limitów EID i Fabric Nodes dla danej platformy (np. C9500-48Y4C vs C9500X vs C9600 SUP-1/SUP-2). Przekroczenie limitów CPU/pamięci na zbyt słabym CP podczas porannej fali logowań wydłuża Map-Reply i wywołuje masowe flapy łączności.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przy aktualizacji IOS-XE na CP lub wymianie węzła: (1) potwierdź, że WSZYSTKIE Edge/Border mają sesje `Established` z oboma CP, (2) odciąż/zaktualizuj **jeden** CP, obserwując stabilność `show lisp site` na drugim, (3) potwierdź pełny parytet liczby EID na zaktualizowanym CP przed rozpoczęciem prac na drugim.'
        }
      ],
      cliTitles: [
        'Audyt parytetu i rejestracji na parze CP (Simulated evidence)',
        'Sprawdzenie podwójnych sesji CP i stanu Pub/Sub na węźle Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): oba `CP-01` i `CP-02` raportują zgodny `Total Registered EIDs` (przejściowa delta roamingu <1%), identyczną liczbę sesji `Established` obejmującą każdy Edge/Border oraz niskie obciążenie CPU (<20%). Każdy Edge wykazuje dwie aktywne sesje LISP (`10.100.0.1` i `10.100.0.2`).',
      troubleshooting: [
        {
          symptom: 'CP-01 i CP-02 raportują wyraźnie różne liczby zarejestrowanych EID (np. 12 400 vs 8 100)',
          causes: [
            'Asymetryczna osiągalność underlay lub firewall/ACL blokuje TCP/UDP 4342 między częścią szaf Edge a CP-02.',
            'Brak `Loopback0` węzła CP-02 w szablonie provisioningu Edge (częściowy błąd zadania Catalyst Center).'
          ],
          resolution: [
            'Na Edge brakującym na CP-02 uruchom `show lisp session`, `ping 10.100.0.2 source loopback0` i traceroute.',
            'Po usunięciu blokady w underlay zsynchronizuj rolę przez Catalyst Center Provision -> Reprovision Fabric Node.'
          ]
        },
        {
          symptom: 'Poranna fala logowań o 08:30 powoduje skoki CPU na CP (>85%) i wolne pierwsze pingi przez 2–5 minut',
          causes: [
            'Starszy tryb pull bez Pub/Sub, nadmierny silent-host polling lub za słaba platforma CP (np. C9300 dla >500 przełączników / dual-stack).',
            'Zmiany BGP z kolokowanego Bordera konkurują o cykle CPU `IOSd`.'
          ],
          resolution: [
            'Sprawdź aktywację LISP Pub/Sub w całej lokalizacji i przejrzyj liczniki zmian `show lisp service ipv4 map-cache`.',
            'Przenieś CP na dedykowany sprzęt C9500/C9600 (lub dodaj 3./4. CP według limitów CVD) i ogranicz zbędne flapy BGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco zaleca dwa niezależne przełączniki zamiast jednej pary StackWise Virtual (SVL) dla redundancji SD-Access Control Plane?',
          a: 'B1-B2: Dwa osobne przełączniki pozostają niezależne w razie awarii oprogramowania lub aktualizacji jednego z nich. Szczegóły poziomu Senior: SVL łączy dwie obudowy w jeden logiczny control plane (proces `IOSd`/LISP). Krytyczny błąd IOS-XE, uszkodzony push konfiguracji lub przeciążenie CPU jednocześnie wyłączają oba elementy SVL, kasując cały HTDB lokalizacji. Osobne CP-01 i CP-02 dają prawdziwą izolację awarii i bezprzerwowe aktualizacje etapowe.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zachowują się przełączniki Edge, jeśli jeden z dwóch węzłów SD-Access Control Plane nagle utraci zasilanie?',
          a: 'B1-B2: Ruch płynie dalej, ponieważ przełączniki Edge rejestrują się w obu węzłach CP naraz. Szczegóły poziomu Senior: redundancja CP w SD-Access jest typu active-active, a nie active/standby. Każdy Edge i Border utrzymuje równoczesne sesje TCP/Pub-Sub i rejestruje wszystkie lokalne EID zarówno na CP-01, jak i CP-02. Po awarii CP-01 węzeł CP-02 ma już pełny HTDB i natychmiast obsługuje nowe zapytania i aktualizacje mobilności przy nieprzerwanym działaniu map-cache.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego włączenie dual-stack IPv6 dramatycznie wpływa na wymiarowanie HTDB Control Plane?',
          a: 'B1-B2: Każde urządzenie rejestruje wiele adresów zamiast pojedynczego IPv4. Szczegóły poziomu Senior: jedna stacja robocza dual-stack generuje zwykle IPv4 EID, jeden lub kilka IPv6 global/ULA EID, adres link-local (jeśli jest śledzony) oraz MAC EID — mnożąc liczbę wpisów HTDB 2–4× względem kampusów IPv4-only. Zawsze wymiaruj pamięć CP i limity EID dla najgorszego przypadku dual-stack.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy lokalizacja wdroży TYLKO jeden węzeł Control Plane i ulegnie on awarii w godzinach pracy?',
          a: 'B1-B2: Istniejące zbuforowane połączenia mogą jeszcze chwilę działać, ale nowi użytkownicy i roaming przestaną działać. Szczegóły poziomu Senior: bieżące przesyłanie opiera się na zapisanych RLOC w map-cache do wygaśnięcia timerów lub zmiany celów. Jednak nowe endpointy DHCP/802.1X nie mogą się zarejestrować, klienci w roamingu nie zaktualizują RLOC, a każde nietrafienie w cache kończy się porażką — pojedynczy przełącznik powoduje częściowy blackout kampusu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt parytetu Control Plane i ćwiczenie failover pary CP',
        objectives: [
          'Zweryfikować parytet liczby EID w HTDB między CP-01 i CP-02',
          'Udokumentować dokładne dowody CLI potwierdzające bezstratny failover CP'
        ],
        steps: [
          'Napisz krótką listę kontrolną porównującą `show lisp service ipv4/ipv6 server summary` i `show lisp session established` na dwóch węzłach CP.',
          'Zamodeluj kampus dual-stack dla 15 000 endpointów (1.0 IPv4 + 2.0 IPv6 + 1.0 MAC na host) i sprawdź łączny wolumen EID względem macierzy kompatybilności Catalyst 9500/9600.',
          'Opracuj 5-etapowy MOP kroczącej aktualizacji IOS-XE zapewniający 100% pokrycia sesji przez co najmniej jeden sprawny węzeł CP.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. sda5c4-arch-fiab-branch
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-fiab-branch',
    {
      title: 'Філіальна архітектура Fabric-in-a-Box (FIAB), ліміти та шлях міграції',
      designBrief:
        'Спроєктуйте компактні віддалені філії за допомогою SD-Access Fabric-in-a-Box (FIAB), враховуйте радіус відмови й масштабні обмеження одного вузла/стека та сплануйте чистий перехід до розподіленої схеми Edge+CP/Border у міру зростання.',
      overview:
        '**Fabric-in-a-Box (FIAB)** обʼєднує ролі **Control Plane, Border, Edge та опційно Embedded Wireless Controller (EWC на Catalyst 9800)** в **одному підтримуваному комутаторі або стеку StackWise Catalyst 9300/9400/9200**. Це приносить єдину сегментацію VN/SGT та автоматизацію Catalyst Center у малі філії (зазвичай <200–400 користувачів) без витрат на окрему пару ядра/агрегації.',
      keyConcepts: [
        {
          term: 'Усе-в-одному: Control + Border + Edge',
          detail: 'Оскільки всі дротові порти та Fabric AP підключені до одного стека комутаторів, переважна частина локального трафіку лишається всередині апаратної матриці. Стек запускає власний локальний інстанс HTDB/LISP CP, Border-хендоф VRF-Lite/IP/SD-Access Transit до WAN-маршрутизатора та Edge-політики 802.1X/SGT.'
        },
        {
          term: 'Вбудований бездротовий контролер (C9800-EWC)',
          detail: 'Малі філії можуть запускати Catalyst 9800 EWC безпосередньо на стеку Catalyst 9300/9400 (контейнер/образ на комутаторі) для керування локальними Fabric AP (перевірте точну матрицю сумісності Cisco щодо лімітів AP/клієнтів та паритету релізів IOS-XE — зазвичай до ~100–200 AP залежно від платформи).'
        },
        {
          term: 'Ризик єдиного control plane у StackWise',
          detail: 'Стек FIAB ділить **один активний супервізор комутатора**. Якщо активний комутатор зазнає збою IOS-XE, втрати живлення або перезавантаження, StackWise SSO короткочасно захищає data plane (або перезавантажує філію без резервування), а оновлення IOS-XE без xFSU/ISSU спричиняє короткий повний простій філії.'
        }
      ],
      architectureDetails: [
        {
          title: 'Коли FIAB виправданий (проти нефабричної філії)',
          detail: 'FIAB розкривається, коли підприємство вже експлуатує Catalyst Center + ISE + SD-Access Transit у HQ/регіональних офісах і прагне **єдиних політик/VN/SGT** у 10–100 малих філіях (клініках, магазинах, сателітних офісах) із мінімальною кількістю юнітів у стійці (1–2U стек + WAN-маршрутизатор).'
        },
        {
          title: 'Жорсткі операційні та масштабні межі',
          detail: 'FIAB **не може** нескінченно масштабуватися через каскадування додаткових шаф як L2-комутаторів — щойно зʼявляється друга комутаційна шафа (IDF), необхідно або додати другий Edge через маршрутизовані лінки IS-IS (перевівши FIAB у роль `CP+Border+Edge` для віддалених Edge), або мігрувати на виділену пару CP+Border.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перевірте **точний PID обладнання** (наприклад, C9300/C9300X/C9300LM — зверніть увагу, C9200 підтримує НЕ кожну комбінацію FIAB/EWC!) та затримку WAN до централізованих ISE PSN / Catalyst Center. Високий RTT (>150–200 ms) або втрати пакетів до ISE ламають 802.1X без локального PSN або політик critical-auth/closed-mode.'
        },
        {
          title: 'Детермінований шлях міграції (FIAB → багатокомутаторний сайт)',
          detail: 'Щоб вирости з FIAB: (1) збережіть VN/IP-пули філії та конфігурацію Transit, (2) встановіть резервовану пару C9500 CP+Border в MDF, (3) підніміть маршрутизовані IS-IS лінки MTU 9100 до поточного стека, (4) переведіть старий стек FIAB у чисту роль **Edge** у Catalyst Center після міграції Border-хендофу та CP-реєстрацій.'
        }
      ],
      cliTitles: [
        'Перевірка ролі стека FIAB та стану Embedded WLC (Simulated evidence)',
        'Перевірка WAN Border-хендофу та виживаності ISE на FIAB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show switch` показує 2- або 3-елементне кільце у стані `Ready` з активним `SSO`; `show lisp service ipv4 server summary` підтверджує локальну реєстрацію EID; `show bgp vrf Corp_VN ipv4 unicast summary` відображає Established-хендоф до локального SD-WAN/CE; `show aaa servers` показує доступні основний і резервний ISE PSN із налаштованим critical-auth.',
      troubleshooting: [
        {
          symptom: 'Бездротові AP філії не приєднуються або періодично перезавантажуються на FIAB після оновлення IOS-XE',
          causes: [
            'Невідповідність версії Embedded WLC базовому образу Catalyst 9300 або нестача місця на flash/памʼяті.',
            'Інтерфейс керування/приєднання AP змінився під час повторного провізіонінгу FIAB.'
          ],
          resolution: [
            'Перевірте Catalyst Center Compatibility Matrix щодо точної пари образів C9300 + EWC і підтримки моделей AP.',
            'Перевірте `show wireless summary`, `show ap summary` і вільне місце на flash (`dir flash:`).'
          ]
        },
        {
          symptom: 'Уся невелика філія втрачає автентифікацію, щойно єдиний аплінк MPLS/SD-WAN флапає на 30 секунд',
          causes: [
            'Немає локального ISE PSN у філії та відсутні дії політики C3PL 802.1X `inaccessible` (Critical Auth / Critical Voice).',
            'Занадто агресивні таймери deadtime/retransmit RADIUS для тимчасового джитеру WAN.'
          ],
          resolution: [
            'Налаштуйте IBNS 2.0 `authentication event server dead` із резервним critical VLAN/SGT, щоб уже автентифіковані й нові користувачі лишалися в мережі під час втрати WAN.',
            'Підкоригуйте RADIUS timeout/retransmit і додайте резервний канал WAN до переходу на суворий closed-mode 802.1X.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які ролі SD-Access обʼєднано всередині філіального стека Fabric-in-a-Box (FIAB)?',
          a: 'B1-B2: Один стек комутаторів одночасно виступає як Edge, Control Plane і Border (та опційно розміщує бездротовий контролер). Детальніше рівня Senior: FIAB поєднує xTR/VTEP (Edge), MS/MR/HTDB (Control Plane) і PxTR/VRF-Lite хендоф (Border) на одному стеку Catalyst 9300/9400 плюс опційний Catalyst 9800 Embedded WLC — надаючи повний паритет політик VN/SGT для малих майданчиків без окремого ядра.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому найбільший компроміс доступності при виборі FIAB замість розподіленої архітектури CP+Border + Edge?',
          a: 'B1-B2: Усе залежить від одного логічного стека комутаторів замість окремих незалежних пристроїв. Детальніше рівня Senior: навіть із подвійними БЖ та StackWise SSO усі ролі FIAB ділять один активний control plane. Дефект IOS-XE, вичерпання памʼяті або обовʼязкове перезавантаження одночасно зачіпають дротовий доступ, Wi-Fi-контролер, маршрутизацію та LISP. Філії з нульовим вікном простою чи >2 шафами мають переходити на виділені пари CP+Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Як діяти, коли філія переростає FIAB і додає дві нові комутаційні шафи?',
          a: 'B1-B2: Перетворіть початковий FIAB на звичайний Edge (або тимчасове ядро) і підключіть нові шафи маршрутизованими лінками. Детальніше рівня Senior: або тимчасово розширте сайт маршрутизованими лінками IS-IS, щоб стек FIAB обслуговував віддалені Edge як `CP+Border+Edge` (у межах лімітів масштабу), або — що краще — додайте два окремі вузли C9500 CP+Border в MDF, перенесіть WAN-хендофи й LISP-сесії та переведіть старий FIAB виключно в роль Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому виживаність RADIUS/ISE особливо критична для філій на FIAB?',
          a: 'B1-B2: Тому що малі філії зазвичай не мають власного локального сервера ISE і автентифікуються через WAN. Детальніше рівня Senior: при обриві WAN або високому RTT (>150 ms) із втратами пакетів запити 802.1X/MAB завершуються за таймаутом. Без IBNS 2.0 Critical Auth (збереження активних сесій і призначення резервних VN/SGT новим пристроям) короткий збій WAN перетворюється на повний простій LAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Сайзинг філій FIAB і тригери переходу на розподілену схему',
        objectives: [
          'Визначити, коли філія підходить для FIAB, класичного non-fabric або розподіленого SD-Access',
          'Скласти матрицю тригерів росту для міграції FIAB на виділені CP+Border'
        ],
        steps: [
          'Класифікуйте 3 філії: (a) офіс продажів на 25 користувачів і 3 AP, (b) клініка на 180 користувачів, 20 AP і суворими медичними IoT SGT, (c) завод на 650 користувачів із 5 IDF.',
          'Визначте 4 кількісні тригери переходу (кількість AP, IDF, SLA WAN, допуск простою), які вимагають міграції з FIAB на виділені CP+Border.',
          'Задокументуйте безпечні кроки міграції WAN VRF-Lite хендофу з FIAB на нову пару C9500 Border із можливістю відкату.'
        ]
      }
    },
    {
      title: 'Architektura oddziału Fabric-in-a-Box (FIAB), limity i ścieżka migracji',
      designBrief:
        'Projektuj kompaktowe oddziały zdalne w oparciu o SD-Access Fabric-in-a-Box (FIAB), uwzględniaj promień awarii i limity skali pojedynczego węzła/stosu oraz planuj czystą rozbudowę do rozproszonego modelu Edge+CP/Border wraz ze wzrostem.',
      overview:
        '**Fabric-in-a-Box (FIAB)** konsoliduje role **Control Plane, Border, Edge oraz opcjonalnie Embedded Wireless Controller (EWC na Catalyst 9800)** w **jednym obsługiwanym przełączniku lub stosie StackWise Catalyst 9300/9400/9200**. Zapewnia spójną segmentację VN/SGT i automatyzację Catalyst Center w małych oddziałach (zwykle <200–400 użytkowników) bez ponoszenia kosztów osobnej pary core/distribution.',
      keyConcepts: [
        {
          term: 'Wszystko w jednym: Control + Border + Edge',
          detail: 'Ponieważ wszystkie porty przewodowe i Fabric AP kończą się na tym samym stosie przełączników, większość ruchu wewnątrz oddziału zostaje lokalnie w sprzęcie. Stos uruchamia własną lokalną instancję HTDB/LISP CP, handoff Border VRF-Lite/IP/SD-Access Transit do routera WAN oraz egzekwowanie Edge 802.1X/SGT.'
        },
        {
          term: 'Wbudowany kontroler bezprzewodowy (C9800-EWC)',
          detail: 'Małe oddziały mogą uruchamiać Catalyst 9800 EWC bezpośrednio na stosie Catalyst 9300/9400 (kontener/obraz na przełączniku), zarządzając lokalnymi Fabric AP (sprawdź dokładnie macierz kompatybilności Cisco dla limitów AP/klientów i zgodności wersji IOS-XE — często maks. ~100–200 AP zależnie od platformy).'
        },
        {
          term: 'Ryzyko pojedynczego control plane w StackWise',
          detail: 'Stos FIAB współdzieli **jeden aktywny kontroler sterujący**. Awaria IOS-XE, zasilania lub restart aktywnego przełącznika korzysta z krótkiej ochrony StackWise SSO w data plane (lub restartuje oddział bez redundancji), a aktualizacja IOS-XE bez xFSU/ISSU powoduje krótką pełną przerwę w pracy oddziału.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kiedy FIAB ma sens (vs oddział niefabricowy)',
          detail: 'FIAB sprawdza się najlepiej, gdy firma używa już Catalyst Center + ISE + SD-Access Transit w HQ/biurach regionalnych i oczekuje **jednolitych polityk/VN/SGT** w 10–100 małych oddziałach (przychodnie, sklepy, biura satelickie) przy minimalnej liczbie jednostek U w szafie (stos 1–2U + router WAN).'
        },
        {
          title: 'Twarde granice operacyjne i skalowania',
          detail: 'FIAB **nie może** skalować się bez końca poprzez kaskadowanie kolejnych szaf jako przełączników L2 — gdy potrzebna jest druga szafa (IDF), należy albo dołączyć kolejny Edge przez trasowane łącza IS-IS (przekształcając FIAB w `CP+Border+Edge` dla zdalnych Edge), albo zmigrować do dedykowanej pary CP+Border.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Potwierdź **dokładny PID sprzętu** (np. C9300/C9300X/C9300LM — uwaga: C9200 nie obsługuje każdej kombinacji FIAB/EWC!) oraz opóźnienie WAN do centralnych ISE PSN / Catalyst Center. Wysoki RTT (>150–200 ms) lub straty pakietów do ISE przerywają 802.1X, jeśli nie wdrożono lokalnego PSN lub trybów critical-auth/closed-mode.'
        },
        {
          title: 'Deterministyczna ścieżka migracji (FIAB → lokalizacja wieloprzełącznikowa)',
          detail: 'Aby wyrosnąć z FIAB: (1) zachowaj pule VN/IP oddziału i konfigurację Transit, (2) zainstaluj redundantne węzły C9500 CP+Border w MDF, (3) uruchom trasowane łącza IS-IS MTU 9100 do istniejącego stosu, (4) przełącz stary stos FIAB do czystej roli **Edge** w Catalyst Center po migracji handoffu Border i rejestracji CP.'
        }
      ],
      cliTitles: [
        'Sprawdzenie roli stosu FIAB i statusu Embedded WLC (Simulated evidence)',
        'Weryfikacja handoffu WAN Border i przeżywalności ISE na FIAB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show switch` pokazuje 2- lub 3-elementowy pierścień w stanie `Ready` z aktywnym `SSO`; `show lisp service ipv4 server summary` potwierdza lokalną rejestrację EID; `show bgp vrf Corp_VN ipv4 unicast summary` wykazuje sesję Established do lokalnego routera SD-WAN/CE; `show aaa servers` pokazuje osiągalne główny i zapasowy ISE PSN z włączonym critical-auth.',
      troubleshooting: [
        {
          symptom: 'Punkty dostępowe Wi-Fi w oddziale nie łączą się lub cyklicznie restartują na FIAB po aktualizacji IOS-XE',
          causes: [
            'Niezgodność wersji Embedded WLC z bazowym obrazem Catalyst 9300 lub brak miejsca we flash/pamięci.',
            'Zmiana interfejsu zarządzania/dołączania AP podczas ponownego provisioningu FIAB.'
          ],
          resolution: [
            'Zweryfikuj w Catalyst Center Compatibility Matrix dokładną parę obrazów C9300 + EWC oraz listę obsługiwanych modeli AP.',
            'Sprawdź `show wireless summary`, `show ap summary` oraz wolne miejsce we flash (`dir flash:`).'
          ]
        },
        {
          symptom: 'Cały mały oddział traci uwierzytelnianie sieciowe za każdym razem, gdy jedyne łącze MPLS/SD-WAN ma 30-sekundowy flap',
          causes: [
            'Brak lokalnego ISE PSN w oddziale oraz brak akcji polityki C3PL 802.1X `inaccessible` (Critical Auth / Critical Voice).',
            'Zbyt agresywne timery deadtime/retransmit RADIUS przy chwilowym jitterze WAN.'
          ],
          resolution: [
            'Skonfiguruj IBNS 2.0 `authentication event server dead` z zapasowym critical VLAN/SGT, aby aktywni i nowi użytkownicy pozostali online w razie utraty WAN.',
            'Dostosuj RADIUS timeout/retransmit i wdróż redundantne łącza WAN przed zaostrzeniem closed-mode 802.1X.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie role SD-Access są skonsolidowane wewnątrz oddziałowego stosu Fabric-in-a-Box (FIAB)?',
          a: 'B1-B2: Jeden stos przełączników pełni jednocześnie rolę Edge, Control Plane i Border (oraz opcjonalnie hostuje kontroler bezprzewodowy). Szczegóły poziomu Senior: FIAB łączy xTR/VTEP (Edge), MS/MR/HTDB (Control Plane) oraz PxTR/VRF-Lite handoff (Border) na pojedynczym stosie Catalyst 9300/9400 wraz z opcjonalnym Catalyst 9800 Embedded WLC — dając pełny parytet polityk VN/SGT małym oddziałom bez dedykowanego rdzenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest największy kompromis dostępności przy wyborze FIAB zamiast rozproszonego projektu CP+Border + Edge?',
          a: 'B1-B2: Wszystko zależy od jednego logicznego stosu zamiast oddzielnych niezależnych przełączników. Szczegóły poziomu Senior: nawet przy podwójnych zasilaczach i StackWise SSO wszystkie role FIAB współdzielą jeden aktywny control plane. Defekt IOS-XE, wyczerpanie pamięci lub wymagany restart uderzają jednocześnie w dostęp przewodowy, sterowanie Wi-Fi, routing i LISP. Oddziały wymagające aktualizacji bez przestojów lub >2 szaf powinny przejść na dedykowane pary CP+Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak postępujesz, gdy oddział wyrasta z FIAB i dodaje dwie nowe szafy dystrybucyjne?',
          a: 'B1-B2: Przekształcasz oryginalny FIAB w zwykły Edge (lub tymczasowy rdzeń) i podłączasz nowe szafy łączami trasowanymi. Szczegóły poziomu Senior: można tymczasowo rozszerzyć lokalizację trasowanymi łączami IS-IS, czyniąc z FIAB `CP+Border+Edge` dla zdalnych Edge (w granicach skali), lub — preferowanie — wstawić dwa osobne węzły C9500 CP+Border w MDF, zmigrować handoffy WAN i sesje LISP, a pierwotny FIAB przestawić wyłącznie na Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przeżywalność RADIUS/ISE jest szczególnie krytyczna dla oddziałów FIAB?',
          a: 'B1-B2: Ponieważ małe oddziały zwykle nie mają lokalnego serwera ISE i uwierzytelniają się przez WAN. Szczegóły poziomu Senior: jeśli WAN padnie lub wykazuje wysoki RTT (>150 ms) ze stratami pakietów, żądania 802.1X/MAB przekraczają timeout. Bez IBNS 2.0 Critical Auth (utrzymanie obecnych sesji i przypisywanie zapasowych VN/SGT nowym urządzeniom) krótkie wahanie WAN staje się pełną awarią LAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór rozmiaru FIAB i kryteria przejścia na architekturę rozproszoną',
        objectives: [
          'Zweryfikować, kiedy oddział kwalifikuje się do FIAB vs klasyczny non-fabric vs rozproszony SD-Access',
          'Przygotować macierz progów wzrostu dla migracji FIAB do dedykowanych CP+Border'
        ],
        steps: [
          'Sklasyfikuj 3 przykładowe oddziały: (a) biuro sprzedaży 25 użytkowników i 3 AP, (b) klinika 180 użytkowników, 20 AP i ścisłe medyczne SGT IoT, (c) fabryka 650 użytkowników z 5 IDF.',
          'Zdefiniuj 4 ilościowe progi przejścia (liczba AP, liczba IDF, SLA WAN, tolerancja przestoju) wymuszające migrację z FIAB na dedykowane CP+Border.',
          'Opisz bezpieczne pod względem rollbacku kroki migracji handoffu WAN VRF-Lite z FIAB na nową parę C9500 Border.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. sda5c4-arch-catalyst-hw-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-catalyst-hw-matrix',
    {
      title: 'Матриця ролей Catalyst 9200/9300/9400/9500/9600 та аспекти ліцензування',
      designBrief:
        'Правильно підбирайте сімейство платформ Cisco Catalyst 9000, рівень ASIC та рівень Smart Licensing (Essentials проти Advantage / DNA) для кожної ролі SD-Access, щоб уникнути дорогих апаратних глухих кутів — наприклад, установлення C9200 там, де потрібні багато-VN фабрика або Border.',
      overview:
        'Не кожен комутатор Catalyst 9000 підтримує всі ролі SD-Access однаково! Можливості ASIC (UADP 2.0/3.0, Silicon One Q200), обсяги TCAM, масштаб VRF/VN, ліміти вбудованих SGT/SGACL, підтримка MACsec та **ліцензування Network/DNA Advantage** визначають, чи може шасі працювати як повноцінний Edge, Control Plane, Border, FIAB або Extended Node — і **точні обмеження змінюються залежно від релізу IOS-XE та PID**.',
      keyConcepts: [
        {
          term: 'Пастка DNA/Network Advantage проти Essentials',
          detail: 'Повноцінні ролі SD-Access Fabric Edge, Control Plane, Border, VRF/VN і вбудований TrustSec SGT **вимагають ліцензій Network Advantage + Cisco DNA/Catalyst Advantage**! Network Essentials (та C9200L/C9200) мають жорсткі обмеження (наприклад, C9200 зазвичай підтримує **обмежену** кількість VN на Fabric Edge — обовʼязково перевірте актуальну Compatibility Matrix перед закупівлею).'
        },
        {
          term: 'Catalyst 9200 проти 9300 проти 9400 (рівень Access/Edge)',
          detail: '**C9200/9200L**: базовий доступ; історично обмежений **1 користувацькою VN** (+ default/infra) або зменшеним масштабом і **без** ролей CP/Border/FIAB. **C9300/9300X**: «робоча конячка» Fabric Edge (високий масштаб VN/SGT/MACsec/mGig/UPOE+; також підтримує FIAB і малі CP/Border). **C9400**: модульне шасі Edge для високощільних шаф IDF із подвійним супервізором SSO.'
        },
        {
          term: 'Catalyst 9500 проти 9600 (рівень Core/CP/Border)',
          detail: '**C9500 / C9500X (Silicon One)**: фіксовані комутатори агрегації/ядра — ідеальні для виділених CP, Internal/External/Anywhere Border та швидкісних 25G/40G/100G/400G Intermediate underlay-вузлів. **C9600 (SUP-1/SUP-2)**: флагманське модульне ядро/Border/CP із максимальним TCAM, масштабом маршрутів, глибиною буферів і резервуванням dual-SUP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Перевірка актуальної матриці перед підписанням будь-якого BOM',
          detail: 'Cisco коригує кількість VN, ліміти SGT/SGACL, підтримку EVPN/LISP Pub-Sub і мінімальні версії IOS-XE між підмоделями (`C9300-L`, `C9300`, `C9300X`, `C9500H`, `C9500X`). **Ніколи** не складайте BOM з памʼяті — завжди відкривайте актуальну **SD-Access Hardware & Software Compatibility Matrix** для цільової гілки IOS-XE (наприклад, 17.12/17.15).'
        },
        {
          title: 'Асиметрія ASIC і масштабу (UADP проти Silicon One)',
          detail: 'Фіксований C9200 (`UADP 2.0 Mini`) має менший TCAM маршрутів/VRF/ACL, ніж C9300 (`UADP 2.0/3.0` або C9300X `UADP 2.0SEC`). Розгортання великої кількості VN або масштабної матриці SGACL у змішаному парку C9200/C9300 першим виснажує найслабший комутатор — викликаючи переповнення TCAM і програмне пересилання через CPU.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Не ігноруйте перевірку **Cisco Smart Licensing Using Policy (SLUP)** і не вважайте, що закінчення підписки миттєво не має наслідків — перевіряйте актуальні вимоги продовження терміну Cisco DNA/Catalyst, адже втрата права Advantage порушує комплаєнс і блокує функції автоматизації Catalyst Center.'
        },
        {
          title: 'Детерміноване планування відкату / заміни',
          detail: 'Під час аудиту brownfield-парку Catalyst на готовність до SD-Access одразу позначайте всі PID C9200L/Essentials і визначайте шлях: (a) апаратне оновлення до C9300, (b) лише підвищення ліцензії (`DNA/Network Advantage` addon) або (c) переведення несумісних старих комутаторів у статус **Extended Node** / L2-handoff за сумісним C9300 Edge.'
        }
      ],
      cliTitles: [
        'Аудит рівня ліцензій, апаратного PID і шаблону SDM на Catalyst 9000 (Simulated evidence)',
        'Перевірка ємності ядра Catalyst 9500/9600 і трансиверів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show license summary` підтверджує активні `network-advantage` і `dna-advantage` (не `essentials`); `show sdm prefer` показує шаблон, сумісний із SD-Access/VLAN/Core; `show platform hardware fed switch active fwd-asic resource tcam utilization` демонструє достатній запас вільних записів IPv4/IPv6/SGACL (утилізація <70%).',
      comparisonTable: {
        title: 'Матриця ролей Catalyst 9000 для SD-Access (перевіряйте актуальну офіційну матрицю!)',
        headers: ['Сімейство платформ', 'Fabric Edge', 'Control Plane / Border', 'FIAB', 'Ключова примітка / обмеження'],
        rows: [
          ['C9200 / C9200L', 'Обмежено (перевірте ліміт VN)', 'Ні (не підтримується)', 'Ні*', 'Малий TCAM/ліміт VN; для простих шаф з 1 VN (звірте PID)'],
          ['C9300 / C9300L / C9300X', 'Так (повна)', 'Лише малі/середні*', 'Так (9300/9300X)', 'Стандартний Edge; 9300X додає 100G/IPsec/масштаб; потрібна Advantage'],
          ['C9400 (SUP-1/SUP-2)', 'Так (повна)', 'Ні / обмежено*', 'Ні*', 'Високощільний модульний IDF Edge із dual-SUP SSO'],
          ['C9500 / C9500X', 'Не типово', 'Так (основний вибір)', 'Ні', 'Виділений CP, Internal/External Border або Core Intermediate'],
          ['C9600 (SUP-1/SUP-2)', 'Не типово', 'Так (макс. масштаб)', 'Ні', 'Флагманське модульне ядро/Border/CP; звірте функції Silicon One Q200']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst Center блокує провізіонінг нового комутатора як Fabric Edge із помилкою «Incompatible License / Capability»',
          causes: [
            'Комутатор завантажено в режимі `network-essentials` замість `network-advantage`.',
            'Апаратний PID (наприклад, C9200L) перевищує дозволену кількість VN або не має необхідної golden-версії IOS-XE.'
          ],
          resolution: [
            'Перевірте `show license summary` та `show version | include License`; переведіть рівень завантаження командою `license boot level network-advantage addon dna-advantage` і перезавантажте у вікні змін.',
            'Звірте точний PID і реліз IOS-XE із Cisco SD-Access Compatibility Matrix перед повторним провізіонінгом.'
          ]
        },
        {
          symptom: 'Комутатор пересилає більшість користувачів нормально, але нові записи SGACL не програмуються в апаратній частині з логами вичерпання TCAM',
          causes: [
            'Активовано неправильний шаблон SDM (типовий шаблон не оптимізований під масштаб безпеки/LISP у SD-Access).',
            'Молодша модель із меншим TCAM (наприклад, C9200) змушена утримувати завелику корпоративну матрицю SGACL.'
          ],
          resolution: [
            'Перевірте `show platform hardware fed switch active fwd-asic resource tcam utilization` і `show sdm prefer`.',
            'Скоротіть невикористані комірки/контракти SGACL в ISE, застосуйте рекомендований шаблон SDM або оновіть перевантажені шафи до C9300/C9300X.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому встановлення комутаторів Catalyst 9200L у шафу SD-Access Edge може стати архітектурною пасткою?',
          a: 'B1-B2: C9200L має жорсткіші апаратні ліміти й не витримує стільки Virtual Networks чи складних фабричних ролей, як C9300. Детальніше рівня Senior: моделі початкового рівня C9200/C9200L мають зменшений ASIC TCAM та історично суворі ліміти користувацьких VN (часто 1–4 VN залежно від моделі/релізу), не підтримують CP/Border/FIAB і не дають тих самих можливостей TrustSec/MACsec/EWC, що C9300/9300X. Завжди звіряйте точні ліміти PID у живій матриці сумісності Cisco.',
          difficulty: 'Senior'
        },
        {
          q: 'Який рівень ліцензії є обовʼязковим на комутаторах Catalyst 9000 для повного функціоналу SD-Access Fabric Edge, Border і Control Plane?',
          a: 'B1-B2: Network Advantage (у парі з підпискою DNA/Catalyst Advantage), а не Essentials. Детальніше рівня Senior: Network Essentials покриває базовий L2/routed access, проте макросегментація VRF/VN, автоматизація фабрики LISP/VXLAN, оркестрація Border BGP/VRF-Lite та вбудоване застосування TrustSec SGACL потребують Advantage — і памʼятайте, що зміна рівня завантаження (`license boot level network-advantage`) потребує перезавантаження комутатора.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому великі кампуси обирають Catalyst 9500X або 9600 SUP-2 замість стандартного Catalyst 9300 для ролей Border і Control Plane?',
          a: 'B1-B2: Вони мають значно більшу памʼять, таблиці маршрутизації, швидкісніші порти й краще апаратне резервування. Детальніше рівня Senior: платформи C9500X/C9600 на базі Silicon One Q200 забезпечують глибокі буфери, аплінки 25G/100G/400G, величезну ємність RIB/FIB/HTDB і модульність dual-SUP (C9600), необхідну для агрегації east-west трафіку Border, зовнішніх BGP-пірингів і десятків тисяч dual-stack реєстрацій EID без перевантаження CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку роль відіграє шаблон SDM на комутаторах Catalyst 9000 у SD-Access?',
          a: 'B1-B2: Він визначає, як апаратна памʼять комутатора (TCAM) розподіляється між маршрутами, MAC-адресами, ACL і тегами безпеки. Детальніше рівня Senior: різні профілі ASIC визначають квоти на тунелі LISP/VXLAN, маршрути IPv4/IPv6 і записи TrustSec SGACL. Невідповідний шаблон SDM може вичерпати одну таблицю (наприклад, ACL безпеки), навіть коли загальні CPU і RAM здаються вільними.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит готовності парку Catalyst 9000 і ліцензування',
        objectives: [
          'Класифікувати змішаний brownfield-парк (C9200L, C9300, C9400, C9500) за придатністю до ролей SD-Access',
          'Оцінити вікна перезавантаження для переходу з Essentials на Advantage'
        ],
        steps: [
          'Складіть таблицю для 4 умовних PID (`C9200L-48P-4G`, `C9300-48U-A`, `C9407R-SUP1`, `C9500-48Y4C-A`) із зазначенням підтримуваних ролей, стану ліцензії та факторів витрат на заміну/апгрейд.',
          'Запишіть точні read-only команди перевірки IOS-XE (`show inventory`, `show license summary`, `show sdm prefer`, утилізація TCAM) для всього парку.',
          'Позначте кожну єдину точку відмови, де моделі доступу не мають подвійного живлення, смуги стека або ліцензії Advantage.'
        ]
      }
    },
    {
      title: 'Macierz ról Catalyst 9200/9300/9400/9500/9600 oraz aspekty licencjonowania',
      designBrief:
        'Dobieraj właściwą rodzinę platform Cisco Catalyst 9000, klasę ASIC oraz poziom Smart Licensing (Essentials vs Advantage / DNA) do każdej roli SD-Access, unikając kosztownych pułapek sprzętowych takich jak wdrożenie C9200 tam, gdzie wymagane są multi-VN lub role Border.',
      overview:
        'Nie każdy przełącznik Catalyst 9000 obsługuje wszystkie role SD-Access tak samo! Możliwości ASIC (UADP 2.0/3.0, Silicon One Q200), rozmiary TCAM, skala VRF/VN, limity sprzętowych SGT/SGACL, obsługa MACsec oraz **licencjonowanie Network/DNA Advantage** decydują, czy urządzenie może działać jako pełny Edge, Control Plane, Border, FIAB lub Extended Node — przy czym **dokładne limity zmieniają się zależnie od wersji IOS-XE i PID**.',
      keyConcepts: [
        {
          term: 'Pułapka DNA/Network Advantage vs Essentials',
          detail: 'Pełne role SD-Access Fabric Edge, Control Plane, Border, VRF/VN oraz liniowe TrustSec SGT **wymagają licencji Network Advantage + Cisco DNA/Catalyst Advantage**! Network Essentials (oraz C9200L/C9200) mają ścisłe ograniczenia (np. C9200 zwykle obsługuje **ograniczoną** liczbę VN na Fabric Edge — przed zakupem zweryfikuj aktualną Compatibility Matrix).'
        },
        {
          term: 'Catalyst 9200 vs 9300 vs 9400 (warstwa Access/Edge)',
          detail: '**C9200/9200L**: poziom podstawowy; historycznie ograniczony do **1 użytkowej VN** (+ default/infra) lub mniejszej skali i **brak** ról CP/Border/FIAB. **C9300/9300X**: podstawowy koń roboczy Fabric Edge (wysoka skala VN/SGT/MACsec/mGig/UPOE+; obsługuje też FIAB i małe CP/Border). **C9400**: modularna obudowa Edge do gęstych szaf IDF z podwójnym superwizorem SSO.'
        },
        {
          term: 'Catalyst 9500 vs 9600 (warstwa Core/CP/Border)',
          detail: '**C9500 / C9500X (Silicon One)**: stałe przełączniki agregacji/rdzenia idealne jako dedykowany CP, Internal/External/Anywhere Border oraz szybkie węzły Intermediate underlay 25G/40G/100G/400G. **C9600 (SUP-1/SUP-2)**: flagowy modularny rdzeń/Border/CP z maksymalnym TCAM, skalą tras, głębokimi buforami i redundancją dual-SUP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sprawdzenie aktualnej macierzy przed każdym zatwierdzeniem BOM',
          detail: 'Cisco modyfikuje limity VN, SGT, SGACL, obsługę EVPN/LISP Pub-Sub oraz minimalne wersje IOS-XE między podmodelami (`C9300-L`, `C9300`, `C9300X`, `C9500H`, `C9500X`). **Nigdy** nie projektuj BOM z pamięci — zawsze sprawdzaj żywą **SD-Access Hardware & Software Compatibility Matrix** dla docelowej gałęzi IOS-XE (np. 17.12/17.15).'
        },
        {
          title: 'Asymetria ASIC i skali (UADP vs Silicon One)',
          detail: 'Stały C9200 (`UADP 2.0 Mini`) ma mniejszy TCAM tras/VRF/ACL niż C9300 (`UADP 2.0/3.0` czy C9300X `UADP 2.0SEC`). Wdrożenie dużej liczby VN lub rozbudowanej macierzy SGACL w mieszanych szafach C9200/C9300 najszybciej przepełnia najsłabszy przełącznik — powodując wyczerpanie TCAM i przekazywanie ruchu do CPU.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nie pomijaj weryfikacji **Cisco Smart Licensing Using Policy (SLUP)** ani nie zakładaj, że wygaśnięcie subskrypcji jest bez konsekwencji — potwierdzaj wymogi odnowień Cisco DNA/Catalyst, ponieważ utrata uprawnień Advantage narusza zgodność licencyjną i blokuje automatyzację Catalyst Center.'
        },
        {
          title: 'Deterministyczne planowanie wycofania / wymiany',
          detail: 'Podczas audytu floty brownfield Catalyst pod kątem SD-Access wcześnie oznacz każdy PID C9200L/Essentials i zdecyduj między: (a) wymianą sprzętu na C9300, (b) podniesieniem samej licencji (`DNA/Network Advantage` addon) lub (c) skierowaniem nieobsługiwanych starszych modeli do roli **Extended Node** / L2-handoff za zgodnym C9300 Edge.'
        }
      ],
      cliTitles: [
        'Audyt poziomu licencji, PID sprzętu i szablonu SDM na Catalyst 9000 (Simulated evidence)',
        'Weryfikacja wydajności rdzenia Catalyst 9500/9600 i transceiverów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show license summary` potwierdza aktywne `network-advantage` i `dna-advantage` (nie `essentials`); `show sdm prefer` wykazuje szablon zgodny z SD-Access/VLAN/Core; `show platform hardware fed switch active fwd-asic resource tcam utilization` pokazuje duży zapas wolnych wpisów IPv4/IPv6/SGACL (wykorzystanie <70%).',
      comparisonTable: {
        title: 'Macierz ról Catalyst 9000 dla SD-Access (zweryfikuj oficjalną macierz!)',
        headers: ['Rodzina platform', 'Fabric Edge', 'Control Plane / Border', 'FIAB', 'Kluczowa uwaga / ograniczenie'],
        rows: [
          ['C9200 / C9200L', 'Ograniczone (sprawdź limit VN)', 'Nie (nieobsługiwane)', 'Nie*', 'Mały TCAM/limit VN; do prostych szaf z 1 VN (zweryfikuj PID)'],
          ['C9300 / C9300L / C9300X', 'Tak (pełna)', 'Tylko małe/średnie*', 'Tak (9300/9300X)', 'Standardowy Edge; 9300X dodaje 100G/IPsec/skalę; wymagana Advantage'],
          ['C9400 (SUP-1/SUP-2)', 'Tak (pełna)', 'Nie / ograniczone*', 'Nie*', 'Gęsty modularny Edge IDF z dual-SUP SSO'],
          ['C9500 / C9500X', 'Nietypowe', 'Tak (główny wybór)', 'Nie', 'Dedykowany CP, Internal/External Border lub Core Intermediate'],
          ['C9600 (SUP-1/SUP-2)', 'Nietypowe', 'Tak (najwyższa skala)', 'Nie', 'Flagowy modularny rdzeń/Border/CP; zweryfikuj funkcje Silicon One Q200']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst Center blokuje provisioning nowego przełącznika jako Fabric Edge z błędem „Incompatible License / Capability”',
          causes: [
            'Przełącznik uruchomiono w trybie `network-essentials` zamiast `network-advantage`.',
            'Sprzętowy PID (np. C9200L) przekracza dopuszczalną liczbę VN lub nie posiada wymaganej wersji golden IOS-XE.'
          ],
          resolution: [
            'Sprawdź `show license summary` i `show version | include License`; przełącz poziom bootowania poleceniem `license boot level network-advantage addon dna-advantage` i zrestartuj w oknie zmian.',
            'Porównaj dokładny PID i wersję IOS-XE z Cisco SD-Access Compatibility Matrix przed ponowną próbą provisioningu.'
          ]
        },
        {
          symptom: 'Przełącznik przesyła ruch większości użytkowników poprawnie, ale nowe wpisy SGACL nie programują się sprzętowo z logami wyczerpania TCAM',
          causes: [
            'Aktywny błędny szablon SDM (szablon domyślny nie jest zoptymalizowany pod skalę bezpieczeństwa/LISP w SD-Access).',
            'Słabszy model o mniejszym TCAM (np. C9200) zmuszony do przechowywania zbyt dużej korporacyjnej macierzy SGACL.'
          ],
          resolution: [
            'Zweryfikuj `show platform hardware fed switch active fwd-asic resource tcam utilization` oraz `show sdm prefer`.',
            'Usuń nieużywane komórki/kontrakty SGACL w ISE, zastosuj zalecany szablon SDM lub wymień przeciążone szafy na C9300/C9300X.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wdrożenie przełączników Catalyst 9200L w szafie SD-Access Edge może być pułapką architektoniczną?',
          a: 'B1-B2: C9200L ma mniejsze limity sprzętowe i nie obsłuży tylu Virtual Networks ani zaawansowanych ról fabricu co C9300. Szczegóły poziomu Senior: modele podstawowe C9200/C9200L korzystają ze zredukowanego ASIC TCAM i historycznie mają ścisłe limity użytkowych VN (często 1–4 VN zależnie od modelu/wersji), brakuje im obsługi CP/Border/FIAB oraz pełnych funkcji TrustSec/MACsec/EWC z C9300/9300X. Zawsze sprawdzaj dokładne limity PID w żywej macierzy zgodności Cisco.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki poziom licencji jest obowiązkowy na przełącznikach Catalyst 9000 dla pełnych funkcji SD-Access Fabric Edge, Border i Control Plane?',
          a: 'B1-B2: Network Advantage (w parze z subskrypcją DNA/Catalyst Advantage), a nie Essentials. Szczegóły poziomu Senior: Network Essentials wystarcza do podstawowego dostępu L2/routed access, natomiast makrosegmentacja VRF/VN, automatyzacja fabricu LISP/VXLAN, orkiestracja Border BGP/VRF-Lite oraz sprzętowe SGACL TrustSec wymagają licencji Advantage — a zmiana poziomu (`license boot level network-advantage`) wymusza restart przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego duże kampusy wybierają Catalyst 9500X lub 9600 SUP-2 zamiast standardowego Catalyst 9300 dla ról Border i Control Plane?',
          a: 'B1-B2: Oferują znacznie większą pamięć, tabele routingu, szybsze porty i lepszą redundancję sprzętową. Szczegóły poziomu Senior: platformy C9500X/C9600 na układach Silicon One Q200 dostarczają głębokie bufory, uplinki 25G/100G/400G, potężną pojemność RIB/FIB/HTDB i opcjonalną modularność dual-SUP (C9600), niezbędną do obsługi agregacji east-west Border, zewnętrznego peeringu BGP i dziesiątek tysięcy rejestracji dual-stack EID bez przeciążenia CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaką rolę pełni szablon SDM na przełącznikach Catalyst 9000 w SD-Access?',
          a: 'B1-B2: Decyduje, jak pamięć sprzętowa przełącznika (TCAM) jest dzielona między trasy, adresy MAC, ACL i tagi bezpieczeństwa. Szczegóły poziomu Senior: różne profile ASIC wyznaczają zasoby dla tuneli LISP/VXLAN, tras IPv4/IPv6 oraz wpisów TrustSec SGACL. Zły szablon SDM może wyczerpać jedną tabelę (np. ACL bezpieczeństwa), mimo że ogólne CPU i RAM wyglądają na niemal puste.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt gotowości floty Catalyst 9000 i licencjonowania',
        objectives: [
          'Sklasyfikować mieszaną flotę brownfield (C9200L, C9300, C9400, C9500) według przydatności do ról SD-Access',
          'Oszacować okna restartów niezbędne do przejścia z Essentials na Advantage'
        ],
        steps: [
          'Zbuduj tabelę dla 4 przykładowych PID (`C9200L-48P-4G`, `C9300-48U-A`, `C9407R-SUP1`, `C9500-48Y4C-A`) pokazującą obsługiwane role, stan licencji i czynniki kosztów wymiany/rozszerzenia.',
          'Zapisz dokładne polecenia weryfikacyjne read-only IOS-XE (`show inventory`, `show license summary`, `show sdm prefer`, wykorzystanie TCAM) do uruchomienia w całej flocie.',
          'Wskaż każdy pojedynczy punkt awarii, w którym model dostępowy nie ma podwójnego zasilania, przepustowości stosu lub licencji Advantage.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. sda5c4-arch-vn-anycast-gw
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-vn-anycast-gw',
    {
      title: 'Принципи проєктування Virtual Networks (VN), пулів IP та Anycast Gateway',
      designBrief:
        'Спроєктуйте масштабовані Virtual Networks (VN) SD-Access, непересічні IP-пули та Distributed Anycast Gateway, які зменшують розростання підмереж, захищають масштабування DHCP/ARP і запобігають пасткам переадресації в Catalyst Center.',
      overview:
        'У Cisco SD-Access **Virtual Network (VN)** — це ізольований інстанс маршрутизації Layer 3 (відображається 1:1 на **VRF**, 24-бітний **VXLAN VNID** і LISP Instance-ID). Усередині кожної VN Catalyst Center створює **IP Pools**, які реалізуються як **Anycast Gateway SVI** — ідентичний IP та віртуальний MAC на кожному Edge-комутаторі у Fabric Site, дозволяючи кінцевим точкам безшовно переміщатися без зміни підмережі.',
      keyConcepts: [
        {
          term: 'Дисципліна сайзингу VN (тримайте кількість VN мінімальною!)',
          detail: 'Кожна VN множить таблиці маршрутизації, BGP-піри на Border, сабінтерфейси/VRF на фаєрволі та навантаження на TCAM. Найкраща практика: створюйте **лише кілька макро-VN** (наприклад, `Campus_VN`, `IoT_VN`, `Guest_VN`, `OT_VN` плюс зарезервовану `INFRA_VN`), а розділення за ролями всередині кожної VN виконуйте за допомогою **SGT**.'
        },
        {
          term: 'Спеціальна `INFRA_VN` (Global / наближена до Underlay)',
          detail: '`INFRA_VN` містить інтерфейси керування Fabric **AP** та Extended Nodes — вона привʼязана до глобальної таблиці маршрутизації / underlay (у сучасних проєктах), щоб AP надійно досягали Catalyst Center і WLC без рекурсивних overlay-залежностей.'
        },
        {
          term: 'Механіка Anycast Gateway',
          detail: 'Кожен вузол Fabric Edge має абсолютно ту саму IP-адресу шлюзу (наприклад, `10.20.10.1/22`) і **віртуальний MAC** (наприклад, `0000.0c9f.fxxx` або MAC, заданий фабрикою). Коли хост надсилає ARP-запит для `10.20.10.1`, **локальний** Edge відповідає миттєво й маршрутизує пакети напряму — усуваючи службові повідомлення FHRP (HSRP/VRRP) та тромбонінг.'
        }
      ],
      architectureDetails: [
        {
          title: 'Стратегія розміру IP-пулів і масок підмереж',
          detail: 'Уникайте створення десятків дрібних пулів `/26` або `/24` на кожну шафу. Натомість резервуйте суміжні **непересічні** пули `/21` або `/22` на рівні Global, нарізайте дочірні `/22` чи `/23` на Fabric Site/будівлю та тримайте Layer-2 flooding **ВИМКНЕНИМ** за замовчуванням, доки застарілі OT/mDNS-додатки не доведуть потребу в L2 broadcast.'
        },
        {
          title: 'Чому статичний шлюз + роумінг Wi-Fi потребують точного іменування',
          detail: 'Дротові й бездротові клієнти, що використовують **однакове** імʼя IP Pool, мають залишатися в межах однієї VN і Fabric Site; розділення Wi-Fi на різні SSID із різними IP-пулами ламає безшовну безперервність сесій L2/L3. Також перевірте час оренди DHCP (`4–8 год` для корпоративних, `1–2 год` для гостей), щоб уникнути вичерпання пулу у щільних будівлях.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'НЕ допускайте перекриття CIDR-пулів між VN, якщо на кожному Border немає суворого NAT/фаєрволів — перекриття ламає доступ до Shared Services і плутає кореляцію ISE/SIEM. Також завчасно зарезервуйте `.1`–`.10` або чітко дотримуйтеся призначення шлюзу за замовчуванням Catalyst Center перед видачею пулів клієнтам; зміна живого префікса пулу вимагає повної переадресації.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Завжди тестуйте **новий** IP Pool / VLAN на пілотній групі портів Edge до міграції промислових SSID або шаблонів доступу. Якщо DHCP relay або маршрутизація дають збій, поверніть пристрої на старий пул/VLAN через зміну профілю авторизації ISE + CoA, залишаючи старий пул незмінним до міграції 100% клієнтів.'
        }
      ],
      cliTitles: [
        'Перевірка Anycast Gateway SVI, VRF/VN і LISP Instance-ID (Simulated evidence)',
        'Перевірка DHCP Relay Option 82 і зворотного маршруту на Border (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Vlan1021` привʼязаний до `Corp_VN` (`LISP Instance-ID 4099`), має ідентичний Anycast IP `10.20.10.1/22` і віртуальний MAC на всіх Edge-вузлах, ретранслює DHCP-запити з Option 82/giaddr на `192.0.2.50`, а Border акуратно анонсує агрегований пул `/22` вгору.',
      troubleshooting: [
        {
          symptom: 'Клієнти отримують DHCP OFFER нестабільно або не можуть оновити оренду після роумінгу на новий комутатор Edge',
          causes: [
            'Сервер DHCP (`192.0.2.50`) не має зворотного маршруту до `Loopback0` Edge або підмережі IP-пулу VN через Border.',
            'Неправильно налаштовано Option 82 / `ip dhcp relay` Link Selection / Server Override між Edge SVI та Shared Services VRF.'
          ],
          resolution: [
            'Перевірте, що Border анонсує префікс пулу VN до маршрутизатора Shared Services / DHCP і що зворотний маршрут указує на Border.',
            'Захопіть DHCP Discover/Offer на Edge (`monitor capture`) та підтвердьте, що `giaddr` і підопції relay (`Option 82` sub-option 5 / 11) відповідають вимогам Cisco SD-Access.'
          ]
        },
        {
          symptom: 'Два комутатори Edge фіксують попередження про дублювання IP або петлі трафіку всередині одного Anycast SVI',
          causes: [
            'Нефабричний комутатор випадково зʼєднав мостом порти доступу двох різних Edge, обʼєднавши однакові Anycast vMAC на рівні L2.',
            'Ручна правка CLI змінила віртуальний MAC або IP на одному Edge, створивши дрейф від намірів Catalyst Center.'
          ],
          resolution: [
            'Відстежте флапи MAC / сповіщення STP BPDUGuard, щоб негайно прибрати випадковий L2-кабель-міст.',
            'Ніколи не редагуйте IP/vMAC Anycast SVI вручну; запустіть Compliance Check у Catalyst Center і усуньте дрейф до шаблону.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому досвідчені архітектори SD-Access створюють лише 3–6 Virtual Networks замість 30+ VN на кампус?',
          a: 'B1-B2: Менша кількість VN робить маршрутизацію, фаєрволи й комутатори значно простішими та надійнішими в експлуатації. Детальніше рівня Senior: кожна VN відображається 1:1 на VRF, LISP Instance-ID, VXLAN VNID, BGP-пір/VRF-Lite сабінтерфейс на Border та зону фаєрвола. 30 VN різко ускладнюють BGP/фаєрвол і споживають TCAM. Використовуйте VN виключно для жорсткої L3-ізоляції (Corp, IoT, Guest, OT), а SGT — для гранулярних правил за ролями всередині кожної VN.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Anycast Gateway у SD-Access обходиться без HSRP або VRRP на кожному комутаторі?',
          a: 'B1-B2: Кожен комутатор Edge локально має одну й ту саму IP-адресу шлюзу та віртуальний MAC, тому не потрібно обирати active/standby маршрутизатор. Детальніше рівня Senior: оскільки всі Edge термінують однаковий SVI IP/vMAC без L2-аплінків між шафами, кожен комутатор сам відповідає на локальні ARP-запити до шлюзу та миттєво маршрутизує або інкапсулює пакет у VXLAN — прибираючи FHRP hello, таймери перемикання і тромбонінг.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке призначення `INFRA_VN` і чому туди ніколи не можна поміщати корпоративних користувачів?',
          a: 'B1-B2: `INFRA_VN` зарезервована для інфраструктурних пристроїв фабрики, як-от Access Points, а не для звичайних користувачів. Детальніше рівня Senior: розміщення AP і Extended Nodes у `INFRA_VN` зберігає доступність CAPWAP/керування через глобальну таблицю маршрутизації поряд із Catalyst Center і WLC — ізолюючи користувацький broadcast/атаки в окремих VN, щоб інфраструктура працювала навіть при збої політики користувацької VN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому DHCP Option 82 (зокрема Link Selection / Sub-option 5) є критичною для Anycast Gateway?',
          a: 'B1-B2: Оскільки одна й та сама IP-адреса шлюзу існує на багатьох комутаторах, сервер DHCP мусить знати, якому саме комутатору повернути відповідь. Детальніше рівня Senior: без Link Selection + Server ID Override відповідь DHCP-сервера на спільний Anycast IP (`10.20.10.1`) може через LISP/маршрутизацію потрапити на *неправильний* комутатор Edge! Підопції передають унікальний `Loopback0` RLOC потрібного Edge як ціль повернення, зберігаючи привʼязку до підмережі `10.20.10.0/22`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План непересічного розподілу VN та IP-пулів для кількох сайтів',
        objectives: [
          'Спроєктувати агрегований план IP-адресації для 4 VN у просторі RFC 1918',
          'Перевірити механіку ретрансляції Option 82 між двома Edge зі спільним пулом `/22`'
        ],
        steps: [
          'Наріжте непересічні глобальні пули всередині `10.20.0.0/16` для `Corp_VN`, `IoT_VN`, `Guest_VN` та `OT_VN` на 3 сайтах (HQ `/21`, Branch-A `/22`, Branch-B `/23`), окремо зарезервувавши `INFRA_VN`.',
          'Простежте пакет DHCP Discover від хоста на Edge-2 (`Loopback0 10.100.0.12`) у `Corp_VN` (`10.20.10.0/22`) до DHCP-сервера `192.0.2.50`, указавши `giaddr` і підопції Option 82.',
          'Визначте місце агрегації пулу `/22` на Border і наслідки конфлікту статичної IP-адреси зі шлюзом Anycast `.1`.'
        ]
      }
    },
    {
      title: 'Zasady projektowania Virtual Networks (VN), pul IP i Anycast Gateway',
      designBrief:
        'Zaprojektuj skalowalne Virtual Networks (VN) SD-Access, nienakładające się pule IP oraz Distributed Anycast Gateway, które minimalizują rozrost podsieci, chronią skalowanie DHCP/ARP i zapobiegają pułapkom re-adresacji w Catalyst Center.',
      overview:
        'W Cisco SD-Access **Virtual Network (VN)** jest odizolowaną instancją routingu Layer 3 (mapowaną 1:1 na **VRF**, 24-bitowy **VXLAN VNID** oraz LISP Instance-ID). Wewnątrz każdej VN Catalyst Center tworzy **IP Pools**, realizowane jako **Anycast Gateway SVI** — identyczne IP i wirtualny MAC zaprogramowane na każdym przełączniku Edge w Fabric Site, co pozwala endpointom na bezszwowy roaming bez zmiany podsieci.',
      keyConcepts: [
        {
          term: 'Dyscyplina wymiarowania VN (trzymaj liczbę VN na minimum!)',
          detail: 'Każda VN mnoży tabele routingu, sesje BGP na Borderze, podinterfejsy/VRF na firewallu i obciążenie TCAM. Dobra praktyka: wdróż **tylko kilka makro-VN** (np. `Campus_VN`, `IoT_VN`, `Guest_VN`, `OT_VN` oraz zarezerwowaną `INFRA_VN`), a separację ról wewnątrz każdej VN realizuj za pomocą **SGT**.'
        },
        {
          term: 'Specjalna `INFRA_VN` (Global / blisko Underlay)',
          detail: '`INFRA_VN` utrzymuje interfejsy zarządzające Fabric **AP** i Extended Nodes — mapuje się na globalną tablicę routingu / underlay (w nowoczesnych projektach), dzięki czemu AP pewnie osiągają Catalyst Center i WLC bez rekurencyjnych zależności overlay.'
        },
        {
          term: 'Mechanika Anycast Gateway',
          detail: 'Każdy węzeł Fabric Edge dzieli dokładnie ten sam adres IP bramy (np. `10.20.10.1/22`) i **wirtualny MAC** (np. `0000.0c9f.fxxx` lub MAC z konfiguracji fabricu). Gdy host wyśle ARP o `10.20.10.1`, **lokalny** Edge odpowiada natychmiast i trasuje pakiety bezpośrednio — eliminując ruch FHRP (HSRP/VRRP) i tromboning.'
        }
      ],
      architectureDetails: [
        {
          title: 'Strategia doboru rozmiaru pul IP i masek podsieci',
          detail: 'Unikaj tworzenia dziesiątek małych pul `/26` czy `/24` na szafę. Zamiast tego rezerwuj ciągłe, **nienakładające się** pule `/21` lub `/22` na poziomie Global, dziel na potomne `/22` lub `/23` dla Fabric Site/budynku i zostaw Layer-2 flooding **WYŁĄCZONY** domyślnie, chyba że starsze aplikacje OT/mDNS udowodnią konieczność broadcastu L2.'
        },
        {
          title: 'Dlaczego statyczna brama + roaming Wi-Fi wymagają spójnego nazewnictwa',
          detail: 'Klienci przewodowi i bezprzewodowi korzystający z **tej samej** nazwy IP Pool muszą pozostawać w obrębie tej samej VN i Fabric Site; rozdzielenie Wi-Fi na osobne SSID przypisane do różnych pul IP przerywa ciągłość sesji L2/L3. Zweryfikuj też czasy dzierżawy DHCP (`4–8 godz.` korporacyjne, `1–2 godz.` gościnne), aby uniknąć wyczerpania puli w gęstych budynkach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'NIE dopuszczaj do nakładania się bloków CIDR między VN, chyba że na każdym Borderze działa ścisły NAT/firewall — kolizja adresacji psuje Shared Services i myli korelację ISE/SIEM. Zarezerwuj też `.1`–`.10` lub trzymaj się domyślnego przydziału bramy Catalyst Center przed oddaniem puli klientom; zmiana działającego prefiksu wymusza pełne przeadresowanie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zawsze pilotażuj **nowy** IP Pool / mapowanie VLAN na testowej grupie portów Edge przed migracją produkcyjnych SSID lub szablonów dostępu. W razie błędów DHCP relay lub routingu przenieś endpointy z powrotem do starej puli/VLAN przez zmianę profilu autoryzacji ISE + CoA, zachowując starą pulę do migracji 100% klientów.'
        }
      ],
      cliTitles: [
        'Sprawdzenie Anycast Gateway SVI, VRF/VN i LISP Instance-ID (Simulated evidence)',
        'Weryfikacja DHCP Relay Option 82 i ścieżki powrotnej na Borderze (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Vlan1021` jest powiązany z `Corp_VN` (`LISP Instance-ID 4099`), posiada identyczny Anycast IP `10.20.10.1/22` i wirtualny MAC na wszystkich węzłach Edge, przekazuje DHCP z Option 82/giaddr do `192.0.2.50`, a Border czysto sumaryzuje `/22` w górę sieci.',
      troubleshooting: [
        {
          symptom: 'Klienci otrzymują DHCP OFFER nieregularnie lub tracą odnowienie po roamingu na nowy przełącznik Edge',
          causes: [
            'Serwer DHCP (`192.0.2.50`) nie ma trasy powrotnej do `Loopback0` Edge lub puli IP VN przez Border.',
            'Błędnie skonfigurowane Option 82 / `ip dhcp relay` Link Selection / Server Override między Edge SVI a Shared Services VRF.'
          ],
          resolution: [
            'Zweryfikuj, czy Border rozgłasza prefiks puli VN do routera Shared Services / DHCP i czy trasa powrotna wskazuje na Border.',
            'Przechwyć DHCP Discover/Offer na Edge (`monitor capture`), potwierdzając zgodność `giaddr` i podopcji relay (`Option 82` sub-option 5 / 11) z wymogami Cisco SD-Access.'
          ]
        },
        {
          symptom: 'Dwa przełączniki Edge raportują ostrzeżenia o duplikacie IP lub pętle ruchu w jednym Anycast SVI',
          causes: [
            'Niefabricowy przełącznik przypadkowo zmostkował porty dostępowe dwóch różnych Edge, łącząc identyczne Anycast vMAC w L2.',
            'Ręczna edycja CLI zmieniła wirtualny MAC lub IP na jednym Edge, wywołując dryf względem intencji Catalyst Center.'
          ],
          resolution: [
            'Namierz flapy MAC / alarmy STP BPDUGuard i natychmiast usuń niepożądany kabel mostkujący L2.',
            'Nigdy nie edytuj ręcznie IP/vMAC Anycast SVI; uruchom Compliance Check w Catalyst Center i przywróć zgodność z szablonem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego doświadczeni architekci SD-Access tworzą tylko 3–6 Virtual Networks zamiast 30+ VN na kampus?',
          a: 'B1-B2: Mniejsza liczba VN czyni routing, firewalle i przełączniki znacznie prostszymi i szybszymi w utrzymaniu. Szczegóły poziomu Senior: każda VN mapuje się 1:1 na VRF, LISP Instance-ID, VXLAN VNID, peering BGP/podinterfejs VRF-Lite na Borderze oraz strefę firewalla. Tworzenie 30 VN gwałtownie zwiększa złożoność BGP/firewalla i zużycie TCAM. Używaj VN wyłącznie do twardej izolacji L3 (Corp, IoT, Guest, OT), a SGT do precyzyjnych reguł ról wewnątrz każdej VN.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób Anycast Gateway w SD-Access unika stosowania HSRP lub VRRP na każdym przełączniku?',
          a: 'B1-B2: Każdy przełącznik Edge współdzieli lokalnie ten sam adres IP bramy i wirtualny MAC, więc żaden nie musi wybierać routera active/standby. Szczegóły poziomu Senior: ponieważ wszystkie węzły Edge terminują identyczny SVI IP/vMAC bez łączy L2 między szafami, każdy przełącznik odpowiada bezpośrednio na lokalne ARP o bramę domyślną i natychmiast trasuje lub enkapsuluje pakiet w VXLAN — eliminując hello FHRP, timery failover i tromboning.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest cel `INFRA_VN` i dlaczego nie wolno umieszczać w niej użytkowników korporacyjnych?',
          a: 'B1-B2: `INFRA_VN` jest zarezerwowana dla urządzeń infrastruktury fabricu, takich jak Access Points, a nie dla zwykłych użytkowników. Szczegóły poziomu Senior: umieszczenie AP i Extended Nodes w `INFRA_VN` utrzymuje dostępność sterowania/CAPWAP przez globalną tablicę routingu obok Catalyst Center i WLC — izolując broadcast/ataki użytkowników w dedykowanych VN, podczas gdy infrastruktura działa nawet przy awarii polityki użytkownika.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego DHCP Option 82 (zwłaszcza Link Selection / Sub-option 5) jest kluczowa przy Anycast Gateway?',
          a: 'B1-B2: Ponieważ ten sam adres IP bramy istnieje na wielu przełącznikach, serwer DHCP musi wiedzieć, do którego dokładnie przełącznika odesłać odpowiedź. Szczegóły poziomu Senior: bez Link Selection + Server ID Override odpowiedź DHCP na współdzielone Anycast IP (`10.20.10.1`) może trafić przez LISP/routing na *błędny* przełącznik Edge! Podopcje przenoszą unikalny `Loopback0` RLOC właściwego Edge jako cel powrotu, zachowując powiązanie z podsiecią `10.20.10.0/22`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan nienakładającego się przydziału VN i pul IP multi-site',
        objectives: [
          'Zaprojektować sumaryzowany plan adresacji IP dla 4 VN w przestrzeni RFC 1918',
          'Prześledzić mechanizm relay Option 82 między dwoma Edge dzielącymi jedną pulę `/22`'
        ],
        steps: [
          'Wytnij nienakładające się pule globalne wewnątrz `10.20.0.0/16` dla `Corp_VN`, `IoT_VN`, `Guest_VN` i `OT_VN` dla 3 lokalizacji (HQ `/21`, Branch-A `/22`, Branch-B `/23`), rezerwując osobno `INFRA_VN`.',
          'Prześledź pakiet DHCP Discover od hosta na Edge-2 (`Loopback0 10.100.0.12`) w `Corp_VN` (`10.20.10.0/22`) do serwera DHCP `192.0.2.50`, wskazując `giaddr` i podopcje Option 82.',
          'Wskaż miejsce sumaryzacji puli `/22` na Borderze oraz konsekwencje konfliktu statycznego IP z bramą Anycast `.1`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. sda5c4-arch-macro-micro-seg
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-macro-micro-seg',
    {
      title: 'Архітектура макросегментації (VRF/VN) проти мікросегментації (SGT/SGACL)',
      designBrief:
        'Поєднайте макросегментацію VRF/VN та мікросегментацію TrustSec SGT/SGACL у цілісну кампусну архітектуру Zero Trust без роздування кількості VRF на фаєрволі або вичерпання TCAM SGACL на комутаторах.',
      overview:
        'Ефективна безпека SD-Access поєднує **два взаємодоповнювальні механізми**: **макросегментація** розділяє основні зони довіри на незалежні Layer-3 **Virtual Networks (VN / VRF)**, які взагалі не можуть спілкуватися без явної маршрутизації через фаєрвол або політику Extranet. **Мікросегментація** працює **всередині** кожної VN за допомогою **16-бітних Security Group Tags (SGT)** у заголовку **VXLAN-GPO**, які застосовуються апаратними **SGACL** на **вихідному** комутаторі Edge/Border.',
      keyConcepts: [
        {
          term: 'Макросегментація = жорстка L3-ізоляція (VNID / VRF)',
          detail: 'Приклади: `Corp_VN`, `Guest_VN`, `OT_VN`, `PCI_VN`. Жоден пакет не перетинає межу між двома VN всередині фабрики без виходу через **зовнішній фаєрвол** (рекомендовано для комплаєнсу / stateful-інспекції) або контрольований Extranet/Shared-Services leaking.'
        },
        {
          term: 'Мікросегментація = stateless-правила за ролями (SGT / SGACL)',
          detail: 'Приклади всередині `Corp_VN`: `Employees (SGT 10)`, `Contractors (SGT 11)`, `VoIP_Phones (SGT 20)`, `Printers (SGT 30)`. ASIC комутаторів застосовують **вихідні SGACL** (`Source SGT -> Destination SGT`) через тег **VXLAN-GPO** — усуваючи хаос IP-ACL під час роумінгу користувачів.'
        },
        {
          term: 'Правило вихідного контролю (класичний TrustSec)',
          detail: 'Щоб не сповільнювати вхідні ASIC, Cisco SD-Access класифікує та **тегує** трафік на вході (`Edge-1`), переносить `SGT` через фабрику у VXLAN-GPO UDP 4789 і **перевіряє** матрицю SGACL на **виході** (`Edge-2` або `Border`), де SGT призначення відомий локально (якщо тег призначення ще не вивчено через CP/SXP для вхідної оптимізації).'
        }
      ],
      architectureDetails: [
        {
          title: 'Де stateful-інспекція все ще перевершує SGACL',
          detail: 'SGACL — це **stateless апаратні L3/L4-фільтри** (permit TCP/443, deny SMB/445); вони **НЕ** виконують глибоку інспекцію пакетів (DPI), розшифрування TLS, IDS/IPS або визначення додатків (`app-id`). Завжди спрямовуйте **між-VN** потоки (`Guest -> Corp`, `IoT -> DC`, `OT -> IT`) через NGFW (`PAN-OS` / `FTD`), який нативно споживає SGT через SXP/pxGrid/Inline CMD.'
        },
        {
          title: 'Як уникнути вибухового росту матриці SGACL',
          detail: 'Матриця зі 100 SGT утворює `10 000` теоретичних комірок! Тримайте кількість SGT дисциплінованою (`15–40` ключових бізнес-ролей), спирайтеся на **правило за замовчуванням** (`Permit IP` на етапі моніторингу, свідомий перехід до `Deny IP` для ризикових IoT/OT пар) і групуйте однотипні пристрої під спільними SGT замість створення окремого тега для кожного відділу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Вмикання `Deny` SGACL у живому кампусі **до** перевірки `cts role-based counters` у режимі **Monitor/Permit-with-Log** непомітно ламає черги друку, сигналізацію VoIP, AD Kerberos та агенти патчингу. Завжди запускайте SGACL спершу в **режимі спостереження**, аналізуйте лічильники ISE/Syslog і перемикайте комірки на `Deny` поетапно.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'У разі непередбачуваного блокування після оновлення матриці TrustSec з ISE/Catalyst Center негайно поверніть проблемну комірку `(src-SGT, dst-SGT)` у **`Permit IP`** і запустіть CoA/оновлення політик (`cts refresh policy`) — сервіс відновлюється за секунди без вимкнення 802.1X чи демонтажу VN.'
        }
      ],
      cliTitles: [
        'Інспекція застосування SGT у VXLAN-GPO та лічильників SGACL (Simulated evidence)',
        'Перевірка поширення SGT на Border (CMD / SXP) до зовнішнього фаєрвола (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cts role-based permissions from 11 to 10` показує завантажений контракт ISE SGACL (`DENY_SMB_ALLOW_HTTPS`) у стані `Active`; `show cts role-based counters` коректно збільшує `SW/HW Permit` та `HW Deny`; `show cts interface` на Border підтверджує inline CMD `SGT propagate: Enabled` у бік фаєрвола.',
      comparisonTable: {
        title: 'Макросегментація (VN) проти мікросегментації (SGT) проти інспекції NGFW',
        headers: ['Параметр', 'Макро (VN / VRF)', 'Мікро (SGT / SGACL)', 'Зовнішній NGFW (PAN-OS / FTD)'],
        rows: [
          ['Механізм ізоляції', '24-бітний VXLAN VNID / окремий RIB', '16-бітний SGT + stateless SGACL', 'Stateful-сесія + App-ID + IPS'],
          ['Місце застосування', 'L3-розділення по всій фабриці', 'Вихідний Edge / Border ASIC', 'Пара фаєрволів біля Border'],
          ['Найкраще застосування', 'Corp vs Guest vs IoT vs OT', 'Підрядники vs персонал vs принтери', 'Між-VN, Інтернет, PCI, DPI'],
          ['Оптимальний масштаб', '3–10 VN на кампус', '15–40 SGT (сфокусована матриця)', 'Увесь міжзонний stateful-трафік']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Принтер (`SGT 30`) стає недоступним для `Employees (SGT 10)` одразу після пушу нової зміни в матриці TrustSec',
          causes: [
            'Відсутній ACE дозволу TCP/9100 або UDP/161 у SGACL, призначеному комірці `(10 -> 30)`.',
            'Застарілий PAC / environment data не дозволив комутатору завантажити оновлений SGACL з ISE PSN.'
          ],
          resolution: [
            'Виконайте `show cts role-based permissions from 10 to 30` і `show cts role-based counters` на вихідному Edge, до якого підключено принтер.',
            'Перевірте `show cts environment-data` і виконайте `cts refresh policy` після виправлення комірки SGACL в ISE.'
          ]
        },
        {
          symptom: 'Трафік виходить із Fabric Border на фаєрвол, але журнали фаєрвола показують SGT = `0 (Unknown)`',
          causes: [
            'Хендоф Border використовує чистий VRF-Lite без inline CMD (`cts manual`) або обміну SXP/pxGrid.',
            'Проміжний L2-комутатор або непідтримуваний трансивер зрізає CMD EtherType `0x8909` перед фаєрволом.'
          ],
          resolution: [
            'Перевірте, що `show cts interface <handoff-if>` підтверджує inline tagging `ON` (і підтримку CMD піром), або впровадьте SXP/ISE pxGrid між ISE та NGFW.',
            'Перевірте, що наскрізний MTU враховує заголовок CMD (+8 байтів) на не-VXLAN лінках.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому фундаментальна різниця між макросегментацією та мікросегментацією в Cisco SD-Access?',
          a: 'B1-B2: Макросегментація розміщує великі групи у повністю окремих віртуальних мережах (VN), а мікросегментація керує тим, хто з ким спілкується *всередині* однієї мережі через теги (SGT). Детальніше рівня Senior: VN відображаються 1:1 на VRF і 24-бітні VXLAN VNID для суворої L3-ізоляції (перетин лише через зовнішній фаєрвол). SGT переносить 16-бітний тег ідентичності у VXLAN-GPO, дозволяючи ASIC застосовувати stateless SGACL між ролями без нарізання окремих підмереж.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SD-Access переносить SGT усередині VXLAN-GPO через underlay замість перевірки ACL лише на вхідному комутаторі?',
          a: 'B1-B2: Тому що вхідний комутатор часто не знає тега ролі отримувача до пересилання пакета. Детальніше рівня Senior: вбудований VXLAN-GPO зберігає SGT джерела через будь-які проміжні вузли Intermediate, доки кадр не досягне **вихідного** Edge/Border, який уже знає SGT локального отримувача й апаратно застосовує точний `(src-SGT -> dst-SGT)` SGACL без запитів до кожного зіставлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли НЕ можна покладатися лише на SGACL, а натомість треба спрямовувати трафік через Next-Gen Firewall?',
          a: 'B1-B2: Завжди, коли потрібна stateful-інспекція, глибокий аналіз пакетів, запобігання загрозам або комплаєнс-журналювання між зонами довіри. Детальніше рівня Senior: SGACL комутаторів — це stateless TCAM-фільтри L3/L4; вони не аналізують TLS-пейлоад, не перевіряють App-ID, не блокують експлойти IPS і не контролюють stateful зворотний шлях для асиметричного між-VN трафіку. Усі потоки між VN і критичні зони (OT/PCI/Guest) спрямовуйте через NGFW.',
          difficulty: 'Principal'
        },
        {
          q: 'Як безпечно впровадити `Deny` SGACL у brownfield-кампусі, не порушивши бізнес-додатки?',
          a: 'B1-B2: Почніть із режиму спостереження, спершу вивчіть реальні логи трафіку й переводьте правила на блокування малими хвилями. Детальніше рівня Senior: увімкніть класифікацію SGT і `Permit IP` із телеметрією NetFlow/Stealthwatch/Catalyst Center (обережно з логуванням в ASIC, щоб не викликати штормів CPU!) на 2–4 тижні, додайте у білий список виявлені залежності (AD, патчинг, принтери), а потім поетапно перемикайте обрані комірки на `Deny` у контрольованих вікнах змін із миттєвим відкатом до `Permit IP`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування кампусної матриці Zero Trust (4 VN × 8 SGT)',
        objectives: [
          'Чітко розділити межі макро-VN і мікроконтроль SGT',
          'Розробити поетапний план переходу від моніторингу до примусового застосування з мінімальним ризиком простою'
        ],
        steps: [
          'Розподіліть 8 ролей (`Exec`, `Staff`, `Contractor`, `VoIP`, `Printer`, `HVAC_BMS`, `Camera`, `Guest`) по мінімально необхідних VN (`Corp_VN`, `IoT_VN`, `Guest_VN`).',
          'Складіть лаконічні правила SGACL для `(Contractor -> Staff)`, `(Staff -> Printer)` і `(Camera -> HVAC_BMS)`, зазначивши, які потоки ОБОВʼЯЗКОВО мають проходити через зовнішній NGFW.',
          'Підготуйте картку відкату з посиланням на `show cts role-based permissions` і `cts refresh policy`.'
        ]
      }
    },
    {
      title: 'Architektura makrosegmentacji (VRF/VN) vs mikrosegmentacji (SGT/SGACL)',
      designBrief:
        'Połącz makrosegmentację VRF/VN oraz mikrosegmentację TrustSec SGT/SGACL w spójną kampusową architekturę Zero Trust bez rozdmuchiwania liczby VRF na firewallu ani wyczerpania TCAM SGACL na przełącznikach.',
      overview:
        'Skuteczne bezpieczeństwo SD-Access łączy **dwa uzupełniające się mechanizmy**: **makrosegmentacja** rozdziela główne strefy zaufania na niezależne Layer-3 **Virtual Networks (VN / VRF)**, które nie komunikują się w ogóle bez jawnego routingu przez firewall lub polityki Extranet. **Mikrosegmentacja** działa **wewnątrz** każdej VN za pomocą **16-bitowych Security Group Tags (SGT)** przenoszonych w nagłówku **VXLAN-GPO** i egzekwowanych sprzętowo przez **SGACL** na **wyjściowym** przełączniku Edge/Border.',
      keyConcepts: [
        {
          term: 'Makrosegmentacja = twarda izolacja L3 (VNID / VRF)',
          detail: 'Przykłady: `Corp_VN`, `Guest_VN`, `OT_VN`, `PCI_VN`. Żaden pakiet nie przekracza granicy między dwiema VN wewnątrz fabricu bez przejścia przez **zewnętrzny firewall** (zalecane dla zgodności i inspekcji stanowej) lub kontrolowany Extranet/Shared-Services leaking.'
        },
        {
          term: 'Mikrosegmentacja = bezstanowe reguły ról (SGT / SGACL)',
          detail: 'Przykłady wewnątrz `Corp_VN`: `Employees (SGT 10)`, `Contractors (SGT 11)`, `VoIP_Phones (SGT 20)`, `Printers (SGT 30)`. Układy ASIC egzekwują **wyjściowe SGACL** (`Source SGT -> Destination SGT`) na podstawie tagu **VXLAN-GPO** — eliminując zmienność ACL IP przy roamingu użytkowników.'
        },
        {
          term: 'Reguła egzekwowania na wyjściu (klasyczny TrustSec)',
          detail: 'Aby utrzymać szybkość wejściowych ASIC, Cisco SD-Access klasyfikuje i **taguje** na wejściu (`Edge-1`), przenosi `SGT` przez fabric w VXLAN-GPO UDP 4789 i **egzekwuje** macierz SGACL na **wyjściu** (`Edge-2` lub `Border`), gdzie SGT celu jest znany lokalnie (chyba że tag celu poznano wcześniej przez CP/SXP dla optymalizacji ingress).'
        }
      ],
      architectureDetails: [
        {
          title: 'Gdzie inspekcja stanowa nadal wygrywa ze SGACL',
          detail: 'SGACL to **bezstanowe sprzętowe filtry L3/L4** (permit TCP/443, deny SMB/445) — **NIE** wykonują głębokiej inspekcji pakietów (DPI), deszyfrowania TLS, IDS/IPS ani rozpoznawania aplikacji (`app-id`). Zawsze kieruj przepływy **między VN** (`Guest -> Corp`, `IoT -> DC`, `OT -> IT`) przez NGFW (`PAN-OS` / `FTD`) natywnie obsługujący SGT przez SXP/pxGrid/Inline CMD.'
        },
        {
          title: 'Unikanie eksplozji macierzy SGACL',
          detail: 'Macierz 100 SGT daje `10 000` teoretycznych komórek! Utrzymuj liczbę SGT w ryzach (`15–40` głównych ról biznesowych), opieraj się na **domyślnej regule catch-all** (`Permit IP` w fazie monitorowania, świadome przejście na `Deny IP` dla ryzykownych par IoT/OT) i grupuj podobne urządzenia pod wspólnymi tagami zamiast tworzyć tag per dział.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Włączenie `Deny` SGACL w żywym kampusie **przed** walidacją `cts role-based counters` w trybie **Monitor/Permit-with-Log** po cichu psuje kolejki wydruku, sygnalizację VoIP, AD Kerberos oraz agenty łatek. Zawsze uruchamiaj SGACL najpierw w **trybie monitorowania**, analizuj liczniki ISE/Syslog i przestawiaj komórki na `Deny` falami.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'W razie nieoczekiwanej blokady po wdrożeniu aktualizacji macierzy TrustSec z ISE/Catalyst Center natychmiast przestaw problematyczną komórkę `(src-SGT, dst-SGT)` z powrotem na **`Permit IP`** i wywołaj CoA/odświeżenie polityki (`cts refresh policy`) — przywracając usługę w sekundy bez wyłączania 802.1X ani rozbijania VN.'
        }
      ],
      cliTitles: [
        'Inspekcja egzekwowania SGT w VXLAN-GPO i liczników SGACL (Simulated evidence)',
        'Weryfikacja propagacji SGT na Border (CMD / SXP) do zewnętrznego firewalla (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show cts role-based permissions from 11 to 10` pokazuje pobrany kontrakt ISE SGACL (`DENY_SMB_ALLOW_HTTPS`) w stanie `Active`; `show cts role-based counters` czysto zwiększa trafienia `SW/HW Permit` i `HW Deny`; `show cts interface` na Borderze potwierdza inline CMD `SGT propagate: Enabled` w kierunku firewalla.',
      comparisonTable: {
        title: 'Makrosegmentacja (VN) vs mikrosegmentacja (SGT) vs inspekcja NGFW',
        headers: ['Atrybut', 'Makro (VN / VRF)', 'Mikro (SGT / SGACL)', 'Zewnętrzny NGFW (PAN-OS / FTD)'],
        rows: [
          ['Mechanizm izolacji', '24-bitowy VXLAN VNID / osobny RIB', '16-bitowy SGT + bezstanowy SGACL', 'Sesja stanowa + App-ID + IPS'],
          ['Miejsce egzekwowania', 'Separacja L3 w całym fabricu', 'Wyjściowy Edge / Border ASIC', 'Para firewalli przy Borderze'],
          ['Najlepsze zastosowanie', 'Corp vs Guest vs IoT vs OT', 'Kontraktorzy vs pracownicy vs drukarki', 'Między-VN, Internet, PCI, DPI'],
          ['Optymalna skala', '3–10 VN na kampus', '15–40 SGT (skupiona macierz)', 'Cały ruch stanowy między strefami']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Drukarka (`SGT 30`) staje się niedostępna dla `Employees (SGT 10)` natychmiast po wdrożeniu zmiany w macierzy TrustSec',
          causes: [
            'Brak wpisu ACE zezwalającego na TCP/9100 lub UDP/161 w SGACL przypisanym do komórki `(10 -> 30)`.',
            'Nieaktualny PAC / environment data uniemożliwił pobranie nowego SGACL z ISE PSN.'
          ],
          resolution: [
            'Uruchom `show cts role-based permissions from 10 to 30` oraz `show cts role-based counters` na wyjściowym Edge obsługującym drukarkę.',
            'Sprawdź `show cts environment-data` i wymuś `cts refresh policy` po poprawieniu komórki SGACL w ISE.'
          ]
        },
        {
          symptom: 'Ruch opuszcza Fabric Border do firewalla, lecz logi firewalla pokazują SGT = `0 (Unknown)`',
          causes: [
            'Handoff Bordera korzysta ze zwykłego trasowanego VRF-Lite bez inline CMD (`cts manual`) ani współdzielenia SXP/pxGrid.',
            'Pośredni przełącznik L2 lub nieobsługiwany transceiver usuwa CMD EtherType `0x8909` przed dotarciem do firewalla.'
          ],
          resolution: [
            'Zweryfikuj, że `show cts interface <handoff-if>` potwierdza inline tagging `ON` (i wsparcie CMD u sąsiada), albo wdróż integrację SXP/ISE pxGrid z NGFW.',
            'Potwierdź, że końcowe MTU uwzględnia nagłówek CMD (+8 bajtów) na łączach nie-VXLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica między makrosegmentacją a mikrosegmentacją w Cisco SD-Access?',
          a: 'B1-B2: Makrosegmentacja umieszcza główne grupy w całkowicie oddzielnych sieciach wirtualnych (VN), a mikrosegmentacja kontroluje komunikację *wewnątrz* jednej sieci za pomocą tagów (SGT). Szczegóły poziomu Senior: VN mapują się 1:1 na VRF i 24-bitowe VXLAN VNID dla ścisłej izolacji L3 (przejście wymaga zewnętrznego firewalla). SGT przenosi 16-bitowy tag tożsamości w nagłówku VXLAN-GPO, więc układy ASIC egzekwują bezstanowe SGACL między rolami bez dzielenia sieci na osobne podsieci.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego SD-Access przenosi SGT w nagłówku VXLAN-GPO przez underlay zamiast stosować ACL wyłącznie na przełączniku wejściowym?',
          a: 'B1-B2: Ponieważ przełącznik wejściowy często nie zna tagu roli odbiorcy przed wysłaniem pakietu. Szczegóły poziomu Senior: inline VXLAN-GPO zachowuje źródłowy SGT przez wszystkie węzły pośrednie Intermediate, aż ramka dotrze do **wyjściowego** Edge/Border, który zna już SGT lokalnie podpiętego celu i sprzętowo egzekwuje dokładny `(src-SGT -> dst-SGT)` SGACL bez odpytywania każdego mapowania celu.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy NIE należy polegać wyłącznie na SGACL, lecz kierować ruch przez Next-Gen Firewall?',
          a: 'B1-B2: Zawsze, gdy potrzebna jest inspekcja stanowa, głęboka analiza pakietów, ochrona przed zagrożeniami lub logowanie zgodności między strefami zaufania. Szczegóły poziomu Senior: SGACL na przełącznikach to bezstanowe filtry TCAM L3/L4 — nie sprawdzają zawartości TLS, nie weryfikują App-ID, nie blokują exploitów IPS i nie kontrolują stanowej ścieżki powrotnej dla asymetrycznego ruchu między VN. Cały ruch inter-VN oraz wrażliwe strefy (OT/PCI/Guest) kieruj przez NGFW.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak bezpiecznie wdrożyć `Deny` SGACL w kampusie brownfield bez przerywania działania aplikacji biznesowych?',
          a: 'B1-B2: Zacznij od trybu obserwacji, sprawdź logi rzeczywistego ruchu i przełączaj reguły na blokowanie małymi falami. Szczegóły poziomu Senior: wdróż klasyfikację SGT i `Permit IP` z telemetrią NetFlow/Stealthwatch/Catalyst Center (uważaj na logowanie w ASIC, by nie wywołać skoków CPU!) na 2–4 tygodnie, dodaj odkryte zależności (AD, patching, drukarki) do wyjątków, a następnie przestawiaj wybrane komórki na `Deny` w kontrolowanych oknach z natychmiastowym rollbackiem do `Permit IP`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt macierzy Zero Trust dla kampusu (4 VN × 8 SGT)',
        objectives: [
          'Czysto rozdzielić granice makro-VN od mikrokontroli SGT',
          'Zaplanować etapowe przejście od monitorowania do egzekwowania minimalizujące ryzyko przestoju'
        ],
        steps: [
          'Przypisz 8 ról (`Exec`, `Staff`, `Contractor`, `VoIP`, `Printer`, `HVAC_BMS`, `Camera`, `Guest`) do minimalnej niezbędnej liczby VN (`Corp_VN`, `IoT_VN`, `Guest_VN`).',
          'Zapisz zwięzłe reguły SGACL dla `(Contractor -> Staff)`, `(Staff -> Printer)` oraz `(Camera -> HVAC_BMS)`, zaznaczając, które przepływy MUSZĄ przejść przez zewnętrzny NGFW.',
          'Przygotuj kartę rollbacku odwołującą się do `show cts role-based permissions` i `cts refresh policy`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. sda5c4-arch-sites-domains-transit
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-sites-domains-transit',
    {
      title: 'Ієрархія сайтів SD-Access, Fabric Domains і дизайн Multi-Site Transit',
      designBrief:
        'Коректно структуруйте ієрархію сайтів Catalyst Center, незалежні Fabric Sites та Fabric Domains, а також обирайте між SD-Access Transit та IP Transit (SD-WAN / MPLS / Dark Fiber) зі збереженням VN і SGT.',
      overview:
        'Масштабування Cisco SD-Access за межі однієї будівлі вимагає чіткого рішення: **де закінчується один Fabric Site і починається інший**. **Fabric Site** — це незалежний домен відмови IS-IS/LISP/CP (зазвичай один кампус або велика будівля); **Fabric Domain** обʼєднує кілька Fabric Sites зі спільними VN, SGT та **Transit**-фабрикою, яка зʼєднує їхні вузли Border.',
      keyConcepts: [
        {
          term: 'Ієрархія сайтів (Global → Area → Building → Floor)',
          detail: 'Catalyst Center використовує ієрархію мережі виключно для **спільних налаштувань** (NTP, DNS, AAA, Syslog, SNMP, IP-пули, облікові дані пристроїв) і групування Assurance. Розміщення будівель в одній Area **НЕ** обʼєднує їх автоматично в один Fabric Site.'
        },
        {
          term: 'Fabric Site = межа відмови та control plane',
          detail: 'Кожен Fabric Site має **власний** underlay IS-IS, **власний** LISP Control Plane (HTDB) та **власні** Edge/Border. Ніколи не розтягуйте один Fabric Site через WAN-канали з високою затримкою — втрати пакетів WAN руйнують реєстрації LISP, CAPWAP і underlay BFD.'
        },
        {
          term: 'SD-Access Transit проти IP Transit',
          detail: '**SD-Access Transit** наскрізно переносить нативний VXLAN-GPO + VNID + SGT через кампусне/міське темне волокно або високо-MTU IP за допомогою виділених вузлів **Transit Control Plane (TCP)**. **IP Transit** передає чистий BGP/VRF-Lite (з опційними inline CMD/SXP) у **MPLS, SD-WAN або класичний WAN** — обовʼязково, коли WAN не має MTU 9100 або містить не-Cisco маршрутизатори.'
        }
      ],
      architectureDetails: [
        {
          title: 'Роль Transit Control Plane (TCP) в SD-Access Transit',
          detail: 'У SD-Access Transit вузли Border сайтів A і B реєструють свої **агреговані IP-пули сайту** (НЕ окремі маршрути хостів `/32`!) у централізованій парі вузлів **Transit Control Plane (TCP)**. Коли Site A звертається до Site B, Border Site A запитує RLOC Border Site B у TCP і надсилає **VXLAN-GPO напряму**, зберігаючи і VN, і SGT без покрокового CMD/SXP.'
        },
        {
          title: 'Чому IP Transit домінує у глобальних корпоративних WAN',
          detail: 'SD-Access Transit потребує **наскрізної IP-досяжності між Loopback вузлів Border + Jumbo MTU (~1550+/9100)**, що рідко доступно на операторських каналах MPLS/broadband SD-WAN. **IP Transit** через BGP/VRF-Lite бездоганно підключається до Catalyst 8000 SD-WAN, операторського MPLS L3VPN чи NGFW на стандартному MTU `1500` байтів (передаючи SGT через SXP, pxGrid або підтримку SD-WAN SGT).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не зʼєднуйте два окремі Fabric Sites через несегментований L2 VLAN і не дозволяйте агрегації Transit Border перекриватися з локальним IP-пулом сайту. Неправильна досяжність Transit Control Plane або MTU < 1550 на міському темному волокні вибірково створює blackhole для великих TCP-сегментів, поки ICMP-пінги проходять.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'При підключенні нового Fabric Site до спільного Transit залишайте резервний шлях **старого WAN/IP Transit** активним із гіршим BGP AS-path / MED, доки міжсайтові пінги (`df-bit` розмір `1400`–`1500`+ через overlay) і лічильники SGT не пройдуть перевірку. Видаляйте старий резерв лише після 48+ годин стабільної телеметрії.'
        }
      ],
      cliTitles: [
        'Перевірка реєстрацій сайтів у SD-Access Transit Control Plane (TCP) (Simulated evidence)',
        'Перевірка багатосайтового хендофу IP Transit BGP/VRF-Lite (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): в SD-Access Transit вузол Transit Control Plane відстежує **агреговані префікси сайтів** (`/22`), а НЕ окремі кінцеві точки, і `ping ... size 1600 df-bit` між Border проходить без втрат. В IP Transit eBGP-піри для кожної VN (`Corp_VN`, `IoT_VN`) анонсують чисті агреговані префікси сайту без витоку хостових `/32` у WAN.',
      comparisonTable: {
        title: 'SD-Access Transit проти IP Transit (кампус/метро проти WAN)',
        headers: ['Критерій', 'SD-Access Transit', 'IP Transit (BGP / VRF-Lite)'],
        rows: [
          ['Інкапсуляція між сайтами', 'Нативний VXLAN-GPO (UDP 4789)', 'Стандартний IP (VRF-Lite / MPLS / SD-WAN)'],
          ['Вимога до MTU', 'Jumbo (>=1550 / 9100 реком.)', 'Працює стандартний 1500 байтів'],
          ['Збереження SGT', 'Нативне наскрізне у VXLAN-GPO', 'Потрібні CMD, SXP, pxGrid або SD-WAN SGT'],
          ['Control Plane', 'Пара Transit Control Plane (TCP)', 'BGP на кожну VN (стандартна маршрутизація)'],
          ['Найкраще застосування', 'Багатобудівельний кампус / темне волокно', 'Глобальний WAN, MPLS, Broadband SD-WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости Site-A пінгують принтери Site-B, але передача файлів SMB і сесії RDP зависають через SD-Access Transit',
          causes: [
            'Міський волоконний канал / операторський лінк між Border Site-A і Border Site-B пропускає лише 1500-байтні кадри, тихо відкидаючи інкапсульовані пакети VXLAN-GPO.',
            'Прапорець DF встановлено, а проміжний фаєрвол/маршрутизатор блокує повідомлення ICMP Fragmentation Needed.'
          ],
          resolution: [
            'Перевірте underlay-шлях між Border командою `ping <siteB-border-rloc> source loopback0 size 1550 df-bit` і `1600`.',
            'Збільште MTU міського транзиту до >=1600/9100 або перейдіть на **IP Transit** (без зовнішнього заголовка VXLAN) на цьому операторському каналі.'
          ]
        },
        {
          symptom: 'Міжсайтова маршрутизація зупиняється після додавання другого Border на Site-B з IP Transit',
          causes: [
            'На новому BGP-пірі Border відсутній сабінтерфейс хендофу VN або route-map блокує новий агрегований префікс `/22`.',
            'Асиметричний зворотний шлях: Site-B анонсує у WAN, тоді як фаєрвол Site-A відкидає stateful зворотний трафік.'
          ],
          resolution: [
            'Перевірте `show bgp vrf <VN> ipv4 unicast neighbors <peer> advertised-routes` і `received-routes` на **обох** Border.',
            'Узгодьте симетричні ваги маршрутизації (MED/AS-path), щоб прямий і зворотний потоки йшли через одну й ту саму пару фаєрволів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НЕ МОЖНА розтягувати один SD-Access Fabric Site через WAN із високою затримкою між двома містами?',
          a: 'B1-B2: Тому що всі комутатори одного Fabric Site тісно залежать від спільного underlay та Control Plane — затримка й втрати WAN ламають увесь сайт. Детальніше рівня Senior: один Fabric Site ділить плоский домен IS-IS, один кластер HTDB/LISP CP і жорсткі вимоги BFD/CAPWAP. Поділ міст на окремі Fabric Sites через Transit ізолює нестабільність WAN, зберігає субмілісекундні локальні запити CP і стримує локальний L2/broadcast.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку гранулярність префіксів зберігає Transit Control Plane (TCP) в SD-Access Transit?',
          a: 'B1-B2: Лише агреговані IP-підмережі сайтів — не кожну окрему IP-адресу ноутбука чи телефона. Детальніше рівня Senior: локальні CP сайту відстежують кожен `/32` і `/128` EID, тоді як Border реєструють у Transit Control Plane лише агреговані IP-пули (наприклад, `/22` або `/21`). Це мінімізує памʼять TCP і захищає віддалені сайти від штормів локального Wi-Fi роумінгу.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли архітектору слід обрати IP Transit замість SD-Access Transit?',
          a: 'B1-B2: Завжди, коли звʼязок між сайтами проходить через операторський WAN/MPLS/SD-WAN без jumbo-кадрів або належить іншому вендору. Детальніше рівня Senior: IP Transit передає чисті лінки BGP/VRF-Lite на кожну VN зі стандартним MTU 1500 байтів, легко інтегрується з фаєрволами Palo Alto/Fortinet і SD-WAN маршрутизаторами та виключає операторські MTU blackhole. SGT зберігається за потреби через inline CMD, SXP або метадані SD-WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим Site Hierarchy у Catalyst Center відрізняється від Fabric Domain?',
          a: 'B1-B2: Site Hierarchy організовує локації та спільні параметри; Fabric Domain визначає, які сайти зʼєднані спільною політикою фабрики. Детальніше рівня Senior: `Global -> Area -> Building -> Floor` задає успадкування телеметрії, AAA/NTP/DNS і IP-пулів. Fabric Site окреслює домен відмови IS-IS/LISP, а Fabric Domain обʼєднує кілька Fabric Sites зі спільними VN, SGT і Transit.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Архітектура багатосайтового кампусного й WAN-транзиту',
        objectives: [
          'Обрати SD-Access Transit проти IP Transit для змішаного темного волокна й глобального MPLS',
          'Перевірити чистоту BGP-агрегації на Border IP Transit'
        ],
        steps: [
          'Маючи HQ (3 будівлі на власному темному волокні 100G), Regional Office (100 Mbps MPLS) і 15 малих філій (broadband SD-WAN), визначте межі Fabric Sites і тип Transit для кожного каналу.',
          'Опишіть точне розміщення `Transit Control Plane` і поясніть, чому два автономні вузли TCP мають стояти в різних будівлях HQ.',
          'Запишіть точне правило prefix-list, що не допускає витоку хостових `/32` у MPLS IP Transit Border.'
        ]
      }
    },
    {
      title: 'Hierarchia lokalizacji SD-Access, Fabric Domains i projekt Multi-Site Transit',
      designBrief:
        'Prawidłowo ustrukturyzuj hierarchię lokalizacji Catalyst Center, niezależne Fabric Sites i Fabric Domains oraz wybierz między SD-Access Transit a IP Transit (SD-WAN / MPLS / Dark Fiber) z zachowaniem VN i SGT.',
      overview:
        'Skalowanie Cisco SD-Access poza jeden budynek wymaga decyzji, **gdzie kończy się jeden Fabric Site, a zaczyna kolejny**. **Fabric Site** jest niezależną domeną awarii IS-IS/LISP/CP (zwykle jeden kampus lub duży budynek); **Fabric Domain** grupuje wiele Fabric Sites współdzielących wspólne VN, SGT i sieć **Transit**, która łączy ich węzły Border.',
      keyConcepts: [
        {
          term: 'Hierarchia lokalizacji (Global → Area → Building → Floor)',
          detail: 'Catalyst Center używa hierarchii sieci wyłącznie do **wspólnych ustawień** (NTP, DNS, AAA, Syslog, SNMP, pule IP, poświadczenia urządzeń) i grupowania Assurance. Umieszczenie budynków w tej samej Area **NIE** łączy ich automatycznie w jeden Fabric Site.'
        },
        {
          term: 'Fabric Site = granica awarii i control plane',
          detail: 'Każdy Fabric Site ma **własny** underlay IS-IS, **własny** LISP Control Plane (HTDB) oraz **własne** Edge/Border. Nigdy nie rozciągaj jednego Fabric Site przez łącza WAN o wysokim opóźnieniu — straty pakietów WAN psują rejestracje LISP, CAPWAP i underlay BFD.'
        },
        {
          term: 'SD-Access Transit vs IP Transit',
          detail: '**SD-Access Transit** przenosi natywnie VXLAN-GPO + VNID + SGT między kampusami/po miejskim ciemnym włóknie lub IP o wysokim MTU za pomocą dedykowanych węzłów **Transit Control Plane (TCP)**. **IP Transit** przekazuje zwykły BGP/VRF-Lite (z opcjonalnym inline CMD/SXP) do **MPLS, SD-WAN lub klasycznego rdzenia WAN** — obowiązkowo, gdy WAN nie wspiera MTU 9100 lub ma routery innych dostawców.'
        }
      ],
      architectureDetails: [
        {
          title: 'Rola Transit Control Plane (TCP) w SD-Access Transit',
          detail: 'W SD-Access Transit węzły Border lokalizacji A i B rejestrują swoje **sumaryczne pule IP lokalizacji** (NIE pojedyncze trasy hostów `/32`!) w scentralizowanej parze węzłów **Transit Control Plane (TCP)**. Gdy Site A łączy się z Site B, Border Site A sprawdza RLOC Border Site B w TCP i wysyła **VXLAN-GPO bezpośrednio**, zachowując VN i SGT bez skokowego CMD/SXP.'
        },
        {
          title: 'Dlaczego IP Transit dominuje w rozległych sieciach korporacyjnych WAN',
          detail: 'SD-Access Transit wymaga **końcowej osiągalności IP między Loopbackami Borderów + Jumbo MTU (~1550+/9100)** — rzadko dostępnej w operatorskich usługach MPLS/broadband SD-WAN. **IP Transit** przez BGP/VRF-Lite bezproblemowo łączy się z Catalyst 8000 SD-WAN, MPLS L3VPN lub NGFW na standardowym MTU `1500` bajtów (przenosząc SGT przez SXP, pxGrid lub wsparcie SD-WAN SGT).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie łącz dwóch osobnych Fabric Sites przez niesegmentowany L2 VLAN ani nie pozwalaj, by sumaryzacja Transit Border nakładała się na lokalną pulę IP. Błędna osiągalność Transit Control Plane lub MTU < 1550 na ciemnym włóknie miejskim wybiórczo odcina duże segmenty TCP, podczas gdy pingi ICMP działają.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Dołączając nowy Fabric Site do współdzielonego Transit, pozostaw zapasową ścieżkę **starego WAN/IP Transit** aktywną z gorszym BGP AS-path / MED do momentu potwierdzenia międzylokalizacyjnych pingów (`df-bit` `1400`–`1500`+ przez overlay) i liczników SGT. Usuń stary zapas dopiero po 48+ godzinach stabilnej telemetrii.'
        }
      ],
      cliTitles: [
        'Sprawdzenie rejestracji lokalizacji w SD-Access Transit Control Plane (TCP) (Simulated evidence)',
        'Weryfikacja wielolokalizacyjnego handoffu IP Transit BGP/VRF-Lite (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): w SD-Access Transit węzeł Transit Control Plane przechowuje **prefiksy sumaryczne lokalizacji** (`/22`), a NIE pojedyncze endpointy, i `ping ... size 1600 df-bit` między Borderami przechodzi czysto. W IP Transit sesje eBGP per VN (`Corp_VN`, `IoT_VN`) rozgłaszają sumaryczne prefiksy bez wycieku `/32` do WAN.',
      comparisonTable: {
        title: 'SD-Access Transit vs IP Transit (kampus/metro vs WAN)',
        headers: ['Kryterium', 'SD-Access Transit', 'IP Transit (BGP / VRF-Lite)'],
        rows: [
          ['Enkapsulacja między lokalizacjami', 'Natywny VXLAN-GPO (UDP 4789)', 'Standardowe IP (VRF-Lite / MPLS / SD-WAN)'],
          ['Wymóg MTU', 'Jumbo (>=1550 / zalec. 9100)', 'Wystarcza standardowe 1500 bajtów'],
          ['Zachowanie SGT', 'Natywne end-to-end w VXLAN-GPO', 'Wymaga CMD, SXP, pxGrid lub SD-WAN SGT'],
          ['Control Plane', 'Para Transit Control Plane (TCP)', 'BGP per VN (standardowy routing)'],
          ['Najlepsze dopasowanie', 'Wielobudynkowy kampus / ciemne włókno', 'Globalny WAN, MPLS, Broadband SD-WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty Site-A osiągają drukarki Site-B pingiem, ale transfery plików SMB i sesje RDP zawieszają się przez SD-Access Transit',
          causes: [
            'Łącze miejskie / operatorskie między Border Site-A i Border Site-B przepuszcza tylko ramki 1500 bajtów, cicho odrzucając pakiety VXLAN-GPO.',
            'Ustawiony bit DF przy blokowaniu komunikatów ICMP Fragmentation Needed przez pośredni firewall/router.'
          ],
          resolution: [
            'Sprawdź ścieżkę underlay między Borderami przez `ping <siteB-border-rloc> source loopback0 size 1550 df-bit` i `1600`.',
            'Podnieś MTU tranzytu miejskiego do >=1600/9100 lub przełącz to łącze operatorskie na **IP Transit** (bez zewnętrznego narzutu VXLAN).'
          ]
        },
        {
          symptom: 'Routing międzylokalizacyjny zatrzymuje się po dodaniu drugiego Bordera w Site-B z IP Transit',
          causes: [
            'Nowy sąsiad BGP na Borderze nie ma podinterfejsu handoffu VN lub route-map blokuje nowy prefiks sumaryczny `/22`.',
            'Asymetryczna ścieżka powrotna: Site-B rozgłasza do WAN, podczas gdy firewall Site-A odrzuca ruch powrotny.'
          ],
          resolution: [
            'Sprawdź `show bgp vrf <VN> ipv4 unicast neighbors <peer> advertised-routes` i `received-routes` na **obu** Borderach.',
            'Ujednolić wagi routingu (MED/AS-path), aby ruch wychodzący i powrotny przechodził przez tę samą parę firewalli stanowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIE wolno rozciągać jednego SD-Access Fabric Site przez WAN o wysokim opóźnieniu między dwoma miastami?',
          a: 'B1-B2: Ponieważ wszystkie przełączniki w jednym Fabric Site silnie zależą od wspólnego underlay i Control Plane — opóźnienia i straty WAN psują całą lokalizację. Szczegóły poziomu Senior: jeden Fabric Site dzieli płaską domenę IS-IS, jeden klaster HTDB/LISP CP oraz ścisłe założenia BFD/CAPWAP. Rozdzielenie miast na osobne Fabric Sites połączone przez Transit izoluje niestabilność WAN, utrzymuje submilisekundowe zapytania CP i powstrzymuje lokalny L2/broadcast.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką szczegółowość prefiksów przechowuje Transit Control Plane (TCP) w SD-Access Transit?',
          a: 'B1-B2: Tylko sumaryczne podsieci IP lokalizacji — nie adres każdego pojedynczego laptopa czy telefonu. Szczegóły poziomu Senior: lokalne węzły CP śledzą każdy `/32` i `/128` EID, natomiast Bordery rejestrują w Transit Control Plane wyłącznie zagregowane pule IP (np. `/22` lub `/21`). Utrzymuje to małą pamięć TCP i chroni zdalne oddziały przed lokalnym churnem roamingu Wi-Fi.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy architekt powinien wybrać IP Transit zamiast SD-Access Transit?',
          a: 'B1-B2: Zawsze, gdy połączenie między lokalizacjami to operatorski WAN/MPLS/SD-WAN nieobsługujący ramek jumbo lub sieć innych producentów. Szczegóły poziomu Senior: IP Transit przekazuje czyste sesje BGP/VRF-Lite per VN przy standardowym MTU 1500 bajtów, bezproblemowo współpracuje z firewallami Palo Alto/Fortinet i routerami SD-WAN oraz unika operatorskich blackholi MTU. Semantykę SGT zachowuje się w razie potrzeby przez inline CMD, SXP lub metadane SD-WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różni się Site Hierarchy w Catalyst Center od Fabric Domain?',
          a: 'B1-B2: Site Hierarchy porządkuje lokalizacje i wspólne ustawienia; Fabric Domain określa, które lokalizacje łączą się wspólnym modelem polityk fabricu. Szczegóły poziomu Senior: `Global -> Area -> Building -> Floor` zarządza dziedziczeniem telemetrii, AAA/NTP/DNS i zakresem pul IP. Fabric Site definiuje domenę awarii IS-IS/LISP, natomiast Fabric Domain spina wiele Fabric Sites o spójnych VN, SGT i Transit.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt tranzytu kampusowego multi-site i WAN',
        objectives: [
          'Wybrać SD-Access Transit vs IP Transit dla mieszanki ciemnego włókna miejskiego i globalnego MPLS',
          'Zweryfikować higienę sumaryzacji BGP na Borderach IP Transit'
        ],
        steps: [
          'Dla HQ (3 budynki na własnym ciemnym włóknie 100G), Regional Office (100 Mbps MPLS) i 15 małych oddziałów (broadband SD-WAN) wyznacz granice Fabric Sites i typ Transit dla każdego łącza.',
          'Zaprojektuj dokładne rozmieszczenie `Transit Control Plane` i uzasadnij, dlaczego dwa osobne węzły TCP należą do różnych budynków HQ.',
          'Zapisz dokładną regułę prefix-list zapobiegającą wyciekowi tras hostów `/32` do MPLS IP Transit Border.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. sda5c4-arch-shared-services-vrf
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-shared-services-vrf',
    {
      title: 'Проєктування Shared Services VRF: DNS, DHCP, AD, ISE, NTP і Syslog',
      designBrief:
        'Підключіть кожну ізольовану користувацьку VN (Corp, IoT, Guest, Voice) до базових сервісів кампусу — DNS, DHCP, Active Directory, ISE, NTP і Syslog — безпечно через Shared Services VRF/Zone без руйнування макросегментації.',
      overview:
        'За проєктом **Virtual Networks (VN)** у SD-Access не можуть спілкуватися одна з одною, проте майже кожній VN потрібна базова інфраструктура: **DHCP** для отримання IP, **DNS** для розвʼязання імен, **NTP** для коректних міток часу TLS/Kerberos та **ISE** для web-auth/posture/BYOD! Розміщення цих серверів у контрольованій **Shared Services VRF (або DC Fusion Zone)** із доступом через **фаєрвол або політику Extranet** зберігає ізоляцію й підтримує працездатність кампусу.',
      keyConcepts: [
        {
          term: 'Два шаблони інтеграції: Fusion/Firewall проти Extranet VN',
          detail: '**Зовнішній Fusion Router / NGFW (рекомендовано):** кожна VN виходить із Border через VRF-Lite на stateful-фаєрвол/маршрутизатор із жорсткими allow-list до `Shared_Services_VRF` (`192.0.2.0/24`). **Extranet / Route Leaking:** напряму витікає префікси Shared Services у користувацькі VN на Border (швидше/дешевше, **нульова** stateful-інспекція — уникайте для недовіреної `Guest_VN`!).'
        },
        {
          term: 'Обовʼязкові порти найменших привілеїв',
          detail: 'Навіть Shared Services НЕ повинні відкривати `permit ip any any`! `Guest_VN` потребує лише DNS (UDP/53) та ISE Guest Portal (TCP/8443/8905), але **ніколи** Active Directory (TCP/389/445/88) чи SNMP/Syslog. `IoT_VN` зазвичай потрібні лише DHCP/DNS/NTP, а НЕ контролери домену.'
        },
        {
          term: 'Досяжність сервісів з Underlay проти Overlay',
          detail: '**Комутатори та AP** (`INFRA_VN` / `Loopback0` underlay) досягають ISE RADIUS/TACACS, Catalyst Center, NTP і Syslog через **underlay/глобальну таблицю маршрутизації**, тоді як **кінцеві точки** у `Corp_VN`/`Guest_VN` досягають DHCP, DNS, AD і порталів ISE Client Provisioning через **overlay Border**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Зворотний шлях DHCP Relay та ізоляція гостей',
          detail: 'Для `Guest_VN` найкраща практика — термінувати DHCP або на окремій ізольованій гостьовій області DHCP/інтерфейсі фаєрвола, або через суворо обмежений helper на гостьовий DHCP VLAN, щоб скомпрометований гість не міг проникнути в площину керування корпоративним DNS/Infoblox.'
        },
        {
          title: 'Ланцюжок залежностей Active Directory та ISE Posture',
          detail: 'Пристрої з EAP-TLS/Posture/BYOD у `Corp_VN` мусять досягати **VIP порталу ISE PSN** (`TCP/8443`, `TCP/8905`, `TCP/8909`), **серверів CRL/OCSP** (`TCP/80/443`) і **AD** (`UDP/53`, `UDP/88`, `TCP/389/636`) *до* повної перевірки posture. Акуратно додайте ці IP Shared Services до **pre-auth ACL/SGACL**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Використання **Extranet VRF leaking** на Border (`vrf leaking` / `import route-target`) між `Corp_VN` і `Guest_VN` перетворює Border на stateless-міст, повністю обходячи фаєрвол! Залишайте Extranet leaking виключно для сервісів **однакового рівня довіри** (наприклад, `/32` VIP DNS/NTP) лише за явним погодженням InfoSec.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевірте кожен шлях до Shared Services (`DHCP`, `DNS`, `AD`, `ISE portal`, `NTP`) із пілотного VLAN у кожній VN до міграції шаф. Тримайте на NGFW вузьке аварійне правило дозволу для швидкого відновлення заблокованих портів без скасування ізоляції VRF.'
        }
      ],
      cliTitles: [
        'Перевірка route leaking Shared Services та зворотного маршруту на Border (Simulated evidence)',
        'Перевірка досяжності інфраструктурних сервісів через Underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Corp_VN` бачить маршрути до DHCP (`192.0.2.50`), DNS, AD (`192.0.2.100`) і порталу ISE; `Guest_VN` **не має** маршруту до AD (`192.0.2.100`) і досягає гостьового DNS та порталу ISE лише через NGFW. Служби NTP/Syslog/AAA комутаторів стабільно відповідають через `Loopback0`.',
      troubleshooting: [
        {
          symptom: 'Клієнти Guest Wi-Fi отримують IP-адресу, але перенаправлення на портал ISE нескінченно зависає',
          causes: [
            'Фаєрвол або pre-auth ACL блокує `TCP/8443` / `TCP/8905` від `Guest_VN` до VIP порталу ISE PSN (`192.0.2.20`).',
            'DNS у `Guest_VN` не розвʼязує FQDN ISE PSN, викликаючи помилку сертифіката TLS або цикл редиректів.'
          ],
          resolution: [
            'Перевірте `show ip route vrf Guest_VN 192.0.2.20` і лічильники фаєрвола для `TCP/8443` та `UDP/53`.',
            'Виконайте `nslookup` із тестового гостьового клієнта, підтвердивши, що FQDN вказує на точний доступний PSN VIP із SAN сертифіката порталу.'
          ]
        },
        {
          symptom: 'Кінцеві точки у `Corp_VN` втрачають вхід Kerberos / AD, а TLS-сертифікати періодично не проходять перевірку',
          causes: [
            'Зсув системного годинника (>5 хв), оскільки `IoT_VN`/`Corp_VN` або Loopback комутаторів не досягають NTP (`UDP/123`).',
            'HTTP-адреса OCSP/CRL заблокована SGACL на Border або правилом фаєрвола Shared Services.'
          ],
          resolution: [
            'Перевірте `show ntp associations` на вузлах фабрики й переконайтеся, що `UDP/123` + `TCP/80` (CRL/OCSP) дозволено від клієнтських підмереж до Shared Services.',
            'Забезпечте симетричну маршрутизацію між `Corp_VN` і підмережею AD/PKI через Fusion-фаєрвол.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому маршрутизація Guest VN до Shared Services через stateful-фаєрвол безпечніша за Extranet VRF leaking на Border?',
          a: 'B1-B2: Фаєрвол перевіряє, який саме трафік іде між Guest і внутрішніми серверами, тоді як VRF leaking просто відкриває прямий маршрут. Детальніше рівня Senior: Extranet leaking (`route-target import/export`) зшиває VRF всередині ASIC Border без stateful-інспекції та App-ID логів — один заширокий префікс чи підміна IP відкриває внутрішні DNS/AD/DHCP. Зовнішній NGFW гарантує суворі правила L4/L7 та аудит.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть два окремі шляхи звернення до ISE: RADIUS-трафік комутатора проти порталу web-auth клієнта.',
          a: 'B1-B2: Комутатори спілкуються з ISE через власний management underlay, а ноутбуки користувачів відкривають веб-портал ISE зі своєї користувацької VN. Детальніше рівня Senior: RADIUS/TACACS (`UDP/1812-1813`, `TCP/49`) виходить із `Loopback0` комутатора Edge у глобальній/underlay таблиці маршрутизації. Captive portal, CWA, BYOD і posture (`TCP/8443/8905/8909`) ініціюються кінцевою точкою у `Corp_VN`/`Guest_VN` і йдуть через Border у зону Shared Services.',
          difficulty: 'Principal'
        },
        {
          q: 'Які мінімальні порти Shared Services мають лишатися відкритими у pre-auth політиці для корпоративних клієнтів із CWA/Posture?',
          a: 'B1-B2: DHCP, DNS, порти порталу ISE та перевірка сертифікатів до повного входу користувача. Детальніше рівня Senior: дозвольте `UDP/67-68` (DHCP), `UDP/53` (DNS), `TCP/80/443/8443/8905/8909` до VIP ISE PSN (портал/редирект/posture) плюс `TCP/80` до CRL/OCSP за потреби — і явно блокуйте широкий бічний трафік (`SMB/445`, `RDP/3389`, внутрішні підмережі) до завершення авторизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому збій NTP тихо ламає одночасно 802.1X EAP-TLS і Active Directory всередині SD-Access?',
          a: 'B1-B2: Сертифікати безпеки та доменні входи перевіряють мітки часу; неправильний годинник виглядає як прострочений або підроблений запит. Детальніше рівня Senior: Kerberos відхиляє квитки зі зсувом часу >5 хвилин за замовчуванням, а рукостискання X.509 EAP-TLS/RadSec/CatC API завершуються збоєм, якщо годинник виходить за межі `NotBefore`/`NotAfter`. Захистіть доступність `UDP/123` як для underlay Loopback, так і для користувацьких VN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця найменших привілеїв Shared Services для 4 VN',
        objectives: [
          'Відобразити точні сервіси й порти, дозволені для `Corp_VN`, `IoT_VN`, `Guest_VN` та `INFRA_VN`',
          'Порівняти ризики Extranet leaking проти маршрутизації через NGFW Fusion'
        ],
        steps: [
          'Побудуйте матрицю 4 VN × 6 сервісів (`DHCP`, `DNS`, `AD`, `ISE Portal`, `NTP`, `Syslog`), позначивши кожну комірку як `ALLOW (ports)`, `NGFW-ONLY` або `DENY`.',
          'Визначте, які сервіси мають бути доступні з **Underlay/Loopback0**, а які — з **User VN Overlay**.',
          'Запишіть одне захисне правило prefix-list, що гарантує відсутність маршруту `192.0.2.100/32` (AD DC) у `Guest_VN`.'
        ]
      }
    },
    {
      title: 'Projektowanie Shared Services VRF: DNS, DHCP, AD, ISE, NTP i Syslog',
      designBrief:
        'Połącz każdą odizolowaną VN użytkowników (Corp, IoT, Guest, Voice) z kluczowymi usługami kampusu — DNS, DHCP, Active Directory, ISE, NTP i Syslog — bezpiecznie przez Shared Services VRF/Zone bez naruszania makrosegmentacji.',
      overview:
        'Z założenia **Virtual Networks (VN)** w SD-Access nie komunikują się ze sobą — jednak prawie każda VN potrzebuje podstawowej infrastruktury: **DHCP** do uzyskania IP, **DNS** do nazw, **NTP** dla poprawnych znaczników czasu TLS/Kerberos oraz **ISE** do web-auth/posture/BYOD! Umieszczenie tych serwerów w kontrolowanym **Shared Services VRF (lub DC Fusion Zone)** dostępnym przez **inspekcję firewalla lub politykę Extranet** zachowuje izolację przy pełnej funkcjonalności kampusu.',
      keyConcepts: [
        {
          term: 'Dwa wzorce integracji: Fusion/Firewall vs Extranet VN',
          detail: '**Zewnętrzny Fusion Router / NGFW (zalecane):** każda VN wychodzi z Bordera przez VRF-Lite do firewalla stanowego/routera stosującego ścisłe listy zezwoleń do `Shared_Services_VRF` (`192.0.2.0/24`). **Extranet / Route Leaking:** bezpośrednio przenosi prefiksy Shared Services do VN użytkowników na Borderze (szybsze/tańsze, **zero** inspekcji stanowej — unikaj dla niezaufanej `Guest_VN`!).'
        },
        {
          term: 'Obowiązkowe porty najmniejszych uprawnień',
          detail: 'Nawet Shared Services NIE mogą wystawiać `permit ip any any`! `Guest_VN` wymaga tylko DNS (UDP/53) i ISE Guest Portal (TCP/8443/8905), **nigdy** Active Directory (TCP/389/445/88) ani SNMP/Syslog. `IoT_VN` może potrzebować wyłącznie DHCP/DNS/NTP, a NIE kontrolerów domeny.'
        },
        {
          term: 'Osiągalność z Underlay vs Overlay dla urządzeń fabricu',
          detail: '**Przełączniki i AP** (`INFRA_VN` / `Loopback0` underlay) osiągają ISE RADIUS/TACACS, Catalyst Center, NTP i Syslog przez **underlay/globalną tablicę routingu**, podczas gdy **endpointy** w `Corp_VN`/`Guest_VN` łączą się z DHCP, DNS, AD i portalami ISE Client Provisioning przez **overlay Border**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścieżka powrotna DHCP Relay i izolacja gości',
          detail: 'Dla `Guest_VN` dobrą praktyką jest terminowanie DHCP na dedykowanym odizolowanym zakresie gościnnym/interfejsie firewalla lub przez ściśle ograniczony helper wskazujący gościnny VLAN DHCP — tak, aby przejęty klient gościnny nie mógł sięgnąć firmowego DNS/Infoblox.'
        },
        {
          title: 'Łańcuch zależności Active Directory i ISE Posture',
          detail: 'Endpointy korzystające z EAP-TLS/Posture/BYOD w `Corp_VN` muszą osiągać **VIP-y portalu ISE PSN** (`TCP/8443`, `TCP/8905`, `TCP/8909`), **respondery CRL/OCSP** (`TCP/80/443`) oraz **AD** (`UDP/53`, `UDP/88`, `TCP/389/636`) *przed* uzyskaniem pełnej zgodności posture. Ostrożnie umieść te adresy Shared Services w **pre-auth ACL/SGACL**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Użycie **Extranet VRF leaking** na Borderze (`vrf leaking` / `import route-target`) między `Corp_VN` a `Guest_VN` zmienia Border w bezstanowy most omijający firewall! Rezerwuj Extranet leaking wyłącznie dla usług **o równym poziomie zaufania** (np. `/32` VIP DNS/NTP) tylko za jawną zgodą InfoSec.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przetestuj każdą ścieżkę do Shared Services (`DHCP`, `DNS`, `AD`, `ISE portal`, `NTP`) z pilotażowego VLAN w każdej VN przed migracją szaf. Utrzymuj na NGFW wąską awaryjną regułę pozwalającą szybko odblokować brakujący port bez rezygnacji z separacji VRF.'
        }
      ],
      cliTitles: [
        'Sprawdzenie route leaking Shared Services i ścieżki powrotnej na Borderze (Simulated evidence)',
        'Weryfikacja osiągalności usług infrastrukturalnych przez Underlay (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Corp_VN` widzi ścieżki do DHCP (`192.0.2.50`), DNS, AD (`192.0.2.100`) i portalu ISE; `Guest_VN` **nie ma** trasy do AD (`192.0.2.100`) i sięga gościnnego DNS oraz portalu przekierowań ISE wyłącznie przez NGFW. Usługi NTP/Syslog/AAA przełączników działają poprawnie przez `Loopback0`.',
      troubleshooting: [
        {
          symptom: 'Klienci Guest Wi-Fi dostają adres IP, lecz przekierowanie na portal ISE bez końca przekracza timeout',
          causes: [
            'Firewall lub pre-auth ACL blokuje `TCP/8443` / `TCP/8905` z `Guest_VN` do VIP portalu ISE PSN (`192.0.2.20`).',
            'DNS wewnątrz `Guest_VN` nie rozwiązuje FQDN ISE PSN, powodując błąd certyfikatu TLS lub pętlę przekierowań.'
          ],
          resolution: [
            'Sprawdź `show ip route vrf Guest_VN 192.0.2.20` i liczniki firewalla dla `TCP/8443` oraz `UDP/53`.',
            'Uruchom `nslookup` z testowego klienta gościnnego, potwierdzając zgodność FQDN z osiągalnym VIP PSN w SAN certyfikatu.'
          ]
        },
        {
          symptom: 'Endpointy w `Corp_VN` tracą logowanie Kerberos / AD, a certyfikaty TLS sporadycznie nie przechodzą walidacji',
          causes: [
            'Rozjazd zegara systemowego (>5 min), ponieważ `IoT_VN`/`Corp_VN` lub Loopbacki przełączników nie osiągają NTP (`UDP/123`).',
            'URL HTTP OCSP/CRL zablokowany przez Border SGACL lub regułę firewalla Shared Services.'
          ],
          resolution: [
            'Sprawdź `show ntp associations` na węzłach fabricu i potwierdź zezwolenie `UDP/123` + `TCP/80` (CRL/OCSP) z podsieci klienckich do Shared Services.',
            'Zapewnij symetryczny routing między `Corp_VN` a podsiecią AD/PKI przez firewall Fusion.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego kierowanie Guest VN do Shared Services przez firewall stanowy jest bezpieczniejsze niż Extranet VRF leaking na Borderze?',
          a: 'B1-B2: Firewall sprawdza, jaki dokładnie ruch przechodzi między gośćmi a serwerami wewnętrznymi, podczas gdy VRF leaking tylko otwiera surową trasę. Szczegóły poziomu Senior: Extranet leaking (`route-target import/export`) łączy VRF wewnątrz ASIC Bordera bez inspekcji stanowej ani logów App-ID — jeden zbyt szeroki prefiks odsłania wewnętrzny DNS/AD/DHCP. Zewnętrzny NGFW wymusza reguły L4/L7 najmniejszych uprawnień i daje pełną widoczność audytową.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij dwie osobne ścieżki dotarcia do ISE: ruch RADIUS przełącznika vs portal web-auth klienta.',
          a: 'B1-B2: Przełączniki komunikują się z ISE przez własny management underlay, a laptopy użytkowników otwierają portal WWW ISE ze swojej VN. Szczegóły poziomu Senior: RADIUS/TACACS (`UDP/1812-1813`, `TCP/49`) wychodzi z `Loopback0` przełącznika Edge w globalnej/underlay tablicy routingu. Captive portal, CWA, BYOD i posture (`TCP/8443/8905/8909`) wychodzą od endpointu z `Corp_VN`/`Guest_VN` i idą przez Border do strefy Shared Services.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie minimalne porty Shared Services muszą pozostać otwarte w polityce pre-auth dla klientów firmowych używających CWA/Posture?',
          a: 'B1-B2: DHCP, DNS, porty portalu ISE oraz ścieżki weryfikacji certyfikatów przed pełnym zalogowaniem użytkownika. Szczegóły poziomu Senior: zezwól na `UDP/67-68` (DHCP), `UDP/53` (DNS), `TCP/80/443/8443/8905/8909` do VIP ISE PSN (portal/redirect/posture) oraz `TCP/80` do CRL/OCSP w razie potrzeby — blokując szeroki ruch boczny (`SMB/445`, `RDP/3389`, sieci wewnętrzne) do czasu ukończenia autoryzacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego awaria NTP po cichu psuje jednocześnie 802.1X EAP-TLS i Active Directory w SD-Access?',
          a: 'B1-B2: Certyfikaty bezpieczeństwa i logowania domenowe sprawdzają znaczniki czasu; zły zegar wygląda jak wygasłe lub sfałszowane żądanie. Szczegóły poziomu Senior: Kerberos domyślnie odrzuca bilety z odchyleniem czasu >5 minut, a uzgodnienia X.509 EAP-TLS/RadSec/CatC API kończą się błędem poza oknem `NotBefore`/`NotAfter`. Chroń osiągalność `UDP/123` zarówno dla underlay Loopback, jak i VN użytkowników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz najmniejszych uprawnień Shared Services dla 4 VN',
        objectives: [
          'Zmapować dokładne usługi i porty dozwolone dla `Corp_VN`, `IoT_VN`, `Guest_VN` oraz `INFRA_VN`',
          'Ocenić kompromisy między Extranet leaking a routingiem przez NGFW Fusion'
        ],
        steps: [
          'Zbuduj macierz 4 VN × 6 usług (`DHCP`, `DNS`, `AD`, `ISE Portal`, `NTP`, `Syslog`), oznaczając każdą komórkę `ALLOW (ports)`, `NGFW-ONLY` lub `DENY`.',
          'Wskaż, które usługi muszą być osiągalne z **Underlay/Loopback0**, a które z **User VN Overlay**.',
          'Określ jedną regułę zabezpieczającą prefix-list, która gwarantuje, że `Guest_VN` nigdy nie pozna `192.0.2.100/32` (AD DC).'
        ]
      }
    }
  );

  // =========================================================================
  // 10. sda5c4-arch-sda-vs-evpn-vs-aruba
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-arch-sda-vs-evpn-vs-aruba',
    {
      title: 'Обʼєктивне порівняння: SD-Access проти EVPN-VXLAN проти Aruba Dynamic Segmentation',
      designBrief:
        'Обʼєктивно порівняйте Cisco SD-Access (LISP/VXLAN-GPO), стандартизований BGP EVPN-VXLAN та HPE Aruba Dynamic Segmentation (User-Based Tunneling / GBP), щоб архітектори могли захищати вибір платформи без маркетингового хайпу.',
      overview:
        'Архітекторів рівня Principal оцінюють за **адекватними компромісами під задачу**, а не за лояльністю до вендора. **Cisco SD-Access** сильний у глибоко інтегрованій автоматизації кампусу Catalyst + ISE + Catalyst Center; **BGP EVPN-VXLAN** домінує в ЦОД і мультивендорних стандартизованих кампусах; **HPE Aruba Dynamic Segmentation** поєднує рольову політику ClearPass із **User-Based Tunneling (UBT)** або overlay AOS-CX GBP — кожне рішення має власні штрафи за експлуатацію, ліцензування та міграцію.',
      keyConcepts: [
        {
          term: 'Філософія Control Plane',
          detail: 'SD-Access використовує **LISP Pub/Sub** (pull/subscribe каталог хостів, створений під масштабний роумінг кампусу й мінімальний стан на Edge). **EVPN-VXLAN** (RFC 7432 / 8365) спирається на типи маршрутів **MP-BGP EVPN** (RT-2/3/5), стандарт де-факто у DC/SP та мультивендорних фабриках. **Aruba Dynamic Segmentation** використовує **ClearPass + ArubaOS/AOS-CX**: або централізований **UBT** (GRE/PAPI/IPsec до шлюзів), або розподілений **EVPN-VXLAN + GBP**.'
        },
        {
          term: 'Data Plane і перенесення тегів',
          detail: 'SD-Access вбудовує 16-бітний **SGT** у **VXLAN-GPO** (UDP 4789). Стандартизований EVPN-VXLAN нативно переносить VRF/VNID (з пропрієтарними або новими розширеннями **GBP/GPO** для мікросегментації — перевіряйте сумісність вендорів!). Aruba UBT тунелює користувацькі кадри до Mobility Gateway (централізований фаєрвол/політика), тоді як AOS-CX GBP використовує розподілені теги VXLAN-GBP.'
        },
        {
          term: 'Привʼязка до вендора та реальність навичок команди',
          detail: 'SD-Access тісно привʼязує доступ/ядро/автоматизацію до Catalyst 9000 + Catalyst Center + ISE (потужний GUI, пропрієтарна оркестрація). EVPN-VXLAN дає свободу вибору вендорів (Cisco/Arista/Juniper/Cumulus/AOS-CX) і знайомі навички BGP, але потребує власної оркестрації/Ansible для мікросегментації 802.1X. Aruba UBT працює поверх *стороннього L2* (зручно для brownfield!), але концентрує трафік на шлюзах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Масштаб кампусу проти спадщини дата-центру',
          detail: 'EVPN-VXLAN народився в **дата-центрах** (відносно статичні VM/контейнери, однорідний leaf-spine, SRE з досвідом BGP). Кампуси мають непередбачувані «мовчазні» IoT-пристрої, частий роумінг Wi-Fi, шафи PoE і постійний потік 802.1X — саме там LISP із запитами EID за потребою (або централізований двигун ролей Aruba) зменшує навантаження стану на слабших комутаторах доступу.'
        },
        {
          title: 'Гнучкість у brownfield та мультивендорних переходах',
          detail: 'Якщо ви мігруєте 2 000 AP і сотні комутаторів із Cisco на Aruba протягом 3 років, Aruba **Dynamic Segmentation (UBT)** може тимчасово тунелювати недовірені/IoT порти на шлюзи Aruba навіть через змішані шафи. Навпаки, якщо кампус на 95% складається з Catalyst 9000 + ISE без планів заміни заліза, SD-Access максимально ефективно використовує вже зроблені інвестиції.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не припускайте, що розширення «EVPN-VXLAN with Group Policy/GBP» двох різних виробників запрацюють разом із коробки — перевіряйте відповідність RFC, позиції бітів у заголовку VXLAN (GPO проти GBP проти пропрієтарного SGT) та накладні витрати MTU у реальному POC-стенді перед підписанням мультивендорного RFP.'
        },
        {
          title: 'Детермінований фреймворк оцінювання',
          detail: 'Оцінюйте архітектури-кандидати за **6 зваженими критеріями**: (1) повторне використання наявного заліза/навичок, (2) 5-річний TCO ліцензування, (3) глибина 802.1X/NAC (`ISE` проти `ClearPass`), (4) складність співіснування brownfield, (5) сайзинг шлюзів для east-west трафіку та (6) **вартість виходу / lock-in** при зміні вендора на 7-му році.'
        }
      ],
      cliTitles: [
        'Порівняння control plane: SD-Access LISP проти EVPN Type-2 (Simulated evidence)',
        'Скрипт зваженої матриці рішень — Python 3.11+ Stdlib (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): блоки CLI ілюструють пошук LISP EID проти розповсюдження BGP EVPN Type-2 MAC/IP; офлайн-скрипт Python обчислює ілюстративні зважені підсумки (`Cisco_SDA`, `EVPN_VXLAN`, `Aruba_DS`), демонструючи, як зміна ваг `multivendor` або `tco` обʼєктивно змінює переможця.',
      comparisonTable: {
        title: 'Обʼєктивна матриця архітектур: SD-Access проти EVPN-VXLAN проти Aruba Dynamic Segmentation',
        headers: ['Вимір', 'Cisco SD-Access', 'BGP EVPN-VXLAN', 'Aruba Dynamic Segmentation'],
        rows: [
          ['Control Plane', 'LISP Pub/Sub (централізований CP)', 'MP-BGP EVPN (розподілений)', 'ClearPass + UBT / AOS-CX EVPN'],
          ['Data Plane', 'VXLAN-GPO (VNID + SGT)', 'VXLAN (RFC 7348) / GBP*', 'GRE/IPsec тунель (UBT) або VXLAN-GBP'],
          ['Оркестратор / NAC', 'Catalyst Center + ISE', 'Multi-vendor + Ansible/NDFC/CVP', 'Aruba Central + ClearPass'],
          ['Мультивендорний доступ', 'Низький (ядро Catalyst 9k)', 'Високий (база стандартів)*', 'Середній (UBT працює поверх 3P L2)'],
          ['Головна слабкість', 'Жорсткий lock-in і вартість DNA', 'Складний DIY 802.1X мікросегмент', 'Вузьке місце шлюзу у чистому UBT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівний RFP порівнює SD-Access і EVPN-VXLAN лише за прайсом ліцензій та обирає EVPN без бюджету на автоматизацію',
          causes: [
            'Проігноровано приховані операційні витрати на створення власної інтеграції NAC-до-EVPN, скриптів діагностики та бездротової фабрики.',
            'Не враховано витрати на перепідготовку інженерів із Catalyst/ISE на BGP/EVPN/Ansible.'
          ],
          resolution: [
            'Представте 5-річний **Total Cost of Ownership (TCO)**: ліцензії + BOM шлюзів/комутаторів + FTE-години інженерів на експлуатацію day-2.',
            'Проведіть обмежений у часі лабораторний тест: онбординг нової IoT VLAN/ролі, трасування клієнта в роумінгу та відкат помилкової політики.'
          ]
        },
        {
          symptom: 'Пілот Aruba UBT або Cisco SD-Access упирається в несподіваний ліміт пропускної здатності/MTU на старих проміжних лінках',
          causes: [
            'Накладні витрати інкапсуляції (VXLAN-GPO ~50B, GRE/IPsec ~40–70B+) не враховано в MTU проміжних комутаторів.',
            'Кластер шлюзів недооцінений для east-west hairpin-трафіку UBT.'
          ],
          resolution: [
            'Виміряйте реальний розмір інкапсульованого кадру на пілотних лінках перед запуском і перевірте наскрізний jumbo MTU.',
            'Збільште шлюзи або оберіть розподілене застосування політик VXLAN-GBP/SD-Access Edge для важкого east-west трафіку (наприклад, медіа, медична візуалізація).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому багато підприємств запускають BGP EVPN-VXLAN у ЦОД, але обирають Cisco SD-Access (LISP/VXLAN) у кампусі?',
          a: 'B1-B2: ЦОД мають переважно статичні сервери й мультивендорний leaf-spine, тоді як у кампусах — мобільні Wi-Fi користувачі, IoT і щільна інтеграція з 802.1X. Детальніше рівня Senior: у кампусі LISP Pub/Sub тримає таблиці Edge компактними, відокремлюючи мобільність пристроїв від коливань таблиці BGP, і тісно інтегрується з ISE SGT та Fabric C9800 WLC через Catalyst Center — тоді як EVPN у ЦОД перемагає в мультивендорній сумісності BGP і стабільних таблицях MAC/IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим Aruba Dynamic Segmentation (UBT) операційно відрізняється від розподіленого застосування політик Cisco SD-Access?',
          a: 'B1-B2: Aruba UBT може тунелювати трафік користувачів на центральний шлюз, тоді як SD-Access комутує й тегує трафік просто на локальному порту доступу. Детальніше рівня Senior: UBT спрямовує недовірені/рольові потоки тунелями на Aruba Mobility Gateways для централізованого фаєрволінгу — це полегшує brownfield співіснування, але вимагає сайзингу шлюзів і додає hairpinning. Розподілений SD-Access (і AOS-CX EVPN-GBP) застосовує політики на швидкості лінії в ASIC доступу.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке найбільше приховане застереження криється за заявою вендора «стандартизований EVPN-VXLAN із мікросегментацією»?',
          a: 'B1-B2: Базова звʼязність VXLAN стандартизована, але рольові групові теги всередині VXLAN відрізняються між вендорами. Детальніше рівня Senior: RFC 7432/8365/7348 стандартизують розповсюдження MAC/IP та ізоляцію VNID, але НЕ універсальне кодування тегів групових політик (Cisco VXLAN-GPO/SGT проти чернеток VXLAN-GBP проти пропрієтарних заголовків). Завжди перевіряйте міжвендорне збереження тега на живому POC.',
          difficulty: 'Principal'
        },
        {
          q: 'Назвіть одну обʼєктивну причину обрати Cisco SD-Access і одну обʼєктивну причину від нього відмовитися.',
          a: 'B1-B2: Обирайте, якщо ви повністю на Catalyst 9000 + ISE і хочете автоматизовану сегментацію; відмовляйтеся, якщо потрібна повна мультивендорна свобода або нижчий регулярний TCO ліцензій. Детальніше рівня Senior: SD-Access мінімізує рутину day-2 в однорідних кампусах Cisco завдяки Catalyst Center Assurance, LAN Automation та нативній інтеграції ISE/C9800. Водночас пропрієтарна оркестрація, витрати на Advantage/DNA і привʼязка до Catalyst 9k роблять EVPN-VXLAN чи гібридні альтернативи сильнішими за вимоги незалежності від вендора.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Обґрунтована RFP-таблиця вибору кампусної фабрики',
        objectives: [
          'Побудувати неупереджену зважену оцінку для SD-Access проти EVPN-VXLAN проти Aruba Dynamic Segmentation',
          'Запустити Python-аналіз чутливості, перевіряючи, як ваги змінюють рекомендацію'
        ],
        steps: [
          'Змініть Python-скрипт вище для двох реальних сценаріїв: (a) лікарня з парком Cisco, де пріоритетом є ISE і швидка мікросегментація, та (b) університет із жорстким бюджетом і вимогою мультивендорних тендерів.',
          'Перелічіть 3 критерії виходу POC (затримка роумінгу, збереження SGT/ролі на межах, швидкість відкату), необхідні до вибору постачальника.',
          'Складіть стисле резюме на 5 речень для керівництва з ризиками й заходами помʼякшення без вендорного хайпу.'
        ]
      }
    },
    {
      title: 'Obiektywne porównanie: SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation',
      designBrief:
        'Obiektywnie porównaj Cisco SD-Access (LISP/VXLAN-GPO), oparty na standardach BGP EVPN-VXLAN oraz HPE Aruba Dynamic Segmentation (User-Based Tunneling / GBP), aby architekci mogli bronić wyboru platformy bez marketingowego szumu.',
      overview:
        'Architektów poziomu Principal ocenia się po **dopasowaniu kompromisów do celu**, a nie po lojalności wobec producenta. **Cisco SD-Access** wyróżnia się głęboko zintegrowaną automatyzacją kampusu Catalyst + ISE + Catalyst Center; **BGP EVPN-VXLAN** dominuje w centrach danych i wieloproducenckich kampusach opartych na standardach; **HPE Aruba Dynamic Segmentation** łączy politykę ról ClearPass z **User-Based Tunneling (UBT)** lub nakładką AOS-CX GBP — każde rozwiązanie ma inne koszty operacyjne, licencyjne i migracyjne.',
      keyConcepts: [
        {
          term: 'Filozofia Control Plane',
          detail: 'SD-Access używa **LISP Pub/Sub** (katalog hostów pull/subscribe zbudowany pod ogromny roaming kampusowy i minimalny stan na Edge). **EVPN-VXLAN** (RFC 7432 / 8365) wykorzystuje typy tras **MP-BGP EVPN** (RT-2/3/5), standard w DC/SP i fabricach multivendor. **Aruba Dynamic Segmentation** łączy **ClearPass + ArubaOS/AOS-CX**: scentralizowane **UBT** (GRE/PAPI/IPsec do bram) lub rozproszone **EVPN-VXLAN + GBP**.'
        },
        {
          term: 'Data Plane i przenoszenie tagów',
          detail: 'SD-Access osadza 16-bitowy **SGT** w **VXLAN-GPO** (UDP 4789). Standardowy EVPN-VXLAN przenosi natywnie VRF/VNID (z własnościowymi lub rozwijanymi rozszerzeniami **GBP/GPO** dla mikrosegmentacji — sprawdź interoperacyjność!). Aruba UBT tuneluje ramki użytkowników do Mobility Gateway (scentralizowany firewall/polityka), natomiast AOS-CX GBP używa rozproszonych tagów VXLAN-GBP.'
        },
        {
          term: 'Uzależnienie od dostawcy i kompetencje zespołu',
          detail: 'SD-Access ściśle wiąże dostęp/rdzeń/automatyzację z Catalyst 9000 + Catalyst Center + ISE (wysoka automatyzacja GUI, własnościowa orkiestracja). EVPN-VXLAN zapewnia wybór producentów (Cisco/Arista/Juniper/Cumulus/AOS-CX) i znane umiejętności BGP, lecz wymaga własnej automatyzacji/Ansible do mikrosegmentacji 802.1X. Aruba UBT działa na *obcym L2* (dobre dla brownfield!), ale skupia ruch na bramach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Skala kampusu vs dziedzictwo centrum danych',
          detail: 'EVPN-VXLAN narodził się w **centrach danych** (stosunkowo statyczne VM/kontenery, jednorodne leaf-spine, zespoły SRE znające BGP). Kampusy cechują nieprzewidywalne „ciche” urządzenia IoT, częsty roaming Wi-Fi, szafy PoE i rotacja sesji 802.1X — tam odpytywanie EID na żądanie w LISP (lub centralny silnik ról Aruba) ogranicza stan na słabszych przełącznikach dostępowych.'
        },
        {
          title: 'Elastyczność brownfield i migracji multivendor',
          detail: 'Przy 3-letniej migracji 2 000 AP i setek przełączników z Cisco na Arubę technologia **Dynamic Segmentation (UBT)** pozwala tymczasowo tunelować porty niezaufane/IoT do bram Aruba nawet przez mieszane szafy. Z kolei w kampusie złożonym w 95% z Catalyst 9000 + ISE bez planów wymiany sprzętu SD-Access najlepiej wykorzystuje istniejącą inwestycję.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że rozszerzenia „EVPN-VXLAN with Group Policy/GBP” dwóch różnych dostawców będą działać razem od razu — zweryfikuj zgodność z RFC, pozycje bitów nagłówka VXLAN (GPO vs GBP vs własnościowy SGT) i narzut MTU w realnym POC przed podpisaniem multivendorowego RFP.'
        },
        {
          title: 'Deterministyczny model oceny',
          detail: 'Oceniaj kandydatów według **6 ważonych kryteriów**: (1) ponowne użycie sprzętu/umiejętności, (2) 5-letnie TCO licencji, (3) dojrzałość 802.1X/NAC (`ISE` vs `ClearPass`), (4) koszt koegzystencji brownfield, (5) wymiarowanie bram east-west oraz (6) **koszt wyjścia / lock-in** przy zmianie producenta po 7 latach.'
        }
      ],
      cliTitles: [
        'Porównanie control plane: SD-Access LISP vs EVPN Type-2 (Simulated evidence)',
        'Skrypt ważonej macierzy decyzyjnej — Python 3.11+ Stdlib (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): bloki CLI zestawiają wyszukiwanie LISP EID z dystrybucją BGP EVPN Type-2 MAC/IP; skrypt Python offline wylicza przykładowe ważone sumy (`Cisco_SDA`, `EVPN_VXLAN`, `Aruba_DS`), pokazując, jak zmiana wag `multivendor` lub `tco` obiektywnie zmienia zwycięzcę.',
      comparisonTable: {
        title: 'Obiektywna macierz architektur: SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation',
        headers: ['Wymiar', 'Cisco SD-Access', 'BGP EVPN-VXLAN', 'Aruba Dynamic Segmentation'],
        rows: [
          ['Control Plane', 'LISP Pub/Sub (centralny CP)', 'MP-BGP EVPN (rozproszony)', 'ClearPass + UBT / AOS-CX EVPN'],
          ['Data Plane', 'VXLAN-GPO (VNID + SGT)', 'VXLAN (RFC 7348) / GBP*', 'Tunel GRE/IPsec (UBT) lub VXLAN-GBP'],
          ['Orkiestrator / NAC', 'Catalyst Center + ISE', 'Multi-vendor + Ansible/NDFC/CVP', 'Aruba Central + ClearPass'],
          ['Dostęp multivendor', 'Niski (rdzeń Catalyst 9k)', 'Wysoki (baza standardów)*', 'Średni (UBT działa na obcym L2)'],
          ['Główna słabość', 'Silny lock-in i koszt DNA', 'Złożony DIY 802.1X mikrosegment', 'Wąskie gardło bramy w czystym UBT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'RFP zarządu porównuje SD-Access i EVPN-VXLAN wyłącznie po cenie licencji i wybiera EVPN bez budżetu na automatyzację',
          causes: [
            'Pominięto ukryty koszt pracy przy budowie własnej integracji NAC-do-EVPN, skryptów diagnostycznych i integracji Wi-Fi.',
            'Zignorowano koszt szkolenia zespołu z Catalyst/ISE na BGP/EVPN/Ansible.'
          ],
          resolution: [
            'Przedstaw 5-letnie **Total Cost of Ownership (TCO)**: licencje + BOM bram/przełączników + roboczogodziny FTE na utrzymanie day-2.',
            'Przeprowadź ograniczony czasowo pojedynek labowy: uruchomienie nowej VLAN/roli IoT, namierzenie klienta w roamingu oraz cofnięcie błędnej polityki.'
          ]
        },
        {
          symptom: 'Pilotaż Aruba UBT lub Cisco SD-Access osiąga nieoczekiwany limit przepustowości/MTU na starszych łączach pośrednich',
          causes: [
            'Narzut enkapsulacji (VXLAN-GPO ~50B, GRE/IPsec ~40–70B+) pominięty w kalkulacjach MTU przełączników pośrednich.',
            'Klaster bram za mały dla ruchu hairpin east-west UBT.'
          ],
          resolution: [
            'Zmierz rzeczywisty narzut pakietu enkapsulowanego na łączach pilotażowych przed wdrożeniem i potwierdź jumbo MTU end-to-end.',
            'Powiększ bramy lub wybierz rozproszone egzekwowanie VXLAN-GBP/SD-Access Edge dla ciężkich przepływów east-west (np. obrazowanie medyczne, wideo).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wiele przedsiębiorstw wdraża BGP EVPN-VXLAN w centrum danych, a w kampusie wybiera Cisco SD-Access (LISP/VXLAN)?',
          a: 'B1-B2: Centra danych mają głównie statyczne serwery i przełączniki leaf-spine różnych producentów, a kampusy mobilnych użytkowników Wi-Fi, IoT i rozbudowane 802.1X. Szczegóły poziomu Senior: w kampusie LISP Pub/Sub utrzymuje smukłe tablice na Edge, oddzielając mobilność endpointów od zmian w BGP, oraz ściśle integruje się z ISE SGT i Fabric C9800 WLC przez Catalyst Center — podczas gdy DC EVPN dominuje dzięki interoperacyjności BGP i stabilnym tablicom MAC/IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym operacyjnie różni się Aruba Dynamic Segmentation (UBT) od rozproszonego egzekwowania polityk Cisco SD-Access?',
          a: 'B1-B2: Aruba UBT może tunelować ruch użytkowników do centralnej bramy, natomiast SD-Access przełącza i taguje ruch na lokalnym porcie dostępowym. Szczegóły poziomu Senior: UBT kieruje przepływy niezaufane/rolą przez tunele do Aruba Mobility Gateways w celu centralnego filtrowania — upraszcza to współistnienie w brownfieldzie kosztem wymiarowania bram i hairpinningu. Rozproszony SD-Access (i AOS-CX EVPN-GBP) egzekwuje polityki z szybkością linii w ASIC dostępowym.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie jest największe ukryte zastrzeżenie, gdy producenci obiecują „oparty na standardach EVPN-VXLAN z mikrosegmentacją”?',
          a: 'B1-B2: Podstawowa łączność VXLAN jest ustandaryzowana, ale tagi grup ról wewnątrz VXLAN różnią się między dostawcami. Szczegóły poziomu Senior: RFC 7432/8365/7348 standaryzują dystrybucję MAC/IP i izolację VNID, lecz NIE uniwersalne kodowanie tagu polityki grupowej (Cisco VXLAN-GPO/SGT vs szkice VXLAN-GBP vs własnościowe nagłówki). Zawsze weryfikuj zachowanie tagów między dostawcami w żywym POC.',
          difficulty: 'Principal'
        },
        {
          q: 'Podaj jeden uczciwy powód, by wybrać Cisco SD-Access, i jeden uczciwy powód, by z niego zrezygnować.',
          a: 'B1-B2: Wybierz, jeśli jesteś w pełni oparty na Catalyst 9000 + ISE i potrzebujesz zautomatyzowanej segmentacji; zrezygnuj, gdy wymagasz pełnej niezależności od dostawcy lub niższego cyklicznego TCO licencji. Szczegóły poziomu Senior: SD-Access minimalizuje pracę day-2 w jednorodnych kampusach Cisco przez Catalyst Center Assurance, LAN Automation i natywną integrację ISE/C9800. Z kolei własnościowa orkiestracja, koszty Advantage/DNA oraz lock-in Catalyst 9k premiują EVPN-VXLAN lub hybrydy przy wymogu swobody sprzętowej.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obiektywna karta punktacyjna RFP dla fabricu kampusowego',
        objectives: [
          'Zbudować bezstronną ważoną ocenę SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation',
          'Uruchomić test wrażliwości w Pythonie pokazujący wpływ wag na rekomendację'
        ],
        steps: [
          'Zmodyfikuj powyższy skrypt Python dla dwóch scenariuszy: (a) szpital oparty na Cisco stawiający na ISE i szybką mikrosegmentację, (b) wrażliwy kosztowo uniwersytet wymagający przetargów multivendor.',
          'Wypisz 3 testy kryteriów wyjścia POC (opóźnienie roamingu, zachowanie SGT/roli na granicach, szybkość rollbacku) wymagane przed wyborem dostawcy.',
          'Napisz zwięzłe podsumowanie w 5 zdaniach dla zarządu z ryzykami i działaniami mitygującymi bez marketingowych haseł.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. sda5c4-underlay-design-goals
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-design-goals',
    {
      title: 'Цілі дизайну Underlay: маршрутизована IP-досяжність, Loopback /32, ECMP і нуль маршрутів хостів',
      designBrief:
        'Визначте точний архітектурний контракт underlay SD-Access: швидка, проста, вільна від петель Layer-3 досяжність між `Loopback0` RLOC комутаторів, повне використання ECMP та відсутність забруднення таблиці маршрутизації хостовими маршрутами.',
      overview:
        '**Золоте правило №1** будь-якої overlay-фабрики: **тримайте underlay максимально нудним і залізобетонним.** Underlay SD-Access існує рівно для **однієї** задачі — забезпечувати стійку рівноцінну IP-досяжність із великим MTU між **Routing Locators (`Loopback0 /32`)** і серверами керування інфраструктурою (Catalyst Center, ISE, WLC, NTP, Syslog). IP-адреси користувачів і хостові маршрути `/32` **ніколи** не належать до IGP underlay.',
      keyConcepts: [
        {
          term: 'Маршрутизовані Point-to-Point аплінки (`no switchport`)',
          detail: 'Кожен міжкомутаторний лінк у fabric underlay є L3-маршрутизованим інтерфейсом (`/30` або `/31` за RFC 3021) — нуль STP BPDU, нуль помилок обрізання VLAN на транках і швидке апаратне ECMP-хешування між паралельними аплінками core/aggregation.'
        },
        {
          term: 'Компактна передбачувана таблиця маршрутизації (нуль маршрутів хостів)',
          detail: 'У Fabric Site на 200 комутаторів і 15 000 кінцевих точок RIB IS-IS underlay містить лише **~200 `/32` Loopback** плюс P2P-лінки — а НЕ 15 000 IP клієнтів! Міграція кінцевих точок, роумінг Wi-Fi і шторми DHCP спричиняють **нуль** перерахунків SPF в underlay.'
        },
        {
          term: 'Симетричний ECMP і запобігання поляризації',
          detail: 'При інкапсуляції VXLAN зовнішні порти джерела UDP хешуються з ентропії 5-tuple внутрішнього пакета (RFC 7348), рівномірно розподіляючи потоки по ECMP-лінках underlay — за умови, що апаратне балансування CEF використовує **унікальні для кожного комутатора seed-значення** (`universal` / L4-хешування) для уникнення поляризації ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обовʼязкове розділення адресації Underlay і Overlay',
          detail: 'Виділіть окремий суміжний блок RFC 1918 для underlay (наприклад, `10.100.0.0/22` для Loopback і `10.100.4.0/22` для P2P-лінків `/31`), повністю відокремлений від користувацьких пулів VN (`10.20.0.0/16`). ACL безпеки, дашборди NetFlow і фільтри маршрутизації стають елементарними для аудиту, коли один префікс означає «інфраструктуру», а інший — «користувачів».'
        },
        {
          title: 'НЕ перевантажуйте Underlay політиками',
          detail: 'Уникайте PBR, складних route-map, редистрибуції traffic-engineering або stateful-фаєрволів **між** вузлами Edge і Border/CP в underlay! Stateful-фаєрвол в underlay відкидає асиметричні ECMP-потоки VXLAN і руйнує субсекундний failover.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не робіть редистрибуцію користувацьких BGP VN-маршрутів або підмереж DHCP/хостів у процес IS-IS underlay. Це знищує розділення overlay, роздуває RIB/TCAM ядра та провокує загальнокампусні шторми SPF при кожному флапі Wi-Fi підмережі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'При підключенні чи зміні лінків underlay перевіряйте запас ємності альтернативних ECMP-шляхів (`show ip route isis <rloc>`) **до** вимкнення будь-якого лінка (`shutdown` / відведення трафіку через IS-IS `overload-bit`). Повернення в роботу здійснюється зняттям overload-bit або увімкненням інтерфейсу з контролем базової кількості сусідів.'
        }
      ],
      cliTitles: [
        'Аудит здоровʼя Underlay і відсутності хостових маршрутів (Simulated evidence)',
        'Перевірка алгоритму балансування CEF для ентропії VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route isis summary` показує лише ~200 `/32` Loopback і транзитні P2P-лінки; `show ip route isis | include 10.20.` повертає порожній результат (нуль витоку overlay); `show ip cef 10.100.0.12 detail` відображає 2+ рівноцінних next-hop для рівномірного розподілу VXLAN-потоків.',
      troubleshooting: [
        {
          symptom: 'Один із двох паралельних аплінків underlay 10G/25G переносить 95% трафіку, тоді як сусідній майже простоює',
          causes: [
            'Один «слоновий» потік хешується на один порт джерела UDP, АБО балансування CEF не використовує L4/universal-хешування, викликаючи поляризацію ECMP.',
            'Асиметричні метрики інтерфейсів IS-IS (наприклад, ручна правка вартості або різна швидкість лінка після LAN Automation).'
          ],
          resolution: [
            'Перевірте `show isis topology` і `show ip cef <rloc> detail`, щоб підтвердити рівні метрики IGP на обох лінках.',
            'Упевніться, що увімкнено `ip cef load-sharing algorithm include-ports source destination` (або рекомендований платформою universal hash) для коректного розподілу зовнішніх UDP-портів VXLAN.'
          ]
        },
        {
          symptom: 'Таблиця маршрутизації IS-IS underlay раптово зростає на тисячі маршрутів після зміни на Border',
          causes: [
            'Випадково додана команда `redistribute bgp` або `redistribute static` у `router isis`, що спричинила витік префіксів overlay VN у глобальну таблицю underlay.'
          ],
          resolution: [
            'Перевірте `show running-config | section router isis` і негайно видаліть зайву редистрибуцію.',
            'Переконайтеся, що кількість префіксів повернулася до базового рівня Loopback0 + P2P-лінків, а сесії LISP/VXLAN стабільні.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому підмережі користувачів і хостові маршрути `/32` НІКОЛИ не повинні анонсуватися в IGP underlay SD-Access?',
          a: 'B1-B2: Тому що користувачів обслуговує overlay, а чистий underlay залишає ядро швидким і стабільним. Детальніше рівня Senior: у SD-Access мобільність і відстеження `/32` живуть виключно у LISP HTDB. Анонсування користувачів в IS-IS провокує шторми SPF під час масового роумінгу, марно роздуває FIB/TCAM ядра й руйнує ізоляцію відмов між транспортом underlay та сервісами overlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому НІКОЛИ не варто ставити stateful-фаєрвол між комутаторами Edge і Border усередині underlay?',
          a: 'B1-B2: Комутатори надсилають інкапсульовані VXLAN-пакети паралельними шляхами, що збиває stateful-фаєрвол. Детальніше рівня Senior: ECMP в underlay регулярно розділяє прямий і зворотний потоки тунелів VXLAN-GPO на різні лінки. Stateful-фаєрвол не бачить внутрішніх VN/SGT коректно, відкидає асиметричні зовнішні UDP 4789, додає затримку й ламає швидку збіжність. Розміщуйте фаєрволи **за межами** Border на виході overlay.',
          difficulty: 'Principal'
        },
        {
          q: 'Як інкапсуляція VXLAN досягає рівномірного розподілу ECMP по паралельних аплінках underlay?',
          a: 'B1-B2: Відправний комутатор хешує кожен користувацький потік в інший зовнішній порт джерела UDP, тож ядро розподіляє їх рівномірно. Детальніше рівня Senior: за RFC 7348 вхідний VTEP хешує внутрішні заголовки L2/L3/L4 (5-tuple) у зовнішній порт джерела UDP (порт призначення фіксований — `4789`). Проміжні комутатори з L4-aware CEF бачать унікальні UDP-пари для кожного потоку й розподіляють трафік без перевпорядкування пакетів одного TCP-зʼєднання.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка практична користь від виділення окремого блоку RFC 1918 виключно для Loopback і `/31` лінків underlay?',
          a: 'B1-B2: Ви миттєво відрізняєте трафік інфраструктури від трафіку користувачів у логах, маршрутах і правилах безпеки. Детальніше рівня Senior: окрема адресація underlay (наприклад, `10.100.0.0/22`) дає елементарну фільтрацію prefix-list (блокування витоку overlay), чисті ACL захисту Loopback (`permit 10.100.0.0/22` до control plane), зручний облік NetFlow і однозначну діагностику в таблицях маршрутів і pcap.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розподіл IP Underlay і чек-лист перевірки ECMP',
        objectives: [
          'Розрахувати непересічні пули `Loopback0` і P2P `/31` для кампусу на 250 комутаторів',
          'Перевірити відсутність витоку overlay-маршрутів read-only командами IOS-XE'
        ],
        steps: [
          'Наріжте `10.100.0.0/21` на пул `/23` для `Loopback0` (512 комутаторів) та пул `/22` для транзитних `/31` лінків (512 лінків за RFC 3021), залишивши резерв на ріст.',
          'Запишіть 4 команди для перевірки: (a) компактний IS-IS RIB, (b) нуль витоку `10.20.x.x`, (c) активні ECMP-шляхи, (d) збалансовані лічильники інтерфейсів.',
          'Поясніть, як `overload-bit` плавно відводить трафік із вузла Intermediate перед техобслуговуванням.'
        ]
      }
    },
    {
      title: 'Cele projektowe Underlay: trasowana osiągalność IP, Loopback /32, ECMP i zero tras hostów',
      designBrief:
        'Zdefiniuj ścisły kontrakt architektoniczny underlay SD-Access: szybka, prosta, bezpętlowa osiągalność Layer 3 między `Loopback0` RLOC przełączników, pełne wykorzystanie ECMP i brak zaśmiecania tablicy routingu trasami hostów.',
      overview:
        '**Złota zasada nr 1** każdego fabricu overlay brzmi: **utrzymuj underlay maksymalnie prostym i niezawodnym.** Underlay SD-Access istnieje wyłącznie po to, aby zapewnić odporną, wysoką pod względem MTU, równokosztową osiągalność IP między **Routing Locators (`Loopback0 /32`)** oraz serwerami zarządzania (Catalyst Center, ISE, WLC, NTP, Syslog). Adresy IP użytkowników i trasy hostów `/32` **nigdy** nie należą do IGP underlay.',
      keyConcepts: [
        {
          term: 'Trasowane uplinki Point-to-Point (`no switchport`)',
          detail: 'Każde łącze między przełącznikami w fabric underlay to interfejs trasowany L3 (`/30` lub `/31` wg RFC 3021) — zero BPDU STP, zero błędów przycinania VLAN na trunkach i szybkie sprzętowe haszowanie ECMP na równoległych uplinkach core/aggregation.'
        },
        {
          term: 'Mała, przewidywalna tablica routingu (zero tras hostów)',
          detail: 'W Fabric Site z 200 przełącznikami i 15 000 endpointów RIB IS-IS underlay zawiera tylko **~200 `/32` Loopbacków** oraz prefiksy P2P — a NIE 15 000 IP klientów! Rotacja urządzeń, roaming Wi-Fi i burze DHCP powodują **zero** przeliczeń SPF w underlay.'
        },
        {
          term: 'Symetryczny ECMP i unikanie polaryzacji',
          detail: 'Przy enkapsulacji VXLAN zewnętrzne porty źródłowe UDP są haszowane z entropii 5-krotki pakietu wewnętrznego (RFC 7348), co równomiernie rozkłada przepływy na łączach ECMP underlay — pod warunkiem, że sprzętowy CEF stosuje **unikalne ziarna haszowania na każdym przełączniku** (`universal` / haszowanie L4) chroniące przed polaryzacją ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obowiązkowy rozdział adresacji Underlay vs Overlay',
          detail: 'Przeznacz ciągły blok RFC 1918 wyłącznie na underlay (np. `10.100.0.0/22` na Loopbacki i `10.100.4.0/22` na łącza `/31` P2P), całkowicie oddzielony od pul użytkowników VN (`10.20.0.0/16`). Listy ACL, widoki NetFlow i filtry routingu stają się trywialne w audycie, gdy jeden prefiks oznacza „infrastrukturę”, a drugi „użytkowników”.'
        },
        {
          title: 'NIE komplikuj Underlay politykami',
          detail: 'Unikaj PBR, złożonych route-map, redystrybucji TE czy firewalli stanowych **między** węzłami Edge i Border/CP w underlay! Firewall stanowy w underlay odrzuca asymetryczne przepływy ECMP VXLAN i niszczy subsekundowy failover.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie redystrybuuj tras BGP użytkowników VN ani podsieci DHCP/endpointów do procesu IS-IS underlay. Niszczy to separację overlay, rozdmuchuje RIB/TCAM rdzenia i wywołuje burze SPF w całym kampusie przy każdym flapie podsieci Wi-Fi.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Dodając lub zmieniając łącza underlay, sprawdź zapas przepustowości alternatywnych ścieżek ECMP (`show ip route isis <rloc>`) **przed** wyłączeniem łącza (`shutdown` / drenowanie przez IS-IS `overload-bit`). Przywracanie wykonaj przez zdjęcie overload-bit lub włączenie interfejsu przy weryfikacji liczby sąsiadów.'
        }
      ],
      cliTitles: [
        'Audyt zdrowia Underlay i braku tras hostów (Simulated evidence)',
        'Weryfikacja algorytmu równoważenia CEF dla entropii VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route isis summary` wymienia tylko ~200 `/32` Loopbacków i łącza P2P; `show ip route isis | include 10.20.` zwraca pusty wynik (zero wycieku overlay); `show ip cef 10.100.0.12 detail` pokazuje 2+ równokosztowe next-hopy rozkładające przepływy VXLAN.',
      troubleshooting: [
        {
          symptom: 'Jeden z dwóch równoległych uplinków underlay 10G/25G przenosi 95% ruchu, a drugi prawie stoi bezczynnie',
          causes: [
            'Pojedynczy przepływ typu elephant haszuje się na jeden port źródłowy UDP ALBO CEF nie ma haszowania L4/universal, powodując polaryzację ECMP.',
            'Asymetryczne metryki interfejsów IS-IS (np. ręczna edycja kosztu lub niezgodna prędkość łącza po LAN Automation).'
          ],
          resolution: [
            'Sprawdź `show isis topology` i `show ip cef <rloc> detail`, potwierdzając równe metryki IGP na obu łączach.',
            'Potwierdź `ip cef load-sharing algorithm include-ports source destination` (lub zalecany hash universal), aby zewnętrzne porty UDP VXLAN rozkładały się równomiernie.'
          ]
        },
        {
          symptom: 'Tablica routingu IS-IS underlay nagle rośnie o tysiące tras po zmianie na Borderze',
          causes: [
            'Przypadkowa komenda `redistribute bgp` lub `redistribute static` w `router isis`, wyprowadzająca prefiksy overlay VN do globalnej tablicy underlay.'
          ],
          resolution: [
            'Przejrzyj `show running-config | section router isis` i natychmiast usuń niepożądaną redystrybucję.',
            'Potwierdź powrót liczby prefiksów do bazowego poziomu Loopback0 + P2P oraz stabilność sesji LISP/VXLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podsieci użytkowników i trasy hostów `/32` NIGDY nie mogą być rozgłaszane w IGP underlay SD-Access?',
          a: 'B1-B2: Ponieważ użytkowników obsługuje overlay, a trzymanie ich poza underlay zapewnia szybkość i stabilność rdzenia. Szczegóły poziomu Senior: w SD-Access mobilność i śledzenie `/32` istnieją wyłącznie w LISP HTDB. Rozgłaszanie użytkowników w IS-IS wywołuje masowy churn SPF przy burzach roamingu, marnuje FIB/TCAM rdzenia i niszczy separację awarii między transportem underlay a usługami overlay.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego NIGDY nie należy umieszczać firewalla stanowego między przełącznikami Edge i Border w underlay?',
          a: 'B1-B2: Przełączniki wysyłają pakiety VXLAN wieloma równoległymi ścieżkami, co gubi firewall stanowy. Szczegóły poziomu Senior: ECMP w underlay regularnie rozdziela wychodzące i powrotne tunele VXLAN-GPO na różne łącza. Firewall stanowy nie potrafi poprawnie analizować wewnętrznych VN/SGT, odrzuca asymetryczne zewnętrzne pakiety UDP 4789, zwiększa opóźnienia i psuje szybką konwergencję. Umieszczaj firewalle **na zewnątrz** Borderów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak enkapsulacja VXLAN osiąga równomierny rozkład ECMP na równoległych uplinkach underlay?',
          a: 'B1-B2: Przełącznik nadawczy haszuje każdą rozmowę użytkownika w inny zewnętrzny port źródłowy UDP, więc rdzeń rozkłada przepływy równomiernie. Szczegóły poziomu Senior: zgodnie z RFC 7348 wejściowy VTEP haszuje nagłówki wewnętrzne L2/L3/L4 (5-tuple) w zewnętrzny port źródłowy UDP (docelowy jest stały: `4789`). Węzły pośrednie z CEF świadomym L4 widzą unikalne krotki UDP per przepływ i rozkładają ruch bez zmiany kolejności pakietów w pojedynczej sesji TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna korzyść z przypisania osobnego bloku RFC 1918 wyłącznie dla Loopbacków i łączy `/31` underlay?',
          a: 'B1-B2: Od razu odróżniasz ruch infrastruktury od ruchu użytkowników w logach, trasach i regułach bezpieczeństwa. Szczegóły poziomu Senior: dedykowana adresacja underlay (np. `10.100.0.0/22`) umożliwia łatwe filtrowanie prefix-list (blokada wycieków overlay), czyste ACL dla Loopbacków (`permit 10.100.0.0/22` do control plane), klarowny NetFlow i jednoznaczną diagnostykę tablic routingu oraz pcap.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przydział IP Underlay i lista kontrolna weryfikacji ECMP',
        objectives: [
          'Zwymiarować nienakładające się pule `Loopback0` i P2P `/31` dla kampusu na 250 przełączników',
          'Potwierdzić zero wycieku tras overlay za pomocą poleceń read-only IOS-XE'
        ],
        steps: [
          'Podziel `10.100.0.0/21` na pulę `/23` dla `Loopback0` (512 przełączników) i `/22` dla łączy tranzytowych `/31` (512 łączy wg RFC 3021), z rezerwą na rozbudowę.',
          'Zapisz 4 polecenia weryfikujące: (a) zwarty IS-IS RIB, (b) zero wycieku `10.20.x.x`, (c) aktywne ścieżki ECMP, (d) wyrównane liczniki interfejsów.',
          'Wyjaśnij, jak `overload-bit` łagodnie wycofuje przełącznik Intermediate przed pracami serwisowymi.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. sda5c4-underlay-isis-fundamentals
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-isis-fundamentals',
    {
      title: 'Основи IS-IS Underlay: NET/NSAP, плоский Level-2, P2P і широкі метрики',
      designBrief:
        'Зрозумійте, чому Cisco LAN Automation стандартизує плоский Level-2 Integrated IS-IS із широкими метриками та лінками point-to-point, і навчіться розбирати адресацію NSAP/NET для впевненого аудиту й діагностики будь-якого underlay SD-Access.',
      overview:
        'Навіть якщо ваша команда роками працює з OSPF, Cisco SD-Access (і **LAN Automation**) стандартизує кампусний underlay на базі **Integrated IS-IS**. Працюючи безпосередньо поверх **кадрів Layer 2** (без залежності сусідства від IP-заголовка!), IS-IS дає високу стабільність, зручну **розширюваність TLV**, просту **підтримку IPv4+IPv6** і легке масштабування **плоского Level-2** на сотні комутаторів.',
      keyConcepts: [
        {
          term: 'Структура NET / NSAP (`49.0001.1010.0000.0012.00`)',
          detail: 'Кожен маршрутизатор IS-IS потребує унікального **Network Entity Title (NET)**: `AFI` (`49` = приватний локальний), `Area ID` (`0001`), **6-байтний `System ID`** (зазвичай доповнений нулями `Loopback0`, наприклад `10.100.0.12` -> `0101.0000.0012`!) та `NSEL` (`00` = сам маршрутизатор). **Дублювання System ID ламає всю базу LSP!**'
        },
        {
          term: 'Плоский дизайн Level-2 (одна область)',
          detail: 'LAN Automation налаштовує **`is-type level-2-only`** на кожному комутаторі Fabric Site з єдиним Area ID (типово `49.0001`). Відсутність меж Level-1/Level-2 усуває витоки маршруту за замовчуванням, неоптимальні виходи та складну діагностику ATT-біта в межах одного кампусу.'
        },
        {
          term: 'Point-to-Point (`isis network point-to-point`) і широкі метрики',
          detail: 'Переведення маршрутизованих Ethernet-аплінків у режим **`point-to-point`** пропускає вибори **DIS (Designated IS)**, зменшує службовий обмін CSNP/PSNP і вдвічі прискорює встановлення сусідства. **`metric-style wide`** (RFC 5305, 24-бітна метрика замість застарілої 6-бітної narrow до 63!) дозволяє коректно відображати смугу пропускання й сумісна з сучасними TLV/TE/SR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому IS-IS краще за OSPF для автоматизованого underlay фабрики',
          detail: 'IS-IS відокремлює доступність протоколу маршрутизації (кадри CLNS Layer-2 IIH) від IP-адресації, зменшуючи крайні випадки при зміні IP під час bootstrap PnP. Нові адресні сімейства (IPv6 underlay) чисто додаються через наявні TLV, а кожен маршрутизатор у плоскому L2-домені тримає компактну ідентичну базу LSP із меншою кількістю типів записів, ніж OSPF LSA 1–7.'
        },
        {
          title: 'Пастка метрики за замовчуванням (`10` на кожному лінку!)',
          detail: 'За замовчуванням у Cisco IOS-XE **кожен** інтерфейс IS-IS отримує метрику **`10`** незалежно від того, чи це `1G`, `10G`, `25G` чи `100G`! Якщо шафа має основний лінк `10G` і резервний `1G` без явного налаштування `isis metric` або `auto-cost`, IS-IS вважає їх **рівноцінними** ECMP і миттєво переповнює лінк `1G`!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'НЕ змішуйте сусідів із `metric-style narrow` (старе значення за замовчуванням!) та `metric-style wide` в одному домені IS-IS — маршрутизатори з різними стилями метрик не можуть коректно встановити префікси один одного (TLV 2/128 проти 22/135). Завжди стандартизуйте `metric-style wide` глобально до додавання комутаторів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Ніколи не змінюйте `is-type` або `net` на живому Core/Border без перевіреного out-of-band консольного доступу — зміна **NET/System ID** негайно розриває **усі** сусідства й скидає LSP маршрутизатора. Відкат виконується поверненням попередньої команди `net`.'
        }
      ],
      cliTitles: [
        'Базова конфігурація плоского Level-2 IS-IS Underlay (Simulated evidence)',
        'Команди аудиту сусідства IS-IS, широких метрик і LSDB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show isis neighbors detail` підтверджує сусідство `L2` `UP` у режимі P2P (без виборів DR/DIS) із відповідними широкими метриками TLV; `show isis database verbose` відображає записи `IP-Extended` (TLV 135) для `/32` `Loopback0` та узгоджене зіставлення hostname-до-System-ID.',
      troubleshooting: [
        {
          symptom: 'Два комутатори встановлюють сусідство IS-IS (`UP`), але маршрути відсутні у `show ip route isis`',
          causes: [
            'Один комутатор працює з `metric-style narrow` (TLV 128), а інший із `metric-style wide` (TLV 135), тож SPF ігнорує чужий TLV.',
            'Відсутня команда `ip router isis` на `Loopback0` або пропущено `passive-interface`.'
          ],
          resolution: [
            'Виконайте `show isis database verbose` і підтвердьте, що обидва комутатори анонсують `Extended IP Reachability` (TLV 135) під `metric-style wide`.',
            'Стандартизуйте `metric-style wide` на кожному вузлі Fabric Site та перевірте `ip router isis` і `passive-interface Loopback0`.'
          ]
        },
        {
          symptom: 'Сусідство IS-IS постійно флапає між `INIT` і `DOWN` або не обирає DIS на Ethernet-лінку',
          causes: [
            'Одна сторона налаштована як `isis network point-to-point`, а інша лишилася в режимі `broadcast` (за замовчуванням для Ethernet).',
            'Невідповідність `clns mtu` / фізичного L2 MTU призводить до тихого відкидання доповнених (padded) IIH Hello.'
          ],
          resolution: [
            'Перевірте `show clns interface <if>` на **обох** кінцях: має збігатися `Network type: point-to-point` та однаковий L2/CLNS MTU.',
            'Застосуйте `isis network point-to-point` на обох маршрутизованих кінцях і переконайтеся, що `show isis neighbors` стабільно у стані `UP`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Розшифруйте IS-IS NET `49.0001.0101.0000.0012.00` на чотири частини та поясніть, навіщо Cisco кодує Loopback0 у System ID.',
          a: 'B1-B2: Він містить приватний префікс, номер області, унікальний ID комутатора та кінцевий селектор `00`. Детальніше рівня Senior: `49` = AFI (приватне локальне сімейство адрес), `0001` = Area ID, `0101.0000.0012` = 6-байтний System ID (доповнений нулями запис IP `10.100.0.12` -> `010.100.000.012`), `00` = NSEL (сам процес маршрутизатора). Кодування Loopback0 гарантує унікальність і дозволяє миттєво зіставляти LSP з IP комутаторів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SD-Access налаштовує `is-type level-2-only` замість класичної ієрархії областей Level-1/Level-2?',
          a: 'B1-B2: Єдиний плоский домен Level-2 простіший, уникає помилок міжобласної маршрутизації та легко масштабується на сотні комутаторів кампусу. Детальніше рівня Senior: underlay SD-Access містить лише `/32` Loopback і P2P-лінки — це легко вміщується в одну плоску базу L2 LSP (100–1 000 маршрутизаторів). Відсутність меж L1/L2 усуває неоптимальні виходи через ATT-біт, пастки міжобласної агрегації (які ламають перевірки `/32` RLOC!) і зайву операційну складність.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `metric-style wide` обовʼязковий у сучасних underlay IS-IS замість застарілих narrow-метрик?',
          a: 'B1-B2: Застарілі narrow-метрики обмежують вартість інтерфейсу числом 63 і не підтримують сучасні розширення протоколу. Детальніше рівня Senior: широкі метрики RFC 5305 розширюють вартість до 24 біт (до ~16.7 млн) і вводять TLV 22/135 із підтримкою TE, sub-TLV, Segment Routing та чіткої диференціації 1G/10G/25G/100G. Змішування narrow і wide ламає встановлення префіксів навіть за сусідства у стані `UP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо комутатор має один аплінк 10G та один резервний 1G зі стандартними налаштуваннями IS-IS в IOS-XE?',
          a: 'B1-B2: IS-IS вважатиме обидва лінки рівними й відправить половину трафіку повільним каналом 1G! Детальніше рівня Senior: на відміну від формули reference bandwidth в OSPF, IS-IS на IOS-XE за замовчуванням дає **кожному** інтерфейсу метрику `10` незалежно від швидкості. Без явного підвищення метрики на 1G (`isis metric 100 level-2`) або `auto-cost` ECMP відправить 50% трафіку на 1G, спричинивши затори та дропи.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Робочий зошит кодування IS-IS NET і широких метрик',
        objectives: [
          'Точно перевести 4 адреси `Loopback0` у валідні рядки NET',
          'Призначити детерміновані широкі метрики для лінків 1G/10G/25G/100G'
        ],
        steps: [
          'Перетворіть `10.100.0.1`, `10.100.0.15`, `10.100.0.102` і `10.100.1.254` на коректні доповнені нулями адреси NET `49.0001.xxxx.xxxx.xxxx.00`.',
          'Складіть корпоративну таблицю метрик IS-IS для лінків `100G`, `40G`, `25G`, `10G` і `1G`, щоб рівношвидкісні канали балансували через ECMP, а повільні лишалися резервом.',
          'Напишіть фрагмент перевірки як режиму `point-to-point`, так і анонсів широких метрик `TLV 135`.'
        ]
      }
    },
    {
      title: 'Podstawy IS-IS Underlay: NET/NSAP, płaski Level-2, P2P i szerokie metryki',
      designBrief:
        'Opanuj powody, dla których Cisco LAN Automation standaryzuje płaski Level-2 Integrated IS-IS z szerokimi metrykami i łączami point-to-point, oraz naucz się dekodować adresację NSAP/NET do pewnego audytu i diagnostyki underlay SD-Access.',
      overview:
        'Nawet jeśli Twój zespół na co dzień pracuje z OSPF, Cisco SD-Access (i **LAN Automation**) standaryzuje kampusowy underlay na **Integrated IS-IS**. Działając bezpośrednio nad **ramkami Layer 2** (bez zależności sąsiedztwa od nagłówka IP!), IS-IS zapewnia wysoką stabilność, czystą **rozszerzalność TLV**, łatwe **wsparcie IPv4+IPv6** oraz proste skalowanie **płaskiego Level-2** na setki przełączników.',
      keyConcepts: [
        {
          term: 'Struktura NET / NSAP (`49.0001.1010.0000.0012.00`)',
          detail: 'Każdy router IS-IS wymaga unikalnego **Network Entity Title (NET)**: `AFI` (`49` = prywatny lokalny), `Area ID` (`0001`), **6-bajtowy `System ID`** (zwykle uzupełniony zerami `Loopback0`, np. `10.100.0.12` -> `0101.0000.0012`!) oraz `NSEL` (`00` = sam router). **Duplikat System ID psuje całą bazę LSP!**'
        },
        {
          term: 'Płaski projekt Level-2 (jedna strefa)',
          detail: 'LAN Automation konfiguruje **`is-type level-2-only`** na każdym przełączniku Fabric Site z jednym Area ID (typowo `49.0001`). Brak granic Level-1/Level-2 eliminuje wycieki trasy domyślnej, nieoptymalne wyjścia i złożoną diagnostykę bitu ATT w obrębie jednego kampusu.'
        },
        {
          term: 'Point-to-Point (`isis network point-to-point`) i szerokie metryki',
          detail: 'Ustawienie trasowanych uplinków Ethernet jako **`point-to-point`** pomija wybory **DIS (Designated IS)**, redukuje wymianę CSNP/PSNP i skraca o połowę czas ustalania sąsiedztwa. **`metric-style wide`** (RFC 5305, 24-bitowa metryka zamiast 6-bitowej narrow maks. 63!) pozwala na koszty proporcjonalne do pasma i nowoczesne rozszerzenia TLV/TE/SR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego IS-IS wygrywa z OSPF w zautomatyzowanym underlay fabricu',
          detail: 'IS-IS oddziela osiągalność protokołu routingu (ramki CLNS Layer-2 IIH) od adresacji IP — ograniczając problemy podczas zmian IP w bootstrapie PnP. Nowe rodziny adresowe (IPv6 underlay) gładko wpinają się w TLV, a każdy router w płaskiej domenie L2 utrzymuje zwartą, identyczną bazę LSP z mniejszą liczbą typów niż LSA 1–7 w OSPF.'
        },
        {
          title: 'Pułapka domyślnej metryki (`10` na każdym łączu!)',
          detail: 'Domyślnie w Cisco IOS-XE **każdy** interfejs IS-IS ma metrykę **`10`** niezależnie od prędkości `1G`, `10G`, `25G` czy `100G`! Jeśli szafa ma główny uplink `10G` i zapasowy `1G` bez jawnego `isis metric` lub `auto-cost`, IS-IS traktuje je jako **równokosztowy** ECMP i natychmiast zatyka łącze `1G`!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'NIE mieszaj sąsiadów z `metric-style narrow` (stare ustawienie domyślne!) oraz `metric-style wide` w tej samej domenie IS-IS — routery o niezgodnych stylach metryk nie zainstalują wzajemnych prefiksów (TLV 2/128 vs 22/135). Zawsze ujednolić `metric-style wide` globalnie przed dodaniem przełączników.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Nigdy nie zmieniaj `is-type` ani `net` na aktywnym Core/Border bez sprawdzonego dostępu konsolowego out-of-band — zmiana **NET/System ID** natychmiast zrywa **wszystkie** sąsiedztwa i resetuje LSP routera. Rollback polega na przywróceniu poprzedniej linii `net`.'
        }
      ],
      cliTitles: [
        'Bazowa konfiguracja płaskiego Level-2 IS-IS Underlay (Simulated evidence)',
        'Polecenia audytu sąsiedztwa IS-IS, szerokich metryk i LSDB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show isis neighbors detail` potwierdza sąsiedztwo `L2` `UP` w trybie P2P (brak wyborów DR/DIS) z pasującymi szerokimi TLV; `show isis database verbose` pokazuje `IP-Extended` (TLV 135) dla `/32` `Loopback0` i spójne mapowanie hostname-do-System-ID.',
      troubleshooting: [
        {
          symptom: 'Dwa przełączniki tworzą sąsiedztwo IS-IS (`UP`), ale brakuje tras w `show ip route isis`',
          causes: [
            'Jeden przełącznik działa z `metric-style narrow` (TLV 128), a sąsiad z `metric-style wide` (TLV 135), więc SPF ignoruje obcy TLV osiągalności.',
            'Brak `ip router isis` na `Loopback0` lub pominięty `passive-interface`.'
          ],
          resolution: [
            'Uruchom `show isis database verbose` i potwierdź, że oba przełączniki rozgłaszają `Extended IP Reachability` (TLV 135) pod `metric-style wide`.',
            'Ujednolić `metric-style wide` na każdym węźle Fabric Site i zweryfikuj `ip router isis` oraz `passive-interface Loopback0`.'
          ]
        },
        {
          symptom: 'Sąsiedztwo IS-IS stale flapa między `INIT` i `DOWN` lub nie wybiera DIS na łączu Ethernet',
          causes: [
            'Jedna strona skonfigurowała `isis network point-to-point`, a druga pozostała domyślnie jako `broadcast` (Ethernet LAN).',
            'Niezgodność `clns mtu` / fizycznego L2 MTU powoduje ciche odrzucanie dopełnionych (padded) ramek IIH Hello.'
          ],
          resolution: [
            'Sprawdź `show clns interface <if>` po **obu** stronach pod kątem zgodności `Network type: point-to-point` i jednakowego L2/CLNS MTU.',
            'Zastosuj `isis network point-to-point` na obu trasowanych końcach i potwierdź stabilny stan `UP` w `show isis neighbors`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Rozkoduj IS-IS NET `49.0001.0101.0000.0012.00` na cztery części i wyjaśnij, dlaczego Cisco wpisuje Loopback0 do System ID.',
          a: 'B1-B2: Zawiera prywatny prefiks, numer obszaru, unikalny identyfikator przełącznika i końcowy selektor `00`. Szczegóły poziomu Senior: `49` = AFI (prywatna lokalna rodzina adresowa), `0001` = Area ID, `0101.0000.0012` = 6-bajtowy System ID (uzupełniona zerami postać IP `10.100.0.12` -> `010.100.000.012`), `00` = NSEL (sam proces routera). Zakodowanie Loopback0 gwarantuje unikalność i błyskawiczne mapowanie LSP na IP przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego SD-Access konfiguruje `is-type level-2-only` zamiast klasycznej hierarchii obszarów Level-1/Level-2?',
          a: 'B1-B2: Pojedyncza płaska domena Level-2 jest prostsza, unika błędów między obszarami i łatwo skaluje się na setki przełączników. Szczegóły poziomu Senior: kampusowy underlay przechowuje tylko Loopbacki `/32` i łącza P2P — bez problemu mieści się w jednej bazie L2 LSP (100–1 000 routerów). Pominięcie granic L1/L2 eliminuje nieoptymalne wyjścia ATT-bit, pułapki sumaryzacji międzyobszarowej (łamiące sprawdzanie `/32` RLOC!) i zbędną złożoność.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `metric-style wide` jest obowiązkowy w nowoczesnych underlayach IS-IS zamiast starych metryk narrow?',
          a: 'B1-B2: Stare metryki narrow ograniczają koszt interfejsu do 63 i nie mają nowoczesnych rozszerzeń protokołu. Szczegóły poziomu Senior: szerokie metryki RFC 5305 powiększają koszt do 24 bitów (do ~16.7 mln) i wprowadzają TLV 22/135 wspierające TE, sub-TLV, Segment Routing i klarowne rozróżnienie 1G/10G/25G/100G. Mieszanie narrow i wide uniemożliwia instalację prefiksów nawet przy sąsiedztwie w stanie `UP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy przełącznik ma jeden uplink 10G i jeden zapasowy 1G przy domyślnych ustawieniach IS-IS w IOS-XE?',
          a: 'B1-B2: IS-IS uzna oba łącza za równe i skieruje połowę ruchu powolnym łączem 1G! Szczegóły poziomu Senior: w odróżnieniu od wzoru reference bandwidth w OSPF, IS-IS w IOS-XE nadaje **każdemu** interfejsowi domyślną metrykę `10` niezależnie od pasma. Bez jawnego podniesienia kosztu 1G (`isis metric 100 level-2`) lub `auto-cost` ECMP skieruje 50% ruchu w 1G, wywołując zatory i dropy.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ćwiczenie kodowania IS-IS NET i tabeli szerokich metryk',
        objectives: [
          'Dokładnie przekształcić 4 adresy `Loopback0` w poprawne ciągi NET',
          'Przypisać deterministyczne szerokie metryki dla łączy 1G/10G/25G/100G'
        ],
        steps: [
          'Przekształć `10.100.0.1`, `10.100.0.15`, `10.100.0.102` i `10.100.1.254` na poprawne uzupełnione zerami adresy NET `49.0001.xxxx.xxxx.xxxx.00`.',
          'Zdefiniuj korporacyjną tabelę metryk IS-IS dla łączy `100G`, `40G`, `25G`, `10G` i `1G`, zapewniając ECMP dla równych prędkości oraz tryb zapasowy dla wolniejszych.',
          'Zapisz polecenia weryfikujące zarówno tryb `point-to-point`, jak i rozgłaszanie szerokich metryk `TLV 135`.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. sda5c4-underlay-lan-automation
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-lan-automation',
    {
      title: 'Процес виявлення LAN Automation, PnP, Seed/Peer комутатори та адресація /30-/31',
      designBrief:
        'Простежте точний покроковий процес bootstrap LAN Automation у Cisco Catalyst Center — від заводського виявлення PnP через тимчасовий DHCP-сервер Seed/Peer і підняття IS-IS до виділення лінків `/31` та коректної зупинки автоматизації без ризику небажаного виявлення.',
      overview:
        '**LAN Automation** — це рушій zero-touch у Catalyst Center, який автоматично перетворює нові комутатори Catalyst 9000 із **заводськими налаштуваннями** на повністю маршрутизований **IS-IS underlay** плоского Level-2 з MTU 9100. Знання кожного кроку — агента PnP, тимчасового DHCP-пулу на Seed, призначення Loopback і переходу на `/30` чи `/31` — дозволяє лагодити завислі сесії за хвилини замість перезапуску навмання.',
      keyConcepts: [
        {
          term: 'Seed Switch проти Peer Seed проти Discovered Switch',
          detail: '**Primary Seed** уже виявлений і керований Catalyst Center і напряму підключений до нових заводських комутаторів (до **2 хопів** на стандартну сесію LAN Automation!). **Peer Seed** додає резервування active/active (SVL або два окремі ядра), щоб нові шафи автоматично будували резервні ECMP-аплінки.'
        },
        {
          term: 'Внутрішній процес bootstrap PnP',
          detail: '1) Catalyst Center налаштовує **тимчасовий DHCP-сервер/пул** + SVI/temp VLAN на Seed і передає Option 43 з IP Catalyst Center. 2) Заводські комутатори завантажуються, отримують тимчасовий IP і звертаються до PnP. 3) Catalyst Center налаштовує `Loopback0`, **MTU 9100**, **IS-IS** і маршрутизовані P2P-лінки `/30` або `/31`, а потім **видаляє** тимчасовий DHCP/SVI після натискання **Stop**!'
        },
        {
          term: 'Ефективність адресації: `/31` (RFC 3021) проти `/30`',
          detail: 'Сучасні версії Catalyst Center за замовчуванням обирають **лінки point-to-point `/31`** (2 робочі IP на лінк замість 4 IP у `/30`), скорочуючи витрату пулу underlay **удвічі** — критично для великих кампусів на 500 комутаторів!'
        }
      ],
      architectureDetails: [
        {
          title: 'Сувора вимога «Day-0 / Factory-Default»',
          detail: 'Комутатори, які виявляються, **мусять мати нульовий startup-config** (або `write erase` + `reload` без `vlan.dat`), щоб Cisco **PnP** запустився автоматично! Будь-яке наявне імʼя хоста, блок AAA чи статичний IP зупиняють PnP і залишають LAN Automation на `0 devices discovered`.'
        },
        {
          title: 'Чому ОБОВʼЯЗКОВО натискати «Stop» одразу після завершення виявлення',
          detail: 'Активна сесія LAN Automation лишає тимчасовий пул PnP/DHCP і відкриту конфігурацію виявлення на портах Seed! Кнопка **Stop** чисто прибирає тимчасові SVI/DHCP, фіксує лінки в остаточному маршрутизованому режимі IS-IS P2P і переводить комутатори в інвентар Catalyst Center зі статусом **Managed**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не обирайте **робочий маршрутизований аплінк** або транк із живими користувачами як порт виявлення Seed LAN Automation — Catalyst Center тимчасово змінює конфігурацію портів і може ізолювати активні VLAN! Використовуйте лише вільні порти Seed або затверджене вікно greenfield.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо сесія LAN Automation зависла посередині: (1) збережіть лог завдань Catalyst Center і `show run | section dhcp|Vlan` на Seed, (2) натисніть **Stop** у UI для чистого відкату тимчасових налаштувань Seed, (3) підключіться консоллю до завислого Day-0 комутатора й перевірте `show pnp trace` / `show ip interface brief` перед повторним очищенням.'
        }
      ],
      cliTitles: [
        'Інспекція тимчасового DHCP та Option 43 на Seed Switch (Simulated evidence)',
        'Діагностика виявлення PnP на заводському комутаторі (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): під час активної сесії `show ip dhcp binding` показує нові комутатори з тимчасовими IP та Option 43 на Catalyst Center (`192.0.2.10`); після натискання **Stop** тимчасові привʼязки зникають, аплінки переходять у маршрутизовані `10.100.4.x/31` P2P з `mtu 9100`, а `show isis neighbors` показує `UP`.',
      troubleshooting: [
        {
          symptom: 'LAN Automation зависає на «0 devices discovered» попри підключення 10 нових Catalyst 9300 до Seed',
          causes: [
            'Комутатори вже налаштовувалися раніше (не заводський стан), тому автоматичний PnP вимкнено.',
            'У пулі немає вільних IP, Option 43 недоступний (фаєрвол/ACL блокує TCP/443 або TCP/80 до Catalyst Center) або обрано неправильні порти Seed.'
          ],
          resolution: [
            'З консолі одного комутатора перевірте, що `show startup-config` порожній (`PnP` активний), і перегляньте `show ip interface brief` на наявність тимчасового DHCP.',
            'Перевірте, що фаєрвол дозволяє `TCP/80` і `TCP/443` із пулу LAN Automation напряму до VIP Catalyst Center (`192.0.2.10`).'
          ]
        },
        {
          symptom: 'LAN Automation виявляє комутатори, але після Stop один аплінк не встановлює сусідство IS-IS',
          causes: [
            'Лінка підключено до пари волокна **Peer** із перевернутою полярністю/слабким оптичним Rx або перевищено глибину 2 хопів.',
            'Частковий таймаут завдання Catalyst Center залишив один кінець у тимчасовому VLAN, тоді як інший перейшов у L3 `/31`.'
          ],
          resolution: [
            'Перевірте `show interfaces <if> status`, `show interfaces <if> transceiver` і порівняйте `show run interface <if>` на обох кінцях.',
            'Обережно очистіть залишкову конфігурацію або виконайте точкову сесію LAN Automation / ручне вирівнювання L3 IS-IS P2P за зразком сусідніх лінків.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть ключові кроки, які виконує Catalyst Center LAN Automation для перетворення заводських комутаторів на IS-IS underlay.',
          a: 'B1-B2: Він піднімає тимчасовий DHCP на Seed-комутаторі, дозволяє новим комутаторам автоматично завантажити налаштування через PnP і перетворює лінки на постійні маршрутизовані IS-IS. Детальніше рівня Senior: (1) Seed отримує тимчасовий DHCP-пул + Option 43 з IP Catalyst Center. (2) Day-0 комутатори отримують IP і реєструються у PnP по HTTPS. (3) Catalyst Center заливає `Loopback0`, hostname, облікові дані, MTU 9100 та IS-IS. (4) Натискання Stop видаляє тимчасовий DHCP і перемикає порти у `/30` або `/31` P2P IS-IS.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому нові підключені комутатори мусять бути строго у заводському стані (без startup-config) для LAN Automation?',
          a: 'B1-B2: Тому що Cisco Plug and Play (PnP) автоматично запускається лише на «чистому» комутаторі. Детальніше рівня Senior: за наявності старого `startup-config`, блоку AAA чи статичного VLAN/IP агент PnP Discovery не надсилає запити DHCP Option 43/60 і не приймає шаблони Catalyst Center. Видалення `startup-config` і `vlan.dat` із перезавантаженням повертає стан Day-0.',
          difficulty: 'Senior'
        },
        {
          q: 'Який операційний ризик виникає, якщо забути натиснути «Stop» після завершення виявлення в LAN Automation?',
          a: 'B1-B2: На комутаторі Seed лишаються активними тимчасові налаштування виявлення DHCP. Детальніше рівня Senior: відкрита сесія утримує тимчасові discovery SVI/DHCP-пули на обраних інтерфейсах — це лишає сміттєву конфігурацію, ламає перевірки комплаєнсу, блокує остаточне прибирання частини P2P-лінків і створює ризик випадкового захоплення або збою, якщо технік підключить інший чистий комутатор у порт Seed.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому LAN Automation віддає перевагу підмережам `/31` замість `/30` для аплінків point-to-point?',
          a: 'B1-B2: `/31` заощаджує половину IP-адрес на кожному лінку між двома комутаторами. Детальніше рівня Senior: за RFC 3021 підмережа `/31` використовує обидві адреси (немає втрачених адрес мережі й broadcast), потребуючи лише 2 IP на лінк замість 4 — удвічі зменшуючи витрату пулу underlay у великих кампусах із сотнями паралельних аплінків.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Передпольотний чек-лист для хвилі LAN Automation із двома Seed',
        objectives: [
          'Запобігти топ-5 зависанням LAN Automation до роботи із залізом',
          'Розрахувати точний розмір пулу `/24` або `/22` для 60 комутаторів і 120 аплінків'
        ],
        steps: [
          'Обчисліть потребу в IP для 60 нових Edge-комутаторів: 60 `Loopback0 /32` + 120 P2P-лінків із `/31` проти `/30`.',
          'Перелічіть 5 перевірок портів фаєрвола між пулом LAN Automation і VIP Catalyst Center (`TCP/80`, `TCP/443`, `UDP/67-68`, `ICMP`, `NTP UDP/123`).',
          'Складіть чітку процедуру Stop-and-Verify, що підтверджує чисте видалення тимчасових пулів DHCP.'
        ]
      }
    },
    {
      title: 'Przepływ odkrywania LAN Automation, PnP, przełączniki Seed/Peer i adresacja /30-/31',
      designBrief:
        'Prześledź krok po kroku bootstrap LAN Automation w Cisco Catalyst Center — od fabrycznego odkrywania PnP przez tymczasowy serwer DHCP Seed/Peer i zestawienie IS-IS po przydział łączy `/31` oraz bezpieczne zatrzymanie automatyzacji.',
      overview:
        '**LAN Automation** to mechanizm zero-touch w Catalyst Center automatycznie przekształcający nowe, **fabrycznie czyste** przełączniki Catalyst 9000 w pełni trasowany, płaski Level-2 **IS-IS underlay** z MTU 9100. Opanowanie każdego kroku — agenta PnP, tymczasowej puli DHCP na Seed, nadania Loopbacka i przejścia na `/30` lub `/31` — pozwala diagnozować zablokowane sesje w minuty zamiast bezcelowo je restartować.',
      keyConcepts: [
        {
          term: 'Seed Switch vs Peer Seed vs Discovered Switch',
          detail: '**Primary Seed** jest już zarządzany przez Catalyst Center i łączy się bezpośrednio z nowymi fabrycznymi przełącznikami (do **2 skoków** w standardowej sesji LAN Automation!). **Peer Seed** dodaje redundancję active/active (SVL lub dwa osobne rdzenie), aby nowe szafy automatycznie budowały redundantne uplinki ECMP.'
        },
        {
          term: 'Wewnętrzny przepływ bootstrapu PnP',
          detail: '1) Catalyst Center tworzy **tymczasowy serwer/pulę DHCP** + SVI/temp VLAN na Seed z Option 43 wskazującą IP Catalyst Center. 2) Fabryczne przełączniki startują, pobierają tymczasowe IP i łączą się z PnP. 3) Catalyst Center wdraża `Loopback0`, **MTU 9100**, **IS-IS** oraz trasowane łącza P2P `/30` lub `/31`, a po kliknięciu **Stop** **usuwa** tymczasowe DHCP/SVI!'
        },
        {
          term: 'Efektywność adresacji: `/31` (RFC 3021) vs `/30`',
          detail: 'Nowoczesne wydania Catalyst Center domyślnie używają **łączy point-to-point `/31`** (2 użyteczne IP na łącze vs 4 IP w `/30`), zmniejszając zużycie puli underlay o **połowę** — kluczowe w dużych kampusach na 500 przełączników!'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścisły wymóg „Day-0 / Factory-Default”',
          detail: 'Odkrywane przełączniki **muszą mieć zerowy startup-config** (lub `write erase` + `reload` bez `vlan.dat`), aby Cisco **PnP** uruchomił się automatycznie! Jakakolwiek istniejąca nazwa hosta, linia AAA czy statyczne IP uciszają PnP i blokują LAN Automation na `0 devices discovered`.'
        },
        {
          title: 'Dlaczego MUSISZ kliknąć „Stop” natychmiast po odkryciu',
          detail: 'Pozostawienie działającej LAN Automation utrzymuje tymczasową pulę PnP/DHCP i otwartą konfigurację discovery na portach Seed! Kliknięcie **Stop** czysto usuwa tymczasowe SVI/DHCP, utrwala łącza w docelowym trybie trasowanego IS-IS P2P i dodaje przełączniki do inwentarza jako **Managed**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wybieraj **produkcyjnego trasowanego uplinku** lub trunku z aktywnymi użytkownikami jako portu discovery Seed — Catalyst Center tymczasowo zmienia konfigurację portów i może odciąć działające VLAN! Wyznaczaj wyłącznie wolne porty Seed lub działaj w zatwierdzonym oknie greenfield.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Jeśli sesja LAN Automation utknie w połowie: (1) zapisz log zadania Catalyst Center i `show run | section dhcp|Vlan` na Seed, (2) kliknij **Stop** w UI, aby wycofać tymczasowe ustawienia Seed, (3) zaloguj się przez konsolę do zablokowanego przełącznika Day-0 i sprawdź `show pnp trace` / `show ip interface brief` przed kolejnym czyszczeniem.'
        }
      ],
      cliTitles: [
        'Inspekcja tymczasowego DHCP i Option 43 na Seed Switch (Simulated evidence)',
        'Diagnostyka odkrywania PnP na fabrycznym przełączniku (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): podczas aktywnej sesji `show ip dhcp binding` wylicza uruchamiane przełączniki z Option 43 kierującą do Catalyst Center (`192.0.2.10`); po kliknięciu **Stop** tymczasowe dzierżawy znikają, uplinki przechodzą w trasowane `10.100.4.x/31` P2P z `mtu 9100`, a `show isis neighbors` pokazuje `UP`.',
      troubleshooting: [
        {
          symptom: 'LAN Automation tkwi na „0 devices discovered” mimo podłączenia 10 nowych Catalyst 9300 do Seed',
          causes: [
            'Przełączniki były wcześniej konfigurowane (nie są w stanie fabrycznym), co wyłącza automatyczny PnP.',
            'Brak wolnych adresów w puli, niedostępna Option 43 (firewall/ACL blokuje TCP/443 lub TCP/80 do Catalyst Center) lub błędnie wybrane porty Seed.'
          ],
          resolution: [
            'Przez konsolę sprawdź pusty `show startup-config` (`PnP` aktywny) i obecność tymczasowej dzierżawy w `show ip interface brief`.',
            'Potwierdź, że firewall przepuszcza `TCP/80` i `TCP/443` z puli LAN Automation wprost do VIP Catalyst Center (`192.0.2.10`).'
          ]
        },
        {
          symptom: 'LAN Automation odkrywa przełączniki, lecz po kliknięciu Stop jeden uplink nie zestawia sąsiedztwa IS-IS',
          causes: [
            'Łącze podpięte do pary światłowodów **Peer** z odwróconą polaryzacją/słabym Rx optycznym lub przekroczeniem 2 skoków.',
            'Częściowy timeout zadania Catalyst Center zostawił jeden koniec w tymczasowym VLAN, a drugi w L3 `/31`.'
          ],
          resolution: [
            'Sprawdź `show interfaces <if> status`, `show interfaces <if> transceiver` i porównaj `show run interface <if>` po obu stronach.',
            'Wyczyść pozostałą konfigurację lub wykonaj celowaną sesję LAN Automation / ręczne wyrównanie L3 IS-IS P2P względem sąsiednich łączy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz główne kroki wykonywane przez Cisco Catalyst Center LAN Automation, by zamienić fabryczne przełączniki w IS-IS underlay.',
          a: 'B1-B2: Uruchamia tymczasowy serwer DHCP na przełączniku Seed, pozwala nowym urządzeniom pobrać konfigurację przez PnP, a potem zamienia łącza w stałe trasowane IS-IS. Szczegóły poziomu Senior: (1) Seed otrzymuje tymczasową pulę DHCP + Option 43 z adresem Catalyst Center. (2) Przełączniki Day-0 dostają IP i rejestrują się w PnP po HTTPS. (3) Catalyst Center wysyła `Loopback0`, hostname, poświadczenia, MTU 9100 i IS-IS. (4) Kliknięcie Stop usuwa tymczasowy DHCP i przełącza porty na `/30` lub `/31` P2P IS-IS.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nowo podłączone przełączniki muszą być ściśle fabryczne (bez startup-config) dla LAN Automation?',
          a: 'B1-B2: Ponieważ Cisco Plug and Play (PnP) startuje automatycznie tylko na czystym przełączniku. Szczegóły poziomu Senior: przy istniejącym `startup-config`, sekcji AAA lub statycznym VLAN/IP agent PnP Discovery nie wysyła żądań DHCP Option 43/60 i ignoruje szablony claimingu Catalyst Center. Wyczyszczenie `startup-config` i `vlan.dat` z restartem przywraca stan Day-0.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko operacyjne wiąże się z zapomnieniem kliknięcia „Stop” po zakończeniu odkrywania w LAN Automation?',
          a: 'B1-B2: Pozostawia aktywne tymczasowe ustawienia odkrywania DHCP na przełączniku Seed. Szczegóły poziomu Senior: trwająca sesja utrzymuje tymczasowe discovery SVI/pule DHCP na wybranych interfejsach — zostawiając zbędną konfigurację, psując compliance, blokując finalne sprzątanie części łączy P2P oraz ryzykując przypadkowe przejęcie lub awarię po podłączeniu kolejnego czystego przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego LAN Automation preferuje podsieci `/31` zamiast `/30` dla uplinków point-to-point?',
          a: 'B1-B2: `/31` oszczędza połowę adresów IP na każdym łączu między dwoma przełącznikami. Szczegóły poziomu Senior: zgodnie z RFC 3021 podsieć `/31` wykorzystuje oba adresy (bez zmarnowanego adresu sieci i broadcastu), wymagając tylko 2 IP na łącze zamiast 4 — dwukrotnie wolniej wyczerpując pulę underlay w dużych kampusach.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Lista przedstartowa dla fali LAN Automation z parą Seed',
        objectives: [
          'Wykluczyć top-5 blokad LAN Automation przed podłączeniem sprzętu',
          'Wyliczyć dokładny rozmiar puli `/24` lub `/22` dla 60 przełączników i 120 uplinków'
        ],
        steps: [
          'Oblicz zapotrzebowanie IP dla 60 nowych przełączników Edge: 60 `Loopback0 /32` + 120 łączy P2P w wariancie `/31` vs `/30`.',
          'Wypisz 5 testów portów firewalla między pulą LAN Automation a VIP Catalyst Center (`TCP/80`, `TCP/443`, `UDP/67-68`, `ICMP`, `NTP UDP/123`).',
          'Napisz krótką procedurę Stop-and-Verify potwierdzającą czyste usunięcie tymczasowych pul DHCP.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. sda5c4-underlay-manual-vs-lanauto
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-manual-vs-lanauto',
    {
      title: 'Ручний та brownfield Underlay проти LAN Automation: критерії вибору та пастки дрейфу',
      designBrief:
        'Обʼєктивно обирайте між LAN Automation (greenfield) і ручним/автоматизованим CLI underlay для brownfield (OSPF/EIGRP/IS-IS), враховуючи ризики конфігураційного дрейфу та вимоги співіснування.',
      overview:
        'Не кожне підприємство може стерти 150 робочих шаф до заводських налаштувань! Cisco SD-Access **підтримує будь-який маршрутизований IP underlay** (IS-IS, OSPF, EIGRP або навіть BGP), доки **кожен `Loopback0 /32` доступний із jumbo MTU 9100**. Вибір між **LAN Automation** і **ручним/brownfield underlay** зводиться до допуску простою, стандартизації наявного IGP та суворої дисципліни шаблонів.',
      keyConcepts: [
        {
          term: 'Коли виграє LAN Automation',
          detail: 'Нові будівлі (greenfield), хвилі повної заміни заліза (заміна старих Catalyst 3850/4500 на чисті C9300/9500) та команди без зрілих пайплайнів Ansible/Terraform. Мінімум друкарських помилок, стабільний `mtu 9100`, однакові широкі метрики IS-IS і миттєвий онбординг в інвентар Catalyst Center.'
        },
        {
          term: 'Коли виграє ручний / brownfield Underlay',
          detail: 'Цілодобові лікарні й заводи, що **не можуть скинути конфігурацію**, кампуси, жорстко стандартизовані на **OSPF** (або routed-access EIGRP/BGP), проміжні ядра інших виробників або зрілі NetDevOps/GitOps команди з шаблонізацією через **Ansible/Nornir/Python**.'
        },
        {
          term: 'Пастка гібридного дрейфу',
          detail: 'Запуск кампусу через LAN Automation із подальшим ручним додаванням 15 шаф копіюванням CLI (інший формат NET, відсутній `passive-interface`, відсутній `mtu 9100` або narrow проти wide метрик) створює **тихі розбіжності**, які вибухають через місяці під час ISSU або тюнінгу BFD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Підтримувані brownfield IGP, відмінні від IS-IS',
          detail: 'Overlay SD-Access (LISP/VXLAN) **повністю не залежить** від того, чи передаються `/32` `Loopback0` через **IS-IS, OSPF Area 0 або EIGRP** — за умови відсутності **пасток агрегації**, що ховають `/32` RLOC, наявності **jumbo MTU (`9100`)** на всіх маршрутизованих лінках і збіжності рівня SLA (увімкнено BFD!).'
        },
        {
          title: 'Дисципліна шаблонів / GitOps для ручних underlay',
          detail: 'Якщо будуєте ручний underlay — **ніколи** не пишіть конфігурації навмання! Генеруйте кожен блок із єдиного **шаблону Jinja2 / NetBox / Catalyst Center Day-N CLI**, що жорстко задає `Loopback0`, P2P `/31`, `mtu 9100`, `metric-style wide` (або OSPF ref-bandwidth), таймери BFD та AAA/NTP/Syslog.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте **OSPF** та **IS-IS** в одному underlay Fabric Site із двосторонньою редистрибуцією, крім обмеженого в часі вікна міграції! Взаємна редистрибуція додає ризики петель/AD і непередбачуваних метрик ECMP — тримайте один чистий IGP на Fabric Site.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Для brownfield-міграції з OSPF на IS-IS застосовуйте **паралельне співіснування (ships-in-the-night)**: підніміть IS-IS поруч із OSPF (лишаючи OSPF із меншою AD `110` проти IS-IS `115`!), звірте ідентичність таблиць `Loopback0` через Python diff, потім перемкніть AD або видаліть OSPF по комутаторах — відкат виконується миттєвим поверненням переваги OSPF.'
        }
      ],
      cliTitles: [
        'Аудит адміністративної відстані brownfield OSPF проти IS-IS (Simulated evidence)',
        'Автоматизована перевірка дрейфу: паритет MTU і режиму P2P (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): під час міграції ships-in-the-night `show ip route 10.100.0.12` показує перевагу OSPF (`110`), тоді як `show isis neighbors` підтверджує паралельні сусідства L2 `UP` без редистрибуції. Аудит дрейфу підтверджує `MTU 9100` і `point-to-point` на кожному маршрутизованому лінку.',
      comparisonTable: {
        title: 'LAN Automation проти ручного / GitOps brownfield Underlay',
        headers: ['Критерій', 'Catalyst Center LAN Automation', 'Ручний / GitOps Brownfield Underlay'],
        rows: [
          ['Потрібен чистий комутатор?', 'Так (заводський PnP)', 'Ні (зберігає поточну конфігурацію)'],
          ['Варіанти IGP', 'Лише IS-IS Level-2', 'IS-IS, OSPF, EIGRP або BGP'],
          ['Типове застосування', 'Greenfield-будівлі й повна заміна', 'Живий 24×7 brownfield / ядра не-Cisco'],
          ['Ризик дрейфу', 'Низький (якщо єдиний метод)', 'Високий при ручному CLI (низький із GitOps)'],
          ['Підготовка Seed / 2 хопи', 'Так (Seed + Peer + тимч. DHCP)', 'Ні (прямий SSH/NETCONF пуш)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор brownfield, доданий вручну, не піднімає сесію LISP попри успішний пінг до Catalyst Center',
          causes: [
            'У ручному CLI пропущено `passive-interface Loopback0` або `ip router isis`/`ip ospf area 0` на `Loopback0`.',
            'У ручному underlay застосовано агрегацію `/24`, яка приховує окремі `/32` RLOC від віддалених Edge.'
          ],
          resolution: [
            'Виконайте `ping <cp-rloc> source loopback0` і `traceroute <cp-rloc> source loopback0` із нового Edge.',
            'Переконайтеся, що `Loopback0` анонсується як `/32` усередині IGP без міжобласної агрегації.'
          ]
        },
        {
          symptom: 'Після змішування LAN Automation і ручного CLI у 3 шафах виникають періодичні 15-секундні обриви або MTU blackhole',
          causes: [
            'На ручних лінках пропущено `mtu 9100`, `isis network point-to-point` або `metric-style wide`.',
            'Дублікат System ID NET випадково скопійовано із шаблону іншої шафи!'
          ],
          resolution: [
            'Перевірте `show isis database` на дублікати System ID і порівняйте `show clns interface` кожного лінка з еталоном LAN Automation.',
            'Вирівнюйте конфігурацію через шаблони Catalyst Center Compliance або GitOps — забороніть ручне копіювання з блокнота.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи є IS-IS суворо обовʼязковим для Cisco SD-Access, чи можна запускати OSPF/EIGRP у brownfield underlay?',
          a: 'B1-B2: IS-IS обовʼязковий лише для LAN Automation; кампуси brownfield можуть працювати й на OSPF, EIGRP або BGP. Детальніше рівня Senior: LISP і VXLAN-GPO потребують лише **IP-досяжності `Loopback0 /32`** та **jumbo MTU (~1550+/9100)** між вузлами фабрики. Якщо кампус 24×7 уже має чистий OSPF Area 0 із BFD та MTU 9100, його повторне використання уникає ризиків зміни IGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно мігрувати наявний кампусний underlay з OSPF на IS-IS без втрати живого трафіку?',
          a: 'B1-B2: Спершу запустіть обидва протоколи паралельно, перевірте збіг таблиць і лише потім перемкніть маршрути та видаліть OSPF. Детальніше рівня Senior: оскільки стандартна AD IOS-XE віддає перевагу OSPF (`110`) над IS-IS (`115`), плоский Level-2 IS-IS можна розгорнути паралельно (`ships-in-the-night`) із **нульовим** перемиканням трафіку та без редистрибуції. Після перевірки паритету `/32`, ECMP та MTU змініть AD у вікні змін із миттєвим відкатом.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка головна небезпека змішування LAN Automation для Wave 1 і копійованого вручну CLI для Wave 2?',
          a: 'B1-B2: Дрібні людські помилки створюють приховані розбіжності, які ламають маршрутизацію або великі пакети пізніше. Детальніше рівня Senior: ручний дрейф зазвичай пропускає `mtu 9100`, `isis network point-to-point`, `metric-style wide`, `passive-interface` або клонує System ID NET. Якщо ручне розгортання неминуче, генеруйте конфіги лише з параметризованих шаблонів Jinja2/GitOps.',
          difficulty: 'Senior'
        },
        {
          q: 'Назвіть дві ситуації, коли LAN Automation — НЕПРАВИЛЬНИЙ інструмент.',
          a: 'B1-B2: Коли комутатори не можна скинути до заводських налаштувань або коли в ядрі стоять маршрутизатори не-Cisco. Детальніше рівня Senior: LAN Automation вимагає Day-0 комутаторів Cisco Catalyst у межах топології Seed/Peer (типово до 2 хопів на хвилю) із тимчасовим PnP DHCP. Живі продакшн-комутатори чи змішані ядра Arista/Juniper/Aruba не можуть виконати PnP-автоматизацію Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір між greenfield і brownfield Underlay та план ships-in-the-night',
        objectives: [
          'Обʼєктивно обрати LAN Automation проти ручного/GitOps IGP',
          'Скласти план співіснування OSPF і IS-IS без редистрибуції'
        ],
        steps: [
          'Оцініть 2 сценарії: (a) нова 8-поверхова вежа HQ із чистими C9300/C9500, (b) жива лікарня з OSPF Area 0 на C9400/C9600 і SLA 99.99%.',
          'Для сценарію (b) наведіть точне порівняння AD (`110` проти `115`), яке підтверджує, що IS-IS не перехопить трафік під час розгортання.',
          'Перелічіть 6 обовʼязкових параметрів будь-якого GitOps Jinja2 шаблону для ручного underlay.'
        ]
      }
    },
    {
      title: 'Ręczny i brownfield Underlay vs LAN Automation: kryteria wyboru i pułapki dryfu',
      designBrief:
        'Obiektywnie wybieraj między LAN Automation (greenfield) a ręcznym/zautomatyzowanym CLI underlay brownfield (OSPF/EIGRP/IS-IS), rozpoznając pułapki dryfu konfiguracji i wymagania współistnienia.',
      overview:
        'Nie każda firma może wyzerować 150 działających szaf do ustawień fabrycznych! Cisco SD-Access **obsługuje dowolny trasowany IP underlay** (IS-IS, OSPF, EIGRP, a nawet BGP), dopóki **każdy `Loopback0 /32` jest osiągalny z jumbo MTU 9100**. Wybór między **LAN Automation** a **ręcznym/brownfield underlay** sprowadza się do tolerancji przestoju, istniejącego standardu IGP i ścisłej dyscypliny szablonów.',
      keyConcepts: [
        {
          term: 'Kiedy wygrywa LAN Automation',
          detail: 'Nowe budynki (greenfield), fale pełnej wymiany sprzętu (zastąpienie Catalyst 3850/4500 czystymi C9300/9500) i zespoły bez dojrzałych potoków Ansible/Terraform. Minimalne literówki, spójny `mtu 9100`, jednolite szerokie metryki IS-IS i natychmiastowy onboarding do Catalyst Center.'
        },
        {
          term: 'Kiedy wygrywa ręczny / brownfield Underlay',
          detail: 'Szpitale i fabryki 24×7, które **nie mogą wyczyścić konfiguracji**, kampusy oparte ściśle na **OSPF** (lub routed-access EIGRP/BGP), rdzenie innych dostawców w ścieżce tranzytowej oraz zespoły NetDevOps/GitOps generujące konfiguracje przez **Ansible/Nornir/Python**.'
        },
        {
          term: 'Pułapka hybrydowego dryfu',
          detail: 'Rozpoczęcie kampusu z LAN Automation i późniejsze ręczne dokładanie 15 szaf przez kopiuj-wklej CLI (inny format NET, brak `passive-interface`, brak `mtu 9100` lub narrow vs wide) tworzy **ciche niespójności**, które wybuchają miesiące później podczas ISSU lub strojenia BFD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obsługiwane brownfield IGP inne niż IS-IS',
          detail: 'Overlay SD-Access (LISP/VXLAN) jest **całkowicie niezależny** od tego, czy `/32` `Loopback0` są wymieniane przez **IS-IS, OSPF Area 0 czy EIGRP** — pod warunkiem braku **pułapek sumaryzacji** ukrywających `/32` RLOC, **jumbo MTU (`9100`)** na wszystkich trasowanych łączach i konwergencji zgodnej z SLA (włączone BFD!).'
        },
        {
          title: 'Dyscyplina szablonów / GitOps dla ręcznych underlay',
          detail: 'Budując ręczny underlay, **nigdy** nie wpisuj konfiguracji ad hoc! Generuj każdy blok z jednego **szablonu Jinja2 / NetBox / Catalyst Center Day-N CLI**, wymuszając identyczne `Loopback0`, P2P `/31`, `mtu 9100`, `metric-style wide` (lub OSPF ref-bandwidth), timery BFD i AAA/NTP/Syslog.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj **OSPF** i **IS-IS** w tym samym underlay Fabric Site ze wzajemną redystrybucją, chyba że w ramach krótkiej, ściśle zaplanowanej migracji! Dwukierunkowa redystrybucja dodaje ryzyko pętli/AD i nieprzewidywalnych metryk ECMP — utrzymuj jeden czysty IGP na Fabric Site.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przy migracji brownfield OSPF do IS-IS uruchamiaj **równoległe ships-in-the-night**: włącz IS-IS obok OSPF (zostawiając OSPF z niższą AD `110` vs IS-IS `115`!), porównaj tablice `Loopback0` skryptem Python diff, potem zmień AD lub usuń OSPF — rollback polega na natychmiastowym przywróceniu preferencji OSPF.'
        }
      ],
      cliTitles: [
        'Audyt dystansu administracyjnego brownfield OSPF vs IS-IS (Simulated evidence)',
        'Zautomatyzowane wykrywanie dryfu: parytet MTU i trybu P2P (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): podczas migracji ships-in-the-night `show ip route 10.100.0.12` pokazuje preferencję OSPF (`110`), a `show isis neighbors` równoległe sąsiedztwa L2 `UP` bez redystrybucji. Audyt dryfu potwierdza `MTU 9100` i `point-to-point` na każdym trasowanym łączu.',
      comparisonTable: {
        title: 'LAN Automation vs ręczny / GitOps brownfield Underlay',
        headers: ['Kryterium', 'Catalyst Center LAN Automation', 'Ręczny / GitOps Brownfield Underlay'],
        rows: [
          ['Wymaga czystego przełącznika?', 'Tak (fabryczny PnP)', 'Nie (zachowuje bieżącą konfigurację)'],
          ['Opcje IGP', 'Tylko IS-IS Level-2', 'IS-IS, OSPF, EIGRP lub BGP'],
          ['Najlepsze zastosowanie', 'Budynki greenfield i pełna wymiana', 'Żywy brownfield 24×7 / rdzenie non-Cisco'],
          ['Ryzyko dryfu', 'Niskie (gdy jedyna metoda)', 'Wysokie przy ręcznym CLI (niskie z GitOps)'],
          ['Przygotowanie Seed / 2 skoki', 'Tak (Seed + Peer + tymcz. DHCP)', 'Nie (bezpośredni push SSH/NETCONF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik brownfield dodany ręcznie nie zestawia sesji LISP mimo działającego pingu do Catalyst Center',
          causes: [
            'Ręczne CLI pominęło `passive-interface Loopback0` lub `ip router isis`/`ip ospf area 0` na `Loopback0`.',
            'Ręczny underlay użył sumaryzacji `/24` ukrywającej indywidualne `/32` RLOC przed zdalnymi Edge.'
          ],
          resolution: [
            'Uruchom `ping <cp-rloc> source loopback0` i `traceroute <cp-rloc> source loopback0` z nowego Edge.',
            'Zapewnij rozgłaszanie `Loopback0` jako `/32` w IGP bez sumaryzacji ukrywającej hosty.'
          ]
        },
        {
          symptom: 'Po połączeniu LAN Automation z ręcznym CLI w 3 szafach występują 15-sekundowe przerwy lub blackhole MTU',
          causes: [
            'Na ręcznych łączach zabrakło `mtu 9100`, `isis network point-to-point` lub `metric-style wide`.',
            'Duplikat System ID NET przypadkowo wklejony z szablonu innej szafy!'
          ],
          resolution: [
            'Sprawdź `show isis database` pod kątem duplikatów System ID i porównaj `show clns interface` ze wzorcem LAN Automation.',
            'Ujednolić naprawę przez szablony Catalyst Center Compliance lub GitOps — zakaż ręcznego kopiowania z notatnika.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy IS-IS jest bezwzględnie wymagany dla Cisco SD-Access, czy można użyć OSPF/EIGRP w brownfield underlay?',
          a: 'B1-B2: IS-IS jest wymagany tylko dla LAN Automation; kampusy brownfield mogą używać także OSPF, EIGRP lub BGP. Szczegóły poziomu Senior: LISP i VXLAN-GPO wymagają jedynie **osiągalności IP `Loopback0 /32`** oraz **jumbo MTU (~1550+/9100)** między węzłami fabricu. Jeśli istniejący kampus 24×7 ma stabilny OSPF Area 0 z BFD i MTU 9100, jego ponowne użycie eliminuje ryzyko zmiany IGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie zmigrować istniejący kampusowy underlay z OSPF do IS-IS bez utraty aktywnego ruchu?',
          a: 'B1-B2: Najpierw uruchom oba protokoły obok siebie, sprawdź zgodność tras, a dopiero potem przełącz ruch i usuń OSPF. Szczegóły poziomu Senior: ponieważ domyślny AD IOS-XE preferuje OSPF (`110`) nad IS-IS (`115`), płaski Level-2 IS-IS można włączyć równolegle (`ships-in-the-night`) bez zmiany ruchu i bez redystrybucji. Po potwierdzeniu parytetu `/32`, ECMP i MTU obniż AD IS-IS w oknie zmian z błyskawicznym rollbackiem.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest największa pułapka łączenia LAN Automation w Wave 1 z kopiowanym ręcznie CLI w Wave 2?',
          a: 'B1-B2: Drobne ludzkie literówki tworzą ukryte niezgodności psujące routing lub duże pakiety w przyszłości. Szczegóły poziomu Senior: ręczny dryf CLI często pomija `mtu 9100`, `isis network point-to-point`, `metric-style wide`, `passive-interface` lub duplikuje System ID NET. Jeśli ręczny provisioning jest konieczny, generuj konfiguracje wyłącznie z parametryzowanych szablonów Jinja2/GitOps.',
          difficulty: 'Senior'
        },
        {
          q: 'Podaj dwie sytuacje, w których LAN Automation jest ZŁYM narzędziem.',
          a: 'B1-B2: Gdy przełączników nie wolno przywrócić do ustawień fabrycznych lub gdy w środku rdzenia stoją routery innych producentów. Szczegóły poziomu Senior: LAN Automation wymaga czystych przełączników Cisco Catalyst Day-0 w topologii Seed/Peer (zwykle 2 skoki na falę) z tymczasowym PnP DHCP. Aktywne urządzenia produkcyjne lub mieszane rdzenie Arista/Juniper/Aruba nie obsłużą automatyzacji PnP Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Decyzja greenfield vs brownfield Underlay i plan ships-in-the-night',
        objectives: [
          'Obiektywnie wybrać LAN Automation vs ręczny/GitOps IGP',
          'Przygotować plan współistnienia OSPF i IS-IS bez redystrybucji'
        ],
        steps: [
          'Oceń 2 scenariusze: (a) nowy 8-piętrowy biurowiec HQ z czystymi C9300/C9500, (b) działający szpital na OSPF Area 0 z C9400/C9600 i SLA 99.99%.',
          'Dla scenariusza (b) zapisz porównanie AD (`110` vs `115`) potwierdzające, że IS-IS nie przejmie ruchu podczas wdrażania.',
          'Wypisz 6 obowiązkowych parametrów każdego szablonu GitOps Jinja2 dla ręcznego underlay.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. sda5c4-underlay-mtu-9100
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-mtu-9100',
    {
      title: 'Наскрізна інженерія Underlay MTU 9100: невідповідності L2 проти L3 та перевірка',
      designBrief:
        'Точно розраховуйте накладні витрати пакета VXLAN-GPO (+ опційні IPsec/MACsec), налаштовуйте узгоджений jumbo MTU 9100 на L2 і L3 на кожному хопі Catalyst 9000 та швидко знаходьте тихі MTU blackhole.',
      overview:
        'Єдиний лінк із **1500 байтами** всередині underlay SD-Access спричиняє найпідступніший збій у корпоративних мережах: **ICMP-пінги (`64 байти`), DNS та SSH працюють, тоді як HTTPS, SMB, RDP і TLS-рукостискання зависають наглухо!** Оскільки **VXLAN-GPO** загортає весь Ethernet-кадр користувача у зовнішній заголовок UDP/IP (+50 байтів мін., **+54 байти** з 802.1Q, ще більше з IPsec/MACsec), Cisco стандартизує **`MTU 9100`** наскрізно на кожному маршрутизованому інтерфейсі underlay.',
      keyConcepts: [
        {
          term: 'Точний розклад накладних витрат VXLAN-GPO у байтах',
          detail: 'Внутрішнє стандартне навантаження: `1500B` IP + `14B` Ethernet = `1514B`. **Зовнішній VXLAN-GPO додає `+50 байтів`**: зовнішній Ethernet (`14B`, або `18B` з 802.1Q) + зовнішній IPv4 (`20B`) + зовнішній UDP (`8B`) + заголовок VXLAN-GPO (`8B`) = **`1550B` IP MTU** (мінімум!) або **`1564–1568B` кадр L2**. Додавання **IPv6 underlay (+20B)**, **MACsec (+32B)** або **IPsec (+~50–70B)** збільшує мінімум далі! Значення **`9100`** дає величезний запас.'
        },
        {
          term: 'L2 `system mtu` проти L3 `ip mtu` проти `mtu` проти `clns mtu`',
          detail: 'На Catalyst 9000 IOS-XE: `system mtu 9100` задає **загальнокомутаторний максимум кадру L2** (на старих платформах потребує перезавантаження; на сучасних Cat9k — динамічно!). Інтерфейсний `mtu 9100` визначає **фізичний/L3 MTU**, `ip mtu` — лише IPv4 MTU (за замовчуванням дорівнює інтерфейсному), а **`clns mtu`** регулює доповнення IS-IS Hello (`<= 1497` стандартно, збігається з піром).'
        },
        {
          term: 'Чому Path MTU Discovery (PMTUD) часто не рятує',
          detail: 'Хости надсилають TCP із **DF=1**. Коли замалий лінк `1500B` відкидає пакет VXLAN `1550B`, проміжні маршрутизатори шлють ICMP «Fragmentation Needed» до **зовнішнього VTEP Loopback0**, а не надійно до внутрішнього користувача — і фаєрволи часто блокують ICMP Type 3 Code 4, створюючи постійний тихий blackhole!'
        }
      ],
      architectureDetails: [
        {
          title: 'Важливий кожен окремий хоп (включно з оптикою та NID!)',
          detail: 'Один забутий оптичний DWDM-мультиплексор, операторський NID темного волокна, порт-ченел Intermediate або inline TAP із `1500` чи `1522` байтами ламає транзит VXLAN на цьому шляху ECMP **лише для потоків, що захешувалися на проблемний лінк** — породжуючи вкрай заплутані плаваючі таймаути!'
        },
        {
          title: 'Чому саме 9100 (а не 9000 чи 9216)?',
          detail: 'Різні ASIC і оптичні платформи по-різному обмежують максимальний розмір кадру (`9000` IP, `9198` або `9216` L2). Cisco Catalyst Center стандартизує **`9100`**, бо це залишає комфортний запас під L2/dot1q/VXLAN/MPLS/MACsec на всіх моделях Catalyst 9000 без упирання в апаратну стелю `9216`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перевіряйте jumbo-кадри з **`df-bit` І точним розміром** (`size 1600`, `size 9000` чи `9100` відповідно до L3 IP MTU)! Зверніть увагу, що зміна `system mtu` на старіших платформах або MTU на OSPF/IS-IS лінках може скинути сусідство за невідповідності сторін. Тестуйте **обидва** напрямки симетрично.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною `mtu` на активному маршрутизованому лінку перевірте `show isis neighbors` і `show ip ospf neighbor` (OSPF суворо вимагає збігу MTU на етапі ExStart!). Якщо сусідство зависло, негайно поверніть `mtu` на обох кінцях або використайте `ip ospf mtu-ignore` ЛИШЕ як короткий аварійний діагностичний крок.'
        }
      ],
      cliTitles: [
        'Налаштування та перевірка Underlay MTU 9100 (Simulated evidence)',
        'Активний тест jumbo DF-bit між RLOC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mtu` і `show interfaces ... | include MTU` показують `9100`; `ping 10.100.0.12 source loopback0 size 1550 df-bit` і `size 9000 df-bit` повертають `!!!!! (100% успіх)`. Будь-які `M` або `.` точно вказують на MTU blackhole на конкретному ECMP-хопі!',
      troubleshooting: [
        {
          symptom: 'Користувачі пінгують сервери й відкривають легкі HTTP-сторінки, але великі HTTPS-завантаження, сертифікати TLS 1.3 і копіювання SMB зависають приблизно для 50% користувачів',
          causes: [
            'Один із двох ECMP-аплінків underlay (або операторський NID) стоїть на `MTU 1500` замість `9100`, відкидаючи VXLAN-GPO пакети із внутрішнім пейлоадом >1450B.',
            'Фаєрвол блокує ICMP Fragmentation Needed, не даючи спрацювати PMTUD.'
          ],
          resolution: [
            'Запустіть `ping <remote-rloc> source loopback0 size 1600 df-bit` на **кожному** окремому наступному хопі / тимчасово вимкніть підозрілий ECMP-лінк у вікні для ізоляції.',
            'Задайте `mtu 9100` на **обох** кінцях проблемного лінка та повторно перевірте `size 9000 df-bit`.'
          ]
        },
        {
          symptom: 'Сусід IS-IS зависає у стані `INIT` після підняття `mtu 9100` на одній стороні лінка',
          causes: [
            'IS-IS доповнює пакети IIH Hello до повного інтерфейсного MTU (`hello-padding` увімкнений за замовчуванням!). Один кінець шле `9100B` Hello, які пір із `1500B` тихо відкидає!'
          ],
          resolution: [
            'Перевірте `show interfaces <if> | include giants|MTU` на стороні `1500B`.',
            'Установіть однаковий `mtu 9100` (та узгодьте `clns mtu`) на **обох** кінцях P2P-лінка.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому underlay-лінк на 1500 байтів тихо ламає HTTPS/SMB у Cisco SD-Access, поки ping працює?',
          a: 'B1-B2: VXLAN додає службову обгортку до кожного пакета, тож повнорозмірні користувацькі пакети перевищують 1500 байтів і відкидаються. Детальніше рівня Senior: VXLAN-GPO додає `+50 байтів` (`14B` eth + `20B` IPv4 + `8B` UDP + `8B` VXLAN-GPO), збільшуючи внутрішній IP-пакет `1500B` до `1550B` IP (`1564–1568B` кадр L2). Малі пінги (`64–100B`) проходять легко, а `DF=1` пакети TLS/SMB тихо гинуть, бо ICMP Fragmentation Needed прямує на зовнішній VTEP або блокується фаєрволом.',
          difficulty: 'Senior'
        },
        {
          q: 'Обчисліть мінімальний зовнішній IP MTU для 1500-байтного внутрішнього IPv4-пакета через VXLAN-GPO + IPv4 underlay + MACsec.',
          a: 'B1-B2: Почніть із 1500 і додайте заголовки VXLAN, зовнішніх IP/UDP, внутрішнього Ethernet і MACsec. Детальніше рівня Senior: внутрішній IP (`1500B`) + внутрішній Ethernet (`14B`) + VXLAN-GPO (`8B`) + зовнішній UDP (`8B`) + зовнішній IPv4 (`20B`) = `1550B` зовнішній IP MTU. Додавання MACsec (`+32B` SecTAG/ICV) доводить мінімум до **`1582B`** (плюс `+4B` на кожен тег 802.1Q). **`MTU 9100`** із запасом перекриває VXLAN, IPv6 underlay (+20B), IPsec та dot1q.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому невідповідність MTU лише на ОДНОМУ з двох ECMP-лінків виглядає як «випадковий баг-привид»?',
          a: 'B1-B2: Половина потоків іде справним лінком і працює, а інша половина — проблемним і зависає! Детальніше рівня Senior: хешування зовнішнього порту джерела UDP VXLAN детерміновано привʼязує одні 5-tuple TCP до Link A (`9100B` OK), а інші — до Link B (`1500B` дропає!). Повторне відкриття браузера змінює тимчасовий порт клієнта і часом «перекидає» користувача на здоровий лінк, змушуючи помилково звинувачувати сервер додатків.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому зміна інтерфейсу на `mtu 9100` лише з одного боку миттєво ламає сусідство IS-IS?',
          a: 'B1-B2: Тому що IS-IS навмисно доповнює Hello-пакети до повного MTU інтерфейсу, щоб ловити такі невідповідності. Детальніше рівня Senior: стандартний `hello-padding` в IOS-XE доповнює IIH-кадри до MTU лінка (`clns mtu` до `1497` або повного L2 залежно від конфігурації). Якщо одна сторона перевищує фізичний приймальний L2 MTU сусіда, той відкидає Hello як oversized/giants — не дозволяючи невідповідному лінку передавати трафік.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок наскрізного jumbo MTU та пошук ECMP blackhole',
        objectives: [
          'Обчислити точні накладні витрати для IPv4 проти IPv6 underlay + VXLAN-GPO + MACsec',
          'Довести наскрізну прохідність MTU тестами ping із DF-bit'
        ],
        steps: [
          'Зведіть у таблицю мінімальний L3 IP MTU і L2 MTU кадру для: (a) IPv4 + VXLAN-GPO, (b) IPv6 + VXLAN-GPO, (c) IPv4 + VXLAN-GPO + 802.1Q + MACsec.',
          'Опишіть, як локалізувати лінк `1500B` всередині 4-шляхового ECMP-ядра без впливу на користувачів поза коротким тестом.',
          'Задокументуйте точні команди IOS-XE для перевірки `system mtu`, інтерфейсного `mtu`, `ip mtu` і `clns mtu`.'
        ]
      }
    },
    {
      title: 'Inżynieria Underlay MTU 9100 end-to-end: niezgodności L2 vs L3 i weryfikacja',
      designBrief:
        'Dokładnie wyliczaj narzut pakietu VXLAN-GPO (+ opcjonalne IPsec/MACsec), konfiguruj spójne jumbo MTU 9100 na warstwach L2 i L3 na każdym skoku Catalyst 9000 oraz błyskawicznie wykrywaj ciche blackhole MTU.',
      overview:
        'Pojedyncze łącze o **1500 bajtach** wewnątrz underlay SD-Access wywołuje najbardziej frustrującą awarię w sieciach korporacyjnych: **pingi ICMP (`64 bajty`), DNS i SSH działają, podczas gdy HTTPS, SMB, RDP oraz uzgodnienia TLS zawieszają się całkowicie!** Ponieważ **VXLAN-GPO** otacza całą ramkę Ethernet użytkownika zewnętrznym nagłówkiem UDP/IP (+50 bajtów min., **+54 bajty** z 802.1Q, więcej przy IPsec/MACsec), Cisco standaryzuje **`MTU 9100`** end-to-end na każdym trasowanym interfejsie underlay.',
      keyConcepts: [
        {
          term: 'Dokładne zestawienie narzutu bajtów VXLAN-GPO',
          detail: 'Wewnętrzny standardowy ładunek: `1500B` IP + `14B` Ethernet = `1514B`. **Zewnętrzny VXLAN-GPO dodaje `+50 bajtów`**: zewnętrzny Ethernet (`14B` lub `18B` z 802.1Q) + zewnętrzny IPv4 (`20B`) + zewnętrzny UDP (`8B`) + nagłówek VXLAN-GPO (`8B`) = **`1550B` IP MTU** (minimum!) albo **`1564–1568B` ramka L2**. Dodanie **IPv6 underlay (+20B)**, **MACsec (+32B)** czy **IPsec (+~50–70B)** podnosi minimum jeszcze wyżej! Ustawienie **`9100`** daje ogromny zapas.'
        },
        {
          term: 'L2 `system mtu` vs L3 `ip mtu` vs `mtu` vs `clns mtu`',
          detail: 'Na Catalyst 9000 IOS-XE: `system mtu 9100` określa **maksymalną ramkę L2 na całym przełączniku** (na starszych modelach wymaga restartu; na nowoczesnych Cat9k działa dynamicznie!). Interfejsowe `mtu 9100` ustawia **MTU fizyczne/L3**, `ip mtu` dotyczy tylko IPv4 (domyślnie równe MTU interfejsu), a **`clns mtu`** steruje dopełnieniem IS-IS Hello (`<= 1497` standardowo, zgodnie z sąsiadem).'
        },
        {
          term: 'Dlaczego Path MTU Discovery (PMTUD) często zawodzi',
          detail: 'Hosty wysyłają segmenty TCP z **DF=1**. Gdy za małe łącze `1500B` odrzuca pakiet VXLAN `1550B`, routery pośrednie wysyłają ICMP „Fragmentation Needed” do **zewnętrznego VTEP Loopback0**, a nie pewnie do wewnętrznego endpointu — ponadto firewalle często blokują ICMP Type 3 Code 4, tworząc trwały cichy blackhole!'
        }
      ],
      architectureDetails: [
        {
          title: 'Liczy się każdy pojedynczy skok (włącznie z optyką i NID!)',
          detail: 'Jeden przeoczony multiplekser DWDM, operatorski NID ciemnego włókna, port-channel Intermediate lub inline TAP ustawiony na `1500` czy `1522` bajty psuje tranzyt VXLAN na tej ścieżce ECMP **tylko dla przepływów zhaszowanych na złe łącze** — generując mylące, przerywane timeouty!'
        },
        {
          title: 'Dlaczego akurat 9100 (a nie 9000 ani 9216)?',
          detail: 'Różne układy ASIC i platformy optyczne inaczej ograniczają maksymalny rozmiar ramki (np. `9000` IP, `9198` czy `9216` L2). Cisco Catalyst Center standaryzuje **`9100`**, zapewniając czysty zapas dla nagłówków L2/dot1q/VXLAN/MPLS/MACsec na każdej rodzinie Catalyst 9000 bez zderzenia z limitem `9216`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Testuj ramki jumbo z **`df-bit` I dokładnym rozmiarem** (`size 1600`, `size 9000` lub `9100` odpowiadającym L3 IP MTU)! Podniesienie `system mtu` na starszych platformach lub zmiana MTU na łączach OSPF/IS-IS może zresetować sąsiedztwo przy niezgodności końców. Testuj **oba** kierunki symetrycznie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed zmianą `mtu` na aktywnym trasowanym łączu sprawdź `show isis neighbors` i `show ip ospf neighbor` (OSPF ściśle weryfikuje zgodność MTU w stanie ExStart!). W razie zawieszenia sąsiedztwa natychmiast przywróć `mtu` po obu stronach lub użyj `ip ospf mtu-ignore` WYŁĄCZNIE jako krótkiej diagnostyki awaryjnej.'
        }
      ],
      cliTitles: [
        'Konfiguracja i weryfikacja Underlay MTU 9100 (Simulated evidence)',
        'Aktywny test jumbo DF-bit między RLOC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mtu` i `show interfaces ... | include MTU` raportują `9100`; `ping 10.100.0.12 source loopback0 size 1550 df-bit` oraz `size 9000 df-bit` zwracają `!!!!! (100% sukcesu)`. Wszelkie `M` lub `.` wskazują dokładny blackhole MTU na danym skoku ECMP!',
      troubleshooting: [
        {
          symptom: 'Użytkownicy pingują serwery i otwierają lekkie strony HTTP, lecz duże pobierania HTTPS, certyfikaty TLS 1.3 i kopie SMB zawieszają się dla ~50% użytkowników',
          causes: [
            'Jeden z dwóch uplinków ECMP underlay (lub operatorski NID) ma `MTU 1500` zamiast `9100`, odrzucając pakiety VXLAN-GPO z ładunkiem wewnętrznym >1450B.',
            'Firewall odrzuca komunikaty ICMP Fragmentation Needed, blokując mechanizm PMTUD.'
          ],
          resolution: [
            'Uruchom `ping <remote-rloc> source loopback0 size 1600 df-bit` dla **każdego** next-hopu osobno / czasowo wyłącz podejrzane łącze ECMP w oknie testowym.',
            'Ustaw `mtu 9100` po **obu** stronach wadliwego łącza i ponownie przetestuj `size 9000 df-bit`.'
          ]
        },
        {
          symptom: 'Sąsiad IS-IS utyka w stanie `INIT` po podniesieniu `mtu 9100` tylko po jednej stronie łącza',
          causes: [
            'IS-IS dopełnia ramki IIH Hello do pełnego MTU interfejsu (`hello-padding` domyślnie włączony!). Jedna strona śle `9100B` Hello, które sąsiad `1500B` po cichu odrzuca!'
          ],
          resolution: [
            'Sprawdź `show interfaces <if> | include giants|MTU` po stronie `1500B`.',
            'Ustaw identyczne `mtu 9100` (oraz zweryfikuj spójność `clns mtu`) po **obu** stronach łącza P2P.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego łącze underlay o MTU 1500 bajtów po cichu psuje HTTPS/SMB w Cisco SD-Access, podczas gdy ping działa?',
          a: 'B1-B2: VXLAN dodaje dodatkowe bajty nagłówka do każdego pakietu, więc pełnowymiarowe pakiety użytkowników przekraczają 1500 bajtów i są odrzucane. Szczegóły poziomu Senior: VXLAN-GPO dodaje `+50 bajtów` (`14B` eth + `20B` IPv4 + `8B` UDP + `8B` VXLAN-GPO), zamieniając `1500B` IP w `1550B` IP (`1564–1568B` ramka L2). Małe pingi (`64–100B`) przechodzą swobodnie, ale pakiety TLS/SMB z `DF=1` giną po cichu, ponieważ ICMP Fragmentation Needed wraca do zewnętrznego VTEP lub jest wycinane przez firewall.',
          difficulty: 'Senior'
        },
        {
          q: 'Oblicz minimalne zewnętrzne IP MTU dla 1500-bajtowego wewnętrznego pakietu IPv4 przenoszonego przez VXLAN-GPO + IPv4 underlay + MACsec.',
          a: 'B1-B2: Zacznij od 1500 i dodaj VXLAN, zewnętrzne IP/UDP, wewnętrzny Ethernet i nagłówki MACsec. Szczegóły poziomu Senior: wewnętrzny IP (`1500B`) + wewnętrzny Ethernet (`14B`) + VXLAN-GPO (`8B`) + zewnętrzny UDP (`8B`) + zewnętrzny IPv4 (`20B`) = `1550B` zewnętrznego IP MTU. Dodanie MACsec (`+32B` SecTAG/ICV) daje **`1582B`** minimum (plus `+4B` za każdy tag 802.1Q). **`MTU 9100`** bezpiecznie pokrywa VXLAN, IPv6 underlay (+20B), IPsec i dot1q.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego niezgodność MTU na tylko JEDNYM z dwóch łączy ECMP wygląda jak „losowy błąd-duch”?',
          a: 'B1-B2: Połowa przepływów trafia na dobre łącze i działa, a druga połowa na złe i się zawiesza! Szczegóły poziomu Senior: haszowanie zewnętrznego portu źródłowego UDP VXLAN deterministycznie mapuje część 5-krotek TCP na Link A (`9100B` OK), a część na Link B (`1500B` dropy!). Odświeżenie przeglądarki zmienia port efemeryczny klienta i czasem przenosi użytkownika na zdrowe łącze, mylnie kierując podejrzenia na serwer aplikacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zmiana interfejsu na `mtu 9100` tylko po jednej stronie natychmiast zrywa sąsiedztwo IS-IS?',
          a: 'B1-B2: Ponieważ IS-IS celowo dopełnia swoje pakiety Hello do pełnego MTU interfejsu, aby wychwytywać takie niezgodności. Szczegóły poziomu Senior: domyślny `hello-padding` w IOS-XE wypełnia ramki IIH do MTU łącza (`clns mtu` do `1497` lub pełnego L2 zależnie od konfiguracji). Gdy jedna strona przekroczy fizyczne MTU odbioru sąsiada, ten odrzuca Hello jako giants/oversized, blokując zestawienie niespójnego sąsiedztwa.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalkulacja jumbo MTU end-to-end i tropienie blackhole ECMP',
        objectives: [
          'Obliczyć dokładny narzut dla IPv4 vs IPv6 underlay + VXLAN-GPO + MACsec',
          'Potwierdzić drożność pełnej ścieżki MTU testami ping z DF-bit'
        ],
        steps: [
          'Zestaw w tabeli minimalne L3 IP MTU i L2 MTU ramki dla: (a) IPv4 + VXLAN-GPO, (b) IPv6 + VXLAN-GPO, (c) IPv4 + VXLAN-GPO + 802.1Q + MACsec.',
          'Opisz, jak wyizolować łącze `1500B` w 4-ścieżkowym rdzeniu ECMP bez wpływu na użytkowników poza krótkim testem.',
          'Udokumentuj dokładne polecenia IOS-XE sprawdzające `system mtu`, interfejsowe `mtu`, `ip mtu` i `clns mtu`.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. sda5c4-underlay-bfd-tuning
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-bfd-tuning',
    {
      title: 'BFD для швидкої збіжності IS-IS Underlay і тюнінг таймерів без штормів CPU',
      designBrief:
        'Прискорте failover SD-Access underlay із багатосекундних таймаутів IS-IS Hello до передбачуваної субсекундної збіжності за допомогою BFD (RFC 5880) — без штормів CPU і хибних флапів маршрутів під час ISSU або мікросплесків.',
      overview:
        'Навіть коли оптичний трансивер відмовляє тихо (односпрямований обрив волокна або проміжний медіаконвертер, що приховує LOS), стандартні таймери IS-IS Hello (`10s` hello / `30s` hold) виявляють мертвий next-hop **до 30 секунд**! **Bidirectional Forwarding Detection (BFD, RFC 5880)** відокремлює швидке виявлення відмов від протоколу маршрутизації, дозволяючи легкій апаратній/офлоуд-сесії миттєво розривати IS-IS на паралельних ECMP-шляхах.',
      keyConcepts: [
        {
          term: 'Арифметика збіжності: стандартний IS-IS проти тюнінгованого BFD',
          detail: 'Типовий hold IS-IS = `30s` (або `fast-hello` 1s). Із **BFD `interval 250 min_rx 250 multiplier 3`** (безпечний кампусний старт!) час виявлення становить `250 ms × 3 = 750 ms`! Ультраагресивний режим `50 ms × 3 = 150 ms` можливий на апаратно розвантажених лінках ядра, але загрожує **хибними флапами** на завантажених стеках доступу чи платформах із програмним BFD.'
        },
        {
          term: 'Режим BFD Echo проти Asynchronous',
          detail: '**Echo mode** повертає проби одразу через площину пересилання сусіда (data plane!) — мінімальне навантаження CPU за підтримки платформи й перевірка реального апаратного пересилання. **Async mode** обмінюється періодичними керувальними пакетами між кінцевими автоматами BFD (`UDP/3784`). Увага: **перевіряйте нюанси апаратного офлоуду та Echo для конкретної платформи Catalyst 9000 IOS-XE**!'
        },
        {
          term: 'Синергія придушення коливань і Fast-Reroute',
          detail: 'Поєднання BFD із **таймерами дроселювання IS-IS SPF/LSP** (`prc-interval`, `spf-interval`, `lsp-gen-interval`) та опційним **TI-LFA / IP FRR (Remote LFA)** запобігає «тремтінню» FIB на мікрофлапаючих лінках і дає субсекундне відновлення після blackhole.'
        }
      ],
      architectureDetails: [
        {
          title: 'Небезпека програмного BFD через CPU проти апаратного офлоуду',
          detail: 'Якщо комутатор виконує BFD **програмно (`IOSd` punt)** замість апаратного офлоуду в ASIC, **один** важкий сплеск CPU (SNMP walk, команда debug, хвиля AAA, оновлення BGP) затримує відповіді BFD на 3 інтервали -> **хибне падіння сусідства** -> перерахунок ECMP по всьому кампусу -> ще вищий сплеск CPU (каскадний **шторм CPU**!).'
        },
        {
          title: 'Захищайте BFD у Control Plane Policing (CoPP)',
          detail: 'Керувальні кадри BFD (`UDP/3784`, Echo `UDP/3785`) ділять чергу CPU з іншим службовим трафіком під час punt. Завжди призначайте BFD до **найпріоритетнішого класу CoPP** (ніколи не скидайте разом із SNMP/ICMP/масовим telnet) і перевіряйте нульові дропи CoPP у `show policy-map control-plane`!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не копіюйте сліпо `interval 50 min_rx 50 multiplier 3` на кожну шафу доступу Catalyst 9200/9300 StackWise або через DWDM-кільця темного волокна із джитером `5–20 ms`! Починайте консервативно (`250 ms × 3` або `300 ms × 3` = `750–900 ms`), перевіряйте **реальний джитер і дропи CoPP** протягом 2 тижнів і зменшуйте таймери лише за реальної потреби SLA (VoIP/OT).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо BFD викликає хибні флапи після активації, вимикайте BFD без розриву сервісу **поінтерфейсно** (`no isis bfd`) або глобально (`no bfd all-interfaces` у `router isis`) — сусідства IS-IS миттєво залишаються **UP** на звичайних таймерах Hello без простою трафіку, поки аналізується першопричина (CPU/оптика/CoPP).'
        }
      ],
      cliTitles: [
        'Консервативна конфігурація BFD для IS-IS у кампусі (Simulated evidence)',
        'Аудит здоровʼя сесій BFD, апаратного офлоуду та лічильників флапів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bfd neighbors details` підтверджує `State: Up`, узгоджені `Interval: 250 ms`, `Detect Time: 750 ms` (`multiplier 3`), стабільний багатотижневий `Uptime` (нуль флапів!), а `show policy-map control-plane` показує **0 відкинутих пакетів** у класі BFD/routing.',
      troubleshooting: [
        {
          symptom: 'Сесії BFD регулярно перезапускаються під час планового опитування SNMP, збереження конфігурації або перевірок Catalyst Center Assurance',
          causes: [
            'Занадто агресивні таймери (`50 ms × 3`) на програмно оброблюваному BFD control plane.',
            'CoPP обмежує швидкість або ставить BFD у спільну чергу з масовим трафіком керування.'
          ],
          resolution: [
            'Негайно послабте таймери до `bfd interval 250 min_rx 250 multiplier 3` (або `300 × 3`), перевірте стабілізацію `show bfd neighbors details` і винесіть BFD в окремий високопріоритетний клас CoPP.',
            'Дослідіть джерела високого CPU командою `show processes cpu sorted`.'
          ]
        },
        {
          symptom: 'Сусідство IS-IS перебуває в стані `UP`, але `show bfd neighbors` показує `State: Down` або відсутню сесію',
          causes: [
            'Одна сторона увімкнула `isis bfd`, а інша не підтримує/не увімкнула його (зверніть увагу: `bfd all-interfaces` може НЕ розривати IS-IS залежно від режиму `strict`!).',
            'Інтерфейсний ACL або uRPF блокує `UDP/3784` (control) / `UDP/3785` (echo).'
          ],
          resolution: [
            'Перевірте `show clns interface <if> | include BFD` на **обох** сусідах і лічильники збігів інтерфейсних ACL для `UDP/3784-3785`.',
            'Узгодьте таймери BFD і сумісність режиму Echo на обох кінцях.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco SD-Access поєднує BFD з IS-IS, навіть коли оптичні лінки підтримують Carrier-Delay / LOS?',
          a: 'B1-B2: Тому що лінк може здаватися «фізично піднятим», навіть коли дані перестають проходити через проміжний вузол чи брудну оптику. Детальніше рівня Senior: односпрямовані обриви волокна, завислі оптичні трансивери, L2-медіаконвертери або збої DWDM маскують фізичний сигнал Link-Down/LOS. Без BFD IS-IS чекає до `30s` (стандартний holdtime); BFD виявляє втрату пересилання за `<1 секунди` незалежно від фізичного стану порту.',
          difficulty: 'Senior'
        },
        {
          q: 'Як налаштування таймерів BFD на `50 ms × 3` може спровокувати шторм CPU по всьому кампусу?',
          a: 'B1-B2: Якщо комутатор зайнятий лише частку секунди, він пропускає три швидкі перевірки BFD і хибно обриває лінки — ще більше навантажуючи решту мережі перерахунками. Детальніше рівня Senior: коли BFD працює програмно (`IOSd`), будь-який сплеск CPU затримує таймери понад `150 ms`, одночасно обриваючи здорові ECMP-сусідства. Це заливає плоский Level-2 IS-IS хвилею LSP, піднімає CPU на сусідах і викликає каскадні флапи.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між режимом BFD Asynchronous і BFD Echo?',
          a: 'B1-B2: Async обмінюється контрольними пакетами між процесорами обох маршрутизаторів, а Echo відбиває швидкий тестовий пакет прямо через апаратне пересилання сусіда. Детальніше рівня Senior: Async (`UDP/3784`) передає регулярні контрольні пакети між автоматами BFD. Echo (`UDP/3785`) шле проби з destination=self, які пір повертає через апаратний data plane — розвантажуючи CPU піра й перевіряючи реальне пересилання, хоча суворий uRPF/ACL або ліміти платформи можуть блокувати Echo.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно відкотити BFD на живому лінку, якщо він почав хибно флапати?',
          a: 'B1-B2: Вимкніть BFD на протоколі маршрутизації або інтерфейсі — звичайне сусідство IS-IS залишиться активним! Детальніше рівня Senior: команда `no isis bfd` на інтерфейсі (або `no bfd all-interfaces` у `router isis`) плавно вимикає тригери BFD, зберігаючи встановленого сусіда IS-IS на стандартних Hello/Hold таймерах, що дає час спокійно перевірити оптику, джитер, CPU та CoPP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця тюнінгу таймерів BFD і розрахунку failover',
        objectives: [
          'Обчислити час виявлення відмов для 3 профілів BFD',
          'Перевірити пріоритет захисту CoPP і кроки плавного відкату'
        ],
        steps: [
          'Порівняйте час виявлення та стійкість до флапів для: `50 ms × 3`, `150 ms × 3`, `250 ms × 3` та `300 ms × 4` (наприклад, через міське кільце DWDM).',
          'Визначте, які рівні комутаторів (ядро C9600 проти доступу C9300 StackWise проти FIAB) потребують консервативніших або жорсткіших таймерів.',
          'Запишіть точну послідовність із 3 команд pre-check та відкату (`show bfd neighbors details`, `no isis bfd`, `show isis neighbors`).'
        ]
      }
    },
    {
      title: 'BFD dla szybkiej konwergencji IS-IS Underlay i strojenie timerów bez burz CPU',
      designBrief:
        'Przyspiesz failover SD-Access underlay z wielosekundowych timeoutów IS-IS Hello do przewidywalnej subsekundowej konwergencji przy użyciu BFD (RFC 5880) — bez wywoływania burz CPU ani fałszywych flapów tras podczas ISSU lub mikroburstów.',
      overview:
        'Nawet gdy transceiver optyczny ulega cichej awarii (jednokierunkowe przerwanie włókna lub konwerter mediów ukrywający LOS), domyślne timery IS-IS Hello (`10s` hello / `30s` hold) usuwają martwy next-hop dopiero **po do 30 sekundach**! **Bidirectional Forwarding Detection (BFD, RFC 5880)** oddziela szybkie wykrywanie awarii od protokołu routingu, umożliwiając lekkiej sesji sprzętowej natychmiastowe zerwanie IS-IS na równoległych ścieżkach ECMP.',
      keyConcepts: [
        {
          term: 'Matematyka konwergencji: domyślny IS-IS vs dostrojony BFD',
          detail: 'Domyślny hold IS-IS = `30s` (lub `fast-hello` 1s). Przy **BFD `interval 250 min_rx 250 multiplier 3`** (bezpieczny start w kampusie!) czas detekcji wynosi `250 ms × 3 = 750 ms`! Ultra-agresywne `50 ms × 3 = 150 ms` jest realne na sprzętowo odciążonych łączach rdzenia, lecz grozi **fałszywymi flapami** na obciążonych stosach dostępowych lub przy programowym BFD.'
        },
        {
          term: 'Tryb BFD Echo vs Asynchronous',
          detail: '**Echo mode** odbija sondy prosto przez płaszczyznę przekazywania sąsiada (data plane!) — najniższe obciążenie CPU tam, gdzie jest wspierany, potwierdzając realne sprzętowe przekazywanie. **Async mode** wymienia cykliczne pakiety sterujące między automatami BFD (`UDP/3784`). Uwaga: **sprawdź szczegóły sprzętowego offloadu i Echo dla konkretnej platformy Catalyst 9000 IOS-XE**!'
        },
        {
          term: 'Synergia tłumienia drgań i Fast-Reroute',
          detail: 'Połączenie BFD z **timerami dławienia IS-IS SPF/LSP** (`prc-interval`, `spf-interval`, `lsp-gen-interval`) i opcjonalnym **TI-LFA / IP FRR (Remote LFA)** chroni FIB przed rozhuśtaniem na niestabilnych łączach przy subsekundowym omijaniu blackholi.'
        }
      ],
      architectureDetails: [
        {
          title: 'Niebezpieczeństwo programowego BFD na CPU vs sprzętowy offload',
          detail: 'Jeśli przełącznik obsługuje BFD **programowo (`IOSd` punt)** zamiast w układzie ASIC, **jeden** ciężki skok CPU (SNMP walk, debug, fala AAA, update BGP) opóźnia odpowiedzi BFD o 3 interwały -> **fałszywy spadek sąsiedztwa** -> przeliczenie ECMP w całym kampusie -> jeszcze większy skok CPU (kaskadowa **burza CPU**!).'
        },
        {
          title: 'Ochrona BFD w Control Plane Policing (CoPP)',
          detail: 'Ramki sterujące BFD (`UDP/3784`, Echo `UDP/3785`) dzielą kolejkę CPU z innym ruchem sterującym przy puncie. Zawsze przypisuj BFD do **najwyższej klasy priorytetu CoPP** (nigdy nie zrzucaj razem z SNMP/ICMP/masowym telnetem) i sprawdzaj zero dropów w `show policy-map control-plane`!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie kopiuj w ciemno `interval 50 min_rx 50 multiplier 3` na każdą szafę Catalyst 9200/9300 StackWise ani na pierścienie DWDM o jitterze `5–20 ms`! Zacznij konserwatywnie (`250 ms × 3` lub `300 ms × 3` = `750–900 ms`), obserwuj **rzeczywisty jitter i dropy CoPP** przez 2 tygodnie i zacieśniaj tylko wtedy, gdy SLA (VoIP/OT) tego realnie wymaga.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Jeśli BFD zacznie powodować fałszywe flapy po aktywacji, usuń BFD bezprzerwowo **per interfejs** (`no isis bfd`) lub wyłącz `no bfd all-interfaces` w `router isis` — sąsiedztwa IS-IS pozostają **UP** na zwykłych timerach Hello bez utraty ruchu podczas analizy przyczyny (CPU/optyka/CoPP).'
        }
      ],
      cliTitles: [
        'Konserwatywna konfiguracja BFD dla IS-IS w kampusie (Simulated evidence)',
        'Audyt stanu sesji BFD, sprzętowego offloadu i liczników flapów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bfd neighbors details` potwierdza `State: Up`, wynegocjowane `Interval: 250 ms`, `Detect Time: 750 ms` (`multiplier 3`), stabilny wielotygodniowy `Uptime` (zero flapów!), a `show policy-map control-plane` wykazuje **0 odrzuconych pakietów** w klasie BFD/routing.',
      troubleshooting: [
        {
          symptom: 'Sesje BFD cyklicznie się resetują podczas rutynowego odpytywania SNMP, zapisów konfiguracji lub skanów Catalyst Center Assurance',
          causes: [
            'Zbyt agresywne timery (`50 ms × 3`) na programowo obsługiwanym BFD control plane.',
            'CoPP ogranicza lub kolejkuje BFD razem z masowym ruchem zarządzającym.'
          ],
          resolution: [
            'Natychmiast złagodź timery do `bfd interval 250 min_rx 250 multiplier 3` (lub `300 × 3`), potwierdź stabilizację w `show bfd neighbors details` i przenieś BFD do dedykowanej klasy wysokiego priorytetu CoPP.',
            'Sprawdź źródła obciążenia CPU poleceniem `show processes cpu sorted`.'
          ]
        },
        {
          symptom: 'Sąsiedztwo IS-IS jest `UP`, lecz `show bfd neighbors` pokazuje `State: Down` lub brak sesji',
          causes: [
            'Jedna strona włączyła `isis bfd`, a sąsiad go nie wspiera/nie włączył (uwaga: `bfd all-interfaces` może NIE zrywać IS-IS zależnie od trybu `strict`!).',
            'ACL interfejsu lub uRPF blokuje `UDP/3784` (control) / `UDP/3785` (echo).'
          ],
          resolution: [
            'Sprawdź `show clns interface <if> | include BFD` po **obu** stronach i liczniki trafień ACL dla `UDP/3784-3785`.',
            'Potwierdź zgodność timerów BFD i trybu Echo na obu końcach łącza.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco SD-Access łączy BFD z IS-IS, nawet gdy łącza światłowodowe obsługują Carrier-Delay / LOS?',
          a: 'B1-B2: Ponieważ łącze może wyglądać na „fizycznie podniesione”, mimo że dane przestały przechodzić przez urządzenie pośrednie lub zabrudzone włókno. Szczegóły poziomu Senior: jednokierunkowe przerwania włókna, ciche zawieszenia transceiverów optycznych, konwertery L2 lub awarie DWDM maskują fizyczny sygnał Link-Down/LOS. Bez BFD IS-IS czeka do `30s` (domyślny holdtime); BFD wykrywa utratę przekazywania w `<1 sekundy` niezależnie od nośnej.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób ustawienie timerów BFD na `50 ms × 3` może wywołać burzę CPU w całym kampusie?',
          a: 'B1-B2: Jeśli przełącznik jest zajęty przez ułamek sekundy, przegapi trzy szybkie sondy BFD i błędnie zrzuci łącza — jeszcze bardziej obciążając resztę sieci przeliczaniem tras. Szczegóły poziomu Senior: gdy BFD działa programowo (`IOSd`), każdy skok CPU opóźnia timery ponad `150 ms`, zrywając jednocześnie zdrowe sąsiedztwa ECMP. To zalewa płaski Level-2 IS-IS pakietami LSP, podnosi CPU sąsiadów i wywołuje kaskadowe flapy.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między trybem BFD Asynchronous a BFD Echo?',
          a: 'B1-B2: Async wysyła pakiety sterujące między procesorami obu routerów, a Echo odbija szybką sondę prosto przez sprzętowe przekazywanie sąsiada. Szczegóły poziomu Senior: Async (`UDP/3784`) wymienia cykliczne pakiety sterujące między automatami BFD. Echo (`UDP/3785`) wysyła sondy z destination=self, które sąsiad odsyła przez sprzętowy data plane — odciążając CPU partnera i testując realne przekazywanie, choć ścisły uRPF/ACL lub limity platformy mogą blokować Echo.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie wycofać BFD na aktywnym łączu, jeśli zaczyna fałszywie flapać?',
          a: 'B1-B2: Wyłącz BFD w protokole routingu lub na łączu — normalne sąsiedztwo IS-IS pozostanie podniesione! Szczegóły poziomu Senior: wykonanie `no isis bfd` na interfejsie (lub `no bfd all-interfaces` pod `router isis`) płynnie odłącza wyzwalanie BFD, zachowując aktywne sąsiedztwo IS-IS na standardowych timerach Hello/Hold i dając czas na analizę optyki, jittera, CPU oraz CoPP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz strojenia timerów BFD i kalkulacji failover',
        objectives: [
          'Obliczyć czasy detekcji dla 3 profili BFD',
          'Zweryfikować priorytetową ochronę CoPP oraz kroki płynnego rollbacku'
        ],
        steps: [
          'Porównaj czas detekcji i odporność na flapy dla: `50 ms × 3`, `150 ms × 3`, `250 ms × 3` oraz `300 ms × 4` (np. przez pierścień metropolitalny DWDM).',
          'Określ, które warstwy przełączników (Core C9600 vs Access C9300 StackWise vs FIAB) wymagają konserwatywnych, a które krótszych timerów.',
          'Zapisz dokładną sekwencję 3 poleceń pre-check i wycofania (`show bfd neighbors details`, `no isis bfd`, `show isis neighbors`).'
        ]
      }
    }
  );

  // =========================================================================
  // 17. sda5c4-underlay-loopback-rloc
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-loopback-rloc',
    {
      title: 'Вибір Loopback0 RLOC, пастки агрегації та правила досяжності /32',
      designBrief:
        'Захистіть найважливішу адресу кожного комутатора SD-Access — `Loopback0` (LISP RLOC і вихідний IP VXLAN VTEP) — від blackhole через агрегацію, дублікатів і нестабільних залежностей від фізичних інтерфейсів.',
      overview:
        'У Cisco SD-Access **`Loopback0` І Є ідентичністю комутатора.** Він одночасно слугує **LISP Routing Locator (RLOC)**, зовнішньою **IP-адресою джерела/призначення VXLAN VTEP**, кінцевою точкою **керування/SSH/NETCONF Catalyst Center**, а також типовим **source-інтерфейсом RADIUS/TACACS/Syslog/NTP**. Порушення досяжності `/32` до `Loopback0` — особливо через необережну **агрегацію маршрутів** — миттєво руйнує всі тунелі control plane та data plane.',
      keyConcepts: [
        {
          term: 'Чому фізичні інтерфейси НІКОЛИ не повинні бути RLOC',
          detail: 'Фізичний аплінк падає при витягуванні одного кабелю чи збої трансивера — розриваючи LISP-сесії, VXLAN-тунелі й сокети RADIUS, навіть коли резервні шляхи ECMP повністю здорові! Віртуальний `Loopback0` залишається в стані `UP/UP` доки живий сам комутатор.'
        },
        {
          term: 'Пастка агрегації `/32` (чому НЕ МОЖНА агрегувати Loopback!)',
          detail: 'Агрегація `10.100.0.0/22` на ядрі Intermediate чи ABR ламає **дві речі одразу**: (1) Edge-1 втрачає точний найкоротший шлях до справжнього `/32` RLOC Edge-2 (тромбонінг або blackhole при частковому обриві!), і (2) **LISP RLOC probing / перевірка next-hop BGP / MPLS** очікують точний запис `/32`! **НІКОЛИ не агрегуйте `Loopback0` усередині Fabric Site.**'
        },
        {
          term: 'Унікальність IP і `Loopback0` проти керувального `Vlan`',
          detail: 'Кожен комутатор у Fabric Site потребує **глобально унікальної `/32` адреси `Loopback0`** (`255.255.255.255`), нарізаної строго із суміжного пулу Loopback. Не запускайте виявлення Catalyst Center по транзитних IP P2P `/31` — завжди керуйте комутаторами через `Loopback0`!'
        }
      ],
      architectureDetails: [
        {
          title: 'Що трапляється, коли агрегація зустрічає часткову відмову',
          detail: 'Припустімо, Core-A і Core-B обидва анонсують агрегований маршрут `10.100.0.0/24` замість окремих `/32` Loopback. Коли Edge-12 втрачає аплінк до Core-A (залишаючись доступним **лише** через Core-B), Core-A **все одно** анонсує `10.100.0.0/24` — затягуючи половину всього VXLAN-трафіку до Edge-12 у **50% blackhole**!'
        },
        {
          title: 'Правило точного `/32` для зовнішніх сервісів (ISE / Catalyst Center)',
          detail: 'За межами Fabric Site (у бік DC/ISE/Catalyst Center) агрегація **усього блоку Loopback кампусу** (наприклад, `10.100.0.0/22`, що анонсується **з** Border на DC) **Є** чудовою гігієною — просто **ніколи** не агрегуйте *всередині* IS-IS домену Fabric Site, де вузли Edge/CP/Border розвʼязують RLOC один одного!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Зміна IP `Loopback0` на живому провізіонованому Fabric Edge **знищує** його реєстрації LISP, пірів NVE VTEP, кореляцію інвентарю Catalyst Center і запис клієнта NAS в ISE (`NAD` IP!). Ставтеся до `Loopback0` як до незмінного після Day-0 — змінюйте адресу лише через повний контрольований de-provision/re-provision.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною будь-якого фільтра маршрутів, prefix-list або межі області, що стосується `10.100.0.0/22`, збережіть `show ip route isis 10.100.0.0 255.255.252.0 longer-prefixes` на вузлі CP і переконайтеся, що кількість точних `/32` дорівнює загальній кількості комутаторів фабрики. Негайно відкотіть фільтр, якщо лічильник `/32` зменшиться.'
        }
      ],
      cliTitles: [
        'Перевірка точного `/32` Loopback0 RLOC і привʼязки source NVE (Simulated evidence)',
        'Аудит привʼязки джерела для RADIUS / Catalyst Center (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Loopback0` має маску `/32` (`255.255.255.255`), `nve1` використовує `source-interface Loopback0`, `show ip route 10.100.0.0 255.255.252.0 longer-prefixes` повертає точні `/32` для кожного комутатора (без прихованих агрегацій), а RADIUS/TACACS/NTP/Syslog привʼязані до `Loopback0`.',
      troubleshooting: [
        {
          symptom: 'ISE відхиляє запити 802.1X із помилкою «Unknown NAD / Network Device not found» після failover на Edge',
          causes: [
            'Відсутня команда `ip radius source-interface Loopback0`, тому пакети виходять із `/31` P2P IP замість зареєстрованого `Loopback0` NAS IP!',
            'Комутатор перемкнув трафік на вторинний аплінк, чия IP-адреса відсутня у списку Network Devices в ISE.'
          ],
          resolution: [
            'Перевірте `show run | include radius source` і задайте `ip radius source-interface Loopback0` (а також аналогічні для `tacacs`, `logging`, `ntp`, `ssh`).',
            'Підтвердьте, що IP `Loopback0` точно збігається із записом NAD у Cisco ISE.'
          ]
        },
        {
          symptom: 'Дублікат IP `Loopback0` викликає флапи SSH-сесій, випадкові розриви LISP і втрату трафіку між двома шафами',
          causes: [
            'Ручний шаблон CLI скопіював однакову адресу `Loopback0` на другий комутатор без резервування в IPAM.'
          ],
          resolution: [
            'Перевірте `show isis database` / `show cdp neighbors detail` на наявність двох різних hostname з однаковим `10.100.0.x/32`.',
            'Негайно ізолюйте новий дублікат, призначте унікальний `/32` `Loopback0` з IPAM, оновіть System ID NET і повторно підключіть комутатор.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НІКОЛИ не можна агрегувати адреси `Loopback0` усередині IS-IS underlay SD-Access Fabric Site?',
          a: 'B1-B2: Агрегація приховує адреси окремих комутаторів і ламає трафік при обриві одного лінка. Детальніше рівня Senior: усередині фабрики кожен Edge, CP і Border потребує точного маршруту `/32` до RLOC `Loopback0` кожного піра. Якщо два ядра анонсують агрегацію `/24`, а Edge втрачає лінк до Core-A, Core-A далі притягує трафік `/24` і **викидає його в blackhole** замість переключення на Core-B. Агрегуйте блок Loopback лише на **виході** за межі сайту.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `Loopback0` має бути `/32` і використовуватися як source для RADIUS, TACACS+, Syslog і NVE1?',
          a: 'B1-B2: Loopback лишається піднятим, навіть якщо відмовить один кабель, забезпечуючи єдину стабільну IP-ідентичність для всіх сервісів. Детальніше рівня Senior: привʼязка LISP RLOC, VXLAN `nve1`, керування Catalyst Center та ISE RADIUS (`NAD`) до одного незмінного `/32` `Loopback0` усуває зміну IP при ECMP-перемиканні, запобігає збоям «Unknown NAD» і дає узгоджене журналювання.',
          difficulty: 'Senior'
        },
        {
          q: 'Що миттєво ламається, якщо інженер випадково призначить дублікат IP `Loopback0` новому комутатору?',
          a: 'B1-B2: Обидва комутатори претендують на одну адресу, спричиняючи хаотичні обриви й втрату трафіку по всій фабриці. Детальніше рівня Senior: IS-IS балансує або відправляє `/32` у blackhole між двома неповʼязаними комутаторами, LISP Control Plane агресивно перезаписує EID-to-RLOC, декапсуляція VXLAN падає не на тому VTEP, а Catalyst Center/ISE не відрізняють відправника. Завжди беріть Loopback з IPAM або LAN Automation.',
          difficulty: 'Senior'
        },
        {
          q: 'Де САМЕ агрегація блоку кампусних `Loopback0` (`10.100.0.0/22`) насправді рекомендована?',
          a: 'B1-B2: На зовнішньому Border на виході з кампусу до дата-центру чи WAN — а не всередині самого кампусу. Детальніше рівня Senior: анонс єдиної агрегації `/22` від Border/Core до зовнішніх фаєрволів DC, ISE та Catalyst Center тримає глобальну таблицю маршрутизації компактною й ізолює WAN від локальних флапів лінків, тоді як усі вузли *всередині* кампусу зберігають точність `/32` RLOC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симуляція цілісності Loopback0 RLOC та пастки агрегації',
        objectives: [
          'Перевірити пул `/32` Loopback на прогалини, дублікати та відсутні source-привʼязки',
          'Простежити точний blackhole від агрегації всередині кампусу з двома ядрами'
        ],
        steps: [
          'Накресліть топологію з двома ядрами (`Core-A`, `Core-B`, `Edge-12`), де `Edge-12` втрачає лінк до `Core-A`. Порівняйте пересилання з анонсами `/32` проти агрегації `/24`.',
          'Перелічіть 5 глобальних команд IOS-XE, що привʼязують площини керування та overlay до `Loopback0`.',
          'Перевірте точну звірку кількості `/32` між `show ip route ... longer-prefixes` та інвентарем комутаторів Catalyst Center.'
        ]
      }
    },
    {
      title: 'Dobór Loopback0 RLOC, pułapki sumaryzacji i reguły osiągalności /32',
      designBrief:
        'Chroń najważniejszy adres każdego przełącznika SD-Access — `Loopback0` (LISP RLOC i źródłowe IP VXLAN VTEP) — przed blackhole z sumaryzacji, duplikatami i niestabilnymi zależnościami od fizycznych interfejsów.',
      overview:
        'W Cisco SD-Access **`Loopback0` JEST tożsamością przełącznika.** Pełni jednocześnie funkcję **LISP Routing Locator (RLOC)**, zewnętrznego **źródłowego/docelowego IP VXLAN VTEP**, punktu końcowego **zarządzania/SSH/NETCONF Catalyst Center** oraz domyślnego **interfejsu źródłowego RADIUS/TACACS/Syslog/NTP**. Przerwanie osiągalności `/32` do `Loopback0` — zwłaszcza przez nieostrożną **sumaryzację tras** — natychmiast zrywa wszystkie tunele control plane i data plane.',
      keyConcepts: [
        {
          term: 'Dlaczego interfejsy fizyczne NIGDY nie mogą być RLOC',
          detail: 'Fizyczny uplink spada przy wypięciu kabla lub awarii wkładki SFP — zrywając sesje LISP, tunele VXLAN i gniazda RADIUS, mimo że równoległe ścieżki ECMP działają! Wirtualny `Loopback0` pozostaje `UP/UP`, dopóki działa sam przełącznik.'
        },
        {
          term: 'Pułapka sumaryzacji `/32` (dlaczego NIE sumaryzować Loopbacków!)',
          detail: 'Sumaryzacja `10.100.0.0/22` na rdzeniu Intermediate lub ABR psuje **dwie rzeczy naraz**: (1) Edge-1 traci najkrótszą ścieżkę do dokładnego `/32` RLOC Edge-2 (tromboning lub blackhole przy awarii częściowej!), oraz (2) **LISP RLOC probing / sprawdzanie BGP next-hop / MPLS** oczekują dokładnego wpisu `/32`! **NIGDY nie sumaryzuj `Loopback0` wewnątrz Fabric Site.**'
        },
        {
          term: 'Unikalność IP i `Loopback0` vs zarządzający `Vlan`',
          detail: 'Każdy przełącznik w Fabric Site wymaga **globalnie unikalnego `/32` `Loopback0`** (`255.255.255.255`) z ciągłej puli Loopback. Unikaj odkrywania Catalyst Center po adresach łączy `/31` P2P — zawsze zarządzaj przełącznikami przez `Loopback0`!'
        }
      ],
      architectureDetails: [
        {
          title: 'Co dzieje się, gdy sumaryzacja spotka awarię częściową',
          detail: 'Załóżmy, że Core-A i Core-B rozgłaszają sumaryzację `10.100.0.0/24` zamiast pojedynczych `/32` Loopbacków. Gdy Edge-12 straci uplink do Core-A (pozostając dostępnym **tylko** przez Core-B), Core-A **wciąż** rozgłasza `10.100.0.0/24` — ściągając połowę pakietów VXLAN dla Edge-12 w **50% blackhole**!'
        },
        {
          title: 'Reguła dokładnego `/32` dla usług zewnętrznych (ISE / Catalyst Center)',
          detail: 'Na zewnątrz Fabric Site (w stronę DC/ISE/Catalyst Center) sumaryzacja **całego bloku Loopback kampusu** (np. `10.100.0.0/22` rozgłaszane **z** Bordera do DC) **JEST** świetną praktyką — po prostu **nigdy** nie sumaryzuj *wewnątrz* domeny IS-IS Fabric Site, gdzie Edge/CP/Border rozwiązują wzajemnie swoje RLOC!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zmiana IP `Loopback0` na żywym Fabric Edge **niszczy** jego rejestracje LISP, peerów NVE VTEP, korelację inwentarza Catalyst Center oraz wpis klienta NAS w ISE (`NAD` IP!). Traktuj `Loopback0` jako niezmienny po Day-0 — zmiana adresu wymaga pełnego kontrolowanego de-provision/re-provision.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed modyfikacją filtru tras, prefix-list lub granicy obszaru dotykającej `10.100.0.0/22` zapisz `show ip route isis 10.100.0.0 255.255.252.0 longer-prefixes` na węźle CP i sprawdź, czy liczba dokładnych `/32` równa się liczbie przełączników fabricu. Natychmiast cofnij filtr, jeśli licznik `/32` spadnie.'
        }
      ],
      cliTitles: [
        'Weryfikacja dokładnego `/32` Loopback0 RLOC i powiązania źródła NVE (Simulated evidence)',
        'Audyt powiązania źródła dla RADIUS / Catalyst Center (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Loopback0` ma maskę `/32` (`255.255.255.255`), `nve1` używa `source-interface Loopback0`, `show ip route 10.100.0.0 255.255.252.0 longer-prefixes` zwraca dokładne `/32` dla każdego przełącznika (zero ukrytych sumaryzacji), a RADIUS/TACACS/NTP/Syslog wychodzą z `Loopback0`.',
      troubleshooting: [
        {
          symptom: 'ISE odrzuca żądania 802.1X błędem „Unknown NAD / Network Device not found” po failover na Edge',
          causes: [
            'Brak `ip radius source-interface Loopback0`, przez co pakiety wychodzą z `/31` P2P IP zamiast zarejestrowanego `Loopback0` NAS IP!',
            'Przełącznik przełączył ruch na zapasowy uplink, którego IP nie ma na liście Network Devices w ISE.'
          ],
          resolution: [
            'Sprawdź `show run | include radius source` i skonfiguruj `ip radius source-interface Loopback0` (oraz odpowiedniki dla `tacacs`, `logging`, `ntp`, `ssh`).',
            'Potwierdź, że IP `Loopback0` dokładnie odpowiada wpisowi NAD w Cisco ISE.'
          ]
        },
        {
          symptom: 'Duplikat IP `Loopback0` powoduje flapy sesji SSH, losowe rozłączenia LISP i awarie ruchu między dwiema szafami',
          causes: [
            'Ręczny szablon CLI skopiował identyczny adres `Loopback0` na drugi przełącznik bez rezerwacji w IPAM.'
          ],
          resolution: [
            'Sprawdź `show isis database` / `show cdp neighbors detail` pod kątem dwóch różnych nazw hostów rozgłaszających ten sam `10.100.0.x/32`.',
            'Natychmiast odizoluj zduplikowany przełącznik, przydziel unikalny `/32` `Loopback0` z IPAM, dopasuj System ID NET i ponownie włącz do sieci.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie wolno sumaryzować adresów `Loopback0` wewnątrz IS-IS underlay SD-Access Fabric Site?',
          a: 'B1-B2: Sumaryzacja ukrywa adresy poszczególnych przełączników i psuje ruch przy awarii jednego łącza. Szczegóły poziomu Senior: wewnątrz fabricu każdy Edge, CP i Border potrzebuje dokładnej ścieżki `/32` do RLOC `Loopback0` każdego partnera. Jeśli dwa rdzenie rozgłaszają sumaryzację `/24`, a Edge traci link do Core-A, Core-A nadal przyciąga ruch `/24` i **kieruje go w blackhole** zamiast przełączyć na Core-B. Sumaryzuj blok Loopback tylko **wychodząc** z lokalizacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `Loopback0` musi mieć maskę `/32` i służyć jako źródło dla RADIUS, TACACS+, Syslog i NVE1?',
          a: 'B1-B2: Loopback pozostaje aktywny nawet przy awarii kabla, dając każdej usłudze jedno stabilne IP przełącznika. Szczegóły poziomu Senior: zakotwiczenie LISP RLOC, VXLAN `nve1`, zarządzania Catalyst Center i ISE RADIUS (`NAD`) na niezmiennym `/32` `Loopback0` eliminuje zmiany IP przy failover ECMP, zapobiega błędom „Unknown NAD” i zapewnia spójne logowanie.',
          difficulty: 'Senior'
        },
        {
          q: 'Co psuje się natychmiast, gdy inżynier przypadkowo nada duplikat IP `Loopback0` nowemu przełącznikowi?',
          a: 'B1-B2: Oba przełączniki przejmują ten sam adres, wywołując losowe rozłączenia i utratę ruchu w całym fabricu. Szczegóły poziomu Senior: IS-IS równoważy lub wrzuca `/32` w blackhole między dwoma obcymi przełącznikami, LISP Control Plane gwałtownie nadpisuje mapowania EID-to-RLOC, dekapsulacja VXLAN trafia na zły VTEP, a Catalyst Center/ISE nie odróżniają nadawcy. Zawsze pobieraj Loopbacki z IPAM lub LAN Automation.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie WŁAŚCIWIE zaleca się sumaryzację kampusu `Loopback0` (`10.100.0.0/22`)?',
          a: 'B1-B2: Na zewnętrznym Borderze przy wyjściu z kampusu do centrum danych lub WAN — nie wewnątrz kampusu. Szczegóły poziomu Senior: rozgłaszanie jednej sumaryzacji `/22` z Bordera/Core do zewnętrznych firewalli DC, ISE i Catalyst Center utrzymuje małe tablice routingu i chroni WAN przed lokalnymi flapami łączy, podczas gdy wszystkie węzły *wewnątrz* kampusu zachowują precyzję `/32` RLOC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja integralności Loopback0 RLOC i pułapki sumaryzacji',
        objectives: [
          'Zrobić audyt puli `/32` Loopback pod kątem luk, duplikatów i brakujących powiązań źródłowych',
          'Prześledzić dokładny blackhole wywołany sumaryzacją wewnątrz dwurdzeniowego kampusu'
        ],
        steps: [
          'Narysuj topologię dwurdzeniową (`Core-A`, `Core-B`, `Edge-12`), w której `Edge-12` traci łącze do `Core-A`. Porównaj przekazywanie przy rozgłaszaniu `/32` vs sumaryzacji `/24`.',
          'Wypisz 5 globalnych poleceń IOS-XE przypinających płaszczyzny zarządzania i overlay do `Loopback0`.',
          'Zweryfikuj kontrolę liczby `/32` porównującą `show ip route ... longer-prefixes` z inwentarzem przełączników Catalyst Center.'
        ]
      }
    }
  );

  // =========================================================================
  // 18. sda5c4-underlay-multicast
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-multicast',
    {
      title: 'Underlay Multicast: PIM ASM/SSM, компроміси Head-End Replication проти нативного Multicast',
      designBrief:
        'Зважено обирайте між Head-End Replication (HER) і нативним Underlay Multicast (PIM ASM/SSM) для Layer-2 флудингу та overlay multicast у SD-Access — балансуючи ефективність реплікації проти складності PIM/RP.',
      overview:
        'Навіть усередині L3-маршрутизованої фабрики SD-Access певний трафік потребує **доставки «один-до-багатьох»**: **overlay multicast** (IPTV, оповіщення, розгортання образів, біржові потоки) і **BUM / L2 flooding** (коли увімкнено для застарілого OT/mDNS). SD-Access підтримує **дві стратегії транспорту в underlay**: **Head-End Replication (HER)** (прості unicast-копії — нуль PIM!) і **Native Underlay Multicast** (**PIM-ASM** або **PIM-SSM** — масштабована реплікація однієї копії в ядрі, вища операційна складність).',
      keyConcepts: [
        {
          term: 'Head-End Replication (HER / Ingress Replication)',
          detail: 'Вхідний комутатор Edge створює **одну unicast-копію VXLAN для кожного зацікавленого віддаленого Edge** і відправляє їх звичайним unicast IS-IS! **Плюси:** нуль PIM, нуль RP/MSDP, проста діагностика. **Мінуси:** погано масштабується, якщо 80+ Edge отримують високобітрейтний multicast або важкий L2-флудинг (смуга множиться в `N×` на вхідному аплінку!).'
        },
        {
          term: 'Нативний Underlay Multicast (PIM-SSM проти PIM-ASM)',
          detail: 'Використовує **PIM-SSM (RFC 4607, `232.0.0.0/8`)** — сучасний рекомендований вибір, **нуль Rendezvous Point (RP)!** — або застарілий **PIM-ASM (`239.x.x.x`)** з Anycast RP/MSDP по underlay. Вхідний Edge надсилає **один** інкапсульований пакет; проміжні комутатори ядра реплікують його ефективно лише туди, де є підписники.'
        },
        {
          term: 'Дві окремі площини Multicast (не плутайте!)',
          detail: 'Розрізняйте **Underlay Multicast** (`Loopback0` VTEP приєднуються до зовнішньої групи `232.x.x.x` чи `239.x.x.x` для транспорту VXLAN) та **Overlay Multicast** (кінцеві точки запускають IGMP всередині `Corp_VN` для IPTV/оповіщень). Catalyst Center акуратно зіставляє overlay-групи з транспортними групами underlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило за замовчуванням: починайте з HER, доки немає обґрунтування!',
          detail: 'Для стандартних корпоративних кампусів (звичайні офісні VLAN, L2 flooding ВИМК, немає важкого IPTV/Ghost-образів на 50+ шаф) **HER значно простіший** і повністю виключає збої PIM/RP. Вмикайте **Native Underlay Multicast (переважно SSM!)** лише тоді, коли високошвидкісний multicast (цифрові вивіски, заводська телеметрія, відеостіни, масове клонування ПК) розсилається одночасно на **багато** Edge.'
        },
        {
          title: 'Правило узгодження RPF (Reverse Path Forwarding)',
          detail: 'Нативний PIM критично залежить від **успішного проходження перевірок RPF** за unicast-таблицею IS-IS! Асиметричні маршрути, відсутність `ip pim sparse-mode` на *будь-якому* транзитному лінку Intermediate або відсутність PIM на `Loopback0` тихо відкидають multicast — навіть коли unicast-пінги працюють на 100%!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте **PIM-ASM** без резервованого **Anycast RP + MSDP** (або використовуйте PIM-SSM, щоб повністю позбутися RP!). Також перевірте **точні апаратні ліміти Catalyst 9200/9300/9500** щодо черг реплікації multicast та максимуму записів `(*,G)/(S,G)` перед увімкненням L2 flooding + multicast.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо Native Underlay Multicast зазнає збоїв RPF/RP під час впровадження, Catalyst Center дозволяє повернути малі/низькошвидкісні групи назад на **HER** (unicast underlay) на час діагностики `show ip mroute` / `show ip rpf`, не зачіпаючи unicast-звʼязність користувачів.'
        }
      ],
      cliTitles: [
        'Перевірка Underlay PIM-SSM Multicast (Simulated evidence)',
        'Перевірка Head-End Replication (HER) і Overlay Multicast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): за Native SSM `show ip pim neighbor` дзеркалить `show isis neighbors` на кожному P2P-лінку, `show ip rpf 10.100.0.11` розвʼязується через IS-IS без помилок RPF, а `show ip mroute 232.1.1.10` містить коректні інтерфейси `OIL` до підписаних Edge. За HER `show nve vni detail` підтверджує unicast Ingress Replication (`IR`) без залежності від PIM.',
      comparisonTable: {
        title: 'Head-End Replication (HER) проти Native Underlay Multicast (PIM-SSM / ASM)',
        headers: ['Фактор', 'Head-End Replication (HER)', 'Native PIM-SSM', 'Native PIM-ASM'],
        rows: [
          ['Протокол Underlay', 'Немає (чистий unicast IS-IS)', 'PIM-SSM (`232.0.0.0/8`)', 'PIM-ASM + Anycast RP/MSDP'],
          ['Масштабування смуги', 'Слабке (`N×` копій на вході)', 'Відмінне (1 копія на лінк)', 'Відмінне (1 копія на лінк)'],
          ['Операційна складність', 'Дуже низька', 'Середня (без RP!)', 'Висока (збої RP/MSDP/BSR)'],
          ['Найкраще застосування', 'Стандартний офіс / малий fan-out', 'Масштабне IPTV / оповіщення / OT', 'Лише застарілі ASM-додатки']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Multicast IPTV / оповіщення відтворюється чисто на Edge відправника, але обривається на всіх віддалених Edge під Native Multicast',
          causes: [
            'Відсутня команда `ip pim sparse-mode` на одному інтерфейсі ядра Intermediate або `Loopback0`, що розриває дерево PIM.',
            'Збій перевірки RPF (розбіжність `show ip rpf`), бо лінк underlay не має PIM, але несе найнижчу метрику IS-IS.'
          ],
          resolution: [
            'Зіставте `show ip pim neighbor` і `show isis neighbors` на кожному хопі шляху — кожен IS-IS лінк мусить мати відповідного сусіда PIM!',
            'Виконайте `show ip rpf <source-rloc>` і перевірте `show ip mroute <group> count` на наявність `RPF failures`.'
          ]
        },
        {
          symptom: 'Увімкнення L2 Flooding із Head-End Replication насичує аплінк 1G шафи під час ранкових broadcast/клонування образів',
          causes: [
            'Вхідний Edge дублює кожен кадр broadcast/unknown-unicast/multicast у `N×` разів (по разу на кожен віддалений Edge у залитому пулі).'
          ],
          resolution: [
            'Тримайте **L2 Flooding ВИМКНЕНИМ** у стандартних IT VLAN (покладайтеся на обробку ARP через LISP).',
            'Для обовʼязкового широкомасштабного флудингу/клонування збільште швидкість аплінка або переведіть VN/пул на **Native Underlay PIM-SSM**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте Head-End Replication (HER) і Native Underlay Multicast у Cisco SD-Access.',
          a: 'B1-B2: HER надсилає окремі unicast-копії кожному комутатору (просто, без multicast-маршрутизації), а Native Multicast надсилає одну копію, яку ефективно дублює ядро. Детальніше рівня Senior: HER не потребує PIM/RP і спрощує експлуатацію day-2, тому ідеальний при вимкненому L2 flooding або малому fan-out. Native Multicast масштабує важкі потоки «один-до-багатьох» (IPTV, оповіщення, OT) на 50+ шаф без насичення вхідного аплінка Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому PIM-SSM значно кращий за PIM-ASM для greenfield-розгортання Native Underlay Multicast у SD-Access?',
          a: 'B1-B2: SSM прибирає потребу в Rendezvous Point (RP), що усуває велике джерело збоїв. Детальніше рівня Senior: PIM-SSM (RFC 4607, `232.0.0.0/8`) будує найкоротші дерева `(S,G)` напряму до джерел, вивчених через LISP/IGMPv3, із **нулем** RP, Anycast RP, MSDP або перемикань спільного дерева `(*,G)` — різко знижуючи кількість багів multicast.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому кожен транзитний лінк IS-IS underlay також мусить запускати PIM при увімкненому Native Underlay Multicast?',
          a: 'B1-B2: Тому що multicast перевіряє найкоротший зворотний шлях — якщо він не говорить PIM, пакети відкидаються! Детальніше рівня Senior: перевірка Reverse Path Forwarding (RPF) у PIM звертається до unicast-таблиці IS-IS для пошуку найкращого інтерфейсу до RLOC джерела. Якщо IS-IS обирає лінк без `ip pim sparse-mode` (навіть коли паралельний лінк має PIM), RPF тихо відхиляє multicast-потік.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли Head-End Replication стає небезпечним на аплінку шафи доступу?',
          a: 'B1-B2: Коли один пристрій одночасно шле важкий multicast або broadcast десяткам інших комутаторів. Детальніше рівня Senior: потік відео або клонування образів `50 Mbps` через HER на `40` віддалених Edge множить вихідний трафік на аплінку відправника до **`2 Gbps`** (`40 × 50 Mbps`), миттєво переповнюючи канал `1G` і викликаючи мікросплески втрат для VoIP/корпоративного трафіку.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок смуги HER проти PIM-SSM та аудит RPF',
        objectives: [
          'Обчислити поріг насичення аплінка для HER залежно від кількості отримувачів',
          'Перевірити паритет 1:1 між сусідами IS-IS і PIM'
        ],
        steps: [
          'Розрахуйте утилізацію вхідного аплінка Edge для потоку IPTV `40 Mbps` при реплікації через HER проти PIM-SSM на `5`, `20` і `60` віддалених Edge-комутаторів.',
          'Укажіть, коли варто залишитися на HER, а коли ввімкнути PIM-SSM.',
          'Запишіть точні 3 команди, що виявляють розбіжність RPF (`show ip pim neighbor`, `show isis neighbors`, `show ip rpf`).'
        ]
      }
    },
    {
      title: 'Underlay Multicast: PIM ASM/SSM, kompromisy Head-End Replication vs natywny Multicast',
      designBrief:
        'Rozsądnie wybieraj między Head-End Replication (HER) a natywnym Underlay Multicast (PIM ASM/SSM) dla zalewania Layer 2 i overlay multicast w SD-Access — równoważąc wydajność replikacji ze złożonością PIM/RP.',
      overview:
        'Nawet w trasowanym fabricu L3 SD-Access część ruchu wymaga dostarczania **jeden-do-wielu**: **overlay multicast** (IPTV, nagłośnienie, klonowanie obrazów, dane giełdowe) oraz **BUM / L2 flooding** (gdy włączony dla starszego OT/mDNS). SD-Access obsługuje **dwie strategie transportu w underlay**: **Head-End Replication (HER)** (proste kopie unicast — zero PIM!) i **Native Underlay Multicast** (**PIM-ASM** lub **PIM-SSM** — skalowalna replikacja jednej kopii w rdzeniu, większa złożoność operacyjna).',
      keyConcepts: [
        {
          term: 'Head-End Replication (HER / Ingress Replication)',
          detail: 'Wejściowy przełącznik Edge tworzy **jedną kopię unicast VXLAN dla każdego zainteresowanego zdalnego Edge** i wysyła je standardowym unicastowym IS-IS! **Zalety:** zero PIM, zero RP/MSDP, trywialna diagnostyka. **Wady:** słabe skalowanie, gdy 80+ Edge odbiera strumień o wysokim bitrate lub duży broadcast L2 (pasmo mnoży się `N×` na wejściowym uplinku!).'
        },
        {
          term: 'Natywny Underlay Multicast (PIM-SSM vs PIM-ASM)',
          detail: 'Używa **PIM-SSM (RFC 4607, `232.0.0.0/8`)** — nowoczesnego zalecanego wyboru, **zero Rendezvous Point (RP)!** — lub starszego **PIM-ASM (`239.x.x.x`)** z Anycast RP/MSDP w underlay. Wejściowy Edge wysyła **jeden** enkapsulowany pakiet; węzły rdzenia replikują go wydajnie wyłącznie do Edge, które dołączyły do grupy.'
        },
        {
          term: 'Dwie odrębne płaszczyzny Multicast (nigdy ich nie myl!)',
          detail: 'Odróżniaj **Underlay Multicast** (`Loopback0` VTEP dołączające do zewnętrznej grupy `232.x.x.x` lub `239.x.x.x` dla transportu VXLAN) od **Overlay Multicast** (endpointy używające IGMP wewnątrz `Corp_VN` dla IPTV/nagłośnienia). Catalyst Center przejrzyście mapuje grupy overlay na grupy transportowe underlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada domyślna: zacznij od HER, chyba że uzasadnisz inaczej!',
          detail: 'Dla standardowych kampusów korporacyjnych (biurowe VLAN, L2 flooding WYŁ, brak ciężkiego IPTV/klonowania obrazów na 50+ szaf) **HER jest drastycznie prostszy** i eliminuje awarie PIM/RP. Włącz **Native Underlay Multicast (preferowanie SSM!)** dopiero wtedy, gdy szybki multicast (digital signage, telemetria fabryczna, ściany wideo, imaging) rozchodzi się jednocześnie do **wielu** Edge.'
        },
        {
          title: 'Zasada zgodności RPF (Reverse Path Forwarding)',
          detail: 'Natywny PIM ściśle zależy od **pomyślnego przejścia testu RPF** wobec unicastowej tablicy IS-IS! Asymetryczne trasy, brak `ip pim sparse-mode` na *dowolnym* łączu pośrednim Intermediate lub brak PIM na `Loopback0` po cichu zrzucają multicast — mimo 100% działania pingów unicast!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj **PIM-ASM** bez redundantnego **Anycast RP + MSDP** (lub użyj PIM-SSM, aby całkowicie wyeliminować RP!). Zweryfikuj też **dokładne limity sprzętowe Catalyst 9200/9300/9500** dla kolejek replikacji multicast i maks. liczby wpisów `(*,G)/(S,G)` przed włączeniem L2 flooding + multicast.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Jeśli Native Underlay Multicast napotka błędy RPF/RP podczas wdrożenia, Catalyst Center pozwala cofnąć małe/niskoprzepustowe grupy na **HER** (unicast underlay) na czas analizy `show ip mroute` / `show ip rpf`, nie przerywając ruchu unicast użytkowników.'
        }
      ],
      cliTitles: [
        'Weryfikacja Underlay PIM-SSM Multicast (Simulated evidence)',
        'Sprawdzenie Head-End Replication (HER) i Overlay Multicast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przy Native SSM `show ip pim neighbor` odzwierciedla `show isis neighbors` na każdym łączu P2P, `show ip rpf 10.100.0.11` rozwiązuje się przez IS-IS bez błędów RPF, a `show ip mroute 232.1.1.10` wymienia poprawne `OIL` do dołączonych Edge. Przy HER `show nve vni detail` potwierdza unicast Ingress Replication (`IR`) bez zależności od PIM.',
      comparisonTable: {
        title: 'Head-End Replication (HER) vs Native Underlay Multicast (PIM-SSM / ASM)',
        headers: ['Czynnik', 'Head-End Replication (HER)', 'Native PIM-SSM', 'Native PIM-ASM'],
        rows: [
          ['Protokół Underlay', 'Brak (czysty unicast IS-IS)', 'PIM-SSM (`232.0.0.0/8`)', 'PIM-ASM + Anycast RP/MSDP'],
          ['Skalowanie pasma', 'Słabe (`N×` kopii na wejściu)', 'Świetne (1 kopia na łącze)', 'Świetne (1 kopia na łącze)'],
          ['Złożoność operacyjna', 'Bardzo niska', 'Średnia (brak RP!)', 'Wysoka (awarie RP/MSDP/BSR)'],
          ['Najlepsze dopasowanie', 'Standardowe biuro / mały fan-out', 'Duże IPTV / paging / OT', 'Tylko starsze aplikacje ASM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Multicast IPTV / paging odtwarza się czysto na Edge nadawcy, lecz znika na wszystkich zdalnych Edge przy Native Multicast',
          causes: [
            'Brak `ip pim sparse-mode` na jednym z interfejsów rdzenia Intermediate lub `Loopback0`, co zrywa drzewo PIM.',
            'Błąd testu RPF (niezgodność `show ip rpf`), bo łącze underlay nie ma PIM przy najniższej metryce IS-IS.'
          ],
          resolution: [
            'Porównaj `show ip pim neighbor` obok `show isis neighbors` na każdym skoku ścieżki — każde łącze IS-IS musi mieć odpowiedniego sąsiada PIM!',
            'Uruchom `show ip rpf <source-rloc>` i sprawdź `show ip mroute <group> count` pod kątem `RPF failures`.'
          ]
        },
        {
          symptom: 'Włączenie L2 Flooding z Head-End Replication wysyca uplink 1G szafy podczas porannych broadcastów/imagingu',
          causes: [
            'Wejściowy Edge replikuje każdą ramkę broadcast/unknown-unicast/multicast `N×` (raz na każdy zdalny Edge w zalewanej puli).'
          ],
          resolution: [
            'Utrzymuj **L2 Flooding WYŁĄCZONY** na standardowych IT VLAN (polegaj na obsłudze ARP przez LISP).',
            'Dla wymaganego szerokiego zalewania/imagingu zwiększ pasmo uplinku lub przenieś tę VN/pulę na **Native Underlay PIM-SSM**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj Head-End Replication (HER) vs Native Underlay Multicast w Cisco SD-Access.',
          a: 'B1-B2: HER wysyła osobne kopie unicast do każdego przełącznika (proste, bez routingu multicast), a Native Multicast wysyła jedną kopię wydajnie duplikowaną przez rdzeń. Szczegóły poziomu Senior: HER nie wymaga PIM/RP i upraszcza utrzymanie day-2, więc idealnie pasuje przy wyłączonym L2 flooding lub małym fan-out. Native Multicast skaluje ciężkie strumienie jeden-do-wielu (IPTV, paging, OT) na 50+ szaf bez zatykania uplinku wejściowego Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego PIM-SSM jest zdecydowanie preferowany ponad PIM-ASM w greenfieldowym wdrożeniu Native Underlay Multicast w SD-Access?',
          a: 'B1-B2: SSM usuwa potrzebę Rendezvous Point (RP), eliminując duże źródło awarii. Szczegóły poziomu Senior: PIM-SSM (RFC 4607, `232.0.0.0/8`) buduje najkrótsze drzewa `(S,G)` prosto do źródeł poznanych przez LISP/IGMPv3 z **zerem** RP, Anycast RP, MSDP czy przełączania drzewa współdzielonego `(*,G)` — radykalnie ograniczając błędy operacyjne multicast.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego każde tranzytowe łącze IS-IS underlay musi też uruchamiać PIM przy włączonym Native Underlay Multicast?',
          a: 'B1-B2: Ponieważ multicast sprawdza najkrótszą ścieżkę wstecz — jeśli ta ścieżka nie mówi PIM, pakiety są odrzucane! Szczegóły poziomu Senior: test Reverse Path Forwarding (RPF) w PIM sprawdza unicastowy RIB IS-IS, szukając najlepszego interfejsu powrotnego do źródłowego RLOC. Gdy IS-IS wybierze łącze bez `ip pim sparse-mode` (nawet jeśli równoległe łącze ma PIM), RPF cicho odrzuca strumień multicast.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy Head-End Replication staje się niebezpieczny na uplinku szafy dostępowej?',
          a: 'B1-B2: Gdy jedno urządzenie rozsyła ciężki multicast lub broadcast do dziesiątek innych przełączników naraz. Szczegóły poziomu Senior: strumień wideo lub imagingu `50 Mbps` wysłany przez HER do `40` zdalnych Edge mnoży ruch wychodzący na uplinku nadawcy do **`2 Gbps`** (`40 × 50 Mbps`), błyskawicznie dławiąc łącze `1G` i powodując dropy dla ruchu VoIP/firmowego.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Matematyka pasma HER vs PIM-SSM i audyt RPF',
        objectives: [
          'Policzyć próg wysycenia uplinku dla HER w funkcji liczby odbiorców',
          'Zweryfikować parytet 1:1 między sąsiadami IS-IS i PIM'
        ],
        steps: [
          'Wylicz obciążenie wejściowego uplinku Edge dla strumienia IPTV `40 Mbps` replikowanego przez HER vs PIM-SSM na `5`, `20` i `60` zdalnych Edge.',
          'Wskaż, kiedy pozostać przy HER, a kiedy włączyć PIM-SSM.',
          'Zapisz dokładnie 3 polecenia wykrywające niezgodność RPF (`show ip pim neighbor`, `show isis neighbors`, `show ip rpf`).'
        ]
      }
    }
  );

  // =========================================================================
  // 19. sda5c4-underlay-security-copp
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-security-copp',
    {
      title: 'Безпека Underlay, автентифікація маршрутизації та ізоляція площини керування (ACL і CoPP)',
      designBrief:
        'Захистіть underlay SD-Access від підключення неавторизованих маршрутизаторів, підробки VTEP і DoS-атак на control plane через криптографічну автентифікацію IS-IS, ACL на Loopback/VTY, CoPP і сувору ізоляцію площини керування.',
      overview:
        'Компрометація **overlay VN** зачіпає одного орендаря; компрометація **underlay** дає зловмиснику **повний контроль над усіма VN, комутаторами й VXLAN-тунелями!** Захист underlay SD-Access застосовує ешелоновану оборону: **криптографічну автентифікацію IS-IS** (HMAC-SHA за RFC 5310), **опційний лінковий MACsec**, суворий **CoPP**, **ACL на VTY/SNMP/API** і повне блокування **доступу користувацьких VN до `Loopback0`**.',
      keyConcepts: [
        {
          term: 'Криптографічна автентифікація IS-IS (RFC 5304 / 5310)',
          detail: 'Захищайте як **IIH Hello** (рівень інтерфейсу), так і **LSP/CSNP/PSNP** (рівень домену) через **key-chain HMAC-SHA-256** (віддавайте перевагу над застарілим cleartext або MD5!). Key-chain забезпечує **ротацію ключів без простою** (перекриття `accept-lifetime` / `send-lifetime`).'
        },
        {
          term: 'Ізоляція площини керування (нуль доступу користувачів до Loopback0!)',
          detail: 'Кінцеві точки у `Corp_VN`, `IoT_VN` і `Guest_VN` **ніколи** не повинні мати доступ по SSH, SNMP, NETCONF або надсилати підроблені UDP 4789/4342 до `10.100.0.0/22` (`Loopback0`). Обмежте лінії `vty`, SNMP, HTTP/RESTCONF і порти Control Plane LISP виключно авторизованими jump-хостами, Catalyst Center і сусідніми RLOC.'
        },
        {
          term: 'Control Plane Policing (CoPP) і апаратні ACL',
          detail: 'CoPP захищає CPU супервізора Catalyst 9000 від флуду (ARP, ICMP, rogue DHCP, спотворені VXLAN/LISP, скани Telnet/SSH), розділяючи **критичні** (`IS-IS`, `BFD`, `LISP`, `BGP`, `RADIUS`), **керувальні** (`SSH`, `SNMP`) та **невідомі/сміттєві** класи з безпечними лімітами.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому лінковий MACsec важливий на волокні між шафами',
          detail: 'Стандартний VXLAN-GPO передається **незашифрованим** у кабелі! На волокні через спільні кабель-канали, паркінги чи орендоване темне волокно вмикайте **switch-to-switch MACsec (802.1AE, 256-біт GCM)** на аплінках Catalyst 9300/9500/9600 — це шифрує кожен зовнішній кадр VXLAN + IS-IS + BFD на швидкості лінії з **нульовим навантаженням на CPU** (+32B MTU легко поглинаються `MTU 9100`!).'
        },
        {
          title: 'Слідкуйте за синхронізацією автентифікації з Catalyst Center!',
          detail: 'Якщо ви ввімкнули key-chain автентифікацію IS-IS **поза** Catalyst Center (вручну через CLI), наступні сесії **LAN Automation** або пуші шаблонів можуть завершитися збоєм приєднання! Координуйте key-chain через Day-N шаблони Catalyst Center (або документований еталон) із секретами-заглушками у вашому сховищі — ніколи не зберігайте ключі в Git!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Увімкнення `isis authentication mode md5` або `sha-256` на **одній** стороні миттєво розриває живе сусідство IS-IS! Завжди готуйте key-chain із **перекриттям** або виконуйте зміни на **обох сторонах у затвердженому вікні** з консоллю out-of-band. Щоб не заблокувати себе помилковим ACL на `line vty`, тримайте відкритою другу SSH-сесію.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тримайте **другу відкриту SSH-сесію** при посиленні `vty` ACL або `CoPP`. Якщо керування обривається або CoPP нарощує `dropped` на `IS-IS`/`BFD`/`LISP`, негайно зніміть змінений `access-class` / поверніть `policy-map` із запасної сесії (або консолі) і заново виміряйте легітимні інтенсивності.'
        }
      ],
      cliTitles: [
        'Автентифікація IS-IS Key-Chain (RFC 5310 HMAC-SHA) і захист VTY (Simulated evidence)',
        'Аудит дропів CoPP, статусу MACsec і небажаних відкритих сервісів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show key chain ISIS_UNDERLAY_KEYS` показує активний ключ `hmac-sha-256` (не cleartext), `show policy-map control-plane` показує **0 дропів** у класах `IS-IS`/`BFD`/`LISP`/`BGP`, `show mka sessions` показує статус `Secured` MACsec на відкритих волоконних лінках, а застарілі рядки HTTP/SNMPv2c відсутні.',
      troubleshooting: [
        {
          symptom: 'Сусідство IS-IS миттєво падає після ротації або впровадження key-chain автентифікації',
          causes: [
            'Зсув годинника на одному комутаторі поза межами вікна `accept-lifetime`/`send-lifetime`, що викликає невідповідність ключа.',
            'Невідповідність алгоритму (`md5` проти `hmac-sha-256`) або друкарська помилка в ключі на одному кінці.'
          ],
          resolution: [
            'Перевірте `show clock` і прапорець `currently active` у `show key chain` на **обох** сусідах.',
            'Узгодьте однаковий `key <id>`, алгоритм і перекриття часових вікон — за потреби коротко увімкніть `debug isis adj-packets` у вікні/лабі (негайно вимкніть після перевірки!).'
          ]
        },
        {
          symptom: 'Catalyst Center втрачає синхронізацію SSH/Telemetry або сесії LISP флапають під час інтенсивного сканування/broadcast',
          causes: [
            'Занадто жорсткий кастомний ліміт CoPP відкидає кадри `SSH/NETCONF`, `LISP` або `BFD`.',
            'Клас CoPP поставив масове керування або невідомий трафік вище критичних протоколів маршрутизації.'
          ],
          resolution: [
            'Перевірте `show policy-map control-plane input` на зростання лічильників `exceeded/violated` у критичних класах.',
            'Підвищте пороги CIR/PIR для легітимної телеметрії Catalyst Center Assurance і захистіть `BFD`/`IS-IS`/`LISP` у найвищому класі пріоритету.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому underlay SD-Access потребує окремого шифрування (наприклад, MACsec), якщо трафік іде через недовірене темне волокно?',
          a: 'B1-B2: Тому що стандартний VXLAN не шифрує трафік — будь-хто, хто підключиться до волокна, зможе все прочитати! Детальніше рівня Senior: RFC 7348 VXLAN-GPO інкапсулює внутрішні кадри у відкритому вигляді по UDP 4789, розкриваючи дані користувачів, VN, SGT і метадані IS-IS/LISP. Увімкнення лінкового **MACsec (802.1AE, 256-біт GCM)** на аплінках Catalyst 9000 шифрує все апаратно на швидкості лінії (+~32B, легко покриває `MTU 9100`).',
          difficulty: 'Principal'
        },
        {
          q: 'Як провести ротацію ключів автентифікації IS-IS на робочому кампусі зі 100 комутаторів без жодного розриву сусідства?',
          a: 'B1-B2: Спершу додайте новий ключ поруч зі старим, щоб комутатори приймали обидва, переведіть усіх на надсилання новим, а потім виведіть старий із дії. Детальніше рівня Senior: використовуючи IOS-XE `key chain` із перекриттям `accept-lifetime` і ступінчастим `send-lifetime` (RFC 5310 HMAC-SHA-256), Фаза 1 розгортає `key 2` (лише прийом), Фаза 2 перекриває відправлення `key 2` скрізь, а Фаза 3 завершує строк дії `key 1` — нуль втрачених Hello чи LSP!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому CoPP повинен обробляти IS-IS, BFD і LISP інакше, ніж опитування SNMP та пінги ICMP?',
          a: 'B1-B2: Якщо хтось заллє комутатор пінгами чи сканами, маршрутизація та керування мусять вижити! Детальніше рівня Senior: Control Plane Policing захищає CPU супервізора через розділення класів. Жорстке обмеження `ICMP`, масового `SNMP` і несанкціонованого `SSH/Telnet` при гарантованій смузі для `IS-IS`, `BFD`, `LISP`, `BGP` і `RADIUS` не дає DDoS-скану чи сплеску моніторингу покласти underlay фабрики.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому кінцевим точкам користувацьких VN треба явно блокувати доступ до адрес `Loopback0` комутаторів?',
          a: 'B1-B2: Користувачам потрібен лише їхній шлюз, а не прямий доступ до «мізків» керування комутаторами. Детальніше рівня Senior: дозвіл доступу до `10.100.0.0/22` відкриває шлях до перебору паролів SSH/RESTCONF, перерахування SNMP, виснаження CPU через попадання в CoPP і можливих підроблених пакетів UDP 4789/4342. Тримайте `Loopback0` недосяжним із користувацьких VN і захищайте `vty`/API ACL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захист Underlay і аудит безпростійної ротації ключів',
        objectives: [
          'Скласти графік ротації key-chain RFC 5310 із перекриттям',
          'Розподілити класи CoPP для IS-IS, BFD, LISP та ізоляції керування'
        ],
        steps: [
          'Створіть 3-фазну таблицю часової шкали для ротації `key 1` -> `key 2` (`hmac-sha-256`) із мітками часу перекриття `accept-lifetime` / `send-lifetime`.',
          'Класифікуйте 8 типів трафіку (`IS-IS`, `BFD`, `LISP 4342`, `RADIUS`, `Catalyst Center NETCONF`, `SNMP`, `ICMP`, `Unknown`) у 4 пріоритетні кошики CoPP.',
          'Переконайтеся, що жоден плейсхолдер у чернетці конфігурації не містить реальних секретів у відкритому вигляді.'
        ]
      }
    },
    {
      title: 'Bezpieczeństwo Underlay, uwierzytelnianie routingu i izolacja płaszczyzny zarządzania (ACL i CoPP)',
      designBrief:
        'Utwardź underlay SD-Access przeciw nieautoryzowanym routerom, podszywaniu VTEP i atakom DoS na control plane przy użyciu kryptograficznego uwierzytelniania IS-IS, ACL na Loopback/VTY, CoPP i ścisłej izolacji płaszczyzny zarządzania.',
      overview:
        'Przejęcie **overlay VN** dotyka jednego najemcy; przejęcie **underlay** oddaje napastnikowi **pełną kontrolę nad każdą VN, każdym przełącznikiem i każdym tunelem VXLAN!** Ochrona underlay SD-Access stosuje obronę w głąb: **kryptograficzne uwierzytelnianie IS-IS** (HMAC-SHA wg RFC 5310), **opcjonalny MACsec na łączu**, ścisłe **CoPP**, **ACL na VTY/SNMP/API** i blokowanie **dostępu z VN użytkowników do `Loopback0`**.',
      keyConcepts: [
        {
          term: 'Kryptograficzne uwierzytelnianie IS-IS (RFC 5304 / 5310)',
          detail: 'Chroń zarówno **IIH Hello** (poziom interfejsu), jak i **LSP/CSNP/PSNP** (poziom domeny) przy użyciu **key-chain HMAC-SHA-256** (preferowane nad przestarzałym cleartext lub MD5!). Key-chain umożliwia **bezprzerwową rotację kluczy** (zakładka `accept-lifetime` / `send-lifetime`).'
        },
        {
          term: 'Izolacja płaszczyzny zarządzania (zero dostępu użytkowników do Loopback0!)',
          detail: 'Endpointy w `Corp_VN`, `IoT_VN` i `Guest_VN` **nigdy** nie mogą łączyć się przez SSH, SNMP, NETCONF ani wysyłać sfałszowanych UDP 4789/4342 na `10.100.0.0/22` (`Loopback0`). Ogranicz linie `vty`, SNMP, HTTP/RESTCONF i porty Control Plane LISP ściśle do autoryzowanych hostów jump, Catalyst Center i partnerów RLOC.'
        },
        {
          term: 'Control Plane Policing (CoPP) i sprzętowe ACL',
          detail: 'CoPP chroni CPU superwizora Catalyst 9000 przed zalaniami (ARP, ICMP, rogue DHCP, zniekształcone VXLAN/LISP, skany Telnet/SSH), oddzielając klasy **krytyczne** (`IS-IS`, `BFD`, `LISP`, `BGP`, `RADIUS`), **zarządzania** (`SSH`, `SNMP`) oraz **nieznane/śmieciowe** z bezpiecznymi limitami.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego szyfrowanie MACsec na łączu ma znaczenie na włóknie między szafami',
          detail: 'Standardowy VXLAN-GPO jest **nieszyfrowany** na kablu! Na włóknach biegnących wspólnymi kanałami, garażami lub dzierżawionym ciemnym włóknem włącz **switch-to-switch MACsec (802.1AE, 256-bit GCM)** na uplinkach Catalyst 9300/9500/9600 — szyfrując każdą zewnętrzną ramkę VXLAN + IS-IS + BFD z szybkością linii przy **zerowym narzucie CPU** (+32B MTU z łatwością mieści się w `MTU 9100`!).'
        },
        {
          title: 'Pilnuj synchronizacji uwierzytelniania z Catalyst Center!',
          detail: 'Jeśli włączysz key-chain IS-IS **poza** Catalyst Center (ręcznym CLI), kolejne sesje **LAN Automation** lub szablony mogą nie dołączyć! Koordynuj key-chain przez szablony Day-N Catalyst Center (lub udokumentowany wzorzec), używając sekretów zastępczych z sejfu haseł — nigdy nie zapisuj kluczy w Git!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Włączenie `isis authentication mode md5` lub `sha-256` po **jednej** stronie natychmiast zrywa aktywne sąsiedztwo IS-IS! Zawsze przygotowuj key-chain z **zakładką czasową** lub wdrażaj po **obu stronach w zatwierdzonym oknie** z gotową konsolą out-of-band. Aby nie odciąć sobie dostępu błędnym ACL na `line vty`, utrzymuj drugą otwartą sesję SSH.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Utrzymuj **drugą otwartą sesję SSH** przy zaostrzaniu `vty` ACL lub `CoPP`. Jeśli zarządzanie padnie albo CoPP zwiększy `dropped` dla `IS-IS`/`BFD`/`LISP`, natychmiast usuń zmieniony `access-class` / cofnij `policy-map` z zapasowej sesji (lub konsoli) i ponownie zmierz prawidłowe natężenia pakietów.'
        }
      ],
      cliTitles: [
        'Uwierzytelnianie IS-IS Key-Chain (RFC 5310 HMAC-SHA) i utwardzanie VTY (Simulated evidence)',
        'Audyt dropów CoPP, statusu MACsec i zbędnych otwartych usług (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show key chain ISIS_UNDERLAY_KEYS` pokazuje aktywny klucz `hmac-sha-256` (bez cleartextu), `show policy-map control-plane` wykazuje **0 dropów** w klasach `IS-IS`/`BFD`/`LISP`/`BGP`, `show mka sessions` potwierdza `Secured` MACsec na eksponowanych włóknach, a stare usługi HTTP/SNMPv2c są nieobecne.',
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo IS-IS natychmiast spada po rotacji lub wdrożeniu key-chain uwierzytelniania',
          causes: [
            'Rozjazd zegara na jednym przełączniku poza oknem `accept-lifetime`/`send-lifetime`, powodujący niezgodność klucza.',
            'Niezgodność algorytmu (`md5` vs `hmac-sha-256`) lub literówka w ciągu klucza po jednej stronie.'
          ],
          resolution: [
            'Sprawdź `show clock` i flagę `currently active` w `show key chain` na **obu** sąsiadach.',
            'Potwierdź identyczne `key <id>`, algorytm i nakładające się okna ważności — w razie potrzeby krótko użyj `debug isis adj-packets` w labie/oknie (natychmiast wyłącz po diagnozie!).'
          ]
        },
        {
          symptom: 'Catalyst Center traci synchronizację SSH/Telemetry lub sesje LISP flapują przy dużym ruchu skanowania/broadcast',
          causes: [
            'Zbyt restrykcyjny własny limit CoPP zrzuca ramki `SSH/NETCONF`, `LISP` lub `BFD`.',
            'Klasa CoPP umieściła masowy ruch zarządzający lub nieznany wyżej niż krytyczne protokoły routingu.'
          ],
          resolution: [
            'Sprawdź `show policy-map control-plane input` pod kątem rosnących liczników `exceeded/violated` w klasach krytycznych.',
            'Podnieś progi CIR/PIR dla uprawnionej telemetrii Catalyst Center Assurance i chroń `BFD`/`IS-IS`/`LISP` w najwyższej klasie priorytetu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego underlay SD-Access wymaga osobnego szyfrowania (np. MACsec), jeśli ruch biegnie przez niezaufane ciemne włókno?',
          a: 'B1-B2: Ponieważ standardowy VXLAN nie szyfruje ruchu — każdy, kto podepnie się pod włókno, może wszystko odczytać! Szczegóły poziomu Senior: RFC 7348 VXLAN-GPO enkapsuluje ramki wewnętrzne jawnym tekstem po UDP 4789, ujawniając dane użytkowników, VN, SGT i metadane IS-IS/LISP. Włączenie **MACsec (802.1AE, 256-bit GCM)** na uplinkach Catalyst 9000 szyfruje całość sprzętowo z szybkością linii (+~32B bez problemu mieści się w `MTU 9100`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak przeprowadzić rotację kluczy uwierzytelniania IS-IS w produkcyjnym kampusie na 100 przełączników bez utraty sąsiedztwa?',
          a: 'B1-B2: Najpierw dodaj nowy klucz obok starego, by przełączniki akceptowały oba, potem przełącz wszystkich na wysyłanie nowym i na końcu wygaś stary. Szczegóły poziomu Senior: używając IOS-XE `key chain` z nakładającym się `accept-lifetime` i przesuniętym `send-lifetime` (RFC 5310 HMAC-SHA-256), Faza 1 wdraża `key 2` (tylko akceptacja), Faza 2 uruchamia wysyłanie `key 2` wszędzie, a Faza 3 wycofuje `key 1` — zero zrzuconych Hello i LSP!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego CoPP musi traktować IS-IS, BFD i LISP inaczej niż odpytywanie SNMP i pingi ICMP?',
          a: 'B1-B2: Jeśli ktoś zaleje przełącznik pingami lub skanowaniem, routing i sterowanie muszą przetrwać! Szczegóły poziomu Senior: Control Plane Policing chroni CPU superwizora przez rozdział klas ruchu. Ścisłe limitowanie `ICMP`, masowego `SNMP` i nieautoryzowanego `SSH/Telnet` przy gwarantowanym paśmie dla `IS-IS`, `BFD`, `LISP`, `BGP` i `RADIUS` nie pozwala skanowi DDoS ani skokowi monitoringu wyłączyć underlay fabricu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego endpointom z VN użytkowników trzeba jawnie zablokować dostęp do adresów `Loopback0` przełączników?',
          a: 'B1-B2: Użytkownicy potrzebują tylko swojej bramy, nigdy bezpośredniego dostępu do mechanizmów zarządzania przełącznikami. Szczegóły poziomu Senior: udostępnienie `10.100.0.0/22` zachęca do ataków brute-force na SSH/RESTCONF, enumeracji SNMP, obciążania CPU przez trafienia CoPP i wstrzykiwania sfałszowanych pakietów UDP 4789/4342. Utrzymuj `Loopback0` nieosiągalnym z VN użytkowników i wymuszaj jawne ACL na `vty`/API.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie Underlay i audyt bezprzerwowej rotacji kluczy',
        objectives: [
          'Zaprojektować harmonogram rotacji key-chain RFC 5310 z zakładką czasową',
          'Podzielić klasy CoPP dla IS-IS, BFD, LISP i izolacji zarządzania'
        ],
        steps: [
          'Przygotuj 3-fazową tabelę osi czasu dla rotacji `key 1` -> `key 2` (`hmac-sha-256`) z nakładającymi się znacznikami `accept-lifetime` / `send-lifetime`.',
          'Sklasyfikuj 8 typów ruchu (`IS-IS`, `BFD`, `LISP 4342`, `RADIUS`, `Catalyst Center NETCONF`, `SNMP`, `ICMP`, `Unknown`) do 4 koszyków priorytetów CoPP.',
          'Sprawdź, czy żaden symbol zastępczy w roboczej konfiguracji nie zawiera prawdziwych sekretów w jawnym tekście.'
        ]
      }
    }
  );

  // =========================================================================
  // 20. sda5c4-underlay-troubleshooting
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-underlay-troubleshooting',
    {
      title: 'Плейбук діагностики Underlay: обриви IS-IS, MTU blackhole і дублікати NET/RLOC',
      designBrief:
        'Виконуйте детермінований плейбук тріажу знизу вгору для найскладніших збоїв SD-Access underlay: флапів сусідств IS-IS, асиметричних ECMP MTU blackhole, дублікатів System ID/`Loopback0` та помилок оптики/CRC.',
      overview:
        'Коли overlay SD-Access поводиться «випадково зламаним» — обривається роумінг, флапають LISP-сесії, зависає SMB або зникає одна шафа — **утримайтеся від негайного дебагу LISP/SGT/ISE!** У девʼяти випадках із десяти першопричина лежить на **рівні L1–L3 в underlay**: брудна оптика з CRC, невідповідність P2P/метрики/автентифікації IS-IS, прихований лінк із `MTU 1500B` на одній гілці ECMP або клонований **NET System ID / `Loopback0` IP**.',
      keyConcepts: [
        {
          term: 'Детермінований 5-кроковий порядок тріажу Underlay',
          detail: '**1) Фізика/оптика:** помилки інтерфейсів, CRC, потужність DOM Rx. **2) L2/L3 MTU:** `mtu 9100` + пінг `df-bit` розміром `1550/9000` по всіх шляхах. **3) Унікальність ідентичності:** унікальний `NET` System ID + унікальний `Loopback0 /32`. **4) Здоровʼя IS-IS/BFD:** сусід `UP`, `L2`, `point-to-point`, `metric-style wide`, збіг автентифікації, `0` флапів BFD. **5) Гігієна глобального RIB/ECMP:** точні `/32` Loopback, нуль витоку overlay.'
        },
        {
          term: 'Ознака дубліката NET System ID',
          detail: 'Коли два комутатори мають однаковий `49.0001.0101.0000.0012.00`, IS-IS **постійно перезаписує номери послідовності LSP** — спричиняючи логи `ISIS-4-CONFLICT` / швидку регенерацію LSP, різкі стрибки CPU і періодичне зникнення/появу обох комутаторів кожні кілька секунд!'
        },
        {
          term: 'Ознака деградації оптики / CRC на одній гілці',
          detail: 'Волоконний лінк може лишатися **`up/up`** і тримати IS-IS у стані `UP`, втрачаючи `1–3%` великих кадрів (input errors/CRC!). Користувачі отримують жахливий голос/відео й випадкові зависання TLS саме тоді, коли потрапляють на цю деградовану гілку ECMP — щоразу перевіряйте **`show interfaces counters errors`** і **`DOM Rx dBm`**!'
        }
      ],
      architectureDetails: [
        {
          title: 'Швидко відокремлюйте збої Underlay від симптомів Overlay',
          detail: 'Якщо **`ping <remote-rloc> source loopback0 size 1550 df-bit repeat 20`** показує **будь-яку** втрату пакетів, стрибки RTT або `M` (frag needed), **негайно зупиніть діагностику LISP, VXLAN, ISE та SGT** — спершу виправте underlay! Жоден протокол overlay не витримає зламаного транспорту.'
        },
        {
          title: 'Ізоляція деградованої гілки ECMP без здогадок',
          detail: 'Коли 2- або 4-шляхове ядро ECMP ховає один поганий лінк (`1500B` MTU або брудну оптику), перевіряйте **кожен фізичний хоп напряму** (за `/31` P2P IP сусіда, а **не** за `Loopback0` ECMP!) командою `ping <peer-p2p-ip> size 9000 df-bit repeat 100`. Це миттєво знаходить точний несправний кабель чи порт!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте невідфільтровані `debug isis adj-packets` або `debug isis update-packets` глобально на завантаженому Core/CP під час активного шторму CPU — флуд консолі/CPU може покласти нестабільний `IOSd`! Віддавайте перевагу read-only знімкам `show`, цільовому `show logging | include ISIS|BFD|ADJ` та коротким дельтам лічильників `show interfaces`.'
        },
        {
          title: 'Детермінована стабілізація та відкат',
          detail: 'Коли одна деградована гілка ECMP активно шкодить користувачам (шторм CRC або `1500B` blackhole), застосуйте **`isis overload-bit`** (або акуратно `shutdown` цей один резервний аплінк **після перевірки запасу смуги на альтернативному шляху!**), щоб миттєво відновити чистий сервіс на час ремонту оптики/трансивера/MTU.'
        }
      ],
      cliTitles: [
        'Майстер-макрос 60-секундного тріажу Underlay (Simulated evidence)',
        'Виявлення дубліката NET System ID і шторму регенерації LSP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): тріаж чітко виявляє або (a) `input errors / CRC` + низьку потужність Rx (`<-14 dBm` alarm) на проблемному волокні, (b) `0%` втрат на прямому P2P `ping 10.100.4.1 size 9000 df-bit`, що підтверджує здоровий MTU, або (c) стрімке зростання `Seq Number` LSP у `show isis database`, яке викриває дублікат System ID NET.',
      troubleshooting: [
        {
          symptom: 'У кампусі спостерігаються періодичні 30-секундні завмирання, високий CPU ядра та почергове зникнення двох шаф Edge кожні кілька секунд',
          causes: [
            'Дублікат IS-IS **NET System ID** на двох комутаторах (часто клонований із ручного шаблону!).',
            'Кожен комутатор бачить конфлікт власного номера послідовності LSP і безперервно генерує шторми purge/оновлень.'
          ],
          resolution: [
            'Запустіть `show isis database` двічі з інтервалом 5 секунд, шукаючи стрімкі стрибки `Seq`, або перевірте `show logging | include duplicate|IS-IS`.',
            'Змініть `net` на новому комутаторі відповідно до його унікального `Loopback0` (наприклад, `49.0001.0101.0000.0013.00`) і коректно очистіть завислі LSP.'
          ]
        },
        {
          symptom: 'Прямий пінг `Loopback0` (`100 байтів`) проходить на 100%, але VoIP і SMB періодично зриваються на двох паралельних лінках Core',
          causes: [
            'Один волоконний аплінк має брудний конектор LC / деградований SFP із CRC-дропами на великих кадрах АБО стоїть на `MTU 1500` і відкидає пакети VXLAN.',
            'ECMP приховує збій, бо лише ~50% сесій хешуються на деградований шлях.'
          ],
          resolution: [
            'Перевірте `show interfaces counters errors` (за 2-хвилинну дельту!) і протестуйте **кожен фізичний P2P `/31` IP сусіда окремо** через `size 9000 df-bit repeat 100`.',
            'Негайно вимкніть деградовану резервну гілку (підтвердивши запас ємності іншої) для відновлення сервісу, після чого очистіть/замініть волокно/SFP або виправте MTU до повернення в ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть ваш точний покроковий план перших 5 хвилин, коли шафа SD-Access Edge починає хаотично втрачати сесії.',
          a: 'B1-B2: Перевіряйте underlay знизу вгору — спершу кабелі/оптика, потім jumbo MTU, далі IS-IS/BFD і лише потім LISP чи ISE. Детальніше рівня Senior: (1) `show interfaces counters errors` + DOM Rx `dBm` для прихованого CRC/оптики. (2) Прямий P2P-пінг `df-bit size 9000` на **кожен** аплінк окремо, щоб обійти маскування ECMP. (3) `show isis neighbors` і `show bfd neighbors`. (4) `show logging` і `show isis database` на дублікати NET/шторми LSP. (5) Лише після 100% чистого underlay переходьте до LISP/NVE/ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розпізнати дублікат IS-IS NET System ID у CLI і чому він настільки руйнівний?',
          a: 'B1-B2: Один і той самий ID комутатора постійно перезаписує себе в таблиці маршрутизації, зводячи з розуму логи й CPU, поки обидва комутатори то зникають, то зʼявляються. Детальніше рівня Senior: шукайте аномально швидке зростання `Seq Num` у `show isis database`, системні сповіщення duplicate-system-ID/conflict і миготіння імен у `show isis hostname`. Обидва маршрутизатори безперервно регенерують конкуруючі LSP, SPF без кінця перебудовує граф і відправляє обидва Loopback у blackhole.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому під час пошуку MTU або CRC blackhole треба пінгувати кожен `/31` IP сусіда напряму, а не лише `Loopback0`?',
          a: 'B1-B2: Пінг на `Loopback0` іде будь-яким паралельним шляхом, який обере комутатор, приховуючи конкретний поганий кабель. Детальніше рівня Senior: `ping <peer-p2p-ip> size 9000 df-bit repeat 100` примусово жене пакети строго через **один конкретний фізичний лінк** без непередбачуваного хешування ECMP — миттєво доводячи, яке саме волокно, SFP або MTU збійне.',
          difficulty: 'Senior'
        },
        {
          q: 'Який найшвидший безпечний спосіб помʼякшення, коли один із двох ECMP-лінків underlay показує 3% дропів CRC у робочий час?',
          a: 'B1-B2: Тимчасово виведіть поганий лінк з роботи, щоб 100% трафіку пішло справним паралельним лінком на час заміни кабелю чи оптики. Детальніше рівня Senior: переконайтеся, що робочий ECMP-лінк витримає пікове навантаження, і виконайте плавний `shutdown` (або різке підняття метрики IS-IS / ізоляцію) деградованого лінка за лічені хвилини — миттєво припиняючи втрати пакетів і скидання VoIP/SMB, поки польові інженери перевіряють DOM, чистять LC чи міняють SFP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Таблиця тріажу збоїв (4 класичні відмови Underlay)',
        objectives: [
          'Розпізнавати точні CLI-відбитки MTU blackhole, дубліката NET, невідповідності P2P/broadcast і брудного SFP',
          'Зіставляти кожен збій із найшвидшим низькоризиковим помʼякшенням'
        ],
        steps: [
          'Для кожної з 4 відмов (`MTU 1500 на 1 гілці ECMP`, `Duplicate NET`, `P2P vs Broadcast`, `Брудне LC-волокно 2% CRC`) вкажіть: (a) симптом для користувача, (b) вирішальну команду CLI №1, (c) безпечне негайне помʼякшення та (d) постійне виправлення.',
          'Переконайтеся, що ваша діагностична послідовність ніколи не запускає невідфільтровані `debug` на робочому Core під час піку CPU.',
          'Потренуйтеся виконувати весь 5-кроковий read-only плейбук тріажу менш ніж за 60 секунд.'
        ]
      }
    },
    {
      title: 'Playbook diagnostyki Underlay: zrywania IS-IS, blackhole MTU i duplikaty NET/RLOC',
      designBrief:
        'Realizuj deterministyczny playbook triażu od dołu do góry dla najtrudniejszych awarii SD-Access underlay: flapów sąsiedztw IS-IS, asymetrycznych blackholi MTU w ECMP, duplikatów System ID/`Loopback0` oraz błędów optyki/CRC.',
      overview:
        'Gdy nakładka SD-Access zachowuje się jak „losowo zepsuta” — zrywa roaming, flapują sesje LISP, zawiesza się SMB lub znika jedna szafa — **powstrzymaj odruch debugowania LISP/SGT/ISE jako pierwszych!** W dziewięciu na dziesięć przypadków przyczyna źródłowa leży w **warstwie L1–L3 underlay**: brudne włókno z CRC, niezgodność P2P/metryki/uwierzytelniania IS-IS, ukryte łącze `MTU 1500B` na jednej nodze ECMP lub sklonowany **NET System ID / `Loopback0` IP**.',
      keyConcepts: [
        {
          term: 'Deterministyczna 5-krokowa kolejność triażu Underlay',
          detail: '**1) Fizyka/optyka:** błędy interfejsów, CRC, moc DOM Rx. **2) L2/L3 MTU:** `mtu 9100` + ping `df-bit` o rozmiarze `1550/9000` na ścieżkach. **3) Unikalność tożsamości:** unikalny `NET` System ID + unikalny `Loopback0 /32`. **4) Zdrowie IS-IS/BFD:** sąsiad `UP`, `L2`, `point-to-point`, `metric-style wide`, zgodność uwierzytelniania, `0` flapów BFD. **5) Higiena globalnego RIB/ECMP:** dokładne `/32` Loopbacki, zero wycieków overlay.'
        },
        {
          term: 'Sygnatura duplikatu NET System ID',
          detail: 'Gdy dwa przełączniki współdzielą `49.0001.0101.0000.0012.00`, IS-IS **nieustannie nadpisuje numery sekwencyjne LSP** — wywołując alarmy `ISIS-4-CONFLICT` / gwałtowną regenerację LSP, skoki CPU i znikanie/pojawianie się obu przełączników co kilka sekund!'
        },
        {
          term: 'Sygnatura degradacji optyki / CRC na jednej nodze',
          detail: 'Łącze światłowodowe może pozostać **`up/up`** i utrzymywać IS-IS w stanie `UP`, gubiąc `1–3%` dużych ramek (input errors/CRC!). Użytkownicy odczuwają fatalny głos/wideo i losowe zawieszenia TLS wyłącznie wtedy, gdy zostaną zhaszowani na tę zdegradowaną ścieżkę ECMP — zawsze sprawdzaj **`show interfaces counters errors`** i **`DOM Rx dBm`**!'
        }
      ],
      architectureDetails: [
        {
          title: 'Szybko oddzielaj usterki Underlay od objawów Overlay',
          detail: 'Jeśli **`ping <remote-rloc> source loopback0 size 1550 df-bit repeat 20`** wykazuje **jakąkolwiek** utratę pakietów, skoki RTT lub `M` (frag needed), **natychmiast przerwij debugowanie LISP, VXLAN, ISE i SGT** — najpierw napraw underlay! Żaden protokół overlay nie obroni się przed zepsutym transportem.'
        },
        {
          title: 'Izolowanie zdegradowanej nogi ECMP bez zgadywania',
          detail: 'Gdy 2- lub 4-ścieżkowy rdzeń ECMP maskuje jedno wadliwe łącze (`1500B` MTU lub brudne włókno), testuj **każdy skok fizyczny bezpośrednio** (po `/31` P2P IP sąsiada, **nie** po `Loopback0` ECMP!) poleceniem `ping <peer-p2p-ip> size 9000 df-bit repeat 100`. To błyskawicznie wskazuje uszkodzony kabel lub port!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie uruchamiaj niefiltrowanych `debug isis adj-packets` ani `debug isis update-packets` globalnie na obciążonym Core/CP w trakcie skoku CPU — zalanie konsoli/CPU może zawiesić niestabilny `IOSd`! Wybieraj migawki read-only `show`, filtrowane `show logging | include ISIS|BFD|ADJ` oraz krótkie delty liczników `show interfaces`.'
        },
        {
          title: 'Deterministyczna stabilizacja i wycofanie',
          detail: 'Gdy jedna zdegradowana noga ECMP szkodzi użytkownikom (burze CRC lub blackhole `1500B`), użyj **`isis overload-bit`** (lub czysto `shutdown` tego jednego redundantnego uplinku **po sprawdzeniu zapasu pasma na ścieżce zapasowej!**), by natychmiast przywrócić 100% stabilny ruch na czas naprawy optyki/SFP/MTU.'
        }
      ],
      cliTitles: [
        'Główne makro 60-sekundowego triażu Underlay (Simulated evidence)',
        'Wykrywanie duplikatu NET System ID i burzy regeneracji LSP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): triaż precyzyjnie izoluje (a) `input errors / CRC` + niską moc Rx (`<-14 dBm` alarm) na uszkodzonym włóknie, (b) `0%` strat na bezpośrednim P2P `ping 10.100.4.1 size 9000 df-bit` dowodzącym poprawnego MTU lub (c) szybko rosnące `Seq Number` LSP w `show isis database` ujawniające duplikat System ID NET.',
      troubleshooting: [
        {
          symptom: 'Kampus doświadcza cyklicznych 30-sekundowych zamrożeń, wysokiego CPU rdzenia i naprzemiennego znikania dwóch szaf Edge co kilka sekund',
          causes: [
            'Duplikat IS-IS **NET System ID** na dwóch przełącznikach (często sklonowany z ręcznego szablonu!).',
            'Każdy przełącznik widzi zakwestionowanie swojego numeru sekwencyjnego LSP i nieustannie generuje burze purge/regeneracji.'
          ],
          resolution: [
            'Uruchom `show isis database` dwukrotnie w odstępie 5 sekund, szukając szybkich skoków `Seq`, lub sprawdź `show logging | include duplicate|IS-IS`.',
            'Zmień `net` nowego przełącznika zgodnie z jego unikalnym `Loopback0` (np. `49.0001.0101.0000.0013.00`) i czysto odśwież zawieszone LSP.'
          ]
        },
        {
          symptom: 'Bezpośredni ping `Loopback0` (`100 bajtów`) przechodzi w 100%, lecz VoIP i SMB przerywają się na dwóch równoległych łączach Core',
          causes: [
            'Jeden światłowód ma zabrudzone złącze LC / wadliwy SFP powodujący dropy CRC na większych ramkach ALBO ma `MTU 1500` zrzucające pakiety VXLAN.',
            'ECMP ukrywa awarię, bo tylko ~50% sesji haszuje się na uszkodzoną ścieżkę.'
          ],
          resolution: [
            'Sprawdź `show interfaces counters errors` (2-minutowa delta!) i przetestuj **każde fizyczne `/31` P2P IP sąsiada osobno** poleceniem `size 9000 df-bit repeat 100`.',
            'Natychmiast wyłącz zdegradowaną redundantną nogę (potwierdzając pojemność sprawnej), aby przywrócić usługę, a potem wyczyść/wymień włókno/SFP lub popraw MTU przed powrotem do ECMP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz dokładny plan pierwszych 5 minut, gdy szafa SD-Access Edge zaczyna losowo zrywać sesje.',
          a: 'B1-B2: Sprawdzaj underlay od dołu do góry — najpierw kable/optyka, potem jumbo MTU, dalej IS-IS/BFD i dopiero na końcu LISP lub ISE. Szczegóły poziomu Senior: (1) `show interfaces counters errors` + DOM Rx `dBm` pod kątem cichego CRC/optyki. (2) Bezpośredni P2P ping `df-bit size 9000` na **każdym** uplinku osobno, omijając maskowanie ECMP. (3) `show isis neighbors` i `show bfd neighbors`. (4) `show logging` i `show isis database` pod kątem duplikatów NET/churnu LSP. (5) Dopiero po potwierdzeniu czystego underlay przejdź do LISP/NVE/ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak rozpoznać duplikat IS-IS NET System ID w CLI i dlaczego jest tak destrukcyjny?',
          a: 'B1-B2: Ten sam identyfikator przełącznika ciągle nadpisuje się w tablicy routingu, wywołując chaos w logach i CPU, podczas gdy oba przełączniki znikają i wracają. Szczegóły poziomu Senior: szukaj nienaturalnie szybkiego wzrostu `Seq Num` w `show isis database`, alertów duplicate-system-ID/conflict i migających nazw w `show isis hostname`. Ponieważ oba routery generują sprzeczne LSP, SPF nieustannie przelicza graf i wrzuca oba Loopbacki w blackhole.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego podczas tropienia blackhole MTU lub CRC testuje się każde `/31` IP sąsiada bezpośrednio zamiast tylko pingować `Loopback0`?',
          a: 'B1-B2: Ping do `Loopback0` wybiera dowolną równoległą ścieżkę, ukrywając, który dokładnie kabel jest uszkodzony. Szczegóły poziomu Senior: `ping <peer-p2p-ip> size 9000 df-bit repeat 100` wymusza ruch ściśle przez **jedno konkretne łącze fizyczne** bez losowości haszowania ECMP — natychmiast wskazując uszkodzone włókno, SFP lub MTU.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest najszybsza bezpieczna mitygacja, gdy jedno z dwóch łączy ECMP underlay wykazuje 3% dropów CRC w godzinach pracy?',
          a: 'B1-B2: Tymczasowo wyłącz wadliwe łącze z ruchu, aby 100% pakietów szło zdrową ścieżką równoległą na czas wymiany kabla lub wkładki. Szczegóły poziomu Senior: potwierdź, że sprawny uplink ECMP udźwignie szczyt obciążenia, i wykonaj łagodny `shutdown` (lub wysoką metrykę IS-IS / izolację) uszkodzonego łącza w kilka minut — natychmiast zatrzymując utratę pakietów oraz zrywania VoIP/SMB podczas inspekcji DOM, czyszczenia LC lub wymiany SFP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tabela triażu awarii (4 klasyczne usterki Underlay)',
        objectives: [
          'Rozpoznawać dokładne odciski CLI dla blackhole MTU, duplikatu NET, niezgodności P2P/broadcast oraz brudnego SFP',
          'Dopasować każdą awarię do najszybszej mitygacji niskiego ryzyka'
        ],
        steps: [
          'Dla każdej z 4 usterek (`MTU 1500 na 1 nodze ECMP`, `Duplicate NET`, `P2P vs Broadcast`, `Brudne włókno LC 2% CRC`) wypisz: (a) objaw użytkownika, (b) kluczowe polecenie CLI nr 1, (c) bezpieczną natychmiastową mitygację oraz (d) trwałą naprawę.',
          'Upewnij się, że Twoja sekwencja diagnostyczna nigdy nie włącza niefiltrowanego `debug` na produkcyjnym Core podczas piku CPU.',
          'Przećwicz wykonanie pełnego 5-krokowego playbooka read-only poniżej 60 sekund.'
        ]
      }
    }
  );
})();
