// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory 1 (Service-Side Routing, Mutual Redistribution & Loop Prevention) Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, backticked identifiers, protocol names, RFCs, IP addresses & acronyms in English.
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
    'sdwan-service-routing-loops',
    {
      name: 'Маршрутизація на боці сервісів, взаємний перерозподіл і запобігання петлям',
      summary:
        'Інтеграція BGP/OSPF/EIGRP у сервісному VPN, запобігання петлям OMP ↔ BGP/OSPF, симетрія на двох вузлах периметра ЦОД, відстеження IP SLA, контрольований обмін маршрутами між VRF, проєктування типового маршруту та діагностика асиметричних обхідних шляхів.'
    },
    {
      name: 'Routing po stronie usług, wzajemna redystrybucja i zapobieganie pętlom',
      summary:
        'Integracja BGP/OSPF/EIGRP w usługowym VPN, zapobieganie pętlom OMP ↔ BGP/OSPF, symetria na dwóch węzłach brzegowych DC, śledzenie IP SLA, kontrolowana wymiana tras między VRF, projektowanie trasy domyślnej i diagnostyka asymetrycznych objazdów.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-rt-service-bgp-design
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-service-bgp-design',
    {
      title: 'Інтеграція BGP на боці сервісів — сусідство eBGP/iBGP, приватні AS і маршрути вузла агрегації та ЦОД',
      designBrief:
        'Спроєктуйте передбачуване сусідство BGP на боці сервісів між Cisco Catalyst SD-WAN Edge (VPN 10/20) і комутаторами ядра LAN або маршрутизаторами ЦОД, використовуючи приватні 2- і 4-байтові ASN, правила пріоритету eBGP та безпечний взаємний перерозподіл із OMP.',
      overview:
        'У корпоративних кампусах і центрах обробки даних **BGP на боці сервісів** усередині сервісного VPN (наприклад, VRF 10) забезпечує масштабований обмін префіксами, точне керування політиками через route-map та спільноти (communities), а також вбудоване запобігання петлям (`AS_PATH`). **eBGP** (AD 20) має суттєву перевагу над iBGP (AD 200) на стику WAN Edge з ядром LAN, оскільки eBGP позбавляє потреби у повному меші iBGP або route reflector і природно розриває петлі взаємного перерозподілу через перевірку `AS_PATH`.',
      keyConcepts: [
        {
          term: 'Стратегія виділення приватних ASN (RFC 6996)',
          detail:
            'Призначайте один унікальний приватний ASN на кожен майданчик SD-WAN або регіон (наприклад, `65100` для вузла агрегації ЦОД, `65101`–`65999` для філій) або повторно використовуйте спільний ASN overlay/майданчика разом із `as-override` чи `allowas-in` лише за явної потреби. Унікальні ASN майданчиків спрощують аналіз `AS_PATH` і запобігають випадковому відкиданню маршрутів із власним AS.'
        },
        {
          term: 'eBGP проти iBGP у сервісному VPN',
          detail:
            'У Cisco IOS-XE Catalyst SD-WAN **маршрути iBGP НЕ перерозподіляються в OMP за замовчуванням**, доки явно не ввімкнено `redistribute bgp` і ретельно не налаштовано `bgp-redistribute-internal` / політику маршрутизації (що несе ризик пригнічення через split-horizon). Сусідство eBGP з ядром LAN усуває цю пастку та дає чітку адміністративну відстань (20 проти 251 для OMP).'
        },
        {
          term: 'Агрегація маршрутів на вузлі агрегації/ЦОД і Maximum-Prefix',
          detail:
            'Завжди налаштовуйте `neighbor <ip> maximum-prefix <limit> warning-only` (або поріг перезапуску) та фільтрацію за вихідним prefix-list у бік ядра ЦОД. Неконтрольований витік маршрутів із філії або випадковий перерозподіл повної таблиці в VPN 10 може вичерпати TCAM або спричинити флапи сеансів BGP на кожному концентраторі.'
        }
      ],
      architectureDetails: [
        {
          title: 'Спрямованість взаємного перерозподілу',
          detail:
            'На граничному вузлі ЦОД/концентраторі маршрути `omp` передаються в BGP (`redistribute omp`) із детермінованим тегом або community, тоді як маршрути ядра LAN передаються в OMP (`router omp -> address-family ipv4 vrf 10 -> advertise bgp`). Виконуйте сумаризацію на рівні агрегації ЦОД, щоб не анонсувати тисячі хостових префіксів `/32` в OMP.'
        },
        {
          title: 'Швидке виявлення збоїв BFD на сусідстві LAN',
          detail:
            'Поєднуйте сусідство eBGP на боці сервісів із `fall-over bfd` (наприклад, 100–300 мс × 3 на каналах Ethernet LAN) замість очікування стандартних таймерів утримання BGP 60/180 с. Переконайтеся, що CoPP пропускає BFD UDP 3784/3785 і BGP TCP 179 без відкидань під час пікового навантаження CPU.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевірте, що ASN BGP на боці сервісів не конфліктує з ASN провайдера MPLS або віддаленої філії, якщо не використовується `allowas-in`. Увімкнення `default-information originate` або незахищеного `redistribute omp` на тупиковому Edge філії може спрямувати трафік ЦОД у «чорну діру» через цю філію.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною ASN, prefix-list або `advertise bgp` активуйте `neighbor <ip> soft-reconfiguration inbound` і збережіть копію поточної версії Configuration Group/Device Template. Відкат виконуйте атомарно в Catalyst SD-WAN Manager через **Change History -> Rollback** або м’яке скидання вхідних/вихідних фільтрів.'
        }
      ],
      cliTitles: [
        'Сусідство eBGP у сервісному VPN 10 і перерозподіл OMP (Simulated evidence)',
        'Команди перевірки BGP на боці сервісів та OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vpnv4 unicast vrf 10 summary` показує сусіда `10.10.0.2` у стані Established зі стабільною кількістю префіксів; `advertised-routes` містить лише сумаризовані overlay-префікси OMP, позначені `RM-OMP-TO-BGP`; `show sdwan omp routes vpn 10 detail` показує префікси ЦОД з атрибутом `origin-protocol bgp`.',
      troubleshooting: [
        {
          symptom: 'Сусід BGP перебуває у стані Established, але префікси віддаленого ЦОД не з’являються в OMP на маршрутизаторах Edge філій',
          causes: [
            'Відсутня команда `advertise bgp` у секції `sdwan omp address-family ipv4 vrf 10`.',
            'Вхідний route-map `RM-DC-IN` або prefix-list непомітно відхиляє маршрути, або це маршрути iBGP без дозволу на внутрішній перерозподіл.'
          ],
          resolution: [
            'Перевірте через `show bgp vpnv4 unicast vrf 10 <prefix>`, що шлях `best` інстальований у RIB.',
            'Перевірте `advertise bgp` у VRF 10 OMP і перегляньте `show sdwan omp routes vpn 10 <prefix>`, щоб підтвердити поширення до vSmart.'
          ]
        },
        {
          symptom: 'Ядро ЦОД ігнорує BGP-анонси від SD-WAN Edge або інсталює застарілий шлях через попередню мережу MPLS',
          causes: [
            'Пріоритет AD eBGP (20) проти попереднього шляху OSPF/EIGRP або довша маска префікса від MPLS CE.',
            'Довжина AS-path або відсутня політика `local-preference` / MED на ядрі ЦОД.'
          ],
          resolution: [
            'Перевірте `show ip route vrf 10 <prefix>` на ядрі ЦОД щодо найдовшого збігу префікса та AD.',
            'Узгодьте сумаризацію префіксів і застосуйте явний `local-preference` у вхідних route-map на ядрі ЦОД під час міграції.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Сусідство eBGP у сервісному VPN 10 і сумаризована передача в OMP',
        objectives: [
          'Налаштувати eBGP у VRF 10 із BFD та `maximum-prefix`',
          'Перевірити взаємне анонсування OMP <-> BGP із явними route-map'
        ],
        steps: [
          'Складіть таблицю виділення приватних ASN для 1 вузла агрегації ЦОД (`65100`/`65010`) і 3 філій (`65101–65103`) із транзитними лінками `/30` з діапазону RFC 1918.',
          'Створіть вхідні/вихідні prefix-list, що блокують випадковий витік типових маршрутів і тестових блоків RFC 5737.',
          'Перевірте змодельовані виводи `show bgp vpnv4 unicast vrf 10` і `show sdwan omp routes vpn 10` щодо очікуваного протоколу походження та тегу.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому провідні архітектори надають перевагу eBGP перед iBGP для сусідства SD-WAN на боці сервісів із ядром ЦОД?',
          a: 'B1-B2: eBGP простіший у розгортанні й автоматично допомагає запобігати петлям маршрутизації за допомогою номерів AS. Деталі Senior: eBGP має AD 20, не потребує route-reflector або повного мешу в сервісній LAN, нативно бере участь у перерозподілі OMP без обмежень пригнічення iBGP і забезпечує перевірку петель `AS_PATH` між двома вузлами периметра концентратора.'
        },
        {
          q: 'Що станеться, якщо Edge філії перерозподіляє OMP у BGP на боці сервісів через route-map, який нічого не відфільтровує?',
          a: 'B1-B2: У локальну LAN можуть потрапити всі маршрути overlay, і вони потенційно повернуться петлею через інший канал WAN. Деталі Senior: Нефільтрований перерозподіл перевантажує RIB/TCAM ядра LAN, створює ризик перетворення філії з резервним каналом MPLS на небажаний транзитний вузол і посилює нестабільність збіжності. Завжди додавайте суворі вихідні prefix-list і теги/спільноти.'
        },
        {
          q: 'Навіщо налаштовувати `maximum-prefix` на кожному сусіді BGP у ЦОД на боці сервісів?',
          a: 'B1-B2: Щоб захистити маршрутизатори від випадкового отримання занадто великої кількості маршрутів і вичерпання пам’яті. Деталі Senior: Використання `warning-only` під час впровадження (і жорсткого ліміту з таймером перезапуску після зняття базової лінії) запобігає вичерпанню місткості FIB на Edge/ядрі та падінню активних тунелів overlay через помилковий перерозподіл або витік маршрутів.'
        },
        {
          q: 'Як нумерація приватних ASN (RFC 6996) впливає на діагностику в мережі SD-WAN на 500 майданчиків?',
          a: 'B1-B2: Чіткі унікальні ASN дають змогу легко побачити, який майданчик породив маршрут. Деталі Senior: Повторне використання одного ASN усюди змушує вмикати `allowas-in`/`as-override`, що послаблює виявлення петель `AS_PATH` і приховує походження маршруту. Унікальні ASN майданчиків (або регіональні 4-байтові приватні ASN `4200000000–4294967294`) зберігають вбудований захист від петель і миттєве визначення джерела.'
        }
      ]
    },
    {
      title: 'Integracja BGP po stronie usług — sąsiedztwo eBGP/iBGP, prywatne AS i trasy koncentratora oraz DC',
      designBrief:
        'Zaprojektuj przewidywalne sąsiedztwo BGP po stronie usług między Cisco Catalyst SD-WAN Edge (VPN 10/20) a przełącznikami rdzenia LAN lub routerami DC, stosując prywatne 2- i 4-bajtowe ASN, reguły preferencji eBGP i bezpieczną wzajemną redystrybucję z OMP.',
      overview:
        'W kampusach korporacyjnych i centrach danych **BGP po stronie usług** wewnątrz usługowego VPN (np. VRF 10) zapewnia skalowalną wymianę prefiksów, jawną kontrolę polityk przez route-map i społeczności (communities) oraz natywne zapobieganie pętlom (`AS_PATH`). **eBGP** (AD 20) jest zdecydowanie preferowane względem iBGP (AD 200) na styku WAN Edge z rdzeniem LAN, ponieważ eBGP eliminuje narzut pełnego meshu iBGP lub route-reflectora i natywnie przerywa pętle wzajemnej redystrybucji dzięki weryfikacji `AS_PATH`.',
      keyConcepts: [
        {
          term: 'Strategia przydziału prywatnych ASN (RFC 6996)',
          detail:
            'Przydzielaj jeden unikalny prywatny ASN na lokalizację SD-WAN lub region (np. `65100` dla koncentratora DC, `65101`–`65999` dla oddziałów) albo ponownie używaj wspólnego ASN overlay/lokalizacji w parze z `as-override` lub `allowas-in` wyłącznie wtedy, gdy jest to wyraźnie wymagane. Unikalne ASN lokalizacji upraszczają analizę `AS_PATH` i zapobiegają przypadkowemu odrzucaniu tras z własnym AS.'
        },
        {
          term: 'eBGP kontra iBGP w usługowym VPN',
          detail:
            'W Cisco IOS-XE Catalyst SD-WAN **trasy iBGP NIE są domyślnie redystrybuowane do OMP**, dopóki nie zostanie jawnie włączone `redistribute bgp` oraz starannie dostrojone `bgp-redistribute-internal` / polityka tras (co grozi tłumieniem przez split-horizon). Sąsiedztwo eBGP z rdzeniem LAN eliminuje tę pułapkę i zapewnia przejrzystą odległość administracyjną (20 wobec 251 dla OMP).'
        },
        {
          term: 'Agregacja tras koncentratora/DC i Maximum-Prefix',
          detail:
            'Zawsze konfiguruj `neighbor <ip> maximum-prefix <limit> warning-only` (lub próg restartu) oraz filtrowanie wychodzącą listą prefiksów w kierunku rdzeni DC. Niekontrolowany wyciek z oddziału lub przypadkowa redystrybucja pełnej tablicy do VPN 10 może wyczerpać pamięć TCAM lub wywołać wahania sesji BGP na każdym koncentratorze.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kierunkowość wzajemnej redystrybucji',
          detail:
            'Na brzegu DC/koncentratora trasy `omp` trafiają do BGP (`redistribute omp`) z deterministycznym znacznikiem lub community, natomiast trasy rdzenia LAN trafiają do OMP (`router omp -> address-family ipv4 vrf 10 -> advertise bgp`). Utrzymuj sumaryzację w warstwie agregacji DC, aby nie rozgłaszać do OMP tysięcy prefiksów hostów `/32`.'
        },
        {
          title: 'Szybkie wykrywanie awarii BFD na sąsiedztwie LAN',
          detail:
            'Łącz sąsiedztwo eBGP po stronie usług z `fall-over bfd` (np. 100–300 ms × 3 na łączach Ethernet LAN), zamiast polegać na domyślnych timerach podtrzymania BGP 60/180 s. Upewnij się, że CoPP przepuszcza BFD UDP 3784/3785 oraz BGP TCP 179 bez odrzuceń przy skokach obciążenia CPU.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zweryfikuj, czy ASN BGP po stronie usług nie koliduje z ASN dostawcy MPLS ani zdalnego oddziału, jeśli pominięto `allowas-in`. Włączenie `default-information originate` lub niezabezpieczonego `redistribute omp` na końcowym Edge oddziału może skierować ruch DC w czarną dziurę przez ten oddział.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianą ASN, list prefiksów lub `advertise bgp` przygotuj buforowanie `neighbor <ip> soft-reconfiguration inbound` i wykonaj kopię aktywnej wersji Configuration Group/Device Template. Wycofuj zmiany atomowo w Catalyst SD-WAN Manager przez **Change History -> Rollback** lub miękki reset filtrów przychodzących/wychodzących.'
        }
      ],
      cliTitles: [
        'Sąsiedztwo eBGP w usługowym VPN 10 i redystrybucja OMP (Simulated evidence)',
        'Polecenia weryfikacji BGP po stronie usług oraz OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vpnv4 unicast vrf 10 summary` raportuje sąsiada `10.10.0.2` w stanie Established ze stabilną liczbą prefiksów; `advertised-routes` pokazuje wyłącznie zsumaryzowane prefiksy overlay OMP oznaczone przez `RM-OMP-TO-BGP`; `show sdwan omp routes vpn 10 detail` prezentuje prefiksy DC rozgłoszone z `origin-protocol bgp`.',
      troubleshooting: [
        {
          symptom: 'Sąsiad BGP jest w stanie Established, ale prefiksy zdalnego DC nigdy nie pojawiają się w OMP na routerach Edge oddziałów',
          causes: [
            'Brak polecenia `advertise bgp` w sekcji `sdwan omp address-family ipv4 vrf 10`.',
            'Przychodząca mapa `RM-DC-IN` lub lista prefiksów po cichu odrzuca trasy albo są to trasy iBGP bez zezwolenia na redystrybucję wewnętrzną.'
          ],
          resolution: [
            'Sprawdź przez `show bgp vpnv4 unicast vrf 10 <prefix>`, że ścieżka `best` jest zainstalowana w RIB.',
            'Zweryfikuj `advertise bgp` w VRF 10 OMP i sprawdź `show sdwan omp routes vpn 10 <prefix>`, aby potwierdzić propagację do vSmart.'
          ]
        },
        {
          symptom: 'Rdzeń DC ignoruje rozgłoszenia BGP z SD-WAN Edge lub instaluje nieaktualną starszą ścieżkę MPLS',
          causes: [
            'Preferencja AD eBGP (20) wobec starszej ścieżki OSPF/EIGRP lub dłuższa maska prefiksu z MPLS CE.',
            'Długość AS-path lub brakująca polityka `local-preference` / MED na rdzeniu DC.'
          ],
          resolution: [
            'Sprawdź `show ip route vrf 10 <prefix>` na rdzeniu DC pod kątem najdłuższego dopasowania prefiksu i AD.',
            'Ujednolić sumaryzację prefiksów i zastosuj jawne `local-preference` w przychodzących mapach routingu na rdzeniu DC podczas migracji.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Sąsiedztwo eBGP w usługowym VPN 10 i sumaryzowane przekazanie do OMP',
        objectives: [
          'Skonfigurować eBGP w VRF 10 z BFD i `maximum-prefix`',
          'Zweryfikować wzajemne rozgłaszanie OMP <-> BGP za pomocą jawnych map routingu'
        ],
        steps: [
          'Przygotuj tabelę przydziału prywatnych ASN dla 1 koncentratora DC (`65100`/`65010`) oraz 3 oddziałów (`65101–65103`) z łączami tranzytowymi `/30` z zakresu RFC 1918.',
          'Utwórz przychodzące i wychodzące listy prefiksów blokujące przypadkowy wyciek tras domyślnych oraz testowych bloków RFC 5737.',
          'Zweryfikuj symulowane wyniki `show bgp vpnv4 unicast vrf 10` i `show sdwan omp routes vpn 10` pod kątem oczekiwanego protokołu pochodzenia i znacznika.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego główni architekci preferują eBGP zamiast iBGP do sąsiedztwa SD-WAN po stronie usług z rdzeniem DC?',
          a: 'B1-B2: eBGP jest prostsze we wdrożeniu i automatycznie pomaga zapobiegać pętlom routingu za pomocą numerów AS. Szczegóły Senior: eBGP ma AD 20, nie wymaga route-reflectora ani pełnego meshu w usługowej sieci LAN, natywnie uczestniczy w redystrybucji OMP bez pułapek tłumienia iBGP i wymusza kontrolę pętli `AS_PATH` między dwoma węzłami brzegowymi koncentratora.'
        },
        {
          q: 'Co się stanie, jeśli Edge oddziału redystrybuuje OMP do BGP po stronie usług z mapą routingu, która niczego nie odfiltrowuje?',
          a: 'B1-B2: Może wywołać wyciek wszystkich tras overlay do lokalnej sieci LAN i potencjalne zapętlenie z powrotem przez inne połączenie WAN. Szczegóły Senior: Niefiltrowana redystrybucja przeciąża RIB/TCAM rdzenia LAN, grozi zamianą oddziału z zapasowym łączem MPLS w niezamierzony węzeł tranzytowy i potęguje wahania zbieżności. Zawsze stosuj ścisłe wychodzące listy prefiksów oraz znaczniki/społeczności.'
        },
        {
          q: 'Dlaczego na każdym sąsiedzie BGP w DC po stronie usług należy skonfigurować `maximum-prefix`?',
          a: 'B1-B2: Aby chronić routery przed przypadkowym otrzymaniem zbyt wielu tras i wyczerpaniem pamięci. Szczegóły Senior: Użycie `warning-only` podczas wdrażania (oraz twardego limitu z timerem restartu po ustaleniu linii bazowej) zapobiega sytuacji, w której błędna redystrybucja lub wyciek tras wyczerpie pojemność FIB na Edge/rdzeniu i zerwie aktywne tunele overlay.'
        },
        {
          q: 'Jak numeracja prywatnych ASN (RFC 6996) wpływa na diagnostykę w środowisku SD-WAN obejmującym 500 lokalizacji?',
          a: 'B1-B2: Stosowanie przejrzystych, unikalnych ASN ułatwia ustalenie, która lokalizacja rozgłosiła trasę. Szczegóły Senior: Powielanie jednego ASN wszędzie wymusza `allowas-in`/`as-override`, co osłabia wykrywanie pętli `AS_PATH` i zaciera źródło trasy. Unikalne ASN lokalizacji (lub regionalne 4-bajtowe prywatne ASN `4200000000–4294967294`) zachowują natywną ochronę przed pętlami i natychmiastowe śledzenie pochodzenia.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-rt-service-ospf-design
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-service-ospf-design',
    {
      title: 'Інтеграція OSPF на боці сервісів — проєктування областей, поведінка ABR і ролі SD-WAN Edge',
      designBrief:
        'Спроєктуйте впорядковані топології OSPF на боці сервісів Cisco Catalyst SD-WAN Edge, визначивши розміщення областей, розподіл ролей ABR/ASBR, розміри stub/NSSA та захист через passive-interface.',
      overview:
        'Багато кампусних і філіальних LAN використовують **OSPF** як протокол внутрішнього шлюзу. У Cisco Catalyst SD-WAN кожен сервісний VPN запускає окремий VRF-процес OSPF (наприклад, `router ospf 10 vrf 10`). Коли Edge перерозподіляє маршрути OMP в OSPF, він діє як **ASBR**, генеруючи зовнішні LSA Type 5 (або Type 7 у NSSA) — або підсумкові LSA Type 3 при використанні семантики супермагістралі MPLS/OSPF (`domain-id`).',
      keyConcepts: [
        {
          term: 'Edge у ролі ASBR проти ABR',
          detail:
            'У типовій кампусній інтеграції WAN Edge перебуває в Area 0 (або виділеній транзитній області stub/NSSA) і вводить маршрути OMP як **зовнішні (O E2 / O E1)** LSA з вартістю метрики 1/20. Використовуйте `area 0` на лінку Edge-до-ядра лише тоді, коли кампус уже використовує там Area 0; ніколи не розділяйте Area 0 між незв’язаними островами WAN без розуміння поведінки Type 3 Down-Bit.'
        },
        {
          term: 'Вибір неоптимальної метрики E2 проти E1',
          detail:
            'Стандартна команда `redistribute omp` вводить маршрути **Type 2 (E2)**, де внутрішня вартість OSPF до ASBR ігнорується, якщо два ASBR не мають однакової початкової метрики. На майданчиках із двома Edge та нерівними швидкостями лінків LAN віддавайте перевагу **E1** (накопичує внутрішню вартість), щоб хости виходили через найближчий справний Edge.'
        },
        {
          term: 'Особливості Stub та NSSA',
          detail:
            'Стандартні області stub і totally stubby **блокують зовнішні LSA Type 5**, тобто перерозподілені маршрути OMP туди не потрапляють. Якщо ядро LAN філії потребує дизайну stub, налаштуйте **NSSA** (`area <id> nssa`) на Edge та комутаторах LAN, або вводьте лише типовий маршрут.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пасивні інтерфейси та лінки Point-to-Point',
          detail:
            'Установіть `passive-interface default` і дозвольте сусідство лише на інтерфейсах рівня L3 у бік ядра, налаштованих як `ip ospf network point-to-point`. Це пропускає затримки вибору DR/BDR (скорочуючи встановлення сусідства з 40 с до <1 с) і запобігає появі зайвих hello-пакетів OSPF у користувацьких VLAN.'
        },
        {
          title: 'Тротлінг SPF і межі поширення LSA',
          detail:
            'Зберігайте бази даних OSPF у філіях компактними, сумаризуючи віддалені префікси overlay у регіональні агрегати перед перерозподілом в OSPF або вводячи `default-information originate` лише для тупикових майданчиків. Поєднуйте це з `bfd all-interfaces` на аплинках P2P до ядра.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна типів областей OSPF (Normal -> NSSA/Stub) або `ip ospf network point-to-point` миттєво розриває сусідство OSPF і спричиняє короткий збій. Обидва кінці каналу повинні мати однакові MTU, таймери, Area ID, прапорці stub та автентифікацію.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною прапорців областей чи типів перерозподілу збережіть знімок LSDB OSPF (`show ip ospf vrf 10 database`) та таблиці маршрутизації. Тримайте готовий відкат Device Template / Configuration Group, щоб відновити попередні секції `router ospf` у межах одного вікна обслуговування.'
        }
      ],
      cliTitles: [
        'Процес OSPF у сервісному VPN 10 із перерозподілом E1 та BFD (Simulated evidence)',
        'Перевірка сусідів OSPF та LSDB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf 10 neighbor` відображає `FULL/-` (без DR/BDR на лінку P2P); `show ip ospf 10 database external` показує маршрути походження OMP із метрикою Type 1 і ненульовим зовнішнім тегом; `show sdwan omp routes vpn 10` підтверджує анонсування локальних префіксів LAN із походженням `ospf`.',
      troubleshooting: [
        {
          symptom: 'Сусід OSPF зависає у стані EXSTART/EXCHANGE на інтерфейсі з боку сервісів',
          causes: [
            'Невідповідність IP MTU між підінтерфейсом GigabitEthernet на SD-WAN Edge та SVI/маршрутизованим портом ядра кампусу.',
            'Один бік використовує `ip ospf mtu-ignore`, маскуючи реальну розбіжність jumbo/dot1q.'
          ],
          resolution: [
            'Порівняйте `show interface GigabitEthernet0/0/2 | include MTU` з обох боків і вирівняйте IP MTU (зазвичай 1500).',
            'Уникайте постійного `ip ospf mtu-ignore` у продакшені; усуньте першопричину невідповідності L2/L3 MTU.'
          ]
        },
        {
          symptom: 'Маршрути OMP перерозподіляються на Edge, але не з’являються в RIB OSPF ядра кампусу',
          causes: [
            'Пропущено ключове слово `subnets` у `redistribute omp` (експортуються лише класові мережі).',
            'Ядро кампусу розташоване в області Stub або Totally Stubby, що блокує зовнішні LSA Type 5.'
          ],
          resolution: [
            'Переконайтеся в наявності `subnets` і перевірте `show ip ospf 10 database external` на Edge.',
            'Переведіть область у NSSA або поширюйте типовий маршрут (`default-information originate`), якщо ядро має залишатися stubby.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інтеграція OSPF у сервісному VPN 10 з E1 і захистом Passive',
        objectives: [
          'Налаштувати `router ospf 10 vrf 10` з інтерфейсами P2P та BFD',
          'Перевірити вибір типу LSA у LSDB (E1 проти E2) у топології з двома Edge'
        ],
        steps: [
          'Складіть схему топології 2 Edge + 1 Core у VRF 10 із нерівними пропускними здатностями каналів до ядра (10G проти 1G).',
          'Налаштуйте `redistribute omp metric 20 metric-type 1 subnets` і задокументуйте, як ядро обирає Edge 10G.',
          'Перевірте змодельований вивід `show ip ospf 10 database external` щодо типу метрики LSA, адреси пересилання та зовнішнього тегу маршруту.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому різниця між метриками OSPF Type 1 (E1) і Type 2 (E2) під час перерозподілу OMP у кампусну мережу?',
          a: 'B1-B2: E2 зберігає фіксовану метрику, тоді як E1 додає внутрішню вартість шляху до граничного маршрутизатора. Деталі Senior: За E2 усі нижчі комутатори бачать однакову початкову метрику (типово 20) і враховують внутрішню вартість лише для розв’язання нічиєї. E1 накопичує вартість каналів покроково, забезпечуючи детермінований вихід через найближчий Edge у кампусах із двома Edge та асиметричними лінками ядра.'
        },
        {
          q: 'Чому поєднання `passive-interface default` із `point-to-point` підвищує стабільність OSPF на SD-WAN Edge?',
          a: 'B1-B2: Це блокує небажаних сусідів OSPF і прискорює встановлення потрібних сусідств. Деталі Senior: `passive-interface default` запобігає витоку hello-пакетів у користувацькі підмережі, а `point-to-point` пропускає 40-секундний таймер очікування DR/BDR і прибирає Network LSA Type 2 із LSDB.'
        },
        {
          q: 'Чому кампус зі стандартною stub-областю OSPF не бачить перерозподілених префіксів OMP?',
          a: 'B1-B2: Області stub блокують зовнішні маршрути, що приходять з інших протоколів, таких як OMP. Деталі Senior: Перерозподіл OMP генерує зовнішні LSA Type 5 (або Type 3 при використанні збіжного `domain-id` для міжобласних маршрутів). Стандартні stub-області повністю відхиляють LSA Type 5; потрібно перейти на NSSA (Type 7) або вводити типовий маршрут ABR.'
        },
        {
          q: 'Коли варто вмикати `advertise ospf external` усередині OMP VRF 10 і в чому полягає ризик?',
          a: 'B1-B2: Лише тоді, коли локальна LAN має легітимні зовнішні маршрути від іншого маршрутизатора, потрібні віддаленим філіям. Деталі Senior: Необережне ввімкнення `advertise ospf external` на майданчику з двома Edge може призвести до того, що маршрути OMP, перерозподілені в OSPF на Edge-A, вивчаться як `O E1/E2` на Edge-B і повернуться назад в OMP, якщо їх не блокуватиме сувора фільтрація за `omp-tag`.'
        }
      ]
    },
    {
      title: 'Integracja OSPF po stronie usług — projektowanie obszarów, zachowanie ABR i role SD-WAN Edge',
      designBrief:
        'Zaprojektuj przejrzyste topologie OSPF po stronie usług Cisco Catalyst SD-WAN Edge, określając rozmieszczenie obszarów, rozdział ról ABR/ASBR, rozmiary stub/NSSA i zabezpieczenie przez passive-interface.',
      overview:
        'Wiele sieci kampusowych i oddziałowych wykorzystuje **OSPF** jako wewnętrzny protokół bramy (IGP). W Cisco Catalyst SD-WAN każdy usługowy VPN uruchamia niezależny proces OSPF w VRF (np. `router ospf 10 vrf 10`). Gdy Edge redystrybuuje trasy OMP do OSPF, działa jako **ASBR**, generując zewnętrzne LSA Type 5 (lub Type 7 w NSSA) — albo podsumowujące LSA Type 3 przy użyciu semantyki super-szkieletu MPLS/OSPF (`domain-id`).',
      keyConcepts: [
        {
          term: 'Edge jako ASBR kontra ABR',
          detail:
            'W standardowej integracji kampusowej WAN Edge znajduje się w Area 0 (lub dedykowanym obszarze tranzytowym stub/NSSA) i wstrzykuje trasy OMP jako **zewnętrzne (O E2 / O E1)** LSA z metryką 1/20. Używaj `area 0` na łączu Edge-do-rdzenia tylko wtedy, gdy kampus już stosuje tam Area 0; nigdy nie dziel Area 0 między odseparowane wyspy WAN bez zrozumienia działania Type 3 Down-Bit.'
        },
        {
          term: 'Wybór nieoptymalnej metryki E2 kontra E1',
          detail:
            'Domyślne `redistribute omp` wstrzykuje trasy **Type 2 (E2)**, w których wewnętrzny koszt OSPF do ASBR jest ignorowany, chyba że dwa ASBR mają tę samą metrykę początkową. W lokalizacjach z dwoma Edge i nierównymi przepływnościami łącz LAN preferuj **E1** (akumuluje koszt wewnętrzny), aby hosty wychodziły przez najbliższy sprawny Edge.'
        },
        {
          term: 'Uwarunkowania Stub i NSSA',
          detail:
            'Standardowe obszary stub oraz totally stubby **blokują zewnętrzne LSA Type 5**, co oznacza, że redystrybuowane trasy OMP nie mogą do nich trafić. Jeśli rdzeń LAN oddziału wymaga architektury stub, skonfiguruj **NSSA** (`area <id> nssa`) na Edge i przełącznikach LAN albo wstrzykuj wyłącznie trasę domyślną.'
        }
      ],
      architectureDetails: [
        {
          title: 'Interfejsy pasywne i łącza Point-to-Point',
          detail:
            'Ustaw `passive-interface default` i włącz sąsiedztwa wyłącznie na interfejsach L3 skierowanych do rdzenia, skonfigurowanych jako `ip ospf network point-to-point`. Pomija to opóźnienia wyboru DR/BDR (skracając zestawienie sąsiedztwa z 40 s do <1 s) i zapobiega wysyłaniu zbędnych pakietów hello OSPF do sieci VLAN użytkowników.'
        },
        {
          title: 'Dławienie SPF i granice rozgłaszania LSA',
          detail:
            'Utrzymuj niewielkie bazy OSPF w oddziałach, sumaryzując zdalne prefiksy overlay do agregatów regionalnych przed redystrybucją do OSPF lub wstrzykując `default-information originate` tylko dla lokalizacji końcowych. Łącz to z `bfd all-interfaces` na łączach P2P do rdzenia.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana typów obszarów OSPF (Normal -> NSSA/Stub) lub `ip ospf network point-to-point` natychmiast zrywa sąsiedztwo OSPF i powoduje krótką przerwę w działaniu. Oba końce łącza muszą mieć zgodne MTU, timery, Area ID, flagi stub oraz uwierzytelnianie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zrób migawkę istniejącej bazy LSDB OSPF (`show ip ospf vrf 10 database`) oraz tablicy routingu przed modyfikacją flag obszarów lub typów redystrybucji. Przygotuj wycofanie Device Template / Configuration Group, aby przywrócić poprzednie sekcje `router ospf` w ramach jednego okna serwisowego.'
        }
      ],
      cliTitles: [
        'Proces OSPF w usługowym VPN 10 z redystrybucją E1 i BFD (Simulated evidence)',
        'Inspekcja sąsiadów OSPF i bazy LSDB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf 10 neighbor` wyświetla `FULL/-` (brak DR/BDR na łączu P2P); `show ip ospf 10 database external` pokazuje trasy pochodzące z OMP z metryką Type 1 i niezerowym znacznikiem zewnętrznym; `show sdwan omp routes vpn 10` potwierdza rozgłaszanie lokalnych prefiksów LAN z pochodzeniem `ospf`.',
      troubleshooting: [
        {
          symptom: 'Sąsiad OSPF zatrzymuje się w stanie EXSTART/EXCHANGE na interfejsie po stronie usług',
          causes: [
            'Niezgodność IP MTU między podinterfejsem GigabitEthernet na SD-WAN Edge a portem SVI/trasowanym w rdzeniu kampusu.',
            'Jedna strona używa `ip ospf mtu-ignore`, maskując rzeczywistą rozbieżność jumbo/dot1q.'
          ],
          resolution: [
            'Porównaj `show interface GigabitEthernet0/0/2 | include MTU` po obu stronach i wyrównaj IP MTU (zwykle 1500).',
            'Unikaj stałego używania `ip ospf mtu-ignore` w produkcji; usuń źródłową niezgodność L2/L3 MTU.'
          ]
        },
        {
          symptom: 'Trasy OMP są redystrybuowane na Edge, ale nigdy nie pojawiają się w RIB OSPF rdzenia kampusu',
          causes: [
            'Brak słowa kluczowego `subnets` w `redistribute omp` (eksportowane są tylko sieci klasowe).',
            'Rdzeń kampusu znajduje się w obszarze Stub lub Totally Stubby blokującym zewnętrzne LSA Type 5.'
          ],
          resolution: [
            'Potwierdź obecność `subnets` i sprawdź `show ip ospf 10 database external` na Edge.',
            'Przekonwertuj obszar na NSSA lub rozgłaszaj trasę domyślną (`default-information originate`), jeśli rdzeń musi pozostać w trybie stub.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Integracja OSPF w usługowym VPN 10 z E1 i zabezpieczeniem Passive',
        objectives: [
          'Skonfigurować `router ospf 10 vrf 10` z interfejsami P2P i BFD',
          'Zweryfikować wybór typu LSA w LSDB (E1 kontra E2) w topologii z dwoma Edge'
        ],
        steps: [
          'Przygotuj diagram topologii 2 Edge + 1 Core w VRF 10 z nierównymi przepustowościami łącz do rdzenia (10G vs 1G).',
          'Skonfiguruj `redistribute omp metric 20 metric-type 1 subnets` i opisz, jak rdzeń wybiera Edge 10G.',
          'Zweryfikuj symulowany wynik `show ip ospf 10 database external` pod kątem typu metryki LSA, adresu przekazywania i zewnętrznego znacznika trasy.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między metrykami OSPF Type 1 (E1) i Type 2 (E2) przy redystrybucji OMP do kampusu?',
          a: 'B1-B2: E2 zachowuje stałą metrykę, natomiast E1 dodaje wewnętrzny koszt dotarcia do routera brzegowego. Szczegóły Senior: Przy E2 wszystkie dalsze przełączniki widzą tę samą metrykę początkową (domyślnie 20) i używają kosztu wewnętrznego tylko jako rozstrzygnięcia remisu. E1 sumuje koszty łącz krok po kroku, gwarantując deterministyczne wyjście przez najbliższy Edge w kampusach z dwoma Edge i asymetrycznymi łączami rdzenia.'
        },
        {
          q: 'Dlaczego połączenie `passive-interface default` z `point-to-point` poprawia stabilność OSPF na węzłach SD-WAN Edge?',
          a: 'B1-B2: Zatrzymuje niepożądanych sąsiadów OSPF i przyspiesza zestawianie właściwych sesji. Szczegóły Senior: `passive-interface default` zapobiega wyciekom pakietów hello do podsieci użytkowników, a `point-to-point` omija 40-sekundowy timer oczekiwania DR/BDR i usuwa Network LSA Type 2 z bazy LSDB.'
        },
        {
          q: 'Dlaczego kampus działający w standardowym obszarze stub OSPF nie widzi redystrybuowanych prefiksów OMP?',
          a: 'B1-B2: Obszary stub blokują trasy zewnętrzne pochodzące z innych protokołów, takich jak OMP. Szczegóły Senior: Redystrybucja OMP generuje zewnętrzne LSA Type 5 (lub Type 3 przy zgodnym `domain-id` dla tras międzyobszarowych). Standardowe obszary stub całkowicie odrzucają LSA Type 5; należy przejść na NSSA (Type 7) lub wstrzyknąć trasę domyślną ABR.'
        },
        {
          q: 'Kiedy należy włączyć `advertise ospf external` w OMP VRF 10 i jakie wiąże się z tym ryzyko?',
          a: 'B1-B2: Wyłącznie wtedy, gdy lokalna sieć LAN ma uprawnione trasy zewnętrzne z innego routera, do których muszą docierać zdalne oddziały. Szczegóły Senior: Nieostrożne włączenie `advertise ospf external` w lokalizacji z dwoma Edge może sprawić, że trasy OMP zredystrybuowane do OSPF na Edge-A zostaną poznane jako `O E1/E2` na Edge-B i rozgłoszone z powrotem do OMP, jeśli nie zablokuje ich ścisłe filtrowanie po `omp-tag`.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-rt-service-eigrp-legacy
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-service-eigrp-legacy',
    {
      title: 'Інтеграція EIGRP на боці сервісів — міграція старих заводських мереж і перерахунок метрик',
      designBrief:
        'Інтегруйте наявні заводські та регіональні мережі WAN Cisco EIGRP у сервісні VPN Catalyst SD-WAN за допомогою іменованого режиму EIGRP, явних початкових метрик, захисту stub і безпечних схем перемикання.',
      overview:
        'Промислові заводи, склади та попередні мережі Cisco DMVPN часто працюють на **EIGRP** (RFC 7868). Маршрутизатори Cisco IOS-XE Catalyst SD-WAN Edge нативно підтримують **EIGRP на боці сервісів** (іменований режим усередині `router eigrp`), що дозволяє виконати міграцію brownfield без простоїв і без одномоментної заміни заводських/OT-комутаторів у перший день. Головна інженерна помилка — забути **явну початкову метрику K-значень** при перерозподілі OMP в EIGRP (без якої метрика стає нескінченною/недосяжною).',
      keyConcepts: [
        {
          term: 'Вимога явної початкової метрики',
          detail:
            'На відміну від OSPF (типова метрика 20) або BGP, **OMP не має власного вектора пропускної здатності/затримки**. Перерозподіл OMP в EIGRP без `default-metric` або `metric <bw> <delay> <rel> <load> <mtu>` (наприклад, `10000 100 255 1 1500`) непомітно вилучає кожен перерозподілений маршрут з анонсів EIGRP.'
        },
        {
          term: 'Розділення AD в EIGRP (90 Internal / 170 External)',
          detail:
            'EIGRP призначає AD **90** внутрішнім маршрутам (`D`) і AD **170** зовнішнім (`D EX`). Це захищає від петель порівняно з OMP (AD **251**), оскільки маршрут `EX`, перерозподілений з OMP, **має нижчий пріоритет за внутрішні заводські маршрути** — проте на майданчиках із двома Edge все одно потрібна обережність, коли Edge-B чує маршрут `D EX` від Edge-A (AD 170 < OMP 251).'
        },
        {
          term: 'Іменований режим EIGRP і запобігання петлям за тегами',
          detail:
            'Використовуйте **іменований режим** (`router eigrp SDWAN-VRF10`) із перерозподілом у `topology base` та тегуванням маршрутів через `route-map` (`set tag 65510`). Відфільтровуйте теговані маршрути при вхідному перерозподілі в OMP (`advertise eigrp`) і за потреби застосовуйте `eigrp stub` на Edge окремих філій.'
        }
      ],
      architectureDetails: [
        {
          title: 'Керування ризиком SIA (Stuck-in-Active)',
          detail:
            'Старі заводські мережі з плоскими доменами EIGRP зазнають скидань SIA, якщо один флап WAN запускає лавину запитів через повільні послідовні чи радіоканали. Застосовуйте `summary-address` на межі між Edge та заводом і позначайте кінцеві заводські маршрутизатори як `eigrp stub connected summary`, щоб обмежити домен запитів.'
        },
        {
          title: 'Співіснування з попередньою мережею DMVPN/MPLS',
          detail:
            'Під час поетапної міграції тимчасово залишайте активними попередні маршрутизатори MPLS EIGRP із більшим значенням `delay` (перетворюючи їх на резервні шляхи). Переводьте трафік на SD-WAN помайданчиково, зменшуючи затримку EIGRP або сумаризуючи префікси, та перевіряйте відсутність асиметричних зворотних шляхів через міжмережеві екрани.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед увімкненням сусідства перевірте збіг **номера AS** EIGRP і **значень K** на всіх заводських маршрутизаторах. Ніколи не перерозподіляйте EIGRP в OMP без заборони власного тегу OMP-to-EIGRP; інакше заводи з двома Edge миттєво утворять петлі зворотного зв’язку маршрутизації.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед перемиканням збережіть сусідство EIGRP на старому заводському маршрутизаторі зі штучно збільшеним `delay 50000`. Якщо перевірка SD-WAN зазнає невдачі, вимкніть сервісний інтерфейс Edge або відкотіть політику/шаблон SD-WAN — EIGRP DUAL миттєво повернеться до свого feasible successor на старому лінку.'
        }
      ],
      cliTitles: [
        'Іменований режим EIGRP у сервісному VPN 10 із початковою метрикою (Simulated evidence)',
        'Перевірка топології EIGRP і Feasible Successor (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show eigrp address-family ipv4 vrf 10 neighbors` показує заводський комутатор у стані UP з активним BFD; `topology 10.30.0.0/16` відображає ненескінченну композитну метрику, обчислену з початкової метрики; маршрути з тегом `65510` блокуються від повторного потрапляння в OMP.',
      troubleshooting: [
        {
          symptom: 'Маршрути OMP є в RIB на Edge, але сусіди EIGRP отримують нуль перерозподілених маршрутів',
          causes: [
            'Відсутня директива `default-metric` або вбудована `metric` у `redistribute omp` (нескінченна метрика).',
            'Route-map `RM-OMP-TO-EIGRP` відхиляє префікси через відсутність відповідної секції match.'
          ],
          resolution: [
            'Додайте `default-metric 100000 10 255 1 1500` усередині `topology base`.',
            'Перевірте через `show eigrp address-family ipv4 vrf 10 topology`, що перерозподілені маршрути мають походження `R redistributed`.'
          ]
        },
        {
          symptom: 'Завод із двома Edge безперервно перемикає маршрути між overlay SD-WAN і локальним EIGRP',
          causes: [
            'Зовнішня AD EIGRP (170) перемагає AD OMP (251) на сусідньому Edge, коли Edge-A перерозподіляє OMP в EIGRP.',
            'Відсутній фільтр match/deny за тегом у `advertise eigrp` у бік OMP.'
          ],
          resolution: [
            'Установіть унікальний тег маршруту на `redistribute omp` (`set tag 65510`) і забороніть тег `65510` у політиці перерозподілу EIGRP-to-OMP.',
            'Перевірте через `show ip route vrf 10 <prefix>` на обох Edge, щоб підтвердити стабільний пріоритет OMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Міграція старого заводу з EIGRP у Catalyst SD-WAN VPN 10',
        objectives: [
          'Налаштувати іменований режим EIGRP із початковою метрикою та захистом passive-interface',
          'Запобігти петлям зворотного зв’язку AD 170 проти 251 на двох Edge за допомогою тегів маршрутів'
        ],
        steps: [
          'Змоделюйте завод із двома Edge під керуванням EIGRP AS 100 у VRF 10 та резервним старим лінком DMVPN (`delay 50000`).',
          'Застосуйте `set tag 65510` у `RM-OMP-TO-EIGRP` і забороніть тег `65510` у політиці вхідного перерозподілу до OMP.',
          'Простежте змодельований стан `show eigrp address-family ipv4 vrf 10 topology` до та після збою основного тунелю SD-WAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому маршрути OMP непомітно зникають при перерозподілі в EIGRP без додаткового налаштування метрики?',
          a: 'B1-B2: Тому що EIGRP потребує вручну заданої початкової метрики при імпорті маршрутів з іншого протоколу. Деталі Senior: EIGRP обчислює композитну метрику з пропускної здатності, затримки, надійності, навантаження та MTU. Оскільки OMP не має цих параметрів, Cisco IOS-XE типово задає нескінченну початкову метрику, якщо не вказано `default-metric` або `metric`, що пригнічує анонсування.'
        },
        {
          q: 'Як взаємодіють AD 170 EIGRP і AD 251 OMP на майданчику з двома граничними вузлами?',
          a: 'B1-B2: Зовнішні маршрути EIGRP мають менше значення AD, тому маршрутизатор віддає їм перевагу перед OMP. Деталі Senior: Коли Edge-A вводить маршрут OMP (AD 251) в EIGRP, він надходить на Edge-B як `D EX` з AD 170. Без фільтрації за тегами чи route-map Edge-B замінює свій маршрут OMP локальним маршрутом EIGRP і може повторно анонсувати його в OMP, утворюючи петлю зворотного зв’язку.'
        },
        {
          q: 'Яка операційна користь від `eigrp stub` і `summary-address` під час міграції заводу?',
          a: 'B1-B2: Це не дає короткочасному збою в мережі запускати тривалий пошук маршрутів по всьому заводу. Деталі Senior: Обмеження області запитів EIGRP запобігає скиданню сусідств Stuck-in-Active (SIA) через перевантажені старі канали WAN і зберігає таблиці маршрутизації заводських PLC/OT VLAN компактними під час переходу на SD-WAN.'
        },
        {
          q: 'Чому іменований режим EIGRP має перевагу над класичним EIGRP на сучасних Catalyst SD-WAN Edge?',
          a: 'B1-B2: Іменований режим збирає всі налаштування в одній структурі та коректно підтримує нові функції. Деталі Senior: Іменований режим об’єднує IPv4/IPv6 VRF у єдиній ієрархії `router eigrp`, нативно підтримує широкі (64-бітні) метрики для високошвидкісних інтерфейсів, спрощує налаштування BFD/SHA-256 на рівні `af-interface` і чисто відображається в шаблонах SD-WAN і профілях UX 2.0.'
        }
      ]
    },
    {
      title: 'Integracja EIGRP po stronie usług — migracja starszych sieci fabrycznych i przeliczanie metryk',
      designBrief:
        'Zintegruj istniejące sieci zakładowe i regionalne WAN Cisco EIGRP z usługowymi VPN Catalyst SD-WAN, stosując tryb nazwany EIGRP, jawne metryki początkowe, ochronę stub i bezpieczne schematy przełączania.',
      overview:
        'Zakłady przemysłowe, magazyny oraz starsze sieci Cisco DMVPN często działają w oparciu o **EIGRP** (RFC 7868). Routery Cisco IOS-XE Catalyst SD-WAN Edge natywnie obsługują **EIGRP po stronie usług** (tryb nazwany wewnątrz `router eigrp`), co umożliwia bezprzerwową migrację brownfield bez natychmiastowej wymiany przełączników OT/zakładowych pierwszego dnia. Najczęstszą pułapką inżynierską jest pominięcie **jawnej metryki początkowej wartości K** podczas redystrybucji OMP do EIGRP (co skutkuje metryką nieskończoną/nieosiągalną).',
      keyConcepts: [
        {
          term: 'Wymóg jawnej metryki początkowej',
          detail:
            'W przeciwieństwie do OSPF (domyślna metryka 20) czy BGP, **OMP nie posiada natywnego wektora pasma/opóźnienia**. Redystrybucja OMP do EIGRP bez `default-metric` lub `metric <bw> <delay> <rel> <load> <mtu>` (np. `10000 100 255 1 1500`) po cichu wyklucza każdą redystrybuowaną trasę z rozgłoszeń EIGRP.'
        },
        {
          term: 'Rozdział AD w EIGRP (90 Internal / 170 External)',
          detail:
            'EIGRP przypisuje AD **90** trasom wewnętrznym (`D`) oraz AD **170** trasom zewnętrznym (`D EX`). Chroni to przed pętlami względem OMP (AD **251**), ponieważ trasa `EX` redystrybuowana z OMP jest **mniej preferowana niż wewnętrzne trasy zakładowe** — jednak w lokalizacjach z dwoma Edge nadal wymagana jest ostrożność, gdy Edge-B słyszy trasę `D EX` z Edge-A (AD 170 < OMP 251).'
        },
        {
          term: 'Tryb nazwany EIGRP i ochrona przed pętlami za pomocą znaczników',
          detail:
            'Stosuj **tryb nazwany** (`router eigrp SDWAN-VRF10`) z redystrybucją w `topology base` i znakowaniem tras przez `route-map` (`set tag 65510`). Odfiltrowuj oznaczone trasy przy przychodzącej redystrybucji do OMP (`advertise eigrp`) i stosuj `eigrp stub` na routerach Edge samych oddziałów tam, gdzie to właściwe.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zarządzanie ryzykiem SIA (Stuck-in-Active)',
          detail:
            'Starsze zakłady z płaskimi domenami EIGRP cierpią na resety SIA, gdy pojedyncze wahnięcie WAN zalewa zapytaniami wolne łącza szeregowe lub radiowe. Stosuj `summary-address` na granicy Edge–zakład i oznaczaj końcowe routery zakładowe jako `eigrp stub connected summary`, aby ograniczyć domenę zapytań.'
        },
        {
          title: 'Współistnienie ze starszym DMVPN/MPLS',
          detail:
            'Podczas etapowej migracji pozostaw starsze routery MPLS EIGRP tymczasowo aktywne z wyższą wartością `delay` (czyniąc je ścieżkami zapasowymi). Przenoś ruch na SD-WAN lokalizacja po lokalizacji, obniżając opóźnienie EIGRP lub sumaryzując prefiksy, oraz weryfikuj brak asymetrycznych tras powrotnych przez zapory.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed zestawieniem sąsiedztwa zweryfikuj zgodność **numeru AS** EIGRP oraz **wartości K** na każdym routerze zakładowym. Nigdy nie redystrybuuj EIGRP do OMP bez zablokowania własnego znacznika OMP-to-EIGRP; w przeciwnym razie zakłady z dwoma Edge natychmiast utworzą pętle sprzężenia zwrotnego routingu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed przełączeniem zachowaj sąsiedztwo EIGRP starszego routera zakładowego ze sztucznie podwyższonym `delay 50000`. Jeśli weryfikacja SD-WAN się nie powiedzie, wyłącz interfejs usługowy Edge lub wycofaj politykę/szablon SD-WAN — EIGRP DUAL natychmiast wróci do swojego feasible successor na starszym łączu.'
        }
      ],
      cliTitles: [
        'Tryb nazwany EIGRP w usługowym VPN 10 z metryką początkową (Simulated evidence)',
        'Weryfikacja topologii EIGRP i Feasible Successor (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show eigrp address-family ipv4 vrf 10 neighbors` raportuje przełącznik zakładowy w stanie UP z aktywnym BFD; `topology 10.30.0.0/16` wykazuje skończoną metrykę złożoną obliczoną z metryki początkowej; trasy ze znacznikiem `65510` są wstrzymywane przed ponownym wejściem do OMP.',
      troubleshooting: [
        {
          symptom: 'Trasy OMP istnieją w RIB na Edge, ale sąsiedzi EIGRP otrzymują zero redystrybuowanych tras',
          causes: [
            'Brak `default-metric` lub wbudowanego parametru `metric` w `redistribute omp` (metryka nieskończona).',
            'Mapa `RM-OMP-TO-EIGRP` odrzuca prefiksy z powodu brakującej klauzuli dopasowania.'
          ],
          resolution: [
            'Dodaj `default-metric 100000 10 255 1 1500` wewnątrz `topology base`.',
            'Zweryfikuj za pomocą `show eigrp address-family ipv4 vrf 10 topology`, że redystrybuowane trasy mają pochodzenie `R redistributed`.'
          ]
        },
        {
          symptom: 'Zakład z dwoma Edge nieprzerwanie przełącza trasy między overlay SD-WAN a lokalnym EIGRP',
          causes: [
            'Zewnętrzne AD EIGRP (170) wygrywa z AD OMP (251) na sąsiednim Edge, gdy Edge-A redystrybuuje OMP do EIGRP.',
            'Brakujący filtr dopasowania/odrzucania znacznika w `advertise eigrp` do OMP.'
          ],
          resolution: [
            'Ustaw unikalny znacznik trasy w `redistribute omp` (`set tag 65510`) i odrzuć znacznik `65510` w polityce redystrybucji EIGRP-to-OMP.',
            'Sprawdź na obu Edge za pomocą `show ip route vrf 10 <prefix>`, aby potwierdzić stabilną preferencję OMP.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Migracja starszego zakładu z EIGRP do Catalyst SD-WAN VPN 10',
        objectives: [
          'Skonfigurować tryb nazwany EIGRP z metryką początkową i zabezpieczeniem passive-interface',
          'Zapobiec pętlom sprzężenia AD 170 vs 251 na dwóch Edge za pomocą znaczników tras'
        ],
        steps: [
          'Zamodeluj zakład z dwoma Edge działający w EIGRP AS 100 w VRF 10 z zapasowym starszym łączem DMVPN (`delay 50000`).',
          'Zastosuj `set tag 65510` w `RM-OMP-TO-EIGRP` i odrzuć znacznik `65510` w przychodzącej polityce redystrybucji do OMP.',
          'Prześledź symulowany stan `show eigrp address-family ipv4 vrf 10 topology` przed i po awarii głównego tunelu SD-WAN.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego trasy OMP po cichu znikają przy redystrybucji do EIGRP bez dodatkowego strojenia metryki?',
          a: 'B1-B2: Ponieważ EIGRP wymaga ręcznie podanej metryki startowej przy imporcie tras z innego protokołu. Szczegóły Senior: EIGRP wylicza metrykę złożoną z pasma, opóźnienia, niezawodności, obciążenia i MTU. Ponieważ OMP nie przenosi tych wartości, Cisco IOS-XE ustawia domyślną metrykę początkową na nieskończoność, dopóki nie poda się `default-metric` lub `metric`, co wstrzymuje rozgłaszanie.'
        },
        {
          q: 'Jak AD 170 w EIGRP oddziałuje z AD 251 w OMP w lokalizacji z dwoma węzłami brzegowymi?',
          a: 'B1-B2: Trasy zewnętrzne EIGRP mają niższą wartość, więc router preferuje je ponad OMP. Szczegóły Senior: Gdy Edge-A wstrzykuje trasę OMP (AD 251) do EIGRP, dociera ona do Edge-B jako `D EX` z AD 170. Bez filtrowania po znacznikach lub map routingu Edge-B zastępuje swoją trasę OMP lokalną trasą EIGRP i może ją ponownie rozgłosić do OMP, tworząc pętlę sprzężenia zwrotnego.'
        },
        {
          q: 'Jaka jest operacyjna korzyść ze stosowania `eigrp stub` i `summary-address` podczas migracji zakładu?',
          a: 'B1-B2: Powstrzymuje to chwilowe wahnięcie sieci przed wywołaniem powolnych zapytań w całym zakładzie. Szczegóły Senior: Ograniczenie zasięgu zapytań EIGRP zapobiega resetom sąsiedztw Stuck-in-Active (SIA) na przeciążonych starszych łączach WAN i utrzymuje kompaktowe tablice routingu sieci VLAN PLC/OT w trakcie przełączania na SD-WAN.'
        },
        {
          q: 'Dlaczego tryb nazwany EIGRP jest preferowany względem klasycznego EIGRP na współczesnych Catalyst SD-WAN Edge?',
          a: 'B1-B2: Tryb nazwany grupuje wszystkie ustawienia w jednej uporządkowanej strukturze i czysto wspiera nowsze funkcje. Szczegóły Senior: Tryb nazwany ujednolica IPv4/IPv6 VRF w jednej hierarchii `router eigrp`, natywnie obsługuje szerokie (64-bitowe) metryki dla szybkich interfejsów, upraszcza konfigurację BFD/SHA-256 na poziomie `af-interface` i przejrzyście odwzorowuje się na szablony funkcji SD-WAN oraz profile UX 2.0.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-rt-omp-bgp-loop-prev
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-omp-bgp-loop-prev',
    {
      title: 'Запобігання петлям OMP ↔ BGP — overlay-as, as-path, Site-of-Origin (SOO) і omp-tag',
      designBrief:
        'Усуньте петлі взаємного перерозподілу між Cisco Catalyst SD-WAN OMP і BGP на боці сервісів у концентраторах із двома граничними вузлами, на обхідних з’єднаннях MPLS і в кампусах із кількома підключеннями за допомогою `overlay-as`, `as-path`, Site-of-Origin (SOO) і `omp-tag`.',
      overview:
        'На будь-якому **майданчику ЦОД із двома Edge або з обхідним каналом MPLS** зустрічаються OMP (AD 251) і eBGP (AD 20). Оскільки **20 перемагає 251**, маршрут, перерозподілений з OMP у BGP на Edge-1, проходить через ядро LAN/MPLS до Edge-2, виграє в маршруту OMP на Edge-2 і повторно анонсується назад в OMP із новим ініціатором — створюючи **неоптимальні обхідні маршрути, нестабільність площини керування або стійкі петлі маршрутизації**. Cisco Catalyst SD-WAN надає чотири взаємодоповнювальні механізми захисту: `overlay-as`, збереження `AS_PATH`, розширену спільноту **Site-of-Origin (SOO)** і **`omp-tag`**.',
      keyConcepts: [
        {
          term: '`overlay-as` (поширення автономної системи)',
          detail:
            'Налаштування виділеного `overlay-as` (наприклад, `65500`) у секції `sdwan omp` додає цей номер AS в атрибут BGP `AS_PATH` для префіксів, що походять із OMP, під час перерозподілу в BGP (`send-as-path`). Коли префікс обходить через ядро LAN/MPLS і повертається на інший Edge із тим самим `overlay-as`, вбудована перевірка петель BGP `AS_PATH` негайно відхиляє його.'
        },
        {
          term: '`omp-tag` та `propagate-aspath`',
          detail:
            'Під час перерозподілу BGP в OMP і назад у BGP увімкнення `propagate-aspath` зберігає вихідні ASN BGP крізь overlay, щоб віддалені концентратори розпізнавали власну AS. Поєднання цього з `omp-tag` (наприклад, тег `1001`) дозволяє route-map явно відкидати маршрути, введені з OMP, від повторного потрапляння в OMP.'
        },
        {
          term: 'Розширена спільнота Site-of-Origin (SOO)',
          detail:
            'Розширена спільнота BGP `extcommunity soo <ASN>:<site-id>` однозначно позначає маршрути, що надходять із майданчика. На двовходових CE/PE або концентраторах із двома Edge, з’єднаних через спільний обхідний канал MPLS/LAN, будь-який маршрут із **SOO того самого майданчика** відхиляється на вході, запобігаючи відбиттю назад в overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порядок багаторівневого захисту (Defense-in-Depth)',
          detail:
            'У великих компаніях ніколи не покладайтеся лише на один механізм запобігання петлям. Найкраща практика поєднує **(1)** `overlay-as` для блокування петель за BGP `AS_PATH`, **(2)** фільтрацію за `omp-tag` в обох напрямках перерозподілу та **(3)** **SOO** (`soo 65000:100`) на стиках обхідних каналів MPLS PE/CE.'
        },
        {
          title: 'Уникнення сліпих зон `allowas-in`',
          detail:
            'Якщо попередній провайдер MPLS застосовує `as-override` або майданчик вимагає `allowas-in 1`, стандартні перевірки `AS_PATH` послаблюються. У таких топологіях **SOO + явне зіставлення `omp-tag`** стають обов’язковими основними розривачами петель.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Переконайтеся, що кожен Edge в одному резервованому ЦОД/концентраторі використовує **ідентичний `overlay-as`** лише за задумом, і підтвердіть, що нижчі ядра LAN не використовують цей самий ASN повторно. Помилкове призначення `overlay-as`, рівного ASN ядра ЦОД, негайно заблокує всі легітимні маршрути OMP у ЦОД.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед активацією `overlay-as` або route-map із SOO на всіх концентраторах із двома Edge застосуйте їх на **одному вторинному концентраторі** в режимі аудиту (перевірка `show bgp ...`), переконайтеся у відсутності відкинутих легітимних префіксів і тримайте готовий відкат Configuration Group/Template в один клік.'
        }
      ],
      cliTitles: [
        'OMP overlay-as, поширення AS-Path і тегування (Simulated evidence)',
        'Перевірка блокування петель за AS-Path, тегом і SOO (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vpnv4 unicast vrf 10 10.50.10.0/24` відображає `SoO:65500:100` і `AS_PATH`, що містить `65500`. На сусідньому Edge концентратора будь-яка відбита копія відхиляється правилами `AS_PATH` / `RM-BGP-TO-OMP` до потрапляння в OMP.',
      troubleshooting: [
        {
          symptom: 'Ядро ЦОД відхиляє всі маршрути SD-WAN після ввімкнення `overlay-as 65500`',
          causes: [
            '`overlay-as` збігається з ASN ядра ЦОД або ASN провайдера MPLS, що вже використовується.',
            'Суворий `as-path access-list` на ядрі ЦОД забороняє приватний ASN `65500`.'
          ],
          resolution: [
            'Виберіть вільний ASN із RFC 6996 для `overlay-as` (наприклад, `65599` або 4-байтовий приватний AS).',
            'Оновіть вхідні фільтри `as-path` на ядрі ЦОД, щоб дозволити вибраний `overlay-as`.'
          ]
        },
        {
          symptom: 'Маршрути з Edge-1 знову з’являються в OMP з ініціатором Edge-2 через спільний обхідний канал MPLS',
          causes: [
            'Провайдер зняв BGP `tag` (теги мають лише локальне значення) і не зберіг `SOO` або `AS_PATH`.',
            'Відсутня команда `propagate-aspath` або `send-community extended` на сусіді BGP.'
          ],
          resolution: [
            'Увімкніть `send-community extended` на сусідах BGP, що передають SOO.',
            'Переконайтеся, що `show bgp ...` на Edge-2 показує `SoO:65500:100`, і перевірте, що `RM-BGP-TO-OMP` його відхиляє.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Стрес-тест петлі взаємного перерозподілу на двох Edge у ЦОД',
        objectives: [
          'Відтворити петлю зворотного зв’язку AD 20 проти 251 на схемі/в CLI',
          'Поєднати `overlay-as`, `SOO` та `omp-tag` для детермінованого блокування петель'
        ],
        steps: [
          'Накресліть Hub-Edge-1 і Hub-Edge-2, підключені одночасно до SD-WAN vSmart і спільного BGP-ядра ЦОД (`AS 65010`).',
          'Простежте шлях префікса філії `10.50.10.0/24`, перерозподіленого з Edge-1 OMP -> Ядро ЦОД -> Edge-2 BGP до додавання захисту від петель.',
          'Застосуйте `overlay-as 65500` і `extcommunity soo 65500:100`, після чого підтвердьте, що Edge-2 відхиляє відбиту копію.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому самого лише route-tag BGP недостатньо для зупинки петель через обхідний канал MPLS між двома SD-WAN Edge?',
          a: 'B1-B2: Теги маршрутів не передаються між різними маршрутизаторами BGP. Деталі Senior: У Cisco IOS-XE `tag` маршруту має локальне значення і не передається як стандартний атрибут шляху BGP між сусідами eBGP. Щоб запобігати петлям через MPLS або багатострибкове ядро BGP, потрібно використовувати атрибути, які проходять крізь BGP: `overlay-as` (`AS_PATH`) та/або розширену спільноту Site-of-Origin (`SOO`).'
        },
        {
          q: 'Чому різниця між AD 20 eBGP і AD 251 OMP створює природний ризик перерозподілу на концентраторах із двома Edge?',
          a: 'B1-B2: Edge довіряє локальному маршруту BGP більше, ніж маршруту overlay SD-WAN. Деталі Senior: Коли Edge-1 вводить маршрут OMP у LAN BGP, Edge-2 отримує цей самий префікс через eBGP (AD 20). Оскільки 20 < 251, Edge-2 перезаписує свій запис OMP, спрямовує трафік у чорну діру чи в обхідний шлях через LAN і повторно породжує маршрут в OMP, якщо його не блокують `AS_PATH`/`SOO`/`omp-tag`.'
        },
        {
          q: 'Яку проблему вирішує `overlay-as`, якої не вирішує `local-as`?',
          a: 'B1-B2: `overlay-as` маркує маршрути, що проходять самим overlay SD-WAN, щоб інші Edge їх розпізнавали. Деталі Senior: `local-as` змінює лише AS, що презентується в одній конкретній сесії BGP. `overlay-as` працює на рівні площини керування OMP, глобально позначаючи перерозподілені префікси, тому будь-який Edge, який отримує відбиту копію через BGP, відкидає її завдяки вбудованому виявленню петель `AS_PATH`.'
        },
        {
          q: 'Коли Site-of-Origin (SOO) стає обов’язковим замість покладання виключно на `AS_PATH`?',
          a: 'B1-B2: Коли майданчики мають однаковий номер AS або провайдер змінює номери AS. Деталі Senior: Топології з використанням `allowas-in` або операторського `as-override` послаблюють перевірки `AS_PATH`. Розширена спільнота `SOO` зберігається крізь сеанси eBGP (за наявності `send-community extended`) і детерміновано блокує будь-який маршрут, що повертається до майданчика-джерела.'
        }
      ]
    },
    {
      title: 'Zapobieganie pętlom OMP ↔ BGP — overlay-as, as-path, Site-of-Origin (SOO) i omp-tag',
      designBrief:
        'Usuń pętle wzajemnej redystrybucji między Cisco Catalyst SD-WAN OMP a BGP po stronie usług w koncentratorach z dwoma węzłami brzegowymi, na bocznych łączach MPLS i w kampusach z wieloma przyłączami za pomocą `overlay-as`, `as-path`, Site-of-Origin (SOO) i `omp-tag`.',
      overview:
        'W każdej **lokalizacji DC z dwoma Edge lub z bocznym łączem MPLS** spotykają się OMP (AD 251) i eBGP (AD 20). Ponieważ **20 wygrywa z 251**, trasa redystrybuowana z OMP do BGP na Edge-1 przechodzi przez rdzeń LAN/MPLS do Edge-2, wygrywa z trasą OMP na Edge-2 i zostaje ponownie rozgłoszona z powrotem do OMP z nowym nadawcą — powodując **nieoptymalne objazdy, wahania płaszczyzny sterowania lub trwałe pętle routingu**. Cisco Catalyst SD-WAN udostępnia cztery uzupełniające się zabezpieczenia: `overlay-as`, zachowanie `AS_PATH`, rozszerzoną społeczność **Site-of-Origin (SOO)** oraz **`omp-tag`**.',
      keyConcepts: [
        {
          term: '`overlay-as` (propagacja systemu autonomicznego)',
          detail:
            'Ustawienie dedykowanego `overlay-as` (np. `65500`) w `sdwan omp` oznacza prefiksy pochodzące z OMP tym numerem AS wewnątrz atrybutu BGP `AS_PATH` podczas redystrybucji do BGP (`send-as-path`). Gdy prefiks zawróci przez rdzeń LAN/MPLS do innego Edge z tym samym `overlay-as`, natywna kontrola pętli BGP `AS_PATH` natychmiast go odrzuca.'
        },
        {
          term: '`omp-tag` i `propagate-aspath`',
          detail:
            'Podczas redystrybucji BGP do OMP i z powrotem do BGP włączenie `propagate-aspath` zachowuje źródłowe numery AS BGP przez overlay, aby zdalne koncentratory rozpoznawały własny AS. Połączenie tego z `omp-tag` (np. znacznik `1001`) pozwala mapom routingu jawnie odrzucać trasy wstrzyknięte z OMP przed ponownym wejściem do OMP.'
        },
        {
          term: 'Rozszerzona społeczność Site-of-Origin (SOO)',
          detail:
            'Rozszerzona społeczność BGP `extcommunity soo <ASN>:<site-id>` jednoznacznie oznacza trasy wchodzące z danej lokalizacji. Na połączeniach dual-homed CE/PE lub koncentratorach z dwoma Edge spiętych wspólnym łączem MPLS/LAN każda trasa niosąca **SOO tej samej lokalizacji** jest odrzucana na wejściu, zapobiegając odbiciu z powrotem do overlay.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność warstwowej ochrony (Defense-in-Depth)',
          detail:
            'W dużych przedsiębiorstwach nigdy nie polegaj na jednym mechanizmie zapobiegania pętlom. Dobra praktyka łączy **(1)** `overlay-as` do blokowania pętli przez BGP `AS_PATH`, **(2)** filtrowanie po `omp-tag` w obu kierunkach redystrybucji oraz **(3)** **SOO** (`soo 65000:100`) na stykach bocznych MPLS PE/CE.'
        },
        {
          title: 'Unikanie martwych stref `allowas-in`',
          detail:
            'Jeśli starszy operator MPLS wymusza `as-override` albo lokalizacja wymaga `allowas-in 1`, standardowe kontrole `AS_PATH` zostają osłabione. W takich topologiach **SOO + jawne dopasowanie `omp-tag`** stają się obowiązkowymi głównymi przerywaczami pętli.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Upewnij się, że każdy Edge w tym samym redundantnym DC/koncentratorze używa **identycznego `overlay-as`** tylko wtedy, gdy jest to zamierzone, oraz potwierdź, że podległe rdzenie LAN nie używają ponownie tego ASN. Błędne ustawienie `overlay-as` równego ASN rdzenia DC natychmiast odrzuci wszystkie uprawnione trasy OMP do DC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed aktywacją `overlay-as` lub map routingu SOO na koncentratorach z dwoma Edge zastosuj je na **jednym zapasowym koncentratorze** w trybie audytu (inspekcja `show bgp ...`), zweryfikuj brak odrzuceń uprawnionych prefiksów i zachowaj wycofanie Configuration Group/Template jednym kliknięciem.'
        }
      ],
      cliTitles: [
        'OMP overlay-as, propagacja AS-Path i znakowanie (Simulated evidence)',
        'Weryfikacja blokowania pętli przez AS-Path, znacznik i SOO (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vpnv4 unicast vrf 10 10.50.10.0/24` wyświetla `SoO:65500:100` oraz `AS_PATH` zawierający `65500`. Na sąsiednim Edge koncentratora każda odbita kopia zostaje odrzucona przez `AS_PATH` / `RM-BGP-TO-OMP` przed wejściem do OMP.',
      troubleshooting: [
        {
          symptom: 'Rdzeń DC odrzuca wszystkie trasy SD-WAN po włączeniu `overlay-as 65500`',
          causes: [
            '`overlay-as` koliduje z ASN rdzenia DC lub ASN nadrzędnego operatora MPLS będącego już w użyciu.',
            'Ścisła lista `as-path access-list` na rdzeniu DC blokuje prywatny ASN `65500`.'
          ],
          resolution: [
            'Wybierz nieużywany ASN z RFC 6996 dla `overlay-as` (np. `65599` lub 4-bajtowy prywatny AS).',
            'Zaktualizuj przychodzące filtry `as-path` na rdzeniu DC, aby zezwolić na wybrany `overlay-as`.'
          ]
        },
        {
          symptom: 'Trasy z Edge-1 pojawiają się ponownie w OMP z nadawcą Edge-2 przez wspólne łącze boczne MPLS',
          causes: [
            'Operator usunął BGP `tag` (znaczniki mają znaczenie wyłącznie lokalne) i nie zachował `SOO` ani `AS_PATH`.',
            'Brak `propagate-aspath` lub `send-community extended` na sąsiedzie BGP.'
          ],
          resolution: [
            'Włącz `send-community extended` na sąsiadach BGP przenoszących SOO.',
            'Potwierdź w `show bgp ...` na Edge-2 obecność `SoO:65500:100` i zweryfikuj, że `RM-BGP-TO-OMP` go odrzuca.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Test obciążeniowy pętli wzajemnej redystrybucji na dwóch Edge w DC',
        objectives: [
          'Odtworzyć pętlę sprzężenia AD 20 vs 251 na schemacie/w CLI',
          'Połączyć `overlay-as`, `SOO` i `omp-tag` dla deterministycznego blokowania pętli'
        ],
        steps: [
          'Narysuj Hub-Edge-1 i Hub-Edge-2 połączone zarówno z SD-WAN vSmart, jak i wspólnym rdzeniem BGP DC (`AS 65010`).',
          'Prześledź prefiks oddziału `10.50.10.0/24` redystrybuowany z Edge-1 OMP -> Rdzeń DC -> Edge-2 BGP przed dodaniem ochrony przed pętlami.',
          'Zastosuj `overlay-as 65500` oraz `extcommunity soo 65500:100`, a następnie potwierdź, że Edge-2 odrzuca odbitą kopię.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego sam znacznik trasy BGP nie wystarcza do zatrzymania pętli przez boczne łącze MPLS między dwoma SD-WAN Edge?',
          a: 'B1-B2: Znaczniki tras nie przenoszą się między różnymi routerami BGP. Szczegóły Senior: W Cisco IOS-XE `tag` trasy ma znaczenie wyłącznie lokalne i nie jest przenoszony jako standardowy atrybut ścieżki BGP między sąsiadami eBGP. Aby zapobiegać pętlom przez MPLS lub wieloskokowy rdzeń BGP, trzeba używać atrybutów przechodzących przez BGP: `overlay-as` (`AS_PATH`) i/lub rozszerzonej społeczności Site-of-Origin (`SOO`).'
        },
        {
          q: 'Dlaczego zestawienie AD 20 eBGP wobec AD 251 OMP tworzy naturalne zagrożenie redystrybucji na koncentratorach z dwoma Edge?',
          a: 'B1-B2: Edge ufa lokalnej trasie BGP bardziej niż trasie overlay SD-WAN. Szczegóły Senior: Gdy Edge-1 wstrzykuje trasę OMP do LAN BGP, Edge-2 otrzymuje ten sam prefiks przez eBGP (AD 20). Ponieważ 20 < 251, Edge-2 nadpisuje swój wpis OMP, kieruje ruch w czarną dziurę lub objazd przez LAN i ponownie rozgłasza trasę do OMP, jeśli nie zablokuje jej `AS_PATH`/`SOO`/`omp-tag`.'
        },
        {
          q: 'Jaki problem rozwiązuje `overlay-as`, z którym nie radzi sobie `local-as`?',
          a: 'B1-B2: `overlay-as` oznacza trasy przechodzące przez samo overlay SD-WAN, aby inne węzły Edge je rozpoznawały. Szczegóły Senior: `local-as` zmienia wyłącznie numer AS prezentowany na jednej konkretnej sesji BGP. `overlay-as` działa na poziomie płaszczyzny sterowania OMP, globalnie znakując redystrybuowane prefiksy, dzięki czemu każdy Edge odbierający odbitą kopię przez BGP odrzuca ją za pomocą natywnego wykrywania pętli `AS_PATH`.'
        },
        {
          q: 'Kiedy Site-of-Origin (SOO) staje się obowiązkowe zamiast polegania wyłącznie na `AS_PATH`?',
          a: 'B1-B2: Gdy lokalizacje współdzielą ten sam numer AS lub operator modyfikuje numery AS. Szczegóły Senior: Topologie stosujące `allowas-in` albo operatorskie `as-override` osłabiają weryfikację `AS_PATH`. Rozszerzona społeczność `SOO` pozostaje nienaruszona przez sesje eBGP (przy włączonym `send-community extended`) i deterministycznie blokuje każdą trasę wracającą do swojej lokalizacji źródłowej.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-rt-omp-ospf-loop-prev
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-omp-ospf-loop-prev',
    {
      title: 'Запобігання петлям OMP ↔ OSPF — domain-id, Down-Bit, External Tag і перерозподіл на двох вузлах',
      designBrief:
        'Застосуйте механізми запобігання петлям OSPF через VPN за RFC 4577 (`domain-id`, Down-Bit і External Route Tag) на майданчиках Cisco Catalyst SD-WAN із двома граничними вузлами, щоб запобігти циклічному поверненню анонсів типів 3/5/7.',
      overview:
        'На **майданчику OSPF із двома Edge** Edge-1 перерозподіляє OMP (AD **251**) в OSPF (AD **110**). Оскільки **110 перемагає 251**, Edge-2 вивчає перерозподілений префікс Edge-1 із кампусної LAN, замінює свій маршрут OMP у RIB і намагається анонсувати його назад в OMP. Catalyst SD-WAN запобігає цьому, використовуючи **правила захисту від петель MPLS VPN PE/CE за RFC 4577**: **Down-Bit (DN)** у LSA типів 3/5/7, збіг **`domain-id`** і **External Route Tags**.',
      keyConcepts: [
        {
          term: 'OSPF Down-Bit (DN-Bit)',
          detail:
            'Коли Edge перерозподіляє префікс OMP в OSPF із тим самим `domain-id`, він установлює біт **DN-bit (0x80)** у полі Options заголовка LSA (Type 3 summary або Type 5/7 external). Будь-який інший SD-WAN Edge, що виступає як ABR/ASBR для цього VRF, **ігнорує LSA зі встановленим DN-bit** під час обчислення маршрутів SPF, автоматично розриваючи петлю перерозподілу.'
        },
        {
          term: 'Поведінка при збігу `domain-id`',
          detail:
            'Кожен Edge в одному кампусному домені OSPF повинен мати ідентичний `domain-id` (наприклад, `10.10.0.1`). Якщо `domain-id` збігається, міжобласні маршрути можуть відображатися як **O IA (Type 3)** замість `O E2`, зберігаючи внутрішню ієрархію маршрутизації кампусу. Розбіжні значення `domain-id` призводять до генерації зовнішніх LSA Type 5.'
        },
        {
          term: 'External Route Tag (VPN Route Tag)',
          detail:
            'Для зовнішніх LSA Type 5/7 (особливо коли між двома Edge розташований ABR, що не належить до SD-WAN, або старий комутатор очищає DN-bit) **External Route Tag** (`route-tag`, що походить від ASN BGP/OMP або задається вручну) забезпечує другий рівень розриву петель. Обидва Edge відкидають вхідні LSA Type 5/7 із власним `domain-tag`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Сліпа зона DN-Bit на багатострибкових / не-PE ABR',
          detail:
            'Якщо кампусний комутатор між Edge-1 і Edge-2 працює на застарілій версії IOS або діє як **маршрутизатор без підтримки VRF**, він може ігнорувати DN-bit під час власного обчислення шляху, спрямовуючи трафік до неправильного Edge. Перевірте, що кожен транзитний комутатор коректно обробляє пріоритет метрик Type 5/7 і правила тегів.'
        },
        {
          title: 'Взаємодія Area 0 проти Stub/NSSA',
          detail:
            'DN-bit працює на LSA Type 3, Type 5 та Type 7. Однак під час трансляції LSA Type 7 у Type 5 на NSSA ABR переконайтеся, що **зовнішній тег** зберігається, щоб сусідній SD-WAN Edge розпізнав і відхилив відбитий LSA.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не застосовуйте `capability vrf-lite` необережно на SD-WAN Edge — його ввімкнення **вимикає перевірки петель DN-bit і domain-tag**! Налаштовуйте `capability vrf-lite` лише на нижчих комутаторах без SD-WAN, якщо вони повинні приймати LSA з DN-bit від Edge.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Збережіть `show ip ospf <pid> database` перед зміною `domain-id` або `domain-tag`. Якщо легітимні внутрішньокампусні маршрути зникають із RIB сусіднього Edge, негайно перевірте поля LSA Options/Tag і відкотіть зміну шаблону.'
        }
      ],
      cliTitles: [
        'Захист від петель OSPF за domain-id та External Tag (Simulated evidence)',
        'Перевірка DN-Bit і External Tag у LSDB OSPF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf 10 database external 10.50.10.0` показує `External Route Tag: 65510` та встановлений Down-Bit. На Edge-2 маршрут залишається отриманим із **OMP (AD 251)**, а не перемикається на локальний OSPF (AD 110).',
      troubleshooting: [
        {
          symptom: 'Нижчий кампусний комутатор VRF-Lite бачить LSA у своїй LSDB, але відмовляється інсталювати його в RIB',
          causes: [
            'Нижчий комутатор запускає OSPF усередині VRF і бачить **DN-bit**, установлений SD-WAN Edge, сприймаючи це як петлю.'
          ],
          resolution: [
            'На нижчому комутаторі VRF-Lite (НЕ на SD-WAN Edge!) налаштуйте `capability vrf-lite` усередині його VRF-процесу `router ospf`, щоб він ігнорував перевірки DN-bit.'
          ]
        },
        {
          symptom: 'Префікс філії коливається між OMP (251) та OSPF (110) у концентраторі з двома Edge',
          causes: [
            'На самому SD-WAN Edge помилково ввімкнено `capability vrf-lite`, що обходить захист DN-bit.',
            'Невідповідність `domain-tag` між Edge-1 і Edge-2 або відсутній фільтр за тегом у `advertise ospf external`.'
          ],
          resolution: [
            'Негайно видаліть `capability vrf-lite` з обох SD-WAN Edge.',
            'Узгодьте ідентичні `domain-id` і `domain-tag` на обох Edge та перевірте, що `show ip ospf 10 database external` відображає збережений тег.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит розміщення DN-Bit, domain-id і capability vrf-lite',
        objectives: [
          'Перевірити прапорці LSA за RFC 4577 у змодельованому виводі OSPF на двох Edge',
          'Усунути втрату маршрутів на нижчому VRF-Lite без порушення захисту від петель на Edge'
        ],
        steps: [
          'Простежте префікс OMP `10.50.10.0/24`, введений Edge-1 в OSPF VRF 10 у бік комутатора ядра VRF-Lite та Edge-2.',
          'Поясніть, чому Edge-2 відкидає LSA і чому комутатор VRF-Lite помилково відкидає його також, доки на комутаторі не буде додано `capability vrf-lite`.',
          'Задокументуйте крок відкату на випадок, якщо `capability vrf-lite` помилково застосували на Edge-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Що таке OSPF Down-Bit (DN-bit) і чому він критичний на майданчиках SD-WAN із двома граничними вузлами?',
          a: 'B1-B2: Це прапорець, який вказує другому маршрутизатору SD-WAN не імпортувати повторно маршрут, що вже прийшов з SD-WAN. Деталі Senior: Згідно з RFC 4577, коли Edge перерозподіляє OMP в OSPF, він установлює DN-bit у LSA Type 3/5/7. Сусідній Edge, отримуючи цей LSA через LAN, ігнорує його під час обчислення SPF, не даючи AD 110 перемогти OMP AD 251 і зациклитися назад в overlay.'
        },
        {
          q: 'Коли виправдано налаштовувати `capability vrf-lite` і на якому саме пристрої?',
          a: 'B1-B2: Лише на звичайному комутаторі LAN, що використовує VRF і помилково відкидає маршрути SD-WAN — ніколи на самому WAN Edge. Деталі Senior: Увімкнення `capability vrf-lite` на не-PE комутаторі ядра VRF-Lite вимикає перевірку DN-bit, дозволяючи інсталювати легітимні маршрути від SD-WAN Edge. Увімкнення цієї команди на SD-WAN Edge вимикає захист від петель між двома Edge.'
        },
        {
          q: 'Яку роль відіграє `domain-id` під час інтеграції OSPF на двох SD-WAN Edge?',
          a: 'B1-B2: Він позначає обидва Edge як належні до однієї групи OSPF. Деталі Senior: Збіг `domain-id` дозволяє маршрутам, перерозподіленим з одного домену OSPF, трактуватися як міжобласні (`O IA`, Type 3), а не зовнішні (`O E1/E2`, Type 5), зберігаючи передбачуваний пріоритет типів маршрутів OSPF і чисту семантику RFC 4577.'
        },
        {
          q: 'Навіщо залишати `domain-tag` налаштованим, навіть коли DN-bit уже активний?',
          a: 'B1-B2: Як резервну перевірку безпеки на випадок, якщо інший маршрутизатор змінить або проігнорує DN-bit. Деталі Senior: Деякі старі маршрутизатори або трансляція NSSA Type-7 у Type-5 потребують явних зовнішніх тегів маршруту для надійного розпізнавання LSA, породжених VPN. Поєднання DN-bit + `domain-tag` забезпечує глибинний захист від петель на двох Edge.'
        }
      ]
    },
    {
      title: 'Zapobieganie pętlom OMP ↔ OSPF — domain-id, Down-Bit, External Tag i redystrybucja na dwóch węzłach',
      designBrief:
        'Zastosuj mechanizmy zapobiegania pętlom OSPF przez VPN według RFC 4577 (`domain-id`, Down-Bit i External Route Tag) w lokalizacjach Cisco Catalyst SD-WAN z dwoma węzłami brzegowymi, aby zapobiec cyklicznemu powrotowi rozgłoszeń typów 3/5/7.',
      overview:
        'W **lokalizacji OSPF z dwoma Edge** Edge-1 redystrybuuje OMP (AD **251**) do OSPF (AD **110**). Ponieważ **110 wygrywa z 251**, Edge-2 uczy się zredystrybuowanego prefiksu Edge-1 z sieci LAN kampusu, nadpisuje swoją trasę OMP w RIB i próbuje rozgłosić ją z powrotem do OMP. Catalyst SD-WAN zapobiega temu, zapożyczając **reguły ochrony przed pętlami MPLS VPN PE/CE z RFC 4577**: bit **Down-Bit (DN)** w LSA typów 3/5/7, dopasowanie **`domain-id`** oraz **External Route Tags**.',
      keyConcepts: [
        {
          term: 'OSPF Down-Bit (DN-Bit)',
          detail:
            'Gdy Edge redystrybuuje prefiks OMP do OSPF z tym samym `domain-id`, ustawia bit **DN-bit (0x80)** w polu Options nagłówka LSA (Type 3 summary lub Type 5/7 external). Każdy inny SD-WAN Edge pełniący rolę ABR/ASBR dla tego VRF **ignoruje LSA z ustawionym DN-bit** podczas obliczeń SPF, automatycznie przerywając pętlę redystrybucji.'
        },
        {
          term: 'Zachowanie przy zgodnym `domain-id`',
          detail:
            'Każdy Edge w tej samej domenie OSPF kampusu powinien mieć identyczny `domain-id` (np. `10.10.0.1`). Jeśli `domain-id` jest zgodny, trasy międzyobszarowe mogą pojawiać się jako **O IA (Type 3)** zamiast `O E2`, zachowując wewnętrzną hierarchię routingu kampusu. Niezgodne wartości `domain-id` wymuszają zewnętrzne LSA Type 5.'
        },
        {
          term: 'External Route Tag (VPN Route Tag)',
          detail:
            'W przypadku zewnętrznych LSA Type 5/7 (zwłaszcza gdy między dwoma Edge znajduje się ABR spoza SD-WAN lub starszy przełącznik zeruje DN-bit) **External Route Tag** (`route-tag`, wywodzony z ASN BGP/OMP lub ustawiany ręcznie) stanowi drugi bezpiecznik. Oba węzły Edge odrzucają przychodzące LSA Type 5/7 niosące własny `domain-tag`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Martwa strefa DN-Bit na wieloskokowych / nie-PE ABR',
          detail:
            'Jeśli przełącznik kampusowy między Edge-1 a Edge-2 działa na starszej wersji IOS lub jako **router nieświadomy VRF**, może zignorować DN-bit podczas własnego wyliczania ścieżki, kierując ruch do niewłaściwego Edge. Zweryfikuj, czy każdy przełącznik tranzytowy rozumie preferencje metryk Type 5/7 i reguły znaczników.'
        },
        {
          title: 'Interakcja Area 0 kontra Stub/NSSA',
          detail:
            'DN-bit działa na LSA Type 3, Type 5 i Type 7. Jednak podczas translacji LSA Type 7 do Type 5 na NSSA ABR potwierdź, że **zewnętrzny znacznik** jest zachowywany, aby sąsiedni SD-WAN Edge rozpoznał i odrzucił odbite LSA.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie używaj nieostrożnie `capability vrf-lite` na SD-WAN Edge — jego włączenie **wyłącza kontrole pętli DN-bit i domain-tag**! Konfiguruj `capability vrf-lite` wyłącznie na podległych przełącznikach spoza SD-WAN, jeśli muszą akceptować LSA z DN-bit od Edge.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz `show ip ospf <pid> database` przed zmianą `domain-id` lub `domain-tag`. Jeśli uprawnione trasy wewnątrzkampusowe znikną z RIB sąsiedniego Edge, natychmiast sprawdź pola LSA Options/Tag i wycofaj zmianę szablonu.'
        }
      ],
      cliTitles: [
        'Ochrona przed pętlami OSPF przez domain-id i External Tag (Simulated evidence)',
        'Inspekcja DN-Bit i External Tag w LSDB OSPF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf 10 database external 10.50.10.0` pokazuje `External Route Tag: 65510` i ustawiony Down-Bit. Na Edge-2 trasa pozostaje pozyskana z **OMP (AD 251)** zamiast przełączyć się na lokalny OSPF (AD 110).',
      troubleshooting: [
        {
          symptom: 'Podległy przełącznik kampusowy VRF-Lite widzi LSA w swojej bazie LSDB, ale odmawia instalacji go w RIB',
          causes: [
            'Podległy przełącznik uruchamia OSPF w VRF i widzi **DN-bit** ustawiony przez SD-WAN Edge, uznając to za pętlę.'
          ],
          resolution: [
            'Na podległym przełączniku VRF-Lite (NIE na SD-WAN Edge!) skonfiguruj `capability vrf-lite` wewnątrz jego procesu VRF `router ospf`, aby ignorował kontrole DN-bit.'
          ]
        },
        {
          symptom: 'Prefiks oddziału oscyluje między OMP (251) a OSPF (110) w koncentratorze z dwoma Edge',
          causes: [
            'Na samym SD-WAN Edge przypadkowo włączono `capability vrf-lite`, omijając ochronę DN-bit.',
            'Niezgodny `domain-tag` między Edge-1 a Edge-2 lub brakujący filtr znacznika w `advertise ospf external`.'
          ],
          resolution: [
            'Natychmiast usuń `capability vrf-lite` z obu SD-WAN Edge.',
            'Wyrównaj identyczne `domain-id` i `domain-tag` na obu Edge oraz zweryfikuj w `show ip ospf 10 database external`, że znacznik jest zachowany.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Audyt rozmieszczenia DN-Bit, domain-id i capability vrf-lite',
        objectives: [
          'Zweryfikować flagi LSA według RFC 4577 w symulowanym wyniku OSPF dla dwóch Edge',
          'Usunąć czarną dziurę na podległym VRF-Lite bez łamania ochrony przed pętlami na Edge'
        ],
        steps: [
          'Prześledź prefiks OMP `10.50.10.0/24` wstrzyknięty przez Edge-1 do OSPF VRF 10 w kierunku przełącznika rdzenia VRF-Lite oraz Edge-2.',
          'Wyjaśnij, dlaczego Edge-2 odrzuca LSA, a przełącznik VRF-Lite błędnie również go odrzuca, dopóki na przełączniku nie doda się `capability vrf-lite`.',
          'Opisz procedurę wycofania na wypadek omyłkowego wklejenia `capability vrf-lite` na Edge-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Czym jest OSPF Down-Bit (DN-bit) i dlaczego ma kluczowe znaczenie w lokalizacjach SD-WAN z dwoma węzłami brzegowymi?',
          a: 'B1-B2: Jest to flaga informująca drugi router SD-WAN, aby nie importował ponownie trasy pochodzącej już z SD-WAN. Szczegóły Senior: Zgodnie z RFC 4577, gdy Edge redystrybuuje OMP do OSPF, ustawia DN-bit w LSA Type 3/5/7. Sąsiedni Edge odbierający ten LSA przez sieć LAN ignoruje go w obliczeniach SPF, nie pozwalając, by AD 110 nadpisało OMP AD 251 i zawróciło do overlay.'
        },
        {
          q: 'Kiedy zasadne jest skonfigurowanie `capability vrf-lite` i na którym dokładnie urządzeniu?',
          a: 'B1-B2: Wyłącznie na zwykłym przełączniku LAN korzystającym z VRF, który błędnie odrzuca trasy SD-WAN — nigdy na samym WAN Edge. Szczegóły Senior: Włączenie `capability vrf-lite` na przełączniku rdzenia VRF-Lite niebędącym PE wyłącza kontrolę DN-bit, umożliwiając instalację uprawnionych tras z SD-WAN Edge. Włączenie tej opcji na SD-WAN Edge wyłącza ochronę przed pętlami między dwoma Edge.'
        },
        {
          q: 'Jaką rolę odgrywa `domain-id` przy integracji OSPF na dwóch SD-WAN Edge?',
          a: 'B1-B2: Oznacza oba węzły Edge jako należące do tej samej grupy OSPF. Szczegóły Senior: Zgodny `domain-id` pozwala traktować trasy zredystrybuowane z tej samej domeny OSPF jako międzyobszarowe (`O IA`, Type 3) zamiast zewnętrznych (`O E1/E2`, Type 5), utrzymując przewidywalny priorytet typów tras OSPF i czystą semantykę RFC 4577.'
        },
        {
          q: 'Dlaczego warto utrzymywać skonfigurowany `domain-tag`, nawet gdy DN-bit jest już aktywny?',
          a: 'B1-B2: Jako zapasową kontrolę bezpieczeństwa na wypadek, gdyby inny router zmodyfikował lub zignorował DN-bit. Szczegóły Senior: Niektóre starsze routery lub translacje NSSA Type-7 do Type-5 wymagają jawnych zewnętrznych znaczników tras do niezawodnego rozpoznawania LSA pochodzących z VPN. Połączenie DN-bit + `domain-tag` zapewnia warstwową ochronę przed pętlami na dwóch Edge.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-rt-dual-edge-dc-ha
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-dual-edge-dc-ha',
    {
      title: 'Взаємний перерозподіл на двох вузлах периметра ЦОД чи концентратора — симетрія Active/Active і Active/Standby',
      designBrief:
        'Спроєктуйте симетричну маршрутизацію вхідного й вихідного трафіку через концентратори та ЦОД SD-WAN із двома граничними вузлами. Порівняйте Active/Active ECMP із передбачуваним перемиканням Active/Standby, щоб усунути відкидання пакетів через відсутність стану на міжмережевому екрані.',
      overview:
        'Промислові центри обробки даних розгортають щонайменше **два маршрутизатори WAN Edge** для резервування шасі, операторів і вікон обслуговування. Головний архітектурний вибір — **Active/Active** (балансування ECMP через обидва концентратори) проти **Active/Standby** (детермінований вибір одного основного концентратора). Щоразу, коли всередині LAN ЦОД між SD-WAN Edge і серверами стоїть **міжмережевий екран із відстеженням стану (stateful firewall)**, **симетрія шляхів** є обов’язковою — асиметричний зворотний трафік спричиняє відкидання стану TCP і непомітне зависання застосунків.',
      keyConcepts: [
        {
          term: 'Симетрія вихідного трафіку (Філії -> ЦОД)',
          detail:
            'Керується через **OMP TLOC preference** (вищий перемагає, типово 0) або **route preference** (вищий перемагає). У схемі Active/Standby встановіть для DC-Edge-1 TLOC preference `200`, а для DC-Edge-2 — `100`, щоб кожна філія детерміновано передавала трафік на DC-Edge-1.'
        },
        {
          term: 'Симетрія вхідного трафіку (ЦОД -> Філії)',
          detail:
            'Керується через **BGP `local-preference` / `MED` / `AS_PATH` prepend** на боці сервісів або **початкову метрику OSPF E1/E2**. Щоб відповідати вихідному пріоритету DC-Edge-1, DC-Edge-1 повинен анонсувати префікси філій із нижчим MED (або вищим `local-pref` на ядрі ЦОД), ніж DC-Edge-2.'
        },
        {
          term: 'Обмеження Active/Active і Stateful Firewall',
          detail:
            'Active/Active подвоює сукупну пропускну здатність і зменшує радіус відмови вдвічі, **але коректно працює лише тоді**, коли: (а) міжмережевий екран ЦОД працює в кластері з синхронізованим станом active/active або в ізольованому обході VRF, або (б) обидва Edge спрямовують трафік через єдиний VIP/кластер балансувальника навантаження з узгодженою синхронізацією сесій.'
        }
      ],
      architectureDetails: [
        {
          title: 'TLOC Extension проти двох незалежних WAN',
          detail:
            'Використання **TLOC Extension** між Edge-1 і Edge-2 дозволяє кожному маршрутизатору використовувати фізичний канал WAN сусіда (підвищуючи доступність каналів), але потребує ретельного розрахунку MTU та окремого обліку пропускної здатності підінтерфейсів, щоб перемикання лінка не перевантажило перехресне з’єднання.'
        },
        {
          title: 'Плавне відведення трафіку під час обслуговування',
          detail:
            'Для безперебійного оновлення DC-Edge-1 у парі Active/Standby спершу знизьте його OMP TLOC preference **та** збільште його BGP `AS_PATH` prepend / початкову метрику OSPF. Дочекайтеся зниження лічильників трафіку майже до нуля перед перезавантаженням шасі.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не змінюйте лише пріоритет OMP (вихідний) без одночасної зміни пріоритету BGP/OSPF ядра ЦОД (вхідного). Напівналаштоване перемикання миттєво створює асиметричне пересилання крізь stateful-міжмережеві екрани.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевіряйте відмовостійкість симетрично, вимикаючи інтерфейс LAN/BGP (а не лише WAN) на DC-Edge-1 у запланованому вікні. Виміряйте час збіжності (<1 с із BFD) і тримайте збережені версії route-map/політики OMP для миттєвого повернення.'
        }
      ],
      cliTitles: [
        'Налаштування симетрії DC-Edge-1 Primary та DC-Edge-2 Standby (Simulated evidence)',
        'Перевірка вибору шляху Active/Standby на двох Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На філіях `show sdwan omp routes` обирає DC-Edge-1 зі статусом `C,I,R` (інстальований/розв’язаний) через вищий TLOC preference `200`; на ядрі ЦОД префікс `10.50.10.0/24` обирає DC-Edge-1 через нижчий MED `50`, підтверджуючи симетричний прямий і зворотний шляхи.',
      troubleshooting: [
        {
          symptom: 'TCP-з’єднання встановлюються на мить і зависають після переходу з одного Edge в ЦОД на пару Edge',
          causes: [
            'Прямий шлях іде через DC-Edge-1 (вищий OMP pref), а зворотний — через DC-Edge-2 (рівний або нижчий BGP MED / вартість OSPF).',
            'Stateful-міжмережевий екран ЦОД відкидає зворотні SYN-ACK або ACK, оскільки не бачив початкового SYN.'
          ],
          resolution: [
            'Перевірте обидва напрямки: `show sdwan omp routes` на філії ТА `show ip route vrf 10` на серверному шлюзі ЦОД.',
            'Узгодьте пріоритет OMP із сервісним BGP MED/`local-pref` або метрикою OSPF, щоб обидва напрямки використовували той самий основний Edge.'
          ]
        },
        {
          symptom: 'DC-Edge-1 перемикається лише частково при падінні свого лінка до ядра LAN',
          causes: [
            'Тунелі WAN залишаються UP, тож філії продовжують надсилати трафік на DC-Edge-1, доки маршрут OMP не буде відкликаний після тайм-ауту сусідства BGP/OSPF.'
          ],
          resolution: [
            'Увімкніть BFD на сусідстві BGP/OSPF з боку сервісів (наприклад, 100–300 мс × 3), щоб відкликання маршруту відбувалося швидше за секунду.',
            'Переконайтеся, що `omp advertise` негайно відкликає префікс ЦОД при падінні сусіда на боці сервісів.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симетрія ЦОД із двома Edge і процедура планового виведення з експлуатації',
        objectives: [
          'Узгодити вихідний пріоритет OMP із вхідними метриками BGP MED/OSPF',
          'Скласти чеклист безперебійного відведення трафіку й оновлення для пари Edge у ЦОД'
        ],
        steps: [
          'Складіть таблицю для ЦОД із двома Edge, вказавши TLOC Color, TLOC Preference, BGP `local-pref`, MED і `AS_PATH` prepend для Edge-1 і Edge-2.',
          'Змоделюйте відмову LAN-лінка DC-Edge-1 і підтвердьте, що обидва напрямки сходяться на DC-Edge-2 без асиметрії.',
          'Напишіть 5-крокову процедуру планового відведення трафіку та перевірки відкату після оновлення.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому проєкт Active/Active для концентратора з двома Edge часто дає збій, коли за Edge стоїть stateful-міжмережевий екран?',
          a: 'B1-B2: Тому що трафік може зайти через один маршрутизатор/міжмережевий екран і спробувати повернутися через інший, що руйнує сесію. Деталі Senior: Без синхронізованих таблиць сесій міжмережевих екранів або симетричної прив’язки за хешем асиметричні потоки не проходять інспекцію стану TCP. Схема Active/Standby зі збіжними OMP preference + BGP MED/local-pref гарантує детерміновану симетрію.'
        },
        {
          q: 'Які два параметри завжди потрібно змінювати разом, щоб чисто відвести трафік від DC-Edge-1?',
          a: 'B1-B2: І пріоритет з боку SD-WAN, і пріоритет у локальній мережі ЦОД. Деталі Senior: Зниження OMP TLOC/route preference відводить трафік від філій до ЦОД; підвищення BGP MED / `AS_PATH` prepend (або метрики OSPF) відводить зворотний трафік від ЦОД до філій. Зміна лише одного з них створює тимчасовий асиметричний збій.'
        },
        {
          q: 'Яка операційна цінність параметра `send-path-limit` на vSmart і концентраторах із двома Edge?',
          a: 'B1-B2: Він визначає, скільки резервних шляхів анонсується, щоб перемикання при збої відбувалося швидко. Деталі Senior: Типово vSmart анонсує до 4 рівних/резервних шляхів (`send-path-limit 4`). Якщо ЦОД має >4 активних TLOC на 2–3 концентраторах, збільшення цього ліміту гарантує, що філії заздалегідь інсталюють резервні шляхи у FIB для субсекундного перемикання.'
        },
        {
          q: 'Як виконати планове оновлення концентратора з двома Edge без жодної розірваної TCP-сесії?',
          a: 'B1-B2: Спершу плавно переведіть трафік на справний концентратор, зачекайте, а потім оновлюйте. Деталі Senior: Застосуйте заздалегідь підготовлену політику відведення (нижчий OMP pref, вищий BGP MED/prepend) на Edge-1, переконайтеся, що лічильники інтерфейсів впали до фонового службового трафіку, оновіть IOS-XE, відновіть політики та перевірте симетричне повернення перед відведенням Edge-2.'
        }
      ]
    },
    {
      title: 'Wzajemna redystrybucja na dwóch węzłach brzegowych DC lub koncentratora — symetria Active/Active i Active/Standby',
      designBrief:
        'Zaprojektuj symetryczny routing ruchu przychodzącego i wychodzącego przez koncentratory i DC SD-WAN z dwoma węzłami brzegowymi. Porównaj Active/Active ECMP z przewidywalnym przełączaniem Active/Standby, aby usunąć odrzucanie pakietów z powodu braku stanu na zaporze.',
      overview:
        'Produkcyjne centra danych wdrażają co najmniej **dwa routery WAN Edge** dla redundancji obudowy, operatorów i prac serwisowych. Kluczowy wybór architektoniczny to **Active/Active** (równoważenie ECMP przez oba koncentratory) kontra **Active/Standby** (deterministyczna preferencja jednego koncentratora). Zawsze gdy wewnątrz sieci LAN DC między SD-WAN Edge a serwerami stoi **zapora stanowa (stateful firewall)**, **symetria ścieżek** jest obowiązkowa — asymetryczny ruch powrotny wywołuje odrzucanie sesji TCP i ciche zawieszanie aplikacji.',
      keyConcepts: [
        {
          term: 'Symetria ruchu wychodzącego (Oddziały -> DC)',
          detail:
            'Kontrolowana przez **OMP TLOC preference** (wyższy wygrywa, domyślnie 0) lub **route preference** (wyższy wygrywa). W trybie Active/Standby ustaw dla DC-Edge-1 TLOC preference `200`, a dla DC-Edge-2 `100`, aby każdy oddział deterministycznie kierował ruch do DC-Edge-1.'
        },
        {
          term: 'Symetria ruchu przychodzącego (DC -> Oddziały)',
          detail:
            'Kontrolowana przez **BGP `local-preference` / `MED` / `AS_PATH` prepend** po stronie usług albo **metrykę początkową OSPF E1/E2**. Aby dopasować się do preferencji wychodzącej DC-Edge-1, DC-Edge-1 musi rozgłaszać prefiksy oddziałów z niższym MED (lub wyższym `local-pref` na rdzeniu DC) niż DC-Edge-2.'
        },
        {
          term: 'Ograniczenie Active/Active i Stateful Firewall',
          detail:
            'Active/Active podwaja łączną przepustowość i zmniejsza o połowę promień awarii, **ale działa czysto tylko wtedy**, gdy: (a) zapora DC pracuje w zsynchronizowanym klastrze active/active lub izolowanym obejściu VRF, albo (b) oba Edge kierują ruch przez wspólny klaster VIP/load-balancera ze spójną synchronizacją sesji.'
        }
      ],
      architectureDetails: [
        {
          title: 'TLOC Extension kontra dwa niezależne łącza WAN',
          detail:
            'Zastosowanie **TLOC Extension** między Edge-1 i Edge-2 pozwala każdemu routerowi korzystać z fizycznego łącza WAN sąsiada (zwiększając dostępność łączy), lecz wymaga precyzyjnego doboru MTU oraz osobnego rozliczania pasma podinterfejsów, aby przełączenie łącza nie wysyciło połączenia międzysystemowego.'
        },
        {
          title: 'Płynne opróżnianie ruchu podczas prac serwisowych',
          detail:
            'Aby bezprzerwowo zaktualizować DC-Edge-1 w parze Active/Standby, najpierw obniż jego OMP TLOC preference **oraz** zwiększ jego BGP `AS_PATH` prepend / metrykę początkową OSPF. Poczekaj, aż liczniki ruchu spadną niemal do zera, zanim zrestartujesz obudowę.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zmieniaj wyłącznie preferencji OMP (ruch wychodzący) bez jednoczesnej zmiany preferencji BGP/OSPF rdzenia DC (ruch przychodzący). Połowicznie dostrojone przełączenie natychmiast tworzy asymetryczne przekazywanie przez zapory stanowe.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Testuj przełączanie awaryjne symetrycznie, wyłączając interfejs LAN/BGP (nie tylko WAN) na DC-Edge-1 w zaplanowanym oknie. Zmierz zbieżność (<1 s z BFD) i zachowaj zapisane wersje map routingu/polityki OMP do natychmiastowego przywrócenia.'
        }
      ],
      cliTitles: [
        'Strojenie symetrii DC-Edge-1 Primary i DC-Edge-2 Standby (Simulated evidence)',
        'Weryfikacja wyboru ścieżki Active/Standby na dwóch Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): W oddziałach `show sdwan omp routes` wybiera DC-Edge-1 jako `C,I,R` (zainstalowana/rozwiązana) dzięki wyższemu TLOC preference `200`; na rdzeniu DC trasa `10.50.10.0/24` wybiera DC-Edge-1 dzięki niższemu MED `50`, potwierdzając symetrię ścieżki tam i z powrotem.',
      troubleshooting: [
        {
          symptom: 'Połączenia TCP zestawiają się na chwilę, a potem zamierają po przejściu z jednego Edge w DC na parę Edge',
          causes: [
            'Ścieżka tam używa DC-Edge-1 (wyższe OMP pref), a ścieżka powrotna używa DC-Edge-2 (równy lub niższy BGP MED / koszt OSPF).',
            'Stanowa zapora DC odrzuca powrotne pakiety SYN-ACK lub ACK, ponieważ nie widziała pierwotnego SYN.'
          ],
          resolution: [
            'Sprawdź oba kierunki: `show sdwan omp routes` w oddziale ORAZ `show ip route vrf 10` na bramie serwerów DC.',
            'Wyrównaj preferencję OMP z usługowym BGP MED/`local-pref` lub metryką OSPF, aby oba kierunki korzystały z tego samego głównego Edge.'
          ]
        },
        {
          symptom: 'DC-Edge-1 przełącza się tylko częściowo po awarii swojego łącza do rdzenia LAN',
          causes: [
            'Tunele WAN pozostają UP, więc oddziały nadal wysyłają ruch do DC-Edge-1, ponieważ trasa OMP zostaje wycofana dopiero po wygaśnięciu sąsiedztwa BGP/OSPF.'
          ],
          resolution: [
            'Włącz BFD na sąsiedztwie BGP/OSPF po stronie usług (np. 100–300 ms × 3), aby wycofanie trasy następowało poniżej sekundy.',
            'Zweryfikuj, że `omp advertise` natychmiast wycofuje prefiks DC po utracie sąsiada po stronie usług.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Symetria DC z dwoma Edge i procedura płynnego opróżniania przed serwisem',
        objectives: [
          'Zestroić wychodzącą preferencję OMP z przychodzącymi metrykami BGP MED/OSPF',
          'Opracować listę kontrolną bezprzerwowego przełączania i aktualizacji dla pary Edge w DC'
        ],
        steps: [
          'Zbuduj tabelę dla DC z dwoma Edge określającą TLOC Color, TLOC Preference, BGP `local-pref`, MED oraz `AS_PATH` prepend dla Edge-1 i Edge-2.',
          'Zasymuluj awarię łącza LAN na DC-Edge-1 i potwierdź, że oba kierunki zbiegają na DC-Edge-2 bez asymetrii.',
          'Napisz 5-etapową procedurę opróżniania ruchu serwisowego oraz weryfikacji wycofania po aktualizacji.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego projekt Active/Active koncentratora z dwoma Edge często zawodzi, gdy za węzłami Edge stoi zapora stanowa?',
          a: 'B1-B2: Ponieważ ruch może wejść przez jeden router/zaporę i próbować wrócić przez drugi, co zrywa sesję. Szczegóły Senior: Bez zsynchronizowanych tablic sesji zapór lub symetrycznego przypinania po hashu asymetryczne przepływy nie przechodzą inspekcji stanu TCP. Tryb Active/Standby ze zgodnym OMP preference + BGP MED/local-pref gwarantuje deterministyczną symetrię.'
        },
        {
          q: 'Które dwa parametry należy zawsze zmieniać jednocześnie, aby czysto odprowadzić ruch z DC-Edge-1?',
          a: 'B1-B2: Zarówno preferencję po stronie SD-WAN, jak i preferencję w lokalnej sieci DC. Szczegóły Senior: Obniżenie OMP TLOC/route preference przekierowuje ruch z oddziałów do DC; podniesienie BGP MED / `AS_PATH` prepend (lub metryki OSPF) przekierowuje ruch powrotny z DC do oddziałów. Zmiana tylko jednej strony wywołuje chwilową awarię asymetryczną.'
        },
        {
          q: 'Jaka jest wartość operacyjna parametru `send-path-limit` na vSmart i koncentratorach z dwoma Edge?',
          a: 'B1-B2: Określa on, ile ścieżek zapasowych jest rozgłaszanych, aby przełączenie awaryjne było szybkie. Szczegóły Senior: Domyślnie vSmart rozgłasza do 4 ścieżek równorzędnych/zapasowych (`send-path-limit 4`). Jeśli DC ma >4 aktywne TLOC w 2–3 koncentratorach, zwiększenie tego limitu sprawia, że oddziały z góry instalują ścieżki zapasowe w FIB dla przełączenia poniżej sekundy.'
        },
        {
          q: 'Jak przeprowadzić aktualizację serwisową koncentratora z dwoma Edge bez zerwania ani jednej sesji TCP?',
          a: 'B1-B2: Najpierw płynnie przenieś ruch na sprawny koncentrator, odczekaj, a potem aktualizuj. Szczegóły Senior: Zastosuj przygotowaną wcześniej politykę opróżniania (niższe OMP pref, wyższe BGP MED/prepend) na Edge-1, sprawdź, czy liczniki interfejsów spadły do bazowego ruchu sterującego, zaktualizuj IOS-XE, przywróć polityki i zweryfikuj symetryczny powrót przed opróżnieniem Edge-2.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-rt-static-tracking-sla
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-static-tracking-sla',
    {
      title: 'Статичні маршрути, відстеження об’єктів IP SLA й аварійне перемикання в сервісних VPN',
      designBrief:
        'Замініть неконтрольовані статичні маршрути в сервісних VPN SD-WAN відстеженням об’єктів через IP SLA і плаваючими резервними статичними маршрутами, щоб уникнути непомітної втрати трафіку при відмові наступного міжмережевого екрана чи ISP.',
      overview:
        'Навіть у зрілих середовищах BGP/OSPF сервісні VPN досі використовують **статичні маршрути** для міжмережевих екранів наступного кроку, застарілих пристроїв або шлюзів DIA. Звичайний статичний маршрут залишається інстальованим у RIB доти, доки **вихідний інтерфейс Ethernet перебуває у стані up/up** — перетворюючи трафік на «чорну діру», якщо нижчий міжмережевий екран зависає або втрачає свого провайдера ISP. Поєднання статичних маршрутів із **зондами IP SLA ICMP-echo + об’єктами Track** автоматично видаляє несправний маршрут як із локальної RIB, так і з **OMP**.',
      keyConcepts: [
        {
          term: 'Неконтрольований статичний маршрут проти відстежуваного статичного маршруту',
          detail:
            'Додавання `track <num>` до `ip route vrf 10 ...` прив’язує інсталяцію маршруту до стану **Up/Down** зонда IP SLA. Коли відстежувана ціль перестає відповідати понад тайм-аут/поріг, маршрут негайно видаляється з RIB і **відкликається з OMP**, переводячи трафік на плаваючий статичний маршрут (вища AD, наприклад 250) або сусідній Edge.'
        },
        {
          term: 'Демпферування Delay Up / Down',
          detail:
            'Налаштовуйте `delay down <sec> up <sec>` (наприклад, `down 3 up 15`) на об’єкті `track`, щоб короткочасна втрата пакетів не спричиняла постійних коливань оновлень OMP по всій фабриці SD-WAN. Швидке виявлення падіння разом із повільнішим поверненням захищає стабільність.'
        },
        {
          term: 'Відкликання з OMP і `advertise static`',
          detail:
            'У секції `sdwan omp address-family ipv4 vrf 10` команда `advertise static` автоматично анонсує **лише активні статичні маршрути**, наявні в RIB. Щойно об’єкт відстеження переходить у стан `Down`, OMP відкликає префікс через vSmart.'
        }
      ],
      architectureDetails: [
        {
          title: 'Прив’язка інтерфейсу джерела',
          detail:
            'Завжди прив’язуйте зонди `ip sla` до точного **сервісного VPN VRF** та вихідного інтерфейсу (`vrf 10`, `source-interface ...`). Ніколи не перевіряйте ціль, доступну лише через сам плаваючий резервний маршрут, інакше об’єкт track буде нескінченно коливатися (рекурсивна осциляція).'
        },
        {
          title: 'Вибір AD для плаваючого статичного маршруту',
          detail:
            'Задавайте основним відстежуваним статичним маршрутам AD `1` (або `10`), а резервним плаваючим статичним маршрутам — AD `200` (краще за OMP AD `251` лише тоді, коли потрібен локальний резерв, або `252`, якщо ви віддаєте перевагу переходу на віддалений концентратор OMP замість деградованого локального пристрою).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Переконайтеся, що віддалена ціль зондування дозволяє ICMP echo з сервісної IP-адреси Edge і не обмежується за швидкістю через CoPP чи DoS-політики міжмережевого екрана — хибні втрати ICMP призведуть до видалення справного робочого маршруту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед прив’язкою `track <num>` до робочого статичного маршруту протестуйте зонд `ip sla` окремо (`show ip sla statistics`) протягом 5–10 хвилин, щоб підтвердити 100% досяжність. Приберіть `track <num>`, щоб миттєво повернутися до звичайного статичного запису, якщо зонд поводиться нестабільно.'
        }
      ],
      cliTitles: [
        'Відстежуваний статичний маршрут із плаваючим резервом у сервісному VPN 10 (Simulated evidence)',
        'Перевірка IP SLA та об’єкта Track (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show track 10` звітує `Reachability is Up`; `show ip route vrf 10 0.0.0.0` інсталює наступний крок `10.10.200.1` (AD 1). Коли `10.10.200.1` припиняє відповідати, track 10 переходить у `Down` через 3 с, і трафік перемикається на `10.10.200.254` (AD 200).',
      troubleshooting: [
        {
          symptom: 'Об’єкт Track осцилює Up -> Down -> Up кожні 15–20 секунд (коливання маршруту)',
          causes: [
            'Ціль зондування досягається через той самий маршрут, який відстежується (рекурсивна петля).',
            'Обмеження швидкості ICMP на нижчому міжмережевому екрані періодично відкидає зонди SLA.'
          ],
          resolution: [
            'Закріпіть хостовий маршрут `/32` або безпосередньо підключену ціль зондування, яка ніколи не залежить від відстежуваного типового/підсумкового маршруту.',
            'Збільште `frequency`/`timeout` або додайте `delay down 10 up 30` і перевірте дозвіл ICMP у CoPP міжмережевого екрана.'
          ]
        },
        {
          symptom: 'Відстежуваний статичний маршрут відмовляє локально, але віддалені філії не отримують резервний типовий маршрут',
          causes: [
            'Відсутня команда `advertise static` у секції `sdwan omp address-family ipv4 vrf 10`.',
            'Політика OMP відфільтровує `0.0.0.0/0` або резервний статичний маршрут з AD 200 перекривається іншим маршрутом.'
          ],
          resolution: [
            'Перевірте `show sdwan omp routes vpn 10 0.0.0.0/0` після вимкнення основної цілі зондування.',
            'Переконайтеся, що централізована політика керування дозволяє анонсування типового маршруту з резервного Edge.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Стабільний типовий маршрут із відстеженням IP SLA у VPN 10',
        objectives: [
          'Налаштувати IP SLA, `track` і плаваючі статичні маршрути у VRF 10',
          'Перевірити таймери демпферування та поведінку відкликання з OMP'
        ],
        steps: [
          'Напишіть конфігурацію IP SLA + `track`, що вказує на основний міжмережевий екран `10.10.200.1` із резервом `10.10.200.254` (AD 200).',
          'Переконайтеся, що ціль зондування не може проходити рекурсивно через плаваючий резервний шлях.',
          'Простежте очікуваний стан `show track 10`, `show ip route vrf 10 0.0.0.0` та `show sdwan omp routes` на t=0 с, t=5 с і t=25 с після змодельованого збою.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому звичайний статичний маршрут ризикований для спрямування сервісного VPN на нижчий міжмережевий екран?',
          a: 'B1-B2: Маршрутизатор продовжує надсилати трафік на несправний міжмережевий екран, доки кабель підключено. Деталі Senior: Інтерфейси Ethernet залишаються у стані `up/up`, навіть якщо програмне забезпечення міжмережевого екрана зависло або він втратив свого провайдера ISP. Без відстеження IP SLA статичний маршрут залишається активним у RIB та OMP, створюючи непомітну «чорну діру».'
        },
        {
          q: 'Що спричиняє рекурсивне коливання об’єкта track і як йому запобігти?',
          a: 'B1-B2: Перевірка справності випадково проходить резервним шляхом і помилково вважає, що основний шлях відновився. Деталі Senior: Завжди зондуйте безпосередньо підключений next-hop або хост, досяжний виключно через основний інтерфейс. Використання `source-interface` та уникнення перекритих типових маршрутів розриває цикл зворотного зв’язку.'
        },
        {
          q: 'Навіщо налаштовувати асиметричні таймери `delay down` і `delay up` на об’єкті track?',
          a: 'B1-B2: Потрібно швидко реагувати на збій, але почекати впевненості у стабільності перед поверненням назад. Деталі Senior: `delay down 3 up 15` (або більше) мінімізує час простою при реальних відмовах і водночас не дає нестабільному каналу спричиняти повторні коливання OMP та скидання TCP у всіх філіях.'
        },
        {
          q: 'Як вибір AD 200 проти AD 252 для плаваючого статичного маршруту змінює поведінку перемикання в SD-WAN?',
          a: 'B1-B2: Це визначає, чи маршрутизатор спершу обере свій локальний резерв, чи інший концентратор SD-WAN. Деталі Senior: Маршрути OMP мають AD 251. Плаваючий статичний маршрут з AD 200 перемагає OMP (віддаючи перевагу локальному виходу з майданчика), тоді як AD 252 поступається OMP (віддаючи перевагу справному віддаленому концентратору замість деградованого локального резерву).'
        }
      ]
    },
    {
      title: 'Trasy statyczne, śledzenie obiektów IP SLA i przełączanie awaryjne w usługowych VPN',
      designBrief:
        'Zastąp niemonitorowane trasy statyczne w usługowych VPN SD-WAN śledzeniem obiektów przez IP SLA i pływającymi zapasowymi trasami statycznymi, aby uniknąć niezauważalnej utraty ruchu przy awarii dalszej zapory lub ISP.',
      overview:
        'Nawet w dojrzałych środowiskach BGP/OSPF usługowe VPN wciąż wykorzystują **trasy statyczne** dla zapór kolejnego przeskoku, starszych urządzeń lub bram DIA. Zwykła trasa statyczna pozostaje zainstalowana w RIB tak długo, jak długo **wyjściowy interfejs Ethernet jest w stanie up/up** — tworząc czarną dziurę, jeśli dalsza zapora się zawiesi lub utraci swojego ISP. Połączenie tras statycznych z **sondami IP SLA ICMP-echo + obiektami Track** automatycznie wycofuje uszkodzoną trasę zarówno z lokalnego RIB, jak i z **OMP**.',
      keyConcepts: [
        {
          term: 'Ślepa trasa statyczna kontra śledzona trasa statyczna',
          detail:
            'Dodanie `track <num>` do `ip route vrf 10 ...` wiąże instalację trasy ze stanem **Up/Down** sondy IP SLA. Gdy śledzony cel przestaje odpowiadać powyżej limitu czasu/progu, trasa zostaje natychmiast usunięta z RIB i **wycofana z OMP**, przełączając ruch na pływającą trasę statyczną (wyższe AD, np. 250) lub sąsiedni Edge.'
        },
        {
          term: 'Tłumienie Delay Up / Down',
          detail:
            'Skonfiguruj `delay down <sec> up <sec>` (np. `down 3 up 15`) na obiekcie `track`, aby chwilowa utrata pakietów nie wywoływała wahań aktualizacji OMP w całym fabricu SD-WAN. Szybka detekcja awarii z wolniejszym tłumieniem powrotu chroni stabilność.'
        },
        {
          term: 'Wycofanie z OMP i `advertise static`',
          detail:
            'W sekcji `sdwan omp address-family ipv4 vrf 10` polecenie `advertise static` automatycznie rozgłasza **wyłącznie aktywne trasy statyczne** obecne w RIB. W chwili przejścia obiektu track w stan `Down` OMP wycofuje prefiks przez vSmart.'
        }
      ],
      architectureDetails: [
        {
          title: 'Powiązanie interfejsu źródłowego',
          detail:
            'Zawsze wiąż sondy `ip sla` z dokładnym **usługowym VPN VRF** i interfejsem źródłowym (`vrf 10`, `source-interface ...`). Nigdy nie sonduj celu osiągalnego wyłącznie przez samą pływającą trasę zapasową, inaczej obiekt track będzie oscylował bez końca (oscylacja rekurencyjna).'
        },
        {
          title: 'Dobór AD pływającej trasy statycznej',
          detail:
            'Ustaw główne śledzone trasy statyczne na AD `1` (lub `10`), a zapasowe pływające trasy statyczne na AD `200` (wygrywa z OMP AD `251` tylko wtedy, gdy chcesz lokalnego zapasu, albo `252`, jeśli wolisz zapas przez zdalny sprawny koncentrator OMP zamiast zdegradowanego lokalnego urządzenia).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Upewnij się, że zdalny cel sondy dopuszcza ICMP echo z usługowego IP węzła Edge i nie podlega limitowaniu przepustowości przez CoPP ani polityki DoS zapory — fałszywe utraty ICMP wycofają zdrową trasę produkcyjną.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed przypięciem `track <num>` do produkcyjnej trasy statycznej przetestuj samą sondę `ip sla` (`show ip sla statistics`) przez 5–10 minut, aby potwierdzić 100% osiągalności. Usuń `track <num>`, aby natychmiast wrócić do zwykłego wpisu statycznego w razie niestabilności sondy.'
        }
      ],
      cliTitles: [
        'Śledzona trasa statyczna z pływającym zapasem w usługowym VPN 10 (Simulated evidence)',
        'Weryfikacja IP SLA i obiektu Track (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show track 10` raportuje `Reachability is Up`; `show ip route vrf 10 0.0.0.0` instaluje następny przeskok `10.10.200.1` (AD 1). Gdy `10.10.200.1` przestaje odpowiadać, track 10 przechodzi w `Down` po 3 s, a ruch przenosi się na `10.10.200.254` (AD 200).',
      troubleshooting: [
        {
          symptom: 'Obiekt Track oscyluje Up -> Down -> Up co 15–20 sekund (wahania trasy)',
          causes: [
            'Cel sondy jest osiągalny przez dokładnie tę samą trasę, która jest śledzona (pętla rekurencyjna).',
            'Limitowanie ICMP na dalszej zaporze odrzuca co jakiś czas sondy SLA.'
          ],
          resolution: [
            'Przypnij trasę hosta `/32` lub bezpośrednio podłączony cel sondy, który nigdy nie zależy od śledzonej trasy domyślnej/sumarycznej.',
            'Złagodź `frequency`/`timeout` lub dodaj `delay down 10 up 30` i sprawdź zezwolenie na ICMP w CoPP zapory.'
          ]
        },
        {
          symptom: 'Śledzona trasa statyczna zawodzi lokalnie, ale zdalne oddziały nigdy nie otrzymują zapasowej trasy domyślnej',
          causes: [
            'Brak polecenia `advertise static` w `sdwan omp address-family ipv4 vrf 10`.',
            'Polityka OMP odfiltrowuje `0.0.0.0/0` lub zapasowa trasa statyczna z AD 200 przegrywa z inną trasą.'
          ],
          resolution: [
            'Sprawdź `show sdwan omp routes vpn 10 0.0.0.0/0` po wyłączeniu głównego celu sondy.',
            'Potwierdź, że centralna polityka sterowania dopuszcza rozgłaszanie trasy domyślnej z zapasowego Edge.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Odporna na wahania trasa domyślna śledzona przez IP SLA w VPN 10',
        objectives: [
          'Skonfigurować IP SLA, `track` i pływające trasy statyczne w VRF 10',
          'Zweryfikować timery tłumienia oraz zachowanie wycofania z OMP'
        ],
        steps: [
          'Napisz konfigurację IP SLA + `track` wskazującą na główną zaporę `10.10.200.1` z zapasem `10.10.200.254` (AD 200).',
          'Zweryfikuj, że cel sondy nie może być osiągany rekurencyjnie przez pływającą ścieżkę zapasową.',
          'Prześledź oczekiwany stan `show track 10`, `show ip route vrf 10 0.0.0.0` i `show sdwan omp routes` w chwilach t=0 s, t=5 s i t=25 s po symulowanej awarii.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego zwykła trasa statyczna jest ryzykowna przy kierowaniu usługowego VPN do dalszej zapory?',
          a: 'B1-B2: Router nadal wysyła ruch do uszkodzonej zapory tak długo, jak długo kabel jest podłączony. Szczegóły Senior: Interfejsy Ethernet pozostają w stanie `up/up`, nawet jeśli oprogramowanie zapory się zawiesi lub utraci swojego ISP. Bez śledzenia IP SLA trasa statyczna pozostaje aktywna w RIB i OMP, tworząc cichą czarną dziurę.'
        },
        {
          q: 'Co powoduje rekurencyjne wahania obiektu track i jak im zapobiegać?',
          a: 'B1-B2: Kontrola stanu przypadkowo przechodzi ścieżką zapasową i błędnie uznaje, że ścieżka główna wróciła do normy. Szczegóły Senior: Zawsze sonduj bezpośrednio podłączony next-hop lub host osiągalny wyłącznie przez interfejs główny. Użycie `source-interface` i unikanie nakładających się tras domyślnych przerywa cykl sprzężenia zwrotnego.'
        },
        {
          q: 'Dlaczego warto konfigurować asymetryczne timery `delay down` i `delay up` na obiekcie track?',
          a: 'B1-B2: Chcesz reagować szybko, gdy coś się psuje, ale odczekać z pewnością co do stabilności przed powrotem. Szczegóły Senior: `delay down 3 up 15` (lub dłużej) minimalizuje czas przestoju przy realnych awariach, a jednocześnie zapobiega sytuacji, w której niestabilne łącze nadrzędne wywołuje wielokrotne przeliczenia OMP i resety TCP we wszystkich oddziałach.'
        },
        {
          q: 'Jak wybór AD 200 zamiast AD 252 dla pływającej trasy statycznej zmienia przełączanie awaryjne w SD-WAN?',
          a: 'B1-B2: Decyduje o tym, czy router wybierze najpierw lokalny zapas, czy najpierw inny koncentrator SD-WAN. Szczegóły Senior: Trasy OMP mają AD 251. Pływająca trasa statyczna z AD 200 wygrywa z OMP (preferując lokalne wyjście z lokalizacji), podczas gdy AD 252 ustępuje OMP (preferując zdalny sprawny koncentrator zamiast zdegradowanego zapasu lokalnego).'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-rt-vrf-leaking-shared-svc
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-vrf-leaking-shared-svc',
    {
      title: 'Контрольований обмін маршрутами між VPN і вузол спільних сервісів з інспекцією на міжмережевому екрані',
      designBrief:
        'Порівняйте прямий обмін маршрутами між VPN через централізовану політику керування SD-WAN з обхідними шляхами через вузол спільних сервісів з інспекцією на міжмережевому екрані для доступу до DNS, AD, NTP і проміжного сервера з ізольованих VRF.',
      overview:
        'Корпоративний SD-WAN розділяє трафік на ізольовані **сервісні VPN** (наприклад, VPN 10 Corporate, VPN 20 IoT/OT, VPN 30 Guest). Майже одразу кожному VPN потрібен доступ до **спільних сервісів** (DNS, Active Directory, NTP, SIEM, SCCM), розміщених у VPN 99. Архітектори обирають між **обміном маршрутами між VPN на площині керування** (export/import на vSmart — нульові витрати на міжмережевий екран, без інспекції L7) та **вузлом спільних сервісів із stateful-міжмережевим екраном** (повна інспекція L4–L7 і журнал аудиту).',
      keyConcepts: [
        {
          term: 'Обмін маршрутами на площині керування (vSmart `export-to`)',
          detail:
            'Централізована політика керування знаходить префікси у VPN 99 (наприклад, `10.99.10.0/24`) та експортує їх у VPN 10 і VPN 20 — а також симетрично передає клієнтські підмережі VPN 10/20 назад у VPN 99 для зворотної маршрутизації. Жодних зайвих стрибків через міжмережевий екран, **але нульова інспекція стану**, якщо це не поєднано з локальними ACL або політиками даних.'
        },
        {
          term: 'Вузол спільних сервісів з інспекцією на міжмережевому екрані (пріоритет для Zero Trust)',
          detail:
            'Тримайте VPN 10, 20 та 99 **суворо ізольованими в OMP**. Завершуйте кожен сервісний VPN як окремий підінтерфейс/зону на stateful-міжмережевому екрані ЦОД (або Cloud Security / SASE). Кожен між-VPN пакет проходить крізь міжмережевий екран, забезпечуючи **App-ID, IPS, журналювання та політику deny-by-default**.'
        },
        {
          term: 'Ризик несиметричного зворотного обміну маршрутами',
          detail:
            'Пропуск обміну **в обох напрямках** (клієнт -> спільний сервіс ТА спільний сервіс -> клієнт) — помилка №1 у політиках `export-to`. Крім того, обмін перекритими підмережами філій RFC 1918 між VRF спричиняє колізії префіксів, якщо не застосовано NAT або чіткий IPAM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Радіус дії політики та випадковий транзит',
          detail:
            'Ніколи не експортуйте `0.0.0.0/0` або занадто широкі супермережі `/8` між VPN. Обмежуйте експортовані prefix-list точними адресами `/32` або `/24` серверів спільних сервісів (DNS, NTP, LDAP), інакше пристрої IoT у VPN 20 зможуть напряму звертатися до користувацьких робочих станцій у VPN 10.'
        },
        {
          title: 'Локальний обхідний шлях на концентраторі проти хмарної інспекції',
          detail:
            'На великому масштабі спрямування всіх запитів DNS/AD філій через єдиний міжмережевий екран ЦОД збільшує затримку. Розміщуйте **резервовані регіональні вузли спільних сервісів** (кожен зі своєю парою міжмережевих екранів) або використовуйте локальні сервери кешування AD/DNS лише для читання у великих кампусах.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед розгортанням політики vSmart `export-to` перевірте відсутність перекриття адресного простору IP між усіма VPN, що беруть участь в обміні маршрутами. Ненавмисний витік між VPN може миттєво порушити **вимоги PCI-DSS, HIPAA або межі OT/IT**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спершу розгортайте політики `export-to`, обмежені одним пілотним `site-list`. Перевірте `show sdwan omp routes vpn 10` і наскрізні запити DNS/AD; деактивуйте централізовану політику керування на vSmart, якщо між VRF з’явиться будь-яка небажана підмережа.'
        }
      ],
      cliTitles: [
        'Між-VPN обмін маршрутами через централізовану політику керування vSmart (Simulated evidence)',
        'Перевірка експортованих маршрутів OMP між VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): І VPN 10, і VPN 20 отримують маршрути `/32` для `10.99.10.10/32` та `10.99.10.11/32` в OMP, а VPN 99 отримує префікси споживачів для зворотного трафіку. VPN 10 та VPN 20 залишаються суворо ізольованими один від одного.',
      troubleshooting: [
        {
          symptom: 'Клієнти VPN 10 можуть надсилати пакети DNS на `10.99.10.10`, але не отримують жодних відповідей',
          causes: [
            'Політика експортувала маршрути лише з VPN 99 -> VPN 10 і пропустила зворотну секцію `export-to VPN-SHARED` для зворотних маршрутів.'
          ],
          resolution: [
            'Додайте зворотну секцію експорту, що передає клієнтські префікси VPN 10/20 у VPN 99.',
            'Перевірте через `show sdwan omp routes vpn 99`, що підмережа філії інстальована.'
          ]
        },
        {
          symptom: 'Аудит безпеки фіксує доступ кінцевих точок IoT із VPN 20 до корпоративних ноутбуків у VPN 10',
          causes: [
            'Занадто широка політика `export-to` передала цілі VPN замість `/32` спільних сервісів, або політика міжмережевого екрана між зонами містить `permit ip any any`.'
          ],
          resolution: [
            'Обмежте експортовані префікси точними IP `/32` серверів або перейдіть на вузол спільних сервісів з інспекцією на міжмережевому екрані та правилами L4–L7 із мінімальними привілеями.',
            'Підтвердьте ізоляцію за допомогою `show sdwan omp routes vpn 20`, переконавшись у відсутності префіксів VPN 10.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння обміну `export-to` на vSmart і вузла спільних сервісів на міжмережевому екрані',
        objectives: [
          'Спроєктувати сувору екстранет-політику обміну лише `/32` для DNS/NTP',
          'Порівняти рівень відповідності вимогам безпеки та радіус відмови з вузлом на базі міжмережевого екрана'
        ],
        steps: [
          'Напишіть `control-policy` для vSmart, яка експортує лише `10.99.10.10/32` і `10.99.10.11/32` з VPN 99 у VPN 10/20 із симетричним поверненням.',
          'Накресліть альтернативну схему вузла з інспекцією на міжмережевому екрані, показавши окремі зони міжмережевого екрана для кожного VRF.',
          'Оцініть обидва варіанти за затримкою, вартістю пропускної здатності міжмережевого екрана, можливістю аудиту та відповідністю PCI/OT.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли вузол спільних сервісів з інспекцією на міжмережевому екрані кращий за прямий обмін маршрутами на vSmart?',
          a: 'B1-B2: Щоразу, коли безпека вимагає перевіряти, журналювати та контролювати трафік між VRF. Деталі Senior: Обмін `export-to` на площині керування надає L3-досяжність без інспекції стану чи IPS. Регульовані середовища (PCI, OT/IT, Guest) вимагають завершення кожного VRF в окремих зонах stateful-міжмережевого екрана, щоб між-VRF доступ явно дозволявся та журналювався.'
        },
        {
          q: 'Яка найпоширеніша помилка конфігурації в екстранет-політиці керування vSmart `export-to`?',
          a: 'B1-B2: Забути експортувати зворотні маршрути назад у VPN спільних сервісів. Деталі Senior: Маршрутизація є двонапрямною; експорт `10.99.10.10/32` у VPN 10 дозволяє пакетам дійти до сервера, але без експорту префіксів VPN 10 у VPN 99 сервер не може направити відповіді назад.'
        },
        {
          q: 'Чому IP-адресні простори, якими обмінюються VPN, ніколи не повинні перекриватися?',
          a: 'B1-B2: Тому що маршрутизатор не зможе розрізнити дві однакові мережі, щойно вони опиняться в одній таблиці. Деталі Senior: Обмін маршрутами знімає ізоляцію VRF для зіставлених префіксів. Перекриті блоки RFC 1918 спричиняють перекриття або неправильну маршрутизацію відповідей; якщо перекриття неминуче (наприклад, M&A), застосовуйте NAT усередині вузла міжмережевого екрана замість обміну маршрутами.'
        },
        {
          q: 'Чи дозволяє експорт VPN 99 у VPN 10 та VPN 20 автоматично спілкуватися VPN 10 із VPN 20?',
          a: 'B1-B2: Ні, якщо ви не експортуєте їх один в одного або не дозволите пересилання через спільний маршрутизатор. Деталі Senior: OMP запобігає прямій досяжності VPN 10 <-> VPN 20, якщо обмінюється лише VPN 99. Проте якщо маршрутизатор або сервер у VPN 99 має ввімкнений IP forwarding без ACL/правил міжмережевого екрана, він може ненавмисно пересилати пакети між VPN 10 і VPN 20.'
        }
      ]
    },
    {
      title: 'Kontrolowana wymiana tras między VPN a węzeł usług wspólnych z inspekcją na zaporze',
      designBrief:
        'Porównaj bezpośrednią wymianę tras między VPN przez centralną politykę sterowania SD-WAN z objazdem przez węzeł usług wspólnych z inspekcją na zaporze dla dostępu do DNS, AD, NTP i serwera pośredniczącego z odseparowanych VRF.',
      overview:
        'Korporacyjne SD-WAN rozdziela ruch na odizolowane **usługowe VPN** (np. VPN 10 Corporate, VPN 20 IoT/OT, VPN 30 Guest). Niemal natychmiast każdy VPN potrzebuje dostępu do **usług wspólnych** (DNS, Active Directory, NTP, SIEM, SCCM) umieszczonych w VPN 99. Architekci wybierają między **wymianą tras między VPN na płaszczyźnie sterowania** (export/import na vSmart — zerowy koszt zapory, brak inspekcji L7) a **węzłem usług wspólnych ze stanową zaporą sieciową** (pełna inspekcja L4–L7 i logowanie audytowe).',
      keyConcepts: [
        {
          term: 'Wymiana tras w płaszczyźnie sterowania (vSmart `export-to`)',
          detail:
            'Centralna polityka sterowania dopasowuje prefiksy w VPN 99 (np. `10.99.10.0/24`) i eksportuje je do VPN 10 oraz VPN 20 — i symetrycznie przekazuje podsieci klienckie VPN 10/20 z powrotem do VPN 99 dla ruchu powrotnego. Brak dodatkowych przeskoków przez zaporę, **ale zerowa inspekcja stanowa**, chyba że zostanie połączona z lokalnymi listami ACL lub politykami danych.'
        },
        {
          term: 'Węzeł usług wspólnych z inspekcją na zaporze (preferowany dla Zero Trust)',
          detail:
            'Utrzymuj VPN 10, 20 i 99 **ściśle odizolowane w OMP**. Zakończ każdy usługowy VPN jako osobny podinterfejs/strefę na stanowej zaporze DC (lub Cloud Security / SASE). Każdy pakiet między-VPN przechodzi przez zaporę, umożliwiając egzekwowanie **App-ID, IPS, logowania i zasady deny-by-default**.'
        },
        {
          term: 'Ryzyko niesymetrycznej wymiany tras powrotnych',
          detail:
            'Pominięcie wymiany **w obu kierunkach** (klient -> usługa wspólna ORAZ usługa wspólna -> klient) to błąd nr 1 w politykach `export-to`. Ponadto przekazywanie nakładających się podsieci oddziałów RFC 1918 między VRF powoduje kolizje prefiksów, jeśli nie zastosuje się NAT lub czystego IPAM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Promień rażenia polityki i przypadkowy tranzyt',
          detail:
            'Nigdy nie eksportuj `0.0.0.0/0` ani zbyt szerokich supersieci `/8` między VPN. Ograniczaj eksportowane listy prefiksów do dokładnych adresów `/32` lub `/24` serwerów usług wspólnych (DNS, NTP, LDAP), inaczej urządzenia IoT w VPN 20 mogłyby bezpośrednio docierać do stacji roboczych użytkowników w VPN 10.'
        },
        {
          title: 'Lokalny objazd przez koncentrator kontra inspekcja w chmurze',
          detail:
            'W dużej skali kierowanie wszystkich zapytań DNS/AD oddziałów do pojedynczej zapory DC zwiększa opóźnienie. Umieść **redundantne regionalne węzły usług wspólnych** (każdy z własną parą zapór) albo używaj lokalnych urządzeń cache AD/DNS tylko do odczytu w dużych kampusach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed wypchnięciem polityki `export-to` na vSmart zweryfikuj brak nakładania się przestrzeni adresowej IP między wszystkimi VPN uczestniczącymi w wymianie tras. Niezamierzony wyciek między VPN może natychmiast naruszyć **granice zgodności PCI-DSS, HIPAA lub OT/IT**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdrażaj polityki `export-to` najpierw z zakresem ograniczonym do pojedynczej pilotażowej `site-list`. Zweryfikuj `show sdwan omp routes vpn 10` oraz końcowe zapytania DNS/AD; dezaktywuj centralną politykę sterowania z vSmart, jeśli między VRF pojawi się jakakolwiek niepożądana podsieć.'
        }
      ],
      cliTitles: [
        'Wymiana tras między VPN przez centralną politykę sterowania vSmart (Simulated evidence)',
        'Weryfikacja wyeksportowanych tras OMP między VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Zarówno VPN 10, jak i VPN 20 otrzymują trasy `/32` dla `10.99.10.10/32` i `10.99.10.11/32` w OMP, a VPN 99 otrzymuje prefiksy odbiorców dla ruchu powrotnego. VPN 10 i VPN 20 pozostają ściśle odizolowane od siebie.',
      troubleshooting: [
        {
          symptom: 'Klienci VPN 10 mogą wysyłać pakiety DNS do `10.99.10.10`, ale otrzymują zero odpowiedzi',
          causes: [
            'Polityka przekazała trasy wyłącznie z VPN 99 -> VPN 10 i pominęła odwrotną sekwencję `export-to VPN-SHARED` dla tras powrotnych.'
          ],
          resolution: [
            'Dodaj odwrotną sekwencję eksportu przekazującą prefiksy klienckie VPN 10/20 do VPN 99.',
            'Sprawdź za pomocą `show sdwan omp routes vpn 99`, że podsieć oddziału została zainstalowana.'
          ]
        },
        {
          symptom: 'Audyt bezpieczeństwa wykazuje, że punkty końcowe IoT z VPN 20 docierają do laptopów firmowych w VPN 10',
          causes: [
            'Zbyt szeroka polityka `export-to` przekazała całe VPN zamiast `/32` usług wspólnych albo reguła zapory między strefami ma `permit ip any any`.'
          ],
          resolution: [
            'Ogranicz eksportowane prefiksy do dokładnych IP `/32` serwerów lub przejdź na węzeł usług wspólnych z inspekcją na zaporze wymuszający reguły L4–L7 najmniejszych uprawnień.',
            'Potwierdź izolację przez `show sdwan omp routes vpn 20`, wykazując brak prefiksów VPN 10.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Porównanie wymiany `export-to` na vSmart z węzłem usług wspólnych na zaporze',
        objectives: [
          'Zaprojektować ścisłą politykę extranetową eksportującą wyłącznie `/32` dla DNS/NTP',
          'Porównać poziom zgodności bezpieczeństwa i promień rażenia z węzłem zaporowym'
        ],
        steps: [
          'Napisz `control-policy` na vSmart eksportującą wyłącznie `10.99.10.10/32` i `10.99.10.11/32` z VPN 99 do VPN 10/20 z symetrycznym powrotem.',
          'Narysuj alternatywny diagram węzła z inspekcją na zaporze, pokazując osobne strefy zapory dla każdego VRF.',
          'Oceń oba warianty pod względem opóźnień, kosztu przepustowości zapory, audytowalności i zgodności z PCI/OT.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy węzeł usług wspólnych z inspekcją na zaporze jest lepszy niż bezpośrednia wymiana tras na vSmart?',
          a: 'B1-B2: Zawsze wtedy, gdy bezpieczeństwo wymaga inspekcji, logowania i kontrolowania ruchu między VRF. Szczegóły Senior: Wymiana `export-to` w płaszczyźnie sterowania zapewnia osiągalność L3 bez inspekcji stanowej czy IPS. Środowiska regulowane (PCI, OT/IT, Guest) wymagają zakończenia każdego VRF w osobnych strefach zapory stanowej, aby dostęp między VRF był jawnie autoryzowany i rejestrowany.'
        },
        {
          q: 'Jaki jest najczęstszy błąd konfiguracji w extranetowej polityce sterowania vSmart `export-to`?',
          a: 'B1-B2: Zapomnienie o wyeksportowaniu tras powrotnych z powrotem do VPN usług wspólnych. Szczegóły Senior: Routing jest dwukierunkowy; wyeksportowanie `10.99.10.10/32` do VPN 10 pozwala pakietom dotrzeć do serwera, ale bez wyeksportowania prefiksów VPN 10 do VPN 99 serwer nie może odesłać odpowiedzi.'
        },
        {
          q: 'Dlaczego przestrzenie adresowe IP wymieniane między VPN nigdy nie mogą na siebie nachodzić?',
          a: 'B1-B2: Ponieważ router nie potrafi odróżnić dwóch identycznych sieci po umieszczeniu ich w tej samej tablicy. Szczegóły Senior: Wymiana tras znosi izolację VRF dla dopasowanych prefiksów. Nakładające się bloki RFC 1918 powodują przesłanianie lub błędne trasowanie odpowiedzi; jeśli kolizja jest nieunikniona (np. M&A), zastosuj NAT w węźle zaporowym zamiast wymiany tras.'
        },
        {
          q: 'Czy wyeksportowanie VPN 99 do VPN 10 i VPN 20 automatycznie pozwala VPN 10 komunikować się z VPN 20?',
          a: 'B1-B2: Nie, chyba że wyeksportujesz je do siebie nawzajem lub zezwolisz na przekazywanie przez wspólny router. Szczegóły Senior: OMP zapobiega bezpośredniej osiągalności VPN 10 <-> VPN 20, jeśli wymieniany jest tylko VPN 99. Jeśli jednak router lub serwer w VPN 99 ma włączone przekazywanie IP bez ACL/reguł zapory, może przypadkowo odbijać pakiety między VPN 10 a VPN 20.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-rt-default-route-design
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-default-route-design',
    {
      title: 'Поширення типового маршруту — центральний вихід, типовий маршрут DIA та плаваючі резервні маршрути',
      designBrief:
        'Спроєктуйте передбачуване поширення типового маршруту `0.0.0.0/0` у Catalyst SD-WAN, узгодивши центральний вихід в інтернет через концентратор, прямий доступ філій до інтернету (DIA) та безпечні плаваючі резервні маршрути.',
      overview:
        'Кожна філія потребує чіткої відповіді на запитання: **куди прямує `0.0.0.0/0`?** У Cisco Catalyst SD-WAN є три основні шаблони: **(1) Центральний вихід через концентратор (Centralized Hub Breakout)** (`0.0.0.0/0` в OMP від міжмережевих екранів ЦОД/концентратора), **(2) Прямий доступ до інтернету (DIA)** (статичний маршрут у сервісному VPN, що вказує на NAT-вихід транспортного VPN 0 `ip route vrf 10 0.0.0.0 0.0.0.0 global` або тунель SIG) і **(3) Гібридний** (локальний вихід DIA/SaaS через політику даних + резервний `0.0.0.0/0` через концентратор для решти трафіку).',
      keyConcepts: [
        {
          term: 'Породження типового маршруту в OMP (лише концентратори)',
          detail:
            'Анонсуйте `0.0.0.0/0` в OMP **виключно з призначених ЦОД/регіональних концентраторів** — ніколи випадково з філії з локальним каналом NAT. Фільтруйте `0.0.0.0/0`, породжений філіями, на vSmart за допомогою централізованої політики керування, щоб помилка у філії не перехопила глобальний інтернет-трафік.'
        },
        {
          term: 'Типовий маршрут DIA через `ip route vrf 10 ... global` проти політики даних',
          detail:
            'Команда у VPN 10 `ip route vrf 10 0.0.0.0 0.0.0.0 global` (AD 1) примусово спрямовує **увесь** неспецифічний трафік напряму через локальний інтерфейс WAN NAT (і перемагає OMP AD 251). Надавайте перевагу **централізованій політиці даних `nat vpn 0`** (із `fallback`) для вибіркового DIA, щоб корпоративні чи невідомі потоки безпечно поверталися до концентратора при збої локального каналу.'
        },
        {
          term: 'Пріоритет `0.0.0.0/0` основного/резервного концентратора',
          detail:
            'Коли два регіональні концентратори анонсують `0.0.0.0/0`, призначте вищий **OMP TLOC preference** (або route preference у політиці керування vSmart) ближчому концентратору для кожного регіону, щоб уникнути міжконтинентальних петель в інтернет і водночас зберегти віддалений концентратор як автоматичний резерв.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ніколи не анонсуйте `global`-маршрут DIA в OMP',
          detail:
            'Якщо філія використовує статичний маршрут DIA (`global`), **ніколи** не вмикайте `advertise static` без фільтрації — інакше філія може злити `0.0.0.0/0` в OMP і перехопити інтернет-трафік сусідніх філій через слабкий широкосмуговий канал.'
        },
        {
          title: 'Перевірки стану DIA та поведінка `fallback`',
          detail:
            'Поєднуйте вибіркові політики даних DIA (`nat use-vpn 0`) із **резервуванням NAT на основі трекера** (`nat vpn 0 fallback`). Коли досяжність локального ISP зникає, трафік плавно повертається до маршруту концентратора `0.0.0.0/0` в OMP замість потрапляння в «чорну діру».'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед переведенням філій із центрального виходу через концентратор на DIA перевірте відповідність регіональним вимогам хмарної/периметрової інспекції. Прямий вихід через NAT обходить міжмережеві екрани ЦОД, якщо не поєднаний із Cisco Umbrella SIG / Zscaler або локальним ZBFW.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте маршрут концентратора `0.0.0.0/0` в OMP під час пілотних впроваджень DIA. Повернення філії з DIA назад на центральний вихід через концентратор тоді виконується миттєво — видаленням секції `nat vpn 0` із політики даних або вимкненням статичного маршруту `global`.'
        }
      ],
      cliTitles: [
        'Вибірковий DIA через політику даних із безпечним резервуванням (Simulated evidence)',
        'Перевірка активного джерела типового маршруту на Edge філії (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf 10 0.0.0.0` показує типовий маршрут концентратора OMP (`AD 251`) як основний у RIB, тоді як `show sdwan policy data-policy-filter` підтверджує, що зіставлені потоки `office365` виходять локально через `nat use-vpn 0` з увімкненим `fallback`.',
      troubleshooting: [
        {
          symptom: 'Одна філія раптово втрачає доступ до інтернету після збою локального широкосмугового каналу під час використання DIA',
          causes: [
            'Філія використовує жорсткий маршрут `ip route vrf 10 0.0.0.0 0.0.0.0 global` без трекера чи `nat fallback`, який перекриває `0.0.0.0/0` концентратора в OMP.'
          ],
          resolution: [
            'Замініть жорсткий статичний маршрут `global` маршрутом із трекером або централізованою політикою даних `nat use-vpn 0` з `fallback`, щоб трафік повертався до типового маршруту концентратора в OMP.'
          ]
        },
        {
          symptom: 'Усі філії EMEA несподівано надсилають інтернет-трафік через малу пілотну філію замість концентратора ЦОД',
          causes: [
            'Пілотна філія породила `0.0.0.0/0` в OMP через `advertise static` за відсутності політики керування vSmart, яка блокує типові маршрути не від концентраторів.'
          ],
          resolution: [
            'Додайте політику керування vSmart, що відхиляє `0.0.0.0/0` від будь-якого `site-list`, окрім затверджених концентраторів/ЦОД.',
            'Вимкніть `advertise static` або відфільтруйте `0.0.0.0/0` за допомогою вихідного prefix-list OMP на філії.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Гібридна політика типового маршруту (вихід через концентратор + вибірковий M365 DIA)',
        objectives: [
          'Скласти політику керування vSmart, що захищає породження `0.0.0.0/0`',
          'Налаштувати вибіркову політику даних DIA із безпечним резервуванням через концентратор'
        ],
        steps: [
          'Напишіть політику керування vSmart, що дозволяє `0.0.0.0/0` виключно з майданчиків концентраторів `1–2`.',
          'Створіть політику даних, що спрямовує `office365` локально через `nat use-vpn 0` із `fallback` для `site-list 101-120` філій.',
          'Задокументуйте точний шлях перемикання, коли локальний широкосмуговий канал виходить із ладу посеред сесії.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому централізована політика даних (`nat use-vpn 0` + `fallback`) безпечніша за жорсткий `ip route vrf 10 0.0.0.0 0.0.0.0 global` для DIA?',
          a: 'B1-B2: Вона дозволяє надсилати локально лише вибраний інтернет-трафік і автоматично переходити на концентратор, якщо локальний ISP падає. Деталі Senior: Жорсткий статичний маршрут `global` має AD 1 і перекриває OMP AD 251 для всіх невідомих призначень. NAT у політиці даних діє вибірково за застосунком/префіксом та інтегрується з `fallback`, щоб потоки плавно поверталися до типового маршруту концентратора OMP.'
        },
        {
          q: 'Який запобіжник на vSmart не дає помилково налаштованій філії перехопити глобальний інтернет-трафік?',
          a: 'B1-B2: Централізована політика, що дозволяє анонсувати `0.0.0.0/0` лише схваленим центрам обробки даних. Деталі Senior: Застосуйте вхідну секцію політики керування vSmart, яка зіставляє `prefix-list 0.0.0.0/0` і дозволяє його виключно від `site-list DC-HUBS` (відхиляючи всі інші майданчики), щоб виключити масштабний вплив випадкового перерозподілу.'
        },
        {
          q: 'Чому регіональний пріоритет `0.0.0.0/0` важливий у глобальному SD-WAN?',
          a: 'B1-B2: Щоб європейські філії використовували європейський інтернет-концентратор замість перетину океану до концентратора в США. Деталі Senior: Використання `set preference` у політиці керування vSmart для регіональних `site-list` забезпечує найнижчу затримку та не витрачає дорогий трансокеанський канал WAN, зберігаючи міжрегіональне резервування.'
        },
        {
          q: 'Яка прогалина безпеки виникає при переключенні філії з центрального виходу через концентратор на DIA?',
          a: 'B1-B2: Трафік більше не проходить через головний міжмережевий екран ЦОД перед виходом в інтернет. Деталі Senior: Ви повинні замінити втрачену інспекцію ЦОД локальним Edge ZBFW/IPS/URL-фільтруванням або хмарними тунелями SIG (наприклад, Cisco Umbrella / SSE) до ввімкнення DIA для загального перегляду вебсторінок.'
        }
      ]
    },
    {
      title: 'Propagacja trasy domyślnej — wyjście centralne, domyślna trasa DIA i pływające trasy zapasowe',
      designBrief:
        'Zaprojektuj przewidywalną propagację trasy domyślnej `0.0.0.0/0` w Catalyst SD-WAN, uzgadniając centralne wyjście do internetu przez koncentrator, bezpośredni dostęp oddziałów do internetu (DIA) i bezpieczne pływające trasy zapasowe.',
      overview:
        'Każdy oddział wymaga jednoznacznej odpowiedzi na pytanie: **dokąd trafia `0.0.0.0/0`?** W Cisco Catalyst SD-WAN istnieją trzy główne wzorce: **(1) Wyjście centralne przez koncentrator (Centralized Hub Breakout)** (`0.0.0.0/0` w OMP z zapór DC/koncentratora), **(2) Bezpośredni dostęp do internetu (DIA)** (trasa statyczna w usługowym VPN wskazująca na wyjście NAT w transportowym VPN 0 `ip route vrf 10 0.0.0.0 0.0.0.0 global` lub tunel SIG) oraz **(3) Hybrydowy** (lokalne wyjście DIA/SaaS przez politykę danych + zapasowe `0.0.0.0/0` przez koncentrator dla reszty ruchu).',
      keyConcepts: [
        {
          term: 'Rozgłaszanie trasy domyślnej w OMP (tylko koncentratory)',
          detail:
            'Rozgłaszaj `0.0.0.0/0` do OMP **wyłącznie z wyznaczonych DC/regionalnych koncentratorów** — nigdy przypadkowo z oddziału posiadającego lokalne łącze NAT. Odfiltrowuj `0.0.0.0/0` pochodzące z oddziałów na vSmart za pomocą centralnej polityki sterowania, aby błąd w oddziale nie przejął globalnego ruchu internetowego.'
        },
        {
          term: 'Domyślna trasa DIA przez `ip route vrf 10 ... global` kontra polityka danych',
          detail:
            'Wpis w VPN 10 `ip route vrf 10 0.0.0.0 0.0.0.0 global` (AD 1) kieruje **cały** niespecyficzny ruch bezpośrednio przez lokalny interfejs WAN NAT (i wygrywa z OMP AD 251). Preferuj **centralną politykę danych `nat vpn 0`** (z `fallback`) dla selektywnego DIA, aby przepływy firmowe lub nieznane bezpiecznie wracały do koncentratora w razie awarii lokalnego łącza.'
        },
        {
          term: 'Preferencja `0.0.0.0/0` głównego i zapasowego koncentratora',
          detail:
            'Gdy dwa regionalne koncentratory rozgłaszają `0.0.0.0/0`, przypisz wyższy **OMP TLOC preference** (lub preferencję trasy w polityce sterowania vSmart) bliższemu koncentratorowi w każdym regionie, zapobiegając międzykontynentalnym objazdom internetowym przy zachowaniu zdalnego koncentratora jako automatycznego zapasu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Nigdy nie rozgłaszaj trasy DIA `global` do OMP',
          detail:
            'Jeśli oddział korzysta ze statycznej trasy DIA (`global`), **nigdy** nie włączaj niefiltrowanego `advertise static` — w przeciwnym razie oddział może wypuścić `0.0.0.0/0` do OMP i przejąć ruch internetowy sąsiednich oddziałów przez wąskie łącze szerokopasmowe.'
        },
        {
          title: 'Sondy stanu DIA i zachowanie `fallback`',
          detail:
            'Łącz selektywne polityki danych DIA (`nat use-vpn 0`) z **awaryjnym powrotem NAT opartym na trackerze** (`nat vpn 0 fallback`). Gdy osiągalność lokalnego ISP zanika, ruch płynnie wraca na trasę `0.0.0.0/0` koncentratora w OMP zamiast wpadać w czarną dziurę.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed przełączeniem oddziałów z wyjścia centralnego na DIA zweryfikuj zgodność z regionalnymi wymogami inspekcji chmurowej/zaporowej. Bezpośrednie wyjście NAT omija zapory DC, jeśli nie jest połączone z Cisco Umbrella SIG / Zscaler lub lokalnym ZBFW.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj trasę `0.0.0.0/0` koncentratora w OMP podczas pilotażowych wdrożeń DIA. Cofnięcie oddziału z DIA z powrotem na wyjście centralne jest wtedy tak szybkie jak usunięcie sekwencji `nat vpn 0` z polityki danych lub wyłączenie statycznej trasy `global`.'
        }
      ],
      cliTitles: [
        'Selektywne DIA przez politykę danych z bezpiecznym powrotem (Simulated evidence)',
        'Sprawdzanie aktywnego źródła trasy domyślnej na Edge oddziału (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf 10 0.0.0.0` pokazuje trasę domyślną koncentratora OMP (`AD 251`) jako trasę domyślną w RIB, natomiast `show sdwan policy data-policy-filter` potwierdza, że dopasowane przepływy `office365` wychodzą lokalnie przez `nat use-vpn 0` z włączonym `fallback`.',
      troubleshooting: [
        {
          symptom: 'Pojedynczy oddział nagle traci dostęp do internetu po utracie lokalnego łącza szerokopasmowego w trybie DIA',
          causes: [
            'Oddział używa twardego wpisu `ip route vrf 10 0.0.0.0 0.0.0.0 global` bez trackera lub `nat fallback`, nadpisującego `0.0.0.0/0` koncentratora w OMP.'
          ],
          resolution: [
            'Zastąp twardą statyczną trasę `global` trasą podpiętą pod tracker lub centralną polityką danych `nat use-vpn 0` z `fallback`, aby ruch wrócił do trasy domyślnej koncentratora w OMP.'
          ]
        },
        {
          symptom: 'Wszystkie oddziały EMEA niespodziewanie wysyłają ruch internetowy przez mały oddział pilotażowy zamiast koncentratora DC',
          causes: [
            'Oddział pilotażowy rozgłosił `0.0.0.0/0` do OMP przez `advertise static` i zabrakło polityki sterowania vSmart blokującej trasy domyślne spoza koncentratorów.'
          ],
          resolution: [
            'Dodaj politykę sterowania vSmart odrzucającą `0.0.0.0/0` z każdej `site-list` innej niż zatwierdzone koncentratory/DC.',
            'Wyłącz `advertise static` lub odfiltruj `0.0.0.0/0` wychodzącą listą prefiksów OMP w oddziale.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Hybrydowa polityka trasy domyślnej (wyjście centralne + selektywne M365 DIA)',
        objectives: [
          'Napisać politykę sterowania vSmart chroniącą rozgłaszanie `0.0.0.0/0`',
          'Skonfigurować selektywną politykę danych DIA z bezpiecznym powrotem do koncentratora'
        ],
        steps: [
          'Napisz politykę sterowania vSmart dopuszczającą `0.0.0.0/0` wyłącznie z lokalizacji koncentratorów `1–2`.',
          'Utwórz politykę danych kierującą `office365` lokalnie przez `nat use-vpn 0` z `fallback` dla oddziałów `site-list 101-120`.',
          'Opisz dokładną ścieżkę przełączenia awaryjnego, gdy lokalne łącze szerokopasmowe zawiedzie w trakcie sesji.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego centralna polityka danych (`nat use-vpn 0` + `fallback`) jest bezpieczniejsza niż twardy wpis `ip route vrf 10 0.0.0.0 0.0.0.0 global` dla DIA?',
          a: 'B1-B2: Pozwala wysyłać lokalnie tylko wybrany ruch internetowy i automatycznie korzystać z koncentratora, jeśli lokalny ISP przestanie działać. Szczegóły Senior: Twarda trasa statyczna `global` ma AD 1 i nadpisuje OMP AD 251 dla wszystkich nieznanych celów. NAT w polityce danych działa selektywnie na aplikacje/prefiksy i współpracuje z `fallback`, dzięki czemu przepływy płynnie wracają na trasę domyślną koncentratora OMP.'
        },
        {
          q: 'Jakie zabezpieczenie na vSmart chroni przed tym, by błędnie skonfigurowany oddział nie wciągnął globalnego ruchu internetowego w czarną dziurę?',
          a: 'B1-B2: Centralna polityka zezwalająca na rozgłaszanie `0.0.0.0/0` wyłącznie zatwierdzonym centrom danych. Szczegóły Senior: Podepnij na vSmart przychodzącą sekwencję polityki sterowania dopasowującą `prefix-list 0.0.0.0/0` i przepuszczającą ją wyłącznie z `site-list DC-HUBS` (odrzucającą wszystkie inne lokalizacje), aby wyeliminować skutki przypadkowej redystrybucji.'
        },
        {
          q: 'Dlaczego regionalna preferencja `0.0.0.0/0` ma znaczenie w globalnym SD-WAN?',
          a: 'B1-B2: Aby oddziały europejskie korzystały z europejskiego koncentratora internetowego zamiast przesyłać ruch przez ocean do koncentratora w USA. Szczegóły Senior: Użycie `set preference` w polityce sterowania vSmart dla regionalnych `site-list` gwarantuje najniższe opóźnienie i chroni drogie łącza transoceaniczne WAN przy zachowaniu przełączania międzyregionalnego.'
        },
        {
          q: 'Jaka luka bezpieczeństwa powstaje przy przejściu oddziału z wyjścia centralnego na DIA?',
          a: 'B1-B2: Ruch nie przechodzi już przez główną zaporę centrum danych przed wyjściem do internetu. Szczegóły Senior: Utraconą inspekcję DC należy zastąpić lokalnym Edge ZBFW/IPS/filtrowaniem URL albo chmurowymi tunelami SIG (np. Cisco Umbrella / SSE) przed uruchomieniem DIA dla ogólnego przeglądania internetu przez użytkowników.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-rt-tshoot-asym-loops
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-rt-tshoot-asym-loops',
    {
      title: 'Діагностика петель маршрутизації, неоптимальних обхідних і асиметричних зворотних шляхів',
      designBrief:
        'Застосуйте структуровану відтворювану методику діагностики петель маршрутизації, обхідних шляхів через два граничні вузли та асиметричних зворотних шляхів Catalyst SD-WAN за допомогою OMP, RIB, CEF і Packet Trace.',
      overview:
        'Аномалії маршрутизації в Catalyst SD-WAN рідко проявляються як просте падіння інтерфейсу `down/down`. Вони виникають як **відкидання через вичерпання TTL**, **висока затримка через регіональні обхідні маршрути**, **односторонні зависання TCP на міжмережевих екранах** або **сплески CPU від коливань OMP/BGP**. Провідний архітектор проводить діагностику системно в **чотирьох площинах**: (1) Площина керування (`vSmart` і `OMP`), (2) RIB на боці сервісів (`BGP`/`OSPF`/`EIGRP`), (3) Площина даних (`CEF` і `packet-trace`) та (4) Симетрія міжмережевого екрана / інспекції стану.',
      keyConcepts: [
        {
          term: 'Виявлення петель через `traceroute` і повторювані стрибки',
          detail:
            'Чергування стрибків A-B-A-B у виводі `traceroute vrf 10` підтверджує петлю пересилання. Негайно перевірте, **який Edge володіє маршрутом у RIB** (`OMP 251` проти `BGP 20` / `OSPF 110` / `EIGRP 170`), і перевірте атрибути запобігання петлям (`AS_PATH`, `SOO`, `DN-bit`, `domain-tag`).'
        },
        {
          term: 'Діагностика неоптимальних обхідних шляхів',
          detail:
            'Обхідний шлях (hairpin) виникає, коли трафік між філіями несподівано проходить через концентратор ЦОД через відсутній прямий тунель, надто широку політику керування Hub-and-Spoke або резервний маршрут `0.0.0.0/0`, що перекриває точніший префікс філії.'
        },
        {
          term: 'IOS-XE `debug platform condition` Packet-Trace',
          detail:
            'Коли лічильники виглядають здоровими, але потоки непомітно обриваються, **Cisco IOS-XE Packet-Trace** фіксує точні вхідні/вихідні інтерфейси, застосовані політики даних SD-WAN, трансляцію NAT і коди причин відкидання (`Drop: FwDrop`, `Drop: NoRoute`, `Drop: NatFail`) із мінімальним впливом на CPU.'
        }
      ],
      architectureDetails: [
        {
          title: '4-кроковий детермінований процес діагностики',
          detail:
            'Завжди виконуйте перевірки по черзі: **(1)** Порівняйте `show sdwan omp routes vpn 10 <dst>` на Edge джерела, vSmart та Edge призначення; **(2)** Перевірте `show ip route vrf 10 <dst>` (AD і next-hop) на обох Edge ЦОД; **(3)** Простежте фактичний пошук пакета через `show ip cef vrf 10 <dst> detail`; **(4)** Захопіть двонапрямні пакети за допомогою Packet-Trace, щоб виявити асиметрію.'
        },
        {
          title: 'Розрізнення коливань площини керування та петлі площини даних',
          detail:
            'Швидка зміна порядкових номерів/версій `OMP` і щосекундне зростання лічильників `updates` у BGP вказують на **петлю зворотного зв’язку взаємного перерозподілу** (коливання площини керування). Стабільні маршрути з повторюваними стрибками у `traceroute` вказують на **статичну/PBR-петлю пересилання**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди задавайте суворі умови фільтрації за IP/інтерфейсом в IOS-XE `debug platform condition` перед запуском Packet-Trace на навантаженому маршрутизаторі концентратора. Нефільтровані захоплення можуть вичерпати CPU/пам’ять і погіршити продуктивність робочого трафіку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди завершуйте сеанс Packet-Trace командами `debug platform packet-trace stop` і `clear platform condition all`. Якщо активна петля перерозподілу загрожує стабільності концентратора, негайно розірвіть її, вимкнувши підозрілий **перерозподіл BGP/OSPF на боці сервісів** (`no redistribute omp`) спершу на вторинному концентраторі.'
        }
      ],
      cliTitles: [
        'Набір перевірок петель та асиметрії у 4 площинах (Simulated evidence)',
        'Прицільний IOS-XE Packet-Trace для прихованих відкидань (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show platform packet-trace summary` відображає точні вхідні/вихідні інтерфейси та вердикт `FWD`/`DROP` (наприклад, `DROP: NatFail` або `FWD: Tunnel1001`). Збіг ідентифікаторів прямого та зворотного Edge підтверджує симетрію.',
      troubleshooting: [
        {
          symptom: 'Навантаження CPU площини керування піднімається до 80–90% на концентраторах із двома Edge зі зростанням лічильників оновлень BGP/OMP',
          causes: [
            'Петля взаємного перерозподілу між OMP (AD 251) та BGP/OSPF/EIGRP на боці сервісів, що безперервно перемикає володіння маршрутом.'
          ],
          resolution: [
            'Тимчасово розірвіть петлю, видаливши `redistribute omp` на DC-Edge-2 для стабілізації площин керування.',
            'Додайте відсутню фільтрацію через `overlay-as`, `SOO`, `DN-bit`/`domain-tag` або `omp-tag` перед повторним увімкненням перерозподілу на двох Edge.'
          ]
        },
        {
          symptom: 'Ping між філіями проходить із RTT 95 мс замість очікуваного прямого RTT 12 мс',
          causes: [
            'Відсутній прямий тунель BFD між філіями (симетричний NAT/міжмережевий екран блокує UDP 12346), що змушує трафік іти через концентратор.',
            'Централізована політика керування примусово переписує TLOC за схемою Hub-and-Spoke.'
          ],
          resolution: [
            'Перевірте `show sdwan bfd sessions` щодо відсутньої прямої пари TLOC між філіями.',
            'Перегляньте `show sdwan omp routes vpn 10 <peer-branch> detail`, щоб перевірити, чи наступним кроком TLOC є віддалена філія, чи концентратор.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тренування 4-площинної діагностики — петля, обхідний шлях та асиметрія',
        objectives: [
          'Класифікувати три змодельовані симптоми за площинами (OMP / RIB / CEF / Firewall)',
          'Скласти точні команди захоплення Packet-Trace і завершального очищення'
        ],
        steps: [
          'Маючи Симптом A (traceroute A-B-A-B), Симптом B (RTT 95 мс між філіями) і Симптом C (SYN-ACK відкинуто на міжмережевому екрані ЦОД), зіставте кожен із його кореневою площиною.',
          'Наведіть точні 3 команди `show`, які ви виконаєте першими для кожного симптому.',
          'Напишіть обмежену умову `debug platform condition` і блок обов’язкового очищення для одного проблемного потоку `10.50.10.10/32`.'
        ]
      },
      interviewQA: [
        {
          q: 'Як найшвидше визначити, чи спричинений збій концентратора з двома Edge петлею пересилання або петлею нестабільності площини керування?',
          a: 'B1-B2: Перевірте, чи таблиця маршрутизації постійно змінюється, чи залишається нерухомою, поки пакети стрибають туди-сюди. Деталі Senior: Зростання частоти оновлень BGP/OMP і змінний вік маршрутів свідчать про нестабільність взаємного перерозподілу. Стабільні маршрути з повторюваними стрибками A-B-A-B у `traceroute` вказують на статичну, PBR- або data-plane петлю пересилання.'
        },
        {
          q: 'Чому `show ip cef vrf 10` важливий навіть після перевірки `show sdwan omp routes`?',
          a: 'B1-B2: Тому що OMP показує, що було вивчено, а CEF показує, куди маршрутизатор реально надсилає пакети просто зараз. Деталі Senior: Префікс може виглядати справним в OMP, але бути перекритим у RIB протоколом із нижчим AD (наприклад, BGP 20, OSPF 110, static 1) або перенаправленим локальною PBR/політикою даних до пересилання через CEF.'
        },
        {
          q: 'Які команди очищення є обов’язковими після запуску IOS-XE Packet-Trace у промисловій мережі?',
          a: 'B1-B2: Необхідно зупинити трасування й очистити умови відбору, щоб маршрутизатор не залишався під зайвим навантаженням. Деталі Senior: Виконайте `debug platform packet-trace stop`, `debug platform condition stop` і `clear platform condition all` одразу після відтворення проблеми, щоб уникнути застарілих буферів пакетів або небажаних майбутніх спрацювань.'
        },
        {
          q: 'Як ізолювати одностороннє відкидання на stateful-міжмережевому екрані через асиметричну маршрутизацію за 60 секунд?',
          a: 'B1-B2: Простежте шлях від клієнта до сервера і від сервера назад до клієнта та порівняйте, крізь які маршрутизатори вони проходять. Деталі Senior: Перевірте `show sdwan omp routes` на філії (прямий концентратор) і `show ip route vrf 10` на ядрі ЦОД (зворотний концентратор). Будь-яка розбіжність між ідентифікаторами прямого та зворотного Edge за наявності stateful-міжмережевого екрана одразу пояснює скидання/зависання TCP.'
        }
      ]
    },
    {
      title: 'Diagnostyka pętli routingu, nieoptymalnych objazdów i asymetrycznych tras powrotnych',
      designBrief:
        'Zastosuj uporządkowaną, powtarzalną metodę diagnozowania pętli routingu, objazdów przez dwa węzły brzegowe i asymetrycznych tras powrotnych Catalyst SD-WAN za pomocą OMP, RIB, CEF i Packet Trace.',
      overview:
        'Anomalie routingu w Catalyst SD-WAN rzadko objawiają się prostym stanem interfejsu `down/down`. Przejawiają się jako **odrzucenia z powodu wygaśnięcia TTL**, **wysokie opóźnienia wynikające z regionalnych objazdów**, **jednokierunkowe zawieszenia TCP na zaporach** lub **skoki obciążenia CPU przez wahania OMP/BGP**. Główny architekt diagnozuje problem systematycznie w **czterech płaszczyznach**: (1) Płaszczyzna sterowania (`vSmart` i `OMP`), (2) RIB po stronie usług (`BGP`/`OSPF`/`EIGRP`), (3) Płaszczyzna danych (`CEF` i `packet-trace`) oraz (4) Symetria zapory / inspekcji stanowej.',
      keyConcepts: [
        {
          term: 'Diagnozowanie pętli przez `traceroute` i powtarzające się przeskoki',
          detail:
            'Naprzemienny wzorzec przeskoków A-B-A-B w `traceroute vrf 10` potwierdza pętlę przekazywania. Natychmiast sprawdź, **który Edge jest właścicielem trasy w RIB** (`OMP 251` kontra `BGP 20` / `OSPF 110` / `EIGRP 170`), i zweryfikuj atrybuty ochrony przed pętlami (`AS_PATH`, `SOO`, `DN-bit`, `domain-tag`).'
        },
        {
          term: 'Diagnozowanie nieoptymalnych objazdów',
          detail:
            'Objazd (hairpin) występuje, gdy ruch między oddziałami niespodziewanie przechodzi przez koncentrator DC z powodu braku bezpośredniego tunelu, zbyt szerokiej polityki sterowania Hub-and-Spoke lub zapasowej trasy `0.0.0.0/0` nadpisującej bardziej szczegółowy prefiks oddziału.'
        },
        {
          term: 'IOS-XE `debug platform condition` Packet-Trace',
          detail:
            'Gdy liczniki wyglądają poprawnie, a przepływy po cichu zawodzą, **Cisco IOS-XE Packet-Trace** przechwytuje dokładne interfejsy wejściowe/wyjściowe, zastosowane polityki danych SD-WAN, translację NAT oraz kody przyczyn odrzucenia (`Drop: FwDrop`, `Drop: NoRoute`, `Drop: NatFail`) przy minimalnym obciążeniu CPU.'
        }
      ],
      architectureDetails: [
        {
          title: '4-etapowy deterministyczny schemat triażu',
          detail:
            'Zawsze wykonuj kroki w kolejności: **(1)** Porównaj `show sdwan omp routes vpn 10 <dst>` na Edge źródłowym, vSmart i Edge docelowym; **(2)** Zweryfikuj `show ip route vrf 10 <dst>` (AD i next-hop) na obu Edge w DC; **(3)** Prześledź faktyczne przeszukanie pakietu poleceniem `show ip cef vrf 10 <dst> detail`; **(4)** Przechwyć dwukierunkowe pakiety narzędziem Packet-Trace, aby wykryć asymetrię.'
        },
        {
          title: 'Rozróżnianie wahań płaszczyzny sterowania od pętli płaszczyzny danych',
          detail:
            'Szybko zmieniające się numery sekwencji/wersji `OMP` i rosnące co sekundę liczniki `updates` BGP wskazują na **pętlę sprzężenia zwrotnego wzajemnej redystrybucji** (niestabilność płaszczyzny sterowania). Stabilne trasy z powtarzającymi się przeskokami `traceroute` wskazują na **statyczną lub PBR-ową pętlę przekazywania**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze nakładaj ścisłe warunki dopasowania IP/interfejsu w IOS-XE `debug platform condition` przed uruchomieniem Packet-Trace na obciążonym routerze koncentratora. Niefiltrowane przechwytywanie może obciążyć CPU/pamięć i pogorszyć przepustowość ruchu produkcyjnego.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze kończ sesję Packet-Trace poleceniami `debug platform packet-trace stop` oraz `clear platform condition all`. Jeśli aktywna pętla redystrybucji zagraża stabilności koncentratora, przerwij ją natychmiast, wyłączając podejrzaną **redystrybucję BGP/OSPF po stronie usług** (`no redistribute omp`) najpierw na zapasowym koncentratorze.'
        }
      ],
      cliTitles: [
        'Zestaw weryfikacji pętli i asymetrii w 4 płaszczyznach (Simulated evidence)',
        'Celowany IOS-XE Packet-Trace dla cichych odrzuceń (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show platform packet-trace summary` wyświetla dokładne interfejsy wejściowe/wyjściowe oraz werdykt `FWD`/`DROP` (np. `DROP: NatFail` lub `FWD: Tunnel1001`). Zgodne identyfikatory Edge w kierunku tam i z powrotem potwierdzają symetrię.',
      troubleshooting: [
        {
          symptom: 'Obciążenie CPU płaszczyzny sterowania rośnie do 80–90% na koncentratorach z dwoma Edge przy rosnących licznikach aktualizacji BGP/OMP',
          causes: [
            'Pętla wzajemnej redystrybucji między OMP (AD 251) a BGP/OSPF/EIGRP po stronie usług nieustannie przerzucająca własność tras.'
          ],
          resolution: [
            'Tymczasowo przerwij pętlę, usuwając `redistribute omp` na DC-Edge-2 w celu ustabilizowania płaszczyzn sterowania.',
            'Dodaj brakujące filtrowanie `overlay-as`, `SOO`, `DN-bit`/`domain-tag` lub `omp-tag` przed ponownym włączeniem redystrybucji na dwóch Edge.'
          ]
        },
        {
          symptom: 'Ping między oddziałami kończy się powodzeniem z RTT 95 ms zamiast oczekiwanego bezpośredniego RTT 12 ms',
          causes: [
            'Brak bezpośredniego tunelu BFD między oddziałami (symetryczny NAT/zapora blokuje UDP 12346), co wymusza ruch przez koncentrator.',
            'Centralna polityka sterowania wymusza przepisanie TLOC w modelu Hub-and-Spoke.'
          ],
          resolution: [
            'Sprawdź `show sdwan bfd sessions` pod kątem brakującej bezpośredniej pary TLOC między oddziałami.',
            'Zweryfikuj `show sdwan omp routes vpn 10 <peer-branch> detail`, aby ustalić, czy TLOC kolejnego przeskoku to zdalny oddział, czy koncentrator.'
          ]
        }
      ],
      labExercise: {
        title: 'Lab: Ćwiczenie triażu w 4 płaszczyznach — pętla, objazd i asymetria',
        objectives: [
          'Sklasyfikować trzy symulowane symptomy według płaszczyzny (OMP / RIB / CEF / Firewall)',
          'Przygotować dokładne polecenia przechwytywania Packet-Trace i obowiązkowego czyszczenia'
        ],
        steps: [
          'Mając Symptom A (traceroute A-B-A-B), Symptom B (95 ms RTT między oddziałami) oraz Symptom C (SYN-ACK odrzucony na zaporze DC), przyporządkuj każdy do jego źródłowej płaszczyzny.',
          'Wypisz dokładne 3 polecenia `show`, które uruchomisz jako pierwsze dla każdego symptomu.',
          'Napisz zawężony warunek `debug platform condition` oraz blok obowiązkowego czyszczenia dla pojedynczego błędnego przepływu `10.50.10.10/32`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak najszybciej rozpoznać, czy awaria koncentratora z dwoma Edge to pętla przekazywania, czy pętla wahań płaszczyzny sterowania?',
          a: 'B1-B2: Sprawdź, czy tablica routingu stale się zmienia, czy pozostaje nieruchoma, gdy pakiety odbijają się tam i z powrotem. Szczegóły Senior: Rosnące tempo aktualizacji BGP/OMP i zmieniający się wiek tras wskazują na wahania wzajemnej redystrybucji. Stabilne trasy z powtarzającymi się przeskokami A-B-A-B w `traceroute` wskazują na statyczną, PBR-ową lub płaszczyzny danych pętlę przekazywania.'
        },
        {
          q: 'Dlaczego `show ip cef vrf 10` ma znaczenie nawet po sprawdzeniu `show sdwan omp routes`?',
          a: 'B1-B2: Ponieważ OMP pokazuje to, czego router się nauczył, a CEF pokazuje, dokąd faktycznie wysyła pakiety w tej chwili. Szczegóły Senior: Prefiks może wyglądać poprawnie w OMP, ale zostać nadpisany w RIB przez protokół o niższym AD (np. BGP 20, OSPF 110, static 1) lub przekierowany przez lokalny PBR/politykę danych przed przekazaniem przez CEF.'
        },
        {
          q: 'Jakie polecenia czyszczące są obowiązkowe po uruchomieniu IOS-XE Packet-Trace w produkcji?',
          a: 'B1-B2: Musisz zatrzymać śledzenie i wyczyścić warunki dopasowania, aby router nie pozostawał pod dodatkowym obciążeniem. Szczegóły Senior: Wykonaj `debug platform packet-trace stop`, `debug platform condition stop` i `clear platform condition all` natychmiast po odtworzeniu problemu, aby uniknąć zalegających buforów pakietów lub przypadkowych przyszłych wyzwoleń.'
        },
        {
          q: 'Jak wyizolować jednokierunkowe odrzucenie na zaporze stanowej spowodowane asymetrycznym routingiem w 60 sekund?',
          a: 'B1-B2: Prześledź ścieżkę od klienta do serwera oraz od serwera z powrotem do klienta i porównaj, przez które routery przechodzą. Szczegóły Senior: Sprawdź `show sdwan omp routes` w oddziale (koncentrator w przód) oraz `show ip route vrf 10` na rdzeniu DC (koncentrator powrotny). Każda rozbieżność identyfikatorów Edge w przód i wstecz przy wpiętej zaporze stanowej natychmiast wyjaśnia resety/zawieszenia TCP.'
        }
      ]
    }
  );
})();
