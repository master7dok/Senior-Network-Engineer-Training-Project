window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['aruba'] = {
  tagline: 'AOS-CX VSX/VSF, бездротова архітектура AOS-10 & AOS-8, Aruba Central, AirWave та ClearPass NAC',
  versionFocus: 'AOS-CX 10.15 · AOS-10 / AOS-8.12 · ClearPass 6.12 · Aruba Central (2026–2027)',
  categories: {
    'aruba-switching': {
      name: 'Комутація Aruba (AOS-CX)',
      summary: 'Базово-орієнтована архітектура AOS-CX, телеметрія NAE, active-active VSX для ядра/агрегації проти стекування VSF, L2-відмовостійкість кампусу та Dynamic Segmentation (UBT).'
    },
    'aruba-wireless': {
      name: 'Бездротова архітектура Aruba (AOS-8, AOS-10 & RF Design)',
      summary: 'AOS-8 MCR/MC проти хмарної архітектури AOS-10, проєктування RF у 6 GHz для Wi-Fi 6E/7, 802.11k/r/v та AirMatch/ClientMatch, PEF/DPI/CPSec і плейбуки міграції.'
    },
    'aruba-clearpass': {
      name: 'Aruba ClearPass Policy Manager (6.11 / 6.12)',
      summary: 'Рушій політик Authentication проти Enforcement, Downloadable User Roles (DUR), профілювання пристроїв і OnGuard, 802.1X/MAB/EAP-TLS/RadSec/CoA, TACACS+, Guest та порівняння Cisco ISE vs ClearPass.'
    },
    'aruba-monitoring': {
      name: 'Моніторинг і керування (Aruba Central & AirWave)',
      summary: 'Локальний моніторинг AirWave (SNMP/AMON/VisualRF) проти хмарної платформи HPE Aruba Networking Central (AIOps, контроль прошивок і жива діагностика).'
    }
  },
  subcategories: {
    'aos-cx-platform': {
      name: 'Архітектура та автоматизація AOS-CX',
      summary: 'База станів OVSDB, REST API-first автоматизація, Network Analytics Engine (NAE), checkpoints та NetEdit.'
    },
    'vsx-vsf-resiliency': {
      name: 'Висока доступність: VSX проти VSF',
      summary: 'Двоконтурна active-active архітектура VSX (ISL, Keepalive, Active Gateway, MC-LAG) проти одноконтурного стекування VSF і порівняння з Cisco vPC/StackWise.'
    },
    'campus-switching-ubt': {
      name: 'Кампусна комутація та Dynamic Segmentation',
      summary: 'VLAN, LACP, посилення RSTP/MSTP на AOS-CX та тунелювання User-Based Tunneling (UBT) до шлюзів Aruba Mobility Gateways.'
    },
    'aos8-vs-aos10-central': {
      name: 'AOS-8 проти AOS-10 та еволюція Control Plane',
      summary: 'Ієрархія Mobility Conductor / Controller (AOS-8) проти розподілених хмарних AP і шлюзів під керуванням Aruba Central (AOS-10).'
    },
    'enterprise-rf-design': {
      name: 'Корпоративний RF-дизайн великого офісу (Wi-Fi 6E / 7)',
      summary: '6 GHz LPI проти Standard Power AFC, планування ширини каналів (20/40/80 MHz), баланс потужності TX, щільність AP та CCI проти ACI.'
    },
    'roaming-rrm': {
      name: 'Роумінг клієнтів і динамічний RF (AirMatch / ClientMatch)',
      summary: 'Механіка швидкого роумінгу 802.11k, 802.11r, 802.11v, керування клієнтами ClientMatch та AirMatch проти застарілого ARM.'
    },
    'wireless-security-pef': {
      name: 'Безпека Wi-Fi, PEF Firewall та CPSec',
      summary: 'WPA2/WPA3-Enterprise, Enhanced Open (OWE), рольовий stateful firewall (PEF), DPI AppRF та Control Plane Security (CPSec).'
    },
    'wireless-tshoot-migration': {
      name: 'Діагностика Wi-Fi та міграція на AOS-10',
      summary: 'Методика пошуку першопричин Offline AP, діагностика деградації Wi-Fi та покроковий план brownfield-міграції з AOS-8 на AOS-10 / Aruba Central.'
    },
    'clearpass-policy-engine': {
      name: 'Рушій політик, Enforcement та профілювання пристроїв',
      summary: 'Пайплайн оцінки сервісів, Authentication проти Enforcement Policies/Profiles (DUR), а також пасивне та активне профілювання.'
    },
    'clearpass-dot1x-radsec-tacacs': {
      name: '802.1X, RadSec, CoA, TACACS+ та Guest',
      summary: 'Процеси 802.1X/MAB/EAP-TLS, шифрований RadSec (TCP 2083), RADIUS CoA (UDP 3799), адміністрування TACACS+ і портал ClearPass Guest L3 Captive Portal.'
    },
    'clearpass-vs-ise': {
      name: 'Cisco ISE проти Aruba ClearPass',
      summary: 'Архітектурне, операційне, ліцензійне та мультивендорне порівняння Cisco ISE 3.4 і HPE Aruba ClearPass 6.12.'
    },
    'central-vs-airwave': {
      name: 'Операції Aruba Central проти AirWave',
      summary: 'Протоколи телеметрії, VisualRF проти планів поверхів Central, виявлення аномалій AIOps, життєвий цикл прошивок та живий захоплення пакетів.'
    }
  },
  topics: {
    'aos-cx-architecture-nae': {
      title: 'Архітектура AOS-CX, REST API-first OS, NAE, Checkpoints та NetEdit',
      overview: 'На відміну від монолітних застарілих мережевих ОС (включно з AOS-Switch / ProCurve), HPE Aruba Networking AOS-CX (6000/6100/6200/6300/6400/8100/83xx/8400/9300/10000) — це хмарно-нативна мікросервісна ОС на базі Linux, побудована навколо центральної бази станів у пам’яті (OVSDB). Кожна команда CLI, дія у Web UI, виклик REST API та Python-агент NAE читають і записують одну й ту саму схему бази даних, що усуває розбіжність конфігурації (configuration drift) та забезпечує детерміновані checkpoints, потокову аналітику й оркестрацію через NetEdit.',
      keyConcepts: [
        {
          term: 'OVSDB (Центральна база станів)',
          detail: 'Open vSwitch Database виступає єдиним джерелом істини (Single Source of Truth) для всієї операційної та конфігураційної інформації. Демони (маршрутизація, LACP, VSX, port-access) підписуються на конкретні таблиці й стовпці замість крихкого IPC-обміну.'
        },
        {
          term: 'Підхід REST API-First',
          detail: 'REST API в AOS-CX (v10.09+ / v10.15) автоматично генерується безпосередньо зі схеми OVSDB. 100% функцій CLI доступні через HTTPS REST-ендпоінти (/rest/v10.15/system/...), що дозволяє ідемпотентну автоматизацію на Python (pyaoscx) або Ansible.'
        },
        {
          term: 'NAE (Network Analytics Engine)',
          detail: 'Вбудований рушій моніторингу на Python 3, який працює безпосередньо на control plane комутатора поруч із локальною Time-Series Database (TSDB). Агенти NAE відстежують зміни в OVSDB, генерують алерти, запускають діагностичні команди при аномаліях і будують таймлайни першопричин.'
        },
        {
          term: 'Checkpoints та Auto-Rollback',
          detail: 'Оскільки конфігурація і стан — це структуровані знімки бази даних, AOS-CX зберігає іменовані checkpoints. Команда `checkpoint auto <minutes>` автоматично відкочує ризиковану віддалену зміну, якщо інженер не підтвердив її до завершення таймера.'
        },
        {
          term: 'Aruba NetEdit',
          detail: 'Локальний OVA-інструмент оркестрації для парку комутаторів AOS-CX, що забезпечує масове редагування конфігурацій, перевірку узгодженості (VLAN/STP/VSX) до і після змін, плани розгортання та візуалізацію топології без відмови від класичного CLI.'
        }
      ],
      architectureDetails: [
        'Ізоляція мікросервісів: Демони control plane (bgpd, ospfd, lldpd, port-accessd) працюють як окремі Linux-процеси, взаємодіючи виключно через OVSDB. Падіння одного демона призводить до чистого перезапуску та відновлення стану з OVSDB без перезавантаження комутатора чи втрати ASIC-форвардингу.',
        'CLI = REST-клієнт: Під капотом vtysh/AOS-CX CLI перетворює інтерактивні команди на транзакції OVSDB. Звертайте увагу, що на AOS-CX порти можуть бути за замовчуванням L3 (`routing`) або L2 (`no routing`) залежно від серії — завжди перевіряйте стан `show interface`!',
        'Робочий процес NAE: Script (Python-код з OVSDB URI, моніторами, порогами та діями) -> Agent (конкретний екземпляр із параметрами замовника, наприклад інтерфейс або IP BGP-піра). NAE працює в ізольованій пісочниці, щоб помилковий скрипт не перевантажив CPU.',
        'Внутрішня механіка Checkpoints: Checkpoints фіксують повний JSON-стан OVSDB. Команда `checkpoint diff <cp1> <cp2>` показує точну построкову дельту перед відкатом і детерміновано обчислює мінімальні транзакції.',
        'Життєвий цикл AOS-CX 10.14/10.15: HPE розділяє Long-Supported Releases (LSR) для стабільних кампусів і Short-Supported Releases (SSR) для нових можливостей (розширений EVPN/VXLAN, 100G/400G оптика, масштабування UBT та інтеграція з Central).'
      ],
      cliTitles: [
        'Робочий процес Checkpoints, Auto-Rollback та Diff',
        'Увімкнення REST API та інспекція NAE',
        'Виклик REST API через curl (запит інтерфейсів та створення VLAN)'
      ],
      troubleshooting: [
        {
          symptom: 'REST API / NetEdit повертає 401/403 або connection refused на комутаторі AOS-CX',
          causes: [
            'HTTPS-сервер прив’язаний лише до VRF `mgmt`, тоді як NetEdit або скрипт звертається через VRF `default` (in-band).',
            'Режим доступу REST встановлено в `read-only` (за замовчуванням у посилених профілях) замість `read-write`.',
            'Вичерпано ліміт одночасних HTTPS/REST-сесій, бо скрипти автоматизації не викликали `/logout`.'
          ],
          resolution: [
            'Перевірте `show https-server` і налаштуйте `https-server vrf default` або `https-server vrf mgmt` відповідно до маршруту керування.',
            'Задайте `https-server rest access-mode read-write` для змін через NetEdit/Ansible.',
            'Перевірте активні сесії командою `show user-sessions` і завжди викликайте `/rest/v10.15/logout` у блоці `finally`.'
          ]
        },
        {
          symptom: 'NAE Agent переходить у стан Error/Disabled або припиняє збір телеметрії',
          causes: [
            'Відстежуваний OVSDB URI чи ім’я стовпця змінилися між мажорними версіями AOS-CX.',
            'Перевищено квоту пам’яті/CPU пісочниці NAE через занадто широке опитування (`depth` на великих таблицях BGP/MAC).'
          ],
          resolution: [
            'Перегляньте `show nae-agent <name> details` та `show events -d hpe-nae` для аналізу Python traceback.',
            'Оновіть NAE-скрипт із HPE Aruba Solution Exchange / GitHub під встановлену версію AOS-CX.',
            'Обмежуйте моніторинг OVSDB лише необхідними ключами замість читання цілих таблиць.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим архітектурно відрізняється AOS-CX від класичної IOS або ProCurve/AOS-Switch і чому це важливо в продакшені?',
          a: 'AOS-CX побудована навколо бази станів OVSDB у пам’яті, з якою працюють усі процеси (CLI, REST, маршрутизація, NAE). Це дає три переваги в продакшені: (1) ізоляція збоїв демонів без перезавантаження пристрою, (2) 100% паритет CLI та REST API (генерується автоматично з OVSDB), (3) детерміновані checkpoints і вбудований time-series моніторинг через NAE.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно внести ризиковані зміни в BGP або management VLAN на віддаленому ядровому комутаторі AOS-CX за 500 км?',
          a: 'Спочатку створіть базову точку відновлення `checkpoint PRE_CHANGE`. Далі запустіть `checkpoint auto 10` перед зміною. Якщо конфігурація розірве SSH або маршрутизацію, AOS-CX автоматично відкотить стан OVSDB через 10 хвилин. Після успішної перевірки виконайте `checkpoint auto confirm` і `write memory`.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть різницю між NAE Script та NAE Agent і наведіть реальний приклад пошуку несправностей.',
          a: 'NAE Script — це багаторазовий Python-код, який описує OVSDB URI, пороги та реакції. NAE Agent — запущений екземпляр скрипту з конкретними параметрами (наприклад, порт 1/1/48 або OSPF area 0). Приклад: агент одночасно відстежує DOM RX-потужність оптики й CRC-помилки — щойно RX падає нижче -12 dBm і ростуть CRC, він автоматично збирає діагностику й шле алерт до падіння лінка.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Безпечні зміни з Checkpoints та моніторинг аномалій NAE',
        objectives: [
          'Створити іменовані OVSDB checkpoints та протестувати автоматичний відкат `checkpoint auto`.',
          'Увімкнути REST API у режимі read-write на потрібному VRF і виконати запит до OVSDB через curl/Postman.',
          'Розгорнути й перевірити вбудований NAE-агент для контролю стану інтерфейсів і ресурсів.'
        ],
        steps: [
          'Створіть базовий checkpoint (`checkpoint BASELINE_LAB`) і перевірте `show checkpoint`.',
          'Активуйте `checkpoint auto 2`, вимкніть тестовий loopback/SVI, переконайтесь у таймері через `show checkpoint` і дочекайтесь авто-відновлення через 2 хвилини.',
          'Увімкніть `https-server vrf mgmt` та `https-server rest access-mode read-write`, авторизуйтесь на `/rest/v10.15/login` і отримайте `/rest/v10.15/system/interfaces`.',
          'Активуйте NAE-агент System Resource або Interface Health через Web UI й перевірте його статус командою `show nae-agent`.'
        ]
      }
    },

    'aruba-vsx-vs-vsf': {
      title: 'Aruba VSX проти VSF та порівняння з Cisco vPC / StackWise',
      overview: 'Вибір правильної топології високої доступності — одне з найкритичніших архітектурних рішень у кампусі чи ЦОД Aruba. На AOS-CX існують дві принципово різні технології кластеризації: VSF (Virtual Switching Framework) для стекування рівня доступу з єдиним control plane (6200/6300) та VSX (Virtual Switching Extension) для ядра, агрегації та ЦОД з двома незалежними control plane у режимі active-active (6400/8100/8325/8360/8400/10000).',
      keyConcepts: [
        {
          term: 'VSX (Virtual Switching Extension)',
          detail: 'Двовузлова active-active архітектура високої доступності з ДВОМА незалежними control plane (окремі екземпляри OVSDB) та синхронізованим станом data plane. Підтримує безшовне оновлення ОС (`vsx update-software`) без простою.'
        },
        {
          term: 'ISL (Inter-Switch Link)',
          detail: 'Високошвидкісний LACP LAG між двома пірами VSX (зазвичай 2x 25G/40G/100G). Передає синхронізацію стану control plane (MAC, ARP/ND, IGMP, LACP system-ID), резервний keepalive і транзитний трафік для одноплечих клієнтів.'
        },
        {
          term: 'VSX Keepalive',
          detail: 'Виділений позасмуговий (OOB) UDP heartbeat (ідеально через VRF `mgmt` або окремий L3-лінк), який використовується виключно для запобігання split-brain. Якщо ISL падає, а Keepalive живий, Secondary вимикає свої MC-LAG порти (`vsx-shutdown`).'
        },
        {
          term: 'Active Gateway (Anycast L3 SVI)',
          detail: 'Дозволяє обом вузлам VSX одночасно маршрутизувати трафік для одного й того самого IP шлюзу та віртуального MAC (`active-gateway ip` + `active-gateway mac`), замінюючи вузькі місця active/standby HSRP/VRRP на справжній active-active L3.'
        },
        {
          term: 'VSF (Virtual Switching Framework)',
          detail: 'Технологія стекування через front-plane порти на комутаторах Aruba 6200/6300, яка об’єднує до 8 (6200) або 10 (6300) пристроїв в ОДИН логічний комутатор з єдиним control plane (Conductor + Standby + Members).'
        }
      ],
      architectureDetails: [
        'Матриця відмов VSX (критичне питання на співбесіді): (1) ISL Down + Keepalive UP -> Secondary бачить, що Primary живий, і переводить свої MC-LAG порти у `vsx-shutdown`, щоб уникнути дублювання форвардингу. (2) Keepalive Down + ISL UP -> Форвардинг триває штатно, генерується попередження (`Keepalive-Failed`). (3) Збій Primary -> Падають і ISL, і Keepalive -> Secondary миттєво бере на себе MC-LAG та Active Gateway без втрати трафіку.',
        'Вибіркова синхронізація `vsx-sync`: На відміну від VSF із одним файлом конфігурації, VSX синхронізує з Primary на Secondary лише вказані об’єкти (`vsx-global`, `mclag-interfaces`, `active-gateways`, `stp-global`, `vlans`). L3 point-to-point лінки до фаєрволів/WAN завжди лишаються унікальними на кожному вузлі.',
        'Active-Forwarding проти Active Gateway: `active-gateway` відповідає за клієнтські SVI (ARP та маршрутизацію на віртуальний IP/MAC). `active-forwarding` дозволяє вузлу VSX маршрутизувати пакети, адресовані на фізичний MAC сусіда, через локальні аплінки без зайвого проходу через ISL.',
        'VSX Live Upgrade (`vsx update-software`): Спочатку оновлюється Secondary, поки Primary обслуговує 100% трафіку, потім трафік плавно переводиться на Secondary та оновлюється Primary (втрата пакетів зазвичай субсекундна).',
        'VSF Split-Stack / MAD: Оскільки VSF має спільний control plane, розрив кільця створює два фрагменти з однаковим IP і MAC. Обов’язково налаштовуйте `vsf split-detect mgmt` або LACP-детекцію, щоб менший фрагмент вимкнув свої порти доступу.'
      ],
      cliTitles: [
        'Продакшн-шаблон AOS-CX VSX для Primary та Secondary вузлів',
        'Стек доступу AOS-CX VSF із 2 учасників та MAD'
      ],
      comparisonTable: {
        title: 'Aruba VSX проти Aruba VSF проти Cisco vPC проти Cisco StackWise',
        headers: ['Параметр / Критерій', 'Aruba VSX (6400/8xxx)', 'Aruba VSF (6200/6300)', 'Cisco NX-OS vPC (Nexus 9k)', 'Cisco StackWise / SVL (Cat 9k)'],
        rows: [
          ['Модель Control Plane', 'Два незалежні control plane (синхронізація OVSDB)', 'Єдиний спільний control plane (Conductor/Standby)', 'Два незалежні control plane (синхронізація CFS)', 'Єдиний спільний control plane (Active/Standby)'],
          ['Макс. кількість вузлів', 'Суворо 2 вузли', 'До 8 (6200) або 10 (6300)', 'Суворо 2 вузли', 'До 8 (StackWise) або 2 (SVL)'],
          ['Цільовий рівень', 'Ядро / Агрегація / ЦОД Spine-Leaf', 'Кампусний доступ / Мале ядро', 'ЦОД Leaf / Агрегація', 'Доступ (StackWise) / Ядро (SVL)'],
          ['Оновлення без простою', 'Так — нативне `vsx update-software` (субсекундне)', 'Ні — перезавантаження всього стеку', 'Так — NX-OS ISSU / graceful reload', 'Частково — xFSU/ISSU лише на окремих моделях'],
          ['Відмовостійкість L3 шлюзу', 'Нативний `active-gateway` (справжній Active-Active SVI)', 'Один логічний SVI (1 control plane)', 'Потрібен HSRP/VRRP + `peer-gateway` (або Anycast GW в EVPN)', 'Один логічний SVI (1 control plane)'],
          ['Захист від Split-Brain', 'OOB Keepalive (`vrf mgmt`) вимикає MC-LAG на Secondary', 'MAD (`vsf split-detect mgmt`) блокує відокремлений фрагмент', 'vPC Peer-Keepalive призупиняє Secondary vPC', 'DAD (Dual-Active Detection через ePAGP/BFD/Fast-Hello)'],
          ['Синхронізація конфігу', 'Вибіркова `vsx-sync` (Primary -> Secondary)', 'Один спільний конфігураційний файл', 'Ручна / Ansible / NDFC (перевірка Type-1/2)', 'Один спільний конфігураційний файл']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Статус VSX показує `ISL State: Out-of-Sync` або `Configuration Sync: Out-of-Sync`',
          causes: [
            'Фізичні порти ISL у дауні, розбіжність швидкості/FEC або помилка LACP на `lag 256`.',
            'Різні версії AOS-CX між Primary та Secondary поза вікном оновлення.',
            'Ручне конфліктне редагування на Secondary для об’єкта під керуванням `vsx-sync`.'
          ],
          resolution: [
            'Перевірте `show vsx brief` та `show lacp interfaces` на портах ISL.',
            'Запустіть `show vsx configuration consistency` для виявлення точного розбіжного параметра.',
            'Усі синхронізовані зміни вносьте виключно на Primary вузлі.'
          ]
        },
        {
          symptom: 'Асиметричний трафік або втрата пінгів через VSX Active Gateway від L3-фаєрвола/маршрутизатора',
          causes: [
            'Зовнішній L3-пристрій шле трафік на фізичний IP SVI замість `active-gateway ip`, а `active-forwarding` вимкнено.',
            'OOB Keepalive впав, після чого відбувся флап ISL і виник split-brain.'
          ],
          resolution: [
            'Увімкніть `active-forwarding` на SVI, де можлива асиметрична маршрутизація з фаєрволами, або використовуйте виділені /30 P2P-інтерфейси.',
            'Перевірте, що `show vsx status keepalive` показує `Keepalive-Established` незалежним від ISL шляхом.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на рівні ядра кампусу або ЦОД не варто використовувати VSF замість VSX?',
          a: 'VSF об’єднує два комутатори в один спільний control plane: програмний збій, витік пам’яті чи оновлення ОС кладуть обидва пристрої одночасно. VSX зберігає два незалежні control plane із синхронізацією станів через OVSDB, забезпечуючи справжнє live-оновлення (`vsx update-software`) та ізоляцію збоїв.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть покроково, що відбувається у VSX, якщо падає ISL, але Keepalive лишається активним.',
          a: 'Після втрати ISL Secondary опитує Primary через позасмуговий Keepalive. Отримавши відповідь, Secondary знає, що Primary живий і пересилає трафік. Щоб уникнути split-brain на MC-LAG, Secondary миттєво переводить свої MC-LAG порти в `vsx-shutdown`, залишаючи весь трафік на Primary до відновлення ISL.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Aruba VSX Active Gateway порівнюється з Cisco vPC + HSRP?',
          a: 'У класичному Cisco vPC потрібно налаштовувати HSRP або VRRP та `peer-gateway`, щоб уникнути паразитного трафіку через Peer-Link. У Aruba VSX команди `active-gateway ip` та `active-gateway mac` апаратно програмують ідентичний anycast IP і MAC на обох комутаторах без окремого протоколу FHRP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Розгортання VSX з Active Gateway та симуляція обриву ISL',
        objectives: [
          'Налаштувати 2-вузлову пару VSX з 2-портовим LACP ISL та окремим OOB Keepalive.',
          'Налаштувати `active-gateway` SVI та низхідний MC-LAG до стеку доступу VSF.',
          'Перевірити сценарії відмови Primary та обриву ISL за живого Keepalive.'
        ],
        steps: [
          'Призначте IP інтерфейсу `mgmt` на обох вузлах VSX і перевірте ICMP-зв’язність.',
          'Створіть `lag 256` на обох комутаторах і налаштуйте блок `vsx` (`role`, `inter-switch-link`, `keepalive`, `vsx-sync`).',
          'Налаштуйте `interface vlan 10` з `active-gateway ip 10.10.10.1` та `lag 10 multi-chassis`.',
          'Переконайтесь у статусі `In-Sync` через `show vsx brief`, вимкніть ISL на Secondary і простежте коректне блокування MC-LAG на Secondary без втрати клієнтського трафіку.'
        ]
      }
    },

    'campus-vlans-lacp-stp-ubt': {
      title: 'Кампусні VLAN, LACP, RSTP/MSTP та Dynamic Segmentation (UBT)',
      overview: 'Сучасні кампуси Aruba поєднують надійну гігієну Layer 2 на межі доступу (RSTP/MSTP, BPDU Guard, LACP) із технологією Dynamic Segmentation — зокрема User-Based Tunneling (UBT). UBT дозволяє комутатору доступу AOS-CX інкапсулювати дротовий трафік користувачів або IoT у GRE-тунелі безпосередньо до кластера Aruba Gateway, застосовуючи ті самі stateful-політики PEF, DPI AppRF та User Roles, що й для Wi-Fi клієнтів.',
      keyConcepts: [
        {
          term: 'Режим порту AOS-CX (`no routing` проти `routing`)',
          detail: 'На модульних/ядрових платформах AOS-CX (6400/8xxx) інтерфейси залежно від моделі можуть бути L3 (`routing`) або L2 (`no routing`). Перед призначенням `vlan access` чи `vlan trunk` обов’язково задайте `no routing`.'
        },
        {
          term: 'Посилення RSTP / MSTP на портах доступу',
          detail: 'Кожен клієнтський або AP-порт повинен мати `spanning-tree port-type admin-edge` (аналог PortFast) разом із `spanning-tree bpdu-guard`, щоб несанкціоновані комутатори не викликали TCN-шторми й не перехопили Root Bridge.'
        },
        {
          term: 'User-Based Tunneling (UBT)',
          detail: 'AOS-CX інкапсулює трафік автентифікованих дротових портів у керовані PAPI GRE-тунелі до Aruba Mobility Gateway (AOS-8 MC або AOS-10 Gateway), забезпечуючи централізовану PEF-інспекцію без розтягування VLAN по всьому кампусу.'
        },
        {
          term: 'Port-Based проти Role-Based Dynamic Segmentation',
          detail: 'Завдяки UBT + ClearPass довірені пристрої (AP або корпоративні ноутбуки) комутуються локально (`local-user-role`), тоді як недовірені IoT-камери чи підрядники на тому ж комутаторі динамічно тунелюються через UBT (`gateway-zone`) до фаєрвола Gateway.'
        },
        {
          term: 'Режими UBT: Local-VLAN проти VLAN-Extend',
          detail: 'У рекомендованому режимі `local-vlan` комутатор термінує клієнта у зарезервованому `ubt-client-vlan` (наприклад, 3999) перед GRE-інкапсуляцією, ізолюючи L2-домен. Режим `vlan-extend` прокидає сам VLAN ID через GRE-тунель.'
        }
      ],
      architectureDetails: [
        'Потік Control & Data Plane у UBT: (1) Пристрій підключається до порту AOS-CX і проходить 802.1X або MAC-Auth через ClearPass. (2) ClearPass повертає Role (LUR або DUR). (3) Якщо роль прив’язана до `gateway-zone`, комутатор сигналізує Primary Gateway через PAPI (UDP 8211) для побудови GRE-тунелю (IP Proto 47) з `ip source-interface ubt`. (4) Усі кадри клієнта йдуть на Gateway, де працюють PEF + DPI.',
        'Резервування Gateway для UBT: Налаштовуйте `primary-controller` і `backup-controller` усередині `ubt zone`. При падінні основного Gateway комутатори AOS-CX автоматично переключають UBT-тунелі на резервний.',
        'LACP та аплінки для точок доступу: Точки Wi-Fi 6E/7 (AP-655, AP-735, AP-755) з двома 5G/10G портами підтримують LACP (`lacp mode active` на комутаторі) або резервування active/standby.',
        'RSTP проти MSTP на AOS-CX: AOS-CX підтримує `rpvst` (сумісний з Cisco Rapid-PVST+) та `mstp`. У мультивендорному середовищі Cisco + Aruba узгоджуйте ім’я регіону MSTP, ревізію та мапу VLAN-to-instance або використовуйте `rpvst`.'
      ],
      cliTitles: [
        'Захищений порт доступу AOS-CX + LACP-транк + RSTP',
        'Конфігурація Dynamic Segmentation (UBT) на AOS-CX'
      ],
      troubleshooting: [
        {
          symptom: 'Автентифікований користувач UBT має `Tunnel Status: Down` або не отримує IP через DHCP',
          causes: [
            'Міжмережевий екран у underlay блокує UDP 8211 (PAPI) або IP Protocol 47 (GRE) між `ip source-interface ubt` та IP шлюзу Gateway.',
            'На Gateway відсутній відповідний `gateway-role` або `ubt-client-vlan` конфліктує з існуючим маршрутизованим SVI.',
            'Фрагментація MTU на GRE-пакетах при строгому 1500-байтному underlay.'
          ],
          resolution: [
            'Перевірте зв’язність від `ip source-interface ubt` до обох Gateway та дозвольте UDP 8211 + GRE (proto 47).',
            'Звірте `show ubt users` на AOS-CX і `show user-table` на Gateway для підтвердження PAPI-рукостискання та збігу ролі.',
            'Підвищте MTU на магістралях кампусу до >= 1576–9000 байтів під накладні витрати GRE.'
          ]
        },
        {
          symptom: 'Порт доступу заблоковано через порушення BPDU Guard після підключення міні-світча в переговорній',
          causes: [
            'Користувач підключив некерований або STP-комутатор, який надсилає BPDU у порт `admin-edge` із увімкненим `bpdu-guard`.'
          ],
          resolution: [
            'Перевірте `show spanning-tree detail` та `show events -d hpe-stp` для підтвердження спрацювання BPDU Guard.',
            'Відключіть несанкціонований комутатор або налаштуйте таймер автовідновлення `bpdu-guard timeout`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яку проблему вирішує Aruba Dynamic Segmentation (UBT) порівняно з класичним підходом VLAN-на-відділ у кампусі?',
          a: 'Класичний підхід вимагає протягування десятків VLAN по всіх IDF-транках для ізоляції IoT, гостей і підрядників, що роздуває STP/broadcast-домени й ACL. Із UBT комутатор тримає мінімальний underlay і динамічно інкапсулює недовірений дротовий трафік у GRE до Aruba Gateway, застосовуючи централізовані L4-L7 PEF-політики та DPI як у Wi-Fi.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли дротовий порт варто залишати на локальній комутації (Local Role / DUR), а коли відправляти в UBT?',
          a: 'Високонавантажений довірений трафік (Aruba AP, сервери, робочі станції, локальні принтери) краще комутувати локально з ClearPass DUR, щоб не гнати трафік зайвий раз через Gateway. Недовірені IoT-датчики, камери, підрядники та гостьові розетки виграють від UBT завдяки повній stateful PEF + DPI інспекції на Gateway.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Захист портів доступу та UBT-тунелювання Dynamic Segmentation',
        objectives: [
          'Налаштувати RPVST+/MSTP з `admin-edge` і `bpdu-guard`.',
          'Створити UBT Zone на AOS-CX до Aruba Gateway та прив’язати `port-access role` до ролі шлюзу.',
          'Перевірити GRE-інкапсуляцію дротового клієнта і контрольований доступ на Gateway.'
        ],
        steps: [
          'Налаштуйте VLAN, LACP-аплінк та захист портів доступу на AOS-CX 6300.',
          'Прив’яжіть `loopback 0` як `ip source-interface ubt`, створіть `ubt-client-vlan 3999` і `ubt zone CAMPUS-GW-ZONE`.',
          'Підключіть тестовий пристрій із роллю `UBT-IOT-CAMERAS` та перевірте `show ubt users` і `show user-table` на Gateway.'
        ]
      }
    },

    'central-airwave-aos8-aos10': {
      title: 'Aruba Central проти AirWave проти Mobility Controller (AOS-8 MCR/MC vs AOS-10)',
      overview: 'Чітке розуміння різниці між площинами керування (management), контролю (control) та даних (data) в AOS-8 і AOS-10 — головне запитання на співбесіді Senior Aruba Wireless Engineer. AOS-8 будується навколо локального ієрархічного control plane на Mobility Conductor (MCR) і Mobility Controllers (MC) із опціональним моніторингом в AirWave. AOS-10 повністю прибирає Mobility Conductor, переносить control plane безпосередньо на точки доступу (AP), а HPE Aruba Networking Central стає єдиною хмарною платформою керування, де шлюзи Gateways працюють виключно як опціональні data/policy якорі (включно з підтримкою Wi-Fi 7 AP-700 серії на AOS-10.7+).',
      keyConcepts: [
        {
          term: 'AOS-8 Mobility Conductor (MCR)',
          detail: 'Локальний віртуальний або апаратний контролер ієрархії (`/md` Managed Network > Group > Device), пулів ліцензій, RF-оптимізатора AirMatch та оркестрації кластерів MC. Не термінує тунелі користувацького трафіку.'
        },
        {
          term: 'AOS-8 Mobility Controller (MC) та кластеризація',
          detail: 'Термінує GRE/IPsec-тунелі від Campus AP (CAP), виконує PEF/DPI інспекцію та тримає стан клієнтів. У кластері AOS-8 кожна AP отримує Active/Standby AAC, а кожен клієнт — UAC для безшовного L2/L3-резервування.'
        },
        {
          term: 'AOS-8 Named VLANs та VLAN Pooling',
          detail: 'Дозволяє задати абстрактну назву VLAN (`Corp-Users`) на рівні Managed Network у MCR і прив’язати її до різних фізичних VLAN ID або хеш-пулів (`101-104`) на конкретних MC/майданчиках.'
        },
        {
          term: 'Хмарні AP в AOS-10 (Розподілений Control Plane)',
          detail: 'В AOS-10 точки доступу самостійно виконують весь бездротовий control plane локально (802.11 стани, кешування ключів, роумінг, локальний бриджинг/PEF) і тримають HTTPS/WebSocket зв’язок з Aruba Central, зберігаючи живучість навіть без інтернету.'
        },
        {
          term: 'Шлюзи AOS-10 Gateways (Тільки якір Data/Policy Plane)',
          detail: 'Фізичні аплаєнси 9004/9240/72xx під AOS-10 працюють виключно як Tunnel/SD-Branch шлюзи для гостьової ізоляції, UBT або централізованих політик — без навантаження від 802.11 control plane, що майже подвоює ємність тунелів.'
        }
      ],
      architectureDetails: [
        'Відповідь на класичне інтерв’ю-питання ("Різниця між Aruba Central, AirWave, контролерами AOS-8 та AOS-10"): (1) AirWave — це класичний локальний NMS для моніторингу (SNMP/AMON/VisualRF) AOS-8/Instant/комутаторів, але НЕ контролер AOS-10. (2) AOS-8 MCR + MC — локальна контролерна архітектура, де Campus AP обов’язково мають термінуватися на MC. (3) Aruba Central — хмарна SaaS-платформа керування, AIOps та оркестрації. (4) AOS-10 — єдина уніфікована ОС для AP і шлюзів під керуванням Aruba Central, що замінила і Campus AP, і Instant (IAP) єдиною розподіленою моделлю.',
        'Гнучкість форвардингу в AOS-10: На відміну від AOS-8, де більшість корпоративних SSID тунелюються на MC, AOS-10 нативно підтримує Bridge Mode (локальна L2-комутація без Gateway), Tunnel Mode (тунель AP -> Gateway) та Mixed Mode (наприклад, Corporate SSID у Bridge Mode + Guest SSID у Tunnel Mode одночасно на тій самій AP).',
        'Сила й підводний камінь ієрархії AOS-8: Конфігурація успадковується згори донизу (`/` -> `/mm` -> `/md` -> `/md/SiteA` -> `MC-IP`). Типова помилка — редагування на рівні конкретного пристрою (`MC-IP`), що створює приховані локальні перевизначення (overrides) і ламає симетрію кластера.',
        'Зміна моделі ліцензування: AOS-8 використовує безстрокові (perpetual) ліцензії, прив’язані до MCR/MC (AP, PEFNG, RFProtect). AOS-10 переходить на підписки HPE GreenLake / Aruba Central (Foundation або Advanced) для кожної AP і кожного Gateway.',
        'Підтримка Wi-Fi 7 (802.11be / EHT): Новітні точки серії HPE Aruba AP-700 (AP-735, AP-755) потребують AOS-10.7+ у Aruba Central (або актуальних релізів AOS-8.12+) для роботи EHT, MLO та 320 MHz каналів у 6 GHz з обов’язковим захистом WPA3/OWE.'
      ],
      cliTitles: [
        'Перевірка ієрархії MCR, кластера та Named VLAN в AOS-8',
        'Операційна перевірка AP і Gateway в AOS-10 (через Central Remote Console / SSH)'
      ],
      comparisonTable: {
        title: 'AOS-8 (MCR/MC + AirWave) проти AOS-10 (Aruba Central + Gateways)',
        headers: ['Рівень архітектури', 'AOS-8 (Модель Campus Controller)', 'AOS-10 (Хмарно-нативна модель)'],
        rows: [
          ['Management Plane', 'Локальний Mobility Conductor (MCR) + AirWave (опціонально)', 'HPE Aruba Networking Central (Cloud SaaS / On-Prem Central)'],
          ['Розташування Control Plane', 'Централізовано на Mobility Controllers (MC) та MCR', 'Розподілено локально на точках доступу (Edge AP)'],
          ['Залежність AP від контролера', 'Обов’язкова для Campus AP (без MC не працюють)', 'Опціональна — Bridge SSID працюють без жодного Gateway'],
          ['Режими трафіку', 'Переважно централізований Tunnel (або Bridge VAP)', 'Bridge, Tunnel або Mixed Mode окремо на кожен SSID'],
          ['Кластеризація / HA', 'AAC + UAC синхронізація станів клієнтів у кластері MC', 'Central оркеструє Gateway-кластери суто як data-якорі'],
          ['RF-оптимізація', 'AirMatch на MCR (або Central для IAP)', 'AI AirMatch + ClientMatch у хмарі Aruba Central'],
          ['Модель ліцензування', 'Безстрокові ліцензії AP/PEF/RFProtect у пулі MCR', 'Підписки HPE GreenLake / Aruba Central (Foundation/Adv)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зміна конфігурації на AOS-8 MCR не застосовується на Mobility Controllers',
          causes: [
            'Зміни внесено у вузлі `/md` без виконання `write memory` (commit) або на рівні MC існує локальний override.',
            'Розірвано IPsec/PAPI-з’єднання між MCR і MC (`CONFIG_SYNC_FAILURE`).'
          ],
          resolution: [
            'Виконайте `show configuration pending` та `write memory` на відповідному вузлі ієрархії.',
            'Перевірте `show configuration node-hierarchy` та `show switches` (має бути `Config Sync: COMPLETE`) і приберіть зайві локальні overrides.'
          ]
        },
        {
          symptom: 'Точка доступу AOS-10 втрачає зв’язок із Aruba Central під час збою WAN',
          causes: [
            'Падіння WAN-аплінка або блокування TCP 443 WebSocket/HTTPS до Aruba Central на периметровому фаєрволі.'
          ],
          resolution: [
            'Переконайтеся, що локальні Bridge-SSID продовжують обслуговувати клієнтів (механізм виживання AOS-10).',
            'Після відновлення WAN перевірте `show ap debug cloud-server` та `show log system` на AP для підтвердження автосинхронізації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть на співбесіді точну різницю між Aruba Central, AirWave, контролерами AOS-8 та AOS-10 AP/Gateways.',
          a: 'AOS-8 використовує локальні Mobility Conductors і Controllers, де контролери тримають і control plane (роумінг, 802.1X, AirMatch), і data-тунелі, а AirWave є окремою локальною NMS для SNMP/AMON та VisualRF. AOS-10 переходить на хмарну модель під Aruba Central: Mobility Conductor зникає, control plane працює розподілено на самих AP, а AOS-10 Gateways стають опціональними якорями data/policy plane лише для тунельованих SSID, SD-Branch або UBT.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо в AOS-8 на Mobility Conductor використовують Named VLANs?',
          a: 'Named VLANs відокремлюють опис SSID від конкретної нумерації VLAN у філіях. Можна налаштувати один корпоративний SSID на глобальному рівні через Named VLAN `Employee-WiFi`, а на локальних контролерах відобразити його у VLAN 110 у Варшаві чи VLAN 210 у Києві (або у хеш-пул `110-113`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Мапінг ієрархії AOS-8 MCR у топологію AOS-10 Central',
        objectives: [
          'Провести аудит дерева `/md/Group/MC` в AOS-8 для Named VLANs, AP Groups та PEF-ролей.',
          'Спроєктувати відповідну структуру Groups і Sites в Aruba Central для AOS-10.',
          'Розділити SSID на Bridge Mode та Tunnel Mode до кластера AOS-10 Gateway.'
        ],
        steps: [
          'Перегляньте `show configuration effective` на групі AOS-8 MCR та випишіть усі VAP, Named VLANs і AAA-профілі.',
          'У Aruba Central створіть групу для AOS-10 AP і групу Gateway у розділі Organization -> Groups.',
          'Налаштуйте корпоративний 802.1X SSID у Bridge Mode та гостьовий Captive Portal SSID у Tunnel Mode до кластера шлюзів AOS-10.'
        ]
      }
    },

    'wifi6e-7-rf-design': {
      title: 'Проєктування Wi-Fi великого офісу: Wi-Fi 6E/7, 6 GHz LPI/AFC, планування каналів та CCI vs ACI',
      overview: 'Проєктування корпоративного Wi-Fi для open-space офісу на 500–5,000+ користувачів — це завдання ємності RF-ефіру та контролю інтерференції, а не дальності покриття. Сучасні HPE Aruba AP-635/655 (Wi-Fi 6E) та серія AP-700 AP-735/755 (Wi-Fi 7 / 802.11be EHT) приносять чистий діапазон 6 GHz, канали 320 MHz, Multi-Link Operation (MLO), Preamble Puncturing і 4K-QAM — тоді як тонке налаштування профілів HE/EHT, BSS Coloring, порогу CCA (`rx-sensitivity-threshold`), RTS/CTS та EDCA визначає реальну чесність ефірного часу CSMA/CA.',
      keyConcepts: [
        {
          term: '6 GHz LPI (Low Power Indoor) проти Standard Power (SP) + AFC',
          detail: 'Точки із вбудованими антенами (AP-635, AP-655, AP-735, AP-755) працюють у режимі LPI: обмеження потужності по PSD, лише всередині приміщень, БЕЗ потреби в AFC. Зовнішні або конекторні AP (AP-634/734) у режимі Standard Power ОБОВ’ЯЗКОВО щоденно запитують сервер AFC через Aruba Central FCO для захисту ліцензованих мікрохвильових лінків.'
        },
        {
          term: '6 GHz PSC (Preferred Scanning Channels)',
          detail: 'Оскільки спектр 6 GHz сягає до 1200 MHz (59 каналів по 20 MHz у США / 24 в ETSI), активне сканування вбиває батарею клієнтів. Стандарт визначає PSC кожен 4-й канал (5, 21, 37, 53, 69, 85...) — ставте primary control-канал блоків 80 MHz саме на PSC!'
        },
        {
          term: 'Wi-Fi 7 (802.11be / EHT) на серії Aruba AP-700',
          detail: 'AP-735 та AP-755 реалізують EHT: Multi-Link Operation (MLO через 5+6 GHz для мінімальної затримки та миттєвого резервування), 4096-QAM (потребує >=35 dB SNR), Preamble Puncturing (вирізання зашумленого 20 MHz підканалу всередині 80/160/320 MHz) та канали 320 MHz (у щільних офісах використовуйте 80/160 MHz!).'
        },
        {
          term: 'Механіка ефіру HE / EHT (OFDMA, MU-MIMO, BSS Coloring)',
          detail: 'Профіль Aruba `wlan he-ssid-profile` керує UL/DL OFDMA (нарізка каналу на Resource Units для малих пакетів IoT/голосу) та UL/DL MU-MIMO. У щільних офісах інженери залишають `he-mu-ofdma` і `bss-color`, але часто вимикають `he-mu-mimo`, якщо накладні витрати NDP-зондування знижують загальний ККД.'
        },
        {
          term: 'Тюнінг CSMA/CA Spatial Reuse та EDCA',
          detail: '`channel-reuse-mode` + `rx-sensitivity-threshold` піднімають поріг енергодетектора CCA для ігнорування далеких OBSS-сигналів. `rts-threshold` захищає від прихованих вузлів (Hidden Node) через NAV, а `wlan edca-parameters-profile` задає вікна конкуренції WMM (CWmin/CWmax/AIFSN/TXOP).'
        },
        {
          term: 'CCI (Co-Channel) проти ACI (Adjacent-Channel) інтерференції',
          detail: 'CCI виникає при роботі сусідніх AP на одному й тому ж каналі (CSMA/CA коректно ділить ефір за чергою). ACI виникає на суміжних або перекритих каналах — приймачі не можуть декодувати чужу преамбулу, сприймають сигнал як чистий RF-шум і створюють масові CRC-помилки та ретрансмісії (ACI значно гірша за CCI!).'
        }
      ],
      architectureDetails: [
        'Планування ширини каналів за діапазонами (стандарт 2026–2027): (1) 2.4 GHz: суворо 20 MHz на 1, 6, 11 із вимкненням 30–50% радіомодулів 2.4 GHz через AirMatch. (2) 5 GHz: 20 MHz для переповнених залів і 40 MHz для стандартних великих офісів (ніколи 80/160 MHz у щільній забудові!). (3) 6 GHz: 80 MHz як оптимальний стандарт (14 неперетинних каналів 80 MHz у FCC або 6 в ETSI UNII-5; 40 MHz при екстремальній щільності в ETSI; 160/320 MHz лише в ізольованих зонах).',
        'Wi-Fi 7 MLO та Preamble Puncturing у корпоративних мережах: MLO (STR на AP-735/755 або EMLSR на смартфонах) поєднує канали 5 GHz і 6 GHz в єдину MAC-сесію, спрямовуючи фрейми на менш завантажений лінк. Preamble Puncturing рятує широкий канал при вузькосмуговій заваді без повного падіння до 20 MHz.',
        'Баланс TX-потужності AP і клієнта: Ноутбук чи смартфон передає з EIRP ~12–15 dBm. Надмірна потужність AP (21–24 dBm) створює асиметрію ("кричуща AP, шепочучий клієнт"). Цільовий EIRP на 5 GHz — 12–15 dBm (з узгодженим PSD у 6 GHz LPI).',
        'Практичний тюнінг CSMA/CA в Aruba: Не піднімайте `rx-sensitivity-threshold` занадто високо (наприклад, -65 dBm), інакше AP перестане чути власних крайових клієнтів! Починайте з `channel-reuse-mode dynamic` і `bss-color`, або обережно ставте `static -80` dBm на високощільних майданчиках. `rts-threshold 2347` тримайте за замовчуванням і знижуйте до `512`–`1024` лише при підтверджених колізіях прихованих вузлів.',
        'Щільність AP і службовий трафік: Проєктуйте межу соти на рівні -65..-67 dBm (~1 AP на 110–165 м² або 25–35 активних клієнтів), вимикайте застарілі швидкості 802.11b (1–11 Mbps) і задавайте мінімальний basic rate 12/24 Mbps.'
      ],
      cliTitles: [
        'Корпоративні радіопрофілі AOS-8 / AOS-10, базові швидкості та Wi-Fi 7 (EHT)',
        'Тюнінг CSMA/CA, OFDMA/MU-MIMO, BSS Coloring, CCA та EDCA в Aruba'
      ],
      comparisonTable: {
        title: 'Матриця проєктування частотних діапазонів великого офісу (2026–2027)',
        headers: ['Діапазон', 'Ширина каналу', 'Неперетинні канали (US / EU)', 'Цільовий EIRP AP', 'Ключове правило експлуатації'],
        rows: [
          ['2.4 GHz', 'Суворо 20 MHz', '3 (Ch 1, 6, 11)', '6–9 dBm', 'Вимикати 2.4 GHz на 30–50% AP на щільних поверхах'],
          ['5 GHz', '20 MHz (HD) / 40 MHz (Std)', '25x 20MHz / 12x 40MHz (US, з DFS)', '12–15 dBm', 'Виключати метеорадарні DFS-канали (120-128) біля аеропортів'],
          ['6 GHz (LPI)', '80 MHz (Std) / 40 MHz (ETSI HD)', '14x 80MHz (US) / 6x 80MHz (ETSI)', '15–18 dBm (PSD)', 'Якорити primary на PSC; OWE/WPA3 обов’язково']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Високий рівень сигналу (-55 dBm) в open-space офісі, але низька швидкість (<20 Mbps) і лаги аудіо в Zoom',
          causes: [
            'Надмірна ширина каналів (80/160 MHz у 5 GHz), що створює жорсткі CCI та ACI між поверхами.',
            'AP працюють на максимальній потужності (21+ dBm), породжуючи «липких» клієнтів і колізії прихованих вузлів.',
            'Широкомовний трафік на 1/2/5.5 Mbps з’їдає понад 40% ефірного часу.'
          ],
          resolution: [
            'Перевірте `show ap debug radio-stats` / Central RF Health на завантаження каналу (>60% — перевантаження) та ретрансмісії.',
            'Зменште ширину в 5 GHz до 20/40 MHz, обмежте EIRP до 12–15 dBm і підніміть basic rate до 12/24 Mbps.',
            'Переконайтеся, що AirMatch / Central RRM розвів канали між суміжними поверхами.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть різницю між Co-Channel Interference (CCI) та Adjacent-Channel Interference (ACI) і яка з них гірша.',
          a: 'CCI виникає, коли дві радіостанції ділять один канал: вони декодують преамбули одна одної й чесно чекають черги через CSMA/CA, що плавно знижує пропускну здатність. ACI виникає на суміжних/перекритих каналах: приймач не може декодувати преамбулу завади, сприймає її як фоновий шум і передає поверх неї, викликаючи масові CRC-помилки та ретрансмісії. ACI завжди гірша.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи потрібен AFC (Automated Frequency Coordination) при внутрішньому розгортанні Aruba Wi-Fi 6E/7 у 6 GHz?',
          a: 'Ні, для стандартних внутрішніх AP із інтегрованими антенами (AP-635, AP-655, AP-735, AP-755) у режимі Low Power Indoor (LPI) — вони мають жорсткі ліміти PSD і працюють без AFC. Сервер AFC (через Aruba Central FCO) обов’язковий лише для зовнішніх або конекторних AP у режимі Standard Power (SP).',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо у великому офісі навмисно обмежувати TX-потужність AP у 5 GHz до 12 dBm замість 21 dBm?',
          a: 'Щоб зберегти симетрію лінк-бюджету з клієнтськими пристроями (ноутбуки/смартфони передають на 12–15 dBm) та зменшити перекриття сот. Надпотужна AP призводить до ефекту sticky client та різкого зростання CCI між поверхами.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Аудит каналів, потужності та CSMA/CA для великого офісу',
        objectives: [
          'Налаштувати багатодіапазонний RF-профіль 2.4 / 5 / 6 GHz та параметри HE/EHT.',
          'Перевірити базові швидкості, межі ширини каналів, PSC та налаштування BSS Color / EDCA.'
        ],
        steps: [
          'Налаштуйте 2.4 GHz (20 MHz, 1/6/11, 6–9 dBm), 5 GHz (40 MHz, 12–15 dBm, `bss-color enable`) і 6 GHz LPI (80 MHz на PSC).',
          'Створіть `wlan he-ssid-profile` з `he-mu-ofdma` і порівняйте airtime utilization із увімкненим/вимкненим `he-mu-mimo`.',
          'Перевірте покриття вторинного рівня >= -67 dBm і переконайтесь у коректній роботі EHT/MLO на `show radio config`.'
        ]
      }
    },

    'roaming-80211kvr-airmatch-arm': {
      title: 'Роумінг клієнтів (802.11k/r/v), ClientMatch та AirMatch проти ARM',
      overview: 'Команди телефонії та відеоконференцій часто звинувачують Wi-Fi при обривах дзвінків у коридорі — зазвичай через довге сканування каналів, повну 802.1X переавтентифікацію на кожному переході або «липких» клієнтів на -82 dBm. Aruba поєднує стандарти IEEE 802.11k/r/v, активне керування ClientMatch та глобальний RF-рушій AirMatch для роумінгу швидше 50 мс.',
      keyConcepts: [
        {
          term: '802.11k (Radio Resource Measurement)',
          detail: 'AP передає клієнту Neighbor Report зі списком точних каналів сусідніх точок доступу. Клієнт не витрачає 150–400 мс на сліпе сканування всіх 25+ каналів 5 GHz чи 59 каналів 6 GHz.'
        },
        {
          term: '802.11r (Fast BSS Transition - FT)',
          detail: 'Заздалегідь формує криптографічні ключі PMK-R0/R1 між AP/контролером, завдяки чому клієнт завершує 4-way handshake усередині кадрів 802.11 Auth/Reassoc — скорочуючи затримку роумінгу 802.1X з ~300–800 мс до <30 мс.'
        },
        {
          term: '802.11v (BSS Transition Management - BTM)',
          detail: 'Дозволяє AP або ClientMatch надіслати клієнту кадр BTM Request із рекомендацією переключитись на кращий BSSID (або прапорцем неминучого розриву при ігноруванні).'
        },
        {
          term: 'ClientMatch',
          detail: 'Активний рушій Aruba для балансування клієнтів: профілює можливості радіомодуля (HE/EHT/5GHz/6GHz), виявляє sticky clients і застосовує 802.11v BTM або прицільне керування переходом на оптимальну AP.'
        },
        {
          term: 'AirMatch проти ARM (Adaptive Radio Management)',
          detail: 'Застарілий ARM оптимізує канали/потужність локально на кожній AP у реальному часі (реактивно, що провокує ланцюгові коливання). AirMatch замінює це централізованим 24-годинним глобальним солвером (на MCR або в Aruba Central) плюс миттєвою реакцією на радар/DFS.'
        }
      ],
      architectureDetails: [
        'Підводний камінь 802.11r у змішаних мережах: Старі сканери штрих-кодів та деякі IoT-пристрої відмовляються підключатися до SSID з увімкненим FT (`802.11r`). Використовуйте Adaptive 802.11r або виносьте старий IoT в окремий SSID без 11r, лишаючи OKC як резерв.',
        'Чому в 6 GHz критичний 802.11k / RNR: Клієнти не сканують усі 59 каналів 6 GHz вручну. AP Aruba транслюють Reduced Neighbor Reports (RNR) у маяках 2.4/5 GHz + 802.11k Neighbor Reports із прямим вказівником на BSSID у 6 GHz.',
        'Механіка AirMatch (з CAM-1 Lab 8 та AOS-10): Точки доступу шлють вимірювання затухання (`AMON` на MCR в AOS-8 або gRPC телеметрію в Central) до солвера AirMatch. Раз на добу (наприклад, о 04:00) AirMatch розраховує оптимальну карту каналів і потужності, а вручну це можна запустити через `airmatch runnow`.',
        'Синергія Wi-Fi 7 MLO і BSS Color для роумінгу: На AP-735/755 із MLO один клієнт тримає одночасний стан на 5 GHz та 6 GHz лінках однієї AP — маскуючи короткочасну заваду без L2-роумінгу, тоді як AirMatch автоматично розносить `bss-color` між сусідами.'
      ],
      cliTitles: [
        'Увімкнення 802.11k/r/v, ClientMatch та перевірка AirMatch'
      ],
      comparisonTable: {
        title: 'Застарілий ARM проти AirMatch (AOS-8 MCR / AOS-10 Central)',
        headers: ['Можливість', 'Застарілий ARM', 'AirMatch (AOS-8 MCR & AOS-10 Central)'],
        rows: [
          ['Огляд RF-середовища', 'Лише локально (AP та найближчі сусіди)', 'Глобальна RF-матриця всього кампусу/майданчика'],
          ['Таймінг оптимізації', 'Безперервні реактивні зміни', 'Плановий 24-годинний глобальний солвер + миттєва реакція на DFS'],
          ['Ризик осциляції каналів', 'Високий (ефект доміно по поверхах)', 'Мінімальний — розрахунок усього графу одночасно'],
          ['Вимкнення зайвих 2.4 GHz радіо', 'Лише зниження потужності', 'Інтелектуальне переведення зайвих 2.4 GHz у Monitor або Dual-5/6 GHz'],
          ['Адаптація ширини каналів', 'Статично задана ширина', 'Динамічний розподіл 20/40/80 MHz за щільністю RF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дзвінки VoIP/Teams обриваються на 1–2 секунди при ходьбі між точками доступу',
          causes: [
            'Вимкнено 802.11r (FT) або OKC, через що клієнт проходить повний 802.1X EAP-TLS handshake із ClearPass при кожному переході.',
            'Вимкнено 802.11k, що змушує клієнт сканувати всі DFS-канали.',
            'Зависока потужність AP утримує клієнта до RSSI нижче -80 dBm.'
          ],
          resolution: [
            'Переконайтеся, що на SSID увімкнено `dot11k`, `dot11v`, `dot11r` та `okc`.',
            'Перевірте події роумінгу в Central Live Events або `show ap debug client-table` (має фіксуватись `FT`, а не повний `EAP`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте 802.11k, 802.11r та 802.11v одним чітким технічним поясненням.',
          a: '802.11k підказує клієнту ДЕ шукати (список каналів сусідів для швидкого сканування); 802.11r прискорює ЯК автентифікуватись (Fast BSS Transition із заздалегідь підготовленими ключами без повного 802.1X); 802.11v вказує КОЛИ й КУДИ перейти (BTM-запити від AP/ClientMatch для переведення «липких» клієнтів).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Aruba замінила ARM на AirMatch?',
          a: 'ARM приймає локальні реактивні рішення на кожній AP окремо, що в робочий день спричиняє хвилю хаотичних переключень каналів. AirMatch збирає глобальну телеметрію сусідства та раз на добу обчислює стабільний загальнокампусний план, зберігаючи миттєву реакцію лише на критичні DFS/радарні події.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Швидкий роумінг та запуск AirMatch (за мотивами CAM-1 Lab 8)',
        objectives: [
          'Увімкнути 802.11k/r/v на тестовому 802.1X SSID та зафіксувати поведінку роумінгу.',
          'Перевірити телеметрію AirMatch і запустити ручний цикл оптимізації.'
        ],
        steps: [
          'Увімкніть `dot11k`, `dot11r`, `dot11v` у профілі тестового WLAN SSID.',
          'Перевірте звітність AMON/телеметрії та виконайте `show airmatch debug reporting-radios`.',
          'Перемістіть клієнта між двома AP і перевірте швидкий роумінг `FT-802.1X` та логи ClientMatch BTM.'
        ]
      }
    },

    'wireless-security-pef-dpi-cpsec': {
      title: 'WPA2/WPA3-Enterprise, OWE, User Roles, PEF Firewall, DPI AppRF та CPSec',
      overview: 'Безпека бездротової мережі Aruba виходить далеко за межі L2-шифрування WPA2/WPA3. Кожна бездротова (та тунельована через UBT дротова) сесія отримує User Role, яка обробляється в Policy Enforcement Firewall (PEF) — вбудованому stateful L4–L7 фаєрволі всередині data plane шлюзів і AP — у поєднанні з Deep Packet Inspection (AppRF) та криптографічним захистом control plane CPSec.',
      keyConcepts: [
        {
          term: 'WPA3-Enterprise та WPA3-SAE проти WPA2',
          detail: 'WPA3-Enterprise робить обов’язковим PMF (802.11w) для блокування спуфінгу deauth-кадрів і підтримує 192-бітний криптонабір CNSA. WPA3-Personal замінює PSK на SAE (Dragonfly), стійкий до офлайн-перебору словників.'
        },
        {
          term: 'Enhanced Open (OWE - RFC 8110)',
          detail: 'Забезпечує неавтентифіковане опортуністичне шифрування Diffie-Hellman на відкритих гостьових SSID, захищаючи трафік у повітрі від пасивного перехоплення. Обов’язковий стандарт для відкритих мереж у 6 GHz.'
        },
        {
          term: 'PEF (Policy Enforcement Firewall) та User Roles',
          detail: 'Stateful-фаєрвол, правила якого оцінюються згори донизу для кожної User Role (`logon` -> `authenticated` -> роль із ClearPass). Використовує NetDestinations (аліаси IP/FQDN) та ACL із неявним `deny any` у кінці.'
        },
        {
          term: 'DPI (Deep Packet Inspection) / AppRF',
          detail: 'Вбудований рушій класифікації понад 3 000 застосунків (Teams, YouTube, BitTorrent, SMB) незалежно від порту, що дозволяє точкове блокування, DSCP QoS маркування або обмеження смуги пропускання.'
        },
        {
          term: 'CPSec (Control Plane Security)',
          detail: 'Автоматично видає X.509 сертифікати Campus AP та шифрує весь контрольний трафік PAPI між AP і Controller/Gateway всередині IKEv2/IPsec тунелів із перевіркою по `ap-whitelist`.'
        }
      ],
      architectureDetails: [
        'Порядок призначення ролі (Role Derivation): Після асоціації клієнт потрапляє в `initial-role` (зазвичай `logon`). Після автентифікації роль визначається за пріоритетом: (1) серверний VSA `Aruba-User-Role` від ClearPass, (2) User Derivation Rules (UDR за MAC/DHCP), або (3) роль за замовчуванням у AAA-профілі.',
        'Логіка оцінки PEF: Політики всередині `user-role` оцінюються суворо зверху вниз. Завжди розміщуйте `common-policy` та точні `app` заборони ПЕРЕД широкими правилами `any any permit`.',
        'Вимоги безпеки 6 GHz: Wi-Fi Alliance категорично забороняє WEP, TKIP, WPA2-PSK і нешифрований Open на 6 GHz — припустимі лише WPA3-SAE, WPA3-Enterprise та Enhanced Open (OWE).'
      ],
      cliTitles: [
        'Налаштування PEF NetDestination, політики DPI AppRF та User Role'
      ],
      troubleshooting: [
        {
          symptom: 'Співробітник пройшов автентифікацію, отримав IP, але не має доступу в інтернет чи внутрішню мережу',
          causes: [
            'Клієнт залишився у ролі `logon` замість `EMPLOYEE-CORP` через помилку VSA ClearPass або незбіг імені ролі.',
            'ACL усередині ролі спрацював на раннє `deny` правило або DPI заблокував легітимний потік.'
          ],
          resolution: [
            'Виконайте `show user-table ip <client-ip>` для перевірки призначеної ролі та методу автентифікації.',
            'Перевірте `show datapath session table <client-ip>` на прапорці `D` (Deny), щоб точно визначити правило блокування.'
          ]
        },
        {
          symptom: 'AP не підключається після увімкнення CPSec на Mobility Controller/Gateway',
          causes: [
            'Збитий системний час (відсутній NTP), через що X.509 сертифікат AP не проходить валідацію.',
            'Вимкнено авто-провізіонування сертифікатів і MAC-адресу AP не додано до `whitelist-db cpsec`.'
          ],
          resolution: [
            'Перевірте `show clock` та синхронізацію NTP на контролерах/шлюзах.',
            'Перегляньте `show whitelist-db cpsec` та `show crypto isakmp sa` для діагностики IPsec SA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в діапазоні 6 GHz не можна транслювати звичайний нешифрований Open Guest SSID або WPA2-PSK?',
          a: 'Специфікація 6 GHz жорстко забороняє застарілі шифри та нешифрований ефір. Відкриті гостьові мережі у 6 GHz зобов’язані використовувати Enhanced Open (OWE), PSK — WPA3-SAE, а корпоративні мережі — WPA3-Enterprise із обов’язковим PMF (802.11w).',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між ключовими словами `any` та `user` у сесійному ACL фаєрвола Aruba PEF?',
          a: 'Ключове слово `user` динамічно підставляє IP-адресу конкретної клієнтської сесії, якій призначено цю роль, тоді як `any` збігається з будь-якою IP-адресою. Використання `user` запобігає IP-спуфінгу та гарантує точне застосування правила до поточного клієнта.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Рольовий PEF Firewall із DPI та перевіркою CPSec (CAM-1 Lab 5 і 7)',
        objectives: [
          'Створити аліас NetDestination, політику блокування DPI AppRF та впорядковану User Role.',
          'Перевірити захист тунелю CPSec та інспектувати відхилені потоки в datapath session table.'
        ],
        steps: [
          'Увімкніть `firewall dpi`, створіть `CORP-INTERNAL-NETS` і політику `BLOCK-STREAMING-DPI`.',
          'Прив’яжіть її перед `EMPLOYEE-BASE-ACL` у `user-role EMPLOYEE-CORP`.',
          'Підключіть клієнта, перевірте `show user-table`, відкрийте YouTube та переконайтеся в спрацюванні лічильників `show rights` і прапорців `D` у `show datapath session table`.'
        ]
      }
    },

    'wireless-tshoot-aos10-migration': {
      title: 'Діагностика Offline AP, деградації Wi-Fi та плейбук міграції з AOS-8 на AOS-10/Central',
      overview: 'Досвідченого інженера оцінюють за тим, наскільки швидко він локалізує офлайн-точку доступу чи деградацію поверху — і наскільки чисто виконує міграцію працюючого кампусу з AOS-8 на AOS-10 / Aruba Central без розриву 802.1X, гостьових порталів або роумінгу.',
      keyConcepts: [
        {
          term: '6-рівнева воронка діагностики Offline AP',
          detail: 'Системний порядок без вгадувань: (1) PoE/L1 (бюджет 802.3at/bt і LLDP-MED), (2) VLAN/DHCP (IP/GW + Option 43/60 для AOS-8), (3) DNS/NTP (хмарні FQDN та точний час для TLS/CPSec), (4) Порти фаєрвола (TCP 443 Central / UDP 4500+8211 AOS-8), (5) CPSec/Whitelist та (6) Ліцензування/підписка.'
        },
        {
          term: 'Пастки узгодження PoE (Wi-Fi 6E/7)',
          detail: 'AP-655 та AP-735/755 потребують 802.3bt (Class 5/6) для повної роботи всіх радіомодулів та другого порту, інакше переходять в урізаний режим на 802.3af або 802.3at без LLDP-MED power TLV.'
        },
        {
          term: 'Стратегія переходу Brownfield AOS-8 -> AOS-10',
          detail: 'Уникайте одномоментної прошивки всіх 500 AP. Виконуйте міграцію хвилями по будівлях/поверхах із паралельними групами AOS-8 та AOS-10, використовуючи ідентичні SSID і політики ClearPass, але фізично розділяючи зони роумінгу.'
        },
        {
          term: 'Перевірка сумісності обладнання та підписок',
          detail: 'AOS-10 підтримується на сучасних AP (окремі AP-3xx, AP-5xx, AP-6xx, AP-7xx) і шлюзах 9004/9240/72xx (після конвертації образу). Застарілі AP-2xx та контролери 70xx необхідно замінити до міграції.'
        }
      ],
      architectureDetails: [
        'Точні причини Offline AP: (1) AOS-8 CAP падає через відсутність DHCP Option 43/60 (`ArubaAP`) чи DNS `aruba-master`, блокування UDP 4500/8211 або нестачу PoE. (2) AOS-10 AP падає через блокування TCP 443 до `device.arubanetworks.com` / `*.central.arubanetworks.com`, відсутність NTP (зриває TLS handshake!) або неприв’язану підписку Aruba Central у HPE GreenLake.',
        'Порядок діагностики повільного Wi-Fi: (1) RF-рівень (Channel Utilization >50%, не-Wi-Fi шум/радар, асиметрія TX), (2) Ретрансмісії та низький MCS (низький SNR або ACI), (3) Дротовий аплінк / PoE (помилки кабелю, падіння до 100M, обмеження IPM), (4) Затримки AAA/RADIUS (>200 мс на ClearPass).',
        '6-фазний плейбук міграції AOS-8 -> AOS-10: Фаза 1: Інвентаризація AP/контролерів, ClearPass та підписок GreenLake. Фаза 2: Розгортання AOS-10 Gateways у Central та перевірка ClearPass RadSec/RADIUS. Фаза 3: Трансляція RF-профілів, SSID і PEF-ролей у групи Central (Bridge проти Tunnel). Фаза 4: Пілотна конвертація одного поверху/філії. Фаза 5: Поетапні хвилі по будівлях без змішування AOS-8 і AOS-10 на одному поверсі. Фаза 6: Виведення MCR/AirWave з експлуатації.'
      ],
      cliTitles: [
        'Консольна та SSH-діагностика Offline AP і повільного Wi-Fi'
      ],
      troubleshooting: [
        {
          symptom: 'Нова точка доступу AOS-10 отримує живлення, але не з’являється Online в Aruba Central',
          causes: [
            'Серійному номеру AP не призначено підписку GreenLake Aruba Central.',
            'Фаєрвол блокує вихідний TCP 443 до Aruba Activate (`device.arubanetworks.com`) або WebSocket Central.',
            'На керуючому VLAN відсутній DNS або NTP.'
          ],
          resolution: [
            'Перевірте призначення активної підписки Foundation/Advanced у HPE GreenLake Devices & Subscriptions.',
            'Підключіться через консоль/SSH до AP і виконайте `show ap debug cloud-server` та перевірку DNS/NTP.',
            'Дозвольте UDP 123 (NTP) та TCP 443 (HTTPS) у напрямку хмари Aruba.'
          ]
        },
        {
          symptom: 'Клієнт підключається до Wi-Fi та отримує IP, але має 30% втрат пакетів і періодичні обриви',
          causes: [
            'Пошкоджений патч-корд обмежує швидкість Ethernet-аплінку AP до 100 Mbps або генерує CRC/FCS помилки.',
            'Недостатнє живлення PoE (802.3af 15.4W) переводить AP у режим IPM із вимкненням частини радіоланцюгів / 6 GHz.'
          ],
          resolution: [
            'Перевірте `show interface <port>` на комутаторі AOS-CX (має бути `1000Mb/s`/`2.5Gb/s`/`5Gb/s` без помилок).',
            'Перевірте `show power-over-ethernet` на комутаторі та `show ap debug system-status` на AP щодо тротлінгу IPM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'AP відображається Offline в Aruba Central або Mobility Conductor. Опишіть точний порядок діагностики від L1 до L7.',
          a: '1) L1/PoE: лінк порту, швидкість/дуплекс, відсутність CRC та достатній бюджет PoE (802.3at/bt з LLDP-MED). 2) L2/L3: VLAN, IP від DHCP, шлюз, Option 43/60 (AOS-8). 3) Сервіси: DNS і точний NTP для валідації сертифікатів TLS/CPSec. 4) Фаєрвол: TCP 443 до Central/Activate (AOS-10) або UDP 4500/8211 до MC (AOS-8). 5) Ідентифікація/ліцензія: whitelist CPSec (AOS-8) або підписка в GreenLake (AOS-10).',
          difficulty: 'Senior'
        },
        {
          q: 'Який найбільший ризик для роумінгу при міграції кампусу з AOS-8 на AOS-10 і як його уникнути?',
          a: 'Змішування точок AOS-8 Campus AP та AOS-10 на одному поверсі з тим самим SSID. Оскільки в AOS-8 control plane живе на MC, а в AOS-10 — локально на AP, кеші ключів 802.11r/OKC між ними не синхронізуються, що спричиняє обрив з’єднання при переході. Мігруйте будівлі або поверхи цілком однією хвилею.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Симуляція збоїв Offline AP та чекліст міграції',
        objectives: [
          'Діагностувати штучно створені збої DHCP/NTP/Firewall/PoE при підключенні AP.',
          'Скласти покроковий план хвильової міграції будівлі з AOS-8 на AOS-10.'
        ],
        steps: [
          'Перевірте виділення PoE та LLDP-MED командою `show power-over-ethernet`.',
          'Тимчасово заблокуйте UDP 123 (NTP) або TCP 443 у лабораторії та проаналізуйте помилку TLS у `show ap debug cloud-server`.',
          'Підготуйте план переходу з розділенням SSID на Bridge та Tunnel і перевіркою готовності ClearPass / RadSec.'
        ]
      }
    },

    'clearpass-auth-vs-enforcement': {
      title: 'Пайплайн сервісів ClearPass: Authentication проти Role Mapping та Enforcement Policies/Profiles (DUR)',
      overview: 'ClearPass Policy Manager (CPPM 6.11/6.12) — найгнучкіший мультивендорний NAC-рушій у корпоративних мережах. Для впевненого володіння ClearPass потрібно розуміти чіткий 5-етапний пайплайн обробки запиту, зокрема розділення Authentication (хто ти?), Role Mapping (який у тебе контекст?) та Enforcement (яку саме мережеву політику ми спускаємо на комутатор, AP або фаєрвол?).',
      keyConcepts: [
        {
          term: 'Service Selection Rules',
          detail: 'Упорядкований згори донизу список сервісів, що зіставляє вхідні запити RADIUS/TACACS+/WebAuth за атрибутами (`Connection:SSID`, `NAS-IP-Address`, `NAS-Port-Type`). Запит обробляє лише ПЕРШИЙ сервіс, що збігся.'
        },
        {
          term: 'Authentication Method & Sources',
          detail: 'Визначає ЯК перевіряються облікові дані (EAP-TLS, PEAP, PAP, MAC-Auth) та ДЕ зберігаються ідентичності (AD, Microsoft Entra ID через розширення/OAuth2, SQL, сертифікати). Успішна автентифікація означає лише валідні дані, а не дозвіл доступу!'
        },
        {
          term: 'Role Mapping Policy',
          detail: 'Перетворює сирі атрибути джерел авторизації (`AD:memberOf`, `Endpoint:Device-Category`, `Posture:Healthy`) у чисті внутрішні ролі ClearPass (`[Employee]`, `[Corp-Device]`, `[IoT-Camera]`).'
        },
        {
          term: 'Enforcement Policy (First-Match проти Evaluate-All)',
          detail: 'Центр ухвалення рішень: порівнює ролі ClearPass, стан пристрою та час доби з упорядкованими правилами для запуску одного або кількох Enforcement Profiles (з резервним `[Deny Access Profile]` за замовчуванням).'
        },
        {
          term: 'Enforcement Profiles та Downloadable User Roles (DUR)',
          detail: 'Конкретні дії для NAD: стандартні RADIUS VLAN/Filter-ID, VSA `Aruba-User-Role` або **Aruba Downloadable User Role (DUR)**, де ClearPass динамічно передає повний опис ролі (ACL + VLAN + UBT + QoS) на комутатор AOS-CX по HTTPS/REST.'
        }
      ],
      architectureDetails: [
        'Етапи пайплайну ClearPass: (1) NAD шле RADIUS Access-Request -> (2) Service Categorization обирає сервіс -> (3) Authentication перевіряє особу/сертифікат -> (4) Authorization Sources (AD, EndpointsDB, Intune MDM) доповнюють контекст -> (5) Role Mapping призначає внутрішні ролі -> (6) Enforcement Policy вибирає Enforcement Profile(s) -> (7) RADIUS Access-Accept повертає результат.',
        'Evaluate-All проти First-Applicable: Використовуйте `First applicable` для взаємовиключних призначень (VLAN співробітника vs гостя vs карантин). Використовуйте `Evaluate all` для паралельних дій — наприклад, видати DUR-профіль і одночасно надіслати User-ID тег на Palo Alto по API/Syslog.',
        'Механіка DUR на AOS-CX: ClearPass повертає в RADIUS Access-Accept лише версійний покажчик `HPE-User-Role = "EMP_CORP-3011-1"`. Комутатор AOS-CX перевіряє локальний кеш і за потреби завантажує визначення ролі по HTTPS (TCP 443) із ClearPass, використовуючи обліковий запис `cppm-dur`.'
      ],
      cliTitles: [
        'Конфігурація комутатора AOS-CX для ClearPass Downloadable User Roles (DUR)'
      ],
      troubleshooting: [
        {
          symptom: 'Користувач успішно автентифікується (зелена позначка в Access Tracker), але отримує Deny Access або не той VLAN',
          causes: [
            'Запит потрапив у вищий за порядком незапланований Service.',
            'Умова Role Mapping або Enforcement Policy містить помилку в регістрі/шаблоні `AD:memberOf` і провалилась у `[Deny Access Profile]`.',
            'Обрано `First applicable` замість `Evaluate all`, коли мали спрацювати кілька профілів.'
          ],
          resolution: [
            'Відкрийте **Monitoring -> Live Monitoring -> Access Tracker** і перевірте вкладки `Service Name`, `Computed Attributes`, `Roles` та `Enforcement Profiles`.',
            'Переконайтеся, що джерело авторизації (`AD`) додано саме на вкладку Authorization у Service, а не лише в Authentication.'
          ]
        },
        {
          symptom: 'AOS-CX не може застосувати Downloadable User Role від ClearPass (`DUR_DOWNLOAD_FAILED`)',
          causes: [
            'Комутатор не має доступу до ClearPass на HTTPS TCP 443 або не довіряє HTTPS-сертифікату ClearPass.',
            'Невірний логін/пароль `cppm-dur` або синтаксична помилка в текстовому режимі Advanced DUR.'
          ],
          resolution: [
            'Виконайте `show port-access role clearpass` та `show events -d hpe-port-access` на AOS-CX.',
            'Імпортуйте CA-сертифікат HTTPS ClearPass у сховище довіри AOS-CX (`crypto pki ta-profile`) та спершу протестуйте Standard DUR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між Role Mapping Policy та Enforcement Policy у ClearPass?',
          a: 'Role Mapping перекладає атрибути ідентичності та контексту (групи AD, комплаєнс MDM, тип пристрою) на абстрактні внутрішні ролі ClearPass (наприклад, `[Corporate-Laptop]`, `[Unhealthy]`). Enforcement Policy оцінює ці ролі й формує реальну мережеву відповідь — вибір Enforcement Profiles із VLAN, DUR, тегом фаєрвола чи RADIUS Reject.',
          difficulty: 'Senior'
        },
        {
          q: 'Як працюють Aruba Downloadable User Roles (DUR) і чим вони кращі за статичні ролі чи Cisco dACL?',
          a: 'При DUR ClearPass виступає центральним джерелом політик: у RADIUS Access-Accept передається лише назва й версія ролі (`HPE-User-Role`), а комутатор AOS-CX завантажує повний профіль ролі по HTTPS і кешує його. На відміну від Cisco dACL (які несуть лише L3/L4 ACL), DUR об’єднують VLAN, PoE, QoS, UBT gateway-zone та ACL в одному кешованому об’єкті.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Побудова сервісу ClearPass із Role Mapping та DUR',
        objectives: [
          'Налаштувати сервіс дротового 802.1X з AD + EndpointsDB і прив’язкою до DUR.',
          'Перевірити трасування в Access Tracker і кешування ролі на AOS-CX.'
        ],
        steps: [
          'Створіть у ClearPass сервіс 802.1X Wired для `Radius:IETF:NAS-Port-Type EQUALS Ethernet`.',
          'Налаштуйте Role Mapping за `Authorization:AD:memberOf` -> `[IT-Admin]` та `[Employee]`.',
          'Створіть профіль Aruba Downloadable Role Enforcement і перевірте `show port-access role clearpass` на комутаторі.'
        ]
      }
    },

    'clearpass-device-profiling': {
      title: 'Профілювання пристроїв ClearPass (DHCP, HTTP, MAC OUI, SNMP) та OnGuard Posture',
      overview: 'Неможливо застосовувати NAC-політики до безголових IoT-пристроїв (принтерів, IP-телефонів, СКУД, HVAC), якщо мережа не знає, що саме підключилось у порт. ClearPass Device Profiling збирає пасивну та активну телеметрію для класифікації кінцевих точок за Category/Family/Name, а агент OnGuard (або API MDM на кшталт Intune) контролює стан ОС.',
      keyConcepts: [
        {
          term: 'DHCP Fingerprinting (IP Helper / Relay)',
          detail: 'Найнадійніший пасивний метод профілювання. Додавання ClearPass як додаткового `ip helper-address` пересилає копії DHCP Discover/Request, дозволяючи ClearPass аналізувати **Option 55** (послідовність параметрів) і **Option 60** (Vendor Class ID).'
        },
        {
          term: 'MAC OUI та RADIUS-атрибути',
          detail: 'Аналізує перші 24 біти MAC-адреси та RADIUS `Calling-Station-Id` / `Aruba-Device-Type`. Легко підробляється окремо — завжди поєднуйте з DHCP/HTTP/SNMP!'
        },
        {
          term: 'HTTP User-Agent, mDNS, LLDP та SNMP',
          detail: 'ClearPass збирає HTTP User-Agent (через портал або дзеркалювання), SNMP-опитування таблиць MAC на комутаторах та LLDP-MED описи від IP-телефонів і точок доступу.'
        },
        {
          term: 'ClearPass OnGuard (Перевірка стану ОС)',
          detail: 'Постійний або одноразовий агент на робочих станціях, що перевіряє патчі ОС, активність антивірусу (CrowdStrike/Defender), шифрування BitLocker і локальний фаєрвол, передаючи статус (`Healthy` / `Quarantine`).'
        },
        {
          term: 'Тригер CoA при зміні профілю',
          detail: 'Невідомий IoT-пристрій спочатку отримує обмежену роль для отримання DHCP. Щойно DHCP Option 55 ідентифікує його як `Printer`, ClearPass автоматично надсилає **RADIUS CoA**, переводячи порт у роль принтерів.'
        }
      ],
      architectureDetails: [
        'Найкраща практика IP Helper: Прописуйте `ip helper-address <ClearPass-VIP>` на кожному клієнтському/IoT SVI на ядрі VSX поруч із основними DHCP-серверами. Комутатор віддає копію UDP 67 у ClearPass без впливу на роботу DHCP.',
        'Заборона довіри лише до MAC OUI: Зловмисник може підробити MAC-адресу камери на ноутбуці за 2 секунди. У продакшені дозволяйте MAB лише за збігу `Endpoint:Device-Category` ТА `Endpoint:Conflict EQUALS false` — при конфлікті DHCP-відбитка ClearPass миттєво шле CoA у карантин!',
        'ClearPass Device Insight (CPDI) / AI-профілювання: Для сучасного OT/медичного IoT 2026–2027 років ClearPass інтегрується з хмарною ML-аналітикою CPDI / Central Client Insights.'
      ],
      cliTitles: [
        'Налаштування DHCP Relay на ядрі AOS-CX VSX для профілювання ClearPass'
      ],
      troubleshooting: [
        {
          symptom: 'Пристрої з’являються в ClearPass лише з MAC-адресою — OS Family та Category лишаються `Unknown`',
          causes: [
            'На SVI ядра/розподілу не додано `ip helper-address <ClearPass-VIP>`.',
            'Пристрої мають статичні IP і ніколи не генерують DHCP-трафік.',
            'Служба профілювання ClearPass (`Endpoint Profiler` / `Passive DHCP`) вимкнена або UDP 67 заблоковано фаєрволом.'
          ],
          resolution: [
            'Перевірте наявність `ip helper-address` на SVI та переконайтесь через `tcpdump` / ClearPass Packet Capture, що UDP 67 доходить.',
            'Для статичних IoT увімкніть активне SNMP/Nmap-сканування або використовуйте LLDP/CDP атрибути RADIUS Accounting.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як безпечно впровадити MAB для безголових IoT-пристроїв, щоб зловмисник не зміг просто підробити MAC принтера на ноутбуці?',
          a: 'Поєднуйте кілька факторів профілювання (DHCP Option 55/60 через `ip helper-address`, LLDP/CDP, HTTP User-Agent, SNMP), а не лише MAC OUI. Увімкніть у ClearPass перевірку `Endpoint:Conflict` та Profile-Change CoA: щойно ноутбук із підробленим MAC принтера надішле Windows/Linux DHCP-опції, ClearPass зафіксує конфлікт профілю й одразу скине порт у карантин через CoA.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: DHCP-профілювання та конфлікт-орієнтований MAB у ClearPass',
        objectives: [
          'Додати ClearPass як вторинний `ip helper-address` на SVI AOS-CX.',
          'Перевірити класифікацію DHCP Option 55 у ClearPass Endpoints і спрацювання CoA при оновленні профілю.'
        ],
        steps: [
          'Пропишіть `ip helper-address <CPPM-IP>` на тестовому VLAN SVI.',
          'Підключіть пристрій по MAB, зафіксуйте початкову роль, а потім виконайте DHCP release/renew.',
          'Перевірте заповнення Category/Family/Name та автоматичний CoA у `Access Tracker`.'
        ]
      }
    },

    'clearpass-dot1x-eaptls-radsec-coa': {
      title: '802.1X, MAC Auth (MAB), EAP-TLS, RadSec (TCP 2083) та RADIUS CoA',
      overview: 'У 2026–2027 роках промислові впровадження 802.1X остаточно відмовляються від парольного PEAP-MSCHAPv2 (кешовані SSO-облікові дані NTLMv1/MSCHAPv2 якого блокуються Windows Credential Guard, поряд із застаріванням старих версій TLS) на користь сертифікатного **EAP-TLS** поверх шифрованого **RadSec (TCP 2083)** із динамічним **RADIUS CoA (UDP 3799)** для миттєвого переведення в карантин або зміни ролі.',
      keyConcepts: [
        {
          term: 'EAP-TLS (Взаємна автентифікація за сертифікатами)',
          detail: 'І ClearPass, і клієнт (сертифікат X.509 від Intune/ADCS/ClearPass Onboard) взаємно перевіряють PKI-сертифікати під час TLS handshake. Стійкий до фішингу паролів, Credential Guard та ротації паролів AD.'
        },
        {
          term: 'Пріоритет і таймери 802.1X + MAB',
          detail: 'На дротових портах AOS-CX `auth-precedence dot1x mac-auth` спершу пробує 802.1X (~3–9 с) і переходить на MAB для принтерів/IoT. Порядок `mac-auth dot1x` дає миттєвий старт MAB із подальшим підвищенням до 802.1X при появі EAPOL-Start.'
        },
        {
          term: 'RadSec (RADIUS over TLS — RFC 6614)',
          detail: 'Інкапсулює RADIUS автентифікацію й акаунтинг у постійний взаємний TLS-тунель поверх TCP 2083, усуваючи слабкі спільні секрети та відкриті метадані UDP 1812/1813. Незамінний для хмарного ClearPass (AWS/Azure) і вимог PCI-DSS 4.0.'
        },
        {
          term: 'RADIUS CoA (Change of Authorization — RFC 5176)',
          detail: 'Ініційований ClearPass пакет на UDP 3799 до комутатора/AP/Gateway для зміни активної сесії на льоту: `Bounce-Port` (пересмикнути лінк для оновлення DHCP), `Reauthenticate` або `Terminate-Session`.'
        }
      ],
      architectureDetails: [
        'Валідація сертифікатів EAP-TLS у ClearPass 6.12: Ніколи не вимикайте перевірку авторизації в AD/Intune лише на підставі валідного підпису CA — інакше вкрадений або відключений ноутбук із дійсним сертифікатом пройде в мережу! Налаштуйте OCSP/CRL та звіряйте `Certificate:Subject-CN` або `SAN-URI` (Intune Device ID) з актуальним записом в AD/MDM.',
        'Взаємний TLS (mTLS) у RadSec: Обидві сторони (ClearPass і NAD) володіють підписаними сертифікатами довіреного CA. Після підняття TCP 2083 увесь обмін RADIUS і CoA надійно шифрується навіть через публічний інтернет чи NAT.',
        'CoA Port-Bounce проти Reauthenticate: При зміні **VLAN** (наприклад, із гостьової реєстрації чи карантину в робочий VLAN) обов’язково надсилайте `Bounce-Port` (дротовий порт) або `Disconnect` (Wi-Fi), щоб ОС клієнта запросила новий DHCP IP! Для зміни лише ACL/User-Role в межах того ж VLAN достатньо `Reauthenticate`.'
      ],
      cliTitles: [
        'Конфігурація RadSec (TCP 2083) + CoA (UDP 3799) + портів 802.1X на AOS-CX'
      ],
      troubleshooting: [
        {
          symptom: 'Корпоративні ноутбуки Windows 11 миттєво провалюють PEAP або EAP-TLS, не доходячи до ClearPass Access Tracker',
          causes: [
            'На порту комутатора не ввімкнено `dot1x authenticator enable` або вимкнено службу Windows Wired AutoConfig (`dot3svc`).',
            'Клієнт відхиляє серверний RADIUS-сертифікат ClearPass через відсутність кореневого CA в Windows Trusted Root або невідповідність SAN.'
          ],
          resolution: [
            'Перевірте `show aaa authentication port-access interface 1/1/x client-status`, чи надходять кадри EAPOL.',
            'Проаналізуйте журнал Windows Event Viewer (`Microsoft-Windows-Wired-AutoConfig/Operational`) щодо точного коду помилки TLS.'
          ]
        },
        {
          symptom: 'ClearPass надсилає CoA після логіну в гостьовому порталі чи зміни OnGuard, але клієнт лишається в старій ролі',
          causes: [
            'Фаєрвол блокує UDP 3799 від ClearPass до IP комутатора/контролера.',
            'На NAD не налаштовано `radius dyn-authorization client` або не збігається секретний ключ CoA.',
            'Відсутній `Acct-Session-Id` через вимкнений RADIUS Accounting на NAD.'
          ],
          resolution: [
            'Увімкніть RADIUS Accounting (`aaa accounting port-access`) для коректного трекінгу сесій.',
            'Перевірте статистику CoA NAK командами `show radius dyn-authorization` (AOS-CX) або `show aaa rfc-3576-server statistics` (Aruba Gateway).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому у 2026–2027 роках компанії відмовляються від PEAP-MSCHAPv2 на користь EAP-TLS?',
          a: 'PEAP-MSCHAPv2 покладається на застарілі NT-хеші паролів, чиї кешовані/SSO та машинні облікові дані блокуються під Windows Credential Guard (змушуючи вводити пароль вручну чи зриваючи безшовний корпоративний вхід, причому вимикати Credential Guard неприпустимо), не працює для чисто хмарних обліковок Entra ID і вразливий до Evil-Twin при вимкненій перевірці сертифіката сервера. EAP-TLS використовує взаємні X.509 сертифікати (через Intune/SCEP/PKI), забезпечуючи справжню криптографічну ідентифікацію без паролів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому для надійної роботи ClearPass CoA обов’язковий RADIUS Accounting?',
          a: 'Щоб сформувати валідний пакет RFC 5176 CoA, ClearPass має точно вказати активну сесію на комутаторі/шлюзі через атрибути `Acct-Session-Id` та `Framed-IP-Address`, які передаються та оновлюються саме через пакети RADIUS Accounting Start та Interim-Update.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Захист 802.1X за допомогою EAP-TLS, RadSec і CoA',
        objectives: [
          'Налаштувати RadSec (TCP 2083) між AOS-CX/AOS-10 і ClearPass 6.12.',
          'Перевірити взаємну автентифікацію EAP-TLS і відпрацювати CoA port-bounce / розрив сесії.'
        ],
        steps: [
          'Імпортуйте внутрішній Root/Issuing CA сертифікат у сховище довіри AOS-CX і ClearPass Trust List.',
          'Налаштуйте `radius-server host <CPPM> tls` та `radius dyn-authorization` на AOS-CX.',
          'Автентифікуйте клієнта по EAP-TLS, перевірте стан TCP 2083 ESTABLISHED та виконайте `Disconnect` із Live Monitoring у ClearPass.'
        ]
      }
    },

    'clearpass-tacacs-guest': {
      title: 'Адміністрування пристроїв по TACACS+ та ClearPass Guest (L3 Captive Portal)',
      overview: 'Окрім 802.1X, ClearPass закриває два критично важливих корпоративних сценарії: (1) централізоване адміністрування мережевого обладнання по TACACS+ (TCP 49) із покроковою авторизацією CLI-команд та аудитом, і (2) гостьовий портал ClearPass Guest L3 Captive Portal із підтвердженням спонсора, самореєстрацією та MAC Caching.',
      keyConcepts: [
        {
          term: 'TACACS+ проти RADIUS для керування пристроями',
          detail: 'Класичний TACACS+ (RFC 8907) працює по TCP 49, залишає 12-байтовий відкритий заголовок, застосовує MD5 XOR-обфускацію тіла (не справжнє криптографічне шифрування; захищайте через довірений менеджмент/IPsec або переходьте на RFC 9887 TACACS+ over TLS 1.3) та розділяє Authentication, Authorization і Accounting — що дозволяє дозволяти або блокувати кожну окрему CLI-команду (наприклад, дозволити `show`, заборонити `write erase`).'
        },
        {
          term: 'Рівні привілеїв та групи TACACS+ на AOS-CX',
          detail: 'Профіль ClearPass TACACS+ повертає `priv-lvl = 15` (група `administrators` на AOS-CX) або `priv-lvl = 1` (`operators`) чи кастомні профілі, водночас фіксуючи кожну введену інженером команду в ClearPass Accounting.'
        },
        {
          term: 'Механіка ClearPass Guest L3 Captive Portal',
          detail: 'Клієнт підключається до гостьового Open/OWE SSID -> Gateway призначає перед-автентифікаційну роль `guest-logon` (лише DNS, DHCP і HTTPS на ClearPass VIP) -> HTTP-редирект веде на ClearPass Guest -> після реєстрації ClearPass шле RADIUS CoA для переведення клієнта в інтернет-роль `guest-authenticated`.'
        },
        {
          term: 'Guest MAC Caching',
          detail: 'Позбавляє гостей необхідності повторно входити через портал після засинання смартфона. Після першого входу ClearPass записує часову мітку `MAC-Auth Expiry` у базу Endpoints і при повторних підключеннях пропускає клієнта автоматично до завершення терміну дії.'
        }
      ],
      architectureDetails: [
        'Критична вимога L3 Captive Portal (з CAM-1 Lab 9.2): Профіль Captive Portal на Aruba Gateway повинен використовувати доменне ім’я ClearPass Guest із валідним публічним SSL-сертифікатом (наприклад, `guest.corp.com` від DigiCert/Let’s Encrypt). Самопідписаний сертифікат ламає Captive Network Assistant на iOS/Android і блокується HSTS!',
        'Ізоляція пре-авторизаційної ролі: Роль `guest-logon` має дозволяти лише UDP 53 (DNS), UDP 67/68 (DHCP), TCP 80/443 до ClearPass Guest VIP та блокувати весь внутрішній RFC1918 й сторонній інтернет-трафік.',
        'Резервування аварійного входу TACACS+: Завжди налаштовуйте `aaa authentication login default group TACACS_GROUP local`, щоб мати аварійний локальний вхід при недоступності ClearPass.'
      ],
      cliTitles: [
        'Адміністрування AOS-CX по TACACS+ та контроль команд',
        'Профіль L3 Captive Portal на шлюзі AOS-8 / AOS-10 (CAM-1 Lab 9.2)'
      ],
      troubleshooting: [
        {
          symptom: 'Гість підключається до Wi-Fi, але замість порталу бачить помилку SSL або порожній екран',
          causes: [
            'HTTPS-сертифікат ClearPass Guest є самопідписаним або не відповідає FQDN у `login-page`.',
            'Роль `guest-logon` блокує DNS або TCP 443 до ClearPass VIP.',
            'Браузер використовує DoH (DNS-over-HTTPS), обходячи перехоплення порталу на Gateway.'
          ],
          resolution: [
            'Встановіть публічно довірений TLS-сертифікат для `guest.corp.com` на ClearPass HTTPS.',
            'Перевірте ACL у `guest-logon` та заблокуйте зовнішній DoH до моменту авторизації гостя.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть покроково процес роботи L3 ClearPass Guest Captive Portal разом із MAC Caching.',
          a: '1) Гість підключається до Open/OWE SSID; Gateway робить початковий MAC-Auth, який не знаходить активного MAC Caching, і видає роль `guest-logon`. 2) Клієнт отримує IP та робить HTTP-запит; Gateway перенаправляє його на `https://guest.corp.com/...`. 3) Після самореєстрації або підтвердження спонсора ClearPass оновлює `Endpoints:MAC-Auth Expiry` і шле RADIUS CoA. 4) Gateway переводить сесію в `guest-authenticated`. 5) При наступних підключеннях клієнт проходить за міткою MAC Caching без повторного показу порталу.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Покомандний контроль TACACS+ та гостьовий портал ClearPass Guest',
        objectives: [
          'Налаштувати TACACS+ логін, авторизацію команд та акаунтинг на AOS-CX із ClearPass.',
          'Налаштувати L3 Captive Portal і простежити перехід `guest-logon` -> CoA -> `guest-authenticated`.'
        ],
        steps: [
          'Налаштуйте TACACS+ на AOS-CX і створіть у ClearPass сервіси для NetOps (`priv-lvl 15`) та Helpdesk (лише `show`).',
          'Спробуйте виконати `configure terminal` під Helpdesk і перевірте відмову та лог у ClearPass Accounting.',
          'Перевірте переадресацію `guest-logon` на портал ClearPass Guest та перехід ролі через CoA в Access Tracker.'
        ]
      }
    },

    'cisco-ise-vs-aruba-clearpass': {
      title: 'Cisco ISE 3.4 проти Aruba ClearPass 6.12: Порівняння рівня архітектора',
      overview: 'Архітектори підприємств регулярно порівнюють Cisco Identity Services Engine (ISE 3.3/3.4) із HPE Aruba ClearPass Policy Manager (6.11/6.12). Обидві платформи вирішують задачі 802.1X, MAB, профілювання, TACACS+ і Guest NAC, але мають кардинально різну модель баз даних, ліцензування, мультивендорність та формати політик.',
      keyConcepts: [
        {
          term: 'Мультивендорна ДНК',
          detail: 'ClearPass із самого початку створювався як вендоро-незалежний NAC (однаково добре керує Aruba, Cisco IOS-XE, Juniper, Palo Alto, Fortinet, Mist). Cisco ISE найкраще розкривається в середовищі Catalyst/Meraki (TrustSec SGT/dACL).'
        },
        {
          term: 'Простота ліцензування проти рівнів підписок',
          detail: 'ClearPass ліцензується за кількістю одночасно активних точок доступу/пристроїв (Access licenses), де Guest, Profiling, Onboard і TACACS+ зазвичай вже включені. Cisco ISE 3.x поділений на рівні Essentials / Advantage / Premier плюс окремі Device Admin ліцензії.'
        },
        {
          term: 'Структура політик (Service Pipeline проти Policy Sets)',
          detail: 'ClearPass розділяє Services -> Role Mapping -> Enforcement Policies/Profiles (багаторазові модульні об’єкти). ISE використовує Policy Sets -> Authentication Policy -> Authorization Policy.'
        },
        {
          term: 'Механізм динамічного примусу',
          detail: 'ClearPass вирізняється Aruba Downloadable User Roles (DUR) та стандартними RADIUS/CoA; Cisco ISE — завантажуваними dACL і тегами Cisco TrustSec SGT (pxGrid).'
        }
      ],
      architectureDetails: [
        'Кластер і висока доступність: ClearPass використовує просту модель реплікації Publisher / Subscriber (1 Publisher + N Subscribers; кожен вузол обробляє RADIUS/TACACS+). Cisco ISE розділяє персони PAN (Policy Admin), MnT (Monitoring) та PSN (Policy Service Nodes).',
        'Коли обирати ClearPass: Змішані мережі (наприклад, комутатори Cisco + Wi-Fi Aruba, або повний стек Aruba AOS-CX + AOS-10), потреба у швидкій одноекранній діагностиці (Access Tracker) та прозорій вартості без надлишкових рівнів ліцензій.',
        'Коли обирати Cisco ISE: Чисті мережі Cisco SD-Access / Catalyst 9000 / Firepower із глибокою інтеграцією TrustSec SGT та pxGrid.'
      ],
      cliTitles: [
        'Порівняння сумісності: ClearPass авторизує комутатор Cisco IOS-XE (dACL) проти AOS-CX (DUR)'
      ],
      comparisonTable: {
        title: 'Cisco ISE 3.4 проти HPE Aruba ClearPass 6.12 — Архітектурна матриця',
        headers: ['Критерій', 'Cisco ISE 3.3 / 3.4', 'HPE Aruba ClearPass 6.11 / 6.12'],
        rows: [
          ['Модель автентифікації та політик', 'Policy Sets -> AuthC Policy -> AuthZ Policy', 'Service Rules -> Auth Methods -> Role Mapping -> Enforcement Policy (First-match або Evaluate-All)'],
          ['Авторизація / Примус', 'VLAN, dACLs, Security Group Tags (SGT / TrustSec), Airespace ACLs', 'VLAN, `Aruba-User-Role`, Downloadable User Roles (DUR по HTTPS), Cisco dACLs, API-теги фаєрволів'],
          ['Профілювання пристроїв', 'Probes (RADIUS, DHCP, HTTP, SNMP, Nmap, NetFlow, pxGrid, AI Analytics)', 'Collectors (DHCP IP-Helper, HTTP, MAC OUI, SNMP, LLDP, OnGuard, CPDI ML)'],
          ['TACACS+ Device Admin', 'Вимагає окремої ліцензії Device Admin та активації персони', 'Вбудовано в базову архітектуру ClearPass (повний покомандний RBAC)'],
          ['Гостьові портали', 'Sponsor/Self-Reg Portals (CWA через PSN)', 'Модуль ClearPass Guest (L3 Captive Portal, Sponsor, Self-Reg, SMS/Email, MAC Caching)'],
          ['802.1X / MAB / RadSec', 'EAP-TLS, TEAP, PEAP, MAB; підтримка RadSec', 'EAP-TLS, TEAP, PEAP, MAB; нативні RadSec Server і RadSec Proxy (TCP 2083)'],
          ['Архітектура кластера', 'PAN (Primary/Secondary) + MnT + PSNs', 'Publisher + Standby Publisher + Subscribers (уніфікована модель вузлів)'],
          ['Мультивендорна гнучкість', 'Найкраща в екосистемі Cisco; слабша абстракція для інших вендорів', 'Еталон для змішаних мереж (Cisco + Aruba + Juniper + Fortinet/PAN)'],
          ['Зручність діагностики', 'RADIUS Live Logs (детальні, кілька вкладок)', 'Access Tracker (миттєве єдине вікно всього пайплайну: Input -> Computed -> Output)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після переходу з Cisco ISE на ClearPass комутатори Cisco Catalyst не приймають авторизацію IBNS 2.0',
          causes: [
            'Профіль ClearPass надіслав Aruba VSA замість атрибутів Cisco `Cisco-AVPair` (`ACS:CiscoSecure-Defined-ACL` або `ip:inacl`).'
          ],
          resolution: [
            'Створіть окремий Service або правило в ClearPass з умовою `NAD:Vendor EQUALS Cisco` та повертайте коректні профілі Cisco dACL / `Tunnel-Private-Group-ID`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У компанії стоять комутатори Cisco Catalyst 9300 і Wi-Fi Aruba AOS-10. Що ви порекомендуєте — Cisco ISE чи Aruba ClearPass і чому?',
          a: 'Aruba ClearPass. ClearPass працює з Cisco IOS-XE як із повноцінною платформою (віддаючи Cisco dACL, VLAN і CoA через стандартний IBNS 2.0), водночас нативно забезпечуючи Aruba User Roles, DUR та RadSec для AOS-10 — і додаючи TACACS+ без окремих платних модулів Device Admin. ISE може обслуговувати Aruba по стандартному RADIUS, але втрачає нативні DUR та ергономіку Access Tracker.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Мультивендорний дизайн NAC (ClearPass для AOS-CX та Catalyst 9300)',
        objectives: [
          'Налаштувати Service Selection Rules із розгалуженням між AOS-CX та Cisco Catalyst.',
          'Перевірити доставку DUR на AOS-CX і dACL на IOS-XE з одного кластера ClearPass.'
        ],
        steps: [
          'Додайте обидва комутатори в ClearPass Network Devices із коректними вендорними тегами (`Aruba` та `Cisco`).',
          'Налаштуйте гілки Enforcement Policy або окремі сервіси за `Connection:NAD-Vendor`.',
          'Перевірте результати видачі профілів у `Access Tracker` для обох пристроїв.'
        ]
      }
    },

    'aruba-central-vs-airwave-ops': {
      title: 'AirWave (VisualRF/AMON) проти HPE Aruba Networking Central (AIOps, Firmware Compliance & Live Troubleshooting)',
      overview: 'Операційна видимість інфраструктури Aruba залежить від вибору платформи керування. **AirWave** (з CAM-1 Lab 2 і 10) — класична локальна NMS для AOS-8/Instant/ProCurve на базі SNMP, AMON та теплових карт VisualRF. **HPE Aruba Networking Central** — сучасна SaaS-платформа 2026–2027 років (і варіант On-Prem/VPC) для AOS-10, комутаторів AOS-CX і шлюзів із потоковою телеметрією, AIOps, автоматичним контролем прошивок і живою віддаленою діагностикою.',
      keyConcepts: [
        {
          term: 'AMON проти потокової телеметрії (Streaming Telemetry)',
          detail: 'В AOS-8 контролери шлють бінарну телеметрію клієнтів/RF/AppRF у реальному часі по UDP 8211 (AMON) до AirWave і MCR, уникаючи повільного SNMP-опитування. В AOS-10/AOS-CX пристрої шлють потокові дані по gRPC/WebSocket поверх TLS TCP 443 напряму в Aruba Central.'
        },
        {
          term: 'VisualRF проти планів поверхів Aruba Central',
          detail: 'AirWave VisualRF будує 2D/3D RF-карти, тріангуляцію клієнтів і нелегальних AP. У Central інтерактивні плани поверхів із маршрутами клієнтів та AI-підказками вбудовані безпосередньо в топологію майданчика.'
        },
        {
          term: 'Aruba Central AIOps (AI Insights та Peer Benchmarks)',
          detail: 'Машинне навчання аналізує мільйони керованих пристроїв та автоматично виявляє першопричини інцидентів (наприклад, тайм-аути DHCP на VLAN 20 у філії B або перекіс PoE), порівнюючи показники з аналогічними корпоративними мережами.'
        },
        {
          term: 'Firmware Compliance та графіки автооновлення',
          detail: 'Central закріплює еталонні версії прошивок на рівні груп і типів обладнання (`AOS-10 AP`, `AOS-CX 6300`, `Gateway`), підтримує поетапні вікна обслуговування та інтегрується з безшовним VSX Live Upgrade.'
        },
        {
          term: 'Інструменти Live Troubleshooting у Central',
          detail: 'Дозволяють інженерам NOC запускати живий захоплення пакетів (`pcap` у браузері), відкривати Remote Console CLI до AP/комутаторів, запускати кабельний тест TDR і переглядати покрокову шкалу підключення клієнта (802.11 + RADIUS + DHCP + DNS) без VPN/SSH у кожен IDF.'
        }
      ],
      architectureDetails: [
        'Де AirWave ще актуальний у 2026–2027 роках: Суворо ізольовані (air-gapped) оборонні, державні або виробничі об’єкти на AOS-8 без доступу до хмари GreenLake — хоча для великих ізольованих кампусів існує також HPE Aruba Networking Central On-Premises.',
        'Режими конфігурації комутаторів у Central (UI Groups проти Template Groups): UI Groups дають зручні графічні форми, тоді як Template Groups забезпечують CLI-шаблони зі змінними CSV (`%hostname%`, `%vsx_peer_ip%`) для стандартизованих пар VSX (а New Central уніфікує ієрархічне керування обома підходами).',
        'Інтеграція з ITSM через Webhooks: Central надсилає події через Webhooks і REST API напряму в ServiceNow, PagerDuty, Slack або Microsoft Teams замість застарілих штормів SNMP-трапів.'
      ],
      cliTitles: [
        'Перевірка AMON на AirWave (AOS-8) та підключення Aruba Central на AOS-CX 10.15'
      ],
      comparisonTable: {
        title: 'Aruba AirWave проти HPE Aruba Networking Central (2026–2027)',
        headers: ['Можливість', 'Aruba AirWave (Локальна NMS)', 'HPE Aruba Networking Central (Хмара / On-Prem)'],
        rows: [
          ['Основні ОС', 'AOS-8 (MCR/MC), старі Instant (IAP), AOS-Switch, інші SNMP-пристрої', 'AOS-10 (AP і Gateways), комутатори AOS-CX, SD-Branch (та моніторинг AOS-8)'],
          ['Протокол телеметрії', 'SNMPv2c/v3 опитування + AMON (UDP 8211) + Syslog', 'Постійний TLS WebSocket + gRPC потокова телеметрія (TCP 443)'],
          ['Керування конфігурацією', 'Часткове (шаблони / IGC; здебільшого моніторинг)', 'Повне хмарне єдине джерело істини (UI Groups, Templates, Multi-Edit)'],
          ['RF-карти та нелегальні AP', 'VisualRF (зріла тріангуляція rogue AP)', 'Вбудований Floorplan Manager + AI RF-інсайти та Rogue/WIDS'],
          ['AIOps і аналітика аномалій', 'Порогові алерти й історичні графіки', 'Повний ML AI Insights (розбір DHCP/DNS/RADIUS, Client Health, бенчмарки)'],
          ['Керування прошивками', 'Ручні або планові push-оновлення', 'Групові політики Firmware Compliance + автоматичні вікна оновлень'],
          ['Жива діагностика', 'Історичні графіки та перехід на контролер', 'Live Client Waterfall, Remote Console, хмарний PCAP, кабельний тест TDR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор AOS-CX показує статус `Not Connected` в Aruba Central попри наявність інтернету',
          causes: [
            'Демон `aruba-central` прив’язано до неправильного VRF (`default` проти `mgmt`) або в цьому VRF не налаштований DNS.',
            'Розбіжність часу NTP (>5 хвилин) зриває валідацію TLS-сертифіката до Central.',
            'Серійний номер комутатора не має призначеної підписки Switch Foundation/Advanced у GreenLake.'
          ],
          resolution: [
            'Перевірте `show aruba-central`, щоб побачити `Connection Status`, `Central Location` та точну причину помилки.',
            'Налаштуйте `ip dns server-address` та `ntp server` у відповідному VRF і перевірте ліцензію в HPE GreenLake.'
          ]
        },
        {
          symptom: 'AirWave бачить контролери AOS-8 у статусі Up, але кількість клієнтів і карти VisualRF порожні (кейс CAM-1 Lab 2/10)',
          causes: [
            'На контролері не налаштовано `mgmt-server type amp` (AMON) або між контролером і AirWave заблоковано UDP 8211.',
            'SNMPv3 працює, але в AMP-профілі вимкнено прапорці `stats`, `mon` чи `rf`.'
          ],
          resolution: [
            'Перевірте `show mgmt-server` на MCR/MC, щоб у профілі AMP були активні `stats` і `location`.',
            'Дозвольте UDP 8211 між контролерами й AirWave та переконайтесь, що лічильники `show amon counters` зростають.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AMON (в AOS-8/AirWave) або потокові WebSocket/gRPC (у Central) набагато кращі за класичний SNMP-полінг для моніторингу Wi-Fi?',
          a: 'SNMP із 5-хвилинним інтервалом пропускає короткі 15-секундні збої роумінгу, сплески помилок автентифікації та завантаження каналу, а масове опитування великих таблиць клієнтів перевантажує CPU контролера. AMON (UDP 8211) і потокова телеметрія Central миттєво передають події в реальному часі.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Aruba Central AIOps допомагає Senior-інженеру за 2 хвилини розібратися зі скаргою "У будівлі 3 не працює Wi-Fi"?',
          a: 'Замість ручного SSH на 40 AP і ClearPass, Central AI Insights одразу показує проблемний етап підключення — наприклад, 802.11 асоціація та RADIUS на ClearPass проходять за 40 мс, а 68% відмов припадає на тайм-аути DHCP у VLAN 120 будівлі 3, миттєво локалізуючи вичерпаний пул DHCP або відсутній `ip helper-address`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Діагностика підключення клієнтів через Aruba Central Live Tools та AirWave AMON',
        objectives: [
          'Перевірити статус телеметрії `show aruba-central` на AOS-CX та AOS-10.',
          'Простежити збійного клієнта на таймлайні Association -> 802.1X/RADIUS -> DHCP -> DNS у Central.'
        ],
        steps: [
          'Перевірте `show aruba-central` на комутаторі AOS-CX і підтвердьте статус `Connected`.',
          'У Aruba Central відкрийте Clients, виберіть тестового клієнта й проаналізуйте шкалу Live Events та графіки SNR/MCS.',
          'Запустіть Live Packet Capture (PCAP) на радіоінтерфейсі AP або аплінку комутатора прямо з інтерфейсу Central.'
        ]
      }
    }
  }
};
