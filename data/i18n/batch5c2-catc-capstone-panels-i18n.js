// Batch 5C.2 Cisco Catalyst Center Enterprise Capstones (#20–#24) & Senior Interview Panels (#58–#63)
// Complete Ukrainian (uk) and Polish (pl) localization overlays merged via ??= and Object.assign.
// Preserves canonical Cisco CLI, Catalyst Center REST API paths, JSON keys, Maglev commands & acronyms in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };

  root.uk.academyProjects ??= {};
  root.uk.academyProjects.architectureAssignments ??= {};
  root.uk.interviewPanels ??= {};

  root.pl.academyProjects ??= {};
  root.pl.academyProjects.architectureAssignments ??= {};
  root.pl.interviewPanels ??= {};

  // =========================================================================
  // UKRAINIAN (uk) — ARCHITECTURE ASSIGNMENTS #20–#24 & PANELS #58–#63
  // =========================================================================
  Object.assign(root.uk.academyProjects.architectureAssignments, {
    'arch-catc-50site-4000dev-deployment': {
      title: 'Проєкт 1: Мультинаціональна архітектура Cisco Catalyst Center для 50 майданчиків, 10 країн і 4 000 керованих пристроїв',
      roleFocus: 'Principal Enterprise Network Architect · Cisco Catalyst Center 2.3.7.x / 3.x HA, сайзинг апаратури та ієрархія',
      businessDrivers:
        'Уніфікувати операції життєвого циклу, точність інвентаризації, комплаєнс, телеметрію Assurance та поетапні оновлення IOS-XE на вигаданому європейському підприємстві з 50 розподілених заводів, офісів і R&D-центрів у 10 країнах (`2 000` комутаторів Catalyst `9200/9300/9500` + `2 000` точок доступу Cisco = `4 000` керованих пристроїв, `~85 000` фізичних портів, `~22 000` одночасних клієнтів).',
      requirements: [
        'Сайзинг аплаєнсів і вибір форм-фактора (без пастки єдиного лічильника): обґрунтувати, чому `4 000` пристроїв (`2 000` комутаторів + `2 000` AP) перевищують стандартний `DN3-HW-APL` (стеля у `48 000` фізичних портів пробивається `~85 000` кампусних портів!), порівнюючи 3-вузловий кластер `DN3-HW-APL-L` (`8 000` пристроїв / `192 000` портів) або Gen4 `DN4` (`Release 3.x`) проти віртуального аплаєнса `DN-SW-APL` на ESXi (`>= 32 vCPU / 64 GHz`, `256 GB` зарезервованої RAM, `3 TB` зі стабільними `2 000–2 500 IOPS < 5 ms`).',
        'Трьох-інтерфейсна маршрутизація (3-NIC), Enterprise VIP і кворум Cluster-Link: розділити Enterprise (південні комутатори/ISE + VIP), Management/OOB (`SSH 2222` / позавузлові бекапи / ITSM) і виділений Cluster-Link (`>= 10 Gbps L2 < 10 ms RTT`) у неперекривні підмережі RFC 1918/документації, вибравши чисті Maglev Pod/Service CIDR без перетину з корпоративним `10.0.0.0/8`.',
        'Детермінована ієрархія 50 майданчиків і межі наслідування: спроєктувати структуру `Global -> Region -> Country (10) -> Site/Plant (50) -> Building -> Floor` із регіональною агрегацією IP-пулів `/16`, глобальною базою + регіональними перевизначеннями NTP/Syslog/ISE PSN та профілями `Network / Wireless / Telemetry`.',
        'Залежності, Smart Licensing і контроль резервного копіювання/DR: забезпечити двонаправлені дозволи фаєрвола (вихідне керування `22/161/830` проти вхідної телеметрії `gRPC 25103 / Syslog 514 / Traps 162 / NetFlow`), резервований внутрішній DNS (`A + PTR`) + NTP `<1s`, відповідність ліцензій Network/DNA Advantage, сертифікати Enterprise Sub-CA (`Server + Client EKU`) і позавузлові бекапи `Automation + Assurance` на NFS/SCP (пояснивши, чому 3-вузловий HA НЕ замінює DR-бекапи!).',
        'Поетапне впровадження, операційна відповідальність та управлінський захист: розбити запуск на Wave 0 інфраструктура/HA -> Wave 1 пілот (2 майданчики) -> Wave 2 регіональний розкат по країнах (50 майданчиків) із явним планом відкату (відновлення з DR / відключення контролера без впливу на dataplane комутаторів), RACI, реєстром ризиків і 10-хвилинним резюме для CISO/VP.'
      ],
      constraints: [
        'Правило кворуму кластера: категорично заборонено розгортати 2-вузловий кластер Catalyst Center (непідтримувана HA-топологія) — використовується або 1 вузол (без HA), або 3 вузли HA з міжвузлововим L2 `<10 ms`.',
        'Політика ізоляції й виходу в інтернет: розділити повністю автономні контури телеметрії від опціональної хмарної або локальної синхронізації Smart Account / CSSM.',
        'Нульова залежність трафіку: архітектура гарантує, що падіння чи оновлення контролера зупиняють ЛИШЕ площину керування та Assurance — без впливу на OSPF/BGP/802.1X пересилання в кампусі.'
      ],
      deliverables: [
        'Architecture Decision Record (`3-Node DN3-L/DN4` проти `ESXi DN-SW-APL` з урахуванням ліміту портів, IOPS та життєвого циклу Gen3 EoS).',
        'ASCII HLD і схема потоків 3-NIC / фаєрволів / ISE `pxGrid` / бекапів + реєстр з `10` кількісних ризиків і заходів мінімізації.',
        'Стандарт найменувань 50 майданчиків / 10 країн, матриця наслідування IP-пулів та чеклист приймання Wave 0–3 й тесту відновлення.'
      ],
      gradingRubric: [
        { criterion: 'Сайзинг апаратури (пастка `85k+` фізичних портів, IOPS і ліцензії)', weight: '25%', expectation: 'Ловить ліміт `48 000` портів на стандартних аплаєнсах попри `4 000 < 5 000`, перевіряє ESXi IOPS (`<5ms`) і враховує Gen3 EoS проти DN4 3.x.' },
        { criterion: 'Ізоляція 3-NIC, кворум HA та інфраструктурні залежності', weight: '25%', expectation: 'Коректно розділяє Enterprise VIP, Cluster L2 (`<10ms`), Mgmt/Backup, безпечні Maglev CIDR, DNS `A+PTR`, NTP `<1s` і порти фаєрвола.' },
        { criterion: 'Ієрархія 50 майданчиків, наслідування і керованість хвилями', weight: '25%', expectation: 'Чиста модель Country->Plant без хаотичного змішування, безпечні локальні перевизначення NTP/ISE і поетапний пілот.' },
        { criterion: 'Розмежування DR-бекапів та HA, відкат і захист перед керівництвом', weight: '25%', expectation: 'Пояснює, чому HA != бекап, вимагає збігу версії при відновленні, документує ризики і формулює чітку презентацію.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути 3-вузловий кластер `DN3-HW-APL-L` (`56c`, `8 000` пристроїв / `192 000` портів — обходячи стелю `48 000` портів на базових аплаєнсах для 2 000 комутаторів) або `DN4` (`3.x`), рознесений по двох стійках ЦОД із `<2 ms` 10/25G L2 Cluster-Link, Enterprise VIP (`10.255.10.50`) до комутаторів/ISE `pxGrid`, виділеними Maglev CIDR поза `10.0.0.0/8`, резервованими DNS (`A+PTR`) + NTP (`<10 ms`) та позавузловими бекапами `Automation + Assurance` на NFSv3/SCP. Підключати 50 майданчиків у 4 оборотні хвилі без жодного впливу на кампусний трафік.',
        addressingMatrix: [
          'Вузли та інтерфейси кластера (синтетичні): Node1-3 Enterprise (.51-.53/24, VIP .50) | Cluster-Link VLAN 3999 (172.31.250.1-3/29, 25G L2 <2ms) | OOB Mgmt (.11-.13/24)',
          'Внутрішній Kubernetes-оверлей Maglev: Pod CIDR 192.168.240.0/21 та Service CIDR 192.168.248.0/21 (виключені з корпоративної маршрутизації!)',
          'Ієрархія сайтів: Global -> EMEA -> <Country-ISO> (DE, PL, CZ, FR, UK, ES, IT, NL, BE, RO) -> <Plant-Code> -> Building -> Floor',
          'Матриця фаєрволів: Вихідний CatC -> Switch (`SSH 22, SNMP 161, NETCONF 830`) | Вхідний Switch -> CatC VIP (`gRPC/MDT 25103, Syslog 514, Traps 162, NetFlow 9991`)',
          'Опора DR і відкату: щоденний Automation + Assurance бекап поза кластер (`10.255.11.20` `no_root_squash`); `30-хв` відключення не зачіпає роботу мережі.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== МУЛЬТИНАЦІОНАЛЬНИЙ HLD CATALYST CENTER (50 МАЙДАНЧИКІВ) ===\n' +
          '  [50 Plants: 2,000 C9200/9300/9500 + 2,000 APs] <===(Ent VIP 10.255.10.50: Auth/SWIM + Inbound MDT 25103)===>\n' +
          '  [3-Node CatC HA Cluster (DN3-L / DN4, 192k Port Scale)] <===(Cluster Link <2ms L2 / 10ms Max)===> [Nodes 1-3]\n' +
          '         | (OOB Mgmt NIC)                                    | (Enterprise pxGrid mTLS + REST)\n' +
          '         +---> [Off-Box Backup NFS/SCP .11.20]               +---> [Cisco ISE 3.4 PAN/PSN] + [ServiceNow / NetBox]\n\n' +
          '=== ПЕРЕВІРКА ПРИЙМАННЯ, DR І ЗАХИСТУ ПЕРЕД КЕРІВНИЦТВОМ ===\n' +
          '1. Кворум HA: `magctl node display` показує 3/3 Healthy; вивід Node 2 на обслуговування зберігає GUI/API через VIP (`2/3` кворуму).\n' +
          '2. Аудит масштабу портів: `4 000` пристроїв / `~85 000` портів мають >55% запасу під межею `-L` (`192 000` портів).\n' +
          '3. Ризики та ліцензії: усі 50 майданчиків мають узгоджені DNA/Network ліцензії, пароль бекапу в Vault і дрейф NTP <1s.\n' +
          '4. Executive Summary: централізація аудитів, гігієни інвентарю й телеметрії без додавання єдиної точки відмови dataplane.'
      }
    },
    'arch-catc-aruba-netbox-sync': {
      title: 'Проєкт 2: Уніфікована офлайн-платформа синхронізації інвентарю Catalyst Center + HPE Aruba Central + NetBox SSOT',
      roleFocus: 'Principal Network Automation & SSOT Architect · Python 3.11+ REST-пайплайни, пагінація та узгодження',
      businessDrivers:
        'Обʼєднати мультивендорний облік активів (`2 000` комутаторів Cisco Catalyst 9000 під Catalyst Center + філії `HPE Aruba AOS-CX / Wireless` під Aruba Central) у єдиній канонічній офлайн-тестованій платформі Python (`labs/catc-*`), подаючи дані у `NetBox` як Intended SSOT без фантомних дублікатів чи небезпечних автовидалень.',
      requirements: [
        'Пагінований колектор і шлюз повноти: реалізувати 1-індексовану пагінацію Catalyst Center (`offset=1`, `limit<=500`), звірку до/після `/network-device/count`, проактивне оновлення `3600s` JWT (`<=50 хв` + ліміт 1x повтору 401), експоненційну затримку з jitter на `HTTP 429 Retry-After` і нормалізацію Aruba Central за мокованим транспортом.',
        'Логічно-фізичне розгортання стеків і SVL: перетворити рядки `serialNumber` і `platformId` через кому в детерміновану таблицю `1` шасі на рядок (`member_position`, `chassis_role`) для повної фінансово-сервісної звірки без роздування логічного рахунку.',
        'Null-безпечна мультивендорна нормалізація: звести `/network-device` Catalyst Center та `/monitoring/v2/*` Aruba Central у єдину схему DTO (`device_uuid`, `vendor`, `management_ip`, `collection_status`, `physical_members[]`, `is_complete`), ізолюючи `null` / `Partial Collection Failure`.',
        'Недеструктивна звірка з NetBox (`--dry-run` за замовчуванням): класифікувати розбіжності у `in_sync`, `metadata_update`, `missing_in_netbox`, `missing_in_controller_planned` та `rma_serial_conflict`, суворо заборонивши автоматичні `DELETE` та зупиняючись за розбіжності `/count`.',
        'Офлайн-набір тестів і контракти експорту: надати модульні тести на чистому Python stdlib (`401`, `429`, `504`, обрізана пагінація, `null`, 3-членні стеки) і детермінований CSV/JSON експорт.'
      ],
      constraints: [
        'Жодних зашитих секретів чи `verify=False`: виключно змінні оточення (`CATC_USER`, `CATC_PASS`, `ARUBA_TOKEN`) та перевірка Corp CA.',
        'Межі власників даних: NetBox володіє плановим сайтом, стійкою, статусом (`planned/active`) та IPAM CIDR; контролери постачають фактичну версію ПЗ, статус збору і виявлені серійники.',
        'Нульові мутації продакшну: демо-пакет виконується офлайн за `<2s` без зовнішніх PyPI-пакетів і мережі.'
      ],
      deliverables: [
        'Еталонна архітектура і канонічна мультивендорна JSON-схема для Cisco CatC та Aruba Central.',
        'Робочий Python-пайплайн (`labs/catc-inventory-collector/`, `catc-logical-physical-reconciler/`, `catc-netbox-reconciler/`, `catc-aruba-central-normalizer/`).',
        'Регламент вирішення конфліктів (`RMA serial mismatch`, `Planned greenfield`, карантин `Uncollected`) + шаблон README для GitHub.'
      ],
      gradingRubric: [
        { criterion: 'Повнота API, пагінація й стійкість до 401/429', weight: '30%', expectation: 'Використовує `offset=1`, `limit<=500`, `/count`, проактивне оновлення 50m, 1x ліміт 401 і jitter на `429 Retry-After`.' },
        { criterion: 'Стеки/SVL у фізичні шасі та захист від `null`', weight: '25%', expectation: 'Коректно розбиває серійники стеків по позиціях і відсіває `Partial Collection Failure` та `null`.' },
        { criterion: 'Власність SSOT та недеструктивний Diff', weight: '25%', expectation: 'Захищає `planned`-активи NetBox від видалення, відкриває ручний аудит на RMA і працює через `--dry-run`.' },
        { criterion: 'Офлайн-тести і чистота портфоліо', weight: '20%', expectation: 'Негативні `unittest` кейси без зовнішніх бібліотек, секретів чи реальних робочих даних.' }
      ],
      referenceSolution: {
        hldSummary:
          'Побудувати офлайн-перевірений мультивендорний ETL-пайплайн із незалежними адаптерами Cisco Catalyst Center (`offset=1`, `/count`, суворий TLS CA, 50-хв рефреш) та HPE Aruba Central. Прогнати JSON крізь `Logical-to-Physical Stack Expander` і передати лише `Managed`-записи у `--dry-run` класифікатор NetBox, ніколи не видаляючи планові стійки автоматично.',
        addressingMatrix: [
          'Поля канонічної схеми: `vendor`, `controller_source`, `site_code`, `hostname`, `mgmt_ip`, `logical_uuid`, `collection_status`, `physical_members[{slot, pid, serial, sw_version}]`',
          'Пороги стійкості: `limit=500`, `max_workers<=4`, рефреш JWT на `3000s`, максимум 1 повтор 401, backoff з jitter на `429/5xx` до 5 спроб',
          'Таблиця конфліктів: `in_sync` -> Без змін | `sw_version_drift` -> Оновити версію | `planned_absent` -> Зберегти NetBox | `serial_conflict` -> Тікет RMA ITSM',
          'Повʼязані лабораторії: `labs/catc-inventory-collector/`, `catc-logical-physical-reconciler/`, `catc-netbox-reconciler/`, `catc-aruba-central-normalizer/`',
          'Якір відкату: артефакт `--dry-run` для кожного запуску CI; токен NetBox Read-Only на етапах перевірки; снапшот БД до запису.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ПАЙПЛАЙН CATC + ARUBA + NETBOX RECONCILIATION ===\n' +
          '  [CatC REST v1 (offset=1, /count)] ---+--> [Canonical Normalizer] --> [Quarantine: Partial/Null]\n' +
          '                                       |--> [Stack/SVL Splitter]   --> [Dry-Run NetBox Diff Engine]\n' +
          '  [Aruba Central v2 API (OAuth)] ------+                                    +-> CSV/JSON + ITSM Tickets\n\n' +
          '=== АВТОМАТИЗОВАНІ ПЕРЕВІРКИ ===\n' +
          '1. Тест пагінації (`test_pagination_validator.py`): обрізані 500 проти /count 4 000 повертають код виходу 2 (`0` небезпечних записів у NetBox).\n' +
          '2. Розгортання стеків (`test_reconciler.py`): `2 000` логічних комутаторів детерміновано зіставляються з фізичними шасі.\n' +
          '3. Захист SSOT (`test_netbox_reconciler.py`): `planned` стійки недоторкані (`0` DELETE); конфлікт серійників формує звіт RMA.'
      }
    },
    'arch-catc-2000switch-swim-campaign': {
      title: 'Проєкт 3: План і симуляція глобальної кампанії оновлення IOS-XE (SWIM) для 2 000 комутаторів на 50 майданчиках',
      roleFocus: 'Principal Network Operations & Release Lead · Catalyst Center SWIM FSM, математика WAN та відновлення',
      businessDrivers:
        'Безпечно оновити `2 000` комутаторів Catalyst `9200/9300/9500` на 50 європейських заводах, офісах і R&D-майданчиках зі старих версій (`17.6.x`/`17.9.x`) на затверджений Golden Release (`17.12.4`) в жорстких нічних вікнах з високою готовністю першого проходу та без тривалих простоїв виробництва.',
      requirements: [
        'Каталог і матриця сумісності: розділити Golden-образи за родинами PID (`C9200` Lite проти `C9300` проти `C9500`), звірити Compatibility Matrix і заздалегідь перевести застарілий `BUNDLE` `.bin` у режим `INSTALL` (`packages.conf`).',
        'Математика памʼяті стека та пропускної здатності WAN: перевірити `>= 2.5x` вільного простору на КОЖНОМУ члені стека (`flash-1:` .. `flash-N:`), змоделювати денну фазу **Distribution** з обмеженням QoS `CS1`/`AF11` на `100 Mbps` проти `1 Gbps` каналах (`0` денного переривання трафіку).',
        'Сегментовані хвилі й ізоляція радіусу ураження: Ring 0 пілот (2 лабораторії/сайти) -> Ring 1 офіси -> Ring 2 Tier-2 заводи -> Ring 3 ядра A/B у різні ночі (ніколи не оновлювати обидва ядра або половини SVL одночасно!), з урахуванням freeze-календарів і батьківських хабів.',
        'Pre/Post перевірки паритету та умови зупинки: автоматичні перевірки (`collectionStatus==Managed`, `show install summary == C`, ROMMON, `stack Ready`, `OSPF/BGP/LACP` ДО і ПІСЛЯ), із жорстким стоп-краном за першого ж провалу ядра або `> 5%` збою рівня доступу.',
        'Реалізм відкату (`auto-abort-timer`, `7–14` днів збереження `.pkg`, OOB сценарії A/B): чітко розрізнити пре-коміт таймер, локальний `install rollback` (не запускати `install remove inactive` 14 днів!) і фізичне відновлення через OOB-консоль.'
      ],
      constraints: [
        'Заборона раннього очищення flash: категорично НЕ запускати `install remove inactive` протягом 7–14 днів після переключення, щоб зберегти локальний відкат.',
        'Цілісність кінцевого автомата: заборонена активація комутаторів у станах `Missing Prerequisites`, `Pre-check Failed` або `Distribution Failed`.',
        'Шлюз OOB-консолі: нульовий допуск активації критичних заводів чи ядер без перевіреної резервної LTE/консольної досяжності.'
      ],
      deliverables: [
        '50-майданчиковий план хвиль (`Ring 0–3`, бюджети WAN-передачі, розділення Core A/B і SVL).',
        'Runbook Pre/Post-перевірок та дерево OOB-рішень (`15`-становий FSM у `#/academy/catalyst-center` SWIM + `labs/catc-swim-readiness-engine/`).',
        'Звіт про колізії вікон змін і фінальний звіт відповідності кампанії.'
      ],
      gradingRubric: [
        { criterion: 'Розділення Distribution і Activation та математика WAN', weight: '25%', expectation: 'Відокремлює денну QoS-обмежену дистрибуцію від нічного перезавантаження з точним розрахунком для 100M каналів.' },
        { criterion: 'Перевірка кожного члена стека (`2.5x` flash, Install, ROMMON)', weight: '25%', expectation: 'Перевіряє кожну `flash-1..N`, відкидає `BUNDLE` й непідтверджений `U`-стан і вимагає OOB.' },
        { criterion: 'Хвилі, freeze-календарі та жорсткі пороги зупинки', weight: '25%', expectation: 'Розводить Core A/B по ночах, ловить колізії хабів і забезпечує автоматичну зупинку хвилі.' },
        { criterion: 'Межі відкату і точність OOB Scenario A/B', weight: '25%', expectation: 'Відкидає міфи про "магічний відкат", утримує `.pkg` 7–14д і розрізняє збій маршруту від `switch:` ROMMON.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розділити виконання на денну перевірку/дистрибуцію (`catc-swim-readiness-engine` + `catc-stack-svl-validator`, перевірка `Managed`, `INSTALL`, `State C` та `>=2.5x` на КОЖНІЙ `flash-1..N` + QoS `CS1` `<=2` потоків на `100M`) та нічні хвилі активації (розведення Core A/B і SVL, автоматизована перевірка паритету OSPF/BGP/LACP/PoE, утримання неактивних `.pkg` 14 днів і OOB Scenario A/B інструкції).',
        addressingMatrix: [
          'Черговість хвиль: Ring 0 IT Canary (2 сайти, 1 тиждень) -> Ring 1 офіси (14) -> Ring 2 заводи (22) -> Ring 3 критичні заводи та розділені ядра A/B (12)',
          'Бюджет WAN-дистрибуції: канал 100M -> макс. 40 Mbps / <= 2 паралельні копіювання (~6.5 хв/пристрій); 1G HQ -> <= 6 потоків',
          'Жорсткі умови зупинки: БУДЬ-ЯКИЙ збій Core/SVL | >= 2 шафи на одному заводі без звʼязку | втрата сусідів OSPF/BGP у post-check',
          'Збереження для відкату: утримувати старі `.pkg` 14 днів (НЕ чистити `install remove inactive` в першу ніч!) -> швидкий локальний `install rollback`',
          'Інструменти: `#/academy/catalyst-center` SWIM FSM + `labs/catc-swim-readiness-engine/` + `labs/catc-stack-svl-validator/`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== АРХІТЕКТУРА SWIM КАМПАНІЇ (2 000 КОМУТАТОРІВ) ===\n' +
          '  [T-7 дн: Pre-Checks] --> [T-3 дн: QoS Distribution] --> [T-0: Хвилі A/B Activation] --> [T+14 дн: Cleanup]\n' +
          '   - flash-1..N >= 2.5x    - 0 впливу на трафік          - Core A ніч 1 / B ніч 2         - Тримати .pkg 14d!\n' +
          '   - State C + INSTALL     - SHA-512 перевірено          - Паритет OSPF/BGP/LACP          - Очищення flash\n\n' +
          '=== ТЕСТОВІ ПІДТВЕРДЖЕННЯ ===\n' +
          '1. `test_swim_readiness_engine.py`: блокує дефіцит `flash-2:` та режим `BUNDLE` до початку вікна.\n' +
          '2. Перевірка FSM (`catc-tools.test.cjs`): симулятор забороняє неможливий стрибок `Distribution Failed -> Completed`.\n' +
          '3. Post-check паритет: виявляє SFP FEC-збій (`Scenario A`) та `OSPF EXSTART` (`Post-check Failed`) на пілоті.'
      }
    },
    'arch-catc-topology-cdp-lldp-svl': {
      title: 'Проєкт 4: Платформа візуалізації топології та виявлення аномалій підприємства (CDP, LLDP, StackWise та SVL)',
      roleFocus: 'Principal Network Visibility & Diagnostics Architect · Topology API, теорія графів і аудит L1/L2',
      businessDrivers:
        'Надати операційним командам точну, офлайн-перевірювану карту мережі 50 майданчиків між стеками `9200/9300`, ядрами `C9500` SVL, точками доступу й транками — чітко показуючи фізичні кабелі vs логічні Port-Channel і автоматично підсвічуючи застарілі LLDP-записи, поодинокі лінки SPOF та аномалії `100M/Half`.',
      requirements: [
        'Дворівнева графова модель (Physical vs Logical): обʼєднати `/dna/intent/api/v1/topology/physical-topology`, `show cdp/lldp` та `show etherchannel` для відображення фізичних портів (`Gi1/1/1`, `Te2/1/1`) поряд із агрегатами `Port-Channel` та логічними вузлами StackWise/SVL.',
        'Нормалізація CDP/LLDP і фільтрація застарілих сусідів: звести Cisco-специфічний CDP та мультивендорний LLDP (Aruba, Palo Alto, телефони) та виявляти однобічні ребра без зворотного підтвердження.',
        'Автоматичний класифікатор 6 аномалій: (1) SPOF із 1 аплінком, (2) застаріле однобічне LLDP-ребро, (3) вузьке місце `100M` / `Half-Duplex`, (4) асиметричний стек/MEC Port-Channel (`Te1/1/1` без `Te2/1/1`), (5) зниклий очікуваний вузол та (6) неавторизований міні-світч/петля.',
        'Детермінований пошук найкоротшого шляху та радіуса відмов: розрахунок шляхів (`BFS`) та перерахунок при симуляції обривів у вкладці Topology в `#/academy/catalyst-center` + `labs/catc-topology-graph-builder/`.',
        'Продуктивність без підвисань UI: обовʼязкова фільтрація за країною/майданчиком перед візуалізацією, щоб браузер ніколи не зависав від 4 000 вузлів на одному полотні.'
      ],
      constraints: [
        'Кеш графа != фізичний доказ: вимагати живої перевірки `show cdp/lldp` та оптики DOM перед вимиканням або демонтажем кабелю.',
        'Мультивендорна сумісність: коректне відображення прикордонних стиків `Catalyst <-> Aruba / NGFW` за стандартом LLDP.',
        'Власний освітній UI: жодного копіювання пропрієтарних екранів Cisco — чиста SVG/HTML схема.'
      ],
      deliverables: [
        'Контракт графових даних і таксономія аномалій L1/L2.',
        'Python-генератор графів і аудиту (`labs/catc-topology-graph-builder/`).',
        'Інтерактивний оглядач топології у `#/academy/catalyst-center` (`8` сценаріїв відмов).'
      ],
      gradingRubric: [
        { criterion: 'Відображення Physical vs Logical (Stack/SVL/Po)', weight: '30%', expectation: 'Чітко розрізняє логічний агрегат і фізичні порти членів стека.' },
        { criterion: 'Точність виявлення аномалій CDP/LLDP', weight: '30%', expectation: 'Безпомилково знаходить однобічні ребра, 100M/Half, SPOF та перекошені MEC-ланки.' },
        { criterion: 'Фільтрація за сайтом і BFS-моделювання відмов', weight: '20%', expectation: 'Масштабоване групування по сайтах та точний перерахунок шляхів після обриву лінку.' },
        { criterion: 'Офлайн-тести і запобіжники перед фізичними роботами', weight: '20%', expectation: 'Підкріплено тестами `test_topology_graph_builder.py` й `catc-tools.test.cjs`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Збирати фізичну топологію + сусідів із фільтрацією по майданчику (`<=80` вузлів на вид), поєднувати мультивендорний LLDP і проганяти ребра крізь класифікатор аномалій (однобічні сусіди, `100M/Half`, SPOF, перекоси стек-Port-Channel). Підкріплено BFS-трасувальником у `catc-tools.js` та `labs/catc-topology-graph-builder/`.',
        addressingMatrix: [
          'Модель ребра: `{ src_device, src_port, dst_device, dst_port, logical_po, protocol, speed_mbps, duplex, bidirectional, last_seen_ts }`',
          'Пріоритети аномалій: Critical (`SPOF Single Uplink`, `SVL Asymmetric`) | High (`100M/Half`, `Stale One-Sided LLDP`) | Info (`L3 Edge`)',
          'Обмеження відображення: фільтр `Country -> Site` перед рендером (`~40 вузлів` замість `4 000`)',
          'Активи: `catc-tools.js` Tab 4 (`8` сценаріїв) + `labs/catc-topology-graph-builder/`',
          'Запобіжник: обовʼязковий живий `show lldp neighbors detail` перед фізичним відключенням.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== НОРМАЛІЗАЦІЯ ТОПОЛОГІЇ ТА ПОШУК АНОМАЛІЙ ===\n' +
          '  [Physical Topology + LLDP/CDP + Po] --> [Bidirectional Edge Matcher] --> [Anomaly Classifier]\n' +
          '   - Тест 1 (`catc-tools.test.cjs`): BFS перебудовує шляхи на всіх 8 синтетичних сценаріях збоїв.\n' +
          '   - Тест 2 (`test_topology_graph_builder.py`): виявляє однобічний застарілий LLDP-запис і асиметрію стека.'
      }
    },
    'arch-catc-monitoring-ise-itsm-ssot': {
      title: 'Проєкт 5: Інтеграція корпоративного моніторингу та Assurance (Catalyst Center, ISE, Splunk, ServiceNow і SSOT)',
      roleFocus: 'Principal Network Reliability & Observability Architect · Пайплайни подій, ChatOps, аудит безпеки й залежності',
      businessDrivers:
        'Звʼязати Catalyst Center Assurance, Cisco ISE `pxGrid`/AAA, ServiceNow ITSM, Splunk SIEM та NetBox SSOT на 50 майданчиках для швидкої локалізації P1, придушення лавин сповіщень, повного аудиту змін і моніторингу інфраструктурних залежностей (PKI/DNS/NTP/бекапів).',
      requirements: [
        'Гібридна петля Webhook Push + Fallback Poll: поєднати Event-Driven Webhooks із періодичним REST-опитуванням `/issues` кожні 15–30 хв, щоб збої приймача не губили P1 інциденти.',
        'Кореляція Батьківський-Дочірній та шумопридушення: агрегувати 45 відключень AP під одним впавшим комутатором в єдиний збагачений інцидент ServiceNow/Teams із контекстом власника з NetBox (`labs/catc-event-webhook-processor/`).',
        'Крос-рівнева діагностика меж видимости: навчити NOC розрізняти `ISE 802.1X Reject`, `DHCP Timeout`, `MDT Telemetry Blocked` і `Third-Party NGFW Drop`, усуваючи хибне закриття тікетів за "зеленим 10/10" в Assurance.',
        'Аудит безпеки та гігієна секретів: корелювати аудит API Catalyst Center (`user`, `taskId`) із TACACS+ на комутаторах і номерами змін ServiceNow `CHG` в Splunk із редагуванням токенів до логування.',
        'Моніторинг власної надійності: регулярні проби строків сертифікатів (`60/30/15d`), резервного DNS (`A+PTR`), дрейфу NTP `<1s` і щоденних бекапів.'
      ],
      constraints: [
        'Ніякого шторму сповіщень: обовʼязкова автентифікація webhook-приймача та дедуплікація сплесків.',
        'Жодного вимкнення TLS-перевірок: використовувати правильне завантаження ланцюжків Enterprise CA у Trustpool та ISE.',
        'Безпечний режим спостереження: пайплайни подій збагачують тікети й читають діагностику, але ніколи не перезавантажують комутатори без затвердженого `CHG`.'
      ],
      deliverables: [
        'Схема потоків (`Switches -> CatC/ISE -> Middleware -> ServiceNow/Teams/Splunk`) і правила дедуплікації.',
        'Стандарт аудит-логування з привʼязкою API + TACACS+ + ServiceNow `CHG`.',
        'Протестовані офлайн-пакети (`labs/catc-event-webhook-processor/`, `catc-change-report-generator/`, `catc-health-trend-analyzer/`).'
      ],
      gradingRubric: [
        { criterion: 'Надійність Webhook + Poll і дедуплікація AP під комутатором', weight: '30%', expectation: 'Усуває втрату подій і пригнічує каскадні шторми AP.' },
        { criterion: 'Крос-рівнева діагностика Assurance / ISE / NGFW / MDT', weight: '25%', expectation: 'Коректно пояснює межі видимости зелених балів та інтеграції `pxGrid`/`Path Trace`.' },
        { criterion: 'Трасування аудиту, RBAC і видалення токенів', weight: '25%', expectation: 'Звʼязує дії по API з TACACS+ і номерами `CHG` без витоку секретів.' },
        { criterion: 'Моніторинг залежностей (PKI, DNS, NTP, бекапи)', weight: '20%', expectation: 'Покрито автотестами (`test_event_webhook_processor.py`, `test_health_trend_analyzer.py`).' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути слабозвʼязану шину спостережуваності: підписані вебхуки CatC/ISE (по суворому TLS) плюс 15-хв REST `/issues` резервний опитувач надходять у Python-корелятор (`labs/catc-event-webhook-processor/`), який згортає 40 дочірніх тривог AP у 1 батьківський інцидент ServiceNow/Teams, чистить токени та передає події разом із TACACS+ і `CHG` у Splunk поряд із перевірками PKI/DNS/NTP/бекапів.',
        addressingMatrix: [
          'Потік подій: MDT/Syslog -> CatC VIP -> Webhook HTTPS -> Middleware -> ITSM / Teams / Splunk',
          'Вікно дедуплікації: згортання подій AP протягом `120s` за падіння батьківського світча за ключем `site_code + parent_id`',
          'Ключ кореляції Splunk: `src_user + svc_principal + taskId + switch_hostname + chg_ticket_id` (єдиний UTC NTP `<50ms`)',
          'Офлайн-лабораторії: `labs/catc-event-webhook-processor/`, `catc-health-trend-analyzer/`, `catc-change-report-generator/`',
          'Резервний режим: збереження черг у CatC та автоматичне дозавантаження пропущених P1/P2 через 15-хв poll.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ІНТЕГРОВАНИЙ ПАЙПЛАЙН ASSURANCE + ISE + ITSM + SPLUNK ===\n' +
          '  1. `test_event_webhook_processor.py`: згортання 40 подій AP у 1 батьківський P1-інцидент + приховання токенів.\n' +
          '  2. `test_health_trend_analyzer.py`: раннє виявлення поступової деградації ресурсів до аварії.\n' +
          '  3. Контроль залежностей (`cert/dns/ntp`): виявлення збоїв сертифікатів, DNS і дрейфу часу до старту змін.'
      }
    }
  });

  Object.assign(root.uk.interviewPanels, {
    'cisco-catc-arch-ha-scale-panel': {
      title: 'Principal · Сайзинг Catalyst Center на 50 майданчиків (пастка 48k портів), 3-NIC/Maglev CIDR і 3-Node HA проти DR',
      brief:
        'Підприємство планує `2 000` комутаторів Catalyst 9300/9500 (`~85 000` портів) + `2 000` AP (`4 000` пристроїв) на одному `DN3-HW-APL` (`5 000` за даташитом), перетинає Maglev `172.16.0.0/16` із заводськими OT-VLAN і вважає, що 3-вузловий HA замінює бекапи поза кластер. Задайте 60-секундний архітектурний розбір.',
      answer:
        'Закрийте всі чотири пастки: (1) лічильник пристроїв (`4 000 < 5 000`) приховує жорсткий ліміт портів — `~85 000` портів пробивають межу `48 000` портів стандартного `DN3-HW-APL`/`DN-SW-APL`, вимагаючи **`-L` (`8 000` пристроїв / `192 000` портів)** або 3-вузловий HA (разом із `2 000–2 500 IOPS < 5ms` на ESXi та плануванням Gen3 EoS vs `DN4 3.x`); (2) Pod/Service CIDR Maglev НЕ можуть перекриватись із корпоративними мережами, а 3-NIC чітко розділяє Enterprise VIP, Cluster L2 `<10ms` і OOB/Backup; (3) Cisco підтримує **1 або 3** вузли (ніколи 2); та (4) **3-вузловий HA захищає лише від апаратного збою вузла — НІКОЛИ від невдалого оновлення чи видалення**, тож щоденні позавузлові бекапи `Automation + Assurance` обовʼязкові.'
    },
    'cisco-catc-discovery-stack-reconcile-panel': {
      title: 'Senior/Principal · Reachable проти Managed Collection, узгодження 2 000 стеків із фізичними шасі та SSOT',
      brief:
        'Чому зелені `Reachable` комутатори показують стару версію IOS-XE, чому фінансові обліки не збігаються з рядками `/network-device` на стеках 9300/9500 і як безпечно проводити заміну RMA без випадкового видалення активів із CMDB?',
      answer:
        'Відокремте доступність від збору: (1) `Reachable` підтверджує лише ICMP/SNMP, тоді як **`collectionStatus = Managed`** гарантує повний синхрон по CLI/NETCONF — вичерпання `vty 0..4` чи закритий `TCP/830` заморожують кеш у стані `Partial Collection Failure` (автоматизація мусить пропускати неповні записи й опитувати стабільний `Loopback0`); (2) стек C9300 чи пара C9500 SVL мають ОДИН логічний рядок в API з серійниками через кому — розбивайте їх позиційно разом із `/physical-component` по `1` шасі на рядок; та (3) після RMA перевіряйте живий `show version`, ізолюючи конфлікти без сліпого `DELETE` у NetBox.'
    },
    'cisco-catc-api-pagination-async-panel': {
      title: 'Senior/Principal · Виявлення зрізу REST API (`offset=1` / `/count`), стійкість 401/429 та асинхронний `isError`',
      brief:
        'Python-скрипт ідеально працював у 20-пристроєвій пісочниці DevNet, але на 4 000 пристроїв загубив 3 500 світчів, впав на 60-й хвилині, пропустив збій Command Runner при HTTP 200 і викликав `429` від Kong. Виправте всі помилки.',
      answer:
        'Усуньте всі пʼять виробничих вад: (1) `/network-device` обмежений **`limit <= 500`** і використовує **1-індексовану пагінацію (`offset=1, 501...`)** — спочатку читайте `/network-device/count`, ітеруйте з `offset=1`, дедуплікуйте UUID і падайте з помилкою за незбігу з `/count`; (2) `X-Auth-Token` живе **`3600s`** — проактивно оновлюйте на `<=50 хв` із суворою перевіркою Corp CA TLS (без `verify=False`!) та лімітом `1x` на 401; (3) асинхронний `POST` повертає **`HTTP 202 + taskId`**, а опитування завдання дає **`HTTP 200` НАВІТЬ при `isError: true`**, тому перевіряйте `endTime` + `!isError`; і (4) обмежуйте потоки (`<= 4`), дотримуючись `Retry-After` + jitter лише для `429/5xx`.'
    },
    'cisco-catc-swim-global-recovery-panel': {
      title: 'Principal · Кампанія SWIM на 2 000 комутаторів, математика `flash-N:` та відновлення OOB Scenario A/B',
      brief:
        'Спроєктуйте глобальний SWIM крізь 100 Mbps WAN заводів, поясніть, чому впав Switch #2 при `4 GB free`, чому не можна запускати `install remove inactive` у першу ніч і як діагностувати `Reconnection Pending`.',
      answer:
        'Організуйте оновлення навколо фізичних обмежень: (1) завантажуйте образи **за дні наперед** денною **SWIM Distribution** із QoS-лімітом (`DSCP CS1/AF11`, `<=2` потоки на `100M` без жодного впливу на трафік!), окремо від коротких нічних хвиль **Activation** із розведенням ядер A/B, Canary-пілотом і фільтром freeze-календарів; (2) перевіряйте `>= 2.5x` вільної памʼяті на **КОЖНОМУ члені стека (`flash-1..N` через `dir all-filesystems`)**, режим `INSTALL` та коміт `State C`; (3) тримайте неактивні `.pkg` **7–14 днів** заради швидкого `install rollback`; і (4) за `Reconnection Pending` спершу підключіться по **OOB-консолі**, розрізнивши **Scenario A** (ОС завантажилась, відпав SFP FEC/OSPF) від **Scenario B** (ROMMON `switch:` -> завантаження попереднього `.conf`/образу).'
    },
    'cisco-catc-assurance-pnp-templates-panel': {
      title: 'Senior/Principal · Хибно-зелений Assurance, зникла MDT-телеметрія, PnP Option 43 і безпечний відкат шаблонів',
      brief:
        'Чому Assurance показує `10/10` під час повної недоступності ERP, чому новий завод має `Managed` без графіків телеметрії, чому зависає PnP та як захистити аплінки у Jinja2-шаблонах?',
      answer:
        'Розмежуйте межі площин: (1) Assurance оцінює **здоровʼя керованих світчів/Wi-Fi**, а не сторонні NGFW, DNS чи сервери програм — використовуйте **Path Trace** (зупинка на межі фаєрвола) і кореляцію ISE/DHCP у Client 360; (2) статус `Managed` із порожнім Assurance означає, що вихідний SSH/SNMP працює, а зворотні **потоки телеметрії з комутаторів** (`gRPC MDT 25103`, Syslog `514`, SNMP traps `162`, NetFlow) ріжуться на WAN-фаєрволі; (3) PnP вимагає коректного DHCP `Option 43` (`5A1N;B2;K4;I<VIP>;J443`), довіри PKI та **мінімального Day-0** шаблону; і (4) захищайте транки у Jinja2 явними фільтрами аплінків/Port-Channel, обовʼязковим **Template Preview** і відкатом `configure replace` за `<10 хв`.'
    },
    'cisco-catc-multivendor-portfolio-roi-panel': {
      title: 'Architect/Lead · Вирішення конфліктів SSOT, Catalyst Center проти Aruba Central та чесний ROI і портфоліо',
      brief:
        'Обʼєктивно порівняйте Cisco Catalyst Center та HPE Aruba Central для IT-директора без фаворитизму, вирішіть конфлікти в NetBox при планових стійках і подайте цінність автоматизації та синтетичні проєкти без перебільшень на співбесіді.',
      answer:
        'Дайте зрілу архітектурну відповідь: (1) **CatC проти Aruba Central**: обирайте локальний Catalyst Center (`DN3-L/DN4/VA`), коли домінують `Catalyst 9k/C9800/ISE/SD-Access` або вимоги **air-gap / локального зберігання даних**; обирайте Aruba Central для швидкого хмарного SaaS-розгортання філій без підтримки UCS-кластерів — уніфікуючи обидва через нормалізований Python-пайплайн у NetBox SSOT; (2) **Недеструктивний SSOT**: ніколи не видаляйте `planned`-записи NetBox при збої/неповноті API, вимагайте `/count` і `--dry-run`; і (3) **Чесні ROI та портфоліо**: вимірюйте реальні години аудитів, стабільність вікон змін і захист аптайму — використовуючи 100% синтетичні тестовані офлайн-демо (`labs/catc-*`) із чітким дотриманням NDA.'
    }
  });

  // =========================================================================
  // POLISH (pl) — ARCHITECTURE ASSIGNMENTS #20–#24 & PANELS #58–#63 (ZERO CYRILLIC!)
  // =========================================================================
  Object.assign(root.pl.academyProjects.architectureAssignments, {
    'arch-catc-50site-4000dev-deployment': {
      title: 'Projekt 1: Wielokrajowa architektura Cisco Catalyst Center dla 50 lokalizacji, 10 państw i 4 000 urządzeń zarządzanych',
      roleFocus: 'Principal Enterprise Network Architect · Cisco Catalyst Center 2.3.7.x / 3.x HA, dobór sprzętu i hierarchia',
      businessDrivers:
        'Ujednolicenie operacji cyklu życia, dokładności inwentarza, zgodności, telemetrii Assurance oraz etapowych aktualizacji IOS-XE w fikcyjnym europejskim przedsiębiorstwie posiadającym 50 rozproszonych zakładów produkcyjnych, biur i centrów R&D w 10 krajach (`2 000` przełączników Catalyst `9200/9300/9500` + `2 000` punktów dostępowych Cisco = `4 000` urządzeń, `~85 000` portów fizycznych, `~22 000` jednoczesnych klientów).',
      requirements: [
        'Dobór urządzeń i wariantów wdrożenia (bez pułapki jednego licznika): uzasadnij, dlaczego `4 000` urządzeń (`2 000` przełączników + `2 000` AP) przekracza możliwości pojedynczego `DN3-HW-APL` (limit `48 000` portów fizycznych zostaje przekroczony przy `~85 000` portów kampusowych!), porównując 3-węzłowy klaster `DN3-HW-APL-L` (`8 000` urządzeń / `192 000` portów) lub Gen4 `DN4` (`Release 3.x`) wobec Virtual Appliance `DN-SW-APL` na ESXi (`>= 32 vCPU / 64 GHz`, `256 GB` zarezerwowanego RAM, `3 TB` z wydajnością `2 000–2 500 IOPS < 5 ms`).',
        'Routing 3-NIC, Enterprise VIP oraz kworum Cluster-Link: rozdziel interfejsy Enterprise (przełączniki/ISE + VIP), Management/OOB (`SSH 2222` / kopie zapasowe / ITSM) oraz dedykowany Cluster-Link (`>= 10 Gbps L2 < 10 ms RTT`) do nienakładających się podsieci RFC 1918/dokumentacyjnych, dobierając bezpieczne Maglev Pod/Service CIDR poza firmowym `10.0.0.0/8`.',
        'Deterministyczna hierarchia 50 lokalizacji i granice dziedziczenia: zaprojektuj drzewo `Global -> Region -> Country (10) -> Site/Plant (50) -> Building -> Floor` z regionalną agregacją pul IP `/16`, dziedziczoną bazą globalną + regionalnymi nadpisaniami NTP/Syslog/ISE PSN oraz profilami `Network / Wireless / Telemetry`.',
        'Zależności, licencjonowanie Smart Licensing i kopie zapasowe/DR: egzekwuj dwukierunkowe reguły firewalla (ruch wychodzący sterowania `22/161/830` vs przychodząca telemetria `gRPC 25103 / Syslog 514 / Traps 162 / NetFlow`), redundantny wewnętrzny DNS (`A + PTR`) + NTP `<1s`, zgodność licencji Network/DNA Advantage, certyfikaty Enterprise Sub-CA (`Server + Client EKU`) oraz zewnętrzne kopie `Automation + Assurance` na NFS/SCP (wyjaśniając, dlaczego 3-węzłowy HA NIE zastępuje kopii DR!).',
        'Etapowe wdrożenie, odpowiedzialność operacyjna i obrona przed zarządem: podziel migrację na Wave 0 infrastruktura/HA -> Wave 1 pilotaż (2 zakłady) -> Wave 2 wdrożenie krajowe (50 lokalizacji) z jawną ścieżką powrotu (odtworzenie DR / odpięcie kontrolera bez wpływu na dataplane przełączników), matrycą RACI, rejestrem ryzyk i 10-minutowym streszczeniem wykonawczym.'
      ],
      constraints: [
        'Zasada kworum klastra: nigdy nie wdrażaj 2-węzłowego klastra Catalyst Center (nieobsługiwana topologia HA) — wymagaj 1 węzła (bez HA) lub pełnego 3-węzłowego klastra HA z łączem L2 `<10 ms`.',
        'Dyscyplina prywatności i środowisk odizolowanych: oddziel autonomiczne tory telemetrii od opcjonalnej synchronizacji Smart Account / CSSM.',
        'Zerowa zależność płaszczyzny danych: projekt gwarantuje, że awarie lub aktualizacje kontrolera wstrzymują WYŁĄCZNIE zarządzanie i Assurance — przy pełnej ciągłości przekazywania OSPF/BGP/802.1X w kampusie.'
      ],
      deliverables: [
        'Architecture Decision Record (`3-Node DN3-L/DN4` vs `ESXi DN-SW-APL` obejmujący matematykę portów/IOPS oraz wycofywanie Gen3 EoS).',
        'Diagram HLD ASCII i przepływy 3-NIC / firewalle / ISE `pxGrid` / kopie zapasowe + rejestr `10` wymiernych ryzyk z mitygacjami.',
        'Standard nazewnictwa 50 lokalizacji / 10 państw, matryca dziedziczenia pul IP oraz checklista akceptacji Wave 0–3 i testów DR.'
      ],
      gradingRubric: [
        { criterion: 'Dobór platformy (pułapka `85k+` portów fizycznych, IOPS i licencje)', weight: '25%', expectation: 'Wychwytuje limit `48 000` portów na podstawowych urządzeniach mimo `4 000 < 5 000`, weryfikuje ESXi IOPS (`<5ms`) oraz przejście Gen3 EoS -> DN4 3.x.' },
        { criterion: 'Izolacja 3-NIC, kworum HA i higiena zależności', weight: '25%', expectation: 'Separuje Enterprise VIP, Cluster L2 (`<10ms`), Mgmt/Backup, bezpieczne CIDR Maglev, DNS `A+PTR`, NTP `<1s` i porty zapór.' },
        { criterion: 'Hierarchia 50 lokalizacji, dziedziczenie i kontrola fal', weight: '25%', expectation: 'Czysta struktura Country->Plant, bezpieczne nadpisania NTP/ISE i odwracalny pilotaż.' },
        { criterion: 'Kopie DR vs rzeczywistość HA, wycofanie i gotowość zarządcza', weight: '25%', expectation: 'Wyjaśnia dlaczego HA != kopia zapasowa, pilnuje zgodności wersji przy restore, opisuje ryzyka i przygotowuje prezentację.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż 3-węzłowy klaster `DN3-HW-APL-L` (`56c`, `8 000` urządzeń / `192 000` portów — omijając sufit `48 000` portów w standardowym sprzęcie przy 2 000 przełączników) lub `DN4` (`3.x`) rozłożony na dwie szafy DC z `<2 ms` 10/25G L2 Cluster-Link, Enterprise VIP (`10.255.10.50`) do przełączników/ISE `pxGrid`, wydzielonymi CIDR Maglev poza `10.0.0.0/8`, redundantnym DNS (`A+PTR`) + NTP (`<10 ms`) oraz zewnętrznymi kopiami `Automation + Assurance` na NFSv3/SCP. Podłączaj 50 zakładów w 4 odwracalnych falach bez przerywania ruchu kampusowego.',
        addressingMatrix: [
          'Węzły i interfejsy klastra (syntetyczne): Node1-3 Enterprise (.51-.53/24, VIP .50) | Cluster-Link VLAN 3999 (172.31.250.1-3/29, 25G L2 <2ms) | OOB Mgmt (.11-.13/24)',
          'Wewnętrzna nakładka Maglev Kubernetes: Pod CIDR 192.168.240.0/21 oraz Service CIDR 192.168.248.0/21 (wyłączone z routingu firmowego!)',
          'Hierarchia lokalizacji: Global -> EMEA -> <Country-ISO> (DE, PL, CZ, FR, UK, ES, IT, NL, BE, RO) -> <Plant-Code> -> Building -> Floor',
          'Macierz zapory: Wychodzący CatC -> Switch (`SSH 22, SNMP 161, NETCONF 830`) | Przychodzący Switch -> CatC VIP (`gRPC/MDT 25103, Syslog 514, Traps 162, NetFlow 9991`)',
          'Oparcie DR i wycofania: codzienne kopie poza klaster (`10.255.11.20` `no_root_squash`); `30-min` odpięcie kontrolera nie zakłóca pracy przełączników.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== WIELOKRAJOWY HLD CATALYST CENTER (50 ZAKŁADÓW) ===\n' +
          '  [50 Plants: 2,000 C9200/9300/9500 + 2,000 APs] <===(Ent VIP 10.255.10.50: Auth/SWIM + Inbound MDT 25103)===>\n' +
          '  [3-Node CatC HA Cluster (DN3-L / DN4, 192k Port Scale)] <===(Cluster Link <2ms L2 / 10ms Max)===> [Nodes 1-3]\n' +
          '         | (OOB Mgmt NIC)                                    | (Enterprise pxGrid mTLS + REST)\n' +
          '         +---> [Off-Box Backup NFS/SCP .11.20]               +---> [Cisco ISE 3.4 PAN/PSN] + [ServiceNow / NetBox]\n\n' +
          '=== WALIDACJA AKCEPTACJI, DR I PREZENTACJI ===\n' +
          '1. Test kworum HA: `magctl node display` wskazuje 3/3 Healthy; wycofanie Node 2 utrzymuje GUI/API przez VIP (`2/3` kworum).\n' +
          '2. Audyt skali portów: `4 000` urządzeń / `~85 000` portów mieści się z >55% zapasem poniżej limitu `-L` (`192 000` portów).\n' +
          '3. Ryzyka i licencje: wszystkie 50 zakładów posiadają zweryfikowane DNA/Network Advantage, hasło kopii w Vault oraz dryft NTP <1s.\n' +
          '4. Executive Summary: centralizacja audytów, higieny zasobów i szybkiej korelacji awarii bez wprowadzania SPOF w ścieżce danych.'
      }
    },
    'arch-catc-aruba-netbox-sync': {
      title: 'Projekt 2: Zunifikowana platforma offline synchronizacji inwentarza Catalyst Center + HPE Aruba Central + NetBox SSOT',
      roleFocus: 'Principal Network Automation & SSOT Architect · Python 3.11+ potoki REST, stronicowanie i uzgadnianie',
      businessDrivers:
        'Ujednolicenie widoczności zasobów sieciowych w środowisku wielowendorowym (`2 000` przełączników Cisco Catalyst 9000 zarządzanych przez Catalyst Center + oddziały `HPE Aruba AOS-CX / Wireless` pod Aruba Central) w jednym kanonicznym, testowalnym offline narzędziu Python (`labs/catc-*`), zasilającym `NetBox` jako Intended SSOT bez duplikatów ani groźnych automatycznych usunięć.',
      requirements: [
        'Stronicowany kolektor i bramka kompletności: zaimplementuj stronicowanie od 1 Catalyst Center (`offset=1`, `limit<=500`), kontrolę przed/po `/network-device/count`, proaktywne odświeżanie `3600s` JWT (`<=50m` + limit 1x ponowienia 401), backoff z jitterem dla `HTTP 429 Retry-After` oraz adapter Aruba Central za warstwą mocków.',
        'Rozwijanie logiczno-fizyczne stosów i SVL: przekształcaj rozdzielane przecinkami ciągi `serialNumber` oraz `platformId` deterministycznie w `1` obudowę fizyczną na wiersz (`member_position`, `chassis_role`), zapewniając zgodność z rejestrem finansowym bez sztucznego zawyżania licznika logicznego.',
        'Odporna na `null` normalizacja wendorów: mapuj JSON z `/network-device` Catalyst Center oraz `/monitoring/v2/*` Aruba Central na jeden kanoniczny obiekt DTO (`device_uuid`, `vendor`, `management_ip`, `collection_status`, `physical_members[]`, `is_complete`), odkładając rekordy `null` / `Partial Collection Failure` do kwarantanny.',
        'Niedestrukcyjne uzgadnianie z NetBox (`--dry-run` domyślnie): klasyfikuj różnice na `in_sync`, `metadata_update`, `missing_in_netbox`, `missing_in_controller_planned` oraz `rma_serial_conflict`, zakazując automatycznych wywołań `DELETE` i przerywając zapis przy niezgodności `/count`.',
        'Kompletny zestaw testów offline i kontrakty eksportu: dostarcz testy jednostkowe w czystym Python stdlib (`401`, `429`, `504`, urwane strony, `null`, stosy 3-elementowe) oraz spójne raporty JSON + CSV.'
      ],
      constraints: [
        'Zakaz wpisanych na stałe haseł oraz `verify=False`: wyłącznie zmienne środowiskowe (`CATC_USER`, `CATC_PASS`, `ARUBA_TOKEN`) i walidacja Corp CA.',
        'Rozdział własności danych: NetBox odpowiada za planowaną lokalizację, szafę, status (`planned/active`) i CIDR IPAM; kontrolery dostarczają zaobserwowaną wersję systemu, stan zbierania oraz numery seryjne.',
        'Zero zapisów produkcyjnych w demo: platforma działa offline w `<2s` bez zewnętrznych pakietów PyPI i bez dostępu sieciowego.'
      ],
      deliverables: [
        'Architektura referencyjna i kanoniczny schemat JSON łączący Cisco Catalyst Center oraz Aruba Central.',
        'Działający potok Python (`labs/catc-inventory-collector/`, `catc-logical-physical-reconciler/`, `catc-netbox-reconciler/`, `catc-aruba-central-normalizer/`).',
        'Procedura obsługi konfliktów (`RMA serial mismatch`, `Planned greenfield`, kwarantanna `Uncollected`) + szablon README na GitHub.'
      ],
      gradingRubric: [
        { criterion: 'Kompletność API, stronicowanie oraz odporność na 401/429', weight: '30%', expectation: 'Stosuje `offset=1`, `limit<=500`, kontrolę `/count`, odświeżanie 50m, limit 1x 401 i jitter przy `429 Retry-After`.' },
        { criterion: 'Rozbijanie stosów/SVL i bezpieczeństwo wobec `null`', weight: '25%', expectation: 'Rozbija seryjne stosów pozycyjnie i separuje `Partial Collection Failure` oraz pola `null`.' },
        { criterion: 'Własność SSOT i niedestrukcyjny mechanizm Diff', weight: '25%', expectation: 'Chroni zasoby `planned` w NetBox przed skasowaniem, kieruje konflikty RMA do przeglądu i używa `--dry-run`.' },
        { criterion: 'Pokrycie testami offline i higiena portfolio', weight: '20%', expectation: 'Negatywne testy `unittest` działające czysto bez bibliotek zewnętrznych, sekretów i danych pracodawcy.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zbuduj zweryfikowany offline potok ETL z niezależnymi adapterami dla Cisco Catalyst Center (`offset=1`, `/count`, ścisły TLS CA, odświeżanie 50m) i HPE Aruba Central. Przepuść dane przez ekspander stosów `Logical-to-Physical` oraz przekaż wyłącznie kompletne obiekty `Managed` do klasyfikatora `--dry-run` NetBox, nigdy nie usuwając automatycznie planowanych szaf.',
        addressingMatrix: [
          'Pola schematu kanonicznego: `vendor`, `controller_source`, `site_code`, `hostname`, `mgmt_ip`, `logical_uuid`, `collection_status`, `physical_members[{slot, pid, serial, sw_version}]`',
          'Parametry odporności: `limit=500`, `max_workers<=4`, odświeżenie JWT co `3000s`, max 1 próba 401, backoff z jitterem dla `429/5xx` max 5 razy',
          'Tabela decyzji konfliktów: `in_sync` -> Bez zmian | `sw_version_drift` -> Aktualizacja wersji | `planned_absent` -> Zachowaj w NetBox | `serial_conflict` -> Zgłoszenie RMA ITSM',
          'Powiązane laboratoria: `labs/catc-inventory-collector/`, `catc-logical-physical-reconciler/`, `catc-netbox-reconciler/`, `catc-aruba-central-normalizer/`',
          'Punkt wycofania: artefakt `--dry-run` zachowany w CI; token NetBox tylko do odczytu podczas pilotażu; snapshot bazy przed etapem zapisu.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== PRZEPŁYW CATC + ARUBA + NETBOX RECONCILIATION ===\n' +
          '  [CatC REST v1 (offset=1, /count)] ---+--> [Canonical Normalizer] --> [Quarantine: Partial/Null]\n' +
          '                                       |--> [Stack/SVL Splitter]   --> [Dry-Run NetBox Diff Engine]\n' +
          '  [Aruba Central v2 API (OAuth)] ------+                                    +-> CSV/JSON + ITSM Tickets\n\n' +
          '=== WERYFIKACJA TESTÓW AUTOMATYCZNYCH ===\n' +
          '1. Test uciętych stron (`test_pagination_validator.py`): wynik 500 wobec /count 4 000 zwraca kod błędu 2 (`0` zmian w NetBox).\n' +
          '2. Uzgodnienie stosów (`test_reconciler.py`): `2 000` rekordów logicznych przekłada się dokładnie na liczbę jednostek fizycznych.\n' +
          '3. Ochrona SSOT (`test_netbox_reconciler.py`): szafy `planned` mają `0` usunięć; niezgodny numer seryjny otwiera audyt RMA.'
      }
    },
    'arch-catc-2000switch-swim-campaign': {
      title: 'Projekt 3: Globalny plan i symulacja kampanii aktualizacji IOS-XE (SWIM) dla 2 000 przełączników w 50 zakładach',
      roleFocus: 'Principal Network Operations & Release Lead · Catalyst Center SWIM FSM, matematyka WAN i odzyskiwanie',
      businessDrivers:
        'Bezpieczna aktualizacja `2 000` przełączników Catalyst `9200/9300/9500` w 50 europejskich zakładach, biurach i laboratoriach ze starszych wydań (`17.6.x`/`17.9.x`) do zweryfikowanego Golden Release (`17.12.4`) w wąskich oknach serwisowych przy wysokiej skuteczności za pierwszym podejściem i bez przestojów produkcji.',
      requirements: [
        'Katalog i macierz zgodności: rozdziel obrazy Golden według rodzin PID (`C9200` Lite vs `C9300` vs `C9500`), sprawdź Compatibility Matrix oraz zaplanuj wcześniejszą konwersję ze starego trybu `BUNDLE` `.bin` na `INSTALL` (`packages.conf`).',
        'Budżet pamięci flash członków stosu i przepływności WAN: wymagaj `>= 2.5x` wolnego miejsca na KAŻDYM członku stosu (`flash-1:` .. `flash-N:`), modeluj dzienną fazę **Distribution** ograniczoną przez QoS `CS1`/`AF11` na łączach `100 Mbps` vs `1 Gbps` (`0` przerw w dzień).',
        'Segmentacja fal i izolacja strefy rażenia: Ring 0 pilotaż (2 lokalizacje IT) -> Ring 1 biura -> Ring 2 zakłady Tier-2 -> Ring 3 rdzenie A/B w osobne noce (nigdy oba rdzenie lub obie połówki SVL jednocześnie!), z kontrolą kalendarzy zamrożeń i zależności hubów nadrzędnych.',
        'Kontrola parzystości Pre/Post oraz progi zatrzymania: automatyczne sprawdzenia (`collectionStatus==Managed`, `show install summary == C`, ROMMON, `stack Ready`, `OSPF/BGP/LACP` PRZED i PO), z natychmiastowym zatrzymaniem kampanii przy awarii dowolnego rdzenia lub `> 5%` dostępu.',
        'Realizm wycofania (`auto-abort-timer`, zachowanie `.pkg` przez `7–14` dni, OOB scenariusze A/B): precyzyjne rozróżnienie automatycznego abortu przed zatwierdzeniem, lokalnego `install rollback` (zakaz `install remove inactive` przez 14 dni!) oraz fizycznego ratunku przez konsolę OOB.'
      ],
      constraints: [
        'Dyscyplina utrzymania plików flash: bezwzględny ZAKAZ uruchamiania `install remove inactive` przez 7–14 dni po migracji, aby zachować możliwość szybkiego lokalnego cofnięcia.',
        'Integralność automatu stanów: blokada aktywacji przełączników w stanach `Missing Prerequisites`, `Pre-check Failed` lub `Distribution Failed`.',
        'Bramka dostępu OOB: zakaz zdalnej aktywacji kluczowych zakładów i rdzeni bez potwierdzonej konsoli OOB/LTE.'
      ],
      deliverables: [
        'Plan fal dla 50 zakładów (`Ring 0–3`, budżet czasowy WAN, podział rdzeni A/B i SVL).',
        'Runbook Pre/Post-checków i drzewo decyzji OOB (`15`-stanowy FSM w `#/academy/catalyst-center` SWIM + `labs/catc-swim-readiness-engine/`).',
        'Raport kolizji okien serwisowych i podsumowanie zgodności po kampanii.'
      ],
      gradingRubric: [
        { criterion: 'Rozdzielenie Distribution od Activation i obliczenia WAN', weight: '25%', expectation: 'Oddziela dzienną dystrybucję limitowaną QoS od nocnych restartów z rzetelnymi wyliczeniami dla łączy 100M.' },
        { criterion: 'Kontrola stosów (`2.5x` flash na każdym członku, Install, ROMMON)', weight: '25%', expectation: 'Audytuje wszystkie `flash-1..N`, odrzuca `BUNDLE` / stan `U` oraz wymaga działającego OOB.' },
        { criterion: 'Fale, kalendarze zamrożeń i twarde warunki stopu', weight: '25%', expectation: 'Rozdziela noce dla Core A/B, wykrywa kolizje hubów (`catc-change-report-generator`) i wymusza automatyczne zatrzymanie.' },
        { criterion: 'Granice rollbacku i precyzja diagnozy OOB A/B', weight: '25%', expectation: 'Odrzuca mity o automatycznym rollbacku po zerwaniu zarządzania, utrzymuje `.pkg` 14d i rozdziela usterkę SFP/OSPF od `switch:` ROMMON.' }
      ],
      referenceSolution: {
        hldSummary:
          'Podziel operację na dzienne testy wstępne i dystrybucję (`catc-swim-readiness-engine` + `catc-stack-svl-validator`, wymuszające `Managed`, `INSTALL`, `State C` oraz `>=2.5x` wolnej pamięci na każdym `flash-1..N` + QoS `CS1` `<=2` strumienie na `100M`) oraz nocne fale aktywacji (rozdzielone Core A/B i SVL, automatyczny diff OSPF/BGP/LACP/PoE po starcie, utrzymanie starych `.pkg` przez 14 dni oraz procedury konsoli OOB A/B).',
        addressingMatrix: [
          'Harmonogram fal: Ring 0 IT Canary (2 lokalizacje, 1 tydz.) -> Ring 1 biura (14) -> Ring 2 standardowe zakłady (22) -> Ring 3 krytyczne zakłady i Core A/B (12)',
          'Limit pasma WAN: łącze 100M -> max 40 Mbps / <= 2 transfery naraz (~6.5 min/przełącznik); 1G HQ -> <= 6 transferów',
          'Warunki STOP: awaria DOWOLNEGO Core/SVL | >= 2 szafy w jednym zakładzie bez powrotu OOB | spadek sąsiedztw OSPF/BGP',
          'Okres retencji rollbacku: zachowaj stare `.pkg` 14 dni (bez `install remove inactive`!) -> szybki lokalny `install rollback`',
          'Narzędzia: `#/academy/catalyst-center` SWIM FSM + `labs/catc-swim-readiness-engine/` + `labs/catc-stack-svl-validator/`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ARCHITEKTURA KAMPANII SWIM (2 000 PRZEŁĄCZNIKÓW) ===\n' +
          '  [T-7 d: Pre-Checks] --> [T-3 d: QoS Distribution] --> [T-0: Fale A/B Activation] --> [T+14 d: Cleanup]\n' +
          '   - flash-1..N >= 2.5x   - 0 wpływu na ruch           - Core A noc 1 / B noc 2       - Zachowaj .pkg 14d!\n' +
          '   - State C + INSTALL    - SHA-512 na flash           - Bramka OSPF/BGP/LACP         - Czyszczenie flash\n\n' +
          '=== DOWODY Z SYMULATORA I BRAMEK PYTHON ===\n' +
          '1. `test_swim_readiness_engine.py`: blokuje brak miejsca na `flash-2:` i tryb `BUNDLE` przed oknem zmian.\n' +
          '2. Kontrola FSM (`catc-tools.test.cjs`): odrzuca niedozwolone przejście `Distribution Failed -> Completed`.\n' +
          '3. Post-check OSPF: wychwytuje błąd SFP FEC (`Scenario A`) oraz `OSPF EXSTART` (`Post-check Failed`) w fazie pilotażu.'
      }
    },
    'arch-catc-topology-cdp-lldp-svl': {
      title: 'Projekt 4: Platforma wizualizacji topologii i wykrywania anomalii w przedsiębiorstwie (CDP, LLDP, StackWise i SVL)',
      roleFocus: 'Principal Network Visibility & Diagnostics Architect · Topology API, teoria grafów i audyty L1/L2',
      businessDrivers:
        'Dostarczenie zespołom utrzymania i dowódcom incydentów dokładnej, weryfikowalnej offline mapy 50 lokalizacji łączącej stosy `9200/9300`, rdzenie `C9500` SVL, punkty dostępowe oraz trunki — jasno rozróżniającej okablowanie fizyczne od logicznych Port-Channel oraz wykrywającej nieaktualne wpisy LLDP, pojedyncze punkty awarii SPOF i degradacje `100M/Half`.',
      requirements: [
        'Dwuwarstwowy model grafu (Physical vs Logical): łącz dane z `/dna/intent/api/v1/topology/physical-topology`, `show cdp/lldp` oraz `show etherchannel`, prezentując fizyczne porty członkowskie (`Gi1/1/1`, `Te2/1/1`) obok logicznych agregacji `Port-Channel` oraz spiętych węzłów StackWise/SVL.',
        'Normalizacja krawędzi CDP/LLDP i filtrowanie nieaktualnych danych: uzgadniaj specyficzny dla Cisco protokół CDP z wielowendorowym LLDP (Aruba, Palo Alto, telefony IP), identyfikując krawędzie jednostronne bez potwierdzenia po drugiej stronie.',
        'Automatyczny klasyfikator 6 anomalii: (1) pojedynczy uplink SPOF, (2) jednostronne nieaktualne połączenie LLDP, (3) wąskie gardło `100M` / `Half-Duplex` na łączach szkieletowych, (4) asymetryczny MEC w stosie (`Te1/1/1` bez `Te2/1/1`), (5) brak oczekiwanego sąsiada oraz (6) nieautoryzowany mini-switch.',
        'Deterministyczny algorytm najkrótszej ścieżki i symulacja awarii: wyznaczanie ścieżek (`BFS`) wraz z przeliczaniem wpływu awarii łącza w zakładce Topology narzędzia `#/academy/catalyst-center` + `labs/catc-topology-graph-builder/`.',
        'Wydajność bez blokowania przeglądarki: obowiązkowe filtrowanie per kraj/zakład przed renderowaniem grafu, aby nie rysować jednocześnie 4 000 surowych węzłów SVG.'
      ],
      constraints: [
        'Kesz grafu != dowód na przewodzie: wymagaj weryfikacji na żywo przez `show cdp/lldp` i DOM optyki przed fizycznym odłączaniem okablowania.',
        'Obsługa granic międzywendorowych: poprawna prezentacja styków granicznych `Catalyst Core <-> Aruba Switch / PAN-OS NGFW` przez LLDP.',
        'Oryginalny interfejs edukacyjny: czysta wizualizacja SVG/HTML bez kopiowania zastrzeżonych ekranów Cisco.'
      ],
      deliverables: [
        'Kontrakt modelu topologii Physical/Logical oraz taksonomia anomalii L1/L2.',
        'Silnik grafu i audytu w Pythonie (`labs/catc-topology-graph-builder/`).',
        'Interaktywny eksplorator topologii w `#/academy/catalyst-center` (`8` testowalnych trybów awarii).'
      ],
      gradingRubric: [
        { criterion: 'Rozdzielenie Physical vs Logical (Stack/SVL/Po)', weight: '30%', expectation: 'Prawidłowo oddziela logiczne grupy Port-Channel i SVL od portów fizycznych na poszczególnych jednostkach.' },
        { criterion: 'Wykrywanie anomalii CDP/LLDP i precyzja diagnozy', weight: '30%', expectation: 'Wychwytuje jednostronne krawędzie, `100M/Half`, szafy SPOF i asymetryczne MEC w stosach.' },
        { criterion: 'Filtrowanie per lokalizacja i algorytm BFS', weight: '20%', expectation: 'Zawęża widok do zakładu oraz deterministycznie przelicza ścieżki zapasowe przy zerwaniu łącza.' },
        { criterion: 'Odtwarzalność offline, testy i bezpieczeństwo prac kablowych', weight: '20%', expectation: 'Potwierdzone przez `test_topology_graph_builder.py` + `catc-tools.test.cjs` wraz z procedurą kontroli przed cięciem.' }
      ],
      referenceSolution: {
        hldSummary:
          'Pobieraj topologię z filtrem konkretnego zakładu (`<=80` węzłów na widok zamiast 4 000 naraz), łącz wielowendorowe sąsiedztwa LLDP i klasyfikuj anomalie (jednostronne nieaktualne wpisy, `100M/Half`, brak redundancji uplinków, asymetryczne Port-Channel na jednym członku stosu). Wsparte przez BFS w `catc-tools.js` oraz `labs/catc-topology-graph-builder/`.',
        addressingMatrix: [
          'Schemat krawędzi: `{ src_device, src_port, dst_device, dst_port, logical_po, protocol, speed_mbps, duplex, bidirectional, last_seen_ts }`',
          'Priorytety anomalii: Critical (`SPOF Single Uplink`, `SVL Asymmetric`) | High (`100M/Half`, `Stale One-Sided LLDP`) | Info (`L3 Edge`)',
          'Zakres widoku: obowiązkowy filtr `Country -> Site` (`~40 przełączników`)',
          'Zweryfikowane moduły: `catc-tools.js` Tab 4 (`8` usterek) + `labs/catc-topology-graph-builder/`',
          'Bramka bezpieczeństwa: obowiązkowy żywy `show lldp neighbors detail` przed fizycznym demontażem łącza.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== NORMALIZACJA TOPOLOGII I DETEKCJA ANOMALII ===\n' +
          '  1. `catc-tools.test.cjs`: BFS prawidłowo przelicza ścieżki dla wszystkich 8 syntetycznych awarii.\n' +
          '  2. `test_topology_graph_builder.py`: wykrywa jednostronnego nieaktualnego sąsiada LLDP i brak drugiej nogi w stosie.'
      }
    },
    'arch-catc-monitoring-ise-itsm-ssot': {
      title: 'Projekt 5: Integracja monitoringu korporacyjnego i Assurance (Catalyst Center, ISE, Splunk, ServiceNow i SSOT)',
      roleFocus: 'Principal Network Reliability & Observability Architect · Potoki zdarzeń, ChatOps, audyt i zależności',
      businessDrivers:
        'Połączenie Catalyst Center Assurance, Cisco ISE `pxGrid`/AAA, ServiceNow ITSM, Splunk SIEM oraz NetBox SSOT w 50 zakładach — zapewniając szybkie wyizolowanie przyczyn P1, redukcję lawin alarmów, pełną rozliczalność zmian w audytach bezpieczeństwa oraz ciągłą kontrolę własnych zależności (PKI/DNS/NTP/kopie).',
      requirements: [
        'Hybrydowa pętla Webhook Push + Fallback Poll: połącz natychmiastowe powiadomienia Event-Driven Webhooks z lekkim zapasowym odpytywaniem REST `/issues` co 15–30 min, aby chwilowy restart odbiornika nie zgubił incydentu P1.',
        'Korelacja nadrzędny-podrzędny i tłumienie szumu: zbuduj logikę korelacji (`labs/catc-event-webhook-processor/`) zwijającą 45 rozłączeń AP pod jednym niedostępnym przełącznikiem PoE do JEDNEGO wzbogaconego zgłoszenia ServiceNow/Teams z metadanymi z NetBox.',
        'Model diagnostyki międzywarstwowej: rozgranicz `ISE 802.1X Reject`, `DHCP Timeout`, `MDT Telemetry Blocked` oraz `Third-Party NGFW Drop`, eliminując przedwczesne zamykanie awarii na podstawie zielonego `10/10` w Assurance.',
        'Podwójny ślad audytowy i higiena sekretów: łącz logi API Catalyst Center (`user`, `taskId`) z logowaniem poleceń TACACS+ na przełącznikach i numerami `CHG` ServiceNow w Splunk, maskując wszelkie tokeny przed wysłaniem.',
        'Samo-monitorowanie zależności infrastrukturalnych: cykliczne sondy wygasania certyfikatów (`60/30/15d`), redundantnego DNS (`A+PTR`), dryftu NTP `<1s` oraz wykonania codziennych kopii zapasowych.'
      ],
      constraints: [
        'Zero powodzi powiadomień: middleware musi uwierzytelniać połączenia webhook oraz deduplikować burze zdarzeń.',
        'Zakaz wyłączania walidacji TLS dla ułatwienia integracji: stosuj poprawne wgrywanie łańcuchów Enterprise CA do Trustpool i ISE.',
        'Domyślny bezpieczny tryb tylko do odczytu: automatyzacja zdarzeń wzbogaca zgłoszenia, lecz nigdy nie restartuje przełączników bez zatwierdzonego `CHG`.'
      ],
      deliverables: [
        'Architektura przepływu zdarzeń (`Switches -> CatC/ISE -> Middleware -> ServiceNow/Teams/Splunk`) i reguły deduplikacji.',
        'Standard korelacji audytowej API + TACACS+ + ServiceNow `CHG` w Splunk.',
        'Przetestowane pakiety offline (`labs/catc-event-webhook-processor/`, `catc-change-report-generator/`, `catc-health-trend-analyzer/`).'
      ],
      gradingRubric: [
        { criterion: 'Niezawodność Webhook + Poll i korelacja AP pod przełącznikiem', weight: '30%', expectation: 'Zapobiega gubieniu zdarzeń i redukuje kaskadowe alarmy podczas awarii dostępu/WAN.' },
        { criterion: 'Korelacja warstw Assurance / ISE / NGFW / MDT', weight: '25%', expectation: 'Wyjaśnia granice zielonego statusu 10/10 oraz rolę `pxGrid` i `Path Trace`.' },
        { criterion: 'Ślad audytowy, RBAC i maskowanie sekretów', weight: '25%', expectation: 'Spina akcje API, komendy TACACS+ i bilety `CHG` bez wycieku kluczy do logów.' },
        { criterion: 'Monitorowanie zależności (PKI, DNS, NTP, kopie) i testy', weight: '20%', expectation: 'Weryfikowane testami (`test_event_webhook_processor.py`, `test_health_trend_analyzer.py`).' }
      ],
      referenceSolution: {
        hldSummary:
          'Zbuduj luźno powiązaną szynę obserwowalności: podpisane webhooki CatC/ISE (po ścisłym TLS) wsparte 15-min odpytywaniem `/issues` trafiają do korelatora w Pythonie (`labs/catc-event-webhook-processor/`), który grupuje 40 alarmów AP w 1 nadrzędny bilet ServiceNow/Teams, usuwa sekrety i wysyła powiązane zdarzenia API + TACACS+ + `CHG` do Splunk równolegle z automatyczną kontrolą PKI/DNS/NTP/kopii.',
        addressingMatrix: [
          'Przepływ: MDT/Syslog -> CatC VIP -> Webhook HTTPS -> Korelator Middleware -> ITSM / Teams / Splunk',
          'Okno deduplikacji: tłumienie podrzędnych AP w ciągu `120s` przy awarii przełącznika nadrzędnego po `site_code + parent_id`',
          'Klucz Splunk: `src_user + svc_principal + taskId + switch_hostname + chg_ticket_id` (zgodny czas UTC NTP `<50ms`)',
          'Moduły offline: `labs/catc-event-webhook-processor/`, `catc-health-trend-analyzer/`, `catc-change-report-generator/`',
          'Tryb awaryjny: kolejki wewnętrzne CatC oraz 15-min dogrywanie zaległych alarmów po restarcie middleware.'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ZINTEGROWANY POTOK ASSURANCE + ISE + ITSM + SPLUNK ===\n' +
          '  1. `test_event_webhook_processor.py`: redukcja 40 alarmów AP do 1 incydentu nadrzędnego + redakcja tokenów.\n' +
          '  2. `test_health_trend_analyzer.py`: wczesna detekcja trendu narastającego zużycia zasobów.\n' +
          '  3. Strażnik zależności (`cert/dns/ntp`): wykrycie wygasających certyfikatów, awarii DNS i dryftu zegara przed oknem zmian.'
      }
    }
  });

  Object.assign(root.pl.interviewPanels, {
    'cisco-catc-arch-ha-scale-panel': {
      title: 'Principal · Wymiarowanie Catalyst Center na 50 lokalizacji (pułapka 48k portów), 3-NIC/Maglev CIDR i HA vs DR',
      brief:
        'Organizacja planuje `2 000` przełączników Catalyst 9300/9500 (`~85 000` portów) + `2 000` AP (`4 000` urządzeń) na jednym `DN3-HW-APL` (`5 000` z karty katalogowej), nakłada Maglev `172.16.0.0/16` na fabryczne sieci OT i zakłada, że 3-węzłowe HA zastępuje kopie zapasowe. Przedstaw 60-sekundową ocenę Principal.',
      answer:
        'Wskaż wszystkie cztery błędy: (1) licznik urządzeń (`4 000 < 5 000`) ukrywa limit portów fizycznych — `~85 000` portów przekracza sufit `48 000` standardowego `DN3-HW-APL`/`DN-SW-APL`, wymuszając **`-L` (`8 000` urządzeń / `192 000` portów)** lub klaster 3-węzłowy (plus `2 000–2 500 IOPS < 5ms` na ESXi i cykl życia Gen3 EoS vs `DN4 3.x`); (2) Pod/Service CIDR Maglev NIE mogą kolidować z adresacją zakładów, a 3-NIC separuje Enterprise VIP, Cluster L2 `<10ms` i OOB/Backup; (3) Cisco wspiera **1 lub 3** węzły (nigdy 2); i (4) **3-węzłowe HA chroni przed awarią sprzętu węzła — NIGDY przed błędną aktualizacją czy usunięciem danych**, więc codzienne zewnętrzne kopie `Automation + Assurance` pozostają obowiązkowe.'
    },
    'cisco-catc-discovery-stack-reconcile-panel': {
      title: 'Senior/Principal · Reachable vs Managed Collection, uzgadnianie 2 000 stosów z obudowami i SSOT',
      brief:
        'Dlaczego przełączniki ze statusem `Reachable` nadal pokazują przestarzałą wersję IOS-XE, dlaczego raporty finansowe nie zgadzają się z liczbą wierszy `/network-device` na stosach 9300/9500 i jak bezpiecznie obsługiwać wymiany RMA bez kasowania zasobów w CMDB?',
      answer:
        'Rozdziel osiągalność od pełnego zbierania danych: (1) `Reachable` potwierdza jedynie ICMP/SNMP, natomiast **`collectionStatus = Managed`** dowodzi pełnej synchronizacji CLI/NETCONF — zajęte linie `vty 0..4` czy zablokowany `TCP/830` zatrzymują stan na `Partial Collection Failure` z zamrożoną starą wersją (automatyzacja musi odpytywać stabilny `Loopback0` i pomijać rekordy niekompletne); (2) stos C9300 lub para C9500 SVL widnieje jako JEDEN logiczny rekord z numerami seryjnymi po przecinku — rozbijaj je pozycyjnie przy pomocy `/physical-component` na pojedyncze obudowy; oraz (3) przy RMA weryfikuj żywe `show version` i kieruj konflikty do audytu zamiast bezmyślnego `DELETE` w NetBox.'
    },
    'cisco-catc-api-pagination-async-panel': {
      title: 'Senior/Principal · Wykrywanie ucięcia REST API (`offset=1` / `/count`), odporność 401/429 i asynchroniczny `isError`',
      brief:
        'Skrypt Python działał perfekcyjnie w 20-urządzeniowym sandboxie DevNet, ale na flocie 4 000 urządzeń zgubił 3 500 przełączników, zawiódł po 60 minutach, przeoczył błąd Command Runner mimo HTTP 200 i wywołał `429` w Kong. Napraw każdą lukę.',
      answer:
        'Usuń wszystkie pięć defektów produkcyjnych: (1) `/network-device` zwraca maks. **`limit <= 500`** przy indeksowaniu **od 1 (`offset=1, 501...`)** — zawsze pobierz `/network-device/count`, stronicuj od `offset=1`, deduplikuj UUID i przerywaj przy niezgodności z `/count`; (2) `X-Auth-Token` wygasa po **`3600s`** — odświeżaj zapobiegawczo co `<=50 min` przy ścisłej walidacji Corp CA TLS (nigdy `verify=False`!) i maks. `1` próbie odnowienia po `401`; (3) asynchroniczny `POST` zwraca **`HTTP 202 + taskId`**, a odpytywanie zadania daje **`HTTP 200` NAWET przy `isError: true`**, więc sprawdzaj `endTime` + `!isError`; oraz (4) ogranicz współbieżność (`<= 4` wątki) z szanowaniem `Retry-After` i jitterem wyłącznie dla `429/5xx`.'
    },
    'cisco-catc-swim-global-recovery-panel': {
      title: 'Principal · Globalna kampania SWIM na 2 000 przełączników, budżet `flash-N:` i ratunek OOB Scenario A/B',
      brief:
        'Zaprojektuj globalny SWIM przez łącza WAN 100 Mbps, wyjaśnij dlaczego zawiódł Switch #2 przy `4 GB free`, dlaczego zakazujesz `install remove inactive` tuż po oknie serwisowym oraz jak diagnozujesz stan `Reconnection Pending`.',
      answer:
        'Projektuj kampanię wokół barier fizycznych: (1) dystrybuuj obrazy **dni wcześniej** dzienną fazą **SWIM Distribution** z limitem QoS (`DSCP CS1/AF11`, `<=2` transfery na `100M` przy zerowym zakłóceniu pracy!), osobno od krótkich nocnych fal **Activation** rozdzielających rdzenie A/B i SVL z kontrolą kalendarzy zamrożeń; (2) audytuj `>= 2.5x` wolnej pamięci na **KAŻDYM członku stosu (`flash-1..N` przez `dir all-filesystems`)**, tryb `INSTALL` oraz zatwierdzenie `State C`; (3) zachowaj stare pakiety `.pkg` przez **7–14 dni** na wypadek szybkiego lokalnego `install rollback`; i (4) przy `Reconnection Pending` wejdź najpierw na **konsolę OOB**, rozróżniając **Scenario A** (IOS-XE wstał, padł SFP FEC/OSPF) od **Scenario B** (ROMMON `switch:` -> start starego `.conf`/obrazu).'
    },
    'cisco-catc-assurance-pnp-templates-panel': {
      title: 'Senior/Principal · Fałszywie zielone Assurance, brakująca telemetria MDT, PnP Option 43 i rollback szablonów',
      brief:
        'Dlaczego Assurance pokazuje `10/10` podczas całkowitej awarii ERP, dlaczego nowy zakład ma status `Managed` z pustymi wykresami, dlaczego staje PnP oraz jak chronić porty uplink w szablonach Jinja2?',
      answer:
        'Rozdziel granice obserwacji: (1) wskaźniki Assurance mierzą **stan zarządzanych przełączników i Wi-Fi**, nie zewnętrznych zapór NGFW, DNS ani serwerów aplikacji — używaj **Path Trace** (gdzie ścieżka kończy się na obcym firewallu) i korelacji ISE/DHCP w Client 360; (2) `Managed` bez danych Assurance oznacza, że ruch wychodzący SSH/SNMP działa, ale zwrotne **strumienie telemetrii z przełączników** (`gRPC MDT 25103`, Syslog `514`, SNMP traps `162`, NetFlow) blokuje zapora WAN; (3) PnP wymaga precyzyjnego DHCP `Option 43` (`5A1N;B2;K4;I<VIP>;J443`), zaufania PKI i **minimalnego szablonu Day-0**; oraz (4) chroń trunki w Jinja2 jawnym filtrowaniem interfejsów uplink/Port-Channel, podglądem **Template Preview** oraz atomicznym `configure replace` w `<10 min`.'
    },
    'cisco-catc-multivendor-portfolio-roi-panel': {
      title: 'Architect/Lead · Rozstrzyganie konfliktów SSOT, Catalyst Center vs Aruba Central oraz rzetelne ROI i portfolio',
      brief:
        'Porównaj obiektywnie Cisco Catalyst Center i HPE Aruba Central dyrektorowi IT bez uprzedzeń, rozwiąż bezpiecznie konflikty planowanych szaf w NetBox i zaprezentuj wartość automatyzacji oraz syntetyczne projekty portfolio zgodnie z NDA.',
      answer:
        'Zaprezentuj dojrzałość architektoniczną: (1) **CatC vs Aruba Central**: wybieraj lokalny Catalyst Center (`DN3-L/DN4/VA`), gdy królują `Catalyst 9k/C9800/ISE/SD-Access` albo wymóg **air-gap / rezydencji danych lokalnie**; wybieraj Aruba Central dla szybkiego oddziałowego wdrożenia cloud SaaS bez utrzymywania klastrów UCS — łącząc oba kontrolery znormalizowanym potokiem Python w NetBox SSOT; (2) **Bezpieczny SSOT**: nigdy nie usuwaj obiektów `planned` w NetBox przy niepełnym odpowiedzi API, egzekwuj kontrolę `/count` i `--dry-run`; i (3) **Uczciwe ROI i portfolio**: mierz realne oszczędności czasu audytów i stabilność okien zmian bez pustych haseł, prezentując w pełni syntetyczne, przetestowane offline projekty (`labs/catc-*`) szanujące NDA.'
    }
  });
})();
