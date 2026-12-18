// Batch 5A Stream 5 Deep Localization:
// Ukrainian (uk) and Polish (pl) overlays safely merged via Object.assign / ??= for:
// - Architecture Assignment #9 (arch-cisco-c9500-campus-modernization)
// - Migration Project #9 (mig-cisco-2000switch-50site-campaign)
// - Flawed Configuration Review #6 (cfg-rev-cisco-xfsu-svl-fhs)
// - 6 Timed Cisco Expert Mock Interview Panels (root.uk.interviewPanels & root.pl.interviewPanels)
// Preserves all CLI commands, IOS-XE syntax, interface names, and protocol acronyms in canonical English.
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

  root.uk.academyProjects ??= {};
  root.uk.academyProjects.architectureAssignments ??= {};
  root.uk.academyProjects.migrationProjects ??= {};
  root.uk.academyProjects.configReviews ??= {};
  root.uk.interviewPanels ??= {};

  root.pl.academyProjects ??= {};
  root.pl.academyProjects.architectureAssignments ??= {};
  root.pl.academyProjects.migrationProjects ??= {};
  root.pl.academyProjects.configReviews ??= {};
  root.pl.interviewPanels ??= {};

  Object.assign(root.uk.academyProjects.architectureAssignments, {
    'arch-cisco-c9500-campus-modernization': {
      title: 'Капстоун модернізації кампусного ядра: Legacy Dual-Box Core -> 2x Catalyst 9500-48Y4C SVL (з альтернативою Routed L3 ECMP)',
      roleFocus: 'Principal Cisco Campus Network Architect · Catalyst 9500-48Y4C та IOS-XE 17.15',
      businessDrivers:
        'Замінити застаріле двоблочне кампусне ядро (класу 4500/6500 VSS або HSRP/STP ядро), що обслуговує 24 шафи доступу IDF (~2 200 кінцевих пристроїв, точки Wi-Fi 6E/7, VoIP, серверні стійки та OT-комірки), парою комутаторів Cisco Catalyst 9500-48Y4C під керуванням IOS-XE 17.15 у режимі Install (ліцензія Network Advantage, ASIC UADP 3.0). Усунути вузькі місця active/standby HSRP та заблоковані Spanning-Tree аплайнки, водночас задокументувавши альтернативне рішення Routed L3 ECMP Core без спільної площини керування.',
      requirements: [
        'Базова специфікація основного ядра: розгорнути 2x Cisco Catalyst `C9500-48Y4C` (`48x 1/10/25G SFP28` + `4x 40/100G QSFP28`, ASIC UADP 3.0, резервовані блоки живлення від незалежних вводів A/B) на `IOS-XE 17.15` у режимі `Install` (`boot system flash:packages.conf`, ліцензія `Network Advantage`). Задати детермінований пріоритет вибору StackWise Virtual (`switch 1 priority 15`, `switch 2 priority 14`), `stackwise-virtual domain 20` і зарезервувати `VLAN 4094` глобально під SVL IPC.',
        'Точний розподіл портів і фізичне рознесення кабелів: виділити `HundredGigE1/0/49-50` та `HundredGigE2/0/49-50` (логічний бандл 200G `stackwise-virtual link 1`) різними темними оптичними трасами; виділити `TwentyFiveGigE1/0/47-48` і `TwentyFiveGigE2/0/47-48` як прямі point-to-point лінки Fast Hello DAD (`stackwise-virtual dual-active-detection`) без проміжних L2-комутаторів, клієнтського трафіку та помилкових тверджень про BFD DAD; призначити `1/0/1-24` і `2/0/1-24` під симетричні LACP `mode active` MEC-аплайнки до IDF `C9300`/`C9300X` (плюс опційний ePAgP DAD trust на сумісному Cisco MEC), `1/0/25-32` і `2/0/25-32` під серверні/СГД LACP-транки, `1/0/33-38` і `2/0/33-38` під транзитні SVI/L3 до Active/Passive NGFW HA, `1/0/39-40` і `2/0/39-40` під WAN/SD-WAN Edge, `1/0/41-46` резерв/SPAN/лаб та `Mgmt0` (`VRF Mgmt-intf`) під ізольований OOB SSH/TACACS+/gNMI/Syslog.',
        'Конвергенція маршрутизації та усунення HSRP (варіант SVL): термінувати кампусні SVI для Corp, Voice, Wi-Fi, Guest і Printers безпосередньо на єдиному логічному ядрі SVL, прибравши таймери HSRP/VRRP та асиметрію ARP резервного шлюзу; налаштувати піринг у бік NGFW HA (`AS 65200`) і WAN Edge (`AS 65300`) через `OSPF Area 0` (`network point-to-point`, `BFD 100ms x 3`, `nsf cisco`) або `eBGP` (`AS 65100`) з привʼязкою до `Loopback0`.',
        'Явна альтернативна архітектура — Routed L3 Core Option (L3 ECMP / OSPF / BGP + нуль спільної control plane): описати повну альтернативу, де `CORE-1` і `CORE-2` працюють як два повністю незалежні вузли IOS-XE 17.15 (`no stackwise-virtual`) з маршрутизованими `/31` лінками (`10.252.x.y/31`) до стеків IDF `C9300`/`C9300X` (вимагає `Network Advantage` на IDF для повноцінного OSPF/BGP routed access). Порівняти радіус ураження спільної control plane, послідовні оновлення без ISSU, обмеження розтягування L2 та ліцензування IDF.',
        'Гігієна L2/L1 та First-Hop Security: закріпити `MSTP` (або `Rapid-PVST+` із детермінованим пріоритетом ядра `4096`), `Root Guard` на транках до IDF, `UDLD aggressive` на всіх оптичних парах, `lacp rate normal` на лінках із xFSU/ISSU, а також `DHCP Snooping` + `DAI` + `IPSG` у шафах доступу з явними статичними ARP ACL винятками для OT/PLC без DHCP.'
      ],
      constraints: [
        'Апаратні та програмні правила Catalyst 9000 SVL в IOS-XE 17.15: порти `1G`, breakout-кабелі та мідні трансивери `SFP-10G-T-X` НЕ підтримуються як учасники SVL; лінки Fast Hello DAD МАЮТЬ бути прямими фізичними Ethernet-зʼєднаннями між Switch 1 і Switch 2 (без проміжного L2-комутатора й без заяв про BFD DAD на Catalyst 9000); `VLAN 4094` мусить бути зарезервований на `C9500-48Y4C`.',
        'Фізичне розділення трас: категорично заборонено прокладати оптоволокно `Hu1/0/49-50` SVL і `Twe1/0/47-48` Fast Hello DAD в одному стояку або касеті — одночасний обрив усіх SVL і всіх DAD призведе до невиявленого dual-active split-brain.',
        'Дисципліна вікон обслуговування та оновлень: вікна cutover обмежені 2 годинами з відкатом `<30 хв`; оновлення SVL-ядра виконуються 3-кроково `install add ...` -> `install activate issu` -> перевірка -> `install commit` (`<200 ms` перемикання SSO), тоді як альтернатива Routed L3 ECMP дозволяє незалежні почергові холодні оновлення без ризику спільної control plane.'
      ],
      deliverables: [
        'Architecture Decision Record (ADR) із порівнянням основного `2x C9500-48Y4C SVL` та альтернативного `2x C9500-48Y4C Routed L3 ECMP` за радіусом відмови, ліцензуванням IDF (`Network Essentials` проти `Network Advantage`), потребами L2 MEC серверів, часом збіжності та циклом оновлень.',
        'Точна карта портів `C9500-48Y4C` (`1/0/1-50` і `2/0/1-50` + `Mgmt0`), специфікація оптики SKU/DOM та схема фізичного рознесення темного волокна.',
        'Повна матриця IPAM, VLAN (із зарезервованим `VLAN 4094` IPC), SVI/Anycast проти `/31` P2P адресації, план OSPF+BFD / eBGP та процедура виведення HSRP.',
        'Runbook доменів відмов і приймальних випробувань: розрив одного 100G SVL, ізоляція всього SVL із переходом у DAD Recovery Mode, відмова плеча IDF LACP MEC, перемикання NGFW HA та порівняльне випробування `/31` у Routed L3 ECMP.'
      ],
      gradingRubric: [
        {
          criterion: 'Точність конфігурації C9500-48Y4C SVL і розподілу портів',
          weight: '30%',
          expectation: 'Коректно розміщує `Hu1-2/0/49-50` на рознесених трасах 100G SVL, `Twe1-2/0/47-48` на прямих Fast Hello DAD (без проміжного комутатора та BFD DAD), резервує `VLAN 4094`, уникає `1G`/`SFP-10G-T-X`/breakout та симетрично ділить MEC до IDF, серверів і NGFW.'
        },
        {
          criterion: 'Конвергенція маршрутизації та ліквідація HSRP',
          weight: '25%',
          expectation: 'Чисто виводить HSRP/VRRP на SVI у SVL, налаштовує `OSPF Area 0` (`point-to-point`) + `BFD` (`100ms x 3`) і `eBGP` до NGFW HA/WAN, закріплює STP Root (`4096`) + `Root Guard` + `UDLD aggressive` і `lacp rate normal`.'
        },
        {
          criterion: 'Глибина альтернативи Routed L3 ECMP і ADR',
          weight: '25%',
          expectation: 'Пропонує реалістичний проєкт Routed L3 ECMP із незалежними control plane (`/31` P2P лінки, `C9300` `Network Advantage` L3 access, OSPF/BGP ECMP, серійні оновлення без спільного ризику) та чесним порівнянням проти SVL.'
        },
        {
          criterion: 'Безпека cutover, телеметрія та валідація',
          weight: '20%',
          expectation: 'Вимагає `IOS-XE 17.15` у режимі `Install` (`packages.conf`), ізоляцію `VRF Mgmt-intf`, чіткі тригери відкату `<30 хв` та відтворювані перевірки `Simulated evidence` для SVL, DAD і ECMP.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Основний проєкт (`2x C9500-48Y4C SVL`, `IOS-XE 17.15` `Install`, `Network Advantage`): Switch 1 (`priority 15`) і Switch 2 (`priority 14`) формують `stackwise-virtual domain 20` поверх 2x рознесених 100G-лінків (`Hu1/0/49-50` <-> `Hu2/0/49-50`, 200G), захищених 2x прямими 25G-лінками Fast Hello DAD (`Twe1/0/47-48` <-> `Twe2/0/47-48`) і опційним ePAgP DAD trust на сумісному Cisco MEC із резервом `VLAN 4094` під IPC. Єдині SVI прибирають HSRP, а northbound `OSPF Area 0` + `BFD` (`100ms x 3`) та `eBGP` (`AS 65100`) зʼєднують ядро з Active/Passive NGFW (`AS 65200`) і WAN (`AS 65300`). Альтернативний проєкт Routed L3 ECMP: відключити SVL (`CORE-1` `AS 65101`, `CORE-2` `AS 65102`), прокласти маршрутизовані `/31` (`10.252.x.y/31`) до стеків IDF `C9300`/`C9300X` з `Network Advantage` і локальними SVI (або EVPN), повністю усуваючи спільний ризик багів/перезавантажень IOS-XE і split-brain ціною відмови від крос-шасійного L2 MEC.',
        addressingMatrix: [
          'Карта портів C9500-48Y4C (кожне шасі 1 і 2): 1-24 IDF MEC (SFP28/SFP+) | 25-32 Сервери/СГД MEC | 33-38 Транзит NGFW HA | 39-40 WAN/SD-WAN | 41-46 Резерв/SPAN | 47-48 Прямі Fast Hello DAD (Twe) | 49-50 100G SVL (Hu) | Mgmt0 OOB (VRF Mgmt-intf)',
          'Керування SVL і ліцензії: Domain 20 | Switch 1 Prio 15 / Switch 2 Prio 14 | IOS-XE 17.15 Install (packages.conf) | Network Advantage | VLAN 4094 Зарезервовано під IPC',
          'Кампусні SVI у SVL (без HSRP): Corp VLAN 10-49 (10.10.10.0/24 - 10.10.49.0/24) | Voice VLAN 60 (10.10.60.0/23) | Wi-Fi VLAN 80 (10.10.80.0/22) | Server/Storage VLAN 200 (10.20.10.0/24) | OT-Cell VLAN 300 (10.30.20.0/24 за NGFW)',
          'Northbound транзит і ASN (SVL): Loopback0 10.250.0.1/32 | NGFW Transit 10.251.10.0/29 та 10.251.10.8/29 | Core AS 65100 <-> NGFW AS 65200 <-> WAN AS 65300 (OSPF Area 0 + BFD 100ms x 3)',
          'Альтернатива Routed L3 ECMP Core: CORE-1 Lo0 10.250.0.1/32 (AS 65101) і CORE-2 Lo0 10.250.0.2/32 (AS 65102) | IDF-1..24 /31 лінки 10.252.1.0/31 - 10.252.1.94/31 | IDF Lo0 10.250.1.1-24/32 (OSPF/eBGP ECMP, нуль SVL/DAD)',
          'Позасмуговий OOB (VRF Mgmt-intf): 10.254.0.0/24 (CORE-1 .11, CORE-2 .12, OOB Console .5, ISE/TACACS+/gNMI .20-.25)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ ТА РОЗПОДІЛ ПОРТІВ C9500-48Y4C SVL ===\n' +
          '      [WAN-CORE AS 65300]           [NGFW-HA AS 65200]\n' +
          '        | Te/Twe39-40 |               | Twe33-38 |\n' +
          '   +----+-------------+---------------+----+        +-----------------------------------------+\n' +
          '   |       CORE-1 (C9500-48Y4C, Prio 15)   |        | Порівняння SVL vs Routed L3 ECMP        |\n' +
          '   +--+------------+--------------------+--+        |-----------------------------------------|\n' +
          '      | Hu1/0/49   | Hu1/0/50           | Twe1/0/   | SVL: 1 Control Plane, L2 MEC, ISSU, DAD |\n' +
          '      | (Path A)   | (Path B)           | 47-48     | L3 ECMP: 2x CP, Без DAD, /31 P2P,       |\n' +
          '      | 100G SVL   | 100G SVL           | FastHello | Серійні апгрейди, IDF Network Advantage |\n' +
          '   +--+------------+--------------------+--+        +-----------------------------------------+\n' +
          '      | Hu2/0/49   | Hu2/0/50           | Twe2/0/47-48 (ЛИШЕ прямі P2P; без комутатора/BFD)\n' +
          '   +--+------------+--------------------+--+\n' +
          '   |       CORE-2 (C9500-48Y4C, Prio 14)   |  (VLAN 4094 IPC | Mgmt0 VRF Mgmt-intf)\n' +
          '   +----+-------------+---------------+----+\n' +
          '        | 1/0/1-24    | 2/0/1-24      |\n' +
          '        +------+------+--------+------+\n' +
          '               | LACP MEC Po1..24 |\n' +
          '           [24x C9300/C9300X IDF Stacks]\n\n' +
          '=== ЧЕКЛІСТ ПРИЙМАЛЬНИХ ТЕСТІВ (SIMULATED EVIDENCE) ===\n' +
          '1. Обрив одного 100G SVL (`Hu1/0/49` shut): `show stackwise-virtual link` показує `Hu1/0/49` Down і `Hu1/0/50` Up; `show switch` утримує `Active/Standby` без SSO-перемикання й розпаду LACP.\n' +
          '2. Обрив усього бандлу SVL (обидва `Hu1/0/49-50` shut при живих `Twe1/0/47-48` Fast Hello DAD): Switch 2 перебирає `Active`; Switch 1 переходить у `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` і вимикає клієнтські порти (`0` дублікатів ARP шлюзу). Відновлення `Hu1/0/49-50` запускає Recovery Reload для повернення Switch 1 у `STANDBY HOT`.\n' +
          '3. Конвергенція IDF LACP MEC і NGFW: вимкнення `Twe1/0/1` переводить трафік IDF локально на `Twe2/0/1` за `<250 ms` (`lacp rate normal` захищає від таймауту при ISSU); відмова Active NGFW зводить `OSPF+BFD (100ms x 3)` за `<300 ms`.\n' +
          '4. Перевірка альтернативи Routed L3 ECMP: вимкнення `/31` аплайнка на `CORE-1` перенаправляє всі 24 IDF `C9300` через `CORE-2` ECMP за `<300 ms` із нульовим впливом на control plane при холодному перезавантаженні `CORE-1`.'
      }
    }
  });

  Object.assign(root.uk.academyProjects.migrationProjects, {
    'mig-cisco-2000switch-50site-campaign': {
      title: 'Міжнародна кампанія життєвого циклу прошивок IOS-XE: 50 майданчиків, 2 000 комутаторів Catalyst 9200/9300/9500',
      sourcePlatform: 'Catalyst 9200/9200L, 9300/9300L/9300X та 9500/9500X (суміш IOS-XE 16.12/17.3/17.6/17.9 Bundle та Install)',
      targetPlatform: 'Уніфікований рекомендований IOS-XE 17.15 LTS Install Mode (packages.conf) + узгоджений ROMMON/FPGA',
      scopeAndRisk:
        'Провести оновлення ~2 000 комутаторів Catalyst у 50 міжнародних офісах і цілодобових європейських заводах (24/7) до єдиного базового релізу IOS-XE 17.15 Install Mode. Головні ризики кампанії: хибне очікування безшовності xFSU/ISSU на всіх моделях (`C9200` підтримує лише холодний Install-перезапуск; `C9300` `activate xfsu` вимагає проходження `show xfsu eligibility` і RSTP/MSTP без холодних циклів FPGA; `C9500` ISSU працює ЛИШЕ у парах SVL і не діє на поодиноких ядрах), вичерпання flash при переході з Bundle у Install, дрейф Smart Licensing/CSSM, перевантаження WAN при передачі образів та виробничі вікна заморозки OT кілець REP/MRP.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'Аудит парку, гігієна Flash/Boot-var, перевірка xFSU Eligibility та регіональний стейджинг',
          scope: 'Автоматизована класифікація, SHA-512 дзеркала та перевірка OOB-консолей',
          steps: [
            'Виконати read-only обстеження Python/Netmiko + Catalyst Center на всіх 2 000 комутаторах, класифікувавши кожне шасі за реальним методом платформи: `C9200` (холодний Install Reload), `C9300` (`activate xfsu commit` або холодний reload за невідповідності), `C9500 SVL` (`activate issu`) або `C9500 Standalone` (холодний Install Reload).',
            'Усунути перешкоди на кожному члені стеку: перевести застарілий `.bin` Bundle у Install mode (`packages.conf`), прибрати `boot manual`, виконати `install remove inactive` для забезпечення `>=1.6 GB` вільного місця на КОЖНОМУ `flash-1..8:`, перевірити `show xfsu eligibility` на C9300 (замінивши `802.1D pvst` на `rapid-pvst`/`mst`) і звірити Smart Licensing (`show license summary`).',
            'Розмістити перевірені за SHA-512 образи `cat9k_iosxe.17.15.xx.SPA.bin` і `cat9k_lite_iosxe.17.15.xx.SPA.bin` на **регіональних SCP/HTTP-дзеркалах** (Франкфурт, Ешберн, Сінгапур), заздалегідь завантажити пакети в flash (`install add file ...` без активації) та перевірити доступ до Out-of-Band (`OOB`) LTE/серійних консолей на всіх 50 обʼєктах.'
          ],
          exitCriteria: '100% із 2 000 комутаторів класифіковані за платформенним методом, переведені на `INSTALL` boot mode, мають `>=1.6 GB` на кожному члені стеку, локально перевірений SHA-512 `.bin` та робочу OOB-консоль.'
        },
        {
          wave: 'Wave 1',
          name: 'Валідація на апаратному Lab Twin та пілотні IT-офіси Canary (майданчики 1–4)',
          scope: 'Вимірювання таймінгів ROMMON/FPGA, тренування відкату та 7-денний soak',
          steps: [
            'Виміряти точні таймінги оновлення й відкату на стенді-двійнику (`C9200L`, `C9300-48UXM`, `C9500-48Y4C SVL`), зафіксувавши переходи версій, які примусово запускають холодний цикл живлення ROMMON/FPGA попри `activate xfsu`.',
            'Оновити 4 некритичні IT/інженерні офіси (`~120` комутаторів) у вечірній час: `C9200` через холодний `install add ... activate commit`, сумісні `C9300` через `activate xfsu commit` ТІЛЬКИ після `show xfsu eligibility`, а `C9500 SVL` поетапно (`install add` -> `install activate issu` -> перевірка SSO/SVL -> `install commit`).',
            'Провести обовʼязковий **7-денний моніторинг (soak)** на пілотних офісах: контроль витоків памʼяті, стабільності 802.1X EAP-TLS CoA, живлення PoE+ AP/камер, LACP і лічильників OSPF/BGP.'
          ],
          exitCriteria: 'Усі 4 canary-майданчики безперебійно відпрацювали 7 діб без втрати членів стеку, збоїв PoE/NAC та із задокументованим часом відкату.'
        },
        {
          wave: 'Wave 2',
          name: 'Стандартні багатоповерхові корпоративні офіси (майданчики 5–36, обмежені регіональні хвилі)',
          scope: 'До 4 незалежних майданчиків за ніч із чесними MOP-шаблонами та Stop Criteria',
          steps: [
            'Проводити регіональні хвилі (`<=4` офіси за ніч у різних часових поясах, ніколи не обʼєднуючи сайти зі спільним WAN/ISE хабом) за формалізованими per-site MOP, що чітко розрізняють холодний перезапуск C9200, дозволений xFSU C9300 та поетапний ISSU на C9500 SVL.',
            'За 5 хвилин після активації проганяти автоматичну звірку до/після: `show switch` (серійники та статус `Ready`), `show version` `INSTALL`, `show etherchannel summary` `(P)`, `show power inline`, кількість сесій `show authentication sessions` і `show ip ospf/bgp summary`.',
            'Застосовувати жорсткі **Stop Criteria**: втрата члена стеку, падіння >10% PoE/NAC через 10 хв або розпад LACP миттєво зупиняють майданчик (запуск відкату); повторення одного дефекту IOS-XE на >=2 майданчиках зупиняє всю глобальну кампанію до RCA від Cisco TAC.'
          ],
          exitCriteria: '32 корпоративні офіси стабільно працюють на зафіксованому `IOS-XE 17.15` Install Mode зі 100% паритетом портів, PoE, LACP та NAC.'
        },
        {
          wave: 'Wave 3',
          name: 'Цілодобові європейські заводи (24/7) та вікна заморозки OT REP/MRP (майданчики 37–50)',
          scope: 'Планові зупинки цехів, локальні RMA-запаси та фінальне закриття',
          steps: [
            'Оновлювати 14 критичних заводів виключно у погоджені квартальні зупинки або недільні технологічні вікна за підписом керівника виробництва, дотримуючись вікон збіжності промислових кілець **REP / MRP** і забезпечуючи присутність інженера на місці з серійною консоллю, FAT32 USB (`cat9k_*.bin`) та готовими холодними RMA-підмінами.',
            'Спершу оновлювати ядра `C9500 SVL` через 3-кроковий `install activate issu` (перевіривши `STANDBY HOT` і `show stackwise-virtual link` до `install commit`), а потім послідовно сегмент за сегментом IDF/OT-кілець (ніколи не перезавантажувати резервовані плечі A/B однієї OT-комірки одночасно).',
            'Після 14-денної стабілізації виконати `install remove inactive` для звільнення flash, перевірити звітність Smart Licensing CSSM, зафіксувати конфіги в Git і закрити кампанію.'
          ],
          exitCriteria: 'Усі 2 000 комутаторів на 50 майданчиках працюють на зафіксованому `IOS-XE 17.15` Install Mode з узгодженим ROMMON/FPGA; нуль Bundle-залишків; 14-денна перевірка заводів зелена.'
        }
      ],
      verificationGates: [
        'Gate 1 (Гігієна Flash і Boot): `show version | include Installation mode` == `INSTALL`, `show boot` вказує ЛИШЕ на `flash:packages.conf` (`Manual Boot: no`), а кожен член стеку `dir flash-X:` має `>=1.6 GB` вільного місця до активації.',
        'Gate 2 (Чесна платформенна сумісність): `show xfsu eligibility` має статус `Eligible` перед кожним C9300 xFSU; `show redundancy` підтверджує `STANDBY HOT` + `show stackwise-virtual link` `Up` перед кожним C9500 SVL ISSU.',
        'Gate 3 (Ворота фіксації Commit): при поетапному C9500 SVL ISSU (та поетапних Install-оновленнях) команда `install commit` виконується ТІЛЬКИ після підтвердження 100% членів `Ready`, LACP `(P)`, PoE-навантаження та сусідств OSPF/BGP.'
      ],
      rollbackPlan:
        'Для поетапного C9500 SVL ISSU до виконання `install commit` застосувати `install abort issu` для чистого повернення попередньої версії. Для C9200/C9300 до commit (або в межах таймера авто-відкату) виконати `install rollback to committed`; після commit — контрольований даунгрейд через `install add file flash:<old-golden>.bin activate commit`, або завантаження застряглого в ROMMON шасі з локального FAT32 USB (`boot usbflash0:...`) чи заміна на підготовлений локальний RMA-резерв (`<30 хв` RTO).',
      commonFailureTraps: [
        'Обіцянка «нульового простою xFSU/ISSU» для всього парку — ігнорування того, що C9200 завжди виконує холодний перезапуск, одиночний C9500 також перезавантажується холодно, а C9300 xFSU переходить у холодний цикл через `802.1D pvst` чи обовʼязкове оновлення FPGA/ROMMON.',
        'Очищення flash лише на Switch 1, через що `flash-2..8:` переповнюються й `install add` обривається посеред нічного вікна.',
        'Виклик однорядкового `activate commit` на ядерних парах C9500 SVL або передчасний `install commit`, що позбавляє команду рятівного `install abort issu` до перевірки LACP і маршрутизації.'
      ]
    }
  });

  Object.assign(root.uk.academyProjects.configReviews, {
    'cfg-rev-cisco-xfsu-svl-fhs': {
      title: 'Аудит конфігурації Catalyst 9500 SVL, готовності C9300 xFSU та промислового First-Hop Security',
      vendorPlatform: 'Cisco Catalyst 9500 SVL та Catalyst 9300 Access (IOS-XE 17.15)',
      businessContext:
        'Передпродакшн-ревʼю комбінованої зміни на ядрі C9500-48Y4C SVL + стеку доступу IDF C9300 для підготовки цехового офісу до оновлень xFSU/ISSU, резервованих SVL аплайнків та DHCP Snooping / Dynamic ARP Inspection (DAI) зі статичними PLC Siemens (`10.30.20.50` MAC `001b.1b22.3344` у `VLAN 30`).',
      defectsAnalysis: [
        {
          defect: 'Дефект 1 (Bundle-режим `.bin` у boot var + `boot manual` блокують xFSU/ISSU)',
          impact: 'Вказівка `boot system` на `cat9k_iosxe.17.15.02.SPA.bin` запускає застарілий Bundle mode замість Install mode (`flash:packages.conf`), блокуючи як `activate xfsu` на C9300, так і `activate issu` на C9500 SVL, а `boot manual` залишає комутатор у запрошенні ROMMON `switch:` після будь-якого зникнення живлення.'
        },
        {
          defect: 'Дефект 2 (Непідтримуваний одиночний 1G-лінк SVL і відсутній прямий Fast Hello DAD / хибний DAD через комутатор-BFD)',
          impact: 'Порти 1G (а також `SFP-10G-T-X` та breakout-кабелі) НЕ підтримуються для StackWise Virtual (потрібна оптика/DAC `10G/25G/40G/100G`), один лінк SVL не має резервування, а Catalyst 9000 SVL НЕ підтримує BFD DAD або Fast Hello DAD через проміжний комутатор IDF — це гарантує split-brain.'
        },
        {
          defect: 'Дефект 3 (`channel-group 10 mode on` навпроти LACP + стандартний пріоритет `1`)',
          impact: 'Ядро `Po10` налаштоване в статичний `mode on`, тоді як нижній C9300 працює в LACP `mode active`, що зриває узгодження LACP PDU (лишаючи порти заблокованими/розбалансованими або спричиняючи петлі при розриві SVL). Залишення пріоритету `1` на обох шасі робить вибір Active непередбачуваним.'
        },
        {
          defect: 'Дефект 4 (Застарілий режим `802.1D pvst` блокує xFSU на C9300 + відсутні `portfast`/`bpduguard`)',
          impact: '`spanning-tree mode pvst` (`802.1D`) прямо провалює `show xfsu eligibility` на Catalyst 9300 (змушуючи до холодного перезавантаження та затримок 30–50с STP), а порт `Gi1/0/5` без `spanning-tree portfast` і `bpduguard enable` відкритий для перехоплення кореня стороннім мостом.'
        },
        {
          defect: 'Дефект 5 (`ip dhcp snooping` вставляє Option 82 без `no information option`, а DAI блокує статичні PLC)',
          impact: 'IOS-XE типово вмикає вставку DHCP Option 82 (`ip dhcp snooping information option`); на L2-комутаторі доступу з `giaddr 0.0.0.0` верхні DHCP-сервери/ретранслятори відкидають клієнтські DISCOVER без `no ip dhcp snooping information option`. Водночас `ip arp inspection vlan 30` відкидає 100% ARP-пакетів статичного PLC `10.30.20.50`, бо він не має запису в DHCP snooping і відсутній статичний `arp access-list` (`ip arp inspection filter ... static`).'
        },
        {
          defect: 'Дефект 6 (`lacp rate fast` на аплайнках xFSU/ISSU викликає транзієнтний розпад Port-Channel)',
          impact: '`lacp rate fast` задає 3-секундний (3x 1s) таймаут LACP PDU. Під час швидкого перезапуску control plane `xFSU` на IOS-XE 17.15 або перемикання SVL ISSU (>3 с паузи CPU) зустрічний комутатор фіксує таймаут LACP і викидає учасників бандлу (`%EC-5-LACP_TIMEOUT`), створюючи втрату пакетів.'
        }
      ]
    }
  });

  Object.assign(root.uk.interviewPanels, {
    'cisco-hw-asics-panel': {
      title: 'Principal · Апаратна архітектура Catalyst 9200–9600, UADP/Q200, TCAM і буфери',
      brief:
        'Пара дистрибуції Catalyst 9500 фіксує `%ACL-3-TCAM_FULL` після оновлення політик безпеки, а комутатор C9300-48UXM у шафі дає періодичні tail drops під час сплесків трафіку 25G->1G за середнього завантаження нижче 25%. Викладіть 1-хвилинний план апаратної діагностики без сліпої заміни шасі.',
      answer:
        'Чітко розмежуйте вичерпання TCAM і переповнення спільних буферів UADP при мікроберстах: перевірте `show platform hardware fed switch active fwd-asic resource tcam utilization` та активний SDM-шаблон (`show sdm prefer`), щоб довести вичерпання зрізів ACL/QoS/routing у UADP 2.0/3.0; оптимізуйте дублікати ACE або перерозподіліть SDM. На C9300 врахуйте спільні пакетні буфери UADP (`~12–16 MB` на ядро проти глибоких буферів VOQ у Silicon One Q200 на C9500X/C9600X у `17.15`): звірте `show platform hardware fed switch active qos queue stats` і `show interfaces counters errors` для tail drops на переході 25G->1G та налаштуйте `qos queue-softmax-multiplier` / ECN / WRED.'
    },
    'cisco-svl-dad-panel': {
      title: 'Principal · StackWise-480/1T, StackWise Virtual DAD та відновлення після Split-Brain',
      brief:
        'Під час робіт у стояку пара Catalyst 9500-48Y4C SVL втрачає основну трасу бандлу. Switch 1 логує `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` і переводить клієнтські порти в err-disable, поки Switch 2 стає Active. Оператор пропонує виконати `no shutdown` на Switch 1 і надалі налаштувати BFD DAD через шафу C9300. Ваша відповідь.',
      answer:
        'Негайно забороніть обидві пропозиції: ручний `no shutdown` у стані Recovery Mode миттєво спричинить dual-active split-brain із колізіями MAC/SVI, а Catalyst 9000 SVL підтримує ЛИШЕ прямі point-to-point лінки Fast Hello DAD (до 4 прямих кабелів без проміжних комутаторів) та/або `ePAgP` на нижньому Cisco MEC — жодного IP BFD як SVL DAD не існує. Перевірте активну роботу Switch 2 (`show switch`, `show stackwise-virtual dual-active-detection`), СПОЧАТКУ відновіть фізичні лінки `Hu1/0/49-50`, і дайте штатному Recovery Reload (або ручному `redundancy reload peer` ЛИШЕ для Switch 1 за увімкненого `dual-active recovery-reload-disable`) чисто повернути його як `STANDBY HOT`.'
    },
    'cisco-stp-lacp-triage': {
      title: 'Senior · Межі регіонів MSTP, одностороння оптика UDLD та поляризація LACP',
      brief:
        'Після заміни одного аплайнка C9300 половина будівлі втратила балансування MSTP, інший 25G-лінк тримає `up/up`, але тихо губить зворотні кадри, а 4-портовий LACP-бандл жене 85% трафіку одним лінком. Визначте порядок діагностики та виправлення.',
      answer:
        'Розділіть невідповідність MST-регіону, односторонній збій оптики L1 та поляризацію хешування: (1) звірте `show spanning-tree mst configuration` скрізь — збіг регіону MST вимагає однакових Name, Revision І повної таблиці VLAN-to-instance (навіть один незмапований VLAN викидає комутатор на межу CST), (2) перевірте оптичні рівні Rx/Tx dBm через `show interfaces transceiver detail` і `show udld neighbors` (`udld aggressive`), щоб ізолювати обрив однієї жили й вимкнути дефектний порт, і (3) проаналізуйте `show etherchannel load-balance` та налаштуйте `port-channel load-balance src-dst-mixed-ip-port` (L3+L4 ентропія) для вирівнювання потоків.'
    },
    'cisco-optics-poe-fhs': {
      title: 'Senior · Оптичні бюджети dB, дерейтинг PoE IEEE 802.3bt та винятки DAI для PLC',
      brief:
        'Під час запуску цеху 25G-LR аплайнки накопичують невиправлені помилки RS-FEC на 6 км прольоті, комутатори `C9300-48UN` відмовляють у живленні 60W IEEE 802.3bt точкам Wi-Fi 7 попри два блоки 1100W PSU, а статичні PLC Siemens зникають із мережі одразу після активації DAI. Вирішіть усі три проблеми без вимкнення захисту.',
      answer:
        'Розділіть оптичний бюджет, резервування PoE і політики FHS: (1) порахуйте запас у dB (`Tx_min - Rx_sensitivity - затухання волокна - втрати на патчах`) через `show interfaces transceiver detail` і `show interfaces ... fec` — очистіть забруднені конектори LC, перевірте SMF/MMF полярність і сумісність `cl91`/`rs-fec`, (2) перевірте `show power inline` і `show env power` — резерв `1+1` PSU або висока температура у шафі зменшують доступний бюджет PoE нижче номіналу 2200W (перебалансуйте кільця StackPower або замініть на `PWR-C1-1900WAC`), і (3) привʼяжіть статичний `arp access-list` через `ip arp inspection filter <acl> vlan <id> static` для статичних PLC та додайте `no ip dhcp snooping information option` на L2-комутаторах.'
    },
    'cisco-iosxe-2000-campaign': {
      title: 'Principal · Кампанія оновлення 2 000 комутаторів на 50 майданчиках, xFSU/ISSU та ROMMON',
      brief:
        'Керівництво вимагає оновити 2 000 комутаторів Catalyst 9200/9300/9500 у 50 країнах до IOS-XE 17.15 за одні вихідні, вважаючи, що «xFSU та ISSU роблять кожен комутатор безшовним». Аргументовано спростуйте це та захистіть безпечну хвильову стратегію.',
      answer:
        'Спростуйте міф точними фактами платформ: `C9200` підтримує ЛИШЕ холодний Install-перезапуск (`12–18 хв` простою); `C9300` виконує `activate xfsu commit` ТІЛЬКИ якщо пройдено `show xfsu eligibility` (блокується при `802.1D pvst` або обовʼязкових прошивках FPGA/ROMMON); `C9500` запускає `activate issu` ТІЛЬКИ в парі SVL (`<200 ms` SSO — ніколи на одиночних комутаторах). Вибудуйте Wave 0 (`packages.conf`, `>=1.6 GB` на кожному члені стеку, регіональні дзеркала SCP, перевірені OOB-консолі) -> Wave 1 (Lab Twin + 4 IT Canary сайти із 7-денним soak) -> Wave 2 (лімітовані регіональні хвилі з автоперевірками і Stop Criteria) -> Wave 3 (заводи 24/7 у вікнах зупинки з USB ROMMON і локальними RMA), відкладаючи `install commit` до верифікації для збереження `install abort issu` / `install rollback to committed`.'
    },
    'cisco-c9500-capstone-defense': {
      title: 'Architect · Захист модернізації ядра: 2x C9500-48Y4C SVL проти Routed L3 Core',
      brief:
        'Представте 1-хвилинний захист перед Architecture Review Board вибору `2x C9500-48Y4C` SVL (`Hu1-2/0/49-50` + прямі `Twe1-2/0/47-48` Fast Hello DAD) замість застарілого ядра й чітко сформулюйте критерії переходу до незалежного **Routed L3 ECMP Core**.',
      answer:
        'Захищайте `C9500-48Y4C SVL`, коли шафи доступу (`C9300` `Network Essentials`) або двогомінгові сервери вимагають L2 multi-chassis EtherChannel (MEC) та єдиних SVI без HSRP/VRRP — за умови фізично рознесених 200G SVL, прямого Fast Hello + ePAgP DAD, зарезервованого `VLAN 4094` IPC, `OSPF+BFD (100ms x 3)` / `eBGP` до NGFW HA і поетапного `install activate issu`. Обирайте **незалежний Routed L3 ECMP Core** (`/31` P2P лінки, без SVL/DAD, дві ізольовані площини керування IOS-XE), щойно стеки IDF мають ліцензії `Network Advantage`, L2-розтягування не потрібне, а мінімізація радіусу ураження при багах або послідовних оновленнях важливіша за L2 MEC.'
    }
  });

  Object.assign(root.pl.academyProjects.architectureAssignments, {
    'arch-cisco-c9500-campus-modernization': {
      title: 'Capstone modernizacji rdzenia kampusu: Legacy Dual-Box Core -> 2x Catalyst 9500-48Y4C SVL (z alternatywą Routed L3 ECMP)',
      roleFocus: 'Principal Cisco Campus Network Architect · Catalyst 9500-48Y4C i IOS-XE 17.15',
      businessDrivers:
        'Zastąpienie wysłużonego dwuobudowowego rdzenia kampusowego (klasy 4500/6500 VSS lub HSRP/STP) obsługującego 24 szafy dostępowe IDF (~2200 końcówek, AP Wi-Fi 6E/7, VoIP, szafy serwerowe i strefy OT) parą przełączników Cisco Catalyst 9500-48Y4C z IOS-XE 17.15 w trybie Install (licencja Network Advantage, układ ASIC UADP 3.0). Wyeliminowanie ograniczeń active/standby HSRP oraz blokowanych uplinków Spanning-Tree przy równoczesnym udokumentowaniu wariantu alternatywnego Routed L3 ECMP Core bez współdzielonej płaszczyzny sterowania.',
      requirements: [
        'Baza sprzętowo-programowa rdzenia głównego: wdrożenie 2x Cisco Catalyst `C9500-48Y4C` (`48x 1/10/25G SFP28` + `4x 40/100G QSFP28`, ASIC UADP 3.0, redundantne zasilacze z niezależnych torów A/B) na `IOS-XE 17.15` w trybie `Install` (`boot system flash:packages.conf`, licencja `Network Advantage`). Wymuszenie deterministycznego priorytetu StackWise Virtual (`switch 1 priority 15`, `switch 2 priority 14`), `stackwise-virtual domain 20` oraz globalnej rezerwacji `VLAN 4094` pod SVL IPC.',
        'Dokładna alokacja portów i dywersyfikacja fizyczna: przypisanie `HundredGigE1/0/49-50` i `HundredGigE2/0/49-50` (logiczny kanał 200G `stackwise-virtual link 1`) po niezależnych trasach ciemnych włókien; przypisanie `TwentyFiveGigE1/0/47-48` i `TwentyFiveGigE2/0/47-48` jako dedykowanych bezpośrednich łączy Fast Hello DAD (`stackwise-virtual dual-active-detection`) z wykluczeniem przełączników pośrednich L2, ruchu produkcyjnego i błędnych założeń o BFD DAD; przydzielenie `1/0/1-24` i `2/0/1-24` pod symetryczne MEC LACP `mode active` do szaf IDF `C9300`/`C9300X` (plus opcjonalny ePAgP DAD trust na zgodnym Cisco MEC), `1/0/25-32` i `2/0/25-32` pod trunki serwerowe/storage LACP, `1/0/33-38` i `2/0/33-38` pod tranzyt SVI/L3 do Active/Passive NGFW HA, `1/0/39-40` i `2/0/39-40` pod WAN/SD-WAN Edge, `1/0/41-46` jako zapas/SPAN/lab oraz `Mgmt0` (`VRF Mgmt-intf`) pod odizolowany OOB SSH/TACACS+/gNMI/Syslog.',
        'Zbieżność routingu i likwidacja HSRP (wariant SVL): terminacja kampusowych SVI dla Corp, Voice, Wi-Fi, Guest i Printers bezpośrednio na jednolitym logicznym rdzeniu SVL, eliminacja timerów HSRP/VRRP i asymetrii ARP; zestawienie sąsiedztw w stronę NGFW HA (`AS 65200`) i WAN Edge (`AS 65300`) przez `OSPF Area 0` (`network point-to-point`, `BFD 100ms x 3`, `nsf cisco`) lub `eBGP` (`AS 65100`) zakotwiczone na `Loopback0`.',
        'Jawna architektura alternatywna — Routed L3 Core Option (L3 ECMP / OSPF / BGP + zero współdzielonej płaszczyzny sterowania): przygotowanie pełnego wariantu zapasowego z niezależnymi kontrolerami IOS-XE 17.15 na `CORE-1` i `CORE-2` (`no stackwise-virtual`) oraz trasowanymi łączami `/31` (`10.252.x.y/31`) do stosów IDF `C9300`/`C9300X` (wymaga licencji `Network Advantage` na IDF dla pełnego routowanego dostępu OSPF/BGP). Porównanie promienia awarii wspólnego control plane, aktualizacji sekwencyjnych bez ISSU, ograniczeń L2 oraz kosztów licencji.',
        'Higiena L2/L1 i First-Hop Security: wdrożenie `MSTP` (lub `Rapid-PVST+` z deterministycznym priorytetem rdzenia `4096`), `Root Guard` na trunkach do IDF, `UDLD aggressive` na wszystkich parach światłowodowych, `lacp rate normal` na łączach podlegających xFSU/ISSU oraz `DHCP Snooping` + `DAI` + `IPSG` w szafach dostępowych z jawnymi wyjątkami statycznych ACL ARP dla urządzeń OT/PLC bez DHCP.'
      ],
      constraints: [
        'Zasady sprzętowe i IOS-XE 17.15 dla Catalyst 9000 SVL: interfejsy `1G`, kable breakout oraz miedziane wkładki `SFP-10G-T-X` NIE są obsługiwane w SVL; łącza Fast Hello DAD MUSZĄ być bezpośrednimi połączeniami fizycznymi między Switch 1 a Switch 2 (nigdy przez przełącznik pośredni L2 i bez powoływania się na BFD DAD na Catalyst 9000); `VLAN 4094` musi pozostać zarezerwowany na `C9500-48Y4C`.',
        'Separacja tras fizycznych: światłowody `Hu1/0/49-50` SVL oraz `Twe1/0/47-48` Fast Hello DAD nie mogą biec wspólnym korytem ani kasetą — jednoczesna utrata wszystkich łączy SVL i wszystkich DAD prowadzi do niewykrytego split-brain dual-active.',
        'Reżim okien serwisowych i aktualizacji: okna przełączeniowe ograniczone do 2 godzin z rollbackiem `<30 min`; aktualizacje rdzenia SVL przebiegają 3-etapowo `install add ...` -> `install activate issu` -> weryfikacja -> `install commit` (`<200 ms` przełączenia SSO), natomiast wariant Routed L3 ECMP realizuje niezależne sekwencyjne przeładowania bez wspólnego ryzyka control plane.'
      ],
      deliverables: [
        'Architecture Decision Record (ADR) zestawiający główny `2x C9500-48Y4C SVL` z alternatywnym `2x C9500-48Y4C Routed L3 ECMP` pod kątem promienia awarii, licencji IDF (`Network Essentials` vs `Network Advantage`), wymagań L2 MEC serwerów, czasów zbieżności i harmonogramu aktualizacji.',
        'Szczegółowa mapa alokacji portów `C9500-48Y4C` (`1/0/1-50` oraz `2/0/1-50` + `Mgmt0`), wykaz optyki SKU/DOM i schemat fizycznie rozdzielonych tras światłowodowych.',
        'Kompletna matryca adresacji IPAM, VLAN (z zarezerwowanym `VLAN 4094` IPC), SVI/Anycast vs `/31` P2P, plan sesji OSPF+BFD / eBGP oraz procedura wygaszenia HSRP.',
        'Runbook domen awarii i testów akceptacyjnych: cięcie pojedynczego 100G SVL, pełna izolacja SVL wyzwalająca DAD Recovery Mode, awaria nogi IDF LACP MEC, przełączenie klastra NGFW HA oraz porównawczy test `/31` w Routed L3 ECMP.'
      ],
      gradingRubric: [
        {
          criterion: 'Poprawność projektu C9500-48Y4C SVL i alokacji portów',
          weight: '30%',
          expectation: 'Precyzyjne rozmieszczenie `Hu1-2/0/49-50` na rozdzielonych trasach 100G SVL, `Twe1-2/0/47-48` jako bezpośrednich Fast Hello DAD (bez przełącznika pośredniego i BFD DAD), rezerwacja `VLAN 4094`, unikanie `1G`/`SFP-10G-T-X`/breakout oraz symetryczne MEC do IDF, serwerów i NGFW.'
        },
        {
          criterion: 'Zbieżność routingu i eliminacja HSRP',
          weight: '25%',
          expectation: 'Czyste usunięcie HSRP/VRRP na SVI w SVL, poprawny `OSPF Area 0` (`point-to-point`) + `BFD` (`100ms x 3`) i `eBGP` do NGFW HA/WAN, deterministyczny STP Root (`4096`) + `Root Guard` + `UDLD aggressive` oraz `lacp rate normal`.'
        },
        {
          criterion: 'Jakość alternatywy Routed L3 ECMP i ADR',
          weight: '25%',
          expectation: 'Dopracowany projekt alternatywny Routed L3 ECMP z niezależnym control plane (`/31` P2P, dostęp L3 `C9300` `Network Advantage`, OSPF/BGP ECMP, aktualizacje bez współdzielonego ryzyka) z rzetelnym bilansem zysków i kosztów wobec SVL.'
        },
        {
          criterion: 'Bezpieczeństwo wdrożenia, telemetria i walidacja',
          weight: '20%',
          expectation: 'Wymuszenie `IOS-XE 17.15` w trybie `Install` (`packages.conf`), izolacja `VRF Mgmt-intf`, deterministyczne warunki rollbacku `<30 min` oraz spójne testy `Simulated evidence` dla SVL, DAD i ECMP.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Wariant główny (`2x C9500-48Y4C SVL`, `IOS-XE 17.15` `Install`, `Network Advantage`): Switch 1 (`priority 15`) i Switch 2 (`priority 14`) tworzą `stackwise-virtual domain 20` na 2x odseparowanych łączach 100G (`Hu1/0/49-50` <-> `Hu2/0/49-50`, 200G), chronionych przez 2x bezpośrednie łącza 25G Fast Hello DAD (`Twe1/0/47-48` <-> `Twe2/0/47-48`) i opcjonalny ePAgP DAD trust na zgodnym Cisco MEC przy rezerwacji `VLAN 4094` pod IPC. Ujednolicone SVI likwidują HSRP, a północne `OSPF Area 0` + `BFD` (`100ms x 3`) i `eBGP` (`AS 65100`) łączą rdzeń z Active/Passive NGFW (`AS 65200`) i WAN (`AS 65300`). Wariant alternatywny Routed L3 ECMP: rezygnacja z SVL (`CORE-1` `AS 65101`, `CORE-2` `AS 65102`), trasowane łącza `/31` (`10.252.x.y/31`) do stosów IDF `C9300`/`C9300X` z `Network Advantage` oraz lokalnymi SVI (lub EVPN), co eliminuje wspólne błędy/przeładowania IOS-XE i ryzyko split-brain kosztem braku natywnego L2 MEC przez dwa rdzenie.',
        addressingMatrix: [
          'Mapa portów C9500-48Y4C (każde chassis 1 i 2): 1-24 MEC IDF (SFP28/SFP+) | 25-32 MEC Serwery/Storage | 33-38 Tranzyt NGFW HA | 39-40 WAN/SD-WAN | 41-46 Zapas/SPAN | 47-48 Bezpośredni Fast Hello DAD (Twe) | 49-50 100G SVL (Hu) | Mgmt0 OOB (VRF Mgmt-intf)',
          'Sterowanie SVL i licencje: Domain 20 | Switch 1 Prio 15 / Switch 2 Prio 14 | IOS-XE 17.15 Install (packages.conf) | Network Advantage | VLAN 4094 Zarezerwowany IPC',
          'SVI kampusowe w SVL (bez HSRP): Corp VLAN 10-49 (10.10.10.0/24 - 10.10.49.0/24) | Voice VLAN 60 (10.10.60.0/23) | Wi-Fi VLAN 80 (10.10.80.0/22) | Server/Storage VLAN 200 (10.20.10.0/24) | OT-Cell VLAN 300 (10.30.20.0/24 za NGFW)',
          'Tranzyt północny i ASN (SVL): Loopback0 10.250.0.1/32 | NGFW Transit 10.251.10.0/29 i 10.251.10.8/29 | Core AS 65100 <-> NGFW AS 65200 <-> WAN AS 65300 (OSPF Area 0 + BFD 100ms x 3)',
          'Alternatywa Routed L3 ECMP Core: CORE-1 Lo0 10.250.0.1/32 (AS 65101) i CORE-2 Lo0 10.250.0.2/32 (AS 65102) | IDF-1..24 /31 łącza 10.252.1.0/31 - 10.252.1.94/31 | IDF Lo0 10.250.1.1-24/32 (OSPF/eBGP ECMP, brak SVL/DAD)',
          'Zarządzanie OOB (VRF Mgmt-intf): 10.254.0.0/24 (CORE-1 .11, CORE-2 .12, Konsola OOB .5, ISE/TACACS+/gNMI .20-.25)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA I ALOKACJA PORTÓW C9500-48Y4C SVL ===\n' +
          '      [WAN-CORE AS 65300]           [NGFW-HA AS 65200]\n' +
          '        | Te/Twe39-40 |               | Twe33-38 |\n' +
          '   +----+-------------+---------------+----+        +-----------------------------------------+\n' +
          '   |       CORE-1 (C9500-48Y4C, Prio 15)   |        | Zestawienie SVL vs Routed L3 ECMP       |\n' +
          '   +--+------------+--------------------+--+        |-----------------------------------------|\n' +
          '      | Hu1/0/49   | Hu1/0/50           | Twe1/0/   | SVL: 1 Control Plane, L2 MEC, ISSU, DAD |\n' +
          '      | (Trasa A)  | (Trasa B)          | 47-48     | L3 ECMP: 2x CP, Brak DAD, /31 P2P,      |\n' +
          '      | 100G SVL   | 100G SVL           | FastHello | Seryjne upgrade, IDF Network Advantage  |\n' +
          '   +--+------------+--------------------+--+        +-----------------------------------------+\n' +
          '      | Hu2/0/49   | Hu2/0/50           | Twe2/0/47-48 (TYLKO bezpośrednie P2P; bez switcha/BFD)\n' +
          '   +--+------------+--------------------+--+\n' +
          '   |       CORE-2 (C9500-48Y4C, Prio 14)   |  (VLAN 4094 IPC | Mgmt0 VRF Mgmt-intf)\n' +
          '   +----+-------------+---------------+----+\n' +
          '        | 1/0/1-24    | 2/0/1-24      |\n' +
          '        +------+------+--------+------+\n' +
          '               | LACP MEC Po1..24 |\n' +
          '           [24x C9300/C9300X IDF Stacks]\n\n' +
          '=== LISTA KONTROLNA TESTÓW AKCEPTACYJNYCH (SIMULATED EVIDENCE) ===\n' +
          '1. Cięcie pojedynczego łącza 100G SVL (`Hu1/0/49` shut): `show stackwise-virtual link` pokazuje `Hu1/0/49` Down i `Hu1/0/50` Up; `show switch` utrzymuje `Active/Standby` bez przełączenia SSO i zerwania LACP.\n' +
          '2. Pełna izolacja wiązki SVL (oba `Hu1/0/49-50` shut przy aktywnych `Twe1/0/47-48` Fast Hello DAD): Switch 2 przejmuje `Active`; Switch 1 wchodzi w `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` i blokuje porty klienckie (`0` duplikatów ARP bramy). Przywrócenie `Hu1/0/49-50` wyzwala Recovery Reload i powrót Switch 1 jako `STANDBY HOT`.\n' +
          '3. Zbieżność IDF LACP MEC i NGFW: odpięcie `Twe1/0/1` kieruje ruch IDF lokalnie na `Twe2/0/1` w `<250 ms` (`lacp rate normal` chroni przed timeoutem podczas ISSU); awaria Active NGFW przełącza `OSPF+BFD (100ms x 3)` w `<300 ms`.\n' +
          '4. Test wariantu Routed L3 ECMP: wyłączenie uplinku `/31` na `CORE-1` przekierowuje wszystkie 24 stosy IDF `C9300` przez `CORE-2` ECMP w `<300 ms` z zerowym wpływem na sąsiedni control plane podczas zimnego przeładowania `CORE-1`.'
      }
    }
  });

  Object.assign(root.pl.academyProjects.migrationProjects, {
    'mig-cisco-2000switch-50site-campaign': {
      title: 'Międzynarodowa kampania cyklu życia oprogramowania IOS-XE: 50 lokalizacji, 2000 przełączników Catalyst 9200/9300/9500',
      sourcePlatform: 'Catalyst 9200/9200L, 9300/9300L/9300X i 9500/9500X (mieszanka IOS-XE 16.12/17.3/17.6/17.9 Bundle oraz Install)',
      targetPlatform: 'Jednolity rekomendowany IOS-XE 17.15 LTS Install Mode (packages.conf) + uzgodniony ROMMON/FPGA',
      scopeAndRisk:
        'Przeprowadzenie kampanii aktualizacji ~2000 przełączników Catalyst w 50 biurach międzynarodowych oraz pracujących 24/7 europejskich fabrykach do jednolitego standardu IOS-XE 17.15 Install Mode. Kluczowe ryzyka operacyjne: fałszywe założenie bezprzerwowego xFSU/ISSU na każdym modelu (`C9200` wspiera wyłącznie zimny restart Install; `C9300` `activate xfsu` wymaga pozytywnego `show xfsu eligibility` i RSTP/MSTP bez cykli zasilania FPGA; `C9500` ISSU działa TYLKO w parach SVL, nigdy na pojedynczych jednostkach), przepełnienie flash podczas konwersji Bundle->Install, dryf Smart Licensing/CSSM, wysycenie WAN przy masowym transferze obrazów oraz zamrożenia produkcyjne OT dla pierścieni REP/MRP.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'Inwentaryzacja floty, higiena Flash/Boot-var, badanie xFSU Eligibility i staging regionalny',
          scope: 'Automatyczna klasyfikacja, mirrory SHA-512 i audyt OOB Console',
          steps: [
            'Przeprowadzenie audytu read-only przez Python/Netmiko + Catalyst Center na wszystkich 2000 przełącznikach z klasyfikacją każdego modelu według faktycznej metody: `C9200` (zimny restart Install), `C9300` (`activate xfsu commit` lub zimny reload przy braku kwalifikacji), `C9500 SVL` (`activate issu`) oraz `C9500 Standalone` (zimny restart Install).',
            'Usunięcie przeszkód na każdym członku stosu: konwersja przestarzałego trybu `.bin` Bundle do Install (`packages.conf`), wyłączenie `boot manual`, wykonanie `install remove inactive` dla zagwarantowania `>=1.6 GB` wolnego miejsca na KAŻDYM `flash-1..8:`, sprawdzenie `show xfsu eligibility` na C9300 (zmiana `802.1D pvst` na `rapid-pvst`/`mst`) i kontrola Smart Licensing (`show license summary`).',
            'Rozmieszczenie zweryfikowanych sumą SHA-512 obrazów `cat9k_iosxe.17.15.xx.SPA.bin` i `cat9k_lite_iosxe.17.15.xx.SPA.bin` na **regionalnych mirrorach SCP/HTTP** (Frankfurt, Ashburn, Singapur), wcześniejsze wgranie pakietów na flash (`install add file ...` bez aktywacji) oraz weryfikacja konsol szeregowych OOB/LTE w 50 lokalizacjach.'
          ],
          exitCriteria: '100% z 2000 przełączników oznaczonych metodą platformową, działających w trybie `INSTALL`, z `>=1.6 GB` wolnej pamięci na każdym członku stosu, lokalnie zweryfikowanym obrazem `.bin` i aktywną konsolą OOB.'
        },
        {
          wave: 'Wave 1',
          name: 'Walidacja w bliźniaku sprzętowym Lab Twin i biura pilotażowe IT Canary (lokalizacje 1–4)',
          scope: 'Empiryczne czasy ROMMON/FPGA, ćwiczenia abort i 7-dniowy soak',
          steps: [
            'Zmierzenie rzeczywistego czasu aktualizacji oraz rollbacku na odizolowanym bliźniaku laboratoryjnym (`C9200L`, `C9300-48UXM`, `C9500-48Y4C SVL`) wraz z identyfikacją przeskoków wersji wymuszających zimny reset FPGA/ROMMON mimo użycia `activate xfsu`.',
            'Aktualizacja 4 niskokrytycznych biur IT/inżynieryjnych (`~120` przełączników) w oknach wieczornych: `C9200` przez zimny `install add ... activate commit`, kwalifikujące się `C9300` przez `activate xfsu commit` WYŁĄCZNIE po pozytywnym `show xfsu eligibility`, a `C9500 SVL` 3-etapowo (`install add` -> `install activate issu` -> weryfikacja SSO/SVL -> `install commit`).',
            'Obowiązkowy **7-dniowy soak** biur pilotażowych: analiza pamięci/CPU, sesji 802.1X EAP-TLS CoA, poboru PoE+ dla AP/kamer, stabilności LACP oraz liczników błędów OSPF/BGP.'
          ],
          exitCriteria: '4 lokalizacje canary przechodzą 7-dniowy soak bez utraty członków stosu, regresji PoE/NAC i ze zmierzonymi czasami rollbacku.'
        },
        {
          wave: 'Wave 2',
          name: 'Wielopiętrowe biura korporacyjne (lokalizacje 5–36, limitowane fale regionalne)',
          scope: 'Maksymalnie 4 niezależne obiekty na noc z rzetelnymi MOP-ami i Stop Criteria',
          steps: [
            'Realizacja fal regionalnych (`<=4` lokalizacje na noc w różnych strefach czasowych, bez równoczesnego dotykania obiektów dzielących ten sam hub WAN/ISE) według deterministycznych dokumentów MOP rozdzielających zimne restarty C9200, kwalifikowane xFSU C9300 i etapowy ISSU na C9500 SVL.',
            'Automatyczne porównanie stanu przed/po w ciągu 5 minut od aktywacji: zgodność numerów seryjnych `show switch` i statusu `Ready`, `show version` `INSTALL`, `show etherchannel summary` `(P)`, `show power inline`, liczby sesji `show authentication sessions` oraz `show ip ospf/bgp summary`.',
            'Egzekwowanie rygorystycznych **Stop Criteria**: brak członka stosu, spadek >10% PoE/NAC po 10 minutach lub rozpad LACP natychmiast zatrzymują obiekt (uruchamiając rollback); wystąpienie identycznego błędu IOS-XE w >=2 lokalizacjach wstrzymuje całą kampanię globalną do RCA ze strony Cisco TAC.'
          ],
          exitCriteria: '32 biura korporacyjne pracują na zatwierdzonym `IOS-XE 17.15` Install Mode przy 100% zgodności członków stosu, PoE, LACP i NAC.'
        },
        {
          wave: 'Wave 3',
          name: 'Całodobowe zakłady produkcyjne w Europie (24/7) i okna zamrożenia OT REP/MRP (lokalizacje 37–50)',
          scope: 'Planowane postoje fabryk, lokalne zapasy RMA i zamknięcie kampanii',
          steps: [
            'Wykonanie aktualizacji w 14 fabrykach wyłącznie w zatwierdzonych kwartalnych postojach lub niedzielnych oknach produkcyjnych za zgodą kierownictwa OT, z poszanowaniem okien zbieżności przemysłowych pierścieni **REP / MRP** i obecnością inżyniera na miejscu z kablem konsolowym, nośnikiem FAT32 USB (`cat9k_*.bin`) oraz wstępnie skonfigurowanym zimnym zapasem RMA.',
            'Najpierw aktualizacja rdzeni `C9500 SVL` poprzez etapowy `install activate issu` (kontrola `STANDBY HOT` i `show stackwise-virtual link` przed `install commit`), a następnie sekwencyjnie po jednym segmencie IDF/pierścienia OT (nigdy nie restartować obu redundantnych ścieżek A/B komórki OT jednocześnie).',
            'Po 14-dniowym okresie stabilizacji fabryk uruchomienie `install remove inactive` w celu odzyskania pamięci flash, kontrola raportowania Smart Licensing CSSM, archiwizacja w Git i zamknięcie kampanii.'
          ],
          exitCriteria: 'Wszystkie 2000 przełączników w 50 lokalizacjach pracują na zatwierdzonym `IOS-XE 17.15` Install Mode ze spójnym ROMMON/FPGA; brak resztek trybu Bundle; 14-dniowy soak fabryk zielony.'
        }
      ],
      verificationGates: [
        'Gate 1 (Higiena Flash i Boot): `show version | include Installation mode` == `INSTALL`, `show boot` wskazuje WYŁĄCZNIE `flash:packages.conf` (`Manual Boot: no`), a każdy członek stosu `dir flash-X:` posiada `>=1.6 GB` wolnego miejsca przed aktywacją.',
        'Gate 2 (Rzetelna kwalifikacja platformowa): `show xfsu eligibility` zwraca `Eligible` przed każdym oknem xFSU na C9300; `show redundancy` potwierdza `STANDBY HOT` + `show stackwise-virtual link` `Up` przed każdym ISSU na C9500 SVL.',
        'Gate 3 (Bramka przed Commit): przy etapowym C9500 SVL ISSU (i etapowych aktywacjach Install) polecenie `install commit` wolno wykonać DOPIERO po automatycznym potwierdzeniu 100% członków `Ready`, LACP `(P)`, mocy PoE oraz sesji OSPF/BGP.'
      ],
      rollbackPlan:
        'Dla etapowego C9500 SVL ISSU przed `install commit` wykonać `install abort issu` w celu czystego powrotu do poprzedniej wersji. Dla C9200/C9300 przed commit (lub w oknie timera auto-abort) użyć `install rollback to committed`; po commit zaplanowany downgrade przez `install add file flash:<old-golden>.bin activate commit` lub odtworzenie urządzenia zatrzymanego w ROMMON z lokalnego FAT32 USB (`boot usbflash0:...`) albo podmiana na przygotowany na miejscu zapas RMA (`<30 min` RTO).',
      commonFailureTraps: [
        'Obiecywanie „bezprzerwowego xFSU/ISSU” dla całej floty — zapominając, że C9200 zawsze wykonuje zimny restart, pojedynczy C9500 również wymaga pełnego przeładowania, a xFSU na C9300 spada do zimnego restartu przy `802.1D pvst` lub wymaganym update FPGA/ROMMON.',
        'Czyszczenie pamięci flash wyłącznie na Switch 1, co zostawia przepełnione `flash-2..8:` i przerywa `install add` w połowie nocnego okna.',
        'Użycie jednolinijkowego `activate commit` na rdzeniach C9500 SVL lub przedwczesny `install commit` — co niszczy ścieżkę `install abort issu` przed sprawdzeniem tablic routingu i stanu LACP.'
      ]
    }
  });

  Object.assign(root.pl.academyProjects.configReviews, {
    'cfg-rev-cisco-xfsu-svl-fhs': {
      title: 'Audyt konfiguracji Catalyst 9500 SVL, gotowości C9300 xFSU i przemysłowego First-Hop Security',
      vendorPlatform: 'Cisco Catalyst 9500 SVL oraz Catalyst 9300 Access (IOS-XE 17.15)',
      businessContext:
        'Przedwdrożeniowy przegląd połączonej zmiany na rdzeniu C9500-48Y4C SVL oraz stosie dostępowym IDF C9300 w biurze hali produkcyjnej, przygotowującej sieć pod aktualizacje xFSU/ISSU, redundantne uplinki SVL i DHCP Snooping / Dynamic ARP Inspection (DAI) przy statycznych sterownikach PLC Siemens (`10.30.20.50` MAC `001b.1b22.3344` w `VLAN 30`).',
      defectsAnalysis: [
        {
          defect: 'Usterka 1 (Zmienna rozruchowa `.bin` Bundle + `boot manual` blokują xFSU/ISSU)',
          impact: 'Wskazanie `cat9k_iosxe.17.15.02.SPA.bin` w `boot system` wymusza przestarzały tryb Bundle zamiast Install (`flash:packages.conf`), blokując zarówno `activate xfsu` na C9300, jak i `activate issu` na C9500 SVL, zaś `boot manual` zatrzymuje przełącznik na zachęcie ROMMON `switch:` po każdym zaniku zasilania.'
        },
        {
          defect: 'Usterka 2 (Nieobsługiwane pojedyncze łącze 1G SVL oraz brak bezpośredniego Fast Hello DAD / błędny DAD przez przełącznik i BFD)',
          impact: 'Porty 1G (oraz `SFP-10G-T-X` i kable breakout) NIE są obsługiwane dla StackWise Virtual (wymagane łącza światłowodowe/DAC `10G/25G/40G/100G`), pojedynczy port SVL nie daje żadnej redundancji, a Catalyst 9000 SVL NIE wspiera BFD DAD ani Fast Hello DAD przez pośredni przełącznik IDF — co grozi natychmiastowym split-brain.'
        },
        {
          defect: 'Usterka 3 (`channel-group 10 mode on` naprzeciw LACP + domyślny priorytet wyboru `1`)',
          impact: 'Rdzeniowy `Po10` działa w statycznym trybie `mode on`, gdy dolny C9300 używa LACP `mode active`, uniemożliwiając negocjację LACP PDU (porty trafiają w stan zawieszenia lub tworzą pętlę przy rozszczepieniu SVL). Domyślny priorytet `1` na obu urządzeniach czyni wybór Active niedeterministycznym.'
        },
        {
          defect: 'Usterka 4 (Przestarzały tryb `802.1D pvst` blokuje C9300 xFSU i brak `portfast`/`bpduguard`)',
          impact: '`spanning-tree mode pvst` (`802.1D`) jawnie blokuje `show xfsu eligibility` na Catalyst 9300 (wymuszając długi zimny restart oraz 30–50 s opóźnienia zbieżności STP), a port `Gi1/0/5` bez `spanning-tree portfast` i `bpduguard enable` jest podatny na przejęcie korzenia przez nieautoryzowany mostek.'
        },
        {
          defect: 'Usterka 5 (`ip dhcp snooping` wstawia Option 82 bez `no information option`, a DAI blokuje statyczne PLC)',
          impact: 'IOS-XE domyślnie włącza wstrzykiwanie DHCP Option 82 (`ip dhcp snooping information option`); na przełączniku L2 z `giaddr 0.0.0.0` nadrzędne serwery/przekaźniki DHCP odrzucają pakiety DISCOVER bez `no ip dhcp snooping information option`. Równocześnie `ip arp inspection vlan 30` odrzuca 100% ramek ARP ze statycznego PLC `10.30.20.50`, bo nie ma on wpisu DHCP snooping ani statycznej listy `arp access-list` (`ip arp inspection filter ... static`).'
        },
        {
          defect: 'Usterka 6 (`lacp rate fast` na uplinkach xFSU/ISSU powoduje przejściowe zerwanie agregacji)',
          impact: '`lacp rate fast` ustawia 3-sekundowy (3x 1s) limit oczekiwania na LACP PDU. Podczas szybkiego przeładowania płaszczyzny sterowania `xFSU` w IOS-XE 17.15 lub przełączenia SVL ISSU (>3 s pauzy CPU) sąsiedni przełącznik odnotowuje timeout LACP i wyrzuca porty z wiązki (`%EC-5-LACP_TIMEOUT`), wywołując zbędną utratę pakietów.'
        }
      ]
    }
  });

  Object.assign(root.pl.interviewPanels, {
    'cisco-hw-asics-panel': {
      title: 'Principal · Sprzęt Catalyst 9200–9600, układy UADP/Q200, TCAM i bufory',
      brief:
        'Para dystrybucyjna Catalyst 9500 raportuje `%ACL-3-TCAM_FULL` po wdrożeniu polityk bezpieczeństwa, podczas gdy szafa C9300-48UXM notuje okresowe zrzuty pakietów przy mikrowybuchach storage 25G->1G mimo średniego obciążenia poniżej 25%. Przedstaw 1-minutowy plan diagnostyki sprzętowej bez wymiany chassis w ciemno.',
      answer:
        'Oddziel wyczerpanie zasobów TCAM od przepełnienia współdzielonych buforów UADP podczas mikrowybuchów: sprawdź `show platform hardware fed switch active fwd-asic resource tcam utilization` oraz szablon SDM (`show sdm prefer`), aby zweryfikować przepełnienie tablic ACL/QoS/routing w UADP 2.0/3.0; usuń zbędne reguły ACE lub zmień podział SDM. Na C9300 pamiętaj o współdzielonych buforach pakietowych UADP (`~12–16 MB` na rdzeń vs głębokie bufory VOQ układu Silicon One Q200 w C9500X/C9600X w `17.15`): zweryfikuj `show platform hardware fed switch active qos queue stats` oraz `show interfaces counters errors` pod kątem zrzutów na redukcji 25G->1G i zastosuj strojenie `qos queue-softmax-multiplier` / ECN / WRED.'
    },
    'cisco-svl-dad-panel': {
      title: 'Principal · StackWise-480/1T, StackWise Virtual DAD i odtwarzanie po Split-Brain',
      brief:
        'Podczas prac w pionie światłowodowym para Catalyst 9500-48Y4C SVL traci główny kanał wiązki. Switch 1 wypisuje `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` i przełącza porty klienckie w err-disable, a Switch 2 przejmuje rolę Active. Operator proponuje wykonać `no shutdown` na Switch 1 oraz skonfigurować BFD DAD przez szafę C9300. Odpowiedz.',
      answer:
        'Zablokuj obie propozycje natychmiast: ręczne `no shutdown` na przełączniku w Recovery Mode wywoła natychmiastowy split-brain dual-active z kolizjami MAC/SVI, natomiast Catalyst 9000 SVL wspiera WYŁĄCZNIE bezpośrednie łącza punkt-punkt Fast Hello DAD (do 4 kabli bez pośrednich switchy) oraz/lub `ePAgP` na dolnym Cisco MEC — BFD nie jest obsługiwany jako SVL DAD. Potwierdź poprawne działanie Switch 2 (`show switch`, `show stackwise-virtual dual-active-detection`), NAJPIERW napraw fizyczne łącza `Hu1/0/49-50`, a następnie pozwól domyślnemu Recovery Reload (lub ręcznemu `redundancy reload peer` TYLKO dla Switch 1 przy `dual-active recovery-reload-disable`) przywrócić go czysto jako `STANDBY HOT`.'
    },
    'cisco-stp-lacp-triage': {
      title: 'Senior · Granice regionów MSTP, jednokierunkowy światłowód UDLD i polaryzacja LACP',
      brief:
        'Po wymianie jednego uplinku na stosie C9300 połowa budynku straciła rozkładanie obciążenia MSTP, inne łącze 25G pokazuje `up/up` mimo cichego gubienia ramek powrotnych, a 4-portowy kanał LACP przenosi 85% ruchu jednym portem. Ustal kolejność triażu i napraw.',
      answer:
        'Rozdziel niespójność skrótu regionu MST, jednokierunkową usterkę włókna L1 oraz polaryzację haszowania LACP: (1) porównaj `show spanning-tree mst configuration` na każdym przełączniku — przynależność do regionu MST wymaga identycznej nazwy Name, Revision ORAZ pełnej mapy VLAN-do-instancji (nawet jeden brakujący VLAN wypycha urządzenie za granicę CST), (2) zweryfikuj moc optyczną Rx/Tx dBm przez `show interfaces transceiver detail` i `show udld neighbors` (`udld aggressive`), aby wyizolować ciemną żyłę Rx i wyłączyć uszkodzoną wkładkę, oraz (3) sprawdź `show etherchannel load-balance` i przestaw `port-channel load-balance src-dst-mixed-ip-port` (entropia L3+L4) bez resetowania całego kanału.'
    },
    'cisco-optics-poe-fhs': {
      title: 'Senior · Budżety optyczne dB, derating PoE IEEE 802.3bt oraz wyjątki DAI dla PLC',
      brief:
        'Podczas odbioru fabryki łącza 25G-LR rejestrują rosnące błędy niekorygowalne RS-FEC na dystansie 6 km, przełączniki `C9300-48UN` odmawiają zasilania 60W IEEE 802.3bt punktom Wi-Fi 7 mimo dwóch zasilaczy 1100W PSU, a statyczne PLC Siemens tracą łączność natychmiast po włączeniu DAI. Rozwiąż wszystkie trzy kwestie bez wyłączania bezpieczeństwa.',
      answer:
        'Odseparuj margines optyczny, budżet N+1 PoE i reguły FHS: (1) policz budżet tłumienia w dB (`Tx_min - Rx_sensitivity - tłumienie włókna - straty złączek`) w `show interfaces transceiver detail` i `show interfaces ... fec` — wyczyść zabrudzone złącza LC, sprawdź polaryzację SMF/MMF i zgodność trybu `cl91`/`rs-fec`, (2) sprawdź `show power inline` i `show env power` — redundancja zasilaczy `1+1` lub wysoka temperatura szafy obniżają dostępny budżet poniżej nominalnych 2200W (zrównoważ pierścienie StackPower lub przejdź na `PWR-C1-1900WAC`), i (3) przypisz statyczny `arp access-list` przez `ip arp inspection filter <acl> vlan <id> static` dla statycznych PLC oraz włącz `no ip dhcp snooping information option` na przełącznikach dostępowych L2.'
    },
    'cisco-iosxe-2000-campaign': {
      title: 'Principal · Kampania aktualizacji 2000 przełączników w 50 lokalizacjach, xFSU/ISSU i ROMMON',
      brief:
        'Sponsor biznesowy żąda aktualizacji 2000 przełączników Catalyst 9200/9300/9500 w 50 krajach do IOS-XE 17.15 w jeden weekend, twierdząc, że „xFSU i ISSU czynią każdy przełącznik bezprzerwowym”. Zbij ten argument precyzyjną wiedzą techniczną i obroń bezpieczną architekturę falową.',
      answer:
        'Sprostuj możliwości platform natychmiast: `C9200` wspiera WYŁĄCZNIE zimny restart Install (`12–18 min` przerwy); `C9300` wykonuje `activate xfsu commit` TYLKO po spełnieniu `show xfsu eligibility` (blokują go `802.1D pvst` lub wymuszone aktualizacje FPGA/ROMMON); `C9500` uruchamia `activate issu` WYŁĄCZNIE w parze SVL (`<200 ms` przełączenia SSO — nigdy jako pojedyncze urządzenie). Zarządzaj przez Wave 0 (`packages.conf`, `>=1.6 GB` wolnego miejsca na każdym członku stosu, mirrory regionalne SCP, zweryfikowane konsole OOB) -> Wave 1 (Lab Twin + 4 biura IT Canary z 7-dniowym soak) -> Wave 2 (limitowane fale regionalne z automatycznymi testami przed/po i Stop Criteria) -> Wave 3 (okna postojowe fabryk 24/7 z nośnikami FAT32 USB ROMMON i lokalnym zapasem RMA), wstrzymując `install commit` do pełnej weryfikacji, by zachować `install abort issu` / `install rollback to committed`.'
    },
    'cisco-c9500-capstone-defense': {
      title: 'Architect · Obrona modernizacji rdzenia: 2x C9500-48Y4C SVL vs Routed L3 Core',
      brief:
        'Wygłoś 1-minutową obronę przed Architecture Review Board dla zastąpienia starego rdzenia parą `2x C9500-48Y4C` SVL (`Hu1-2/0/49-50` + bezpośrednie `Twe1-2/0/47-48` Fast Hello DAD) oraz określ jednoznaczne przesłanki wyboru niezależnego **Routed L3 ECMP Core**.',
      answer:
        'Broń `C9500-48Y4C SVL`, gdy szafy dostępowe (`C9300` `Network Essentials`) lub podwójnie podpięte serwery wymagają L2 multi-chassis EtherChannel (MEC) oraz uproszczonych SVI bez timerów HSRP/VRRP — pod warunkiem fizycznie rozdzielonych łącz 200G SVL, bezpośredniego Fast Hello + ePAgP DAD, rezerwacji `VLAN 4094` IPC, `OSPF+BFD (100ms x 3)` / `eBGP` do NGFW HA i etapowego `install activate issu`. Przejdź zdecydowanie na **niezależny Routed L3 ECMP Core** (łącza `/31` P2P, brak SVL/DAD, odseparowane płaszczyzny sterowania IOS-XE), ilekroć szafy IDF posiadają licencje `Network Advantage`, rozciąganie L2 jest zbędne, a izolacja promienia błędów IOS-XE oraz niezależne sekwencyjne aktualizacje są nadrzędne wobec L2 MEC.'
    }
  });
})();
