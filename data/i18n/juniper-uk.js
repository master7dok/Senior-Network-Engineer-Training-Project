/**
 * Juniper Networks — Ukrainian (uk) Localization Overlay
 * Preserves all CLI commands, syntax, and technical acronyms in English.
 */
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['juniper'] = {
  tagline: 'Junos OS / Evolved, QFX/EX EVPN-VXLAN (CRB/ERB), маршрутизація MX, безпека SRX та Mist AI',
  versionFocus: 'Junos OS 24.4 / 25.2 · Junos OS Evolved · Mist AI та Marvis VNA (2026–2027)',
  categories: {
    'junos-fundamentals': {
      name: 'Основи Junos OS та операційна досконалість',
      summary: 'Чітке розділення Routing Engine (RE) і Packet Forwarding Engine (PFE), транзакційні candidate-конфігурації, атомарні commit-и та безпечний rollback.'
    },
    'junos-dc-campus-switching': {
      name: 'Комутація ЦОД та кампусних мереж (QFX / EX)',
      summary: 'Стекування Virtual Chassis, відмовостійкість ESI-LAG Active-Active та архітектури EVPN-VXLAN CRB проти ERB на платформах QFX і EX.'
    },
    'junos-enterprise-sp-routing': {
      name: 'Корпоративна та провайдерська маршрутизація (MX Series)',
      summary: 'Інженерія політик BGP policy-options, communities, багатообласний OSPF, Routing Instances (VRF) та субсекундне виявлення BFD.'
    },
    'junos-srx-firewalls': {
      name: 'Міжмережеві екрани SRX NGFW та безпека',
      summary: 'Stateful конвеєр обробки пакетів flowd у SRX, security zones/policies, порядок обчислення NAT, Chassis Cluster HA та route-based IPsec VPN.'
    },
    'juniper-mist-ai': {
      name: 'Juniper Mist AI та AIOps-операції',
      summary: 'Хмарна мікросервісна архітектура для Wired, Wi-Fi та WAN Assurance на базі SLE, Marvis VNA і динамічної телеметрії.'
    }
  },
  subcategories: {
    'junos-architecture-commits': {
      name: 'Архітектура та транзакційне конфігурування',
      summary: 'Опануйте ізоляцію control/data plane у Junos, candidate проти active конфігурації, commit confirmed та сценарії rollback.'
    },
    'junos-vc-esilag': {
      name: 'Virtual Chassis та мультіхомінг ESI-LAG',
      summary: 'Зрозумійте механізми запобігання split-brain у кампусному Virtual Chassis та сучасний EVPN ESI-LAG замість застарілого MC-LAG.'
    },
    'junos-evpn-vxlan-crb-erb': {
      name: 'Проєктування фабрик EVPN-VXLAN (CRB проти ERB)',
      summary: 'Порівняйте топології Centrally-Routed Bridging (CRB) та Edge-Routed Bridging (ERB) на фабриках QFX і EX.'
    },
    'junos-bgp-ospf-policy': {
      name: 'BGP Policy-Statements, Communities та OSPF',
      summary: 'Створюйте детерміновані політики маршрутизації із семантикою обчислення term у Junos, BGP communities, областями OSPF та BFD.'
    },
    'junos-routing-instances-vrfs': {
      name: 'Routing Instances, VRF та витік маршрутів (Route Leaking)',
      summary: 'Ізолюйте тенантів і WAN-домени за допомогою інстансів virtual-router проти vrf, rib-groups та auto-export.'
    },
    'junos-srx-flow-nat': {
      name: 'Security Zones, Policies та архітектура NAT',
      summary: 'Опануйте first-path потік пакетів SRX, зонні та глобальні політики, а також обчислення Source/Destination/Static NAT.'
    },
    'mist-assurance-marvis': {
      name: 'Wired / Wi-Fi / WAN Assurance та Marvis VNA',
      summary: 'Керуйте Juniper EX/QFX, точками доступу Mist AP та шлюзами SRX/SSR за допомогою Service Level Expectations і ШІ-усунення першопричин.'
    }
  },
  topics: {
    'junos-control-forwarding-commits': {
      title: 'Control Plane проти Forwarding Plane, Candidate Config та безпечний Commit',
      overview: 'Junos OS побудована на суворому розділенні між Routing Engine (RE, на базі FreeBSD або Linux у Junos Evolved) та Packet Forwarding Engine (PFE, спеціалізовані ASIC Triton/Express/Broadcom). У поєднанні з транзакційною двофазною моделлю конфігурації (candidate проти active) інженери отримують атомарну валідацію, детермінований перегляд змін та автоматичний відкат від випадкової втрати доступу до керування.',
      keyConcepts: [
        {
          term: 'Routing Engine (RE) проти Packet Forwarding Engine (PFE)',
          detail: 'RE виконує демони control plane (rpd для маршрутизації, dcd для інтерфейсів, chassisd для апаратури, mgd для CLI/API) і будує RIB (inet.0). PFE отримує лише активну таблицю пересилання (FIB) через внутрішній канал і комутує пакети апаратно; навіть при перезапуску rpd транзитний трафік не переривається (Nonstop Active Routing).'
        },
        {
          term: 'Candidate проти Active Configuration та Ephemeral DB',
          detail: 'Зміни в режимі configure ніколи не впливають на живий трафік до виконання commit. Junos зберігає до 50 історичних конфігурацій (0 — активна, 1..49 архівовані на локальному накопичувачі). Ephemeral-інстанси обходять candidate commit для субсекундної програмної інʼєкції маршрутів або фільтрів.'
        },
        {
          term: 'commit check та show | compare',
          detail: 'show | compare показує уніфікований diff (+ / -) між candidate та active конфігурацією (або відносно rollback N). commit check виконує повну синтаксичну й семантичну перевірку (наприклад, посилання на неіснуючий prefix-list) без активації змін.'
        },
        {
          term: 'commit confirmed <minutes>',
          detail: 'Активує candidate-конфігурацію на обмежений час зворотного відліку (типово 10 хвилин; 1–65535 хв). Якщо до завершення таймера не виконати повторний commit (або commit check), Junos автоматично виконує rollback до попередньої active-конфігурації та надсилає syslog-попередження — незамінно при зміні WAN-аплинків чи firewall-фільтрів.'
        },
        {
          term: 'Junos OS проти Junos OS Evolved',
          detail: 'Класична Junos працює на FreeBSD з мікроядрами PFE; Junos OS Evolved (використовується на QFX5130/5220/5230, PTX10000) працює на нативному Linux із єдиною Distributed State Database (DDS), де кожен демон і драйвер ASIC функціонує як незалежний процес із можливістю перезапуску.'
        }
      ],
      architectureDetails: [
        'Захист control plane (CoPP) у Junos реалізується через stateless firewall-фільтри, застосовані до lo0.0 (input); відсутність фільтра на lo0 залишає демони RE вразливими до TTL-1/control-plane флудів, тоді як помилковий фільтр без дозволу на BGP/OSPF/SSH/BFD миттєво обриває протоколи.',
        'На платформах із подвійним RE (MX480/MX960, EX9200) Graceful Routing Engine Switchover (GRES) зберігає стан PFE при перемиканні RE, Nonstop Active Routing (NSR) синхронізує TCP/стан протоколів rpd, а commit synchronize атомарно записує candidate-конфігурацію на обидва RE.',
        'configure exclusive блокує базу candidate від паралельних редагувань, тоді як configure private надає кожному оператору ізольовану копію candidate, комітячи лише його власну дельту.'
      ],
      cliTitles: [
        'Безпечний транзакційний процес змін і перевірка Rollback',
        'Захист Routing Engine за допомогою Loopback Firewall-фільтра (CoPP)'
      ],
      troubleshooting: [
        {
          symptom: 'Commit завершується помилкою "mgd: commit failed" або блокування бази даних',
          causes: [
            'Інший інженер або скрипт автоматизації (Mist/Ansible/Netconf) утримує активне блокування configure exclusive.',
            'У спільній базі candidate залишилися незакомічені застарілі зміни.',
            'Недостатньо місця на /var/tmp або /config flash на RE.'
          ],
          resolution: [
            'Виконайте `show system users` та `show configuration | compare` в операційному режимі для перевірки активних сесій.',
            'Використовуйте `configure private` для ізольованого редагування або завершіть завислу сесію командою `request system logout user <name>` після узгодження з командою.',
            'Виконайте `request system storage cleanup dry-run` і видаліть старі core-дампи/логи, якщо flash заповнено >90%.'
          ]
        },
        {
          symptom: 'BGP або BFD починає флапати одразу після застосування input firewall-фільтра на lo0.0',
          causes: [
            'Фільтр на lo0.0 у Junos перевіряє УСІ пакети, адресовані RE через будь-які інтерфейси, включно з транзитними протоколами маршрутизації та динамічними портами повернення.',
            'Відсутні явні правила accept для встановлених TCP-сесій (наприклад, високих портів BGP) або одно-/багатохопових портів BFD 3784/4784.'
          ],
          resolution: [
            'Завжди тестуйте зміни фільтра lo0 через `commit confirmed 3`.',
            'Дозвольте `source-port bgp` ТА `destination-port bgp` з `tcp-established` для вихідних BGP-сесій і перевіряйте лічильники `show firewall filter PROTECT-RE` (`RE-DROPS`), щоб виявити заблокований контрольний трафік.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть операційну різницю між `configure`, `configure private` та `configure exclusive` у Junos і коли доречний кожен режим.',
          a: 'Звичайний `configure` використовує єдину глобальну базу candidate для всіх підключених користувачів: якщо Інженер А виконає `commit`, незавершені правки Інженера Б теж застосуються. `configure private` надає кожному приватну копію active-конфігурації та комітить лише його власну дельту — ідеально для командного траблшутингу. `configure exclusive` встановлює блокування запису, не допускаючи паралельних правок — оптимально для великих вікон обслуговування та автоматизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим `commit confirmed` і `rollback 0` відрізняються від `commit` і `rollback 1`?',
          a: '`commit confirmed N` миттєво активує нову конфігурацію й запускає N-хвилинний таймер; якщо його не підтвердити повторним `commit` (або `commit check`), Junos автоматично відкочується до попередньої active-конфігурації. `rollback 0` скасовує незакомічені правки у вашому поточному буфері candidate (повертаючи до active), тоді як `rollback 1` завантажує в candidate конфігурацію, яка була активною до останнього commit, щоб переглянути `show | compare` і застосувати її.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з транзитним трафіком data plane при аварійному перезапуску `rpd` на QFX або MX з одним RE, і як Junos Evolved покращує ізоляцію демонів?',
          a: 'Оскільки PFE зберігає власний FIB, завантажений із RE, транзитні пакети продовжують апаратно пересилатися під час перезапуску `rpd` (за умови, що NSR/Graceful Restart не дає пірам скинути маршрути). У Junos OS Evolved RE працює на нативному Linux із Distributed Data Store (DDS): демони та драйвери PFE є відокремленими мікросервісами, що дозволяє перезапускати їх незалежно й відтворювати стан без впливу на шасі.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Безаварійна зміна конфігурації та захист Control Plane на lo0.0',
        objectives: [
          'Відпрацювати `configure private`, `show | compare`, `commit check` і `commit confirmed`',
          'Впровадити та перевірити захисний фільтр Routing Engine на `lo0.0` без розриву BGP/OSPF'
        ],
        steps: [
          'Увійдіть у `configure private` на лабораторному вузлі vEX/vQFX/vMX з активним BGP-сусідом.',
          'Створіть фільтр `PROTECT-RE`, навмисно пропустивши BGP, застосуйте до `lo0.0` і виконайте `commit confirmed 1`.',
          'Спостерігайте за падінням BGP, переконавшись, що SSH не втрачено, і дочекайтеся автоматичного rollback через 60 секунд.',
          'Перевірте запис про авто-rollback у `show system commit`, потім додайте коректний term для `port bgp` і підтвердьте назавжди.'
        ]
      }
    },
    'junos-automation-netconf-pyez': {
      title: 'NETCONF, PyEZ, команди завантаження конфігурації та телеметрія gNMI',
      overview: 'Junos проєктувалася API-first навколо XML та NETCONF (RFC 6241) задовго до появи сучасних засобів мережевої автоматизації. Кожна CLI-команда має пряму відповідність 1:1 до XML RPC, забезпечуючи надійну автоматизацію без парсингу тексту за допомогою PyEZ, Ansible, Terraform та потокової телеметрії OpenConfig gNMI.',
      keyConcepts: [
        {
          term: 'NETCONF over SSH (Port 830)',
          detail: 'Нативний протокол керування XML-RPC, що підтримує блокування candidate-конфігурації, `<validate>`, `<commit confirmed/>` та структуровані операційні RPC (`| display xml rpc`).'
        },
        {
          term: 'load merge проти load replace проти load override',
          detail: '`load merge` додає/оновлює секції; `load replace` замінює лише блоки з тегом `replace:` у payload (ідеально для керування окремою BGP-групою чи prefix-list); `load override` перезаписує ВСЮ конфігурацію.'
        },
        {
          term: 'Rescue Configuration',
          detail: 'Перевірена еталонна конфігурація, збережена через `request system configuration rescue save`, яку можна швидко відновити командою `rollback rescue` під час аварійного відновлення.'
        }
      ],
      architectureDetails: [
        'Додавання `| display xml rpc` або `| display json` до будь-якої операційної команди Junos розкриває точний структурований RPC або схему, необхідну для скриптів PyEZ чи REST API.',
        'Junos Telemetry Interface (JTI) транслює нативні сенсорні дані та моделі OpenConfig через gRPC/gNMI (`system services extension-service request-response grpc`) безпосередньо в Mist AI, Telegraf або Prometheus.'
      ],
      cliTitles: [
        'Активація NETCONF, телеметрії gNMI та інспекція XML RPC'
      ],
      troubleshooting: [
        {
          symptom: 'Запуск Ansible/PyEZ `load override` випадково видалив інтерфейс керування або облікові записи',
          causes: [
            'Використано режим `override` із частковим фрагментом конфігурації замість `merge` або `replace`.'
          ],
          resolution: [
            'Завжди обгортайте автоматизовані пуші в `confirm=5` у PyEZ (`cu.commit(confirm=5)`), а остаточний `cu.commit()` викликайте лише після автоматизованих post-check перевірок.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому при автоматизації оновлення одного prefix-list через PyEZ або NETCONF варто використовувати `load replace` замість `load merge` чи `load override`?',
          a: '`load merge` лише додає нові записи й залишає видалені застарілі префікси. `load override` небезпечний, бо при неповному шаблоні може затерти решту конфігурації пристрою. `load replace` із тегом `replace:` хірургічно замінює тільки вказаний іменований prefix-list, не зачіпаючи інші розділи.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Виявлення NETCONF RPC та безпечна часткова заміна конфігурації',
        objectives: ['Отримати RPC-запити з CLI Junos', 'Перевірити семантику `load replace`'],
        steps: [
          'Виконайте `show bgp neighbor | display xml rpc` і проаналізуйте RPC `<get-bgp-neighbor-information>`.',
          'Перевірте `load replace terminal` зі зміненим `prefix-list` і впевніться через `show | compare`, що видалені рядки позначені символом `-`.'
        ]
      }
    },
    'junos-vc-vs-esilag': {
      title: 'EX/QFX Virtual Chassis проти EVPN ESI-LAG (All-Active Multihoming)',
      overview: 'Кампусні комутатори Juniper EX4100/EX4400 широко використовують Virtual Chassis (VC) для єдиного control plane в шафах IDF, тоді як сучасні ЦОД (QFX5120/QFX5130) та кампусні ядра (EX4650/EX9200) замінюють пропрієтарний MC-LAG і великі стеки на стандартизований EVPN ESI-LAG (RFC 7432), забезпечуючи вендоронезалежний Active-Active мультіхомінг із незалежними control plane.',
      keyConcepts: [
        {
          term: 'Ролі Virtual Chassis (VC) та захист від Split-Brain',
          detail: 'VC обирає Primary (RE), Backup (RE) і ролі Linecard через виділені порти VCP. У 2-вузловому VC часто потрібне налаштування `no-split-detection`, щоб збій одного кабелю не вимкнув резервний вузол, проте найкраща практика — 3+ учасники або подвійне кільце VCP із кворумом.'
        },
        {
          term: 'ESI-LAG (Ethernet Segment Identifier LAG)',
          detail: 'Два або більше незалежних leaf-комутаторів мають однакове 10-байтне значення `esi` та ідентичний LACP `system-id` на своїх низхідних `ae`-інтерфейсах. Для підключеного сервера чи комутатора доступу обидва leaf виглядають як один партнер LACP — і без жодного міжкомутаторного peer-link (на відміну від vPC або MLAG!).'
        },
        {
          term: 'Маршрути EVPN Type-1 (EAD) та Type-4 (ES)',
          detail: 'Маршрути Type-4 Ethernet Segment виявляють усі leaf-вузли з одним ESI й проводять вибори Designated Forwarder (DF), щоб лише ОДИН leaf пересилав BUM-трафік у локальний сегмент. Маршрути Type-1 Ethernet Auto-Discovery оголошують досяжність для швидкого групового відкликання MAC та aliasing (ECMP-балансування на всі leaf).'
        },
        {
          term: 'Правило Split-Horizon в EVPN',
          detail: 'Коли Leaf-1 надсилає BUM-пакет через фабрику VXLAN із міткою ESI, Leaf-2 (із тим самим ESI) відкидає його перед відправкою в локальний ESI-LAG, унеможливлюючи L2-петлі без Spanning Tree.'
        }
      ],
      architectureDetails: [
        'На відміну від Cisco vPC або Arista MLAG, EVPN ESI-LAG підтримує 3- або 4-сторонній active-active мультіхомінг і усуває вузьке місце виділеного peer-link та залежність при оновленні ПЗ.',
        'Кожен leaf у парі ESI-LAG ПОВИНЕН мати однаковий LACP `system-id` та `admin-key` на інтерфейсі `ae`, щоб сервер/комутатор знизу зібрав єдиний бандл LACP замість переведення половини лінків у стан suspended.'
      ],
      cliTitles: [
        'Інтерфейс QFX/EX EVPN ESI-LAG Active-Active для сервера чи комутатора доступу',
        'Попередньо налаштований стек EX4400 Virtual Chassis (Preprovisioned)'
      ],
      troubleshooting: [
        {
          symptom: 'LACP-бандл сервера переводить у Collecting/Distributing лише лінки до Leaf-1; порти на Leaf-2 у Standby',
          causes: [
            'Невідповідність `aggregated-ether-options lacp system-id` між Leaf-1 і Leaf-2.',
            'Різні або дубльовані значення `esi`, що блокують синхронізацію EVPN Type-4 DF/ESI.'
          ],
          resolution: [
            'Виконайте `show lacp interfaces ae10` на обох leaf і переконайтеся в ідентичності Actor System ID.',
            'Перевірте `show evpn ethernet-segment`, щоб обидва loopback VTEP були у списку `ESI peers` у режимі `all-active`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Juniper рекомендує EVPN ESI-LAG замість застарілого MC-LAG або великих стеків Virtual Chassis у сучасних ЦОД та кампусних ядрах?',
          a: 'Virtual Chassis обʼєднує всі комутатори в єдиний control plane, створюючи спільний радіус ураження при програмних збоях чи апгрейдах. Застарілий MC-LAG спирається на пропрієтарний ICCP і обмежений 2 комутаторами. EVPN ESI-LAG використовує стандартні маршрути BGP EVPN Type-1 і Type-4 для all-active мультіхомінгу на незалежних комутаторах, масштабується понад 2 піри, усуває єдину точку відмови ICCP/peer-link і дозволяє оновлювати leaf-вузли незалежно.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку роль виконує вибір Designated Forwarder (DF) у EVPN ESI-LAG і який тип маршруту BGP ним керує?',
          a: 'Маршрути BGP EVPN Type-4 (Ethernet Segment) обмінюються ESI та IP-адресами VTEP між усіма leaf-комутаторами, підключеними до одного мультіхомінг-сегмента. Вони виконують вибір DF (зазвичай через modulus або HRW-хешування), щоб тільки один leaf пересилав BUM-трафік з overlay у локальний сегмент, запобігаючи дублюванню пакетів при збереженні active-active юнікасту на всіх leaf.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Перевірка EVPN ESI-LAG та тестування відмовостійкості',
        objectives: ['Налаштувати ESI-LAG на парі leaf', 'Перевірити маршрути Type-1/Type-4 та перемикання DF'],
        steps: [
          'Налаштуйте однакові `esi` і `lacp system-id` на Leaf-1 та Leaf-2 у бік підключеного сервера/комутатора.',
          'Перегляньте `show bgp group EVPN-OVERLAY` і `show route table bgp.evpn.0` для перевірки NLRI Type-1 та Type-4.',
          'Вимкніть `ae10` на Leaf-1 і простежте швидке відкликання MAC та субсекундне перемикання трафіку на Leaf-2.'
        ]
      }
    },
    'junos-crb-vs-erb': {
      title: 'Архітектури EVPN-VXLAN: CRB проти ERB та конфігурація MAC-VRF',
      overview: 'Juniper стандартизує кампусні та дата-центрові фабрики EVPN-VXLAN навколо двох ключових моделей маршрутизації: Centrally-Routed Bridging (CRB), де шлюзи IRB розташовані на рівні spine/core, та Edge-Routed Bridging (ERB), де кожен leaf містить Anycast IRB-шлюз для оптимального east-west трафіку. Сучасні версії Junos 23.4+/24.4+ надають перевагу інстансам MAC-VRF замість застарілого глобального `default-switch`.',
      keyConcepts: [
        {
          term: 'CRB (Centrally-Routed Bridging)',
          detail: 'Leaf-комутатори виконують лише L2 VXLAN bridging (VTEP), тоді як L3 IRB-шлюзи розміщені на Spine/Core. Простіше налаштування IP/VRF на бюджетному обладнанні доступу, але міжпідмережевий east-west трафік робить hairpin через spine.'
        },
        {
          term: 'ERB (Edge-Routed Bridging)',
          detail: 'Кожен leaf виступає одночасно як L2 VTEP і L3 Anycast Gateway (ідентичні IP шлюзу IRB та Anycast MAC на всіх leaf). Між-VLAN east-west трафік маршрутизується безпосередньо на вхідному leaf за один прохід, залишаючи spine чистою IP underlay + BGP Route Reflector.'
        },
        {
          term: 'Тип інстансу MAC-VRF',
          detail: 'Сучасний тенант-ізольований контейнер EVPN у Junos (`instance-type mac-vrf`), що підтримує режими `vlan-based`, `vlan-aware` або `vlan-bundle`. Знімає обмеження глобального `switch-options` і дозволяє перетин VLAN ID між різними тенантами.'
        },
        {
          term: 'Типи маршрутів EVPN 2, 3 та 5',
          detail: 'Type-2 оголошує MAC і привʼязки MAC+IP хостів; Type-3 (IMET) формує списки реплікації для BUM-трафіку; Type-5 (IP Prefix) рекламує агреговані/зовнішні IP-підмережі в L3 VRF без потреби в MAC-записах хостів.'
        }
      ],
      architectureDetails: [
        'У схемах Juniper ERB spine-комутатори зазвичай не містять жодних клієнтських VLAN чи VRF — вони працюють виключно як eBGP/OSPF underlay-маршрутизатори та iBGP EVPN Route Reflector (зі збереженням `no-nexthop-change` і `vtep-source-interface` на leaf).',
        'Symmetric IRB у Junos EVPN використовує виділений Layer 3 VNI (`vni` всередині `instance-type vrf`), завдяки чому як вхідний, так і вихідний leaf виконують маршрутизацію у межах тенантного VRF без необхідності мати кожен VLAN на кожному leaf.'
      ],
      comparisonTable: {
        title: 'Juniper EVPN-VXLAN: порівняння CRB та ERB',
        headers: ['Критерій проєктування', 'CRB (Centrally-Routed Bridging)', 'ERB (Edge-Routed Bridging)'],
        rows: [
          ['Розташування шлюзу (IRB)', 'На комутаторах Spine / Core', 'На кожному Leaf / Distribution (Anycast IRB)'],
          ['Шлях East-West між VLAN', 'Hairpin: Leaf -> Spine (L3 IRB) -> Leaf', 'Маршрутизація на вхідному Leaf -> VXLAN -> Вихідний Leaf'],
          ['Навантаження та роль Spine', 'Термінація L3 VRF/IRB + великі таблиці ARP/ND', 'Легкий IP Underlay + лише EVPN Route Reflector'],
          ['Вимоги до заліза Leaf', 'Менший розмір FIB/VRF (чистий L2 VTEP)', 'Потрібна апаратна L3 маршрутизація VXLAN + Symmetric IRB (QFX5120/EX4400+)'],
          ['Оптимальний сценарій 2026–2027', 'Малий/середній кампус із застарілим доступом', 'Сучасні ЦОД та фабрики Mist Campus Fabric IP Clos']
        ]
      },
      cliTitles: [
        'Junos ERB Leaf: MAC-VRF (VLAN-Aware) + тенантний L3 VRF'
      ],
      troubleshooting: [
        {
          symptom: 'Тихі хости за віддаленим VTEP не проходять ARP або між-VLAN маршрутизацію в ERB',
          causes: [
            'Конфлікт налаштувань ARP-супресії (`no-arp-suppression`) або розбіжність Anycast MAC на інтерфейсах IRB між leaf.',
            'Underlay MTU < 1550 байтів (VXLAN додає 50 байтів заголовка IP/UDP/VXLAN; фрагментовані пакети VTEP тихо відкидаються).'
          ],
          resolution: [
            'Виконайте `ping overlay tunnel-type vxlan vni 10100 ...` або перевірте наскрізний jumbo MTU (9000–9216) на всіх транзитних лінках underlay.',
            'Проаналізуйте `show evpn database` і `show ethernet-switching vxlan-tunnel-end-point remote` для перевірки досяжності VTEP та вивчення Type-3 IMET.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому при проєктуванні кампусної або DC-фабрики Juniper варто обирати ERB замість CRB — і коли CRB усе ще виправдана?',
          a: 'ERB усуває петлеподібну маршрутизацію (trombone/hairpin) через spine, розміщуючи Anycast IRB на кожному leaf, залишаючи spine легкими (IP underlay + BGP Route Reflector) та лінійно масштабуючи east-west пропускну здатність. CRB доцільна в brownfield-кампусах, де комутатори доступу не підтримують апаратний VXLAN L3 IRB або коли політика безпеки вимагає централізувати весь між-VLAN трафік на ядрі чи фаєрволі.',
          difficulty: 'Principal'
        },
        {
          q: 'Що таке `instance-type mac-vrf` у Junos OS і навіщо Juniper її запровадив?',
          a: 'Раніше Junos розміщував усі EVPN VLAN у єдиному глобальному інстансі `default-switch`, що обмежувало мультитенантність і забороняло дублювання VLAN ID. `mac-vrf` надає окремі L2 EVPN routing-instance для кожного тенанта з власними Route Distinguisher, Route Target і типами сервісу (`vlan-based`, `vlan-aware`, `vlan-bundle`), чітко ізолюючи control plane тенантів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Розгортання 2-Leaf фабрики ERB із MAC-VRF',
        objectives: ['Налаштувати eBGP/OSPF underlay + iBGP EVPN overlay', 'Перевірити маршрути Type-2/Type-3/Type-5 та локальну L3 IRB маршрутизацію'],
        steps: [
          'Налаштуйте Jumbo MTU (9216) та loopback VTEP на Leaf-1, Leaf-2 і Spine-1.',
          'Активуйте `TENANT-A-L2` (`mac-vrf`) і `TENANT-A-L3` (`vrf`) з `irb.100` на обох leaf.',
          'Перевірте `show route table TENANT-A-L2.evpn.0` і протестуйте між-VLAN ping через VXLAN.'
        ]
      }
    },
    'junos-policy-bgp-ospf-bfd': {
      title: 'BGP policy-options, Communities, багатообласний OSPF та BFD',
      overview: 'Маршрутизатори Juniper MX є основою магістральних мереж операторів та корпоративних WAN-вузлів завдяки прозорості політик маршрутизації Junos. На відміну від route-map у Cisco, `policy-options policy-statement` у Junos оперує впорядкованими блоками `term` із чіткими умовами `from`, діями `then` та зрозумілим керуванням потоком (`accept`, `reject`, `next term`, `next policy`).',
      keyConcepts: [
        {
          term: 'Обчислення Term у політиках та Flow Control',
          detail: 'Term-и оцінюються зверху вниз. `accept` або `reject` є термінальними діями, що миттєво завершують увесь ланцюжок політик. Нетермінальні дії (наприклад, `local-preference 200`, `community add NO-EXPORT`) змінюють атрибути і передають керування далі ЛИШЕ за наявності `next term` або за відсутності термінальної дії; без збігу спрацьовує політика протоколу за замовчуванням (BGP за замовчуванням приймає й віддає всі маршрути BGP!).'
        },
        {
          term: 'route-filter проти prefix-list',
          detail: '`prefix-list` перевіряє лише точний збіг, якщо не обгорнутий у `prefix-list-filter <name> orlonger`. `route-filter` всередині term підтримує вбудовані оператори: `exact`, `longer`, `orlonger`, `upto /24`.'
        },
        {
          term: 'BGP Standard, Extended та Large Communities',
          detail: 'Описуються один раз у `policy-options community <name> members [ 65000:100 large:65000:1:100 ]`, а далі застосовуються чи змінюються (`community add`, `community set`, `community delete`) у term-ах `policy-statement`.'
        },
        {
          term: 'Багатообласний OSPF та інтеграція BFD',
          detail: 'У Junos обовʼязково вказують `reference-bandwidth` (наприклад, `100g` чи `1t` для ядер 400G), щоб лінки 10G/100G не отримували однакову вартість 1. Активація `bfd-liveness-detection` у OSPF чи BGP забезпечує суб-50мс виявлення збоїв, або `micro-bfd` на кожному лінку LAG.'
        }
      ],
      architectureDetails: [
        'КРИТИЧНА ОСОБЛИВІСТЬ JUNOS: Політика BGP за замовчуванням приймає й анонсує ВСІ активні маршрути BGP до eBGP і iBGP пірів! Завжди налаштовуйте явні вхідні та вихідні ланцюжки `policy-statement`, що закінчуються явним `reject`, на зовнішніх eBGP пірах для запобігання витоку маршрутів (route leak).',
        'При експорті direct/static маршрутів в OSPF або BGP правило `from protocol direct` + `then accept` обовʼязково обмежуйте через `route-filter` або конкретний `interface`.'
      ],
      cliTitles: [
        'Продуктивна eBGP-політика MX із Communities, фільтрацією префіксів та BFD',
        'Багатообласний OSPF з Reference Bandwidth 100G та NSSA-областю'
      ],
      troubleshooting: [
        {
          symptom: 'Вихідна політика BGP змінює Local-Pref або Community у Term 1, але префікси відкидаються в кінці політики',
          causes: [
            'Term 1 не містив `accept` або `next term` і провалився до кінцевого catch-all `reject`, АБО Term 1 виконав `accept` до того, як Term 2 встиг додати іншу community.'
          ],
          resolution: [
            'Використовуйте `then next term` у блоках тегування/модифікації атрибутів і ставте `then accept` у фінальному дозвільному term.',
            'Перевірте роботу політики офлайн командою `test policy TRANSIT-OUT 198.51.100.0/24` та перевірте анонси через `show route advertising-protocol bgp 203.0.113.1`.'
          ]
        },
        {
          symptom: 'BFD періодично флапає під час сплесків трафіку на MX або QFX',
          causes: [
            'Вимкнений апаратний inline BFD або пакети BFD блокуються фільтром на `lo0.0`.',
            'Стрибки навантаження CPU при активному `no-delegate-processing` або занадто агресивні таймери (<10 мс) на WAN-каналах.'
          ],
          resolution: [
            'Перевірте через `show bfd session extensive`, що активні `Client BGP`, `Detect time` і режим `Inline`.',
            'Переконайтеся, що `lo0.0` явно дозволяє UDP 3784/4784, і встановіть для WAN BFD реалістичні значення `minimum-interval 100 multiplier 3` (300 мс).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `next term` і `next policy` у `policy-statement` Junos, та чому дефолтна політика BGP становить небезпеку без явного фільтра?',
          a: '`next term` у Junos переходить до наступного term у межах тієї ж політики після виконання нетермінальних дій (наприклад, додавання community), тоді як `next policy` негайно виходить із поточної політики й передає оцінку наступній у списку (`export [ POL1 POL2 ]`). Оскільки політика BGP за замовчуванням у Junos приймає та експортує всі активні маршрути BGP до eBGP-пірів, відсутність явного фінального `reject` перетворює корпоративний вузол на транзитну AS.',
          difficulty: 'Senior'
        },
        {
          q: 'Як протестувати політику маршрутизації Junos без ризику для живих BGP-сесій?',
          a: 'Використовуйте операційну команду `test policy <policy-name> <prefix>`, щоб перевірити збіг і результат, у поєднанні з `show route receive-protocol bgp <neighbor>` та `show route advertising-protocol bgp <neighbor>`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Ланцюжкові BGP-політики та тегування Communities із `test policy`',
        objectives: ['Побудувати нетермінальні політики атрибутів через `next policy`', 'Перевірити за допомогою `test policy`'],
        steps: [
          'Створіть `TAG-REGION` із `community add` + `then next policy` та `FILTER-OUT` із `accept`/`reject`.',
          'Застосуйте `export [ TAG-REGION FILTER-OUT ]` до eBGP-піра.',
          'Переконайтеся через `show route advertising-protocol bgp <peer> detail`, що community додано.'
        ]
      }
    },
    'junos-vrfs-route-leaking': {
      title: 'Routing Instances (virtual-router проти vrf) та між-VRF витік маршрутів',
      overview: 'Junos абстрагує ізольовані таблиці маршрутизації через `routing-instances`. Розуміння того, коли обрати `virtual-router` (VRF-Lite) проти `vrf` (MP-BGP L3VPN / EVPN Type-5) та як безпечно передавати маршрути між ними через `instance-import` чи `auto-export` без петель пересилання, є ключовою навичкою Senior/Principal інженера MX і QFX.',
      keyConcepts: [
        {
          term: 'Типи інстансів virtual-router проти vrf',
          detail: '`virtual-router` створює ізольований RIB (`<name>.inet.0`) для VRF-Lite без потреби у Route Distinguisher (RD) чи Route Target (RT). `vrf` обовʼязковий для сигналізації MPLS L3VPN або EVPN L3VNI й вимагає RD + `vrf-target` (або `vrf-import`/`vrf-export`).'
        },
        {
          term: 'forwarding (Filter-Based Forwarding / PBR)',
          detail: '`instance-type forwarding` не має безпосередньо підключених інтерфейсів; натомість firewall-фільтр збігається з трафіком і виконує `then routing-instance <name>` для перенаправлення (наприклад, гостьового трафіку на фаєрвол).'
        },
        {
          term: 'instance-import проти rib-groups проти auto-export',
          detail: '`instance-import` — найчистіший спосіб локального route leaking між двома `virtual-router` за допомогою звичайного `policy-statement` (`from instance VR-A`). `auto-export` передає локальні маршрути між інстансами `vrf` на одному PE за спільними `vrf-target`. `rib-groups` копіюють маршрути в кілька RIB ще на етапі інсталяції.'
        }
      ],
      architectureDetails: [
        'Кожен routing-instance підтримує власний іменований RIB (наприклад, `CORP.inet.0`, `GUEST.inet.0`), який перевіряється через `show route table CORP.inet.0` та тестується через `ping routing-instance CORP 10.1.1.1`.',
        'Памʼятайте, що `instance-import` імпортує лише *активні* маршрути з вихідного інстансу; якщо потрібні резервні маршрути або копіювання прямо з протоколу в кілька RIB, використовуйте `rib-groups` або MP-BGP `auto-export`.'
      ],
      cliTitles: [
        'Чистий міжінстансний Route Leaking через instance-import'
      ],
      troubleshooting: [
        {
          symptom: 'Витік маршрутів видно у `SHARED-SVC.inet.0` через `show route`, але двосторонній трафік не проходить',
          causes: [
            'Асиметричний leak: маршрути імпортовані з `CORP` у `SHARED-SVC`, але зворотні маршрути з `SHARED-SVC` не експортовані назад у `CORP`.'
          ],
          resolution: [
            'Додайте симетричну політику `instance-import` у `CORP` для підмереж `SHARED-SVC` і перевірте next-hop командою `show route table CORP.inet.0 <dest> extensive`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли слід використовувати `instance-type virtual-router`, а коли `instance-type vrf` у Junos, і як організувати обмін маршрутами між двома `vrf` на одному PE?',
          a: 'Обирайте `virtual-router` для локальної сегментації або VRF-Lite на виділених сабінтерфейсах/VLAN без сигналізації MPLS/EVPN. Використовуйте `vrf` для MP-BGP L3VPN чи EVPN-фабрик, де потрібні RD та RT. На одному PE два інстанси `vrf` за замовчуванням НЕ обмінюються маршрутами через BGP, доки ви не увімкнете `routing-options auto-export` (із взаємними import/export Route Target) або не налаштуєте `rib-groups`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Двосторонній Route Leaking між двома Virtual-Router',
        objectives: ['Ізолювати два VRF', 'Налаштувати взаємний витік підмережі DNS/AD через `instance-import`'],
        steps: [
          'Створіть virtual-router `CORP` і `SHARED` та переконайтеся, що ping між ними не проходить.',
          'Налаштуйте взаємні політики `instance-import`, дозволивши лише `/24` спільних сервісів, і перевірте через `ping routing-instance CORP`.'
        ]
      }
    },
    'srx-zones-policies-nat': {
      title: 'Потік пакетів SRX, Security Zones, Policies та Source/Dest/Static NAT',
      overview: 'Міжмережеві екрани Juniper SRX обробляють трафік через stateful-рушій `flowd` за суворо детермінованим конвеєром. Розуміння точного порядку операцій — зокрема того, що Static NAT і Destination NAT виконуються ДО пошуку маршруту й перевірки політик безпеки, а Source NAT — ПІСЛЯ перевірки політики безпеки — є обовʼязковим для траблшутингу NAT і правил фаєрвола в продакшені.',
      keyConcepts: [
        {
          term: 'First-Path проти Fast-Path (таблиця сесій SRX)',
          detail: 'Для першого пакета потоку `flowd` виконує screens, Static/Dest NAT, пошук маршруту (визначаючи вихідну зону), перевірку Security Policy, Source NAT і створює двосторонній запис сесії. Наступні пакети за 6-кортежем (src/dst IP, src/dst port, proto, zone) проходять fast-path напряму.'
        },
        {
          term: 'Оцінка Security Policy та привʼязка Address-Book',
          detail: 'Політики перевіряють пару `(from-zone -> to-zone)` або глобальні правила. Оскільки Destination NAT і Static NAT транслюють адресу призначення ДО пошуку маршруту й політики безпеки, політика безпеки у SRX збігається з **POST-NAT приватною IP-адресою призначення** та POST-NAT вихідною зоною, тоді як Source NAT відбувається ПІСЛЯ політики — тому правила збігаються з **PRE-NAT адресою джерела**.'
        },
        {
          term: 'Source NAT (Interface, Pool) проти Destination NAT та Static NAT',
          detail: 'Static NAT — це 1:1 двостороннє відображення без стану (перевіряється першим). Destination NAT транслює вхідний IP:порт призначення до маршрутизації та політики. Source NAT транслює вихідний IP:порт джерела (`interface` PAT або `pool`) після схвалення політикою.'
        },
        {
          term: 'Вимога Proxy ARP для пулів NAT',
          detail: 'Якщо Static, Destination або Source NAT використовує публічні IP-адреси з підмережі untrust, які НЕ призначені безпосередньо фізичному інтерфейсу SRX, необхідно налаштувати `security nat proxy-arp interface <untrust-if>`, інакше вищестоящі маршрутизатори ніколи не отримають відповіді ARP.'
        }
      ],
      architectureDetails: [
        'Точний порядок SRX First-Path: 1) Ingress Screen/IDS -> 2) Static NAT (dest) та Destination NAT -> 3) Route Lookup (визначення вихідного інтерфейсу та зони) -> 4) Security Policy (`from-zone` -> `to-zone`, зіставляючи **pre-NAT source IP** і **post-NAT destination IP**) -> 5) Source NAT -> 6) AppID/IPS/UTM -> 7) Запис у таблицю сесій.',
        'Завжди перевіряйте активні сесії командою `show security flow session source-prefix ...`, щоб бачити одночасно вхідний (`In:`) та трансльований зворотний (`Out:`) 5-кортежі.'
      ],
      cliTitles: [
        'SRX Zones, Global Address-Book Policy, Source PAT та Dest NAT + Proxy-ARP'
      ],
      troubleshooting: [
        {
          symptom: 'Правило вхідного Destination NAT налаштовано, але у `show security nat destination rule all` нуль збігів',
          causes: [
            'Відсутній `security nat proxy-arp` на інтерфейсі untrust для публічного VIP.',
            'У політиці безпеки помилково вказано публічний VIP (`WEB-PUB`) замість внутрішнього post-DNAT IP (`WEB-PRIV`).'
          ],
          resolution: [
            'Перевірте `show security nat proxy-arp` і таблицю `show arp` на аплинк-маршрутизаторі.',
            'Виконайте `show security flow session destination-prefix 203.0.113.50` або увімкніть `security flow traceoptions`, щоб визначити етап відкидання пакета.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На міжмережевому екрані Juniper SRX при написанні security policy для вхідного Destination NAT трафіку потрібно вказувати публічний (pre-NAT) чи приватний (post-NAT) IP — і чому?',
          a: 'У полі `destination-address` політики безпеки потрібно вказувати **приватний (post-NAT) IP**. На SRX Static NAT і Destination NAT виконуються ДО пошуку маршруту й оцінки security policy, тому на момент перевірки `from-zone UNTRUST to-zone DMZ` адреса призначення вже перекладена на внутрішній IP сервера (тоді як Source NAT виконується ПІСЛЯ політики, тому для джерела використовується pre-NAT IP).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому конфігурація Destination NAT або Static NAT на SRX часто не працює до додавання `proxy-arp`?',
          a: 'Якщо IP-адреса NAT не налаштована безпосередньо як адреса інтерфейсу UNTRUST, SRX не відповідає автоматично на ARP-запити вищестоящого маршрутизатора для цього VIP. Налаштування `security nat proxy-arp interface <if> address <vip>` змушує SRX відповідати власним MAC-адресою.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'SRX DNAT + Політика безпеки + Інспекція таблиці сесій',
        objectives: ['Налаштувати DNAT із Proxy-ARP', 'Перевірити pre/post-NAT 5-кортеж у `show security flow session`'],
        steps: [
          'Налаштуйте `DNAT-UNTRUST` із `203.0.113.50:443` на `172.16.50.10:443` разом із `proxy-arp`.',
          'Налаштуйте політику `UNTRUST -> DMZ` для `172.16.50.10`.',
          'Згенеруйте HTTPS-трафік і виконайте `show security flow session destination-prefix 203.0.113.50`, щоб побачити трансляцію In/Out.'
        ]
      }
    },
    'srx-chassis-cluster-ipsec': {
      title: 'SRX Chassis Cluster HA та Route-Based IPsec VPN',
      overview: 'У корпоративних та дата-центрових інсталяціях два SRX обʼєднуються в Active/Passive (або Active/Active по RG) Chassis Cluster за допомогою виділених каналів Control (`fxp1`) та Fabric (`fab0`/`fab1`) разом із інтерфейсами Redundant Ethernet (`reth`). Для WAN і мультихмарних зʼєднань Juniper надає перевагу Route-Based IPsec VPN із привʼязкою IKEv2 SA до віртуальних інтерфейсів `st0`.',
      keyConcepts: [
        {
          term: 'Групи резервування: RG0 проти RG1+',
          detail: 'RG0 керує Control Plane (первинністю Routing Engine). RG1 (і вище) керує Data Plane (`reth`-інтерфейсами та пересиланням пакетів). Узгодження пріоритетів RG0 та RG1 і політики preempt запобігає зайвому рознесенню control і data plane по різних вузлах.'
        },
        {
          term: 'Канали кластера: fxp0, fxp1 (Control) та fab0/fab1 (Fabric)',
          detail: '`fxp0` — позасмугове керування (окремий IP на вузол + опційний `master-only` VIP); `fxp1` передає heartbeat кластера, синхронізацію конфігурації та control state; `fab0`/`fab1` забезпечують високошвидкісну синхронізацію сесій `flowd` і міжвузловий транзит трафіку.'
        },
        {
          term: 'Пороги моніторингу інтерфейсів та IP',
          detail: 'Кожен вузол стартує з вагою RG 255. Монітори інтерфейсів/IP віднімають задані ваги (наприклад, 255 при падінні аплинку), ініціюючи автоматичне перемикання RG1, коли вага вузла досягає 0.'
        },
        {
          term: 'Route-Based IPsec VPN (`st0` + IKEv2)',
          detail: 'На відміну від застарілих policy-based VPN, route-based VPN привʼязує `ipsec vpn <name> bind-interface st0.0`. Оскільки `st0.0` є стандартним L3-інтерфейсом, поверх кількох тунелів у AWS/Azure чи філії можна запускати BGP, OSPF, ECMP і BFD.'
        }
      ],
      architectureDetails: [
        'При роботі `reth` у SRX Chassis Cluster лише первинний вузол відповідної Redundancy Group активно обмінюється LACP PDU та володіє віртуальною MAC-адресою (`00:10:db:ff:...`), що виключає дублювання MAC.',
        'Завжди поміщайте `st0.x` у виділену security zone `VPN` та встановлюйте `tcp-mss ipsec-vpn 1350` для запобігання чорним дірам PMTUD через інкапсуляцію WAN.'
      ],
      cliTitles: [
        'SRX Chassis Cluster Redundancy Groups та моніторинг Reth',
        'IKEv2 Route-Based IPsec VPN із привʼязкою до st0.0'
      ],
      troubleshooting: [
        {
          symptom: 'SRX Chassis Cluster переходить у стан `hold` або split-brain (`both nodes primary` для RG1)',
          causes: [
            'Фізичний збій або помилка L2 VLAN на контрольному лінку (`fxp1`) та/або fabric-лінку (`fab0`).'
          ],
          resolution: [
            'Перевірте `show chassis cluster statistics` та `show chassis cluster control-plane statistics`.',
            'Ніколи не прокладайте `fxp1` чи `fab0` через неконтрольовані комутатори без резервування; пряме оптичне зʼєднання є обовʼязковою практикою.'
          ]
        },
        {
          symptom: 'IKEv2 Phase 1 піднялася (UP), але трафік Phase 2 не проходить або TCP-сесії зависають',
          causes: [
            'Відсутня security policy, що дозволяє трафік між зонами `TRUST <-> VPN`.',
            'Не дозволено `host-inbound-traffic system-services ike` на інтерфейсі UNTRUST або перевищено MTU/MSS (>1400 байтів) із прапорцем DF.'
          ],
          resolution: [
            'Перевірте через `show security ike security-associations` і `show security ipsec security-associations` наявність активних SPI та зростання лічильників encrypted/decrypted.',
            'Застосуйте `security flow tcp-mss ipsec-vpn mss 1350` і перевірте приналежність `st0.0` до зони безпеки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між RG0, RG1, `fxp1` та `fab0` у Juniper SRX Chassis Cluster?',
          a: 'RG0 керує первинністю Control Plane (керування RE, протоколи маршрутизації), тоді як RG1+ керує Data Plane і інтерфейсами `reth`. `fxp1` — це контрольний канал для heartbeat, синхронізації стану кластера й конфігурації. `fab0` — fabric-канал для синхронізації таблиці сесій `flowd` у реальному часі та транзиту пакетів, що надійшли на пасивний вузол.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому сучасні корпоративні архітектури віддають перевагу Route-Based (`st0`) IPsec VPN замість Policy-Based VPN на Juniper SRX?',
          a: 'Route-based VPN відділяє шифрування від політик безпеки за допомогою звичайного L3-інтерфейсу `st0`. Це відкриває можливість динамічної маршрутизації (BGP/OSPF) поверх тунелю, балансування ECMP через двох провайдерів, швидкого перемикання BFD і прозорих міжзонних правил замість жорстких proxy-ID.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Підняття тунелю IPsec st0 та діагностика відмовостійкості',
        objectives: ['Налаштувати IKEv2 `st0.0` VPN', 'Перевірити лічильники SPI та BGP поверх IPsec'],
        steps: [
          'Налаштуйте IKEv2 + IPsec AES-256-GCM із привʼязкою до `st0.0` між двома vSRX.',
          'Перевірте стан `UP` та `Active` у `show security ike sa` і `show security ipsec sa`.',
          'Запустіть BGP поверх `st0.0` (`169.254.10.1` <-> `.2`) та переконайтеся у зростанні лічильників шифрування при ping.'
        ]
      }
    },
    'mist-wired-wifi-wan-assurance': {
      title: 'Архітектура Mist AI: Wired, Wi-Fi та WAN Assurance (SLE та dPCAP)',
      overview: 'Juniper Mist відмовляється від громіздких контролерів бездротової мережі та ручного CLI-конфігурування комутаторів на користь хмарної мікросервісної платформи. Спираючись на потокову телеметрію Junos і стан клієнтів із Mist AP, платформа оцінює реальний користувацький досвід через Service Level Expectations (SLE) на рівнях Wi-Fi, комутаторів EX/QFX та WAN-шлюзів SRX/SSR.',
      keyConcepts: [
        {
          term: 'Мікросервісна хмара та Zero-Touch Claiming',
          detail: 'Точки доступу Mist AP, комутатори EX/QFX та шлюзи SRX/SSR підключаються за Claim- або QR-кодами через вихідний HTTPS/TLS (TCP 443) і Netconf-over-SSH-outbound (TCP 2200). Локальний control plane зберігає працездатність навіть при тимчасовій втраті звʼязку з хмарою.'
        },
        {
          term: 'Wi-Fi Assurance та Service Level Expectations (SLE)',
          detail: 'Безперервно вимірює 7 ключових Wi-Fi SLE (Time to Connect, Successful Connects, Coverage, Capacity, Roaming, Throughput, AP Health) похвилинно для кожного клієнта, доповнюючи їх автоматичним Dynamic Packet Capture (dPCAP) при кожному збої автентифікації чи DHCP.'
        },
        {
          term: 'Wired Assurance та шаблони Campus Fabric',
          detail: 'Приймає телеметрію комутаторів (`junos-telemetry` / `agentd`) для оцінки Wired SLE (Switch Throughput, Successful Connects, Switch Health — шторми, PoE, петлі STP, помилки 802.1X/RADIUS) і забезпечує оркестрацію EVPN-VXLAN Campus Fabric (CRB/ERB/IP Clos) в один клік.'
        },
        {
          term: 'WAN Assurance (SRX та Session Smart Router SSR)',
          detail: 'Поширює SLE-моніторинг (WAN Link Health, Application Health, Gateway Health) на NGFW SRX і маршрутизатори Session Smart Router (маршрутизація SVR без тунельного оверхеду) з автоматизованими політиками SD-WAN.'
        }
      ],
      architectureDetails: [
        'Mist Dynamic Packet Capture (dPCAP) усуває потребу вручну відтворювати плаваючі помилки Wi-Fi чи 802.1X: при невдалому EAP-TLS або DHCP точка доступу Mist автоматично зберігає точний знімок кадрів 802.11/EAPOL/DHCP і прикріплює PCAP до таймлайну клієнта.',
        'Mist RRM (Radio Resource Management) використовує навчання з підкріпленням замість жорстких таймерних циклів, оцінюючи фактичний вплив на клієнтські SLE перед зміною каналу або потужності передавача.'
      ],
      cliTitles: [
        'Перевірка вихідної телеметрії Mist та стану хмарного підключення на комутаторі EX/QFX'
      ],
      troubleshooting: [
        {
          symptom: 'Підключений до Mist комутатор EX відображається як "Disconnected" на порталі Mist',
          causes: [
            'Міжмережевий екран блокує вихідний TCP 2200 (`outbound-ssh` до Mist ep-terminator) або TCP 443.',
            'Розбіжність годинника (недоступний NTP), що зриває перевірку TLS-сертифіката, або збій DNS для `*.mist.com`.'
          ],
          resolution: [
            'Перевірте синхронізацію NTP (`show ntp status`) та DNS-резолвінг із менеджмент-VRF (`mgmt_junos`).',
            'Переконайтеся, що секція `outbound-ssh` вказує на правильний регіональний кластер Mist (US/EU/Global) і порти TCP 443/2200 відкриті.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим Mist AI Wi-Fi Assurance архітектурно відрізняється від класичних контролерних рішень (Cisco WLC або Aruba AOS-8)?',
          a: 'Mist замінює фізичні чи віртуальні контролери еластичною хмарною мікросервісною архітектурою. Точки доступу Mist комутують користувацький трафік локально (без обовʼязкового центрального GRE/CAPWAP тунелювання, окрім сценаріїв Mist Edge), водночас передаючи гранульовану телеметрію клієнтів та автоматичні dPCAP у хмару для розрахунку SLE і RRM на базі ШІ.',
          difficulty: 'Senior'
        },
        {
          q: 'Які порти та протоколи потрібно дозволити на вихід при підключенні комутатора Juniper EX або точки Mist AP до Juniper Mist?',
          a: 'Точкам Mist AP потрібен вихідний HTTPS (TCP 443) для керування та телеметрії плюс DNS/NTP/DHCP. Комутатори EX/QFX у Wired Assurance додатково встановлюють шифрований вихідний тунель Netconf-over-SSH на TCP 2200 (`outbound-ssh`) разом із HTTPS TCP 443.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Аналіз SLE Wired/Wi-Fi у Mist та процес роботи з dPCAP',
        objectives: ['Зіставити класифікатори першопричин SLE', 'Перевірити стан CLI-адопції комутатора'],
        steps: [
          'Проаналізуйте 7 Wi-Fi SLE та 3 Wired SLE в архітектурі Mist і зіставте класифікатори (`Association`, `Authorization`, `DHCP`, `DNS`) з причинами на рівні пакетів.',
          'Перевірте `show configuration system services outbound-ssh` на підключеному комутаторі EX і досяжність через `mgmt_junos`.'
        ]
      }
    },
    'mist-marvis-vna-aiops': {
      title: 'Marvis Virtual Network Assistant (VNA), Marvis Actions та Minis',
      overview: 'Marvis — це розмовний ШІ-асистент Juniper, побудований безпосередньо поверх наскрізної телеметрії Mist (Wi-Fi, комутація EX/QFX, WAN SRX/SSR). Замість засипання NOC-команди розрізненими SNMP-трапами, Marvis корелює аномалії у високонадійні **Marvis Actions** — виявляючи відсутні VLAN на транках, пошкоджені кабелі, таймаути RADIUS чи асиметрію WAN — та підтримує проактивне синтетичне тестування через **Marvis Minis**.',
      keyConcepts: [
        {
          term: 'Marvis Actions (прескриптивні рекомендації)',
          detail: 'Високоточні ШІ-сповіщення за категоріями Switch, AP, WAN і Authentication: наприклад, "Missing VLAN" (виявляє точку доступу з SSID, чий VLAN відсутній на аплинку комутатора EX), "Bad Cable" (кореляція TDR/CRC), "Negotiation Mismatch" та "RADIUS Unresponsive".'
        },
        {
          term: 'Marvis Minis (цифровий двійник досвіду)',
          detail: 'Синтетичні клієнти без додаткового заліза, що працюють нативно на точках Mist AP та комутаторах і безперервно перевіряють DHCP, DNS, ARP і доступність застосунків — виявляючи збої ще до початку робочого дня.'
        },
        {
          term: 'Розмовний траблшутинг (NLP)',
          detail: 'Інженери ставлять запити природною мовою ("Troubleshoot user alice@corp.com yesterday"), і Marvis відстежує точний шлях Client -> AP -> Switch Port -> WAN Gateway із визначенням першопричини.'
        }
      ],
      architectureDetails: [
        'Mist застосовує теорію взаємної інформації та баєсівський висновок на мільйонах клієнтських подій, щоб чітко відокремити збій драйвера окремого пристрою (наприклад, баг Wi-Fi NIC одного ноутбука) від системного інфраструктурного дефекту (збою RADIUS-сервера чи порту комутатора).'
      ],
      cliTitles: [
        'Перевірка виявлених Marvis дефектів кабелю / VLAN / PoE на стороні комутатора'
      ],
      troubleshooting: [
        {
          symptom: 'Marvis Action повідомляє про "Missing VLAN" або "Auth Server Failure" на філіальному комутаторі',
          causes: [
            'На транковому порту до точки доступу пропущено VLAN щойно доданого SSID.',
            'Менеджмент-IP комутатора не має досяжності до RADIUS-сервера ClearPass/ISE або не збігається shared secret.'
          ],
          resolution: [
            'Використайте профілі портів Mist або шаблон Wired Assurance для централізованого додавання відсутнього VLAN на всі аплинки AP.',
            'Протестуйте RADIUS безпосередньо з комутатора або перегляньте деталі в Mist Client Insights -> Authorization.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Marvis VNA відрізняє несправність клієнтського пристрою від реальної проблеми в мережевій інфраструктурі?',
          a: 'Marvis корелює телеметрію всіх клієнтів, що поділяють ту саму AP, порт комутатора, VLAN, пул DHCP та RADIUS-сервер. Якщо 100% збоїв фіксуються лише на одному MAC або одній версії ОС клієнта при нормальній роботі сусідів, проблема локалізується на стороні клієнта; якщо ж різні пристрої падають на етапі DHCP або RADIUS у спільному VLAN чи комутаторі, Marvis фіксує інфраструктурну першопричину в Marvis Actions.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Перевірка кабелю TDR та кореляція відсутніх VLAN',
        objectives: ['Підтвердити фізичні алерти Marvis через CLI Junos', 'Звірити конфігурацію транкових VLAN'],
        steps: [
          'Виконайте `request diagnostics tdr start interface <if>` на порту доступу EX для перевірки довжини пар та обривів.',
          'Звірте `show ethernet-switching interface` із мапою VLAN-ів SSID на точках доступу, щоб запобігти тихим обривам трафіку.'
        ]
      }
    }
  }
};
