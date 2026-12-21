// Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module G Localization (12 Topics)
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
    'evpn-bum-arp-mobility',
    {
      name: 'Реплікація BUM, придушення ARP та мобільність кінцевих точок',
      summary:
        'Обробка BUM в оверлеї EVPN, Head-End / Ingress Replication (Type-3 IMET), мультикаст в underlay (PIM ASM Anycast-RP проти BiDir PIM), придушення ARP і IPv6 ND за RFC 9161, розмежування навчання control plane і data plane, сценарії мобільності vMotion, таймери блокування дублікатів MAC/IP, застарілі та мовчазні хости, політики unknown unicast і траблшутинг тімінгу ESXi/Linux.'
    },
    {
      name: 'Replikacja BUM, tłumienie ARP i mobilność punktów końcowych',
      summary:
        'Obsługa ruchu BUM w nakładce EVPN, Head-End / Ingress Replication (Type-3 IMET), multicast w underlay (PIM ASM Anycast-RP vs BiDir PIM), tłumienie ARP i IPv6 ND według RFC 9161, rozdzielenie uczenia control plane i data plane, sekwencje mobilności vMotion, timery zamrażania duplikatów MAC/IP, nieaktualne i ciche hosty, polityki unknown unicast oraz diagnostyka teamingu ESXi/Linux.'
    }
  );

  // =========================================================================
  // 1. evpn5d2b-bum-traffic-fundamentals
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-traffic-fundamentals',
    {
      title: 'Трафік BUM усередині оверлею EVPN проти класичного флудінгу Layer 2',
      designBrief:
        'Порівняйте проходження кадрів Broadcast, Unknown Unicast та Multicast (BUM) через IP-маршрутизований underlay BGP EVPN-VXLAN і класичний комутований домен STP/VLAN Layer 2 та зрозумійте, чому придушення BUM не скасовує потреби в детермінованій реплікації.',
      overview:
        'Хоча **BGP EVPN** замінює класичне data-plane навчання flood-and-learn для відомих unicast-вузлів, сегменти Ethernet Layer 2 усе одно генерують кадри **Broadcast, Unknown Unicast та Multicast (BUM)** — наприклад DHCP Discover, запити ARP/ND до некешованих хостів, heartbeat-пакети кластерів і link-local мультикаст-додатки. У традиційній мережі Layer 2 комутатори розсилають BUM-кадри в усі активні порти VLAN через транки STP, створюючи загальнофабричний радіус ураження та шторми TCN. В оверлеї EVPN-VXLAN на **Cisco Nexus 9000** вхідний VTEP інкапсулює BUM-кадри з **L2VNI** сегмента та реплікує їх через IP underlay лише тим віддаленим VTEP, які беруть участь саме в цьому L2VNI.',
      keyConcepts: [
        {
          term: 'Три окремі класи трафіку BUM',
          detail: '**Broadcast** (`ff:ff:ff:ff:ff:ff`, зокрема ARP, DHCPv4, WoL), **Unknown Unicast** (кадри на нелокальний MAC, відсутній у таблиці MAC вхідного Leaf) та **Layer 2 Multicast** (наприклад `01:00:5e:xx:xx:xx` для IPv4 чи `33:33:xx:xx:xx:xx` для IPv6 ND/мультикасту) використовують спільний конвеєр реплікації BUM у межах L2VNI.'
        },
        {
          term: 'Обмежена межа реплікації на рівні L2VNI',
          detail: 'На відміну від класичних транків 802.1Q, де невідфільтровані VLAN розливають BUM через ядро, EVPN привʼязує реплікацію BUM виключно до VTEP цього **L2VNI** — через маршрути EVPN Type 3 (Ingress Replication) або підписки на `mcast-group` в underlay.'
        },
        {
          term: 'Правило Split-Horizon через ядро VXLAN',
          detail: 'Кожен VTEP застосовує split-horizon за RFC 7432/7348: кадр BUM, отриманий через тунель VXLAN NVE від віддаленого VTEP, декапсулюється і флудиться **лише** в локальні порти доступу цього VLAN, але ніколи не інкапсулюється назад у тунелі NVE.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр локального доступу та інкапсуляції в оверлей',
          detail: 'Коли порт доступу отримує BUM-кадр у VLAN 110, привʼязаному до L2VNI 10110, ASIC Cloud Scale на Nexus 9000 локально флудить його в порти VLAN 110 і водночас передає копію рушію реплікації NVE (як набір unicast-копій або один зовнішній мультикаст-пакет на `mcast-group` L2VNI).'
        },
        {
          title: 'Декапсуляція BUM у парі vPC VTEP і правило Peer-Link',
          detail: 'У парі vPC VTEP зі спільним Anycast VTEP loopback пакет underlay мультикасту або unicast IR надходить лише до одного вузла vPC (обраного декапсулятора або цілі ECMP). Цей вузол пересилає його в локальні orphan-порти й через peer-link, а партнер застосовує **правило запобігання петлям vPC Peer-Link**, щоб двопідключені сервери не отримували дублікатів BUM.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Увімкнення `suppress-arp` зменшує кількість широкомовних ARP-запитів, але **не** усуває BUM-трафік повністю: DHCP, mDNS, VRRP/кластерні heartbeat-пакети, unknown unicast і мультикаст IPv6 усе одно залежать від справної реплікації BUM. Налаштування L2VNI без `ingress-replication protocol bgp` або `mcast-group` тихо відкидає весь міжвузловий BUM-трафік.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною режиму реплікації BUM на робочому L2VNI перевірте тестовий VLAN/L2VNI (`vn-segment 10999`) на двох Leaf, переконайтеся у стані `show nve peers` і `show nve vni` та збережіть `checkpoint pre-bum-change`, щоб `rollback running-config checkpoint pre-bum-change` миттєво повернув привʼязку NVE.'
        }
      ],
      cliTitles: [
        'Перевірка режиму реплікації BUM для L2VNI та стану NVE-сусідів (Simulated evidence)',
        'Перевірка лічильників флудінгу access-to-NVE та відкидань L2VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` показує кожен активний L2VNI у стані `Up` із валідною `Mcast-Group` (`239.1.1.10`) або режимом `IR-BGP`, `show l2route evpn imet all` перелічує віддалені IP VTEP (`10.255.0.11`, `10.255.0.12`) для L2VNI `10110`, а `show nve vni 10110 counters` фіксує ненульову інкапсуляцію TX/RX multicast/broadcast без зростання drop-лічильників.',
      comparisonTable: {
        title: 'Традиційний флудінг Layer 2 проти обробки BUM в оверлеї BGP EVPN-VXLAN',
        headers: ['Параметр', 'Традиційна комутація 802.1Q / STP', 'Оверлей BGP EVPN-VXLAN'],
        rows: [
          ['Механізм вивчення MAC', 'Data-plane flood-and-learn на всіх лінках', 'Control-plane BGP Type-2 + обмежений Type-3/Multicast BUM'],
          ['Запобігання петлям', 'STP блокує резервні фізичні аплінки', 'Маршрутизований ECMP underlay + правило split-horizon NVE'],
          ['Охоплення флудінгу', 'Усі активні транки STP із цим VLAN', 'Лише VTEP, налаштовані під конкретний L2VNI'],
          ['Навантаження ARP-broadcast', 'Розсилається всім хостам і комутаторам VLAN', 'Локально перехоплюється кешем придушення ARP за RFC 9161'],
          ['Вплив TCN в underlay', 'Скидання MAC по всьому домену L2', 'Ізольовано до конкретного порту/VTEP через відкликання BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Широкомовні ARP і DHCP Discover працюють на локальних портах Leaf-1, але не доходять до хостів на Leaf-2 у тому ж VLAN 110',
          causes: [
            'L2VNI 10110 під `interface nve1` не має ані `mcast-group`, ані `ingress-replication protocol bgp`.',
            'VLAN 110 не має `vn-segment 10110` або вимкнений/призупинений на Leaf-2, що блокує Type-3 IMET чи підписку multicast.'
          ],
          resolution: [
            'Виконайте `show nve vni 10110` на обох Leaf і підтвердьте `Mode: L2` та активний режим реплікації (`IR-BGP` або `239.x.x.x`).',
            'Переконайтеся, що `vlan 110` має `vn-segment 10110`, `state active` і принаймні один активний порт чи SVI, що підіймає VLAN.'
          ]
        },
        {
          symptom: 'Двопідключений сервер vPC отримує дублікати кожного широкомовного BUM-кадру',
          causes: [
            'Peer-link vPC упав або стався split-brain `peer-keepalive`, що вимкнуло фільтрацію split-horizon vPC.',
            'Обидва вузли vPC помилково налаштовані з різними IP на NVE loopback замість спільного вторинного Anycast VTEP IP.'
          ],
          resolution: [
            'Перевірте `show vpc brief` і `show nve interface nve 1`, щоб підтвердити активний та однаковий вторинний Anycast VTEP IP на обох вузлах.',
            'Відновіть цілісність vPC peer-link і перевірте статус `success` у `show vpc consistency-parameters global`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження меж BUM в EVPN проти класичного флудінгу STP',
        objectives: [
          'Привʼязати локальні BUM-кадри VLAN до груп реплікації NVE L2VNI',
          'Перевірити ізоляцію split-horizon через тунелі NVE та vPC peer-link'
        ],
        steps: [
          'Перевірте `show nve vni` і `show vlan id 110` на Leaf-1 та Leaf-3, де Leaf-3 НЕ обслуговує VLAN 110.',
          'Підтвердьте, що на Leaf-3 немає стану IMET/multicast для L2VNI 10110 і він не отримує BUM під час розсилки broadcast із Leaf-1.',
          'Згенеруйте тестовий broadcast на Leaf-1 і перевірте зростання лічильників `show nve vni 10110 counters` на Leaf-1 TX та Leaf-2 RX.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому фабриці EVPN-VXLAN усе ще потрібен механізм реплікації BUM, якщо BGP EVPN розповсюджує MAC-адреси в control plane?',
          a: 'B1-B2: Додатки все одно надсилають broadcast, multicast і кадри на невідомі MAC, які BGP не може повністю придушити. Деталі Senior: Маршрути EVPN Type-2 усувають flood-and-learn для відомого unicast, однак протоколи DHCP Discover, mDNS, heartbeat кластерів, IPv6 Router/Neighbor Discovery та unknown unicast для мовчазних хостів усе одно вимагають транспорту L2 BUM між усіма VTEP у межах L2VNI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як правило split-horizon NVE запобігає петлям пересилання Layer 2 в оверлеї EVPN-VXLAN без Spanning Tree?',
          a: 'B1-B2: Комутатор ніколи не відправляє пакет, отриманий із тунелю VXLAN, назад в інший тунель VXLAN. Деталі Senior: Оскільки всі VTEP утворюють логічний повний граф поверх IP underlay, пересилання декапсульованого BUM-кадру NVE назад до будь-якого NVE-сусіда створило б нескінченну петлю. Cloud Scale ASIC позначають тунельні кадри, дозволяючи флудінг лише в локальні порти Ethernet.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається в парі vPC VTEP, коли з віддаленого Leaf надходить BUM-кадр з underlay?',
          a: 'B1-B2: Лише один комутатор vPC приймає пакет і обережно пересилає його, щоб двопідключені сервери не отримали копій. Деталі Senior: Оскільки обидва vPC Leaf анонсують спільний Anycast VTEP IP, ECMP доставляє зовнішній VXLAN-пакет одному вузлу. Він пересилає його в локальні orphan-порти, порти vPC та через peer-link; парний комутатор блокує пересилання з peer-link в активні порти vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка типова помилка конфігурації призводить до того, що придушення ARP маскує зламану реплікацію BUM до збою сервісу?',
          a: 'B1-B2: Придушення ARP дає пінгу працювати, приховуючи несправність широкомовного трафіку на кшталт DHCP. Деталі Senior: Коли `suppress-arp` відповідає на ARP локально з маршрутів Type-2 MAC-IP, базовий unicast працює навіть за зламаних дерев PIM `mcast-group` чи реплікації Type-3 IMET. Аварія проявляється пізніше під час відмови DHCP, кластерного мультикасту або unknown unicast.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Ruch BUM wewnątrz nakładki EVPN a tradycyjne zalewanie Layer 2',
      designBrief:
        'Porównaj sposób przesyłania ramek Broadcast, Unknown Unicast oraz Multicast (BUM) przez routowany w IP underlay BGP EVPN-VXLAN względem klasycznej domeny przełączanej STP/VLAN Layer 2 i wyjaśnij, dlaczego tłumienie BUM nie eliminuje potrzeby deterministycznej replikacji.',
      overview:
        'Chociaż **BGP EVPN** zastępuje klasyczne uczenie data-plane flood-and-learn dla znanych hostów unicast, segmenty Ethernet Layer 2 nadal generują ramki **Broadcast, Unknown Unicast oraz Multicast (BUM)** — takie jak DHCP Discover, zapytania ARP/ND o niebuforowane hosty, pakiety heartbeat klastrów czy ruch multicast link-local. W tradycyjnej sieci Layer 2 przełączniki zalewają ramkami BUM wszystkie porty przekazujące w VLAN przez trunki STP, tworząc rozległą domenę awarii i burze TCN. W nakładce EVPN-VXLAN na **Cisco Nexus 9000** wejściowy VTEP kapsułkuje ramki BUM z identyfikatorem **L2VNI** segmentu i replikuje je przez underlay IP wyłącznie do zdalnych VTEP uczestniczących w tym konkretnym L2VNI.',
      keyConcepts: [
        {
          term: 'Trzy odrębne klasy ruchu BUM',
          detail: '**Broadcast** (`ff:ff:ff:ff:ff:ff`, np. ARP, DHCPv4, WoL), **Unknown Unicast** (ramki do nielokalnego adresu MAC nieobecnego w tablicy MAC wejściowego Leaf) oraz **Layer 2 Multicast** (np. `01:00:5e:xx:xx:xx` dla IPv4 lub `33:33:xx:xx:xx:xx` dla IPv6 ND/multicast) współdzielą potok replikacji BUM w ramach L2VNI.'
        },
        {
          term: 'Zakres replikacji ograniczony do L2VNI',
          detail: 'W przeciwieństwie do klasycznych trunków 802.1Q, gdzie źle odfiltrowane sieci VLAN rozlewają ruch BUM przez przełączniki rdzeniowe, EVPN wiąże replikację BUM wyłącznie z VTEP aktywnie obsługującymi dany **L2VNI** — poprzez trasy EVPN Type 3 (Ingress Replication) lub subskrypcje `mcast-group` w underlay.'
        },
        {
          term: 'Reguła Split-Horizon w rdzeniu VXLAN',
          detail: 'Każdy VTEP egzekwuje zasadę split-horizon według RFC 7432/7348: ramka BUM odebrana przez tunel VXLAN NVE ze zdalnego VTEP jest dekapsulowana i zalewana **wyłącznie** do lokalnych portów dostępowych w tym VLAN, nigdy z powrotem w nakładkę NVE.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok lokalnego dostępu i kapsułkowania w nakładce',
          detail: 'Gdy port dostępowy odbierze ramkę BUM w VLAN 110 zmapowanym na L2VNI 10110, układ Cloud Scale ASIC na Nexus 9000 zalewa ją lokalnie na porty VLAN 110 i jednocześnie kieruje kopię do silnika replikacji NVE (jako powielone kopie unicast lub jeden zewnętrzny pakiet multicast na `mcast-group` L2VNI).'
        },
        {
          title: 'Dekapsulacja BUM w parze vPC VTEP i reguła Peer-Link',
          detail: 'W parze vPC VTEP współdzielącej adres loopback Anycast VTEP pakiet multicast z underlay lub unicast IR dociera tylko do jednego partnera vPC (wybranego dekapsulatora lub celu ECMP). Ten partner zalewa lokalne porty orphan i peer-link, a drugi partner egzekwuje **regułę unikania pętli vPC Peer-Link**, aby hosty dual-homed nie dostawały duplikatów BUM.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Włączenie `suppress-arp` redukuje rozgłoszenia ARP, ale **nie** eliminuje ruchu BUM: DHCP, mDNS, pakiety heartbeat VRRP/klastrów, unknown unicast oraz multicast IPv6 nadal zależą od sprawnej replikacji BUM. Konfiguracja L2VNI bez `ingress-replication protocol bgp` ani `mcast-group` powoduje ciche odrzucanie całego ruchu BUM między Leafami.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed zmianą trybu replikacji BUM na produkcyjnym L2VNI przetestuj konfigurację w wydzielonym VLAN/L2VNI (`vn-segment 10999`) między dwoma Leafami, sprawdź `show nve peers` i `show nve vni` oraz zachowaj `checkpoint pre-bum-change`, aby `rollback running-config checkpoint pre-bum-change` czysto przywrócił ustawienia NVE.'
        }
      ],
      cliTitles: [
        'Inspekcja trybu replikacji BUM dla L2VNI oraz stanu sąsiadów NVE (Simulated evidence)',
        'Sprawdzanie liczników zalewania access-to-NVE i odrzuceń L2VNI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` prezentuje każdy aktywny L2VNI w stanie `Up` z poprawną grupą `Mcast-Group` (`239.1.1.10`) lub trybem `IR-BGP`, `show l2route evpn imet all` wymienia zdalne adresy IP VTEP (`10.255.0.11`, `10.255.0.12`) dla L2VNI `10110`, a `show nve vni 10110 counters` potwierdza niezerową inkapsulację TX/RX multicast/broadcast bez wzrostu odrzuceń.',
      comparisonTable: {
        title: 'Tradycyjne zalewanie Layer 2 vs obsługa BUM w nakładce BGP EVPN-VXLAN',
        headers: ['Wymiar', 'Tradycyjne przełączanie 802.1Q / STP', 'Nakładka BGP EVPN-VXLAN'],
        rows: [
          ['Mechanizm uczenia MAC', 'Data-plane flood-and-learn na wszystkich łączach', 'Control-plane BGP Type-2 + ograniczony Type-3/Multicast BUM'],
          ['Zapobieganie pętlom', 'STP blokuje nadmiarowe łącza w górę', 'Routowany ECMP underlay + reguła split-horizon NVE'],
          ['Zasięg zalewania', 'Wszystkie aktywne w STP trunki z tym VLAN', 'Wyłącznie VTEP skonfigurowane dla danego L2VNI'],
          ['Obciążenie broadcastem ARP', 'Zalewane do każdego hosta i przełącznika w VLAN', 'Lokalnie przechwytywane przez pamięć tłumienia ARP RFC 9161'],
          ['Skutek TCN w underlay', 'Czyszczenie MAC w całej domenie L2', 'Izolowane do portu/VTEP przez wycofanie trasy BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rozgłoszenia ARP i DHCP Discover działają lokalnie na portach Leaf-1, ale nie docierają do hostów na Leaf-2 w tym samym VLAN 110',
          causes: [
            'L2VNI 10110 pod `interface nve1` nie posiada ani `mcast-group`, ani `ingress-replication protocol bgp`.',
            'VLAN 110 nie ma `vn-segment 10110` lub jest wyłączony/zawieszony na Leaf-2, co blokuje Type-3 IMET albo dołączenie multicast.'
          ],
          resolution: [
            'Uruchom `show nve vni 10110` na obu Leafach i potwierdź `Mode: L2` oraz aktywny tryb replikacji (`IR-BGP` lub `239.x.x.x`).',
            'Zweryfikuj, czy `vlan 110` ma `vn-segment 10110`, `state active` oraz przynajmniej jeden aktywny port lub SVI podnoszący VLAN.'
          ]
        },
        {
          symptom: 'Serwer podłączony przez vPC odbiera duplikaty każdej ramki rozgłoszeniowej BUM',
          causes: [
            'Łącze vPC peer-link padło lub wystąpił split-brain `peer-keepalive`, wyłączając filtrowanie split-horizon vPC.',
            'Oba przełączniki vPC zostały błędnie skonfigurowane z różnymi adresami IP loopback NVE zamiast wspólnego pomocniczego adresu Anycast VTEP.'
          ],
          resolution: [
            'Sprawdź `show vpc brief` oraz `show nve interface nve 1`, aby potwierdzić aktywny i identyczny pomocniczy Anycast VTEP IP na obu węzłach.',
            'Przywróć sprawność vPC peer-link i upewnij się, że `show vpc consistency-parameters global` raportuje `success`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie zasięgu BUM w EVPN względem klasycznego zalewania STP',
        objectives: [
          'Powiązać lokalne ramki BUM z VLAN z grupami replikacji NVE L2VNI',
          'Zweryfikować izolację split-horizon przez tunele NVE oraz vPC peer-link'
        ],
        steps: [
          'Sprawdź `show nve vni` i `show vlan id 110` na Leaf-1 oraz Leaf-3, gdzie Leaf-3 NIE obsługuje VLAN 110.',
          'Potwierdź, że Leaf-3 nie posiada żadnego stanu IMET/multicast dla L2VNI 10110 i nie odbiera ruchu BUM przy emisji broadcastu z Leaf-1.',
          'Wygeneruj syntetyczny broadcast na Leaf-1 i zweryfikuj przyrost liczników w `show nve vni 10110 counters` po stronie TX Leaf-1 i RX Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego sieć EVPN-VXLAN nadal potrzebuje mechanizmu replikacji BUM, skoro BGP EVPN rozsyła adresy MAC w control plane?',
          a: 'B1-B2: Aplikacje wciąż wysyłają rozgłoszenia, multicast oraz ramki na nieznane MAC, których BGP nie może całkowicie wyeliminować. Szczegóły Senior: Trasy EVPN Type-2 zastępują flood-and-learn dla znanego unicastu, lecz protokoły takie jak DHCP Discover, mDNS, pakiety heartbeat klastrów, IPv6 Router/Neighbor Discovery czy unknown unicast dla cichych hostów nadal wymagają transportu L2 BUM między wszystkimi VTEP w L2VNI.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób reguła split-horizon NVE zapobiega pętlom przekazywania Layer 2 w nakładce EVPN-VXLAN bez Spanning Tree?',
          a: 'B1-B2: Przełącznik nigdy nie wysyła pakietu odebranego z tunelu VXLAN z powrotem do innego tunelu VXLAN. Szczegóły Senior: Ponieważ wszystkie VTEP tworzą logiczny pełny splot nad routowanym underlayem IP, odesłanie dekapsulowanej ramki BUM z NVE do jakiegokolwiek sąsiada NVE stworzyłoby nieskończoną pętlę. Układy Cloud Scale ASIC oznaczają ramki z tuneli, zalewając je wyłącznie na lokalne porty Ethernet.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się w parze vPC VTEP, gdy z odległego Leafa dociera przez underlay ramka BUM?',
          a: 'B1-B2: Tylko jeden przełącznik vPC odbiera pakiet i ostrożnie go przekazuje, aby serwery dual-homed nie dostały duplikatów. Szczegóły Senior: Ponieważ oba Leafy vPC ogłaszają ten sam adres Anycast VTEP IP, ECMP dostarcza zewnętrzny pakiet VXLAN do jednego z nich. Ten przełącznik zalewa lokalne porty orphan, porty vPC i peer-link; partner blokuje przekazanie z peer-link na aktywne porty vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki częsty błąd konfiguracji sprawia, że tłumienie ARP maskuje niesprawną replikację BUM aż do awarii aplikacji?',
          a: 'B1-B2: Tłumienie ARP pozwala działać pingom, ukrywając problem z rozgłoszeniami takimi jak DHCP. Szczegóły Senior: Gdy `suppress-arp` odpowiada lokalnie na ARP na podstawie tras Type-2 MAC-IP, podstawowy ruch unicast działa mimo uszkodzonych drzew PIM `mcast-group` czy replikacji Type-3 IMET. Awaria ujawnia się później, gdy zawiedzie DHCP, multicast klastrowy lub unknown unicast.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 2. evpn5d2b-bum-ingress-replication
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-ingress-replication',
    {
      title: 'Head-End / Ingress Replication через маршрути EVPN Type-3 IMET і вартість розгалуження',
      designBrief:
        'Розгляньте, як EVPN Route Type 3 (Inclusive Multicast Ethernet Tag) динамічно формує списки Head-End Replication на VTEP в NX-OS без мультикасту в underlay, і оцініть накладні витрати на ASIC та аплінки.',
      overview:
        '**Ingress Replication (IR)** — також відома як Head-End Replication (HER) — прибирає PIM і стан мультикасту з IP underlay, змушуючи вхідний VTEP клонувати кожен BUM-кадр у серію окремих unicast-пакетів VXLAN, по одному для кожного віддаленого VTEP у тому самому L2VNI. Замість статичних списків `peer-ip`, як у старому flood-and-learn VXLAN, BGP EVPN автоматизує виявлення за допомогою **Route Type 3 (Inclusive Multicast Ethernet Tag / IMET)** з атрибутом **PMSI Tunnel Attribute (PTA)** типу 6 (`Ingress Replication`). Кожен Leaf будує вихідний список реплікації для L2VNI безпосередньо з імпортованих маршрутів Type-3.',
      keyConcepts: [
        {
          term: 'Маршрут EVPN Type 3 (IMET) і PMSI Tunnel Attribute',
          detail: 'NLRI Type-3 за RFC 7432 містить `RD + Ethernet Tag ID (0) + Originating Router IP`. Його **PMSI Tunnel Attribute (Attr 22)** кодує `Tunnel Type = 6 (Ingress Replication)`, `MPLS Label / VNI` (L2VNI) і `Tunnel Identifier` (Loopback IP VTEP), щоб віддалені Leaf автоматично наповнювали список реплікації NVE.'
        },
        {
          term: 'Нульові вимоги до мультикасту в underlay',
          detail: 'Spine і Leaf в underlay працюють лише на чистому unicast IGP/eBGP ECMP без PIM Sparse Mode, Rendezvous Point, MSDP чи IGMP/PIM snooping — це суттєво спрощує конфігурацію Spine і міжуендорну сумісність.'
        },
        {
          term: 'Розгалуження на вході та підсилення трафіку на лінках',
          detail: 'Якщо 40 VTEP ділять L2VNI 10110, потік BUM швидкістю 1 Gbps на Leaf-1 змушує логіку реплікації Leaf-1 створити 39 unicast-копій VXLAN, споживаючи 39 Gbps вихідної смуги аплінків Leaf-1 і масштабуючи трафік до Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конфігурація NX-OS і автоімпорт BGP RT',
          detail: 'У секції `interface nve1` кожен `member vni 10110` з `ingress-replication protocol bgp` ініціює генерацію маршруту EVPN Type-3 через `l2rib` із експортним Route Target з блоку `evpn -> vni 10110 l2`. Віддалені Leaf, що імпортують цей RT, додають VTEP IP в апаратний список IR NVE.'
        },
        {
          title: 'Апаратна багатопрохідна реплікація Cloud Scale ASIC',
          detail: 'Сучасні Nexus 9300-EX/FX/GX Cloud Scale ASIC виконують копіювання апаратно через внутрішні рушії реплікації без навантаження на CPU. Проте надвелика кількість VTEP на L2VNI (>128 сусідів) усе одно витрачає апаратні таблиці Met/OIF і створює мікросплески на аплінках.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте `ingress-replication protocol bgp` на одних Leaf із `mcast-group` на інших Leaf для **одного й того самого L2VNI** — така розбіжність призводить до асиметричної або втраченої доставки BUM між вузлами IR і multicast.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час міграції L2VNI з IR на мультикаст underlay (або навпаки) виконуйте зміну у вікні обслуговування одночасно на всіх залучених VTEP через автоматизацію чи `checkpoint`, а потім переконайтеся через `show bgp l2vpn evpn route-type 3`, що PTA Tunnel Type однаковий на всіх Leaf.'
        }
      ],
      cliTitles: [
        'Налаштування EVPN Type-3 Ingress Replication в NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка Type-3 IMET NLRI, PMSI Tunnel Type 6 та списку IR-сусідів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 3 detail` показує `PMSI Tunnel Attribute: Tunnel Type: Ingress Replication (6)` з VNI `10110` та віддаленим VTEP IP `10.255.0.12`, тоді як `show l2route evpn imet all` і `show nve peers` підтверджують наявність усіх активних VTEP VLAN 110 у списку unicast-реплікації IR.',
      comparisonTable: {
        title: 'Масштабування Ingress Replication (Type-3 IMET) залежно від розміру фабрики',
        headers: ['VTEP в одному L2VNI', 'Копії з вихідного Leaf', 'Смуга аплінка на 100 Mbps BUM', 'Апаратний і операційний ризик'],
        rows: [
          ['10 Leaf', '9 unicast VXLAN-копій', '900 Mbps на виході джерела', 'Незначний на аплінках 25G/100G'],
          ['32 Leaf', '31 unicast VXLAN-копія', '3.1 Gbps на виході джерела', 'Помірні мікросплески під час PXE/ARP-штормів'],
          ['64 Leaf', '63 unicast VXLAN-копії', '6.3 Gbps на виході джерела', 'Помітні черги на аплінках при інтенсивному мультикасті'],
          ['128+ Leaf', '127+ unicast VXLAN-копій', '12.7+ Gbps на виході джерела', 'Висока перевантаженість; потрібен Underlay Multicast або звуження VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалений VTEP є в `show bgp l2vpn evpn route-type 3`, але відсутній у `show nve peers`',
          causes: [
            'Невідповідність Route Target у `evpn -> vni 10110 l2` не дає BGP EVPN імпортувати Type-3 у L2RIB.',
            'IP віддаленого VTEP із PMSI Tunnel Attribute недосяжний у таблиці маршрутизації underlay (`show ip route <vtep-ip>`).'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn route-type 3 detail`, щоб звірити імпортовані RT з локальною політикою `vni 10110 l2`.',
            'Перевірте `/32` звʼязність до VTEP IP в underlay та наявність `host-reachability protocol bgp` під `interface nve1`.'
          ]
        },
        {
          symptom: 'Значні вихідні втрати на аплінках Leaf-1 до Spine під час масової PXE-мультикаст розгортки ОС на 60 Leaf',
          causes: [
            'L2VNI використовує `ingress-replication protocol bgp`, через що Leaf-1 клонує кожен мультикаст-кадр 59 разів через свої аплінки.',
            'Однопотоковий хеш зовнішнього UDP спрямовує більшість копій на один Spine або вичерпує буфери виходу.'
          ],
          resolution: [
            'Перевірте `show interface ethernet1/49-54 counters errors` і `show nve vni <vni> counters` під час передачі.',
            'Переведіть L2VNI з великим розгалуженням мультикасту на `mcast-group` в underlay або обмежте PXE/мультикаст VLAN меншою кількістю Leaf.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аналіз маршрутів Type-3 IMET і мультиплікації реплікації',
        objectives: [
          'Перевірити атрибути PMSI Tunnel Type 6 у BGP EVPN на NX-OS',
          'Підтвердити автоматичне видалення IR-сусіда після вимкнення L2VNI на Leaf'
        ],
        steps: [
          'Увімкніть `ingress-replication protocol bgp` під `member vni 10110` на Leaf-1 і Leaf-2 та перевірте `show bgp l2vpn evpn route-type 3 detail`.',
          'Переконайтеся, що `PMSI Tunnel Attribute` кодує Tunnel Type `6`, VNI `10110` і source loopback IP NVE.',
          'Вимкніть VLAN 110 на Leaf-2 (`vlan 110 -> shutdown`) і простежте відкликання Type-3 IMET та зникнення запису з `show l2route evpn imet all` на Leaf-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Як BGP EVPN автоматично формує списки сусідів для Ingress Replication без статичного налаштування VTEP?',
          a: 'B1-B2: Кожен комутатор анонсує маршрут BGP Type-3 із переліком сегментів VXLAN, які він обслуговує. Деталі Senior: Коли L2VNI активується з `ingress-replication protocol bgp`, NX-OS генерує маршрут EVPN Type-3 IMET із PMSI Tunnel Attribute (Tunnel Type 6), де вказані його VTEP IP та L2VNI. Віддалені Leaf із відповідним Route Target автоматично додають цей VTEP у список реплікації.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Ingress Replication не працює, якщо інженер забув блок `evpn -> vni <id> l2`, навіть коли `member vni` прописаний під `interface nve1`?',
          a: 'B1-B2: Без секції `evpn` для VNI NX-OS не має Route Distinguisher і Route Target для обміну Type-3 у BGP. Деталі Senior: `interface nve1` керує тунелем data plane, тоді як `evpn -> vni <id> l2` задає політики RD і RT, через які L2RIB експортує та імпортує маршрути Type-2 і Type-3 у MP-BGP. Відсутність цього блоку зупиняє динамічне виявлення сусідів.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Де саме виникає штраф за пропускну здатність під час Head-End Replication і як із ним взаємодіє ECMP?',
          a: 'B1-B2: Вхідний Leaf мусить відправляти окрему копію кожному комутатору призначення, множачи трафік на своїх аплінках. Деталі Senior: Для N віддалених VTEP у L2VNI вхідний Leaf створює N unicast-пакетів VXLAN; кожна копія має інший зовнішній IP призначення VTEP, тому ECMP може розкладати копії між різними Spine, але аплінки вхідного Leaf однаково несуть у N разів більший потік BUM.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо Leaf-1 використовує `ingress-replication protocol bgp`, а Leaf-2 налаштований із `mcast-group 239.1.1.10` для того самого L2VNI?',
          a: 'B1-B2: Широкомовний трафік зламається в одному або обох напрямках через несумісні площини реплікації. Деталі Senior: Leaf-2 може не генерувати Type-3 із Tunnel Type 6 (або лише підпишеться на `239.1.1.10` через PIM), тоді як Leaf-1 ніколи не приєднається до дерева PIM. У результаті BUM-кадри з Leaf-2 на `239.1.1.10` не дійдуть до Leaf-1.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Head-End / Ingress Replication przez trasy EVPN Type-3 IMET oraz koszt rozgałęzienia',
      designBrief:
        'Przeanalizuj, w jaki sposób EVPN Route Type 3 (Inclusive Multicast Ethernet Tag) dynamicznie buduje listy Head-End Replication na VTEP w NX-OS bez routingu multicast w underlayu, i oszacuj obciążenie układów ASIC oraz łączy w górę.',
      overview:
        '**Ingress Replication (IR)** — nazywane też Head-End Replication (HER) — eliminuje PIM i stan multicast z warstwy IP underlay, zlecając wejściowemu VTEP sklonowanie każdej ramki BUM na osobne pakiety unicast VXLAN, po jednym dla każdego zdalnego VTEP w tym samym L2VNI. Zamiast statycznych list `peer-ip` znanych z klasycznego flood-and-learn VXLAN, BGP EVPN automatyzuje odkrywanie sąsiadów za pomocą **Route Type 3 (Inclusive Multicast Ethernet Tag / IMET)** niosącego atrybut **PMSI Tunnel Attribute (PTA)** o typie tunelu 6 (`Ingress Replication`). Każdy Leaf buduje wyjściową listę replikacji L2VNI wprost z zaimportowanych tras Type-3.',
      keyConcepts: [
        {
          term: 'EVPN Route Type 3 (IMET) i atrybut PMSI Tunnel Attribute',
          detail: 'NLRI Type-3 według RFC 7432 zawiera `RD + Ethernet Tag ID (0) + Originating Router IP`. Jego **PMSI Tunnel Attribute (Attr 22)** koduje `Tunnel Type = 6 (Ingress Replication)`, `MPLS Label / VNI` (L2VNI) oraz `Tunnel Identifier` (Loopback IP VTEP), aby zdalne Leafy automatycznie uzupełniały listę replikacji NVE.'
        },
        {
          term: 'Brak wymagań multicastowych w underlayu',
          detail: 'Przełączniki Spine i Leaf w underlayu używają czystego unicast IGP/eBGP ECMP bez PIM Sparse Mode, Rendezvous Point, MSDP ani IGMP/PIM snooping — co znacząco upraszcza konfigurację Spine i współpracę wielowendorową.'
        },
        {
          term: 'Koszt rozgałęzienia (fan-out) i zwielokrotnienie ruchu na łączach',
          detail: 'Gdy 40 VTEP współdzieli L2VNI 10110, strumień BUM 1 Gbps na Leaf-1 zmusza logikę replikacji Leaf-1 do wygenerowania 39 kopii unicast VXLAN, zużywając 39 Gbps pasma wyjściowego na uplinkach Leaf-1 oraz zwielokrotniając ruch do Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Konfiguracja NX-OS i automatyczny import BGP RT',
          detail: 'Pod `interface nve1` każdy `member vni 10110` z opcją `ingress-replication protocol bgp` zleca procesowi `l2rib` wygenerowanie trasy EVPN Type-3 oznaczonej eksportowym Route Target z sekcji `evpn -> vni 10110 l2`. Zdalne Leafy importujące ten RT dodają IP VTEP do sprzętowej listy IR na NVE.'
        },
        {
          title: 'Sprzętowa replikacja wieloprzebiegowa w Cloud Scale ASIC',
          detail: 'Nowoczesne układy Cloud Scale ASIC w Nexus 9300-EX/FX/GX wykonują powielanie sprzętowo poprzez wewnętrzne silniki replikacji bez angażowania CPU. Mimo to bardzo duża liczba VTEP na jeden L2VNI (>128 sąsiadów) nadal zużywa sprzętowe tablice Met/OIF i powoduje mikroskoki ruchu na uplinkach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj `ingress-replication protocol bgp` na jednej grupie Leafów z `mcast-group` na innych Leafach dla **tego samego L2VNI** — taka rozbieżność powoduje asymetryczne lub całkowicie czarnodziurowe dostarczanie BUM między VTEP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Migrując L2VNI z IR na multicast underlay (lub odwrotnie), wykonuj zmianę w oknie serwisowym jednocześnie na wszystkich uczestniczących VTEP za pomocą automatyzacji lub `checkpoint`, i zweryfikuj w `show bgp l2vpn evpn route-type 3` jednolitość PTA Tunnel Type na każdym Leafie.'
        }
      ],
      cliTitles: [
        'Konfiguracja EVPN Type-3 Ingress Replication w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja Type-3 IMET NLRI, PMSI Tunnel Type 6 i listy partnerów IR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 3 detail` wyświetla `PMSI Tunnel Attribute: Tunnel Type: Ingress Replication (6)` z VNI `10110` oraz zdalnym IP VTEP `10.255.0.12`, natomiast `show l2route evpn imet all` i `show nve peers` potwierdzają wpisanie każdego aktywnego Leafa VLAN 110 na listę replikacji unicast IR.',
      comparisonTable: {
        title: 'Skalowanie Ingress Replication (Type-3 IMET) w zależności od wielkości fabryki',
        headers: ['Liczba VTEP w tym samym L2VNI', 'Kopie wysyłane przez Leaf źródłowy', 'Pasmo uplinku dla 100 Mbps BUM', 'Ryzyko sprzętowe i operacyjne'],
        rows: [
          ['10 Leafów', '9 kopii unicast VXLAN', '900 Mbps na wyjściu źródła', 'Pomijalne na uplinkach 25G/100G'],
          ['32 Leafy', '31 kopii unicast VXLAN', '3.1 Gbps na wyjściu źródła', 'Umiarkowane mikroskoki podczas burz PXE/ARP'],
          ['64 Leafy', '63 kopie unicast VXLAN', '6.3 Gbps na wyjściu źródła', 'Wyraźne kolejkowanie na uplinkach przy gęstym multicasting'],
          ['128+ Leafów', '127+ kopii unicast VXLAN', '12.7+ Gbps na wyjściu źródła', 'Wysokie przeciążenie; zalecany Underlay Multicast lub zawężenie VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalny VTEP widnieje w `show bgp l2vpn evpn route-type 3`, ale brakuje go w `show nve peers`',
          causes: [
            'Niezgodność Route Target w `evpn -> vni 10110 l2` uniemożliwia BGP EVPN zaimportowanie trasy Type-3 do L2RIB.',
            'Adres IP zdalnego VTEP z atrybutu PMSI Tunnel jest nieosiągalny w tablicy routingu underlay (`show ip route <vtep-ip>`).'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn route-type 3 detail`, aby sprawdzić zgodność importowanych RT z lokalną polityką `vni 10110 l2`.',
            'Potwierdź osiągalność `/32` do adresu VTEP w underlay oraz obecność `host-reachability protocol bgp` pod `interface nve1`.'
          ]
        },
        {
          symptom: 'Duża liczba odrzuceń wyjściowych na uplinkach Leaf-1 do Spine podczas wdrażania obrazów PXE multicast na 60 Leafach',
          causes: [
            'L2VNI korzysta z `ingress-replication protocol bgp`, co zmusza Leaf-1 do 59-krotnego klonowania każdej ramki multicast na jego uplinkach.',
            'Jednoprzepływowy hash zewnętrznego UDP kieruje kopie na ten sam Spine lub wyczerpuje bufory wyjściowe.'
          ],
          resolution: [
            'Sprawdź `show interface ethernet1/49-54 counters errors` oraz `show nve vni <vni> counters` podczas transferu multicast.',
            'Przenieś L2VNI z dużym fan-outem multicast na `mcast-group` w underlay lub ogranicz VLAN PXE/multicast do mniejszej liczby Leafów.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Badanie tras Type-3 IMET i zwielokrotnienia replikacji',
        objectives: [
          'Zweryfikować atrybuty PMSI Tunnel Type 6 w BGP EVPN na NX-OS',
          'Potwierdzić automatyczne usunięcie partnera IR po wyłączeniu L2VNI na Leafie'
        ],
        steps: [
          'Włącz `ingress-replication protocol bgp` pod `member vni 10110` na Leaf-1 i Leaf-2, po czym przeanalizuj `show bgp l2vpn evpn route-type 3 detail`.',
          'Zweryfikuj, że `PMSI Tunnel Attribute` koduje Tunnel Type `6`, VNI `10110` i adres loopback źródła NVE.',
          'Wyłącz VLAN 110 na Leaf-2 (`vlan 110 -> shutdown`) i obserwuj wycofanie Type-3 IMET oraz zniknięcie wpisu w `show l2route evpn imet all` na Leaf-1.'
        ]
      },
      interviewQA: [
        {
          q: 'W jaki sposób BGP EVPN automatycznie buduje listy sąsiadów Ingress Replication bez statycznej konfiguracji VTEP?',
          a: 'B1-B2: Każdy przełącznik ogłasza trasę BGP Type-3 informującą, które segmenty VXLAN obsługuje. Szczegóły Senior: Gdy L2VNI staje się aktywny z `ingress-replication protocol bgp`, NX-OS generuje trasę EVPN Type-3 IMET z atrybutem PMSI Tunnel Attribute (Tunnel Type 6) zawierającym swój VTEP IP i L2VNI. Zdalne Leafy importujące pasujący Route Target automatycznie dodają ten VTEP do sprzętowej listy replikacji.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Ingress Replication nie działa, jeśli inżynier pominie sekcję `evpn -> vni <id> l2`, mimo że `member vni` jest pod `interface nve1`?',
          a: 'B1-B2: Bez bloku `evpn` dla VNI system NX-OS nie ma Route Distinguisher ani Route Target do wymiany tras Type-3 w BGP. Szczegóły Senior: `interface nve1` steruje tunelem data plane, natomiast `evpn -> vni <id> l2` dostarcza polityki RD i RT pozwalające L2RIB eksportować i importować trasy Type-2 oraz Type-3 w MP-BGP. Brak tej sekcji uniemożliwia dynamiczne wykrywanie partnerów.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Gdzie dokładnie występuje narzut pasma w Head-End Replication i jak współdziała z nim ECMP?',
          a: 'B1-B2: Leaf źródłowy musi wysłać osobną kopię do każdego przełącznika docelowego, mnożąc ruch na swoich uplinkach. Szczegóły Senior: Dla N zdalnych VTEP w L2VNI wejściowy Leaf tworzy N pakietów unicast VXLAN; każda kopia ma inny zewnętrzny docelowy adres VTEP IP, więc ECMP rozkłada je między Spine’y, lecz uplinki wejściowego Leafa nadal przenoszą N-krotną przepływność BUM.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli Leaf-1 używa `ingress-replication protocol bgp`, a Leaf-2 ma `mcast-group 239.1.1.10` dla tego samego L2VNI?',
          a: 'B1-B2: Ruch rozgłoszeniowy przestanie działać w jednym lub obu kierunkach z powodu niezgodnych płaszczyzn replikacji. Szczegóły Senior: Leaf-2 może nie ogłosić trasy Type-3 z Tunnel Type 6 (lub tylko dołączy do `239.1.1.10` przez PIM), podczas gdy Leaf-1 nigdy nie dołączy do drzewa multicast PIM. W efekcie ramki BUM z Leaf-2 wysłane na `239.1.1.10` nigdy nie dotrą do Leaf-1.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 3. evpn5d2b-bum-multicast-underlay
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-multicast-underlay',
    {
      title: 'Мультикаст-реплікація в underlay: PIM ASM + Anycast-RP проти BiDir PIM і списки OIF VTEP',
      designBrief:
        'Опануйте мультикаст-реплікацію BUM в underlay на Nexus 9000: порівняйте PIM ASM з Anycast-RP і BiDir PIM, розберіть побудову дерев на Spine для груп `mcast-group` на кожен L2VNI та перевіряйте апаратні списки OIF VTEP.',
      overview:
        'Мультикаст-реплікація в underlay переносить розгалуження BUM із ASIC вхідного Leaf на комутатори Spine IP-фабрики. Вхідний VTEP інкапсулює єдиний VXLAN-пакет, чиїм **зовнішнім IP призначення** є `mcast-group` цього L2VNI (наприклад `239.1.1.10`), а Spine апаратно тиражують його лише до тих Leaf, які мають активні підписки `(*,G)` або `(S,G)`. Cisco Nexus 9000 підтримує два основні варіанти control plane мультикасту в underlay: **PIM Sparse Mode (ASM)** із **Anycast-RP** на Spine та **Bidirectional PIM (BiDir PIM)** (RFC 5015), що повністю усуває стан дерев джерела `(S,G)`.',
      keyConcepts: [
        {
          term: 'Привʼязка `mcast-group` на кожен L2VNI та ефективність дерев',
          detail: 'Призначення унікальної мультикаст-групи в underlay (наприклад `239.1.1.10`–`239.1.1.99`) кожному L2VNI гарантує, що лише VTEP цього VLAN приєднуються до групи. Спільне використання однієї `mcast-group` для 200 L2VNI економить стан PIM, але змушує зайві Leaf приймати й відкидати чужі BUM-пакети на декапсуляції.'
        },
        {
          term: 'PIM ASM із Anycast-RP (MSDP або PIM Anycast)',
          detail: 'У PIM ASM усі Spine ділять **Anycast-RP** IP (`10.255.255.1/32`) і синхронізують активні джерела через PIM Register/Anycast-RP (`ip pim anycast-rp`). Leaf будують дерева `(*,G)` до найближчого Spine RP, а джерела запускають перехід на `(S,G)` SPT — вимагаючи записів MFIB як `(*,G)`, так і `(S,G)`.'
        },
        {
          term: 'BiDir PIM (RFC 5015): архітектура виключно спільних дерев',
          detail: 'BiDir PIM повністю прибирає повідомлення PIM Register, синхронізацію MSDP/Anycast-RP та стан `(S,G)`. Усі VTEP надсилають BUM-трафік вгору по **спільному дереву `(*,G)`** до **Phantom RP** (або Spine RP), де вибір Designated Forwarder (DF) запобігає петлям, а Spine розсилають копії зацікавленим Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Anycast-RP на Spine проти BiDir Phantom RP',
          detail: 'У **PIM ASM** комутатори Spine налаштовують `ip pim anycast-rp 10.255.255.1 10.255.0.1` і `10.255.0.2`, щоб кожен Spine приймав PIM Join і Register. У **BiDir PIM** Spine анонсують адресу RP, яка не належить жодному loopback (підмережа `/30` проти `/29` **Phantom RP**), тому при збої Spine-1 збіжність IGP автоматично обирає Spine-2 активним DF/RP.'
        },
        {
          title: 'Списки OIF VTEP та нюанс vPC NVE Loopback',
          detail: 'У парі vPC VTEP обидва вузли ділять вторинний NVE loopback IP як джерело VXLAN. У PIM ASM Spine RP бачить однаковий IP джерела з двох шляхів; використання **Anycast-RP** та узгоджених шляхів ECMP/RPF гарантує відсутність флапів PIM Register і `(S,G)`. На Leaf `show ip mroute` показує `nve1` лише при активному L2VNI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте PIM ASM і BiDir PIM в одному діапазоні `group-list` між Leaf і Spine, і перевіряйте апаратні ліміти платформи: старіші лінійні карти Nexus 9300/9500 мають різні ліміти шкали `(S,G)` та `(*,G)` MFIB. Також обовʼязково вмикайте `ip pim sparse-mode` на **кожному** маршрутизованому інтерфейсі underlay, включно з `loopback1` NVE.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тестуйте мультикаст в underlay на виділеній групі `239.255.255.10` перед переведенням продуктивних L2VNI. Задокументуйте налаштування `ip pim spt-threshold infinity` для ASM і тримайте `checkpoint` на Spine та Leaf, щоб відкат до `ingress-replication protocol bgp` займав лічені секунди.'
        }
      ],
      cliTitles: [
        'Конфігурація Spine PIM ASM Anycast-RP та привʼязка Leaf L2VNI Multicast (Simulated evidence)',
        'Перевірка PIM-сусідів, RPF, BiDir DF та апаратних OIF MFIB на Spine/Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip pim neighbor` показує всі лінки leaf-spine у стані Up, `show ip pim rp` розвʼязує `239.1.1.10` на `10.255.255.1`, а `show ip mroute 239.1.1.10` на Spine містить активний запис `(*, 239.1.1.10/32)`, у Outgoing Interface List (OIF) якого є **лише** інтерфейси до Leaf, що обслуговують VLAN 110.',
      comparisonTable: {
        title: 'Моделі мультикасту в underlay: PIM ASM (Anycast-RP) проти BiDir PIM (Phantom RP)',
        headers: ['Атрибут', 'PIM ASM + Anycast-RP', 'BiDir PIM (RFC 5015 + Phantom RP)'],
        rows: [
          ['Типи дерев мультикасту', 'Спільне дерево (*,G) + перехід (S,G) SPT', 'Лише спільне дерево (*,G); нуль стану (S,G)'],
          ['Накладні витрати control plane', 'PIM Register + синхронізація джерел Anycast-RP', 'Без Register, без синхронізації MSDP/Anycast-RP'],
          ['Апаратна шкала MFIB', 'O(VTEP x Групи) для записів (S,G)', 'Лише O(Групи) — масштабується на великі фабрики VTEP'],
          ['Механізм резервування RP', 'Спільний Anycast-RP IP на всіх Spine', 'Підмережа Phantom RP (/29 проти /30) + вибір DF'],
          ['Операційна звичність', 'Стандартна корпоративна модель мультикасту', 'Потребує розуміння вибору DF та Phantom RP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BUM-трафік не проходить між Leaf із `mcast-group 239.1.1.10`, хоча unicast-пінги за Type-2 працюють',
          causes: [
            'Маршрутизовані лінки leaf-spine або `loopback1` NVE не мають `ip pim sparse-mode`.',
            'У конфігурації Anycast-RP на Spine відсутнє партнерство `ip pim anycast-rp`, тому `(S,G)` невідоме іншим Spine.'
          ],
          resolution: [
            'Перевірте `show ip pim neighbor` на всіх аплінках leaf-spine і переконайтеся в наявності `ip pim sparse-mode` на `loopback1`.',
            'Виконайте `show ip mroute 239.1.1.10` на кожному Spine, щоб перевірити OIF для `(*,G)` та реєстрацію джерел `(S,G)`.'
          ]
        },
        {
          symptom: 'Leaf-1 отримує трафік `(*, 239.1.1.10)`, але відкидає декапсульовані кадри або не формує IGMP/PIM join',
          causes: [
            'VLAN 110 вимкнений або не має активних портів/SVI, тому NVE тримає L2VNI 10110 у стані `Down` і не підписується на `239.1.1.10`.',
            'Перевірка PIM RPF до RP (`10.255.255.1`) не проходить через відсутній маршрут `/32` до RP або асиметричну метрику underlay.'
          ],
          resolution: [
            'Перевірте `show nve vni 10110` (стан `Up`) і запустіть `show ip pim rpf 10.255.255.1`.',
            'Переконайтеся, що `show ip mroute 239.1.1.10` на Leaf містить `nve1` із `Incoming interface` у бік активного Spine.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит списків OIF PIM ASM Anycast-RP проти BiDir PIM',
        objectives: [
          'Простежити створення стану `(S,G)` і `(*,G)` при активації L2VNI',
          'Перевірити відсікання OIF на Spine для Leaf без локальних портів у цьому L2VNI'
        ],
        steps: [
          'Налаштуйте `mcast-group 239.1.1.10` для L2VNI 10110 на Leaf-1 і Leaf-2, залишивши Leaf-3 без VLAN 110.',
          'Перевірте `show ip mroute 239.1.1.10` на Spine-1 і Spine-2: список OIF має містити інтерфейси лише до Leaf-1 і Leaf-2 без Leaf-3.',
          'Порівняйте кількість записів `(S,G)` у PIM ASM із масштабом `(*,G)`-only для фабрики зі 100 Leaf і 500 L2VNI.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому в мультикаст-фабриці EVPN на інтерфейсі `loopback` джерела NVE обовʼязково вмикати `ip pim sparse-mode`?',
          a: 'B1-B2: Тунель NVE відправляє й приймає мультикаст-пакети VXLAN через цей loopback, тому PIM потребує його для RPF і реєстрації джерела. Деталі Senior: Коли Leaf інкапсулює BUM-кадр у `239.1.1.10`, зовнішнім IP джерела виступає loopback NVE. Демон PIM на NX-OS використовує цей інтерфейс для реєстрації `(S,G)` на RP та привʼязки OIF/RPF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому BiDir PIM масштабується значно краще за PIM ASM у великій мультитенантній фабриці Nexus EVPN?',
          a: 'B1-B2: BiDir PIM усуває записи `(S,G)` для кожного джерела, заощаджуючи апаратні таблиці й службовий трафік. Деталі Senior: На 100 Leaf із 500 L2VNI PIM ASM здатен створити до 50 000 записів `(S,G)` на Spine плюс навантаження PIM Register. BiDir PIM тримає лише спільні дерева `(*,G)` — рівно 500 записів незалежно від кількості Leaf, без Register і Anycast-RP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як техніка Phantom RP забезпечує субсекундне перемикання RP в underlay на базі BiDir PIM?',
          a: 'B1-B2: Spine анонсують перекриті маски підмережі для віртуальної адреси RP, щоб маршрутизація автоматично обирала справний Spine. Деталі Senior: Жоден інтерфейс не володіє точним IP Phantom RP (наприклад `10.255.254.2`). Spine-1 анонсує `10.255.254.0/30`, а Spine-2 — `10.255.254.0/29`. Правило найдовшого префікса веде весь трафік на Spine-1; у разі його відмови IGP відкликає `/30`, і потік переходить на `/29` Spine-2.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо одну групу `mcast-group` призначити для 50 VLAN, коли VLAN 50 присутній лише на 5 Leaf?',
          a: 'B1-B2: Решта Leaf без VLAN 50 усе одно отримують мультикаст VXLAN-пакети й витрачають ресурс на їх відкидання. Деталі Senior: Оскільки Spine реплікують виключно за зовнішнім IP `mcast-group`, кожен Leaf із будь-яким із 50 VLAN приєднується до спільної групи. Leaf без VLAN 50 приймає VXLAN-пакет, бачить незнайомий VNI 10050 і відкидає його — обмінюючи економію MFIB на зайвий трафік.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Replikacja multicast w underlay: PIM ASM + Anycast-RP vs BiDir PIM i listy OIF VTEP',
      designBrief:
        'Opanuj replikację multicast BUM w underlay na Nexus 9000: porównaj PIM ASM z Anycast-RP i BiDir PIM, przeanalizuj utrzymywanie drzew współdzielonych i źródłowych na Spine dla `mcast-group` per L2VNI oraz inspekcję sprzętowych list OIF VTEP.',
      overview:
        'Replikacja multicast w underlay przenosi rozgałęzianie BUM z układu ASIC wejściowego Leafa na przełączniki Spine w fabryce IP. Wejściowy VTEP kapsułkuje pojedynczy pakiet VXLAN, którego **zewnętrznym docelowym adresem IP** jest `mcast-group` danego L2VNI (np. `239.1.1.10`), a przełączniki Spine powielają go sprzętowo wyłącznie do Leafów posiadających aktywne zgłoszenia `(*,G)` lub `(S,G)`. Cisco Nexus 9000 wspiera dwie główne płaszczyzny sterowania multicast w underlay: **PIM Sparse Mode (ASM)** z **Anycast-RP** na Spine oraz **Bidirectional PIM (BiDir PIM)** (RFC 5015), całkowicie eliminujący stan drzew źródłowych `(S,G)`.',
      keyConcepts: [
        {
          term: 'Mapowanie `mcast-group` per L2VNI i efektywność drzew',
          detail: 'Przypisanie unikalnej grupy multicast w underlay (np. `239.1.1.10`–`239.1.1.99`) do każdego L2VNI gwarantuje, że tylko VTEP obsługujące ten VLAN dołączają do grupy. Współdzielenie jednej `mcast-group` przez 200 L2VNI ogranicza stan PIM kosztem dostarczania niechcianych pakietów BUM do Leafów, które muszą je odrzucać po dekapsulacji.'
        },
        {
          term: 'PIM ASM z Anycast-RP (MSDP lub PIM Anycast)',
          detail: 'W PIM ASM wszystkie przełączniki Spine współdzielą adres **Anycast-RP** (`10.255.255.1/32`) i synchronizują aktywne źródła przez PIM Register/Anycast-RP (`ip pim anycast-rp`). Leafy budują drzewa `(*,G)` do najbliższego Spine RP, a źródła inicjują przejście na `(S,G)` SPT — wymagając w MFIB zarówno wpisów `(*,G)`, jak i `(S,G)`.'
        },
        {
          term: 'BiDir PIM (RFC 5015): architektura wyłącznie drzew współdzielonych',
          detail: 'BiDir PIM całkowicie usuwa komunikaty PIM Register, synchronizację MSDP/Anycast-RP oraz stan `(S,G)`. Wszystkie VTEP wysyłają ruch BUM w górę **wspólnego drzewa `(*,G)`** w kierunku **Phantom RP** (lub Spine RP), gdzie elekcja Designated Forwarder (DF) zapobiega pętlom, a Spine rozsyła ruch do zainteresowanych Leafów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Anycast-RP na Spine vs BiDir Phantom RP',
          detail: 'W **PIM ASM** Spine’y używają `ip pim anycast-rp 10.255.255.1 10.255.0.1` oraz `10.255.0.2`, aby każdy Spine mógł obsłużyć PIM Join i Register. W **BiDir PIM** Spine’y ogłaszają adres RP nienależący do żadnego loopbacka (podsieć `/30` vs `/29` **Phantom RP**), więc awaria Spine-1 i konwergencja IGP automatycznie wybiera Spine-2 jako aktywny DF/RP.'
        },
        {
          title: 'Listy OIF VTEP oraz niuans vPC NVE Loopback',
          detail: 'W parze vPC VTEP oba węzły współdzielą pomocniczy loopback IP NVE jako źródło VXLAN. W PIM ASM Spine RP widzi ten sam źródłowy IP z dwóch ścieżek; użycie **Anycast-RP** i spójności ECMP/RPF zapobiega wahaniom PIM Register i `(S,G)`. Na Leafach `show ip mroute` pokazuje `nve1` tylko przy aktywnym L2VNI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj PIM ASM i BiDir PIM w tym samym zakresie `group-list` między Leafami a Spine’ami i zweryfikuj limity sprzętowe platformy: starsze karty liniowe Nexus 9300/9500 mają różne limity skali `(S,G)` i `(*,G)` MFIB. Włącz też `ip pim sparse-mode` na **każdym** routowanym interfejsie underlay, łącznie z loopbackiem NVE (`loopback1`).'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przetestuj multicast w underlay na dedykowanej grupie testowej `239.255.255.10` przed przypisaniem produkcyjnych L2VNI. Udokumentuj parametry `ip pim spt-threshold infinity` dla ASM i zachowaj `checkpoint` na Spine i Leafach, aby powrót do `ingress-replication protocol bgp` zajął sekundy.'
        }
      ],
      cliTitles: [
        'Konfiguracja Spine PIM ASM Anycast-RP i powiązania Leaf L2VNI Multicast (Simulated evidence)',
        'Weryfikacja sąsiadów PIM, RPF, BiDir DF i sprzętowych OIF MFIB na Spine/Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip pim neighbor` wskazuje wszystkie łącza leaf-spine jako podniesione, `show ip pim rp` rozwiązuje `239.1.1.10` na `10.255.255.1`, a `show ip mroute 239.1.1.10` na Spine zawiera aktywny wpis `(*, 239.1.1.10/32)`, którego Outgoing Interface List (OIF) obejmuje **wyłącznie** interfejsy do Leafów obsługujących VLAN 110.',
      comparisonTable: {
        title: 'Modele multicast w underlay: PIM ASM (Anycast-RP) vs BiDir PIM (Phantom RP)',
        headers: ['Atrybut', 'PIM ASM + Anycast-RP', 'BiDir PIM (RFC 5015 + Phantom RP)'],
        rows: [
          ['Rodzaje drzew multicast', 'Drzewo wspólne (*,G) + przełączenie (S,G) SPT', 'Wyłącznie drzewo wspólne (*,G); zero stanu (S,G)'],
          ['Narzut control plane', 'PIM Register + synchronizacja źródeł Anycast-RP', 'Brak Register, brak synchronizacji MSDP/Anycast-RP'],
          ['Skalowanie sprzętowe MFIB', 'O(VTEP x Grupy) dla wpisów (S,G)', 'Tylko O(Grupy) — skaluje się do ogromnych fabryk VTEP'],
          ['Mechanizm redundancji RP', 'Wspólny Anycast-RP IP na wszystkich Spine', 'Podsieć Phantom RP (/29 vs /30) + elekcja DF'],
          ['Znajomość operacyjna', 'Standardowy model multicast w enterprise', 'Wymaga projektu Phantom RP oraz znajomości elekcji DF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch BUM nie przechodzi między Leafami z `mcast-group 239.1.1.10`, mimo że pingi unicast po Type-2 działają',
          causes: [
            'Routowane łącza leaf-spine lub `loopback1` NVE nie mają włączonego `ip pim sparse-mode`.',
            'Konfiguracja Anycast-RP na Spine nie ma partnerstwa `ip pim anycast-rp`, przez co `(S,G)` jest nieznane na drugim Spine.'
          ],
          resolution: [
            'Sprawdź `show ip pim neighbor` na wszystkich łączach w górę do Spine i potwierdź `ip pim sparse-mode` na `loopback1`.',
            'Wykonaj `show ip mroute 239.1.1.10` na każdym Spine, aby sprawdzić listy OIF `(*,G)` oraz rejestrację źródeł `(S,G)`.'
          ]
        },
        {
          symptom: 'Leaf-1 odbiera ruch `(*, 239.1.1.10)`, lecz odrzuca dekapsulowane ramki albo nie wysyła IGMP/PIM join',
          causes: [
            'VLAN 110 jest wyłączony lub nie ma aktywnych portów/SVI, więc NVE trzyma L2VNI 10110 w stanie `Down` i nie dołącza do `239.1.1.10`.',
            'Kontrola PIM RPF w stronę RP (`10.255.255.1`) kończy się błędem z powodu braku trasy `/32` do RP lub asymetrycznej metryki underlay.'
          ],
          resolution: [
            'Sprawdź `show nve vni 10110` (stan `Up`) oraz uruchom `show ip pim rpf 10.255.255.1`.',
            'Upewnij się, że `show ip mroute 239.1.1.10` na Leafie wskazuje `nve1` z `Incoming interface` skierowanym ku aktywnemu Spine.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt list OIF w PIM ASM Anycast-RP vs BiDir PIM',
        objectives: [
          'Prześledzić tworzenie stanu `(S,G)` i `(*,G)` po aktywacji L2VNI',
          'Zweryfikować przycinanie OIF na Spine dla Leafa bez lokalnych portów w tym L2VNI'
        ],
        steps: [
          'Skonfiguruj `mcast-group 239.1.1.10` dla L2VNI 10110 na Leaf-1 i Leaf-2, pozostawiając Leaf-3 bez VLAN 110.',
          'Sprawdź `show ip mroute 239.1.1.10` na Spine-1 i Spine-2 — OIF powinno zawierać interfejsy wyłącznie do Leaf-1 i Leaf-2, z pominięciem Leaf-3.',
          'Porównaj liczbę wpisów `(S,G)` w PIM ASM ze skalowaniem wyłącznie `(*,G)` dla fabryki ze 100 Leafami i 500 L2VNI.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego w fabryce EVPN z multicastem w underlay na interfejsie `loopback` źródła NVE musi być włączone `ip pim sparse-mode`?',
          a: 'B1-B2: Tunel NVE wysyła i odbiera pakiety multicast VXLAN przez ten loopback, więc PIM potrzebuje go do RPF i rejestracji źródła. Szczegóły Senior: Gdy Leaf kapsułkuje ramkę BUM w `239.1.1.10`, zewnętrznym źródłowym IP jest loopback NVE. Proces PIM w NX-OS używa tego interfejsu do rejestracji źródła `(S,G)` w RP oraz powiązania RPF/OIF.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego BiDir PIM skaluje się znacznie lepiej niż PIM ASM w dużej wielodostępnej fabryce Nexus EVPN?',
          a: 'B1-B2: BiDir PIM eliminuje wpisy `(S,G)` dla każdego źródła, oszczędzając tablice sprzętowe i sygnalizację control plane. Szczegóły Senior: W fabryce ze 100 Leafami i 500 L2VNI PIM ASM może utworzyć do 50 000 wpisów `(S,G)` na Spine plus narzut PIM Register. BiDir PIM utrzymuje jedynie wspólne drzewa `(*,G)` — zaledwie 500 wpisów niezależnie od liczby Leafów — bez Register i Anycast-RP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak technika Phantom RP zapewnia podsekundowe przełączenie RP w underlayu BiDir PIM?',
          a: 'B1-B2: Spine’y ogłaszają nakładające się maski podsieci dla wirtualnego IP RP, aby routing naturalnie wybierał zdrowy Spine. Szczegóły Senior: Żaden interfejs nie ma przypisanego dokładnego IP Phantom RP (np. `10.255.254.2`). Spine-1 ogłasza `10.255.254.0/30`, a Spine-2 `10.255.254.0/29`. Najdłuższe dopasowanie prefiksu kieruje cały ruch BiDir do Spine-1; przy jego awarii IGP wycofuje `/30` i ruch przełącza się na `/29` na Spine-2.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli jedna grupa `mcast-group` jest współdzielona przez 50 sieci VLAN, podczas gdy VLAN 50 istnieje tylko na 5 Leafach?',
          a: 'B1-B2: Leafy bez VLAN 50 nadal odbierają pakiety multicast VXLAN i marnują pasmo na ich odrzucanie. Szczegóły Senior: Ponieważ Spine’y replikują wyłącznie po zewnętrznym IP `mcast-group`, każdy Leaf z dowolnym z 50 VLAN dołącza do tej grupy. Leafy bez VLAN 50 odbierają pakiet VXLAN, nie znajdują VNI 10050 i go odrzucają — poświęcając pasmo za oszczędność wpisów MFIB.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 4. evpn5d2b-bum-ir-vs-mcast-selection
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-ir-vs-mcast-selection',
    {
      title: 'Вибір між Ingress Replication і мультикастом в underlay: малі/середні проти навантажених BUM фабрик',
      designBrief:
        'Побудуйте кількісну архітектурну матрицю вибору між Head-End Ingress Replication, PIM ASM, BiDir PIM і гібридною політикою на кожен VNI для корпоративних, хмарних і медіа/кластерних дата-центрів.',
      overview:
        'Вибір між **Ingress Replication (IR)** і **мультикастом в underlay** є одним із найвпливовіших архітектурних рішень першого дня у фабриці EVPN-VXLAN — і одним із найскладніших для глобальної зміни після запуску продакшну без вікна обслуговування. Оскільки Cisco NX-OS дозволяє задавати режим реплікації **окремо для кожного L2VNI** під `interface nve1`, архітектори не затиснуті в жорсткий бінарний вибір: малі й середні фабрики зазвичай стандартизуються на чистому Ingress Replication заради простоти, а великі або насичені BUM фабрики (PXE-ферми, біржові потоки, L2-кластери чи >48 Leaf) отримують виграш від мультикасту в underlay або **гібридної політики per-VNI**.',
      keyConcepts: [
        {
          term: 'Компроміс між операційною простотою та ефективністю реплікації',
          detail: 'Ingress Replication прибирає PIM, Anycast-RP/Phantom-RP і стан MFIB з усіх Spine та Leaf — удвічі зменшуючи поверхню діагностики, тоді як мультикаст в underlay тримає вихідну смугу на аплінках Leaf незмінною незалежно від розгалуження.'
        },
        {
          term: 'Гібридна стратегія реплікації на кожен L2VNI',
          detail: 'NX-OS дозволяє поєднувати `ingress-replication protocol bgp` для низько-BUM прикладних VNI і `mcast-group <ip>` для високонавантажених або мультикаст-інтенсивних VNI (наприклад розгортка VDI/PXE чи IP-мультикаст) на тому самому інтерфейсі `nve1`.'
        },
        {
          term: 'Вплив придушення ARP на точку перетину рішень',
          detail: 'За ввімкненого `suppress-arp` і придушення IPv6 ND звичайні корпоративні unicast-VLAN генерують значно менше broadcast, що часто дозволяє Ingress Replication впевнено масштабуватися до 32–64 VTEP, якщо відсутній важкий прикладний мультикаст або частий unknown unicast.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кількісна перевірка ємності розгалуження',
          detail: 'Розрахуйте найгірше навантаження вихідного аплінка Leaf за формулою `BUM_Rate x (VTEPs_per_VNI - 1)`. Для фабрики з 20 Leaf і 20 Mbps сталого L2-мультикасту IR споживає `20 x 19 = 380 Mbps` (~1.5% від 25G). У фабриці на 100 Leaf із відео/телеметрією 500 Mbps IR потребує `500 x 99 = 49.5 Gbps`, перевантажуючи 25G-аплінки й вимагаючи мультикасту в underlay.'
        },
        {
          title: 'Обмеження міжуендорного та хмарного underlay',
          detail: 'Якщо underlay охоплює маршрутизатори інших вендорів, канали WAN/DCI без підтримки мультикасту або прикордонні шлюзи Multi-Site, де міжсайтовий PIM заборонений, обовʼязковим є **Ingress Replication** (або EVPN Multi-Site IR між майданчиками + локальний мультикаст усередині кожного пода).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Не недооцінюйте шторми завантаження (boot storms) і сплески кластерних heartbeat при розрахунку IR: одночасне завантаження 500 VM через PXE/DHCP або шторм keepalive L2-кластера на 64-вузловій фабриці IR здатен викликати переповнення буферів на вхідному Leaf, навіть якщо 5-хвилинне середнє навантаження низьке.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зафіксуйте стандарти реплікації на кожен L2VNI у джерелі правди IPAM/автоматизації (пул `mcast-group` проти прапорця `IR-BGP`). Якщо на IR L2VNI зʼявиться перевантаження аплінків, завчасно виділений на етапі побудови Spine пул `239.x.x.x` дозволить перевести один VNI на `mcast-group` без простою Spine.'
        }
      ],
      cliTitles: [
        'Гібридна конфігурація L2VNI: IR для стандартних додатків і Multicast для важкого BUM (Simulated evidence)',
        'Аудит режимів реплікації по VNI, інтенсивності BUM та утилізації аплінків (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` підтверджує роботу `10110` у режимі `IR-BGP` і привʼязку `10220` до `239.1.2.20` на тому ж `nve1`; `show nve vni 10220 counters` фіксує одноразову інкапсуляцію multicast незалежно від кількості віддалених VTEP.',
      comparisonTable: {
        title: 'Матриця архітектурного вибору: Ingress Replication проти PIM ASM та BiDir PIM',
        headers: ['Профіль фабрики', 'Рекомендований режим', 'Ключове інженерне обґрунтування'],
        rows: [
          ['Малий/середній ЦОД (<= 24 Leaf, ARP придушено)', 'Ingress Replication (Type-3)', 'Нуль складності PIM/RP; мізерний fan-out на аплінках 25G/100G'],
          ['Середній/великий ЦОД (32–96 Leaf, мало L2-мультикасту)', 'IR або PIM ASM Anycast-RP', 'IR підходить при обмежених VLAN; ASM виграє, якщо L2VNI всюди'],
          ['Великий/гіпермасштабний ЦОД (100+ Leaf, широкі L2VNI)', 'BiDir PIM або PIM ASM', 'Усуває 100x підсилення аплінків; BiDir не має ліміту (S,G)'],
          ['BUM-навантажені сервіси (PXE, біржові дані, L2-кластер)', 'Underlay Multicast (або Гібридний VNI)', 'Апаратна реплікація Spine захищає аплінки Leaf від мікросплесків'],
          ['Міжуендорний underlay / хмара / DCI', 'Ingress Replication', 'Не потребує наскрізного PIM/RP між вендорами чи майданчиками']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда експлуатації бачить у `show nve vni` одночасно `IR-BGP` і `239.1.2.20` на одному Leaf і підозрює конфлікт',
          causes: [
            'Гібридна реплікація по VNI налаштована навмисно: типові VLAN працюють на IR, а мультикаст-навантажені — через `mcast-group`.',
            'Незавершена міграція залишила половину Leaf для одного VNI на IR, а іншу — на мультикасті.'
          ],
          resolution: [
            'Переконайтеся, що кожен Leaf із VNI `10110` використовує `IR-BGP`, а кожен Leaf із VNI `10220` — `239.1.2.20` однаково.',
            'Закріпіть гібридну політику VNI у шаблонах автоматизації, щоб жоден окремий L2VNI не змішував режими.'
          ]
        },
        {
          symptom: 'Фабрика на IR зазнає коротких втрат пакетів на аплінках сховищ/серверів при перемиканні вузла L2-кластера',
          causes: [
            'Перемикання генерує сплески мультикасту/unknown unicast у широкому L2VNI на 50+ VTEP, багаторазово підсилені на вихідному Leaf.',
            'Мікросплески перевищують пороги спільного буфера ASIC на 25G-аплінках.'
          ],
          resolution: [
            'Перевірте `show queuing interface ethernet1/49` і `show nve vni <vni> counters` для кореляції втрат із піками BUM.',
            'Звузьте охоплення L2VNI до меншої кількості Leaf, переведіть цей VNI на `mcast-group` або перейдіть на 100G-аплінки.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок і перевірка гібридної політики IR + Multicast EVPN',
        objectives: [
          'Налаштувати гібридні L2VNI з IR і `mcast-group` на спільному інтерфейсі `nve1`',
          'Порахувати точне навантаження розгалуження на аплінки для сценарію з 48 Leaf'
        ],
        steps: [
          'Налаштуйте L2VNI `10110` з `ingress-replication protocol bgp` і L2VNI `10220` з `mcast-group 239.1.2.20` на Leaf-1 та Leaf-2.',
          'Порівняйте вивід `show nve vni` і `show bgp l2vpn evpn route-type 3`, щоб побачити різницю атрибутів PTA між обома VNI.',
          'Обчисліть вихідний трафік аплінка Leaf-джерела для потоку BUM 250 Mbps на 48 VTEP при IR проти Underlay Multicast.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли Head-End Ingress Replication є кращим архітектурним вибором за Underlay Multicast у фабриці Nexus EVPN?',
          a: 'B1-B2: У малих і середніх фабриках або там, де критично тримати underlay без складності PIM. Деталі Senior: Для фабрик до ~24–48 Leaf з увімкненим `suppress-arp` і помірним охопленням L2VNI режим IR прибирає PIM, Anycast-RP і MFIB за мінімального навантаження на 25G/100G-аплінки.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи може Cisco Nexus 9000 одночасно виконувати Ingress Replication та Underlay Multicast на одному VTEP?',
          a: 'B1-B2: Так, якщо різні L2VNI використовують різні режими узгоджено на всіх Leaf. Деталі Senior: Режим реплікації задається на рівні кожного `member vni` під `interface nve1`. Фабрика безпечно поєднує IR для прикладних VNI і `mcast-group` для високонавантажених мультикаст-VNI за умови однакової конфігурації на всіх Leaf даного VNI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як придушення ARP змінює точку переходу між Ingress Replication і Underlay Multicast?',
          a: 'B1-B2: Придушення ARP забирає більшу частину broadcast-трафіку, дозволяючи Ingress Replication масштабуватися на більші фабрики. Деталі Senior: Оскільки ARP-запити є головним джерелом корпоративного L2 broadcast, локальні відповіді за RFC 9161 скорочують базовий BUM на 80–95%, зсуваючи поріг доцільності IR вище, доки не переважає прикладний мультикаст або unknown unicast.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому архітектори часто налаштовують underlay-мультикаст на Spine з першого дня, навіть стартуючи з Ingress Replication?',
          a: 'B1-B2: Додавати PIM на робочі Spine пізніше ризиковано, а завчасна готовність дозволяє легко перемикати окремі VNI. Деталі Senior: Увімкнення `feature pim` і Anycast-RP/BiDir на чистих Spine займає хвилини до появи трафіку, забезпечуючи безпечний резерв для переведення шумного VNI на `mcast-group` у майбутньому без втручання в control plane Spine.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Wybór między Ingress Replication a multicastem w underlay: małe/średnie vs obciążone BUM fabryki',
      designBrief:
        'Zbuduj ilościową macierz decyzji architektonicznych do wyboru między Head-End Ingress Replication, PIM ASM, BiDir PIM oraz hybrydową polityką per-VNI w centrach danych korporacyjnych, chmurowych i klastrowych.',
      overview:
        'Wybór między **Ingress Replication (IR)** a **multicastem w underlay** jest jedną z najważniejszych decyzji architektonicznych pierwszego dnia w fabryce EVPN-VXLAN — i jedną z najtrudniejszych do globalnej zmiany w środowisku produkcyjnym bez okna serwisowego. Ponieważ Cisco NX-OS pozwala konfigurować tryb replikacji **dla każdego L2VNI osobno** pod `interface nve1`, architekci nie stoją przed sztywnym wyborem binarnym: małe i średnie fabryki często standaryzują czyste IR dla prostoty operacyjnej, podczas gdy duże lub bogate w BUM fabryki (farmy PXE, dane giełdowe, klastry L2 czy >48 Leafów) zyskują na multicasting w underlay lub **polityce hybrydowej per-VNI**.',
      keyConcepts: [
        {
          term: 'Kompromis między prostotą operacyjną a wydajnością replikacji',
          detail: 'Ingress Replication usuwa PIM, Anycast-RP/Phantom-RP oraz stan MFIB z każdego Spine i Leaf — redukując powierzchnię diagnostyki o połowę, natomiast multicast w underlay utrzymuje stałe zużycie pasma na uplinkach Leaf niezależnie od skali rozgałęzienia.'
        },
        {
          term: 'Hybrydowa strategia replikacji per-L2VNI',
          detail: 'NX-OS obsługuje jednocześnie `ingress-replication protocol bgp` dla VNI o niskim BUM oraz `mcast-group <ip>` dla VNI o dużym fan-out lub ciężkim ruchu multicast (np. VDI/PXE czy aplikacje multicast IP) na tym samym interfejsie `nve1`.'
        },
        {
          term: 'Wpływ tłumienia ARP na krzywą opłacalności',
          detail: 'Przy aktywnym `suppress-arp` i tłumieniu IPv6 ND typowe korporacyjne VLAN-y unicast generują znacznie mniej rozgłoszeń — co pozwala Ingress Replication bezpiecznie skalować się do 32–64 VTEP, dopóki nie pojawi się intensywny multicast aplikacyjny lub częsty unknown unicast.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ilościowa weryfikacja pojemności fan-out',
          detail: 'Oblicz najgorsze wyjściowe obciążenie uplinku Leaf jako `BUM_Rate x (VTEPs_per_VNI - 1)`. Dla fabryki 20 Leafów z 20 Mbps ciągłego multicastu L2 IR zużywa `20 x 19 = 380 Mbps` (~1,5% łącza 25G). W fabryce 100 Leafów ze strumieniem wideo/telemetrii 500 Mbps IR wymaga `500 x 99 = 49,5 Gbps`, wysycając uplinki 25G i wymuszając multicast w underlay.'
        },
        {
          title: 'Ograniczenia wielowendorowego i chmurowego underlayu',
          detail: 'Jeśli underlay obejmuje routery innych dostawców, łącza WAN/DCI bez multicastu lub bramy brzegowe Multi-Site, gdzie międzysite’owy PIM jest niedozwolony, obowiązkowe jest **Ingress Replication** (lub EVPN Multi-Site IR między lokalizacjami + lokalny multicast wewnątrz poda).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nie lekceważ burz startowych (boot storms) ani skoków pakietów heartbeat klastrów przy wymiarowaniu IR: jednoczesny start 500 VM przez PXE/DHCP lub burza keepalive klastra L2 w 64-Leafowej fabryce IR może przepełnić bufory wejściowego Leafa, nawet gdy 5-minutowa średnia jest niska.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Udokumentuj standardy replikacji per-L2VNI w źródle prawdy IPAM/automatyzacji (pula `mcast-group` vs flaga `IR-BGP`). Jeśli na L2VNI z IR pojawi się przeciążenie uplinków, wcześniej zarezerwowana na Spine pula `239.x.x.x` pozwoli przełączyć ten pojedynczy VNI na `mcast-group` bez przestoju Spine.'
        }
      ],
      cliTitles: [
        'Hybrydowa konfiguracja per-L2VNI: IR dla standardowych aplikacji i Multicast dla ciężkiego BUM (Simulated evidence)',
        'Audyt trybów replikacji per-VNI, natężenia BUM i utylizacji underlayu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show nve vni` potwierdza pracę `10110` w trybie `IR-BGP` oraz powiązanie `10220` z `239.1.2.20` na tym samym `nve1`; `show nve vni 10220 counters` wykazuje jednokrotną inkapsulację multicast na wyjściu niezależnie od liczby zdalnych VTEP.',
      comparisonTable: {
        title: 'Macierz wyboru architektonicznego: Ingress Replication vs PIM ASM vs BiDir PIM',
        headers: ['Profil fabryki', 'Zalecany tryb', 'Kluczowe uzasadnienie inżynierskie'],
        rows: [
          ['Małe/średnie DC (<= 24 Leafy, ARP tłumiony)', 'Ingress Replication (Type-3)', 'Zero złożoności PIM/RP; pomijalny narzut fan-out na łączach 25G/100G'],
          ['Średnie/duże DC (32–96 Leafów, mały multicast L2)', 'IR lub PIM ASM Anycast-RP', 'IR sprawdza się przy ograniczonych VLAN; ASM wygrywa przy szerokich L2VNI'],
          ['Duże/hiperskalowe DC (100+ Leafów, szerokie L2VNI)', 'BiDir PIM lub PIM ASM', 'Eliminuje 100x zwielokrotnienie na uplinkach; BiDir omija limity (S,G)'],
          ['Środowiska ciężkie BUM (PXE, dane giełdowe, klastry L2)', 'Underlay Multicast (lub Hybrydowy VNI)', 'Sprzętowa replikacja Spine chroni uplinki Leaf przed mikroskokami'],
          ['Underlay wielowendorowy / Chmura / DCI', 'Ingress Replication', 'Brak konieczności utrzymywania PIM/RP między dostawcami lub lokalizacjami']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zespół operacyjny widzi w `show nve vni` jednocześnie `IR-BGP` i `239.1.2.20` na tym samym Leafie i podejrzewa konflikt',
          causes: [
            'Hybrydowa replikacja per-VNI została wdrożona celowo: zwykłe VLAN-y używają IR, a VLAN-y z dużym multicastem korzystają z `mcast-group`.',
            'Częściowa migracja pozostawiła połowę Leafów jednego VNI na IR, a połowę na multicasting.'
          ],
          resolution: [
            'Zweryfikuj, czy każdy Leaf z VNI `10110` używa spójnie `IR-BGP`, a każdy Leaf z VNI `10220` — `239.1.2.20`.',
            'Zapisz politykę hybrydową VNI w szablonach automatyzacji, aby żaden pojedynczy L2VNI nie mieszał trybów między Leafami.'
          ]
        },
        {
          symptom: 'Fabryka oparta na IR notuje krótkie straty pakietów na uplinkach storage/compute przy przełączeniu węzła klastra L2',
          causes: [
            'Przełączenie generuje skoki ruchu multicast/unknown-unicast w szerokim L2VNI obejmującym 50+ VTEP, zwielokrotnione na Leafie źródłowym.',
            'Mikroskoki osiągają progi współdzielonych buforów ASIC na uplinkach 25G.'
          ],
          resolution: [
            'Sprawdź `show queuing interface ethernet1/49` oraz `show nve vni <vni> counters`, aby skorelować odrzucenia ze skokami BUM.',
            'Ogranicz zasięg L2VNI do mniejszej liczby Leafów, przenieś ten VNI na `mcast-group` albo rozbuduj uplinki do 100G.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wymiarowanie i walidacja hybrydowej polityki IR + Multicast EVPN',
        objectives: [
          'Skonfigurować hybrydowe L2VNI z IR i `mcast-group` na wspólnym interfejsie `nve1`',
          'Wyliczyć dokładny narzut fan-out na uplinku dla scenariusza fabryki 48-Leafowej'
        ],
        steps: [
          'Skonfiguruj L2VNI `10110` z `ingress-replication protocol bgp` oraz L2VNI `10220` z `mcast-group 239.1.2.20` na Leaf-1 i Leaf-2.',
          'Porównaj `show nve vni` i `show bgp l2vpn evpn route-type 3`, aby zestawić atrybuty PTA obu VNI.',
          'Oblicz ruch wychodzący na uplinku źródłowego Leafa dla strumienia BUM 250 Mbps przez 48 VTEP w trybie IR vs Underlay Multicast.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy Head-End Ingress Replication jest lepszym wyborem architektonicznym niż Underlay Multicast w fabryce Nexus EVPN?',
          a: 'B1-B2: W małych i średnich fabrykach lub tam, gdzie priorytetem jest utrzymanie underlayu bez złożoności PIM. Szczegóły Senior: Dla fabryk do ~24–48 Leafów z aktywnym `suppress-arp` i ograniczonym zasięgiem L2VNI tryb IR eliminuje PIM, Anycast-RP oraz MFIB przy minimalnym koszcie na łączach 25G/100G.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy Cisco Nexus 9000 może uruchamiać Ingress Replication i Underlay Multicast jednocześnie na tym samym VTEP?',
          a: 'B1-B2: Tak, o ile różne L2VNI używają odmiennych trybów spójnie na wszystkich Leafach. Szczegóły Senior: Tryb replikacji konfiguruje się per `member vni` pod `interface nve1`. Fabryka bezpiecznie łączy IR dla VNI o niskim BUM i `mcast-group` dla VNI o dużym fan-outcie multicast, pod warunkiem identycznej konfiguracji na wszystkich Leafach danego VNI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak tłumienie ARP zmienia punkt opłacalności między Ingress Replication a Underlay Multicast?',
          a: 'B1-B2: Tłumienie ARP usuwa większość rozgłoszeń, pozwalając Ingress Replication skalować się do większych fabryk. Szczegóły Senior: Ponieważ zapytania ARP są głównym źródłem broadcastu L2 w enterprise, lokalne odpowiedzi RFC 9161 zmniejszają bazowy ruch BUM o 80–95%, przesuwając punkt graniczny IR wyżej, o ile nie dominuje multicast aplikacyjny lub unknown unicast.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekci często konfigurują underlay multicast na Spine od pierwszego dnia, nawet startując z Ingress Replication?',
          a: 'B1-B2: Włączanie PIM na działających Spine’ach później jest ryzykowne, a gotowość pozwala płynnie przełączać pojedyncze VNI. Szczegóły Senior: Włączenie `feature pim` i Anycast-RP/BiDir na nowych Spine’ach przed ruchem produkcyjnym zajmuje minuty i daje bezpieczną ścieżkę awaryjną do przeniesienia hałaśliwego VNI na `mcast-group` bez zmian control plane na Spine.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 5. evpn5d2b-bum-arp-suppression
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-arp-suppression',
    {
      title: 'RFC 9161 та NX-OS suppress-arp: кеш придушення ARP проти Proxy ARP і нюанс TCAM arp-ether',
      designBrief:
        'Розберіть оптимізацію ARP/ND в EVPN за RFC 9161 і NX-OS `suppress-arp`: відрізняйте локальний пошук у кеші придушення ARP від Proxy ARP, вивчіть вимоги виділення TCAM `arp-ether` на старіших EX/Gen1 SKU та шлях локальної відповіді проти glean/флудінгу.',
      overview:
        'У великих сегментах Layer 2 широкомовні ARP-запити створюють левову частку загальнофабричного трафіку BUM і переривань CPU хостів. **RFC 9161** визначає, як VTEP EVPN перехоплюють вхідні ARP Request на вхідному Leaf і відповідають на них локально від імені віддалених кінцевих точок за допомогою даних **EVPN Route Type 2 (MAC/IP Advertisement)**, збережених в апаратному **кеші придушення ARP**. На Cisco Nexus 9000 команда `suppress-arp` під `member vni` перехоплює ARP Request в апаратурі, виконує пошук у кеші ARP L2VNI й або миттєво повертає **локальну ARP-відповідь** зі справжньою MAC-адресою віддаленого хоста, або при промаху передає запит на gleaning/флудінг.',
      keyConcepts: [
        {
          term: 'Придушення ARP проти традиційного Proxy ARP',
          detail: 'Класичний **Proxy ARP** відповідає **власним MAC маршрутизатора**, направляючи трафік через шлюз. **Придушення ARP за RFC 9161** відповідає **справжнім MAC цільового хоста** (вивченим з EVPN Type-2 `MAC+IP`), зберігаючи пряму комутацію Layer 2 через оверлей.'
        },
        {
          term: 'Влучання в кеш (локальна відповідь) проти промаху (флудінг/glean)',
          detail: 'Коли Хост A надсилає ARP Request для Хоста B (`10.10.10.20`), Leaf-1 перехоплює його. При влучанні в кеш Leaf-1 віддає unicast ARP Reply Хосту A (`10.10.10.20 is-at 0050.56ab.0020`) і відкидає broadcast. При промаху Leaf-1 флудить ARP Request по площині BUM L2VNI; відповідь Хоста B оновлює таблицю ARP/HMM на Leaf-2, який анонсує Type-2 `MAC+IP` усім Leaf.'
        },
        {
          term: 'Нюанс виділення TCAM `arp-ether` на старіших EX / Gen1 SKU',
          detail: 'Для апаратного перехоплення пакетів ARP перед флудінгом Nexus 9000 використовує регіон вхідного ACL TCAM (`arp-ether`). На старіших **Nexus 9300-EX** або Cloud Scale Gen1 регіон `arp-ether` типово має **0 слайсів** і вимагає явного виділення (`hardware access-list tcam region arp-ether 256 double-wide`) із перезавантаженням; новіші **FX/FX2/FX3/GX** виділяють його за замовчуванням.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шлях наповнення кешу придушення ARP',
          detail: 'На Leaf-2 локальні кадри ARP/GARP хоста запускають SVI **HMM / ARP gleaning** (`ip arp` / `fabric forwarding anycast-gateway-mac`) — або L2 ARP snooping на чистих L2VNI Leaf. NX-OS передає `{VNI, IP, MAC, Encap-VTEP}` у `l2route` та BGP EVPN Type-2 `MAC+IP`, а віддалені Leaf встановлюють запис у `show ip arp suppression-cache`.'
        },
        {
          title: 'Обробка Gratuitous ARP (GARP) та ARP Probe',
          detail: 'RFC 9161 вимагає особливого поводження з **GARP** (Sender IP == Target IP) та **ARP Probe** (`Sender IP == 0.0.0.0` для IPv4 ACD/визначення дублікатів). NX-OS **не** придушує анонси GARP (вони мають оновлювати/інвалідувати застарілих сусідів) і коректно обробляє проби `0.0.0.0`, щоб працювала детекція конфлікту IP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Спроба ввімкнути `suppress-arp` на Nexus 9300-EX, де регіон TCAM `arp-ether` має розмір `0`, одразу завершується помилкою з вимогою перерозподілу TCAM і перезавантаження (`copy running-config startup-config; reload`). Також не вмикайте `suppress-arp`, якщо в підмережі є клоновані active-standby VIP без перевірки GARP/probe.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевірте `show hardware access-list tcam region | include arp-ether` на всіх моделях Leaf до планування вікна впровадження. Вилучення `no suppress-arp` під `member vni` миттєво повертає прозорий флудінг ARP через BUM без розриву існуючої пересилки Type-2 MAC.'
        }
      ],
      cliTitles: [
        'Аудит регіону TCAM arp-ether і ввімкнення suppress-arp (Simulated evidence)',
        'Перевірка апаратного кешу придушення ARP та статистики влучань/промахів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hardware access-list tcam region | include arp-ether` показує ненульовий double-wide регіон (`256`), `show ip arp suppression-cache vlan 110` відображає локальні (`L`) і віддалені (`R`) записи з привʼязкою `10.10.10.20` до `0050.56ab.0020` через `10.255.0.12`, а `show ip arp suppression-cache statistics` нарощує `Local Proxy Replies` без зростання `Flooded`.',
      comparisonTable: {
        title: 'Придушення ARP за RFC 9161 проти класичного Proxy ARP і звичайного флудінгу',
        headers: ['Механізм', 'MAC у відповіді ARP Reply', 'Шлях пересилання', 'Зменшення широкомовного BUM'],
        rows: [
          ['Звичайний флудінг L2 ARP', 'Цільовий хост відповідає власним MAC', 'Пряма комутація L2', 'Немає — кожен ARP флудить увесь L2VNI'],
          ['Традиційний Proxy ARP', 'Шлюз відповідає MAC маршрутизатора/SVI', 'L3-маршрутизація через шлюз', 'Зменшує міжпідмережевий ARP; змінює L2'],
          ['Придушення ARP EVPN (RFC 9161)', 'Leaf відповідає справжнім MAC цільового хоста', 'Пряма комутація L2 VXLAN', 'Високе — локальна відповідь при влучанні в кеш']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CLI відхиляє `suppress-arp` під `member vni 10110` з помилкою виділення TCAM на Nexus 9300-EX',
          causes: [
            'Регіон TCAM `arp-ether` має розмір `0` в апаратному профілі EX/Gen1.',
            'Бракує вільних слайсів TCAM для виділення `256 double-wide` без стискання невикористаного регіону.'
          ],
          resolution: [
            'Перевірте `show hardware access-list tcam region`, щоб знайти невикористаний регіон (наприклад `span`, `racl` або `ing-ifacl`) для зменшення.',
            'Виділіть `hardware access-list tcam region arp-ether 256 double-wide`, збережіть конфігурацію та перезавантажте Leaf у вікні обслуговування.'
          ]
        },
        {
          symptom: 'ARP Request продовжують флудити між VTEP попри увімкнений `suppress-arp` і живий віддалений хост',
          causes: [
            'Віддалений хост не надсилав ARP/GARP після завантаження, тому його IP відсутній у `ip arp` / `hmm` Leaf-2 і не анонсований у Type-2 `MAC+IP`.',
            'На віддаленому L2VNI відсутній SVI або механізм ARP gleaning, або `suppress-arp` увімкнено лише на одному Leaf.'
          ],
          resolution: [
            'Перевірте `show ip arp suppression-cache vlan 110` і `show bgp l2vpn evpn route-type 2` на обох Leaf щодо записів `MAC+IP`.',
            'Перевірте SVI/Anycast Gateway чи L2 ARP snooping і ввімкніть `suppress-arp` однаково на всіх Leaf у L2VNI 10110.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка влучання проти промаху кешу придушення ARP за RFC 9161',
        objectives: [
          'Перевірити готовність TCAM `arp-ether`',
          'Простежити флудінг при промаху, наповнення Type-2 MAC+IP і подальшу локальну відповідь ARP'
        ],
        steps: [
          'Виконайте `show hardware access-list tcam region | include arp-ether` і підтвердьте ненульовий розмір.',
          'Перегляньте `show ip arp suppression-cache vlan 110` перед тим, як Хост A (`10.10.10.11`) пінгане некешований Хост B (`10.10.10.22`).',
          'Спостерігайте флудінг першого промаху, появу Type-2 `MAC+IP` Хоста B у `show ip arp suppression-cache detail` та зростання `Local Proxy Replies` при наступних ARP від Хоста C.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому різниця між придушенням ARP в EVPN (`suppress-arp`) та класичним Proxy ARP маршрутизатора?',
          a: 'B1-B2: Proxy ARP відповідає MAC-адресою маршрутизатора, а придушення ARP — справжньою MAC-адресою цільового сервера. Деталі Senior: Традиційний Proxy ARP спрямовує пакети на MAC шлюзу для L3-маршрутизації. Придушення ARP за RFC 9161 діє від імені L2-сегмента, повертаючи справжній MAC віддаленого хоста з EVPN Type-2, щоб трафік залишався L2-комутованим.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому старіші Nexus 9300-EX вимагають нарізки TCAM і перезавантаження перед `suppress-arp`, а новіші FX3 — ні?',
          a: 'B1-B2: Старіші комутатори EX типово тримають простір TCAM `arp-ether` на нулі, тож апаратура не перехоплює ARP без зміни розміру. Деталі Senior: Перехоплення ARP вимагає подвійного вхідного регіону TCAM (`arp-ether`). На платформах Gen1/EX NX-OS виділяв йому 0 слайсів для економії TCAM, і перерозподіл потребує перезавантаження конвеєра ASIC, тоді як FX/FX2/FX3/GX виділяють його одразу.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому EVPN VTEP НЕ повинен придушувати кадри Gratuitous ARP (GARP), навіть коли `suppress-arp` увімкнений?',
          a: 'B1-B2: GARP повідомляє про переїзд або зміну MAC хоста, тому всі комутатори й сусіди мусять його почути. Деталі Senior: GARP (`Sender IP == Target IP`) — це не запит, а примусове оновлення при vMotion, перемиканні NIC чи міграції VIP для перезапису застарілих ARP-кешів. Його придушення залишило б сусідів зі старим MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо пошук у кеші придушення ARP на Leaf-1 дає промах, як Leaf-1 згодом дізнається IP віддаленого хоста для подальшого придушення?',
          a: 'B1-B2: Leaf-1 флудить цей перший ARP Request, а віддалений Leaf вивчає відповідь і анонсує її через BGP EVPN. Деталі Senior: При промаху Leaf-1 відправляє ARP Request через площину BUM L2VNI. Коли Хост B відповідає на Leaf-2, Leaf-2 перехоплює `{MAC, IP}` у HMM/L2RIB і генерує маршрут EVPN Type-2 MAC+IP, заповнюючи кеш Leaf-1.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'RFC 9161 i NX-OS suppress-arp: pamięć tłumienia ARP vs Proxy ARP oraz niuans TCAM arp-ether',
      designBrief:
        'Przeanalizuj optymalizację ARP/ND w EVPN według RFC 9161 i NX-OS `suppress-arp`: odróżnij lokalne wyszukiwanie w pamięci tłumienia ARP od Proxy ARP, poznaj wymóg podziału TCAM `arp-ether` na starszych modelach EX/Gen1 oraz ścieżkę lokalnej odpowiedzi vs glean/zalewanie.',
      overview:
        'W rozległych segmentach Layer 2 rozgłoszenia ARP są głównym źródłem fabrycznego ruchu BUM i przerwań CPU na hostach. **RFC 9161** definiuje sposób, w jaki VTEP EVPN przechwytują przychodzące zapytania ARP Request na wejściowym Leafie i odpowiadają na nie lokalnie w imieniu zdalnych punktów końcowych na podstawie tras **EVPN Route Type 2 (MAC/IP Advertisement)** przechowywanych w sprzętowej **pamięci tłumienia ARP**. Na Cisco Nexus 9000 włączenie `suppress-arp` pod `member vni` przechwytuje pakiety ARP sprzętowo, sprawdza pamięć ARP danego L2VNI i albo wysyła natychmiastową **lokalną odpowiedź ARP** z prawdziwym adresem MAC zdalnego hosta, albo przy braku wpisu kieruje zapytanie do zalewania/gleaningu.',
      keyConcepts: [
        {
          term: 'Tłumienie ARP vs tradycyjne Proxy ARP',
          detail: 'Tradycyjne **Proxy ARP** odpowiada **własnym adresem MAC routera**, kierując ruch przez bramę. **Tłumienie ARP według RFC 9161** odpowiada **rzeczywistym adresem MAC hosta docelowego** (nauczonym z EVPN Type-2 `MAC+IP`), zachowując bezpośrednie przełączanie Layer 2 w nakładce.'
        },
        {
          term: 'Trafienie w pamięci (lokalna odpowiedź) vs brak wpisu (zalewanie/glean)',
          detail: 'Gdy Host A wysyła ARP Request o Hosta B (`10.10.10.20`), Leaf-1 przechwytuje ramkę. Przy trafieniu Leaf-1 odsyła unicastowy ARP Reply do Hosta A (`10.10.10.20 is-at 0050.56ab.0020`) i odrzuca broadcast. Przy braku wpisu Leaf-1 zalewa ARP Request w płaszczyźnie BUM L2VNI; odpowiedź Hosta B aktualizuje tablicę ARP/HMM na Leaf-2, który ogłasza Type-2 `MAC+IP` wszystkim Leafom.'
        },
        {
          term: 'Niuans podziału TCAM `arp-ether` na starszych modelach EX / Gen1',
          detail: 'Do sprzętowego przechwytywania pakietów ARP przed zalaniem Nexus 9000 wykorzystuje region wejściowego ACL TCAM (`arp-ether`). Na starszych **Nexus 9300-EX** lub platformach Cloud Scale Gen1 region `arp-ether` ma domyślnie **0 wycinków** i wymaga jawnego przydziału (`hardware access-list tcam region arp-ether 256 double-wide`) oraz restartu; nowsze **FX/FX2/FX3/GX** mają go wydzielonego fabrycznie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścieżka zapełniania pamięci tłumienia ARP',
          detail: 'Na Leaf-2 lokalne ramki ARP/GARP hosta uruchamiają na SVI **HMM / ARP gleaning** (`ip arp` / `fabric forwarding anycast-gateway-mac`) — lub L2 ARP snooping na czystych Leafach L2VNI. NX-OS przekazuje `{VNI, IP, MAC, Encap-VTEP}` do `l2route` i BGP EVPN Type-2 `MAC+IP`, co zdalne Leafy instalują w `show ip arp suppression-cache`.'
        },
        {
          title: 'Obsługa Gratuitous ARP (GARP) i sond ARP Probe',
          detail: 'RFC 9161 wymaga szczególnego traktowania **GARP** (Sender IP == Target IP) oraz **ARP Probe** (`Sender IP == 0.0.0.0` używanych w IPv4 ACD). NX-OS **nie** tłumi ogłoszeń GARP (muszą aktualizować nieaktualnych sąsiadów) i poprawnie obsługuje sondy `0.0.0.0`, aby wykrywanie konfliktów IP nadal działało.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Próba włączenia `suppress-arp` na Nexus 9300-EX, gdzie region TCAM `arp-ether` ma rozmiar `0`, natychmiast kończy się błędem wymagającym przebudowy TCAM i restartu (`copy running-config startup-config; reload`). Nie włączaj też `suppress-arp`, gdy hosty w podsieci używają klonowanych VIP active-standby bez weryfikacji GARP/probe.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Sprawdź `show hardware access-list tcam region | include arp-ether` na wszystkich modelach Leafów przed oknem wdrożenia. Usunięcie przez `no suppress-arp` pod `member vni` natychmiast przywraca przezroczyste zalewanie ARP przez BUM bez przerywania istniejącego przekazywania Type-2 MAC.'
        }
      ],
      cliTitles: [
        'Audyt regionu TCAM arp-ether i włączenie suppress-arp (Simulated evidence)',
        'Inspekcja sprzętowej pamięci tłumienia ARP oraz statystyk trafień/chybień (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hardware access-list tcam region | include arp-ether` raportuje niezerowy przydział double-wide (`256`), `show ip arp suppression-cache vlan 110` pokazuje lokalne (`L`) i zdalne (`R`) wpisy mapujące `10.10.10.20` na `0050.56ab.0020` przez `10.255.0.12`, a `show ip arp suppression-cache statistics` zwiększa `Local Proxy Replies` bez przyrostu `Flooded`.',
      comparisonTable: {
        title: 'Tłumienie ARP RFC 9161 vs tradycyjne Proxy ARP vs standardowe zalewanie',
        headers: ['Mechanizm', 'MAC zwracany w ARP Reply', 'Ścieżka przekazywania', 'Redukcja rozgłoszeń BUM'],
        rows: [
          ['Standardowe zalewanie L2 ARP', 'Host docelowy odpowiada własnym MAC', 'Bezpośrednie przełączanie L2', 'Brak — każdy ARP zalewa cały L2VNI'],
          ['Tradycyjne Proxy ARP', 'Brama odpowiada MAC routera/SVI', 'Routing L3 przez bramę', 'Redukuje ARP spoza podsieci; zmienia domenę L2'],
          ['Tłumienie ARP EVPN (RFC 9161)', 'Leaf odpowiada prawdziwym MAC hosta docelowego', 'Bezpośrednie przełączanie L2 VXLAN', 'Wysoka — lokalna odpowiedź przy trafieniu w pamięć']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CLI odrzuca `suppress-arp` pod `member vni 10110` z błędem alokacji TCAM na przełączniku Nexus 9300-EX',
          causes: [
            'Region TCAM `arp-ether` ma przydzielone `0` wycinków w profilu sprzętowym EX/Gen1.',
            'Brak wolnych wycinków TCAM do alokacji `256 double-wide` bez zmniejszenia innego nieużywanego regionu.'
          ],
          resolution: [
            'Sprawdź `show hardware access-list tcam region`, aby wskazać nieużywany region (np. `span`, `racl` lub `ing-ifacl`) do zmniejszenia.',
            'Skonfiguruj `hardware access-list tcam region arp-ether 256 double-wide`, zapisz konfigurację i przeładuj Leaf w oknie serwisowym.'
          ]
        },
        {
          symptom: 'Zapytania ARP nadal zalewają sieć między VTEP mimo włączonego `suppress-arp` i aktywnego hosta zdalnego',
          causes: [
            'Host zdalny nie wysłał ARP/GARP od startu, więc jego IP nie istnieje w `ip arp` / `hmm` na Leaf-2 i nie ogłoszono Type-2 `MAC+IP`.',
            'Zdalny L2VNI nie ma SVI lub mechanizmu ARP gleaning albo `suppress-arp` włączono tylko na jednym Leafie.'
          ],
          resolution: [
            'Sprawdź `show ip arp suppression-cache vlan 110` oraz `show bgp l2vpn evpn route-type 2` na obu Leafach pod kątem wpisów `MAC+IP`.',
            'Zweryfikuj SVI/Anycast Gateway lub L2 ARP snooping i włącz `suppress-arp` jednolicie na wszystkich Leafach w L2VNI 10110.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja trafień vs chybień w pamięci tłumienia ARP RFC 9161',
        objectives: [
          'Zweryfikować gotowość regionu TCAM `arp-ether`',
          'Prześledzić zalewanie po chybieniu, zasilenie Type-2 MAC+IP oraz kolejne lokalne odpowiedzi ARP'
        ],
        steps: [
          'Uruchom `show hardware access-list tcam region | include arp-ether` i potwierdź niezerowy przydział.',
          'Sprawdź `show ip arp suppression-cache vlan 110` przed wysłaniem pingu z Hosta A (`10.10.10.11`) do niebuforowanego Hosta B (`10.10.10.22`).',
          'Obserwuj pierwsze zalanie po chybieniu, pojawienie się wpisu Type-2 `MAC+IP` Hosta B w `show ip arp suppression-cache detail` oraz przyrost `Local Proxy Replies` przy kolejnych zapytaniach ARP od Hosta C.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między tłumieniem ARP w EVPN (`suppress-arp`) a klasycznym Proxy ARP routera?',
          a: 'B1-B2: Proxy ARP odpowiada adresem MAC routera, a tłumienie ARP odpowiada rzeczywistym adresem MAC serwera docelowego. Szczegóły Senior: Tradycyjne Proxy ARP skłania nadawcę do wysyłania pakietów na MAC bramy w celu routingu L3. Tłumienie ARP według RFC 9161 działa w imieniu segmentu L2, zwracając prawdziwy MAC zdalnego hosta z EVPN Type-2, aby ruch pozostał przełączany w L2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego starsze Nexus 9300-EX wymagają podziału TCAM i restartu przed włączeniem `suppress-arp`, a nowsze FX3 nie?',
          a: 'B1-B2: Starsze przełączniki EX mają domyślnie wyzerowany region TCAM `arp-ether`, więc sprzęt nie przechwytuje ARP przed zmianą rozmiaru. Szczegóły Senior: Sprzętowe przechwytywanie ARP wymaga wejściowego regionu TCAM o podwójnej szerokości (`arp-ether`). Platformy Gen1/EX miały `0` wycinków w celu oszczędzania TCAM, a realokacja wymaga restartu potoku ASIC, podczas gdy FX/FX2/FX3/GX rezerwują go fabrycznie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego EVPN VTEP NIE może tłumić ramek Gratuitous ARP (GARP) nawet przy włączonym `suppress-arp`?',
          a: 'B1-B2: GARP ogłasza przeniesienie hosta lub zmianę MAC, więc wszystkie przełączniki i sąsiedzi muszą go usłyszeć. Szczegóły Senior: GARP (`Sender IP == Target IP`) nie jest zapytaniem, lecz wymuszoną aktualizacją używaną przy vMotion, przełączeniu NIC czy migracji VIP, która nadpisuje nieaktualne wpisy ARP. Tłumienie GARP pozostawiłoby sąsiadów ze starym adresem MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli wyszukiwanie w pamięci tłumienia ARP na Leaf-1 zakończy się chybieniem, skąd Leaf-1 poznaje IP zdalnego hosta na przyszłość?',
          a: 'B1-B2: Leaf-1 zalewa to pierwsze zapytanie ARP, a zdalny Leaf uczy się odpowiedzi i rozsyła ją przez BGP EVPN. Szczegóły Senior: Przy braku wpisu Leaf-1 wysyła ARP Request przez płaszczyznę BUM L2VNI. Gdy Host B odpowie na Leaf-2, Leaf-2 przechwytuje `{MAC, IP}` do HMM/L2RIB i generuje trasę EVPN Type-2 MAC+IP, zasilając pamięć Leaf-1 dla kolejnych zapytań.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. evpn5d2b-bum-ipv6-nd-suppression
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-ipv6-nd-suppression',
    {
      title: 'Придушення IPv6 Neighbor Discovery: кешування NS/NA, DAD та крайні випадки мовчазних IPv6-хостів',
      designBrief:
        'Дослідіть, як EVPN придушує мультикаст-трафік IPv6 Neighbor Solicitation (NS) через RFC 9161 / NX-OS ND suppression, зберігаючи роботу Duplicate Address Detection (DAD) і долаючи крайні випадки з мультиадресними чи мовчазними IPv6-хостами.',
      overview:
        'IPv6 повністю усуває IPv4 broadcast, замінюючи ARP протоколом **ICMPv6 Neighbor Discovery (ND, RFC 4861)**, що надсилається на **Solicited-Node Multicast** адреси (`ff02::1:ffxx:xxxx`, Ethernet MAC `33:33:ff:xx:xx:xx`). Оскільки кожна група Solicited-Node Multicast потрапляє у площину BUM L2VNI оверлею, непридушений трафік IPv6 NS усе одно флудить усі Leaf у L2VNI, якщо не активовано MLD snooping або **придушення ND**. В NX-OS `suppress-arp` (що керує придушенням як IPv4 ARP, так і IPv6 ND на EVPN L2VNI разом із `ipv6 nd` / `fabric forwarding`) перехоплює Neighbor Solicitation на вхідному VTEP і локально відповідає пакетом **Neighbor Advertisement (NA)** із записів EVPN Type-2 `MAC+IPv6`.',
      keyConcepts: [
        {
          term: 'Перехоплення Solicited-Node Multicast (`ff02::1:ff00:0/104`)',
          detail: 'Кожна адреса IPv6 автоматично підписується на групу Solicited-Node Multicast зі своїх останніх 24 біт. Без придушення ND пакети Neighbor Solicitation викликають L2 мультикаст-флудінг по дереву BUM L2VNI; придушення ND перехоплює ICMPv6 Type 135 (NS) у TCAM і відповідає локально ICMPv6 Type 136 (NA).'
        },
        {
          term: 'Виняток DAD NS (джерело `::`)',
          detail: 'Під час SLAAC або призначення DHCPv6 хост надсилає **DAD Neighbor Solicitation** із **невизначеним джерелом `::`** до остаточного володіння адресою. За RFC 9161, якщо VTEP уже має валідний віддалений запис Type-2 для цієї IPv6-адреси з іншим MAC, він відповідає (або флудить DAD), щоб хост виявив колізію.'
        },
        {
          term: 'Кілька IPv6-адрес і адреси Link-Local / Privacy',
          detail: 'На відміну від IPv4 (зазвичай 1 IP на NIC), один інтерфейс IPv6 одночасно має **Link-Local (`fe80::/10`)**, одну чи кілька **Global/ULA (`2001:db8::/32`)** та тимчасові **адреси приватності RFC 8981** — що розширює таблиці Type-2 MAC+IPv6 і підвищує ризик мовчазних вторинних IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Апаратне перехоплення NX-OS та формування NA',
          detail: 'На Nexus 9000 Cloud Scale ASIC опція `suppress-arp` для `member vni` програмує TCAM `arp-ether` / ND suppression для перенаправлення IPv6 NS (`ICMPv6 Type 135`) у локальний рушій придушення. При влучанні для `2001:db8:10::20` NX-OS формує unicast Neighbor Advertisement (`Target=2001:db8:10::20, TLLAO=0050.56ab.0020`, `Override=0/Solicited=1`) і віддає запитувачу.'
        },
        {
          title: 'Router Solicitation / Advertisement і межа Link-Local',
          detail: 'Router Solicitation (`ff02::2`) та Router Advertisement Anycast Gateway (`fe80::` link-local MAC SVI) обробляються локальним SVI Anycast Gateway на Leaf (`ipv6 address` + `fabric forwarding mode anycast-gateway`), утримуючи виявлення шлюзу за замовчуванням локально без проходу через ядро VXLAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Стежте за масштабом **ND-кешу** і **ротацією privacy-адрес**: сервери, що щодня змінюють тимчасові IPv6-адреси, множать маршрути EVPN Type-2 і таблиці придушення ARP/ND. Крім того, якщо на чистому L2VNI бракує `ipv6 address` на SVI або IPv6 gleaning, вторинні IPv6-адреси залишаються мовчазними у Type-2.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед активацією dual-stack придушення ND на великих кластерах Linux/Kubernetes оцініть кількість маршрутів у `show bgp l2vpn evpn summary` і записів у `show ipv6 nd suppression-cache`; тримайте напоготові `no suppress-arp` або ізоляцію per-VNI на випадок сплеску CPU control plane від privacy-ротацій.'
        },
          'Передумова та ризик: переконайтеся в узгоджених налаштуваннях Anycast Gateway link-local/VIP і параметрів DAD/NS на всіх Leaf до ввімкнення ND suppression.'
        ],
      cliTitles: [
        'Конфігурація Dual-Stack SVI Anycast Gateway та придушення ND в NVE (Simulated evidence)',
        'Перевірка кешу придушення IPv6 ND, записів Type-2 MAC+IPv6 і DAD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ipv6 nd suppression-cache vlan 110` показує `2001:db8:10::20` із привʼязкою до `0050.56ab.0020` на віддаленому VTEP `10.255.0.12`, `show bgp l2vpn evpn route-type 2` містить 128-бітні IPv6 NLRI (`[2]:[0]:[0]:[48]:[0050.56ab.0020]:[128]:[2001:db8:10::20]`), а `show ipv6 nd suppression-cache statistics` фіксує локальні відповіді NA.',
      comparisonTable: {
        title: 'Механіка придушення IPv4 ARP проти придушення IPv6 ND',
        headers: ['Параметр', 'Придушення IPv4 ARP', 'Придушення IPv6 ND'],
        rows: [
          ['Перехоплюваний кадр', 'Ethernet `0x0806` ARP Broadcast (`ff:ff:ff:ff:ff:ff`)', 'ICMPv6 Type 135 NS (`33:33:ff:xx:xx:xx`)'],
          ['Кадр локальної відповіді', 'Unicast ARP Reply із цільовим MAC', 'Unicast ICMPv6 Type 136 NA із TLLAO MAC'],
          ['Виявлення дублікатів', 'ARP Probe (`Sender IP = 0.0.0.0`)', 'DAD NS (`Source IP = ::`)'],
          ['Кількість адрес на NIC', 'Зазвичай 1 IPv4-адреса', 'Link-local + Global + SLAAC/Privacy (3–6+ IP)'],
          ['Довжина IP в EVPN Type-2', '32-бітний IPv4 (`[32]:[10.10.10.20]`)', '128-бітний IPv6 (`[128]:[2001:db8:10::20]`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Придушення IPv4 ARP у VLAN 110 працює, але IPv6 Neighbor Solicitation не знаходить щойно доданий вторинний IPv6 VIP',
          causes: [
            'Вторинна IPv6-адреса додана в гостьовій ОС тихо без відправлення небажаного NA або DAD NS.',
            'Віддалений Leaf не згенерував Type-2 `MAC+IPv6` або на ньому відсутній `ipv6` SVI / ND snooping.'
          ],
          resolution: [
            'Перевірте `show ipv6 nd suppression-cache vlan 110` і `show ipv6 neighbor vlan 110` на віддаленому Leaf, де розміщений хост.',
            'Переконайтеся, що хост шле DAD/unsolicited NA при призначенні VIP (або запустіть вихідний NS/пінг із VIP), щоб HMM/L2RIB створив Type-2 `MAC+IPv6`.'
          ]
        },
        {
          symptom: 'Хост зависає в IPv6 DAD (`Tentative`) або фіксує хибний дублікат після живої міграції VM',
          causes: [
            'Старий Leaf ще утримує застарілий запис `MAC+IPv6` Type-2, поки VM повторно запускає DAD на новому Leaf із тим самим MAC.',
            'Застарілий запис Neighbor Cache лишився в HMM під час швидкого vMotion до оновлення послідовності мобільності.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn route-type 2` на наявність конкуруючих шляхів із різними номерами послідовності (`seq:`).',
            'Узгодьте версії придушення ND в NX-OS 10.4(x) на обох Leaf і перевірте, що VM надсилає unsolicited NA після переїзду для очищення старого VTEP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження IPv6 Solicited-Node Multicast та DAD при придушенні ND',
        objectives: [
          'Перевірити 128-бітне кодування EVPN Type-2 IPv6 NLRI',
          'Розрізнити звичайні локальні відповіді NS та обробку DAD (джерело `::`)'
        ],
        steps: [
          'Увімкніть dual-stack Anycast Gateway (`2001:db8:10::1/64`) і `suppress-arp` у VLAN 110 / L2VNI 10110.',
          'Призначте `2001:db8:10::11` на Хост A (Leaf-1) і `2001:db8:10::22` на Хост B (Leaf-2) та перевірте `show ipv6 nd suppression-cache detail`.',
          'Перегляньте `show bgp l2vpn evpn route-type 2` щодо NLRI `[128]:[2001:db8:10::22]` і простежте `show ipv6 nd suppression-cache statistics` під час пінгу A->B.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому IPv6 Neighbor Discovery усе одно породжує флудінг BUM в EVPN-фабриці, хоча в IPv6 немає broadcast?',
          a: 'B1-B2: Neighbor Solicitation використовує Solicited-Node Multicast, який VXLAN передає як L2 BUM у межах L2VNI. Деталі Senior: IPv6 NS адресується на `ff02::1:ffxx:xxxx` (`33:33:ff:xx:xx:xx`). Без придушення ND чи MLD snooping через NVE кожен NS флудить по всьому списку реплікації L2VNI так само, як IPv4 ARP broadcast.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що таке DAD Neighbor Solicitation і чому придушення ND має обробляти його інакше за звичайний NS?',
          a: 'B1-B2: DAD використовує джерело `::` для перевірки, чи не зайнятий IP; сліпе придушення приховало б конфлікт адрес. Деталі Senior: DAD за RFC 4861 шле NS із джерелом `::` перед активацією адреси. За RFC 9161, якщо в кеші придушення цей IP вже належить **іншому** MAC, VTEP відповідає (або пропускає DAD для провалу); якщо це той самий MAC при міграції, він не повинен блокувати хост.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому dual-stack або IPv6-насичені сервери створюють значно більше навантаження на таблиці EVPN Type-2, ніж суто IPv4-сервери?',
          a: 'B1-B2: Кожен інтерфейс IPv6 несе кілька адрес, породжуючи кілька маршрутів EVPN Type-2 на один MAC. Деталі Senior: Один NIC зазвичай має link-local адресу, основну global/ULA адресу, SLAAC/privacy адреси та IP контейнерів — і кожна створює окремий маршрут EVPN Type-2 `MAC+IPv6` у BGP, L2RIB та кеші ND.',
          difficulty: 'Senior'
        },
        {
          q: 'Як NX-OS розрізняє Neighbor Discovery для Anycast Gateway та Neighbor Discovery для іншої VM у тій самій підмережі?',
          a: 'B1-B2: Запити до Anycast Gateway обробляє локальний SVI Leaf, а запити до віддалених VM ідуть у кеш придушення ND. Деталі Senior: Кожен Leaf володіє IP `fe80::` / `2001:db8:10::1` і спільним `anycast-gateway-mac`, тому NS на шлюз завершується на локальному SVI; NS на віддалену VM (`2001:db8:10::20`) перехоплює логіка `suppress-arp` ND за маршрутами Type-2.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Tłumienie IPv6 Neighbor Discovery: buforowanie NS/NA, DAD i przypadki brzegowe cichych hostów IPv6',
      designBrief:
        'Przeanalizuj, w jaki sposób EVPN tłumi ruch multicast IPv6 Neighbor Solicitation (NS) zgodnie z RFC 9161 / tłumieniem ND w NX-OS, zachowując działanie Duplicate Address Detection (DAD) oraz radząc sobie z wieloadresowymi i cichymi hostami IPv6.',
      overview:
        'IPv6 całkowicie eliminuje broadcast IPv4, zastępując ARP protokołem **ICMPv6 Neighbor Discovery (ND, RFC 4861)** wysyłanym na adresy **Solicited-Node Multicast** (`ff02::1:ffxx:xxxx`, MAC Ethernet `33:33:ff:xx:xx:xx`). Ponieważ każda grupa Solicited-Node Multicast trafia do płaszczyzny BUM L2VNI nakładki, nietłumiony ruch IPv6 NS nadal zalewa każdy Leaf w L2VNI, dopóki nie działa MLD snooping lub **tłumienie ND**. W NX-OS opcja `suppress-arp` (sterująca tłumieniem zarówno IPv4 ARP, jak i IPv6 ND na EVPN L2VNI obok `ipv6 nd` / `fabric forwarding`) przechwytuje Neighbor Solicitation na wejściowym VTEP i odpowiada lokalnie pakietem **Neighbor Advertisement (NA)** z wpisów EVPN Type-2 `MAC+IPv6`.',
      keyConcepts: [
        {
          term: 'Przechwytywanie Solicited-Node Multicast (`ff02::1:ff00:0/104`)',
          detail: 'Każdy adres IPv6 automatycznie subskrybuje grupę Solicited-Node Multicast tworzoną z jego ostatnich 24 bitów. Bez tłumienia ND pakiety Neighbor Solicitation wywołują zalewanie multicast L2 na drzewie BUM L2VNI; tłumienie ND przechwytuje ICMPv6 Type 135 (NS) w TCAM i odpowiada lokalnie komunikatem ICMPv6 Type 136 (NA).'
        },
        {
          term: 'Wyjątek dla DAD NS (źródło `::`)',
          detail: 'Podczas bezstanowego przydziału lub DHCPv6 host wysyła **DAD Neighbor Solicitation** ze **źródłowym IP `::` (nieokreślonym)** przed przejęciem adresu. Według RFC 9161, jeśli VTEP posiada już ważny zdalny wpis Type-2 dla tego IPv6 z innym MAC, odpowiada (lub zalewa DAD), aby host wykrył kolizję.'
        },
        {
          term: 'Wiele adresów IPv6 oraz adresy Link-Local / Privacy',
          detail: 'W przeciwieństwie do IPv4 (zwykle 1 IP na kartę NIC), pojedynczy interfejs IPv6 utrzymuje jednocześnie **Link-Local (`fe80::/10`)**, jeden lub więcej **Global/ULA (`2001:db8::/32`)** oraz tymczasowe **adresy prywatności RFC 8981** — powiększając tablice Type-2 MAC+IPv6 i ryzyko cichych adresów dodatkowych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sprzętowe przechwytywanie w NX-OS i budowa NA',
          detail: 'Na układach Cloud Scale ASIC Nexus 9000 włączenie `suppress-arp` na `member vni` programuje TCAM `arp-ether` / ND suppression do kierowania pakietów IPv6 NS (`ICMPv6 Type 135`) do lokalnego silnika tłumienia. Przy trafieniu dla `2001:db8:10::20` NX-OS generuje unicastowy Neighbor Advertisement (`Target=2001:db8:10::20, TLLAO=0050.56ab.0020`, `Override=0/Solicited=1`).'
        },
        {
          title: 'Router Solicitation / Advertisement i zasięg Link-Local',
          detail: 'Router Solicitation (`ff02::2`) oraz Router Advertisement bramy Anycast (`fe80::` link-local MAC SVI) obsługiwane są przez lokalny SVI Anycast Gateway na Leafie (`ipv6 address` + `fabric forwarding mode anycast-gateway`), utrzymując odkrywanie bramy domyślnej lokalnie bez przechodzenia przez rdzeń VXLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Monitoruj skalę **pamięci ND** oraz **rotację adresów prywatności**: serwery codziennie rotujące tymczasowe adresy IPv6 zwielokrotniają trasy EVPN Type-2 i wpisy w pamięciach tłumienia ARP/ND. Ponadto, jeśli na czystym L2VNI brakuje `ipv6 address` na SVI lub gleaningu IPv6, dodatkowe adresy IPv6 pozostają ciche w Type-2.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed włączeniem dwustackowego tłumienia ND w dużych klastrach Linux/Kubernetes zmierz liczbę tras w `show bgp l2vpn evpn summary` i wpisów `show ipv6 nd suppression-cache`; zachowaj `no suppress-arp` lub izolację per-VNI na wypadek skoku CPU control plane przez rotację adresów tymczasowych.'
        },
          'Warunek wstępny i ryzyko: zapewnij spójną konfigurację adresacji Anycast Gateway link-local/VIP oraz parametrów DAD/NS na wszystkich Leaf przed włączeniem ND suppression.'
        ],
      cliTitles: [
        'Konfiguracja Dual-Stack SVI Anycast Gateway oraz tłumienia ND w NVE (Simulated evidence)',
        'Weryfikacja pamięci tłumienia IPv6 ND, tras Type-2 MAC+IPv6 i DAD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ipv6 nd suppression-cache vlan 110` prezentuje `2001:db8:10::20` zmapowane na `0050.56ab.0020` ze zdalnym VTEP `10.255.0.12`, `show bgp l2vpn evpn route-type 2` wyświetla 128-bitowe NLRI IPv6 (`[2]:[0]:[0]:[48]:[0050.56ab.0020]:[128]:[2001:db8:10::20]`), a `show ipv6 nd suppression-cache statistics` zlicza lokalne odpowiedzi NA.',
      comparisonTable: {
        title: 'Mechanika tłumienia IPv4 ARP vs tłumienia IPv6 ND',
        headers: ['Wymiar', 'Tłumienie IPv4 ARP', 'Tłumienie IPv6 ND'],
        rows: [
          ['Przechwytywana ramka', 'Ethernet `0x0806` ARP Broadcast (`ff:ff:ff:ff:ff:ff`)', 'ICMPv6 Type 135 NS (`33:33:ff:xx:xx:xx`)'],
          ['Ramka lokalnej odpowiedzi', 'Unicast ARP Reply z docelowym MAC', 'Unicast ICMPv6 Type 136 NA z TLLAO MAC'],
          ['Wykrywanie duplikatów', 'ARP Probe (`Sender IP = 0.0.0.0`)', 'DAD NS (`Source IP = ::`)'],
          ['Adresy na kartę NIC', 'Zwykle 1 adres IPv4', 'Link-local + Global + SLAAC/Privacy (3–6+ IP)'],
          ['Długość IP w EVPN Type-2', '32-bitowy IPv4 (`[32]:[10.10.10.20]`)', '128-bitowy IPv6 (`[128]:[2001:db8:10::20]`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Tłumienie IPv4 ARP działa w VLAN 110, ale IPv6 Neighbor Solicitation nie odnajduje nowo dodanego dodatkowego VIP IPv6',
          causes: [
            'Dodatkowy adres IPv6 został przypisany w systemie gościa po cichu bez wysłania niezamówionego NA ani DAD NS.',
            'Zdalny Leaf nie wygenerował trasy Type-2 `MAC+IPv6` lub brakuje na nim `ipv6` SVI / ND snooping.'
          ],
          resolution: [
            'Sprawdź `show ipv6 nd suppression-cache vlan 110` oraz `show ipv6 neighbor vlan 110` na zdalnym Leafie obsługującym hosta.',
            'Upewnij się, że host wysyła DAD/unsolicited NA przy dodaniu VIP (lub wyślij wychodzący NS/ping z VIP), aby HMM/L2RIB utworzył Type-2 `MAC+IPv6`.'
          ]
        },
        {
          symptom: 'Host zawiesza się w IPv6 DAD (`Tentative`) lub zgłasza fałszywy duplikat po migracji VM na żywo',
          causes: [
            'Stary Leaf nadal utrzymuje nieaktualny wpis `MAC+IPv6` Type-2, gdy VM ponawia DAD na nowym Leafie z tym samym MAC.',
            'Nieaktualny wpis Neighbor Cache pozostał w HMM podczas szybkiego vMotion przed aktualizacją numeru sekwencji mobilności.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn route-type 2` pod kątem konkurujących ścieżek z różnymi numerami sekwencji (`seq:`).',
            'Ujednolić wersję tłumienia ND w NX-OS 10.4(x) na obu Leafach i upewnij się, że VM wysyła unsolicited NA po migracji, aby wyczyścić stary VTEP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie IPv6 Solicited-Node Multicast i DAD przy tłumieniu ND',
        objectives: [
          'Zweryfikować 128-bitowe kodowanie EVPN Type-2 IPv6 NLRI',
          'Rozróżnić standardowe lokalne odpowiedzi NS od obsługi DAD (źródło `::`)'
        ],
        steps: [
          'Włącz dual-stack Anycast Gateway (`2001:db8:10::1/64`) i `suppress-arp` w VLAN 110 / L2VNI 10110.',
          'Przypisz `2001:db8:10::11` na Hoście A (Leaf-1) i `2001:db8:10::22` na Hoście B (Leaf-2), po czym sprawdź `show ipv6 nd suppression-cache detail`.',
          'Przeanalizuj `show bgp l2vpn evpn route-type 2` pod kątem NLRI `[128]:[2001:db8:10::22]` i obserwuj `show ipv6 nd suppression-cache statistics` podczas pingu A->B.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego IPv6 Neighbor Discovery nadal generuje zalewanie BUM w fabryce EVPN, mimo że IPv6 nie używa broadcastu?',
          a: 'B1-B2: Neighbor Solicitation korzysta z Solicited-Node Multicast, który VXLAN traktuje jako ruch L2 BUM w obrębie L2VNI. Szczegóły Senior: IPv6 NS kierowane jest na `ff02::1:ffxx:xxxx` (`33:33:ff:xx:xx:xx`). Bez tłumienia ND lub MLD snooping przez NVE każdy NS zalewa całą listę replikacji L2VNI podobnie jak broadcast IPv4 ARP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czym jest DAD Neighbor Solicitation i dlaczego tłumienie ND musi traktować go inaczej niż zwykłe NS?',
          a: 'B1-B2: DAD używa adresu źródłowego `::`, aby sprawdzić, czy IP jest wolny; ślepe tłumienie ukryłoby konflikt adresów. Szczegóły Senior: DAD według RFC 4861 wysyła NS ze źródłem `::` przed przejęciem adresu. W RFC 9161, jeśli pamięć tłumienia wskazuje, że IP należy już do **innego** MAC, VTEP odpowiada (lub pozwala DAD zawieść); przy tym samym MAC podczas mobilności nie może blokować hosta.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego serwery dual-stack lub intensywnie używające IPv6 obciążają tablice EVPN Type-2 znacznie bardziej niż hosty wyłącznie IPv4?',
          a: 'B1-B2: Pojedynczy interfejs IPv6 posiada wiele adresów, generując po kilka tras EVPN Type-2 dla jednego MAC. Szczegóły Senior: Jedna karta NIC zazwyczaj utrzymuje adres link-local, główny adres global/ULA, adresy SLAAC/privacy oraz adresy kontenerów — każdy z nich tworzy osobną trasę EVPN Type-2 `MAC+IPv6` w BGP, L2RIB i pamięci ND.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób NX-OS odróżnia Neighbor Discovery dla Anycast Gateway od Neighbor Discovery dla innej VM w tej samej podsieci?',
          a: 'B1-B2: Zapytania do bramy Anycast obsługuje lokalne SVI Leafa, natomiast zapytania o zdalne VM trafiają do pamięci tłumienia ND. Szczegóły Senior: Każdy Leaf posiada adres `fe80::` / `2001:db8:10::1` oraz wspólny `anycast-gateway-mac`, więc NS do bramy kończy się lokalnie w SVI; NS do zdalnej VM (`2001:db8:10::20`) przechwytuje mechanizm `suppress-arp` ND na bazie tras Type-2.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. evpn5d2b-bum-control-vs-data-learning
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-control-vs-data-learning',
    {
      title: 'Розмежування навчання control plane і data plane: локальний MAC, віддалений EVPN MAC, ARP/HMM, кеш придушення та таблиці BGP',
      designBrief:
        'Розберіть пʼять окремих таблиць пересилання та control plane усередині VTEP Cisco Nexus 9000 EVPN — локальну MAC, віддалену EVPN MAC у L2RIB, таблицю хостів ARP/HMM, кеш придушення ARP і BGP EVPN RIB — та простежте оновлення і старіння кожної з них.',
      overview:
        'Однією з найчастіших причин хибної діагностики в EVPN-VXLAN є сприйняття «таблиці MAC» і «таблиці ARP» як єдиної спільної бази. У **Cisco NX-OS** VTEP EVPN підтримує **пʼять окремих, слабко звʼязаних таблиць** між апаратурою та програмними демонами: (1) **локальну таблицю MAC L2FM**, (2) **таблицю L2RIB (`l2route`)**, (3) **таблицю BGP L2VPN EVPN**, (4) **локальну таблицю ARP / Host Mobility Manager (HMM)** і (5) **кеш придушення ARP**. Розуміння того, який демон володіє кожною таблицею і в якому напрямку рухаються оновлення, дозволяє за секунди локалізувати збій у control plane або data plane.',
      keyConcepts: [
        {
          term: 'Локальне навчання data plane проти віддаленого навчання control plane',
          detail: 'На локальних портах доступу Ethernet **L2FM (Layer 2 Forwarding Manager)** і далі вивчає вихідні MAC у **data plane** (`show mac address-table local`). На стороні оверлею `nve1` NX-OS **вимикає data-plane вивчення MAC** (`host-reachability protocol bgp`); віддалені MAC потрапляють в апаратуру виключно через **BGP EVPN -> L2RIB -> L2FM** (`show mac address-table` на `nve1`).'
        },
        {
          term: 'HMM (Host Mobility Manager) і локальна таблиця SVI ARP',
          detail: '**HMM** відстежує локально підключені хостові маршрути `/32` і `/128`, вивчені через таблицю SVI ARP/ND (`show ip arp`, `show hmm`). HMM передає локальні звʼязки `MAC+IP` у L2RIB (для анонсу Type-2 `MAC+IP` у BGP) та встановлює хостові `/32` у **URIB/FIB** VRF для Symmetric IRB.'
        },
        {
          term: 'L2RIB (`l2route`) як центральний арбітр',
          detail: '**L2RIB** розташований між локальними менеджерами (`L2FM`, `HMM`) і **BGP EVPN**. Він дедуплікує локальні та віддалені шляхи, відстежує **номери послідовності** мобільності, програмує віддалені MAC в апаратуру `L2FM`/NVE і передає записи `MAC+IP` до **кешу придушення ARP**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Наскрізний ланцюжок публікації від локального порту до віддалених Leaf',
          detail: '1) Хост A надсилає ARP на `Eth1/1` (VLAN 110). 2) ASIC вивчає `MAC-A` на `Eth1/1` у **L2FM** і перенаправляє ARP на **SVI ARP/HMM**. 3) **L2FM** сповіщає **L2RIB** про `{VLAN 110, MAC-A}`; **HMM** передає **L2RIB** `{VLAN 110, MAC-A, IP-A}`. 4) **L2RIB** ініціює в **BGP** генерацію Type-2. 5) Віддалений Leaf-2 через **BGP -> L2RIB** встановлює запис у **L2FM** (`MAC-A -> nve1 (peer 10.255.0.11)`), **ARP Suppression Cache** і **URIB** (`/32` через L3VNI при IRB).'
        },
        {
          title: 'Незалежні таймери старіння (чому таблиці розходяться)',
          detail: 'Локальне старіння MAC у L2FM типово становить **1800 секунд**, тоді як старіння SVI ARP в NX-OS типово дорівнює **1500 секунд** (`ip arp timeout` із проактивним оновленням HMM). Якщо мовчазний хост припиняє передавати L2-кадри, поки ARP іще живий (або навпаки), таблиці MAC-only та MAC+IP старіють асинхронно.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вважайте, що `clear mac address-table dynamic` одразу відкличе маршрути BGP EVPN на віддалених вузлах, якщо HMM/ARP усе ще тримає IP, або що `clear ip arp` видалить запис L2 MAC. Кожну таблицю слід перевіряти окремо під час діагностики застарілих записів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Завжди фіксуйте стан усіх пʼяти таблиць (`show mac address-table`, `show ip arp`, `show hmm`, `show l2route evpn mac-ip all`, `show bgp l2vpn evpn`) перед очищенням динамічних записів або зміною `mac-address-table aging-time` / `ip arp timeout`.'
        }
      ],
      cliTitles: [
        'Інспекція всіх 5 таблиць навчання на Leaf Cisco Nexus 9000 (Simulated evidence)',
        'Узгодження старіння MAC і ARP та перевірка апаратної синхронізації L2FM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 110` розрізняє локальні порти (`Eth1/1`) і віддалений оверлей (`nve1(10.255.0.12)`), `show l2route evpn mac-ip all` показує `Prod: BGP` для віддалених хостів і `Prod: HMM`/`Local` для локальних, а `show bgp l2vpn evpn route-type 2` відповідає міткам L2VNI/L3VNI в апаратурі.',
      comparisonTable: {
        title: 'Пʼять таблиць control plane і data plane у VTEP Cisco NX-OS EVPN',
        headers: ['Таблиця / Демон', 'Основна команда CLI', 'Власник / Джерело', 'Головна роль в EVPN'],
        rows: [
          ['Локальна таблиця MAC (L2FM)', '`show mac address-table local`', 'Data-plane ASIC на портах доступу', 'Керує локальною комутацією L2 і сповіщає L2RIB про нові MAC'],
          ['Віддалена таблиця MAC (L2FM)', '`show mac address-table` (`nve1`)', 'L2RIB -> L2FM (з BGP Type-2)', 'Апаратна ціль інкапсуляції NVE (MAC -> Remote VTEP IP)'],
          ['Таблиця ARP / HMM', '`show ip arp` / `show hmm`', 'SVI ARP/ND gleaning і HMM', 'Наповнює локальні `/32` в URIB і живить Type-2 MAC+IP'],
          ['L2RIB (`l2route`)', '`show l2route evpn mac-ip all`', 'L2FM + HMM + BGP EVPN', 'Центральний арбітр: обирає локальний/віддалений шлях і Seq #'],
          ['Кеш придушення ARP', '`show ip arp suppression-cache`', 'L2RIB -> NVE/ARP Suppression', 'Локально відповідає на запити ARP/ND без флудінгу L2VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC хоста присутній у `show bgp l2vpn evpn route-type 2` на Leaf-1, але відсутній у `show mac address-table vlan 110` на Leaf-1',
          causes: [
            'BGP імпортував маршрут, але невідповідність Route Target або привʼязки `vlan 110` (`vn-segment`) блокує інсталяцію з L2RIB у L2FM.',
            'Next-hop з underlay (`10.255.0.12`) відсутній у `show nve peers` або недосяжний у базовій таблиці RIB.'
          ],
          resolution: [
            'Перевірте `show l2route evpn mac all` і `show l2route evpn mac-ip all`, щоб побачити, чи запис застряг між BGP і L2RIB (`Prod: BGP` проти `Invalid`).',
            'Підтвердьте `Up` для `10.255.0.12` у `show nve peers` і звірте `vlan 110 -> vn-segment 10110` із L2VNI маршруту Type-2.'
          ]
        },
        {
          symptom: 'Хост присутній у `show mac address-table` на Leaf-2 (`Eth1/5`) і пінгується на L2, але L3 Symmetric IRB не працює',
          causes: [
            'Хост передавав лише L2-кадри (наповнив L2FM -> Type-2 MAC-only) без ARP чи IP-трафіку до SVI, тому HMM не вивчив його `/32` IP.',
            'У BGP EVPN немає маршруту Type-2 MAC+IP, через що на віддалених Leaf відсутній `/32` у VRF URIB.'
          ],
          resolution: [
            'Перевірте `show ip arp vlan 110` і `show hmm ip route vrf TENANT_A` на Leaf-2, щоб упевнитися, чи зареєстрований IP хоста.',
            'Ініціюйте ARP/ICMP-запит із SVI (`ping <host-ip> vrf TENANT_A`), щоб наповнити HMM і згенерувати Type-2 MAC+IP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження однієї появи хоста крізь усі 5 таблиць NX-OS',
        objectives: [
          'Простежити шлях даних від L2FM/HMM через L2RIB у BGP EVPN',
          'Розрізнити записи Type-2 MAC-only і MAC+IP у `l2route`'
        ],
        steps: [
          'Підключіть тихий хост до Leaf-1 VLAN 110, який надсилає єдиний не-IP кадр Ethernet; перевірте `show mac address-table`, `show l2route evpn mac all` і `show bgp l2vpn evpn route-type 2`.',
          'Переконайтеся, що існує лише маршрут Type-2 MAC-only, а в `show ip arp suppression-cache` немає запису IP для цього хоста.',
          'Надішліть ARP Request від хоста і спостерігайте послідовне заповнення `show ip arp`, `show hmm`, `show l2route evpn mac-ip all` та `show ip arp suppression-cache` на Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому на тунельному інтерфейсі `nve1` VXLAN вимкнено data-plane вивчення MAC, коли ввімкнено `host-reachability protocol bgp`?',
          a: 'B1-B2: Віддалені MAC вивчаються з оновлень control plane BGP EVPN, а не з декапсульованих пакетів даних. Деталі Senior: Вимкнення data-plane learning на тунелях NVE унеможливлює класичні петлі flood-and-learn, забезпечує миттєву збіжність віддалених VTEP через BGP Type-2 і гарантує ведення авторитетних номерів послідовності мобільності в L2RIB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка конкретна роль L2RIB (`l2route`) усередині Cisco NX-OS EVPN?',
          a: 'B1-B2: L2RIB виступає центральним посередником, що зʼєднує локальне вивчення MAC/ARP із BGP EVPN. Деталі Senior: L2FM (L2 MAC) та HMM (SVI ARP/ND `/32`) ніколи не спілкуються з BGP напряму. Вони публікують локальні записи в L2RIB, який інкрементує номери послідовності EVPN, обирає локального чи віддаленого переможця, передає дані в BGP та програмує віддалені записи у L2FM і кеш ARP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як хост може бути в `show mac address-table` на кожному Leaf і водночас бути відсутнім у кеші придушення ARP та таблиці маршрутизації VRF L3?',
          a: 'B1-B2: Якщо хост надсилав лише L2-кадри без ARP чи IP-пакетів до шлюзу, існує лише маршрут Type-2 MAC-only. Деталі Senior: L2FM вивчає вихідний MAC і створює Type-2 MAC-only (`IP Length = 0`). Без обміну ARP/ND або SVI gleaning HMM не дізнається IP хоста, тож не зʼявляються ані Type-2 `MAC+IP`, ані `/32` у VRF URIB.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час траблшутингу ви бачите віддалений MAC+IP у `show bgp l2vpn evpn route-type 2` на Leaf-1, але його немає в `show ip route vrf TENANT_A`. Яка межа таблиць зламалася?',
          a: 'B1-B2: Або провалився імпорт Route Target для L3VNI, або маршруту Type-2 бракує Extended Community L3VNI / Router MAC. Деталі Senior: Маршрут Type-2 `MAC+IP` потрапляє в L3 VRF URIB **лише** тоді, коли несе одночасно мітку L2VNI, мітку L3VNI та Extended Community **Router MAC** вихідного VTEP, а RT L3VNI збігається з політикою імпорту `vrf context TENANT_A`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Rozdzielenie uczenia control plane i data plane: lokalny MAC, zdalny EVPN MAC, ARP/HMM, tłumienie i tablice BGP',
      designBrief:
        'Rozróżnij pięć oddzielnych tablic przekazywania i control plane wewnątrz VTEP Cisco Nexus 9000 EVPN — lokalną tablicę MAC, zdalną tablicę EVPN MAC w L2RIB, tablicę hostów ARP/HMM, pamięć tłumienia ARP oraz BGP EVPN RIB — i prześledź ich aktualizacje oraz starzenie.',
      overview:
        'Jednym z najczęstszych źródeł błędnej diagnozy w EVPN-VXLAN jest traktowanie „tablicy MAC” i „tablicy ARP” jako jednej wspólnej bazy. Wewnątrz **Cisco NX-OS** VTEP EVPN utrzymuje **pięć oddzielnych, luźno powiązanych tablic** między sprzętem a demonami oprogramowania: (1) **lokalną tablicę adresów MAC L2FM**, (2) **tablicę L2RIB (`l2route`)**, (3) **tablicę BGP L2VPN EVPN**, (4) **lokalną tablicę ARP / Host Mobility Manager (HMM)** oraz (5) **pamięć tłumienia ARP**. Zrozumienie, który proces jest właścicielem danej tablicy i w jakim kierunku płyną aktualizacje, pozwala błyskawicznie oddzielić usterki control plane od data plane.',
      keyConcepts: [
        {
          term: 'Lokalne uczenie data plane vs zdalne uczenie control plane',
          detail: 'Na lokalnych portach dostępowych Ethernet **L2FM (Layer 2 Forwarding Manager)** nadal uczy się źródłowych adresów MAC w **data plane** (`show mac address-table local`). Po stronie nakładki `nve1` NX-OS **wyłącza uczenie MAC w data plane** (`host-reachability protocol bgp`); zdalne MAC trafiają do sprzętu wyłącznie przez **BGP EVPN -> L2RIB -> L2FM** (`show mac address-table` na `nve1`).'
        },
        {
          term: 'HMM (Host Mobility Manager) i lokalna tablica SVI ARP',
          detail: '**HMM** śledzi lokalnie podłączone trasy hostów `/32` i `/128` poznane z tablicy SVI ARP/ND (`show ip arp`, `show hmm`). HMM przekazuje lokalne pary `MAC+IP` do L2RIB (aby ogłosić Type-2 `MAC+IP` w BGP) i instaluje trasy hostów `/32` w **URIB/FIB** VRF na potrzeby Symmetric IRB.'
        },
        {
          term: 'L2RIB (`l2route`) jako centralny arbiter',
          detail: '**L2RIB** pośredniczy między lokalnymi menedżerami (`L2FM`, `HMM`) a **BGP EVPN**. Deduplikuje ścieżki lokalne i zdalne, śledzi **numery sekwencji** mobilności, programuje zdalne MAC w sprzęcie `L2FM`/NVE oraz zasila `MAC+IP` do **pamięci tłumienia ARP**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pełny potok publikacji od portu lokalnego do zdalnych Leafów',
          detail: '1) Host A wysyła ARP na `Eth1/1` (VLAN 110). 2) ASIC uczy się `MAC-A` na `Eth1/1` w **L2FM** i kieruje ARP do **SVI ARP/HMM**. 3) **L2FM** powiadamia **L2RIB** o `{VLAN 110, MAC-A}`; **HMM** zgłasza do **L2RIB** `{VLAN 110, MAC-A, IP-A}`. 4) **L2RIB** zleca **BGP** wygenerowanie Type-2. 5) Zdalny Leaf-2 przez **BGP -> L2RIB** instaluje wpis w **L2FM** (`MAC-A -> nve1 (peer 10.255.0.11)`), **ARP Suppression Cache** i **URIB** (`/32` przez L3VNI przy IRB).'
        },
        {
          title: 'Niezależne timery starzenia (dlaczego tablice się rozjeżdżają)',
          detail: 'Lokalne starzenie MAC w L2FM wynosi domyślnie **1800 sekund**, natomiast starzenie SVI ARP w NX-OS domyślnie **1500 sekund** (`ip arp timeout` z proaktywnym odświeżaniem HMM). Jeśli cichy host przestaje wysyłać ramki L2, gdy ARP jest jeszcze aktywny (lub odwrotnie), tablice MAC-only i MAC+IP wygasają asynchronicznie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że `clear mac address-table dynamic` natychmiast wycofa trasy BGP EVPN na zdalnych Leafach, jeśli HMM/ARP wciąż trzyma IP, ani że `clear ip arp` usunie lokalny wpis L2 MAC. Każdą z pięciu tablic należy weryfikować niezależnie.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed czyszczeniem wpisów dynamicznych lub zmianą timerów `mac-address-table aging-time` / `ip arp timeout` zapisz stan wszystkich pięciu widoków (`show mac address-table`, `show ip arp`, `show hmm`, `show l2route evpn mac-ip all`, `show bgp l2vpn evpn`).'
        }
      ],
      cliTitles: [
        'Inspekcja wszystkich 5 tablic uczenia na Leafie Cisco Nexus 9000 (Simulated evidence)',
        'Wyrównanie starzenia MAC vs ARP oraz weryfikacja synchronizacji sprzętowej L2FM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mac address-table vlan 110` odróżnia porty lokalne (`Eth1/1`) od zdalnej nakładki (`nve1(10.255.0.12)`), `show l2route evpn mac-ip all` wyświetla `Prod: BGP` dla hostów zdalnych i `Prod: HMM`/`Local` dla lokalnych, a `show bgp l2vpn evpn route-type 2` odpowiada etykietom L2VNI/L3VNI w sprzęcie.',
      comparisonTable: {
        title: 'Pięć tablic control plane i data plane w VTEP Cisco NX-OS EVPN',
        headers: ['Tablica / Demon', 'Podstawowe polecenie CLI', 'Właściciel / Źródło', 'Główna rola w EVPN'],
        rows: [
          ['Lokalna tablica MAC (L2FM)', '`show mac address-table local`', 'Uczenie ASIC w data plane na portach dostępowych', 'Steruje lokalnym przełączaniem L2 i informuje L2RIB o nowych MAC'],
          ['Zdalna tablica MAC (L2FM)', '`show mac address-table` (`nve1`)', 'L2RIB -> L2FM (z BGP Type-2)', 'Sprzętowy cel enkapsulacji NVE (MAC -> Remote VTEP IP)'],
          ['Tablica ARP / HMM', '`show ip arp` / `show hmm`', 'SVI ARP/ND gleaning i HMM', 'Zasila lokalne `/32` w URIB i dostarcza Type-2 MAC+IP'],
          ['L2RIB (`l2route`)', '`show l2route evpn mac-ip all`', 'L2FM + HMM + BGP EVPN', 'Centralny arbiter: rozstrzyga ścieżkę lokalną/zdalną i Seq #'],
          ['Pamięć tłumienia ARP', '`show ip arp suppression-cache`', 'L2RIB -> NVE/ARP Suppression', 'Lokalnie odpowiada na zapytania ARP/ND bez zalewania L2VNI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAC hosta widnieje w `show bgp l2vpn evpn route-type 2` na Leaf-1, lecz brakuje go w `show mac address-table vlan 110` na Leaf-1',
          causes: [
            'BGP zaimportował trasę, ale niezgodność Route Target lub mapowania `vlan 110` (`vn-segment`) blokuje instalację z L2RIB do L2FM.',
            'Next-hop z underlayu (`10.255.0.12`) nie istnieje w `show nve peers` lub jest nieosiągalny w bazowej tablicy RIB.'
          ],
          resolution: [
            'Sprawdź `show l2route evpn mac all` i `show l2route evpn mac-ip all`, aby ustalić, czy wpis utknął między BGP a L2RIB (`Prod: BGP` vs `Invalid`).',
            'Potwierdź stan `Up` dla `10.255.0.12` w `show nve peers` oraz zgodność `vlan 110 -> vn-segment 10110` z L2VNI trasy Type-2.'
          ]
        },
        {
          symptom: 'Host widnieje w `show mac address-table` na Leaf-2 (`Eth1/5`) i zdalne Leafy pingują go w L2, ale L3 Symmetric IRB zawodzi',
          causes: [
            'Host wysłał wyłącznie ramki L2 (zasilając L2FM -> Type-2 MAC-only) bez ARP ani ruchu IP do SVI, więc HMM nie poznał jego `/32` IP.',
            'W BGP EVPN brakuje trasy Type-2 MAC+IP, co pozostawia zdalne Leafy bez `/32` w VRF URIB.'
          ],
          resolution: [
            'Sprawdź `show ip arp vlan 110` oraz `show hmm ip route vrf TENANT_A` na Leaf-2, czy adres IP hosta jest zarejestrowany.',
            'Wywołaj zapytanie ARP/ICMP z SVI (`ping <host-ip> vrf TENANT_A`), aby zasilić HMM i wygenerować trasę Type-2 MAC+IP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie pojawienia się jednego hosta przez wszystkie 5 tablic NX-OS',
        objectives: [
          'Prześledzić przepływ danych z L2FM/HMM przez L2RIB do BGP EVPN',
          'Odróżnić wpisy Type-2 MAC-only od MAC+IP w `l2route`'
        ],
        steps: [
          'Podłącz cichy host do Leaf-1 VLAN 110 wysyłający pojedynczą ramkę Ethernet bez IP; sprawdź `show mac address-table`, `show l2route evpn mac all` i `show bgp l2vpn evpn route-type 2`.',
          'Zauważ, że istnieje tylko trasa Type-2 MAC-only, a w `show ip arp suppression-cache` nie ma wpisu IP dla tego hosta.',
          'Wygeneruj ARP Request z hosta i obserwuj sekwencyjne wypełnianie `show ip arp`, `show hmm`, `show l2route evpn mac-ip all` oraz `show ip arp suppression-cache` na Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego uczenie MAC w data plane jest wyłączone na tunelu VXLAN `nve1`, gdy skonfigurowano `host-reachability protocol bgp`?',
          a: 'B1-B2: Zdalne adresy MAC są poznawane z aktualizacji control plane BGP EVPN zamiast z dekapsulowanych pakietów danych. Szczegóły Senior: Wyłączenie uczenia data-plane na tunelach NVE eliminuje klasyczne pętle flood-and-learn, zapewnia natychmiastową zbieżność zdalnych VTEP przez BGP Type-2 oraz pozwala L2RIB utrzymywać autorytatywne numery sekwencji mobilności.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest dokładna rola procesu L2RIB (`l2route`) w Cisco NX-OS EVPN?',
          a: 'B1-B2: L2RIB pełni funkcję centralnego brokera łączącego lokalne uczenie MAC/ARP z BGP EVPN. Szczegóły Senior: L2FM (MAC L2) i HMM (SVI ARP/ND `/32`) nigdy nie komunikują się bezpośrednio z BGP. Publikują lokalne wpisy do L2RIB, który przydziela/zwiększa numery sekwencji EVPN, rozstrzyga zwycięzcę lokalnego vs zdalnego, przekazuje trasy do BGP i programuje zdalne wpisy w L2FM oraz pamięci tłumienia ARP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób host może widnieć w `show mac address-table` na każdym Leafie, a jednocześnie brakować go w pamięci tłumienia ARP i tablicy routingu VRF L3?',
          a: 'B1-B2: Jeśli host wysłał tylko ramki warstwy 2 bez zapytań ARP ani pakietów IP do bramy, istnieje wyłącznie trasa Type-2 MAC-only. Szczegóły Senior: L2FM uczy się źródłowego MAC i generuje trasę Type-2 MAC-only (`IP Length = 0`). Bez wymiany ARP/ND lub gleaningu SVI proces HMM nie poznaje IP hosta, więc nie powstaje ani Type-2 `MAC+IP`, ani `/32` w VRF URIB.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas diagnostyki widzisz zdalny wpis MAC+IP w `show bgp l2vpn evpn route-type 2` na Leaf-1, lecz brakuje go w `show ip route vrf TENANT_A`. Która granica tablic zawiodła?',
          a: 'B1-B2: Albo nie powiódł się import Route Target dla L3VNI, albo trasie Type-2 brakuje Extended Community L3VNI / Router MAC. Szczegóły Senior: Trasa Type-2 `MAC+IP` trafia do VRF URIB warstwy 3 **wyłącznie** wtedy, gdy niesie zarówno etykietę L2VNI, etykietę L3VNI, jak i Extended Community **Router MAC** źródłowego VTEP, a RT L3VNI pasuje do polityki importu `vrf context TENANT_A`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 8. evpn5d2b-bum-vm-mobility-sequence
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-vm-mobility-sequence',
    {
      title: 'VMware vMotion і жива міграція кінцевих точок: тригери GARP/RARP, HMM, L2RIB та інкремент Sequence Number',
      designBrief:
        'Простежте покрокову послідовність пакетів і демонів control plane під час живої міграції VM (vMotion/KVM live-migrate) між Leaf Cisco Nexus 9000, зосередившись на тригерах RARP/GARP, інкременті Sequence Number у MAC Mobility Extended Community та швидкій збіжності.',
      overview:
        'Коли віртуальна машина виконує живу міграцію (наприклад **VMware vMotion**, **Hyper-V Live Migration** чи **KVM/OpenStack**) із хоста ESXi 1 на **Leaf-1** до хоста ESXi 2 на **Leaf-2**, її MAC та IP-адреси не змінюються — переїжджає лише точка підключення VTEP. У класичних мережах STP/L2 гіпервізори надсилають **Reverse ARP (RARP)** або **Gratuitous ARP (GARP)** для оновлення CAM-таблиць. У **BGP EVPN** розділ **RFC 7432 Section 15** розвʼязує арбітраж між старим і новим шляхом за асинхронних оновлень BGP через **MAC Mobility Extended Community** (`0x0600`, що містить 32-бітний **Sequence Number**). Маршрут Type-2 із **найвищим номером послідовності** перемагає в усій фабриці.',
      keyConcepts: [
        {
          term: 'Тригери гіпервізора: RARP / GARP / Unsolicited NA',
          detail: 'У момент перемикання vMotion на ESXi vSwitch випромінює широкомовний **RARP** (`0x8035`, `Sender MAC = Target MAC = VM MAC`) і/або **GARP** (`0x0806`) у порт призначення. RARP миттєво оновлює **L2FM** (навіть для мовчазних L2-гостей), тоді як GARP оновлює одночасно **L2FM** та **HMM/ARP**.'
        },
        {
          term: 'MAC Mobility Extended Community (`seq: N -> N+1`)',
          detail: 'Коли Leaf-2 локально вивчає `MAC-VM`, маючи вже віддалений маршрут Type-2 для `MAC-VM` із `seq: 0` (від Leaf-1), **L2RIB** збільшує номер послідовності до `seq: 1` і доручає BGP анонсувати оновлений Type-2 з `ENCAP:VXLAN` і `MAC Mobility: Seq 1`.'
        },
        {
          term: 'Відкликання на старому Leaf і збіжність віддалених VTEP',
          detail: 'Коли Leaf-1 отримує оновлення Type-2 з `seq: 1` від Leaf-2 через Spine RR, Leaf-1 фіксує переїзд із вищим номером послідовності, видаляє `MAC-VM` зі своїх локальних таблиць L2FM/HMM (або надсилає ARP-пробу) та **відкликає** свій старий Type-2 (`seq: 0`). Leaf-3 миттєво перемикає трафік із Leaf-1 на Leaf-2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Покрокова хронологія control plane під час vMotion',
          detail: '1) VM завершує копіювання памʼяті на Leaf-1 і запускається на Leaf-2. 2) ESXi vSwitch шле **RARP** (а ОС/NSX — **GARP/NA**) у порт Leaf-2 `Eth1/10`. 3) Leaf-2 **L2FM** вивчає `MAC-VM` локально; **HMM** бере `IP-VM` із GARP. 4) Leaf-2 **L2RIB** порівнює з кешованим маршрутом Leaf-1 (`seq: 0`), виявляє локальний переїзд і підіймає послідовність до **`seq: 1`**. 5) Leaf-2 **BGP** шле Type-2 (`seq: 1`) через Spine RR на всі Leaf. 6) Leaf-1 приймає `seq: 1`, очищує локальний `MAC-VM`/`IP-VM` і відкликає старий Type-2. 7) Трафік відновлюється через Leaf-2 за долі секунди.'
        },
        {
          title: 'Sticky MAC (`Sticky bit = 1`) проти динамічної мобільності',
          detail: 'RFC 7432 визначає біт 0 байта прапорців MAC Mobility як **Sticky bit** (`Static MAC`). Статичні MAC через `mac address-table static` анонсуються зі `Sticky = 1` (`seq: 0`) і **блокують мобільність**, щоб динамічний порт не міг перехопити статично закріплений сервісний MAC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Якщо гіпервізор вимикає сповіщення RARP/GARP (`Net.NotifySwitch = 0` в ESXi), **Leaf-2 не дізнається про переїзд VM одразу після міграції**, якщо сама VM мовчить або чекає вхідного TCP-трафіку — це спричинить blackhole тривалістю від секунд до хвилин до першого вихідного пакета VM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед живою міграцією критичних сервісів перевірте `Notify Switches = Yes` на всіх порт-групах ESXi vSwitch/dVS, переконайтеся на тестовій VM у чистому інкременті `seq` у `show l2route evpn mac-ip`, і збережіть зворотний vMotion на вихідний хост як негайний план відкату.'
        },
          'Передумова та ризик: синхронізуйте NTP на всіх Leaf і не використовуйте active/active тимінг без LACP/ESI, щоб не спровокувати блокування duplicate-MAC у NX-OS.'
        ],
      cliTitles: [
        'Відстеження номерів послідовності EVPN MAC Mobility і журналів L2RIB (Simulated evidence)',
        'Моніторинг подій мобільності HMM та L2FM під час живої міграції (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Одразу після vMotion із Leaf-1 на Leaf-2 `show bgp l2vpn evpn route-type 2 detail` на Leaf-2 та Leaf-3 показує `Extcommunity: ENCAP:8 MAC Mobility:0:1` (`seq` зріс із `0` до `1`), `show l2route evpn mac all` вказує `Seq: 1` на `Eth1/10` (Leaf-2) та `10.255.0.12` (Leaf-3), а Leaf-1 відкликає старий локальний маршрут.',
      comparisonTable: {
        title: 'Тригери міграції гіпервізора та реакція таблиць NX-OS',
        headers: ['Кадр від гіпервізора / гостя', 'EtherType / Протокол', 'Оновлює Leaf-2 L2FM?', 'Оновлює Leaf-2 HMM / ARP?', 'Збільшує Type-2 `Seq`?'],
        rows: [
          ['Reverse ARP (RARP)', '`0x8035` broadcast', 'Так', 'Ні (немає IP-корисного навантаження)', 'Так (`MAC-only` seq++)'],
          ['Gratuitous ARP (GARP)', '`0x0806` broadcast', 'Так', 'Так (оновлює IPv4 ARP)', 'Так (`MAC+IP` seq++)'],
          ['Unsolicited IPv6 NA', 'ICMPv6 Type 136 (`ff02::1`)', 'Так', 'Так (оновлює IPv6 ND)', 'Так (`MAC+IPv6` seq++)'],
          ['Мовчазна VM (`Notify Switches=No`)', 'Немає до TX гостя', 'Із затримкою до TX', 'Із затримкою до TX/ARP', 'Із затримкою — викликає втрати після переїзду']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VM втрачає мережевий звʼязок на 15–120 секунд одразу після vMotion, хоча `show bgp l2vpn evpn` у нормі',
          causes: [
            'На порт-групі ESXi вимкнено `Notify Switches`, тому при перемиканні не надходить RARP/GARP для запуску L2FM на Leaf-2.',
            'VM відправила лише RARP (перемістила MAC-only) без GARP, через що віддалений L3-трафік чекав оновлення `MAC+IP` HMM перед видаленням `/32` на Leaf-1.'
          ],
          resolution: [
            'Переконайтеся, що в політиках vSwitch / Distributed Switch ESXi встановлено `Notify Switches = Yes`.',
            'Виконайте `show l2route evpn mac-ip all` на Leaf-1 і Leaf-2 одразу після переїзду, щоб підтвердити міграцію і `MAC`, і `IP` із `Seq: N+1`.'
          ]
        },
        {
          symptom: 'Leaf-1 продовжує локально пересилати L3-маршрутизований трафік на старий порт VM після її vMotion на Leaf-2',
          causes: [
            'VM надіслала RARP (перемістила L2 MAC) без GARP, залишивши застарілий локальний ARP/HMM `/32` на Leaf-1 до таймауту ARP-проби HMM.',
            'Оновлення Type-2 `seq: 1` було відфільтроване route-map BGP або бракує імпорту RT L3VNI.'
          ],
          resolution: [
            'Перевірте `show hmm ip route vrf TENANT_A` і `show ip arp <vm-ip>` на Leaf-1, чи HMM досі тримає локальний `/32`.',
            'Переконайтеся, що Leaf-1 приймає `MAC+IP` Type-2 із `Seq: N+1` у `show bgp l2vpn evpn route-type 2` та HMM оперативно очищує старі записи.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захоплення інкременту послідовності MAC Mobility (`Seq 0 -> 1`)',
        objectives: [
          'Простежити взаємодію L2FM, HMM, L2RIB і BGP EVPN під час імітованої міграції VM',
          'Перевірити відкликання маршруту на старому VTEP і перемикання шляху на віддалених VTEP'
        ],
        steps: [
          'Підключіть тестовий хост (`MAC 0050.56ab.0099`, `10.10.10.99`) до Leaf-1 `Eth1/5` і перевірте `Seq: 0` у `show l2route evpn mac-ip all` на всіх трьох Leaf.',
          'Відключіть хост від Leaf-1, підключіть із тим самим MAC/IP до Leaf-2 `Eth1/6` та надішліть один кадр GARP.',
          'Перевірте `show bgp l2vpn evpn route-type 2 detail` на Leaf-3: `MAC Mobility: Seq 1` має вказувати на Leaf-2 (`10.255.0.12`), а Leaf-1 має відкликати `Seq 0`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому BGP EVPN потребує номера послідовності MAC Mobility замість того, щоб покладатися на мітки часу BGP чи метрики IGP?',
          a: 'B1-B2: Route Reflector та шляхи BGP збігаються з різною швидкістю, а номер послідовності гарантує вибір найновішого розташування на кожному комутаторі. Деталі Senior: Під час переїзду з Leaf-1 на Leaf-2 комутатор Leaf-3 може тимчасово тримати обидва анонси через різні RR. Звичайні правила BGP (AS_PATH, Router-ID) могли б випадково обрати старий шлях, тоді як `MAC Mobility Seq N+1` за RFC 7432 детерміновано перебиває старі записи в усій фабриці.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому різниця між RARP і GARP під час події ESXi vMotion у фабриці EVPN?',
          a: 'B1-B2: RARP миттєво оновлює розташування MAC, а GARP оновлює одночасно привʼязку MAC і IP. Деталі Senior: ESXi генерує кадр RARP лише з MAC VM (`0x8035`), що оновлює L2FM Leaf-2 і піднімає `Seq` для `MAC-only` Type-2. Для оновлення L3-маршрутизації (`/32` у HMM і кешу придушення ARP) потрібен GARP або IP-пакет, який інкрементує `MAC+IP` Type-2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що означають `Seq: 0` проти `Sticky = 1` у розширеній спільноті EVPN MAC Mobility?',
          a: 'B1-B2: `Seq: 0` — це первинне динамічне вивчення адреси, а `Sticky = 1` фіксує статичний MAC, забороняючи його динамічний переїзд. Деталі Senior: Кожен новий динамічний MAC починає з `Flags: 0x00, Seq: 0` і зростає при міграціях. Встановлення `Sticky = 1` (`Flags: 0x01`) для статичних MAC забороняє віддаленим VTEP перезаписувати цей маршрут динамічним навчанням з іншого порту.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Leaf-1 дізнається, що час видалити старий локальний запис `/32` HMM, коли VM переїхала на Leaf-2?',
          a: 'B1-B2: Leaf-1 отримує оновлення Type-2 із вищим номером послідовності від Leaf-2, що запускає локальне видалення MAC і ARP-пробу HMM. Деталі Senior: Отримавши `Seq: N+1` від Leaf-2, L2RIB на Leaf-1 видаляє локальний MAC з L2FM і сигналізує HMM; HMM шле адресну unicast ARP-пробу на старий порт (яка не отримує відповіді) і негайно відкликає локальний `/32`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'VMware vMotion i mobilność na żywo: wyzwalacze GARP/RARP, HMM, L2RIB oraz inkrementacja Sequence Number',
      designBrief:
        'Prześledź krok po kroku sekwencję pakietów i demonów control plane podczas migracji VM na żywo (vMotion/KVM live-migrate) między Leafami Cisco Nexus 9000, ze szczególnym uwzględnieniem wyzwalaczy RARP/GARP, inkrementacji Sequence Number w MAC Mobility Extended Community oraz szybkiej zbieżności.',
      overview:
        'Gdy maszyna wirtualna migruje na żywo (np. **VMware vMotion**, **Hyper-V Live Migration** lub **KVM/OpenStack**) z hosta ESXi 1 na **Leaf-1** na hosta ESXi 2 na **Leaf-2**, jej adresy MAC i IP pozostają identyczne — zmienia się wyłącznie VTEP jej podłączenia. W tradycyjnych sieciach STP/L2 hyperwizory wysyłają **Reverse ARP (RARP)** lub **Gratuitous ARP (GARP)**, aby odświeżyć tablice CAM. W **BGP EVPN** sekcja **RFC 7432 Section 15** rozwiązuje arbitraż między starą a nową ścieżką przy asynchronicznych aktualizacjach BGP za pomocą **MAC Mobility Extended Community** (`0x0600`, niosącego 32-bitowy **Sequence Number**). Trasa Type-2 o **najwyższym numerze sekwencji** wygrywa w całej fabryce.',
      keyConcepts: [
        {
          term: 'Wyzwalacze hyperwizora: RARP / GARP / Unsolicited NA',
          detail: 'W momencie przełączenia vMotion na ESXi przełącznik wirtualny vSwitch wysyła broadcast **RARP** (`0x8035`, `Sender MAC = Target MAC = VM MAC`) oraz/lub **GARP** (`0x0806`) na porcie docelowym. RARP natychmiast aktualizuje **L2FM** (nawet dla cichych gości L2), natomiast GARP aktualizuje jednocześnie **L2FM** i **HMM/ARP**.'
        },
        {
          term: 'MAC Mobility Extended Community (`seq: N -> N+1`)',
          detail: 'Gdy Leaf-2 uczy się lokalnie `MAC-VM`, posiadając już zdalną trasę Type-2 dla `MAC-VM` z `seq: 0` (od Leaf-1), **L2RIB** zwiększa numer sekwencji do `seq: 1` i zleca BGP ogłoszenie zaktualizowanej trasy Type-2 z `ENCAP:VXLAN` i `MAC Mobility: Seq 1`.'
        },
        {
          term: 'Wycofanie na starym Leafie i zbieżność zdalnych VTEP',
          detail: 'Gdy Leaf-1 odbierze aktualizację Type-2 z `seq: 1` od Leaf-2 przez Spine RR, rozpoznaje przeniesienie z wyższym numerem sekwencji, usuwa `MAC-VM` z lokalnych tablic L2FM/HMM (lub wysyła sondę ARP) i **wycofuje** swoją starą trasę Type-2 (`seq: 0`). Leaf-3 natychmiast przełącza przekazywanie z Leaf-1 na Leaf-2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Chronologia control plane krok po kroku podczas vMotion',
          detail: '1) VM kończy kopiowanie pamięci na Leaf-1 i wznawia pracę na Leaf-2. 2) ESXi vSwitch wysyła **RARP** (a system gościa/NSX **GARP/NA**) na port Leaf-2 `Eth1/10`. 3) Leaf-2 **L2FM** uczy się `MAC-VM` lokalnie; **HMM** poznaje `IP-VM` z GARP. 4) Leaf-2 **L2RIB** porównuje ze zdalnym wpisem Leaf-1 (`seq: 0`), wykrywa lokalne przeniesienie i podbija sekwencję do **`seq: 1`**. 5) Leaf-2 **BGP** rozsyła Type-2 (`seq: 1`) przez Spine RR do wszystkich Leafów. 6) Leaf-1 przetwarza `seq: 1`, usuwa lokalne `MAC-VM`/`IP-VM` i wycofuje stare Type-2. 7) Ruch wraca bez przerw przez Leaf-2 w ułamku sekundy.'
        },
        {
          title: 'Sticky MAC (`Sticky bit = 1`) vs mobilność dynamiczna',
          detail: 'RFC 7432 definiuje bit 0 bajtu flag MAC Mobility jako **Sticky bit** (`Static MAC`). Statyczne adresy MAC skonfigurowane przez `mac address-table static` są ogłaszane ze `Sticky = 1` (`seq: 0`) i **blokują mobilność**, aby port dynamiczny nie przejął statycznie przypiętego adresu usługowego MAC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Jeśli hyperwizor ma wyłączone powiadomienia RARP/GARP (`Net.NotifySwitch = 0` w ESXi), **Leaf-2 nie nauczy się VM od razu po migracji**, gdy VM milczy lub czeka na przychodzący ruch TCP — powodując kilkusekundową lub kilkuminutową czarną dziurę aż do pierwszej ramki nadanej przez VM.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Przed migracją krytycznych obciążeń sprawdź `Notify Switches = Yes` na wszystkich grupach portów ESXi vSwitch/dVS, potwierdź czystą inkrementację `seq` w `show l2route evpn mac-ip` na VM testowej i zachowaj vMotion z powrotem na host źródłowy jako natychmiastowy plan wycofania.'
        },
          'Warunek wstępny i ryzyko: zsynchronizuj NTP na wszystkich Leaf i unikaj teamingu active/active bez LACP/ESI, aby nie wywołać zamrożenia duplicate-MAC w NX-OS.'
        ],
      cliTitles: [
        'Śledzenie numerów sekwencji EVPN MAC Mobility i logów przeniesień w L2RIB (Simulated evidence)',
        'Monitorowanie zdarzeń mobilności HMM i L2FM podczas migracji na żywo (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Natychmiast po vMotion z Leaf-1 na Leaf-2 `show bgp l2vpn evpn route-type 2 detail` na Leaf-2 i Leaf-3 pokazuje `Extcommunity: ENCAP:8 MAC Mobility:0:1` (`seq` zwiększone z `0` na `1`), `show l2route evpn mac all` wskazuje `Seq: 1` na `Eth1/10` (Leaf-2) oraz `10.255.0.12` (Leaf-3), a Leaf-1 wycofuje swoją starą trasę lokalną.',
      comparisonTable: {
        title: 'Wyzwalacze migracji hyperwizora i reakcja tablic NX-OS',
        headers: ['Ramka z hyperwizora / gościa', 'EtherType / Protokół', 'Aktualizuje Leaf-2 L2FM?', 'Aktualizuje Leaf-2 HMM / ARP?', 'Podbija `Seq` w Type-2?'],
        rows: [
          ['Reverse ARP (RARP)', '`0x8035` broadcast', 'Tak', 'Nie (brak ładunku IP)', 'Tak (`MAC-only` seq++)'],
          ['Gratuitous ARP (GARP)', '`0x0806` broadcast', 'Tak', 'Tak (aktualizuje IPv4 ARP)', 'Tak (`MAC+IP` seq++)'],
          ['Unsolicited IPv6 NA', 'ICMPv6 Type 136 (`ff02::1`)', 'Tak', 'Tak (aktualizuje IPv6 ND)', 'Tak (`MAC+IPv6` seq++)'],
          ['Cicha VM (`Notify Switches=No`)', 'Brak do TX gościa', 'Opóźnione do TX', 'Opóźnione do TX/ARP', 'Opóźnione — powoduje straty po migracji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VM traci łączność sieciową na 15–120 sekund zaraz po vMotion, mimo że `show bgp l2vpn evpn` jest zdrowe',
          causes: [
            'Grupa portów ESXi ma wyłączone `Notify Switches`, więc po przełączeniu nie pojawia się ramka RARP/GARP wyzwalająca L2FM na Leaf-2.',
            'VM wysłała tylko RARP (przeniosła MAC-only) bez GARP, przez co ruch L3 czekał na aktualizację `MAC+IP` HMM przed usunięciem `/32` na Leaf-1.'
          ],
          resolution: [
            'Zweryfikuj, czy polityka vSwitch / Distributed Switch ESXi ma ustawione `Notify Switches = Yes`.',
            'Uruchom `show l2route evpn mac-ip all` na Leaf-1 i Leaf-2 zaraz po migracji, aby potwierdzić przeniesienie zarówno `MAC`, jak i `IP` z `Seq: N+1`.'
          ]
        },
        {
          symptom: 'Leaf-1 nadal przekazuje ruch routowany L3 lokalnie na stary port VM po jej vMotion na Leaf-2',
          causes: [
            'VM wysłała RARP (przeniosła L2 MAC) bez GARP, pozostawiając nieaktualny lokalny ARP/HMM `/32` na Leaf-1 do wygaśnięcia sondy ARP HMM.',
            'Aktualizacja Type-2 `seq: 1` została odrzucona przez route-map BGP lub brakuje importu RT L3VNI.'
          ],
          resolution: [
            'Sprawdź `show hmm ip route vrf TENANT_A` i `show ip arp <vm-ip>` na Leaf-1, czy HMM nadal utrzymuje lokalny `/32`.',
            'Upewnij się, że Leaf-1 akceptuje Type-2 `MAC+IP` z `Seq: N+1` w `show bgp l2vpn evpn route-type 2`, a HMM sprawnie sonduje i usuwa stare wpisy.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rejestrowanie inkrementacji sekwencji MAC Mobility (`Seq 0 -> 1`)',
        objectives: [
          'Zaobserwować współpracę L2FM, HMM, L2RIB i BGP EVPN przy symulowanej migracji VM',
          'Zweryfikować wycofanie ze starego VTEP oraz przełączenie ścieżki na zdalnych VTEP'
        ],
        steps: [
          'Podłącz host testowy (`MAC 0050.56ab.0099`, `10.10.10.99`) do Leaf-1 `Eth1/5` i potwierdź `Seq: 0` w `show l2route evpn mac-ip all` na Leaf-1, Leaf-2 i Leaf-3.',
          'Odłącz go od Leaf-1, podłącz ten sam MAC/IP do Leaf-2 `Eth1/6` i wyślij jedną ramkę GARP.',
          'Sprawdź `show bgp l2vpn evpn route-type 2 detail` na Leaf-3, aby potwierdzić `MAC Mobility: Seq 1` wskazujące na Leaf-2 (`10.255.0.12`) oraz brak `Seq 0` z Leaf-1.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego BGP EVPN potrzebuje numeru sekwencji MAC Mobility zamiast polegać wyłącznie na znacznikach czasu BGP czy metrykach IGP?',
          a: 'B1-B2: Route Reflectory i ścieżki BGP uzgadniają się z różną szybkością, więc numer sekwencji gwarantuje, że każdy przełącznik wybierze najnowszą lokalizację. Szczegóły Senior: Podczas przeniesienia z Leaf-1 na Leaf-2 Leaf-3 może przejściowo widzieć oba ogłoszenia przez różne RR. Zwykłe kryteria BGP (AS_PATH, Router-ID) mogłyby losowo wybrać starą ścieżkę, podczas gdy `MAC Mobility Seq N+1` według RFC 7432 deterministycznie nadpisuje starsze trasy w całej fabryce.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica między RARP a GARP podczas zdarzenia ESXi vMotion w fabryce EVPN?',
          a: 'B1-B2: RARP natychmiast aktualizuje lokalizację MAC, natomiast GARP aktualizuje zarówno powiązanie MAC, jak i IP. Szczegóły Senior: ESXi wysyła ramkę RARP zawierającą sam MAC VM (`0x8035`), co aktualizuje L2FM na Leaf-2 i podbija sekwencję dla Type-2 `MAC-only`. Jeśli wymagana jest także aktualizacja L3 (`/32` w HMM i pamięć tłumienia ARP), potrzebny jest GARP lub pakiet IP inkrementujący Type-2 `MAC+IP`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co oznacza `Seq: 0` vs `Sticky = 1` w atrybucie rozszerzonym EVPN MAC Mobility?',
          a: 'B1-B2: `Seq: 0` to normalne początkowe dynamiczne uczenie, a `Sticky = 1` blokuje statyczny MAC przed dynamicznym przeniesieniem. Szczegóły Senior: Każdy nowo nauczony dynamiczny MAC zaczyna od sekwencji 0 (`Flags: 0x00, Seq: 0`) i rośnie przy kolejnych migracjach. Ustawienie `Sticky = 1` (`Flags: 0x01`) dla statycznych MAC nakazuje zdalnym VTEP nigdy nie wywłaszczać go ruchem dynamicznym.',
          difficulty: 'Senior'
        },
        {
          q: 'Skąd Leaf-1 wie, że ma usunąć swój stary lokalny wpis `/32` HMM po migracji VM na Leaf-2?',
          a: 'B1-B2: Leaf-1 odbiera aktualizację Type-2 z wyższym numerem sekwencji od Leaf-2, co wyzwala usunięcie lokalnego MAC i sondę ARP HMM. Szczegóły Senior: Po odebraniu `Seq: N+1` od Leaf-2 L2RIB na Leaf-1 kasuje lokalny MAC z L2FM i powiadamia HMM; HMM wysyła celowaną unicastową sondę ARP na stary port (która zawodzi, bo VM już tam nie ma) i natychmiast wycofuje lokalną trasę `/32`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 9. evpn5d2b-bum-duplicate-detection
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-duplicate-detection',
    {
      title: 'Виявлення дублікатів MAC/IP проти нормальної мобільності: таймери hold-down / freeze і чому не кожен переїзд блокується',
      designBrief:
        'Відрізняйте легітимну живу міграцію хоста від петель флапінгу MAC/IP у NX-OS EVPN, розберіть стандартні пороги детекції дублікатів (`5 переміщень за 180s`) та поясніть, чому не кожен інкремент послідовності мобільності веде до заморожування.',
      overview:
        'Хоча EVPN MAC Mobility дозволяє VM чисто мігрувати між Leaf, неправильно налаштований active-active бондинг сервера, випадково клонований статичний MAC або нижчестояща петля Layer 2 змушують **той самий MAC чи IP** швидко стрибати туди-сюди між двома VTEP (`Leaf-1 -> Leaf-2 -> Leaf-1 -> Leaf-2`). Без захисту такі коливання нескінченно підіймали б Sequence Number і перевантажували control plane BGP усієї фабрики. Щоб уникнути шторму, **RFC 7432** і **Cisco NX-OS** реалізують у `l2route` (L2RIB) **виявлення дублікатів MAC/IP**: якщо MAC чи IP переміщується частіше за поріг у вікні спостереження (типово **5 переміщень за 180 секунд**), NX-OS заморожує запис на таймер hold-down (типово **30 секунд**, а після **3 заморожувань** — постійне блокування до ручного скидання).',
      keyConcepts: [
        {
          term: 'Пороги та автомат станів заморожування (`5 переміщень / 180s -> 30s freeze`)',
          detail: 'У Cisco NX-OS детектор дублікатів `evpn` типово налаштований на **5 переміщень за 180 секунд** (`duplicate-mac-detect` / `duplicate-ip-detect`). Після перевищення L2RIB пише `%L2RIB-2-L2RIB_DUPLICATE_MAC`, **припиняє анонсувати** нові локальні переміщення на **30 секунд**, а після **3 циклів заморожування** фіксує MAC/IP у стані **Permanent Freeze** до виконання `clear l2route evpn duplicate-mac`.'
        },
        {
          term: 'Чому нормальна мобільність та локальні зсуви не заморожуються',
          detail: 'Одиночний vMotion (`1 переміщення`), планове повернення (`2 переміщення`) чи навіть рідкісне перемикання значно нижчі за 5 переміщень за 180 секунд. Ба більше, **локальні переміщення між портами того самого Leaf** (або всередині пари vPC зі спільним Anycast VTEP) **не** збільшують лічильник міжвузлової мобільності EVPN.'
        },
        {
          term: 'Окреме виявлення дубліката MAC проти дубліката IP',
          detail: 'NX-OS окремо відстежує **Duplicate MAC** (один MAC стрибає між VTEP) і **Duplicate IP** (два *різні* MAC заявляють ту саму IP-адресу — наприклад конфлікт IP між двома серверами). Duplicate IP перед заморожуванням застосовує ARP-зондування HMM/L2RIB.'
        }
      ],
      architectureDetails: [
        {
          title: 'Що відбувається з трафіком даних під час заморожування?',
          detail: 'Коли Leaf-1 заморожує локальний MAC (`Frozen: Yes`), L2RIB перестає генерувати оновлення Type-2 для цього MAC у BGP EVPN, утримуючи останній валідний стан або блокуючи локальні конфліктні оновлення — захищаючи Spine RR та інші VTEP фабрики від шторму оновлень BGP.'
        },
        {
          title: 'Чому певні події мобільності ніколи не викликають Freeze',
          detail: '1) **Переміщення в межах одного Leaf / однієї пари vPC**: перемикання `Eth1/1 -> Eth1/2` на Leaf-1 (або між vPC Peer A та Peer B зі спільним Anycast VTEP IP) оновлює локальний L2FM/vPC CFS без зміни IP VTEP у BGP, тож `seq` EVPN не зростає. 2) **Повільні переїзди (>180s)**: виходять із ковзного вікна. 3) **Оновлення ARP із поточного VTEP**: поновлює таймери без зміни VTEP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вимикайте детекцію дублікатів глобально і не завищуйте пороги до абсурду, щоб просто заглушити тривоги від зламаного active-active ESXi `Route Based on Originating Virtual Port` без LACP! Вимкнення запобіжника перетворює локальну помилку NIC на загальнофабричний шторм CPU BGP EVPN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Спочатку усуньте першопричину L2-петлі чи налаштування NIC-тімінгу, переконайтеся у чистоті `show l2route evpn duplicate-mac` (або виконайте `clear l2route evpn duplicate-mac mac <addr>` / `clear l2route evpn duplicate-ip` лише після ізоляції проблемного порту) і зберігайте стандартні таймери `5 moves / 180s`.'
        }
      ],
      cliTitles: [
        'Аудит станів заморожування Duplicate MAC та Duplicate IP у L2RIB (Simulated evidence)',
        'Налаштування таймерів детекції дублікатів і очищення після виправлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Під час помилкового active-active тімінгу на двох не-vPC Leaf `show l2route evpn duplicate-mac` показує проблемний MAC із `MoveCount: 5`, `FreezeState: Frozen` і `FreezeCount: 1` (або `Permanent` після 3 циклів); після виправлення бонда та очищення список порожніє, а `show l2route evpn mac all` стабілізується на одному номері послідовності.',
      comparisonTable: {
        title: 'Сценарії мобільності: інкремент EVPN Seq проти блокування Duplicate Freeze',
        headers: ['Сценарій', 'Змінює IP VTEP в EVPN?', 'Збільшує Type-2 `Seq`?', 'Може викликати Duplicate Freeze?'],
        rows: [
          ['Живий vMotion Leaf-1 -> Leaf-2', 'Так (`VTEP-1 -> VTEP-2`)', 'Так (`Seq + 1`)', 'Ні (1 переїзд < 5 за 180s)'],
          ['Перемикання порту на тому ж Leaf (`Eth1/1 -> Eth1/2`)', 'Ні (той самий IP VTEP)', 'Ні', 'Ні (лише локальне переміщення L2FM)'],
          ['Перемикання між vPC Peer A та Peer B', 'Ні (спільний Anycast VTEP)', 'Ні', 'Ні (лише синхронізація vPC CFS)'],
          ['Неагрегований active-active ESXi на 2 Leaf', 'Так (швидко коливається)', 'Так (часті підняття `Seq`)', 'Так (заморожує на 5 переміщеннях / 180s)'],
          ['Два сервери з однаковим IP (`MAC-A` проти `MAC-B`)', 'Той самий або різні VTEP', 'Різні MAC, один IP', 'Так (вмикає Duplicate IP freeze)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервер стає повністю недосяжним після 3 епізодів флапінгу, а `show l2route evpn duplicate-mac` показує `Permanent Freeze`',
          causes: [
            'Тім NIC сервера або міст KVM перекидав MAC між двома Leaf >5 разів за 180 секунд, вичерпавши всі 3 тимчасові 30-секундні заморожування.',
            'Адміністратори згодом виправили бонд сервера, але NX-OS тримає постійно заморожений MAC заблокованим до ручного скидання.'
          ],
          resolution: [
            'Переконайтеся, що фізичний бонд NIC / vPC стабільний і без петель L2 (`show mac address-table notification mac-move`).',
            'Зніміть постійне блокування через `clear l2route evpn duplicate-mac mac <mac>` і перевірте новий анонс Type-2.'
          ]
        },
        {
          symptom: 'Зʼявляється тривога `%L2RIB-2-L2RIB_DUPLICATE_IP`, хоча жодна VM не переїжджала і всі MAC унікальні',
          causes: [
            'Двом різним хостам (різні MAC-адреси) статично призначили однакову IPv4/IPv6-адресу — або VIP кластера HA перемкнувся без коректного GARP / віртуального MAC VRRP.',
            'Клонований шаблон VM завантажився з дублюючим статичним IP.'
          ],
          resolution: [
            'Виконайте `show l2route evpn duplicate-ip` і `show bgp l2vpn evpn route-type 2 | include <ip>`, щоб знайти обидва конфліктні MAC та їхні Leaf.',
            'Вимкніть або переадресуйте дублюючий інтерфейс, а потім очистіть блокування duplicate-ip.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрізнення нормального vMotion та постійного блокування Duplicate MAC',
        objectives: [
          'Спостерігати локальні/vPC-переміщення без заморожування проти крос-VTEP флапінгу',
          'Відпрацювати безпечне відновлення після `Permanent Freeze` після усунення несправності'
        ],
        steps: [
          'Імітуйте 2 повільних переїзди (`Leaf-1 -> Leaf-2 -> Leaf-1`) і переконайтеся, що `show l2route evpn duplicate-mac` лишається порожнім.',
          'Імітуйте 6 швидких перекидань між Leaf за 60 секунд для MAC `0050.56ab.0077` і простежте перехід у `Frozen` (30s hold-down).',
          'Переконайтеся, що усунення флапінгу та `clear l2route evpn duplicate-mac` відновлює нормальне розповсюдження Type-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Для чого існує виявлення дублікатів MAC в EVPN і які стандартні пороги має NX-OS?',
          a: 'B1-B2: Воно не дає зацикленому чи помилково налаштованому хосту залити всю фабрику BGP EVPN нескінченними оновленнями маршрутів. Деталі Senior: Типово в NX-OS L2RIB, якщо MAC переміщується між VTEP **5 разів за 180 секунд**, він заморожується на таймер **30 секунд**. Після **3 послідовних заморожувань** NX-OS блокує MAC постійно до ручного очищення.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому перенесення хоста з `Eth1/1` на `Eth1/2` на тому ж Leaf (або між двома вузлами vPC) НЕ викликає заморожування Duplicate MAC?',
          a: 'B1-B2: IP VTEP не змінюється, тому BGP EVPN узагалі не бачить міжкомутаторного переміщення маршруту. Деталі Senior: Детекція дублікатів EVPN відстежує зміну вихідного **IP VTEP** в анонсах Type-2. Локальні переміщення між портами одного Leaf чи між вузлами vPC зі спільним Anycast VTEP обробляються локально в L2FM/vPC CFS без інкременту `seq`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чим виявлення дубліката IP відрізняється від виявлення дубліката MAC в NX-OS EVPN?',
          a: 'B1-B2: Duplicate MAC фіксує один MAC, що стрибає між комутаторами, а Duplicate IP — два різні MAC, які претендують на одну IP-адресу. Деталі Senior: Duplicate MAC виявляє L2-петлі або розсинхронізовані active-active NIC, які перекидають один MAC між VTEP. Duplicate IP виявляє конфлікти адрес (`IP-X` з `MAC-A` та `MAC-B`) і запускає ARP-пробу HMM/L2RIB перед заморожуванням.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому просте вимкнення детекції дублікатів MAC (`max-moves 1000`) є небезпечним обхідним рішенням для тривог тімінгу ESXi?',
          a: 'B1-B2: Вимкнення запобіжника дозволяє зламаному тімінгу NIC безперервно навантажувати BGP Spine Route Reflector. Деталі Senior: Неагреговані active-active NIC чи нижчестоящі L2-петлі змінюють вихідний VTEP на кожному кадрі, викликаючи безперервні відкликання Type-2 та підняття `Seq` по всій фабриці, що завантажує CPU BGP/L2RIB.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Wykrywanie duplikatów MAC/IP vs normalna mobilność: timery hold-down / freeze i dlaczego nie każdy ruch zamraża',
      designBrief:
        'Odróżnij prawidłową migrację hosta na żywo od pętli niestabilności MAC/IP w NX-OS EVPN, poznaj domyślne progi wykrywania duplikatów (`5 przeniesień w 180s`) oraz wyjaśnij, dlaczego nie każda inkrementacja numeru sekwencji powoduje zamrożenie.',
      overview:
        'Podczas gdy mobilność MAC w EVPN pozwala VM płynnie migrować między Leafami, błędnie skonfigurowany bond active-active na serwerze, przypadkowo sklonowany statyczny MAC albo pętla Layer 2 poniżej Leafa sprawiają, że **ten sam MAC lub IP** szybko skacze tam i z powrotem między dwoma VTEP (`Leaf-1 -> Leaf-2 -> Leaf-1 -> Leaf-2`). Bez zabezpieczenia takie oscylacje w nieskończoność podbijałyby Sequence Number i przeciążały control plane BGP całej fabryki. Aby temu zapobiec, **RFC 7432** i **Cisco NX-OS** stosują w `l2route` (L2RIB) **wykrywanie duplikatów MAC/IP**: gdy MAC lub IP przemieszcza się częściej niż zadany próg w oknie czasowym (domyślnie **5 przeniesień w 180 sekund**), NX-OS zamraża wpis na okres hold-down (domyślnie **30 sekund**, a po **3 cyklach** na stałe do ręcznego wyczyszczenia).',
      keyConcepts: [
        {
          term: 'Próg i automat stanów zamrażania (`5 przeniesień / 180s -> 30s freeze`)',
          detail: 'W Cisco NX-OS wykrywanie duplikatów `evpn` domyślnie reaguje po **5 przeniesieniach w ciągu 180 sekund** (`duplicate-mac-detect` / `duplicate-ip-detect`). Po przekroczeniu L2RIB loguje `%L2RIB-2-L2RIB_DUPLICATE_MAC`, **wstrzymuje ogłaszanie** nowych lokalnych przeniesień na **30 sekund**, a po **3 kolejnych zamrożeniach** blokuje MAC/IP na stałe aż do ręcznego wykonania `clear l2route evpn duplicate-mac`.'
        },
        {
          term: 'Dlaczego normalna mobilność i ruchy lokalne nie powodują zamrożenia',
          detail: 'Pojedynczy vMotion (`1 przeniesienie`), planowany powrót (`2 przeniesienia`) czy rzadkie przełączenie mieszczą się daleko poniżej progu 5 w 180 sekund. Co więcej, **przeniesienia między portami tego samego Leafa** (lub w obrębie jednej pary vPC ze wspólnym Anycast VTEP) **nie** zwiększają licznika mobilności między-VTEP w EVPN.'
        },
        {
          term: 'Rozdzielne wykrywanie Duplicate MAC i Duplicate IP',
          detail: 'NX-OS osobno śledzi **Duplicate MAC** (ten sam MAC skaczący między VTEP) oraz **Duplicate IP** (dwa *różne* adresy MAC zgłaszające ten sam adres IP w fabryce — np. konflikt IP dwóch serwerów). Wykrywanie Duplicate IP wykorzystuje sondowanie ARP z HMM/L2RIB przed zamrożeniem.'
        }
      ],
      architectureDetails: [
        {
          title: 'Co dzieje się z ruchem danych podczas zamrożenia?',
          detail: 'Gdy Leaf-1 zamrozi lokalny MAC (`Frozen: Yes`), L2RIB przestaje wysyłać aktualizacje Type-2 dla tego MAC do BGP EVPN, utrzymując ostatni ważny stan lub blokując lokalne aktualizacje konfliktowe — chroniąc Spine RR i pozostałe VTEP przed burzą aktualizacji BGP.'
        },
        {
          title: 'Dlaczego określone zdarzenia mobilności nigdy nie wywołują Freeze',
          detail: '1) **Ruchy w obrębie tego samego Leafa / pary vPC**: przejście `Eth1/1 -> Eth1/2` na Leaf-1 (lub między vPC Peer A i Peer B ze wspólnym Anycast VTEP IP) aktualizuje lokalnie L2FM/vPC CFS bez zmiany źródłowego VTEP IP w BGP, więc `seq` EVPN nie rośnie. 2) **Powolne migracje (>180s)**: wygasają w ruchomym oknie. 3) **Odświeżenie ARP z obecnego VTEP**: resetuje timery bez zmiany VTEP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wyłączaj wykrywania duplikatów globalnie ani nie zawyżaj progów do skrajnych wartości tylko po to, aby uciszyć alerty z błędnego teamingu ESXi active-active `Route Based on Originating Virtual Port` bez LACP! Wyłączenie bezpiecznika zamienia lokalny błąd NIC w ogólno-fabryczną burzę CPU BGP EVPN.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Najpierw usuń fizyczną pętlę L2 lub niezgodność teamingu NIC, sprawdź, czy `show l2route evpn duplicate-mac` jest puste (lub wyczyść przez `clear l2route evpn duplicate-mac mac <addr>` dopiero po odizolowaniu wadliwego portu), i zachowaj domyślne timery `5 moves / 180s`.'
        }
      ],
      cliTitles: [
        'Audyt stanów zamrożenia Duplicate MAC i Duplicate IP w L2RIB (Simulated evidence)',
        'Strojenie timerów wykrywania duplikatów oraz czyszczenie po naprawie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Podczas błędnej konfiguracji active-active NIC między dwoma nie-vPC Leafami `show l2route evpn duplicate-mac` wskazuje problematyczny MAC z `MoveCount: 5`, `FreezeState: Frozen` i `FreezeCount: 1` (lub `Permanent` po 3 cyklach); po naprawie bondu i wyczyszczeniu lista jest pusta, a `show l2route evpn mac all` stabilizuje się na jednym numerze sekwencji.',
      comparisonTable: {
        title: 'Scenariusze mobilności: inkrementacja EVPN Seq vs zamrożenie Duplicate Freeze',
        headers: ['Scenariusz', 'Zmienia VTEP IP w EVPN?', 'Inkrementuje Type-2 `Seq`?', 'Może wywołać Duplicate Freeze?'],
        rows: [
          ['Migracja vMotion na żywo Leaf-1 -> Leaf-2', 'Tak (`VTEP-1 -> VTEP-2`)', 'Tak (`Seq + 1`)', 'Nie (1 ruch < 5 ruchów/180s)'],
          ['Zmiana portu na tym samym Leafie (`Eth1/1 -> Eth1/2`)', 'Nie (ten sam VTEP IP)', 'Nie', 'Nie (wyłącznie lokalny ruch L2FM)'],
          ['Przełączenie między vPC Peer A i Peer B', 'Nie (wspólny Anycast VTEP)', 'Nie', 'Nie (tylko synchronizacja vPC CFS)'],
          ['Niezgrupowany ESXi active-active na 2 Leafach', 'Tak (szybko oscyluje)', 'Tak (gwałtowne wzrosty `Seq`)', 'Tak (zamraża przy 5 ruchach/180s)'],
          ['Dwa serwery z tym samym IP (`MAC-A` vs `MAC-B`)', 'Ten sam lub różne VTEP', 'Różne MAC, ten sam IP', 'Tak (wywołuje Duplicate IP freeze)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer staje się całkowicie nieosiągalny po 3 incydentach niestabilności, a `show l2route evpn duplicate-mac` pokazuje `Permanent Freeze`',
          causes: [
            'Teaming NIC serwera lub mostek KVM przerzucał MAC między dwoma Leafami >5 razy w 180 sekund, wyczerpując wszystkie 3 tymczasowe 30-sekundowe zamrożenia.',
            'Administratorzy naprawili bond na serwerze później, ale NX-OS utrzymuje trwale zamrożony MAC w blokadzie do ręcznego wyczyszczenia.'
          ],
          resolution: [
            'Upewnij się, że fizyczny bond NIC / stan vPC jest stabilny bez pętli L2 (`show mac address-table notification mac-move`).',
            'Zdejmij trwałą blokadę poleceniem `clear l2route evpn duplicate-mac mac <mac>` i zweryfikuj świeże ogłoszenie Type-2.'
          ]
        },
        {
          symptom: 'Pojawia się alert `%L2RIB-2-L2RIB_DUPLICATE_IP`, mimo że żadna VM nie migrowała i wszystkie adresy MAC są unikalne',
          causes: [
            'Dwóm różnym hostom (różne adresy MAC) statycznie przypisano ten sam adres IPv4/IPv6 — lub VIP klastra HA przełączył się bez poprawnego GARP / wirtualnego MAC VRRP.',
            'Sklonowany szablon VM uruchomił się ze zduplikowanym statycznym IP.'
          ],
          resolution: [
            'Uruchom `show l2route evpn duplicate-ip` oraz `show bgp l2vpn evpn route-type 2 | include <ip>`, aby zidentyfikować oba konfliktujące MAC i ich Leafy.',
            'Wyłącz lub zmień IP na zduplikowanym interfejsie, a następnie wyczyść blokadę duplicate-ip.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odróżnianie bezpiecznego vMotion od trwałego zamrożenia Duplicate MAC',
        objectives: [
          'Zaobserwować ruchy lokalne/vPC bez zamrażania vs flapy między-VTEP',
          'Przećwiczyć bezpieczne odblokowanie `Permanent Freeze` po usunięciu usterki'
        ],
        steps: [
          'Zasymuluj 2 powolne przeniesienia (`Leaf-1 -> Leaf-2 -> Leaf-1`) i potwierdź, że `show l2route evpn duplicate-mac` pozostaje puste.',
          'Zasymuluj 6 szybkich przerzuceń między Leafami w ciągu 60 sekund dla MAC `0050.56ab.0077` i obserwuj wejście w stan `Frozen` (30s hold-down).',
          'Potwierdź, że usunięcie flapa oraz `clear l2route evpn duplicate-mac` przywraca prawidłową propagację Type-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Po co istnieje wykrywanie duplikatów MAC w EVPN i jakie są jego domyślne progi w NX-OS?',
          a: 'B1-B2: Chroni ono całą fabrykę BGP EVPN przed zalaniem nieskończonymi aktualizacjami tras z powodu pętli lub błędnego teamingu hosta. Szczegóły Senior: Domyślnie w NX-OS L2RIB, jeśli MAC przeniesie się między VTEP **5 razy w ciągu 180 sekund**, zostaje zamrożony na **30-sekundowy** timer hold-down. Po **3 kolejnych zamrożeniach** NX-OS blokuje MAC na stałe aż do ręcznego wyczyszczenia.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przeniesienie hosta z `Eth1/1` na `Eth1/2` na tym samym Leafie (lub między dwoma partnerami vPC) NIE wyzwala zamrożenia Duplicate MAC?',
          a: 'B1-B2: Adres VTEP IP się nie zmienia, więc BGP EVPN w ogóle nie widzi przeniesienia trasy między przełącznikami. Szczegóły Senior: Wykrywanie duplikatów EVPN śledzi zmiany źródłowego **VTEP IP** w ogłoszeniach Type-2. Przeniesienia między portami lokalnymi jednego Leafa albo między partnerami vPC ze wspólnym Anycast VTEP obsługiwane są lokalnie przez L2FM/vPC CFS bez inkrementacji sekwencji EVPN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym różni się wykrywanie Duplicate IP od wykrywania Duplicate MAC w NX-OS EVPN?',
          a: 'B1-B2: Duplicate MAC widzi jeden MAC skaczący między przełącznikami, a Duplicate IP widzi dwa różne MAC zgłaszające ten sam adres IP. Szczegóły Senior: Duplicate MAC wychwytuje pętle L2 lub nieskoordynowane NIC active-active przerzucające jeden MAC między VTEP. Duplicate IP wykrywa konflikty IP (`IP-X` ogłaszane z `MAC-A` i `MAC-B`) i uruchamia sondowanie ARP z HMM/L2RIB przed zamrożeniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zwykłe wyłączenie wykrywania duplikatów MAC (`max-moves 1000`) jest niebezpiecznym obejściem alertów teamingu ESXi?',
          a: 'B1-B2: Wyłączenie bezpiecznika pozwala wadliwemu teamingowi NIC nieustannie obciążać Spine Route Reflectory BGP. Szczegóły Senior: Nieskoordynowane NIC active-active lub pętle L2 zmieniają źródłowy VTEP przy każdej ramce, wywołując ciągłe wycofania Type-2 i wzrosty sekwencji na każdym Leafie w fabryce — windując CPU BGP/L2RIB.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 10. evpn5d2b-bum-stale-silent-hosts
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-stale-silent-hosts',
    {
      title: 'Застарілі віддалені записи MAC/ARP, розбіжність MAC і IP та мовчазні хости за Anycast Gateway',
      designBrief:
        'Діагностуйте, чому анонси EVPN MAC-only і MAC+IP розходяться в циклах старіння, як застарілі віддалені записи виживають під час тихих перемикань і чому пасивні чи мовчазні хости за Anycast Gateway стикаються з асиметричним blackholing.',
      overview:
        'У розподіленій фабриці EVPN із **Anycast Gateway** кожен Leaf має ту саму IP-адресу SVI й віртуальний MAC шлюзу (`fabric forwarding anycast-gateway-mac`). Оскільки маршрутизація розподілена, **Leaf-1** може маршрутизувати трафік до хоста за **Leaf-2** лише тоді, коли Leaf-2 знає і MAC, і IP хоста та анонсував їх через EVPN Type-2. У продакшні виникають два підступні збої: (1) **розбіжність анонсів MAC та IP**, коли L2FM старіє MAC раніше за ARP/HMM (або навпаки), і (2) **мовчазні хости** — пристрої, резервні файрволи чи порти IPMI/BMC, які рідко передають пакети й зникають із Leaf-2 до того, як Leaf-1 спробує до них звернутися.',
      keyConcepts: [
        {
          term: 'Чому анонси MAC та IP можуть не збігатися',
          detail: 'У NX-OS **старіння MAC у L2FM** (наприклад 1800s) керується вхідними L2-кадрами, тоді як **старіння ARP/HMM** (типово 1500s) поновлюється активними unicast ARP-пробами перед витіканням. Якщо хост відповідає лише на локальні ARP-проби SVI без передачі трафіку даних — або переїхав тихо без GARP — Leaf може мати валідний ARP без стану L2FM чи валідний L2 MAC без HMM IP.'
        },
        {
          term: 'Проблема мовчазного хоста за Anycast Gateway',
          detail: 'Уявіть пасивний вузол бекапу на Leaf-2, що ніколи не говорить першим. Після перезавантаження Leaf-2 чи витікання таймерів на Leaf-2 немає **ані локального MAC, ані локального маршруту `/32` HMM**. Коли зовнішній клієнт через Border Leaf-3 звертається до `10.10.10.50`, Border Leaf-3 не знаходить `/32` у VRF `TENANT_A`, влучає в сумарний `/24` (`10.10.10.0/24`) і мусить направити пакет на Leaf, здатний виконати **ARP gleaning**!'
        },
        {
          term: 'Проактивне оновлення ARP у HMM і gleaning за підмережею',
          detail: 'Для підтримки активних хостів SVI ARP в NX-OS надсилає unicast-проби до витікання `ip arp timeout`. Для мовчазних хостів без `/32` EVPN Type-2, коли маршрутизований трафік приходить на SVI Anycast Gateway з префіксом `10.10.10.0/24`, цей Leaf запускає **ARP Request** для `10.10.10.50` через L2VNI — пробуджуючи мовчазний хост на Leaf-2, якщо реплікація BUM справна.'
        }
      ],
      architectureDetails: [
        {
          title: 'Агрегат підмережі Route-Type 5 проти маршрутизації `/32` Type-2',
          detail: 'Коли Border Leaf-3 анонсує зовнішній маршрут за замовчуванням, а Leaf-1/Leaf-2 анонсують **Type-5 `10.10.10.0/24`** (через `redistribute direct`), вхідний трафік із WAN потрапляє на Leaf із локальним `10.10.10.0/24`. Якщо `10.10.10.50` мовчазний і невідомий, цей Leaf віддає перший пакет на CPU glean і шле **ARP Broadcast** у площину BUM L2VNI для виявлення хоста на Leaf-2.'
        },
        {
          title: 'Виживання застарілих записів після нечистого відключення',
          detail: 'Якщо сервер на Leaf-1 вимкнули за проміжним блейд-комутатором (тому порт `Eth1/1` на Leaf-1 лишається фізично **UP**), Leaf-1 не відкликає `MAC-A` / `IP-A` миттєво; віддалені Leaf до 1500–1800 секунд пересилають туди трафік, поки 3 спроби оновлення ARP у HMM не проваляться й не відкличуть Type-2.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не анонсуйте префікси Anycast SVI `/24` через Type-5 **лише** з підмножини Leaf, що не входять у домен BUM цього L2VNI — якщо вхідний маршрутизований пакет для мовчазного хоста потрапить на Leaf без можливості розіслати ARP у L2VNI 10110, **мовчазний хост не зможе прокинутися** й залишиться у blackhole!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Узгодьте `mac address-table aging-time` та `ip arp timeout` на всіх Leaf (зазвичай тримаючи `ip arp timeout` <= старіння MAC, наприклад `1500s` ARP проти `1800s` MAC), і налаштуйте низькочастотний keepalive або BFD із критично мовчазних пристроїв, якщо потрібна миттєва доступність після перезавантаження.'
        },
          'Відкат (rollback): очистьте лише точковий застарілий запис або поверніть таймери ARP-suppression до базових значень без повного скидання справних таблиць тенанта.'
        ],
      cliTitles: [
        'Діагностика мовчазних хостів і розбіжності MAC проти IP у Type-2 (Simulated evidence)',
        'Налаштування таймаута ARP і перевірка пробудження SVI Glean / Broadcast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На активному хості `show mac address-table`, `show ip arp` та `show hmm ip route` узгоджені за інтерфейсом і віком; для мовчазного хоста до gleaning у `show hmm ip route` немає `/32`, поки `ping 10.10.10.50 vrf TENANT_A` не ініціює ARP-broadcast у L2VNI, що заповнює L2FM, HMM і Type-2 `MAC+IP`.',
      comparisonTable: {
        title: 'Розбіжності таблиць MAC vs IP і сценарії відмов мовчазних хостів',
        headers: ['Стан на власному Leaf', 'Причина виникнення', 'Вплив на віддалені Leaf'],
        rows: [
          ['MAC є в L2FM, IP відсутній у HMM', 'Трафік лише L2 або старий ARP без проби', 'L2-комутація працює; L3 IRB іде через glean `/24`'],
          ['IP є в HMM, MAC зістарівся в L2FM', 'Агресивне старіння MAC < ARP на тихому L3-хості', 'Вхідний L3-трафік доходить до Leaf і флудить як unknown unicast'],
          ['Застарілий MAC+IP після вимкнення хоста', 'Проміжний блейд-комутатор тримає порт Leaf UP', 'Трафік іде на старий Leaf до провалу ARP-проб'],
          ['Немає ані MAC, ані IP (мовчазний хост)', 'Хост не надсилав кадрів після старту або таймаута', 'Потребує флуду ARP glean `/24` Type-5 через BUM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно завантажений пасивний масив зберігання (`10.10.10.50`) за Leaf-2 недосяжний із зовнішнього WAN через Border Leaf-3, доки його не пінгануть із Leaf-2',
          causes: [
            'Ціль є мовчазним хостом із нульовим вихідним трафіком, тож Leaf-2 не вивчив її MAC/IP і не анонсував Type-2 `/32`.',
            'Border Leaf-3 не має SVI `Vlan110`, або Leaf-1/Leaf-2 не анонсували Type-5 `10.10.10.0/24` зі справним шляхом gleaning.'
          ],
          resolution: [
            'Переконайтеся, що `redistribute direct` експортує `10.10.10.0/24` як EVPN Type-5 із Leaf, які мають `Vlan110`, аби Border Leaf-3 спрямовував невідомий трафік `/24` на Leaf із SVI L2VNI `10110`.',
            'Перевірте справність реплікації BUM (`IR` або `mcast-group`), щоб ARP Request gleaning дійшов до мовчазного хоста на Leaf-2.'
          ]
        },
        {
          symptom: 'Хост, переміщений за блейд-комутатором, усе одно тягне трафік на старий Leaf-1 понад 20 хвилин',
          causes: [
            'Нижчестоящий блейд-комутатор утримував порт Leaf-1 у стані `UP`, запобігаючи миттєвому відкликанню Type-2 при падінні лінку.',
            'Перенесений хост мовчав за Leaf-2 (не надіслав GARP/RARP через блейд-комутатор), тому Leaf-1 зберігав застарілий запис до таймаута.'
          ],
          resolution: [
            'Перевірте вік записів у `show ip arp 10.10.10.50` і `show mac address-table` на Leaf-1.',
            'Зменште `ip arp timeout` (наприклад до 300–900s за потреби) та увімкніть проходження GARP/RARP на блейд-комутаторі.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення gleaning мовчазного хоста й асиметрії таймерів старіння',
        objectives: [
          'Спостерігати пробудження мовчазного хоста через fallback Type-5 `/24`',
          'Показати, як неузгоджене старіння MAC та ARP створює тимчасове розходження L2/L3'
        ],
        steps: [
          'Налаштуйте пасивний хост (`10.10.10.50`) на Leaf-2, що відповідає лише на ARP/ICMP і не ініціює сесій; очистьте його записи на Leaf-2.',
          'Перевірте, що `show bgp l2vpn evpn route-type 2` не має `/32` для `10.10.10.50`, тоді як `route-type 5` анонсує `10.10.10.0/24`.',
          'Надішліть маршрутизований пакет із віддаленого VRF-клієнта через Border Leaf-3 -> Leaf-1, зафіксуйте ARP glean через BUM і появу Type-2 `10.10.10.50/32` від Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Що таке «мовчазний хост» у фабриці EVPN-VXLAN Anycast Gateway і чому до нього важче достукатися, ніж у класичній мережі L2?',
          a: 'B1-B2: Мовчазний хост ніколи не шле пакетів першим, тож комутатор не може вивчити його MAC і анонсувати маршрут `/32` у BGP EVPN. Деталі Senior: У класичному L2 вхідний маршрутизований пакет іде на єдиний центральний SVI-роутер, який одразу розсилає ARP у VLAN. У розподіленому EVPN, якщо трафік приходить на Border Leaf без L2VNI SVI, маршруту `/32` Type-2 немає — потрібен перенаправлений шлях `/24` Type-5 на Leaf із SVI для запуску ARP glean.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `mac address-table aging-time` на Leaf NX-OS EVPN зазвичай має бути не меншим за `ip arp timeout`?',
          a: 'B1-B2: Якщо MAC зістаріється раніше за ARP, комутатор забуде порт хоста, попри те що й далі анонсує його IP. Деталі Senior: Коли `MAC aging < ARP timeout`, L2FM видаляє MAC, поки HMM утримує `/32` ARP. Вхідний L3-трафік із віддалених Leaf прибуває на цей Leaf і мусить флудитися як unknown unicast замість чистої комутації.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому відключення сервера за проміжним блейд-комутатором затримує збіжність EVPN порівняно з прямим підключенням до ToR?',
          a: 'B1-B2: Порт Nexus Leaf лишається фізично піднятим, тому NX-OS не скидає MAC одразу і не відкликає маршрут BGP. Деталі Senior: Падіння лінку прямого підключення запускає миттєве очищення L2FM і відкликання Type-2. За проміжним комутатором Leaf-1 бачить Link-Up і чекає на таймери ARP/MAC або вищий `Seq` з нового місця.',
          difficulty: 'Senior'
        },
        {
          q: 'Як анонс сумарної підмережі (`10.10.10.0/24`) через EVPN Type-5 розвʼязує доступність мовчазних хостів із Border Leaf?',
          a: 'B1-B2: Він дає Border Leaf резервний шлях для відправки пакетів до невідомих хостів на Leaf, що здатен виконати ARP. Деталі Senior: Коли Leaf із VLAN 110 експортують `10.10.10.0/24` через Type-5, Border Leaf-3 маршрутизує трафік для невивченого `10.10.10.50` через L3VNI на Leaf-1/Leaf-2. Тамтешній SVI бачить промах `/32`, шле ARP Request у BUM L2VNI, пробуджує хост на Leaf-2 і створює Type-2 `/32`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Nieaktualne wpisy MAC/ARP, rozbieżność MAC vs IP oraz ciche hosty za bramą Anycast Gateway',
      designBrief:
        'Zdiagnozuj, dlaczego ogłoszenia EVPN MAC-only i MAC+IP rozchodzą się w cyklach starzenia, w jaki sposób nieaktualne wpisy zdalne przetrwają ciche przełączenia oraz dlaczego pasywne lub ciche hosty za bramą Anycast doświadczają asymetrycznych czarnych dziur.',
      overview:
        'W rozproszonej fabryce EVPN z **Anycast Gateway** każdy Leaf dzieli ten sam adres IP SVI oraz wirtualny MAC bramy (`fabric forwarding anycast-gateway-mac`). Ponieważ routing jest rozproszony, **Leaf-1** może routować ruch do hosta za **Leaf-2** tylko wtedy, gdy Leaf-2 zna zarówno jego MAC, jak i IP oraz ogłosił je przez EVPN Type-2. W produkcji występują dwa podstępne zjawiska: (1) **rozbieżność ogłoszeń MAC i IP**, gdy L2FM postarzy MAC przed wygaśnięciem ARP/HMM (lub odwrotnie), oraz (2) **ciche hosty** — urządzenia pasywne, zapasowe zapory czy porty IPMI/BMC, które rzadko nadają pakiety i znikają z tablic Leaf-2, zanim Leaf-1 spróbuje się z nimi połączyć.',
      keyConcepts: [
        {
          term: 'Dlaczego ogłoszenia MAC i IP mogą się rozchodzić',
          detail: 'W NX-OS **starzenie MAC w L2FM** (np. 1800s) zależy od przychodzących ramek L2, podczas gdy **starzenie ARP/HMM** (domyślnie 1500s) odświeżane jest przez aktywne unicastowe sondy ARP przed wygaśnięciem. Jeśli host odpowiada tylko na lokalne sondy ARP z SVI bez przesyłania danych — albo przemieści się po cichu bez GARP — Leaf może mieć ważny ARP bez stanu L2FM lub ważny L2 MAC bez HMM IP.'
        },
        {
          term: 'Problem cichego hosta za bramą Anycast Gateway',
          detail: 'Załóżmy, że pasywny serwer kopii zapasowych na Leaf-2 nigdy nie inicjuje ruchu. Po restarcie Leaf-2 lub wygaśnięciu timerów Leaf-2 nie ma **ani lokalnego MAC, ani lokalnej trasy `/32` HMM**. Gdy zewnętrzny klient przez Border Leaf-3 wyśle ruch do `10.10.10.50`, Border Leaf-3 nie znajduje `/32` w VRF `TENANT_A`, trafia jedynie w agregat `/24` (`10.10.10.0/24`) i musi skierować pakiet na Leaf zdolny do **ARP gleaning**!'
        },
        {
          term: 'Proaktywne odświeżanie ARP w HMM i gleaning dla podsieci',
          detail: 'Aby utrzymać aktywne hosty, SVI ARP w NX-OS wysyła unicastowe sondy przed upływem `ip arp timeout`. Dla cichych hostów nieobecnych w `/32` EVPN Type-2, gdy ruch routowany trafi na SVI Anycast Gateway na Leafie obsługującym `10.10.10.0/24`, ten Leaf wysyła **ARP Request** o `10.10.10.50` przez L2VNI — budząc cichego hosta na Leaf-2, o ile działa replikacja BUM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Podsumowanie podsieci Route-Type 5 vs routing `/32` Type-2',
          detail: 'Gdy Border Leaf-3 ogłasza zewnętrzną trasę domyślną, a Leaf-1/Leaf-2 ogłaszają **Type-5 `10.10.10.0/24`** (przez `redistribute direct`), ruch przychodzący z WAN trafia na Leaf posiadający lokalnie `10.10.10.0/24`. Jeśli `10.10.10.50` jest cichy i nieznany, ten Leaf kieruje pierwszy pakiet do CPU glean, wysyła **ARP Broadcast** przez BUM L2VNI i czeka na odpowiedź cichego hosta na Leaf-2.'
        },
        {
          title: 'Przetrwanie nieaktualnych wpisów po nieczystym rozłączeniu',
          detail: 'Jeśli serwer na Leaf-1 zostanie wyłączony za pośredniczącym przełącznikiem kasetowym (blade switch), więc `Eth1/1` na Leaf-1 pozostaje fizycznie **UP**, Leaf-1 nie wycofa `MAC-A` / `IP-A` od razu; zdalne Leafy kierują ruch do Leaf-1 nawet przez 1500–1800 sekund, aż 3 próby odświeżenia ARP w HMM zawiodą i wycofają trasę Type-2.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie ogłaszaj prefiksów `/24` Anycast SVI przez Type-5 **wyłącznie** z podzbioru Leafów nieuczestniczących w domenie BUM danego L2VNI — jeśli przychodzący pakiet routowany do cichego hosta trafi na Leaf niemogący wysłać ARP w L2VNI 10110, **cichy host nigdy nie zostanie obudzony** i pozostanie w trwałej czarnej dziurze!'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Ujednolić `mac address-table aging-time` i `ip arp timeout` na wszystkich Leafach (zwykle utrzymując `ip arp timeout` <= starzenia MAC, np. `1500s` ARP vs `1800s` MAC) i skonfiguruj niskoczęstotliwościowe pingi keepalive lub BFD z krytycznych cichych urządzeń, jeśli po restarcie wymagana jest natychmiastowa osiągalność.'
        },
          'Wycofanie (rollback): wyczyść wyłącznie konkretny przestarzały wpis lub przywróć domyślne timery ARP-suppression bez zerowania zdrowych tablic tenanta.'
        ],
      cliTitles: [
        'Diagnozowanie cichych hostów i rozbieżności MAC vs IP w Type-2 (Simulated evidence)',
        'Strojenie limitu czasu ARP i weryfikacja wybudzania SVI Glean / Broadcast (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Dla aktywnego hosta `show mac address-table`, `show ip arp` i `show hmm ip route` są zgodne co do interfejsu i wieku; dla cichego hosta przed gleaningiem `show hmm ip route` nie zawiera `/32`, dopóki `ping 10.10.10.50 vrf TENANT_A` nie wyzwoli rozgłoszenia ARP w L2VNI, zasilając L2FM, HMM i Type-2 `MAC+IP`.',
      comparisonTable: {
        title: 'Rozbieżności tablic MAC vs IP i scenariusze awarii cichych hostów',
        headers: ['Obserwowany stan na macierzystym Leafie', 'Przyczyna zjawiska', 'Wpływ na zdalne Leafy'],
        rows: [
          ['MAC obecny w L2FM, brak IP w HMM', 'Host wysyła tylko ruch L2 lub ARP wygasł bez sondy', 'Przełączanie L2 działa; L3 IRB trafia w glean `/24`'],
          ['IP obecne w HMM, MAC wygasł w L2FM', 'Agresywne starzenie MAC < ARP na cichym hoście L3', 'Ruch L3 trafia na Leaf i zalewa jako unknown unicast'],
          ['Nieaktualne MAC+IP po odłączeniu hosta', 'Pośredni przełącznik blade trzyma port Leafa UP', 'Ruch krąży do starego Leafa do czasu porażki sond ARP'],
          ['Brak zarówno MAC, jak i IP (Cichy host)', 'Host nie nadał żadnej ramki od startu lub wygaśnięcia', 'Wymaga zalania ARP glean `/24` Type-5 przez BUM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Świeżo uruchomiony pasywny zasób storage (`10.10.10.50`) za Leaf-2 jest nieosiągalny z zewnętrznego WAN przez Border Leaf-3, dopóki nie zostanie spingowany z Leaf-2',
          causes: [
            'Cel jest cichym hostem z zerowym ruchem wychodzącym, więc Leaf-2 nie poznał jego MAC/IP i nie ogłosił Type-2 `/32`.',
            'Border Leaf-3 nie posiada SVI `Vlan110` lub Leaf-1/Leaf-2 nie ogłosiły Type-5 `10.10.10.0/24` ze sprawną ścieżką gleaningu.'
          ],
          resolution: [
            'Upewnij się, że `redistribute direct` eksportuje `10.10.10.0/24` jako EVPN Type-5 z Leafów obsługujących `Vlan110`, aby Border Leaf-3 kierował nieznany ruch `/24` na Leaf z SVI L2VNI `10110`.',
            'Potwierdź sprawność replikacji BUM (`IR` lub `mcast-group`), aby zapytanie ARP z gleaningu dotarło do cichego hosta na Leaf-2.'
          ]
        },
        {
          symptom: 'Host przeniesiony za przełącznikiem blade nadal przyciąga ruch do starego Leaf-1 przez ponad 20 minut',
          causes: [
            'Podrzędny przełącznik blade utrzymał port Leaf-1 w stanie `UP`, blokując natychmiastowe wycofanie Type-2 po utracie łącza.',
            'Przeniesiony host pozostał cichy za Leaf-2 (brak GARP/RARP przez przełącznik blade), więc Leaf-1 zachował nieaktualny wpis do czasu wygaśnięcia.'
          ],
          resolution: [
            'Sprawdź wiek wpisów w `show ip arp 10.10.10.50` i `show mac address-table` na Leaf-1.',
            'Obniż `ip arp timeout` (np. do 300–900s tam, gdzie to właściwe) oraz włącz propagację GARP/RARP na przełączniku blade.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie gleaningu cichego hosta i asymetrii timerów starzenia',
        objectives: [
          'Zaobserwować wybudzanie cichego hosta przez fallback Type-5 `/24`',
          'Pokazać, jak niezgodne starzenie MAC i ARP tworzy przejściowy rozjazd L2/L3'
        ],
        steps: [
          'Skonfiguruj pasywnego hosta (`10.10.10.50`) na Leaf-2 odpowiadającego wyłącznie na ARP/ICMP bez inicjowania ruchu; wyczyść jego wpisy na Leaf-2.',
          'Potwierdź, że `show bgp l2vpn evpn route-type 2` nie ma `/32` dla `10.10.10.50`, podczas gdy `route-type 5` ogłasza `10.10.10.0/24`.',
          'Wyślij pakiet routowany ze zdalnego klienta VRF przez Border Leaf-3 -> Leaf-1, przechwyć ARP glean przez BUM i obserwuj ogłoszenie Type-2 `10.10.10.50/32` z Leaf-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Kim jest „cichy host” w fabryce EVPN-VXLAN Anycast Gateway i dlaczego trudniej do niego dotrzeć niż w klasycznej sieci L2?',
          a: 'B1-B2: Cichy host nigdy nie wysyła pakietów pierwszy, więc przełącznik nie uczy się jego MAC i nie ogłasza `/32` w BGP EVPN. Szczegóły Senior: W klasycznym L2 przychodzący pakiet routowany trafia na jeden centralny router SVI, który od razu rozgłasza ARP w VLAN. W rozproszonym EVPN, gdy ruch z zewnątrz trafi na Border Leaf bez SVI dla tego L2VNI, brakuje `/32` Type-2 — konieczna jest trasa `/24` Type-5 kierująca na Leaf z SVI zdolny wywołać ARP glean.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `mac address-table aging-time` na Leafach NX-OS EVPN powinien być co najmniej równy lub większy niż `ip arp timeout`?',
          a: 'B1-B2: Jeśli MAC wygaśnie przed ARP, przełącznik zapomina port hosta, mimo że nadal ogłasza jego adres IP. Szczegóły Senior: Gdy `MAC aging < ARP timeout`, L2FM usuwa MAC, podczas gdy HMM nadal trzyma `/32` ARP. Przychodzący ruch L3 ze zdalnych Leafów trafia na ten Leaf i musi zostać zalany jako unknown unicast zamiast czystego przełączenia.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego odłączenie serwera za pośrednim przełącznikiem kasetowym opóźnia zbieżność EVPN w porównaniu z bezpośrednim podpięciem do ToR?',
          a: 'B1-B2: Port na Nexus Leaf pozostaje fizycznie podniesiony, więc NX-OS nie usuwa od razu MAC i nie wycofuje trasy BGP. Szczegóły Senior: Bezpośrednie wyłączenie łącza serwera natychmiast czyści L2FM i wycofuje Type-2. Za pośrednim przełącznikiem Leaf-1 nadal widzi Link-Up i polega na timerach ARP/MAC (lub wyższym `Seq` z nowej lokalizacji).',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób ogłoszenie podsieci (`10.10.10.0/24`) jako EVPN Type-5 rozwiązuje osiągalność cichych hostów z Border Leafów?',
          a: 'B1-B2: Daje ono Border Leafowi zapasową ścieżkę kierującą pakiety dla nieznanych celów do Leafa mogącego wysłać ARP. Szczegóły Senior: Gdy Leafy z VLAN 110 eksportują `10.10.10.0/24` przez Type-5, Border Leaf-3 kieruje ruch do niepoznanego `10.10.10.50` po L3VNI na Leaf-1/Leaf-2. Tamtejsze SVI wykrywa brak `/32`, wysyła ARP Request przez płaszczyznę BUM L2VNI, budzi cichego hosta na Leaf-2 i instaluje trasę Type-2 `/32`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 11. evpn5d2b-bum-unknown-unicast-policies
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-unknown-unicast-policies',
    {
      title: 'Політики Unknown Unicast в EVPN проти blackholing мовчазних хостів за успішного ARP',
      designBrief:
        'Проаналізуйте пересилання проти придушення unknown unicast (`suppress-unknown-unicast` / `switchport block unicast`) в EVPN-фабриках і розвʼяжіть парадокс, коли ARP успішно проходить через придушення, а L2-дані тихо зникають.',
      overview:
        'У фабриці EVPN на базі control plane архітектори іноді запитують: *«Якщо BGP EVPN вивчає всі MAC у control plane, чи не варто взагалі заборонити флудінг unknown unicast для безпеки?»* Вмикання придушення unknown unicast або блокування невідомого unicast на L2VNI звучить привабливо, але створює відому пастку продакшну: **навіть за успішного ARP мовчазні або зістарілі в L2FM хости можуть тихо потрапити в blackhole!** Розуміння того, коли NX-OS флудить unknown unicast через L2VNI і коли його відкидає, критичне перед зміною стандартної політики.',
      keyConcepts: [
        {
          term: 'Стандартний флудінг Unknown Unicast на L2VNI в NX-OS',
          detail: 'За замовчуванням у Cisco Nexus 9000 EVPN, коли вхідний Leaf отримує L2-кадр із MAC призначення, відсутнім у L2FM (unknown unicast), він флудить його локально у VLAN **і** реплікує через площину BUM L2VNI (`mcast-group` чи `IR-BGP`), щоб дістатися мовчазних або зістарілих хостів.'
        },
        {
          term: 'Ризик придушення Unknown Unicast (`ARP проходить, дані губляться!`)',
          detail: 'Уявіть Leaf, де **придушення ARP** або **HMM** усе ще кешує `{IP-B, MAC-B}` (або `MAC-B` щойно зістарівся в L2FM на Leaf-2, залишаючись у таблиці ARP). Хост A на Leaf-1 миттєво отримує локальну відповідь ARP (`MAC-B`) із кешу придушення і надсилає IP-кадри на `MAC-B`. Якщо `MAC-B` немає в L2FM Leaf-1, а **флудінг unknown unicast вимкнений**, Leaf-1 **відкидає всі пакети даних**, хоча ARP спрацював!'
        },
        {
          term: 'Асинхронність між очищенням L2FM та відкликанням Type-2',
          detail: 'Під час коротких флапів лінків, розбіжності таймерів (`MAC aging < ARP timeout`) або схем із балансуванням DSR, де ARP відповідає одним MAC, а пакети йдуть на інший, блокування unknown unicast ламає трафік без жодної помилки ARP чи ICMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому в control-plane EVPN усе ще виникає Unknown Unicast',
          detail: '1) **L2-лише пасивні слухачі** (приймачі/сенсори, що ніколи не передають). 2) **Асиметричне старіння MAC проти ARP** (`MAC` витік на Leaf-2, поки `ARP suppression cache` ще тримає `IP->MAC`). 3) **Однонаправлені потоки DSR** або **перезавантаження вузла**, коли порти доступу підіймаються раніше за повну збіжність BGP Type-2.'
        },
        {
          title: 'Портовий Storm-Control проти глобального відкидання Unknown Unicast',
          detail: 'Замість глобального блокування unknown unicast у фабриці — яке загрожує тихим blackholing мовчазних/асиметричних хостів — найкраща практика NX-OS залишає unknown unicast флудінг у площині BUM NVE і обмежує аномальні шторми на портах доступу через `storm-control unicast level <pct>`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте придушення unknown unicast на L2VNI із балансувальниками навантаження (DSR / Direct Server Return), кластерними heartbeat, пасивними тапами чи коли `ip arp timeout > mac aging-time`. Завжди перевіряйте, щоб `mac address-table aging-time` був **більшим або рівним** `ip arp timeout`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'У разі сплеску unknown-unicast флудінгу в тенантському VLAN спершу застосуйте неруйнівний `storm-control unicast level` на підозрілих портах доступу замість глобального дропу, і збережіть швидке видалення будь-яких `switchport block unicast` через `checkpoint`.'
        }
      ],
      cliTitles: [
        'Перевірка поведінки unknown unicast, storm-control та узгодження таймерів (Simulated evidence)',
        'Застосування обмеженого портового storm-control замість глобального блокування (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet1/10 switchport` не показує блокування `Unknown unicast blocked`, `show mac address-table aging-time` (`1800s`) перевищує `ip arp timeout` (`1500s`), а `show storm-control interface ethernet1/10` захищає від штормів без blackholing мовчазних хостів.',
      comparisonTable: {
        title: 'Варіанти політик Unknown Unicast у BGP EVPN-VXLAN',
        headers: ['Варіант політики', 'Поведінка при промаху L2FM MAC', 'Профіль ризику', 'Рекомендоване застосування'],
        rows: [
          ['Стандартний EVPN (флудінг Unknown Unicast)', 'Реплікує кадр у площину BUM L2VNI', 'Безпечно для мовчазних хостів; потрібен справний BUM', 'Стандартні корпоративні та хмарні EVPN-фабрики'],
          ['Портовий `storm-control unicast`', 'Флудить до порогу, обмежує надлишок', 'Захищає аплінки, не ламає мовчазні хости', 'Продуктивні порти доступу Nexus 9000'],
          ['`switchport block unicast` / дроп UU', 'Тихо відкидає кадри unknown unicast', 'Високий ризик: blackhole при успішному ARP!', 'Лише суворо контрольовані 100% активні MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост A розвʼязує `10.10.10.20` (`arp -a` бачить валідний MAC `0050.56ab.0020`), але `ping` і TCP SYN тихо зникають',
          causes: [
            'Придушення ARP відповіло Хосту A локально з кешу Type-2, тоді як `0050.56ab.0020` зістарівся в L2FM або заблокований `switchport block unicast`.',
            'Type-2 MAC+IP відкликався на одному Leaf, поки кеш ARP ще утримував запис, або зламалася реплікація BUM для unknown unicast.'
          ],
          resolution: [
            'Перевірте `show mac address-table address 0050.56ab.0020` та `show ip arp suppression-cache vlan 110` на вихідному й цільовому Leaf.',
            'Приберіть `switchport block unicast` / політики придушення unknown unicast і переконайтеся, що лічильники L2VNI BUM зростають.'
          ]
        },
        {
          symptom: 'Інтенсивний unknown-unicast трафік постійно флудить між усіма Leaf у VLAN 110',
          causes: [
            'Асиметрична маршрутизація або Direct Server Return (DSR) балансувальника шле зворотний трафік із MAC, невивченого на вхідному Leaf.',
            'Малий `mac address-table aging-time` скидає активні потоки раніше, ніж повертаються відповіді.'
          ],
          resolution: [
            'Визначте цільовий MAC через Ethanalyzer (`ethanalyzer local interface inbound-hi` або SPAN) і зʼясуйте, чому вихідний Leaf не анонсував Type-2.',
            'Збільште `mac address-table aging-time` під інтервали пауз додатків або зафіксуйте статичні/anycast VIP MAC для DSR.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення пастки «ARP проходить, а дані зникають» для Unknown Unicast',
        objectives: [
          'Продемонструвати, як придушення ARP маскує відсутні записи L2FM MAC',
          'Перевірити захист через `storm-control unicast` без блокування мовчазних хостів'
        ],
        steps: [
          'Наповніть `show ip arp suppression-cache vlan 110` для Хоста B (`10.10.10.20`), а потім імітуйте витікання L2FM MAC або `switchport block unicast` на тестовому порту.',
          'Надішліть ARP із Хоста A (`10.10.10.10`): ARP пройде локально через `suppress-arp`, але ICMP Echo зникнуть.',
          'Поверніть стандартний флудінг unknown unicast зі `storm-control unicast level 10.00` і переконайтеся у миттєвому відновленні ICMP.'
        ]
      },
      interviewQA: [
        {
          q: 'Як може статися, що ARP між двома VM в EVPN-фабриці проходить успішно, а реальні пакети ICMP/TCP тихо зникають?',
          a: 'B1-B2: Придушення ARP здатне відповісти з кешу IP-to-MAC навіть тоді, коли в комутатора немає шляху L2 MAC або заблокований unknown unicast. Деталі Senior: Коли `suppress-arp` відповідає Хосту A локально, Хост A шле unicast на MAC Хоста B. Якщо MAC Хоста B зістарівся в L2FM (поки ARP ще живий), а флудінг unknown unicast вимкнений чи зламаний, Leaf-1 тихо відкидає дані.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому NX-OS за замовчуванням залишає флудінг unknown unicast увімкненим на L2VNI в BGP EVPN?',
          a: 'B1-B2: Навчання в control plane не гарантує, що кожен мовчазний або асиметричний MAC завжди присутній у таблицях MAC усіх Leaf. Деталі Senior: Пасивні приймачі, потоки балансування DSR та розбіжності таймерів L2FM і ARP/HMM усе ще породжують легітимний unknown unicast; стандартний BUM-флудінг гарантує доставку до цільового Leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У чому операційна перевага `storm-control unicast` на портах доступу над глобальною забороною unknown unicast у L2VNI?',
          a: 'B1-B2: Storm control обмежує неконтрольовані сплески безпечним відсотком без ламання виявлення мовчазних хостів. Деталі Senior: Глобальне придушення unknown unicast перетворює дрібні розбіжності таймерів чи L2-пристрої на жорсткі blackhole. Портовий `storm-control unicast` пропускає штатний низькоінтенсивний unknown unicast і водночас гасить шторми.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в розгортанні балансувальника Direct Server Return (DSR) поверх EVPN-VXLAN часто зростає unknown unicast у L2VNI?',
          a: 'B1-B2: Запити клієнтів ідуть через балансувальник, а відповіді серверів оминають його, залишаючи MAC без зворотного навчання на окремих шляхах. Деталі Senior: Через асиметричний шлях бекенди DSR відповідають безпосередньо від імені VIP, тому частина Leaf може не мати запису L2FM для VIP-MAC чи зворотного MAC без явного статичного або anycast-анонсу.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Polityki Unknown Unicast w EVPN vs czarne dziury cichych hostów przy działającym ARP',
      designBrief:
        'Przeanalizuj przekazywanie vs tłumienie unknown unicast (`switchport block unicast` / drop unknown unicast) w fabrykach EVPN i rozwiąż klasyczny paradoks, w którym ARP działa dzięki tłumieniu, lecz ruch L2 ginie.',
      overview:
        'W fabryce EVPN opartej na control plane architekci pytają czasem: *„Skoro BGP EVPN uczy się wszystkich adresów MAC w control plane, czy nie powinniśmy wyłączyć zalewania unknown unicast dla bezpieczeństwa?”* Blokowanie unknown unicast na L2VNI brzmi atrakcyjnie, lecz tworzy groźną pułapkę produkcyjną: **nawet gdy ARP przechodzi pomyślnie, ciche lub wygasłe w L2FM hosty mogą wpadać w cichą czarną dziurę!** Zrozumienie, kiedy NX-OS zalewa unknown unicast w L2VNI, a kiedy go odrzuca, jest kluczowe przed modyfikacją polityk domyślnych.',
      keyConcepts: [
        {
          term: 'Domyślne zalewanie Unknown Unicast w NX-OS na L2VNI',
          detail: 'Domyślnie w Cisco Nexus 9000 EVPN, gdy wejściowy Leaf odbiera ramkę L2 z docelowym MAC nieobecnym w L2FM (unknown unicast), zalewa ją lokalnie w VLAN **oraz** replikuje przez płaszczyznę BUM L2VNI (`mcast-group` lub `IR-BGP`), aby dotrzeć do cichych lub wygasłych hostów.'
        },
        {
          term: 'Ryzyko tłumienia Unknown Unicast (`ARP działa, dane giną!`)',
          detail: 'Rozważ Leaf, na którym **tłumienie ARP** lub **HMM** nadal przechowuje `{IP-B, MAC-B}` (lub `MAC-B` właśnie wygasł w L2FM na Leaf-2, pozostając w tablicy ARP). Host A na Leaf-1 dostaje natychmiastową lokalną odpowiedź ARP (`MAC-B`) z pamięci tłumienia i wysyła ramki IP na `MAC-B`. Jeśli `MAC-B` brakuje w L2FM Leaf-1, a **zalewanie unknown unicast jest zablokowane**, Leaf-1 **odrzuca wszystkie pakiety danych**, mimo że ARP się powiodło!'
        },
        {
          term: 'Asymetria czasowa między czyszczeniem L2FM a wycofaniem Type-2',
          detail: 'Podczas krótkich flapów łączy, niezgodności timerów (`MAC aging < ARP timeout`) lub topologii DSR, gdzie ARP odpowiada innym MAC niż ruch aplikacji, blokowanie unknown unicast zrywa komunikację bez żadnego błędu ARP czy ICMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego Unknown Unicast nadal występuje w control-plane EVPN',
          detail: '1) **Pasywni odbiorcy L2** (urządzenia nasłuchujące, które nigdy nie nadają). 2) **Asymetryczne starzenie MAC vs ARP** (`MAC` wygasł na Leaf-2, gdy `ARP suppression cache` wciąż trzyma `IP->MAC`). 3) **Asymetryczny ruch DSR** lub **restart węzła**, gdy porty dostępowe wstają przed pełną zbieżnością BGP Type-2.'
        },
        {
          title: 'Portowy Storm-Control zamiast globalnego odrzucania Unknown Unicast',
          detail: 'Zamiast globalnego blokowania unknown unicast w fabryce — co grozi czarnymi dziurami dla cichych/asymetrycznych hostów — najlepsza praktyka NX-OS pozostawia zalewanie unknown unicast w płaszczyźnie BUM NVE i ogranicza burze na portach dostępowych przez `storm-control unicast level <pct>`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie włączaj tłumienia unknown unicast na L2VNI obsługujących load balancery (DSR / Direct Server Return), pakiety heartbeat klastrów, pasywne sondy TAP ani gdy `ip arp timeout > mac aging-time`. Zawsze weryfikuj, czy `mac address-table aging-time` jest **większy lub równy** `ip arp timeout`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'W przypadku skoku ruchu unknown-unicast w VLAN najpierw nałóż nieinwazyjny `storm-control unicast level` na podejrzane porty dostępowe zamiast globalnego odrzucania i zachowaj szybkie wycofanie ewentualnego `switchport block unicast` przez `checkpoint`.'
        }
      ],
      cliTitles: [
        'Sprawdzanie zalewania unknown unicast, storm-control i zgodności timerów (Simulated evidence)',
        'Stosowanie ograniczonego portowego storm-control zamiast globalnego odrzucania (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface ethernet1/10 switchport` potwierdza brak flagi `Unknown unicast blocked`, `show mac address-table aging-time` (`1800s`) przewyższa `ip arp timeout` (`1500s`), a `show storm-control interface ethernet1/10` chroni przed burzami bez odcinania cichych hostów.',
      comparisonTable: {
        title: 'Wybory polityk Unknown Unicast w BGP EVPN-VXLAN',
        headers: ['Polityka', 'Zachowanie przy chybieniu MAC w L2FM', 'Profil ryzyka', 'Zalecane zastosowanie'],
        rows: [
          ['Domyślny EVPN (zalewanie Unknown Unicast)', 'Replikuje ramkę przez płaszczyznę BUM L2VNI', 'Bezpieczne dla cichych hostów; wymaga sprawnego BUM', 'Standardowe fabryki EVPN enterprise i cloud'],
          ['Portowy `storm-control unicast`', 'Zalewa do progu, limituje nadmiar', 'Chroni uplinki, nie psuje cichych hostów', 'Produkcyjne porty dostępowe Nexus 9000'],
          ['`switchport block unicast` / drop UU', 'Po cichu odrzuca ramki unknown unicast', 'Wysokie ryzyko: czarna dziura przy działającym ARP!', 'Wyłącznie ściśle kontrolowane, w 100% aktywne MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host A rozwiązuje `10.10.10.20` (`arp -a` ma poprawny MAC `0050.56ab.0020`), lecz `ping` i pakiety TCP SYN cicho giną',
          causes: [
            'Tłumienie ARP odpowiedziało Hostowi A lokalnie z pamięci Type-2, podczas gdy `0050.56ab.0020` wygasł w L2FM lub został zablokowany przez `switchport block unicast`.',
            'Type-2 MAC+IP został wycofany na jednym Leafie, gdy pamięć ARP jeszcze go trzymała, lub zawiodła replikacja BUM dla unknown unicast.'
          ],
          resolution: [
            'Sprawdź `show mac address-table address 0050.56ab.0020` i `show ip arp suppression-cache vlan 110` na Leafie źródłowym i docelowym.',
            'Usuń `switchport block unicast` / polityki blokujące unknown unicast i potwierdź przyrost liczników BUM L2VNI.'
          ]
        },
        {
          symptom: 'Silny ruch unknown-unicast stale zalewa wszystkie Leafy w VLAN 110',
          causes: [
            'Asymetryczny routing lub load balancer Direct Server Return (DSR) wysyła ruch zwrotny z MAC nienauczonego na Leafie wejściowym.',
            'Zbyt krótki `mac address-table aging-time` usuwa aktywne przepływy przed nadejściem odpowiedzi.'
          ],
          resolution: [
            'Namierz docelowy MAC przez Ethanalyzer (`ethanalyzer local interface inbound-hi` lub SPAN) i sprawdź, czemu źródłowy Leaf nie ogłosił Type-2.',
            'Wydłuż `mac address-table aging-time` ponad przerwy aplikacji lub skonfiguruj statyczne/anycastowe ogłoszenia VIP MAC dla DSR.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie pułapki „ARP działa, dane wpadają w czarną dziurę” dla Unknown Unicast',
        objectives: [
          'Zademonstrować, jak tłumienie ARP maskuje brakujące wpisy L2FM MAC',
          'Zweryfikować ochronę `storm-control unicast` bez blokowania cichych hostów'
        ],
        steps: [
          'Zasil `show ip arp suppression-cache vlan 110` dla Hosta B (`10.10.10.20`), a następnie zasymuluj wygaśnięcie MAC w L2FM lub `switchport block unicast` na porcie testowym.',
          'Wywołaj ARP z Hosta A (`10.10.10.10`): ARP przejdzie lokalnie dzięki `suppress-arp`, lecz żądania ICMP Echo zginą.',
          'Przywróć domyślne zalewanie unknown unicast ze `storm-control unicast level 10.00` i potwierdź natychmiastowy powrót ICMP.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak może dojść do sytuacji, w której ARP między dwiema VM w fabryce EVPN działa, lecz właściwe pakiety ICMP/TCP po cichu giną?',
          a: 'B1-B2: Tłumienie ARP może odpowiedzieć z buforowanego wpisu IP-to-MAC nawet wtedy, gdy przełącznik nie ma ścieżki L2 MAC lub blokuje unknown unicast. Szczegóły Senior: Gdy `suppress-arp` odpowiada Hostowi A lokalnie, Host A śle unicast na MAC Hosta B. Jeśli MAC Hosta B wygasł w L2FM (gdy ARP jeszcze trwa), a zalewanie unknown unicast jest zablokowane lub niesprawne, Leaf-1 cicho odrzuca dane.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego NX-OS domyślnie pozostawia zalewanie unknown unicast włączone na L2VNI w BGP EVPN?',
          a: 'B1-B2: Uczenie w control plane nie gwarantuje, że każdy cichy lub asymetryczny MAC jest zawsze obecny w tablicy MAC każdego Leafa. Szczegóły Senior: Odbiorcy pasywni, przepływy DSR oraz przejściowe rozjazdy timerów L2FM i ARP/HMM nadal generują prawidłowy unknown unicast; domyślne zalewanie BUM zapewnia dostarczenie tych ramek do docelowego Leafa.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka jest operacyjna przewaga `storm-control unicast` na portach dostępowych nad globalnym wyłączeniem zalewania unknown unicast na L2VNI?',
          a: 'B1-B2: Storm control ogranicza niekontrolowane zalewanie do bezpiecznego procentu bez psucia wykrywania cichych hostów. Szczegóły Senior: Globalne tłumienie unknown unicast zamienia drobne rozjazdy timerów czy pasywne urządzenia L2 w twarde czarne dziury. Portowy `storm-control unicast` przepuszcza normalny ruch odkrywania i jednocześnie tłumi burze.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego we wdrożeniach load balancera Direct Server Return (DSR) nad EVPN-VXLAN często rośnie ruch unknown unicast w L2VNI?',
          a: 'B1-B2: Żądania klientów przechodzą przez load balancer, a odpowiedzi serwerów go omijają, pozostawiając MAC nienauczony na części ścieżek. Szczegóły Senior: Z powodu asymetrii ścieżek serwery DSR odpowiadają wprost z VIP, więc niektóre Leafy mogą nie mieć wpisu L2FM dla VIP-MAC ani ścieżki powrotnej bez statycznego lub anycastowego ogłoszenia VIP.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 12. evpn5d2b-bum-virt-mobility-tshoot
  // =========================================================================
  regTopic(
    'cisco',
    'evpn5d2b-bum-virt-mobility-tshoot',
    {
      title: 'Траблшутинг флапів тімінгу ESXi/Linux, хибних тривог Duplicate MAC, відсутнього Type-3 і неузгодженого придушення ARP',
      designBrief:
        'Виконуйте структурований runbook рівня Principal для діагностики реальних інцидентів віртуалізації та BUM: флапів NIC-тімінгу ESXi/Linux між не-vPC Leaf, хибних заморожувань Duplicate MAC, відсутніх сусідів Type-3 IMET і частково увімкненого `suppress-arp`.',
      overview:
        'Продуктивні аварії EVPN-VXLAN рідко виглядають як ізольовані відмови одного компонента — зазвичай вони проявляються періодичною втратою пакетів VM, системними повідомленнями `%L2RIB-2-L2RIB_DUPLICATE_MAC` або частковою недосяжністю в окремих стійках. У **Cisco Nexus 9000** переважають чотири групи першопричин: (1) **active-active тімінг NIC ESXi/Linux** між двома не-vPC (або розсинхронізованими vPC) Leaf із реальним флапінгом MAC, (2) **хибні тривоги Duplicate MAC** через клоновані MAC чи петлі віртуальних комутаторів, (3) **відсутні сусіди EVPN Type-3 IMET**, що ламають DHCP/мультикаст при робочому unicast, і (4) **неузгоджене `suppress-arp`** на різних Leaf одного L2VNI.',
      keyConcepts: [
        {
          term: 'Флапи тімінгу ESXi / Linux між незалежними Leaf',
          detail: 'Коли хост ESXi використовує **Route Based on Originating Virtual Port** (`active-active` через два аплінки) або Linux використовує `balance-alb`/`balance-tlb` на двох **не-vPC** Leaf (чи у зламаному vPC), один NIC передає трафік VM на Leaf-1, а резервні проби чи інший потік — на Leaf-2, спричиняючи часті переміщення Type-2 і заморожування в L2RIB.'
        },
        {
          term: 'Хибні тривоги Duplicate MAC (клоновані MAC і вкладені гіпервізори)',
          detail: 'На відміну від реального фізичного флапу, **хибні Duplicate MAC** часто спричинені двома VM із вручну скопійованим статичним MAC, вкладеними мостами KVM/Docker з однаковими віртуальними MAC на різних серверах або незавершеним vMotion, який залишив увімкненою вихідну VM.'
        },
        {
          term: 'Неузгоджене придушення ARP і напівзламаний Type-3 IMET',
          detail: 'Увімкнення `suppress-arp` на Leaf-1/Leaf-2 при забутому Leaf-3 — або відсутність експорту/імпорту Type-3 IMET на Leaf-3 — створює залежні від стійки blackhole: VM на Leaf-1/Leaf-2 працюють чисто, а VM на Leaf-3 не отримують DHCP/ARP чи BUM-відповідей.'
        }
      ],
      architectureDetails: [
        {
          title: 'Структурований 4-кроковий runbook тріажу',
          detail: '1) **Спершу перевірте Duplicate/Freeze**: `show l2route evpn duplicate-mac` і `show l2route evpn duplicate-ip` покажуть заморожені MAC/IP. 2) **Аудит VTEP і Sequence Number**: `show bgp l2vpn evpn route-type 2 detail` виявить два конкуруючі VTEP (`10.255.0.11` проти `10.255.0.12`). 3) **Паритет реплікації BUM**: порівняйте `show nve vni <vni>` і `show l2route evpn imet all` на всіх Leaf. 4) **Консистентність придушення**: звірте `show running-config interface nve1` і `show ip arp suppression-cache statistics` на кожному Leaf.'
        },
        {
          title: 'Правило двопідключення гіпервізорів ESXi / Linux',
          detail: 'При двопідключенні гіпервізора до двох Leaf: якщо використовується **LACP (802.3ad)** / **Route Based on IP Hash**, обидва Leaf **обовʼязково** повинні працювати у здоровому **vPC** (зі спільним Anycast VTEP IP). На **не-vPC незалежних Leaf** кожен MAC VM має триматися **одного активного аплінка** (`active/standby` без розщеплення MAC між Leaf).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте `clear l2route evpn duplicate-mac all` циклічно, доки не виправлено тімінг на боці сервера — кожне скидання дозволяє флапаючому хосту знову завалити весь Spine RR потоком із 5 оновлень Type-2 до повторного заморожування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час активного інциденту з флапінгом MAC негайно виконайте `shutdown` на одному з двох серверних портів Leaf (зафіксувавши стабільність на одному лінку), переконайтеся, що `clear l2route evpn duplicate-mac` стабілізував `Seq` по всій фабриці, і вмикайте другий порт лише після виправлення vPC чи політики тімінгу.'
        },
          'Відкат (rollback): повторно активуйте захист duplicate-MAC після усунення петлі L2 і скасуйте тимчасові статичні прив’язки MAC через checkpoint.'
        ],
      cliTitles: [
        'Швидкий набір тріажу: Duplicate MAC, флапи BGP Type-2 і стан vPC (Simulated evidence)',
        'Міжвузловий аудит паритету: Type-3 IMET, NVE VNI та придушення ARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show l2route evpn duplicate-mac` точно визначає флапаючий MAC і лічильник заморожувань; `show bgp l2vpn evpn route-type 2 detail` показує два конкуруючі VTEP (`10.255.0.11`, `10.255.0.12`); аудит паритету підтверджує однаковий режим `suppress-arp` та `IR-BGP` / `mcast-group` на всіх Leaf для L2VNI `10110`.',
      comparisonTable: {
        title: 'Матриця тріажу інцидентів віртуалізації та BUM',
        headers: ['Головний симптом', 'Найімовірніша першопричина', 'Вирішальна команда перевірки', 'Безпечне негайне усунення'],
        rows: [
          ['`%L2RIB-2-L2RIB_DUPLICATE_MAC` + переривання звʼязку', 'ESXi/Linux active-active тімінг на не-vPC або зламаному vPC', '`show l2route evpn duplicate-mac` + `show vpc`', 'Вимкнути 1 порт або полагодити vPC/LACP, потім очистити freeze'],
          ['Статичний/клонований MAC стрибає між 2 стійками', 'Дві VM/контейнери з однаковим MAC', '`show bgp l2vpn evpn route-type 2 detail`', 'Змінити MAC на дублюючій VM, очистити freeze'],
          ['Unicast працює, DHCP/мультикаст не йде на Leaf-3', 'Відсутній імпорт/експорт Type-3 IMET або `mcast-group`', '`show l2route evpn imet all` + `show nve vni`', 'Узгодити RT `evpn vni` і режим NVE BUM на Leaf-3'],
          ['ARP не працює лише для окремих пар Leaf/VLAN', 'Неузгоджене `suppress-arp` або нерозмічений `arp-ether` TCAM', '`show nve vni` + `show hardware ... tcam`', 'Увімкнути `suppress-arp` всюди (нарізати TCAM на EX)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервер Linux KVM у режимі `mode=balance-alb`, підключений до Leaf-1 і Leaf-2, викликає постійні заморожування Duplicate MAC',
          causes: [
            'Linux `balance-alb` / `balance-tlb` балансує TX між NIC без координації LACP/vPC, перекидаючи один MAC між двома не-vPC VTEP.',
            'Кожне перемикання TX-порту генерує крос-VTEP інкремент Type-2 до заморожування в L2RIB.'
          ],
          resolution: [
            'Переведіть бонд Linux у `mode=4 (802.3ad LACP)` поверх правильно налаштованої пари Nexus **vPC** (зі спільним Anycast VTEP), або у `mode=1 (active-backup)` при підключенні до незалежних не-vPC Leaf.',
            'Очистіть заморожування командою `clear l2route evpn duplicate-mac` лише після зміни режиму бондингу.'
          ]
        },
        {
          symptom: 'VM на Leaf-3 не отримують DHCP-адреси, тоді як сусідні VM зі статичним IP на Leaf-3 вільно пінгують VM на Leaf-1',
          causes: [
            'На Leaf-3 під `member vni 10110` відсутній `ingress-replication protocol bgp` (або `mcast-group`), або маршрут Type-3 IMET Leaf-3 відфільтрований route-map.',
            'Статичні VM працюють завдяки unicast Type-2 і `suppress-arp`, приховуючи зламану реплікацію Type-3 BUM для DHCP Discover.'
          ],
          resolution: [
            'Порівняйте `show nve vni 10110 detail` і `show l2route evpn imet all` між Leaf-1 та Leaf-3.',
            'Налаштуйте ідентичну реплікацію BUM на Leaf-3 і перевірте появу Leaf-3 у `show nve peers` на Leaf-1.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика й ізоляція комплексних інцидентів віртуалізації та BUM',
        objectives: [
          'Відрізнити реальні флапи тімінгу від клонованих MAC за доказами Type-2 і VTEP',
          'Провести міжвузловий аудит узгодженості Type-3 IMET і `suppress-arp`'
        ],
        steps: [
          'Перевірте `show l2route evpn duplicate-mac` та `show bgp l2vpn evpn route-type 2 detail` для MAC, що флапає між `10.255.0.11` і `10.255.0.12`.',
          'Визначте, чи `10.255.0.11` і `10.255.0.12` є різними не-vPC Leaf, чи розсинхронізованою парою vPC Anycast VTEP (`show vpc brief`).',
          'Перевірте `show nve vni 10110 detail`, `show l2route evpn imet all` та `show ip arp suppression-cache statistics` на всіх трьох Leaf для підтвердження повного паритету.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому режими Linux `balance-alb`/`balance-tlb` чи неузгоджений active-active тімінг ESXi призводять до заморожувань Duplicate MAC в EVPN?',
          a: 'B1-B2: Вони перекидають той самий MAC VM між двома комутаторами без узгодження vPC, перевищуючи ліміт 5 переміщень за 180 секунд. Деталі Senior: На не-vPC Leaf із різними IP VTEP кожен перехід між NIC-1 і NIC-2 змінює вихідний VTEP у BGP EVPN Type-2. Швидкі перемикання миттєво досягають порогу 5/180s, і L2RIB заморожує MAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як відрізнити фізичний флап тімінгу сервера від двох клонованих VM із однаковою MAC-адресою?',
          a: 'B1-B2: Клонований MAC постійно активний на двох різних серверах одночасно, а флап тімінгу перемикається туди-сюди на одному сервері. Деталі Senior: Звірте `show bgp l2vpn evpn route-type 2 detail`, `show mac address-table` на обох Leaf та сусідів LLDP/CDP. Якщо два різні фізичні сервери одночасно шлють кадри з тим самим MAC — це дублікат/клон MAC, а не флап тімінгу.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому VM зі статичним IP зазвичай працюють без проблем, коли на одному Leaf бракує маршрутів Type-3 IMET і падає DHCP?',
          a: 'B1-B2: Статичні VM користуються маршрутами Type-2 і придушенням ARP, тоді як DHCP Discover потребує флудінгу Type-3 BUM. Деталі Senior: Статичні VM вивчають віддалені адреси через BGP Type-2 (`MAC+IP`) та отримують відповіді ARP від `suppress-arp`. Широкомовний DHCP Discover залежить виключно від списку реплікації Type-3 IMET чи underlay-мультикасту; без Leaf-3 у `l2route evpn imet` DHCP не проходить.',
          difficulty: 'Senior'
        },
        {
          q: 'Який найбезпечніший перший крок локалізації, коли живий хост ESXi викликає загальнофабричний флапінг MAC і постійні заморожування EVPN?',
          a: 'B1-B2: Вимкніть один із двох серверних портів на Leaf, щоб зупинити петлю, потім виправте тімінг і зніміть блокування. Деталі Senior: Очищення `duplicate-mac` без ізоляції одного аплінка дозволяє проблемному хосту далі штормити Spine RR. Адміністративне вимкнення одного порту стабілізує трафік на одному лінку; після виправлення vPC/LACP або active-backup команда `clear l2route evpn duplicate-mac` безпечно відновлює обидва шляхи.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Diagnostyka flapów teamingu ESXi/Linux, fałszywych alertów Duplicate MAC, brakującego Type-3 i niespójnego tłumienia ARP',
      designBrief:
        'Przeprowadź ustrukturyzowany runbook poziomu Principal do rozwiązywania rzeczywistych awarii wirtualizacji i BUM: flapów teamingu NIC ESXi/Linux między nie-vPC Leafami, fałszywych zamrożeń Duplicate MAC, brakujących partnerów Type-3 IMET oraz niespójnego `suppress-arp`.',
      overview:
        'Produkcyjne awarie EVPN-VXLAN rzadko objawiają się jako izolowana usterka jednego elementu — zazwyczaj występują jako okresowa utrata pakietów VM, komunikaty `%L2RIB-2-L2RIB_DUPLICATE_MAC` albo częściowa nieosiągalność w wybranych szafach. Na **Cisco Nexus 9000** dominują cztery grupy przyczyn źródłowych: (1) **teaming NIC active-active ESXi/Linux** rozpięty na dwa nie-vPC (lub rozsynchronizowane vPC) Leafy powodujący realne flapy MAC, (2) **fałszywe alerty Duplicate MAC** wynikające ze sklonowanych adresów MAC lub pętli wirtualnych przełączników, (3) **brakujący partnerzy EVPN Type-3 IMET** psujący DHCP/multicast przy działającym unikaście oraz (4) **niespójne `suppress-arp`** między Leafami tego samego L2VNI.',
      keyConcepts: [
        {
          term: 'Flapy teamingu ESXi / Linux między niezależnymi Leafami',
          detail: 'Gdy host ESXi używa **Route Based on Originating Virtual Port** (`active-active` na dwóch uplinkach) lub Linux używa `balance-alb`/`balance-tlb` podłączonych do dwóch **nie-vPC** Leafów (lub uszkodzonego vPC), jedna karta NIC może nadawać ruch VM na Leaf-1, a sondy lub inny przepływ na Leaf-2 — napędzając szybkie przeskoki Type-2 i zamrożenie w L2RIB.'
        },
        {
          term: 'Fałszywe alerty Duplicate MAC (sklonowane MAC i zagnieżdżone hyperwizory)',
          detail: 'W odróżnieniu od realnego flapa łącza, **fałszywe Duplicate MAC** wynikają często z ręcznie skopiowanego statycznego MAC na dwóch VM, zagnieżdżonych mostków KVM/Docker z identycznymi wirtualnymi MAC na różnych serwerach albo niedokończonego vMotion pozostawiającego włączoną VM źródłową.'
        },
        {
          term: 'Niespójne tłumienie ARP i częściowo uszkodzony Type-3 IMET',
          detail: 'Włączenie `suppress-arp` na Leaf-1/Leaf-2 z pominięciem Leaf-3 — albo brak eksportu/importu Type-3 IMET na Leaf-3 — tworzy czarne dziury zależne od szafy: VM na Leaf-1/Leaf-2 rozwiązują ARP bezbłędnie, podczas gdy VM na Leaf-3 tracą DHCP/ARP i odpowiedzi BUM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ustrukturyzowany 4-etapowy runbook triażu',
          detail: '1) **Sprawdź najpierw Duplicate/Freeze**: `show l2route evpn duplicate-mac` i `show l2route evpn duplicate-ip` ujawnią zamrożone MAC/IP. 2) **Audytuj źródłowe VTEP i Sequence Number**: `show bgp l2vpn evpn route-type 2 detail` wskaże dwa rywalizujące VTEP (`10.255.0.11` vs `10.255.0.12`). 3) **Zweryfikuj spójność replikacji BUM**: porównaj `show nve vni <vni>` i `show l2route evpn imet all` na wszystkich Leafach. 4) **Zweryfikuj spójność tłumienia**: zestaw `show running-config interface nve1` i `show ip arp suppression-cache statistics` na każdym Leafie.'
        },
        {
          title: 'Zasada projektowa dual-homingu ESXi / Linux',
          detail: 'Przy podwójnym podłączeniu hyperwizora do dwóch Leafów: używając **LACP (802.3ad)** / **Route Based on IP Hash**, oba Leafy **muszą** tworzyć zdrowy **vPC** (ze wspólnym Anycast VTEP IP). Przy podpięciu do **niezależnych nie-vPC Leafów** każdy MAC VM musi być przypisany do **jednego aktywnego uplinku** (`active/standby` bez rozszczepiania MAC między Leafami).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie uruchamiaj `clear l2route evpn duplicate-mac all` wielokrotnie, gdy usterka teamingu po stronie serwera nadal trwa — każde wyczyszczenie pozwala flapującemu hostowi wysłać kolejną serię 5 aktualizacji BGP Type-2 przez wszystkie Spine RR przed ponownym zamrożeniem.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Podczas aktywnej awarii z flapującym MAC natychmiast wykonaj `shutdown` na jednym z dwóch portów serwerowych na Leafie (wymuszając stabilność single-homed na działającym łączu), sprawdź, czy `clear l2route evpn duplicate-mac` ustabilizował `Seq`, i podnieś drugi port dopiero po korekcie vPC lub polityki teamingu.'
        },
          'Wycofanie (rollback): ponownie włącz ochronę duplicate-MAC po usunięciu pętli L2 i cofnij tymczasowe statyczne wpisy MAC za pomocą checkpointu.'
        ],
      cliTitles: [
        'Szybki pakiet diagnostyczny: Duplicate MAC, flapy BGP Type-2 i stan vPC (Simulated evidence)',
        'Audyt spójności między Leafami: Type-3 IMET, NVE VNI i tłumienie ARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show l2route evpn duplicate-mac` wskazuje dokładnie flapujący MAC i licznik zamrożeń; `show bgp l2vpn evpn route-type 2 detail` ujawnia oba rywalizujące VTEP (`10.255.0.11`, `10.255.0.12`); audyt spójności potwierdza jednolitą konfigurację `suppress-arp` oraz `IR-BGP` / `mcast-group` na wszystkich Leafach L2VNI `10110`.',
      comparisonTable: {
        title: 'Macierz triażu incydentów wirtualizacji i BUM',
        headers: ['Główny objaw', 'Najbardziej prawdopodobna przyczyna', 'Decydujące polecenie weryfikacji', 'Natychmiastowa bezpieczna naprawa'],
        rows: [
          ['`%L2RIB-2-L2RIB_DUPLICATE_MAC` + przerywana utrata', 'Teaming active-active ESXi/Linux na nie-vPC Leafach lub uszkodzony vPC', '`show l2route evpn duplicate-mac` + `show vpc`', 'Wyłącz 1 uplink lub napraw vPC/LACP, potem wyczyść freeze'],
          ['Statyczny/sklonowany MAC skacze między 2 szafami', 'Dwie VM/kontenery współdzielące ten sam MAC', '`show bgp l2vpn evpn route-type 2 detail`', 'Nadaj unikalny MAC na duplikacie VM, wyczyść freeze'],
          ['Unicast działa, DHCP/multicast pada na Leaf-3', 'Brak importu/eksportu Type-3 IMET lub brak `mcast-group`', '`show l2route evpn imet all` + `show nve vni`', 'Wyrównaj RT `evpn vni` i tryb BUM NVE na Leaf-3'],
          ['ARP zawodzi tylko dla wybranych par Leaf/VLAN', 'Niespójne `suppress-arp` lub niewydzielony TCAM `arp-ether`', '`show nve vni` + `show hardware ... tcam`', 'Włącz `suppress-arp` jednolicie (podziel TCAM na EX)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer Linux KVM w trybie `mode=balance-alb` podłączony do Leaf-1 i Leaf-2 wywołuje ciągłe zamrożenia Duplicate MAC',
          causes: [
            'Linux `balance-alb` / `balance-tlb` przełącza ruch TX między kartami NIC bez koordynacji LACP/vPC, przenosząc ten sam MAC między dwoma nie-vPC VTEP.',
            'Każda zmiana karty TX wyzwala między-VTEP inkrementację sekwencji Type-2 aż do zamrożenia w L2RIB.'
          ],
          resolution: [
            'Zmień bonding Linuxa na `mode=4 (802.3ad LACP)` nad poprawnie skonfigurowaną parą Nexus **vPC** (ze wspólnym Anycast VTEP), albo na `mode=1 (active-backup)` przy niezależnych nie-vPC Leafach.',
            'Wyczyść zamrożenie przez `clear l2route evpn duplicate-mac` dopiero po potwierdzeniu zmiany trybu bondingu.'
          ]
        },
        {
          symptom: 'VM na Leaf-3 nie mogą uzyskać dzierżawy DHCP, podczas gdy sąsiednie VM ze statycznym IP na Leaf-3 pingują VM na Leaf-1 bez problemu',
          causes: [
            'Leaf-3 nie ma skonfigurowanego `ingress-replication protocol bgp` (lub `mcast-group`) pod `member vni 10110`, albo trasa Type-3 IMET z Leaf-3 została odfiltrowana przez route-map EVPN.',
            'Statyczne VM działają przez unicast Type-2 i `suppress-arp`, maskując uszkodzoną replikację Type-3 BUM wymaganą przez DHCP Discover.'
          ],
          resolution: [
            'Porównaj `show nve vni 10110 detail` oraz `show l2route evpn imet all` między Leaf-1 a Leaf-3.',
            'Skonfiguruj pasującą replikację BUM na Leaf-3 i potwierdź obecność Leaf-3 w `show nve peers` na Leaf-1.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnozowanie i izolacja złożonych incydentów wirtualizacji + BUM',
        objectives: [
          'Odróżnić realne flapy teamingu od alertów sklonowanego MAC na podstawie dowodów Type-2 i VTEP',
          'Przeprowadzić audyt spójności Type-3 IMET oraz `suppress-arp` między Leafami'
        ],
        steps: [
          'Sprawdź `show l2route evpn duplicate-mac` i `show bgp l2vpn evpn route-type 2 detail` dla MAC flapującego między `10.255.0.11` i `10.255.0.12`.',
          'Zweryfikuj, czy `10.255.0.11` i `10.255.0.12` to osobne nie-vPC Leafy, czy rozsynchronizowana para vPC Anycast VTEP (`show vpc brief`).',
          'Porównaj `show nve vni 10110 detail`, `show l2route evpn imet all` oraz `show ip arp suppression-cache statistics` na wszystkich trzech Leafach pod kątem pełnej spójności.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego tryby Linux `balance-alb`/`balance-tlb` lub nieskoordynowany teaming active-active ESXi wywołują zamrożenia Duplicate MAC w EVPN?',
          a: 'B1-B2: Przerzucają ten sam MAC VM między dwoma przełącznikami bez koordynacji vPC, przekraczając limit 5 przeniesień w 180s. Szczegóły Senior: Na nie-vPC Leafach z odrębnymi VTEP IP każde przełączenie między NIC-1 a NIC-2 zmienia źródłowy VTEP w BGP EVPN Type-2. Szybkie zmiany błyskawicznie dobijają do 5 ruchów w 180 sekund i L2RIB zamraża MAC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak odróżnić fizyczny flap teamingu serwera od dwóch sklonowanych VM używających tego samego adresu MAC?',
          a: 'B1-B2: Sklonowany MAC jest stale aktywny na dwóch osobnych serwerach jednocześnie, podczas gdy flap teamingu skacze tam i z powrotem na jednym serwerze. Szczegóły Senior: Sprawdź `show bgp l2vpn evpn route-type 2 detail`, `show mac address-table` na obu Leafach oraz sąsiadów LLDP/CDP. Jeśli dwa różne serwery fizyczne jednocześnie nadają ramki z tym samym MAC, mamy duplikat/klon MAC, a nie flap teamingu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego VM ze statycznym IP często działają normalnie, gdy na jednym Leafie brakuje tras Type-3 IMET i zawodzi DHCP?',
          a: 'B1-B2: Statyczne VM polegają na trasach Type-2 i tłumieniu ARP, natomiast DHCP Discover wymaga zalewania Type-3 BUM. Szczegóły Senior: Statyczne VM poznają zdalne adresy przez BGP Type-2 (`MAC+IP`) i rozwiązują ARP lokalnie dzięki `suppress-arp`. Broadcast DHCP Discover zależy całkowicie od listy replikacji Type-3 IMET lub multicastu underlay; bez Leaf-3 w `l2route evpn imet` pakiety DHCP nigdy nie przejdą.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest najbezpieczniejszy pierwszy krok ograniczania awarii, gdy działający host ESXi powoduje ogólno-fabryczne flapy MAC i trwałe zamrożenia EVPN?',
          a: 'B1-B2: Wyłącz jeden z dwóch portów uplinkowych serwera na Leafie, aby zatrzymać pętlę, a potem napraw teaming i wyczyść blokadę. Szczegóły Senior: Czyszczenie `duplicate-mac` bez odizolowania jednego uplinku pozwala wadliwemu hostowi dalej szturmować Spine RR. Administracyjne wyłączenie jednego portu wymusza stabilność single-homed; po naprawie vPC/LACP lub active-backup `clear l2route evpn duplicate-mac` bezpiecznie przywraca oba tory.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
