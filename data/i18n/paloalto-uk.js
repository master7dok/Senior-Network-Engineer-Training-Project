window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['palo-alto'] = {
  tagline: 'Архітектура SP3, App-ID/User-ID, SSL Decryption, NAT, Route-Based IPsec, HA та Strata Cloud Manager',
  versionFocus: 'PAN-OS 11.2 · PAN-OS 12.1 · Panorama · Strata Cloud Manager (2026–2027)',
  categories: {
    'panos-7day-bootcamp': {
      name: '7-денний інтенсивний буткемп PAN-OS',
      summary: 'Структурований 7-денний інтенсив (загалом 19 годин): від основ PAN-OS і політик безпеки до NAT, VPN, HA, Panorama/SCM та повної підготовки до співбесіди англійською.'
    },
    'panos-security-architecture': {
      name: 'Глибока архітектура безпеки та дешифрування',
      summary: 'Потік обробки пакетів SP3 Single-Pass Parallel Processing, порядок оцінки pre-NAT/post-NAT, конвеєри App-ID/User-ID/Content-ID та інженерія SSL/TLS Decryption.'
    },
    'panos-networking-ha': {
      name: 'Маршрутизація, NAT, VPN та висока доступність (HA)',
      summary: 'Корпоративна маршрутизація на Virtual Routers, BGP/OSPF/BFD, запобігання асиметричній маршрутизації, складні топології NAT, Route-Based IPsec/GlobalProtect та Active/Passive проти Active/Active HA.'
    },
    'panos-troubleshooting-interview': {
      name: 'Діагностика несправностей та підготовка до Senior-співбесіди',
      summary: 'Бойова діагностика dataplane (`test`, `show session`, `debug dataplane packet-diag`) та розгорнуті відповіді на 9+ ключових запитань Senior PAN-OS співбесіди.'
    }
  },
  subcategories: {
    'bootcamp-days-1-2': {
      name: 'Дні 1–2: Основи та політики безпеки',
      summary: 'Базові принципи Management Plane і Dataplane, Security Zones, Virtual Routers, commit, App-ID та Security Profiles.'
    },
    'bootcamp-days-3-5': {
      name: 'Дні 3–5: NAT, VPN та High Availability',
      summary: 'Source/Destination/U-Turn NAT, Route-Based IPsec VPN і GlobalProtect, а також відмовостійкість Active/Passive HA.'
    },
    'bootcamp-days-6-7': {
      name: 'Дні 6–7: Централізоване керування та фінальна співбесіда',
      summary: 'Panorama Device Groups/Templates, міграція на Strata Cloud Manager (SCM), логи/pcap dataplane та повноцінний тренувальний іспит.'
    },
    'sp3-packet-flow-appid': {
      name: 'Потік пакетів SP3, App-ID, User-ID та Content-ID',
      summary: 'Внутрішній конвеєр dataplane, послідовність перевірки Zone/NAT/Policy та динамічні рушії ідентифікації Layer 7.'
    },
    'ssl-tls-decryption': {
      name: 'Інженерія SSL/TLS Decryption',
      summary: 'Forward Proxy, Inbound Inspection, архітектура сертифікатів PKI, робота з TLS 1.3/Post-Quantum, винятки та діагностика зламаних застосунків.'
    },
    'vr-routing-asymmetry': {
      name: 'Virtual Routers, динамічна маршрутизація та асиметрія',
      summary: 'Налаштування BGP/OSPF/BFD, ECMP Symmetric Return, Policy-Based Forwarding та усунення дропів через асиметричний трафік.'
    },
    'advanced-nat-vpn-ha': {
      name: 'Складний NAT, IPsec/GlobalProtect та Active/Active HA',
      summary: 'Bidirectional/U-Turn NAT, Route-Based IPsec і GlobalProtect HIP, а також Active/Passive проти Active/Active HA і захист від Split-Brain.'
    },
    'cli-diagnostics-interview-qa': {
      name: 'Плейбук CLI-діагностики та майстер-клас до співбесіди',
      summary: 'Досконале володіння ключовими CLI-командами діагностики та впевнене проходження реальних технічних співбесід.'
    }
  },
  topics: {
    'day1-panos-fundamentals': {
      title: 'День 1: Основи PAN-OS (2 год)',
      overview: 'Опануйте фундаментальні компоненти NGFW Palo Alto Networks: розділення Management Plane (Control Plane) і Dataplane, налаштування інтерфейсу Management (MGT), створення інтерфейсів Layer 3, Security Zones і Virtual Routers, а також роботу з Candidate і Running конфігураціями через безпечний commit і резервне копіювання.',
      keyConcepts: [
        { term: 'Management Plane проти Dataplane', detail: 'Виділений CPU керування обслуговує Web UI, CLI, логування та динамічні оновлення; окремі процесори Dataplane (DP) відповідають за форвардинг пакетів, App-ID, Content-ID і шифрування.' },
        { term: 'Candidate та Running конфігурації', detail: 'Зміни в GUI/CLI оновлюють лише Candidate Configuration в оперативній пам’яті, доки явний `commit` не провалідує та не застосує їх у Running Configuration.' },
        { term: 'Security Zones', detail: 'Логічні межі, що об’єднують інтерфейси (Layer 3, Layer 2, Virtual Wire, Tap, Tunnel). Політики безпеки жорстко контролюють трафік між зонами (interzone) або всередині зони (intrazone).' },
        { term: 'Virtual Router (VR) / Logical Router', detail: 'Забезпечує незалежні таблиці маршрутизації (static, OSPF, BGP) для кожного тенанта або VRF. У PAN-OS 11+ також з’явився рушій Advanced Routing Engine (ARE) Logical Routers.' },
        { term: 'Аудит і резервне копіювання конфігурації', detail: 'Зберігайте іменовані знімки (`save config to <name>.xml`), експортуйте Device State (включає приватні ключі/сертифікати + конфіг) та порівнюйте ревізії через `show config diff`.' }
      ],
      architectureDetails: [
        'Порт MGT перебуває у власній ізольованій таблиці маршрутизації керування (окремій від dataplane Virtual Routers) і використовує Service Routes, коли сервіси керування (DNS, NTP, LDAP, Panorama, WildFire) мають виходити через dataplane-інтерфейс замість MGT.',
        'У межах однієї Security Zone не можна змішувати різні типи інтерфейсів — кожен інтерфейс, прив’язаний до зони, повинен мати однаковий тип (наприклад, усі Layer 3 або всі Virtual Wire).',
        'Операція commit у PAN-OS виконує перевірку схеми, видає попередження про перекриття політик і компілює правила в таблиці пошуку dataplane; `commit validate` перевіряє синтаксис і логіку без активації змін.',
        'У лабораторних VM-Series (ESXi/KVM/EVE-NG) переконайтеся, що CPU підтримує AES-NI, виділено щонайменше 2–4 vCPU і 6.5–9 GB RAM для PAN-OS 11.x, а promiscuous mode / MAC spoofing увімкнено лише там, де це потрібно для HA чи VWire.'
      ],
      cliTitles: [
        'Початкове налаштування Management, Security Zones, Layer 3 інтерфейсів і Virtual Router',
        'Резервне копіювання конфігурації, diff та операційна перевірка'
      ],
      troubleshooting: [
        {
          symptom: 'Міжмережевий екран не може звернутися до DNS, NTP або серверів оновлень Palo Alto після початкового розгортання.',
          causes: [
            'На інтерфейсі MGT не вказано шлюз за замовчуванням або DNS-сервер.',
            'Порт MGT не має виходу в Інтернет, а Service Routes не перенаправлені на dataplane-інтерфейс.'
          ],
          resolution: [
            'Перевірте `show system info` та виконайте ping з MGT: `ping source 10.250.1.10 host 8.8.8.8`.',
            'Якщо трафік керування має йти через dataplane, налаштуйте `Device > Setup > Services > Service Route Configuration`.'
          ]
        },
        {
          symptom: 'Трафік не проходить між двома інтерфейсами Layer 3 навіть за наявності правила Allow All.',
          causes: [
            'Інтерфейси додано до Security Zones, але забуто додати до Virtual Router.',
            'У Interface Management Profile не дозволено ping/відгук або фізичні лінки у стані `down`.'
          ],
          resolution: [
            'Виконайте `show interface all` і `show routing fib`, щоб переконатися, що обидва інтерфейси належать одному VR і маршрути присутні.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть розділення між Management Plane і Dataplane у PAN-OS та чому це критично під час збою або DDoS.',
          a: 'Management Plane працює на виділеному домені CPU/пам’яті й відповідає за SSH/HTTPS GUI, зв’язок із Panorama/SCM, логування та динамічні оновлення. Dataplane використовує окремі процесори/FPGA для форвардингу пакетів, пошуку сесій, App-ID та Threat-інспекції. Під час піку CPU в dataplane або DDoS-атаки адміністратори все одно можуть підключитися через MGT по SSH/GUI, переглянути логи, застосувати захисні правила або виконати перемикання HA без блокування інтерфейсу керування.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між збереженням іменованого знімка конфігурації та експортом Device State?',
          a: 'Збереження чи експорт `running-config.xml` вивантажує лише XML-конфігурацію. Експорт `Device State` об’єднує XML-конфіг із критичним локальним станом: сертифікатами Panorama/SCM, приватними ключами GlobalProtect/Decryption та секретами, зашифрованими Master Key — це обов’язково для відновлення на замінному обладнанні (RMA).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна 1: Базова ініціалізація PAN-OS VM-Series',
        objectives: [
          'Налаштувати MGT IP, DNS, NTP та пароль адміністратора.',
          'Створити зони TRUST і UNTRUST, призначити ethernet1/1 та ethernet1/2, прив’язати до VR-MAIN і зберегти знімок конфігу.'
        ],
        steps: [
          'Розгорніть оціночний образ VM-Series і задайте статичну IP-адресу MGT через CLI (`set deviceconfig system ...`).',
          'Увійдіть у Web UI, налаштуйте `ethernet1/1` (TRUST) і `ethernet1/2` (UNTRUST) як Layer 3 інтерфейси з Interface Management Profile, що дозволяє Ping.',
          'Додайте обидва інтерфейси до `VR-MAIN` і пропишіть статичний маршрут за замовчуванням на зовнішній шлюз.',
          'Виконайте `commit` та експортуйте як `running-config.xml`, так і `Device State`.'
        ]
      }
    },
    'day2-security-policies': {
      title: 'День 2: Політики безпеки та профілі (3 год)',
      overview: 'Побудуйте політики безпеки за принципом найменших привілеїв на основі зон із використанням Address/Service об’єктів, App-ID (`application-default`), Security Profile Groups (Antivirus, Anti-Spyware, Vulnerability Protection, URL Filtering, WildFire) і структурованого логування трафіку.',
      keyConcepts: [
        { term: 'Оцінка зверху вниз до першого збігу', detail: 'Правила безпеки перевіряються послідовно зверху вниз; перше правило, що збіглося, виконує свою дію (Allow, Deny, Drop, Reset) і зупиняє подальший пошук.' },
        { term: 'Правила Interzone та Intrazone за замовчуванням', detail: '`intrazone-default` за замовчуванням дозволяє трафік усередині однієї зони; `interzone-default` забороняє трафік між різними зонами. В обох логування вимкнене за замовчуванням — завжди перевизначайте для логування відмов.' },
        { term: 'Сервіс Application-Default', detail: 'Гарантує, що розпізнаний App-ID дозволений лише на його стандартних портах IANA/вендора (наприклад, `ssl` на TCP/443), блокуючи спроби обходу через нестандартні порти.' },
        { term: 'Security Profile Group', detail: 'Об’єднує AV, Anti-Spyware (DNS Sinkholing), Vulnerability Protection, URL Filtering, File Blocking та WildFire Analysis для уніфікованого застосування до правил Allow.' },
        { term: 'Теги та групування правил', detail: 'Кольорові теги політик візуально структурують правила для вхідного, вихідного, DMZ та інфраструктурного трафіку, спрощуючи аудит і супровід.' }
      ],
      architectureDetails: [
        'Під час початкового 3-стороннього рукостискання TCP PAN-OS ще не може перевірити навантаження Layer 7, тому оцінює Security Policy за 5-tuple (Зони, IP, Порт), припускаючи будь-який потенційний App-ID на цьому порту.',
        'Щойно надходять байти Layer 7, App-ID визначає реальний застосунок (наприклад, `web-browsing` -> `slack-base`) і повторно перевіряє таблицю політик безпеки. Якщо фінальний App-ID або сервіс порушує `application-default` чи підпадає під нижче правило Deny, сесію негайно розривається.',
        'Вмикайте `Log at Session End` (не `Log at Session Start` у звичайному продакшені, окрім аудиту довготривалих скидів), щоб удвічі зменшити обсяг логів і водночас фіксувати байти, тривалість і фінальний App-ID.'
      ],
      cliTitles: [
        'Address Objects, Security Profile Group та правило політики App-ID'
      ],
      troubleshooting: [
        {
          symptom: 'Трафік потрапляє під правило Allow під час рукостискання, але через кілька пакетів скидається (`aged-out` або `policy-deny`).',
          causes: [
            'Правило дозволяє `web-browsing` або `ssl`, але App-ID посеред сесії перемикається на під-застосунок (наприклад, `youtube-base`, `ms-teams`), не вказаний у правилі.',
            'Сервіс встановлено в `application-default`, а застосунок працює на нестандартному порту (наприклад, SSL на TCP/8443).'
          ],
          resolution: [
            'Перегляньте Traffic Logs (`Monitor > Logs > Traffic`), звернувши увагу на стовпці `Application` та `Session End Reason`.',
            'Додайте уточнений App-ID або створіть кастомний об’єкт Service (`tcp/8443`), якщо нестандартний порт є легітимним.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Security Policies PAN-OS слід обирати `application-default` замість `any` у полі Service?',
          a: 'Значення `any` у Service дозволяє застосунку (наприклад, `ssh` чи `ssl`) працювати на будь-якому TCP/UDP порту, що дає зловмисникам або тіньовому ІТ змогу обходити портові обмеження (наприклад, SSH поверх TCP/443). `application-default` одночасно забезпечує перевірку Layer 7 App-ID і сувору прив’язку до стандартних портів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між діями `Deny`, `Drop` та `Reset` у політиках безпеки PAN-OS?',
          a: '`Deny` застосовує стандартний для застосунку спосіб блокування (наприклад, TCP RST для вебтрафіку, тихий дроп для інших); `Drop` мовчки відкидає пакети без повідомлення відправника (оптимально проти зовнішнього сканування); `Reset Client/Server/Both` надсилає явні TCP RST, щоб внутрішні застосунки миттєво завершували спробу замість очікування таймауту.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна 2: Вихідна політика найменших привілеїв з App-ID',
        objectives: [
          'Створити Address Objects, Security Profile Group, вихідне правило App-ID та перевірити Traffic Logs.'
        ],
        steps: [
          'Створіть Address Object `CORP-NET` (`192.168.10.0/24`).',
          'Клонуйте типові профілі безпеки в групу `CORP-STRICT-GROUP` (AV, Anti-Spyware, Vulnerability, URL Filtering).',
          'Налаштуйте правило `ALLOW-OUTBOUND-WEB`, що дозволяє `dns`, `web-browsing`, `ssl`, `ping` з `application-default` і `Log at Session End`.',
          'Перевизначте `interzone-default` для логування відмов, протестуйте дозволені й заблоковані потоки та перевірте `test security-policy-match`.'
        ]
      }
    },
    'day3-nat-bootcamp': {
      title: 'День 3: Архітектура та діагностика NAT (3 год)',
      overview: 'Реалізуйте Source NAT (Dynamic IP and Port / DIPP), Static 1:1 Bidirectional NAT, Destination NAT для публікації серверів DMZ та U-Turn NAT для внутрішніх клієнтів, що звертаються до локальних серверів через публічний FQDN.',
      keyConcepts: [
        { term: 'Dynamic IP and Port (DIPP)', detail: 'Трансляція PAT «багато-до-одного» або «багато-до-декількох», що транслює тисячі внутрішніх сесій на одну зовнішню IP-адресу чи пул за рахунок ефемерних портів джерела.' },
        { term: 'Destination NAT (DNAT)', detail: 'Транслює публічну адресу/порт призначення у внутрішню IP сервера DMZ. Вимагає окремої Security Policy з pre-NAT IP і post-NAT Destination Zone.' },
        { term: 'U-Turn NAT', detail: 'Вирішує проблему hairpinning, коли клієнт із зони TRUST отримує публічний VIP для внутрішнього DMZ-сервера — вимагає одночасно DNAT (VIP -> DMZ IP) і SNAT (Client -> IP брандмауера), щоб зворотний трафік не пішов в обхід.' },
        { term: 'NAT Oversubscription', detail: 'PAN-OS підтримує налаштовуваний коефіцієнт перепідписки DIPP (`1x`, `2x`, `4x`, `8x`), повторно використовуючи порти джерела для різних пар IP/порту призначення на навантажених шлюзах.' }
      ],
      architectureDetails: [
        'PAN-OS оцінює правила NAT Policy перед правилами Security Policy на етапі slow-path ініціалізації сесії, використовуючи початкові (pre-NAT) зони та IP для пошуку правила NAT, а потім визначає post-NAT зону призначення через повторний route lookup.',
        'У Security Policies ЗАВЖДИ вказуються **pre-NAT Source IP**, **pre-NAT Destination IP**, **pre-NAT Source Zone** та **post-NAT Destination Zone**.',
        'Для Static/Destination NAT адрес, що не збігаються з фізичною IP інтерфейсу, PAN-OS автоматично відповідає на ARP (Proxy ARP) лише тоді, коли трансльована публічна IP належить підмережі вихідного інтерфейсу (або через static ARP / loopback).'
      ],
      cliTitles: [
        'Вихідний DIPP SNAT, вхідний DNAT та U-Turn NAT'
      ],
      troubleshooting: [
        {
          symptom: 'Вхідне правило Destination NAT спрацьовує, але трафік блокується політикою безпеки.',
          causes: [
            'У Security Policy вказано post-NAT приватну IP DMZ-сервера замість pre-NAT публічного VIP.',
            'У Security Policy зазначено Destination Zone `UNTRUST` замість post-NAT зони (`DMZ`).'
          ],
          resolution: [
            'Оновіть Security Policy: `Source Zone: UNTRUST`, `Destination Zone: DMZ`, `Destination Address: <Pre-NAT Public VIP>`.',
            'Перевірте через `test nat-policy-match` і `test security-policy-match`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Налаштовуючи Destination NAT з Untrust на сервер у DMZ, які саме IP і Zone потрібно вказати в Security Policy?',
          a: 'Необхідно вказати **pre-NAT IP призначення** (публічний VIP) та **post-NAT зону призначення** (зону DMZ, де розташований приватний сервер). PAN-OS спочатку перевіряє NAT Policy, щоб через пошук маршруту визначити цільову зону, але оцінює Security Policy за вихідними IP-заголовками пакета ще до переписування адреси на виході.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна 3: Налаштування DIPP SNAT, вхідного DNAT і U-Turn NAT',
        objectives: ['Перевірити логіку pre-NAT IP / post-NAT zone за допомогою CLI-команд `test`.'],
        steps: [
          'Додайте `ethernet1/3` у зону `DMZ` (`172.16.10.1/24`) з тестовим вебсервером `172.16.10.20`.',
          'Налаштуйте вихідний DIPP SNAT, вхідний DNAT та відповідну Security Policy (`UNTRUST -> DMZ`, призначення `203.0.113.20`).',
          'Виконайте `test nat-policy-match` і `test security-policy-match`, а також перевірте трансляцію живої сесії через `show session all filter destination 203.0.113.20`.'
        ]
      }
    },
    'day4-vpn-bootcamp': {
      title: 'День 4: IPsec Site-to-Site та GlobalProtect VPN (3 год)',
      overview: 'Побудуйте Route-Based IPsec Site-to-Site VPN із використанням IKE Phase 1 (IKEv2), профілів шифрування IPsec Phase 2, логічних інтерфейсів `tunnel`, Proxy IDs проти динамічної маршрутизації та основ віддаленого доступу GlobalProtect.',
      keyConcepts: [
        { term: 'Route-Based VPN (`tunnel.X`)', detail: 'PAN-OS підтримує виключно Route-Based IPsec VPN через логічні інтерфейси `tunnel`, прив’язані до Virtual Router і Security Zone, що дає змогу запускати статичні маршрути, OSPF або BGP поверх тунелю.' },
        { term: 'IKE Phase 1 (IKE Crypto & Gateway)', detail: 'Встановлює захищений канал керування (переважно IKEv2: AES-256-GCM або AES-256-CBC + SHA256/SHA384 + DH Group 19/20/14) та автентифікує вузли за PSK чи сертифікатами.' },
        { term: 'IPsec Phase 2 (IPsec Crypto & Proxy IDs)', detail: 'Узгоджує дочірні SA для шифрування даних (`esp-aes-256-gcm` / `sha256` + PFS). Proxy IDs за замовчуванням дорівнюють `0.0.0.0/0` для Palo-to-Palo/Cisco VTI або задаються явно для Policy-Based партнерів.' },
        { term: 'GlobalProtect Portal & Gateway', detail: 'Portal розповсюджує конфігурацію клієнта, список шлюзів і кореневі CA; Gateway термінує тунель SSL/IPsec віддаленого доступу, перевіряє політики HIP (Host Information Profile) та видає IP-адреси з пулу.' }
      ],
      architectureDetails: [
        'Завжди виділяйте для інтерфейсу `tunnel.X` окрему Security Zone (наприклад, `VPN-S2S`) замість `TRUST` або `UNTRUST`, щоб гранулярно контролювати й логувати тунельований трафік.',
        'Якщо хоча б один вузол перебуває за NAT, увімкніть NAT-Traversal (NAT-T, UDP/4500) на IKE Gateway; інакше протокол ESP (IP 50) зламається на PAT-маршрутизаторі.',
        'GlobalProtect спершу намагається підняти IPsec (UDP/4501) для максимальної продуктивності й автоматично перемикається на TLS/SSL (TCP/443), якщо мережеві екрани готелів/аеропортів блокують UDP.'
      ],
      cliTitles: [
        'IKEv2 Route-Based IPsec Site-to-Site VPN та CLI-діагностика'
      ],
      troubleshooting: [
        {
          symptom: 'IKE Phase 1 піднімається (`show vpn ike-sa` активний), але Phase 2 не встановлюється (`no ipsec-sa`).',
          causes: [
            'Невідповідність Proxy ID при з’єднанні з Policy-Based міжмережевим екраном (Cisco ASA / Fortinet Policy VPN).',
            'Розбіжність групи PFS (Perfect Forward Secrecy), часу життя або криптопрофілю IPsec.'
          ],
          resolution: [
            'Перегляньте `less mp-log ikemgr.log` або System Logs (`subtype eq vpn`) на наявність помилок `NO_PROPOSAL_CHOSEN` чи `TS_UNACCEPTABLE`.',
            'Явно пропишіть Proxy IDs відповідно до encryption domain віддаленого пристрою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як PAN-OS працює з Policy-Based IPsec партнером, якщо сам PAN-OS підтримує лише Route-Based VPN?',
          a: 'Ви налаштовуєте стандартний Route-Based інтерфейс `tunnel.X` та маршрути, а всередині конфігурації IPsec Tunnel явно додаєте **Proxy IDs** (локальна підмережа та віддалена підмережа). PAN-OS узгодить окремі Phase 2 Child SA для кожного Proxy ID, задовольняючи Policy-Based партнера й водночас маршрутизуючи трафік через Virtual Router.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна 4: Підняття IKEv2 Site-to-Site тунелю та перевірка SA',
        objectives: ['Встановити IKEv2 Phase 1 і Phase 2 SA між двома PAN-OS та передати статичний/BGP трафік.'],
        steps: [
          'Створіть `tunnel.10` у зоні `VPN-S2S` і прив’яжіть до `VR-MAIN`.',
          'Налаштуйте IKEv2 Crypto Profile, IKE Gateway, IPsec Crypto Profile та IPsec Tunnel з увімкненим Tunnel Monitor.',
          'Додайте політику безпеки `TRUST <-> VPN-S2S`, перевірте ping через тунель і статус у `show vpn flow name TUN-BRANCH1`.'
        ]
      }
    },
    'day5-ha-bootcamp': {
      title: 'День 5: High Availability (Active/Passive) (3 год)',
      overview: 'Розгорніть та перевірте відмовостійкий кластер Active/Passive High Availability: канал керування і синхронізації HA1, канал синхронізації сесій і IPsec SA HA2, Link/Path Monitoring, коректне налаштування Preemption та тестування перемикання під навантаженням.',
      keyConcepts: [
        { term: 'HA1 (Control Link)', detail: 'Інтерфейс Layer 3 для обміну heartbeat, hello-пакетами, синхронізації конфігурації та службових повідомлень стану HA (TCP/28769 і 28260). Завжди додавайте резервний HA1 Backup (часто через MGT).' },
        { term: 'HA2 (Data Link)', detail: 'Канал Layer 2 (EtherType `0x7261`) або IP/UDP, що синхронізує таблицю активних сесій, таблиці маршрутизації/ARP/MAC та IPsec Security Associations (SAs) з Active на Passive.' },
        { term: 'Синхронізація сесій', detail: 'Зберігає живі TCP/UDP потоки під час failover без обриву користувацьких сесій; Passive-вузол утримує дзеркальний стан у власному dataplane.' },
        { term: 'Link та Path Monitoring', detail: 'Ініціює детерміноване перемикання, якщо падають критичні dataplane-порти (Link Monitoring) або зникає доступність шлюзу/next-hop по ICMP (Path Monitoring).' },
        { term: 'Гігієна Preemption', detail: 'Тримайте `Preemptive` **вимкненим** у продакшені, щоб нестабільний або флапаючий пристрій не перехоплював назад роль Active циклічно до усунення першопричини.' }
      ],
      architectureDetails: [
        'Обидва вузли HA ПОВИННІ мати ідентичну модель апаратного/VM пристрою, однакову версію PAN-OS (major/minor/maintenance), ідентичні версії динамічних баз Threat/App-ID та активні ліцензії.',
        'Під час failover новий Active-вузол миттєво розсилає Gratuitous ARP (GARP) зі спільними віртуальними MAC-адресами (`00:1b:17:00:xx:yy`), щоб комутатори доступу/ядра оновили таблиці MAC за долі секунди.',
        'Завжди вмикайте `HA2 State Synchronization` і `HA2 Keepalive` (`log-only` або `split-datapath` залежно від дизайну), щоб непомітний обрив кабелю HA2 не залишив Passive-вузол із застарілою таблицею сесій.'
      ],
      cliTitles: [
        'Налаштування Active/Passive HA та тестування Failover'
      ],
      troubleshooting: [
        {
          symptom: 'Вузли HA перебувають у стані `Non-functional` або `Config Sync: Out of Sync`.',
          causes: [
            'Різні версії ПЗ PAN-OS або баз Threat/App-ID між вузлами.',
            'Відсутній резервний HA1-backup або розбіжність часу NTP спричиняє збій перевірки сертифіката HA1.'
          ],
          resolution: [
            'Перевірте точну причину в `show high-availability all`.',
            'Після вирівнювання версій запустіть `request high-availability sync-to-remote running-config` на Active-вузлі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери в продакшені вимикають Preemption у парах Active/Passive HA на PAN-OS?',
          a: 'Якщо Preemption увімкнено, перезавантажений або нестабільний основний брандмауер одразу після підняття забере роль Active назад — що може викликати повторну перерву сервісу або нескінченний цикл перемикань, якщо фізична проблема (наприклад, дефектний оптичний трансивер) досі існує. Вимкнений Preemption гарантує єдиний стабільний failover і контрольоване повернення в сервісне вікно.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна 5: Налаштування A/P HA та перевірка безшовного перемикання сесій',
        objectives: ['Підтвердити синхронізацію HA1/HA2, дзеркалювання активних сесій та failover без розриву SSH/ping.'],
        steps: [
          'Об’єднайте FW-01 (priority 100) і FW-02 (priority 200) у Active/Passive HA з HA1, HA1-backup та HA2.',
          'Запустіть безперервну SSH-сесію й ping через кластер; переконайтеся, що сесія віддзеркалена на Passive (`show session all`).',
          'Виконайте `request high-availability state suspend` на FW-01 і підтвердьте перемикання через GARP без втрати SSH-з’єднання.'
        ]
      }
    },
    'day6-panorama-scm': {
      title: 'День 6: Panorama та Strata Cloud Manager (2 год)',
      overview: 'Масштабуйте керування десятками чи тисячами NGFW за допомогою Panorama (Device Groups, Templates, Template Stacks, змінні) та розберіть сучасний перехід 2026–2027 років на **Strata Cloud Manager (SCM)** для єдиного керування NGFW і Prisma SASE.',
      keyConcepts: [
        { term: 'Device Groups (Політики та об’єкти)', detail: 'Ієрархічні контейнери для `Pre-Rules`, `Post-Rules`, об’єктів і Security Profiles. Дочірні DG успадковують конфіг від батьківських (`Shared` -> `Region` -> `Site`).' },
        { term: 'Templates та Template Stacks', detail: 'Керують вкладками `Network` і `Device` (інтерфейси, зони, VR, HA, syslog). Stacks об’єднують кілька шаблонів із суворим пріоритетом зверху вниз; змінні (`$wan-ip`) параметризують значення під кожен вузол.' },
        { term: 'Порядок оцінки політик (Panorama)', detail: '1. Panorama Pre-Rules (зверху вниз) -> 2. Локальні правила брандмауера -> 3. Panorama Post-Rules -> 4. Правила за замовчуванням (`intrazone-default` / `interzone-default`).' },
        { term: 'Strata Cloud Manager (SCM)', detail: 'Хмарна AI-платформа єдиного керування, що доповнює чи замінює Panorama для апаратних/VM NGFW (PAN-OS 11.2/12.1) та Prisma Access SASE, забезпечуючи AIOps-моніторинг і Best Practice Assessment (BPA).' }
      ],
      architectureDetails: [
        'Panorama вимагає двоетапного застосування змін: `Commit to Panorama` зберігає зміни в базі самої Panorama, а `Push to Devices` (`Commit and Push`) компілює та надсилає пакети конфігурацій на керовані брандмауери.',
        'У Template Stacks **найвищий** у списку шаблон перемагає, якщо два шаблони задають однаковий параметр (наприклад, NTP чи MTU). Локальні перевизначення на брандмауері мають пріоритет над шаблоном (позначаються зеленою/помаранчевою шестернею).',
        'Починаючи з PAN-OS 11.2.8+ і 12.1.2+, телеметрія пристроїв для Strata Cloud Manager увімкнена за замовчуванням на нових брандмауерах, відкриваючи прогнозну аналітику місткості, автоматичні групи оновлень ПЗ/контенту та єдиний контроль політик SASE/NGFW.'
      ],
      cliTitles: [
        'Перевірка зв’язку з Panorama / SCM та статусу push на брандмауері'
      ],
      comparisonTable: {
        title: 'Panorama проти Strata Cloud Manager (SCM) — Експлуатація 2026/2027',
        headers: ['Критерій', 'Panorama (On-Prem / VM)', 'Strata Cloud Manager (SCM SaaS)'],
        rows: [
          ['Модель розгортання', 'Виділений аплаєнс/VM на стороні клієнта (HA + Log Collectors)', 'Хмарний SaaS-сервіс на базі інфраструктури Palo Alto Networks'],
          ['Керовані пристрої', 'Апаратні PA-Series, VM-Series, CN-Series', 'Єдиний парк NGFW (PAN-OS 11.2/12.1) + Prisma Access / SD-WAN'],
          ['Ієрархія політик', 'Shared -> Parent DG -> Child DG (Pre/Post Rules)', 'Ієрархія папок (Folders) і Snippets з уніфікованими правилами SASE/NGFW'],
          ['Телеметрія та AIOps', 'Потребує окремої інтеграції Telemetry/AIOps', 'Вбудовані AIOps, Command Center, ADEM і безперервний BPA'],
          ['Ізольовані (Air-Gapped) мережі', 'Повна підтримка закритих/автономних мереж', 'Потребує вихідного доступу до хмарного тенанта SCM']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Брандмауер показує `Connected: No` до Panorama або завершується помилкою push конфігурації.',
          causes: [
            'Протермінований сертифікат пристрою Panorama або невідповідність ключа автентифікації.',
            'У Template Stack є конфлікт імен VR/Zone, що посилаються на неіснуючі локальні інтерфейси.'
          ],
          resolution: [
            'Перевірте `show panorama-status` і `less mp-log ms.log`.',
            'Переконайтеся, що MGT або Service Route пропускають TCP/3978 (Panorama) і TCP/28443 (Telemetry/SCM).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Який точний порядок оцінки Pre-Rules, локальних правил та Post-Rules у зв’язці з Panorama?',
          a: 'Брандмауер перевіряє правила суворо зверху вниз у такій послідовності: 1) **Pre-Rules** (Shared -> Parent DG -> Child DG), 2) **Локальні** правила на самому NGFW, 3) **Post-Rules** (Child DG -> Parent DG -> Shared), 4) **Default** правила (`intrazone-default` / `interzone-default`). Глобальні блокування розміщують у Pre-Rules; спільні фінальні правила заборони/логування — у Post-Rules.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна 6: Template Stack та успадкування політик Device Group',
        objectives: ['Побудувати модульний Template Stack зі змінними та перевірити успадкування Pre/Post правил.'],
        steps: [
          'Створіть базовий шаблон (DNS/NTP/Syslog) і регіональний шаблон (Zone/VR) та об’єднайте їх у Template Stack.',
          'Створіть батьківську групу `CORP-GLOBAL` із `Pre-Rule` для блокування відомих загроз і дочірню `BRANCH-NYC` із локальними правилами доступу.',
          'Виконайте Commit на Panorama, Push на брандмауер і перевірте підсумковий порядок через `show config merged`.'
        ]
      }
    },
    'day7-troubleshooting-mock-interview': {
      title: 'День 7: Діагностика та Mock-співбесіда англійською (3 год)',
      overview: 'Синтезуйте знання Днів 1–6 у фінальній сесії з діагностики та тренувальній співбесіді англійською: Traffic/System/Threat логи, Session Browser, 4-етапні Packet Captures (Receive/Firewall/Transmit/Drop), глобальні лічильники dataplane та структуровані відповіді біля дошки.',
      keyConcepts: [
        { term: '4-етапний Packet Capture', detail: 'Dataplane PAN-OS захоплює пакети на чотирьох етапах: `receive` (вхід із лінії до обробки), `firewall` (після пошуку сесії/політик), `transmit` (вихід у лінію) та `drop` (точний відкинутий пакет).' },
        { term: 'Глобальні лічильники Dataplane', detail: '`show counter global filter packet-filter yes delta yes` ізолює апаратні/програмні дропи (наприклад, `flow_policy_deny`, `flow_tcp_non_syn_drop`, `flow_nat_no_nat_ip`) суворо для відфільтрованого тестового трафіку.' },
        { term: 'Session Browser та `show session`', detail: 'Показує потоки c2s (клієнт->сервер) і s2c (сервер->клієнт), NAT-трансляції, спрацьовані правила Security/NAT, стан App-ID та прапорець offload.' },
        { term: 'Симуляція політик (`test` CLI)', detail: '`test security-policy-match`, `test nat-policy-match` та `test routing fib-lookup` миттєво перевіряють логіку без генерації реального трафіку.' }
      ],
      architectureDetails: [
        'Завжди застосовуйте вузький 5-tuple фільтр (`debug dataplane packet-diag set filter`) і вимикайте захоплення одразу після тесту, щоб не навантажувати CPU dataplane на продуктивних шасі.',
        'Коли пакет фіксується на етапах `receive` і `drop` (але не на `transmit`), поєднання дампа з лічильниками `delta yes` точно вкаже модуль, який відкинув кадр.',
        'Для англомовних співбесід рівня Senior структуруйте відповіді за моделлю **CARL** (Context -> Architecture Mechanism -> Risk/Edge-Case -> Live CLI Verification Command).'
      ],
      cliTitles: [
        'Повний цикл 4-етапного Packet Capture та аналізу глобальних лічильників дропів'
      ],
      troubleshooting: [
        {
          symptom: 'Трафік з’являється на етапі `receive`, фіксує `tcp_drop_packet` або `flow_tcp_non_syn_drop` і не доходить до `transmit`.',
          causes: [
            'Асиметрична маршрутизація: початковий SYN пішов через інший шлюз/екран, а SYN-ACK чи PSH/ACK прийшов на цей екран без відкритої сесії.',
            'Хешування ECMP на комутаторах/маршрутизаторах розділило прямий і зворотний потоки між двома незалежними брандмауерами.'
          ],
          resolution: [
            'Усуньте асиметрію на рівні L3/ECMP-топології (або використовуйте Active/Active HA чи симетрію BGP MED/AS-prepend).',
            'Підтвердьте діагноз командами `show session all filter source <ip>` та `show counter global filter packet-filter yes delta yes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть вашу точну послідовність діагностики, коли користувач повідомляє про недоступність внутрішнього HTTPS-сервера за брандмауером Palo Alto.',
          a: 'Спершу перевіряю очікування щодо маршрутизації й політик без впливу на живий трафік через `test routing fib-lookup`, `test nat-policy-match` і `test security-policy-match`. По-друге, шукаю запис у Traffic Logs (`Monitor > Logs > Traffic`) або через `show session all filter destination <server-ip>`, щоб побачити, чи створилася сесія, яке правило спрацювало і який `session-end-reason` (`policy-deny`, `tcp-rst-from-server`, `aged-out`). По-третє, якщо логу немає, вмикаю вузький фільтр `debug dataplane packet-diag` для `receive`, `firewall`, `transmit`, `drop` разом із `show counter global filter packet-filter yes delta yes`, щоб довести асиметрію, non-SYN дроп або помилку TLS-дешифрування.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна 7: Практика усунення несправностей і симуляція співбесіди',
        objectives: ['Діагностувати три внесені поломки (неправильна зона DNAT, асиметричний дроп, зламаний TLS) менш ніж за 20 хвилин лише через CLI.'],
        steps: [
          'За допомогою команд `test` і `show session` знайдіть причину потрапляння DNAT-трафіку в `interzone-default`.',
          'За допомогою `debug dataplane packet-diag` і `show counter global` підтвердьте помилку `flow_tcp_non_syn_drop`.',
          'Проведіть 3-хвилинне пояснення англійською про потік пакетів SP3 та порядок оцінки NAT/Security.'
        ]
      }
    },
    'sp3-packet-flow-eval-order': {
      title: 'Архітектура SP3, потік пакетів та порядок оцінки політик',
      overview: 'Зрозумійте архітектуру Palo Alto Networks Single-Pass Parallel Processing (SP3) і точний життєвий цикл пакета — особливо взаємодію оцінки Security Policy та NAT Policy (pre-NAT IP, pre-NAT Source Zone, post-NAT Destination Zone) і правила Interzone vs Intrazone.',
      keyConcepts: [
        { term: 'Single-Pass Parallel Processing (SP3)', detail: 'Виконує мережеву обробку, пошук політик, App-ID, User-ID і Content-ID (AV/IPS/URL/WildFire) за один потоковий прохід замість ланцюжка окремих проксі-демонів.' },
        { term: 'Slow Path (Ініціалізація сесії)', detail: 'Перший пакет нового потоку проходить перевірку L2/L3, Route Lookup, Zone Protection, оцінку NAT-правил, пошук Security Policy та виділення запису сесії.' },
        { term: 'Fast Path (Встановлена сесія)', detail: 'Наступні пакети одразу знаходять наявний запис у таблиці сесій, минаючи перегляд таблиць політик, і прямують до App-ID/Content-ID/інкапсуляції/виходу.' },
        { term: 'Правило Pre-NAT IP / Post-NAT Zone', detail: 'NAT-правила оцінюються ДО Security Policy у Slow Path лише для визначення post-NAT зони призначення; Security Policy при цьому перевіряє **pre-NAT IP-адреси**!' },
        { term: 'Трафік Interzone та Intrazone', detail: 'Трафік у межах однієї зони підпадає під `intrazone-default` (Allow); між різними зонами — під `interzone-default` (Deny). Явні правила перекривають обидва.' }
      ],
      architectureDetails: [
        'Точна послідовність Slow Path: 1) Вхідний інтерфейс і валідація L2/L3 -> 2) Ingress Zone Protection / DoS -> 3) Route Lookup (визначає вихідний інтерфейс і pre-NAT вихідну зону) -> 4) Оцінка NAT Policy (якщо DNAT змінює IP призначення, виконується другий Route Lookup для визначення **post-NAT destination zone**) -> 5) Пошук Security Policy (Pre-NAT Src Zone, Post-NAT Dest Zone, Pre-NAT Src IP, Pre-NAT Dest IP) -> 6) Створення сесії -> 7) App-ID / SSL Decrypt / Content-ID -> 8) Фактичне переписування заголовків (NAT rewrite) відбувається безпосередньо перед вихідною L2-інкапсуляцією.',
        'Оскільки реальна трансляція IP-заголовка виконується на виході (крок 8), захват пакетів на етапі `receive` містить pre-NAT заголовки, а на етапі `transmit` — уже post-NAT заголовки.',
        'Апаратне розвантаження (offload на FPGA/ASIC середньо- й високопродуктивних PA-Series) перехоплює сумісні стабільні сесії після того, як App-ID зафіксував фінальний застосунок і подальша L7-інспекція Content-ID не потрібна.'
      ],
      cliTitles: [
        'Перевірка точного порядку оцінки Policy та NAT через CLI'
      ],
      comparisonTable: {
        title: 'Матриця оцінки пакета в PAN-OS (NAT проти Security Policy)',
        headers: ['Тип політики', 'Зона джерела', 'Зона призначення', 'IP джерела', 'IP призначення'],
        rows: [
          ['Правило NAT Policy', 'Pre-NAT вхідна зона', 'Pre-NAT вихідна зона (з 1-го Route Lookup)', 'Pre-NAT Source IP', 'Pre-NAT Destination IP'],
          ['Правило Security Policy', 'Pre-NAT Source Zone', 'Post-NAT Destination Zone (з 2-го Route Lookup при DNAT)', 'Pre-NAT Source IP', 'Pre-NAT Destination IP'],
          ['Пакет на виході (у дроті)', 'Н/З', 'Інтерфейс вихідної зони', 'Post-NAT Source IP (якщо є SNAT)', 'Post-NAT Destination IP (якщо є DNAT)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік несподівано потрапляє в `intrazone-default`, проходячи між двома інтерфейсами.',
          causes: [
            'Обидва інтерфейси помилково додано до однієї й тієї самої Security Zone.',
            'Трафік усередині однієї зони дозволений за замовчуванням, якщо його не заборонити явним правилом або перевизначенням `intrazone-default`.'
          ],
          resolution: [
            'Перевірте прив’язку зон через `show interface logical` і рознесіть різні рівні безпеки в окремі зони.',
            'Перевизначте `intrazone-default` для логування або блокування, якщо потрібна сувора мікросегментація.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Прослідкуйте шлях пакета крізь архітектуру SP3 при вхідному Destination NAT. Чому Security Policy використовує pre-NAT IP та post-NAT зону?',
          a: 'У Slow Path PAN-OS виконує перший пошук маршруту за публічним VIP, знаходить правило NAT (`UNTRUST -> UNTRUST`), бачить, що DNAT транслює VIP на приватну IP у DMZ, і запускає другий Route Lookup для приватної IP, щоб дізнатися **post-NAT зону призначення (`DMZ`)**. Далі оцінюється Security Policy за цією **post-NAT зоною (`DMZ`)** та **pre-NAT IP** (адже фактична підміна заголовків відбувається лише на виході). Це дозволяє будувати зрозумілі міжзонні політики (`UNTRUST -> DMZ`), посилаючись на зовнішній VIP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Доведення Slow Path vs Fast Path і порядку NAT/Security',
        objectives: ['За допомогою команд `test` і `show session id` побачити поля Pre-NAT і Post-NAT.'],
        steps: [
          'Виконайте `test nat-policy-match` і `test security-policy-match` для вхідного DNAT-потоку.',
          'Ініціюйте живий HTTPS-запит та огляньте `show session id <id>`, порівнюючи кортежі c2s (pre-NAT) і s2c (post-NAT).'
        ]
      }
    },
    'appid-userid-contentid': {
      title: 'App-ID, User-ID (LDAP/WMI/Syslog/CIE) та Content-ID',
      overview: 'Опануйте три стовпи ідентифікації NGFW Palo Alto Networks: App-ID (протокольно-декодерна й поведінкова класифікація L7), User-ID (прив’язка IP до облікових записів AD/Entra/Okta через LDAP, WMI, Syslog, XML API, GlobalProtect і Cloud Identity Engine) та Content-ID (потокове запобігання загрозам).',
      keyConcepts: [
        { term: 'Життєвий цикл App-ID', detail: 'Еволюціонує від рукостискання TCP (`incomplete`) -> перших байтів (`insufficient-data` або `unknown-tcp`) -> базового застосунку (`ssl`/`web-browsing`) -> точного застосунку (`ms-teams`, `github-base`).' },
        { term: 'Джерела User-ID', detail: 'PAN-OS отримує мапінги IP-to-User через **Cloud Identity Engine (CIE)**, опитування журналів безпеки контролерів домену AD (WMI/WinRM), слухачі Syslog (ISE/ClearPass/NAC), GlobalProtect Agent, Captive Portal або XML API.' },
        { term: 'Cloud Identity Engine (CIE)', detail: 'Сучасний хмарний сервіс 2026–2027 років, що синхронізує користувачів і групи з Entra ID (Azure AD), Okta, Ping та локального AD між NGFW, Panorama, SCM і Prisma Access без крихкого опитування WMI.' },
        { term: 'Рушій Content-ID', detail: 'Уніфікований сигнатурний рушій, який у реальному часі сканує розшифровані/відкриті потоки модулями Antivirus, Anti-Spyware (C2/DNS Security), Vulnerability Protection (IPS), File Blocking, Data Filtering і WildFire.' }
      ],
      architectureDetails: [
        'WinRM (через HTTPS/HTTP) практично витіснив застарілий DCOM/WMI на сучасних контролерах домену Windows Server 2019/2022/2025, тоді як **Cloud Identity Engine (CIE)** є стратегічним стандартом Palo Alto для гібридних середовищ Entra ID / Okta.',
        'Завжди поєднуйте User-ID Group Mapping (`LDAP` або `CIE`) із коректним таймаутом (`User Identification Timeout`, наприклад 45–60 хв) та виключайте підмережі термінальних серверів (`User-ID Ignore User List` або вимкнення WMI-зондування), щоб багатокористувацькі хости RDS/Citrix не перезаписували мапінги (для них розгортають Terminal Services Agent).',
        'У логах безпеки `incomplete` означає, що TCP 3-way handshake не завершився (часто через маршрутизацію або сторонній файрвол); `insufficient-data` означає, що рукостискання відбулося, але сесія закрилася до надходження достатньої кількості L7-байтів для класифікації.'
      ],
      cliTitles: [
        'Перевірка мапінгів User-ID, списків груп і версій сигнатур App-ID'
      ],
      troubleshooting: [
        {
          symptom: 'У Traffic Logs відображається `unknown-tcp` або `insufficient-data` замість очікуваного App-ID.',
          causes: [
            '`incomplete`: SYN надіслано, але SYN-ACK не отримано (маршрутизація або блок вище).',
            '`insufficient-data`: рукостискання відбулося, але обмінялися <2–3 пакетами даних до FIN/RST.',
            '`unknown-tcp`: зашифрований чи пропрієтарний протокол без збігу з сигнатурами (часто потрібне SSL-дешифрування або Custom App-ID).'
          ],
          resolution: [
            'Перевірте, чи увімкнено TLS-дешифрування для HTTPS-трафіку; без нього пропрієтарні сервіси всередині TLS відображаються лише як `ssl`.',
            'Якщо внутрішній бізнес-застосунок стабільно визначається як `unknown-tcp`, створіть Custom Application Signature (`Objects > Applications`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `incomplete`, `insufficient-data` та `unknown-tcp` у Traffic Logs PAN-OS?',
          a: '`incomplete` означає, що 3-стороннє рукостискання TCP не завершилося (немає SYN-ACK — проблема маршруту, блокування до брандмауера або закритий порт). `insufficient-data` означає, що з’єднання встановилося, але закрилося до надходження мінімального L7-навантаження для класифікації. `unknown-tcp` означає повноцінний обмін даними на TCP-сесії, який не збігся з жодним вбудованим декодером чи сигнатурою App-ID.',
          difficulty: 'Senior'
        },
        {
          q: 'Як реалізувати User-ID на багатокористувацьких серверах Citrix/RDS та для хмарних користувачів Entra ID?',
          a: 'Стандартне збирання подій DC прив’язує одну IP до одного користувача, тому кожен новий логін на термінальному сервері перезаписує попереднього. Для RDS/Citrix встановлюється **PAN-OS Terminal Services Agent**, що виділяє кожному користувачу унікальні діапазони вихідних портів. Для хмарних ідентичностей (Entra ID/Okta) використовується **Cloud Identity Engine (CIE)** для безшовної синхронізації груп і мапінгів SAML/GlobalProtect.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування Syslog-парсингу User-ID і перевірка CIE/TS',
        objectives: ['Отримати подію входу з NAC/ISE по Syslog, створити мапінг IP-to-User і застосувати політику на рівні користувача.'],
        steps: [
          'Налаштуйте Syslog Parse Profile (`Device > User Identification > User Mapping > Palo Alto Networks User-ID Agent Setup > Syslog Filters`).',
          'Надішліть тестовий Syslog-запис, що прив’язує `10.10.5.42` до `corp\\jdoe`, і перевірте командою `show user ip-user-mapping ip 10.10.5.42`.',
          'Створіть правило безпеки лише для групи `corp\\sec-admins` і перевірте логи дозволу/відмови.'
        ]
      }
    },
    'ssl-tls-decryption-deep-dive': {
      title: 'SSL/TLS Decryption: Forward Proxy, Inbound та діагностика',
      overview: 'Проєктуйте та експлуатуйте корпоративне SSL/TLS-дешифрування без збою бізнес-застосунків: SSL Forward Proxy (вихідна інспекція), SSL Inbound Inspection (захист внутрішніх серверів), довіра PKI через Subordinate CA, підтримка TLS 1.3 / Post-Quantum Cryptography (PQC) у PAN-OS 11.2/12.1, винятки No-Decrypt та діагностика certificate pinning.',
      keyConcepts: [
        { term: 'SSL Forward Proxy (Вихідне)', detail: 'Брандмауер виступає довіреним MitM: термінує TLS-рукостискання клієнта за допомогою корпоративного Subordinate CA (`Forward Trust`), перевіряє сертифікат реального сервера та динамічно перепідписує його. Для невалідних серверних сертифікатів підставляє `Forward Untrust`, щоб браузер попередив користувача.' },
        { term: 'SSL Inbound Inspection', detail: 'Захищає внутрішні сервери (DMZ/VIP): на брандмауер імпортується реальний сертифікат сервера + приватний ключ, щоб екран розшифровував вхідний TLS від зовнішніх клієнтів і виконував IPS/Threat-інспекцію.' },
        { term: 'Сертифікати Forward Trust і Forward Untrust', detail: '`Forward Trust` має бути підписаний вашим Enterprise Root CA і довірений на кінцевих точках через GPO/MDM. `Forward Untrust` ПОВИНЕН бути недовіреним самопідписаним CA, щоб користувачі все одно бачили попередження при проблемному зовнішньому сертифікаті!' },
        { term: 'Certificate Pinning та HSTS', detail: 'Нативні застосунки (банкінг, мобільні клієнти, Windows Update, оновлювачі Zoom/Slack, Python `pip`/`curl` із вшитими CA-бандлами) відхиляють перепідписані MitM-сертифікати через жорстку прив’язку до публічного ключа сервера/видавця.' },
        { term: 'Підтримка TLS 1.3 та PQC у PAN-OS 12.1', detail: 'PAN-OS 11.2/12.1 забезпечує апаратно-прискорене дешифрування TLS 1.3 та видимість/контроль Post-Quantum Cryptography (PQC) у Decryption Profiles.' }
      ],
      architectureDetails: [
        'Завжди розгортайте два окремі сертифікати для SSL Forward Proxy: 1) `FWD-TRUST-CA` (Subordinate CA від Enterprise PKI, поширений у сховища ОС, Firefox/Java/Python), і 2) `FWD-UNTRUST-CA` (самопідписаний на файрволі, НІКОЛИ не поширюється на клієнти).',
        'Будуйте впорядковану таблицю Decryption Policy: верхні правила = `No-Decrypt` для регульованих категорій (`health-and-medicine`, `financial-services`, `government`) + вбудовані/кастомні списки винятків (pinned SaaS); нижнє правило = `Decrypt` (`SSL Forward Proxy`) для всього решти.',
        'Ніколи не вимикайте дешифрування для цілої підмережі, якщо зламався один застосунок — відкрийте `Monitor > Logs > Decryption`, визначте точний SNI/FQDN із помилкою (`cert-validation-failure` чи `client-cert-requested` для mTLS) і додайте до `No-Decrypt` лише цей FQDN або категорію.'
      ],
      cliTitles: [
        'Політика Decryption, профіль винятків та CLI-діагностика'
      ],
      comparisonTable: {
        title: 'SSL Forward Proxy проти SSL Inbound Inspection',
        headers: ['Параметр', 'SSL Forward Proxy', 'SSL Inbound Inspection'],
        rows: [
          ['Напрямок трафіку', 'Внутрішні користувачі -> Інтернет / SaaS', 'Зовнішні/внутрішні клієнти -> Внутрішні сервери DMZ'],
          ['Потрібні сертифікати', 'Корпоративний Sub-CA (Forward Trust) + Самопідписаний (Forward Untrust)', 'Копія сертифіката внутрішнього сервера + його приватний ключ'],
          ['Вимоги до клієнта', 'Клієнти ПОВИННІ довіряти Forward Trust Sub-CA', 'Додаткова довіра не потрібна (екран пред’являє реальний сертифікат)'],
          ['Типові збої', 'Certificate pinning, mTLS клієнтські сертифікати, окреме сховище CA в Firefox/CLI', 'Протермінований сертифікат не оновлено на екрані, конфлікт PFS/ECDHE']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Окремий десктопний застосунок або CLI-утиліта (`git`, `python pip`, банкінг) падає на TLS-рукостисканні після ввімкнення SSL Forward Proxy.',
          causes: [
            'Програма використовує власне вшите сховище CA (ігноруючи системне сховище Windows/macOS) або застосовує Certificate Pinning.',
            'Віддалений сервер запитує Mutual TLS (клієнтський сертифікат mTLS), що ламається при проксіюванні.'
          ],
          resolution: [
            'Перевірте `Monitor > Logs > Decryption` та `show system setting ssl-decrypt exclude-cache`.',
            'Для інструментів розробника (`pip`, `node`, `git`) передайте корпоративний Root CA через `SSL_CERT_FILE` / `NODE_EXTRA_CA_CERTS`.',
            'Для справжнього pinning або mTLS SaaS додайте точний SNI/FQDN у верхнє правило `No-Decrypt` або в SSL Exclusion List.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо в SSL Forward Proxy потрібні два різні сертифікати: Forward Trust і Forward Untrust?',
          a: 'Брандмауер підписує трафік сертифікатом **Forward Trust** (виданим вашим Enterprise CA, якому довіряють пристрої) лише тоді, коли зовнішній сайт має валідний довірений сертифікат. Якщо зовнішній сайт пред’являє протермінований, самопідписаний або відкликаний сертифікат, брандмауер перепідписує його сертифікатом **Forward Untrust** (якому клієнти навмисно НЕ довіряють), щоб браузер усе одно показав червоне попередження безпеки замість сліпої довіри.',
          difficulty: 'Senior'
        },
        {
          q: 'Як діагностувати застосунок, який перестав працювати після ввімкнення SSL Forward Proxy, не вимикаючи дешифрування глобально?',
          a: 'Спершу перевіряю `Monitor > Logs > Decryption` за IP клієнта, щоб побачити точну причину (`unknown-ca`, `client-auth-req`, `unsupported-cipher` або розрив одразу після ServerHello). Далі дивлюся `show counter global filter category proxy delta yes` та `show system setting ssl-decrypt exclude-cache`. Потім визначаю, чи програма просто не бачить системне сховище CA (додаю Root CA у її сховище), чи використовує суворий Certificate Pinning / mTLS (додаю лише цей SNI/FQDN у верхнє правило `No-Decrypt`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання SSL Forward Proxy із вибірковим No-Decrypt',
        objectives: ['Створити Forward Trust/Untrust CA, перевірити дешифрування TLS 1.3 у Traffic Logs і виключити домен із pinning.'],
        steps: [
          'Згенеруйте Subordinate CA (`FWD-TRUST`) і самопідписаний CA (`FWD-UNTRUST`) у `Device > Certificate Management` та імпортуйте `FWD-TRUST` у браузер тестового клієнта.',
          'Створіть Decryption Profile із мінімальною версією TLS 1.2 і блокуванням протермінованих/недовірених сертифікатів.',
          'Додайте `NO-DECRYPT-SENSITIVE` над `DECRYPT-ALL` і переконайтеся, що в `Monitor > Logs > Traffic` з’явилося `Decrypted: Yes`.'
        ]
      }
    },
    'vr-bgp-ospf-asymmetric': {
      title: 'Virtual Routers, BGP/OSPF/BFD та асиметрична маршрутизація',
      overview: 'Проєктуйте відмовостійку динамічну маршрутизацію на Virtual Routers у PAN-OS (і Logical Routers Advanced Routing Engine у PAN-OS 11+) із BGP, OSPF та BFD для субсекундного перемикання, ECMP Symmetric Return та виявлення/усунення дропів через асиметричний трафік.',
      keyConcepts: [
        { term: 'Virtual Router проти Logical Router', detail: 'Класичні Virtual Routers запускають окремий процес маршрутизації на VR; Advanced Routing Engine (ARE) у PAN-OS 11+ вводить Logical Routers (на базі FRR) із багатшою фільтрацією BGP/OSPF, масштабуванням BFD і паритетом route-map.' },
        { term: 'BFD (Bidirectional Forwarding Detection)', detail: 'Забезпечує субсекундне (наприклад, 3x 100мс = 300мс) виявлення відмови каналу для BGP/OSPF/статичних маршрутів крізь L2-комутатори або WAN, де фізичний лінк не падає.' },
        { term: 'ECMP і Symmetric Return', detail: 'Підтримує до 4 (або 8 на старших платформах) рівноцінних шляхів; опція `Symmetric Return` примушує зворотні пакети виходити через той самий MAC і інтерфейс, з яких прийшов запит.' },
        { term: 'Збій через асиметричну маршрутизацію', detail: 'Виникає, коли прямий SYN проходить крізь Firewall A (створюючи сесію), а зворотний SYN-ACK або дані приходять на Firewall B (який не має сесії й відкидає пакети через `tcp-reject-non-syn` / `flow_tcp_non_syn_drop`).' }
      ],
      architectureDetails: [
        'За замовчуванням PAN-OS дотримується суворої перевірки стану TCP (`tcp-reject-non-syn = yes`, `asymmetric-path = drop`). Вимикати `reject-non-syn` НІКОЛИ не рекомендується — це послаблює захист і все одно ламається, щойно потрібні NAT або App-ID. Завжди виправляйте топологію маршрутизації.',
        'При подвійному підключенні до двох ISP або двох комутаторів ядра по BGP симетрично застосовуйте `AS-Path Prepending` + `Local Preference` (або `MED`), щоб вхідний і вихідний потоки завжди проходили через один активний брандмауер.',
        'Policy-Based Forwarding (PBF) перевизначає таблицю FIB Virtual Router за критеріями джерела/застосунку/користувача (наприклад, гостьовий Wi-Fi через резервного ISP) і підтримує `Monitor` перевірку next-hop із `Symmetric Return`.'
      ],
      cliTitles: [
        'Налаштування BGP із BFD та ECMP Symmetric Return'
      ],
      troubleshooting: [
        {
          symptom: 'Сесія BGP рветься періодично або перемикається занадто довго (90–180 секунд).',
          causes: [
            'BFD не ввімкнено або таймери BFD занадто агресивні для джитера віртуального dataplane.',
            'Таймер утримання BGP за замовчуванням (90 с) чекає таймауту через проміжний L2-комутатор.'
          ],
          resolution: [
            'Увімкніть BFD (`100ms x 3` на апаратних PA-Series, `300ms x 3` на VM-Series) і перевірте через `show routing bfd summary`.',
            'Перевірте лічильники `show counter global filter category bfd`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому асиметрична маршрутизація ламає stateful-брандмауер PAN-OS і чому вимкнення `reject-non-syn` є поганим обхідним шляхом?',
          a: 'Якщо SYN проходить через Firewall A, а SYN-ACK повертається через Firewall B, то Firewall B не має запису сесії в dataplane й відкидає non-SYN пакет (`flow_tcp_non_syn_drop`) для захисту від TCP-атак. Навіть якщо тимчасово вимкнути `tcp-reject-non-syn`, Firewall B не знатиме параметрів TCP-рукостискання (Window Scaling), зламає трансляцію Source/Destination NAT і не зможе виконати App-ID/SSL-дешифрування на половинчастому потоці. Правильне рішення — симетрична L3-маршрутизація (BGP Local-Pref/AS-Prepend, вартість OSPF, PBF Symmetric Return або Active/Active HA3).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Конвергенція BGP + BFD та ECMP Symmetric Return',
        objectives: ['Спостерігати субсекундне перемикання BGP з BFD і перевірити ECMP symmetric return.'],
        steps: [
          'Підніміть eBGP між PAN-OS `VR-MAIN` і маршрутизатором ядра з BFD `100ms x 3`.',
          'Увімкніть ECMP із `Symmetric Return` на двох рівноцінних аплінках.',
          'Вимкніть один аплінк непрямо через порт проміжного комутатора та замірте час сходження в `show routing bfd`.'
        ]
      }
    },
    'advanced-nat-patterns': {
      title: 'Складний NAT: Bidirectional, U-Turn та Dual-ISP NAT',
      overview: 'Опануйте складні корпоративні архітектури NAT: Static 1:1 Bidirectional NAT (з важливими застереженнями безпеки), U-Turn NAT проти Split-Horizon DNS / DNS Rewrite, а також порядок правил Multi-ISP Source NAT.',
      keyConcepts: [
        { term: 'Bidirectional 1:1 Static NAT', detail: 'Автоматично генерує приховане зворотне правило SNAT разом із Static DNAT. Увага: згенероване зворотне правило спрацьовує на `any` зону призначення, якщо її не обмежити — завжди перевіряйте `test nat-policy-match`!' },
        { term: 'U-Turn NAT проти Split-Horizon DNS', detail: 'Split-Horizon DNS віддає внутрішнім клієнтам приватну IP (без петлі); U-Turn NAT транслює одночасно Destination (VIP -> DMZ IP) і Source (Client IP -> IP інтерфейсу DMZ екрана), коли Split DNS неможливий.' },
        { term: 'DNS Rewrite (опція DNAT)', detail: 'Підміняє A-запис у DNS-відповідях, що проходять через екран, із публічного VIP на приватну IP, щоб внутрішні клієнти підключалися напряму до DMZ-сервера без U-Turn SNAT.' },
        { term: 'Порядок правил і затінення (Shadowing)', detail: 'Вузькі правила (наприклад, No-NAT для IPsec VPN або U-Turn NAT) ПОВИННІ стояти вище загальних правил `TRUST -> UNTRUST` DIPP SNAT.' }
      ],
      architectureDetails: [
        'Щоразу, коли ви позначаєте Bidirectional у Static 1:1 NAT, PAN-OS створює прихований вихідний SNAT `Any -> Any` (або в межах вказаної зони). Якщо той самий сервер звертається в IPsec-тунель, широке правило Bidirectional NAT може ненароком занатити VPN-трафік, якщо вище не поставити `No-NAT`.',
        'У разі U-Turn NAT трансляція адреси джерела на IP DMZ-інтерфейсу брандмауера приховує реальну IP клієнта в логах вебсервера — використовуйте заголовок `X-Forwarded-For` на балансувальнику або Split-Horizon DNS, якщо бекенду потрібні оригінальні IP.'
      ],
      cliTitles: [
        'Правило No-NAT для IPsec VPN та Static 1:1 NAT'
      ],
      troubleshooting: [
        {
          symptom: 'Трафік через IPsec VPN не збігається з віддаленими Proxy IDs, хоча маршрути налаштовані правильно.',
          causes: [
            'Широке правило `Dynamic IP and Port` або `Bidirectional` NAT переклало локальну підмережу до потрапляння в тунель.'
          ],
          resolution: [
            'Перевірте через `test nat-policy-match` для `from TRUST to VPN-S2S`; поставте явне правило `No-NAT` вище інших правил NAT або звузьте вихідний SNAT виключно до `to UNTRUST`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть U-Turn NAT у Palo Alto Networks і чому потрібні одночасно Destination ТА Source NAT.',
          a: 'Коли внутрішній користувач зони TRUST звертається до внутрішнього DMZ-сервера за його публічним VIP, пакет іде з TRUST у напрямку UNTRUST. Спершу Destination NAT змінює публічний VIP на приватну IP у DMZ (`172.16.10.20`). Без Source NAT сервер DMZ побачив би реальну IP клієнта (`192.168.10.50`) і відповів би напряму (асиметрично в обхід екрана або по L2, і клієнт відкинув би відповідь від `172.16.10.20`, бо очікує її від `203.0.113.20`!). Додавання Source NAT (підміна джерела на IP DMZ-інтерфейсу файрвола) змушує відповідь повертатися через брандмауер, який симетрично розгортає обидва заголовки.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка пріоритету No-NAT і U-Turn NAT',
        objectives: ['Продемонструвати затінення NAT між `No-NAT` і `DIPP` та перевірити двосторонню трансляцію U-Turn.'],
        steps: [
          'Розмістіть `No-NAT` нижче загального DIPP, виконайте `test nat-policy-match`, зафіксуйте небажаний NAT, потім підніміть `No-NAT` нагору.',
          'Протестуйте U-Turn доступ із TRUST до DMZ VIP та перевірте трансляції c2s і s2c у `show session all`.'
        ]
      }
    },
    'ha-ap-vs-aa-split-brain': {
      title: 'Active/Passive проти Active/Active HA та захист від Split-Brain',
      overview: 'Порівняйте архітектури Active/Passive і Active/Active High Availability в PAN-OS, детально розберіть лінки HA1/HA2/HA3, віртуальні MAC проти floating IP, пересилання асиметричного трафіку через HA3 та запобігання і відновлення після Split-Brain.',
      keyConcepts: [
        { term: 'Active/Passive HA', detail: 'Один вузол обробляє 100% dataplane-трафіку, а Passive підтримує синхронізований конфіг (HA1) і живі сесії/IPsec SA (HA2). Просто, детерміновано і рекомендовано Palo Alto у 95%+ впроваджень.' },
        { term: 'Active/Active HA', detail: 'Обидва брандмауери одночасно обробляють сесії через Virtual Addresses / ARP Load-Sharing або Floating IPs + L3 ECMP. Вимагає каналу **HA3** для передачі пакетів між вузлами, коли власник сесії != отримувач пакета.' },
        { term: 'HA3 (Packet Forwarding Link)', detail: 'Канал Layer 2 (інкапсуляція MAC-in-MAC, EtherType `0x7262`), що використовується виключно в Active/Active HA для пересилання асиметричних пакетів від приймаючого вузла до Session Owner.' },
        { term: 'Сценарій Split-Brain', detail: 'Виникає при одночасному обриві HA1 і HA1-Backup — обидва вузли вважають партнера мертвим і переходять у стан Active, спричиняючи конфлікт IP/MAC у всій мережі.' }
      ],
      architectureDetails: [
        'Active/Active HA НЕ подвоює пропускну здатність L7-інспекції — у разі відмови одного вузла вцілілий усе одно має витримати 100% навантаження (правило сайзингу: не навантажувати кожен вузол понад 45% CPU в A/A). Вибирайте Active/Passive, якщо тільки у вас немає непереборної асиметричної маршрутизації на межі L3.',
        'Щоб унеможливити Split-Brain: 1) Завжди підключайте виділений HA1 + окремий HA1-Backup (наприклад, MGT через out-of-band комутатор), 2) Увімкніть **Heartbeat Backup** на HA1, 3) Налаштуйте **HA2 Keepalive** (`split-datapath` або `log-only`), 4) Налаштуйте **Link Monitoring** і **Path Monitoring**.'
      ],
      cliTitles: [
        'Діагностика Split-Brain HA, перевірка лінків та пріоритетів'
      ],
      comparisonTable: {
        title: 'PAN-OS Active/Passive проти Active/Active HA',
        headers: ['Характеристика', 'Active/Passive HA', 'Active/Active HA'],
        rows: [
          ['Необхідні HA-лінки', 'HA1 (+ HA1 Backup) + HA2', 'HA1 (+ HA1 Backup) + HA2 + HA3 (Packet Forwarding)'],
          ['Обробка трафіку', 'Active обробляє все; Passive у гарячому резерві', 'Обидва форвардять; Session Owner виконує L7-інспекцію'],
          ['Стійкість до асиметрії', 'Дропає асиметричне повернення між вузлами', 'Допускає через HA3-пересилання до Session Owner'],
          ['Операційна складність', 'Низька (рекомендовано за замовчуванням)', 'Висока (Floating IPs, Device-ID 0/1 NAT-пули, затримки HA3)'],
          ['Масштабування ємності', 'Продуктивність одного шасі (повний запас під failover)', 'Розподілена (але при відмові все одно обмежена одним вузлом!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Масовий збій мережі з втратою пакетів; обидва брандмауери показують `State: active`.',
          causes: [
            'Split-Brain: одночасно відмовили HA1 та HA1-Backup, хоча dataplane-інтерфейси залишилися активними.',
            'Обидва пристрої оголошують однакові Virtual MACs / Floating IPs, викликаючи флап CAM-таблиць на комутаторах.'
          ],
          resolution: [
            'Негайно переведіть один вузол у `suspend` (`request high-availability state suspend`) через консоль/out-of-band MGT для відновлення єдиного Active.',
            'Відновіть фізичне резервування HA1 + HA1-Backup через незалежні комутатори/трансивери та перевірте `show high-availability control-link statistics`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть призначення лінків HA1, HA2 і HA3 у Palo Alto HA та коли ви б реально обрали Active/Active замість Active/Passive?',
          a: 'HA1 — це L3 Control-лінк для heartbeat, hello та синхронізації конфігу. HA2 — Data-лінк (L2/UDP) для синхронізації сесій, ARP/маршрутів та IPsec SA. HA3 існує лише в Active/Active HA для MAC-in-MAC пересилання асиметричних пакетів до Session Owner. Я рекомендую **Active/Passive** для майже всіх підприємств, бо він простіший, уникає складності split-NAT/HA3 і гарантує запас потужності на одному шасі. **Active/Active** доречний лише тоді, коли асиметрію L3 ECMP/BGP на двох вузлах ЦОД неможливо виправити на зовнішніх маршрутизаторах.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симуляція запобігання Split-Brain',
        objectives: ['Перевірити роботу Heartbeat Backup при обриві HA1 і перемикання через Link Monitoring.'],
        steps: [
          'Налаштуйте A/P HA з HA1, HA1-Backup (MGT) та HA2 Keepalive.',
          'Вимкніть порт HA1 і переконайтеся через `show high-availability all`, що кластер працює штатно через HA1-Backup без Split-Brain.',
          'Поверніть HA1, відключіть моніторений dataplane-аплінк і перевірте детермінований failover.'
        ]
      }
    },
    'panos-cli-diagnostics-mastery': {
      title: 'Майстерність CLI Dataplane: тести політик, сесії та Packet-Diag',
      overview: 'Швидко локалізуйте проблеми маршрутизації, NAT, політик, App-ID та апаратних дропів у PAN-OS за допомогою повного набору CLI-команд діагностики, якого очікують від Senior Network Security Engineer.',
      keyConcepts: [
        { term: '`test security-policy-match`', detail: 'Симулює спрацювання Security Policy для заданого 6-tuple (`from`, `to`, `source`, `destination`, `protocol`, `destination-port`, `application`).' },
        { term: '`test nat-policy-match`', detail: 'Імітує влучання в правило NAT і виводить точні трансльовані адреси та порти джерела/призначення.' },
        { term: '`show session all filter ...`', detail: 'Фільтрує активні dataplane-сесії за IP, портом, зоною, застосунком чи правилом і видає Session ID для детального розбору.' },
        { term: '`show session id <ID>`', detail: 'Показує повний стан сесії: потоки c2s і s2c, вхідний/вихідний інтерфейси, прапорці NAT, App-ID, дешифрування, правило політики та причини завершення.' },
        { term: '`debug dataplane packet-diag`', detail: 'Перехоплює живі пакети на етапах `receive`, `firewall`, `transmit` і `drop` у парі з `show counter global filter packet-filter yes delta yes`.' }
      ],
      architectureDetails: [
        'Завжди запускайте `show counter global filter packet-filter yes delta yes` двічі (до тестового трафіку для обнулення дельти й одразу після) разом із фільтром `packet-diag` — без `packet-filter yes` лічильники відображають трафік усього шасі.',
        'При піках CPU dataplane (`show running resource-monitor minute last 15`) перевіряйте `show session info` (завантаження таблиці, CPS) та важкі потоки (`show session all filter min-kb 100000`).'
      ],
      cliTitles: [
        'Базовий довідник CLI-команд діагностики Senior PAN-OS'
      ],
      troubleshooting: [
        {
          symptom: 'CPU Dataplane періодично злітає до 95%+, викликаючи затримки пакетів.',
          causes: [
            'Великі elephant-потоки (резервні копії/реплікація) проходять L7/SSL-інспекцію без апаратного offload чи QoS.',
            'Забутий активний `packet-diag` capture або дебаг на продакшн-файрволі.'
          ],
          resolution: [
            'Перевірте `debug dataplane packet-diag show setting` і негайно вимкніть забуті захвати.',
            'Виконайте `show running resource-monitor` і `show session all filter`, щоб знайти найважчі сесії.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як взаємодіють `show counter global filter packet-filter yes delta yes` і `debug dataplane packet-diag`?',
          a: 'Спершу ви задаєте вузький 5-tuple фільтр у `debug dataplane packet-diag set filter`. Параметр `packet-filter yes` обмежує `show counter global` ТІЛЬКИ пакетами, що відповідають цьому фільтру, а `delta yes` показує приріст із моменту попереднього запуску команди. Якщо ви надіслали 5 ping-пакетів і бачите, що `flow_policy_deny` виріс на 5, а у `drop.pcap` зафіксовано рівно ці 5 ICMP-пакетів, ви отримуєте 100% математичний доказ місця і причини дропу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Пошук несправності лише через CLI',
        objectives: ['Знайти причину блокування потоку без жодного кліку в GUI — лише `test`, `show session` і `packet-diag`.'],
        steps: [
          'Виконайте `test routing fib-lookup`, `test nat-policy-match` і `test security-policy-match` для проблемного призначення.',
          'Зніміть 5-секундний дамп `packet-diag` і перегляньте `drop.pcap` через `view-pcap`.'
        ]
      }
    },
    'panos-senior-interview-masterclass': {
      title: 'Майстер-клас до Senior-співбесіди PAN-OS (9 ключових сценаріїв)',
      overview: 'Вичерпні еталонні відповіді на 9 найчастіших сценаріїв технічної співбесіди на позицію Senior Palo Alto Networks Security Engineer — з урахуванням архітектури, підводних каменів, CLI-доказів та практик 2026–2027 років.',
      keyConcepts: [
        { term: 'Конвеєр SP3 Single-Pass і порядок NAT/Zone', detail: 'SP3 інспектує L7 App-ID, User-ID і Content-ID за один прохід. Slow Path зіставляє **Pre-NAT Source/Destination IP** із **Post-NAT Destination Zone** при оцінці Security Policy.' },
        { term: 'Зміна App-ID, залежності та Application Default', detail: 'Сесії відкриваються умовно (`incomplete` / `insufficient-data`) й уточнюються за L7-корисним навантаженням (`ssl` -> `web-browsing` -> `slack-base`). `application-default` блокує нетипові порти.' },
        { term: 'SSL Forward Proxy, HA Split-Brain і Panorama/SCM', detail: 'Подвійна модель CA (Forward Trust + Untrust) зберігає попередження про недійсні сертифікати. Active/Passive HA спирається на HA1 + HA2, а Panorama Pre/Local/Post і Strata Cloud Manager уніфікують політики.' }
      ],
      architectureDetails: [
        'Інтерв’юери рівня Senior/Principal перевіряють глибину поза межами чекбоксів GUI: очікуйте уточнень щодо моменту переписування заголовків NAT, зміни App-ID посеред сесії, синхронізації IPsec SA по HA2 та причин падіння SSL-дешифрування на pinned-застосунках.',
        'Підкреслюйте сучасні підходи 2026–2027 років: Cloud Identity Engine (CIE) замість застарілого WMI polling, IKEv2 Route-Based VPN замість IKEv1/Policy VPN та інтеграцію Strata Cloud Manager (SCM) поруч із Panorama.'
      ],
      cliTitles: [
        'Шпаргалка швидких CLI-команд перевірки для співбесіди'
      ],
      troubleshooting: [
        {
          symptom: 'Кандидат вагається з поясненням, чому дозволена сесія обривається посеред передачі даних після зміни App-ID.',
          causes: [
            'Плутанина між класичним 5-tuple stateful firewall і динамічною повторною перевіркою L7 App-ID.'
          ],
          resolution: [
            'Чітко поясніть: початковий SYN створює сесію попередньо; щойно корисне навантаження уточнює `ssl` -> `slack-base`, PAN-OS повторно перевіряє Security Policy. Якщо `slack-base` не дозволено (або порушено `application-default`), dataplane негайно розриває сесію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: '1. Чим архітектура SP3 у Palo Alto фундаментально відрізняється від класичних UTM-екранів?',
          a: 'Класичні UTM будують ланцюжок окремих проксі/демонів інспекції (фаєрвол -> AV-проксі -> IPS-демон -> URL-фільтр), багаторазово розбираючи й розшифровуючи пакети з високими затримками. SP3 у PAN-OS сканує потік за один паралельний прохід у спільній пам’яті за єдиною сигнатурною моделлю для App-ID, User-ID і Content-ID.',
          difficulty: 'Senior'
        },
        {
          q: '2. Чому Security Policy в PAN-OS зіставляє Pre-NAT IP та Post-NAT зони?',
          a: 'У Slow Path PAN-OS виконує перший route lookup, перевіряє NAT Policy і, якщо DNAT змінює IP призначення, робить другий route lookup за приватною IP лише для визначення **Post-NAT Destination Zone**. Сама підміна IP-заголовків виконується вже на виході, тому під час оцінки Security Policy пакет усе ще має **Pre-NAT Source та Destination IP**.',
          difficulty: 'Principal'
        },
        {
          q: '3. Поясніть життєвий цикл App-ID та різницю між `incomplete` і `insufficient-data` у Traffic Logs.',
          a: 'PAN-OS попередньо пропускає TCP-рукостискання, якщо підходить хоч одне 5-tuple правило, далі аналізує байти L7, уточнює App-ID (`incomplete` -> `insufficient-data` -> `ssl` -> `ms-teams`) і повторно перевіряє політику. `incomplete` означає незавершене рукостискання (немає SYN-ACK); `insufficient-data` — рукостискання завершилося, але потік закрився до накопичення достатнього L7 payload.',
          difficulty: 'Senior'
        },
        {
          q: '4. Навіщо SSL Forward Proxy потребує два окремі CA (Forward Trust та Forward Untrust)?',
          a: 'Forward Trust (підписаний Enterprise CA і довірений на кінцевих точках) прозоро перепідписує валідні зовнішні сертифікати. Forward Untrust (навмисно недовірений самопідписаний CA) перепідписує протерміновані або недовірені сертифікати серверів, щоб браузер користувача все одно видавав попередження безпеки.',
          difficulty: 'Senior'
        },
        {
          q: '5. Як спроєктувати U-Turn NAT, коли внутрішній клієнт звертається до публічної IP DMZ-сервера?',
          a: 'Застосувати ОДНОЧАСНО Destination NAT (Public VIP -> DMZ Private IP) і Source NAT (Client IP -> IP DMZ-інтерфейсу екрана) на правилі `TRUST -> UNTRUST`. Без Source NAT DMZ-сервер відповість напряму внутрішньому клієнту (в обхід екрана або з приватної IP замість очікуваного VIP), що зруйнує сесію.',
          difficulty: 'Senior'
        },
        {
          q: '6. Порівняйте Active/Passive і Active/Active HA та методи запобігання Split-Brain.',
          a: 'Active/Passive використовує HA1 (керування/конфіг) і HA2 (синхронізація сесій/IPsec SA) з одним активним вузлом — це простий і надійний стандарт. Active/Active додає HA3 (MAC-in-MAC пересилання пакетів) до Session Owner для обробки асиметрії. Захист від Split-Brain: виділений HA1 + незалежний HA1-Backup (Heartbeat Backup увімкнено), HA2 Keepalives та вимкнений Preemption.',
          difficulty: 'Principal'
        },
        {
          q: '7. Як структуруються політики в Panorama (Device Groups, Templates) та Strata Cloud Manager (SCM)?',
          a: 'Panorama розділяє політики/об’єкти (Device Groups: Pre-Rules -> Local Rules -> Post-Rules -> Defaults) і мережеві/системні налаштування (Templates & Template Stacks, де перемагає верхній шаблон). Strata Cloud Manager (SCM) об’єднує керування NGFW (PAN-OS 11.2/12.1) і Prisma SASE в SaaS за допомогою папок, snippets, автоматизованих оновлень та вбудованого AIOps.',
          difficulty: 'Senior'
        },
        {
          q: '8. Чому асиметрична маршрутизація ламає PAN-OS і як довести її за 60 секунд?',
          a: 'PAN-OS суворо вимагає двостороннього стану (`flow_tcp_non_syn_drop` відкидає non-SYN пакети без активної сесії). Доведіть це за 60 секунд: задайте 5-tuple фільтр у `debug dataplane packet-diag`, увімкніть захоплення на `receive` і `drop`, і запустіть `show counter global filter packet-filter yes delta yes`, побачивши зростання `flow_tcp_non_syn_drop`.',
          difficulty: 'Principal'
        },
        {
          q: '9. Як мігрувати застарілий Policy-Based IPsec VPN на PAN-OS Route-Based IKEv2 VPN?',
          a: 'Створіть логічний інтерфейс `tunnel.X` у виділеній зоні `VPN-S2S` і прив’яжіть до Virtual Router, налаштуйте профілі IKEv2 та IPsec (AES-256-GCM / SHA256 / DH19), увімкніть NAT-T за наявності NAT, поставте `No-NAT` вище вихідного SNAT і пропишіть явні Proxy IDs у налаштуваннях IPsec Tunnel відповідно до віддаленого encryption domain (або `0.0.0.0/0` при переході обох сторін на BGP поверх IPsec).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 30-хвилинна імітація співбесіди з живим захистом у CLI',
        objectives: ['Лаконічно відповісти на всі 9 сценаріїв за моделлю CARL і продемонструвати живі CLI-команди перевірки.'],
        steps: [
          'Поясніть потік пакетів SP3 та порядок оцінки NAT/Security на схемі біля дошки.',
          'Продемонструйте `test security-policy-match`, `test nat-policy-match`, `show session id` і виділення дропів через `packet-diag` на лабораторному стенді.'
        ]
      }
    }
  }
};
