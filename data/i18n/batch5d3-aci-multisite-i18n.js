// Batch 5D.3 Cisco ACI Expert Masterclass — Module I Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names (fvTenant, fvBD, vzFromEPgTranslator), protocol names, IP addresses, VNIDs, and identifiers in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });

  const ensureVendor = (lang, vendorId) => {
    const l = (root[lang] ??= { vendors: {}, roadmap: null });
    const v = (l.vendors ??= {});
    const vd = (v[vendorId] ??= { categories: {}, subcategories: {}, topics: {} });
    vd.categories ??= {};
    vd.subcategories ??= {};
    vd.topics ??= {};
    return vd;
  };

  ensureVendor('uk', 'cisco');
  ensureVendor('pl', 'cisco');

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'aci-expert-masterclass',
    {
      name: 'Cisco ACI: майстер-клас рівня Expert',
      summary:
        'Професійна архітектура Cisco Application Centric Infrastructure (ACI), обʼєктна модель APIC 6.0(x), просування leaf-spine iVXLAN, control plane COOP/IS-IS/MP-BGP, мікросегментація тенантів, маршрутизація L3Out, інтеграція VMM, Multi-Pod/Multi-Site NDO та інженерія міграції з Catalyst на ACI.'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Produkcyjna architektura Cisco Application Centric Infrastructure (ACI), model obiektowy APIC 6.0(x), przekazywanie leaf-spine iVXLAN, płaszczyzna sterowania COOP/IS-IS/MP-BGP, mikrosegmentacja dzierżawców, trasowanie L3Out, integracja VMM, Multi-Pod/Multi-Site NDO oraz inżynieria migracji z Catalyst do ACI.'
    }
  );

  regSub(
    'cisco',
    'aci-multipod-multisite',
    {
      name: 'I. Multi-Pod та Multi-Site',
      summary:
        'Архітектурний спектр між Single-Pod, ACI Multi-Pod (IPN, OSPF, PIM BiDir, єдиний кластер APIC), ACI Multi-Site (ISN, незалежні APIC, схеми/шаблони NDO 4.2(x)), розмежування з NX-OS VXLAN EVPN Multi-Site, просування через Anycast TEP і Remote Leaf/Spine Proxy, ізоляція радіуса відмови, послідовність аварійного переключення DR, міграція фабрик і діагностика IPN/ISN.'
    },
    {
      name: 'I. Multi-Pod i Multi-Site',
      summary:
        'Spektrum architektoniczne obejmujące Single-Pod, ACI Multi-Pod (IPN, OSPF, PIM BiDir, pojedynczy klaster APIC), ACI Multi-Site (ISN, niezależne klastry APIC, schematy/szablony NDO 4.2(x)), rozróżnienie od NX-OS VXLAN EVPN Multi-Site, przekazywanie Anycast TEP oraz Remote Leaf/Spine Proxy, izolację promienia rażenia awarii, sekwencjonowanie przełączenia DR, migrację fabryk oraz diagnostykę IPN/ISN.'
    }
  );

  // =========================================================================
  // 1. aci5d3-ms-singlepod-vs-multipod-vs-multisite
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-singlepod-vs-multipod-vs-multisite',
    {
      title: 'Спектр архітектур мульти-ЦОД: Single-Pod, ACI Multi-Pod, ACI Multi-Site, NX-OS EVPN Multi-Site та традиційний DCI',
      designBrief:
        'Класифікуйте моделі зʼєднання EuroForge DC-ALPHA, DC-BETA та DR-GAMMA між Single-Pod, ACI Multi-Pod, ACI Multi-Site, NX-OS VXLAN EVPN Multi-Site і традиційним DCI без змішування фабрик ACI з NX-OS Border Gateways.',
      overview:
        'Проєктування зʼєднання кількох ЦОД вимагає чіткого розділення **меж доменів відмови**, **власності control plane** та **інкапсуляції data plane**. **Single-Pod ACI** обʼєднує всі leaf та spine (`DC-ALPHA`) в один домен IS-IS/COOP/APIC; **ACI Multi-Pod** розтягує цей *єдиний* кластер APIC і єдину фабрику між `Pod 1` (`DC-ALPHA`) і `Pod 2` (`DC-BETA`) через L3 **Inter-Pod Network (IPN)** із RTT <50 мс; **ACI Multi-Site** поєднує *повністю незалежні* фабрики ACI (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`), кожна зі своїм кластером APIC, IS-IS та COOP, під оркестрацією **Nexus Dashboard Orchestrator (NDO)** через **Inter-Site Network (ISN)**. Інженери ніколи не повинні плутати **ACI Multi-Site** (між-сайтовий iVXLAN `MP-BGP EVPN` між spine під NDO) з **NX-OS VXLAN EVPN Multi-Site** (Border Gateways із стандартним VXLAN Type-2/3/5 під NDFC без APIC, COOP чи EPG `pcTag`) або **традиційним DCI** (OTV, VPLS чи L2-транки, що розтягують STP).',
      keyConcepts: [
        {
          term: 'Спектр володіння Control Plane та управлінням',
          detail: 'У **Single-Pod** і **ACI Multi-Pod** один кластер APIC (`APIC-ALPHA-01/02/03`) пушить єдину базу MIT, має спільний тенант `infra` і запускає міжподовий **MP-BGP EVPN** + **COOP** між spine. В **ACI Multi-Site** кожен сайт має автономний кластер APIC (`APIC-ALPHA`, `APIC-BETA`, `APIC-GAMMA`) без спільних IS-IS чи COOP; **NDO** розгортає схеми, а spine обмінюються трансльованими **EVPN Type-2/5** та `vnid/pcTag`.'
        },
        {
          term: 'Чітке розмежування: ACI Multi-Site проти NX-OS VXLAN EVPN Multi-Site',
          detail: '**NX-OS VXLAN EVPN Multi-Site** використовує **Border Gateways (BGW)** на Nexus 9000 під керуванням **NDFC** (або CLI), які термінують стандартний VXLAN RFC 8365/7432 через **Anycast BGW VIP** та `Site-ID`. **ACI Multi-Site** не має BGW — проксі-VTEP виступають **ACI Spine** (`ALPHA-SPINE-101/102` <-> `BETA-SPINE-201/202`), переносячи ACI **iVXLAN** (`sclass`/`pcTag`, `VNID`) через ISN.'
        },
        {
          term: 'Компроміси традиційного DCI (Dark Fiber L2 / OTV / EVPN-MPLS)',
          detail: 'Класичний DCI розтягує VLAN напряму через L2-комутатори (поширюючи BPDU STP, шторми unknown-unicast і петлі FHRP) або спирається на OTV/VPLS без нативних тегів whitelist-безпеки. Розтягування `BD-WEB-101` сирим L2-транком між `DC-ALPHA` і `DC-BETA` створює спільний L2-домен відмов без збереження контрактів ACI.'
        },
        {
          term: 'Незалежність фабрик, складність розгортання та зусилля міграції',
          detail: '**Single-Pod** має найнижчу складність, але нульову ізоляцію сайтів. **Multi-Pod** вимагає OSPF, **PIM BiDir**, DHCP Relay в IPN і суворого `<50ms` RTT, працюючи як одна логічна фабрика. **Multi-Site** прибирає PIM BiDir з WAN (head-end replication на spine, звичайний OSPF/eBGP ISN) і підтримує глобальні відстані (`>50ms`), але потребує окремих кластерів APIC та NDO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Спектр топологій міжфабричного зʼєднання (EuroForge DC-ALPHA / DC-BETA / DR-GAMMA)',
          detail:
            'Порівняння ACI Multi-Pod, ACI Multi-Site та NX-OS EVPN Multi-Site:\n```\n1) ACI MULTI-POD (One APIC Cluster, <50ms RTT, PIM BiDir IPN)\n   [APIC-ALPHA-01..03] === manages ===> Pod 1 (10.0.0.0/16) & Pod 2 (10.1.0.0/16)\n   [ALPHA-SPINE] <-- OSPF + PIM BiDir + EVPN (IPN) --> [BETA-SPINE] (Shared COOP/MIT)\n\n2) ACI MULTI-SITE (Independent APIC Clusters, NDO, Head-End Repl ISN)\n   [NDO-CLUSTER-01] --> pushes Schema --> [APIC-ALPHA] (Site 1) & [APIC-GAMMA] (Site 3)\n   [ALPHA-SPINE] <-- eBGP EVPN + OSPF (ISN, Anycast TEP) --> [GAMMA-SPINE] (Isolated COOP/IS-IS)\n\n3) NX-OS VXLAN EVPN MULTI-SITE (NDFC, NO APIC, NO pcTag/COOP)\n   [Site A BGW] <-- Standard VXLAN EVPN Multi-Site (BGW VIP) --> [Site B BGW]\n```'
        },
        {
          title: 'Чому EuroForge поєднує Multi-Pod (Metro) та Multi-Site (DR)',
          detail: 'У EuroForge `DC-ALPHA` і `DC-BETA` розташовані за 12 км (`<2ms` RTT) і можуть працювати як два Pod в одній метро-фабриці або як два незалежні сайти Multi-Site, якщо критична ізоляція оновлень APIC. Натомість `DR-GAMMA` (`>150 км`, `18ms` RTT, незалежне живлення/WAN) ПОВИНЕН використовувати **ACI Multi-Site** під керуванням `NDO-CLUSTER-01` — ніколи Multi-Pod — щоб збій APIC чи помилка конфігурації в `DC-ALPHA` не зачепили `DR-GAMMA`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед вибором між Multi-Pod і Multi-Site виміряйте оптичний RTT (`<50ms` для кворуму APIC у Multi-Pod), перевірте підтримку **PIM BiDir** на маршрутизаторах IPN і переконайтеся у неперетинних пулах TEP (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`). Операційний ризик: використання ACI Multi-Pod як межі аварійного відновлення (DR) створює небезпечне спільне розділення долі — помилка оновлення APIC, видалення `VRF-PROD` або збій `infra` одночасно вражає всі Pod.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: вибір між Multi-Pod і Multi-Site неможливо перемкнути на льоту без переініціалізації Pod/Site (через різну маршрутизацію TEP і кластеризацію APIC). Безпечний вихід — розгортати другий майданчик спочатку як ізольований Single-Pod (`Site 2` / `Site 3`) із DCI на базі L3Out під час підготовки NDO, що дозволяє детермінований відкат шляхом відкликання префіксів `L3OUT-WAN-BGP` / ISN BGP.'
        }
      ],
      cliTitles: [
        'Перевірка стану Spine BGP EVPN та топології фабрики Multi-Pod / Multi-Site на APIC/Spine (Simulated evidence)',
        'Порівняння синтаксису NX-OS EVPN Multi-Site BGW (не-ACI фабрика) для уникнення плутанини платформ (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На `APIC-ALPHA-01` `moquery -c fabricPod` відображає локальні Pod (`Pod 1` і `Pod 2` у Multi-Pod), а `ALPHA-SPINE-101` показує сусідів `overlay-1` `L2VPN EVPN` (spine іншого Pod у Multi-Pod або віддаленого сайту в Multi-Site). Натомість NX-OS EVPN Multi-Site використовує Border Gateways `nve` (`show nve multisite`) без APIC та семантики `overlay-1` iVXLAN `pcTag`.',
      comparisonTable: {
        title: 'Архітектурна матриця: Single-Pod проти ACI Multi-Pod, ACI Multi-Site, NX-OS EVPN Multi-Site та традиційного DCI',
        headers: ['Вимір', 'Single-Pod ACI', 'ACI Multi-Pod', 'ACI Multi-Site (NDO)', 'NX-OS EVPN Multi-Site', 'Традиційний DCI (L2/OTV)'],
        rows: [
          ['Control Plane', 'IS-IS + COOP + Spine RR (1 Pod)', '1 домен COOP/IS-IS + міжподовий MP-BGP EVPN', 'Ізольовані IS-IS/COOP на сайт + міжсайтовий eBGP EVPN', 'Стандартний BGP EVPN Type-2/3/5 через BGW (без COOP)', 'STP/MAC learning або OTV IS-IS'],
          ['Управління та політики', 'Єдиний кластер APIC', 'Єдиний кластер APIC (через Pod)', 'Незалежний APIC на сайт + NDO 4.2(x)', 'NDFC або локальний CLI (без APIC)', 'CLI по комутаторах / окремий NMS'],
          ['Вимоги Underlay / WAN', 'Лише локальні лінки leaf-spine', 'IPN: OSPF, PIM BiDir, DHCP Relay, <50ms RTT, 9150B MTU', 'ISN: OSPF/BGP (без multicast/PIM), >50ms OK, +50B MTU', 'Стандартний IP-маршрутизований WAN (без PIM), BGW VIP', 'Темна оптика L2 або OTV/VPLS WAN'],
          ['Тегування безпеки', 'Нативний iVXLAN sclass/pcTag', 'Нативний iVXLAN sclass/pcTag між Pod', 'Трансляція sclass/pcTag через глобальні ID NDO', 'Без ACI pcTag (лише SGT або VRF/ACL)', 'Відсутнє (VLAN/ACL на сайт)'],
          ['Радіус відмови', 'Уся фабрика (1 домен відмов)', 'Збій APIC/MIT вражає всі Pod', 'Ізольований на сайт (окремі APIC/IS-IS/BGP)', 'Ізольований на NX-OS фабрику через BGW', 'Високе поширення L2 broadcast/STP'],
          ['Зусилля міграції', 'Базовий greenfield', 'Середні (IPN + Pod 2 + переніс APIC)', 'Середньо-високі (онбординг фабрик в NDO)', 'Повна заміна платформи (не-ACI)', 'Реархітектура застарілих L2/L3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команда експлуатації намагається діагностувати втрати між ЦОД в ACI Multi-Site командами NX-OS (`show nve multisite dci-links`) на ALPHA-BL-105 і отримує відмову',
          causes: [
            'Інженер сплутав **NX-OS VXLAN EVPN Multi-Site** (Border Gateway `nve` CLI на автономних/NDFC Nexus 9000) із **Cisco ACI Multi-Site** (iVXLAN поверх `overlay-1` на Spine).',
            'В ACI Border Leaves (`ALPHA-BL-105/106`) відповідають за north-south L3Out, тоді як тунелі ISN/IPN термінують **Spine** (`ALPHA-SPINE-101/102`).'
          ],
          resolution: [
            'Підключіться до `ALPHA-SPINE-101/102` (а не Border Leaf) і перевірте стан ISN/IPN командами `show bgp l2vpn evpn vrf overlay-1`, `show coop internal info` та `show isis dteps vrf overlay-1`.',
            'Перевірте звʼязність сайтів і таблиці трансляції EVPN на `NDO-CLUSTER-01` та через `moquery` на локальному APIC.'
          ]
        },
        {
          symptom: 'Керівництво пропонує розгорнути ACI Multi-Pod між DC-ALPHA і DR-GAMMA через WAN із затримкою 65ms RTT та без підтримки multicast задля економії ліцензій NDO',
          causes: [
            'Multi-Pod вимагає затримки синхронізації кластера APIC суворо **<50ms RTT**; вищий RTT загрожує розщепленням кластера APIC та повільною збіжністю БД.',
            'Класичний Multi-Pod потребує **PIM BiDir** в IPN для GIPo BUM трафіку, що часто блокується WAN-провайдерами.'
          ],
          resolution: [
            'Відхиліть Multi-Pod для `DR-GAMMA` та вимагайте **ACI Multi-Site** (`NDO-CLUSTER-01` + незалежний `APIC-GAMMA-01/02/03`) поверх чистого юнікаст IP ISN.',
            'Задокументуйте ізоляцію доменів відмов (незалежність оновлень, радіус ураження, толерантність до WAN RTT) як архітектурне обґрунтування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому полягає фундаментальна архітектурна відмінність між ACI Multi-Pod та ACI Multi-Site?',
          a: 'B1-B2: ACI Multi-Pod розтягує одну спільну фабрику ACI та один кластер APIC на кілька Pod, тоді як ACI Multi-Site зʼєднує повністю незалежні фабрики ACI — кожна зі своїм кластером APIC — через Nexus Dashboard Orchestrator (NDO). Деталі Senior: В EuroForge Multi-Pod (`DC-ALPHA` + `DC-BETA`) поділяє один `MIT`, один домен `IS-IS` (через OSPF IPN), одну базу `COOP` і вимагає `<50ms` RTT плюс PIM BiDir (або підтримуваний IR) у IPN. Multi-Site ізолює `APIC-ALPHA`, `APIC-BETA` й `APIC-GAMMA`, тримає IS-IS/COOP локально, застосовує head-end replication через юнікаст ISN і покладається на `NDO-CLUSTER-01` для узгодження схем та трансляції `VNID`/`pcTag`. Уточнення: Який варіант придатний для повноцінного Disaster Recovery? Лише ACI Multi-Site, оскільки помилка APIC чи конфігурації у Multi-Pod одночасно вражає всі Pod.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим ACI Multi-Site відрізняється від NX-OS VXLAN EVPN Multi-Site, щоб інженери не плутали їх під час діагностики?',
          a: 'B1-B2: NX-OS EVPN Multi-Site працює на стандартних комутаторах NX-OS Nexus 9000 під керуванням NDFC через Border Gateways, тоді як ACI Multi-Site працює на фабриках ACI під керуванням APIC/NDO, де міжсайтові тунелі термінують Spine. Деталі Senior: В NX-OS EVPN Multi-Site **Border Gateways (BGW)** термінують стандартні сесії VXLAN EVPN RFC 7432/8365 (`show nve multisite dci-links`) і не мають APIC, COOP чи метаданих `sclass`/`pcTag`. В ACI Multi-Site **ACI Spine** (`ALPHA-SPINE-101/102`) анонсують маршрути EVPN Type-2/5 та працюють як Anycast/Remote Proxy VTEP із **iVXLAN**, зберігаючи VNID і `pcTag` контрактів між сайтами. Уточнення: Чи може ACI напряму підняти EVPN Multi-Site із NX-OS BGW? Ні, як єдиний домен ACI Multi-Site — зʼєднання ACI з NX-OS будується через L3Out (`eBGP`) або зовнішні L2/L3-стики.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому традиційний L2 DCI (темна оптика з VLAN-транками або OTV) зазвичай не рекомендується між двома фабриками ACI порівняно з ACI Multi-Site?',
          a: 'B1-B2: Розтягування сирих L2 VLAN між ЦОД поширює широкомовні шторми, проблеми STP і невідомий юнікаст, втрачаючи теги безпеки ACI між фабриками. Деталі Senior: Якщо `BD-WEB-101` зʼєднати зовнішнім L2-транком між `DC-ALPHA` та `DC-BETA`, кінцеві точки втрачають ідентичність `sclass` на проводі — контракт `CON-WEB-TO-APP` не може надійно перевіряти вихідний `pcTag` без перекласифікації чи зовнішніх фаєрволів, а ARP/BUM перетинають DCI. ACI Multi-Site переносить метадані `iVXLAN` (`sclass`, `VNID`) між Spine і дозволяє NDO чітко керувати межами BUM. Уточнення: Коли зовнішній L2 DCI досі трапляється? Тимчасово під час поетапної міграції зі старих Catalyst на ACI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'EuroForge має DC-ALPHA і DC-BETA за 12 км (<2ms RTT) та DR-GAMMA за 180 км (18ms RTT). Обґрунтуйте, чи варто обʼєднувати DC-ALPHA і DC-BETA у Multi-Pod чи Multi-Site.',
          a: 'B1-B2: Попри 2ms RTT, вибір Multi-Site між DC-ALPHA та DC-BETA забезпечує незалежні домени оновлень і відмов APIC, якщо безперервність бізнесу вимагає повної ізоляції контролерів. Деталі Senior: Multi-Pod спрощує єдину консоль (`APIC-ALPHA-01/02/03` на обидва зали) та спільний VMM-кластер, що пасує тісно звʼязаній метро-зоні. Проте якщо `DC-ALPHA` і `DC-BETA` мають переживати помилку оновлення APIC, випадкове видалення `TEN-PRODUCTION` чи збій `infra` незалежно, розгортання окремих кластерів APIC під `NDO-CLUSTER-01` (Multi-Site) на всіх трьох майданчиках прибирає спільний радіус відмов кластера ціною дисципліни NDO. Уточнення: Яка ключова різниця в мережі IPN проти ISN? IPN Multi-Pod підключається до Spine і вимагає OSPF + PIM BiDir + DHCP Relay; ISN Multi-Site потребує лише юнікастного OSPF/BGP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір архітектури та зіставлення Control Plane між EuroForge DC-ALPHA, DC-BETA і DR-GAMMA',
        objectives: [
          'Класифікувати канали `DC-ALPHA` <-> `DC-BETA` та `DC-ALPHA` <-> `DR-GAMMA` між Single-Pod, Multi-Pod, Multi-Site і NX-OS EVPN Multi-Site.',
          'Визначити, які комутатори (`Spine`, `Border Leaf` чи `BGW`) термінують міжсайтові тунелі та де зберігається стан APIC/NDO.'
        ],
        steps: [
          'Перегляньте MO `fabricPod` та `infraCluster` на `APIC-ALPHA-01` (`Simulated evidence`) для перевірки ID Pod і пулів TEP (`10.0.0.0/16` проти `10.1.0.0/16`).',
          'Простежте, де термінуються сусіди `overlay-1` `MP-BGP EVPN` (`ALPHA-SPINE-101/102`), а де `L3OUT-WAN-BGP` (`ALPHA-BL-105/106`).',
          'Складіть карту того, які події відмови (оновлення APIC, видалення `VRF-PROD`, збій multicast в WAN) ізолюються у Multi-Site порівняно з Multi-Pod.'
        ]
      }
    },
    {
      title: 'Spektrum architektur Multi-Fabric: Single-Pod vs ACI Multi-Pod vs ACI Multi-Site vs NX-OS EVPN Multi-Site vs tradycyjny DCI',
      designBrief:
        'Sklasyfikuj modele połączeń EuroForge DC-ALPHA, DC-BETA i DR-GAMMA pomiędzy Single-Pod, ACI Multi-Pod, ACI Multi-Site, NX-OS VXLAN EVPN Multi-Site oraz tradycyjnym DCI bez mylenia fabryk ACI z bramami NX-OS Border Gateways.',
      overview:
        'Projektowanie połączeń między wieloma centrami danych wymaga ścisłego rozdzielenia **granic domen awarii**, **własności płaszczyzny sterowania** i **enkapsulacji płaszczyzny danych**. **Single-Pod ACI** wiąże wszystkie przełączniki leaf i spine (`DC-ALPHA`) w jedną domenę IS-IS/COOP/APIC; **ACI Multi-Pod** rozciąga ten *pojedynczy* klaster APIC i jedną fabrykę na `Pod 1` (`DC-ALPHA`) i `Pod 2` (`DC-BETA`) przez sieć L3 **Inter-Pod Network (IPN)** z RTT <50 ms; **ACI Multi-Site** łączy *całkowicie niezależne* fabryki ACI (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) — każdą z własnym klastrem APIC, IS-IS i COOP — zarządzane przez **Nexus Dashboard Orchestrator (NDO)** przez **Inter-Site Network (ISN)**. Inżynierowie nie mogą mylić **ACI Multi-Site** (międzyośrodkowy iVXLAN `MP-BGP EVPN` na Spine pod kontrolą NDO) z **NX-OS VXLAN EVPN Multi-Site** (bramy Border Gateways ze standardowym VXLAN Type-2/3/5 pod NDFC bez APIC, COOP i `pcTag` EPG) ani z **tradycyjnym DCI** (OTV, VPLS lub trunki L2 rozciągające STP).',
      keyConcepts: [
        {
          term: 'Spektrum własności Control Plane i zarządzania',
          detail: 'W **Single-Pod** i **ACI Multi-Pod** jeden klaster APIC (`APIC-ALPHA-01/02/03`) wdraża wspólną bazę MIT, dzieli ten sam tenant `infra` oraz uruchamia międzypodowy **MP-BGP EVPN** + **COOP** między przełącznikami spine. W **ACI Multi-Site** każdy ośrodek posiada autonomiczny klaster APIC (`APIC-ALPHA`, `APIC-BETA`, `APIC-GAMMA`) bez wspólnego IS-IS i COOP; **NDO** dystrybuuje schematy, a przełączniki spine wymieniają tłumaczone trasy **EVPN Type-2/5** oraz `vnid/pcTag`.'
        },
        {
          term: 'Ścisłe rozróżnienie: ACI Multi-Site vs NX-OS VXLAN EVPN Multi-Site',
          detail: '**NX-OS VXLAN EVPN Multi-Site** wykorzystuje **Border Gateways (BGW)** na przełącznikach Nexus 9000 zarządzanych przez **NDFC** (lub CLI), zakańczając standardowe nagłówki VXLAN RFC 8365/7432 przez **Anycast BGW VIP** i `Site-ID`. **ACI Multi-Site** nie ma BGW — rolę Proxy VTEP pełnią **ACI Spine** (`ALPHA-SPINE-101/102` <-> `BETA-SPINE-201/202`), przenosząc ACI **iVXLAN** (`sclass`/`pcTag`, `VNID`) przez sieć ISN.'
        },
        {
          term: 'Kompromisy tradycyjnego DCI (Dark Fiber L2 / OTV / EVPN-MPLS)',
          detail: 'Klasyczny DCI rozciąga VLAN-y bezpośrednio przez przełączniki L2 (propagując BPDU STP, burze unknown-unicast i pętle FHRP) lub korzysta z nakładek OTV/VPLS bez natywnych znaczników bezpieczeństwa whitelist. Rozciągnięcie `BD-WEB-101` surowym trunkiem L2 między `DC-ALPHA` a `DC-BETA` tworzy współdzielenie losu L2 bez zachowania kontraktów ACI.'
        },
        {
          term: 'Niezależność fabryk, złożoność wdrożenia i wysiłek migracji',
          detail: '**Single-Pod** ma najniższą złożoność, ale zerową izolację ośrodków. **Multi-Pod** wymaga OSPF, **PIM BiDir**, DHCP Relay w IPN oraz rygorystycznego `<50ms` RTT, działając jako jedna fabryka logiczna. **Multi-Site** usuwa PIM BiDir z WAN (replikacja head-end na spine, zwykły OSPF/eBGP ISN) i obsługuje globalne odległości (`>50ms`), kosztem utrzymywania oddzielnych klastrów APIC i NDO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Spektrum topologii połączeń międzyfabrycznych (EuroForge DC-ALPHA / DC-BETA / DR-GAMMA)',
          detail:
            'Porównanie ACI Multi-Pod, ACI Multi-Site i NX-OS EVPN Multi-Site:\n```\n1) ACI MULTI-POD (One APIC Cluster, <50ms RTT, PIM BiDir IPN)\n   [APIC-ALPHA-01..03] === manages ===> Pod 1 (10.0.0.0/16) & Pod 2 (10.1.0.0/16)\n   [ALPHA-SPINE] <-- OSPF + PIM BiDir + EVPN (IPN) --> [BETA-SPINE] (Shared COOP/MIT)\n\n2) ACI MULTI-SITE (Independent APIC Clusters, NDO, Head-End Repl ISN)\n   [NDO-CLUSTER-01] --> pushes Schema --> [APIC-ALPHA] (Site 1) & [APIC-GAMMA] (Site 3)\n   [ALPHA-SPINE] <-- eBGP EVPN + OSPF (ISN, Anycast TEP) --> [GAMMA-SPINE] (Isolated COOP/IS-IS)\n\n3) NX-OS VXLAN EVPN MULTI-SITE (NDFC, NO APIC, NO pcTag/COOP)\n   [Site A BGW] <-- Standard VXLAN EVPN Multi-Site (BGW VIP) --> [Site B BGW]\n```'
        },
        {
          title: 'Dlaczego EuroForge stosuje zarówno Multi-Pod (Metro), jak i Multi-Site (DR)',
          detail: 'W EuroForge `DC-ALPHA` i `DC-BETA` dzieli 12 km (`<2ms` RTT) i mogą działać jako dwa Pody w jednej metro-fabryce lub jako dwa niezależne ośrodki Multi-Site, gdy priorytetem jest izolacja aktualizacji APIC. Natomiast `DR-GAMMA` (`>150 km`, `18ms` RTT, niezależne zasilanie/WAN) MUSI wykorzystywać **ACI Multi-Site** orkiestrowane przez `NDO-CLUSTER-01` — nigdy Multi-Pod — aby awaria APIC lub błąd konfiguracji w `DC-ALPHA` nie wpłynęły na `DR-GAMMA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed wyborem między Multi-Pod a Multi-Site zmierz maksymalny optyczny RTT (`<50ms` dla kworum APIC w Multi-Pod), zweryfikuj wsparcie **PIM BiDir** na routerach IPN oraz upewnij się, że pule TEP nie nakładają się (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`). Ryzyko operacyjne: traktowanie ACI Multi-Pod jako granicy odtwarzania po awarii (DR) tworzy groźne współdzielenie losu — błąd aktualizacji APIC, przypadkowe usunięcie `VRF-PROD` lub awaria `infra` dotyka wszystkich Podów jednocześnie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: wyboru między Multi-Pod a Multi-Site nie da się przełączyć w locie bez reinicjalizacji Podów/Ośrodków (ponieważ różni się routing TEP i klastrowanie APIC). Bezpiecznym wyjściem jest uruchomienie drugiego ośrodka początkowo jako izolowanego Single-Pod (`Site 2` / `Site 3`) z DCI przez L3Out na czas wdrożenia NDO, co umożliwia deterministyczne wycofanie przez wycofanie prefiksów `L3OUT-WAN-BGP` / ISN BGP.'
        }
      ],
      cliTitles: [
        'Inspekcja stanu Spine BGP EVPN i topologii fabryki Multi-Pod / Multi-Site na APIC/Spine (Simulated evidence)',
        'Porównanie składni NX-OS EVPN Multi-Site BGW (fabryka bez ACI) w celu uniknięcia mylenia platform (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Na `APIC-ALPHA-01` polecenie `moquery -c fabricPod` wyświetla lokalne Pody (`Pod 1` oraz `Pod 2` w Multi-Pod), a `ALPHA-SPINE-101` pokazuje sąsiadów `overlay-1` `L2VPN EVPN` (spine drugiego Podu w Multi-Pod lub zdalnego ośrodka w Multi-Site). Z kolei NX-OS EVPN Multi-Site opiera się na bramach `nve` BGW (`show nve multisite`) bez APIC i semantyki `overlay-1` iVXLAN `pcTag`.',
      comparisonTable: {
        title: 'Macierz architektoniczna: Single-Pod vs ACI Multi-Pod vs ACI Multi-Site vs NX-OS EVPN Multi-Site vs tradycyjny DCI',
        headers: ['Wymiar', 'Single-Pod ACI', 'ACI Multi-Pod', 'ACI Multi-Site (NDO)', 'NX-OS EVPN Multi-Site', 'Tradycyjny DCI (L2/OTV)'],
        rows: [
          ['Control Plane', 'IS-IS + COOP + Spine RR (1 Pod)', '1 domena COOP/IS-IS + międzypodowy MP-BGP EVPN', 'Izolowane IS-IS/COOP na Site + międzysite eBGP EVPN', 'Standardowy BGP EVPN Type-2/3/5 przez BGW (bez COOP)', 'STP/nauka MAC lub OTV IS-IS'],
          ['Zarządzanie i polityki', 'Pojedynczy klaster APIC', 'Pojedynczy klaster APIC (przez Pody)', 'Niezależny APIC na Site + NDO 4.2(x)', 'NDFC lub lokalne CLI (bez APIC)', 'CLI na urządzeniach / osobny NMS'],
          ['Wymagania Underlay / WAN', 'Tylko lokalne łącza leaf-spine', 'IPN: OSPF, PIM BiDir, DHCP Relay, <50ms RTT, 9150B MTU', 'ISN: OSPF/BGP (bez multicast/PIM), >50ms OK, +50B MTU', 'Standardowy WAN IP (bez PIM), VIP-y BGW', 'Ciemne włókno L2 lub OTV/VPLS WAN'],
          ['Tagowanie bezpieczeństwa', 'Natywny iVXLAN sclass/pcTag', 'Natywny iVXLAN sclass/pcTag między Podami', 'Tłumaczenie sclass/pcTag przez globalne ID NDO', 'Brak ACI pcTag (tylko SGT lub VRF/ACL)', 'Brak (VLAN/ACL na ośrodek)'],
          ['Promień rażenia awarii', 'Cała fabryka (1 domena awarii)', 'Błąd APIC/MIT uderza we wszystkie Pody', 'Izolowany per Site (odrębne APIC/IS-IS/BGP)', 'Izolowany na fabrykę NX-OS przez BGW', 'Wysoka propagacja broadcast/STP L2'],
          ['Nakład migracji', 'Bazowy greenfield', 'Średni (IPN + Pod 2 + przeniesienie APIC)', 'Średnio-wysoki (onboarding fabryk do NDO)', 'Pełna wymiana platformy (nie-ACI)', 'Re-architektura starszych L2/L3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zespół operacyjny próbuje diagnozować straty między DC w ACI Multi-Site poleceniami NX-OS (`show nve multisite dci-links`) na ALPHA-BL-105 i komendy są odrzucane',
          causes: [
            'Inżynier pomylił **NX-OS VXLAN EVPN Multi-Site** (CLI bramy Border Gateway `nve` na autonomicznych/NDFC Nexus 9000) z **Cisco ACI Multi-Site** (iVXLAN po `overlay-1` na Spine).',
            'W trybie ACI przełączniki Border Leaf (`ALPHA-BL-105/106`) obsługują routing north-south L3Out, natomiast tunele ISN/IPN zakańczają przełączniki **Spine** (`ALPHA-SPINE-101/102`).'
          ],
          resolution: [
            'Zaloguj się na `ALPHA-SPINE-101/102` (nie na Border Leaf), aby sprawdzić stan ISN/IPN poleceniami `show bgp l2vpn evpn vrf overlay-1`, `show coop internal info` i `show isis dteps vrf overlay-1`.',
            'Zweryfikuj łączność ośrodków oraz tabele translacji EVPN na `NDO-CLUSTER-01` i przez `moquery` na lokalnym APIC.'
          ]
        },
        {
          symptom: 'Zarząd proponuje wdrożenie ACI Multi-Pod między DC-ALPHA a DR-GAMMA na łączu WAN o opóźnieniu 65ms RTT i bez obsługi multicast w celu oszczędności licencji NDO',
          causes: [
            'Multi-Pod wymaga opóźnienia synchronizacji klastra APIC ściśle **<50ms RTT**; wyższe RTT grozi rozpadem kworum APIC oraz wolną konwergencją bazy danych.',
            'Klasyczny Multi-Pod wymaga **PIM BiDir** w IPN dla ruchu GIPo BUM, co wielu operatorów WAN blokuje.'
          ],
          resolution: [
            'Odrzuć Multi-Pod dla `DR-GAMMA` i zastosuj **ACI Multi-Site** (`NDO-CLUSTER-01` + niezależny `APIC-GAMMA-01/02/03`) po czysto unicastowej sieci IP ISN.',
            'Udokumentuj rozdzielenie domen awarii (niezależność aktualizacji, promień rażenia, tolerancję WAN RTT) jako uzasadnienie architektoniczne.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica architektoniczna między ACI Multi-Pod a ACI Multi-Site?',
          a: 'B1-B2: ACI Multi-Pod rozciąga jedną wspólną fabrykę ACI i jeden klaster APIC na wiele Podów, podczas gdy ACI Multi-Site łączy całkowicie niezależne fabryki ACI — każdą z własnym klastrem APIC — za pomocą Nexus Dashboard Orchestrator (NDO). Szczegóły Senior: W EuroForge Multi-Pod (`DC-ALPHA` + `DC-BETA`) współdzieli jedno drzewo `MIT`, jedną domenę `IS-IS` (przez OSPF IPN), jedną bazę `COOP` i wymaga `<50ms` RTT oraz PIM BiDir (lub wspieranego IR) w IPN. Multi-Site izoluje `APIC-ALPHA`, `APIC-BETA` i `APIC-GAMMA`, utrzymuje IS-IS/COOP lokalnie, stosuje replikację head-end przez unicast ISN oraz wykorzystuje `NDO-CLUSTER-01` do dystrybucji schematów i translacji `VNID`/`pcTag`. Dopytanie: Które rozwiązanie nadaje się do pełnego Disaster Recovery? Wyłącznie ACI Multi-Site, bo błąd APIC lub konfiguracji w Multi-Pod uderza we wszystkie Pody naraz.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym ACI Multi-Site różni się od NX-OS VXLAN EVPN Multi-Site, aby inżynierowie nigdy ich nie mylili podczas diagnostyki?',
          a: 'B1-B2: NX-OS EVPN Multi-Site działa na klasycznych przełącznikach NX-OS Nexus 9000 zarządzanych przez NDFC z wykorzystaniem Border Gateways, natomiast ACI Multi-Site działa na fabrykach ACI pod APIC/NDO, gdzie tunele międzysiteowe zakańczają Spine. Szczegóły Senior: W NX-OS EVPN Multi-Site bramy **Border Gateways (BGW)** kończą standardowe sesje VXLAN EVPN RFC 7432/8365 (`show nve multisite dci-links`) i nie posiadają APIC, COOP ani metadanych `sclass`/`pcTag`. W ACI Multi-Site to **ACI Spine** (`ALPHA-SPINE-101/102`) rozgłaszają trasy EVPN Type-2/5 i działają jako Anycast/Remote Proxy VTEP z **iVXLAN**, przenosząc VNID i `pcTag` kontraktów między ośrodkami. Dopytanie: Czy ACI może nawiązać bezpośrednie EVPN Multi-Site z NX-OS BGW? Nie natywnie jako jedna domena ACI Multi-Site — integracja ACI z NX-OS realizowana jest przez L3Out (`eBGP`) lub zewnętrzne styki L2/L3.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego tradycyjny L2 DCI (trunki VLAN po ciemnym włóknie lub OTV) jest zwykle odradzany między dwiema fabrykami ACI w porównaniu z ACI Multi-Site?',
          a: 'B1-B2: Rozciąganie surowych sieci VLAN L2 między centrami danych rozprzestrzenia burze rozgłoszeniowe, problemy STP i nieznany ruch unicast, gubiąc znaczniki bezpieczeństwa ACI między fabrykami. Szczegóły Senior: Jeśli `BD-WEB-101` zostanie połączony zewnętrznym trunkiem L2 między `DC-ALPHA` a `DC-BETA`, punkty końcowe tracą tożsamość `sclass` na łączu — kontrakt `CON-WEB-TO-APP` nie zweryfikuje źródłowego `pcTag` bez ponownej klasyfikacji czy zewnętrznej zapory, a ramki ARP/BUM zalewają DCI. ACI Multi-Site przenosi metadane `iVXLAN` (`sclass`, `VNID`) między przełącznikami Spine i pozwala NDO precyzyjnie kontrolować granice BUM. Dopytanie: Kiedy zewnętrzny L2 DCI nadal występuje? Tymczasowo podczas etapowej migracji ze starszych przełączników Catalyst do ACI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'EuroForge posiada DC-ALPHA i DC-BETA oddalone o 12 km (<2ms RTT) oraz DR-GAMMA o 180 km (18ms RTT). Uzasadnij wybór Multi-Pod vs Multi-Site dla DC-ALPHA i DC-BETA.',
          a: 'B1-B2: Mimo 2ms RTT wybór Multi-Site między DC-ALPHA a DC-BETA gwarantuje niezależne domeny aktualizacji i awarii APIC, jeśli ciągłość biznesowa wymaga zerowego współdzielenia losu kontrolerów. Szczegóły Senior: Multi-Pod upraszcza pojedynczą konsolę zarządzania (`APIC-ALPHA-01/02/03` dla obu hal) oraz wspólną domenę VMM, co pasuje do ciasno sprzężonej strefy metro. Jeśli jednak `DC-ALPHA` i `DC-BETA` muszą niezależnie przetrwać błąd aktualizacji APIC, przypadkowe skasowanie `TEN-PRODUCTION` lub awarię `infra`, wdrożenie oddzielnych klastrów APIC pod `NDO-CLUSTER-01` (Multi-Site) we wszystkich trzech lokalizacjach eliminuje pojedynczy promień rażenia klastra kosztem dyscypliny NDO. Dopytanie: Jaka jest kluczowa różnica sieciowa między IPN a ISN? IPN Multi-Pod łączy się ze Spine i wymaga OSPF + PIM BiDir + DHCP Relay; ISN Multi-Site wymaga wyłącznie unicastowego OSPF/BGP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór architektury i mapowanie Control Plane pomiędzy EuroForge DC-ALPHA, DC-BETA i DR-GAMMA',
        objectives: [
          'Sklasyfikować połączenia `DC-ALPHA` <-> `DC-BETA` oraz `DC-ALPHA` <-> `DR-GAMMA` pomiędzy Single-Pod, Multi-Pod, Multi-Site i NX-OS EVPN Multi-Site.',
          'Zidentyfikować przełączniki (`Spine` vs `Border Leaf` vs `BGW`) zakańczające tunele międzysiteowe oraz miejsce przechowywania stanu APIC/NDO.'
        ],
        steps: [
          'Sprawdź obiekty `fabricPod` i `infraCluster` na `APIC-ALPHA-01` (`Simulated evidence`), weryfikując ID Podów i pule TEP (`10.0.0.0/16` vs `10.1.0.0/16`).',
          'Prześledź, gdzie zakańczane są sesje `overlay-1` `MP-BGP EVPN` (`ALPHA-SPINE-101/102`), a gdzie `L3OUT-WAN-BGP` (`ALPHA-BL-105/106`).',
          'Zmapuj, które awarie (aktualizacja APIC, usunięcie `VRF-PROD`, usterka multicast w WAN) są izolowane w Multi-Site w porównaniu z Multi-Pod.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-ms-multipod-architecture-ipn
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-multipod-architecture-ipn',
    {
      title: 'Архітектура ACI Multi-Pod, єдиний кластер APIC між Pod (<50ms RTT) та Inter-Pod Network (IPN: OSPF, PIM BiDir, DHCP Relay, 9150B MTU)',
      designBrief:
        'Спроєктуйте фабрику ACI Multi-Pod між EuroForge DC-ALPHA (Pod 1, TEP 10.0.0.0/16) і DC-BETA (Pod 2, TEP 10.1.0.0/16) із єдиним кластером APIC та резервованими IPN-маршрутизаторами з OSPF, PIM BiDir, DHCP Relay і 9150B MTU.',
      overview:
        '**Cisco ACI Multi-Pod** обʼєднує кілька окремих leaf-spine Pod (`Pod 1` у `DC-ALPHA` та `Pod 2` у `DC-BETA`) в **одну логічну фабрику ACI** під керуванням **єдиного розподіленого кластера APIC** (`APIC-ALPHA-01/02/03`). Замість прямого зʼєднання leaf між будівлями Multi-Pod зʼєднує **Spine (`ALPHA-SPINE-101/102` і `BETA-SPINE-201/202`)** через зовнішню L3-мережу **Inter-Pod Network (IPN)** із сабінтерфейсами, тегованими **VLAN `4`** (зарезервована інкапсуляція IPN/ISN, окрема від `Infra VLAN 3967`). Оскільки leaf у Pod 2 отримують TEP-адреси (`10.1.0.0/16`) від DHCP-серверів APIC у Pod 1 та передають iVXLAN BUM між Pod, IPN має забезпечувати **OSPF** юнікаст-маршрутизацію для унікальних пулів TEP, **PIM Bidirectional (BiDir)** multicast для GIPo (`225.0.0.0/15`), **IP DHCP Relay**, збереження **QoS CoS/DSCP**, **MTU щонайменше 9150 байт** (9000B навантаження + заголовок iVXLAN) і **<50ms RTT** для кворуму кластера APIC.',
      keyConcepts: [
        {
          term: 'Унікальні пули TEP для Pod і розміщення єдиного кластера APIC (<50ms RTT)',
          detail: 'Кожен Pod потребує власної неперетинної **підмережі TEP** (`Pod 1`: `10.0.0.0/16`; `Pod 2`: `10.1.0.0/16`) та виділених VIP-адрес data-plane/multicast-проксі (`L3-Evpn-Tep` / `Pod-Tep`). 3-вузловий кластер APIC (`APIC-ALPHA-01/02` у Pod 1, `APIC-ALPHA-03` у Pod 2) синхронізує шарди БД через TEP/OOB і вимагає `<50ms` RTT (`<10ms` рекомендовано), щоб уникнути втрати кворуму.'
        },
        {
          term: 'Обовʼязкові сервіси IPN: OSPF, PIM BiDir, DHCP Relay та VLAN 4',
          detail: 'Кожен аплінк Spine-до-IPN використовує маршрутизований сабінтерфейс **`vlan-4`** (`l3extOut` `infra` `IPN` — не плутати з `Infra VLAN 3967`, який лишається локально всередині кожного Pod!). IPN запускає **OSPF** (анонс TEP-пулів Pod і VIP), **PIM BiDir** (`ip pim bidir-enable` із Phantom RP для GIPo `225.0.0.0/15`) та **`ip dhcp relay address`** на TEP-адреси APIC для виявлення `Node 211..216`.'
        },
        {
          term: '9150-байтовий MTU в IPN і збереження QoS',
          detail: 'ACI додає 50-байтовий заголовок iVXLAN/Ethernet/UDP (або 54B із 802.1Q) до кадрів тенанта. Якщо `TEN-PRODUCTION` надсилає 9000B jumbo-кадри (iSCSI/vMotion), лінки IPN мають підтримувати **щонайменше `9150B` MTU** (або `9216B` наскрізно) зі збереженням біта `DF` — інакше великі пакети iVXLAN мовчки відкидаються на вході в IPN.'
        },
        {
          term: 'Примітка щодо релізів: PIM BiDir проти Multi-Pod Ingress Replication (DOC_RELEASE_DEPENDENT)',
          detail: 'Класичний ACI Multi-Pod вимагає **PIM BiDir** на маршрутизаторах IPN (`Nexus 7000/9000`, `ASR 9000`, `Catalyst 9500/9600`). Новіші релізи APIC (`5.2(x)` / `6.0(x)`) додали **Multi-Pod Ingress Replication (BUM Unicast)** на підтримуваних CloudScale spine (`N9K-C9332C` / `C9508-FM-E2`+) для IPN без multicast; перевіряйте матрицю сумісності Cisco перед відмовою від PIM BiDir.'
        }
      ],
      architectureDetails: [
        {
          title: 'Фізична та логічна архітектура IPN Multi-Pod EuroForge (Pod 1 <-> Pod 2)',
          detail:
            'DC-ALPHA (Pod 1) та DC-BETA (Pod 2), зʼєднані через дубльовану пару маршрутизаторів IPN:\n```\n[Pod 1: DC-ALPHA (TEP 10.0.0.0/16)]          [IPN-RTR-01 / IPN-RTR-02]          [Pod 2: DC-BETA (TEP 10.1.0.0/16)]\n  APIC-01/02 + ALPHA-LEAF (111..116)         * OSPF Area 0 (TEP + VIPs)         BETA-LEAF (211..216) + APIC-03\n             |                               * PIM BiDir (Phantom RP)                    |\n  [ALPHA-SPINE-101 / 102] === vlan-4 ===>    * DHCP Relay -> APIC TEPs     <=== vlan-4 === [BETA-SPINE-201 / 202]\n                                             * MTU >= 9150B, RTT < 50ms\n```'
        },
        {
          title: 'Чому використовується сабінтерфейс VLAN 4 замість Infra VLAN 3967',
          detail: 'Усередині `Pod 1` leaf і spine обмінюються LLDP/DHCP/OpFlex через `Infra VLAN 3967`. Проте Spine ACI автоматично налаштовують **`vlan-4`** (`encap vlan-4`) на L3-сабінтерфейсах `infra` до `IPN-RTR-01/02`. Фіксований маршрутизований `dot1q` сабінтерфейс (`4`) ізолює IPN від внутрішнього `Infra VLAN 3967` кожного Pod, дозволяючи зберігати біти QoS CoS (`802.1p` + DSCP) через переходи L3 IPN.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що апаратне забезпечення IPN підтримує **PIM BiDir** (багато маршрутизаторів підтримують лише PIM-SM — PIM-SM не працює для GIPo Multi-Pod!), налаштуйте пару loopback **Phantom RP** для `225.0.0.0/15`, увімкніть `ip dhcp relay` на інтерфейсах IPN до Spine та перевірте `ping df-bit` на `9150B` до виявлення Pod 2. Операційний ризик: невідповідність MTU IPN (`1500B` замість `9150B`) мовчки зриває синхронізацію БД кластера APIC і jumbo-потоки iVXLAN при статусі `OSPF FULL`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед підключенням spine `Pod 2` до `IPN-RTR-01/02` зробіть знімок APIC `configExportP` на `APIC-ALPHA-01` і тримайте інтерфейси IPN у стані `shutdown`. Якщо виявлення Pod 2 зависає або виникають петлі multicast в IPN, вимкніть сабінтерфейси `vlan-4` до `BETA-SPINE-201/202` і приберіть опис Pod 2 (`fvPodP`/`fabricSetupP`), залишаючи `Pod 1` (`DC-ALPHA`) повністю робочим.'
        }
      ],
      cliTitles: [
        'Еталонна конфігурація маршрутизатора IPN: OSPF, PIM BiDir Phantom RP, DHCP Relay та 9150B MTU (Simulated evidence)',
        'Перевірка пулів TEP Multi-Pod, сабінтерфейсів Spine IPN та стану OSPF/PIM на ALPHA-SPINE-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `fabricSetupP` показує `Pod 1` (`10.0.0.0/16`) та `Pod 2` (`10.1.0.0/16`); на `ALPHA-SPINE-101` команди `show ip ospf neighbors vrf overlay-1` і `show ip pim neighbor vrf overlay-1` підтверджують сусідство `FULL` OSPF та активних сусідів BiDir PIM до `IPN-RTR-01/02` через сабінтерфейси `vlan4`.',
      comparisonTable: {
        title: 'Обовʼязкові вимоги до IPN в ACI Multi-Pod проти типових помилок конфігурації',
        headers: ['Компонент IPN', 'Обовʼязкова специфікація', 'Призначення у Multi-Pod', 'Симптом у разі помилки'],
        rows: [
          ['Інкапсуляція IPN', 'Маршрутизований `dot1q` сабінтерфейс `vlan-4`', 'Штатна мітка `infra` сабінтерфейсу Spine-IPN', 'Немає сусідства OSPF/PIM; Pod 2 недосяжний'],
          ['Юнікаст-маршрутизація', 'OSPF (або BGP у нових релізах) у `overlay-1`', 'Анонсує пули TEP Pod 1/2 та EVPN VIP', 'Leaf Pod 2 не виявляються APIC або втрати EVPN'],
          ['Multicast (GIPo)', 'PIM BiDir + Phantom RP (`225.0.0.0/15`)', 'Будь-який spine/leaf може слати й приймати BUM', 'PIM-SM ламається; міжподовий ARP/BUM зникає'],
          ['DHCP Relay', '`ip dhcp relay address <APIC-TEP>`', 'Комутатори Pod 2 не мають L2-шляху до APIC DHCP', 'Leaf/Spine Pod 2 лишаються без TEP IP'],
          ['MTU каналу та RTT', '`>= 9150B` MTU, `< 50ms` RTT', '50B накладення iVXLAN + синхронізація кворуму APIC', 'Мовчазна втрата jumbo і розпад кворуму APIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BETA-SPINE-201 у Pod 2 отримує TEP IP 10.1.0.0/16, але BETA-LEAF-201 не проходить виявлення фабрики і не зʼявляється в `acidiag fnvread`',
          causes: [
            'На інтерфейсі маршрутизатора IPN до `BETA-SPINE-201` відсутній `ip dhcp relay address` до DHCP-релеїв APIC Pod 1 або OSPF не анонсує `10.1.0.0/16` назад у `Pod 1`.',
            'ACL або CoPP в IPN відкидає пакети DHCP UDP `67/68` (`Option 82`) між `Pod 2` та `APIC-ALPHA-01`.'
          ],
          resolution: [
            'Перевірте, що `ip dhcp relay address` на `IPN-RTR-01/02` вказує на всі infra IP APIC Pod 1 (`10.0.0.1`..`10.0.0.3`), а `ip dhcp snooping` не вирізає Option 82.',
            'Виконайте `show ip route 10.1.0.0/16 vrf overlay-1` на `ALPHA-SPINE-101` і перевірте DHCP Discover/Offer захопленням трафіку на `IPN-RTR`.'
          ]
        },
        {
          symptom: 'Юнікаст між Pod 1 і Pod 2 працює, проте ARP-запити для розтягнутих хостів BD-WEB-101 не проходять між Pod',
          causes: [
            'Маршрутизатори IPN налаштовано з **PIM Sparse-Mode (`PIM-SM`)** без `bidir` (`ip pim bidir-enable`), або маски підмережі **Phantom RP** однакові на обох IPN-маршрутизаторах, що спричиняє нестабільність вибору RP.',
            'Діапазон GIPo `225.0.0.0/15` пропущено в `group-list` RP `bidir` на одному з маршрутизаторів IPN.'
          ],
          resolution: [
            'Виконайте `show ip pim rp vrf IPN-ACI` на `IPN-RTR-01/02` і переконайтеся, що `225.0.0.0/15` вказує на спільний Phantom RP у режимі **`bidir`**.',
            'Задайте `/30` (`10.254.254.1/30`) на `IPN-RTR-01` та `/29` (`10.254.254.3/29`) на `IPN-RTR-02`, щоб найдовший префікс детерміновано обирав основний Phantom RP без призначення `.2` на інтерфейс.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ACI Multi-Pod вимагає в IPN саме PIM Bidirectional (BiDir) замість стандартного PIM Sparse-Mode (PIM-SM)?',
          a: 'B1-B2: Стандартний PIM-SM створює стан `(S,G)` для кожного джерела-leaf, що перевантажило б маршрутизатори IPN у великих фабриках, тоді як PIM BiDir будує спільні дерева `(*,G)`, де кожен leaf може і передавати, і приймати BUM. Деталі Senior: В ACI кожен leaf (`Node 111..216`) може генерувати інкапсульований BUM для розтягнутої групи GIPo (`225.0.0.0/15`). PIM-SM покладається на реєстрацію джерела та перемикання SPT (`(S,G)` = Leaves x BDs), тоді як **PIM BiDir** усуває реєстрацію джерела і тримає лише стан `(*,G)` до **Phantom RP** — ефективно масштабуючись між Pod. Уточнення: Що робити, якщо WAN-провайдер не підтримує PIM BiDir? Розгляньте Multi-Pod Ingress Replication (залежить від апаратури/релізу в APIC `5.2+`/`6.0+`) або впровадьте **ACI Multi-Site**, який працює виключно на юнікасті.',
          difficulty: 'Senior'
        },
        {
          q: 'Як працює механізм Phantom RP на резервованих IPN-маршрутизаторах Multi-Pod IPN-RTR-01 та IPN-RTR-02?',
          a: 'B1-B2: Phantom RP використовує віртуальну IP-адресу RP, яка не належить жодному маршрутизатору, і анонсується з різними масками підмережі, щоб один маршрутизатор перемагав за найдовшим префіксом, а інший миттєво перебирав роль при збої. Деталі Senior: На `IPN-RTR-01` loopback10 має `10.254.254.1/30` (охоплює `.2`), а на `IPN-RTR-02` — `10.254.254.3/29` (також охоплює `.2`), причому обидва вказують `10.254.254.2` як `bidir` RP. Оскільки `/30` перемагає `/29` в OSPF, усі PIM Join ідуть до `IPN-RTR-01`; при відмові `IPN-RTR-01` трафік одразу перенаправляється на `IPN-RTR-02` через `/29` без очікування таймерів виборів RP. Уточнення: Чому не призначити `.2` прямо на loopback? Бо PIM BiDir із Phantom RP відкидає пакети, якщо IP RP збігається з локальною адресою сусіда RPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер бачить Infra VLAN 3967 у Pod 1 та VLAN 4 на аплінках Spine до IPN. Це один і той самий VLAN, і чи має IPN пропускати VLAN 3967?',
          a: 'B1-B2: Ні — Infra VLAN 3967 залишається суворо всередині кожного Pod, а VLAN 4 є лише локальною міткою L3 dot1q-сабінтерфейсу між Spine та маршрутизаторами IPN. Деталі Senior: `Infra VLAN 3967` обслуговує внутрішній обмін LLDP/DHCP/iVXLAN між leaf і spine у межах `Pod 1` (`DC-ALPHA`) та `Pod 2` (`DC-BETA`) незалежно і НІКОЛИ не повинен комутуватися через IPN. На зʼєднаннях Spine-IPN ACI задає `encap vlan-4` виключно як точковий L3-сабінтерфейс, щоб IPN міг зберігати пріоритети QoS `802.1p` поряд із DSCP. Уточнення: Чи використовує `Pod 2` усередині також `3967`? Так, обидва Pod наслідують спільний фабричний `Infra VLAN 3967`, ізольований маршрутизованим IPN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбудеться, якщо затримка RTT між DC-ALPHA (Pod 1) та DC-BETA (Pod 2) в IPN зросте з 4ms до 85ms?',
          a: 'B1-B2: Multi-Pod порушить підтримувану Cisco межу <50ms RTT, що загрожує синхронізації шардів кластера APIC і може призвести до split-brain або повільного застосування політик. Деталі Senior: Оскільки `APIC-ALPHA-01/02/03` розподіляє шарди бази даних між Pod 1 і Pod 2, висока затримка та джитер зривають внутрішні пульси Raft/синхронізації та оновлення OpFlex. Наявне просування пакетів на leaf тимчасово продовжиться, але розкол кластера переведе ізольовану меншість у режим лише читання. Уточнення: Як захиститися від високої затримки WAN? Використовуйте **ACI Multi-Site** із локальними кластерами APIC на кожному сайті замість Multi-Pod.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка передумов IPN Multi-Pod (OSPF, PIM BiDir Phantom RP, DHCP Relay і MTU) між Pod 1 та Pod 2',
        objectives: [
          'Перевірити неперетинні пули TEP для Pod (`10.0.0.0/16` проти `10.1.0.0/16`) та L3-сабінтерфейси `vlan-4` на Spine.',
          'Підтвердити конфігурацію найдовшого префікса Phantom RP і сусідів `overlay-1` OSPF/PIM BiDir.'
        ],
        steps: [
          'Огляньте `fabricSetupP` та політики `l3extOut` `infra` Multi-Pod на `APIC-ALPHA-01`.',
          'Перевірте `show ip ospf neighbors vrf overlay-1` та `show ip pim neighbor vrf overlay-1` на `ALPHA-SPINE-101`.',
          'Перевірте наскрізний Path MTU IPN (`9150` байт із прапорцем DF) між `IPN-RTR-01` і `IPN-RTR-02` перед підключенням `Pod 2`.'
        ]
      }
    },
    {
      title: 'Architektura ACI Multi-Pod, pojedynczy klaster APIC między Podami (<50ms RTT) oraz Inter-Pod Network (IPN: OSPF, PIM BiDir, DHCP Relay, 9150B MTU)',
      designBrief:
        'Zaprojektuj fabrykę ACI Multi-Pod między EuroForge DC-ALPHA (Pod 1, TEP 10.0.0.0/16) i DC-BETA (Pod 2, TEP 10.1.0.0/16) z pojedynczym klastrem APIC oraz redundantnymi routerami IPN skonfigurowanymi pod OSPF, PIM BiDir, DHCP Relay i 9150B MTU.',
      overview:
        '**Cisco ACI Multi-Pod** łączy kilka oddzielnych Podów leaf-spine (`Pod 1` w `DC-ALPHA` oraz `Pod 2` w `DC-BETA`) w **jedną logiczną fabrykę ACI** zarządzaną przez **jeden rozproszony klaster APIC** (`APIC-ALPHA-01/02/03`). Zamiast łączyć przełączniki leaf między budynkami, Multi-Pod spina przełączniki **Spine (`ALPHA-SPINE-101/102` i `BETA-SPINE-201/202`)** przez zewnętrzną sieć L3 **Inter-Pod Network (IPN)** na subinterfejsach oznaczonych **VLAN `4`** (zarezerwowana enkapsulacja IPN/ISN, odrębna od `Infra VLAN 3967`). Ponieważ przełączniki leaf w Pod 2 pobierają adresy TEP (`10.1.0.0/16`) z serwerów DHCP na APIC w Pod 1 i przesyłają ruch iVXLAN BUM między Podami, sieć IPN musi zapewniać trasowanie unicast **OSPF** dla unikalnych pul TEP, **PIM Bidirectional (BiDir)** multicast dla GIPo (`225.0.0.0/15`), **IP DHCP Relay**, zachowanie **QoS CoS/DSCP**, **MTU minimum 9150 bajtów** (9000B ładunku + narzut iVXLAN) oraz **<50ms RTT** dla kworum klastra APIC.',
      keyConcepts: [
        {
          term: 'Unikalne pule TEP Podów i rozmieszczenie pojedynczego klastra APIC (<50ms RTT)',
          detail: 'Każdy Pod wymaga własnej rozłącznej **podsieci TEP** (`Pod 1`: `10.0.0.0/16`; `Pod 2`: `10.1.0.0/16`) oraz dedykowanych adresów VIP dla proxy danych/multicast (`L3-Evpn-Tep` / `Pod-Tep`). 3-węzłowy klaster APIC (`APIC-ALPHA-01/02` w Pod 1, `APIC-ALPHA-03` w Pod 2) synchronizuje shardy bazy przez TEP/OOB i wymaga `<50ms` RTT (`<10ms` zalecane), by zapobiec fluktuacjom kworum.'
        },
        {
          term: 'Obowiązkowe usługi IPN: OSPF, PIM BiDir, DHCP Relay oraz VLAN 4',
          detail: 'Każdy uplink Spine-do-IPN używa trasowanego subinterfejsu **`vlan-4`** (`l3extOut` `infra` `IPN` — nie mylić z `Infra VLAN 3967`, który pozostaje lokalny wewnątrz każdego Podu!). IPN uruchamia **OSPF** (rozgłaszający pule TEP Podów i VIP-y), **PIM BiDir** (`ip pim bidir-enable` z Phantom RP dla GIPo `225.0.0.0/15`) oraz **`ip dhcp relay address`** wskazujący na adresy TEP APIC, aby wykryć `Node 211..216`.'
        },
        {
          term: '9150-bajtowe MTU sieci IPN i zachowanie QoS',
          detail: 'ACI dodaje 50-bajtowy nagłówek iVXLAN/Ethernet/UDP (lub 54B z 802.1Q) do ramek dzierżawcy. Jeśli `TEN-PRODUCTION` wysyła ramki jumbo 9000B (iSCSI/vMotion), łącza IPN muszą wspierać **co najmniej `9150B` MTU** (lub `9216B` end-to-end) z poszanowaniem bitu `DF` — w przeciwnym razie pakiety jumbo iVXLAN znikają po cichu na wejściu do IPN.'
        },
        {
          term: 'Uwaga wersyjna: PIM BiDir vs Multi-Pod Ingress Replication (DOC_RELEASE_DEPENDENT)',
          detail: 'Klasyczne ACI Multi-Pod wymaga **PIM BiDir** na routerach IPN (`Nexus 7000/9000`, `ASR 9000`, `Catalyst 9500/9600`). Nowsze wydania APIC (`5.2(x)` / `6.0(x)`) wprowadziły **Multi-Pod Ingress Replication (BUM Unicast)** na wspieranych platformach spine CloudScale (`N9K-C9332C` / `C9508-FM-E2`+) dla IPN bez multicastu; przed rezygnacją z PIM BiDir zweryfikuj matrycę zgodności Cisco.'
        }
      ],
      architectureDetails: [
        {
          title: 'Fizyczna i logiczna architektura IPN Multi-Pod EuroForge (Pod 1 <-> Pod 2)',
          detail:
            'DC-ALPHA (Pod 1) oraz DC-BETA (Pod 2) połączone przez redundantną parę routerów IPN:\n```\n[Pod 1: DC-ALPHA (TEP 10.0.0.0/16)]          [IPN-RTR-01 / IPN-RTR-02]          [Pod 2: DC-BETA (TEP 10.1.0.0/16)]\n  APIC-01/02 + ALPHA-LEAF (111..116)         * OSPF Area 0 (TEP + VIPs)         BETA-LEAF (211..216) + APIC-03\n             |                               * PIM BiDir (Phantom RP)                    |\n  [ALPHA-SPINE-101 / 102] === vlan-4 ===>    * DHCP Relay -> APIC TEPs     <=== vlan-4 === [BETA-SPINE-201 / 202]\n                                             * MTU >= 9150B, RTT < 50ms\n```'
        },
        {
          title: 'Dlaczego stosuje się subinterfejs VLAN 4 zamiast Infra VLAN 3967',
          detail: 'Wewnątrz `Pod 1` przełączniki leaf i spine wymieniają ruch LLDP/DHCP/OpFlex w `Infra VLAN 3967`. Natomiast Spine ACI automatycznie konfigurują **`vlan-4`** (`encap vlan-4`) na subinterfejsach L3 `infra` w kierunku `IPN-RTR-01/02`. Stały trasowany subinterfejs `dot1q` (`4`) oddziela IPN od wewnętrznego `Infra VLAN 3967` każdego Podu, zachowując bity QoS CoS (`802.1p` + DSCP) przez przeskoki L3 IPN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź obsługę **PIM BiDir** na sprzęcie IPN (wiele routerów obsługuje tylko PIM-SM — PIM-SM nie działa dla GIPo Multi-Pod!), skonfiguruj parę loopback **Phantom RP** dla `225.0.0.0/15`, włącz `ip dhcp relay` na interfejsach IPN w stronę Spine i przetestuj `ping df-bit` na `9150B` przed wykrywaniem Pod 2. Ryzyko operacyjne: zaniżone MTU w IPN (`1500B` zamiast `9150B`) po cichu psuje synchronizację bazy klastra APIC i przepływy jumbo iVXLAN mimo stanu `OSPF FULL`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed podłączeniem spine `Pod 2` do `IPN-RTR-01/02` wykonaj migawkę APIC `configExportP` na `APIC-ALPHA-01` i utrzymuj interfejsy IPN w stanie `shutdown`. Jeśli wykrywanie Pod 2 utknie lub wystąpią pętle multicast w IPN, zamknij subinterfejsy `vlan-4` w stronę `BETA-SPINE-201/202` i usuń konfigurację Pod 2 (`fvPodP`/`fabricSetupP`), zachowując pełną sprawność `Pod 1` (`DC-ALPHA`).'
        }
      ],
      cliTitles: [
        'Wzorcowa konfiguracja routera IPN: OSPF, PIM BiDir Phantom RP, DHCP Relay i 9150B MTU (Simulated evidence)',
        'Weryfikacja pul TEP Multi-Pod, subinterfejsów Spine IPN oraz stanu OSPF/PIM na ALPHA-SPINE-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `fabricSetupP` wyświetla `Pod 1` (`10.0.0.0/16`) i `Pod 2` (`10.1.0.0/16`); na `ALPHA-SPINE-101` polecenia `show ip ospf neighbors vrf overlay-1` oraz `show ip pim neighbor vrf overlay-1` potwierdzają sąsiedztwa `FULL` OSPF i aktywnych sąsiadów BiDir PIM z `IPN-RTR-01/02` na subinterfejsach `vlan4`.',
      comparisonTable: {
        title: 'Obowiązkowe wymagania IPN w ACI Multi-Pod vs częste błędy konfiguracji',
        headers: ['Komponent IPN', 'Obowiązkowa specyfikacja', 'Rola w Multi-Pod', 'Objaw przy błędnej konfiguracji'],
        rows: [
          ['Enkapsulacja IPN', 'Trasowany subinterfejs `dot1q` `vlan-4`', 'Domyślny znacznik `infra` subinterfejsu Spine-IPN', 'Brak sąsiedztwa OSPF/PIM; Pod 2 nieosiągalny'],
          ['Routing Unicast', 'OSPF (lub BGP w nowszych wydaniach) w `overlay-1`', 'Rozgłasza pule TEP Pod 1/2 oraz EVPN VIP', 'Leafy Pod 2 nie wykrywają APIC lub straty EVPN'],
          ['Multicast (GIPo)', 'PIM BiDir + Phantom RP (`225.0.0.0/15`)', 'Każdy spine/leaf może nadawać i odbierać BUM', 'PIM-SM zawodzi; międzypodowy ARP/BUM ginie'],
          ['DHCP Relay', '`ip dhcp relay address <APIC-TEP>`', 'Przełączniki Pod 2 nie mają L2 do APIC DHCP', 'Leaf/Spine Pod 2 bez adresu TEP IP'],
          ['MTU ścieżki i RTT', '`>= 9150B` MTU, `< 50ms` RTT', '50B narzutu iVXLAN + synchronizacja kworum APIC', 'Ciche zrzucanie jumbo i rozpad kworum APIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BETA-SPINE-201 w Pod 2 otrzymuje TEP IP 10.1.0.0/16, lecz BETA-LEAF-201 nie przechodzi wykrywania fabryki i nie pojawia się w `acidiag fnvread`',
          causes: [
            'Interfejs routera IPN w stronę `BETA-SPINE-201` nie posiada `ip dhcp relay address` wskazującego na przekaźniki DHCP APIC w Pod 1 lub OSPF nie rozgłasza `10.1.0.0/16` z powrotem do `Pod 1`.',
            'Lista ACL lub CoPP w IPN blokuje pakiety DHCP UDP `67/68` (`Option 82`) między `Pod 2` a `APIC-ALPHA-01`.'
          ],
          resolution: [
            'Sprawdź, czy `ip dhcp relay address` na `IPN-RTR-01/02` wskazuje na wszystkie adresy infra APIC Pod 1 (`10.0.0.1`..`10.0.0.3`), a `ip dhcp snooping` nie usuwa Option 82.',
            'Zweryfikuj `show ip route 10.1.0.0/16 vrf overlay-1` na `ALPHA-SPINE-101` oraz wykonaj zrzut pakietów DHCP Discover/Offer na `IPN-RTR`.'
          ]
        },
        {
          symptom: 'Ruch unicast działa między Pod 1 a Pod 2, ale zapytania ARP dla rozciągniętych hostów BD-WEB-101 zawodzą między Podami',
          causes: [
            'Routery IPN skonfigurowano w trybie **PIM Sparse-Mode (`PIM-SM`)** bez `bidir` (`ip pim bidir-enable`) albo maska podsieci **Phantom RP** jest identyczna na obu routerach IPN, destabilizując wybór RP.',
            'Zakres GIPo `225.0.0.0/15` pominięto na liście grup `bidir` RP na jednym z routerów IPN.'
          ],
          resolution: [
            'Wykonaj `show ip pim rp vrf IPN-ACI` na `IPN-RTR-01/02` i potwierdź, że `225.0.0.0/15` wskazuje na wspólny Phantom RP w trybie **`bidir`**.',
            'Ustaw `/30` (`10.254.254.1/30`) na `IPN-RTR-01` i `/29` (`10.254.254.3/29`) na `IPN-RTR-02`, aby reguła najdłuższego dopasowania deterministycznie wybierała podstawowy Phantom RP bez przypisywania `.2` do interfejsu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ACI Multi-Pod wymaga w IPN protokołu PIM Bidirectional (BiDir) zamiast standardowego PIM Sparse-Mode (PIM-SM)?',
          a: 'B1-B2: Standardowy PIM-SM tworzy stan `(S,G)` dla każdego przełącznika źródłowego leaf, co przeciążyłoby routery IPN w dużych fabrykach, podczas gdy PIM BiDir buduje współdzielone drzewa `(*,G)`, na których każdy leaf może zarówno nadawać, jak i odbierać ruch BUM. Szczegóły Senior: W ACI każdy leaf (`Node 111..216`) może nadawać kapsułkowany ruch BUM dla rozciągniętej grupy GIPo (`225.0.0.0/15`). PIM-SM opiera się na rejestracji źródła i przełączeniu SPT (`(S,G)` = Leaves x BDs), natomiast **PIM BiDir** eliminuje rejestrację źródła i utrzymuje wyłącznie stan `(*,G)` w kierunku **Phantom RP** — skalując się czysto między Podami. Dopytanie: Co zrobić, jeśli operator WAN nie wspiera PIM BiDir? Rozważ Multi-Pod Ingress Replication (zależne od sprzętu/wersji w APIC `5.2+`/`6.0+`) lub wdróż **ACI Multi-Site**, działające wyłącznie w oparciu o unicast.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak działa mechanizm Phantom RP na redundantnych routerach IPN Multi-Pod IPN-RTR-01 i IPN-RTR-02?',
          a: 'B1-B2: Phantom RP wykorzystuje wirtualny adres IP RP nieprzypisany do żadnego routera, rozgłaszany z różnymi maskami podsieci, dzięki czemu jeden router wygrywa najdłuższym prefiksem, a drugi przejmuje rolę przy awarii. Szczegóły Senior: Na `IPN-RTR-01` loopback10 ma `10.254.254.1/30` (obejmujący `.2`), a `IPN-RTR-02` ma `10.254.254.3/29` (również obejmujący `.2`), przy czym oba konfigurują `10.254.254.2` jako `bidir` RP. Ponieważ `/30` wygrywa z `/29` w OSPF, wszystkie zgłoszenia PIM Join trafiają do `IPN-RTR-01`; po awarii `IPN-RTR-01` ruch natychmiast kieruje się do `IPN-RTR-02` przez `/29` bez czekania na timery elekcji RP. Dopytanie: Dlaczego nie przypisać `.2` bezpośrednio na loopback? Ponieważ PIM BiDir z Phantom RP odrzuca pakiety, gdy adres IP RP pokrywa się z interfejsem sąsiada RPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier zauważa Infra VLAN 3967 w Pod 1 oraz VLAN 4 na uplinkach Spine do IPN. Czy to ten sam VLAN i czy IPN musi przenosić VLAN 3967?',
          a: 'B1-B2: Nie — Infra VLAN 3967 pozostaje wyłącznie wewnątrz każdego Podu, natomiast VLAN 4 jest tylko lokalnym znacznikiem subinterfejsu L3 dot1q między Spine a routerami IPN. Szczegóły Senior: `Infra VLAN 3967` obsługuje wewnętrzną wymianę LLDP/DHCP/iVXLAN między leaf i spine w ramach `Pod 1` (`DC-ALPHA`) oraz `Pod 2` (`DC-BETA`) niezależnie i NIGDY nie może być mostkowany przez IPN. Na połączeniach Spine-IPN ACI ustawia `encap vlan-4` wyłącznie jako punktowy subinterfejs L3, umożliwiając IPN przenoszenie bitów QoS `802.1p` obok DSCP. Dopytanie: Czy `Pod 2` używa wewnętrznie również `3967`? Tak, oba Pody dziedziczą wspólny fabryczny `Infra VLAN 3967`, izolowany przez trasowane IPN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli opóźnienie RTT między DC-ALPHA (Pod 1) a DC-BETA (Pod 2) w sieci IPN wzrośnie z 4ms do 85ms?',
          a: 'B1-B2: Multi-Pod naruszy wspierany przez Cisco limit <50ms RTT, zagrażając synchronizacji shardów klastra APIC oraz grożąc rozszczepieniem klastra (split-brain) lub powolnym zatwierdzaniem polityk. Szczegóły Senior: Ponieważ `APIC-ALPHA-01/02/03` rozdziela shardy bazy danych między Pod 1 i Pod 2, podwyższone opóźnienie i jitter zaburzają wewnętrzne pakiety kontrolne Raft oraz aktualizacje OpFlex. Istniejące przekazywanie na leafach trwa tymczasowo dalej, ale utrata spójności blokuje zapisy w partycji mniejszościowej. Dopytanie: Jak zabezpieczyć się przed wysokim opóźnieniem WAN? Zastosuj **ACI Multi-Site** z lokalnymi klastrami APIC w każdym ośrodku zamiast Multi-Pod.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja wymagań wstępnych IPN Multi-Pod (OSPF, PIM BiDir Phantom RP, DHCP Relay i MTU) między Pod 1 a Pod 2',
        objectives: [
          'Zweryfikować rozłączne pule TEP Podów (`10.0.0.0/16` vs `10.1.0.0/16`) oraz subinterfejsy L3 `vlan-4` na Spine.',
          'Potwierdzić konfigurację najdłuższego prefiksu Phantom RP i sąsiadów `overlay-1` OSPF/PIM BiDir.'
        ],
        steps: [
          'Zbadaj `fabricSetupP` oraz polityki `l3extOut` `infra` Multi-Pod na `APIC-ALPHA-01`.',
          'Sprawdź `show ip ospf neighbors vrf overlay-1` oraz `show ip pim neighbor vrf overlay-1` na `ALPHA-SPINE-101`.',
          'Przetestuj ścieżkę MTU IPN end-to-end (`9150` bajtów z bitem DF) między `IPN-RTR-01` a `IPN-RTR-02` przed dołączeniem `Pod 2`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-ms-multipod-control-data-failures
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-multipod-control-data-failures',
    {
      title: 'Control Plane Multi-Pod (MP-BGP EVPN між Spine та COOP), GIPo Multicast BUM і поведінка при Split-Brain APIC / відмові IPN',
      designBrief:
        'Простежте міжподову синхронізацію маршрутів (перерозподіл COOP-у-MP-BGP EVPN на spine), реплікацію GIPo multicast BUM між Pod і точну поведінку кворуму APIC split-brain при розриві IPN в EuroForge.',
      overview:
        'Усередині одного Pod leaf-комутатори запитують spine через **COOP** про розташування невідомих кінцевих точок; між Pod протоколи **IS-IS** і **COOP** лишаються ізольованими *всередині кожного Pod*, тоді як **Spine (`ALPHA-SPINE-101/102` <-> `BETA-SPINE-201/202`) встановлюють сусідство `MP-BGP L2VPN EVPN`** в `overlay-1` для синхронізації MAC/IP кінцевих точок (`Type-2`) та підмереж BD/зовнішніх префіксів (`Type-5`) між `Pod 1` і `Pod 2`. У data plane leaf в `Pod 1` інкапсулює юнікаст напряму до TEP віддаленого leaf (`10.1.x.y`), вивченого через EVPN, а розтягнутий L2 BUM-трафік використовує **GIPo multicast (`225.0.0.0/15`)** через IPN із захистом від петель **Source-TEP Proxy**. Оскільки єдиний кластер APIC охоплює обидва Pod (2 APIC в `DC-ALPHA`, 1 APIC у `DC-BETA`), розрив IPN спричиняє асиметричний **split-brain кворуму APIC**: більшість лишається read-write, а меншість переходить у read-only.',
      keyConcepts: [
        {
          term: 'Синхронізація COOP-у-EVPN між Spine різних Pod',
          detail: 'Коли `App-01` (`10.102.1.21`) підключається до `BETA-LEAF-201` (`Node 211`, TEP `10.1.0.21`), `Node 211` надсилає оновлення **COOP** на `BETA-SPINE-201/202`. `BETA-SPINE` перерозподіляє запис із COOP у **MP-BGP EVPN Type-2** (`MAC/IP` + TEP `Pod 2`) до `ALPHA-SPINE-101/102`, які імпортують його в локальну базу **COOP** Pod 1 — тож `ALPHA-LEAF-101` (`Node 111`) знаходить `10.102.1.21` без спільного IS-IS між Pod!'
        },
        {
          term: 'Прямий юнікаст до leaf проти Spine Proxy та GIPo Multicast BUM',
          detail: 'Щойно `Node 111` дізнається віддалений TEP `10.1.0.21` у локальній таблиці EP, він шле iVXLAN юнікаст напряму на `10.1.0.21` через IPN. При промаху unknown-unicast (`unk-ucast: proxy`) `Node 111` інкапсулює пакет на Anycast Proxy TEP `ALPHA-SPINE`, який передає його через IPN до Proxy TEP `BETA-SPINE` (`COOP`) -> `10.1.0.21`. Розтягнутий L2 BUM використовує групу **GIPo** через PIM BiDir в IPN.'
        },
        {
          term: 'Split-Horizon та запобігання петлям на лінках Spine-IPN',
          detail: 'Щоб BUM-кадр із `Pod 1` через `GIPo` не повернувся назад у `Pod 1` через `ALPHA-SPINE-102` або не відбився від `BETA-SPINE-202`, spine фільтрують зовнішній Source-TEP через правила **VTEP-to-IPN / External-TEP** split-horizon та не реінжектують прийняті з IPN multicast-потоки назад у IPN.'
        },
        {
          term: 'Відмова IPN та поведінка split-brain кворуму кластера APIC',
          detail: 'Нехай `APIC-ALPHA-01/02` розміщені в `Pod 1` (`2/3` кворуму), а `APIC-ALPHA-03` — у `Pod 2` (`1/3`). При повному розриві IPN: (1) локальний трафік всередині `Pod 1` і `Pod 2` триває нормально; (2) міжподовий трафік зникає; (3) APIC у `Pod 1` зберігають **кворум (2 із 3)** і режим **read-write**; (4) `APIC-ALPHA-03` у `Pod 2` втрачає кворум і переходить у **read-only**, блокуючи зміни в Pod 2 до відновлення IPN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Control Plane Multi-Pod (COOP <-> MP-BGP EVPN) та шлях пакетів у Data Plane',
          detail:
            'Міжподовий рух пакетів і Control Plane (`Web-01` у Pod 1 -> `App-01` у Pod 2):\n```\n[BETA-LEAF-201 (10.1.0.21)] --(1) COOP--> [BETA-SPINE-201] --(2) EVPN Type-2 (IPN)--> [ALPHA-SPINE-101]\n       ^                                                                                       |\n       | (4) iVXLAN Unicast (Src 10.0.0.11 -> Dst 10.1.0.21 over IPN)                          v (3) COOP\n[ALPHA-LEAF-101 (10.0.0.11)] <-------------------------------------------------------- (COOP DB updated)\n* BUM / ARP Flood: ALPHA-LEAF-101 -> GIPo 225.x.y.z -> IPN PIM BiDir -> BETA-SPINE -> BETA-LEAFs\n```'
        },
        {
          title: 'Чому розміщення APIC у Multi-Pod (2+1 проти 3+0+Standby) є критичним',
          detail: 'При схемі 3 APIC `2` (`Pod 1`) + `1` (`Pod 2`) повна втрата `Pod 1` залишає `APIC-ALPHA-03` (`1/3`) **без кворуму**, блокуючи аварійні зміни L3Out або EPG у `Pod 2`, доки адміністратор примусово не перекластеризує вузол або не відновить контролер. Додавання **4-го APIC** (або перехід на **ACI Multi-Site**) усуває цю асиметричну пастку кворуму.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: налаштуйте міжподове сусідство `overlay-1` BGP EVPN між УСІМА spine Pod 1 і Pod 2 та перевірте наявність маршрутів `POD-TEP` / `Data-Plane TEP` в OSPF до розтягування BD. Операційний ризик: якщо після split-brain APIC виконати суперечливі аварійні зміни на ізольованому контролері, подальше зʼєднання IPN спричинить конфлікт БД; ніколи не скидайте кворум на ізольованому кластері без процедури Cisco TAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо шторм маршрутів `MP-BGP EVPN` або multicast-петля GIPo дестабілізує `Pod 1` під час переключення, ізолюйте `Pod 2`, вимкнувши сусідство `infra` BGP EVPN або закривши аплінки `vlan-4` на `BETA-SPINE-201/202` — це збереже стабільність внутрішнього COOP/IS-IS у `DC-ALPHA` на час корекції IPN.'
        }
      ],
      cliTitles: [
        'Перевірка перерозподілу COOP-у-EVPN та кінцевих точок віддаленого Pod на ALPHA-SPINE-101 (Simulated evidence)',
        'Інспекція кворуму кластера APIC і стану просування GIPo multicast між Pod (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary vrf overlay-1` показує сусідства `Established` до `BETA-SPINE-201/202`; `show coop internal info ip-db` відображає `10.102.1.21` через `10.1.0.21` (`Pod 2`), а `acidiag avread` підтверджує стан `fully-fit` (`Data` + `Health`) для `3/3` контролерів APIC.',
      comparisonTable: {
        title: 'Поведінка Control та Data Plane Multi-Pod: усередині Pod проти між Pod',
        headers: ['Площина / Механізм', 'Усередині Pod (DC-ALPHA Pod 1)', 'Між Pod (Pod 1 <-> Pod 2 через IPN)'],
        rows: [
          ['Маршрутизація Underlay', 'Внутрішній IS-IS (`overlay-1`)', 'OSPF (або BGP) через `vlan-4` в IPN'],
          ['Синхронізація каталогу EP', 'Leaf -> Spine `COOP`', 'Spine-to-Spine `MP-BGP L2VPN EVPN` (`Type-2` / `Type-5`)'],
          ['Невідомий юнікаст', 'Leaf -> Spine Proxy Pod 1 (`COOP`) -> Leaf', 'Leaf -> Pod 1 Spine -> Pod 2 Spine Proxy -> Pod 2 Leaf'],
          ['Відомий юнікаст', 'Прямий iVXLAN leaf-to-leaf (`10.0.x.y`)', 'Прямий iVXLAN leaf-to-leaf (`10.0.x.y` -> `10.1.x.z`)'],
          ['Заливання BUM', 'Локальне дерево multicast GIPo Pod', 'Дерево GIPo **PIM BiDir** через IPN (`225.0.0.0/15`)'],
          ['Вплив розриву IPN', 'Внутрішньоподовий трафік триває нормально', 'Міжподовий зникає; APIC меншості (1/3) у Read-Only']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кінцеві точки у Pod 2 (10.102.1.21) видно в COOP Pod 2 на BETA-SPINE-201, але leaf-и Pod 1 відкидають трафік до 10.102.1.21 із промахами Spine Proxy',
          causes: [
            'Сесія `MP-BGP L2VPN EVPN` між `ALPHA-SPINE-101/102` і `BETA-SPINE-201/202` у стані `Idle`/`Active` через недосяжність loopback `overlay-1` або помилковий Spine BGP RR/ASN.',
            'OSPF в IPN не анонсує EVPN loopback Spine або Proxy TEP Pod 2 (`10.1.x.x`) у Pod 1.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn summary vrf overlay-1` на `ALPHA-SPINE-101` і переконайтеся, що `State/PfxRcd` має статус Established.',
            'Перевірте `show ip route vrf overlay-1` на `ALPHA-SPINE-101` для досяжності Router-ID/TEP loopback Spine Pod 2 через `vlan-4`.'
          ]
        },
        {
          symptom: 'Після пошкодження оптики IPN між DC-ALPHA і DC-BETA навантаження в Pod 2 працюють, але оператори не можуть змінювати контракти на APIC-ALPHA-03 у Pod 2',
          causes: [
            '`APIC-ALPHA-01` і `APIC-ALPHA-02` перебувають у `Pod 1` (тримають більшість кворуму 2/3), тоді як `APIC-ALPHA-03` у `Pod 2` має лише меншість 1/3.',
            'За проєктом ACI переводить частину APIC у меншості в режим **Read-Only** (`quorum lost`), щоб унеможливити розбіжність бази MIT (split-brain).'
          ],
          resolution: [
            'Перевірте `acidiag avread` на `APIC-ALPHA-03` (`quorum=0` / втрата звʼязку з вузлами `1,2`) та переконайтеся, що data plane `Pod 2` продовжує обслуговувати локальний трафік.',
            'Відновіть оптичний канал IPN, щоб `APIC-ALPHA-03` автоматично синхронізувався від більшості `2/3` у `Pod 1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'В ACI Multi-Pod протоколи IS-IS та COOP працюють напряму між Pod 1 і Pod 2 через IPN?',
          a: 'B1-B2: Ні — IS-IS і COOP лишаються суворо всередині кожного Pod, а Spine використовують MP-BGP L2VPN EVPN через IPN для синхронізації кінцевих точок між Pod. Деталі Senior: Ізоляція `IS-IS` на рівні Pod зупиняє лавини оновлень стану каналів з `DC-BETA` в `DC-ALPHA`, а локальний `COOP` утримує транзакції ZMQ/TCP усередині Pod. `ALPHA-SPINE-101/102` і `BETA-SPINE-201/202` перерозподіляють записи `COOP` у **MP-BGP EVPN Type-2** і підмережі BD/L3Out у **Type-5** поверх `overlay-1`. Уточнення: Коли `ALPHA-LEAF-101` вже вивчив TEP віддаленого leaf (`10.1.0.21`), юнікаст досі йде через віддалений Spine? Ні — відомий юнікаст прямує від leaf до leaf (`10.0.0.11` -> `10.1.0.21`) через ECMP в IPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з трафіком data plane і керуванням APIC при повному обриві IPN у кластері Multi-Pod зі схемою 2+1?',
          a: 'B1-B2: Локальний трафік усередині Pod 1 і Pod 2 продовжує працювати нормально, міжподовий обривається, Pod із 2 APIC лишається read-write, а Pod із 1 APIC переходить у read-only проти split-brain. Деталі Senior: Оскільки таблиці на комутаторах (`policyelem` / ASIC TCAM / локальний `COOP`) працюють автономно без живого APIC, `Node 111..116` і `Node 211..216` не зупиняють локальне просування. Водночас `APIC-ALPHA-03` (`1/3`) не набирає кворуму (`2/3`), блокуючи зміни політик у `DC-BETA` до відновлення IPN. Уточнення: А якщо в `DC-ALPHA` зникне живлення? Тоді `DC-BETA` (`1/3`) теж не зможе редагувати політики — це вагома причина обирати **ACI Multi-Site** для DR.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ACI Multi-Pod обробляє Unknown Unicast (Hardware Proxy) між Pod?',
          a: 'B1-B2: Коли leaf у Pod 1 не знаходить отримувача у своїй таблиці, він передає пакет на локальний Spine Proxy, який знаходить віддалений Pod у COOP і пересилає через IPN до Spine/Leaf віддаленого Pod. Деталі Senior: Якщо `BD-WEB-101` має `unk-ucast: proxy`, а `Node 111` ще не вивчив `Web-02` у `Pod 2` (`10.1.0.22`), `Node 111` інкапсулює пакет до Anycast Proxy TEP `ALPHA-SPINE`. `ALPHA-SPINE` знаходить `Web-02` у своїй синхронізованій через EVPN базі COOP за зовнішнім Proxy/Leaf TEP `Pod 2` і переправляє через IPN до `BETA-SPINE` / `Node 212` без заливання multicast-дерева IPN. Уточнення: Що буде, якщо задати `unk-ucast: flood`? Невідомий юнікаст заллється через дерево GIPo multicast в обидва Pod.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що заважає пакету GIPo BUM зациклитися між Pod 1 і Pod 2 через резервовану пару Spine на стику з IPN?',
          a: 'B1-B2: Spine ACI застосовують фільтрацію за зовнішнім Source-TEP та правила split-horizon на інтерфейсах IPN, тому BUM з одного Pod ніколи не відбивається назад в IPN. Деталі Senior: Коли `ALPHA-SPINE-101` надсилає GIPo-пакет `Pod 1` на `IPN-RTR-01`, маршрутизатор через PIM BiDir доставляє його і на `ALPHA-SPINE-102` (той самий Pod), і на `BETA-SPINE-201/202` (`Pod 2`). `ALPHA-SPINE-102` відкидає пакет через Source-TEP `Pod 1`, а `BETA-SPINE-201` (обраний Designated Forwarder/Receiver для GIPo `Pod 2`) доставляє його лише вниз на leaf `Pod 2`, блокуючи зворотне повернення в IPN. Уточнення: Чому важливий вибір одного Designated Forwarder? Щоб не дублювати вхідні BUM-потоки всередину `Pod 2`.',
          difficulty: 'Expert'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування синхронізації COOP-у-EVPN та моделювання відновлення після split-brain IPN',
        objectives: [
          'Простежити трансляцію `COOP` на `BETA-SPINE-201` у `MP-BGP EVPN Type-2` до `ALPHA-SPINE-101`.',
          'Оцінити поведінку `acidiag avread` та `show ip mroute` під час втрати лінку IPN.'
        ],
        steps: [
          'Перевірте `show bgp l2vpn evpn summary vrf overlay-1` та `show coop internal info ip-db` на `ALPHA-SPINE-101`.',
          'Перегляньте `show ip mroute` на `IPN-RTR-01`, підтвердивши наявність BiDir-записів `(*, 225.x.x.x)` для `BD-WEB-101`.',
          'Проаналізуйте схему розміщення `2+1` APIC та задокументуйте перехід `Pod 2` у Read-Only під час ізоляції IPN.'
        ]
      }
    },
    {
      title: 'Płaszczyzna sterowania Multi-Pod (MP-BGP EVPN między Spine i COOP), GIPo Multicast BUM oraz zachowanie przy Split-Brain APIC / awarii IPN',
      designBrief:
        'Prześledź międzypodową synchronizację tras (redystrybucję COOP-do-MP-BGP EVPN na Spine), replikację GIPo multicast BUM między Podami oraz dokładne zachowanie kworum APIC split-brain podczas rozerwania IPN w EuroForge.',
      overview:
        'Wewnątrz jednego Podu przełączniki leaf pytają przełączniki spine przez **COOP** o lokalizację nieznanych punktów końcowych; między Podami protokoły **IS-IS** i **COOP** pozostają odizolowane *per Pod*, natomiast **Spine (`ALPHA-SPINE-101/102` <-> `BETA-SPINE-201/202`) zestawiają sesje `MP-BGP L2VPN EVPN`** w `overlay-1`, synchronizując adresy MAC/IP (`Type-2`) oraz prefiksy podsieci BD/zewnętrznych (`Type-5`) między `Pod 1` i `Pod 2`. W płaszczyźnie danych leaf w `Pod 1` kapsułkuje ruch unicast bezpośrednio na TEP zdalnego leafa (`10.1.x.y`) poznany z EVPN, podczas gdy rozciągnięty ruch L2 BUM korzysta z **GIPo multicast (`225.0.0.0/15`)** przez IPN z ochroną przed pętlami **Source-TEP Proxy**. Ponieważ jeden klaster APIC zarządza oboma Podami (2 APIC w `DC-ALPHA`, 1 APIC w `DC-BETA`), awaria IPN wywołuje asymetryczny **split-brain kworum APIC**, w którym większość pozostaje read-write, a mniejszość przechodzi w tryb read-only.',
      keyConcepts: [
        {
          term: 'Synchronizacja COOP-do-EVPN między Spine różnych Podów',
          detail: 'Gdy `App-01` (`10.102.1.21`) podłączy się do `BETA-LEAF-201` (`Node 211`, TEP `10.1.0.21`), `Node 211` wysyła aktualizację **COOP** do `BETA-SPINE-201/202`. `BETA-SPINE` redystrybuuje wpis z COOP do **MP-BGP EVPN Type-2** (`MAC/IP` + TEP `Pod 2`) w stronę `ALPHA-SPINE-101/102`, które importują go do lokalnej bazy **COOP** Pod 1 — dzięki czemu `ALPHA-LEAF-101` (`Node 111`) rozwiązuje `10.102.1.21` bez wspólnego IS-IS między Podami!'
        },
        {
          term: 'Bezpośredni unicast leaf-to-leaf vs Spine Proxy i GIPo Multicast BUM',
          detail: 'Gdy `Node 111` zapisze zdalny TEP `10.1.0.21` w swojej lokalnej tabeli EP, wysyła ruch iVXLAN unicast prosto do `10.1.0.21` przez IPN. Przy braku wpisu (`unk-ucast: proxy`) `Node 111` kieruje ruch do Anycast Proxy TEP `ALPHA-SPINE`, który przez IPN przekazuje go do Proxy TEP `BETA-SPINE` (`COOP`) -> `10.1.0.21`. Rozciągnięty L2 BUM korzysta z grupy **GIPo** przez PIM BiDir w IPN.'
        },
        {
          term: 'Split-Horizon i zapobieganie pętlom na łączach Spine-IPN',
          detail: 'Aby ramka BUM z `Pod 1` wysłana przez `GIPo` nie wróciła do `Pod 1` przez `ALPHA-SPINE-102` ani nie odbiła się od `BETA-SPINE-202`, przełączniki spine filtrują zewnętrzny Source-TEP regułami **VTEP-to-IPN / External-TEP** split-horizon i blokują ponowne wstrzyknięcie multicastu odebranego z IPN.'
        },
        {
          term: 'Awaria IPN i zachowanie split-brain kworum klastra APIC',
          detail: 'Załóżmy `APIC-ALPHA-01/02` w `Pod 1` (`2/3` kworum) oraz `APIC-ALPHA-03` w `Pod 2` (`1/3`). Gdy łącza IPN ulegną pełnemu przerwaniu: (1) ruch wewnątrz `Pod 1` i `Pod 2` działa dalej normalnie; (2) ruch międzypodowy zanika; (3) APIC-i w `Pod 1` utrzymują **kworum (2 z 3)** i tryb **read-write**; (4) `APIC-ALPHA-03` w `Pod 2` traci kworum i przechodzi w **read-only**, uniemożliwiając zmiany w Pod 2 do czasu naprawy IPN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Control Plane Multi-Pod (COOP <-> MP-BGP EVPN) oraz ścieżka danych',
          detail:
            'Przepływ pakietów i Control Plane między Podami (`Web-01` w Pod 1 -> `App-01` w Pod 2):\n```\n[BETA-LEAF-201 (10.1.0.21)] --(1) COOP--> [BETA-SPINE-201] --(2) EVPN Type-2 (IPN)--> [ALPHA-SPINE-101]\n       ^                                                                                       |\n       | (4) iVXLAN Unicast (Src 10.0.0.11 -> Dst 10.1.0.21 over IPN)                          v (3) COOP\n[ALPHA-LEAF-101 (10.0.0.11)] <-------------------------------------------------------- (COOP DB updated)\n* BUM / ARP Flood: ALPHA-LEAF-101 -> GIPo 225.x.y.z -> IPN PIM BiDir -> BETA-SPINE -> BETA-LEAFs\n```'
        },
        {
          title: 'Dlaczego rozmieszczenie APIC w Multi-Pod (2+1 vs 3+0+Standby) ma kluczowe znaczenie',
          detail: 'Przy układzie 3 APIC `2` (`Pod 1`) + `1` (`Pod 2`), całkowita awaria `Pod 1` zostawia `APIC-ALPHA-03` (`1/3`) **bez kworum**, blokując awaryjne zmiany L3Out lub EPG w `Pod 2` do czasu ręcznej rekonfiguracji klastra lub odzyskania kontrolera. Dodanie **4. APIC** (lub wdrożenie **ACI Multi-Site**) całkowicie eliminuje tę asymetryczną pułapkę kworum.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: skonfiguruj sesje `overlay-1` BGP EVPN między WSZYSTKIMI Spine Pod 1 i Pod 2 oraz zweryfikuj trasy `POD-TEP` / `Data-Plane TEP` w OSPF przed rozciąganiem BD. Ryzyko operacyjne: wykonanie sprzecznych awaryjnych zmian na odizolowanym kontrolerze po split-brain APIC może wywołać konflikty bazy przy ponownym połączeniu IPN; nigdy nie wymuszaj resetu kworum na odizolowanym klastrze bez procedury Cisco TAC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli niestabilność `MP-BGP EVPN` lub pętla GIPo multicast zakłóca pracę `Pod 1` podczas przełączenia, odizoluj `Pod 2` poprzez wyłączenie sesji `infra` BGP EVPN lub zamknięcie uplinków `vlan-4` na `BETA-SPINE-201/202` — zachowując wewnętrzną stabilność COOP/IS-IS w `DC-ALPHA` na czas korekty IPN.'
        }
      ],
      cliTitles: [
        'Weryfikacja redystrybucji COOP-do-EVPN i punktów końcowych zdalnego Podu na ALPHA-SPINE-101 (Simulated evidence)',
        'Inspekcja kworum klastra APIC oraz przekazywania GIPo multicast między Podami (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary vrf overlay-1` pokazuje nawiązane sesje `Established` z `BETA-SPINE-201/202`; `show coop internal info ip-db` wyświetla `10.102.1.21` osiągalny przez `10.1.0.21` (`Pod 2`), a `acidiag avread` potwierdza status `fully-fit` (`Data` + `Health`) dla `3/3` kontrolerów APIC.',
      comparisonTable: {
        title: 'Zachowanie Control i Data Plane w Multi-Pod: wewnątrz Podu vs między Podami',
        headers: ['Płaszczyzna / Mechanizm', 'Wewnątrz Podu (DC-ALPHA Pod 1)', 'Między Podami (Pod 1 <-> Pod 2 przez IPN)'],
        rows: [
          ['Routing Underlay', 'Wewnętrzny IS-IS (`overlay-1`)', 'OSPF (lub BGP) przez `vlan-4` w IPN'],
          ['Synchronizacja bazy EP', 'Leaf -> Spine `COOP`', 'Spine-to-Spine `MP-BGP L2VPN EVPN` (`Type-2` / `Type-5`)'],
          ['Nieznany Unicast', 'Leaf -> Spine Proxy Pod 1 (`COOP`) -> Leaf', 'Leaf -> Pod 1 Spine -> Pod 2 Spine Proxy -> Pod 2 Leaf'],
          ['Znany Unicast', 'Bezpośredni iVXLAN leaf-to-leaf (`10.0.x.y`)', 'Bezpośredni iVXLAN leaf-to-leaf (`10.0.x.y` -> `10.1.x.z`)'],
          ['Zalewanie BUM', 'Lokalne drzewo multicast GIPo Podu', 'Drzewo GIPo **PIM BiDir** przez IPN (`225.0.0.0/15`)'],
          ['Skutek rozpadu IPN', 'Ruch wewnątrz Podu działa normalnie', 'Ruch międzypodowy zanika; APIC mniejszości (1/3) w Read-Only']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Punkty końcowe w Pod 2 (10.102.1.21) są widoczne w COOP Pod 2 na BETA-SPINE-201, ale leafy w Pod 1 odrzucają ruch do 10.102.1.21 ze stratami Spine Proxy',
          causes: [
            'Sesja `MP-BGP L2VPN EVPN` między `ALPHA-SPINE-101/102` a `BETA-SPINE-201/202` jest w stanie `Idle`/`Active` przez brak osiągalności loopbacków `overlay-1` lub niezgodny Spine BGP RR/ASN.',
            'OSPF w IPN nie rozgłasza loopbacku EVPN Spine lub Proxy TEP Pod 2 (`10.1.x.x`) do Pod 1.'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn summary vrf overlay-1` na `ALPHA-SPINE-101` i potwierdź stan Established w `State/PfxRcd`.',
            'Sprawdź `show ip route vrf overlay-1` na `ALPHA-SPINE-101` pod kątem osiągalności Router-ID/TEP loopbacków Spine Pod 2 przez `vlan-4`.'
          ]
        },
        {
          symptom: 'Po przerwaniu światłowodu IPN między DC-ALPHA a DC-BETA obciążenia w Pod 2 działają dalej, ale operatorzy nie mogą modyfikować kontraktów na APIC-ALPHA-03 w Pod 2',
          causes: [
            '`APIC-ALPHA-01` i `APIC-ALPHA-02` znajdują się w `Pod 1` (utrzymując większość kworum 2/3), podczas gdy `APIC-ALPHA-03` w `Pod 2` ma tylko mniejszość 1/3.',
            'Zgodnie z projektem ACI przełącza mniejszościową partycję APIC w tryb **Read-Only** (`quorum lost`), aby zapobiec rozjechaniu bazy MIT (split-brain).'
          ],
          resolution: [
            'Sprawdź `acidiag avread` na `APIC-ALPHA-03` (`quorum=0` / brak łączności z węzłami `1,2`) i potwierdź, że płaszczyzna danych `Pod 2` nadal przekazuje ruch lokalny.',
            'Przywróć połączenie światłowodowe IPN, aby `APIC-ALPHA-03` zsynchronizował się automatycznie z większości `2/3` w `Pod 1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy w ACI Multi-Pod protokoły IS-IS i COOP działają bezpośrednio między Pod 1 a Pod 2 przez sieć IPN?',
          a: 'B1-B2: Nie — IS-IS i COOP pozostają ściśle wewnątrz każdego Podu, a Spine używają MP-BGP L2VPN EVPN przez IPN do synchronizacji punktów końcowych między Podami. Szczegóły Senior: Odseparowanie `IS-IS` per Pod powstrzymuje fluktuacje łączy z `DC-BETA` przed zalewaniem `DC-ALPHA`, a lokalny `COOP` utrzymuje ruch ZMQ/TCP lokalnie. `ALPHA-SPINE-101/102` i `BETA-SPINE-201/202` redystrybuują wpisy `COOP` do **MP-BGP EVPN Type-2** oraz podsieci BD/L3Out do **Type-5** nad `overlay-1`. Dopytanie: Gdy `ALPHA-LEAF-101` pozna już TEP zdalnego leafa (`10.1.0.21`), czy ruch unicast nadal przechodzi przez zdalny Spine? Nie — znany unicast biegnie bezpośrednio leaf-to-leaf (`10.0.0.11` -> `10.1.0.21`) przez ECMP w IPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z ruchem danych i zarządzaniem APIC przy całkowitym zerwaniu IPN w klastrze Multi-Pod 2+1?',
          a: 'B1-B2: Ruch wewnątrz Pod 1 i Pod 2 działa dalej normalnie, ruch międzypodowy ustaje, Pod z 2 APIC pozostaje read-write, a Pod z 1 APIC przechodzi w read-only przeciw split-brain. Szczegóły Senior: Ponieważ tabele sprzętowe przełączników (`policyelem` / ASIC TCAM / lokalny `COOP`) działają autonomicznie bez aktywnego APIC, `Node 111..116` i `Node 211..216` utrzymują przekazywanie lokalne. Natomiast `APIC-ALPHA-03` (`1/3`) nie osiąga kworum (`2/3`), blokując zapisy w `DC-BETA` do czasu naprawy IPN. Dopytanie: Co jeśli `DC-ALPHA` straci zasilanie całkowicie? Wtedy `DC-BETA` (`1/3`) również nie może zarządzać sobą — to główny powód wyboru **ACI Multi-Site** dla DR.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ACI Multi-Pod obsługuje nieznany ruch unicast (Hardware Proxy) między Podami?',
          a: 'B1-B2: Gdy leaf w Pod 1 nie ma celu w swojej lokalnej tabeli, wysyła pakiet do lokalnego Spine Proxy, który odpytuje COOP i kieruje go przez IPN do Spine/Leaf zdalnego Podu. Szczegóły Senior: Jeśli `BD-WEB-101` ma `unk-ucast: proxy`, a `Node 111` nie poznał jeszcze `Web-02` w `Pod 2` (`10.1.0.22`), `Node 111` kapsułkuje pakiet na Anycast Proxy TEP `ALPHA-SPINE`. `ALPHA-SPINE` rozwiązuje `Web-02` w zsynchronizowanej przez EVPN bazie COOP na zewnętrzny Proxy/Leaf TEP `Pod 2` i kieruje przez IPN do `BETA-SPINE` / `Node 212` bez zalewania drzewa multicastowego IPN. Dopytanie: Co się stanie przy ustawieniu `unk-ucast: flood`? Nieznany unicast zaleje drzewo GIPo multicast w obu Podach.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co zapobiega zapętleniu pakietu multicastowego GIPo BUM między Pod 1 a Pod 2 na redundantnych przełącznikach Spine przy styku z IPN?',
          a: 'B1-B2: Przełączniki ACI Spine stosują filtrowanie po zewnętrznym Source-TEP oraz reguły split-horizon na interfejsach IPN, dzięki czemu ruch BUM z jednego Podu nigdy nie odbija się z powrotem do IPN. Szczegóły Senior: Gdy `ALPHA-SPINE-101` wysyła pakiet GIPo z `Pod 1` do `IPN-RTR-01`, router przez PIM BiDir kieruje go zarówno do `ALPHA-SPINE-102` (ten sam Pod), jak i do `BETA-SPINE-201/202` (`Pod 2`). `ALPHA-SPINE-102` odrzuca pakiet przez zewnętrzny Source-TEP z `Pod 1`, podczas gdy `BETA-SPINE-201` (wybrany Designated Forwarder/Receiver dla GIPo w `Pod 2`) przekazuje go wyłącznie w dół do leafów `Pod 2`, blokując powrót do IPN. Dopytanie: Dlaczego wybór jednego Designated Forwarder jest kluczowy? Aby zapobiec duplikacji przychodzącego ruchu BUM wewnątrz `Pod 2`.',
          difficulty: 'Expert'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie synchronizacji COOP-do-EVPN i symulacja odzyskiwania po split-brain IPN',
        objectives: [
          'Zaobserwować translację `COOP` na `BETA-SPINE-201` do `MP-BGP EVPN Type-2` w kierunku `ALPHA-SPINE-101`.',
          'Ocenić zachowanie `acidiag avread` oraz `show ip mroute` podczas awarii łącza IPN.'
        ],
        steps: [
          'Zweryfikuj `show bgp l2vpn evpn summary vrf overlay-1` oraz `show coop internal info ip-db` na `ALPHA-SPINE-101`.',
          'Sprawdź `show ip mroute` na `IPN-RTR-01`, potwierdzając wpisy BiDir `(*, 225.x.x.x)` dla `BD-WEB-101`.',
          'Przeanalizuj matrycę rozmieszczenia APIC `2+1` i udokumentuj przejście `Pod 2` w tryb Read-Only przy izolacji IPN.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-ms-multisite-architecture-isn-ndo
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-multisite-architecture-isn-ndo',
    {
      title: 'Архітектура ACI Multi-Site: незалежні кластери APIC (DC-ALPHA, DC-BETA, DR-GAMMA), Inter-Site Network (ISN) та Nexus Dashboard Orchestrator (NDO)',
      designBrief:
        'Спроєктуйте 3-сайтову топологію ACI Multi-Site між EuroForge DC-ALPHA (Site 1), DC-BETA (Site 2) та DR-GAMMA (Site 3) з незалежними кластерами APIC, виключно юнікастною мережею ISN та оркестрацією NDO 4.2(x).',
      overview:
        '**Cisco ACI Multi-Site** — це корпоративна архітектура зʼєднання **повністю автономних фабрик ACI** (`Site 1: DC-ALPHA`, `Site 2: DC-BETA`, `Site 3: DR-GAMMA`) через міські чи глобальні канали (`>50ms` RTT підтримується) із суворою **ізоляцією відмов і змін**. Кожен сайт керує власним 3-вузловим **кластером APIC** (`APIC-ALPHA`, `APIC-BETA`, `APIC-GAMMA`), локальним `IS-IS` underlay, локальною базою `COOP` та незалежним циклом оновлень. **Nexus Dashboard Orchestrator (NDO `4.2(x)`, раніше MSO)** працює централізовано на `NDO-CLUSTER-01` (`10.250.0.50`) через OOB, налаштовуючи міжсайтові тунелі **ISN** (`MP-BGP EVPN` між Spine + юнікастний **OSPF** — без **PIM multicast у ISN**) та оркеструючи розтягнуті й локальні схеми тенантів.',
      keyConcepts: [
        {
          term: 'Три автономні домени APIC + центральний брокер політик NDO',
          detail: '`NDO-CLUSTER-01` (`10.250.0.50`, працює на Cisco Nexus Dashboard) **не** бере участі в data plane і **не** замінює APIC. NDO діє як **компілятор схем та оркестратор**: передає обʼєкти тенантів (`fvTenant`, `fvCtx`, `fvBD`, `fvAEPg`, `vzBrCP`) через REST API на `APIC-ALPHA-01`, `APIC-BETA-01` і `APIC-GAMMA-01`, призначаючи глобально узгоджені правила трансляції **VNID** та **pcTag/sclass** для роботи контрактів між сайтами.'
        },
        {
          term: 'Inter-Site Network (ISN): чистий юнікаст IP (нуль PIM BiDir)',
          detail: 'На відміну від IPN Multi-Pod, **ISN** у Multi-Site не потребує **жодної multicast-маршрутизації (без PIM BiDir)** і **без DHCP Relay**. Spine (`ALPHA-SPINE`, `BETA-SPINE`, `GAMMA-SPINE`) використовують маршрутизовані сабінтерфейси `vlan-4` з **OSPF** (або eBGP) для обміну доступністю Site TEP/Anycast-TEP, встановлюють **eBGP L2VPN EVPN** між сайтами (`AS 65101` <-> `65102` <-> `65103`) та обробляють міжсайтовий BUM через **Head-End Replication** на Spine.'
        },
        {
          term: 'Глобальне планування TEP та сайт-специфічні VIP (EVPN-Control, Anycast, BUM)',
          detail: 'Кожен сайт зберігає власний неперетинний пул Pod TEP (`Site 1`: `10.0.0.0/16`, `Site 2`: `10.1.0.0/16`, `Site 3`: `10.2.0.0/16`), а NDO додатково виділяє **маршрутизовані в ISN VIP**: (1) **BGP EVPN Router-ID / Control TEP** на кожен spine; (2) **Anycast Overlay Unicast TEP (O-UTEP)**, спільний для всіх spine сайту; (3) **Anycast Overlay Multicast TEP (O-MTEP)** для прийому реплікованого BUM.'
        },
        {
          term: 'Еволюція MSO -> NDO 4.x та операції Day-2',
          detail: 'У APIC `3.x/4.x` Multi-Site керувався окремими ВМ **MSO (Multi-Site Orchestrator)**. Сучасні ACI `5.2(x)` / `6.0(x)` запускають **NDO `4.x`** як застосунок на **Nexus Dashboard (ND)** із шаблонами контролю змін, виявленням дрейфу (`Site Configuration Drift`) та співіснуванням із NDFC/NX-OS за збереження ідентичної механіки ISN на Spine.'
        }
      ],
      architectureDetails: [
        {
          title: '3-сайтова архітектура EuroForge ACI Multi-Site та NDO',
          detail:
            'Три незалежні фабрики (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) під оркестрацією `NDO-CLUSTER-01`:\n```\n                   [NDO-CLUSTER-01 (10.250.0.50)] --- OOB REST API ---+\n                     |                        |                        |\n                     v                        v                        v\n          [APIC-ALPHA-01..03]       [APIC-BETA-01..03]       [APIC-GAMMA-01..03]\n           (Site 1, AS 65101)        (Site 2, AS 65102)       (Site 3, AS 65103)\n           [ALPHA-SPINE-101/2]       [BETA-SPINE-201/2]       [GAMMA-SPINE-301/2]\n                   \\                          |                          /\n                    +=== vlan-4 (OSPF + eBGP EVPN, NO PIM, +50B MTU) ===+\n                              [ISN Core Routers (IP Unicast Only)]\n```'
        },
        {
          title: 'Чому Multi-Site усуває спільний ризик APIC та Underlay',
          detail: 'У Multi-Site `APIC-ALPHA-01/02/03` може проходити мажорне оновлення `5.2` -> `6.0`, зазнати збою бази чи втратити OOB-звʼязок із `NDO-CLUSTER-01` із **нульовим впливом на control або management plane** `DC-BETA` чи `DR-GAMMA`. До того ж MTU ISN потребує лише `+50B` (`9050B`/`9150B` для jumbo), а WAN-операторам не потрібен PIM BiDir.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: призначте унікальні **Site ID** (`1`, `2`, `3`), унікальні **пули Pod TEP** (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`), унікальні **BGP ASN** на сайт (`65101`, `65102`, `65103`) та перевірте OOB-доступ (`TCP/443`) від `NDO-CLUSTER-01` до всіх APIC плюс звʼязність `vlan-4` ISN між VIP-адресами Spine. Операційний ризик: пряме редагування керованих NDO обʼєктів у локальному GUI APIC (`APIC-ALPHA-01`) створює **дрейф конфігурації**, який NDO перезапише при наступному розгортанні схеми.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед розгортанням нових схем NDO зробіть **резервну копію NDO** та знімки APIC **`configExportP`** на кожному сайті. Якщо зміна пірингу ISN чи схеми спричиняє помилки маршрутизації, відкотіть версію **Template Version** в NDO (NDO зберігає історію версій) або ізолюйте `vlan-4` ISN eBGP EVPN на `GAMMA-SPINE-301/302` без порушення локального трафіку `DC-ALPHA`.'
        }
      ],
      cliTitles: [
        'Перевірка стану OSPF, eBGP EVPN та Anycast O-UTEP/O-MTEP на Spine в ACI Multi-Site (Simulated evidence)',
        'Перевірка таблиць трансляції Multi-Site і власності обʼєктів політик NDO на APIC-ALPHA-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-SPINE-101` показує сусідства `Established` eBGP L2VPN EVPN із `BETA-SPINE-201/202` та `GAMMA-SPINE-301/302` в `overlay-1` без сусідів PIM на ISN, а `moquery -c vzFromEPgTranslator` підтверджує запрограмовані NDO записи трансляції `pcTag`/VNID.',
      comparisonTable: {
        title: 'ACI Multi-Pod (IPN) проти ACI Multi-Site (ISN + NDO)',
        headers: ['Інженерний параметр', 'ACI Multi-Pod', 'ACI Multi-Site (NDO 4.2(x))'],
        rows: [
          ['Архітектура APIC', '1 спільний кластер APIC на всі Pod', '1 незалежний кластер APIC на сайт + NDO'],
          ['Ліміт затримки контролерів', 'Суворо `<50ms` RTT між Pod', 'Без ліміту `<50ms` (працює по глобальному WAN)'],
          ['Multicast у ISN/IPN', 'PIM BiDir + Phantom RP обовʼязковий', 'Відсутній (Head-End Replication; чистий юнікаст IP)'],
          ['DHCP Relay у ISN/IPN', 'Обовʼязковий до TEP APIC у Pod 1', 'Не потрібен (кожен сайт має локальний APIC DHCP)'],
          ['Простір VNID та pcTag', 'Єдині фабричні ID VNID/pcTag', 'Локальні ID на сайт, трансльовані NDO через EVPN'],
          ['Вплив збою NDO', 'Не застосовується (NDO не потрібен)', 'Усі сайти й APIC працюють 100% автономно']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NDO-CLUSTER-01 показує для Site 3 (DR-GAMMA) статус "In Sync", але трафік між розтягнутими EPG Site 1 і Site 3 губиться на рівні Spine ISN',
          causes: [
            'OOB REST-запит від `NDO-CLUSTER-01` (`10.250.0.50`) пройшов успішно, але **ISN data-plane underlay** (`vlan-4` OSPF або `eBGP EVPN` multi-hop між `ALPHA-SPINE` і `GAMMA-SPINE`) не піднявся або фільтрує TCP `179`/UDP `4789`.',
            'ISN O-UTEP / EVPN Router-ID Site 3 (`10.253.3.0/24`) не анонсується маршрутизаторами WAN ISN.'
          ],
          resolution: [
            'Розділяйте **OOB API доступність NDO** та **data-plane ISN між Spine**: виконайте `show bgp l2vpn evpn summary vrf overlay-1` і `ping <Site3-EVPN-RID> source <Site1-EVPN-RID> vrf overlay-1` на `ALPHA-SPINE-101`.',
            'Переконайтеся, що ACL/фаєрволи ISN пропускають `OSPF` (`IP proto 89`), `BGP` (`TCP/179`) та `iVXLAN` (`UDP/4789` + `9150B` MTU).'
          ]
        },
        {
          symptom: 'Інженер вручну додає статичний порт на leaf до EPG-WEB в APIC-ALPHA-01 і згодом бачить попередження NDO Site Drift',
          causes: [
            'У керованій NDO схемі обʼєкти тенанта (`EPG-WEB`, `BD-WEB-101`, контракти) належать **NDO**, а прямі правки атрибутів на `APIC-ALPHA-01` конфліктують зі станом шаблону NDO.',
            'Хтось змінив прапорці BD (`arp-flood`, `unicastRoute`) безпосередньо на `APIC-ALPHA-01` замість шаблону NDO.'
          ],
          resolution: [
            'Запустіть **Import / Drift Detection** у `NDO-CLUSTER-01`, щоб порівняти схему NDO з MIT `APIC-ALPHA-01`.',
            'Усі зміни логічних політик (`VRF`, `BD`, `EPG`, `Contract`) вносьте через NDO (`Infra` -> `Schema` -> `Deploy`), залишаючи локальний GUI APIC для Fabric Access Policies і діагностики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ACI Multi-Site НЕ потребує PIM BiDir або DHCP Relay у мережі Inter-Site Network (ISN), на відміну від Multi-Pod?',
          a: 'B1-B2: Кожна фабрика Multi-Site має власний локальний кластер APIC для DHCP-виявлення і використовує Head-End Replication на Spine (юнікаст) замість multicast через WAN. Деталі Senior: У Multi-Site `Node 211` у `DC-BETA` отримує TEP `10.1.0.0/16` локально від `APIC-BETA-01/02/03`, прибираючи міжсайтовий DHCP Relay. Для BUM-трафіку розтягнутого BD вхідні Spine реплікують пакети як **юнікастний iVXLAN** до **Anycast O-MTEP** кожного віддаленого сайту через звичайний юнікастний OSPF/BGP ISN — повністю звільняючи маршрутизатори WAN від PIM BiDir. Уточнення: Який компроміс Head-End Replication? При розтягуванні високонавантаженого BUM BD на 5 сайтів вхідний Spine шле 4 юнікаст-копії через ISN; вибіркове L2-розтягування мінімізує це навантаження.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка роль Nexus Dashboard Orchestrator (NDO) під час штатного просування пакетів і що станеться при відмові NDO?',
          a: 'B1-B2: NDO є виключно інструментом оркестрації та розгортання схем по OOB — якщо NDO вимкнеться, весь data plane і локальні control plane APIC продовжать працювати штатно. Деталі Senior: `NDO-CLUSTER-01` (`10.250.0.50`) компілює схеми Multi-Site і надсилає REST-конфігурацію на `APIC-ALPHA`, `APIC-BETA` та `APIC-GAMMA`. Він не обробляє пакети, оновлення BGP EVPN чи запити COOP. Навіть під час простою NDO міжсайтовий `eBGP EVPN` на Spine продовжує вивчати переміщені кінцеві точки, а локальні APIC залишаються доступними для аварійних правок (з подальшою звіркою дрейфу). Уточнення: Що саме блокується, доки NDO не працює? Розгортання нових розтягнутих схем або узгоджених міжсайтових контрактів.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як ACI Multi-Site забезпечує виконання контракту (`CON-WEB-TO-APP`), коли EPG-WEB у DC-ALPHA, а EPG-APP у DR-GAMMA, якщо кожен APIC призначає різні локальні pcTag/VNID?',
          a: 'B1-B2: NDO виділяє глобально узгоджені ідентифікатори й програмує таблиці трансляції на Spine, щоб тег безпеки EPG із Site 1 перетворювався на локальний `pcTag` Site 3 після прибуття. Деталі Senior: Оскільки `APIC-ALPHA` може призначити `pcTag 16386` / `VRF VNID 2818049`, а `APIC-GAMMA` незалежно виділить `pcTag 16401` / `VRF VNID 2900001`, `NDO-CLUSTER-01` резервує **Multi-Site Global Namespace** і програмує **`vzFromEPgTranslator` / таблиці трансляції на Spine**. Під час інкапсуляції або прийому iVXLAN Spine переписують зовнішній `VNID` та `sclass` (`pcTag`) на локальні значення Site 3, щоб `GAMMA-LEAF-301` застосував `CON-WEB-TO-APP` у TCAM. Уточнення: Що станеться, якщо вручну видалити обʼєкт трансляції на одному APIC? Міжсайтові контракти впадуть із дропами політик до повторного розгортання з NDO.',
          difficulty: 'Expert'
        },
        {
          q: 'Навіщо у Multi-Site виділяти окремі Anycast VIP O-UTEP і O-MTEP на Spine замість побудови пірингу безпосередньо на Pod TEP?',
          a: 'B1-B2: Виділені Anycast Spine VIP приховують внутрішні Pod TEP leaf-комутаторів від WAN ISN і забезпечують безшовне балансування ECMP та резервування Spine між сайтами. Деталі Senior: Анонсування всіх leaf TEP (`10.0.0.0/16`) у WAN ISN розкрило б внутрішню адресацію фабрики. Натомість leaf у `DC-ALPHA` шлють міжсайтовий юнікаст на **Anycast O-UTEP Site 2** (`10.253.2.1`) або **Site 3** (`10.253.3.1`), спільний для всіх Spine сайту. При відмові `GAMMA-SPINE-301` OSPF в ISN миттєво переводить потік на `GAMMA-SPINE-302` за тим самим O-UTEP без відкликання тисяч маршрутів EVPN Type-2. Уточнення: Скільки O-MTEP має кожен сайт? Один O-MTEP на сайт для прийому віддаленого BUM-трафіку.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування IP-адресації Multi-Site, Spine ISN та плану онбордингу NDO для 3 сайтів EuroForge',
        objectives: [
          'Виділити неперетинні пули Pod TEP, EVPN Router-ID, O-UTEP та O-MTEP VIP для `DC-ALPHA`, `DC-BETA` і `DR-GAMMA`.',
          'Перевірити розділення між OOB-керуванням NDO (`10.250.0.50`) і транспортом Spine ISN `overlay-1` EVPN.'
        ],
        steps: [
          'Задокументуйте Site ID (`1/2/3`), ASN (`65101/65102/65103`), Pod TEP (`10.0/10.1/10.2.0.0/16`) і підмережі O-UTEP/O-MTEP (`10.253.1-3.0/24`).',
          'Перевірте `show bgp l2vpn evpn summary vrf overlay-1` і `moquery -c vzFromEPgTranslator` на `Site 1` (`Simulated evidence`).',
          'Перевірте операційні наслідки перезавантаження `NDO-CLUSTER-01` (`APIC-ALPHA`, `APIC-BETA` і `APIC-GAMMA` продовжують автономну роботу).'
        ]
      }
    },
    {
      title: 'Architektura ACI Multi-Site: niezależne klastry APIC (DC-ALPHA, DC-BETA, DR-GAMMA), Inter-Site Network (ISN) i Nexus Dashboard Orchestrator (NDO)',
      designBrief:
        'Zaprojektuj 3-ośrodkową topologię ACI Multi-Site dla EuroForge DC-ALPHA (Site 1), DC-BETA (Site 2) i DR-GAMMA (Site 3) z niezależnymi klastrami APIC, czysto unicastową siecią ISN oraz orkiestracją NDO 4.2(x).',
      overview:
        '**Cisco ACI Multi-Site** jest architekturą korporacyjną łączącą **całkowicie autonomiczne fabryki ACI** (`Site 1: DC-ALPHA`, `Site 2: DC-BETA`, `Site 3: DR-GAMMA`) na dystansach metro lub WAN (wspierane `>50ms` RTT) z zachowaniem ścisłej **izolacji awarii i zmian**. Każdy ośrodek posiada własny 3-węzłowy **klaster APIC** (`APIC-ALPHA`, `APIC-BETA`, `APIC-GAMMA`), lokalny underlay `IS-IS`, lokalną bazę `COOP` oraz niezależny cykl aktualizacji. **Nexus Dashboard Orchestrator (NDO `4.2(x)`, dawniej MSO)** działa centralnie na `NDO-CLUSTER-01` (`10.250.0.50`) przez sieć OOB, konfigurując tunele międzyośrodkowe **ISN** (`MP-BGP EVPN` między Spine + unicastowy **OSPF** — z **zerowym zapotrzebowaniem na PIM multicast w ISN**) oraz orkiestrując schematy rozciągnięte i lokalne.',
      keyConcepts: [
        {
          term: 'Trzy autonomiczne domeny APIC + centralny broker polityk NDO',
          detail: '`NDO-CLUSTER-01` (`10.250.0.50`, działający na Cisco Nexus Dashboard) **nie** uczestniczy w płaszczyźnie danych i **nie** zastępuje APIC. NDO pełni rolę **kompilatora schematów i orkiestratora**: wysyła obiekty dzierżawców (`fvTenant`, `fvCtx`, `fvBD`, `fvAEPg`, `vzBrCP`) przez REST API do `APIC-ALPHA-01`, `APIC-BETA-01` i `APIC-GAMMA-01` oraz przydziela globalnie spójne mapowania **VNID** i **pcTag/sclass** dla kontraktów między ośrodkami.'
        },
        {
          term: 'Inter-Site Network (ISN): czysty unicast IP (zero PIM BiDir)',
          detail: 'W przeciwieństwie do IPN w Multi-Pod, sieć **ISN** w Multi-Site nie wymaga **routingu multicast (brak PIM BiDir)** ani **DHCP Relay**. Przełączniki Spine (`ALPHA-SPINE`, `BETA-SPINE`, `GAMMA-SPINE`) używają trasowanych subinterfejsów `vlan-4` z **OSPF** (lub eBGP) do wymiany tras Site TEP/Anycast-TEP, zestawiają sesje **eBGP L2VPN EVPN** (`AS 65101` <-> `65102` <-> `65103`) i obsługują ruch BUM przez **Head-End Replication** na Spine.'
        },
        {
          term: 'Globalna alokacja TEP i lokalne adresy VIP ośrodka (EVPN-Control, Anycast, BUM)',
          detail: 'Każdy ośrodek zachowuje własną rozłączną pulę Pod TEP (`Site 1`: `10.0.0.0/16`, `Site 2`: `10.1.0.0/16`, `Site 3`: `10.2.0.0/16`), a NDO udostępnia **trasowane w ISN adresy VIP**: (1) **BGP EVPN Router-ID / Control TEP** na każdy spine; (2) **Anycast Overlay Unicast TEP (O-UTEP)** współdzielony przez wszystkie spine ośrodka; (3) **Anycast Overlay Multicast TEP (O-MTEP)** do odbioru replikowanego ruchu BUM.'
        },
        {
          term: 'Ewolucja ze starszego MSO do NDO 4.x i operacje Day-2',
          detail: 'W APIC `3.x/4.x` Multi-Site zarządzały dedykowane maszyny **MSO (Multi-Site Orchestrator)**. Nowoczesne ACI `5.2(x)` / `6.0(x)` uruchamia **NDO `4.x`** jako aplikację na **Nexus Dashboard (ND)**, dodając kontrolę zmian, wykrywanie dryfu (`Site Configuration Drift`) oraz koegzystencję z NDFC/NX-OS przy niezmienionej mechanice ISN na przełącznikach Spine.'
        }
      ],
      architectureDetails: [
        {
          title: '3-ośrodkowa architektura EuroForge ACI Multi-Site i NDO',
          detail:
            'Trzy niezależne fabryki (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) orkiestrowane przez `NDO-CLUSTER-01`:\n```\n                   [NDO-CLUSTER-01 (10.250.0.50)] --- OOB REST API ---+\n                     |                        |                        |\n                     v                        v                        v\n          [APIC-ALPHA-01..03]       [APIC-BETA-01..03]       [APIC-GAMMA-01..03]\n           (Site 1, AS 65101)        (Site 2, AS 65102)       (Site 3, AS 65103)\n           [ALPHA-SPINE-101/2]       [BETA-SPINE-201/2]       [GAMMA-SPINE-301/2]\n                   \\                          |                          /\n                    +=== vlan-4 (OSPF + eBGP EVPN, NO PIM, +50B MTU) ===+\n                              [ISN Core Routers (IP Unicast Only)]\n```'
        },
        {
          title: 'Dlaczego Multi-Site eliminuje współdzielenie losu APIC i Underlay',
          detail: 'W Multi-Site klaster `APIC-ALPHA-01/02/03` może przechodzić dużą aktualizację `5.2` -> `6.0`, ulec awarii bazy lub stracić łączność OOB z `NDO-CLUSTER-01` przy **zerowym wpływie na control lub management plane** w `DC-BETA` i `DR-GAMMA`. Ponadto MTU sieci ISN wymaga jedynie `+50B` (`9050B`/`9150B` dla jumbo), a operatorzy WAN nie muszą uruchamiać PIM BiDir.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przypisz unikalne **Site ID** (`1`, `2`, `3`), rozłączne **pule Pod TEP** (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`), odrębne **BGP ASN** na ośrodek (`65101`, `65102`, `65103`) oraz zapewnij osiągalność OOB (`TCP/443`) z `NDO-CLUSTER-01` do wszystkich APIC plus łączność `vlan-4` ISN między VIP-ami Spine. Ryzyko operacyjne: bezpośrednia edycja obiektów zarządzanych przez NDO w lokalnym GUI APIC (`APIC-ALPHA-01`) tworzy **dryf konfiguracji**, który NDO nadpisze przy kolejnym wdrożeniu schematu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed wdrożeniem nowych schematów NDO wykonaj **kopię zapasową NDO** oraz lokalne migawki APIC **`configExportP`** w każdym ośrodku. Jeśli zmiana sesji ISN lub schematu wywoła błędy trasowania, cofnij wersję **Template Version** w NDO (NDO przechowuje historię wersji) albo odizoluj sesję `vlan-4` ISN eBGP EVPN na `GAMMA-SPINE-301/302` bez zakłócania ruchu lokalnego w `DC-ALPHA`.'
        }
      ],
      cliTitles: [
        'Inspekcja stanu OSPF, eBGP EVPN oraz Anycast O-UTEP/O-MTEP na Spine w ACI Multi-Site (Simulated evidence)',
        'Weryfikacja tabel translacji Multi-Site i własności obiektów polityk NDO na APIC-ALPHA-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-SPINE-101` wykazuje sesje `Established` eBGP L2VPN EVPN z `BETA-SPINE-201/202` i `GAMMA-SPINE-301/302` w `overlay-1` bez sąsiadów PIM w ISN, natomiast `moquery -c vzFromEPgTranslator` potwierdza zaprogramowane przez NDO translacje `pcTag`/VNID.',
      comparisonTable: {
        title: 'ACI Multi-Pod (IPN) vs ACI Multi-Site (ISN + NDO)',
        headers: ['Parametr inżynierski', 'ACI Multi-Pod', 'ACI Multi-Site (NDO 4.2(x))'],
        rows: [
          ['Architektura APIC', '1 wspólny klaster APIC dla wszystkich Podów', '1 niezależny klaster APIC na ośrodek + NDO'],
          ['Limit opóźnienia kontrolerów', 'Ściśle `<50ms` RTT między Podami', 'Brak limitu `<50ms` (globalny WAN obsługiwany)'],
          ['Multicast w ISN/IPN', 'PIM BiDir + Phantom RP obowiązkowy', 'Brak (Head-End Replication na Spine; czysty unicast IP)'],
          ['DHCP Relay w ISN/IPN', 'Obowiązkowy do TEP APIC w Pod 1', 'Niewymagany (każdy ośrodek ma lokalny APIC DHCP)'],
          ['Przestrzeń VNID i pcTag', 'Wspólne identyfikatory VNID/pcTag fabryki', 'Lokalne ID na ośrodek tłumaczone przez NDO EVPN'],
          ['Skutek awarii NDO', 'Nie dotyczy (NDO nie jest używane)', 'Wszystkie ośrodki i APIC działają w 100% autonomicznie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NDO-CLUSTER-01 raportuje dla Site 3 (DR-GAMMA) stan "In Sync", lecz ruch między rozciągniętymi EPG Site 1 i Site 3 ginie na warstwie Spine ISN',
          causes: [
            'Wywołanie OOB REST z `NDO-CLUSTER-01` (`10.250.0.50`) powiodło się, ale **underlay płaszczyzny danych ISN** (`vlan-4` OSPF lub `eBGP EVPN` multi-hop między `ALPHA-SPINE` a `GAMMA-SPINE`) nie działa lub blokuje TCP `179`/UDP `4789`.',
            'ISN O-UTEP / EVPN Router-ID dla Site 3 (`10.253.3.0/24`) nie jest rozgłaszany przez routery WAN ISN.'
          ],
          resolution: [
            'Rozdziel **osiągalność OOB API NDO** od **łączności data-plane ISN między Spine**: wykonaj `show bgp l2vpn evpn summary vrf overlay-1` oraz `ping <Site3-EVPN-RID> source <Site1-EVPN-RID> vrf overlay-1` na `ALPHA-SPINE-101`.',
            'Sprawdź, czy listy ACL/zapory ISN przepuszczają `OSPF` (`IP proto 89`), `BGP` (`TCP/179`) i `iVXLAN` (`UDP/4789` + `9150B` MTU).'
          ]
        },
        {
          symptom: 'Inżynier ręcznie przypisuje dodatkowy port statyczny leaf do EPG-WEB w APIC-ALPHA-01 i widzi później ostrzeżenia NDO Site Drift',
          causes: [
            'W schemacie zarządzanym przez NDO obiekty dzierżawcy (`EPG-WEB`, `BD-WEB-101`, kontrakty) należą do **NDO**, więc bezpośrednie zmiany atrybutów na `APIC-ALPHA-01` kolidują ze stanem szablonu NDO.',
            'Zmodyfikowano flagi BD (`arp-flood`, `unicastRoute`) w lokalnym GUI `APIC-ALPHA-01` zamiast w szablonie NDO.'
          ],
          resolution: [
            'Uruchom **Import / Drift Detection** w `NDO-CLUSTER-01`, aby porównać schemat NDO z bazą MIT `APIC-ALPHA-01`.',
            'Wszelkie zmiany polityk logicznych (`VRF`, `BD`, `EPG`, `Contract`) wykonuj wyłącznie w NDO (`Infra` -> `Schema` -> `Deploy`), zostawiając lokalny GUI APIC do Access Policies i diagnostyki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ACI Multi-Site NIE wymaga PIM BiDir ani DHCP Relay w sieci Inter-Site Network (ISN), w przeciwieństwie do Multi-Pod?',
          a: 'B1-B2: Każda fabryka Multi-Site posiada własny lokalny klaster APIC do wykrywania przez DHCP i wykorzystuje Head-End Replication na przełącznikach Spine (unicast) zamiast multicastu przez WAN. Szczegóły Senior: W Multi-Site `Node 211` w `DC-BETA` pobiera swój adres TEP `10.1.0.0/16` lokalnie z `APIC-BETA-01/02/03`, eliminując DHCP Relay przez WAN. Dla ruchu BUM rozciągniętych BD wejściowe Spine replikują pakiety jako **unicastowy iVXLAN** do **Anycast O-MTEP** każdego zdalnego ośrodka przez zwykły unicastowy ISN OSPF/BGP — całkowicie zdejmując wymóg PIM BiDir z routerów WAN. Dopytanie: Jaki jest kompromis Head-End Replication? Przy rozciąganiu głośnego BD na 5 ośrodków wejściowy Spine wysyła 4 kopie unicast przez ISN; selektywne rozciąganie L2 minimalizuje ten narzut.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest rola Nexus Dashboard Orchestrator (NDO) podczas normalnego przekazywania pakietów i co się stanie po awarii NDO?',
          a: 'B1-B2: NDO służy wyłącznie do orkiestracji i wdrażania schematów przez sieć OOB — awaria NDO nie przerywa ruchu danych ani lokalnych płaszczyzn sterowania APIC. Szczegóły Senior: `NDO-CLUSTER-01` (`10.250.0.50`) kompiluje schematy Multi-Site i wypycha konfigurację REST do `APIC-ALPHA`, `APIC-BETA` oraz `APIC-GAMMA`. Nigdy nie przetwarza pakietów, tras BGP EVPN ani zapytań COOP. Podczas przestoju NDO sesje `eBGP EVPN` na Spine nadal uczą się przenoszonych hostów, a każdy lokalny APIC pozostaje w pełni sprawny do diagnostyki i zmian awaryjnych. Dopytanie: Co zostaje zablokowane podczas awarii NDO? Wdrażanie nowych rozciągniętych schematów i skoordynowanych kontraktów międzyośrodkowych.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak ACI Multi-Site egzekwuje kontrakt (`CON-WEB-TO-APP`), gdy EPG-WEB jest w DC-ALPHA, a EPG-APP w DR-GAMMA, skoro każdy APIC przydziela inne lokalne pcTag/VNID?',
          a: 'B1-B2: NDO przydziela globalnie spójne identyfikatory i programuje tabele translacji na przełącznikach Spine, aby źródłowy znacznik bezpieczeństwa EPG z Site 1 został przemapowany na lokalny `pcTag` w Site 3. Szczegóły Senior: Ponieważ `APIC-ALPHA` może przypisać `pcTag 16386` / `VRF VNID 2818049`, a `APIC-GAMMA` niezależnie `pcTag 16401` / `VRF VNID 2900001`, `NDO-CLUSTER-01` utrzymuje **Multi-Site Global Namespace** i programuje **`vzFromEPgTranslator` / tabele translacji na Spine**. Przy enkapsulacji lub odbiorze iVXLAN Spine przepisują zewnętrzne `VNID` i `sclass` (`pcTag`) na lokalne wartości Site 3, dzięki czemu `GAMMA-LEAF-301` egzekwuje `CON-WEB-TO-APP` w sprzętowym TCAM. Dopytanie: Co się stanie po ręcznym skasowaniu obiektu translacji na jednym APIC? Ruch międzyośrodkowy zostanie zrzucony przez politykę do ponownego wdrożenia z NDO.',
          difficulty: 'Expert'
        },
        {
          q: 'Dlaczego w Multi-Site stosuje się dedykowane adresy Anycast VIP O-UTEP i O-MTEP na przełącznikach Spine zamiast bezpośredniego peeringu na Pod TEP?',
          a: 'B1-B2: Dedykowane adresy Anycast Spine VIP ukrywają wewnętrzne adresy Pod TEP leafów przed siecią WAN ISN oraz zapewniają płynne równoważenie ECMP i przełączanie przy awarii Spine. Szczegóły Senior: Rozgłaszanie każdego leaf TEP (`10.0.0.0/16`) do WAN ISN ujawniłoby wewnętrzną adresację fabryki. Zamiast tego leafy w `DC-ALPHA` kierują ruch międzyośrodkowy unicast na **Anycast O-UTEP** docelowego ośrodka (`10.253.2.1` dla Site 2 lub `10.253.3.1` dla Site 3), współdzielony przez wszystkie Spine tego ośrodka. Awaria `GAMMA-SPINE-301` powoduje natychmiastowe przejście OSPF w ISN na `GAMMA-SPINE-302` bez czekania na wycofanie tysięcy tras EVPN Type-2. Dopytanie: Ile adresów O-MTEP przypada na ośrodek? Jeden O-MTEP na ośrodek do odbioru zdalnego ruchu BUM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt adresacji IP Multi-Site, Spine ISN i planu wdrożenia NDO dla 3 ośrodków EuroForge',
        objectives: [
          'Przydzielić rozłączne pule Pod TEP, EVPN Router-ID, O-UTEP i O-MTEP VIP dla `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.',
          'Zweryfikować rozdzielenie między zarządzaniem OOB NDO (`10.250.0.50`) a transportem Spine ISN `overlay-1` EVPN.'
        ],
        steps: [
          'Udokumentuj Site ID (`1/2/3`), ASN (`65101/65102/65103`), Pod TEP (`10.0/10.1/10.2.0.0/16`) oraz podsieci O-UTEP/O-MTEP (`10.253.1-3.0/24`).',
          'Zweryfikuj `show bgp l2vpn evpn summary vrf overlay-1` i `moquery -c vzFromEPgTranslator` na `Site 1` (`Simulated evidence`).',
          'Przeanalizuj wpływ operacyjny restartu `NDO-CLUSTER-01` (`APIC-ALPHA`, `APIC-BETA` i `APIC-GAMMA` działają dalej w pełni niezależnie).'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-ms-ndo-site-local-vs-stretched-policies
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-ndo-site-local-vs-stretched-policies',
    {
      title: 'Проєктування схем і шаблонів NDO: Stretched Templates (L2VNI/Broadcast) проти Site-Local політик і уникнення ненавмисного Fate-Sharing',
      designBrief:
        'Структуруйте схеми та шаблони NDO 4.2(x) для EuroForge TEN-PRODUCTION і TEN-SHARED, ізолюючи розтягнуті визначення VRF/контрактів від локальних Bridge Domain, L3Out і політик доступу сайту.',
      overview:
        'Найшвидший спосіб зіпсувати впровадження ACI Multi-Site — покласти кожен Tenant, VRF, Bridge Domain, L3Out та EPG у єдиний монолітний **Stretched Schema Template**. У **NDO `4.2(x)`** одна **Schema** містить кілька **Templates**, а кожен шаблон привʼязується до одного чи кількох **Sites** (`Site 1: DC-ALPHA`, `Site 2: DC-BETA`, `Site 3: DR-GAMMA`). Старші архітектори суворо відокремлюють **Global/Stretched Templates** (спільний `TEN-PRODUCTION`, `VRF-PROD`, міжсайтові контракти `CON-WEB-TO-APP` і *лише* ті BD, яким справді потрібне міжсайтове L2-розширення) від **Site-Local Templates** (сайт-специфічний `L3OUT-WAN-BGP`, нерозтягнуті локальні підмережі, привʼязки `VMM-DOM-VMWARE` / `PHYS-DOM` і локальні PBR/фаєрволи). Це не дозволяє локальній зміні `L3Out` в `DC-ALPHA` заблокувати `DR-GAMMA`.',
      keyConcepts: [
        {
          term: 'Чотиришаблонна модель поділу NDO (Global проти Site-Local)',
          detail: 'Для EuroForge `TEN-PRODUCTION`: (1) **`TMPL-PROD-GLOBAL`** (Sites 1, 2, 3): володіє `VRF-PROD`, `AP-ERP-3TIER`, `EPG-WEB/APP/DB` та `CON-WEB-TO-APP`/`CON-APP-TO-DB`; (2) **`TMPL-ALPHA-LOCAL`** (лише Site 1): локальні BD `DC-ALPHA` (`10.104.1.0/24`), `L3OUT-WAN-BGP-ALPHA`, локальні `PHYS-DOM`/`VMM-DOM`; (3) **`TMPL-BETA-LOCAL`** (Site 2); (4) **`TMPL-GAMMA-LOCAL`** (Site 3). Радіус відмови збігається з межами сайту.'
        },
        {
          term: 'Прапорці розтягнутого BD: `Intersite BUM Traffic Allow` і `Optimize WAN Bandwidth`',
          detail: 'Коли `BD-WEB-101` (`10.101.1.1/24`) розтягується між `DC-ALPHA` і `DC-BETA`, інженери явно керують двома параметрами: **`L2 Stretch`** (`enabled`), **`Intersite BUM Traffic Allow`** (потрібен для міжсайтового ARP/GARP або кластерного multicast) і **`Optimize WAN Bandwidth`** (реплікує BUM лише на сайти, де реально розгорнутий цей EPG/BD).'
        },
        {
          term: 'Site-Local перевизначення проти окремих Site-Local Templates',
          detail: 'NDO дозволяє привʼязувати сайт-специфічні обʼєкти (`L3Out`, `VMM`, статичні порти) на рівні **Site** всередині розтягнутого шаблону АБО виносити локальні BD/L3Out у **Site-Local Templates**. Винесення `L3OUT-WAN-BGP` і нерозтягнутих BD в окремі Site-Local Templates усуває блокування деплою, коли інший сайт на обслуговуванні.'
        },
        {
          term: 'Трансляція розтягнутих контрактів та Shadow Objects',
          detail: 'Коли `TMPL-PROD-GLOBAL` визначає `CON-SHARED-DNS-AD` між `TEN-SHARED` (`VRF-SHARED`) і `TEN-PRODUCTION` (`VRF-PROD`), NDO автоматично розгортає **Shadow EPG/VRF** та обʼєкти `vzFromEPgTranslator` на кожному APIC. Не розтягуйте `TEN-DEVELOPMENT` (`VRF-DEV`) на сайти без dev-навантажень, щоб не марнувати масштаб shadow-обʼєктів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура Schema-Template-Site у NDO для EuroForge TEN-PRODUCTION',
          detail:
            'Безпечна за радіусом ураження структура схеми NDO (`SCH-EUROFORGE-PROD`):\n```\n[Schema: SCH-EUROFORGE-PROD]\n  |-- TMPL-PROD-GLOBAL (Sites: ALPHA, BETA, GAMMA)\n  |     -> VRF-PROD, AP-ERP-3TIER, EPG-WEB/APP/DB, Contracts\n  |     -> BD-WEB-101 (L2 Stretch=ON, Intersite BUM=ON) [Active-Active Migration/Cluster]\n  |-- TMPL-ALPHA-LOCAL (Site: DC-ALPHA only)\n  |     -> BD-ERP-104-ALPHA (10.104.1.1/24, L2 Stretch=OFF), L3OUT-WAN-BGP-ALPHA, Site 1 VMM/Phys\n  |-- TMPL-GAMMA-LOCAL (Site: DR-GAMMA only)\n        -> BD-ERP-104-GAMMA (10.204.1.1/24, L2 Stretch=OFF), L3OUT-WAN-BGP-GAMMA, Site 3 VMM/Phys\n```'
        },
        {
          title: 'Уникнення ненавмисного Fate-Sharing між сайтами',
          detail: 'У Multi-Site існують дві пастки fate-sharing: (1) **Операційний fate-sharing** — єдиний розтягнутий шаблон з усіма L3Out призводить до того, що збій валідації на `Site 3` блокує термінову правку `L3Out` на `Site 1`; (2) **L2 broadcast fate-sharing** — розтягування `BD-DB-103` (`L2 Stretch=ON`, `Intersite BUM=ON`), коли реплікація БД працює на чистому L3 TCP/5432, наражає `DR-GAMMA` на широкомовні шторми або конфлікти GARP з `DC-ALPHA`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед увімкненням `L2 Stretch` на `BD-WEB-101` переконайтеся, що сайти ще не мають конфліктних локальних підмереж (`10.101.1.1/24`), перевірте потребу в `Intersite BUM Traffic Allow` і тримайте префікси `L3Out` у Site-Local шаблонах. Операційний ризик: вимкнення **`L2 Stretch`** на активному розтягнутому BD миттєво видаляє міжсайтову звʼязність L2VNI/EVPN Type-2, ізолюючи хости однієї підмережі `/24` між сайтами.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: користуйтеся **Template Versioning** у NDO (`Deploy` -> відкат на попередню версію) та попереднім експортом JSON (`GET /mso/api/v1/schemas/{id}`). Якщо розтягування BD спричиняє перевантаження ISN через BUM, спершу вимкніть `Intersite BUM Traffic Allow` (зберігаючи юнікаст EVPN Type-2, але зупиняючи L2-заливання) перед відкатом усього шаблону.'
        }
      ],
      cliTitles: [
        'Приклад REST API NDO 4.2(x) для поділу шаблону схеми: розтягнутий VRF проти локальних BD/L3Out (Simulated evidence)',
        'Перевірка прапорців розтягнутих/локальних BD та стану локального L3Out на APIC-ALPHA-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `TMPL-PROD-GLOBAL` розгортає `VRF-PROD` і `BD-WEB-101` (`l2Stretch: true`, `intersiteBumTrafficAllow: true`) на `DC-ALPHA`/`DC-BETA`/`DR-GAMMA`, тоді як `TMPL-ALPHA-LOCAL` розгортає `BD-ERP-104-ALPHA` (`l2Stretch: false`) і `L3OUT-WAN-BGP-ALPHA` суворо на `Site 1`, що підтверджується `moquery` на `APIC-ALPHA-01`.',
      comparisonTable: {
        title: 'Матриця розміщення обʼєктів у шаблонах NDO: Stretched проти Site-Local',
        headers: ['Конструкція ACI', 'Рекомендований шаблон NDO', 'Причина та вплив на радіус відмов'],
        rows: [
          ['`TEN-PRODUCTION` / `VRF-PROD`', 'Stretched Template (Sites 1, 2, 3)', 'Узгоджений VNID VRF та міжсайтова маршрутизація EVPN Type-5'],
          ['`CON-WEB-TO-APP` / `vzFilter`', 'Stretched Template (Sites 1, 2, 3)', 'Єдині контракти whitelist і трансляція `pcTag`'],
          ['`BD-WEB-101` (Active-Active Web)', 'Stretched Template (`l2Stretch: true`)', 'Підтримує міжсайтовий vMotion/міграцію VIP за потреби'],
          ['`BD-ERP-104` (чистий L3 рівень)', 'Site-Local Template (`l2Stretch: false`)', 'Уникає міжсайтового L2 BUM/ARP fate-sharing; чистіший DR'],
          ['`L3OUT-WAN-BGP` / `FW-ALPHA-HA`', 'Site-Local Template (1 сайт на шаблон)', 'Локальні ASN, IP маршрутизаторів та ізоляція змін'],
          ['Привʼязки `PHYS-DOM` / `VMM-DOM`', 'Site-level Mapping (або Site-Local)', 'Фізичні порти та vCenter є суворо сайт-специфічними']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кластер Linux HA, розтягнутий між DC-ALPHA і DC-BETA у BD-WEB-101, не може обрати лідера через multicast/GARP VIP при робочому ICMP-юнікасті',
          causes: [
            '`BD-WEB-101` в NDO має `l2Stretch: true` (дозволяє юнікаст EVPN Type-2), але **`Intersite BUM Traffic Allow`** лишився **`false`**.',
            'Без дозволу на міжсайтовий BUM кадри GARP та multicast heartbeat кластера відкидаються на `ALPHA-SPINE` / `BETA-SPINE`.'
          ],
          resolution: [
            'Відкрийте `TMPL-PROD-GLOBAL` -> `BD-WEB-101` у `NDO-CLUSTER-01`, увімкніть **`Intersite BUM Traffic Allow`** (разом із **`Optimize WAN Bandwidth`**) і повторно розгорніть шаблон.',
            'Перевірте на `ALPHA-SPINE-101`, що реплікація BUM на O-MTEP активна.'
          ]
        },
        {
          symptom: 'Термінове розгортання префікса BGP для L3Out DR-GAMMA в NDO блокується, тому що APIC-BETA-01 тимчасово недоступний під час техробіт',
          causes: [
            'Обʼєкти `L3Out` і локальні політики всіх трьох сайтів було обʼєднано в один **Stretched Template**, призначений на Sites 1, 2 і 3.',
            'Коли `Site 2` недоступний чи оновлюється, NDO блокує деплой спільного шаблону.'
          ],
          resolution: [
            'Винесіть `L3Out` і нерозтягнуті BD кожного сайту в окремі **Site-Local Templates** (`TMPL-ALPHA-LOCAL`, `TMPL-BETA-LOCAL`, `TMPL-GAMMA-LOCAL`).',
            'Після розділення шаблонів зміни `DR-GAMMA` розгортатимуться незалежно від доступності `APIC-BETA-01`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому архітектор повинен уникати розміщення всіх обʼєктів ACI в одному NDO Stretched Template для всіх сайтів?',
          a: 'B1-B2: Поєднання всього в одному розтягнутому шаблоні звʼязує вікна змін, L3Out і широкомовні домени всіх сайтів разом, руйнуючи ізоляцію Multi-Site. Деталі Senior: Якщо `L3OUT-WAN-BGP-ALPHA`, `BD-ERP-104` та `VRF-PROD` лежать в одному шаблоні на 3 сайти, недосяжний APIC у `DC-BETA` чи помилка валідації для `DC-ALPHA` блокує терміновий деплой у `DR-GAMMA`. Поділ на **Global/Stretched Templates** (`VRF-PROD`, `AP-ERP-3TIER`, контракти) і **Site-Local Templates** (`L3Out`, локальні BD, VMM/доступ) узгоджує радіус відмови з межами сайтів. Уточнення: Що має залишатися в Global Template? Лише конструкції, які реально простягаються між сайтами.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між `L2 Stretch` і `Intersite BUM Traffic Allow` для Bridge Domain в NDO?',
          a: 'B1-B2: `L2 Stretch` дозволяє хостам однієї підмережі жити на двох сайтах і спілкуватися на L2 юнікастом, тоді як `Intersite BUM Traffic Allow` визначає, чи перетинають ISN широкомовний, невідомий юнікаст і multicast трафік. Деталі Senior: За `l2Stretch: true` і `intersiteBumTrafficAllow: false` `ALPHA-SPINE` та `BETA-SPINE` обмінюються маршрутами EVPN Type-2 для відомого юнікасту (`10.101.1.11` -> `10.101.1.12`) та проксі-ARP відомих IP, але шторми L2 та multicast не виходять у WAN. Увімкнення `Intersite BUM Traffic Allow` запускає Head-End Replication на віддалені O-MTEP. Уточнення: Що додає `Optimize WAN Bandwidth`? Вимикає реплікацію BUM на сайти без активних EPG цього BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли Bridge Domain варто розтягувати на L2 між сайтами, а коли залишати нерозтягнутим (лише L3) між DC-ALPHA та DR-GAMMA?',
          a: 'B1-B2: Розтягуйте L2 лише для систем із жорсткою вимогою живого vMotion, фіксованих кластерних IP або хвиль міграції; усе інше тримайте як нерозтягнутий L3 задля ізоляції. Деталі Senior: Розтягування `BD-WEB-101` (`10.101.1.1/24`) через два L3Out створює асиметричну маршрутизацію (трамбонування без інʼєкції `/32` host-route) та L2 fate-sharing. Натомість окремі нерозтягнуті `BD-ERP-104-ALPHA` (`10.104.1.0/24`) і `BD-ERP-104-GAMMA` (`10.204.1.0/24`) у розтягнутому `VRF-PROD` чисто маршрутизуються через `MP-BGP EVPN Type-5` з GSLB/DNS-переключенням. Уточнення: Чи треба все одно розтягувати `VRF-PROD`? Так, якщо міжсайтовий L3-трафік east-west та контракти проходять напряму через ISN.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Як NDO працює із сайт-специфічними VMM-доменами (`VCENTER-ALPHA-01` проти `VCENTER-GAMMA-01`) для розтягнутого EPG (`EPG-APP`)?',
          a: 'B1-B2: Логічний EPG (`EPG-APP`) описується один раз у розтягнутому шаблоні, а конкретний VMM-домен кожного сайту (`VMM-DOM-ALPHA` чи `VMM-DOM-GAMMA`) прикріплюється на рівні асоціації сайту в NDO. Деталі Senior: `APIC-ALPHA` керує лише `VCENTER-ALPHA-01` (`10.250.10.20`) з локального пулу `VP-VMM-DYN`, а `APIC-GAMMA` — лише `VCENTER-GAMMA-01`. NDO звʼязує обидва локальні VMM-підключення під спільною глобальною ідентичністю `EPG-APP`, зберігаючи `CON-WEB-TO-APP` незалежно від сайту ВМ. Уточнення: Чи може один vCenter розтягуватися на обидва сайти Multi-Site? Технічно можливо за особливого проєктування, але типово кожен сайт ACI має свій локальний vCenter/VMM-домен.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Рефакторинг монолітної схеми NDO на глобальні та локальні шаблони сайтів для EuroForge',
        objectives: [
          'Розділити `VRF-PROD` + спільні контракти та сайт-специфічні `L3OUT-WAN-BGP` і нерозтягнуті BD у NDO.',
          'Оцінити прапорці `l2Stretch`, `intersiteBumTrafficAllow` і `optimizeWanBandwidth` на `BD-WEB-101` проти `BD-ERP-104`.'
        ],
        steps: [
          'Проаналізуйте JSON-поділ шаблонів між `TMPL-PROD-GLOBAL` та `TMPL-ALPHA-LOCAL`.',
          'Перевірте на `APIC-ALPHA-01` (`Simulated evidence`), які BD мають міжсайтову реплікацію BUM, а які — лише локальну область дії.',
          'Змоделюйте профілактику `Site 2` і підтвердьте, що `TMPL-GAMMA-LOCAL` розгортається без залежності від `Site 2`.'
        ]
      }
    },
    {
      title: 'Projektowanie schematów i szablonów NDO: szablony rozciągnięte (L2VNI/Broadcast) vs polityki lokalne ośrodka oraz unikanie niezamierzonego Fate-Sharing',
      designBrief:
        'Uporządkuj schematy i szablony NDO 4.2(x) dla EuroForge TEN-PRODUCTION i TEN-SHARED, oddzielając rozciągnięte definicje VRF/kontraktów od lokalnych Bridge Domain, L3Out i polityk dostępowych ośrodka.',
      overview:
        'Najszybszym sposobem na zepsucie wdrożenia ACI Multi-Site jest umieszczenie każdego Tenanta, VRF, Bridge Domain, L3Out i EPG w jednym monolitycznym **szablonie rozciągniętym (Stretched Template)**. W **NDO `4.2(x)`** jeden **Schema** zawiera wiele **Templates**, a każdy szablon mapuje się na jeden lub kilka **Sites** (`Site 1: DC-ALPHA`, `Site 2: DC-BETA`, `Site 3: DR-GAMMA`). Doświadczeni architekci ściśle oddzielają **szablony globalne/rozciągnięte** (wspólny `TEN-PRODUCTION`, `VRF-PROD`, międzysiteowe kontrakty `CON-WEB-TO-APP` i *wyłącznie* BD wymagające rozciągnięcia L2) od **szablonów lokalnych ośrodka (Site-Local)** (`L3OUT-WAN-BGP`, nierozciągnięte podsieci, powiązania `VMM-DOM-VMWARE` / `PHYS-DOM` oraz lokalne zapory PBR). Taki podział chroni `DR-GAMMA` przed blokadą wdrożeń lub współdzieleniem losu L2 z `DC-ALPHA`.',
      keyConcepts: [
        {
          term: 'Czteroszablonowy wzorzec separacji NDO (Global vs Site-Local)',
          detail: 'Dla EuroForge `TEN-PRODUCTION`: (1) **`TMPL-PROD-GLOBAL`** (Sites 1, 2, 3): zawiera `VRF-PROD`, `AP-ERP-3TIER`, `EPG-WEB/APP/DB` i `CON-WEB-TO-APP`/`CON-APP-TO-DB`; (2) **`TMPL-ALPHA-LOCAL`** (tylko Site 1): lokalne BD `DC-ALPHA` (`10.104.1.0/24`), `L3OUT-WAN-BGP-ALPHA`, lokalne `PHYS-DOM`/`VMM-DOM`; (3) **`TMPL-BETA-LOCAL`** (Site 2); (4) **`TMPL-GAMMA-LOCAL`** (Site 3). Promień rażenia zmian pokrywa się z granicą ośrodka.'
        },
        {
          term: 'Flagi rozciągniętego BD: `Intersite BUM Traffic Allow` oraz `Optimize WAN Bandwidth`',
          detail: 'Gdy `BD-WEB-101` (`10.101.1.1/24`) jest rozciągnięty między `DC-ALPHA` i `DC-BETA`, inżynier jawnie ustawia dwie flagi Multi-Site: **`L2 Stretch`** (`enabled`), **`Intersite BUM Traffic Allow`** (wymagane dla międzysiteowego ARP/GARP lub multicastu klastrów) oraz **`Optimize WAN Bandwidth`** (wysyła BUM tylko do ośrodków posiadających aktywne EPG/BD).'
        },
        {
          term: 'Nadpisania na poziomie ośrodka vs osobne szablony Site-Local',
          detail: 'NDO pozwala przypinać właściwości specyficzne dla ośrodka (`L3Out`, `VMM`, porty statyczne) na poziomie **Site** w szablonie rozciągniętym LUB wydzielać lokalne BD/L3Out do osobnych **szablonów Site-Local**. Umieszczenie `L3OUT-WAN-BGP` i nierozciągniętych BD w dedykowanych szablonach Site-Local zapobiega blokowaniu wdrożeń podczas prac serwisowych w innym ośrodku.'
        },
        {
          term: 'Translacja rozciągniętych kontraktów i obiekty Shadow',
          detail: 'Gdy `TMPL-PROD-GLOBAL` definiuje `CON-SHARED-DNS-AD` między `TEN-SHARED` (`VRF-SHARED`) a `TEN-PRODUCTION` (`VRF-PROD`), NDO automatycznie tworzy **Shadow EPG/VRF** i obiekty `vzFromEPgTranslator` na każdym APIC. Nie rozciągaj niepotrzebnie `TEN-DEVELOPMENT` (`VRF-DEV`) do ośrodków bez środowisk deweloperskich, aby nie marnować limitów obiektów shadow.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura Schema-Template-Site w NDO dla EuroForge TEN-PRODUCTION',
          detail:
            'Bezpieczny pod względem promienia rażenia układ schematu NDO (`SCH-EUROFORGE-PROD`):\n```\n[Schema: SCH-EUROFORGE-PROD]\n  |-- TMPL-PROD-GLOBAL (Sites: ALPHA, BETA, GAMMA)\n  |     -> VRF-PROD, AP-ERP-3TIER, EPG-WEB/APP/DB, Contracts\n  |     -> BD-WEB-101 (L2 Stretch=ON, Intersite BUM=ON) [Active-Active Migration/Cluster]\n  |-- TMPL-ALPHA-LOCAL (Site: DC-ALPHA only)\n  |     -> BD-ERP-104-ALPHA (10.104.1.1/24, L2 Stretch=OFF), L3OUT-WAN-BGP-ALPHA, Site 1 VMM/Phys\n  |-- TMPL-GAMMA-LOCAL (Site: DR-GAMMA only)\n        -> BD-ERP-104-GAMMA (10.204.1.1/24, L2 Stretch=OFF), L3OUT-WAN-BGP-GAMMA, Site 3 VMM/Phys\n```'
        },
        {
          title: 'Unikanie niezamierzonego Fate-Sharing między ośrodkami',
          detail: 'W Multi-Site występują dwie pułapki fate-sharing: (1) **Operacyjny fate-sharing** — umieszczenie wszystkich L3Out w jednym szablonie rozciągniętym sprawia, że błąd walidacji dla `Site 3` blokuje pilną zmianę `L3Out` w `Site 1`; (2) **L2 broadcast fate-sharing** — rozciągnięcie `BD-DB-103` (`L2 Stretch=ON`, `Intersite BUM=ON`), gdy replikacja bazy używa czystego L3 TCP/5432, naraża `DR-GAMMA` na burze rozgłoszeniowe i konflikty GARP z `DC-ALPHA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed włączeniem `L2 Stretch` na `BD-WEB-101` sprawdź, czy ośrodki nie mają kolidujących lokalnych podsieci (`10.101.1.1/24`), zweryfikuj potrzebę `Intersite BUM Traffic Allow` i utrzymuj prefiksy `L3Out` w szablonach Site-Local. Ryzyko operacyjne: wyłączenie **`L2 Stretch`** na działającym rozciągniętym BD natychmiast usuwa międzysiteową osiągalność L2VNI/EVPN Type-2, izolując hosty w tej samej podsieci `/24`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: korzystaj z **Template Versioning** w NDO (`Deploy` -> cofnięcie do poprzedniej wersji) oraz eksportu JSON przed zmianą (`GET /mso/api/v1/schemas/{id}`). Jeśli rozciągnięcie BD wywoła nasycenie ISN ruchem BUM, najpierw wyłącz `Intersite BUM Traffic Allow` (zachowując unicast EVPN Type-2 i zatrzymując zalewanie L2), zanim cofniesz cały szablon.'
        }
      ],
      cliTitles: [
        'Przykład REST API NDO 4.2(x) podziału szablonu schematu: rozciągnięty VRF vs lokalne BD/L3Out (Simulated evidence)',
        'Weryfikacja flag rozciągniętych/lokalnych BD oraz stanu lokalnego L3Out na APIC-ALPHA-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `TMPL-PROD-GLOBAL` wdraża `VRF-PROD` i `BD-WEB-101` (`l2Stretch: true`, `intersiteBumTrafficAllow: true`) do `DC-ALPHA`/`DC-BETA`/`DR-GAMMA`, natomiast `TMPL-ALPHA-LOCAL` wdraża `BD-ERP-104-ALPHA` (`l2Stretch: false`) i `L3OUT-WAN-BGP-ALPHA` wyłącznie na `Site 1`, co potwierdza `moquery` na `APIC-ALPHA-01`.',
      comparisonTable: {
        title: 'Macierz rozmieszczenia obiektów w szablonach NDO: Stretched vs Site-Local',
        headers: ['Konstrukcja ACI', 'Zalecany szablon NDO', 'Uzasadnienie i wpływ na promień rażenia'],
        rows: [
          ['`TEN-PRODUCTION` / `VRF-PROD`', 'Stretched Template (Sites 1, 2, 3)', 'Spójny VNID VRF i międzysiteowy routing EVPN Type-5'],
          ['`CON-WEB-TO-APP` / `vzFilter`', 'Stretched Template (Sites 1, 2, 3)', 'Spójne kontrakty whitelist i translacja `pcTag`'],
          ['`BD-WEB-101` (Active-Active Web)', 'Stretched Template (`l2Stretch: true`)', 'Obsługuje międzysiteowy vMotion/mobilność VIP gdy wymagane'],
          ['`BD-ERP-104` (czysta warstwa L3)', 'Site-Local Template (`l2Stretch: false`)', 'Eliminuje międzysiteowy L2 BUM/ARP fate-sharing; czystszy DR'],
          ['`L3OUT-WAN-BGP` / `FW-ALPHA-HA`', 'Site-Local Template (1 Site na szablon)', 'Lokalne ASN, IP routerów i izolacja zmian'],
          ['Powiązania `PHYS-DOM` / `VMM-DOM`', 'Site-level Mapping (lub Site-Local)', 'Porty fizyczne i vCenter są ściśle specyficzne dla ośrodka']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klaster Linux HA rozciągnięty między DC-ALPHA i DC-BETA w BD-WEB-101 nie może wybrać lidera po multicast/GARP VIP mimo działającego ICMP unicast',
          causes: [
            '`BD-WEB-101` w NDO ma `l2Stretch: true` (umożliwia unicast EVPN Type-2), ale flaga **`Intersite BUM Traffic Allow`** pozostała ustawiona na **`false`**.',
            'Bez zezwolenia na międzysiteowy BUM ramki GARP i heartbeat multicast klastra są odrzucane na `ALPHA-SPINE` / `BETA-SPINE`.'
          ],
          resolution: [
            'Otwórz `TMPL-PROD-GLOBAL` -> `BD-WEB-101` w `NDO-CLUSTER-01`, włącz **`Intersite BUM Traffic Allow`** (wraz z **`Optimize WAN Bandwidth`**) i ponownie wdróż szablon.',
            'Sprawdź na `ALPHA-SPINE-101`, że replikacja BUM na O-MTEP jest aktywna.'
          ]
        },
        {
          symptom: 'Pilne wdrożenie prefiksu BGP dla L3Out DR-GAMMA w NDO nie powodzi się, ponieważ APIC-BETA-01 jest tymczasowo niedostępny podczas serwisu',
          causes: [
            'Obiekty `L3Out` i lokalne polityki wszystkich trzech ośrodków umieszczono w jednym **szablonie rozciągniętym** przypisanym do Sites 1, 2 i 3.',
            'Gdy `Site 2` jest niedostępny lub aktualizowany, NDO blokuje wdrożenie wspólnego szablonu.'
          ],
          resolution: [
            'Przenieś `L3Out` i nierozciągnięte BD każdego ośrodka do osobnych **szablonów Site-Local** (`TMPL-ALPHA-LOCAL`, `TMPL-BETA-LOCAL`, `TMPL-GAMMA-LOCAL`).',
            'Po rozdzieleniu szablonów zmiany dla `DR-GAMMA` wdrażają się niezależnie od dostępności `APIC-BETA-01`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekt powinien unikać umieszczania wszystkich obiektów ACI w jednym szablonie NDO Stretched Template dla wszystkich ośrodków?',
          a: 'B1-B2: Umieszczenie wszystkiego w jednym rozciągniętym szablonie sprzęga okna zmian, L3Out i domeny rozgłoszeniowe wszystkich ośrodków razem, podważając izolację Multi-Site. Szczegóły Senior: Jeśli `L3OUT-WAN-BGP-ALPHA`, `BD-ERP-104` i `VRF-PROD` dzielą jeden szablon na 3 ośrodki, niedostępny APIC w `DC-BETA` lub błąd walidacji w `DC-ALPHA` blokuje pilne wdrożenie w `DR-GAMMA`. Podział na **Global/Stretched Templates** (`VRF-PROD`, `AP-ERP-3TIER`, kontrakty) oraz **Site-Local Templates** (`L3Out`, lokalne BD, VMM/dostęp) dopasowuje promień rażenia do granic ośrodka. Dopytanie: Co powinno pozostać w szablonie Global? Wyłącznie obiekty rzeczywiście rozciągane między ośrodkami.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `L2 Stretch` a `Intersite BUM Traffic Allow` dla Bridge Domain w NDO?',
          a: 'B1-B2: `L2 Stretch` pozwala punktom końcowym z tej samej podsieci działać w dwóch ośrodkach i komunikować się w L2 ruchem unicast, natomiast `Intersite BUM Traffic Allow` decyduje, czy ruch rozgłoszeniowy, nieznany unicast i multicast przechodzi przez ISN. Szczegóły Senior: Przy `l2Stretch: true` i `intersiteBumTrafficAllow: false` `ALPHA-SPINE` oraz `BETA-SPINE` wymieniają trasy EVPN Type-2 dla znanego unicastu (`10.101.1.11` -> `10.101.1.12`) i proxy-ARP znanych IP, lecz burze L2 i multicast nie opuszczają lokalnego ośrodka. Włączenie `Intersite BUM Traffic Allow` aktywuje Head-End Replication do zdalnych O-MTEP. Dopytanie: Co dodaje `Optimize WAN Bandwidth`? Wstrzymuje replikację BUM do ośrodków bez aktywnych EPG z tego BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy Bridge Domain powinien być rozciągnięty w L2 między ośrodkami, a kiedy pozostać nierozciągnięty (wyłącznie L3) między DC-ALPHA i DR-GAMMA?',
          a: 'B1-B2: Rozciągaj L2 tylko tam, gdzie aplikacja wymusza live vMotion, stałe klastrowe IP lub fazy migracji; całą resztę utrzymuj jako nierozciągnięte L3 dla lepszej izolacji. Szczegóły Senior: Rozciągnięcie `BD-WEB-101` (`10.101.1.1/24`) przez dwa L3Out wprowadza asymetrię trasowania (hairpinning bez wstrzykiwania tras `/32`) i L2 fate-sharing. Natomiast osobne podsieci `BD-ERP-104-ALPHA` (`10.104.1.0/24`) i `BD-ERP-104-GAMMA` (`10.204.1.0/24`) w rozciągniętym `VRF-PROD` trasują się czysto przez `MP-BGP EVPN Type-5` z przełączaniem DNS/GSLB. Dopytanie: Czy `VRF-PROD` nadal musi być rozciągnięty? Tak, jeśli międzysiteowy ruch east-west L3 i kontrakty idą bezpośrednio przez ISN.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Jak NDO obsługuje specyficzne dla ośrodka domeny VMM (`VCENTER-ALPHA-01` vs `VCENTER-GAMMA-01`) dla rozciągniętego EPG (`EPG-APP`)?',
          a: 'B1-B2: Logiczny EPG (`EPG-APP`) definiuje się raz w szablonie rozciągniętym, a lokalna domena VMM każdego ośrodka (`VMM-DOM-ALPHA` vs `VMM-DOM-GAMMA`) jest dołączana na poziomie przypisania ośrodka w NDO. Szczegóły Senior: `APIC-ALPHA` komunikuje się wyłącznie z `VCENTER-ALPHA-01` (`10.250.10.20`) z lokalnej puli `VP-VMM-DYN`, a `APIC-GAMMA` wyłącznie z `VCENTER-GAMMA-01`. NDO spina oba lokalne podłączenia pod wspólną globalną tożsamością `EPG-APP`, utrzymując `CON-WEB-TO-APP` niezależnie od lokalizacji maszyny wirtualnej. Dopytanie: Czy jeden vCenter może być rozciągnięty między ośrodkami Multi-Site? Technicznie możliwe przy specjalnym projekcie, ale standardowo każdy ośrodek ACI ma własny lokalny vCenter/VMM.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Refaktoryzacja monolitycznego schematu NDO na szablony globalne i lokalne dla EuroForge',
        objectives: [
          'Oddzielić `VRF-PROD` + wspólne kontrakty od specyficznych dla ośrodka `L3OUT-WAN-BGP` i nierozciągniętych BD w NDO.',
          'Ocenić flagi `l2Stretch`, `intersiteBumTrafficAllow` oraz `optimizeWanBandwidth` dla `BD-WEB-101` vs `BD-ERP-104`.'
        ],
        steps: [
          'Przeanalizuj podział JSON szablonów między `TMPL-PROD-GLOBAL` a `TMPL-ALPHA-LOCAL`.',
          'Sprawdź na `APIC-ALPHA-01` (`Simulated evidence`), które BD mają międzysiteową replikację BUM, a które zakres wyłącznie lokalny.',
          'Zasymuluj okno serwisowe w `Site 2` i potwierdź, że `TMPL-GAMMA-LOCAL` wdraża się bez zależności od `Site 2`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-ms-multisite-ep-mobility-l2-extension
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-multisite-ep-mobility-l2-extension',
    {
      title: 'Міжсайтова мобільність кінцевих точок та розширення L2: Anycast TEP, Remote Leaf/Spine Proxy, BGP EVPN Type-2/5 і вибір між L2 Stretch та L3',
      designBrief:
        'Простежте точне просування пакетів і оновлення control plane під час міграції VM Web-01 (10.101.1.11) з DC-ALPHA до DC-BETA через Multi-Site EVPN Type-2/5, Anycast O-UTEP і Remote Leaf/Spine Proxy, а також критерії вибору L2 проти L3.',
      overview:
        'Міжсайтова взаємодія та міграція ВМ в **ACI Multi-Site** працюють через дворівневу абстракцію оверлею: внутрішні leaf ніколи не вивчають окремі TEP leaf-комутаторів віддаленого сайту. Коли `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) запускається або переноситься (vMotion) з `DC-ALPHA` (`Node 113`) на `DC-BETA` (`Node 213`), `BETA-LEAF-203` оновлює `BETA-SPINE-201/202` через `COOP`, а `BETA-SPINE` анонсує маршрут **BGP EVPN Type-2** через ISN із next-hop **Anycast Overlay Unicast TEP (`O-UTEP`, `10.253.2.1`) Site 2** та збільшеним номером послідовності **MAC Mobility Extended Community**. `ALPHA-SPINE` імпортує цей Type-2 у локальну базу **COOP** Site 1 з вказівкою на `10.253.2.1` — тож leaf `DC-ALPHA` інкапсулюють пакети на `10.253.2.1`, а `BETA-SPINE` виконує фінальний пошук COOP до `10.1.0.23` із переписуванням `VNID` та `sclass`.',
      keyConcepts: [
        {
          term: 'EVPN Type-2 (мобільність MAC/IP хоста) проти Type-5 (префікс підмережі)',
          detail: '**EVPN Type-2** анонсує `/32` IP + `/48` MAC хоста для розтягнутих BD (`BD-WEB-101`) і містить **порядкові номери MAC Mobility RFC 7432**, щоб новий сайт перемагав при переміщенні `Web-01` із `DC-ALPHA` у `DC-BETA`. **EVPN Type-5** анонсує цілі IP-префікси BD або L3Out (`10.104.1.0/24`) для **нерозтягнутого L3** у `VRF-PROD` (`Site 1` <-> `Site 2`) із значно меншим навантаженням на BGP Spine.'
        },
        {
          term: 'Абстракція Anycast O-UTEP та двоетапне проксі-просування через Spine',
          detail: 'У `DC-ALPHA` комутатор `ALPHA-LEAF-101` (`Node 111`) пересилає трафік до переміщеного `Web-01` на **Anycast O-UTEP Site 2 (`10.253.2.1`)**. Пакети проходять ISN до `BETA-SPINE-201` або `202` (`10.253.2.1`), де Spine робить пошук у `COOP`, транслює `VNID`/`sclass` і інкапсулює на `BETA-LEAF-203` (`10.1.0.23`).'
        },
        {
          term: 'Кешування Remote EP проти Spine Proxy та асиметричне повернення (Ingress/Egress оптимізація)',
          detail: 'В ACI Multi-Site `ALPHA-LEAF-101` кешує віддалені хости за **O-UTEP Site 2 (`10.253.2.1`)**, а не за `10.1.0.23`, зберігаючи абстракцію Spine та ECMP. Проте розтягування `BD-WEB-101` на два сайти з L3Out спричиняє **асиметричне повернення north-south**, якщо не увімкнути **L3Out Host-Route Advertisement** (`/32` маршрути до `WAN-RTR-01/02`).'
        },
        {
          term: 'Критерії вибору: L2 Stretch проти нерозтягнутого L3',
          detail: 'Кожен розтягнутий L2 BD споживає **маршрути EVPN Type-2**, **ємність COOP/TCAM**, **реплікацію ARP/BUM у WAN** і **складність вхідної маршрутизації**. Якщо застосунок явно не вимагає збереження незмінної IP-адреси між сайтами, EuroForge за замовчуванням застосовує **нерозтягнутий L3 (`EVPN Type-5`)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Покроковий рух трафіку між сайтами після переміщення Web-01 з DC-ALPHA до DC-BETA',
          detail:
            'Конвеєр Anycast O-UTEP + EVPN Type-2 + трансляція на Spine:\n```\n1) Web-01 (10.101.1.11) moves to BETA-LEAF-203 (10.1.0.23) -> sends GARP/Traffic\n2) BETA-LEAF-203 --COOP--> BETA-SPINE-201 --EVPN Type-2 (Seq+1, NH: 10.253.2.1 O-UTEP)--> ALPHA-SPINE-101\n3) ALPHA-SPINE-101 updates Site 1 COOP (10.101.1.11 -> 10.253.2.1) & withdraws old local EP\n4) App-01 on ALPHA-LEAF-101 sends to 10.101.1.11:\n   [ALPHA-LEAF-101] --(Src: Site1-O-UTEP/Leaf -> Dst: 10.253.2.1 over ISN)--> [BETA-SPINE-201/202]\n   [BETA-SPINE] rewrites VNID/pcTag (vzFromEPgTranslator) --> [BETA-LEAF-203 (10.1.0.23)] --> Web-01\n```'
        },
        {
          title: 'Оптимізація Ingress/Egress: уникнення трамбонування WAN на розтягнутих підмережах',
          detail: 'Якщо і `DC-ALPHA`, і `DC-BETA` анонсують `10.101.1.0/24` через `L3OUT-WAN-BGP` до `WAN-RTR-01/02`, вхідний WAN-трафік для `Web-01` (`10.101.1.11` у `DC-BETA`) може зайти на `ALPHA-BL-105` і робити гак через ISN! Увімкнення **`Advertise Host Routes`** на `BD-WEB-101` змушує `BETA-BL-205/206` анонсувати `10.101.1.11/32` в `WAN-RTR`, залучаючи вхідний трафік прямо в `DC-BETA`. Попередньо перевіряйте ліміти `/32` маршрутів на WAN-маршрутизаторах.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: увімкніть `Limit IP Learning to Subnet` на `BD-WEB-101`, перевірте виявлення переміщень (`GARP`) та дозвольте `/32` префікси в route-map `L3OUT-WAN-BGP` при використанні ingress-оптимізації. Операційний ризик: одночасна робота дубліката IP (клонована ВМ із `10.101.1.11` у `DC-ALPHA` та `DC-BETA`) запускає швидкий **пінг-понг порядкових номерів EVPN Type-2**, активуючи `BGP` route-dampening і карантин `Rogue Endpoint` на обох сайтах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо `Host Route Advertisement` переповнює `WAN-RTR-01/02` небажаними `/32` маршрутами, зніміть `Advertise Host Routes` на `BD-WEB-101` в NDO й перерозгорніть шаблон — `BETA-BL-205/206` миттєво відкличуть `/32`, зберігаючи `/24`. У разі осциляції мобільності вимкніть мережевий інтерфейс дубліката на гіпервізорі та перевірте стабілізацію `show bgp l2vpn evpn`.'
        }
      ],
      cliTitles: [
        'Перевірка порядкових номерів мобільності EVPN Type-2 та префіксів підмереж Type-5 на Spine (Simulated evidence)',
        'Перевірка анонсування /32 host-route на Border Leaf для оптимізації вхідного трафіку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.101.1.11` на `ALPHA-SPINE-101` показує запис EVPN Type-2 із next-hop `10.253.2.1` (O-UTEP Site 2) і `Seq: 1`; `show bgp l2vpn evpn 10.204.1.0/24` відображає маршрут EVPN Type-5, а `BETA-BL-205` анонсує `10.101.1.11/32` до `WAN-RTR-01` при активній оптимізації хост-маршрутів.',
      comparisonTable: {
        title: 'Порівняння міжсайтового розширення: L2 Stretched (EVPN Type-2) проти нерозтягнутого L3 (EVPN Type-5)',
        headers: ['Вимір проєктування', 'L2 Stretched BD (EVPN Type-2)', 'Нерозтягнутий L3 BD (EVPN Type-5)'],
        rows: [
          ['Адресація підмереж IP', 'Ідентична `/24` на сайтах (`10.101.1.0/24`)', 'Окрема `/24` на кожен сайт (`10.104.x` vs `10.204.x`)'],
          ['Тип маршруту EVPN', 'Type-2 (`/32` IP + `/48` MAC на кожен хост)', 'Type-5 (один сумарний префікс `/24` на сайт)'],
          ['Жива міграція ВМ', 'Підтримується без зміни IP (`vMotion`)', 'Потребує DNS/GSLB або зміни IP при перенесенні'],
          ['Ризик гака на вході WAN', 'Високий без `/32` Host-Route Adv.', 'Відсутній (кожен сайт анонсує власну `/24`)'],
          ['Вплив BUM / Broadcast', 'Міжсайтовий при `Intersite BUM`', 'Нуль міжсайтового L2 BUM-трафіку'],
          ['Масштаб Control Plane', 'Вищий (зростає з кожною точкою)', 'Мінімальний (зростає лише на підмережу/VRF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після vMotion Web-01 (10.101.1.11) із DC-ALPHA в DC-BETA сервери DC-ALPHA втрачають звʼязок із ним на 5+ хвилин до таймауту ARP',
          causes: [
            'Гіпервізор або ВМ не надіслали **GARP** / **RARP** після переключення на `BETA-LEAF-203`, або `ALPHA-LEAF-103` утримував застарілий локальний запис EP.',
            'Без локального перевивчення + оновлення COOP на `BETA-SPINE` не було надіслано `EVPN Type-2` із вищим MAC-mobility sequence до `ALPHA-SPINE`.'
          ],
          resolution: [
            'Увімкніть `Notify Switches` на `VMware DVS` у `VCENTER-ALPHA-01` / `VCENTER-BETA-01`, щоб ESXi одразу слав RARP при vMotion.',
            'Перевірте `show system internal epm endpoint ip 10.101.1.11` на обох leaf та `show bgp l2vpn evpn 10.101.1.11` на `ALPHA-SPINE-101`.'
          ]
        },
        {
          symptom: 'Дві клоновані ВМ випадково використовують однаковий IP 10.101.1.11 в DC-ALPHA та DC-BETA, спричиняючи періодичні втрати пакетів і BGP EVPN dampening',
          causes: [
            'І `ALPHA-LEAF-103`, і `BETA-LEAF-203` безперервно шлють оновлення `COOP` для `10.101.1.11`, розкручуючи номери послідовностей `EVPN Type-2` до спрацювання **Endpoint Move Dampening / Rogue EP Control**.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn 10.101.1.11` на зростання лічильників `Seq` та аварії APIC `F2572` / `F3191` (`rogue/duplicate EP`).',
            'Вимкніть або переадресуйте дублікат ВМ на гіпервізорі та за потреби очистьте застарілі записи EPM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли кінцева точка у розтягнутому BD переміщується з DC-ALPHA в DC-BETA у Multi-Site, як DC-ALPHA дізнається нову локацію і припиняє слати на старий leaf?',
          a: 'B1-B2: DC-BETA вивчає переміщений хост локально, надсилає маршрут EVPN Type-2 із вищим номером послідовності MAC-mobility на свій Anycast O-UTEP, а DC-ALPHA очищає старий локальний запис. Деталі Senior: На `BETA-LEAF-203` GARP/RARP запускає локальне вивчення EPM і повідомлення `COOP` до `BETA-SPINE`. `BETA-SPINE` анонсує **MP-BGP EVPN Type-2** із **MAC Mobility Extended Community** (`Seq + 1`) та next-hop `10.253.2.1` (O-UTEP Site 2). `ALPHA-SPINE` оновлює `COOP` Site 1 і сигналізує `ALPHA-LEAF-103` видалити старий локальний запис, переводячи трафік на `10.253.2.1`. Уточнення: Чому `ALPHA-LEAF-101` не шле напряму на `10.1.0.23`? Внутрішні leaf TEP ніколи не експортуються між сайтами в Multi-Site; увесь юнікаст іде через Anycast O-UTEP.',
          difficulty: 'Expert'
        },
        {
          q: 'У чому різниця між EVPN Type-2 та EVPN Type-5 у Cisco ACI Multi-Site і як це впливає на масштабування Spine?',
          a: 'B1-B2: EVPN Type-2 анонсує окремі MAC/IP хостів для L2-розтягнутих Bridge Domain, тоді як EVPN Type-5 анонсує цілі IP-підмережі для L3-маршрутизації між сайтами. Деталі Senior: В EuroForge розтягування `BD-WEB-101` створює запис Type-2 на кожну активну кінцеву точку (`/32` + MAC) у BGP Spine. Нерозтягнуті BD на кшталт `BD-ERP-104-ALPHA` (`10.104.1.0/24`) та `BD-ERP-104-GAMMA` (`10.204.1.0/24`) генерують лише один префікс **EVPN Type-5** на BD у `VRF-PROD`, мінімізуючи таблиці BGP Spine і повністю виключаючи міжсайтовий L2 BUM. Уточнення: Чи можуть маршрути Type-5 переносити також префікси зовнішніх L3Out через ISN? Так, через політики NDO Inter-Site L3Out.',
          difficulty: 'Senior'
        },
        {
          q: 'Як вирішити проблему асиметричного вхідного WAN-трафіку (трамбонування), коли BD-WEB-101 розтягнуто між DC-ALPHA та DC-BETA і обидва сайти мають L3Out?',
          a: 'B1-B2: Увімкніть Host Route Advertisement на розтягнутому Bridge Domain, щоб Border Leaf кожного сайту анонсували маршрути `/32` для хостів, активних саме в цьому сайті. Деталі Senior: Без інʼєкції `/32` і `ALPHA-BL-105`, і `BETA-BL-205` анонсують `10.101.1.0/24` до `WAN-RTR-01/02`, тому вхідний потік до `10.101.1.11` може зайти через `DC-ALPHA`, перетнути ISN до `DC-BETA` і вийти назад через `BETA-BL-205`, ламаючи stateful-фаєрволи! Опція **`Advertise Host Routes`** змушує `BETA-BL-205/206` анонсувати `10.101.1.11/32` напряму в `WAN-RTR`. Уточнення: Яке застереження? Зовнішні WAN-маршрутизатори та route-map L3Out мають витримувати зростання `/32` записів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Cisco рекомендує уникати L2-розтягування між сайтами, якщо застосунок не вимагає цього жорстко?',
          a: 'B1-B2: L2-розтягування збільшує обсяг WAN BUM, наражає обидва сайти на широкомовні/ARP-збої, ускладнює вхідну маршрутизацію та роздуває таблиці EVPN хостів. Деталі Senior: Розміщення застосунків у **нерозтягнутих L3 Bridge Domain** на кожен сайт (`10.104.1.0/24` у `DC-ALPHA`, `10.204.1.0/24` у `DR-GAMMA`) ізолює L2-відмови всередині однієї фабрики, використовує легкі підсумки `EVPN Type-5`, прибирає `/32` маршрути з WAN і чисто інтегрується з DNS/GSLB. Уточнення: Коли L2-розтягування виправдане? Тимчасові хвилі міграції серверів або спадкові кластери із жорстко зашитими IP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування мобільності EVPN Type-2 та оптимізації вхідних маршрутів хостів між DC-ALPHA і DC-BETA',
        objectives: [
          'Простежити зростання MAC-mobility sequence `EVPN Type-2` при переміщенні `10.101.1.11` до `Site 2` (`10.253.2.1` O-UTEP).',
          'Порівняти масштабування `EVPN Type-2` (похостово) проти маршрутизації підмереж `EVPN Type-5` і `/32` на Border Leaf.'
        ],
        steps: [
          'Виконайте `show bgp l2vpn evpn 10.101.1.11 vrf overlay-1` та `show coop internal info ip-db` на `ALPHA-SPINE-101` (`Simulated evidence`).',
          'Порівняйте `BD-WEB-101` (розтягнутий) із `BD-ERP-104-BETA` (`EVPN Type-5` `10.204.1.0/24`).',
          'Перевірте `show bgp ipv4 unicast` на `BETA-BL-205` для підтвердження передумов інʼєкції `/32` маршрутів.'
        ]
      }
    },
    {
      title: 'Międzysiteowa mobilność punktów końcowych i rozszerzenie L2: Anycast TEP, Remote Leaf/Spine Proxy, BGP EVPN Type-2/5 oraz L2 Stretch vs L3',
      designBrief:
        'Prześledź dokładne przekazywanie pakietów i aktualizacje control plane przy migracji maszyny Web-01 (10.101.1.11) z DC-ALPHA do DC-BETA przez Multi-Site EVPN Type-2/5, Anycast O-UTEP i Remote Leaf/Spine Proxy oraz kryteria wyboru L2 vs L3.',
      overview:
        'Komunikacja między ośrodkami oraz migracja VM w **ACI Multi-Site** działają w oparciu o dwupoziomową abstrakcję overlay: wewnętrzne przełączniki leaf nigdy nie uczą się adresów TEP pojedynczych leafów zdalnego ośrodka. Gdy `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) uruchamia się lub migruje (vMotion) z `DC-ALPHA` (`Node 113`) do `DC-BETA` (`Node 213`), `BETA-LEAF-203` aktualizuje `BETA-SPINE-201/202` przez `COOP`, a `BETA-SPINE` rozgłasza trasę **BGP EVPN Type-2** przez ISN z next-hopem **Anycast Overlay Unicast TEP (`O-UTEP`, `10.253.2.1`) Site 2** i podbitym numerem sekwencji **MAC Mobility Extended Community**. `ALPHA-SPINE` importuje ten wpis Type-2 do bazy **COOP** Site 1 ze wskazaniem na `10.253.2.1` — dzięki czemu leafy `DC-ALPHA` kapsułkują ruch na `10.253.2.1`, a `BETA-SPINE` wykonuje końcowy odczyt COOP do `10.1.0.23` z przepisaniem `VNID` i `sclass`.',
      keyConcepts: [
        {
          term: 'EVPN Type-2 (mobilność MAC/IP hosta) vs Type-5 (prefiks podsieci)',
          detail: '**EVPN Type-2** rozgłasza `/32` IP + `/48` MAC hosta dla rozciągniętych BD (`BD-WEB-101`) i przenosi **numery sekwencyjne MAC Mobility RFC 7432**, dzięki czemu nowszy ośrodek wygrywa po migracji `Web-01` z `DC-ALPHA` do `DC-BETA`. **EVPN Type-5** rozgłasza całe prefiksy BD lub L3Out (`10.104.1.0/24`) dla **nierozciągniętego L3** w `VRF-PROD` (`Site 1` <-> `Site 2`) przy znacznie mniejszej skali BGP na Spine.'
        },
        {
          term: 'Abstrakcja Anycast O-UTEP oraz dwuetapowe przekazywanie Spine Proxy',
          detail: 'W `DC-ALPHA` przełącznik `ALPHA-LEAF-101` (`Node 111`) wysyła ruch do przeniesionego `Web-01` na **Anycast O-UTEP Site 2 (`10.253.2.1`)**. Pakiety przechodzą przez ISN do `BETA-SPINE-201` lub `202` (`10.253.2.1`), który odpytuje `COOP`, tłumaczy `VNID`/`sclass` i kapsułkuje do `BETA-LEAF-203` (`10.1.0.23`).'
        },
        {
          term: 'Buforowanie Remote EP vs Spine Proxy oraz ruch asymetryczny (optymalizacja Ingress/Egress)',
          detail: 'W ACI Multi-Site `ALPHA-LEAF-101` zapisuje zdalne hosty względem **O-UTEP Site 2 (`10.253.2.1`)**, a nie `10.1.0.23`, zachowując abstrakcję Spine i ECMP. Jednak rozciągnięcie `BD-WEB-101` na dwa ośrodki z L3Out wywołuje **asymetrię powrotu north-south**, jeśli nie włączy się **L3Out Host-Route Advertisement** (tras `/32` do `WAN-RTR-01/02`).'
        },
        {
          term: 'Kryteria wyboru: L2 Stretch vs nierozciągnięte L3',
          detail: 'Każdy rozciągnięty BD L2 zużywa **trasy EVPN Type-2**, **skalę COOP/TCAM**, **replikację ARP/BUM w WAN** i **komplikuje routing wejściowy**. Jeśli aplikacja nie wymusza zachowania tego samego IP między ośrodkami, EuroForge domyślnie wybiera **nierozciągnięte L3 (`EVPN Type-5`)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ pakietów między ośrodkami po migracji Web-01 z DC-ALPHA do DC-BETA',
          detail:
            'Potok Anycast O-UTEP + EVPN Type-2 + translacja na Spine:\n```\n1) Web-01 (10.101.1.11) moves to BETA-LEAF-203 (10.1.0.23) -> sends GARP/Traffic\n2) BETA-LEAF-203 --COOP--> BETA-SPINE-201 --EVPN Type-2 (Seq+1, NH: 10.253.2.1 O-UTEP)--> ALPHA-SPINE-101\n3) ALPHA-SPINE-101 updates Site 1 COOP (10.101.1.11 -> 10.253.2.1) & withdraws old local EP\n4) App-01 on ALPHA-LEAF-101 sends to 10.101.1.11:\n   [ALPHA-LEAF-101] --(Src: Site1-O-UTEP/Leaf -> Dst: 10.253.2.1 over ISN)--> [BETA-SPINE-201/202]\n   [BETA-SPINE] rewrites VNID/pcTag (vzFromEPgTranslator) --> [BETA-LEAF-203 (10.1.0.23)] --> Web-01\n```'
        },
        {
          title: 'Optymalizacja Ingress/Egress: unikanie objazdów WAN na rozciągniętych podsieciach',
          detail: 'Jeśli zarówno `DC-ALPHA`, jak i `DC-BETA` rozgłaszają `10.101.1.0/24` przez `L3OUT-WAN-BGP` do `WAN-RTR-01/02`, ruch przychodzący z WAN dla `Web-01` (`10.101.1.11` w `DC-BETA`) może trafić do `ALPHA-BL-105` i okrążać przez ISN! Włączenie **`Advertise Host Routes`** na `BD-WEB-101` powoduje, że `BETA-BL-205/206` rozgłaszają `10.101.1.11/32` do `WAN-RTR`, kierując ruch bezpośrednio do `DC-BETA`. Wcześniej zweryfikuj limity tras `/32` na routerach WAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: włącz `Limit IP Learning to Subnet` na `BD-WEB-101`, potwierdź wykrywanie przenosin (`GARP`) oraz dopuść prefiksy `/32` w route-map `L3OUT-WAN-BGP` przy optymalizacji ingress. Ryzyko operacyjne: jednoczesna praca duplikatu IP (sklonowana VM z `10.101.1.11` w `DC-ALPHA` i `DC-BETA`) wywołuje szybki **ping-pong numerów sekwencji EVPN Type-2**, uruchamiając tłumienie BGP i kwarantannę `Rogue Endpoint` w obu ośrodkach.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli `Host Route Advertisement` przepełnia `WAN-RTR-01/02` nadmiarowymi wpisami `/32`, odznacz `Advertise Host Routes` na `BD-WEB-101` w NDO i wdróż ponownie — `BETA-BL-205/206` natychmiast wycofają `/32`, utrzymując dostępność przez `/24`. Przy oscylacji mobilności wyłącz NIC duplikatu na hypervisorze i zweryfikuj stabilizację `show bgp l2vpn evpn`.'
        }
      ],
      cliTitles: [
        'Inspekcja numerów sekwencji mobilności EVPN Type-2 i prefiksów podsieci Type-5 na Spine (Simulated evidence)',
        'Weryfikacja rozgłaszania tras hosta /32 na Border Leaf dla optymalizacji wejścia WAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.101.1.11` na `ALPHA-SPINE-101` pokazuje wpis EVPN Type-2 z next-hopem `10.253.2.1` (O-UTEP Site 2) i `Seq: 1`; `show bgp l2vpn evpn 10.204.1.0/24` wyświetla trasę EVPN Type-5, a `BETA-BL-205` rozgłasza `10.101.1.11/32` do `WAN-RTR-01` przy aktywnej optymalizacji tras hostów.',
      comparisonTable: {
        title: 'Porównanie rozszerzania międzysiteowego: L2 Stretched (EVPN Type-2) vs nierozciągnięte L3 (EVPN Type-5)',
        headers: ['Wymiar projektowy', 'L2 Stretched BD (EVPN Type-2)', 'Nierozciągnięty L3 BD (EVPN Type-5)'],
        rows: [
          ['Adresacja podsieci IP', 'Identyczna `/24` między ośrodkami (`10.101.1.0/24`)', 'Osobna `/24` na ośrodek (`10.104.x` vs `10.204.x`)'],
          ['Typ trasy EVPN', 'Type-2 (`/32` IP + `/48` MAC na hosta)', 'Type-5 (pojedynczy sumaryczny prefiks `/24` na ośrodek)'],
          ['Live migracja VM', 'Wspierana bez zmiany IP (`vMotion`)', 'Wymaga DNS/GSLB lub zmiany IP przy przeniesieniu'],
          ['Ryzyko hairpinningu WAN', 'Wysokie bez `/32` Host-Route Adv.', 'Brak (każdy ośrodek rozgłasza własne `/24`)'],
          ['Ekspozycja na BUM / Broadcast', 'Międzysiteowa przy `Intersite BUM`', 'Zero międzysiteowego ruchu L2 BUM'],
          ['Skala Control Plane', 'Wyższa (rośnie z każdym hostem)', 'Minimalna (rośnie tylko per podsieć/VRF)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po vMotion Web-01 (10.101.1.11) z DC-ALPHA do DC-BETA serwery DC-ALPHA tracą z nim łączność na ponad 5 minut do wygaśnięcia ARP',
          causes: [
            'Hypervisor lub VM nie wysłały **GARP** / **RARP** po przełączeniu na `BETA-LEAF-203` albo `ALPHA-LEAF-103` utrzymywał nieaktualny lokalny wpis EP.',
            'Bez nowej lokalnej nauki i aktualizacji COOP na `BETA-SPINE` nie wysłano `EVPN Type-2` z wyższym numerem sekwencji MAC-mobility do `ALPHA-SPINE`.'
          ],
          resolution: [
            'Włącz `Notify Switches` w `VMware DVS` na `VCENTER-ALPHA-01` / `VCENTER-BETA-01`, aby ESXi od razu wysyłał RARP przy vMotion.',
            'Sprawdź `show system internal epm endpoint ip 10.101.1.11` na obu leafach oraz `show bgp l2vpn evpn 10.101.1.11` na `ALPHA-SPINE-101`.'
          ]
        },
        {
          symptom: 'Dwie sklonowane VM omyłkowo mają ten sam adres IP 10.101.1.11 w DC-ALPHA i DC-BETA, powodując przerywaną utratę pakietów i tłumienie BGP EVPN',
          causes: [
            'Zarówno `ALPHA-LEAF-103`, jak i `BETA-LEAF-203` ciągle wysyłają aktualizacje `COOP` dla `10.101.1.11`, podbijając numery sekwencyjne `EVPN Type-2` aż do wyzwolenia **Endpoint Move Dampening / Rogue EP Control**.'
          ],
          resolution: [
            'Zweryfikuj `show bgp l2vpn evpn 10.101.1.11` pod kątem rosnących liczników `Seq` i błędów APIC `F2572` / `F3191` (`rogue/duplicate EP`).',
            'Wyłącz lub zmień IP duplikatu VM na hypervisorze i w razie potrzeby wyczyść zaległe wpisy EPM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy punkt końcowy w rozciągniętym BD przenosi się z DC-ALPHA do DC-BETA w ACI Multi-Site, skąd DC-ALPHA zna nową lokalizację i przestaje wysyłać ruch na stary leaf?',
          a: 'B1-B2: DC-BETA uczy się przeniesionego hosta lokalnie, rozgłasza trasę EVPN Type-2 z wyższym numerem sekwencji MAC-mobility wskazującą na swój Anycast O-UTEP, a DC-ALPHA usuwa stary wpis lokalny. Szczegóły Senior: Na `BETA-LEAF-203` ramka GARP/RARP wyzwala lokalną naukę EPM i aktualizację `COOP` do `BETA-SPINE`. `BETA-SPINE` wysyła **MP-BGP EVPN Type-2** z **MAC Mobility Extended Community** (`Seq + 1`) i next-hopem `10.253.2.1` (O-UTEP Site 2). `ALPHA-SPINE` aktualizuje `COOP` Site 1 i zleca `ALPHA-LEAF-103` wycofanie starego wpisu, kierując ruch przez `10.253.2.1`. Dopytanie: Dlaczego `ALPHA-LEAF-101` nie wysyła prosto na `10.1.0.23`? Wewnętrzne TEP-y leafów nigdy nie są ujawniane między ośrodkami w Multi-Site; cały unicast idzie na Anycast O-UTEP.',
          difficulty: 'Expert'
        },
        {
          q: 'Jaka jest różnica między EVPN Type-2 a EVPN Type-5 w ACI Multi-Site i jak wpływa na skalę przełączników Spine?',
          a: 'B1-B2: EVPN Type-2 rozgłasza pojedyncze adresy MAC/IP hostów dla rozciągniętych w L2 Bridge Domain, natomiast EVPN Type-5 rozgłasza całe podsieci IP dla trasowania L3 między ośrodkami. Szczegóły Senior: W EuroForge rozciągnięcie `BD-WEB-101` generuje wpis Type-2 dla każdego aktywnego punktu końcowego (`/32` + MAC) w tabelach BGP Spine. Nierozciągnięte BD jak `BD-ERP-104-ALPHA` (`10.104.1.0/24`) i `BD-ERP-104-GAMMA` (`10.204.1.0/24`) tworzą wyłącznie jeden prefiks **EVPN Type-5** na BD w `VRF-PROD`, utrzymując małe tabele BGP Spine i eliminując międzysiteowy ruch L2 BUM. Dopytanie: Czy trasy Type-5 przenoszą też prefiksy z zewnętrznych L3Out przez ISN? Tak, poprzez polityki NDO Inter-Site L3Out.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak rozwiązać problem asymetrycznego routingu wejściowego WAN (hairpinningu), gdy BD-WEB-101 jest rozciągnięty między DC-ALPHA i DC-BETA oraz oba ośrodki mają L3Out?',
          a: 'B1-B2: Włącz Host Route Advertisement na rozciągniętym Bridge Domain, aby Border Leafy każdego ośrodka rozgłaszały trasy `/32` wyłącznie dla hostów aktywnych lokalnie w tym ośrodku. Szczegóły Senior: Bez wstrzykiwania `/32` zarówno `ALPHA-BL-105`, jak i `BETA-BL-205` rozgłaszają `10.101.1.0/24` do `WAN-RTR-01/02`, więc ruch WAN do `10.101.1.11` może wejść przez `DC-ALPHA`, przejść przez ISN do `DC-BETA` i wrócić przez `BETA-BL-205`, zrywając sesje na stanowych zaporach! Opcja **`Advertise Host Routes`** nakazuje `BETA-BL-205/206` rozgłaszanie `10.101.1.11/32` wprost do `WAN-RTR`. Dopytanie: Jakie jest zastrzeżenie? Zewnętrzne routery WAN i route-mapy L3Out muszą bezpiecznie przyjąć wzrost liczby tras `/32`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco zaleca unikanie rozciągania L2 między ośrodkami, chyba że aplikacja bezwzględnie tego wymaga?',
          a: 'B1-B2: Rozciąganie L2 zwiększa ruch BUM w WAN, naraża oba ośrodki na awarie ARP/broadcast, komplikuje routing wejściowy i mnoży skalę tras hostów EVPN. Szczegóły Senior: Utrzymywanie aplikacji w **nierozciągniętych L3 Bridge Domain** per ośrodek (`10.104.1.0/24` w `DC-ALPHA`, `10.204.1.0/24` w `DR-GAMMA`) zamyka usterki L2 w jednej fabryce, wykorzystuje lekkie sumaryzacje `EVPN Type-5`, eliminuje trasy `/32` w WAN i naturalnie współpracuje z DNS/GSLB. Dopytanie: Kiedy rozciąganie L2 jest uzasadnione? Tymczasowe fale migracji serwerów lub starsze klastry o na stałe zaszytych adresach IP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie mobilności EVPN Type-2 oraz optymalizacji tras hostów między DC-ALPHA i DC-BETA',
        objectives: [
          'Zaobserwować przyrost sekwencji MAC-mobility `EVPN Type-2` po przeniesieniu `10.101.1.11` do `Site 2` (`10.253.2.1` O-UTEP).',
          'Porównać skalowanie hostowe `EVPN Type-2` z trasowaniem podsieci `EVPN Type-5` oraz `/32` na Border Leafie.'
        ],
        steps: [
          'Uruchom `show bgp l2vpn evpn 10.101.1.11 vrf overlay-1` oraz `show coop internal info ip-db` na `ALPHA-SPINE-101` (`Simulated evidence`).',
          'Porównaj `BD-WEB-101` (rozciągnięty) z `BD-ERP-104-BETA` (`EVPN Type-5` `10.204.1.0/24`).',
          'Sprawdź `show bgp ipv4 unicast` na `BETA-BL-205`, aby potwierdzić warunki wstępne wstrzykiwania tras `/32`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-ms-control-management-isolation
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-control-management-isolation',
    {
      title: 'Домени відмови в Multi-Pod проти Multi-Site: радіус ураження, вплив втрати контролерів та міжсайтова ізоляція Control Plane',
      designBrief:
        'Оцініть поширення збоїв у площинах management, control, policy і data plane між архітектурами Multi-Pod і Multi-Site EuroForge — порівнявши втрату APIC, збої Spine/IPN/ISN і радіус людських помилок.',
      overview:
        'Висока доступність визначається не лише резервними лінками, а й **межами доменів відмов** у площинах **Management**, **Control**, **Policy** та **Data**. У **ACI Multi-Pod** `DC-ALPHA` (`Pod 1`) і `DC-BETA` (`Pod 2`) поділяють один кластер APIC, єдину базу `MIT`, єдиний тенант `infra` і синхронізований `COOP` через Spine EVPN: дефект прошивки APIC, випадкове видалення `TEN-PRODUCTION` або пошкодження `COOP` вражають **обидва Pod**. В **ACI Multi-Site** сайти `DC-ALPHA`, `DC-BETA` та `DR-GAMMA` мають **нуль** спільного стану кластера APIC, **нуль** спільного `IS-IS` і **нуль** спільних баз `COOP` — єдиними контрольованими точками взаємодії лишаються `eBGP EVPN` через ISN і поетапні деплої NDO.',
      keyConcepts: [
        {
          term: 'Радіус ураження Management і Policy (єдиний APIC проти незалежних APIC + NDO)',
          detail: 'У Multi-Pod видалення `CON-APP-TO-DB` чи невдале оновлення APIC миттєво зачіпають `Pod 1` і `Pod 2`. У Multi-Site оновлення або збій `APIC-ALPHA` на 100% ізольовані в межах `DC-ALPHA`. Навіть при роботі через `NDO-CLUSTER-01` зміни можна котити **канарейково** спершу на `Site 2` (`DC-BETA`) чи `Site 3` (`DR-GAMMA`), обмежуючи радіус людської помилки.'
        },
        {
          term: 'Ізоляція Control Plane: локальний IS-IS/COOP проти міжсайтового eBGP EVPN',
          detail: 'Spine Multi-Site ізолюють внутрішній `IS-IS` і каталог `COOP` на рівні сайту. Флап лінка leaf-spine або перерахунок SPF `IS-IS` у `DC-ALPHA` не перетинає ISN. На додачу ліміти **eBGP EVPN Maximum-Prefix** між `ALPHA-SPINE`/`GAMMA-SPINE` захищають інший сайт від шторму вивчення кінцевих точок.'
        },
        {
          term: 'Наслідки повної втрати кластера APIC (Multi-Pod проти Multi-Site)',
          detail: 'Якщо всі 3 APIC (`APIC-ALPHA-01/02/03`) вийдуть з ладу одночасно (headless-режим): чинні TCAM-контракти `policyelem`, `SVI` і просування data plane **продовжать роботу**, а `COOP`/`IS-IS`/`BGP` лишаться активними — **проте** зміна політик, VMM-портгрупи та виявлення нових комутаторів зупиняться. У Multi-Pod втрата APIC осліплює *обидва* ЦОД; у Multi-Site `APIC-BETA` та `APIC-GAMMA` лишаються повністю працездатними.'
        },
        {
          term: 'Простій NDO проти безперервності локального Control Plane',
          detail: 'Втрата `NDO-CLUSTER-01` (`10.250.0.50`) спричиняє **нульовий** простій data plane або локального control plane. Кожен сайт через свій APIC продовжує локальне адміністрування, а Spine безперебійно обмінюються `eBGP EVPN`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця стримування відмов по площинах (Multi-Pod проти Multi-Site)',
          detail:
            'Порівняння радіуса ураження в Management, Policy, Control і Data Plane:\n```\nFAILURE EVENT                        ACI MULTI-POD (Pod 1 + Pod 2)        ACI MULTI-SITE (Site 1 + 2 + 3)\n----------------------------------------------------------------------------------------------------------\nAPIC Software Upgrade / Bug          ALL Pods impacted simultaneously     1 Site impacted (canary upgrades)\nAccidental Tenant/VRF Delete         ALL Pods drop immediately            Scoped to NDO site deploy order\nIPN / ISN Total Link Sever           Cross-Pod drops; 1/3 APIC Read-Only  Cross-Site drops; ALL APICs Read-Write\nSingle Site Spine-Leaf IS-IS Flap    Isolated inside Pod (IPN OSPF OK)    Isolated inside Site\nNDO Cluster Total Outage             N/A                                  ZERO dataplane/APIC outage\n```'
        },
        {
          title: 'Чому виживання data plane без APIC не означає відсутності ризику',
          detail: 'Хоча комутатори продовжують просування пакетів під час відмови кластера APIC, у середовищі з **VMM (`VCENTER-ALPHA-01`)** нові ВМ не отримують динамічні портгрупи, а заміна несправного leaf через DHCP зупиняється. У Multi-Site `DC-BETA` і `DR-GAMMA` зберігають повну автономність APIC, навіть якщо `DC-ALPHA` повністю втратить контролери.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди розгортайте щонайменше **3 APIC на кожен сайт** у Multi-Site (`APIC-ALPHA-01/02/03`, `APIC-BETA-01/02/03`, `APIC-GAMMA-01/02/03`) і 3-вузловий кластер Nexus Dashboard для NDO (`NDO-CLUSTER-01`) із зовнішнім бекапом. Операційний ризик: економія у вигляді 1 APIC у `DR-GAMMA` створює єдину точку відмови управління саме під час оголошення DR.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: виконуйте всі розгортання схем NDO й оновлення APIC **по одному сайту за раз** (`DR-GAMMA` або `DC-BETA` canary -> витримка -> `DC-ALPHA`), фіксуючи знімки `configExportP` перед кожним кроком. Якщо деплой викликає аварії на канарейковому сайті, зупиніть поширення на інші сайти та відкотіть версію шаблону NDO або знімок APIC.'
        }
      ],
      cliTitles: [
        'Аудит здоровʼя кластера APIC, розподілу шардів і готовності до втрати контролерів (Simulated evidence)',
        'Перевірка знімків APIC та версій прошивки перед канарейковим оновленням або деплоєм NDO (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` підтверджує стан `fully-fit` усіх 3 локальних APIC на сайт, `show bgp l2vpn evpn summary` показує контрольовану кількість префіксів в `overlay-1`, а `moquery -c configSnapshot` підтверджує наявність свіжих точок відкату.',
      comparisonTable: {
        title: 'Матриця радіуса ураження і втрати контролерів: Multi-Pod проти Multi-Site',
        headers: ['Сценарій збою / зміни', 'Поведінка ACI Multi-Pod', 'Поведінка ACI Multi-Site'],
        rows: [
          ['Відмова 1 із 3 APIC', 'Решта 2 APIC тримають кворум (2/3)', 'Решта 2 APIC у цьому сайті тримають кворум'],
          ['Всі APIC офлайн (Headless)', 'Трафік іде; **УСІ Pod** заблоковані для змін', 'Трафік іде; заблокований **лише 1 сайт**'],
          ['Оновлення прошивки APIC', 'Оновлює контролер одразу для **ВСІХ Pod**', 'Незалежне оновлення по сайтах (canary -> prod)'],
          ['Розрив IPN / ISN', 'APIC меншості йде в **Read-Only**; міжподовий стоп', '**УСІ сайти лишаються Read-Write**; міжсайтовий стоп'],
          ['Збій кластера NDO', 'Не застосовується (без NDO)', 'Нульовий вплив на трафік і локальні APIC'],
          ['Широкомовний шторм (локальний BD)', 'Ізольовано в межах цього BD', 'Ізольовано в межах цього сайту і BD (нуль витоку в ISN)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час тестового деплою схеми в NDO оператор помічає стрибок CPU APIC у DC-ALPHA та одночасну появу аварій у DC-BETA',
          causes: [
            'Зміну схеми було розгорнуто на **усі сайти одночасно** замість поетапного канарейкового деплою, або у розтягнутому BD (`L2 Stretch=ON`, `Intersite BUM=ON`) виникла петля/шторм кінцевих точок через ISN.'
          ],
          resolution: [
            'Зупиніть подальше розгортання в `NDO-CLUSTER-01`; перевірте `show interface counters` і `show bgp l2vpn evpn` на `ALPHA-SPINE` / `BETA-SPINE`.',
            'Запровадьте **посайтовий канарейковий деплой** в NDO і налаштуйте storm-control + `EP Move Dampening` на портах доступу.'
          ]
        },
        {
          symptom: 'APIC-GAMMA-01/02/03 недоступні по OOB після збою OOB-комутатора в DR-GAMMA, і чергові вважають, що продакшн-трафік DR-GAMMA впав',
          causes: [
            'Втрата OOB-керування (`10.250.2.11..13/24`) відрізала `NDO-CLUSTER-01` та операторів, створивши хибне враження аварії data plane.',
            'В ACI комутатори (`GAMMA-LEAF-301/302`, `GAMMA-SPINE-301/302`), `COOP`, `IS-IS` і `eBGP EVPN` працюють автономно незалежно від OOB APIC.'
          ],
          resolution: [
            'Підключіться по консолі або In-Band Mgmt на `GAMMA-SPINE-301` чи `GAMMA-BL-305` та виконайте `show bgp l2vpn evpn summary vrf overlay-1` і `show endpoint`, підтвердивши живий трафік.',
            'Відновіть OOB-комутацію для `APIC-GAMMA-01..03` без перезавантаження робочих leaf/spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо всі три контролери APIC у DC-ALPHA вийдуть з ладу одночасно, чи зупиниться трафік усередині DC-ALPHA або через ISN до DR-GAMMA?',
          a: 'B1-B2: Ні — просування трафіку в DC-ALPHA та через ISN триватиме нормально, оскільки leaf і spine уже мають запрограмовані таблиці й запускають протоколи маршрутизації безпосередньо на комутаторах. Деталі Senior: В ACI `APIC-ALPHA-01/02/03` належать до **Management/Policy plane**, а `IS-IS`, `COOP`, `eBGP EVPN`, `L3Out BGP` і `zoning-rule` TCAM виконуються на комутаторах `ALPHA-LEAF` і `ALPHA-SPINE`. Міжсайтове вивчення `EVPN Type-2/5` продовжується. Зупиняються лише запис політик, створення портгруп VMM і виявлення нових вузлів. Уточнення: Що відбувається у Multi-Site з `DC-BETA` та `DR-GAMMA` під час втрати `APIC-ALPHA`? Вони лишаються на 100% read-write і не зачеплені.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ACI Multi-Site ізолює внутрішній збій IS-IS або COOP у DC-ALPHA від впливу на DC-BETA?',
          a: 'B1-B2: Кожен сайт має власний ізольований домен IS-IS і COOP, а через ISN між Spine проходить лише eBGP EVPN. Деталі Senior: У Multi-Pod `Pod 1` і `Pod 2` синхронізують єдину базу `COOP` і спільний кластер APIC. У Multi-Site оновлення стану каналів `IS-IS` і ZMQ-транзакції `COOP` не залишають меж `DC-ALPHA`. Через ISN передаються лише маршрути `EVPN Type-2/5` до `BETA-SPINE`, де BGP-таймери, фільтри та `maximum-prefix` захищають `DC-BETA` від внутрішнього шторму в `DC-ALPHA`. Уточнення: Чи спричиняє обрив оптики ISN split-brain APIC у Multi-Site? Ніколи — кожен кластер APIC локальний і зберігає повний кворум 3/3.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому необережне розгортання в NDO все одно може пошкодити кілька сайтів попри ізольовані APIC, і як цьому запобігти?',
          a: 'B1-B2: Попри окремі APIC, NDO передає розтягнуті схеми на кілька сайтів, тому деплой помилкового контракту чи видалення VRF одразу на всі сайти відтворить помилку всюди. Деталі Senior: Справжній захист потребує **дисципліни NDO**: (1) винесення `L3Out` і локальних BD у **Site-Local Templates**; (2) поетапного **канарейкового розгортання по одному сайту** (`DR-GAMMA` або `DC-BETA` -> перевірка -> `DC-ALPHA`); (3) RBAC-погоджень та знімків NDO/APIC перед деплоєм. Уточнення: Якщо NDO помилково надішле видалення розтягнутого EPG, APIC це заблокує? Ні — APIC виконає авторизований REST-запит від NDO.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Яка операційна перевага незалежних життєвих циклів оновлення APIC у ACI Multi-Site?',
          a: 'B1-B2: Кожен сайт може оновлювати свій APIC і комутатори за власним графіком, не піддаючи одночасному ризику всі дата-центри. Деталі Senior: У Multi-Pod оновлення APIC з `5.2(x)` до `6.0(x)` стосується єдиного кластера для *усіх* Pod, і всі Pod мусять тримати сумісні релізи. У Multi-Site `DR-GAMMA` (`APIC-GAMMA`) можна оновити першим, витримати два тижні й лише потім оновлювати `DC-ALPHA`, якщо NDO підтримує обидві версії APIC. Уточнення: Що обовʼязково перевірити перед поетапним оновленням APIC під NDO? Матрицю сумісності Cisco NDO / APIC.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит радіуса ураження доменів відмови між EuroForge Multi-Pod і Multi-Site',
        objectives: [
          'Простежити виживання management, policy, control та data plane при втраті APIC, NDO і розривах IPN/ISN.',
          'Перевірити готовність знімків і канарейкового розгортання між `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.'
        ],
        steps: [
          'Виконайте `acidiag avread` та `moquery -c configSnapshot` (`Simulated evidence`) для перевірки кворуму і знімків.',
          'Зіставте точний вплив відмови `NDO-CLUSTER-01` (`10.250.0.50`) проти відмови `APIC-ALPHA-01/02/03`.',
          'Задокументуйте канарейкову послідовність оновлення (`DR-GAMMA` -> `DC-BETA` -> `DC-ALPHA`) без спільного ризику контролерів.'
        ]
      }
    },
    {
      title: 'Domeny awarii w Multi-Pod vs Multi-Site: promień rażenia, skutek utraty kontrolerów i międzysiteowa izolacja Control Plane',
      designBrief:
        'Oceń propagację usterek w płaszczyznach management, control, policy oraz data plane między architekturami Multi-Pod i Multi-Site EuroForge — analizując awarię APIC, utratę Spine/IPN/ISN i promień błędów ludzkich.',
      overview:
        'Wysoka dostępność nie wynika wyłącznie z nadmiarowych łączy — definiują ją **granice domen awarii** w płaszczyznach **Management**, **Control**, **Policy** i **Data**. W **ACI Multi-Pod** `DC-ALPHA` (`Pod 1`) i `DC-BETA` (`Pod 2`) współdzielą jeden klaster APIC, jedną bazę `MIT`, jeden tenant `infra` i zsynchronizowany `COOP` przez Spine EVPN: usterka oprogramowania APIC, przypadkowe usunięcie `TEN-PRODUCTION` czy uszkodzenie `COOP` uderza w **oba Pody**. W **ACI Multi-Site** ośrodki `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` dzielą **zero** stanu klastra APIC, **zero** `IS-IS` oraz **zero** baz `COOP` — jedynymi kontrolowanymi punktami styku są sesje `eBGP EVPN` przez ISN i etapowe wdrożenia z NDO.',
      keyConcepts: [
        {
          term: 'Promień rażenia Management i Policy (pojedynczy APIC vs niezależne APIC + NDO)',
          detail: 'W Multi-Pod skasowanie `CON-APP-TO-DB` lub nieudana aktualizacja APIC dotyka `Pod 1` i `Pod 2` jednocześnie. W Multi-Site aktualizacja lub awaria `APIC-ALPHA` pozostaje w 100% odizolowana wewnątrz `DC-ALPHA`. Nawet przy pracy z `NDO-CLUSTER-01` operatorzy wdrażają zmiany **kanarkowo** najpierw do `Site 2` (`DC-BETA`) lub `Site 3` (`DR-GAMMA`), ograniczając promień błędu ludzkiego.'
        },
        {
          term: 'Izolacja Control Plane: lokalne IS-IS/COOP vs międzysiteowy eBGP EVPN',
          detail: 'Przełączniki Spine w Multi-Site izolują wewnętrzny `IS-IS` i katalog `COOP` per ośrodek. Fluktuacja łącza leaf-spine lub przeliczenie SPF `IS-IS` w `DC-ALPHA` nie przekracza ISN. Ponadto limity **eBGP EVPN Maximum-Prefix** między `ALPHA-SPINE`/`GAMMA-SPINE` chronią zdalny ośrodek przed burzą nauki hostów.'
        },
        {
          term: 'Skutek całkowitej utraty klastra APIC (Multi-Pod vs Multi-Site)',
          detail: 'Jeśli wszystkie 3 APIC (`APIC-ALPHA-01/02/03`) padną naraz (tryb headless): istniejące reguły TCAM `policyelem`, `SVI` i przekazywanie danych **działają dalej**, a `COOP`/`IS-IS`/`BGP` pracują normalnie — **jednak** zatrzymują się zmiany polityk, portgrupy VMM i wykrywanie nowych przełączników. W Multi-Pod utrata APIC oślepia *oba* centra danych; w Multi-Site `APIC-BETA` i `APIC-GAMMA` są w pełni sprawne.'
        },
        {
          term: 'Awaria NDO vs ciągłość lokalnego Control Plane',
          detail: 'Utrata `NDO-CLUSTER-01` (`10.250.0.50`) powoduje **zerową** przerwę w płaszczyźnie danych lub lokalnego sterowania. Każdy ośrodek poprzez własny APIC nadal prowadzi lokalne zarządzanie, a Spine kontynuują wymianę `eBGP EVPN`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz ograniczania awarii w podziale na płaszczyzny (Multi-Pod vs Multi-Site)',
          detail:
            'Porównanie promienia rażenia w płaszczyznach Management, Policy, Control i Data:\n```\nFAILURE EVENT                        ACI MULTI-POD (Pod 1 + Pod 2)        ACI MULTI-SITE (Site 1 + 2 + 3)\n----------------------------------------------------------------------------------------------------------\nAPIC Software Upgrade / Bug          ALL Pods impacted simultaneously     1 Site impacted (canary upgrades)\nAccidental Tenant/VRF Delete         ALL Pods drop immediately            Scoped to NDO site deploy order\nIPN / ISN Total Link Sever           Cross-Pod drops; 1/3 APIC Read-Only  Cross-Site drops; ALL APICs Read-Write\nSingle Site Spine-Leaf IS-IS Flap    Isolated inside Pod (IPN OSPF OK)    Isolated inside Site\nNDO Cluster Total Outage             N/A                                  ZERO dataplane/APIC outage\n```'
        },
        {
          title: 'Dlaczego przetrwanie płaszczyzny danych bez APIC nie oznacza braku ryzyka',
          detail: 'Choć przełączniki leaf i spine przekazują ruch podczas awarii klastra APIC, w środowisku **VMM (`VCENTER-ALPHA-01`)** nowo tworzone VM nie otrzymają dynamicznych portgrup, a wymiana uszkodzonego leafa przez DHCP utknie bez APIC. W Multi-Site `DC-BETA` i `DR-GAMMA` zachowują pełną autonomię APIC nawet przy całkowitej stracie kontrolerów w `DC-ALPHA`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze wdrażaj co najmniej **3 APIC na ośrodek** w Multi-Site (`APIC-ALPHA-01/02/03`, `APIC-BETA-01/02/03`, `APIC-GAMMA-01/02/03`) oraz 3-węzłowy klaster Nexus Dashboard dla NDO (`NDO-CLUSTER-01`) z kopią poza fabryką. Ryzyko operacyjne: oszczędzanie przez instalację 1 APIC w `DR-GAMMA` tworzy pojedynczy punkt awarii zarządzania dokładnie w momencie ogłoszenia DR.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przeprowadzaj wszystkie wdrożenia schematów NDO i aktualizacje APIC **po jednym ośrodku naraz** (`DR-GAMMA` lub `DC-BETA` canary -> obserwacja -> `DC-ALPHA`), wykonując migawki `configExportP` przed każdym etapem. Jeśli wdrożenie wywoła błędy na ośrodku kanarkowym, zatrzymaj propagację i cofnij wersję szablonu NDO lub migawkę APIC.'
        }
      ],
      cliTitles: [
        'Audyt kondycji klastra APIC, rozkładu shardów i gotowości na utratę kontrolerów (Simulated evidence)',
        'Weryfikacja migawek APIC i wersji oprogramowania przed aktualizacją kanarkową lub wdrożeniem NDO (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` potwierdza status `fully-fit` dla wszystkich 3 lokalnych APIC w ośrodku, `show bgp l2vpn evpn summary` wykazuje kontrolowaną liczbę prefiksów w `overlay-1`, a `moquery -c configSnapshot` potwierdza aktualne punkty wycofania.',
      comparisonTable: {
        title: 'Macierz promienia rażenia i utraty kontrolerów: Multi-Pod vs Multi-Site',
        headers: ['Scenariusz usterki / zmiany', 'Zachowanie ACI Multi-Pod', 'Zachowanie ACI Multi-Site'],
        rows: [
          ['Awaria 1 z 3 APIC', 'Pozostałe 2 APIC utrzymują kworum (2/3)', 'Pozostałe 2 APIC w tym ośrodku utrzymują kworum'],
          ['Wszystkie APIC offline (Headless)', 'Ruch trwa; **WSZYSTKIE Pody** zablokowane dla zmian', 'Ruch trwa; zablokowany **tylko 1 ośrodek**'],
          ['Aktualizacja firmware APIC', 'Aktualizuje kontroler dla **WSZYSTKICH Podów** naraz', 'Niezależne aktualizacje per ośrodek (canary -> prod)'],
          ['Rozdzielenie sieci IPN / ISN', 'APIC mniejszości w **Read-Only**; międzypodowy stop', '**WSZYSTKIE ośrodki Read-Write**; międzysiteowy stop'],
          ['Awaria klastra NDO', 'Nie dotyczy (brak NDO)', 'Zerowy wpływ na ruch i lokalne klastry APIC'],
          ['Burza rozgłoszeniowa (lokalny BD)', 'Odizolowana w obrębie tego BD', 'Odizolowana w tym ośrodku i BD (zero wycieku do ISN)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas testowego wdrożenia schematu w NDO operator zauważa skok CPU APIC w DC-ALPHA i jednoczesne błędy w DC-BETA',
          causes: [
            'Zmianę schematu wdrożono na **wszystkie ośrodki jednocześnie** zamiast etapowo (canary) albo w rozciągniętym BD (`L2 Stretch=ON`, `Intersite BUM=ON`) powstała pętla/burza punktów końcowych przez ISN.'
          ],
          resolution: [
            'Wstrzymaj dalsze wdrożenia w `NDO-CLUSTER-01`; sprawdź `show interface counters` oraz `show bgp l2vpn evpn` na `ALPHA-SPINE` / `BETA-SPINE`.',
            'Wprowadź **wdrożenia kanarkowe per ośrodek** w NDO i zastosuj storm-control + `EP Move Dampening` na portach dostępowych.'
          ]
        },
        {
          symptom: 'APIC-GAMMA-01/02/03 są nieosiągalne po OOB po awarii przełącznika zarządzającego w DR-GAMMA, a dyżurni zakładają awarię ruchu produkcyjnego',
          causes: [
            'Utrata sieci OOB (`10.250.2.11..13/24`) odcięła `NDO-CLUSTER-01` i operatorów, dając fałszywy obraz awarii płaszczyzny danych.',
            'W ACI przełączniki (`GAMMA-LEAF-301/302`, `GAMMA-SPINE-301/302`), `COOP`, `IS-IS` oraz `eBGP EVPN` działają autonomicznie niezależnie od OOB APIC.'
          ],
          resolution: [
            'Zaloguj się przez konsolę lub In-Band Mgmt na `GAMMA-SPINE-301` albo `GAMMA-BL-305` i sprawdź `show bgp l2vpn evpn summary vrf overlay-1` oraz `show endpoint`, potwierdzając ciągłość ruchu.',
            'Przywróć przełączanie OOB dla `APIC-GAMMA-01..03` bez restartowania zdrowych przełączników leaf/spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli wszystkie trzy kontrolery APIC w DC-ALPHA ulegną jednoczesnej awarii, czy ruch danych wewnątrz DC-ALPHA lub przez ISN do DR-GAMMA przestanie działać?',
          a: 'B1-B2: Nie — przekazywanie danych w DC-ALPHA i przez ISN trwa dalej normalnie, ponieważ leafy i spine mają już zaprogramowane tabele sprzętowe i uruchamiają protokoły routingu bezpośrednio na przełącznikach. Szczegóły Senior: W ACI `APIC-ALPHA-01/02/03` należą do **Management/Policy plane**, natomiast `IS-IS`, `COOP`, `eBGP EVPN`, `L3Out BGP` i `zoning-rule` TCAM działają natywnie na `ALPHA-LEAF` i `ALPHA-SPINE`. Międzysiteowa nauka `EVPN Type-2/5` nie ustaje. Zablokowane są jedynie zapisy polityk, nowe portgrupy VMM oraz dołączanie nowych przełączników. Dopytanie: Co w Multi-Site dzieje się z `DC-BETA` i `DR-GAMMA` przy utracie `APIC-ALPHA`? Pozostają w 100% read-write i nienaruszone.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób ACI Multi-Site izoluje wewnętrzną usterkę IS-IS lub COOP w DC-ALPHA przed wpływem na DC-BETA?',
          a: 'B1-B2: Każdy ośrodek utrzymuje własną całkowicie odseparowaną domenę IS-IS i COOP, a przez ISN między Spine przechodzi wyłącznie eBGP EVPN. Szczegóły Senior: W Multi-Pod `Pod 1` i `Pod 2` synchronizują wspólną bazę `COOP` i jeden klaster APIC. W Multi-Site aktualizacje łączy `IS-IS` oraz transakcje ZMQ `COOP` nigdy nie opuszczają `DC-ALPHA`. Przez ISN przechodzą jedynie trasy `EVPN Type-2/5` do `BETA-SPINE`, gdzie timery BGP, filtry i limity `maximum-prefix` chronią `DC-BETA` przed wewnętrzną niestabilnością w `DC-ALPHA`. Dopytanie: Czy przecięcie światłowodu ISN wywołuje split-brain APIC w Multi-Site? Nigdy — każdy klaster APIC jest lokalny i zachowuje pełne kworum 3/3.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nieostrożne wdrożenie w NDO może mimo izolowanych APIC uszkodzić wiele ośrodków naraz i jak temu zapobiec?',
          a: 'B1-B2: Choć klastry APIC są osobne, NDO rozsyła rozciągnięte schematy do wielu ośrodków — więc wdrożenie błędnego kontraktu lub skasowanie VRF na wszystkie ośrodki naraz zreplikuje błąd wszędzie. Szczegóły Senior: Rzeczywista izolacja wymaga **dyscypliny NDO**: (1) wydzielenia `L3Out` i lokalnych BD do **szablonów Site-Local**; (2) wdrożeń **kanarkowych po jednym ośrodku** (`DR-GAMMA` lub `DC-BETA` -> walidacja -> `DC-ALPHA`); (3) zatwierdzeń RBAC i migawek NDO/APIC przed wdrożeniem. Dopytanie: Jeśli NDO wyśle usunięcie rozciągniętego EPG, czy APIC je zablokuje? Nie — APIC wykona autoryzowane żądanie REST od NDO.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Jaka jest korzyść operacyjna z niezależnych cykli aktualizacji APIC w ACI Multi-Site?',
          a: 'B1-B2: Każdy ośrodek może aktualizować swój APIC i przełączniki według własnego harmonogramu bez jednoczesnego ryzyka awarii we wszystkich centrach danych. Szczegóły Senior: W Multi-Pod aktualizacja APIC z `5.2(x)` do `6.0(x)` obejmuje jeden klaster zarządzający *wszystkimi* Podami i wymaga zgodności wersji w całej fabryce. W Multi-Site można zaktualizować `DR-GAMMA` (`APIC-GAMMA`) jako pierwszy, przetestować przez dwa tygodnie i dopiero potem zaktualizować `DC-ALPHA`, o ile NDO wspiera obie wersje APIC. Dopytanie: Co należy sprawdzić przed etapową aktualizacją APIC pod NDO? Matrycę kompatybilności Cisco NDO / APIC.',
          difficulty: 'Intermediate'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt promienia rażenia domen awarii między EuroForge Multi-Pod i Multi-Site',
        objectives: [
          'Prześledzić ciągłość pracy płaszczyzn management, policy, control i data przy utracie APIC, NDO oraz rozłączeniu IPN/ISN.',
          'Zweryfikować gotowość migawek i aktualizacji kanarkowych między `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.'
        ],
        steps: [
          'Wykonaj `acidiag avread` oraz `moquery -c configSnapshot` (`Simulated evidence`), potwierdzając kworum i kopie zapasowe.',
          'Porównaj dokładny skutek awarii `NDO-CLUSTER-01` (`10.250.0.50`) z awarią `APIC-ALPHA-01/02/03`.',
          'Udokumentuj kanarkową sekwencję aktualizacji (`DR-GAMMA` -> `DC-BETA` -> `DC-ALPHA`) bez jednoczesnego ryzyka kontrolerów.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-ms-disaster-recovery-failover-sequencing
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-disaster-recovery-failover-sequencing',
    {
      title: 'Послідовність аварійного переключення DR (DC-ALPHA -> DR-GAMMA): просування маршрутів L3Out, відкликання застарілих EP і немережеві залежності',
      designBrief:
        'Оркеструйте детерміноване переключення DR для ERP TEN-PRODUCTION EuroForge з DC-ALPHA (Site 1) на DR-GAMMA (Site 3): просування маршрутів L3Out, відкликання застарілих EP, відновлення сховищ/VMware SRM та DNS/GSLB.',
      overview:
        'Мережеве переключення — лише одна ланка в ланцюгу корпоративного Disaster Recovery. Коли `DC-ALPHA` (`Site 1`) відмовляє або виконує плановий тест DR у `DR-GAMMA` (`Site 3`), простий запуск ВМ у `DR-GAMMA` без скоординованої **послідовності failover** створює чорні діри, split-brain запису та асиметричну маршрутизацію WAN. Старший архітектор EuroForge задає строгу черговість: (1) **Перевірка готовності реплікації** (RPO сховищ, локальні `AD`/`DNS` `10.90.0.53/88`, синхронність схем `NDO`); (2) **Глушіння / Fencing джерела** (виключення подвійного запису і застарілих `EVPN Type-2`); (3) **Просування LUN сховищ і запуск ВМ (`DR-GAMMA`)**; (4) **Просування маршрутів L3Out** (`GAMMA-BL-305/306` прибирають BGP AS-Path Prepend); (5) **Перемикання DNS/GSLB та станів зовнішніх фаєрволів**.',
      keyConcepts: [
        {
          term: 'Просування маршрутів L3Out та запобігання асиметричному поверненню',
          detail: 'У штатному режимі `ALPHA-BL-105/106` анонсують `10.101.1.0/24` до `WAN-RTR-01/02` з кращим **AS-Path (`65100`)**, а `GAMMA-BL-305/306` тримають резервний анонс із **AS-Path Prepend (`65100 65100 65100`)**. Під час DR `ALPHA-BL` відкликає маршрути (або graceful shutdown), а `GAMMA-BL` знімає препенд (або інʼєктує `/32` для розтягнутих BD), переводячи вхідний WAN у `DR-GAMMA`.'
        },
        {
          term: 'Послідовність відкликання застарілих EP та EVPN Type-2',
          detail: 'Під час жорсткого збою `DC-ALPHA` запуск `10.101.1.11` у `DR-GAMMA` генерує вищий номер послідовності `EVPN Type-2` через GARP. Проте на **планових навчаннях DR**, коли `DC-ALPHA` ще працює, ВМ у `DC-ALPHA` **обовʼязково гасяться/ізолюються до** запуску копій у `DR-GAMMA`, щоб не спровокувати гонку `EVPN Type-2` і блокування `Rogue EP`.'
        },
        {
          term: 'Критичні немережеві залежності DR (DNS, AD, Сховища, Фаєрволи, Сертифікати)',
          detail: 'Навіть коли `VRF-PROD` і `L3OUT-WAN-BGP-GAMMA` сходяться за `<3 секунди`, відновлення ERP впаде, якщо: (a) у `DR-GAMMA` немає локальної репліки `EPG-SHARED-DNS-AD` (`10.90.0.53/88`); (b) LUN сховищ не переведено у Read-Write до старту ESXi; (c) `FW-GAMMA-HA` бракує синхронізованих правил NAT/політик; (d) високі **TTL DNS/GSLB** тримають клієнтів на `DC-ALPHA`.'
        },
        {
          term: 'DR із розтягнутими IP проти нерозтягнутих підмереж (Re-IP)',
          detail: 'Якщо `BD-ERP-104` використовує **нерозтягнутий L3** (`10.104.1.0/24` у `DC-ALPHA`, `10.204.1.0/24` у `DR-GAMMA`), переключення DR оновлює **GSLB/DNS** (`erp.euroforge.internal` -> `10.204.1.x`) без ризику застарілих MAC/ARP чи вибуху `/32` BGP-таблиць.'
        }
      ],
      architectureDetails: [
        {
          title: 'Детермінована 6-етапна послідовність переключення DR (DC-ALPHA -> DR-GAMMA)',
          detail:
            'Наскрізний ланцюг залежностей під час планового або аварійного DR:\n```\n[Stage 1: Verify]     AD/DNS replicas up in DR-GAMMA (10.90.0.53/88) + NDO Schema In-Sync + Storage RPO\n       |\n[Stage 2: Fence]      Quiesce/Shutdown DC-ALPHA ERP VMs (prevent dual-active DB & EVPN Type-2 ping-pong)\n       |\n[Stage 3: Storage]    Break replication & promote DR-GAMMA LUNs Read-Write -> SRM mounts ESXi VMs\n       |\n[Stage 4: ACI EP]     DR-GAMMA VMs boot -> GARP -> GAMMA-LEAF-301 learns EPs -> EVPN Type-2/5 updates\n       |\n[Stage 5: L3Out]      GAMMA-BL-305/306 drop AS-Path Prepend (or BGP graceful-shut on ALPHA-BL)\n       |\n[Stage 6: Edge/DNS]   GSLB/DNS updates + FW-GAMMA-HA validates TCP/443 & TCP/8443/5432 flows\n```'
        },
        {
          title: 'Чому просування L3Out має узгоджуватися зі станом фаєрвола та NAT',
          detail: 'У EuroForge `FW-ALPHA-HA` стоїть на периметрі north-south (`10.10.250.10`). Якщо `GAMMA-BL-305/306` почнуть вигравати вхідний маршрут `10.101.1.0/24` від `WAN-RTR-01/02`, коли на `FW-GAMMA-HA` бракує правил NAT/`CON-WAN-TO-WEB` або при активному асиметричному виході через `FW-ALPHA-HA`, stateful-фаєрвол мовчки скине SYN-ACK пакети.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: заздалегідь підніміть у `DR-GAMMA` репліку `TEN-SHARED` (`DNS/AD`), `L3OUT-WAN-BGP-GAMMA` (`AS 65103`), політики `FW-GAMMA-HA` і сценарії SRM/Ansible, перевіряючи їх щокварталу в ізольованому тестовому VRF. Операційний ризик: просування префіксів `DR-GAMMA` *до* старту ВМ або при збереженні сильніших маршрутів із `DC-ALPHA` створює чорні діри або розщеплює сесії бази даних.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: ніколи не повертайте продакшн назад одразу після непланової аварії, поки не завершиться зворотна реплікація сховищ. Для скасування планового тесту DR: (1) поверніть AS-Path Prepend (`65103 65103 65103`) на `GAMMA-BL-305/306`; (2) коректно вимкніть тестові ВМ у `DR-GAMMA`; (3) відновіть пріоритет BGP і GSLB на `DC-ALPHA`; (4) перевірте `show bgp ipv4 unicast` на `WAN-RTR-01/02`.'
        }
      ],
      cliTitles: [
        'Перевірка BGP AS-Path Prepend проти просування L3Out на GAMMA-BL-305 і WAN-RTR-01 (Simulated evidence)',
        'Підтвердження очищення застарілих EP DC-ALPHA та вивчення EP DR-GAMMA у VRF-PROD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Після послідовного DR failover `WAN-RTR-01` обирає `DR-GAMMA` (`GAMMA-BL-305/306`) найкращим шляхом для `10.101.1.0/24`, `GAMMA-LEAF-301` показує локальні записи EPM для `10.101.1.11` і `10.103.1.31`, а `show zoning-rule` підтверджує активні правила TCAM `TCP/8443` і `TCP/5432` у `DR-GAMMA`.',
      comparisonTable: {
        title: 'Моделі DR-переключення в EuroForge ACI Multi-Site (Stretched-IP проти Non-Stretched Re-IP)',
        headers: ['Вимір DR', 'Stretched-IP Failover (`BD-WEB-101`)', 'Non-Stretched Re-IP Failover (`10.104` -> `10.204`)'],
        rows: [
          ['Зміна IP-адрес', 'Не потрібна (зберігає `10.101.1.x`)', 'Потрібна через SRM / DHCP / Ansible (`10.204.1.x`)'],
          ['Метод перемикання L3Out', 'Просування BGP + `/32` host-routes', 'Окрема `/24` на сайт завжди активна + GSLB'],
          ['Ризик Dual-Active', 'Високий (пінг-понг EVPN Type-2 без ізоляції)', 'Низький (різні підмережі; fencing БД усе одно потрібен)'],
          ['Залежність від DNS / GSLB', 'Опційна при чистому зсуві L3Out', 'Обовʼязкова (низький TTL DNS і health-check GSLB)'],
          ['Правила Firewall / NAT', 'Ідентичні внутрішні IP, інший периметр', 'Вимагає заздалегідь підготовлених правил для `10.204.1.x`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час тесту DR у DR-GAMMA віртуальні машини запускаються на GAMMA-LEAF-301 і пінгують шлюз 10.101.1.1, але зовнішні філії не можуть підключитися',
          causes: [
            '`DC-ALPHA` (`ALPHA-BL-105/106`) лишався активним і продовжував анонсувати `10.101.1.0/24` із коротшим AS-Path, ніж `GAMMA-BL-305/306` (`65103 65103 65103` усе ще увімкнено).',
            'Або `GAMMA-BL-305` зняв препенд, але `FW-GAMMA-HA` / `EXTEPG-CORP-WAN` бракує контракту `CON-WAN-TO-WEB` чи експортного route-map `L3Out`.'
          ],
          resolution: [
            'Перевірте `show bgp ipv4 unicast 10.101.1.0/24` на `WAN-RTR-01`, щоб побачити обраний Border Leaf.',
            'Зніміть DR AS-Path Prepend на `GAMMA-BL-305/306` (або ввімкніть BGP graceful-shutdown на `ALPHA-BL`) та перевірте `show zoning-rule` для `CON-WAN-TO-WEB`.'
          ]
        },
        {
          symptom: 'Рівень застосунків ERP успішно запускається в DR-GAMMA, але в журналах фіксуються таймаути Kerberos / Active Directory',
          causes: [
            'Сценарій DR перемкнув мережу і сховища для `TEN-PRODUCTION` (`VRF-PROD`), але **`TEN-SHARED` (`EPG-SHARED-DNS-AD`, `10.90.0.53/88`)** не мав живого локального контролера домену/DNS у `DR-GAMMA` або контракт `CON-SHARED-DNS-AD` (`global`) не був розгорнутий на `Site 3`.'
          ],
          resolution: [
            'Переконайтеся, що локальний AD DC / DNS працює безпосередньо в `DR-GAMMA` (не покладайтеся на аутентифікацію через ISN, коли `DC-ALPHA` недоступний!).',
            'Перевірте розгортання `CON-SHARED-DNS-AD` (`scope: global`) та витоку маршрутів `VRF-SHARED` <-> `VRF-PROD` (`fvSubnet` `shared`) на `Site 3` в `NDO-CLUSTER-01`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому під час планового тесту DR ВМ у DC-ALPHA всередині розтягнутого BD мають бути зупинені або ізольовані до запуску копій у DR-GAMMA?',
          a: 'B1-B2: Одночасна робота ідентичних IP та MAC у двох сайтах ACI спричиняє осциляцію маршрутів EVPN Type-2 і блокування rogue-endpoint у обох дата-центрах. Деталі Senior: Якщо `Web-01` (`10.101.1.11`) живий у `DC-ALPHA`, а DR-копія стартує в `DR-GAMMA`, обидва leaf оновлюють локальний EPM і генерують конкурентні `EVPN Type-2` зі зростаючим номером послідовності, а сховище ризикує отримати розщеплений запис БД. Правильна послідовність гасить `DC-ALPHA` до просування LUN і старту ВМ `DR-GAMMA`. Уточнення: Що при неплановій загибелі `DC-ALPHA`? Тоді `DC-ALPHA` мовчить, і `DR-GAMMA` перехоплює трафік без конкуренції.',
          difficulty: 'Senior'
        },
        {
          q: 'Які немережеві залежності найчастіше зривають зовні «зелений» failover ACI DR?',
          a: 'B1-B2: Active Directory, DNS, просування реплікації сховищ, стани/NAT фаєрволів та кешування GSLB регулярно зупиняють сервіси, навіть коли маршрутизація ACI сходиться за секунди. Деталі Senior: Якщо `EPG-APP` стартує в `DR-GAMMA`, а `EPG-SHARED-DNS-AD` (`10.90.0.53/88`) жив тільки в `DC-ALPHA`, автентифікація одразу падає. Так само `VMware SRM` потребує переведення LUN у Read-Write, `FW-GAMMA-HA` — дзеркальних правил NAT, а високі TTL DNS/GSLB (`>300s`) утримують клієнтів на мертвому `DC-ALPHA`. Уточнення: Як це завчасно перевіряти? Проводити регулярні ізольовані тести DR-бульбашки.',
          difficulty: 'Senior'
        },
        {
          q: 'Як правильно налаштувати анонсування BGP на L3Out ALPHA-BL-105/106 і GAMMA-BL-305/306 для детермінованого перемикання DR?',
          a: 'B1-B2: У штатному режимі анонсуйте основні маршрути нормально з DC-ALPHA, а з DR-GAMMA — із AS-Path Prepend або нижчим пріоритетом, і знімайте препенд під час DR. Деталі Senior: Використання `AS-Path Prepend` (`65103 65103 65103`) або `MED`/`Community` для `WAN-RTR-01/02` тримає BGP-сесії `DR-GAMMA` у стані `Established` 24/7, спрямовуючи вхідний WAN на `DC-ALPHA`. Під час DR автоматизований сценарій знімає препенд на `GAMMA-BL-305/306` і робить `graceful-shutdown` на `ALPHA-BL`. Уточнення: Навіщо тримати піринг `GAMMA-BL` піднятим постійно, а не в `shut` до DR? Щоб не виявити прострочений пароль BGP чи зламаний ASN уже під час реальної катастрофи.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Порівняйте Stretched-IP DR та Re-IP DR (нерозтягнуті BD) для підприємства на кшталт EuroForge.',
          a: 'B1-B2: Stretched-IP DR позбавляє від зміни IP серверів при аварії, тоді як Non-Stretched Re-IP DR дає чистішу ізоляцію відмов, нуль навантаження L2 на WAN і простішу маршрутизацію. Деталі Senior: При Stretched-IP (`BD-WEB-101`) збережені старі IP вимагають складного анонсування `/32` host-route і несуть ризик dual-active `EVPN Type-2`. При нерозтягнутому L3 (`10.104.x` проти `10.204.x`) `DR-GAMMA` постійно анонсує чисту `/24`, керування ведеться через `GSLB`/DNS, і міжсайтового L2-звʼязку взагалі не існує. Уточнення: Що варто обирати для нових систем? Нерозтягнутий L3 разом із GSLB та автоматизацією.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання та валідація 6-етапного DR-сценарію EuroForge (DC-ALPHA -> DR-GAMMA)',
        objectives: [
          'Узгодити fencing ВМ, просування сховищ, вивчення EP в ACI та перемикання L3Out `GAMMA-BL-305/306` без dual-active split-brain.',
          'Перевірити немережеві залежності (`TEN-SHARED` DNS/AD, `FW-GAMMA-HA`, TTL GSLB) перед оголошенням готовності DR.'
        ],
        steps: [
          'Перевірте в `NDO-CLUSTER-01`, що `TEN-PRODUCTION` і `TEN-SHARED` чисто розгорнуті на `Site 3` (`DR-GAMMA`).',
          'Перегляньте `show bgp ipv4 unicast` на `GAMMA-BL-305` та `WAN-RTR-01` (`Simulated evidence`), підтвердивши зсув найкращого шляху.',
          'Підтвердьте через `show system internal epm endpoint` і `show zoning-rule` на `GAMMA-LEAF-301` повну готовність ERP-стека.'
        ]
      }
    },
    {
      title: 'Sekwencjonowanie przełączenia Disaster Recovery (DC-ALPHA -> DR-GAMMA): promocja tras L3Out, wycofanie zaległych EP i zależności pozasieciowe',
      designBrief:
        'Orkiestruj deterministyczne przełączenie DR obciążeń EuroForge TEN-PRODUCTION z DC-ALPHA (Site 1) do DR-GAMMA (Site 3): promocję tras L3Out, wycofanie nieaktualnych EP, pamięć masową/VMware SRM oraz DNS/GSLB.',
      overview:
        'Przełączenie sieciowe jest tylko jednym ogniwem łańcucha odtwarzania po awarii (DR). Gdy `DC-ALPHA` (`Site 1`) ulega awarii lub przeprowadza planowany test DR do `DR-GAMMA` (`Site 3`), samo uruchomienie maszyn VM w `DR-GAMMA` bez skoordynowanej **sekwencji failover** prowadzi do czarnych dziur, split-brain zapisu baz i asymetrii WAN. Doświadczony architekt EuroForge układa kroki kolejno: (1) **Weryfikacja replikacji** (RPO pamięci masowej, lokalne `AD`/`DNS` `10.90.0.53/88`, zgodność schematów `NDO`); (2) **Wyciszenie / Fencing źródła** (blokada podwójnego zapisu i wycofanie starych `EVPN Type-2`); (3) **Promocja LUN i rozruch VM (`DR-GAMMA`)**; (4) **Promocja tras L3Out** (`GAMMA-BL-305/306` zdejmują BGP AS-Path Prepend); (5) **Przełączenie DNS/GSLB i stanów zapór brzegowych**.',
      keyConcepts: [
        {
          term: 'Promocja tras L3Out i zapobieganie asymetrii powrotu',
          detail: 'W normalnej pracy `ALPHA-BL-105/106` rozgłaszają `10.101.1.0/24` do `WAN-RTR-01/02` z krótszą ścieżką **AS-Path (`65100`)**, a `GAMMA-BL-305/306` utrzymują trasę zapasową z **AS-Path Prepend (`65100 65100 65100`)**. Podczas DR `ALPHA-BL` wycofuje prefiksy (graceful shutdown), a `GAMMA-BL` zdejmuje prepend (lub wstrzykuje `/32` dla rozciągniętych BD), kierując ruch przychodzący WAN do `DR-GAMMA`.'
        },
        {
          term: 'Sekwencjonowanie wycofania nieaktualnych EP i EVPN Type-2',
          detail: 'Po nagłym zaniku `DC-ALPHA` rozruch `10.101.1.11` w `DR-GAMMA` generuje wyższy numer sekwencji `EVPN Type-2` przez GARP. Jednak podczas **planowanych testów DR**, gdy `DC-ALPHA` nadal działa, VM w `DC-ALPHA` **muszą zostać wyłączone/odizolowane przed** startem kopii w `DR-GAMMA`, by uniknąć wyścigu `EVPN Type-2` i tłumienia `Rogue EP`.'
        },
        {
          term: 'Krytyczne pozasieciowe zależności DR (DNS, AD, Storage, Zapory, Certyfikaty)',
          detail: 'Nawet gdy `VRF-PROD` i `L3OUT-WAN-BGP-GAMMA` zbiegają w `<3 sekundy`, odtworzenie ERP zawiedzie, jeśli: (a) w `DR-GAMMA` brak lokalnej repliki `EPG-SHARED-DNS-AD` (`10.90.0.53/88`); (b) dyski LUN nie zostały przełączone w tryb Read-Write przed startem ESXi; (c) `FW-GAMMA-HA` brakuje lustrzanych reguł NAT; (d) wysokie **TTL DNS/GSLB** utrzymują klientów na `DC-ALPHA`.'
        },
        {
          term: 'DR z zachowaniem IP (Stretched) vs Re-IP (nierozciągnięte podsieci)',
          detail: 'Gdy `BD-ERP-104` używa **nierozciągniętego L3** (`10.104.1.0/24` w `DC-ALPHA`, `10.204.1.0/24` w `DR-GAMMA`), przełączenie DR aktualizuje **GSLB/DNS** (`erp.euroforge.internal` -> `10.204.1.x`) bez ryzyka zaległych wpisów MAC/ARP czy rozrostu tras `/32` w BGP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Deterministyczna 6-etapowa sekwencja przełączenia DR (DC-ALPHA -> DR-GAMMA)',
          detail:
            'Łańcuch zależności podczas planowanego lub awaryjnego DR:\n```\n[Stage 1: Verify]     AD/DNS replicas up in DR-GAMMA (10.90.0.53/88) + NDO Schema In-Sync + Storage RPO\n       |\n[Stage 2: Fence]      Quiesce/Shutdown DC-ALPHA ERP VMs (prevent dual-active DB & EVPN Type-2 ping-pong)\n       |\n[Stage 3: Storage]    Break replication & promote DR-GAMMA LUNs Read-Write -> SRM mounts ESXi VMs\n       |\n[Stage 4: ACI EP]     DR-GAMMA VMs boot -> GARP -> GAMMA-LEAF-301 learns EPs -> EVPN Type-2/5 updates\n       |\n[Stage 5: L3Out]      GAMMA-BL-305/306 drop AS-Path Prepend (or BGP graceful-shut on ALPHA-BL)\n       |\n[Stage 6: Edge/DNS]   GSLB/DNS updates + FW-GAMMA-HA validates TCP/443 & TCP/8443/5432 flows\n```'
        },
        {
          title: 'Dlaczego promocja L3Out musi być zsynchronizowana ze stanem zapory i NAT',
          detail: 'W EuroForge `FW-ALPHA-HA` stoi na brzegu north-south (`10.10.250.10`). Jeśli `GAMMA-BL-305/306` przejmą ruch przychodzący `10.101.1.0/24` z `WAN-RTR-01/02`, podczas gdy na `FW-GAMMA-HA` brakuje reguł NAT/`CON-WAN-TO-WEB` lub ruch powrotny wychodzi asymetrycznie przez `FW-ALPHA-HA`, stanowa zapora po cichu odrzuci pakiety SYN-ACK.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawczasu przygotuj w `DR-GAMMA` lokalną replikę `TEN-SHARED` (`DNS/AD`), `L3OUT-WAN-BGP-GAMMA` (`AS 65103`), polityki `FW-GAMMA-HA` oraz skrypty SRM/Ansible i testuj je kwartalnie w odizolowanym VRF testowym. Ryzyko operacyjne: promocja prefiksów `DR-GAMMA` *przed* rozruchem VM lub przy aktywnych wyższych priorytetach w `DC-ALPHA` tworzy czarne dziury lub rozszczepia sesje bazy danych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nigdy nie wracaj produkcyjnie do pierwotnego ośrodka bezpośrednio po nieplanowanej awarii bez zakończenia odwrotnej replikacji pamięci masowej. Przy przerwaniu planowanego testu DR: (1) przywróć AS-Path Prepend (`65103 65103 65103`) na `GAMMA-BL-305/306`; (2) wyłącz testowe VM w `DR-GAMMA`; (3) przywróć preferencje BGP i wpisy GSLB na `DC-ALPHA`; (4) sprawdź `show bgp ipv4 unicast` na `WAN-RTR-01/02`.'
        }
      ],
      cliTitles: [
        'Weryfikacja BGP AS-Path Prepend vs promocji L3Out na GAMMA-BL-305 i WAN-RTR-01 (Simulated evidence)',
        'Potwierdzenie usunięcia starych EP DC-ALPHA i nauki EP DR-GAMMA w VRF-PROD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Po sekwencji DR failover `WAN-RTR-01` wybiera `DR-GAMMA` (`GAMMA-BL-305/306`) jako najlepszą ścieżkę dla `10.101.1.0/24`, `GAMMA-LEAF-301` wykazuje lokalne wpisy EPM dla `10.101.1.11` i `10.103.1.31`, a `show zoning-rule` potwierdza aktywne reguły TCAM `TCP/8443` oraz `TCP/5432` w `DR-GAMMA`.',
      comparisonTable: {
        title: 'Modele przełączenia DR w EuroForge ACI Multi-Site (Stretched-IP vs Non-Stretched Re-IP)',
        headers: ['Wymiar DR', 'Stretched-IP Failover (`BD-WEB-101`)', 'Non-Stretched Re-IP Failover (`10.104` -> `10.204`)'],
        rows: [
          ['Re-adresacja IP', 'Brak (zachowuje `10.101.1.x`)', 'Wymagana przez SRM / DHCP / Ansible (`10.204.1.x`)'],
          ['Metoda przełączenia L3Out', 'Promocja BGP + trasy hosta `/32`', 'Osobne `/24` na ośrodek zawsze aktywne + GSLB'],
          ['Ryzyko Dual-Active', 'Wysokie (ping-pong EVPN Type-2 bez izolacji)', 'Niskie (odrębne podsieci; fencing DB nadal konieczny)'],
          ['Zależność od DNS / GSLB', 'Opcjonalna przy czystym przełączeniu L3Out', 'Obowiązkowa (niski TTL DNS i sondy GSLB)'],
          ['Reguły Firewall / NAT', 'Identyczne IP wewnętrzne, inny brzeg WAN', 'Wymaga gotowych reguł dla `10.204.1.x`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas testu DR w DR-GAMMA maszyny wirtualne startują na GAMMA-LEAF-301 i pingują bramę 10.101.1.1, lecz zdalne oddziały mają timeout',
          causes: [
            '`DC-ALPHA` (`ALPHA-BL-105/106`) pozostał włączony i nadal rozgłaszał `10.101.1.0/24` z krótszym AS-Path niż `GAMMA-BL-305/306` (`65103 65103 65103` nadal aktywny).',
            'Lub `GAMMA-BL-305` zdjął prepend, lecz `FW-GAMMA-HA` / `EXTEPG-CORP-WAN` nie posiada kontraktu `CON-WAN-TO-WEB` albo eksportowej route-mapy `L3Out`.'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast 10.101.1.0/24` na `WAN-RTR-01`, aby ustalić preferowany Border Leaf.',
            'Usuń DR AS-Path Prepend na `GAMMA-BL-305/306` (lub włącz BGP graceful-shutdown na `ALPHA-BL`) i zweryfikuj `show zoning-rule` dla `CON-WAN-TO-WEB`.'
          ]
        },
        {
          symptom: 'Warstwa aplikacji ERP uruchamia się poprawnie w DR-GAMMA, lecz logi zgłaszają timeouty uwierzytelniania Kerberos / Active Directory',
          causes: [
            'Runbook DR objął sieć i pamięć masową dla `TEN-PRODUCTION` (`VRF-PROD`), ale **`TEN-SHARED` (`EPG-SHARED-DNS-AD`, `10.90.0.53/88`)** nie miał działającej lokalnej repliki kontrolera domeny/DNS w `DR-GAMMA` lub kontrakt `CON-SHARED-DNS-AD` (`global`) nie został wdrożony na `Site 3`.'
          ],
          resolution: [
            'Upewnij się, że lokalny kontroler AD / DNS działa bezpośrednio w `DR-GAMMA` (nie polegaj na logowaniu przez ISN, gdy `DC-ALPHA` nie działa!).',
            'Sprawdź wdrożenie `CON-SHARED-DNS-AD` (`scope: global`) i wyciek tras `VRF-SHARED` <-> `VRF-PROD` (`fvSubnet` `shared`) dla `Site 3` w `NDO-CLUSTER-01`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego maszyny VM w DC-ALPHA należące do rozciągniętego BD muszą zostać wyłączone lub odizolowane przed rozruchem kopii w DR-GAMMA podczas planowanego testu DR?',
          a: 'B1-B2: Jednoczesna praca identycznych IP i MAC w dwóch ośrodkach ACI wywołuje oscylację tras EVPN Type-2 i blokadę rogue-endpoint w obu centrach danych. Szczegóły Senior: Jeśli `Web-01` (`10.101.1.11`) nadal działa w `DC-ALPHA`, gdy kopia DR startuje w `DR-GAMMA`, oba leafy aktualizują EPM i ślą konkurujące aktualizacje `EVPN Type-2` z rosnącym numerem sekwencji, a baza danych ryzykuje split-brain zapisu. Prawidłowa kolejność wygasza `DC-ALPHA` przed promocją LUN i startem VM w `DR-GAMMA`. Dopytanie: A przy nagłej całkowitej utracie `DC-ALPHA`? Wtedy `DC-ALPHA` milczy i `DR-GAMMA` przejmuje ruch bez konfliktu.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie zależności pozasieciowe najczęściej psują pozornie „zielone” przełączenie ACI DR?',
          a: 'B1-B2: Active Directory, DNS, promocja replikacji dyskowych, stany/NAT zapór sieciowych oraz buforowanie GSLB regularnie zatrzymują aplikacje mimo sekundowej konwergencji routingu ACI. Szczegóły Senior: Jeśli `EPG-APP` startuje w `DR-GAMMA`, a `EPG-SHARED-DNS-AD` (`10.90.0.53/88`) istniał tylko w `DC-ALPHA`, logowanie od razu zawodzi. Analogicznie `VMware SRM` wymaga promocji LUN do Read-Write, `FW-GAMMA-HA` potrzebuje lustrzanych reguł NAT, a wysokie TTL DNS/GSLB (`>300s`) kierują użytkowników do martwego `DC-ALPHA`. Dopytanie: Jak weryfikować te elementy przed awarią? Cyklicznie wykonywać izolowane testy DR w wydzielonym VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak skonfigurować rozgłaszanie BGP L3Out na ALPHA-BL-105/106 i GAMMA-BL-305/306 dla deterministycznego przełączania DR?',
          a: 'B1-B2: W trybie normalnym rozgłaszaj trasy standardowo z DC-ALPHA, a z DR-GAMMA z AS-Path Prepend lub niższym priorytetem, po czym usuń prepend podczas DR. Szczegóły Senior: Stosowanie `AS-Path Prepend` (`65103 65103 65103`) lub `MED`/`Community` mapowanych na `Local-Pref` w `WAN-RTR-01/02` utrzymuje sesje BGP `DR-GAMMA` w stanie `Established` 24/7 przy zachowaniu ruchu WAN w `DC-ALPHA`. Podczas DR automatyzacja zdejmuje prepend na `GAMMA-BL-305/306` i włącza `graceful-shutdown` na `ALPHA-BL`. Dopytanie: Dlaczego utrzymywać sesję `GAMMA-BL` aktywną stale zamiast w `shut` do czasu DR? Aby nie odkryć wygasłego hasła BGP czy błędnego ASN dopiero w chwili katastrofy.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Porównaj model Stretched-IP DR i Re-IP DR (nierozciągnięte BD) dla przedsiębiorstwa takiego jak EuroForge.',
          a: 'B1-B2: Stretched-IP DR unika zmiany adresów IP serwerów podczas awarii, podczas gdy Non-Stretched Re-IP DR zapewnia czystszą izolację awarii, zero narzutu L2 w WAN i prostszy routing. Szczegóły Senior: W Stretched-IP (`BD-WEB-101`) zachowanie starych IP wymaga złożonego rozgłaszania tras `/32` i niesie ryzyko dual-active `EVPN Type-2`. W nierozciągniętym L3 (`10.104.x` vs `10.204.x`) `DR-GAMMA` stale rozgłasza czystą podsieć `/24`, ruchem steruje `GSLB`/DNS, a międzyośrodkowe L2 w ogóle nie istnieje. Dopytanie: Co wybrać dla nowych systemów? Nierozciągnięte L3 w parze z GSLB i automatyzacją.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonanie i walidacja 6-etapowego runbooka DR EuroForge (DC-ALPHA -> DR-GAMMA)',
        objectives: [
          'Zsekwencjonować fencing VM, promocję storage, naukę EP w ACI i promocję L3Out `GAMMA-BL-305/306` bez dual-active split-brain.',
          'Zaudytować zależności pozasieciowe (`TEN-SHARED` DNS/AD, `FW-GAMMA-HA`, TTL GSLB) przed ogłoszeniem gotowości DR.'
        ],
        steps: [
          'Potwierdź w `NDO-CLUSTER-01`, że `TEN-PRODUCTION` i `TEN-SHARED` są czysto wdrożone w `Site 3` (`DR-GAMMA`).',
          'Sprawdź `show bgp ipv4 unicast` na `GAMMA-BL-305` i `WAN-RTR-01` (`Simulated evidence`), potwierdzając przejęcie najlepszej ścieżki.',
          'Zweryfikuj przez `show system internal epm endpoint` i `show zoning-rule` na `GAMMA-LEAF-301` pełną gotowość stosu ERP.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-ms-migrating-singlepod-to-multipod-multisite
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-migrating-singlepod-to-multipod-multisite',
    {
      title: 'Міграція автономних / Single-Pod фабрик ACI у Multi-Pod або Multi-Site під керуванням NDO без переривання політик',
      designBrief:
        'Сплануйте міграцію brownfield без перебудови з автономної Single-Pod DC-ALPHA до Multi-Pod (додавання Pod 2) або NDO-керованого Multi-Site (імпорт живого TEN-PRODUCTION в NDO без скидання трафіку).',
      overview:
        'Більшість компаній починають із однієї фабрики **Single-Pod ACI** (`DC-ALPHA`), а згодом розширюються на другий зал чи майданчик DR. Міграція живої brownfield-фабрики в **ACI Multi-Pod** або **ACI Multi-Site під керуванням NDO** без порушення активних сервісів `TEN-PRODUCTION` потребує ретельної перевірки передумов. Перехід **Single-Pod -> Multi-Pod** вимагає підготовки IPN (`vlan-4` OSPF + PIM BiDir + DHCP Relay), перевірки відсутності колізії TEP (`10.0.0.0/16` проти `10.1.0.0/16`) та коректного перенесення APIC. Перехід **Single-Pod -> NDO Multi-Site** вимагає унікальних пулів Pod TEP на кожному сайті, розгортання Spine ISN і **імпорту живих тенантів (`Import Existing Configuration`) в NDO** без деструктивного перестворення MO (`policy churn`).',
      keyConcepts: [
        {
          term: 'Аудит блокерів до міграції: перетин пулів TEP та Infra VLAN',
          detail: 'Перед обʼєднанням двох окремих Single-Pod фабрик (`DC-ALPHA` і `DC-BETA`) у Multi-Site перевірте, що їхні пули Pod TEP **не перетинаються** (`10.0.0.0/16` проти `10.1.0.0/16`). Якщо обидві фабрики створили зі стандартним пулом `10.0.0.0/16`, маршрутизація ISN Multi-Site не запрацює — доведеться робити **повний wipe/переініціалізацію** TEP одного сайту! (Водночас однаковий `Infra VLAN 3967` у Multi-Site не заважає, бо лишається локальним, на відміну від Multi-Pod).'
        },
        {
          term: 'Brownfield-імпорт у NDO (`Import From APIC`) без Policy Churn',
          detail: 'Підключаючи живий `APIC-ALPHA-01` до `NDO-CLUSTER-01`, ніколи не створюйте `TEN-PRODUCTION` у NDO з нуля поверх наявних обʼєктів — це загрожує перестворенням VNID/pcTag! Натомість використайте майстер NDO **Import Existing Configuration from Site** у **Site-Local Template**, перевірте diff (`Schema Validation` / `Dry-Run`) і лише потім виносьте спільні `VRF-PROD`/контракти в **Stretched Template**.'
        },
        {
          term: 'Послідовність конвертації Single-Pod -> Multi-Pod',
          detail: 'Для розширення `DC-ALPHA` (`Pod 1`) у Multi-Pod: (1) підготуйте `IPN-RTR-01/02` (`OSPF`, `PIM BiDir`, `DHCP Relay`, `9150B` MTU); (2) налаштуйте `infra` L3Out (`vlan-4`), Data-Plane TEP Pod 1 та пул TEP `Pod 2` (`10.1.0.0/16`) на `APIC-ALPHA-01`; (3) підключіть `BETA-SPINE-201/202` і відкрийте `Pod 2`; (4) коректно виведіть з експлуатації та заново приєднайте `APIC-ALPHA-03` у `Pod 2` за потреби.'
        },
        {
          term: 'Перевірка сумісності релізів та гігієна міграції L3Out / підмереж',
          detail: 'Перевірте відповідність версій APIC (`6.0(x)` / `5.2(x)`) матриці NDO `4.2(x)`. Також заздалегідь вирішіть конфлікти однакових підмереж BD (`10.101.1.0/24`), якщо вони вже активні на обох ізольованих фабриках до ввімкнення `L2 Stretch` в NDO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр онбордингу Brownfield Single-Pod у NDO Multi-Site',
          detail:
            'Послідовність підключення без втрати трафіку (`DC-ALPHA` + `DR-GAMMA` -> `NDO-CLUSTER-01`):\n```\n[Step 1: Audit]     Confirm distinct TEPs (10.0.0.0/16 vs 10.2.0.0/16) & distinct BGP ASNs (65101 vs 65103)\n       |\n[Step 2: ISN]       Stand up ISN (vlan-4, OSPF, eBGP EVPN, O-UTEP/O-MTEP) via NDO Infra Config\n       |\n[Step 3: Import]    NDO "Import Existing Tenant" -> TMPL-ALPHA-LOCAL (matches live MOs, 0 traffic drop)\n       |\n[Step 4: Refactor]  Move VRF-PROD + Contracts into TMPL-PROD-GLOBAL (Deploy preview = 0 destructive diff)\n       |\n[Step 5: Stretch]   Deploy to DR-GAMMA (Site 3) -> verify vzFromEPgTranslator & EVPN Type-2/5\n```'
        },
        {
          title: 'Чому небезпечно імпортувати напряму в Stretched Template',
          detail: 'Якщо `DC-ALPHA` уже містить локальний `BD-ERP-104` (`10.104.1.1/24`) та `L3OUT-WAN-BGP`, прямий імпорт у розтягнутий шаблон і деплой на `DR-GAMMA` перенесе локальний SVI і `L3Out` `DC-ALPHA` на `DR-GAMMA`, спричинивши колізії маршрутизації. Первинний імпорт у `TMPL-ALPHA-LOCAL` зберігає точний стан сайту перед контрольованим перенесенням `VRF-PROD` у `TMPL-PROD-GLOBAL`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: зробіть повні знімки `configExportP` на кожному APIC, переконайтеся в унікальності пулів TEP (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`) та BGP ASN сайтів і звірте версії в матриці NDO. Операційний ризик: перенесення активного VRF або BD між шаблонами чи розбіжність `pcEnfPref` (`unenforced` проти `enforced`) у попередньому перегляді деплою може миттєво перепрограмувати TCAM `zoning-rule` або скинути SVI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: завжди перевіряйте **Deployment Plan / Diff Preview** у NDO перед натисканням `Deploy`. Якщо NDO показує `Delete` + `Create` для активних `fvCtx`/`fvBD`/`fvAEPg` — негайно скасуйте операцію! Якщо частковий пуш NDO викликав аварії, відкотіть APIC за допомогою знімка `configRollback` і виведіть сайт з-під NDO до досягнення чистого diff.'
        }
      ],
      cliTitles: [
        'Перевірка перед міграцією: пули TEP, BGP ASN, Infra VLAN і обʼєкти тенанта на APIC-ALPHA-01 (Simulated evidence)',
        'Перевірка після імпорту в NDO: відсутність деструктивних змін MO та збереження локальних VNID (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Аудит до міграції підтверджує TEP `Pod 1` `10.0.0.0/16` (`Infra VLAN 3967`) та `AS 65100`/`65101`; після імпорту в NDO `VRF-PROD` зберігає початковий локальний `seg` VNID із незмінною кількістю `zoning-rule` та нулем нових аварій `F0467`/`F1426`.',
      comparisonTable: {
        title: 'Порівняння шляхів міграції: Single-Pod -> Multi-Pod проти Single-Pod -> NDO Multi-Site',
        headers: ['Вимога міграції', 'Single-Pod -> ACI Multi-Pod', 'Single-Pod -> ACI Multi-Site (NDO)'],
        rows: [
          ['Вимога до пулів TEP', 'Унікальні TEP для Pod 1 і Pod 2 (`10.0` vs `10.1`)', 'Унікальні TEP на кожен сайт (`10.0` vs `10.1` vs `10.2`)'],
          ['Вимога до Infra VLAN', 'Має збігатися між Pod (`3967`)', 'Незалежний на сайт (однакові значення не заважають)'],
          ['Вплив на brownfield-тенантів', 'Імпорт не потрібен (той самий APIC)', 'Спершу імпорт у Site-Local шаблони NDO'],
          ['Переміщення / ріст APIC', 'Можливе перенесення 1 APIC у Pod 2 (wipe/rejoin)', 'Нові 3 APIC на новому сайті без руху Pod 1'],
          ['Підготовка WAN / IPN', 'OSPF + PIM BiDir + DHCP Relay + 9150B MTU', 'Тільки юнікаст OSPF/BGP + ISN у NDO'],
          ['Безперервність міграції', 'Висока, коли Pod 2 будується з нуля', 'Висока за імпорту в Site-Local і перевірки diff']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час обʼєднання існуючих DC-ALPHA та DC-BETA у NDO Multi-Site піринг ISN піднімається, але міжсайтовий трафік у VRF падає через конфлікт TEP',
          causes: [
            'Обидві фабрики `DC-ALPHA` і `DC-BETA` спочатку розгорнули як незалежні Single-Pod зі стандартним пулом TEP **`10.0.0.0/16`**.',
            'Перетин пулів Pod TEP у двох сайтах Multi-Site ламає логіку маршрутизації/діагностики ISN.'
          ],
          resolution: [
            'Перевірте `moquery -c fabricSetupP` на обох APIC *до* інтеграції Multi-Site.',
            'Якщо пули TEP збігаються (`10.0.0.0/16`), тимчасово звільніть меншу фабрику (`DC-BETA`), переініціалізуйте її з TEP `10.1.0.0/16` і лише потім підключайте до `NDO-CLUSTER-01`.'
          ]
        },
        {
          symptom: 'Після імпорту TEN-PRODUCTION у NDO та спроби Deploy NDO попереджає про перестворення EPG-WEB або VRF-PROD',
          causes: [
            'Інженер вручну створив *новий* `VRF-PROD` чи `BD-WEB-101` у розтягнутому шаблоні NDO з відмінними параметрами замість **Import Existing Objects**.',
            'Або наявний обʼєкт в APIC має локальні анотації, які конфліктують зі схемою NDO.'
          ],
          resolution: [
            'Негайно скасуйте розгортання в NDO, якщо **Deploy Preview** показує `Delete` + `Create` для робочих `fvCtx`/`fvBD`/`fvAEPg`.',
            'Скористайтеся **Import Configuration from APIC** у Site-Local шаблон, підтвердьте відсутність видалень і перемістіть спільні обʼєкти через штатні засоби NDO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яке відкриття перед міграцією №1 змушує перебудувати фабрику перед обʼєднанням двох готових Single-Pod ACI в Multi-Site?',
          a: 'B1-B2: Перетин пулів Pod TEP (`10.0.0.0/16`, заданий на обох фабриках) неможливо змінити на живій фабриці ACI без повного скидання та переініціалізації однієї з фабрик. Деталі Senior: Оскільки внутрішній `IS-IS` `overlay-1`, кластер APIC і апаратні VTEP привʼязуються під час початкового запуску `fabricSetupP`, дві фабрики зі стандартним `10.0.0.0/16` конфліктують при підключенні до Multi-Site. Завжди перевіряйте `10.0.0.0/16` проти `10.1.0.0/16` *до* закупівлі каналів ISN. Уточнення: Що коли обидві фабрики мають однаковий `Infra VLAN 3967`? Для Multi-Site це абсолютно не проблема, бо Infra VLAN не покидає локального сайту.',
          difficulty: 'Senior'
        },
        {
          q: 'Як підключити живий продакшн-тенант (`TEN-PRODUCTION`) із APIC-ALPHA-01 до NDO без переривання контрактів і маршрутизації?',
          a: 'B1-B2: Скористайтеся функцією NDO "Import Existing Configuration" спочатку у Site-Local шаблон, перевірте план розгортання на відсутність видалень і лише потім виносьте спільні обʼєкти в розтягнутий шаблон. Деталі Senior: Ручне створення `VRF-PROD` чи `BD-WEB-101` у NDO може не збігтися з атрибутами APIC, змусивши NDO видалити й перестворити MO. Імпорт привʼязує NDO до живого MIT `DC-ALPHA` із нульовим перепрограмуванням ASIC, дозволяючи звірити `show zoning-rule` до розтягування на `DR-GAMMA`. Уточнення: Чи переносити L3Out у розтягнутий шаблон після імпорту? Ні — `L3OUT-WAN-BGP-ALPHA` має залишатися в `TMPL-ALPHA-LOCAL`.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо EuroForge розширює Single-Pod DC-ALPHA у Multi-Pod, додаючи DC-BETA як Pod 2, як безпечно перенести один контролер APIC у Pod 2?',
          a: 'B1-B2: Коректно виведіть один APIC із 3-вузлового кластера (залишаючи кворум 2/3 у Pod 1), перенесіть або розгорніть його в Pod 2 і приєднайте назад до кластера через IPN. Деталі Senior: Не можна просто вимкнути живий APIC і ввімкнути його в новій мережі TEP (`10.1.0.0/16`) — APIC фіксує Pod ID та Infra IP при ініціалізації. Спершу перевірте `IPN` (OSPF, PIM BiDir, DHCP Relay, `<50ms` RTT) на spine/leaf `Pod 2`, потім виконайте **decommission** `APIC-ALPHA-03` у `Pod 1`, переініціалізуйте в `Pod 2` і приєднайте назад до кластера, доки `acidiag avread` не покаже `3/3 fully-fit`. Уточнення: Що станеться, якщо під час перенесення відмовить ще один APIC? Кластер впаде до `1/3` у read-only, тому плануйте вікно змін.',
          difficulty: 'Expert'
        },
        {
          q: 'Навіщо під час переходу з Single-Pod до Multi-Site усе одно потрібні унікальні BGP ASN або окреме планування Spine BGP між сайтами?',
          a: 'B1-B2: Spine у Multi-Site використовують eBGP L2VPN EVPN через ISN, тож кожному сайту потрібен власний BGP ASN (наприклад, 65101, 65102, 65103), щоб уникнути відкидання маршрутів через петлю AS-Path. Деталі Senior: Якщо обидві фабрики спочатку використовували однаковий ASN (`65100`), `BETA-SPINE` відхилятиме EVPN-анонси `ALPHA-SPINE` через наявність `65100` в `AS_PATH` без спеціальної трансляції Multi-Site BGP ASN або `allowas-in` — а зміна основного ASN на живій фабриці розриває сесії `L3Out`! NDO дозволяє окремий **Multi-Site BGP ASN**. Уточнення: Де перевірити вплив зміни Multi-Site ASN на наявні L3Out? У документації Cisco NDO для вашої точної версії APIC.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка перед міграцією та безпечний brownfield-імпорт у NDO 4.2(x)',
        objectives: [
          'Провести аудит `fabricSetupP`, `bgpAsP` і VNID `fvCtx` на `APIC-ALPHA-01` до розширення в Multi-Pod або Multi-Site.',
          'Підтвердити онбординг без перебудови політик через імпорт у `TMPL-ALPHA-LOCAL` та перевірку Deploy Diff.'
        ],
        steps: [
          'Виконайте `moquery -c fabricSetupP` і `moquery -c bgpAsP` (`Simulated evidence`) на `Site 1` і `Site 3`, довівши відсутність перетину TEP.',
          'Зафіксуйте початковий `seg` VNID для `VRF-PROD` і кількість записів `show zoning-rule` на `ALPHA-LEAF-101`.',
          'Пройдіть 5-кроковий сценарій NDO (імпорт -> рефакторинг -> посайтовий деплой) без видалення живих MO.'
        ]
      }
    },
    {
      title: 'Migracja autonomicznych fabryk Single-Pod ACI do Multi-Pod lub Multi-Site pod kontrolą NDO bez przebudowy polityk',
      designBrief:
        'Zaplanuj bezinwazyjną migrację brownfield z autonomicznego Single-Pod DC-ALPHA do Multi-Pod (dodanie Pod 2) lub Multi-Site pod NDO (import działającego TEN-PRODUCTION do NDO bez zrywania ruchu produkcyjnego).',
      overview:
        'Większość przedsiębiorstw zaczyna od pojedynczej fabryki **Single-Pod ACI** (`DC-ALPHA`), a następnie rozszerza się o drugą halę lub ośrodek DR. Migracja działającej fabryki brownfield do **ACI Multi-Pod** lub **ACI Multi-Site zarządzanego przez NDO** bez zakłóceń w `TEN-PRODUCTION` wymaga ścisłej weryfikacji wstępnej. Przejście **Single-Pod -> Multi-Pod** wymaga sieci IPN (`vlan-4` OSPF + PIM BiDir + DHCP Relay), rozłącznych pul TEP (`10.0.0.0/16` vs `10.1.0.0/16`) i przeniesienia APIC. Przejście **Single-Pod -> NDO Multi-Site** wymaga unikalnych pul Pod TEP per ośrodek, konfiguracji Spine ISN oraz **importu działających dzierżawców (`Import Existing Configuration`) do NDO** bez destrukcyjnego odtwarzania obiektów MO (`policy churn`).',
      keyConcepts: [
        {
          term: 'Audyt blokerów przed migracją: nakładanie się pul TEP oraz Infra VLAN',
          detail: 'Przed połączeniem dwóch samodzielnych fabryk Single-Pod (`DC-ALPHA` i `DC-BETA`) w Multi-Site upewnij się, że ich pule Pod TEP **nie pokrywają się** (`10.0.0.0/16` vs `10.1.0.0/16`). Jeśli obie fabryki wdrożono na domyślnej puli `10.0.0.0/16`, routing ISN Multi-Site zawiedzie — wymuszając **pełne czyszczenie/reinicjalizację** puli TEP jednego z ośrodków! (Natomiast identyczny `Infra VLAN 3967` w Multi-Site jest dopuszczalny, bo pozostaje lokalny, odwrotnie niż w Multi-Pod).'
        },
        {
          term: 'Import brownfield do NDO (`Import From APIC`) bez Policy Churn',
          detail: 'Podłączając działający `APIC-ALPHA-01` do `NDO-CLUSTER-01`, nigdy nie twórz `TEN-PRODUCTION` od zera w NDO nad istniejącymi obiektami — grozi to zmianą VNID/pcTag! Użyj kreatora NDO **Import Existing Configuration from Site** do **szablonu Site-Local**, przeanalizuj diff (`Schema Validation` / `Dry-Run`) i dopiero potem przenieś wspólne `VRF-PROD`/kontrakty do **szablonu Stretched**.'
        },
        {
          term: 'Sekwencja konwersji Single-Pod -> Multi-Pod',
          detail: 'Aby rozbudować `DC-ALPHA` (`Pod 1`) do Multi-Pod: (1) przygotuj `IPN-RTR-01/02` (`OSPF`, `PIM BiDir`, `DHCP Relay`, `9150B` MTU); (2) skonfiguruj `infra` L3Out (`vlan-4`), Data-Plane TEP Pod 1 i pulę TEP `Pod 2` (`10.1.0.0/16`) na `APIC-ALPHA-01`; (3) podłącz `BETA-SPINE-201/202` i wykryj `Pod 2`; (4) wykonaj decommission i ponowne dołączenie `APIC-ALPHA-03` w `Pod 2`, jeśli przenosisz kontroler.'
        },
        {
          term: 'Zgodność wersji oraz higiena migracji L3Out / podsieci',
          detail: 'Sprawdź wersje APIC (`6.0(x)` / `5.2(x)`) w matrycy zgodności NDO `4.2(x)`. Rozwiąż również kolizje nakładających się podsieci BD (`10.101.1.0/24`), jeśli istnieją niezależnie na obu fabrykach przed włączeniem `L2 Stretch` w NDO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok wdrożenia brownfield Single-Pod do NDO Multi-Site',
          detail:
            'Bezinwazyjna sekwencja onboardingu (`DC-ALPHA` + `DR-GAMMA` -> `NDO-CLUSTER-01`):\n```\n[Step 1: Audit]     Confirm distinct TEPs (10.0.0.0/16 vs 10.2.0.0/16) & distinct BGP ASNs (65101 vs 65103)\n       |\n[Step 2: ISN]       Stand up ISN (vlan-4, OSPF, eBGP EVPN, O-UTEP/O-MTEP) via NDO Infra Config\n       |\n[Step 3: Import]    NDO "Import Existing Tenant" -> TMPL-ALPHA-LOCAL (matches live MOs, 0 traffic drop)\n       |\n[Step 4: Refactor]  Move VRF-PROD + Contracts into TMPL-PROD-GLOBAL (Deploy preview = 0 destructive diff)\n       |\n[Step 5: Stretch]   Deploy to DR-GAMMA (Site 3) -> verify vzFromEPgTranslator & EVPN Type-2/5\n```'
        },
        {
          title: 'Dlaczego bezpośredni import do szablonu Stretched jest niebezpieczny',
          detail: 'Jeśli `DC-ALPHA` ma już lokalny `BD-ERP-104` (`10.104.1.1/24`) i `L3OUT-WAN-BGP`, bezpośredni import do szablonu rozciągniętego oraz wdrożenie na `DR-GAMMA` wypchnie lokalny SVI i `L3Out` z `DC-ALPHA` do `DR-GAMMA`, powodując kolizje routingu. Wstępny import do `TMPL-ALPHA-LOCAL` zachowuje dokładny stan ośrodka przed kontrolowanym przeniesieniem `VRF-PROD` do `TMPL-PROD-GLOBAL`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: wykonaj pełne migawki `configExportP` na każdym APIC, potwierdź unikalność pul TEP (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`) i BGP ASN ośrodków oraz zweryfikuj matrycę NDO. Ryzyko operacyjne: przeniesienie aktywnego VRF lub BD między szablonami albo rozbieżność `pcEnfPref` (`unenforced` vs `enforced`) na podglądzie wdrożenia może chwilowo przeprogramować TCAM `zoning-rule` lub wyzerować SVI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zawsze sprawdź **Deployment Plan / Diff Preview** w NDO przed kliknięciem `Deploy`. Jeśli NDO planuje `Delete` + `Create` na działających obiektach `fvCtx`/`fvBD`/`fvAEPg` — natychmiast przerwij! Jeśli częściowe wdrożenie NDO wywoła błędy, przywróć APIC z migawki `configRollback` i odłącz ośrodek od NDO do czasu uzyskania czystego diffu.'
        }
      ],
      cliTitles: [
        'Audyt przed migracją: pule TEP, BGP ASN, Infra VLAN i obiekty dzierżawcy na APIC-ALPHA-01 (Simulated evidence)',
        'Weryfikacja po imporcie do NDO: brak destrukcyjnych zmian MO i zachowanie lokalnych VNID (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Audyt przed migracją potwierdza TEP `Pod 1` `10.0.0.0/16` (`Infra VLAN 3967`) i `AS 65100`/`65101`; po imporcie do NDO `VRF-PROD` zachowuje pierwotny lokalny `seg` VNID z niezmienioną liczbą wpisów `zoning-rule` oraz zerem nowych błędów `F0467`/`F1426`.',
      comparisonTable: {
        title: 'Porównanie ścieżek migracji: Single-Pod -> Multi-Pod vs Single-Pod -> NDO Multi-Site',
        headers: ['Wymóg migracji', 'Single-Pod -> ACI Multi-Pod', 'Single-Pod -> ACI Multi-Site (NDO)'],
        rows: [
          ['Wymóg puli TEP', 'Unikalne TEP dla Pod 1 i Pod 2 (`10.0` vs `10.1`)', 'Unikalne TEP na ośrodek (`10.0` vs `10.1` vs `10.2`)'],
          ['Wymóg Infra VLAN', 'Musi być zgodny między Podami (`3967`)', 'Niezależny na ośrodek (zgodne wartości są OK)'],
          ['Wpływ na dzierżawców brownfield', 'Import zbędny (ten sam klaster APIC)', 'Najpierw import do szablonów Site-Local w NDO'],
          ['Przeniesienie / rozrost APIC', 'Możliwe przeniesienie 1 APIC do Pod 2 (wipe/rejoin)', 'Nowe 3 APIC w nowym ośrodku bez ruszania Pod 1'],
          ['Przygotowanie WAN / IPN', 'OSPF + PIM BiDir + DHCP Relay + 9150B MTU', 'Tylko unicast OSPF/BGP + konfiguracja ISN w NDO'],
          ['Wykonalność bez przerw', 'Wysoka, gdy Pod 2 startuje od zera', 'Wysoka przy imporcie do Site-Local i kontroli diffu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas łączenia istniejących DC-ALPHA i DC-BETA w NDO Multi-Site sesje ISN wstają, ale ruch w VRF między ośrodkami pada przez konflikt TEP',
          causes: [
            'Obie fabryki `DC-ALPHA` i `DC-BETA` zbudowano wcześniej jako samodzielne Single-Pod na domyślnej puli TEP **`10.0.0.0/16`**.',
            'Nakładające się pule Pod TEP w dwóch ośrodkach Multi-Site zaburzają routing i diagnostykę ISN.'
          ],
          resolution: [
            'Sprawdź `moquery -c fabricSetupP` na obu APIC *przed* rozpoczęciem integracji Multi-Site.',
            'Jeśli pule TEP się pokrywają (`10.0.0.0/16`), opróżnij mniejszą fabrykę (`DC-BETA`), zreinicjuj ją z pulą `10.1.0.0/16` i dopiero wtedy włącz do `NDO-CLUSTER-01`.'
          ]
        },
        {
          symptom: 'Po imporcie TEN-PRODUCTION do NDO i kliknięciu Deploy NDO ostrzega przed zastąpieniem EPG-WEB lub VRF-PROD',
          causes: [
            'Inżynier ręcznie utworzył *nowy* `VRF-PROD` lub `BD-WEB-101` w szablonie rozciągniętym NDO o lekko odmiennych ustawieniach zamiast użycia **Import Existing Objects**.',
            'Lub istniejące obiekty na APIC posiadają lokalne adnotacje kolidujące z kompilatorem NDO.'
          ],
          resolution: [
            'Natychmiast anuluj wdrożenie w NDO, jeśli **Deploy Preview** pokazuje `Delete` + `Create` na aktywnych `fvCtx`/`fvBD`/`fvAEPg`.',
            'Użyj **Import Configuration from APIC** do szablonu Site-Local, zweryfikuj brak usunięć i przenieś wspólne obiekty narzędziem NDO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie odkrycie przed migracją nr 1 zmusza do przebudowy fabryki przed połączeniem dwóch istniejących Single-Pod ACI w Multi-Site?',
          a: 'B1-B2: Nakładające się pule Pod TEP (`10.0.0.0/16` skonfigurowane na obu fabrykach) nie mogą być zmienione na działającej fabryce ACI bez wyczyszczenia i reinicjalizacji jednej z nich. Szczegóły Senior: Ponieważ wewnętrzny `IS-IS` `overlay-1`, klaster APIC i sprzętowe VTEP są wiązane przy inicjalizacji `fabricSetupP`, dwie fabryki z domyślną pulą `10.0.0.0/16` kolidują w Multi-Site. Zawsze weryfikuj `10.0.0.0/16` vs `10.1.0.0/16` *przed* zamówieniem łączy ISN. Dopytanie: A jeśli obie fabryki mają ten sam `Infra VLAN 3967`? W Multi-Site nie stanowi to problemu, bo Infra VLAN nie opuszcza lokalnego ośrodka.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak włączyć działającego produkcyjnie dzierżawcę (`TEN-PRODUCTION`) z APIC-ALPHA-01 do NDO bez zrywania kontraktów i routingu?',
          a: 'B1-B2: Użyj funkcji NDO „Import Existing Configuration” najpierw do szablonu Site-Local, zweryfikuj plan wdrożenia pod kątem braku usunięć i dopiero potem przenieś współdzielone obiekty do szablonu rozciągniętego. Szczegóły Senior: Ręczne tworzenie `VRF-PROD` czy `BD-WEB-101` w NDO może różnić się parametrami od APIC, powodując usunięcie i ponowne utworzenie MO. Import wiąże NDO wprost z działającym MIT `DC-ALPHA` przy zerowym przeprogramowaniu ASIC, pozwalając porównać `show zoning-rule` przed rozciągnięciem na `DR-GAMMA`. Dopytanie: Czy przenieść też L3Out do szablonu rozciągniętego po imporcie? Nie — `L3OUT-WAN-BGP-ALPHA` musi zostać w `TMPL-ALPHA-LOCAL`.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy EuroForge rozbudowuje Single-Pod DC-ALPHA do Multi-Pod, dokładając DC-BETA jako Pod 2, jak bezpiecznie przenieść jeden kontroler APIC do Pod 2?',
          a: 'B1-B2: Wyłącz czysto jeden APIC z 3-węzłowego klastra (zostawiając kworum 2/3 w Pod 1), przenieś go lub zainstaluj w Pod 2 i dołącz z powrotem do klastra przez IPN. Szczegóły Senior: Nie można po prostu odpiąć żywego APIC i wpiąć go w nową sieć TEP (`10.1.0.0/16`) — APIC zapisuje Pod ID i Infra IP podczas inicjalizacji. Najpierw zweryfikuj `IPN` (OSPF, PIM BiDir, DHCP Relay, `<50ms` RTT) na spine/leaf `Pod 2`, następnie wykonaj **decommission** `APIC-ALPHA-03` w `Pod 1`, zreinicjuj go w `Pod 2` i dołącz do klastra, aż `acidiag avread` pokaże `3/3 fully-fit`. Dopytanie: Co się stanie, jeśli podczas przenoszenia padnie drugi APIC? Klaster spadnie do `1/3` w tryb read-only, więc zaplanuj okno serwisowe.',
          difficulty: 'Expert'
        },
        {
          q: 'Dlaczego przy przejściu z Single-Pod do Multi-Site nadal potrzebne są unikalne BGP ASN lub osobne planowanie Spine BGP między ośrodkami?',
          a: 'B1-B2: Przełączniki Spine w Multi-Site używają eBGP L2VPN EVPN przez ISN, więc każdy ośrodek potrzebuje własnego BGP ASN (np. 65101, 65102, 65103), by uniknąć odrzucenia tras z powodu pętli AS-Path. Szczegóły Senior: Jeśli obie fabryki używały tego samego ASN (`65100`), `BETA-SPINE` odrzuci rozgłoszenia EVPN z `ALPHA-SPINE` przez obecność `65100` w `AS_PATH` bez translacji Multi-Site BGP ASN lub `allowas-in` — a zmiana głównego ASN żywej fabryki zrywa sesje `L3Out`! NDO oferuje dedykowany **Multi-Site BGP ASN**. Dopytanie: Gdzie sprawdzić wpływ zmiany Multi-Site ASN na istniejące L3Out? W przewodniku Cisco NDO dla docelowej wersji APIC.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt przed migracją i bezinwazyjny import brownfield do NDO 4.2(x)',
        objectives: [
          'Przeprowadzić audyt `fabricSetupP`, `bgpAsP` i VNID `fvCtx` na `APIC-ALPHA-01` przed rozbudową do Multi-Pod lub Multi-Site.',
          'Potwierdzić onboarding bez przebudowy polityk przez import do `TMPL-ALPHA-LOCAL` oraz kontrolę Deploy Diff.'
        ],
        steps: [
          'Uruchom `moquery -c fabricSetupP` oraz `moquery -c bgpAsP` (`Simulated evidence`) na `Site 1` i `Site 3`, wykluczając nakładanie TEP.',
          'Zapisz bazowy `seg` VNID dla `VRF-PROD` oraz liczbę reguł `show zoning-rule` na `ALPHA-LEAF-101`.',
          'Prześledź 5-etapowy proces NDO (import -> refaktoryzacja -> wdrożenie per ośrodek) bez usuwania żywych obiektów MO.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-ms-verification-troubleshooting-isn-ipn
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ms-verification-troubleshooting-isn-ipn',
    {
      title: 'Верифікація та тріаж інцидентів Multi-Pod / Multi-Site: acidiag, таблиці Spine EVPN, перевірки PIM BiDir і стан деплою NDO проти операційного стану',
      designBrief:
        'Виконуйте структурований тріаж інцидентів на зʼєднаннях IPN та ISN EuroForge за допомогою acidiag, перевірок MP-BGP EVPN на Spine, діагностики PIM BiDir Phantom RP і зіставлення стану деплою NDO зі станом комутаторів.',
      overview:
        'Міжсайтові інциденти у Multi-Pod та Multi-Site часто збивають інженерів з пантелику, оскільки **конфігурація control plane (`NDO` / `APIC`)** і **просування data plane (`Spine` / `IPN` / `ISN` / `Leaf`)** відмовляють незалежно. Коли `DC-ALPHA` втрачає звʼязок із `DC-BETA` або `DR-GAMMA`, досвідчений інженер послідовно перевіряє пʼять рівнів: (1) **Оркестрація NDO / APIC та аварії** (`NDO Template Deploy Status`, `acidiag avread`, `moquery -c faultInst`); (2) **Underlay IPN/ISN** (`vlan-4` `OSPF`, `ping df-bit 9000+`, `PIM BiDir` для Multi-Pod); (3) **`MP-BGP L2VPN EVPN` на Spine (`overlay-1`)** (`Type-2`/`Type-5` та `O-UTEP`); (4) **Бази `COOP` та `EPM` на Leaf**; (5) **Трансляція `pcTag` і контракти** (`vzFromEPgTranslator`, `show zoning-rule`, `elam`).',
      keyConcepts: [
        {
          term: 'Стан деплою шаблону NDO проти операційного стану комутаторів',
          detail: 'Статус **"Deployed / In-Sync"** на `NDO-CLUSTER-01` доводить лише успіх REST API транзакції до баз MIT `APIC-ALPHA` та `APIC-GAMMA`! Він **не** гарантує, що `ALPHA-SPINE-101` підняв `eBGP EVPN` по `vlan-4`, `IPN-RTR-01` має активний `PIM BiDir`, або `GAMMA-LEAF-301` вивчив кінцеву точку в `eltm`.'
        },
        {
          term: 'Кореляція EVPN та COOP на рівні Spine (`overlay-1`)',
          detail: 'На `ALPHA-SPINE-101` команда `show bgp l2vpn evpn summary vrf overlay-1` перевіряє сесії Spine-Spine, а `show bgp l2vpn evpn <IP> vrf overlay-1` показує точні next-hop (`10.253.2.1` O-UTEP у Multi-Site або `10.1.0.21` Leaf TEP у Multi-Pod), `Route Target` та номери `MAC Mobility`.'
        },
        {
          term: 'Ізоляція Underlay IPN/ISN (`ping vrf overlay-1`, MTU та PIM BiDir)',
          detail: 'Завжди тестуйте **`ping <remote-spine-RID> vrf overlay-1 source <local-RID> df-bit packet-size 9000`** через `vlan-4`. Для Multi-Pod зіставляйте `show ip pim neighbor vrf overlay-1` на Spine із `show ip mroute` та `show ip pim rp` на `IPN-RTR-01/02`, підтверджуючи режим `bidir`.'
        },
        {
          term: 'Перевірка міжсайтової трансляції контрактів і `pcTag` (`ELAM` / `zoning-rule`)',
          detail: 'Коли маршрути EVPN є, але пакети губляться мовчки, перевіряйте `moquery -c vzFromEPgTranslator` на APIC, `show zoning-rule scope <vrf-vnid>` на leaf та **CloudScale `elam`** (`vsh_lc` -> `debug platform internal tah elam`), щоб побачити точні `sclass`/`dclass` і причину дропа.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пʼятирівнева воронка тріажу Multi-Pod / Multi-Site',
          detail:
            'Структурований процес ізоляції несправностей:\n```\n[Layer 1: NDO & APIC]   NDO Deploy Status + acidiag avread + moquery faultInst (F0467 / F2572)\n       |\n[Layer 2: IPN / ISN]    vlan-4 OSPF FULL + df-bit MTU test + (Multi-Pod: PIM BiDir Phantom RP)\n       |\n[Layer 3: Spine EVPN]   show bgp l2vpn evpn summary / <ip> vrf overlay-1 (O-UTEP / Type-2 / Type-5)\n       |\n[Layer 4: COOP & Leaf]  show coop internal info ip-db + show system internal epm endpoint ip <ip>\n       |\n[Layer 5: TCAM & ELAM]  vzFromEPgTranslator + show zoning-rule + CloudScale ELAM drop reason\n```'
        },
        {
          title: 'Кореляція дропів на Spine у Multi-Site через `elam` і лічильники',
          detail: 'Якщо `ALPHA-LEAF-101` інкапсулює трафік на `10.253.3.1` (`O-UTEP` `DR-GAMMA`), а `GAMMA-SPINE-301` відкидає пакети, типові причини: (a) відсутній транслятор `O-UTEP`/`VRF VNID` на `GAMMA-SPINE-301`; (b) невідповідність `9150B` MTU у ISN для великих кадрів iVXLAN; або (c) нерозгорнутий контракт `CON-WEB-TO-APP` на `Site 3`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: виконуйте спершу діагностику `show` та `elam` лише для читання, визначте точну архітектуру (`Multi-Pod` проти `Multi-Site`) перед перевірками IPN/ISN і зберігайте базові зрізи здорового `show bgp l2vpn evpn`. Операційний ризик: масовий `clear bgp l2vpn evpn * vrf overlay-1` на живому Spine під час інциденту одночасно скидає трафік *усіх* тенантів і сайтів — завжди ізолюйте одного проблемного сусіда.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед правкою `vlan-4` OSPF/BGP/MTU або повторним деплоєм NDO зніміть резервні копії `APIC` (`configExportP`), `NDO` та конфігурації `IPN-RTR`. Застосовуйте виправлення спершу на **одному шляху Spine/IPN** (`ALPHA-SPINE-101` / `IPN-RTR-01`), зберігаючи резервний Spine, і переконайтеся у збіжності перед зміною другого шляху.'
        }
      ],
      cliTitles: [
        'Тріаж рівнів 1–3: діагностика APIC, Spine ISN/IPN OSPF, DF-bit MTU тест та BGP EVPN (Simulated evidence)',
        'Тріаж рівнів 4–5: COOP, PIM BiDir, EPM та перевірка TCAM zoning-rule на Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): 5-рівнева діагностика підтверджує здорові `acidiag fnvread`/`avread`, `FULL` сусідства OSPF в `overlay-1`, успішний `df-bit` `9000B` пінг через ISN/IPN, `Established` сесії `MP-BGP L2VPN EVPN`, коректний `COOP`/`EPM` і наявні правила `zoning-rule` у TCAM.',
      comparisonTable: {
        title: 'Швидка таблиця тріажу інцидентів за симптомами (Multi-Pod та Multi-Site)',
        headers: ['Спостережуваний симптом', 'Ймовірний рівень відмови', 'Вирішальна команда перевірки'],
        rows: [
          ['Малі пінги проходять; великі SQL/NFS зависають', 'Рівень 2 (ISN/IPN MTU < 9150B)', '`ping <remote-RID> vrf overlay-1 df-bit packet-size 9000`'],
          ['NDO каже Deployed; нуль маршрутів EVPN з Site 3', 'Рівень 2/3 (впав ISN OSPF або `eBGP EVPN`)', '`show bgp l2vpn evpn summary vrf overlay-1` на Spine'],
          ['Юнікаст Multi-Pod працює; ARP/BUM не проходить', 'Рівень 2 (IPN без PIM BiDir / Phantom RP)', '`show ip pim rp` і `show ip mroute` на `IPN-RTR`'],
          ['EVPN Type-2 є на Spine; міжсайтовий TCP блокується', 'Рівень 5 (транслятор `pcTag` / `zoning-rule`)', '`moquery -c vzFromEPgTranslator` і `show zoning-rule`'],
          ['До одного leaf Site 2 працює, після vMotion падає', 'Рівень 4 (застарілий EPM / немає GARP / Seq)', '`show bgp l2vpn evpn <ip>` і `show system internal epm`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Короткі ICMP (64B) проходять між DC-ALPHA та DR-GAMMA у VRF-PROD, але запити до БД ERP (MTU 1500/9000) зависають одразу після TCP handshake',
          causes: [
            'Проміжний канал WAN/ISN між `ALPHA-SPINE-101` і `GAMMA-SPINE-301` має `1500B` MTU (блокує кадри iVXLAN `1550B`+) або `9000B` без запасу під заголовок iVXLAN.',
            'Через це `64B` ICMP проходить успішно, тоді як повні сегменти TCP мовчки губляться в `overlay-1`.'
          ],
          resolution: [
            'Виконайте `ping <GAMMA-SPINE-RID> vrf overlay-1 source <ALPHA-SPINE-RID> df-bit packet-size 1550` (і `9000` для jumbo) на `ALPHA-SPINE-101`.',
            'Підніміть MTU до `>= 9150B` (`9216B` рекомендовано) на всіх сабінтерфейсах `vlan-4` Spine та всіх проміжних каналах ISN.'
          ]
        },
        {
          symptom: 'Міжсайтовий трафік від EPG-WEB (DC-ALPHA) до EPG-APP (DR-GAMMA) доходить до GAMMA-SPINE-301 через O-UTEP 10.253.3.1, але зникає перед EPG-APP',
          causes: [
            'Невідповідність трансляції `pcTag`/VNID (`vzFromEPgTranslator`) на `APIC-GAMMA` або контракт `CON-WEB-TO-APP` розгорнули лише на `Site 1` (`TMPL-ALPHA-LOCAL`), а не в `TMPL-PROD-GLOBAL` для обох сайтів.'
          ],
          resolution: [
            'Перевірте у `NDO-CLUSTER-01`, що `CON-WEB-TO-APP`, `EPG-WEB` та `EPG-APP` містяться в `TMPL-PROD-GLOBAL` для `Site 1` і `Site 3`, і повторно розгорніть схему.',
            'Виконайте `moquery -c vzFromEPgTranslator` на `APIC-GAMMA-01` і `show zoning-rule` на `GAMMA-LEAF-301` для підтвердження трансльованого `pcTag`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'NDO показує статус "In Sync" для всіх шаблонів між DC-ALPHA та DR-GAMMA, але міжсайтовий трафік повністю відсутній. Чому і що перевіряти першим?',
          a: 'B1-B2: Статус "In Sync" в NDO означає лише те, що NDO успішно передав обʼєкти конфігурації на кожен APIC по OOB — це не перевіряє роботу ISN data plane чи сесій EVPN BGP на Spine. Деталі Senior: `NDO-CLUSTER-01` (`10.250.0.50`) працює по OOB (`TCP/443`). Якщо канал WAN ISN впав, `vlan-4` OSPF розірвався або `eBGP L2VPN EVPN` (`TCP/179`) між Spine перебуває у `Active`/`Idle`, NDO однаково світитиметься зеленим. Першим кроком підключіться до `ALPHA-SPINE-101` і перевірте `show ip ospf neighbors vrf overlay-1` та `show bgp l2vpn evpn summary vrf overlay-1`. Уточнення: Якщо `eBGP EVPN` `Established` із маршрутами, а трафік досі не йде? Перевірте `df-bit` MTU в ISN і `vzFromEPgTranslator`/`zoning-rule`.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка найчастіша причина ситуації «дрібний пінг проходить, а застосунки зависають після TCP handshake» через IPN Multi-Pod або ISN Multi-Site?',
          a: 'B1-B2: Недостатній MTU на маршрутизаторах IPN або ISN — ACI додає заголовок інкапсуляції iVXLAN (~50–54 байти), тому стандартні канали 1500B мовчки відкидають повнорозмірні пакети. Деталі Senior: Оскільки iVXLAN загортає кадр тенанта у зовнішній IP/UDP (`UDP/4789`) без фрагментації всередині `overlay-1`, лінк ISN із `1500B` пропускає `64B` ICMP, але вбиває `1500B` TCP MSS (або 9000B jumbo без додаткового запасу). Миттєво перевіряється через `ping <remote-RID> vrf overlay-1 df-bit packet-size 1550` (або `9000`) на Spine. Уточнення: Який мінімальний MTU EuroForge має стандартизувати в IPN та ISN? `9150` байт (або `9216B`) наскрізно.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як у фабриці ACI Multi-Pod відрізнити відмову PIM BiDir в IPN від відмови MP-BGP EVPN?',
          a: 'B1-B2: Збій MP-BGP EVPN ламає міжподовий відомий юнікаст і Spine Proxy, тоді як збій PIM BiDir ламає міжподовий ARP, broadcast і multicast при робочому відомому юнікасті. Деталі Senior: Спершу перевірте `show bgp l2vpn evpn summary vrf overlay-1` на `ALPHA-SPINE-101`: якщо EVPN `Established` і `show coop internal info ip-db` містить хости Pod 2, юнікаст працює. Далі перевірте `show ip pim neighbor vrf overlay-1` на Spine і `show ip pim rp` / `show ip mroute` на `IPN-RTR-01/02`: відсутність `bidir` для `225.0.0.0/15` або зламаний Phantom RP пояснюють втрату ARP/BUM. Уточнення: Чому цього немає в Multi-Site? Multi-Site замінює IPN PIM BiDir на Spine Head-End Replication.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час критичного інциденту Multi-Site чому небезпечно запускати `clear bgp l2vpn evpn * vrf overlay-1` на ALPHA-SPINE-101 і що перевірити перед скиданням?',
          a: 'B1-B2: Скидання всіх сесій EVPN на Spine обриває міжсайтові маршрути для кожного тенанта та сайту одночасно, перетворюючи локальний збій на глобальний блекаут. Деталі Senior: Перед перезапуском `overlay-1` BGP зʼясуйте, чи проблема стосується лише одного сусіда (`GAMMA-SPINE`), одного VRF чи MTU/OSPF в underlay. Для одного піра застосовуйте мʼяке оновлення (`clear bgp l2vpn evpn <peer-ip> soft in vrf overlay-1`) або перевірте `Route Target` / таблиці трансляції замість жорсткого скидання всіх ISN-сесій. Уточнення: Що захищає трафік при ізольованому тесті одного Spine? Резервний Spine (`ALPHA-SPINE-102`) через Anycast O-UTEP ECMP.',
          difficulty: 'Expert'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Наскрізний 5-рівневий тріаж інциденту MTU ISN та трансляції EVPN',
        objectives: [
          'Відокремити збій оркестрації (`NDO`) від збою underlay (`vlan-4` OSPF/MTU) або control plane (`MP-BGP EVPN`).',
          'Зіставити стан EVPN `overlay-1` на Spine, `COOP` та TCAM `zoning-rule` на Leaf.'
        ],
        steps: [
          'Виконайте `acidiag fnvread`, `acidiag avread` та `moquery -c faultInst` (`Simulated evidence`) для перевірки рівня 1.',
          'Запустіть `df-bit` пінги в `vrf overlay-1` (`1550B` і `9000B`) та `show bgp l2vpn evpn summary` на `ALPHA-SPINE-101`.',
          'Перевірте `show system internal epm endpoint` і `show zoning-rule` на `ALPHA-LEAF-101` для завершення діагностики рівнів 4–5.'
        ]
      }
    },
    {
      title: 'Weryfikacja i triaż incydentów Multi-Pod / Multi-Site: acidiag, tabele Spine EVPN, testy PIM BiDir i stan wdrożenia NDO vs stan operacyjny',
      designBrief:
        'Przeprowadź ustrukturyzowany triaż incydentów na łączach IPN i ISN EuroForge z użyciem acidiag, weryfikacji MP-BGP EVPN na Spine, kontroli PIM BiDir Phantom RP oraz korelacji stanu wdrożenia NDO ze stanem przełączników.',
      overview:
        'Incydenty międzysiteowe w Multi-Pod i Multi-Site często mylą inżynierów, ponieważ **konfiguracja control plane (`NDO` / `APIC`)** i **przekazywanie data plane (`Spine` / `IPN` / `ISN` / `Leaf`)** psują się niezależnie. Gdy `DC-ALPHA` traci łączność z `DC-BETA` lub `DR-GAMMA`, doświadczony inżynier przechodzi kolejno pięć warstw: (1) **Orkiestracja NDO / APIC i błędy** (`NDO Template Deploy Status`, `acidiag avread`, `moquery -c faultInst`); (2) **Underlay IPN/ISN** (`vlan-4` `OSPF`, `ping df-bit 9000+`, `PIM BiDir` w Multi-Pod); (3) **`MP-BGP L2VPN EVPN` na Spine (`overlay-1`)** (`Type-2`/`Type-5` oraz `O-UTEP`); (4) **Bazy `COOP` i `EPM` na Leafie**; (5) **Translacja `pcTag` i kontrakty** (`vzFromEPgTranslator`, `show zoning-rule`, `elam`).',
      keyConcepts: [
        {
          term: 'Stan wdrożenia szablonu NDO vs stan operacyjny przełączników',
          detail: 'Status **„Deployed / In-Sync”** w `NDO-CLUSTER-01` dowodzi jedynie powodzenia transakcji REST API do baz MIT `APIC-ALPHA` i `APIC-GAMMA`! **Nie** potwierdza, że `ALPHA-SPINE-101` zestawił `eBGP EVPN` na `vlan-4`, `IPN-RTR-01` ma aktywny `PIM BiDir`, ani że `GAMMA-LEAF-301` nauczył się hosta w `eltm`.'
        },
        {
          term: 'Korelacja EVPN i COOP na poziomie Spine (`overlay-1`)',
          detail: 'Na `ALPHA-SPINE-101` polecenie `show bgp l2vpn evpn summary vrf overlay-1` bada sesje Spine-Spine, a `show bgp l2vpn evpn <IP> vrf overlay-1` ujawnia dokładne next-hopy (`10.253.2.1` O-UTEP w Multi-Site lub `10.1.0.21` Leaf TEP w Multi-Pod), `Route Target` oraz numery `MAC Mobility`.'
        },
        {
          term: 'Izolacja Underlay IPN/ISN (`ping vrf overlay-1`, MTU i PIM BiDir)',
          detail: 'Zawsze testuj **`ping <remote-spine-RID> vrf overlay-1 source <local-RID> df-bit packet-size 9000`** przez `vlan-4`. W Multi-Pod zestawiaj `show ip pim neighbor vrf overlay-1` na Spine z `show ip mroute` oraz `show ip pim rp` na `IPN-RTR-01/02`, potwierdzając tryb `bidir`.'
        },
        {
          term: 'Weryfikacja międzysiteowej translacji kontraktów i `pcTag` (`ELAM` / `zoning-rule`)',
          detail: 'Gdy trasy EVPN istnieją, lecz pakiety znikają po cichu, zbadaj `moquery -c vzFromEPgTranslator` na APIC, `show zoning-rule scope <vrf-vnid>` na leafie oraz **CloudScale `elam`** (`vsh_lc` -> `debug platform internal tah elam`), by zobaczyć dokładne `sclass`/`dclass` i kod odrzucenia.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pięciowarstwowy lejek triażu Multi-Pod / Multi-Site',
          detail:
            'Ustrukturyzowana procedura izolacji usterek:\n```\n[Layer 1: NDO & APIC]   NDO Deploy Status + acidiag avread + moquery faultInst (F0467 / F2572)\n       |\n[Layer 2: IPN / ISN]    vlan-4 OSPF FULL + df-bit MTU test + (Multi-Pod: PIM BiDir Phantom RP)\n       |\n[Layer 3: Spine EVPN]   show bgp l2vpn evpn summary / <ip> vrf overlay-1 (O-UTEP / Type-2 / Type-5)\n       |\n[Layer 4: COOP & Leaf]  show coop internal info ip-db + show system internal epm endpoint ip <ip>\n       |\n[Layer 5: TCAM & ELAM]  vzFromEPgTranslator + show zoning-rule + CloudScale ELAM drop reason\n```'
        },
        {
          title: 'Korelacja odrzuceń na Spine w Multi-Site przez `elam` i liczniki',
          detail: 'Gdy `ALPHA-LEAF-101` kapsułkuje pakiety do `10.253.3.1` (`O-UTEP` `DR-GAMMA`), a `GAMMA-SPINE-301` je zrzuca, częstymi przyczynami są: (a) brak translatora `O-UTEP`/`VRF VNID` na `GAMMA-SPINE-301`; (b) niezgodność `9150B` MTU w ISN dla dużych ramek iVXLAN; albo (c) brak wdrożenia kontraktu `CON-WEB-TO-APP` w `Site 3`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: wykonuj najpierw diagnostykę `show` oraz `elam` wyłącznie do odczytu, potwierdź badaną architekturę (`Multi-Pod` vs `Multi-Site`) przed testami IPN/ISN i zbieraj bazowe zrzuty zdrowego `show bgp l2vpn evpn`. Ryzyko operacyjne: wykonanie ogólnego `clear bgp l2vpn evpn * vrf overlay-1` na aktywnym Spine w trakcie incydentu resetuje ruch *wszystkich* dzierżawców i ośrodków naraz — zawsze izoluj pojedynczego sąsiada.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed modyfikacją `vlan-4` OSPF/BGP/MTU lub ponownym wdrożeniem NDO zabezpiecz kopie `APIC` (`configExportP`), `NDO` i konfiguracji `IPN-RTR`. Wprowadzaj poprawki najpierw na **jednej ścieżce Spine/IPN** (`ALPHA-SPINE-101` / `IPN-RTR-01`), zachowując zapasowy Spine, i potwierdź zbieżność przed zmianą drugiej ścieżki.'
        }
      ],
      cliTitles: [
        'Triaż warstw 1–3: diagnostyka APIC, Spine ISN/IPN OSPF, test DF-bit MTU i BGP EVPN (Simulated evidence)',
        'Triaż warstw 4–5: COOP, PIM BiDir, EPM i weryfikacja TCAM zoning-rule na Leafie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): 5-warstwowa diagnostyka potwierdza sprawne `acidiag fnvread`/`avread`, sąsiedztwa `FULL` OSPF w `overlay-1`, czysty ping `9000B` `df-bit` przez ISN/IPN, nawiązane sesje `MP-BGP L2VPN EVPN`, poprawny `COOP`/`EPM` i aktywne reguły `zoning-rule` w TCAM.',
      comparisonTable: {
        title: 'Szybki przewodnik triażu incydentów po objawach (Multi-Pod i Multi-Site)',
        headers: ['Obserwowany objaw', 'Podejrzewana warstwa', 'Decydujące polecenie weryfikacji'],
        rows: [
          ['Małe pingi działają; duże SQL/NFS wiszą', 'Warstwa 2 (ISN/IPN MTU < 9150B)', '`ping <remote-RID> vrf overlay-1 df-bit packet-size 9000`'],
          ['NDO podaje Deployed; zero tras EVPN z Site 3', 'Warstwa 2/3 (leży ISN OSPF lub `eBGP EVPN`)', '`show bgp l2vpn evpn summary vrf overlay-1` na Spine'],
          ['Unicast Multi-Pod działa; ARP/BUM zawodzi', 'Warstwa 2 (brak PIM BiDir / Phantom RP w IPN)', '`show ip pim rp` oraz `show ip mroute` na `IPN-RTR`'],
          ['EVPN Type-2 jest na Spine; TCP międzysiteowy blokowany', 'Warstwa 5 (translator `pcTag` / `zoning-rule`)', '`moquery -c vzFromEPgTranslator` i `show zoning-rule`'],
          ['Ruch do jednego leafa Site 2 działa, pada po vMotion', 'Warstwa 4 (stary EPM / brak GARP / Seq)', '`show bgp l2vpn evpn <ip>` i `show system internal epm`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Krótkie ICMP (64B) przechodzą między DC-ALPHA a DR-GAMMA w VRF-PROD, lecz zapytania do bazy ERP (MTU 1500/9000) zawieszają się zaraz po TCP handshake',
          causes: [
            'Pośrednie łącze WAN/ISN między `ALPHA-SPINE-101` a `GAMMA-SPINE-301` ma MTU `1500B` (blokuje ramki iVXLAN `1550B`+) lub `9000B` bez zapasu na nagłówek iVXLAN.',
            'Przez to pakiety `64B` ICMP przechodzą bez problemu, podczas gdy pełne segmenty TCP giną po cichu w `overlay-1`.'
          ],
          resolution: [
            'Uruchom `ping <GAMMA-SPINE-RID> vrf overlay-1 source <ALPHA-SPINE-RID> df-bit packet-size 1550` (oraz `9000` dla jumbo) na `ALPHA-SPINE-101`.',
            'Podnieś MTU do `>= 9150B` (`9216B` zalecane) na każdym subinterfejsie `vlan-4` Spine i wszystkich pośrednich łączach ISN.'
          ]
        },
        {
          symptom: 'Ruch międzysiteowy z EPG-WEB (DC-ALPHA) do EPG-APP (DR-GAMMA) dociera do GAMMA-SPINE-301 przez O-UTEP 10.253.3.1, ale znika przed EPG-APP',
          causes: [
            'Niezgodność translacji `pcTag`/VNID (`vzFromEPgTranslator`) na `APIC-GAMMA` lub kontrakt `CON-WEB-TO-APP` wdrożono wyłącznie dla `Site 1` (`TMPL-ALPHA-LOCAL`) zamiast w `TMPL-PROD-GLOBAL` dla obu ośrodków.'
          ],
          resolution: [
            'Sprawdź w `NDO-CLUSTER-01`, czy `CON-WEB-TO-APP`, `EPG-WEB` i `EPG-APP` są w `TMPL-PROD-GLOBAL` przypisanym do `Site 1` i `Site 3`, po czym wdróż ponownie.',
            'Wykonaj `moquery -c vzFromEPgTranslator` na `APIC-GAMMA-01` oraz `show zoning-rule` na `GAMMA-LEAF-301`, potwierdzając regułę dla przetłumaczonego `pcTag`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'NDO wyświetla stan „In Sync” dla wszystkich szablonów między DC-ALPHA a DR-GAMMA, mimo to ruch międzysiteowy całkowicie nie działa. Dlaczego i co sprawdzić najpierw?',
          a: 'B1-B2: Stan „In Sync” w NDO oznacza jedynie, że NDO poprawnie wysłał obiekty konfiguracyjne do każdego APIC po OOB — nie bada to płaszczyzny danych ISN ani sesji EVPN BGP na Spine. Szczegóły Senior: `NDO-CLUSTER-01` (`10.250.0.50`) komunikuje się przez OOB (`TCP/443`). Gdy łącze WAN ISN padnie, `vlan-4` OSPF wygaśnie lub sesja `eBGP L2VPN EVPN` (`TCP/179`) między Spine wisi w `Active`/`Idle`, NDO nadal pokazuje zielony status. Najpierw zaloguj się na `ALPHA-SPINE-101` i sprawdź `show ip ospf neighbors vrf overlay-1` oraz `show bgp l2vpn evpn summary vrf overlay-1`. Dopytanie: A jeśli `eBGP EVPN` jest `Established` z prefiksami, lecz ruch dalej ginie? Sprawdź `df-bit` MTU w ISN oraz `vzFromEPgTranslator`/`zoning-rule`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest najczęstsza przyczyna problemu „małe pingi działają, aplikacje wiszą po TCP handshake” przez IPN Multi-Pod lub ISN Multi-Site?',
          a: 'B1-B2: Zbyt małe MTU na routerach IPN lub ISN — ACI dodaje nagłówek enkapsulacji iVXLAN (~50–54 bajty), więc standardowe łącza 1500B po cichu odrzucają pełnowymiarowe pakiety. Szczegóły Senior: Ponieważ iVXLAN zamyka ramkę dzierżawcy w zewnętrznym IP/UDP (`UDP/4789`) bez fragmentacji wewnątrz `overlay-1`, łącze ISN z `1500B` przepuszcza `64B` ICMP, ale wycina segmenty `1500B` TCP MSS (lub jumbo 9000B bez zapasu). Natychmiast wykryjesz to przez `ping <remote-RID> vrf overlay-1 df-bit packet-size 1550` (lub `9000`) na Spine. Dopytanie: Jakie minimalne MTU powinien ustandaryzować EuroForge w IPN i ISN? `9150` bajtów (lub `9216B`) end-to-end.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak w fabryce ACI Multi-Pod odróżnić awarię PIM BiDir w IPN od awarii MP-BGP EVPN?',
          a: 'B1-B2: Usterka MP-BGP EVPN blokuje międzypodowy znany ruch unicast i Spine Proxy, podczas gdy usterka PIM BiDir psuje międzypodowy ARP, broadcast i multicast przy działającym znanym unikaście. Szczegóły Senior: Najpierw sprawdź `show bgp l2vpn evpn summary vrf overlay-1` na `ALPHA-SPINE-101`: jeśli EVPN ma stan `Established`, a `show coop internal info ip-db` pokazuje hosty Pod 2, unicast działa. Następnie zbadaj `show ip pim neighbor vrf overlay-1` na Spine oraz `show ip pim rp` / `show ip mroute` na `IPN-RTR-01/02`: brak trybu `bidir` dla `225.0.0.0/15` lub błędny Phantom RP wyjaśnia zanik ARP/BUM. Dopytanie: Dlaczego ten problem nie występuje w Multi-Site? Multi-Site zastępuje IPN PIM BiDir przez Spine Head-End Replication.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego podczas poważnej awarii Multi-Site wykonanie `clear bgp l2vpn evpn * vrf overlay-1` na ALPHA-SPINE-101 jest ryzykowne i co sprawdzić przed resetem?',
          a: 'B1-B2: Wyzerowanie wszystkich sesji EVPN na Spine zrywa trasy międzysiteowe dla każdego dzierżawcy i ośrodka naraz, zamieniając lokalny problem w globalną awarię. Szczegóły Senior: Przed restartem `overlay-1` BGP ustal, czy usterka dotyczy jednego sąsiada (`GAMMA-SPINE`), jednego VRF, czy MTU/OSPF w warstwie underlay. Dla pojedynczego sąsiada użyj miękkiego odświeżenia (`clear bgp l2vpn evpn <peer-ip> soft in vrf overlay-1`) lub sprawdź `Route Target` / translację zamiast twardego resetu wszystkich sesji ISN. Dopytanie: Co chroni ruch przy izolowanym teście jednego Spine? Drugi redundantny Spine (`ALPHA-SPINE-102`) dzięki Anycast O-UTEP ECMP.',
          difficulty: 'Expert'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kompleksowy 5-warstwowy triaż incydentu MTU ISN i translacji EVPN',
        objectives: [
          'Oddzielić błąd orkiestracji (`NDO`) od usterki underlay (`vlan-4` OSPF/MTU) lub płaszczyzny sterowania (`MP-BGP EVPN`).',
          'Skorelować stan EVPN `overlay-1` na Spine, bazę `COOP` i TCAM `zoning-rule` na Leafie.'
        ],
        steps: [
          'Wykonaj `acidiag fnvread`, `acidiag avread` oraz `moquery -c faultInst` (`Simulated evidence`), weryfikując warstwę 1.',
          'Przeprowadź pingi `df-bit` w `vrf overlay-1` (`1550B` i `9000B`) oraz `show bgp l2vpn evpn summary` na `ALPHA-SPINE-101`.',
          'Sprawdź `show system internal epm endpoint` i `show zoning-rule` na `ALPHA-LEAF-101`, zamykając diagnostykę warstw 4–5.'
        ]
      }
    }
  );
})();
