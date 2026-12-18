// Batch 3 Stream 8A Deep Localization:
// Complete nested Ukrainian (uk) and Polish (pl) overlays for ALL:
// - 8 Enterprise Architecture Assignments (architectureAssignments)
// - 8 Multi-Wave Migration Projects (migrationProjects)
// - 5 Advanced Flawed Configuration Reviews (configReviews)
// Strictly preserves CLI commands, HCL/YAML/config snippets, protocol acronyms, and vendor names in English.
// Never duplicates flawedConfig, correctedConfig, or rollbackCommand inside i18n overlays.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };

  root.uk.academyProjects = {
    sections: {
      architecture: 'Завдання з корпоративної архітектури (Architecture Assignments)',
      architectureHint:
        'Опрацюйте HLD/LLD, матриці відмов і таблиці адресації; звірте власне рішення з еталонним чеклістом і рубрикою оцінювання.',
      migrations: 'Багатохвильові міграційні проєкти (Multi-Wave Migration Projects)',
      migrationsHint:
        'Проаналізуйте розбиття на хвилі Wave 0–3, контрольні ворота верифікації, детермінований відкат і типові пастки cutover.',
      configReviews: 'Аудит дефектних конфігурацій (Advanced Configuration Reviews)',
      configReviewsHint:
        'Знайдіть усі приховані продакшн-дефекти у фрагменті конфігурації перед тим, як відкривати розбір і виправлений шаблон (CLI/HCL/YAML збережено англійською).',
      pythonProjects: 'Автономні Python-проєкти автоматизації ({count})',
      pythonProjectsHint:
        'Завантажувані офлайн-проєкти на Python 3.11+ (лише стандартна бібліотека) із синтетичними фікстурами та модульними тестами:'
    },
    labels: {
      businessDrivers: 'Бізнес-драйвери:',
      requirements: 'Вимоги',
      constraints: 'Обмеження',
      deliverables: 'Очікувані артефакти (Deliverables)',
      gradingRubric: 'Рубрика оцінювання',
      refSolutionSummary: 'Еталонне рішення та чекліст валідації (Simulated)',
      scopeAndRisk: 'Обсяг і ключові ризики:',
      verificationGates: 'Контрольні ворота (Verification Gates)',
      rollbackPlan: 'Детермінований відкат (Rollback):',
      commonFailureTraps: 'Типові пастки та помилки перемикання',
      context: 'Контекст:',
      defectsUnit: 'дефектів',
      revealDefects: 'Показати дефекти ({count}) та виправлений базовий шаблон',
      correctedConfig: 'Виправлена конфігурація',
      rollback: 'Відкат (Rollback)',
      downloadTemplate: 'Завантажити шаблон міграції (.md)'
    },
    architectureAssignments: {
      'arch-global-manufacturing-wan-campus': {
        title: 'Оновлення глобального WAN і кампусу для 50 виробничих обʼєктів',
        roleFocus: 'Principal Network Architect · Глобальна модернізація інфраструктури',
        businessDrivers:
          'Уніфікувати 50 заводів та регіональних офісів у EMEA, AMER і APAC на базі двотранспортного SD-WAN і zero-trust кампусної комутації, скоротивши витрати на MPLS на 45%, підвищивши доступність ERP/MES до 99.99% і прибравши ручні унікальні CLI-конфігурації.',
        requirements: [
          'Двооператорний WAN-периметр на кожному заводі (DIA Fiber + LTE/5G або MPLS) із шифрованими IPsec-оверлеями до дубльованих регіональних Hub-майданчиків (Франкфурт, Ешберн, Сінгапур) та перемиканням при brownout швидше ніж за 3 секунди.',
          'Стандартизоване згорнуте ядро/дистрибуція (Cisco C9500 SVL або Aruba CX 8360 VSX) і PoE++ стеки доступу (C9300/CX 6300) із підтримкою 802.1X EAP-TLS та динамічного призначення VLAN/ролей.',
          'Детермінований план агрегації IPAM (суцільний /16 на регіон, уніфіковані /24 зміщення VLAN за ID заводу) для єдиного рядка регіонального summary-маршруту в BGP/OSPF.',
          'Zero-Touch Provisioning (ZTP) та декларативні шаблони під Git-контролем (Catalyst Center / Aruba Central / FortiManager + NetBox SoT), що запобігають дрейфу конфігурацій.',
          'Повний конвеєр телеметрії: SNMPv3/gNMI streaming telemetry, пересилання Syslog/SIEM і синтетичні SLA-зонди, націлені на реальні регіональні ERP VIP, а не на локальний шлюз провайдера.'
        ],
        constraints: [
          'Кожен завод працює у режимі 24x5 або 24x7; плановий даунтайм перемикання на обʼєкт не може перевищувати погоджене 4-годинне недільне вікно з детермінованим відкатом за 30 хвилин.',
          'Застарілі виробничі PLC та ручні сканери штрих-кодів не мають сучасних 802.1X-суплікантів і потребують MAB/пасивного профілювання до оновлення обладнання.',
          'Регіональні вимоги безпеки зобовʼязують централізовану інспекцію East-West/Internet для офісів Tier-2, дозволяючи локальний DIA-вихід лише для автентифікованого трафіку M365/SaaS.'
        ],
        deliverables: [
          'High-Level Design (HLD) із топологією Global Dual-Hub WAN, регіональними інтерконектами, політикою Internet Breakout та матрицею доменів відмов.',
          'Low-Level Design (LLD) зі схемою IPAM і VLAN (`10.<Region>.<SiteID>.0/16`), стандартними BGP ASN (4-байтні приватні `4200xxxxxx`) та порогами SD-WAN SLA.',
          'Стандартизовані Golden Config шаблони Jinja2/Terraform + чекліст переддеплойної валідації (Batfish / Python schema linter).',
          'План приймальних випробувань пілотного заводу: розрив одного ISP, brownout із 5% втратою пакетів, перезавантаження ядра комутації та відмова вузла NAC PSN.'
        ],
        gradingRubric: [
          {
            criterion: 'IPAM та сумаризація маршрутизації',
            weight: '25%',
            expectation: 'Чисті ієрархічні блоки /16 на регіон і /20 на майданчик без перетину RFC 1918 та з явними фільтрами експорту eBGP проти витоку транзиту.'
          },
          {
            criterion: 'Відмовостійкість і домени відмов',
            weight: '25%',
            expectation: 'Незалежні канали операторів, підключення до двох Hub-вузлів, віддалені SLA-респондери SD-WAN та захист від split-brain у SVL/VSX (DAD/Keepalive).'
          },
          {
            criterion: 'Безпека та Zero-Trust NAC',
            weight: '25%',
            expectation: 'Сувора сегментація VLAN Corporate, Guest, Voice та OT; готовність CoA/accounting на кожному комутаторі доступу; коректна поведінка fail-closed проти critical-auth.'
          },
          {
            criterion: 'Автоматизація й операційна готовність',
            weight: '25%',
            expectation: 'Ідемпотентний процес ZTP/NetBox, іменовані знімки конфігурації, ворота верифікації до/після змін і реалістичний runbook на 4-годинне вікно.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'Розгорнути 3-регіональний Dual-Hub SD-WAN кістяк (EMEA: FRA-HUB1/AMS-HUB2; AMER: IAD-HUB1/ORD-HUB2; APAC: SIN-HUB1/TYO-HUB2), зʼєднаний резервованими шифрованими 10G каналами між дата-центрами. Кожен завод використовує Active/Passive пару firewall/SD-WAN із двома незалежними транспортами (Fiber DIA + 5G/MPLS). Кампусна комутація термінує L3 на двошасійному ядрі SVL/VSX, підключеному до SD-WAN периметра через резервований LACP + OSPF/eBGP.',
          addressingMatrix: [
            'Заводи EMEA: 10.100.0.0/14 | Майданчик N (/20): 10.(100 + N/16).((N%16)*16).0/20',
            'Заводи AMER: 10.104.0.0/14 | Заводи APAC: 10.108.0.0/14 | Сервіси Hub: 10.250.0.0/16',
            'Стандартні зміщення на майданчик: +0.0/24 Mgmt/OOB, +1.0/24 Corp-Users, +2.0/24 Voice, +3.0/24 Wi-Fi, +4.0/24 Printers/MAB, +8.0/23 OT-Cell (за міжмережевим екраном)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. NetBox CI-перевірка: 0 перетинів префіксів /20; 100% унікальні BGP ASN і Loopback Router-ID.\n' +
            '2. Тест brownout: інʼєкція 5% втрат на WAN1 -> SD-WAN перемикає ERP на WAN2 за <3с без розриву активних TCP-сесій.\n' +
            '3. Тест відмови ядра: вимкнення Primary у SVL/VSX -> LACP утримує 50% ємності з конвергенцією <1с і 0 DAD split-brain.'
        }
      },
      'arch-multiregion-cloud-inspection-hub': {
        title: 'Мультирегіональний транзит AWS/Azure та централізований хаб інспекції',
        roleFocus: 'Lead Cloud & Security Network Architect · Гібридний мультиклауд',
        businessDrivers:
          'Замінити хаотичну сітку VPC/VNet peering та неконтрольований прямий вихід в Інтернет у 40+ AWS-акаунтах і 15 підписках Azure на керовану zero-trust hub-and-spoke архітектуру з інспекцією для SaaS, PCI/SOX та прогнозованими витратами FinOps на передачу даних.',
        requirements: [
          'AWS Primary (`eu-central-1`) + DR (`eu-west-1`) на базі Transit Gateway (TGW) + Gateway Load Balancer (GWLB) + авто-масштабованих Palo Alto VM-Series / AWS Network Firewall в Inspection VPC.',
          'Azure Primary (`westeurope`) + DR (`northeurope`) на базі Hub-and-Spoke / Virtual WAN Secured Hub із Azure Firewall Premium / NVA-інспекцією та резервуванням ExpressRoute + VPN.',
          'Крос-хмарний інтерконект із низькою затримкою (Megaport/Equinix Fabric або Direct Connect + ExpressRoute), що зʼєднує AWS DXGW та Azure ErGW через резервовані BGP-маршрутизатори в колокації.',
          'Сувора stateful-інспекція North-South, East-West (Spoke-to-Spoke) і Hybrid (Cloud-to-On-Prem) зі 100% L3/L4 симетрією потоків між Availability Zones.',
          'Єдина приватна архітектура Split-DNS: Route 53 Resolver Inbound/Outbound Endpoints у парі з Azure DNS Private Resolver та локальним Infoblox NIOS.'
        ],
        constraints: [
          'Нуль асиметричних stateful-дропів на TGW чи Azure Hub NVA за штатної роботи або деградації однієї Availability Zone.',
          'Виключити зайві крос-AZ та крос-регіональні маршрути для трафіку S3/Azure Storage (обовʼязкові Gateway/Private Endpoints усередині Spoke).',
          '100% інфраструктури описано в Terraform з автоматичними OPA/Checkov-політиками, що блокують прямі маршрути `0.0.0.0/0 -> IGW` у Spoke VPC.'
        ],
        deliverables: [
          'Multicloud Packet-Flow Blueprint із трасуванням: (1) Spoke-to-Spoke в межах/між AZ, (2) Hybrid Cloud-to-OnPrem, (3) вхідний WAF -> GWLB -> App, (4) петлі розвʼязання DNS.',
          'Terraform Policy Contract із параметрами TGW `appliance_mode_support = "enable"`, Azure `disable_bgp_route_propagation = true` та врахуванням MTU інкапсуляції GWLB GENEVE.',
          'Матриця FinOps оптимізації вихідного трафіку: порівняння VPC Gateway Endpoints, PrivateLink, AZ-афінності NAT Gateway та міжрегіонального TGW peering.'
        ],
        gradingRubric: [
          {
            criterion: 'Симетрія потоків і цілісність інспекції',
            weight: '35%',
            expectation: 'Явно задано TGW Appliance Mode, фіксацію потоку в GWLB та вимкнення BGP-пропагації маршрутів в Azure для уникнення асиметричних скидів.'
          },
          {
            criterion: 'Мультиклауд DNS та ідентифікація',
            weight: '25%',
            expectation: 'Усуває петлі пересилання між Route 53, Azure Private Resolver та Infoblox за допомогою умовних правил forwarding і неперетинних приватних зон.'
          },
          {
            criterion: 'FinOps та інженерія продуктивності',
            weight: '20%',
            expectation: 'Застосовує S3/DynamoDB Gateway Endpoints та локальні в межах AZ NAT/PrivateLink, запобігаючи зайвим тарифам $0.02/GB TGW/NVA на обʼєктному сховищі.'
          },
          {
            criterion: 'Управління IaC і DR',
            weight: '20%',
            expectation: 'Автоматизоване крос-регіональне перемикання BGP/маршрутів, OPA-перевірки та повна відсутність ручних змін у консолі.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'На боці AWS TGW (`eu-central-1`) поєднується з виділеною Inspection VPC через GWLB + GENEVE (`UDP/6081`) endpoints в AZ-a/b/c і параметром `ApplianceModeSupport = enable` на TGW attachment. На боці Azure кожна таблиця маршрутизації Spoke-підмережі вмикає `disable_bgp_route_propagation = true` і скеровує `0.0.0.0/0` + on-prem `10.0.0.0/8` через frontend Internal Load Balancer (`10.80.1.4`) перед NVA/Azure Firewall, із маршрутом ExpressRoute без FastPath для обовʼязкової UDR-інспекції (або Virtual WAN Routing Intent).',
          addressingMatrix: [
            'AWS eu-central-1 TGW супермережа: 10.120.0.0/14 | Inspection VPC: 10.250.0.0/20',
            'Azure westeurope Hub супермережа: 10.80.0.0/14 | Підмережа Hub Firewall: 10.80.1.0/24 (ILB VIP: 10.80.1.4)',
            'Транзитний BGP-стиковий лінк Cloud Interconnect: 169.254.240.0/24 (eBGP BFD 300ms x 3)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Крос-AZ перевірка AWS: Spoke AZ-a -> Inspection ENI AZ-a -> Spoke AZ-b повертається через той самий Inspection ENI AZ-a (0 out-of-state TCP-дропів).\n' +
            '2. Перевірка Azure Effective Routes: `sap-vm-nic` показує `0.0.0.0/0` і `10.0.0.0/8 -> VirtualAppliance 10.80.1.4` без перехоплення з боку `VirtualNetworkGateway` BGP.\n' +
            '3. Перевірка Split-DNS: AWS EC2 коректно розвʼязує `storage.corp.internal` та Azure Private Link FQDN без петель пересилання.'
        }
      },
      'arch-purdue-ot-autonomous-warehouse': {
        title: 'OT-сегментація Purdue / IEC 62443 та модернізація Wi-Fi/NAC автономного складу',
        roleFocus: 'Principal OT/Campus Security & Wireless Architect',
        businessDrivers:
          'Модернізувати автоматизований європейський дистрибуційний хаб із 180 автономними мобільними роботами (AMR), сканерами Zebra, конвеєрними лініями Siemens PROFINET PLC та морозильними висотними стелажами — досягнувши сегментації IEC 62443 SL-2/SL-3 без зупинки логістики 24x6.',
        requirements: [
          'Сувора архітектура зон і каналів Purdue / ISA-95 та IEC 62443, що відокремлює Level 0-2 Cell/Area PLC, Level 3 Manufacturing Operations (локальний SCADA/WMS), Level 3.5 Industrial DMZ (Jump Brokers/Patching/Historian Relay) і Level 4 Enterprise IT.',
          'Детерміноване покриття Wi-Fi 6E/6 (6 GHz + 5 GHz) для AMR і ручних сканерів уздовж 14-метрових металевих стелажних проходів із роумінгом `<50 ms` (`802.11k/v` + `OKC` / перевірений `802.11r`).',
          'Дворежимний NAC (ClearPass / Cisco ISE): машинні сертифікати EAP-TLS для AMR/ноутбуків + пасивне профілювання brownfield OT (інтеграція Claroty/Nozomi + статична привʼязка MAC/порт) для старих PLC.',
          'Повна локальна автономія комірок: конвеєрні PLC та локальні edge-контролери WMS мають безперервно працювати 72+ години при обриві HQ WAN або корпоративного RADIUS/AD.',
          'Жодного прямого VPN вендорів у підмережі Level 1/2 PLC; увесь віддалений супровід OEM відбувається через MFA-автентифікований бастіон/брокер у Level 3.5 IDMZ із записом сесій.'
        ],
        constraints: [
          'Заборонено несанкціоноване активне сканування вразливостей (Nmap/Nessus) усередині зон Level 1/2 PROFINET/EtherNet/IP через вразливі TCP-стеки PLC.',
          'Жодного плоского L2 розтягування VLAN між комутаторами IT Enterprise і шафами OT Cell.',
          'Морозильні камери (-20°C) потребують спрямованих зовнішніх антен NEMA/IP67 та обмеження EIRP для уникнення міжканальної інтерференції.'
        ],
        deliverables: [
          'Матриця зон і каналів Purdue (Zone & Conduit Matrix) із точним переліком дозволених протоколів, портів, напрямків і профілів інспекції на кожній межі.',
          'Предиктивний RF-проєкт і політика роумінгу (частотний план 5/6 GHz, спрямовані антени в проходах, ліміти потужності ARM, політика сумісності суплікантів `802.11k/v/r`).',
          'Runbook локальної виживаності та впровадження brownfield OT NAC із переходом Monitor-Mode -> Low-Impact -> Closed-Mode і резервуванням Critical-Auth.'
        ],
        gradingRubric: [
          {
            criterion: 'Дисципліна меж IEC 62443 / Purdue',
            weight: '30%',
            expectation: 'Забезпечує термінацію через Level 3.5 IDMZ брокери/діоди (нуль прямої маршрутизації Level 4 -> Level 2) та ізолює циклічний трафік PROFINET локально.'
          },
          {
            criterion: 'Детермінований Wi-Fi дизайн для AGV/сканерів',
            weight: '25%',
            expectation: 'Враховує багатопроменеве відбиття в металевих стелажах за допомогою спрямованих антен у проходах, підвищених базових швидкостей (12/24 Mbps), обмеження Tx-потужності та швидкого роумінгу без «липких» клієнтів.'
          },
          {
            criterion: 'Локальне виживання та безпека виробництва',
            weight: '25%',
            expectation: 'Доводить безперервну роботу локального DHCP, локального кешу DNS/WMS, Critical-Auth ACL та L2 керування комірками при повному падінні WAN чи центрального ISE/ClearPass.'
          },
          {
            criterion: 'Brownfield OT NAC і доступ підрядників',
            weight: '20%',
            expectation: 'Використовує пасивне SPAN/NetFlow-виявлення замість активного сканування плюс обмежені в часі та підтверджені оператором OEM jump-сесії всередині IDMZ.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'Промислові firewall (FortiGate/PA-NGFW HA) розділяють на рівні L3 зони та канали між Enterprise IT (L4), IDMZ (L3.5), цеховим рівнем Plant Operations/WMS (L3) та ізольованими VLAN комірок/ліній (L2/L1) на захищених промислових комутаторах (Catalyst IE3400 / Aruba CX 4100i). Виділена локальна пара ClearPass/ISE Policy Node + локальний DHCP працює всередині L3, щоб бездротові AGV та дротові порти виживали при повній ізоляції WAN. Інженери OEM підключаються через ZTNA/MFA до IDMZ RDP/SSH брокера з операторським підтвердженням другого кроку.',
          addressingMatrix: [
            'L4 Enterprise Campus: 10.60.0.0/16 | L3.5 IDMZ (Brokers/Relay): 10.61.30.0/24',
            'L3 Plant WMS / локальний ClearPass PSN: 10.61.40.0/24 | AGV Wi-Fi 6E SSID: 10.61.50.0/23',
            'L2/L1 Комірка A (конвеєри/PLC): 10.62.10.0/24 | Комірка B (палетайзери): 10.62.20.0/24 (нуль міжкоміркового L2)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Ізоляція WAN: відключити аплайнки до HQ на 60 хв -> локальні PLC, роумінг AGV та локальний ClearPass PSN продовжують роботу без жодної зупинки палет.\n' +
            '2. Аудит каналів (Conduit): прямий пакет із L4 User VLAN -> L2 PLC VLAN 10.62.10.15 потрапляє під явний Deny + критичний SIEM-алерт.\n' +
            '3. Роумінг AGV: 100 послідовних переходів між проходами завершуються за 22–41 ms із 0 пропущених keepalive PROFINET/MQTT.'
        }
      },
      'arch-arista-evpn-dc-2spine-4leaf-2border': {
        title: 'Корпоративний ЦОД Arista EVPN-VXLAN (2 Spine · 4 Leaf · 2 Border Leaf)',
        roleFocus: 'Principal Data Center Network Architect · Arista EOS EVPN-VXLAN',
        businessDrivers:
          'Консолідувати застарілі трирівневі серверні зали VLAN/HSRP у неблокуючу автоматизовану фабрику Arista EOS Leaf-Spine EVPN-VXLAN з мультитенантною сегментацією (Corp, DMZ, PCI), active-active двогомінгом серверів, детермінованим North-South виходом через NGFW/WAN та субсекундним відновленням під управлінням Arista AVD і CloudVision.',
        requirements: [
          'Розгорнути 2 комутатори Spine (`SPINE-1`, `SPINE-2`: Arista 7060X5), 4 комутатори Server Leaf у 2 парах MLAG (`LEAF-1A/1B`, `LEAF-2A/2B`: Arista 7050X4) та 2 Border Leaf (`BORDER-1`, `BORDER-2`: Arista 7050X4/7280R3), зʼєднані через 100G/400G eBGP Underlay (RFC 7938 + RFC 5549 BGP Unnumbered) та eBGP L2VPN EVPN Overlay.',
          'Підключити обчислювальні, гіпервізорні та NVMe/TCP-сховищні сервери до пар Leaf MLAG через активні LACP port-channel із Anycast Gateway (`VARP` `ip virtual-router mac-address`) на кожному Leaf.',
          'Реалізувати Symmetric IRB EVPN-VXLAN у 3 ізольованих тенантних VRF (`CORP-VRF`, `DMZ-VRF`, `PCI-VRF`) з унікальними L3VNI, детермінованими Route Distinguishers (`RD`), Route Targets (`RT`) та L2VNI (`10000 + VLAN-ID`).',
          'Термінувати резервований L3Out-піринг від Border Leaf до Active/Passive кластера периметрових NGFW (`AS 65200`) та дубльованих WAN Core маршрутизаторів (`AS 65300`) через VRF-lite eBGP й умовну генерацію `0.0.0.0/0` в EVPN Type-5.',
          'Ізолювати управління комутаторами, `eAPI` JSON-RPC, `TerminAttr` / CloudVision телеметрію, NTP та Syslog у виділеному позасмуговому (`OOB`) контурі `VRF MGMT` через резервовані OOB-комутатори.'
        ],
        constraints: [
          'Усі лінки Spine-to-Leaf, Spine-to-Border та MLAG Peer-Link мають гарантувати Jumbo MTU >= 9216 байт (`ip mtu` / `mtu 9216`) без фрагментації VXLAN (чистий `show vxlan config-sanity`).',
          'Нуль прямого між-VRF витоку маршрутів усередині фабрики Leaf-Spine: усі потоки `CORP <-> DMZ <-> PCI` мають проходити інспекцію через периметровий кластер NGFW на Border Leaf.',
          'Втрата MLAG Peer-Link не має призводити до split-brain подвійного VTEP (`peer-address heartbeat` через `VRF MGMT`, `reload-delay mlag 300`, `reload-delay non-mlag 330`).'
        ],
        deliverables: [
          'Повна ASCII-діаграма фізичної та логічної топології зі Spine/Leaf/Border зʼєднаннями, MLAG Peer-Link, підключенням серверів, L3Out до NGFW/WAN та OOB `VRF MGMT`.',
          'Детермінована матриця адресації, ASN, Loopback/VTEP, L2VNI/L3VNI, RD і RT для VRF `CORP`, `DMZ` і `PCI`.',
          'Трасування control-plane і data-plane розповсюдження маршрутів EVPN Type-2 (MAC/IP), Type-3 (IMET) та Type-5 (IP-Prefix) для East-West Symmetric IRB і North-South виходу через Border.',
          'Runbook доменів відмов з аналізом: (1) втрати Spine, (2) обриву Leaf MLAG Peer-Link та (3) ізоляції аплайнків Border Leaf.'
        ],
        gradingRubric: [
          {
            criterion: 'Дизайн eBGP Underlay/Overlay та Symmetric IRB',
            weight: '30%',
            expectation: 'Коректні унікальні ASN за RFC 7938 на Spine та кожну пару Leaf, RFC 5549 link-local піринг, `next-hop-unchanged` на Spine для EVPN та Symmetric IRB з єдиним L3VNI на VRF.'
          },
          {
            criterion: 'Детермінізм адресації, VNI та RD/RT',
            weight: '25%',
            expectation: 'Чітке розмежування `Loopback0` (Router-ID) і `Loopback1` (Anycast MLAG VTEP), детерміновані `10000+VLAN` L2VNI, `500xx` L3VNI та безколізійна схема `RD`/`RT`.'
          },
          {
            criterion: 'Стійкість MLAG і аналіз сценаріїв відмов',
            weight: '25%',
            expectation: 'Коректно моделює перехешування Spine ECMP, запобігання split-brain при втраті MLAG Peer-Link через OOB heartbeat, послідовність `reload-delay` та перемикання `0.0.0.0/0` на Border Leaf.'
          },
          {
            criterion: 'Border L3Out, ізоляція через NGFW та OOB телеметрія',
            weight: '20%',
            expectation: 'Гарантує між-VRF hairpin через NGFW на Border L3Out без витоків усередині фабрики, а також ізоляцію `VRF MGMT` для TerminAttr/CVP та CI/CD на базі AVD.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'Комутатори Spine (`AS 65100`) працюють на чистому eBGP IPv4/IPv6 Unnumbered underlay (`RFC 5549`) плюс eBGP `evpn` route-server із `next-hop-unchanged` та без VXLAN VTEP. Кожна пара MLAG (`LEAF-1A/1B` `AS 65101`, `LEAF-2A/2B` `AS 65102`, `BORDER-1/2` `AS 65103`) поділяє спільну Anycast VTEP-адресу на `Loopback1`, зберігаючи унікальні `Loopback0` Router-ID та `RD <Loopback0>:<VNI>`. East-West маршрутизація йде через Symmetric IRB зі спільними L3VNI (`50010` CORP, `50020` DMZ, `50030` PCI) та Anycast VARP (`00:1c:73:00:00:99`) на кожному Leaf. North-South та між-VRF інспекція проходять через Border Leaf `VRF-lite` eBGP до Active/Passive NGFW (`AS 65200`) і WAN (`AS 65300`), тоді як `VRF MGMT` ізолює OOB-телеметрію та MLAG heartbeat.',
          addressingMatrix: [
            'ASN: Spines=65100 | Leaf-1A/1B=65101 | Leaf-2A/2B=65102 | Border-1/2=65103 | NGFW-HA=65200 | WAN-Core=65300',
            'Loopback0 (Router-ID/eBGP EVPN): SPINE1=10.250.0.1/32, SPINE2=10.250.0.2/32, L1A=10.250.0.11/32, L1B=10.250.0.12/32, L2A=10.250.0.13/32, L2B=10.250.0.14/32, B1=10.250.0.21/32, B2=10.250.0.22/32',
            'Loopback1 (спільний MLAG Anycast VTEP): Leaf-1 Pair=10.250.1.11/32 | Leaf-2 Pair=10.250.1.12/32 | Border Pair=10.250.1.21/32 (унікальний VTEP на пару)',
            'CORP-VRF: L3VNI 50010 (RT 50010:50010) | VLAN 110 Web/App 10.10.10.0/24 -> L2VNI 10110 (RT 10110:10110) | VLAN 111 DB 10.10.11.0/24 -> L2VNI 10111',
            'DMZ-VRF: L3VNI 50020 (RT 50020:50020) | VLAN 210 Public-VIP-Backend 10.20.10.0/24 -> L2VNI 10210 | L3Out транзит до NGFW: 10.251.20.0/29',
            'PCI-VRF: L3VNI 50030 (RT 50030:50030) | VLAN 310 Cardholder-App 10.30.10.0/24 -> L2VNI 10310 | L3Out транзит до NGFW: 10.251.30.0/29',
            'OOB Управління (VRF MGMT): 10.254.0.0/24 (Mgmt1 комутаторів .11-.22, MLAG heartbeat peers, CVP/TerminAttr/Syslog .50-.55)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '=== ASCII ТОПОЛОГІЯ (2 SPINE · 4 LEAF · 2 BORDER LEAF · OOB) ===\n' +
            '          [WAN-CORE AS 65300]           [NGFW-HA AS 65200]\n' +
            '             |          |                  |          |\n' +
            '        (eBGP L3Out)    |             (VRF-lite eBGP per VRF)\n' +
            '             |          |                  |          |\n' +
            '          +-----+    +-----+            +--------+--------+ (MLAG Po2000)\n' +
            '          |BDR-1|====|BDR-2|------------+                 |\n' +
            '          +--+--+    +--+--+            |   100G/400G     |\n' +
            '             |  \\    /  |               |  eBGP RFC 5549  |\n' +
            '             |   \\  /   |               |  + EVPN Fabric  |\n' +
            '          +--+----+--+--+--+            |                 |\n' +
            '          |   SPINE-1   |  |  SPINE-2   |  (AS 65100)     |\n' +
            '          +--+----+--+--+--+------------+-----------------+\n' +
            '            / \\   / \\  \\ / \\   / \\\n' +
            '           /   \\ /   \\  X   \\ /   \\\n' +
            '    +------+----+--+  +-+----+-----+----+    [OOB SW-1/2 VRF MGMT]\n' +
            '    |LEAF-1A|LEAF-1B| |LEAF-2A|LEAF-2B |     10.254.0.0/24\n' +
            '    +---+---+---+---+ +---+---+---+----+     (Mgmt1 Heartbeat/CVP)\n' +
            '        | MLAG Po10 |     | MLAG Po20 |\n' +
            '     [Compute/Storage]  [PCI/DMZ Hosts]\n\n' +
            '=== ТРАСУВАННЯ МАРШРУТІВ (SYMMETRIC IRB & L3OUT) ===\n' +
            '1. Host-A (10.10.10.50, VLAN 110, CORP-VRF на LEAF-1A/1B) шле ARP -> VARP GW 10.10.10.1 (00:1c:73:00:00:99).\n' +
            '2. LEAF-1A/1B генерують EVPN Type-2 (MAC+IP 10.10.10.50/32, L2VNI 10110, L3VNI 50010, Router-MAC, Next-Hop 10.250.1.11) -> Spines (next-hop-unchanged) -> LEAF-2A/2B та BORDER-1/2.\n' +
            '3. East-West до Host-B (10.10.11.60, VLAN 111, CORP-VRF на LEAF-2): LEAF-1 інкапсулює пакет із зовнішнім VXLAN VNI=50010 (L3VNI!), внутрішній DMAC=LEAF-2 Router-MAC -> LEAF-2 декапсулює й маршрутизує в CORP-VRF до VLAN 111 Host-B.\n' +
            '4. North-South / між-VRF (CORP -> PCI): пакет іде за EVPN Type-5 (0.0.0.0/0 або 10.30.0.0/16 через VNI 50010, Next-Hop 10.250.1.21) -> BORDER-1/2 передає в CORP VRF-lite eBGP -> NGFW інспектує -> повертає в PCI VRF-lite eBGP.\n\n' +
            '=== 3 СЦЕНАРІЇ ВІДМОВ (SIMULATED ACCEPTANCE) ===\n' +
            '1. Втрата Spine (падіння SPINE-1): eBGP BFD скидає лінки до SPINE-1 за <300ms; ECMP перерозподіляє 100% потоків на SPINE-2; `show bgp evpn summary` без обриву control plane.\n' +
            '2. Втрата MLAG Peer-Link (падіння Po2000 на LEAF-1A/1B): Secondary бачить живий Primary через `VRF MGMT` heartbeat (0 split-brain!), переводячи порти Secondary в errdisable; Anycast VTEP 10.250.1.11 працює через Primary; `reload-delay mlag 300` захищає повернення після перезавантаження.\n' +
            '3. Ізоляція Border Leaf (втрата аплайнків NGFW/WAN на BORDER-1): BORDER-1 відкликає `0.0.0.0/0` Type-5 із EVPN; Leaves перемикають увесь North-South трафік на BORDER-2 VTEP 10.250.1.21 (`<1s` конвергенція BGP; `show vxlan config-sanity` пройдено).'
        }
      },
      'arch-juniper-evpn-campus-srx-mist': {
        title: 'Багатокорпусний кампус підприємства (Juniper EX4400/4650 EVPN-VXLAN + Mist Assurance + SRX MNHA)',
        roleFocus: 'Principal Campus & Security Architect · Juniper Mist & Junos EVPN',
        businessDrivers:
          'Модернізувати корпоративний кампус із 4 корпусів на єдину хмарно-керовану фабрику Mist AI Wired/Wi-Fi Assurance із комутацією Juniper EX4650/EX4400 EVPN-VXLAN і граничними firewall SRX4120 Multinode High Availability (MNHA), усунувши петлі Spanning Tree і крихкість Chassis Cluster ICL при динамічній Zero-Trust сегментації Corp, IoT і Guest VRF.',
        requirements: [
          'Розгорнути Edge-Routed Bridging (ERB) EVPN-VXLAN на ядрі/дистрибуції (`EX4650-48Y` Spine/Border) та комутаторах доступу (`EX4400-48MP` multi-gig PoE++ Leaf) із використанням `MAC-VRF` (`vlan-aware`) та Anycast IRB шлюзів.',
          'Підключити дволінійні шафи доступу, точки доступу Mist AP45/AP47 Wi-Fi 6E/7 і сервери через EVPN All-Active ESI-LAG (`esi` + LACP active) замість розтягнутого між корпусами Virtual Chassis.',
          'Інтегрувати Mist Wired Assurance, Wi-Fi Assurance, Mist Access Assurance (хмарний 802.1X EAP-TLS + RadSec `TCP/2083` + MAB/PSK профілювання IoT) і Marvis VNA (`SLE` метрики та автоматичний `dPCAP`).',
          'Впровадити граничні firewall Juniper SRX4120 Multinode High Availability (`MNHA`, `services high-availability` L3 ICL + BFD синхронізація сесій) для інспекції North-South та між-VRF трафіку (`CORP-VRF`, `IOT-VRF`, `GUEST-VRF`) через eBGP Type-5 стик.',
          'Забезпечити виділений позасмуговий менеджмент (`mgmt_junos` routing instance), zero-touch Mist provisioning (`outbound-ssh` / `mist-cloud`) та телеметрію NTP/Syslog.'
        ],
        constraints: [
          'Заборонені L2 fabric/control лінки Chassis Cluster між будівлями (MNHA зобовʼязана синхронізувати стан через маршрутизовані L3 канали між корпусами).',
          'Будівельні IoT-сенсори BMS та контролери СКУД не мають 802.1X-суплікантів і потребують MAC-автентифікації Mist Access Assurance із динамічним переведенням у `IOT-VRF` або Group-Based Policy (`GBP`).',
          'Перемикання кампусу при втраті одного EX4650 Spine або вузла SRX MNHA має завершуватися за `<1 секунду` без розриву активних дзвінків Teams/VoIP.'
        ],
        deliverables: [
          'Обґрунтування вибору кампусного ERB EVPN-VXLAN проти CRB включно зі стандартами портів `MAC-VRF` та `ESI-LAG`.',
          'Креслення топології та інтеграції SRX4120 MNHA із деталізацією Active/Backup синхронізації, BFD-перевірок і зон безпеки VRF.',
          'Специфікація шаблонів Mist Organization/Site Switch і WLAN із порогами SLE, політиками авто-діагностики Marvis Actions та RadSec/EAP-TLS.',
          'Матриця адресації, ASN, VNI, ESI для кампусу + чекліст приймання пілотної будівлі.'
        ],
        gradingRubric: [
          {
            criterion: 'Дизайн Junos ERB EVPN-VXLAN та ESI-LAG',
            weight: '30%',
            expectation: 'Коректно розділяє `EX4650` Spine/Border і `EX4400` ERB Leaves, застосовує `MAC-VRF` із симетричним Type-5 VRF-роутингом і унікальними 10-байтними `ESI` для all-active LAG.'
          },
          {
            criterion: 'SRX MNHA та між-VRF ізоляція безпеки',
            weight: '25%',
            expectation: 'Замінює старий Chassis Cluster на L3-маршрутизований SRX MNHA ICL + BFD failover, термінуючи `CORP`, `IOT` і `GUEST` VRF в окремих зонах безпеки без витоків у фабриці.'
          },
          {
            criterion: 'Mist Assurance, Access Assurance і телеметрія',
            weight: '25%',
            expectation: 'Проєктує шаблони Mist Campus, політики RadSec EAP-TLS + IoT MAB, діагностику кабелів/VLAN через Marvis та цільові показники SLE.'
          },
          {
            criterion: 'Відмовостійкість, OOB і операційне приймання',
            weight: '20%',
            expectation: 'Чиста ізоляція `mgmt_junos`, контроль MTU >= 9216 та вимірювані тести відмови Spine, лінку ESI-LAG і вузла SRX MNHA.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'У кожному корпусі ERB-листи `EX4400-48MP` підключаються двома 25G/100G аплайнками до кампусної пари `EX4650` Spine/Border під керуванням eBGP underlay (`AS 65110` Spine, унікальні `AS 65111+` на Leaf) та EVPN overlay (`MAC-VRF` + тенантні VRF `CORP-VRF`, `IOT-VRF`, `GUEST-VRF`). Шафи доступу та точки Mist AP використовують EVPN Type-1/Type-4 `ESI-LAG` без STP на рівні дистрибуції. Граничні `SRX4120` працюють у Junos MNHA поверх L3-маршрутизованих міжкорпусних інтерконектів (`ICL` + `BFD`), встановлюючи per-VRF eBGP із `EX4650` Border Leaf для інспекції між Corp, IoT, Guest та Інтернетом.',
          addressingMatrix: [
            'Underlay та EVPN Loopbacks: Lo0 10.250.10.0/24 | VTEP Loopbacks 10.250.11.0/24 | Spine AS 65110, Leaf AS 65111-65118',
            'CORP-VRF (L3VNI 50100): Корпуси 1-4 Corp VLAN 110-140 (10.10.10.0/24 - 10.10.40.0/24 -> L2VNI 10110-10140) | Voice 10.10.200.0/23',
            'IOT-VRF (L3VNI 50200): BMS/Камери/СКУД VLAN 210-220 (10.20.10.0/23 -> L2VNI 10210-10220, доступ лише до сервера BMS)',
            'GUEST-VRF (L3VNI 50300): Guest Wi-Fi VLAN 310 (10.30.0.0/22 -> L2VNI 10310, вихід лише в Інтернет через SRX MNHA)',
            'SRX MNHA: Active/Backup Node-1/2 L3 ICL 10.252.0.0/30 + BFD (100ms x 3) | OOB `mgmt_junos`: 10.254.10.0/24'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. EVPN Control & Data Plane: `show bgp summary` та `show evpn database` показують усі EX4400 Leaves в стані Established; маршрути Type-2 MAC/IP та Type-5 VRF розповсюджені коректно.\n' +
            '2. Відмовостійкість ESI-LAG: вимкнення одного 25G аплайнку на EX4400 -> масовий відклик Type-1 EAD перемикає потік на живий EX4650 Spine за <300ms із 0 втрачених VoIP-кадрів.\n' +
            '3. Перемикання SRX MNHA: `show chassis high-availability information` підтверджує `In-Sync`; плановий перехід MNHA зберігає активні сесії `IOT-VRF` і `CORP-VRF` без повторної автентифікації.\n' +
            '4. Mist Assurance & Access: консоль Mist показує Switch/AP `Connected`, Wired SLE Successful Connects >99.5%, RadSec EAP-TLS `Accept`, а IoT MAB привʼязано до `IOT-VRF`.'
        }
      },
      'arch-extreme-spbm-fabric-hospital': {
        title: 'Критично важливий медичний кампус: Extreme Fabric Connect (SPBM IS-IS, SMLT/vIST & Fabric Attach)',
        roleFocus: 'Principal Healthcare / OT Network Architect · Extreme Fabric Engine',
        businessDrivers:
          'Забезпечити детерміноване відновлення швидше ніж за секунду, нативний IP-мультикаст хірургії/PACS без PIM та «стелс»-сегментацію ядра для лікарні на 900 ліжок і центральної інженерної підстанції — ізолювавши біомедичну телеметрію життєзабезпечення, МРТ/КТ PACS, інженерну автоматизацію BMS OT та робочі станції EHR без Spanning Tree.',
        requirements: [
          'Побудувати без-IP SPBM IS-IS (`802.1aq` / `802.1ah`) ядро й рівень дистрибуції кампусу на Extreme Fabric Engine (`7520`/`5720` BCB/BEB) із подвійними Backbone VLAN (`B-VLAN 4051` Primary і `4052` Secondary) для active-active Equal-Cost Tree (`ECT`) ECMP балансування.',
          'Розгорнути `Virtual IST (vIST)` кластери SMLT на парах клінічних BEB дистрибуції для надійного двогомінгу медичних серверів та шаф доступу без вузького місця фізичного IST-лінку.',
          'Автоматизувати підключення шаф доступу й точок Wi-Fi через Switch Engine (`5420`/`5520`) та Extreme Wi-Fi 6E/7 у ролі клієнтів **Fabric Attach (FA)** з автентифікованими LLDP TLV (`fa message-authentication`) для динамічного привʼязування портів до 24-бітних `I-SID`.',
          'Забезпечити сувору мультитенантну ізоляцію клінічних контурів через **L3 VSN** (`MED-EHR`, `BIO-TELEMETRY`, `BMS-OT`, `CORP-ADMIN`, `GUEST`) на унікальних `I-SID` (`50010`–`50050`), **L2 VSN** для немаршрутизованої телеметрії та нативний **IP Multicast over SPB** (`igmp snoop` без PIM/RP) для відеохірургії/PACS.',
          'Інтегрувати ExtremeCloud IQ (`XIQ`) CoPilot AIOps + Universal ZTNA (`RadSec TCP/2083`) із локальною клінічною RADIUS-виживаністю та між-VRF інспекцією L3 VSN через периметровий NGFW.'
        ],
        constraints: [
          'Повна заборона Spanning Tree на всіх міжкомутаторних лінках фабрики (`NNI`); математичний захист від петель гарантується апаратним Reverse Path Forwarding Check (`RPFC`).',
          'Перемикання при обриві будь-якого магістрального волокна ядра або перезавантаженні BEB має вкладатися у `<200 ms`, щоб не переривати моніторинг пацієнтів і клінічний Wi-Fi-голос.',
          'Жодної прямої маршрутизації з IT у біомедичні чи OT-мережі (`MED-EHR` <-> `BIO-TELEMETRY` <-> `BMS-OT`): увесь між-VRF обмін інспектується дубльованими медичними NGFW на межі L3 VSN.'
        ],
        deliverables: [
          'HLD медичної фабрики Fabric Connect зі схемою Core BCB, пар дистрибуції `vIST/SMLT`, шаф Switch Engine Fabric Attach та меж клінічних NGFW для L3 VSN.',
          'Детермінований план 24-бітних `I-SID`, `B-VLAN`, `manual-area`, `nick-name` та `B-MAC` для всіх 5 госпітальних VRF і мультикаст-потоків операційних.',
          'Посібник із безпечного онбордингу brownfield-біомедицини та BMS із параметрами аутентифікації Fabric Attach, привʼязки MAC і локального виживання при втраті WAN/XIQ.',
          'План приймальних випробувань лікарні: розрив магістрального NNI (`<200 ms`), перезавантаження вузла `vIST` SMLT та тестування join/leave мультикасту без PIM.'
        ],
        gradingRubric: [
          {
            criterion: 'Control Plane SPBM IS-IS і подвійний B-VLAN ECMP',
            weight: '30%',
            expectation: 'Коректно проєктує єдиний протокол IS-IS SPBM (`4051/4052` B-VLAN, унікальні `nick-name` / `system-id`, нульові IP на NNI, усунення петель через RPFC).'
          },
          {
            criterion: 'Архітектура медичних/OT L2/L3 VSN і мультикасту',
            weight: '25%',
            expectation: 'Чітко ізолює `MED-EHR`, `BIO-TELEMETRY`, `BMS-OT` і `GUEST` в окремі `L3 VSN` `I-SID` з інспекцією на NGFW та нативним SPB IP-мультикастом без PIM.'
          },
          {
            criterion: 'Відмовостійкість vIST/SMLT і автоматизація Fabric Attach',
            weight: '25%',
            expectation: 'Грамотно конфігурує `vIST` SMLT поверх SPBM-ядра та автентифікований LLDP Fabric Attach на доступі з захистом `bpdu-guard` на UNI.'
          },
          {
            criterion: 'Клінічна безпека, автономія та телеметрія XIQ',
            weight: '20%',
            expectation: 'Доводить безперервність локальної телеметрії/голосу при втраті WAN, невидимість ядра для `traceroute` та відповідність вимозі `<200 ms`.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'Резервоване ядро (`CORE-BCB1/2`: 7520) і пари клінічної дистрибуції BEB (`DIST-A1/A2`, `DIST-B1/B2`: 5720) працюють на чистому Extreme Fabric Engine SPBM IS-IS (`manual-area 49.0010`, `B-VLAN 4051/4052`). Пари дистрибуції формують `Virtual IST (vIST)` SMLT через SPBM-фабрику для двогомінгу серверів та шаф. Комутатори доступу Switch Engine 5420 і точки Extreme Wi-Fi 6E/7 автоматично сигналізують VLAN-до-`I-SID` привʼязки через автентифікований LLDP **Fabric Attach**. Монітори пацієнтів, PACS, BMS OT та EHR залишаються в окремих VRF `L3 VSN` (`I-SID 50010–50050`), а між-VRF політики виконує кластер NGFW.',
          addressingMatrix: [
            'SPBM Underlay: Area 49.0010 | B-VLAN 4051 (непарні I-SID, ECT 1) і B-VLAN 4052 (парні I-SID, ECT 2) | Нульові NNI IP',
            'Nick-Names ядра/дистрибуції: CORE-BCB1=1.00.01, CORE-BCB2=1.00.02, DIST-A1=1.01.01, DIST-A2=1.01.02, DIST-B1=1.02.01, DIST-B2=1.02.02',
            'L3 VSN VRF: MED-EHR (I-SID 50010, 10.110.0.0/16) | BIO-TELEMETRY (I-SID 50020, 10.120.0.0/16) | BMS-OT (I-SID 50030, 10.130.0.0/16) | GUEST (I-SID 50040, 10.140.0.0/16)',
            'L2 VSN і мультикаст: Legacy Nurse-Call L2VSN (I-SID 10115) | Surgical-Video IGMP-SPB (I-SID 10120, без PIM/RP)',
            'OOB Управління (`VR-Mgmt`): 10.254.20.0/24 (XIQ IQAgent TCP/443 і RadSec TCP/2083)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Стан ядра SPBM: `show isis adjacencies` показує `UP` на всіх NNI; `show isis spbm` підтверджує активність B-VLAN 4051/4052 без IP-адрес на NNI-інтерфейсах.\n' +
            '2. vIST і Fabric Attach: `show virtual-ist` в стані `UP` через SPBM; `show fa elements` і `show fa assignment` підтверджують привʼязку Switch Engine і AP до `I-SID 50010/50020`.\n' +
            '3. Детерміноване відновлення: обрив основного 100G волокна NNI -> IS-IS LFA/ECMP сходиться за 42 ms (ціль `<200 ms`) без жодного втраченого пакета відеохірургії.\n' +
            '4. Стесл-ядро й аудит каналів: `traceroute` із `MED-EHR` не бачить проміжних BCB-хопів; трафік `GUEST` -> `BIO-TELEMETRY` заблоковано на клінічному NGFW.'
        }
      },
      'arch-fortios-global-sase-advpn2': {
        title: 'Глобальна багаторегіональна архітектура FortiGate 7.6 SD-WAN, ADVPN 2.0, FGCP HA та IKEv2 TCP/443 / ZTNA',
        roleFocus: 'Principal WAN & Security Architect · Fortinet FortiOS 7.6 & FortiManager',
        businessDrivers:
          'Стандартизувати 2 регіональні хаби ЦОД і 80 глобальних виробничих філій на базі FortiGate 7.6 Secure SD-WAN + ADVPN 2.0 динамічних міжфіліальних тунелів, FGCP Active/Passive NP7 кластерів, FortiManager 7.6 Workspace CI/CD та сучасного віддаленого доступу Dial-Up IKEv2 (TCP/443 + Entra ID SAML) + ZTNA Access Proxy із повною відмовою від SSL-VPN.',
        requirements: [
          'Розгорнути регіональні Dual-Hub кластери FortiGate у режимі FGCP Active/Passive HA (`FortiGate 1800F/900G` з апаратним NP7 offload, виділеними `ha1`/`ha2` + OOB `ha-mgmt`, `session-pickup enable`) у EMEA та AMER із підключенням двотранспортних філіальних FortiGate (`120G/200F`).',
          'Побудувати привʼязані до Loopback BGP-per-Overlay IPsec-тунелі (`IKEv2`, `AES256-GCM`) разом із Secure SD-WAN Performance SLA та **ADVPN 2.0** (`set advpn-select enable`, `set advpn-health-check`), щоб філії самостійно формували прямі тунелі через оптимальний WAN.',
          'Запровадити централізоване IaC/GitOps управління через FortiManager 7.6 ADOM, блокування режиму `Workspace`, Normalized Interfaces та Ansible/CI перевірку змін через `install-preview`.',
          'Реалізувати віддалений доступ FortiOS 7.6.3+ без SSL-VPN tunnel mode: **Dial-Up IKEv2 IPsec** (`transport tcp` порт `443` / авто-перехід з UDP `4500`) з автентифікацією **Entra ID SAML** + тегами стану пристрою **FortiClient 7.4.4+ EMS** і VIP-порталами **ZTNA Access Proxy** (`HTTPS`/`SSH`/`RDP`).',
          'Надсилати повні логи SD-WAN SLA, переходів ADVPN, подій FGCP HA і ZTNA posture-статусів до FortiAnalyzer 7.6 та корпоративної SIEM.'
        ],
        constraints: [
          'У цільовій конфігурації FortiOS 7.6.3+ повністю виключено SSL-VPN tunnel mode (видалено виробником у версії 7.6.3).',
          'Слухач IKEv2 TCP/443 та HTTPS/443 VIP для ZTNA Access Proxy мають бути привʼязані до окремих публічних IP-адрес (`VIP` / `secondary-IP`) для уникнення колізії сокетів на порту TCP/443.',
          'Усі оверлейні та клієнтські тунелі повинні підтримувати NP7/CP9 offload і примусовий TCP MSS clamping (`1350`) проти зависань великих TLS-пакетів.'
        ],
        deliverables: [
          'Глобальний HLD для Multi-Region SD-WAN, ADVPN 2.0 і віддаленого доступу із деталізацією FGCP HA Hub, топології BGP-per-Overlay та розділення публічних VIP.',
          'Матриця адресації, ASN, Loopback, тунельних підмереж і порогів SD-WAN Performance SLA.',
          'Специфікація конвеєра FortiManager 7.6 Workspace CI/CD та механізму відкату за ревізіями ADOM.',
          'Дизайн віддаленого доступу без SSL-VPN із мапінгом Entra ID SAML claims + тегів FortiClient EMS у політики IKEv2 TCP/443 та ZTNA Access Proxy.'
        ],
        gradingRubric: [
          {
            criterion: 'Дизайн ADVPN 2.0, BGP-per-Overlay та SD-WAN SLA',
            weight: '30%',
            expectation: 'Чисті loopback-оверлеї, Hub-політика BGP route-reflector із `route-map` SLA-спільнотами та ініційований на межі ADVPN 2.0 вибір найякіснішого shortcut-транспорту.'
          },
          {
            criterion: 'Віддалений доступ FortiOS 7.6.3+ (IKEv2 TCP/443 і ZTNA)',
            weight: '25%',
            expectation: 'Чисто виключає SSL-VPN, розділяє публічні IP для IKEv2 TCP/443 і ZTNA VIP та поєднує Entra SAML із тегами FortiClient 7.4.4+ EMS.'
          },
          {
            criterion: 'Дисципліна FGCP HA, NP7 Offload і MTU/MSS',
            weight: '25%',
            expectation: 'Задає FGCP `ha1`/`ha2` + OOB `ha-mgmt`, `session-pickup`, шифрування NP7 `aes256gcm` і `tcp-mss 1350` на всіх тунелях.'
          },
          {
            criterion: 'Управління FortiManager 7.6 CI і відкат',
            weight: '20%',
            expectation: 'Використовує блокування ADOM Workspace, normalized interfaces, CI dry-run перевірки `install-preview` і відкат за ревізією ADOM/flash.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'Хаби EMEA (`FRA-HUB1/2`) та AMER (`IAD-HUB1/2`) працюють на кластерах FGCP Active/Passive FortiGate 1800F, приймаючи подвійні DIA/MPLS-оверлеї (`H1-T1`, `H1-T2`) на Loopback-інтерфейси (`10.255.10.1-2`). Філії використовують зони SD-WAN FortiOS 7.6 з `advpn-select enable` і `advpn-health-check`, динамічно піднімаючи прямі NP7-прискорені тунелі ADVPN 2.0 через лінк із затримкою `<80 ms` та втратами `<1%`. Віддалені користувачі підключаються через FortiClient 7.4.4+ та Entra ID SAML до Dial-Up IKEv2 (`203.0.113.10:443` `transport tcp`), а корпоративні Web/SSH-додатки публікуються через ZTNA Access Proxy (`203.0.113.11:443`). FortiManager 7.6 Workspace CI контролює normalized interfaces та ревізійний відкат.',
          addressingMatrix: [
            'BGP ASN: EMEA Hub AS 65400 | AMER Hub AS 65401 | Філіальні Spokes AS 65410-65499 (або 4200000100+)',
            'Loopback і оверлеї: Hub Loopbacks 10.255.10.0/24 | Branch Loopbacks 10.255.20.0/24 | Overlay-1 (DIA) 10.200.0.0/16 | Overlay-2 (MPLS/5G) 10.201.0.0/16',
            'Розділення публічних VIP (без конфлікту TCP/443): Dial-Up IKEv2 TCP/443 = 203.0.113.10 | ZTNA Access Proxy TCP/443 = 203.0.113.11',
            'Пул клієнтів віддаленого доступу: 10.212.0.0/16 (зворотний маршрут через Hub BGP; TCP MSS 1350)',
            'OOB та HA-синхронізація: `ha-mgmt` 10.254.30.0/24 | FGCP `ha1`/`ha2` виділені 10G лінки | FortiManager/FortiAnalyzer 10.254.30.10-11'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. FGCP і Offload: `get sys ha status` підтверджує синхронізовані checksum (`Synchronized`); `diagnose npu np7 session-stats` фіксує активний offload IPsec.\n' +
            '2. Тунелі ADVPN 2.0: `diagnose sys sdwan health-check` проходить SLA; `diagnose vpn tunnel list` на Branch-A відображає динамічний `shortcut` тунель напряму до Branch-B через найкращий канал.\n' +
            '3. Віддалений доступ SAML і ZTNA: FortiClient 7.4.4+ проходить автентифікацію Entra SAML на `203.0.113.10:443` (`diagnose vpn ike gateway list` показує `tcp/443`, `eap` OK); політика ZTNA перевіряє EMS-тег на `203.0.113.11:443`.\n' +
            '4. Ворота FortiManager CI: блокування Workspace + `install-preview` без непередбачених видалень; ревізія ADOM `v7.6-golden` збережена для відкату за <5 хв.'
        }
      },
      'arch-k8s-cilium-hybrid-ngfw': {
        title: 'Корпоративна Bare-Metal і гібридна платформа Kubernetes: Cilium eBPF, BGP Control Plane, Gateway API та NGFW',
        roleFocus: 'Principal Cloud-Native & Network SRE Architect · Kubernetes, Cilium & PAN-OS',
        businessDrivers:
          'Усунути вузькі місця `kube-proxy` `iptables` O(n) і розростання анотацій NGINX Ingress у bare-metal та гібридних кластерах Kubernetes через стандартизацію на Cilium eBPF, анонсування VIP через Cilium BGP Control Plane, Kubernetes Gateway API v1.2, детермінований вихід через Cilium Egress Gateway у напрямку Active/Passive Palo Alto NGFW та безпетлевий гібридний Split-DNS.',
        requirements: [
          'Розгорнути Cilium 1.16/1.17 eBPF з `kube-proxy-replacement: true` (рівень сокетів cgroup `connect()` LB, tc/XDP datapath), безпекою на базі міток `CiliumIdentity`, політиками `CiliumNetworkPolicy` L3/L4/L7/DNS FQDN та спостережуваністю Hubble + алертами error-budget burn-rate у Prometheus.',
          'Налаштувати **Cilium BGP Control Plane** (`CiliumBGPClusterConfig`, `CiliumBGPPeerConfig`, `CiliumBGPAdvertisement`) з eBGP-пірингом до двох ToR-комутаторів Arista/Cisco для анонсу `/32` VIP із `LoadBalancerIPPool` та вузлових Pod CIDR.',
          'Впровадити **Kubernetes Gateway API v1.2** (`GatewayClass` `cilium`, `Gateway`, `HTTPRoute`, `GRPCRoute`, `TLSRoute`, `ReferenceGrant`) зі строгим розмежуванням RBAC між інфраструктурними шлюзами й маршрутами команд розробки без застарілого `Ingress`.',
          'Застосувати **Cilium Egress Gateway** (`CiliumEgressGatewayPolicy`) для привʼязки вихідного трафіку регульованих namespace (`pci-pay`, `erp-sync`) до виділених IP вузлів виходу, забезпечуючи детерміновані IP-правила і симетричне повернення на периметрових **Active/Passive Palo Alto PA-NGFW** (PAN-OS 11.1).',
          'Спроєктувати гібридний Split-DNS між CoreDNS умовним пересиланням (`corp.internal`), Infoblox / PA DNS Proxy та хмарними Private Resolvers без петель DNS або промахів проксі `toFQDNs`.'
        ],
        constraints: [
          'Фізичні SVI/транзитні VLAN на ToR-комутаторах повинні використовувати режим `loose` uRPF (не `strict`) при увімкненому DSR (`loadBalancer.mode: dsr`), або застосовувати `snat` на етапі впровадження.',
          'Увесь трафік між регульованими Pod (`pci-pay`) та зовнішніми API партнерів або локальними БД повинен залишатися на 100% симетричним через активну пару Palo Alto NGFW (`0` out-of-state TCP-дропів).',
          'MTU інтерфейсу Pod `veth` має математично відповідати MTU фізичної мережі (`1500` Native BGP, `1450` VXLAN, `1390` WireGuard+VXLAN) і налаштуванням зон NGFW.'
        ],
        deliverables: [
          'Наскрізна схема руху пакетів і ідентифікації: (1) Зовнішній клієнт -> ToR ECMP -> Gateway API `HTTPRoute` -> Pod, (2) East-West eBPF `CiliumIdentity` політика, (3) Pod -> `CiliumEgressGatewayPolicy` -> Palo Alto NGFW -> API партнера.',
          'Контракт Cilium BGP Control Plane і eBGP-пірингу ToR із `LoadBalancerIPPool`, graceful restart та перевіркою uRPF.',
          'Специфікація безпеки Gateway API v1.2 RBAC і `ReferenceGrant` на заміну старих анотацій `ingress-nginx`.',
          'План гібридного Split-DNS і спостережуваності Network SRE на базі Hubble та burn-rate алертів.'
        ],
        gradingRubric: [
          {
            criterion: 'Інженерія Cilium eBPF, KPR і BGP Control Plane',
            weight: '30%',
            expectation: 'Грамотно проєктує `kubeProxyReplacement`, `CiliumBGPClusterConfig` eBGP до двох ToR, анонси `/32` `LoadBalancerIPPool` та вимоги ToR `loose` uRPF / розрахунок MTU.'
          },
          {
            criterion: 'Мультикомандна архітектура Gateway API v1.2',
            weight: '25%',
            expectation: 'Відокремлює володіння інфраструктурними `Gateway` / TLS від розробницьких `HTTPRoute` за допомогою `ReferenceGrant`, охоплюючи canary-балансування та L7-політики.'
          },
          {
            criterion: 'Egress Gateway і симетрія потоків Palo Alto NGFW',
            weight: '25%',
            expectation: 'Застосовує детерміновані вихідні IP `CiliumEgressGatewayPolicy`, узгоджені з правилами Security/NAT на PA-NGFW, із симетричним поверненням і коректним HA failover.'
          },
          {
            criterion: 'Гібридний DNS, телеметрія Hubble і SRE-операції',
            weight: '20%',
            expectation: 'Запобігає петлям Split-DNS між CoreDNS та Infoblox, зберігає працездатність проксі `toFQDNs` і відстежує 5xx на Gateway та затримки DNS через Hubble burn-rate.'
          }
        ],
        referenceSolution: {
          hldSummary:
            'Bare-metal вузли Kubernetes працюють під Cilium eBPF у режимі Native Routing (`ipv4NativeRoutingCIDR: 10.244.0.0/16`, `kubeProxyReplacement: true`), де `CiliumBGPClusterConfig` піднімає eBGP (`AS 65200`) до двох ToR-комутаторів (`AS 65011/65012`). Вхідний трафік приходить через ToR ECMP `/32` `LoadBalancerIPPool` VIP (`198.51.100.64/26`) на Cilium Envoy `Gateway` (`Gateway API v1.2`) і маршрутизується в namespace додатків через `HTTPRoute` + `ReferenceGrant`. Вихідний трафік регульованих Pod (`namespace: pci-pay`) підпадає під `CiliumEgressGatewayPolicy` із фіксованим SNAT на виділених Egress-вузлах (`10.40.250.10/32`), гарантуючи однозначну атрибуцію в політиках Active/Passive Palo Alto NGFW та симетричне повернення, тоді як CoreDNS умовно пересилає `corp.internal` до Infoblox через NGFW DNS Proxy.',
          addressingMatrix: [
            'Kubernetes Pod CIDR: 10.244.0.0/16 (блок /24 на вузол) | Service ClusterIP CIDR: 10.96.0.0/12',
            'Анонсований через BGP LoadBalancerIPPool (VIP Gateway API): 198.51.100.64/26 (eBGP /32 ECMP до ToR)',
            'Underlay вузлів і Egress Gateway: вузли 10.40.10.0/24 | Виділені EgressGW SNAT IP: 10.40.250.10/32 та 10.40.250.11/32',
            'BGP ASN: ToR-1=65011, ToR-2=65012 | K8s Cluster Cilium BGP=65200 | Palo Alto NGFW HA=65210 (транзит 10.40.1.0/29)',
            'Бюджет MTU: фізичний Underlay 1500B (Native Routing Pod veth 1500B; або Jumbo 9000B -> 8950B при VXLAN)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Рівень eBPF і BGP: `cilium status` показує `KubeProxyReplacement: True`; `cilium bgp peers` і `cilium bgp routes advertised ipv4 unicast` підтверджують `/32` VIP на обох ToR.\n' +
            '2. Gateway API v1.2: `kubectl get gateway,httproute,referencegrant -A` показує `Programmed=True`; canary 90/10 працює без жодного старого обʼєкта Ingress.\n' +
            '3. Симетрія Egress Gateway -> NGFW: `cilium bpf egress list` зіставляє Pod `pci-pay` з `10.40.250.10`; PAN-OS Traffic Log фіксує стабільний `src=10.40.250.10` із 0 асиметричних дропів.\n' +
            '4. DNS і Hubble SRE: CoreDNS без петель пересилає `corp.internal` на Infoblox; `hubble observe --verdict DROPPED` не виявляє хибних блокувань `toFQDNs`.'
        }
      }
    },
    migrationProjects: {
      'mig-catalyst-3850-4500-to-c9k-svl': {
        title: 'Міграція Cisco Catalyst 3850/4500 -> Catalyst 9300/9500 StackWise Virtual (SVL)',
        sourcePlatform: 'Cisco Catalyst 4500X/4507R+E VSS (IOS-XE 3.x) та стеки доступу Catalyst 3850',
        targetPlatform: 'Cisco Catalyst 9500-48Y4C StackWise Virtual (IOS-XE 17.12 LTS) та стеки Catalyst 9300',
        scopeAndRisk:
          'Заміна EOL-пар дистрибуції 4500 VSS і стеків доступу 3850, що обслуговують 1 800 кінцевих точок кампусу, VoIP-телефони та IP-камери у 6 стояках будівлі. Основні операційні ризики: колізія LACP Partner System-ID під час паралельного переходу VSS-на-SVL, приховані зміни STP root bridge, несумісність старих оптичних модулів/UDLD та dual-active split-brain при помилці підключення лінків SVL+DAD.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Передміграційне обстеження, аудит оптики та стендова перевірка',
            scope: 'Інвентаризація, нормалізація конфігурацій, стендовий прогін',
            steps: [
              'Зібрати базові `show tech`, `show etherchannel summary`, `show spanning-tree root`, `show ip bgp/ospf neighbor`, `show interfaces transceiver` і таблиці MAC/ARP з усіх шаф 4500/3850.',
              'Перевірити наявні SFP/SFP+ трансівери за матрицею сумісності Cisco TMG; замінити застарілу/сторонню оптику 10G на модулі 25G/10G SFP28/SFP+ із підтримкою DOM.',
              'Розгорнути нову пару C9500-SVL на стенді: встановити цільовий образ IOS-XE 17.12.x, налаштувати `stackwise-virtual domain 10`, виділити подвійні `100G` лінки SVL (`Hu1/0/49-50`) + окремий `10G` лінк DAD fast-hello (`Te1/0/48`) та протестувати аварійне висмикування SVL-оптики.'
            ],
            exitCriteria: 'Стендова пара C9500-SVL демонструє перемикання <1с і чисте відновлення DAD; 100% VLAN, ACL, DHCP relay (`ip helper-address`) та 802.1X RADIUS шаблонів провалідовано.'
          },
          {
            wave: 'Wave 1',
            name: 'Паралельне розгортання ядра/дистрибуції та перемикання L3-транзиту',
            scope: 'Введення нової пари C9500-SVL поруч із 4500 VSS',
            steps: [
              'Змонтувати та обʼєднати пару C9500-SVL; підняти маршрутизований L3 P2P-транзит (`OSPF Area 0` / `BGP`) до firewall/WAN ядра із підвищеною початковою метрикою OSPF (`1000`), щоб жоден продакшн-трафік не пішов передчасно.',
              'Підготувати HSRP/SVI у стані `shutdown` або в тестовому VRF; перевірити шаблони LACP port-channel і `spanning-tree vlan 1-4094 priority 4096` (майбутній головний корінь, поки не активний).',
              'Виконати контрольовану міграцію L3-шлюзів у недільне вікно 02:00: загасити старі SVI на 4500, виконати `no shut` SVI на C9500-SVL, знизити вартість OSPF до `10`, оновити ARP на аплайнках і перевірити звʼязність East-West та WAN.'
            ],
            exitCriteria: 'Усі L3 SVI будівлі обслуговуються C9500-SVL; 100% сусідств OSPF/BGP у стані Full; нульові втрати на контрольних ping-зондах.'
          },
          {
            wave: 'Wave 2',
            name: 'Оновлення шаф доступу (3850 -> C9300) хвилями по стояках',
            scope: 'По 2 комутаційні шафи за нічне вікно',
            steps: [
              'Попередньо зібрати нові стеки C9300 у підготовчій кімнаті з точним мапінгом порт-у-VLAN/802.1X, експортованим зі старих конфігів 3850 Python-скриптом (перевіривши `aaa server radius dynamic-author` для всіх ISE PSN).',
              'Під час вікна переключити оптичні аплайнки з 4500 VSS на `mode active` LACP port-channel пари C9500-SVL (`Tw1/1/1` -> SVL-SW1, `Tw2/1/1` -> SVL-SW2), переконавшись у стані `P (Bundled)` за `show lacp neighbor` на обох шасі.',
              'Перекласти мідні патч-панелі RJ45 на підготовлений стек C9300; перевірити споживання PoE+ точками доступу/телефонами, таблиці DHCP snooping/DAI та проходження EAP-TLS і CoA через ISE.'
            ],
            exitCriteria: '100% портів шафи активні; `Po1(SU)` симетрично зібраний на SVL-SW1 та SW2; немає штормів STP TCN чи `%SW_MATM-4-MACFLAP_NOTIF`.'
          },
          {
            wave: 'Wave 3',
            name: 'Демонтаж застарілого 4500 VSS та фінальне загартування',
            scope: 'Фінальне прибирання та передача в експлуатацію',
            steps: [
              'Пересвідчитися, що на старому 4500 VSS не залишилося жодних активних MAC-адрес, OSPF-сусідів або ARP-записів.',
              'Підтвердити детермінований пріоритет кореня STP (`4096`) на C9500-SVL, активувати `bpduguard` / `loopguard` за замовчуванням та демонтувати тимчасові L2 транки між 4500 і C9500.',
              'Зберегти еталонні конфігурації в Git/Catalyst Center та оновити NetBox і дашборди моніторингу.'
            ],
            exitCriteria: 'Старий 4500 VSS безпечно знеструмлений; фінальний тест відмови аплайнків SVL-SW1 проходить із відновленням <1с.'
          }
        ],
        verificationGates: [
          'Gate 1 (Control Plane): `show stackwise-virtual link` і `dual-active-detection` ОБИДВА у стані `Up/Ready` до підключення першої шафи доступу.',
          'Gate 2 (Симетрія LACP): кожен нижній C9300 звітує про всі аплайнки у стані `(P)` під єдиним Partner System-ID.',
          'Gate 3 (Нуль петель): `show spanning-tree detail` фіксує нуль несподіваних Topology Change Notifications (TCN) протягом 15 хвилин після cutover.'
        ],
        rollbackPlan:
          'Утримувати застарілу пару 4500 VSS увімкненою з активним тимчасовим міждистрибуційним транком під час Wave 1/2: при критичній нестабільності L3/STP протягом 60 хвилин вимкнути SVI на C9500-SVL, підняти SVI на 4500 VSS і переключити аплайнки шаф назад у марковані порти 4500 за аркушем фізичної комутації 1:1.',
        commonFailureTraps: [
          'Використання `channel-group mode on` замість `lacp active` на вузлах SVL, що спричиняє мовчазний blackhole або петлю при відмові DAD.',
          'Ігнорування `udld aggressive` або полярності волокон на новій оптиці 25G/100G BiDi / SR4.',
          'Залишення старого 4500 у ролі STP Root Bridge через міграційний L2 транк, через що весь трафік C9300 петляє через старий 10G лінк 4500.'
        ]
      },
      'mig-fortigate-asa-to-panos-post-expedition': {
        title: 'Міграція FortiGate / Cisco ASA -> Palo Alto PAN-OS після завершення підтримки Expedition (EOL)',
        sourcePlatform: 'Cisco ASA 9.x (Policy Crypto-Maps та Object-Group ACL) / Fortinet FortiGate 6.x-7.x',
        targetPlatform: 'Пара HA Palo Alto PA-3420/5410 (PAN-OS 11.1) під керуванням Panorama',
        scopeAndRisk:
          'Перенесення периметрових firewall, 45 site-to-site IPsec VPN, 18 опублікованих DMZ VIP і ~1 400 застарілих L4 ACL правил на PAN-OS 11.1. КРИТИЧНИЙ КОНТЕКСТ 2025/2026: Palo Alto Expedition досяг End-of-Life (EOL) на початку 2025 року й більше не підтримується — сліпий імпорт старого XML або використання застарілих конвертерів Expedition породжує роздуті тіньові правила, зламану логіку Pre-NAT безпеки та відсутні App-ID контролі.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Чиста інвентаризація після EOL Expedition та автоматична Python-трансляція',
            scope: 'Очищення за лічильниками хітів, детермінована конвертація схеми (без Expedition)',
            steps: [
              'Експортувати очищені конфіги ASA/FortiGate та 90-денну статистику hit-count; вилучити мертві правила (0 спрацювань за 90 днів) і дублікати object-groups (~35–45% скорочення бази ще до трансляції).',
              'Застосувати детермінований парсер Python/YAML + `pan-os-python` / Terraform (`panos` provider) для перекладу обʼєктів і чистих L4 правил у staging Device Group в Panorama — явно розділяючи ASA NAT0 / FortiGate VIP на пару окремих правил NAT і Pre-NAT Security Policy в PAN-OS.',
              'Запустити автоматизований CI-лінт політик: перевірити, що кожен DNAT VIP (`203.0.113.x`) має відповідне Pre-NAT правило безпеки (`destination 203.0.113.x`, `to-zone DMZ`), і перетворити кожен ASA crypto-map ACL на явні IKEv2 Proxy-ID або плановий VTI.'
            ],
            exitCriteria: '100% активних правил, VIP і VPN-тунелів чисто представлені у провалідованому candidate config в Panorama без тіньових або сирітських обʼєктів.'
          },
          {
            wave: 'Wave 1',
            name: 'Прогін HA, зональна телеметрія та безризиковий пілот VPN/VIP',
            scope: 'Лабораторна перевірка й пілотні тунелі / контрольний VIP',
            steps: [
              'Розгорнути Active/Passive HA на PA-3420 з виділеними HA1 + HA1-Backup (MGT) + HA2 + HA2-Keepalive; перевірити примусове перемикання ролей.',
              'Мігрувати 2 некритичні партнерські IPsec-тунелі спершу (`tunnel.x` MTU `1400`, TCP MSS `1350`), перевіривши Phase 2 Proxy-ID і проходження великих DF-пакетів.',
              'Опублікувати контрольний DMZ VIP на вільній публічній IP та прогнати `test nat-policy-match` + `test security-policy-match` + перевірку симетрії hairpin SNAT / Split-DNS.'
            ],
            exitCriteria: 'Перемикання HA займає <2с із 0 втрат сесій; пілотні VPN та DNAT VIP успішно проходять зовнішній і внутрішній кампусний доступ.'
          },
          {
            wave: 'Wave 2',
            name: 'Перемикання L3 периметра (початковий L4 портовий паритет)',
            scope: 'Вікно вихідного дня — спочатку детермінований L4 паритет',
            steps: [
              'Залишити початкову політику безпеки у строго обмежених L4 TCP/UDP портах (`application any` + явні `service` обʼєкти + логування + Threat Profiles) на перші 7 днів, щоб особливості класифікації App-ID не заблокували критичні додатки під час L3-перемикання.',
              'Вимкнути транзитні порти старого ASA/FortiGate, очистити ARP/BGP на суміжному обладнанні та підняти L3-інтерфейси HA PAN-OS із BGP/OSPF сусідствами.',
              'Перевірити всі 18 DMZ VIP, вихідні NAT DIPP пули в Інтернет, GlobalProtect/VPN-тунелі та надходження логів у SIEM Syslog.'
            ],
            exitCriteria: '100% продакшн-додатків підтверджено; нуль неочікуваних блокувань `interzone-default` у Traffic Logs Panorama.'
          },
          {
            wave: 'Wave 3',
            name: 'Етапне впровадження App-ID, Policy Optimizer і демонтаж спадщини',
            scope: 'Дні 7–30 після cutover: посилення Zero-Trust контролю',
            steps: [
              'Використати Panorama Policy Optimizer (телеметрія `Apps Seen` за 14–30 днів) для ітеративного переведення L4-правил у суворий формат App-ID + `application-default`.',
              'Увімкнути SSL Forward Proxy / Inbound Inspection на погоджених категоріях без certificate pinning і доналаштувати профілі Threat/WildFire/URL Filtering.',
              'Заархівувати конфігурації старих ASA/FortiGate згідно з політикою зберігання та вимкнути застаріле обладнання.'
            ],
            exitCriteria: '>95% дозволених правил працюють із точним App-ID + `application-default`; старі пристрої виведені з експлуатації.'
          }
        ],
        verificationGates: [
          'Gate 1 (Передпродакшн-симуляція): кожне правило DNAT підтверджене через `test security-policy-match` із Pre-NAT IP та Post-NAT Zone.',
          'Gate 2 (Паритет VPN): 100% перенесених Phase 2 Proxy-ID фіксують двосторонній трафік encap/decap без `TS_UNACCEPTABLE` чи фрагментаційних дропів PMTUD.',
          'Gate 3 (Готовність HA): `show high-availability all` підтверджує статус `Synchronized` і `Complete` синхронізації стану HA2 перед Wave 2.'
        ],
        rollbackPlan:
          'Утримувати стару пару ASA/FortiGate увімкненою з інтерфейсами у `shutdown` (кабелі залишені в сусідніх портах комутатора) протягом 72 годин після Wave 2: відкат вимагає загасити L3-порти PAN-OS, підняти інтерфейси старого firewall та очистити ARP ядра/ISP (`<15 хв` RTO).',
        commonFailureTraps: [
          'Спроба запускати непідтримуваний Palo Alto Expedition замість чистого рефакторингу через Python/Panorama, що переносить тисячі зламаних або мертвих правил.',
          'Пряме перенесення правил для не-central NAT FortiGate VIP у політику безпеки PAN-OS із внутрішнім `192.168.x.x` post-NAT сервером замість Pre-NAT публічного VIP.',
          'Увімкнення суворого App-ID (`application-default`) одночасно з апаратною L3-заміною у Day-0, створюючи некерований подвійний вектор діагностики.'
        ]
      },
      'mig-cisco-wlc-ise-to-aruba-aos10-cppm': {
        title: 'Міграція Cisco AireOS/9800 WLC & ISE -> HPE Aruba AOS-10 / ClearPass',
        sourcePlatform: 'Cisco 9800-CL / AireOS 5520 WLC + Cisco AP-2802/9120 + Cisco ISE 3.1',
        targetPlatform: 'Aruba AP-635/655 (AOS-10.6 під керуванням Aruba Central) + кластер HPE Aruba ClearPass 6.11',
        scopeAndRisk:
          'Перехід 12 регіональних офісів і 4 складів (~650 AP, 8 000 корпоративних ноутбуків/планшетів/сканерів) із бездротової інфраструктури Cisco + ISE на Aruba AOS-10 + ClearPass зі збереженням безперебійної довіри до машинних сертифікатів 802.1X EAP-TLS та уникненням одночасного збою дротової й бездротової мережі.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Узгодження довіри PKI, кластер ClearPass і підготовка CoA на комутаторах',
            scope: 'Фундамент ідентичності та комутації без впливу на користувачів',
            steps: [
              'Розгорнути кластер ClearPass Publisher/Subscriber; імпортувати ідентичні ланцюжки Enterprise Root/Intermediate CA та встановити сертифікати RADIUS-сервера, яким довіряють наявні профілі GPO Wi-Fi у Windows/macOS/Android (точна відповідність очікуваним SAN/CN!).',
              'Відтворити політики авторизації ISE у ClearPass Enforcement Profiles/Policies; перевірити сумісність RADIUS CoA (`UDP/3799` проти `1700`) на наявних комутаторах Catalyst і Aruba CX.',
              'Налаштувати співіснування через Cisco 9800 WLC або RADIUS-проксі ClearPass, щоб і Cisco, і Aruba AP чисто автентифікувалися через ClearPass під час поетапної заміни майданчиків.'
            ],
            exitCriteria: 'Пілотні ноутбуки проходять EAP-TLS проти ClearPass із чинними машинними сертифікатами AD CS без спливаючих вікон чи попереджень суплікантів.'
          },
          {
            wave: 'Wave 1',
            name: 'RF-калібрування AOS-10 у Central та пілотне розгортання на поверсі',
            scope: 'Один поверх / пілотний складський прохід',
            steps: [
              'Імпортувати плани поверхів Ekahau в Aruba Central; налаштувати AOS-10 Bridge/Mixed SSID із колишніми іменами (`Corp-Secure`, `Guest-Portal`, `WH-Corp`), піднявши min basic rate 5/6 GHz до `12/24 Mbps`, обмеживши потужність ARM (`9-15 dBm`) та увімкнувши `802.11k`, `802.11v` і `OKC` (перевіривши `802.11r FT-over-Air` окремо зі сканерами Zebra).',
              'Перевірити бюджет PoE+ / 802.3bt і налаштування транкових VLAN (`native mgmt`, `tagged corp/guest`) під нові AP-635; замінити AP на пілотному поверсі поза піковою зміною.',
              'Провести ходові тести роумінгу й перевірити події `EAP-TLS` + `CoA` у ClearPass Access Tracker.'
            ],
            exitCriteria: 'Клієнти перемикаються на рівні `-67 dBm` за `<50 ms`; нуль запитів сертифіката; 100% `ACCEPT` + CoA у ClearPass Access Tracker.'
          },
          {
            wave: 'Wave 2',
            name: 'Почергові хвилі заміни AP по регіональних майданчиках',
            scope: '1–2 офіси або 1 склад за вихідні',
            steps: [
              'Попередньо завести нові Aruba AP у групи сайтів у Central із призначеними іменами, статичним/резервованим DHCP менеджменту та перевіреними поверховими RF-профілями.',
              'Виконувати фізичну заміну AP по цілих поверхах/зонах (не допускаючи тривалої одночасної роботи сусідніх Cisco та Aruba AP з ідентичним SSID на перетинних каналах через несумісність ключів роумінгу!).',
              'Перевірити 100% онлайн-статус AP в Aruba Central, кількість сесій у ClearPass, заповнення пулів DHCP і якість голосу на сканерах/VoIP.'
            ],
            exitCriteria: 'Майданчик на 100% переведено на Aruba AP + ClearPass RADIUS; у радіоефірі обʼєкта не лишилося старих точок Cisco.'
          },
          {
            wave: 'Wave 3',
            name: 'Переключення дротового NAC комутаторів (ISE -> ClearPass) і демонтаж',
            scope: 'Переведення дротового 802.1X/MAB та виведення ISE/9800',
            steps: [
              'Переключити RADIUS server groups на дротових комутаторах Catalyst/Aruba CX по будівлях з IP ISE на VIP/вузли ClearPass (перевіривши `radius-dyn-authorization`, `port 3799` і ключ CoA).',
              'Відстежувати ClearPass Access Tracker на предмет принтерів/камер із MAB без правил профілювання; доналаштувати ClearPass Profiler.',
              'Демонтувати Cisco 9800 WLC та вузли ISE PSN після 30 днів із нульовим RADIUS-трафіком на них.'
            ],
            exitCriteria: 'Весь дротовий і бездротовий NAC консолідовано в ClearPass; старі Cisco WLC/ISE чисто виведено з експлуатації.'
          }
        ],
        verificationGates: [
          'Gate 1 (Неперервність сертифікатів): наявні пристрої підключаються до ClearPass без зміни довірених кореневих ЦС або запитів пароля користувача.',
          'Gate 2 (Радіо-співіснування): жоден поверх не залишається поділеним 50/50 між Cisco та Aruba AP на тому самому 802.1X SSID під час робочої зміни.',
          'Gate 3 (Життєвий цикл CoA): перекидання порту з карантину в продакшн через CoA успішно спрацьовує як на дротових комутаторах, так і на точках/шлюзах Aruba AOS-10.'
        ],
        rollbackPlan:
          'Під час Wave 2 заміни по будівлях зберігати промарковані за портами/місцями старі Cisco AP і активну конфігурацію Cisco 9800 WLC: при критичній несумісності драйверів клієнтів (наприклад, збоях старих сканерів) вимкнути порти нових Aruba AP (`shut` на PoE-порті) й перепідключити марковані Cisco AP до старого WLC VLAN (`<60 хв` відновлення).',
        commonFailureTraps: [
          'Використання на ClearPass сертифіката RADIUS з іншим CN/SAN, ніж вимагають політики `Validate Server Certificate` у GPO Windows/macOS — це викликає 100% мовчазну відмову суплікантів під час cutover.',
          'Паралельна робота Cisco і Aruba AP в одному приміщенні з однаковим SSID (клієнти зривають швидкий роумінг через несумісні ієрархії ключів PMKID/FT між WLC та AOS-10).',
          'Сліпе ввімкнення `802.11r FT-over-DS` для старих складських сканерів штрих-кодів без перевірки прошивки.'
        ]
      },
      'mig-catalyst-to-juniper-ex-mist': {
        title: 'Міграція Cisco Catalyst C3850/C9300 -> Juniper EX4100/EX4400 і Mist Wired/Access Assurance',
        sourcePlatform: 'Стеки доступу Cisco Catalyst 3850/9300 (IOS-XE, Rapid-PVST+, Cisco ISE)',
        targetPlatform: 'Juniper EX4100/EX4400 (Junos OS 23.4+, EVPN-VXLAN / VC, Mist Wired & Access Assurance)',
        scopeAndRisk:
          'Мігрувати 24 кампусні шафи доступу (~2 200 кінцевих пристроїв, точок Wi-Fi, IP-телефонів і PoE-камер) зі стеків Cisco Catalyst та ISE на керовані через Mist комутатори Juniper EX4100/EX4400 і Mist Access Assurance. Основні ризики: несумісність per-VLAN BPDU Rapid-PVST+ зі стандартним Junos RSTP/VSTP, паритет бюджетів PoE++ і швидкостей портів, розбіжність портів RADIUS CoA (`1700` проти `3799`) і відхилення SAN сертифіката EAP-TLS.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Обстеження, автоматизація мапінгу портів і паритет Mist Access Assurance',
            scope: 'Інвентаризація, аудит оптики/PoE та узгодження довіри PKI',
            steps: [
              'Вивантажити Cisco Catalyst `show running-config`, `show cdp neighbors`, `show power inline` і `show authentication sessions` у детермінований Python-парсер для мапінгу кожного порту в Mist Switch Port Profiles.',
              'Провести аудит оптики 10G/25G та потужності PoE++ у кожній шафі; підготувати Juniper EX4100/EX4400 із ідентичним ланцюжком Enterprise CA та параметрами RadSec (`TCP/2083`) / RADIUS CoA (`UDP/3799`), яким довіряють супліканти EAP-TLS.',
              'Створити шаблони Mist Organization/Site Switch Templates (`Dynamic Port Configuration`, `LLDP-MED` Voice VLAN TLV, `storm-control`, `bpdu-block-on-edge` і позасмуговий `mgmt_junos`).'
            ],
            exitCriteria: '100% профілів портів Catalyst перенесено в Mist Switch Templates; стендовий EX4400 проходить EAP-TLS, MAB, CoA bounce та завантаження телефонів по LLDP-MED без запитів до користувача.'
          },
          {
            wave: 'Wave 1',
            name: 'ZTP-онбординг у Mist, LACP аплайнки до ядра та гігієна межі STP',
            scope: 'Хмарне підключення, стик із ядром і прогін пілотної шафи',
            steps: [
              'Зареєструвати комутатори EX4100/EX4400 у Mist за QR/Claim Code та завантажити у staging VLAN (`TCP/443` / `TCP/2200` до Mist Cloud) для автоматичного отримання цільової Junos OS і шаблонної конфігурації.',
              'Налаштувати аплайнки LACP `mode active` (`ESI-LAG` або Virtual Chassis) та детерміновану сумісність STP (`vstp` per-VLAN сумісність ТІЛЬКИ на тимчасових міграційних транках до ядра Catalyst або чистий L3-роутинг на межі).',
              'Переключити 1 пілотну некритичну шафу в неробочий час; перевірити метрики Mist Wired SLE (`Throughput`, `Successful Connects`, `Switch Health`) і діагностику кабелів/VLAN у Marvis Actions.'
            ],
            exitCriteria: 'Пілотний стек EX4400 онлайн у Mist; LACP active зібрано на обох вузлах ядра; нуль штормів STP TCN або помилок missing-VLAN у Marvis.'
          },
          {
            wave: 'Wave 2',
            name: 'Почергові хвилі заміни шаф доступу (EAP-TLS, Voice та IoT)',
            scope: 'По 2–3 комутаційні шафи за нічне вікно',
            steps: [
              'Попередньо змонтувати й промаркувати нові стеки EX4100/EX4400 за картою перекросування патч-панелей RJ45 1:1; перевірити `dhcp-snooping`, `dynamic-arp-inspection` і правила Dynamic Port Assignment.',
              'Під час вікна переключити оптичні аплайнки на LACP port-channel ядра, перенести мідні патч-корди та підтвердити подачу живлення PoE+ на AP, СКУД та IP-телефони.',
              'Перевірити живі події в Mist Access Assurance: клієнти EAP-TLS потрапляють у `Corp`, телефони отримують Voice VLAN через `LLDP-MED`, а старі принтери автентифікуються за MAB.'
            ],
            exitCriteria: '100% портів шафи автентифіковано (`Wired Successful Connects > 99.5%`); немає неврахованих MAC або перевантаження бюджету PoE.'
          },
          {
            wave: 'Wave 3',
            name: 'Загартування STP, демонтаж ISE і передача в експлуатацію під Marvis',
            scope: 'Фінальне очищення та перехід у штатну експлуатацію',
            steps: [
              'Прибрати тимчасові прошарки сумісності `vstp` Cisco після виведення старих лінків Catalyst; закріпити стандартний `rstp` + `edge` + `bpdu-block-on-edge` на всіх клієнтських портах.',
              'Перевести залишковий дротовий RADIUS accounting/CoA зі старого Cisco ISE на Mist Access Assurance / RadSec і підтвердити 14 днів чистої телеметрії.',
              'Знеструмити застаріле обладнання C3850/C9300, заархівувати конфіги в Git та увімкнути автоматичні сповіщення Marvis про TDR-пошкодження кабелів і відсутні VLAN.'
            ],
            exitCriteria: 'Усі 24 шафи декларативно керуються в Mist; старі Catalyst виведені з продакшну; базовий профіль Marvis SLE зелений.'
          }
        ],
        verificationGates: [
          'Gate 1 (Готовність PKI і CoA): стендовий EX4400 автентифікує доменні ноутбуки через Mist Access Assurance / RadSec із 0 помилок сертифіката GPO та коректно виконує CoA port bounce.',
          'Gate 2 (Цілісність STP і LACP): `show lacp interfaces` показує `Collecting Distributing` на всіх аплайнках, а `show spanning-tree bridge` — 0 несанкціонованих змін кореня.',
          'Gate 3 (Ворота Mist Wired SLE): переключена шафа тримає `Successful Connects > 99%` і `Switch Health > 99%` протягом 48 годин перед наступною хвилею.'
        ],
        rollbackPlan:
          'Тримати змонтовані старі стеки Catalyst 3850/9300 вимкненими з промаркованими 1:1 кабелями поруч у стійці 72 години після кожної хвилі: при непереборній несумісності NAC чи IoT відключити аплайнки EX, повернути марковані лінки на Cisco та подати живлення (`<45 хв` RTO).',
        commonFailureTraps: [
          'Зʼєднання Junos зі стандартним single-instance `rstp` і транків Cisco Rapid-PVST+ для VLAN, відмінних від VLAN 1, через що Cisco BPDU у VLAN 10/20/30 проходять прозоро або блокують порти.',
          'Забуті профілі `persistent-mac` або `VoIP` `lldp-med` у Mist/Junos, через що настільні телефони застрягають в неавтентифікованому data VLAN.',
          'Невідповідність порту RADIUS CoA (`Cisco 1700` проти `RFC 5176 3799`) або відсутність привʼязки source-address до `mgmt_junos` routing-instance для RADIUS.'
        ]
      },
      'mig-nexus-vpc-to-arista-evpn': {
        title: 'Міграція ЦОД Cisco Nexus vPC VLAN/HSRP -> Arista EOS MLAG та EVPN-VXLAN Leaf-Spine',
        sourcePlatform: 'Ядро/доступ Cisco Nexus 9000/5000 vPC (NX-OS, класичні L2 VLAN, HSRP, Rapid-PVST+)',
        targetPlatform: 'Arista EOS 4.32+ (2-Spine · MLAG Leaf · Border Leaf EVPN-VXLAN Symmetric IRB, VARP, AVD)',
        scopeAndRisk:
          'Перенесення 350 двогомінгових гіпервізорів, СГД і серверів БД зі старого Nexus vPC + HSRP на нову фабрику Arista EOS Leaf-Spine EVPN-VXLAN без багатогодинного простою додатків. Головні ризики: одночасний конфлікт подвійного шлюзу active/active між Nexus HSRP та Arista VARP, перехоплення кореня STP через тимчасовий L2 міст та обрізання VXLAN MTU на старих 1500B лінках.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Аудит топології NX-OS, моделювання Arista AVD і прогін паралельного пода',
            scope: 'Експорт станів, CI-перевірка AVD та офлайн-тестування відмов',
            steps: [
              'Експортувати з Nexus `show vpc`, `show hsrp all`, `show mac address-table`, `show ip arp` та реєстр VLAN/SVI в NetBox; перевірити наскрізний MTU `9216` на новій кабеліровці Spine/Leaf/Border.',
              'Згенерувати YAML-конфігурації Arista AVD (`eos_designs`) для паралельної фабрики 2-Spine + 4-Leaf + 2-Border EVPN-VXLAN (Symmetric IRB, Anycast VARP, `VRF MGMT`); перевірити в CI/Batfish і прогнати на обладнанні.',
              'Зімітувати втрату Spine, обрив MLAG Peer-Link та ізоляцію Border Leaf на непідключеному Arista-поді (`show vxlan config-sanity`, `show mlag`, `show bgp evpn summary`).'
            ],
            exitCriteria: 'Паралельна фабрика Arista EVPN-VXLAN проходить 100% `config-sanity` і сценаріїв відмов без впливу на продакшн.'
          },
          {
            wave: 'Wave 1',
            name: 'Контрольована гігієна L2-розтягування та ізоляція межі STP',
            scope: 'Тимчасовий L2-інтерконект Border-to-Nexus і передпірінгова підготовка L3',
            steps: [
              'Підняти маршрутизований L3 eBGP-піринг від Arista Border Leaf до периметрового NGFW/WAN ядра (початково з подовженим AS-Path prepend, щоб Arista не перехоплювала вхідний North-South трафік).',
              'Підключити тимчасовий резервований `LACP active` L2-транк між `BORDER-1/2` MLAG та Nexus vPC (`mtu 9216`, `storm-control broadcast 5%`) зі строгим захистом межі STP (`spanning-tree bpdufilter enable` / ізоляцією кореня, щоб Nexus залишався коренем лише для немігрованих портів без передачі TCN в EVPN).',
              'Підготувати цільові SVI/VARP шлюзи Arista у стані `shutdown` та провалідувати вивчення MAC через EVPN Type-2 на контрольному тестовому VLAN.'
            ],
            exitCriteria: 'Контрольний VLAN коректно обмінюється MAC між Nexus vPC <-> Arista EVPN Type-2; нуль штормів STP TCN чи широкомовних сплесків.'
          },
          {
            wave: 'Wave 2',
            name: 'Переключення серверів та атомарна міграція шлюзів HSRP -> VARP',
            scope: 'Хвилі по кластерах додатків і детерміноване перемикання L3-шлюзу',
            steps: [
              'Переключити сервери по стійках/кластерах з порт-ченелів Nexus vPC на підготовлені MLAG порт-ченели Arista Leaf (`lacp mode active`), перевіривши активність обох лінків NIC.',
              'Коли >=80% (або 100%) серверів VLAN уже переведено на Arista Leaf, виконати атомарний перехід L3-шлюзу в 15-хвилинне вікно: `shutdown` HSRP SVI на Nexus, негайно `no shutdown` VARP SVI на Arista (`ip virtual-router address`) і зняти AS-Path prepend на Border Leaf для прийому North-South трафіку через Arista.',
              'Ініціювати gratuitous ARP / `clear arp` де потрібно та підтвердити East-West Symmetric IRB і стан сесій на NGFW.'
            ],
            exitCriteria: 'Усі мігровані VLAN термінують шлюзи на Arista Anycast VARP; нуль конфліктів MAC/IP шлюзу; 100% працездатність сервісів.'
          },
          {
            wave: 'Wave 3',
            name: 'Розрив тимчасового L2-розтягування, демонтаж Nexus і фінальний аудит',
            scope: 'Ліквідація L2-мосту та фіксація цільового стану фабрики',
            steps: [
              'Переконатися у відсутності живих серверних MAC або активних SVI на старому Nexus vPC.',
              'Вимкнути й фізично демонтувати тимчасовий L2-транк між Border Leaf та Nexus, прибравши тимчасові винятки `bpdufilter` і закріпивши `bpduguard` на серверних портах.',
              'Знеструмити обладнання Nexus, зберегти фінальні базові конфіги в Arista AVD + CloudVision та виконати контрольний аудит `show vxlan config-sanity`.'
            ],
            exitCriteria: 'Тимчасове L2-розтягування повністю прибрано; Nexus vPC вимкнено; `show vxlan config-sanity` без жодної помилки.'
          }
        ],
        verificationGates: [
          'Gate 1 (Паралельна валідність): `show vxlan config-sanity` видає `0` помилок і `show mlag` у стані `Active/Connected` до підключення L2-транку у Wave 1.',
          'Gate 2 (Єдиний активний шлюз): автоматизована перевірка підтверджує, що Nexus HSRP SVI перейшов у `down` ДО активації Arista VARP SVI у кожному VLAN.',
          'Gate 3 (Гігієна L2-розтягування): сумарний BUM-трафік на тимчасовому L2-транку не перевищує `<5%` без жодного флепінгу MAC (`%MLAG-4` / `%ETH-4`).'
        ],
        rollbackPlan:
          'Поки тимчасовий L2-транк Border-to-Nexus активний у Wave 2, відкат шлюзу для VLAN займає `<5 хв`: вимкнути Arista VARP SVI, підняти Nexus HSRP SVI та повернути AS-Path prepend на Border Leaf. Окремі сервери повертаються у марковані порти Nexus vPC за `<20 хв`.',
        commonFailureTraps: [
          'Активація Arista VARP `ip virtual-router address` на підмережі, де ще працює Nexus HSRP через L2-міст — миттєва гонка ARP та blackhole.',
          'Залишення стандартного `1500B` MTU на тимчасовому L2-транку Border-to-Nexus при роботі серверів із jumbo (`9000B`) або ігнорування `bpduguard`/`bpdufilter`.',
          'Відсутність `reload-delay mlag` на Arista MLAG Leaf, через що сервери шлють трафік в ізольований Leaf до сходження eBGP EVPN після перезавантаження.'
        ]
      },
      'mig-traditional-vlan-to-extreme-spbm': {
        title: 'Міграція традиційного Spanning-Tree / VLAN кампусу -> Extreme Fabric Connect (SPBM IS-IS + SMLT + Fabric Attach)',
        sourcePlatform: 'Застаріла багаторівнева комутація Spanning-Tree (RSTP/MSTP) і статичні транки VLAN',
        targetPlatform: 'Extreme Fabric Engine 9.x (SPBM IS-IS, подвійний B-VLAN, vIST SMLT, L2/L3 VSN) + Switch Engine Fabric Attach',
        scopeAndRisk:
          'Трансформувати кампус із 12 будівель, що потерпає від перерахунків Spanning Tree, ручного розростання транкових VLAN у 40+ шафах і повільного перемикання PIM-мультикасту, на автоматизований кампус Extreme Fabric Connect SPBM IS-IS. Критичні ризики: утворення прихованої зовнішньої L2-петлі при стикуванні SPB L2VSN із STP-кільцем, розбіжність `B-VLAN`/`manual-area` та конфлікти неавтентифікованого Fabric Attach.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Обстеження STP/VLAN/мультикасту, план I-SID і стендова перевірка SPBM',
            scope: 'Аудит топології, проєктування 24-бітних I-SID та перевірка Dual-Persona',
            steps: [
              'Описати всі наявні VLAN, корені STP, міжкомутаторні транки, мультикаст-групи та VRF; сформувати детермінований реєстр `I-SID` (`10xxx` L2VSN, `50xxx` L3VSN), подвійний `B-VLAN 4051/4052` і `manual-area 49.0010`.',
              'Перевірити версії ОС доступу Switch Engine (`5420/5520`, мінімум `32.7+`) для підтримки **Fabric Attach (FA)** й перевести ядро/дистрибуцію Universal Hardware (`5720/7520`) на Fabric Engine `9.x`.',
              'Зібрати та випробувати 4-вузловий стенд SPBM + `vIST` SMLT, підтвердивши конвергенцію `<200 ms` при обриві NNI та автоматичну реєстрацію `I-SID` через LLDP Fabric Attach.'
            ],
            exitCriteria: '100% відповідність VLAN/VRF до `I-SID` затверджено; стенд успішно проходить перевірки IS-IS, `vIST` SMLT і Fabric Attach.'
          },
          {
            wave: 'Wave 1',
            name: 'Паралельне розгортання SPBM-ядра та кластерів дистрибуції vIST/SMLT',
            scope: 'Безвідмовний магістральний SPBM-кістяк і контрольований міст до спадщини',
            steps: [
              'Змонтувати та зʼєднати нові Fabric Engine Core BCB і пари дистрибуції Distribution BEB `vIST` через без-IP NNI оптичні транки; перевірити `show isis adjacencies` і `show isis spbm` для `B-VLAN 4051/4052`.',
              'Описати `L2 VSN` і `L3 VSN` (`ip vrf`) виключно на периферійних BEB (ядро BCB залишається повністю вільним від клієнтських сервісів).',
              'Організувати ОДИН петлебезпечний міграційний інтерконект (`SMLT` або ізольований поодинокий L2-транк із явним захистом STP на межі) між старим STP-ядром і новою парою SPBM BEB для транзиту VLAN під час хвиль.'
            ],
            exitCriteria: 'Ядро SPBM IS-IS здорове з ECMP на двох B-VLAN; єдиний безпетльовий міст до старого ядра працює з 0 штормами STP TCN.'
          },
          {
            wave: 'Wave 2',
            name: 'Переключення шаф доступу (Fabric Attach / SMLT) та перенесення L3 VSN шлюзів',
            scope: 'Побудинкова міграція шаф і переведення VRF-шлюзів',
            steps: [
              'Для залишених на місці шаф Switch Engine: перемкнути аплайнки на `vIST` SMLT пар BEB і увімкнути автентифікований **Fabric Attach** (`fa`, `fa message-authentication`), відмовившись від статичних списків транкових VLAN.',
              'Для замінюваних/перепідключених до BEB шаф: завести двогомінгові підключення на SMLT UNI-порти із захистом `bpdu-guard` / `slpp` та перевірити узгодженість за `show isis spbm i-sid all`.',
              'Перенести L3-шлюзи підмережа за підмережею зі старих SVI у SPBM `L3 VSN` VRF (`VRRP`/`Anycast` + `isis redistribute direct`) і перевести відеоспостереження/медичну візуалізацію на SPB IP Multicast без PIM.'
            ],
            exitCriteria: 'Усі шафи кампусу мають двогомінг на SPBM BEB; 100% VLAN/VRF маршрутизуються через SPBM `L2/L3 VSN`; PIM виведено.'
          },
          {
            wave: 'Wave 3',
            name: 'Демонтаж старого STP-ядра, загартування та передача в XIQ CoPilot',
            scope: 'Відключення застарілих лінків та фінальний аудит стійкості',
            steps: [
              'Пересвідчитися, що через старе STP-ядро більше не йдуть жодні MAC, ARP чи мультикаст-потоки.',
              'Вимкнути тимчасовий міст між SPBM і застарілими комутаторами, перевірити активність `bpdu-guard` / `slpp` на всіх UNI та відсутність будь-якої STP-активності на NNI.',
              'Підключити всі вузли Fabric Engine і Switch Engine до ExtremeCloud IQ (`XIQ`) CoPilot та заархівувати еталонні конфігурації.'
            ],
            exitCriteria: 'Старе STP-ядро знеструмлене; живий тест обриву NNI `<200 ms` підтверджено; телеметрія XIQ CoPilot зелена.'
          }
        ],
        verificationGates: [
          'Gate 1 (Цілісність SPBM-ядра): `show isis spbm` підтверджує однаковий `manual-area`, обидва `B-VLAN 4051/4052` та унікальні `nick-name`/`system-id` на всіх вузлах.',
          'Gate 2 (Синхронізація vIST і SMLT): `show virtual-ist` і `show smlt mlt` показують обидва вузли дистрибуції `UP` у стані `smlt` перед перенесенням шаф.',
          'Gate 3 (Нуль зовнішніх STP-петель): міст до старого STP-ядра працює ВИКЛЮЧНО через єдиний `SMLT` LAG або захищений порт — ніколи через два несинхронізовані BEB.'
        ],
        rollbackPlan:
          'Протягом Wave 2 тримати старе STP-ядро увімкненим з єдиним міграційним `SMLT` мостом: при збої `L3 VSN` або Fabric Attach повернути L3 SVI підмережі на старе ядро й перепідключити аплайнк проблемної шафи на маркований старий порт (`<30 хв` RTO).',
        commonFailureTraps: [
          'Стикування SPB `L2 VSN` у два окремих старих STP-комутатори без `SMLT`/`vIST`, що створює зовнішню L2-петлю поверх MAC-in-MAC (`RPFC` захищає лише NNI всередині SPB, а не дубльовані UNI-мости!).',
          'Призначення різних `I-SID` для одного сервісу на двох BEB (хости локально у VLAN 100, але один BEB шле в `I-SID 10100`, а інший в `10200`).',
          'Розбіжність `B-VLAN` або `manual-area`, що повністю блокує підняття IS-IS сусідства під час Wave 1.'
        ]
      },
      'mig-fortios-sslvpn-to-ikev2-ztna': {
        title: 'Міграція FortiOS 7.4 SSL-VPN -> FortiOS 7.6.3+ Dial-Up IKEv2 (TCP/443 + Entra SAML) і ZTNA',
        sourcePlatform: 'FortiOS 7.4.x SSL-VPN Tunnel/Web Mode + застарілий FortiClient (<7.4.4)',
        targetPlatform: 'FortiOS 7.6.3+ Dial-Up IKEv2 IPsec (TCP/443 + Entra ID SAML) + ZTNA Access Proxy + FortiClient 7.4.4+/7.6 EMS',
        scopeAndRisk:
          'Перевести 3 500 віддалених співробітників і 45 підрядників із FortiOS 7.4 SSL-VPN до оновлення периметрових кластерів FortiGate FGCP HA на FortiOS 7.6.3+. КРИТИЧНИЙ КОНТЕКСТ: у FortiOS 7.6.3 SSL-VPN tunnel mode видалено повністю і він НЕ мігрується автоматично при оновленні! Головні ризики: конфлікт сокетів на порту TCP/443 між SSL-VPN, IKEv2 TCP/443 та ZTNA Access Proxy на одній публічній IP; збій Entra SAML через IKEv2 на старих клієнтах FortiClient; фрагментаційні зависання без TCP MSS clamping.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Аудит SSL-VPN, виділення VIP і масове оновлення FortiClient 7.4.4+/EMS',
            scope: 'Інвентаризація, модернізація клієнтів і розділення публічних IP',
            steps: [
              'Провести інвентаризацію всіх порталів SSL-VPN, маршрутів split/full tunnel, закладок, додатків Entra ID SAML та активних груп користувачів на FortiOS 7.4.',
              'Виділити окремі публічні IP-адреси без перетину порту TCP/443: зберегти наявний VIP `.10:443` для паралельного SSL-VPN, виділити `.11:443` під Dial-Up IKEv2 (`transport tcp`) та `.12:443` під ZTNA Access Proxy VIP.',
              'Оновити FortiClient EMS і централізовано розгорнути FortiClient `7.4.4+` (або `7.6`) через MDM/Intune — забезпечивши підтримку SAML-over-IKEv2-TCP/443 та випуск клієнтських ZTNA-сертифікатів.'
            ],
            exitCriteria: '100% керованих ноутбуків працюють на FortiClient `7.4.4+` з активними EMS-тегами; окремі FQDN (`vpn2.`, `ztna.`) вказують на `.11` і `.12`.'
          },
          {
            wave: 'Wave 1',
            name: 'Паралельне розгортання IKEv2 (TCP/443 + SAML) і ZTNA Access Proxy на FortiOS 7.4',
            scope: 'Безконфліктна паралельна робота без впливу на чинний SSL-VPN',
            steps: [
              'Налаштувати Dial-Up `RA-IKEv2-SAML` на FortiGate (`ike-version 2`, `transport tcp`, `ike-port 443` або перехід UDP/4500->TCP/443 на VIP `.11`, `eap enable`, `authusrgrp` на базі Entra ID SAML, `mode-cfg enable`, `network-overlay enable` і `tcp-mss 1350`).',
              'Відтворити least-privilege політики від `RA-IKEv2-SAML` до внутрішніх підмереж + маршрутів split-DNS, а також підняти ZTNA Access Proxy VIP (`.12:443`) для критичних Web/SSH/RDP сервісів із перевіркою EMS-тегів (`OS-Patched`, `AV-Active`).',
              'Провести пілот команди IT/NetOps із жорстких публічних Wi-Fi мереж (де заблоковані UDP/500 і 4500), підтвердивши успішний Entra SAML вхід по TCP/443 та NP7 offload.'
            ],
            exitCriteria: 'Пілотні користувачі входять через Entra SAML по TCP/443 IKEv2 та користуються ZTNA-додатками без жодного впливу на чинний SSL-VPN.'
          },
          {
            wave: 'Wave 2',
            name: 'Поетапна міграція груп користувачів через профілі FortiClient EMS',
            scope: 'Хвилі по департаментах (IT -> Інженерія -> Фінанси -> Усі співробітники)',
            steps: [
              'Розповсюджувати оновлені XML-профілі VPN і ZTNA через EMS по групах AD/Entra, переключаючи тунель за замовчуванням із SSL-VPN на `RA-IKEv2-SAML` (зі збереженням старого профілю SSL-VPN як резервного на 7 днів).',
              'Моніторити FortiAnalyzer і CLI (`diagnose vpn ike gateway list`, `diagnose firewall auth list`, `diagnose wad ztna stats`) на помилки токенів SAML, MSS-фрагментацію або суфікси split-DNS.',
              'Перевести підрядників із SSL-VPN web mode на ZTNA Access Proxy (або FortiOS 7.6 Agentless VPN там, де це явно потрібно).'
            ],
            exitCriteria: '99%+ віддалених користувачів працюють через IKEv2 TCP/443 та ZTNA; `0` сесій SSL-VPN tunnel-mode зафіксовано за 14 днів поспіль.'
          },
          {
            wave: 'Wave 3',
            name: 'Вимкнення SSL-VPN, резервний знімок і оновлення FGCP HA до FortiOS 7.6.3+',
            scope: 'Завершення експлуатації SSL-VPN і кероване оновлення прошивки',
            steps: [
              'Вимкнути `config vpn ssl settings` (`set status disable`) і видалити невикористовувані політики SSL-VPN; зберегти повну резервну копію конфігурації поза пристроєм (`execute backup config ...`).',
              'Виконати планове оновлення кластера FGCP Active/Passive HA згідно з Fortinet Upgrade Path Tool (`7.4.x -> 7.6.3+`), контролюючи синхронізацію HA checksum і безперервність IKEv2/ZTNA.',
              'Перевірити `get sys status`, `diagnose vpn tunnel list`, вхід через Entra SAML і роботу ZTNA posture-перевірок після оновлення до 7.6.3+.'
            ],
            exitCriteria: 'FGCP HA працює на FortiOS `7.6.3+`; нуль залежностей від SSL-VPN tunnel-mode; 100% віддаленого доступу стабільно функціонує.'
          }
        ],
        verificationGates: [
          'Gate 1 (Розділення VIP): `diagnose sys tcpsock` підтверджує відсутність конфліктів сокетів порту 443 між SSL-VPN, IKEv2 TCP/443 і ZTNA VIP.',
          'Gate 2 (Обхід суворих мереж): пілот проходить через мережу, де дозволений виключно TCP/443 і заблоковані UDP/500 та UDP/4500.',
          'Gate 3 (Нульове використання спадщини): FortiAnalyzer фіксує `0` тунельних сесій SSL-VPN протягом 14 діб ПЕРЕД запуском оновлення на FortiOS `7.6.3+`.'
        ],
        rollbackPlan:
          'Протягом паралельної роботи Wave 1–2 на FortiOS 7.4 відкат займає `<5 хв`: повернути в EMS старий профіль SSL-VPN для зачепленої групи. Перед оновленням у Wave 3 зберігається перевірений образ 7.4.x і повний `.conf` бекап для відкату кластера за `<30 хв` у разі регресії 7.6.3.',
        commonFailureTraps: [
          'Оновлення FortiGate до 7.6.3+ без попередньої міграції SSL-VPN tunnel mode — миттєва втрата 100% VPN-доступу через видалення конфігурації.',
          'Привʼязка `ike-tcp-port 443` і ZTNA Access Proxy (або старого SSL-VPN) на ту саму WAN IP-адресу, через що один із сервісів мовчки не запускається.',
          'Запуск автентифікації Entra SAML через IKEv2 TCP/443 зі старим агентом FortiClient `<7.4.4` або без `tcp-mss 1350` на dial-up інтерфейсі.'
        ]
      },
      'mig-k8s-legacy-ingress-to-gateway-cilium': {
        title: 'Міграція Kubernetes kube-proxy iptables і NGINX Ingress -> Cilium eBPF і Gateway API v1.2',
        sourcePlatform: 'Kubernetes kube-proxy (iptables) + ingress-nginx Controller',
        targetPlatform: 'Cilium 1.16/1.17 eBPF (kube-proxy-replacement + BGP Control Plane) + Kubernetes Gateway API v1.2',
        scopeAndRisk:
          'Модернізувати 3 продакшн-кластери Kubernetes (~120 вузлів, 450 мікросервісів), замінивши O(n) `kube-proxy iptables` та `ingress-nginx` на балансування рівня сокетів у Cilium eBPF, BGP Control Plane VIP і Kubernetes Gateway API v1.2. Ключові ризики: конфлікт застарілих ланцюжків `KUBE-SVC-*` при увімкненні Cilium KPR на льоту, тихий збій складних NGINX regex/auth анотацій, відсутність між-namespace дозволів `ReferenceGrant` і дропи зворотного трафіку BGP DSR через суворий uRPF на ToR.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Інвентаризація анотацій, Gateway API v1.2 CRD та готовність ядра/ToR',
            scope: 'Аудит, матриця паритету та лабораторна валідація',
            steps: [
              'Просканувати всі маніфести `networking.k8s.io/v1 Ingress` скриптом, класифікуючи анотації NGINX (перезапис шляхів, canary-ваги, TLS passthrough, `proxy-body-size`, `auth-url`, таймаути) у відповідні `HTTPRoute` чи `CiliumEnvoyConfig`.',
              'Перевірити версії ядер Linux на воркерах (`>= 5.10`, оптимально `6.1+` LTS для eBPF socket/BGP) і підтвердити режим `loose` uRPF на транзитних VLAN ToR-комутаторів (або обрати режим `snat` для LoadBalancer).',
              'Встановити Gateway API v1.2 CRD (`standard` канал) і перевірити функціональний та навантажувальний паритет `GatewayClass` `cilium` + `HTTPRoute` на staging.'
            ],
            exitCriteria: '100% анотацій NGINX перекладено у Gateway API / `CiliumEnvoyConfig`; staging-кластер підтвердив функціональний і продуктивний паритет.'
          },
          {
            wave: 'Wave 1',
            name: 'Blue/Green міграція пулу вузлів на Cilium eBPF KPR і BGP Control Plane',
            scope: 'Чистий перехід dataplane ядра без залишків iptables',
            steps: [
              'Підняти чистий «зелений» пул вузлів (або перевстановити вузли хвилями через cordon/drain) завантаженим БЕЗ DaemonSet `kube-proxy` (`--skip-phases=addon/kube-proxy` / Helm `kubeProxyReplacement: true`), уникаючи конфлікту зі старими ланцюжками `iptables KUBE-SVC-*`.',
              'Увімкнути Cilium `bgpControlPlane.enabled: true` і `gatewayAPI.enabled: true`; встановити eBGP-піринг (`CiliumBGPClusterConfig`) із ToR для анонсу нового `LoadBalancerIPPool` під VIP Gateway API без втручання у чинні VIP `ingress-nginx`.',
              'Поетапно перенести навантаження на зелені вузли Cilium eBPF KPR, контролюючи балансування (`cilium-dbg service list`) і потоки в Hubble (`hubble observe`).'
            ],
            exitCriteria: '100% робочих навантажень працює на вузлах Cilium eBPF KPR; BGP-сусіди у стані Established; на зелених вузлах відсутні правила `kube-proxy` iptables.'
          },
          {
            wave: 'Wave 2',
            name: 'Паралельний запуск Gateway API v1.2 і зважене canary-переключення DNS',
            scope: 'Посервісний cutover через HTTPRoute та ExternalDNS',
            steps: [
              'Розгорнути спільні обʼєкти `Gateway` у namespace `infra-gateway` із TLS-секретами та явними політиками `ReferenceGrant`, що дозволяють прикладним namespace приєднувати `HTTPRoute`.',
              'Публікувати `HTTPRoute` паралельно зі старими `Ingress` на нових Cilium BGP VIP; перевірити TLS SNI, `X-Forwarded-For`, перезаписи шляхів і зважені canary-переходи (`90/10 -> 50/50 -> 0/100`) синтетичними зондами.',
              'Посервісно перевести записи ExternalDNS / GSLB на VIP Gateway API, відстежуючи error-budget burn-rate HTTP 5xx у Prometheus + Hubble.'
            ],
            exitCriteria: '100% зовнішнього і внутрішнього HTTP/gRPC трафіку обслуговується через Cilium `Gateway` + `HTTPRoute`; навантаження на `ingress-nginx` дорівнює 0.'
          },
          {
            wave: 'Wave 3',
            name: 'Демонтаж застарілого ingress-nginx / kube-proxy і закріплення політик безпеки',
            scope: 'Виведення старих контролерів і блокування регресій через Admission',
            steps: [
              'Підтвердити нульову кількість живих запитів до `ingress-nginx` за 14-денне вікно спостереження через Hubble та метрики Prometheus NGINX.',
              'Видалити старі маніфести `Ingress`, деінсталювати контролери `ingress-nginx` і артефакти `kube-proxy`, а також вивести старі сині вузли.',
              'Увімкнути політику Kyverno/OPA Gatekeeper, що забороняє створення нових обʼєктів `networking.k8s.io/v1 Ingress`, закріпивши Gateway API v1.2 як єдиний стандарт.'
            ],
            exitCriteria: '`ingress-nginx` і `kube-proxy` повністю виведені; admission-запобіжники активні; error budget SLO Gateway API в нормі.'
          }
        ],
        verificationGates: [
          'Gate 1 (Чистий стан KPR): `iptables-save | grep KUBE-SVC` повертає порожньо на зелених вузлах, а `cilium status` показує `KubeProxyReplacement: True`.',
          'Gate 2 (Відповідність Gateway API): кожен перенесений `HTTPRoute` має статуси `Accepted=True` та `ResolvedRefs=True` (підтвердження дозволів `ReferenceGrant`).',
          'Gate 3 (Ворота SLO і безвтратності): Hubble не фіксує сплесків L7 `502/503/DROPPED` під час переключення DNS.'
        ],
        rollbackPlan:
          'Під час паралельної роботи у Wave 2 старий `ingress-nginx` продовжує обслуговувати вихідний LoadBalancer VIP: повернення будь-якого сервісу займає `<2 хв` через перенесення ваги DNS/ExternalDNS назад на VIP `ingress-nginx`. При проблемах рівня вузла у Wave 1 повернути планування на синій пул і перевести зелені вузли в cordon.',
        commonFailureTraps: [
          'Увімкнення `kubeProxyReplacement: true` на працюючих вузлах без перевантаження чи `kube-proxy --cleanup`, що лишає конфліктні правила `iptables` DNAT.',
          'Створення центрального `Gateway` в `infra-gateway` із посиланням на TLS `Secret` або `Service` в іншому namespace без відповідного `ReferenceGrant` (маршрути мовчки не застосовуються).',
          'Активація режиму Cilium BGP DSR (`loadBalancer.mode: dsr`), коли фізичні ToR SVI працюють зі `strict` uRPF — зворотні пакети з вихідним `/32` VIP відкидаються апаратно.'
        ]
      }
    },
    configReviews: {
      'cfg-rev-panos-prenat-ha': {
        title: 'Аудит конфігурації PAN-OS 11.1: Pre-NAT політики, hairpin симетрія та HA split-brain',
        vendorPlatform: 'Palo Alto PAN-OS 11.1 (PA-3220 / PA-5410)',
        businessContext:
          'Передпродакшн-ревʼю перемикання PAN-OS firewall для публікації `https://erp.corp.example.test` (VIP `203.0.113.50` -> DMZ `192.168.50.20`), внутрішнього hairpin-доступу, партнерського VPN `tunnel.12` і конфігурації Active/Passive HA.',
        defectsAnalysis: [
          {
            defect: 'Дефект 1 (Post-NAT IP замість Pre-NAT IP у політиці безпеки)',
            impact: 'Правило `Allow-Campus-To-ERP` зіставляє post-NAT IP `192.168.50.20` замість pre-NAT VIP `203.0.113.50`. PAN-OS перевіряє Security Policy за Pre-NAT IP і Post-NAT Zone, тож 100% внутрішніх hairpin-зʼєднань блокуються правилом `interzone-default` (`flow_policy_deny`).'
          },
          {
            defect: 'Дефект 2 (Відсутній Hairpin Source NAT / порушення симетрії)',
            impact: '`Hairpin-ERP-DNAT` виконує лише DNAT без DIPP source translation (`source-translation dynamic-ip-and-port`). Сервер DMZ `192.168.50.20` відповідає напряму через комутатор ядра до `10.20.x.x` в обхід firewall, ламаючи стан TCP.'
          },
          {
            defect: 'Дефект 3 (Ризик HA Split-Brain і постійного перекидання через preemption)',
            impact: 'Відсутність `ha1-backup` (наприклад, на `management`) у поєднанні з `preemptive yes` і `promotion-hold-time 0` дозволяє короткому блиманню лінку HA1 спровокувати dual-active split-brain або нескінченні перемикання без захисту `ha2-keep-alive`.'
          },
          {
            defect: 'Дефект 4 (MTU 1500 на тунельному інтерфейсі / відсутній TCP MSS Clamping)',
            impact: 'Збереження MTU 1500 на `tunnel.12` без `tcp-mss-adjustment` призводить до того, що кадри TLS в ESP/NAT-T (>1420B внутрішнього навантаження) перевищують 1500B і мовчки губляться на інтернет-маршрутах, які фільтрують ICMP Frag Needed.'
          },
          {
            defect: 'Дефект 5 (Надмірно широке зовнішнє правило DMZ, відсутні профілі загроз і `log-end`)',
            impact: '`Allow-External-ERP` задає `application any` + `service any`, не містить `profile-setting` (Vulnerability/Threat/WildFire) і логує лише `log-start yes` (втрачаючи фінальну телеметрію обсягу сесії та причини завершення в `log-end yes`).'
          }
        ]
      },
      'cfg-rev-iosxe-svl-evpn-bgp': {
        title: 'Аудит конфігурації Cisco IOS-XE 17.12: SVL, LACP та EVPN/eBGP кордон',
        vendorPlatform: 'Cisco Catalyst 9500 IOS-XE 17.12',
        businessContext:
          'Передпродакшн-перевірка пари дистрибуції/кордону Catalyst 9500 StackWise Virtual, що зʼєднує нижній стек доступу C9300 (`Po1`), двох ISP (`ISP-Primary` AS 65100, `ISP-Backup` AS 65200) та внутрішній EVPN BGP Route Reflector (`10.255.0.2`).',
        defectsAnalysis: [
          {
            defect: 'Дефект 1 (Відсутній StackWise Virtual Dual-Active Detection)',
            impact: 'Пропуск `stackwise-virtual dual-active-detection` (або інтерфейсу `stackwise-virtual dual-active-detection`) залишає пару C9500 сліпою при розриві контрольного лінку SVL, гарантуючи split-brain і колізії IP/MAC.'
          },
          {
            defect: 'Дефект 2 (Статичний EtherChannel `mode on` замість LACP `mode active`)',
            impact: 'Використання `channel-group 1 mode on` вимикає перевірку LACP Partner System-ID, не дозволяючи автоматично блокувати порти при розщепленні SVL чи помилковій комутації — виникає миттєва L2-петля.'
          },
          {
            defect: 'Дефект 3 (Вхідний `local-preference 300` перетягує весь трафік на резервного ISP)',
            impact: '`ISP-BACKUP-IN` виставляє `local-preference 300` (вище за стандартне `100` і основного ISP `150`), переводячи 100% вихідного інтернет-трафіку підприємства на резервний канал.'
          },
          {
            defect: 'Дефект 4 (Нефільтрований `ISP-BACKUP-OUT` спричиняє витік BGP-транзиту)',
            impact: 'Порожній `route-map ISP-BACKUP-OUT permit 10` пропускає все підряд, анонсуючи маршрути основного ISP (отримані через iBGP) у бік `ISP-Backup` AS 65200 та перетворюючи AS 65010 на несанкціонованого транзитного оператора.'
          },
          {
            defect: 'Дефект 5 (Відсутні `update-source Loopback0`, `next-hop-self` і `send-community extended` для iBGP/EVPN)',
            impact: 'Сусідство iBGP EVPN `10.255.0.2` використовує фізичну IP замість `Loopback0` (розрив при падінні лінку), не має `next-hop-self` і не передає обовʼязкові Extended Communities (`Route Target` / `Encapsulation`) в `l2vpn evpn`.'
          }
        ]
      },
      'cfg-rev-aruba-cx-vsx-lacp': {
        title: 'Аудит конфігурації HPE Aruba AOS-CX 10.13: VSX, MC-LAG LACP та ClearPass CoA',
        vendorPlatform: 'HPE Aruba AOS-CX 10.13 (CX 8360 VSX Core + CX 6300M)',
        businessContext:
          'Аудит нового ядра Aruba CX 8360 VSX (нижче наведено конфігурацію Primary) та інтеграції ClearPass CoA перед міграцією кампусних комутаторів доступу.',
        defectsAnalysis: [
          {
            defect: 'Дефект 1 (У VSX відсутні спільний `system-mac` та позасмуговий `vrf mgmt` для keepalive)',
            impact: 'Без єдиного `system-mac` всередині `vsx` Primary і Secondary предʼявляють різні VSX system ID при падінні ISL; запуск keepalive у `default` VRF замість ізольованого `vrf mgmt` загрожує хибним split-brain при насиченні ISL/дата-лінку.'
          },
          {
            defect: 'Дефект 2 (ISL `lag 256` відкидає VLAN 20 і 30 та не має активного LACP)',
            impact: 'VSX Inter-Switch Link (`lag 256`) пропускає лише VLAN `10`, обриваючи транзитний East-West трафік failover для VLAN `20` і `30`, щойно падає один з аплайнків VSX.'
          },
          {
            defect: 'Дефект 3 (У клієнтського `lag 10` пропущено `multi-chassis` і задано `lacp mode passive`)',
            impact: 'Без ключового слова `multi-chassis` інтерфейс `lag 10` поводиться як локальний одиночний LAG, а не VSX MC-LAG (комутатори доступу відхиляють LACP від двох вузлів); `passive` також не підніметься з іншим пасивним сусідом.'
          },
          {
            defect: 'Дефект 4 (Розбіжність `active-gateway mac` між вузлами VSX)',
            impact: 'Primary налаштований з `02:00:00:00:00:20`, тоді як Secondary має `:21`. Обидва комутатори відповідають на ARP для `10.20.20.1` різними віртуальними MAC-адресами, викликаючи жорсткий флепінг MAC шлюзу.'
          },
          {
            defect: 'Дефект 5 (Відсутні `radius-dyn-authorization enable`, per-server `dyn-authorization` та accounting)',
            impact: 'Пакети ClearPass CoA (UDP/3799) мовчки відкидаються AOS-CX, а `Acct-Session-Id` не надсилається, назавжди блокуючи пристрої в карантинному або онбординг-VLAN.'
          }
        ]
      },
      'cfg-rev-cloud-tgw-azure-udr': {
        title: 'Аудит Terraform HCL для AWS TGW і Azure Hub/Spoke (асиметричний роутинг)',
        vendorPlatform: 'Terraform (AWS Transit Gateway + Microsoft Azure Networking)',
        businessContext:
          'Перевірка Pull Request у IaC для гібридної мережі, що обʼєднує AWS Inspection VPC + Azure Hub NVA (`10.80.1.4`) + ExpressRoute (`ErGW-Ultra`).',
        defectsAnalysis: [
          {
            defect: 'Дефект 1 (В AWS TGW задано `appliance_mode_support = "disable"`)',
            impact: 'Без увімкненого Appliance Mode на attachment Inspection VPC прямий і зворотний потоки між різними AZ потрапляють на різні firewall ENI і відкидаються як out-of-state.'
          },
          {
            defect: 'Дефект 2 (Пряма пропагація Spoke у гібридну таблицю маршрутів TGW)',
            impact: 'Пропагація `spoke_prod` напряму в `hybrid_dx` прокладає маршрут в обхід `inspection_vpc`, порушуючи обовʼязкову stateful-інспекцію.'
          },
          {
            defect: 'Дефект 3 (Stateless AWS NACL без ефемерних портів відповіді `1024-65535`)',
            impact: 'Stateless NACL дозволяє лише порт `443` на вихід; TCP SYN-ACK та відповіді до ефемерних портів клієнтів (`1024-65535`) у `10.50.0.0/16` мовчки блокуються.'
          },
          {
            defect: 'Дефект 4 (Azure `bgp_route_propagation_enabled = true` перекриває `0.0.0.0/0 -> NVA`)',
            impact: 'BGP-маршрути `/16` з ExpressRoute перемагають `0.0.0.0/0 -> 10.80.1.4` за Longest Prefix Match, дозволяючи вихідному трафіку Spoke оминати NVA, тоді як UDR на `GatewaySubnet` шле відповіді через NVA, що призводить до асиметричного блокування.'
          },
          {
            defect: 'Дефект 5 (Azure `express_route_gateway_bypass = true` вмикає FastPath обхід UDR)',
            impact: 'FastPath обходить UDR на `GatewaySubnet` у напрямку Hub NVA для підтримуваних шляхів VNet, повторно відкриваючи асиметричний обхід інспекції.'
          }
        ]
      },
      'cfg-rev-fortios-ikev2-sdwan': {
        title: 'Аудит конфігурації FortiOS 7.6: IKEv2 IPsec, SD-WAN SLA та OT-політики',
        vendorPlatform: 'Fortinet FortiOS 7.6 (FortiGate 200F)',
        businessContext:
          'Передпродакшн-перевірка конфігурації філіального FortiGate 200F на заводі для IPsec VPN до HQ, двоканального SD-WAN SLA (`wan1` MPLS + `HQ-IPsec2` DIA) та правил OT-зони сенсорів.',
        defectsAnalysis: [
          {
            defect: 'Дефект 1 (Слабкий застарілий `ike-version 1` Aggressive Mode + `3des-sha1`)',
            impact: 'IKEv1 Aggressive Mode відкриває PSK-хеші для офлайн-перебору, а `3DES/SHA1` не відповідає криптографічним вимогам 2026 року; необхідно примусово використовувати IKEv2 + AES256-GCM/SHA256.'
          },
          {
            defect: 'Дефект 2 (Health-Check SD-WAN пінгує локальний шлюз `192.0.2.1` без `config sla`)',
            impact: 'Перевірка локального MPLS CE `192.0.2.1` ніколи не виявить деградацію всередині мережі оператора чи доступність HQ через `HQ-IPsec2`, а відсутність `config sla` не задає жодних порогів втрат або затримки.'
          },
          {
            defect: 'Дефект 3 (`ERP-Rule` зафіксовано в `mode manual` замість `mode sla`)',
            impact: 'Навіть якщо health-check впаде, `set mode manual` жорстко тримає ERP-трафік на учаснику `1` (`wan1`) замість автоматичного перемикання на `HQ-IPsec2`.'
          },
          {
            defect: 'Дефект 4 (`set nat enable` на внутрішній міжсайтовій політиці SD-WAN/IPsec)',
            impact: 'Увімкнення SNAT на `Plant-to-HQ-ERP` приховує справжні IP клієнтів заводу за тунельною чи вихідною адресою FortiGate, руйнуючи журнали аудиту HQ ERP та точкові політики firewall.'
          },
          {
            defect: 'Дефект 5 (Необмежене правило `all -> all` сервіс `ALL` між OT `port5` і `port6`)',
            impact: 'Порушує ізоляцію зон і каналів Purdue / IEC 62443, відкриваючи довільні протоколи латерального руху та вимикаючи логування між OT-сенсорами й диспетчерською мережею.'
          }
        ]
      }
    }
  };

  root.pl.academyProjects = {
    sections: {
      architecture: 'Zadania z architektury korporacyjnej (Architecture Assignments)',
      architectureHint:
        'Opracuj projekt HLD/LLD, matrycę awarii i schemat adresacji; porównaj swoje rozwiązanie ze wzorcem oraz rubryką oceny.',
      migrations: 'Wieloetapowe projekty migracyjne (Multi-Wave Migration Projects)',
      migrationsHint:
        'Przeanalizuj podział na fale Wave 0–3, bramki weryfikacyjne, deterministyczny rollback oraz typowe pułapki przełączenia.',
      configReviews: 'Przeglądy wadliwych konfiguracji (Advanced Configuration Reviews)',
      configReviewsHint:
        'Zidentyfikuj wszystkie ukryte błędy produkcyjne w fragmencie konfiguracji przed odsłonięciem analizy i poprawionego wzorca (CLI/HCL/YAML po angielsku).',
      pythonProjects: 'Autonomiczne pakiety automatyzacji Python ({count})',
      pythonProjectsHint:
        'Pobieralne projekty offline w Python 3.11+ (wyłącznie biblioteka standardowa) z syntetycznymi danymi i testami jednostkowymi:'
    },
    labels: {
      businessDrivers: 'Cele biznesowe:',
      requirements: 'Wymagania',
      constraints: 'Ograniczenia',
      deliverables: 'Wymagane artefakty (Deliverables)',
      gradingRubric: 'Kryteria oceny (Rubric)',
      refSolutionSummary: 'Wzorcowe rozwiązanie i lista walidacyjna (Simulated)',
      scopeAndRisk: 'Zakres i kluczowe ryzyka:',
      verificationGates: 'Bramki weryfikacyjne (Verification Gates)',
      rollbackPlan: 'Deterministyczne wycofanie (Rollback):',
      commonFailureTraps: 'Typowe pułapki podczas przełączenia',
      context: 'Kontekst:',
      defectsUnit: 'usterek',
      revealDefects: 'Pokaż usterki ({count}) i poprawioną konfigurację bazową',
      correctedConfig: 'Poprawiona konfiguracja',
      rollback: 'Wycofanie (Rollback)',
      downloadTemplate: 'Pobierz szablon planu migracji (.md)'
    },
    architectureAssignments: {
      'arch-global-manufacturing-wan-campus': {
        title: 'Modernizacja globalnego WAN i sieci kampusowej w 50 zakładach produkcyjnych',
        roleFocus: 'Principal Network Architect · Globalna modernizacja infrastruktury',
        businessDrivers:
          'Ujednolicenie 50 fabryk i biur regionalnych w EMEA, AMER i APAC na bazie dwutorowego SD-WAN oraz przełączania kampusowego zero-trust, redukując koszty MPLS o 45%, podnosząc dostępność ERP/MES do 99.99% i eliminując ręczne unikalne konfiguracje CLI.',
        requirements: [
          'Dwutorowy brzeg WAN w każdym zakładzie (DIA Fiber + LTE/5G lub MPLS) z szyfrowanymi nakładkami IPsec do zdublowanych Hubów regionalnych (Frankfurt, Ashburn, Singapur) i przełączeniem brownout poniżej 3 sekund.',
          'Ustandaryzowany rdzeń/dystrybucja (Cisco C9500 SVL lub Aruba CX 8360 VSX) oraz stosy dostępowe PoE++ (C9300/CX 6300) z 802.1X EAP-TLS i dynamicznym przypisaniem VLAN/ról.',
          'Deterministyczny plan sumaryzacji IPAM (ciągły blok /16 na region, spójne przesunięcia /24 VLAN według ID zakładu) umożliwiający pojedynczą trasę sumaryczną w BGP/OSPF.',
          'Zero-Touch Provisioning (ZTP) i deklaratywne szablony w Git (Catalyst Center / Aruba Central / FortiManager + NetBox SoT) eliminujące dryf konfiguracji.',
          'Pełna obserwowalność: telemetria SNMPv3/gNMI, Syslog/SIEM oraz syntetyczne sondy SLA skierowane do realnych VIP ERP zamiast lokalnych bram operatora.'
        ],
        constraints: [
          'Każdy zakład pracuje 24x5 lub 24x7; planowana przerwa przełączenia na obiekt nie może przekroczyć zatwierdzonego 4-godzinnego okna niedzielnego z deterministycznym 30-minutowym rollbackiem.',
          'Starsze sterowniki PLC i ręczne skanery kodów kreskowych nie obsługują suplikanta 802.1X i wymagają MAB/pasywnego profilowania do czasu wymiany sprzętu.',
          'Zgodność bezpieczeństwa wymusza scentralizowaną inspekcję East-West/Internet dla biur Tier-2 przy jednoczesnym lokalnym wyjściu DIA tylko dla uwierzytelnionego ruchu M365/SaaS.'
        ],
        deliverables: [
          'Dokument HLD przedstawiający topologię Global Dual-Hub WAN, połączenia międzyregionalne, politykę Internet Breakout oraz matrycę domen awarii.',
          'Projekt LLD ze schematem IPAM i VLAN (`10.<Region>.<SiteID>.0/16`), standardem ASN BGP (4-bajtowe prywatne `4200xxxxxx`) oraz progami SD-WAN SLA.',
          'Ustandaryzowane szablony Golden Config w Jinja2/Terraform + lista kontrolna walidacji przedwdrożeniowej (Batfish / Python schema linter).',
          'Plan testów akceptacyjnych zakładu pilotażowego obejmujący przerwanie jednego łącza ISP, brownout z 5% stratą pakietów, restart rdzenia oraz awarię węzła NAC PSN.'
        ],
        gradingRubric: [
          { criterion: 'IPAM i sumaryzacja routingu', weight: '25%', expectation: 'Czyste hierarchiczne bloki /16 regionalne i /20 na zakład bez nakładania RFC 1918 oraz jawne filtry eksportu eBGP chroniące przed wyciekiem tranzytu.' },
          { criterion: 'Odporność i domeny awarii', weight: '25%', expectation: 'Niezależne wejścia operatorów, zakończenie na dwóch Hubach, zdalne sondy SLA i jawna ochrona przed split-brain SVL/VSX (DAD/Keepalive).' },
          { criterion: 'Bezpieczeństwo i Zero-Trust NAC', weight: '25%', expectation: 'Ścisła segmentacja Corporate, Guest, Voice i OT VLAN; gotowość CoA/accountingu na każdym przełączniku dostępowym i bezpieczne zachowanie fail-closed/critical-auth.' },
          { criterion: 'Automatyzacja i gotowość operacyjna', weight: '25%', expectation: 'Idempotentny workflow ZTP/NetBox, nazwane migawki, bramki walidacji przed/po zmianie i realistyczny runbook na 4-godzinne okno.' }
        ],
        referenceSolution: {
          hldSummary:
            'Wdrożenie 3-regionalnego szkieletu Dual-Hub SD-WAN (EMEA: FRA-HUB1/AMS-HUB2; AMER: IAD-HUB1/ORD-HUB2; APAC: SIN-HUB1/TYO-HUB2) spiętego redundantnymi łączami 10G. Każdy zakład utrzymuje parę Active/Passive z niezależnymi transportami (Fiber DIA + 5G/MPLS), a rdzeń przełączający SVL/VSX terminuje L3 i łączy się z brzegiem SD-WAN poprzez LACP + OSPF/eBGP.',
          addressingMatrix: [
            'EMEA Plants: 10.100.0.0/14 | Site N (/20): 10.(100 + N/16).((N%16)*16).0/20',
            'AMER Plants: 10.104.0.0/14 | APAC Plants: 10.108.0.0/14 | Hub Services: 10.250.0.0/16',
            'Standardowe przesunięcia w obiekcie: +0.0/24 Mgmt/OOB, +1.0/24 Corp-Users, +2.0/24 Voice, +3.0/24 Wi-Fi, +4.0/24 Printers/MAB, +8.0/23 OT-Cell (za firewallem)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Bramka NetBox CI: 0 nakładających się prefiksów /20; 100% unikalnych ASN BGP i loopback router-ID.\n' +
            '2. Test brownout: wstrzyknięcie 5% straty pakietów na WAN1 -> SD-WAN przenosi ERP na WAN2 w <3s bez zrywania aktywnych sesji TCP.\n' +
            '3. Test awarii rdzenia: wyłączenie SVL/VSX Primary -> LACP zachowuje 50% przepustowości przy zbieżności <1s i 0 split-brain DAD.'
        }
      },
      'arch-multiregion-cloud-inspection-hub': {
        title: 'Wieloregionowy tranzyt AWS/Azure oraz scentralizowany Inspection Hub',
        roleFocus: 'Lead Cloud & Security Network Architect · Hybrydowy multicloud',
        businessDrivers:
          'Zastąpienie siatki peeringów VPC/VNet i niekontrolowanego wyjścia do Internetu na >40 kontach AWS oraz 15 subskrypcjach Azure audytowalną architekturą hub-and-spoke zero-trust z inspekcją PCI/SOX i przewidywalnymi kosztami FinOps.',
        requirements: [
          'AWS Primary (`eu-central-1`) + DR (`eu-west-1`) z Transit Gateway (TGW) + Gateway Load Balancer (GWLB) + autoskalowanym Inspection VPC (Palo Alto VM-Series / AWS Network Firewall).',
          'Azure Primary (`westeurope`) + DR (`northeurope`) w modelu Hub-and-Spoke / Virtual WAN Secured Hub z Azure Firewall Premium / NVA i redundancją ExpressRoute + VPN.',
          'Międzychmurowy interkonekt niskich opóźnień (Megaport/Equinix Fabric lub DX + ExpressRoute) spięty przez redundantne routery kolokacyjne BGP.',
          'Ścisła symetria stanowa L3/L4 dla ruchu North-South, East-West (Spoke-to-Spoke) i Hybrid (Cloud-to-On-Prem) pomiędzy strefami dostępności (AZ).',
          'Jednolity prywatny Split-DNS: Route 53 Resolver Inbound/Outbound zintegrowany z Azure DNS Private Resolver i lokalnym Infoblox NIOS.'
        ],
        constraints: [
          'Zero dropów stanowych między AZ na TGW lub Azure NVA w pracy normalnej oraz podczas awarii jednej strefy AZ.',
          'Eliminacja zbędnego ruchu międzystrefowego dla S3/Azure Storage (obowiązkowe Gateway/Private Endpoints wewnątrz Spoke).',
          '100% infrastruktury w Terraform z automatycznymi bramkami OPA/Checkov blokującymi trasy `0.0.0.0/0 -> IGW` w tablicach Spoke.'
        ],
        deliverables: [
          'Diagram przepływu pakietów Multicloud pokazujący ruch: Spoke-to-Spoke, Hybrid Cloud-to-OnPrem, WAF -> GWLB -> App oraz eliminację pętli DNS.',
          'Kontrakt Terraform wymuszający TGW `appliance_mode_support = "enable"`, Azure `disable_bgp_route_propagation = true` oraz MTU dla enkapsulacji GWLB GENEVE.',
          'Macierz optymalizacji FinOps porównująca Gateway Endpoints, PrivateLink, lokalny NAT Gateway AZ i koszty transferu międzyregionalnego TGW.'
        ],
        gradingRubric: [
          { criterion: 'Symetria przepływu i integralność inspekcji', weight: '35%', expectation: 'Jawnie konfiguruje TGW Appliance Mode, spójność GWLB oraz wyłączenie propagacji BGP w Azure, gwarantując brak asymetrycznych dropów.' },
          { criterion: 'Multicloud DNS i tożsamość', weight: '25%', expectation: 'Rozwiązuje pętle przekazywania między Route 53, Azure Private Resolver i Infoblox poprzez reguły warunkowe i rozłączne strefy prywatne.' },
          { criterion: 'FinOps i inżynieria wydajności', weight: '20%', expectation: 'Wykorzystuje Gateway Endpoints S3/DynamoDB i lokalne NAT/PrivateLink, aby unikać opłat $0.02/GB TGW/NVA na ruchu obiektowym.' },
          { criterion: 'Ład IaC i odzyskiwanie po awarii (DR)', weight: '20%', expectation: 'Automatyczne przełączanie BGP między regionami, bramki OPA i zero ręcznego dryfu w konsoli.' }
        ],
        referenceSolution: {
          hldSummary:
            'Strona AWS łączy TGW (`eu-central-1`) z Inspection VPC opartym o GWLB + GENEVE (`UDP/6081`) i `ApplianceModeSupport = enable`. Strona Azure wyłącza `bgp_route_propagation_enabled` w pod sieciach Spoke i kieruje `0.0.0.0/0` oraz `10.0.0.0/8` przez VIP Internal Load Balancera (`10.80.1.4`) przed NVA/Azure Firewall przy wyłączonym FastPath (`express_route_gateway_bypass = false`).',
          addressingMatrix: [
            'AWS eu-central-1 TGW Supernet: 10.120.0.0/14 | Inspection VPC: 10.250.0.0/20',
            'Azure westeurope Hub Supernet: 10.80.0.0/14 | Hub Firewall Subnet: 10.80.1.0/24 (ILB VIP: 10.80.1.4)',
            'Cloud Interconnect Colo BGP Transit: 169.254.240.0/24 (eBGP BFD 300ms x 3)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Sonda cross-AZ w AWS: Spoke AZ-a -> ENI inspekcyjne AZ-a -> Spoke AZ-b wraca przez to samo ENI AZ-a (0 dropów TCP).\n' +
            '2. Azure Effective Routes: `sap-vm-nic` wskazuje `0.0.0.0/0` i `10.0.0.0/8 -> VirtualAppliance 10.80.1.4` bez nadpisania z `VirtualNetworkGateway`.\n' +
            '3. Test Split-DNS: maszyna EC2 rozwiązuje `storage.corp.internal` oraz strefy Private Link bez pętli zapytań.'
        }
      },
      'arch-purdue-ot-autonomous-warehouse': {
        title: 'Segmentacja OT Purdue / IEC 62443 i modernizacja Wi-Fi/NAC autonomicznego magazynu',
        roleFocus: 'Principal OT/Campus Security & Wireless Architect',
        businessDrivers:
          'Modernizacja europejskiego centrum logistycznego ze 180 robotami AMR, skanerami Zebra, liniami przenośnikowymi PLC PROFINET oraz chłodniami wysokiego składowania — osiągnięcie segmentacji IEC 62443 SL-2/SL-3 bez przerywania pracy 24x6.',
        requirements: [
          'Ścisła architektura Purdue / ISA-95 oraz stref i kanałów IEC 62443 oddzielająca Level 0-2 PLC, Level 3 lokalne SCADA/WMS, Level 3.5 Industrial DMZ i Level 4 IT.',
          'Deterministyczne pokrycie Wi-Fi 6E/6 (6 GHz + 5 GHz) dla robotów AMR i skanerów w alejkach regałów 14 m z roamingiem `<50 ms` (`802.11k/v` + `OKC` / przetestowane `802.11r`).',
          'Dwutrybowy NAC (ClearPass / Cisco ISE): certyfikaty maszynowe EAP-TLS dla AMR/laptopów + pasywne profilowanie OT (Claroty/Nozomi + statyczne wiązanie portów) dla starszych PLC.',
          'Pełna lokalna przeżywalność komórek: linie PLC i lokalne kontrolery WMS działają autonomicznie przez 72+ godz. przy utracie WAN lub centralnego RADIUS/AD.',
          'Zero bezpośredniego VPN dostawców do sieci Level 1/2 PLC; wsparcie zdalne OEM wyłącznie przez bastion/broker MFA w Level 3.5 IDMZ z nagrywaniem sesji.'
        ],
        constraints: [
          'Zakaz aktywnego skanowania podatności (Nmap/Nessus) wewnątrz stref PROFINET/EtherNet/IP ze względu na wrażliwe stosy TCP sterowników PLC.',
          'Zakaz płaskiego rozciągania VLAN L2 między przełącznikami IT Enterprise a szafami komórek OT.',
          'Obudowy chłodnicze (-20°C) wymagają kierunkowych anten zewnętrznych NEMA/IP67 i kontrolowanej mocy EIRP.'
        ],
        deliverables: [
          'Macierz stref i kanałów Purdue określająca dozwolone protokoły, porty, kierunki i profile inspekcji na każdej granicy.',
          'Projekt radiowy RF i roamingu (plan kanałów 5/6 GHz, anteny alejkowe, limity mocy ARM, zgodność suplikantów `802.11k/v/r`).',
          'Runbook lokalnej przeżywalności i wdrażania NAC w trybie brownfield (Monitor -> Low-Impact -> Closed -> Critical-Auth).'
        ],
        gradingRubric: [
          { criterion: 'Dyscyplina granic IEC 62443 / Purdue', weight: '30%', expectation: 'Wymusza terminację brokerów w Level 3.5 IDMZ (zero bezpośredniego routingu L4 -> L2) i izoluje ruch cykliczny PROFINET.' },
          { criterion: 'Deterministyczny projekt Wi-Fi AGV/skanerów', weight: '25%', expectation: 'Uwzględnia odbicia od metalowych regałów dzięki antenom kierunkowym, podniesionym stawkom podstawowym (12/24 Mbps) i ograniczonemu Tx power.' },
          { criterion: 'Lokalna przeżywalność i bezpieczeństwo', weight: '25%', expectation: 'Udowadnia ciągłość działania lokalnego DHCP, DNS/WMS, Critical-Auth i sterowania L2 mimo awarii WAN lub centralnego ISE/ClearPass.' },
          { criterion: 'NAC OT brownfield i dostęp OEM', weight: '20%', expectation: 'Pasywne wykrywanie SPAN/NetFlow zamiast skanowania aktywnego oraz czasowe sesje jump OEM w IDMZ zatwierdzane przez operatora.' }
        ],
        referenceSolution: {
          hldSummary:
            'Przemysłowe zapory (FortiGate/PA-NGFW HA) egzekwują granice L3 między IT (L4), IDMZ (L3.5), WMS (L3) i odizolowanymi sieciami komórek (L2/L1) na wzmocnionych przełącznikach IE3400/CX 4100i. Lokalny węzeł przeżywalności ClearPass/ISE i lokalny DHCP w warstwie L3 podtrzymują pracę AGV i portów nawet przy całkowitym odcięciu WAN.',
          addressingMatrix: [
            'L4 Enterprise Campus: 10.60.0.0/16 | L3.5 IDMZ (Brokers/Relay): 10.61.30.0/24',
            'L3 Plant WMS / Local ClearPass PSN: 10.61.40.0/24 | AGV Wi-Fi 6E SSID: 10.61.50.0/23',
            'L2/L1 Cell A (Conveyors/PLCs): 10.62.10.0/24 | Cell B (Palletizers): 10.62.20.0/24 (Zero L2 między komórkami)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Ćwiczenie izolacji WAN: odpięcie łączy HQ na 60 min -> lokalne PLC, roaming AGV i lokalny PSN ClearPass pracują bez utraty palet.\n' +
            '2. Audyt kanału: pakiet z L4 User VLAN -> L2 PLC `10.62.10.15` trafia w jawne Deny + alert krytyczny SIEM.\n' +
            '3. Test przejścia AGV: 100 kolejnych przejść między alejkami trwa 22–41 ms bez zerwania keepalive PROFINET/MQTT.'
        }
      },
      'arch-arista-evpn-dc-2spine-4leaf-2border': {
        title: 'Korporacyjna fabryka Data Center Arista EVPN-VXLAN (2 Spine · 4 Leaf · 2 Border Leaf)',
        roleFocus: 'Principal Data Center Network Architect · Arista EOS EVPN-VXLAN',
        businessDrivers:
          'Konsolidacja trójwarstwowych hal serwerowych VLAN/HSRP w nieblokującą, zautomatyzowaną fabrykę Arista EOS Leaf-Spine EVPN-VXLAN z wielodostępnością (Corp, DMZ, PCI), dwutorowym podpięciem serwerów, deterministyczną inspekcją North-South na NGFW oraz subsekundowym przełączaniem poprzez Arista AVD i CloudVision.',
        requirements: [
          'Wdrożenie 2 przełączników Spine (`SPINE-1`, `SPINE-2`: Arista 7060X5), 4 Leaf w 2 parach MLAG (`LEAF-1A/1B`, `LEAF-2A/2B`: Arista 7050X4) oraz 2 Border Leaf (`BORDER-1`, `BORDER-2`) w oparciu o underlay 100G/400G eBGP (`RFC 7938` + `RFC 5549` BGP Unnumbered) i overlay eBGP L2VPN EVPN.',
          'Dwutorowe podłączenie serwerów obliczeniowych, hypervisorów i pamięci NVMe/TCP do par MLAG przez aktywne port-channele LACP z Anycast Gateway (`VARP` `ip virtual-router mac-address`) na każdym przełączniku Leaf.',
          'Implementacja Symmetric IRB EVPN-VXLAN dla 3 izolowanych VRF (`CORP-VRF`, `DMZ-VRF`, `PCI-VRF`) z unikalnymi L3VNI, deterministycznymi Route Distinguisher (`RD`), Route Target (`RT`) i mapowaniem VLAN->L2VNI (`10000 + VLAN-ID`).',
          'Zakończenie redundantnych połączeń L3Out na Border Leaf do zapór brzegowych NGFW (`AS 65200`) i dwóch routerów WAN Core (`AS 65300`) przez per-VRF eBGP (`VRF-lite`) oraz warunkową propagację `0.0.0.0/0` w EVPN Type-5.',
          'Pełna izolacja zarządzania `eAPI`, telemetrii `TerminAttr`/CloudVision, NTP i Syslog w dedykowanej sieci OOB `VRF MGMT`.'
        ],
        constraints: [
          'Wszystkie łącza Spine-Leaf, Spine-Border i MLAG Peer-Link muszą wymuszać Jumbo MTU >= 9216 bajtów (`show vxlan config-sanity` bez błędów).',
          'Zakaz bezpośredniego przecieku tras między VRF wewnątrz fabryki Leaf-Spine: cały ruch `CORP <-> DMZ <-> PCI` musi przechodzić inspekcję na klastrze NGFW za Border Leaf.',
          'Utrata MLAG Peer-Link nie może powodować split-brain VTEP (`peer-address heartbeat` w `VRF MGMT`, `reload-delay mlag 300`, `reload-delay non-mlag 330`).'
        ],
        deliverables: [
          'Pełny diagram topologii ASCII prezentujący łącza Spine/Leaf/Border, MLAG Peer-Link, serwery dwutorowe, NGFW/WAN L3Out i OOB `VRF MGMT`.',
          'Kompletna macierz adresacji, ASN, Loopback/VTEP, L2VNI/L3VNI, RD i RT dla VRF `CORP`, `DMZ` oraz `PCI`.',
          'Ślad pakietu Control-Plane i Data-Plane dla tras EVPN Type-2, Type-3 i Type-5 w ruchu East-West Symmetric IRB oraz North-South Border.',
          'Runbook testów domen awarii: utrata Spine, utrata MLAG Peer-Link oraz izolacja uplinków Border Leaf.'
        ],
        gradingRubric: [
          { criterion: 'Projekt eBGP Underlay/Overlay i Symmetric IRB', weight: '30%', expectation: 'Poprawne unikalne ASN wg RFC 7938, peering RFC 5549 link-local, `next-hop-unchanged` na Spine oraz Symmetric IRB ze wspólnym L3VNI per VRF.' },
          { criterion: 'Determinizm adresacji, VNI i RD/RT', weight: '25%', expectation: 'Rozdzielone `Loopback0` (Router-ID) od `Loopback1` (Anycast MLAG VTEP), spójne L2VNI `10000+VLAN`, L3VNI `500xx` i bezkolizyjne schematy `RD`/`RT`.' },
          { criterion: 'Odporność MLAG i analiza awarii', weight: '25%', expectation: 'Poprawnie opisuje przeliczanie ECMP na Spine, heartbeat `VRF MGMT` przeciw split-brain, `reload-delay` oraz przełączanie `0.0.0.0/0` na Border Leaf.' },
          { criterion: 'Border L3Out, izolacja NGFW i telemetria OOB', weight: '20%', expectation: 'Wymusza inspekcję inter-VRF na NGFW bez przecieków w fabryce oraz pełną separację zarządzania w `VRF MGMT` dla TerminAttr/CVP i AVD.' }
        ],
        referenceSolution: {
          hldSummary:
            'Przełączniki Spine (`AS 65100`) realizują wyłącznie eBGP Unnumbered (`RFC 5549`) oraz tryb route-server eBGP `evpn` (`next-hop-unchanged`) bez VTEP. Każda para MLAG dzieli adres Anycast VTEP na `Loopback1` przy zachowaniu unikalnych `Loopback0` i `RD <Loopback0>:<VNI>`. Ruch East-West routowany jest w Symmetric IRB przez L3VNI (`50010`/`50020`/`50030`) z Anycast VARP, natomiast ruch North-South oraz między-VRF przechodzi przez `VRF-lite` eBGP na Border Leaf do zapór NGFW (`AS 65200`).',
          addressingMatrix: [
            'ASNs: Spines=65100 | Leaf-1A/1B=65101 | Leaf-2A/2B=65102 | Border-1/2=65103 | NGFW-HA=65200 | WAN-Core=65300',
            'Loopback0 (Router-ID/EVPN): SPINE1=10.250.0.1/32, SPINE2=10.250.0.2/32, L1A=10.250.0.11/32, L1B=10.250.0.12/32, L2A=10.250.0.13/32, L2B=10.250.0.14/32, B1=10.250.0.21/32, B2=10.250.0.22/32',
            'Loopback1 (Wspólny MLAG Anycast VTEP): Leaf-1=10.250.1.11/32 | Leaf-2=10.250.1.12/32 | Border=10.250.1.21/32',
            'CORP-VRF: L3VNI 50010 (RT 50010:50010) | VLAN 110 Web/App 10.10.10.0/24 -> L2VNI 10110 | VLAN 111 DB 10.10.11.0/24 -> L2VNI 10111',
            'DMZ-VRF: L3VNI 50020 (RT 50020:50020) | VLAN 210 10.20.10.0/24 -> L2VNI 10210 | L3Out NGFW: 10.251.20.0/29',
            'PCI-VRF: L3VNI 50030 (RT 50030:50030) | VLAN 310 10.30.10.0/24 -> L2VNI 10310 | L3Out NGFW: 10.251.30.0/29',
            'OOB Management (VRF MGMT): 10.254.0.0/24 (Mgmt1 .11-.22, MLAG heartbeat, CVP/TerminAttr/Syslog .50-.55)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Diagram topologii ASCII + ścieżka tras Symmetric IRB (Type-2/Type-5) i NGFW L3Out zweryfikowane w projekcie referencyjnym.\n' +
            '2. Scenariusz awarii Spine (SPINE-1 down): BFD na eBGP wygasza sąsiedztwa w <300ms; ECMP przenosi 100% ruchu na SPINE-2.\n' +
            '3. Scenariusz utraty MLAG Peer-Link: Secondary widzi Primary przez heartbeat `VRF MGMT` (0 split-brain!) i blokuje porty dual-attached; Anycast VTEP 10.250.1.11 nadal działa.\n' +
            '4. Scenariusz izolacji Border Leaf: BORDER-1 wycofuje `0.0.0.0/0` Type-5; przełączniki Leaf kierują ruch North-South na BORDER-2 (<1s).'
        }
      },
      'arch-juniper-evpn-campus-srx-mist': {
        title: 'Wielobudynkowy kampus korporacyjny (Juniper EX4400/4650 EVPN-VXLAN + Mist Assurance + SRX MNHA)',
        roleFocus: 'Principal Campus & Security Architect · Juniper Mist & Junos EVPN',
        businessDrivers:
          'Modernizacja kampusu 4-budynkowego do jednej chmurowej fabryki Mist AI Wired/Wi-Fi Assurance opartej na Juniper EX4650/EX4400 EVPN-VXLAN oraz zaporach brzegowych SRX4120 Multinode High Availability (MNHA), eliminując pętle STP i kruchą warstwę L2 Chassis Cluster.',
        requirements: [
          'Wdrożenie Edge-Routed Bridging (ERB) EVPN-VXLAN między rdzeniem/dystrybucją (`EX4650-48Y`) a dostępem (`EX4400-48MP` PoE++) przy użyciu `MAC-VRF` (`vlan-aware`) i bram Anycast IRB.',
          'Połączenie szaf dostępowych i punktów dostępowych Mist AP45/AP47 poprzez All-Active EVPN ESI-LAG (`esi` + LACP active) zamiast rozciągniętego między budynkami Virtual Chassis.',
          'Integracja Mist Wired/Wi-Fi Assurance, Mist Access Assurance (chmurowe 802.1X EAP-TLS + RadSec `TCP/2083` + MAB/PSK IoT) i Marvis VNA (`SLE` + automatyczne `dPCAP`).',
          'Wdrożenie zapór brzegowych Juniper SRX4120 w trybie Multinode HA (`MNHA`) nad trasowanymi łączami L3 ICL + BFD do inspekcji między-VRF (`CORP-VRF`, `IOT-VRF`, `GUEST-VRF`).',
          'Dedykowane zarządzanie OOB w instancji `mgmt_junos`, Zero-Touch Mist (`outbound-ssh`) i telemetria NTP/Syslog.'
        ],
        constraints: [
          'Zakaz łączy L2 Chassis Cluster (fabric/control) między budynkami — MNHA synchronizuje stan wyłącznie po łączach trasowanych L3.',
          'Starsze czujniki BMS i kontrolery dostępu bez suplikanta 802.1X wymagają uwierzytelniania MAC w Mist Access Assurance oraz izolacji w `IOT-VRF`.',
          'Przełączenie po awarii Spine EX4650 lub węzła SRX MNHA musi mieścić się poniżej `<1 sekundy` bez zrywania aktywnych połączeń Teams/VoIP.'
        ],
        deliverables: [
          'Decyzja architektoniczna ERB EVPN-VXLAN vs CRB ze standardem portów `MAC-VRF` i `ESI-LAG`.',
          'Projekt topologii i routingu SRX4120 MNHA z synchronizacją Active/Backup, BFD oraz politykami stref bezpieczeństwa dla VRF.',
          'Specyfikacja szablonów Mist Org/Site dla przełączników i WLAN (progi SLE, Marvis Actions, RadSec/EAP-TLS).',
          'Macierz adresacji, ASN, VNI i ESI + lista testów akceptacyjnych pierwszego budynku.'
        ],
        gradingRubric: [
          { criterion: 'Projekt Junos ERB EVPN-VXLAN i ESI-LAG', weight: '30%', expectation: 'Prawidłowo rozdziela Spine/Border `EX4650` od Leaves `EX4400`, stosuje `MAC-VRF` z routingiem Type-5 oraz unikalne 10-bajtowe identyfikatory `ESI`.' },
          { criterion: 'SRX MNHA i izolacja wielo-VRF', weight: '25%', expectation: 'Zastępuje Chassis Cluster przez trasowany L3 MNHA ICL + BFD, terminując `CORP`, `IOT` i `GUEST` w osobnych strefach bez przecieków w fabryce.' },
          { criterion: 'Mist Assurance, Access Assurance i telemetria', weight: '25%', expectation: 'Projektuje szablony Mist, polityki RadSec EAP-TLS + IoT MAB, diagnostykę kabli Marvis i cele niezawodności SLE.' },
          { criterion: 'Odporność, OOB i testy akceptacyjne', weight: '20%', expectation: 'Czysta izolacja `mgmt_junos`, weryfikacja MTU >= 9216 oraz mierzalne testy awarii Spine, linku ESI-LAG i restartu węzła SRX MNHA.' }
        ],
        referenceSolution: {
          hldSummary:
            'Każdy budynek wdraża przełączniki dostępowe ERB `EX4400-48MP` podłączone dwutorowo (25G/100G) do pary rdzeniowej `EX4650` (`AS 65110` Spines, unikalne `AS 65111+` per Leaf) z `MAC-VRF` i Anycast IRB. Szafy i AP korzystają z EVPN `ESI-LAG` bez STP na uplinkach, a brzegowe `SRX4120` w trybie MNHA (L3 ICL + BFD) wymuszają stanowe polityki stref między VRF.',
          addressingMatrix: [
            'Underlay & EVPN Loopbacks: Lo0 10.250.10.0/24 | VTEP 10.250.11.0/24 | Spine AS 65110, Leaf AS 65111-65118',
            'CORP-VRF (L3VNI 50100): VLAN 110-140 (10.10.10.0/24 - 10.10.40.0/24 -> L2VNI 10110-10140) | Voice 10.10.200.0/23',
            'IOT-VRF (L3VNI 50200): VLAN 210-220 (10.20.10.0/23 -> L2VNI 10210-10220, ścisła lista dostępu tylko do BMS)',
            'GUEST-VRF (L3VNI 50300): Wi-Fi VLAN 310 (10.30.0.0/22 -> L2VNI 10310, wyjście wyłącznie przez SRX MNHA do Internetu)',
            'SRX MNHA: Active/Backup Node-1/2 L3 ICL 10.252.0.0/30 + BFD (100ms x 3) | OOB `mgmt_junos`: 10.254.10.0/24'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Płaszczyzna sterowania EVPN: `show bgp summary` i `show evpn database` potwierdzają zestawienie wszystkich Leaf EX4400 oraz propagację Type-2/Type-5.\n' +
            '2. Odporność ESI-LAG: wyłączenie 1 uplinku 25G na EX4400 -> Type-1 EAD mass-withdraw zbiega w <300ms przy 0 utraconych pakietów VoIP.\n' +
            '3. Przełączenie SRX MNHA: `show chassis high-availability information` potwierdza `In-Sync`; sesje `IOT-VRF` i `CORP-VRF` przeżywają bez ponownego uwierzytelniania.\n' +
            '4. Mist & Access Assurance: panel Mist wykazuje Switched SLE >99.5%, RadSec EAP-TLS `Accept` oraz przypisanie urządzeń IoT do `IOT-VRF`.'
        }
      },
      'arch-extreme-spbm-fabric-hospital': {
        title: 'Krytyczny kampus szpitalny: Extreme Fabric Connect (SPBM IS-IS, SMLT/vIST i Fabric Attach)',
        roleFocus: 'Principal Healthcare / OT Network Architect · Extreme Fabric Engine',
        businessDrivers:
          'Zapewnienie deterministycznej samonaprawy sieci poniżej sekundy, natywnego multicastu IP bez PIM dla wideo chirurgicznego i obrazowania PACS oraz ukrytej segmentacji rdzenia dla szpitala na 900 łóżek bez użycia Spanning Tree.',
        requirements: [
          'Zbudowanie bez-IP szkieletu kampusowego SPBM IS-IS (`802.1aq` / `802.1ah`) na Extreme Fabric Engine (`7520`/`5720` BCB/BEB) z parą Backbone VLAN (`B-VLAN 4051` i `4052`) do aktywno-aktywnego ECMP (`ECT`).',
          'Wdrożenie klastrów `Virtual IST (vIST)` SMLT na parach dystrybucyjnych BEB dla dwutorowych szaf serwerowych i dostępowych bez wąskich gardeł tradycyjnego łącza IST.',
          'Automatyzacja portów brzegowych Switch Engine (`5420`/`5520`) i AP Wi-Fi 6E/7 jako klientów **Fabric Attach (FA)** z uwierzytelnionymi TLV LLDP (`fa message-authentication`), dynamicznie wiążącymi porty do 24-bitowych `I-SID`.',
          'Ścisła segmentacja medyczna/OT przez **L3 VSN** (`MED-EHR`, `BIO-TELEMETRY`, `BMS-OT`, `CORP-ADMIN`, `GUEST` na `I-SID 50010–50050`), **L2 VSN** dla starszej telemetrii oraz natywny **IP Multicast over SPB** bez PIM.',
          'Integracja ExtremeCloud IQ (`XIQ`) CoPilot + Universal ZTNA (`RadSec TCP/2083`) z lokalną przeżywalnością RADIUS i inspekcją między-VRF przez zapory brzegowe.'
        ],
        constraints: [
          'Zero Spanning Tree na jakichkolwiek łączach międzywęzłowych fabryki (`NNI`); sprzętowy mechanizm `RPFC` matematycznie eliminuje pętle.',
          'Awaria dowolnego światłowodu rdzenia lub przełącznika BEB musi zamknąć się w `<200 ms`, aby nie przerwać telemetrii życiowej pacjentów i połączeń głosowych.',
          'Zakaz bezpośredniego routingu IT <-> Biomedycyna/OT: cały ruch między-VRF przechodzi inspekcję przez dwutorowe NGFW podpięte do wybranych `L3 VSN`.'
        ],
        deliverables: [
          'HLD szpitalnego Fabric Connect pokazujące rdzeń BCB, pary BEB `vIST/SMLT`, szafy dostępowe Fabric Attach i granice NGFW `L3 VSN`.',
          'Deterministyczny rejestr 24-bitowych `I-SID`, `B-VLAN`, `manual-area`, `nick-name` i `B-MAC` dla 5 VRF oraz strumieni multicast.',
          'Przewodnik wdrożenia urządzeń biomedycznych i BMS z uwierzytelnianiem Fabric Attach, profilowaniem i pracą autonomiczną bez WAN.',
          'Runbook akceptacyjny: odcięcie łącza NNI (`<200 ms`), restart węzła `vIST` SMLT oraz testy multicastu bez PIM.'
        ],
        gradingRubric: [
          { criterion: 'Płaszczyzna sterowania SPBM IS-IS i ECMP B-VLAN', weight: '30%', expectation: 'Poprawna konfiguracja IS-IS SPBM (`4051/4052`, unikalne `nick-name`/`system-id`, brak adresów IP na NNI i aktywne RPFC).' },
          { criterion: 'Architektura L2/L3 VSN i multicast medyczny/OT', weight: '25%', expectation: 'Czysta separacja `MED-EHR`, `BIO-TELEMETRY`, `BMS-OT` i `GUEST` na osobnych `L3 VSN` `I-SID`, granica NGFW i multicast SPB bez PIM.' },
          { criterion: 'Odporność vIST/SMLT i automatyzacja Fabric Attach', weight: '25%', expectation: 'Poprawna konfiguracja par `vIST` przez rdzeń SPBM oraz uwierzytelniony Fabric Attach z ochroną `bpdu-guard` na UNI.' },
          { criterion: 'Bezpieczeństwo medyczne, przeżywalność i XIQ', weight: '20%', expectation: 'Dowodzi ciągłości działania telemetrii lokalnej przy awarii WAN, ukrytej topologii rdzenia w `traceroute` i zbieżności `<200ms`.' }
        ],
        referenceSolution: {
          hldSummary:
            'Rdzeń `CORE-BCB1/2` (7520) i dystrybucja `DIST-A1/A2`, `DIST-B1/B2` (5720) pracują wyłącznie w Extreme Fabric Engine SPBM IS-IS (`manual-area 49.0010`, `B-VLAN 4051/4052`). Dystrybucja tworzy pary `vIST` SMLT, a przełączniki Switch Engine 5420 i AP automatycznie zgłaszają przynależność `I-SID` przez Fabric Attach. Ruch kliniczny izolowany jest w osobnych `L3 VSN` (`50010–50050`), a ruch między nimi kontroluje klaster NGFW.',
          addressingMatrix: [
            'SPBM Underlay: Area 49.0010 | B-VLAN 4051 (Nieparzyste I-SID, ECT 1) & 4052 (Parzyste I-SID, ECT 2) | Zero IP na NNI',
            'Nick-Names: CORE-BCB1=1.00.01, CORE-BCB2=1.00.02, DIST-A1=1.01.01, DIST-A2=1.01.02, DIST-B1=1.02.01, DIST-B2=1.02.02',
            'L3 VSN VRFs: MED-EHR (I-SID 50010, 10.110.0.0/16) | BIO-TELEMETRY (50020, 10.120.0.0/16) | BMS-OT (50030, 10.130.0.0/16) | GUEST (50040, 10.140.0.0/16)',
            'L2 VSN & Multicast: Nurse-Call L2VSN (10115) | Surgical-Video IGMP-SPB (10120, brak PIM/RP)',
            'OOB Management (`VR-Mgmt`): 10.254.20.0/24 (XIQ IQAgent TCP/443 & RadSec TCP/2083)'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Zdrowie rdzenia SPBM: `show isis adjacencies` wskazuje `UP` na każdym NNI; `show isis spbm` potwierdza aktywne B-VLAN 4051/4052.\n' +
            '2. vIST & Fabric Attach: `show virtual-ist` w stanie `UP`; `show fa assignment` potwierdza automatyczne wiązanie `I-SID 50010/50020` dla szaf Switch Engine.\n' +
            '3. Deterministyczna samonaprawa: odcięcie głównego łącza 100G Core NNI -> zbieżność IS-IS w 42 ms (`<200 ms`) bez straty pakietów wideo/telemetrii.\n' +
            '4. Stealth Core: `traceroute` z `MED-EHR` ukrywa węzły rdzenia BCB; próba dostępu `GUEST` -> `BIO-TELEMETRY` zostaje zablokowana na NGFW.'
        }
      },
      'arch-fortios-global-sase-advpn2': {
        title: 'Globalny wieloregionowy FortiGate 7.6 SD-WAN, ADVPN 2.0, FGCP HA oraz IKEv2 TCP/443 / ZTNA',
        roleFocus: 'Principal WAN & Security Architect · Fortinet FortiOS 7.6 & FortiManager',
        businessDrivers:
          'Standaryzacja 2 regionalnych Hubów Data Center i 80 globalnych oddziałów/fabryk w oparciu o FortiGate 7.6 Secure SD-WAN + ADVPN 2.0, klastry FGCP Active/Passive z akceleracją NP7, zarządzanie zmianą przez FortiManager 7.6 Workspace oraz nowoczesny dostęp zdalny Dial-Up IKEv2 (TCP/443 + Entra SAML) + ZTNA Access Proxy bez legacy SSL-VPN.',
        requirements: [
          'Wdrożenie regionalnych Hubów FGCP Active/Passive (`FortiGate 1800F/900G` z NP7, dedykowane `ha1`/`ha2` + OOB `ha-mgmt`, `session-pickup enable`) w EMEA i AMER dla oddziałów (`120G/200F`).',
          'Budowa tuneli BGP-per-Overlay na Loopbackach (`IKEv2`, `AES256-GCM`) spiętych z SD-WAN Performance SLA i **ADVPN 2.0** (`advpn-select enable`, `advpn-health-check`) dla optymalnych skrótów między oddziałami.',
          'Centralne zarządzanie GitOps/IaC w FortiManager 7.6 ADOM z trybem `Workspace`, znormalizowanymi interfejsami i bramkami CI `install-preview`.',
          'Dostęp zdalny dla FortiOS 7.6.3+ bez trybu tunelowego SSL-VPN: **Dial-Up IKEv2 IPsec** (`transport tcp` port `443` / fallback UDP `4500`) z **Entra ID SAML** + tagami postury **FortiClient 7.4.4+ EMS** oraz **ZTNA Access Proxy**.',
          'Przesyłanie kompletnej telemetrii SD-WAN, ADVPN, HA i ZTNA do FortiAnalyzer 7.6 oraz SIEM.'
        ],
        constraints: [
          'Zero konfiguracji trybu tunelowego SSL-VPN w docelowym projekcie FortiOS 7.6.3+ (tryb tunelowy SSL-VPN został całkowicie usunięty w 7.6.3).',
          'Nasłuch IKEv2 TCP/443 oraz ZTNA Access Proxy HTTPS/443 VIP MUSZĄ mieć osobne publiczne adresy IP, aby uniknąć kolizji gniazd na porcie 443.',
          'Wszystkie tunele overlay i dostępu zdalnego muszą zachować zgodność sprzętową NP7/CP9 oraz wymuszać `tcp-mss 1350`.'
        ],
        deliverables: [
          'Globalny HLD SD-WAN, ADVPN 2.0 i Remote Access z projektem FGCP HA, BGP-per-Overlay oraz rozdzieleniem publicznych VIP.',
          'Macierz adresacji, ASN, Loopback, tuneli overlay i progów SD-WAN Performance SLA.',
          'Specyfikacja potoku CI/CD FortiManager 7.6 Workspace oraz cofania rewizji ADOM.',
          'Projekt polityk bezpieczeństwa mapujący atrybuty Entra ID SAML i tagi EMS ZTNA na reguły IKEv2 TCP/443 i ZTNA Access Proxy.'
        ],
        gradingRubric: [
          { criterion: 'Projekt ADVPN 2.0, BGP-per-Overlay i SD-WAN SLA', weight: '30%', expectation: 'Czyste nakładki na Loopbackach, Route Reflector na Hubie z `route-map` SLA oraz wybór najlepszego skrótu przez ADVPN 2.0.' },
          { criterion: 'Dostęp zdalny FortiOS 7.6.3+ (IKEv2 TCP/443 & ZTNA)', weight: '25%', expectation: 'Usuwa SSL-VPN, rozdziela publiczne IP dla IKEv2 TCP/443 i ZTNA VIP oraz integruje Entra SAML i tagi EMS.' },
          { criterion: 'FGCP HA, akceleracja NP7 i dyscyplina MTU/MSS', weight: '25%', expectation: 'Obejmuje `ha1`/`ha2` + OOB `ha-mgmt`, `session-pickup`, szyfrowanie `aes256gcm` na NP7 oraz `tcp-mss 1350`.' },
          { criterion: 'Ład FortiManager 7.6 CI i rollback', weight: '20%', expectation: 'Stosuje blokady Workspace ADOM, mapowania znormalizowane, dry-run `install-preview` i cofanie rewizji/konfiguracji flash.' }
        ],
        referenceSolution: {
          hldSummary:
            'Huby EMEA (`FRA-HUB1/2`) i AMER (`IAD-HUB1/2`) działają jako klastry FGCP Active/Passive na FortiGate 1800F, terminując nakładki DIA/MPLS (`10.255.10.1-2`) dla oddziałów używających FortiOS 7.6 ADVPN 2.0 (`advpn-select enable`). Pracownicy zdalni z FortiClient 7.4.4+ łączą się przez Entra ID SAML do Dial-Up IKEv2 (`203.0.113.10:443` TCP), a wybrane aplikacje HTTPS/SSH działają przez ZTNA Access Proxy (`203.0.113.11:443`).',
          addressingMatrix: [
            'BGP ASNs: EMEA Hub AS 65400 | AMER Hub AS 65401 | Branch Spokes AS 65410-65499 (lub 4200000100+)',
            'Loopbacks & Overlays: Hub 10.255.10.0/24 | Branch 10.255.20.0/24 | Overlay-1 (DIA) 10.200.0.0/16 | Overlay-2 (MPLS/5G) 10.201.0.0/16',
            'Separacja publicznych VIP (brak kolizji TCP/443): Dial-Up IKEv2 TCP/443 = 203.0.113.10 | ZTNA Access Proxy TCP/443 = 203.0.113.11',
            'Pula klientów Remote Access: 10.212.0.0/16 (TCP MSS 1350) | OOB HA/FMG/FAZ: 10.254.30.0/24'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. FGCP i akceleracja: `get sys ha status` pokazuje zgodne sumy kontrolne; `diagnose npu np7 session-stats` potwierdza sprzętowy offload IPsec.\n' +
            '2. Skróty ADVPN 2.0: `diagnose sys sdwan health-check` spełnia SLA; `diagnose vpn tunnel list` w oddziale pokazuje aktywny tunel `shortcut` przez lepszy transport.\n' +
            '3. SAML IKEv2 TCP/443 i ZTNA: FortiClient 7.4.4+ autoryzuje się przez Entra SAML na `203.0.113.10:443`; ZTNA weryfikuje tagi EMS na `203.0.113.11:443`.'
        }
      },
      'arch-k8s-cilium-hybrid-ngfw': {
        title: 'Korporacyjny Kubernetes Bare-Metal i hybrydowy: Cilium eBPF, BGP Control Plane, Gateway API i NGFW',
        roleFocus: 'Principal Cloud-Native & Network SRE Architect · Kubernetes, Cilium & PAN-OS',
        businessDrivers:
          'Usunięcie wąskich gardeł O(n) w `kube-proxy iptables` oraz rozrostu adnotacji NGINX Ingress w klastrach bare-metal i hybrydowych poprzez standaryzację na Cilium eBPF, rozgłaszanie VIP przez Cilium BGP Control Plane, Kubernetes Gateway API v1.2, deterministyczny Cilium Egress Gateway dla zapór Palo Alto NGFW i bezpętlowy Split-DNS.',
        requirements: [
          'Wdrożenie Cilium 1.16/1.17 eBPF z `kube-proxy-replacement: true`, tożsamościami `CiliumIdentity`, politykami `CiliumNetworkPolicy` L3/L4/L7/DNS oraz obserwowalnością Hubble.',
          'Konfiguracja **Cilium BGP Control Plane** (`CiliumBGPClusterConfig`, `CiliumBGPAdvertisement`) do sesji eBGP z parami przełączników ToR rozgłaszających `/32` VIP-y `LoadBalancerIPPool` i Pod CIDR.',
          'Adopcja **Kubernetes Gateway API v1.2** (`GatewayClass` `cilium`, `Gateway`, `HTTPRoute`, `ReferenceGrant`) rozdzielająca uprawnienia platformy i zespołów aplikacyjnych bez starych zasobów `Ingress`.',
          'Wdrożenie **Cilium Egress Gateway** (`CiliumEgressGatewayPolicy`) kierującego ruch wychodzący z regulowanych namespace (`pci-pay`, `erp-sync`) na deterministyczne IP wyjściowe dla symetrycznej inspekcji na klastrze Palo Alto NGFW.',
          'Integracja Split-DNS łącząca CoreDNS (`corp.internal`) z korporacyjnym Infoblox/PA DNS Proxy bez pętli zapytań.'
        ],
        constraints: [
          'Interfejsy SVI na przełącznikach ToR muszą pracować z uRPF w trybie `loose` (nigdy `strict`), jeśli włączony jest tryb DSR (`loadBalancer.mode: dsr`), lub wymagać trybu `snat`.',
          'Cały ruch między regulowanymi Podami (`pci-pay`) a zewnętrznymi API lub bazami on-prem musi wracać symetrycznie przez aktywną zaporę Palo Alto NGFW (`0` odrzuceń non-syn).',
          'MTU na `veth` Podów musi dokładnie uwzględniać tryb przesyłania (`1500` Native BGP vs `1450` VXLAN vs `1390` WireGuard+VXLAN).'
        ],
        deliverables: [
          'Projekt przepływu pakietów i tożsamości od klienta zewnętrznego przez ToR ECMP -> Gateway API -> Pod oraz Pod -> `CiliumEgressGatewayPolicy` -> Palo Alto NGFW.',
          'Kontrakt peeringu Cilium BGP Control Plane + ToR eBGP z weryfikacją uRPF i MTU.',
          'Specyfikacja ról Gateway API v1.2 i `ReferenceGrant` zastępująca adnotacje `ingress-nginx`.',
          'Runbook hybrydowego Split-DNS oraz alertów error-budget SLO opartych na Hubble.'
        ],
        gradingRubric: [
          { criterion: 'Inżynieria Cilium eBPF, KPR i BGP Control Plane', weight: '30%', expectation: 'Poprawnie projektuje `kubeProxyReplacement`, sesje eBGP `CiliumBGPClusterConfig` do ToR, rozgłaszanie `/32` oraz `loose` uRPF i budżet MTU.' },
          { criterion: 'Architektura wielozespołowa Gateway API v1.2', weight: '25%', expectation: 'Rozdziela zarządzanie `Gateway`/TLS od `HTTPRoute` przez `ReferenceGrant`, w tym podział canary i reguły L7.' },
          { criterion: 'Egress Gateway i symetria z Palo Alto NGFW', weight: '25%', expectation: 'Wykorzystuje deterministyczne `egressIP` w `CiliumEgressGatewayPolicy` spójne z regułami NAT/Security NGFW i przełączaniem HA.' },
          { criterion: 'Hybrydowy DNS, telemetria Hubble i SRE', weight: '20%', expectation: 'Zapobiega pętlom CoreDNS <-> Infoblox, dba o cache proxy `toFQDNs` i mierzy opóźnienia oraz kody 5xx w Hubble.' }
        ],
        referenceSolution: {
          hldSummary:
            'Węzły Kubernetes bare-metal działają w Cilium Native Routing (`kubeProxyReplacement: true`) z sesjami `CiliumBGPClusterConfig` eBGP (`AS 65200`) do ToR (`AS 65011/65012`). Ruch wejściowy przez ECMP `/32` trafia do Cilium Envoy `Gateway`, a ruch wychodzący z `pci-pay` przechodzi przez wyznaczone węzły Egress Gateway (`10.40.250.10/32`), utrzymując stały źródłowy adres IP i symetrię powrotu przez zaporę Palo Alto NGFW.',
          addressingMatrix: [
            'Pod CIDR: 10.244.0.0/16 (/24 per node) | Service ClusterIP: 10.96.0.0/12 | Gateway VIP Pool: 198.51.100.64/26',
            'Nodes: 10.40.10.0/24 | Dedekowane SNAT IP EgressGW: 10.40.250.10/32 & .11/32',
            'BGP ASNs: ToR-1=65011, ToR-2=65012 | Cilium BGP=65200 | Palo Alto NGFW HA=65210'
          ],
          validationChecklist:
            '# (Simulated evidence)\n' +
            '1. Płaszczyzna eBPF/BGP: `cilium status` pokazuje `KubeProxyReplacement: True`; `cilium bgp routes advertised ipv4 unicast` potwierdza `/32` VIP-y na obu ToR.\n' +
            '2. Gateway API v1.2: `kubectl get gateway,httproute,referencegrant -A` wykazuje `Programmed=True` bez starych zasobów Ingress.\n' +
            '3. Symetria EgressGW -> NGFW: `cilium bpf egress list` wskazuje `10.40.250.10`; logi PAN-OS pokazują czyste sesje bez dropów asymetrycznych.'
        }
      }
    },
    migrationProjects: {
      'mig-catalyst-3850-4500-to-c9k-svl': {
        title: 'Migracja Cisco Catalyst 3850/4500 -> Catalyst 9300/9500 StackWise Virtual (SVL)',
        sourcePlatform: 'Cisco Catalyst 4500X/4507R+E VSS (IOS-XE 3.x) i stosy dostępowe Catalyst 3850',
        targetPlatform: 'Cisco Catalyst 9500-48Y4C StackWise Virtual (IOS-XE 17.12 LTS) i stosy Catalyst 9300',
        scopeAndRisk:
          'Wymiana wycofywanych par dystrybucyjnych 4500 VSS i stosów dostępowych 3850 obsługujących 1800 końcówek, telefonów VoIP i kamer w 6 pionach budynku. Główne ryzyka: kolizje LACP Partner System-ID, ukryte przejęcie Root Bridge STP, niekompatybilna optyka oraz split-brain przy błędnym okablowaniu SVL/DAD.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Inwentaryzacja przedmigracyjna, audyt optyki i testy laboratoryjne',
            scope: 'Inwentaryzacja, normalizacja konfiguracji, wygrzewanie na stole',
            steps: [
              'Zebranie bazowych wyjść `show tech`, `show etherchannel summary`, `show spanning-tree root`, `show ip bgp/ospf neighbor`, `show interfaces transceiver` oraz tablic MAC/ARP.',
              'Weryfikacja starych wkładek SFP/SFP+ w matrycy Cisco TMG i wymiana nieobsługiwanych modułów na optykę 25G/10G z obsługą DOM.',
              'Przygotowanie pary C9500-SVL na stole testowym z Golden Image IOS-XE 17.12.x, dedykowanymi łączami 100G SVL i niezależnym łączem DAD 10G fast-hello oraz test odłączenia SVL.'
            ],
            exitCriteria: 'Para C9500-SVL przełącza się w <1s i poprawnie odzyskuje stan DAD; 100% VLAN, ACL, `ip helper-address` i szablonów 802.1X zwalidowanych.'
          },
          {
            wave: 'Wave 1',
            name: 'Równoległe wdrożenie dystrybucji i przełączenie bram L3',
            scope: 'Wstawienie C9500-SVL obok istniejącego 4500 VSS',
            steps: [
              'Montaż pary C9500-SVL i zestawienie trasowanego tranzytu OSPF/BGP do firewalla/WAN z zawyżonym kosztem OSPF (`1000`), aby nie przyciągać ruchu przedwcześnie.',
              'Wstępne skonfigurowanie wyłączonych interfejsów SVI, szablonów LACP i docelowego priorytetu STP `4096`.',
              'Przełączenie bram L3 w niedzielnym oknie 02:00: wyłączenie starych SVI na 4500, włączenie SVI na C9500-SVL, obniżenie kosztu OSPF do `10` i weryfikacja łączności.'
            ],
            exitCriteria: 'Wszystkie SVI obsługiwane przez C9500-SVL; 100% sąsiedztw OSPF/BGP w stanie Full; zero utraty pakietów w testach kontrolnych.'
          },
          {
            wave: 'Wave 2',
            name: 'Wymiana szaf dostępowych (3850 -> C9300) falami po pionach',
            scope: '2 szafy dostępowe na jedno nocne okno serwisowe',
            steps: [
              'Wstępne przygotowanie nowych stosów C9300 z mapowaniem portów, VLAN, 802.1X i serwerów `radius dynamic-author` (wszystkie PSN ISE) wygenerowanym skryptem Python.',
              'Przepięcie uplinków światłowodowych z 4500 VSS na port-channele LACP `mode active` na C9500-SVL i weryfikacja flag `(P)` po obu stronach.',
              'Przełożenie kabli krosowych RJ45 na stos C9300 oraz weryfikacja poboru PoE+, wpisów DHCP Snooping/DAI i autoryzacji ISE EAP-TLS + CoA.'
            ],
            exitCriteria: '100% portów aktywnych; `Po1(SU)` zgrupowany symetrycznie na obu węzłach SVL; brak alertów STP TCN i `MACFLAP`.'
          },
          {
            wave: 'Wave 3',
            name: 'Wycofanie starego 4500 VSS i finalne utwardzenie',
            scope: 'Sprzątanie końcowe i przekazanie do eksploatacji',
            steps: [
              'Potwierdzenie braku aktywnych adresów MAC i wpisów ARP/OSPF na starym 4500 VSS.',
              'Ustawienie deterministycznego priorytetu STP `4096`, włączenie `bpduguard`/`loopguard` i usunięcie tymczasowych mostków L2 między 4500 a C9500.',
              'Archiwizacja złotych konfiguracji w Git/Catalyst Center oraz aktualizacja NetBox i monitoringu.'
            ],
            exitCriteria: 'Stary 4500 VSS bezpiecznie wyłączony; test awarii jednego węzła SVL przechodzi z konwergencją <1s.'
          }
        ],
        verificationGates: [
          'Gate 1 (Płaszczyzna sterowania): `show stackwise-virtual link` i `dual-active-detection` OBA w stanie `Up/Ready` przed podłączeniem dostępu.',
          'Gate 2 (Symetria LACP): każdy przełącznik C9300 widzi wszystkie uplinki ze stanem `(P)` i jednym Partner System-ID.',
          'Gate 3 (Zero pętli): `show spanning-tree detail` nie wykazuje nieoczekiwanych TCN przez 15 minut po przełączeniu.'
        ],
        rollbackPlan:
          'Utrzymanie zasilanego 4500 VSS z tymczasowym łączem między-dystrybucyjnym w trakcie Wave 1/2: w razie awarii wyłączyć SVI na C9500-SVL, podnieść SVI na 4500 VSS i cofnąć oznaczone 1:1 uplinki szaf dostępowych.',
        commonFailureTraps: [
          'Konfiguracja statycznego `channel-group mode on` zamiast `lacp active` na SVL, co grozi pętlą przy awarii DAD.',
          'Brak weryfikacji `udld aggressive` i polaryzacji światłowodów na nowej optyce 25G/100G BiDi/SR4.',
          'Pozostawienie starego 4500 jako Root Bridge STP przez tymczasowy trunk migracyjny, powodujące ruch okrężny przez łącze 10G.'
        ]
      },
      'mig-fortigate-asa-to-panos-post-expedition': {
        title: 'Migracja FortiGate / Cisco ASA -> Palo Alto PAN-OS po zakończeniu wsparcia Expedition (EOL)',
        sourcePlatform: 'Cisco ASA 9.x (Policy Crypto-Maps i ACL) / Fortinet FortiGate 6.x–7.x',
        targetPlatform: 'Para Palo Alto PA-3420/5410 HA (PAN-OS 11.1) zarządzana przez Panorama',
        scopeAndRisk:
          'Migracja zapór brzegowych, 45 tuneli IPsec, 18 publicznych VIP DMZ oraz ~1400 reguł L4 na PAN-OS 11.1 po zakończeniu wsparcia narzędzia Palo Alto Expedition (EOL 2025). Największe zagrożenia to przeniesienie martwych reguł, pomylenie logiki Pre-NAT IP w PAN-OS Security Policy oraz brakujące App-ID.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Czysta inwentaryzacja Post-Expedition i deterministyczna translacja Python',
            scope: 'Czyszczenie reguł bez trafień i automatyczna konwersja schematów',
            steps: [
              'Eksport zanonimizowanych konfiguracji i statystyk trafień z 90 dni; usunięcie martwych reguł (redukcja bazy reguł o ~35–45%).',
              'Przetłumaczenie obiektów i czystych reguł L4 do Panorama przez deterministyczny parser Python + `pan-os-python` / Terraform (jawnie rozdzielając NAT od reguł bezpieczeństwa z Pre-NAT IP).',
              'Walidacja CI sprawdzająca parowanie każdego VIP DMZ (`203.0.113.x`) z regułą Pre-NAT i odwzorowanie ACL crypto-map ASA na Proxy-ID IKEv2.'
            ],
            exitCriteria: '100% aktywnych reguł, VIP i tuneli poprawnie przechodzi walidację `commit check` w Panorama bez osieroconych obiektów.'
          },
          {
            wave: 'Wave 1',
            name: 'Testy HA, telemetria stref i nieinwazyjny pilotaż VPN/VIP',
            scope: 'Weryfikacja klastra w laboratorium i testowego VIP',
            steps: [
              'Zbudowanie klastra PA-3420 Active/Passive z dedykowanym HA1, HA1-Backup (MGT), HA2 i HA2-Keepalive oraz test przełączenia.',
              'Przeniesienie 2 mało krytycznych tuneli partnerskich (`tunnel.x` MTU `1400`, MSS `1350`) z kontrolą dużych pakietów DF.',
              'Testy `test nat-policy-match`, `test security-policy-match` i symetrii hairpin/Split-DNS na kanarkowym VIP.'
            ],
            exitCriteria: 'Przełączenie HA trwa <2s bez utraty sesji; testowy VPN i DNAT przechodzą z wewnątrz i z zewnątrz.'
          },
          {
            wave: 'Wave 2',
            name: 'Przełączenie brzegu L3 (z początkowym zachowaniem ścisłych portów L4)',
            scope: 'Weekendowe okno cięcia — najpierw przewidywalny parytet L4',
            steps: [
              'Utrzymanie przez pierwsze 7 dni reguł opartych na konkretnych portach L4 (`service` + logowanie + Threat Profiles), aby klasyfikacja App-ID nie zablokowała biznesu w noc cięcia.',
              'Wyłączenie portów na starym ASA/FortiGate, odświeżenie ARP/BGP u operatorów i włączenie interfejsów PAN-OS HA.',
              'Kontrola wszystkich 18 VIP DMZ, pul NAT, VPN oraz logowania SIEM.'
            ],
            exitCriteria: '100% aplikacji produkcyjnych działa; brak nieoczekiwanych blokad `interzone-default` w logach ruchu.'
          },
          {
            wave: 'Wave 3',
            name: 'Etapowe wymuszanie App-ID (Policy Optimizer) i wyłączenie starego sprzętu',
            scope: 'Dni 7–30 po przełączeniu — dociskanie Zero-Trust',
            steps: [
              'Wykorzystanie Panorama Policy Optimizer (`Apps Seen` z 14–30 dni) do konwersji reguł L4 na ścisłe App-ID + `application-default`.',
              'Uruchomienie SSL Forward Proxy / Inbound Inspection na zatwierdzonych kategoriach oraz strojenie Threat/WildFire.',
              'Bezpieczna archiwizacja konfiguracji ASA/FortiGate i wyłączenie starego sprzętu.'
            ],
            exitCriteria: '>95% reguł egzekwowanych poprzez ścisłe App-ID + `application-default`; stare urządzenia wyłączone.'
          }
        ],
        verificationGates: [
          'Gate 1 (Symulacja przed cięciem): każdy VIP DNAT potwierdzony poleceniem `test security-policy-match` na Pre-NAT IP + Post-NAT Zone.',
          'Gate 2 (Parytet VPN): 100% przeniesionych Proxy-ID wykazuje ruch w obu kierunkach bez błędów `TS_UNACCEPTABLE` i PMTUD.',
          'Gate 3 (Gotowość HA): `show high-availability all` potwierdza synchronizację konfiguracji i stanu HA2 przed Wave 2.'
        ],
        rollbackPlan:
          'Pozostawienie starej pary ASA/FortiGate zasilanej z portami `shutdown` i podpiętymi kablami przez 72h po Wave 2: wycofanie polega na zgaszeniu portów PAN-OS, podniesieniu starych interfejsów i wyczyszczeniu ARP (`<15 min` RTO).',
        commonFailureTraps: [
          'Próba uruchomienia niewspieranego narzędzia Palo Alto Expedition zamiast czystej translacji Python/Panorama.',
          'Przekładanie reguł VIP FortiGate bezpośrednio na wewnętrzny adres `192.168.x.x` zamiast Pre-NAT VIP w PAN-OS Security Policy.',
          'Jednoczesne włączenie restrykcyjnego App-ID i cięcia sprzętowego L3 w tej samej godzinie.'
        ]
      },
      'mig-cisco-wlc-ise-to-aruba-aos10-cppm': {
        title: 'Migracja Cisco AireOS/9800 WLC & ISE -> HPE Aruba AOS-10 / ClearPass',
        sourcePlatform: 'Cisco 9800-CL / AireOS 5520 WLC + Cisco AP-2802/9120 + Cisco ISE 3.1',
        targetPlatform: 'Aruba AP-635/655 (AOS-10.6 w Aruba Central) + klaster HPE Aruba ClearPass 6.11',
        scopeAndRisk:
          'Przeniesienie 12 biur regionalnych i 4 magazynów (~650 AP, 8000 stacji i skanerów) z ekosystemu Cisco na Aruba AOS-10 + ClearPass z zachowaniem nieprzerwanego zaufania certyfikatów maszynowych 802.1X EAP-TLS.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Uzgodnienie zaufania PKI, klaster ClearPass i gotowość CoA na przełącznikach',
            scope: 'Fundament tożsamości bez wpływu na użytkowników',
            steps: [
              'Postawienie klastra ClearPass Publisher/Subscriber, import łańcuchów CA oraz wystawienie certyfikatów RADIUS z zaufanym CN/SAN zgodnym z politykami GPO.',
              'Odtworzenie polityk autoryzacji z ISE jako Enforcement Profiles w ClearPass i sprawdzenie zgodności CoA (`UDP/3799` vs `1700`) na przełącznikach.',
              'Konfiguracja proxy RADIUS umożliwiającego równoległą obsługę starych AP Cisco i nowych Aruba podczas migracji.'
            ],
            exitCriteria: 'Testowe laptopy uwierzytelniają się przez EAP-TLS do ClearPass bez komunikatów o certyfikacie w Windows/macOS.'
          },
          {
            wave: 'Wave 1',
            name: 'Kalibracja RF w Aruba Central i wdrożenie pilotażowego piętra AOS-10',
            scope: 'Pojedyncze piętro lub testowa alejka magazynowa',
            steps: [
              'Import planów Ekahau do Aruba Central; konfiguracja SSID (`Corp-Secure`, `Guest-Portal`, `WH-Corp`), minimalnych stawek podstawowych `12/24 Mbps`, ograniczonej mocy ARM oraz test `802.11r`/`k`/`v` ze skanerami Zebra.',
              'Weryfikacja budżetu PoE+ / 802.3bt i portów trunk VLAN na przełącznikach, wymiana AP poza zmianą produkcyjną.',
              'Testy spacerowe roamingu oraz analiza Access Tracker (`EAP-TLS` + `CoA`) w ClearPass.'
            ],
            exitCriteria: 'Roaming przy `-67 dBm` w `<50 ms`; zero ostrzeżeń certyfikatowych; 100% poprawnych decyzji `ACCEPT` i CoA.'
          },
          {
            wave: 'Wave 2',
            name: 'Fale wymiany punktów dostępowych budynek po budynku',
            scope: '1–2 biura lub 1 magazyn na weekend',
            steps: [
              'Wstępne przypisanie AP Aruba w grupach Aruba Central z docelowymi nazwami, rezerwacją DHCP i profilami RF.',
              'Kompletna wymiana całego piętra/budynku w jednym oknie (unikanie długotrwałego sąsiedztwa Cisco i Aruba na tym samym SSID).',
              'Weryfikacja statusu online w Aruba Central, sesji ClearPass, wykorzystania pul DHCP oraz jakości głosu VoIP.'
            ],
            exitCriteria: '100% obiektu na AP Aruba + ClearPass RADIUS; brak aktywnych AP Cisco w eterze obiektu.'
          },
          {
            wave: 'Wave 3',
            name: 'Przełączenie przewodowego NAC (ISE -> ClearPass) i wyłączenie WLC/ISE',
            scope: 'Migracja przełączników dostępowych 802.1X/MAB oraz wycofanie Cisco WLC/ISE',
            steps: [
              'Przekierowanie grup RADIUS na przełącznikach Catalyst/Aruba CX budynek po budynku na klaster ClearPass z działającym CoA.',
              'Dostrajanie reguł ClearPass Profiler dla drukarek i kamer MAB na podstawie Access Tracker.',
              'Wyłączenie Cisco 9800 WLC i węzłów ISE PSN po 30 dniach bez ruchu na starych kontrolerach.'
            ],
            exitCriteria: 'Przewodowy i bezprzewodowy NAC w pełni na ClearPass; stare WLC/ISE bezpiecznie wyłączone.'
          }
        ],
        verificationGates: [
          'Gate 1 (Ciągłość certyfikatów): stacje końcowe łączą się z ClearPass bez modyfikacji zaufanych głównych urzędów CA w GPO.',
          'Gate 2 (Koegzystencja RF): żadne piętro nie jest podzielone pół na pół między AP Cisco i Aruba na tym samym SSID 802.1X.',
          'Gate 3 (Cykl CoA): odbicie portu z kwarantanny do sieci produkcyjnej przez CoA działa na przełącznikach i AP AOS-10.'
        ],
        rollbackPlan:
          'Podczas wymiany budynku w Wave 2 oznaczone AP Cisco pozostają pod ręką wraz z konfiguracją na 9800 WLC: w razie awarii wyłączyć zasilanie PoE portów Aruba i wpiąć oznaczone AP Cisco na właściwe porty.',
        commonFailureTraps: [
          'Użycie innego CN/SAN certyfikatu serwera RADIUS w ClearPass niż oczekiwany w regule `Validate Server Certificate` GPO.',
          'Praca obok siebie AP Cisco i Aruba z identycznym SSID powodująca zrywanie szybkiego roamingu między kontrolerami.',
          'Włączenie w ciemno `802.11r FT-over-DS` na starszych skanerach magazynowych bez weryfikacji firmware.'
        ]
      },
      'mig-catalyst-to-juniper-ex-mist': {
        title: 'Cisco Catalyst C3850/C9300 -> Juniper EX4100/EX4400 i Mist Wired/Access Assurance',
        sourcePlatform: 'Stosy dostępowe Cisco Catalyst 3850/9300 (IOS-XE, Rapid-PVST+, Cisco ISE)',
        targetPlatform: 'Juniper EX4100/EX4400 (Junos OS 23.4+, EVPN-VXLAN / VC, Mist Wired & Access Assurance)',
        scopeAndRisk:
          'Migracja 24 szaf dostępowych (~2200 końcówek, AP, telefonów VoIP i kamer PoE) ze stosów Catalyst + ISE na zarządzane z chmury Mist przełączniki EX4100/EX4400 i Mist Access Assurance. Kluczowe ryzyka: niezgodność BPDU między Cisco Rapid-PVST+ a pojedynczą instancją RSTP w Junos, budżet PoE++, zmiana portu RADIUS CoA (`1700` vs `3799`) oraz zaufanie certyfikatu EAP-TLS.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Inwentaryzacja, automatyczne mapowanie portów i parytet Mist Access Assurance',
            scope: 'Audyt optyki/PoE i uzgodnienie PKI',
            steps: [
              'Parsowanie `show running-config`, `show cdp neighbors`, `show power inline` i `show authentication sessions` ze stosów Cisco w Pythonie na profile portów Mist.',
              'Weryfikacja optyki 10G/25G i mocy PoE++; przygotowanie EX4100/EX4400 z identycznym łańcuchem CA oraz RadSec (`TCP/2083`) / CoA (`UDP/3799`).',
              'Budowa szablonów Mist Org/Site Switch Templates (`Dynamic Port Configuration`, `LLDP-MED`, `storm-control`, `bpdu-block-on-edge`, OOB `mgmt_junos`).'
            ],
            exitCriteria: '100% profili portów przełożone na szablony Mist; testowy EX4400 zdaje EAP-TLS, MAB, CoA bounce i LLDP-MED VoIP.'
          },
          {
            wave: 'Wave 1',
            name: 'ZTP w Mist, uplinki LACP i higiena granicy STP',
            scope: 'Onboarding chmurowy i pilotażowa szafa',
            steps: [
              'Dodanie przełączników EX do Mist przez Claim Code i pobranie docelowej wersji Junos oraz szablonów po wyjściu `TCP/443`/`TCP/2200`.',
              'Konfiguracja aktywnych trunków LACP do rdzenia z tymczasową zgodnością `vstp` wyłącznie na połączeniach migracyjnych do starego rdzenia Cisco.',
              'Przełączenie pierwszej pilotażowej szafy poza godzinami pracy i obserwacja wskaźników Mist Wired SLE oraz Marvis Actions.'
            ],
            exitCriteria: 'Pilotażowy stos EX4400 Online w Mist; aktywne LACP z dwoma węzłami rdzenia; 0 pętli STP i ostrzeżeń o brakujących VLAN.'
          },
          {
            wave: 'Wave 2',
            name: 'Fale wymiany szaf dostępowych (EAP-TLS, Voice i IoT)',
            scope: '2–3 szafy na nocne okno serwisowe',
            steps: [
              'Wstępne okablowanie szaf EX z mapą krosowania 1:1 RJ45 oraz regułami `dhcp-snooping` i `dynamic-arp-inspection`.',
              'Przepięcie światłowodów uplink na LACP do rdzenia, przeniesienie kabli miedzianych i kontrola zasilania PoE+ dla AP oraz kamer.',
              'Walidacja zdarzeń w Mist Access Assurance: stacje EAP-TLS w `Corp`, telefony w Voice VLAN przez `LLDP-MED` i drukarki w MAB.'
            ],
            exitCriteria: '100% końcówek w szafie uwierzytelnionych (`Wired Successful Connects > 99.5%`); brak przekroczeń PoE.'
          },
          {
            wave: 'Wave 3',
            name: 'Utwardzenie STP, wyłączenie ISE i przekazanie do operacji Marvis',
            scope: 'Sprzątanie przejściowe i stała telemetria',
            steps: [
              'Usunięcie przejściowego `vstp` po odłączeniu starych łącz Cisco i wymuszenie jednolitego `rstp` + `edge` + `bpdu-block-on-edge`.',
              'Przeniesienie reszty accountingu/CoA z ISE do Mist Access Assurance / RadSec i 14-dniowa obserwacja czystych metryk.',
              'Wyłączenie wycofanych stosów C3850/C9300, archiwizacja w Git i uruchomienie alertów Marvis na usterki kabli TDR.'
            ],
            exitCriteria: 'Wszystkie 24 szafy zarządzane deklaratywnie z Mist; zero starych przełączników Catalyst w produkcji.'
          }
        ],
        verificationGates: [
          'Gate 1 (Gotowość PKI i CoA): testowy EX4400 uwierzytelnia laptopy przez Mist Access Assurance / RadSec z 0 błędów GPO i poprawnym odbiciem CoA.',
          'Gate 2 (Integralność STP i LACP): `show lacp interfaces` wykazuje `Collecting Distributing`, a `show spanning-tree bridge` 0 niepożądanych zmian korzenia.',
          'Gate 3 (Bramka Mist Wired SLE): szafa po cięciu utrzymuje `Successful Connects > 99%` i `Switch Health > 99%` przez 48h przed kolejną falą.'
        ],
        rollbackPlan:
          'Przez 72h po każdej fali wyłączone stosy Cisco 3850/9300 z oznaczonymi 1:1 kablami czekają w szafie: w razie blokady NAC lub urządzeń przemysłowych odłączyć EX, przepiąć oznaczone kable na Cisco i podać zasilanie (`<45 min` RTO).',
        commonFailureTraps: [
          'Połączenie Junos z pojedynczym `rstp` do trunków Cisco Rapid-PVST+ z VLAN innymi niż 1 — BPDU dla VLAN 10/20/30 mogą przechodzić przezroczysto i powodować pętle.',
          'Pominięcie odpowiednika `persistent-mac` lub profili `lldp-med` VoIP, przez co telefony blokują się w nieautoryzowanym VLAN.',
          'Rozbieżność portu RADIUS CoA (`Cisco 1700` vs `RFC 5176 3799`) lub brak wskazania źródła z `mgmt_junos`.'
        ]
      },
      'mig-nexus-vpc-to-arista-evpn': {
        title: 'Migracja Data Center Cisco Nexus vPC VLAN/HSRP -> Arista EOS MLAG i EVPN-VXLAN Leaf-Spine',
        sourcePlatform: 'Rdzeń/dostęp Cisco Nexus 9000/5000 vPC (NX-OS, klasyczne L2 VLAN, HSRP, Rapid-PVST+)',
        targetPlatform: 'Arista EOS 4.32+ (2-Spine · MLAG Leaf · Border Leaf EVPN-VXLAN Symmetric IRB, VARP, AVD)',
        scopeAndRisk:
          'Przeniesienie 350 dwutorowych hypervisorów, macierzy storage i serwerów baz danych z wysłużonego Nexus vPC + HSRP na nową fabrykę Arista EOS Leaf-Spine EVPN-VXLAN bez wielogodzinnych przerw. Główne ryzyka to jednoczesny dual-active bramy HSRP i VARP, przejęcie korzenia STP przez most migracyjny L2 oraz obcinanie jumbo pakietów VXLAN na łączach 1500B.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Audyt topologii NX-OS, modelowanie Arista AVD i wygrzewanie równoległego poda',
            scope: 'Eksport stanów, walidacja CI AVD i testy awarii offline',
            steps: [
              'Eksport z Nexus `show vpc`, `show hsrp all`, `show mac address-table`, `show ip arp` i rejestru VLAN/SVI do NetBox; sprawdzenie MTU `9216` na całym nowym okablowaniu Spine/Leaf/Border.',
              'Wygenerowanie konfiguracji YAML Arista AVD (`eos_designs`) dla nowej fabryki 2-Spine + 4-Leaf + 2-Border EVPN-VXLAN (Symmetric IRB, Anycast VARP, `VRF MGMT`); testy w CI/Batfish.',
              'Kontrolowane testy awarii na odizolowanym podzie Arista: restart Spine, odłączenie MLAG Peer-Link i izolacja Border Leaf (`show vxlan config-sanity`, `show mlag`, `show bgp evpn summary`).'
            ],
            exitCriteria: 'Równoległa fabryka Arista EVPN-VXLAN przechodzi 100% `config-sanity` i testów odporności bez wpływu na produkcję.'
          },
          {
            wave: 'Wave 1',
            name: 'Kontrolowana higiena rozciągnięcia L2 i izolacja granicy STP',
            scope: 'Tymczasowy interkonekt Border-to-Nexus oraz przygotowanie L3 eBGP',
            steps: [
              'Zestawienie trasowanego eBGP między Arista Border Leaf a zaporami NGFW/WAN z początkowym wydłużeniem AS-Path prepend.',
              'Zestawienie tymczasowego trunku `LACP active` między `BORDER-1/2` MLAG a Nexus vPC (`mtu 9216`, `storm-control broadcast 5%`) z ostrą izolacją STP (`bpdufilter` / ochrona root), aby Nexus pozostał korzeniem bez TCN w EVPN.',
              'Przygotowanie docelowych bram SVI/VARP na Arista w stanie `shutdown` i sprawdzenie uczenia MAC przez EVPN Type-2 na testowym VLAN.'
            ],
            exitCriteria: 'Testowy VLAN poprawnie wymienia MAC między Nexus vPC a Arista EVPN Type-2 bez burz broadcast/TCN.'
          },
          {
            wave: 'Wave 2',
            name: 'Przepięcie serwerów oraz atomowa zmiana bram HSRP -> VARP',
            scope: 'Przenoszenie serwerów klastrami i kontrolowane przełączenie bram L3',
            steps: [
              'Przepinanie serwerów po szafach z port-channeli Nexus vPC na MLAG Arista Leaf (`lacp mode active`) z kontrolą obu nóg NIC.',
              'Gdy >=80–100% serwerów danego VLAN jest na Arista, atomowe przełączenie bramy L3: `shutdown` HSRP SVI na Nexus, natychmiastowe `no shutdown` VARP SVI na Arista (`ip virtual-router address`) i zdjęcie AS-Path prepend na Border Leaf.',
              'Wysłanie gratuitous ARP i kontrola ruchu East-West Symmetric IRB oraz sesji NGFW.'
            ],
            exitCriteria: 'Wszystkie zmigrowane VLAN terminują bramy na Anycast VARP; zero konfliktów MAC/IP bramy.'
          },
          {
            wave: 'Wave 3',
            name: 'Odcięcie tymczasowego trunku L2, wyłączenie Nexus i audyt końcowy',
            scope: 'Zamknięcie mostu L2 i zablokowanie docelowego stanu fabryki',
            steps: [
              'Weryfikacja braku żywych MAC i SVI na starym Nexus vPC.',
              'Wyłączenie i fizyczne odpięcie tymczasowego trunku Border-to-Nexus, usunięcie obejść `bpdufilter` oraz włączenie `bpduguard` na portach serwerowych.',
              'Wyłączenie sprzętu Nexus, zapisanie złotych konfiguracji w Arista AVD + CloudVision i końcowe sprawdzenie `show vxlan config-sanity`.'
            ],
            exitCriteria: 'Most L2 całkowicie usunięty; Nexus wyłączony; `show vxlan config-sanity` całkowicie czysty.'
          }
        ],
        verificationGates: [
          'Gate 1 (Czystość równoległa): `show vxlan config-sanity` zwraca `0` błędów, a `show mlag` jest w `Active/Connected` przed spięciem L2 w Wave 1.',
          'Gate 2 (Pojedyncza aktywna brama): automatyczny test potwierdza wyłączenie Nexus HSRP SVI ZANIM zostanie podniesiony Arista VARP SVI.',
          'Gate 3 (Higiena mostu L2): ruch BUM na tymczasowym trunku nie przekracza `<5%` bez komunikatów `MAC flap`.'
        ],
        rollbackPlan:
          'Dopóki tymczasowy trunk Border-to-Nexus działa w Wave 2, cofnięcie bramy trwa `<5 min`: zgasić Arista VARP SVI, podnieść Nexus HSRP SVI i przywrócić AS-Path prepend. Pojedyncze serwery wracają na oznaczone porty Nexus w `<20 min`.',
        commonFailureTraps: [
          'Podniesienie Arista VARP `ip virtual-router address`, gdy Nexus HSRP wciąż żyje po drugiej stronie mostu L2 — natychmiastowa kolizja ARP.',
          'Pozostawienie `1500B` MTU na tymczasowym trunku migracyjnym podczas przesyłu ramek jumbo (`9000B`) lub pominięcie `bpduguard`/`bpdufilter`.',
          'Brak `reload-delay mlag` na Leaf Arista powodujący kierowanie ruchu do odizolowanego po restarcie Leaf przed zbieżnością eBGP EVPN.'
        ]
      },
      'mig-traditional-vlan-to-extreme-spbm': {
        title: 'Migracja klasycznego kampusu Spanning-Tree / VLAN -> Extreme Fabric Connect (SPBM IS-IS + SMLT + Fabric Attach)',
        sourcePlatform: 'Klasyczne przełączanie Spanning-Tree (RSTP/MSTP) i statyczne trunki VLAN',
        targetPlatform: 'Extreme Fabric Engine 9.x (SPBM IS-IS, Dual B-VLAN, vIST SMLT, L2/L3 VSN) + Switch Engine Fabric Attach',
        scopeAndRisk:
          'Transformacja kampusu 12 budynków cierpiącego na przeliczania STP, ręczne utrzymanie dziesiątek VLAN na trunkach oraz wolną zbieżność PIM multicast na zautomatyzowaną fabrykę SPBM IS-IS. Główne pułapki to utworzenie ukrytej zewnętrznej pętli L2 przy mostkowaniu SPB L2VSN do dwóch niezsynchronizowanych przełączników STP oraz rozbieżności `B-VLAN` lub `I-SID`.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Inwentaryzacja STP/VLAN/Multicast, plan I-SID i próby na stole SPBM',
            scope: 'Audyt topologii, plan 24-bitowych I-SID i testy Dual-Persona',
            steps: [
              'Zmapowanie istniejących VLAN, korzeni STP, multicastów i VRF; zaprojektowanie deterministycznego rejestru `I-SID` (`10xxx` L2VSN, `50xxx` L3VSN), pary `B-VLAN 4051/4052` oraz `manual-area 49.0010`.',
              'Sprawdzenie wersji Switch Engine (`5420/5520`, minimum `32.7+`) pod kątem **Fabric Attach** i konwersja rdzenia/dystrybucji Universal Hardware na Fabric Engine `9.x`.',
              'Walidacja 4-węzłowego klastra SPBM + `vIST` SMLT potwierdzająca przełączanie `<200 ms` oraz rejestrację `I-SID` przez LLDP Fabric Attach.'
            ],
            exitCriteria: '100% mapowania VLAN/VRF -> `I-SID` zatwierdzone; testy IS-IS, `vIST` SMLT i Fabric Attach zaliczone.'
          },
          {
            wave: 'Wave 1',
            name: 'Równoległe uruchomienie rdzenia SPBM oraz dystrybucji vIST/SMLT',
            scope: 'Bezzakłóceniowy szkielet SPBM i pojedynczy most migracyjny',
            steps: [
              'Zestawienie rdzenia BCB i par BEB `vIST` przez bez-IP trunki światłowodowe NNI; weryfikacja `show isis adjacencies` i `show isis spbm` dla obu B-VLAN.',
              'Definicja usług `L2 VSN` i `L3 VSN` wyłącznie na krawędziowych BEB (rdzeń BCB pozostaje wolny od kontekstu usług).',
              'Utworzenie JEDNEGO bezpętlowego mostu migracyjnego (`SMLT` lub pojedynczy chroniony port L2) między starym rdzeniem STP a nową parą BEB na czas przepinania szaf.'
            ],
            exitCriteria: 'Rdzeń SPBM IS-IS zdrowy z ECMP na dwóch B-VLAN; pojedynczy bezpieczny most do starego rdzenia działa bez pętli STP.'
          },
          {
            wave: 'Wave 2',
            name: 'Przepięcie szaf dostępowych (Fabric Attach / SMLT) i migracja bram L3 VSN',
            scope: 'Migracja budynek po budynku oraz przeniesienie VRF',
            steps: [
              'Dla zachowanych szaf Switch Engine: przepięcie uplinków na `vIST` SMLT pary BEB oraz włączenie uwierzytelnionego **Fabric Attach**, eliminując ręczne listy VLAN na trunkach.',
              'Dla szaf podpiętych bezpośrednio do BEB: podłączenie dwutorowe na portach SMLT UNI z ochroną `bpdu-guard`/`slpp` i sprawdzenie `show isis spbm i-sid all`.',
              'Przeniesienie bram domyślnych podsieć po podsieci ze starych SVI do SPBM `L3 VSN` (`isis redistribute direct`) i przejście z PIM na natywny multicast SPB.'
            ],
            exitCriteria: 'Wszystkie szafy mają podwójny uplink do SPBM BEB; 100% VLAN/VRF routowane przez SPBM `L2/L3 VSN`.'
          },
          {
            wave: 'Wave 3',
            name: 'Demontaż starego rdzenia STP, utwardzenie i przekazanie do XIQ CoPilot',
            scope: 'Usunięcie starych połączeń i finalny test awarii',
            steps: [
              'Potwierdzenie całkowitego wygaśnięcia ruchu MAC/ARP/multicast przez stare przełączniki STP.',
              'Odpięcie tymczasowego mostu między SPBM a starym rdzeniem, weryfikacja `bpdu-guard`/`slpp` na UNI i braku aktywności STP na NNI.',
              'Podłączenie węzłów do ExtremeCloud IQ (`XIQ`) CoPilot oraz archiwizacja złotych konfiguracji.'
            ],
            exitCriteria: 'Stary rdzeń STP wyłączony; test cięcia światłowodu NNI `<200 ms` potwierdzony; telemetria XIQ zielona.'
          }
        ],
        verificationGates: [
          'Gate 1 (Integralność rdzenia SPBM): `show isis spbm` potwierdza spójne `manual-area`, oba `B-VLAN 4051/4052` i unikalne `nick-name`.',
          'Gate 2 (Synchronizacja vIST i SMLT): `show virtual-ist` i `show smlt mlt` w stanie `UP`/`smlt` przed migracją szaf.',
          'Gate 3 (Zero zewnętrznych pętli STP): połączenie ze starym STP realizowane WYŁĄCZNIE przez pojedynczy `SMLT` LAG lub chroniony port.'
        ],
        rollbackPlan:
          'W trakcie Wave 2 stary rdzeń STP pozostaje pod napięciem z jednym mostem `SMLT`: w razie problemu cofnąć SVI podsieci na stary rdzeń i przepiąć uplink szafy na oznaczony port legacy (`<30 min` RTO).',
        commonFailureTraps: [
          'Mostkowanie SPB `L2 VSN` do dwóch osobnych przełączników STP bez `SMLT`/`vIST`, co tworzy zewnętrzną pętlę niewidoczną dla `RPFC`.',
          'Przypisanie innych numerów `I-SID` dla tej samej usługi na dwóch BEB (np. `10100` vs `10200`).',
          'Niezgodność `B-VLAN` lub `manual-area` uniemożliwiająca zestawienie sąsiedztwa IS-IS w Wave 1.'
        ]
      },
      'mig-fortios-sslvpn-to-ikev2-ztna': {
        title: 'Migracja FortiOS 7.4 SSL-VPN -> FortiOS 7.6.3+ Dial-Up IKEv2 (TCP/443 + Entra SAML) i ZTNA',
        sourcePlatform: 'FortiOS 7.4.x SSL-VPN Tunnel/Web Mode + starszy FortiClient (<7.4.4)',
        targetPlatform: 'FortiOS 7.6.3+ Dial-Up IKEv2 IPsec (TCP/443 + Entra ID SAML) + ZTNA Access Proxy + FortiClient 7.4.4+/7.6 EMS',
        scopeAndRisk:
          'Migracja 3500 użytkowników zdalnych i 45 kontrahentów z SSL-VPN przed aktualizacją klastrów FortiGate FGCP HA do FortiOS 7.6.3+. KRYTYCZNY KONTEKST: FortiOS 7.6.3 całkowicie usunął tryb tunelowy SSL-VPN i NIE konwertuje konfiguracji podczas aktualizacji! Główne zagrożenia: kolizja portu TCP/443 na wspólnym VIP między SSL-VPN, IKEv2 TCP/443 i ZTNA, nieobsługiwany SAML w starym FortiClient `<7.4.4` oraz problemy MTU bez `tcp-mss`.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Audyt SSL-VPN, przydział VIP i aktualizacja FortiClient 7.4.4+/EMS',
            scope: 'Inwentaryzacja, rozdzielenie publicznych IP i modernizacja agentów',
            steps: [
              'Spisanie wszystkich portali SSL-VPN, tras split/full tunnel, zakładek, aplikacji Entra ID SAML i grup dostępowych na FortiOS 7.4.',
              'Przydział osobnych publicznych IP bez konfliktu na porcie TCP/443: zachowanie `.10:443` pod SSL-VPN, wydzielenie `.11:443` pod Dial-Up IKEv2 (`transport tcp`) i `.12:443` pod ZTNA Access Proxy.',
              'Aktualizacja EMS i ciche wdrożenie FortiClient `7.4.4+` / `7.6` przez MDM/Intune z certyfikatami klienta ZTNA.'
            ],
            exitCriteria: '100% laptopów ma FortiClient `7.4.4+` ze sprawnymi tagami EMS; rekordy DNS (`vpn2.`, `ztna.`) wskazują odpowiednio `.11` i `.12`.'
          },
          {
            wave: 'Wave 1',
            name: 'Równoległe wdrożenie IKEv2 (TCP/443 + SAML) i ZTNA Access Proxy na FortiOS 7.4',
            scope: 'Praca równoległa bez naruszania działającego SSL-VPN',
            steps: [
              'Konfiguracja Dial-Up `RA-IKEv2-SAML` (`ike-version 2`, `transport tcp`, port `443` na VIP `.11`, `eap enable`, Entra ID SAML `authusrgrp`, `mode-cfg` i `tcp-mss 1350`).',
              'Odtworzenie reguł firewall least-privilege + split-DNS oraz publikacja ZTNA Access Proxy (`.12:443`) dla kluczowych aplikacji Web/SSH/RDP z wymogiem tagów EMS.',
              'Pilotaż zespołu IT/NetOps z restrykcyjnych sieci hotelowych/publicznych blokujących UDP/500 i 4500 w celu potwierdzenia działania przez TCP/443.'
            ],
            exitCriteria: 'Użytkownicy pilotażowi logują się przez Entra SAML po IKEv2 TCP/443 i korzystają z ZTNA przy nietkniętym starym SSL-VPN.'
          },
          {
            wave: 'Wave 2',
            name: 'Etapowa migracja grup użytkowników przez profile FortiClient EMS',
            scope: 'Fale departamentowe (IT -> Inżynieria -> Finanse -> Cała firma)',
            steps: [
              'Wypchnięcie zaktualizowanych profili XML VPN/ZTNA przez EMS przełączających domyślne połączenie na `RA-IKEv2-SAML` (z ukrytym profilem zapasowym SSL-VPN na 7 dni).',
              'Monitorowanie logów FortiAnalyzer i CLI (`diagnose vpn ike gateway list`, `diagnose wad ztna stats`) pod kątem tokenów SAML, MSS i split-DNS.',
              'Przeniesienie kontrahentów webowych z trybu web SSL-VPN na ZTNA Access Proxy (lub Agentless VPN w 7.6).'
            ],
            exitCriteria: '99%+ pracy zdalnej na IKEv2 TCP/443 i ZTNA; `0` sesji tunelowych SSL-VPN przez 14 kolejnych dni.'
          },
          {
            wave: 'Wave 3',
            name: 'Wyłączenie SSL-VPN, kopia bezpieczeństwa i aktualizacja HA do FortiOS 7.6.3+',
            scope: 'Zamknięcie SSL-VPN i kontrolowany upgrade firmware',
            steps: [
              'Wyłączenie `config vpn ssl settings` (`set status disable`), oczyszczenie starych reguł SSL-VPN i pełny backup konfiguracji poza urządzenie.',
              'Aktualizacja klastra FGCP HA zgodnie z Upgrade Path Tool (`7.4.x -> 7.6.3+`) z kontrolą sum HA oraz zachowaniem aktywnych usług.',
              'Końcowa weryfikacja `get sys status`, logowania Entra SAML oraz tagów ZTNA po przejściu na 7.6.3+.'
            ],
            exitCriteria: 'Klaster FGCP HA pracuje na FortiOS `7.6.3+` bez żadnych zależności od SSL-VPN tunnel-mode.'
          }
        ],
        verificationGates: [
          'Gate 1 (Separacja VIP): `diagnose sys tcpsock` potwierdza brak kolizji portu 443 między SSL-VPN, IKEv2 TCP/443 i ZTNA VIP.',
          'Gate 2 (Restrykcyjny firewall): pilotaż przechodzi z sieci zezwalającej wyłącznie na TCP/443 (zablokowane UDP 500/4500).',
          'Gate 3 (Zero starego ruchu): FortiAnalyzer wykazuje `0` sesji tunelowych SSL-VPN przez 14 dni PRZED aktualizacją do FortiOS `7.6.3+`.'
        ],
        rollbackPlan:
          'W trakcie pracy równoległej na FortiOS 7.4 cofnięcie grupy użytkowników przez EMS trwa `<5 min`. Przed aktualizacją w Wave 3 zachowany obraz 7.4.x oraz pełny plik `.conf` pozwalają przywrócić klaster w `<30 min`.',
        commonFailureTraps: [
          'Bezpośrednia aktualizacja do FortiOS 7.6.3+ przed migracją SSL-VPN — natychmiastowa utrata 100% dostępu zdalnego po usunięciu konfiguracji tunelu.',
          'Powiązanie IKEv2 TCP/443 i ZTNA Access Proxy (lub SSL-VPN) na tym samym publicznym IP, powodujące cichy błąd bindowania jednego z demonów.',
          'Próba logowania Entra SAML po IKEv2 TCP/443 ze starym klientem `<7.4.4` lub brak `tcp-mss 1350`.'
        ]
      },
      'mig-k8s-legacy-ingress-to-gateway-cilium': {
        title: 'Migracja Kubernetes kube-proxy iptables i NGINX Ingress -> Cilium eBPF i Gateway API v1.2',
        sourcePlatform: 'Kubernetes kube-proxy (iptables) + kontroler ingress-nginx',
        targetPlatform: 'Cilium 1.16/1.17 eBPF (kube-proxy-replacement + BGP Control Plane) + Kubernetes Gateway API v1.2',
        scopeAndRisk:
          'Modernizacja 3 klastrów produkcyjnych (~120 węzłów, 450 mikroserwisy) przez zastąpienie O(n) `kube-proxy iptables` i `ingress-nginx` balansowaniem na poziomie gniazd eBPF Cilium, rozgłaszaniem VIP przez BGP oraz Kubernetes Gateway API v1.2. Kluczowe ryzyka: kolizje starych łańcuchów `KUBE-SVC-*`, pominięcie `ReferenceGrant` między namespace oraz odrzucenia DSR przy trybie `strict` uRPF na ToR.',
        waves: [
          {
            wave: 'Wave 0',
            name: 'Inwentaryzacja adnotacji, Gateway API v1.2 CRD i gotowość jądra/ToR',
            scope: 'Audyt, macierz parytetu i walidacja na stagingu',
            steps: [
              'Skan wszystkich manifestów `Ingress` klasyfikujący adnotacje NGINX (przepisywanie ścieżek, canary, TLS passthrough, limity body, `auth-url`) do `HTTPRoute` lub `CiliumEnvoyConfig`.',
              'Weryfikacja wersji jądra Linux na workerach (`>= 5.10`, zalecane `6.1+` LTS) oraz trybu `loose` uRPF na przełącznikach ToR dla BGP VIP.',
              'Instalacja Gateway API v1.2 CRD (`standard`) i weryfikacja parytetu `GatewayClass` `cilium` + `HTTPRoute` na stagingu.'
            ],
            exitCriteria: '100% adnotacji NGINX zmapowanych na Gateway API / `CiliumEnvoyConfig`; staging potwierdził pełny parytet.'
          },
          {
            wave: 'Wave 1',
            name: 'Migracja Blue/Green puli węzłów do Cilium eBPF KPR i BGP Control Plane',
            scope: 'Czyste przejście warstwy jądra bez pozostałości iptables',
            steps: [
              'Uruchomienie czystej puli węzłów „green” bez DaemonSetu `kube-proxy` (`kubeProxyReplacement: true`), unikając kolizji starych reguł `KUBE-SVC-*`.',
              'Aktywacja `bgpControlPlane.enabled: true` i `gatewayAPI.enabled: true`; podniesienie sesji eBGP do ToR z nową pulą VIP `LoadBalancerIPPool` dla Gateway API.',
              'Stopniowe przeniesienie obciążeń (cordon/drain) na węzły green i kontrola `cilium-dbg service list` oraz `hubble observe`.'
            ],
            exitCriteria: '100% Podów działa na węzłach Cilium eBPF KPR; sesje BGP Established; zero reguł `kube-proxy` na węzłach green.'
          },
          {
            wave: 'Wave 2',
            name: 'Równoległe uruchomienie Gateway API v1.2 i ważone przełączanie canary DNS',
            scope: 'Przełączanie per-usługa przez HTTPRoute i ExternalDNS',
            steps: [
              'Wdrożenie wspólnych obiektów `Gateway` w `infra-gateway` z sekretami TLS oraz jawnymi regułami `ReferenceGrant` dla namespace aplikacji.',
              'Publikacja `HTTPRoute` równolegle ze starym `Ingress` na nowych VIP BGP i weryfikacja SNI, `X-Forwarded-For` oraz podziałów canary `90/10 -> 0/100`.',
              'Sukcesywne przełączanie wpisów ExternalDNS / GSLB na VIP Gateway API przy ciągłym monitorowaniu SLO HTTP 5xx w Hubble.'
            ],
            exitCriteria: '100% ruchu obsługiwane przez Cilium `Gateway` + `HTTPRoute`; ruch na `ingress-nginx` spada do zera.'
          },
          {
            wave: 'Wave 3',
            name: 'Wycofanie ingress-nginx / kube-proxy i blokady Admission',
            scope: 'Usunięcie starych kontrolerów i ochrona przed regresem',
            steps: [
              'Potwierdzenie zerowego ruchu do `ingress-nginx` przez 14 dni w metrykach Prometheus/Hubble.',
              'Usunięcie manifestów `Ingress`, odinstalowanie `ingress-nginx` i artefaktów `kube-proxy` oraz wygaszenie starych węzłów blue.',
              'Aktywacja reguły Kyverno/OPA blokującej tworzenie nowych obiektów `networking.k8s.io/v1 Ingress`.'
            ],
            exitCriteria: '`ingress-nginx` i `kube-proxy` całkowicie usunięte; reguły admission aktywne; budżet błędów SLO stabilny.'
          }
        ],
        verificationGates: [
          'Gate 1 (Czysty stan KPR): `iptables-save | grep KUBE-SVC` nie zwraca żadnych wpisów na węzłach green, a `cilium status` raportuje `KubeProxyReplacement: True`.',
          'Gate 2 (Zgodność Gateway): każdy `HTTPRoute` ma status `Accepted=True` i `ResolvedRefs=True` (potwierdzony `ReferenceGrant`).',
          'Gate 3 (Bramka SLO): Hubble nie wykazuje skoków `502/503/DROPPED` przy przełączaniu DNS.'
        ],
        rollbackPlan:
          'W trakcie pracy równoległej w Wave 2 stary `ingress-nginx` obsługuje pierwotny VIP — powrót DNS w ExternalDNS trwa `<2 min`. W razie problemów na poziomie węzła w Wave 1 odblokować węzły blue i ustawić cordon na węzłach green.',
        commonFailureTraps: [
          'Włączanie `kubeProxyReplacement: true` na żywo na istniejących węzłach bez ich przeładowania lub `kube-proxy --cleanup`, co zostawia sprzeczne reguły `iptables` DNAT.',
          'Utworzenie centralnego `Gateway` w `infra-gateway` wskazującego na `Secret` lub `Service` w innym namespace bez obiektu `ReferenceGrant` (trasy pozostają nieaktywne).',
          'Aktywacja Cilium BGP DSR (`loadBalancer.mode: dsr`), gdy przełączniki ToR mają włączony `strict` uRPF i odrzucają pakiety zwrotne bezpośrednio ze źródłowego `/32` VIP.'
        ]
      }
    },
    configReviews: {
      'cfg-rev-panos-prenat-ha': {
        title: 'Przegląd konfiguracji PAN-OS 11.1: reguły Pre-NAT, symetria hairpin i split-brain HA',
        vendorPlatform: 'Palo Alto PAN-OS 11.1 (PA-3220 / PA-5410)',
        businessContext:
          'Przedwdrożeniowy audyt przełączenia zapory PAN-OS publikującej `https://erp.corp.example.test` (VIP `203.0.113.50` -> DMZ `192.168.50.20`), wewnętrznego dostępu hairpin, tunelu `tunnel.12` oraz klastra Active/Passive HA.',
        defectsAnalysis: [
          { defect: 'Usterka 1 (Adres Post-NAT zamiast Pre-NAT w Security Policy)', impact: 'Reguła `Allow-Campus-To-ERP` dopasowuje adres post-NAT `192.168.50.20` zamiast pre-NAT VIP `203.0.113.50`. PAN-OS ocenia Security Policy z Pre-NAT IP i Post-NAT Zone, więc 100% połączeń hairpin spada w `interzone-default` (`flow_policy_deny`).' },
          { defect: 'Usterka 2 (Brakujący Hairpin Source NAT / asymetria powrotu)', impact: '`Hairpin-ERP-DNAT` wykonuje DNAT bez DIPP SNAT (`source-translation dynamic-ip-and-port`). Serwer DMZ `192.168.50.20` odpowiada bezpośrednio przez przełącznik rdzeniowy do `10.20.x.x` z pominięciem zapory, zrywając stan TCP.' },
          { defect: 'Usterka 3 (Ryzyko HA Split-Brain i przełączania preemption)', impact: 'Brak `ha1-backup` (np. na `management`) wraz z `preemptive yes` i `promotion-hold-time 0` pozwala chwilowemu zanikowi HA1 wywołać dual-active lub ciągłe przerzucanie bez ochrony `ha2-keep-alive`.' },
          { defect: 'Usterka 4 (MTU 1500 na interfejsie tunelowym / brak TCP MSS Clamping)', impact: 'Pozostawienie MTU 1500 na `tunnel.12` bez `tcp-mss-adjustment` sprawia, że ramki TLS w ESP/NAT-T (>1420B) przekraczają 1500B i gubią się po drodze przy wyciętym ICMP Frag Needed.' },
          { defect: 'Usterka 5 (Zbyt szeroka reguła DMZ, brak profili zagrożeń i `log-end`)', impact: '`Allow-External-ERP` ma `application any` + `service any`, brak `profile-setting` (Threat/WildFire) oraz rejestruje tylko `log-start yes` bez końcowej telemetrii sesji w `log-end yes`.' }
        ]
      },
      'cfg-rev-iosxe-svl-evpn-bgp': {
        title: 'Przegląd konfiguracji Cisco IOS-XE 17.12: SVL, LACP oraz brzeg EVPN/eBGP',
        vendorPlatform: 'Cisco Catalyst 9500 IOS-XE 17.12',
        businessContext:
          'Przedprodukcyjny audyt pary Catalyst 9500 StackWise Virtual łączącej stos dostępowy C9300 (`Po1`), dwóch operatorów (`ISP-Primary` AS 65100, `ISP-Backup` AS 65200) i wewnętrzny EVPN BGP Route Reflector (`10.255.0.2`).',
        defectsAnalysis: [
          { defect: 'Usterka 1 (Brakujący StackWise Virtual Dual-Active Detection)', impact: 'Brak konfiguracji `stackwise-virtual dual-active-detection` pozostawia parę C9500 ślepą na przerwanie łącza SVL, gwarantując split-brain i kolizje IP/MAC.' },
          { defect: 'Usterka 2 (Statyczny EtherChannel `mode on` zamiast LACP `mode active`)', impact: 'Użycie `channel-group 1 mode on` wyłącza kontrolę LACP Partner System-ID, uniemożliwiając zablokowanie rozszczepionych portów i powodując natychmiastową pętlę L2.' },
          { defect: 'Usterka 3 (Przychodzący `local-preference 300` przejmuje cały ruch na zapasowego ISP)', impact: '`ISP-BACKUP-IN` ustawia `local-preference 300`, co przenosi 100% wyjściowego ruchu internetowego firmy na łącze zapasowe.' },
          { defect: 'Usterka 4 (Nieprzefiltrowany `ISP-BACKUP-OUT` powoduje wyciek tranzytu BGP)', impact: 'Pusta klauzula `route-map ISP-BACKUP-OUT permit 10` pasuje do wszystkiego, rozgłaszając trasy głównego ISP do `ISP-Backup` i robiąc z AS 65010 nieautoryzowany AS tranzytowy.' },
          { defect: 'Usterka 5 (Brak `update-source Loopback0`, `next-hop-self` i `send-community extended` w iBGP/EVPN)', impact: 'Sesja EVPN `10.255.0.2` korzysta z adresu fizycznego zamiast `Loopback0`, nie ma `next-hop-self` i gubi wymagane Extended Communities (`Route Target` / `Encapsulation`).' }
        ]
      },
      'cfg-rev-aruba-cx-vsx-lacp': {
        title: 'Przegląd konfiguracji HPE Aruba AOS-CX 10.13: VSX, MC-LAG LACP i ClearPass CoA',
        vendorPlatform: 'HPE Aruba AOS-CX 10.13 (CX 8360 VSX Core + CX 6300M)',
        businessContext:
          'Weryfikacja nowego rdzenia Aruba CX 8360 VSX (poniżej węzeł Primary) i integracji ClearPass CoA przed migracją przełączników dostępowych.',
        defectsAnalysis: [
          { defect: 'Usterka 1 (Brak wspólnego `system-mac` w VSX i OOB `vrf mgmt` na keepalive)', impact: 'Bez wspólnego `system-mac` węzły rozgłaszają różne ID po zaniku ISL, a keepalive w domyślnym VRF zamiast `vrf mgmt` grozi fałszywym split-brain przy wysyceniu ISL.' },
          { defect: 'Usterka 2 (ISL `lag 256` wycina VLAN-y 20 i 30 oraz brak LACP active)', impact: 'Inter-Switch Link przepuszcza wyłącznie VLAN `10`, przez co ruch przełączeniowy VLAN-ów `20` i `30` wpada w czarną dziurę przy utracie jednego uplinku.' },
          { defect: 'Usterka 3 (Brak słowa kluczowego `multi-chassis` i `lacp mode passive` na `lag 10`)', impact: 'Bez `multi-chassis` `lag 10` działa jak zwykły lokalny LAG (odrzucenie podwójnego LACP na dostępie), a tryb `passive` zawiesza negocjację z pasywnym partnerem.' },
          { defect: 'Usterka 4 (Rozbieżny `active-gateway mac` między węzłami VSX)', impact: 'Primary używa `02:00:00:00:00:20`, a Secondary `:21` — oba odpowiadają na ARP dla `10.20.20.1` różnymi MAC, wywołując ciągły MAC flapping bramy.' },
          { defect: 'Usterka 5 (Brak `radius-dyn-authorization enable`, `dyn-authorization` per serwer i accountingu)', impact: 'Pakiety ClearPass CoA (UDP/3799) są odrzucane po cichu przez AOS-CX bez `Acct-Session-Id`, blokując urządzenia po uwierzytelnieniu na starym VLAN.' }
        ]
      },
      'cfg-rev-cloud-tgw-azure-udr': {
        title: 'Przegląd kodu Terraform HCL dla AWS TGW i Azure Hub/Spoke (asymetryczny routing)',
        vendorPlatform: 'Terraform (AWS Transit Gateway + Microsoft Azure Networking)',
        businessContext:
          'Audyt Pull Requesta IaC łączącego hybrydową łączność AWS Inspection VPC + Azure Hub NVA (`10.80.1.4`) + ExpressRoute (`ErGW-Ultra`).',
        defectsAnalysis: [
          { defect: 'Usterka 1 (AWS TGW `appliance_mode_support = "disable"`)', impact: 'Bez włączonego Appliance Mode na załączniku TGW Inspection VPC ruch wychodzący i powrotny między AZ trafia na różne interfejsy ENI firewalla i spada poza stanem.' },
          { defect: 'Usterka 2 (Bezpośrednia propagacja Spoke do hybrydowej tablicy TGW)', impact: 'Propagacja `spoke_prod` wprost do `hybrid_dx` tworzy bezpośrednią trasę omijającą `inspection_vpc`, łamiąc obowiązkową inspekcję stanową.' },
          { defect: 'Usterka 3 (Bezstanowe AWS NACL bez portów efemerycznych `1024-65535`)', impact: 'Bezstanowa lista NACL wpuszcza/wypuszcza tylko port `443`, cicho blokując odpowiedzi TCP SYN-ACK i dane wracające na efemeryczne porty klientów (`1024-65535`).' },
          { defect: 'Usterka 4 (Azure `bgp_route_propagation_enabled = true` nadpisuje `0.0.0.0/0 -> NVA`)', impact: 'Prefiksy `/16` z ExpressRoute BGP wygrywają przez LPM z `0.0.0.0/0 -> 10.80.1.4`, puszczając ruch Spoke z pominięciem NVA przy asymetrycznym powrocie przez `GatewaySubnet` UDR.' },
          { defect: 'Usterka 5 (Azure `express_route_gateway_bypass = true` FastPath omija UDR)', impact: 'FastPath pozwala ominąć reguły UDR w `GatewaySubnet` prowadzące do Hub NVA, przywracając asymetryczne obejście zapory.' }
        ]
      },
      'cfg-rev-fortios-ikev2-sdwan': {
        title: 'Przegląd konfiguracji FortiOS 7.6: IKEv2 IPsec, SD-WAN SLA i polityki OT',
        vendorPlatform: 'Fortinet FortiOS 7.6 (FortiGate 200F)',
        businessContext:
          'Przedprodukcyjny audyt bramy FortiGate 200F w zakładzie produkcyjnym dla IPsec VPN do centrali, dwukanałowego SD-WAN SLA (`wan1` MPLS + `HQ-IPsec2` DIA) oraz reguł strefy sensorów OT.',
        defectsAnalysis: [
          { defect: 'Usterka 1 (Słaby przestarzały `ike-version 1` Aggressive Mode + `3des-sha1`)', impact: 'Tryb Aggressive w IKEv1 ujawnia skróty PSK do łamania offline, a `3DES/SHA1` narusza standardy kryptograficzne 2026 — wymagane IKEv2 + AES256-GCM/SHA256.' },
          { defect: 'Usterka 2 (Health-Check SD-WAN sprawdza lokalny skok `192.0.2.1` bez `config sla`)', impact: 'Pingowanie lokalnego MPLS CE `192.0.2.1` nigdy nie wykryje degradacji wewnątrz sieci operatora ani dostępności ERP przez `HQ-IPsec2`, a brak `config sla` wyłącza progi strat/opóźnień.' },
          { defect: 'Usterka 3 (`ERP-Rule` zablokowane w `mode manual` zamiast `mode sla`)', impact: 'Nawet przy awarii health-checka `set mode manual` sztywno trzyma ruch ERP na łączu `1` (`wan1`) zamiast automatycznego przełączenia na `HQ-IPsec2`.' },
          { defect: 'Usterka 4 (`set nat enable` na wewnętrznej polityce SD-WAN/IPsec między oddziałami)', impact: 'Włączenie SNAT na `Plant-to-HQ-ERP` ukrywa oryginalne IP stacji w zakładzie za adresem bramy FortiGate, niszcząc logi audytowe i granulację reguł w centrali.' },
          { defect: 'Usterka 5 (Nieograniczona reguła `all -> all` serwis `ALL` między OT `port5` a `port6`)', impact: 'Narusza izolację stref i kanałów Purdue / IEC 62443, dopuszczając dowolny ruch boczny bez logowania między sensorami OT a sterownią.' }
        ]
      }
    }
  };
})();
