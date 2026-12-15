/**
 * Extreme Networks — Ukrainian (uk) Localization Overlay
 * Preserves all CLI commands, syntax, and technical acronyms in English.
 */
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['extreme'] = {
  tagline: 'Універсальне залізо Dual-Persona (Switch Engine та Fabric Engine), SPB 802.1aq, XIQ та Universal ZTNA',
  versionFocus: 'Switch Engine 32.7 / 33.x · Fabric Engine 9.0 / 9.1 · ExtremeCloud IQ та Universal ZTNA (2026–2027)',
  categories: {
    'extreme-universal-hardware': {
      name: 'Universal Hardware та архітектура Dual-Persona NOS',
      summary: 'Єдине портфоліо комутаторів Universal Switching (5320/5420/5520/5720/7520/7720), здатне працювати під керуванням Switch Engine (EXOS) або Fabric Engine (VOSS).'
    },
    'extreme-switch-engine': {
      name: 'Кампусна та кільцева комутація Switch Engine (EXOS)',
      summary: 'Модульні POSIX-процеси, семантика VLAN/портів, відмовостійкість MLAG ISC, захист кілець EAPS/ERPS (<50 мс) та Extreme Policy.'
    },
    'extreme-fabric-engine-spb': {
      name: 'Fabric Engine (VOSS) та Shortest Path Bridging (SPB)',
      summary: 'IEEE 802.1aq Shortest Path Bridging (SPB), єдиний control plane IS-IS, MAC-in-MAC 802.1ah, L2/L3 VSN на базі I-SID та порівняння Fabric Connect і EVPN-VXLAN.'
    },
    'extreme-xiq-ztna-ops': {
      name: 'ExtremeCloud IQ (XIQ), Universal ZTNA та траблшутинг',
      summary: 'Хмарне керування, AIOps CoPilot, Cloud NAC, ExtremeCloud Universal ZTNA та операційне усунення несправностей рівня Senior.'
    }
  },
  subcategories: {
    'extreme-dual-persona-nos': {
      name: 'Вибір персони Switch Engine проти Fabric Engine',
      summary: 'Зрозумійте апаратну абстракцію, перемикання персони під час Day-0/XIQ-онбордингу та архітектурне позиціонування.'
    },
    'exos-modular-vlans-mlag-eaps': {
      name: 'Модульна ОС, VLAN, MLAG та кільця EAPS/ERPS',
      summary: 'Опануйте семантику CLI Switch Engine, багатошасісний LAG та детермінований захист кілець.'
    },
    'spb-isis-control-plane': {
      name: 'SPB (IEEE 802.1aq) та Control Plane IS-IS',
      summary: 'Замініть STP, OSPF, PIM і BGP у кампусному ядрі однією уніфікованою link-state фабрикою найкоротших шляхів IS-IS.'
    },
    'spb-isid-vsn-vs-vxlan': {
      name: 'Сервіси I-SID (L2/L3 VSN) та Fabric Connect проти EVPN-VXLAN',
      summary: 'Налаштовуйте граничні L2 VSN, L3 VSN, Fabric Attach і порівнюйте SPB безпосередньо з BGP EVPN-VXLAN.'
    },
    'xiq-copilot-nac-ztna': {
      name: 'ExtremeCloud IQ, Cloud NAC та Universal ZTNA',
      summary: 'Керуйте дротовим, бездротовим та віддаленим доступом на базі ідентичності з єдиного хмарного control plane.'
    }
  },
  topics: {
    'extreme-universal-dual-persona': {
      title: 'Universal Hardware та архітектура Dual-Persona (Switch Engine проти Fabric Engine)',
      overview: 'Extreme Networks ліквідувала розрізнені апаратні лінійки, обʼєднавши кампусну й дата-центрову комутацію (5320, 5420, 5520, 5720, 7520, 7720) на платформі **Universal Hardware**. Кожен універсальний комутатор підтримує дві персони ОС: оператори обирають або **Switch Engine** (розвиток EXOS) для традиційної кампусної комутації/MLAG/EAPS, або **Fabric Engine** (розвиток VOSS) для автоматизованих фабрик Shortest Path Bridging (SPB / Fabric Connect) — і можуть змінювати персону на тому самому залізі через ExtremeCloud IQ або CLI.',
      keyConcepts: [
        {
          term: 'Апаратна модель Universal Hardware',
          detail: 'Відокремлює закупівлю фізичних комутаторів/ASIC від вибору мережевої ОС. Компанії стандартизують ЗІП на моделях 5320/5420/5520 доступу та 5720/7520/7720 ядра, плавно мігруючи від STP/MLAG (Switch Engine) до SPB Fabric Connect (Fabric Engine).'
        },
        {
          term: 'Switch Engine (раніше EXOS)',
          detail: 'Модульна ОС на базі Linux (гілки 32.7 / 33.x), створена для кампусного доступу, стекування SummitStack, MLAG, індустріальних кілець EAPS/ERPS і клієнтів Fabric Attach (FA).'
        },
        {
          term: 'Fabric Engine (раніше VOSS)',
          detail: 'Операторська fabric-ОС (гілки 9.0 / 9.1), що реалізує IEEE 802.1aq Shortest Path Bridging (SPB) із control plane IS-IS, інкапсуляцією MAC-in-MAC (802.1ah), L2/L3 VSN та багатошляховим пересиланням без STP.'
        },
        {
          term: 'Базові версії для Universal ZTNA',
          detail: 'Для нативної роботи ExtremeCloud Universal ZTNA Instant Secure Port необхідні Switch Engine 32.7.1+ або Fabric Engine 9.0.2+.'
        }
      ],
      architectureDetails: [
        'Вибір персони відбувається при Zero-Touch Onboarding (через профіль пристрою в ExtremeCloud IQ) або локально через `configure system-type` / завантажувач (конвертація між Switch Engine та Fabric Engine потребує чистого перезавантаження й скидання конфігурації через принципово різні схеми налаштувань).',
        'Поширена стратегія brownfield-міграції розгортає Fabric Engine на рівні Campus Core / Distribution (`5720`/`7520`), залишаючи наявні комутатори доступу `5420`/`5520` у режимі Switch Engine як клієнти **Fabric Attach (FA)**, що динамічно вивчають I-SID і VLAN через LLDP!'
      ],
      comparisonTable: {
        title: 'Порівняння персон Extreme Switch Engine та Fabric Engine',
        headers: ['Критерій', 'Switch Engine (спадщина EXOS)', 'Fabric Engine (спадщина VOSS)'],
        rows: [
          ['Базова архітектура', 'Модульна POSIX-комутація кампусу/периметра', 'Фабрика IEEE 802.1aq Shortest Path Bridging (SPB)'],
          ['Протоколи Control Plane', 'STP/MSTP, EAPS/ERPS, OSPF/BGP, MLAG, SummitStack', 'Єдиний link-state control plane IS-IS (без STP у фабриці)'],
          ['Інкапсуляція Data Plane', 'Нативний IEEE 802.1Q VLAN / Q-in-Q / VXLAN', 'IEEE 802.1ah MAC-in-MAC (B-MAC / B-VLAN / 24-бітний I-SID)'],
          ['Мультитенантність і маршрутизація', 'Virtual Routers (VR) та VLAN', 'L2 VSN та L3 VSN (VRF, привʼязані до 24-бітних I-SID)'],
          ['Актуальні гілки 2026 року', '32.7.x / 33.x (Universal ZTNA з 32.7.1+)', '9.0.x / 9.1.x (Universal ZTNA з 9.0.2+)'],
          ['Оптимальна роль', 'Edge-доступ, індустріальні кільця EAPS, Fabric Attach Edge', 'Автоматизований Campus Core/Dist, медичні/державні Zero-Touch фабрики']
        ]
      },
      cliTitles: [
        'Перевірка апаратної платформи, активної персони NOS та ліцензування'
      ],
      troubleshooting: [
        {
          symptom: 'Доданий у XIQ універсальний комутатор 5520 не приймає шаблон Fabric Connect',
          causes: [
            'Комутатор завантажився в персоні Switch Engine, тоді як мережева політика XIQ містить команди Fabric Engine (VOSS) SPB.'
          ],
          resolution: [
            'Перевірте активну NOS у XIQ Device Monitor або через `show version` у консолі; призначте персону Fabric Engine у профілі онбордингу XIQ або перепрошийте/перемкніть NOS перед пушем шаблонів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку проблему для корпоративних архітекторів вирішує концепція Extreme Universal Hardware Dual-Persona?',
          a: 'Вона знімає привʼязку заліза до операційної моделі. Компанія може закупити єдиний стандартизований парк комутаторів 5420/5520/5720 — використовувати Switch Engine (EXOS) сьогодні для звичних VLAN/MLAG/EAPS, а згодом перемкнути те саме фізичне обладнання у Fabric Engine (VOSS) для побудови SPB Fabric Connect без повної заміни заліза.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Порівняння системного стану Switch Engine та Fabric Engine',
        objectives: ['Перевірити деталі персони NOS', 'Звірити мінімальні базові версії ОС для Universal ZTNA'],
        steps: [
          'Порівняйте `show version` (Switch Engine) і `show sys-info` (Fabric Engine), щоб переконатися в активній гілці ПЗ та ліцензіях.',
          'Задокументуйте, як комутатори доступу Switch Engine інтегруються з ядром Fabric Engine через LLDP Fabric Attach.'
        ]
      }
    },
    'switch-engine-vlans-mlag-eaps': {
      title: 'Switch Engine (EXOS): модульна ОС, VLAN, MLAG та захист кілець EAPS / ERPS',
      overview: 'Extreme **Switch Engine** (раніше EXOS) використовує справжню модульну POSIX-архітектуру, де кожен протокол (`vlan`, `rtmgr`, `ospf`, `bgp`, `eaps`, `epm`) працює в захищеному адресному просторі. На відміну від Cisco IOS, де порти містять VLAN, Switch Engine мислить **обʼєктами VLAN**, яким належать порти (`configure vlan <name> add ports <list> tagged|untagged`), і забезпечує виняткову стійкість кампусних/індустріальних кілець через **EAPS** та **ERPS (G.8032)** поряд із **MLAG**.',
      keyConcepts: [
        {
          term: 'Модульна ізоляція процесів (`epm`)',
          detail: 'Extreme Process Manager (`epm`) контролює незалежні процеси (`show process`). Якщо `snmpd` або `lldp` впаде, `epm` перезапускає лише цей процес без переривання L2/L3-комутації.'
        },
        {
          term: 'VLAN-центричне призначення портів',
          detail: 'Кожен порт належить Virtual Router (`VR-Default` або `VR-Mgmt`). Порт може бути untagged лише в ОДНОМУ VLAN одночасно, переносячи при цьому багато tagged VLAN.'
        },
        {
          term: 'Switch Engine MLAG (ISC Inter-Switch Connection)',
          detail: 'Два комутатори Switch Engine зʼєднуються через **ISC (Inter-Switch Connection)** LACP LAG і обмінюються станом checkpoint (`create mlag peer <name>` + `configure mlag peer <name> ipaddress <isc-ip> vr VR-Default`). Спільні порти вниз використовують `enable sharing` + `enable mlag port`.'
        },
        {
          term: 'Кільцевий захист EAPS (RFC 3619) та ERPS (ITU-T G.8032)',
          detail: 'Для оптичних кампусних кілець, заводів і транспорту, де RSTP/MSTP надто повільні, EAPS призначає одного **Master**-вузла, який блокує вторинний порт кільця у штатному режимі й розблоковує його за **<50 мс** при отриманні trap Link-Down або втраті health-check. ERPS (G.8032) — стандартизований мультивендорний аналог.'
        },
        {
          term: 'ELRP (Extreme Loop Recovery Protocol)',
          detail: 'Легке активне виявлення петель: надсилає періодичні ELRP PDU всередині VLAN; якщо комутатор отримує власний кадр ELRP назад на іншому порту (навіть крізь некерований хаб!), він миттєво блокує проблемний edge-порт.'
        }
      ],
      architectureDetails: [
        'Завжди налаштовуйте `configure mlag peer <name> alternate-ipaddress <mgmt-ip> vr VR-Mgmt` на парах Switch Engine MLAG! Як і heartbeat у Arista MLAG, це унеможливлює dual-primary split-brain при обриві оптики ISC, доки обидва комутатори живі.',
        'При розгортанні EAPS на Switch Engine памʼятайте: **Control VLAN** (для службових кадрів EAPS) ПОВИНЕН бути окремим від **Protected Data VLAN**, і всі порти кільця на Master і Transit вузлах мають бути tagged в обох.'
      ],
      cliTitles: [
        'Switch Engine MLAG + Alternate IP + ELRP + EAPS Ring Master'
      ],
      troubleshooting: [
        {
          symptom: 'MLAG-партнер Switch Engine переходить у `Rx-Only` або не синхронізується після флапу ISC',
          causes: [
            'На ISC VLAN 4090 відсутній `ipaddress` або його заблоковано STP на транку ISC.',
            'Розбіжність `mlag port id` чи LACP system-id.'
          ],
          resolution: [
            'Виконайте `show mlag peer`, `show mlag ports` та `show sharing`, щоб підтвердити `Checkpoint Status: Up` і однакові MLAG ID на обох комутаторах.'
          ]
        },
        {
          symptom: 'Кільце EAPS викликає короткочасний широкомовний шторм під час конфігурації',
          causes: [
            'Обидва кільцеві порти були додані до Protected Data VLAN ДО виконання команди `enable eaps RING1` (або Control VLAN не був tagged на обох портах).'
          ],
          resolution: [
            'Завжди налаштовуйте режим EAPS, primary/secondary порти та `enable eaps <name>` ДО ввімкнення фізичних портів кільця чи додавання захищених VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Extreme EAPS досягає перемикання кільця за <50 мс порівняно з RSTP/MSTP, і що буде при неправильному налаштуванні Control VLAN?',
          a: 'EAPS використовує єдиний Master-вузол, який логічно блокує свій secondary-порт і надсилає періодичні Hello-кадри по кільцю у виділеному Control VLAN (плюс миттєвий сигнал Link-Down trap від Transit-вузлів). При розриві Transit-вузли очищують FDB і шлють Link-Down trap, тому Master відкриває secondary-порт за <50 мс без перерахунку BPDU. Якщо Control VLAN заблоковано чи теговано непослідовно, Master вважає кільце розірваним і відкриває secondary-порт при цілому фізичному кільці — утворюючи жорстку L2-петлю.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо у Switch Engine MLAG налаштовують `alternate-ipaddress`?',
          a: '`alternate-ipaddress` (зазвичай через `VR-Mgmt`) слугує позасмуговим heartbeat для перевірки split-brain. Якщо лінк ISC падає, обидва комутатори перевіряють через мережу керування, чи справді партнер помер, чи обірвався лише ISC, запобігаючи конфліктам dual-active MLAG.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Налаштування Switch Engine MLAG + виявлення петель ELRP',
        objectives: ['Перевірити синхронізацію MLAG ISC Checkpoint', 'Викликати та простежити блокування порту через ELRP'],
        steps: [
          'Налаштуйте ISC VLAN 4090, `create mlag peer` та `alternate-ipaddress` між двома вузлами Switch Engine.',
          'Перевірте `show mlag peer` на наявність `Checkpoint Status: Up`.',
          'Активуйте `elrp-client` у тестовому VLAN і перевірте зростання лічильників `show elrp-client`.'
        ]
      }
    },
    'switch-engine-policy-security': {
      title: 'Extreme Policy, динамічні ролі та контроль доступу на Switch Engine',
      overview: 'Extreme **Policy** відокремлює безпеку портів комутатора від статичного привʼязування VLAN та ACL. Комутатори автентифікують користувачів чи IoT-пристрої через 802.1X або MAC Authentication (NetLogin), отримують динамічний ідентифікатор Policy Profile (чи Filter-ID / Tunnel-Private-Group-ID) від ExtremeCloud IQ Cloud NAC / ClearPass / ISE і застосовують попортові VLAN, QoS і правила L2/L3/L4 ACL безпосередньо в ASIC.',
      keyConcepts: [
        {
          term: 'NetLogin (802.1X, MAC Auth та Web-Based)',
          detail: 'Уніфікований рушій мережевого входу Switch Engine із підтримкою multi-auth (`dot1x` + `mac`) на одному порту (наприклад, IP-телефон + ПК за ним) і динамічним RADIUS CoA.'
        },
        {
          term: 'Профілі політик (Policy Profiles) та пріоритетність',
          detail: 'Кожен Policy Profile поєднує базовий PVID/VLAN, обмеження CoS і впорядковані правила трафіку (заборона латерального SMB/RDP, дозвіл DNS/DHCP) у TCAM комутатора без потреби парсити складні завантажувані ACL.'
        }
      ],
      architectureDetails: [
        'Завжди поєднуйте порти NetLogin із `configure policy maptable response both`, якщо RADIUS-сервер повертає `Filter-ID` (назву Policy Profile) або `Tunnel-Private-Group-ID` (RFC 3580 VLAN).'
      ],
      cliTitles: [
        'Switch Engine NetLogin (802.1X + MAC) та Policy Profile'
      ],
      troubleshooting: [
        {
          symptom: 'Клієнт 802.1X успішно проходить RADIUS у логах, але на Switch Engine не застосовується VLAN або Policy',
          causes: [
            'Глобально вимкнено `enable policy` або рядок `Filter-ID` від RADIUS не збігається точно з назвою `policy profile`.'
          ],
          resolution: [
            'Виконайте `show netlogin session` та `show policy state`, щоб перевірити застосування профілю та отримані атрибути RADIUS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Extreme Policy спрощує масштабні впровадження NAC порівняно з традиційними статичними ACL на кожному порту?',
          a: 'Замість підтримки величезних поінтерфейсних ACL чи парсингу dACL на кожному порту інженери заздалегідь створюють типові Policy Profiles (що обʼєднують VLAN, QoS та правила мікросегментації) на всьому парку комутаторів і дозволяють RADIUS/XIQ динамічно призначати потрібний профіль після входу через 802.1X/MAC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Перевірка NetLogin Multi-Auth та мапінгу Policy Profile',
        objectives: ['Налаштувати Policy Profile', 'Перевірити порядок автентифікації NetLogin на порту'],
        steps: [
          'Створіть Policy Profile 10 (`CORP_USER`) із PVID 100 та увімкніть `policy`.',
          'Активуйте `netlogin dot1x mac` на крайових портах і перевірте `show netlogin`.'
        ]
      }
    },
    'fabric-engine-spb-isis': {
      title: 'Fabric Engine: Shortest Path Bridging (SPB 802.1aq) та Control Plane IS-IS',
      overview: 'Extreme **Fabric Connect** на базі **Fabric Engine** (раніше VOSS) реалізує **IEEE 802.1aq Shortest Path Bridging (SPB)** у поєднанні з **IEEE 802.1ah Provider Backbone Bridging (MAC-in-MAC)**. Його головна архітектурна перевага — радикальна простота: замість нагромадження STP + OSPF + PIM + BGP + MPLS/VXLAN для L2, L3 та Multicast, SPB використовує **один єдиний control plane IS-IS** для всієї фабрики.',
      keyConcepts: [
        {
          term: 'Єдиний Link-State Control Plane IS-IS',
          detail: 'IS-IS працює безпосередньо поверх Layer 2 Ethernet (IP-адресація underlay між вузлами фабрики взагалі не потрібна!). IS-IS обчислює детерміновані симетричні дерева найкоротших шляхів (ECMP до 16 шляхів) між усіма Backbone Edge Bridge (BEB) та Backbone Core Bridge (BCB).'
        },
        {
          term: 'Інкапсуляція MAC-in-MAC (802.1ah)',
          detail: 'Вхідні BEB загортають клієнтські кадри Ethernet у зовнішній заголовок із **B-MAC** (Backbone MAC крайових комутаторів), **B-VLAN** (Backbone VLAN — зазвичай пара непарний/парний B-VLAN на кшталт 4051/4052 для ECMP) та 24-бітним **I-SID** (Service Identifier). Комутатори ядра BCB вивчають ЛИШЕ B-MAC — жодні клієнтські MAC не потрапляють у ядро!'
        },
        {
          term: 'Reverse Path Forwarding Check (RPFC) та повна відмова від STP',
          detail: 'Оскільки IS-IS будує безпетлеві дерева найкоротших шляхів для кожного B-VLAN, а ASIC апаратно перевіряють RPFC по B-MAC вхідного порту, петлі у SPB неможливі — Spanning Tree на всіх міжкомутаторних лінках фабрики (`NNI`) повністю відсутній.'
        },
        {
          term: 'Порти NNI проти UNI',
          detail: '**NNI (Network-to-Network Interface)** зʼєднує комутатори фабрики SPB, що працюють на IS-IS. **UNI (User-to-Network Interface)** підключає кінцеві пристрої, сервери або не-SPB комутатори доступу, де трафік потрапляє в I-SID.'
        }
      ],
      architectureDetails: [
        'Зверніть увагу на принципову відмінність від IP-фабрик: лінки ядра SPB (`NNI`) потребують **НУЛЬ IP-адрес** — IS-IS працює нативно на Layer 2 за мультикаст-кадрами Ethernet і B-MAC System ID (`sys-id`), роблячи додавання нових комутаторів майже plug-and-play.',
        'Завжди налаштовуйте ДВА Backbone VLAN (наприклад, B-VLAN `4051` Primary і `4052` Secondary) із різними алгоритмами Equal-Cost Tree (ECT), щоб IS-IS автоматично розподіляв непарні/парні I-SID по всіх резервних шляхах.'
      ],
      cliTitles: [
        'Fabric Engine (VOSS): активація SPB, IS-IS, B-VLAN та лінків NNI'
      ],
      troubleshooting: [
        {
          symptom: 'Сусідство IS-IS SPB зависає в `INIT` або не піднімається на лінку NNI',
          causes: [
            'Розбіжність `manual-area` (наприклад, `49.0001` проти `49.0002`), незбіг списку B-VLAN (`4051,4052`) або дубльовані `spbm 1 nick-name` / `system-id`.',
            'Невідповідність MTU або блокування jumbo-кадрів на проміжному транспорті (MAC-in-MAC додає 22–26 байтів).'
          ],
          resolution: [
            'Виконайте `show isis adjacencies` та `show isis interface`, щоб перевірити L1 hello-таймери та area ID.',
            'Перевірте `show isis spbm`, щоб підтвердити однаковий перелік `b-vid` та унікальні `nick-name` на кожному вузлі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Shortest Path Bridging (SPB 802.1aq) запобігає L2-петлям без використання Spanning Tree Protocol?',
          a: 'SPB замінює Spanning Tree на link-state control plane IS-IS. Кожен комутатор знає повну топологію фабрики й обчислює детерміновані дерева найкоротших шляхів для кожного B-MAC і B-VLAN, застосовуючи апаратну перевірку Reverse Path Forwarding Check (RPFC) на кожному вхідному NNI-кадрі. Якщо кадр від B-MAC приходить з інтерфейсу, що не відповідає найкоротшому шляху до нього, він миттєво відкидається — роблячи петлі математично неможливими при 100% завантаженні всіх резервних лінків через ECMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Extreme Fabric Engine налаштовує два B-VLAN (наприклад, 4051 та 4052) у SPBM?',
          a: 'Кожен B-VLAN застосовує власний алгоритм розвʼязання рівновартісних шляхів (ECT) в IS-IS. Призначення непарних I-SID на Primary B-VLAN і парних на Secondary B-VLAN автоматично балансує трафік по всіх паралельних магістральних каналах без ручного тюнінгу STP root.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Запуск 3-вузлового ядра SPB та інспекція таблиць IS-IS B-MAC',
        objectives: ['Налаштувати SPBM із парою B-VLAN', 'Перевірити без-IP сусідство NNI та B-MAC FIB'],
        steps: [
          'Налаштуйте `spbm`, B-VLAN `4051,4052` та унікальні `nick-name` на 3 вузлах Fabric Engine.',
          'Увімкніть `isis spbm 1` на портах NNI й переконайтеся, що `show isis adjacencies` у стані `UP` на Level 1.',
          'Перегляньте `show isis spbm unicast-fib`, щоб переконатися, що B-MAC кожного вузла досяжний найкоротшим шляхом ECMP.'
        ]
      }
    },
    'fabric-isid-l2-l3-vsn-comparison': {
      title: 'Сервіси I-SID (L2/L3 VSN), Fabric Attach та Fabric Connect проти EVPN-VXLAN',
      overview: 'Щойно піднято SPB IS-IS underlay, **увесь провіжинг сервісів виконується виключно на периферії мережі (комутаторах BEB)** — ядро BCB ніколи не чіпають при додаванні нових VLAN, VRF чи мультикаст-потоків. Сервіси ідентифікуються 24-бітним **I-SID (0–16 777 215)**, забезпечуючи **L2 VSN** (розтягнуті L2-домени), **L3 VSN** (мультитенантний VRF-роутинг через IS-IS) та **IP Multicast поверх SPB** без PIM.',
      keyConcepts: [
        {
          term: 'L2 VSN (мапінг C-VLAN до I-SID)',
          detail: 'Привʼязує локальний VLAN (наприклад, VLAN 100) на граничних BEB до глобального I-SID (наприклад, `10100`). Оскільки ядро перевіряє лише зовнішній B-MAC/B-VLAN, локальні номери VLAN на майданчиках можуть навіть не збігатися при обʼєднанні через спільний I-SID — а топологія ядра невидима для traceroute ("stealth networking").'
        },
        {
          term: 'L3 VSN (мапінг VRF до I-SID)',
          detail: 'Привʼязує IP VRF (`ip vrf CORP`) до L3 I-SID (`isid 50001`), редистрибуючи локальні/OSPF/BGP-маршрути напряму в TLV IS-IS. Позбавляє потреби в iBGP Route Reflector, Route Distinguisher та MPLS LDP у кампусній фабриці.'
        },
        {
          term: 'IP Multicast поверх SPB (без PIM)',
          detail: 'IGMP snooping на крайових BEB оголошує підписки `(S,G)` через IS-IS безпосередньо в динамічно обчислений multicast B-MAC/I-SID — будуючи субсекундні дерева мультикасту (ідеально для CCTV-відеоспостереження та медичної візуалізації) без PIM-SM чи Rendezvous Point.'
        },
        {
          term: 'Fabric Attach (FA) Zero-Touch Edge',
          detail: 'Комутатори доступу Switch Engine, точки доступу Extreme AP та IP-камери оголошують привʼязки VLAN/I-SID через **LLDP Fabric Attach** TLV до вищестоящого Fabric Engine BEB — автоматично створюючи VLAN і підключаючи їх до потрібного I-SID.'
        }
      ],
      architectureDetails: [
        'Старші архітектори цінують Fabric Connect у медицині, університетах, енергетиці та великих кампусах, бо для діагностики збою достатньо перевірити ОДИН протокол (IS-IS) замість кореляції OSPF underlay + BGP EVPN overlay + PIM multicast + STP на краю.',
        'Натомість гіпермасштабовані ЦОД і мультивендорні хмарні інтерконекти переважно стандартизуються на **BGP EVPN-VXLAN**, оскільки Arista, Cisco та Juniper нативно взаємодіють через EVPN-VXLAN, тоді як SPB у корпоративних інсталяціях зазвичай є моновендорним рішенням Extreme.'
      ],
      comparisonTable: {
        title: 'Extreme Fabric Connect (SPB 802.1aq) проти BGP EVPN-VXLAN',
        headers: ['Архітектурний фактор', 'Extreme Fabric Connect (SPB 802.1aq)', 'BGP EVPN-VXLAN (RFC 7432 / 8365)'],
        rows: [
          ['Стек Control Plane', 'Єдиний протокол: лише IS-IS (обслуговує L2, L3 та Multicast)', 'Багатопротокольний: IGP/eBGP Underlay + MP-BGP EVPN Overlay (+ PIM за потреби)'],
          ['Інкапсуляція Data Plane', 'IEEE 802.1ah MAC-in-MAC (оверхед 22Б, B-MAC/B-VLAN/I-SID)', 'IP/UDP/VXLAN (оверхед 50Б, зовнішній IP + UDP 4789 + 24-бітний VNI)'],
          ['IP-адресація Underlay', 'Нуль IP-адрес на магістральних лінках NNI', 'Потрібні /30 або /31 P2P IP (чи RFC 5549 IPv6 link-local) + Loopback VTEP'],
          ['Маршрутизація Multicast', 'Нативно всередині IS-IS (без PIM і без RP)', 'PIM-SM Anycast RP в underlay або Ingress Replication (Type-3 IMET)'],
          ['Мультивендорна екосистема', 'Переважно Extreme Networks (Fabric Engine)', 'Універсальний мультивендорний стандарт (Cisco, Arista, Juniper, Dell, SONiC)'],
          ['Видимість / безпека ядра', 'Stealth-ядро: нуль IP/MAC тенантів у ядрі; невидиме для L3 traceroute', 'IP-ядро underlay видиме без суворих CoPP/ACL'],
          ['Найкращий вибір 2026–2027', 'Кампуси, лікарні, заводи, аеропорти, операційна простота', 'Мультивендорні ЦОД, Leaf-Spine Cloud Pods, кластери AI/GPU']
        ]
      },
      cliTitles: [
        'Fabric Engine: налаштування edge L2 VSN, L3 VSN та Fabric Attach'
      ],
      troubleshooting: [
        {
          symptom: 'Хости у VLAN 100 на BEB-1 не бачать VLAN 100 на BEB-2 через SPB',
          causes: [
            'Різні номери I-SID на BEB-1 (`10100`) і BEB-2 (`10200`), попри однаковий VLAN 100.',
            'I-SID не оголошується в IS-IS, оскільки у VLAN на BEB-2 немає жодного активного порту в стані up.'
          ],
          resolution: [
            'Виконайте `show isis spbm i-sid all` на обох BEB, щоб підтвердити ідентичний I-SID (`10100`), і перевірте `show vlan members 100`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте Extreme Fabric Connect (SPB) і BGP EVPN-VXLAN. Коли б ви рекомендували кожну з технологій CIO або VP з інфраструктури?',
          a: 'Рекомендуйте **Fabric Connect (SPB)** для корпоративних кампусів, лікарень, промислових обʼєктів і розподілених філій, де пріоритетом є простота експлуатації, субсекундна збіжність, нативний мультикаст без PIM та приховане ядро без IP на базі єдиного протоколу IS-IS. Рекомендуйте **BGP EVPN-VXLAN** для мультивендорних ЦОД, хмарних подів та великих Leaf-Spine фабрик, де критична сумісність між Arista/Cisco/Juniper, глибокі політики BGP і стандартний IP ECMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Що таке Fabric Attach (FA) у кампусній мережі Extreme і як він спрощує налаштування периферійних комутаторів та точок доступу?',
          a: 'Fabric Attach передає розширення LLDP TLV між крайовим пристроєм (комутатором Switch Engine, Wi-Fi AP чи камерою) і вищестоящим Fabric Engine BEB. Коли автентифікований користувач або AP потребує певного VLAN/I-SID на краю, FA автоматично сигналізує BEB привʼязати цей VLAN до відповідного I-SID у фабриці SPB без ручних правок транків на рівні розподілу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Розгортання крайових L2 VSN та L3 VSN між двома Fabric Engine BEB',
        objectives: ['Перевірити незалежність VLAN від I-SID', 'Перевірити обмін маршрутами VRF через IS-IS без BGP'],
        steps: [
          'Привʼяжіть VLAN 100 на BEB-1 і VLAN 200 на BEB-2 до ОДНОГО I-SID `10999` та перевірте L2-звʼязність.',
          'Налаштуйте `ip vrf CORP-PROD` із `i-sid 50001` на обох BEB і перегляньте `show ip route vrf CORP-PROD` для підтвердження маршрутів L3 VSN через IS-IS.'
        ]
      }
    },
    'extreme-xiq-cloud-nac-ztna': {
      title: 'ExtremeCloud IQ (XIQ), CoPilot AIOps, Cloud NAC та Universal ZTNA',
      overview: '**ExtremeCloud IQ (XIQ)** — це хмарна платформа керування 4-го покоління на базі мікросервісів, що обʼєднує Switch Engine, Fabric Engine, точки доступу Extreme Wi-Fi 6E/7 і Cloud NAC. В архітектурах 2026–2027 років **ExtremeCloud Universal ZTNA** зливає Cloud NAC (кампусний дротовий/бездротовий доступ) та ZTNA (віддалений доступ до застосунків) в єдиний рушій політик ідентичності та стану пристрою з AIOps-аналітикою **CoPilot**.',
      keyConcepts: [
        {
          term: 'Хмарний онбординг XIQ (CAPWAP / IQAgent)',
          detail: 'Комутатори Extreme (через IQAgent на Switch Engine / Fabric Engine) і точки доступу підключаються на вихід по HTTPS/TLS (`TCP 443`) або CAPWAP (`UDP 12222/12223` / TCP fallback) до регіональних хмарних ЦОД ExtremeCloud IQ (AWS/GCP/Azure або локального XIQ Controller).'
        },
        {
          term: 'XIQ CoPilot (зрозумілий AIOps)',
          detail: 'Безперервно формує базові профілі стану Wi-Fi RF, PoE-живлення, завантаження аплинків, затримок DHCP/DNS і радарних подій DFS на всіх обʼєктах, видаючи високоточні аномалії з доказами першопричини замість потоку порогових алертів.'
        },
        {
          term: 'XIQ Cloud NAC проти локального ExtremeControl',
          detail: 'Cloud NAC позбавляє потреби масштабувати локальні сервери RADIUS на філіях завдяки хмарному RADIUS (або RadSec TLS на TCP 2083) з інтеграцією Entra ID / Okta / Google Workspace; ExtremeControl залишається для ізольованих (air-gapped) або складних мультивендорних кампусів.'
        },
        {
          term: 'ExtremeCloud Universal ZTNA та Instant Secure Port',
          detail: 'Застосовує ідентичні політики доступу за особою й станом пристрою незалежно від того, чи підключається працівник віддалено через ZTNA-агент, чи вмикається в порт Switch Engine (32.7.1+) або Fabric Engine (9.0.2+). **Instant Secure Port** автоматизує zero-touch налаштування 802.1X/ZTNA на портах комутатора прямо з XIQ.'
        }
      ],
      architectureDetails: [
        'Завжди використовуйте **RadSec (RADIUS over TLS, TCP 2083)** при інтеграції Switch Engine чи Fabric Engine із XIQ Cloud NAC — RadSec усуває проблеми проходження NAT для UDP 1812/1813 і надійно шифрує всі атрибути RADIUS через WAN.',
        'Universal ZTNA забезпечує доступ із найменшими привілеями (поприкладні мікротунелі для віддалених користувачів + динамічне призначення VLAN/Policy/I-SID на кампусних портах) із єдиної таблиці політик у XIQ.'
      ],
      cliTitles: [
        'Перевірка хмарного підключення XIQ IQAgent на Switch Engine та Fabric Engine'
      ],
      troubleshooting: [
        {
          symptom: 'Комутатор показує статус Offline / Onboarding Failed в ExtremeCloud IQ',
          causes: [
            'Несинхронізований годинник/NTP, що зриває валідацію TLS-сертифіката хмари XIQ.',
            'Міжмережевий екран блокує вихідний TCP 443 (`iqagent` / redirector) або не працює DNS у `VR-Mgmt` / `VR-Default`.',
            'Серійний номер комутатора не додано або не привʼязано до відповідного Location/Network Policy в XIQ.'
          ],
          resolution: [
            'Перевірте `show ntp` / `show time` та протестуйте DNS (`nslookup hac.extremecloudiq.com`) з активного VR.',
            'Виконайте `show iqagent`, щоб побачити точний стан (`CONNECTED_TO_CLOUD` проти `CONNECTION_ERROR`) і текст помилки TLS.'
          ]
        },
        {
          symptom: 'Fabric Attach або Universal ZTNA Instant Secure Port не призначає динамічний I-SID / Policy',
          causes: [
            'Версія ОС комутатора нижча за базову Switch Engine 32.7.1 або Fabric Engine 9.0.2.',
            'LLDP / Fabric Attach вимкнено на транку аплинку або заблоковано RadSec TCP 2083.'
          ],
          resolution: [
            'Перевірте версію ОС (`show version` / `show sys-info`), впевніться, що `show fa elements` бачить вищестоящий BEB, та перевірте звʼязок RadSec/RADIUS у XIQ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ExtremeCloud Universal ZTNA обʼєднує кампусний NAC і віддалений ZTNA, та які мінімальні версії ОС комутаторів потрібні?',
          a: 'Universal ZTNA усуває розділення політик між офісним 802.1X NAC (порти комутаторів + Wi-Fi) та позаофісним VPN/ZTNA. Єдина політика ідентичності та перевірки пристрою в ExtremeCloud IQ керує доступом як віддалено, так і в кампусі через Instant Secure Port + Cloud NAC/RadSec. Нативна підтримка вимагає **Switch Engine 32.7.1+** або **Fabric Engine 9.0.2+**.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому RadSec (TCP 2083) значно надійніший за класичний UDP RADIUS при автентифікації кампусних комутаторів через XIQ Cloud NAC?',
          a: 'Класичний UDP 1812/1813 RADIUS використовує застаріле MD5-хешування з shared secret і часто ламається через таймаути NAT чи фрагментацію великих сертифікатів EAP-TLS на WAN-фаєрволах. RadSec інкапсулює RADIUS у шифрований TCP/TLS-тунель (порт 2083), стабільно проходячи NAT і повністю захищаючи трафік автентифікації.',
          difficulty: 'Senior'
        },
        {
          q: 'Підприємство переносить лікарняний кампус зі старих комутаторів STP + OSPF на Extreme Fabric Engine з XIQ. Опишіть покроковий план міграції без простою.',
          a: '1) Оновіть комутатори ядра/розподілу Universal Hardware до Fabric Engine 9.0+ та підніміть ядро IS-IS SPBM (`B-VLAN 4051/4052`) паралельно зі старим ядром; 2) Залиште крайові комутатори на Switch Engine 32.7+ з увімкненим Fabric Attach (FA), щоб вони автоматично привʼязували VLAN до I-SID ядра через LLDP; 3) Переносьте шлюзи підмережа за підмережею у Fabric Engine L3 VSN (`VRF + I-SID`); 4) Підключіть усе до XIQ CoPilot і Universal ZTNA для безперервної телеметрії та автоматизованого NAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Перевірка IQAgent, готовності RadSec та тріажу інцидентів CoPilot',
        objectives: ['Перевірити стани `show iqagent`', 'Верифікувати передумови ОС для Universal ZTNA'],
        steps: [
          'Перевірте `show iqagent` і `show ntp` на лабораторному комутаторі Switch Engine / Fabric Engine.',
          'Перевірте правила фаєрвола для вихідного DNS і TCP 443 / TCP 2083 у `VR-Default` проти `VR-Mgmt`.',
          'Спроєктуйте політику Instant Secure Port, що зіставляє групи Entra ID із Policy Profiles Switch Engine та I-SID Fabric Engine.'
        ]
      }
    }
  }
};
