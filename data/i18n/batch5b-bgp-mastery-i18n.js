// Localized Batch 5B Enterprise BGP Mastery Curriculum (1 subcategory, 16 topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, BGP attributes, protocol names, and industry acronyms remain strictly in English.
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
  // SUBCATEGORY UNDER routing-sdwan (1) — DO NOT call regCat for routing-sdwan
  // =========================================================================
  regSub(
    'cisco',
    'bgp-enterprise-wan',
    {
      name: 'BGP Best Path, масштаб, політики та інженерія корпоративних WAN',
      summary:
        'Механіка сесій BGP рівня CCIE, 13 кроків вибору найкращого шляху, MED/AIGP, маніпуляції AS-Path, спільноти (Standard/Extended/Large), Route Reflectors, Multipath/Add-Path/PIC, Route-Maps/ORF, GTSM/TCP-AO/RPKI, Slow-Peer, Graceful Shutdown проти GR/NSR, мультихомінг, гібридний хмарний BGP (AWS/Azure), Peer Templates/BMP, витік між VRF-Lite та системний тріаж зниклих маршрутів.'
    },
    {
      name: 'BGP Best Path, skalowanie, polityki i inżynieria korporacyjnych sieci WAN',
      summary:
        'Mechanika sesji BGP poziomu CCIE, 13-etapowy wybór najlepszej ścieżki, MED/AIGP, manipulacja AS-Path, społeczności (Standard/Extended/Large), Route Reflectors, Multipath/Add-Path/PIC, Route-Maps/ORF, GTSM/TCP-AO/RPKI, Slow-Peer, Graceful Shutdown vs GR/NSR, multihoming, hybrydowy BGP w chmurze (AWS/Azure), szablony peerów/BMP, wycieki między VRF-Lite oraz systematyczny triaż brakujących tras.'
    }
  );

  // =========================================================================
  // 1. rt-bgp-fsm-ibgp-ebgp-nexthop
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-fsm-ibgp-ebgp-nexthop',
    {
      title: 'BGP FSM, встановлення TCP-сесії, ebgp-multihop, update-source, next-hop-self та правила синхронізації',
      designBrief:
        'Опануйте 6-становий скінченний автомат BGP FSM поверх TCP/179, усунення гонитви active/passive через connection-mode, відмінність ebgp-multihop від disable-connected-check, привʼязку update-source Loopback0, next-hop-self (включно з пасткою ключового слова all на Route Reflectors) і застарілу синхронізацію BGP.',
      overview:
        'На відміну від OSPF чи IS-IS, які виявляють сусідів через multicast-пакети канального рівня, BGP працює поверх unicast TCP порту 179 і покладається на детерміновану досяжність, збіг вихідної IP-адреси та перевірки TTL/connected ще до обміну повідомленням OPEN. Нерозуміння причин коливання сусіда між Connect та Active, стандартного TTL=1 для eBGP або збереження вихідного eBGP next-hop усередині iBGP призводить до стійких збоїв сесій і тихих чорних дір пересилання на межі WAN і Route Reflectors.',
      keyConcepts: [
        {
          term: '6-становий BGP FSM (Idle → Connect → Active → OpenSent → OpenConfirm → Established)',
          detail:
            'У стані `Idle` BGP виділяє ресурси та блокує вхідні TCP/179, якщо не налаштоване пасивне прослуховування; у `Connect` чекає завершення вихідного TCP 3-way handshake; при невдачі таймер `ConnectRetry` переводить стан в `Active` для прослуховування й повторних спроб. Після встановлення TCP стан `OpenSent` надсилає BGP OPEN (ASN, Hold Time, BGP Identifier, Capabilities), `OpenConfirm` очікує KEEPALIVE, а `Established` передає UPDATE. Узгоджений Hold Time дорівнює `min(local, peer)` (стандартно `60s/180s` на IOS-XE або `0` для вимкнення).'
        },
        {
          term: 'Колізія вихідних TCP-зʼєднань та `neighbor ... transport connection-mode passive`',
          detail:
            'Одночасне відкриття TCP/179 обома сторонами запускає розвʼязання подвійного SYN, де маршрутизатор із вищим BGP Router-ID зберігає свій сокет, а нижчий RID закриває один сокет. На концентраторах hub-and-spoke або крізь міжмережеві екрани фіксація `transport connection-mode passive` на боці сервера/хаба гарантує детерміновану ініціацію TCP зі сторони філії.'
        },
        {
          term: '`update-source Loopback0` та `ebgp-multihop` проти `disable-connected-check`',
          detail:
            'IOS-XE позначає TCP-пакети BGP IP-адресою вихідного фізичного інтерфейсу, якщо не задано `neighbor <ip> update-source Loopback0` — це викликає відхилення OPEN/TCP сусідом при пірингу між loopback-інтерфейсами. Для eBGP IOS-XE вимагає одночасно безпосередньо підключеної підмережі ТА `TTL=1`. Застосовуйте `disable-connected-check` ЛИШЕ для прямо підключених eBGP-пірів по loopback (зберігаючи захист TTL=1), а `ebgp-multihop <hops>` — коли eBGP-маршрутизатори розділені проміжними L3-стрибками.'
        },
        {
          term: '`next-hop-self` і пастка `next-hop-self all` на Route Reflector',
          detail:
            'Оскільки BGP є міждоменним протоколом, прикордонний маршрутизатор при передачі eBGP-префікса в iBGP за замовчуванням залишає `NEXT_HOP` рівним зовнішньому інтерфейсу провайдера. Якщо внутрішні маршрутизатори iBGP не знають транзитну `/30` провайдера у своєму IGP, маршрут лишається недійсним (`inaccessible`). `neighbor <ibgp> next-hop-self` переписує `NEXT_HOP` на `Loopback0` прикордонного роутера для eBGP-маршрутів — але НЕ для віддзеркалених iBGP-маршрутів, якщо ви помилково не додасте `next-hop-self all`, який затягує транзит через Route Reflector.'
        },
        {
          term: 'Split-Horizon в iBGP та застаріла синхронізація (`no synchronization`)',
          detail:
            'Щоб уникати петель без внутрішнього `AS_PATH`, iBGP-маршрутизатор НІКОЛИ не передає маршрути, отримані від одного iBGP-сусіда, іншому iBGP-сусіду (що вимагає повної сітки або Route Reflectors). Застаріла `synchronization` вимагала наявності кожного транзитного iBGP-префікса також і в IGP перед пересиланням/анонсом; IOS-XE вимикає її (`no synchronization`), оскільки сучасні ядра використовують full-mesh iBGP, MPLS або оверлеї VXLAN.'
        }
      ],
      architectureDetails: [
        'Архітектура: будуйте iBGP-сесії виключно між адресами `/32` `Loopback0`, поширеними через компактний IGP (OSPF/IS-IS), задавайте `no bgp default ipv4-unicast` та явно вмикайте `update-source Loopback0` разом із `next-hop-self` на ASBR у бік внутрішніх сусідів.',
        'Пояснення для співбесіди: якщо кандидат каже, що «Active означає робочого сусіда», одразу виправте: стан `Active` у `show bgp summary` є станом збою, який означає активні повторні спроби TCP-зʼєднання на порт 179 без досягнення `OpenSent`; робочий стан `Established` відображає числовий лічильник префіксів (а не слово стану) у стовпці `State/PfxRcd`.',
        'Передумови та обмеження платформи: перед активацією BGP на Catalyst 9200/9300/9500 перевірте наявність ліцензії `Network Advantage` (`Essentials` блокує повний BGP на Cat9K, тоді як Catalyst 8300/ASR1K/IOS-XR підтримують повний BGP у маршрутних образах). На Catalyst 9300 з UADP уникайте редистрибуції WAN-таблиць BGP в IGP — тримайте IGP суворо для `/32` loopback та транзитних лінків.',
        'Попередження про операційний ризик: сліпе налаштування `ebgp-multihop 255` на прямому стику з ISP прибирає захист від підміни з TTL=1, а налаштування `neighbor <rr-client> next-hop-self all` на виділеному Route Reflector ламає симетричні шляхи даних, затягуючи весь транзитний трафік крізь керуючий вузол RR.',
        'Детермінований відкат: збережіть `show bgp all summary` і `show running-config | section router bgp`. Якщо зміна `update-source` або `next-hop-self` рве сесії чи створює чорні діри, поверніть попередній блок сусіда через `configure replace flash:pre-bgp.cfg force` або приберіть `all` із `next-hop-self` із подальшим `clear ip bgp <peer> soft out`.'
      ],
      cliTitles: [
        'Встановлення сесій IOS-XE ASBR: шаблони Loopback iBGP, прямого та багатокрокового eBGP',
        'Діагностика BGP FSM, перевірка TCP/179 та змодельований вивід CLI'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast summary` відокремлює справні сесії `Established` (отримано `48` та `12450` префіксів) від проблемного сусіда `203.0.113.25`, що застряг в `Active` із `MsgRcvd=0`, тоді як `show bgp ... neighbors` точно виявляє першопричину (`External BGP neighbor may be up to 3 hops away` / `TTL expired` або розбіжність `update-source`) на TCP-сокеті `10.255.0.1:49218 -> 203.0.113.25:179`.',
      comparisonTable: {
        title: 'Механіка сесій eBGP проти iBGP та поведінка Next-Hop',
        headers: ['Параметр', 'Прямий eBGP', 'Багатокроковий eBGP', 'Внутрішній iBGP'],
        rows: [
          ['Стандартний IP TTL', '1 (жорстка перевірка connected)', 'Налаштовується (`2–255`)', '255 (через шляхи IGP)'],
          ['Типова IP пірингу', 'Прямий P2P `/30` або `/31`', 'Loopback або віддалений VIP', '`Loopback0 /32` через IGP'],
          ['Перезапис `NEXT_HOP`', 'Завжди на власну IP', 'Переписується на `update-source`', 'Зберігається з eBGP, якщо не вказано `next-hop-self`'],
          ['Стандартна Admin Distance', '20', '20', '200'],
          ['Запобігання петлям', 'Відкидає власний ASN в `AS_PATH`', 'Відкидає власний ASN в `AS_PATH`', 'iBGP split-horizon (без ретрансляції iBGP-to-iBGP)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Два маршрутизатори вільно пінгують адреси `Loopback0` один одного, але `show bgp summary` лишається в `Active` або `Idle` для iBGP-пірингу',
          causes: [
            'Одна зі сторін пропустила `neighbor <peer> update-source Loopback0`, тож її TCP SYN виходить із IP фізичного інтерфейсу, який віддалений бік відхиляє через невідповідність команді `neighbor`.',
            'ACL, політика CoPP або транзитний міжмережевий екран блокує `TCP/179` в одному напрямку.'
          ],
          resolution: [
            'Перевірте `show tcp brief all | include 179`, обмежений `debug ip tcp transactions` або `show access-lists` для звірки вихідної та цільової IP.',
            'Симетрично додайте `neighbor <ip> update-source Loopback0` з обох боків і дозвольте двонапрямний `TCP/179` в інтерфейсних ACL.'
          ]
        },
        {
          symptom:
            'Віддалений внутрішній маршрутизатор отримує зовнішній префікс через iBGP (`show bgp` показує його без `>`), а транзитний трафік тихо зникає',
          causes: [
            'ASBR анонсував eBGP-маршрут в iBGP без `next-hop-self` і без внесення транзитної `/30` провайдера до OSPF/IS-IS, залишивши `NEXT_HOP` у стані `inaccessible`.'
          ],
          resolution: [
            'Перевірте у `show bgp ipv4 unicast <prefix>`, чи стоїть позначка `(inaccessible)` поруч із зовнішнім `NEXT_HOP`.',
            'Налаштуйте `neighbor <ibgp-peer> next-hop-self` (без `all` на RR) на ASBR замість зливання зовнішніх підмереж `/30` провайдера у внутрішній IGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому IOS-XE розмежовує `neighbor x.x.x.x disable-connected-check` і `neighbor x.x.x.x ebgp-multihop 2` при пірингу eBGP між прямо підключеними loopback-адресами?',
          a: '`ebgp-multihop 2` підвищує вихідний IP TTL до 2 та вимикає перевірку прямої підмережі, дозволяючи пакетам проходити крізь інший маршрутизатор. `disable-connected-check` вимикає ЛИШЕ перевірку прямої підмережі, зберігаючи `TTL=1`, тож два суміжні маршрутизатори можуть будувати сесію через `Loopback0` без відкриття вразливості для багатокрокового спуфінгу.',
          difficulty: 'Principal'
        },
        {
          q: 'У `show bgp summary` один сусід показує `Connect`, а інший одночасно — `Active`. Що відбувається на рівні TCP?',
          a: 'Обидва стани означають, що порт TCP 179 ще не перейшов у `ESTABLISHED`. `Connect` свідчить, що роутер ініціював TCP SYN і чекає SYN-ACK у межах `ConnectRetry`; коли таймер спливає або TCP завершується збоєм (RST/тайм-аут), автомат переходить в `Active`, слухаючи вхідний SYN та очікуючи повторної спроби вихідного TCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви налаштовуєте `neighbor 10.255.0.10 next-hop-self` на Route Reflector, для яких маршрутів насправді переписується next-hop і чому додавання `all` зазвичай є катастрофічним?',
          a: 'Стандартний `next-hop-self` переписує `NEXT_HOP` ЛИШЕ для маршрутів, вивчених через eBGP — маршрути, віддзеркалені від клієнтів iBGP, лишаються незмінними. Додавання `all` змушує RR підміняти `NEXT_HOP` на власну IP навіть для віддзеркалених iBGP-маршрутів, притягуючи весь клієнтський/WAN-трафік площини даних безпосередньо крізь Route Reflector.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco IOS/IOS-XE вимкнула `bgp synchronization` за замовчуванням і в якій рідкісній застарілій топології її вимкнення все ж створило б чорну діру пересилання?',
          a: 'Синхронізація забороняла AS анонсувати iBGP-маршрут назовні, доки IGP не вивчить той самий префікс, запобігаючи чорним дірам через не-BGP маршрутизатори в ядрі. Сучасні ядра будують повну сітку iBGP, RR або MPLS/VXLAN-тунелі, тому `no synchronization` є стандартом; якщо ж неінкапсульовані маршрутизатори без BGP стоять посеред транзитного ядра, вимкнення sync змусить їх відкидати пакети до BGP-адрес, відсутніх у IGP RIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налагодження Loopback iBGP, прямого eBGP із TTL=1 та розвʼязання `next-hop-self`',
        objectives: [
          'Діагностувати застряглу сесію iBGP у стані `Active` через відсутній `update-source Loopback0` за допомогою `show tcp brief`.',
          'Побачити недосяжний eBGP next-hop (`inaccessible`) у `show bgp` та виправити його через `next-hop-self`.'
        ],
        steps: [
          'Підніміть два маршрутизатори (`R1`, `R2`) з OSPF для `Loopback0` та eBGP-сусідом `ISP1`, підключеним лише до `R1`.',
          'Налаштуйте iBGP між `R1` і `R2`, навмисно пропустивши `update-source Loopback0` на `R2`; перевірте стан `Active` та виконайте `show tcp brief all | include 179`.',
          'Додайте `update-source Loopback0` на `R2`, зафіксуйте позначку `(inaccessible)` біля префікса `ISP1` на `R2`, а потім увімкніть `next-hop-self` на `R1`, щоб маршрут установився в RIB/CEF на `R2`.'
        ]
      }
    },
    {
      title: 'BGP FSM, zestawianie sesji TCP, ebgp-multihop, update-source, next-hop-self i reguły synchronizacji',
      designBrief:
        'Opanuj 6-stanowy automat BGP FSM na TCP/179, eliminację wyścigu active/passive przez connection-mode, różnicę między ebgp-multihop a disable-connected-check, wiązanie update-source Loopback0, next-hop-self (w tym pułapkę słowa kluczowego all na Route Reflectorach) oraz historyczną synchronizację BGP.',
      overview:
        'W przeciwieństwie do OSPF czy IS-IS wykrywających sąsiadów pakietami multicast w warstwie łącza, BGP działa na unicastowym porcie TCP 179 i wymaga deterministycznej osiągalności, dopasowania adresu źródłowego oraz kontroli TTL/connected jeszcze przed wymianą komunikatu OPEN. Brak zrozumienia przyczyn przełączania sąsiada między Connect i Active, domyślnego TTL=1 dla eBGP czy zachowywania pierwotnego eBGP next-hop w iBGP prowadzi do trwałych przestojów sesji i cichych czarnych dziur przekazywania na styku WAN oraz Route Reflectorach.',
      keyConcepts: [
        {
          term: '6-stanowy automat BGP FSM (Idle → Connect → Active → OpenSent → OpenConfirm → Established)',
          detail:
            'W stanie `Idle` BGP alokuje zasoby i blokuje przychodzące TCP/179 bez trybu pasywnego; w `Connect` czeka na zakończenie wychodzącego uzgadniania TCP 3-way handshake; w razie niepowodzenia timer `ConnectRetry` cofa sesję do `Active`, nasłuchując i ponawiając próby. Po zestawieniu TCP stan `OpenSent` wysyła BGP OPEN (ASN, Hold Time, BGP Identifier, Capabilities), `OpenConfirm` czeka na KEEPALIVE, a `Established` przesyła UPDATE. Uzgodniony Hold Time to `min(local, peer)` (domyślnie `60s/180s` w IOS-XE lub `0` dla wyłączenia).'
        },
        {
          term: 'Kolizja gniazd TCP i `neighbor ... transport connection-mode passive`',
          detail:
            'Równoczesne otwarcie TCP/179 przez obu peerów wywołuje procedurę rozstrzygania podwójnego SYN, w której router z wyższym BGP Router-ID utrzymuje swoje gniazdo, a niższy RID zamyka jedno połączenie. Na hubach lub przez zapory sieciowe ustawienie `transport connection-mode passive` po stronie huba zapewnia deterministyczną inicjację TCP ze strony oddziału.'
        },
        {
          term: '`update-source Loopback0` oraz `ebgp-multihop` vs `disable-connected-check`',
          detail:
            'IOS-XE oznacza pakiety TCP BGP adresem wychodzącego interfejsu fizycznego, dopóki nie skonfigurujesz `neighbor <ip> update-source Loopback0` — co powoduje odrzucanie OPEN/TCP przez sąsiada przy zestawianiu sesji między interfejsami loopback. Dla eBGP IOS-XE wymusza zarówno bezpośrednio podłączoną podsieć, JAK I `TTL=1`. Używaj `disable-connected-check` WYŁĄCZNIE dla bezpośrednio połączonych sesji eBGP po loopbacku (zachowując ochronę TTL=1), a `ebgp-multihop <hops>`, gdy między speakerami eBGP stoją pośrednie skoki L3.'
        },
        {
          term: '`next-hop-self` i pułapka `next-hop-self all` na Route Reflectorze',
          detail:
            'Ponieważ BGP jest protokołem międzyautonomicznym, router brzegowy ogłaszający prefiks eBGP do iBGP domyślnie zostawia `NEXT_HOP` ustawiony na zewnętrzny adres operatora. Jeśli wewnętrzne routery iBGP nie mają tranzytowej podsieci `/30` ISP w swoim IGP, trasa pozostaje nieosiągalna (`inaccessible`). `neighbor <ibgp> next-hop-self` nadpisuje `NEXT_HOP` adresem `Loopback0` routera brzegowego dla tras eBGP — lecz NIE dla tras odbitych z iBGP, dopóki błędnie nie dopiszesz `next-hop-self all`, co wciąga cały ruch tranzytowy przez Route Reflector.'
        },
        {
          term: 'Split-Horizon w iBGP i historyczna synchronizacja (`no synchronization`)',
          detail:
            'Aby uniknąć pętli bez wewnętrznego `AS_PATH`, router iBGP NIGDY nie rozgłasza tras poznanych od jednego sąsiada iBGP do kolejnego sąsiada iBGP (wymagając pełnej siatki lub Route Reflectorów). Historyczna `synchronization` wymagała istnienia każdego prefiksu tranzytowego iBGP również w IGP przed dalszym ogłoszeniem; IOS-XE wyłącza ją (`no synchronization`), bo współczesne rdzenie wykorzystują full-mesh iBGP, MPLS lub nakładki VXLAN.'
        }
      ],
      architectureDetails: [
        'Architektura: zestawiaj sesje iBGP wyłącznie między adresami `/32` `Loopback0` rozgłaszanymi w lekkim IGP (OSPF/IS-IS), włączaj `no bgp default ipv4-unicast` oraz jawnie stosuj `update-source Loopback0` i `next-hop-self` na routerach ASBR w stronę peerów wewnętrznych.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: gdy kandydat twierdzi, że „Active oznacza działającego sąsiada”, od razu sprostuj: stan `Active` w `show bgp summary` jest stanem awarii oznaczającym ciągłe próby nawiązania połączenia TCP na porcie 179 bez dojścia do `OpenSent`; działający stan `Established` pokazuje liczbę otrzymanych prefiksów (a nie nazwę stanu) w kolumnie `State/PfxRcd`.',
        'Warunki wstępne i ograniczenia platformy: przed uruchomieniem BGP na Catalyst 9200/9300/9500 zweryfikuj licencję `Network Advantage` (`Essentials` blokuje pełny BGP na Cat9K, podczas gdy Catalyst 8300/ASR1K/IOS-XR obsługują pełny BGP w obrazach routingowych). Na Catalyst 9300 z UADP unikaj redystrybucji tablic BGP z WAN do IGP — utrzymuj IGP wyłącznie dla pętli `/32` i łączy tranzytowych.',
        'Ostrzeżenie o ryzyku operacyjnym: bezrefleksyjne dodanie `ebgp-multihop 255` na bezpośrednim styku z ISP usuwa ochronę antyspoofingową TTL=1, a wpisanie `neighbor <rr-client> next-hop-self all` na dedykowanym Route Reflectorze psuje symetrię ścieżek danych, wciągając cały ruch tranzytowy przez węzeł płaszczyzny sterowania RR.',
        'Deterministyczny rollback: przed zmianą zapisz `show bgp all summary` i `show running-config | section router bgp`. Jeśli edycja `update-source` lub `next-hop-self` zerwie sesje albo wywoła czarną dziurę, przywróć poprzednią sekcję sąsiada przez `configure replace flash:pre-bgp.cfg force` lub usuń `all` z `next-hop-self` i wykonaj `clear ip bgp <peer> soft out`.'
      ],
      cliTitles: [
        'Konfiguracja sesji IOS-XE ASBR: szablony Loopback iBGP, bezpośredniego oraz wieloskokowego eBGP',
        'Diagnostyka BGP FSM, inspekcja TCP/179 i symulowany wynik CLI'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast summary` odróżnia sprawne sesje `Established` (`48` i `12450` odebranych prefiksów) od niesprawnego sąsiada `203.0.113.25` tkwiącego w `Active` z `MsgRcvd=0`, a `show bgp ... neighbors` precyzyjnie wskazuje przyczynę (`External BGP neighbor may be up to 3 hops away` / `TTL expired` lub rozbieżność `update-source`) na gnieździe `10.255.0.1:49218 -> 203.0.113.25:179`.',
      comparisonTable: {
        title: 'Porównanie mechaniki sesji eBGP vs iBGP i zachowania Next-Hop',
        headers: ['Parametr', 'Bezpośredni eBGP', 'Wieloskokowy eBGP', 'Wewnętrzny iBGP'],
        rows: [
          ['Domyślny IP TTL', '1 (ścisła kontrola connected)', 'Konfigurowany (`2–255`)', '255 (przez ścieżki IGP)'],
          ['Typowy adres peeringu', 'Bezpośrednie P2P `/30` lub `/31`', 'Loopback lub zdalny VIP', '`Loopback0 /32` przez IGP'],
          ['Nadpisanie `NEXT_HOP`', 'Zawsze na własny IP', 'Nadpisywany na `update-source`', 'Zachowany z eBGP bez `next-hop-self`'],
          ['Domyślny Admin Distance', '20', '20', '200'],
          ['Ochrona przed pętlami', 'Odrzuca własny ASN w `AS_PATH`', 'Odrzuca własny ASN w `AS_PATH`', 'iBGP split-horizon (brak przekazywania iBGP-do-iBGP)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dwa routery bez problemu pingują swoje adresy `Loopback0`, lecz `show bgp summary` stale pokazuje `Active` lub `Idle` dla sesji iBGP',
          causes: [
            'Jedna ze stron pominęła `neighbor <peer> update-source Loopback0`, więc jej TCP SYN wychodzi z IP interfejsu fizycznego, co zdalny router odrzuca z powodu niezgodności z konfiguracją `neighbor`.',
            'Lista ACL, polityka CoPP lub zapora tranzytowa blokuje `TCP/179` w jednym kierunku.'
          ],
          resolution: [
            'Sprawdź `show tcp brief all | include 179`, ograniczony `debug ip tcp transactions` lub `show access-lists`, aby zweryfikować zgodność adresów źródłowych i docelowych.',
            'Dodaj symetrycznie `neighbor <ip> update-source Loopback0` po obu stronach i przepuść dwukierunkowy ruch `TCP/179` na listach ACL.'
          ]
        },
        {
          symptom:
            'Zdalny router wewnętrzny odbiera prefiks zewnętrzny przez iBGP (`show bgp` pokazuje go bez `>`), a ruch tranzytowy znika bez śladu',
          causes: [
            'Router ASBR rozgłosił trasę eBGP do iBGP bez `next-hop-self` i bez dodania tranzytowej podsieci `/30` operatora do OSPF/IS-IS, przez co `NEXT_HOP` pozostaje `inaccessible`.'
          ],
          resolution: [
            'Zweryfikuj w `show bgp ipv4 unicast <prefix>`, czy obok zewnętrznego adresu `NEXT_HOP` widnieje `(inaccessible)`.',
            'Skonfiguruj `neighbor <ibgp-peer> next-hop-self` (bez `all` na RR) na routerach ASBR zamiast wstrzykiwania zewnętrznych podsieci `/30` ISP do wewnętrznego IGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego IOS-XE rozróżnia `neighbor x.x.x.x disable-connected-check` od `neighbor x.x.x.x ebgp-multihop 2` przy zestawianiu eBGP na bezpośrednio podłączonych interfejsach loopback?',
          a: '`ebgp-multihop 2` podnosi wychodzący IP TTL do 2 i wyłącza kontrolę bezpośredniej podsieci, pozwalając pakietom przejść przez kolejny router. `disable-connected-check` omija WYŁĄCZNIE kontrolę bezpośredniej podsieci przy zachowaniu `TTL=1`, dzięki czemu dwa sąsiadujące routery mogą zestawić sesję po `Loopback0` bez otwierania się na wieloskokowy spoofing.',
          difficulty: 'Principal'
        },
        {
          q: 'W `show bgp summary` jeden sąsiad pokazuje `Connect`, a drugi jednocześnie `Active`. Co dzieje się w warstwie TCP?',
          a: 'Oba stany oznaczają, że gniazdo TCP na porcie 179 nie osiągnęło `ESTABLISHED`. `Connect` oznacza, że router wysłał TCP SYN i czeka na SYN-ACK przed upływem `ConnectRetry`; gdy ten licznik wygaśnie lub TCP zawiedzie (RST/timeout), stan przechodzi do `Active`, nasłuchując przychodzącego SYN w oczekiwaniu na kolejną próbę połączenia wychodzącego.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy konfigurujesz `neighbor 10.255.0.10 next-hop-self` na Route Reflectorze, które trasy faktycznie mają zmieniany next-hop i dlaczego dopisanie `all` bywa katastrofalne?',
          a: 'Standardowy `next-hop-self` nadpisuje `NEXT_HOP` WYŁĄCZNIE dla tras poznanych przez eBGP — trasy odbite od klientów iBGP pozostają nienaruszone. Dopisanie `all` wymusza na RR zmianę `NEXT_HOP` również na odbitych trasach iBGP na jego własny adres IP, przeciągając cały ruch płaszczyzny danych bezpośrednio przez Route Reflector.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco IOS/IOS-XE wyłączyło domyślnie `bgp synchronization` i w jakiej rzadkiej historycznej topologii jej wyłączenie powodowałoby czarną dziurę?',
          a: 'Synchronizacja blokowała rozgłaszanie trasy iBGP na zewnątrz AS, dopóki IGP również nie poznał tego prefiksu, chroniąc przed czarnymi dziurami w rdzeniach zawierających routery bez BGP. Dzisiejsze rdzenie działają jako full-mesh iBGP, RR lub nakładki MPLS/VXLAN, więc `no synchronization` jest standardem; jeśli jednak w środku trasy tranzytowej stoją nieenkapsulowane routery bez BGP, wyłączenie sync sprawi, że odrzucą one ruch dla prefiksów nieznanych ich tablicom IGP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka Loopback iBGP, bezpośredniego eBGP TTL=1 oraz rozwiązywania `next-hop-self`',
        objectives: [
          'Zdiagnozować zablokowaną w stanie `Active` sesję iBGP z powodu braku `update-source Loopback0` za pomocą `show tcp brief`.',
          'Zaobserwować nieosiągalny next-hop eBGP (`inaccessible`) w `show bgp` i naprawić go poleceniem `next-hop-self`.'
        ],
        steps: [
          'Zestaw dwa routery (`R1`, `R2`) z OSPF dla `Loopback0` i peerem eBGP `ISP1` podłączonym tylko do `R1`.',
          'Skonfiguruj iBGP między `R1` i `R2`, celowo pomijając `update-source Loopback0` na `R2`; potwierdź stan `Active` i zbadaj `show tcp brief all | include 179`.',
          'Dodaj `update-source Loopback0` na `R2`, zaobserwuj prefiks `ISP1` oznaczony jako `(inaccessible)` na `R2`, a następnie włącz `next-hop-self` na `R1`, aby trasa trafiła do RIB/CEF routera `R2`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. rt-bgp-13-step-bestpath
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-13-step-bestpath',
    {
      title: '13-кроковий вибір найкращого шляху BGP: Weight, LP, AS-Path, Origin, MED та приховані передумови',
      designBrief:
        'Опануйте вхідні умови допуску в Cisco IOS-XE BGP (досяжність NHT, валідація RPKI ROV, перевірка петлі AS, suppress-inactive) та всі 13 детермінованих критеріїв вибору найкращого шляху від Weight до найменшої IP сусіда.',
      overview:
        'Перш ніж Cisco IOS-XE взагалі порівняє Weight або Local Preference, шлях BGP повинен пройти жорсткі ворота допуску — насамперед перевірку досяжності Next-Hop Tracking (NHT) у RIB, відсутність петлі AS і валідність походження RPKI. Коли кілька дійсних кандидатів потрапляють до процесу відбору, IOS-XE послідовно проходить 13 кроків ієрархії, де тонкі типові правила — як-от перевага найстарішого eBGP-шляху над `compare-routerid` або пріоритет `Origin` (`i < e < ?`) — нерідко суперечать інтуїції інженера.',
      keyConcepts: [
        {
          term: 'Крок 0 — передумови допуску (ще до перевірки Weight)',
          detail:
            'Шлях узагалі виключається з конкурсу best-path, якщо: (1) `NEXT_HOP` недосяжний у RIB (динамічно відстежується через `bgp nexthop trigger` / NHT); (2) власний ASN є в `AS_PATH` (без `allowas-in`); (3) префікс має статус RPKI `Invalid` (якщо не задано `bgp bestpath prefix-validate allow-invalid`); (4) увімкнена застаріла `synchronization` без збігу в IGP; або (5) `bgp suppress-inactive` приховує маршрути, які програли статиці/IGP з нижчим AD.'
        },
        {
          term: 'Кроки 1–4: Weight → Local-Preference → Локальне походження → AIGP',
          detail:
            '1) Найвищий локальний для роутера Cisco `Weight` (ніколи не покидає маршрутизатор; `32768` для локальних, `0` для вивчених); 2) Найвищий `LOCAL_PREF` (вибір виходу в масштабі всієї AS, типово `100`); 3) Локальне походження через `network` / `redistribute` / `aggregate-address` (`network`/`redistribute` перемагає `aggregate-address`, якщо обидва існують локально); 4) Найменша метрика `AIGP` (коли увімкнена).'
        },
        {
          term: 'Кроки 5–8: Найкоротший AS-Path → Origin → MED → eBGP проти iBGP',
          detail:
            '5) Найкоротший `AS_PATH` (ігноруються сегменти `AS_CONFED_*`, `AS_SET` рахується як довжина `1`; пропускається лише при `bgp bestpath as-path ignore`); 6) Найнижчий код `Origin` (`IGP i < EGP e < Incomplete ?`); 7) Найнижчий `MED` (типово порівнюється лише серед шляхів із тієї самої сусідньої AS); 8) `eBGP` перемагає `iBGP` (confederation-eBGP на цьому кроці вважається як iBGP).'
        },
        {
          term: 'Кроки 9–13: Вартість IGP (Hot-Potato) → Найстаріший шлях → RID → Cluster → IP сусіда',
          detail:
            '9) Найменша метрика IGP до `NEXT_HOP` (вихід hot-potato); 10) Якщо обидва шляхи зовнішні (`eBGP`) і `bgp bestpath compare-routerid` вимкнений, зберігається **найстаріший** активний шлях для запобігання коливанням; 11) Найнижчий BGP `Router-ID` (або `ORIGINATOR_ID`, якщо маршрут віддзеркалений); 12) Найкоротший список `CLUSTER_LIST`; 13) Найменша IP-адреса сусіда.'
        },
        {
          term: 'Next-Hop Tracking (NHT) та захист `bgp maxas-limit`',
          detail:
            'IOS-XE типово вмикає подієвий BGP NHT (`bgp nexthop trigger delay 5`), оновлюючи BGP за секунди після зміни в IGP замість очікування 60-секундного сканера BGP. Тим часом `bgp maxas-limit 75` відкидає пошкоджені оновлення з Інтернету з патологічно довгими AS-Path (`>75` стрибків), перш ніж вони вичерпають памʼять IOSd чи покажчики FIB.'
        }
      ],
      architectureDetails: [
        'Архітектура: стандартизуйте керування вихідним трафіком підприємства на Кроці 2 (`LOCAL_PREF`) на рівні ASBR і залишайте Крок 1 (`Weight`) лише для суворо локальних перевизначень на одному маршрутизаторі (наприклад, під час міграції пари WAN active/standby), адже Weight ніколи не поширюється через iBGP.',
        'Пояснення для співбесіди: коли два шляхи мають однакові параметри аж до Кроку 8 (`eBGP` проти `iBGP`) і обидва є `eBGP`, IOS-XE НЕ переходить одразу до найнижчого Router-ID — Крок 10 обирає **найстаріший** шлях, щоб запобігти флапам! Лише увімкнення `bgp bestpath compare-routerid` змушує робити детермінований вибір за найменшим RID.',
        'Передумови та обмеження платформи: на Catalyst 9300/9500 (UADP) та Catalyst 8300/ASR1K (QFP) команда `show ip bgp <prefix>` завжди показує `best` (`>`) або точну причину програшу (наприклад, `not best reason: Router ID`, `MED` або `IGP metric`). Ніколи не застосовуйте `bgp bestpath as-path ignore` на публічних інтернет-маршрутизаторах — це дає змогу довшим AS-шляхам утворювати петлі чи спотворювати транзит.',
        'Попередження про операційний ризик: використання `redistribute` (`Origin ?`) на одному прикордонному маршрутизаторі та `network` (`Origin i`) на другому для ідентичного внутрішнього префікса створює приховану асиметрію на Кроці 6 щоразу, коли довжини AS-Path збігаються — часто залишаючи один ЦОД несподівано без трафіку.',
        'Детермінований відкат: експортуйте `show bgp ipv4 unicast <critical-prefixes>` перед налаштуванням Weight, Local-Pref або опцій `bgp bestpath`. Повертайте небажані зсуви маршрутів через зміну послідовностей `route-map` і мʼякий `clear ip bgp * soft in` без розриву TCP-сесій.'
      ],
      cliTitles: [
        'Налаштування best-path в IOS-XE: затримка NHT, детермінований compare-RID та межа Max-AS',
        'Перевірка причин програшу (`not best reason`) та змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 203.0.113.0/24` доводить, що Шлях #3 (`localpref 250`) програв ще на Кроці 0 через `(inaccessible)` next-hop `192.0.2.9` у IGP RIB, що дозволило Шляху #2 (`localpref 200`, `external`) чисто перемогти Шлях #1 (`localpref 150`, `internal`) на Кроці 2 й стати `best`.',
      comparisonTable: {
        title: '13-крокова ієрархія рішень Cisco IOS-XE BGP (після перевірок NHT/петлі на Кроці 0)',
        headers: ['Крок', 'Атрибут / Критерій вибору', 'Умова перемоги', 'Область дії / Застереження'],
        rows: [
          ['1', 'Weight', 'Найвищий (`0–65535`)', 'Лише локально на роутері; не анонсується'],
          ['2', 'LOCAL_PREF', 'Найвищий (типово `100`)', 'У межах AS через iBGP; знімається на eBGP'],
          ['3', 'Локально згенерований', 'Локальний `0.0.0.0` NH перемагає вивчені', '`network`/`redistribute` бʼє локальний `aggregate`'],
          ['4–6', 'AIGP → AS_PATH → Origin', 'Найменший AIGP → Найкоротший AS → `i < e < ?`', '`AS_SET` рахується як `1`; confed ігнорується'],
          ['7–8', 'MED → eBGP проти iBGP', 'Найменший MED → `eBGP` бʼє `iBGP`', 'MED типово порівнюється лише в межах однієї AS'],
          ['9–13', 'Вартість IGP → Вік → RID → Cluster → IP', 'Найменший IGP → Найстаріший eBGP → Найменший ID/Довж./IP', 'Крок 10 пропускається при `compare-routerid`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Інженер задав `local-preference 300` на резервному прикордонному маршрутизаторі `EDGE-2`, проте `CORE-1` усе одно обирає `EDGE-1` (`local-preference 200`)',
          causes: [
            'Маршрут від `EDGE-2` має статус next-hop `(inaccessible)` на `CORE-1` (відсутній `next-hop-self` або збій IGP), через що він відсіюється на Кроці 0 ще до оцінки Local Preference.',
            'Альтернативно, на `CORE-1` локально заданий `Weight` (`weight 500`) у бік `EDGE-1`, який перемагає на Кроці 1.'
          ],
          resolution: [
            'Виконайте `show bgp ipv4 unicast <prefix>` на `CORE-1` і перевірте всі шляхи-кандидати на наявність `(inaccessible)`, `Weight` і `localpref`.',
            'Налаштуйте `next-hop-self` на `EDGE-2` або приберіть небажані локальні значення `Weight`, щоб вибір визначався Кроком 2 (`LOCAL_PREF`).'
          ]
        },
        {
          symptom:
            'Два резервні прикордонні роутери непередбачувано перекидають основний трафік туди-сюди після коротких збоїв ISP, коли довжини AS-Path рівні',
          causes: [
            'Обидва шляхи збігаються до Кроку 9, а Крок 10 (`найстаріший eBGP-шлях`) фіксує той сеанс, який відновився раніше, замість детермінованого вибору роутера.'
          ],
          resolution: [
            'Чітко розведіть основний і резервний вихід на Кроці 2 (`LOCAL_PREF`) або ввімкніть `bgp bestpath compare-routerid`, якщо детермінований вибір за найменшим RID важливіший за збереження найстарішої сесії.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому кандидатський шлях BGP із `Weight 5000` і `Local-Preference 400` усе одно може програти шляху з `Weight 0` та `Local-Preference 100`?',
          a: 'Weight і Local-Preference перевіряються лише тоді, коли шлях пройшов ворота допуску Кроку 0. Якщо шлях із `Weight 5000` має `inaccessible` `NEXT_HOP` у RIB, позначений RPKI `Invalid` або провалює перевірку петлі AS, BGP відсторонює його ще до Кроку 1.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає операційна різниця між Кроком 10 (найстаріший eBGP-шлях) та Кроком 11 (найменший Router-ID) і коли варто вмикати `bgp bestpath compare-routerid`?',
          a: 'За замовчуванням в IOS-XE, якщо два eBGP-шляхи рівні до Кроку 9, Крок 10 утримує **найстарішу** встановлену сесію, щоб відновлення флапаючого сусіда не викликало зайвого перемикання. Увімкнення `bgp bestpath compare-routerid` пропускає пріоритет віку й жорстко обирає найменший BGP Router-ID — це корисно, коли передбачуване призначення активного виходу важливіше за стримування перемикань.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Крок 3 обробляє префікс, що одночасно присутній на одному роутері через `redistribute static` та локальний `aggregate-address 10.20.0.0 255.255.0.0 summary-only`?',
          a: 'На Кроці 3 (локальне походження) IOS-XE присвоює локальним шляхам `Weight 32768`, а далі віддає перевагу шляхам із `network` або `redistribute` над локально синтезованими шляхами `aggregate-address`, якщо вони описують абсолютно той самий префікс.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому змішування команд `network` на Edge-A та `redistribute connected` на Edge-B спричиняє несподіваний перекіс на одного ISP, навіть якщо ви не змінювали Weight, LP чи AS-Path?',
          a: '`network` встановлює `Origin = IGP (i)`, тоді як `redistribute` типово ставить `Origin = Incomplete (?)`. На Кроці 6 `i` суворо перемагає `?`, тому Edge-A виграє 100% рівних сценаріїв, якщо явно не нормалізувати `set origin igp` у маршрутних картах.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Доведення недоступності на Кроці 0, пріоритету Origin і вибору найстарішого шляху',
        objectives: [
          'Перевірити дискваліфікацію NHT на Кроці 0 проти домінування `LOCAL_PREF` на Кроці 2.',
          'Спостерігати у `show bgp` спрацювання Кроку 6 (`i` проти `?`) та Кроку 10 (`найстаріший` проти `compare-routerid`).'
        ],
        steps: [
          'Анонсуйте `203.0.113.0/24` через `network` (`Origin i`) з `R1` та через `redistribute static` (`Origin ?`) з `R2` з однаковими LP та AS-Path; переконайтеся, що на `R3` перемагає `R1` на Кроці 6.',
          'Вирівняйте обидва до `Origin i`, коротко скиньте `R1` і поверніть назад, щоб `R2` став старішим; підтвердьте, що `R2` утримує `best` завдяки Кроку 10.',
          'Увімкніть `bgp bestpath compare-routerid` на `R3` і зафіксуйте миттєвий детермінований перехід на сусіда з меншим Router-ID.'
        ]
      }
    },
    {
      title: '13-etapowy wybór najlepszej ścieżki BGP: Weight, LP, AS-Path, Origin, MED i ukryte warunki wstępne',
      designBrief:
        'Opanuj bramy kwalifikacji wstępnej w Cisco IOS-XE BGP (osiągalność NHT, walidacja RPKI ROV, brak pętli AS, suppress-inactive) oraz wszystkie 13 deterministycznych kroków wyboru najlepszej ścieżki od Weight do najniższego IP sąsiada.',
      overview:
        'Zanim Cisco IOS-XE w ogóle porówna Weight lub Local Preference, ścieżka BGP musi przejść surowe warunki dopuszczalności — przede wszystkim osiągalność Next-Hop Tracking (NHT) w tablicy RIB, brak pętli AS oraz ważność pochodzenia RPKI. Gdy kilku prawidłowych kandydatów wejdzie do procesu wyboru, IOS-XE przechodzi przez ścisłą 13-stopniową hierarchię, w której subtelne ustawienia domyślne — takie jak starszeństwo trasy eBGP ponad `compare-routerid` czy kolejność `Origin` (`i < e < ?`) — często zaskakują inżynierów.',
      keyConcepts: [
        {
          term: 'Krok 0 — warunki wstępne (jeszcze przed sprawdzeniem Weight)',
          detail:
            'Ścieżka jest całkowicie wykluczona z rywalizacji o best-path, jeśli: (1) `NEXT_HOP` jest nieosiągalny w RIB (dynamicznie monitorowane przez `bgp nexthop trigger` / NHT); (2) własny ASN występuje w `AS_PATH` (bez `allowas-in`); (3) prefiks ma status RPKI `Invalid` (o ile nie włączono `bgp bestpath prefix-validate allow-invalid`); (4) włączona jest historyczna `synchronization` bez wpisu w IGP; lub (5) `bgp suppress-inactive` ukrywa trasy przegrywające z trasą statyczną/IGP o niższym AD.'
        },
        {
          term: 'Kroki 1–4: Weight → Local-Preference → Lokalna generacja → AIGP',
          detail:
            '1) Najwyższy lokalny dla routera Cisco `Weight` (nigdy nie opuszcza urządzenia; `32768` dla tras lokalnych, `0` dla poznanych); 2) Najwyższy `LOCAL_PREF` (wybór wyjścia w skali całego AS, domyślnie `100`); 3) Lokalnie wygenerowana przez `network` / `redistribute` / `aggregate-address` (`network`/`redistribute` wygrywa z `aggregate-address`, jeśli obie istnieją lokalnie); 4) Najniższa metryka `AIGP` (gdy włączona).'
        },
        {
          term: 'Kroki 5–8: Najkrótszy AS-Path → Origin → MED → eBGP ponad iBGP',
          detail:
            '5) Najkrótszy `AS_PATH` (segmenty `AS_CONFED_*` są pomijane, `AS_SET` liczy się jako długość `1`; pomijane tylko przy `bgp bestpath as-path ignore`); 6) Najniższy kod `Origin` (`IGP i < EGP e < Incomplete ?`); 7) Najniższy `MED` (domyślnie porównywany wyłącznie między ścieżkami z tego samego sąsiedniego AS); 8) `eBGP` wygrywa z `iBGP` (confederation-eBGP traktowane jest tutaj jak iBGP).'
        },
        {
          term: 'Kroki 9–13: Koszt IGP (Hot-Potato) → Najstarsza ścieżka → RID → Cluster → IP sąsiada',
          detail:
            '9) Najniższa metryka IGP do `NEXT_HOP` (wyjście hot-potato); 10) Jeśli obie ścieżki są zewnętrzne (`eBGP`) i `bgp bestpath compare-routerid` jest wyłączone, wygrywa **najstarsza** stabilna ścieżka, by ograniczać flapy; 11) Najniższy BGP `Router-ID` (lub `ORIGINATOR_ID` przy trasach odbitych); 12) Najkrótsza lista `CLUSTER_LIST`; 13) Najniższy adres IP sąsiada.'
        },
        {
          term: 'Next-Hop Tracking (NHT) i zabezpieczenie `bgp maxas-limit`',
          detail:
            'IOS-XE domyślnie włącza zdarzeniowy BGP NHT (`bgp nexthop trigger delay 5`), aktualizując BGP w kilka sekund po zmianie IGP zamiast oczekiwania na 60-sekundowy skaner BGP. Z kolei `bgp maxas-limit 75` odrzuca uszkodzone aktualizacje z Internetu o patologicznie długich ścieżkach AS (`>75` skoków), zanim wyczerpią pamięć IOSd lub wskaźniki FIB.'
        }
      ],
      architectureDetails: [
        'Architektura: standaryzuj sterowanie ruchem wychodzącym przedsiębiorstwa na Kroku 2 (`LOCAL_PREF`) na routerach ASBR, a Krok 1 (`Weight`) zostaw wyłącznie dla ściśle lokalnych nadpisań na pojedynczym urządzeniu (np. podczas migracji pary WAN active/standby), bo Weight nigdy nie jest rozgłaszany w iBGP.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: gdy dwie ścieżki remisują aż do Kroku 8 (`eBGP` vs `iBGP`) i obie są `eBGP`, IOS-XE NIE przechodzi od razu do najniższego Router-ID — Krok 10 wybiera **najstarszą** ścieżkę, aby zapobiegać niestabilności! Dopiero włączenie `bgp bestpath compare-routerid` wymusza deterministyczny wybór najniższego RID.',
        'Warunki wstępne i ograniczenia platformy: na Catalyst 9300/9500 (UADP) oraz Catalyst 8300/ASR1K (QFP) `show ip bgp <prefix>` zawsze pokazuje `best` (`>`) lub dokładny powód odrzucenia (np. `not best reason: Router ID`, `MED` lub `IGP metric`). Nigdy nie włączaj `bgp bestpath as-path ignore` na publicznych routerach brzegowych — pozwala to dłuższym ścieżkom AS tworzyć pętle lub zniekształcać tranzyt.',
        'Ostrzeżenie o ryzyku operacyjnym: używanie `redistribute` (`Origin ?`) na jednym routerze brzegowym oraz `network` (`Origin i`) na drugim dla identycznego prefiksu wewnętrznego tworzy ukrytą asymetrię na Kroku 6 za każdym razem, gdy długości AS-Path są równe — często zostawiając jedno centrum danych nieoczekiwanie bez ruchu.',
        'Deterministyczny rollback: wyeksportuj `show bgp ipv4 unicast <critical-prefixes>` przed zmianą Weight, Local-Pref czy parametrów `bgp bestpath`. Wycofuj niechciane przesunięcia ścieżek czysto przez edycję sekwencji `route-map` i miękki `clear ip bgp * soft in` bez zrywania sesji TCP.'
      ],
      cliTitles: [
        'Strojenie best-path w IOS-XE: opóźnienie NHT, deterministyczny compare-RID i limit Max-AS',
        'Inspekcja powodów przegranej (`not best reason`) i symulowany wynik IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 203.0.113.0/24` dowodzi, że Ścieżka #3 (`localpref 250`) przegrała już na Kroku 0 z powodu `(inaccessible)` next-hop `192.0.2.9` w tablicy IGP RIB, co pozwoliło Ścieżce #2 (`localpref 200`, `external`) czysto pokonać Ścieżkę #1 (`localpref 150`, `internal`) na Kroku 2 i zostać `best`.',
      comparisonTable: {
        title: '13-etapowa hierarchia decyzyjna Cisco IOS-XE BGP (po bramkach NHT/pętli z Kroku 0)',
        headers: ['Krok', 'Atrybut / Kryterium wyboru', 'Warunek zwycięstwa', 'Zasięg / Zastrzeżenie'],
        rows: [
          ['1', 'Weight', 'Najwyższy (`0–65535`)', 'Tylko lokalnie na routerze; nie rozgłaszany'],
          ['2', 'LOCAL_PREF', 'Najwyższy (domyślnie `100`)', 'Cały AS w iBGP; usuwany na eBGP'],
          ['3', 'Lokalnie wygenerowana', 'Lokalny NH `0.0.0.0` bije poznane', '`network`/`redistribute` bije lokalny `aggregate`'],
          ['4–6', 'AIGP → AS_PATH → Origin', 'Najniższy AIGP → Najkrótszy AS → `i < e < ?`', '`AS_SET` liczony jako `1`; confed ignorowane'],
          ['7–8', 'MED → eBGP vs iBGP', 'Najniższy MED → `eBGP` bije `iBGP`', 'MED domyślnie porównywany tylko w tym samym AS'],
          ['9–13', 'Koszt IGP → Wiek → RID → Cluster → IP', 'Najniższy IGP → Najstarsza eBGP → Najniższe ID/Dł./IP', 'Krok 10 pomijany przy `compare-routerid`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Inżynier ustawia `local-preference 300` na zapasowym routerze brzegowym `EDGE-2`, lecz `CORE-1` nadal wybiera `EDGE-1` (`local-preference 200`)',
          causes: [
            'Trasa z `EDGE-2` ma na `CORE-1` nieosiągalny next-hop `(inaccessible)` (brak `next-hop-self` lub awaria IGP), co wyklucza ją w Kroku 0 przed analizą Local Preference.',
            'Ewentualnie `CORE-1` ma lokalnie nadpisany `Weight` (`weight 500`) w stronę `EDGE-1`, wygrywający w Kroku 1.'
          ],
          resolution: [
            'Wykonaj `show bgp ipv4 unicast <prefix>` na `CORE-1` i sprawdź wszystkie ścieżki kandydujące pod kątem `(inaccessible)`, `Weight` oraz `localpref`.',
            'Skonfiguruj `next-hop-self` na `EDGE-2` lub usuń niezamierzone lokalne wartości `Weight`, aby wybór zależał od Kroku 2 (`LOCAL_PREF`).'
          ]
        },
        {
          symptom:
            'Dwa redundantne routery brzegowe nieprzewidywalnie przerzucają ruch podstawowy tam i z powrotem po krótkich zanikach ISP przy równej długości AS-Path',
          causes: [
            'Obie ścieżki remisują aż do Kroku 9, a Krok 10 (`najstarsza ścieżka eBGP`) przykleja się do tego sąsiada eBGP, który akurat podniósł się wcześniej, zamiast deterministycznie do wybranego routera.'
          ],
          resolution: [
            'Rozróżnij wyjście podstawowe i zapasowe w Kroku 2 (`LOCAL_PREF`) albo włącz `bgp bestpath compare-routerid`, jeśli przewidywalny wybór najniższego RID jest ważniejszy niż stabilność najstarszego sąsiada.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ścieżka BGP z `Weight 5000` i `Local-Preference 400` może mimo wszystko przegrać ze ścieżką mającą `Weight 0` i `Local-Preference 100`?',
          a: 'Weight i Local-Preference są oceniane dopiero wtedy, gdy ścieżka przejdzie warunki wstępne Kroku 0. Jeśli ścieżka z `Weight 5000` ma `inaccessible` `NEXT_HOP` w tablicy RIB, jest oznaczona jako RPKI `Invalid` albo nie przechodzi kontroli pętli AS, BGP wyklucza ją całkowicie przed Krokiem 1.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest operacyjna różnica między Krokiem 10 (najstarsza ścieżka eBGP) a Krokiem 11 (najniższy Router-ID) i kiedy należy włączyć `bgp bestpath compare-routerid`?',
          a: 'Domyślnie w IOS-XE, jeśli dwie ścieżki eBGP remisują aż do Kroku 9, Krok 10 zachowuje **najstarszą** zestawioną ścieżkę, by wracający po awarii sąsiad nie wywołał zbędnej rekonwergencji. Włączenie `bgp bestpath compare-routerid` pomija preferencję wieku i wymusza deterministyczny wybór najniższego BGP Router-ID — przydatne, gdy przewidywalność aktywnego wyjścia jest ważniejsza od tłumienia przełączeń.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak Krok 3 traktuje prefiks występujący jednocześnie przez `redistribute static` i lokalny `aggregate-address 10.20.0.0 255.255.0.0 summary-only` na tym samym routerze?',
          a: 'W Kroku 3 (lokalna generacja) IOS-XE przypisuje ścieżkom lokalnym `Weight 32768`, a ponadto przedkłada ścieżki z `network` lub `redistribute` nad lokalnie wygenerowane ścieżki `aggregate-address`, jeśli opisują dokładnie ten sam prefiks.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego mieszanie instrukcji `network` na Edge-A i `redistribute connected` na Edge-B powoduje nieoczekiwane ciążenie na jednego ISP mimo identycznych Weight, LP i AS-Path?',
          a: '`network` ustawia `Origin = IGP (i)`, podczas gdy `redistribute` domyślnie wstawia `Origin = Incomplete (?)`. W Kroku 6 `i` bezwzględnie wygrywa z `?`, więc Edge-A wygrywa 100% remisów, o ile jawnie nie znormalizujesz `set origin igp` w mapach tras.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja niedostępności w Kroku 0, pierwszeństwa Origin i wyboru najstarszej ścieżki',
        objectives: [
          'Potwierdzić odrzucenie przez NHT w Kroku 0 względem dominacji `LOCAL_PREF` w Kroku 2.',
          'Zaobserwować w `show bgp` działanie Kroku 6 (`i` vs `?`) oraz Kroku 10 (`najstarsza` vs `compare-routerid`).'
        ],
        steps: [
          'Ogłoś `203.0.113.0/24` za pomocą `network` (`Origin i`) z `R1` oraz `redistribute static` (`Origin ?`) z `R2` z równym LP i AS-Path; potwierdź, że na `R3` w Kroku 6 wygrywa `R1`.',
          'Zrównaj oba wpisy do `Origin i`, rozłącz na chwilę `R1` i przywróć go, aby `R2` stał się starszy; potwierdź, że `R2` utrzymuje `best` dzięki Krokowi 10.',
          'Włącz `bgp bestpath compare-routerid` na `R3` i zaobserwuj natychmiastowe deterministyczne przełączenie na peera o niższym Router-ID.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. rt-bgp-med-aigp-deterministic
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-med-aigp-deterministic',
    {
      title: 'Приховані пастки BGP MED, bgp always-compare-med, bgp deterministic-med та AIGP між доменами',
      designBrief:
        'Усуньте типові помилки залежності MED від порядку прибуття шляхів (пастка попарного порівняння RFC 4271) за допомогою bgp deterministic-med, розмежуйте always-compare-med та missing-as-worst і впровадьте AIGP (RFC 7311) для оптимальної маршрутизації між автономними доменами.',
      overview:
        'Multi-Exit Discriminator (MED) — один із найпідступніших атрибутів BGP в експлуатації: за замовчуванням IOS-XE порівнює шляхи-кандидати послідовно в порядку їхнього надходження та пропускає MED щоразу, коли сусідні записи належать різним сусіднім ASN — що спричиняє недетерміновані перемикання й осциляцію! Ба більше, коли великі підприємства зʼєднують кілька внутрішніх ASN (після поглинань, регіональних доменів MPLS або Seamless MPLS), стандартна довжина AS-Path робить BGP сліпим до колосальної різниці у відстанях IGP — цю прогалину чисто закриває Accumulated IGP (AIGP).',
      keyConcepts: [
        {
          term: 'Чому стандартне попарне порівняння MED ламає детермінізм (залежність від порядку прибуття)',
          detail:
            'Без `bgp deterministic-med` IOS-XE порівнює найновіший шлях із найстарішим попарно у зворотному хронологічному порядку. Якщо Шлях A (`AS 64512, MED 100`), Шлях B (`AS 64520, MED 50`) і Шлях C (`AS 64512, MED 200`) надходять у послідовності `[A, B, C]`, A перемагає B за IGP/RID, а потім A і C порівнюють MED (`100 < 200`); якщо ж порядок прибуття `[C, B, A]`, B може перемогти C за метрикою IGP, а далі програти A — видаючи абсолютно різних переможців лише залежно від порядку флапу сесій!'
        },
        {
          term: '`bgp deterministic-med` проти `bgp always-compare-med`',
          detail:
            '`bgp deterministic-med` спершу групує всі шляхи від однієї сусідньої AS разом, обирає єдиного переможця з найменшим MED у межах AS, а ВЖЕ ПОТІМ порівнює переможців між AS за наступними критеріями (усуваючи залежність від порядку прибуття). `bgp always-compare-med` іде далі — змушує порівнювати MED навіть між РІЗНИМИ сусідніми ASN (наприклад, MED ISP-A проти MED ISP-B), що небезпечно на публічному пірингу без нормалізації вхідних MED через `set metric`.'
        },
        {
          term: 'Прапорці `bgp bestpath med missing-as-worst` і `confed`',
          detail:
            'Типово IOS-XE трактує відсутній атрибут MED як `0` (найкраще можливе значення!). Увімкнення `bgp bestpath med missing-as-worst` оцінює відсутній MED як `4294967295` (найгірший), не даючи немаркованим резервним маршрутам випадково перехоплювати трафік у каналів із явно налаштованим MED. `bgp bestpath med confed` поширює порівняння MED між внутрішніми суб-AS конфедерації.'
        },
        {
          term: 'AIGP (Accumulated IGP Metric, RFC 7311) у багатодоменних мережах',
          detail:
            'Коли підприємство звʼязує регіональні AS `65101`, `65102` і `65103`, стандартний BGP припиняє враховувати вартість IGP при рівній довжині `AS_PATH` (`2` стрибки проти `2`) — навіть якщо один шлях іде через 10-мс міський канал, а інший через 180-мс трансокеанський лінк. AIGP (`neighbor ... aigp` + `set aigp-metric igp-cost`) накопичує наскрізну метрику IGP крізь довірені внутрішні ASN та оцінює її на **Кроці 4** (ще до `AS_PATH`!).'
        },
        {
          term: 'Маршрутизація Cold-Potato проти Hot-Potato через MED',
          detail:
            'За замовчуванням Крок 9 (метрика IGP) забезпечує маршрутизацію hot-potato — передачу трафіку сусіду на найближчому виході. Анонс MED від сусіда запрошує до cold-potato (пронесення трафіку власним бекбоном ближче до адресата перед виходом у точці з найнижчим MED).'
        }
      ],
      architectureDetails: [
        'Архітектура: безумовно вмикайте `bgp deterministic-med` на кожному маршрутизаторі IOS-XE BGP як стандарт нульового дня, а `bgp always-compare-med` тримайте ВИМКНЕНИМ, окрім випадків, коли всі апстрім-сусіди узгодили єдину шкалу MED або ви явно перезаписуєте MED на вході.',
        'Пояснення для співбесіди: стисло розмежуйте обидві команди: `deterministic-med` виправляє *спосіб* групування шляхів (спершу групує за сусіднім ASN, тож порядок перезапуску сесій не перевертає best-path), тоді як `always-compare-med` змінює *кого з ким* порівнюють (порівнює MED між різними сусідніми ASN). Cisco радить ЗАВЖДИ вмикати `deterministic-med` і вкрай рідко — `always-compare-med`.',
        'Передумови та обмеження платформи: зміна `bgp deterministic-med` або `always-compare-med` перераховує активні найкращі шляхи без розриву TCP-сесій, але запускає миттєву переоцінку всіх префіксів в IOSd. Переконайтеся, що AIGP (`neighbor <ip> aigp`) увімкнений ЛИШЕ всередині єдиної довіреної адміністративної межі (злиття двох AS або Seamless MPLS) — ніколи не обмінюйтеся AIGP із недовіреними інтернет-пірами eBGP (IOS-XE відфільтровує AIGP, якщо його не вказано явно для сусіда).',
        'Попередження про операційний ризик: увімкнення `bgp always-compare-med` на дводімному WAN-маршрутизаторі без нормалізації вхідних MED змусить одного ISP із MED=0 та другого ISP із MED=20000 (його внутрішня метрика IGP!) несподівано перекинути 100% трафіку на ISP із MED=0, навіть попри гірший AS-Path чи затримку.',
        'Детермінований відкат: зафіксуйте `show bgp ipv4 unicast <prefixes>` та `show ip route` до увімкнення `deterministic-med`, `missing-as-worst` чи `aigp`. Відкотіть одразу через `no bgp always-compare-med` або `no neighbor <ip> aigp` + `clear ip bgp * soft in` — скидання TCP-сесії не потрібне.'
      ],
      cliTitles: [
        'Детерміноване зміцнення MED в IOS-XE та міждоменна політика AIGP',
        'Перевірка метрики AIGP і детермінованого порівняння MED'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 10.80.0.0/16` демонструє перемогу AIGP на Кроці 4 — 2-кроковий шлях `65102 65103` із меншою накопиченою вартістю IGP (`AIGP: 45`) перемагає коротший 1-кроковий шлях `65104` (`AIGP: 210`), чисто перекриваючи Крок 5 (найкоротший AS_PATH) крізь межі доменів.',
      comparisonTable: {
        title: 'Порівняння параметрів керування MED та AIGP',
        headers: ['Параметр IOS-XE / Атрибут', 'Типова поведінка', 'Змінена поведінка', 'Рекомендація для продакшну'],
        rows: [
          ['`bgp deterministic-med`', 'Вимкнено (попарно за порядком прибуття)', 'Спершу групує шляхи за сусіднім AS', 'ВМИКАТИ всюди з першого дня'],
          ['`bgp always-compare-med`', 'Вимкнено (лише один сусідній AS)', 'Порівнює MED між різними ASN', 'Тримати ВИМКНЕНИМ без нормалізації MED на вході'],
          ['`bgp bestpath med missing-as-worst`', 'Відсутній MED трактується як `0` (найкращий)', 'Відсутній MED стає `4294967295` (найгірший)', 'Вмикати, коли MED керує резервним перемиканням'],
          ['`neighbor ... aigp` (RFC 7311)', 'Вимкнено', 'Порівнює наскрізну вартість IGP на Кроці 4', 'Вмикати у довірених багато-AS ядрах']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після короткого флапу лінка `ISP-A` трафік переходить на `ISP-B` і застрягає на `ISP-B` навіть після відновлення `ISP-A` з абсолютно тими самими атрибутами, що й до збою',
          causes: [
            'На маршрутизаторі відсутній `bgp deterministic-med`, тож зміна порядку вставки шляхів до таблиці BGP змінила попарне порівняння MED крізь перемішані сусідні ASN.'
          ],
          resolution: [
            'Перевірте `show running-config | section router bgp` і додайте `bgp deterministic-med` на всі прикордонні маршрутизатори та RR.',
            'Підтвердьте стабільність вибору шляху командою `show bgp ipv4 unicast <prefix>` після контрольованих скидань пірів.'
          ]
        },
        {
          symptom:
            'Корпоративний бекбон із кількома AS спрямовує трафік європейської філії крізь трансатлантичний канал високої затримки, бо обидва виходи AS мають однакову довжину AS-Path',
          causes: [
            'Стандартний BGP припиняє оцінювати вартість IGP через межі AS (локальна метрика IGP на Кроці 9 бачить лише локальний вихідний стрибок, а не вартість віддаленого транзиту).'
          ],
          resolution: [
            'Увімкніть `neighbor <ip> aigp` і `route-map RM_AIGP set aigp-metric igp-cost` на внутрішніх міждоменних стиках, щоб повна наскрізна IGP-відстань визначала вибір на Кроці 4.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два ідентичні маршрутизатори IOS-XE зі стандартними налаштуваннями BGP можуть обрати різні найкращі шляхи для одного й того самого префікса, якщо `bgp deterministic-med` вимкнено?',
          a: 'Без `bgp deterministic-med` BGP оцінює шляхи послідовно від найновішого до найстарішого в таблиці й пропускає MED щоразу, коли два сусідні записи походять від різних сусідніх ASN. Оскільки порядок підняття сесій різниться на різних маршрутизаторах, проміжний шлях іншої AS блокує пряме порівняння MED двох шляхів тієї самої AS — породжуючи суперечливих переможців, доки `bgp deterministic-med` спершу не згрупує шляхи за AS.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `bgp always-compare-med` вважається небезпечним на дводімних корпоративних маршрутизаторах виходу в Інтернет?',
          a: 'Різні провайдери формують MED за несумісними шкалами (один шле MED=0, інший експортує внутрішні метрики IGP на кшталт 14 500, а третій не надсилає MED, що оцінюється як 0). Порівняння ненормалізованих MED між неповʼязаними ASN викликає довільні асиметричні перекидання, доки вхідні `route-map` явно не обнулять чи не перепишуть MED.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку конкретну зміну вносить `bgp bestpath med missing-as-worst` і якому сценарію аварії вона запобігає?',
          a: 'За замовчуванням відсутній MED оцінюється як `0` (найвищий пріоритет). Якщо резервний транзитний маршрутизатор випадково не передав MED, тоді як основний виставляє `MED 50`, резерв перехоплює весь трафік (`0 < 50`). Опція `missing-as-worst` прирівнює відсутній MED до `4294967295`, гарантуючи перевагу основних каналів із явним низьким MED.',
          difficulty: 'Senior'
        },
        {
          q: 'Як AIGP (RFC 7311) взаємодіє з довжиною `AS_PATH` в алгоритмі best-path IOS-XE і чому AIGP ніколи не можна приймати від публічних інтернет-сусідів?',
          a: 'AIGP оцінюється на Кроці 4 — суворо ПЕРЕД Кроком 5 (довжина `AS_PATH`), тому зовнішній провайдер, який вкидає сфабриковані значення `AIGP 1`, міг би перехопити трафік навіть за довшого AS-Path. Обмежуйте `neighbor ... aigp` виключно довіреними багато-AS доменами всередині підприємства або сервіс-провайдера.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення інверсії MED за порядком прибуття та перевірка AIGP між AS',
        objectives: [
          'Продемонструвати нестабільний вибір MED без `bgp deterministic-med` та перевірити виправлення.',
          'Налаштувати `aigp` між двома приватними ASN і переконатися, що Крок 4 перемагає довжину AS-Path на Кроці 5.'
        ],
        steps: [
          'Підключіть `R1` до двох пірів в `AS 65200` (`MED 100`, `MED 200`) та одного піра в `AS 65300` (без MED); змінюйте порядок підняття сесій без `deterministic-med` і зафіксуйте зміну переможця.',
          'Увімкніть `bgp deterministic-med` і підтвердьте, що `MED 100` детерміновано виграє незалежно від порядку перезапуску сесій.',
          'Увімкніть `aigp` + `set aigp-metric igp-cost` між двома модельними регіональними ASN (`65101 <-> 65102`) і перевірте, що нижчий сумарний IGP перемагає коротший AS-Path.'
        ]
      }
    },
    {
      title: 'Subtelne pułapki BGP MED, bgp always-compare-med, bgp deterministic-med oraz AIGP między domenami',
      designBrief:
        'Wyeliminuj błędy kolejności porównywania MED zależne od czasu nadejścia tras (pułapka porównań parami RFC 4271) przez bgp deterministic-med, rozróżnij always-compare-med i missing-as-worst oraz wdróż AIGP (RFC 7311) dla optymalnego routingu między domenami AS.',
      overview:
        'Multi-Exit Discriminator (MED) jest jednym z najbardziej mylących atrybutów BGP w eksploatacji: domyślnie IOS-XE porównuje ścieżki kandydujące sekwencyjnie w kolejności przybycia i pomija ocenę MED, gdy dwie sąsiednie ścieżki pochodzą z różnych sąsiednich ASN — co wywołuje niedeterministyczne przełączenia i oscylacje! Co więcej, gdy duże organizacje łączą wiele wewnętrznych ASN (po przejęciach, w regionalnych domenach MPLS lub Seamless MPLS), długość AS-Path oślepia BGP na ogromne różnice dystansu IGP — lukę tę czysto zamyka Accumulated IGP (AIGP).',
      keyConcepts: [
        {
          term: 'Dlaczego domyślne porównywanie MED parami psuje determinizm (zależność od kolejności)',
          detail:
            'Bez `bgp deterministic-med` IOS-XE porównuje najnowszą ścieżkę z najstarszą parami w odwrotnej kolejności chronologicznej. Jeśli Ścieżka A (`AS 64512, MED 100`), Ścieżka B (`AS 64520, MED 50`) i Ścieżka C (`AS 64512, MED 200`) napłyną w kolejności `[A, B, C]`, A pokonuje B przez IGP/RID, a następnie A vs C porównują MED (`100 < 200`); jeśli jednak napłyną jako `[C, B, A]`, B może pokonać C metryką IGP, a potem przegrać z A — wyłaniając innych zwycięzców zależnie wyłącznie od kolejności flapów!'
        },
        {
          term: '`bgp deterministic-med` vs `bgp always-compare-med`',
          detail:
            '`bgp deterministic-med` najpierw grupuje razem wszystkie ścieżki z tego samego sąsiedniego AS, wybiera jednego zwycięzcę o najniższym MED w ramach AS, a DOPIERO POTEM porównuje zwycięzców między AS dalszymi kryteriami (eliminując zależność od kolejności nadejścia). `bgp always-compare-med` idzie dalej — wymusza porównywanie MED nawet między RÓŻNYMI sąsiednimi ASN (np. MED ISP-A vs MED ISP-B), co jest groźne na publicznym peeringu bez normalizacji wejściowego MED przez `set metric`.'
        },
        {
          term: 'Flagi `bgp bestpath med missing-as-worst` oraz `confed`',
          detail:
            'Domyślnie IOS-XE traktuje brakujący atrybut MED jako `0` (najlepsza możliwa wartość!). Ustawienie `bgp bestpath med missing-as-worst` ocenia brakujący MED jako `4294967295` (najgorszy), zapobiegając przypadkowemu przejmowaniu ruchu przez nieoznakowane trasy zapasowe przed łączami z jawnym MED. `bgp bestpath med confed` rozszerza porównywanie MED między podsystemami AS konfederacji.'
        },
        {
          term: 'AIGP (Accumulated IGP Metric, RFC 7311) w środowiskach wielodomenowych',
          detail:
            'Gdy przedsiębiorstwo spina regionalne AS `65101`, `65102` i `65103`, zwykły BGP przestaje analizować koszt IGP po remisie długości `AS_PATH` (`2` skoki vs `2`) — nawet jeśli jedna trasa biegnie przez 10-ms łącze miejskie, a druga przez 180-ms łącze transoceaniczne. AIGP (`neighbor ... aigp` + `set aigp-metric igp-cost`) przenosi skumulowaną metrykę IGP przez zaufane wewnętrzne ASN i ocenia ją w **Kroku 4** (jeszcze przed `AS_PATH`!).'
        },
        {
          term: 'Routing Cold-Potato vs Hot-Potato za pomocą MED',
          detail:
            'Domyślnie Krok 9 (metryka IGP) wymusza routing hot-potato — oddanie ruchu sąsiadowi na najbliższym wyjściu. Ogłaszanie MED przez peera zaprasza do routingu cold-potato (przeniesienia ruchu po szkielecie nadawcy bliżej celu aż do styku o najniższym MED).'
        }
      ],
      architectureDetails: [
        'Architektura: bezwarunkowo włączaj `bgp deterministic-med` na każdym routerze IOS-XE BGP jako standard dnia zerowego, a `bgp always-compare-med` zostaw WYŁĄCZONE, chyba że wszyscy operatorzy uzgodnili wspólną skalę MED lub jawnie przepisujesz MED na wejściu.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: zwięźle rozróżnij oba przełączniki: `deterministic-med` naprawia *sposób* grupowania ścieżek (najpierw grupuje po sąsiednim ASN, więc kolejność zestawiania sesji nigdy nie odwraca best-path), natomiast `always-compare-med` zmienia *kto z kim* jest porównywany (porównuje MED pomiędzy różnymi sąsiednimi ASN). Cisco zaleca ZAWSZE włączać `deterministic-med`, a rzadko `always-compare-med`.',
        'Warunki wstępne i ograniczenia platformy: zmiana `bgp deterministic-med` lub `always-compare-med` przelicza aktywne ścieżki bez zrywania sesji TCP, ale wywołuje natychmiastową ponowną ewaluację wszystkich prefiksów w IOSd. Upewnij się, że AIGP (`neighbor <ip> aigp`) działa WYŁĄCZNIE w obrębie jednej granicy zaufania administracyjnego (fuzja dwóch AS lub Seamless MPLS) — nigdy nie wymieniaj AIGP z niezaufanymi peerami eBGP w Internecie (IOS-XE domyślnie usuwa AIGP bez jawnej konfiguracji per sąsiad).',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `bgp always-compare-med` na dwudomowym routerze brzegowym WAN bez normalizacji przychodzącego MED sprawia, że jeden ISP wysyłający MED=0 oraz drugi wysyłający MED=20000 (własny koszt IGP!) niespodziewanie przerzucą 100% ruchu na ISP z MED=0 mimo gorszego AS-Path lub opóźnień.',
        'Deterministyczny rollback: zapisz `show bgp ipv4 unicast <prefixes>` i `show ip route` przed włączeniem `deterministic-med`, `missing-as-worst` lub `aigp`. Wycofuj zmiany natychmiast przez `no bgp always-compare-med` lub `no neighbor <ip> aigp` + `clear ip bgp * soft in` — bez resetowania sesji TCP.'
      ],
      cliTitles: [
        'Utwardzanie deterministycznego MED w IOS-XE oraz międzydomenowa polityka AIGP',
        'Weryfikacja metryki AIGP i deterministycznego porównania MED'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 10.80.0.0/16` wykazuje wygraną AIGP w Kroku 4 — 2-skokowa ścieżka `65102 65103` o niższym skumulowanym koszcie IGP (`AIGP: 45`) pokonuje krótszą 1-skokową ścieżkę `65104` (`AIGP: 210`), czysto wyprzedzając Krok 5 (najkrótszy AS_PATH) pomiędzy domenami.',
      comparisonTable: {
        title: 'Porównanie opcji sterujących MED i AIGP',
        headers: ['Opcja IOS-XE / Atrybut', 'Zachowanie domyślne', 'Zachowanie zmienione', 'Zalecenie produkcyjne'],
        rows: [
          ['`bgp deterministic-med`', 'Wyłączone (parami wg czasu nadejścia)', 'Najpierw grupuje ścieżki wg sąsiedniego AS', 'WŁĄCZ wszędzie od dnia zerowego'],
          ['`bgp always-compare-med`', 'Wyłączone (tylko ten sam sąsiedni AS)', 'Porównuje MED między różnymi ASN', 'Trzymaj WYŁĄCZONE bez normalizacji MED na wejściu'],
          ['`bgp bestpath med missing-as-worst`', 'Brakujący MED traktowany jako `0` (najlepszy)', 'Brakujący MED traktowany jako `4294967295` (najgorszy)', 'Włącz, gdy MED steruje przełączaniem awaryjnym'],
          ['`neighbor ... aigp` (RFC 7311)', 'Wyłączone', 'Porównuje koszt IGP end-to-end w Kroku 4', 'Włącz w zaufanych rdzeniach multi-AS']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po krótkim wahnięciu łącza `ISP-A` ruch przechodzi na `ISP-B` i pozostaje na `ISP-B` nawet po powrocie `ISP-A` z dokładnie tymi samymi atrybutami co przed awarią',
          causes: [
            'Na routerze brakuje `bgp deterministic-med`, więc zmiana kolejności wstawienia ścieżek do tablicy BGP zmieniła porównania parami MED między przemieszanymi sąsiednimi ASN.'
          ],
          resolution: [
            'Sprawdź `show running-config | section router bgp` i dodaj `bgp deterministic-med` na wszystkich routerach brzegowych i RR.',
            'Potwierdź stabilność wyboru ścieżki przez `show bgp ipv4 unicast <prefix>` po kontrolowanych resetach sesji.'
          ]
        },
        {
          symptom:
            'Korporacyjny szkielet multi-AS kieruje ruch europejskiego oddziału przez łącze transatlantyckie o dużym opóźnieniu, bo oba wyjścia AS mają taką samą długość AS-Path',
          causes: [
            'Standardowy BGP przestaje analizować koszt IGP przez granice AS (lokalna metryka IGP w Kroku 9 widzi tylko lokalny skok wyjściowy, a nie koszt zdalnego tranzytu).'
          ],
          resolution: [
            'Włącz `neighbor <ip> aigp` oraz `route-map RM_AIGP set aigp-metric igp-cost` na wewnętrznych stykach między-AS, aby całkowity dystans IGP end-to-end decydował w Kroku 4.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa identyczne routery IOS-XE z domyślnymi ustawieniami BGP mogą wybrać różne najlepsze ścieżki dla dokładnie tego samego prefiksu przy wyłączonym `bgp deterministic-med`?',
          a: 'Bez `bgp deterministic-med` BGP ocenia ścieżki sekwencyjnie od najnowszej do najstarszej w tablicy i pomija MED zawsze, gdy dwa sąsiadujące wpisy pochodzą z różnych sąsiednich ASN. Ponieważ kolejność zestawiania sesji różni się między routerami, pośrednia ścieżka z innego AS potrafi zablokować porównanie MED dwóch ścieżek z tego samego AS — generując niespójnych zwycięzców, dopóki `bgp deterministic-med` nie pogrupuje wpierw ścieżek według AS.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `bgp always-compare-med` uważa się za ryzykowne na dwudomowych korporacyjnych routerach brzegowych w Internecie?',
          a: 'Różni operatorzy wyznaczają MED według niekompatybilnych skal (jeden wysyła MED=0, drugi eksportuje wewnętrzną metrykę IGP np. 14 500, a trzeci pomija MED, co daje wartość 0). Porównywanie nieznormalizowanych wartości MED między niepowiązanymi ASN powoduje arbitralne asymetryczne przeskoki ruchu, dopóki wejściowe mapy `route-map` jawnie nie wyzerują lub nie przepiszą MED.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką konkretną zmianę wprowadza `bgp bestpath med missing-as-worst` i jakiemu scenariuszowi awarii zapobiega?',
          a: 'Normalnie brakujący MED jest liczony jako `0` (najwyższy priorytet). Jeśli zapasowy router tranzytowy przypadkowo pominie MED, gdy podstawowy ustawia `MED 50`, zapas przejmuje cały ruch (`0 < 50`). Włączenie `missing-as-worst` traktuje brakujący MED jako `4294967295`, gwarantując wygraną podstawowych łączy o jawnym niskim MED.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak AIGP (RFC 7311) współpracuje z długością `AS_PATH` w algorytmie best-path IOS-XE i dlaczego nigdy nie wolno akceptować AIGP od publicznych peerów w Internecie?',
          a: 'AIGP jest oceniany w Kroku 4 — ściśle PRZED Krokiem 5 (długością `AS_PATH`), więc zewnętrzny dostawca wstrzykujący sfałszowane wartości `AIGP 1` mógłby przejąć ruch nawet przy dłuższym AS-Path. Ograniczaj `neighbor ... aigp` wyłącznie do zaufanych domen multi-AS wewnątrz przedsiębiorstwa lub sieci operatora.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie inwersji MED wg kolejności nadejścia i weryfikacja AIGP między AS',
        objectives: [
          'Zademonstrować niespójny wybór MED bez `bgp deterministic-med` i potwierdzić poprawkę.',
          'Skonfigurować `aigp` między dwoma prywatnymi ASN i zaobserwować wygraną Kroku 4 nad długością AS-Path w Kroku 5.'
        ],
        steps: [
          'Podłącz `R1` do dwóch peerów w `AS 65200` (`MED 100`, `MED 200`) oraz jednego peera w `AS 65300` (bez MED); zmieniaj kolejność podnoszenia sesji bez `deterministic-med` i obserwuj zmianę zwycięzcy.',
          'Włącz `bgp deterministic-med` i zweryfikuj, że `MED 100` wygrywa deterministycznie niezależnie od kolejności restartów.',
          'Włącz `aigp` + `set aigp-metric igp-cost` między dwoma symulowanymi regionalnymi ASN (`65101 <-> 65102`) i potwierdź, że niższy łączny koszt IGP bije krótszy AS-Path.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. rt-bgp-aspath-prepend-loop-sec
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-aspath-prepend-loop-sec',
    {
      title: 'AS-Path Prepending, as-override, allowas-in, replace-as, 4-байтні ASN та запобігання петлям',
      designBrief:
        'Керуйте вхідним трафіком через AS-Path prepending (і розумійте, чому >3x повтори програють LP), усувайте відкидання однакових ASN у MPLS/SD-WAN через as-override проти allowas-in + SoO, виконуйте безперервні міграції ASN із local-as replace-as і працюйте з 4-байтними ASN.',
      overview:
        'Оскільки eBGP відкидає будь-який маршрут із власним ASN в `AS_PATH` задля свободи від петель, підприємства, які використовують однаковий ASN у філіях через MPLS VPN або поглинають ASN іншої компанії, одразу стикаються з втратою маршрутів, якщо грамотно не застосовано прапорці `as-override`, `allowas-in` або `local-as`. Проте сліпе послаблення перевірки петель на дводімних сайтах породжує катастрофічні петлі L3 — тому точне поєднання з `Site-of-Origin (SoO)` і `replace-as` є обовʼязковим.',
      keyConcepts: [
        {
          term: 'AS-Path Prepending і спадна віддача понад 3 повтори',
          detail:
            'Додавання власного ASN на виході (`set as-path prepend 65100 65100`) подовжує `AS_PATH` на Кроці 5 для впливу на вхідний трафік через ISP. Проте якщо клієнти ISP-B виставляють вищий `LOCAL_PREF` (Крок 2) на ISP-B — або ISP-B обрізає/обмежує надмірні повтори — додавання 10x повторів не дає ефекту й загрожує скиданням через `bgp maxas-limit`; тримайте повтори в межах `1–3x` та перевіряйте через looking-glass.'
        },
        {
          term: '`as-override` (на боці PE) проти `allowas-in` (на боці CE) та ризик петлі без SoO',
          detail:
            'Коли Branch-A і Branch-B мають однаковий `AS 65100` крізь MPLS L3VPN (`AS 65000`), Branch-B відкидає маршрути Branch-A, бо в `AS_PATH` присутній `65100`. На PE команда `neighbor <ce> as-override` перезаписує `65100 -> 65000` перед відправкою в Branch-B; на CE `neighbor <pe> allowas-in 1` дозволяє прийняти власний ASN один раз. НЕБЕЗПЕКА: на дводімному CE, підключеному до PE-1 і PE-2, `allowas-in` або `as-override` послаблює захист AS-Path — обовʼязково додайте BGP Extended Community `Site-of-Origin (SoO)` (`neighbor <ce> soo 65000:10`), щоб PE ніколи не повертали маршрути сайту назад у той самий сайт!'
        },
        {
          term: 'Безперервна міграція ASN: `local-as ... no-prepend replace-as dual-as`',
          detail:
            'Під час консолідації провайдерів або M&A (`AS 65100 -> AS 65900`) налаштуйте `neighbor <peer> local-as 65100 no-prepend replace-as dual-as` під `router bgp 65900`. `dual-as` приймає OPEN із зазначенням АБО `65100`, АБО `65900`; `no-prepend` зупиняє додавання `65100` до вхідних маршрутів від сусіда; а `replace-as` ховає `65900` на виході, щоб сусід бачив ЛИШЕ старий `65100`, доки віддалена сторона не перемкнеться на `remote-as 65900`.'
        },
        {
          term: '`remove-private-as [all] [replace-as]`',
          detail:
            'Ніколи не випускайте приватні ASN (`64512–65534`, `4200000000–4294967294`) у публічний Інтернет. `neighbor <isp> remove-private-as` видаляє кінцеві приватні ASN на виході — ОКРІМ випадків, коли за приватним ASN в `AS_PATH` стоїть публічний ASN, якщо не додано `all` (або `all replace-as` для збереження довжини шляху).'
        },
        {
          term: '4-байтні ASN (`ASPLAIN` проти `ASDOT` та `AS_TRANS 23456`)',
          detail:
            'IOS-XE типово використовує цілочисельний формат `ASPLAIN` (`4200000100`) замість `ASDOT` (`64086.16964`, вмикається через `bgp asnotation dot`). Застарілі 2-байтні маршрутизатори без підтримки RFC 6793 узгоджують `AS_TRANS (23456)` в `AS_PATH` і переносять справжні 4-байтні ASN в опціональному транзитивному атрибуті `AS4_PATH`.'
        }
      ],
      architectureDetails: [
        'Архітектура: застосовуйте `as-override` у парі з унікальним для кожного сайту `SoO` extended community на інтерфейсах MPLS PE-CE, щоб віддаленим філіям не знадобився `allowas-in`; застосовуйте `local-as no-prepend replace-as dual-as` під час поетапного злиття ASN.',
        'Пояснення для співбесіди: чітко запамʼятайте асиметрію прапорців `local-as`: `no-prepend` забороняє IOS-XE додавати `local-as` (`65100`) до маршрутів, отриманих **на вході** від зовнішнього сусіда, тоді як `replace-as` підміняє реальний ASN (`65900`) на `local-as` (`65100`) для маршрутів, що надсилаються **на виході** цьому сусіду — уникаючи небажаного збільшення AS-Path на +1 у будь-якому напрямку.',
        'Передумови та обмеження платформи: ніколи не вмикайте `as-override` або `allowas-in` на дводімному філіальному роутері без однакового `SoO` на ОБОХ локальних WAN-аплінках (і фільтрації `SoO` на межі PE/MPLS). Перевіряйте підтримку 4-байтних ASN (`RFC 6793`) у партнерів та узгоджуйте формат `ASPLAIN` проти `ASDOT` в автоматизації/regex перед вводом ASN `>65535`.',
        'Попередження про операційний ризик: увімкнення `allowas-in 2` на дводімному CE із двома WAN-операторами без `SoO` дозволяє префіксам Site-A пройти ланцюг `Site-A -> Carrier-1 -> Carrier-2 -> Site-A` і замкнутися в петлю прямо назад у таблицю BGP самого Site-A при флапі локальної LAN.',
        'Детермінований відкат: збережіть перед міграцією `show bgp ipv4 unicast neighbors <peer> advertised-routes` та `received-routes`. Щоб усунути проблеми з `local-as` чи `as-override` без переадресації пірів, приберіть ключове слово або відкотіть секцію сусіда через `configure replace`, виконавши одне чисте скидання лише ураженої сесії.'
      ],
      cliTitles: [
        'Захист PE `as-override` + `SoO`, prepending та безперервна міграція `local-as` в IOS-XE',
        'Перевірка 4-байтних ASN, SoO і AS-Path зі змодельованим виводом CLI'
      ],
      expected:
        'Simulated evidence: `show bgp vpnv4 unicast vrf CUST_A 10.200.1.0/24` підтверджує, що PE позначив префікси Branch-A атрибутом `Extended Community: SoO:65000:101`, тоді як `as-override` переписав дубльований `65100 -> 65000` — блокуючи петлю `10.200.1.0/24` назад крізь другий аплінк дводімної філії.',
      comparisonTable: {
        title: 'Порівняння механізмів послаблення петлі AS-Path та міграції ASN',
        headers: ['Функція', 'Де налаштовується', 'Що змінює', 'Критична вимога безпеки'],
        rows: [
          ['`as-override`', 'PE провайдера / хаба', 'Замінює ASN CE в `AS_PATH` на ASN PE на виході', 'Обовʼязковий `SoO` для дводімних CE'],
          ['`allowas-in <n>`', 'Клієнтський / філіальний CE', 'Дозволяє власний ASN до `n` разів на вході', 'Тримати `n=1` + `SoO` / фільтри на виході'],
          ['`local-as ... replace-as`', 'Маршрутизатор у міграції', 'Емулює старий ASN чисто в OPEN та `AS_PATH`', 'Використовувати `dual-as` при поетапному переході'],
          ['`remove-private-as all`', 'Прикордонний роутер на виході', 'Прибирає приватні ASN навіть за публічними', 'Додати `replace-as` за потреби збереження довжини']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Дві віддалені філії з `AS 65100` зʼєднуються через MPLS WAN (`AS 65000`), піднімають BGP до `Established`, але жодна не бачить LAN-префіксів іншої',
          causes: [
            'Віддалений PE анонсує `AS_PATH: 65000 65100`, а приймаючий CE тихо відкидає UPDATE через стандартний захист eBGP від петлі AS (`65100` збігається з локальним ASN).'
          ],
          resolution: [
            'Підтвердіть відкидання через `debug ip bgp updates` (`denied due to: AS-PATH contains our own AS`).',
            'Налаштуйте `as-override` + `SoO` на PE (переважна практика) або `allowas-in 1` на CE зі суворою фільтрацією префіксів.'
          ]
        },
        {
          symptom:
            'Дводімна філія миттєво зациклює трафік крізь два WAN PE одразу після увімкнення `allowas-in 1`, щойно флапає основний LAN SVI',
          causes: [
            'Без `Site-of-Origin (SoO)` PE-1 приймає префікс Branch-1 через PE-2 і ретранслює його назад у Branch-1, де `allowas-in 1` пропускає петлю.'
          ],
          resolution: [
            'Призначте ідентичний `soo 65000:<site-id>` на обох інтерфейсах PE, що обслуговують філію (або позначайте унікальною для сайту BGP community із фільтрацією на CE).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 8-разовий AS-Path prepend на виході може взагалі не відвести вхідний трафік із резервного ISP і що його реально перекриває?',
          a: 'Апстрім-провайдери оцінюють `LOCAL_PREF` (Крок 2) суворо ПЕРЕД довжиною `AS_PATH` (Крок 5). Якщо клієнт або пір ISP-B ставить вищий `LOCAL_PREF` у бік цього ISP — або провайдер обрізає/обмежує надмірно довгі AS-шляхи — 8-разовий prepend не спрацює. Також анонс точнішого `/24` через бажаний ISP завжди перемагає агрегат `/22` незалежно від кількості повторів.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте `as-override` проти `allowas-in` при підключенні філій із однаковим ASN `65100` та поясніть, чому на дводімних філіях `SoO` є обовʼязковим.',
          a: '`as-override` працює на PE й підміняє ASN клієнта на ASN провайдера на виході, зберігаючи стандартні перевірки на CE; `allowas-in` працює на CE й послаблює його власну вхідну перевірку петлі AS. На будь-якій дводімній філії обидва механізми вимикають захист AS-Path між двома лінками, тому `Site-of-Origin (SoO)` необхідний, щоб PE-1 не відбивав маршрути сайту назад через PE-2.',
          difficulty: 'Principal'
        },
        {
          q: 'При налаштуванні `neighbor 198.51.100.1 local-as 65100 no-prepend replace-as dual-as` під `router bgp 65900`, який саме AS_PATH отримує сусід і що потрапляє у вашу локальну таблицю BGP?',
          a: '`dual-as` дозволяє сусіду відкрити сесію як із `65100`, так і з `65900`; `no-prepend` забороняє IOS-XE додавати `65100` (`local-as`) до маршрутів, отриманих **на вході** від сусіда, щоб локальна таблиця не роздувалася на +1 AS; а `replace-as` приховує `65900` **на виході**, тож сусід бачить лише старий `65100` (поки не оновить свій `remote-as 65900`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому звичайний `neighbor x.x.x.x remove-private-as` іноді залишає приватний ASN видимим в `AS_PATH` при анонсуванні маршрутів до ISP?',
          a: 'Стандартний `remove-private-as` припиняє очищення, якщо поруч із приватними ASN у шляху зустрічається ХОЧА Б ОДИН публічний ASN (наприклад, `65100 64512 3356` не очистить `65100`/`64512`). Додавання `remove-private-as all` прибирає всі приватні ASN у будь-якій частині шляху (опційно `replace-as` замінює їх на ваш публічний ASN).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Усунення втрати дубльованих ASN через `as-override` + `SoO` і тестування міграції `local-as`',
        objectives: [
          'Спостерігати відкидання через петлю AS на двох філіях `AS 65100` крізь центральний хаб `AS 65000`.',
          'Розгорнути `as-override` + `soo` та перевірити безперервну міграцію ASN через `local-as no-prepend replace-as dual-as`.'
        ],
        steps: [
          'Підключіть `CE1` (`AS 65100`) і `CE2` (`AS 65100`) через `PE1` (`AS 65000`); перевірте `debug ip bgp updates` із повідомленням `AS-PATH contains our own AS`.',
          'Додайте `as-override` та різні `soo` (`65000:101` проти `65000:102`) на `PE1`; підтвердьте наскрізну звʼязність без петель.',
          'Переведіть процес `CE1` із `65100` на `65900` за допомогою `local-as 65100 no-prepend replace-as dual-as` без зміни конфігурації `PE1`.'
        ]
      }
    },
    {
      title: 'AS-Path Prepending, as-override, allowas-in, replace-as, 4-bajtowe ASN i ochrona przed pętlami',
      designBrief:
        'Steruj ruchem przychodzącym za pomocą AS-Path prepending (rozumiejąc, dlaczego >3x powtórzeń przegrywa z LP), rozwiązuj odrzucenia identycznych ASN w MPLS/SD-WAN przez as-override vs allowas-in + SoO, realizuj bezprzerwowe migracje ASN przez local-as replace-as oraz obsługuj 4-bajtowe ASN.',
      overview:
        'Ponieważ eBGP odrzuca każdą trasę zawierającą własny ASN w `AS_PATH` dla zagwarantowania braku pętli, przedsiębiorstwa używające tego samego ASN w oddziałach MPLS VPN lub przejmujące ASN innej firmy natychmiast tracą trasy bez właściwego zastosowania `as-override`, `allowas-in` czy `local-as`. Jednak ślepe osłabianie kontroli pętli na łączach dwudomowych prowadzi do groźnych pętli L3 — stąd precyzja w łączeniu z `Site-of-Origin (SoO)` i `replace-as` jest obowiązkowa.',
      keyConcepts: [
        {
          term: 'AS-Path Prepending i malejąca skuteczność powyżej 3 powtórzeń',
          detail:
            'Powielenie własnego ASN na wyjściu (`set as-path prepend 65100 65100`) wydłuża `AS_PATH` w Kroku 5 dla sterowania ruchem przychodzącym od operatorów. Jeśli jednak klienci ISP-B ustawią wyższy `LOCAL_PREF` (Krok 2) na ISP-B — albo operator przycina zbyt długie ścieżki — dopisywanie 10x powtórzeń nie działa i grozi odrzuceniem przez `bgp maxas-limit`; stosuj `1–3x` prepend i weryfikuj przez looking-glass.'
        },
        {
          term: '`as-override` (po stronie PE) vs `allowas-in` (po stronie CE) oraz ryzyko pętli bez SoO',
          detail:
            'Gdy Branch-A i Branch-B używają `AS 65100` przez sieć MPLS L3VPN (`AS 65000`), Branch-B odrzuca trasy Branch-A przez obecność `65100` w `AS_PATH`. Na PE polecenie `neighbor <ce> as-override` zamienia `65100 -> 65000` przed wysłaniem do Branch-B; na CE `neighbor <pe> allowas-in 1` dopuszcza własny ASN jednorazowo. UWAGA: na dwudomowym CE podłączonym do PE-1 i PE-2 opcje `allowas-in` lub `as-override` wyłączają ochronę pętli AS-Path — połącz je ze społecznością rozszerzoną `Site-of-Origin (SoO)` (`neighbor <ce> soo 65000:10`), by PE nigdy nie zwracały tras lokalizacji z powrotem do niej samej!'
        },
        {
          term: 'Bezprzerwowa migracja ASN: `local-as ... no-prepend replace-as dual-as`',
          detail:
            'Podczas konsolidacji ISP lub fuzji M&A (`AS 65100 -> AS 65900`) skonfiguruj `neighbor <peer> local-as 65100 no-prepend replace-as dual-as` w `router bgp 65900`. `dual-as` akceptuje komunikaty OPEN wskazujące ZARÓWNO `65100`, JAK I `65900`; `no-prepend` powstrzymuje IOS-XE przed dopisywaniem `65100` do tras przychodzących od sąsiada; a `replace-as` ukrywa `65900` na wyjściu, aby sąsiad widział WYŁĄCZNIE stary `65100`, dopóki zdalna strona nie przejdzie na `remote-as 65900`.'
        },
        {
          term: '`remove-private-as [all] [replace-as]`',
          detail:
            'Nigdy nie rozgłaszaj prywatnych ASN (`64512–65534`, `4200000000–4294967294`) do publicznego Internetu. `neighbor <isp> remove-private-as` usuwa końcowe prywatne ASN na wyjściu — Z WYJĄTKIEM sytuacji, gdy za prywatnym ASN w `AS_PATH` znajduje się publiczny ASN, chyba że użyjesz `all` (lub `all replace-as` dla zachowania długości ścieżki).'
        },
        {
          term: '4-bajtowe ASN (`ASPLAIN` vs `ASDOT` i `AS_TRANS 23456`)',
          detail:
            'IOS-XE domyślnie stosuje zapis całkowitoliczbowy `ASPLAIN` (`4200000100`) zamiast `ASDOT` (`64086.16964`, włączanego przez `bgp asnotation dot`). Starsze routery 2-bajtowe bez obsługi RFC 6793 negocjują `AS_TRANS (23456)` w `AS_PATH` i przenoszą właściwe 4-bajtowe numery w opcjonalnym przechodnim atrybucie `AS4_PATH`.'
        }
      ],
      architectureDetails: [
        'Architektura: stosuj `as-override` razem z unikalnymi dla każdej lokalizacji wartościami `SoO` na stykach MPLS PE-CE, aby oddziały nie wymagały `allowas-in`; podczas etapowych fuzji ASN stosuj `local-as no-prepend replace-as dual-as`.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: zapamiętaj dokładną asymetrię flag `local-as`: `no-prepend` powstrzymuje IOS-XE przed dopisywaniem `local-as` (`65100`) do tras odbieranych **na wejściu** od sąsiada zewnętrznego, natomiast `replace-as` podmienia właściwy ASN (`65900`) na `local-as` (`65100`) w trasach wysyłanych **na wyjściu** do tego sąsiada — zapobiegając wydłużeniu AS-Path o +1 w obu kierunkach.',
        'Warunki wstępne i ograniczenia platformy: nigdy nie włączaj `as-override` ani `allowas-in` na dwudomowym routerze oddziałowym bez ustawienia identycznego `SoO` na OBU lokalnych łączach WAN (oraz filtrowania `SoO` na brzegu PE/MPLS). Sprawdź wsparcie 4-bajtowych ASN (`RFC 6793`) u partnerów i ujednolić zapis `ASPLAIN` vs `ASDOT` w automatach i wyrażeniach regex przed wdrożeniem ASN `>65535`.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `allowas-in 2` na dwudomowym CE podpiętym do dwóch operatorów WAN bez `SoO` pozwala prefiksom Site-A przejść drogą `Site-A -> Carrier-1 -> Carrier-2 -> Site-A` i zapętlić się z powrotem do tablicy BGP samego Site-A po wahnięciu lokalnego interfejsu LAN.',
        'Deterministyczny rollback: zapisz przed migracją `show bgp ipv4 unicast neighbors <peer> advertised-routes` oraz `received-routes`. Aby wycofać błędne `local-as` lub `as-override` bez rekonfiguracji sąsiadów, usuń odpowiednią opcję lub przywróć blok sąsiada przez `configure replace`, wywołując pojedynczy czysty reset wyłącznie na tej sesji.'
      ],
      cliTitles: [
        'Ochrona PE `as-override` + `SoO`, prepending i bezprzerwowa migracja `local-as` w IOS-XE',
        'Inspekcja 4-bajtowych ASN, SoO i AS-Path z symulowanym wynikiem CLI'
      ],
      expected:
        'Simulated evidence: `show bgp vpnv4 unicast vrf CUST_A 10.200.1.0/24` potwierdza, że PE oznaczył prefiksy Branch-A wartością `Extended Community: SoO:65000:101`, podczas gdy `as-override` przepisał zdublowany `65100 -> 65000` — blokując powrót `10.200.1.0/24` przez drugi uplink dwudomowego oddziału.',
      comparisonTable: {
        title: 'Porównanie mechanizmów znoszenia pętli AS-Path i migracji ASN',
        headers: ['Mechanizm', 'Konfigurowany na', 'Co modyfikuje', 'Kluczowy warunek bezpieczeństwa'],
        rows: [
          ['`as-override`', 'PE operatora / huba', 'Zamienia ASN CE w `AS_PATH` na ASN PE na wyjściu', 'Wymagane `SoO` dla dwudomowych CE'],
          ['`allowas-in <n>`', 'CE klienta / oddziału', 'Dopuszcza własny ASN do `n` razy na wejściu', 'Utrzymuj `n=1` + `SoO` / filtry wyjściowe'],
          ['`local-as ... replace-as`', 'Migrujący router', 'Emuluje stary ASN w OPEN i `AS_PATH`', 'Używaj `dual-as` w migracji etapowej'],
          ['`remove-private-as all`', 'Router brzegowy na wyjściu', 'Usuwa prywatne ASN nawet za publicznymi', 'Dodaj `replace-as`, gdy chronisz długość']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dwa zdalne oddziały używające `AS 65100` zestawiają BGP przez MPLS WAN (`AS 65000`) do stanu `Established`, ale żaden nie widzi podsieci LAN drugiego',
          causes: [
            'Zdalny PE rozgłasza `AS_PATH: 65000 65100`, a odbierający CE po cichu odrzuca UPDATE wskutek standardowej ochrony przed pętlą eBGP (`65100` jest równy lokalnemu ASN).'
          ],
          resolution: [
            'Zweryfikuj odrzucenia w `debug ip bgp updates` (`denied due to: AS-PATH contains our own AS`).',
            'Skonfiguruj `as-override` + `SoO` na PE (preferowany wzorzec) albo `allowas-in 1` na CE wraz ze ścisłym filtrowaniem prefiksów.'
          ]
        },
        {
          symptom:
            'Dwudomowy oddział natychmiast zapętla ruch między dwoma WAN PE zaraz po włączeniu `allowas-in 1`, gdy główny LAN SVI ulegnie wahnięciu',
          causes: [
            'Bez `Site-of-Origin (SoO)` PE-1 przyjmuje prefiks Branch-1 od PE-2 i odbija go z powrotem do Branch-1, gdzie `allowas-in 1` przepuszcza pętlę.'
          ],
          resolution: [
            'Nadaj identyczne `soo 65000:<site-id>` na obu interfejsach PE obsługujących oddział (lub oznaczaj specyficzną dla lokalizacji społecznością BGP filtrowaną na CE).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 8-krotne powtórzenie własnego ASN (prepend) na wyjściu może w ogóle nie przekierować ruchu przychodzącego z zapasowego ISP i co je realnie przebija?',
          a: 'Operatorzy nadrzędni oceniają `LOCAL_PREF` (Krok 2) ściśle PRZED długością `AS_PATH` (Krok 5). Jeśli klient lub peer ISP-B ustawi wyższy `LOCAL_PREF` w kierunku tego ISP — albo operator przycina zbyt długie ścieżki AS — 8x prepend nic nie zmieni. Ponadto rozgłoszenie bardziej szczegółowego `/24` przez preferowanego ISP zawsze wygrywa z agregatem `/22` niezależnie od liczby powtórzeń.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj `as-override` vs `allowas-in` przy łączeniu oddziałów współdzielących ASN `65100` i wyjaśnij, dlaczego w lokalizacjach dwudomowych `SoO` staje się obowiązkowe.',
          a: '`as-override` działa na PE i podmienia ASN klienta na ASN operatora na wyjściu, zostawiając normalną ochronę po stronie CE; `allowas-in` działa na CE i rozluźnia jego własną kontrolę pętli AS. W każdym oddziale dwudomowym oba rozwiązania osłabiają ochronę AS-Path między dwoma łączami, więc `Site-of-Origin (SoO)` jest niezbędne, by PE-1 nie odesłał tras lokalizacji z powrotem przez PE-2.',
          difficulty: 'Principal'
        },
        {
          q: 'Przy konfiguracji `neighbor 198.51.100.1 local-as 65100 no-prepend replace-as dual-as` w `router bgp 65900`, jaki dokładnie AS_PATH otrzymuje sąsiad, a co trafia do lokalnej tablicy BGP?',
          a: '`dual-as` pozwala sąsiadowi zestawić sesję na `65100` albo `65900`; `no-prepend` powstrzymuje IOS-XE przed dopisywaniem `65100` (`local-as`) do tras odbieranych **na wejściu** od sąsiada, chroniąc wewnętrzną tablicę przed wydłużeniem o +1 AS; a `replace-as` ukrywa `65900` **na wyjściu**, więc sąsiad widzi wyłącznie stary `65100` (do czasu zmiany po swojej stronie na `remote-as 65900`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zwykłe `neighbor x.x.x.x remove-private-as` potrafi czasem zostawić prywatny ASN w `AS_PATH` podczas rozgłaszania tras do ISP?',
          a: 'Standardowe `remove-private-as` przerywa usuwanie, gdy obok prywatnych ASN w ścieżce znajduje się JAKIKOLWIEK publiczny ASN (np. `65100 64512 3356` nie usunie `65100`/`64512`). Dodanie `remove-private-as all` usuwa wszystkie prywatne ASN z dowolnego miejsca ścieżki (opcjonalnie `replace-as` podmienia je na własny publiczny ASN).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozwiązywanie odrzuceń duplikatów ASN przez `as-override` + `SoO` i test migracji `local-as`',
        objectives: [
          'Zaobserwować odrzucenia pętli AS między dwoma oddziałami `AS 65100` przez centralny hub `AS 65000`.',
          'Wdrożyć `as-override` + `soo` oraz zweryfikować bezprzerwową migrację ASN za pomocą `local-as no-prepend replace-as dual-as`.'
        ],
        steps: [
          'Zestaw `CE1` (`AS 65100`) i `CE2` (`AS 65100`) przez `PE1` (`AS 65000`); sprawdź w `debug ip bgp updates` komunikat `AS-PATH contains our own AS`.',
          'Dodaj `as-override` i rozłączne wartości `soo` (`65000:101` vs `65000:102`) na `PE1`; potwierdź pełną łączność bez pętli.',
          'Zmigruj proces `CE1` z `65100` na `65900` za pomocą `local-as 65100 no-prepend replace-as dual-as` bez modyfikacji konfiguracji `PE1`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. rt-bgp-communities-std-ext-large
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-communities-std-ext-large',
    {
      title: 'Standard, Extended і Large BGP Communities (RFC 8092), добре відомі (no-export, gshut) та TE транзиту',
      designBrief:
        'Проєктуйте масштабовану сигналізацію політик BGP із 32-бітними Standard, 64-бітними Extended та 96-бітними Large Communities (RFC 8092) для 4-байтних ASN, застосовуйте добре відомі спільноти (no-export, graceful-shutdown, blackhole) і уникайте помилок стирання тегів.',
      overview:
        'Жорстке кодування статичних IP prefix-list на десятках WAN-маршрутизаторів швидко розвалюється зі зростанням мережі; BGP communities вирішують це, позначаючи префікси метаданими політик (`region`, `customer`, `backup-LP`, `RTBH`), які узгоджено обробляються на межах апстріму. Оскільки застарілі 32-бітні Standard Communities (`AA:NN`) не вміщують 4-байтні ASN без колізій, сучасні мережі поєднують Standard/Well-Known (`no-export`, `65535:0` `graceful-shutdown`, `65535:666` `BLACKHOLE`), 64-бітні Extended Communities (VPN Route-Targets/SoO) і 96-бітні Large Communities (`RFC 8092`).',
      keyConcepts: [
        {
          term: 'Standard Communities (`AA:NN`) і типове відкидання при `send-community`',
          detail:
            '32-бітний атрибут `COMMUNITIES`, форматований через `ip bgp-community new-format` (`65100:200` замість сирого 32-бітного числа). КРИТИЧНА ПОВЕДІНКА IOS-XE ЗА ЗАМОВЧУВАННЯМ: BGP видаляє ВСІ спільноти на виході, якщо всередині address-family не задано `neighbor <ip> send-community [standard | extended | large | both | all]`!'
        },
        {
          term: 'Добре відомі спільноти (`no-export`, `no-advertise`, `local-as`, `gshut`, `blackhole`)',
          detail:
            '`no-export` (`65535:65281`) блокує анонс за межі локальної AS (передається в iBGP/confed); `no-advertise` (`65535:65282`) зупиняє анонс до БУДЬ-ЯКОГО піра BGP (навіть iBGP); `local-as` (`65535:65283`) не виходить за межі суб-AS конфедерації; `graceful-shutdown` (`65535:0`, RFC 8326) просить сусідів знизити LP перед плановим обслуговуванням; `blackhole` (`65535:666`, RFC 7999) запускає апстрім-фільтрацію DDoS у Null0 на рівні провайдера.'
        },
        {
          term: 'Extended Communities (64-бітні: RT, SoO, Link Bandwidth і Cost)',
          detail:
            '64-бітні атрибути (`Type:GlobalAdmin:LocalAdmin`), структуровані для VPN Route Targets (`RT:65000:10`), `Site-of-Origin (SoO)`, `Link Bandwidth` (нерівномірне балансування) та `Cost Community` (`poi igp` для EIGRP-over-MPLS).'
        },
        {
          term: 'Large BGP Communities (`RFC 8092`: 96-бітний формат `GA:LD1:LD2`)',
          detail:
            'Стандартний `AA:NN` має 16-бітні поля, у які фізично не вміщується 4-байтний ASN на кшталт `4200000100` разом із кодом дії. Large Communities виділяють три 32-бітні беззнакові цілі (`GlobalAdmin:LocalData1:LocalData2`, наприклад `4200000100:1:200`), нативно підтримуючи 4-байтні ASN для TE провайдерів (`action:target-ASN`) без колізій.'
        },
        {
          term: 'Пастка відсутності `additive` та гігієна `set comm-list ... delete`',
          detail:
            'Виклик `set community 65100:100` у `route-map` **перезаписує** всі наявні спільноти маршруту — стираючи вхідні `no-export` або клієнтські теги! Завжди додавайте `additive` (`set community 65100:100 additive`) і завжди очищайте внутрішні інженерні спільноти на межах eBGP через `set comm-list CL_INTERNAL delete`.'
        }
      ],
      architectureDetails: [
        'Архітектура: увімкніть `ip bgp-community new-format` глобально, передавайте `send-community all` (Standard + Extended + Large) внутрішнім сусідам і RR та суворо знімайте внутрішні спільноти на виході до ISP, залишаючи виключно авторизовані TE/RTBH/well-known спільноти.',
        'Пояснення для співбесіди: чітко розрізняйте `no-export` і `no-advertise`: `no-export` вільно поширюється на всіх iBGP-пірів і Route Reflectors усередині вашої AS (щоб кожен внутрішній прикордонний роутер бачив префікс, наприклад із IXP), зупиняючись лише на межі eBGP; `no-advertise` замикає префікс суворо на одному маршрутизаторі-отримувачі.',
        'Передумови та обмеження платформи: перед відправкою `BLACKHOLE` (`65535:666`) або TE-спільнот (`ISP-ASN:70`) до ISP звірте точну мінімальну маску, дозволену оператором (багато операторів пропускають `/32` ЛИШЕ з тегом `65535:666`, відхиляючи інші префікси `>/24`). Переконайтеся, що IOS-XE 17.x підтримує `ip large-community-list` і прапорці `send-community` для `large` при пірингу з 4-байтними ASN.',
        'Попередження про операційний ризик: пропуск `additive` на внутрішньому Route Reflector чи хабі в `route-map` тихо знищує теги `no-export` або `SoO` — що може злити приватні маршрути партнерів у публічний Інтернет або вимкнути захист від петель MPLS. Не менш небезпечно приймати зовнішні маршрути з неперевіреними спільнотами вашої власної AS без очищення їх на вході: сторонні зможуть підміняти ваш внутрішній LP!',
        'Детермінований відкат: перевірте `show bgp ipv4 unicast <prefix>` перед зміною списків спільнот. Щоб відновити перезаписані теги або зупинити небажаний витік, додайте чи приберіть `additive` або `set comm-list ... delete` у `route-map` та виконайте неруйнівний `clear ip bgp <peer> soft in` / `soft out`.'
      ],
      cliTitles: [
        'Політика IOS-XE для Standard, Large Community (RFC 8092), очищення та безпечного `additive`',
        'Перевірка Standard і Large Communities + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` підтверджує збереження обох тегів `Community: 65100:500 no-export` та `Large Community: 4200001000:10:2` разом (завдяки `additive`), а також показує, що `no-export` блокує анонс зовнішнім eBGP-пірам, дозволяючи внутрішнє поширення через iBGP.',
      comparisonTable: {
        title: 'Типи BGP Communities та семантика добре відомих значень',
        headers: ['Тип / Добре відоме значення', 'Розрядність і формат', 'Основне інженерне застосування', 'Область поширення'],
        rows: [
          ['Standard Community', '32-бітна (`ASN:Value`)', 'Теги LP/prepend/регіону для 2-байтних ASN', 'Транзитивна, якщо увімкнено `send-community`'],
          ['Extended Community', '64-бітна (`Type:GA:LA`)', 'VPN `RT`, `SoO`, `Link-BW`, `Cost`', 'Транзитивна/нетранзитивна за підтипом'],
          ['Large Community (RFC 8092)', '96-бітна (`GA:LD1:LD2`)', 'TE для 4-байтних ASN без кодування бітів', 'Транзитивна за `send-community large`'],
          ['`no-export` (`65535:65281`)', '32-бітна Well-Known', 'Утримання маршрутів IXP/партнерів у межах AS', 'Увесь iBGP/confed; блокується на eBGP'],
          ['`no-advertise` (`65535:65282`)', '32-бітна Well-Known', 'Локальна фіксація host/RTBH на роутері', 'Ніколи не анонсується жодному піру BGP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Прикордонний маршрутизатор позначає маршрути ISP-A тегом `65100:200` на вході, але `CORE-RTR` у тій самій AS бачить нуль спільнот на цих маршрутах',
          causes: [
            'На прикордонному маршрутизаторі в налаштуваннях iBGP-сусіда пропущено `neighbor 10.255.0.2 send-community` (або `send-community both`), через що IOS-XE типово обрізає спільноти.'
          ],
          resolution: [
            'Додайте `neighbor <ip> send-community both` (і `large` для RFC 8092) всередині `address-family ipv4 unicast` на всіх ASBR та Route Reflectors.',
            'Виконайте `clear ip bgp <peer> soft out` і перевірте появу `Community:` на `CORE-RTR`.'
          ]
        },
        {
          symptom:
            'Клієнтський маршрут DDoS blackhole `/32` (`65535:666`) зникає або втрачає захист `no-export` після проходження крізь `route-map` хаба',
          causes: [
            '`route-map` хаба містить `set community 65100:999` БЕЗ ключового слова `additive`, що стирає вхідні теги `65535:666` / `no-export`.'
          ],
          resolution: [
            'Додайте `additive` до кожного правила `set community` і `set large-community`, яке має зберігати попередні теги, та запустіть `clear ip bgp * soft out`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому IETF запровадила Large BGP Communities (RFC 8092), коли вже існували 64-бітні Extended Communities?',
          a: 'Стандартні 32-бітні спільноти (`16:16`) не вміщують 4-байтний ASN (`>65535`), а 64-бітні Extended Communities залишають лише тісне 2-байтне поле Local Administrator при зберіганні 4-байтного ASN — що ламає звичні схеми TE `action:target-ASN`. Large Communities (`32:32:32`) чисто надають місце і для ASN оператора, і для двох повних 32-бітних полів даних.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо підприємство приймає спільноти керування Local-Preference від клієнтів (`65100:80`), але забуває очищати їх на вході від недовірених транзитних пірів?',
          a: 'Будь-який зовнішній пір зможе вкинути `65100:80` або `65100:250` у вашу AS та віддалено маніпулювати внутрішнім Local-Preference чи навіть викликати внутрішні скидання RTBH (`65535:666`)! Завжди витирайте власний простір спільнот (`set comm-list CL_OUR_TAGS delete`) на вході кожної зовнішньої межі довіри.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть точну різницю між добре відомими BGP-спільнотами `no-export`, `no-advertise` та `local-as`.',
          a: '`no-advertise` блокує переоголошення БУДЬ-ЯКОМУ сусіду BGP (iBGP чи eBGP). `no-export` дозволяє поширення крізь iBGP та Route Reflectors усередині вашої AS (включно з суб-AS конфедерації), але блокує справжній зовнішній eBGP-анонс. `local-as` (`no-export-subconfed`) зупиняє анонс навіть через eBGP-лінки між суб-AS усередині конфедерації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому налаштування `set community 65100:100` без `additive` спричиняє раптові регресії політик на Route Reflector або маршрутизаторі агрегації?',
          a: 'Без `additive` команда `set community` повністю замінює весь наявний атрибут `COMMUNITIES` — тихо знищуючи раніше додані `no-export`, `BLACKHOLE` або клієнтські регіональні теги. Завжди додавайте `additive`, якщо тільки не ставите за мету повне обнулення тегів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Застосування `additive`, очищення внутрішніх спільнот та сигналізація Large Community',
        objectives: [
          'Продемонструвати типове видалення спільнот на виході та виправлення через `send-community all`.',
          'Перевірити область дії `no-export` проти `no-advertise` і протестувати `CL_STRIP_INTERNAL delete` на межі eBGP.'
        ],
        steps: [
          'Позначте `192.0.2.0/24` тегами `65100:500 no-export` і Large Community `4200001000:1:200` на `R1` без `send-community` у бік `R2`; переконайтеся, що теги зникають на `R2`.',
          'Увімкніть `send-community both` і `send-community large` на `R1 -> R2`; перевірте прибуття тегів на `R2` (`iBGP`), тоді як `no-export` блокує `R2 -> ISP1` (`eBGP`).',
          'Перевірте, що `route-map` без `additive` затирає теги, і поверніть `additive` разом із `set comm-list ... delete` для внутрішніх тегів.'
        ]
      }
    },
    {
      title: 'Standard, Extended i Large BGP Communities (RFC 8092), dobrze znane (no-export, gshut) oraz TE tranzytu',
      designBrief:
        'Projektuj skalowalną sygnalizację polityk BGP z 32-bitowymi Standard, 64-bitowymi Extended i 96-bitowymi Large Communities (RFC 8092) dla 4-bajtowych ASN, egzekwuj dobrze znane społeczności (no-export, graceful-shutdown, blackhole) oraz unikaj przypadkowego nadpisania tagów.',
      overview:
        'Wpisywanie statycznych list prefiksów na dziesiątkach routerów WAN załamuje się operacyjnie wraz ze wzrostem sieci; społeczności BGP rozwiązują to poprzez oznaczanie prefiksów metadanymi polityk (`region`, `customer`, `backup-LP`, `RTBH`) interpretowanymi spójnie na styku operatorskim. Ponieważ starsze 32-bitowe Standard Communities (`AA:NN`) nie mieszczą 4-bajtowych ASN bez kolizji, nowoczesne sieci łączą Standard/Well-Known (`no-export`, `65535:0` `graceful-shutdown`, `65535:666` `BLACKHOLE`), 64-bitowe Extended Communities (VPN Route-Targets/SoO) oraz 96-bitowe Large Communities (`RFC 8092`).',
      keyConcepts: [
        {
          term: 'Standard Communities (`AA:NN`) i domyślne usuwanie bez `send-community`',
          detail:
            '32-bitowy atrybut `COMMUNITIES` formatowany przez `ip bgp-community new-format` (`65100:200` zamiast surowej liczby 32-bitowej). KRYTYCZNE DOMYŚLNE ZACHOWANIE IOS-XE: BGP usuwa WSZYSTKIE społeczności na wyjściu, dopóki wewnątrz address-family nie ustawisz `neighbor <ip> send-community [standard | extended | large | both | all]`!'
        },
        {
          term: 'Dobrze znane społeczności (`no-export`, `no-advertise`, `local-as`, `gshut`, `blackhole`)',
          detail:
            '`no-export` (`65535:65281`) blokuje rozgłaszanie poza lokalny AS (przechodzi w iBGP/confed); `no-advertise` (`65535:65282`) blokuje rozgłaszanie do DOWOLNEGO sąsiada BGP (nawet iBGP); `local-as` (`65535:65283`) nie opuszcza sub-AS konfederacji; `graceful-shutdown` (`65535:0`, RFC 8326) prosi peerów o obniżenie LP przed planowanymi pracami; `blackhole` (`65535:666`, RFC 7999) uruchamia nadrzędne wycinanie DDoS do Null0 u operatora.'
        },
        {
          term: 'Extended Communities (64-bitowe: RT, SoO, Link Bandwidth i Cost)',
          detail:
            '64-bitowe atrybuty (`Type:GlobalAdmin:LocalAdmin`) ustrukturyzowane dla VPN Route Targets (`RT:65000:10`), `Site-of-Origin (SoO)`, `Link Bandwidth` (nierównokosztowy multipath) oraz `Cost Community` (`poi igp` dla EIGRP-over-MPLS).'
        },
        {
          term: 'Large BGP Communities (`RFC 8092`: 96-bitowy zapis `GA:LD1:LD2`)',
          detail:
            'Standardowe `AA:NN` mają 16-bitowe pola, które nie pomieszczą 4-bajtowego ASN np. `4200000100` obok kodu akcji. Large Communities przydzielają trzy 32-bitowe liczby całkowite bez znaku (`GlobalAdmin:LocalData1:LocalData2`, np. `4200000100:1:200`), natywnie wspierając 4-bajtowe ASN w inżynierii ruchu u operatorów (`action:target-ASN`) bez kolizji.'
        },
        {
          term: 'Pułapka braku `additive` oraz higiena `set comm-list ... delete`',
          detail:
            'Wywołanie `set community 65100:100` w `route-map` **nadpisuje** wszystkie obecne społeczności na trasie — czyszcząc wcześniejsze `no-export` czy tagi klientów! Zawsze dopisuj `additive` (`set community 65100:100 additive`) i zawsze usuwaj wewnętrzne społeczności na stykach eBGP przez `set comm-list CL_INTERNAL delete`.'
        }
      ],
      architectureDetails: [
        'Architektura: włącz `ip bgp-community new-format` globalnie, przekazuj `send-community all` (Standard + Extended + Large) do peerów wewnętrznych i RR, a na wyjściu do operatorów ISP bezwzględnie usuwaj społeczności wewnętrzne, pozostawiając tylko jawnie autoryzowane tagi TE/RTBH/well-known.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: wyraźnie rozróżniaj `no-export` od `no-advertise`: `no-export` rozprzestrzenia się do wszystkich sąsiadów iBGP i Route Reflectorów w Twoim AS (aby każdy brzeg znał np. prefiks z IXP), zatrzymując się dopiero na styku eBGP; `no-advertise` zamyka prefiks wyłącznie na pojedynczym odbierającym routerze.',
        'Warunki wstępne i ograniczenia platformy: przed wysłaniem `BLACKHOLE` (`65535:666`) lub tagów TE (`ISP-ASN:70`) do operatora sprawdź jego minimalną akceptowaną długość prefiksu (wielu operatorów przyjmuje `/32` WYŁĄCZNIE z tagiem `65535:666`, odrzucając inne prefiksy `>/24`). Zweryfikuj wsparcie `ip large-community-list` oraz flag `send-community` dla `large` w IOS-XE 17.x przy peeringu z 4-bajtowymi ASN.',
        'Ostrzeżenie o ryzyku operacyjnym: pominięcie `additive` na wewnętrznym Route Reflectorze lub hubie w `route-map` po cichu kasuje znaczniki `no-export` albo `SoO` — potencjalnie wypuszczając prywatne trasy partnerów do publicznego Internetu lub wyłączając ochronę przed pętlami MPLS. Równie groźne jest przyjmowanie zewnętrznych prefiksów bez wyczyszczenia własnej przestrzeni społeczności na wejściu, co pozwala obcym manipulować Twoim wewnętrznym LP!',
        'Deterministyczny rollback: przed edycją list społeczności zweryfikuj `show bgp ipv4 unicast <prefix>`. Aby odzyskać nadpisane tagi lub zatrzymać przypadkowy wyciek, dopisz albo usuń `additive` bądź `set comm-list ... delete` w `route-map` i wykonaj nieinwazyjne `clear ip bgp <peer> soft in` / `soft out`.'
      ],
      cliTitles: [
        'Polityka IOS-XE dla Standard, Large Community (RFC 8092), czyszczenia i bezpiecznego `additive`',
        'Weryfikacja Standard i Large Communities + symulowany wynik IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` potwierdza łączne zachowanie zarówno `Community: 65100:500 no-export`, jak i `Large Community: 4200001000:10:2` (dzięki `additive`), a ponadto dowodzi, że `no-export` powstrzymuje rozgłaszanie do zewnętrznych peerów eBGP przy pełnym przekazywaniu w iBGP.',
      comparisonTable: {
        title: 'Porównanie typów BGP Communities i semantyki wartości dobrze znanych',
        headers: ['Typ / Wartość dobrze znana', 'Szerokość i format', 'Główne zastosowanie inżynierskie', 'Zasięg rozgłaszania'],
        rows: [
          ['Standard Community', '32-bitowa (`ASN:Value`)', 'Tagi LP/prepend/regionu dla 2-bajtowych ASN', 'Przechodnia przy włączonym `send-community`'],
          ['Extended Community', '64-bitowa (`Type:GA:LA`)', 'VPN `RT`, `SoO`, `Link-BW`, `Cost`', 'Przechodnia/nieprzechodnia wg podtypu'],
          ['Large Community (RFC 8092)', '96-bitowa (`GA:LD1:LD2`)', 'TE dla 4-bajtowych ASN bez upychania bitów', 'Przechodnia przy `send-community large`'],
          ['`no-export` (`65535:65281`)', '32-bitowa Well-Known', 'Utrzymanie tras IXP/partnerów wewnątrz AS', 'Całe iBGP/confed; blokowana na eBGP'],
          ['`no-advertise` (`65535:65282`)', '32-bitowa Well-Known', 'Lokalne przypięcie hosta/RTBH na routerze', 'Nigdy nie wysyłana żadnemu peerowi BGP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Router brzegowy oznacza trasy z ISP-A tagiem `65100:200` na wejściu, lecz `CORE-RTR` w tym samym AS nie widzi żadnych społeczności na tych trasach',
          causes: [
            'W konfiguracji sąsiada iBGP na routerze brzegowym pominięto `neighbor 10.255.0.2 send-community` (lub `send-community both`), przez co IOS-XE domyślnie usuwa społeczności.'
          ],
          resolution: [
            'Dodaj `neighbor <ip> send-community both` (oraz `large` dla RFC 8092) wewnątrz `address-family ipv4 unicast` na wszystkich ASBR i Route Reflectorach.',
            'Wykonaj `clear ip bgp <peer> soft out` i potwierdź pojawienie się `Community:` na `CORE-RTR`.'
          ]
        },
        {
          symptom:
            'Kliencka trasa DDoS blackhole `/32` (`65535:666`) znika lub traci ochronę `no-export` po przejściu przez `route-map` na hubie',
          causes: [
            '`route-map` na hubie użył `set community 65100:999` BEZ słowa kluczowego `additive`, kasując przychodzące znaczniki `65535:666` / `no-export`.'
          ],
          resolution: [
            'Dopisz `additive` do każdej klauzuli `set community` i `set large-community` mającej zachować wcześniejsze tagi, a następnie wykonaj `clear ip bgp * soft out`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego IETF wprowadził Large BGP Communities (RFC 8092), skoro istniały już 64-bitowe Extended Communities?',
          a: 'Standardowe 32-bitowe społeczności (`16:16`) nie mieszczą 4-bajtowego ASN (`>65535`), a 64-bitowe Extended Communities zostawiają jedynie ciasne 2-bajtowe pole Local Administrator przy przechowywaniu 4-bajtowego ASN — co łamie schematy TE `action:target-ASN`. Large Communities (`32:32:32`) czysto mieszczą zarówno ASN operatora, jak i dwa pełne 32-bitowe pola danych.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, jeśli organizacja przyjmuje od klientów społeczności sterujące Local-Preference (`65100:80`), lecz zapomni czyścić je na wejściu z niezaufanych styków tranzytowych?',
          a: 'Dowolny zewnętrzny peer może wstrzyknąć `65100:80` lub `65100:250` do Twojego AS i zdalnie manipulować wewnętrznym Local-Preference albo wyzwolić wewnętrzne zrzuty RTBH (`65535:666`)! Zawsze wycinaj własną przestrzeń społeczności (`set comm-list CL_OUR_TAGS delete`) na wejściu każdej zewnętrznej granicy zaufania.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij dokładną różnicę między dobrze znanymi społecznościami BGP `no-export`, `no-advertise` oraz `local-as`.',
          a: '`no-advertise` blokuje dalsze rozgłaszanie do DOWOLNEGO sąsiada BGP (iBGP i eBGP). `no-export` dopuszcza propagację w iBGP oraz przez Route Reflectory wewnątrz własnego AS (włącznie z podsystemami konfederacji), ale blokuje wyjście przez zewnętrzny eBGP. `local-as` (`no-export-subconfed`) blokuje rozgłaszanie nawet przez łącza eBGP między podsystemami wewnątrz konfederacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego konfiguracja `set community 65100:100` bez `additive` powoduje nagłe regresje polityk produkcyjnych na Route Reflectorze lub routerze agregującym?',
          a: 'Bez `additive` instrukcja `set community` zastępuje cały istniejący atrybut `COMMUNITIES` — po cichu usuwając wcześniej nadane tagi `no-export`, `BLACKHOLE` czy regionalne tagi klientów. Zawsze łącz `set community` z `additive`, chyba że celowo resetujesz wszystkie znaczniki.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie `additive`, czyszczenie wewnętrznych społeczności i sygnalizacja Large Community',
        objectives: [
          'Zademonstrować domyślne usuwanie społeczności na wyjściu i naprawę przez `send-community all`.',
          'Udowodnić zasięg `no-export` vs `no-advertise` i przetestować `CL_STRIP_INTERNAL delete` na brzegu eBGP.'
        ],
        steps: [
          'Oznacz `192.0.2.0/24` za pomocą `65100:500 no-export` oraz Large Community `4200001000:1:200` na `R1` bez `send-community` do `R2`; potwierdź zniknięcie tagów na `R2`.',
          'Włącz `send-community both` i `send-community large` na `R1 -> R2`; zweryfikuj dotarcie tagów na `R2` (`iBGP`), podczas gdy `no-export` blokuje `R2 -> ISP1` (`eBGP`).',
          'Sprawdź, że `route-map` bez `additive` kasuje tagi, a następnie przywróć `additive` wraz z `set comm-list ... delete` dla tagów wewnętrznych.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. rt-bgp-route-reflectors-clusters
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-route-reflectors-clusters',
    {
      title: 'Масштабування Route Reflector, ORIGINATOR_ID, CLUSTER_LIST, субоптимальний Hot-Potato та Diverse-Path',
      designBrief:
        'Усувайте обмеження повної сітки iBGP N*(N-1)/2 через Route Reflectors (RFC 4456), запобігайте петлям відбиття за допомогою ORIGINATOR_ID і CLUSTER_LIST, узгоджуйте топології спільних та окремих cluster-id і розвʼязуйте проблему приховування шляхів та неоптимального hot-potato.',
      overview:
        'Route Reflectors (RFC 4456) замінюють повну сітку iBGP `N*(N-1)/2` зіркоподібним віддзеркаленням, скорочуючи кількість сесій зі 4 950 до 200 для 100 маршрутизаторів. Проте невдало спроєктовані RR породжують два підступні архітектурні збої: петлі або ізоляцію сегментів у разі колізії чи асиметрії `cluster-id`, а також субоптимальну маршрутизацію й приховування шляхів, адже центральний RR оцінює Крок 9 (метрику IGP) зі *своєї* точки зору та віддає клієнтам лише ОДИН шлях.',
      keyConcepts: [
        {
          term: 'Матриця віддзеркалення RFC 4456 (правила для Client і Non-Client)',
          detail:
            '1) Від **eBGP**-сусіда -> віддзеркалювати ВСІМ клієнтам і не-клієнтам; 2) Від **Route Reflector Client** -> віддзеркалювати ВСІМ іншим клієнтам, не-клієнтам та eBGP-пірам; 3) Від **Non-Client iBGP**-піра -> віддзеркалювати ЛИШЕ **клієнтам** та eBGP-пірам (НІКОЛИ іншим не-клієнтам, зберігаючи стандартний split-horizon iBGP у ядрі не-клієнтів).'
        },
        {
          term: 'Запобігання петлям через `ORIGINATOR_ID` і `CLUSTER_LIST`',
          detail:
            'Оскільки RR порушує звичний split-horizon iBGP, RFC 4456 додає два нетранзитивні атрибути: `ORIGINATOR_ID` (встановлюється першим RR у BGP RID iBGP-джерела маршруту; кожен роутер, побачивши власний RID, відкидає маршрут) і `CLUSTER_LIST` (кожен RR додає свій 4-байтний `bgp cluster-id`; кожен RR, побачивши власний `cluster-id` у списку, відкидає UPDATE).'
        },
        {
          term: 'Спільний `cluster-id` (пара в одному PoP) проти окремого `cluster-id` (регіони/ієрархія)',
          detail:
            'У межах ОДНОГО PoP однаковий `bgp cluster-id` на RR-1 і RR-2 не дає RR-1 зберігати зайві віддзеркалення від RR-2 (економлячи памʼять RIB на ядрах із 1M маршрутів) — ЗА УМОВИ, що RR-1 і RR-2 мають ідентичний набір клієнтів. Якщо RR-1 втратить сесію до клієнта, поки RR-2 її тримає, спільний `cluster-id` змусить RR-1 відкидати маршрут клієнта від RR-2! За різних сіток підключення чи в різних регіонах призначайте **унікальні** `cluster-id` (типово = Router-ID) і зʼєднуйте RR між собою.'
        },
        {
          term: 'Приховування шляхів на RR та субоптимальний перекіс Hot-Potato',
          detail:
            'Припустімо, West-Edge і East-Edge обидва анонсують `0.0.0.0/0` у східний RR. RR виконує Крок 9 (метрику IGP) від **East-RR**, обирає East-Edge і віддає West-Client ЛИШЕ шлях East-Edge — змушуючи західний трафік гнатися через увесь континент замість локального виходу через West-Edge!'
        },
        {
          term: 'Рішення: `bgp best-external`, `diverse-path`, `ORR` і `Add-Path`',
          detail:
            '1) **Optimal Route Reflection (`bgp optimal-route-reflection` / ORR)** дозволяє RR обчислювати IGP SPF з погляду *клієнта*; 2) **Diverse-Path (`bgp additional-paths` / тіньовий RR)** або **Add-Path (RFC 7911)** доставляє клієнтам і основний, і резервний шляхи; 3) **`bgp best-external`** змушує резервний прикордонний роутер анонсувати локальний eBGP-шлях на RR, навіть коли сам він обирає основний вихід через iBGP.'
        }
      ],
      architectureDetails: [
        'Архітектура: розгортайте резервовані out-of-path Route Reflectors (`RR1`, `RR2`) на виділених віртуальних/фізичних вузлах керування (або Catalyst 8500/CSR/XRV9k), тримайте їх ПОЗА транзитною площиною даних, НІКОЛИ не ставте на них `next-hop-self` і застосовуйте `bgp best-external` + Add-Path або ORR там, де важлива регіональна симетрія hot-potato.',
        'Пояснення для співбесіди: поясніть, чому два RR в одному PoP зі спільним `bgp cluster-id 10.0.0.1` ПОВИННІ мати пряму сесію з кожним клієнтом І прямий звʼязок між собою: якщо клієнт утратить сесію до RR-1, залишаючись підключеним до RR-2, RR-1 відхилить віддзеркалення маршрутів цього клієнта від RR-2, бо `10.0.0.1` збігається з власним `cluster-id` RR-1 — створюючи часткову чорну діру для будь-кого, хто підключений лише до RR-1!',
        'Передумови та обмеження платформи: виділені Route Reflectors із повними інтернет-таблицями (`~1M IPv4 + 210k IPv6`) вимагають великого обсягу DRAM (`8–16 GB+` на Catalyst 8500/ASR1K/vRR) та `table-map` або `no bgp route-install` (вибіркове завантаження RIB), якщо працюють на комутаторах на кшталт Catalyst 9500, де UADP FIB TCAM не вміщує повний DFZ.',
        'Попередження про операційний ризик: налаштування `neighbor <client> next-hop-self all` або неузгоджена зміна `AS_PATH`/`LOCAL_PREF` між RR-1 і RR-2 спричиняє безперервну осциляцію або затягує гігабіти транзиту через керуючі вузли RR. Памʼятайте також, що Крок 12 (довжина `CLUSTER_LIST`) є критерієм вибору — різна глибина ієрархії RR може ненавмисно викривити маршрутизацію.',
        'Детермінований відкат: тримайте резервні копії конфігурації кластерів та пірів RR. Щоб відновитися після партиціонування через спільний `cluster-id` чи помилкового перезапису next-hop без розриву сесій клієнтів, поверніть унікальні `bgp cluster-id` або видаліть `next-hop-self`, виконавши `clear ip bgp * soft out`.'
      ],
      cliTitles: [
        'Route Reflector IOS-XE із Cluster-ID, Best-External і захистом Diverse-Path',
        'Перевірка ORIGINATOR_ID, CLUSTER_LIST і змодельований вивід віддзеркалення IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` на `EDGE-CLIENT3` доводить, що RR `10.255.0.101` зберіг оригінальні next-hop прикордонних роутерів (`10.255.0.1` і `10.255.0.2`) без перезапису `next-hop-self`, додав `Originator:` та `Cluster list: 10.255.0.101` і доставив ОБИДВА шляхи — основний (`pathid: 1`) і резервний (`pathid: 2`) через Add-Path.',
      comparisonTable: {
        title: 'Розвʼязання приховування шляхів Route Reflector та перекосу Hot-Potato',
        headers: ['Рішення', 'Механізм', 'Переваги', 'Обмеження / Вимога'],
        rows: [
          ['Спільний `cluster-id`', 'Обидва RR у PoP мають один `cluster-id`', 'Відкидає дублікати від RR (економія RAM)', 'Потрібне ідентичне підключення всіх клієнтів до обох RR'],
          ['`bgp best-external`', 'Прикордонний вузол шле локальний eBGP навіть при перемозі iBGP', 'Не дає резерву приховувати свій вихід ISP', 'Потребує Add-Path або унікального RD на RR для поширення'],
          ['Add-Path (RFC 7911)', '4-байтний Path-ID для NLRI від RR до клієнта', 'Клієнти бачать основний і резервний виходи напряму', 'Зміна capability скидає сесії; потрібна підтримка обох боків'],
          ['Diverse-Path Shadow RR', 'Другий RR обирає виключно 2-й найкращий шлях', 'Працює зі старими клієнтами без Add-Path', 'Подвоює сесії віддзеркалення; максимум 2 шляхи']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після втрати сесії клієнта `R4` до `RR-1` (збереження звʼязку з `RR-2`) інші клієнти, підключені ЛИШЕ до `RR-1`, втрачають звʼязність із префіксами `R4`, попри `Established` між `RR-1 <-> RR-2`',
          causes: [
            '`RR-1` і `RR-2` мають спільний `bgp cluster-id`, тому `RR-1` відхиляє віддзеркалені `RR-2` оновлення для `R4`, оскільки в `CLUSTER_LIST` міститься власний cluster ID маршрутизатора `RR-1`.'
          ],
          resolution: [
            'Або забезпечте стабільні резервні сесії кожного клієнта до ОБОХ `RR-1` та `RR-2` (усунувши збій лінка до `RR-1`), АБО призначте унікальні `bgp cluster-id` на `RR-1` та `RR-2` (типові RID) за часткового підключення.'
          ]
        },
        {
          symptom:
            'Трафік філії на західному узбережжі прямує крізь WAN до виходу ISP на східному узбережжі, хоча західний прикордонний роутер має ідентичний локальний вихід до ISP',
          causes: [
            'Центральний східний RR оцінив Крок 9 (метрику IGP) зі східної точки, обрав East-Edge найкращим і придушив віддзеркалення виходу West-Edge.'
          ],
          resolution: [
            'Розгорніть `Add-Path` (`advertise additional-paths all` / `best 2`) на RR, щоб West-Client отримував обидва шляхи й сам оцінював Крок 9 локально, або впровадьте регіональні RR / Optimal Route Reflection (ORR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Згідно з RFC 4456, чому Route Reflector ніколи не віддзеркалює маршрути, отримані від одного non-client iBGP-сусіда, до іншого non-client iBGP-сусіда?',
          a: 'Non-client піри утворюють класичну повну сітку ядра (включно з між-RR сесіями). Віддзеркалення між non-client порушило б split-horizon iBGP в ядрі без гарантії деревоподібної ієрархії клієнтів — натомість non-client мають формувати повну сітку (або взаємодіяти через верхній рівень RR), а їхні маршрути відбиваються суворо вниз до клієнтів.',
          difficulty: 'Senior'
        },
        {
          q: 'Який саме збій виникає, коли два RR мають однаковий `bgp cluster-id`, а один клієнт втрачає TCP-сесію з RR-1, залишаючись підключеним до RR-2?',
          a: 'RR-2 віддзеркалює маршрути клієнта на RR-1 зі спільним `cluster-id` в `CLUSTER_LIST`. RR-1 бачить власний `cluster-id` і відкидає ці оновлення згідно з захистом від петель! Будь-який вузол, підключений лише до RR-1 — як і сам RR-1 — втрачає досяжність до цього клієнта до відновлення прямих сесій або призначення унікальних `cluster-id`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як `ORIGINATOR_ID` запобігає петлі маршрутизації, якщо клієнт Route Reflector помилково встановить пряму iBGP-сесію з іншим клієнтом і зациклить маршрут?',
          a: 'Перший RR записує в `ORIGINATOR_ID` BGP Router-ID внутрішнього вузла, який увів маршрут в AS. Якщо такий віддзеркалений маршрут будь-яким шляхом повернеться назад до початкового маршрутизатора, той виявить власний RID у полі `ORIGINATOR_ID` і миттєво відхилить UPDATE.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому самого лише `bgp best-external` недостатньо, щоб усунути приховування резервного шляху за одношляховим Route Reflector?',
          a: '`bgp best-external` змушує резервний прикордонний роутер (`EDGE-2`) надіслати свій eBGP-шлях на RR, навіть коли сам `EDGE-2` віддає перевагу `EDGE-1` через iBGP. Однак за замовчуванням RR усе одно обирає лише ОДИН найкращий шлях (`EDGE-1`) і не передає `EDGE-2` клієнтам — доки ви не поєднаєте `best-external` із `Add-Path`, `Diverse-Path` або унікальними VPNv4 Route Distinguishers.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка партиціонування при спільному vs унікальному Cluster-ID та Add-Path за RR',
        objectives: [
          'Спостерігати відкидання через `CLUSTER_LIST`, коли RR зі спільним `cluster-id` зазнають асиметричного збою клієнта.',
          'Налаштувати `bgp best-external` + `Add-Path`, щоб клієнти отримували обидва виходи ASBR.'
        ],
        steps: [
          'Налаштуйте `RR1` і `RR2` із однаковим `bgp cluster-id 10.255.0.250` і клієнтом `C1`; вимкніть `C1<->RR1`, залишивши `C1<->RR2`, та переконайтеся, що маршрути `C1` зникають на `RR1`.',
          'Зніміть спільний `cluster-id` (поверніть унікальні RID) і підтвердьте, що `RR1` одразу приймає маршрути `C1` через `RR2` із `CLUSTER_LIST` довжини 2.',
          'Увімкніть `bgp best-external` на резервному `EDGE2` і `additional-paths` на `RR1`; переконайтеся, що клієнт бачить обидва виходи.'
        ]
      }
    },
    {
      title: 'Skalowanie Route Reflectorów, ORIGINATOR_ID, CLUSTER_LIST, suboptymalny Hot-Potato i Diverse-Path',
      designBrief:
        'Wyeliminuj ograniczenia pełnej siatki iBGP N*(N-1)/2 za pomocą Route Reflectorów (RFC 4456), zapobiegaj pętlom przez ORIGINATOR_ID i CLUSTER_LIST, dopasuj wspólne vs rozdzielne cluster-id oraz rozwiąż ukrywanie ścieżek i suboptymalny hot-potato.',
      overview:
        'Route Reflectory (RFC 4456) zastępują pełną siatkę iBGP `N*(N-1)/2` hierarchicznym odbijaniem tras, redukując liczbę sesji ze 4 950 do 200 przy 100 routerach. Jednak źle zaprojektowane RR wprowadzają dwie podstępne awarie architektoniczne: pętle lub czarne dziury przy kolizjach i asymetrii `cluster-id` oraz suboptymalny routing / ukrywanie ścieżek, ponieważ centralny RR ocenia Krok 9 (koszt IGP) ze *swojej* perspektywy i rozgłasza klientom wyłącznie JEDNĄ ścieżkę.',
      keyConcepts: [
        {
          term: 'Macierz odbijania RFC 4456 (reguły Client vs Non-Client)',
          detail:
            '1) Od sąsiada **eBGP** -> odbij do WSZYSTKICH klientów i non-clientów; 2) Od **Route Reflector Client** -> odbij do WSZYSTKICH pozostałych klientów, non-clientów oraz eBGP; 3) Od **Non-Client iBGP** -> odbij WYŁĄCZNIE do **klientów** i eBGP (NIGDY do innych non-clientów, zachowując standardowe iBGP split-horizon w rdzeniu non-client).'
        },
        {
          term: 'Ochrona przed pętlami: `ORIGINATOR_ID` oraz `CLUSTER_LIST`',
          detail:
            'Ponieważ RR łamie klasyczne split-horizon iBGP, RFC 4456 dodaje dwa nieprzechodnie atrybuty: `ORIGINATOR_ID` (wpisywany przez pierwszy RR jako BGP RID wewnętrznego nadawcy trasy; każdy speaker widzący własny RID odrzuca trasę) i `CLUSTER_LIST` (każdy RR dopisuje swój 4-bajtowy `bgp cluster-id`; każdy RR widzący własny `cluster-id` na liście odrzuca UPDATE).'
        },
        {
          term: 'Wspólny `cluster-id` (para w jednym PoP) vs unikalne `cluster-id` (regiony/hierarchia)',
          detail:
            'W obrębie JEDNEGO PoP identyczny `bgp cluster-id` na RR-1 i RR-2 powstrzymuje RR-1 przed przechowywaniem zbędnych odbić z RR-2 (oszczędzając pamięć RIB przy tablicach 1M) — POD WARUNKIEM, że RR-1 i RR-2 mają dokładnie tych samych klientów. Jeśli RR-1 straci sesję z klientem, gdy RR-2 ją utrzymuje, wspólny `cluster-id` zmusi RR-1 do odrzucania trasy klienta od RR-2! Przy różnych siatkach lub w odrębnych regionach przypisuj **unikalne** `cluster-id` (domyślnie = Router-ID) i połącz RR ze sobą.'
        },
        {
          term: 'Ukrywanie ścieżek na RR i suboptymalne przechylenie Hot-Potato',
          detail:
            'Załóżmy, że West-Edge i East-Edge ogłaszają `0.0.0.0/0` do wschodniego RR. RR ocenia Krok 9 (koszt IGP) od strony **East-RR**, wybiera East-Edge i przekazuje West-Clientowi WYŁĄCZNIE ścieżkę East-Edge — zmuszając ruch z zachodu do przemierzania całego kontynentu zamiast wyjścia lokalnie przez West-Edge!'
        },
        {
          term: 'Rozwiązania: `bgp best-external`, `diverse-path`, `ORR` oraz `Add-Path`',
          detail:
            '1) **Optimal Route Reflection (`bgp optimal-route-reflection` / ORR)** pozwala RR wyliczać IGP SPF z perspektywy *klienta*; 2) **Diverse-Path (`bgp additional-paths` / shadow RR)** lub **Add-Path (RFC 7911)** dostarcza klientom zarówno ścieżkę główną, jak i zapasową; 3) **`bgp best-external`** wymusza na zapasowym routerze brzegowym rozgłaszanie lokalnej ścieżki eBGP do RR, nawet gdy sam wybiera główne wyjście po iBGP.'
        }
      ],
      architectureDetails: [
        'Architektura: wdrażaj nadmiarowe Route Reflectory poza ścieżką danych (`RR1`, `RR2`) na dedykowanych maszynach sterujących lub routerach (np. Catalyst 8500/CSR/XRV9k), trzymaj je POZA płaszczyzną tranzytu, NIGDY nie włączaj na nich `next-hop-self` i używaj `bgp best-external` + Add-Path albo ORR tam, gdzie ważna jest regionalna symetria hot-potato.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: wytłumacz, dlaczego dwa RR w tym samym PoP dzielące `bgp cluster-id 10.0.0.1` MUSZĄ łączyć się bezpośrednio z każdym klientem ORAZ mieć bezpośrednią sesję iBGP między sobą: jeśli klient utraci sesję TCP z RR-1 przy aktywnej sesji z RR-2, RR-1 odrzuci odbite przez RR-2 trasy tego klienta, bo `10.0.0.1` pokrywa się z jego własnym `cluster-id` — tworząc częściową czarną dziurę dla peerów podłączonych wyłącznie do RR-1!',
        'Warunki wstępne i ograniczenia platformy: dedykowane Route Reflectory utrzymujące pełne tablice Internetu (`~1M IPv4 + 210k IPv6`) wymagają dużego DRAM (`8–16 GB+` na Catalyst 8500/ASR1K/vRR) oraz `table-map` albo `no bgp route-install` (selektywnego ładowania RIB), jeśli działają na przełącznikach takich jak Catalyst 9500, gdzie UADP FIB TCAM nie mieści pełnego DFZ.',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `neighbor <client> next-hop-self all` albo niespójne modyfikowanie `AS_PATH`/`LOCAL_PREF` między RR-1 i RR-2 wywołuje ciągłe oscylacje lub przeciąga gigabity ruchu tranzytowego przez węzły sterujące RR. Pamiętaj także, że Krok 12 (długość `CLUSTER_LIST`) rozstrzyga remisy — nierówna głębokość hierarchii RR potrafi nieświadomie zmienić trasy.',
        'Deterministyczny rollback: przechowuj kopie konfiguracji klastrów i peerów RR przed zmianą. Aby wyjść z podziału spowodowanego wspólnym `cluster-id` lub błędnego nadpisania next-hop bez zrywania sesji klientów, ustaw unikalne `bgp cluster-id` lub usuń `next-hop-self` i wykonaj `clear ip bgp * soft out`.'
      ],
      cliTitles: [
        'Route Reflector IOS-XE z Cluster-ID, Best-External i ochroną Diverse-Path',
        'Inspekcja ORIGINATOR_ID, CLUSTER_LIST i symulowany wynik odbijania w IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` na `EDGE-CLIENT3` dowodzi, że RR `10.255.0.101` zachował oryginalne adresy next-hop routerów brzegowych (`10.255.0.1` i `10.255.0.2`) bez nadpisywania `next-hop-self`, dopisał `Originator:` oraz `Cluster list: 10.255.0.101` i dostarczył OBIE ścieżki — główną (`pathid: 1`) oraz zapasową (`pathid: 2`) poprzez Add-Path.',
      comparisonTable: {
        title: 'Rozwiązania problemu ukrywania ścieżek na RR i odchylenia Hot-Potato',
        headers: ['Rozwiązanie', 'Mechanizm', 'Zalety', 'Ograniczenia / Wymagania'],
        rows: [
          ['Wspólny `cluster-id`', 'Oba RR w PoP mają ten sam `cluster-id`', 'Odrzuca duplikaty z RR (oszczędność RAM)', 'Wymaga identycznej łączności klientów do obu RR'],
          ['`bgp best-external`', 'Brzeg ogłasza lokalne eBGP mimo wygranej iBGP', 'Chroni przed ukrywaniem zapasowego ISP', 'Wymaga Add-Path lub osobnego RD na RR do propagacji'],
          ['Add-Path (RFC 7911)', '4-bajtowy Path-ID dla NLRI z RR do klienta', 'Klienci widzą wyjście główne i zapasowe wprost', 'Negocjacja capability resetuje sesje; obie strony muszą wspierać'],
          ['Diverse-Path Shadow RR', 'Drugi RR wylicza wyłącznie 2. najlepszą trasę', 'Działa ze starszymi klientami bez Add-Path', 'Podwaja sesje odbijania; maksymalnie 2 ścieżki']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po utracie sesji klienta `R4` do `RR-1` (przy utrzymanej sesji z `RR-2`) inni klienci połączeni TYLKO z `RR-1` tracą osiągalność do prefiksów `R4`, mimo że `RR-1 <-> RR-2` jest w stanie `Established`',
          causes: [
            '`RR-1` i `RR-2` dzielą ten sam `bgp cluster-id`, więc `RR-1` odrzuca odbite przez `RR-2` aktualizacje dla `R4`, ponieważ `CLUSTER_LIST` zawiera własny cluster ID routera `RR-1`.'
          ],
          resolution: [
            'Albo przywróć nadmiarowe sesje każdego klienta do OBU `RR-1` i `RR-2` (naprawa łącza do `RR-1`), ALBO skonfiguruj unikalne `bgp cluster-id` na `RR-1` i `RR-2` (domyślne RID) przy topologii częściowej.'
          ]
        },
        {
          symptom:
            'Ruch oddziału na zachodnim wybrzeżu wędruje przez WAN do wyjścia ISP na wschodnim wybrzeżu, mimo że zachodni router brzegowy ma identyczne lokalne łącze ISP',
          causes: [
            'Centralny wschodni RR wyliczył Krok 9 (koszt IGP) ze swojej wschodniej lokalizacji, uznał East-Edge za najlepszy i ukrył ścieżkę West-Edge przed odbiciem.'
          ],
          resolution: [
            'Wdróż `Add-Path` (`advertise additional-paths all` / `best 2`) na RR, aby West-Client otrzymywał obie ścieżki i samodzielnie liczył Krok 9 lokalnie, albo zastosuj regionalne RR / Optimal Route Reflection (ORR).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zgodnie z RFC 4456 Route Reflector nigdy nie odbija tras poznanych od jednego sąsiada non-client iBGP do innego sąsiada non-client iBGP?',
          a: 'Sąsiedzi non-client tworzą tradycyjną pełną siatkę rdzenia (w tym połączenia między RR). Odbijanie non-client do non-client złamałoby split-horizon iBGP w rdzeniu bez gwarancji drzewiastej hierarchii klientów — dlatego non-client muszą tworzyć pełną siatkę (lub łączyć się przez wyższy poziom RR), a ich trasy odbija się wyłącznie w dół do klientów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka dokładnie awaria następuje, gdy dwa RR mają identyczny `bgp cluster-id`, a jeden klient traci sesję TCP z RR-1 przy zachowanej sesji z RR-2?',
          a: 'RR-2 odbija trasy klienta do RR-1 ze wspólnym `cluster-id` w `CLUSTER_LIST`. RR-1 wykrywa swój własny `cluster-id` i odrzuca te aktualizacje zgodnie z mechanizmem anty-pętlowym! Każdy węzeł połączony wyłącznie z RR-1 — jak również sam RR-1 — traci osiągalność tego klienta aż do naprawy pełnego dual-homingu lub rozdzielenia `cluster-id`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak `ORIGINATOR_ID` zapobiega pętli routingu, jeśli klient Route Reflectora błędnie zestawi bezpośrednią sesję iBGP z innym klientem i zapętli trasę?',
          a: 'Pierwszy RR wpisuje w `ORIGINATOR_ID` BGP Router-ID wewnętrznego routera, który wprowadził trasę do AS. Jeśli odbita trasa zawróci w jakikolwiek sposób do pierwotnego nadawcy, rozpozna on swój RID w `ORIGINATOR_ID` i natychmiast odrzuci UPDATE.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego samo `bgp best-external` nie wystarcza, aby naprawić ukrywanie trasy zapasowej za jednościeżkowym Route Reflectorem?',
          a: '`bgp best-external` wymusza na zapasowym routerze brzegowym (`EDGE-2`) wysłanie jego ścieżki eBGP do RR, nawet jeśli sam `EDGE-2` preferuje `EDGE-1` przez iBGP. Jednak domyślnie RR i tak wybiera tylko JEDNĄ najlepszą ścieżkę (`EDGE-1`) i tłumi `EDGE-2` w stronę klientów — dopóki nie połączysz `best-external` z `Add-Path`, `Diverse-Path` albo unikalnymi Route Distinguisherami VPNv4.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Test podziału przy wspólnym vs unikalnym Cluster-ID oraz Add-Path za RR',
        objectives: [
          'Zaobserwować odrzucenia przez `CLUSTER_LIST`, gdy RR ze wspólnym `cluster-id` doświadczają asymetrycznej awarii klienta.',
          'Skonfigurować `bgp best-external` + `Add-Path`, aby klienci poznali oba wyjścia ASBR.'
        ],
        steps: [
          'Skonfiguruj `RR1` i `RR2` z identycznym `bgp cluster-id 10.255.0.250` oraz klientem `C1`; wyłącz `C1<->RR1` przy działającym `C1<->RR2` i potwierdź zniknięcie tras `C1` na `RR1`.',
          'Usuń wspólny `cluster-id` (przywróć unikalne RID) i potwierdź, że `RR1` natychmiast akceptuje trasy `C1` przez `RR2` z `CLUSTER_LIST` o długości 2.',
          'Włącz `bgp best-external` na zapasowym `EDGE2` i `additional-paths` na `RR1`; zweryfikuj, że klient widzi oba wyjścia.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. rt-bgp-multipath-addpath-pic
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-multipath-addpath-pic',
    {
      title: 'BGP maximum-paths (iBGP/eBGP/eiBGP), Add-Path (RFC 7911) та швидка збіжність BGP PIC Edge/Core',
      designBrief:
        'Опануйте суворі вимоги збігу для ECMP multipath у BGP (і as-path multipath-relax), застереження щодо eiBGP multipath, сигналізацію Add-Path (RFC 7911) та ієрархічне O(1)-перемикання FIB у BGP PIC Core проти PIC Edge.',
      overview:
        'Типово BGP інсталює у RIB і FIB лише один найкращий шлях, не використовуючи резервну пропускну здатність WAN і змушуючи виконувати лінійне O(N) перепрограмування FIB під час збоїв — що може розтягувати збіжність для 500 000+ маршрутів на десятки секунд. Активне балансування через `maximum-paths`, обережне послаблення перевірки AS-Path між двома ISP, доставка резервних шляхів через RFC 7911 Add-Path і попереднє програмування ієрархічних покажчиків CEF/QFP/UADP у BGP PIC Core/Edge перетворюють BGP на субсекундну площину пересилання.',
      keyConcepts: [
        {
          term: 'Суворі умови Multipath (збіг Кроків 1–9 + `multipath-relax`)',
          detail:
            'Щоб IOS-XE встановила `m` шляхів (`maximum-paths 4` для eBGP, `maximum-paths ibgp 4` для iBGP, `maximum-paths eibgp 4` для обох), УСІ атрибути включно з Кроком 9 мають збігатися ідеально: `Weight`, `LOCAL_PREF`, `AIGP`, довжина `AS_PATH` ТА точна послідовність ASN (якщо `bgp bestpath as-path multipath-relax` не дозволяє однакову довжину з *різними* ASN!), `Origin`, `MED` і `IGP metric` до `NEXT_HOP`!'
        },
        {
          term: 'eBGP проти iBGP проти eiBGP Multipath (`maximum-paths eibgp`)',
          detail:
            'Звичайний `maximum-paths` балансує лише eBGP-шляхи; `maximum-paths ibgp` — лише iBGP-шляхи; `maximum-paths eibgp` (у VRF або non-VRF із `bgp bestpath igp-metric ignore` / MPLS) дозволяє ASBR балансувати одночасно між локальним eBGP-виходом ТА резервним iBGP-виходом. ОБЕРЕЖНО: iBGP-сусід не повинен одночасно вмикати `eibgp` у зворотному напрямку — інакше виникне петля пересилання!'
        },
        {
          term: 'Add-Path (RFC 7911) проти унікальних RD на кожному PE',
          detail:
            'У не-MPLS IPv4 або VPNv4-топологіях зі спільним RD за Route Reflector поширюється лише один шлях. Add-Path додає 4-байтний Path-ID до кожного NLRI (`additional-paths send receive`, `advertise additional-paths all` або `best 2`), передаючи крайовим маршрутизаторам кілька незалежних шляхів для ECMP або резерву PIC.'
        },
        {
          term: 'BGP PIC Core проти BGP PIC Edge (O(1) ієрархічне відновлення FIB)',
          detail:
            'Звичайна FIB розгортає префікси напряму до фізичних суміжностей — тому при відмові IGP або eBGP next-hop IOSd/CEF змушений по черзі оновлювати 900k записів (`O(N)`). **PIC Core** вставляє шар непрямої адресації між BGP-префіксами та рекурсивним IGP next-hop (відновлення IGP змінює 1 покажчик для всіх 900k префіксів). **PIC Edge** (`bgp additional-paths install`) заздалегідь програмує в апаратурі CEF/QFP/UADP ОБИДВА шляхи — основний і готовий `repair` next-hop, тож збій eBGP перемикає трафік за субсекундний час `O(1)`, не чекаючи на збіжність площини керування BGP!'
        },
        {
          term: 'Поляризація CEF і апаратна підтримка платформ (`Cat9K` проти `Cat8K/ASR1K`)',
          detail:
            'Multipath хешує по потоках (`show ip cef <prefix>` дає змогу перевірити поляризацію L3/L4). Враховуйте межі кремнію: Catalyst 8300/8500 (`QFP`) та ASR1K/Catalyst 9500X (`Q200`) реалізують ієрархічні покажчики PIC Edge в апаратурі, тоді як базові шафи Catalyst 9200/9300 мають обмежену ємність FIB/суміжностей — ніколи не розгортайте повнотабличний PIC Edge на комутаторах доступу.'
        }
      ],
      architectureDetails: [
        'Архітектура: поєднуйте `bgp additional-paths select backup` + `bgp additional-paths install` (PIC Edge) + `ip cef load-sharing algorithm universal` на прикордонних маршрутизаторах WAN (Cat8K/ASR1K) та агрегаційних ядрах (Cat9500/C9600), підживлюваних Route Reflectors із Add-Path.',
        'Пояснення для співбесіди: чітко розрізніть PIC Core і PIC Edge: PIC Core усуває **внутрішні транзитні збої IGP** (IP-адреса BGP `NEXT_HOP` лишається досяжною крізь альтернативний лінк IGP / LFA), тоді як PIC Edge усуває **зовнішні збої на межі eBGP** (помирає сам основний ASBR або next-hop провайдера, вимагаючи миттєвого переключення на резервний BGP `NEXT_HOP`, заздалегідь інстальований у FIB як repair path).',
        'Передумови та обмеження платформи: увімкнення `capability additional-paths` (`send`/`receive`) скидає активні сесії BGP під час переговорів — плануйте сервісне вікно! Переконайтеся, що кількість `maximum-paths` вписується в апаратні ліміти ECMP-груп (`8–16` шляхів залежно від покоління UADP/Q200/QFP), і вирівняйте вартості IGP (`metric`) до next-hop, якщо очікуєте iBGP multipath.',
        'Попередження про операційний ризик: увімкнення `bgp bestpath as-path multipath-relax` між двома абсолютно різними ISP без перевірки ідентичності затримок, MTU та NAT ламає stateful-сесії або спричиняє сильний джитер TCP через асиметричні маршрути. Аналогічно `maximum-paths eibgp` на двох симетричних прикордонних маршрутизаторах без захисту від петель може ганяти пакети туди-сюди між ними.',
        'Детермінований відкат: збережіть `show ip route <prefix>`, `show ip cef <prefix> internal` і `show bgp ipv4 unicast summary` до змін. Миттєво відкотіть поведінку пересилання через видалення `bgp additional-paths install` або зниження `maximum-paths 1`; прибирання `additional-paths send receive` перевстановить capability на сесії RR.'
      ],
      cliTitles: [
        'BGP Multipath (`multipath-relax`), Add-Path та налаштування PIC Edge в IOS-XE',
        'Перевірка CEF Repair-Path і Multipath + змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show ip cef 198.51.100.0/24 internal` підтверджує ієрархічне програмування PIC Edge — обидва рекурсивні шляхи, `primary` (`10.255.0.11`) і попередньо підготовлений `repair` (`10.255.0.12`), розміщені у CEF, щоб при відмові `EDGE-1` або основного ISP апаратне пересилання переключилося без очікування перебору таблиці BGP.',
      comparisonTable: {
        title: 'Порівняння механізмів BGP Multipath, Add-Path та PIC',
        headers: ['Технологія', 'Поведінка пересилання', 'Вплив на масштаб / швидкість', 'Ключова передумова / Застереження'],
        rows: [
          ['`maximum-paths` (eBGP/iBGP)', 'Active-active ECMP у RIB/FIB', 'Утилізує паралельні канали WAN', 'Атрибути Кроків 1–9 мають збігатися'],
          ['`as-path multipath-relax`', 'ECMP через різні ASN рівної довжини', 'Вмикає балансування між двома ISP', 'Контролюйте асиметрію затримок між ISP'],
          ['Add-Path (RFC 7911)', 'Доставка >1 шляху в площині керування', 'Усуває приховування резерву на RR', 'Зміна capability перезапускає сесію'],
          ['BGP PIC Core / Edge', 'Ієрархічний покажчик repair у CEF', 'O(1) субсекундне перемикання 900k префіксів', 'PIC Edge вимагає резервного шляху в Loc-RIB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Налаштовано `maximum-paths 4` і `maximum-paths ibgp 4`, але `show ip route` інсталює лише ОДИН шлях, хоча `show bgp` показує два дійсні виходи з однаковими LP та довжиною AS-Path',
          causes: [
            'Обидва шляхи різняться **конкретними ASN** в `AS_PATH` (`64512 64599` проти `64520 64599`) без `bgp bestpath as-path multipath-relax`, АБО різняться їхні метрики IGP до двох BGP `NEXT_HOP` (`10.255.0.1` метрика 10 проти `10.255.0.2` метрика 20) на Кроці 9.'
          ],
          resolution: [
            'Порівняйте вивід `show bgp ipv4 unicast <prefix>` крок за кроком по Крок 9.',
            'Додайте `bgp bestpath as-path multipath-relax` для мультипровайдерного ECMP або вирівняйте метрики OSPF/IS-IS при розбіжності на Кроці 9 для iBGP multipath.'
          ]
        },
        {
          symptom:
            'Увімкнено `bgp additional-paths install` (PIC Edge), але `show ip cef <prefix> internal` показує нуль шляхів `repair`',
          causes: [
            'У локальній BGP Loc-RIB наявний лише ОДИН шлях, бо вищий Route Reflector не надіслав резервний шлях через Add-Path (або пропущено `bgp additional-paths select backup`).'
          ],
          resolution: [
            'Перевірте, чи `show bgp ipv4 unicast neighbors <rr>` показує узгоджену `Additional paths Send/Receive` та чи задана команда `bgp additional-paths select backup`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два шляхи iBGP з ідентичними Weight, Local-Pref, AS-Path, Origin і MED усе одно можуть не встановлюватися як ECMP за налаштованого `maximum-paths ibgp 4`?',
          a: 'BGP multipath усе ще вимагає збігу на Кроці 9 (метрика IGP до `NEXT_HOP`), якщо не задано `bgp bestpath igp-metric ignore`. Якщо вартість IGP до Border-1 становить `10`, а до Border-2 — `20`, Крок 9 розриває нічию й не дозволяє iBGP ECMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `maximum-paths eibgp 4` є небезпечним поза межами MPLS VPN PE, якщо увімкнути його асиметрично чи без контролю петель пересилання?',
          a: 'За `eibgp` multipath прикордонний маршрутизатор відправляє половину трафіку в локальний eBGP-пір, а другу половину через iBGP до сусіднього прикордонного роутера. Якщо сусідній прикордонний роутер ТАКОЖ увімкне `eibgp` без міток MPLS, які розділяють стрибки, пакети через iBGP можуть захешуватися назад до першого роутера — утворюючи миттєву петлю пересилання!',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, як BGP PIC Edge досягає субсекундного O(1) перемикання на 950 000 інтернет-маршрутах при зникненні основного next-hop провайдера.',
          a: 'Замість пласкої таблиці FIB на 950 000 записів, яку IOSd мав би переписувати по черзі при збої піра, PIC Edge будує дворівневу ієрархічну FIB, де всі 950k префіксів вказують на спільний Path-List `{Primary_NH, Backup/Repair_NH}`. Щойно BFD або падіння лінка інвалідує `Primary_NH`, CEF/QFP оновлює ОДИН покажчик у Path-List в апаратурі, миттєво переводячи всі 950k префіксів на `Repair_NH`.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається при увімкненні `bgp bestpath as-path multipath-relax`, коли той самий префікс приходить від ISP-A (`AS 174 3356`) і ISP-B (`AS 701 3356`) з однаковим `MED`?',
          a: 'Незважаючи на різний вміст `AS_PATH` (`174` проти `701`), `multipath-relax` перевіряє лише довжину `AS_PATH` (`2 == 2`), дозволяючи IOS-XE встановити обидва канали ISP-A та ISP-B як активні ECMP-шляхи в RIB/FIB за умови збігу Кроків 1–4 та 6–9.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування Dual-ISP Multipath рівної довжини та перевірка ієрархічного PIC Repair Path',
        objectives: [
          'Довести, чому `multipath-relax` потрібен для ECMP між різними ISP.',
          'Підтвердити наявність попередньо інстальованого `repair` шляху у `show ip cef ... internal` через Add-Path + PIC Edge.'
        ],
        steps: [
          'Зʼєднайте `R1` із `ISP-A (AS 64512)` і `ISP-B (AS 64520)`, які обидва анонсують `203.0.113.0/24` (довжина `2`) із `maximum-paths 2`; зафіксуйте єдиний best path.',
          'Увімкніть `bgp bestpath as-path multipath-relax` і переконайтеся, що `show ip route 203.0.113.0` встановлює ОБИДВА шляхи.',
          'Увімкніть `bgp additional-paths select backup` і `bgp additional-paths install` на клієнті за Add-Path RR; перевірте появу `repair` next-hop у `show ip cef 203.0.113.0/24 internal`.'
        ]
      }
    },
    {
      title: 'BGP maximum-paths (iBGP/eBGP/eiBGP), Add-Path (RFC 7911) i szybka konwergencja BGP PIC Edge/Core',
      designBrief:
        'Opanuj ścisłe wymagania remisów dla BGP ECMP multipath (oraz as-path multipath-relax), zastrzeżenia eiBGP multipath, sygnalizację Add-Path (RFC 7911) oraz hierarchiczne przełączanie O(1) w FIB dla BGP PIC Core vs PIC Edge.',
      overview:
        'Domyślnie BGP instaluje w tablicy RIB i FIB wyłącznie jedną najlepszą ścieżkę, marnując zapasowe pasmo WAN i wymuszając liniową O(N) aktualizację FIB podczas awarii — co dla ponad 500 000 tras potrafi wydłużyć konwergencję do kilkudziesięciu sekund. Odblokowanie aktywnego ECMP przez `maximum-paths`, kontrolowane poluzowanie kontroli AS-Path między dwoma ISP, dostarczanie ścieżek zapasowych przez RFC 7911 Add-Path oraz wstępne programowanie hierarchicznych wskaźników CEF/QFP/UADP w BGP PIC Core/Edge zamieniają BGP w subsekundową płaszczyznę przekazywania.',
      keyConcepts: [
        {
          term: 'Ścisłe warunki kwalifikacji Multipath (Kroki 1–9 muszą zremisować + `multipath-relax`)',
          detail:
            'Aby IOS-XE zainstalował `m` ścieżek (`maximum-paths 4` dla eBGP, `maximum-paths ibgp 4` dla iBGP, `maximum-paths eibgp 4` dla obu), WSZYSTKIE atrybuty aż do Kroku 9 muszą być identyczne: `Weight`, `LOCAL_PREF`, `AIGP`, długość `AS_PATH` ORAZ dokładna sekwencja ASN (chyba że `bgp bestpath as-path multipath-relax` dopuszcza równą długość z *różnymi* ASN!), `Origin`, `MED` oraz `IGP metric` do `NEXT_HOP`!'
        },
        {
          term: 'eBGP vs iBGP vs eiBGP Multipath (`maximum-paths eibgp`)',
          detail:
            'Zwykłe `maximum-paths` równoważy tylko trasy eBGP; `maximum-paths ibgp` wyłącznie iBGP; `maximum-paths eibgp` (w VRF lub poza VRF z `bgp bestpath igp-metric ignore` / MPLS) pozwala ASBR równoważyć ruch jednocześnie między lokalnym wyjściem eBGP ORAZ zapasowym wyjściem iBGP. UWAGA: sąsiad iBGP nie może równocześnie włączyć `eibgp` z powrotem do Ciebie — w przeciwnym razie powstanie pętla przekazywania!'
        },
        {
          term: 'Add-Path (RFC 7911) vs unikalne RD na każdym PE',
          detail:
            'W topologiach bez MPLS (IPv4) lub VPNv4 ze wspólnym RD za Route Reflectorem rozgłaszana jest tylko jedna ścieżka. Add-Path dopisuje 4-bajtowy Path-ID do każdego NLRI (`additional-paths send receive`, `advertise additional-paths all` albo `best 2`), dostarczając brzegom wiele odrębnych ścieżek do ECMP lub zapasu PIC.'
        },
        {
          term: 'BGP PIC Core vs BGP PIC Edge (O(1) hierarchiczna naprawa FIB)',
          detail:
            'Standardowy FIB spłaszcza prefiksy bezpośrednio do fizycznych przyległości — więc przy awarii ścieżki IGP lub eBGP next-hop IOSd/CEF musi przechodzić 900k wpisów sekwencyjnie (`O(N)`). **PIC Core** wstawia warstwę pośrednią między prefiksami BGP a rekurencyjnym IGP next-hop (naprawa IGP aktualizuje 1 wskaźnik dla wszystkich 900k prefiksów). **PIC Edge** (`bgp additional-paths install`) zawczasu programuje w sprzęcie CEF/QFP/UADP ZARÓWNO ścieżkę główną, JAK I gotowy zapasowy next-hop `repair`, dzięki czemu awaria eBGP przerzuca ruch w subsekundowym czasie `O(1)` bez czekania na konwergencję płaszczyzny sterowania BGP!'
        },
        {
          term: 'Polaryzacja CEF i wsparcie sprzętowe platform (`Cat9K` vs `Cat8K/ASR1K`)',
          detail:
            'Multipath nadal haszuje ruch per przepływ (polaryzację L3/L4 sprawdza `show ip cef <prefix>`). Uwzględniaj granice krzemu: Catalyst 8300/8500 (`QFP`) oraz ASR1K/Catalyst 9500X (`Q200`) realizują hierarchiczne wskaźniki PIC Edge sprzętowo, podczas gdy mniejsze przełączniki Catalyst 9200/9300 mają ograniczoną tablicę FIB/przyległości — nigdy nie wdrażaj pełnotablicowego PIC Edge na szafach dostępowych.'
        }
      ],
      architectureDetails: [
        'Architektura: łącz `bgp additional-paths select backup` + `bgp additional-paths install` (PIC Edge) + `ip cef load-sharing algorithm universal` na routerach brzegowych WAN (Cat8K/ASR1K) i rdzeniach agregacyjnych (Cat9500/C9600), zasilanych przez Route Reflectory obsługujące Add-Path.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: zwięźle odróżnij PIC Core od PIC Edge: PIC Core naprawia **wewnętrzne awarie tranzytu IGP** (adres IP BGP `NEXT_HOP` nadal jest osiągalny przez zapasowe łącze IGP / LFA), podczas gdy PIC Edge naprawia **zewnętrzne awarie brzegu eBGP** (pada sam główny ASBR lub next-hop operatora, co wymaga natychmiastowego przerzucenia na zapasowy BGP `NEXT_HOP` wstępnie zainstalowany jako `repair` w FIB).',
        'Warunki wstępne i ograniczenia platformy: włączenie `capability additional-paths` (`send`/`receive`) resetuje aktywne sesje BGP podczas negocjacji — zaplanuj okno serwisowe! Zweryfikuj, czy `maximum-paths` mieści się w sprzętowym limicie grup ECMP (`8–16` ścieżek zależnie od generacji UADP/Q200/QFP) oraz wyrównaj metryki IGP (`metric`) do adresów next-hop, jeśli oczekujesz iBGP multipath.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `bgp bestpath as-path multipath-relax` między dwoma zupełnie różnymi operatorami ISP bez weryfikacji identycznych opóźnień, MTU i NAT zrywa stanowe sesje lub wywołuje silny jitter TCP na trasach asymetrycznych. Podobnie `maximum-paths eibgp` na dwóch symetrycznych routerach brzegowych bez osłon anty-pętlowych może odbijać pakiety między nimi.',
        'Deterministyczny rollback: zapisz przed zmianą `show ip route <prefix>`, `show ip cef <prefix> internal` oraz `show bgp ipv4 unicast summary`. Natychmiast wycofaj zachowanie przekazywania przez usunięcie `bgp additional-paths install` lub zmniejszenie `maximum-paths 1`; usunięcie `additional-paths send receive` zresetuje negocjację capability na sesji RR.'
      ],
      cliTitles: [
        'BGP Multipath (`multipath-relax`), Add-Path i konfiguracja PIC Edge w IOS-XE',
        'Weryfikacja CEF Repair-Path i Multipath + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show ip cef 198.51.100.0/24 internal` potwierdza hierarchiczne programowanie PIC Edge — zarówno `primary` (`10.255.0.11`), jak i wstępnie przygotowana ścieżka `repair` (`10.255.0.12`) są umieszczone w CEF, dzięki czemu awaria `EDGE-1` lub głównego ISP przełącza przekazywanie sprzętowe bez czekania na przejście całej tablicy BGP.',
      comparisonTable: {
        title: 'Porównanie mechanizmów BGP Multipath, Add-Path i PIC',
        headers: ['Technologia', 'Zachowanie przekazywania', 'Wpływ na skalę / szybkość', 'Główny warunek / Zastrzeżenie'],
        rows: [
          ['`maximum-paths` (eBGP/iBGP)', 'Active-active ECMP w RIB/FIB', 'Wykorzystuje równoległe łącza WAN', 'Atrybuty Kroków 1–9 muszą być równe'],
          ['`as-path multipath-relax`', 'ECMP dla różnych ASN o równej długości', 'Umożliwia balansowanie między dwoma ISP', 'Kontroluj asymetrię opóźnień między ISP'],
          ['Add-Path (RFC 7911)', 'Dostarczenie >1 ścieżki w płaszczyźnie sterowania', 'Usuwa ukrywanie zapasu na RR', 'Zmiana capability resetuje sesję'],
          ['BGP PIC Core / Edge', 'Hierarchiczny wskaźnik repair w CEF', 'O(1) subsekundowe przełączenie 900k prefiksów', 'PIC Edge wymaga ścieżki zapasowej w Loc-RIB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Skonfigurowano `maximum-paths 4` oraz `maximum-paths ibgp 4`, lecz `show ip route` instaluje tylko JEDNĄ ścieżkę, mimo że `show bgp` pokazuje dwa ważne wyjścia o identycznym LP i długości AS-Path',
          causes: [
            'Obie ścieżki różnią się **dokładnymi numerami ASN** w `AS_PATH` (`64512 64599` vs `64520 64599`) bez `bgp bestpath as-path multipath-relax` ALBO różnią się metryki IGP do dwóch BGP `NEXT_HOP` (`10.255.0.1` metryka 10 vs `10.255.0.2` metryka 20) w Kroku 9.'
          ],
          resolution: [
            'Porównaj wynik `show bgp ipv4 unicast <prefix>` przez wszystkie Kroki 1–9.',
            'Dodaj `bgp bestpath as-path multipath-relax` dla wielodostępowego ECMP lub wyrównaj metryki OSPF/IS-IS przy różnicy w Kroku 9 dla iBGP multipath.'
          ]
        },
        {
          symptom:
            'Skonfigurowano `bgp additional-paths install` (PIC Edge), jednak `show ip cef <prefix> internal` nie wyświetla żadnej ścieżki `repair`',
          causes: [
            'W lokalnej tablicy BGP Loc-RIB znajduje się tylko JEDNA ścieżka, ponieważ nadrzędny Route Reflector nie wysłał trasy zapasowej przez Add-Path (lub pominięto `bgp additional-paths select backup`).'
          ],
          resolution: [
            'Sprawdź, czy `show bgp ipv4 unicast neighbors <rr>` potwierdza negocjację `Additional paths Send/Receive` oraz czy dodano `bgp additional-paths select backup`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwie ścieżki iBGP z identycznymi Weight, Local-Pref, AS-Path, Origin i MED mogą nadal odmówić instalacji jako ECMP przy ustawionym `maximum-paths ibgp 4`?',
          a: 'BGP multipath nadal egzekwuje Krok 9 (metrykę IGP do `NEXT_HOP`), dopóki nie włączysz `bgp bestpath igp-metric ignore`. Jeśli koszt IGP do Border-1 wynosi `10`, a do Border-2 wynosi `20`, Krok 9 rozstrzyga remis i blokuje iBGP ECMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `maximum-paths eibgp 4` jest groźne poza środowiskami MPLS VPN PE, jeśli zostanie włączone asymetrycznie lub bez zrozumienia pętli przekazywania?',
          a: 'Przy `eibgp` multipath router brzegowy wysyła połowę ruchu lokalnym stykiem eBGP, a drugą połowę przez iBGP do sąsiedniego routera brzegowego. Jeśli sąsiedni router brzegowy RÓWNIEŻ włączy `eibgp` bez etykiet MPLS izolujących przeskoki, pakiety przesłane przez iBGP mogą zahaszować z powrotem do pierwszego routera brzegowego — wywołując natychmiastową pętlę przekazywania!',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, jak BGP PIC Edge osiąga subsekundowe przełączenie O(1) dla 950 000 tras Internetu w chwili awarii głównego next-hopu operatora.',
          a: 'Zamiast płaskich 950 000 wpisów FIB, które IOSd musiałby przepisywać jeden po drugim po utracie sąsiada, PIC Edge buduje dwupoziomowy hierarchiczny FIB wskazujący ze wszystkich 950k prefiksów na współdzieloną strukturę Path-List `{Primary_NH, Backup/Repair_NH}`. Gdy BFD lub zanik łącza unieważnia `Primary_NH`, CEF/QFP aktualizuje JEDEN wskaźnik Path-List w sprzęcie, natychmiast przekierowując wszystkie 950k prefiksów na `Repair_NH`.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się po włączeniu `bgp bestpath as-path multipath-relax`, gdy ten sam prefiks napływa z ISP-A (`AS 174 3356`) i ISP-B (`AS 701 3356`) z identycznym `MED`?',
          a: 'Mimo że zawartość `AS_PATH` jest różna (`174` vs `701`), `multipath-relax` sprawdza wyłącznie długość `AS_PATH` (`2 == 2`), pozwalając IOS-XE zainstalować oba wyjścia ISP-A i ISP-B jako aktywne ścieżki ECMP w RIB/FIB pod warunkiem zgodności Kroków 1–4 i 6–9.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja Dual-ISP Multipath o równej długości i weryfikacja hierarchicznego PIC Repair Path',
        objectives: [
          'Udowodnić, dlaczego `multipath-relax` jest wymagane do ECMP między różnymi operatorami ISP.',
          'Potwierdzić obecność wstępnie przygotowanej ścieżki `repair` w `show ip cef ... internal` przez Add-Path + PIC Edge.'
        ],
        steps: [
          'Połącz `R1` z `ISP-A (AS 64512)` i `ISP-B (AS 64520)`, oba ogłaszające `203.0.113.0/24` (długość `2`) przy `maximum-paths 2`; zaobserwuj pojedynczą najlepszą trasę.',
          'Włącz `bgp bestpath as-path multipath-relax` i potwierdź, że `show ip route 203.0.113.0` instaluje OBIE ścieżki.',
          'Włącz `bgp additional-paths select backup` oraz `bgp additional-paths install` na kliencie za Add-Path RR; zweryfikuj pojawienie się `repair` next-hop w `show ip cef 203.0.113.0/24 internal`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. rt-bgp-policy-orf-soft-reconfig
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-policy-orf-soft-reconfig',
    {
      title: 'Маршрутні карти (continue, match), Prefix-Lists, AS-Path Regex, soft-reconfiguration та Prefix ORF',
      designBrief:
        'Будуйте модульні детерміновані політики BGP із ланцюжками route-map continue, логікою AND/OR у match, межами ge/le у prefix-list, якорями regex AS-Path, Route Refresh проти витратного для DRAM soft-reconfiguration inbound і Prefix Outbound Route Filtering (ORF).',
      overview:
        'Корпоративні збої BGP регулярно виникають через три помилки в політиках: нерозуміння логіки AND/OR усередині умов `match` у `route-map`, пропуск явних резервних послідовностей `permit`/`deny` або залишення `soft-reconfiguration inbound` на повнотабличних роутерах — що тихо подвоює витрати DRAM на `Adj-RIB-In`, хоча сучасна IOS-XE автоматично узгоджує Route Refresh (RFC 2918 / RFC 7313). Поєднання модульних політик із `continue` та Prefix Outbound Route Filtering (ORF) утримує площину керування WAN компактною, прозорою та безпечною.',
      keyConcepts: [
        {
          term: 'Оцінка Route-Map: вертикальне AND проти горизонтального OR та `continue <seq>`',
          detail:
            'У межах одного блоку `route-map`: кілька критеріїв в **одному рядку** (`match community C1 C2`) працюють як логічне **OR**, тоді як окремі рядки `match` (`match ip address prefix-list P1` + `match as-path 10`) працюють як логічне **AND**! Зазвичай збіг із `permit` одразу завершує перевірку; додавання `continue [next-seq]` виконує дії `set` і переходить далі, формуючи багатоетапні конвеєри (наприклад, тег у seq 10, зміна LP у seq 20, пропуск у seq 100).'
        },
        {
          term: 'Межі `ip prefix-list` (`ge` / `le`) проти regex в `as-path access-list`',
          detail:
            '`ip prefix-list PL seq 10 permit 10.0.0.0/8 le 24` дозволяє будь-яку підмережу всередині `10.0.0.0/8` з маскою від `/8` до `/24` (завжди дотримуйтеся `network_mask <= ge <= le`). В `ip as-path access-list` символ `_` позначає початок, кінець, пробіл або дужку (`^$` = ЛИШЕ локально згенеровані маршрути; `^64512_` = отримані напряму від сусіда `64512`; `_64599$` = походження з `64599`).'
        },
        {
          term: 'Route Refresh (RFC 2918/7313) проти витрат DRAM на `soft-reconfiguration inbound`',
          detail:
            'Кожен роутер IOS-XE узгоджує BGP `Route Refresh` (`RFC 2918`) і `Enhanced Route Refresh` (`BoRR`/`EoRR`, `RFC 7313`), дозволяючи `clear ip bgp <peer> soft in` повторно завантажити маршрути від сусіда з НУЛЬОВОЮ додатковою оперативною памʼяттю! Увімкнення `soft-reconfiguration inbound` змушує IOS-XE тримати невідфільтровану копію кожного префікса в DRAM (`Adj-RIB-In`), ризикуючи перезавантаженням через нестачу памʼяті на повних інтернет-таблицях (`~950k+` маршрутів) лише заради команди `show bgp ... received-routes`.'
        },
        {
          term: 'Prefix Outbound Route Filtering (ORF, RFC 5291/5292)',
          detail:
            'Замість того щоб апстрім-хаб або ISP передавав 950 000 префіксів через вузький канал WAN, а ваш роутер відкинув 949 900 із них на вході, `neighbor <peer> capability orf prefix-list both` надсилає ваш вхідний `ip prefix-list` на бік сусіда, тож сусід фільтрує маршрути **ще до відправки** UPDATE!'
        },
        {
          term: 'Порядок політик і дисципліна неявного `deny`',
          detail:
            'Кожен `ip prefix-list`, `ip as-path access-list` та `route-map` закінчується неявним `deny all`. Редагуючи вхідний фільтр, перевіряйте наявність фінального `permit` (для `route-map` із `prefix-list`) або `deny` богонів + `permit 0.0.0.0/0 le 24` перед застосуванням до живого сусіда.'
        }
      ],
      architectureDetails: [
        'Архітектура: будуйте політики на `ip prefix-list` + `route-map` (`continue` для модульного тегування), покладайтеся на нативний `Route Refresh` (`RFC 2918/7313`) замість `soft-reconfiguration inbound` на масштабних пірах і узгоджуйте Prefix ORF на вузьких каналах hub-to-spoke або вибірковому пірингу з ISP.',
        'Пояснення для співбесіди: поясніть, чому інженер ISP ніколи не тримає `soft-reconfiguration inbound` на 20 повнотабличних пірах на роутері з 4 GB RAM: зберігання 20 невідфільтрованих таблиць по 950k префіксів у DRAM IOSd марнує гігабайти памʼяті лише заради `received-routes`, тоді як `Route Refresh` (`clear ip bgp <peer> soft in`) не витрачає постійної памʼяті, а для аудиту pre-policy існує `BMP`.',
        'Передумови та обмеження платформи: перед увімкненням `capability orf prefix-list` у робочому середовищі перевірте підтримку з боку сусіда та врахуйте, що узгодження capability викликає **скидання BGP-сесії** (`NOTIFICATION`/повторне відкриття). На комутаторах Catalyst 9200/9300 тримайте `soft-reconfiguration inbound` вимкненим для захисту обмеженого обсягу DRAM площини керування.',
        'Попередження про операційний ризик: запуск `clear ip bgp *` (**жорсткого** скидання!) замість `clear ip bgp * soft in` розриває кожну TCP-сесію BGP на пристрої, спричиняючи глобальну реконвергенцію. Не менш небезпечно забути `^$` у вихідній фільтрації eBGP `as-path`, якщо prefix-list випадково розширять — підприємство миттєво перетвориться на транзитну AS Інтернету.',
        'Детермінований відкат: перевірте правки `route-map` через `show route-map` перед привʼязкою до сусіда. Якщо нова вхідна `route-map` заблокувала очікувані префікси, миттєво поверніть блок послідовностей і виконайте `clear ip bgp <peer> soft in` (НЕ жорстке очищення!), щоб відновити маршрути за секунди без розриву TCP.'
      ],
      cliTitles: [
        'Модульні `route-map` (`continue`), regex `AS_PATH`, Route Refresh і Prefix ORF в IOS-XE',
        'Перевірка Route-Refresh і таблиць ORF + змодельований вивід IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 192.0.2.1` підтверджує наявність `Route refresh (old & new)` та `Outbound Route Filter (ORF) Prefix-list Send-mode: advertised, received`, тоді як `show route-map RM_MODULAR_IN` показує, що `sequence 10` виконав `set community ... additive` і перейшов далі до `sequence 20`.',
      comparisonTable: {
        title: 'Порівняння механізмів оновлення політик і фільтрації BGP',
        headers: ['Механізм', 'Вплив на DRAM', 'Скидає сесію?', 'Операційна роль'],
        rows: [
          ['`Route Refresh` (`RFC 2918/7313`)', 'Нульова додаткова RAM', 'Ні (`soft in` без розриву)', 'Стандартна переоцінка політик за запитом'],
          ['`soft-reconfiguration inbound`', '2x `Adj-RIB-In` у RAM на піра', 'Ні', 'Лише для `received-routes` зі старими пірами'],
          ['`Prefix ORF` (`RFC 5291/5292`)', 'Знижує локальне/канальне навантаження', 'Так (зміна capability)', 'Передає `prefix-list` відправнику до передачі по WAN'],
          ['`route-map continue`', 'Мінімальний CPU', 'Ні (застосовується `soft in`)', 'Модульне ланцюжкове тегування та LP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Команда `show bgp ipv4 unicast neighbors 192.0.2.5 received-routes` видає `% Inbound soft reconfiguration not enabled on 192.0.2.5`, коли інженерам треба перевірити відфільтровані префікси',
          causes: [
            'Сучасна IOS-XE типово використовує Route Refresh і вимикає `soft-reconfiguration inbound`, щоб не зберігати невідфільтровані копії `Adj-RIB-In` в оперативній памʼяті.'
          ],
          resolution: [
            'Не вмикайте сліпо `soft-reconfiguration inbound` на повнотабличних роутерах! Натомість застосовуйте `BMP` (`bmp server`) для pre-policy прозорості, перевіряйте фільтри на стенді або вмикайте `soft-reconfiguration inbound` виключно для малих (`<5k`) партнерських таблиць.'
          ]
        },
        {
          symptom:
            '`route-map` `seq 10` присвоює спільноту (`match as-path 20 -> set community 65100:64512`), але `seq 20` (`set local-preference 220`) ніколи не спрацьовує для відповідних маршрутів',
          causes: [
            'Без ключового слова `continue` всередині `permit 10` IOS-XE припиняє обробку `route-map` одразу після першого збігу `permit`.'
          ],
          resolution: [
            'Додайте `continue 20` усередину `route-map RM_MODULAR_IN permit 10` і виконайте `clear ip bgp <peer> soft in`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco рекомендує покладатися на BGP Route Refresh (RFC 2918 / RFC 7313) замість увімкнення `soft-reconfiguration inbound` на повнотабличних інтернет-пірах?',
          a: '`soft-reconfiguration inbound` утримує невідфільтровану дублікатну копію кожного отриманого префікса в DRAM IOSd (`Adj-RIB-In`). На кількох пірах DFZ по 950k маршрутів це марнує гігабайти памʼяті площини керування й загрожує падінням OOM — тоді як `Route Refresh` просить сусіда переслати свій `Adj-RIB-Out` за вимогою з нульовою витратою памʼяті у штатному режимі.',
          difficulty: 'Senior'
        },
        {
          q: 'Що покращує `Enhanced Route Refresh` (RFC 7313) порівняно з первинним Route Refresh (RFC 2918) під час масштабних змін політик?',
          a: 'Первинний Route Refresh не мав маркерів початку та кінця, тож застарілі префікси, які мали б зникнути після зміни вхідної політики, могли зависати до кінця пересилки або плутатися з новими оновленнями. Enhanced Route Refresh обрамляє дамп маркерами `BoRR` (Begin-of-Route-Refresh) і `EoRR` (End-of-Route-Refresh), дозволяючи чисто видалити застарілі записи на момент `EoRR`.',
          difficulty: 'Principal'
        },
        {
          q: 'Усередині одного блоку `route-map` IOS-XE: у чому полягає булева різниця між `match community C1 C2` в одному рядку та двома окремими рядками `match`?',
          a: 'Кілька обʼєктів у межах єдиної інструкції `match` (`match community C1 C2`) оцінюються як логічне **OR** (спрацює за наявності `C1` АБО `C2`). Окремі рядки `match` (`match ip address prefix-list P1` і `match as-path 10`) оцінюються як логічне **AND** (мають збігтися обидві умови).',
          difficulty: 'Senior'
        },
        {
          q: 'Як Prefix ORF (`capability orf prefix-list`) економить смугу WAN і CPU на обмежених філіальних маршрутизаторах?',
          a: 'ORF дозволяє приймаючому маршрутизатору динамічно передати свій вхідний `ip prefix-list` апстрім-сусіду під час узгодження можливостей. Апстрім-сусід оцінює цей фільтр на своєму **виході** й відсікає зайві префікси ще до того, як вони займуть канал WAN або процесор парсингу BGP на філії.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Модульна `continue` Route-Map, Regex `AS_PATH` і перевірка Prefix ORF',
        objectives: [
          'Перевірити вертикальне AND / горизонтальне OR та прохід крізь `continue`.',
          'Налаштувати Prefix ORF і переконатися, що відфільтровані префікси навіть не передаються в канал.'
        ],
        steps: [
          'Створіть `route-map RM_MODULAR_IN` із `seq 10` (`continue 20`), що додає `65100:64512`, та `seq 20`, що перевіряє `PL_WANTED_PARTNER` і піднімає LP до `220`.',
          'Увімкніть `capability orf prefix-list send` на `R1` і `capability orf prefix-list receive` на `R2`; перевірте `show bgp ... received prefix-filter` на `R2`.',
          'Переконайтеся, що `R2` припиняє відправляти на `R1` префікси поза `PL_WANTED_PARTNER`, а `clear ip bgp ... soft in` оновлює політику без скидання TCP.'
        ]
      }
    },
    {
      title: 'Mapy tras (continue, match), listy prefiksów, regex AS-Path, soft-reconfiguration i Prefix ORF',
      designBrief:
        'Buduj modularne deterministyczne polityki BGP z łańcuchowaniem route-map continue, logiką AND/OR w match, ograniczeniami ge/le w prefix-list, kotwicami regex AS-Path, Route Refresh vs pamięciochłonnym soft-reconfiguration inbound oraz Prefix Outbound Route Filtering (ORF).',
      overview:
        'Korporacyjne awarie BGP regularnie wynikają z trzech błędów w politykach: niezrozumienia logiki AND/OR wewnątrz klauzul `match` w `route-map`, pominięcia jawnych sekwencji zamykających `permit`/`deny` lub pozostawienia `soft-reconfiguration inbound` na routerach z pełną tablicą — co po cichu podwaja zużycie DRAM dla `Adj-RIB-In`, mimo że nowoczesny IOS-XE automatycznie negocjuje Route Refresh (RFC 2918 / RFC 7313). Połączenie modularnych polityk z `continue` oraz Prefix Outbound Route Filtering (ORF) utrzymuje płaszczyznę sterowania WAN lekką, czytelną i bezpieczną.',
      keyConcepts: [
        {
          term: 'Ewaluacja Route-Map: pionowe AND vs poziome OR oraz `continue <seq>`',
          detail:
            'W obrębie jednej sekwencji `route-map`: kilka kryteriów w **tej samej linii** (`match community C1 C2`) działa jak logiczne **OR**, natomiast osobne linie `match` (`match ip address prefix-list P1` + `match as-path 10`) działają jak logiczne **AND**! Zwykle trafienie w `permit` natychmiast kończy przetwarzanie; dopisanie `continue [next-seq]` wykonuje akcje `set` i przechodzi dalej, budując wieloetapowe potoki (np. tag w seq 10, ustawienie LP w seq 20, przepuszczenie w seq 100).'
        },
        {
          term: 'Granice `ip prefix-list` (`ge` / `le`) vs regex w `as-path access-list`',
          detail:
            '`ip prefix-list PL seq 10 permit 10.0.0.0/8 le 24` dopuszcza każdą podsieć wewnątrz `10.0.0.0/8` o masce od `/8` do `/24` (zawsze zachowuj `network_mask <= ge <= le`). W `ip as-path access-list` znak `_` dopasowuje początek, koniec, spację lub nawias (`^$` = TYLKO trasy lokalnie wygenerowane; `^64512_` = poznane wprost od sąsiada `64512`; `_64599$` = zapoczątkowane przez `64599`).'
        },
        {
          term: 'Route Refresh (RFC 2918/7313) vs koszt pamięci DRAM w `soft-reconfiguration inbound`',
          detail:
            'Każdy router IOS-XE negocjuje BGP `Route Refresh` (`RFC 2918`) oraz `Enhanced Route Refresh` (`BoRR`/`EoRR`, `RFC 7313`), pozwalając `clear ip bgp <peer> soft in` ponownie pobrać trasy od sąsiada przy ZEROWYM dodatkowym zużyciu RAM! Włączenie `soft-reconfiguration inbound` zmusza IOS-XE do trzymania nieprzefiltrowanej kopii wszystkich odebranych prefiksów w DRAM (`Adj-RIB-In`), grożąc restartem z braku pamięci na pełnych tablicach Internetu (`~950k+` tras) wyłącznie dla polecenia `show bgp ... received-routes`.'
        },
        {
          term: 'Prefix Outbound Route Filtering (ORF, RFC 5291/5292)',
          detail:
            'Zamiast pozwalać hubowi lub ISP wysyłać 950 000 prefiksów przez wąskie łącze WAN tylko po to, aby Twój router odrzucił 949 900 na wejściu, `neighbor <peer> capability orf prefix-list both` przesyła Twoją wejściową listę `ip prefix-list` do sąsiada, dzięki czemu sąsiad filtruje trasy **jeszcze przed wysłaniem** komunikatów UPDATE!'
        },
        {
          term: 'Kolejność polityk i dyscyplina niejawnego `deny`',
          detail:
            'Każda lista `ip prefix-list`, `ip as-path access-list` i `route-map` kończy się niejawnym `deny all`. Modyfikując filtr wejściowy, sprawdź przed przypięciem do działającej sesji, czy zawiera jawny wpis końcowy `permit` lub `deny` bogonów + `permit 0.0.0.0/0 le 24`.'
        }
      ],
      architectureDetails: [
        'Architektura: stosuj `ip prefix-list` + `route-map` (`continue` tam, gdzie sprawdza się modularne tagowanie), polegaj na natywnym `Route Refresh` (`RFC 2918/7313`) zamiast `soft-reconfiguration inbound` na dużych sesjach i negocjuj Prefix ORF na ograniczonych łączach hub-to-spoke lub wybiórczych stykach z ISP.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: wytłumacz, dlaczego inżynier ISP nigdy nie zostawia `soft-reconfiguration inbound` na 20 pełnotablicowych peerach na routerze z 4 GB RAM: trzymanie 20 niefiltrowanych tablic po 950k prefiksów w DRAM IOSd marnuje gigabajty pamięci tylko dla `received-routes`, podczas gdy `Route Refresh` (`clear ip bgp <peer> soft in`) nie zabiera stałego RAM-u, a widoczność pre-policy zapewnia `BMP`.',
        'Warunki wstępne i ograniczenia platformy: przed uruchomieniem `capability orf prefix-list` w środowisku produkcyjnym upewnij się, że zdalny peer obsługuje ORF oraz pamiętaj o **resecie sesji BGP** przy zmianie capability. Na przełącznikach Catalyst 9200/9300 trzymaj `soft-reconfiguration inbound` wyłączone, aby chronić ograniczony DRAM płaszczyzny sterowania.',
        'Ostrzeżenie o ryzyku operacyjnym: wydanie `clear ip bgp *` (**twardego** resetu!) zamiast `clear ip bgp * soft in` zrywa każdą sesję TCP BGP na routerze, wywołując globalną rekonwergencję. Równie groźne jest pominięcie `^$` w wyjściowym filtrowaniu eBGP `as-path`, jeśli `prefix-list` zostanie przypadkowo rozszerzona — organizacja stanie się darmowym AS tranzytowym w Internecie.',
        'Deterministyczny rollback: zweryfikuj zmiany `route-map` za pomocą `show route-map` przed podpięciem do sąsiada. Jeśli nowa wejściowa `route-map` odrzuciła oczekiwane prefiksy, natychmiast przywróć sekwencję i uruchom `clear ip bgp <peer> soft in` (NIE twardy reset!), aby odzyskać trasy w kilka sekund bez zrywania TCP.'
      ],
      cliTitles: [
        'Modularne `route-map` (`continue`), regex `AS_PATH`, Route Refresh i Prefix ORF w IOS-XE',
        'Weryfikacja Route-Refresh oraz tablic ORF + symulowany wynik IOS-XE'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 192.0.2.1` potwierdza jednocześnie `Route refresh (old & new)` i `Outbound Route Filter (ORF) Prefix-list Send-mode: advertised, received`, podczas gdy `show route-map RM_MODULAR_IN` wykazuje, że `sequence 10` wykonała `set community ... additive` i przeszła dalej do `sequence 20`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów odświeżania polityk i filtrowania BGP',
        headers: ['Mechanizm', 'Wpływ na DRAM', 'Reset sesji?', 'Rola operacyjna'],
        rows: [
          ['`Route Refresh` (`RFC 2918/7313`)', 'Zero dodatkowego RAM', 'Nie (`soft in` bezprzerwowe)', 'Standardowe przeliczanie polityk na żądanie'],
          ['`soft-reconfiguration inbound`', '2x `Adj-RIB-In` w RAM per peer', 'Nie', 'Wyłącznie dla `received-routes` ze starszymi peerami'],
          ['`Prefix ORF` (`RFC 5291/5292`)', 'Odciąża lokalne CPU i łącze', 'Tak (zmiana capability)', 'Wysyła `prefix-list` do nadawcy przed wysłaniem tras'],
          ['`route-map continue`', 'Minimalne CPU', 'Nie (działa z `soft in`)', 'Modularne łączenie tagowania i modyfikacji LP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Polecenie `show bgp ipv4 unicast neighbors 192.0.2.5 received-routes` zwraca `% Inbound soft reconfiguration not enabled on 192.0.2.5`, gdy zespół chce podejrzeć odfiltrowane prefiksy',
          causes: [
            'Nowoczesny IOS-XE domyślnie negocjuje Route Refresh i wyłącza `soft-reconfiguration inbound`, aby nie trzymać niefiltrowanych kopii `Adj-RIB-In` w pamięci DRAM.'
          ],
          resolution: [
            'Nie włączaj bezmyślnie `soft-reconfiguration inbound` na routerach z pełną tablicą! Zamiast tego użyj `BMP` (`bmp server`) do podglądu pre-policy, sprawdź logikę filtra w laboratorium lub włącz `soft-reconfiguration inbound` tylko dla małych (`<5k`) tablic partnerskich.'
          ]
        },
        {
          symptom:
            '`route-map` `seq 10` nadaje społeczność (`match as-path 20 -> set community 65100:64512`), lecz `seq 20` (`set local-preference 220`) nigdy nie wykonuje się dla dopasowanych tras',
          causes: [
            'Bez słowa kluczowego `continue` wewnątrz `permit 10` IOS-XE kończy ewaluację `route-map` natychmiast po pierwszym pasującym wpisie `permit`.'
          ],
          resolution: [
            'Dopisz `continue 20` wewnątrz `route-map RM_MODULAR_IN permit 10` i wykonaj `clear ip bgp <peer> soft in`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco zaleca oparcie się na BGP Route Refresh (RFC 2918 / RFC 7313) zamiast włączania `soft-reconfiguration inbound` na pełnotablicowych peerach w Internecie?',
          a: '`soft-reconfiguration inbound` przechowuje nieprzefiltrowany duplikat każdego odebranego prefiksu w pamięci DRAM procesu IOSd (`Adj-RIB-In`). Przy kilku pełnych sesjach DFZ po 950k tras marnuje to gigabajty RAM i grozi awarią OOM — podczas gdy `Route Refresh` prosi peera o ponowne wysłanie jego `Adj-RIB-Out` na żądanie przy zerowym koszcie pamięci w stanie spoczynku.',
          difficulty: 'Senior'
        },
        {
          q: 'Co usprawnia `Enhanced Route Refresh` (RFC 7313) względem pierwotnego Route Refresh (RFC 2918) przy dużych zmianach polityk?',
          a: 'Pierwotny Route Refresh nie miał znaczników początku i końca, przez co nieaktualne prefiksy wycofywane przez nową politykę mogły utrzymywać się aż do końca zrzutu lub mylić z nowymi aktualizacjami. Enhanced Route Refresh otacza zrzut znacznikami `BoRR` (Begin-of-Route-Refresh) i `EoRR` (End-of-Route-Refresh), umożliwiając czyste wyczyszczenie starych wpisów w chwili `EoRR`.',
          difficulty: 'Principal'
        },
        {
          q: 'Wewnątrz jednej sekwencji `route-map` IOS-XE: jaka jest logiczna różnica między `match community C1 C2` w jednej linii a dwoma osobnymi wierszami `match`?',
          a: 'Wiele kryteriów wymienionych w jednej instrukcji `match` (`match community C1 C2`) działa jako logiczne **OR** (dopasuje, jeśli obecne jest `C1` LUB `C2`). Osobne wiersze `match` (`match ip address prefix-list P1` oraz `match as-path 10`) działają jako logiczne **AND** (oba muszą zostać spełnione).',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób Prefix ORF (`capability orf prefix-list`) oszczędza pasmo WAN oraz CPU na małych routerach oddziałowych?',
          a: 'ORF pozwala routerowi odbierającemu dynamicznie przekazać własną listę wejściową `ip prefix-list` do nadrzędnego peera podczas negocjacji sesji. Router nadrzędny stosuje ten filtr po swojej stronie **wyjściowej** i tłumi niechciane prefiksy, zanim w ogóle zużyją pasmo WAN lub czas CPU na parsowanie po stronie oddziału.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modularna `continue` Route-Map, Regex `AS_PATH` i weryfikacja Prefix ORF',
        objectives: [
          'Zweryfikować pionowe AND / poziome OR oraz przechodzenie przez `continue`.',
          'Skonfigurować Prefix ORF i potwierdzić, że odfiltrowane prefiksy w ogóle nie opuszczają nadawcy.'
        ],
        steps: [
          'Utwórz `route-map RM_MODULAR_IN` z `seq 10` (`continue 20`) nadającym `65100:64512` oraz `seq 20` dopasowującym `PL_WANTED_PARTNER` i podnoszącym LP do `220`.',
          'Włącz `capability orf prefix-list send` na `R1` i `capability orf prefix-list receive` na `R2`; sprawdź `show bgp ... received prefix-filter` na `R2`.',
          'Potwierdź, że `R2` przestaje wysyłać do `R1` prefiksy spoza `PL_WANTED_PARTNER`, a `clear ip bgp ... soft in` odświeża politykę bez resetu TCP.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. rt-bgp-security-gtsm-ao-rpki
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-security-gtsm-ao-rpki',
    {
      title: 'Зміцнення площини керування BGP: GTSM/TTL Security, MD5 проти TCP-AO, maximum-prefix, IRR і межі RPKI/ROV',
      designBrief:
        'Захистіть eBGP від віддаленого скидання TCP-сесій і перехоплення маршрутів за допомогою GTSM (RFC 5082), безшовної ротації ключів TCP-AO (RFC 5925) проти старого MD5, порогів maximum-prefix, фільтрації IRR та валідації походження RPKI (включно з тим, від чого ROV не захищає).',
      overview:
        'Оскільки BGP типово працює поверх нешифрованого TCP/179, незахищений маршрутизатор WAN приймає підроблені потоки RST, зазнає розривів TCP MD5 при зміні паролів або сліпо приймає випадкові витоки маршрутів і перехоплення префіксів. Промислове зміцнення IOS-XE поєднує Generalized TTL Security Mechanism (GTSM), TCP Authentication Option (`TCP-AO`) із перекриттям термінів дії ключів у key-chain, жорсткі фільтри `maximum-prefix` та `as-path`/IRR і валідацію походження RPKI — водночас чесно фіксуючи межу RPKI щодо підробки AS-Path.',
      keyConcepts: [
        {
          term: 'GTSM / TTL Security (`ttl-security hops <n>`, RFC 5082)',
          detail:
            'Стандартний `TTL=1` лише забороняє маршрутизатору пересилати ваш власний eBGP-пакет далі, але зловмисник за 4 стрибки все одно може підробити пакет, що прийде до вас із `TTL=1`! Команда `neighbor <ip> ttl-security hops 1` змушує ОБОХ пірів надсилати BGP TCP-сегменти з `TTL=255` та відкидати будь-який вхідний сегмент із `TTL < (255 - 1) = 254` в апаратурі/CoPP — математично блокуючи віддалений спуфінг! Важливо: GTSM мають увімкнути ОБИДВА сусіди, і він несумісний із `ebgp-multihop`.'
        },
        {
          term: 'TCP MD5 (`RFC 2385`) проти TCP-AO (`RFC 5925`) із безперервною ротацією ключів',
          detail:
            'Застарілий `neighbor <ip> password` використовує слабкий MD5 без Key-ID і розкладу термінів дії — зміна пароля без синхронного перемикання за мілісекунди скидає BGP-сесію! `TCP-AO` (`neighbor <ip> ao <keychain>`, `RFC 5925`) оновлює алгоритми MAC до `HMAC-SHA-1-96` / `AES-128-CMAC`, захищає номери послідовностей і опції TCP та дає змогу безперервно ротувати ключі з перекриттям через `send-lifetime` / `accept-lifetime`.'
        },
        {
          term: 'Захист `maximum-prefix` та `bgp attribute-filter`',
          detail:
            '`neighbor <ip> maximum-prefix 20000 80 restart 15` записує попередження на `80%` (`16 000` префіксів) і розриває сесію, якщо сусід виллє `20 000`+ маршрутів, із повторною спробою через 15 хвилин (`warning-only` лише логує без скидання). Поєднуйте з `bgp attribute-filter` / `bgp maxas-limit`, щоб ізолювати пошкоджені експериментальні атрибути.'
        },
        {
          term: 'Фільтрація IRR (`bgpq4`) проти RPKI/ROV (`Valid` / `Invalid` / `NotFound`)',
          detail:
            'Інструменти Internet Routing Registry (`bgpq4`) генерують жорсткі вхідні `ip prefix-list` для сусідів/клієнтів з обʼєктів RPSL `route:`/`as-set:`. RPKI ROV (`bgp rpki server tcp ...`) перевіряє криптографічно підписані ROA (`Origin-ASN`, `Prefix`, `MaxLength`): відкидайте `Invalid` (`match rpki invalid -> deny`), приймайте `Valid` і `NotFound`.'
        },
        {
          term: 'Чого RPKI/ROV НЕ ЗДАТНИЙ зупинити (підробка шляху та витоки маршрутів)',
          detail:
            'RPKI ROV перевіряє **ВИКЛЮЧНО** **вихідний** ASN (`останній ASN` в `AS_PATH`) і довжину маски `<= MaxLength`. Якщо зловмисник допише справжній ASN жертви за власним ASN (`AS_PATH: Attacker_AS Victim_AS`), RPKI побачить походження `Victim_AS` і позначить перехоплений шлях як **`Valid`**! Зупинити підробку шляху можуть лише BGPsec/ASPA або суворі IRR-фільтри конуса клієнтів поряд із RPKI.'
        }
      ],
      architectureDetails: [
        'Архітектура: поєднуйте GTSM (`ttl-security hops 1`), key-chain `TCP-AO` (де підтримує оператор; інакше стійкий MD5), обмеження CoPP на TCP/179, згенеровані з IRR `prefix-list`, `maximum-prefix` і два резервовані валідатори RPKI-RTR із відхиленням `RPKI Invalid`.',
        'Пояснення для співбесіди: поясніть, чому GTSM (`ttl-security hops 1`) незрівнянно сильніший за стандартний `TTL=1`: зловмисник із будь-якої точки Інтернету може надіслати пакет, що прийде на ваш WAN-порт із залишком `TTL=1` і досягне стеку TCP BGP — тоді як жоден віддалений пакет, який пройшов >=2 маршрутизатори L3, фізично не зможе прийти на ваш порт із `TTL >= 254`, дозволяючи лінійній карті/CoPP відсіяти підроблені SYN/RST ще до перевірки MD5 чи TCP-AO.',
        'Передумови та обмеження платформи: перед активацією `ttl-security hops 1` або `ao <keychain>` переконайтеся, що віддалений роутер ISP/партнера точно підтримує RFC 5082 / RFC 5925 (багато операторів досі підтримують лише MD5 і `TTL=1` — одностороннє ввімкнення GTSM миттєво покладе піринг!). Перевірте паритет функцій `TCP-AO` між Catalyst 9300/9500 та Catalyst 8300/ASR1K у вашій версії IOS-XE 17.x і розгорніть >=2 незалежні RPKI-RTR кеші (`port 323`).',
        'Попередження про операційний ризик: встановлення `maximum-prefix` надто близько до штатної кількості префіксів (наприклад, `105%` на зростаючому пірі) без `warning-only` спричинить раптове падіння сесії без попередження; своєю чергою відкидання `RPKI NotFound` відріже значну частку легітимних інтернет-маршрутів без ROA.',
        'Детермінований відкат: збережіть копії `show bgp ipv4 unicast neighbors <ip>` та `key chain`. Щоб миттєво відкотити невдале узгодження GTSM або TCP-AO, видаліть `ttl-security` / `ao` з блоку сусіда (повернувши попередній `password` за потреби) й переконайтеся, що TCP/179 повернувся в `Established`.'
      ],
      cliTitles: [
        'Ротація ключів TCP-AO, GTSM TTL Security і політика Maximum-Prefix в IOS-XE',
        'Перевірка GTSM, ключів TCP-AO і Maximum-Prefix зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 198.51.100.1` підтверджує `GTSM enabled (min TTL 254)`, активний ланцюжок `TCP-AO` `BGP_AO_PEER1` (`SendID: 10, RecvID: 10`) і безпечне заповнення `maximum-prefix 50000` на рівні `14210` (`28.4%`), тоді як `RM_SECURED_IN` блокує префікси RPKI `Invalid` і богонів.',
      comparisonTable: {
        title: 'Механізми захисту площини керування BGP та межі їхньої дії',
        headers: ['Механізм безпеки', 'Яку загрозу нейтралізує', 'Ціна в апаратурі / протоколі', 'Сліпа зона / Обмеження'],
        rows: [
          ['GTSM (`ttl-security hops 1`)', 'Віддалений позашляховий спуфінг TCP SYN/RST', 'Перевірка TTL >=254 на швидкості лінії до CPU', 'Обидва піри мають увімкнути; блокується понад N стрибків'],
          ['`TCP-AO` (`RFC 5925`)', 'Втручання на шляху та інʼєкція TCP RST', 'HMAC-SHA-1/AES-CMAC + ротація за Key-ID', 'Старі ОС операторів підтримують лише MD5'],
          ['`maximum-prefix`', 'Випадковий злив повної таблиці піром / OOM', 'Мінімальний лічильник на сусіда', 'Скидає сесію, якщо не вказано `warning-only`'],
          ['IRR + RPKI/ROV (`RFC 6811`)', 'Помилковий ASN походження / помилкові підпрефікси', 'Синхронізація кешу RTR (`port 323`) + TCAM', 'ROV НЕ перевіряє підробку проміжних ділянок AS-Path']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після увімкнення `neighbor 198.51.100.1 ttl-security hops 1` на вашому WAN-маршрутизаторі раніше стабільний піринг з ISP падає в `Idle`/`Active`',
          causes: [
            'Маршрутизатор провайдера досі працює з типовим `eBGP TTL=1`, тож його пакети BGP надходять із `TTL=1`, не проходячи локальну перевірку GTSM (`TTL < 254`), і тихо відкидаються.'
          ],
          resolution: [
            'Перевірте `show access-lists` / `show platform hardware ... drops` (`ttl`) і домовтеся з ISP про синхронне ввімкнення GTSM, або тимчасово виконайте `no neighbor ... ttl-security`, доки оператор не додасть `ttl-security hops 1`.'
          ]
        },
        {
          symptom:
            'Під час аудиту сфальсифікований анонс `AS 64599 -> AS 64512 -> 198.51.100.0/24` усе одно показує `V` (Valid) у таблиці BGP, хоча RPKI ROV увімкнено і `AS 64599` не авторизована',
          causes: [
            'RPKI Route Origin Validation автентифікує ЛИШЕ крайній правий ASN походження (`64512`), а не проміжні стрибки AS (`64599`) — атака з підробкою шляху за правильного origin проходить ROV безперешкодно.'
          ],
          resolution: [
            'Доповнюйте RPKI ROV жорсткими `prefix-list` + `as-path` фільтрами конуса клієнтів з IRR і відстежуйте аномальні зміни шляхів через BMP/looking-glass.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому GTSM (`ttl-security hops 1`, RFC 5082) захищає eBGP від віддалених підроблених TCP RST набагато надійніше за стандартний eBGP `TTL=1`?',
          a: 'Стандартний eBGP `TTL=1` виставляє `TTL=1` лише для *ваших* вихідних пакетів, але спокійно приймає вхідний сегмент BGP TCP із `TTL=1` — який зловмисник із будь-якої точки Інтернету може надіслати, підібравши початковий TTL під кількість стрибків! З GTSM ви надсилаєте `TTL=255` і відкидаєте все з `TTL < 254`, роблячи фізично неможливим проходження пакетів від віддаленого зловмисника за >=2 маршрутизаторами.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке конкретне операційне обмеження BGP TCP MD5 (`RFC 2385`) усуває `TCP-AO` (`RFC 5925`) у корпоративних і операторських пірингах?',
          a: 'TCP MD5 має лише один активний секрет на сусіда без Key-ID або перекриття термінів дії — зміна пароля в продакшні майже неминуче розриває TCP-сесію BGP, якщо обидві сторони не введуть новий ключ за одну мілісекунду. `TCP-AO` вбудовує явні `SendID`/`RecvID` та вікна `accept-lifetime`/`send-lifetime` у key-chain, забезпечуючи абсолютно безперервну ротацію ключів поряд із сильнішими HMAC-SHA-1 / AES-CMAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `neighbor 198.51.100.1 maximum-prefix 50000 80` може скинути BGP-сесію на 50 001-му префіксі, навіть якщо оператор сподівався покластися на вхідну фільтрацію?',
          a: 'Важливо памʼятати порядок оцінки в IOS-XE: за замовчуванням `maximum-prefix` рахує префікси *після* застосування вхідної політики (`Post-Policy`), ОКРІМ сценаріїв із `soft-reconfiguration inbound` або специфічних платформ/параметрів збереження префіксів — але якщо широкий фільтр на кшталт `0.0.0.0/0 le 24` пропустить 60k несподівано злитих префіксів, ліміт спрацює миттєво! Завжди перевіряйте точний режим підрахунку та усвідомлено задавайте `restart <min>` або `warning-only`.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо підприємство впровадило RPKI ROV (`match rpki invalid -> deny`), чи зможе підготовлений зловмисник усе одно перехопити його префікс без спрацювання RPKI Invalid?',
          a: 'Так. Оскільки RPKI ROV перевіряє ТІЛЬКИ **ASN походження** і **maxLength**, зловмисник може додати легітимний ASN жертви в кінець вигаданого `AS_PATH` (`Attacker_AS Victim_AS`). Апстрім-маршрутизатори побачать `Victim_AS` як джерело, оцінять ROA як `Valid` і приймуть перехоплений шлях, якщо не діють IRR-фільтри конуса піра, ASPA або BGPsec.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка GTSM `TTL>=254`, безперервної ротації TCP-AO та меж RPKI ROV',
        objectives: [
          'Перевірити відкидання пакетів при TTL < 254 проти симетричного `ttl-security hops 1`.',
          'Ротувати key-chain `TCP-AO` із Key 1 на Key 2 без скидання TCP-сокета BGP.'
        ],
        steps: [
          'Увімкніть `ttl-security hops 1` лише на `R1`, залишивши `R2` на стандартному TTL=1; зафіксуйте падіння сесії та поріг TTL у `show bgp neighbors`.',
          'Увімкніть узгоджений `ttl-security hops 1` і `ao BGP_AO_PEER1` (`Key 1`) на обох маршрутизаторах; переконайтеся, що час безперервної роботи `Established` стабільний.',
          'Додайте `Key 2` із перекривними `accept-lifetime` / `send-lifetime`, переведіть активний `SendID` і переконайтеся у відсутності повідомлення скидання `BGP-5-ADJCHANGE`.'
        ]
      }
    },
    {
      title: 'Utwardzanie płaszczyzny sterowania BGP: GTSM/TTL Security, MD5 vs TCP-AO, maximum-prefix, IRR i granice RPKI/ROV',
      designBrief:
        'Zabezpiecz eBGP przed zdalnym resetowaniem TCP i przejęciami tras przez GTSM (RFC 5082), bezprzerwową rotację kluczy TCP-AO (RFC 5925) vs starsze MD5, progi maximum-prefix, filtrowanie IRR oraz RPKI Route Origin Validation (w tym przed czym ROV nie chroni).',
      overview:
        'Ponieważ BGP działa domyślnie na nieszyfrowanym TCP/179, nieutwardzony router brzegowy WAN akceptuje sfałszowane pakiety RST, zrywa sesje TCP MD5 podczas zmiany haseł albo bezkrytycznie przyjmuje przypadkowe wycieki i porwania prefiksów. Produkcyjne utwardzanie IOS-XE łączy Generalized TTL Security Mechanism (GTSM), TCP Authentication Option (`TCP-AO`) z nakładającymi się czasami życia kluczy, ścisłe filtry `maximum-prefix` i `as-path`/IRR oraz walidację pochodzenia RPKI — uczciwie uwzględniając granice RPKI wobec fałszowania AS-Path.',
      keyConcepts: [
        {
          term: 'GTSM / TTL Security (`ttl-security hops <n>`, RFC 5082)',
          detail:
            'Domyślny `TTL=1` blokuje jedynie przesyłanie Twojego własnego pakietu eBGP dalej, lecz atakujący oddalony o 4 skoki nadal może podrobić pakiet docierający do Ciebie z `TTL=1`! Opcja `neighbor <ip> ttl-security hops 1` nakazuje OBUDWOM peerom wysyłać segmenty BGP TCP z `TTL=255` i odrzucać każdy przychodzący segment o `TTL < (255 - 1) = 254` w sprzęcie/CoPP — matematycznie blokując zdalny spoofing! Uwaga: GTSM muszą włączyć OBIE strony i wyklucza się z `ebgp-multihop`.'
        },
        {
          term: 'TCP MD5 (`RFC 2385`) vs TCP-AO (`RFC 5925`) z bezprzerwową rotacją kluczy',
          detail:
            'Starsze `neighbor <ip> password` korzysta ze słabego MD5 bez identyfikatorów Key-ID i harmonogramów życia — zmiana hasła bez milisekundowej synchronizacji po obu stronach resetuje sesję BGP! `TCP-AO` (`neighbor <ip> ao <keychain>`, `RFC 5925`) podnosi algorytmy MAC do `HMAC-SHA-1-96` / `AES-128-CMAC`, chroni numery sekwencyjne i opcje TCP oraz umożliwia bezprzerwową rotację kluczy przez nakładające się okna `send-lifetime` / `accept-lifetime`.'
        },
        {
          term: 'Ochrona `maximum-prefix` i `bgp attribute-filter`',
          detail:
            '`neighbor <ip> maximum-prefix 20000 80 restart 15` loguje ostrzeżenie przy `80%` (`16 000` prefiksów) i rozłącza sesję po przekroczeniu `20 000` tras, ponawiając próbę po 15 minutach (`warning-only` tylko loguje bez zrywania). Łącz z `bgp attribute-filter` / `bgp maxas-limit` dla kwarantanny uszkodzonych atrybutów eksperymentalnych.'
        },
        {
          term: 'Filtrowanie IRR (`bgpq4`) vs RPKI/ROV (`Valid` / `Invalid` / `NotFound`)',
          detail:
            'Narzędzia Internet Routing Registry (`bgpq4`) generują ścisłe wejściowe `ip prefix-list` dla peerów i klientów z obiektów RPSL `route:`/`as-set:`. RPKI ROV (`bgp rpki server tcp ...`) weryfikuje podpisane kryptograficznie wpisy ROA (`Origin-ASN`, `Prefix`, `MaxLength`): odrzucaj `Invalid` (`match rpki invalid -> deny`), akceptuj `Valid` i `NotFound`.'
        },
        {
          term: 'Czego RPKI/ROV NIE POWSTRZYMA (fałszowanie ścieżki i wycieki tras)',
          detail:
            'RPKI ROV sprawdza **WYŁĄCZNIE** **źródłowy** ASN (`ostatni ASN` w `AS_PATH`) i długość maski `<= MaxLength`. Jeśli atakujący dopisze prawdziwy ASN ofiary za własnym ASN (`AS_PATH: Attacker_AS Victim_AS`), RPKI uzna `Victim_AS` za źródło i oznaczy porwaną trasę jako **`Valid`**! Ochrona przed fałszowaniem ścieżki wymaga BGPsec/ASPA albo ścisłych list IRR dla stożków klientów obok RPKI.'
        }
      ],
      architectureDetails: [
        'Architektura: łącz GTSM (`ttl-security hops 1`), pęki kluczy `TCP-AO` (tam, gdzie operator wspiera; w przeciwnym razie mocny MD5), limity CoPP na TCP/179, listy prefiksów generowane z IRR, `maximum-prefix` oraz dwa redundantne walidatory RPKI-RTR odrzucające `RPKI Invalid`.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: wyjaśnij, dlaczego GTSM (`ttl-security hops 1`) bije domyślne `TTL=1`: atakujący z dowolnego miejsca w Internecie może wysłać pakiet docierający na Twój port WAN z pozostałym `TTL=1` wprost do stosu TCP BGP — natomiast żaden zdalny pakiet przechodzący >=2 routery L3 nie może fizycznie przybyć z `TTL >= 254`, dzięki czemu karta liniowa/CoPP odrzuci fałszywe SYN/RST przed kontrolą MD5 czy TCP-AO.',
        'Warunki wstępne i ograniczenia platformy: przed włączeniem `ttl-security hops 1` albo `ao <keychain>` upewnij się, że router ISP/partnera obsługuje RFC 5082 / RFC 5925 (wielu starszych operatorów wspiera wyłącznie MD5 i `TTL=1` — jednostronne włączenie GTSM natychmiast zerwie sesję!). Zweryfikuj dostępność `TCP-AO` między Catalyst 9300/9500 a Catalyst 8300/ASR1K w Twoim wydaniu IOS-XE 17.x oraz uruchom >=2 zróżnicowane cache RPKI-RTR (`port 323`).',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `maximum-prefix` zbyt blisko bieżącej liczby tras (np. `105%` u rosnącego partnera) bez `warning-only` grozi nagłym nieplanowanym zerwaniem sesji; z kolei odrzucanie `RPKI NotFound` wytnie dużą część legalnego ruchu do sieci bez opublikowanych ROA.',
        'Deterministyczny rollback: zachowaj sprzed zmian zrzuty `show bgp ipv4 unicast neighbors <ip>` oraz `key chain`. Aby błyskawicznie wycofać nieudane negocjacje GTSM lub TCP-AO, usuń `ttl-security` / `ao` w sekcji sąsiada (przywracając wcześniejszy `password`, jeśli był używany) i potwierdź powrót TCP/179 do `Established`.'
      ],
      cliTitles: [
        'Rotacja kluczy TCP-AO, GTSM TTL Security i polityka Maximum-Prefix w IOS-XE',
        'Weryfikacja GTSM, kluczy TCP-AO oraz Maximum-Prefix z symulowanym wynikiem'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 198.51.100.1` potwierdza `GTSM enabled (min TTL 254)`, aktywny pęk `TCP-AO` `BGP_AO_PEER1` (`SendID: 10, RecvID: 10`) oraz bezpieczny poziom `maximum-prefix 50000` na `14210` (`28.4%`), podczas gdy `RM_SECURED_IN` odrzuca prefiksy RPKI `Invalid` i bogony.',
      comparisonTable: {
        title: 'Mechanizmy zabezpieczania płaszczyzny sterowania BGP i granice ochrony',
        headers: ['Mechanizm bezpieczeństwa', 'Łagodzone zagrożenie', 'Koszt sprzętowy / protokół', 'Martwa strefa / Ograniczenie'],
        rows: [
          ['GTSM (`ttl-security hops 1`)', 'Zdalny spoofing TCP SYN/RST spoza ścieżki', 'Sprzętowa kontrola TTL >=254 przed CPU', 'Obie strony muszą włączyć; blokada powyżej N skoków'],
          ['`TCP-AO` (`RFC 5925`)', 'Ingerencja w locie i wstrzykiwanie TCP RST', 'HMAC-SHA-1/AES-CMAC + rotacja Key-ID', 'Starsze systemy operatorów wspierają tylko MD5'],
          ['`maximum-prefix`', 'Przypadkowy wyciek pełnej tablicy / OOM', 'Minimalny licznik per sąsiad', 'Zrywa sesję, chyba że ustawiono `warning-only`'],
          ['IRR + RPKI/ROV (`RFC 6811`)', 'Błędny ASN źródłowy / zbyt długie maski', 'Synchronizacja cache RTR (`port 323`) + TCAM', 'ROV NIE weryfikuje fałszowania ścieżki AS-Path']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po włączeniu `neighbor 198.51.100.1 ttl-security hops 1` na routerze WAN wcześniej działający peering z ISP spada do `Idle`/`Active`',
          causes: [
            'Router operatora wciąż używa domyślnego `eBGP TTL=1`, więc jego pakiety BGP docierają z `TTL=1`, nie przechodzą lokalnego sprawdzenia GTSM (`TTL < 254`) i są po cichu odrzucane.'
          ],
          resolution: [
            'Sprawdź `show access-lists` / `show platform hardware ... drops` (`ttl`) i uzgodnij z operatorem równoczesne włączenie GTSM lub cofnij do `no neighbor ... ttl-security`, aż ISP skonfiguruje `ttl-security hops 1`.'
          ]
        },
        {
          symptom:
            'Podczas audytu sfałszowane ogłoszenie `AS 64599 -> AS 64512 -> 198.51.100.0/24` nadal ma status `V` (Valid) w tablicy BGP mimo aktywnego RPKI ROV i braku autoryzacji dla `AS 64599`',
          causes: [
            'RPKI Route Origin Validation uwierzytelnia WYŁĄCZNIE skrajnie prawy ASN źródłowy (`64512`), a nie pośrednie przeskoki AS (`64599`) — atak z sfałszowaną ścieżką przy zachowanym origin przechodzi ROV bez ostrzeżenia.'
          ],
          resolution: [
            'Łącz RPKI ROV ze ścisłymi filtrami `prefix-list` + `as-path` stożków klientów z IRR oraz monitoruj anomalie ścieżek przez BMP/looking-glass.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego GTSM (`ttl-security hops 1`, RFC 5082) broni eBGP przed zdalnymi sfałszowanymi pakietami TCP RST znacznie lepiej niż standardowy eBGP `TTL=1`?',
          a: 'Standardowy eBGP `TTL=1` ustawia `TTL=1` jedynie dla *Twoich* wychodzących pakietów, lecz wciąż akceptuje przychodzący segment BGP TCP docierający z `TTL=1` — który atakujący z dowolnego miejsca w Internecie może podrobić, ustawiając początkowy TTL równy liczbie skoków! Dzięki GTSM wysyłasz `TTL=255` i odrzucasz wszystko z `TTL < 254`, uniemożliwiając fizycznie przejście pakietów od zdalnego atakującego oddalonego o >=2 routery.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie dokładnie ograniczenie operacyjne BGP TCP MD5 (`RFC 2385`) eliminuje `TCP-AO` (`RFC 5925`) w korporacyjnym i operatorskim peeringu?',
          a: 'TCP MD5 ma tylko jeden aktywny sekret na sąsiada bez Key-ID czy nakładających się okien czasowych — zmiana hasła na produkcji niemal zawsze resetuje sesję TCP BGP, jeśli obie strony nie wpiszą nowego klucza dokładnie w tej samej milisekundzie. `TCP-AO` osadza jawne `SendID`/`RecvID` i okna `accept-lifetime`/`send-lifetime` w `key chain`, pozwalając na całkowicie bezprzerwową rotację kluczy obok silniejszej kryptografii HMAC-SHA-1 / AES-CMAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `neighbor 198.51.100.1 maximum-prefix 50000 80` może zrzucić sesję BGP na 50 001. prefiksie, mimo że inżynier oczekiwał ochrony przez filtr wejściowy?',
          a: 'Należy pilnować kolejności oceny w IOS-XE: domyślnie `maximum-prefix` zlicza prefiksy *po* zastosowaniu polityki wejściowej (`Post-Policy`), Z WYJĄTKIEM konfiguracji z `soft-reconfiguration inbound` lub specyficznych trybów/platform — jednak jeśli szeroki filtr np. `0.0.0.0/0 le 24` wpuści 60k niechcący wyciekłych tras, limit zadziała natychmiast! Zawsze weryfikuj dokładny tryb zliczania i świadomie stosuj `restart <min>` albo `warning-only`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli przedsiębiorstwo wdrożyło RPKI ROV (`match rpki invalid -> deny`), czy zaawansowany atakujący nadal może przejąć jego prefiks bez wywołania statusu RPKI Invalid?',
          a: 'Tak. Ponieważ RPKI ROV weryfikuje WYŁĄCZNIE **ASN źródłowy** oraz **maxLength**, atakujący może dopisać prawdziwy ASN ofiary na końcu sfabrykowanego `AS_PATH` (`Attacker_AS Victim_AS`). Nadrzędne routery zobaczą `Victim_AS` jako źródło, ocenią ROA jako `Valid` i zaakceptują porwaną trasę, dopóki nie działają filtry IRR stożka peera, ASPA lub BGPsec.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie GTSM `TTL>=254`, bezprzerwowa rotacja TCP-AO i limity RPKI ROV',
        objectives: [
          'Zweryfikować odrzucanie pakietów o TTL < 254 vs symetryczne `ttl-security hops 1`.',
          'Zrotować pęk kluczy `TCP-AO` z Key 1 do Key 2 bez resetowania gniazda TCP BGP.'
        ],
        steps: [
          'Włącz `ttl-security hops 1` tylko na `R1`, zostawiając `R2` na domyślnym TTL=1; zaobserwuj zerwanie sesji oraz próg TTL w `show bgp neighbors`.',
          'Włącz zgodne `ttl-security hops 1` oraz `ao BGP_AO_PEER1` (`Key 1`) na obu routerach; potwierdź nieprzerwany czas działania `Established`.',
          'Dodaj `Key 2` z nakładającymi się `accept-lifetime` / `send-lifetime`, przełącz aktywny `SendID` i potwierdź brak komunikatu resetu `BGP-5-ADJCHANGE`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. rt-bgp-dampening-slow-peer
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-dampening-slow-peer',
    {
      title: 'Чому Route Flap Dampening нашкодив продакшну (RIPE-378/719) і діагностика зависань BGP Slow-Peer',
      designBrief:
        'Зрозумійте, чому стандартний RFC 2439 Route Flap Dampening спричиняв багатогодинні й кількахвилинні чорні діри в Інтернеті (RIPE-378/RIPE-719), і навчіться виявляти та ізолювати затримки черги відправки TCP BGP Slow-Peer, що гальмують цілі update-groups.',
      overview:
        'Два непомітні механізми площини керування BGP тихо руйнують збіжність у великих WAN і ядрах операторів: застаріле придушення коливань **Route Flap Dampening (RFD)** та **BGP Slow Peers**. RFD створювали для захисту процесорів 1990-х років від шторму маршрутів, але підсилення через path-hunting змушувало стандартний RFD блокувати абсолютно справні префікси до 60 хвилин (доведено в RIPE-378). Тим часом один повільний сусід із перевантаженим WAN-каналом чи малим вікном TCP зупиняє спільний буфер `update-group` в IOS-XE — затримуючи критичні оновлення для *кожного* здорового піра в цій групі.',
      keyConcepts: [
        {
          term: 'Механіка RFC 2439 Route Flap Dampening (`1000 / 2000 / 750 / 15 / 60`)',
          detail:
            'Стандартний `bgp dampening` додає `+1000` штрафних балів за кожне відкликання або зміну атрибута (`500` у деяких реалізаціях за зміну атрибутів), придушує маршрут після перевищення `Suppress Limit = 2000`, експоненційно зменшує штраф із `Half-Life = 15 хв`, знімає блок нижче `Reuse Limit = 750` і обмежує максимум штрафу/тривалості через `Max-Suppress = 60 хв`.'
        },
        {
          term: 'Чому RFD зашкодив продакшну (RIPE-378 і підсилення Path-Hunting)',
          detail:
            'Один-єдиний флап фізичного лінка будь-де в Інтернеті змушує віддалені AS перебирати кілька резервних AS-шляхів («path hunting») перед остаточним відкликанням — генеруючи 4–12 окремих `UPDATE` BGP за **один** збій! Ці проміжні оновлення миттєво перекидають штраф за `2000`, змушуючи далекі роутери блокувати (`d`) абсолютно стабільні мережі на 30–60 хвилин (`RIPE-378` рекомендував вимкнути RFD; `RIPE-719` допускає його ЛИШЕ за високих порогів придушення `>= 6000`).'
        },
        {
          term: 'BGP Update-Groups і як один Slow Peer гальмує здорових сусідів',
          detail:
            'Щоб не форматувати 950 000 префіксів окремо для кожного сусіда, IOS-XE обʼєднує всіх пірів із однаковою вихідною політикою в одну `update-group`. Якщо ОДИН пір у групі страждає від втрати пакетів, мізерного TCP-вікна (`TCP ZeroWindow`) або перевантаженого CPU, реплікація спільної `update-group` зупиняється, щойно її буфер відправки TCP переповниться — затримуючи оновлення для всіх справних пірів тієї самої групи!'
        },
        {
          term: 'Виявлення та ізоляція повільних пірів (`bgp slow-peer`)',
          detail:
            'Увімкніть `bgp slow-peer detection threshold <seconds>` (наприклад, `120–300s` під `address-family` або `template peer-policy`) ТА `bgp slow-peer split-update-group dynamic [permanent]`. Щойно один сусід відстає від групи більш ніж на `threshold` секунд, IOS-XE виселяє цього повільного піра до окремої повільної update-group, щоб здорові піри збігалися на повній швидкості.'
        },
        {
          term: 'Телеметрія IOS-XE для зависань Update-Group (`OutQ` і `Slow Peer`)',
          detail:
            'Перевіряйте `show bgp ipv4 unicast update-group` (поля `Format`, `Pending`, статус `Slow-peer`) разом із `show bgp summary` (стійке `OutQ > 0`!) та `show tcp brief` / `show bgp neighbors | include Send|Buffer` для ізоляції вузьких місць TCP-вікна.'
        }
      ],
      architectureDetails: [
        'Архітектура: тримайте `bgp dampening` **ВИМКНЕНИМ** на межі корпоративних WAN і Route Reflectors (або суворо дотримуйтеся RIPE-719 із `suppress >= 6000` лише при критичній нестабільності піра), і розгортайте `bgp slow-peer detection threshold 120` + `split-update-group dynamic` на кожному Route Reflector і хабі дистрибуції з >=10 сусідами BGP.',
        'Пояснення для співбесіди: коли запитують, чому стандартний `bgp dampening` викликає загадкові 45-хвилинні простої після 5-секундного збою каналу, поясніть підсилення через path-hunting (RIPE-378): один апстрім-флап породжує кілька проміжних `AS_PATH` під час збіжності BGP, кожне оновлення додає `+1000` штрафу, миттєво перевищуючи `2000` і відправляючи префікс у стан придушення `d` (dampened) попри вже стабільний канал.',
        'Передумови та обмеження платформи: перед зниженням `bgp slow-peer detection threshold` нижче `120s` перевірте реальний розкид RTT у WAN/VPN — значення `threshold 10` на завантаженому супутниковому чи 4G-каналі філії хибно класифікуватиме повільний лінк як хронічного slow-peer і зайво дробитиме update-groups (трохи підвищуючи памʼять/CPU IOSd).',
        'Попередження про операційний ризик: `clear ip bgp dampening` обнуляє накопичені штрафи лише локально, проте апстрім-провайдери зі стандартним RFD усе одно продовжують придушувати ваш префікс! Так само ігнорування `bgp slow-peer` на 100-клієнтському Route Reflector дозволяє одному вмираючому філіальному роутеру заморозити маршрутні анонси для 99 здорових офісів/ЦОД.',
        'Детермінований відкат: перевіряйте `show bgp ipv4 unicast dampened-paths` та `show bgp ipv4 unicast update-group` перед правками. Негайно зніміть випадковий dampening командами `no bgp dampening` + `clear ip bgp dampening`; агресивний поділ slow-peer чисто скасовується через `no bgp slow-peer split-update-group dynamic`.'
      ],
      cliTitles: [
        'Ізоляція Slow-Peer в IOS-XE та безпечний базовий профіль без RFD',
        'Діагностика OutQ у Update-Group та виділення Slow-Peer зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast update-group` показує 18 справних учасників в `update-group 1`, які чисто зійшлися на версії `482910/482910`, тоді як деградований пір `10.255.0.88` (`OutQ: 89241`) був автоматично винесений у `Slow-peer update-group 2` — захистивши 18 здорових сусідів від гальмування оновлень.',
      comparisonTable: {
        title: 'Контроль стабільності BGP: старий RFD проти RIPE-719 проти захисту Slow-Peer',
        headers: ['Механізм', 'Типова поведінка', 'Вплив на продакшн', 'Рекомендована конфігурація'],
        rows: [
          ['Стандартний RFD (`bgp dampening`)', 'Suppress `2000`, Half-life `15m`, Max `60m`', 'Придушує стабільні префікси через path hunting', 'ВИМКНЕНО (RIPE-378)'],
          ['Налаштований RFD за RIPE-719', 'Suppress `>= 6000`, Max `60m`', 'Поглинає типовий path hunting без чорних дір', 'Опційно лише на великих межах DFZ'],
          ['Slow-Peer Split (`dynamic`)', 'Вимк. (усі однакові політики в одній групі)', 'Один проблемний пір гальмує всю update-group', 'УВІМКНУТИ (`threshold 120` + `split dynamic`)'],
          ['Slow-Peer `permanent`', 'Ручна ізоляція конкретного сусіда', 'Постійно тримає хронічно повільну філію окремо', 'Для заздалегідь відомих вузьких/проблемних каналів']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після 3-секундного збою пірингу ISP у `show bgp` на корпоративному ядрі біля партнерського `/24` стоїть прапорець `d` протягом 35 хвилин, хоча канал партнера давно стабільний',
          causes: [
            'Увімкнений застарілий `bgp dampening` зі стандартним порогом придушення `2000`, і проміжні оновлення path-hunting виштовхнули штраф вище `2000`.'
          ],
          resolution: [
            'Перевірте через `show bgp ipv4 unicast dampened-paths` і `show bgp <prefix>` (`dampinfo: penalty ... suppressed`).',
            'Негайно очистьте через `clear ip bgp dampening <prefix>` і назавжди видаліть `bgp dampening` із шаблонів BGP згідно з RIPE-378.'
          ]
        },
        {
          symptom:
            'Усі 20 філіальних роутерів за RR чекають по 4+ хвилини на отримання щойно анонсованого `/24` із ЦОД, попри завантаження CPU 5% і 19 абсолютно вільних каналів',
          causes: [
            'Філія #20 має сильні втрати пакетів / крихітне TCP-вікно (`OutQ` зростає), зупиняючи спільну `update-group` для всіх 20 учасників.'
          ],
          resolution: [
            'Перевірте `show bgp summary` (стовпець `OutQ`) і `show bgp ipv4 unicast update-group`.',
            'Увімкніть `bgp slow-peer detection threshold 120` і `bgp slow-peer split-update-group dynamic` (та усуньте перевантаження/MTU на каналі філії #20).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому документ RIPE-378 рекомендував ВИМКНУТИ стандартний Cisco BGP Route Flap Dampening (`1000/2000/750/15/60`) і як path hunting запускає хибне придушення?',
          a: 'Коли один префікс відкликається в апстрімі, віддалені BGP-роутери отримують відкликання не миттєво — вони перебирають 3–8 запасних проміжних шляхів («path hunting») до повної збіжності. Кожне проміжне оновлення додає штраф RFD (`+1000`), легко пробиваючи стелю `2000` навіть після єдиного ізольованого флапу лінка — створюючи чорні діри для здорових маршрутів на 30–60 хвилин.',
          difficulty: 'Principal'
        },
        {
          q: 'Як один перевантажений філіальний маршрутизатор на повільному WAN-каналі може затримати збіжність BGP для 30 абсолютно незалежних швидкісних дата-центрів?',
          a: 'IOS-XE формує одну спільну `update-group` для всіх сусідів із ідентичною вихідною політикою, щоб формувати UPDATE лише один раз. Якщо один учасник припиняє підтверджувати TCP-сегменти (`OutQ` заповнюється), спільна update-group сповільнює формування й реплікацію до швидкості найповільнішого учасника, доки `bgp slow-peer split-update-group dynamic` не відселить повільного піра.',
          difficulty: 'Principal'
        },
        {
          q: 'Про що свідчить прапорець `h` проти `d` у `show bgp ipv4 unicast`, коли налаштований Route Flap Dampening?',
          a: '`h` (`history`) означає, що префікс раніше флапав і має спадаючий штраф нижче порогу придушення (або зараз відкликаний зі збереженою історією — за наявності дійсного шляху він НЕ блокується). `d` (`dampened`) означає, що штраф перевищив `suppress-limit` (`2000`), тому BGP активно виключає маршрут із вибору best-path та анонсів, доки штраф не впаде нижче `reuse-limit` (`750`).',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `bgp slow-peer split-update-group dynamic` переніс відстаючого сусіда в окрему повільну update-group, коли цей сусід повернеться до початкової групи?',
          a: 'У режимі `dynamic` (без `permanent`), щойно повільний пір розгребе свою чергу TCP `OutQ` і наздожене версію таблиці основної групи протягом інтервалу відновлення, IOS-XE автоматично зливає його назад у первинну update-group для економії памʼяті та CPU. `permanent` утримує його ізольованим до ручного втручання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення придушення RFD при path-hunting та ізоляція гальмування Slow-Peer',
        objectives: [
          'Продемонструвати, як стандартний `bgp dampening` блокує префікс після швидких змін атрибутів.',
          'Спостерігати зависання update-group через `OutQ` та перевірити відновлення через `slow-peer split-update-group dynamic`.'
        ],
        steps: [
          'Увімкніть `bgp dampening` на `R1` і тричі за 15 секунд перемкніть анонсований MED/шлях на `R2`; зафіксуйте прапорець `d` у `show bgp dampened-paths` і видаліть `bgp dampening`.',
          'Налаштуйте `R1` як RR для `R2` і `R3` в одній `update-group`; придушіть канал або TCP receive window для `R3`, одночасно вкидаючи 5 000 префіксів на `R1`.',
          'Увімкніть `bgp slow-peer detection threshold 60` + `split-update-group dynamic` на `R1`; підтвердьте, що `R2` збігається миттєво, поки `R3` виділено в повільну update-group.'
        ]
      }
    },
    {
      title: 'Dlaczego Route Flap Dampening szkodził produkcji (RIPE-378/719) i diagnostyka blokad BGP Slow-Peer',
      designBrief:
        'Zrozum, dlaczego domyślny RFC 2439 Route Flap Dampening wywoływał wielominutowe czarne dziury w Internecie (RIPE-378/RIPE-719), oraz diagnozuj i izoluj zatory kolejki wysyłania TCP BGP Slow-Peer spowalniające całe update-groups.',
      overview:
        'Dwa niepozorne mechanizmy płaszczyzny sterowania BGP potrafią po cichu sparaliżować konwergencję dużych sieci WAN i rdzeni operatorskich: przestarzałe **Route Flap Dampening (RFD)** oraz **BGP Slow Peers**. RFD powstało, by chronić procesory z lat 90. przed niestabilnością tras, jednak amplifikacja path-hunting sprawiała, że domyślny RFD wyciszał całkowicie sprawne prefiksy nawet na 60 minut (opisane w RIPE-378). Z kolei pojedynczy wolny sąsiad na przeciążonym łączu WAN lub z małym oknem TCP blokuje współdzielony bufor `update-group` w IOS-XE — opóźniając krytyczne aktualizacje dla *każdego* zdrowego sąsiada w tej grupie.',
      keyConcepts: [
        {
          term: 'Mechanika RFC 2439 Route Flap Dampening (`1000 / 2000 / 750 / 15 / 60`)',
          detail:
            'Domyślny `bgp dampening` dolicza `+1000` kary za każde wycofanie lub zmianę atrybutu (`500` w części implementacji za samą zmianę atrybutu), tłumi trasę po przekroczeniu `Suppress Limit = 2000`, wygładza wykładniczo z `Half-Life = 15 min`, odblokowuje poniżej `Reuse Limit = 750` i ogranicza maksymalną karę/czas przez `Max-Suppress = 60 min`.'
        },
        {
          term: 'Dlaczego RFD szkodził produkcji (RIPE-378 i amplifikacja Path-Hunting)',
          detail:
            'Pojedynczy flap fizycznego łącza gdziekolwiek w Internecie zmusza odległe AS do przejścia przez kilka zapasowych ścieżek AS („path hunting”) przed ostatecznym wycofaniem — generując 4–12 osobnych komunikatów BGP `UPDATE` dla **jednego** zdarzenia! Te pośrednie aktualizacje błyskawicznie przebijają próg `2000`, powodując blokadę (`d`) całkowicie stabilnych sieci na 30–60 minut (`RIPE-378` zalecił wyłączenie RFD; `RIPE-719` dopuszcza go WYŁĄCZNIE przy wysokich progach `>= 6000`).'
        },
        {
          term: 'BGP Update-Groups i jak jeden Slow Peer zatrzymuje zdrowych sąsiadów',
          detail:
            'Aby nie formatować 950 000 prefiksów osobno dla każdego peera, IOS-XE pakuje wszystkich sąsiadów o identycznej polityce wyjściowej do jednej grupy `update-group`. Jeśli JEDEN peer w tej grupie doświadcza strat pakietów, mikroskopijnego okna TCP (`TCP ZeroWindow`) lub przeciążonego CPU, replikacja całej `update-group` zatrzymuje się po zapełnieniu bufora wysyłania TCP — wstrzymując aktualizacje dla każdego sprawnego sąsiada w grupie!'
        },
        {
          term: 'Wykrywanie i izolowanie wolnych peerów (`bgp slow-peer`)',
          detail:
            'Włącz `bgp slow-peer detection threshold <seconds>` (np. `120–300s` w `address-family` lub `template peer-policy`) ORAZ `bgp slow-peer split-update-group dynamic [permanent]`. Gdy pojedynczy sąsiad pozostaje w tyle za grupą o ponad `threshold` sekund, IOS-XE przenosi go do osobnej wolnej update-group, by zdrowi sąsiedzi osiągali konwergencję z pełną prędkością.'
        },
        {
          term: 'Telemetria IOS-XE dla zatorów Update-Group (`OutQ` i `Slow Peer`)',
          detail:
            'Analizuj `show bgp ipv4 unicast update-group` (sprawdzając `Format`, `Pending`, status `Slow-peer`) razem z `show bgp summary` (ciągle rosnące `OutQ > 0`!) oraz `show tcp brief` / `show bgp neighbors | include Send|Buffer`, aby wyizolować wąskie gardła okna TCP.'
        }
      ],
      architectureDetails: [
        'Architektura: utrzymuj `bgp dampening` **WYŁĄCZONE** na brzegach korporacyjnych WAN i Route Reflectorach (lub stosuj ściśle parametry RIPE-719 `suppress >= 6000` tylko przy skrajnej niestabilności peera) oraz wdrażaj `bgp slow-peer detection threshold 120` + `split-update-group dynamic` na każdym Route Reflectorze i hubie obsługującym >=10 sąsiadów BGP.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: zapytany, dlaczego domyślny `bgp dampening` wywołuje tajemnicze 45-minutowe awarie po 5-sekundowym zaniku łącza, wskaż amplifikację path-hunting (RIPE-378): jeden flap u źródła wywołuje kilka przejściowych `AS_PATH` w trakcie konwergencji BGP, z których każdy dokłada `+1000` kary, błyskawicznie przekraczając `2000` i oznaczając prefiks jako tłumiony `d` (dampened) mimo stabilnego już łącza.',
        'Warunki wstępne i ograniczenia platformy: przed obniżeniem `bgp slow-peer detection threshold` poniżej `120s` zmierz naturalną wariancję RTT w sieci WAN/VPN — wartość `threshold 10` na obciążonym łączu satelitarnym lub 4G oddziału błędnie sklasyfikuje normalny link jako chroniczny slow-peer i niepotrzebnie podzieli update-groups (lekko zwiększając zużycie CPU/RAM w IOSd).',
        'Ostrzeżenie o ryzyku operacyjnym: `clear ip bgp dampening` czyści kary wyłącznie lokalnie, lecz operatorzy nadrzędni z domyślnym RFD nadal będą blokować Twój prefiks! Równie groźne jest pominięcie `bgp slow-peer` na 100-oddziałowym Route Reflectorze, gdzie jeden umierający router oddziałowy zamraża rozgłaszanie tras dla 99 sprawnych biur i centrów danych.',
        'Deterministyczny rollback: przed zmianą sprawdź `show bgp ipv4 unicast dampened-paths` oraz `show bgp ipv4 unicast update-group`. Natychmiast usuń przypadkowe tłumienie przez `no bgp dampening` + `clear ip bgp dampening`; zbyt agresywne dzielenie slow-peer wycofasz przez `no bgp slow-peer split-update-group dynamic`.'
      ],
      cliTitles: [
        'Izolacja Slow-Peer w IOS-XE i bezpieczna konfiguracja bazowa bez RFD',
        'Diagnostyka OutQ w Update-Group i wydzielanie Slow-Peer z symulowanym wynikiem'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast update-group` wykazuje 18 zdrowych członków w `update-group 1` w pełni zbieżnych na wersji `482910/482910`, podczas gdy zdegradowany peer `10.255.0.88` (`OutQ: 89241`) został automatycznie odseparowany do `Slow-peer update-group 2` — chroniąc 18 sprawnych sąsiadów przed blokadą aktualizacji.',
      comparisonTable: {
        title: 'Mechanizmy stabilności BGP: stary RFD vs RIPE-719 vs ochrona Slow-Peer',
        headers: ['Mechanizm', 'Zachowanie domyślne', 'Wpływ produkcyjny', 'Zalecane ustawienie'],
        rows: [
          ['Domyślny RFD (`bgp dampening`)', 'Suppress `2000`, Half-life `15m`, Max `60m`', 'Wycisza stabilne prefiksy przez path hunting', 'WYŁĄCZONE (RIPE-378)'],
          ['RFD dostrojony wg RIPE-719', 'Suppress `>= 6000`, Max `60m`', 'Pochłania typowy path hunting bez czarnych dziur', 'Opcjonalnie tylko na dużych stykach DFZ'],
          ['Slow-Peer Split (`dynamic`)', 'Wył. (jedna grupa dla identycznych polityk)', 'Jeden przeciążony peer zatrzymuje całą grupę', 'WŁĄCZ (`threshold 120` + `split dynamic`)'],
          ['Slow-Peer `permanent`', 'Ręczna izolacja konkretnego sąsiada', 'Stale separuje chronicznie wolny oddział', 'Stosuj dla znanych wolnych/stratnych łącz']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po 3-sekundowym wahnięciu sesji z ISP w `show bgp` na rdzeniu korporacyjnym przy `/24` partnera widnieje flaga `d` przez 35 minut, mimo że łącze partnera jest już w pełni stabilne',
          causes: [
            'Włączony jest przestarzały `bgp dampening` z domyślnym progiem tłumienia `2000`, a aktualizacje pośrednie path-hunting wywindowały karę powyżej `2000`.'
          ],
          resolution: [
            'Zweryfikuj przez `show bgp ipv4 unicast dampened-paths` oraz `show bgp <prefix>` (`dampinfo: penalty ... suppressed`).',
            'Wyczyść natychmiast przez `clear ip bgp dampening <prefix>` i trwale usuń `bgp dampening` z szablonów BGP zgodnie z RIPE-378.'
          ]
        },
        {
          symptom:
            'Wszystkie 20 routerów oddziałowych za RR czeka po 4+ minuty na poznanie nowo ogłoszonego `/24` z DC, mimo że CPU wynosi 5%, a 19 łączy jest całkowicie bezczynnych',
          causes: [
            'Oddział #20 ma silne straty pakietów lub małe okno TCP (rosnące `OutQ`), blokując współdzieloną `update-group` dla wszystkich 20 sąsiadów.'
          ],
          resolution: [
            'Sprawdź `show bgp summary` (kolumna `OutQ`) oraz `show bgp ipv4 unicast update-group`.',
            'Włącz `bgp slow-peer detection threshold 120` oraz `bgp slow-peer split-update-group dynamic` (oraz napraw przeciążenie/MTU na łączu oddziału #20).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dokument RIPE-378 zalecił WYŁĄCZENIE domyślnego mechanizmu Cisco BGP Route Flap Dampening (`1000/2000/750/15/60`) i jak path hunting wywołuje fałszywe tłumienie?',
          a: 'Gdy jeden prefiks znika w górze sieci, odległe routery BGP nie otrzymują wycofania natychmiast — przechodzą przez 3–8 alternatywnych ścieżek zapasowych („path hunting”) aż do pełnej konwergencji. Każda przejściowa aktualizacja nalicza karę RFD (`+1000`), łatwo przebijając próg `2000` nawet po pojedynczym krótkim flapie łącza — odcinając sprawne trasy na 30–60 minut.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób pojedynczy przeciążony router oddziałowy na wolnym łączu WAN może opóźnić konwergencję BGP dla 30 zupełnie niezależnych szybkich centrów danych?',
          a: 'IOS-XE tworzy jedną wspólną `update-group` dla wszystkich sąsiadów z identyczną polityką wyjściową, aby formatować komunikaty UPDATE tylko raz. Jeśli jeden członek przestaje potwierdzać segmenty TCP (kolejka `OutQ` puchnie), wspólna update-group dławi generowanie i replikację do tempa najwolniejszego członka, dopóki `bgp slow-peer split-update-group dynamic` nie wydzieli wolnego peera.',
          difficulty: 'Principal'
        },
        {
          q: 'Co oznacza flaga `h` vs `d` w `show bgp ipv4 unicast`, gdy skonfigurowano Route Flap Dampening?',
          a: '`h` (`history`) oznacza, że prefiks wcześniej flapował i niesie wygasającą karę poniżej progu tłumienia (albo jest wycofany z zachowaną historią — gdy istnieje ważna ścieżka, NIE jest blokowany). `d` (`dampened`) oznacza, że kara przekroczyła `suppress-limit` (`2000`), więc BGP aktywnie wstrzymuje trasę przed wyborem best-path i rozgłaszaniem, aż kara spadnie poniżej `reuse-limit` (`750`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `bgp slow-peer split-update-group dynamic` przeniesie opóźnionego sąsiada do osobnej wolnej grupy update-group, kiedy ten sąsiad powróci do pierwotnej grupy?',
          a: 'W trybie `dynamic` (bez `permanent`), gdy tylko wolny peer opróżni swoją kolejkę TCP `OutQ` i dogoni wersję tablicy grupy głównej przez okres stabilizacji, IOS-XE automatycznie scala go z powrotem z pierwotną update-group dla oszczędności CPU i RAM. `permanent` utrzymuje separację aż do ręcznego usunięcia.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie tłumienia RFD przy path-hunting oraz izolacja zatoru Slow-Peer',
        objectives: [
          'Pokazać, jak domyślny `bgp dampening` wycisza prefiks po szybkich zmianach atrybutów.',
          'Zaobserwować blokadę update-group przez `OutQ` i potwierdzić naprawę przez `slow-peer split-update-group dynamic`.'
        ],
        steps: [
          'Włącz `bgp dampening` na `R1` i przełącz ogłaszany MED/ścieżkę na `R2` trzy razy w ciągu 15 sekund; zaobserwuj flagę `d` w `show bgp dampened-paths` i usuń `bgp dampening`.',
          'Skonfiguruj `R1` jako RR dla `R2` i `R3` w jednej `update-group`; zdław łącze lub okno odbiorcze TCP dla `R3`, wstrzykując 5 000 prefiksów na `R1`.',
          'Włącz `bgp slow-peer detection threshold 60` + `split-update-group dynamic` na `R1`; potwierdź, że `R2` uzyskuje konwergencję natychmiast, gdy `R3` trafia do wolnej update-group.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. rt-bgp-gr-vs-nsr-gshut
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-gr-vs-nsr-gshut',
    {
      title: 'BGP Graceful Restart (RFC 4724) проти IOS-XE NSR + Graceful Shutdown (graceful-shutdown)',
      designBrief:
        'Зіставте BGP Graceful Restart (RFC 4724), IOS-XE Nonstop Routing (NSR/SSO) та RFC 8326 Graceful Shutdown (65535:0) із суворою операційною чесністю — чітко розмежовуючи перезапуск площини керування при збереженій площині даних від збоїв вузла чи лінка, де застарілі маршрути посилюють чорну діру.',
      overview:
        'Небагато тем породжують більше хибного відчуття безпеки в корпоративних архітектурах, ніж Graceful Restart (GR) і Nonstop Routing (NSR). Ані GR, ані NSR НЕ рятують від втрати пакетів під час зникнення живлення, апаратної відмови супервізора на одно-SUP комутаторі чи обриву оптоволокна! Обидва захищають **виключно** під час **перезапуску площини керування або перемикання RP/SUP, поки фізична площина даних продовжує працювати** — ба більше, при реальному падінні вузла сліпе утримання застарілих маршрутів GR активно **затримує** перемикання і збільшує втрати пакетів без координації з апаратним BFD із C-бітом. Для планового обслуговування справжнім інструментом безболісного відведення трафіку є **BGP Graceful Shutdown (`RFC 8326`, спільнота `65535:0`)**.',
      keyConcepts: [
        {
          term: 'Межі дії Graceful Restart (`RFC 4724`) і пастка чорної діри застарілих маршрутів',
          detail:
            'GR узгоджує `Restart Time` (`120s`) та `Stalepath Time` (`360s`). Якщо процес BGP роутера перезапускається або перемикає SUP, поки **площина пересилання лишається живою**, сусід позначає маршрути як **застарілі (stale)** (`Forwarding State` bit) і продовжує пересилати пакети до отримання `End-of-RIB`. КРИТИЧНЕ ОБМЕЖЕННЯ: якщо маршрутизатор **реально завис/упав повністю** чи втратив лінк даних, збережені застарілі маршрути на сусіді продовжують слати трафік у мертвий вузол, доки не мине `restart-time` (`120s` простою!) — ЯКЩО тільки апаратний BFD із C-бітом миттєво не покладе лінк.'
        },
        {
          term: 'IOS-XE Nonstop Routing (`NSR` / `neighbor ha-mode sso`) проти GR',
          detail:
            'GR потребує **сприяння сусіда** (вимагає підтримки capability з боку віддаленого ISP/піра і супроводжується коротким скиданням TCP + ресинхронізацією End-of-RIB). **NSR** (`neighbor <ip> ha-mode sso`) є **повністю прозорим для сусідів**: на дво-RP/дво-SUP апаратурі (ASR1006-X, Catalyst 8500/9600/9400 Dual-SUP або C9500 SVL) активний RP безперервно дзеркалює стан TCP-сокета (`TCP sequence/ACK`) та таблицю BGP RIB на резервний RP, тож перемикання RP/SUP навіть не скидає TCP-сесію! Важливо: однопроцесорні пристрої (автономні Cat8300/C9300) не можуть виконувати справжній дво-RP NSR — лише GR.'
        },
        {
          term: 'Взаємодія BFD із Control-Plane Independent (`C-bit`) та GR/NSR',
          detail:
            'Якщо BFD працює програмно на CPU без апаратного розвантаження (`C-bit = 0`), під час перезавантаження площини керування пакети BFD зупиняються, сусід миттєво рве сесію BGP і викидає застарілі маршрути GR — ламаючи GR! Навпаки, апаратно розвантажений BFD (`C-bit = 1`) продовжує відповідати під час перемикання RP (даючи GR/NSR відпрацювати) і водночас субсекундно падає при справжньому обриві волокна.'
        },
        {
          term: 'Планове обслуговування: BGP Graceful Shutdown (`RFC 8326`, `65535:0`)',
          detail:
            'Перед оновленням ОС чи виведенням маршрутизатора в ремонт НІКОЛИ не робіть просто `shut` на BGP-сесію і не покладайтеся на таймери GR. Налаштування `neighbor <ip> shutdown graceful <sec> local-preference <lp>` (або `bgp graceful-shutdown all`) позначає вихідні маршрути добре відомою спільнотою `65535:0` (`GRACEFUL_SHUTDOWN`) і знижує `LOCAL_PREF` (наприклад, до `0`), даючи сусідам у межах AS/Інтернету плавно перевести потоки на здорові резервні виходи *ще до* розриву TCP!'
        },
        {
          term: 'Чесні межі збіжності (ніколи не обіцяйте безумовних «нульових втрат пакетів»)',
          detail:
            'Ані GR, ані NSR, ані Graceful Shutdown не гарантують універсальної «нульової втрати пакетів» за всіх аварій: (1) непланове падіння єдиного вузла або обрив лінка завжди втрачає пакети в польоті, доки BFD/IGP/PIC не перебудують шлях (`50ms–500ms+`); (2) Graceful Shutdown усе ще може мати короткі мікровтрати, якщо ISP ігнорує `65535:0` або пакети в польоті застають момент перемикання FIB; (3) режим помічника GR (`bgp graceful-restart`) допомагає лише при збереженій площині даних.'
        }
      ],
      architectureDetails: [
        'Архітектура: використовуйте **NSR (`ha-mode sso`)** на дво-RP/SUP маршрутизаторах (`C9600/C9400 Dual-SUP`, `ASR1006-X`, `C9500 SVL`) разом із **GR helper** (`bgp graceful-restart`) на зовнішніх стиках та обовʼязковим **BGP Graceful Shutdown (`RFC 8326`)** як першим кроком кожного сценарію планового обслуговування.',
        'Пояснення для співбесіди: коли інтервʼюер запитує «Чи гарантує увімкнення BGP Graceful Restart нульову втрату пакетів при перезавантаженні або краху маршрутизатора?», відповідайте прямо: **Ні!** GR захищає *лише* тоді, коли перезапускається площина керування, а площина пересилання даних продовжує працювати (наприклад, перемикання SSO/ISSU RP чи рестарт демона). Під час реального зникнення живлення, холодного перезавантаження або обриву волокна утримання застарілих маршрутів GR створює багатомінутну чорну діру, якщо апаратний C-bit BFD або фізичне падіння лінка негайно не виявлять збій пересилання.',
        'Передумови та обмеження платформи: перед увімкненням `ha-mode sso` (NSR) перевірте апаратну архітектуру: дво-SUP/дво-RP (`C9400/C9600/ASR1006-X`) або StackWise Virtual (`C9500 SVL`) підтримують справжню синхронізацію стану TCP/BGP; однопроцесорні роутери (`Catalyst 8300`, автономний `C9500`) не підтримують NSR і покладаються на GR + резервні сусіди. Переконайтеся, що віддалені піри обробляють `65535:0` (`GRACEFUL_SHUTDOWN`) у вхідних `route-map` (`set local-preference 0`) — інакше сама команда `shutdown graceful` без реакції сусіда не відведе трафік!',
        'Попередження про операційний ризик: безумовне увімкнення `bgp graceful-restart` на двовузловій межі WAN БЕЗ апаратного C-bit BFD чи швидкого детектування link-down залишає сусідів направляти трафік у мертвий одно-SUP маршрутизатор протягом `120` секунд на застарілих маршрутах. Також памʼятайте, що увімкнення capability `bgp graceful-restart` узгоджується в `OPEN` і скидає активні BGP-сесії!',
        'Детермінований відкат: щоб чисто скасувати активне планове відведення трафіку, виконайте `no neighbor <ip> shutdown graceful ...` (або `no bgp graceful-shutdown all`), миттєво відновлюючи штатний `LOCAL_PREF` без скидання TCP. Зберігайте базові знімки `show bgp summary` та `show redundancy` перед зміною `ha-mode sso` чи таймерів GR.'
      ],
      cliTitles: [
        'NSR (`ha-mode sso`), координація Graceful Restart і RFC 8326 Graceful Shutdown в IOS-XE',
        'Перевірка NSR, Graceful Restart та Graceful Shutdown зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors` підтверджує `SSO/NSR enabled: Yes, synced with Standby RP (state: Steady)` на внутрішньому RR-пірі та активний `Graceful shutdown (community 65535:0, local-pref 0)` для планового відведення трафіку з eBGP-сусіда перед роботами — чітко відмежовуючи це від непланових збоїв площини пересилання.',
      comparisonTable: {
        title: 'Чесне порівняння механізмів відмовостійкості та планового виведення BGP',
        headers: ['Механізм', 'Захист при краху площини даних?', 'Перемикання RP площини керування', 'Потребує підтримки піром?'],
        rows: [
          ['Graceful Restart (`RFC 4724`)', 'НІ (застарілі маршрути створюють чорну діру!)', 'Зберігає пересилання за живого DP до `120s`', 'Так (пір має бути GR helper + скидання при ввімкненні)'],
          ['IOS-XE NSR (`ha-mode sso`)', 'НІ (падіння єдиного шасі/лінка SVL втрачає трафік)', 'Прозорий перехід TCP/BGP на Standby RP', 'Ні (повністю прозорий; потрібне Dual-RP/SVL залізо)'],
          ['Graceful Shutdown (`RFC 8326`)', 'N/A (превентивне відведення до робіт)', 'Відводить потоки через `65535:0` перед рестартом', 'Так (піри мають знижувати LP по `65535:0` на вході)'],
          ['Апаратний C-Bit BFD + PIC Edge', 'Субсекундне (`~150ms`) відновлення лінка/вузла', 'Переживає рестарт RP при апаратному BFD (`C=1`)', 'Так (обидва піри з BFD; Add-Path/резервний вихід)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Дво-SUP маршрутизатор переживає перемикання RP (`SSO`), проте `show bgp summary` на віддаленому ISP скидається до `00:00:05` замість збереження `Established`',
          causes: [
            'На eBGP-сусіді пропущено `neighbor <isp> ha-mode sso` (NSR), або віддалений eBGP-пір не мав GR / зафіксував падіння програмного BFD без C-біта й розірвав TCP під час перемикання.'
          ],
          resolution: [
            'Перевірте `show bgp neighbors <ip> | include SSO|Graceful` та `show bfd neighbors details` (`C-bit`).',
            'Увімкніть `ha-mode sso` на підтримуваних Dual-RP/SVL пірах і переконайтеся, що BFD розвантажений апаратно (`C=1`), або коректно налаштуйте GR helper.'
          ]
        },
        {
          symptom:
            'Виконано `neighbor 198.51.100.1 shutdown graceful 180 local-preference 0` перед обслуговуванням, але вхідний трафік від ISP продовжує надходити аж до вимкнення лінка',
          causes: [
            'Апстрім-провайдер або ігнорує добре відому спільноту `65535:0` на вході (немає правила `CL_GSHUT`), АБО на сусіді відсутній `send-community`, тож `65535:0` обрізається на виході!'
          ],
          resolution: [
            'Перевірте активність `send-community` (`show bgp neighbors <ip> advertised-routes`), перевірте зниження `LOCAL_PREF` через looking-glass провайдера або доповніть тимчасовим `AS-Path prepend` для операторів без RFC 8326.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому увімкнення BGP Graceful Restart (`RFC 4724`) іноді робить непланову втрату живлення маршрутизатора НАБАГАТО гіршою, ніж без GR?',
          a: 'GR допомагає лише тоді, коли **площина керування** перезапускається за живої **площини пересилання**. Якщо ж маршрутизатор зазнав повної втрати живлення чи паніки ядра, GR змушує сусідів утримувати **застарілі** маршрути на мертвий роутер протягом `restart-time` (`120s`), затримуючи перехід на резервні шляхи, якщо тільки фізичне падіння лінка або апаратний C-bit BFD миттєво не перекриють GR.',
          difficulty: 'Principal'
        },
        {
          q: 'Розмежуйте IOS-XE Nonstop Routing (NSR) і Graceful Restart (GR) за вимогами до обладнання та видимістю для сусідів.',
          a: 'GR вимагає від обох сусідів підтримки RFC 4724; при перемиканні TCP-сокет закривається, а піри утримують застарілу FIB до завершення End-of-RIB. NSR (`ha-mode sso`) вимагає локального апаратного резервування Dual-RP/SUP або SVL для дзеркалювання живих номерів послідовностей TCP і стану BGP RIB на standby RP — що робить перемикання RP на 100% невидимим для віддалених пірів без потреби в підтримці GR з їхнього боку.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому RFC 8326 BGP Graceful Shutdown (`65535:0`) переводить трафік перед оновленням ОС безпечніше, ніж опора на Graceful Restart під час перезавантаження?',
          a: 'Graceful Shutdown проактивно знижує `LOCAL_PREF` (типово до `0`) на сусідах *за кілька хвилин до* вимкнення будь-якого інтерфейсу чи процесу BGP, дозволяючи глобальним площинам керування чисто перейти на здорові резервні виходи, поки основний канал ще на 100% справний — не покладаючись на застарілі таймери FIB чи втрату пакетів у польоті.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо організація розгортає програмний CPU-BFD (`100ms x 3`) у поєднанні з BGP Graceful Restart під час перемикання супервізора?',
          a: 'Оскільки програмний BFD залежить від CPU площини керування (`C-bit = 0`), пакети BFD припиняються під час перемикання супервізора. За 300 мс BFD-сесія сусіда спливає й миттєво ініціює розрив BGP — передчасно знищуючи застарілі шляхи GR замість того, щоб коректно дочекатися відновлення площини керування.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Репетиція передсервісного виведення з RFC 8326 Graceful Shutdown (`65535:0`)',
        objectives: [
          'Переконатися, що вихідний анонс `65535:0` знижує `LOCAL_PREF` сусіда до `0` ще до вимкнення лінка.',
          'Порівняти утримання застарілих шляхів GR із миттєвим скиданням через лінк/BFD.'
        ],
        steps: [
          'Налаштуйте `CL_GSHUT` (`permit graceful-shutdown` -> `set local-preference 0`) на вході `ISP-SIM` і `CORE-2` у бік `EDGE-1`.',
          'Виконайте `neighbor <ip> shutdown graceful 120 local-preference 0` на `EDGE-1` та спостерігайте миттєвий перехід `LOCAL_PREF 0` на `EDGE-2` без розриву TCP.',
          'Перевірте через `show bgp ipv4 unicast`, що трафік повністю пішов з `EDGE-1`, перш ніж запускати змодельоване перезавантаження.'
        ]
      }
    },
    {
      title: 'BGP Graceful Restart (RFC 4724) a IOS-XE NSR i Graceful Shutdown (graceful-shutdown)',
      designBrief:
        'Porównaj BGP Graceful Restart (RFC 4724), IOS-XE Nonstop Routing (NSR/SSO) i RFC 8326 Graceful Shutdown (65535:0) z pełną uczciwością operacyjną — wyraźnie rozdzielając restart płaszczyzny sterowania przy działającej płaszczyźnie danych od awarii węzła lub łącza, gdzie przestarzałe trasy wydłużają czarną dziurę.',
      overview:
        'Niewiele tematów budzi w architekturach korporacyjnych tyle złudnego poczucia bezpieczeństwa co Graceful Restart (GR) i Nonstop Routing (NSR). Ani GR, ani NSR NIE zapobiegają utracie pakietów przy zaniku zasilania, awarii pojedynczego nadzorcy SUP czy przecięciu światłowodu! Oba chronią **wyłącznie** podczas **restartu płaszczyzny sterowania lub przełączenia RP/SUP przy zachowaniu żywej płaszczyzny przekazywania** — a przy realnym zawieszeniu węzła ślepe podtrzymywanie przestarzałych tras GR aktywnie **opóźnia** przełączenie i wydłuża czarną dziurę bez sprzętowego BFD z bitem C. Do planowanych prac właściwym mechanizmem bezinwazyjnego opróżniania ruchu jest **BGP Graceful Shutdown (`RFC 8326`, społeczność `65535:0`)**.',
      keyConcepts: [
        {
          term: 'Zakres Graceful Restart (`RFC 4724`) i pułapka czarnej dziury przestarzałych tras',
          detail:
            'GR negocjuje `Restart Time` (`120s`) oraz `Stalepath Time` (`360s`). Jeśli proces BGP routera restartuje się lub przełącza SUP, podczas gdy **płaszczyzna przekazywania nadal działa**, sąsiad oznacza trasy jako **przestarzałe (stale)** (`Forwarding State` bit) i przekazuje ruch aż do nadejścia `End-of-RIB`. KRYTYCZNE OGRANICZENIE: jeśli router **naprawdę padł całkowicie** lub stracił łącze danych, przetrzymywane trasy stale nadal kierują ruch w martwy węzeł aż do wygaśnięcia `restart-time` (`120s` przerwy!) — CHYBA ŻE sprzętowy BFD z bitem C natychmiast zrzuci łącze.'
        },
        {
          term: 'IOS-XE Nonstop Routing (`NSR` / `neighbor ha-mode sso`) vs GR',
          detail:
            'GR wymaga **współpracy sąsiada** (wsparcia capability po stronie zdalnego ISP/peera i wiąże się z krótkim resetem TCP + resynchronizacją End-of-RIB). **NSR** (`neighbor <ip> ha-mode sso`) jest **całkowicie przezroczysty dla sąsiadów**: na sprzęcie z podwójnym RP/SUP (ASR1006-X, Catalyst 8500/9600/9400 Dual-SUP lub C9500 SVL) aktywny RP na bieżąco synchronizuje stan gniazd TCP (`TCP sequence/ACK`) i BGP RIB na zapasowy RP, więc przełączenie RP/SUP w ogóle nie zrywa sesji TCP! Uwaga: pojedyncze jednostki (samodzielne Cat8300/C9300) nie obsługują dwu-RP NSR — wyłącznie GR.'
        },
        {
          term: 'Interakcja BFD Control-Plane Independent (`C-bit`) z GR/NSR',
          detail:
            'Jeśli BFD działa programowo w CPU bez odciążenia sprzętowego (`C-bit = 0`), podczas przeładowania płaszczyzny sterowania pakiety BFD zatrzymują się, sąsiad natychmiast zrywa sesję BGP i wyrzuca przestarzałe trasy GR — niszcząc GR! Natomiast sprzętowy BFD (`C-bit = 1`) odpowiada podczas przełączenia RP (pozwalając zadziałać GR/NSR), a jednocześnie wykrywa fizyczne przecięcie włókna w ułamku sekundy.'
        },
        {
          term: 'Planowane prace: BGP Graceful Shutdown (`RFC 8326`, `65535:0`)',
          detail:
            'Przed aktualizacją systemu lub wyłączeniem routera do prac serwisowych NIGDY nie wykonuj po prostu `shut` na sesji BGP i nie licz na timery GR. Konfiguracja `neighbor <ip> shutdown graceful <sec> local-preference <lp>` (lub `bgp graceful-shutdown all`) oznacza trasy wychodzące społecznością `65535:0` (`GRACEFUL_SHUTDOWN`) i obniża `LOCAL_PREF` (np. do `0`), pozwalając sąsiadom w AS i Internecie płynnie przenieść przepływy na zdrowe wyjścia zapasowe *zanim* dojdzie do rozłączenia TCP!'
        },
        {
          term: 'Uczciwe granice konwergencji (nigdy nie obiecuj bezwarunkowo „zero packet loss”)',
          detail:
            'Ani GR, ani NSR, ani Graceful Shutdown nie gwarantują uniwersalnej „zerowej utraty pakietów” przy każdej awarii: (1) nieplanowany zanik pojedynczego węzła lub przecięcie łącza zawsze traci pakiety będące w locie do czasu reakcji BFD/IGP/PIC (`50ms–500ms+`); (2) Graceful Shutdown również może zanotować drobne straty, jeśli ISP ignoruje `65535:0` lub pakiety w locie trafią w moment przeprogramowania FIB; (3) rola pomocnika GR (`bgp graceful-restart`) pomaga wyłącznie przy nienaruszonej płaszczyźnie danych.'
        }
      ],
      architectureDetails: [
        'Architektura: stosuj **NSR (`ha-mode sso`)** na platformach Dual-RP/Dual-SUP (`C9600/C9400 Dual-SUP`, `ASR1006-X`, `C9500 SVL`) w połączeniu z **GR helper** (`bgp graceful-restart`) na stykach zewnętrznych oraz **BGP Graceful Shutdown (`RFC 8326`)** jako obowiązkowym pierwszym krokiem każdego planu prac utrzymaniowych.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: gdy rekruter zapyta „Czy włączenie BGP Graceful Restart gwarantuje zerową utratę pakietów podczas restartu lub awarii routera?”, odpowiedz wprost: **Nie!** GR pomaga *tylko* wtedy, gdy restartuje się płaszczyzna sterowania, a płaszczyzna przekazywania dalej przekazuje ruch (np. przełączenie SSO/ISSU RP lub restart demona). Przy realnym zaniku zasilania, zimnym reboocie czy przecięciu łącza przetrzymywanie tras stale tworzy wielominutową czarną dziurę, dopóki sprzętowy C-bit BFD lub wykrycie link-down nie zareagują natychmiast.',
        'Warunki wstępne i ograniczenia platformy: przed włączeniem `ha-mode sso` (NSR) sprawdź architekturę sprzętową: Dual-SUP/Dual-RP (`C9400/C9600/ASR1006-X`) albo StackWise Virtual (`C9500 SVL`) realizują pełną synchronizację TCP/BGP; routery z jednym RP (`Catalyst 8300`, pojedynczy `C9500`) nie wspierają NSR i polegają na GR + nadmiarowych routerach brzegowych. Zweryfikuj, że zdalni peerzy honorują `65535:0` (`GRACEFUL_SHUTDOWN`) w swoich wejściowych `route-map` (`set local-preference 0`) — w przeciwnym razie samo `shutdown graceful` nie przerzuci ruchu!',
        'Ostrzeżenie o ryzyku operacyjnym: bezwarunkowe włączenie `bgp graceful-restart` na dwu-routerowym styku WAN BEZ sprzętowego C-bit BFD lub szybkiej detekcji link-down sprawia, że sąsiedzi pchają ruch w martwy pojedynczy router przez `120` sekund na przestarzałych wpisach. Pamiętaj też, że zmiana capability `bgp graceful-restart` negocjuje się w `OPEN` i resetuje aktywne sesje BGP!',
        'Deterministyczny rollback: aby bezpiecznie przerwać trwające planowane odciążanie ruchu, wpisz `no neighbor <ip> shutdown graceful ...` (lub `no bgp graceful-shutdown all`), natychmiast przywracając normalny `LOCAL_PREF` bez rozłączania TCP. Przed zmianami `ha-mode sso` i timerów GR zapisz stan `show bgp summary` i `show redundancy`.'
      ],
      cliTitles: [
        'NSR (`ha-mode sso`), koordynacja Graceful Restart i RFC 8326 Graceful Shutdown w IOS-XE',
        'Weryfikacja NSR, Graceful Restart i Graceful Shutdown z symulowanym wynikiem'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors` potwierdza `SSO/NSR enabled: Yes, synced with Standby RP (state: Steady)` na wewnętrznym RR oraz aktywny `Graceful shutdown (community 65535:0, local-pref 0)` płynnie wycofujący ruch z sąsiada eBGP przed pracami — przy wyraźnym odróżnieniu od nieplanowanych awarii płaszczyzny przekazywania.',
      comparisonTable: {
        title: 'Uczciwe porównanie mechanizmów odporności i wycofywania ruchu BGP',
        headers: ['Mechanizm', 'Ochrona przy awarii płaszczyzny danych?', 'Przełączenie RP płaszczyzny sterowania', 'Wymaga wsparcia peera?'],
        rows: [
          ['Graceful Restart (`RFC 4724`)', 'NIE (trasy stale tworzą czarną dziurę!)', 'Utrzymuje przekazywanie przy żywym DP do `120s`', 'Tak (peer musi być GR helperem + reset przy włączeniu)'],
          ['IOS-XE NSR (`ha-mode sso`)', 'NIE (awaria pojedynczego chassis/łącza SVL zrywa)', 'Przezroczyste przełączenie TCP/BGP na Standby RP', 'Nie (całkiem przezroczyste; wymaga Dual-RP/SVL)'],
          ['Graceful Shutdown (`RFC 8326`)', 'N/A (planowe opróżnianie przed pracami)', 'Przenosi przepływy przez `65535:0` przed restartem', 'Tak (peerzy muszą obniżać LP dla `65535:0` na wejściu)'],
          ['Sprzętowy C-Bit BFD + PIC Edge', 'Subsekundowa (`~150ms`) naprawa łącza/węzła', 'Przeżywa restart RP przy sprzętowym BFD (`C=1`)', 'Tak (obaj peerzy z BFD; Add-Path/zapasowe wyjście)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Router Dual-SUP wykonuje przełączenie RP (`SSO`), lecz `show bgp summary` u zdalnego ISP zeruje licznik do `00:00:05` zamiast utrzymać `Established`',
          causes: [
            'Na sąsiedzie eBGP pominięto `neighbor <isp> ha-mode sso` (NSR) albo zdalny peer eBGP nie wspierał GR / wykrył spadek programowego BFD bez bitu C i zamknął TCP podczas przełączenia.'
          ],
          resolution: [
            'Sprawdź `show bgp neighbors <ip> | include SSO|Graceful` oraz `show bfd neighbors details` (`C-bit`).',
            'Włącz `ha-mode sso` na obsługiwanych sesjach Dual-RP/SVL i upewnij się, że BFD jest odciążony sprzętowo (`C=1`), albo prawidłowo skoordynuj timery GR helper.'
          ]
        },
        {
          symptom:
            'Wydano `neighbor 198.51.100.1 shutdown graceful 180 local-preference 0` przed pracami, lecz ruch przychodzący od ISP nadal napływa aż do wyłączenia interfejsu',
          causes: [
            'Operator nadrzędny ignoruje dobrze znaną społeczność `65535:0` na wejściu (brak dopasowania `CL_GSHUT`) ALBO na sąsiedzie brakuje `send-community`, przez co `65535:0` zostaje obcięta na wyjściu!'
          ],
          resolution: [
            'Zweryfikuj włączenie `send-community` (`show bgp neighbors <ip> advertised-routes`), potwierdź spadek `LOCAL_PREF` na looking-glass operatora albo dołóż tymczasowy `AS-Path prepend` przy starszym ISP bez obsługi RFC 8326.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie BGP Graceful Restart (`RFC 4724`) potrafi sprawić, że nieplanowany zanik zasilania routera spowoduje ZNACZNIE większą awarię niż przy wyłączonym GR?',
          a: 'GR pomaga wyłącznie wtedy, gdy **płaszczyzna sterowania** restartuje się przy nienaruszonej **płaszczyźnie przekazywania**. Jeśli router straci zasilanie lub ulegnie awarii jądra, GR zmusza sąsiadów do przetrzymywania **przestarzałych** tras kierujących do martwego routera przez `restart-time` (`120s`), opóźniając przełączenie na ścieżki zapasowe, chyba że zanik linku lub sprzętowy C-bit BFD natychmiast unieważnią GR.',
          difficulty: 'Principal'
        },
        {
          q: 'Odróżnij IOS-XE Nonstop Routing (NSR) od Graceful Restart (GR) pod kątem wymagań sprzętowych i widoczności dla sąsiadów.',
          a: 'GR wymaga od obu sąsiadów negocjacji mechanizmu RFC 4724; podczas przełączenia gniazdo TCP ulega resetowi, a sąsiedzi przechowują trasy stale do zakończenia End-of-RIB. NSR (`ha-mode sso`) wymaga lokalnie nadmiarowego sprzętu Dual-RP/SUP lub SVL do bieżącego replikowania numerów sekwencyjnych TCP i stanu BGP RIB na zapasowy RP — dzięki czemu przełączenie RP jest w 100% niewidoczne dla zdalnych peerów bez potrzeby wspierania GR po ich stronie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego RFC 8326 BGP Graceful Shutdown (`65535:0`) przenosi ruch przed aktualizacją OS bezpieczniej niż poleganie na Graceful Restart podczas restartu?',
          a: 'Graceful Shutdown proaktywnie obniża `LOCAL_PREF` (zwykle do `0`) u peerów *na kilka minut przed* wyłączeniem dowolnego interfejsu czy procesu BGP, pozwalając globalnej płaszczyźnie sterowania czysto zbiec na zdrowe wyjścia zapasowe, dopóki wyłączany link jest w 100% sprawny — bez zdawania się na przestarzałe timery FIB lub zrzuty pakietów w locie.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli organizacja połączy programowy CPU-BFD (`100ms x 3`) z BGP Graceful Restart podczas przełączenia nadzorcy (SUP)?',
          a: 'Ponieważ programowy BFD zależy od CPU płaszczyzny sterowania (`C-bit = 0`), podczas przełączenia nadzorcy pakiety BFD ustają. W 300 ms sesja BFD sąsiada wygasa i natychmiast zmusza BGP do zamknięcia sesji — przedwcześnie niszcząc przestarzałe ścieżki GR zamiast poczekać na łagodne odtworzenie płaszczyzny sterowania.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Próba przedserwisowego opróżniania ruchu z RFC 8326 Graceful Shutdown (`65535:0`)',
        objectives: [
          'Zweryfikować, że rozgłoszenie `65535:0` obniża `LOCAL_PREF` sąsiada do `0` jeszcze przed wyłączeniem łącza.',
          'Porównać podtrzymywanie przestarzałych tras GR z natychmiastowym zerwaniem przez łącze/BFD.'
        ],
        steps: [
          'Skonfiguruj `CL_GSHUT` (`permit graceful-shutdown` -> `set local-preference 0`) na wejściu `ISP-SIM` oraz `CORE-2` w stronę `EDGE-1`.',
          'Wykonaj `neighbor <ip> shutdown graceful 120 local-preference 0` na `EDGE-1` i obserwuj natychmiastowe przesunięcie `LOCAL_PREF 0` na `EDGE-2` jeszcze bez resetu TCP.',
          'Sprawdź w `show bgp ipv4 unicast`, czy ruch całkowicie zszedł z `EDGE-1` przed uruchomieniem symulowanego restartu.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. rt-bgp-dual-isp-multihoming
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-dual-isp-multihoming',
    {
      title: 'Дводімний корпоративний мультихомінг (Dual-ISP): Full Table проти Default+Customer, симетрія та умовний Default',
      designBrief:
        'Спроєктуйте межу підприємства з двома ISP, свідомо обираючи між Default-only, Default+Customer (~100k) і Full DFZ (~1M+ маршрутів) у межах DRAM/TCAM платформи, реалізуйте захист від транзиту, умовну генерацію default і симетричне повернення для stateful-фаєрволів.',
      overview:
        'Дводімні корпоративні інтернет-шлюзи зазнають збоїв у продакшні з чотирьох передбачуваних причин: завантаження 950 000+ IPv4 і 210 000+ IPv6 маршрутів DFZ на платформу, чия FIB/TCAM не витримує обсягу; пропуск фільтра анти-транзиту `as-path ^$` (що перетворює підприємство на безкоштовний транзит між ISP-A та ISP-B); безумовне оголошення `0.0.0.0/0` у кампус навіть після падіння зовнішнього BGP; або поділ активного виходу/входу через незалежні stateful-фаєрволи, що викликає тихі асиметричні обриви TCP.',
      keyConcepts: [
        {
          term: 'Стратегія розміру таблиці: Default-Only проти Default+Customer проти Full DFZ',
          detail:
            '1) **Default-Only (`0.0.0.0/0`)**: крихітна FIB (`<10` маршрутів), ідеальна для філій і Catalyst 9300/9500, але сліпа до збоїв за граничним роутером ISP. 2) **Default + ISP Customer/Direct (`~50k–180k`)**: використовує оптимальні короткі маршрути до клієнтів кожного ISP без тягаря повного 1M DFZ на середніх Catalyst 8300/9500. 3) **Full Internet DFZ (`~950k–1.1M IPv4 + 210k IPv6`)**: повна видимість усіх AS-Path і RPKI, але вимагає потужних маршрутизаторів із великим DRAM/FIB (`Catalyst 8500` / `ASR1006-X` / `C9500X` Q200) — НІКОЛИ не заливайте повний DFZ у Catalyst 9300 чи філіальні роутери з малим DRAM!'
        },
        {
          term: 'Обовʼязкова фільтрація анти-транзиту (`PL_OUR_PI` + `as-path ^$`)',
          detail:
            'При підключенні до `ISP-A` і `ISP-B`, якщо канал `ISP-A` просяде чи стане довшим, ваш прикордонний роутер без фільтрації залюбки анонсує повний DFZ від `ISP-B` до `ISP-A`! Застосовуйте **ОБИДВА** фільтри на виході до кожного ISP: явний `ip prefix-list PL_OUR_OWN_PI` (лише ваші PI/PA `/24`–`/22`) ТА `ip as-path access-list 10 permit ^$`.'
        },
        {
          term: 'Умовне оголошення маршруту за замовчуванням (`default-originate route-map`)',
          detail:
            'Ніколи не генеруйте `0.0.0.0/0` в OSPF або iBGP безумовно — якщо eBGP до ISP впаде за активного LAN, прикордонний роутер потягне весь кампусний інтернет-трафік у чорну діру! Задавайте `neighbor <ibgp> default-originate route-map RM_TRACK_ISP` (у BGP) або `default-information originate route-map RM_TRACK_ISP` (в OSPF), відстежуючи реальний префікс, отриманий від ISP в RIB, а не лише стан інтерфейсу up/up.'
        },
        {
          term: 'Вхідне та вихідне керування без поломки Stateful-фаєрволів',
          detail:
            'Вихід легко керується через `LOCAL_PREF` в iBGP; вхід спирається на TE-спільноти провайдерів, поділ `/24` (лише якщо маєте блок `/23`+ — ніколи не анонсуйте дрібніше `/24` у DFZ!) і помірний `1–3x` AS-Path prepend. КРИТИЧНО: якщо stateful NGFW стоять окремими несинхронізованими парами *за* `EDGE-1` та `EDGE-2`, асиметричне повернення (`вихід ISP-A -> повернення ISP-B`) оминає таблицю станів Firewall-A і дропає TCP! Тримайте HA-кластер фаєрволів за спільним рівнем L3 або використовуйте окремі пули NAT для кожного ISP.'
        },
        {
          term: 'Table-Map / вибіркове завантаження в FIB (`table-map ... filter`)',
          detail:
            'На маршрутизаторах, де потрібна повна видимість best-path BGP у DRAM, але апаратну FIB треба залишити компактною, `table-map RM_FIB_SELECTIVE filter` дає змогу IOSd рахувати повний DFZ у BGP RIB, інсталюючи в ASIC/CEF ЛИШЕ `0.0.0.0/0` та критичні точні маршрути!'
        }
      ],
      architectureDetails: [
        'Архітектура: зʼєднайте `EDGE-1 (ISP-A)` та `EDGE-2 (ISP-B)` швидкісним міжзʼєднанням iBGP (або спільним рівнем DMZ/фаєрволів), привʼяжіть свої PI-блоки постійними маршрутами `ip route 203.0.112.0 255.255.254.0 Null0`, застосуйте на виході `PL_OUR_PI` + `^$` і відстежуйте префікс ISP перед оголошенням внутрішнього `0.0.0.0/0`.',
        'Пояснення для співбесіди: пояснюючи, як уникнути асиметричних обривів TCP у схемі актив-актив із двома ISP та двома незалежними периметровими фаєрволами, назвіть ОБИДВА надійні патерни: (а) поставити єдиний HA-кластер NGFW *всередині* за рівнем iBGP-роутерів (із різними пулами SNAT для ISP-A та ISP-B або синхронізацією станів за маршрутизаторами), АБО (б) перейти в схему основний/резервний (`LP 200` проти `LP 150` + TE-спільноти/prepend), якщо єдиний пул NAT вимагає симетрії.',
        'Передумови та обмеження платформи: перед підключенням Full DFZ від двох ISP (`~2M` шляхів у таблиці BGP до вибору best-path!) перевірте `show platform hardware qfp active infrastructure bqs` / `show platform resources` (`Cat8300`/`ASR1K`) або ліміти UADP SDM (`C9300` макс. ~32k–64k IPv4; `C9500` UADP 3.0 ~256k IPv4; `C9500X` Q200 до 2M+ залежно від профілю). Ніколи не вмикайте повний DFZ на комутаторах доступу/розподілу UADP 2.0/3.0!',
        'Попередження про операційний ризик: привʼязка публічного `network 203.0.112.0 mask 255.255.254.0` до динамічного маршруту OSPF або VLAN викликає глобальні флапи при падінні внутрішнього SVI — завжди якірьте PI-анонс на статичному `Null0`. І ніколи не прибирайте `^$` на виході до ISP: випадкове розширення prefix-list миттєво зробить вашу 1G корпоративну лінію глобальним транзитним мостом.',
        'Детермінований відкат: зафіксуйте `show bgp summary`, `show ip route 0.0.0.0` та `advertised-routes` до змін. Відкотіть зміни балансування чи генерації маршруту за замовчуванням без розриву сесій ISP через коригування `LOCAL_PREF` / `route-map` і `clear ip bgp * soft in` / `soft out`.'
      ],
      cliTitles: [
        'Дводімний вихід IOS-XE: анти-транзит, якір Null0, умовний Default і керування LP',
        'Аудит анти-транзиту, перевірка умовного Default та змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes` підтверджує суворо `Total number of prefixes 1` (`203.0.112.0/23`, Path `i`, нульовий витік маршрутів `ISP-B`), а `show ip route summary` фіксує чистий обсяг Default+Customer (~122k префіксів) далеко нижче порогів вичерпання TCAM.',
      comparisonTable: {
        title: 'Порівняння архітектур таблиць маршрутизації Dual-ISP',
        headers: ['Модель', 'Приблизна к-сть IPv4', 'Можливості Traffic Engineering', 'Цільовий клас апаратури'],
        rows: [
          ['Default-Only (`0.0.0.0/0`)', '1–2 маршрути', 'Сліпий за межами першого хопа ISP', 'Філіальні роутери / Catalyst 9300/9500'],
          ['Default + ISP Customer Routes', '~50k–180k маршрутів', 'Оптимальний шлях до клієнтів ISP без ціни DFZ', 'Catalyst 8300 / C9500 (UADP 3.0)'],
          ['Full Internet DFZ', '~950k–1.1M маршрутів (+210k v6)', 'Повна глобальна видимість AS-Path і RPKI', 'Catalyst 8500 / ASR1K / C9500X (Q200)'],
          ['Full DFZ + `table-map filter`', '1M у BGP RIB / <50k у HW FIB', 'Повний вибір best-path у RAM, компактна ASIC FIB', 'RR із великою RAM / гібридні границі']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після обриву оптоволокна за терміналом NTU провайдера `ISP-A` (фізичний порт лишається `up/up`, але BGP `ISP-A` падає) `EDGE-1` продовжує притягувати 50% вихідного трафіку кампусу в чорну діру',
          causes: [
            '`EDGE-1` генерував `0.0.0.0/0` безумовно (`default-originate` без `route-map`) або редистрибував статичний default в OSPF без перевірки наявності маршрутів від `ISP-A`.'
          ],
          resolution: [
            'Привʼяжіть `route-map RM_COND_DEF` (що відстежує реальний маршрут від ISP на кшталт `198.51.100.0/24` або IP SLA/BGP-пір) до `default-originate` / `default-information originate`, щоб `EDGE-1` миттєво відкликав `0.0.0.0/0` при падінні BGP `ISP-A`.'
          ]
        },
        {
          symptom:
            'Після увімкнення `ISP-B` вихідний трафік іде через `ISP-A`, а відповіді повертаються через `ISP-B`, розриваючи TCP-зʼєднання на двох автономних периметрових фаєрволах',
          causes: [
            'Вихід налаштований на `ISP-A` (`LOCAL_PREF 200`), тоді як зовнішні мережі обрали вхід через `ISP-B` — а два окремі фаєрволи за кожним роутером тримають незалежні таблиці станів TCP.'
          ],
          resolution: [
            'Розмістіть HA-кластер stateful-фаєрволів за рівнем граничних маршрутизаторів із окремими пулами NAT під кожного ISP або синхронізуйте вхідну/вихідну перевагу (`LOCAL_PREF` + TE-спільноти / поділ `/24` під конкретні пули NAT).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому кожна дводімна корпоративна межа BGP має привʼязувати свій публічний PI-блок до внутрішнього статичного маршруту `ip route ... Null0` замість залежності від динамічних внутрішніх маршрутів?',
          a: 'Без статичного якірного маршруту `Null0` коливання внутрішньої підмережі OSPF чи VLAN змушує BGP відкликати весь публічний `/23` або `/22` блок одночасно на обох ISP — провокуючи глобальний шторм оновлень і придушення RFD. `Null0` тримає анонс стабільним, водночас тихо відкидаючи незайняті піддіапазони всередині блоку.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, як дводімне підприємство випадково стає безкоштовним глобальним транзитним AS між ISP-A та ISP-B, і назвіть рівно два вихідні фільтри, які цьому запобігають.',
          a: 'Оскільки BGP за замовчуванням анонсує найкращі шляхи кожному eBGP-сусіду, якщо `EDGE-1` вивчить префікс від `ISP-B` і обере його найкращим, він перешле його в `ISP-A`, якщо не стоїть блок. Захищайтеся глибинно на виході до кожного ISP: застосовуйте **обидва** — `ip prefix-list` суворо на ваші власні PI/PA префікси ТА `ip as-path access-list permit ^$` (лише локально згенеровані маршрути).',
          difficulty: 'Senior'
        },
        {
          q: 'Коли головний архітектор має обрати Default + ISP Customer Routes (`~120k`) замість Full DFZ (`~1M`) на дводімному WAN-периметрі?',
          a: 'Default+Customer дає оптимальні виходи до клієнтської бази кожного провайдера без перевантаження DRAM/TCAM середнього заліза (`C9500`, базові `C8300`) і без 60-секундної затримки збіжності 2M шляхів при старті. Full DFZ виправданий лише при >=2 Tier-1 транзитах і IXP-пірингу, де потрібне тонке керування AS-Path/RPKI на високомасштабних платформах (`C8500` / `ASR1K` / `C9500X`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому налаштування `neighbor <internal> default-originate` без `route-map` призводить до катастрофи під час часткової аварії апстрім-провайдера?',
          a: 'Безумовний `default-originate` продовжує оголошувати `0.0.0.0/0` усередину мережі, навіть коли зовнішня eBGP-сесія з провайдером впала чи зависла — стягуючи внутрішній трафік у мертвий шлюз. Привʼязка `default-originate route-map RM_TRACK` миттєво знімає внутрішній default, щойно відстежуваний префікс провайдера зникає з BGP RIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова анти-транзитної межі Dual-ISP з якорем `Null0` та умовним Default',
        objectives: [
          'Довести, що `^$` + `PL_OUR_PI` блокує транзитні витоки між двома модельними ISP.',
          'Перевірити, що `default-originate route-map` відкликає внутрішній `0.0.0.0/0`, коли `ISP-A` знімає свій контрольний префікс.'
        ],
        steps: [
          'Підключіть `EDGE-1` до `ISP-A`, `ISP-B` та `CORE-SW`; анонсуйте `203.0.112.0/23`, заякорений на `Null0`.',
          'Застосуйте `RM_ISP_OUT` (`match prefix-list PL_OUR_PI` + `match as-path ^$`) і переконайтеся, що ані `ISP-A`, ані `ISP-B` не бачать маршрути один одного крізь `EDGE-1`.',
          'Приберіть контрольний маршрут `198.51.100.0/24` з `ISP-A` і підтвердьте миттєве відкликання `0.0.0.0/0` від `EDGE-1` на `CORE-SW`.'
        ]
      }
    },
    {
      title: 'Dwudomowy multihoming korporacyjny (Dual-ISP): Full Table vs Default+Customer, symetria i warunkowy Default',
      designBrief:
        'Zaprojektuj brzeg przedsiębiorstwa z dwoma operatorami ISP, świadomie dobierając między Default-only, Default+Customer (~100k) i Full DFZ (~1M+ tras) w granicach DRAM/TCAM platformy, wdróż ochronę anty-tranzytową, warunkowe ogłaszanie trasy domyślnej oraz symetryczny powrót dla zapór stanowych.',
      overview:
        'Dwudomowe styki internetowe przedsiębiorstw zawodzą produkcyjnie z czterech przewidywalnych powodów: załadowania 950 000+ IPv4 i 210 000+ IPv6 tras DFZ na platformę o zbyt małym FIB/TCAM; pominięcia filtra anty-tranzytowego `as-path ^$` (zmieniającego firmę w darmowy tranzyt między ISP-A i ISP-B); bezwarunkowego wstrzykiwania `0.0.0.0/0` do kampusu nawet po padzie zewnętrznego BGP; lub podziału ruchu wychodzącego i wracającego przez niezależne zapory stanowe, co powoduje ciche asymetryczne zrzuty TCP.',
      keyConcepts: [
        {
          term: 'Strategia rozmiaru tablicy: Default-Only vs Default+Customer vs Full DFZ',
          detail:
            '1) **Default-Only (`0.0.0.0/0`)**: mikroskopijny FIB (`<10` tras), idealny dla oddziałów i Catalyst 9300/9500, lecz ślepy na awarie za routerem brzegowym ISP. 2) **Default + ISP Customer/Direct (`~50k–180k`)**: zapewnia optymalne trasy do klientów każdego ISP bez kosztów pełnego 1M DFZ na średnich Catalyst 8300/9500. 3) **Full Internet DFZ (`~950k–1.1M IPv4 + 210k IPv6`)**: pełna widoczność AS-Path i RPKI, lecz wymaga dużych platform z pojemnym DRAM/FIB (`Catalyst 8500` / `ASR1006-X` / `C9500X` Q200) — NIGDY nie wpuszczaj pełnego DFZ na Catalyst 9300 lub routery oddziałowe z małym DRAM!'
        },
        {
          term: 'Obowiązkowe filtrowanie anty-tranzytowe (`PL_OUR_PI` + `as-path ^$`)',
          detail:
            'Przy połączeniu do `ISP-A` i `ISP-B`, jeśli łącze `ISP-A` ulegnie awarii lub wydłuży się ścieżka, Twój router brzegowy bez filtrów chętnie rozgłosi cały DFZ z `ISP-B` do `ISP-A`! Egzekwuj **OBA** filtry na wyjściu do każdego operatora: jawny `ip prefix-list PL_OUR_OWN_PI` (wyłącznie własne prefiksy PI/PA `/24`–`/22`) ORAZ `ip as-path access-list 10 permit ^$`.'
        },
        {
          term: 'Warunkowe ogłaszanie trasy domyślnej (`default-originate route-map`)',
          detail:
            'Nigdy nie wstrzykuj `0.0.0.0/0` do OSPF ani iBGP bezwarunkowo — jeśli sesja eBGP do ISP spadnie przy aktywnym LAN-ie, router brzegowy ściągnie cały ruch z kampusu w czarną dziurę! Użyj `neighbor <ibgp> default-originate route-map RM_TRACK_ISP` (w BGP) lub `default-information originate route-map RM_TRACK_ISP` (w OSPF), śledząc realny prefiks poznany od ISP w RIB zamiast samego stanu interfejsu up/up.'
        },
        {
          term: 'Sterowanie ruchem przychodzącym/wychodzącym bez psucia zapór stanowych',
          detail:
            'Ruch wychodzący sterujesz czysto przez `LOCAL_PREF` w iBGP; przychodzący opiera się na społecznościach TE operatorów, podziale `/24` (tylko przy bloku `/23`+ — nigdy nie rozgłaszaj krótszych niż `/24` w DFZ!) i umiarkowanym `1–3x` AS-Path prepend. KRYTYCZNE: jeśli stanowe NGFW stoją jako oddzielne pary *za* `EDGE-1` i `EDGE-2`, asymetryczny powrót (`wyjście ISP-A -> powrót ISP-B`) omija tablicę sesji Firewall-A i zrywa TCP! Utrzymuj klaster HA firewalli za wspólną warstwą L3 albo stosuj osobne pule NAT per ISP.'
        },
        {
          term: 'Table-Map / selektywne ładowanie do FIB (`table-map ... filter`)',
          detail:
            'Na routerach wymagających pełnej ewaluacji best-path BGP w DRAM przy zachowaniu lekkiego sprzętowego FIB, `table-map RM_FIB_SELECTIVE filter` pozwala IOSd liczyć pełny DFZ w BGP RIB, instalując do ASIC/CEF WYŁĄCZNIE `0.0.0.0/0` oraz wybrane kluczowe prefiksy!'
        }
      ],
      architectureDetails: [
        'Architektura: połącz `EDGE-1 (ISP-A)` i `EDGE-2 (ISP-B)` szybkim łączem iBGP (lub wspólną warstwą DMZ/NGFW), zakotwicz własne bloki PI stałymi trasami `ip route 203.0.112.0 255.255.254.0 Null0`, wymuś na wyjściu `PL_OUR_PI` + `^$` i uzależnij rozgłaszanie wewnętrznego `0.0.0.0/0` od widoczności prefiksu ISP.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: tłumacząc, jak zapobiec asymetrycznym zerwaniom TCP w układzie active/active z dwoma ISP i dwoma niezależnymi firewallami brzegowymi, podaj OBA sprawdzone wzorce: (a) umieszczenie klastra HA NGFW *wewnątrz* za warstwą routerów iBGP (z odrębnymi pulami SNAT dla ISP-A i ISP-B albo synchronizacją sesji za routerami), LUB (b) pracę w modelu primary/backup (`LP 200` vs `LP 150` + społeczności TE/prepend), gdy pojedyncza pula NAT wymaga pełnej symetrii.',
        'Warunki wstępne i ograniczenia platformy: przed przyjęciem Full DFZ od dwóch operatorów (`~2M` ścieżek w tablicy BGP przed wyborem best-path!) zweryfikuj `show platform hardware qfp active infrastructure bqs` / `show platform resources` (`Cat8300`/`ASR1K`) lub limity UADP SDM (`C9300` maks. ~32k–64k IPv4; `C9500` UADP 3.0 ~256k IPv4; `C9500X` Q200 do 2M+ zależnie od profilu). Nigdy nie włączaj pełnego DFZ na przełącznikach dostępowych/dystrybucyjnych UADP 2.0/3.0!',
        'Ostrzeżenie o ryzyku operacyjnym: powiązanie publicznego `network 203.0.112.0 mask 255.255.254.0` ze zmienną trasą z OSPF lub SVI wywołuje globalne flapy w Internecie przy restarcie wewnętrznej sieci VLAN — zawsze kotwicz ogłoszenia PI na statycznej trasie `Null0`. Nigdy też nie pomijaj `^$` na wyjściu do ISP: przypadkowe rozszerzenie `prefix-list` błyskawicznie zamieni firmowe łącze 1G w globalny most tranzytowy.',
        'Deterministyczny rollback: zapisz przed zmianami `show bgp summary`, `show ip route 0.0.0.0` oraz `advertised-routes`. Wycofuj zmiany balansowania czy warunkowej trasy domyślnej bez rozłączania sesji ISP przez korektę `LOCAL_PREF` / `route-map` i `clear ip bgp * soft in` / `soft out`.'
      ],
      cliTitles: [
        'Dwudomowy brzeg IOS-XE: anty-tranzyt, kotwica Null0, warunkowy Default i sterowanie LP',
        'Audyt anty-tranzytowy, weryfikacja warunkowego Default oraz symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes` potwierdza dokładnie `Total number of prefixes 1` (`203.0.112.0/23`, Path `i`, zero wycieków tras `ISP-B`), a `show ip route summary` wykazuje czysty rozmiar tablicy Default+Customer (~122k prefiksów) bezpiecznie poniżej limitów TCAM.',
      comparisonTable: {
        title: 'Porównanie architektur tablic routingu Dual-ISP',
        headers: ['Model', 'Przybliżona liczba IPv4', 'Możliwości Traffic Engineering', 'Docelowa klasa sprzętu'],
        rows: [
          ['Default-Only (`0.0.0.0/0`)', '1–2 trasy', 'Ślepy poza pierwszym skokiem ISP', 'Routery oddziałowe / Catalyst 9300/9500'],
          ['Default + ISP Customer Routes', '~50k–180k tras', 'Optymalne wyjście do klientów ISP bez ciężaru DFZ', 'Catalyst 8300 / C9500 (UADP 3.0)'],
          ['Full Internet DFZ', '~950k–1.1M tras (+210k v6)', 'Pełna globalna widoczność AS-Path i RPKI', 'Catalyst 8500 / ASR1K / C9500X (Q200)'],
          ['Full DFZ + `table-map filter`', '1M w BGP RIB / <50k w HW FIB', 'Pełny wybór best-path w RAM, lekki FIB w ASIC', 'RR z dużym RAM / brzegi hybrydowe']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po przecięciu włókna za urządzeniem NTU operatora `ISP-A` (interfejs fizyczny pozostaje `up/up`, lecz sesja BGP `ISP-A` spada) `EDGE-1` nadal ściąga 50% wychodzącego ruchu kampusu w czarną dziurę',
          causes: [
            '`EDGE-1` rozgłaszał `0.0.0.0/0` bezwarunkowo (`default-originate` bez `route-map`) albo redystrybuował statyczny default do OSPF bez śledzenia osiągalności BGP `ISP-A`.'
          ],
          resolution: [
            'Podepnij `route-map RM_COND_DEF` (dopasowującą realną trasę od ISP np. `198.51.100.0/24` lub obiekt IP SLA/BGP) do `default-originate` / `default-information originate`, aby `EDGE-1` natychmiast wycofał `0.0.0.0/0` po zaniku BGP `ISP-A`.'
          ]
        },
        {
          symptom:
            'Po uruchomieniu `ISP-B` ruch wychodzący opuszcza sieć przez `ISP-A`, ale odpowiedzi wracają przez `ISP-B`, zrywając sesje TCP na dwóch osobnych firewallach brzegowych',
          causes: [
            'Ruch wychodzący preferuje `ISP-A` (`LOCAL_PREF 200`), podczas gdy zewnętrzni operatorzy wybierają powrót przez `ISP-B` — a niezależne firewalle za każdym routerem trzymają oddzielne tablice stanów TCP.'
          ],
          resolution: [
            'Umieść klaster HA zapór stanowych za warstwą routerów brzegowych, stosując osobne pule NAT per ISP, albo zsynchronizuj preferencję w obu kierunkach (`LOCAL_PREF` + społeczności TE / podział `/24` powiązany z konkretnymi adresami NAT).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego każdy dwudomowy korporacyjny brzeg BGP musi kotwiczyć publiczny blok PI na wewnętrznej statycznej trasie `ip route ... Null0` zamiast polegać na dynamicznych trasach wewnętrznych?',
          a: 'Bez statycznej trasy kotwiczącej `Null0` wahnięcie wewnętrznej podsieci OSPF czy VLAN-u powoduje wycofanie całego publicznego `/23` lub `/22` równocześnie do obu ISP — wywołując globalny churn BGP i potencjalne tłumienie RFD. Trasa `Null0` gwarantuje stałość ogłoszenia publicznego przy cichym odrzucaniu nieużywanych adresów wewnątrz bloku.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij, jak dwudomowa firma przypadkowo staje się darmowym globalnym AS tranzytowym między ISP-A i ISP-B, oraz wskaż dokładnie dwa filtry wyjściowe temu zapobiegające.',
          a: 'Ponieważ BGP domyślnie ogłasza swoje najlepsze ścieżki każdemu sąsiadowi eBGP, jeśli `EDGE-1` pozna prefiks z `ISP-B` i wybierze go jako najlepszy, roześle go do `ISP-A`, o ile brakuje blokady. Zapobiegaj temu dwuwarstwowo: na wyjściu do każdego ISP egzekwuj **jednocześnie** `ip prefix-list` z wyłącznie własnymi prefiksami PI/PA ORAZ `ip as-path access-list permit ^$` (tylko trasy wygenerowane lokalnie).',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy główny architekt powinien wybrać Default + ISP Customer Routes (`~120k`) zamiast Full DFZ (`~1M`) na dwudomowym brzegu WAN?',
          a: 'Default+Customer zapewnia optymalne wyjścia do bezpośrednich klientów każdego operatora bez przeładowania DRAM/TCAM sprzętu średniej klasy (`C9500`, bazowe `C8300`) i bez 60-sekundowej konwergencji 2M ścieżek po restarcie. Wybieraj Full DFZ tylko wtedy, gdy posiadasz >=2 tranzytowych Tier-1 plus peering IXP wymagający precyzyjnego sterowania AS-Path/RPKI ORAZ sprzęt wysokiej skali (`C8500` / `ASR1K` / `C9500X`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego konfiguracja `neighbor <internal> default-originate` bez `route-map` zawodzi katastrofalnie przy częściowej awarii operatora nadrzędnego?',
          a: 'Bezwarunkowe `default-originate` wciąż ogłasza `0.0.0.0/0` w głąb sieci wewnętrznej, nawet gdy zewnętrzna sesja eBGP z ISP jest zerwana lub zablokowana — kierując ruch użytkowników wprost na martwy router brzegowy. Połączenie `default-originate route-map RM_TRACK` wycofuje wewnętrzny default natychmiast po zniknięciu śledzonej trasy ISP z BGP RIB.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa anty-tranzytowego brzegu Dual-ISP z kotwicą `Null0` i warunkowym Default',
        objectives: [
          'Udowodnić, że `^$` + `PL_OUR_PI` blokuje wycieki tranzytowe między dwoma symulowanymi operatorami ISP.',
          'Potwierdzić, że `default-originate route-map` wycofuje wewnętrzne `0.0.0.0/0`, gdy `ISP-A` wycofa swój prefiks kontrolny.'
        ],
        steps: [
          'Połącz `EDGE-1` z `ISP-A`, `ISP-B` i `CORE-SW`; wygeneruj `203.0.112.0/23` zakotwiczone w `Null0`.',
          'Zastosuj `RM_ISP_OUT` (`match prefix-list PL_OUR_PI` + `match as-path ^$`) i upewnij się, że ani `ISP-A`, ani `ISP-B` nie widzą tras drugiego operatora przez `EDGE-1`.',
          'Wycofaj trasę kontrolną `198.51.100.0/24` po stronie `ISP-A` i potwierdź natychmiastowe wycofanie `0.0.0.0/0` przez `EDGE-1` z routera `CORE-SW`.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. rt-bgp-cloud-aws-azure-hybrid
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-cloud-aws-azure-hybrid',
    {
      title: 'Корпоративний BGP через AWS Direct Connect і Azure ExpressRoute: Private/Public VIF, AS-Prepend і BFD',
      designBrief:
        'Проєктуйте детермінований гібридно-хмарний BGP через AWS Direct Connect (жорсткий ліміт 100 префіксів, спільноти 7224:7100–7300) і Azure ExpressRoute (подвійний піринг MSEE Private Peering, симетрія AS-Prepend/Local-Pref) із субсекундним BFD та арбітражем резервного IPSec.',
      overview:
        'Продовження корпоративного BGP у AWS Direct Connect (DX) та Azure ExpressRoute (ER) накладає суворі квоти площини керування хмарних провайдерів, що суттєво відрізняються від класичного MPLS. Анонс 101 префікса через AWS Private/Transit VIF миттєво скидає сесію BGP в `Idle`; правило найдовшого префікса (longest-prefix match) завжди перемагає спільноти пріоритету AWS DX (`7224:7300`); а поєднання DX/ER із резервним інтернет-IPSec VPN породжує приховані асиметричні чорні діри, якщо сумаризація та вподобання BGP не вирівняні з обох боків.',
      keyConcepts: [
        {
          term: 'AWS Direct Connect VIFs, жорсткий ліміт 100 префіксів і спільноти `7224:*`',
          detail:
            'AWS DX надає **Private VIF** (один VGW, типово ASN `64512`), **Transit VIF** (DX Gateway -> Transit Gateway) та **Public VIF** (публічні сервіси AWS через публічний ASN/IP). КРИТИЧНЕ ОБМЕЖЕННЯ: AWS повністю скидає BGP-сесію Private/Transit VIF, щойно ви анонсуєте **>100 префіксів**! Завжди сумаризуйте локальні мережі на виході (`aggregate-address ... summary-only`). Керуйте зворотним трафіком AWS->on-prem через спільноти DX (`7224:7100` Low, `7224:7200` Med, `7224:7300` High LP) і регіональну область (`7224:9100`/`9200`/`9300`).'
        },
        {
          term: 'Чому Longest-Prefix Match перемагає AWS `7224:7300` та ExpressRoute Prepending',
          detail:
            'Якщо основний Link-A анонсує агрегат `10.50.0.0/16` із `7224:7300` (високий LP), а резервний Link-B (або резервний Site-to-Site IPSec VPN!) анонсує вужчий `10.50.10.0/24` із `7224:7100` (низький LP), **ОБИДВА — і AWS, і Azure — спрямують `10.50.10.5` через резервний Link-B**, бо найдовша маска префікса передує всім атрибутам BGP! Підтримуйте однакову маску префікса на основному DX/ER та резервному VPN.'
        },
        {
          term: 'Подвійний піринг Azure ExpressRoute MSEE та квоти префіксів',
          detail:
            'Кожен канал ExpressRoute надає ДВІ резервовані сесії BGP `/30`, які термінуються на двох незалежних маршрутизаторах Microsoft Enterprise Edge (MSEE) в точці обміну (`AS 12076` для Azure). Private Peering приймає `200` маршрутів (Standard) або `4 000–10 000` (Premium/FastPath), тоді як Microsoft Peering приймає лише публічні префікси зі суворою перевіркою RIR/route-filter. Керуйте зворотним трафіком Azure->on-prem між двома каналами ER за допомогою **AS-Path prepending** з боку підприємства або **Connection Weight** ExpressRoute у самому Azure.'
        },
        {
          term: 'BFD поверх Direct Connect та ExpressRoute (`300ms x 3`)',
          detail:
            'Операторські канали Ethernet L2 до AWS/Azure часто приховують обрив волокна за NID оператора (фізичний порт лишається `up/up` протягом 180s BGP Hold Time!). Асинхронний BFD (`interval 300 min_rx 300 multiplier 3` = виявлення за `900ms` в IOS-XE до AWS DX та Azure MSEE) забезпечує субсекундне перемикання BGP — зверніть увагу, що AWS/Azure зазвичай вимагають мінімальних таймерів `300ms x 3` (ніколи `50ms`!).'
        },
        {
          term: 'Асиметрія резервного IPSec VPN та пастки Stateful-фаєрволів',
          detail:
            'Якщо DX/ER підключений напряму до AWS TGW/Azure vHub, а резервний IPSec VPN заходить на окремий фаєрвол або VPN GW, анонс `/16` через DX і `/24` через VPN (або неузгоджені LP/Weight) відправляє вихідні потоки через DX, а зворотні — через VPN-фаєрвол, де пакети відкидаються перевіркою `non-SYN`.'
        }
      ],
      architectureDetails: [
        'Архітектура: чисто агрегуйте корпоративні блоки (`<=10–30` сумарізацій) перед передачею в AWS DX (`<100` ліміт!) або Azure ER; піднімайте подвійні сесії eBGP із `bfd interval 300 min_rx 300 multiplier 3` (`neighbor ... fall-over bfd`) та тримайте ідентичні маски `/16` на основному DX/ER і резервному IPSec VPN.',
        'Пояснення для співбесіди: підкресліть два специфічні для хмари інваріанти BGP: (1) Longest-Prefix Match ЗАВЖДИ бʼє спільноти BGP (`7224:7300`), AS-Path prepending і Local-Pref — один забутий `/24` на резервному IPSec-тунелі перехопить зворотний хмарний трафік із 10G Direct Connect; (2) AWS Private/Transit VIF тримають жорстку стелю `100` префіксів, яка розриває BGP (`Cease/Maximum Prefix`), а не просто відкидає 101-й маршрут.',
        'Передумови та обмеження платформи: перед увімкненням BFD на Catalyst 8300/8500/9500 у бік AWS DX чи Azure MSEE перевірте мінімальні пороги хмарних таймерів (`300ms x 3` на AWS DX і Azure MSEE; агресивні <100ms таймери не узгоджуються або флапають під операторським джитерам). Переконайтеся, що `send-community` увімкнений у бік AWS DX, інакше `7224:7300` не дійде.',
        'Попередження про операційний ризик: необережний анонс маршрутів назовні без `aggregate-address ... summary-only` призводить до того, що випадковий сплеск редистрибуції OSPF пробиває ліміт у 100 префіксів AWS і миттєво розриває основний промисловий канал до хмари.',
        'Детермінований відкат: збережіть базові `show bgp summary`, `advertised-routes` та `bfd neighbors`. Якщо зміна AS-Path prepend, спільноти DX чи агрегації порушила звʼязність із хмарою, відкотіть вихідну `route-map` або `aggregate-address` та виконайте `clear ip bgp <cloud-peer> soft out`.'
      ],
      cliTitles: [
        'Гібридно-хмарний BGP IOS-XE: AWS Direct Connect (`7224:7300`, агрегація, BFD) та Azure ER',
        'Перевірка лічильника хмарних префіксів, стану BFD і змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show bfd neighbors details` підтверджує обидві сесії BFD — до AWS DX (`169.254.10.1`) та Azure MSEE (`10.254.1.2`) — у стані `Up` із виявленням `300 ms x 3 = 900 ms`, а `advertised-routes` фіксує жорстку агрегацію (`Total number of prefixes 1`) далеко нижче ліміту відключення AWS у 100 префіксів.',
      comparisonTable: {
        title: 'Порівняння поведінки BGP у AWS Direct Connect та Azure ExpressRoute',
        headers: ['Параметр', 'AWS Direct Connect (Private/Transit VIF)', 'Azure ExpressRoute (Private Peering)'],
        rows: [
          ['Типовий хмарний ASN', '`64512` (налаштовується на TGW/DXGW)', '`12076` (глобальний ASN Microsoft)'],
          ['Ліміт локальних префіксів', 'Жорсткий `100` (розриває BGP на #101!)', '`200` (Standard) / `4 000–10 000` (Premium)'],
          ['Керування зворотним маршрутом', 'Спільноти BGP (`7224:7100/7200/7300`) + prepend', 'AS-Path prepending + ExpressRoute Connection Weight'],
          ['Підтримка та мінімуми BFD', 'Асинхронний BFD (`300ms x 3` типово)', 'Асинхронний BFD (`300ms x 3` до обох MSEE)'],
          ['Архітектура резервування', 'Два окремі VIF / локації DX', 'Обовʼязкові Primary + Secondary MSEE у кожному каналі']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'AWS Direct Connect Transit VIF циклічно скидає BGP із `%BGP-3-NOTIFICATION: received from neighbor 169.254.10.1 6/1 (Maximum Number of Prefixes Reached)` одразу після підключення нової філії',
          causes: [
            'Додавання підмереж філії збільшило кількість анонсованих префіксів із 99 до 101, перевищивши жорстку стелю AWS у 100 префіксів для Private/Transit VIF.'
          ],
          resolution: [
            'Перевірте кількість префіксів командою `show bgp ipv4 unicast neighbors 169.254.10.1 advertised-routes`.',
            'Замініть окремі `/24` філій регіональними супермережами (`aggregate-address ... summary-only` + вихідний `prefix-list` `PL_ONPREM_SUMMARY`), щоб загальна кількість трималася суттєво нижче `100`.'
          ]
        },
        {
          symptom:
            'Основний канал Azure ExpressRoute (`Circuit-A`) має нижчу вартість/вищу вагу локально, але навантаження в Azure продовжують повертатися через резервний `IPSec VPN` або `Circuit-B`',
          causes: [
            'Резервний `IPSec VPN` або `Circuit-B` анонсує дрібніші `/24` підмережі філій, тоді як `Circuit-A` анонсує лише `/16` — тож longest-prefix match на боці Azure перекриває AS-Path prepending і вагу зʼєднання.'
          ],
          resolution: [
            'Звірте точні маски отриманих префіксів у таблиці маршрутів ExpressRoute / Effective Routes (`az network vnet-gateway list-bgp-peer-status` / `learned-routes`) та вирівняйте однакові сумарні довжини префіксів на `Circuit-A`, `Circuit-B` і резервному VPN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що операційно відбувається, коли підприємство анонсує 101-й префікс через AWS Direct Connect Private або Transit VIF, і як запобігти цьому структурно?',
          a: 'AWS миттєво надсилає BGP `NOTIFICATION` (`Cease / Maximum Number of Prefixes Reached`) і розриває всю сесію Direct Connect BGP, доки кількість анонсованих префіксів не зменшиться до `<=100` і сесія не перезапуститься. Запобігайте структурно: застосовуйте `aggregate-address ... summary-only` плюс суворий вихідний `ip prefix-list` виключно для великих супермереж (наприклад, `<= 20` префіксів).',
          difficulty: 'Senior'
        },
        {
          q: 'На AWS Direct Connect Link-A анонсує `10.40.0.0/16` зі спільнотою `7224:7300` (високий пріоритет), а резервний Link-B — `10.40.20.0/24` з `7224:7100` (низький пріоритет). Який канал понесе зворотний трафік із AWS до `10.40.20.5` і чому?',
          a: 'Резервний Link-B забере 100% трафіку до `10.40.20.5`! Longest-Prefix Match (`/24 > /16`) ЗАВЖДИ має вищий пріоритет в IP-маршрутизації ще до того, як узагалі перевіряються спільноти BGP `7224:7300`, AS-Path prepending чи Local-Pref.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Azure ExpressRoute видає ДВІ `/30` BGP-сесії на кожен канал до двох роутерів MSEE і навіщо вмикати `bfd interval 300 min_rx 300 multiplier 3` на обох?',
          a: 'Microsoft розміщує пару актив-актив маршрутизаторів MSEE в локації пірингу ExpressRoute, щоб оновлення чи обслуговування одного роутера переривало лише одну `/30`, поки другий MSEE пересилає трафік. Оскільки L2-канал оператора між вашим роутером і MSEE рідко опускає фізичний лінк при збої всередині MSEE чи ядра оператора, BFD `300ms x 3` виявляє втрату шляху за `900ms` замість 180 секунд BGP Hold-Time.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому налаштування `bfd interval 50 min_rx 50 multiplier 3` на маршрутизаторі під AWS Direct Connect або Azure ExpressRoute може спричинити хибні перемикання хмарного каналу?',
          a: 'Хмарні провайдери термінують BFD на спільних мультитенантних крайових шлюзах (`MSEE` / `DX`) крізь операторський Ethernet із типовим мілісекундним джитером — AWS та Azure задають `300ms x 3` як мінімальний інтервал. Навʼязування `50ms x 3` (`150ms`) не відповідає профілям шлюзу або викликає хибні таймаути BFD під час штатних оптичних перемикань.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Контроль хмарних лімітів сумаризації, спільнот DX та 900-мс перемикання BFD',
        objectives: [
          'Агрегувати дрібні кампусні `/24` в єдину супермережу для вкладення у ліміт 100 префіксів.',
          'Перевірити передачу спільноти `7224:7300` та швидкість розриву через `300ms x 3` BFD.'
        ],
        steps: [
          'Інжектуйте 150 модельних `/24` маршрутів OSPF у BGP і переконайтеся, що `aggregate-address 10.0.0.0 255.0.0.0 summary-only` зменшує `advertised-routes` до `1` префікса.',
          'Застосуйте `RM_AWS_DX_PRIMARY_OUT` (`set community 7224:7300`) разом із `send-community` і підтвердьте прибуття `7224:7300` на модельний хмарний пір.',
          'Увімкніть `bfd interval 300 min_rx 300 multiplier 3` (`fall-over bfd`), покладіть модельний операторський L2 VLAN і зафіксуйте `<1s` зняття маршрутів BGP за BFD.'
        ]
      }
    },
    {
      title: 'Korporacyjny BGP przez AWS Direct Connect i Azure ExpressRoute: Private/Public VIF, AS-Prepend i BFD',
      designBrief:
        'Zaprojektuj deterministyczny BGP dla chmury hybrydowej przez AWS Direct Connect (twardy limit 100 prefiksów, społeczności 7224:7100–7300) oraz Azure ExpressRoute (podwójny peering MSEE Private Peering, symetria AS-Prepend/Local-Pref) z subsekundowym BFD i arbitrażem zapasowego IPSec.',
      overview:
        'Rozszerzenie firmowego BGP na AWS Direct Connect (DX) i Azure ExpressRoute (ER) wprowadza ścisłe limity płaszczyzny sterowania chmury, odmienne od klasycznych sieci MPLS. Rozgłoszenie 101 prefiksów na AWS Private/Transit VIF natychmiast zrywa sesję BGP do stanu `Idle`; zasada najdłuższego dopasowania prefiksu (longest-prefix match) zawsze wygrywa ze społecznościami AWS DX (`7224:7300`); a łączenie DX/ER z zapasowym internetowym IPSec VPN tworzy ukryte asymetryczne czarne dziury, jeśli sumaryzacja i preferencje BGP nie są spójne po obu stronach.',
      keyConcepts: [
        {
          term: 'Interfejsy AWS Direct Connect VIF, twardy limit 100 prefiksów i społeczności `7224:*`',
          detail:
            'AWS DX udostępnia **Private VIF** (pojedynczy VGW, domyślny ASN `64512`), **Transit VIF** (DX Gateway -> Transit Gateway) oraz **Public VIF** (publiczne usługi AWS z publicznym ASN/IP). KRYTYCZNY LIMIT: AWS całkowicie zrywa sesję BGP Private/Transit VIF w chwili ogłoszenia **>100 prefiksów**! Zawsze agreguj sieci lokalne na wyjściu (`aggregate-address ... summary-only`). Steruj powrotem AWS->on-prem przez społeczności DX (`7224:7100` Low, `7224:7200` Med, `7224:7300` High LP) i zasięg regionalny (`7224:9100`/`9200`/`9300`).'
        },
        {
          term: 'Dlaczego Longest-Prefix Match przebija AWS `7224:7300` oraz ExpressRoute Prepending',
          detail:
            'Jeśli główny Link-A ogłasza agregat `10.50.0.0/16` z `7224:7300` (wysoki LP), a zapasowy Link-B (lub zapasowy Site-to-Site IPSec VPN!) ogłasza bardziej szczegółowy `10.50.10.0/24` z `7224:7100` (niski LP), **ZARÓWNO AWS, JAK I Azure skierują ruch do `10.50.10.5` przez zapasowy Link-B**, ponieważ dłuższa maska prefiksu wyprzedza wszystkie atrybuty BGP! Utrzymuj identyczne długości masek na głównym DX/ER i zapasowym VPN.'
        },
        {
          term: 'Podwójny peering Azure ExpressRoute MSEE oraz limity prefiksów',
          detail:
            'Każde łącze ExpressRoute dostarcza DWIE redundantne sesje BGP `/30` zakańczane na dwóch niezależnych routerach Microsoft Enterprise Edge (MSEE) w punkcie styku (`AS 12076` dla Azure). Private Peering dopuszcza `200` tras (Standard) lub `4 000–10 000` (Premium/FastPath), podczas gdy Microsoft Peering przyjmuje wyłącznie publiczne prefiksy ze ścisłą walidacją RIR/route-filter. Ruch powrotny Azure->on-prem między dwoma obwodami ER sterujesz przez **AS-Path prepending** ze strony lokalnej lub **Connection Weight** ExpressRoute po stronie Azure.'
        },
        {
          term: 'BFD przez Direct Connect i ExpressRoute (`300ms x 3`)',
          detail:
            'Operatorskie łącza Ethernet L2 do AWS/Azure często maskują fizyczne przerwanie włókna za urządzeniami NID (port pozostaje `up/up` przez 180s BGP Hold Time!). Asynchroniczny BFD (`interval 300 min_rx 300 multiplier 3` = detekcja `900ms` w IOS-XE do AWS DX i Azure MSEE) uruchamia subsekundowe przełączenie BGP — pamiętaj, że AWS/Azure wymagają zwykle minimum `300ms x 3` (nigdy `50ms`!).'
        },
        {
          term: 'Asymetria zapasowego IPSec VPN i pułapki zapór stanowych',
          detail:
            'Jeśli DX/ER łączy się bezpośrednio z AWS TGW/Azure vHub, a zapasowy IPSec VPN ląduje na osobnym firewallu lub VPN GW, rozgłoszenie `/16` przez DX i `/24` przez VPN (bądź niespójne LP/Weight) wysyła ruch wychodzący przez DX, a powrotny przez zaporę VPN, gdzie pakiety giną na inspekcji `non-SYN`.'
        }
      ],
      architectureDetails: [
        'Architektura: czysto agreguj firmową adresację (`<=10–30` podsumowań) przed ogłoszeniem do AWS DX (`<100` limit!) lub Azure ER; zestawiaj dwie sesje eBGP z `bfd interval 300 min_rx 300 multiplier 3` (`neighbor ... fall-over bfd`) i zachowuj identyczne maski `/16` na głównym DX/ER oraz zapasowym IPSec VPN.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: podkreśl dwa specyficzne dla chmury niezmienniki BGP: (1) Longest-Prefix Match ZAWSZE wygrywa ze społecznościami BGP (`7224:7300`), AS-Path prepending i Local-Pref — pojedyncze przeoczone `/24` na zapasowym tunelu IPSec przejmie ruch powrotny z chmury z łącza 10G Direct Connect; (2) interfejsy AWS Private/Transit VIF wymuszają twardy sufit `100` prefiksów, który zrywa sesję BGP (`Cease/Maximum Prefix`) zamiast odrzucać 101. trasę.',
        'Warunki wstępne i ograniczenia platformy: przed uruchomieniem BFD na Catalyst 8300/8500/9500 w stronę AWS DX czy Azure MSEE zweryfikuj minimalne dozwolone timery po stronie chmury (`300ms x 3` na AWS DX i Azure MSEE; agresywne <100ms nie przechodzą negocjacji lub powodują flapy przy jitterze operatora). Upewnij się, że włączono `send-community` w stronę AWS DX, by `7224:7300` dotarło do AWS.',
        'Ostrzeżenie o ryzyku operacyjnym: brak `aggregate-address ... summary-only` na wyjściu do chmury powoduje, że przypadkowy skok redystrybucji z OSPF przekracza próg 100 prefiksów AWS i natychmiast zrywa główne produkcyjne połączenie z chmurą.',
        'Deterministyczny rollback: zapisz przed zmianą `show bgp summary`, `advertised-routes` oraz `bfd neighbors`. Jeśli modyfikacja AS-Path prepend, społeczności DX lub agregacji zakłóci ruch chmurowy, wycofaj wyjściową `route-map` lub `aggregate-address` i wykonaj `clear ip bgp <cloud-peer> soft out`.'
      ],
      cliTitles: [
        'Hybrydowo-chmurowy BGP IOS-XE: AWS Direct Connect (`7224:7300`, agregacja, BFD) i Azure ER',
        'Inspekcja liczby prefiksów chmurowych, stanu BFD i symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show bfd neighbors details` potwierdza obie sesje BFD — dla AWS DX (`169.254.10.1`) oraz Azure MSEE (`10.254.1.2`) — w stanie `Up` z detekcją `300 ms x 3 = 900 ms`, a `advertised-routes` dowodzi ścisłej agregacji (`Total number of prefixes 1`) bezpiecznie poniżej limitu rozłączenia AWS wynoszącego 100 prefiksów.',
      comparisonTable: {
        title: 'Porównanie zachowania BGP w AWS Direct Connect i Azure ExpressRoute',
        headers: ['Parametr', 'AWS Direct Connect (Private/Transit VIF)', 'Azure ExpressRoute (Private Peering)'],
        rows: [
          ['Domyślny ASN chmury', '`64512` (konfigurowalny na TGW/DXGW)', '`12076` (globalny ASN Microsoft)'],
          ['Limit prefiksów lokalnych', 'Twarde `100` (zrywa BGP przy #101!)', '`200` (Standard) / `4 000–10 000` (Premium)'],
          ['Sterowanie ruchem powrotnym', 'Społeczności BGP (`7224:7100/7200/7300`) + prepend', 'AS-Path prepending + ExpressRoute Connection Weight'],
          ['Wsparcie i minima BFD', 'Asynchroniczne BFD (`300ms x 3` zalecane)', 'Asynchroniczne BFD (`300ms x 3` do obu MSEE)'],
          ['Architektura redundancji', 'Dwa niezależne VIF / lokalizacje DX', 'Obowiązkowe Primary + Secondary MSEE na obwód']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'AWS Direct Connect Transit VIF wielokrotnie zrywa BGP z komunikatem `%BGP-3-NOTIFICATION: received from neighbor 169.254.10.1 6/1 (Maximum Number of Prefixes Reached)` zaraz po dodaniu nowego oddziału',
          causes: [
            'Dodanie podsieci oddziału podniosło liczbę ogłaszanych prefiksów z 99 do 101, przekraczając twardy limit AWS wynoszący 100 prefiksów na Private/Transit VIF.'
          ],
          resolution: [
            'Sprawdź liczbę prefiksów poleceniem `show bgp ipv4 unicast neighbors 169.254.10.1 advertised-routes`.',
            'Zastąp pojedyncze `/24` oddziałów regionalnymi supernetami (`aggregate-address ... summary-only` + wyjściowa `prefix-list` `PL_ONPREM_SUMMARY`), utrzymując sumę wyraźnie poniżej `100`.'
          ]
        },
        {
          symptom:
            'Główny obwód Azure ExpressRoute (`Circuit-A`) ma niższy koszt/wyższą wagę lokalnie, ale obciążenia z Azure nadal wracają przez zapasowy `IPSec VPN` lub `Circuit-B`',
          causes: [
            'Zapasowy `IPSec VPN` albo `Circuit-B` ogłasza bardziej szczegółowe podsieci `/24` oddziałów, gdy `Circuit-A` ogłasza wyłącznie `/16` — przez co longest-prefix match w Azure przebija AS-Path prepending i wagę połączenia.'
          ],
          resolution: [
            'Porównaj dokładne maski odebranych prefiksów w tablicy tras ExpressRoute / Effective Routes (`az network vnet-gateway list-bgp-peer-status` / `learned-routes`) i ujednolić identyczne długości podsumowań na `Circuit-A`, `Circuit-B` oraz zapasowym VPN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się operacyjnie, gdy przedsiębiorstwo ogłosi 101. prefiks przez AWS Direct Connect Private lub Transit VIF, i jak temu zapobiegać strukturalnie?',
          a: 'AWS natychmiast wysyła BGP `NOTIFICATION` (`Cease / Maximum Number of Prefixes Reached`) i całkowicie zamyka sesję BGP Direct Connect, dopóki liczba rozgłaszanych prefiksów nie spadnie do `<=100` i sesja nie zostanie zresetowana. Zapobiegaj temu strukturalnie przez `aggregate-address ... summary-only` oraz ścisłą wyjściową `ip prefix-list` zawierającą wyłącznie supernety (np. `<= 20` prefiksów).',
          difficulty: 'Senior'
        },
        {
          q: 'Na AWS Direct Connect Link-A ogłasza `10.40.0.0/16` z `7224:7300` (wysoka preferencja), a zapasowy Link-B ogłasza `10.40.20.0/24` z `7224:7100` (niska preferencja). Które łącze przeniesie ruch powrotny z AWS do `10.40.20.5` i dlaczego?',
          a: 'Zapasowy Link-B przeniesie 100% ruchu do `10.40.20.5`! Longest-Prefix Match (`/24 > /16`) ZAWSZE ma pierwszeństwo w routingu IP, zanim w ogóle zostaną porównane społeczności BGP `7224:7300`, AS-Path prepending lub Local-Pref.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Azure ExpressRoute udostępnia DWIE sesje BGP `/30` na każdy obwód do dwóch routerów MSEE i po co włączać `bfd interval 300 min_rx 300 multiplier 3` na obu?',
          a: 'Microsoft utrzymuje parę aktywnych równocześnie routerów MSEE w punkcie styku ExpressRoute, aby aktualizacja lub prace na jednym routerze rozłączały tylko jedno `/30`, podczas gdy drugi MSEE przekazuje ruch. Ponieważ operatorskie łącze L2 między Twoim routerem a MSEE rzadko gasi fizyczny port przy awarii po stronie MSEE lub rdzenia operatora, BFD `300ms x 3` wykrywa utratę ścieżki w `900ms` zamiast czekać 180 sekund na BGP Hold-Time.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ustawienie `bfd interval 50 min_rx 50 multiplier 3` na routerze dla AWS Direct Connect lub Azure ExpressRoute potrafi wywoływać niepożądane przełączenia chmurowe?',
          a: 'Dostawcy chmurowi kończą BFD na współdzielonych wielodostępnych bramach brzegowych (`MSEE` / `DX`) po operatorskich łączach Ethernet z naturalnym milisekundowym jitterem — AWS i Azure definiują `300ms x 3` jako interwał minimalny. Wymuszanie `50ms x 3` (`150ms`) wykracza poza obsługiwany profil bramy lub powoduje fałszywe timeouty BFD podczas standardowych przełączeń optycznych.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie limitów sumaryzacji w chmurze, społeczności DX i 900-ms przełączania BFD',
        objectives: [
          'Zagregować szczegółowe kampusowe `/24` do jednego supernetu poniżej chmurowego limitu 100 prefiksów.',
          'Zweryfikować emisję społeczności `7224:7300` i szybkość wycofania przy `300ms x 3` BFD.'
        ],
        steps: [
          'Wstrzyknij 150 symulowanych tras `/24` z OSPF do BGP i potwierdź, że `aggregate-address 10.0.0.0 255.0.0.0 summary-only` redukuje `advertised-routes` do `1` prefiksu.',
          'Zastosuj `RM_AWS_DX_PRIMARY_OUT` (`set community 7224:7300`) z `send-community` i sprawdź, czy `7224:7300` dociera do symulowanego peera w chmurze.',
          'Włącz `bfd interval 300 min_rx 300 multiplier 3` (`fall-over bfd`), wyłącz symulowany L2 VLAN operatora i zmierz `<1s` wycofania tras BGP wywołanego przez BFD.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. rt-bgp-peer-templates-dynamic
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-peer-templates-dynamic',
    {
      title: 'Шаблони пірів, успадкування Session vs Policy, динамічні сусіди BGP (bgp listen range) та телеметрія BMP',
      designBrief:
        'Позбавтеся дубльованих конфігурацій сусідів BGP через розділене успадкування template peer-session і template peer-policy (на заміну жорстким peer-group), масштабуйте динамічних клієнтів через bgp listen range з лімітами та транслюйте телеметрію pre/post-policy через BMP (RFC 7854).',
      overview:
        'Великі корпоративні хаби зі сотнями DMVPN-філій, тенантів VRF або клієнтів Route Reflector стають некерованими, коли інженери копіюють однакові блоки сусідів або впираються в обмеження старих `peer-group`, що жорстко звʼязували параметри TCP-сесії з політиками address-family. IOS-XE розділяє `template peer-session` та `template peer-policy` із багаторівневим успадкуванням, масштабує підключення хабів через `bgp listen range` і транслює сиру видимість pre-policy `Adj-RIB-In` поза смугою за допомогою BGP Monitoring Protocol (BMP).',
      keyConcepts: [
        {
          term: 'Застарілий `peer-group` проти розділених `peer-session` і `peer-policy`',
          detail:
            'Старий `peer-group` обʼєднує налаштування сесії (`timers`, `ebgp-multihop`, `password`) разом із вихідними політиками (`route-map`, `send-community`), змушуючи всіх учасників мати ідентичну вихідну політику! Сучасна IOS-XE розділяє їх: `template peer-session` керує TCP/транспортом (`timers`, `bfd`, `ttl-security`, `update-source`), а `template peer-policy` — політиками AF (`route-reflector-client`, `route-map`, `maximum-prefix`), при цьому IOS-XE автоматично формує оптимальні динамічні `update-groups` у фоні!'
        },
        {
          term: 'Ієрархічне успадкування шаблонів (`inherit peer-session` / `inherit peer-policy`)',
          detail:
            'Обидва типи шаблонів підтримують ланцюжкове успадкування (`inherit peer-policy BASE_RR 1` -> дочірній перевизначає окремі параметри, успадковуючи решту), де локальні налаштування сусіда завжди мають пріоритет над успадкованими. Примітка: `peer-policy` підтримує до 7 рівнів успадкування на одного сусіда.'
        },
        {
          term: 'Динамічні сусіди BGP (`bgp listen range` + `bgp listen limit`)',
          detail:
            'Замість ручного прописування 500 IP-адрес філій DMVPN/IPSec чи автоскейлінгових вузлів налаштуйте `bgp listen range 10.200.0.0/16 peer-group PG_SPOKES` (або список `alternate-as` для різних ASN) разом із `bgp listen limit 500`, щоб обмежити кількість динамічних сесій і захистити CPU/памʼять хаба від TCP-флуду.'
        },
        {
          term: 'BGP Monitoring Protocol (`BMP`, RFC 7854)',
          detail:
            '`bmp server 1` безперервно транслює телеметрію по TCP до зовнішнього колектора (OpenBMP/GoBMP/Kentik), охоплюючи переходи Peer Up/Down, Route Monitoring (**Pre-Policy `Adj-RIB-In`** включно з маршрутами, які були відхилені вхідними фільтрами!, **Post-Policy `Adj-RIB-In`** та **Loc-RIB**) і періодичну статистику — позбавляючи потреби як у парсингу CLI, так і в марнотратному для DRAM `soft-reconfiguration inbound`!'
        },
        {
          term: 'Особливість привʼязки `peer-group` до динамічних пірів',
          detail:
            'В IOS-XE конструкція `bgp listen range <cidr> peer-group <name>` ДОСІ вимагає посилання на обгортку `peer-group` (яка своєю чергою може успадковувати `peer-session`/`peer-policy`), а динамічні сусіди завжди працюють пасивно, чекаючи вхідного TCP/179 SYN від філії.'
        }
      ],
      architectureDetails: [
        'Архітектура: стандартизуйте всі статичні iBGP/eBGP-вузли на `template peer-session` + `template peer-policy` (не на голому старому `peer-group`), використовуйте `bgp listen range` + `bgp listen limit` + `TCP-AO`/MD5 + `maximum-prefix` для автопідключення філій DMVPN/оверлеїв і транслюйте pre-policy `Adj-RIB-In` через BMP (`bmp server`).',
        'Пояснення для співбесіди: на питання, чому `template peer-session` + `template peer-policy` замінили `peer-group` у сучасній IOS-XE, підкресліть розділення відповідальності та автоматичні update-groups: `peer-group` жорстко звʼязував параметри TCP з політиками AF і вимагав однакової вихідної політики, тоді як роздільні шаблони дозволяють перевикористовувати TCP-профілі між сусідами з різними AF-політиками, поки IOS-XE сам формує `update-groups` для ідентичних вихідних правил.',
        'Передумови та обмеження платформи: ніколи не відкривайте `bgp listen range 0.0.0.0/0` у бік недовірених мереж без суворого `TCP-AO`/пароля, `ttl-security` та `bgp listen limit <n>` — інакше сканування TCP/179 зловмисником вичерпає всі динамічні слоти (типовий ліміт `bgp listen limit` в IOS-XE — `100`!). Перевіряйте маршрутизацію до BMP-колектора через позасмуговий `Mgmt-vrf`, щоб потік BMP не конкурував із робочим трафіком.',
        'Попередження про операційний ризик: зміна базового `template peer-session` (наприклад, `timers` або `password`) чи `template peer-policy` (`capability`) каскадно застосовується одразу до КОЖНОГО сусіда, який успадкував цей шаблон — потенційно скидаючи десятки живих сесій одночасно при зміні узгоджуваних можливостей.',
        'Детермінований відкат: перевіряйте дерево успадкування через `show bgp ipv4 unicast template peer-policy` і `peer-session` до редагування спільних шаблонів. Тестуйте правки спочатку на канарейковому дочірньому шаблоні, а відкочуйте через `configure replace` або повернення окремого рядка в шаблоні.'
      ],
      cliTitles: [
        'Розділені Peer Templates, динамічний Listen Range і телеметрія BMP в IOS-XE',
        'Перевірка успадкування шаблонів, динамічних сусідів і BMP зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast summary` позначає динамічно створених пірів `*10.200.1.14` і `*10.200.1.15` (`Dynamically created based on a listen range command`), а `show bgp bmp server 1` підтверджує стан `UP` потокового передавання Pre-Policy та Post-Policy `Adj-RIB-In` на колектор `10.200.99.50:11019`.',
      comparisonTable: {
        title: 'Порівняння конструкцій масштабування та телеметрії BGP',
        headers: ['Конструкція', 'Основне призначення', 'Успадкування / Гнучкість', 'Запобіжник масштабу / безпеки'],
        rows: [
          ['Старий `peer-group`', 'Групування однакових вихідних оновлень', 'Жорсткий (звʼязує сесію та політику)', 'Досі потрібен як обгортка для `bgp listen range`'],
          ['`template peer-session`', 'Стандартизація TCP/таймерів/BFD/джерела', 'Одиночне дерево успадкування', 'Стежте за каскадним впливом правок на всіх пірів'],
          ['`template peer-policy`', 'Стандартизація фільтрів AF/RR/спільнот', 'До 7 рівнів успадкування', 'IOS-XE автоматично оптимізує `update-group`s'],
          ['`bgp listen range`', 'Zero-touch підключення динамічних філій', 'Пасивний TCP-слухач на підмережу CIDR', 'Обовʼязкові `bgp listen limit` + auth + `max-prefix`'],
          ['`BMP` (`RFC 7854`)', 'Спостереження pre/post-policy у реальному часі', 'Потік по конкретних пірах або всіх сесіях', 'Замінює витратний для DRAM `soft-reconfiguration`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Нова філія `10.200.5.9` не встановлює динамічну сесію BGP із `HUB-RTR1`, хоча `10.200.0.0/16` входить у `bgp listen range`, а TCP/179 відкритий',
          causes: [
            'Досягнуто стелі `bgp listen limit` (типово `100`, якщо не задано явно), АБО філія `10.200.5.9` має інший ASN, ніж `PG_DYNAMIC_SPOKES remote-as 65200`, без налаштованого списку `alternate-as`.'
          ],
          resolution: [
            'Перевірте `show bgp summary | include Dynamically` та `show logging | include BGP-3-DYNAMIC|LIMIT`.',
            'Збільште `bgp listen limit <n>` відповідно до плану ємності або додайте `alternate-as` у `bgp listen range` для мульті-ASN філій.'
          ]
        },
        {
          symptom:
            'Інженерам потрібно зʼясувати, чому вхідний `route-map` відхилив префікс апстрім-ISP, але `soft-reconfiguration inbound` вимкнено задля економії DRAM',
          causes: [
            'Без `soft-reconfiguration inbound` або BMP IOS-XE відкидає невідфільтровані оновлення одразу після оцінки політики.'
          ],
          resolution: [
            'Увімкніть `bmp server` + `bmp-activate` на критичних сусідах, щоб транслювати Pre-Policy `Adj-RIB-In` на аналітичний сервер BMP (`GoBMP`/`OpenBMP`) із мінімальним навантаженням на DRAM маршрутизатора.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco запровадила `template peer-session` і `template peer-policy`, коли вже існував `peer-group`?',
          a: 'Застарілий `peer-group` жорстко звʼязував параметри TCP-сесії з політиками address-family і вимагав однакових вихідних правил від усіх учасників. Відокремлення `peer-session` (TCP/транспорт) від `peer-policy` (фільтрація AF/RR/спільноти) забезпечує гнучке багаторівневе успадкування, тоді як IOS-XE самостійно динамічно формує оптимальні внутрішні `update-groups` у фоні.',
          difficulty: 'Senior'
        },
        {
          q: 'Який безпековий і ресурсний ризик виникає, якщо інженер пропише `bgp listen range 10.0.0.0/8 peer-group SPOKES` на хабі без додаткових запобіжників?',
          a: 'Будь-який хост у `10.0.0.0/8`, що стукає на TCP/179, ініціює виділення сокетів і FSM BGP — вичерпуючи ліміт динамічних пірів (`bgp listen limit`) або інжектуючи хибні маршрути без автентифікації (`password`/`TCP-AO`) та `maximum-prefix`. Завжди звужуйте CIDR, вимагайте автентифікацію + `bgp listen limit`, суворий `maximum-prefix` та вхідні prefix-list.',
          difficulty: 'Senior'
        },
        {
          q: 'Як BGP Monitoring Protocol (BMP, RFC 7854) дає архітекторам глибшу видимість, ніж `show bgp ... received-routes`, без колосальних витрат DRAM маршрутизатора?',
          a: 'Увімкнення `soft-reconfiguration inbound` зберігає повну дубльовану копію `Adj-RIB-In` у DRAM маршрутизатора. Натомість BMP дзеркалює сирі вхідні UPDATE до застосування політик (включно з маршрутами, відкинутими вашим вхідним `route-map`!), post-policy таблиці та статистику поза смугою через TCP на зовнішній колектор — залишаючи памʼять роутера вільною.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому маршрутизатор із налаштованим `bgp listen range` ніколи сам не ініціює вихідний TCP SYN до філії, навіть вивчивши IP філії в таблиці маршрутизації?',
          a: 'Динамічні сусіди BGP, створені через `bgp listen range`, функціонують суворо в пасивному режимі прослуховування (аналогічно `transport connection-mode passive`) — хаб чекає, доки віддалені філії самі встановлять TCP/179 у дозволену підмережу, а не опитує кожну IP-адресу всередині `/16`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Переведення Peer-Groups на успадковані шаблони, Dynamic Listen Range і BMP',
        objectives: [
          'Побудувати успадковані шаблони `peer-session` і `peer-policy` та перевірити їх через `show bgp template`.',
          'Підняти динамічні філії через `bgp listen range` та зафіксувати статус `Dynamically created`.'
        ],
        steps: [
          'Створіть `TS_IBGP_CORE` та дворівневий `TP_BASE_POLICY -> TP_RR_CLIENT`; привʼяжіть до `R2` та перевірте `show bgp ipv4 unicast template peer-policy TP_RR_CLIENT`.',
          'Налаштуйте `bgp listen range 10.200.0.0/24 peer-group PG_DYNAMIC_SPOKES` + `bgp listen limit 50` на `HUB-R1` і підключіть `SPOKE-1`.',
          'Переконайтеся, що `show bgp summary` позначає `SPOKE-1` зірочкою `*` (`Dynamically created`) і перевірте `show bgp ipv4 unicast update-group`.'
        ]
      }
    },
    {
      title: 'Szablony peerów, dziedziczenie Session vs Policy, dynamiczni sąsiedzi BGP (bgp listen range) i telemetria BMP',
      designBrief:
        'Wyeliminuj powielone konfiguracje sąsiadów BGP przez rozdzielone dziedziczenie template peer-session oraz template peer-policy (zastępujące sztywne peer-group), skaluj dynamiczne oddziały przez bgp listen range z limitami i strumieniuj telemetrię pre/post-policy przez BMP (RFC 7854).',
      overview:
        'Rozległe huby korporacyjne z setkami oddziałów DMVPN, dzierżawców VRF lub klientów Route Reflectora stają się niezarządzalne przy kopiowaniu bloków sąsiadów lub zderzeniu z ograniczeniami starszych `peer-group`, które spajały parametry sesji TCP z politykami address-family. IOS-XE rozdziela `template peer-session` od `template peer-policy` z wielopoziomowym dziedziczeniem, skaluje bezdotykowe przyłączanie przez `bgp listen range` i strumieniuje surowy podgląd pre-policy `Adj-RIB-In` poza pasmem przez BGP Monitoring Protocol (BMP).',
      keyConcepts: [
        {
          term: 'Starsze `peer-group` vs rozdzielone szablony `peer-session` i `peer-policy`',
          detail:
            'Klasyczna `peer-group` wiązała ustawienia sesji (`timers`, `ebgp-multihop`, `password`) razem z politykami wyjściowymi (`route-map`, `send-community`) — zmuszając wszystkich członków do tej samej polityki wyjściowej! Nowoczesny IOS-XE rozdziela je: `template peer-session` zarządza TCP/transportem (`timers`, `bfd`, `ttl-security`, `update-source`), a `template peer-policy` politykami AF (`route-reflector-client`, `route-map`, `maximum-prefix`), przy czym IOS-XE sam automatycznie buduje optymalne `update-groups` w tle!'
        },
        {
          term: 'Hierarchiczne dziedziczenie szablonów (`inherit peer-session` / `inherit peer-policy`)',
          detail:
            'Oba rodzaje szablonów wspierają łańcuchowe dziedziczenie (`inherit peer-policy BASE_RR 1` -> potomek nadpisuje wybrane opcje, przejmując resztę), gdzie lokalne wpisy sąsiada mają zawsze najwyższy priorytet. Uwaga: `peer-policy` obsługuje do 7 poziomów dziedziczenia na sąsiada.'
        },
        {
          term: 'Dynamiczni sąsiedzi BGP (`bgp listen range` + `bgp listen limit`)',
          detail:
            'Zamiast ręcznego wpisywania 500 adresów IP oddziałów DMVPN/IPSec lub bram autoskalujących, skonfiguruj `bgp listen range 10.200.0.0/16 peer-group PG_SPOKES` (albo listę `alternate-as` dla wielu ASN) w parze z `bgp listen limit 500`, aby ograniczyć liczbę dynamicznych sesji i chronić CPU/pamięć huba przed zalewem połączeń TCP.'
        },
        {
          term: 'BGP Monitoring Protocol (`BMP`, RFC 7854)',
          detail:
            '`bmp server 1` strumieniuje ciągłą telemetrię po TCP do zewnętrznego kolektora (OpenBMP/GoBMP/Kentik), obejmując zdarzenia Peer Up/Down, Route Monitoring (**Pre-Policy `Adj-RIB-In`** nawet dla tras odrzuconych przez filtry wejściowe!, **Post-Policy `Adj-RIB-In`** oraz **Loc-RIB**) i statystyki okresowe — eliminując zarówno skrobanie CLI, jak i pamięciochłonne `soft-reconfiguration inbound`!'
        },
        {
          term: 'Zależność `peer-group` dla dynamicznych peerów',
          detail:
            'W IOS-XE składnia `bgp listen range <cidr> peer-group <name>` NADAL wymaga wskazania otoczki `peer-group` (która sama może dziedziczyć z `peer-session`/`peer-policy`), a dynamiczni sąsiedzi działają wyłącznie pasywnie, oczekując przychodzących TCP/179 SYN od oddziałów.'
        }
      ],
      architectureDetails: [
        'Architektura: standaryzuj wszystkich statycznych peerów iBGP/eBGP na `template peer-session` + `template peer-policy` (nie na samej starej `peer-group`), stosuj `bgp listen range` + `bgp listen limit` + `TCP-AO`/MD5 + `maximum-prefix` dla dynamicznych oddziałów DMVPN/nakładek oraz strumieniuj pre-policy `Adj-RIB-In` przez BMP (`bmp server`).',
        'Wyjaśnienie na rozmowę kwalifikacyjną: zapytany, dlaczego `template peer-session` + `template peer-policy` zastąpiły `peer-group` w nowoczesnym IOS-XE, podkreśl rozdzielenie warstw i automatyczne `update-groups`: `peer-group` spajało ustawienia TCP z politykami AF i wymagało identycznej polityki wyjściowej, podczas gdy osobne szablony pozwalają współdzielić profile sesji TCP między peerami o różnych politykach AF, a IOS-XE automatycznie grupuje identyczne reguły wyjściowe w `update-groups`.',
        'Warunki wstępne i ograniczenia platformy: nigdy nie wystawiaj `bgp listen range 0.0.0.0/0` w stronę niezaufanych sieci bez ścisłego `TCP-AO`/hasła, `ttl-security` oraz `bgp listen limit <n>` — inaczej skaner TCP/179 wyczerpie wszystkie sloty dynamicznych peerów (domyślny limit `bgp listen limit` w IOS-XE to `100`!). Kieruj ruch do kolektora BMP przez wydzielony `Mgmt-vrf`, aby strumień BMP nie obciążał ścieżki produkcyjnej.',
        'Ostrzeżenie o ryzyku operacyjnym: edycja bazowego `template peer-session` (np. zmiana `timers` czy `password`) lub `template peer-policy` (`capability`) propaguje się natychmiast do KAŻDEGO sąsiada dziedziczącego ten szablon — grożąc jednoczesnym resetem dziesiątek działających sesji po zmianie negocjowanych parametrów.',
        'Deterministyczny rollback: przeanalizuj drzewo dziedziczenia przez `show bgp ipv4 unicast template peer-policy` i `peer-session` przed modyfikacją wspólnych szablonów. Testuj zmiany najpierw na kanarkowym szablonie pochodnym, a wycofuj przez `configure replace` albo cofnięcie pojedynczej linii w szablonie.'
      ],
      cliTitles: [
        'Rozdzielone szablony Peer Templates, dynamiczny Listen Range i telemetria BMP w IOS-XE',
        'Inspekcja dziedziczenia szablonów, dynamicznych sąsiadów oraz BMP z symulowanym wynikiem'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast summary` oznacza automatycznie utworzonych peerów `*10.200.1.14` i `*10.200.1.15` (`Dynamically created based on a listen range command`), a `show bgp bmp server 1` potwierdza status `UP` strumieniowania Pre-Policy i Post-Policy `Adj-RIB-In` do kolektora `10.200.99.50:11019`.',
      comparisonTable: {
        title: 'Porównanie konstrukcji skalowania i telemetrii BGP',
        headers: ['Konstrukcja', 'Główne zadanie', 'Dziedziczenie / Elastyczność', 'Zabezpieczenie skali / bezpieczeństwa'],
        rows: [
          ['Stara `peer-group`', 'Grupowanie identycznych aktualizacji wyjściowych', 'Sztywna (wiąże sesję i politykę)', 'Nadal wymagana dla `bgp listen range`'],
          ['`template peer-session`', 'Standaryzacja TCP/timerów/BFD/źródła', 'Pojedyncze drzewo dziedziczenia', 'Pilnuj kaskadowego wpływu zmian na wszystkie sesje'],
          ['`template peer-policy`', 'Standaryzacja filtrów AF/RR/społeczności', 'Do 7 poziomów dziedziczenia', 'IOS-XE sam optymalizuje `update-group`y'],
          ['`bgp listen range`', 'Bezobsługowe dołączanie dynamicznych oddziałów', 'Pasywne nasłuchiwanie TCP dla CIDR', 'Wymuś `bgp listen limit` + auth + `max-prefix`'],
          ['`BMP` (`RFC 7854`)', 'Widoczność pre/post-policy w czasie rzeczywistym', 'Strumień na wybranych lub wszystkich peerach', 'Zastępuje pamięciochłonne `soft-reconfiguration`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Nowy oddział `10.200.5.9` nie nawiązuje dynamicznego BGP z `HUB-RTR1`, mimo że `10.200.0.0/16` pasuje do `bgp listen range`, a TCP/179 jest otwarty',
          causes: [
            'Liczba dynamicznych sesji osiągnęła `bgp listen limit` (domyślnie `100`, jeśli nie ustawiono), ALBO oddział `10.200.5.9` używa innego ASN niż `PG_DYNAMIC_SPOKES remote-as 65200` bez skonfigurowanego `alternate-as`.'
          ],
          resolution: [
            'Sprawdź `show bgp summary | include Dynamically` i `show logging | include BGP-3-DYNAMIC|LIMIT`.',
            'Zwiększ odpowiednio `bgp listen limit <n>` lub dodaj `alternate-as` pod `bgp listen range` dla oddziałów o różnych ASN.'
          ]
        },
        {
          symptom:
            'Zespół musi ustalić, dlaczego wejściowa `route-map` odrzuciła prefiks od ISP, lecz `soft-reconfiguration inbound` jest wyłączone dla oszczędności DRAM',
          causes: [
            'Bez `soft-reconfiguration inbound` albo BMP IOS-XE odrzuca niepasujące aktualizacje pre-policy natychmiast po ewaluacji.'
          ],
          resolution: [
            'Włącz `bmp server` + `bmp-activate` na kluczowych peerach, aby strumieniować Pre-Policy `Adj-RIB-In` prosto do serwera analitycznego BMP (`GoBMP`/`OpenBMP`) z pomijalnym kosztem DRAM routera.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco wprowadziło `template peer-session` i `template peer-policy`, skoro istniała już `peer-group`?',
          a: 'Starsza `peer-group` łączyła parametry sesji TCP razem z politykami address-family i wymuszała na każdym członku identyczną politykę wyjściową. Rozdzielenie `peer-session` (TCP/transport) od `peer-policy` (filtrowanie AF/RR/społeczności) umożliwia elastyczne wielopoziomowe dziedziczenie, podczas gdy IOS-XE sam dynamicznie buduje optymalne wewnętrzne `update-groups` w tle.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko bezpieczeństwa i pojemności pojawia się, gdy inżynier skonfiguruje `bgp listen range 10.0.0.0/8 peer-group SPOKES` na hubie bez dodatkowych ograniczeń?',
          a: 'Dowolny host w sieci `10.0.0.0/8` łączący się na TCP/179 wywoła alokację gniazda i maszyny stanów BGP — wyczerpując limit dynamicznych sąsiadów (`bgp listen limit`) lub wstrzykując fałszywe trasy bez uwierzytelniania (`password`/`TCP-AO`) i `maximum-prefix`. Zawsze zawężaj CIDR, wymuszaj autoryzację + `bgp listen limit` oraz ścisły `maximum-prefix` i wejściowe listy prefiksów.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób BGP Monitoring Protocol (BMP, RFC 7854) zapewnia głębszy wgląd niż `show bgp ... received-routes` bez gigantycznego zużycia DRAM routera?',
          a: 'Włączenie `soft-reconfiguration inbound` magazynuje pełną zduplikowaną kopię `Adj-RIB-In` w pamięci DRAM routera. BMP natomiast kopiuje surowe komunikaty UPDATE przed zastosowaniem polityk (włącznie z trasami odrzuconymi następnie przez `route-map`!), trasy post-policy oraz statystyki poza pasmem po TCP do zewnętrznego kolektora — zachowując wolny RAM na routerze.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego router ze skonfigurowanym `bgp listen range` nigdy sam nie wysyła wychodzącego TCP SYN do oddziału, nawet po poznaniu adresu IP oddziału w tablicy routingu?',
          a: 'Dynamiczni sąsiedzi BGP tworzeni przez `bgp listen range` pracują wyłącznie w pasywnym trybie nasłuchiwania (odpowiednik `transport connection-mode passive`) — hub oczekuje, aż zdalne oddziały same zainicjują TCP/179 do dozwolonej podsieci, zamiast sondować każdy adres wewnątrz `/16`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konwersja Peer-Groups na dziedziczone szablony, Dynamic Listen Range i BMP',
        objectives: [
          'Zbudować dziedziczone szablony `peer-session` i `peer-policy` oraz zweryfikować je przez `show bgp template`.',
          'Zestawić dynamiczne oddziały przez `bgp listen range` i potwierdzić status `Dynamically created`.'
        ],
        steps: [
          'Utwórz `TS_IBGP_CORE` oraz dwupoziomowy `TP_BASE_POLICY -> TP_RR_CLIENT`; podepnij do `R2` i sprawdź `show bgp ipv4 unicast template peer-policy TP_RR_CLIENT`.',
          'Skonfiguruj `bgp listen range 10.200.0.0/24 peer-group PG_DYNAMIC_SPOKES` + `bgp listen limit 50` na `HUB-R1` i podłącz `SPOKE-1`.',
          'Potwierdź, że `show bgp summary` oznacza `SPOKE-1` gwiazdką `*` (`Dynamically created`) i zbadaj `show bgp ipv4 unicast update-group`.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. rt-bgp-vrf-leaking-conditional
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-vrf-leaking-conditional',
    {
      title: 'Між-VRF-Lite витік BGP Import/Export Route-Targets, умовний анонс (advertise-map) та умовна інʼєкція',
      designBrief:
        'Передавайте вибіркові спільні підмережі між екземплярами VRF-Lite через BGP Route-Targets + import/export maps без статичних петель через global-таблицю, та проєктуйте резервування через умовний анонс BGP (non-exist-map) й умовну інʼєкцію (inject-map).',
      overview:
        'Сучасні сегментовані кампуси та мультитенантні межі WAN використовують VRF-Lite для ізоляції Corp, OT, Guest і Shared-Services без розгортання повного MPLS-ядра — але витік окремих підмереж DNS/AD/резервного копіювання крізь статичні `ip route vrf ... global` породжує крихкі асиметричні петлі маршрутизації. Застосування BGP VRF `route-target import/export` із `import map`/`export map` чисто обмінює маршрути між VRF усередині одного шасі, тоді як умовний анонс BGP (`advertise-map` + `non-exist-map`) та умовна інʼєкція (`bgp inject-map`) автоматизують резервне оголошення й точне керування трафіком.',
      keyConcepts: [
        {
          term: 'Витік між VRF-Lite за BGP Route-Target (`rd` + `route-target` + `import/export map`)',
          detail:
            'У межах одного маршрутизатора IOS-XE (`Catalyst 9500` або `C8300` без MPLS!) визначення `rd` + `route-target export/import` у `vrf definition` дозволяє `router bgp` чисто копіювати обрані VPNv4-марковані префікси між `vrf CORP` і `vrf SHARED` у RIB площини керування — а `import map` та `export map` суворо пропускають ЛИШЕ потрібні спільні `/24` чи `/32` замість злиття цілих VRF!'
        },
        {
          term: 'Чому витік BGP RT перевершує статичні обходи `ip route vrf A ... global`',
          detail:
            'Статичний між-VRF витік потребує ручних дзеркальних записів на кожному пристрої, не відстежує динамічний стан інтерфейсу без окремих трекерів і ламається при перекритті IP. Витік через BGP RT динамічно відстежує життєздатність вихідного інтерфейсу/BGP і застосовує жорсткі межі `route-map` в обох напрямках (памʼятайте: **обидва** VRF потребують зворотної видимості!).'
        },
        {
          term: 'Умовний анонс BGP (`advertise-map` + `non-exist-map` / `exist-map`)',
          detail:
            '`neighbor <backup-isp> advertise-map RM_ADV_PREFIX non-exist-map RM_TRACK_PRIMARY` приховує `RM_ADV_PREFIX` від `<backup-isp>` **доти, доки** маршрут, описаний у `RM_TRACK_PRIMARY`, присутній у локальній **BGP RIB**! Щойно основний ISP відкликає цей відстежуваний маршрут, BGP автоматично починає анонсувати резервний префікс (або навпаки для `exist-map`).'
        },
        {
          term: 'Критична пастка `non-exist-map`: ТІЛЬКИ BGP Loc-RIB (НЕ IGP RIB!)',
          detail:
            '`non-exist-map` перевіряє префікси суворо всередині **таблиці BGP** (`show bgp`), а НЕ статичні маршрути чи лише OSPF/EIGRP, якщо їх не редистрибувано/введено в BGP! Крім того, `RM_TRACK_PRIMARY` має вказувати на **точний** префікс у `ip prefix-list` (без широких діапазонів `le`/`ge` — тримайте контрольний префікс точним!).'
        },
        {
          term: 'Умовна інʼєкція маршрутів BGP (`bgp inject-map ... exist-map [copy-attributes]`)',
          detail:
            'Коли від апстрім-роутера приходить лише агрегат `/22`, але потрібно оголосити всередину чи одному ISP точніший `/24` ЛИШЕ поки певна умова/батьківський шлях присутні в BGP, `bgp inject-map RM_INJECT exist-map RM_EXIST` динамічно синтезує `/24` усередині BGP без зайвих статичних `Null0`.'
        }
      ],
      architectureDetails: [
        'Архітектура: використовуйте BGP `route-target` + `import map` / `export map` для локального обміну спільних сервісів між VRF-Lite (завжди перевіряючи, чи політика безпеки не вимагає проходу через NGFW — BGP-витік оминає фаєрвол!); застосовуйте `advertise-map ... non-exist-map` для керованого виведення префіксів на резервного провайдера.',
        'Пояснення для співбесіди: коли запитують, чому `neighbor ... advertise-map ADV non-exist-map TRACK` постійно анонсує маршрут резервному ISP, хоча основний OSPF/статичний default працює справно, розкрийте пастку #1: `non-exist-map` перевіряє ЛИШЕ **таблицю BGP** (`Loc-RIB`), а не таблицю маршрутизації IP! Якщо контрольний префікс існує тільки в OSPF чи статиці й не введений у BGP, BGP вважає його відсутнім і постійно тримає резервний анонс відкритим.',
        'Передумови та обмеження платформи: перед витоком маршрутів між VRF на Catalyst 9300/9500 (`UADP`) перевірте підтримку `address-family ipv4` + `rd` + `route-target` у `vrf definition` за ліцензією (`Network Advantage`) та памʼятайте, що прямий обмін між VRF оминає зовнішні stateful-фаєрволи — ніколи не зливайте `GUEST` напряму в `CORP` без інлайн-NGFW! Для `non-exist-map` / `inject-map` зважайте, що сканер BGP (`60s` типово або подієво залежно від релізу) реагує повільніше (`~5–60s`), ніж заздалегідь анонсовані `LOCAL_PREF` + `AS-Path prepend`.',
        'Попередження про операційний ризик: прописування `route-target import 65100:100` у `vrf CORP` **без** `import map` затягує КОЖЕН префікс, експортований із `65100:100`, до `vrf CORP` — потенційно відкриваючи службові підмережі керування або викликаючи колізії перекритих IP між тенантами.',
        'Детермінований відкат: збережіть базові `show bgp vpnv4 unicast all` та `show ip route vrf <vrf>` перед налаштуванням витоку. Миттєво приберіть помилково злиті префікси, видаливши рядок `route-target import` / `import map` у `vrf definition`; умовний анонс чисто знімається командою `no neighbor ... advertise-map ...`.'
      ],
      cliTitles: [
        'Між-VRF-Lite витік за BGP Route-Target та умовний анонс в IOS-XE',
        'Перевірка витоку VRF-Lite і стану умовного анонсу зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show ip route vrf CORP 10.200.50.0` доводить, що підмережа `SHARED_SVC` `10.200.50.0/24` чисто потрапила у `vrf CORP` через BGP Route-Target `65100:50` (`import map RM_IMP_FROM_SHARED`), тоді як `Condition-map RM_WATCH_PRIMARY` показує `status: Withdraw`, підтверджуючи придушення `203.0.113.0/24` на резервному ISP, доки `198.51.100.0/24` існує в таблиці BGP.',
      comparisonTable: {
        title: 'Порівняння технік витоку VRF та умовного BGP',
        headers: ['Техніка', 'Механізм', 'Ключова вимога', 'Основне застосування / Застереження'],
        rows: [
          ['BGP RT + `import map` (VRF-Lite)', 'Локальний VPNv4 імпорт/експорт у BGP', '`rd`, `route-target`, двобічний `import map`', 'Чистий локальний доступ до спільних сервісів (оминає FW!)'],
          ['Статичний `ip route vrf ... global`', 'Міжтабличний статичний рекурсивний запис', 'Ручне дзеркало у зворотній таблиці', 'Крихкий; бракує динамічного відстеження стану'],
          ['`advertise-map` + `non-exist-map`', 'Приховує резерв, поки маяк активний', 'Маяк ПОВИНЕН бути в BGP Loc-RIB', 'Резервування WAN active/cold-standby (`5–60s` цикл)'],
          ['`bgp inject-map` + `exist-map`', 'Синтезує `/24` поверх агрегату `/22`', '`inject-map` задає `ip address` + `route-source`', 'Точкове вхідне керування `/24`, поки існує батьківський']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`vrf CORP` успішно імпортує `10.200.50.0/24` із `vrf SHARED_SVC` (`show ip route vrf CORP` бачить маршрут), але пінг із хостів `CORP` на `10.200.50.10` не проходить',
          causes: [
            'Витік налаштовано однобічно — у `vrf SHARED_SVC` забули додати `route-target import 65100:10` (`import map RM_IMP_FROM_CORP`), тож `SHARED_SVC` не має зворотного маршруту до `CORP`!'
          ],
          resolution: [
            'Перевірте `show ip route vrf SHARED_SVC <corp-client-ip>` для підтвердження зворотної досяжності.',
            'Додайте симетричні `route-target export/import` + `import map` у `vrf SHARED_SVC` (або перевірте політику інлайн-фаєрвола, якщо повернення йде через нього).'
          ]
        },
        {
          symptom:
            '`neighbor 192.0.2.5 advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY` постійно тримає `status: Advertise`, хоча основний `198.51.100.0/24` доступний через OSPF',
          causes: [
            '`198.51.100.0/24` присутній лише в OSPF/статичній RIB — його немає в **BGP Loc-RIB** — тому `non-exist-map` бачить його як відсутній (`non-existent`), АБО `prefix-list` контрольної карти використовує неточний діапазон.'
          ],
          resolution: [
            'Перевірте через `show bgp vrf CORP ipv4 unicast 198.51.100.0/24`, що маршрут наявний саме у BGP із точною довжиною маски, заданою в `PL_PRIMARY_WATCH`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому імпорт `SHARED_SVC` (`10.200.50.0/24`) до `vrf CORP` через `route-target import` залишає звʼязок `CORP -> SHARED_SVC` неробочим, доки `SHARED_SVC` також не імпортує `CORP`?',
          a: 'Витік за BGP Route-Target копіює лише досяжність призначення до FIB цього VRF; він не виконує NAT вихідних адрес і не створює зворотних станів! Доки `vrf SHARED_SVC` також не імпортує підмережу користувачів `CORP` через `route-target import` + `import map` (або не спрямує трафік до спільного фаєрвола), пакети відповіді не знайдуть маршруту повернення й відкинуться.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому головний архітектор спершу має запитати «Чи має цей між-VRF обмін відбуватися в BGP RIB Catalyst 9500, чи проходити крізь NGFW?» перед додаванням `import map`?',
          a: 'Витік через BGP Route-Target пересилає трафік безпосередньо в кремнії ASIC на лінійній швидкості, повністю оминаючи stateful-інспекцію фаєрвола, IPS та журнали Zero-Trust. Дозволяйте локальний витік виключно для узгодженої спільної інфраструктури, де обхід фаєрвола є прийнятним за політикою безпеки.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка помилка трапляється найчастіше під час налаштування умовного анонсу BGP (`non-exist-map`) і як перевірити, чи префікс зараз придушений, чи вже анонсується?',
          a: '`non-exist-map` перевіряє **виключно** BGP Loc-RIB (а не OSPF/EIGRP/статичну RIB!) і вимагає точного збігу префікса. Поточний стан перевіряйте командою `show bgp ipv4 unicast neighbors <ip> | include Condition`: `status: Withdraw` означає, що основний маяк присутній і резервний префікс надійно прихований; `status: Advertise` означає, що маяк зник і резервний анонс увімкнувся.',
          difficulty: 'Principal'
        },
        {
          q: 'У якому сценарії ви оберете `bgp inject-map ... exist-map` замість простого додавання статичного `ip route 203.0.113.0 255.255.255.0 Null0` і команди `network`?',
          a: '`bgp inject-map` динамічно генерує точніший `/24` у BGP **тільки** поки його покриваючий агрегат і батьківське джерело маршруту лишаються здоровими в BGP (`exist-map`), автоматично відкликаючи `/24` при збої апстріму до цього блоку — тоді як статичний `Null0` + `network` продовжить безумовно оголошувати `/24` навіть при падінні транзиту до цієї підмережі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Обмін спільних сервісів між VRF-Lite та тестування перемикання `non-exist-map`',
        objectives: [
          'Налаштувати симетричний витік за BGP RT між `CORP` і `SHARED_SVC` із вузькими фільтрами `import map`.',
          'Перевірити перехід `status: Withdraw -> Advertise` в `advertise-map ... non-exist-map`.'
        ],
        steps: [
          'Створіть `vrf CORP` і `vrf SHARED_SVC` з різними `rd`/`route-target` та `import map`, пропускаючи ЛИШЕ `10.200.50.0/24` і `10.10.0.0/16`; переконайтеся у проходженні пінгу за повної ізоляції `10.99.0.0/16`.',
          'Привʼяжіть `advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY` до `BACKUP-ISP`, поки `198.51.100.0/24` надходить від `PRIMARY-ISP`; перевірте `status: Withdraw`.',
          'Зніміть `198.51.100.0/24` на `PRIMARY-ISP` і переконайтеся, що `BACKUP-ISP` отримує `203.0.113.0/24`, щойно активується `status: Advertise`.'
        ]
      }
    },
    {
      title: 'Wycieki między VRF-Lite przez BGP Import/Export Route-Targets, warunkowe ogłaszanie (advertise-map) i wstrzykiwanie',
      designBrief:
        'Przekazuj wybrane podsieci współdzielone między instancjami VRF-Lite przez BGP Route-Targets + import/export maps bez statycznych pętli przez tablicę globalną oraz projektuj przełączanie awaryjne przez warunkowe ogłaszanie BGP (non-exist-map) i warunkowe wstrzykiwanie (inject-map).',
      overview:
        'Nowoczesne segmentowane kampusy i wielodostępne brzegi WAN polegają na VRF-Lite do izolowania Corp, OT, Guest i Shared-Services bez pełnego rdzenia MPLS — lecz ręczne wyciekanie podsieci DNS/AD/backupów przez statyczne `ip route vrf ... global` tworzy kruche asymetryczne pętle routingu. Zastosowanie BGP VRF `route-target import/export` z `import map`/`export map` czysto przenosi wybrane trasy wewnątrz jednej obudowy, a warunkowe ogłaszanie BGP (`advertise-map` + `non-exist-map`) oraz warunkowe wstrzykiwanie (`bgp inject-map`) automatyzują ogłaszanie zapasowe i precyzyjną inżynierię ruchu.',
      keyConcepts: [
        {
          term: 'Wyciek między VRF-Lite przez BGP Route-Target (`rd` + `route-target` + `import/export map`)',
          detail:
            'Wewnątrz jednego routera IOS-XE (`Catalyst 9500` lub `C8300` bez MPLS!) zdefiniowanie `rd` + `route-target export/import` w `vrf definition` pozwala `router bgp` czysto kopiować wybrane prefiksy VPNv4 między `vrf CORP` a `vrf SHARED` w RIB płaszczyzny sterowania — podczas gdy `import map` i `export map` przepuszczają WYŁĄCZNIE autoryzowane `/24` lub `/32` zamiast mieszania całych VRF!'
        },
        {
          term: 'Dlaczego wyciek BGP RT przewyższa statyczne obejścia `ip route vrf A ... global`',
          detail:
            'Statyczny wyciek między VRF wymaga ręcznych lustrzanych wpisów na każdym urządzeniu, nie reaguje dynamicznie na zaniki interfejsów bez dodatkowych trackerów i zawodzi przy nakładających się adresach IP. Wyciek przez BGP RT dynamicznie śledzi stan źródłowego interfejsu/BGP i wymusza ścisłe granice `route-map` w obu kierunkach (pamiętaj: **oba** VRF wymagają widoczności powrotnej!).'
        },
        {
          term: 'Warunkowe ogłaszanie BGP (`advertise-map` + `non-exist-map` / `exist-map`)',
          detail:
            '`neighbor <backup-isp> advertise-map RM_ADV_PREFIX non-exist-map RM_TRACK_PRIMARY` tłumi `RM_ADV_PREFIX` w stronę `<backup-isp>` **tak długo, jak długo** trasa dopasowana w `RM_TRACK_PRIMARY` istnieje w lokalnej tablicy **BGP RIB**! W chwili wycofania tej śledzonej trasy przez głównego ISP, BGP automatycznie zaczyna ogłaszać prefiks zapasowy (lub odwrotnie przy `exist-map`).'
        },
        {
          term: 'Kluczowa pułapka `non-exist-map`: WYŁĄCZNIE BGP Loc-RIB (NIE IGP RIB!)',
          detail:
            '`non-exist-map` ocenia prefiksy ściśle wewnątrz **tablicy BGP** (`show bgp`), a NIE tras statycznych ani samego OSPF/EIGRP bez wprowadzenia ich do BGP! Co więcej, `RM_TRACK_PRIMARY` musi wskazywać **dokładny** prefiks przez `ip prefix-list` (bez luźnych zakresów `le`/`ge` — utrzymuj śledzony prefiks dokładnym!).'
        },
        {
          term: 'Warunkowe wstrzykiwanie tras BGP (`bgp inject-map ... exist-map [copy-attributes]`)',
          detail:
            'Gdy od nadrzędnego routera otrzymujesz tylko agregat `/22`, lecz musisz ogłosić do sieci wewnętrznej lub jednego ISP bardziej szczegółowy `/24` WYŁĄCZNIE pod warunkiem obecności trasy bazowej w BGP, `bgp inject-map RM_INJECT exist-map RM_EXIST` dynamicznie syntetyzuje `/24` w BGP bez zaśmiecania tablic statycznymi `Null0`.'
        }
      ],
      architectureDetails: [
        'Architektura: stosuj BGP `route-target` + `import map` / `export map` do wewnątrz-routerowego udostępniania usług współdzielonych w VRF-Lite (zawsze sprawdzając, czy polityka bezpieczeństwa nie wymaga przejścia przez NGFW — wyciek BGP omija zaporę!); używaj `advertise-map ... non-exist-map` do kontrolowanego przełączania ogłaszania na zapasowego ISP.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: zapytany, dlaczego `neighbor ... advertise-map ADV non-exist-map TRACK` stale ogłasza trasę do zapasowego ISP mimo sprawnego łącza OSPF lub statycznego defaultu, wskaż pułapkę #1: `non-exist-map` sprawdza TYLKO **tablicę BGP** (`Loc-RIB`), a nie tablicę routingu IP! Jeśli śledzony prefiks istnieje wyłącznie w OSPF albo jako trasa statyczna bez wejścia do BGP, BGP uznaje go za nieobecny i cały czas wysyła ogłoszenie zapasowe.',
        'Warunki wstępne i ograniczenia platformy: przed wyciekiem tras między VRF na Catalyst 9300/9500 (`UADP`) sprawdź wsparcie `address-family ipv4` + `rd` + `route-target` w `vrf definition` w swojej licencji (`Network Advantage`) i pamiętaj, że lokalny wyciek między VRF omija zewnętrzne firewalle stanowe — nigdy nie łącz `GUEST` bezpośrednio z `CORP` bez zapory inline! Przy `non-exist-map` / `inject-map` pamiętaj, że cykl skanera BGP (`60s` domyślnie lub zdarzeniowo zależnie od wersji) przełącza wolniej (`~5–60s`) niż stale ogłaszane trasy ze sterowaniem `LOCAL_PREF` + `AS-Path prepend`.',
        'Ostrzeżenie o ryzyku operacyjnym: dodanie `route-target import 65100:100` w `vrf CORP` **bez** `import map` wciąga KAŻDY prefiks eksportowany przez `65100:100` do `vrf CORP` — potencjalnie odsłaniając podsieci zarządzania lub powodując konflikty nakładającej się adresacji.',
        'Deterministyczny rollback: zapisz przed zmianą `show bgp vpnv4 unicast all` oraz `show ip route vrf <vrf>`. Natychmiast cofnij niechciany wyciek, usuwając wpis `route-target import` / `import map` w `vrf definition`; warunkowe ogłaszanie czysto wyłączysz poleceniem `no neighbor ... advertise-map ...`.'
      ],
      cliTitles: [
        'Wyciek VRF-Lite przez BGP Route-Target oraz warunkowe ogłaszanie w IOS-XE',
        'Inspekcja wycieku VRF-Lite i stanu warunkowego ogłaszania z symulowanym wynikiem'
      ],
      expected:
        'Simulated evidence: `show ip route vrf CORP 10.200.50.0` potwierdza, że podsieć `SHARED_SVC` `10.200.50.0/24` przedostała się do `vrf CORP` przez BGP Route-Target `65100:50` (`import map RM_IMP_FROM_SHARED`), podczas gdy `Condition-map RM_WATCH_PRIMARY` zgłasza `status: Withdraw`, dowodząc tłumienia `203.0.113.0/24` na zapasowym ISP tak długo, jak `198.51.100.0/24` istnieje w tablicy BGP.',
      comparisonTable: {
        title: 'Porównanie technik wycieku VRF i warunkowego BGP',
        headers: ['Technika', 'Mechanizm', 'Kluczowy wymóg', 'Główne zastosowanie / Zastrzeżenie'],
        rows: [
          ['BGP RT + `import map` (VRF-Lite)', 'Lokalny import/eksport VPNv4 w BGP', '`rd`, `route-target`, dwukierunkowy `import map`', 'Czyste usługi współdzielone (omija FW!)'],
          ['Statyczne `ip route vrf ... global`', 'Międzytablicowy statyczny wskaźnik rekurencyjny', 'Ręczne lustro w tablicy powrotnej', 'Kruche; brak dynamicznego śledzenia żywotności'],
          ['`advertise-map` + `non-exist-map`', 'Tłumi trasę zapasową przy aktywnym beaconie', 'Śledzony beacon MUSI być w BGP Loc-RIB', 'Przełączanie WAN active/cold-standby (`5–60s`)'],
          ['`bgp inject-map` + `exist-map`', 'Syntetyzuje `/24` z agregatu `/22`', '`inject-map` ustawia `ip address` + `route-source`', 'Granularne sterowanie `/24` przy aktywnej trasie bazowej']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`vrf CORP` poprawnie importuje `10.200.50.0/24` z `vrf SHARED_SVC` (`show ip route vrf CORP` wyświetla trasę), lecz pingi z hostów `CORP` do `10.200.50.10` cicho giną',
          causes: [
            'Wyciek skonfigurowano jednostronnie — w `vrf SHARED_SVC` zabrakło `route-target import 65100:10` (`import map RM_IMP_FROM_CORP`), więc `SHARED_SVC` nie ma trasy powrotnej do `CORP`!'
          ],
          resolution: [
            'Sprawdź `show ip route vrf SHARED_SVC <corp-client-ip>`, aby zweryfikować osiągalność powrotną.',
            'Dodaj symetryczne `route-target export/import` + `import map` w `vrf SHARED_SVC` (albo sprawdź reguły firewalla inline, jeśli ruch wraca przez zaporę).'
          ]
        },
        {
          symptom:
            '`neighbor 192.0.2.5 advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY` stale wykazuje `status: Advertise`, mimo że główny `198.51.100.0/24` działa przez OSPF',
          causes: [
            '`198.51.100.0/24` widnieje wyłącznie w RIB OSPF/statycznym — nie w **BGP Loc-RIB** — przez co `non-exist-map` traktuje go jako brakujący (`non-existent`), ALBO lista prefiksów używa zakresu zamiast dokładnej maski.'
          ],
          resolution: [
            'Zweryfikuj przez `show bgp vrf CORP ipv4 unicast 198.51.100.0/24`, że trasa figuruje jako aktywny wpis BGP dokładnie o masce wskazanej w `PL_PRIMARY_WATCH`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zaimportowanie `SHARED_SVC` (`10.200.50.0/24`) do `vrf CORP` przez `route-target import` nadal zostawia połączenie `CORP -> SHARED_SVC` zerwane, dopóki `SHARED_SVC` również nie zaimportuje `CORP`?',
          a: 'Wyciek BGP Route-Target przenosi wyłącznie osiągalność docelową do FIB danego VRF; nie wykonuje translacji źródeł NAT ani nie wstrzykuje stanu zwrotnego! Dopóki `vrf SHARED_SVC` nie zaimportuje podsieci użytkowników `CORP` przez `route-target import` + `import map` (albo nie odeśle ruchu przez wspólny firewall), pakiety zwrotne nie znajdą trasy powrotnej i zostaną odrzucone.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego główny architekt musi najpierw zapytać „Czy ten wyciek VRF powinien zajść w BGP RIB Catalyst 9500, czy przejść przez NGFW?” przed wpisaniem `import map`?',
          a: 'Wyciek przez BGP Route-Target przekazuje ruch bezpośrednio w krzemie ASIC z prędkością linii, całkowicie omijając stanową inspekcję firewalla, IPS i logowanie Zero-Trust. Stosuj lokalny wyciek wyłącznie dla niskiego ryzyka usług współdzielonych, gdzie obejście zapory jest świadomie dopuszczone przez politykę bezpieczeństwa.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest błąd #1 przy konfiguracji warunkowego ogłaszania BGP (`non-exist-map`) i jak zweryfikować, czy `RM_ADV` jest aktualnie tłumione czy aktywne?',
          a: '`non-exist-map` sprawdza **wyłącznie** BGP Loc-RIB (nie RIB OSPF/EIGRP/statyczny!) i wymaga dokładnego dopasowania prefiksu. Bieżący stan sprawdzasz poleceniem `show bgp ipv4 unicast neighbors <ip> | include Condition`: `status: Withdraw` oznacza obecność głównego beaconu i bezpieczne tłumienie zapasu; `status: Advertise` oznacza zniknięcie beaconu i aktywne ogłaszanie zapasowe.',
          difficulty: 'Principal'
        },
        {
          q: 'W jakim scenariuszu wybierzesz `bgp inject-map ... exist-map` zamiast prostego dodania statycznego `ip route 203.0.113.0 255.255.255.0 Null0` i wpisu `network`?',
          a: '`bgp inject-map` dynamicznie wstrzykuje bardziej szczegółowy `/24` do BGP **wyłącznie** wtedy, gdy jego nadrzędny agregat oraz źródło trasy bazowej pozostają zdrowe w BGP (`exist-map`), automatycznie wycofując `/24` po awarii wyjścia dla tego bloku — podczas gdy statyczny `Null0` + `network` ogłaszałby `/24` bezwarunkowo nawet po padzie tranzytu do tej podsieci.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Udostępnianie usług między VRF-Lite i test przełączania `non-exist-map`',
        objectives: [
          'Skonfigurować symetryczny wyciek BGP RT między `CORP` i `SHARED_SVC` z wąskimi filtrami `import map`.',
          'Potwierdzić przejście `status: Withdraw -> Advertise` dla `advertise-map ... non-exist-map`.'
        ],
        steps: [
          'Zbuduj `vrf CORP` oraz `vrf SHARED_SVC` z odrębnymi `rd`/`route-target` i `import map` wpuszczającymi TYLKO `10.200.50.0/24` i `10.10.0.0/16`; potwierdź ping przy zachowanej izolacji `10.99.0.0/16`.',
          'Podepnij `advertise-map RM_ADV_TO_BACKUP non-exist-map RM_WATCH_PRIMARY` do `BACKUP-ISP`, gdy `198.51.100.0/24` napływa z `PRIMARY-ISP`; sprawdź `status: Withdraw`.',
          'Wycofaj `198.51.100.0/24` z `PRIMARY-ISP` i potwierdź, że `BACKUP-ISP` otrzymuje `203.0.113.0/24` po zmianie na `status: Advertise`.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. rt-bgp-triage-missing-routes
  // =========================================================================
  regTopic(
    'cisco',
    'rt-bgp-triage-missing-routes',
    {
      title: 'Системний тріаж BGP: Received проти Accepted проти Installed, недосяжний Next-Hop, RIB-Failure та RPKI Invalid',
      designBrief:
        'Виконуйте детермінований 4-етапний конвеєр діагностики зниклих маршрутів BGP від проводу/Adj-RIB-In крізь вхідні політики/RPKI/петлі AS, допуск best-path/NHT та RIB-Failure (включно з пасткою bgp suppress-inactive) аж до апаратних таблиць CEF/FED ASIC.',
      overview:
        'Коли команда сервісів повідомляє «Сесія BGP у стані Established, але підмережі `198.51.100.0/24` немає в таблиці маршрутизації», хаотичні дії (`clear ip bgp *`) одночасно спричиняють зайві простої та знищують діагностичні сліди. Старші інженери IOS-XE послідовно перевіряють чотири чіткі контрольні точки: (1) Чи сусід узагалі надіслав префікс (`Adj-RIB-In`)? (2) Чи не відсіяла його вхідна політика, петля AS або RPKI? (3) Чи не програв він best-path або чи не має `(inaccessible)` next-hop? (4) Чи маршрут із нижчою AD (Static/OSPF) не спричинив `r` (`RIB-failure`) — і чи не приховує `bgp suppress-inactive` цей маршрут від нижчих сусідів?',
      keyConcepts: [
        {
          term: 'Етап 1 (Провід і `Adj-RIB-In`): чи взагалі пір надіслав префікс?',
          detail:
            'Перегляньте `show bgp ipv4 unicast neighbors <peer> received-routes` (якщо є `soft-reconfiguration inbound` або дані BMP-колектора) чи запустіть вузько відфільтрований `debug ip bgp updates <acl>` + `clear ip bgp <peer> soft in` для єдиного префікса. Якщо в `advertised-routes` відправника його немає, шукайте проблему у вихідному `route-map` **відправника**, спільнотах `no-export`/`no-advertise` або split-horizon iBGP!'
        },
        {
          term: 'Етап 2 (Ворота вхідного прийому): заборона політики, петля AS, RPKI `Invalid` і Dampening',
          detail:
            'Якщо префікс прийшов по каналу, але відсутній у `show bgp <prefix>`, IOS-XE відкинула його під час вхідного розбору з однієї з чотирьох причин: (а) відхилено вхідним `prefix-list`/`route-map`; (б) власний ASN присутній в `AS_PATH` (`AS-PATH contains our own AS`); (в) збіг петлі RR `ORIGINATOR_ID` / `CLUSTER_LIST`; або (г) відсутній обовʼязковий транзитивний атрибут / пошкоджений шлях.'
        },
        {
          term: 'Етап 3 (Допуск у таблиці BGP): Next-Hop `(inaccessible)` та прапорець RPKI `I`',
          detail:
            'Якщо `show bgp <prefix>` показує запис **без `>` (best)** або **`*` (valid)**, перевірте рядок безпосередньо під `AS_PATH`: `(inaccessible)` означає, що Next-Hop Tracking не зміг розвʼязати IP BGP `NEXT_HOP` у глобальній або VRF RIB (виправте IGP чи `next-hop-self`!); `I` (`Invalid`) означає відхилення RPKI ROV (виключено з best-path без `allow-invalid`); `d` (`dampened`) — придушено RFD.'
        },
        {
          term: 'Етап 4 (RIB та апаратна FIB): `r` (`RIB-Failure`) і пастка `bgp suppress-inactive`',
          detail:
            'Статус `r` (`RIB-failure`) у `show bgp` означає, що BGP визнав маршрут дійсним і найкращим (`*r>`), спробував вставити його в `show ip route` і не зміг — у 99% випадків через те, що маршрут із **нижчою Administrative Distance** (Static AD `1`, OSPF AD `110`, EIGRP AD `90`) вже займає `show ip route` (`110 < iBGP 200`). КРИТИЧНА ПАСТКА: типово IOS-XE УСЕ ОДНО анонсує `r`-маршрути іншим пірам BGP — ОКРІМ випадку, коли ввімкнено `bgp suppress-inactive`, який блокує анонс БУДЬ-ЯКОГО маршруту з прапорцем `r`!'
        },
        {
          term: 'Етап 5 (Узгодженість ПЗ з апаратурою): `show ip cef` проти `FED`/`QFP`',
          detail:
            'Якщо `show ip route` чисто показує запис BGP, але трафік усе одно зникає, виконайте `show ip cef <prefix> detail` та `show platform software fed switch active ip route <prefix> detail` (`C9500`) / `show platform hardware qfp active feature cef prefix` (`C8300/ASR1K`) плюс `show consistency-checker l3 ipv4`, щоб виявити розсинхронізацію RIB-to-ASIC.'
        }
      ],
      architectureDetails: [
        'Архітектура: дотримуйтеся 4-етапної діагностики згори донизу (`Adj-RIB-In -> прапорці Loc-RIB [*, >, I, d, r] -> Global/VRF RIB -> CEF/FED ASIC`) і тримайте увімкненими `bgp log-neighbor-changes` + pre-policy телеметрію BMP, щоб тихі відкидання були аудитованими без навантаження `soft-reconfiguration inbound` на повних таблицях.',
        'Пояснення для співбесіди: коли інженер бачить `r>` (`RIB-failure`) біля префікса в `show bgp`, спростуйте дві типові помилки: (1) `r` рідко є збоєм — зазвичай це означає, що OSPF (`AD 110`) або статичний маршрут (`AD 1`) переміг iBGP (`AD 200`) у RIB; (2) одразу перевірте точну причину через `show bgp ipv4 unicast rib-failure` (`Higher admin distance` проти `Hardware FIB full`), а також перевірте, чи не задано `bgp suppress-inactive`, адже `suppress-inactive` зупинить анонсування цього `r`-маршруту іншим сусідам!',
        'Передумови та обмеження платформи: перед запуском `debug ip bgp updates` на роутері з 950k DFZ **ЗАВЖДИ** привʼязуйте його до вузького `access-list` на один-єдиний `/24` префікс — необмежений `debug ip bgp updates` на повнотабличному пристрої перевантажить CPU IOSd і покладе живі сесії! На Catalyst 9300/9500 завжди перевіряйте `show bgp rib-failure` на ознаки `FIB full` / `TCAM resource` при масштабуванні понад `>32k–256k` маршрутів.',
        'Попередження про операційний ризик: ніколи не скидайте всі сесії (`clear ip bgp *`) під час пошуку зниклого маршруту; жорсткий скид кладе справні сесії й стирає докази того, чи стався збій на рівні `Adj-RIB-In`, `(inaccessible)`, `RPKI Invalid`, чи `RIB-failure`. Також не піднімайте сліпо AD OSPF вище 200, щоб «полагодити» `r` — усувайте перекриття статиків/редистрибуції чисто.',
        'Детермінований відкат: задокументуйте `show bgp <prefix>`, `show bgp rib-failure` і `show ip route <prefix>` до зміни політик або AD. Миттєво вимикайте тимчасові точкові дебаги (`undebug all`) і застосовуйте правки політик чисто через `clear ip bgp <peer> soft in` / `soft out`.'
      ],
      cliTitles: [
        'Системний 4-етапний сценарій команд тріажу BGP в IOS-XE',
        'Діагностика RIB-Failure (`r>`), недосяжного Next-Hop і змодельований вивід'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` чисто виявляє ОБИДВІ проблеми — Шлях #2 програв на Кроці 0 через `(inaccessible)` next-hop `198.18.0.2`, а Шлях #1 переміг (`RIB-failure(17)`), але не потрапив у RIB, що підтверджує `show bgp ipv4 unicast rib-failure` із причиною `Higher admin distance` (OSPF/Static перекрив iBGP AD `200`).',
      comparisonTable: {
        title: 'Сигнатури зникнення маршрутів BGP та точні виправлення',
        headers: ['Спостережувана ознака', 'Етап блокування BGP', 'Найімовірніша причина', 'Точна дія з виправлення'],
        rows: [
          ['Префікс повністю відсутній у `show bgp`', 'Етап 1/2 (Провід / Вхідна політика)', 'Відхилено `route-map`/AS-loop/RR `cluster-id` або не надіслано', 'Перевірте `advertised-routes` відправника, `no-export`, BMP або точковий `debug updates`'],
          ['Немає `*`; стоїть `(inaccessible)`', 'Етап 3 (Крок 0 ворота NHT)', 'IP BGP `NEXT_HOP` відсутній в IGP RIB', 'Увімкніть `next-hop-self` на ASBR або полагодьте транзит IGP'],
          ['Позначений `I` (RPKI Invalid)', 'Етап 3 (Валідація походження)', 'Origin ASN або маска порушують RIR ROA `maxLength`', 'Виправте RIR ROA (`maxLength`) або перевірте політику RPKI у `RM_IN`'],
          ['Позначений `r>` (`RIB-failure`)', 'Етап 4 (Інсталяція BGP-у-RIB)', 'Нижчий за AD статик/OSPF або переповнена апаратна FIB', 'Виконайте `show bgp rib-failure`; приберіть статичний дубль або звільніть TCAM'],
          ['`show ip route` справний, трафік падає', 'Етап 5 (RIB-to-FIB/ASIC)', 'Застаріла суміжність CEF або розʼїзд UADP/QFP', 'Перевірте `show ip cef ... detail` та `show consistency-checker l3 ipv4`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ядро показує `*r> 198.51.100.0/24` у `show bgp`, але нижчі eBGP/iBGP-піри припинили отримувати `198.51.100.0/24` від цього роутера ядра',
          causes: [
            'Під `router bgp` увімкнено `bgp suppress-inactive` — через що IOS-XE припиняє анонсувати будь-який префікс BGP зі статусом `r` (`RIB-failure`), який програв статику або OSPF у RIB.'
          ],
          resolution: [
            'Перевірте `show running-config | include suppress-inactive` та `show bgp rib-failure`.',
            'Видаліть застарілий дублюючий статичний або OSPF-маршрут (щоб BGP чисто став у RIB) АБО приберіть `bgp suppress-inactive`, якщо анонс неактивних у RIB шляхів є штатним.'
          ]
        },
        {
          symptom:
            'eBGP-сусід ISP підтверджує в `show bgp neighbors <us> advertised-routes` передачу `203.0.113.0/24`, але `show bgp 203.0.113.0/24` на нашому роутері видає `% Network not in table`',
          causes: [
            'Або наша вхідна `route-map` / `prefix-list` відкинула `203.0.113.0/24` (наприклад, `RPKI Invalid` deny або відсутній кінцевий `permit`), АБО `AS_PATH` містив наш власний ASN `65100` (відкидання петлі AS).'
          ],
          resolution: [
            'Виконайте точковий `access-list` + `debug ip bgp updates <acl> in` разом із `clear ip bgp <peer> soft in` (і одразу `undebug all`) або перевірте pre-policy у BMP, щоб побачити точну причину (`denied due to: AS-PATH` чи `denied due to policy`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть точну різницю між префіксом, якого взагалі немає в `show bgp`, префіксом із позначкою `(inaccessible)` та префіксом із позначкою `r>` (`RIB-failure`).',
          a: 'Повна відсутність означає, що сусід не надіслав префікс або його відсіяли вхідна політика / перевірка петлі AS / петлі RR ще до запису в `Loc-RIB`. Позначка `(inaccessible)` означає, що він потрапив у `Loc-RIB`, але NHT не знайшов `NEXT_HOP` у RIB, тому шлях не бере участі у виборі best-path (`>`). Позначка `r>` означає, що BGP прийняв префікс і обрав його найкращим (`>`), проте глобальна або VRF RIB відмовила у встановленні — зазвичай через нижчу AD статика/IGP чи переповнення апаратної FIB.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому увімкнення `bgp suppress-inactive` здатне перетворити нешкідливий `RIB-failure` (`r>`) на масштабний збій на багатьох нижчих вузлах?',
          a: 'За замовчуванням IOS-XE продовжує анонсувати найкращий шлях BGP зі статусом `r>` сусідам, навіть якщо OSPF або статик виграли локальну RIB. За увімкненого `bgp suppress-inactive` IOS-XE забороняє анонсувати будь-який маршрут BGP, який фактично не інстальований в IP RIB — тому єдиний дублюючий `/24` статик або OSPF-маршрут на центральному хабі тихо блокує поширення префікса на всіх підлеглих BGP-пірів!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер НІКОЛИ не повинен запускати невідфільтрований `debug ip bgp updates` під час інциденту зі зниклим маршрутом на повнотабличному інтернет-роутері?',
          a: 'Логування кожного UPDATE крізь ~950 000 IPv4 та ~210 000 IPv6 маршрутів миттєво забиває CPU IOSd і буфери консолі/журналів, спричиняючи голодування keepalive BGP та падіння живих робочих сесій. Завжди привʼязуйте `debug ip bgp updates <acl> in` до одного вузького ACL хоста/префікса, виконуйте одне оновлення `soft in` та миттєво запускайте `undebug all`.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо `show bgp <prefix>` показує `*>`, `show ip route <prefix>` показує запис BGP через `Ten0/0/0`, а пакети до цього хоста все одно губляться в Catalyst 9500 — куди дивитися далі?',
          a: 'Програмна RIB (`IOSd`) справна, тому перевіряйте CEF (`show ip cef <prefix> detail`) та апаратні таблиці кремнію (`show platform software fed switch active ip route <prefix> detail`, `show consistency-checker l3 ipv4` і `fwd-asic drops exceptions`), щоб виявити розсинхронізацію RIB-to-FED, застарілі суміжності `Null0` або зрізання ACL/uRPF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення та усунення всіх чотирьох класів зникнення маршрутів BGP',
        objectives: [
          'Побачити й виправити вхідне відкидання `AS-PATH` / `route-map`, недосяжний next-hop `(inaccessible)` та `r>` `RIB-failure`.',
          'Довести, як `bgp suppress-inactive` зупиняє поширення префіксів `r>` на нижчих сусідів.'
        ],
        steps: [
          'Надішліть `198.51.100.0/24` від `ISP-1` до `CORE-1`: спершу заблокуйте його вхідною `route-map` і перевірте точковим `debug ip bgp updates <acl> in` + `soft in` (і одразу `undebug all`).',
          'Зніміть `next-hop-self` на `CORE-1` у бік `CORE-2` та зафіксуйте `(inaccessible)` у `show bgp` на `CORE-2`; поверніть `next-hop-self`.',
          'Додайте перекриваючий статик `ip route 198.51.100.0 255.255.255.0 Null0` на `CORE-1`, підтвердьте `r>` + `show bgp rib-failure`, а потім увімкніть `bgp suppress-inactive`, зафіксувавши відкликання на `CORE-2`.'
        ]
      }
    },
    {
      title: 'Systematyczny triaż BGP: Received vs Accepted vs Installed, nieosiągalny Next-Hop, RIB-Failure i RPKI Invalid',
      designBrief:
        'Przeprowadzaj deterministyczny 4-etapowy potok triażu brakujących tras BGP od drutu/Adj-RIB-In przez polityki wejściowe/RPKI/pętle AS, kwalifikację best-path/NHT i RIB-Failure (wraz z pułapką bgp suppress-inactive) aż po sprzętowe tablice CEF/FED ASIC.',
      overview:
        'Gdy zespół aplikacji zgłasza „Sesja BGP jest Established, a mimo to podsieci `198.51.100.0/24` brakuje w tablicy routingu”, chaotyczne próby (`clear ip bgp *`) zarówno wywołują niepotrzebne przerwy, jak i niszczą dowody diagnostyczne. Doświadczeni inżynierowie IOS-XE śledzą zaginione prefiksy BGP w czterech precyzyjnych punktach kontrolnych: (1) Czy peer w ogóle wysłał prefiks (`Adj-RIB-In`)? (2) Czy nie odrzuciła go polityka wejściowa, pętla AS lub RPKI? (3) Czy przegrał best-path albo ma `(inaccessible)` next-hop? (4) Czy trasa o niższym AD (Static/OSPF) nie wywołała `r` (`RIB-failure`) — i czy `bgp suppress-inactive` po cichu nie blokuje jej wysyłania w dół do sąsiadów?',
      keyConcepts: [
        {
          term: 'Etap 1 (Kabel i `Adj-RIB-In`): czy sąsiad w ogóle wysłał prefiks?',
          detail:
            'Sprawdź `show bgp ipv4 unicast neighbors <peer> received-routes` (przy włączonym `soft-reconfiguration inbound` lub w kolektorze BMP) albo uruchom ściśle filtrowany `debug ip bgp updates <acl>` + `clear ip bgp <peer> soft in` dla pojedynczego prefiksu. Jeśli brakuje go w `advertised-routes` nadawcy, diagnozuj wyjściową `route-map` **nadawcy**, społeczności `no-export`/`no-advertise` lub split-horizon iBGP!'
        },
        {
          term: 'Etap 2 (Bramki akceptacji wejściowej): odrzucenie polityki, pętla AS, RPKI `Invalid` i Dampening',
          detail:
            'Jeśli prefiks dotarł kablem, lecz brakuje go w `show bgp <prefix>`, IOS-XE odrzucił go przy parsowaniu wejściowym z jednej z czterech przyczyn: (a) odrzucony przez wejściową `prefix-list`/`route-map`; (b) własny ASN obecny w `AS_PATH` (`AS-PATH contains our own AS`); (c) dopasowanie pętli RR `ORIGINATOR_ID` / `CLUSTER_LIST`; lub (d) brak obowiązkowego atrybutu przechodniego / uszkodzona ścieżka.'
        },
        {
          term: 'Etap 3 (Kwalifikacja w tablicy BGP): Next-Hop `(inaccessible)` i flaga RPKI `I`',
          detail:
            'Jeśli `show bgp <prefix>` pokazuje wpis **bez `>` (best)** ani **`*` (valid)**, sprawdź linię pod `AS_PATH`: `(inaccessible)` oznacza, że Next-Hop Tracking nie potrafi rozwiązać adresu IP BGP `NEXT_HOP` w globalnej lub VRF RIB (napraw IGP lub `next-hop-self`!); `I` (`Invalid`) oznacza unieważnienie przez RPKI ROV (wykluczenie z best-path bez `allow-invalid`); `d` (`dampened`) — wyciszenie przez RFD.'
        },
        {
          term: 'Etap 4 (RIB i sprzętowy FIB): `r` (`RIB-Failure`) i pułapka `bgp suppress-inactive`',
          detail:
            'Kod statusu `r` (`RIB-failure`) w `show bgp` oznacza, że BGP wybrał trasę jako ważną i najlepszą (`*r>`), próbował ją wstawić do `show ip route` i nie zdołał — w 99% przypadków dlatego, że trasa o **niższej Administrative Distance** (Static AD `1`, OSPF AD `110`, EIGRP AD `90`) już zajmuje `show ip route` (`110 < iBGP 200`). KRYTYCZNA PUŁAPKA: domyślnie IOS-XE NADAL ogłasza trasy `r` do peerów BGP — CHYBA ŻE włączono `bgp suppress-inactive`, który wstrzymuje ogłaszanie KAŻDEJ trasy z flagą `r`!'
        },
        {
          term: 'Etap 5 (Spójność sterowania ze sprzętem): `show ip cef` vs `FED`/`QFP`',
          detail:
            'Jeśli `show ip route` prawidłowo wyświetla wpis BGP, lecz pakiety nadal giną, uruchom `show ip cef <prefix> detail` oraz `show platform software fed switch active ip route <prefix> detail` (`C9500`) / `show platform hardware qfp active feature cef prefix` (`C8300/ASR1K`) plus `show consistency-checker l3 ipv4`, aby wykryć rozjazd RIB-do-ASIC.'
        }
      ],
      architectureDetails: [
        'Architektura: stosuj 4-etapowy przepływ weryfikacji BGP z góry w dół (`Adj-RIB-In -> flagi Loc-RIB [*, >, I, d, r] -> Global/VRF RIB -> CEF/FED ASIC`) i utrzymuj `bgp log-neighbor-changes` + telemetrię pre-policy BMP, aby ciche odrzucenia były rejestrowane bez obciążania pełnych tablic przez `soft-reconfiguration inbound`.',
        'Wyjaśnienie na rozmowę kwalifikacyjną: gdy inżynier widzi `r>` (`RIB-failure`) przy prefiksie w `show bgp`, rozwiej dwa częste mity: (1) `r` rzadko oznacza usterkę — zwykle znaczy po prostu, że OSPF (`AD 110`) lub trasa statyczna (`AD 1`) pokonały iBGP (`AD 200`) w tablicy RIB; (2) sprawdź natychmiast dokładną przyczynę przez `show bgp ipv4 unicast rib-failure` (`Higher admin distance` vs `Hardware FIB full`) i zweryfikuj, czy nie włączono `bgp suppress-inactive`, bo `suppress-inactive` blokuje dalsze rozgłaszanie tej trasy `r` do innych peerów!',
        'Warunki wstępne i ograniczenia platformy: przed uruchomieniem `debug ip bgp updates` na routerze z 950k DFZ **ZAWSZE** powiąż go z wąską listą `access-list` dopasowującą wyłącznie jeden `/24` — niefiltrowany `debug ip bgp updates` na routerze pełnotablicowym wysyci CPU IOSd i pozrywa żywe sesje! Na Catalyst 9300/9500 zawsze kontroluj `show bgp rib-failure` pod kątem `FIB full` / `TCAM resource` przy wzroście powyżej `>32k–256k` tras.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie resetuj wszystkich sesji (`clear ip bgp *`) podczas szukania zaginionej trasy; twardy reset zrywa zdrowe sesje i zaciera, czy problem tkwił w `Adj-RIB-In`, `(inaccessible)`, `RPKI Invalid` czy `RIB-failure`. Nigdy też nie podnoś ślepo AD OSPF powyżej 200, żeby „naprawić” `r` — usuń nakładanie się statyków/redystrybucji w czysty sposób.',
        'Deterministyczny rollback: udokumentuj `show bgp <prefix>`, `show bgp rib-failure` oraz `show ip route <prefix>` przed edycją polityk lub AD. Natychmiast wyłączaj celowane debugi (`undebug all`) i wdrażaj poprawki polityk łagodnie przez `clear ip bgp <peer> soft in` / `soft out`.'
      ],
      cliTitles: [
        'Systematyczny 4-etapowy zestaw poleceń triażu BGP w IOS-XE',
        'Diagnostyka RIB-Failure (`r>`), nieosiągalnego Next-Hop i symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show bgp ipv4 unicast 198.51.100.0/24` czysto ujawnia OBA błędy — Ścieżka #2 odpadła w Kroku 0 z powodu `(inaccessible)` next-hop `198.18.0.2`, podczas gdy Ścieżka #1 wygrała best (`RIB-failure(17)`), lecz nie weszła do RIB, co potwierdza `show bgp ipv4 unicast rib-failure` jako `Higher admin distance` (OSPF/Static wyprzedził iBGP AD `200`).',
      comparisonTable: {
        title: 'Sygnatury zaginionych tras BGP i jednoznaczne działania naprawcze',
        headers: ['Obserwowany objaw', 'Etap blokady BGP', 'Najbardziej prawdopodobna przyczyna', 'Właściwe działanie naprawcze'],
        rows: [
          ['Prefiksu brakuje całkowicie w `show bgp`', 'Etap 1/2 (Kabel / Polityka wejściowa)', 'Odrzucony przez `route-map`/AS-loop/RR `cluster-id` lub niewysłany', 'Sprawdź `advertised-routes` nadawcy, `no-export`, BMP lub wąski `debug updates`'],
          ['Brak `*`; widnieje `(inaccessible)`', 'Etap 3 (Krok 0 bramka NHT)', 'IP BGP `NEXT_HOP` nie istnieje w IGP RIB', 'Włącz `next-hop-self` na ASBR lub napraw osiągalność tranzytową IGP'],
          ['Oznaczony `I` (RPKI Invalid)', 'Etap 3 (Walidacja pochodzenia)', 'Origin ASN lub maska narusza RIR ROA `maxLength`', 'Popraw RIR ROA (`maxLength`) lub sprawdź politykę RPKI w `RM_IN`'],
          ['Oznaczony `r>` (`RIB-failure`)', 'Etap 4 (Instalacja BGP-do-RIB)', 'Niższy AD statyka/OSPF LUB przepełniony sprzętowy FIB', 'Uruchom `show bgp rib-failure`; usuń kolizję statyczną lub zwolnij TCAM'],
          ['`show ip route` poprawny, pakiety giną', 'Etap 5 (RIB-do-FIB/ASIC)', 'Nieaktualna przyległość CEF lub rozjazd UADP/QFP', 'Sprawdź `show ip cef ... detail` i `show consistency-checker l3 ipv4`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Router rdzenia pokazuje `*r> 198.51.100.0/24` w `show bgp`, ale podrzędni sąsiedzi eBGP/iBGP przestali otrzymywać `198.51.100.0/24` z tego rdzenia',
          causes: [
            'W `router bgp` skonfigurowano `bgp suppress-inactive` — przez co IOS-XE przestaje ogłaszać dowolny prefiks BGP oznaczony `r` (`RIB-failure`) z powodu trasy statycznej lub OSPF o niższym AD w RIB.'
          ],
          resolution: [
            'Sprawdź `show running-config | include suppress-inactive` oraz `show bgp rib-failure`.',
            'Usuń nakładającą się starą trasę statyczną lub OSPF (by BGP czysto zainstalował się w RIB) ALBO usuń `bgp suppress-inactive`, jeśli ogłaszanie tras nieaktywnych w RIB jest zamierzone.'
          ]
        },
        {
          symptom:
            'Sąsiad eBGP ISP potwierdza w `show bgp neighbors <us> advertised-routes` wysyłanie `203.0.113.0/24`, lecz `show bgp 203.0.113.0/24` na naszym routerze zwraca `% Network not in table`',
          causes: [
            'Albo nasza wejściowa `route-map` / `prefix-list` odrzuciła `203.0.113.0/24` (np. `RPKI Invalid` deny lub brak końcowego `permit`), ALBO `AS_PATH` zawierał nasz własny ASN `65100` (odrzucenie pętli AS).'
          ],
          resolution: [
            'Uruchom celowany `access-list` + `debug ip bgp updates <acl> in` z `clear ip bgp <peer> soft in` (i natychmiast `undebug all`) albo sprawdź rekord pre-policy w BMP, by odczytać dokładną przyczynę (`denied due to: AS-PATH` vs `denied due to policy`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przedstaw dokładną różnicę między prefiksem całkowicie nieobecnym w `show bgp`, prefiksem z opisem `(inaccessible)` oraz prefiksem oznaczonym `r>` (`RIB-failure`).',
          a: 'Całkowity brak oznacza, że sąsiad nie wysłał prefiksu albo odrzuciła go polityka wejściowa / kontrola pętli AS / pętli RR przed zapisem do `Loc-RIB`. Opis `(inaccessible)` oznacza, że trafił do `Loc-RIB`, lecz NHT nie rozwiązał `NEXT_HOP` w RIB, więc trasa nie staje do konkursu best-path (`>`). Flaga `r>` oznacza, że BGP zaakceptował ją i wybrał jako najlepszą (`>`), jednak globalna lub VRF RIB odmówiła instalacji — zazwyczaj przez trasę statyczną/IGP o niższym AD lub wyczerpanie sprzętowego FIB.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego włączenie `bgp suppress-inactive` potrafi zmienić nieszkodliwe `RIB-failure` (`r>`) w awarię obejmującą wiele podrzędnych lokalizacji?',
          a: 'Domyślnie IOS-XE wciąż rozgłasza najlepszą ścieżkę BGP oznaczoną `r>` do sąsiadów, nawet gdy OSPF albo trasa statyczna wygrały lokalną RIB. Z włączonym `bgp suppress-inactive` IOS-XE zabrania rozgłaszania każdej trasy BGP niezainstalowanej faktycznie w IP RIB — więc pojedynczy nakładający się `/24` statyczny czy wpis OSPF na centralnym hubie po cichu wstrzymuje ogłaszanie tego prefiksu wszystkim podrzędnym peerom BGP!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynierowi NIE WOLNO uruchamiać niefiltrowanego `debug ip bgp updates` podczas awarii brakującej trasy na pełnotablicowym routerze internetowym?',
          a: 'Logowanie każdego komunikatu UPDATE przy ~950 000 tras IPv4 i ~210 000 tras IPv6 wysyca CPU procesu IOSd i bufory konsoli/logów w kilka sekund, głodząc keepalive BGP i zrywając żywe sesje produkcyjne. Zawsze przypinaj `debug ip bgp updates <acl> in` do pojedynczej listy ACL dla jednego prefiksu, wywołuj jedno odświeżenie `soft in` i natychmiast wykonuj `undebug all`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli `show bgp <prefix>` wykazuje `*>`, `show ip route <prefix>` pokazuje wpis BGP przez `Ten0/0/0`, a pakiety do tego hosta nadal giną na Catalyst 9500 — gdzie sprawdzasz dalej?',
          a: 'Programowy RIB (`IOSd`) jest zdrowy, więc badaj CEF (`show ip cef <prefix> detail`) oraz sprzętowe tablice krzemowe (`show platform software fed switch active ip route <prefix> detail`, `show consistency-checker l3 ipv4` i `fwd-asic drops exceptions`), aby wyłapać desynchronizację RIB-do-FED, nieaktualne przyległości `Null0` lub odrzucenia ACL/uRPF.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie i usunięcie wszystkich czterech klas zaginionych tras BGP',
        objectives: [
          'Zaobserwować i naprawić wejściowe odrzucenie `AS-PATH` / `route-map`, nieosiągalny next-hop `(inaccessible)` oraz `r>` `RIB-failure`.',
          'Udowodnić, jak `bgp suppress-inactive` blokuje propagację prefiksów `r>` do sąsiadów poniżej.'
        ],
        steps: [
          'Wyślij `198.51.100.0/24` z `ISP-1` do `CORE-1`: najpierw zablokuj go wejściową `route-map` i zweryfikuj celowanym `debug ip bgp updates <acl> in` + `soft in` (natychmiast potem `undebug all`).',
          'Usuń `next-hop-self` na `CORE-1` w stronę `CORE-2` i zaobserwuj `(inaccessible)` w `show bgp` na `CORE-2`; przywróć `next-hop-self`.',
          'Dodaj nakładającą się trasę statyczną `ip route 198.51.100.0 255.255.255.0 Null0` na `CORE-1`, potwierdź `r>` + `show bgp rib-failure`, a następnie przełącz `bgp suppress-inactive`, obserwując wycofanie na `CORE-2`.'
        ]
      }
    }
  );
})();
