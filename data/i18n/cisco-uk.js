// Ukrainian (uk) localization overlay for Cisco Systems curriculum (data/cisco.js)

window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['cisco'] = {
  tagline: 'IOS-XE Catalyst 9000, NX-OS Nexus 9000 vPC/EVPN, ISE 3.4, Catalyst SD-WAN та Telemetry',
  versionFocus: 'IOS-XE 17.15 · NX-OS 10.4 · ISE 3.4 · Catalyst Center (2026–2027)',
  categories: {
    'campus-switching': {
      name: 'Кампусна комутація (IOS-XE Catalyst 9000)',
      summary: 'Архітектура корпоративного кампусу на Catalyst 9200/9300/9500/9600 з IOS-XE 17.15+: StackWise, StackWise Virtual, оновлення xFSU/ISSU, захист L2/L3 та фабрики SD-Access LISP/VXLAN.'
    },
    'datacenter-nxos': {
      name: 'Комутація в ЦОД (NX-OS Nexus 9000)',
      summary: 'Архітектури ЦОД на Nexus 9000 під NX-OS 10.4(x): внутрішня механіка Virtual Port Channel (vPC), перевірки узгодженості Type-1/Type-2, фабрики VXLAN BGP EVPN та vPC Anycast VTEP.'
    },
    'routing-sdwan': {
      name: 'Корпоративна маршрутизація та Catalyst SD-WAN',
      summary: 'Промислове зміцнення BGP та OSPF на IOS-XE (BFD, NSF/Graceful Restart, RPKI, VRF-Lite) разом із Cisco Catalyst SD-WAN (Manager, Controller, Validator, OMP, TLOCs та AAR).'
    },
    'identity-ise': {
      name: 'Ідентифікація та контроль доступу (Cisco ISE 3.3 / 3.4)',
      summary: 'Zero Trust Network Access із Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) на IOS-XE, EAP-TLS та TEAP EAP-Chaining, Profiling, dACLs, TrustSec SGTs, CoA, TACACS+ та порівняння з ClearPass.'
    },
    'programmability-telemetry': {
      name: 'Програмованість, Catalyst Center та Telemetry',
      summary: 'Сучасна автоматизація мереж та глибока спостережуваність на IOS-XE 17.15+: моделі YANG, NETCONF/RESTCONF, потокова телеметрія gRPC/gNMI MDT, Catalyst Center Assurance, EPC та Packet-Trace.'
    }
  },
  subcategories: {
    'stackwise-svl-upgrades': {
      name: 'StackWise, StackWise Virtual та безшовні оновлення',
      summary: 'Топології високої доступності, виявлення розщеплення Dual-Active Detection (DAD), операції в режимі Install та оновлення з нульовим або суб-30-секундним простоєм.'
    },
    'campus-l2-l3-design': {
      name: 'Найкращі практики кампусу L2/L3 та Routed Access',
      summary: 'Надійний Spanning Tree (RSTP/MST), захист портів, LACP, FHRP із BFD та сучасна кампусна архітектура L3 Routed Access.'
    },
    'sd-access-fabric': {
      name: 'Cisco SD-Access та кампусна фабрика LISP/VXLAN',
      summary: 'Intent-based кампусна фабрика, що відокремлює ідентичність кінцевого пристрою (IP/MAC + SGT) від фізичного розташування комутатора через андерлей IS-IS, площину керування LISP Pub/Sub та площину даних VXLAN-GPO.'
    },
    'nxos-vpc-mastery': {
      name: 'Поглиблене вивчення Virtual Port Channel (vPC)',
      summary: 'Підключення серверів і комутаторів до пари незалежних площин керування NX-OS із запобіганням петлям, блокуванню orphan-портів та сценаріям split-brain.'
    },
    'nxos-vxlan-evpn': {
      name: 'VXLAN BGP EVPN на NX-OS 10.4',
      summary: 'Сучасна фабрика ЦОД Spine-Leaf: маршрутизація андерлею, multicast або ingress реплікація BUM, маршрути MP-BGP EVPN Type-2/3/5, Distributed Anycast Gateway та інтеграція vPC VTEP.'
    },
    'iosxe-routing-hardening': {
      name: 'Промислове зміцнення BGP та OSPF на IOS-XE',
      summary: 'Відмовостійкість операторського рівня, субсекундне виявлення збоїв BFD, фільтрація префіксів та сегментація VRF-Lite на Catalyst 8000 / 9500.'
    },
    'catalyst-sdwan': {
      name: 'Cisco Catalyst SD-WAN (Manager, Controller, Validator)',
      summary: 'Сучасна оверлейна архітектура SD-WAN на базі Catalyst SD-WAN Manager/Controller/Validator, OMP, TLOCs, BFD поверх IPsec та Application-Aware Routing (AAR).'
    },
    'ise-ibns2-auth': {
      name: '802.1X, MAB, EAP-TLS/TEAP та IBNS 2.0 (C3PL)',
      summary: 'Сучасний синтаксис Identity-Based Network Services 2.0 на Catalyst 9000, поетапні режими впровадження та сертифікатна автентифікація EAP-TLS / TEAP.'
    },
    'ise-tacacs-comparison': {
      name: 'Адміністрування пристроїв TACACS+ та порівняння ISE і ClearPass',
      summary: 'Рольовий контроль доступу (RBAC) для CLI/API інфраструктури через TACACS+ в ISE 3.4, а також детальне архітектурне порівняння Cisco ISE та Aruba ClearPass.'
    },
    'yang-mdt-gnmi': {
      name: 'NETCONF/RESTCONF YANG та Model-Driven Telemetry (MDT)',
      summary: 'Перехід від CLI screen-scraping і 5-хвилинного опитування SNMP до структурованих API YANG та субсекундної потокової телеметрії gRPC/gNMI.'
    },
    'cat-center-epc-packet-trace': {
      name: 'Catalyst Center Assurance, EPC та діагностика Packet-Trace',
      summary: 'Експлуатація Cisco Catalyst Center 2.3.7 Assurance і SWIM разом із вбудованим захопленням пакетів IOS-XE Embedded Packet Capture (EPC) та трасуванням FED/QFP Packet-Trace.'
    },
    'cisco-switching-paths': {
      name: 'Шляхи комутації Cisco, CAM/TCAM та архітектура CEF',
      summary: 'Внутрішня механіка апаратної та програмної комутації в IOS-XE: площини Control/Data/Management, Process/Fast/CEF switching, вичерпання CAM/TCAM VMR/SDM та перезапис FIB/Adjacency.'
    },
    'cisco-enterprise-campus-qos': {
      name: 'Корпоративна архітектура, Inter-VLAN Routing та IOS-XE QoS',
      summary: 'Модульний дизайн Cisco Enterprise (3-tier проти Collapsed Core), варіанти Inter-VLAN routing, пастки VTP/DTP/PAgP та наскрізний IOS-XE MQC QoS (DSCP/CoS, Trust Boundaries, LLQ/CBWFQ, WRED, Policing проти Shaping).'
    },
    'eigrp-pbr-redundancy': {
      name: 'EIGRP DUAL, Policy-Based Routing (PBR) та HA комутаторів (RPR/SSO/NSF)',
      summary: 'Просунуті теми рівня Principal: EIGRP Named Mode, Wide 64-бітні метрики, умова досяжності DUAL і запобігання SIA, Policy-Based Routing (PBR), тюнінг FHRP (HSRPv1/v2, GLBP) та режими HA супервізорів Catalyst (RPR/RPR+/SSO/NSF).'
    }
  },
  topics: {
    'stackwise-svl-dad': {
      title: 'StackWise-480/1T, StackWise Virtual (SVL) та Dual-Active Detection',
      designBrief: 'Розрізняйте відмовостійкість кільця StackWise і поведінку StackWise Virtual (SVL) при втраті одного лінка проти всього пучка, впроваджуйте прямий Fast Hello або ePAgP DAD без непідтримуваних обхідних рішень і керуйте детермінованим відновленням.',
      overview: 'Сучасні кампусні архітектури Cisco об’єднують площини керування на рівні доступу (StackWise-480/1T на C9300/C9300X) та рівні розподілу/ядра (StackWise Virtual на C9500/C9600/C9400). Розуміння кільцевої механіки StackWise, поведінки при втраті одного учасника SVL проти всього логічного пучка, підтримуваних механізмів Dual-Active Detection (DAD) і дій Recovery Reload запобігає критичним збоям split-brain під час пошкодження оптики чи відмови трансиверів.',
      keyConcepts: [
        {
          term: 'StackWise-480 / StackWise-1T',
          detail: 'Апаратне стекування через фірмові кабелі StackWise на Catalyst 9300 (480 Gbps) і 9300X (1 Tbps) зі спільним живленням StackPower та Stateful Switchover (SSO) між комутаторами Active і Standby.'
        },
        {
          term: 'Логічний пучок StackWise Virtual (SVL)',
          detail: 'Віртуалізує два ідентичні комутатори Catalyst 9400, 9500 або 9600 у єдину логічну площину керування через прямі Ethernet-аплінки 10G/25G/40G/100G (і 400G на 9500X/9600X; до 8 лінків SVL в одному логічному пучку; порти 1G та breakout-порти для SVL НЕ підтримуються).'
        },
        {
          term: 'Dual-Active Detection (DAD)',
          detail: 'Механізм, що виявляє ситуацію, коли УСІ фізичні лінки SVL у логічному пучку впали, поки обидва комутатори залишаються увімкненими. Без DAD (або при одночасній втраті DAD) обидва переходять у роль Active з однаковими SVI IP та системними MAC, спричиняючи тяжкий split-brain.'
        },
        {
          term: 'Enhanced PAgP (ePAgP) проти прямого Fast Hello DAD (без BFD DAD на Cat 9K)',
          detail: 'SVL на Catalyst 9400/9500/9600 підтримує ЛИШЕ два методи DAD: (1) прямий Fast Hello DAD точка-точка (до 4 прямих L2-лінків; не можна пускати через проміжний комутатор або нести трафік користувачів) і (2) Enhanced PAgP (ePAgP) через нижчий Cisco MEC. BFD НЕ є підтримуваним методом SVL DAD на Catalyst 9000.'
        },
        {
          term: 'Recovery Mode та стандартна поведінка Recovery Reload',
          detail: 'Після виявлення dual-active попередній Active-комутатор переходить у Recovery Mode (вимикає всі не-SVL/не-DAD інтерфейси для самоізоляції), тоді як Standby підвищується до Active. Після фізичного відновлення SVL за замовчуванням (Recovery Reload увімкнено) ізольований комутатор автоматично перезавантажується для повернення як Standby, якщо не налаштовано `dual-active recovery-reload-disable`.'
        }
      ],
      architectureDetails: [
        'У кільці StackWise-480/1T при відмові одного кабелю стеку кільце працює на половинній пропускній здатності (240 Gbps / 500 Gbps) без переривання площини керування; розрив двох кабелів розділяє стек.',
        'Розділення відмов у SVL: втрата ЛИШЕ ОДНОГО фізичного учасника в багатолінковому пучку SVL зменшує смугу SVL без підвищення Standby та без split-brain; втрата ВСЬОГО логічного пучка SVL (усі лінки SVL впали) запускає підвищення SSO Standby->Active + DAD Recovery; втрата ЛИШЕ лінка DAD за справного SVL піднімає тривогу без втрати форвардингу; одночасна втрата І SVL, І DAD спричиняє невиявлений split-brain.',
        'Catalyst 9300 підтримує до 8 комутаторів у стеку (модульний C9200 підтримує StackWise-160; фіксований C9200L — StackWise-80). Завжди усувайте випадковість автовиборів, явно задаючи `switch priority 15` на Switch 1 і `priority 14` на Switch 2.',
        'StackWise Virtual (SVL) вимагає безпосередньо з’єднаних однотипних шасі/супервізорів, однакового рівня ліцензії Network Advantage, збігу версій IOS-XE у режимі Install та узгоджених шаблонів SDM. Глобально резервуйте VLAN 4094 на моделях, окрім 9500X (використовується для міжшасійного IPC).',
        'Офіційне обмеження IOS-XE 17.15 (без проміжних комутаторів / без BFD DAD): і лінки Fast Hello DAD, і лінки SVL МАЮТЬ бути прямими Ethernet-з’єднаннями між двома шасі SVL (`stackwise-virtual dual-active-detection`, до 4 портів; для SVL заборонено `1G`, breakout-порти та `SFP-10G-T-X`). НЕ прокладайте Fast Hello DAD через проміжний L2-комутатор (навіть в ізольованому VLAN) і не плутайте IP BFD (OSPF/BGP/HSRP) чи старий Catalyst 6500 VSS L3 BFD із Catalyst 9000 SVL DAD.',
        'Операційний ризик та відкат: перед зміною портів SVL/DAD або параметра `dual-active recovery-reload-disable` збережіть startup-конфіг (`write memory` обов’язковий, бо прив’язки SVL записуються в ROMMON/системну БД і діють після reload). За стандартного Recovery Reload відновлення SVL автоматично перезавантажить ізольоване шасі; якщо налаштовано `dual-active recovery-reload-disable`, після перевірки оптики перезавантажте вручну ЛИШЕ шасі в Recovery Mode.'
      ],
      cliTitles: [
        'Catalyst 9500/9600 StackWise Virtual (SVL) та Fast Hello DAD',
        'Операційна верифікація SVL та StackWise'
      ],
      comparisonTable: {
        title: 'Порівняння архітектур високої доступності кампусу',
        headers: ['Параметр', 'StackWise-480 / 1T (C9300/X)', 'StackWise Virtual (C9500/C9600)', 'Незалежна маршрутизована пара (L3 ECMP)'],
        rows: [
          ['Макс. кількість вузлів', '8 фізичних комутаторів', '2 фізичні комутатори', '2+ незалежні комутатори'],
          ['Середовище з’єднання', 'Фірмові задні кабелі StackWise (до 3 м)', 'Стандартна оптика/DAC (10G/25G/40G/100G, км)', 'Стандартні маршрутизовані Ethernet-аплінки'],
          ['Площина керування', 'Єдина спільна площина керування (SSO)', 'Єдина спільна площина керування (SSO)', 'Повністю ізольовані площини керування'],
          ['Ризик спільної відмови', 'Низький–середній (спільний баг ПЗ / перезапуск)', 'Середній (потрібен DAD проти split-brain)', 'Найнижчий (нульова спільна доля площини керування)'],
          ['L2 MEC / Multi-Chassis LAG', 'Нативний крос-стековий EtherChannel', 'Нативний крос-шасійний EtherChannel', 'Потрібен L3 до краю або EVPN ESI-LAG'],
          ['Типова роль у кампусі', 'Шафи доступу (IDF)', 'Згорнуте ядро / Розподіл (MDF)', 'Велике корпоративне ядро / Маршрутизований Spine']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор SVL переходить у Recovery Mode (%STACKMGR-1-DUAL_ACTIVE_RECOVERY) та вимикає всі клієнтські інтерфейси',
          causes: [
            'Усі лінки SVL між Switch 1 та Switch 2 впали одночасно (обрив оптики, нещільний QSFP28 або відмова єдиного SVL-лінку), тоді як лінк DAD залишився активним.',
            'Лінки SVL швидко флапали через брудну оптику або невідповідність MTU/швидкості, спричинивши таймаут keepalive SVL.'
          ],
          resolution: [
            'Перевірте фізичний рівень портів SVL через `show stackwise-virtual link` та `show interfaces transceiver detail`.',
            'Переконайтеся, який комутатор залишився Active (`show switch`), і перевірте, що трафік нормально проходить через робоче шасі.',
            'Відновіть фізичну зв’язність SVL. Якщо діє стандартний Recovery Reload, ізольований комутатор перезавантажиться автоматично після підняття SVL; якщо встановлено `dual-active recovery-reload-disable`, перезавантажте вручну ЛИШЕ шасі в Recovery Mode, щоб воно повернулося як `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Учасник стеку Catalyst 9300 не приєднується після заміни (V-Mismatch або Version Mismatch)',
          causes: [
            'Замінний комутатор поставлено зі старішою/новішою версією IOS-XE, ніж на Active, а `software auto-upgrade` вимкнено.',
            'Невідповідність рівня ліцензії (наприклад, Network Essentials проти Network Advantage) або шаблону SDM.'
          ],
          resolution: [
            'Увімкніть `software auto-upgrade enable` у глобальній конфігурації перед підключенням нового учасника або вручну завантажте його в режимі Install із версією Active.',
            'Перевірте `show switch detail` та вирівняйте рівень ліцензії (`license boot level network-advantage addon dna-advantage`) із подальшим перезавантаженням.'
          ]
        }
      ],
      expected: 'Simulated evidence: `show stackwise-virtual link` показує всіх учасників пучка SVL у стані `Up`/`Ready`, а `show stackwise-virtual dual-active-detection` підтверджує прямий Fast Hello `Up` без `In dual-active recovery mode: Yes`.',
      interviewQA: [
        {
          q: 'Чому в StackWise Virtual ніколи не можна покладатися на єдиний лінк SVL без Dual-Active Detection?',
          a: 'Коли в `stackwise-virtual link 1` з’єднано два або більше фізичних лінків SVL, втрата ОДНОГО учасника НЕ викликає підвищення Standby, оскільки IPC продовжує працювати через уцілілі лінки. Проте якщо налаштовано ЛИШЕ один лінк SVL (або одночасно впали УСІ лінки SVL), комутатор Standby припиняє отримувати keepalive через SVL і підвищує себе до ролі Active. Обидва комутатори мають ідентичні SVI, ідентифікатори маршрутизації та системні MAC. Підтримуваний DAD (прямий Fast Hello або Enhanced PAgP на низхідному MEC — на Cat 9K BFD DAD не існує) виявляє цей розкол і ізолює старий Active у Recovery Mode.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви оберете незалежну маршрутизовану пару (L3 ECMP) замість StackWise Virtual на рівні розподілу кампусу?',
          a: 'Обирайте незалежні маршрутизовані пари, коли пріоритетом є ізоляція радіусу ураження (нульова спільна відмова площини керування під час багів IOS-XE або оновлень), а комутатори доступу підтримують L3 Routed Access або EVPN multi-homing. Обирайте SVL, коли рівень доступу вимагає L2 multi-chassis EtherChannel (MEC) та спрощеного керування одним пристроєм без розгортання EVPN у кампусі.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Побудова та тест відмови 2-вузлової пари StackWise Virtual',
        objectives: [
          'Налаштувати домен SVL 10 з двома лінками 40G/100G SVL та виділеним портом Fast Hello DAD.',
          'Перевірити стан SSO Active/Standby та зімітувати обрив обох лінків SVL для спостереження DAD Recovery Mode.'
        ],
        steps: [
          'Переконайтеся, що обидва комутатори C9500 працюють на однакових образах IOS-XE 17.15 у режимі Install (`show version` показує `INSTALL`).',
          'Налаштуйте пріоритет 15/14, `stackwise-virtual domain 10`, два інтерфейси `stackwise-virtual link 1` та один порт `stackwise-virtual dual-active-detection` на кожному комутаторі.',
          'Збережіть та перезавантажте обидва комутатори; перевірте через `show stackwise-virtual link`, що обидва лінки `Up`, а `show redundancy` показує `STANDBY HOT`.',
          'Вимкніть обидва лінки SVL на Switch 1 або розірвіть віртуальні кабелі в CML; перевірте `show switch` на появу Dual-Active Recovery на ізольованому шасі та виживання нижчого LACP Port-Channel на Active.'
        ]
      }
    },
    'issu-xfsu-upgrades': {
      title: 'Режим Install в IOS-XE, ISSU та Extended Fast Software Upgrade (xFSU)',
      designBrief: 'Розрізняйте платформоспецифічні методи оновлення IOS-XE 17.15 (холодний перезапуск C9200, xFSU на C9300, ISSU на C9400/9500/9600) і перед вікном робіт перевіряйте `show xfsu eligibility` та точки відкату.',
      overview: 'Застарілий режим Bundle Mode (завантаження напряму з .bin) не рекомендований у продакшні на сучасних платформах Catalyst 9000. Старші інженери повинні володіти режимом Install (`packages.conf`), апаратною сумісністю оновлень (ISSU застосовується на подвійних SUP C9400/C9600 або парах SVL C9400/C9500/C9600, тоді як xFSU `activate xfsu` призначений саме для Catalyst 9300/9300L/9300X, а НЕ для автономних C9500 чи C9200) і детермінованим відкатом.',
      keyConcepts: [
        {
          term: 'Install Mode (packages.conf)',
          detail: 'Розпаковує підпакети (.pkg) з монолітного файлу .bin у flash, забезпечуючи швидше завантаження, менше споживання пам’яті, гаряче патчування SMU, ISSU/xFSU та атомарний відкат.'
        },
        {
          term: 'ISSU (In-Service Software Upgrade)',
          detail: 'Майже безперервне оновлення з мінімальним перемиканням площини керування (<200 мс SSO; НЕ абсолютна нульова втрата пакетів при переходах data plane/ASIC або інтерфейсів) на подвійних Supervisor (C9400/C9600) або StackWise Virtual (C9400/C9500/C9600) шляхом оновлення спочатку Standby, SSO і старого Active. НЕ підтримується на Catalyst 9200 та 9300.'
        },
        {
          term: 'xFSU (Extended Fast Software Upgrade)',
          detail: 'Оновлення з перезавантаженням за підтримки апаратного форвардингу/NSF (`activate xfsu` в IOS-XE 17.8.1+, що замінив старий синтаксис `reloadfast`) саме на автономних (Network Essentials+) і стекових (Network Advantage) комутаторах Catalyst 9300/9300L/9300X за умови проходження `show xfsu eligibility` (RSTP/MSTP, сумісна FPGA, режим Install).'
        },
        {
          term: 'SMU (Software Maintenance Upgrade)',
          detail: 'Точковий хот-патч для виправлення багу або вразливості PSIRT, що встановлюється та активується без повного оновлення версії чи перезавантаження комутатора (для non-reload SMU).'
        },
        {
          term: 'Таймер автоматичного відкату (Auto-Abort)',
          detail: 'При активації ПЗ без негайного commit IOS-XE запускає таймер відкату; якщо зв’язок з інженером втрачено, комутатор чисто повертається до попереднього зафіксованого образу.'
        }
      ],
      architectureDetails: [
        'Платформні обмеження: ніколи не вважайте, що xFSU або ISSU працюють усюди. Catalyst 9200/9200L виконують лише холодне перезавантаження в режимі Install; Catalyst 9300/9300L/9300X використовують xFSU (`activate xfsu`, блокується при 802.1D STP на лінках до Root або при обов’язковому оновленні FPGA); Catalyst 9500/9600/9400 виконують ISSU ЛИШЕ за двох SUP або в парі SVL.',
        'Передумови та попередження про операційний ризик: перевіряйте `show xfsu eligibility` (для C9300 17.8+ до 17.15) та `show install summary` перед плануванням коротких вікон, підтверджуйте `boot system flash:packages.conf` і запускайте `install remove inactive` на всіх учасниках стеку (`1.2–1.6 ГБ` вільного flash).',
        'Сучасний CLI Install використовує `install add file ... activate xfsu commit` (C9300 IOS-XE 17.8+) або 3-кроковий `install add file ...` -> `install activate issu` -> `install commit` (SVL/Dual-SUP), замінюючи застарілий синтаксис `request platform software package`.',
        'Детермінований відкат: для двоетапних/триетапних ISSU чи Install-оновлень до `install commit` переривайте процес командою `install abort issu` або `install rollback to base`; перед стартом завжди експортуйте running-config і фіксуйте `show boot`.'
      ],
      cliTitles: [
        'Процедури чистого Install Mode, перевірки xFSU Eligibility та SVL ISSU в IOS-XE 17.15'
      ],
      troubleshooting: [
        {
          symptom: '`install add ... activate` завершується помилкою "Not enough space on flash" на учаснику стеку 3',
          causes: [
            'Старі неактивні файли `.pkg` або старі дампи crashinfo/EPC `.pcap` були видалені лише на Switch 1 або не очищалися через `install remove inactive`.'
          ],
          resolution: [
            'Виконайте `install remove inactive` (автоматично очищує всі учасники стеку).',
            'Перевірте flash окремих учасників через `dir flash-3:` на великі файли `.pcap` чи `.bin`, видаліть зайві та повторіть `install add`.'
          ]
        },
        {
          symptom: 'xFSU скочується у повне холодне перезавантаження (>3 хв простою) замість швидкого перезапуску',
          causes: [
            'Оновлення перестрибує непідтримувану межу мажорних релізів або містить обов’язкове оновлення прошивки ROMMON/FPGA у цільовому релізі 17.15.',
            'Комутатор працює в режимі Bundle або активні несумісні функції (певні комбінації MACsec/PTP/NAT залежно від платформи).'
          ],
          resolution: [
            'Перед вікном робіт перевірте матрицю сумісності xFSU у Release Notes для IOS-XE 17.15.',
            'Виконайте `show install state` та перевірте, чи автоматичне оновлення FPGA/CPLD викликало обов’язковий цикл живлення.'
          ]
        }
      ],
      expected: 'Simulated evidence: `show xfsu eligibility` підтверджує `Install Mode: Yes`, `Supported FPGA: Yes` і `Spanning Tree: Eligible` перед `activate xfsu commit`, а `show install summary` після оновлення показує `IMG | C` (`Committed`).',
      interviewQA: [
        {
          q: 'У чому різниця між ISSU та xFSU на комутаторах Catalyst 9000 і коли застосовується кожен метод?',
          a: 'ISSU вимагає резервованих площин керування (подвійні Supervisor у C9400/C9600 або StackWise Virtual на C9400/C9500/C9600) і забезпечує перемикання керування <200 мс через SSO під час почергового оновлення вузлів (із урахуванням обмежень ASIC/інтерфейсів). xFSU (`activate xfsu` в IOS-XE 17.8+) застосовується саме на Catalyst 9300/9300L/9300X (автономні з Network Essentials+, стеки з Network Advantage), зберігаючи форвардинг UADP під час швидкого перезавантаження CPU за умови проходження `show xfsu eligibility` (RSTP/MSTP, сумісна FPGA). Автономні C9500 і всі C9200 виконують звичайне холодне перезавантаження в режимі Install.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Поетапне оновлення Install Mode та відпрацювання відкату',
        objectives: [
          'Перевірити роботу Catalyst 9000 у режимі Install Mode (`packages.conf`).',
          'Порівняти критерії `show xfsu eligibility` та SVL ISSU, підготувати образ без `commit`, перевірити точки відкату і скасувати зміни.'
        ],
        steps: [
          'Виконайте `show install summary`, щоб зафіксувати поточну зафіксовану версію та змінну `boot system`.',
          'Запустіть `install remove inactive` та (на C9300) `show xfsu eligibility` для перевірки обмежень FPGA та STP.',
          'Виконайте `install add file flash:<target>.bin activate` (без `commit`) і простежте таймер auto-abort у `show install summary`.',
          'Запустіть `install rollback to base` (або `install abort`), щоб перевірити автоматичне детерміноване повернення до початкового образу.'
        ]
      }
    },
    'campus-stp-lacp-fhrp': {
      title: 'RSTP/MST, захист від петель, LACP та зміцнення HSRP/VRRP',
      overview: 'Навіть у сучасних кампусах петлі Layer 2 на краю мережі, несанкціоновані комутатори, асиметричне хешування Port-Channel або повільне перемикання FHRP можуть паралізувати цілі будівлі. Зміцнення Rapid PVST+/MST, захист граничних портів, швидкі таймери LACP і HSRP/VRRP з BFD — обов’язкова гігієна для кожного Senior Network Engineer.',
      keyConcepts: [
        {
          term: 'Rapid PVST+ проти MSTP (802.1s)',
          detail: 'Rapid PVST+ запускає окремий екземпляр STP на кожен VLAN (простота, але високе навантаження на CPU при >128 VLAN); MSTP групує VLAN у декілька екземплярів (масштабований стандарт IEEE, вимагає ідентичного імені регіону, ревізії та таблиці відповідності VLAN-до-інстансу).'
        },
        {
          term: 'BPDU Guard проти Root Guard',
          detail: 'BPDU Guard (на портах доступу) миттєво переводить порт у `err-disable` при отриманні БУДЬ-ЯКОГО BPDU (блокує несанкціоновані комутатори). Root Guard (на даунлінках рівня розподілу) блокує кращі BPDU (`root-inconsistent`), захищаючи позицію Root Bridge без вимкнення нижчих комутаторів.'
        },
        {
          term: 'Loop Guard проти UDLD Aggressive',
          detail: 'Loop Guard запобігає переходу портів Alternate/Root у стан Forwarding при припиненні надходження BPDU (односпрямований лінк). UDLD Aggressive активно надсилає проби Layer 2 і блокує односпрямовані мідні чи оптичні лінки на фізичному/port-channel рівні.'
        },
        {
          term: 'Storm Control',
          detail: 'Апаратний обмежувач швидкості на вхідних інтерфейсах для широкомовного, мультикаст- або невідомого юнікаст-трафіку (`level pps` або `%`) з опцією `action shutdown` чи `action trap` для стримування штормів NIC/ARP.'
        },
        {
          term: 'HSRP v2 / VRRPv3 + BFD',
          detail: 'Протоколи резервування першого кроку в парі з субсекундним BFD (`bfd` на SVI) та відстеженням інтерфейсів/IP-SLA (`track 10 decrement 20`) зменшують час перемикання з 3–10 секунд до ~150 мс.'
        }
      ],
      architectureDetails: [
        'Завжди глобально налаштовуйте `spanning-tree portfast edge default` та `spanning-tree portfast edge bpduguard default` на комутаторах доступу, а потім явно вимикайте PortFast на транкових аплінках (режим trunk автоматично вимикає edge PortFast).',
        'Увімкніть `errdisable recovery cause` для `bpduguard`, `udld`, `psecure-violation` та `storm-control` з розумним `errdisable recovery interval 300`, щоб тимчасові петлі самовідновлювалися після відключення зайвого патч-корда — при цьому сигналізуючи через Syslog/SNMP/MDT.',
        'Налаштуйте глобально `port-channel load-balance src-dst-mixed-ip-port` на Catalyst 9000, щоб L4-порти + L3 IP рівномірно розподіляли трафік між лінками (стандартний `src-dst-ip` або `src-mac` призводить до поляризації при маршрутизації між двома фаєрволами або NAT-шлюзами).',
        'Завжди використовуйте LACP (`channel-group X mode active`) з обох боків Port-Channel — ніколи `mode on` (статичний EtherChannel не перевіряє сусіда і мовчки створює петлі або втрати при помилці комутації). На критичних аплінках застосовуйте `lacp rate fast` (1 с hello, 3 с таймаут).',
        'У HSRP v2 (`standby version 2`) суміщуйте Root Bridge Spanning Tree (`priority 4096` / `8192`) з активним шлюзом HSRP (`priority 110`, `preempt delay minimum 60`), щоб уникнути неоптимальних L2-петльових маршрутів через міжрозподільчі лінки.'
      ],
      cliTitles: [
        'Бойове зміцнення доступу Catalyst 9300 та розподілу 9500'
      ],
      troubleshooting: [
        {
          symptom: 'Широкомовний шторм насичує VLAN доступу попри налаштований Storm Control',
          causes: [
            'Поріг Storm Control задано занадто високо (наприклад, 50% на порту 10G пропускає 5 Gbps широкомовного трафіку, що забиває порти доступу 1G).',
            'Трафік є Unknown Unicast (переповнення MAC-таблиці або асиметрична маршрутизація), тоді як Storm Control фільтрує лише broadcast.'
          ],
          resolution: [
            'Знизьте пороги Storm Control до `1.00`–`5.00` відсотка (або значень `pps` за базовою лінією) і додайте `storm-control unicast level` на портах серверів/VM.',
            'Перевірте `show storm-control` та `show spanning-tree detail | include IEEE|changes|from` для пошуку джерела Topology Change Notification (TCN).'
          ]
        },
        {
          symptom: 'Учасник Port-Channel перебуває у стані `(I)` Stand-alone або `(s)` Suspended',
          causes: [
            'Віддалений комутатор налаштовано в `mode on`, тоді як локальний у `mode active` (таймаут LACP без PDU).',
            'Невідповідність швидкості, дуплексу, native VLAN або списку дозволених VLAN між учасниками бандлу.'
          ],
          resolution: [
            'Виконайте `show etherchannel summary`, `show lacp neighbor` та `show lacp internal` для перевірки обміну LACP PDU.',
            'Перевірте ідентичність конфігурації на всіх портах бандлу та встановіть `mode active` на обох сторонах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в кампусі L2 активний HSRP та Spanning Tree Root Bridge мають перебувати на одному й тому ж комутаторі розподілу?',
          a: 'Якщо Distribution-A є активним шлюзом HSRP для VLAN 10, але Distribution-B є STP Root Bridge, аплінки від комутаторів доступу до Distribution-A можуть бути заблоковані STP. Трафік клієнта піде за маршрутом Access -> Distribution-B (Root) -> міжрозподільчий лінк -> Distribution-A (HSRP Active), марнуючи смугу peer-лінку та додаючи затримку.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається в MSTP, якщо на одному комутаторі таблиця відповідності VLAN-до-інстансу не збігається із сусідами?',
          a: 'Комутатор з іншим хешем конфігурації MST випадає з регіону MST і поводиться як окремий граничний комутатор CST/IST. Оскільки MST сприймає міжрегіональні лінки як єдину межу Common Spanning Tree (CST), це може несподівано заблокувати цілі транки або змінити трафік.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Захист від петель у кампусі та субсекундне перемикання HSRP',
        objectives: [
          'Перевірити спрацьовування BPDU Guard err-disable та автоматичне відновлення при підключенні стороннього комутатора до порту доступу.',
          'Виміряти збіжність HSRP v2 з відстеженням BFD та без нього.'
        ],
        steps: [
          'Налаштуйте Rapid PVST+, глобальний `portfast edge bpduguard default` та `errdisable recovery cause bpduguard` на комутаторі доступу.',
          'Підключіть інший комутатор, що надсилає BPDU, до порту доступу; переконайтеся, що `show interfaces status err-disabled` спрацьовує миттєво.',
          'Налаштуйте HSRP v2 + `standby bfd` між двома SVI розподілу і запустіть неперервний ping з хоста, вимкнувши активний інтерфейс розподілу.'
        ]
      }
    },
    'routed-access-vs-l2-access': {
      title: 'Routed Access (L3 до краю) проти традиційного L2 Access',
      designBrief: 'Термінуйте VLAN SVI локально на стеках доступу Catalyst 9300 з аплінками /31 OSPF/BGP та апаратним BFD, щоб прибрати блокування STP між доступом і розподілом, задіяти повну смугу ECMP та ізолювати широкомовні домени — з урахуванням ліміту маршрутів Network Essentials і вимог L2-суміжності.',
      overview: 'Підхід Routed Access опускає маршрутизацію Layer 3 безпосередньо на стек доступу Catalyst 9300, термінуючи VLAN локально на рівні доступу. Це усуває Spanning Tree між доступом і розподілом, відкриває повну смугу Equal-Cost Multi-Path (ECMP) на аплінках та забезпечує субсекундну збіжність BFD.',
      keyConcepts: [
        {
          term: 'Routed Access (L3 Access)',
          detail: 'Комутатор доступу тримає шлюзи за замовчуванням SVI локально; аплінки до комутаторів розподілу/ядра є маршрутизованими L3-лінками `/30` або `/31` під OSPF, EIGRP чи BGP.'
        },
        {
          term: 'Нульові міжкомутаторні петлі STP',
          detail: 'Оскільки аплінки є маршрутизованими портами Layer 3 (`no switchport`), BPDU не переходять між шафами доступу та розподілом — що усуває шторми TCN і заблоковані резервні аплінки.'
        },
        {
          term: 'Повне використання ECMP',
          detail: 'Обидва аплінки від стеку доступу до двох комутаторів розподілу форвардять трафік одночасно через ECMP, замість того щоб 50% пропускної здатності простоювали в стані STP Blocking.'
        },
        {
          term: 'Локалізація VLAN',
          detail: 'VLAN локалізуються в межах кожної шафи доступу замість розтягування між будівлями, зменшуючи широкомовні домени та ізолюючи збої ARP/DHCP до одного IDF.'
        }
      ],
      architectureDetails: [
        'У Routed Access використовуйте мережі `/31` (RFC 3021) на аплінках з `ip ospf network point-to-point` (пропускає вибори DR/BDR, прискорюючи збіжність сусідства) у парі з `bfd interval 50 min_rx 50 multiplier 3`.',
        'Catalyst 9300 потребує ліцензії Network Advantage (або Essentials для базового OSPF з обмеженням маршрутів — завжди перевіряйте ліміт у 1000 маршрутів на Essentials проти повного OSPF/BGP/VRF на Network Advantage!).',
        'Обмеження чистого Routed Access: неможливо розтягнути один VLAN/підмережу між кількома шафами для застарілих контролерів OT/BMS, мережевих принтерів із фіксованою L2-суміжністю або старих схем NAC із централізованим шлюзом — саме цю проблему вирішує SD-Access (оверлей VXLAN поверх маршрутизованого андерлею).',
        'Архітектура та пояснення для співбесіди: Routed Access переносить межу STP безпосередньо на порти доступу (`PortFast` + `BPDU Guard`), тоді як аплінки в бік розподілу працюють як маршрутизовані лінки L3 ECMP `no switchport` (`ip cef load-sharing algorithm include-ports source destination` усуває поляризацію потоків). На співбесідах розрізняють чистий L3 Routed Access та EVPN/SD-Access за критерієм потреби мобільності підмереж між шафами.',
        'Передумови: перевірте глобально `ip routing` та `ip cef`, узгодьте однаковий `auto-cost reference-bandwidth 100000` (або `1000000` для ядер 400G) на кожному вузлі OSPF, налаштуйте `ip helper-address` на кожному локальному SVI в IDF і переконайтеся, що пули DHCP та політики ISE/NAC підтримують окремі підмережі на шафу.',
        'Платформні обмеження: Catalyst 9300 (`UADP 2.0`) масштабується до ~32K–64K маршрутів IPv4 FIB залежно від `sdm prefer` (`Network Essentials` обмежує OSPF/EIGRP до 1000 маршрутів / stub-режиму; повний OSPF/BGP/VRF-Lite потребує `Network Advantage`) і ~128–256 апаратних сесій BFD, тоді як ядра розподілу Catalyst 9500/9500X (`UADP 3.0` / `Silicon One Q200`) тримають 256K–2M+ маршрутів FIB і вищу щільність BFD, а Catalyst 8300/ASR1000 (`QFP`) обслуговують багатомільйонні таблиці агрегації WAN із глибоким HQoS/шифруванням.',
        'Попередження про операційний ризик: переведення аплінків у `no switchport` миттєво розриває будь-які VLAN, розтягнуті між шафами IDF для контролерів BMS/OT чи старих пристроїв; невідповідність масок `/31` проти `/30` блокує сусідство OSPF, а неузгоджений `auto-cost reference-bandwidth` непомітно скеровує трафік через один аплінк або нерівно балансує 1G та 25G.',
        'Детермінований відкат: до перемикання збережіть шаблони транкових аплінків і HSRP SVI на рівні розподілу. Для детермінованого відкату шафи вимкніть локальні `interface Vlan` SVI на стеку доступу, поверніть обидва аплінки у `switchport mode trunk` із базовим списком VLAN і знову активуйте централізовані шлюзи HSRP SVI на комутаторах розподілу.'
      ],
      cliTitles: [
        'Шаблон Routed Access аплінка та локального SVI на Catalyst 9300',
        'Верифікація Routed Access OSPF ECMP, BFD та CEF'
      ],
      expected: 'Simulated evidence: `show ip ospf neighbor` підтверджує обидва аплінки `/31` у стані `FULL/  -` без виборів DR/BDR, `show bfd neighbors details` перевіряє апаратні сесії `Up` (`50 ms x 3`) для OSPF, а `show ip route 0.0.0.0` встановлює рівноцінні маршрути через `TwentyFiveGigE1/1/1` і `TwentyFiveGigE2/1/1`.',
      comparisonTable: {
        title: 'Компроміси архітектур кампусу',
        headers: ['Критерій проєктування', 'Традиційний L2 Access (STP + HSRP)', 'Routed Access (L3 ECMP)', 'Cisco SD-Access (LISP/VXLAN)'],
        rows: [
          ['Використання аплінків', '50% заблоковано STP (якщо немає SVL/vPC)', '100% активно через L3 ECMP', '100% активно через маршрутизований андерлей ECMP'],
          ['Радіус ураження STP', 'Увесь блок розподілу / будівля', 'Лише один стек доступу', 'Лише окремий порт/edge доступу'],
          ['Швидкість збіжності', '1–3 секунди (RSTP + HSRP/BFD)', '< 200 мс (OSPF/BGP + BFD)', '< 200 мс андерлей + LISP Pub/Sub'],
          ['Мобільність підмереж / L2-розтягування', 'Нативно в межах L2-домену', 'Не підтримується (IP змінюється в кожному IDF)', 'Безшовний Anycast Gateway по всьому сайту'],
          ['Ліцензування та складність', 'Network Essentials · Проста', 'Network Advantage · Середня', 'DNA Advantage + Catalyst Center · Висока']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Асиметрична маршрутизація або один аплінк не використовується на комутаторі Routed Access',
          causes: [
            'Невідповідність вартості інтерфейсів OSPF (наприклад, аплінки 10G проти 25G без уніфікованого `auto-cost reference-bandwidth 100000`, коли стандартні 100 Mbps дають вартість 1 для 1G/10G/25G!).'
          ],
          resolution: [
            'Задайте `auto-cost reference-bandwidth 100000` (100 Gbps) узгоджено на ВСІХ маршрутизаторах і комутаторах.',
            'Перевірте рівноцінні шляхи через `show ip route 0.0.0.0` та `show ip cef 0.0.0.0`.'
          ]
        },
        {
          symptom: 'Аплінк OSPF затримується на 40 секунд у `2WAY`/`EXSTART` або BFD не реєструється на щойно переведеному порту `/31`',
          causes: [
            'На одному боці лінку пропущено `ip ospf network point-to-point` (режим Broadcast запускає 40-секундний Wait Timer DR/BDR і створює невідповідність типу мережі) або з іншого боку задано маску `/30` замість `/31`.'
          ],
          resolution: [
            'Перевірте через `show ip ospf interface TwentyFiveGigE1/1/1`, що встановлено `Network Type POINT_TO_POINT` та узгоджені маски `/31` (`255.255.255.254`) з обох боків.',
            'Підтвердьте, що `bfd interval 50 min_rx 50 multiplier 3` задано безпосередньо на фізичному порту `no switchport` і `show bfd neighbors` показує `Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартний OSPF reference bandwidth (100 Mbps) ламає інженерію ECMP у сучасних кампусах 10G/25G/100G?',
          a: 'За стандартного reference bandwidth 100 Mbps інтерфейси 1G, 10G, 25G та 100G обчислюють однакову вартість OSPF, рівну 1 (`100/bandwidth`, мінімум 1). OSPF помилково балансуватиме трафік порівну між резервним лінком 1G і основним 100G. Налаштування `auto-cost reference-bandwidth 100000` (або `1000000` для ядер 400G/800G) гарантує точну диференціацію швидкостей.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ліцензія Catalyst 9300 Network Essentials обмежує розгортання OSPF/EIGRP Routed Access порівняно з Network Advantage і коли виручає сумаризація на рівні розподілу?',
          a: 'На Catalyst 9300 ліцензія `Network Essentials` обмежує динамічну маршрутизацію до stub/базового OSPF та EIGRP із жорстким лімітом у 1000 маршрутів і виключає повний BGP, VRF-Lite та мульти-VRF маршрутизацію. Якщо кампус інжектить тисячі філіальних або SD-WAN префіксів в Area 0, стеки Essentials упираються в ліміт ліцензії. Сумаризація на ABR розподілу (`area <id> range` або `totally stubby` області) втримує RIB доступу нижче 1000 маршрутів, тоді як повноцінний L3/VRF/BGP потребує `Network Advantage`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому аплінки Routed Access на Catalyst 9300 мають поєднувати підмережі /31 (RFC 3021) із `ip ospf network point-to-point` замість стандартного режиму /30 Broadcast Ethernet?',
          a: 'Стандартний режим Broadcast змушує чекати 40-секундний Wait Timer виборів DR/BDR під час старту та наповнює LSDB зайвими Type-2 Network LSA для кожного транзитного лінку. Перехід на `ip ospf network point-to-point` повністю прибирає вибори DR/BDR і Type-2 LSA, а адресація `/31` подвоює ефективність використання транзитних IP-адрес без широкомовного домену.',
          difficulty: 'Senior'
        },
        {
          q: 'Як під час переходу будівлі на Routed Access безпечно обслуговувати застарілі контролери OT/BMS або принтери зі статичними IP, що вимагають L2-зв’язності між шафами, не відкочуючи кампус до Spanning Tree?',
          a: 'Чистий Routed Access локалізує кожну підмережу на своєму стеку IDF і не може розтягнути один L2-домен через маршрутизовані аплінки. Для систем OT/BMS чи фіксованих пристроїв із потребою мобільності між шафами розгортайте вибірковий оверлей VXLAN/EVPN або фабрику Cisco SD-Access поверх маршрутизованого андерлею (із Anycast Gateway між шафами) або ізолюйте ці пристрої в окремий VRF/VLAN без повернення всього кампусу до STP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Переведення L2-аплінків у Routed Access із /31 та BFD',
        objectives: [
          'Мігрувати комутатор доступу з подвійним підключенням від L2 trunk + HSRP до L3 ECMP з OSPF point-to-point і BFD.'
        ],
        steps: [
          'Налаштуйте IP-адреси `/31` на обох аплінках доступу та відповідних портах розподілу.',
          'Увімкніть OSPF area 0 з `auto-cost reference-bandwidth 100000`, `ip ospf network point-to-point` та `bfd all-interfaces`.',
          'Перевірте два рівноцінні next-hop у `show ip route` та виміряйте перемикання (<200 мс) при вимкненні одного аплінка.'
        ]
      }
    },
    'sda-lisp-vxlan-architecture': {
      title: 'Площина керування SD-Access (LISP Pub/Sub), площина даних VXLAN та Anycast Gateway',
      designBrief: 'Порівняйте кампусну архітектуру Cisco SD-Access LISP Pub/Sub + VXLAN-GPO (24-бітний VNID та 16-бітний SGT) із фабрикою Data Center Nexus VXLAN BGP EVPN: спільна інкапсуляція UDP 4789 НЕ означає еквівалентність площини керування і вимагає трансляції Border у стандартний IP/VRF-Lite або BGP.',
      expected: 'Simulated evidence (Device tested: 0): `show lisp session` показує активні сесії `Up` TCP/TLS Pub/Sub до вузлів CP, `show lisp eid-table` знаходить EID->RLOC, а `show cts role-based counters` підтверджує спрацьовування SGT у VXLAN-GPO (на відміну від маршрутів MP-BGP EVPN Type-2/5).',
      overview: 'Cisco SD-Access перетворює кампус на автоматизовану фабрику LISP/VXLAN під керуванням Catalyst Center (раніше DNA Center). На відміну від EVPN-VXLAN у ЦОД, SD-Access використовує LISP (зокрема сучасний LISP Pub/Sub у Catalyst Center 2.3.7 + IOS-XE 17.12/17.15) для динамічного пошуку кінцевих пристроїв та VXLAN-GPO для наскрізної передачі метаданих Virtual Network (VN) і TrustSec Security Group Tag (SGT).',
      keyConcepts: [
        {
          term: 'Fabric Edge Node (xTR)',
          detail: 'Комутатор доступу (C9200/C9300), що працює як LISP Ingress/Egress Tunnel Router (ITR/ETR) і VXLAN VTEP. Термінує клієнтів, тримає Distributed Anycast Gateway і застосовує політики SGT.'
        },
        {
          term: 'Fabric Control Plane Node (CP / MS-MR)',
          detail: 'Зазвичай C9500/C9600, що зберігає Host Tracking Database (HTDB) і зіставляє Endpoint ID (EID: IPv4/IPv6/MAC) з Routing Locators (RLOC: Loopback0 вузла Edge).'
        },
        {
          term: 'LISP Pub/Sub (Publish/Subscribe)',
          detail: 'Сучасний режим LISP в SD-Access, що замінює стару модель pull-only/LISP-BGP на межі. Вузли Edge і Border підписуються на префікси/VN у Control Plane вузлів, забезпечуючи субсекундні оновлення при роумінгу та обробку тихих хостів.'
        },
        {
          term: 'Fabric Border Node (Internal / External / Anywhere)',
          detail: 'Шлюз, що з’єднує фабрику SD-Access із зовнішніми нефабричними мережами (WAN, ЦОД, Інтернет) через BGP/VRF-Lite або SD-Access Transit, транслюючи LISP/VXLAN у стандартну IP-маршрутизацію.'
        },
        {
          term: 'VXLAN-GPO (Group Policy Option)',
          detail: 'Варіант інкапсуляції VXLAN, який переносить 24-бітний VNID (для макросегментації / ізоляції VRF) ТА 16-бітний SGT (для мікросегментації) всередині зовнішнього заголовка UDP 4789.'
        }
      ],
      architectureDetails: [
        'Андерлей: Catalyst Center LAN Automation використовує PnP + IS-IS (Level-2) із маршрутизованими лінками `/30` або `/31` та RLOC на Loopback0 (`ip mtu 9100` jumbo MTU обов’язковий для 50-байтового заголовка VXLAN-GPO без фрагментації).',
        'Шлях пакета Data Plane: Хост A (VN=Corp, SGT=10) на Edge-1 надсилає трафік Хосту B (VN=Corp, SGT=20) на Edge-2. Edge-1 перевіряє локальний LISP map-cache; якщо запису немає, надсилає LISP Map-Request до CP Node, отримує RLOC Edge-2, інкапсулює кадр у VXLAN-GPO (VNID=4099, SGT=10) і передає через андерлей IS-IS.',
        'Anycast Gateway: Кожен Fabric Edge Node налаштовує абсолютно однакову IP-адресу SVI та віртуальний MAC у межах усього Fabric Site для кожної підмережі/VN. Пристрої безшовно переміщуються між шафами (по дроту чи через Fabric-enabled C9800 WLC) без зміни IP або шлюзу.',
        'Макро- проти Мікросегментації: Virtual Networks (VN) відображаються 1:1 у VRF (L3-ізоляція — зв’язок можливий лише через зовнішній фаєрвол або Extranet VN). SGT застосовують рольові SGACL всередині VN через матрицю TrustSec.',
        'Fabric Wireless: Контролер Cisco Catalyst 9800 WLC реєструє бездротових клієнтів у Control Plane Node (CP), тоді як точки доступу будують тунелі керування CAPWAP до WLC і тунелі даних VXLAN напряму до локального комутатора Fabric Edge (розподілена площина даних).'
      ],
      cliTitles: [
        'Команди верифікації SD-Access Edge та LISP в IOS-XE 17.15'
      ],
      troubleshooting: [
        {
          symptom: 'Трафік між дротовими хостами в різних шафах пропадає при розмірі пакета > 1450 байтів',
          causes: [
            'Комутатор андерлею або проміжний лінк не має jumbo MTU (>= 1550 / 9100 байтів), через що пакети VXLAN із прапорцем DF відкидаються.'
          ],
          resolution: [
            'Перевірте `system mtu 9100` (або `mtu 9100` на маршрутизованих лінках) наскрізно на всіх комутаторах Edge, Intermediate, Control Plane та Border.',
            'Перевірте шлях андерлею командою `ping <remote-rloc> source loopback0 size 1600 df-bit`.'
          ]
        },
        {
          symptom: 'Тихий хост (наприклад, принтер або пристрій IoT зі статичним IP) недоступний ззовні свого комутатора Edge',
          causes: [
            'Хост давно не надсилав ARP/DHCP/трафіку, тому Edge не зареєстрував його EID у LISP Control Plane, або `lisp mobility` dynamic-eid пропустив його.'
          ],
          resolution: [
            'Перевірте `show lisp instance-id <id> ipv4 database` на Edge та `show lisp site` на вузлі Control Plane.',
            'Переконайтеся, що `ip device tracking` / `device-tracking` та ARP gleaning активні на Edge SVI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco SD-Access використовує LISP + VXLAN-GPO у кампусі замість BGP EVPN?',
          a: 'Кампусні мережі мають високу динаміку роумінгу клієнтів (ноутбуки/телефони між AP і портами) і потребують нативної мікросегментації SGT. LISP застосовує модель довідника pull/pub-sub (лише Edge-комутатори, що активно спілкуються з EID, кешують його прив’язку, економлячи TCAM на бюджетних комутаторах доступу), а VXLAN-GPO нативно несе 16-бітний TrustSec SGT у заголовку. BGP EVPN розповсюджує всі MAC/IP-маршрути на всі VTEP, що краще підходить для ЦОД Spine-Leaf.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Трасування роздільної здатності LISP EID-to-RLOC та VXLAN-GPO',
        objectives: [
          'Перевірити сесії LISP Pub/Sub, заповнення map-cache та тегування SGT у VXLAN-GPO між двома вузлами Fabric Edge.'
        ],
        steps: [
          'Перевірте `show lisp session` на Edge-1 і Border-1, щоб упевнитися, що TCP/TLS сесії до Control Plane Node мають стан `Up`.',
          'Запустіть ping з Host-1 (Edge-1) до Host-2 (Edge-2) в одній VN.',
          'Перевірте `show lisp eid-table vrf <VN> ipv4 map-cache` на Edge-1 для перегляду запису EID->RLOC та `show cts role-based counters` для підтвердження лічильників політик SGT.'
        ]
      }
    },
    'vpc-architecture-failure-modes': {
      title: 'Nexus 9000 vPC: Peer-Link, Keepalive, Orphan Ports, Peer-Gateway та Auto-Recovery',
      designBrief: 'Спроєктуйте відмовостійкий домен Nexus 9000 vPC із розділенням незалежних площин керування, позасмуговим Peer-Keepalive, захистом від петель на Peer-Link, захистом orphan-портів і детермінованими таймерами відновлення (див. також модуль vPC Mastery у nexus-dc-masterclass).',
      overview: 'На відміну від StackWise Virtual, Cisco vPC зберігає дві повністю незалежні площини керування NX-OS (два окремі екземпляри STP, дві таблиці маршрутизації, незалежні оновлення), але представляє нижчим пристроям єдиний логічний Port-Channel. Розуміння кожного параметра vPC — особливо Peer-Gateway, Orphan Ports та правила vPC Loop Avoidance — критично важливе для співбесід на Nexus 9000 та експлуатації ЦОД.',
      keyConcepts: [
        {
          term: 'vPC Peer-Link',
          detail: 'Виділений транк L2 Port-Channel (щонайменше 2 порти 10G/25G/40G/100G), що переносить трафік Cisco Fabric Services over Ethernet (CFSoE) для синхронізації MAC/ARP/IGMP, STP BPDU та трафік для односторонніх orphan-портів або при відмові лінків.'
        },
        {
          term: 'vPC Peer-Keepalive Link',
          detail: 'Позасмуговий L3 heartbeat-лінк (UDP-порт 3200 через `mgmt0` або виділений L3 VRF — НІКОЛИ не маршрутизується через Peer-Link!), який слугує виключно для розрізнення падіння сусіда та обриву Peer-Link.'
        },
        {
          term: 'vPC Loop Avoidance Rule',
          detail: 'Апаратне правило: кадр, що надійшов на комутатор через vPC Peer-Link, НЕ МОЖЕ бути відправлений у локальний член-порт vPC (якщо тільки цей член-порт не перебуває в стані down на віддаленому сусіді). Запобігає дублікатам пакетів і петлям.'
        },
        {
          term: 'Orphan Ports',
          detail: 'Пристрої/порти без vPC, підключені лише до ОДНОГО вузла vPC. При падінні Peer-Link вторинний вузол блокує свої vPC-порти, залишаючи orphan-порти вразливими без команди `vpc orphan-port suspend`.'
        },
        {
          term: 'Peer-Gateway',
          detail: 'Дозволяє кожному вузлу vPC виступати активним L3-маршрутизатором для пакетів, адресованих на MAC-адресу маршрутизатора ІНШОГО вузла vPC — усуваючи зайвий перетин Peer-Link і відкидання за правилом loop-avoidance при роботі з NAS/балансувальниками (NetApp/F5).'
        }
      ],
      architectureDetails: [
        'Вибір ролей: менший `role priority` (за замовчуванням 32667) виграє Primary; при рівності перемагає менший системний MAC. Роль НЕ є преемптивною: якщо Primary перезавантажився і повернувся, Operational Secondary залишається Operational Primary до власного збою.',
        'Сценарій відмови Peer-Link: якщо Peer-Link падає при живому Peer-Keepalive, Operational Secondary миттєво вимикає всі свої порти vPC (та SVI/L3 інтерфейси, якщо не задано `dual-active exclude interface-vlan`) для запобігання петлям dual-active.',
        'Сценарій Split-Brain: якщо СПОЧАТКУ падає Peer-Keepalive, а ПОТІМ падає Peer-Link, жоден комутатор не знає, чи живий сусід. Обидва залишаються активними як Primary — виникає класичний L2/L3 split-brain.',
        'Peer-Switch (`peer-switch`): синхронізує STP Bridge ID між обома вузлами vPC, щоб нижчі комутатори бачили єдиний Root Bridge без перезбіжності STP під час перезапуску вузла.',
        'Auto-Recovery (`auto-recovery`, за замовчуванням 240 с): якщо обидва комутатори втратили живлення і завантажився ЛИШЕ один (і Peer-Link, і Peer-Keepalive впали), вцілілий комутатор підніме порти vPC через 240 секунд замість повної зупинки ЦОД.',
        'Delay Restore (`delay restore 150` / `delay restore interface-vlan 15`): утримує порти vPC у стані down після перезавантаження вузла, доки не зійдеться маршрутизація (OSPF/BGP) і не стабілізуються SVI, запобігаючи втраті зворотного трафіку.'
      ],
      cliTitles: [
        'Промислова конфігурація домену vPC на Nexus 9000',
        'Команди перевірки стану та здоров’я vPC'
      ],
      expected: 'Simulated evidence (Device tested: 0): `show vpc brief` показує сформоване сусідство Peer та живий Peer-Keepalive у `vrf management`, `show vpc role` чітко розрізняє Operational Primary і Secondary (без преемптивності), а `show vpc orphan-ports` підтверджує захист односторонніх портів через `vpc orphan-port suspend`.',
      troubleshooting: [
        {
          symptom: 'Трафік від Load Balancer / NAS дропається при потраплянні на Secondary вузол vPC',
          causes: [
            'У домені vPC відсутній `peer-gateway`; NAS надсилає зворотні L3-пакети напряму на фізичний MAC Peer-1, але через LACP-хешування потрапляє на Peer-2, що змушує Peer-2 пересилати пакет через Peer-Link під дію дропу vPC Loop Avoidance.'
          ],
          resolution: [
            'Увімкніть `peer-gateway` усередині `vpc domain <id>` на ОБОХ вузлах vPC (та додайте `layer3 peer-router`, якщо протоколи маршрутизації працюють поверх vPC SVI).'
          ]
        },
        {
          symptom: 'Активно-активна маршрутизація дропає пакети через vPC при пірингу OSPF/BGP поверх vPC VLAN',
          causes: [
            'Маршрутизація поверх vPC до зовнішнього L3-маршрутизатора без `layer3 peer-router` спричиняє помилки TTL/MAC або транзиту через Peer-Link на NX-OS.'
          ],
          resolution: [
            'Найкраща практика: запускайте L3-маршрутизацію на виділених не-vPC лінках P2P (`no switchport`). Якщо маршрутизація через vPC SVI неминуча, налаштуйте `layer3 peer-router` у `vpc domain` на обох вузлах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть правило vPC Loop Avoidance Rule і чому сервер із подвійним підключенням все ж отримує трафік від orphan-порту, якщо його локальний лінк до Peer-1 впав.',
          a: 'Правило vPC Loop Avoidance забороняє пакету, отриманому через vPC Peer-Link, виходити через локальний член-порт vPC. Зазвичай orphan-порт на Peer-1 шле трафік на Peer-1, який напряму доставляє його серверу. Якщо локальний лінк Peer-1 до сервера впав, Peer-1 пересилає кадр через Peer-Link на Peer-2; оскільки відповідний порт vPC сервера на Peer-1 перебуває в стані down, NX-OS динамічно знімає заборону loop avoidance для цього vPC на Peer-2.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому лінк vPC Peer-Keepalive НІКОЛИ не повинен проходити через vPC Peer-Link?',
          a: 'Якщо Peer-Keepalive передається через Peer-Link, одиничний збій Peer-Link одночасно вбиває і Peer-Link, і Peer-Keepalive — спричиняючи dual-active split-brain, коли жоден вузол не здатен визначити, чи інший вимкнений, чи просто ізольований.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перемикання vPC, блокування Orphan-портів та перевірка Peer-Gateway',
        objectives: [
          'Розгорнути пару Nexus 9000 vPC із `peer-switch`, `peer-gateway`, `auto-recovery` та `vpc orphan-port suspend`.'
        ],
        steps: [
          'Перевірте через `show vpc brief`, що сусідство Peer сформовано, а Peer-Keepalive живий у `vrf management`.',
          'Переконайтеся за `show vpc role`, хто є Operational Primary, а хто Secondary.',
          'Вимкніть Port-Channel Peer-Link на Secondary комутаторі; спостерігайте миттєве призупинення vPC-портів і портів `vpc orphan-port suspend` на Secondary, поки Primary продовжує форвардинг.'
        ]
      }
    },
    'vpc-consistency-checks': {
      title: 'Перевірки узгодженості vPC Type-1 проти Type-2 та відновлення після Split-Brain',
      designBrief: 'Розрізняйте глобальні, інтерфейсні та по-VLAN перевірки узгодженості Type-1 vPC і приховані розбіжності Type-2 у списку дозволених VLAN на транку та розробіть детермінований план відновлення після split-brain.',
      overview: 'Одна з найважливіших тем траблшутингу на Nexus 9000 — перевірки узгодженості vPC Consistency Checks. Невідповідність Type-1 миттєво призупиняє vPC або VLAN, тоді як невідповідність Type-2 лише тихо пише попередження в syslog, активно втрачаючи трафік.',
      keyConcepts: [
        {
          term: 'Type-1 Consistency Check',
          detail: 'Критичні параметри, що ПОВИННІ збігатися між вузлами vPC. Глобальна невідповідність Type-1 призупиняє ВСІ vPC на Secondary; інтерфейсна невідповідність Type-1 призупиняє конкретний vPC (з `graceful consistency-check` — лише на Secondary).'
        },
        {
          term: 'Type-2 Consistency Check',
          detail: 'Параметри, які при розбіжності генерують лише попередження syslog (`%VPC-2-VPC_CONSISTENCY_CHECK_FAILED`), але НЕ призупиняють vPC — найчастіше розбіжність списку `switchport trunk allowed vlan`.'
        },
        {
          term: 'Graceful Consistency-Check',
          detail: 'Увімкнено за замовчуванням у сучасному NX-OS; гарантує, що при невідповідності Type-1 vPC призупиняється лише на Secondary, тоді як Primary продовжує форвардинг без тотального простою.'
        }
      ],
      architectureDetails: [
        'Типові тригери Global Type-1: режим STP (`rapid-pvst` проти `mst`), STP Bridge Assurance (`spanning-tree port type network` на не-peer-link портах), політики QoS черг та невідповідність LACP system-priority.',
        'Типові тригери Interface Type-1: швидкість/дуплекс інтерфейсу, режим порту (`access` проти `trunk`), Native VLAN ID, розмір MTU та тип порту STP (`edge` проти `normal`).',
        'Чому Type-2 (`allowed vlan`) небезпечний: припустимо, VLAN 50 створено і дозволено на Peer-1 vPC 20, але забуто на Peer-2 vPC 20. Сам vPC залишається UP (`Type-2`), тому сервер хешує 50% пакетів VLAN 50 на Peer-2 — який мовчки їх дропає!',
        'Виняток узгодженості VLAN: якщо на інтерфейсі VLAN відсутній у транку Peer-Link або має розбіжність STP, vPC призупиняє ЛИШЕ цей VLAN на vPC (`show vpc` показує `VLANs suspended`), а не весь Port-Channel.'
      ],
      cliTitles: [
        'Інспекція параметрів узгодженості vPC Type-1 та Type-2'
      ],
      expected: 'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` та `show vpc consistency-parameters interface port-channel 21` показують збіг значень Local і Peer (`success`), тоді як розбіжність Type-2 `Allowed VLANs` залишає vPC у стані UP із записом попередження в syslog.',
      comparisonTable: {
        title: 'Перевірки узгодженості vPC Type-1 та Type-2',
        headers: ['Категорія', 'Приклади параметрів', 'Дія при розбіжності', 'Операційний ризик'],
        rows: [
          ['Type-1 (Global)', 'Режим STP, Bridge Assurance, System QoS, конфігурація VXLAN NVE', 'Призупиняє ВСІ vPC на Secondary (за graceful check)', 'Миттєвий перехід трафіку на Primary; втрата 50% смуги'],
          ['Type-1 (Interface)', 'MTU, Native VLAN, режим Access/Trunk, Speed/Duplex, STP Port Type', 'Призупиняє проблемний vPC на Secondary', 'Падіння лінку на Secondary; робота через єдиний Primary'],
          ['Type-1 (Per-VLAN)', 'Відсутній VLAN на Peer-Link або невідповідність стану STP', 'Призупиняє лише проблемні VLAN на vPC', 'Частковий простій окремого VLAN на учаснику vPC'],
          ['Type-2', 'Список Allowed VLAN на транку, SVI IP/HSRP, IGMP snooping', 'ЛИШЕ syslog-попередження; vPC залишається UP', 'Тиха 50% втрата пакетів (blackhole) через хешування!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Періодична 50% втрата пакетів до VM/сервера з подвійним підключенням у щойно доданому VLAN',
          causes: [
            'Новий VLAN додали до `switchport trunk allowed vlan` на vPC Primary та Peer-Link, але пропустили на vPC Secondary (невідповідність Type-2).'
          ],
          resolution: [
            'Виконайте `show vpc consistency-parameters interface port-channel <id>` та порівняйте `Local Value` і `Peer Value` для `Allowed VLANs`.',
            'Додайте відсутній VLAN на порт-канал Secondary та переконайтеся в `Consistency Status: success`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Який збій узгодженості vPC складніше виявити в продакшні — Type-1 чи Type-2 — і чому?',
          a: 'Збій Type-2 (наприклад, розбіжність списків `allowed vlan`) набагато важче виявити, і він спричиняє приховані інциденти. Type-1 вимикає port-channel і породжує чіткі алерти падіння LACP/лінку, тоді як Type-2 залишає vPC у стані UP — викликаючи 50% втрату пакетів щоразу, коли LACP хешує потік на вузол без потрібного VLAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Моделювання та діагностика Type-1 MTU і Type-2 VLAN',
        objectives: [
          'Простежити точну поведінку NX-OS при збоях узгодженості Type-1 проти Type-2.'
        ],
        steps: [
          'Змініть MTU на 9216 лише на Port-Channel 21 вузла Peer-2; перевірте `show vpc` і `show vpc consistency-parameters interface port-channel 21`.',
          'Поверніть MTU, потім додайте VLAN 99 у список дозволених лише на Peer-1; переконайтеся, що vPC лишається UP, а `Allowed VLANs` показує розбіжність `Type 2`.'
        ]
      }
    },
    'vxlan-evpn-underlay-control-plane': {
      title: 'Андерлей VXLAN EVPN, реплікація BUM, маршрути Type-2/Type-5 та Anycast Gateway',
      designBrief: 'Спроєктуйте маршрутизовану фабрику Spine-Leaf VXLAN BGP EVPN на Nexus 9000 (NX-OS 10.4): поєднайте андерлей OSPF/eBGP (MTU 9216) і PIM Anycast RP або Type-3 Ingress Replication із MP-BGP EVPN (`retain route-target all` на Spine RR), Symmetric IRB (L2VNI + L3VNI) та Distributed Anycast Gateway.',
      expected: 'Simulated evidence (Device tested: 0): `show nve peers` показує стан `UP` віддалених VTEP, `show bgp l2vpn evpn route-type 2`/`5` підтверджує імпортовані хост- і префікс-маршрути з RMAC, а `show ip arp suppression-cache detail` верифікує кеш ARP Suppression.',
      overview: 'VXLAN BGP EVPN — галузевий стандарт фабрики ЦОД на Nexus 9000. Він поєднує маршрутизований IP андерлей Spine-Leaf Clos із площиною керування MP-BGP EVPN і площиною даних VXLAN Symmetric Integrated Routing and Bridging (IRB) — забезпечуючи мобільність L2, оптимальну маршрутизацію схід-захід через Distributed Anycast Gateway та мультитенантну ізоляцію VRF.',
      keyConcepts: [
        {
          term: 'Андерлей (OSPF проти eBGP)',
          detail: 'Забезпечує зв’язність між Loopback VTEP листків (`loopback0`) і RP спайнів. OSPF (Area 0, `point-to-point`, MTU 9216) простий у парі з iBGP EVPN; eBGP-андерлей використовує унікальні ASN на кожному Leaf і спільний ASN на Spine з `next-hop-unchanged`.'
        },
        {
          term: 'Anycast RP (PIM ASM) проти Ingress Replication',
          detail: 'Для BUM-трафіку (Broadcast, Unknown Unicast, Multicast): Anycast RP з PIM ASM зіставляє кожен L2VNI з multicast-групою (добре масштабується, потребує PIM в андерлеї); Ingress Replication (`ingress-replication protocol bgp`) використовує маршрути BGP EVPN Type-3 IMET для юнікаст-реплікації без мультикасту в андерлеї.'
        },
        {
          term: 'EVPN Type-2 (MAC/IP) та ARP Suppression',
          detail: 'Анонсує вивчені MAC та пари MAC+IP через MP-BGP EVPN. Дозволяє локальним VTEP відповідати на ARP-запити з локального кешу ARP Suppression замість розсилання ARP по всій фабриці.'
        },
        {
          term: 'EVPN Type-3 (IMET) та Type-5 (IP Prefix)',
          detail: 'Type-3 (Inclusive Multicast Ethernet Tag) будує дерево Ingress Replication для BUM на кожен L2VNI. Type-5 анонсує IP-підмережі/префікси (наприклад, `/24` або зовнішні маршрути Border) безпосередньо в L3VNI.'
        },
        {
          term: 'Symmetric IRB та L3VNI',
          detail: 'Кожен клієнтський VRF має один виділений L3VNI (`associate-vrf`), прив’язаний до транзитного VLAN/SVI. І вхідний, і вихідний Leaf виконують L3-пошук: вхідний Leaf маршрутизує L2VNI -> L3VNI, інкапсулює з Router MAC вихідного Leaf (`rmac`), а вихідний Leaf маршрутизує L3VNI -> цільовий L2VNI.'
        },
        {
          term: 'Distributed Anycast Gateway',
          detail: 'Кожен Leaf із локальним VLAN має ту саму IP-адресу SVI та глобальний `fabric forwarding anycast-gateway-mac` (наприклад, `2020.0000.00aa`). VM завжди звертаються до локального Leaf як першого хопу.'
        }
      ],
      architectureDetails: [
        'Шлях пакета Symmetric IRB (VM-A у VLAN 10 на Leaf-1 -> VM-B у VLAN 20 на Leaf-2 у межах одного Tenant VRF-A): VM-A робить ARP на Anycast Gateway і шле кадр на Leaf-1. Leaf-1 маршрутизує через VRF-A, знаходить EVPN-маршрут хоста (`/32` Type-2 від Leaf-2), що вказує на VTEP IP Leaf-2 з L3VNI 50001 та Router MAC Leaf-2. Leaf-1 замінює внутрішній DMAC на RMAC Leaf-2, пакує у VXLAN (VNI 50001) і шле через Spine. Leaf-2 розпаковує, бачить свій RMAC + L3VNI 50001, виконує L3-пошук у VRF-A, перезаписує MAC та доставляє до VM-B у VLAN 20.',
        'На комутаторах Leaf під NX-OS 10.4 завжди вмикайте `nv overlay evpn`, `feature vn-segment-vlan-based`, `feature bgp` та `feature interface-vlan`. На Spine-комутаторах у ролі BGP Route-Reflector (з андерлеєм OSPF) обов’язково налаштовуйте `retain route-target all`, оскільки Spine не мають локальних VRF/VNI орендарів.',
        'Anycast RP (`ip pim anycast-rp <RP-VIP> <Spine-1-Lo>`) синхронізує активні джерела мультикасту між спайнами через нативні регістри PIM без потреби в MSDP.',
        'Увімкніть `suppress-arp` на учасниках L2VNI під `interface nve1` (вимагає `host-reachability protocol bgp` та перевірки виділення TCAM `arp-ether` на раніших платформах).'
      ],
      cliTitles: [
        'Конфігурація VXLAN BGP EVPN на Nexus 9000 Leaf (NX-OS 10.4)',
        'Верифікація VXLAN EVPN на NX-OS 10.4'
      ],
      troubleshooting: [
        {
          symptom: 'Маршрути BGP EVPN присутні на Spine RR (`show bgp l2vpn evpn`), але відсутні на віддалених Leaf',
          causes: [
            'На Spine Route-Reflector відсутня команда `retain route-target all` в `address-family l2vpn evpn`, через що він відкидає EVPN-маршрути, не маючи локальних VRF/VNI під ці Route Target.'
          ],
          resolution: [
            'Додайте `retain route-target all` у `router bgp <ASN>` -> `address-family l2vpn evpn` на кожному Spine RR.',
            'Також перевірте наявність `send-community extended` на сусідах BGP як на Spine, так і на Leaf — без розширених ком’юніті Route Target обрізаються.'
          ]
        },
        {
          symptom: 'ARP-запити від VM-A не можуть знайти VM-B через VTEP при активному `suppress-arp`',
          causes: [
            'VM-B є тихою (не надсилала трафік/ARP, тому віддалений Leaf не вивчив Type-2 MAC-IP) або відсутня SVI-прив’язка на віддаленому Leaf.'
          ],
          resolution: [
            'Перевірте `show ip arp suppression-cache detail` та `show l2route evpn mac-ip all`.',
            'Переконайтеся, що `interface Vlan10` існує з `fabric forwarding mode anycast-gateway` на віддаленому Leaf для активації ARP gleaning.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Symmetric IRB потребує L3VNI, а Asymmetric IRB — ні, і чому Symmetric IRB перемагає при масштабуванні?',
          a: 'В Asymmetric IRB вхідний Leaf повинен локально містити І вихідний, І цільовий L2VNI, щоб виконати L3-маршрутизацію до бриджингу через VXLAN — це змушує кожен Leaf тримати кожен VLAN орендаря (погане масштабування MAC/VLAN). У Symmetric IRB і вхідний, і вихідний Leaf маршрутизують через спільний L3VNI на VRF, тому Leaf потрібні лише VLAN, підключені до його власних портів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Розгортання фабрики 2-Spine 2-Leaf VXLAN BGP EVPN з Symmetric IRB',
        objectives: [
          'Налаштувати андерлей OSPF+PIM Anycast RP, MP-BGP EVPN з `retain route-target all` та Symmetric IRB між двома клієнтськими VLAN.'
        ],
        steps: [
          'Підніміть OSPF + PIM між Leaf та Spine і перевірте `show ip pim rp` на наявність Anycast RP IP.',
          'Налаштуйте піринг BGP EVPN, L2VNI 10010 / 10020 та L3VNI 50001 на обох Leaf.',
          'Перевірте `show nve peers` (`UP`), запустіть ping між Host-1 (VLAN 10 на Leaf-1) і Host-2 (VLAN 20 на Leaf-2) та огляньте `show bgp l2vpn evpn route-type 2`.'
        ]
      }
    },
    'vpc-anycast-vtep-border': {
      title: 'vPC + VXLAN Anycast VTEP, Fabric Peering та інтеграція Border Leaf',
      designBrief: 'Спроєктуйте відмовостійкі пари vPC VXLAN Leaf та Border Leaf на Nexus 9000 зі спільним вторинним Anycast VIP та унікальним Primary IP (`advertise-pip` і `advertise virtual-rmac`), розмежовуючи залежний від релізу та платформи NX-OS vPC Fabric Peering і стандартний EVPN ESI-LAG.',
      expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` показує як Primary IP (PIP), так і Secondary IP (Anycast VIP), а `show bgp l2vpn evpn route-type 5` підтверджує, що зовнішні маршрути Type-5 та orphan Type-2 використовують PIP, а не спільний VIP.',
      overview: 'Подвійне підключення серверів у фабрику VXLAN EVPN на Nexus 9000 реалізується через vPC Anycast VTEP (на відміну від EVPN ESI-LAG у Juniper/Arista). Обидва вузли vPC поділяють вторинний IP на Loopback0 як віртуальний VTEP — що вимагає точного розуміння `advertise-pip`, зв’язності orphan-портів, vPC Fabric Peering та зовнішньої маршрутизації Border Leaf.',
      keyConcepts: [
        {
          term: 'vPC Anycast VTEP',
          detail: 'Обидва vPC Leaf налаштовують ідентичну вторинну `/32` IP-адресу на `loopback0` (джерело для `nve1`). Віддалені VTEP бачать один логічний VTEP IP, доступний через Spine ECMP.'
        },
        {
          term: 'advertise-pip та Virtual RMAC',
          detail: 'Налаштовує vPC VTEP анонсувати маршрути EVPN Type-5 IP Prefix та не-vPC (orphan) маршрути Type-2 із використанням власного Primary IP (PIP) та унікального системного MAC, тоді як vPC-хости використовують Anycast VIP і віртуальний RMAC (`advertise virtual-rmac`).'
        },
        {
          term: 'vPC Fabric Peering (NX-OS 10.4)',
          detail: 'Усуває фізичні кабелі Peer-Link між вузлами vPC Leaf; замість цього керуючий трафік CFS та транзит Peer-Link ідуть через виділений VXLAN `virtual peer-link` поверх спайнів.'
        },
        {
          term: 'Border Leaf (зовнішня зв’язність)',
          detail: 'Виділена пара VTEP, що працює з VRF-Lite (eBGP на кожен VRF орендаря) або SR-MPLS/IP стиком із зовнішнім WAN/фаєрволами, редистрибуючи зовнішні префікси в маршрути EVPN Type-5 (`advertise l2vpn evpn`).'
        }
      ],
      architectureDetails: [
        'Чому `advertise-pip` критично важливий: без `advertise-pip` orphan-сервер, підключений ЛИШЕ до vPC-Leaf-1, анонсується за спільним Anycast VIP. Віддалений Leaf може захешувати трафік на vPC-Leaf-2, змушуючи пакети йти через Peer-Link. Ще гірше — зовнішні Type-5 маршрути з vPC Border Leaf мають використовувати PIP, щоб зворотний трафік потрапив на той самий Border, який тримає зовнішнього сусіда BGP.',
        'Коли `advertise-pip` увімкнено під `router bgp` (`address-family l2vpn evpn`), необхідно також увімкнути `advertise virtual-rmac` під `interface nve1`, щоб пакети Symmetric IRB, адресовані на віртуальний RMAC vPC, приймалися обома вузлами.',
        'vPC Fabric Peering (`virtual peer-link` через пріоритезований тунель андерлею DSCP/QoS) економить лицьові порти 100G на комутаторах ToR та прибирає обмеження прокладання фізичних peer-лінк кабелів між стійками, все одно вимагаючи vPC Peer-Keepalive (через mgmt0 або Spine L3).'
      ],
      cliTitles: [
        'vPC Anycast VTEP з advertise-pip на NX-OS 10.4'
      ],
      comparisonTable: {
        title: 'Варіанти міжз’єднання vPC VXLAN (NX-OS 10.4)',
        headers: ['Характеристика', 'Традиційний vPC Peer-Link + VXLAN', 'vPC Fabric Peering (Virtual Peer-Link)'],
        rows: [
          ['Фізичні кабелі між Leaf', 'Потрібні (2x виділені порти 40G/100G)', 'Не потрібні (використовує аплінки Spine)'],
          ['Економія портів панелі', 'Витрачає 2+ порти на кожну пару ToR', 'Звільняє всі порти для серверів/аплінків'],
          ['Шлях трафіку CFS і Peer-Link', 'Прямий лінк Leaf-to-Leaf', 'Інкапсуляція через фабрику Spine (QoS DSCP 56)'],
          ['Підтримувані ролі', 'Access Leafs та Border Leafs', 'Access Leafs (перевіряйте обмеження Border у Release Notes 10.4)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік до зовнішнього Border Leaf через EVPN Type-5 періодично пропадає на одному з vPC Border вузлів',
          causes: [
            'На парі vPC Border Leaf відсутні `advertise-pip` або `advertise virtual-rmac`, що викликає асиметричне визначення next-hop через Anycast VIP.'
          ],
          resolution: [
            'Налаштуйте `advertise-pip` під `router bgp -> address-family l2vpn evpn` та `advertise virtual-rmac` під `interface nve1` на обох Border Leaf.',
            'Перевірте `show bgp l2vpn evpn route-type 5` — BGP Next-Hop має вказувати на унікальний PIP (`10.255.0.11` / `.12`), а не спільний VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому у фабриці vPC VXLAN EVPN параметр `advertise-pip` обов’язковий на Border Leaf і корисний для Orphan-портів?',
          a: 'Без `advertise-pip` пара vPC анонсує всі маршрути — включно із зовнішніми префіксами Type-5 та односторонніми orphan MAC — зі спільним Anycast VIP як next-hop. Якщо лише Border-1 має зв’язок із зовнішньою мережею (або лише Leaf-1 підключений до orphan-хоста), віддалені Leaf, хешуючи на Peer-2, женуть трафік через Peer-Link або дропають його. `advertise-pip` прив’язує Type-5 та orphan Type-2 до унікального Primary IP кожного комутатора.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка Next-Hop PIP проти Anycast VIP на vPC Border Leaf',
        objectives: [
          'Налаштувати вторинний Anycast VIP на `loopback0`, увімкнути `advertise-pip` і порівняти next-hop для EVPN Type-2 та Type-5.'
        ],
        steps: [
          'Налаштуйте пару vPC Leaf із вторинним IP `10.255.0.100/32` на `loopback0` та підключіть один двосторонній vPC-хост і один односторонній orphan-хост.',
          'Увімкніть `advertise-pip` і `advertise virtual-rmac`.',
          'На віддаленому Leaf виконайте `show bgp l2vpn evpn` і переконайтеся, що vPC-хост вказує на `10.255.0.100`, а orphan-хост і зовнішній Type-5 префікс вказують на PIP відповідного комутатора.'
        ]
      }
    },
    'iosxe-bgp-ospf-bfd-nsf': {
      title: 'Промислове зміцнення BGP та OSPF на IOS-XE: BFD, NSF/Graceful Restart, Route-Maps та VRF-Lite',
      designBrief: 'Зміцнюйте промислові граничні маршрутизатори IOS-XE BGP та OSPF за допомогою апаратного BFD, координації NSF/Graceful Restart, суворих антитранзитних prefix-list та фільтрів AS-path, GTSM (ttl-security), обмеження maximum-prefix і сегментації VRF-Lite на платформах Catalyst 8300 QFP і Catalyst 9500 UADP.',
      overview: 'Стандартні конфігурації BGP та OSPF є крихкими в продакшні: за замовчуванням BGP чекає 180 секунд для виявлення мертвого сусіда поверх L2-транспорту, приймає необмежені префікси та може випадково анонсувати зайві маршрути. Зміцнення маршрутизації IOS-XE за допомогою BFD, NSF/Graceful Restart, суворих Prefix-Lists/Route-Maps, `maximum-prefix` та VRF-Lite є обов’язковим для граничних та WAN-маршрутизаторів.',
      keyConcepts: [
        {
          term: 'BFD (Bidirectional Forwarding Detection)',
          detail: 'Незалежне від протоколу субсекундне виявлення живучості (наприклад, 50 мс x 3 = 150 мс), винесене в апаратний форвардинг/NPU на Catalyst 8000/9000, що миттєво запускає збіжність OSPF/BGP без очікування таймерів утримання.'
        },
        {
          term: 'NSF / Graceful Restart (RFC 4724)',
          detail: 'Дозволяє маршрутизатору під час перемикання площини керування (SSO/xFSU) продовжувати пересилати пакети, інструктуючи сусідів BGP/OSPF тимчасово зберігати застарілі маршрути замість обриву трафіку.'
        },
        {
          term: 'Підводний камінь BFD + Graceful Restart',
          detail: 'Якщо BFD працює програмно або перестає відповідати під час перезапуску площини керування без прапорця Echo/C-bit, BFD падає миттєво і скасовує Graceful Restart — змушуючи сусідів розірвати сесію! Потрібен апаратний BFD із C-bit або координація `nsf`.'
        },
        {
          term: 'Механізми безпеки BGP',
          detail: 'Вхідні/вихідні `ip prefix-list` + `route-map`, `neighbor maximum-prefix` (із порогом `restart`), GTSM (`ttl-security hops 1` для eBGP), автентифікація TCP-AO / MD5 та валідація RPKI (`bgp rpki server`).'
        },
        {
          term: 'VRF-Lite',
          detail: 'Мульти-VRF маршрутизація без MPLS (`vrf definition`) з окремими сабінтерфейсами (`.100`, `.200`) на кожен сегмент — ізолюючи таблиці маршрутизації Guest, Corp, PCI та IoT на стиках кампус/WAN.'
        }
      ],
      architectureDetails: [
        'На BGP-маршрутизаторах IOS-XE завжди застосовуйте `bgp log-neighbor-changes`, `bgp deterministic-med` та `no bgp default ipv4-unicast`, щоб сусіди IPv4 unicast активувалися явно всередині `address-family ipv4` (запобігає випадковому анонсу при додаванні IPv6 або VPNv4).',
        'На eBGP до ISP фільтруйте ЯК вхід (відкидайте bogons, RFC 1918, власні/дефолтні префікси), ТАК і вихід (суворо дозволяйте ЛИШЕ ваші власні агрегатні блоки PI/PA через `prefix-list` + `as-path access-list ^$`, щоб ніколи не стати транзитним AS!).',
        'Для зміцнення OSPF: задавайте `passive-interface default` і вмикайте `no passive-interface` лише на маршрутизованих P2P-лінках, ставте `ip ospf network point-to-point` на `/30`/`/31` Ethernet-лінках (прибирає зайві вибори DR/BDR) та активуйте HMAC SHA-256 (`ip ospf authentication key-chain`).',
        'Перетік маршрутів між VRF у VRF-Lite без зовнішнього фаєрвола чисто виконується через BGP `import map` / `export map` з Route Target (`rd` + `route-target`), уникаючи петель статичних маршрутів `ip route vrf A ... global`.',
        'Архітектура та пояснення для співбесіди: апаратно розвантажений BFD відокремлює субсекундну перевірку живості (`100 ms x 3 = 300 ms`) від повільних таймерів BGP (`60/180s`) та OSPF (`10/40s`), тоді як `no bgp default ipv4-unicast`, GTSM (`ttl-security hops 1`), `maximum-prefix` і симетричні вхідні/вихідні `route-map` обмежують радіус ураження. На співбесідах перевіряють розуміння того, що програмний BFD без C-bit скасовує Graceful Restart під час SSO.',
        'Передумови: підтвердьте власність префіксів (`PL_OUTBOUND_CORP`) і очікувану кількість отриманих маршрутів ISP перед активацією `maximum-prefix`, перевірте мінімальні інтервали BFD та підтримку C-bit у сусіда перед поєднанням BFD із `bgp graceful-restart` чи OSPF `nsf`, а також забезпечте унікальність Route Distinguisher (`rd`) у межах мультитенантних ядер.',
        'Платформні обмеження: Catalyst 9500 (`UADP 3.0`, `256K–512K` маршрутів IPv4 FIB залежно від моделі/SDM; для BGP/VRF-Lite потрібна ліцензія `Network Advantage`; ~256–512 апаратних сесій BFD) не призначений для утримання кількох повних таблиць Інтернету DFZ ~950K+ (окрім `C9500X` Q200 до ~2M FIB), тоді як Catalyst 8300/8500 та ASR 1000 (`QFP`) масштабуються на багатомільйонні таблиці в DRAM/FIB, велику щільність апаратного BFD/TCP-AO та численні VRF-Lite/IPsec тунелі.',
        'Попередження про операційний ризик: увімкнення `maximum-prefix 50000` без `warning-only` на сесії ISP, яка раптово надішле повну таблицю ~950K DFZ, миттєво переведе піринг у `Idle (PfxCt)`; відсутність вихідного фільтра `PL_OUTBOUND_*` + `^$` перетворює підприємство з двома ISP на транзитний AS; а поєднання програмного BFD із NSF/GR перетворює планове перемикання супервізора на жорсткий розрив сусідства.',
        'Детермінований відкат: до зміни фільтрів збережіть `show bgp vrf CORP summary`, `show ip ospf neighbor` та `show bfd neighbors`. Застосовуйте правки політик через Route Refresh (`clear bgp ... soft out/in`); миттєво відкотіть зміни, повернувши попередні `route-map` або виконавши `no neighbor <ip> fall-over bfd` без перезапуску процесу BGP.'
      ],
      cliTitles: [
        'Шаблон зміцненого IOS-XE eBGP + OSPF + BFD + VRF-Lite',
        'Операційна верифікація зміцненого BGP, BFD, Graceful Restart і VRF-Lite'
      ],
      expected: 'Simulated evidence: `show bgp vrf CORP summary` показує `198.51.100.1` у стані `Established` (`PfxRcd: 1`), `show bgp vrf CORP neighbors` підтверджує `BFD peer is Up (C-bit enabled)`, узгоджений `Graceful Restart` та активний `GTSM` (`min TTL 254`), а `advertised-routes` доводить анонс лише `203.0.113.0/24`.',
      comparisonTable: {
        title: 'Заходи промислового зміцнення BGP та OSPF на IOS-XE',
        headers: ['Контроль зміцнення', 'Яку загрозу / відмову усуває', 'Механізм IOS-XE', 'Операційне застереження'],
        rows: [
          ['Апаратний BFD (`fall-over bfd`)', 'Повільне виявлення збою L2-шляху (180s BGP / 40s OSPF)', '`bfd interval 100 min_rx 100 multiplier 3`', 'Потребує C-bit / апаратного розвантаження при поєднанні з NSF/GR'],
          ['GTSM (`ttl-security hops 1`)', 'Дистанційні спуфінгові атаки TCP RST / перехоплення BGP', 'Вимагає вхідний IP TTL >= `255 - hops` (`254`)', 'Обидва піри eBGP МАЮТЬ налаштувати GTSM симетрично'],
          ['Антитранзитна фільтрація', 'Випадковий транзит ISP або витік приватних/bogon префіксів', 'Вхідний `prefix-list` + вихідний власний агрегат/`^$`', 'Перевіряйте `advertised-routes` після кожної правки `route-map`'],
          ['Захист `maximum-prefix`', 'Випадковий злив повної DFZ провайдером із вичерпанням RIB/FIB', '`maximum-prefix 50000 80 restart 10`', 'Спершу оцініть очікувану кількість маршрутів або використайте `warning-only`'],
          ['Сегментація VRF-Lite', 'Перетік маршрутів між сегментами без MPLS', '`vrf definition` + сабінтерфейси `.1q` + BGP RT import', 'Вимагає ліцензії `Network Advantage` на комутаторах Catalyst 9000']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Піринг BGP піднімається (`Established`), але миттєво падає з `%BGP-5-ADJCHANGE: ... Maximum Prefix exceeded`',
          causes: [
            'Провайдер ISP анонсував повну таблицю DFZ (~950 тис. маршрутів) замість маршруту за замовчуванням/клієнтських, спрацював захист `maximum-prefix 50000`.'
          ],
          resolution: [
            'Перевірте прийняті маршрути до фільтрації, скоригуйте `ip prefix-list` або зверніться до ISP для передачі лише default + часткових маршрутів.',
            'Відновіть сесію після виправлення командою `clear bgp ipv4 unicast 198.51.100.1`.'
          ]
        },
        {
          symptom: 'Сусід OSPF застряг у стані `EXSTART` або `EXCHANGE` після модернізації каналу WAN',
          causes: [
            'Невідповідність MTU на каналі WAN або тунельному інтерфейсі.'
          ],
          resolution: [
            'Перевірте path MTU командою `ping <peer> size 1500 df-bit`, вирівняйте `ip mtu` з обох боків та уникайте `ip ospf mtu-ignore` (окрім тимчасового обходу під час робіт).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому увімкнення BFD може фактично зламати BGP Graceful Restart / xFSU під час перезапуску площини керування?',
          a: 'BFD обмінюється пакетами на мілісекундних інтервалах. Якщо BFD не винесено в апаратне прискорення або не встановлено біт Control-Plane Independent (C-bit), сусід перестає отримувати BFD hello під час перемикання і миттєво оголошує лінк мертвим — розриваючи сесію BGP/OSPF і стираючи застарілі маршрути Graceful Restart. Потрібен апаратний BFD або коректна інтеграція `nsf`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому на межі підприємства з двома ISP під керуванням IOS-XE необхідно поєднувати `no bgp default ipv4-unicast` із вихідним `prefix-list` і фільтром AS-path `^$`?',
          a: '`no bgp default ipv4-unicast` гарантує, що нові сусіди (IPv6, VPNv4, EVPN) не активуються автоматично в address-family IPv4 unicast і не успадкують небажаних анонсів. Поєднання вихідного `prefix-list` (тільки ваші власні блоки PA/PI) з `ip as-path access-list 10 permit ^$` створює ешелонований захист, щоб маршрути від ISP-A ніколи не потрапили до ISP-B і підприємство не стало транзитним AS.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому OSPF `passive-interface default` у парі з `ip ospf network point-to-point` та `key-chain` HMAC-SHA-256 зміцнює ядро Catalyst 9500/8300 краще за просту автентифікацію області?',
          a: '`passive-interface default` блокує несанкціоноване встановлення сусідства OSPF на всіх користувацьких/серверних SVI за замовчуванням, пропускаючи лише явно вказані маршрутизовані лінки. `ip ospf network point-to-point` виключає вибори DR/BDR на `/30`/`/31`, а `key-chain` із `hmac-sha-256` замінює застарілий MD5 на криптографічний SHA-256 із безперебійною ротацією ключів за розкладом.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте придатність апаратного забезпечення Catalyst 9500 UADP та Catalyst 8300 QFP при проєктуванні подвійного кордону eBGP з VRF-Lite і апаратним BFD.',
          a: 'Комутатори Catalyst 9500 (`UADP 3.0`) оптимальні для кампусних ядер із VRF-Lite, OSPF, апаратним BFD і дефолтними/частковими маршрутами BGP (`<= 256K–512K` FIB залежно від моделі та SDM), тоді як приймання двох повних таблиць Інтернету DFZ (~950K маршрутів) переповнює UADP FIB/TCAM (окрім `C9500X` Q200 із ~2M маршрутів). Маршрутизатори Catalyst 8300/8500 (`QFP`) зберігають мільйони маршрутів у пакетній DRAM і поєднують повний DFZ із глибоким HQoS та IPsec.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Зміцнення eBGP за допомогою GTSM, Prefix-Lists, Max-Prefix та BFD',
        objectives: [
          'Налаштувати eBGP-піра у VRF із суворою антитранзитною фільтрацією, BFD та протестувати спрацьовування `maximum-prefix`.'
        ],
        steps: [
          'Налаштуйте eBGP у VRF `CORP` з `ttl-security hops 1`, `fall-over bfd` та вхідними/вихідними `prefix-list` + `route-map`.',
          'Подайте 15 тестових префіксів із сусіднього маршрутизатора при встановленому локально `maximum-prefix 10`; спостерігайте захисне розірвання сесії та повідомлення syslog.',
          'Переконайтеся, що вихідний анонс суворо пропускає лише `203.0.113.0/24` через `show bgp vrf CORP neighbors 198.51.100.1 advertised-routes`.'
        ]
      }
    },
    'sdwan-control-plane-omp': {
      title: 'Архітектура Catalyst SD-WAN: Manager, Validator, Controller, OMP та TLOCs',
      overview: 'Cisco Catalyst SD-WAN (оновлені назви від Viptela vManage/vSmart/vBond починаючи з 20.12+/IOS-XE 17.12+) чітко розділяє площини керування, оркестрації, контролю та даних. Розуміння сертифікатної автентифікації тунелів DTLS/TLS, розподілу маршрутів OMP/TLOC та обміну ключами без традиційного IKE є базою для старших архітекторів WAN.',
      keyConcepts: [
        {
          term: 'Catalyst SD-WAN Manager (раніше vManage)',
          detail: 'Єдина панель керування (Configuration Groups, Feature Profiles, Policy Builder, Telemetry/Analytics, життєвий цикл ПЗ). НЕ бере участі в пересиланні пакетів площини даних або контрольних маршрутів.'
        },
        {
          term: 'Catalyst SD-WAN Validator (раніше vBond)',
          detail: 'Площина оркестрації з публічним IP (або 1:1 NAT). Автентифікує кожен Controller, Manager і Edge за сертифікатами Root CA / Enterprise PKI, виконує NAT traversal (STUN-подібне визначення публічного IP/порту) і спрямовує Edge до потрібних Controller.'
        },
        {
          term: 'Catalyst SD-WAN Controller (раніше vSmart)',
          detail: 'Централізована площина керування, що запускає Overlay Management Protocol (OMP) поверх тунелів DTLS/TLS до маршрутизаторів WAN Edge. Обчислює та розповсюджує маршрути, політики безпеки і Application-Aware Routing (AAR), діючи як просунутий BGP Route Reflector.'
        },
        {
          term: 'OMP (Overlay Management Protocol)',
          detail: 'Протокол маршрутизації поверх TCP (всередині DTLS/TLS), що обмінюється трьома типами маршрутів: OMP Routes (vRoutes — префікси LAN), TLOC Routes (Transport Locators — WAN-інтерфейси наступного кроку) та Service Routes (підключені фаєрволи/балансувальники).'
        },
        {
          term: 'TLOC (Transport Locator)',
          detail: 'Унікально ідентифікує точку термінації тунелю WAN Edge через трійку параметрів: `(System-IP, Color, Encapsulation)` — наприклад, `(10.255.1.10, biz-internet, ipsec)`.'
        }
      ],
      architectureDetails: [
        'Підняття Control Plane: Edge завантажується -> резолвить FQDN Validator -> формує тимчасовий DTLS-тунель до Validator -> обмінюється org-name і підписаними сертифікатами -> Validator повертає IP Controller + Manager і публічний NAT IP/порт самого Edge -> Edge будує постійні тунелі DTLS/TLS до Controller і Manager, після чого розриває тунель до Validator.',
        'Data Plane IPsec без IKE: маршрутизатори Catalyst SD-WAN НЕ запускають переговори IKEv1/IKEv2 між філіями! Кожен Edge локально генерує симетричні ключі AES-256-GCM, передає їх в атрибутах TLOC через зашифрований канал OMP до Controller, а Controller роздає ключі авторизованим Edge — забезпечуючи масштабування O(N).',
        'Кольори TLOC (Colors): позначають тип транспорту (`mpls`, `metro-ethernet`, `biz-internet`, `lte`, `gold`). Приватні кольори (`mpls`, `metro-ethernet`, `private1-6`) намагаються будувати прямі тунелі на приватні андерлей-IP; публічні кольори використовують пост-NAT публічні IP, виявлені Validator.',
        'TLOC Extension: дозволяє маршрутизатору з одним WAN-каналом у парі маршрутизаторів філії (Edge-1 на MPLS, Edge-2 на INET) позичати транспорт сусіда через виділений локальний L3-інтерфейс, даючи обом активну дводіапазонну відмовостійкість.',
        'Сервісні VRF (VPN 1–511, 513–65527) проти VPN 0 (транспортний/андерлей VRF) проти VPN 512 (позасмугове керування): жорстка ізоляція VRF виключає потрапляння інтернет-маршрутів андерлею в корпоративні сервісні таблиці.'
      ],
      cliTitles: [
        'Перевірка Control Plane та OMP на Catalyst 8000V/8300 SD-WAN Edge (cEdge)'
      ],
      troubleshooting: [
        {
          symptom: 'WAN Edge застряг у стані `challenge` або `DTLSSetupFail` / `ORGNMMISMATCH` під час підключення',
          causes: [
            'Розсинхронізація системного часу (NTP не налаштовано, через що сертифікати TLS не проходять перевірку).',
            'Невідповідність Organization Name між Edge, Validator і Manager або відсутній ланцюжок Root CA.',
            'Міжмережевий екран блокує UDP 12346–12426 (DTLS) або TCP 23456 (TLS) до Validator/Controllers.'
          ],
          resolution: [
            'Виконайте `show sdwan control connections-history` на cEdge, щоб побачити точні коди помилок `Local Error` і `Remote Error` (наприклад, `CRTREJ`, `ERR_CERT`, `DTLSTMOUT`).',
            'Перевірте `show clock` щодо UTC NTP, точність `system organization-name` (регістрозалежно) та доступність портів до Validator.'
          ]
        },
        {
          symptom: 'Маршрути OMP отримано в `show sdwan omp routes` зі статусом `C,R` (Chosen, Resolved), але їх немає в `show ip route vrf 10`',
          causes: [
            'Next-Hop TLOC (`Color`) недосяжний, сесія BFD до віддаленого TLOC у стані `down` або прапорець `restrict` блокує міжколірний піринг.'
          ],
          resolution: [
            'Перевірте `show sdwan omp routes detail` для аналізу `Status` (`Inv` = Invalid TLOC).',
            'Перевірте `show sdwan bfd sessions` між локальним і віддаленим кольорами TLOC; переконайтеся, що `restrict` не блокує зв’язок MPLS-Інтернет ненавмисно.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Catalyst SD-WAN масштабує IPsec-шифрування на 1000+ філій без вичерпання CPU від повномішного IKEv2?',
          a: 'Catalyst SD-WAN повністю відмовляється від точкових переговорів IKE. Кожен WAN Edge генерує власні ключі AES-256-GCM для площини даних і передає їх усередині атрибутів TLOC через єдине з’єднання TLS/DTLS OMP до Catalyst SD-WAN Controller. Сусідні Edge просто забирають ключ віддаленого TLOC з OMP і миттєво піднімають IPsec SA — знижуючи складність обміну ключами з O(N^2) до O(N).',
          difficulty: 'Senior'
        },
        {
          q: 'Яка експлуатаційна різниця між приватним кольором TLOC (як `mpls`) і публічним кольором TLOC (як `biz-internet`)?',
          a: 'Для публічних кольорів Edge використовує пост-NAT IP та UDP-порт, визначені Validator, для побудови тунелів IPsec. Для приватних кольорів Edge використовує свій сирий локальний pre-NAT IP — припускаючи приватну зв’язність без NAT. Використання приватного кольору за операторським CGNAT/PAT зламає тунелі IPsec без налаштування `nat` або зміни кольору на публічний.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Інспекція розв’язання OMP Route/TLOC та розподілу ключів IPsec',
        objectives: [
          'Простежити, як сервісна підмережа стає маршрутом OMP, прив’язаним до двох TLOC, та інсталюється в RIB cEdge.'
        ],
        steps: [
          'Виконайте `show sdwan control connections` на cEdge та переконайтеся, що статус `up` до Controller (vSmart) і Manager (vManage).',
          'Виконайте `show sdwan omp routes vpn 10` та `show sdwan omp tlocs`, щоб співвіднести префікси з `(System-IP, Color, Encap)`.',
          'Перевірте `show sdwan ipsec outbound-connections`, щоб побачити активні SPI та шифрування AES-GCM без жодної налаштованої сесії IKEv2.'
        ]
      }
    },
    'sdwan-bfd-aar-policies': {
      title: 'BFD поверх тунелів IPsec, Application-Aware Routing (AAR) та централізовані політики',
      overview: 'Application-Aware Routing (AAR) — ключова можливість Catalyst SD-WAN: безперервне вимірювання втрат пакетів, затримки та джиттеру в зашифрованих тунелях IPsec за допомогою зондів BFD і перемикання критичних програм (голос, ERP, SaaS) із деградованих каналів (brownout) ще до того, як користувачі помітять збій.',
      keyConcepts: [
        {
          term: 'BFD поверх тунелів IPsec',
          detail: 'Працює всередині кожного тунелю IPsec між парами TLOC. Виконує дві ролі: (1) швидке виявлення обриву (`hello-interval` x `multiplier`) при blackout-аваріях, і (2) перенесення зондів із мітками часу для вимірювання втрат, затримки та джиттеру для AAR.'
        },
        {
          term: 'AAR Poll Interval та Multiplier',
          detail: 'Визначає ковзне вікно оцінки відповідності SLA. Стандартні значення 600 000 мс (10 хв) x 6 = 60 хвилин (надто повільно для голосу!). У продакшні це налаштовують швидше (наприклад, 60 000 мс x 3 = 3 хвилини) для швидкої реакції без флапування.'
        },
        {
          term: 'SLA Class та Preferred Color',
          detail: 'Задає допустимі пороги (наприклад, Голос: Loss <= 1%, Latency <= 150ms, Jitter <= 30ms) і пріоритетний колір транспорту (`mpls` основний, `biz-internet` резервний).'
        },
        {
          term: 'Fallback-to-Best-Path проти Strict Drop',
          detail: 'Коли ЖОДЕН тунель не відповідає SLA Class, стандартний AAR обирає будь-який доступний шлях (або `backup-sla-preferred-color`); параметр `strict` відкидає трафік замість деградації чутливих потоків на резервному каналі.'
        },
        {
          term: 'Centralized Control Policy проти Data Policy',
          detail: 'Control Policies працюють на SD-WAN Controller для зміни таблиць OMP (Hub-and-Spoke, Regional Mesh, Service Chaining). Data Policies розсилаються через OMP на Edge для інспекції пакетів (L3/L4/App-ID NBAR2): DIA NAT, QoS чи керування трафіком.'
        }
      ],
      architectureDetails: [
        'Математика BFD Blackout проти AAR Brownout: виявлення повного обриву займає `hello-interval * multiplier` (наприклад, 1000 мс * 7 = 7 с на Інтернет, 300 мс * 3 = 900 мс на MPLS). Реакція на деградацію (AAR) триває `poll-interval * multiplier` — залишивши стандартні 10 хв * 6, голос висітиме на каналі з 5% втрат цілу годину!',
        'НЕ ставте `app-route poll-interval` занадто агресивно (наприклад, 5 секунд) на нестабільних широкосмугових/LTE каналах, інакше AAR постійно перекидатиме TCP-сесії між MPLS та Інтернет.',
        'Порядок обробки політик на cEdge: Ingress Data Policy -> Пошук маршруту (OMP/AAR) -> Egress Data Policy / QoS -> Інкапсуляція IPsec. Якщо Centralized Data Policy жорстко задає `set local-tloc`, вона перекриває AAR, якщо їх явно не поєднано.',
        'Direct Internet Access (DIA) з NBAR2 DPI: Centralized Data Policies розпізнають SaaS (Microsoft 365, Zoom, Salesforce) і направляють через `nat vpn 0` локально в `biz-internet` TLOC без дорогого зворотного транзиту через MPLS Hub.'
      ],
      cliTitles: [
        'Інспекція SLA-метрик BFD та вибору шляху AAR на cEdge'
      ],
      troubleshooting: [
        {
          symptom: 'Голосові дзвінки перериваються (3% втрати пакетів на MPLS), але AAR не перемикає трафік на Інтернет',
          causes: [
            'Стандартні `app-route poll-interval` (10 хв) і `multiplier` (6) вимагають 60 хвилин порушення SLA перед спрацьовуванням.',
            'Політика AAR матчить неправильний DSCP/VPN або вказано невірну назву `preferred-color`.'
          ],
          resolution: [
            'Змініть BFD `app-route poll-interval` на `60000` (1 хв) та `multiplier` на `3`–`5` у профілі BFD.',
            'Перевірте `show sdwan app-route stats` для зіставлення поточних інтервалів втрат/затримок із `show sdwan app-route sla-class`.'
          ]
        },
        {
          symptom: 'SD-WAN Data Policy для DIA не виводить локально трафік Microsoft 365',
          causes: [
            'DPI (`NBAR2`) не встиг класифікувати перші TCP SYN-пакети до кешування маршруту, або не увімкнено `nat` на транспортному інтерфейсі `VPN 0`.'
          ],
          resolution: [
            'Увімкніть `app-visibility` / Cloud OnRamp SaaS або додайте IP/FQDN `data-prefix-list` на додаток до DPI.',
            'Переконайтеся, що на публічному інтерфейсі `VPN 0` увімкнено `NAT` у шаблоні Manager.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартні таймери AAR BFD можуть спричинити тривалу деградацію голосу при brownout на MPLS і як їх безпечно налаштувати?',
          a: 'Стандартний AAR використовує `poll-interval` 10 хвилин і `multiplier` 6 — отже, MPLS має порушувати SLA 60 хвилин поспіль, перш ніж AAR перемкне трафік. Налаштування `poll-interval` на 60 000 мс (1 хв) і `multiplier` на 3 дає реакцію за 3 хвилини, згладжуючи короткі мікросплески без осциляції потоків.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між Centralized Control Policy та Centralized Data Policy в Catalyst SD-WAN?',
          a: 'Centralized Control Policy виконується на SD-WAN Controller для модифікації анонсів OMP (керування топологією Hub-and-Spoke, преференціями TLOC чи Service Insertion). Centralized Data Policy передається через OMP на Edge-маршрутизатори для інспекції пакетів у площині даних (AAR, DIA NAT, QoS-маркування або фільтрація ACL).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Симуляція деградації (Brownout) та перевірка AAR',
        objectives: [
          'Налаштувати політику AAR для Голосу (Loss < 1%, Latency < 100ms) із перевагою `mpls` над `biz-internet`, додати 3% втрат і перевірити автоматичне перемикання.'
        ],
        steps: [
          'У SD-WAN Manager створіть SLA Class (`Loss 1%`, `Latency 100ms`, `Jitter 20ms`) і прив’яжіть його до політики AAR для DSCP 46 (EF).',
          'Налаштуйте BFD `app-route poll-interval` на 60000 мс та `multiplier` на 2.',
          'Додайте 3% втрат пакетів на андерлей-лінку MPLS; відстежуйте `show sdwan app-route stats`, доки середнє не перевищить 1%, і підтвердіть перехід трафіку на `biz-internet`.'
        ]
      }
    },
    'ibns2-c3pl-eap-teap': {
      title: 'IBNS 2.0 (C3PL) на IOS-XE та сучасні потоки EAP (EAP-TLS, TEAP)',
      designBrief:
        'Проєктування паралельних шаблонів IBNS 2.0 C3PL на Catalyst 9000 із ланцюговою автентифікацією EAP-TLS/TEAP (RFC 9930, що замінив історичний RFC 7170) в ISE 3.4, міграція з PEAP при Credential Guard SSO і детермінований перехід Monitor -> Low-Impact -> Closed.',
      overview: 'Застарілий IBNS 1.0 (`authentication order dot1x mab`) не може одночасно запускати 802.1X та MAB або гнучко реагувати на події відмови. Catalyst 9000 під IOS-XE 17.15 використовує IBNS 2.0 на базі Cisco Common Classification Policy Language (C3PL) разом із Cisco ISE 3.4, що підтримує EAP-TLS і TEAP (стандартизовано в RFC 9930 [лютий 2026], який замінив RFC 7170 і оновив RFC 9427; поточні ISE 3.4 та Windows 11 реалізують поведінку RFC 7170 + RFC 9427 TLS 1.3 до впровадження оновлень RFC 9930) для Zero-Trust ланцюгової автентифікації машини та користувача.',
      keyConcepts: [
        {
          term: 'IBNS 2.0 (C3PL)',
          detail: 'Подієво-орієнтований рушій політик (`class-map type control subscriber` + `policy-map type control subscriber`), що підтримує паралельний запуск 802.1X/MAB, шаблонне розгортання та гнучку обробку збою/AAA-down.'
        },
        {
          term: 'Monitor Mode проти Low-Impact Mode проти Closed Mode',
          detail: 'Поетапне впровадження NAC: Monitor Mode (`authentication open` + дозвільна політика) збирає телеметрію без блокування; Low-Impact Mode додає pre-auth ACL (лише DHCP/DNS/AD) до повної авторизації; Closed Mode блокує весь трафік крім EAPOL до успішної автентифікації.'
        },
        {
          term: 'EAP-TLS',
          detail: 'Взаємна сертифікатна автентифікація всередині TLS 1.2/1.3. І ISE, і пристрій перевіряють сертифікати X.509 — повний захист від фішингу облікових даних і перебору MSCHAPv2.'
        },
        {
          term: 'TEAP (Tunnel EAP — RFC 9930 / історичний RFC 7170)',
          detail: 'Сучасний тунельований стандарт IETF на заміну застарілого EAP-FAST та парольного PEAP-MSCHAPv2 (кешовані SSO-хеші NTLMv1/MSCHAPv2 якого блокуються під Windows Credential Guard). RFC 9930 (лютий 2026) замінив RFC 7170, прибрав невикористовуваний PAC та уніфікував TLS 1.3 (`RFC 9427`); підтримує EAP Chaining сертифікатів машини й користувача в єдиному тунелі TLS.'
        },
        {
          term: 'Critical Auth (AAA-Down)',
          detail: 'Аварійна подія IBNS 2.0 (`aaa-available` / `authentication-failure` при недоступності серверів ISE), яка переводить пристрої в Critical Data/Voice VLAN, щоб збій WAN/ISE не паралізував філію.'
        }
      ],
      architectureDetails: [
        'Паралельний проти послідовного IBNS 2.0: запис `10 authenticate using dot1x priority 10` та `20 authenticate using mab priority 20` в одному блоці `event session-started` запускає ОБИДВА методи одночасно — усуваючи 90-секундне очікування таймауту EAPOL перед переходом принтерів/камер на MAB!',
        'У середовищах Windows 11 з увімкненим Credential Guard (типово на сумісних Enterprise/Education) `PEAP-MSCHAPv2` SSO та машинні сценарії зриваються, бо Windows блокує передачу кешованих/SSO облікових даних NTLMv1 і MSCHAPv2 (вимагаючи інтерактивного введення чи ламаючи безшовний вхід; вимикати Credential Guard через `LsaCfgFlags=0` заборонено). Перехід на EAP-TLS або TEAP (зовнішній TLS + внутрішній EAP-TLS для машини й користувача) є обовʼязковим стандартом 2026–2027 років.',
        'ISE 3.4 додає підтримку TLS 1.3 для TEAP, розширені шифри FIPS, автоматизацію REST API та Zero-Touch патчування.',
        'Завжди налаштовуйте `ip radius source-interface Loopback0`, `radius-server dead-criteria time 5 tries 3` та `automate-tester` для детермінованого виявлення відмови PSN і перемикання.',
        'Передумови, обмеження платформи та відкат: перевіряйте ліміти C3PL та ємність сесій на моделях Catalyst 9200/9300/9500 (~2k–32k залежно від SKU) до масового впровадження; тримайте налаштованим повернення окремого порту в Monitor Mode (<10 с на інцидент).'
      ],
      cliTitles: [
        'Політика паралельного 802.1X + MAB на Catalyst 9300 в IBNS 2.0 (C3PL)',
        'Верифікація сесій IBNS 2.0 на IOS-XE (змодельований вивід)'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/15 details` підтверджує `dot1x Authc Success`, `Status: Authorized` у домені `DATA` (`10.110.20.45`), а `show aaa servers` — статус `ALIVE` із таймером `deadtime 15`.',
      troubleshooting: [
        {
          symptom: 'Пристрої MAB (принтери/IP-телефони) чекають 60–90 секунд на доступ при підключенні до порту',
          causes: [
            'Політика IBNS 2.0 запускає спочатку 802.1X послідовно (`dot1x` лише в `session-started`) і чекає 3x `tx-period` (по 30 с) перед переходом до MAB.'
          ],
          resolution: [
            'Запускайте `dot1x` (`priority 10`) та `mab` (`priority 20`) паралельно в `event session-started`, щоб MAB спрацьовував за <1 секунду, поки 802.1X очікує EAPOL-Start.'
          ]
        },
        {
          symptom: 'Ноутбуки Windows 11 масово не проходять 802.1X після оновлення політик безпеки ОС',
          causes: [
            'Увімкнено Windows Credential Guard, що блокує передачу кешованих/SSO облікових даних NTLMv1 і MSCHAPv2 для застарілих профілів `PEAP-MSCHAPv2`.'
          ],
          resolution: [
            'Переведіть клієнтів Windows та ISE Allowed Protocols на EAP-TLS або TEAP із внутрішнім методом EAP-TLS (через сертифікати ADCS / Intune SCEP/PKCS).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому TEAP з EAP Chaining витісняє PEAP-MSCHAPv2 у корпоративних впровадженнях Cisco ISE 3.4?',
          a: 'PEAP-MSCHAPv2 спирається на вразливий обмін NTLM, а при активному Windows Credential Guard кешовані SSO-хеші NTLMv1/MSCHAPv2 блокуються (зриваючи безшовний вхід або провокуючи повторні запити пароля; вимикати Credential Guard небезпечно). TEAP (RFC 9930, що замінив історичний RFC 7170; перевіряйте підтримку оновлень у версіях ISE 3.4/Windows) будує захищений тунель TLS (до TLS 1.3 за RFC 9427) і виконує EAP Chaining сертифіката машини та користувача в одній сесії.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розгорнути Cisco ISE у корпоративному кампусі без блокування легітимних пристроїв у перший день?',
          a: 'Використовуйте триетапне розгортання: (1) Monitor Mode (`no access-session closed`, дозвільне правило в ISE) для інвентаризації всіх пристроїв і виправлення сертифікатів; (2) Low-Impact Mode (відкритий доступ із обмежувальним pre-auth ACL лише для DHCP/DNS/AD/ISE та видачею dACL після авторизації); (3) Closed Mode (`access-session closed`) лише після >99% прозорості та перевіреного Critical Auth VLAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Переведення порту зі старого IBNS 1.0 на IBNS 2.0 C3PL із Critical Auth',
        objectives: [
          'Налаштувати паралельні 802.1X + MAB в IBNS 2.0, протестувати Monitor проти Closed Mode та зімітувати відмову ISE PSN для активації Critical VLAN.'
        ],
        steps: [
          'Налаштуйте сервер `RADIUS` з `automate-tester` та `aaa server radius dynamic-author` (CoA).',
          'Створіть `policy-map type control subscriber` із паралельними `dot1x`/`mab` та класом `AAA_DOWN`, що активує `CRITICAL_DATA_VLAN`.',
          'Заблокуйте UDP 1812 до ISE та підключіть клієнта; перевірте в `show access-session details`, що порт потрапив у VLAN 900.'
        ]
      }
    },
    'ise-profiling-dacls-sgt-coa': {
      title: 'Профілювання пристроїв, політики авторизації, dACLs, TrustSec SGTs та CoA',
      designBrief:
        'Побудова багатозондового профілювання в ISE (`DHCP/RADIUS/device-sensor/HTTP`), порівняння масштабу dACL, локальних ACL і TrustSec SGT, а також виправлення тихих дропів CoA (`RFC 5176 UDP 3799` проти типового `UDP 1700` в IOS-XE).',
      overview: 'Автентифікація лише доводить, хто або що підключилося; Авторизація визначає, куди їм дозволено звертатися. Cisco ISE 3.4 поєднує мультизондове профілювання пристроїв (Endpoint Profiling), динамічні Downloadable ACLs (dACLs), мітки TrustSec Security Group Tags (SGTs) та Change of Authorization (CoA) для динамічної адаптації доступу протягом сесії.',
      keyConcepts: [
        {
          term: 'Зонди профілювання (Profiling Probes)',
          detail: 'ISE класифікує пристрої без супліканта (камери, СКУД, медичне IoT) за допомогою RADIUS accounting, DHCP Option 55/60 (`ip helper-address` на PSN), CDP/LLDP через SNMP/RADIUS, HTTP User-Agent, DNS та pxGrid.'
        },
        {
          term: 'Downloadable ACL (dACL)',
          detail: 'Персональний IPv4/IPv6 ACL для кожного користувача чи пристрою, що завантажується динамічно з ISE під час RADIUS Access-Accept (`Cisco-AVPair = ip:inacl#1=...`) і застосовується в апаратному TCAM комутатора доступу.'
        },
        {
          term: 'TrustSec SGT та SGACL',
          detail: 'Замінює громіздкі IP-ACL на 16-бітний Security Group Tag (наприклад, SGT 10 = Employees, SGT 20 = Cameras, SGT 30 = DC-Apps), що переноситься вбудовано через CMD (Cisco MetaData) або VXLAN-GPO чи через SXP. Політика застосовується на виході через матрицю SGACL.'
        },
        {
          term: 'CoA (Change of Authorization — RFC 5176)',
          detail: 'Динамічне повідомлення від ISE PSN до комутатора (стандарт **RFC 5176 — UDP 3799**, тоді як **типовий порт в IOS-XE — UDP 1700**, якщо не змінено `port 3799`) для зміни політики активної сесії: `CoA-Reauthenticate`, `CoA-Port-Bounce` (оновлення DHCP при зміні VLAN!) або `CoA-Terminate`.'
        },
        {
          term: 'IP Device Tracking (SISF)',
          detail: 'Сучасна `device-tracking policy` (Switch Integrated Security Features) відстежує ARP/ND/DHCP, щоб комутатор знав IP-адресу клієнта для застосування dACL та RADIUS accounting.'
        }
      ],
      architectureDetails: [
        'dACL проти Named ACL проти SGT: dACL зручно керувати централізовано в ISE, але кожен унікальний dACL витрачає записи TCAM на комутаторі. Named ACL зберігаються локально (економія TCAM, швидша автентифікація). TrustSec SGT масштабуються найкраще, оскільки політика не залежить від IP-адрес.',
        'Чому важливий CoA Port-Bounce: коли пристрій спершу потрапляє як `Unknown` MAB (карантинний VLAN 99), а через 5 секунд профільується через DHCP Option 55 як `Axis-Camera` (VLAN 200), звичайний `CoA-Reauth` переводить порт у VLAN 200 — але камера не оновить IP до закінчення оренди DHCP! `CoA-Port-Bounce` короткочасно рве лінк на ~1 с, змушуючи пристрій негайно отримати новий IP.',
        'Застереження щодо застарілого `ip device tracking`: на Catalyst 9000 IOS-XE завжди застосовуйте сучасну `device-tracking policy` на портах/VLAN із `tracking enable` і `security-level glean` (уникаючи старих глобальних проб IPDT, що спричиняли помилкові конфлікти IP у Windows!).',
        'Обмеження платформи та відкат: сотні унікальних dACL швидко заповнюють Security ACL TCAM на Catalyst 9200/9300 (контролюйте через `show platform hardware fed switch active fwd-asic resource tcam utilization`); дозволяйте на фаєрволах обидва порти CoA (`UDP 1700` і `3799`) та вимикайте Port-Bounce для критичних VoIP/OT вузлів.'
      ],
      cliTitles: [
        'SISF Device-Tracking, TrustSec та верифікація CoA на Catalyst 9000 (змодельований вивід)'
      ],
      expected:
        'Simulated evidence: `show ip access-lists dynamic` підтверджує встановлення персонального dACL у TCAM (`xACSACLx-IP-...`), а `show aaa dynamic-author statistics` показує `CoA requests received: 14, NAKs sent: 0`.',
      troubleshooting: [
        {
          symptom: 'Пристрій збігся з правилом Profiling в ISE і отримав новий VLAN через CoA, але лишився зі старим IP без доступу',
          causes: [
            'Профіль авторизації ISE надіслав `CoA-Reauthenticate` замість `CoA-Port-Bounce`, тому ОС пристрою не зафіксувала падіння лінку і не запросила новий DHCP.'
          ],
          resolution: [
            'Налаштуйте тип CoA профілювання в ISE (`Administration > System > Settings > Profiling > CoA Type`) на `Port Bounce` при дротовій зміні VLAN, або залишайте клієнта в одному VLAN, обмежуючи доступ через dACL/SGT.'
          ]
        },
        {
          symptom: 'ISE надсилає `CoA-Reauth`, але комутатор Catalyst відхиляє його (`NAK`) або ігнорує',
          causes: [
            'Відсутній `aaa server radius dynamic-author` із вірним IP/ключем PSN, або асиметрична маршрутизація на інший інтерфейс замість `ip radius source-interface`.'
          ],
          resolution: [
            'Перевірте лічильники NAK чи дропів через `show aaa dynamic-author statistics`.',
            'Звірте IP PSN і спільний ключ у `aaa server radius dynamic-author` із записом NAD в ISE та переконайтеся, що UDP 1700 дозволений на міжмережевих екранах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому TrustSec SGT масштабуються значно краще за Downloadable ACL (dACL) у великих корпоративних мережах?',
          a: 'dACL прив’язані до IP-адрес і застосовуються на вході кожного порту; підтримка тисяч IP-правил на комутаторах і фаєрволах вичерпує TCAM і ламається при зміні підмереж. TrustSec призначає рольовий 16-бітний SGT на вході та застосовує компактні `source-SGT -> destination-SGT` SGACL апаратно (або через SXP/VXLAN-GPO) незалежно від IP-адресації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Динамічне завантаження dACL та перевірка CoA Port-Bounce',
        objectives: [
          'Перевірити завантаження dACL у TCAM комутатора Catalyst та лічильники UDP 1700 CoA.'
        ],
        steps: [
          'Прив’яжіть `DT_ACCESS_POLICY` на порт доступу та автентифікуйте хост із профілем ISE, що містить dACL (`PERMIT-WEB-ONLY`).',
          'Перевірте `show access-session interface ... details` та `show ip access-lists dynamic`, щоб побачити прив’язаний `xACSACLx-IP-...` dACL.',
          'Ініціюйте CoA з ISE Live Logs і перевірте `show aaa dynamic-author statistics`.'
        ]
      }
    },
    'ise-tacacs-rbac-clearpass': {
      title: 'Адміністрування пристроїв TACACS+, RBAC та порівняння Cisco ISE і Aruba ClearPass',
      designBrief:
        'Налаштування зашифрованого TCP/49 TACACS+ із покроковою авторизацією команд і безпечним консольним відкатом на IOS-XE 17.15 та архітектурне порівняння Cisco ISE 3.4 і HPE Aruba ClearPass 6.12.',
      overview: 'Захист CLI/API доступу до мережевої інфраструктури вимагає централізованого TACACS+ із гранульованою авторизацією команд та аудитом — а не спільних локальних паролів `enable`. Крім того, старші мережеві інженери часто проєктують або мігрують між Cisco ISE та HPE Aruba ClearPass, що вимагає точного знання їхніх технічних відмінностей.',
      keyConcepts: [
        {
          term: 'TACACS+ (TCP 49) проти RADIUS (UDP 1812/1813 / RadSec 2083)',
          detail: 'Класичний TACACS+ (RFC 8907) використовує TCP 49, залишає 12-байтовий відкритий заголовок, застосовує MD5 XOR-обфускацію тіла (не справжнє криптографічне шифрування; RFC 9887 вводить TACACS+ over TLS 1.3) та розділяє AuthN, покомандну AuthZ і Acct для Device Admin. Класичний UDP RADIUS захищає `User-Password` (`Attr 2`, RFC 2865) / `Tunnel-Password` (`Attr 69`, RFC 2868), забезпечує цілісність через `Message-Authenticator` (`Attr 80`, RFC 3579) і шифрує внутрішні облікові дані в TLS при EAP-TLS/PEAP/TEAP, а повне шифрування пакета дає `RadSec` (`RFC 6614` TLS / `RFC 7360` DTLS на порту `2083`).'
        },
        {
          term: 'Shell Profile та Command Sets',
          detail: 'У робочому центрі Device Admin в ISE Shell Profile задає рівень привілеїв (`priv-lvl=15` або для NX-OS `shell:roles="network-admin"`), а Command Sets дозволяють/забороняють конкретні CLI-команди за regex (наприклад, дозволити `show`, заборонити `configure terminal`).'
        },
        {
          term: 'Безпечний резерв AAA (`if-authenticated` / `local`)',
          detail: 'Завжди додавайте `local` останнім методом резерву в списках AAA (і аварійний доступ на `line console 0`), щоб збій ISE/TACACS не заблокував доступ інженерам під час інциденту.'
        }
      ],
      architectureDetails: [
        'Персони ISE 3.4: PAN (Policy Administration Node — Active/Standby БД конфігурацій), MnT (Monitoring & Troubleshooting — логи/інтерфейс CoA), PSN (Policy Service Node — обробка RADIUS/TACACS+/Profiling) та pxGrid (обмін контекстом із фаєрволами/SIEM).',
        'Зважайте на `aaa authorization config-commands`: без цієї команди на IOS-XE `aaa authorization commands 15` перевіряє лише команди режиму Exec (наприклад, `configure terminal`) і пропускає підкоманди всередині `interface` чи `router bgp`!',
        'Завжди прив’язуйте `ip tacacs source-interface Loopback0` та налаштовуйте `single-connection` у сучасному IOS-XE 17.x + ISE 3.4, щоб повторно використовувати постійний сокет TCP 49 для всієї сесії замість відкриття нового TCP на кожну надіслану CLI-команду (окремі натискання клавіш передаються всередині SSH). Памʼятайте: RFC 8907 має відкритий 12-байтовий заголовок і MD5-обфускацію, а Management VRF дає лише маршрутизаційну ізоляцію, а не шифрування — для конфіденційності застосовуйте IPsec або TACACS+ over TLS (`RFC 9887`, TCP 300).',
        'Попередження про ризик і відкат: ніколи не ставте TACACS+ вище `local` на `CONSOLE_AUTH` і завжди тестуйте нові Shell/Command Sets у другій SSH-сесії, тримаючи першу авторизовану консоль відкритою.'
      ],
      cliTitles: [
        'IOS-XE 17.15 TACACS+ Device Admin із покроковою авторизацією команд і локальним резервом (змодельований вивід)'
      ],
      expected:
        'Simulated evidence: `show tacacs` підтверджує постійне зʼєднання `Single-Connection Open` на `TCP/49`, а ISE Device Admin Live Logs фіксують точні дозволи/відмови кожної CLI-команди.',
      comparisonTable: {
        title: 'Cisco ISE 3.4 проти HPE Aruba ClearPass 6.12 (порівняння корпоративних NAC)',
        headers: ['Критерій', 'Cisco ISE 3.4', 'HPE Aruba ClearPass (CPPM 6.12)'],
        rows: [
          ['Архітектура кластера', 'Окремі персони: PAN (2), MnT (2), PSN (до 50), pxGrid', 'Publisher + Subscribers (однорідні вузли політик + Insight)'],
          ['Модель ліцензування', 'Строкові Essentials / Advantage / Premier (за кількістю точок) + аддон Device Admin', 'Access (безстрокова/підписна за точками) + OnGuard/Onboard/TACACS+ включені в Access'],
          ['Мультивендорна підтримка', 'Сильна стандартна підтримка RADIUS; найглибші функції (dACL/TrustSec/IBNS 2.0) під Cisco', 'Вендор-незалежний за задумом; багаті нативні словники/CoA/DUR для Cisco, Aruba, Juniper, Arista'],
          ['EAP Chaining / TEAP', 'Нативний TEAP (ISE 3.4 реалізує RFC 7170 + RFC 9427 TLS 1.3; RFC 9930 замінив 7170 у 2026 р.)', 'Нативний TEAP (6.11+) + агент ClearPass OnGuard (постійний або разовий)'],
          ['Мікросегментація', 'Глибокі TrustSec SGT, матриці SGACL, нативна інтеграція SD-Access / Catalyst Center', 'Downloadable User Roles (DUR) для AOS-CX/AOS-10, динамічні VLAN/ACL, контекст фаєрволам'],
          ['Device Admin (TACACS+)', 'Вбудований Work Center (вимагає ліцензію Device Admin); гранульовані Shell/Command sets', 'Вбудований сервіс TACACS+ (входить без окремої ліцензії Device Admin у сучасних рівнях)'],
          ['Автоматизація та обмін даними', 'pxGrid 2.0, OpenAPI REST API, Ansible `cisco.ise`, хмарне розгортання AWS/Azure/OCI', 'REST API, Extension Store (Slack/ServiceNow/CrowdStrike), ClearPass Policy Manager API'],
          ['Найкращий сценарій', 'Середовища Cisco Catalyst/Nexus/SD-Access/Firepower, де потрібен наскрізний SGT', 'Гетерогенні мультивендорні кампуси (Aruba + Cisco + Juniper) із фокусом на швидкий старт']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Адміністратори не можуть увійти через VTY SSH з помилкою "Authorization failed", хоча пароль прийнято',
          causes: [
            'Автентифікація TACACS+ в ISE пройшла успішно, але етап `Authorization` впав через відсутність відповідного Shell Profile (`priv-lvl=15`), або пропущено `if-authenticated` під час недоступності TACACS.'
          ],
          resolution: [
            'Перегляньте ISE Device Admin Live Logs щодо правила авторизації та переконайтеся, що в Shell Profile активовано `Default Privilege = 15`.',
            'Підключіться через Console (`CONSOLE_AUTH` використовує `local` першим), якщо всі сервери TACACS недоступні.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому мережеві інженери використовують TACACS+ замість RADIUS для керування CLI маршрутизаторів і комутаторів?',
          a: 'RADIUS поєднує автентифікацію з авторизацією і не має стандартизованої покомандної авторизації CLI, а класичний UDP RADIUS приховує лише `User-Password`/`Tunnel-Password` (при цьому `Message-Authenticator` захищає цілісність, а `RadSec` RFC 6614/7360 шифрує весь канал). TACACS+ працює по TCP 49 і розділяє AuthN, покомандну AuthZ та Acct, дозволяючи ISE/ClearPass контролювати кожну команду — але через 12-байтовий відкритий заголовок і MD5 XOR-обфускацію RFC 8907 потребує ізольованого довіреного каналу/IPsec або переходу на TLS 1.3 (`RFC 9887`).',
          difficulty: 'Senior'
        },
        {
          q: 'Коли ви порекомендуєте Aruba ClearPass замість Cisco ISE (або навпаки) у новому проєкті?',
          a: 'Рекомендуйте Cisco ISE, коли інфраструктура переважно побудована на Cisco (Catalyst 9000, SD-Access, Firepower/Secure Firewall) і потрібна мікросегментація TrustSec SGT, інтеграція pxGrid та оркестрація Catalyst Center. Рекомендуйте Aruba ClearPass у мультивендорних мережах, де простота універсальних шаблонів CoA/DUR та включений у базову ліцензію TACACS+ знижують вартість експлуатації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Впровадження багаторівневого RBAC (NetOps Read-Only проти Admin) через TACACS+',
        objectives: [
          'Налаштувати покрокову авторизацію команд TACACS+ на IOS-XE та перевірити обмеження лише `show` проти повного `conf t`.'
        ],
        steps: [
          'Налаштуйте `TACACS_GRP` із `single-connection`, `aaa authorization config-commands` та захистом `CONSOLE_AUTH local`.',
          'У Device Admin в ISE створіть два Command Sets (`READ_ONLY_CMDS` лише для `show`; `FULL_ADMIN_CMDS` з дозволом усього, окрім непідтвердженого `reload`).',
          'Підключіться по SSH під кожним користувачем і переконайтеся, що `READ_ONLY` отримує `% Command authorization failed.` на `configure terminal`, а ISE Live Logs фіксують кожну команду.'
        ]
      }
    },
    'netconf-restconf-gnmi-mdt': {
      title: 'YANG-моделі NETCONF/RESTCONF та потокова телеметрія gRPC/gNMI (MDT)',
      overview: 'Застаріле опитування SNMPv3 перевантажує CPU комутаторів і пропускає мілісекундні сплески втрат між 5-хвилинними інтервалами. IOS-XE 17.15 нативно надає структуровані YANG-моделі OpenConfig, IETF і Cisco-IOS-XE через NETCONF/RESTCONF для транзакційної автоматизації конфігурацій та транслює стан у реальному часі через gRPC/gNMI Model-Driven Telemetry (MDT).',
      keyConcepts: [
        {
          term: 'Моделі даних YANG (Native проти OpenConfig проти IETF)',
          detail: 'Мова схем (RFC 7950), що описує конфігураційні (`rw`) та операційні (`ro`) дерева. `Cisco-IOS-XE-native` відображає функції IOS-XE 1:1; `openconfig-*` забезпечує вендор-незалежні моделі між Cisco/Arista/Juniper.'
        },
        {
          term: 'NETCONF (RFC 6241 — TCP 830)',
          detail: 'Протокол RPC поверх XML/SSH зі сховищами running/candidate, явним блокуванням (`lock`), перевіркою (`validate`), атомарним `commit` та автоматичним відкатом `confirmed-commit` — ідеальний для безвідмовних пайплайнів конфігурації.'
        },
        {
          term: 'RESTCONF (RFC 8040 — HTTPS 443)',
          detail: 'RESTful інтерфейс без збереження стану (HTTP/JSON), що відображає шляхи YANG у URL (`/restconf/data/...`). Зручний для Python `requests` або curl-скриптів, хоча не має мультивузлових транзакцій candidate-commit.'
        },
        {
          term: 'Model-Driven Telemetry (MDT) — Dial-Out проти Dial-In',
          detail: 'Dial-Out (`telemetry ietf subscription`): комутатор сам пушить дані YANG по gRPC/TCP (`kvGPB`/`GPB`) до колекторів Telegraf/TIG. Dial-In (gNMI TCP 9339/57400): колектор підключається до комутатора і викликає `Get`, `Set` або `Subscribe` (`sample` або подієвий `on-change`).'
        }
      ],
      architectureDetails: [
        'Завжди поєднуйте `telemetry ietf subscription` із потоками `on-change` для критичних змін стану (падіння BGP-сусіда, зміна oper-status інтерфейсу, відключення учасника стеку) та `periodic` (наприклад, 10–30 с `cadence`) для лічильників трафіку й CPU/пам’яті.',
        'На Catalyst 9000 під IOS-XE 17.15 увімкнення `gnxi` + `gnxi secure-init` запускає сервер gNMI/gNOI на захищеному TLS-порту 9339 (у продакшні потрібен Trustpoint/PKI сертифікат).',
        'Уникайте опитування величезних піддерев на кшталт `Cisco-IOS-XE-interfaces-oper` щосекунди на 48+ портах без фільтрації — використовуйте вузькі XPath-фільтри (наприклад, `/interfaces-ios-xe-oper:interfaces/interface/statistics`), щоб тримати навантаження `pubd`/`confd` нижче 2% CPU.'
      ],
      cliTitles: [
        'Налаштування NETCONF, RESTCONF, gNMI та MDT Dial-Out в IOS-XE 17.15'
      ],
      comparisonTable: {
        title: 'Порівняння протоколів керування мережею та телеметрії',
        headers: ['Протокол', 'Транспорт і кодування', 'Сховище / Відкат', 'Основний сценарій застосування'],
        rows: [
          ['SNMPv3', 'UDP 161/162 · ASN.1 BER MIB', 'Немає (stateless set/get)', 'Застарілий поллінг; повільний у масштабі, слабка конфігурація'],
          ['NETCONF', 'SSH TCP 830 · XML (YANG)', 'Candidate / Running / Confirmed-Commit', 'Промислова автоматизація IaC (Ansible, Nornir, Terraform)'],
          ['RESTCONF', 'HTTPS TCP 443 · JSON/XML (YANG)', 'Лише Running (stateless HTTP)', 'Легкі API-скрипти, CI/CD перевірки стану, Webhooks'],
          ['gNMI / MDT', 'HTTP/2 gRPC · Protobuf (GPB) / JSON', 'gNMI Set/Get/Subscribe', 'Субсекундна потокова спостережуваність (`on-change` + periodic)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Підписка MDT залишається у стані `Invalid` або `Disconnected` у `show telemetry ietf subscription all`',
          causes: [
            'Невірний синтаксис XPath (має точно відповідати префіксу/простору імен модуля YANG для даного релізу IOS-XE 17.15).',
            'Режим `on-change` замовлено для лічильника, що підтримує лише періодичну вибірку (`periodic`).'
          ],
          resolution: [
            'Перевірте точний XPath за схемою YANG пристрою (`netconf-yang` або `yang-suite`) і перегляньте поле `Notes` у `show telemetry ietf subscription <id> detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому gNMI / Model-Driven Telemetry усуває сліпі зони мікросплесків порівняно з опитуванням SNMPv3?',
          a: 'SNMP опитує плоскі таблиці OID кожні 300 секунд, навантажуючи CPU та усереднюючи 50-мілісекундні скидання черг або миттєві флапи BGP. MDT транслює структуровані метрики YANG з інтервалом 1–10 секунд і використовує подієві сповіщення `on-change` поверх HTTP/2 gRPC, даючи миттєву точність алертів при мінімальному навантаженні на площину керування.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Потокова передача інтерфейсів та стану BGP через gRPC/gNMI',
        objectives: [
          'Увімкнути `netconf-yang`, `restconf`, `gnxi` і налаштувати підписку `yang-push` на локальний колектор Telegraf/gnmic.'
        ],
        steps: [
          'Увімкніть `netconf-yang` і `restconf`; виконайте RESTCONF GET на `/restconf/data/Cisco-IOS-XE-native:native/hostname` через curl.',
          'Налаштуйте підписку MDT 101 (`periodic 1000` для статистики інтерфейсів) і 102 (`on-change` для стану BGP-сусідів).',
          'Вимкніть BGP-сусіда й зафіксуйте миттєвий `on-change` gRPC-пакет у `show telemetry internal connection` та логах колектора.'
        ]
      }
    },
    'catalyst-center-epc-packet-trace': {
      title: 'Catalyst Center Assurance, Embedded Packet Capture (EPC) та IOS-XE Packet-Trace',
      designBrief: 'Поєднуйте телеметрію Catalyst Center 2.3.7.x Assurance, Path Trace та контекст SWIM із локальними лічильниками EPC/FED на Catalyst 9000 та QFP Packet-Trace на Catalyst 8000 для ізоляції тихих втрат усередині ASIC.',
      overview: 'Старший інженер не може чекати, доки хтось поїде у віддалену філію з ноутбуком Wireshark і SPAN-відгалужувачем. Поєднання Catalyst Center Assurance/SWIM із вбудованим на пристрої IOS-XE Embedded Packet Capture (EPC) та діагностикою площини даних Packet-Trace/FED дозволяє локалізувати втрату пакетів безпосередньо всередині ASIC комутатора чи маршрутизатора.',
      keyConcepts: [
        {
          term: 'Catalyst Center Assurance та AI Analytics',
          detail: 'Збирає Streaming Telemetry, NetFlow, Syslog і дані ISE pxGrid для розрахунку Client/Network Health Scores, Intelligent Capture (iCAP) для бездротових кадрів та автоматизованого Root Cause Analysis збоїв DHCP/DNS/RADIUS.'
        },
        {
          term: 'SWIM (Software Image Management)',
          detail: 'Механізм життєвого циклу ПЗ у Catalyst Center для позначення Golden Image, попередніх перевірок, розповсюдження та активації ISSU/xFSU на сотнях комутаторів і WLC.'
        },
        {
          term: 'Embedded Packet Capture (EPC)',
          detail: 'Вбудоване захоплення пакетів у форматі Wireshark (`monitor capture`) в IOS-XE на Catalyst 9000 та Catalyst 8000 — захоплює як транзитну площину даних, так і площину керування CPU безпосередньо в RAM-буфер або `.pcap` на `flash:`.'
        },
        {
          term: 'Packet-Trace (QFP) проти діагностики FED Punt',
          detail: 'На Catalyst 8000/ASR1000 (шлях даних QFP) `debug platform packet-trace` показує точну функцію (NAT, ACL, IPsec, ZBFW), що відкинула пакет. На Catalyst 9000 (UADP ASIC / FED) `show platform software fed switch active punt cause` показує, чому пакети піднімаються на CPU або дропаються.'
        }
      ],
      architectureDetails: [
        'Найкраща практика EPC на Catalyst 9000: ЗАВЖДИ прив’язуйте вузький `access-list` (або `match ipv4 ...`) і обмежуйте `buffer size` (наприклад, 10–50 МБ) + `limit duration 60`, щоб захоплення на навантажених лінках 10G/25G не вичерпало DRAM комутатора і не перевантажило шлях punt до CPU!',
        'Control-Plane EPC: заміна інтерфейсу на `control-plane` захоплює пакети, що надходять на CPU комутатора (STP BPDU, LACP, OSPF, ARP, RADIUS) — безцінно, коли фізичні порти виглядають чистими, але падають протоколи керування.',
        'Апаратні лічильники дропів UADP на Catalyst 9000: коли EPC бачить вхід пакета, але він не виходить назовні, перевірте `show platform hardware fed switch active qos queue stats` (переповнення черг) та `show platform software fed switch active drop` / `punt cause summary`.'
      ],
      cliTitles: [
        'IOS-XE 17.15 Embedded Packet Capture (EPC) та C8000 Packet-Trace'
      ],
      troubleshooting: [
        {
          symptom: 'Навантаження CPU комутатора підскакує до 95% (`FED Punject` / `IOSd`) під час звичайного трафіку',
          causes: [
            'Петлі маршрутизації з вичерпанням TTL=1, шторми невідомого мультикасту/ARP gleaning або неправильно налаштований EPC без ACL-фільтра, що підіймає гігабіти транзитного трафіку на CPU.'
          ],
          resolution: [
            'Негайно перевірте `show platform software fed switch active punt cause summary` і відсортуйте за приростом лічильника, щоб знайти причину punt (наприклад, `RP<->Q` ARP, L2 control, TTL expired).',
            'Застосуйте Control Plane Policing (`CoPP` / `system cpp`) або усуньте першопричину петлі/glean-шторму.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому при діагностиці тихої втрати пакетів на маршрутизаторі Catalyst 8300 SD-WAN команда `debug platform packet-trace` перевершує стандартний `debug ip packet`?',
          a: '`debug ip packet` бачить лише пакети, підняті на CPU IOSd, і може покласти продакшн-маршрутизатор під навантаженням; основний транзитний трафік іде через площину даних QFP. `debug platform packet-trace` разом із `debug platform condition` безпечно працює безпосередньо в QFP лише для заданого 5-tuple, показуючи кожну пройдену функцію FIA (NAT, SD-WAN IPsec, ACL, ZBFW) і точний код причини дропу.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Захоплення та експорт живого .pcap через IOS-XE EPC і трасування QFP',
        objectives: [
          'Захопити відфільтрований двосторонній трафік на Catalyst 9000 без зовнішнього ноутбука та перевірити лічильники дропів QFP/FED.'
        ],
        steps: [
          'Створіть `CAP_FILTER` для конкретної пари тестових хостів і налаштуйте `monitor capture MY_CAP` із буфером 10 МБ та лімітом 30 с.',
          'Запустіть захоплення, згенеруйте HTTP/ICMP-трафік, зупиніть захоплення та експортуйте `flash:issue_cap.pcap` через SCP/TFTP у Wireshark.',
          'Виконайте `no monitor capture MY_CAP` для чистого видалення точки захоплення.'
        ]
      }
    },
    'cisco-cef-cam-tcam-paths': {
      title: 'Шляхи комутації Cisco: Control проти Data Plane, CAM/TCAM та CEF (FIB і Adjacency)',
      overview: 'Коли ламається апаратний форвардинг або комутатор вичерпує TCAM, перевірка лише CLI-конфігурації ніколи не покаже першопричину. Principal-інженери простежують пакети через площини Control, Data та Management, розрізняють Process, Fast і топологічний CEF switching, декодують пошук CAM/TCAM Value-Mask-Result (VMR) та діагностують стани CEF FIB/Adjacency і поляризацію балансування навантаження.',
      keyConcepts: [
        {
          term: 'Control проти Data проти Management Plane',
          detail: 'Control Plane (CPU/Route Processor: OSPF, BGP, EIGRP, STP, ARP) будує RIB/ARP і програмує апаратні таблиці. Data Plane (ASIC/QFP/UADP) пересилає транзитний трафік на швидкості лінії. Management Plane (SSH, NETCONF, gNMI, SNMP) обслуговує телеметрію та керування.'
        },
        {
          term: 'Process проти Fast проти CEF Switching',
          detail: 'Process switching обробляє кожен пакет на CPU (найповільніший, повний пошук у RIB). Fast switching кешує перший пакет потоку в route cache (`ip route-cache`). CEF (Cisco Express Forwarding) завчасно будує апаратні таблиці FIB + Adjacency із RIB/ARP, тож навіть найперший пакет комутується апаратно.'
        },
        {
          term: 'CAM проти TCAM (VMR: Value, Mask, Result)',
          detail: 'CAM (Content Addressable Memory) виконує точний бінарний пошук `0/1` для L2-таблиці MAC->порт->VLAN (`show mac address-table`). TCAM (Ternary CAM) додає третій стан `X` (не важливо) для зіставлення масок за один такт: ACL, класифікація QoS, PBR та L3 longest-prefix match.'
        },
        {
          term: 'Стани таблиць CEF FIB та Adjacency',
          detail: 'FIB дзеркалює RIB для L3 next-hop; Adjacency Table зберігає готові заголовки перезапису L2 з ARP/ND. Спеціальні записи: `Glean` (підключена підмережа ще без ARP — підіймає пакет на CPU для ARP-запиту), `Punt` (вимагає обробки CPU), `Drop`/`Discard`/`Null` (blackhole/ACL/Null0).'
        },
        {
          term: 'Поляризація CEF (CEF Polarization)',
          detail: 'Коли кілька рівноцінних кроків L3 ECMP на двох рівнях комутаторів хешують трафік за однаковими полями 5-tuple і однаковим seed, кожен наступний комутатор обирає той самий індекс лінку — залишаючи паралельні канали ECMP повністю порожніми.'
        }
      ],
      architectureDetails: [
        'Пастка розбіжності таймерів CAM та ARP: стандартний час старіння CAM становить `300` секунд (5 хв), тоді як стандартний таймаут ARP в Cisco — `14 400` секунд (4 години). Односпрямовані потоки (наприклад, UDP Syslog чи NetFlow) без зворотних кадрів вивітрюються з CAM через 5 хвилин, поки ARP лишається дійсним 4 години — перетворюючи юнікаст на постійний Unknown Unicast Flooding по всьому VLAN, доки не налаштовано `mac address-table aging-time` або не піде зворотний трафік.',
        'Збій при вичерпанні CAM: на відміну від IP-маршрутизації, L2 MAC-адреси неможливо сумаризувати. Коли таблиця CAM переповнюється (атака MAC flooding або надто великий плоский L2-домен), комутатор працює як хаб і заливає всі невідомі юнікасти у весь широкомовний домен.',
        'Вичерпання TCAM та шаблони SDM: кожен Catalyst 9000 ділить скінченну пам’ять TCAM між Security ACL, QoS, Routing (FIB) та SGT/EVPN через шаблони `sdm prefer` (вимагає перезавантаження). Розгортання ACL із багатьма діапазонами TCP-портів (`gt`/`lt`/`range`) витрачає регістри LOU і записи TCAM; при переповненні TCAM IOS-XE підіймає трафік на CPU (`FED punt`) або переходить на програмну комутацію.',
        'Сучасний IOS-XE Catalyst 9000 жорстко тримає CEF в ASIC UADP (`ip cef` не можна вимкнути на апаратному шляху даних C9K, на відміну від програмних маршрутизаторів/IOL, де `no ip route-cache cef` перемикає на Process/Fast switching для діагностики).',
        'Усунення поляризації CEF: IOS-XE використовує `ip cef load-sharing algorithm universal` (генерує унікальний per-router hash seed) або `include-ports source destination`, щоб комутатори різних рівнів ECMP обчислювали різні бакети хешу.'
      ],
      cliTitles: [
        'Верифікація CEF, Adjacency, CAM/TCAM та апаратного UADP в IOS-XE'
      ],
      comparisonTable: {
        title: 'Порівняння механізмів комутації та апаратних таблиць Cisco',
        headers: ['Механізм / Пам’ять', 'Ключ пошуку та апаратура', 'Навантаження CPU', 'Поведінка та режим відмови'],
        rows: [
          ['Process Switching', 'Повний пошук RIB + ARP для кожного пакета на CPU', 'Критичне (насичує CPU)', 'Останній резерв для несумісних опцій; викликає високий джиттер/втрати'],
          ['Fast Switching', 'Перший пакет на CPU; потік кешується програмно', 'Помірне (перший пакет)', 'Застаріле інвалідування кешу при змінах топології'],
          ['CEF (FIB + Adjacency)', 'Наперед збудований апаратний FIB + заголовок L2', 'Майже нульове (швидкість лінії)', 'Стандартний апаратний шлях; `Glean` підіймає нерозв’язані ARP на CPU'],
          ['CAM Table', 'Точний `0/1` MAC + VLAN -> вихідний порт', 'Нульове (ASIC)', 'Старіння 300 с проти 4 год ARP; заливає VLAN при переповненні'],
          ['TCAM Table', 'Трійковий `0/1/X` VMR (ACL, QoS, PBR, LPM)', 'Нульове до заповнення', 'Паралельний пошук за 1 такт; при переповненні підіймає на CPU (`FED`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CPU комутатора завантажено на 90%+, а `show platform software fed switch active punt cause summary` показує масові `Glean` або `ACL` punts',
          causes: [
            'Сканування/вірусний трафік на неіснуючі IP у великому підключеному `/16` SVI провокує тисячі `Glean` adjacency на CPU для ARP-запитів.',
            'Регіон TCAM ACL або Routing вичерпано (`100%` у `tcam utilization`), через що незбіжні потоки підіймаються на CPU.'
          ],
          resolution: [
            'Перевірте заповнення TCAM через `show platform hardware fed switch active fwd-asic resource tcam utilization`; ущільніть ACL через `object-group` або змініть профіль `sdm prefer`.',
            'Обмежте частоту `Glean` ARP через CoPP (`system cpp`) та уникайте надмірних `/16` SVI на ядерних маршрутизаторах.'
          ]
        },
        {
          symptom: 'Половина 4-лінкового L3 ECMP бандла Spine-Leaf несе 0% трафіку, тоді як два лінки перевантажені',
          causes: [
            'Поляризація CEF: верхній і нижній маршрутизатори використовують однаковий алгоритм хешування та seed, спрямовуючи потоки в ідентичні бакети.'
          ],
          resolution: [
            'Налаштуйте `ip cef load-sharing algorithm include-ports source destination` (або `universal`) та перевірте вибір шляху через `show ip cef exact-route <src> <dst>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть, що відбувається всередині CEF, коли Catalyst 9500 отримує найперший пакет для підключеного хоста, ARP якого ще не розв’язаний.',
          a: 'Запис FIB для підключеної підмережі `/24` вказує на `Glean` adjacency замість готового заголовка перезапису L2. Оскільки MAC-адреси призначення ще немає, апаратне забезпечення підіймає пакет на CPU (`Glean` punt), який генерує ARP Request у цьому SVI (з обмеженням CoPP). Щойно хост відповідає ARP Reply, CPU заповнює кеш ARP і програмує валідний запис Adjacency в ASIC, після чого всі наступні пакети йдуть на швидкості лінії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому 300-секундний таймер старіння CAM у парі з 4-годинним таймаутом ARP викликає тихе широкомовне заливання трафіком у ЦОД?',
          a: 'Для односпрямованого трафіку (UDP Syslog, експорт NetFlow або асиметричні шляхи через фаєрвол) комутатор вивчає MAC сервера лише тоді, коли той надсилає пакет або ARP Reply. Через 300 секунд тиші з боку сервера комутатор видаляє його MAC із CAM, тоді як клієнти ще 4 години тримають запис ARP і шлють юнікаст-кадри — змушуючи комутатор заливати їх у всі порти VLAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перехід CEF Glean->Adjacency, утилізація TCAM та хешування Exact-Route',
        objectives: [
          'Простежити заповнення FIB/Adjacency з ARP і маршрутизації та перевірити диверсифікацію хешу ECMP.'
        ],
        steps: [
          'Очистіть ARP на тестовому SVI (`clear ip arp <ip>`), виконайте `show ip cef <subnet> detail` для спостереження `Glean` adjacency, потім запустіть ping на хост і перевірте появу L2 MAC-перезапису в `show adjacency detail`.',
          'Виконайте `show platform hardware fed switch active fwd-asic resource tcam utilization` для аудиту заповнення Security ACL, QoS та FIB у TCAM.',
          'Перевірте 4 різні TCP-потоки через `show ip cef exact-route <src> <dst> <src-port> <dst-port>` для підтвердження розподілу по ECMP.'
        ]
      }
    },
    'cisco-enterprise-arch-intervlan': {
      title: 'Корпоративна архітектура Cisco, 3-Tier/Collapsed Core, Inter-VLAN Routing та VTP/DTP/PAgP',
      overview: 'Старші мережеві архітектори повинні обґрунтовувати фізичну й логічну модульність — точно знати, коли дворівневий Collapsed Core впирається в межу повнозв’язного масштабування (`B x (N - 2)`) і вимагає виділеного рівня Core, обирати оптимальну модель Inter-VLAN routing та усувати пастки застарілих протоколів L2 на кшталт DTP, перезапису ревізії VTPv1/v2 і розбіжностей узгодження EtherChannel.',
      keyConcepts: [
        {
          term: 'Модульна архітектура Cisco Enterprise',
          detail: 'Поділяє мережу на ізольовані за відмовами функціональні блоки: Enterprise Campus (Access/Distribution/Core + Data Center Spine-Leaf), Enterprise Edge (ISP/VPN/WAN), Service Provider Edge та Remote Locations (Філії/Cloud OnRamp).'
        },
        {
          term: '3-Tier Campus проти 2-Tier Collapsed Core',
          detail: 'Collapsed Core об’єднує Distribution і Core в одній парі шасі (ідеально для 1–2 будівель). Понад 2–3 блоки розподілу поєднання блоків без Core потребує повного графа (`B x (N - 2)` лінків — наприклад, 4 блоки по 2 комутатори = 24 лінки!), що робить виділений L3 Core обов’язковим.'
        },
        {
          term: 'Моделі Inter-VLAN Routing',
          detail: 'Router-on-a-Stick (сабінтерфейси 802.1Q на одному лінку — вузьке місце hairpin), Multilayer Switch SVI (`interface VlanX` — маршрутизація на швидкості ASIC) та Routed Switch Ports (`no switchport` — виділені L3 P2P-аплінки).'
        },
        {
          term: 'Загроза VTPv1/v2 проти VTPv3 / VTP Off',
          detail: 'VTPv1/v2 сліпо перезаписує `vlan.dat` усього кампусу, якщо підключити лабораторний комутатор із вищим Configuration Revision Number! Промисловий стандарт — `vtp mode off` (або `transparent`) чи VTPv3 (вибір Primary Server + приховані паролі + розширені VLAN).'
        },
        {
          term: 'Зміцнення DTP та Native VLAN',
          detail: 'Dynamic Trunking Protocol (`dynamic auto`/`desirable`) створює ризик несанкціонованого підняття транка (VLAN hopping). Завжди задавайте `switchport mode access` або `switchport mode trunk` ПЛЮС `switchport nonegotiate`, а Native VLAN переносьте з VLAN 1 на неробочий ізольований VLAN.'
        }
      ],
      architectureDetails: [
        'Математика Collapsed Core проти виділеного Core: при 2 комутаторах розподілу в кожному блоці (`N = 2B`) повна сітка між блоками вимагає `B * (N - 2)` міжблокових лінків (2 блоки = 4 лінки, 3 блоки = 12 лінків, 4 блоки = 24 лінки) та експоненційного росту сусідств маршрутизації. Виділена пара Core зводить кабелі до `2 * B` аплінків (`O(N)`) і ізолює зміни конфігурації від магістралі.',
        'Матриця узгодження EtherChannel: LACP (`active`/`active` або `active`/`passive`) — відкритий стандарт IEEE 802.3ad/802.1AX; PAgP (`desirable`/`desirable` або `desirable`/`auto`) — фірмовий протокол Cisco (за замовчуванням `non-silent` у `desirable`, `silent` у `auto`); статичний `on` (`on`/`on`) не надсилає PDU і загрожує петлями при помилці на сусіді. Пари `passive`+`passive` та `auto`+`auto` НІКОЛИ не збираються!',
        'У бандлі EtherChannel завжди використовуйте степінь двійки (2, 4 або 8 активних лінків). Оскільки XOR-хеш бере молодші 1, 2 або 3 біти (`00, 01, 10, 11`), бандл із 3 лінків розподіляє потоки нерівномірно у співвідношенні `2:1:1`!',
        'Перевіряйте хешування EtherChannel до заміни оптики: команда `test etherchannel load-balance interface port-channel <id> ip <src> <dst>` в IOS-XE точно показує, який фізичний порт обирає конкретний потік.'
      ],
      cliTitles: [
        'Зміцнення VLAN/Trunk у кампусі, маршрутизація SVI та перевірка EtherChannel'
      ],
      comparisonTable: {
        title: 'Довідник варіантів Inter-VLAN Routing та режимів EtherChannel',
        headers: ['Варіант / Режим', 'Площина керування / Протокол', 'Пропускна здатність', 'Продакшн-вердикт'],
        rows: [
          ['Router-on-a-Stick (ROAS)', 'Сабінтерфейси 802.1Q (`encapsulation dot1Q`)', 'Один фізичний лінк; смуга ділиться навпіл через hairpin', 'Лише периметр філій / DMZ фаєрвола; ніколи в ядрі кампусу'],
          ['Multilayer SVI (`interface Vlan`)', 'Локальний L3-інтерфейс на ASIC комутатора', 'Апаратна комутація CEF на швидкості лінії', 'Стандартний шлюз кампусу/ЦОД при локальних VLAN'],
          ['Routed Switch Port (`no switchport`)', 'Виділений P2P L3-інтерфейс (`/31`)', 'Швидкість CEF; нульовий оверхед STP', 'Стандарт для аплінків Core/Distribution та Routed Access'],
          ['LACP (`active`/`active` або `passive`)', 'IEEE 802.3ad / 802.1AX PDU', 'До 8 активних + 8 резервних лінків', 'Обов’язковий корпоративний стандарт для всіх вендорів'],
          ['PAgP (`desirable`/`auto`)', 'Пропрієтарні PDU Cisco', 'До 8 активних лінків', 'Лише старий Cisco-only; уникайте в нових проєктах'],
          ['Static (`on`/`on`)', 'Відсутній (без перевірки сусіда)', 'Безумовне об’єднання', 'Небезпечно (тихі петлі); лише якщо сусід не підтримує LACP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EtherChannel Guard переводить порти у `err-disabled` (`%PM-SP-4-ERR_DISABLE: channel-misconfig`)',
          causes: [
            'Одна сторона транка налаштована в `mode on`, тоді як інша не об’єднана або має розбіжність, через що однакові BPDU з різними Port ID приходять на порти бандлу.'
          ],
          resolution: [
            'Виконайте `show etherchannel summary` та `show lacp neighbor` на ОБОХ комутаторах.',
            'Переведіть обидві сторони в `channel-group <id> mode active`, звірте `allowed vlan` і `native vlan`, потім виконайте `shut` / `no shut`.'
          ]
        },
        {
          symptom: 'SVI `Vlan110` залишається у стані `up/down` (`line protocol is down`) після створення',
          causes: [
            'VLAN 110 відсутній у локальній базі VLAN (`vlan 110` не створено), або жоден активний access/trunk порт не пропускає VLAN 110 у стані STP Forwarding (правило `autostate`).'
          ],
          resolution: [
            'Переконайтеся, що `show vlan id 110` існує та `show interfaces trunk` показує VLAN 110 активним у forwarding, або додайте `no autostate` під `interface Vlan110` для постійної активності SVI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в EtherChannel завжди слід об’єднувати парну кількість лінків (степінь двійки: 2, 4, 8), а не 3 чи 5 лінків?',
          a: 'ASIC комутатора обчислює XOR-хеш вибраних полів і бере молодші N біт (1 біт для 2 лінків, 2 біти для 4, 3 біти для 8) як індекс у таблиці port-channel. Для 3 лінків ASIC все одно змушений оцінювати 2 біти (4 бакети: 00, 01, 10, 11) і прив’язує два бакети до одного порту — створюючи асиметричний перекіс 2:1:1.',
          difficulty: 'Senior'
        },
        {
          q: 'Як молодший інженер може випадково стерти всі VLAN у кампусі через VTPv2 і як назавжди це заблокувати?',
          a: 'У режимах VTPv1/v2 Server або Client будь-який комутатор із тим самим іменем домену VTP і вищим Configuration Revision Number перезаписує базу VLAN усіх комутаторів у домені — видаляючи навіть усі робочі VLAN, якщо в нього є лише VLAN 1. Назавжди усувайте ризик через `vtp mode off` (або `transparent`) на всіх комутаторах або через VTPv3 з єдиним призначеним Primary Server.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Зміцнений транкінг, SVI Autostate та перевірка хешу EtherChannel',
        objectives: [
          'Усунути ризики DTP/VTP, налаштувати маршрутизацію SVI та протестувати XOR-хешування 2-лінкового LACP.'
        ],
        steps: [
          'Встановіть `vtp mode off` і налаштуйте транк 802.1Q з `switchport nonegotiate` та `switchport trunk native vlan 999`.',
          'Створіть `interface Vlan110` до призначення будь-якого порту в VLAN 110, щоб зафіксувати `up/down` autostate, потім додайте активний порт і підтвердьте `up/up`.',
          'Запустіть `test etherchannel load-balance interface port-channel 10 ip ...` з послідовними та змішаними IP для перевірки вибору порту.'
        ]
      }
    },
    'cisco-iosxe-qos-mqc': {
      title: 'Архітектура IOS-XE QoS: DSCP/CoS, межі довіри, MQC, LLQ/CBWFQ та WRED',
      designBrief: 'Застосовуйте вхідні межі довіри (Trust Boundaries) на портах доступу Catalyst 9000, використовуйте маркування RFC 4594 DSCP/CoS у чергах UADP 2P6Q3T та обгортайте політики WAN LLQ/CBWFQ/WRED у батьківський шейпер HQoS на маршрутизаторах Catalyst 8000 QFP до того, як полісер оператора почне скидати голос.',
      overview: 'Просте нарощування пропускної здатності ніколи не рятує VoIP/відео від джиттеру під час мікровсплесків або розбіжності швидкостей LAN/WAN (наприклад, порт 10G на канал 500M DIA). Principal-інженери проєктують наскрізний QoS із жорсткими вхідними Trust Boundaries, маркуванням RFC 4594 DSCP/CoS, Modular QoS CLI (MQC), чергами Low Latency Queuing (LLQ) + CBWFQ, уникненням перевантажень WRED та вихідним Shaping проти вхідного Policing.',
      keyConcepts: [
        {
          term: 'Бюджети SLA застосунків (Голос / Відео / Дані)',
          detail: 'Інтерактивний голос допускає <= 150 мс односторонньої затримки, <= 30 мс джиттера та <= 1% втрати пакетів (передбачувані ~24–100 kbps на дзвінок). Інтерактивне відео допускає <= 150 мс затримки, <= 30 мс джиттера і <= 0.1–1% втрат при сплесках ключових кадрів.'
        },
        {
          term: 'CoS (802.1p 3 біти) проти DSCP (6 біт PHB)',
          detail: 'CoS (0–7) живе лише в тегах 802.1Q L2 і знімається на L3-хопах. DSCP (0–63) зберігається наскрізно в IP-заголовку: `EF (46)` для голосу, `AF41 (34)` для інтерактивного відео, `CS3 (24)`/`AF31` для сигналізації, `AF21 (18)` для транзакційних даних і `CS1 (8)` для Scavenger.'
        },
        {
          term: 'Trust Boundary (Межа довіри)',
          detail: 'Точна точка входу, де недовірені пристрої (ПК/принтери) скидаються/перемарковуються в `DSCP 0`, щоб користувачі не підробляли `EF 46`, тоді як довірені пристрої (IP-телефони Cisco через CDP/LLDP, AP, довірені транки) зберігають своє маркування.'
        },
        {
          term: 'MQC (Modular QoS CLI)',
          detail: 'Трирівневий фреймворк IOS-XE: `class-map` (ЯКИЙ трафік обирати за DSCP/ACL/NBAR2), `policy-map` (ЯК обробляти кожен клас — priority, bandwidth, queue-limit, police, shape) та `service-policy` (ДЕ застосовувати вхід/вихід).'
        },
        {
          term: 'LLQ (`priority`) проти CBWFQ (`bandwidth`)',
          detail: 'CBWFQ гарантує мінімальні частки смуги через зважені справедливі черги під час перевантаження. LLQ додає сувору пріоритетну чергу (`priority percent` — тримайте <= 33% лінку!), що обслуговується ПЕРЕД усіма іншими і автоматично обмежується полісером, щоб голос не задушив BGP/OSPF/дані.'
        },
        {
          term: 'WRED проти Tail Drop та Policing проти Shaping',
          detail: 'Tail Drop відкидає всі вхідні пакети при переповненні черги, викликаючи TCP Global Synchronization. WRED завчасно випадково скидає нижчі за пріоритетом TCP-пакети для рознесення відкатів вікна. Policing скидає/перемарковує надлишок (провокує ретрансміти TCP); Shaping буферизує надлишок у черзі (згладжує сплески перед повільнішим WAN/CIR).'
        }
      ],
      architectureDetails: [
        'Ніколи не налаштовуйте `priority` (LLQ) без явної стелі (`priority percent 20` або `priority <kbps>`) — необмежена пріоритетна черга може повністю задушити BGP/OSPF/SSH (`CS6`) та бізнес-трафік під час сплеску чи петлі.',
        'Hierarchical QoS (HQoS) на межі WAN: оскільки канали Metro-Ethernet / DIA фізично підключаються на 1G/10G Ethernet при контрактній швидкості ISP 200 Mbps CIR, інтерфейс маршрутизатора НІКОЛИ не бачить фізичного перевантаження! Потрібно накласти батьківську `policy-map` із `shape average 200000000` і вкласти дочірню `service-policy` LLQ/CBWFQ/WRED, щоб черги спрацьовували на ВАШОМУ маршрутизаторі до сліпого полісера провайдера.',
        'Застарілий `mls qos` (Catalyst 2960/3750) не існує на Catalyst 9000 IOS-XE! Catalyst 9000 використовує нативний MQC (`class-map` / `policy-map` / `table-map`) в ASIC UADP, а `auto qos` генерує стандартні шаблони MQC.',
        'У корпоративних кампусах класифікуйте та маркуйте ОДИН РАЗ на вхідній Trust Boundary комутатора доступу, довіряйте DSCP на магістральних транках (`trust dscp`), а чергування застосовуйте ЛИШЕ у точках перепідписки/перевантаження (аплінки або вихід WAN).',
        'Архітектура та пояснення для співбесіди: корпоративний IOS-XE QoS чітко розділяє крайове маркування (`table-map` / вхідний MQC) та планування черг у точках затору (`2P6Q3T` WTD на портах кампусу UADP проти 2/3-рівневого шейпінгу HQoS на інтерфейсах WAN QFP). На співбесідах перевіряють розуміння того, чому батьківський шейпінг ставлять трохи нижче CIR провайдера (~95%), щоб поглинути оверхед L2/FCS/QinQ/IPsec до спрацювання полісера оператора.',
        'Передумови: виміряйте або підтвердіть за договором точний CIR оператора, накладні витрати L2 (QinQ, PPPoE, IPsec) та одночасність голосу/відео перед розрахунком `shape average` і `priority percent`; з’ясуйте, чи підключені до портів IP-телефони (довіра CDP/LLDP) чи лише недовірені ПК, і ввімкніть `qos pre-classify` на шаблонах тунелів GRE/IPsec за потреби зіставлення внутрішнього 5-tuple.',
        'Платформні обмеження: ASIC `UADP` у Catalyst 9200/9300/9500 виконують апаратне вихідне чергування `2P6Q3T` (або `1P3Q3T` на молодших SKU) на рівні фізичного порту зі спільними буферами (`~6–36 MB`) і не підтримують багаторівневий HQoS-шейпінг на сабінтерфейсах, тоді як Catalyst 9500X (`Silicon One Q200`) переходить на `VoQ` (`80 MB` SRAM + `8 GB` HBM) без блокування черг; натомість платформи Catalyst 8300/8500 і ASR 1000 (`QFP`) керують тисячами віртуальних ієрархічних черг у пам’яті пакетів для sub-rate CIR та шейпінгу окремих тунелів SD-WAN/DMVPN.',
        'Попередження про операційний ризик: виставлення батьківського `shape average` рівно на `100%` CIR без запасу під L2-оверхед спричиняє тихі скиди голосoвого трафіку полісером ISP; необмежена черга `priority` може задушити маршрутизацію (`CS6`); а приєднання `ACCESS_UNTRUSTED_IN` на порт зі спільним IP-телефоном і ПК зіб’є маркування `EF` телефону без окремої класифікації Voice VLAN.',
        'Детермінований відкат: до змін збережіть `show policy-map interface` та секції `class-map`/`policy-map`. Швидко відкочуйте на рівні інтерфейсу через `no service-policy input ACCESS_UNTRUSTED_IN` або `no service-policy output WAN_PARENT_200M` — трафік миттєво повертається до стандартної черги FIFO без флапу лінка.'
      ],
      cliTitles: [
        'IOS-XE 17.15 Trust Boundary у кампусі та WAN HQoS (Shaper + LLQ + CBWFQ + WRED)',
        'Статистика політик QoS, лічильники черг UADP та верифікація HQoS'
      ],
      expected: 'Simulated evidence: `show policy-map interface GigabitEthernet0/0/0 output` підтверджує активний шейпер `WAN_PARENT_200M` на `200000000 bps`, завдяки чому `WAN_CHILD_QUEUING` контрольовано скидає `2419` пакетів через `random-detect dscp-based` у `class-default` і зберігає `0` втрат на `VOICE_EF` (`priority percent 20`).',
      comparisonTable: {
        title: 'Порівняння механізмів Policing, Shaping та чергування',
        headers: ['Інструмент', 'Поведінка при перевищенні', 'Вплив на буфер / затримку', 'Де застосовувати'],
        rows: [
          ['Policing (`police`)', 'Миттєво скидає або перемарковує надлишок (Token Bucket)', 'Нульова буферизація; викликає втрати/ретрансміти TCP', 'Вхідна Trust Boundary / межа пірингу ISP'],
          ['Shaping (`shape average`)', 'Буферизує надлишок у чергах до появи токенів', 'Додає затримку черги; запобігає tail drop провайдера', 'Вихід WAN на sub-rate каналах CIR (батьківський HQoS)'],
          ['LLQ (`priority`)', 'Суворе позачергове обслуговування (обмежене полісером)', '< 5 мс джиттеру черги; скидає понад ліміт', 'Голос реального часу (`EF 46`) та критичне керування'],
          ['CBWFQ (`bandwidth`)', 'Гарантована мінімальна частка смуги при заторі', 'Еластична буферизація до `queue-limit`', 'Відео (`AF41`), ERP (`AF21`), сигналізація (`CS3`)'],
          ['WRED (`random-detect`)', 'Імовірнісно скидає TCP заздалегідь до заповнення черги', 'Запобігає TCP Global Synchronization / bufferbloat', 'Класи з переважанням TCP `AF`/`BE` (ніколи на UDP `EF`!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Звук VoIP переривається під час великих бекапів через канал 200M ISP на інтерфейсі 1G, попри налаштований `priority percent 20`',
          causes: [
            'Відсутня батьківська політика `shape average 200000000` у HQoS! Оскільки фізичний порт працює на 1000 Mbps, IOS-XE не бачить перевантаження і обходить чергування LLQ — відправляючи сплески 1G прямо в жорсткий 200M полісер провайдера.'
          ],
          resolution: [
            'Обгорніть дочірню політику черг у батьківську `policy-map` із `shape average 200000000` (~95% від CIR з урахуванням L2-оверхеду) і перевірте появу скидів у `show policy-map interface`.'
          ]
        },
        {
          symptom: '`show policy-map interface` показує 0 збігів на `VOICE_EF`, хоча телефони передають RTP',
          causes: [
            'Попередній порт комутатора мав політику untrusted, що скинула `EF` у `DSCP 0`, або класифікація QoS відбувається після шифрування IPsec без `qos pre-classify`.'
          ],
          resolution: [
            'Перевірте маркування наскрізно через EPC/Wireshark, налаштуйте Trust Boundary для IP-телефонів (`auto qos voip cisco-phone` / CDP trust) і додайте `qos pre-classify` на тунельних інтерфейсах GRE/IPsec.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на класі голосу LLQ (`EF`) НІКОЛИ не вмикають WRED і навіщо потрібен HQoS Shaping на sub-rate WAN-каналах?',
          a: 'По-перше, WRED розрахований на TCP-потоки, щоб відправники зменшували вікно перевантаження до настання tail-drop; VoIP використовує UDP (який не реагує на дропи зменшенням швидкості), тому WRED лише псуватиме якість звуку. По-друге, на фізичному порту 1G/10G із лімітом провайдера 200 Mbps CIR мережева карта не бачить фізичного заповнення і не запускає чергування, якщо батьківський `shape average 200M` штучно не активує дочірній планувальник LLQ/CBWFQ.',
          difficulty: 'Principal'
        },
        {
          q: 'Що зламається на комутаторі доступу Catalyst 9300, якщо застосувати вхідну політику скидання `set dscp default` безпосередньо на порті зі спільним підключенням IP-телефона Cisco та ПК?',
          a: 'Прив’язка `class class-default / set dscp default` безумовно переписує пакети `DSCP EF (46)` і `CS3 (24)`, що надходять із Voice VLAN телефона, знижуючи пріоритет голосу до Best Effort. На спільних портах телефон+ПК використовуйте `auto qos voip cisco-phone` (або довіру `trust device cisco-phone` через CDP/LLDP чи явне розділення Voice/Data VLAN), щоб перемарковувався лише недовірений трафік ПК.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому IOS-XE відхиляє `service-policy output` з ієрархічним шейпінгом на L3-сабінтерфейсі Catalyst 9300/9500, але чисто виконує його на маршрутизаторі Catalyst 8300 QFP?',
          a: 'ASIC UADP у Catalyst 9300/9500 планують трафік через фіксовані вихідні черги фізичного порту `2P6Q3T` (`8` апаратних черг на порт) і не підтримують довільний по-VLAN/по-сабінтерфейсний ієрархічний шейпінг (за винятком окремих режимів C9500). Мікрокод Catalyst 8300/8500 QFP підтримує тисячі програмно-планованих віртуальних черг у пакетній DRAM для 2- і 3-рівневих дерев HQoS на кожен сабінтерфейс, VRF або тунель.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `qos pre-classify` є обов’язковим на тунелях WAN GRE/IPsec, коли `policy-map` MQC зіставляє внутрішні порти TCP/UDP або підмережі джерела замість зовнішнього заголовка DSCP?',
          a: 'За замовчуванням IOS-XE застосовує вихідну класифікацію QoS ПІСЛЯ інкапсуляції та шифрування IPsec ESP, коли внутрішні IP-адреси та порти L4 уже зашифровані. Увімкнення `qos pre-classify` на `interface Tunnel` зберігає метадані внутрішніх заголовків до шифрування, щоб вихідна політика MQC на фізичному інтерфейсі могла точно класифікувати застосунки на додачу до скопійованого зовнішнього байта DSCP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Побудова та стрес-тест HQoS Parent Shaper + Child LLQ/WRED',
        objectives: [
          'Перевірити захист трафіку DSCP `EF` з нульовими втратами при насиченні 50-мегабітного шейпера потоком TCP `class-default`.'
        ],
        steps: [
          'Налаштуйте `WAN_CHILD_QUEUING` (`EF` `priority percent 20`, `class-default` `bandwidth remaining percent 80` + `random-detect dscp-based`) всередині батьківської політики `shape average 50000000`.',
          'Навантажте канал потоком 80 Mbps TCP `DSCP 0` одночасно з 2 Mbps UDP `DSCP EF`.',
          'Виконайте `show policy-map interface` та переконайтеся, що `class-default` фіксує скиди WRED/tail-drop, а `VOICE_EF` має 0 втрат і мінімальний джиттер.'
        ]
      }
    },
    'cisco-eigrp-dual-wide-metrics': {
      title: 'Архітектура EIGRP: математика DUAL, Classic проти Wide Metrics, Named Mode та RTP',
      designBrief: 'Проєктуйте детерміновану маршрутизацію EIGRP Named Mode із 64-бітними Wide Metrics (`metric rib-scale`), точною перевіркою умови досяжності DUAL (`RD < FD`), нерівноцінним балансуванням `variance`, автентифікацією HMAC-SHA-256 та межами ізоляції запитів SIA через stub/summary на платформах Catalyst 9500 і Catalyst 8300.',
      overview: 'У великій мережі EIGRP перевірте умову здійсненності DUAL, перш ніж вважати шлях резервним. Порівняйте точність класичної та широкої метрик, відрізняйте метрику топології від масштабованого значення в RIB й обмежте поширення запитів під час відмови.',
      keyConcepts: [
        {
          term: 'Reliable Transport Protocol (RTP — IP Protocol 88)',
          detail: 'Транспортний рушій EIGRP поверх IPv4/IPv6 із мультикастом `224.0.0.10` / `FF02::A` і юнікаст-ретрансмісією. П’ять типів пакетів: Hello та ACK (ненадійні), Update, Query і Reply (надійні з відстеженням послідовності/ACK через SRTT/RTO).'
        },
        {
          term: 'Точні вимоги сусідства EIGRP',
          detail: 'Сусіди ПОВИННІ мати однакові: (1) номер Autonomous System (або AS у Named Mode), (2) значення K (`K1–K5` / `K6`), (3) первинну IP-підмережу (вторинні IP не будують сусідство!) та (4) автентифікацію (`hmac-sha-256` / MD5). Таймери Hello/Hold НЕ мусять збігатися (на відміну від OSPF).'
        },
        {
          term: 'Classic 32-bit проти Wide 64-bit Metrics',
          detail: 'За стандартних K складова пропускної здатності дорівнює цілій частині від ділення 10^7 на мінімальну швидкість у кбіт/с. Для 1 Гбіт/с це 10, для 10 Гбіт/с — 1. На вищих швидкостях точність знижується. Враховується також затримка. Wide Metrics підвищує точність, а metric rib-scale масштабує результат для RIB.'
        },
        {
          term: 'DUAL: FD, RD/AD та Feasibility Condition',
          detail: 'RD — відстань, яку повідомив сусід. FD — найменша локальна відстань від останнього переходу з Active до Passive. Вона може бути меншою за поточну метрику основного шляху. Умова RD < FD строга. Її невиконання саме по собі не доводить наявності петлі.'
        },
        {
          term: 'Нерівноцінне балансування (`variance`)',
          detail: 'Спочатку перевірте RD < FD. Порівняйте загальну метрику кандидата з метрикою найкращого шляху, помноженою на variance. Перевірте maximum-paths і встановлені маршрути. Variance не скасовує умову здійсненності.'
        },
        {
          term: 'Стан Active та Stuck-in-Active (SIA)',
          detail: 'Коли Successor падає, а Feasible Successor відсутній, маршрут переходить у стан `Active` і розсилає надійні Query сусідам. Якщо сусід не відповідає протягом Active timer (за замовчуванням 3 хв), EIGRP шле `SIA-Query` на 90-й секунді; відсутність `SIA-Reply` розриває сусідство.'
        }
      ],
      architectureDetails: [
        'Чому зміна Delay краща за зміну Bandwidth: EIGRP бере МІНІМАЛЬНУ смугу пропускання на шляху та СУМАРНУ затримку. Зміна `bandwidth` здатна зламати відсоткові розрахунки QoS/телеметрії або бути проігнорованою через вужчий лінк далі; зміна `delay` (або `offset-list`) детерміновано керує вибором шляху EIGRP без побічних ефектів.',
        'Classic проти Named Mode: `router eigrp <NAME>` (Named Mode) об’єднує address-family IPv4 та IPv6 в одному процесі, автоматично активує 64-бітні Wide Metrics, підтримує HMAC-SHA-256 (`af-interface default`) та чисто групує інтерфейсні таймери/passive/summary.',
        'Обмеження зони запитів EIGRP (запобігання SIA-штормам): завжди налаштовуйте `eigrp stub connected summary` на віддалених філіях/spokes, щоб Hub НІКОЛИ не слав Query у філії при флапах WAN, і сумаризуйте маршрути на межах розподілу (`summary-address`) — запит Query миттєво зупиняється на маршрутизаторі, чия сумаризація покриває префікс без активного компонентного маршруту.',
        'MTU і Hop Count в EIGRP: хоча MTU передається в оновленнях EIGRP, воно НЕ входить у формулу метрики (`K5=0` за замовчуванням), а слугує лише останнім тай-брейком при перевищенні `maximum-paths`.',
        'Архітектура та пояснення для співбесіди: EIGRP Named Mode обчислює 64-бітні Wide Metrics у пікосекундній пропускній здатності та сумарній затримці (коефіцієнт `65536`) перед діленням на `metric rib-scale 128` для 32-бітної RIB. На співбесідах завжди спершу доводьте `RD < FD`, перш ніж застосовувати `variance`, і пам’ятайте: Classic `delay` вимірюється в десятках мікросекунд (`10 µs`), тоді як Wide Metrics рахує пікосекунди.',
        'Передумови: уніфікуйте K-коефіцієнти (`K1=1, K2=0, K3=1, K4=0, K5=0, K6=0`) і `metric rib-scale 128` на всіх маршрутизаторах в AS, заздалегідь узгодьте ідентичні секрети або `key-chain` HMAC-SHA-256 на обох сусідах і переконайтеся, що маршрутизатори з `eigrp stub` є кінцевими філіями без транзиту між ядрами.',
        'Платформні обмеження: Catalyst 9300 (`Network Essentials` обмежує EIGRP лише stub-режимом; `Network Advantage` відкриває повний Named Mode/транзит/VRF) і Catalyst 9500 (`UADP`) програмують до 4–32 ECMP/UCMP next-hop у CEF залежно від `maximum-paths` і `sdm prefer`, тоді як Catalyst 8300/8500 та ASR 1000 (`QFP`) масштабують великі хаби DMVPN / EIGRP Over-the-Top (OTP) із тисячами сусідств і FRR/LFA на Wide Metrics.',
        'Попередження про операційний ризик: зміна `metric rib-scale` на робочих пристроях різко перераховує та перевстановлює маршрути EIGRP у RIB; змішування Classic 32-bit і Named 64-bit із нестандартним `rib-scale` спотворює вибір шляху на стиках; а ввімкнення `eigrp stub` на транзитному або подвійному вузлі пригнічує транзитні анонси й відрізає віддалені підмережі.',
        'Детермінований відкат: збережіть `show eigrp address-family ipv4 topology` і `show ip route eigrp` до змін. Відкочуйте правки `variance`, `delay` чи `metric rib-scale` безпосередньо в `topology base` / `af-interface` або відновлюйте збережену конфігурацію через `configure replace` із flash.'
      ],
      cliTitles: [
        'EIGRP Named Mode в IOS-XE 17.15 (64-bit Wide Metrics, SHA-256, Stub та Variance)',
        'Верифікація Wide Metrics, DUAL FD/RD та межі запитів Stub'
      ],
      expected: 'Simulated evidence: `show eigrp address-family ipv4 neighbors detail` підтверджує `Stub Peer Advertising (CONNECTED SUMMARY)` із `Suppressing queries`, а `topology 10.20.0.0/16` показує `State is Passive`, `FD is 1638400` (`RIB is 12800`) і Feasible Successor (`RD 983040 < FD 1638400`) для `variance 2`.',
      comparisonTable: {
        title: 'EIGRP Classic Mode проти Named Mode (Wide Metrics)',
        headers: ['Функція', 'Classic Mode (`router eigrp <AS>`)', 'Named Mode (`router eigrp <NAME>`)'],
        rows: [
          ['Розрядність метрики', '32 біти · нижча точність для швидких каналів', '64-бітна Wide Metrics (пікосекундна шкала до 4.2 Tbps)'],
          ['Підтримка Address Family', 'Окремі `router eigrp` та `ipv6 router eigrp`', 'Єдині AF IPv4 та IPv6 в одному іменованому блоці'],
          ['Автентифікація', 'Лише MD5 через key-chain', 'Нативний HMAC-SHA-256 + MD5'],
          ['Інтерфейсні налаштування', 'Розкидані між `interface` та `router`', 'Централізований `af-interface default` + перевизначення'],
          ['Сумісність з RIB', 'Нативні 32-бітні значення RIB', 'Масштабує 64-бітну метрику через `metric rib-scale` (за замовч. 128)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сусідство EIGRP періодично рветься з `%DUAL-5-NBRCHANGE: ... stuck-in-active` або таймаутами `SIA-Query`',
          causes: [
            'Флап магістрального лінку для маршруту без Feasible Successor розіслав Query на безліч не-stub філій через перевантажені/односпрямовані канали WAN, перевищивши 3-хвилинний Active timer.'
          ],
          resolution: [
            'Виконайте `show ip eigrp topology active` під час інциденту, щоб знайти застряглий префікс і невідповідаючого сусіда.',
            'Налаштуйте `eigrp stub connected summary` на всіх філіях/spoke та сумаризуйте префікси на межах розподілу, щоб зупинити розповсюдження Query.'
          ]
        },
        {
          symptom: 'Резервний шлях видно в `show ip eigrp topology all-links`, але він НЕ стає активним миттєво і не бере участі у `variance 2`',
          causes: [
            'Резервний шлях порушує умову DUAL Feasibility Condition (`Reported Distance >= поточний Successor Feasible Distance`), тому EIGRP виключає його через ризик петлі.'
          ],
          resolution: [
            'Порівняйте RD з історичним FD через show ip eigrp topology all-links. Локальна затримка змінює вартість шляху, але не повідомлену сусідом відстань. Перед змінами в лабораторії перевірте метрику на сусідньому маршрутизаторі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому EIGRP Classic Mode не розрізняє лінки 10G, 25G та 100G і як це виправляє Named Mode Wide Metrics?',
          a: 'Цілочисельне округлення може зрівняти складову пропускної здатності швидких каналів. Порівняйте мінімальну швидкість і сумарну затримку обох шляхів. Wide Metrics у Named Mode підвищує точність. Окремо перевірте топологічну метрику та масштабоване значення в RIB.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть DUAL Feasibility Condition і чому `variance` відмовляється балансувати шлях, метрика якого менша за `2 * FD`.',
          a: 'Шлях стає Feasible Successor лише тоді, коли Advertised/Reported Distance сусіда (`RD`) строго менша за поточну Feasible Distance локального маршрутизатора (`RD < FD`) — це гарантує, що сусід ближчий до цілі й не заверне петлю через нас. Команда `variance` оцінює ВИКЛЮЧНО Feasible Successors; якщо `RD >= FD`, `variance` ігнорує такий шлях незалежно від його загальної метрики.',
          difficulty: 'Senior'
        },
        {
          q: 'Який миттєвий збій маршрутизації станеться, якщо інженер помилково застосує `eigrp stub connected summary` на регіональному транзитному маршрутизаторі з двома аплінками замість кінцевої філії?',
          a: 'Маршрутизатор із `eigrp stub connected summary` виставляє прапор Stub у Hello-пакетах і припиняє анонсувати динамічні маршрути, вивчені від інших сусідів. Хаби перестають надсилати йому Query, а сам вузол перестає транслювати віддалені префікси між своїми інтерфейсами WAN/LAN — миттєво ізолюючи всі підмережі за цим транзитним маршрутизатором.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `metric rib-scale 128` перетворює 64-бітні Wide Metrics EIGRP у 32-бітну RIB IOS-XE і чому його асиметрична зміна в змішаній мережі Classic/Named спотворює вибір шляху?',
          a: 'Wide Metrics обчислює 64-бітні композитні значення до `65536` разів більші за Classic, щоб швидкі канали не втрачали точність. Перед встановленням у 32-бітну RIB Named Mode ділить 64-бітну метрику на `metric rib-scale` (за замовчуванням `128`). Зміна `rib-scale` лише на частині маршрутизаторів спотворює порівняння метрик RIB при редистрибуції та на межі між Classic 32-bit і Named 64-bit вузлами.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: EIGRP Named Mode, Feasibility Condition та ізоляція запитів Stub',
        objectives: [
          'Налаштувати EIGRP Named Mode з SHA-256 + `variance 2`, перевірити `RD < FD` у `topology all-links` та довести зупинку Query через `eigrp stub`.'
        ],
        steps: [
          'Зберіть трикутник із 3 маршрутизаторів під `router eigrp CORE_FABRIC` у Named Mode з `metric rib-scale 128`.',
          'Підберіть `delay` так, щоб Шлях B став Feasible Successor (`RD < FD`), увімкніть `variance 2` і перевірте нерівноцінні маршрути у `show ip route`.',
          'Увімкніть `eigrp stub connected summary` на філіальному маршрутизаторі, запустіть `debug eigrp packets query` і вимкніть loopback Hub, щоб підтвердити нульове поширення Query за межу stub.'
        ]
      }
    },
    'cisco-pbr-fhrp-nsf-sso': {
      title: 'Policy-Based Routing (PBR), тюнінг HSRPv1/v2 і GLBP та HA комутаторів (RPR / SSO / NSF)',
      designBrief: 'Поєднуйте апаратний Policy-Based Routing із перевіркою доступності (IP SLA verify-availability), детерміновані затримки витіснення HSRPv2/VRRPv3/GLBP та високу доступність супервізорів SSO/NSF — чітко розрізняючи ліміти TCAM PBR на Catalyst 9000 UADP і поведінку QFP PBR та NSF/SSO на Catalyst 8000 / ASR 1000.',
      overview: 'PBR дає змогу вибрати вихід за джерелом. FHRP обирає шлюз, а SSO та NSF підтримують відновлення площини керування. Окремо випробуйте кожен тип відмови. Перш ніж прогнозувати час відновлення, виміряйте втрати пакетів і час до першої успішної транзакції.',
      keyConcepts: [
        {
          term: 'Policy-Based Routing (PBR)',
          detail: 'Перекриває стандартний пошук у RIB за призначенням на вході (`ip policy route-map`) або для локального трафіку маршрутизатора (`ip local policy route-map`) через `route-map` (джерело/призначення IP, L4-порти, довжина пакета `length`, DSCP) для задання власного next-hop.'
        },
        {
          term: '`set ip next-hop` проти `set ip default next-hop`',
          detail: 'Критична різниця порядку: `set ip next-hop` перевіряє PBR ДО таблиці маршрутизації (повертається до RIB лише при падінні next-hop). `set ip default next-hop` спершу шукає конкретний маршрут у RIB і застосовує PBR ЛИШЕ якщо конкретного маршруту немає (або є тільки маршрут за замовчуванням).'
        },
        {
          term: 'PBR + IP SLA Verify-Availability',
          detail: 'Звичайний `set ip next-hop` перевіряє лише локальний інтерфейс/ARP — і сліпо дропає пакети при збої всередині ISP! Поєднання `set ip next-hop verify-availability <ip> <seq> track <id>` з IP SLA + Object Tracking робить PBR чутливим до реальної доступності.'
        },
        {
          term: 'HSRPv1 проти HSRPv2 проти VRRP проти GLBP',
          detail: 'HSRPv1 (`224.0.0.2`, групи 0–255, vMAC `0000.0c07.acXX`); HSRPv2 (`224.0.0.102`, групи 0–4095 під номери VLAN, IPv6, vMAC `0000.0c9f.fXXX`); VRRP (RFC 5798, `224.0.0.18`, vMAC `0000.5e00.01XX`); GLBP (єдиний AVG роздає клієнтам до 4 AVF vMAC `0007.b400.XXYY` за `round-robin`/`weighted`/`host-dependent` — лише для безпетльових топологій).'
        },
        {
          term: 'HA супервізорів: RPR проти RPR+ проти SSO проти NSF',
          detail: 'RPR і RPR+ відрізняються рівнем підготовки резервного модуля на підтримуваних платформах. SSO синхронізує підтримуваний стан. NSF може зберегти пересилання під час відновлення маршрутизації за підтримки сусідів. Окремо виміряйте втрати пакетів, відновлення маршрутів і застосунку.'
        }
      ],
      architectureDetails: [
        'Математика Preempt Delay у HSRP/VRRP: ніколи не вмикайте `standby <g> preempt` без `delay minimum` (приблизно на 50% довше за час завантаження і збіжності IGP, наприклад `preempt delay minimum 180`). Без затримки перезавантажений комутатор розподілу перехоплює роль HSRP Active одразу після підняття SVI — ще до вивчення маршрутів OSPF/BGP — створюючи 100% blackhole для всього VLAN!',
        'CEF-комутований проти Process-комутованого PBR: на сучасних IOS-XE Catalyst 9000/8000 стандартний PBR (`match ip address` + `set ip next-hop`) працює апаратно в CEF/QFP (`show ip policy`). Проте складні `set ip next-hop recursive` чи `match length` можуть переходити на CPU залежно від ASIC — завжди перевіряйте статистику TCAM/QFP.',
        'Стан-машина HSRP та Gratuitous ARP: маршрутизатори проходять `Initial -> Listen -> Speak -> Standby -> Active`. Під час перемикання новий Active розсилає 3 кадри Gratuitous ARP (GARP) для Virtual IP/MAC, щоб L2-комутатори миттєво оновили свої таблиці CAM.',
        'Чому GLBP не працює у петльових L2-топологіях: GLBP покладається на єдиний AVG, що відповідає клієнтам різними MAC-адресами AVF. У петльових STP-топологіях або vPC/SVL асиметричні зворотні шляхи та заблоковані лінки STP ламають GLBP; використовуйте його лише на безпетльових агрегаціях.',
        'Передумови: перевірте глобально `ip cef`, підтвердьте запас ACL/PBR TCAM перед прив’язкою `ip policy route-map` на SVI Catalyst 9000, увімкніть `standby version 2` для VLAN > 255 та переконайтеся, що `show redundancy states` показує `STANDBY HOT` (`sso`), а сусіди підтримують NSF Helper перед налаштуванням `nsf`.',
        'Платформні обмеження: Catalyst 9300/9500 (`UADP`) виконують стандартний PBR (`match ip address` + `set ip next-hop`) у вхідному TCAM — непідтримувані правила (`match length`, масивні рекурсивні next-hop або переповнення TCAM; для VRF-aware PBR потрібна `Network Advantage`) скидають пакети на CPU; Catalyst 8300/8500 та ASR 1000 (`QFP`) обробляють складний PBR, відстеження IP SLA і подвійний RP NSF/SSO в пакетній DRAM без вичерпання TCAM комутатора, тоді як Catalyst 9200 / односупервізорні шасі взагалі не мають SSO/NSF.',
        'Попередження про операційний ризик: звичайний `set ip next-hop` без `verify-availability ... track` створює тихі blackhole-провали при збої всередині провайдера за активного лінку до CPE; пропуск `preempt delay minimum` рве вихідний трафік VLAN при перезавантаженні комутатора; і ані SSO, ані NSF не дають абсолютної нульової втрати пакетів — завжди заміряйте реальну втрату транзиту (`50 ms–2s`) та перевіряйте підтримку NSF Helper у сусідів.',
        'Детермінований відкат: до змін зафіксуйте `show ip policy`, `show standby brief`, `show track` і `show redundancy states`. Миттєво зніміть PBR командою `no ip policy route-map RM_PBR_GUEST` на `Vlan99`, скоригуйте пріоритет/витіснення HSRP на SVI без обриву лінків, а параметри `nsf` / `redundancy mode` змінюйте лише у плановому вікні робіт.'
      ],
      cliTitles: [
        'PBR із перевіркою IP SLA (Verify-Availability), MHSRP та NSF/SSO',
        'Верифікація спрацювань PBR, IP SLA Track, стану HSRP та SSO/NSF'
      ],
      expected: 'Simulated evidence: `show route-map RM_PBR_GUEST` підтверджує `verify-availability 198.51.100.1 10 track 10 [up]` із `148920` апаратними збігами PBR, `show standby brief` фіксує `Vl10 Grp 10` у стані `Active` (`Standby 10.10.10.3`), а `show redundancy states` підтверджує `peer state = 8 -STANDBY HOT` у режимі `sso`.',
      comparisonTable: {
        title: 'Режими резервування супервізорів Catalyst',
        headers: ['Режим резервування', 'Стан Standby Supervisor', 'Поведінка лінійних карт', 'Час простою при відмові'],
        rows: [
          ['RPR (Route Processor Redundancy)', 'Частково завантажений; конфіг не синхронізовано', 'Перезавантажує ВСІ лінійні карти при перемиканні', 'Виміряйте на пристрої'],
          ['RPR+ (Enhanced RPR)', 'Завантажено route engine; таблиці L2/L3 порожні', 'Лінійні карти лишаються живими, але порти/сесії скидаються', 'Виміряйте на пристрої'],
          ['SSO (Stateful Switchover)', 'Повністю ініціалізований; конфіг + L2/MAC + порти синхронізовані', 'Без перезавантаження карт; порти не флапають', 'Виміряйте на пристрої'],
          ['NSF + SSO (Nonstop Forwarding)', 'SSO + збереження RIB/CEF через Graceful Restart', 'ASIC/CEF форвардить пакети безперервно під час перебудови RIB', 'Виміряйте на пристрої']
        ]
      },
      troubleshooting: [
        {
          symptom: 'PBR не перемикає трафік після відмови каналу всередині ISP, створюючи blackhole для `10.99.0.0/16` попри резервний маршрут BGP',
          causes: [
            'У `route-map` вказано `set ip next-hop <isp-gw>` без `verify-availability ... track`; оскільки локальний Ethernet до CPE провайдера у стані up/up і ARP живий, PBR продовжує гнати пакети в мертвого ISP.'
          ],
          resolution: [
            'Налаштуйте IP SLA + `track` на віддалений вузол ISP та оновіть PBR на `set ip next-hop verify-availability <gw> 10 track 10`.'
          ]
        },
        {
          symptom: 'Будівля втрачає зовнішній зв’язок на 90 секунд щоразу після перезавантаження Distribution-1',
          causes: [
            'У HSRP `standby preempt` відсутній `delay minimum` — Distribution-1 миттєво перехоплює роль Active до завершення збіжності OSPF/BGP на аплінках.'
          ],
          resolution: [
            'Додайте `standby <group> preempt delay minimum 180` (та `nsf`), щоб Distribution-1 дочекався підняття сусідств IGP/BGP і заповнення RIB перед поверненням ролі Active.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка точна різниця поведінки між `set ip next-hop` та `set ip default next-hop` у route-map PBR?',
          a: '`set ip next-hop` перевіряє PBR ДО таблиці маршрутизації — примусово спрямовуючи відповідні пакети на цей next-hop, навіть якщо в RIB є точніший маршрут (повертається до RIB лише за недосяжності next-hop). `set ip default next-hop` СПОЧАТКУ перевіряє RIB; якщо в RIB є конкретний не-дефолтний маршрут до цілі, перемагає звичайна маршрутизація, і PBR спрацьовує лише за відсутності точного маршруту.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому NSF потребує SSO і навіщо поєднувати HSRP `preempt` із `delay minimum`?',
          a: 'SSO зберігає підтримуваний стан під час перемикання супервізора. NSF залежить від підтримки протоколів і сусідів. Відкладіть витіснення HSRP до підтвердження доступності висхідних маршрутів. Виміряйте час перерви й перевірте актуальність наступних переходів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інтерфейсна команда `ip policy route-map` не перехоплює контрольний трафік, згенерований самим маршрутизатором (SNMP, TACACS+, IP SLA), і яка окрема команда для цього потрібна?',
          a: 'Інтерфейсний `ip policy route-map` перевіряє ВИКЛЮЧНО транзитні пакети, що надходять у цей інтерфейс, і не торкається трафіку з локального CPU маршрутизатора. Щоб застосувати PBR до локально згенерованих пакетів (наприклад, спрямувати проби IP SLA або моніторинг через резервного ISP), потрібно налаштувати `ip local policy route-map <name>` у глобальній конфігурації.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте виконання PBR у TCAM Catalyst 9500 UADP та пакетній пам’яті Catalyst 8300 QFP, коли правила містять нестандартні критерії на кшталт довжини пакета (`match length`) або рекурсивних next-hop.',
          a: 'ASIC UADP на Catalyst 9500 покладаються на обмежену таблицю вхідного Security/PBR TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`); додавання `match length` або вичерпання TCAM змушує пакети PBR підніматися на CPU (`iosd`), обвалюючи пропускну здатність. Маршрутизатори Catalyst 8300 QFP виконують гнучкий PBR і багатокроковий tracking у пакетній DRAM без лімітів TCAM комутатора, тому краще підходять для складного WAN PBR.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Тест `set ip next-hop` проти `set ip default next-hop` та перемикання PBR через IP SLA',
        objectives: [
          'Перевірити лічильники збігів PBR, порівняти порядок `next-hop` та `default next-hop` і викликати автоперемикання через IP SLA.'
        ],
        steps: [
          'Застосуйте `RM_PBR_GUEST` на `Vlan99` з `set ip next-hop verify-availability ... track 10` і перевірте зростання лічильників у `show route-map`.',
          'Перевірте ping до внутрішнього маршруту в RIB із `set ip next-hop` (перекриває RIB) проти `set ip default next-hop` (перемагає RIB).',
          'Заблокуйте ICMP до цілі IP SLA; переконайтеся, що `show track 10` перейшов у `Down`, а трафік прозоро повернувся до звичайної таблиці маршрутизації.'
        ]
      }
    }
  }
};
