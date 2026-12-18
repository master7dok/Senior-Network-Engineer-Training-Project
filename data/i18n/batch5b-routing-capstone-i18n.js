// Batch 5B Enterprise Routing Capstone & Interview Panels Localization:
// Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and Object.assign for:
// - Architecture Assignments #10-14 (arch-rt-*)
// - Interview Panels #46-51 (cisco-rt-*)
// Preserves all CLI commands, IOS-XE syntax, interface names, routing attributes, and protocol acronyms in canonical English.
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

  Object.assign(root.uk.academyProjects.architectureAssignments, {
    'arch-rt-global-bgp-dual-isp-wan': {
      title: 'Багаторегіональний гібридний BGP WAN: Dual-ISP + AWS Direct Connect і Azure ExpressRoute',
      roleFocus: 'Principal Enterprise WAN & BGP Routing Architect · Catalyst 8500/8300 та IOS-XE 17.15',
      businessDrivers:
        'Замінити крихкі однооператорні межі WAN і асиметричні перемикання на резервні хмарні VPN у двох глобальних хабах (EMEA Франкфурт + US-East Ешберн) на детерміновану межу Dual-ISP та Hybrid Cloud BGP на маршрутизаторах Catalyst 8500-12X / Catalyst 8300 під керуванням IOS-XE 17.15 (QFP). Усунути ризик витоку транзитної AS між ISP-A та ISP-B, гарантувати симетричні зворотні маршрути через AWS Direct Connect, Azure ExpressRoute і резервні IPsec VTI, забезпечити плановий дренаж трафіку (`gshut`) та захистити периметр від BGP-перехоплень і спуфінгу TCP/179.',
      requirements: [
        'Dual-ISP вихідний/вхідний TE та суворі фільтри проти транзиту: налаштувати піринг крайових вузлів (`EDGE-1` до `ISP-A AS 64510`, `EDGE-2` до `ISP-B AS 64520`) через `/31` eBGP транзитні лінки та `iBGP` full mesh / Route Reflectors (`AS 65100`) з `next-hop-self`, `bgp deterministic-med` і явним `LOCAL_PREF` (`200` основний ISP-A проти `150` резервний ISP-B). Анонсувати ЛИШЕ власні агреговані префікси підприємства з якорем `Null0` (`198.51.100.0/24` EMEA, `203.0.113.0/24` AMER) через суворий вихідний `prefix-list` + `as-path access-list ^$` і вхідне тегування `no-export` за потреби, щоб підприємство ніколи не стало транзитом між ISP-A та ISP-B.',
        'Гібридні хмарні інтерконекти (AWS Direct Connect і Azure ExpressRoute + резервний IPsec): термінувати AWS Direct Connect Transit VIF (`AS 64512`) та Azure ExpressRoute Private Peering (`AS 12076`) на виділених сабінтерфейсах `C8500`/`C8300`. Узгодити `LOCAL_PREF` (`250` на DX/ER проти `120` на резервному Internet IPsec VTI) із симетричним вихідним AS-Path prepending (`2x–3x` на резервному IPsec) і регіональною сумаризацією з `Null0` (`<=100` префіксів на DX VIF, `<=200` сумаризованих маршрутів на ER peering), щоб уникнути асиметричних скидань на хмарних фаєрволах та розривів BGP через ліміти префіксів.',
        'Зміцнення control plane BGP і RPKI Route Origin Validation (ROV): увімкнути `GTSM` (`neighbor ... ttl-security hops 1`) і ланцюжки ключів `TCP-AO` на сесіях, де оператор явно підтвердив підтримку RFC 5082 / RFC 5925 (із переходом на стандартний `TTL=1` + MD5 + CoPP для TCP/179, якщо старі операторські вузли відхиляють GTSM/TCP-AO). Налаштувати `maximum-prefix <limit> 80 restart 5`, вхідні фільтри префіксів за базою IRR, відкидання bogon-мереж і два резервовані валідатори `RPKI-RTR` (`port 323`), які відхиляють префікси зі статусом `RPKI Invalid` та пропускають `Valid`/`Not-Found`.',
        'Субсекундна збіжність, BGP PIC Edge і Graceful Shutdown (`RFC 8326`): активувати `bfd` (`100ms x 3` на ExpressRoute/LAN, `300ms x 3` на підтримуваних лінках DX/ISP), `bgp recursion host`, `bgp additional-paths` та `BGP PIC Edge` на `EDGE-1/EDGE-2`, щоб відновлення резервного шляху у FIB при втраті сесії/BFD завершувалося за `~150–400 ms`. Стандартизувати виведення вузлів у обслуговування через спільноту `RFC 8326` `Graceful Shutdown` (`65535:0` / `graceful-shutdown`) на вихід і `local-preference 0` на вхід перед вимкненням каналу або шасі.',
        'Безпека межі та телеметрія: увімкнути `loose uRPF` (`ip verify unicast source reachable-via any`) разом із `BGP RTBH` (спільнота `Null0` тригера `65100:666`) — прямо заборонивши `strict uRPF` на багатодомових Dual-ISP межах — та передавати лічильники `BMP` + `gNMI` RIB/FIB/BFD через ізольований `VRF Mgmt-intf`.'
      ],
      constraints: [
        'Реалії DRAM та масштабування таблиць QFP: повна таблиця Інтернету DFZ (`~950k+` IPv4 + `200k+` IPv6 префіксів) дозволена ЛИШЕ на хабових маршрутизаторах `Catalyst 8500` / старших `C8300` із достатнім обсягом DRAM (`>=16–32 GB`); філіальні або молодші крайові вузли мають отримувати лише `Default + Customer/Cloud` (`<=25k` префіксів) через `Route Refresh` (`RFC 2918`) + `ORF`.',
        'Чесність щодо Graceful Restart проти фізичного обриву: ніколи не обіцяйте нульової втрати пакетів за допомогою BGP Graceful Restart (`RFC 4724`). GR зберігає пересилання ЛИШЕ під час перезапуску SSO/демона control plane при живій data plane; фізичні обриви оптики або тихі blackhole на NTU оператора покладаються на `BFD` + `BGP PIC Edge` і все одно мають коротку (`~100–400 ms`) втрату пакетів у дорозі під час перемикання FIB.',
        'Передумови операторів і хмарних лімітів: одностороннє ввімкнення `ttl-security hops 1` або `TCP-AO` без підтвердження провайдера миттєво обриває eBGP, а перевищення `100` анонсованих префіксів на AWS DX Private/Transit VIF одразу скидає хмарну BGP-сесію.'
      ],
      deliverables: [
        'HLD багаторегіонального гібридного WAN для меж `EMEA` і `AMER` Dual-ISP, `AWS Direct Connect`, `Azure ExpressRoute`, резервних IPsec VTI та гарантій відсутності транзиту.',
        'Специфікація політик, спільнот і префікс-листів BGP (агрегати `AS 65100`, `LOCAL_PREF`, детерміновані правила `MED`, `gshut 65535:0`, `RTBH 65100:666`, RPKI ROV та ліміти хмарних VIF).',
        'Базовий профіль безпеки й масштабування платформи (розрахунок DRAM `C8500/C8300 QFP`, матриця перевірки `GTSM`/`TCP-AO` з операторами, `loose uRPF`, `CoPP` і телеметрія `BMP`/`gNMI`).',
        'Runbook планового дренажу (`gshut`) і приймальних випробувань доменів відмов із перевіркою тихого blackhole NTU оператора, переходу AWS DX -> IPsec, відхилення RPKI Invalid і відкату за `<30 хв`.'
      ],
      gradingRubric: [
        {
          criterion: 'Інженерія трафіку Dual-ISP і гібридної хмари',
          weight: '30%',
          expectation: 'Закріплює агрегати з `Null0`, суворі фільтри нульового транзиту `^$` + prefix-list, симетричний `LOCAL_PREF`/`AS-Path` prepend між DX/ER і резервним IPsec та дотримання лімітів хмарних VIF.'
        },
        {
          criterion: 'Детермінізм BGP Best-Path і плановий дренаж',
          weight: '25%',
          expectation: 'Налаштовує `bgp deterministic-med`, `next-hop-self`, `BGP PIC Edge`, релевантні таймери `BFD` і передрегламентний `RFC 8326` `graceful-shutdown` без хибних обіцянок безвтратного GR при обриві лінка.'
        },
        {
          criterion: 'Захист control plane, RPKI та коректність uRPF',
          weight: '25%',
          expectation: 'Використовує `loose uRPF` (явно відхиляючи `strict uRPF` на багатодомових WAN-межах), подвійні валідатори `RPKI-RTR` з дропом `Invalid`, `maximum-prefix` і узгоджені з операторами `GTSM`/`TCP-AO`.'
        },
        {
          criterion: 'Розмір платформи, передумови та імітована валідація',
          weight: '20%',
          expectation: 'Коректно розмежовує DFZ і Default+Customer за DRAM `C8500`/`C8300`, містить передпускові гейти, відкат за `<30 хв` та відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Кожен регіон розгортає пару `Catalyst 8500-12X` (`EDGE-1` -> `ISP-A AS 64510` та `AWS DX AS 64512`; `EDGE-2` -> `ISP-B AS 64520` та `Azure ER AS 12076`) під керуванням `IOS-XE 17.15` (`QFP`), обʼєднаних через `iBGP` (`AS 65100`) поверх `Loopback0` (`OSPF Area 0` андерлей) з `next-hop-self`, `bgp deterministic-med` і `BGP PIC Edge`. Політики TE спрямовують інтернет-трафік на `ISP-A` (`LOCAL_PREF 200`, не-препенджені агрегати `/24`), а хмарний трафік — на `DX`/`ER` (`LOCAL_PREF 250`) перед резервним Internet IPsec (`LOCAL_PREF 120`, `3x` AS-Path prepend). Подвійні валідатори `RPKI-RTR` блокують перехоплені походження `Invalid`, `loose uRPF` + `RTBH (65100:666)` відсіюють спуфінг без асиметричних втрат, а `RFC 8326` `graceful-shutdown` (`65535:0`) плавно дренує трафік перед роботами.',
        addressingMatrix: [
          'Автономні системи та власні агрегати: AS підприємства 65100 | EMEA 198.51.100.0/24 (якір Null0) | AMER 203.0.113.0/24 (якір Null0) | Внутрішні регіональні сумарі 10.10.0.0/16 та 10.20.0.0/16',
          'Транзитні лінки eBGP до ISP і хмар (/31): EMEA EDGE-1 <-> ISP-A (AS 64510) 192.0.2.0/31 | EDGE-2 <-> ISP-B (AS 64520) 192.0.2.2/31 | AWS DX Transit VIF (AS 64512) 169.254.10.0/30 | Azure ER Primary/Sec (AS 12076) 169.254.20.0/30 і .4/30',
          'Резервні IPsec VTI та Loopback: EDGE-1 Tunnel10 100.64.10.0/31 | EDGE-2 Tunnel20 100.64.10.2/31 | EDGE-1 Lo0 10.250.0.11/32 | EDGE-2 Lo0 10.250.0.12/32',
          'BGP TE і спільноти: ISP-A LP 200 / ISP-B LP 150 | DX & ER LP 250 / Backup IPsec LP 120 + 3x Prepend | 65535:0 Graceful Shutdown | 65100:666 RTBH Null0 | Колектори RPKI-RTR 10.254.0.31-32:323',
          'Управління та телеметрія (VRF Mgmt-intf): 10.254.0.0/24 (BMP Collector .40, gNMI Collector .41, TACACS+ .20)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ HYBRID DUAL-ISP + CLOUD BGP ===\n' +
          '  [ISP-A AS 64510]          [ISP-B AS 64520]         [AWS DX AS 64512]    [Azure ER AS 12076]\n' +
          '   | eBGP /31 (LP 200)       | eBGP /31 (LP 150)      | Transit VIF (LP 250) | Priv Peer (LP 250)\n' +
          '  +-------------------+     +-------------------+     +--------------------+-------------------+\n' +
          '  | EDGE-1 (C8500)    |=====| EDGE-2 (C8500)    |     | Backup IPsec VTI (LP 120, 3x Prepend)      |\n' +
          '  | Lo0 10.250.0.11   |iBGP | Lo0 10.250.0.12   |-----+--------------------------------------------+\n' +
          '  +---------+---------+     +---------+---------+\n' +
          '            |   OSPF Area 0 + BFD     |\n' +
          '            +------------+------------+\n' +
          '                         | [Core C9500 SVL + RPKI-RTR .31/.32]\n\n' +
          '=== ЧЕКЛІСТ ПРИЙМАЛЬНИХ ТЕСТІВ І ДОМЕНІВ ВІДМОВ (SIMULATED EVIDENCE) ===\n' +
          '1. Перевірка нульового транзиту й агрегатів: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes` на `EDGE-1` показує ЛИШЕ `198.51.100.0/24` із origin `IGP` (`AS_PATH: 65100`) і нуль маршрутів `ISP-B`.\n' +
          '2. Тест тихого blackhole NTU оператора: блокування keepalive BGP з боку провайдера при фізично піднятому оптичному порту (`up/up`) переводить `BFD (300ms x 3)` у стан down за `~900 ms`; `BGP PIC Edge` перемикає CEF FIB на `EDGE-2` за `<250 ms` (`show ip cef 0.0.0.0/0 internal` підтверджує активний шлях ремонту).\n' +
          '3. Перемикання AWS Direct Connect -> IPsec: адміністративне вимкнення DX VIF симетрично переносить хмарний трафік `10.100.0.0/16` на `Tunnel20` (`LP 120`) за `<1.5 s` (`0` дропів statefull фаєрвола в хмарі); відновлення DX VIF чисто повертає `LP 250` без флапів.\n' +
          '4. RPKI ROV та плановий дренаж (`gshut`): інʼєкція тестового префікса `/24` з помилковим ROA дає `Validation State: invalid` у `show bgp ipv4 unicast` і не потрапляє до RIB/FIB; активація `route-map GSHUT_OUT` додає `65535:0 (gshut)` і `local-preference 0`, відводячи трафік з `ISP-A` на `ISP-B` до вимкнення інтерфейсу (відкат `<30 хв` через `configure replace flash:pre-wan.cfg force`).'
      }
    },
    'arch-rt-ospf-isis-l3-core-redesign': {
      title: 'Редизайн L3-ядра для 50 кампусів і заводів: Multi-Area OSPF проти плаского IS-IS Level 2, Stub/NSSA та <300ms конвергенція LFA/TI-LFA',
      roleFocus: 'Principal Enterprise IGP & Core Routing Architect · Catalyst 9500/9600 та Catalyst 8300',
      businessDrivers:
        'Усунути хронічні шторми SPF, понад 4 500 несумаризованих зовнішніх/підключених LSA, перекіс ECMP через стандартну базову смугу OSPF `100 Mbps` і 3–10-секундні простої під час обриву оптики на 50 глобальних кампусах і заводах. Підготувати Architecture Decision Record із порівнянням дисциплінованого ядра Multi-Area OSPF та плаского андерлея IS-IS Level 2 із цільовою конвергенцією `<300 ms` (`<50 ms` LFA/TI-LFA де дозволяє топологія) за суворого дотримання апаратних і ліцензійних меж Catalyst 9200/9300/9500.',
      requirements: [
        'Варіант A — Проєкт Multi-Area OSPFv2/v3 Core: розділити 50 майданчиків на резервоване ядро `Area 0` (ядра `C9500/C9600` + WAN-хаби `C8300`) з єдиним `auto-cost reference-bandwidth 1000000` (`1 Tbps`) на КОЖНОМУ маршрутизаторі. Перевести типові офіси в `Totally Stubby` (`area X stub no-summary`), а виробничі/OT майданчики з локальною редистрибуцією зовнішніх маршрутів — у `Totally NSSA` (`area Y nssa no-summary` з детермінованим `router-id` та `translate type7 always` на основному ABR). Закріпити сумаризацію ABR `area X range` прямим внутрішньозональним лінком ABR-to-ABR для запобігання розщепленню зони й увімкнути `prefix-suppression` на транзитних лінках (за винятком loopback та інтерфейсів із ненульовою `Forwarding Address`).',
        'Варіант B — Альтернатива плаского андерлея IS-IS Level 2: розробити порівняльний однозональний дизайн `IS-IS` (`net 49.0001.<sysid>.00`, `is-type level-2-only`, `metric-style wide`, `network point-to-point` на Ethernet-лінках для вимкнення `DIS`/`CSNP`, `BFD`, `fast-reroute per-prefix` та `RFC 5120` Multi-Topology IPv4/IPv6). Порівняти операційну простоту (сусідство CLNS незалежне від IP, нативні TLV для SR-MPLS/TI-LFA) зі звичністю OSPF.',
        'Дотримання меж обладнання й ліцензій (`C9200`/`C9300` проти `C9500`/`C8300`): чітко зафіксувати межі Catalyst — `C9200` та `C9300 Network Essentials` підтримують ЛИШЕ однозональний/stub OSPF routed access і НЕ підтримують IS-IS, мультиврфний OSPF або TI-LFA/MPLS. Обмежити ядра з IS-IS Level 2 чи складним NSSA/FRR виключно на `C9500/C9600`/`C9300` (`Network Advantage`) та `Catalyst 8300/8500`.',
        'Конвергенція `<300 ms` та інженерія IP-FRR (`LFA` / `TI-LFA`): стандартизувати `BFD` (`50–100 ms x 3` із `carrier-delay down msec 0` / `up 2000`), `timers throttle spf 50 200 5000`, `timers throttle lsa all 50 200 5000`, `timers lsa arrival 100`, `Incremental SPF` (`ispf`) і `fast-reroute per-prefix`. Окремо аудіювати кільцеві/квадратні топології, адже стандартний IP-LFA дає `0%` покриття в симетричних квадратних кільцях без `Remote-LFA` або Segment Routing `TI-LFA`.',
        'Захист LSDB від перевантаження та безболісний дренаж: налаштувати `max-lsa 12000 75 warning-only` + `redistribute maximum-prefix`, `max-metric router-lsa on-startup wait-for-bgp` (або IS-IS `set-overload-bit on-startup wait-for-bgp`) проти blackhole транзиту при холодному старті, а також превентивне підняття вартості (`ip ospf cost 65535` / `isis metric 16777214`) перед роботами на волокні.'
      ],
      constraints: [
        'Єдність `reference-bandwidth` і широких метрик: залишення бодай одного комутатора ядра/дистрибуції на стандартних `100 Mbps` OSPF або `narrow`-метриках IS-IS (`max 63`) зрівнює вартості `10G`/`25G`/`100G` до `1`, ламаючи ECMP і математику нерівності LFA.',
        'Чесні показники LFA та `<300 ms`: миттєве перемикання `<50 ms` IP-FRR працює ЛИШЕ для префіксів, де `show ip ospf fast-reroute` / `show isis fast-reroute` підтверджує наявність заздалегідь обчисленого backup next-hop у CEF; решта префіксів сходяться через `BFD + iSPF` (`~200–350 ms`).',
        'Узгодженість прапорців Stub/NSSA: кожен маршрутизатор усередині зони stub/NSSA МАЄ мати ідентичний тип (`no-summary` ставиться ЛИШЕ на ABR), інакше сусідство застрягне в `INIT`/`DOWN` через невідповідність бітів E/N у Hello.'
      ],
      deliverables: [
        'Architecture Decision Record (ADR), що порівнює Multi-Area OSPF (Area 0 + Totally Stubby / NSSA) проти плаского IS-IS Level 2 для 50 обʼєктів з урахуванням ліцензування (`Essentials` vs `Advantage`) і готовності до SR/TI-LFA.',
        'Топологія зон/рівнів, план сумаризації ABR (`area range` + внутрішньозональний лінк), схема транслятора NSSA Type-7/5 і матриця CLNS `NET` адресації.',
        'Єдиний профіль конвергенції (`1 Tbps` reference bandwidth / `wide`-метрики, `BFD`, `iSPF`, аудит покриття `LFA/TI-LFA`, захист запуску `max-metric` / `overload-bit`).',
        'Runbook превентивного дренажу та приймальних тестів (`# (Simulated evidence)` для відмови лінка ABR, переключення транслятора NSSA, прогалини LFA в квадратному кільці проти TI-LFA та відкату за `<30 хв`).'
      ],
      gradingRubric: [
        {
          criterion: 'ADR Multi-Area OSPF проти плаского IS-IS та межі платформ',
          weight: '30%',
          expectation: 'Точно протиставляє OSPF `Area 0`/Stub/NSSA та IS-IS L2 `metric-style wide`/`network point-to-point`, дотримуючись обмежень `C9200`/`C9300 Essentials` проти підтримки IS-IS/FRR на `Advantage`/`C8300`.'
        },
        {
          criterion: 'Сумаризація зон, NSSA та стабільність LSDB',
          weight: '25%',
          expectation: 'Вимагає прямий внутрішньозональний лінк ABR-to-ABR під `area range`, `nssa no-summary` + детермінований `router-id`, винятки `prefix-suppression` для FA/loopback і запобіжники `max-lsa`/`overload-bit`.'
        },
        {
          criterion: 'Математика конвергенції та чесність щодо LFA/TI-LFA',
          weight: '25%',
          expectation: 'Стандартизує `reference-bandwidth 1000000` (`1 Tbps`), узгоджує `lsa arrival <= 0.5 * hold`, поєднує `BFD` + `carrier-delay` і виявляє `0%` покриття стандартного LFA у квадратних кільцях.'
        },
        {
          criterion: 'Дисципліна cutover та імітовані докази',
          weight: '20%',
          expectation: 'Забезпечує поетапну міграцію зон без падінь Hello E/N-bit, плановий cost-out дренаж, відкат `<30 хв` та відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Варіант A (Multi-Area OSPF — оптимально, коли стеки доступу `C9300 Network Essentials` беруть участь у routed access): ядро `Area 0` на `C9500-48Y4C`/`C9600` і WAN-хабах `C8300` (`reference-bandwidth 1000000`), корпоративні офіси в `Totally Stubby` (`area X stub no-summary`), заводи з OT-редистрибуцією в `Totally NSSA` (`area Y nssa no-summary`, `translate type7 always` на `ABR-1`), сумаризація `area X range` із прямим лінком `ABR-1 <-> ABR-2` і `BFD (50ms x 3)` + `iSPF` + `fast-reroute per-prefix`. Варіант B (плаский IS-IS Level 2 — оптимально при ліцензіях `Network Advantage`/`C8300` і планах на `SR-MPLS` + `TI-LFA`): єдиний рівень `is-type level-2-only`, `metric-style wide`, `network point-to-point` (без `DIS`), `RFC 5120` Multi-Topology і `segment-routing mpls` `TI-LFA` зі 100% резервуванням навіть у квадратних кільцях.',
        addressingMatrix: [
          'Масштаб IGP: 50 обʼєктів | 4 500+ застарілих префіксів стиснуто до 50 регіональних сумарів /16 + Loopback | OSPF Ref-BW 1000000 (1 Tbps) | IS-IS metric-style wide',
          'Карта зон OSPF: Area 0 Ядро й WAN | Areas 10-39 Totally Stubby (Офіси) | Areas 40-59 Totally NSSA (Заводи з локальною OT-редистрибуцією)',
          'Схема NET для варіанта IS-IS: Area 49.0001 | System-ID з Lo0 (наприклад, 10.250.0.11 -> 49.0001.0102.5000.0011.00) | is-type level-2-only | network point-to-point',
          'Таймери конвергенції: BFD 50ms x 3 (Ядро) / 100ms x 3 (WAN) | carrier-delay down msec 0 / up 2000 | SPF throttle 50/200/5000ms | LSA throttle 50/200/5000ms / arrival 100ms',
          'Запобіжники стабільності: max-lsa 12000 75 warning-only | max-metric router-lsa on-startup wait-for-bgp | Дренаж cost 65535 (OSPF) / 16777214 (IS-IS)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ MULTI-AREA OSPF vs FLAT IS-IS L2 ===\n' +
          '      [C8300 WAN-HUB-1]=======Area 0 / IS-IS L2=======[C8300 WAN-HUB-2]\n' +
          '         |       \\                                     /       |\n' +
          '         |        \\ (SR-MPLS TI-LFA / IP-FRR LFA)     /        |\n' +
          '   [C9500 ABR-1]---(Intra-Area Direct Link)---[C9500 ABR-2]\n' +
          '         |                                             |\n' +
          '   +-----+---------------------------------------------+-----+\n' +
          '   | Area 10 Totally Stubby (Corp) / Area 40 Totally NSSA (OT)|\n' +
          '   | Summary: area 10 range 10.10.0.0/16 | Type-3 Def Only   |\n' +
          '   +---------------------------------------------------------+\n\n' +
          '=== ЧЕКЛІСТ ПРИЙМАЛЬНИХ ТЕСТІВ І ДОМЕНІВ ВІДМОВ (SIMULATED EVIDENCE) ===\n' +
          '1. Стиснення LSDB і перевірка Stub: `show ip ospf database` у `Area 10` містить ЛИШЕ `Type-1/2` LSA і `1x` `Type-3` default `0.0.0.0/0` (`0` зовнішніх Type-4/5); `show isis topology` у Варіанті B показує рівномірні широкі метрики `Level-2` (`10` для `100G`, `40` для `25G`, `100` для `10G`).\n' +
          '2. Відмова транслятора NSSA та цілісність сумарізації ABR: вимкнення аплайнка `ABR-1` в `Area 0` зберігає звʼязність `10.10.0.0/16` через внутрішньозональний лінк `ABR-1 <-> ABR-2` без blackhole; `ABR-2` (вищий RID) перебирає трансляцію `Type-7/5` за `<300 ms`.\n' +
          '3. Порівняння LFA у кільці та TI-LFA: `show ip ospf fast-reroute` показує `0%` покриття на тестовому 4-вузловому квадратному кільці (не виконується умова LFA), тоді як `segment-routing mpls` + `fast-reroute ti-lfa` у Варіанті B (`C8300/C9500 Advantage`) досягає `100%` резервування (`<50 ms` перемикання в CEF).\n' +
          '4. Захист запуску й плановий дренаж: при перезавантаженні `WAN-HUB-1` анонсує `max-metric` (`65535`) / `overload-bit` до збіжності BGP (`wait-for-bgp`); підняття вартості лінка до `65535` плавно знімає трафік перед обслуговуванням волокна (відкат `<30 хв` через `configure replace flash:pre-igp.cfg force`).'
      }
    },
    'arch-rt-vrf-mpls-sdwan-migration': {
      title: 'Безперебійний перехід сегментації MPLS L3VPN та VRF-Lite на Catalyst SD-WAN (Стик cEdge OMP <-> BGP/OSPF і запобігання петлям за тегами)',
      roleFocus: 'Principal WAN Migration & Segmentation Architect · Catalyst 8300 cEdge, ASR1K PE та Catalyst 9500 Core',
      businessDrivers:
        'Перенести 30-майданчикову мережу з жорсткою сегментацією VRF (`VRF CORP`, `VRF OT_PROD`, `VRF GUEST`, `VRF MGMT`) зі старого подвійного MPLS L3VPN (`MP-BGP VPNv4`, `RD/RT`, PE-CE OSPF/BGP) на двотранспортний Catalyst SD-WAN (`C8300` `cEdge` IOS-XE 17.15 у режимі Controller Mode поверх `MPLS` + `DIA Biz-Internet`) без порушення ізоляції VRF, виникнення петель маршрутизації при подвійній редистрибуції `OMP <-> BGP/OSPF` та зворотних шляхів через legacy MPLS PE-CE під час поетапної міграції.',
      requirements: [
        'Наскрізна сегментація VRF та Service VPN: перенести MPLS VRF 1:1 у сервісні VPN Catalyst SD-WAN (`VPN 10 CORP`, `VPN 20 OT_PROD`, `VPN 30 GUEST`, `VPN 40 MGMT`) через південні `VRF-Lite` 802.1Q сабінтерфейси до ядер `C9500`. Примусово спрямовувати будь-який обмін `CORP <-> OT_PROD` через хабовий NGFW (`Service Insertion`) і обмежити контрольований leak спільних сервісів (AD/DNS/NTP) суворими політиками `Route-Target` на хабі.',
        'Хаб-шлюзи MPLS-SDWAN та запобігання петлям `OMP <-> BGP/OSPF`: розгорнути резервовані регіональні шлюзи **MPLS-SDWAN Hub cEdges** (`2x C8500/C8300`), що зʼєднують `OMP` (`AD 251`) зі старим `MPLS PE` (`eBGP AD 20` / `OSPF AD 110`) на період співіснування. Повністю виключити петлі двосторонньої редистрибуції (`OMP <-> OSPF` / `EIGRP EX 170 <-> OSPF 110`) шляхом жорсткого маркування **тегами маршрутів (`tag 65110` / `OMP tag` / BGP `SoO`)** на кожній межі редистрибуції з обовʼязковою фільтрацією власних тегів на вході обох хаб-cEdge.',
        'Запобігання backdoor OSPF, пасткам Sham-Link і `Down-Bit`: на обʼєктах із тимчасовим одночасним підключенням до MPLS PE і нового SD-WAN cEdge узгодити `OSPF Domain-ID` або керувати пріоритетом через `LOCAL_PREF` / метрику (`down-bit` / `domain-tag`), щоб OSPF не обрав вузький старий MPLS-канал як intra-area пріоритет і не закільцював зовнішні `E2` (`AD 110`) назад у `OMP` (`AD 251`).',
        'Хвильова стратегія співіснування та детермінований відкат: виконувати міграцію в 4 зворотні хвилі (`Wave 0 Хаб-шлюзи + тест тегових фільтрів` -> `Wave 1 Пілотні одноканальні філії` -> `Wave 2 Подвійні кампусні хаби з аудитом симетрії` -> `Wave 3 Демонтаж старих MPLS PE-CE`). Перемикати трафік за префіксами через довші маски `/25` або зміну `LOCAL_PREF`/`AS-Path` із відкатом `<15 хв` назад на PE-CE.',
        'Тюнінг BFD за кольорами TLOC, AAR і гігієна MSS: розділити таймери BFD за типом транспорту (`mpls` `1000ms x 3` проти `biz-internet` `1000ms x 5` проти хибних флапів на нестабільному broadband), налаштувати SLA для `AAR` (`<150 ms` затримки, `<1%` втрат, `<30 ms` джитеру) і зафіксувати `ip tcp adjust-mss 1360` на IPsec TLOC (`MTU 1400–1420`) проти фрагментації.'
      ],
      constraints: [
        'Режим Controller Mode на cEdge та межі апаратури: `Catalyst 8300/8500` мають працювати в IOS-XE 17.15 **Controller Mode (`cEdge`)**; комутатори `Catalyst 9300/9500` НЕ термінують OMP IPsec TLOC нативно та працюють виключно як `VRF-Lite`/L3-сусіди нижче cEdge.',
        'Пастка AD (`OMP 251` проти `OSPF 110` / `EIGRP 170`): оскільки адміністративна відстань `OMP` (`251`) гірша за `OSPF (110)`, `EIGRP (90/170)` та `eBGP (20)`, БУДЬ-ЯКИЙ немаркований маршрут, переданий з `Hub-cEdge1` у кампусний OSPF, одразу переможе `OMP` на `Hub-cEdge2` і повернеться петлею у SD-WAN без блокування за тегом/SoO.',
        'Чесність щодо втрат при перемиканні: навіть за паралельного підключення перенесення живих TCP-сесій із чистого `1500B` MPLS PE-CE на `1400B` IPsec оверлей або крізь stateful фаєрволи викликає коротку (`~100–300 ms` BFD/OMP до `1–3 s` stateful TCP) реконвергенцію — критичні ERP-вікна плануються в погоджених регламентних слотах.'
      ],
      deliverables: [
        'HLD сегментації та співіснування MPLS-to-SDWAN з мапінгом `RD/RT` VRF у `Service VPN`, архітектурою хаб-шлюзів і вставкою NGFW.',
        'Специфікація редистрибуції та захисту від петель (`OMP AD 251` проти `OSPF 110` та `eBGP 20`, детерміновані route tags, `SoO` і правила `Domain-ID`).',
        'Runbook хвильової міграції `Wave 0–3` із передпольотними перевірками, профілями `AAR`/`BFD`/`MSS 1360` та відкатом за `<15 хв`.',
        'Чекліст приймальних тестів і моделювання петель (`# (Simulated evidence)` для блокування тегів між двома хабами, перевірки зворотної симетрії, перемикання при brownout MPLS і виводу PE-CE).'
      ],
      gradingRubric: [
        {
          criterion: 'Точність ізоляції VRF-Lite та Service VPN',
          weight: '25%',
          expectation: 'Зберігає чітку відповідність VRF-to-VPN 1:1 (`CORP`, `OT_PROD`, `GUEST`, `MGMT`), забороняє неінспектований обмін `CORP <-> OT_PROD` і перевіряє мапінг `RD/RT` на хаб-шлюзах.'
        },
        {
          criterion: 'Захист від петель OMP <-> BGP/OSPF за тегами',
          weight: '30%',
          expectation: 'Явно вирішує конфлікт `OMP AD 251` проти `OSPF 110`/`eBGP 20`/`EIGRP EX 170` на дубльованих cEdge-хабах за допомогою route tags, `SoO` та гігієни `Domain-ID`/`down-bit`.'
        },
        {
          criterion: 'Послідовність хвиль співіснування та гігієна MSS/BFD',
          weight: '25%',
          expectation: 'Вибудовує хвилі `Wave 0–3` без асиметричних дропів stateful-фаєрвола, тюнує `BFD` за кольорами + `AAR`, задає `TCP MSS 1360` і чесно описує реконвергенцію.'
        },
        {
          criterion: 'Безпека відкату та імітована валідація',
          weight: '20%',
          expectation: 'Передбачає повернення префіксів на MPLS PE-CE за `<15 хв`, чіткі Stop Criteria та відтворювані тести `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Зберегти старий `MPLS L3VPN` (`VPNv4`, `PE-CE BGP/OSPF`) і новий `Catalyst SD-WAN` (`C8300` `cEdge` IOS-XE 17.15) паралельно через регіональні шлюзи `2x C8500`, що звʼязують `VPN 10/20/30/40` з `MPLS PE`. На кожному експорті `OMP -> OSPF/BGP` ставиться `tag 65110` + `BGP SoO 65100:10`, а на зворотному імпорті `OSPF/BGP -> OMP` цей тег/SoO відхиляється на ОБОХ хаб-шлюзах, унеможливлюючи петлю в `OMP` попри `OSPF AD 110 < OMP AD 251`. Обʼєкти переводяться хвилями через зсув `LOCAL_PREF`/метрик (`1–3 s` перехід TCP-потоків) із `TCP MSS 1360` та `AAR` до демонтажу PE-CE.',
        addressingMatrix: [
          'Відповідність VRF та SD-WAN VPN: VRF CORP -> VPN 10 (RT 65100:10) | VRF OT_PROD -> VPN 20 (RT 65100:20) | VRF GUEST -> VPN 30 (RT 65100:30) | VRF MGMT -> VPN 40 (RT 65100:40)',
          'Транспортні TLOC оверлея: MPLS Color (Private, BFD 1000ms x 3) | Biz-Internet Color (Public, BFD 1000ms x 5) | System-IP 10.250.10.1-30/32 | Site-ID 100..3000',
          'Теги захисту від петель та AD: OMP AD 251 | eBGP AD 20 | OSPF AD 110 | EIGRP Int/Ext AD 90/170 | Hub-1/2 Deny Tag 65110 (Site Tag 65120) + BGP SoO 65100:<SiteID>',
          'MTU оверлея та SLA AAR: Фізичний MTU 1500 -> IPsec TLOC MTU 1420 + ip tcp adjust-mss 1360 | Поріг AAR Voice/ERP: Втрати <1%, Затримка <150ms, Джитер <30ms',
          'Піринг Hub-шлюзу (VRF CORP): Hub-cEdge1 <-> MPLS-PE1 10.251.1.0/31 (AS 65100 <-> AS 64500) | Hub-cEdge1 <-> Core C9500 10.251.10.0/31 (VLAN 1010 VRF-Lite)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ СПІВІСНУВАННЯ MPLS L3VPN <-> CATALYST SD-WAN ===\n' +
          '   [Legacy MPLS Core (MP-BGP VPNv4)]           [Catalyst SD-WAN Overlay (OMP + IPsec)]\n' +
          '         | PE-1                 | PE-2                | TLOC: mpls + biz-internet\n' +
          '   +-----+------+        +------+-----+         +-----+-------+        +-------------+\n' +
          '   | Hub-cEdge1 |========| Hub-cEdge2 |         | Branch-cEdge|        | Campus-cEdge|\n' +
          '   | Tag 65110  |  OMP   | Tag 65110  |         | VPN 10/20/40|        | VRF-Lite    |\n' +
          '   +-----+------+        +------+-----+         +-------------+        +------+------+\n' +
          '         |  VRF-Lite 802.1Q     |                                             |\n' +
          '         +----------+-----------+                                      [C9500 Core SVL]\n' +
          '                    | [NGFW Service Insertion: CORP <-> OT_PROD]\n\n' +
          '=== ЧЕКЛІСТ ПРИЙМАЛЬНИХ ТЕСТІВ І ЗАПОБІГАННЯ ПЕТЛЯМ (SIMULATED EVIDENCE) ===\n' +
          '1. Захист від двосторонньої петлі: на `Hub-cEdge2` команда `show ip route vrf 10 10.42.0.0` підтверджує вивчення через `OMP (AD 251)` замість `OSPF E2 (AD 110)`; лічильник `show route-map DENY_OMP_TAG_65110` зростає, блокуючи повернення маршрутів `OMP -> OSPF` назад у `OMP`.\n' +
          '2. Ізоляція VRF і контрольовані спільні сервіси: `ping vrf 20 10.10.50.10` (`OT_PROD` -> робоча станція `CORP`) блокується (`VRF` ізоляція збережена), а `OT_PROD` -> `10.254.20.10` (`NTP/AD` VIP через Hub NGFW) проходить із фіксацією у журналі інспекції фаєрвола.\n' +
          '3. Brownout AAR і тест MSS: інʼєкція `2%` втрати пакетів на `mpls` TLOC переводить трафік через `BFD/AAR` на `biz-internet` за `~3–5 s`; `ping vrf 10 10.42.10.5 size 1380 df-bit` проходить чисто, а `TCP MSS 1360` виключає зависання TLS/ERP.\n' +
          '4. Поетапний cutover та швидкий відкат: підвищення `LOCAL_PREF` для `Branch-12` з `MPLS PE` (`150`) на `SD-WAN Hub` (`250`) плавно переносить потік; відкат шаблону в Manager або повернення `LOCAL_PREF` відновлює роботу через legacy MPLS PE-CE за `<5 хв`.'
      }
    },
    'arch-rt-multicast-ot-video-fabric': {
      title: 'Промислова телеметрія OT SCADA, фізична безпека та корпоративне Live Video у Multicast (IGMPv3, SSM 232/8, Anycast-RP MSDP, PIM RPF і 2P6Q3T QoS)',
      roleFocus: 'Principal Multicast & Industrial QoS Network Architect · Catalyst 9500/9300 та Catalyst 8300',
      businessDrivers:
        'Обʼєднати три критичні потоки реального часу в кампусі та на цілодобовому виробництві (24/7): (1) телеметрію OT SCADA / EtherNet/IP multicast для `100 Mbps` контролерів PLC, вразливих до L2-затоплення, (2) високобітрейтні IP-камери фізичної безпеки та (3) загальнокорпоративні трансляції Live Video крізь `2x C9500-48Y4C` SVL ядра, `C9300` доступу і `C8300` WAN-хаби — без перевантаження CPU, єдиної точки відмови RP або тихих втрат на полісері WAN.',
      requirements: [
        'SSM (`232.0.0.0/8`) для сучасного відео проти Anycast-RP + MSDP для старого ASM (`239.0.0.0/8`): запровадити **Source-Specific Multicast (`IGMPv3` + `ip pim ssm default`)** для всіх сучасних IP-камер і відеотрансляцій, щоб отримувачі будували дерево `(S,G)` напряму без RP та MSDP. Для legacy OT SCADA, обмеженого `IGMPv2` ASM (`239.10.0.0/16`), розгорнути **Anycast-RP (`Lo100 10.250.250.1/32`)** на парі регіональних ядер `C9500`/`C8300`, зʼєднаних через **MSDP** (або RFC 4610 PIM Anycast-RP) із `ip pim register-source Loopback0` і жорсткими ACL `accept-register`.',
        'Детермінований IGMPv3 Snooping, розміщення Querier і захист PLC: увімкнути `ip igmp snooping` та призначити детермінований `ip igmp snooping querier` на SVI ядра/дистрибуції (заборонивши випадкові вибори за найменшим IP на шафах доступу). Заборонити `no ip igmp snooping` (що заливає `100M` PLC потоками відео і валить їхні стеки), заборонити CPU-перенаправлений `ip igmp join-group` на високошвидкісних SVI (для перевірки OIF у залізі застосовувати лише `ip igmp static-group`) і дозволяти `fast-leave` ТІЛЬКИ на однохостових портах.',
        'Узгодження RPF, Multicast ECMP, DR і межові ACL: вирівняти метрики юнікаст-IGP (`OSPF`/`IS-IS`) симетрично до фізичних шляхів мультикасту для безвідмовної перевірки `RPF` (`show ip rpf`), увімкнути `ip multicast multipath` на `C9500`/`C8300` ECMP-ядрах, закріпити `ip pim dr-priority 200` на активному FHR/ядрі та встановити `ip multicast boundary <acl> filter-autorp` на всіх WAN і OT межах проти витоку `224.0.1.39/40`, `224.0.0.0/24` та `239.0.0.0/8`.',
        'Правила адресації Multicast (MAC Aliasing) і TTL: суворо заборонити в IPAM групи, що збігаються з `*.0.0.x` або `*.128.0.x` (`239.0.0.x`, `239.128.0.x`, `232.0.0.x`), бо відображення `32:1` у MAC-адреси IEEE накладає їх на службовий діапазон `0100.5e00.00xx` та вимикає апаратне фільтрування IGMP snooping. Вимагати `TTL >= 16` на джерелах/енкодерах (`TTL=1` губиться на першому маршрутизованому SVI!).',
        'Наскрізний QoS (`2P6Q3T` UADP проти `C8300` `HQoS` шейпінгу): приймати `DSCP/CoS` (`trust`) ЛИШЕ від автентифікованих телефонів/точок доступу Cisco (`table-map` на `C9300/C9500`), перемарковуючи ПК/камери/SCADA на вході (`EF 46` Голос `Priority 1 <=15%`, `AF41 34` Інтерактивне відео `Priority 2`, `AF31 26` Управління OT SCADA, `AF21 18` Камери/Відео). Тюнувати `qos queue-softmax-multiplier` у `2P6Q3T` на `C9300/C9500` для мікровсплесків `25G->1G` і налаштувати батьківський `shape average` у `C8300 QFP HQoS` на рівні `93–95%` від `CIR` провайдера.'
      ],
      constraints: [
        'Апаратні межі UADP проти QFP: категорично не можна ставити `Catalyst 9200` (`~6 MB` буферів UADP Mini) перед субрейтовим полісером провайдера в очікуванні HQoS шейпінгу — формування субрейтового WAN-трафіку належить виключно `C8300`/`ASR1K` (`QFP`). Зменшення `shape average` на `5–7%` від `CIR` обовʼязкове для компенсації заголовків Ethernet FCS/QinQ/IPsec.',
        'Вразливість буферів і CPU промислових PLC: вимкнення IGMP snooping або вибір адрес `239.0.0.x` (MAC aliasing) миттєво затоплює `100 Mbps` порти PLC багатомегабітним відеопотоком, викликаючи аварійні перезапуски EtherNet/IP watchdog.',
        'Ризик перевантаження CPU через `join-group`: залишена на SVI команда `ip igmp join-group` при потоках `>10 Mbps` переводить реплікацію на CPU (`CoPP` вичерпання); тестуйте виключно через апаратний `ip igmp static-group`.'
      ],
      deliverables: [
        'HLD корпоративного та виробничого Multicast із розділенням `SSM (232/8)` для відео та `Anycast-RP MSDP ASM (239/8)` для OT SCADA і таблицею безпечних адрес без MAC aliasing.',
        'Специфікація IGMPv3 Snooping, Querier, PIM DR/RPF, `ip multicast multipath` і межових фільтрів `ip multicast boundary`.',
        'Матриця довіри QoS, буферного тюнінгу `Catalyst 9300/9500` `2P6Q3T` та політики `Catalyst 8300 QFP HQoS` (`94% CIR`).',
        'Runbook приймальних тестів і діагностики мікровсплесків (`# (Simulated evidence)` для перемикання Anycast-RP MSDP, нульового затоплення PLC при 100M потоці камер, перевірки RPF ECMP та статистики черг `25G->1G`).'
      ],
      gradingRubric: [
        {
          criterion: 'Коректність SSM vs Anycast-RP MSDP і захист від MAC Aliasing',
          weight: '30%',
          expectation: 'Застосовує `SSM 232/8` (`IGMPv3`) до відео/камер і `Anycast-RP + MSDP` до `IGMPv2` OT SCADA, забороняє діапазони `*.0.0.x`/`*.128.0.x`, задає `accept-register` та `TTL > 1`.'
        },
        {
          criterion: 'L2 Snooping, Querier та захист OT-обладнання від потопів',
          weight: '25%',
          expectation: 'Розміщує `ip igmp snooping querier` у ядрі, забороняє глобальне вимкнення snooping і CPU-навантажуючий `join-group` на швидкісних VLAN, обмежує `fast-leave` лише портами доступу.'
        },
        {
          criterion: 'RPF-узгодженість, Multipath і апаратна точність QoS',
          weight: '25%',
          expectation: 'Поєднує `ip multicast multipath` + `dr-priority`, точно розмежовує `2P6Q3T` UADP (`P1 <=15%`, `softmax-multiplier`) і `C8300 QFP HQoS` (`94% CIR`), відкидаючи `C9200` як WAN-шейпер.'
        },
        {
          criterion: 'Операційна безпека та імітована валідація',
          weight: '20%',
          expectation: 'Визначає передумови вікон OT-заморозки, відкат за `<30 хв` і відтворювані докази `# (Simulated evidence)` для MSDP, RPF і лічильників черг QoS.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `IGMPv3 + PIM SSM (232.10.0.0/16)` для корпоративного Live Video та камер безпеки (без RP і MSDP), а застарілі групи OT SCADA `IGMPv2` (`239.10.1.0/24` без жодних блоків `*.0.0.x`/`*.128.0.x`) обслуговувати через `Anycast-RP (Lo100 10.250.250.1/32)` + `MSDP` між `CORE-1` і `CORE-2` (`C9500-48Y4C`). Ядро утримує `ip igmp snooping querier` та `ip pim dr-priority 200`; `ip multicast multipath` і `ip multicast boundary` захищають ECMP RPF і периметр OT/WAN. Наскрізний QoS застосовує апаратні черги `2P6Q3T` (`EF 46` P1 з полісером `<=15%`, `AF41 34` P2, `AF31 26` SCADA, тюнінг `softmax`) і `C8300 QFP HQoS` (`shape average` на `94%` від `CIR`).',
        addressingMatrix: [
          'Multicast IPAM (без MAC Aliasing): SSM Відео 232.10.1.0/24 і Камери 232.10.2.0/24 (IGMPv3) | OT SCADA ASM 239.10.1.0/24 (IGMPv2) | Заборонені блоки: 239.0.0.x, 239.128.0.x, 232.0.0.x',
          'Anycast-RP і MSDP піринг: Core-1 та Core-2 Anycast Lo100 10.250.250.1/32 | Джерело MSDP Lo0 10.250.0.11/32 <-> 10.250.0.12/32 | PIM DR Prio 200',
          'Мапінг QoS (2P6Q3T UADP): P1 EF (46) Voice <=15% Policed | P2 AF41 (34) Live Video | Q3 AF31 (26) OT SCADA | Q4 AF21 (18) Камери | Q5 DF (0) Best Effort',
          'WAN HQoS (Catalyst 8300 QFP): 200 Mbps CIR -> Батьківський shape average 188000000 (94%) | Дочірні LLQ 28M + SCADA 20M + Відео 50M + Default WRED',
          'Захищені OT VLAN: VLAN 300 PLC (10.30.20.0/24, 100M порти, IGMP Snooping v2/v3 ON, Без fast-leave на транках, тест OIF лише через static-group)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ MULTICAST OT SCADA + LIVE VIDEO + QoS ===\n' +
          '  [Video Encoder S=10.20.50.10]-----(SSM 232.10.1.10, IGMPv3, TTL=32)\n' +
          '  [OT SCADA Server S=10.30.10.20]--(ASM 239.10.1.10, IGMPv2, TTL=16)\n' +
          '                |\n' +
          '       [CORE-1 C9500 (Anycast-RP 10.250.250.1)]===MSDP===[CORE-2 C9500 (Anycast-RP 10.250.250.1)]\n' +
          '                | 2P6Q3T UADP (P1 EF<=15%, P2 AF41)             | C8300 QFP WAN (HQoS 94% CIR)\n' +
          '       [C9300 IDF (IGMPv3 Snooping ON)]                 [Remote Branch Video/SCADA]\n' +
          '                | 100M Ports (0 Video Flood)\n' +
          '       [Siemens PLC VLAN 300]\n\n' +
          '=== ЧЕКЛІСТ ПРИЙМАЛЬНИХ ТЕСТІВ І ДОМЕНІВ ВІДМОВ (SIMULATED EVIDENCE) ===\n' +
          '1. Відмова Anycast-RP MSDP і робота SSM: `show ip mroute 232.10.1.10` показує `(10.20.50.10, 232.10.1.10)` напряму з `Flags: sT` (без звернення до RP); `show ip msdp sa-cache` синхронізує `(10.30.10.20, 239.10.1.10)` між `CORE-1` і `CORE-2` — перезавантаження `CORE-1` зберігає RP через `CORE-2` за `<300 ms` по IGP.\n' +
          '2. Аудит захисту PLC від затоплення: поки `10.20.50.10` транслює `25 Mbps` у `232.10.1.10`, `show ip igmp snooping groups vlan 300` показує `0` відео-підписок, а `show interfaces Fa1/0/10` (порт PLC) фіксує `0` вихідних мультикаст-відеопакетів.\n' +
          '3. Перевірка RPF і ECMP Multipath: `show ip rpf 10.20.50.10` повертає коректного `RPF neighbor` у парі з ECMP (`ip multicast multipath` балансує `(S,G)` Join-запити по обох аплайнках ядра).\n' +
          '4. Аудит `2P6Q3T` та `C8300 HQoS`: `show platform hardware fed switch active qos queue stats` фіксує `0` втрат у чергах `EF`/`AF31` після тюнінгу `softmax-multiplier`, а `C8300` `show policy-map interface` тримає шейпінг `188 Mbps` (`0` тихих втрат на полісері ISP; відкат `<30 хв` через `configure replace flash:pre-mcast-qos.cfg force`).'
      }
    },
    'arch-rt-ipv6-dualstack-nat64-edge': {
      title: 'Корпоративна міграція на Dual-Stack IPv6 із NAT64/DNS64, 6VPE, RA-Guard, DHCPv6 і стійкістю PMTUD на периметрі',
      roleFocus: 'Principal Enterprise IPv6 & Core Routing Architect · Catalyst 9500/9300 та Catalyst 8300/ASR1K',
      businessDrivers:
        'Виконати керовану корпоративну міграцію на Dual-Stack IPv6 (`GUA` + `ULA` для управління/OOB) у кампусах, ЦОД і через існуюче IPv4-лише ядро MPLS (`6VPE`), водночас надавши новим IPv6-only IoT/BYOD сегментам прозорий доступ до застарілих IPv4-only SaaS і внутрішніх застосунків через `NAT64`/`DNS64` + `PREF64 (RFC 8781)` — без ламання DNSSEC, чорних дір PMTUD та вразливостей L2 First-Hop Security.',
      requirements: [
        'Ієрархічний план адресації IPv6 (`GUA` + `ULA` + `/64` LAN + `/127` P2P): нарізати синтетичний блок `/40` GUA (`2001:db8:1000::/40`) за межами напівбайтів (`/48` на регіон, `/56` на майданчик, `/64` на VLAN під вимоги SLAAC), використати `/127` (`RFC 6164`) на всіх маршрутизованих P2P-лінках проти атак виснаження кешу сусідів, і виділити `fd00:100::/48` `ULA` суто під OOB-управління (`VRF Mgmt-intf`) і внутрішню телеметрію.',
        'Dual-Stack IGP і `6VPE` поверх IPv4 MPLS-ядра: розгорнути `OSPFv3` (`RFC 5838` з єдиним процесом або окремим IPv6 AF) із трейлерами автентифікації HMAC-SHA `RFC 7166` (замість застарілих IPsec SPI RFC 4552) або `MP-BGP` IPv6 Unicast усередині майданчиків. Підняти **`6VPE` (`MP-BGP VPNv6` поверх `IPv4 LDP`)** через IPv4-лише магістраль MPLS (`mpls mtu >= 1530` на кожному `P`/`PE` вузлі), щоб мультиврфний IPv6 проходив без розгортання нативного IPv6 LDP на кожному `P`-маршрутизаторі.',
        'Онбординг клієнтів (`SLAAC + RDNSS` проти `Stateful DHCPv6`) і `RA-Guard` FHS: увімкнути `SLAAC` (`A=1`) + `RDNSS` (`RFC 8106`) + stateless `DHCPv6` (`O=1`) у корпоративних Wi-Fi/BYOD VLAN (критично, бо пристрої Android не підтримують Stateful DHCPv6-only!), залишивши `M=1, A=0` Stateful `DHCPv6` лише для контрольованих дротових/серверних VLAN. Захистити стеки `C9300` через `ipv6 nd raguard` (`device-role host` ЛИШЕ на портах доступу; явний `device-role router` на перевірених аплайнк-транках!), `ipv6 dhcp guard`, `ipv6 snooping` і `device-tracking` `limit address-count 6` на порт проти переповнення таблиць FHS (`2 000–4 000` записів) тимчасовими адресами `RFC 8981`.',
        'Stateful `NAT64` / `DNS64` (`64:ff9b::/96`) і `PREF64` (`RFC 8781`): термінувати Stateful `NAT64` (`64:ff9b::/96`) на резервованих крайових маршрутизаторах **`Catalyst 8300`/`ASR1K` (`QFP`)** — прямо заборонивши розміщення `NAT64` на комутаторах `Catalyst 9200/9300`, що не мають підтримки QFP Stateful NAT64. Анонсувати `PREF64` у Router Advertisement (`RFC 8781`) для роботи `464XLAT (CLAT)` на застарілих програмах із зашитими IPv4-літералами та додати винятки DNS64, щоб локальні DNSSEC-валідатори не повертали `SERVFAIL`.',
        'Цілісність PMTUD і захист від вичерпання NDP: явно дозволити обовʼязкові повідомлення `ICMPv6` (`Type 1 Destination Unreachable`, `Type 2 Packet-Too-Big`, `Type 3 Time Exceeded`, `Type 4 Parameter Problem` і link-local `NDP 133–136`) на всіх міжмережевих екранах, ACL маршрутизаторів і в політиках CoPP (`RFC 4890`), встановити `ipv6 tcp adjust-mss 1340` на тунелях та обмежити `ipv6 nd cache interface-limit` + `/127` P2P лінки проти DoS-сканування.'
      ],
      constraints: [
        'Апаратні відмінності (`QFP` проти `UADP`): комутатори доступу/дистрибуції `Catalyst 9200/9300` НЕ підтримують Stateful `NAT64` або повноцінну роль `6VPE` PE; `NAT64` потребує `C8300/C8500`/`ASR1K` (`QFP`) або NGFW/ADC, а `6VPE` на `C9500` вимагає `Network Advantage` і перевіреного профілю MPLS `SDM`/міток (`mpls mtu >= 1530`).',
        'Критична помилка `RA-Guard` на аплайнках: призначення політики `device-role host` на транк до маршрутизатора або ядра миттєво відрізає IPv6-шлюзи для 100% клієнтів у VLAN — класифікація транків є жорстким передпольотним гейтом.',
        'Непорушні вимоги PMTUD та Android: за `RFC 8200` маршрутизатори НЕ фрагментують IPv6-пакети в дорозі — блокування `ICMPv6 Type 2 (Packet-Too-Big)` створює тихе зависання TLS/SSH понад MTU тунелів, тоді як прапорці `M=1, A=0` повністю ламають підключення Android.'
      ],
      deliverables: [
        'План адресації IPv6 підприємства (нарізка `GUA /40`, `/64` VLAN, `/127` P2P, `ULA` OOB, `64:ff9b::/96` NAT64 NSP).',
        'Матриця кампусного FHS (`RA-Guard`, `DHCPv6-Guard`, ліміти `device-tracking`) і профілі онбордингу `SLAAC+RDNSS`.',
        'Дизайн магістралі `6VPE` (`mpls mtu >= 1530`) та крайового `Catalyst 8300 QFP` Stateful `NAT64`/`DNS64`/`PREF64`.',
        'Чекліст приймання PMTUD, NDP та Dual-Stack (`# (Simulated evidence)` для `PTB Type 2`, блокування фальшивого RA у `RA-Guard`, трансляції `NAT64/464XLAT` та відкату за `<30 хв`).'
      ],
      gradingRubric: [
        {
          criterion: 'Точність адресації IPv6, SLAAC/DHCPv6 та RA-Guard',
          weight: '30%',
          expectation: 'Будує напівбайтно вирівняний план `/64` + `/127`, поєднує `SLAAC+RDNSS` для сумісності з Android/BYOD, призначає `device-role router` на аплайнках і обмежує `device-tracking` проти переповнення `RFC 8981`.'
        },
        {
          criterion: 'Архітектура NAT64/DNS64, PREF64 і 6VPE',
          weight: '25%',
          expectation: 'Розміщує Stateful `NAT64` виключно на `C8300/ASR1K` (`QFP`, відкидаючи `C9300`), планує `PREF64`/`CLAT` + винятки DNSSEC і вимагає `mpls mtu >= 1530` + IPv4 LDP для `6VPE`.'
        },
        {
          criterion: 'Інженерія PMTUD та безпеки NDP',
          weight: '25%',
          expectation: 'Забезпечує проходження `RFC 4890` `ICMPv6 Type 2 PTB` у всіх ACL/CoPP, задає `ipv6 tcp adjust-mss 1340` на тунелях та захищає кеш NDP через `/127` і ліміти інтерфейсу.'
        },
        {
          criterion: 'Фазування впровадження, передумови та імітована валідація',
          weight: '20%',
          expectation: 'Планує хвилі Dual-Stack та IPv6-only пілоту з резервом DNS/IPv4, відкат за `<30 хв` і відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Виділити `2001:db8:1000::/40` для EMEA (`2001:db8:1000::/48`) та AMER (`2001:db8:1100::/48`) із `/64` на кожен VLAN, `/127` (`RFC 6164`) на P2P-лінках і `fd00:100::/48` `ULA` під OOB. У кампусах запустити `OSPFv3` (`RFC 7166` auth-trailer) + `SLAAC (A=1)` + `RDNSS (RFC 8106)` + `RA-Guard` (`host` на доступі, `router` на аплайнках) з лімітом `device-tracking` `6` адрес на порт. Існуюча IPv4-лише мережа MPLS переносить мультиврфний IPv6 через `6VPE` (`VPNv6` поверх `IPv4 LDP`, `mpls mtu 1540`), а дубльовані `C8300` (`QFP`) виконують Stateful `NAT64` (`64:ff9b::/96`) + `PREF64` у RA + винятки DNS64 із відкритим `ICMPv6 Type 2 PTB`.',
        addressingMatrix: [
          'Розподіл GUA та ULA: Глобальний блок 2001:db8:1000::/40 | EMEA 2001:db8:1000::/48 | Обʼєкт-1 2001:db8:1010::/56 (VLAN /64) | P2P /127 (RFC 6164) | OOB ULA fd00:100::/48',
          'NAT64 і DNS64: Стандартний NSP 64:ff9b::/96 (Пули C8300 QFP 198.51.100.128/26) | PREF64 RA Lifetime 1800s | Винятки DNSSEC для DNS64: corp.example.net',
          'Магістраль 6VPE: VPNv6 MP-BGP поверх IPv4 Loopback0 10.250.0.1-20/32 (IPv4 LDP Next-Hop ::FFFF:10.250.0.x) | Core MPLS MTU 1540',
          'Онбординг та FHS: Wi-Fi/BYOD SLAAC A=1, O=1, RDNSS | Дротові сервери M=1, A=0 Stateful DHCPv6 | C9300 device-tracking limit address-count 6 | NDP cache interface-limit 500',
          'PMTUD і захист периметра: Дозволити ICMPv6 Types 1,2,3,4,133-136 | Тунелі ipv6 tcp adjust-mss 1340 | OSPFv3 RFC 7166 HMAC-SHA-256 Auth-Trailer'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ DUAL-STACK IPv6 + NAT64/DNS64 + 6VPE ===\n' +
          '  [IPv6-Only IoT/BYOD VLAN (SLAAC+RDNSS+PREF64)]       [Dual-Stack Campus VLAN]\n' +
          '                | C9300 (RA-Guard: host on access, router on uplink)\n' +
          '  +-------------+---------------------------------------------+\n' +
          '  |               CORE C9500 (OSPFv3 RFC 7166)                |\n' +
          '  +------+---------------------------------------------+------+\n' +
          '         | 6VPE (VPNv6 / IPv4 LDP, MPLS MTU 1540)      | Stateful NAT64 (64:ff9b::/96)\n' +
          '  [IPv4-Only MPLS P/PE]                         [C8300 QFP Edge + DNS64]\n' +
          '         |                                             |\n' +
          '  [Remote Site IPv6 VRF]                        [Legacy IPv4 SaaS / Apps]\n\n' +
          '=== ЧЕКЛІСТ ПРИЙМАЛЬНИХ ТЕСТІВ І ДОМЕНІВ ВІДМОВ (SIMULATED EVIDENCE) ===\n' +
          '1. Тест RA-Guard і ліміту NDP: інʼєкція несанкціонованого RA (`fe80::dead:beef`) на порту доступу `C9300` `Gi1/0/12` фіксує `%FM-4-RAGUARD_DROP` (`show ipv6 nd raguard policy`), тоді як легітимні RA ядра вільно проходять `Po1` (`device-role router`); `device-tracking` обмежує приватні адреси на рівні `6` на порт.\n' +
          '2. Тест 6VPE та цілісності PMTUD: `show bgp vpnv6 unicast all` розвʼязує віддалений `2001:db8:1020::/64` через `::FFFF:10.250.0.2` поверх IPv4 LDP; `ping ipv6 2001:db8:1020::10 size 1500 df` через тунель `1440B` отримує `ICMPv6 Type 2 Packet-Too-Big (MTU 1440)`, а TLS/SSH працює без зависань.\n' +
          '3. Тест Stateful NAT64 / PREF64: IPv6-only клієнт резолвить IPv4-хост `198.51.100.50` -> `64:ff9b::c633:6432`; `show nat64 translations` на `C8300` підтверджує трансляцію у QFP (`C9300` лишається виключно L2/L3-транзитом).\n' +
          '4. Безпечний відкат: вимкнення анонсів RA (`ipv6 nd ra suppress all`) та відкликання `64:ff9b::/96` повертає цільові VLAN на IPv4-резерв за `<10 хв` (`configure replace flash:pre-ipv6.cfg force`).'
      }
    }
  });

  Object.assign(root.uk.interviewPanels, {
    'cisco-rt-bgp-bestpath-wan-panel': {
      title: 'Principal · 13-кроковий вибір BGP Best Path, пастки MED, Route Reflectors і Dual-ISP Hybrid TE',
      brief:
        'Під час аварії Dual-ISP + AWS Direct Connect WAN маршрутизатор `EDGE-2` задає `LOCAL_PREF 300`, але `CORE-1` вперто шле трафік через `EDGE-1`; старий маршрут одного ISP перемагає менший `MED` третього ISP до перезапуску BGP; Route Reflector приховує резервні шляхи від клієнтів; а тихий обрив за NTU оператора залишає оптичний порт `up/up`. Дай 1-хвилинний план тріажу та архітектурного виправлення.',
      answer:
        'Перевір Step 0 перед аналізом 13 кроків: якщо `NEXT_HOP` від `EDGE-2` недосяжний в IGP/RIB на `CORE-1` (`show bgp ipv4 unicast <pfx>` не має `valid/best` або бракує `next-hop-self`), `LOCAL_PREF 300` повністю ігнорується! Далі усунь інверсію `MED` через порядок прибуття (`ISP-C` проти `ISP-A`/`ISP-B`), увімкнувши `bgp deterministic-med` (обовʼязково) плюс `bgp always-compare-med` (якщо справді треба порівнювати різні сусідні ASN, або керуй через `LOCAL_PREF`). За Route Reflectors (`RR`) відбиття лише одного best path ховає резервні виходи — увімкни `BGP Add-Path` (`RFC 7911`) + `BGP PIC Edge` (`bgp recursion host`), щоб клієнти тримали резервні покажчики у FIB. Нарешті, проти тихих обривів за NTU оператора застосуй `BFD` (`300ms x 3`) на eBGP та `RFC 8326` `graceful-shutdown` (`65535:0`) для планового дренажу, не покладаючись на BGP `GR` при фізичних обривах.',
    },
    'cisco-rt-ospf-isis-lsdb-panel': {
      title: 'Principal · OSPF O>OIA>E1>E2, транслятори FA/NSSA проти IS-IS DIS/TLV і швидкого SPF',
      brief:
        'Додавання швидкого міжзонального лінка `25G` не забирає трафік із повільного `1G`-шляху; зона `NSSA` після переходу зі `Stub` втратила маршрут за замовчуванням; сусідство `IS-IS` поверх операторського QinQ зависло в `INIT`; а квадратне 4-вузлове кільце показує `0%` покриття LFA fast-reroute. Розклади всі чотири першопричини й рішення.',
      answer:
        'Враховуй сувору ієрархію RFC 2328 / RFC 3101 до метрики: `O > O IA > Type-1 (E1, N1) > Type-2 (E2, N2)` — внутрішньозональний шлях `O` на `1G` (`cost 100`) ЗАВЖДИ перемагає міжзональний `O IA` на `25G` (`cost 4`), а Type-1 (`E1`/`N1`) ЗАВЖДИ перемагає Type-2 (`E2`/`N2`) незалежно від сумарної вартості (при точній нічиї RFC 3101 віддає перевагу `Type-7 P=1 > Type-5`); уніфікуй `auto-cost reference-bandwidth 1000000` (`1 Tbps`) і тримай критичні потоки в одній зоні. В `NSSA`, на відміну від `area X stub`, стандартна команда `area X nssa` НЕ генерує маршрут за замовчуванням без `default-information-originate` або `area X nssa no-summary` (`Totally NSSA`), причому транслятором `Type-7/5` обирається ABR із найвищим `RID` (`FA` має бути досяжною!). Зависання IS-IS у `INIT` на QinQ майже завжди спричинене невідповідністю `MTU` (падінг `IIH` до `1497/1500B` не проходить через затісний QinQ) — вирівняй фізичний MTU або `clns mtu` і застосуй `isis network point-to-point` без накладних витрат `DIS`. Наостанок, стандартний `IP-LFA` (`RFC 5286`) дає `0%` резервування у симетричних квадратних кільцях — переходь на `Remote-LFA` або Segment Routing `TI-LFA` для 100% захисту.',
    },
    'cisco-rt-redist-vrf-mpls-panel': {
      title: 'Principal · Петлі двосторонньої редистрибуції (170 vs 110), VRF-Lite Leak та MPLS L3VPN/SR',
      brief:
        'Запуск другого інтерконекта ЦОД `ASBR-2` із взаємною редистрибуцією `EIGRP <-> OSPF` (або другого SD-WAN хаба `C8300` зі стиком `OMP <-> OSPF`) миттєво спричиняє осциляцію маршрутів, а в `MPLS VPNv4` віддалені префікси видно в `show bgp vpnv4 unicast all`, але їх немає в `VRF_CORP`. Діагностуй і вилікуй обидві аварії за 1 хвилину.',
      answer:
        'Миттєво фіксуй інверсію адміністративних відстаней: зовнішній `EIGRP` (`AD 170`) або SD-WAN `OMP` (`AD 251`) програють `OSPF` (`AD 110`). Щойно `ASBR-1` віддає префікс із EIGRP/OMP в OSPF, `ASBR-2` бачить його через OSPF (`AD 110`), віддає йому перевагу над EIGRP/OMP (`170`/`251`) і редистрибує назад — утворюючи безперервну петлю! Єдиний системний захист — маркувати кожен напрям редистрибуції детермінованим `route tag` (і/або BGP `SoO`: `EIGRP/OMP -> OSPF` тег `65110`, `OSPF -> EIGRP/OMP` тег `65120`) та забороняти власні теги на вході ОБОХ `ASBR-1` і `ASBR-2` (підняття зовнішньої AD OSPF вище 170 годиться лише як допоміжний барʼєр). В `MPLS L3VPN` маршрути, що є у `show bgp vpnv4 unicast all`, але відсутні у `show ip route vrf VRF_CORP`, вказують або на незбіг `Route-Target import` на приймаючому PE, або на розрив наскрізного тунелю `LDP`/`SR` до `/32` `Loopback` віддаленого PE (`show mpls forwarding-table` / `inaccessible` next-hop).',
    },
    'cisco-rt-mcast-qos-panel': {
      title: 'Senior · Multicast RPF/Anycast-RP MSDP, Catalyst 2P6Q3T проти HQoS і тріаж мікровсплесків',
      brief:
        'Група OT/відео застрягла в `(*, 239.10.20.50)` з `RPF nbr 0.0.0.0` (а сесія MSDP `Up` за порожнього `sa-cache`), тоді як на `Catalyst 8300` канал `200 Mbps` Metro-E масово втрачає голос Teams/VoIP, хоча `show policy-map interface` показує нуль дропів. Розділи й виправ обидва збої.',
      answer:
        'Розділи помилку RPF/MSDP та сліпоту полісера провайдера: (1) `RPF nbr 0.0.0.0` означає, що таблиця юнікаст не має PIM-активного шляху до джерела/RP (`show ip rpf <src>` + перевір `ip pim sparse-mode` на потрібному ECMP-інтерфейсі, `TTL=1` або брак `ip multicast multipath`); коли MSDP у стані `Up`, але `sa-cache` порожній, переконайся, що `ip pim rp-address` збігається на однаковому Anycast-RP `/32` (`10.250.250.1`), `connect-source Loopback0` використовує унікальні `/32` кожного ядра (а НЕ Anycast IP!), а RPF до MSDP-сусіда чистий. (2) На каналі `200 Mbps` поверх фізичного порту `1G` команда `show policy-map` показує `0` втрат, тому що `C8300` видає пакети зі швидкістю `1 Gbps` у полісер провайдера на `200M`, який безжально ріже пакети `EF` далі в мережі! Виправлення — обгорнути дочірню політику LLQ у батьківську `QFP` `HQoS` політику з `shape average 188000000` (`~94%` від CIR із запасом під FCS/QinQ/IPsec), залишивши тюнінг `qos queue-softmax-multiplier` у `2P6Q3T` для кампусних мікровсплесків `25G->1G`.',
    },
    'cisco-rt-ipv6-fhrp-bfd-panel': {
      title: 'Senior · IPv6 PMTUD/RA-Guard/NAT64, асиметричний BFD, HSRPv2 Preempt і <300ms HA',
      brief:
        'Після ввімкнення IPv6 FHS та суворого WAN-фаєрвола зависають SSH/TLS поверх IPv6; телефони Android ігнорують `M=1, A=0` DHCPv6; `NAT64` не запускається на `C9300`; `BFD Echo` флапає через фаєрвол; а основний комутатор `HSRPv2` створює чорну діру в VLAN на 40 секунд після перезавантаження. Виправ усі пʼять проблем.',
      answer:
        'Усунь усі пʼять дефектів послідовно: (1) зависання IPv6 SSH/TLS після рукостискання — класичне блокування `ICMPv6 Type 2 (Packet-Too-Big)` (`RFC 8200` забороняє фрагментацію на маршрутизаторах!), плюс перевір, чи на аплайнках `ipv6 nd raguard` стоїть у ролі `device-role router` (а не `host`, що відкидає легітимні RA на весь VLAN); (2) Android НЕ підтримує Stateful DHCPv6-only (`M=1, A=0`), тому для BYOD/Wi-Fi обовʼязковий `SLAAC (A=1) + RDNSS (RFC 8106)`; (3) `Catalyst 9300` не має апаратного QFP Stateful `NAT64` — перенеси `64:ff9b::/96` на `Catalyst 8300`/`ASR1K` (`QFP`) із `PREF64`/`464XLAT` і винятками DNSSEC; (4) `BFD Echo` повертає власний IP як джерело й призначення через data plane сусіда, через що `uRPF`/фаєрволи/ICMP-перевірки його ріжуть — вимкни `no bfd echo` на користь чистого `BFD Async`; і (5) `HSRPv2`, який перебирає Active одразу після завантаження до повної збіжності OSPF/BGP/CEF на SVI, спричиняє blackhole — завжди задавай `standby <grp> preempt delay minimum 120` (або `reload 120`) і трекінг аплайнків.',
    },
    'cisco-rt-forwarding-cef-panel': {
      title: 'Architect · Прохід RIB/FIB/CEF у залізі, LPM перед AD, Strict uRPF і міграція ядра L2->L3',
      brief:
        'Поясни, чому (1) `show ip route` виглядає здоровим, поки `C9500` губить пакети (`FED`/`AOM`); (2) статичний `ip route 10.80.0.0/16 198.51.100.1` (`AD 1`) програє маршруту `iBGP` `/24` (`AD 200`); (3) увімкнення `Strict uRPF` ламає балансований Dual-ISP край; та (4) неможливо перевести один розтягнутий `VLAN 20` (`10.20.0.0/24`) у 6 шафах на L3 routed access по одній шафі за вихідні без переадресації.',
      answer:
        'Сформулюй архітектурне пояснення рівня Architect: (1) на `Catalyst 9500` (`UADP`) таблиця `IOSd` RIB передається через `CEF` FIB -> `AOM` -> `FED` у таблиці/TCAM ASIC; шукай `pending-issue` у `show platform software fed switch active aom summary` та статус `drop`/`glean`/нерозвʼязаного adjacency у `show ip cef <pfx> detail` (`C8300` перевіряється через `show platform hardware qfp active feature cef`). (2) Механізм просування ЗАВЖДИ застосовує **Longest Prefix Match (LPM)** серед усіх встановлених префіксів ПЕРЕД порівнянням **Administrative Distance (`AD`)** (`AD` вирішує суперечку лише для ідентичної довжини маски) — тому `/24` (`iBGP AD 200`) завжди бʼє `/16` (`Static AD 1`). (3) `Strict uRPF` вимагає збігу вхідного інтерфейсу з найкращим вихідним шляхом FIB до адреси джерела, відкидаючи легітимні асиметричні пакети Dual-ISP — на багатодомових WAN використовуй `Loose uRPF` (`reachable-via any`) + `RTBH`, залишаючи `Strict uRPF` для одноканальних клієнтських портів. (4) Класичний L3 routed access термінує SVI `VLAN 20` локально в кожній шафі; розтягнути одну підмережу `10.20.0.0/24` поверх маршрутизованих L3-аплайнків без зміни IP не можна без перетину `/24` маршрутів, якщо не розгорнути оверлей `EVPN/VXLAN` (причому `C9300 Network Essentials` тягне лише stub/однозональний OSPF, а EVPN/мультиврф вимагає `Network Advantage`).',
    }
  });

  Object.assign(root.pl.academyProjects.architectureAssignments, {
    'arch-rt-global-bgp-dual-isp-wan': {
      title: 'Wieloregionowy hybrydowy BGP WAN: Dual-ISP + AWS Direct Connect i Azure ExpressRoute',
      roleFocus: 'Principal Enterprise WAN & BGP Routing Architect · Catalyst 8500/8300 oraz IOS-XE 17.15',
      businessDrivers:
        'Zastąpienie kruchych pojedynczych brzegów WAN oraz asymetrycznych przełączeń awaryjnych na zapasowe tunele VPN w dwóch globalnych węzłach (EMEA Frankfurt + US-East Ashburn) deterministyczną architekturą Dual-ISP oraz Hybrid Cloud BGP na routerach Catalyst 8500-12X / Catalyst 8300 z systemem IOS-XE 17.15 (QFP). Wyeliminowanie wycieku ruchu tranzytowego między ISP-A i ISP-B, zapewnienie symetrycznych ścieżek powrotnych przez AWS Direct Connect, Azure ExpressRoute i zapasowe tunele IPsec VTI, bezpieczne odwadnianie ruchu serwisowego (`gshut`) oraz ochrona brzegu przed przejęciem prefiksów BGP i spoofingiem TCP/179.',
      requirements: [
        'Inżynieria ruchu Dual-ISP i ścisłe reguły antytranzytowe: zestawienie sesji brzegowych (`EDGE-1` do `ISP-A AS 64510`, `EDGE-2` do `ISP-B AS 64520`) na łączach `/31` eBGP oraz pełnej siatki `iBGP` / Route Reflectors (`AS 65100`) z `next-hop-self`, `bgp deterministic-med` i jawnym `LOCAL_PREF` (`200` podstawowy ISP-A vs `150` zapasowy ISP-B). Rozgłaszanie WYŁĄCZNIE własnych agregatów przedsiębiorstwa zakotwiczonych w `Null0` (`198.51.100.0/24` EMEA, `203.0.113.0/24` AMER) przez ścisłe wyjściowe filtry `prefix-list` + `as-path access-list ^$` i znakowanie wejściowe `no-export`, aby sieć nigdy nie stała się tranzytem między ISP-A a ISP-B.',
        'Hybrydowe połączenia chmurowe (AWS Direct Connect i Azure ExpressRoute + zapasowy IPsec): terminacja AWS Direct Connect Transit VIF (`AS 64512`) oraz Azure ExpressRoute Private Peering (`AS 12076`) na dedykowanych podinterfejsach `C8500`/`C8300`. Zestrojenie `LOCAL_PREF` (`250` na DX/ER vs `120` na zapasowym Internet IPsec VTI) z symetrycznym prependingiem AS-Path (`2x–3x` na zapasowym IPsec) i sumaryzacją do `Null0` (`<=100` prefiksów na DX VIF, `<=200` tras podsumowanych na ER peering), zapobiegające asymetrycznym zrzutom na zaporach chmurowych i zerwaniom sesji BGP przez limity prefiksów.',
        'Utwardzenie płaszczyzny sterowania BGP i RPKI Route Origin Validation (ROV): wymuszenie `GTSM` (`neighbor ... ttl-security hops 1`) oraz kluczy `TCP-AO` na sesjach z operatorami potwierdzającymi obsługę RFC 5082 / RFC 5925 (z powrotem do `TTL=1` + MD5 + CoPP dla TCP/179 tam, gdzie sprzęt operatora odrzuca GTSM/TCP-AO). Wdrożenie `maximum-prefix <limit> 80 restart 5`, wejściowych filtrów prefiksów opartych o IRR, odrzucania sieci bogon oraz pary redundantnych walidatorów `RPKI-RTR` (`port 323`) odrzucających trasy `RPKI Invalid` przy przepuszczaniu `Valid`/`Not-Found`.',
        'Podsekundowa zbieżność, BGP PIC Edge i Graceful Shutdown (`RFC 8326`): włączenie `bfd` (`100ms x 3` na ExpressRoute/LAN, `300ms x 3` na obsługiwanych łączach DX/ISP), `bgp recursion host`, `bgp additional-paths` oraz `BGP PIC Edge` na `EDGE-1/EDGE-2`, tak aby naprawa ścieżki zapasowej w FIB po utracie sąsiada/BFD zamknęła się w `~150–400 ms`. Standaryzacja prac planowych przez społeczność `RFC 8326` `Graceful Shutdown` (`65535:0` / `graceful-shutdown`) na wyjściu oraz `local-preference 0` na wejściu przed wyłączeniem łącza lub urządzenia.',
        'Bezpieczeństwo brzegu i telemetria: uruchomienie `loose uRPF` (`ip verify unicast source reachable-via any`) wraz z `BGP RTBH` (społeczność `Null0` `65100:666`) — przy wyraźnym zakazie `strict uRPF` na brzegach Dual-ISP — oraz strumieniowanie liczników `BMP` + `gNMI` RIB/FIB/BFD przez odseparowany `VRF Mgmt-intf`.'
      ],
      constraints: [
        'Skalowanie DRAM i tablic QFP: pełna tablica Internetu DFZ (`~950k+` IPv4 + `200k+` IPv6 prefiksów) jest dozwolona WYŁĄCZNIE na routerach węzłowych `Catalyst 8500` / rozbudowanych `C8300` (`>=16–32 GB` DRAM); mniejsze oddziały mogą odbierać jedynie `Default + Customer/Cloud` (`<=25k` prefiksów) z użyciem `Route Refresh` (`RFC 2918`) + `ORF`.',
        'Rzetelność co do Graceful Restart vs fizyczne zerwanie łącza: nigdy nie należy obiecywać zerowej utraty pakietów dzięki BGP Graceful Restart (`RFC 4724`). GR utrzymuje przekazywanie pakietów WYŁĄCZNIE przy restarcie procesów SSO/demona sterowania z działającą płaszczyzną danych; fizyczne przecięcie światłowodu lub ciche blackhole na NTU operatora wymagają `BFD` + `BGP PIC Edge` i powodują krótką (`~100–400 ms`) utratę pakietów podczas przełączania wskaźników FIB.',
        'Wymagania wstępne operatorów i limity chmury: jednostronne włączenie `ttl-security hops 1` lub `TCP-AO` bez potwierdzenia operatora natychmiast zrywa eBGP, a przekroczenie `100` rozgłaszanych prefiksów na AWS DX Private/Transit VIF resetuje sesję chmurową BGP.'
      ],
      deliverables: [
        'Projekt HLD wieloregionowego hybrydowego WAN dla brzegów `EMEA` i `AMER` Dual-ISP, `AWS Direct Connect`, `Azure ExpressRoute`, zapasowych tuneli IPsec VTI i granic antytranzytowych.',
        'Specyfikacja polityk, społeczności i list prefiksów BGP (agregaty `AS 65100`, `LOCAL_PREF`, deterministyczne reguły `MED`, `gshut 65535:0`, `RTBH 65100:666`, RPKI ROV i limity chmurowych VIF).',
        'Baza bezpieczeństwa i wymiarowania platformy (dobór pamięci DRAM `C8500/C8300 QFP`, lista weryfikacji `GTSM`/`TCP-AO` z operatorami, `loose uRPF`, `CoPP` oraz obserwowalność `BMP`/`gNMI`).',
        'Runbook planowego odwadniania (`gshut`) i testów akceptacyjnych domen awarii potwierdzający wykrycie cichego blackhole NTU operatora, przełączenie AWS DX -> IPsec, odrzucenie RPKI Invalid oraz rollback w `<30 min`.'
      ],
      gradingRubric: [
        {
          criterion: 'Inżynieria ruchu Dual-ISP i chmury hybrydowej',
          weight: '30%',
          expectation: 'Wymusza agregaty z kotwicą `Null0`, ścisłe filtry antytranzytowe `^$` + prefix-list, symetryczny `LOCAL_PREF`/`AS-Path` prepend między DX/ER a zapasowym IPsec oraz zgodność z limitami chmurowych VIF.'
        },
        {
          criterion: 'Determinizm BGP Best-Path i odwadnianie serwisowe',
          weight: '25%',
          expectation: 'Konfiguruje `bgp deterministic-med`, `next-hop-self`, `BGP PIC Edge`, właściwe timery `BFD` i przedserwisowe `RFC 8326` `graceful-shutdown` bez fałszywych obietnic bezprzerwowego GR przy przecięciu kabla.'
        },
        {
          criterion: 'Utwardzenie control plane, RPKI i poprawność uRPF',
          weight: '25%',
          expectation: 'Stosuje `loose uRPF` (wyraźnie odrzucając `strict uRPF` na brzegach multihomed), podwójne walidatory `RPKI-RTR` blokujące `Invalid`, `maximum-prefix` oraz uzgodnione z operatorami `GTSM`/`TCP-AO`.'
        },
        {
          criterion: 'Wymiarowanie platformy, warunki wstępne i walidacja symulowana',
          weight: '20%',
          expectation: 'Poprawnie rozdziela DFZ od Default+Customer wg pamięci DRAM `C8500`/`C8300`, zawiera bramki przedwdrożeniowe, rollback `<30 min` i powtarzalne testy `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Każdy region wdraża parę `Catalyst 8500-12X` (`EDGE-1` -> `ISP-A AS 64510` oraz `AWS DX AS 64512`; `EDGE-2` -> `ISP-B AS 64520` oraz `Azure ER AS 12076`) na `IOS-XE 17.15` (`QFP`), połączoną sesjami `iBGP` (`AS 65100`) po `Loopback0` (podkład `OSPF Area 0`) z `next-hop-self`, `bgp deterministic-med` i `BGP PIC Edge`. Polityki TE kierują ruch internetowy przez `ISP-A` (`LOCAL_PREF 200`, nieprependowane agregaty `/24`), a ruch chmurowy na `DX`/`ER` (`LOCAL_PREF 250`) przed zapasowym IPsec (`LOCAL_PREF 120`, `3x` AS-Path prepend). Podwójne walidatory `RPKI-RTR` odrzucają porwane prefiksy `Invalid`, `loose uRPF` + `RTBH (65100:666)` odfiltrowują spoofing bez asymetrycznych strat, a `RFC 8326` `graceful-shutdown` (`65535:0`) czysto wyprowadza ruch przed pracami serwisowymi.',
        addressingMatrix: [
          'Systemy autonomiczne i własne agregaty: AS przedsiębiorstwa 65100 | EMEA 198.51.100.0/24 (kotwica Null0) | AMER 203.0.113.0/24 (kotwica Null0) | Wewnętrzne sumaryzacje regionalne 10.10.0.0/16 oraz 10.20.0.0/16',
          'Łącza tranzytowe eBGP do ISP i chmury (/31): EMEA EDGE-1 <-> ISP-A (AS 64510) 192.0.2.0/31 | EDGE-2 <-> ISP-B (AS 64520) 192.0.2.2/31 | AWS DX Transit VIF (AS 64512) 169.254.10.0/30 | Azure ER Primary/Sec (AS 12076) 169.254.20.0/30 i .4/30',
          'Zapasowe IPsec VTI i Loopback: EDGE-1 Tunnel10 100.64.10.0/31 | EDGE-2 Tunnel20 100.64.10.2/31 | EDGE-1 Lo0 10.250.0.11/32 | EDGE-2 Lo0 10.250.0.12/32',
          'BGP TE i społeczności: ISP-A LP 200 / ISP-B LP 150 | DX & ER LP 250 / Backup IPsec LP 120 + 3x Prepend | 65535:0 Graceful Shutdown | 65100:666 RTBH Null0 | Kolektory RPKI-RTR 10.254.0.31-32:323',
          'Zarządzanie i telemetria (VRF Mgmt-intf): 10.254.0.0/24 (BMP Collector .40, gNMI Collector .41, TACACS+ .20)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA HYBRID DUAL-ISP + CLOUD BGP ===\n' +
          '  [ISP-A AS 64510]          [ISP-B AS 64520]         [AWS DX AS 64512]    [Azure ER AS 12076]\n' +
          '   | eBGP /31 (LP 200)       | eBGP /31 (LP 150)      | Transit VIF (LP 250) | Priv Peer (LP 250)\n' +
          '  +-------------------+     +-------------------+     +--------------------+-------------------+\n' +
          '  | EDGE-1 (C8500)    |=====| EDGE-2 (C8500)    |     | Backup IPsec VTI (LP 120, 3x Prepend)      |\n' +
          '  | Lo0 10.250.0.11   |iBGP | Lo0 10.250.0.12   |-----+--------------------------------------------+\n' +
          '  +---------+---------+     +---------+---------+\n' +
          '            |   OSPF Area 0 + BFD     |\n' +
          '            +------------+------------+\n' +
          '                         | [Core C9500 SVL + RPKI-RTR .31/.32]\n\n' +
          '=== LISTA KONTROLNA TESTÓW AKCEPTACYJNYCH I DOMEN AWARII (SIMULATED EVIDENCE) ===\n' +
          '1. Weryfikacja braku tranzytu i agregatów: `show bgp ipv4 unicast neighbors 192.0.2.1 advertised-routes` na `EDGE-1` wypisuje WYŁĄCZNIE `198.51.100.0/24` z origin `IGP` (`AS_PATH: 65100`) i zero tras `ISP-B`.\n' +
          '2. Test cichego blackhole NTU operatora: wycięcie keepalive BGP od strony operatora przy fizycznie aktywnym porcie (`up/up`) zbija `BFD (300ms x 3)` w `~900 ms`; `BGP PIC Edge` przełącza CEF FIB na `EDGE-2` w `<250 ms` (`show ip cef 0.0.0.0/0 internal` potwierdza aktywną ścieżkę zapasową).\n' +
          '3. Przełączenie AWS Direct Connect -> IPsec: administracyjne wyłączenie DX VIF symetrycznie przenosi ruch chmurowy `10.100.0.0/16` na `Tunnel20` (`LP 120`) w `<1.5 s` (`0` zrzutów stateful firewall w chmurze); przywrócenie DX VIF czysto odzyskuje `LP 250` bez oscylacji.\n' +
          '4. RPKI ROV oraz odwadnianie (`gshut`): wstrzyknięcie testowego `/24` niezgodnego z ROA daje `Validation State: invalid` w `show bgp ipv4 unicast` i blokadę wpisu do RIB/FIB; aktywacja `route-map GSHUT_OUT` dopisuje `65535:0 (gshut)` i `local-preference 0`, przekierowując ruch z `ISP-A` na `ISP-B` przed zamknięciem portu (rollback `<30 min` przez `configure replace flash:pre-wan.cfg force`).'
      }
    },
    'arch-rt-ospf-isis-l3-core-redesign': {
      title: 'Przebudowa rdzenia L3 dla 50 kampusów i fabryk: Multi-Area OSPF vs płaski IS-IS Level 2, Stub/NSSA i zbieżność <300ms LFA/TI-LFA',
      roleFocus: 'Principal Enterprise IGP & Core Routing Architect · Catalyst 9500/9600 oraz Catalyst 8300',
      businessDrivers:
        'Wyeliminowanie przewlekłych burz SPF, ponad 4500 niesumaryzowanych LSA zewnętrznych/podłączonych, zniekształceń ECMP wynikających z domyślnego pasma odniesienia OSPF `100 Mbps` oraz 3–10-sekundowych przerw przy awariach światłowodów w 50 globalnych kampusach i zakładach produkcyjnych. Opracowanie Architecture Decision Record porównującego zdyscyplinowany rdzeń Multi-Area OSPF z płaskim podkładem IS-IS Level 2 przy docelowej konwergencji `<300 ms` (`<50 ms` LFA/TI-LFA tam, gdzie pozwala topologia) z poszanowaniem twardych granic sprzętowych i licencyjnych Catalyst 9200/9300/9500.',
      requirements: [
        'Wariant A — Projekt Multi-Area OSPFv2/v3 Core: podział 50 obiektów na redundantny kręgosłup `Area 0` (rdzenie `C9500/C9600` + węzły WAN `C8300`) z jednolitym `auto-cost reference-bandwidth 1000000` (`1 Tbps`) na KAŻDYM routerze. Przydzielenie typowych biur do `Totally Stubby` (`area X stub no-summary`), a fabryk z lokalną redystrybucją OT do `Totally NSSA` (`area Y nssa no-summary` ze stałym `router-id` oraz `translate type7 always` na głównym ABR). Zakotwiczenie sumaryzacji `area X range` bezpośrednim łączem wewnątrzobszarowym ABR-to-ABR przeciw podziałowi obszaru i włączenie `prefix-suppression` na łączach tranzytowych (z wyłączeniem loopbacków oraz interfejsów z niezerowym `Forwarding Address`).',
        'Wariant B — Alternatywa płaskiego podkładu IS-IS Level 2: opracowanie porównawczego jednoobszarowego projektu `IS-IS` (`net 49.0001.<sysid>.00`, `is-type level-2-only`, `metric-style wide`, `network point-to-point` na łączach Ethernet eliminujące narzut `DIS`/`CSNP`, `BFD`, `fast-reroute per-prefix` i `RFC 5120` Multi-Topology IPv4/IPv6). Porównanie prostoty operacyjnej (sąsiedztwo CLNS niezależne od adresacji IP, natywne TLV dla SR-MPLS/TI-LFA) ze znajomością OSPF.',
        'Egzekwowanie granic sprzętu i licencji (`C9200`/`C9300` vs `C9500`/`C8300`): ścisłe rozgraniczenie możliwości Catalyst — `C9200` i `C9300 Network Essentials` wspierają WYŁĄCZNIE jednoobszarowy/stub OSPF routed access i NIE obsługują IS-IS, wielo-VRF OSPF ani TI-LFA/MPLS. Rdzenie IS-IS Level 2 lub zaawansowane NSSA/FRR ograniczono do `C9500/C9600`/`C9300` (`Network Advantage`) i `Catalyst 8300/8500`.',
        'Konwergencja `<300 ms` oraz inżynieria IP-FRR (`LFA` / `TI-LFA`): standaryzacja `BFD` (`50–100 ms x 3` z `carrier-delay down msec 0` / `up 2000`), `timers throttle spf 50 200 5000`, `timers throttle lsa all 50 200 5000`, `timers lsa arrival 100`, `Incremental SPF` (`ispf`) i `fast-reroute per-prefix`. Jawny audyt topologii pierścieniowych/kwadratowych, ponieważ zwykły IP-LFA daje `0%` pokrycia w symetrycznych kwadratach bez `Remote-LFA` lub Segment Routing `TI-LFA`.',
        'Ochrona LSDB przed przeciążeniem i łagodny drenaż: konfiguracja `max-lsa 12000 75 warning-only` + `redistribute maximum-prefix`, `max-metric router-lsa on-startup wait-for-bgp` (lub IS-IS `set-overload-bit on-startup wait-for-bgp`) przeciw blackhole przy zimnym starcie oraz prewencyjne podnoszenie kosztu (`ip ospf cost 65535` / `isis metric 16777214`) przed pracami na włóknie.'
      ],
      constraints: [
        'Jednolitość `reference-bandwidth` i szerokich metryk: pozostawienie choćby jednego przełącznika na domyślnym paśmie OSPF `100 Mbps` lub wąskich metrykach IS-IS (`max 63`) spłaszcza koszty `10G`/`25G`/`100G` do `1`, psując ECMP oraz warunek nierówności LFA.',
        'Rzetelność obietnic LFA i `<300 ms`: naprawa `<50 ms` IP-FRR działa WYŁĄCZNIE dla prefiksów, gdzie `show ip ospf fast-reroute` / `show isis fast-reroute` potwierdza gotowy wpis zapasowy w CEF; pozostałe prefiksy wracają do zbieżności `BFD + iSPF` (`~200–350 ms`).',
        'Spójność parametrów Stub/NSSA: każdy router wewnątrz obszaru stub/NSSA MUSI mieć identyczne flagi (`no-summary` konfiguruje się WYŁĄCZNIE na ABR), inaczej sąsiedztwo utknie w `INIT`/`DOWN` przez niezgodność bitów E/N w pakietach Hello.'
      ],
      deliverables: [
        'Architecture Decision Record (ADR) zestawiający Multi-Area OSPF (Area 0 + Totally Stubby / NSSA) z płaskim IS-IS Level 2 w 50 lokalizacjach, wraz z TCO licencji (`Essentials` vs `Advantage`) i gotowością pod SR/TI-LFA.',
        'Topologia obszarów/poziomów, plan sumaryzacji ABR (`area range` + łącze wewnątrzobszarowe), schemat translatora NSSA Type-7/5 i tabela adresacji CLNS `NET`.',
        'Jednolity profil zbieżności (`1 Tbps` reference bandwidth / metryki `wide`, `BFD`, `iSPF`, audyt pokrycia `LFA/TI-LFA`, zabezpieczenia startowe `max-metric` / `overload-bit`).',
        'Runbook odwadniania kosztowego i testów akceptacyjnych (`# (Simulated evidence)` dla awarii łącza ABR, przełączenia translatora NSSA, luki LFA w pierścieniu kwadratowym vs TI-LFA i rollbacku `<30 min`).'
      ],
      gradingRubric: [
        {
          criterion: 'ADR Multi-Area OSPF vs płaski IS-IS i granice sprzętowe',
          weight: '30%',
          expectation: 'Precyzyjnie zestawia OSPF `Area 0`/Stub/NSSA z IS-IS L2 `metric-style wide`/`network point-to-point` oraz respektuje ograniczenia `C9200`/`C9300 Essentials` wobec wsparcia IS-IS/FRR w `Advantage`/`C8300`.'
        },
        {
          criterion: 'Sumaryzacja obszarów, NSSA i stabilność LSDB',
          weight: '25%',
          expectation: 'Wymusza bezpośrednie łącze wewnątrzobszarowe ABR-to-ABR pod `area range`, `nssa no-summary` + deterministyczny `router-id`, wyłączenia `prefix-suppression` dla FA/loopback oraz bezpieczniki `max-lsa`/`overload-bit`.'
        },
        {
          criterion: 'Matematyka konwergencji i realizm LFA/TI-LFA',
          weight: '25%',
          expectation: 'Standaryzuje `reference-bandwidth 1000000` (`1 Tbps`), dostraja `lsa arrival <= 0.5 * hold`, paruje `BFD` + `carrier-delay` oraz wskazuje `0%` pokrycie zwykłego LFA w kwadratowych pierścieniach.'
        },
        {
          criterion: 'Dyscyplina cutover i dowody symulowane',
          weight: '20%',
          expectation: 'Zapewnia etapową migrację obszarów bez zrywania Hello E/N-bit, bezstratne odwodnienie kosztowe, rollback `<30 min` i odtwarzalne testy `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Wariant A (Multi-Area OSPF — optymalny, gdy stosy dostępowe `C9300 Network Essentials` uczestniczą w routed access): kręgosłup `Area 0` na `C9500-48Y4C`/`C9600` i węzłach WAN `C8300` (`reference-bandwidth 1000000`), biura w `Totally Stubby` (`area X stub no-summary`), fabryki z redystrybucją OT w `Totally NSSA` (`area Y nssa no-summary`, `translate type7 always` na `ABR-1`), sumaryzacja `area X range` z łączem `ABR-1 <-> ABR-2` oraz `BFD (50ms x 3)` + `iSPF` + `fast-reroute per-prefix`. Wariant B (płaski IS-IS Level 2 — optymalny przy licencjach `Network Advantage`/`C8300` i wdrożeniu `SR-MPLS` + `TI-LFA`): pojedynczy poziom `is-type level-2-only`, `metric-style wide`, `network point-to-point` (brak `DIS`), `RFC 5120` Multi-Topology i `segment-routing mpls` `TI-LFA` gwarantujący 100% ścieżek zapasowych również w pierścieniach kwadratowych.',
        addressingMatrix: [
          'Skala IGP: 50 obiektów | 4500+ starszych prefiksów skonsolidowanych do 50 sumaryzacji regionalnych /16 + Loopback | OSPF Ref-BW 1000000 (1 Tbps) | IS-IS metric-style wide',
          'Mapa obszarów OSPF: Area 0 Rdzeń i WAN | Areas 10-39 Totally Stubby (Biura) | Areas 40-59 Totally NSSA (Zakłady z lokalną redystrybucją OT)',
          'Schemat NET dla IS-IS: Area 49.0001 | System-ID z Lo0 (np. 10.250.0.11 -> 49.0001.0102.5000.0011.00) | is-type level-2-only | network point-to-point',
          'Timery konwergencji: BFD 50ms x 3 (Rdzeń) / 100ms x 3 (WAN) | carrier-delay down msec 0 / up 2000 | SPF throttle 50/200/5000ms | LSA throttle 50/200/5000ms / arrival 100ms',
          'Strażniki ochrony: max-lsa 12000 75 warning-only | max-metric router-lsa on-startup wait-for-bgp | Odwadnianie koszt 65535 (OSPF) / 16777214 (IS-IS)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA MULTI-AREA OSPF vs FLAT IS-IS L2 ===\n' +
          '      [C8300 WAN-HUB-1]=======Area 0 / IS-IS L2=======[C8300 WAN-HUB-2]\n' +
          '         |       \\                                     /       |\n' +
          '         |        \\ (SR-MPLS TI-LFA / IP-FRR LFA)     /        |\n' +
          '   [C9500 ABR-1]---(Intra-Area Direct Link)---[C9500 ABR-2]\n' +
          '         |                                             |\n' +
          '   +-----+---------------------------------------------+-----+\n' +
          '   | Area 10 Totally Stubby (Corp) / Area 40 Totally NSSA (OT)|\n' +
          '   | Summary: area 10 range 10.10.0.0/16 | Type-3 Def Only   |\n' +
          '   +---------------------------------------------------------+\n\n' +
          '=== LISTA KONTROLNA TESTÓW AKCEPTACYJNYCH I DOMEN AWARII (SIMULATED EVIDENCE) ===\n' +
          '1. Kompresja LSDB i kontrola Stub: `show ip ospf database` w `Area 10` wykazuje WYŁĄCZNIE LSA `Type-1/2` oraz `1x` `Type-3` default `0.0.0.0/0` (`0` zewnętrznych Type-4/5); `show isis topology` w Wariancie B potwierdza spójne szerokie metryki `Level-2` (`10` dla `100G`, `40` dla `25G`, `100` dla `10G`).\n' +
          '2. Przełączenie translatora NSSA i ciągłość sumaryzacji: odcięcie uplinku `ABR-1` do `Area 0` utrzymuje osiągalność `10.10.0.0/16` przez łącze wewnątrzobszarowe `ABR-1 <-> ABR-2` bez blackhole; `ABR-2` (wyższy RID) przejmuje translację `Type-7/5` w `<300 ms`.\n' +
          '3. Luka LFA w kwadracie vs TI-LFA: `show ip ospf fast-reroute` wykazuje `0%` pokrycia na testowym 4-węzłowym pierścieniu kwadratowym (brak spełnionej nierówności LFA), podczas gdy `segment-routing mpls` + `fast-reroute ti-lfa` w Wariancie B (`C8300/C9500 Advantage`) osiąga `100%` ochrony (`<50 ms` przełączenia w CEF).\n' +
          '4. Blokada przeciążenia startowego i płynny drenaż: po restarcie `WAN-HUB-1` rozgłasza `max-metric` (`65535`) / `overload-bit` aż do zbieżności BGP (`wait-for-bgp`), unikając blackhole tranzytu; podniesienie kosztu do `65535` zdejmuje ruch przed pracami na włóknie (rollback `<30 min` przez `configure replace flash:pre-igp.cfg force`).'
      }
    },
    'arch-rt-vrf-mpls-sdwan-migration': {
      title: 'Bezprzerwowa migracja segmentacji MPLS L3VPN i VRF-Lite do Catalyst SD-WAN (Styk cEdge OMP <-> BGP/OSPF i zapobieganie pętlom tagami)',
      roleFocus: 'Principal WAN Migration & Segmentation Architect · Catalyst 8300 cEdge, ASR1K PE oraz Catalyst 9500 Core',
      businessDrivers:
        'Przeniesienie 30-lokalizacyjnej sieci wielo-VRF (`VRF CORP`, `VRF OT_PROD`, `VRF GUEST`, `VRF MGMT`) ze starszego podwójnego MPLS L3VPN (`MP-BGP VPNv4`, `RD/RT`, PE-CE OSPF/BGP) na dwutransportowy Catalyst SD-WAN (`C8300` `cEdge` IOS-XE 17.15 w trybie Controller Mode nad `MPLS` + `DIA Biz-Internet`) bez utraty izolacji VRF, wywołania pętli trasowania przy dwukierunkowej redystrybucji `OMP <-> BGP/OSPF` ani powrotu ruchu tylną furtką przez stary OSPF PE-CE podczas etapowych przełączeń.',
      requirements: [
        'Pełna izolacja VRF i Service VPN: odwzorowanie MPLS VRF w skali 1:1 na serwisowe VPN-y Catalyst SD-WAN (`VPN 10 CORP`, `VPN 20 OT_PROD`, `VPN 30 GUEST`, `VPN 40 MGMT`) przez południowe podinterfejsy `VRF-Lite` 802.1Q do rdzeni `C9500`. Wymuszenie inspekcji na zaporze węzłowej (`Service Insertion` / NGFW) dla każdego ruchu `CORP <-> OT_PROD` oraz ograniczenie kontrolowanego przecieku usług wspólnych (AD/DNS/NTP) do jawnych polityk import/export `Route-Target` na hubie.',
        'Bramki MPLS-SDWAN i ochrona przed pętlami `OMP <-> BGP/OSPF`: wdrożenie redundantnych bramek regionalnych **MPLS-SDWAN Hub cEdges** (`2x C8500/C8300`) spinających `OMP` (`AD 251`) z dotychczasowym `MPLS PE` (`eBGP AD 20` / `OSPF AD 110`) na czas współistnienia. Wyeliminowanie pętli dwustronnej redystrybucji (`OMP <-> OSPF` / `EIGRP EX 170 <-> OSPF 110`) przez jednoznaczne znakowanie **tagami tras (`tag 65110` / `OMP tag` / BGP `SoO`)** na każdej granicy redystrybucji oraz odrzucanie własnych tagów na wejściu obu redundantnych bramek Hub cEdge.',
        'Zapobieganie skrótom OSPF backdoor, pułapkom Sham-Link i `Down-Bit`: w lokalizacjach przejściowo podpiętych jednocześnie do starego MPLS PE oraz nowego SD-WAN cEdge uzgodnienie `OSPF Domain-ID` lub sterowanie przez wyższą preferencję `LOCAL_PREF`/metrykę (`down-bit` / `domain-tag`), aby OSPF nie wybrał wolniejszego łącza PE-CE ani nie wciągnął zewnętrznych tras `E2` (`AD 110`) z powrotem do `OMP` (`AD 251`).',
        'Etapowa strategia falowa i deterministyczny rollback: realizacja cięć w 4 odwracalnych falach (`Wave 0 Bramki Hub + test pętli tagów` -> `Wave 1 Pilotażowe oddziały jednorouterowe` -> `Wave 2 Podwójne kampusy z audytem symetrii` -> `Wave 3 Wygaszenie starych łączy MPLS PE-CE`). Przełączanie per prefiks za pomocą masek `/25` lub przesunięcia `LOCAL_PREF`/`AS-Path` z powrotem na MPLS PE-CE w `<15 min`.',
        'Strojenie BFD według kolorów TLOC, AAR i higiena MSS: rozdzielenie timerów BFD dla transportów (`mpls` `1000ms x 3` vs `biz-internet` `1000ms x 5` przeciw fałszywym przełączeniom na łączach szerokopasmowych), konfiguracja progów `AAR` (`<150 ms` opóźnienia, `<1%` strat, `<30 ms` jittera) oraz wymuszenie `ip tcp adjust-mss 1360` na tunelach IPsec TLOC (`MTU 1400–1420`) eliminujące zawieszanie się sesji.'
      ],
      constraints: [
        'Tryb Controller Mode na cEdge i granice sprzętowe: `Catalyst 8300/8500` muszą pracować w IOS-XE 17.15 w **Controller Mode (`cEdge`)**; przełączniki `Catalyst 9300/9500` NIE terminują natywnie tuneli OMP IPsec TLOC i działają wyłącznie jako sąsiedzi `VRF-Lite`/L3 poniżej cEdge.',
        'Zagrożenie AD (`OMP 251` vs `OSPF 110` / `EIGRP 170`): ponieważ dystans administracyjny `OMP` (`251`) jest gorszy od `OSPF (110)`, `EIGRP (90/170)` oraz `eBGP (20)`, KAŻDA nieotagowana trasa wpuszczona z `Hub-cEdge1` do kampusowego OSPF wygra z `OMP` na `Hub-cEdge2` i zapętli się z powrotem w nakładce SD-WAN bez filtracji tagu/SoO.',
        'Rzetelność co do krótkich zakłóceń przełączenia: nawet przy równoległej pracy przełączenie aktywnego ruchu TCP z natywnego `1500B` MPLS PE-CE na `1400B` nakładkę IPsec lub między zaporami stanowymi wywołuje krótką (`~100–300 ms` BFD/OMP do `1–3 s` stanowego TCP) rekonwergencję — krytyczne systemy ERP wymagają uzgodnionych okien zmian.'
      ],
      deliverables: [
        'Projekt HLD segmentacji i współistnienia MPLS-to-SDWAN odwzorowujący `RD/RT` VRF na `Service VPN`, bramki Hub oraz inspekcję NGFW.',
        'Specyfikacja redystrybucji i zapobiegania pętlom (`OMP AD 251` vs `OSPF 110` i `eBGP 20`, deterministyczne route tags, `SoO` i reguły `Domain-ID`).',
        'Runbook migracji falowej `Wave 0–3` z bramkami weryfikacji, profilami `AAR`/`BFD`/`MSS 1360` oraz procedurą szybkiego powrotu `<15 min`.',
        'Lista kontrolna testów akceptacyjnych i symulacji pętli (`# (Simulated evidence)` dla blokady tagów między dwoma hubami, audytu ścieżki powrotnej, przełączenia SLA przy brownout MPLS i demontażu PE-CE).'
      ],
      gradingRubric: [
        {
          criterion: 'Wierność izolacji VRF-Lite i Service VPN',
          weight: '25%',
          expectation: 'Zachowuje ścisłe mapowanie VRF-to-VPN 1:1 (`CORP`, `OT_PROD`, `GUEST`, `MGMT`), zabrania niekontrolowanego styku `CORP <-> OT_PROD` i weryfikuje reguły `RD/RT` na bramkach Hub.'
        },
        {
          criterion: 'Opanowanie pętli tagowych OMP <-> BGP/OSPF',
          weight: '30%',
          expectation: 'Rozwiązuje wprost pułapkę `OMP AD 251` vs `OSPF 110`/`eBGP 20`/`EIGRP EX 170` na redundantnych hubach cEdge za pomocą tagów tras, `SoO` i higieny `Domain-ID`/`down-bit`.'
        },
        {
          criterion: 'Sekwencjonowanie fal współistnienia i higiena MSS/BFD',
          weight: '25%',
          expectation: 'Prowadzi fale `Wave 0–3` bez asymetrycznych zrzutów firewalli stanowych, stroi kolorowe `BFD` + `AAR`, ustawia `TCP MSS 1360` i rzetelnie opisuje wpływ rekonwergencji.'
        },
        {
          criterion: 'Bezpieczeństwo rollbacku i walidacja symulowana',
          weight: '20%',
          expectation: 'Zapewnia powrót prefiksów na MPLS PE-CE w `<15 min`, jednoznaczne Stop Criteria oraz powtarzalne dowody `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Utrzymanie starego `MPLS L3VPN` (`VPNv4`, `PE-CE BGP/OSPF`) równolegle z nowym `Catalyst SD-WAN` (`C8300` `cEdge` IOS-XE 17.15) poprzez parę regionalnych bramek `2x C8500` łączących `VPN 10/20/30/40` z `MPLS PE`. Każdy eksport `OMP -> OSPF/BGP` otrzymuje `tag 65110` + `BGP SoO 65100:10`, zaś import `OSPF/BGP -> OMP` odrzuca ten tag/SoO na OBU bramkach Hub, blokując pętlę powrotną do `OMP` mimo `OSPF AD 110 < OMP AD 251`. Oddziały migrują falami przez korektę `LOCAL_PREF`/metryk (`1–3 s` przejścia TCP) z wymuszonym `TCP MSS 1360` i `AAR` przed odłączeniem portów PE-CE.',
        addressingMatrix: [
          'Mapowanie VRF na SD-WAN VPN: VRF CORP -> VPN 10 (RT 65100:10) | VRF OT_PROD -> VPN 20 (RT 65100:20) | VRF GUEST -> VPN 30 (RT 65100:30) | VRF MGMT -> VPN 40 (RT 65100:40)',
          'Nakładkowe TLOC: MPLS Color (Private, BFD 1000ms x 3) | Biz-Internet Color (Public, BFD 1000ms x 5) | System-IP 10.250.10.1-30/32 | Site-ID 100..3000',
          'Tagi anty-pętlowe i AD: OMP AD 251 | eBGP AD 20 | OSPF AD 110 | EIGRP Int/Ext AD 90/170 | Hub-1/2 Deny Tag 65110 (Site Tag 65120) + BGP SoO 65100:<SiteID>',
          'MTU nakładki i progi AAR: Fizyczny MTU 1500 -> IPsec TLOC MTU 1420 + ip tcp adjust-mss 1360 | Voice/ERP AAR: Straty <1%, Opóźnienie <150ms, Jitter <30ms',
          'Peering bramki Hub (VRF CORP): Hub-cEdge1 <-> MPLS-PE1 10.251.1.0/31 (AS 65100 <-> AS 64500) | Hub-cEdge1 <-> Core C9500 10.251.10.0/31 (VLAN 1010 VRF-Lite)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA WSPÓŁISTNIENIA MPLS L3VPN <-> CATALYST SD-WAN ===\n' +
          '   [Legacy MPLS Core (MP-BGP VPNv4)]           [Catalyst SD-WAN Overlay (OMP + IPsec)]\n' +
          '         | PE-1                 | PE-2                | TLOC: mpls + biz-internet\n' +
          '   +-----+------+        +------+-----+         +-----+-------+        +-------------+\n' +
          '   | Hub-cEdge1 |========| Hub-cEdge2 |         | Branch-cEdge|        | Campus-cEdge|\n' +
          '   | Tag 65110  |  OMP   | Tag 65110  |         | VPN 10/20/40|        | VRF-Lite    |\n' +
          '   +-----+------+        +------+-----+         +-------------+        +------+------+\n' +
          '         |  VRF-Lite 802.1Q     |                                             |\n' +
          '         +----------+-----------+                                      [C9500 Core SVL]\n' +
          '                    | [NGFW Service Insertion: CORP <-> OT_PROD]\n\n' +
          '=== LISTA KONTROLNA TESTÓW AKCEPTACYJNYCH I OCHRONY PRZED PĘTLAMI (SIMULATED EVIDENCE) ===\n' +
          '1. Ochrona przed pętlą dwukierunkową: na `Hub-cEdge2` polecenie `show ip route vrf 10 10.42.0.0` potwierdza trasę z `OMP (AD 251)` zamiast `OSPF E2 (AD 110)`; licznik dopasowań `show route-map DENY_OMP_TAG_65110` rośnie, udowadniając blokadę powrotu tras `OMP -> OSPF` do `OMP`.\n' +
          '2. Izolacja VRF i kontrolowany dostęp współdzielony: `ping vrf 20 10.10.50.10` (`OT_PROD` -> stacja `CORP`) jest odrzucany (`VRF` izolacja zachowana), natomiast `OT_PROD` -> `10.254.20.10` (`NTP/AD` VIP przez Hub NGFW) działa z rejestrem sesji w zaporze.\n' +
          '3. Brownout AAR i test MSS: wstrzyknięcie `2%` utraty pakietów na `mpls` TLOC przełącza ruch przez `BFD/AAR` na `biz-internet` w `~3–5 s`; `ping vrf 10 10.42.10.5 size 1380 df-bit` przechodzi czysto, a `TCP MSS 1360` zapobiega zacinaniu sesji TLS/ERP.\n' +
          '4. Etapowy cutover i szybki rollback: podniesienie `LOCAL_PREF` dla `Branch-12` z `MPLS PE` (`150`) na `SD-WAN Hub` (`250`) czysto przenosi ruch; cofnięcie szablonu w Manager lub przywrócenie `LOCAL_PREF` zawraca ruch na stary MPLS PE-CE w `<5 min`.'
      }
    },
    'arch-rt-multicast-ot-video-fabric': {
      title: 'Przemysłowa telemetria OT SCADA, monitoring fizyczny i firmowe Live Video w Multicast (IGMPv3, SSM 232/8, Anycast-RP MSDP, PIM RPF i 2P6Q3T QoS)',
      roleFocus: 'Principal Multicast & Industrial QoS Network Architect · Catalyst 9500/9300 oraz Catalyst 8300',
      businessDrivers:
        'Zintegrowanie trzech krytycznych strumieni czasu rzeczywistego w kampusie oraz pracującej 24/7 fabryce: (1) przemysłowej telemetrii OT SCADA / EtherNet/IP multicast dla sterowników PLC `100 Mbps` wrażliwych na zalewanie L2, (2) wysokoprzepływnościowych strumieni kamer monitoringu fizycznego oraz (3) transmisji korporacyjnych Live Video przez rdzenie `2x C9500-48Y4C` SVL, stosy `C9300` i węzły WAN `C8300` — bez zatorów CPU, pojedynczego punktu awarii RP ani cichych cięć na poliserach WAN.',
      requirements: [
        'SSM (`232.0.0.0/8`) dla wideo vs Anycast-RP + MSDP dla starszego ASM (`239.0.0.0/8`): wdrożenie **Source-Specific Multicast (`IGMPv3` + `ip pim ssm default`)** dla wszystkich nowoczesnych kamer IP i enkoderów Live Video, aby odbiorcy budowali drzewa `(S,G)` bezpośrednio bez RP i MSDP. Dla starszych urządzeń OT SCADA ograniczonych do `IGMPv2` ASM (`239.10.0.0/16`) uruchomienie **Anycast-RP (`Lo100 10.250.250.1/32`)** na parze regionalnych rdzeni `C9500`/`C8300` połączonych przez **MSDP** (lub RFC 4610 PIM Anycast-RP) z `ip pim register-source Loopback0` i ścisłymi ACL `accept-register`.',
        'Deterministyczny IGMPv3 Snooping, umiejscowienie Queriera i ochrona PLC: włączenie `ip igmp snooping` oraz deterministycznego `ip igmp snooping querier` na SVI rdzenia/dystrybucji (wykluczenie przypadkowego wyboru queriera o najniższym IP w szafach dostępowych). Wyraźny zakaz `no ip igmp snooping` (który zalewa porty PLC `100M` wideo i zawiesza ich stosy), zakaz kierowania na CPU przez `ip igmp join-group` na szybkich SVI (do testów OIF wyłącznie sprzętowy `ip igmp static-group`) oraz ograniczenie `fast-leave` do pojedynczych portów końcowych.',
        'Spójność RPF, Multicast ECMP, DR i filtry graniczne: symetryczne wyrównanie metryk IGP (`OSPF`/`IS-IS`) do łączy multicastowych dla poprawnego `RPF` (`show ip rpf`), włączenie `ip multicast multipath` na rdzeniach ECMP `C9500`/`C8300`, ustawienie `ip pim dr-priority 200` na aktywnym FHR/rdzeniu oraz wdrożenie `ip multicast boundary <acl> filter-autorp` na brzegach WAN i OT przeciw wyciekom `224.0.1.39/40`, `224.0.0.0/24` i `239.0.0.0/8`.',
        'Higiena adresacji Multicast (MAC Aliasing) i TTL: zakaz używania w IPAM grup pasujących do `*.0.0.x` lub `*.128.0.x` (`239.0.0.x`, `239.128.0.x`, `232.0.0.x`), gdyż mapowanie `32:1` do adresów MAC IEEE nakłada je na rezerwowane ramki sterujące `0100.5e00.00xx` i omija filtrowanie sprzętowe IGMP snooping. Wymagane `TTL >= 16` na źródłach (`TTL=1` ginie na pierwszym SVI!).',
        'Kompleksowe granice QoS (`2P6Q3T` UADP vs `C8300` `HQoS`): przyjmowanie `DSCP/CoS` (`trust`) WYŁĄCZNIE od uwierzytelnionych telefonów/AP Cisco (`table-map` na `C9300/C9500`), znakowanie na wejściu stacji/kamer/SCADA (`EF 46` Głos `Priority 1 <=15%`, `AF41 34` Wideo interaktywne `Priority 2`, `AF31 26` Sterowanie OT SCADA, `AF21 18` Kamery/Wideo). Strojenie `qos queue-softmax-multiplier` w `2P6Q3T` dla mikrowybuchów `25G->1G` oraz nadrzędny `shape average` w `C8300 QFP HQoS` na `93–95%` wartości `CIR` operatora.'
      ],
      constraints: [
        'Granice sprzętowe UADP vs QFP: nigdy nie stawiać `Catalyst 9200` (`~6 MB` płytkich buforów UADP Mini) bezpośrednio przed podprędkościowym poliserem operatora z oczekiwaniem HQoS — kształtowanie ruchu WAN należy wyłącznie do `C8300`/`ASR1K` (`QFP`). Redukcja `shape average` o `5–7%` poniżej `CIR` jest konieczna na narzut Ethernet FCS/QinQ/IPsec.',
        'Wrażliwość buforów i CPU sterowników PLC: wyłączenie IGMP snooping lub kolizja MAC aliasing (`239.0.0.x`) zalewa porty `100 Mbps` PLC wielomegabajtowym strumieniem kamer, często wywołując reset watchdoga EtherNet/IP i postój linii.',
        'Ochrona przed przepełnieniem puntów CPU (`join-group`): pozostawienie `ip igmp join-group` na VLAN-ie wideo `>10 Mbps` zmusza CPU (`CoPP`) do programowej replikacji; testy OIF w sprzęcie wykonuje wyłącznie `ip igmp static-group`.'
      ],
      deliverables: [
        'Projekt HLD Multicastu korporacyjnego i OT dzielący `SSM (232/8)` dla wideo od `Anycast-RP MSDP ASM (239/8)` dla OT SCADA z czystą przestrzenią adresową bez MAC aliasing.',
        'Specyfikacja IGMPv3 Snooping, Querier, PIM DR/RPF, `ip multicast multipath` i granic `ip multicast boundary`.',
        'Macierz zaufania QoS, strojenia buforów `Catalyst 9300/9500` `2P6Q3T` i polityki `Catalyst 8300 QFP HQoS` (`94% CIR`).',
        'Runbook testów akceptacyjnych i triażu mikrowybuchów (`# (Simulated evidence)` dla przełączenia Anycast-RP MSDP, zera zalewania PLC przy obciążeniu kamer, weryfikacji RPF ECMP i statystyk kolejek `25G->1G`).'
      ],
      gradingRubric: [
        {
          criterion: 'Dobór SSM vs Anycast-RP MSDP i ochrona przed MAC Aliasing',
          weight: '30%',
          expectation: 'Przydziela `SSM 232/8` (`IGMPv3`) do wideo/kamer oraz `Anycast-RP + MSDP` do `IGMPv2` OT SCADA, zakazuje bloków `*.0.0.x`/`*.128.0.x`, wymusza `accept-register` i `TTL > 1`.'
        },
        {
          criterion: 'L2 Snooping, Querier i zabezpieczenie OT przed zalaniem',
          weight: '25%',
          expectation: 'Umieszcza `ip igmp snooping querier` w rdzeniu, zabrania globalnego wyłączenia snooping i użycia `join-group` na szybkich VLAN-ach, ogranicza `fast-leave` do portów jednohostowych.'
        },
        {
          criterion: 'Spójność RPF, Multipath i precyzja sprzętowa QoS',
          weight: '25%',
          expectation: 'Łączy `ip multicast multipath` + `dr-priority`, rzetelnie rozgranicza `2P6Q3T` UADP (`P1 <=15%`, `softmax-multiplier`) od `C8300 QFP HQoS` (`94% CIR`) i odrzuca `C9200` jako shaper WAN.'
        },
        {
          criterion: 'Bezpieczeństwo operacyjne i walidacja symulowana',
          weight: '20%',
          expectation: 'Określa warunki okien postojowych OT, rollback `<30 min` oraz powtarzalne dowody `# (Simulated evidence)` dla MSDP, RPF i liczników kolejek QoS.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Wdrożenie `IGMPv3 + PIM SSM (232.10.0.0/16)` dla korporacyjnego Live Video i kamer bezpieczeństwa (bez zależności od RP/MSDP) przy jednoczesnej obsłudze starszej telemetrii OT SCADA `IGMPv2` (`239.10.1.0/24` bez kolizyjnych bloków `*.0.0.x`/`*.128.0.x`) poprzez `Anycast-RP (Lo100 10.250.250.1/32)` + `MSDP` na parze `CORE-1` i `CORE-2` (`C9500-48Y4C`). Rdzeń utrzymuje `ip igmp snooping querier` i `ip pim dr-priority 200`; `ip multicast multipath` oraz `ip multicast boundary` chronią RPF ECMP i granice OT/WAN. Warstwa QoS wymusza sprzętowe kolejkowanie `2P6Q3T` (`EF 46` P1 limitowane `<=15%`, `AF41 34` P2, `AF31 26` SCADA, strojenie `softmax`) oraz `C8300 QFP HQoS` (`shape average` na `94%` wartości `CIR`).',
        addressingMatrix: [
          'Multicast IPAM (bez MAC Aliasing): SSM Wideo 232.10.1.0/24 i Kamery 232.10.2.0/24 (IGMPv3) | OT SCADA ASM 239.10.1.0/24 (IGMPv2) | Zakazane zakresy: 239.0.0.x, 239.128.0.x, 232.0.0.x',
          'Anycast-RP i MSDP peering: Core-1 oraz Core-2 Anycast Lo100 10.250.250.1/32 | Źródło MSDP Lo0 10.250.0.11/32 <-> 10.250.0.12/32 | PIM DR Prio 200',
          'Mapowanie QoS (2P6Q3T UADP): P1 EF (46) Głos <=15% Policed | P2 AF41 (34) Live Video | Q3 AF31 (26) OT SCADA | Q4 AF21 (18) Kamery | Q5 DF (0) Best Effort',
          'WAN HQoS (Catalyst 8300 QFP): 200 Mbps CIR -> Nadrzędny shape average 188000000 (94%) | Podrzędne LLQ 28M + SCADA 20M + Wideo 50M + Default WRED',
          'Chronione VLAN OT: VLAN 300 PLC (10.30.20.0/24, porty 100M, IGMP Snooping v2/v3 ON, Brak fast-leave na trunkach, test OIF tylko przez static-group)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA MULTICAST OT SCADA + LIVE VIDEO + QoS ===\n' +
          '  [Video Encoder S=10.20.50.10]-----(SSM 232.10.1.10, IGMPv3, TTL=32)\n' +
          '  [OT SCADA Server S=10.30.10.20]--(ASM 239.10.1.10, IGMPv2, TTL=16)\n' +
          '                |\n' +
          '       [CORE-1 C9500 (Anycast-RP 10.250.250.1)]===MSDP===[CORE-2 C9500 (Anycast-RP 10.250.250.1)]\n' +
          '                | 2P6Q3T UADP (P1 EF<=15%, P2 AF41)             | C8300 QFP WAN (HQoS 94% CIR)\n' +
          '       [C9300 IDF (IGMPv3 Snooping ON)]                 [Remote Branch Video/SCADA]\n' +
          '                | 100M Ports (0 Video Flood)\n' +
          '       [Siemens PLC VLAN 300]\n\n' +
          '=== LISTA KONTROLNA TESTÓW AKCEPTACYJNYCH I DOMEN AWARII (SIMULATED EVIDENCE) ===\n' +
          '1. Awaria Anycast-RP MSDP i działanie SSM: `show ip mroute 232.10.1.10` pokazuje bezpośrednie drzewo `(10.20.50.10, 232.10.1.10)` z `Flags: sT` (zero odpytań RP); `show ip msdp sa-cache` synchronizuje `(10.30.10.20, 239.10.1.10)` między `CORE-1` a `CORE-2` — restart `CORE-1` zachowuje osiągalność RP przez `CORE-2` w `<300 ms` po zbieżności IGP.\n' +
          '2. Audyt ochrony PLC przed zalewaniem: podczas gdy `10.20.50.10` nadaje `25 Mbps` na `232.10.1.10`, `show ip igmp snooping groups vlan 300` wykazuje `0` subskrypcji wideo, a `show interfaces Fa1/0/10` (port PLC) raportuje `0` wyjściowych pakietów multicast wideo.\n' +
          '3. Weryfikacja RPF i ECMP Multipath: `show ip rpf 10.20.50.10` zwraca prawidłowy `RPF neighbor` zgodny z ECMP (`ip multicast multipath` rozkłada żądania `(S,G)` Join po obu uplinkach rdzenia).\n' +
          '4. Audyt kolejek `2P6Q3T` i `C8300 HQoS`: `show platform hardware fed switch active qos queue stats` potwierdza `0` zrzutów w `EF`/`AF31` po dostrojeniu `softmax-multiplier`, a `C8300` `show policy-map interface` kształtuje pasmo czysto na `188 Mbps` (`0` cichych strat na poliserze ISP; rollback `<30 min` przez `configure replace flash:pre-mcast-qos.cfg force`).'
      }
    },
    'arch-rt-ipv6-dualstack-nat64-edge': {
      title: 'Korporacyjna migracja do Dual-Stack IPv6 z NAT64/DNS64, 6VPE, RA-Guard, DHCPv6 i odpornością PMTUD na brzegu',
      roleFocus: 'Principal Enterprise IPv6 & Core Routing Architect · Catalyst 9500/9300 oraz Catalyst 8300/ASR1K',
      businessDrivers:
        'Przeprowadzenie uporządkowanej migracji przedsiębiorstwa do Dual-Stack IPv6 (`GUA` + `ULA` dla zarządzania/OOB) w kampusach, centrach danych i przez istniejący szkielet MPLS oparty wyłącznie o IPv4 (`6VPE`), umożliwiając jednocześnie nowym sieciom IPv6-only IoT/BYOD płynny dostęp do starszych aplikacji i SaaS IPv4-only przez `NAT64`/`DNS64` + `PREF64 (RFC 8781)` — bez psucia walidacji DNSSEC, czarnych dziur PMTUD ani osłabiania L2 First-Hop Security.',
      requirements: [
        'Hierarchiczny plan adresacji IPv6 (`GUA` + `ULA` + `/64` LAN + `/127` P2P): podział syntetycznego bloku `/40` GUA (`2001:db8:1000::/40`) na granicach półbajtowych (`/48` na region, `/56` na lokalizację, `/64` na VLAN pod wymogi SLAAC), użycie `/127` (`RFC 6164`) na każdym łączu trasowanym P2P przeciw wyczerpaniu tablicy sąsiadów oraz wydzielenie `fd00:100::/48` `ULA` wyłącznie dla OOB (`VRF Mgmt-intf`) i wewnętrznej telemetrii.',
        'Dual-Stack IGP i `6VPE` nad szkieletem IPv4 MPLS: uruchomienie `OSPFv3` (`RFC 5838` z jednym procesem lub oddzielną rodziną IPv6 AF) z uwierzytelnianiem HMAC-SHA `RFC 7166` (zastępującym przestarzałe IPsec SPI z RFC 4552) lub `MP-BGP` IPv6 Unicast wewnątrz kampusów. Wdrożenie **`6VPE` (`MP-BGP VPNv6` nad `IPv4 LDP`)** przez szkielet IPv4-only MPLS (`mpls mtu >= 1530` na każdym routerze `P`/`PE`), aby wielo-VRF ruch IPv6 przechodził bez wdrażania natywnego IPv6 LDP na każdym routerze `P`.',
        'Wdrażanie klientów (`SLAAC + RDNSS` vs `Stateful DHCPv6`) i `RA-Guard` FHS: aktywacja `SLAAC` (`A=1`) + `RDNSS` (`RFC 8106`) + stateless `DHCPv6` (`O=1`) w sieciach Wi-Fi/BYOD (obowiązkowe, bo urządzenia Android ignorują tryb Stateful DHCPv6-only!), rezerwując `M=1, A=0` Stateful `DHCPv6` wyłącznie dla wybranych podsieci przewodowych i serwerowych. Utwardzenie stosów `C9300` przez `ipv6 nd raguard` (`device-role host` TYLKO na portach dostępowych; jawny `device-role router` na zweryfikowanych uplinkach!), `ipv6 dhcp guard`, `ipv6 snooping` i `device-tracking` `limit address-count 6` na port dla ochrony limitu `2000–4000` wpisów FHS przed adresami prywatności `RFC 8981`.',
        'Stateful `NAT64` / `DNS64` (`64:ff9b::/96`) i `PREF64` (`RFC 8781`): terminacja Stateful `NAT64` (`64:ff9b::/96`) na redundantnych routerach brzegowych **`Catalyst 8300`/`ASR1K` (`QFP`)** — z wyraźnym zakazem uruchamiania `NAT64` na przełącznikach `Catalyst 9200/9300` pozbawionych sprzętowego QFP Stateful NAT64. Rozgłaszanie `PREF64` w komunikatach RA (`RFC 8781`) pod obsługę `464XLAT (CLAT)` dla aplikacji ze sztywnymi literałami IPv4 oraz reguły wyłączeń DNS64 chroniące lokalnych resolverów walidujących DNSSEC przed błędami `SERVFAIL`.',
        'Spójność PMTUD i ochrona przed wyczerpaniem NDP: jawne przepuszczanie obowiązkowych komunikatów `ICMPv6` (`Type 1 Destination Unreachable`, `Type 2 Packet-Too-Big`, `Type 3 Time Exceeded`, `Type 4 Parameter Problem` i link-local `NDP 133–136`) we wszystkich zaporach brzegowych, ACL routerów i politykach CoPP (`RFC 4890`), ustawienie `ipv6 tcp adjust-mss 1340` na tunelach oraz limitowanie `ipv6 nd cache interface-limit` + łączy `/127` przeciw skanowaniu DoS.'
      ],
      constraints: [
        'Różnice sprzętowe (`QFP` vs `UADP`): przełączniki `Catalyst 9200/9300` NIE wspierają Stateful `NAT64` ani wielo-VRF roli PE `6VPE`; `NAT64` wymaga `C8300/C8500`/`ASR1K` (`QFP`) lub urządzeń NGFW/ADC, a `6VPE` na `C9500` wymaga `Network Advantage` oraz weryfikacji pojemności MPLS `SDM`/etykiet (`mpls mtu >= 1530`).',
        'Krytyczny błąd `RA-Guard` na uplinku: nałożenie polityki `device-role host` na trunk łączący przełącznik z routerem lub dystrybucją natychmiast odcina bramy domyślne IPv6 dla 100% klientów w VLAN — klasyfikacja uplinków jest bezwzględną bramką kontrolną.',
        'Twarde reguły PMTUD i Androida: zgodnie z `RFC 8200` routery NIE fragmentują pakietów IPv6 w locie — wycięcie `ICMPv6 Type 2 (Packet-Too-Big)` powoduje ciche zawieszanie TLS/SSH powyżej MTU tunelu, a flagi `M=1, A=0` całkowicie odcinają urządzenia Android.'
      ],
      deliverables: [
        'Plan adresacji IPv6 przedsiębiorstwa (alokacja półbajtowa `GUA /40`, `/64` VLAN, `/127` P2P, `ULA` OOB, `64:ff9b::/96` NAT64 NSP).',
        'Matryca kampusowego FHS (`RA-Guard`, `DHCPv6-Guard`, limity `device-tracking`) i profili `SLAAC+RDNSS`.',
        'Projekt szkieletu `6VPE` (`mpls mtu >= 1530`) oraz brzegowej platformy `Catalyst 8300 QFP` Stateful `NAT64`/`DNS64`/`PREF64`.',
        'Lista kontrolna akceptacji PMTUD, NDP i Dual-Stack (`# (Simulated evidence)` dla `PTB Type 2`, odrzucenia fałszywego RA przez `RA-Guard`, translacji `NAT64/464XLAT` i rollbacku `<30 min`).'
      ],
      gradingRubric: [
        {
          criterion: 'Poprawność adresacji IPv6, SLAAC/DHCPv6 i RA-Guard',
          weight: '30%',
          expectation: 'Projektuje alokację półbajtową `/64` + `/127`, łączy `SLAAC+RDNSS` dla Android/BYOD, przypisuje `device-role router` na uplinkach i limituje `device-tracking` przed wyczerpaniem `RFC 8981`.'
        },
        {
          criterion: 'Architektura NAT64/DNS64, PREF64 i 6VPE',
          weight: '25%',
          expectation: 'Umieszcza Stateful `NAT64` ściśle na `C8300/ASR1K` (`QFP`, odrzucając `C9300`), planuje `PREF64`/`CLAT` + wyjątki DNSSEC i zapewnia `mpls mtu >= 1530` + IPv4 LDP dla `6VPE`.'
        },
        {
          criterion: 'Inżynieria PMTUD i bezpieczeństwa NDP',
          weight: '25%',
          expectation: 'Egzekwuje przepuszczanie `RFC 4890` `ICMPv6 Type 2 PTB` w ACL/CoPP, konfiguruje `ipv6 tcp adjust-mss 1340` na tunelach oraz chroni tablicę NDP przez `/127` i limity na porcie.'
        },
        {
          criterion: 'Etapowanie wdrożenia, warunki wstępne i walidacja symulowana',
          weight: '20%',
          expectation: 'Planuje fale Dual-Stack i pilotaż IPv6-only z zapasową ścieżką DNS/IPv4, rollbackiem `<30 min` i powtarzalnymi testami `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Przydzielenie `2001:db8:1000::/40` dla EMEA (`2001:db8:1000::/48`) oraz AMER (`2001:db8:1100::/48`) z `/64` na każdy VLAN, `/127` (`RFC 6164`) na łączach P2P i `fd00:100::/48` `ULA` dla OOB. W kampusach działa `OSPFv3` (`RFC 7166` auth-trailer) + `SLAAC (A=1)` + `RDNSS (RFC 8106)` + `RA-Guard` (`host` na dostępie, `router` na uplinkach) z limitem `device-tracking` `6` adresów/port. Istniejąca sieć IPv4-only MPLS przenosi wielo-VRF ruch IPv6 przez `6VPE` (`VPNv6` nad `IPv4 LDP`, `mpls mtu 1540`), a redundantne routery `C8300` (`QFP`) realizują Stateful `NAT64` (`64:ff9b::/96`) + `PREF64` w RA + wyjątki DNS64 przy otwartym `ICMPv6 Type 2 PTB`.',
        addressingMatrix: [
          'Przydział GUA i ULA: Blok globalny 2001:db8:1000::/40 | EMEA 2001:db8:1000::/48 | Obiekt-1 2001:db8:1010::/56 (VLAN /64) | P2P /127 (RFC 6164) | OOB ULA fd00:100::/48',
          'NAT64 i DNS64: Standardowy NSP 64:ff9b::/96 (Pule C8300 QFP 198.51.100.128/26) | PREF64 RA Lifetime 1800s | Wykluczenia DNSSEC dla DNS64: corp.example.net',
          'Szkielet 6VPE: VPNv6 MP-BGP nad IPv4 Loopback0 10.250.0.1-20/32 (IPv4 LDP Next-Hop ::FFFF:10.250.0.x) | Rdzeń MPLS MTU 1540',
          'Onboarding i FHS: Wi-Fi/BYOD SLAAC A=1, O=1, RDNSS | Serwery przewodowe M=1, A=0 Stateful DHCPv6 | C9300 device-tracking limit address-count 6 | NDP cache interface-limit 500',
          'PMTUD i utwardzenie brzegu: Zezwól ICMPv6 Types 1,2,3,4,133-136 | Tunele ipv6 tcp adjust-mss 1340 | OSPFv3 RFC 7166 HMAC-SHA-256 Auth-Trailer'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA DUAL-STACK IPv6 + NAT64/DNS64 + 6VPE ===\n' +
          '  [IPv6-Only IoT/BYOD VLAN (SLAAC+RDNSS+PREF64)]       [Dual-Stack Campus VLAN]\n' +
          '                | C9300 (RA-Guard: host on access, router on uplink)\n' +
          '  +-------------+---------------------------------------------+\n' +
          '  |               CORE C9500 (OSPFv3 RFC 7166)                |\n' +
          '  +------+---------------------------------------------+------+\n' +
          '         | 6VPE (VPNv6 / IPv4 LDP, MPLS MTU 1540)      | Stateful NAT64 (64:ff9b::/96)\n' +
          '  [IPv4-Only MPLS P/PE]                         [C8300 QFP Edge + DNS64]\n' +
          '         |                                             |\n' +
          '  [Remote Site IPv6 VRF]                        [Legacy IPv4 SaaS / Apps]\n\n' +
          '=== LISTA KONTROLNA TESTÓW AKCEPTACYJNYCH I DOMEN AWARII (SIMULATED EVIDENCE) ===\n' +
          '1. Test RA-Guard i limitu NDP: wstrzyknięcie fałszywego RA (`fe80::dead:beef`) na porcie dostępowym `C9300` `Gi1/0/12` loguje `%FM-4-RAGUARD_DROP` (`show ipv6 nd raguard policy`), podczas gdy poprawne RA rdzenia płynnie przechodzą przez `Po1` (`device-role router`); `device-tracking` ogranicza dynamiczne adresy prywatne do `6` na port.\n' +
          '2. Test 6VPE i spójności PMTUD: `show bgp vpnv6 unicast all` rozwiązuje zdalny `2001:db8:1020::/64` przez `::FFFF:10.250.0.2` nad IPv4 LDP; `ping ipv6 2001:db8:1020::10 size 1500 df` przez tunel `1440B` zwraca `ICMPv6 Type 2 Packet-Too-Big (MTU 1440)`, a sesje TLS/SSH kończą się bez zacięcia.\n' +
          '3. Test Stateful NAT64 / PREF64: host IPv6-only rozwiązuje stary adres IPv4 `198.51.100.50` -> `64:ff9b::c633:6432`; `show nat64 translations` na `C8300` potwierdza translację w układzie QFP (`C9300` pozostaje wyłącznie tranzytem L2/L3).\n' +
          '4. Bezpieczny rollback: wyłączenie rozgłaszania RA (`ipv6 nd ra suppress all`) i wycofanie `64:ff9b::/96` cofa wskazane VLAN-y do awaryjnego trybu IPv4 w `<10 min` (`configure replace flash:pre-ipv6.cfg force`).'
      }
    }
  });

  Object.assign(root.pl.interviewPanels, {
    'cisco-rt-bgp-bestpath-wan-panel': {
      title: 'Principal · 13-etapowy wybór BGP Best Path, pułapki MED, Route Reflectory i Dual-ISP Hybrid TE',
      brief:
        'Podczas awarii WAN Dual-ISP + AWS Direct Connect router `EDGE-2` ustawia `LOCAL_PREF 300`, ale `CORE-1` nadal wysyła ruch przez `EDGE-1`; starsza trasa od jednego ISP wygrywa z niższym `MED` trzeciego ISP aż do resetu sesji BGP; Route Reflector ukrywa ścieżki zapasowe przed klientami; a ciche przecięcie za NTU operatora zostawia port optyczny `up/up`. Przedstaw 1-minutowy plan triażu i naprawy architektonicznej.',
      answer:
        'Sprawdź Step 0 przed analizą 13 kroków: jeśli `NEXT_HOP` z `EDGE-2` jest nieosiągalny w IGP/RIB na `CORE-1` (`show bgp ipv4 unicast <pfx>` nie ma flag `valid/best` lub brakuje `next-hop-self`), `LOCAL_PREF 300` jest całkowicie ignorowane! Następnie usuń odwrócenie `MED` zależne od kolejności nadejścia (`ISP-C` vs `ISP-A`/`ISP-B`), włączając `bgp deterministic-med` (zawsze) oraz `bgp always-compare-med` (jeśli celowo porównujesz różne sąsiednie ASN, lub steruj jawnie przez `LOCAL_PREF`). Za Route Reflectorami (`RR`) odbicie wyłącznie pojedynczego best path tłumi ścieżki zapasowe — wdróż `BGP Add-Path` (`RFC 7911`) + `BGP PIC Edge` (`bgp recursion host`), aby klienci utrzymywali wskaźniki awaryjne w FIB. Na koniec wyeliminuj ciche awarie za NTU operatora przez `BFD` (`300ms x 3`) na eBGP i `RFC 8326` `graceful-shutdown` (`65535:0`) do prac planowych, nigdy nie polegając na BGP `GR` przy fizycznym przerwaniu łącza.',
    },
    'cisco-rt-ospf-isis-lsdb-panel': {
      title: 'Principal · OSPF O>OIA>E1>E2, translatory FA/NSSA vs IS-IS DIS/TLV i szybki SPF',
      brief:
        'Dodanie szybkiego łącza międzyobszarowego `25G` nie przejmuje ruchu z wolnej ścieżki `1G`; obszar `NSSA` po migracji ze `Stub` stracił trasę domyślną; sąsiedztwo `IS-IS` po operatorskim QinQ wisi w `INIT`; a 4-węzłowy pierścień kwadratowy wykazuje `0%` pokrycia LFA fast-reroute. Rozłóż wszystkie cztery przyczyny i poprawki.',
      answer:
        'Przestrzegaj ścisłej hierarchii RFC 2328 / RFC 3101 przed kosztem: `O > O IA > Type-1 (E1, N1) > Type-2 (E2, N2)` — trasa wewnątrzobszarowa `O` `1G` (`cost 100`) ZAWSZE pokonuje międzyobszarową `O IA` `25G` (`cost 4`), a Type-1 (`E1`/`N1`) ZAWSZE wygrywa z Type-2 (`E2`/`N2`) niezależnie od kosztu całkowitego (przy dokładnym remisie RFC 3101 wybiera `Type-7 P=1 > Type-5`); ujednolić `auto-cost reference-bandwidth 1000000` (`1 Tbps`) i trzymaj kluczowy ruch wewnątrz jednego obszaru. W `NSSA`, w przeciwieństwie do `area X stub`, zwykłe `area X nssa` NIE wstrzykuje trasy domyślnej bez dopisania `default-information-originate` lub `area X nssa no-summary` (`Totally NSSA`), a translatorem `Type-7/5` zostaje ABR o najwyższym `RID` (`FA` musi być osiągalne!). Przy zwisie IS-IS w `INIT` na QinQ niemal zawsze winne jest `MTU` (dopełnianie `IIH` do `1497/1500B` nie przechodzi przez ciasne QinQ) — wyrównaj MTU fizyczne lub `clns mtu` i stosuj `isis network point-to-point` bez narzutu `DIS`. Wreszcie zwykły `IP-LFA` (`RFC 5286`) daje `0%` ochrony w symetrycznych kwadratowych pierścieniach — użyj `Remote-LFA` lub Segment Routing `TI-LFA` dla 100% pokrycia.',
    },
    'cisco-rt-redist-vrf-mpls-panel': {
      title: 'Principal · Pętle dwustronnej redystrybucji (170 vs 110), przeciek VRF-Lite i MPLS L3VPN/SR',
      brief:
        'Uruchomienie drugiego połączenia między DC `ASBR-2` z obustronną redystrybucją `EIGRP <-> OSPF` (lub dodanie drugiego huba SD-WAN `C8300` ze stykiem `OMP <-> OSPF`) wywołuje natychmiastową oscylację tras, a w `MPLS VPNv4` zdalne prefiksy widać w `show bgp vpnv4 unicast all`, lecz nie wchodzą do `VRF_CORP`. Zdiagnozuj i napraw oba problemy w 1 minutę.',
      answer:
        'Natychmiast rozpoznaj pułapkę odwrócenia AD: zewnętrzny `EIGRP` (`AD 170`) lub SD-WAN `OMP` (`AD 251`) przegrywa z `OSPF` (`AD 110`). Gdy `ASBR-1` wprowadzi prefiks EIGRP/OMP do OSPF, `ASBR-2` odbiera go z OSPF (`AD 110`), przedkłada OSPF nad EIGRP/OMP (`170`/`251`) i redystrybuuje z powrotem — napędzając ciągłą pętlę! Trwałą naprawą jest oznaczanie obu kierunków redystrybucji jednoznacznym `route tag` (i/lub BGP `SoO`: `EIGRP/OMP -> OSPF` tag `65110`, `OSPF -> EIGRP/OMP` tag `65120`) oraz bezwzględne odrzucanie własnych tagów na wejściu OBU `ASBR-1` i `ASBR-2` (podnoszenie zewnętrznego AD OSPF powyżej 170 stanowi jedynie barierę wtórną). W `MPLS L3VPN` trasy obecne w `show bgp vpnv4 unicast all`, lecz nieobecne w `show ip route vrf VRF_CORP` wskazują na niezgodność `Route-Target import` na odbierającym PE albo przerwany tunel `LDP`/`SR` do `/32` `Loopback` zdalnego PE (`show mpls forwarding-table` / `inaccessible` next-hop).',
    },
    'cisco-rt-mcast-qos-panel': {
      title: 'Senior · Multicast RPF/Anycast-RP MSDP, Catalyst 2P6Q3T vs HQoS i triaż mikrowybuchów',
      brief:
        'Grupa OT/wideo wisi w `(*, 239.10.20.50)` z `RPF nbr 0.0.0.0` (a sesja MSDP jest `Up` przy pustym `sa-cache`), podczas gdy na `Catalyst 8300` łącze `200 Mbps` Metro-E masowo gubi głos Teams/VoIP mimo zerowych zrzutów w `show policy-map interface`. Rozdziel i usuń obie usterki.',
      answer:
        'Oddziel usterkę RPF/MSDP od ślepoty na poliser operatora: (1) `RPF nbr 0.0.0.0` dowodzi braku ścieżki unicast z włączonym PIM do źródła/RP (`show ip rpf <src>` + sprawdź `ip pim sparse-mode` na właściwym interfejsie ECMP, odrzucenia `TTL=1` albo brak `ip multicast multipath`); gdy MSDP jest `Up`, lecz `sa-cache` jest pusty, zweryfikuj identyczne `ip pim rp-address` na wspólnym Anycast-RP `/32` (`10.250.250.1`), użycie unikalnych `/32` per rdzeń dla `connect-source Loopback0` (NIGDY adresu Anycast!) oraz poprawność RPF do sąsiada MSDP. (2) Na łączu `200 Mbps` dostarczonym portem `1G` komenda `show policy-map` wykazuje `0` strat, bo `C8300` wysyła pakiety z pełną prędkością `1 Gbps` prosto w poliser `200M` operatora, który po cichu zrzuca ruch `EF`! Zamknij podrzędną politykę LLQ wewnątrz nadrzędnej polityki `QFP HQoS` ze `shape average 188000000` (`~94%` CIR jako margines na FCS/QinQ/IPsec), a strojenie `qos queue-softmax-multiplier` w `2P6Q3T` rezerwuj dla kampusowych mikrowybuchów `25G->1G`.',
    },
    'cisco-rt-ipv6-fhrp-bfd-panel': {
      title: 'Senior · IPv6 PMTUD/RA-Guard/NAT64, asymetryczny BFD, HSRPv2 Preempt i <300ms HA',
      brief:
        'Po włączeniu IPv6 FHS i rygorystycznej zapory WAN sesje SSH/TLS po IPv6 zawisają po uzgodnieniu; telefony Android nie przyjmują `M=1, A=0` DHCPv6; `NAT64` nie działa na `C9300`; `BFD Echo` niestabilnie spada przez zaporę; a podstawowy przełącznik `HSRPv2` odcina VLAN na 40 sekund zaraz po restarcie. Rozwiąż wszystkie pięć problemów.',
      answer:
        'Usuń wszystkie pięć defektów po kolei: (1) zawieszanie SSH/TLS po uścisku dłoni to klasyczne blokowanie `ICMPv6 Type 2 (Packet-Too-Big)` (`RFC 8200` zabrania routerom fragmentacji w locie!), a dodatkowo upewnij się, że na uplinkach `ipv6 nd raguard` ma rolę `device-role router` (nie `host`, co wycina poprawne RA w całym VLAN); (2) Android NIE obsługuje Stateful DHCPv6-only (`M=1, A=0`), więc w sieciach BYOD/Wi-Fi włącz `SLAAC (A=1) + RDNSS (RFC 8106)`; (3) `Catalyst 9300` nie posiada sprzętowego QFP Stateful `NAT64` — osadź `64:ff9b::/96` na `Catalyst 8300`/`ASR1K` (`QFP`) z `PREF64`/`464XLAT` i wykluczeniami DNSSEC; (4) `BFD Echo` odbija własny adres IP jako źródło i cel przez płaszczyznę danych sąsiada, przez co `uRPF`/zapory/ICMP-check go blokują — wyłącz `no bfd echo`, przechodząc na czysty `BFD Async`; oraz (5) `HSRPv2` przejmujący rolę Active natychmiast po starcie przed zbieżnością OSPF/BGP/CEF na SVI wywołuje blackhole — zawsze stosuj `standby <grp> preempt delay minimum 120` (lub `reload 120`) wraz ze śledzeniem uplinków.',
    },
    'cisco-rt-forwarding-cef-panel': {
      title: 'Architect · Ścieżka RIB/FIB/CEF w sprzęcie, LPM przed AD, Strict uRPF i migracja rdzenia L2->L3',
      brief:
        'Wyjaśnij, dlaczego (1) `show ip route` wygląda poprawnie, gdy `C9500` zrzuca pakiety (`FED`/`AOM`); (2) statyczny `ip route 10.80.0.0/16 198.51.100.1` (`AD 1`) przegrywa z trasą `iBGP` `/24` (`AD 200`); (3) włączenie `Strict uRPF` psuje dwuoperatorski brzeg Dual-ISP; oraz (4) nie da się zmigrować jednego rozciągniętego `VLAN 20` (`10.20.0.0/24`) z 6 szaf do L3 routed access po jednej szafie w weekend bez zmiany adresacji IP.',
      answer:
        'Przedstaw odpowiedź na poziomie Architect: (1) na `Catalyst 9500` (`UADP`) tablica `IOSd` RIB trafia przez `CEF` FIB -> `AOM` -> `FED` do pamięci/TCAM układu ASIC; szukaj `pending-issue` w `show platform software fed switch active aom summary` oraz stanów `drop`/`glean`/niepełnego adjacency w `show ip cef <pfx> detail` (`C8300` diagnozuje się komendą `show platform hardware qfp active feature cef`). (2) Mechanizm przekazywania ZAWSZE wykonuje **Longest Prefix Match (LPM)** wśród tras obecnych w tablicy PRZED porównaniem **Administrative Distance (`AD`)** (`AD` rozstrzyga wyłącznie przy równej długości maski) — dlatego `/24` (`iBGP AD 200`) zawsze wygrywa z `/16` (`Static AD 1`). (3) `Strict uRPF` wymaga zgodności interfejsu wejściowego z najlepszą ścieżką wyjściową FIB do adresu źródła, odrzucając poprawne pakiety asymetryczne w Dual-ISP — na brzegu multihomed stosuj `Loose uRPF` (`reachable-via any`) + `RTBH`, rezerwując `Strict uRPF` dla jednodomowych portów dostępowych. (4) Klasyczny L3 routed access kończy SVI `VLAN 20` lokalnie w każdej szafie; rozciągnięcie jednej podsieci `10.20.0.0/24` ponad trasowanymi łączami L3 bez re-IP powoduje nakładanie się tras `/24`, chyba że wdrożysz nakładkę `EVPN/VXLAN` (pamiętając, że `C9300 Network Essentials` obsługuje jedynie stub/jednoobszarowy OSPF, zaś EVPN/wielo-VRF wymaga `Network Advantage`).',
    }
  });
})();
