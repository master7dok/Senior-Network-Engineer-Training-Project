window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['fortinet'] = {
  tagline: 'FortiOS 7.4/7.6 SPU NP7 Offloading, Flow/Proxy-інспекція, SD-WAN ADVPN 2.0, FGCP HA та FortiManager',
  versionFocus: 'FortiOS 7.4 / 7.6 · NP7 SPU · ADVPN 2.0 · FortiManager 7.6 · FortiAnalyzer 7.6 (2026–2027)',
  categories: {
    'fortios-architecture-security': {
      name: 'Архітектура FortiOS 7.4/7.6, SPU та інспекція безпеки',
      summary: 'Апаратне розвантаження SPU/NP7 (Fastpath проти NPU та CPU), конвеєри Flow-based і Proxy-based інспекції, Deep SSL Inspection та ZTNA Access Proxy.'
    },
    'fortinet-sdwan-vpn': {
      name: 'SD-WAN, ADVPN 2.0 та IPsec / Віддалений доступ',
      summary: 'Fortinet Secure SD-WAN (зонди Performance SLA, правила SD-WAN), динамічні тунелі ADVPN 2.0 та критичний перехід FortiOS 7.6 із SSL-VPN на IPsec/ZTNA.'
    },
    'fortinet-ha-management-cli': {
      name: 'FGCP HA, FortiManager та CLI-діагностика',
      summary: 'Висока доступність FGCP (Active-Passive / Active-Active, Heartbeat, Session Pickup, Override, Split-Brain), ADOM-и FortiManager, FortiAnalyzer та бойові CLI-інструменти.'
    }
  },
  subcategories: {
    'spu-np7-packet-flow': {
      name: 'Апаратне розвантаження SPU / NP7 і потік пакетів',
      summary: 'ASIC-прискорений Fastpath проти CPU Slowpath, offload сесій на NP7 та усунення обходу розвантаження.'
    },
    'sdwan-advpn-2': {
      name: 'Secure SD-WAN та ADVPN 2.0',
      summary: 'Перевірки стану Performance SLA, правила Lowest Cost / Best Quality SD-WAN та динамічні прямі тунелі Spoke-to-Spoke.'
    },
    'ipsec-and-76-sslvpn-shift': {
      name: 'IPsec VPN та віддалений доступ (видалення SSL-VPN у FortiOS 7.6)',
      summary: 'Route-based IKEv2 Site-to-Site IPsec, Dial-up IPsec поверх TCP/443 та обов’язкова міграція від SSL-VPN tunnel mode у FortiOS 7.6.3+.'
    },
    'fgcp-ha-architecture': {
      name: 'Кластер високої доступності FGCP',
      summary: 'Порядок вибору Primary, session pickup, підводні камені override та захист від Split-Brain.'
    },
    'fortimanager-fortianalyzer-cli': {
      name: 'FortiManager, FortiAnalyzer та CLI-діагностика',
      summary: 'ADOM-и, Policy Packages, Install Preview, логування SOC у FortiAnalyzer та повний плейбук CLI-діагностики.'
    }
  },
  topics: {
    'fortios-spu-np7-offload': {
      title: 'Архітектура FortiOS 7.4/7.6 та апаратне розвантаження SPU/NP7',
      overview: 'Опануйте спеціалізовану ASIC-архітектуру Fortinet Security Processing Unit (SPU): як мережеві процесори (NP7/NP6XLite), контент-процесори (CP9) та чипи SoC4/SoC5 розділяють ініціалізацію сесії на CPU slow-path і пропускну здатність рівня лінії на NPU Fastpath, шифрування IPsec та апаратний traffic shaping.',
      keyConcepts: [
        { term: 'NP7 (Network Processor 7)', detail: 'Спеціалізована ASIC-мікросхема Fortinet у серіях F та G (понад 200+ Gbps на один NP7), що бере на себе L2/L3/L4 Fastpath, VXLAN/GRE, апаратний IPsec AES-GCM, DoS/CAPWAP offload та апаратний шейпінг.' },
        { term: 'CP9 (Content Processor 9)', detail: 'Співпроцесор для криптографії (TLS/SSL-рукостискання, Deep SSL Inspection) та прискорення зіставлення сигнатур IPS і Antivirus, знімаючи навантаження з основного CPU.' },
        { term: 'CPU Slow Path проти NPU Fast Path', detail: 'Перший пакет (SYN) потрапляє в ядро CPU для пошуку маршруту, перевірки політики, NAT і створення сесії. Якщо потік сумісний (`auto-asic-offload enable`), кортеж сесії програмується в NP7, а решта пакетів оминають CPU з субмікросекундною затримкою.' },
        { term: 'IPSengine проти демона WAD', detail: 'Flow-based інспекція обробляє потоки через спільну пам’ять `ipsengine` (допускаючи часткове прискорення NPU/CP9); Proxy-based інспекція термінує TCP у процесі `wad` простору користувача (унеможливлюючи NP7 Fastpath offload).' },
        { term: 'ISFW / Матриця Hardware Switch', detail: 'Internal Switch Fabric (ISF) з’єднує фізичні порти з процесорами NP7; некоректна прив’язка портів між різними NP або використання software switch створює зайві переходи через CPU.' }
      ],
      architectureDetails: [
        'Життєвий цикл пакета на FortiGate з NP7: 1) Вхідний PHY -> ISF -> NP7; 2) Сесія вже існує й розвантажена? Якщо ТАК -> NP7 виконує NAT/TTL/IPsec/Shaping -> Вихідний PHY (0% CPU); 3) Якщо НІ (нова сесія) -> NP7 піднімає перший пакет до ядра CPU -> Перевірка DoS/RPF -> Пошук маршруту (SD-WAN/FIB) -> Перевірка Firewall Policy -> Запис у таблицю сесій -> За відсутності проксі-профілів програмується offload в NP7 (прапорець `npu`).',
        'Типові причини повернення трафіку на CPU (без NPU-offload): профілі Proxy-based (`wad`), `set auto-asic-offload disable` у політиці або IPsec phase1, інтерфейси software switch / VLAN поверх software switch або активний снифер (`diagnose sniffer` тимчасово вимикає offload для відібраного трафіку!).',
        'Важливий нюанс діагностики: під час запуску `diagnose sniffer packet` або `diagnose debug flow` з активним NP7 offload ви можете бачити ЛИШЕ перші кілька пакетів (SYN/SYN-ACK), оскільки наступні розвантажені пакети не потрапляють до CPU — за потреби тимчасово встановіть `set auto-asic-offload disable` на тестовій політиці.'
      ],
      cliTitles: [
        'Перевірка стану розвантаження NP7 та вибіркове вимкнення offload для захвату'
      ],
      comparisonTable: {
        title: 'Шляхи обробки в FortiGate: NPU Fastpath проти Flow CPU/CP9 проти Proxy WAD',
        headers: ['Шлях обробки', 'Рушій', 'Можливості інспекції', 'Вплив на швидкість / затримку'],
        rows: [
          ['NPU Fastpath', 'ASIC NP7 / NP6XLite', 'Stateful L4, NAT, IPsec AES-GCM, VXLAN, DoS, Shaping', 'Швидкість лінії 100G+, затримка <10µs, 0% основного CPU'],
          ['Flow-Based UTM', 'CPU `ipsengine` + CP9', 'Однопрохідний IPS, Flow AV, App Control, Web Filter, TLS inspect', 'Висока пропускна здатність; TCP не розривається без буферизації'],
          ['Proxy-Based UTM', 'CPU демон `wad` + CP9', 'Повна термінація TCP, ICAP, DLP, глибоке переписування HTTP/SMTP, ZTNA', 'Максимальне навантаження CPU/RAM; без NP7 Fastpath offload']
        ]
      },
      troubleshooting: [
        {
          symptom: '`diagnose sniffer packet` фіксує лише TCP SYN і SYN-ACK, а далі замовкає, хоча трафік успішно передається.',
          causes: [
            'ASIC NP7 розвантажив встановлену сесію після рукостискання, оминувши ядро Linux, де працює `sniffer`.'
          ],
          resolution: [
            'Перевірте `diagnose sys session list` на прапорці `ofld-orig`/`ofld-reply`.',
            'Тимчасово задайте `set auto-asic-offload disable` на потрібній політиці (і не забудьте увімкнути назад!) або зніміть трафік через SPAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `diagnose sniffer packet` іноді припиняє показувати пакети одразу після 3-стороннього рукостискання TCP на FortiGate?',
          a: 'Початкові SYN і SYN-ACK обробляються ядром CPU (Slow Path), щоб FortiOS виконав маршрутизацію, зіставив політику та створив запис сесії. Щойно сесія встановилася — за умови відсутності proxy-інспекції — FortiOS програмує її в ASIC NP7 (`auto-asic-offload`). Усі наступні пакети йдуть апаратним Fastpath через NP7 і не потрапляють до ядра CPU, де знімає трафік `diagnose sniffer`.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка архітектурна різниця між процесорами NP7 та CP9 в апаратурі Fortinet SPU?',
          a: 'NP7 (Network Processor) стоїть безпосередньо в мережевій фабриці й прискорює Fastpath-форвардинг пакетів, NAT, VXLAN, захист від DoS, шейпінг і масове шифрування IPsec. CP9 (Content Processor) працює як співпроцесор на шині CPU, прискорюючи криптографічні операції SSL/TLS-рукостискання, Deep SSL Inspection та пошук сигнатур IPS/Antivirus.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння Slow Path і NP7/CP9 Offload у Flow та Proxy політиках',
        objectives: ['Простежити прапорці `npu` у `diagnose sys session list` для Flow- та Proxy-режимів.'],
        steps: [
          'Створіть дві тестові політики: Політика A (без UTM або Flow) та Політика B (Proxy-based Web Filter).',
          'Запустіть HTTP/HTTPS-передачу через обидві й порівняйте прапорці offload у `diagnose sys session list` та навантаження CPU через `get system performance status`.'
        ]
      }
    },
    'fortios-policy-inspection-ztna': {
      title: 'Політики безпеки, Flow проти Proxy інспекції, SSL та ZTNA',
      overview: 'Налаштовуйте політики NGFW у FortiOS 7.4/7.6, розмежовуйте режими інспекції Flow-Based і Proxy-Based (включно з обмеженнями моделей із 2GB RAM у 7.4/7.6), впроваджуйте Deep SSL Inspection проти Certificate Inspection та розгортайте Zero Trust Network Access (ZTNA) Access Proxy.',
      keyConcepts: [
        { term: 'Flow-Based проти Proxy-Based інспекції', detail: 'Flow-based (за замовчуванням) сканує потоки на льоту через `ipsengine` для максимальної швидкості й меншого споживання RAM; Proxy-based термінує TCP у `wad` для повної модифікації заголовків/контенту, ICAP та проксіювання ZTNA HTTP/TCP.' },
        { term: 'Обмеження Proxy на моделях 2GB у 7.4 / 7.6', detail: 'З 7.4.4 обмежено функції проксі на окремих моделях з пам’яттю до 2 ГБ. Перевірте винятки для конкретної версії, зокрема підтримку поштового проксі в 7.6.5. SSL VPN має окрему історію змін.' },
        { term: 'Certificate Inspection проти Deep Inspection', detail: 'Certificate Inspection перевіряє лише SNI у TLS ClientHello та CN/SAN сертифіката сервера без розшифрування; Deep Inspection працює як MitM Sub-CA для розшифрування TLS 1.3/1.2 і повної перевірки IPS/AV/DLP.' },
        { term: 'ZTNA Access Proxy', detail: 'Замінює широкий мережевий VPN на точкове реверс-проксіювання HTTPS/TCP (`vip` типу `access-proxy`), перевіряючи сертифікат пристрою клієнта та теги постави FortiClient EMS у кожній сесії.' }
      ],
      architectureDetails: [
        'У політиках FortiOS враховуйте перевірку **RPF (Reverse Path Forwarding)** (`strict` проти `feasible` — за замовчуванням `feasible` через `src-check`) у мультіхомінгових схемах SD-WAN/BGP, щоб асиметричний вхід не відкидався ще до перевірки політик.',
        'У Flow-based Deep SSL Inspection FortiOS розшифровує і повторно шифрує TLS через `ipsengine`, зберігаючи оригінальні номери послідовності TCP — якщо окремий застосунок падає через pinning чи ALPN/HTTP2, додайте його до `ssl-exempt`, а не вимикайте Deep Inspection глобально.',
        'Fortinet ZTNA тісно інтегрується з **FortiClient EMS**: EMS постійно передає телеметрію пристрою (патчі ОС, активний AV, домен, вразливості) у вигляді **ZTNA Security Tags** на FortiGate, який перевіряє тег + SAML-ідентичність на кожному підключенні `access-proxy`.'
      ],
      cliTitles: [
        'Налаштування профілю Deep SSL Inspection та політики безпеки'
      ],
      troubleshooting: [
        {
          symptom: 'Демон WAD (`wad`) завантажує CPU до 99% на FortiGate з Proxy-політиками або ZTNA.',
          causes: [
            'Надмірна кількість одночасних Deep-Inspected HTTPS-сесій або витік пам’яті в робочих процесах `wad`.',
            'Важкі потоки відео чи оновлень ОС проходять крізь Proxy-інспекцію без винятків SSL.'
          ],
          resolution: [
            'Перевірте `diagnose sys top 2 20` та `diagnose wad stats memory`.',
            'Додайте категорії стримінгу/оновлень ОС до `ssl-exempt` або переведіть звичайні правила на Flow-based інспекцію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли у FortiOS обов’язково потрібно обирати Proxy-Based інспекцію замість Flow-Based?',
          a: '**Flow-Based** (режим за замовчуванням) оптимальний для 90% корпоративного трафіку завдяки потоковій обробці в `ipsengine`, мінімальній затримці та меншому споживанню RAM. Обирайте **Proxy-Based** лише тоді, коли потрібні функції, неможливі без повної термінації TCP: ZTNA Access Proxy, явний вебпроксі, інтеграція ICAP, переписування HTTP-заголовків/URL або суворий inline DLP / знешкодження вкладень.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Налаштування Deep SSL Inspection і винятків для pinned-доменів',
        objectives: ['Налаштувати Sub-CA профіль Deep Inspection, перевірити інспекцію TLS 1.3 та додати виняток.'],
        steps: [
          'Завантажте внутрішній Sub-CA (`Corp_SubCA_Cert`) та налаштуйте `CORP-DEEP-INSPECT` з мінімумом `tls-1.2`.',
          'Прив’яжіть до вихідної Flow-політики та перевірте розшифровані URL/IPS логи в журналі FortiGate.',
          'Додайте `*.microsoftupdate.com` до `ssl-exempt` та переконайтеся в браузері, що сертифікат не підмінюється.'
        ]
      }
    },
    'fortinet-sdwan-advpn2': {
      title: 'Fortinet SD-WAN (SLA-зонди, правила) та динамічні тунелі ADVPN 2.0',
      overview: 'Проєктуйте масштабовані корпоративні оверлеї Fortinet Secure SD-WAN: зони SD-WAN, активні зонди Performance SLA (затримка, джитер, втрата пакетів), інтелектуальні правила маршрутизації та **ADVPN 2.0** (FortiOS 7.4/7.6) для розподілених, SLA-орієнтованих прямих тунелів spoke-to-spoke.',
      keyConcepts: [
        { term: 'Зони та учасники SD-WAN', detail: 'Логічні зони (`underlay-wan`, `overlay-hub`) об’єднують фізичні канали WAN і оверлейні IPsec-тунелі, щоб правила файрвола посилалися на зону SD-WAN замість окремих інтерфейсів.' },
        { term: 'Performance SLA Health Checks', detail: 'Активні зонди (ICMP, HTTP, DNS, TWAMP), що вимірюють Latency, Jitter і Packet Loss кожного учасника SD-WAN у реальному часі, формуючи бітові маски SLA для правил і BGP Route-Tags.' },
        { term: 'Режими правил SD-WAN', detail: '1) **Lowest Cost (SLA)**: обирає найдешевший/пріоритетний канал, що вкладається в SLA; 2) **Best Quality**: динамічно перемикає на канал із найкращими параметрами; 3) **Maximize Bandwidth (SLA)**: балансує трафік між усіма SLA-сумісними лінками.' },
        { term: 'ADVPN 1.0 проти ADVPN 2.0 (FortiOS 7.4/7.6)', detail: 'ADVPN 1.0 спирався на центральний Hub BGP route-reflection та ICMP-тригери `auto-discovery-sender/receiver`. **ADVPN 2.0** додає розподілене виявлення на периферії й edge-to-edge SLA-телеметрію, дозволяючи філіям самостійно обирати найкращий прямий транспорт без вузького місця на Hub.' }
      ],
      architectureDetails: [
        'Завжди поєднуйте SD-WAN правила з **BGP on Loopback** або **Embedded SD-WAN SLA Route-Tagging**: коли канал ISP порушує SLA (`sla-fail-log-period`), FortiGate оновлює BGP community/MED (`route-tag`), щоб Hub миттєво припинив направляти зворотний трафік у деградований лінк.',
        'У ADVPN перші пакети між філіями проходять через Hub; Hub фіксує трафік `auto-discovery-sender`, надсилає IKE Shortcut Offer до Spoke A, і Spoke A встановлює прямий динамічний IPsec SA безпосередньо до Spoke B (`T_10.1.2.1_0`), оновлюючи FIB/BGP без розриву активної TCP-сесії.',
        'Із апаратним прискоренням NP7 як базові тунелі до Hub, так і динамічні shortcut-тунелі ADVPN розвантажуються на NP7 для шифрування AES-GCM на швидкості лінії.'
      ],
      cliTitles: [
        'Налаштування SD-WAN Performance SLA, правила та ADVPN-тунелю'
      ],
      troubleshooting: [
        {
          symptom: 'Трафік між філіями продовжує ходити через Hub замість підняття прямого ADVPN shortcut-тунелю.',
          causes: [
            'На Hub не ввімкнено `auto-discovery-sender enable` або на філіях відсутній `auto-discovery-receiver enable` у phase1-interface.',
            'Філії перебувають за жорстким Symmetric NAT (PAT), що блокує пряму взаємодію peer-to-peer по UDP/4500.'
          ],
          resolution: [
            'Запустіть `diagnose vpn ike gateway list` та `diagnose debug application ike -1` для перевірки обміну `shortcut-offer` / `shortcut-query`.',
            'Переконайтеся, що на dial-up phase1 Hub задано `net-device disable` та `exchange-interface-ip enable`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Fortinet ADVPN запускає прямий тунель між філіями без розриву активної TCP-сесії та що вдосконалив ADVPN 2.0 у FortiOS 7.4/7.6?',
          a: 'Спершу Spoke A надсилає пакети до Spoke B через Hub. Маючи `auto-discovery-sender enable`, Hub помічає транзит між двома ADVPN-філіями й відправляє шифрований Shortcut Offer через IKE-канал до Spoke A з публічною WAN IP Spoke B. Філії піднімають прямий IPsec Child SA (`shortcut`) та оновлюють FIB/BGP, безшовно переводячи потік на прямий канал. **ADVPN 2.0** (7.4/7.6) усуває залежність від Hub, додаючи розподілене виявлення шляхів на edge і постійне вимірювання edge-to-edge SLA між усіма WAN-транспортами філій.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dual-ISP SD-WAN + ADVPN Hub-and-Spoke',
        objectives: ['Перевірити автоперемикання при втраті пакетів і підтвердити створення прямого shortcut-тунелю.'],
        steps: [
          'Налаштуйте Hub + 2 Spokes з подвійними ISP IPsec-оверлеями та BGP route reflection.',
          'Внесіть 5% втрати пакетів на ISP1; переконайтеся, що `diagnose sys sdwan health-check` фіксує порушення SLA #1 і перемикає потоки на ISP2 за 1.5с.',
          'Запустіть ping з LAN Spoke 1 до LAN Spoke 2 і підтвердьте появу динамічного shortcut-тунелю в `diagnose vpn tunnel list`.'
        ]
      }
    },
    'ipsec-remote-access-fortios76': {
      title: 'IPsec Site-to-Site та віддалений доступ (видалення SSL-VPN у FortiOS 7.6)',
      overview: 'Опануйте Route-Based IKEv2 Site-to-Site IPsec VPN і Dial-Up IPsec віддалений доступ — включно з критичною зміною 2026–2027 років у **FortiOS 7.6.3+**, де Fortinet остаточно видалив SSL-VPN tunnel mode на користь IPsec VPN (включно з інкапсуляцією в TCP/443) та ZTNA.',
      keyConcepts: [
        { term: 'FortiOS 7.6.0 (моделі 2GB) проти видалення SSL-VPN у 7.6.3', detail: 'У **FortiOS 7.6.0** ОБИДВА режими SSL-VPN (tunnel mode і web mode) були видалені на моделях FortiGate з **2 ГБ RAM або менше** (наприклад, серії 40F/60F/61F). У **FortiOS 7.6.3** Fortinet глобально видалив **SSL-VPN tunnel mode на всіх моделях FortiGate** незалежно від пам’яті (web mode перейменовано на **Agentless VPN** там, де підтримує апаратне забезпечення). Існуючі конфіги та політики SSL-VPN НЕ переносяться під час оновлення.' },
        { term: 'IPsec поверх TCP/443 (FortiOS 7.6.3)', detail: 'У 7.6.3 використовуйте set transport tcp у фазі 1 та перевірте set ike-tcp-port 443 у config system settings. Перевірте конфлікти з портом GUI та сумісність клієнта.' },
        { term: 'Route-Based IPsec (`vpn ipsec phase1-interface`)', detail: 'Створює віртуальний інтерфейс тунелю (`wan1-to-hq`), що маршрутизується статично, через OSPF, BGP або SD-WAN із селекторами Phase 2 `0.0.0.0/0`.' },
        { term: 'DPD (Dead Peer Detection)', detail: 'Режими `on-idle` або `on-demand` оперативно виявляють недоступність віддаленого вузла й очищають завислі SA для переходу на резервні маршрути/SD-WAN.' }
      ],
      architectureDetails: [
        'Критичне попередження для співбесід 2026–2027: пряме оновлення FortiGate зі старим SSL-VPN tunnel mode до FortiOS 7.6.3+ мовчки видаляє конфігурацію SSL-VPN і відповідні політики! Перед оновленням компанії ПОВИННІ мігрувати користувачів на **IKEv2 Dial-Up IPsec (UDP/4500 або TCP/443)**, **ZTNA Access Proxy** або **FortiSASE**.',
        'Для мультивендорного Site-to-Site IPsec (FortiGate <-> Palo Alto / Cisco) стандартизуйте IKEv2, AES-256-GCM (або AES-256-CBC + SHA256), DH Group 19/14, вимикайте `add-route` при роботі BGP через тунель і задавайте `/30` або `/31` IP-адреси на інтерфейсі тунелю (`config system interface`) для чистого пірингу BGP/OSPF.'
      ],
      cliTitles: [
        'IKEv2 Route-Based Site-to-Site VPN та Dial-Up IPsec поверх TCP/443 (стандарт 7.6)'
      ],
      comparisonTable: {
        title: 'Еволюція віддаленого доступу Fortinet (FortiOS 7.4 -> 7.6.3+)',
        headers: ['Метод', 'Статус у FortiOS 7.6.3+', 'Транспорт / Порт', 'Рекомендований сценарій'],
        rows: [
          ['SSL-VPN Tunnel Mode', 'ВИДАЛЕНО (Депрековано)', 'TLS TCP/443', 'Лише старі версії (<7.6.3); термінова міграція'],
          ['SSL-VPN Web Mode -> Agentless VPN', 'Перейменовано на Agentless VPN', 'HTTPS Reverse Proxy', 'Безклієнтський доступ через браузер до HTTP/RDP/SSH'],
          ['IKEv2 Dial-Up IPsec (UDP або TCP/443)', 'Основна заміна VPN', 'UDP 500/4500 або TCP 443', 'Full/split-tunnel доступ через FortiClient із розвантаженням NP7'],
          ['ZTNA Access Proxy', 'Стратегічний стандарт Zero Trust', 'HTTPS/TCP Access Proxy', 'Доступ до конкретних застосунків за ідентичністю та тегами EMS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Віддалені користувачі втратили VPN одразу після оновлення FortiGate до FortiOS 7.6.3.',
          causes: [
            'FortiOS 7.6.3 видалив SSL-VPN tunnel mode; старі налаштування `vpn ssl settings` і політики видалено при апгрейді.'
          ],
          resolution: [
            'Заздалегідь мігруйте профілі FortiClient EMS на **IKEv2 Dial-Up IPsec** (із TCP/443 транспортом для готельних/публічних мереж) або **ZTNA Access Proxy** до оновлення прошивки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Fortinet змінив архітектуру віддаленого доступу у FortiOS 7.6 і який ваш план міграції підприємства з SSL-VPN?',
          a: 'Через часті вразливості поверхні атаки SSL-VPN і відсутність ASIC-прискорення Fortinet повністю видалив SSL-VPN tunnel mode у FortiOS 7.6.3 (і раніше на 2GB моделях), перейменувавши web mode на Agentless VPN без автоміграції конфігів. Мій план: 1) Аудит груп і маршрутів split/full tunnel; 2) Розгортання **IKEv2 Dial-Up IPsec** (із `transport tcp` на порту 443 там, де блокують UDP/4500) із перевагами NP7/CP9 offload; 3) Поступове перенесення критичних внутрішніх веб/SSH/RDP-сервісів на **ZTNA Access Proxy** з тегами безпеки FortiClient EMS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Міграція віддаленого доступу з SSL-VPN на IKEv2 IPsec поверх TCP/443',
        objectives: ['Налаштувати динамічний IKEv2 Phase 1/2 з EAP та Mode-Config і перевірити SA через CLI.'],
        steps: [
          'Налаштуйте `RA-IPSEC-TCP443` з `ike-version 2`, `transport tcp`, `eap enable` та `mode-cfg enable`.',
          'Створіть політику безпеки з `RA-IPSEC-TCP443` у `LAN` і перевірте підключення через `diagnose vpn ike gateway list` і `diagnose vpn tunnel list`.'
        ]
      }
    },
    'fortinet-fgcp-ha': {
      title: 'FGCP High Availability: A/P, A/A, вибори Primary, Session Pickup і Split-Brain',
      overview: 'Проєктуйте та супроводжуйте кластери FortiGate Clustering Protocol (FGCP) Active-Passive і Active-Active: критерії вибору Primary, логіка `override`, синхронізація сесій `session-pickup`, виділені канали heartbeat і запобігання Split-Brain.',
      keyConcepts: [
        { term: 'Порядок вибору Primary у FGCP', detail: 'Оцінюється суворо послідовно (коли `override` вимкнено, час роботи перемагає пріоритет!): **1. Активні Monitored Ports -> 2. HA Uptime (якщо різниця > 5 хв і `override disable`) -> 3. Налаштований Priority (більше число виграє!) -> 4. Більший Serial Number**.' },
        { term: 'Особливість напрямку Priority', detail: 'На відміну від VRRP/Cisco, у FortiGate перемагає **БІЛЬШЕ числове значення Priority** (наприклад, `200` перемагає `128`).' },
        { term: '`override` (вимкнено за замовчуванням)', detail: 'При `override disable` (за замовчуванням) HA Uptime стоїть ПЕРЕД Priority, тому відновлений вузол не відбирає роль назад і не провокує другий збій. При `override enable` Priority перемагає Uptime.' },
        { term: 'Session Pickup (`session-pickup`)', detail: 'Синхронізує таблицю TCP (і опційно UDP/ICMP через `session-pickup-connectionless`) та IPsec SA через heartbeat для безшовного перемикання.' },
        { term: 'Віртуальні MAC і Gratuitous ARP', detail: 'FGCP призначає інтерфейсам кластера спільні Virtual MAC (`00:09:0f:09:xx:yy`); під час failover новий Primary розсилає GARP для миттєвого оновлення таблиць MAC на комутаторах.' }
      ],
      architectureDetails: [
        'Завжди виділяйте **щонайменше два окремі інтерфейси heartbeat** (`hbdev ha1 50 ha2 50`) прямими патч-кордами або в ізольованих VLAN — НІКОЛИ не змішуйте heartbeat із продуктивним трафіком.',
        'Налаштовуйте **окремий Out-of-Band інтерфейс керування** (`ha-mgmt-status enable`), щоб мати прямий доступ по SSH/HTTPS до Secondary для оновлення прошивки або вирішення Split-Brain в обхід Primary.',
        'У режимі **Active-Active** Primary усе одно виконує весь роутинг/ARP і розподіляє лише **CPU-навантажені proxy/UTM-сесії** на Secondary — чисті NPU-розвантажені потоки все одно йдуть через Primary! Для 95% інфраструктур **Active-Passive** простіший і передбачуваніший.'
      ],
      cliTitles: [
        'Налаштування FGCP Active-Passive HA та перевірка синхронізації кластера'
      ],
      troubleshooting: [
        {
          symptom: 'Кластер HA показує `Configuration out of sync` (різні контрольні суми в `diagnose sys ha checksum show`).',
          causes: [
            'Розбіжність сертифікатів, баз сигнатур FortiGuard або локального об’єкта між вузлами.',
            'Втрата пакетів або фрагментація MTU на каналах `hbdev`.'
          ],
          resolution: [
            'Порівняйте `diagnose sys ha checksum show` на Primary і Secondary (`execute ha manage 1`), щоб знайти конкретну таблицю з розбіжністю.',
            'Запустіть `diagnose sys ha checksum recalculate` на обох вузлах, а за потреби — `execute ha synchronize start` на Secondary.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Назвіть точну послідовність вибору Primary у FGCP при вимкненому та ввімкненому `override` і яке значення Priority перемагає.',
          a: 'На FortiGate перемагає **більший** числовий Priority (200 > 100). Коли `override` **вимкнено** (безпечний стандарт продакшену), порядок такий: 1) Кількість активних **Monitored Interfaces**, 2) **HA Uptime** (якщо різниця > 5 хвилин), 3) **Priority**, 4) **Serial Number**. Оскільки Uptime вище Priority, відремонтований Primary залишається Secondary без повторного збою. Якщо `override` **увімкнено**, Priority виноситься перед HA Uptime і завжди повертає роль вузлу з вищим пріоритетом.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Перевірка виборів FGCP, checksum sync і `execute ha manage`',
        objectives: ['Побудувати 2-вузловий A/P FGCP-кластер, перевірити session-pickup і failover за моніторингом порту.'],
        steps: [
          'Налаштуйте FW-1 (`priority 200`) і FW-2 (`priority 100`) у режимі `a-p`, `session-pickup enable`, `override disable`, `monitor wan1 lan1`.',
          'Переконайтеся в `get system ha status` (`in-sync`) та однакових сумах у `diagnose sys ha checksum show`.',
          'Вимкніть `wan1` на FW-1, підтвердьте перехід ролі на FW-2 без розриву TCP, відновіть `wan1` і переконайтеся, що FW-2 лишився Primary.'
        ]
      }
    },
    'fortimanager-fortianalyzer': {
      title: 'Централізоване керування: FortiManager ADOMs і FortiAnalyzer',
      overview: 'Масштабуйте адміністрування багатьох FortiGate за допомогою **FortiManager** (Administrative Domains / ADOMs, Device Manager проти Policy & Objects, Policy Packages, історія ревізій, Install Preview) та централізованого аудиту/SOC у **FortiAnalyzer** (OFTP поверх TLS, сховище логів ADOM, Event Handlers).',
      keyConcepts: [
        { term: 'ADOMs (Administrative Domains)', detail: 'Ізолюють керовані FortiGate за версією FortiOS (наприклад, 7.4 ADOM проти 7.6 ADOM), бізнес-підрозділом або клієнтом із власними Policy Packages і базами об’єктів.' },
        { term: 'Device Manager DB проти ADOM Policy DB', detail: 'Device Manager зберігає локальні параметри пристроїв (інтерфейси, статичні маршрути, BGP, DNS); Policy & Objects — спільні політики безпеки, динамічні об’єкти/інтерфейси й профілі захисту.' },
        { term: 'Per-Device Mapping і Normalized Interfaces', detail: 'Дозволяють застосувати один спільний Policy Package (`CORP-BRANCH-PKG`) до 500 різних моделей FortiGate, маплячи логічні назви (`LAN`, `WAN1`) на фізичні порти (`port1` чи `internal1`).' },
        { term: 'Install Preview та Policy Check', detail: 'Завжди запускайте **Install Preview** перед пушем у продакшн для перегляду точного CLI-diff; FortiManager зберігає повну історію ревізій для миттєвого відкату.' },
        { term: 'FortiAnalyzer (FAZ)', detail: 'Приймає стиснуті й шифровані логи в реальному часі через **OFTP (TCP/514)** від FortiGate, забезпечуючи ретроспективні звіти, кореляцію SOC-інцидентів і тригери автоматизації.' }
      ],
      architectureDetails: [
        'Версія ADOM у FortiManager ПОВИННА відповідати прошивці керованих FortiGate — ніколи не оновлюйте FortiGate на нову гілку (наприклад, 7.4 -> 7.6) до оновлення самого FortiManager і міграції ADOM.',
        'Якщо адміністратор вніс екстрену правку локально на FortiGate (статус `Conflict` / `Modified` у FortiManager), НЕ запускайте сліпий push Policy Package — виконайте **Retrieve Config** / Import Policy, якщо хочете зберегти зміну, інакше наступний Install перетре правку.',
        'Увімкніть **Workspace Mode** (`Workflow` або `Normal` блокування) у командній роботі з FortiManager, щоб двоє інженерів не редагували один ADOM Policy Package одночасно.'
      ],
      cliTitles: [
        'Перевірка зв’язку з FortiManager і FortiAnalyzer на FortiGate'
      ],
      troubleshooting: [
        {
          symptom: 'Вивантаження (Install) із FortiManager падає з помилкою `copy` або `install` на одному з FortiGate.',
          causes: [
            'На цьому FortiGate відсутній Per-Device Mapping для нового Normalized Interface або VIP.',
            'Версія прошивки FortiGate не збігається з версією ADOM.'
          ],
          resolution: [
            'Перегляньте точну помилкову CLI-команду в деталях завдання **Install Log** у FortiManager.',
            'Перевірте `Policy & Objects > Normalized Interface` і запустіть **Install Preview** перед повтором.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається у FortiManager, якщо інженер зробив екстрену зміну правила локально в CLI FortiGate, і як правильно це узгодити?',
          a: 'FortiManager фіксує зміну контрольної суми через FGFM (TCP/541) і позначає пристрій як `Modified` / `Out-of-Sync` (Auto-Update підтягне device-level зміни до Revision History, а Policy Package залишиться розсинхронізованим). Якщо просто запустити Install Wizard, FortiManager затре екстрене правило. Правильний шлях: перевірити diff у Revision History, виконати **Import Policy** (або перенести правило в ADOM Policy Package), запустити **Install Preview** і лише тоді виконати Install.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Normalized Interfaces у FortiManager та Install Preview',
        objectives: ['Розгорнути єдиний Policy Package на дві різні моделі FortiGate через Per-Device Mappings.'],
        steps: [
          'Створіть `7.6` ADOM, додайте два FortiGate та налаштуйте Normalized Interface `CORP-LAN`, прив’язаний до `port2` на FW-A і `lan` на FW-B.',
          'Додайте політику з `CORP-LAN`, запустіть **Install Preview**, перевірте згенерований CLI для кожного пристрою та виконайте встановлення.'
        ]
      }
    },
    'fortigate-cli-troubleshooting': {
      title: 'CLI-діагностика FortiGate та плейбук до Senior-співбесіди',
      overview: 'Опануйте ключовий набір CLI-діагностики FortiGate — `diagnose debug flow`, `diagnose sniffer packet`, `diagnose sys session list`, `get system ha status` і `diagnose vpn ike gateway list` — для швидкої локалізації першопричини інцидентів у продакшені та впевнених відповідей на співбесідах.',
      keyConcepts: [
        { term: '`diagnose debug flow`', detail: 'Трасує точний шлях прийняття рішень усередині ядра FortiOS: вхідний інтерфейс, перевірка RPF, пошук маршруту, NAT, ID політики (або неявна відмова `policy-0`) та причина дропу.' },
        { term: '`diagnose sniffer packet`', detail: 'Вбудований аналог tcpdump (`any` інтерфейс, BPF-фільтр, рівень деталізації `1–6`, ліміт, час `a`/`l`). Рівень `4` показує імена інтерфейсів; рівень `6` виводить повний hex-дамп для конвертації в `.pcap`.' },
        { term: '`get system ha status`', detail: 'Показує здоров’я кластера, ролі Primary/Secondary, статус синхронізації, навантаження heartbeat-лінків і стан моніторених портів.' },
        { term: '`diagnose vpn ike gateway list` і `tunnel list`', detail: 'Перевіряє стан Phase 1 IKE SA, лічильники DPD, NAT-T, селектори Phase 2 та лічильники зашифрованих/розшифрованих байтів (`enc`/`dec`).' }
      ],
      architectureDetails: [
        'Завжди задавайте вузький фільтр і ліміт `diagnose debug flow trace start <count>` (наприклад, `20` пакетів, НІКОЛИ без ліміту на навантаженому продакшені) та ЗАВЖДИ виконуйте `diagnose debug disable` + `diagnose debug reset` одразу після збору.',
        'У `diagnose sniffer packet any "<bpf>" 4 0 l` рівень **`4`** виводить назву інтерфейсу, напрямок (`in`/`out`) і мітку часу, що миттєво виявляє асиметрію або помилки NAT.',
        'У `diagnose vpn tunnel list` перевіряйте лічильники `enc`/`dec`: якщо `enc` зростає, а `dec` дорівнює `0`, вихідний трафік шифрується коректно, а проблема полягає у відсутності зворотного маршруту/політики на віддаленій стороні або блокуванні вхідних ESP/UDP 4500.'
      ],
      cliTitles: [
        'Повний бойовий довідник CLI-діагностики Senior FortiGate'
      ],
      troubleshooting: [
        {
          symptom: '`diagnose debug flow` друкує `reverse path check fail, drop` одразу при вході пакета.',
          causes: [
            'Перевірка RPF (Strict/Feasible) провалилася, оскільки FortiGate не має зворотного маршруту до IP джерела через вхідний інтерфейс (асиметрія або відсутній маршрут).'
          ],
          resolution: [
            'Виконайте `get router info routing-table details <source-ip>` для перевірки зворотного маршруту.',
            'Виправте маршрут/BGP чи асиметричний ECMP (або ввімкніть `set asymroute enable` лише якщо асиметрія є тимчасовою вимогою дизайну).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У `diagnose debug flow` ви бачите `iprope_in_check() check failed, drop` проти `reverse path check fail, drop` проти `Denied by forward policy check (policy 0)`. Що означає кожне з них?',
          a: '`reverse path check fail, drop` означає провал RPF на вході (немає зворотного маршруту до IP джерела через цей інтерфейс — відсутній маршрут або асиметрична маршрутизація). `iprope_in_check() check failed, drop` означає пакет, адресований САМОМУ FortiGate (Local-In трафік: SSH/HTTPS/BGP/IKE), заблокований політикою Local-In або `allowaccess`. `Denied by forward policy check (policy 0)` означає, що маршрутизація пройшла успішно, але трафік не збігся з жодною політикою `accept` і впав у неявну заборону.',
          difficulty: 'Principal'
        },
        {
          q: 'У `diagnose vpn tunnel list` лічильник `enc` стрімко зростає, тоді як `dec` лишається 0. Назвіть 3 головні причини.',
          a: '1) Віддалений шлюз отримує наші ESP-пакети, але його локальний маршрут або політика блокує/не повертає відповідь; 2) Проміжний ISP чи периметровий екран ріже вхідний ESP (IP protocol 50) або NAT-T UDP/4500 до нашого FortiGate; 3) Селектори Phase 2 / маршрутизація на віддаленому боці асиметричні (зворотний трафік іде незашифрованим або через інший тунель).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Ізоляція першопричини через CLI в умовах обмеженого часу',
        objectives: ['Використати `diagnose debug flow`, `diagnose sniffer` та `diagnose vpn` для діагностики 3 зламаних потоків.'],
        steps: [
          'Простежте відсутній маршрут (`reverse path check fail`), блок Local-In (`iprope_in_check`) та неявну відмову (`policy 0`) за допомогою `diagnose debug flow`.',
          'Зніміть 20 пакетів командою `diagnose sniffer packet any "..." 4 20 l` та поясніть переходи інтерфейсів і NAT.'
        ]
      }
    }
  }
};
