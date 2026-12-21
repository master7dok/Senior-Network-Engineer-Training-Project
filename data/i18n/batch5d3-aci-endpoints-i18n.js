// Batch 5D.3 Cisco ACI Expert Masterclass — Module F: Endpoint Learning and Forwarding Localization (14 Topics, 30 Packet Walks)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= / ||= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names, protocol names, IP addresses, VNIDs, MACs, sclass/dclass, and ACI Packet Walk #01..#30 labels in English.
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
    ensureVendor('uk', vendorId).categories[id] ||= ukCat;
    ensureVendor('pl', vendorId).categories[id] ||= plCat;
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
    'aci-endpoints-forwarding',
    {
      name: 'F. Вивчення кінцевих точок та просування трафіку',
      summary:
        'Глибока інженерія вивчення кінцевих точок Cisco ACI (EPM/EPMC/COOP), таймери утримання та старіння, мобільність проти rogue/duplicate-IP, ARP/NDP proxy і gleaning, unknown unicast proxy проти flood, апаратний конвеєр Anycast Gateway і sclass/dclass, 30 деталізованих проходжень пакетів ACI Packet Walks (#01–#30), верифікація ELAM/COOP та структурований плейбук часткової досяжності.'
    },
    {
      name: 'F. Uczenie punktów końcowych i przekazywanie ruchu',
      summary:
        'Głębokie mechanizmy uczenia punktów końcowych Cisco ACI (EPM/EPMC/COOP), timery retencji i wygasania, mobilność vs wykrywanie rogue/duplicate-IP, ARP/NDP proxy i gleaning, unknown unicast proxy vs flood, sprzętowy potok Anycast Gateway i sclass/dclass, 30 szczegółowych przejść pakietów ACI Packet Walks (#01–#30), weryfikacja ELAM/COOP oraz ustrukturyzowany podręcznik diagnozowania częściowej osiągalności.'
    }
  );

  // =========================================================================
  // 1. aci5d3-ep-local-learning-dataplane-vs-arp
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-local-learning-dataplane-vs-arp',
    {
      title: 'Локальне вивчення кінцевих точок (EP Table: Source MAC/IP у data-plane проти ARP/GARP та Unicast Control-Plane Gleaning)',
      designBrief:
        'Розберіть, як ASIC leaf-комутаторів Nexus 9000 CloudScale (EPMC) та менеджер Endpoint Manager (EPM) заповнюють локальну таблицю Endpoint Table через data-plane вивчення MAC/IP, перехоплення ARP/GARP та обмеження IP у межах підмережі BD в EuroForge DC-ALPHA.',
      overview:
        'На відміну від традиційного комутатора, який вивчає лише MAC-адреси в CAM-таблиці й покладається виключно на ARP для L3-суміжності, leaf-комутатор Cisco ACI вивчає привʼязки **MAC** і **IP-до-MAC** в єдиній **локальній таблиці кінцевих точок (Local EP Table)** під керуванням `epmc` (драйвер ASIC) та `epm` (демон control plane). В EuroForge `DC-ALPHA` (`Node 111..114`) локальне вивчення на клієнтських портах відрізняється від фабричних аплінків до spine: вивчення source MAC+IP зі звичайних кадрів IPv4/IPv6 відбувається на локальних портах EPG за умови ввімкненого `Dataplane Learning` на Bridge Domain, тоді як пакети **ARP**, **GARP** та **IPv6 ND** запускають control-plane вивчення з перевіркою прапорців `Limit IP Learning to Subnet`, `Enforce Subnet Check` і `IP Data-plane Learning` на `BD-WEB-101` (`10.101.1.1/24`).',
      keyConcepts: [
        {
          term: 'Вивчення Source MAC та IP у Data-Plane (`epmc` -> `epm`)',
          detail: 'Коли `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) передає IP-пакет через `ALPHA-LEAF-103` (`Node 113` `Eth1/5`, `vlan-101`), ASIC CloudScale перевіряє Local Station Table (LST). За промаху апаратура записує source MAC і (якщо ввімкнено `ipDataPlaneLearning` та `BD-WEB-101` має `unicastRoute=yes`) вивчає source IP `10.101.1.11` у `BD-WEB-101` / `VRF-PROD` із `sclass 16386`.'
        },
        {
          term: 'Control-Plane вивчення ARP / GARP та взаємодія з `arp-flood`',
          detail: 'Кадри ARP Request, ARP Reply і Gratuitous ARP (GARP), що надходять на `Eth1/5`, спрямовуються на CPU до `epm`/`arp` на `Node 113`. Навіть якщо IP data-plane learning вимкнено на BD (наприклад, для захисту від асиметричного VIP spoofing), пакети ARP/GARP/ND все одно оновлюють `10.101.1.11 -> 00:50:56:81:01:11` у таблиці EP.'
        },
        {
          term: 'Прапорці BD: `limitIpLearnToIpSubnet` та `unicastRoute`',
          detail: 'Якщо `BD-WEB-101` має `unicastRoute=no` (суто L2 BD), leaf вивчає **лише MAC-адреси** і не створює записи `/32` для IP. Коли `limitIpLearnToIpSubnet=yes` (рекомендовано за замовчуванням), `Node 113` відхиляє вивчення стороннього IP на кшталт `192.168.99.5` у `BD-WEB-101` (`10.101.1.1/24`), не даючи хибним `/32` маршрутам засмічувати `VRF-PROD`.'
        },
        {
          term: 'Control-Plane Gleaning проти Data-Plane Unicast Learning',
          detail: 'Коли трафік надходить від віддаленого L3-джерела або до невивченого IP у BD, `Node 113` ініціює **Glean** ARP (процес `arp` розсилає ARP Request у порти BD / GIPo), змушуючи мовчазний хост відповісти та заповнити локальну EP-таблицю через control-plane ARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр локального вивчення кінцевих точок на ALPHA-LEAF-103 (Node 113)',
          detail:
            'Шлях локального вивчення в EuroForge `DC-ALPHA` (`EPG-WEB`, `vlan-101`, `BD-WEB-101`):\n```\n[Web-01: 10.101.1.11 / 00:50:56:81:01:11] ---> Node 113 Eth1/5 (vlan-101 -> sclass 16386)\n   |\n   +--> (A) IPv4/IPv6 Data Frame --> CloudScale ASIC LST lookup miss\n   |         +--> If BD unicastRoute=on & ipDataPlaneLearning=on --> Hardware learns MAC + IP\n   |         +--> Leaf flags: L (Local), V (vPC if Po), IP (/32 in VRF-PROD)\n   |\n   +--> (B) ARP / GARP / ND Frame --> CPU punt to epm / arp daemon\n             +--> Validates limitIpLearnToIpSubnet (10.101.1.0/24)\n             +--> Updates EPM DB --> COOP Publish to ALPHA-SPINE-101/102\n```'
        },
        {
          title: 'Прапорці локальних кінцевих точок (`L`, `V`, `M`, `B`, `ps`, `static`)',
          detail: 'Для читання `show endpoint` на `Node 113` важливо точно декодувати прапорці: `L` позначає локально підключену точку на порту чи vPC (`V` — синхронізована з vPC-партнером через CFS/ZMQ); `M` — віддалений MAC, вивчений через iVXLAN data-plane; `B` — тимчасовий запис bounce після міграції; `H` — апаратно запрограмований запис; `static` — явний статичний EP в APIC (`fvStIp`), непідвладний старінню data-plane.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед підключенням серверів переконайтеся, що `BD-WEB-101` має `unicastRoute=yes`, `limitIpLearnToIpSubnet=yes` та відповідну підмережу шлюзу (`10.101.1.1/24`). Операційний ризик: вимкнення `Limit IP Learning to Subnet` або залишення `IP Data-plane Learning` увімкненим на BD із трафіком DSR/VIP балансувальників чи спуфінгом ВМ може впорснути сторонні `/32` маршрути у `VRF-PROD` і спричинити чорну діру або хибні переміщення IP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо ввімкнення `ipDataPlaneLearning=no` чи `enforceSubnetCheck=yes` на `BD-WEB-101` блокує хости з додатковими IP, пропущеними в підмережах BD, негайно поверніть булевий атрибут BD (`ipDataPlaneLearning=yes` або додайте відсутню вторинну підмережу) через GUI/REST APIC і виконайте `clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip <ip>` для очищення застарілих записів.'
        }
      ],
      cliTitles: [
        'Перевірка локальної EP-таблиці та параметрів навчання BD на ALPHA-LEAF-103 (Simulated evidence)',
        'Звірка апаратного програмування LST проти стану control plane EPM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує для `BD-WEB-101` прапорці `unicastRoute=yes`, `limitIpLearnToIpSubnet=yes`, `ipLearning=yes`, `unkMacUcastAct=proxy` та `arpFlood=no`. Команда `show endpoint ... detail` на `Node 113` показує `0050.5681.0111` / `10.101.1.11` із прапорцем `L` (`Eth1/5`, `vlan-101`, `sclass 16386`) та відповідний стан у таблиці `epmc`.',
      comparisonTable: {
        title: 'Порівняння механізмів локального вивчення кінцевих точок в ACI',
        headers: ['Тригер вивчення', 'Механізм / Шлях', 'Що вивчається', 'Основні запобіжники'],
        rows: [
          ['Юнікаст-кадр IPv4/IPv6', 'CloudScale ASIC (`epmc` -> `epm`)', 'MAC + Source IP (`/32` або `/128`)', '`ipLearning=yes`, `unicastRoute=yes`, `limitIpLearnToIpSubnet`'],
          ['Не-IP L2-кадр / L2-only BD', 'CloudScale ASIC (`epmc` -> `epm`)', 'Лише MAC (без запису `/32` IP)', '`unicastRoute=no` або не-IP EtherType'],
          ['ARP Request / Reply / GARP', 'Передача на CPU (`arp` -> `epm`)', 'MAC + Sender IP (`/32`)', '`limitIpLearnToIpSubnet`, `enforceSubnetCheck`'],
          ['Тригер Glean (відсутній хост)', 'CPU leaf надсилає ARP Request у BD', 'Вивчає цільовий MAC + IP з ARP Reply', 'Межі підмережі BD + обмежувач Glean (`CoPP`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Web-01 (10.101.1.11) відображається в `show endpoint` на Node 113 лише з MAC-адресою без запису IPv4 /32',
          causes: [
            'На `BD-WEB-101` вимкнено `unicastRoute` (`no`) або відсутня підмережа BD `10.101.1.1/24`, через що `limitIpLearnToIpSubnet` заблокував вивчення IP.',
            'Web-01 надсилав лише не-IP L2 кадри (наприклад, LLDP/CDP) або мав вимкнений `ipLearning` без обміну ARP/GARP.'
          ],
          resolution: [
            'Перевірте атрибути `fvBD` через `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` і переконайтеся в наявності `unicastRoute=yes` та `fvSubnet` `10.101.1.1/24`.',
            'Надішліть ping/ARP із `Web-01` на `10.101.1.1` (Anycast Gateway) і повторно перевірте `show endpoint ip 10.101.1.11 detail` на `Node 113`.'
          ]
        },
        {
          symptom: 'Сторонній IP 192.168.50.10 зʼявляється в EP-таблиці VRF-PROD на Node 111 і викликає асиметричне втрачання трафіку',
          causes: [
            'На `BD-APP-102` вимкнено `Limit IP Learning to Subnet`, що дозволило помилковій ВМ чи пакету NLB DSR навчити зовнішній IP через data-plane.',
            'Глобальний параметр VRF `Enforce Subnet Check` (`fvCtx` / `epControlP`) вимкнений на рівні фабрики.'
          ],
          resolution: [
            'Повторно ввімкніть `limitIpLearnToIpSubnet=yes` на `BD-APP-102` та розгляньте ввімкнення `Enforce Subnet Check` у `System > System Settings > Endpoint Controls`.',
            'Видаліть хибний `/32` командою `clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip 192.168.50.10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим вивчення IP-адрес кінцевих точок у Cisco ACI відрізняється від традиційних комутаторів NX-OS?',
          a: 'B1-B2: Традиційні комутатори вивчають у CAM лише MAC-адреси та покладаються на ARP для IP-до-MAC, тоді як leaf-комутатори ACI записують і MAC, і IP-до-MAC безпосередньо в єдину таблицю Endpoint Table. Деталі Senior: В EuroForge `DC-ALPHA` апаратура CloudScale на `Node 113` (`epmc`) витягує і source MAC, і source IP із пакетів даних IPv4/IPv6 (а також із ARP/GARP/ND) щоразу, коли `unicastRoute=yes` та `ipLearning=yes` на `BD-WEB-101`. Цей `/32` запис хоста керує маршрутизацією в `VRF-PROD` і синхронізацією COOP без запуску динамічного протоколу маршрутизації до серверів. Уточнення: Що відбувається за `unicastRoute=no`? Leaf вивчає лише MAC і виконує суто L2-комутацію.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `Limit IP Learning to Subnet` критично важливий для Bridge Domain і коли потрібно вимикати `IP Data-plane Learning`?',
          a: 'B1-B2: `Limit IP Learning to Subnet` забороняє Bridge Domain вивчати IP-адреси поза його налаштованими підмережами, запобігаючи перехопленню трафіку. Деталі Senior: Навіть за `limitIpLearnToIpSubnet=yes` певні архітектури — як-от Microsoft NLB multicast, VIP у режимі Direct Server Return (DSR) або active/standby проби фаєрвола з одним VIP на двох інтерфейсах — спричиняють часте перестрибування IP при ввімкненому `IP Data-plane Learning`. Вимкнення `ipLearning` на рівні BD чи VRF обмежує вивчення IP виключно кадрами control plane ARP/GARP/ND. Уточнення: Чи ламає це вивчення MAC? Ні, MAC-адреси й далі вивчаються в data-plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому тихий сервер на Node 111 після завантаження може показувати в `show endpoint` лише MAC-адресу без IP?',
          a: 'B1-B2: Якщо сервер надіслав лише не-IP L2-трафік (або не завершив DHCP/ARP) і ще не отримав запитів ARP glean, leaf знає тільки його MAC. Деталі Senior: На `ALPHA-LEAF-101` кадри PXE/LLDP/LACP заповнюють запис MAC `00:50:56:81:03:41` у `BD-DB-103`, тоді як `/32` IP `10.103.1.41` потребує або IPv4-пакета від `10.103.1.41` (за `ipLearning=yes`), або обміну ARP/GARP/ND. Щойно вузол у `EPG-APP` маршрутизує пакет до `10.103.1.41`, `Node 111` або spine запускає ARP Glean для виявлення IP. Уточнення: Як примусово виявити хост? Виконайте `iping -V TEN-PRODUCTION:VRF-PROD 10.103.1.41` із leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому архітектор повинен залишати `IP Data-plane Learning` увімкненим на звичайних маршрутизованих BD на кшталт `BD-WEB-101`, але вимикати на BD із VIP-балансувальників чи DSR?',
          a: 'B1-B2: Data-plane вивчення IP дозволяє leaf швидко вчити IP серверів із регулярного трафіку, тоді як DSR балансувальника або проби active/standby надсилають пакети з тим самим VIP із кількох інтерфейсів і провокують хибні переміщення IP. Деталі Senior: В EuroForge `DC-ALPHA` вимкнення `ipDataPlaneLearning` на виділеному VIP Bridge Domain лишає апаратне вивчення MAC, обмежуючи оновлення `/32` IP-до-MAC суворо кадрами control plane ARP/GARP/ND — це не дає асиметричним відповідям серверів перехопити VIP у COOP чи викликати карантин `rogueEpContPol`. Уточнення: Чи зупиняє це L3-просування для вивчених хостів? Ні, доки хости відповідають на ARP/GARP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження локального Data-Plane проти ARP-вивчення на ALPHA-LEAF-103',
        objectives: [
          'Розрізнити стан `epm` (control plane) та `epmc` (ASIC hardware) на `Node 113`.',
          'Перевірити, як `limitIpLearnToIpSubnet` захищає `BD-WEB-101` від сторонніх source IP.'
        ],
        steps: [
          'Перевірте атрибути `BD-WEB-101` на `APIC-ALPHA-01` через `moquery -c fvBD`.',
          'Дослідіть `show endpoint vrf TEN-PRODUCTION:VRF-PROD detail` та `vsh_lc -c "show system internal epmc endpoint ..."` на `Node 113`.',
          'Простежте журнали `epm` після очищення `10.101.1.11` та генерації поодинокого пакета ARP проти IP.'
        ]
      }
    },
    {
      title: 'Lokalne uczenie punktów końcowych (EP Table: Source MAC/IP w data-plane vs ARP/GARP i Unicast Control-Plane Gleaning)',
      designBrief:
        'Przeanalizuj, jak układy ASIC przełączników Nexus 9000 CloudScale (EPMC) oraz Endpoint Manager (EPM) zapełniają lokalną tablicę Endpoint Table poprzez uczenie MAC/IP w płaszczyźnie danych, podsłuch ARP/GARP oraz ograniczenie nauki IP do podsieci BD w EuroForge DC-ALPHA.',
      overview:
        'W przeciwieństwie do klasycznego przełącznika, który uczy się wyłącznie adresów MAC w tablicy CAM i polega na ARP dla warstwy L3, przełącznik leaf Cisco ACI uczy się powiązań **MAC** oraz **IP-do-MAC** w zunifikowanej **lokalnej tablicy punktów końcowych (Local EP Table)** zarządzanej przez `epmc` (sterownik ASIC) oraz `epm` (daemon płaszczyzny sterowania). W EuroForge `DC-ALPHA` (`Node 111..114`) uczenie na portach dostępowych różni się od uplinków do spine: nauka source MAC+IP ze zwykłych ramek IPv4/IPv6 zachodzi na lokalnych portach EPG przy włączonym `Dataplane Learning` w Bridge Domain, natomiast pakiety **ARP**, **GARP** i **IPv6 ND** uruchamiają uczenie w płaszczyźnie sterowania z walidacją flag `Limit IP Learning to Subnet`, `Enforce Subnet Check` oraz `IP Data-plane Learning` dla `BD-WEB-101` (`10.101.1.1/24`).',
      keyConcepts: [
        {
          term: 'Uczenie Source MAC i IP w Data-Plane (`epmc` -> `epm`)',
          detail: 'Gdy `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) wysyła pakiet IP na `ALPHA-LEAF-103` (`Node 113` `Eth1/5`, `vlan-101`), ASIC CloudScale sprawdza Local Station Table (LST). Przy braku wpisu sprzęt instaluje source MAC oraz (jeśli włączono `ipDataPlaneLearning` i `BD-WEB-101` ma `unicastRoute=yes`) uczy się source IP `10.101.1.11` w `BD-WEB-101` / `VRF-PROD` z `sclass 16386`.'
        },
        {
          term: 'Uczenie ARP / GARP w Control-Plane oraz interakcja z `arp-flood`',
          detail: 'Ramki ARP Request, ARP Reply i Gratuitous ARP (GARP) trafiające na `Eth1/5` są kierowane do CPU (`epm`/`arp`) na `Node 113`. Nawet po wyłączeniu nauki IP w data-plane na BD (np. w celu ochrony przed asymetrycznym spoofingiem VIP), pakiety ARP/GARP/ND nadal odświeżają wpis `10.101.1.11 -> 00:50:56:81:01:11` w tablicy EP.'
        },
        {
          term: 'Flagi BD: `limitIpLearnToIpSubnet` oraz `unicastRoute`',
          detail: 'Jeśli `BD-WEB-101` ma `unicastRoute=no` (czysta BD warstwy L2), leaf uczy się **wyłącznie adresów MAC** i nie instaluje tras `/32` dla IP. Przy `limitIpLearnToIpSubnet=yes` (zalecany domyślnie) `Node 113` odrzuca naukę obcego adresu IP jak `192.168.99.5` w `BD-WEB-101` (`10.101.1.1/24`), chroniąc `VRF-PROD` przed fałszywymi wpisami `/32`.'
        },
        {
          term: 'Control-Plane Gleaning vs Data-Plane Unicast Learning',
          detail: 'Gdy ruch przychodzi ze zdalnego źródła L3 lub do nienauczonego IP w BD, `Node 113` wysyła **Glean** ARP (proces `arp` generuje ARP Request w porty BD / GIPo), wymuszając odpowiedź cichego hosta i uzupełnienie lokalnej tablicy EP przez ARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok lokalnego uczenia punktów końcowych na ALPHA-LEAF-103 (Node 113)',
          detail:
            'Ścieżka lokalnego uczenia w EuroForge `DC-ALPHA` (`EPG-WEB`, `vlan-101`, `BD-WEB-101`):\n```\n[Web-01: 10.101.1.11 / 00:50:56:81:01:11] ---> Node 113 Eth1/5 (vlan-101 -> sclass 16386)\n   |\n   +--> (A) IPv4/IPv6 Data Frame --> CloudScale ASIC LST lookup miss\n   |         +--> If BD unicastRoute=on & ipDataPlaneLearning=on --> Hardware learns MAC + IP\n   |         +--> Leaf flags: L (Local), V (vPC if Po), IP (/32 in VRF-PROD)\n   |\n   +--> (B) ARP / GARP / ND Frame --> CPU punt to epm / arp daemon\n             +--> Validates limitIpLearnToIpSubnet (10.101.1.0/24)\n             +--> Updates EPM DB --> COOP Publish to ALPHA-SPINE-101/102\n```'
        },
        {
          title: 'Flagi lokalnych punktów końcowych (`L`, `V`, `M`, `B`, `ps`, `static`)',
          detail: 'Czytanie `show endpoint` na `Node 113` wymaga dekodowania flag: `L` oznacza punkt podłączony lokalnie na porcie lub vPC (`V` — zsynchronizowany z partnerem vPC przez CFS/ZMQ); `M` — zdalny MAC poznany w iVXLAN data-plane; `B` — przejściowy wpis bounce po migracji; `H` — wpis zaprogramowany sprzętowo; `static` — jawny statyczny EP w APIC (`fvStIp`) wyłączony z wygasania.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed podłączeniem serwerów potwierdź, że `BD-WEB-101` ma `unicastRoute=yes`, `limitIpLearnToIpSubnet=yes` oraz pasującą podsieć bramy (`10.101.1.1/24`). Ryzyko operacyjne: wyłączenie `Limit IP Learning to Subnet` lub pozostawienie `IP Data-plane Learning` na BD z ruchem DSR/VIP lub spoofingiem VM może wstrzyknąć obce wpisy `/32` do `VRF-PROD`, powodując blackholing albo fałszywe migracje IP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): jeśli ustawienie `ipDataPlaneLearning=no` lub `enforceSubnetCheck=yes` na `BD-WEB-101` zablokuje hosty z dodatkowymi adresami IP pominiętymi w podsieciach BD, natychmiast przywróć atrybut BD (`ipDataPlaneLearning=yes` lub dopisz brakującą podsieć) w GUI/REST APIC oraz wykonaj `clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip <ip>`, aby usunąć nieaktualne wpisy.'
        }
      ],
      cliTitles: [
        'Inspekcja lokalnej tablicy EP i flag uczenia BD na ALPHA-LEAF-103 (Simulated evidence)',
        'Porównanie programowania sprzętowego LST ze stanem control plane EPM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza w `BD-WEB-101` wartości `unicastRoute=yes`, `limitIpLearnToIpSubnet=yes`, `ipLearning=yes`, `unkMacUcastAct=proxy` i `arpFlood=no`. Polecenie `show endpoint ... detail` na `Node 113` wyświetla `0050.5681.0111` / `10.101.1.11` z flagą `L` (`Eth1/5`, `vlan-101`, `sclass 16386`) oraz zgodny stan sprzętowy `epmc`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów lokalnego uczenia punktów końcowych w ACI',
        headers: ['Wyzwalacz uczenia', 'Mechanizm / Ścieżka', 'Co jest zapamiętywane', 'Kluczowe zabezpieczenia'],
        rows: [
          ['Ramka unicast IPv4/IPv6', 'CloudScale ASIC (`epmc` -> `epm`)', 'MAC + Source IP (`/32` lub `/128`)', '`ipLearning=yes`, `unicastRoute=yes`, `limitIpLearnToIpSubnet`'],
          ['Ramka bez IP / BD L2-only', 'CloudScale ASIC (`epmc` -> `epm`)', 'Tylko MAC (brak wpisu `/32` IP)', '`unicastRoute=no` lub inny EtherType niż IP'],
          ['ARP Request / Reply / GARP', 'Przekierowanie do CPU (`arp` -> `epm`)', 'MAC + Sender IP (`/32`)', '`limitIpLearnToIpSubnet`, `enforceSubnetCheck`'],
          ['Wyzwalacz Glean (brak hosta)', 'CPU leaf wysyła ARP Request w BD', 'Uczy się docelowego MAC + IP z ARP Reply', 'Zakres podsieci BD + limit Glean (`CoPP`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Web-01 (10.101.1.11) widnieje w `show endpoint` na Node 113 wyłącznie z adresem MAC bez wpisu IPv4 /32',
          causes: [
            '`BD-WEB-101` ma wyłączone `unicastRoute` (`no`) lub brakuje podsieci BD `10.101.1.1/24`, przez co `limitIpLearnToIpSubnet` blokuje naukę IP.',
            'Web-01 wysyłał wyłącznie ramki L2 bez IP (np. LLDP/CDP) lub miał wyłączone `ipLearning` przy braku wymiany ARP/GARP.'
          ],
          resolution: [
            'Sprawdź atrybuty `fvBD` przez `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` i potwierdź `unicastRoute=yes` oraz `fvSubnet` `10.101.1.1/24`.',
            'Wyślij ping/ARP z `Web-01` do `10.101.1.1` (Anycast Gateway) i ponownie sprawdź `show endpoint ip 10.101.1.11 detail` na `Node 113`.'
          ]
        },
        {
          symptom: 'Obcy adres IP 192.168.50.10 pojawia się w tablicy EP VRF-PROD na Node 111 i powoduje asymetryczne czarne dziury',
          causes: [
            'Wyłączono `Limit IP Learning to Subnet` w `BD-APP-102`, co pozwoliło błędnej VM lub pakietom NLB DSR nauczyć adres spoza podsieci w data-plane.',
            'Globalna opcja VRF `Enforce Subnet Check` (`fvCtx` / `epControlP`) jest wyłączona w fabryce.'
          ],
          resolution: [
            'Włącz ponownie `limitIpLearnToIpSubnet=yes` w `BD-APP-102` i rozważ włączenie `Enforce Subnet Check` w `System > System Settings > Endpoint Controls`.',
            'Usuń błędny wpis `/32` poleceniem `clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip 192.168.50.10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym uczenie adresów IP punktów końcowych w Cisco ACI różni się od klasycznych przełączników NX-OS?',
          a: 'B1-B2: Klasyczne przełączniki uczą się w CAM tylko adresów MAC i polegają na ARP dla mapowania IP-MAC, natomiast przełączniki leaf ACI zapisują zarówno MAC, jak i IP-do-MAC w jednej tablicy Endpoint Table. Szczegóły Senior: W EuroForge `DC-ALPHA` układ CloudScale na `Node 113` (`epmc`) odczytuje source MAC oraz source IP z pakietów IPv4/IPv6 (a także ARP/GARP/ND), gdy `unicastRoute=yes` i `ipLearning=yes` w `BD-WEB-101`. Ten wpis `/32` napędza routing w `VRF-PROD` i synchronizację COOP bez protokołów routingu do serwerów. Dopytanie: Co dzieje się przy `unicastRoute=no`? Leaf uczy się tylko MAC i realizuje czyste przełączanie L2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `Limit IP Learning to Subnet` jest kluczowy dla Bridge Domain i kiedy należy wyłączyć `IP Data-plane Learning`?',
          a: 'B1-B2: `Limit IP Learning to Subnet` blokuje naukę adresów IP nienależących do podsieci skonfigurowanych w Bridge Domain, chroniąc ruch przed przejęciem. Szczegóły Senior: Nawet przy `limitIpLearnToIpSubnet=yes` rozwiązania takie jak Microsoft NLB multicast, VIP w trybie Direct Server Return (DSR) czy sondy HA zapór z tym samym VIP na dwóch interfejsach wywołują szybkie przeskoki IP przy włączonym `IP Data-plane Learning`. Wyłączenie `ipLearning` na BD lub VRF zawęża naukę IP wyłącznie do ramek control plane ARP/GARP/ND. Dopytanie: Czy wyłączenie nauki IP w data-plane psuje naukę MAC? Nie, adresy MAC nadal uczą się sprzętowo.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego cichy serwer bare-metal na Node 111 po starcie może widnieć w `show endpoint` z samym adresem MAC bez IP?',
          a: 'B1-B2: Jeśli serwer wyśle wyłącznie ruch L2 bez IP (lub nie ukończy DHCP/ARP) i nie otrzyma jeszcze sond ARP glean, leaf zna tylko jego MAC. Szczegóły Senior: Na `ALPHA-LEAF-101` ramki PXE/LLDP/LACP tworzą wpis MAC `00:50:56:81:03:41` w `BD-DB-103`, podczas gdy wpis `/32` IP `10.103.1.41` wymaga pakietu IPv4 od `10.103.1.41` (przy `ipLearning=yes`) albo wymiany ARP/GARP/ND. Gdy peer z `EPG-APP` wyśle ruch L3 do `10.103.1.41`, `Node 111` lub spine inicjuje ARP Glean i dopisuje IP. Dopytanie: Jak wymusić odkrycie? Wykonać `iping -V TEN-PRODUCTION:VRF-PROD 10.103.1.41` z przełącznika leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego architekt powinien utrzymywać `IP Data-plane Learning` na typowych routowanych BD jak `BD-WEB-101`, lecz wyłączyć je na BD z klastrami VIP lub DSR?',
          a: 'B1-B2: Uczenie IP w płaszczyźnie danych przyspiesza naukę adresów serwerów ze zwykłego ruchu, natomiast DSR load balancera lub sondy active/standby potrafią nadawać z tym samym VIP z wielu interfejsów i wywoływać fałszywe migracje IP. Szczegóły Senior: W EuroForge `DC-ALPHA` wyłączenie `ipDataPlaneLearning` na dedykowanej VIP Bridge Domain utrzymuje sprzętową naukę MAC, ograniczając aktualizacje `/32` IP-do-MAC wyłącznie do ramek control plane ARP/GARP/ND — co chroni VIP przed przejęciem w COOP i kwarantanną `rogueEpContPol`. Dopytanie: Czy wyłączenie `ipDataPlaneLearning` blokuje ruch L3 dla znanych hostów? Nie, dopóki hosty odpowiadają na ARP/GARP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie lokalnego uczenia Data-Plane vs ARP na ALPHA-LEAF-103',
        objectives: [
          'Odróżnić stan `epm` (control plane) od stanu sprzętowego `epmc` (ASIC) na `Node 113`.',
          'Zweryfikować, jak `limitIpLearnToIpSubnet` chroni `BD-WEB-101` przed obcymi adresami źródłowymi IP.'
        ],
        steps: [
          'Sprawdź atrybuty `BD-WEB-101` na `APIC-ALPHA-01` za pomocą `moquery -c fvBD`.',
          'Porównaj `show endpoint vrf TEN-PRODUCTION:VRF-PROD detail` z `vsh_lc -c "show system internal epmc endpoint ..."` na `Node 113`.',
          'Przeanalizuj logi `epm` po wyczyszczeniu `10.101.1.11` i wysłaniu pojedynczej ramki ARP vs pakietu IP.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-ep-remote-learning-coop-spines
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-remote-learning-coop-spines',
    {
      title: 'Віддалене вивчення кінцевих точок (база COOP Spine Proxy, Bounce-записи та динамічні оновлення Leaf-to-Leaf)',
      designBrief:
        'Поясніть, як локальні записи EPM публікуються через COOP (ZMQ/TCP) у бази даних Spine Proxy, як віддалені leaf вивчають віддалені EP через iVXLAN data-plane проти Spine Proxy і як bounce-записи забезпечують неперервність під час міграцій ВМ.',
      overview:
        'Жоден окремий leaf у Cisco ACI **не** зберігає таблицю кінцевих точок усієї фабрики — лише власні локально підключені EP плюс ті **віддалені EP**, із якими він активно обмінюється трафіком. Загальнофабрична база розташувань підтримується протоколом **Council of Oracle Protocol (COOP)** на `ALPHA-SPINE-101` та `ALPHA-SPINE-102`. Щойно `Node 113` локально вивчає `Web-01` (`10.101.1.11`), `epm` публікує оновлення COOP через ZMQ/TCP до оракулів на spine; spine синхронізуються між собою і програмують апаратні таблиці **COOP Proxy**, щоб будь-який leaf міг інкапсулювати трафік на Spine Proxy Anycast TEP за відсутності запису в локальному кеші.',
      keyConcepts: [
        {
          term: 'Синхронізація COOP Citizen-to-Oracle (`epm` -> `coop`)',
          detail: 'Leaf-вузли виступають **COOP Citizens** (`Node 111..116`), а spine-вузли — **COOP Oracles** (`Node 101/102`). Додавання, переміщення та видалення локальних EP надійно передаються від leaf `epm` до spine `coop` через ZeroMQ поверх TCP порту `2900` у `overlay-1` (`VRF overlay-1`), утримуючи авторитетну базу всього Pod.'
        },
        {
          term: 'Data-Plane вивчення віддалених EP (внутрішній MAC/IP + зовнішній PTEP)',
          detail: 'Коли `Node 111` отримує iVXLAN-пакет від `Node 113` (`outer src TEP 10.0.16.113`, `inner src MAC 00:50:56:81:01:11`, `inner src IP 10.101.1.11`), `Node 111` вивчає `Web-01` як **Remote Endpoint** із вказівником на `tunnel-to-10.0.16.113`. Подальші відповіді з `Node 111` до `Web-01` ідуть напряму leaf-to-leaf через ECMP без звернення до Spine Proxy.'
        },
        {
          term: 'Spine Proxy Anycast TEP (L2 MAC Proxy проти L3 IP Proxy)',
          detail: 'Spine-комутатори анонсують в IS-IS `overlay-1` відомі Anycast Proxy TEP (окремі адреси Proxy VTEP для пошуку MAC, IPv4 та IPv6). Якщо `Node 111` хоче досягти `10.101.1.12` (`Web-02` на `Node 114`) без кешованого віддаленого запису, `Node 111` надсилає iVXLAN-кадр на Spine Proxy IPv4 TEP, а spine переінкапсулює його на `10.0.16.114`.'
        },
        {
          term: 'Bounce-записи (прапорець `B`) для безперервної мобільності в польоті',
          detail: 'Коли `Web-01` мігрує через vMotion з `Node 113` на `Node 114`, `Node 114` публікує переміщення в COOP. Старий запис на `Node 113` перетворюється на **Bounce Entry** (прапорець `B`), що вказує на `10.0.16.114` протягом інтервалу bounce (`~630` секунд). Віддалені leaf, які ще кешують `10.0.16.113`, перенаправляються через `Node 113` на `Node 114`, доки їхні кеші не оновляться.'
        }
      ],
      architectureDetails: [
        {
          title: 'Публікація COOP та Spine Proxy проти прямого просування Leaf-to-Leaf',
          detail:
            'Життєвий цикл COOP і віддаленого кешу в EuroForge `DC-ALPHA`:\n```\n1) Web-02 (10.101.1.12) learned on Node 114 -> epm COOP publish -> ALPHA-SPINE-101/102\n2) App-01 on Node 111 has NO remote entry for 10.101.1.12 yet:\n   Node 111 --[iVXLAN Outer Dst: Spine Proxy IPv4 TEP]--> ALPHA-SPINE-101\n   ALPHA-SPINE-101 COOP HW lookup (10.101.1.12 -> 10.0.16.114) --> Node 114\n3) Web-02 replies to App-01:\n   Node 114 --[iVXLAN Outer Src: 10.0.16.114, Dst: 10.0.16.111]--> Node 111\n   Node 111 learns Remote EP (10.101.1.12 -> PTEP 10.0.16.114) in hardware!\n4) Subsequent Node 111 -> Node 114 flows bypass Spine Proxy lookup (direct TEP-to-TEP ECMP).\n```'
        },
        {
          title: 'Область дії віддалених записів і стиснення апаратних таблиць',
          detail: 'Оскільки віддалені кінцеві точки вивчаються за запитом лише при реальному обміні трафіком (і швидше старіють через Remote EP aging без видалення локальних знань), leaf із 2 000 локальних ВМ ніколи не витрачає памʼять ASIC на кешування 100 000 сторонніх кінцевих точок з інших стійок.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед введенням фабрики в роботу перевірте суміжність IS-IS у `overlay-1` і сесії COOP ZMQ між усіма leaf (`Node 111..116`) та обома spine (`ALPHA-SPINE-101/102`). Операційний ризик: розсинхронізація бази COOP або обрив ZMQ на одному зі spine спричиняє асиметричну втрату 50% холодних потоків через ECMP — пакети на Spine Proxy, що потрапляють на розсинхронізований spine, мовчки відкидаються.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: ніколи не перезавантажуйте всі spine одночасно при аномалії COOP. Якщо один spine (`ALPHA-SPINE-102`) має застарілі записи COOP чи завислий ZMQ, ізолюйте його через штатний режим обслуговування / перевантаження IS-IS або очистьте конкретний застарілий запис COOP, перевірте, що `ALPHA-SPINE-101` стабільно обслуговує 100% proxy-трафіку, а потім поверніть `ALPHA-SPINE-102`.'
        }
      ],
      cliTitles: [
        'Перевірка статусу COOP Citizen-Oracle та репозиторію на ALPHA-SPINE-101 (Simulated evidence)',
        'Перевірка віддалених EP і Bounce-записів на leaf-комутаторах (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show coop internal info adjacency` на `ALPHA-SPINE-101` показує всі шість leaf (`Node 111..116`) у стані `ESTABLISHED`; `show coop internal info repo ep` розвʼязує `10.101.1.12` на TEP `10.0.16.114`. На `Node 111` `show endpoint` показує `10.101.1.12` як віддалений запис через `tunnel` (`10.0.16.114`), а на `Node 113` після vMotion відображається прапорець `B` (bounce).',
      comparisonTable: {
        title: 'Порівняння Local EP Table, Remote EP Cache та Spine COOP Database',
        headers: ['База даних / Місце', 'Що зберігає', 'Механізм заповнення', 'Дія при промаху (Miss)'],
        rows: [
          ['Local EP Table (`Node 113`)', 'Хости, підключені до портів/vPC `Node 113`', 'Data-plane MAC/IP, ARP/GARP/ND, static EP', 'Невідомий L2/L3 іде на Spine Proxy або BD Flood'],
          ['Remote EP Cache (`Node 111`)', 'Віддалені хости в активному обміні з `Node 111`', 'iVXLAN inner src MAC/IP + outer src PTEP', 'Інкапсуляція на Spine Proxy Anycast TEP'],
          ['Spine COOP DB (`Node 101/102`)', 'Авторитетна мапа EP-до-Leaf-TEP у межах Pod', 'COOP ZMQ-оновлення з усіх leaf у Pod', 'За `unkMacUcastAct=proxy` spine відкидає або запускає glean']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перший пакет до відомого хоста на Node 114 проходить лише в 50% випадків залежно від хешування ECMP між Spine 101 та Spine 102',
          causes: [
            'Сесія COOP ZMQ між `Node 114` та `ALPHA-SPINE-102` перервалася або відстає, тому `ALPHA-SPINE-102` не знає мапінгу `10.0.16.114`.',
            'Досяжність Spine Proxy Anycast TEP або IS-IS у `overlay-1` неузгоджена на одному зі spine.'
          ],
          resolution: [
            'Виконайте `show coop internal info adjacency` і `show coop internal info repo ep` на обох `ALPHA-SPINE-101` та `ALPHA-SPINE-102` для виявлення розсинхронізованого spine.',
            'Перевірте `show isis adjacency vrf overlay-1` та `acidiag fnvread`, відновіть звʼязність `overlay-1` або коректно перезапустіть `coop` на проблемному spine.'
          ]
        },
        {
          symptom: 'Трафік із Node 111 до щойно переміщеної через vMotion ВМ втрачається кілька хвилин попри те, що COOP вже вказує на Node 114',
          causes: [
            'Застарілий віддалений кеш на `Node 111` досі вказує на старий TEP `10.0.16.113`, а програмування bounce на `Node 113` не спрацювало або таймер bounce вже сплив.',
            'ВМ не надіслала зворотний трафік або GARP після vMotion, тож `Node 111` не перезаписав кеш PTEP.'
          ],
          resolution: [
            'Перевірте `show endpoint ip <vm-ip> detail` на `Node 111` (зовнішній PTEP) та на `Node 113` (прапорець `B` bounce).',
            'Очистьте застарілий віддалений запис на `Node 111` або запустіть ARP/GARP із ВМ на `Node 114` для миттєвого оновлення кешу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ACI використовує COOP на spine-комутаторах замість розповсюдження BGP EVPN Type-2 маршрутів на кожен leaf?',
          a: 'B1-B2: COOP тримає повну таблицю кінцевих точок лише на spine, тож leaf-комутатори кешують тільки ті віддалені EP, з якими активно спілкуються, заощаджуючи памʼять ASIC. Деталі Senior: В EuroForge `DC-ALPHA` вузли `Node 111..116` не зберігають повнозвʼязну віддалену БД; натомість вони публікують локальні EP на `ALPHA-SPINE-101/102` через COOP і використовують Spine Proxy Anycast TEP для холодних потоків, динамічно вивчаючи віддалені PTEP із вхідних заголовків iVXLAN. Зауважте, що між майданчиками в Multi-Site (`ISN`) справді працює MP-BGP EVPN між BGW. Уточнення: Коли обходиться пошук у Spine Proxy? Коли вхідний leaf уже має дійсний віддалений запис EP.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке Bounce-запис (прапорець `B`) в ACI і чому він потрібен під час VM vMotion?',
          a: 'B1-B2: Bounce Entry тимчасово перенаправляє пакети, що прибувають на старий leaf ВМ, до її нового leaf, доки інші leaf не оновлять свої кеші. Деталі Senior: Коли `Web-01` переїжджає з `Node 113` на `Node 114`, `Node 111` може ще кешувати `Web-01 -> 10.0.16.113`. Без bounce-запису `Node 113` відкинув би ці пакети як невідомі локальні EP. Натомість COOP/EPM створює запис `B` на `Node 113`, пересилаючи їх через iVXLAN на `10.0.16.114`, поки `Node 111` не вивчить новий PTEP. Уточнення: Чи діє bounce і для L3 маршрутизованого трафіку? Так, під час міграцій тимчасово існують як MAC-, так і IP-записи bounce.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як вхідний leaf вирішує: інкапсулювати пакет на TEP конкретного віддаленого leaf чи на Spine Proxy Anycast TEP?',
          a: 'B1-B2: Вхідний leaf перевіряє апаратну таблицю хостів/EP: якщо знаходить віддалений запис із TEP leaf-комутатора, шле напряму туди; за промаху в межах дійсної підмережі BD/VRF — на Spine Proxy TEP. Деталі Senior: На `Node 111` за наявності `10.101.1.12` у віддаленому кеші (`tunnel -> 10.0.16.114`) ASIC встановлює зовнішній iVXLAN-адресат `10.0.16.114`. Якщо `10.101.1.12` відсутній, LPM знаходить підмережу `10.101.1.0/24`, що вказує на Spine Proxy IPv4 Anycast TEP (або L2-промах іде на Spine Proxy MAC TEP при `unkMacUcastAct=proxy`). Уточнення: Що буде при `unkMacUcastAct=flood`? Невідомий L2-юнікаст піде в групу GIPo BD замість Spine Proxy.',
          difficulty: 'Senior'
        },
        {
          q: 'При проєктуванні серверів із vPC на `ALPHA-LEAF-101` і `ALPHA-LEAF-102`, який зовнішній TEP зберігає COOP і навіщо?',
          a: 'B1-B2: COOP зберігає спільний віртуальний TEP пари vPC (`VIP TEP`, наприклад `10.0.16.211`), а не фізичний TEP одного leaf, щоб обидва vPC-партнери могли приймати й локально доставляти трафік. Деталі Senior: Оскільки `Node 111` і `Node 112` синхронізують локальні vPC-точки (`L` + `V`) через ZMQ/CFS та ділять ідентичний vPC Anycast VTEP `10.0.16.211`, віддалені leaf і spine можуть балансувати iVXLAN через ECMP на будь-якого партнера без зайвого прогону по peer-link, доки не впаде порт на одному вузлі. Уточнення: Що станеться при відмові всіх аплінків `Node 111`? `Node 111` відкличе vPC VIP TEP з IS-IS, і spine спрямують увесь трафік на `Node 112`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження публікації COOP та конвергенції віддаленого кешу EP',
        objectives: [
          'Дослідити записи репозиторію COOP Oracle на `ALPHA-SPINE-101` та перевірити розвʼязання зовнішнього PTEP.',
          'Простежити перехід `Node 111` від Spine Proxy до прямого просування Leaf-to-Leaf iVXLAN.'
        ],
        steps: [
          'Виконайте `show coop internal info adjacency` і `show coop internal info repo ep` на `ALPHA-SPINE-101`.',
          'Порівняйте `show endpoint ip 10.101.1.12 detail` на `Node 111` до і після відповіді від `Web-02`.',
          'Змоделюйте переміщення точки і перевірте прапорець `B` (bounce) на початковому leaf.'
        ]
      }
    },
    {
      title: 'Zdalne uczenie punktów końcowych (Baza COOP Spine Proxy, wpisy Bounce oraz dynamiczne aktualizacje Leaf-to-Leaf)',
      designBrief:
        'Wyjaśnij, jak lokalne wpisy EPM są publikowane przez COOP (ZMQ/TCP) do baz Spine Proxy, w jaki sposób zdalne przełączniki leaf uczą się punktów końcowych przez iVXLAN data-plane vs Spine Proxy oraz jak wpisy bounce chronią ruch podczas migracji VM.',
      overview:
        'Pojedynczy przełącznik leaf w Cisco ACI **nie** przechowuje tablicy punktów końcowych całej fabryki — utrzymuje jedynie własne punkty lokalne oraz te **punkty zdalne**, z którymi aktywnie wymienia ruch. Ogólnofabryczna prawda o lokalizacjach mieści się w bazie **Council of Oracle Protocol (COOP)** na `ALPHA-SPINE-101` i `ALPHA-SPINE-102`. Gdy `Node 113` uczy się lokalnie `Web-01` (`10.101.1.11`), `epm` publikuje aktualizację COOP przez ZMQ/TCP do wyroczni na spine; przełączniki spine synchronizują się przez ZMQ i programują sprzętowe tablice **COOP Proxy**, umożliwiając każdemu leafowi kierowanie ruchu na Spine Proxy Anycast TEP przy braku wpisu w lokalnej pamięci podręcznej.',
      keyConcepts: [
        {
          term: 'Synchronizacja COOP Citizen-to-Oracle (`epm` -> `coop`)',
          detail: 'Przełączniki leaf pełnią rolę **COOP Citizens** (`Node 111..116`), a spine rolę **COOP Oracles** (`Node 101/102`). Dodania, migracje i usunięcia lokalnych EP są niezawodnie przesyłane z `epm` do `coop` przez ZeroMQ po porcie TCP `2900` w `overlay-1` (`VRF overlay-1`), utrzymując spójną bazę całego Pod.'
        },
        {
          term: 'Uczenie zdalnych EP w Data-Plane (wewnętrzny MAC/IP + zewnętrzny PTEP)',
          detail: 'Gdy `Node 111` odbierze pakiet iVXLAN od `Node 113` (`outer src TEP 10.0.16.113`, `inner src MAC 00:50:56:81:01:11`, `inner src IP 10.101.1.11`), zapamiętuje `Web-01` jako **Remote Endpoint** wskazujący na `tunnel-to-10.0.16.113`. Kolejne odpowiedzi z `Node 111` lecą bezpośrednio leaf-to-leaf przez ECMP bez wyszukiwania w Spine Proxy.'
        },
        {
          term: 'Spine Proxy Anycast TEP (L2 MAC Proxy vs L3 IP Proxy)',
          detail: 'Przełączniki spine rozgłaszają w IS-IS `overlay-1` znane adresy Anycast Proxy TEP (osobne Proxy VTEP dla wyszukiwań MAC, IPv4 i IPv6). Jeśli `Node 111` wysyła ruch do `10.101.1.12` (`Web-02` na `Node 114`) bez wpisu zdalnego, kieruje iVXLAN na Spine Proxy IPv4 TEP, a spine przeenkapsulowuje pakiet do `10.0.16.114`.'
        },
        {
          term: 'Wpisy Bounce (flaga `B`) dla ciągłości podczas mobilności w locie',
          detail: 'Gdy `Web-01` migruje przez vMotion z `Node 113` na `Node 114`, `Node 114` publikuje migrację do COOP. Poprzedni wpis na `Node 113` zmienia się w **Bounce Entry** (flaga `B`) wskazujący na `10.0.16.114` przez czas timera bounce (`~630` sekund). Zdalne przełączniki leaf wciąż buforujące `10.0.16.113` odbijają pakiety przez `Node 113` do `Node 114`, dopóki ich pamięć podręczna się nie odświeży.'
        }
      ],
      architectureDetails: [
        {
          title: 'Publikacja COOP oraz Spine Proxy vs bezpośrednie przekazywanie Leaf-to-Leaf',
          detail:
            'Cykl życia COOP i zdalnego bufora w EuroForge `DC-ALPHA`:\n```\n1) Web-02 (10.101.1.12) learned on Node 114 -> epm COOP publish -> ALPHA-SPINE-101/102\n2) App-01 on Node 111 has NO remote entry for 10.101.1.12 yet:\n   Node 111 --[iVXLAN Outer Dst: Spine Proxy IPv4 TEP]--> ALPHA-SPINE-101\n   ALPHA-SPINE-101 COOP HW lookup (10.101.1.12 -> 10.0.16.114) --> Node 114\n3) Web-02 replies to App-01:\n   Node 114 --[iVXLAN Outer Src: 10.0.16.114, Dst: 10.0.16.111]--> Node 111\n   Node 111 learns Remote EP (10.101.1.12 -> PTEP 10.0.16.114) in hardware!\n4) Subsequent Node 111 -> Node 114 flows bypass Spine Proxy lookup (direct TEP-to-TEP ECMP).\n```'
        },
        {
          title: 'Zakres wpisów zdalnych i kompresja sprzętowych tablic',
          detail: 'Ponieważ zdalne punkty końcowe są zapamiętywane wyłącznie na żądanie przy realnej komunikacji (i wygasają szybciej przez Remote EP aging bez utraty wiedzy lokalnej), przełącznik leaf obsługujący 2 000 lokalnych maszyn VM nie marnuje pamięci ASIC na buforowanie 100 000 nieaktywnych punktów z innych szaf.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed oddaniem fabryki do produkcji zweryfikuj sąsiedztwo IS-IS w `overlay-1` oraz sesje COOP ZMQ między każdym leaf (`Node 111..116`) i oboma spine (`ALPHA-SPINE-101/102`). Ryzyko operacyjne: rozjazd bazy COOP lub zerwanie sesji ZMQ na jednym ze spine powoduje asymetryczne czarne dziury dla 50% zimnych przepływów ECMP — pakiety trafiające na Spine Proxy bez wpisu w COOP są cicho odrzucane.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): nigdy nie restartuj wszystkich przełączników spine naraz przy anomalii COOP. Jeśli pojedynczy spine (`ALPHA-SPINE-102`) wykazuje nieaktualne wpisy COOP lub zacięte ZMQ, odizoluj go przez bezpieczny tryb utrzymania / przeciążenie IS-IS albo wyczyść konkretny błędny rekord COOP, potwierdź stabilną obsługę 100% ruchu proxy przez `ALPHA-SPINE-101`, a następnie przywróć `ALPHA-SPINE-102`.'
        }
      ],
      cliTitles: [
        'Weryfikacja stanu COOP Citizen-Oracle i repozytorium na ALPHA-SPINE-101 (Simulated evidence)',
        'Sprawdzenie zdalnych EP i wpisów Bounce na przełącznikach leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show coop internal info adjacency` na `ALPHA-SPINE-101` wykazuje wszystkie sześć przełączników leaf (`Node 111..116`) w stanie `ESTABLISHED`; `show coop internal info repo ep` mapuje `10.101.1.12` na TEP `10.0.16.114`. Na `Node 111` `show endpoint` pokazuje `10.101.1.12` jako wpis zdalny przez `tunnel` (`10.0.16.114`), a na `Node 113` po vMotion widnieje flaga `B` (bounce).',
      comparisonTable: {
        title: 'Porównanie Local EP Table, Remote EP Cache i Spine COOP Database',
        headers: ['Baza / Lokalizacja', 'Co przechowuje', 'Mechanizm zasilania', 'Zachowanie przy braku wpisu (Miss)'],
        rows: [
          ['Local EP Table (`Node 113`)', 'Hosty podłączone do portów/vPC `Node 113`', 'Data-plane MAC/IP, ARP/GARP/ND, static EP', 'Nieznany ruch L2/L3 idzie na Spine Proxy lub BD Flood'],
          ['Remote EP Cache (`Node 111`)', 'Zdalne hosty rozmawiające z `Node 111`', 'iVXLAN inner src MAC/IP + outer src PTEP', 'Enkapsulacja na Spine Proxy Anycast TEP'],
          ['Spine COOP DB (`Node 101/102`)', 'Autorytatywna mapa EP-do-Leaf-TEP w Pod', 'Aktualizacje COOP ZMQ ze wszystkich leaf w Pod', 'Przy `unkMacUcastAct=proxy` spine odrzuca lub inicjuje glean']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pierwszy pakiet do znanego hosta na Node 114 przechodzi tylko w 50% prób zależnie od hashowania ECMP na Spine 101 vs Spine 102',
          causes: [
            'Sesja COOP ZMQ między `Node 114` a `ALPHA-SPINE-102` uległa zerwaniu lub opóźnieniu, przez co `ALPHA-SPINE-102` nie ma mapowania `10.0.16.114`.',
            'Osiągalność Spine Proxy Anycast TEP lub IS-IS w `overlay-1` jest niespójna na jednym ze spine.'
          ],
          resolution: [
            'Uruchom `show coop internal info adjacency` oraz `show coop internal info repo ep` na obu `ALPHA-SPINE-101` i `ALPHA-SPINE-102`, aby wskazać rozsynchronizowany spine.',
            'Sprawdź `show isis adjacency vrf overlay-1` oraz `acidiag fnvread`, przywróć łączność `overlay-1` lub zrestartuj czysto `coop` na wadliwym spine.'
          ]
        },
        {
          symptom: 'Ruch z Node 111 do świeżo zmigrowanej przez vMotion VM ginie przez kilka minut, mimo że COOP wskazuje już na Node 114',
          causes: [
            'Nieaktualny bufor zdalny na `Node 111` nadal kieruje na stary TEP `10.0.16.113`, a wpis bounce na `Node 113` nie powstał lub jego timer wygasł.',
            'VM nie wysłała ruchu zwrotnego ani GARP po vMotion, więc `Node 111` nie nadpisał bufora PTEP.'
          ],
          resolution: [
            'Sprawdź `show endpoint ip <vm-ip> detail` na `Node 111` (zewnętrzny PTEP) oraz `Node 113` (flaga `B` bounce).',
            'Wyczyść stary wpis zdalny na `Node 111` lub wywołaj ARP/GARP z VM na `Node 114`, aby wymusić natychmiastową aktualizację bufora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ACI stosuje COOP na przełącznikach spine zamiast dystrybuować trasy BGP EVPN Type-2 do każdego przełącznika leaf?',
          a: 'B1-B2: COOP utrzymuje pełną bazę punktów końcowych tylko na spine, dzięki czemu przełączniki leaf buforują wyłącznie aktywnie używane zdalne EP, oszczędzając pamięć ASIC. Szczegóły Senior: W EuroForge `DC-ALPHA` węzły `Node 111..116` nie trzymają pełnej siatki zdalnych EP; publikują własne wpisy do `ALPHA-SPINE-101/102` przez COOP i kierują zimne przepływy przez Spine Proxy Anycast TEP, ucząc się zdalnych PTEP z nagłówków iVXLAN. Natomiast Multi-Site (`ISN`) wykorzystuje MP-BGP EVPN między BGW. Dopytanie: Kiedy Spine Proxy jest omijany? Zawsze, gdy wejściowy leaf posiada już ważny zdalny wpis EP.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest wpis Bounce (flaga `B`) w ACI i dlaczego jest niezbędny podczas VM vMotion?',
          a: 'B1-B2: Bounce Entry tymczasowo odbija pakiety trafiające na stary leaf maszyny VM do jej nowego przełącznika leaf, zanim inne leaf zaktualizują bufory. Szczegóły Senior: Gdy `Web-01` przenosi się z `Node 113` na `Node 114`, `Node 111` może jeszcze buforować `Web-01 -> 10.0.16.113`. Bez wpisu bounce `Node 113` odrzuciłby pakiety jako nieznany lokalny EP. Zamiast tego COOP/EPM tworzy wpis `B` na `Node 113`, kierujący ruch przez iVXLAN na `10.0.16.114`, dopóki `Node 111` nie pozna nowego PTEP. Dopytanie: Czy bounce obejmuje też ruch routowany L3? Tak, w trakcie migracji działają tymczasowe wpisy bounce zarówno dla MAC, jak i IP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Skąd wejściowy leaf wie, czy enkapsulować pakiet na konkretny TEP zdalnego leaf, czy na Spine Proxy Anycast TEP?',
          a: 'B1-B2: Wejściowy leaf przeszukuje sprzętową tablicę EP/hostów: jeśli ma zdalny wpis z TEP leafa, wysyła bezpośrednio tam; przy braku wpisu w znanej podsieci BD/VRF wysyła na Spine Proxy TEP. Szczegóły Senior: Na `Node 111` obecność `10.101.1.12` w buforze zdalnym (`tunnel -> 10.0.16.114`) ustawia zewnętrzny cel iVXLAN na `10.0.16.114`. Przy jego braku LPM trafia w podsieć `10.101.1.0/24` wskazującą Spine Proxy IPv4 Anycast TEP (lub brak L2 kieruje na Spine Proxy MAC TEP przy `unkMacUcastAct=proxy`). Dopytanie: Co przy `unkMacUcastAct=flood`? Nieznany unicast L2 trafia do grupy GIPo BD zamiast Spine Proxy.',
          difficulty: 'Senior'
        },
        {
          q: 'Projektując podłączenie serwerów przez vPC na `ALPHA-LEAF-101` i `ALPHA-LEAF-102`, jaki zewnętrzny TEP przechowuje COOP i dlaczego?',
          a: 'B1-B2: COOP przechowuje wspólny wirtualny TEP pary vPC (`VIP TEP`, np. `10.0.16.211`) zamiast fizycznego TEP pojedynczego leafa, aby każdy z partnerów vPC mógł odbierać i lokalnie dostarczać ruch. Szczegóły Senior: Ponieważ `Node 111` i `Node 112` synchronizują lokalne punkty vPC (flagi `L` + `V`) przez ZMQ/CFS i współdzielą identyczny vPC Anycast VTEP `10.0.16.211`, zdalne przełączniki leaf i spine rozkładają przepływy iVXLAN przez ECMP na dowolnego partnera bez zbędnego ruchu po peer-link. Dopytanie: Co przy awarii uplinków na `Node 111`? `Node 111` wycofuje vPC VIP TEP z IS-IS, kierując cały ruch na `Node 112`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie publikacji COOP i konwergencji zdalnego bufora EP',
        objectives: [
          'Zbadać wpisy repozytorium COOP Oracle na `ALPHA-SPINE-101` i zweryfikować rozwiązywanie zewnętrznego PTEP.',
          'Prześledzić przejście `Node 111` z trybu Spine Proxy do bezpośredniego przekazywania Leaf-to-Leaf iVXLAN.'
        ],
        steps: [
          'Wykonaj `show coop internal info adjacency` i `show coop internal info repo ep` na `ALPHA-SPINE-101`.',
          'Porównaj `show endpoint ip 10.101.1.12 detail` na `Node 111` przed odpowiedzią z `Web-02` i po niej.',
          'Zasymuluj migrację punktu i sprawdź flagę `B` (bounce) na źródłowym leaf.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-ep-retention-aging-silence
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-retention-aging-silence',
    {
      title: 'Таймер утримання кінцевих точок (Retention), локальне/віддалене старіння, оновлення в Dataplane та зникнення мовчазних хостів',
      designBrief:
        'Проаналізуйте політику утримання кінцевих точок (`fvEpRetPol`), інтервали локального проти віддаленого старіння, проби оновлення ARP/ND на 75% та причини зникнення пасивних або однонапрямних вузлів з EP-таблиць.',
      overview:
        'Кінцеві точки в Cisco ACI є динамічними записами стану з чіткими таймерами старіння в політиці **Endpoint Retention Policy (`fvEpRetPol`)**, привʼязаній до кожного Bridge Domain (`fvBD`) і VRF (`fvCtx`). За замовчуванням **Local Endpoint Aging** становить `900` секунд (15 хвилин), **Remote Endpoint Aging** — `300` секунд (5 хвилин), а інтервал **Bounce Entry Aging** — `630` секунд. Критично, що за відсутності будь-якого трафіку від мовчазного хоста (пасивного standby-інтерфейсу чи одностороннього syslog/backup-приймача) `Node 113` надсилає до трьох юнікаст-проб ARP/ND починаючи з **75% локального таймера** (`~675с`); без відповіді запис видаляється з локального EPM і відкликається з COOP.',
      keyConcepts: [
        {
          term: 'Локальне старіння (`localEpAgeIntvl`, 900с) та проба оновлення на 75%',
          detail: 'На 75% від `localEpAgeIntvl` (`675с` неактивності) `epm` перевіряє апаратні hit-біти на `Node 113`. Якщо хост мовчав, `Node 113` надсилає три перевірочні запити ARP/ND до спливу `900с`. Будь-яка відповідь чи вхідний пакет даних скидає hit-біт і зберігає кінцеву точку.'
        },
        {
          term: 'Віддалене старіння (`remoteEpAgeIntvl`, 300с)',
          detail: 'Віддалені записи, вивчені на `Node 111` через iVXLAN, старіють швидше (`300с` за замовчуванням), бо `Node 111` не опитує віддалені хости напряму; за відсутності трафіку протягом 5 хвилин `Node 111` очищає кеш і при наступному пакеті звертається до Spine Proxy.'
        },
        {
          term: 'Інтервал утримання (`holdIntvl`, 6с) та частота переміщень (`moveFreq`)',
          detail: 'Після видалення локального EP або під час флапінгу `holdIntvl` (`6с` за замовчуванням) стримує миттєве повторне вивчення, а `bounceAgeIntvl` (`630с`) визначає тривалість життя bounce-запису після міграції.'
        },
        {
          term: 'Чому зникають мовчазні хости і як `arpFlood` / `unkMacUcastAct` визначають їхню долю',
          detail: 'Пасивний прилад або резервний інтерфейс, що ігнорує ARP/ICMP, неминуче вийде за межі `900с` і зникне з `Node 113` та COOP. Після відкликання з COOP за `unkMacUcastAct=proxy` + `arpFlood=off` L2-пакети падають на spine, тоді як L3-пакети запускають ARP Glean.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шкала часу утримання та старіння EP в ACI (типовий `fvEpRetPol`)',
          detail:
            'Стандартний цикл старіння для `Web-01` (`10.101.1.11`) на `Node 113`:\n```\nt = 0s      : Web-01 sends frame -> Local EP learned (L flag); COOP updated.\nt = 0..675s : Hardware hit-bit checked periodically; any traffic from Web-01 resets timer.\nt = 675s    : (75% of 900s) No hit-bit! Node 113 sends ARP/ND probe #1 -> #2 -> #3.\n  - If Web-01 replies -> Timer resets to 0s (endpoint stays alive!).\n  - If silent / no reply ->\nt = 900s    : Local EP deleted from Node 113 + COOP DELETE sent to ALPHA-SPINE-101/102!\n(Meanwhile, remote cache on Node 111 ages independently at 300s without probing.)\n```'
        },
        {
          title: 'Статичні привʼязки (`fvStIp`) проти підлаштування таймерів',
          detail: 'Збільшення `localEpAgeIntvl` до `1800с` чи `3600с` допомагає помірно тихим серверам, але по-справжньому мовчазні пристрої з пригніченим ARP потребують **Static Endpoint (`fvStIp`)** у межах EPG (лише для фізично нерухомих хостів) або періодичного keepalive-трафіку.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед зміною таймерів `fvEpRetPol` або додаванням `fvStIp` на `EPG-DB`/`EPG-ERP-MFG` зʼясуйте, чи відповідають тихі пристрої на ARP/ICMP. Операційний ризик: надмірне збільшення `localEpAgeIntvl` (`>3600с`) без `epLoopProtectPol` залишає вимкнені IP у COOP, а налаштування `fvStIp` на динамічних EPG із vMotion ламає мобільність ВМ.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: привʼязуйте кастомні `fvEpRetPol` лише до окремого тестового Bridge Domain (`BD-ERP-104`), не змінюючи `uni/tn-common/epRetP-default`. Для швидкого повернення перемкніть `fvRsBdToEpRet` назад на `default` (`900s`/`300s`/`630s`) і видаліть помилкові обʼєкти `fvStIp` через GUI/REST APIC.'
        }
      ],
      cliTitles: [
        'Інспекція обʼєктів політики утримання Endpoint Retention Policy на APIC (Simulated evidence)',
        'Перевірка апаратних міток часу старіння та ручний тест Glean на leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvEpRetPol` підтверджує для `default` значення `localEpAgeIntvl=900`, `remoteEpAgeIntvl=300`, `bounceAgeIntvl=630` та `holdIntvl=6`. Команда `show system internal epm endpoint` показує активний таймер старіння й статус hit-bit, а `iping` запускає ARP glean для відновлення ARP-активного тихого хоста.',
      comparisonTable: {
        title: 'Таймери утримання кінцевих точок ACI та операційний вплив',
        headers: ['Таймер (`fvEpRetPol`)', 'Типове значення', 'Область дії', 'Наслідок занадто малого vs великого значення'],
        rows: [
          ['`localEpAgeIntvl`', '900s (15 хв)', 'Local Leaf + COOP', 'Замалий: зайві проби ARP/CPU; Завеликий: завислі виведені хости'],
          ['`remoteEpAgeIntvl`', '300s (5 хв)', 'Remote Leaf Cache', 'Замалий: частіші запити до Spine Proxy; Завеликий: довша залежність від bounce'],
          ['`bounceAgeIntvl`', '630s (~10.5 хв)', 'Початковий Leaf після move', 'Замалий: втрата пакетів при повільному оновленні кешу; Завеликий: старий bounce'],
          ['`holdIntvl`', '6s', 'Демпфер після видалення', 'Завеликий: затримує повторне вивчення після короткого флапу порту чи ребуту']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пасивний виробничий сенсор (10.104.1.45) у BD-ERP-104 стає недосяжним кожні 15 хвилин, доки інженер не пінгує його з leaf',
          causes: [
            'Сенсор надсилає UDP лише раз на >20 хвилин і не відповідає на юнікаст-проби ARP на позначці 75% (`675с`), тому `Node 114` видаляє його на `900с`.',
            'Через `unkMacUcastAct=proxy` на `BD-ERP-104` подальші L2-кадри до невивченого MAC відкидаються на spine після видалення з COOP.'
          ],
          resolution: [
            'Перевірте, чи відсутній `10.104.1.45` у `show endpoint` та `show coop internal info repo ep` під час інциденту.',
            'Виправте реакцію хоста на ARP або додайте **Static Endpoint** (`fvStIp`) у `EPG-ERP-MFG` (якщо порт фізично статичний), чи збільште `localEpAgeIntvl` у виділеній політиці.'
          ]
        },
        {
          symptom: 'Віддалений leaf Node 111 кожні 5 хвилин повертається до Spine Proxy для періодичних завдань БД',
          causes: [
            'Типовий `remoteEpAgeIntvl` (`300с`) спливає між пакетними сплесками, які запускаються кожні 6–10 хвилин.',
            'Це штатна поведінка ACI — віддалені кеші навмисно старіють за `300с` для економії таблиць ASIC.'
          ],
          resolution: [
            'Перевірте, чи не виникають втрати під час переходу через Spine Proxy; за здорового COOP перший пакет проходить і миттєво поповнює кеш `Node 111`.',
            'Підвищуйте `remoteEpAgeIntvl` (до `600s`–`900s`) лише якщо чутливий до затримки перший пакет вимагає тривалого кешування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому тихий вузол зникає з ACI через 15 хвилин, навіть коли його фізичний лінк залишається у стані UP?',
          a: 'B1-B2: ACI видаляє неактивні локальні кінцеві точки через 900 секунд за замовчуванням, якщо вони не надсилають трафіку і не відповідають на проби ARP/ND перед спливом таймера. Деталі Senior: На 75% від `localEpAgeIntvl` (`675с`) `epm` на `Node 114` перевіряє hit-біти ASIC; не бачачи жодного вихідного кадру, він надсилає до трьох запитів ARP/ND. Якщо хост ігнорує проби або фільтрує ARP, `Node 114` видаляє EP на `900с` і виключає його з COOP на `ALPHA-SPINE-101/102`. Уточнення: Яке рішення найчистіше для фізично статичного приладу? Налаштувати Static Endpoint (`fvStIp`) — але ніколи для ВМ із vMotion.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому стандартний таймер Remote Endpoint Aging (300с) менший за Local Endpoint Aging (900с)?',
          a: 'B1-B2: Віддалені записи — це лише локальні кеші продуктивності на інших leaf, тому їхнє швидше старіння економить памʼять ASIC без втрати знань у фабриці. Деталі Senior: Навіть коли `Node 111` видаляє `10.101.1.12` через `300с`, `Node 114` зберігає локальний запис, а `ALPHA-SPINE-101/102` тримають запис COOP протягом `900с`. При новому пакеті через 6 хвилин `Node 111` інкапсулює на Spine Proxy Anycast TEP, а відповідь з `Node 114` повертає кеш на `Node 111`. Уточнення: Чому не можна робити `remoteEpAgeIntvl` більшим за `localEpAgeIntvl`? Віддалені leaf довше посилатимуться на застарілі PTEP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається, коли BD має `unicastRoute=no` (лише L2) і тихий вузол старіє з таблиці?',
          a: 'B1-B2: За `unicastRoute=no` leaf не може надсилати L3 ARP-проби від імені SVI, тому суто MAC-записи тримаються лише на data-plane або зовнішньому ARP-флуді. Деталі Senior: Без IP-адреси Anycast Gateway `epm` не має джерела для ARP-перевірки BD; щойно тихий MAC видаляється з COOP, режим `unkMacUcastAct=proxy` відкидає вхідні L2-кадри на spine, доки хост сам не заговорить — тому для L2-only BD із тихими приладами зазвичай обирають `unkMacUcastAct=flood`. Уточнення: Який ризик у `unkMacUcastAct=flood`? Невідомий юнікаст заливає GIPo на всі leaf із цим BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому налаштування статичних кінцевих точок (`fvStIp`) для обходу старіння тихих хостів небезпечне на VMM-інтегрованих або динамічних vPC EPG?',
          a: 'B1-B2: Статичні EP жорстко привʼязують IP/MAC до конкретного порту leaf та вимикають динамічну мобільність, тому після vMotion ВМ трафік далі йтиме на старий порт до ручного видалення запису. Деталі Senior: У `EPG-ERP-MFG` або `EPG-APP` обʼєкт `fvStIp` вимикає старіння й ігнорує динамічні GARP-переміщення від `VCENTER-ALPHA-01`, створюючи чорну діру після живої міграції. Залишайте `fvStIp` суворо для фізично нерухомих приладів (або збільшуйте `localEpAgeIntvl` / вмикайте `arpFlood=yes` там, де потрібна мобільність). Уточнення: Як розпізнати статичні записи в `show endpoint`? Вони мають прапорець `static`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спостереження за пробами на 75% та локальним проти віддаленого старінням',
        objectives: [
          'Перевірити параметри за замовчуванням у `fvEpRetPol` та роботу опитування неактивних хостів на `Node 114`.',
          'Розрізнити сплив `remoteEpAgeIntvl` (`300с`) та видалення `localEpAgeIntvl` (`900с`).'
        ],
        steps: [
          'Запитайте `fvEpRetPol` на `APIC-ALPHA-01` і визначте активну політику на `BD-ERP-104`.',
          'Порівняйте мітки часу в `show system internal epm endpoint` на `Node 114` для неактивного й активного хостів.',
          'Переконайтеся, що очищення віддаленого кешу на `Node 111` не видаляє локальний EP або запис COOP на `Node 114`.'
        ]
      }
    },
    {
      title: 'Timer retencji punktów końcowych, wygasanie lokalne/zdalne, odświeżanie Data-Plane i zanikanie cichych hostów',
      designBrief:
        'Przeanalizuj politykę retencji punktów końcowych (`fvEpRetPol`), interwały wygasania lokalnego i zdalnego, sondy ARP/ND przy 75% czasu retencji oraz przyczyny znikania pasywnych lub jednokierunkowych hostów z tablic EP.',
      overview:
        'Punkty końcowe w Cisco ACI są dynamicznymi wpisami stanu podlegającymi ścisłym timerom w polityce **Endpoint Retention Policy (`fvEpRetPol`)** podpiętej do Bridge Domain (`fvBD`) i VRF (`fvCtx`). Domyślnie **Local Endpoint Aging** wynosi `900` sekund (15 minut), **Remote Endpoint Aging** to `300` sekund (5 minut), a **Bounce Entry Aging** wynosi `630` sekund. Co kluczowe, gdy cichy host (np. pasywny interfejs standby lub jednokierunkowy odbiornik syslog/backup) nie generuje żadnego ruchu, `Node 113` wysyła do trzech sond unicast ARP/ND od **75% lokalnego czasu retencji** (`~675s`); brak odpowiedzi skutkuje usunięciem wpisu z lokalnego EPM i wycofaniem z COOP.',
      keyConcepts: [
        {
          term: 'Lokalne wygasanie (`localEpAgeIntvl`, 900s) i sonda odświeżająca przy 75%',
          detail: 'Przy 75% `localEpAgeIntvl` (`675s` bezczynności) `epm` sprawdza sprzętowe bity trafień na `Node 113`. Jeśli host milczał, `Node 113` wysyła trzy zapytania ARP/ND przed upływem `900s`. Dowolna odpowiedź lub ruch wychodzący resetuje licznik i podtrzymuje punkt końcowy.'
        },
        {
          term: 'Zdalne wygasanie (`remoteEpAgeIntvl`, 300s)',
          detail: 'Wpisy zdalne nauczone na `Node 111` przez iVXLAN wygasają szybciej (`300s` domyślnie), ponieważ `Node 111` nie odpytuje zdalnych hostów bezpośrednio; po 5 minutach ciszy `Node 111` czyści bufor i przy kolejnym pakiecie korzysta ze Spine Proxy.'
        },
        {
          term: 'Interwał wstrzymania (`holdIntvl`, 6s) oraz częstotliwość migracji (`moveFreq`)',
          detail: 'Po usunięciu lokalnego EP lub przy niestabilności `holdIntvl` (`6s` domyślnie) tłumi natychmiastowe ponowne uczenie, a `bounceAgeIntvl` (`630s`) określa czas utrzymywania wpisu bounce po migracji.'
        },
        {
          term: 'Dlaczego ciche punkty znikają i jak `arpFlood` / `unkMacUcastAct` decydują o ich losie',
          detail: 'Pasywne urządzenie lub interfejs standby ignorujący ARP/ICMP wygasa z `Node 113` i COOP po `900s`. Po usunięciu z COOP w trybie `unkMacUcastAct=proxy` + `arpFlood=off` pakiety L2 giną na spine, podczas gdy ruch L3 wyzwala ARP Glean.'
        }
      ],
      architectureDetails: [
        {
          title: 'Oś czasu retencji i wygasania EP w ACI (domyślna `fvEpRetPol`)',
          detail:
            'Domyślny cykl wygasania dla `Web-01` (`10.101.1.11`) na `Node 113`:\n```\nt = 0s      : Web-01 sends frame -> Local EP learned (L flag); COOP updated.\nt = 0..675s : Hardware hit-bit checked periodically; any traffic from Web-01 resets timer.\nt = 675s    : (75% of 900s) No hit-bit! Node 113 sends ARP/ND probe #1 -> #2 -> #3.\n  - If Web-01 replies -> Timer resets to 0s (endpoint stays alive!).\n  - If silent / no reply ->\nt = 900s    : Local EP deleted from Node 113 + COOP DELETE sent to ALPHA-SPINE-101/102!\n(Meanwhile, remote cache on Node 111 ages independently at 300s without probing.)\n```'
        },
        {
          title: 'Statyczne powiązania (`fvStIp`) vs strojenie timerów',
          detail: 'Podniesienie `localEpAgeIntvl` do `1800s` lub `3600s` pomaga umiarkowanie cichym serwerom, ale całkowicie milczące urządzenia ignorujące ARP wymagają **Static Endpoint (`fvStIp`)** w ramach EPG (wyłącznie dla fizycznie nieruchomych portów) lub okresowego ruchu keepalive.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed zmianą timerów `fvEpRetPol` lub dodaniem `fvStIp` w `EPG-DB`/`EPG-ERP-MFG` zweryfikuj, czy ciche urządzenia odpowiadają na ARP/ICMP. Ryzyko operacyjne: zbyt wysokie `localEpAgeIntvl` (`>3600s`) bez `epLoopProtectPol` pozostawia nieaktualne IP w COOP, a konfiguracja `fvStIp` w dynamicznych EPG z vMotion łamie mobilność maszyn VM.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): przypisuj własne `fvEpRetPol` wyłącznie do pojedynczej testowej Bridge Domain (`BD-ERP-104`), nie modyfikując `uni/tn-common/epRetP-default`. Aby natychmiast cofnąć zmianę, przełącz `fvRsBdToEpRet` z powrotem na `default` (`900s`/`300s`/`630s`) i usuń błędne obiekty `fvStIp` przez GUI/REST APIC.'
        }
      ],
      cliTitles: [
        'Inspekcja obiektów Endpoint Retention Policy na APIC (Simulated evidence)',
        'Sprawdzenie sprzętowych liczników wygasania i ręczny test Glean na leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvEpRetPol` potwierdza dla `default` wartości `localEpAgeIntvl=900`, `remoteEpAgeIntvl=300`, `bounceAgeIntvl=630` oraz `holdIntvl=6`. Polecenie `show system internal epm endpoint` wyświetla aktualny timer lokalny i stan hit-bit, a `iping` wyzwala ARP glean odświeżający cichy host reagujący na ARP.',
      comparisonTable: {
        title: 'Timery retencji punktów końcowych ACI i ich wpływ operacyjny',
        headers: ['Timer (`fvEpRetPol`)', 'Wartość domyślna', 'Zakres', 'Skutek wartości zbyt małej vs zbyt dużej'],
        rows: [
          ['`localEpAgeIntvl`', '900s (15 min)', 'Local Leaf + COOP', 'Za mały: zbędne sondy ARP/CPU; Za duży: zalegające wyłączone hosty'],
          ['`remoteEpAgeIntvl`', '300s (5 min)', 'Remote Leaf Cache', 'Za mały: częstsze zapytania Spine Proxy; Za duży: dłuższa zależność od bounce'],
          ['`bounceAgeIntvl`', '630s (~10.5 min)', 'Źródłowy Leaf po migracji', 'Za mały: straty pakietów przy wolnym odświeżeniu bufora; Za duży: stary bounce'],
          ['`holdIntvl`', '6s', 'Tłumienie po usunięciu', 'Za duży: opóźnia ponowne uczenie po krótkim flapie portu lub restarcie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pasywny sensor produkcyjny (10.104.1.45) w BD-ERP-104 staje się nieosiągalny co 15 minut, dopóki inżynier nie wyśle pingu z leafa',
          causes: [
            'Sensor wysyła UDP rzadziej niż co 20 minut i nie odpowiada na sondy unicast ARP przy 75% retencji (`675s`), przez co `Node 114` usuwa go po `900s`.',
            'Ponieważ `BD-ERP-104` używa `unkMacUcastAct=proxy`, ramki L2 do nieznanego MAC są odrzucane na spine po wycofaniu z COOP.'
          ],
          resolution: [
            'Sprawdź, czy `10.104.1.45` znika z `show endpoint` oraz `show coop internal info repo ep` w oknie awarii.',
            'Popraw obsługę ARP na hoście albo skonfiguruj **Static Endpoint** (`fvStIp`) w `EPG-ERP-MFG` (dla statycznego portu) lub wydłuż `localEpAgeIntvl` w dedykowanej polityce.'
          ]
        },
        {
          symptom: 'Zdalny leaf Node 111 wraca do Spine Proxy co 5 minut przy zadaniach wsadowych bazy danych',
          causes: [
            'Domyślny `remoteEpAgeIntvl` (`300s`) wygasa pomiędzy seriami zadań występującymi co 6–10 minut.',
            'To normalne zachowanie ACI — zdalne bufory celowo wygasają po `300s`, oszczędzając zasoby ASIC.'
          ],
          resolution: [
            'Zweryfikuj, czy korzystanie ze Spine Proxy powoduje jakiekolwiek straty; przy zdrowym COOP pierwszy pakiet przechodzi i odtwarza wpis na `Node 111`.',
            'Zwiększ `remoteEpAgeIntvl` (do `600s`–`900s`) wyłącznie wtedy, gdy wrażliwość na opóźnienie pierwszego pakietu wymaga dłuższego buforowania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego cichy punkt końcowy znika z ACI po 15 minutach, mimo że jego łącze fizyczne pozostaje w stanie UP?',
          a: 'B1-B2: ACI usuwa nieaktywne lokalne punkty końcowe po 900 sekundach domyślnie, jeśli nie wysyłają ruchu i nie odpowiadają na sondy ARP/ND przed wygaśnięciem. Szczegóły Senior: Przy 75% `localEpAgeIntvl` (`675s`) `epm` na `Node 114` bada bity trafień w ASIC; widząc zero ruchu wychodzącego, wysyła do trzech żądań ARP/ND. Jeśli host milczy lub blokuje ARP, `Node 114` usuwa EP po `900s` i wycofuje go z COOP na `ALPHA-SPINE-101/102`. Dopytanie: Jak najczyściej zabezpieczyć fizycznie statyczne urządzenie? Skonfigurować Static Endpoint (`fvStIp`) — nigdy dla VM z vMotion.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego domyślny timer Remote Endpoint Aging (300s) jest krótszy niż Local Endpoint Aging (900s)?',
          a: 'B1-B2: Wpisy zdalne to jedynie lokalne bufory wydajnościowe na innych przełącznikach leaf, więc ich szybsze wygasanie oszczędza pamięć ASIC bez utraty wiedzy w fabryce. Szczegóły Senior: Nawet gdy `Node 111` usunie `10.101.1.12` po `300s`, `Node 114` zachowuje autorytatywny wpis lokalny, a `ALPHA-SPINE-101/102` utrzymują wpis COOP przez `900s`. Gdy po 6 minutach pojawi się nowy pakiet, `Node 111` kieruje go do Spine Proxy Anycast TEP, a odpowiedź z `Node 114` od razu odtwarza bufor. Dopytanie: Dlaczego nie ustawiać `remoteEpAgeIntvl` powyżej `localEpAgeIntvl`? Zdalne przełączniki dłużej polegałyby na nieaktualnych PTEP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się dzieje, gdy BD ma `unicastRoute=no` (tylko L2), a cichy punkt końcowy wygasa?',
          a: 'B1-B2: Przy `unicastRoute=no` leaf nie może wysyłać sond L3 ARP z adresu SVI, więc wpisy czysto MAC opierają się wyłącznie na ruchu data-plane lub zewnętrznym rozgłaszaniu ARP. Szczegóły Senior: Bez bramy Anycast Gateway `epm` nie ma źródłowego IP do sondowania BD; gdy cichy MAC zniknie z COOP, `unkMacUcastAct=proxy` odrzuca przychodzące ramki L2 na spine, dopóki host nie nada ramki — dlatego w BD L2-only z cichymi urządzeniami często stosuje się `unkMacUcastAct=flood`. Dopytanie: Jaki kompromis niesie `unkMacUcastAct=flood`? Nieznany unicast zalewa GIPo na wszystkie leaf z tą BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego konfiguracja statycznych punktów końcowych (`fvStIp`) w celu obejścia wygasania cichych hostów jest niebezpieczna w EPG z integracją VMM lub dynamicznym vPC?',
          a: 'B1-B2: Statyczne EP na sztywno przypinają IP/MAC do konkretnego portu leaf i wyłączają dynamiczną mobilność, więc po vMotion maszyny ruch nadal trafia na stary port aż do ręcznego usunięcia wpisu. Szczegóły Senior: W `EPG-ERP-MFG` lub `EPG-APP` obiekt `fvStIp` blokuje wygasanie oraz ignoruje dynamiczne migracje GARP z `VCENTER-ALPHA-01`, tworząc czarną dziurę po migracji na żywo. Stosuj `fvStIp` wyłącznie dla fizycznie nieruchomych urządzeń (lub wydłuż `localEpAgeIntvl` / włącz `arpFlood=yes` tam, gdzie wymagana jest mobilność). Dopytanie: Jak odróżnić wpisy statyczne w `show endpoint`? Posiadają flagę `static`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obserwacja sond przy 75% oraz wygasania lokalnego vs zdalnego',
        objectives: [
          'Zweryfikować wartości domyślne `fvEpRetPol` i odpytywanie bezczynnych hostów lokalnych na `Node 114`.',
          'Rozróżnić wygaśnięcie `remoteEpAgeIntvl` (`300s`) od usunięcia `localEpAgeIntvl` (`900s`).'
        ],
        steps: [
          'Odpytaj `fvEpRetPol` na `APIC-ALPHA-01` i zidentyfikuj aktywną politykę w `BD-ERP-104`.',
          'Porównaj znaczniki czasu w `show system internal epm endpoint` na `Node 114` dla hosta bezczynnego i aktywnego.',
          'Potwierdź, że usunięcie wpisu zdalnego na `Node 111` nie kasuje lokalnego EP ani rekordu COOP na `Node 114`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-ep-movement-rogue-duplicate-ip
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-movement-rogue-duplicate-ip',
    {
      title: 'Мобільність кінцевих точок проти виявлення Rogue EP та флапінгу Duplicate IP (epLoopProtectPol, rogueEpContPol)',
      designBrief:
        'Розрізняйте коректну мобільність VMware vMotion, петлі L2 та конфлікти дублікатів IP на leaf-комутаторах EuroForge DC-ALPHA і безпечно налаштовуйте `epLoopProtectPol`, `rogueEpContPol` та `ipAgingPol`.',
      overview:
        'У динамічному ЦОД на кшталт EuroForge `DC-ALPHA` кінцеві точки легітимно переміщуються між `Node 111/112` і `Node 113/114` під час VMware ESXi vMotion. Проте для ASIC leaf-комутатора **штатний vMotion**, **зовнішня L2-петля (`MAC move`)** та **дублікат IP-адреси на двох серверах (`IP move`)** спершу виглядають однаково: уже вивчений MAC чи IP раптом зʼявляється на іншому порту або віддаленому TEP. ACI захищає фабрику трьома механізмами: **EP Loop Protection (`epLoopProtectPol`)**, **Rogue Endpoint Control (`rogueEpContPol`)** та **IP Aging (`ipAgingPol`)**, які потребують точного тюнінгу, щоб не заморозити легітимні кластерні VIP.',
      keyConcepts: [
        {
          term: 'Легітимна мобільність EP (переміщення MAC + IP із Bounce)',
          detail: 'Під час чистого vMotion `App-01` (`10.102.1.21`) з `Node 111/112` на `Node 113` ESXi надсилає RARP/GARP на `Node 113` `Eth1/20`. `Node 113` вивчає MAC+IP локально, публікує оновлення в COOP, а старий leaf створює Bounce Entry (`B`). Кількість переміщень = `1`, тож жодні захисні блокування не спрацьовують.'
        },
        {
          term: 'EP Loop Protection (`epLoopProtectPol`) та частота переміщень у BD',
          detail: '`epLoopProtectPol` (`port-disable` або `bd-learn-disable`) відстежує швидкість стрибків EP між портами (наприклад, `4` переміщення за `180с`). Коли некерований комутатор поза `Node 113` утворює петлю, політика може вимкнути навчання в BD або перевести порт у `err-disable`.'
        },
        {
          term: 'Карантин Rogue Endpoint Control (`rogueEpContPol`)',
          detail: 'У `epControlP` (`rogueEpContPol`) фіксуються надмірні переміщення MAC або IP (наприклад, `6` разів за `30с`, утримання `1800с`). При спрацюванні ACI **заморожує** проблемний MAC/IP (`rogue` flag, fault `F2958`/`F3482`), відкидаючи нові оновлення до очищення чи завершення таймера.'
        },
        {
          term: 'Флапінг Duplicate IP проти Active/Active VIP балансувальників',
          detail: 'Якщо двом Linux-ВМ (`Node 111` та `Node 114`) випадково призначили `10.102.1.50` із різними MAC, ACI миттєво перемикає `/32` у COOP між `10.0.16.111` і `10.0.16.114`, розриваючи сесії та провокуючи карантин `rogueEpContPol`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця рішень: Мобільність проти Петлі проти Дубліката IP',
          detail:
            'Порівняння сигнатур переміщення в `DC-ALPHA`:\n```\n1) Healthy vMotion:        Same MAC + Same IP -> 1 move (Node 111 -> Node 113) + GARP -> Normal!\n2) External L2 Loop:       Same MAC bouncing between Eth1/5 & Eth1/6 rapidly -> epLoopProtectPol!\n3) Duplicate IP Conflict:  Same IP (10.102.1.50) oscillating between MAC-A (Node 111) & MAC-B (Node 114)\n                           -> COOP IP flapping -> rogueEpContPol freezes IP (rogue flag)!\n4) Multi-NIC / LB Probe:   IP moves frequently without real loop -> Disable ipLearning on BD or tune threshold.\n```'
        },
        {
          title: 'Політика IP Aging (`ipAgingPol`) для гігієни вторинних/застарілих IP',
          detail: 'За замовчуванням MAC може утримувати кілька вивчених IP, і поки MAC активний, старий вторинний IP не зникає. Увімкнення **`ipAgingPol`** (`System > System Settings > Endpoint Controls > IP Aging`) перевіряє кожен окремий IP на 75% утримання і прибирає осиротілі адреси без видалення основного MAC.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте всі сервіси з DSR, Microsoft NLB або кластерними VIP (і вимкніть `IP Data-plane Learning` на їхніх BD за потреби) **до** ввімкнення `rogueEpContPol` у `TEN-PRODUCTION`. Операційний ризик: агресивні пороги `rogueEpContPol` або `bd-learn-disable` у `epLoopProtectPol` можуть заморозити продакшн-VIP на 30 хвилин (`1800с`) або зупинити навчання в усьому Bridge Domain.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо `rogueEpContPol` помилково помістив у карантин продакшн-VIP (`rogue` flag), негайно зніміть карантин в APIC GUI (`Operational > Rogue Endpoints` -> Clear) або через CLI (`clear system internal epm endpoint ...`) і вимкніть `ipLearning` на відповідному BD перед повторним увімкненням глобального захисту.'
        }
      ],
      cliTitles: [
        'Перевірка політик Rogue EP, EP Loop Protection та IP Aging на APIC (Simulated evidence)',
        'Перевірка історії переміщень і статусу карантину Rogue на leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` показує активний стан `epLoopProtectP`, `epControlP` (`rogueEpContPol`) та `epIpAgingP`; при флапінгу дубліката `10.102.1.50` між `Node 111` та `Node 114` команда `show system internal epm endpoint` демонструє стрімке зростання лічильника переміщень і прапорець `rogue` разом із fault `F3482`/`F2958`.',
      comparisonTable: {
        title: 'Засоби контролю петель, Rogue EP та старіння IP в ACI',
        headers: ['Обʼєкт політики', 'Область дії', 'Умова спрацювання', 'Дія та застереження'],
        rows: [
          ['`epLoopProtectPol`', 'Вся фабрика (Access/BD)', 'Швидкі переміщення MAC між портами (`loopDetectIntvl`)', '`port-disable` або `bd-learn-disable`; обережно: `bd-learn-disable` блокує весь BD'],
          ['`rogueEpContPol` (`epControlP`)', 'Вся фабрика', 'Надмірні переміщення MAC або IP (`rogueEpDetectIntvl`)', 'Ізолює/заморожує конкретний MAC/IP (`rogue`); порт не вимикає'],
          ['`ipAgingPol` (`epIpAgingP`)', 'Вся фабрика', 'Окремий IP неактивний 75% локального утримання', 'Опитує й видаляє застарілі вторинні IP, зберігаючи активний MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти періодично потрапляють на невірний сервер за адресою 10.102.1.50, а потім обидва сервери стають недосяжними на 30 хвилин',
          causes: [
            'Два сервери (`Node 111` та `Node 114`) мають дублікат IP `10.102.1.50` із різними MAC, викликаючи стрибки IP у COOP на кожному пакеті.',
            'Після перевищення порогу `rogueEpContPol` ACI поміщає `10.102.1.50` у карантин (`rogue`) на `1800с`, блокуючи оновлення.'
          ],
          resolution: [
            'Перегляньте `show system internal epm event-history endpoint` на `Node 111` та `Node 114`, щоб зафіксувати обидва конкуруючі MAC та їхні інтерфейси.',
            'Виправте дублікат IP на ОС помилкового сервера, після чого зніміть карантин `rogue` в APIC/leaf для відновлення нормального вивчення.'
          ]
        },
        {
          symptom: 'Усі нові хости в BD-WEB-101 раптово перестали вивчатися на Node 113 після підключення лабораторного комутатора в Eth1/9',
          causes: [
            'Зовнішня L2-петля на `Eth1/9` активувала `epLoopProtectPol` у режимі `bd-learn-disable`, зупинивши вивчення MAC/IP у `BD-WEB-101` на `Node 113`.',
            'На `IPG-ACC-SINGLE` були відсутні `MCP` або Storm Control для попереднього блокування петлі.'
          ],
          resolution: [
            'Знайдіть і відключіть закільцьований комутатор на `Eth1/9`, перевірте `moquery -c faultInst` щодо `epLoopProtectP`/`MCP` і скиньте блокування навчання BD.',
            'Увімкніть `MCP` (`Miscabling Protocol`) і `Storm Control` на access IPG, а для loop protection надавайте перевагу `port-disable` замість `bd-learn-disable`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як за допомогою CLI ACI швидко відрізнити штатний VMware vMotion від конфлікту дубліката IP?',
          a: 'B1-B2: Здоровий vMotion одноразово переносить той самий MAC і IP з leaf A на leaf B, тоді як дублікат IP показує стрибки одного IP туди-сюди між двома різними MAC-адресами. Деталі Senior: Перегляд `show system internal epm event-history endpoint` на `Node 111` або `show coop internal info repo ep` на `ALPHA-SPINE-101` показує чистий vMotion як один перехід (`MAC 00:50:56:81:02:21`, `IP 10.102.1.21` із `10.0.16.111 -> 10.0.16.113`). Дублікат IP демонструє безперервне коливання `10.102.1.50` між `MAC-A` (`Node 111`) та `MAC-B` (`Node 114`), часто із fault `F3482`. Уточнення: Що буде, якщо клонували і MAC? Тоді `MAC+IP` стрибає між портами як L2-петля.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому операційна різниця між `epLoopProtectPol` (`bd-learn-disable`) та `rogueEpContPol`?',
          a: 'B1-B2: `epLoopProtectPol` може зупинити вивчення всього Bridge Domain або вимкнути порт при швидких переміщеннях, тоді як `rogueEpContPol` ізолює лише конкретний флапуючий MAC чи IP. Деталі Senior: В EuroForge `DC-ALPHA` опція `bd-learn-disable` має величезний радіус ураження, бо один закільцьований порт зупиняє вивчення нових серверів у всьому `BD-WEB-101` на цьому leaf. Натомість `rogueEpContPol` заморожує виключно проблемний `/32` IP або `/48` MAC (`rogue`), не зачіпаючи здорові хости. Уточнення: Чи слід вмикати `rogueEpContPol` наосліп? Ні — спершу перевірте DSR/NLB/HA VIP і вимкніть там `IP Data-plane Learning`.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Чому Cisco рекомендує вмикати `IP Aging` (`epIpAgingP`) разом із `Enforce Subnet Check` у продакшн-фабриках ACI?',
          a: 'B1-B2: `IP Aging` прибирає застарілі вторинні IP на активних MAC, а `Enforce Subnet Check` не допускає вивчення IP поза межами підмережі BD. Деталі Senior: Коли ВМ змінює IP без видалення старого, її MAC лишається активним, тож старий IP висів би в EP-таблиці до старіння самого MAC. `epIpAgingP` незалежно опитує кожен IP на 75% терміну, очищаючи зайві адреси. А `Enforce Subnet Check` гарантує, що жоден leaf не вивчить `/32` чи `/128` поза `fvSubnet` свого BD. Уточнення: Чи впливає `Enforce Subnet Check` на L2-комутацію? Ні, лише на вивчення IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як інженер повинен перевірити, чи перемикання кластерного фаєрвола (`FW-ALPHA-HA`) спричинило штатне переміщення, чи хибне спрацювання Rogue EP?',
          a: 'B1-B2: Перевірте `show system internal epm event-history endpoint` для VIP і фізичних MAC: штатне перемикання дає одне переміщення, тоді як проби split-brain між портами активують пороги Rogue EP. Деталі Senior: На `Node 111/112`, якщо відмова `FW-ALPHA-HA` переносить `10.10.250.10` один раз і стабілізується, лічильник переміщень лишається значно нижче порогу `rogueEpContPol` (`6` за `30с`). Якщо резервний вузол шле проби з `10.10.250.10` паралельно з активним, вимкнення `IP Data-plane Learning` на `BD-PBR-SVC` запобігає хибному флапінгу без відключення глобального `rogueEpContPol`. Уточнення: Який код помилки сповіщає про карантин Rogue? `F3482` / `F2958`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика флапінгу Duplicate IP проти мобільності vMotion',
        objectives: [
          'Відрізнити одиночний перехід vMotion від коливань дубліката IP в історії подій `epm`.',
          'Перевірити стан `epControlP` (`rogueEpContPol`) та `epIpAgingP` на `APIC-ALPHA-01`.'
        ],
        steps: [
          'Запитайте `epControlP`, `epLoopProtectP` та `epIpAgingP` через `moquery` на `APIC-ALPHA-01`.',
          'Проаналізуйте `show system internal epm endpoint` та `event-history` на `Node 111` для змодельованого дубліката IP.',
          'Зафіксуйте обидва конкуруючі MAC та інтерфейси перед очищенням карантину.'
        ]
      }
    },
    {
      title: 'Mobilność punktów końcowych vs wykrywanie Rogue EP oraz flapping Duplicate IP (epLoopProtectPol, rogueEpContPol)',
      designBrief:
        'Odróżnij prawidłową mobilność VMware vMotion od pętli L2 oraz konfliktów duplikatu IP na przełącznikach leaf w EuroForge DC-ALPHA i bezpiecznie dostrój `epLoopProtectPol`, `rogueEpContPol` oraz `ipAgingPol`.',
      overview:
        'W dynamicznym centrum danych EuroForge `DC-ALPHA` punkty końcowe legalnie migrują między `Node 111/112` i `Node 113/114` podczas VMware ESXi vMotion. Dla układu ASIC przełącznika leaf **poprawny vMotion**, **zewnętrzna pętla L2 (`MAC move`)** oraz **duplikat adresu IP na dwóch serwerach (`IP move`)** początkowo wyglądają identycznie: już znany MAC lub IP nagle pojawia się na innym porcie lub zdalnym TEP. ACI chroni fabrykę trzema mechanizmami: **EP Loop Protection (`epLoopProtectPol`)**, **Rogue Endpoint Control (`rogueEpContPol`)** oraz **IP Aging (`ipAgingPol`)**, które wymagają świadomego dostrojenia, aby nie zamrozić produkcyjnych klastrów VIP.',
      keyConcepts: [
        {
          term: 'Legalna mobilność EP (migracja MAC + IP z wpisem Bounce)',
          detail: 'Podczas czystego vMotion `App-01` (`10.102.1.21`) z `Node 111/112` na `Node 113` ESXi wysyła RARP/GARP na `Node 113` `Eth1/20`. `Node 113` uczy się MAC+IP lokalnie, publikuje zmianę do COOP, a stary leaf zamienia wpis w Bounce Entry (`B`). Liczba migracji = `1`, więc żadna blokada pętli nie reaguje.'
        },
        {
          term: 'EP Loop Protection (`epLoopProtectPol`) i częstotliwość migracji w BD',
          detail: '`epLoopProtectPol` (`port-disable` lub `bd-learn-disable`) monitoruje szybkość przeskoków EP między portami (np. `4` przeskoki w `180s`). Gdy niezarządzany switch poza `Node 113` utworzy pętlę, polityka może zablokować naukę w BD lub wyłączyć port (`err-disable`).'
        },
        {
          term: 'Kwarantanna Rogue Endpoint Control (`rogueEpContPol`)',
          detail: 'Polityka `rogueEpContPol` w `epControlP` wykrywa nadmierne migracje MAC lub IP (np. `6` przeskoków w `30s`, blokada `1800s`). Po wyzwoleniu ACI **zamraża** problematyczny MAC/IP (flaga `rogue`, alarm `F2958`/`F3482`), ignorując nowe aktualizacje do czasu wygaśnięcia lub ręcznego oczyszczenia.'
        },
        {
          term: 'Flapping Duplicate IP vs klastry VIP Active/Active',
          detail: 'Jeśli dwie maszyny Linux (`Node 111` i `Node 114`) otrzymają ten sam IP `10.102.1.50` z różnymi MAC, ACI nieustannie przełącza `/32` w COOP między `10.0.16.111` a `10.0.16.114`, zrywając sesje i wywołując kwarantannę `rogueEpContPol`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz decyzyjna: Mobilność vs Pętla vs Duplikat IP',
          detail:
            'Porównanie sygnatur migracji w `DC-ALPHA`:\n```\n1) Healthy vMotion:        Same MAC + Same IP -> 1 move (Node 111 -> Node 113) + GARP -> Normal!\n2) External L2 Loop:       Same MAC bouncing between Eth1/5 & Eth1/6 rapidly -> epLoopProtectPol!\n3) Duplicate IP Conflict:  Same IP (10.102.1.50) oscillating between MAC-A (Node 111) & MAC-B (Node 114)\n                           -> COOP IP flapping -> rogueEpContPol freezes IP (rogue flag)!\n4) Multi-NIC / LB Probe:   IP moves frequently without real loop -> Disable ipLearning on BD or tune threshold.\n```'
        },
        {
          title: 'Polityka IP Aging (`ipAgingPol`) dla higieny starych/dodatkowych adresów IP',
          detail: 'Domyślnie jeden MAC może utrzymywać wiele nauczonych IP, a nieużywany adres dodatkowy trwa tak długo, jak aktywny jest sam MAC. Włączenie **`ipAgingPol`** (`System > System Settings > Endpoint Controls > IP Aging`) odpytuje każdy IP przy 75% retencji, usuwając osierocone adresy bez kasowania MAC.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zinwentaryzuj obciążenia DSR, Microsoft NLB i klastrowe VIP (oraz wyłącz `IP Data-plane Learning` w ich BD w razie potrzeby) **przed** aktywacją `rogueEpContPol` w `TEN-PRODUCTION`. Ryzyko operacyjne: zbyt czułe progi `rogueEpContPol` lub `bd-learn-disable` w `epLoopProtectPol` potrafią zamrozić produkcyjny VIP na 30 minut (`1800s`) albo wstrzymać naukę nowych hostów w całej Bridge Domain.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): jeśli `rogueEpContPol` omyłkowo podda kwarantannie produkcyjny VIP (flaga `rogue`), natychmiast wyczyść stan rogue w GUI APIC (`Operational > Rogue Endpoints` -> Clear) lub CLI (`clear system internal epm endpoint ...`) i wyłącz `ipLearning` na danej BD przed ponownym włączeniem ochrony globalnej.'
        }
      ],
      cliTitles: [
        'Inspekcja polityk Rogue EP, EP Loop Protection i IP Aging na APIC (Simulated evidence)',
        'Sprawdzenie historii migracji i stanu kwarantanny Rogue na leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza konfigurację `epLoopProtectP`, `epControlP` (`rogueEpContPol`) i `epIpAgingP`; podczas flappingu duplikatu `10.102.1.50` między `Node 111` a `Node 114` `show system internal epm endpoint` pokazuje szybko rosnący licznik migracji oraz flagę `rogue` z błędem `F3482`/`F2958`.',
      comparisonTable: {
        title: 'Mechanizmy ochrony przed pętlami, Rogue EP i wygasania IP w ACI',
        headers: ['Obiekt polityki', 'Zakres', 'Warunek wyzwolenia', 'Akcja i przestroga'],
        rows: [
          ['`epLoopProtectPol`', 'Cała fabryka (Access/BD)', 'Szybkie przeskoki MAC między portami (`loopDetectIntvl`)', '`port-disable` lub `bd-learn-disable`; uwaga: `bd-learn-disable` blokuje całą BD'],
          ['`rogueEpContPol` (`epControlP`)', 'Cała fabryka', 'Nadmierne migracje MAC lub IP (`rogueEpDetectIntvl`)', 'Kwarantanna/zamrożenie konkretnego MAC/IP (`rogue`); nie wyłącza portu'],
          ['`ipAgingPol` (`epIpAgingP`)', 'Cała fabryka', 'Pojedynczy IP nieaktywny przez 75% retencji lokalnej', 'Odpytuje i usuwa stare dodatkowe IP przy zachowaniu aktywnego MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci trafiają losowo na błędny serwer pod 10.102.1.50, po czym oba serwery stają się nieosiągalne na 30 minut',
          causes: [
            'Dwa serwery (`Node 111` i `Node 114`) używają duplikatu IP `10.102.1.50` z różnymi MAC, wywołując przeskoki w COOP przy każdym pakiecie.',
            'Po przekroczeniu progu `rogueEpContPol` ACI obejmuje `10.102.1.50` kwarantanną (`rogue`) na `1800s`, zamrażając aktualizacje.'
          ],
          resolution: [
            'Sprawdź `show system internal epm event-history endpoint` na `Node 111` i `Node 114`, aby zidentyfikować oba konkurujące MAC i ich porty fizyczne.',
            'Napraw zduplikowany adres IP w systemie błędnej maszyny, a następnie wyczyść kwarantannę `rogue` na APIC/leafach.'
          ]
        },
        {
          symptom: 'Wszystkie nowe hosty w BD-WEB-101 przestają się uczyć na Node 113 po wpięciu przełącznika testowego do Eth1/9',
          causes: [
            'Zewnętrzna pętla L2 na `Eth1/9` wyzwoliła `epLoopProtectPol` w trybie `bd-learn-disable`, blokując naukę MAC/IP w `BD-WEB-101` na `Node 113`.',
            'Brakowało `MCP` lub Storm Control na `IPG-ACC-SINGLE`.'
          ],
          resolution: [
            'Zlokalizuj i odłącz zapętlony przełącznik na `Eth1/9`, sprawdź `moquery -c faultInst` pod kątem `epLoopProtectP`/`MCP` i zwolnij blokadę nauki BD.',
            'Włącz `MCP` (`Miscabling Protocol`) oraz `Storm Control` na profilach dostępowych i preferuj `port-disable` zamiast `bd-learn-disable`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak w CLI ACI szybko odróżnić prawidłowy VMware vMotion od konfliktu duplikatu IP?',
          a: 'B1-B2: Prawidłowy vMotion przenosi ten sam MAC i IP dokładnie raz z leaf A na leaf B, natomiast duplikat IP powoduje nieustanne skakanie jednego IP między dwoma różnymi adresami MAC. Szczegóły Senior: `show system internal epm event-history endpoint` na `Node 111` lub `show coop internal info repo ep` na `ALPHA-SPINE-101` pokazuje czysty vMotion jako pojedyncze przejście (`MAC 00:50:56:81:02:21`, `IP 10.102.1.21` z `10.0.16.111 -> 10.0.16.113`). Duplikat IP oscyluje na `10.102.1.50` między `MAC-A` (`Node 111`) a `MAC-B` (`Node 114`), często z błędem `F3482`. Dopytanie: A jeśli sklonowano także MAC? Wtedy `MAC+IP` skacze między portami identycznie jak pętla L2.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica operacyjna między `epLoopProtectPol` (`bd-learn-disable`) a `rogueEpContPol`?',
          a: 'B1-B2: `epLoopProtectPol` może zablokować naukę w całej Bridge Domain lub wyłączyć port przy szybkich przeskokach, podczas gdy `rogueEpContPol` izoluje wyłącznie konkretny niestabilny MAC lub IP. Szczegóły Senior: W EuroForge `DC-ALPHA` opcja `bd-learn-disable` ma ogromny promień rażenia, bo jeden zapętlony port zatrzymuje naukę wszystkich nowych serwerów w `BD-WEB-101` na tym przełączniku. `rogueEpContPol` zamraża wyłącznie problemowy `/32` IP lub `/48` MAC (`rogue`), nie dotykając zdrowych hostów. Dopytanie: Czy włączać `rogueEpContPol` bez przygotowania? Nie — najpierw sprawdź VIP-y DSR/NLB/HA i wyłącz tam `IP Data-plane Learning`.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Dlaczego Cisco zaleca włączenie `IP Aging` (`epIpAgingP`) razem z `Enforce Subnet Check` w produkcyjnych fabrykach ACI?',
          a: 'B1-B2: `IP Aging` usuwa stare dodatkowe adresy IP przypisane do aktywnych MAC, a `Enforce Subnet Check` całkowicie blokuje naukę IP spoza podsieci BD. Szczegóły Senior: Gdy VM zmieni IP bez usunięcia starego adresu, jej MAC pozostaje aktywny, więc stary IP wisiałby w tablicy EP aż do wygaśnięcia MAC. `epIpAgingP` osobno sonduje każdy IP przy 75% retencji i sprząta zbędne wpisy. Natomiast `Enforce Subnet Check` wymusza odrzucanie nauki `/32` i `/128` spoza `fvSubnet` w skali całej fabryki. Dopytanie: Czy `Enforce Subnet Check` blokuje przełączanie L2? Nie, dotyczy wyłącznie nauki IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak inżynier powinien zweryfikować, czy przełączenie klastrowej zapory (`FW-ALPHA-HA`) wywołało prawidłową migrację, czy fałszywy alarm Rogue EP?',
          a: 'B1-B2: Sprawdź `show system internal epm event-history endpoint` dla VIP i fizycznych MAC: poprawne przełączenie to jedna zmiana lokalizacji, natomiast sondy split-brain między dwoma portami wyzwalają progi Rogue EP. Szczegóły Senior: Na `Node 111/112`, jeśli failover `FW-ALPHA-HA` przenosi `10.10.250.10` jednorazowo i stabilizuje stan, licznik migracji pozostaje poniżej progu `rogueEpContPol` (`6` w `30s`). Gdy jednostka standby wysyła pakiety z `10.10.250.10` równolegle z aktywną, wyłączenie `IP Data-plane Learning` w `BD-PBR-SVC` zapobiega fałszywym skokom IP bez wyłączania globalnego `rogueEpContPol`. Dopytanie: Jaki kod błędu sygnalizuje kwarantannę Rogue? `F3482` / `F2958`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnozowanie flappingu Duplicate IP vs mobilności vMotion',
        objectives: [
          'Odróżnić pojedynczą migrację vMotion od oscylacji duplikatu IP w historii zdarzeń `epm`.',
          'Zweryfikować stan polityk `epControlP` (`rogueEpContPol`) oraz `epIpAgingP` na `APIC-ALPHA-01`.'
        ],
        steps: [
          'Odpytaj `epControlP`, `epLoopProtectP` oraz `epIpAgingP` poprzez `moquery` na `APIC-ALPHA-01`.',
          'Przejrzyj `show system internal epm endpoint` i `event-history` na `Node 111` dla symulowanego duplikatu IP.',
          'Zidentyfikuj oba konkurujące MAC oraz interfejsy przed wyczyszczeniem kwarantanny.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-ep-arp-ndp-proxy-gleaning
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-arp-ndp-proxy-gleaning',
    {
      title: 'ARP та IPv6 Neighbor Discovery в ACI (Hardware Proxy за ARP Flooding Off -> тригер Glean проти режиму Flood)',
      designBrief:
        'Простежте точні кроки control plane та апаратного proxy для IPv4 ARP та IPv6 Neighbor Discovery (NS/NA) у режимах `arpFlood=no` та `arpFlood=yes` у Bridge Domain EuroForge.',
      overview:
        'У традиційній L2-комутації кожен ARP Request (`FF:FF:FF:FF:FF:FF`) та IPv6 Neighbor Solicitation (`FF02::1:FFxx:xxxx`) заливає всі транки у VLAN. Cisco ACI радикально оптимізує широкомовний трафік, коли **`ARP Flooding` вимкнено (`arpFlood=no`)** — це типове налаштування для `BD-WEB-101` (`10.101.1.1/24`): вхідний leaf перехоплює ARP Request, звертається до локальної EP-таблиці або **Spine COOP Proxy** і надсилає **інкапсульований у юнікаст ARP** безпосередньо на потрібний leaf, повністю приглушуючи флуд у фабриці. Лише коли цільового IP немає в COOP, виникає **ARP Gleaning** або відкидання — тому вибір між `arpFlood=no` та `arpFlood=yes` критичний для тихих L2-приладів.',
      keyConcepts: [
        {
          term: 'Обробка ARP Request за `ARP Flooding = Off` (`arpFlood=no`)',
          detail: 'Коли `Web-01` (`10.101.1.11`, `Node 113`) шукає по ARP `Web-02` (`10.101.1.12`, `Node 114`), `Node 113` перехоплює ARP Request. Якщо `10.101.1.12` відомий у COOP, запит через **Spine Proxy Anycast TEP** передається юнікастом виключно на `Node 114` (`10.0.16.114`).'
        },
        {
          term: 'Що стається при невідомому IP у COOP (поведінка `Glean`)',
          detail: 'Якщо `10.101.1.99` відсутній у COOP: для **L3-маршрутизованого пакета** через Anycast Gateway leaf/spine запускає **ARP Gleaning** (надсилає ARP Request у порти BD / GIPo `225.1.101.1`). Проте чистий **L2 ARP Request** до тихого невивченого хоста за `arpFlood=no` + `unkMacUcastAct=proxy` відкидається на spine!'
        },
        {
          term: 'Режим `ARP Flooding = On` (`arpFlood=yes`) через BD GIPo Multicast',
          detail: 'За ввімкненого `arpFlood=yes` `Node 113` інкапсулює широкомовні ARP Request у **групу GIPo** Bridge Domain (`225.1.101.1`), доставляючи їх на всі leaf із цим BD — це необхідно для мовчазних приладів, пар VRRP/HSRP або L2-only BD.'
        },
        {
          term: 'IPv6 Neighbor Discovery (NS/NA) та Solicited-Node Multicast',
          detail: 'IPv6 NS використовує multicast `33:33:ff:xx:xx:xx`. За `arpFlood=no` (`unicastRoute=yes`) ACI оптимізує ND через ND proxy/COOP (`/128`), приглушуючи флуд, тоді як `arpFlood=yes` розсилає NS через GIPo.'
        }
      ],
      architectureDetails: [
        {
          title: 'Просування ARP та IPv6 ND: `arpFlood=off` проти `arpFlood=on`',
          detail:
            'EuroForge `BD-WEB-101` (`arpFlood=no`) проти застарілого `BD-ERP-104` (`arpFlood=yes`):\n```\n[Case A: arpFlood=off, 10.101.1.12 Known in COOP]\n  Web-01 ARP Req (who-has 10.101.1.12) --> Node 113 --> iVXLAN Unicast to Spine Proxy TEP\n  --> Spine COOP Hit (10.101.1.12 -> 10.0.16.114) --> Unicast to Node 114 --> Web-02 only!\n\n[Case B: arpFlood=off, 10.101.1.99 Silent/Unknown in COOP]\n  - L2 ARP Req from Web-01 --> Spine COOP Miss --> DROPPED (if unkMacUcastAct=proxy)!\n  - L3 Packet to 10.101.1.99 --> Spine/Leaf Glean Trigger --> Leaf floods Glean ARP via GIPo!\n\n[Case C: arpFlood=on]\n  Web-01 ARP Req / IPv6 NS --> Node 113 --> iVXLAN GIPo (225.1.101.1) --> All BD Leaves.\n```'
        },
        {
          title: 'Поведінка GARP та сигналізація `Move` між leaf-комутаторами',
          detail: 'Gratuitous ARP (GARP) критичний для перемикання кластерів (`FW-ALPHA-HA` чи ESXi vMotion): отримавши GARP, `Node 114` миттєво оновлює локальну таблицю та COOP. Якщо зовнішні L2-сусіди поза ACI також повинні оновити власні ARP-кеші від GARP, вмикайте `arpFlood=yes`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед залишенням `arpFlood=no` та `unkMacUcastAct=proxy` перевірте наявність мовчазних приладів, кластерів із GARP чи L2-only BD (`unicastRoute=no`). Операційний ризик: ввімкнення `arpFlood=yes` на великому BD (4 000+ хостів) без Storm Control підсилює ARP-шторми, а `arpFlood=no` на L2-only BD із тихими хостами блокує початкове виявлення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перемикання `fvBD.arpFlood="yes"` на проблемному BD (`BD-ERP-104`) виконується без розриву активних сесій і миттєво відновлює L2 ARP для тихих хостів. Для повернення назад встановіть `arpFlood="no"`, переконавшись, що хости відповідають на L3 glean або статично привʼязані.'
        }
      ],
      cliTitles: [
        'Перевірка ARP Flooding, Unicast Routing та GIPo на APIC і leaf (Simulated evidence)',
        'Інспекція записів IPv6 Neighbor Discovery в EP-таблиці ACI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує для `BD-WEB-101` `arpFlood=no`, `unkMacUcastAct=proxy` та GIPo `225.1.101.1`; `show policy-map interface control-plane` показує лічильники `glean` без втрат у черзі, а `show endpoint` відображає вивчені IPv4/IPv6-хости.',
      comparisonTable: {
        title: 'Поведінка ARP та IPv6 ND в ACI: `arpFlood=no` проти `arpFlood=yes`',
        headers: ['Сценарій', '`arpFlood=no` + `unkMacUcastAct=proxy`', '`arpFlood=yes`'],
        rows: [
          ['ARP до відомого локального/COOP хоста', 'Юнікаст через Spine COOP Proxy на цільовий leaf (без флуду)', 'Флуд через GIPo multicast на всі leaf цього BD'],
          ['ARP до невідомого тихого хоста (L2)', 'Промах Spine COOP відкидає ARP Request', 'Флуд через GIPo; тихий хост отримує ARP і може відповісти'],
          ['L3-пакет до невідомого IP хоста', 'Запускає Spine/Leaf ARP Glean через GIPo (під CoPP)', 'Запускає ARP Glean / флуд ARP через GIPo'],
          ['GARP при перемиканні кластера', 'Оновлює COOP/leaf EP; зовнішні L2-сусіди можуть пропустити GARP', 'Оновлює COOP + розсилає GARP усім L2-сусідам у BD'],
          ['Широкомовне навантаження в фабриці', 'Мінімальне (ідеально для великих маршрутизованих BD)', 'Вище (рекомендовано для L2-only BD або HA-кластерів)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два сервери в одному BD (BD-ERP-104) не бачать один одного через ARP, доки інженер не пінгує обидва з Anycast Gateway',
          causes: [
            '`BD-ERP-104` має `arpFlood=no` та `unkMacUcastAct=proxy`, а один сервер мовчав і вибув із COOP.',
            'L2 ARP Request не знайшов запису в Spine COOP і був відкинутий, тоді як ping із `10.104.1.1` запустив L3 ARP Glean по всьому BD.'
          ],
          resolution: [
            'Перевірте `show coop internal info repo ep` для тихого IP до виконання пінгу зі шлюзу.',
            'Увімкніть `arpFlood=yes` на `BD-ERP-104` (або використовуйте `unicastRoute=yes` з keepalive / static EP), щоб L2 ARP досягав тихих хостів.'
          ]
        },
        {
          symptom: 'Високе завантаження CPU або періодичні збої glean під час сканування підмережі BD-WEB-101',
          causes: [
            'Зовнішній сканер надсилає тисячі L3-пакетів на неіснуючі IP у `10.101.1.0/24`, спричиняючи масові перенаправлення ARP Glean на CPU.',
            'Обмежувач CoPP `glean` на leaf (`show policy-map interface control-plane`) відкидає надлишкові запити, затримуючи виявлення легітимних нових хостів.'
          ],
          resolution: [
            'Перевірте лічильники дропів класу `glean` у `show policy-map interface control-plane` на `ALPHA-LEAF-101..106`.',
            'Обмежте вхідний трафік L3Out на `EXTEPG-CORP-WAN` / `CON-WAN-TO-WEB` точними портами (`TCP/443`) замість широкого дозволу `unspecified`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому L2 ARP Request між двома хостами в одному BD може не пройти за `ARP Flooding = Off`, тоді як L3 ping зі шлюзу Anycast Gateway працює?',
          a: 'B1-B2: За `ARP Flooding` Off і `Hardware Proxy` On L2 ARP до невідомого хоста не знаходить запису в COOP і відкидається на spine, тоді як L3-пакет до невідомого IP запускає широкомовний ARP Glean. Деталі Senior: У `BD-WEB-101` (`arpFlood=no`, `unkMacUcastAct=proxy`), якщо `10.101.1.12` вибув із COOP, ARP Request від `10.101.1.11` прямує до Spine Proxy TEP і відкидається на промаху COOP. Натомість маршрутизований через `10.101.1.1` IP-пакет потрапляє на суміжність glean підмережі `10.101.1.0/24`, змушуючи CPU leaf розіслати Glean ARP через GIPo `225.1.101.1`, що пробуджує `10.101.1.12`. Уточнення: Що назавжди виправляє L2 ARP? Ввімкнення `arpFlood=yes` на цьому BD.',
          difficulty: 'Expert'
        },
        {
          q: 'Коли архітектор ACI повинен явно вмикати `arpFlood=yes` на Bridge Domain?',
          a: 'B1-B2: Вмикайте `arpFlood=yes` на суто L2 Bridge Domain, на BD із тихими приладами або там, де зовнішні кластери мають бачити GARP. Деталі Senior: Хоча нові BD типові з `arpFlood=no`, L2-only BD (`unicastRoute=no`) не мають SVI для L3 gleaning, а active/standby прилади (`FW-ALPHA-HA` чи кластерні БД) покладаються на широкомовний GARP для оновлення ARP-таблиць поза ACI. `arpFlood=yes` разом із `Storm Control` усуває тихі ARP-втрати. Уточнення: Чи впливає `arpFlood=yes` на невідомий L2 юнікаст? Ні, ним окремо керує `unkMacUcastAct` (`proxy` проти `flood`).',
          difficulty: 'Senior'
        },
        {
          q: 'Як ACI обробляє IPv6 Neighbor Discovery (NS/NA) порівняно з IPv4 ARP?',
          a: 'B1-B2: IPv6 використовує ICMPv6 Neighbor Solicitation/Advertisement на multicast solicited-node, який ACI оптимізує тими самими параметрами BD `arpFlood` і COOP proxy. Деталі Senior: Коли `arpFlood=no` і `unicastRoute=yes`, leaf перехоплюють NS до відомих `/128` EP і пересилають через Spine COOP Proxy замість флуду `FF02::1:FFxx:xxxx` по GIPo BD, тоді як невідомі адреси покладаються на ND gleaning під захистом CoPP. Уточнення: Що відбувається з IPv6 Privacy Extensions? Часта зміна `/128` збільшує оберти EP, роблячи `ipAgingPol` ще важливішою.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому ввімкнення `ARP Flooding = On` без Storm Control на великому мігрованому BD може дестабілізувати CPU leaf-комутаторів під час масового старту серверів?',
          a: 'B1-B2: Заливання широкомовних ARP на кожен leaf і порт у великому BD багаторазово підсилює трафік та змушує багато комутаторів і хостів одночасно обробляти зайві кадри ARP. Деталі Senior: В EuroForge `BD-WEB-101` параметр `arpFlood=no` тримає ARP суворо юнікастним через Spine COOP Proxy (`10.0.0.33`). Ввімкнення `arpFlood=yes` розсилає кожен ARP Request через GIPo `225.1.101.1` на всі leaf; за петлі чи шторму без вхідної політики `Storm Control` (`stormctrlIfPol`) передачі на CPU та дропи CoPP погіршують роботу сусідніх тенантів. Уточнення: Який тип порогу Storm Control слід застосовувати? Відсотковий (`1%–5%` broadcast/unknown-unicast) під швидкість лінку.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння приглушення ARP Proxy проти ARP Flooding у BD-WEB-101',
        objectives: [
          'Простежити, як `arpFlood=no` пересилає ARP-запити юнікастом через Spine COOP Proxy для відомого хоста.',
          'Запустити й перевірити захищений CoPP процес ARP Gleaning для невивченого IP.'
        ],
        steps: [
          'Перевірте `arpFlood=no` та `unkMacUcastAct=proxy` на `BD-WEB-101` через `moquery`.',
          'Очистьте `10.101.1.12` на `Node 114` і порівняйте L2 ARP з `10.101.1.11` проти L3 `iping` з `Node 111`.',
          'Перегляньте `show policy-map interface control-plane` на `Node 113`/`114` для перевірки лічильників `glean`.'
        ]
      }
    },
    {
      title: 'ARP i IPv6 Neighbor Discovery w ACI (Hardware Proxy przy ARP Flooding Off -> wyzwalacz Glean vs tryb Flood)',
      designBrief:
        'Prześledź dokładne kroki płaszczyzny sterowania i sprzętowego proxy dla IPv4 ARP oraz IPv6 Neighbor Discovery (NS/NA) w trybach `arpFlood=no` i `arpFlood=yes` w Bridge Domain EuroForge.',
      overview:
        'W klasycznym przełączaniu L2 każde żądanie ARP (`FF:FF:FF:FF:FF:FF`) oraz IPv6 Neighbor Solicitation (`FF02::1:FFxx:xxxx`) zalewa wszystkie trunki w sieci VLAN. Cisco ACI radykalnie ogranicza ruch rozgłoszeniowy przy **wyłączonym `ARP Flooding` (`arpFlood=no`)** — domyślnym w `BD-WEB-101` (`10.101.1.1/24`): wejściowy leaf przechwytuje ARP Request, sprawdza lokalną tablicę EP lub **Spine COOP Proxy** i wysyła **enkapsulowany w unicast ARP** bezpośrednio do docelowego leafa, eliminując rozgłaszanie w fabryce. Dopiero gdy docelowy IP nie istnieje w COOP, uruchamia się **ARP Gleaning** lub odrzucenie — dlatego rozróżnienie `arpFlood=no` vs `arpFlood=yes` jest kluczowe dla cichych urządzeń L2.',
      keyConcepts: [
        {
          term: 'Obsługa ARP Request przy `ARP Flooding = Off` (`arpFlood=no`)',
          detail: 'Gdy `Web-01` (`10.101.1.11`, `Node 113`) wysyła ARP o `Web-02` (`10.101.1.12`, `Node 114`), `Node 113` przechwytuje ARP Request. Jeśli `10.101.1.12` jest znany w COOP, zapytanie przez **Spine Proxy Anycast TEP** trafia unicastem wyłącznie na `Node 114` (`10.0.16.114`).'
        },
        {
          term: 'Co dzieje się przy nieznanym IP w COOP (zachowanie `Glean`)',
          detail: 'Jeśli `10.101.1.99` nie ma w COOP: dla **pakietu routowanego L3** przez Anycast Gateway leaf/spine wyzwala **ARP Gleaning** (wysyła ARP Request w porty BD / GIPo `225.1.101.1`). Jednak czyste **żądanie L2 ARP** do cichego hosta przy `arpFlood=no` + `unkMacUcastAct=proxy` zostaje odrzucone na spine!'
        },
        {
          term: 'Tryb `ARP Flooding = On` (`arpFlood=yes`) przez BD GIPo Multicast',
          detail: 'Włączenie `arpFlood=yes` powoduje enkapsulację rozgłoszeniowych ARP Request w **grupę GIPo** Bridge Domain (`225.1.101.1`), dostarczając je do wszystkich leaf hostujących tę BD — niezbędne dla cichych urządzeń, par VRRP/HSRP oraz BD L2-only.'
        },
        {
          term: 'IPv6 Neighbor Discovery (NS/NA) i Solicited-Node Multicast',
          detail: 'IPv6 NS korzysta z multicastu `33:33:ff:xx:xx:xx`. Przy `arpFlood=no` (`unicastRoute=yes`) ACI optymalizuje ND przez ND proxy/COOP (`/128`), tłumiąc rozgłaszanie, natomiast `arpFlood=yes` rozsyła NS przez GIPo.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przekazywanie ARP i IPv6 ND: `arpFlood=off` vs `arpFlood=on`',
          detail:
            'EuroForge `BD-WEB-101` (`arpFlood=no`) vs starsza `BD-ERP-104` (`arpFlood=yes`):\n```\n[Case A: arpFlood=off, 10.101.1.12 Known in COOP]\n  Web-01 ARP Req (who-has 10.101.1.12) --> Node 113 --> iVXLAN Unicast to Spine Proxy TEP\n  --> Spine COOP Hit (10.101.1.12 -> 10.0.16.114) --> Unicast to Node 114 --> Web-02 only!\n\n[Case B: arpFlood=off, 10.101.1.99 Silent/Unknown in COOP]\n  - L2 ARP Req from Web-01 --> Spine COOP Miss --> DROPPED (if unkMacUcastAct=proxy)!\n  - L3 Packet to 10.101.1.99 --> Spine/Leaf Glean Trigger --> Leaf floods Glean ARP via GIPo!\n\n[Case C: arpFlood=on]\n  Web-01 ARP Req / IPv6 NS --> Node 113 --> iVXLAN GIPo (225.1.101.1) --> All BD Leaves.\n```'
        },
        {
          title: 'Zachowanie GARP i sygnalizacja `Move` między przełącznikami leaf',
          detail: 'Gratuitous ARP (GARP) jest kluczowy przy przełączeniach HA (`FW-ALPHA-HA` lub ESXi vMotion): po odbiorze GARP `Node 114` natychmiast aktualizuje lokalną tablicę i COOP. Jeśli zewnętrzni sąsiedzi L2 spoza ACI również muszą odświeżyć tablice ARP z GARP, włącz `arpFlood=yes`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed pozostawieniem `arpFlood=no` i `unkMacUcastAct=proxy` zweryfikuj obecność cichych urządzeń, klastrów opartych na GARP i BD L2-only (`unicastRoute=no`). Ryzyko operacyjne: włączenie `arpFlood=yes` w dużej BD (4 000+ hostów) bez Storm Control potęguje burze ARP, a `arpFlood=no` w BD L2-only z cichymi hostami blokuje wstępne odkrywanie.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): ustawienie `fvBD.arpFlood="yes"` na problematycznej BD (`BD-ERP-104`) przebiega bez zrywania sesji i natychmiast przywraca L2 ARP dla cichych hostów. Aby cofnąć zmianę, ustaw `arpFlood="no"`, upewniając się wcześniej, że hosty odpowiadają na L3 glean lub mają statyczne wpisy EP.'
        }
      ],
      cliTitles: [
        'Sprawdzenie ARP Flooding, Unicast Routing i GIPo na APIC oraz leaf (Simulated evidence)',
        'Inspekcja wpisów IPv6 Neighbor Discovery w tablicy EP ACI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza w `BD-WEB-101` `arpFlood=no`, `unkMacUcastAct=proxy` oraz GIPo `225.1.101.1`; `show policy-map interface control-plane` wykazuje liczniki `glean` bez odrzuceń, a `show endpoint` wyświetla nauczone adresy IPv4/IPv6.',
      comparisonTable: {
        title: 'Zachowanie ARP i IPv6 ND w ACI: `arpFlood=no` vs `arpFlood=yes`',
        headers: ['Scenariusz', '`arpFlood=no` + `unkMacUcastAct=proxy`', '`arpFlood=yes`'],
        rows: [
          ['ARP do znanego hosta lokalnego/COOP', 'Unicast przez Spine COOP Proxy do docelowego leaf (zero zalewania)', 'Zalewanie przez GIPo multicast do wszystkich leaf w BD'],
          ['ARP do nieznanego cichego hosta (L2)', 'Chybienie Spine COOP odrzuca ARP Request', 'Zalewanie przez GIPo; cichy host otrzymuje ARP i odpowiada'],
          ['Pakiet L3 do nieznanego IP hosta', 'Wyzwala Spine/Leaf ARP Glean przez GIPo (limit CoPP)', 'Wyzwala ARP Glean / zalanie ARP przez GIPo'],
          ['GARP podczas przełączenia klastra', 'Aktualizuje COOP/leaf EP; zewnętrzni sąsiedzi L2 mogą nie zobaczyć GARP', 'Aktualizuje COOP + rozsyła GARP do wszystkich sąsiadów L2 w BD'],
          ['Narzut rozgłoszeń w fabryce', 'Minimalny (idealny dla dużych routowanych BD)', 'Wyższy (zalecany dla BD L2-only lub klastrów HA)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa serwery w tej samej BD (BD-ERP-104) nie mogą wykonać ARP do siebie nawzajem, dopóki inżynier nie wyśle pingu z Anycast Gateway',
          causes: [
            '`BD-ERP-104` ma `arpFlood=no` i `unkMacUcastAct=proxy`, a jeden z serwerów milczał i wygasł z COOP.',
            'Żądanie L2 ARP nie znalazło wpisu w Spine COOP i zostało odrzucone, natomiast ping z `10.104.1.1` wyzwolił L3 ARP Glean w całej BD.'
          ],
          resolution: [
            'Sprawdź `show coop internal info repo ep` dla cichego IP przed wykonaniem pingu z bramy.',
            'Włącz `arpFlood=yes` w `BD-ERP-104` (lub utrzymuj `unicastRoute=yes` z keepalive / static EP), aby L2 ARP docierał do cichych hostów.'
          ]
        },
        {
          symptom: 'Wysokie użycie CPU lub okresowe błędy glean podczas skanowania podsieci BD-WEB-101',
          causes: [
            'Zewnętrzny skaner wysyła tysiące pakietów L3 na nieużywane IP w `10.101.1.0/24`, powodując masowe przekierowania ARP Glean do CPU.',
            'Limiter CoPP `glean` na leaf (`show policy-map interface control-plane`) odrzuca nadmiarowe żądania, opóźniając odkrywanie nowych hostów.'
          ],
          resolution: [
            'Zweryfikuj liczniki odrzuceń klasy `glean` w `show policy-map interface control-plane` na `ALPHA-LEAF-101..106`.',
            'Ogranicz ruch przychodzący L3Out na `EXTEPG-CORP-WAN` / `CON-WAN-TO-WEB` do konkretnych portów (`TCP/443`) zamiast szerokiego `unspecified`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego żądanie L2 ARP między dwoma hostami w jednej BD może zawieść przy `ARP Flooding = Off`, podczas gdy ping L3 z Anycast Gateway działa?',
          a: 'B1-B2: Przy `ARP Flooding` Off i `Hardware Proxy` On zapytanie L2 ARP o nieznanego hosta chybia w COOP i ginie na spine, natomiast pakiet L3 do nieznanego IP wyzwala rozgłoszeniowy ARP Glean. Szczegóły Senior: W `BD-WEB-101` (`arpFlood=no`, `unkMacUcastAct=proxy`), jeśli `10.101.1.12` wygasł w COOP, ARP Request od `10.101.1.11` trafia do Spine Proxy TEP i jest odrzucany przy braku w COOP. Z kolei pakiet routowany przez `10.101.1.1` trafia w przyległość glean podsieci `10.101.1.0/24`, zmuszając CPU leafa do wysłania Glean ARP po GIPo `225.1.101.1`, co wybudza `10.101.1.12`. Dopytanie: Co na stałe naprawia L2 ARP? Włączenie `arpFlood=yes` w tej BD.',
          difficulty: 'Expert'
        },
        {
          q: 'Kiedy architekt ACI powinien jawnie włączyć `arpFlood=yes` w Bridge Domain?',
          a: 'B1-B2: Włącz `arpFlood=yes` w czystych BD warstwy L2, w BD z cichymi urządzeniami oraz tam, gdzie zewnętrzne klastry muszą widzieć GARP. Szczegóły Senior: Choć domyślne BD mają `arpFlood=no`, BD L2-only (`unicastRoute=no`) nie posiadają SVI do L3 gleaning, a pary active/standby (`FW-ALPHA-HA` czy klastrowe BD) polegają na rozgłaszanym GARP dla odświeżenia tablic ARP poza ACI. `arpFlood=yes` ze `Storm Control` zapobiega cichym zanikom ARP. Dopytanie: Czy `arpFlood=yes` zmienia obsługę nieznanego unicastu L2? Nie, steruje tym osobno `unkMacUcastAct` (`proxy` vs `flood`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak ACI obsługuje IPv6 Neighbor Discovery (NS/NA) w porównaniu z IPv4 ARP?',
          a: 'B1-B2: IPv6 używa ICMPv6 Neighbor Solicitation/Advertisement na adresie multicast solicited-node, który ACI optymalizuje tymi samymi parametrami BD `arpFlood` i COOP proxy. Szczegóły Senior: Przy `arpFlood=no` i `unicastRoute=yes` przełączniki leaf przechwytują komunikaty NS dla znanych `/128` EP i kierują je przez Spine COOP Proxy zamiast zalewać `FF02::1:FFxx:xxxx` po GIPo BD, a brakujące cele korzystają z ND gleaning chronionego przez CoPP. Dopytanie: Co z IPv6 Privacy Extensions? Częsta rotacja `/128` zwiększa zmienność EP, czyniąc `ipAgingPol` szczególnie ważną.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego włączenie `ARP Flooding = On` bez Storm Control w dużej zmigrowanej BD może zdestabilizować CPU przełączników leaf podczas masowego startu serwerów?',
          a: 'B1-B2: Rozgłaszanie ARP na każdy leaf i port w dużej BD potęguje ruch broadcast oraz zmusza wiele przełączników i hostów do jednoczesnego przetwarzania zbędnych ramek ARP. Szczegóły Senior: W EuroForge `BD-WEB-101` ustawienie `arpFlood=no` utrzymuje ARP jako unicast przez Spine COOP Proxy (`10.0.0.33`). Włączenie `arpFlood=yes` wysyła każdy ARP Request przez GIPo `225.1.101.1` na wszystkie leaf; przy błędnej karcie lub pętli bez wejściowej polityki `Storm Control` (`stormctrlIfPol`) przekierowania do CPU i odrzucenia CoPP pogarszają pracę sąsiednich dzierżawców. Dopytanie: Jaki próg Storm Control stosować? Procentowy (`1%–5%` broadcast/unknown-unicast) dopasowany do przepustowości łącza.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie tłumienia ARP Proxy vs ARP Flooding w BD-WEB-101',
        objectives: [
          'Zaobserwować, jak `arpFlood=no` wysyła zapytania ARP unicastem przez Spine COOP Proxy dla znanego hosta.',
          'Wyzwolić i zweryfikować chroniony przez CoPP proces ARP Gleaning dla nienauczonego IP.'
        ],
        steps: [
          'Potwierdź `arpFlood=no` i `unkMacUcastAct=proxy` w `BD-WEB-101` poprzez `moquery`.',
          'Wyczyść `10.101.1.12` na `Node 114` i przetestuj L2 ARP z `10.101.1.11` vs L3 `iping` z `Node 111`.',
          'Sprawdź `show policy-map interface control-plane` na `Node 113`/`114` pod kątem trafień klasy `glean`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-ep-unknown-unicast-proxy-vs-flood
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-unknown-unicast-proxy-vs-flood',
    {
      title: 'Обробка невідомого L2-юнікасту (Hardware Proxy через Spine COOP Anycast TEP проти Flood у BD та ризик дропів на Spine)',
      designBrief:
        'Порівняйте режими L2 Unknown Unicast `Hardware Proxy` (`unkMacUcastAct=proxy`) та `Flood` (`unkMacUcastAct=flood`) у Bridge Domain EuroForge, пояснивши лічильники дропів на Spine COOP та пастку тихих MAC-адрес.',
      overview:
        'У традиційному комутаторі кадр із невідомим у таблиці CAM MAC-адресатом заливається в усі порти VLAN, що створює загрози масштабування та безпеки. Cisco ACI вирішує це параметром Bridge Domain **L2 Unknown Unicast (`unkMacUcastAct`)**. У рекомендованому режимі **`Hardware Proxy` (`proxy`)** на `BD-WEB-101`, коли `Node 113` не знає MAC отримувача, він інкапсулює L2-кадр на **Spine Proxy MAC Anycast TEP** (`10.0.0.32`). Якщо `ALPHA-SPINE-101` знаходить MAC у COOP, кадр іде на потрібний leaf; за **промаху COOP** spine **відкидає кадр**, захищаючи фабрику від штормів, але створюючи пастку для тихих L2-приладів.',
      keyConcepts: [
        {
          term: 'Hardware Proxy (`unkMacUcastAct=proxy`) через Spine Proxy MAC TEP',
          detail: 'У режимі `proxy` вхідний leaf при невідомому MAC призначення (`00:50:56:81:01:99`) надсилає iVXLAN-кадр (`BD VNID 16056421`, `sclass 16386`) на Spine Proxy MAC Anycast TEP замість групи GIPo. За збігу в COOP spine переінкапсулює кадр виключно на TEP цільового leaf (`10.0.16.114`).'
        },
        {
          term: 'Ризик дропу на Spine при промаху COOP (`unkMacUcastAct=proxy`)',
          detail: 'Оскільки режим Spine Proxy свідомо не заливає невідомий L2-юнікаст, промах COOP на `ALPHA-SPINE-101` призводить до **тихого апаратного дропу** на spine. На відміну від L3-промаху (який запускає ARP Glean), L2-промах **не** пробуджує тихий MAC.'
        },
        {
          term: 'Режим Flood (`unkMacUcastAct=flood`) через BD GIPo Multicast',
          detail: 'Параметр `unkMacUcastAct=flood` змушує leaf інкапсулювати невідомий L2-юнікаст у групу GIPo (`225.1.101.1`), заливаючи його на всі leaf із `BD-WEB-101`. Цільовий leaf доставляє кадр тихому MAC, а після відповіді обидва leaf вивчають адресу.'
        },
        {
          term: 'Взаємодія з `arpFlood` та трафіком Multi-Pod/Multi-Site',
          detail: 'Навіть за `unkMacUcastAct=proxy` прапорець `arpFlood=yes` усе одно заливає ARP через GIPo; і навпаки, `unkMacUcastAct=flood` не вмикає ARP flooding при `arpFlood=no`. На розтягнутих Multi-Pod/Multi-Site BD режим `flood` споживає смугу IPN/ISN для BUM-трафіку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шлях невідомого L2-юнікасту: `proxy` проти `flood` в EuroForge DC-ALPHA',
          detail:
            'L2-кадр на невідомий MAC призначення `00:50:56:81:01:99` (`BD-WEB-101`):\n```\n[Node 113] LST MAC Miss!\n   |\n   +--> Mode A: unkMacUcastAct=proxy (Default)\n   |      Node 113 --[Outer Dst: Spine Proxy MAC TEP 10.0.0.32]--> ALPHA-SPINE-101\n   |      - COOP Hit (00:50:56:81:01:99 -> 10.0.16.114) --> Unicast to Node 114\n   |      - COOP Miss (Host silent / aged out)           --> DROPPED AT SPINE!\n   |\n   +--> Mode B: unkMacUcastAct=flood\n          Node 113 --[Outer Dst: BD GIPo 225.1.101.1]--> All Leaves with BD-WEB-101\n          - Delivered out BD ports; silent host receives & learns when replying.\n```'
        },
        {
          title: 'Чому L2-only BD та Microsoft NLB Unicast потребують `Flood`',
          detail: 'Microsoft NLB у режимі Unicast навмисно не використовує свій кластерний MAC як джерело, а пасивні L2-прилади в `unicastRoute=no` не можуть бути розбуджені L3-глінінгом. Для таких BD необхідний `unkMacUcastAct=flood` (часто разом з `arpFlood=yes`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте, чи є в BD тихі резервні NIC, NLB Unicast або L2-only мости (`unicastRoute=no`), перш ніж залишати `unkMacUcastAct=proxy`. Операційний ризик: ввімкнення `unkMacUcastAct=flood` у динамічних або Multi-Site розтягнутих BD навантажує всі leaf та ISN/IPN постійним заливанням невідомого юнікасту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо `unkMacUcastAct=proxy` на `BD-ERP-104` блокує тихі L2-прилади або кластери NLB, поверніть `fvBD.unkMacUcastAct` на `"flood"` через GUI/REST APIC. Якщо ж `flood` спричиняє надмірну реплікацію GIPo під час шторму, перемкніть назад на `"proxy"` і додайте `fvStIp` або Storm Control.'
        }
      ],
      cliTitles: [
        'Перевірка режиму Unknown Unicast на BD та лічильників дропів Spine COOP (Simulated evidence)',
        'Перевірка групи GIPo Multicast та розгортання BD на leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `unkMacUcastAct=proxy` і `multiDstPktAct=bd-flood` на `BD-WEB-101`; `show coop internal info repo ep` виявляє відсутність `0050.5681.0199` у COOP, пояснюючи дропи на spine, а `overlay-1` IGMP/PIM підтверджує GIPo `225.1.101.1`.',
      comparisonTable: {
        title: 'Невідомий L2-юнікаст в ACI: Hardware Proxy проти Flood у BD',
        headers: ['Параметр', 'Hardware Proxy (`unkMacUcastAct=proxy`)', 'Flood (`unkMacUcastAct=flood`)'],
        rows: [
          ['Інкапсуляція при локальному промаху', 'Юнікаст iVXLAN на Spine Proxy MAC Anycast TEP', 'Мультикаст iVXLAN у BD GIPo (`225.x.x.x`)'],
          ['Поведінка при збігу в Spine COOP', 'Spine переінкапсулює на TEP точного leaf призначення', 'Не застосовується (вже розіслано через GIPo)'],
          ['Поведінка при промаху в Spine COOP', 'Тихо відкидається на spine (нуль L2-флуду)', 'Доставляється в усі порти BD до відповіді хоста'],
          ['Найкраще застосування', 'Типові маршрутизовані BD (`BD-WEB-101`, `BD-APP-102`)', 'L2-only BD (`unicastRoute=no`), NLB Unicast, тихі L2-прилади']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік застарілого L2-кластера в розтягнутому BD мовчки дропається на Spine 101/102 попри дійсні привʼязки EPG на обох leaf',
          causes: [
            'Кластер надсилає кадри на віртуальний MAC (`02:bf:ac:10:01:50`), який ніколи не фігурує як source MAC, тому COOP його не знає.',
            'Через `unkMacUcastAct=proxy` `Node 113` шле кадри на Spine Proxy MAC TEP, де COOP дає промах і дропає їх.'
          ],
          resolution: [
            'Перевірте через `show coop internal info repo ep` на `ALPHA-SPINE-101`, що віртуальний MAC відсутній.',
            'Налаштуйте `unkMacUcastAct=flood` на цьому окремому BD (або статичний MAC на порту) та привʼяжіть Storm Control.'
          ]
        },
        {
          symptom: 'Надмірний невідомий юнікаст насичує канали Multi-Site ISN між DC-ALPHA та DC-BETA',
          causes: [
            'На розтягнутому L2 Bridge Domain увімкнено `unkMacUcastAct=flood` за наявності асиметричного трафіку або старих MAC.',
            'Невідомий юнікаст реплікується через ISN (Ingress Replication BUM) на кожен віддалений сайт із цим BD.'
          ],
          resolution: [
            'Перевірте `unkMacUcastAct` на розтягнутому BD в NDO/APIC і оцініть перехід на `proxy`.',
            'Перемкніть BD на `unkMacUcastAct=proxy`, переконавшись, що тихі хости активні або привʼязані статично.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається на spine, коли `L2 Unknown Unicast` має значення `Hardware Proxy`, а цільовий MAC відсутній у COOP?',
          a: 'B1-B2: За `Hardware Proxy` spine відкидає пакет, якщо цільового MAC немає в базі COOP, замість того щоб заливати його в мережу. Деталі Senior: На `Node 113` промах L2 MAC спрямовує пакет на Spine Proxy MAC Anycast TEP (`10.0.0.32`). `ALPHA-SPINE-101` виконує пошук у COOP; якщо MAC зістарівся або належить тихому/NLB-хосту, COOP дає промах і дропає пакет на spine без запуску ARP Glean. Уточнення: Як це виправити для тихого L2-приладу? Змінити `unkMacUcastAct` на `flood` або додати статичний MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Cisco рекомендує `Hardware Proxy` + `ARP Flooding Off` для стандартних маршрутизованих BD на кшталт `BD-WEB-101`?',
          a: 'B1-B2: Це усуває зайвий широкомовний і невідомий юнікаст-флуд по фабриці та зберігає компактність таблиць ASIC. Деталі Senior: У 3-рівневому маршрутизованому середовищі (`BD-WEB-101` `10.101.1.1/24`) сервери спілкуються через Anycast Gateway MAC (`00:22:BD:F8:19:FF`) або виконують ARP до передачі даних. `Hardware Proxy` використовує базу COOP на spine для точної доставки навіть після старіння кешу leaf, не створюючи BUM-навантаження. Уточнення: Коли ця оптимізація шкодить? На L2-only BD або з тихими приладами, що ігнорують ARP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи впливає зміна `unkMacUcastAct` із `proxy` на `flood` на L3-маршрутизований трафік між `BD-WEB-101` та `BD-APP-102`?',
          a: 'B1-B2: Ні — `unkMacUcastAct` керує лише L2-кадрами з невідомим MAC у межах одного BD; між-BD трафік іде на Anycast Gateway MAC і використовує L3/glean логіку VRF. Деталі Senior: Пакети з `EPG-WEB` до `EPG-APP` приходять із `dst MAC = 00:22:BD:F8:19:FF`, тож вхідний leaf одразу виконує пошук у `VRF-PROD`, а не L2-пошук у BD. Невідомий IP у `BD-APP-102` прямує на Spine Proxy IPv4 TEP або викликає ARP Glean незалежно від `unkMacUcastAct`. Уточнення: Що керує невідомими L3-хостами? `unicastRoute=yes` і підмережі BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке призначення параметра BD `Multi-Destination Flooding` (`multiDstPktAct`) поряд із `unkMacUcastAct`?',
          a: 'B1-B2: `multiDstPktAct` визначає, як реальні широкомовні та мультикастові L2-кадри розсилаються всередині Bridge Domain (`bd-flood`, `encap-flood` або `drop`), окремо від невідомого юнікасту. Деталі Senior: Значення `bd-flood` заливає BUM по всіх інкапсуляціях у `BD-WEB-101` через GIPo `225.1.101.1`, тоді як `encap-flood` обмежує флуд суворо тією ж вхідною VLAN-інкапсуляцією (корисно при обʼєднанні старих VLAN в один BD), а `drop` повністю блокує BUM. Уточнення: Чи ламає `encap-flood` ARP між двома різними EPG в одному BD? Так — між-EPG ARP між різними VLAN вимагає `bd-flood`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спостереження за дропами промаху Spine COOP проти GIPo Flooding у BD',
        objectives: [
          'Порівняти вибір Spine Proxy MAC TEP та BD GIPo multicast (`225.x.x.x`) на `Node 113`.',
          'Перевірити, як `show coop internal info repo ep` передбачає просування чи дроп за `unkMacUcastAct=proxy`.'
        ],
        steps: [
          'Перевірте `unkMacUcastAct` і `bcastP` (GIPo) для `BD-WEB-101` через `moquery`.',
          'Перевірте L2-кадр на невивчений MAC у режимі `proxy` та зафіксуйте промах COOP на `ALPHA-SPINE-101`.',
          'Перемкніть тестовий BD у `flood` і перевірте групу GIPo `225.x.x.x` у `overlay-1`.'
        ]
      }
    },
    {
      title: 'Obsługa nieznanego unicastu L2 (Hardware Proxy przez Spine COOP Anycast TEP vs Flood w BD i ryzyko odrzuceń na Spine)',
      designBrief:
        'Porównaj tryby L2 Unknown Unicast `Hardware Proxy` (`unkMacUcastAct=proxy`) i `Flood` (`unkMacUcastAct=flood`) w Bridge Domain EuroForge, wyjaśniając odrzucenia COOP na Spine oraz pułapkę cichych adresów MAC.',
      overview:
        'W klasycznym przełączniku ramka z nieznanym w tablicy CAM adresem MAC zalewa wszystkie porty VLAN, generując ryzyko skalowalności i bezpieczeństwa. Cisco ACI rozwiązuje to parametrem Bridge Domain **L2 Unknown Unicast (`unkMacUcastAct`)**. W zalecanym trybie **`Hardware Proxy` (`proxy`)** na `BD-WEB-101`, gdy `Node 113` nie zna docelowego MAC, enkapsuluje ramkę L2 na **Spine Proxy MAC Anycast TEP** (`10.0.0.32`). Jeśli `ALPHA-SPINE-101` odnajdzie MAC w COOP, kieruje ruch na właściwy leaf; przy **chybieniu COOP** spine **odrzuca ramkę**, chroniąc fabrykę przed burzami, ale tworząc pułapkę dla cichych urządzeń L2.',
      keyConcepts: [
        {
          term: 'Hardware Proxy (`unkMacUcastAct=proxy`) przez Spine Proxy MAC TEP',
          detail: 'W trybie `proxy` wejściowy leaf przy nieznanym docelowym MAC (`00:50:56:81:01:99`) wysyła ramkę iVXLAN (`BD VNID 16056421`, `sclass 16386`) na Spine Proxy MAC Anycast TEP zamiast grupy GIPo. Przy trafieniu w COOP spine przeenkapsulowuje ramkę wyłącznie na TEP docelowego leaf (`10.0.16.114`).'
        },
        {
          term: 'Ryzyko odrzucenia na Spine przy chybieniu COOP (`unkMacUcastAct=proxy`)',
          detail: 'Ponieważ tryb Spine Proxy celowo nie rozgłasza nieznanego unicastu L2, chybienie COOP na `ALPHA-SPINE-101` kończy się **cichym odrzuceniem sprzętowym** na spine. W odróżnieniu od chybienia L3 (wyzwalającego ARP Glean), chybienie L2 **nie** wybudza cichego MAC.'
        },
        {
          term: 'Tryb Flood (`unkMacUcastAct=flood`) przez BD GIPo Multicast',
          detail: 'Ustawienie `unkMacUcastAct=flood` kieruje nieznany unicast L2 do grupy GIPo (`225.1.101.1`), rozgłaszając ramkę na wszystkie leaf hostujące `BD-WEB-101`. Docelowy leaf dostarcza ruch do cichego MAC, a jego odpowiedź uczy oba przełączniki.'
        },
        {
          term: 'Interakcja z `arpFlood` oraz ruchem Multi-Pod/Multi-Site',
          detail: 'Nawet przy `unkMacUcastAct=proxy` flaga `arpFlood=yes` nadal rozgłasza ARP przez GIPo; odwrotnie, `unkMacUcastAct=flood` nie włącza zalewania ARP przy `arpFlood=no`. W rozciągniętych BD Multi-Pod/Multi-Site tryb `flood` obciąża łącza IPN/ISN ruchem BUM.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścieżka nieznanego unicastu L2: `proxy` vs `flood` w EuroForge DC-ALPHA',
          detail:
            'Ramka L2 na nieznany MAC docelowy `00:50:56:81:01:99` (`BD-WEB-101`):\n```\n[Node 113] LST MAC Miss!\n   |\n   +--> Mode A: unkMacUcastAct=proxy (Default)\n   |      Node 113 --[Outer Dst: Spine Proxy MAC TEP 10.0.0.32]--> ALPHA-SPINE-101\n   |      - COOP Hit (00:50:56:81:01:99 -> 10.0.16.114) --> Unicast to Node 114\n   |      - COOP Miss (Host silent / aged out)           --> DROPPED AT SPINE!\n   |\n   +--> Mode B: unkMacUcastAct=flood\n          Node 113 --[Outer Dst: BD GIPo 225.1.101.1]--> All Leaves with BD-WEB-101\n          - Delivered out BD ports; silent host receives & learns when replying.\n```'
        },
        {
          title: 'Dlaczego BD L2-only oraz Microsoft NLB Unicast wymagają `Flood`',
          detail: 'Microsoft NLB w trybie Unicast celowo nie nadaje swoim klastrowym MAC jako źródło, a pasywne urządzenia w `unicastRoute=no` nie reagują na L3 gleaning. Takie BD wymagają `unkMacUcastAct=flood` (często wraz z `arpFlood=yes`).'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj, czy w BD pracują ciche karty standby, NLB Unicast lub mosty L2-only (`unicastRoute=no`), zanim zastosujesz `unkMacUcastAct=proxy`. Ryzyko operacyjne: włączenie `unkMacUcastAct=flood` w BD o dużej rotacji lub rozciągniętych w Multi-Site obciąża wszystkie leaf oraz ISN/IPN ciągłym zalewaniem.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): jeśli `unkMacUcastAct=proxy` na `BD-ERP-104` blokuje ciche urządzenia L2 lub klastry NLB, przywróć `fvBD.unkMacUcastAct` na `"flood"` w GUI/REST APIC. Jeśli zaś `flood` powoduje nadmierną replikację GIPo podczas burzy, cofnij do `"proxy"` i dodaj `fvStIp` lub Storm Control.'
        }
      ],
      cliTitles: [
        'Sprawdzenie trybu Unknown Unicast BD i liczników odrzuceń Spine COOP (Simulated evidence)',
        'Weryfikacja grupy GIPo Multicast oraz zakresu wdrożenia BD na leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `unkMacUcastAct=proxy` i `multiDstPktAct=bd-flood` w `BD-WEB-101`; `show coop internal info repo ep` ujawnia brak `0050.5681.0199` w COOP (wyjaśniając odrzucenia na spine), a `overlay-1` IGMP/PIM potwierdza GIPo `225.1.101.1`.',
      comparisonTable: {
        title: 'Nieznany unicast L2 w ACI: Hardware Proxy vs Flood w BD',
        headers: ['Cecha', 'Hardware Proxy (`unkMacUcastAct=proxy`)', 'Flood (`unkMacUcastAct=flood`)'],
        rows: [
          ['Enkapsulacja przy chybieniu lokalnym', 'Unicast iVXLAN na Spine Proxy MAC Anycast TEP', 'Multicast iVXLAN do BD GIPo (`225.x.x.x`)'],
          ['Zachowanie przy trafieniu w COOP', 'Spine przeenkapsulowuje na TEP docelowego leaf', 'Nie dotyczy (ramka już rozesłana przez GIPo)'],
          ['Zachowanie przy chybieniu w COOP', 'Ciche odrzucenie na spine (zero zalewania L2)', 'Dostarczana na wszystkie porty BD do odpowiedzi hosta'],
          ['Najlepsze zastosowanie', 'Standardowe routowane BD (`BD-WEB-101`, `BD-APP-102`)', 'BD L2-only (`unicastRoute=no`), NLB Unicast, ciche urządzenia L2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch starszego klastra L2 w rozciągniętej BD ginie po cichu na Spine 101/102 mimo poprawnych powiązań EPG na obu leaf',
          causes: [
            'Klaster wysyła ramki na wirtualny MAC (`02:bf:ac:10:01:50`), który nigdy nie występuje jako source MAC, więc COOP go nie zna.',
            'Z powodu `unkMacUcastAct=proxy` `Node 113` kieruje ramki na Spine Proxy MAC TEP, gdzie COOP chybia i je odrzuca.'
          ],
          resolution: [
            'Potwierdź przez `show coop internal info repo ep` na `ALPHA-SPINE-101`, że wirtualnego MAC brakuje w COOP.',
            'Ustaw `unkMacUcastAct=flood` w tej dedykowanej BD (albo statyczny MAC na porcie) i podepnij Storm Control.'
          ]
        },
        {
          symptom: 'Nadmierny ruch unknown-unicast wysyca łącza Multi-Site ISN między DC-ALPHA a DC-BETA',
          causes: [
            'Rozciągnięta Bridge Domain L2 ma włączone `unkMacUcastAct=flood` przy asymetrycznym ruchu lub wygasłych MAC.',
            'Nieznany unicast zalewa ISN przez Ingress Replication (`bum`) do każdej zdalnej lokalizacji.'
          ],
          resolution: [
            'Sprawdź `unkMacUcastAct` dla rozciągniętej BD w NDO/APIC i zweryfikuj możliwość użycia trybu `proxy`.',
            'Przełącz BD na `unkMacUcastAct=proxy` po potwierdzeniu aktywności lub statycznego przypisania cichych hostów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się na spine, gdy `L2 Unknown Unicast` jest ustawiony na `Hardware Proxy`, a docelowy MAC nie istnieje w COOP?',
          a: 'B1-B2: W trybie `Hardware Proxy` spine odrzuca pakiet, jeśli docelowego MAC nie ma w bazie COOP, zamiast zalewać nim sieć. Szczegóły Senior: Na `Node 113` chybienie L2 MAC wysyła ramkę na Spine Proxy MAC Anycast TEP (`10.0.0.32`). `ALPHA-SPINE-101` przeszukuje COOP; jeśli MAC wygasł lub należy do cichego/NLB odbiorcy, COOP chybia i odrzuca pakiet na spine bez wyzwalania ARP Glean. Dopytanie: Jak to naprawić dla cichego urządzenia L2? Zmienić `unkMacUcastAct` na `flood` lub dodać statyczny wpis MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Cisco zaleca `Hardware Proxy` + `ARP Flooding Off` dla typowych routowanych BD takich jak `BD-WEB-101`?',
          a: 'B1-B2: Eliminuje to zbędny ruch rozgłoszeniowy i zalewanie nieznanego unicastu w fabryce, utrzymując szczupłe tablice ASIC. Szczegóły Senior: W routowanej topologii 3-warstwowej (`BD-WEB-101` `10.101.1.1/24`) serwery korzystają z Anycast Gateway MAC (`00:22:BD:F8:19:FF`) lub rozwiązują ARP przed transmisją. `Hardware Proxy` wykorzystuje bazę COOP na spine do precyzyjnego dostarczenia nawet po wygaśnięciu bufora leaf bez narzutu BUM. Dopytanie: Kiedy ta optymalizacja zawodzi? W BD L2-only oraz przy cichych urządzeniach ignorujących ARP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy zmiana `unkMacUcastAct` z `proxy` na `flood` wpływa na ruch routowany L3 między `BD-WEB-101` a `BD-APP-102`?',
          a: 'B1-B2: Nie — `unkMacUcastAct` steruje wyłącznie ramkami L2 o nieznanym MAC w ramach jednej BD; ruch między BD kierowany jest na Anycast Gateway MAC i podlega logice VRF L3/glean. Szczegóły Senior: Pakiety z `EPG-WEB` do `EPG-APP` mają `dst MAC = 00:22:BD:F8:19:FF`, więc wejściowy leaf od razu wykonuje wyszukiwanie w `VRF-PROD` zamiast tablicy MAC BD. Nieznany docelowy IP w `BD-APP-102` trafia na Spine Proxy IPv4 TEP lub uruchamia ARP Glean niezależnie od `unkMacUcastAct`. Dopytanie: Co steruje nieznanymi hostami L3? `unicastRoute=yes` oraz obecność podsieci BD.',
          difficulty: 'Senior'
        },
        {
          q: 'Do czego służy parametr BD `Multi-Destination Flooding` (`multiDstPktAct`) obok `unkMacUcastAct`?',
          a: 'B1-B2: `multiDstPktAct` określa sposób zalewania rzeczywistych ramek rozgłoszeniowych i multicastowych L2 w Bridge Domain (`bd-flood`, `encap-flood` lub `drop`), niezależnie od nieznanego unicastu. Szczegóły Senior: Ustawienie `bd-flood` rozsyła BUM po wszystkich enkapsulacjach `BD-WEB-101` przez GIPo `225.1.101.1`, `encap-flood` zawęża rozgłaszanie wyłącznie do tej samej wejściowej enkapsulacji VLAN (przydatne przy konsolidacji starszych VLAN), a `drop` całkowicie blokuje BUM w topologiach ścisłej izolacji. Dopytanie: Czy `encap-flood` psuje ARP między dwoma różnymi EPG w jednej BD? Tak — ARP między różnymi enkapsulacjami wymaga `bd-flood`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obserwacja odrzuceń Spine COOP vs zalewania BD GIPo',
        objectives: [
          'Porównać wybór Spine Proxy MAC TEP z multicastem BD GIPo (`225.x.x.x`) na `Node 113`.',
          'Zweryfikować, jak `show coop internal info repo ep` przewiduje przekazanie lub odrzucenie w trybie `unkMacUcastAct=proxy`.'
        ],
        steps: [
          'Sprawdź `unkMacUcastAct` i `bcastP` (GIPo) dla `BD-WEB-101` za pomocą `moquery`.',
          'Przetestuj ramkę L2 do nienauczonego MAC w trybie `proxy` i zaobserwuj chybienie COOP na `ALPHA-SPINE-101`.',
          'Przełącz testową BD na `flood` i zweryfikuj przynależność GIPo `225.x.x.x` w `overlay-1`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-ep-anycast-gw-sclass-hardware
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-anycast-gw-sclass-hardware',
    {
      title: 'Розподілений Anycast Gateway (00:22:BD:F8:19:FF), визначення sclass/dclass та апаратний конвеєр пошуку',
      designBrief:
        'Простежте точний конвеєр ASIC Nexus 9000 CloudScale: перетворення вхідної інкапсуляції в `sclass`, вибір L2 проти L3 Anycast Gateway, визначення `dclass`, перевірку TCAM `zoning-rule` та кодування заголовка iVXLAN.',
      overview:
        'Кожен leaf Cisco ACI підтримує **Distributed Anycast Gateway** для кожного розгорнутого на ньому SVI Bridge Domain із єдиною для фабрики віртуальною MAC-адресою — **`00:22:BD:F8:19:FF`** за замовчуванням — тож будь-який сервер у `BD-WEB-101` (`10.101.1.1/24`) використовує ідентичні IP та MAC шлюзу на `Node 111..116`. Всередині ASIC CloudScale просування і безпека розділені, але виконуються за один прохід: leaf визначає **`sclass` (Source `pcTag`)** із порту й інкапсуляції (або ESG/L3Out), знаходить **`dclass`**, перевіряє **`zoning-rule` TCAM** (`VRF VNID, sclass, dclass, filter`) і додає `sclass` у заголовок **iVXLAN** лише при виході на інший leaf.',
      keyConcepts: [
        {
          term: 'Повсюдний Anycast Gateway (`00:22:BD:F8:19:FF` та Pervasive SVI)',
          detail: 'Кожен leaf із розгорнутим EPG у `BD-WEB-101` (`10.101.1.1/24`) програмує `interface vlan` із MAC `00:22:BD:F8:19:FF`. Коли `Web-01` (`Node 113`) шле пакет на `App-01` (`10.102.1.21`), зовнішній MAC призначення дорівнює `00:22:BD:F8:19:FF`, тому **L3-маршрутизація відбувається миттєво на `Node 113`**.'
        },
        {
          term: 'Визначення `sclass` (інкапсуляція, IP-EPG, ESG та L3Out `EXTEPG`)',
          detail: 'На порту доступу (`Node 113` `Eth1/5`, `vlan-101`) ASIC зіставляє `(port, encap)` із `sclass 16386` (`EPG-WEB`). На прикордонному leaf L3Out (`Node 115`) `sclass` визначається через LPM для `EXTEPG-CORP-WAN` (`172.16.0.0/12` -> `pcTag 49154`).'
        },
        {
          term: 'Визначення `dclass` та оптимізація біта `Policy Applied (PA)`',
          detail: 'Якщо `App-01` (`10.102.1.21`) відомий на `Node 113`, `Node 113` знає `dclass 16387`, перевіряє `zoning-rule` (`16386 -> 16387`, `TCP/8443`) **на вході** та виставляє біт **`PA=1`** у iVXLAN, щоб `Node 114` не перевіряв контракт повторно. За відсутності `dclass` (холодний Spine Proxy) `Node 113` передає `PA=0` + `sclass=16386`, зобовʼязуючи **цільовий leaf `Node 114`** застосувати контракт!'
        },
        {
          term: 'Локальне просування на одному leaf проти між-leaf iVXLAN',
          detail: 'Коли і `Web-01`, і `App-01` підключені до `Node 113`, увесь L2/L3 пошук, TCAM `zoning-rule`, декремент TTL та перезапис MAC виконуються всередині ASIC `Node 113` — **без інкапсуляції iVXLAN і без проходження через Spine**!'
        }
      ],
      architectureDetails: [
        {
          title: 'Апаратний конвеєр CloudScale ASIC від входу до виходу',
          detail:
            'Покроковий конвеєр leaf-комутатора (`Node 113`):\n```\n1. Port+Encap Classification: (Eth1/5, vlan-101) -> BD-WEB-101 + sclass 16386 (EPG-WEB)\n2. Dst MAC Check:\n   - If Dst MAC != 00:22:BD:F8:19:FF -> L2 Bridge Lookup in BD-WEB-101 (VNID 16056421)\n   - If Dst MAC == 00:22:BD:F8:19:FF -> L3 Route Lookup in VRF-PROD (VNID 2818049)\n3. Destination Lookup & dclass:\n   - Known Local EP  -> dclass found -> TCAM zoning-rule -> Rewrite & Egress Local Port (NO Spine!)\n   - Known Remote EP -> dclass found -> TCAM zoning-rule -> iVXLAN (PA=1, sclass=16386, DstTEP)\n   - Unknown Remote  -> dclass missing -> iVXLAN (PA=0, sclass=16386, Spine Proxy TEP) -> Dest Leaf enforces!\n```'
        },
        {
          title: 'Діапазони `pcTag` для спільних сервісів (`Global` проти `Local`)',
          detail: 'ACI резервує спеціальні діапазони `pcTag`: глобальні/спільні класи (`1..16383`, наприклад `EPG-SHARED-DNS-AD` зі scope `global`) унікальні для всієї фабрики, щоб не конфліктувати між VRF, тоді як локальні `pcTag` (`16384..65535`) мають область дії `(VRF VNID, sclass, dclass)` у `show zoning-rule scope <vrf-vnid>`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що MAC `BD-WEB-101` (`00:22:BD:F8:19:FF`) ідентичний у всіх Pod/Site при розтягуванні L2, і перевірте напрямок політики `VRF-PROD`. Операційний ризик: зміна `fvBD.mac` у продакшні тимчасово обриває маршрутизацію до оновлення ARP на хостах, а надто широкі `0.0.0.0/0` у `EXTEPG` можуть спотворити класифікацію `sclass`/`dclass`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: не змінюйте `fvBD.mac` без технологічного вікна; при помилковій зміні негайно поверніть `00:22:BD:F8:19:FF` та оновіть ARP/GARP зі SVI (`clear ip arp` / `iping`). У разі регресії контрактів відкотіть зміни `vzBrCP` або `EXTEPG` зі знімка APIC та перевірте `show zoning-rule scope 2818049`.'
        }
      ],
      cliTitles: [
        'Перевірка MAC Anycast Gateway, sclass/pcTag EPG та TCAM zoning-rule на leaf (Simulated evidence)',
        'Перевірка біта Policy Applied (PA) та апаратних лічильників дропів на CloudScale ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface vlan 22` показує повсюдний MAC `0022.bdf8.19ff`; `show zoning-rule scope 2818049` відображає `srcEPG 16386` -> `dstEPG 16387` із правилом `permit` для `TCP/8443` і неявною забороною; `policy-mgr stats` фіксує спрацювання за `Rule ID`.',
      comparisonTable: {
        title: 'Точка застосування політики (`PA` біт) в апаратурі ACI за сценаріями',
        headers: ['Сценарій просування', 'Дія вхідного leaf (`Node 113`)', 'Біт iVXLAN `PA`', 'Дія вихідного leaf (`Node 114`)'],
        rows: [
          ['Відомий EP на тому ж leaf', 'Перевіряє `zoning-rule` (`sclass -> dclass`) і комутує локально', 'Н/З (без iVXLAN)', 'Н/З (той самий leaf)'],
          ['Відомий віддалений EP', 'Перевіряє `zoning-rule` (`sclass -> dclass`) на вході', '`PA=1` (Policy Applied)', 'Пропускає повторну перевірку; віддає в порт'],
          ['Холодний промах (Spine Proxy)', 'Не знає `dclass`; шле `sclass` на Spine Proxy', '`PA=0` (Not Applied)', 'Визначає `dclass` локально й застосовує `zoning-rule`!'],
          ['Вхід L3Out на Border Leaf', 'Визначає `EXTEPG` `sclass` через LPM; перевіряє, якщо `dclass` відомий', '`PA=1` або `PA=0`', 'Перевіряє на вихідному leaf щоразу при `PA=0`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери EPG-WEB (Node 113) не можуть встановити TCP/8443 до EPG-APP (Node 114) на першому пакеті після простою або падають непослідовно',
          causes: [
            'За відсутності `dclass` (`PA=0`) на `Node 113` перевірка контракту переноситься на `Node 114`; якщо на `Node 114` відсутній контракт (`On-Demand` або збій TCAM), `Node 114` дропає `PA=0` пакети.',
            'Слід звірити `show zoning-rule scope 2818049` на **обох** вузлах (`Node 113` і `Node 114`).'
          ],
          resolution: [
            'Порівняйте `show zoning-rule scope 2818049` на `Node 113` та `Node 114` для пари `16386 <-> 16387` (`TCP/8443`).',
            'Перевірте Deployment Immediacy та ємність TCAM (`moquery -c eqptcapacityPolUsage` / помилки `policyelem`).'
          ]
        },
        {
          symptom: 'Жоден хост у BD-WEB-101 не отримує ARP-відповіді від шлюзу 10.101.1.1 на Node 113 попри наявність підмережі в APIC',
          causes: [
            'Жоден EPG зі складу `BD-WEB-101` не розгорнутий на `Node 113` (`Immediate` або активний порт), тож SVI `10.101.1.1` не створено на цьому leaf.',
            'На `BD-WEB-101` вимкнено `unicastRoute=no`, що блокує створення SVI.'
          ],
          resolution: [
            'Виконайте `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` на `Node 113`, щоб перевірити наявність SVI `10.101.1.1`.',
            'Перевірте привʼязки `fvRsPathAtt` / VMM для `EPG-WEB` на `Node 113` і підтвердьте `unicastRoute=yes` на `BD-WEB-101`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ACI гарантує застосування контракту, коли вхідний leaf ще не знає цільової кінцевої точки (`dclass` невідомий)?',
          a: 'B1-B2: Вхідний leaf позначає пакет у iVXLAN бітом `Policy Applied = 0` та передає свій `sclass`, змушуючи цільовий leaf визначити `dclass` і перевірити контракт перед доставкою. Деталі Senior: На `Node 113`, якщо `App-01` (`10.102.1.21`) відсутній у віддаленому кеші, `Node 113` не знає `dclass 16387`. Він встановлює `sclass=16386` та `PA=0` у iVXLAN і шле кадр на Spine Proxy IPv4 TEP. `Node 114` локально знає `App-01` (`dclass=16387`), перевіряє `zoning-rule` для `16386 -> 16387` і дозволяє чи блокує пакет в ASIC. Уточнення: Що відбувається після відповіді `App-01`? `Node 113` вивчає `dclass=16387` і переходить на вхідну перевірку (`PA=1`).',
          difficulty: 'Expert'
        },
        {
          q: 'Чому MAC-адреса Anycast Gateway `00:22:BD:F8:19:FF` усуває проблеми асиметричної маршрутизації під час vMotion усередині VRF?',
          a: 'B1-B2: Оскільки кожен leaf має однаковий IP і MAC шлюзу, переміщена ВМ продовжує маршрутизувати трафік без повторного ARP для нової MAC-адреси роутера. Деталі Senior: Після vMotion `App-01` із `Node 111` на `Node 114` його таблиця ARP в ОС досі зіставляє `10.102.1.1 -> 00:22:BD:F8:19:FF`. `Node 114` уже обслуговує той самий повсюдний SVI, тому вихідні пакети миттєво маршрутизуються в `VRF-PROD` на `Node 114`. Уточнення: Коли треба змінювати `00:22:BD:F8:19:FF`? При L2-зʼєднанні двох незалежних фабрик ACI без Multi-Site (не рекомендовано), щоб уникнути колізії MAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Звідки береться `sclass`, коли два різні EPG ділять один Bridge Domain, і як leaf їх ізолює?',
          a: 'B1-B2: `sclass` визначається вхідним портом і VLAN-інкапсуляцією (або IP/ESG), а не Bridge Domain, тому два EPG в одному BD мають різні `sclass` і все одно потребують контракту. Деталі Senior: У `BD-APP-102` групи `EPG-APP` (`vlan-1102`, `sclass 16387`) та `EPG-APP-BATCH` (`vlan-1103`, `sclass 16391`) ділять підмережу `10.102.1.1/24`. Навіть для суто L2-кадрів між ними `Node 113` перевіряє `zoning-rule` (`VRF 2818049, 16387, 16391`) і блокує обмін без контракту. Уточнення: Чи потрібен контракт усередині одного EPG? Ні, якщо не ввімкнено `Intra-EPG Isolation`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому два leaf можуть показувати однакові теги `sclass`, але застосовувати різну поведінку дозволу/блокування в TCAM при помилковій конфігурації `Preferred Group` або `vzAny`?',
          a: 'B1-B2: `Preferred Group` і `vzAny` розгортаються в по-leaf записи TCAM `zoning-rule`, тому якщо EPG розгорнуто `On-Demand` або один leaf вичерпав TCAM, йому бракує правила дозволу, тоді як інший leaf пропускає трафік. Деталі Senior: На `ALPHA-LEAF-101` проти `ALPHA-LEAF-104` правила `vzAny` та винятки `Preferred Group` формують конкретні `Rule ID` у `show zoning-rule scope 2818049`. Завжди перевіряйте заповнення TCAM (`eqptcapacityPolUsage`) і `zoning-rule` на обох leaf за наявності `PA=0` чи асиметричних дропів. Уточнення: Як знайти конкретний `Rule ID` дропу? Зіставте `ACL_RULE_ID` з ELAM із `show zoning-rule`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування sclass/dclass, Anycast MAC та застосування PA-біта',
        objectives: [
          'Простежити програмування повсюдного шлюзу `00:22:BD:F8:19:FF` на `Node 111` та `Node 113`.',
          'Зіставити `EPG-WEB` (`16386`) та `EPG-APP` (`16387`) із записами TCAM `show zoning-rule`.'
        ],
        steps: [
          'Виконайте `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` на `Node 111` і `Node 113` для підтвердження однакових Anycast SVI.',
          'Дослідіть `show zoning-rule scope 2818049` та `show zoning-filter` на `Node 113`.',
          'Перевірте зростання лічильників `policy-mgr` для дозволеного `TCP/8443` та заблокованого `TCP/22`.'
        ]
      }
    },
    {
      title: 'Rozproszona brama Anycast Gateway (00:22:BD:F8:19:FF), wyznaczanie sclass/dclass i sprzętowy potok wyszukiwania',
      designBrief:
        'Prześledź dokładny potok ASIC Nexus 9000 CloudScale: mapowanie wejściowej enkapsulacji na `sclass`, wybór L2 vs L3 Anycast Gateway, wyznaczanie `dclass`, ewaluację TCAM `zoning-rule` oraz kodowanie nagłówka iVXLAN.',
      overview:
        'Każdy przełącznik leaf Cisco ACI utrzymuje **Distributed Anycast Gateway** dla każdego wdrożonego na nim SVI Bridge Domain, współdzieląc jeden wirtualny adres MAC w skali fabryki — domyślnie **`00:22:BD:F8:19:FF`** — dzięki czemu każdy serwer w `BD-WEB-101` (`10.101.1.1/24`) widzi identyczne IP i MAC bramy na `Node 111..116`. Wewnątrz układu ASIC CloudScale przekazywanie i polityka bezpieczeństwa są rozdzielone, lecz realizowane w jednym przejściu: leaf wyznacza **`sclass` (Source `pcTag`)** z portu i enkapsulacji (lub ESG/L3Out), ustala **`dclass`**, sprawdza **`zoning-rule` TCAM** (`VRF VNID, sclass, dclass, filter`), a tag `sclass` pakuje w nagłówek **iVXLAN** wyłącznie przy ruchu między przełącznikami leaf.',
      keyConcepts: [
        {
          term: 'Wszechobecna brama Anycast Gateway (`00:22:BD:F8:19:FF` i Pervasive SVI)',
          detail: 'Każdy leaf z wdrożonym EPG w `BD-WEB-101` (`10.101.1.1/24`) programuje `interface vlan` z adresem MAC `00:22:BD:F8:19:FF`. Gdy `Web-01` (`Node 113`) wysyła pakiet do `App-01` (`10.102.1.21`), docelowy MAC to `00:22:BD:F8:19:FF`, więc **routing L3 zachodzi natychmiast na `Node 113`**.'
        },
        {
          term: 'Wyznaczanie `sclass` (enkapsulacja wejściowa, IP-EPG, ESG i L3Out `EXTEPG`)',
          detail: 'Na porcie dostępowym (`Node 113` `Eth1/5`, `vlan-101`) ASIC mapuje `(port, encap)` na `sclass 16386` (`EPG-WEB`). Na Border Leaf L3Out (`Node 115`) `sclass` pochodzi z LPM dla `EXTEPG-CORP-WAN` (`172.16.0.0/12` -> `pcTag 49154`).'
        },
        {
          term: 'Wyznaczanie `dclass` oraz optymalizacja bitu `Policy Applied (PA)`',
          detail: 'Gdy `App-01` (`10.102.1.21`) jest znany na `Node 113`, `Node 113` zna `dclass 16387`, sprawdza `zoning-rule` (`16386 -> 16387`, `TCP/8443`) **na wejściu** i ustawia **`PA=1`** w iVXLAN, aby `Node 114` pominął powtórną kontrolę. Przy braku `dclass` (zimny Spine Proxy) `Node 113` wysyła `PA=0` + `sclass=16386`, zlecając egzekwowanie **docelowemu leafowi `Node 114`**!'
        },
        {
          term: 'Przekazywanie lokalne na jednym leaf vs iVXLAN między leafami',
          detail: 'Gdy zarówno `Web-01`, jak i `App-01` są na `Node 113`, całe wyszukiwanie L2/L3, kontrola TCAM `zoning-rule`, dekrementacja TTL i przepisanie MAC odbywają się w ASIC `Node 113` — **bez enkapsulacji iVXLAN i bez przejścia przez Spine**!'
        }
      ],
      architectureDetails: [
        {
          title: 'Sprzętowy potok CloudScale ASIC od wejścia do wyjścia',
          detail:
            'Krokowy potok przełącznika leaf (`Node 113`):\n```\n1. Port+Encap Classification: (Eth1/5, vlan-101) -> BD-WEB-101 + sclass 16386 (EPG-WEB)\n2. Dst MAC Check:\n   - If Dst MAC != 00:22:BD:F8:19:FF -> L2 Bridge Lookup in BD-WEB-101 (VNID 16056421)\n   - If Dst MAC == 00:22:BD:F8:19:FF -> L3 Route Lookup in VRF-PROD (VNID 2818049)\n3. Destination Lookup & dclass:\n   - Known Local EP  -> dclass found -> TCAM zoning-rule -> Rewrite & Egress Local Port (NO Spine!)\n   - Known Remote EP -> dclass found -> TCAM zoning-rule -> iVXLAN (PA=1, sclass=16386, DstTEP)\n   - Unknown Remote  -> dclass missing -> iVXLAN (PA=0, sclass=16386, Spine Proxy TEP) -> Dest Leaf enforces!\n```'
        },
        {
          title: 'Zakresy `pcTag` usług współdzielonych (`Global` vs `Local`)',
          detail: 'ACI rezerwuje oddzielne zakresy `pcTag`: klasy globalne/współdzielone (`1..16383`, np. `EPG-SHARED-DNS-AD` o zakresie `global`) są unikalne w całej fabryce, by nie kolidowały między VRF, natomiast lokalne `pcTag` (`16384..65535`) są przypisane do `(VRF VNID, sclass, dclass)` w `show zoning-rule scope <vrf-vnid>`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź, że MAC `BD-WEB-101` (`00:22:BD:F8:19:FF`) jest identyczny we wszystkich Pod/Site przy rozciągnięciu L2 oraz zweryfikuj kierunek egzekwowania w `VRF-PROD`. Ryzyko operacyjne: zmiana `fvBD.mac` na produkcji chwilowo zrywa ruch routowany do momentu odświeżenia ARP na hostach, a zbyt szerokie `0.0.0.0/0` w `EXTEPG` mogą zakłócić klasyfikację `sclass`/`dclass`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): nie zmieniaj `fvBD.mac` bez okna serwisowego; po błędnej zmianie natychmiast przywróć `00:22:BD:F8:19:FF` i odśwież ARP/GARP ze SVI (`clear ip arp` / `iping`). W razie regresji kontraktów wycofaj zmiany `vzBrCP` lub `EXTEPG` z migawki APIC i zweryfikuj `show zoning-rule scope 2818049`.'
        }
      ],
      cliTitles: [
        'Sprawdzenie MAC Anycast Gateway, sclass/pcTag EPG i TCAM zoning-rule na leaf (Simulated evidence)',
        'Weryfikacja bitu Policy Applied (PA) i liczników odrzuceń na CloudScale ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface vlan 22` wyświetla wspólny MAC `0022.bdf8.19ff`; `show zoning-rule scope 2818049` pokazuje `srcEPG 16386` -> `dstEPG 16387` z regułą `permit` dla `TCP/8443` i niejawnym `deny`; `policy-mgr stats` zlicza trafienia według `Rule ID`.',
      comparisonTable: {
        title: 'Punkt egzekwowania polityki (`PA` bit) w sprzęcie ACI według scenariusza',
        headers: ['Scenariusz przekazywania', 'Akcja wejściowego leaf (`Node 113`)', 'Bit iVXLAN `PA`', 'Akcja wyjściowego leaf (`Node 114`)'],
        rows: [
          ['Znany EP na tym samym leaf', 'Egzekwuje `zoning-rule` (`sclass -> dclass`) i przełącza lokalnie', 'Nd. (brak iVXLAN)', 'Nd. (ten sam leaf)'],
          ['Znany zdalny EP', 'Egzekwuje `zoning-rule` (`sclass -> dclass`) na wejściu', '`PA=1` (Policy Applied)', 'Pomija powtórną kontrolę; dostarcza na port'],
          ['Zimne chybienie (Spine Proxy)', 'Brak `dclass`; wysyła `sclass` na Spine Proxy', '`PA=0` (Not Applied)', 'Wyznacza `dclass` lokalnie i egzekwuje `zoning-rule`!'],
          ['Wejście L3Out na Border Leaf', 'Wyznacza `EXTEPG` `sclass` przez LPM; sprawdza, gdy `dclass` znany', '`PA=1` lub `PA=0`', 'Egzekwuje na docelowym leaf przy każdym `PA=0`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery EPG-WEB (Node 113) nie mogą nawiązać TCP/8443 do EPG-APP (Node 114) na pierwszym pakiecie po bezczynności lub giną niespójnie',
          causes: [
            'Przy braku `dclass` (`PA=0`) na `Node 113` egzekwowanie trafia na `Node 114`; jeśli `Node 114` nie ma reguł kontraktu (`On-Demand` lub problem TCAM), odrzuca pakiety `PA=0`.',
            'Należy porównać `show zoning-rule scope 2818049` na **obu** węzłach (`Node 113` i `Node 114`).'
          ],
          resolution: [
            'Porównaj `show zoning-rule scope 2818049` na `Node 113` i `Node 114` dla pary `16386 <-> 16387` (`TCP/8443`).',
            'Zweryfikuj Deployment Immediacy i zajętość TCAM (`moquery -c eqptcapacityPolUsage` / błędy `policyelem`).'
          ]
        },
        {
          symptom: 'Żaden host w BD-WEB-101 nie rozwiązuje ARP dla bramy 10.101.1.1 na Node 113 mimo skonfigurowanej podsieci w APIC',
          causes: [
            'Żaden EPG z `BD-WEB-101` nie został wdrożony na `Node 113` (`Immediate` lub aktywny port), więc SVI `10.101.1.1` nie został zaprogramowany.',
            'W `BD-WEB-101` wyłączono `unicastRoute=no`, co blokuje tworzenie SVI.'
          ],
          resolution: [
            'Sprawdź `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` na `Node 113`, czy istnieje SVI `10.101.1.1`.',
            'Zweryfikuj powiązania `fvRsPathAtt` / VMM dla `EPG-WEB` na `Node 113` i potwierdź `unicastRoute=yes` w `BD-WEB-101`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak ACI gwarantuje egzekwowanie kontraktu, gdy wejściowy leaf nie zna jeszcze docelowego punktu końcowego (`dclass` nieznany)?',
          a: 'B1-B2: Wejściowy leaf ustawia w iVXLAN bit `Policy Applied = 0` i przekazuje swój `sclass`, zmuszając docelowy leaf do wyznaczenia `dclass` oraz kontroli kontraktu przed dostarczeniem pakietu. Szczegóły Senior: Na `Node 113`, gdy `App-01` (`10.102.1.21`) brakuje w zdalnym buforze, `Node 113` nie zna `dclass 16387`. Ustawia `sclass=16386` i `PA=0` w iVXLAN i kieruje ruch na Spine Proxy IPv4 TEP. `Node 114` posiada `App-01` lokalnie (`dclass=16387`), sprawdza `zoning-rule` `16386 -> 16387` i przepuszcza lub blokuje pakiet w ASIC. Dopytanie: Co po odpowiedzi `App-01`? `Node 113` uczy się `dclass=16387` i przełącza na kontrolę wejściową (`PA=1`).',
          difficulty: 'Expert'
        },
        {
          q: 'Dlaczego adres MAC Anycast Gateway `00:22:BD:F8:19:FF` eliminuje problemy asymetrycznego routingu podczas vMotion wewnątrz VRF?',
          a: 'B1-B2: Ponieważ każdy leaf ma identyczny IP i MAC bramy, zmigrowana VM kontynuuje routing bez ponownego ARP o nowy MAC routera. Szczegóły Senior: Po vMotion `App-01` z `Node 111` na `Node 114` tablica ARP systemu gościa nadal mapuje `10.102.1.1 -> 00:22:BD:F8:19:FF`. `Node 114` już posiada ten sam SVI, więc pakiety wychodzące są natychmiast routowane w `VRF-PROD` na `Node 114`. Dopytanie: Kiedy trzeba zmienić `00:22:BD:F8:19:FF`? Przy łączeniu L2 dwóch niezależnych fabryk ACI bez Multi-Site (niezalecane), aby uniknąć kolizji MAC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Skąd pochodzi `sclass`, gdy dwie różne EPG współdzielą jedną Bridge Domain, i jak leaf utrzymuje ich izolację?',
          a: 'B1-B2: `sclass` wynika z wejściowego portu i enkapsulacji VLAN (lub dopasowania IP/ESG), a nie z Bridge Domain, więc dwie EPG w jednej BD mają różne `sclass` i nadal wymagają kontraktu. Szczegóły Senior: W `BD-APP-102` grupy `EPG-APP` (`vlan-1102`, `sclass 16387`) i `EPG-APP-BATCH` (`vlan-1103`, `sclass 16391`) dzielą podsieć `10.102.1.1/24`. Nawet dla czystych ramek L2 między nimi `Node 113` sprawdza `zoning-rule` (`VRF 2818049, 16387, 16391`) i blokuje ruch bez kontraktu. Dopytanie: Czy ruch wewnątrz jednej EPG wymaga kontraktu? Nie, chyba że włączono `Intra-EPG Isolation`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dwa przełączniki leaf mogą wykazywać identyczne tagi `sclass`, a mimo to inaczej egzekwować zezwolenie/odrzucenie w TCAM przy błędnym `Preferred Group` lub `vzAny`?',
          a: 'B1-B2: `Preferred Group` i `vzAny` rozwijają się do lokalnych wpisów TCAM `zoning-rule` na każdym leaf, więc jeśli EPG ma tryb `On-Demand` lub jeden leaf wyczerpał pamięć TCAM, brakuje mu reguły zezwalającej. Szczegóły Senior: Na `ALPHA-LEAF-101` vs `ALPHA-LEAF-104` reguły `vzAny` i wykluczenia `Preferred Group` generują konkretne `Rule ID` w `show zoning-rule scope 2818049`. Zawsze sprawdzaj zajętość TCAM (`eqptcapacityPolUsage`) oraz wpisy `zoning-rule` na obu leaf przy `PA=0` lub asymetrycznych stratach. Dopytanie: Jak wskazać dokładnie odrzucający `Rule ID`? Dopasuj `ACL_RULE_ID` z ELAM do `show zoning-rule`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie sclass/dclass, Anycast MAC i egzekwowania bitu PA',
        objectives: [
          'Prześledzić programowanie wszechobecnej bramy `00:22:BD:F8:19:FF` na `Node 111` i `Node 113`.',
          'Powiązać `EPG-WEB` (`16386`) i `EPG-APP` (`16387`) z wpisami TCAM `show zoning-rule`.'
        ],
        steps: [
          'Wykonaj `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` na `Node 111` i `Node 113`, potwierdzając identyczne Anycast SVI.',
          'Zbadaj `show zoning-rule scope 2818049` oraz `show zoning-filter` na `Node 113`.',
          'Sprawdź wzrost liczników `policy-mgr` po wysłaniu dozwolonego `TCP/8443` vs blokowanego `TCP/22`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-ep-walks-01-to-06-intravrf
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-walks-01-to-06-intravrf',
    {
      title: 'ACI Packet Walks #01–#06: Intra-VRF — той самий EPG, той самий BD між EPG та маршрутизація між BD (один Leaf проти різних Leaf)',
      designBrief:
        'Покроковий 15-вимірний розбір апаратного просування та iVXLAN (#01–#06) для L2-комутації та Anycast L3-маршрутизації всередині VRF на одному leaf (без spine) та між різними leaf EuroForge DC-ALPHA.',
      overview:
        'Досконале володіння просуванням Cisco ACI вимагає детермінованого простеження пакетів через кожен пошук ASIC та заголовок фабрики — особливо розуміння, **коли трафік лишається повністю на одному leaf (минаючи spine та iVXLAN)**, а **коли інкапсулюється через `ALPHA-SPINE-101/102`**. Проходження **#01–#06** охоплюють усі шість перестановок intra-VRF у `TEN-PRODUCTION` (`VRF-PROD` VNID `2818049`): L2 у межах одного EPG (локально проти обходу Spine Proxy проти Spine Proxy), між-EPG в одному Bridge Domain (`BD-APP-102`) та маршрутизацію між BD (`BD-WEB-101` -> `BD-APP-102`) через Distributed Anycast Gateway (`00:22:BD:F8:19:FF`).',
      keyConcepts: [
        {
          term: 'Локальне просування на одному Leaf (нуль проходжень через Spine)',
          detail: 'У проходженнях `#01`, `#03` та `#05` обидві кінцеві точки розміщені на `ALPHA-LEAF-103` (`Node 113`). ASIC CloudScale виконує класифікацію, L2/L3-пошук, TCAM `zoning-rule` і перезапис VLAN усередині `Node 113` — без інкапсуляції iVXLAN і **без проходження через Spine**.'
        },
        {
          term: 'Той самий EPG, різні Leaf: прямий шлях проти обходу Spine Proxy',
          detail: 'У проходженні `#02`, коли `Node 113` уже кешує `Web-02` (`10.101.1.12 -> PTEP 10.0.16.114`), `Node 113` інкапсулює iVXLAN безпосередньо на `10.0.16.114` (**Spine-Proxy-Bypass** — spine маршрутизує лише зовнішній TEP ECMP). До Spine Proxy TEP `10.0.0.32` трафік іде тільки за промаху кешу.'
        },
        {
          term: 'Застосування L2-контрактів між різними EPG в одному BD',
          detail: 'У проходженнях `#03` та `#04` (`EPG-APP` `16387` <-> `EPG-APP-BATCH` `16391` у `BD-APP-102`) пакети лишаються на рівні L2 (`dst MAC = 00:50:56:81:02:31`, TTL не змінюється), але ACI все одно перевіряє `zoning-rule` TCAM, бо `sclass != dclass`.'
        },
        {
          term: 'Маршрутизація між BD усередині VRF через Distributed Anycast Gateway',
          detail: 'У проходженнях `#05` та `#06` (`BD-WEB-101` -> `BD-APP-102`) `Web-01` адресує `00:22:BD:F8:19:FF`. `Node 113` маршрутизує у `VRF-PROD` на вході, зменшує TTL, перевіряє `CON-WEB-TO-APP` (`TCP/8443`) і пересилає локально (`#05`) або через iVXLAN із VRF VNID `2818049` (`#06`).'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #01 — Той самий EPG, той самий Leaf (локальна L2-комутація, без Spine)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-03` (`10.101.1.13`, `00:50:56:81:01:13`) на `Node 113` `Eth1/6`.',
            '3. **Access Encap**: IEEE 802.1Q `vlan-101` на обох портах `Eth1/5` та `Eth1/6`.',
            '4. **Ingress Classification (`sclass`)**: `(Eth1/5, vlan-101)` дає `sclass 16386`.',
            '5. **Source EPG/ESG**: `EPG-WEB` у `BD-WEB-101` (`VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: Локальний пошук LST на `Node 113` для `00:50:56:81:01:13` повертає `dclass 16386` (той самий EPG).',
            '7. **Routing VRF/LPM**: Пропущено (суто L2-кадр: `dst MAC != 00:22:BD:F8:19:FF`; TTL незмінний).',
            '8. **Policy Zoning Rule**: Дозвіл всередині EPG за замовчуванням (`16386 -> 16386`, якщо не ввімкнено Intra-EPG Isolation).',
            '9. **Forwarding Lookup**: Локальна L2-таблиця `BD-WEB-101` веде напряму в порт `Eth1/6`.',
            '10. **Fabric iVXLAN Encap**: **Обійдено** — локальне просування на одному leaf лишається в ASIC `Node 113` і **НЕ проходить через Spine**.',
            '11. **Dest Leaf Processing**: Той самий вузол (`Node 113`) знімає внутрішній BD VNID і тегує `vlan-101` на `Eth1/6`.',
            '12. **Egress Classification**: Локальний порт-VLAN `vlan-101` (`EPG-WEB`).',
            '13. **Return Path**: Симетрична локальна L2-комутація `Eth1/6 -> Eth1/5` на `Node 113` (без Spine).',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD mac 0050.5681.0113 detail` (прапорець `L` на `Eth1/6` `Node 113`).',
            '15. **Troubleshooting Decision**: Якщо трафік падає на одному leaf, перевірте `Intra-EPG Isolation`, захист порту/storm-control або статичну привʼязку `vlan-101` на `Eth1/6`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #02 — Той самий EPG, різні Leaf (прямий Leaf-to-Leaf проти Spine-Proxy-Bypass)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`) на `Node 114` `Eth1/5`.',
            '3. **Access Encap**: `vlan-101` на `Node 113` `Eth1/5` -> `vlan-101` на `Node 114` `Eth1/5`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` (коли `Web-02` у кеші `Node 113`) або невідомий при холодному промаху.',
            '7. **Routing VRF/LPM**: Пропущено (L2-кадр у межах `BD-WEB-101`).',
            '8. **Policy Zoning Rule**: Дозвіл Intra-EPG (`16386 -> 16386`).',
            '9. **Forwarding Lookup**: **Прямий Leaf-to-Leaf (Spine-Proxy-Bypass)** за наявності на `Node 113` віддаленого запису `00:50:56:81:01:12 -> 10.0.16.114`; або Spine Proxy MAC TEP `10.0.0.32` при холодному промаху.',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.114` [обхід COOP на Spine, маршрутизація лише underlay] або `10.0.0.32`, `VNID: 16056421`, `sclass: 16386`, `PA=1` якщо відомий).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює iVXLAN, вивчає/оновлює віддалений `Web-01 -> 10.0.16.113` і доставляє на `Eth1/5`.',
            '12. **Egress Classification**: Тегований `vlan-101` на `Node 114` `Eth1/5` (`EPG-WEB`).',
            '13. **Return Path**: Прямий iVXLAN `10.0.16.114 -> 10.0.16.113` через spine underlay ECMP (`Spine-Proxy-Bypassed`).',
            '14. **Expected Evidence Command**: `show endpoint mac 0050.5681.0112 detail` на `Node 113` (показує PTEP `10.0.16.114`) та `show coop internal info repo ep key 16056421 0050.5681.0112` на `ALPHA-SPINE-101`.',
            '15. **Troubleshooting Decision**: Якщо холодний старт падає, а теплий працює — перевірте синхронізацію COOP MAC на обох spine; якщо не працює прямий шлях — перевірте IS-IS `overlay-1` до `10.0.16.114`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #03 — Різні EPG, той самий BD, той самий Leaf (L2 між-EPG контракт, без Spine)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) на `Node 113` `Eth1/20`.',
            '2. **Dest EP**: `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`) на `Node 113` `Eth1/7`.',
            '3. **Access Encap**: `vlan-1102` (`EPG-APP`) на `Eth1/20`; `vlan-1103` (`EPG-APP-BATCH`) на `Eth1/7` (обидва в `BD-APP-102`).',
            '4. **Ingress Classification (`sclass`)**: `(Eth1/20, vlan-1102)` -> `sclass 16387`.',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102` `VNID 16056422`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: Локальний пошук `00:50:56:81:02:31` дає `dclass 16391` (`EPG-APP-BATCH`).',
            '7. **Routing VRF/LPM**: Пропущено (одна підмережа `10.102.1.0/24`, L2-комутація в `BD-APP-102`).',
            '8. **Policy Zoning Rule**: **Застосовується навіть на L2!** `Node 113` перевіряє `zoning-rule scope 2818049` (`16387 -> 16391`); без явного контракту трафік блокується.',
            '9. **Forwarding Lookup**: Локальна L2-таблиця BD веде `00:50:56:81:02:31` -> `Eth1/7`.',
            '10. **Fabric iVXLAN Encap**: **Обійдено** — локальна комутація на `Node 113` **НЕ проходить через Spine**.',
            '11. **Dest Leaf Processing**: Той самий `Node 113` змінює тег із `vlan-1102` на `vlan-1103` на `Eth1/7`.',
            '12. **Egress Classification**: `vlan-1103` (`EPG-APP-BATCH`).',
            '13. **Return Path**: Симетричний локальний L2 на `Node 113` (зворотний `zoning-rule` `16391 -> 16387`, без Spine).',
            '14. **Expected Evidence Command**: `show zoning-rule scope 2818049 | egrep "16387|16391"` на `Node 113`.',
            '15. **Troubleshooting Decision**: Втрата звʼязку між хостами однієї підмережі на одному leaf майже завжди вказує на відсутній контракт (`policyDrop`), а не на збій L2.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #04 — Різні EPG, той самий BD, віддалені Leaf (L2 між-leaf із контрактом)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) на `Node 111` `Po10`.',
            '2. **Dest EP**: `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`) на `Node 114` `Eth1/7`.',
            '3. **Access Encap**: `vlan-1102` на `Node 111`; `vlan-1103` на `Node 114` (спільний `BD-APP-102`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102` `VNID 16056422`).',
            '6. **Dest Class (`dclass`)**: `dclass 16391` при кешуванні на `Node 111`, інакше невідомий на першому пакеті.',
            '7. **Routing VRF/LPM**: Пропущено (L2-кадр у `BD-APP-102`).',
            '8. **Policy Zoning Rule**: `zoning-rule scope 2818049` (`16387 -> 16391`); на `Node 111` (`PA=1`) коли відомий `dclass`, або на `Node 114` (`PA=0`) при холодному Spine Proxy.',
            '9. **Forwarding Lookup**: Таблиця MAC `BD-APP-102` -> PTEP `10.0.16.114` (прямий) або Spine Proxy MAC TEP `10.0.0.32` (холодний промах).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.16.114` або `10.0.0.32`, `VNID: 16056422`, `sclass: 16387`, `PA=1/0`).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює; при `PA=0` перевіряє `16387 -> 16391` у TCAM; тегує `vlan-1103` на `Eth1/7`.',
            '12. **Egress Classification**: `vlan-1103` (`EPG-APP-BATCH`).',
            '13. **Return Path**: `Node 114` кешує `App-01 -> 10.0.16.111` (`dclass 16387`), перевіряє зворотне правило (`16391 -> 16387`) і шле прямий iVXLAN (`PA=1`).',
            '14. **Expected Evidence Command**: `show endpoint mac 0050.5681.0231 detail` + `show zoning-rule scope 2818049` на `Node 111` і `Node 114`.',
            '15. **Troubleshooting Decision**: Якщо зʼєднання не проходить лише з холодного старту (`PA=0`), шукайте відсутній контракт або `On-Demand` затримку на `Node 114`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #05 — Різні BD, той самий VRF, той самий Leaf (L3 Anycast маршрутизація, без Spine)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) на `Node 113` `Eth1/20`.',
            '3. **Access Encap**: `vlan-101` (`BD-WEB-101`) -> `vlan-1102` (`BD-APP-102`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: Локальна таблиця `/32` на `Node 113` дає для `10.102.1.21` -> `dclass 16387` (`EPG-APP`).',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` запускає L3-пошук у `VRF-PROD` (`10.102.1.21/32`); TTL зменшується на 1.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`zoning-rule scope 2818049`, `16386 -> 16387`, дозвіл `TCP/8443`).',
            '9. **Forwarding Lookup**: Суміжність хоста у `VRF-PROD` вказує прямо на локальний порт `Eth1/20` (`BD-APP-102`).',
            '10. **Fabric iVXLAN Encap**: **Обійдено** — локальна Anycast маршрутизація на одному leaf лишається в ASIC `Node 113` і **НЕ проходить через Spine**.',
            '11. **Dest Leaf Processing**: Той самий `Node 113` перезаписує `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:81:02:21`, тегує `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` на `Eth1/20` (`EPG-APP`).',
            '13. **Return Path**: Локальна L3 Anycast маршрутизація на `Node 113` (`10.102.1.21 -> 00:22:BD:F8:19:FF -> 10.101.1.11`, без Spine).',
            '14. **Expected Evidence Command**: `show ip route 10.102.1.21 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049` на `Node 113`.',
            '15. **Troubleshooting Decision**: Якщо не пінгується `10.101.1.1`, перевірте SVI `BD-WEB-101` на `Node 113`; якщо шлюз пінгується, але `TCP/8443` дропається — перевірте фільтри `CON-WEB-TO-APP`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #06 — Різні BD, той самий VRF, віддалені Leaf (L3 між-leaf iVXLAN маршрутизація)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `00:50:56:81:02:22`) на `Node 114` `Eth1/20`.',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` при кешуванні `10.102.1.22` на `Node 113`, інакше невідомий (шлях Spine Proxy).',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` запускає L3-пошук у `VRF-PROD` (`10.102.1.22/32` або `10.102.1.0/24` -> Spine Proxy IPv4 TEP); TTL зменшується на `Node 113`.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`scope 2818049`, `16386 -> 16387`, `TCP/8443`); на `Node 113` (`PA=1`) або `Node 114` (`PA=0`).',
            '9. **Forwarding Lookup**: Прямий PTEP `10.0.16.114` (кеш) або Spine Proxy IPv4 Anycast TEP `10.0.0.33` (промах).',
            '10. **Fabric iVXLAN Encap**: Між-leaf L3 iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.114` або `10.0.0.33`, **VRF VNID: `2818049`**, `sclass: 16386`, `PA=1/0`, inner `src MAC = 00:22:BD:F8:19:FF` або RMAC leaf).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює в `VRF-PROD`, перевіряє `zoning-rule` за `PA=0`, перезаписує `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:81:02:22`, тегує `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) у `Eth1/20`.',
            '13. **Return Path**: `Node 114` маршрутизує `10.102.1.22 -> 10.101.1.11` у `VRF-PROD` напряму через iVXLAN на `10.0.16.113` (`VNID 2818049`, `sclass 16387`, `PA=1`).',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.22 detail` на `Node 113` і `Node 114`.',
            '15. **Troubleshooting Decision**: Зверніть увагу, що L3 iVXLAN використовує **VRF VNID (`2818049`)** замість BD VNID — якщо між-leaf L3 падає при робочому L2, перевірте розгортання `VRF`/SVI та повсюдний маршрут `10.102.1.0/24` на `Node 113`.'
          ].join('\n')
        },
        {
          title: 'Передумови, операційні ризики та детермінований відкат',
          detail: 'Передумови: перед перевіркою intra-VRF проходжень підтвердьте `VRF-PROD` (`pcEnfPref: enforced`), підмережі BD (`10.101.1.1/24`, `10.102.1.1/24`) та фільтри (`TCP/8443`). Операційний ризик: перенесення EPG у спільний BD (`BD-APP-102`) без між-EPG контрактів миттєво блокує обмін усередині підмережі в TCAM. Відкат: відновіть відсутні привʼязки `vzBrCP` або тимчасово переведіть EPG у `Preferred Group` через знімок APIC.'
        }
      ],
      cliTitles: [
        'Перевірка локальних проти віддалених EP та VRF проти BD VNID (Simulated evidence)',
        'Перевірка правил zoning-rule та повсюдних підмереж intra-VRF на Node 113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrf` підтверджує VRF VNID `2818049` для `VRF-PROD`; локальні точки (`10.101.1.13`, `10.102.1.21`) мають локальні порти без тунельної інкапсуляції, тоді як віддалений `10.102.1.22` вказує на тунель `10.0.16.114` із правилом `PA=1` у `show zoning-rule scope 2818049`.',
      comparisonTable: {
        title: 'Зведена матриця: ACI Packet Walks #01–#06 (Intra-VRF)',
        headers: ['Проходження', 'Режим L2 / L3', 'Проходить Spine?', 'Використаний iVXLAN VNID', 'Перевіряється Contract TCAM?'],
        rows: [
          ['`#01` Той самий EPG, той самий Leaf', 'L2 Local', 'Ні (локальний ASIC)', 'Відсутній', 'Неявний дозвіл (якщо без Intra-EPG Isolation)'],
          ['`#02` Той самий EPG, різні Leaf', 'L2 Fabric', 'Так (Underlay / Proxy)', 'BD VNID `16056421`', 'Неявний дозвіл (`16386 -> 16386`)'],
          ['`#03` Різні EPG, один BD, один Leaf', 'L2 Local', 'Ні (локальний ASIC)', 'Відсутній', 'Так (`16387 -> 16391`)'],
          ['`#04` Різні EPG, один BD, різні Leaf', 'L2 Fabric', 'Так (Underlay / Proxy)', 'BD VNID `16056422`', 'Так (`16387 -> 16391`, `PA=1` або `0`)'],
          ['`#05` Різні BD, один VRF, один Leaf', 'L3 Local', 'Ні (локальний ASIC)', 'Відсутній', 'Так (`16386 -> 16387`, `TCP/8443`)'],
          ['`#06` Різні BD, один VRF, різні Leaf', 'L3 Fabric', 'Так (Underlay / Proxy)', 'VRF VNID `2818049`', 'Так (`16386 -> 16387`, `TCP/8443`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Walk #03 не працює між App-01 (10.102.1.21) і Batch-01 (10.102.1.31) на тому самому Node 113 попри спільну підмережу 10.102.1.0/24',
          causes: [
            'Обидва хости належать до різних EPG (`EPG-APP` проти `EPG-APP-BATCH`) у `BD-APP-102`, а `VRF-PROD` (`enforced`) вимагає контракт навіть для L2 між EPG.',
            'Інженери часто помилково вважають, що трафік в одному BD обходить контракти.'
          ],
          resolution: [
            'Переконайтеся через `show endpoint`, що `Node 113` призначив різні `sclass` (`16387` проти `16391`).',
            'Привʼяжіть явний контракт `vzBrCP` між `EPG-APP` та `EPG-APP-BATCH` (або обʼєднайте в один EPG) і перевірте `show zoning-rule scope 2818049`.'
          ]
        },
        {
          symptom: 'Walk #06 працює при ініціації з App-02 (Node 114) до Web-01 (Node 113), але падає на холодному старті з Web-01 до App-02',
          causes: [
            'При холодному старті від `Web-01` `Node 113` не знає `dclass` (`PA=0`) і передає перевірку на `Node 114`.',
            'Якщо на `Node 114` відсутній або затримався контракт `EPG-WEB` (`On-Demand`), `Node 114` дропає пакет із `PA=0`.'
          ],
          resolution: [
            'Порівняйте `show zoning-rule scope 2818049` на `Node 114` та `Node 113`.',
            'Переконайтеся, що фільтри та правила `VRF-PROD` присутні на всіх задіяних leaf (перевірте `Immediate` проти `On-Demand`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У проходженнях ACI Packet Walk #01 та #05 (один leaf) чи проходить трафік через spine або чи інкапсулюється він у iVXLAN?',
          a: 'B1-B2: Ні — як L2-комутація, так і L3 Anycast маршрутизація між точками одного leaf повністю виконуються локально в ASIC цього leaf без iVXLAN та без участі spine. Деталі Senior: На `ALPHA-LEAF-103` (`Node 113`) потік `Web-01 -> Web-03` (#01) комутується між `Eth1/5` і `Eth1/6`, а `Web-01 -> App-01` (#05) маршрутизується через `00:22:BD:F8:19:FF` у `VRF-PROD` усередині `Node 113` після перевірки `zoning-rule scope 2818049`. Spine залучається лише коли джерело й отримувач на різних leaf. Уточнення: Чи зменшується IP TTL при локальній L3-маршрутизації? Так, на 1.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка різниця в зовнішньому iVXLAN VNID між між-leaf L2-просуванням (Walk #04) та між-leaf L3-просуванням (Walk #06)?',
          a: 'B1-B2: Між-leaf L2 несе VNID Bridge Domain у заголовку iVXLAN, тоді як між-leaf L3 несе VNID VRF. Деталі Senior: У Walk #04 (`EPG-APP` до `EPG-APP-BATCH` у `BD-APP-102`) `Node 111` інкапсулює з VNID `BD-APP-102` (`16056422`), тож `Node 114` виконує L2 MAC-пошук у цьому BD. У Walk #06 (`BD-WEB-101` до `BD-APP-102`) `Node 113` уже маршрутизував пакет на вході й інкапсулює з VNID `VRF-PROD` (`2818049`), спрямовуючи `Node 114` у L3-таблицю `VRF-PROD`. Уточнення: Що містять внутрішні Ethernet MAC у Walk #06? Фабричну/Anycast перезаписану пару MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Walk #02 розрізняє "Spine-Proxy-Bypass" та "Spine Proxy", коли в обох випадках пакет фізично йде через spine-комутатор?',
          a: 'B1-B2: Кожен між-leaf пакет фізично проходить лінком через spine, але "Spine-Proxy-Bypass" означає, що вхідний leaf уже знає TEP цільового leaf і шле напряму туди, тому spine лише маршрутизує зовнішній IP без пошуку в базі COOP. Деталі Senior: Коли `Node 113` кешує `Web-02 -> 10.0.16.114`, зовнішній iVXLAN Dst IP дорівнює `10.0.16.114` — `ALPHA-SPINE-101/102` просто просувають його за IS-IS ECMP. Лише за промаху кешу встановлюється Spine Proxy Anycast TEP (`10.0.0.32`), змушуючи апаратуру spine шукати внутрішній MAC/IP у COOP. Уточнення: Як перевірити активність bypass? У `show endpoint` на `Node 113` видно `tunnel -> 10.0.16.114`.',
          difficulty: 'Expert'
        },
        {
          q: 'У Walk #03 (різні EPG, той самий BD, той самий Leaf) чому ACI все одно застосовує контракти до L2-кадрів однієї підмережі без участі L3-маршрутизації?',
          a: 'B1-B2: Бо ACI розділяє зони безпеки (`EPG` / `sclass`) та широкомовні L2-домени (`BD`), тож навіть кадри однієї підмережі між двома різними EPG проходять перевірку TCAM `zoning-rule`. Деталі Senior: Коли `App-01` (`EPG-APP`, `sclass 16387`) шле L2-кадр прямо на MAC `Batch-01` (`EPG-APP-BATCH`, `sclass 16391`) усередині `BD-APP-102` на `Node 113`, `Node 113` не зменшує TTL, але перевіряє `zoning-rule scope 2818049` (`16387 -> 16391`) перед локальною комутацією з `Eth1/20` в `Eth1/7`. Уточнення: Як ізолювати хости всередині *одного* EPG? Увімкнути `Intra-EPG Isolation` (`pcEnfDir: isolated`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування Walks #01–#06 на одному та віддалених Leaf',
        objectives: [
          'Довести, що локальне пересилання (#01, #03, #05) не створює фабричної інкапсуляції iVXLAN.',
          'Порівняти L2 BD VNID (`16056422`) у #04 із L3 VRF VNID (`2818049`) у #06.'
        ],
        steps: [
          'Порівняйте `show endpoint detail` на `Node 113` для локальних і віддалених EP.',
          'Звірте записи `show zoning-rule scope 2818049` для одного BD між EPG (#03/#04) та між BD (#05/#06).',
          'Перевірте повсюдні `/24` і віддалені `/32` маршрути в `show ip route vrf TEN-PRODUCTION:VRF-PROD` на `Node 113`.'
        ]
      }
    },
    {
      title: 'ACI Packet Walks #01–#06: Intra-VRF — ten sam EPG, ta sama BD między EPG oraz routing między BD (jeden Leaf vs różne Leaf)',
      designBrief:
        'Szczegółowa 15-wymiarowa analiza przekazywania sprzętowego i iVXLAN (#01–#06) dla przełączania L2 oraz routingu Anycast L3 wewnątrz VRF na jednym leaf (z pominięciem spine) i między różnymi leaf w EuroForge DC-ALPHA.',
      overview:
        'Opanowanie przekazywania w Cisco ACI wymaga deterministycznego śledzenia pakietów przez każdy etap ASIC i nagłówek fabryki — szczególnie odróżnienia, **kiedy ruch pozostaje w całości na jednym leaf (omijając spine i iVXLAN)**, a **kiedy przechodzi w iVXLAN przez `ALPHA-SPINE-101/102`**. Przejścia **#01–#06** obejmują wszystkie sześć permutacji intra-VRF w `TEN-PRODUCTION` (`VRF-PROD` VNID `2818049`): mostkowanie L2 w tym samym EPG (lokalne vs ominięcie Spine Proxy vs Spine Proxy), komunikację między EPG w tej samej Bridge Domain (`BD-APP-102`) oraz routing między BD (`BD-WEB-101` -> `BD-APP-102`) przez Distributed Anycast Gateway (`00:22:BD:F8:19:FF`).',
      keyConcepts: [
        {
          term: 'Lokalne przekazywanie na jednym Leaf (zero przejść przez Spine)',
          detail: 'W przejściach `#01`, `#03` i `#05` oba punkty końcowe rezydują na `ALPHA-LEAF-103` (`Node 113`). ASIC CloudScale wykonuje klasyfikację, wyszukiwanie L2/L3, kontrolę TCAM `zoning-rule` oraz przepisanie VLAN w całości wewnątrz `Node 113` — bez enkapsulacji iVXLAN i **bez przejścia przez Spine**.'
        },
        {
          term: 'Ten sam EPG, różne Leaf: bezpośrednie vs ominięcie Spine Proxy',
          detail: 'W przejściu `#02`, gdy `Node 113` buforuje już `Web-02` (`10.101.1.12 -> PTEP 10.0.16.114`), enkapsuluje iVXLAN bezpośrednio na `10.0.16.114` (**Spine-Proxy-Bypass** — spine trasuje wyłącznie zewnętrzny TEP ECMP). Spine Proxy TEP `10.0.0.32` jest używany wyłącznie przy zimnym chybieniu bufora.'
        },
        {
          term: 'Egzekwowanie kontraktu L2 między różnymi EPG w tej samej BD',
          detail: 'W przejściach `#03` i `#04` (`EPG-APP` `16387` <-> `EPG-APP-BATCH` `16391` w `BD-APP-102`) pakiety pozostają w warstwie L2 (`dst MAC = 00:50:56:81:02:31`, bez zmiany TTL), lecz ACI nadal sprawdza `zoning-rule` TCAM, ponieważ `sclass != dclass`.'
        },
        {
          term: 'Routing między BD w ramach VRF przez Distributed Anycast Gateway',
          detail: 'W przejściach `#05` i `#06` (`BD-WEB-101` -> `BD-APP-102`) `Web-01` kieruje ramkę na `00:22:BD:F8:19:FF`. `Node 113` routuje w `VRF-PROD` na wejściu, zmniejsza TTL, sprawdza `CON-WEB-TO-APP` (`TCP/8443`) i przekazuje lokalnie (`#05`) lub przez iVXLAN z VRF VNID `2818049` (`#06`).'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #01 — Ten sam EPG, ten sam Leaf (lokalne mostkowanie L2, zero Spine)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-03` (`10.101.1.13`, `00:50:56:81:01:13`) na `Node 113` `Eth1/6`.',
            '3. **Access Encap**: IEEE 802.1Q `vlan-101` na obu portach `Eth1/5` i `Eth1/6`.',
            '4. **Ingress Classification (`sclass`)**: `(Eth1/5, vlan-101)` daje `sclass 16386`.',
            '5. **Source EPG/ESG**: `EPG-WEB` w `BD-WEB-101` (`VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: Lokalne wyszukanie LST na `Node 113` dla `00:50:56:81:01:13` zwraca `dclass 16386` (ten sam EPG).',
            '7. **Routing VRF/LPM**: Pominięty (czysta ramka L2: `dst MAC != 00:22:BD:F8:19:FF`; TTL bez zmian).',
            '8. **Policy Zoning Rule**: Domyślne zezwolenie wewnątrz EPG (`16386 -> 16386`, o ile nie włączono Intra-EPG Isolation).',
            '9. **Forwarding Lookup**: Lokalna tablica MAC `BD-WEB-101` kieruje bezpośrednio na port `Eth1/6`.',
            '10. **Fabric iVXLAN Encap**: **Pominięty** — lokalne przełączanie na tym samym leaf pozostaje w ASIC `Node 113` i **NIE przechodzi przez Spine**.',
            '11. **Dest Leaf Processing**: Ten sam węzeł (`Node 113`) zdejmuje wewnętrzny BD VNID i taguje `vlan-101` na `Eth1/6`.',
            '12. **Egress Classification**: Lokalny port-VLAN `vlan-101` (`EPG-WEB`).',
            '13. **Return Path**: Symetryczne lokalne L2 `Eth1/6 -> Eth1/5` na `Node 113` (bez Spine).',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD mac 0050.5681.0113 detail` (flaga `L` na `Eth1/6` `Node 113`).',
            '15. **Troubleshooting Decision**: Przy stracie na tym samym leaf sprawdź `Intra-EPG Isolation`, port-security/storm-control lub statyczne powiązanie `vlan-101` na `Eth1/6`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #02 — Ten sam EPG, różne Leaf (bezpośredni Leaf-to-Leaf vs Spine-Proxy-Bypass)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`) na `Node 114` `Eth1/5`.',
            '3. **Access Encap**: `vlan-101` na `Node 113` `Eth1/5` -> `vlan-101` na `Node 114` `Eth1/5`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` (gdy `Web-02` w buforze `Node 113`) lub nieznany przy zimnym chybieniu.',
            '7. **Routing VRF/LPM**: Pominięty (ramka L2 w `BD-WEB-101`).',
            '8. **Policy Zoning Rule**: Zezwolenie Intra-EPG (`16386 -> 16386`).',
            '9. **Forwarding Lookup**: **Bezpośredni Leaf-to-Leaf (Spine-Proxy-Bypass)** przy wpisie zdalnym `00:50:56:81:01:12 -> 10.0.16.114` na `Node 113`; lub Spine Proxy MAC TEP `10.0.0.32` przy zimnym chybieniu.',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.114` [ominięcie COOP na Spine, routing wyłącznie underlay] lub `10.0.0.32`, `VNID: 16056421`, `sclass: 16386`, `PA=1` gdy znany).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje iVXLAN, uczy/odświeża zdalny `Web-01 -> 10.0.16.113` i dostarcza na `Eth1/5`.',
            '12. **Egress Classification**: Tagowany `vlan-101` na `Node 114` `Eth1/5` (`EPG-WEB`).',
            '13. **Return Path**: Bezpośredni iVXLAN `10.0.16.114 -> 10.0.16.113` przez underlay ECMP (`Spine-Proxy-Bypassed`).',
            '14. **Expected Evidence Command**: `show endpoint mac 0050.5681.0112 detail` na `Node 113` (zdalny PTEP `10.0.16.114`) i `show coop internal info repo ep key 16056421 0050.5681.0112` na `ALPHA-SPINE-101`.',
            '15. **Troubleshooting Decision**: Jeśli zawodzi zimny start, a ciepły działa — sprawdź synchronizację COOP MAC na obu spine; jeśli zawodzi ścieżka bezpośrednia — sprawdź `overlay-1` IS-IS do `10.0.16.114`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #03 — Różne EPG, ta sama BD, ten sam Leaf (kontrakt L2 między EPG, zero Spine)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) na `Node 113` `Eth1/20`.',
            '2. **Dest EP**: `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`) na `Node 113` `Eth1/7`.',
            '3. **Access Encap**: `vlan-1102` (`EPG-APP`) na `Eth1/20`; `vlan-1103` (`EPG-APP-BATCH`) na `Eth1/7` (obie w `BD-APP-102`).',
            '4. **Ingress Classification (`sclass`)**: `(Eth1/20, vlan-1102)` -> `sclass 16387`.',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102` `VNID 16056422`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: Lokalne wyszukanie `00:50:56:81:02:31` daje `dclass 16391` (`EPG-APP-BATCH`).',
            '7. **Routing VRF/LPM**: Pominięty (ta sama podsieć `10.102.1.0/24`, przełączanie L2 w `BD-APP-102`).',
            '8. **Policy Zoning Rule**: **Egzekwowane nawet na L2!** `Node 113` sprawdza `zoning-rule scope 2818049` (`16387 -> 16391`); blokowane bez jawnego kontraktu.',
            '9. **Forwarding Lookup**: Lokalna tablica BD L2 mapuje `00:50:56:81:02:31` -> `Eth1/7`.',
            '10. **Fabric iVXLAN Encap**: **Pominięty** — lokalne przełączanie na `Node 113` **NIE przechodzi przez Spine**.',
            '11. **Dest Leaf Processing**: Ten sam `Node 113` przepisuje tag z `vlan-1102` na `vlan-1103` na `Eth1/7`.',
            '12. **Egress Classification**: `vlan-1103` (`EPG-APP-BATCH`).',
            '13. **Return Path**: Symetryczne lokalne L2 na `Node 113` (reguła zwrotna `16391 -> 16387`, bez Spine).',
            '14. **Expected Evidence Command**: `show zoning-rule scope 2818049 | egrep "16387|16391"` na `Node 113`.',
            '15. **Troubleshooting Decision**: Brak łączności w jednej podsieci na jednym leaf niemal zawsze oznacza brakujący kontrakt (`policyDrop`), a nie awarię L2.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #04 — Różne EPG, ta sama BD, zdalne Leaf (L2 między leaf z kontraktem)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) na `Node 111` `Po10`.',
            '2. **Dest EP**: `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`) na `Node 114` `Eth1/7`.',
            '3. **Access Encap**: `vlan-1102` na `Node 111`; `vlan-1103` na `Node 114` (wspólna `BD-APP-102`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102` `VNID 16056422`).',
            '6. **Dest Class (`dclass`)**: `dclass 16391` przy buforowaniu na `Node 111`, inaczej nieznany w pierwszym pakiecie.',
            '7. **Routing VRF/LPM**: Pominięty (ramka L2 w `BD-APP-102`).',
            '8. **Policy Zoning Rule**: `zoning-rule scope 2818049` (`16387 -> 16391`); na `Node 111` (`PA=1`) przy znanym `dclass`, lub na `Node 114` (`PA=0`) przy zimnym Spine Proxy.',
            '9. **Forwarding Lookup**: Wyszukanie MAC w `BD-APP-102` -> PTEP `10.0.16.114` (bezpośrednio) lub Spine Proxy MAC TEP `10.0.0.32` (zimne chybienie).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.16.114` lub `10.0.0.32`, `VNID: 16056422`, `sclass: 16387`, `PA=1/0`).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje; przy `PA=0` sprawdza TCAM `16387 -> 16391`; przepisuje `vlan-1103` na `Eth1/7`.',
            '12. **Egress Classification**: `vlan-1103` (`EPG-APP-BATCH`).',
            '13. **Return Path**: `Node 114` zapamiętuje `App-01 -> 10.0.16.111` (`dclass 16387`), egzekwuje regułę zwrotną (`16391 -> 16387`) i wysyła bezpośredni iVXLAN (`PA=1`).',
            '14. **Expected Evidence Command**: `show endpoint mac 0050.5681.0231 detail` + `show zoning-rule scope 2818049` na `Node 111` i `Node 114`.',
            '15. **Troubleshooting Decision**: Jeśli ruch ginie tylko na zimnym starcie (`PA=0`), sprawdź brakujące TCAM kontraktu lub tryb `On-Demand` na `Node 114`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #05 — Różne BD, ten sam VRF, ten sam Leaf (routing L3 Anycast, zero Spine)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) na `Node 113` `Eth1/20`.',
            '3. **Access Encap**: `vlan-101` (`BD-WEB-101`) -> `vlan-1102` (`BD-APP-102`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: Lokalna tablica `/32` na `Node 113` rozwiązuje `10.102.1.21` -> `dclass 16387` (`EPG-APP`).',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` uruchamia wyszukiwanie L3 w `VRF-PROD` (`10.102.1.21/32`); TTL zmniejszony o 1.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`zoning-rule scope 2818049`, `16386 -> 16387`, zezwolenie `TCP/8443`).',
            '9. **Forwarding Lookup**: Przyległość hosta w `VRF-PROD` wskazuje bezpośrednio na lokalny `Eth1/20` (`BD-APP-102`).',
            '10. **Fabric iVXLAN Encap**: **Pominięty** — lokalny routing Anycast na jednym leaf odbywa się w ASIC `Node 113` i **NIE przechodzi przez Spine**.',
            '11. **Dest Leaf Processing**: Ten sam `Node 113` przepisuje `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:81:02:21`, taguje `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` na `Eth1/20` (`EPG-APP`).',
            '13. **Return Path**: Lokalny routing L3 Anycast na `Node 113` (`10.102.1.21 -> 00:22:BD:F8:19:FF -> 10.101.1.11`, zero Spine).',
            '14. **Expected Evidence Command**: `show ip route 10.102.1.21 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049` na `Node 113`.',
            '15. **Troubleshooting Decision**: Jeśli nie działa ping na `10.101.1.1`, sprawdź SVI `BD-WEB-101` na `Node 113`; jeśli brama odpowiada, a `TCP/8443` ginie — sprawdź filtry `CON-WEB-TO-APP`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #06 — Różne BD, ten sam VRF, zdalne Leaf (routing L3 iVXLAN między leaf)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `00:50:56:81:02:22`) na `Node 114` `Eth1/20`.',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` przy buforowaniu `10.102.1.22` na `Node 113`, inaczej brak (ścieżka Spine Proxy).',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` uruchamia L3 w `VRF-PROD` (`10.102.1.22/32` lub `10.102.1.0/24` -> Spine Proxy IPv4 TEP); TTL zmniejszony na `Node 113`.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`scope 2818049`, `16386 -> 16387`, `TCP/8443`); sprawdzane na `Node 113` (`PA=1`) lub `Node 114` (`PA=0`).',
            '9. **Forwarding Lookup**: Bezpośredni PTEP `10.0.16.114` (w buforze) lub Spine Proxy IPv4 Anycast TEP `10.0.0.33` (chybienie).',
            '10. **Fabric iVXLAN Encap**: Między-leaf L3 iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.114` lub `10.0.0.33`, **VRF VNID: `2818049`**, `sclass: 16386`, `PA=1/0`, wewnętrzny `src MAC = 00:22:BD:F8:19:FF` lub RMAC leafa).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje w `VRF-PROD`, egzekwuje `zoning-rule` przy `PA=0`, przepisuje `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:81:02:22`, taguje `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) na `Eth1/20`.',
            '13. **Return Path**: `Node 114` routuje `10.102.1.22 -> 10.101.1.11` w `VRF-PROD` bezpośrednio przez iVXLAN do `10.0.16.113` (`VNID 2818049`, `sclass 16387`, `PA=1`).',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.22 detail` na `Node 113` i `Node 114`.',
            '15. **Troubleshooting Decision**: Zwróć uwagę, że L3 iVXLAN używa **VRF VNID (`2818049`)** zamiast BD VNID — jeśli L3 między leaf zawodzi przy działającym L2, sprawdź wdrożenie `VRF`/SVI i wszechobecną trasę `10.102.1.0/24` na `Node 113`.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne, ryzyka operacyjne i deterministyczne wycofanie',
          detail: 'Warunki wstępne: przed testami przejść intra-VRF potwierdź stan `VRF-PROD` (`pcEnfPref: enforced`), podsieci BD (`10.101.1.1/24`, `10.102.1.1/24`) i filtry kontraktów (`TCP/8443`). Ryzyko operacyjne: przeniesienie EPG do współdzielonej BD (`BD-APP-102`) bez dodania kontraktów między-EPG natychmiast blokuje ruch w tej samej podsieci w TCAM. Wycofanie: przywróć brakujące powiązania `vzBrCP` lub tymczasowo umieść EPG w `Preferred Group` poprzez migawkę APIC.'
        }
      ],
      cliTitles: [
        'Weryfikacja lokalnych vs zdalnych EP oraz VRF vs BD VNID (Simulated evidence)',
        'Sprawdzenie reguł zoning-rule i wszechobecnych podsieci intra-VRF na Node 113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrf` potwierdza VRF VNID `2818049` dla `VRF-PROD`; lokalne punkty (`10.101.1.13`, `10.102.1.21`) pokazują lokalne porty bez tunelowania, podczas gdy zdalny `10.102.1.22` wskazuje na tunel `10.0.16.114` z regułą `PA=1` w `show zoning-rule scope 2818049`.',
      comparisonTable: {
        title: 'Macierz podsumowująca: ACI Packet Walks #01–#06 (Intra-VRF)',
        headers: ['Przejście', 'Tryb L2 / L3', 'Przechodzi przez Spine?', 'Użyty iVXLAN VNID', 'Ewaluacja Contract TCAM?'],
        rows: [
          ['`#01` Ten sam EPG, ten sam Leaf', 'L2 Local', 'Nie (lokalny ASIC)', 'Brak', 'Domyślne zezwolenie (bez Intra-EPG Isolation)'],
          ['`#02` Ten sam EPG, różne Leaf', 'L2 Fabric', 'Tak (Underlay / Proxy)', 'BD VNID `16056421`', 'Domyślne zezwolenie (`16386 -> 16386`)'],
          ['`#03` Różne EPG, jedna BD, jeden Leaf', 'L2 Local', 'Nie (lokalny ASIC)', 'Brak', 'Tak (`16387 -> 16391`)'],
          ['`#04` Różne EPG, jedna BD, różne Leaf', 'L2 Fabric', 'Tak (Underlay / Proxy)', 'BD VNID `16056422`', 'Tak (`16387 -> 16391`, `PA=1` lub `0`)'],
          ['`#05` Różne BD, jeden VRF, jeden Leaf', 'L3 Local', 'Nie (lokalny ASIC)', 'Brak', 'Tak (`16386 -> 16387`, `TCP/8443`)'],
          ['`#06` Różne BD, jeden VRF, różne Leaf', 'L3 Fabric', 'Tak (Underlay / Proxy)', 'VRF VNID `2818049`', 'Tak (`16386 -> 16387`, `TCP/8443`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Walk #03 nie działa między App-01 (10.102.1.21) a Batch-01 (10.102.1.31) na tym samym Node 113 mimo współdzielonej podsieci 10.102.1.0/24',
          causes: [
            'Oba hosty należą do różnych EPG (`EPG-APP` vs `EPG-APP-BATCH`) w `BD-APP-102`, a `VRF-PROD` (`enforced`) wymaga kontraktu również dla L2 między EPG.',
            'Inżynierowie często błędnie zakładają, że ruch wewnątrz jednej BD omija kontrakty.'
          ],
          resolution: [
            'Potwierdź przez `show endpoint`, że `Node 113` przydzielił różne `sclass` (`16387` vs `16391`).',
            'Podepnij jawny kontrakt `vzBrCP` między `EPG-APP` i `EPG-APP-BATCH` (lub połącz w jedno EPG) i zweryfikuj `show zoning-rule scope 2818049`.'
          ]
        },
        {
          symptom: 'Walk #06 działa przy inicjacji z App-02 (Node 114) do Web-01 (Node 113), ale zawodzi na zimnym starcie z Web-01 do App-02',
          causes: [
            'Przy zimnym starcie od `Web-01` `Node 113` nie zna `dclass` (`PA=0`) i deleguje kontrolę na `Node 114`.',
            'Jeśli na `Node 114` brakowało lub opóźnił się kontrakt `EPG-WEB` (`On-Demand`), `Node 114` odrzuca pakiety `PA=0`.'
          ],
          resolution: [
            'Porównaj `show zoning-rule scope 2818049` na `Node 114` i `Node 113`.',
            'Upewnij się, że filtry kontraktu i reguły `VRF-PROD` są na wszystkich leafach (sprawdź `Immediate` vs `On-Demand`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy w ACI Packet Walk #01 i #05 (ten sam leaf) ruch przechodzi kiedykolwiek przez spine lub ulega enkapsulacji iVXLAN?',
          a: 'B1-B2: Nie — zarówno mostkowanie L2, jak i routing L3 Anycast między punktami na tym samym leaf odbywają się całkowicie lokalnie w ASIC tego leafa bez iVXLAN i bez przejścia przez spine. Szczegóły Senior: Na `ALPHA-LEAF-103` (`Node 113`) przepływ `Web-01 -> Web-03` (#01) jest mostkowany między `Eth1/5` a `Eth1/6`, a `Web-01 -> App-01` (#05) jest routowany przez `00:22:BD:F8:19:FF` w `VRF-PROD` wewnątrz `Node 113` po kontroli `zoning-rule scope 2818049`. Spine uczestniczy tylko wtedy, gdy źródło i cel leżą na różnych leafach. Dopytanie: Czy lokalny routing L3 zmniejsza IP TTL? Tak, o 1.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica w zewnętrznym iVXLAN VNID między między-leafowym ruchem L2 (Walk #04) a ruchem L3 (Walk #06)?',
          a: 'B1-B2: Między-leafowe przekazywanie L2 przenosi w nagłówku iVXLAN identyfikator VNID Bridge Domain, natomiast L3 przenosi VNID VRF. Szczegóły Senior: W Walk #04 (`EPG-APP` do `EPG-APP-BATCH` w `BD-APP-102`) `Node 111` enkapsuluje z VNID `BD-APP-102` (`16056422`), więc `Node 114` przeszukuje tablicę MAC tej BD. W Walk #06 (`BD-WEB-101` do `BD-APP-102`) `Node 113` wykonał już routing na wejściu i enkapsuluje z VNID `VRF-PROD` (`2818049`), kierując `Node 114` do tablicy L3 `VRF-PROD`. Dopytanie: Co znajduje się w wewnętrznych adresach MAC w Walk #06? Przepisana para MAC fabryki / Anycast Gateway.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Walk #02 rozróżnia „Spine-Proxy-Bypass” od „Spine Proxy”, skoro w obu przypadkach pakiet fizycznie przechodzi przez przełącznik spine?',
          a: 'B1-B2: Każdy pakiet między różnymi leaf fizycznie przechodzi przez łącze do spine, lecz „Spine-Proxy-Bypass” oznacza, że wejściowy leaf zna już TEP docelowego leaf i wysyła bezpośrednio tam, więc spine trasuje tylko zewnętrzne IP bez odpytywania bazy COOP. Szczegóły Senior: Gdy `Node 113` buforuje `Web-02 -> 10.0.16.114`, zewnętrzny cel iVXLAN to `10.0.16.114` — `ALPHA-SPINE-101/102` przekazują pakiet przez IS-IS ECMP. Dopiero przy braku wpisu w buforze ustawiany jest Spine Proxy Anycast TEP (`10.0.0.32`), co uruchamia sprzętowy lookup COOP na spine. Dopytanie: Jak potwierdzić bypass? `show endpoint` na `Node 113` pokazuje `tunnel -> 10.0.16.114`.',
          difficulty: 'Expert'
        },
        {
          q: 'W Walk #03 (różne EPG, ta sama BD, ten sam Leaf) dlaczego ACI nadal egzekwuje kontrakty dla ramek L2 w tej samej podsieci bez udziału routingu L3?',
          a: 'B1-B2: Ponieważ ACI rozdziela strefy bezpieczeństwa (`EPG` / `sclass`) od domen rozgłoszeniowych L2 (`BD`), więc nawet ramki w jednej podsieci między różnymi EPG muszą przejść kontrolę TCAM `zoning-rule`. Szczegóły Senior: Gdy `App-01` (`EPG-APP`, `sclass 16387`) wysyła ramkę L2 bezpośrednio na MAC `Batch-01` (`EPG-APP-BATCH`, `sclass 16391`) w `BD-APP-102` na `Node 113`, `Node 113` nie zmniejsza TTL, lecz sprawdza `zoning-rule scope 2818049` (`16387 -> 16391`) przed lokalnym przełączeniem z `Eth1/20` na `Eth1/7`. Dopytanie: Jak odizolować hosty wewnątrz *tego samego* EPG? Włączyć `Intra-EPG Isolation` (`pcEnfDir: isolated`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie Walks #01–#06 na tym samym i zdalnych Leaf',
        objectives: [
          'Udowodnić, że lokalne przełączanie/routing (#01, #03, #05) nie generuje enkapsulacji iVXLAN.',
          'Porównać L2 BD VNID (`16056422`) w #04 z L3 VRF VNID (`2818049`) w #06.'
        ],
        steps: [
          'Sprawdź `show endpoint detail` na `Node 113` dla lokalnych i zdalnych EP.',
          'Porównaj wpisy `show zoning-rule scope 2818049` dla jednej BD między EPG (#03/#04) oraz między BD (#05/#06).',
          'Zweryfikuj wszechobecne `/24` i zdalne `/32` w `show ip route vrf TEN-PRODUCTION:VRF-PROD` na `Node 113`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-ep-walks-07-to-12-intervrf-ext
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-walks-07-to-12-intervrf-ext',
    {
      title: 'ACI Packet Walks #07–#12: Inter-VRF Route Leaking, L3Out North-South, Service Graph PBR та заборона на Border Leaf',
      designBrief:
        'Простежте між-VRF витік маршрутів до спільних сервісів (#07–#08), потоки North-South/South-North через L3Out Border Leaf (#09–#10), перенаправлення на фаєрвол Service Graph PBR (#11) та блокування поза політикою (#12) за всіма 15 вимірами.',
      overview:
        'Корпоративні фабрики ACI виходять за межі одного VRF. Проходження **#07–#12** розбирають найскладніші маршрути в EuroForge `DC-ALPHA`: **Inter-VRF Route Leaking** між `TEN-PRODUCTION:VRF-PROD` і `TEN-SHARED:VRF-SHARED` (`CON-SHARED-DNS-AD` зі scope `global` та прапорцями `shared + public`), **North-South L3Out** через `ALPHA-BL-105` (`Node 115`, `L3OUT-WAN-BGP`, `EXTEPG-CORP-WAN`), **Policy-Based Redirect (PBR)** для прозорого вставлення `FW-ALPHA-HA` (`10.10.250.10`) без зміни шлюзу за замовчуванням і **Out-of-Policy Deny** на Border проти Ingress Leaf.',
      keyConcepts: [
        {
          term: 'Умови Inter-VRF Leaking (контракт `global` + підмережі `shared`)',
          detail: 'У проходженнях `#07` і `#08` `VRF-PROD` та `VRF-SHARED` (`10.90.0.0/24`) обмінюються маршрутами лише за трьох умов: (1) `CON-SHARED-DNS-AD` має `scope=global`, (2) підмережа постачальника (`10.90.0.1/24`) має `Shared between VRFs`, і (3) підмережа споживача (`BD-APP-102` `10.102.1.1/24`) також має `Shared between VRFs` — інакше зворотний шлях (`#08`) падає!'
        },
        {
          term: 'Застосування на вході в Inter-VRF (`Global pcTag`)',
          detail: 'Постачальник `EPG-SHARED-DNS-AD` отримує фабрично-унікальний **global `pcTag`** (`<16384`, наприклад `10900`), щоб leaf у `VRF-PROD` міг перевірити `sclass -> global dclass` у своїх `zoning-rule`, а `VRF-SHARED` отримував витік префікса `10.102.1.0/24` для зворотної відповіді.'
        },
        {
          term: 'L3Out North-South (класифікація LPM `EXTEPG` `sclass`/`dclass`)',
          detail: 'У проходженнях `#09` і `#10` `ALPHA-BL-105` (`Node 115`) тримає eBGP `AS 65100 <-> 65500` із `WAN-RTR-01`. Вхідний трафік із `172.16.10.50` класифікується через LPM за `EXTEPG-CORP-WAN` (`172.16.0.0/12` -> `pcTag 49154`), а вихідний вимагає `public` підмережі `BD-WEB-101` + привʼязки до `L3OUT-WAN-BGP`.'
        },
        {
          term: 'Перезапис MAC у Service Graph PBR (`Node -> FW-ALPHA-HA -> Node`)',
          detail: 'У проходженні `#11` правило `zoning-rule` вказує на дію **`redir`**: leaf підмінює MAC призначення на `FW-ALPHA-HA` (`00:50:56:fa:01:10`), зберігаючи оригінальний IP призначення (`10.102.1.21`), а після перевірки фаєрволом доправляє пакет до отримувача.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #07 — Inter-VRF Production до Shared DNS (TEN-PRODUCTION -> TEN-SHARED)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) на `Node 111` `Po10`.',
            '2. **Dest EP**: `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`) на `Node 114` `Eth1/12`.',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-90` (`Node 114`, `BD-SHARED-DNS-AD`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`, `VRF-PROD`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: Глобальний `pcTag 10900` (`EPG-SHARED-DNS-AD`, scope `global`) із витоку `10.90.0.0/24` / `10.90.0.53` у `VRF-PROD`.',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` входить у `VRF-PROD`; LPM знаходить витік `10.90.0.0/24` (або `/32` у `VRF-SHARED` VNID `2883585` / TEP `10.0.16.114`).',
            '8. **Policy Zoning Rule**: `CON-SHARED-DNS-AD` (`scope=global`, `UDP/53`, `TCP/53`) у `VRF-PROD` (`16387 -> 10900`).',
            '9. **Forwarding Lookup**: Прямий PTEP `10.0.16.114` (якщо кешований) або Spine Proxy IPv4 TEP у цільовому `VRF-SHARED` (`2883585`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.16.114` або Spine Proxy, **Dest VRF VNID: `2883585`**, `sclass: 16387`, `PA=1` за відомого `dclass`).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює безпосередньо в `VRF-SHARED` (`2883585`), перезаписує `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:90:00:53`, тегує `vlan-90`.',
            '12. **Egress Classification**: `vlan-90` (`EPG-SHARED-DNS-AD`) на `Eth1/12`.',
            '13. **Return Path**: Описано в Walk `#08` (потребує витоку `10.102.1.0/24` у `VRF-SHARED`).',
            '14. **Expected Evidence Command**: `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 10900` на `Node 111`.',
            '15. **Troubleshooting Decision**: Якщо `10.90.0.0/24` відсутня у `VRF-PROD`, перевірте `CON-SHARED-DNS-AD` `scope=global` і прапорець `shared` на `BD-SHARED-DNS-AD`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #08 — Зворотна відповідь Inter-VRF (TEN-SHARED -> TEN-PRODUCTION)',
          detail: [
            '1. **Source EP**: `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`) на `Node 114` `Eth1/12`.',
            '2. **Dest EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) на `Node 111` `Po10`.',
            '3. **Access Encap**: `vlan-90` (`Node 114`) -> `vlan-1102` (`Node 111`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 10900` (глобальний `EPG-SHARED-DNS-AD`).',
            '5. **Source EPG/ESG**: `EPG-SHARED-DNS-AD` (`BD-SHARED-DNS-AD`, `VRF-SHARED` `VNID 2883585`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) із витоку `10.102.1.0/24` у `VRF-SHARED` (або `PA=0` при холодному старті).',
            '7. **Routing VRF/LPM**: `Node 114` маршрутизує в `VRF-SHARED` (`2883585`); LPM влучає у **витік споживчого префікса `10.102.1.0/24`** (присутній лише за `shared` на `BD-APP-102` або EPG!).',
            '8. **Policy Zoning Rule**: Зворотний запис `CON-SHARED-DNS-AD` у `VRF-SHARED` (`10900 -> 16387`, source port `53` / established).',
            '9. **Forwarding Lookup**: Прямий PTEP `10.0.16.111` (із запиту Walk `#07` або `/32`) у `VRF-PROD` (`2818049`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.114`, `Outer Dst: 10.0.16.111`, **Dest VRF VNID: `2818049`**, `sclass: 10900`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 111` декапсулює у `VRF-PROD` (`2818049`), перезаписує `dst MAC = 00:50:56:81:02:21`, випускає в `Po10` `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`).',
            '13. **Return Path**: Завершує двосторонній DNS-обмін (`Walk #07 <-> Walk #08`).',
            '14. **Expected Evidence Command**: `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED` на `Node 114`.',
            '15. **Troubleshooting Decision**: **Пастка #1 Inter-VRF в ACI**: `BD-APP-102` лишився `private` без `shared`! Walk `#07` доходить до `DNS-01`, але Walk `#08` падає на `Node 114`, бо `VRF-SHARED` не знає маршруту до `10.102.1.0/24`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #09 — North-South зовнішній WAN до Web (Border Leaf -> Compute Leaf)',
          detail: [
            '1. **Source EP**: Корпоративний клієнт `172.16.10.50` за `WAN-RTR-01` (`AS 65500`).',
            '2. **Dest EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '3. **Access Encap**: Маршрутизований SVI `L3OUT-WAN-BGP` `vlan-3901` на `ALPHA-BL-105` (`Node 115` `Eth1/47`).',
            '4. **Ingress Classification (`sclass`)**: `Node 115` виконує LPM за source IP `172.16.10.50` -> збіг із `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `sclass 49154`).',
            '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`, `VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` (`EPG-WEB`) при кешуванні `10.101.1.11` на `Node 115`, інакше `PA=0` на Spine Proxy.',
            '7. **Routing VRF/LPM**: `Node 115` маршрутизує в `VRF-PROD` (`2818049`) за `10.101.1.11/32` або повсюдною `10.101.1.0/24`.',
            '8. **Policy Zoning Rule**: `CON-WAN-TO-WEB` (`scope 2818049`, `49154 -> 16386`, `TCP/443`).',
            '9. **Forwarding Lookup**: Прямий iVXLAN на `Node 113` (`10.0.16.113`) або Spine Proxy IPv4 TEP (`10.0.0.33`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.115`, `Outer Dst: 10.0.16.113` або `10.0.0.33`, `VNID: 2818049`, `sclass: 49154`, `PA=1/0`).',
            '11. **Dest Leaf Processing**: `Node 113` декапсулює в `VRF-PROD`, перевіряє `49154 -> 16386` за `PA=0`, перезаписує `dst MAC = 00:50:56:81:01:11`, виводить у `Eth1/5` `vlan-101`.',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`).',
            '13. **Return Path**: Walk `#10` (`Node 113 -> Node 115 -> WAN-RTR-01`).',
            '14. **Expected Evidence Command**: `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 49154` на `Node 115`.',
            '15. **Troubleshooting Decision**: Якщо `172.16.10.50` отримує `pcTag 15` замість `49154`, перевірте наявність `172.16.0.0/12` із прапорцем `import-security` у `EXTEPG-CORP-WAN`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #10 — South-North Web до зовнішнього WAN (Compute Leaf -> Border Leaf)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: Корпоративний клієнт `172.16.10.50` за `WAN-RTR-01` через `ALPHA-BL-105/106`.',
            '3. **Access Encap**: `vlan-101` на `Node 113` `Eth1/5` -> `vlan-3901` на `Node 115` `Eth1/47`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `public`, привʼязаний до `L3OUT-WAN-BGP`).',
            '6. **Dest Class (`dclass`)**: `Node 113` отримує `dclass 49154` (`EXTEPG-CORP-WAN`) з MP-BGP VPNv4 префікса `172.16.0.0/12`, імпортованого від Border Leaf `Node 115/116`.',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` входить у `VRF-PROD`; LPM обирає `172.16.0.0/12` через BGP next-hop TEP `10.0.16.115` / `10.0.16.116` (ECMP).',
            '8. **Policy Zoning Rule**: Зворотне правило `CON-WAN-TO-WEB` (`16386 -> 49154`, `TCP/443`) перевіряється **на вході `Node 113`** (`PA=1`).',
            '9. **Forwarding Lookup**: Underlay ECMP через spine на `ALPHA-BL-105` (`10.0.16.115`) або `ALPHA-BL-106` (`10.0.16.116`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.115`, `VNID: 2818049`, `sclass: 16386`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 115` декапсулює в `VRF-PROD`, пропускає `zoning-rule` (`PA=1`), маршрутизує в `vlan-3901` (`Eth1/47`) на MAC `WAN-RTR-01`.',
            '12. **Egress Classification**: Маршрутизований `vlan-3901` (`L3OUT-WAN-BGP`).',
            '13. **Return Path**: `WAN-RTR-01` повертає `172.16.10.50 -> 10.101.1.11` на `Node 115/116` (вимагає `BD-WEB-101` `public` + звʼязок BD-to-L3Out для анонсу `10.101.1.0/24` у `AS 65500`!).',
            '14. **Expected Evidence Command**: `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` на `Node 113` + `show bgp ipv4 unicast neighbors <wan-ip> advertised-routes` на `Node 115`.',
            '15. **Troubleshooting Decision**: Якщо `172.16.0.0/12` відсутній на `Node 113`, перевірте **Route Reflector (`ALPHA-SPINE-101/102`)** та MP-BGP VPNv4 сесії!'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #11 — Вставлення фаєрвола Service Graph PBR (Leaf -> FW-ALPHA-HA -> Leaf)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `App-01` (`10.102.1.21`) на `Node 111` `Po10` (через `FW-ALPHA-HA` VIP `10.10.250.10` / `00:50:56:fa:01:10` на `Node 111/112` `BD-PBR-SVC`).',
            '3. **Access Encap**: `vlan-101` (`Web-01`) -> `vlan-250` (`FW-ALPHA-HA`) -> `vlan-1102` (`App-01`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) на плечі 1; після інспекції `FW-ALPHA-HA` повертає кадр на конектор `vlan-251`/`vlan-250`.',
            '5. **Source EPG/ESG**: `EPG-WEB` на плечі 1; Service Graph shadow/redirect EPG на плечі 2.',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) активує PBR `zoning-rule`.',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує `10.102.1.21` у `VRF-PROD` (`2818049`); контракт спрацьовує на дію **`redir` (`Service Graph PBR`)** замість прямого `permit`.',
            '8. **Policy Zoning Rule**: `zoning-rule scope 2818049` (`16386 -> 16387`, `TCP/8443`) веде на **PBR Redirect Group** (`10.10.250.10`, `00:50:56:fa:01:10`, моніторинг IP SLA).',
            '9. **Forwarding Lookup**: `Node 113` інкапсулює на vPC TEP `Node 111/112` (`10.0.16.211`), зберігаючи внутрішній `dst IP = 10.102.1.21`.',
            '10. **Fabric iVXLAN Encap**: Плече 1 між-leaf iVXLAN (`10.0.16.113 -> 10.0.16.211`, `VNID 2818049`, `sclass 16386`, PBR redirect); плече 2 доставляється локально на `Node 111` (без spine, якщо `App-01` локальний!).',
            '11. **Dest Leaf Processing**: `Node 111` перезаписує **L2 `dst MAC = 00:50:56:fa:01:10`** (`FW-ALPHA-HA`); фаєрвол повертає на `00:22:BD:F8:19:FF` -> `Node 111` доставляє на `App-01`.',
            '12. **Egress Classification**: `vlan-250` до `FW-ALPHA-HA`, потім `vlan-1102` (`EPG-APP`).',
            '13. **Return Path**: Симетричний PBR хешує `App-01 -> Web-01` назад на той самий VIP `FW-ALPHA-HA` (`Src/Dst IP` hash), зберігаючи stateful TCP!',
            '14. **Expected Evidence Command**: `show service redir info` + `show zoning-rule scope 2818049 | grep -i redir` на `Node 113` і `Node 111`.',
            '15. **Troubleshooting Decision**: Перевірте `show service redir info` (`enabled` проти `down`); збій IP-SLA або асиметричне хешування миттєво рвуть TCP.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #12 — Пряма відмова L3 поза політикою на Border Leaf проти Ingress Leaf',
          detail: [
            '1. **Source EP**: Зовнішній хост `172.16.10.50` (`EXTEPG-CORP-WAN`, `sclass 49154`), що шле заборонений `TCP/22` на `DB-01` (`10.103.1.41`, `Node 111`), або `Web-01` (`Node 113`) назовні.',
            '2. **Dest EP**: `DB-01` (`10.103.1.41`, `dclass 16388`) або `172.16.10.50` (`dclass 49154`).',
            '3. **Access Encap**: `vlan-3901` на `Node 115` (`L3OUT-WAN-BGP`) або `vlan-101` на `Node 113` (`EPG-WEB`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 49154` (на Border Leaf `Node 115`) або `sclass 16386` (на Compute Leaf `Node 113`).',
            '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (вхід) або `EPG-WEB` (вихід).',
            '6. **Dest Class (`dclass`)**: Якщо `Node 115` кешує `10.103.1.41 -> dclass 16388` (або `Node 113` знає `172.16.0.0/12 -> 49154`), **`dclass` відомий на вході**; за холодного кешу на `Node 115` `dclass` невідомий.',
            '7. **Routing VRF/LPM**: `VRF-PROD` (`2818049`) знаходить дійсний маршрут LPM в обох напрямках — причина НЕ в маршрутизації!',
            '8. **Policy Zoning Rule**: Жоден `vzBrCP` не дозволяє `TCP/22` між `49154` і `16388` (або `16386` і `49154`), тож TCAM застосовує неявне **`deny` (`policyDrop`)**.',
            '9. **Forwarding Lookup**: **Border Deny (`Node 115`) / Compute Ingress Deny (`Node 113`)**, коли `dclass` відомий (`PA=1` дроп ДО iVXLAN!); або **Destination Leaf Deny (`Node 111`)**, якщо `Node 115` відправив холодним із `PA=0`!',
            '10. **Fabric iVXLAN Encap**: **Відсутній** при дропі на вході (`Node 115`/`113`); перетинає фабрику (`PA=0`, `sclass 49154`) ЛИШЕ при холодному промаху Border Leaf перед дропом на `Node 111`.',
            '11. **Dest Leaf Processing**: Не досягається при вхідному дропі; при `PA=0` `Node 111` визначає `dclass 16388` і інкрементує `policyDrop`.',
            '12. **Egress Classification**: Не передається у вихідний порт.',
            '13. **Return Path**: Відсутній (пакет тихо відкидається в ASIC TCAM).',
            '14. **Expected Evidence Command**: `show logging ip access-list internal packet-log deny` + `show system internal policy-mgr stats` / ELAM на `Node 115` та `Node 111`.',
            '15. **Troubleshooting Decision**: Завжди перевіряйте лічильники `policyDrop` на **обох** leaf (вхідному `Node 115`/`113` і цільовому `Node 111`), бо `PA=0` переносить відмови холодного старту на вихідний leaf!'
          ].join('\n')
        },
        {
          title: 'Передумови, операційні ризики та детермінований відкат',
          detail: 'Передумови: перевірте MP-BGP Route Reflector (`ALPHA-SPINE-101/102`), контракти `scope=global` та IP-SLA `FW-ALPHA-HA` перед запуском Inter-VRF, L3Out чи PBR. Операційний ризик: перекриття префіксів `0.0.0.0/0` у `EXTEPG`, відсутність прапорця `shared` на споживчому BD або PBR без симетричного хешування руйнують потоки. Відкат: видаліть `fvRsGraphAtt` на `vzSubj` для миттєвого обходу PBR або відновіть прапорці `shared`/`public` зі знімка APIC.'
        }
      ],
      cliTitles: [
        'Перевірка витоку маршрутів Inter-VRF та глобальних правил TCAM (Simulated evidence)',
        'Перевірка класифікації L3Out EXTEPG та стану перенаправлення Service Graph PBR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route` підтверджує двосторонній витік маршрутів (`10.90.0.0/24` у `VRF-PROD` та `10.102.1.0/24` у `VRF-SHARED`); BGP на `Node 115` показує `172.16.0.0/12` (`pcTag 49154`) і вихідний анонс `10.101.1.0/24`; `show service redir info` підтверджує `10.10.250.10` (`enabled`).',
      comparisonTable: {
        title: 'Зведена матриця: ACI Packet Walks #07–#12 (Inter-VRF, L3Out, PBR та Border Deny)',
        headers: ['Проходження', 'Основний механізм', 'Ключова вимога до маршрутів', 'Де застосовується політика'],
        rows: [
          ['`#07` Prod -> Shared DNS', 'Inter-VRF `global` контракт', 'Підмережа `BD-SHARED-DNS-AD` `shared + public`', 'Вхідний leaf `VRF-PROD` (`PA=1`, `sclass -> global dclass`)'],
          ['`#08` Shared DNS -> Prod Reply', 'Зворотний витік Inter-VRF', 'На `BD-APP-102` обовʼязково ввімкнено `shared`', 'Вихідний leaf `VRF-SHARED` (`10900 -> 16387`)'],
          ['`#09` External WAN -> Web', 'Вхід L3Out (`BL -> Leaf`)', '`EXTEPG-CORP-WAN` `import-security`', 'Border Leaf (`PA=1`) або Compute Leaf (`PA=0`)'],
          ['`#10` Web -> External WAN', 'Вихід L3Out (`Leaf -> BL`)', '`BD-WEB-101` `public` + BD-to-L3Out + Spine RR', 'Compute Leaf (`PA=1` через імпортований BGP `dclass`)'],
          ['`#11` Service Graph PBR', 'Перезапис MAC `redir`', 'Симетричний PBR hash + `BD-PBR-SVC` IP-SLA', 'Consumer Leaf -> `FW-ALPHA-HA` -> Provider Leaf'],
          ['`#12` Out-of-Policy Deny', 'Неявний `policyDrop` TCAM', 'Маршрут LPM є; контракт відсутній', 'Ingress/Border Leaf (`PA=1`) або Dest Leaf (`PA=0`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Walk #07 досягає DNS-01 (10.90.0.53) на Node 114 (видно в tcpdump), але App-01 (10.102.1.21) не отримує відповідей DNS',
          causes: [
            'Підмережа `BD-APP-102` `10.102.1.1/24` лишилася `private` без увімкненого прапорця `Shared between VRFs`.',
            'Через відсутність `10.102.1.0/24` у RIB `VRF-SHARED` (`Walk #08`) `Node 114` відкидає відповідь DNS на промаху LPM.'
          ],
          resolution: [
            'Виконайте `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED` на `Node 114`, щоб підтвердити відсутність зворотного префікса.',
            'Увімкніть `Shared between VRFs` на підмережі `BD-APP-102` (`10.102.1.1/24`) і перевірте `scope=global` у `CON-SHARED-DNS-AD`.'
          ]
        },
        {
          symptom: 'Трафік PBR у Walk #11 доходить до FW-ALPHA-HA на першому плечі, але дропається одразу після повернення з FW-ALPHA-HA в ACI',
          causes: [
            'Невідповідність симетричного PBR або 2-arm/1-arm конектора спрямувала зворотний пакет у хибний EPG чи спричинила петлю PBR.',
            'IP-SLA позначила `10.10.250.10` як `down` або `FW-ALPHA-HA` не має ARP/маршруту до `00:22:BD:F8:19:FF`.'
          ],
          resolution: [
            'Перевірте `show service redir info` і `show endpoint ip 10.10.250.10 detail` на `Node 111`.',
            'Звірте інтерфейси Service Graph (`BD-PBR-SVC`), `Disable IP Data-plane Learning` та налаштування симетричного хешування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У між-VRF взаємодії (Walks #07 та #08) чому споживча підмережа Bridge Domain також повинна мати прапорець `Shared between VRFs`?',
          a: 'B1-B2: Якщо позначити `shared` лише підмережу постачальника, її маршрут потрапить у VRF споживача для вихідних запитів, але VRF постачальника не матиме зворотного маршруту назад до споживача. Деталі Senior: В EuroForge `CON-SHARED-DNS-AD` (`scope=global`) передає `10.90.0.0/24` у `VRF-PROD` завдяки `shared + public` на `BD-SHARED-DNS-AD`. Якщо `BD-APP-102` (`10.102.1.1/24`) не має `shared`, `VRF-SHARED` ніколи не отримає `10.102.1.0/24` і дропне відповіді DNS на `Node 114`. Уточнення: Де ставити `shared`? На споживчому BD (або вибірково на підмережі EPG).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому префікс `0.0.0.0/0` у `External EPG` L3Out небезпечний для класифікації `sclass`/`dclass` у `VRF-PROD`?',
          a: 'B1-B2: Оскільки `EXTEPG` класифікує зовнішній трафік через Longest Prefix Match, широкий `0.0.0.0/0` може перекрити інші зони або призначити неправильний `pcTag`. Деталі Senior: На `ALPHA-BL-105` (`Node 115`) `EXTEPG-CORP-WAN` використовує `172.16.0.0/12` (`sclass 49154`). Якщо інший L3Out визначає `0.0.0.0/0` з `import-security`, а точніший префікс відсутній, LPM може обʼєднати зовнішні зони в один надто широкий `pcTag` або конфліктувати з витоками маршрутів. Уточнення: Який прапорець керує класифікацією безпеки? `External Subnets for External EPG` (`import-security`), окремо від `Export/Import Route Control`.',
          difficulty: 'Expert'
        },
        {
          q: 'Як Service Graph PBR в ACI перенаправляє трафік на `FW-ALPHA-HA` без зміни шлюзу за замовчуванням на серверах?',
          a: 'B1-B2: Leaf так само маршрутизує через Anycast Gateway `00:22:BD:F8:19:FF`, але дія `redir` у контракті перезаписує L2 MAC призначення на MAC фаєрвола замість MAC сервера. Деталі Senior: У Walk #11 `Node 113` зіставляє `16386 -> 16387` (`TCP/8443`) із PBR `zoning-rule`, інкапсулює на `Node 111` (де підключений `FW-ALPHA-HA`) та підставляє `dst MAC = 00:50:56:fa:01:10` при збереженні `dst IP = 10.102.1.21`. Після інспекції `FW-ALPHA-HA` повертає пакет на `00:22:BD:F8:19:FF` для доставки на `App-01`. Уточнення: Що запобігає петлі на зворотному плечі? Окремі правила конекторів PBR і симетричне хешування.',
          difficulty: 'Senior'
        },
        {
          q: 'У Walk #09 проти #10 (North-South L3Out) чому вихідний потік від `Web-01` може впасти на `Node 113`, навіть якщо `Node 115` (`ALPHA-BL-105`) має всі eBGP-маршрути до `WAN-RTR-01`?',
          a: 'B1-B2: Border Leaf вивчають зовнішні маршрути eBGP локально, а обчислювальні leaf на кшталт `Node 113` отримують їх виключно через MP-BGP VPNv4 від Route Reflector на spine (`ALPHA-SPINE-101/102`). Деталі Senior: Якщо на `ALPHA-SPINE-101/102` бракує пірингу Route Reflector (`bgpRRNodePEp`) або в `L3OUT-WAN-BGP` не налаштовано `Import Route Control` / імпорт `External Subnets`, префікс `172.16.0.0/12` існує на `Node 115`, але не потрапляє на `Node 113` — і `Node 113` відкидає вихідні пакети `Web-01` на промаху LPM до iVXLAN. Уточнення: Як перевірити розподіл від RR? Виконайте `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` на `Node 113`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка Inter-VRF Leaking, класифікації L3Out та перенаправлення PBR',
        objectives: [
          'Простежити обидві половини між-VRF розвʼязання DNS (`Walk #07` та `Walk #08`).',
          'Перевірити призначення `pcTag` для `EXTEPG-CORP-WAN` на `ALPHA-BL-105` і стан PBR на `Node 111`.'
        ],
        steps: [
          'Перевірте `show ip route` в обох `VRF-PROD` і `VRF-SHARED`, підтверджуючи двосторонній витік.',
          'Перегляньте `show bgp ipv4 unicast` і `show zoning-rule scope 2818049` на `Node 115` для `pcTag 49154`.',
          'Виконайте `show service redir info` на `Node 111` для перевірки здоровʼя `FW-ALPHA-HA`.'
        ]
      }
    },
    {
      title: 'ACI Packet Walks #07–#12: Inter-VRF Route Leaking, L3Out North-South, Service Graph PBR i blokada na Border Leaf',
      designBrief:
        'Prześledź wyciek tras Inter-VRF do usług współdzielonych (#07–#08), przepływy North-South/South-North przez Border Leaf L3Out (#09–#10), przekierowanie na zaporę Service Graph PBR (#11) oraz odrzucenia poza polityką (#12) w 15 wymiarach.',
      overview:
        'Produkcyjne fabryki ACI wykraczają poza jeden VRF. Przejścia **#07–#12** analizują najtrudniejsze ścieżki w EuroForge `DC-ALPHA`: **Inter-VRF Route Leaking** między `TEN-PRODUCTION:VRF-PROD` i `TEN-SHARED:VRF-SHARED` (`CON-SHARED-DNS-AD` o zakresie `global` oraz flagach `shared + public`), **North-South L3Out** przez `ALPHA-BL-105` (`Node 115`, `L3OUT-WAN-BGP`, `EXTEPG-CORP-WAN`), **Policy-Based Redirect (PBR)** przezroczyście wstawiające `FW-ALPHA-HA` (`10.10.250.10`) bez zmiany bramy domyślnej oraz **Out-of-Policy Deny** na Border vs Ingress Leaf.',
      keyConcepts: [
        {
          term: 'Wymagania Inter-VRF Leaking (kontrakt `global` + podsieci `shared`)',
          detail: 'W przejściach `#07` i `#08` `VRF-PROD` oraz `VRF-SHARED` (`10.90.0.0/24`) wymieniają trasy tylko przy spełnieniu 3 warunków: (1) `CON-SHARED-DNS-AD` ma `scope=global`, (2) podsieć dostawcy (`10.90.0.1/24`) ma `Shared between VRFs`, oraz (3) podsieć konsumenta (`BD-APP-102` `10.102.1.1/24`) również ma `Shared between VRFs` — inaczej ścieżka powrotna (`#08`) upada!'
        },
        {
          term: 'Egzekwowanie wejściowe w Inter-VRF (`Global pcTag`)',
          detail: 'Dostawca `EPG-SHARED-DNS-AD` otrzymuje unikalny w fabryce **globalny `pcTag`** (`<16384`, np. `10900`), dzięki czemu leaf `VRF-PROD` sprawdza `sclass -> global dclass` w swoich `zoning-rule`, a `VRF-SHARED` otrzymuje prefiks `10.102.1.0/24` dla ruchu zwrotnego.'
        },
        {
          term: 'L3Out North-South (klasyfikacja LPM `EXTEPG` `sclass`/`dclass`)',
          detail: 'W przejściach `#09` i `#10` `ALPHA-BL-105` (`Node 115`) utrzymuje eBGP `AS 65100 <-> 65500` z `WAN-RTR-01`. Ruch przychodzący z `172.16.10.50` jest klasyfikowany przez LPM do `EXTEPG-CORP-WAN` (`172.16.0.0/12` -> `pcTag 49154`), a wychodzący wymaga flagi `public` na `BD-WEB-101` oraz podpięcia do `L3OUT-WAN-BGP`.'
        },
        {
          term: 'Przepisanie MAC w Service Graph PBR (`Node -> FW-ALPHA-HA -> Node`)',
          detail: 'W przejściu `#11` reguła `zoning-rule` wskazuje akcję **`redir`**: leaf podmienia docelowy MAC na `FW-ALPHA-HA` (`00:50:56:fa:01:10`), zachowując oryginalny docelowy IP (`10.102.1.21`), a po inspekcji zapory dostarcza pakiet do odbiorcy.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #07 — Inter-VRF Production do Shared DNS (TEN-PRODUCTION -> TEN-SHARED)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) na `Node 111` `Po10`.',
            '2. **Dest EP**: `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`) na `Node 114` `Eth1/12`.',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-90` (`Node 114`, `BD-SHARED-DNS-AD`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`, `VRF-PROD`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: Globalny `pcTag 10900` (`EPG-SHARED-DNS-AD`, zakres `global`) z wycieku `10.90.0.0/24` / `10.90.0.53` w `VRF-PROD`.',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` wchodzi w `VRF-PROD`; LPM trafia w wyciek `10.90.0.0/24` (lub `/32` wskazujący `VRF-SHARED` VNID `2883585` / TEP `10.0.16.114`).',
            '8. **Policy Zoning Rule**: `CON-SHARED-DNS-AD` (`scope=global`, `UDP/53`, `TCP/53`) w `VRF-PROD` (`16387 -> 10900`).',
            '9. **Forwarding Lookup**: Bezpośredni PTEP `10.0.16.114` (jeśli w buforze) lub Spine Proxy IPv4 TEP w docelowym `VRF-SHARED` (`2883585`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.16.114` lub Spine Proxy, **Dest VRF VNID: `2883585`**, `sclass: 16387`, `PA=1` przy znanym `dclass`).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje bezpośrednio w `VRF-SHARED` (`2883585`), przepisuje `src MAC = 00:22:BD:F8:19:FF`, `dst MAC = 00:50:56:90:00:53`, taguje `vlan-90`.',
            '12. **Egress Classification**: `vlan-90` (`EPG-SHARED-DNS-AD`) na `Eth1/12`.',
            '13. **Return Path**: Obsługiwany w Walk `#08` (wymaga wycieku `10.102.1.0/24` do `VRF-SHARED`).',
            '14. **Expected Evidence Command**: `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 10900` na `Node 111`.',
            '15. **Troubleshooting Decision**: Jeśli brakuje `10.90.0.0/24` w `VRF-PROD`, sprawdź `CON-SHARED-DNS-AD` `scope=global` i flagę `shared` na `BD-SHARED-DNS-AD`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #08 — Odpowiedź zwrotna Inter-VRF (TEN-SHARED -> TEN-PRODUCTION)',
          detail: [
            '1. **Source EP**: `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`) na `Node 114` `Eth1/12`.',
            '2. **Dest EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) na `Node 111` `Po10`.',
            '3. **Access Encap**: `vlan-90` (`Node 114`) -> `vlan-1102` (`Node 111`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 10900` (globalny `EPG-SHARED-DNS-AD`).',
            '5. **Source EPG/ESG**: `EPG-SHARED-DNS-AD` (`BD-SHARED-DNS-AD`, `VRF-SHARED` `VNID 2883585`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) rozwiązany przez wyciek `10.102.1.0/24` w `VRF-SHARED` (lub `PA=0` na zimno).',
            '7. **Routing VRF/LPM**: `Node 114` routuje w `VRF-SHARED` (`2883585`); LPM trafia w **wyciek prefiksu konsumenta `10.102.1.0/24`** (obecny tylko z flagą `shared` na `BD-APP-102` lub EPG!).',
            '8. **Policy Zoning Rule**: Odwrotna reguła `CON-SHARED-DNS-AD` w `VRF-SHARED` (`10900 -> 16387`, port źródłowy `53` / established).',
            '9. **Forwarding Lookup**: Bezpośredni PTEP `10.0.16.111` (z zapytania Walk `#07` lub `/32`) w `VRF-PROD` (`2818049`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.114`, `Outer Dst: 10.0.16.111`, **Dest VRF VNID: `2818049`**, `sclass: 10900`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 111` dekapsuluje w `VRF-PROD` (`2818049`), przepisuje `dst MAC = 00:50:56:81:02:21`, wysyła `Po10` `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`).',
            '13. **Return Path**: Domyka dwukierunkową transakcję DNS (`Walk #07 <-> Walk #08`).',
            '14. **Expected Evidence Command**: `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED` na `Node 114`.',
            '15. **Troubleshooting Decision**: **Pułapka #1 Inter-VRF w ACI**: `BD-APP-102` pozostała `private` bez `shared`! Walk `#07` dociera do `DNS-01`, ale Walk `#08` ginie na `Node 114`, bo `VRF-SHARED` nie ma trasy do `10.102.1.0/24`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #09 — North-South zewnętrzny WAN do Web (Border Leaf -> Compute Leaf)',
          detail: [
            '1. **Source EP**: Klient korporacyjny `172.16.10.50` za `WAN-RTR-01` (`AS 65500`).',
            '2. **Dest EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '3. **Access Encap**: Routowany SVI `L3OUT-WAN-BGP` `vlan-3901` na `ALPHA-BL-105` (`Node 115` `Eth1/47`).',
            '4. **Ingress Classification (`sclass`)**: `Node 115` wykonuje LPM na źródłowym IP `172.16.10.50` -> trafia w `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `sclass 49154`).',
            '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`, `VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` (`EPG-WEB`) przy buforowanym `10.101.1.11` na `Node 115`, inaczej `PA=0` na Spine Proxy.',
            '7. **Routing VRF/LPM**: `Node 115` routuje w `VRF-PROD` (`2818049`) do `10.101.1.11/32` lub wszechobecnej `10.101.1.0/24`.',
            '8. **Policy Zoning Rule**: `CON-WAN-TO-WEB` (`scope 2818049`, `49154 -> 16386`, `TCP/443`).',
            '9. **Forwarding Lookup**: Bezpośredni iVXLAN na `Node 113` (`10.0.16.113`) lub Spine Proxy IPv4 TEP (`10.0.0.33`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.115`, `Outer Dst: 10.0.16.113` lub `10.0.0.33`, `VNID: 2818049`, `sclass: 49154`, `PA=1/0`).',
            '11. **Dest Leaf Processing**: `Node 113` dekapsuluje w `VRF-PROD`, sprawdza `49154 -> 16386` przy `PA=0`, przepisuje `dst MAC = 00:50:56:81:01:11`, wyprowadza `Eth1/5` `vlan-101`.',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`).',
            '13. **Return Path**: Walk `#10` (`Node 113 -> Node 115 -> WAN-RTR-01`).',
            '14. **Expected Evidence Command**: `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 49154` na `Node 115`.',
            '15. **Troubleshooting Decision**: Jeśli `172.16.10.50` dostaje `pcTag 15` zamiast `49154`, sprawdź, czy `External Subnets for External EPG` ma `172.16.0.0/12` z `import-security`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #10 — South-North Web do zewnętrznego WAN (Compute Leaf -> Border Leaf)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: Klient korporacyjny `172.16.10.50` osiągalny za `WAN-RTR-01` przez `ALPHA-BL-105/106`.',
            '3. **Access Encap**: `vlan-101` na `Node 113` `Eth1/5` -> `vlan-3901` na `Node 115` `Eth1/47`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `public`, podpięta do `L3OUT-WAN-BGP`).',
            '6. **Dest Class (`dclass`)**: `Node 113` wyznacza `dclass 49154` (`EXTEPG-CORP-WAN`) z prefiksu MP-BGP VPNv4 `172.16.0.0/12` zaimportowanego od Border Leaf `Node 115/116`.',
            '7. **Routing VRF/LPM**: `dst MAC == 00:22:BD:F8:19:FF` wchodzi w `VRF-PROD`; LPM trafia w `172.16.0.0/12` przez next-hop TEP `10.0.16.115` / `10.0.16.116` (ECMP).',
            '8. **Policy Zoning Rule**: Reguła zwrotna `CON-WAN-TO-WEB` (`16386 -> 49154`, `TCP/443`) egzekwowana **na wejściu `Node 113`** (`PA=1`).',
            '9. **Forwarding Lookup**: Underlay ECMP przez spine do `ALPHA-BL-105` (`10.0.16.115`) lub `ALPHA-BL-106` (`10.0.16.116`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.16.115`, `VNID: 2818049`, `sclass: 16386`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 115` dekapsuluje w `VRF-PROD`, pomija kontrolę (`PA=1`), trasuje w `vlan-3901` (`Eth1/47`) na MAC `WAN-RTR-01`.',
            '12. **Egress Classification**: Routowany `vlan-3901` (`L3OUT-WAN-BGP`).',
            '13. **Return Path**: `WAN-RTR-01` kieruje `172.16.10.50 -> 10.101.1.11` z powrotem na `Node 115/116` (wymaga `BD-WEB-101` `public` + powiązania BD-to-L3Out dla rozgłaszania `10.101.1.0/24` do `AS 65500`!).',
            '14. **Expected Evidence Command**: `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` na `Node 113` + `show bgp ipv4 unicast neighbors <wan-ip> advertised-routes` na `Node 115`.',
            '15. **Troubleshooting Decision**: Gdy brak `172.16.0.0/12` na `Node 113`, sprawdź **Route Reflector (`ALPHA-SPINE-101/102`)** oraz sesje MP-BGP VPNv4!'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #11 — Wstawienie zapory Service Graph PBR (Leaf -> FW-ALPHA-HA -> Leaf)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `App-01` (`10.102.1.21`) na `Node 111` `Po10` (przez VIP `FW-ALPHA-HA` `10.10.250.10` / `00:50:56:fa:01:10` na `Node 111/112` `BD-PBR-SVC`).',
            '3. **Access Encap**: `vlan-101` (`Web-01`) -> `vlan-250` (`FW-ALPHA-HA`) -> `vlan-1102` (`App-01`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) na etapie 1; po inspekcji `FW-ALPHA-HA` zwraca ramkę na konektor `vlan-251`/`vlan-250`.',
            '5. **Source EPG/ESG**: `EPG-WEB` na etapie 1; shadow/redirect EPG Service Graph na etapie 2.',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) wyzwala `zoning-rule` PBR.',
            '7. **Routing VRF/LPM**: `Node 113` trasuje `10.102.1.21` w `VRF-PROD` (`2818049`); kontrakt trafia w akcję **`redir` (`Service Graph PBR`)** zamiast zwykłego `permit`.',
            '8. **Policy Zoning Rule**: `zoning-rule scope 2818049` (`16386 -> 16387`, `TCP/8443`) wskazuje na **PBR Redirect Group** (`10.10.250.10`, `00:50:56:fa:01:10`, śledzone przez IP SLA).',
            '9. **Forwarding Lookup**: `Node 113` enkapsuluje w stronę vPC TEP `Node 111/112` (`10.0.16.211`), zachowując wewnętrzne `dst IP = 10.102.1.21`.',
            '10. **Fabric iVXLAN Encap**: Etap 1 między-leaf iVXLAN (`10.0.16.113 -> 10.0.16.211`, `VNID 2818049`, `sclass 16386`, PBR redirect); etap 2 dostarczany lokalnie na `Node 111` (bez spine, jeśli `App-01` jest lokalny!).',
            '11. **Dest Leaf Processing**: `Node 111` przepisuje **L2 `dst MAC = 00:50:56:fa:01:10`** (`FW-ALPHA-HA`); zapora odsyła na `00:22:BD:F8:19:FF` -> `Node 111` kieruje do `App-01`.',
            '12. **Egress Classification**: `vlan-250` do `FW-ALPHA-HA`, następnie `vlan-1102` (`EPG-APP`).',
            '13. **Return Path**: Symetryczny PBR hashuje `App-01 -> Web-01` z powrotem na ten sam VIP `FW-ALPHA-HA` (`Src/Dst IP`), zachowując stanowy TCP!',
            '14. **Expected Evidence Command**: `show service redir info` + `show zoning-rule scope 2818049 | grep -i redir` na `Node 113` i `Node 111`.',
            '15. **Troubleshooting Decision**: Sprawdź stan zdrowia w `show service redir info` (`enabled` vs `down`); błąd IP-SLA lub asymetria hasha zrywa sesje TCP.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #12 — Bezpośrednie odrzucenie L3 poza polityką na Border Leaf vs Ingress Leaf',
          detail: [
            '1. **Source EP**: Zewnętrzny host `172.16.10.50` (`EXTEPG-CORP-WAN`, `sclass 49154`) próbujący niedozwolonego `TCP/22` do `DB-01` (`10.103.1.41`, `Node 111`), lub `Web-01` (`Node 113`) na zewnątrz.',
            '2. **Dest EP**: `DB-01` (`10.103.1.41`, `dclass 16388`) lub `172.16.10.50` (`dclass 49154`).',
            '3. **Access Encap**: `vlan-3901` na `Node 115` (`L3OUT-WAN-BGP`) lub `vlan-101` na `Node 113` (`EPG-WEB`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 49154` (na Border Leaf `Node 115`) lub `sclass 16386` (na Compute Leaf `Node 113`).',
            '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (ruch przychodzący) lub `EPG-WEB` (wychodzący).',
            '6. **Dest Class (`dclass`)**: Jeśli `Node 115` buforuje `10.103.1.41 -> dclass 16388` (lub `Node 113` zna `172.16.0.0/12 -> 49154`), **`dclass` jest znany na wejściu**; przy zimnym buforze `Node 115` nie zna `dclass`.',
            '7. **Routing VRF/LPM**: `VRF-PROD` (`2818049`) znajduje ważną trasę LPM w obu kierunkach — routing NIE jest problemem!',
            '8. **Policy Zoning Rule**: Żaden `vzBrCP` nie dopuszcza `TCP/22` między `49154` i `16388` (lub `16386` i `49154`), więc TCAM trafia w niejawne **`deny` (`policyDrop`)**.',
            '9. **Forwarding Lookup**: **Border Deny (`Node 115`) / Compute Ingress Deny (`Node 113`)**, gdy `dclass` jest znany (`PA=1` odrzuca PRZED iVXLAN!); lub **Destination Leaf Deny (`Node 111`)**, gdy `Node 115` wysłał na zimno z `PA=0`!',
            '10. **Fabric iVXLAN Encap**: **Brak** przy odrzuceniu wejściowym (`Node 115`/`113`); przechodzi przez fabrykę (`PA=0`, `sclass 49154`) TYLKO przy zimnym chybieniu na Border Leaf przed odrzuceniem na `Node 111`.',
            '11. **Dest Leaf Processing**: Nieosiągany przy odrzuceniu na wejściu; przy `PA=0` `Node 111` wyznacza `dclass 16388` i zwiększa `policyDrop`.',
            '12. **Egress Classification**: Brak transmisji na porcie wyjściowym.',
            '13. **Return Path**: Brak (pakiet po cichu odrzucony w TCAM ASIC).',
            '14. **Expected Evidence Command**: `show logging ip access-list internal packet-log deny` + `show system internal policy-mgr stats` / ELAM na `Node 115` i `Node 111`.',
            '15. **Troubleshooting Decision**: Zawsze sprawdzaj liczniki `policyDrop` na **obu** przełącznikach leaf (`Node 115`/`113` oraz `Node 111`), bo `PA=0` przenosi odrzucenia zimnego startu na docelowy leaf!'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne, ryzyka operacyjne i deterministyczne wycofanie',
          detail: 'Warunki wstępne: zweryfikuj MP-BGP Route Reflector (`ALPHA-SPINE-101/102`), kontrakty `scope=global` i sondy IP-SLA `FW-ALPHA-HA` przed uruchomieniem Inter-VRF, L3Out lub PBR. Ryzyko operacyjne: nakładające się prefiksy `0.0.0.0/0` w `EXTEPG`, brak flagi `shared` w BD konsumenta albo PBR bez hashowania symetrycznego zrywają sesje. Wycofanie: usuń `fvRsGraphAtt` z `vzSubj` dla natychmiastowego obejścia PBR lub przywróć flagi `shared`/`public` z migawki APIC.'
        }
      ],
      cliTitles: [
        'Sprawdzenie wycieku tras Inter-VRF i globalnych reguł TCAM (Simulated evidence)',
        'Weryfikacja klasyfikacji L3Out EXTEPG i stanu przekierowania Service Graph PBR (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route` potwierdza dwukierunkowy wyciek tras (`10.90.0.0/24` w `VRF-PROD` oraz `10.102.1.0/24` w `VRF-SHARED`); BGP na `Node 115` wykazuje `172.16.0.0/12` (`pcTag 49154`) i rozgłoszenie `10.101.1.0/24`; `show service redir info` potwierdza `10.10.250.10` (`enabled`).',
      comparisonTable: {
        title: 'Macierz podsumowująca: ACI Packet Walks #07–#12 (Inter-VRF, L3Out, PBR i Border Deny)',
        headers: ['Przejście', 'Główny mechanizm', 'Kluczowy wymóg routingu', 'Miejsce egzekwowania polityki'],
        rows: [
          ['`#07` Prod -> Shared DNS', 'Kontrakt Inter-VRF `global`', 'Podsieć `BD-SHARED-DNS-AD` `shared + public`', 'Wejściowy leaf `VRF-PROD` (`PA=1`, `sclass -> global dclass`)'],
          ['`#08` Shared DNS -> Prod Reply', 'Wyciek zwrotny Inter-VRF', '`BD-APP-102` MUSI mieć `shared`', 'Wyjściowy leaf `VRF-SHARED` (`10900 -> 16387`)'],
          ['`#09` External WAN -> Web', 'Wejście L3Out (`BL -> Leaf`)', '`EXTEPG-CORP-WAN` `import-security`', 'Border Leaf (`PA=1`) lub Compute Leaf (`PA=0`)'],
          ['`#10` Web -> External WAN', 'Wyjście L3Out (`Leaf -> BL`)', '`BD-WEB-101` `public` + BD-to-L3Out + Spine RR', 'Compute Leaf (`PA=1` z zaimportowanego BGP `dclass`)'],
          ['`#11` Service Graph PBR', 'Przepisanie MAC `redir`', 'Symetryczny PBR hash + `BD-PBR-SVC` IP-SLA', 'Consumer Leaf -> `FW-ALPHA-HA` -> Provider Leaf'],
          ['`#12` Out-of-Policy Deny', 'Niejawny `policyDrop` TCAM', 'Trasa LPM istnieje; brak kontraktu', 'Ingress/Border Leaf (`PA=1`) lub Dest Leaf (`PA=0`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Walk #07 dociera do DNS-01 (10.90.0.53) na Node 114 (widoczne w tcpdump), ale App-01 (10.102.1.21) nie otrzymuje odpowiedzi DNS',
          causes: [
            'Podsieć `BD-APP-102` `10.102.1.1/24` pozostała `private` bez włączonej flagi `Shared between VRFs`.',
            'Ponieważ `VRF-SHARED` nie ma `10.102.1.0/24` w tablicy RIB (`Walk #08`), `Node 114` odrzuca odpowiedź DNS na chybieniu LPM.'
          ],
          resolution: [
            'Uruchom `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED` na `Node 114`, potwierdzając brak prefiksu zwrotnego.',
            'Włącz `Shared between VRFs` na podsieci `BD-APP-102` (`10.102.1.1/24`) i upewnij się, że `CON-SHARED-DNS-AD` ma `scope=global`.'
          ]
        },
        {
          symptom: 'Ruch PBR w Walk #11 dociera do FW-ALPHA-HA w pierwszym etapie, ale ginie natychmiast po powrocie z FW-ALPHA-HA do ACI',
          causes: [
            'Niezgodność symetrycznego PBR lub konektora 2-arm/1-arm skierowała pakiet powrotny do złego EPG lub wywołała pętlę PBR.',
            'Śledzenie IP-SLA oznaczyło `10.10.250.10` jako `down` albo `FW-ALPHA-HA` nie ma ARP/trasy do `00:22:BD:F8:19:FF`.'
          ],
          resolution: [
            'Sprawdź `show service redir info` i `show endpoint ip 10.10.250.10 detail` na `Node 111`.',
            'Zweryfikuj interfejsy Service Graph (`BD-PBR-SVC`), `Disable IP Data-plane Learning` i symetryczne hashowanie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W komunikacji Inter-VRF (Walks #07 i #08) dlaczego podsieć Bridge Domain *konsumenta* również musi mieć flagę `Shared between VRFs`?',
          a: 'B1-B2: Oznaczenie jako `shared` wyłącznie podsieci dostawcy wprowadzi jego trasę do VRF konsumenta dla zapytań wychodzących, ale VRF dostawcy nadal nie będzie miał trasy powrotnej do konsumenta. Szczegóły Senior: W EuroForge `CON-SHARED-DNS-AD` (`scope=global`) przekazuje `10.90.0.0/24` do `VRF-PROD` dzięki `shared + public` na `BD-SHARED-DNS-AD`. Jeśli `BD-APP-102` (`10.102.1.1/24`) nie ma `shared`, `VRF-SHARED` nie otrzyma `10.102.1.0/24` i odrzuci odpowiedzi DNS na `Node 114`. Dopytanie: Gdzie umieścić flagę `shared`? Na BD konsumenta (lub selektywnie na podsieci EPG).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wpis `0.0.0.0/0` w `External EPG` L3Out jest niebezpieczny dla klasyfikacji `sclass`/`dclass` w `VRF-PROD`?',
          a: 'B1-B2: Ponieważ `EXTEPG` klasyfikuje ruch zewnętrzny przez Longest Prefix Match, szeroki `0.0.0.0/0` może objąć inne strefy lub nadać błędny `pcTag`. Szczegóły Senior: Na `ALPHA-BL-105` (`Node 115`) `EXTEPG-CORP-WAN` używa `172.16.0.0/12` (`sclass 49154`). Gdy inny L3Out definiuje `0.0.0.0/0` z `import-security`, a zabraknie dokładniejszego prefiksu, LPM może zlać strefy zewnętrzne w jeden zbyt szeroki `pcTag` albo kolidować z wyciekami tras. Dopytanie: Która flaga steruje klasyfikacją bezpieczeństwa? `External Subnets for External EPG` (`import-security`), niezależnie od `Export/Import Route Control`.',
          difficulty: 'Expert'
        },
        {
          q: 'Jak Service Graph PBR w ACI przekierowuje ruch do `FW-ALPHA-HA` bez zmiany bramy domyślnej na serwerach?',
          a: 'B1-B2: Leaf nadal routuje przez Anycast Gateway `00:22:BD:F8:19:FF`, ale akcja `redir` w kontrakcie przepisuje docelowy adres L2 MAC na MAC zapory zamiast MAC serwera. Szczegóły Senior: W Walk #11 `Node 113` dopasowuje `16386 -> 16387` (`TCP/8443`) do reguły PBR, enkapsuluje do `Node 111` (gdzie stoi `FW-ALPHA-HA`) i podstawia `dst MAC = 00:50:56:fa:01:10` przy zachowaniu `dst IP = 10.102.1.21`. Po inspekcji `FW-ALPHA-HA` odsyła pakiet na `00:22:BD:F8:19:FF` do końcowej dostawy na `App-01`. Dopytanie: Co zapobiega pętli na ścieżce powrotnej? Oddzielne reguły konektorów PBR i hashowanie symetryczne.',
          difficulty: 'Senior'
        },
        {
          q: 'W Walk #09 vs #10 (North-South L3Out) dlaczego ruch wychodzący z `Web-01` może upaść na `Node 113`, nawet gdy `Node 115` (`ALPHA-BL-105`) ma pełne trasy eBGP do `WAN-RTR-01`?',
          a: 'B1-B2: Border Leaf uczą się tras eBGP lokalnie, ale przełączniki obliczeniowe jak `Node 113` otrzymują je wyłącznie przez MP-BGP VPNv4 z Route Reflector na spine (`ALPHA-SPINE-101/102`). Szczegóły Senior: Jeśli na `ALPHA-SPINE-101/102` brakuje sesji Route Reflector (`bgpRRNodePEp`) lub w `L3OUT-WAN-BGP` brakuje konfiguracji `Import Route Control` / importu `External Subnets`, prefiks `172.16.0.0/12` istnieje na `Node 115`, lecz nie dociera do `Node 113` — przez co `Node 113` odrzuca pakiety z `Web-01` na chybieniu LPM przed enkapsulacją iVXLAN. Dopytanie: Jak zweryfikować dystrybucję z RR? Uruchom `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` na `Node 113`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja wycieku Inter-VRF, klasyfikacji L3Out i przekierowania PBR',
        objectives: [
          'Prześledzić obie strony rozwiązywania DNS Inter-VRF (`Walk #07` i `Walk #08`).',
          'Zweryfikować przydział `pcTag` dla `EXTEPG-CORP-WAN` na `ALPHA-BL-105` oraz stan PBR na `Node 111`.'
        ],
        steps: [
          'Sprawdź `show ip route` w obu `VRF-PROD` i `VRF-SHARED`, potwierdzając dwukierunkowy wyciek.',
          'Przejrzyj `show bgp ipv4 unicast` oraz `show zoning-rule scope 2818049` na `Node 115` dla `pcTag 49154`.',
          'Uruchom `show service redir info` na `Node 111`, aby zweryfikować stan zdrowia `FW-ALPHA-HA`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-ep-walks-13-to-18-discovery-fail
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-walks-13-to-18-discovery-fail',
    {
      title: 'ACI Packet Walks #13–#18: Виявлення хостів, розвʼязання ARP/ND, дропи тихих хостів та мобільність ВМ',
      designBrief:
        'Розберіть проходження #13–#18 для виявлення й мобільності: збіг/промах Spine Proxy, ARP за arpFlood=off, Unknown Unicast flood проти proxy drop, IPv6 NS/NA, vMotion із bounce-записами та збій тихої міграції без GARP.',
      overview:
        'За стабільного стану трафік в ACI йде передбачувано, але реальні аварії трапляються під час **холодного виявлення хостів**, **розвʼязання адрес** та **живої міграції ВМ**. Проходження **#13–#18** деталізують кожен крок цих переходів у `DC-ALPHA`: збіг проти промаху Spine Proxy (`#13`), приглушення ARP за `arpFlood=off` (`#14`), L2 Unknown Unicast flood проти proxy drop (`#15`), IPv6 Neighbor Solicitation (`#16`), чистий ESXi vMotion із записом bounce `B` (`#17`) та механіку **збою тихої міграції без GARP** (`#18`).',
      keyConcepts: [
        {
          term: 'Збіг проти промаху Spine COOP та тригер L3 Glean (`Walk #13`)',
          detail: 'Коли `Node 111` шле L3-пакет на некешований `10.101.1.12` до Spine Proxy IPv4 TEP (`10.0.0.33`): за **збігу COOP** spine пересилає на `Node 114`; за **промаху COOP** spine дропає пакет або запускає **ARP Glean** по `BD-WEB-101`.'
        },
        {
          term: 'Оптимізація ARP Request/Reply за `arpFlood=off` (`Walk #14`)',
          detail: 'За `arpFlood=no` `Node 113` перехоплює ARP Request від `Web-01` до `10.101.1.12` і передає юнікастом через Spine Proxy (`10.0.0.33`) прямо на `Node 114`, не заливаючи інші leaf. Юнікаст ARP Reply від `Web-02` оновлює `Node 114`, COOP і `Node 113`.'
        },
        {
          term: 'Потік IPv6 Neighbor Solicitation / Advertisement (`Walk #16`)',
          detail: 'IPv6-хост шле ICMPv6 NS на `FF02::1:FF00:0012` (`33:33:ff:00:00:12`). За `arpFlood=no` ACI приглушує multicast через Spine Proxy для відомих `/128`, а за `arpFlood=yes` заливає NS у GIPo.'
        },
        {
          term: 'vMotion Bounce проти чорної діри тихої міграції (`Walks #17 & #18`)',
          detail: 'Під час vMotion `App-01` (`Node 111 -> Node 114`) RARP/GARP від ESXi миттєво навчає `Node 114`, оновлює COOP і створює `B` на `Node 111`. Якщо GARP/RARP вимкнено (`Walk #18`), `Node 114` не дізнається про ВМ, а `Node 111` утримує застарілий `L` запис до старіння `900с`!'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #13 — Відсутній цільовий EP при Hardware Proxy (Spine Hit проти Miss Drop)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`) на `Node 111` `Po10` шле початковий L3 TCP SYN до `Web-02` (`10.101.1.12` на `Node 114`, або до невивченого `10.101.1.99`).',
            '2. **Dest EP**: `Web-02` (`10.101.1.12`, невідомий `Node 111`, але є в COOP) проти відсутнього `10.101.1.99`.',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-101` (`Node 114` за збігу).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: **Невідомий на `Node 111`** (відома лише підмережа `/24` `10.101.1.0/24`, без `/32` `dclass 16386`).',
            '7. **Routing VRF/LPM**: `Node 111` влучає в `10.101.1.0/24` -> **Spine Proxy IPv4 Anycast TEP (`10.0.0.33`)**.',
            '8. **Policy Zoning Rule**: Пропущено на `Node 111` (`PA=0`) через відсутність `dclass`; перенесено на вихідний leaf!',
            '9. **Forwarding Lookup**: `Node 111` інкапсулює на `10.0.0.33` -> пошук COOP IPv4 на `ALPHA-SPINE-101`.',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.0.33`, `VNID: 2818049`, `sclass: 16387`, **`PA=0`**).',
            '11. **Dest Leaf Processing**: **Hit (`10.101.1.12`)**: Spine міняє Outer Dst на `10.0.16.114`; `Node 114` бере `dclass 16386`, перевіряє `16387 -> 16386` (`PA=0`) і доставляє `Web-02`. **Miss (`10.101.1.99`)**: Spine дропає пакет (або запускає L3 Glean ARP по `BD-WEB-101`).',
            '12. **Egress Classification**: `vlan-101` на `Node 114` `Eth1/5` (Hit) або відсутня (Miss drop).',
            '13. **Return Path**: За Hit `Web-02` відповідає напряму `10.0.16.114 -> 10.0.16.111` (`PA=1`), навчаючи `Node 111`; за Miss Glean ARP Reply заповнює `Node 114` і COOP.',
            '14. **Expected Evidence Command**: `show coop internal info repo ep key 2818049 10.101.1.12` на `ALPHA-SPINE-101` + `show policy-map interface control-plane` на `Node 114`.',
            '15. **Troubleshooting Decision**: Якщо падає при Spine Hit, перевірте `zoning-rule` (`PA=0`) на `Node 114`; при постійному Miss перевірте відповідь хоста на ARP Glean і дропи CoPP.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #14 — ARP Request/Reply за вимкненого ARP Flooding (arpFlood=no)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`) на `Node 114` `Eth1/5` (є в COOP).',
            '3. **Access Encap**: `vlan-101` на `Node 113` і `Node 114` (`BD-WEB-101`, `arpFlood=no`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: Цільовий IP `10.101.1.12` визначається кешем `Node 113` або Spine COOP (`dclass 16386`).',
            '7. **Routing VRF/LPM**: Широкомовний ARP (`FF:FF:FF:FF:FF:FF`, Target `10.101.1.12`) перехоплюється ARP proxy на `Node 113` замість флуду в GIPo.',
            '8. **Policy Zoning Rule**: Той самий EPG (`16386 -> 16386`) — дозвіл.',
            '9. **Forwarding Lookup**: `Node 113` шле ARP Request юнікастом iVXLAN на `10.0.16.114` або Spine Proxy IPv4 TEP `10.0.0.33` (БЕЗ флуду на `Node 111/112`).',
            '10. **Fabric iVXLAN Encap**: Юнікаст iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.0.33` -> `10.0.16.114`, `BD VNID 16056421`, `sclass 16386`).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює ARP Request і віддає **лише** в `Eth1/5` (`vlan-101`) до `Web-02`.',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) на `Node 114` `Eth1/5`.',
            '13. **Return Path**: `Web-02` шле юнікаст ARP Reply на `Node 114` -> прямий iVXLAN `10.0.16.114 -> 10.0.16.113`, оновлюючи кеш `Node 113`.',
            '14. **Expected Evidence Command**: `show ip arp inspection statistics vlan 22` + `show system internal epm counters | grep -i arp` на `Node 113` і `Node 114`.',
            '15. **Troubleshooting Decision**: Якщо `Web-02` мовчав і вибув із COOP, `arpFlood=no` спричиняє дроп ARP на spine — увімкніть `arpFlood=yes` на цьому BD.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #15 — Unknown Unicast Flood проти Hardware Proxy Drop на тихому хості',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: Тихий прилад `00:50:56:81:01:99` (`10.101.1.99`, відсутній у `Node 113` і в COOP) на `Node 112` `Eth1/9`.',
            '3. **Access Encap**: `vlan-101` на `Node 113` -> `vlan-101` на `Node 112` (`BD-WEB-101` проти `BD-ERP-104`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: Невідомий (`00:50:56:81:01:99` відсутній усюди).',
            '7. **Routing VRF/LPM**: Пропущено (L2-юнікаст `dst MAC = 00:50:56:81:01:99`).',
            '8. **Policy Zoning Rule**: Дозвіл усередині EPG (за різних EPG з `PA=0` перевірив би вихідний leaf).',
            '9. **Forwarding Lookup**: За **`unkMacUcastAct=proxy`** `Node 113` шле на Spine Proxy MAC TEP (`10.0.0.32`). За **`unkMacUcastAct=flood`** — у BD GIPo (`225.1.101.1`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.0.32` [`proxy` -> дроп на spine!] проти `225.1.101.1` [`flood` -> усі leaf BD], `VNID: 16056421`).',
            '11. **Dest Leaf Processing**: У `proxy` **ніколи не доходить до `Node 112`** (дропається на `ALPHA-SPINE-101`). У `flood` `Node 112` видає кадр у порти BD (`Eth1/9`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) лише в режимі `flood`.',
            '13. **Return Path**: Після відповіді тихого хоста в `flood` `Node 112` вивчає MAC, оновлює COOP, і трафік стає прямим юнікастом.',
            '14. **Expected Evidence Command**: `moquery -c fvBD` (`unkMacUcastAct`) + `show coop internal info repo ep key 16056421 0050.5681.0199` на `ALPHA-SPINE-101`.',
            '15. **Troubleshooting Decision**: Тихі L2-приймачі за `unkMacUcastAct=proxy` втрачають 100% вхідного L2-трафіку на spine; перемкніть BD на `unkMacUcastAct=flood` або задайте статичний MAC.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #16 — Розвʼязання IPv6 Neighbor Solicitation (NS) та Advertisement (NA)',
          detail: [
            '1. **Source EP**: `Web-01` (`2001:db8:101::11/64`, `00:50:56:81:01:11`) на `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-02` (`2001:db8:101::12/64`, `00:50:56:81:01:12`) на `Node 114` `Eth1/5`.',
            '3. **Access Encap**: `vlan-101` на `Node 113` та `Node 114` (dual-stack `BD-WEB-101`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` через пошук `/128` у COOP IPv6 (або невідомий на холодному старті).',
            '7. **Routing VRF/LPM**: ICMPv6 NS іде на solicited-node multicast `FF02::1:FF00:12` (`33:33:ff:00:00:12`); `Node 113` перехоплює ND за `arpFlood=no`.',
            '8. **Policy Zoning Rule**: Дозвіл Intra-EPG (`16386 -> 16386`).',
            '9. **Forwarding Lookup**: За `arpFlood=no` (`unicastRoute=yes`) `Node 113` шле NS через Spine IPv6 Proxy TEP -> `Node 114` (або в GIPo `225.1.101.1` за `arpFlood=yes`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: Spine Proxy IPv6 TEP` або `225.1.101.1`, `VNID: 16056421`, `sclass: 16386`).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює NS і доставляє на `Web-02` (`Eth1/5` `vlan-101`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`).',
            '13. **Return Path**: `Web-02` відповідає юнікастним NA (`2001:db8:101::12 -> 2001:db8:101::11`), оновлюючи `Node 114`, COOP та кеш `Node 113` через `10.0.16.114 -> 10.0.16.113`.',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD detail` (фільтр `2001:db8:101::12`) + `show ipv6 neighbors vrf TEN-PRODUCTION:VRF-PROD` на `Node 113`/`114`.',
            '15. **Troubleshooting Decision**: Якщо IPv6 ND не працює при робочому IPv4, перевірте наявність IPv6 `fvSubnet` на `BD-WEB-101` (`limitIpLearnToIpSubnet` блокує `/128` без нього!).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #17 — Переміщення EP (VMware vMotion із GARP та Bounce-записом)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`), що шле трафік на мігруючий `App-01` (`10.102.1.21`, `00:50:56:81:02:21`).',
            '2. **Dest EP**: `App-01` переїжджає з `Node 111` `Po10` -> `Node 114` `Eth1/20` (vMotion `VCENTER-ALPHA-01`).',
            '3. **Access Encap**: `vlan-1102` (`EPG-APP`, `VP-VMM-DYN`) розгорнуто на обох `Node 111` і `Node 114`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` на `Node 113`; GARP від `App-01` на `Node 114` класифікується як `sclass 16387`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`Node 113`) -> `EPG-APP` (`Node 114`).',
            '6. **Dest Class (`dclass`)**: `Node 113` під час переходу ще кешує `10.102.1.21 -> dclass 16387` зі **старим PTEP `10.0.16.111`**!',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує в `VRF-PROD` (`2818049`), посилаючи пакети в польоті на старий TEP `10.0.16.111`.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1` на `Node 113`).',
            '9. **Forwarding Lookup**: На переключенні ESXi шле RARP/GARP на `Node 114` -> `Node 114` вивчає `App-01` -> COOP оновлює spine -> **`Node 111` перетворює `App-01` на Bounce Entry (`B` -> `10.0.16.114`)**.',
            '10. **Fabric iVXLAN Encap**: Пакет у польоті: `10.0.16.113 -> 10.0.16.111` (`VNID 2818049`, `PA=1`). `Node 111` влучає в `B` і **відбиває (bounce)** `10.0.16.111 -> 10.0.16.114`!',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює відбитий iVXLAN і доставляє `App-01` на `Eth1/20` `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) на `Node 114`.',
            '13. **Return Path**: `App-01` відповідає з `Node 114` (`10.0.16.114 -> 10.0.16.113`), і `Node 113` миттєво оновлює віддалений кеш на `10.0.16.114`.',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` на `Node 111` (`B` -> `10.0.16.114`), `Node 114` (`L`) та `ALPHA-SPINE-101` (`COOP` -> `10.0.16.114`).',
            '15. **Troubleshooting Decision**: Якщо втрачається більше 1–2 кадрів при vMotion, перевірте `B`-запис на `Node 111` і режим `Immediate` / `Pre-Provision` на `Node 114`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #18 — Збій тихої міграції з вимкненим GARP (чорна діра після переїзду)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`), що звертається до тихо переміщеної ВМ `App-01` (`10.102.1.21`).',
            '2. **Dest EP**: `App-01` мовчки переміщена з `Node 111` `Eth1/20` на `Node 114` `Eth1/20` з **вимкненим RARP/GARP** і без вихідного трафіку.',
            '3. **Access Encap**: `vlan-1102` на `Node 111` (старий) і `Node 114` (новий).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` на `Node 113`; на `Node 114` **відсутня будь-яка класифікація** для `App-01`, бо ВМ мовчала!',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `Node 113` тримає кеш `10.102.1.21 -> dclass 16387` на **застарілому `10.0.16.111`**, і COOP досі вказує на `10.0.16.111`!',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує на `10.0.16.111` (`Node 111`), оскільки ніхто не повідомив про переміщення.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` дозволяє `16386 -> 16387` (`PA=1`) на `Node 113` — контракт справний, але звʼязку немає!',
            '9. **Forwarding Lookup**: `Node 111` досі утримує `App-01` як **застарілий локальний (`L`) запис** на транку `Eth1/20` (лінк ESXi лишається UP!).',
            '10. **Fabric iVXLAN Encap**: `10.0.16.113 -> 10.0.16.111` (`VNID 2818049`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 111` видає кадри у старий порт `Eth1/20`, де ВМ вже немає -> **чорна діра до провалу 75% проби утримання (`675с`) і видалення на `900с`**!',
            '12. **Egress Classification**: `vlan-1102` на помилковому `Node 111`.',
            '13. **Return Path**: Відсутній (`App-01` не отримує пакетів і не відповідає з `Node 114`).',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` показує **`L` на `Node 111`** і **відсутність на `Node 114`**, тоді як `COOP` ще вказує на `10.0.16.111`!',
            '15. **Troubleshooting Decision**: Увімкніть **Notify Switches** / GARP/RARP на VMware DVS (`VCENTER-ALPHA-01`), ініціюйте ARP/ping із ВМ або очистьте `10.102.1.21` на `Node 111` для запуску glean.'
          ].join('\n')
        },
        {
          title: 'Передумови, операційні ризики та детермінований відкат',
          detail: 'Передумови: перевірте VMware DVS `Notify Switches = Yes` (`VCENTER-ALPHA-01`), IPv4/IPv6 підмережі BD і `Immediate`/`Pre-Provision` на VMM перед живим vMotion. Операційний ризик: вимкнення `Notify Switches` спричиняє до 15 хвилин (`900с`) простою при тихому vMotion, а `arpFlood=no` на L2-only BD блокує початкове виявлення. Відкат: очистьте застарілий локальний EP на старому leaf (`clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip <ip>`) для запуску glean або поверніть `arpFlood=yes` / `unkMacUcastAct=flood`.'
        }
      ],
      cliTitles: [
        'Трасування збігу/промаху COOP, приглушення ARP та стану Bounce при vMotion (Simulated evidence)',
        'Відновлення після збою тихої міграції без GARP на старому leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): під час здорового vMotion (`Walk #17`) `Node 111` показує `B` (`bounce -> 10.0.16.114`), тоді як `Node 114` і COOP вказують на `10.0.16.114`. При тихій міграції (`Walk #18`) `Node 111` лишається з `L`; очищення застарілого EP + `iping` викликають ARP glean і вивчення `10.102.1.21` на `Node 114`.',
      comparisonTable: {
        title: 'Зведена матриця: ACI Packet Walks #13–#18 (Виявлення, ND та мобільність)',
        headers: ['Проходження', 'Подія-тригер', 'Механізм у фабриці', 'Ознака збою при помилковій конфігурації'],
        rows: [
          ['`#13` Spine Proxy Hit vs Miss', 'Холодний L3-пакет (`dclass` невідомий)', 'Spine IPv4 Proxy `10.0.0.33` (`PA=0`)', 'Hit: дроп на вихідному leaf; Miss: дроп тихого хоста / glean'],
          ['`#14` ARP за `arpFlood=off`', 'Широкомовний ARP Request', 'Перехоплення -> Spine Proxy юнікаст на leaf', 'ARP до тихого/невивченого IP дропається на Spine'],
          ['`#15` Unk Unicast `proxy` vs `flood`', 'Невідомий MAC отримувача L2', 'Spine Proxy MAC `10.0.0.32` проти GIPo `225.1.101.1`', 'Тихий L2 MAC дропається на Spine у режимі `proxy`'],
          ['`#16` IPv6 Neighbor Solicitation', 'ICMPv6 NS (`FF02::1:FFxx:xxxx`)', 'ND Proxy/COOP `/128` проти GIPo `arpFlood=yes`', 'Відсутність IPv6-підмережі BD блокує вивчення `/128`'],
          ['`#17` Чистий vMotion з Bounce', 'ESXi RARP/GARP на новому leaf', 'Оновлення COOP + `B` запис на старому leaf', 'Втрата >1-2 кадрів, якщо VMM VLAN не розгорнутий заздалегідь'],
          ['`#18` Тиха міграція (без GARP)', 'Переїзд ВМ без RARP/GARP', 'Старий leaf тримає `L`; новий нічого не вчить', 'Чорна діра до `900с` до провалу 75% проби утримання']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ВМ втрачає звʼязок на 10–15 хвилин після кожного vMotion між ESXi на Node 111 і Node 114, а потім сама відновлюється',
          causes: [
            'На VMware DVS вимкнено `Notify Switches` (або ОС ігнорує RARP/GARP), тому `Node 114` не вивчає ВМ після переключення (`Walk #18`).',
            'Трафік іде на `Node 111`, доки його проби на 75% утримання (`675с`–`900с`) не зазнають невдачі й не зітруть застарілий `L` запис.'
          ],
          resolution: [
            'Перевірте `show endpoint ip <vm-ip> detail` одразу після vMotion, щоб підтвердити зависання `L` на `Node 111`.',
            'Увімкніть `Notify Switches = Yes` на VMware DVS (`VCENTER-ALPHA-01`) і задайте VMM Resolution Immediacy `Pre-Provision` / `Immediate`.'
          ]
        },
        {
          symptom: 'Нові ВМ у dual-stack BD-WEB-101 миттєво вивчають IPv4, але IPv6 Neighbor Discovery не створює записів `/128`',
          causes: [
            'На `BD-WEB-101` відсутня IPv6-підмережа `fvSubnet` (`2001:db8:101::1/64`) при ввімкненому `limitIpLearnToIpSubnet=yes`.',
            'Без IPv6 `fvSubnet` `Node 113` ігнорує вивчення `/128` і не має IPv6 Anycast Gateway для ND gleaning.'
          ],
          resolution: [
            'Перевірте `moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-WEB-101"\'` щодо наявності IPv6-підмережі.',
            'Додайте шлюз `2001:db8:101::1/64` у `BD-WEB-101` і перевірте появу `/128` у `show endpoint detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому vMotion без GARP на транковому порту ESXi спричиняє набагато довший збій в ACI, ніж перепідключення кабелю фізичного сервера?',
          a: 'B1-B2: Відключення фізичного кабелю гасить порт leaf і миттєво очищає локальні EP, тоді як транк ESXi лишається UP для інших ВМ, і старий leaf утримує застарілий локальний запис до спливу таймера. Деталі Senior: У Walk #18 `Node 111` `Eth1/20` обслуговує десятки ВМ `VMM-DOM-VMWARE`, тож переїзд однієї тихої ВМ на `Node 114` не викликає падіння лінку. Без RARP/GARP `Node 114` нічого не вчить, COOP далі вказує на `10.0.16.111`, і трафік іде в порожній порт до провалу 75% проб (`675с`–`900с`)! Уточнення: Як цьому запобігти у VMware? Тримати `Notify Switches = Yes` на DVS.',
          difficulty: 'Expert'
        },
        {
          q: 'У Walk #13 (холодний Spine Proxy), якщо `Node 111` не знаходить `dclass` для `10.101.1.12`, чому це не створює дірки безпеки?',
          a: 'B1-B2: Бо `Node 111` встановлює `Policy Applied = 0` та передає `sclass 16387` у заголовку iVXLAN, змушуючи `Node 114` визначити `dclass` і перевірити контракт до доставки. Деталі Senior: Хоча вхідний leaf пропускає TCAM через відсутній `dclass`, `Node 114` тримає `10.101.1.12` локально (`dclass 16386`) і зобовʼязаний виконати `zoning-rule scope 2818049` (`16387 -> 16386`) при `PA=0`. Після першої відповіді `Node 111` кешує `dclass 16386` і перемикається на `PA=1`. Уточнення: Що буде, якщо `Node 114` теж не має `10.101.1.12`? Пошук Spine Proxy COOP уже дав би промах і дроп/glean до `Node 114`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з ARP Request в ACI при `ARP Flooding = Off` (`arpFlood=no`) і коли він зазнає невдачі?',
          a: 'B1-B2: Вхідний leaf перехоплює ARP Request і пересилає його юнікастом через Spine Proxy на leaf власника IP, зазнаючи невдачі лише тоді, коли цільового IP зовсім немає в COOP. Деталі Senior: У Walk #14 ARP від `Web-01` до `10.101.1.12` не заливає `Node 111`/`112` — `Node 113` шле його через Spine Proxy (`10.0.0.33`) прямо на `Node 114`. Проте якщо `10.101.1.99` є тихим пристроєм поза COOP за `unkMacUcastAct=proxy`, Spine Proxy мовчки дропає L2 ARP Request. Уточнення: Чому L3 ping зі шлюзу будить `10.101.1.99`? Бо L3-промах запускає Glean ARP через GIPo.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Walk #15 (`unkMacUcastAct=proxy` проти `flood`) вимагає обережності перед переведенням активного VMware BD у режим `flood`?',
          a: 'B1-B2: Переведення `unkMacUcastAct=flood` розсилає кожен невідомий L2 юнікаст-кадр на всі leaf, де розгорнуто BD, споживаючи смугу та відкриваючи порти для невивченого трафіку. Деталі Senior: В EuroForge `DC-ALPHA` на `BD-APP-102` працюють динамічні навантаження VMM під `VCENTER-ALPHA-01` з `unkMacUcastAct=proxy`, щоб пошук COOP на spine відкидав недійсні чи застарілі MAC замість заливання GIPo `225.1.102.1` по всій фабриці. Перемикайте BD у `flood` лише для тихих L2-приладів або NLB Unicast разом із `Storm Control`. Уточнення: Чи обходить `unkMacUcastAct=flood` між-EPG контракти? Ні, `zoning-rule` діє при `sclass != dclass`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення та усунення збоїв виявлення й тихої міграції',
        objectives: [
          'Відрізнити `Walk #17` (vMotion із bounce) від `Walk #18` (чорна діра без GARP).',
          'Відпрацювати відновлення тихої міграції через очищення EPM + `iping` glean.'
        ],
        steps: [
          'Простежте прапорці `show endpoint` (`L` проти `B`) на `Node 111` та `Node 114` під час тестового переміщення.',
          'Перевірте IPv6-підмережу `BD-WEB-101` та вплив `arpFlood` на NS/NA.',
          'Змоделюйте завислий локальний EP на `Node 111` і приберіть його через `clear system internal epm endpoint`.'
        ]
      }
    },
    {
      title: 'ACI Packet Walks #13–#18: Wykrywanie hostów, rozwiązywanie ARP/ND, odrzucenia cichych hostów i mobilność VM',
      designBrief:
        'Prześledź przejścia #13–#18 dotyczące odkrywania i mobilności: trafienie vs chybienie Spine Proxy, ARP przy arpFlood=off, Unknown Unicast flood vs proxy drop, IPv6 NS/NA, vMotion z wpisem bounce oraz awarię cichej migracji bez GARP.',
      overview:
        'W stanie ustalonym ruch w ACI płynie przewidywalnie, natomiast realne awarie pojawiają się podczas **zimnego odkrywania hostów**, **rozwiązywania adresów** i **migracji VM na żywo**. Przejścia **#13–#18** rozkładają na czynniki pierwsze każdy etap tych zjawisk w `DC-ALPHA`: trafienie vs chybienie Spine Proxy (`#13`), tłumienie ARP przy `arpFlood=off` (`#14`), L2 Unknown Unicast flood vs odrzucenie proxy (`#15`), IPv6 Neighbor Solicitation (`#16`), czysty ESXi vMotion z wpisem bounce `B` (`#17`) oraz mechanikę **awarii cichej migracji bez GARP** (`#18`).',
      keyConcepts: [
        {
          term: 'Trafienie vs chybienie Spine COOP i wyzwalacz L3 Glean (`Walk #13`)',
          detail: 'Gdy `Node 111` wysyła pakiet L3 do niebuforowanego `10.101.1.12` na Spine Proxy IPv4 TEP (`10.0.0.33`): przy **trafieniu COOP** spine kieruje do `Node 114`; przy **chybieniu COOP** spine odrzuca pakiet lub uruchamia **ARP Glean** w `BD-WEB-101`.'
        },
        {
          term: 'Optymalizacja ARP Request/Reply przy `arpFlood=off` (`Walk #14`)',
          detail: 'Przy `arpFlood=no` `Node 113` przechwytuje ARP Request z `Web-01` do `10.101.1.12` i wysyła go unicastem przez Spine Proxy (`10.0.0.33`) wprost na `Node 114`, bez zalewania innych leaf. Unicastowy ARP Reply od `Web-02` odświeża `Node 114`, COOP i `Node 113`.'
        },
        {
          term: 'Przepływ IPv6 Neighbor Solicitation / Advertisement (`Walk #16`)',
          detail: 'Host IPv6 wysyła ICMPv6 NS na `FF02::1:FF00:0012` (`33:33:ff:00:00:12`). Przy `arpFlood=no` ACI tłumi multicast przez Spine Proxy dla znanych `/128`, a przy `arpFlood=yes` zalewa NS po GIPo.'
        },
        {
          term: 'vMotion z Bounce vs czarna dziura cichej migracji (`Walks #17 & #18`)',
          detail: 'Podczas vMotion `App-01` (`Node 111 -> Node 114`) RARP/GARP z ESXi od razu uczy `Node 114`, aktualizuje COOP i tworzy `B` na `Node 111`. Jeśli GARP/RARP wyłączono (`Walk #18`), `Node 114` nie poznaje VM, a `Node 111` utrzymuje stary wpis `L` aż do wygaśnięcia `900s`!'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #13 — Brak docelowego EP przy Hardware Proxy (Spine Hit vs Miss Drop)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`) na `Node 111` `Po10` wysyła pierwszy L3 TCP SYN do `Web-02` (`10.101.1.12` na `Node 114`, lub do nieznanego `10.101.1.99`).',
            '2. **Dest EP**: `Web-02` (`10.101.1.12`, nieznany na `Node 111`, znany w COOP) vs brakujący `10.101.1.99`.',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-101` (`Node 114` przy trafieniu).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: **Nieznany na `Node 111`** (znany jest tylko prefiks `/24` `10.101.1.0/24`, brak `/32` `dclass 16386`).',
            '7. **Routing VRF/LPM**: `Node 111` trafia w `10.101.1.0/24` -> **Spine Proxy IPv4 Anycast TEP (`10.0.0.33`)**.',
            '8. **Policy Zoning Rule**: Pominięte na `Node 111` (`PA=0`) z braku `dclass`; odroczone do docelowego leaf!',
            '9. **Forwarding Lookup**: `Node 111` enkapsuluje na `10.0.0.33` -> wyszukanie COOP IPv4 na `ALPHA-SPINE-101`.',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.111`, `Outer Dst: 10.0.0.33`, `VNID: 2818049`, `sclass: 16387`, **`PA=0`**).',
            '11. **Dest Leaf Processing**: **Hit (`10.101.1.12`)**: Spine zmienia Outer Dst na `10.0.16.114`; `Node 114` pobiera `dclass 16386`, sprawdza `16387 -> 16386` (`PA=0`) i dostarcza do `Web-02`. **Miss (`10.101.1.99`)**: Spine odrzuca pakiet (lub wyzwala L3 Glean ARP w `BD-WEB-101`).',
            '12. **Egress Classification**: `vlan-101` na `Node 114` `Eth1/5` (Hit) lub brak (Miss drop).',
            '13. **Return Path**: Przy Hit `Web-02` odpowiada bezpośrednio `10.0.16.114 -> 10.0.16.111` (`PA=1`), ucząc `Node 111`; przy Miss odpowiedź Glean ARP zasila `Node 114` i COOP.',
            '14. **Expected Evidence Command**: `show coop internal info repo ep key 2818049 10.101.1.12` na `ALPHA-SPINE-101` + `show policy-map interface control-plane` na `Node 114`.',
            '15. **Troubleshooting Decision**: Jeśli ginie na Spine Hit, sprawdź `zoning-rule` (`PA=0`) na `Node 114`; przy ciągłym Miss zweryfikuj odpowiedź hosta na ARP Glean i odrzucenia CoPP.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #14 — ARP Request/Reply przy wyłączonym ARP Flooding (arpFlood=no)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`) na `Node 114` `Eth1/5` (znany w COOP).',
            '3. **Access Encap**: `vlan-101` na `Node 113` i `Node 114` (`BD-WEB-101`, `arpFlood=no`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: Docelowy IP `10.101.1.12` rozwiązany przez bufor `Node 113` lub Spine COOP (`dclass 16386`).',
            '7. **Routing VRF/LPM**: Rozgłoszeniowy ARP (`FF:FF:FF:FF:FF:FF`, Target `10.101.1.12`) przechwytuje ARP proxy na `Node 113` zamiast zalewania GIPo.',
            '8. **Policy Zoning Rule**: Ten sam EPG (`16386 -> 16386`) — zezwolenie.',
            '9. **Forwarding Lookup**: `Node 113` wysyła ARP Request unicastem iVXLAN na `10.0.16.114` lub Spine Proxy IPv4 TEP `10.0.0.33` (ZERO zalewania `Node 111/112`).',
            '10. **Fabric iVXLAN Encap**: Unicast iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.0.33` -> `10.0.16.114`, `BD VNID 16056421`, `sclass 16386`).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje ARP Request i wysyła **wyłącznie** przez `Eth1/5` (`vlan-101`) do `Web-02`.',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) na `Node 114` `Eth1/5`.',
            '13. **Return Path**: `Web-02` odpowiada unicastem ARP Reply na `Node 114` -> bezpośredni iVXLAN `10.0.16.114 -> 10.0.16.113`, aktualizujący `Node 113`.',
            '14. **Expected Evidence Command**: `show ip arp inspection statistics vlan 22` + `show system internal epm counters | grep -i arp` na `Node 113` i `Node 114`.',
            '15. **Troubleshooting Decision**: Jeśli `Web-02` milczał i wygasł z COOP, `arpFlood=no` odrzuca ARP na spine — włącz `arpFlood=yes` w tej BD.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #15 — Unknown Unicast Flood vs Hardware Proxy Drop na cichym hoście',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: Ciche urządzenie `00:50:56:81:01:99` (`10.101.1.99`, nieznane na `Node 113` i brak w COOP) na `Node 112` `Eth1/9`.',
            '3. **Access Encap**: `vlan-101` na `Node 113` -> `vlan-101` na `Node 112` (`BD-WEB-101` vs `BD-ERP-104`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: Nieznany (`00:50:56:81:01:99` brak wszędzie).',
            '7. **Routing VRF/LPM**: Pominięty (ramka L2 unicast `dst MAC = 00:50:56:81:01:99`).',
            '8. **Policy Zoning Rule**: Zezwolenie Intra-EPG (przy różnych EPG i `PA=0` sprawdziłby docelowy leaf).',
            '9. **Forwarding Lookup**: Przy **`unkMacUcastAct=proxy`** `Node 113` wysyła na Spine Proxy MAC TEP (`10.0.0.32`). Przy **`unkMacUcastAct=flood`** — na BD GIPo (`225.1.101.1`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 10.0.0.32` [`proxy` -> drop na spine!] vs `225.1.101.1` [`flood` -> wszystkie leaf BD], `VNID: 16056421`).',
            '11. **Dest Leaf Processing**: W trybie `proxy` **nigdy nie dociera do `Node 112`** (odrzucone na `ALPHA-SPINE-101`). W trybie `flood` `Node 112` zalewa porty BD (`Eth1/9`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) tylko w trybie `flood`.',
            '13. **Return Path**: Gdy cichy host odpowie w trybie `flood`, `Node 112` uczy się MAC, publikuje do COOP i dalszy ruch idzie bezpośrednio unicastem.',
            '14. **Expected Evidence Command**: `moquery -c fvBD` (`unkMacUcastAct`) + `show coop internal info repo ep key 16056421 0050.5681.0199` na `ALPHA-SPINE-101`.',
            '15. **Troubleshooting Decision**: Ciche odbiorniki L2 za `unkMacUcastAct=proxy` tracą 100% ruchu L2 na spine; ustaw `unkMacUcastAct=flood` w tej BD lub dodaj statyczny MAC.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #16 — Rozwiązywanie IPv6 Neighbor Solicitation (NS) i Advertisement (NA)',
          detail: [
            '1. **Source EP**: `Web-01` (`2001:db8:101::11/64`, `00:50:56:81:01:11`) na `Node 113` `Eth1/5`.',
            '2. **Dest EP**: `Web-02` (`2001:db8:101::12/64`, `00:50:56:81:01:12`) na `Node 114` `Eth1/5`.',
            '3. **Access Encap**: `vlan-101` na `Node 113` i `Node 114` (dual-stack `BD-WEB-101`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` przez wyszukanie `/128` w COOP IPv6 (lub nieznany na zimnym starcie).',
            '7. **Routing VRF/LPM**: ICMPv6 NS trafia na solicited-node multicast `FF02::1:FF00:12` (`33:33:ff:00:00:12`); `Node 113` przechwytuje ND przy `arpFlood=no`.',
            '8. **Policy Zoning Rule**: Zezwolenie Intra-EPG (`16386 -> 16386`).',
            '9. **Forwarding Lookup**: Przy `arpFlood=no` (`unicastRoute=yes`) `Node 113` wysyła NS przez Spine IPv6 Proxy TEP -> `Node 114` (lub na GIPo `225.1.101.1` przy `arpFlood=yes`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: Spine Proxy IPv6 TEP` lub `225.1.101.1`, `VNID: 16056421`, `sclass: 16386`).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje NS i dostarcza do `Web-02` (`Eth1/5` `vlan-101`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`).',
            '13. **Return Path**: `Web-02` wysyła unicastowy NA (`2001:db8:101::12 -> 2001:db8:101::11`), aktualizując `Node 114`, COOP oraz bufor `Node 113` przez `10.0.16.114 -> 10.0.16.113`.',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD detail` (filtr `2001:db8:101::12`) + `show ipv6 neighbors vrf TEN-PRODUCTION:VRF-PROD` na `Node 113`/`114`.',
            '15. **Troubleshooting Decision**: Jeśli IPv6 ND zawodzi przy działającym IPv4, sprawdź obecność podsieci IPv6 `fvSubnet` w `BD-WEB-101` (`limitIpLearnToIpSubnet` blokuje `/128` bez niej!).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #17 — Migracja EP (VMware vMotion z GARP i wpisem Bounce)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) wysyłający ruch do migrującej `App-01` (`10.102.1.21`, `00:50:56:81:02:21`).',
            '2. **Dest EP**: `App-01` przenoszona z `Node 111` `Po10` -> `Node 114` `Eth1/20` (vMotion `VCENTER-ALPHA-01`).',
            '3. **Access Encap**: `vlan-1102` (`EPG-APP`, `VP-VMM-DYN`) wdrożony na obu `Node 111` i `Node 114`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` na `Node 113`; GARP `App-01` na `Node 114` daje `sclass 16387`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`Node 113`) -> `EPG-APP` (`Node 114`).',
            '6. **Dest Class (`dclass`)**: `Node 113` w oknie przełączenia nadal buforuje `10.102.1.21 -> dclass 16387` ze **starym PTEP `10.0.16.111`**!',
            '7. **Routing VRF/LPM**: `Node 113` routuje w `VRF-PROD` (`2818049`), śląc pakiety w locie na stary TEP `10.0.16.111`.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1` na `Node 113`).',
            '9. **Forwarding Lookup**: Przy przełączeniu ESXi wysyła RARP/GARP na `Node 114` -> `Node 114` uczy się `App-01` -> COOP aktualizuje spine -> **`Node 111` zamienia `App-01` w Bounce Entry (`B` -> `10.0.16.114`)**.',
            '10. **Fabric iVXLAN Encap**: Pakiet w locie: `10.0.16.113 -> 10.0.16.111` (`VNID 2818049`, `PA=1`). `Node 111` trafia we wpis `B` i **odbija (bounce)** `10.0.16.111 -> 10.0.16.114`!',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje odbity iVXLAN i dostarcza do `App-01` na `Eth1/20` `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) na `Node 114`.',
            '13. **Return Path**: `App-01` odpowiada z `Node 114` (`10.0.16.114 -> 10.0.16.113`), a `Node 113` natychmiast aktualizuje zdalny bufor na `10.0.16.114`.',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` na `Node 111` (`B` -> `10.0.16.114`), `Node 114` (`L`) oraz `ALPHA-SPINE-101` (`COOP` -> `10.0.16.114`).',
            '15. **Troubleshooting Decision**: Jeśli przy vMotion ginie więcej niż 1–2 ramki, sprawdź wpis `B` na `Node 111` oraz `Immediate` / `Pre-Provision` na `Node 114`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #18 — Awaria cichej migracji przy wyłączonym GARP (czarna dziura po przeniesieniu)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) łączący się z cicho zmigrowaną VM `App-01` (`10.102.1.21`).',
            '2. **Dest EP**: `App-01` przeniesiona po cichu z `Node 111` `Eth1/20` na `Node 114` `Eth1/20` przy **wyłączonym RARP/GARP** i braku ruchu wychodzącego.',
            '3. **Access Encap**: `vlan-1102` na `Node 111` (stary) i `Node 114` (nowy).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` na `Node 113`; na `Node 114` **zero klasyfikacji** dla `App-01`, bo VM milczy!',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `Node 113` nadal buforuje `10.102.1.21 -> dclass 16387` na **nieaktualnym `10.0.16.111`**, a COOP również wskazuje na `10.0.16.111`!',
            '7. **Routing VRF/LPM**: `Node 113` trasuje na `10.0.16.111` (`Node 111`), bo żaden przełącznik nie zgłosił migracji.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` zezwala `16386 -> 16387` (`PA=1`) na `Node 113` — kontrakt jest poprawny, lecz ruch ginie!',
            '9. **Forwarding Lookup**: `Node 111` wciąż trzyma `App-01` jako **nieaktualny wpis lokalny (`L`)** na trunku `Eth1/20` (port ESXi jest nadal UP!).',
            '10. **Fabric iVXLAN Encap**: `10.0.16.113 -> 10.0.16.111` (`VNID 2818049`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 111` wysyła ramki na stary port `Eth1/20`, gdzie VM już nie ma -> **czarna dziura aż do nieudanej sondy 75% (`675s`) i wygaśnięcia po `900s`**!',
            '12. **Egress Classification**: `vlan-1102` na błędnym `Node 111`.',
            '13. **Return Path**: Brak (`App-01` nigdy nie dostaje pakietów i nie odpowiada z `Node 114`).',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` wykazuje **`L` na `Node 111`** i **brak na `Node 114`**, podczas gdy `COOP` wciąż wskazuje `10.0.16.111`!',
            '15. **Troubleshooting Decision**: Włącz **Notify Switches** / GARP/RARP na VMware DVS (`VCENTER-ALPHA-01`), wywołaj ARP/ping z VM lub wyczyść `10.102.1.21` na `Node 111`, aby wymusić glean.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne, ryzyka operacyjne i deterministyczne wycofanie',
          detail: 'Warunki wstępne: zweryfikuj `Notify Switches = Yes` na VMware DVS (`VCENTER-ALPHA-01`), podsieci IPv4/IPv6 BD oraz `Immediate`/`Pre-Provision` dla VMM przed vMotion na żywo. Ryzyko operacyjne: wyłączenie `Notify Switches` powoduje do 15 minut (`900s`) zaniku ruchu przy cichym vMotion, a `arpFlood=no` w BD L2-only blokuje wstępne odkrywanie. Wycofanie: wyczyść zaległy lokalny EP na starym leaf (`clear system internal epm endpoint key vrf TEN-PRODUCTION:VRF-PROD ip <ip>`), aby uruchomić glean, lub przywróć `arpFlood=yes` / `unkMacUcastAct=flood`.'
        }
      ],
      cliTitles: [
        'Śledzenie trafienia/chybienia COOP, tłumienia ARP i stanu Bounce podczas vMotion (Simulated evidence)',
        'Odzyskanie łączności po cichej migracji bez GARP na starym leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przy zdrowym vMotion (`Walk #17`) `Node 111` pokazuje `B` (`bounce -> 10.0.16.114`), a `Node 114` i COOP wskazują `10.0.16.114`. Przy cichej migracji (`Walk #18`) `Node 111` utrzymuje `L`; wyczyszczenie starego EP + `iping` wyzwalają ARP glean i naukę `10.102.1.21` na `Node 114`.',
      comparisonTable: {
        title: 'Macierz podsumowująca: ACI Packet Walks #13–#18 (Odkrywanie, ND i mobilność)',
        headers: ['Przejście', 'Zdarzenie wyzwalające', 'Mechanizm w fabryce', 'Objaw błędu konfiguracji'],
        rows: [
          ['`#13` Spine Proxy Hit vs Miss', 'Zimny pakiet L3 (`dclass` nieznany)', 'Spine IPv4 Proxy `10.0.0.33` (`PA=0`)', 'Hit: drop na wyjściowym leaf; Miss: drop cichego hosta / glean'],
          ['`#14` ARP przy `arpFlood=off`', 'Rozgłoszeniowy ARP Request', 'Przechwycenie -> unicast Spine Proxy na leaf', 'ARP o cichy/nienauczony IP ginie na Spine'],
          ['`#15` Unk Unicast `proxy` vs `flood`', 'Nieznany MAC docelowy L2', 'Spine Proxy MAC `10.0.0.32` vs GIPo `225.1.101.1`', 'Cichy MAC L2 ginie na Spine w trybie `proxy`'],
          ['`#16` IPv6 Neighbor Solicitation', 'ICMPv6 NS (`FF02::1:FFxx:xxxx`)', 'ND Proxy/COOP `/128` vs GIPo `arpFlood=yes`', 'Brak podsieci IPv6 w BD blokuje naukę `/128`'],
          ['`#17` Czysty vMotion z Bounce', 'ESXi RARP/GARP na nowym leaf', 'Aktualizacja COOP + wpis `B` na starym leaf', 'Strata >1-2 ramek bez pre-provisioned VMM VLAN'],
          ['`#18` Cicha migracja (bez GARP)', 'Przeniesienie VM bez RARP/GARP', 'Stary leaf trzyma `L`; nowy nic nie uczy', 'Czarna dziura do `900s` aż zawiedzie sonda 75%']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Maszyna VM traci łączność na 10–15 minut po każdym vMotion między hostami ESXi na Node 111 i Node 114, po czym sama wraca do pracy',
          causes: [
            'W VMware DVS wyłączono `Notify Switches` (lub system gościa tłumi RARP/GARP), przez co `Node 114` nie uczy się VM po przełączeniu (`Walk #18`).',
            'Ruch kieruje się na `Node 111`, dopóki jego sondy 75% retencji (`675s`–`900s`) nie zawiodą i nie usuną zaległego wpisu `L`.'
          ],
          resolution: [
            'Sprawdź `show endpoint ip <vm-ip> detail` od razu po vMotion, potwierdzając obecność `L` na `Node 111`.',
            'Włącz `Notify Switches = Yes` w grupie portów VMware DVS (`VCENTER-ALPHA-01`) oraz ustaw VMM Resolution Immediacy na `Pre-Provision` / `Immediate`.'
          ]
        },
        {
          symptom: 'Nowe VM w dual-stack BD-WEB-101 od razu uczą się IPv4, ale IPv6 Neighbor Discovery nigdy nie tworzy wpisów `/128`',
          causes: [
            '`BD-WEB-101` nie ma podsieci IPv6 `fvSubnet` (`2001:db8:101::1/64`) przy włączonym `limitIpLearnToIpSubnet=yes`.',
            'Bez podsieci IPv6 `Node 113` odrzuca naukę `/128` i nie posiada bramy IPv6 Anycast dla ND gleaning.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-WEB-101"\'` pod kątem podsieci IPv6.',
            'Dodaj podsieć bramy `2001:db8:101::1/64` do `BD-WEB-101` i zweryfikuj wpisy `/128` w `show endpoint detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego vMotion bez GARP na porcie trunk ESXi powoduje znacznie dłuższą awarię w ACI niż przepięcie kabla fizycznego serwera?',
          a: 'B1-B2: Odpięcie fizycznego kabla wyłącza port leaf i natychmiast usuwa lokalne EP, podczas gdy trunk ESXi pozostaje UP dla innych VM, więc stary leaf trzyma stary wpis lokalny aż do wygaśnięcia retencji. Szczegóły Senior: W Walk #18 `Node 111` `Eth1/20` obsługuje dziesiątki VM z `VMM-DOM-VMWARE`, więc migracja jednej cichej VM na `Node 114` nie wywołuje przerwania łącza. Bez RARP/GARP `Node 114` nie uczy się VM, COOP wskazuje na `10.0.16.111`, a ruch wpada w pusty port do czasu nieudanych sond 75% (`675s`–`900s`)! Dopytanie: Jak temu zapobiec w VMware? Utrzymywać `Notify Switches = Yes` na DVS.',
          difficulty: 'Expert'
        },
        {
          q: 'W Walk #13 (zimny Spine Proxy), skoro `Node 111` nie może ustalić `dclass` dla `10.101.1.12`, dlaczego nie powstaje luka bezpieczeństwa?',
          a: 'B1-B2: Ponieważ `Node 111` ustawia `Policy Applied = 0` i przekazuje `sclass 16387` w nagłówku iVXLAN, zmuszając `Node 114` do odszukania `dclass` i sprawdzenia kontraktu przed dostarczeniem. Szczegóły Senior: Choć wejściowy leaf pomija TCAM z braku `dclass`, `Node 114` ma `10.101.1.12` lokalnie (`dclass 16386`) i musi wykonać `zoning-rule scope 2818049` (`16387 -> 16386`) widząc `PA=0`. Po odpowiedzi `Node 111` buforuje `dclass 16386` i przechodzi na `PA=1`. Dopytanie: Co jeśli `Node 114` również nie ma `10.101.1.12`? Wyszukanie Spine Proxy COOP już wcześniej zakończyłoby się chybieniem i odrzuceniem/gleanem.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z ARP Request w ACI przy `ARP Flooding = Off` (`arpFlood=no`) i kiedy taka próba zawodzi?',
          a: 'B1-B2: Wejściowy leaf przechwytuje ARP Request i wysyła go unicastem przez Spine Proxy do leafa posiadającego docelowy IP; zawodzi tylko wtedy, gdy docelowego IP w ogóle brakuje w COOP. Szczegóły Senior: W Walk #14 ARP od `Web-01` o `10.101.1.12` nie zalewa `Node 111`/`112` — `Node 113` kieruje je przez Spine Proxy (`10.0.0.33`) wprost na `Node 114`. Jeśli jednak `10.101.1.99` jest cichym urządzeniem spoza COOP przy `unkMacUcastAct=proxy`, Spine Proxy odrzuca L2 ARP Request po cichu. Dopytanie: Dlaczego ping L3 z bramy budzi `10.101.1.99`? Ponieważ chybienie L3 wyzwala rozgłoszeniowy Glean ARP po GIPo.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Walk #15 (`unkMacUcastAct=proxy` vs `flood`) wymaga ostrożności przed przełączeniem dynamicznej BD VMware w tryb `flood`?',
          a: 'B1-B2: Ustawienie `unkMacUcastAct=flood` rozgłasza każdą nieznaną ramkę unicast L2 na wszystkie przełączniki leaf hostujące BD, zużywając pasmo i narażając porty na nienauczony ruch. Szczegóły Senior: W EuroForge `DC-ALPHA` w `BD-APP-102` działają dynamiczne maszyny VMM pod `VCENTER-ALPHA-01` z `unkMacUcastAct=proxy`, aby spine COOP odrzucał wygasłe/nieznane MAC zamiast zalewania GIPo `225.1.102.1` po fabryce. Tryb `flood` włączaj tylko dla cichych urządzeń L2 lub NLB Unicast wraz ze `Storm Control`. Dopytanie: Czy `unkMacUcastAct=flood` omija kontrakty między EPG? Nie, `zoning-rule` nadal obowiązuje przy `sclass != dclass`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtwarzanie i rozwiązywanie błędów odkrywania oraz cichej migracji',
        objectives: [
          'Odróżnić `Walk #17` (vMotion z bounce) od `Walk #18` (czarna dziura bez GARP).',
          'Przećwiczyć odzyskiwanie po cichej migracji przez czyszczenie EPM + `iping` glean.'
        ],
        steps: [
          'Prześledź flagi `show endpoint` (`L` vs `B`) na `Node 111` i `Node 114` podczas symulowanej migracji.',
          'Zweryfikuj podsieć IPv6 `BD-WEB-101` oraz wpływ `arpFlood` na NS/NA.',
          'Zasymuluj zaległy lokalny EP na `Node 111` i usuń go przez `clear system internal epm endpoint`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-ep-walks-19-to-24-broken-flows
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-walks-19-to-24-broken-flows',
    {
      title: 'ACI Packet Walks #19–#24: Пошкоджені потоки (застарілий EP, таймаут Bounce, карантин Rogue, дублікат IP, відсутній зворотний маршрут і PolicyDrop)',
      designBrief:
        'Діагностуйте шість виробничих відмов ACI (#19–#24) за 15 вимірами: застарілий локальний IP після міграції, застарілий віддалений кеш після спливу bounce, замороження rogue EP, флапінг дубліката IP `10.102.1.50`, відсутній зворотний маршрут та контрактний `policyDrop`.',
      overview:
        'Більшість ескалацій Tier-3 у Cisco ACI трапляються за сценарієм «лінки підняті, пінг частково працює», бо один із механізмів — локальний EPM, віддалений кеш PTEP, bounce у COOP, карантин rogue, зворотна маршрутизація VRF або TCAM `zoning-rule` — ламає наскрізний конвеєр. Проходження **#19–#24** препарують шість типових збоїв в EuroForge `DC-ALPHA`, точно вказуючи **крок ASIC, де гине пакет**, та **вирішальну CLI-команду доказу**.',
      keyConcepts: [
        {
          term: 'Застарілий локальний IP проти застарілого віддаленого кешу (`Walks #19 & #20`)',
          detail: 'У Walk `#19` IP перенесено на інший сервер, але старий `/32` лишився на `Node 111` (без `ipAgingPol`) на живому MAC, перехоплюючи локальний трафік. У Walk `#20` `Node 113` утримує старий PTEP (`10.0.16.111`) після спливу `630с` Bounce Entry (`B`) на `Node 111`, що призводить до дропу.'
        },
        {
          term: 'Карантин Rogue EP (`Walk #21`) та дублікат IP `10.102.1.50` (`Walk #22`)',
          detail: 'У Walk `#22` два сервери тримають `10.102.1.50` на `Node 111` і `Node 114`, перекидаючи COOP туди-сюди та скидаючи TCP-сесії. Щойно спрацьовує `rogueEpContPol` (`Walk #21`), ACI заморожує `10.102.1.50` (`rogue` flag) на `1800с`.'
        },
        {
          term: 'Асиметричний відсутній зворотний маршрут (`Walk #23`)',
          detail: 'Прямі пакети (`10.101.1.11 -> 172.16.10.50` або `App-01 -> DNS-01`) доходять до отримувача, але зворотна відповідь падає через відсутній прапорець `public` + L3Out (або `shared` для Inter-VRF).'
        },
        {
          term: 'Успішне вивчення та маршрутизація, блок через `policyDrop` (`Walk #24`)',
          detail: 'Обидва `App-01` і `DB-01` чисто вивчені в EPM/COOP і маршрутизуються в `VRF-PROD`, але `Node 111` (або `Node 114`) відкидає пакети з `policyDrop`, бо `CON-APP-TO-DB` не включає потрібний порт або ICMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #19 — Застарілий локальний IP після міграції без видалення (Sticky IP)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`) на `Node 111` `Eth1/5` звертається до `10.102.1.25` (IP перепризначено новій ВМ на `Node 114`, але старий MAC на `Node 111` лишився активним з іншим IP!).',
            '2. **Dest EP**: Нова ВМ (`10.102.1.25`, `00:50:56:81:02:95`) на `Node 114`, тоді як застарілий локальний `/32` `10.102.1.25` висить на `Node 111` `Po10` за старим MAC `00:50:56:81:02:25` (`ipAgingPol` OFF!).',
            '3. **Access Encap**: `vlan-101` (`Node 111`) -> хибний `vlan-1102` (`Node 111`) замість `Node 114`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) на `Node 111`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `Node 111` влучає у **застарілий локальний `/32` `10.102.1.25`** -> `dclass 16387` (`EPG-APP`) на `Po10`!',
            '7. **Routing VRF/LPM**: LPM у `VRF-PROD` завжди віддає перевагу локальному `/32` на `Node 111` над `Node 114`!',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`) дозволяє потік локально на `Node 111`.',
            '9. **Forwarding Lookup**: `Node 111` відправляє кадр локально в `Po10` на старий MAC `00:50:56:81:02:25` (стара ВМ відкидає пакет!).',
            '10. **Fabric iVXLAN Encap**: **Обійдено** — через помилкове локальне володіння на `Node 111` пакет не заходить у iVXLAN і не йде через Spine!',
            '11. **Dest Leaf Processing**: Справжній `Node 114` ніколи не отримує трафіку з `Node 111`!',
            '12. **Egress Classification**: Помилково відправлено в `Node 111` `Po10` `vlan-1102`.',
            '13. **Return Path**: Відсутній (стара ВМ ігнорує `10.102.1.25`, нова на `Node 114` не бачить SYN).',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.25 detail` на `Node 111` (старий `L` на `00:50:56:81:02:25`) проти `Node 114` (`L` на `00:50:56:81:02:95`).',
            '15. **Troubleshooting Decision**: Увімкніть **`IP Aging` (`ipAgingPol`)** на всій фабриці, щоб старі вторинні IP старіли окремо від MAC, і очистьте `10.102.1.25` на `Node 111`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #20 — Застарілий віддалений кеш Leaf / сплив Bounce (630с)',
          detail: [
            '1. **Source EP**: Односторонній UDP-відправник `Web-01` (`10.101.1.11`, `Node 113`), що безперервно шле на `App-01` (`10.102.1.21`).',
            '2. **Dest EP**: `App-01` раніше переїхав із `Node 111` на `Node 114`, і `630с` **Bounce Entry (`B`) на `Node 111` щойно сплив**, тоді як кеш на `Node 113` ще тримався!',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> очікуваний `vlan-1102` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) на `Node 113`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `Node 113` кешує `10.102.1.21 -> dclass 16387` зі **старим PTEP `10.0.16.111`** (бо `App-01` не відповідав із `Node 114`!).',
            '7. **Routing VRF/LPM**: `Node 113` влучає у віддалений `/32` `10.102.1.21 -> 10.0.16.111`.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `PA=1`) проходить на `Node 113`.',
            '9. **Forwarding Lookup**: `Node 113` інкапсулює прямо на старий TEP `10.0.16.111` (`Node 111`).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`10.0.16.113 -> 10.0.16.111`, `VNID 2818049`, `sclass 16386`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 111` декапсулює, шукає в локальній таблиці — **`B`-запис сплив на `630с`**! Немає ні `L`, ні `B` -> **`Node 111` дропає пакет**!',
            '12. **Egress Classification**: Відкинуто на `Node 111` до вихідного порту.',
            '13. **Return Path**: Відсутній, доки не спливе `remoteEpAgeIntvl` (`300с`) на `Node 113` або `App-01` не заговорить із `Node 114`.',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` на `Node 113` (`10.0.16.111`), `Node 111` (відсутній) та `ALPHA-SPINE-101` (`10.0.16.114`).',
            '15. **Troubleshooting Decision**: Тримайте `remoteEpAgeIntvl` (`300с`) суворо **меншим** за `bounceAgeIntvl` (`630с`) і очистьте застарілий запис на `Node 113`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #21 — Карантин Rogue Endpoint (заморожений MAC/IP)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`), що звертається до `10.102.1.50` (легітимний сервер на `Node 114` після попереднього флапінгу).',
            '2. **Dest EP**: `10.102.1.50` поміщено в карантин `rogueEpContPol` (прапорець `rogue` на `Node 111` / у COOP!).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> заморожений `vlan-1102` (`Node 111`) проти `Node 114`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) на `Node 113`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`).',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує на Spine Proxy `10.0.0.33` (або заморожений TEP `10.0.16.111`).',
            '8. **Policy Zoning Rule**: Контракт `16386 -> 16387` дозволяє потік — проблема НЕ в політиці безпеки!',
            '9. **Forwarding Lookup**: Через статус **`rogue` (заморожено)** EPM на `Node 114` ігнорує нові оновлення `10.102.1.50` протягом `1800с`, а COOP утримує чи дропає потік.',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`10.0.16.113 -> 10.0.0.33` або `10.0.16.111`, `VNID 2818049`, `sclass 16386`).',
            '11. **Dest Leaf Processing**: Карантинний leaf дропає пакети або шле в мертвий порт; `Node 114` не перевчає `10.102.1.50` до зняття карантину.',
            '12. **Egress Classification**: Не доставляється на здоровий сервер `Node 114`.',
            '13. **Return Path**: Зламаний — трафік зі здорового сервера на `Node 114` не може оновити EPM/COOP під час карантину.',
            '14. **Expected Evidence Command**: `show system internal epm endpoint ip 10.102.1.50` (прапорець **`rogue`**) + `moquery -c faultInst -f \'fault.Inst.code=="F3482"\'`.',
            '15. **Troubleshooting Decision**: Спершу усуньте першопричину (дублікат IP/петлю), а потім **очистьте карантин rogue** в APIC (`Clear Rogue Endpoint`).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #22 — Активний дублікат IP на двох Leaf (флапінг 10.102.1.50)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`), що відкриває `TCP/8443` до `10.102.1.50`.',
            '2. **Dest EP**: **Два активні хости** з `10.102.1.50`: Server-A (`00:50:56:81:02:50`, `Node 111`) та Server-B (`00:50:56:81:02:51`, `Node 114`).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 111` і `Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387`, але цільовий PTEP постійно перестрибує між `10.0.16.111` і `10.0.16.114`!',
            '7. **Routing VRF/LPM**: Запис `/32` `10.102.1.50` на `Node 113` перезаписує next-hop TEP щоразу, як Server-A чи Server-B шле кадр.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) дозволяє обидва потоки.',
            '9. **Forwarding Lookup**: `TCP SYN` іде на `10.0.16.111` (Server-A), потім кадр Server-B перемикає COOP на `10.0.16.114`, і `TCP ACK` приходить на Server-B -> **TCP RST!**',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN коливається `10.0.16.113 -> 10.0.16.111` проти `10.0.16.114` (`VNID 2818049`, `sclass 16386`).',
            '11. **Dest Leaf Processing**: Поточний власник `10.102.1.50` віддає пакет локальному серверу; перемикання посеред сесії рвуть TCP.',
            '12. **Egress Classification**: `vlan-1102` на `Node 111` або `Node 114`.',
            '13. **Return Path**: Обидва сервери відповідають і безперервно отруюють COOP та кеш `Node 113`.',
            '14. **Expected Evidence Command**: `show system internal epm event-history endpoint | grep -A 5 10.102.1.50` на `Node 111`/`114` + `show coop internal info repo ep key 2818049 10.102.1.50`.',
            '15. **Troubleshooting Decision**: Звірте обидва MAC (`00:50:56:81:02:50` проти `00:50:56:81:02:51`) в історії EPM, вимкніть/переадресуйте конфліктну ВМ і перевірте припинення переміщень.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #23 — Відсутній зворотний маршрут до підмережі клієнта (асиметричний дроп L3Out/Inter-VRF)',
          detail: [
            '1. **Source EP**: Корпоративний клієнт `172.16.10.50` (`EXTEPG-CORP-WAN` через `Node 115`) -> `ERP-01` (`10.104.1.41`, `Node 114`).',
            '2. **Dest EP**: `ERP-01` (`10.104.1.41`, `Node 114` `Eth1/8`), де `BD-ERP-104` помилково лишився **`private`** замість `public` (або відсутній маршрут до `172.16.10.50` на `Node 114`).',
            '3. **Access Encap**: `vlan-3901` (`Node 115`) -> `vlan-104` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: Прямий хід: `sclass 49154` на `Node 115`; Зворотний хід: `sclass 16389` (`EPG-ERP-MFG`) на `Node 114`.',
            '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (вперед) / `EPG-ERP-MFG` (назад).',
            '6. **Dest Class (`dclass`)**: Прямий хід знаходить `dclass 16389` (`10.104.1.41`); Зворотний хід на `Node 114` **не знає `172.16.10.50`** без `172.16.0.0/12` у RIB `VRF-PROD`!',
            '7. **Routing VRF/LPM**: Прямий хід успішний (`Node 115 -> Node 114`). Зворотний хід на `Node 114` дає **промах LPM** (або `WAN-RTR-01` не знає `10.104.1.0/24`, бо `BD-ERP-104` не `public`)!',
            '8. **Policy Zoning Rule**: Контракт дозволяє трафік в обидва боки — TCAM тут не винен.',
            '9. **Forwarding Lookup**: `SYN` доходить до `ERP-01` (видно в `tcpdump`!); `SYN-ACK` дропається на промаху LPM на `Node 114` (або на `WAN-RTR-01`).',
            '10. **Fabric iVXLAN Encap**: Прямий потік іде `10.0.16.115 -> 10.0.16.114` (`VNID 2818049`); зворотний дропається на `Node 114` **до інкапсуляції iVXLAN**!',
            '11. **Dest Leaf Processing**: `Node 114` доставляє прямий пакет до `ERP-01`; відповідь не виходить з `Node 114`.',
            '12. **Egress Classification**: Прямий `vlan-104` працює; зворотний падає.',
            '13. **Return Path**: **Зламаний** (промах LPM на `Node 114` або відсутній анонс BGP із `Node 115`).',
            '14. **Expected Evidence Command**: `show ip route 172.16.10.50 vrf TEN-PRODUCTION:VRF-PROD` на `Node 114` + `show bgp ipv4 unicast neighbors <wan-ip> advertised-routes` на `Node 115`.',
            '15. **Troubleshooting Decision**: Перевіряйте маршрути в **обох** напрямках (`RIB Node 114` до клієнта І `advertised-routes` на `Node 115`) плюс `public` + звʼязок BD-to-L3Out.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #24 — Відсутній контракт (policyDrop навіть коли обидва EP вивчені)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) на `Node 111` `Po10`.',
            '2. **Dest EP**: `DB-01` (`10.103.1.41`, `00:50:56:81:03:41`) на `Node 112` `Eth1/10` (запит `TCP/5433` або `ICMP`, коли `CON-APP-TO-DB` дозволяє лише `TCP/5432`).',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-103` (`Node 112`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `pcEnfPref: enforced`).',
            '6. **Dest Class (`dclass`)**: `Node 111` кешує `10.103.1.41 -> dclass 16388` (`EPG-DB`) через `10.0.16.112` — **обидва EP повністю вивчені!**',
            '7. **Routing VRF/LPM**: `Node 111` знає `/32` `10.103.1.41 -> 10.0.16.112` у `VRF-PROD` (`2818049`) — маршрутизація справна!',
            '8. **Policy Zoning Rule**: `CON-APP-TO-DB` дозволяє `16387 -> 16388` ТІЛЬКИ на `TCP/5432`; `ICMP` або `TCP/5433` влучає в **неявне `deny` (`policyDrop`)** у `zoning-rule scope 2818049`!',
            '9. **Forwarding Lookup**: Дія TCAM `deny` перериває просування у вхідному ASIC `Node 111` (зростає лічильник `policyDrop`).',
            '10. **Fabric iVXLAN Encap**: **Відсутній** — дроп на вході `Node 111` (`PA=1`); за холодного `Node 111` (`PA=0`) дроп відбувається на `Node 112`.',
            '11. **Dest Leaf Processing**: Не досягається на `Node 112`, якщо `Node 111` перевірив на вході.',
            '12. **Egress Classification**: Не передається в `Node 112` `Eth1/10`.',
            '13. **Return Path**: Відсутній (пакет тихо відкидається білосписочним TCAM).',
            '14. **Expected Evidence Command**: `show zoning-rule scope 2818049 | egrep "16387|16388"` + `show system internal policy-mgr stats | grep -i drop` + ELAM (`SECURITY_GROUP_DENY`).',
            '15. **Troubleshooting Decision**: Якщо `ping` не працює між вивченими EPG, не вважайте, що мережа впала — перевірте, чи `ICMP` включено до `CON-APP-TO-DB`, і тестуйте `TCP/5432`!'
          ].join('\n')
        },
        {
          title: 'Передумови, операційні ризики та детермінований відкат',
          detail: 'Передумови: увімкніть `ipAgingPol`, тримайте `remoteEpAgeIntvl` (`300с`) < `bounceAgeIntvl` (`630с`) і звіряйте порти фільтрів (`TCP/5432` проти `ICMP`). Операційний ризик: глобальне очищення всіх EP (`clear system internal epm endpoint all`) під навантаженням провокує шторм ARP Glean у CoPP. Відкат: очищайте точково лише один IP/MAC (`clear system internal epm endpoint key vrf ... ip <ip>`), усуньте дублікат IP до зняття `rogue`, і точково виправляйте `shared`/`public` чи фільтри контрактів.'
        }
      ],
      cliTitles: [
        'Діагностика застарілого локального/віддаленого EP, таймауту Bounce та карантину Rogue (Simulated evidence)',
        'Перевірка зворотної маршрутизації та лічильників контрактного policyDrop (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system internal epm endpoint` виявляє прапорці карантину `rogue`, застарілі локальні MAC-IP чи коливання переміщень; `show ip route` показує відсутній зворотний префікс (`Walk #23`), а `show zoning-rule` і `policy-mgr stats` ізолюють `policyDrop` (`Walk #24`).',
      comparisonTable: {
        title: 'Зведена матриця: ACI Packet Walks #19–#24 (Пошкоджені потоки)',
        headers: ['Проходження', 'Симптом', 'Де фактично падає пакет', 'Вирішальний CLI-доказ'],
        rows: [
          ['`#19` Застарілий локальний IP', 'Перепризначений IP не працює з того ж leaf', 'Старий локальний leaf шле на старий MAC/порт', '`show endpoint ip <ip> detail` показує старий `L`'],
          ['`#20` Застарілий кеш / Bounce Timeout', 'Односторонній потік падає через 10.5 хв після move', 'Старий leaf дропає після `630с` спливу `B`', 'PTEP віддаленого leaf != COOP TEP'],
          ['`#21` Карантин Rogue EP', 'Хост недоступний 30 хв після зупинки флапу', 'Карантинний leaf / COOP блокує оновлення', '`show system internal epm endpoint` (`rogue` flag)'],
          ['`#22` Дублікат IP `10.102.1.50`', 'TCP скидається посеред сесії', 'Трафік розщеплюється між 2 leaf / MAC', '`epm event-history` показує 2 MAC на 1 IP'],
          ['`#23` Відсутній зворотний маршрут', '`tcpdump` бачить SYN; клієнт без відповіді', 'Промах LPM на dest leaf або WAN без маршруту BD', '`show ip route` на dest leaf + BGP `advertised-routes`'],
          ['`#24` Відсутній контракт (`policyDrop`)', 'Обидва EP вивчені; ping/порт мовчки падає', 'Вхідний (`PA=1`) або вихідний (`PA=0`) TCAM', '`show zoning-rule` + ELAM `SECURITY_GROUP_DENY`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ping (ICMP) між App-01 і DB-01 не проходить на 100%, але застосунок PostgreSQL нормально працює на TCP/5432',
          causes: [
            '`CON-APP-TO-DB` дозволяє лише `TCP/5432` без `ICMP`, тож `ICMP` потрапляє на `Walk #24` (`policyDrop` у TCAM), хоча обидві точки здорові.',
            'Інженери часто хибно трактують заблокований ICMP як збій просування.'
          ],
          resolution: [
            'Перегляньте `show zoning-rule scope 2818049` та `moquery -c vzEntry` для `CON-APP-TO-DB`, щоб підтвердити дозвіл лише на `TCP/5432`.',
            'Перевіряйте доступність сервісу безпосередньо на `TCP/5432` (або додайте ICMP лише якщо це дозволено політикою безпеки).'
          ]
        },
        {
          symptom: 'Після перенесення IP 10.102.1.25 на новий сервер на Node 114, Node 114 вивчає його локально, але хости на Node 111 далі бʼють у стару ВМ',
          causes: [
            'Стара ВМ на `Node 111` зберегла активний MAC з іншим IP при вимкненому `ipAgingPol` (`Walk #19`), залишивши `10.102.1.25` у локальній таблиці `Node 111`.',
            'Локальний `L` запис на `Node 111` має пріоритет над віддаленим знанням COOP для трафіку з `Node 111`.'
          ],
          resolution: [
            'Переконайтеся через `show endpoint ip 10.102.1.25 detail` на `Node 111`, що там висить старий MAC.',
            'Очистьте `10.102.1.25` на `Node 111` та ввімкніть `ipAgingPol` (`System > System Settings > Endpoint Controls > IP Aging`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У Walk #20 чому `Remote Endpoint Aging` (300с) завжди повинен бути меншим за `Bounce Entry Aging` (630с)?',
          a: 'B1-B2: Бо застарілий кеш на віддаленому leaf має сплисти раніше, ніж старий leaf видалить Bounce Entry, інакше однонапрямний трафік провалиться в чорну діру на старому leaf. Деталі Senior: Коли `App-01` переїжджає `Node 111 -> Node 114` і отримує односторонній UDP від `Web-01` на `Node 113`, `Node 113` не бачить відповіді для оновлення PTEP. Поки `remoteEpAgeIntvl` (`300с`) спливає першим, `Node 113` звертається до Spine Proxy і дізнається `10.0.16.114` до видалення `630с` запису `B`. Уточнення: Як виправити це наживо? Очистити віддалений EP на `Node 113`.',
          difficulty: 'Expert'
        },
        {
          q: 'Якщо `10.102.1.50` позначено як `rogue` в EPM (`Walk #21`), чи відновить перезавантаження ВМ на `Node 114` її доступність?',
          a: 'B1-B2: Ні — поки точка перебуває в карантині `rogueEpContPol`, leaf відхиляє нові оновлення локації цього MAC/IP до завершення таймера (`1800с`) або ручного очищення. Деталі Senior: Перезавантаження чи переміщення ВМ на інший порт лише генерують події навчання, які `epm` ігнорує через прапорець `rogue`. Спершу усуньте першопричину (дублікат IP/петлю), а потім вручну зніміть карантин в APIC/leaf. Уточнення: Який код помилки сигналізує про Rogue EP? `F3482` / `F2958`.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли обидва EP чисто вивчені в `show endpoint`, у яких двох місцях може статися `policyDrop` (`Walk #24`)?',
          a: 'B1-B2: `policyDrop` відбувається на вхідному leaf, якщо він уже знає `dclass` (`PA=1`), або на цільовому leaf, якщо вхідний leaf не знав `dclass` (`PA=0`). Деталі Senior: Коли `Node 111` кешує `10.103.1.41` (`dclass 16388`), він перевіряє `zoning-rule` на вході до інкапсуляції. Якщо `Node 111` ще не бачив `10.103.1.41`, він шле пакет із `PA=0` через Spine Proxy на `Node 112`, і тоді `Node 112` дропає його в TCAM — тому ELAM треба перевіряти на обох leaf! Уточнення: Яке поле ELAM доводить дроп контрактом? `SECURITY_GROUP_DENY`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим відрізняється вивід `show endpoint` на `Node 111` і `Node 114` у Walk #19 (застарілий локальний IP) порівняно з Walk #22 (дублікат IP)?',
          a: 'B1-B2: За дубліката IP обидва leaf постійно перекидають володіння в COOP на кожному ARP/пакеті, тоді як за застарілого локального IP старий leaf утримує стабільний локальний запис (`L`), а новий leaf тримає реальний сервер — і трафік зі старого leaf навіть не доходить до COOP. Деталі Senior: На `Node 111` адреса `10.102.1.25` лишається привʼязаною до активного MAC старої ВМ (`00:50:56:81:02:25`), бо вимкнено `ipAgingPol`, тож локальні джерела на `Node 111` влучають у `L` і минають spine; тим часом `Node 114` обслуговує `00:50:56:81:02:95`. У `Walk #22` `epm event-history` фіксує безперервні стрибки. Уточнення: Яка глобальна політика запобігає Walk #19? Ввімкнення `IP Aging` (`epIpAgingP`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція зламаних потоків ACI (#19–#24) за доказами EPM/COOP/TCAM',
        objectives: [
          'Відрізнити флапінг дубліката IP (`#22`) від карантину rogue (`#21`) і застарілого локального IP (`#19`).',
          'Перевірити CLI-ознаки `policyDrop` (`#24`) і відсутніх зворотних маршрутів (`#23`).'
        ],
        steps: [
          'Виконайте `show endpoint detail` та `show system internal epm event-history endpoint` для змодельованих дублікатів і застарілих IP.',
          'Перевірте `show ip route` на обчислювальному та прикордонному leaf для виявлення асиметричних втрат зворотного шляху.',
          'Зіставте `show zoning-rule scope 2818049` із `policy-mgr stats` для підтвердження `policyDrop`.'
        ]
      }
    },
    {
      title: 'ACI Packet Walks #19–#24: Uszkodzone przepływy (zaległy EP, timeout Bounce, kwarantanna Rogue, duplikat IP, brak powrotu i PolicyDrop)',
      designBrief:
        'Zdiagnozuj sześć produkcyjnych awarii ACI (#19–#24) w 15 wymiarach: zaległy lokalny IP po migracji, nieaktualny bufor zdalny po wygaśnięciu bounce, zamrożenie rogue EP, flapping duplikatu IP `10.102.1.50`, brak trasy powrotnej oraz kontraktowy `policyDrop`.',
      overview:
        'Większość eskalacji Tier-3 w Cisco ACI ma objaw „łącza działają, ping częściowo przechodzi”, ponieważ jeden element — lokalny EPM, bufor PTEP, wpis bounce w COOP, kwarantanna rogue, routing zwrotny VRF lub TCAM `zoning-rule` — przerywa potok pakietów. Przejścia **#19–#24** analizują sześć klasycznych usterek w EuroForge `DC-ALPHA`, wskazując **dokładny krok ASIC, w którym ginie pakiet** oraz **rozstrzygające polecenie CLI**.',
      keyConcepts: [
        {
          term: 'Zaległy lokalny IP vs nieaktualny bufor zdalny (`Walks #19 & #20`)',
          detail: 'W Walk `#19` IP przeniesiono na inny serwer, lecz stary `/32` pozostał na `Node 111` (bez `ipAgingPol`) przy aktywnym MAC, przechwytując ruch lokalny. W Walk `#20` `Node 113` trzyma stary PTEP (`10.0.16.111`) po wygaśnięciu `630s` Bounce Entry (`B`) na `Node 111`, powodując odrzucenia.'
        },
        {
          term: 'Kwarantanna Rogue EP (`Walk #21`) i duplikat IP `10.102.1.50` (`Walk #22`)',
          detail: 'W Walk `#22` dwa serwery utrzymują `10.102.1.50` na `Node 111` i `Node 114`, przerzucając COOP i zrywając sesje TCP. Po wyzwoleniu `rogueEpContPol` (`Walk #21`) ACI zamraża `10.102.1.50` (flaga `rogue`) na `1800s`.'
        },
        {
          term: 'Asymetryczny brak trasy powrotnej (`Walk #23`)',
          detail: 'Pakiety w przód (`10.101.1.11 -> 172.16.10.50` lub `App-01 -> DNS-01`) docierają do celu, lecz ruch powrotny ginie z powodu braku flagi `public` + L3Out (lub `shared` dla Inter-VRF).'
        },
        {
          term: 'Poprawna nauka i routing, blokada przez `policyDrop` (`Walk #24`)',
          detail: 'Zarówno `App-01`, jak i `DB-01` są poprawnie nauczone w EPM/COOP i routowane w `VRF-PROD`, ale `Node 111` (lub `Node 114`) odrzuca ruch z `policyDrop`, ponieważ `CON-APP-TO-DB` nie obejmuje żądanego portu lub ICMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #19 — Zaległy lokalny IP po migracji bez usunięcia (Sticky IP)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`) na `Node 111` `Eth1/5` łączy się z `10.102.1.25` (IP przepisany na nową VM na `Node 114`, ale stary MAC na `Node 111` pozostał aktywny na innym IP!).',
            '2. **Dest EP**: Nowa VM (`10.102.1.25`, `00:50:56:81:02:95`) na `Node 114`, podczas gdy zaległy lokalny `/32` `10.102.1.25` wisi na `Node 111` `Po10` pod starym MAC `00:50:56:81:02:25` (`ipAgingPol` OFF!).',
            '3. **Access Encap**: `vlan-101` (`Node 111`) -> błędny `vlan-1102` (`Node 111`) zamiast `Node 114`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) na `Node 111`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `Node 111` trafia w **zaległy lokalny `/32` `10.102.1.25`** -> `dclass 16387` (`EPG-APP`) na `Po10`!',
            '7. **Routing VRF/LPM**: LPM w `VRF-PROD` przedkłada lokalny `/32` na `Node 111` ponad `Node 114`!',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`) zezwala lokalnie na `Node 111`.',
            '9. **Forwarding Lookup**: `Node 111` przekazuje lokalnie w `Po10` do starego MAC `00:50:56:81:02:25` (stara VM odrzuca pakiet!).',
            '10. **Fabric iVXLAN Encap**: **Pominięty** — ponieważ `Node 111` błędnie uważa `10.102.1.25` za lokalny, pakiet nie trafia do iVXLAN ani na Spine!',
            '11. **Dest Leaf Processing**: Właściwy `Node 114` nigdy nie otrzymuje ruchu z `Node 111`!',
            '12. **Egress Classification**: Błędnie wysłane na `Node 111` `Po10` `vlan-1102`.',
            '13. **Return Path**: Brak (stara VM ignoruje `10.102.1.25`, nowa na `Node 114` nie widzi SYN).',
            '14. **Expected Evidence Command**: `show endpoint vrf TEN-PRODUCTION:VRF-PROD ip 10.102.1.25 detail` na `Node 111` (stary `L` na `00:50:56:81:02:25`) vs `Node 114` (`L` na `00:50:56:81:02:95`).',
            '15. **Troubleshooting Decision**: Włącz **`IP Aging` (`ipAgingPol`)** w fabryce, by osierocone adresy IP wygasały niezależnie od MAC, i wyczyść `10.102.1.25` na `Node 111`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #20 — Nieaktualny zdalny bufor Leaf / wygaśnięcie Bounce (630s)',
          detail: [
            '1. **Source EP**: Jednokierunkowy nadawca UDP `Web-01` (`10.101.1.11`, `Node 113`) stale wysyłający do `App-01` (`10.102.1.21`).',
            '2. **Dest EP**: `App-01` przeniosła się wcześniej z `Node 111` na `Node 114`, a `630s` **Bounce Entry (`B`) na `Node 111` właśnie wygasł**, podczas gdy bufor na `Node 113` pozostał!',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> oczekiwany `vlan-1102` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) na `Node 113`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `Node 113` buforuje `10.102.1.21 -> dclass 16387` ze **starym PTEP `10.0.16.111`** (bo `App-01` nie odpowiadała z `Node 114`!).',
            '7. **Routing VRF/LPM**: `Node 113` trafia w zdalny `/32` `10.102.1.21 -> 10.0.16.111`.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `PA=1`) przechodzi na `Node 113`.',
            '9. **Forwarding Lookup**: `Node 113` enkapsuluje wprost na stary TEP `10.0.16.111` (`Node 111`).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`10.0.16.113 -> 10.0.16.111`, `VNID 2818049`, `sclass 16386`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 111` dekapsuluje, sprawdza lokalną tablicę — **wpis `B` wygasł po `630s`**! Brak `L` i brak `B` -> **`Node 111` odrzuca pakiet**!',
            '12. **Egress Classification**: Odrzucono na `Node 111` przed portem wyjściowym.',
            '13. **Return Path**: Brak, dopóki nie wygaśnie `remoteEpAgeIntvl` (`300s`) na `Node 113` lub `App-01` nie nada ruchu z `Node 114`.',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.21 detail` na `Node 113` (`10.0.16.111`), `Node 111` (brak) i `ALPHA-SPINE-101` (`10.0.16.114`).',
            '15. **Troubleshooting Decision**: Utrzymuj `remoteEpAgeIntvl` (`300s`) ściśle **poniżej** `bounceAgeIntvl` (`630s`) i wyczyść stary wpis zdalny na `Node 113`.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #21 — Kwarantanna Rogue Endpoint (zamrożony MAC/IP)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) łączący się z `10.102.1.50` (poprawnym serwerem na `Node 114` po wcześniejszym flappingu).',
            '2. **Dest EP**: `10.102.1.50` objęty kwarantanną `rogueEpContPol` (flaga `rogue` na `Node 111` / w COOP!).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> zamrożony `vlan-1102` (`Node 111`) vs `Node 114`.',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) na `Node 113`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`).',
            '7. **Routing VRF/LPM**: `Node 113` kieruje na Spine Proxy `10.0.0.33` (lub zamrożony TEP `10.0.16.111`).',
            '8. **Policy Zoning Rule**: Kontrakt `16386 -> 16387` zezwala na ruch — polityka bezpieczeństwa NIE jest blokerem!',
            '9. **Forwarding Lookup**: Z powodu stanu **`rogue` (zamrożony)** EPM na `Node 114` ignoruje nowe aktualizacje `10.102.1.50` przez `1800s`, a COOP odrzuca lub przypina ruch.',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`10.0.16.113 -> 10.0.0.33` lub `10.0.16.111`, `VNID 2818049`, `sclass 16386`).',
            '11. **Dest Leaf Processing**: Przełącznik z kwarantanną odrzuca ramki lub wysyła na martwy port; `Node 114` nie uczy ponownie `10.102.1.50` do zwolnienia blokady.',
            '12. **Egress Classification**: Niedostarczony do zdrowego serwera na `Node 114`.',
            '13. **Return Path**: Zerwany — ruch ze zdrowego serwera na `Node 114` nie aktualizuje EPM/COOP podczas kwarantanny.',
            '14. **Expected Evidence Command**: `show system internal epm endpoint ip 10.102.1.50` (flaga **`rogue`**) + `moquery -c faultInst -f \'fault.Inst.code=="F3482"\'`.',
            '15. **Troubleshooting Decision**: Najpierw usuń przyczynę (duplikat IP/pętlę), a potem **wyczyść kwarantannę rogue** w APIC (`Clear Rogue Endpoint`).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #22 — Aktywny duplikat IP na dwóch Leaf (flapping 10.102.1.50)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113`) nawiązujący `TCP/8443` do `10.102.1.50`.',
            '2. **Dest EP**: **Dwa aktywne hosty** z `10.102.1.50`: Server-A (`00:50:56:81:02:50`, `Node 111`) oraz Server-B (`00:50:56:81:02:51`, `Node 114`).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 111` i `Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387`, ale docelowy PTEP skacze nieustannie między `10.0.16.111` i `10.0.16.114`!',
            '7. **Routing VRF/LPM**: Wpis `/32` `10.102.1.50` na `Node 113` nadpisuje next-hop TEP przy każdym pakiecie od Server-A lub Server-B.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) dopuszcza oba przepływy.',
            '9. **Forwarding Lookup**: `TCP SYN` leci na `10.0.16.111` (Server-A), po czym pakiet Server-B przełącza COOP na `10.0.16.114` i `TCP ACK` trafia do Server-B -> **TCP RST!**',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN oscyluje `10.0.16.113 -> 10.0.16.111` vs `10.0.16.114` (`VNID 2818049`, `sclass 16386`).',
            '11. **Dest Leaf Processing**: Aktualny właściciel `10.102.1.50` dostarcza do lokalnego serwera; przełączenia w trakcie sesji zrywają TCP.',
            '12. **Egress Classification**: `vlan-1102` na `Node 111` lub `Node 114`.',
            '13. **Return Path**: Oba serwery odpowiadają i ciągle zatruwają COOP oraz bufor `Node 113`.',
            '14. **Expected Evidence Command**: `show system internal epm event-history endpoint | grep -A 5 10.102.1.50` na `Node 111`/`114` + `show coop internal info repo ep key 2818049 10.102.1.50`.',
            '15. **Troubleshooting Decision**: Porównaj oba MAC (`00:50:56:81:02:50` vs `00:50:56:81:02:51`) w historii EPM, wyłącz lub przeadresuj błędną VM i potwierdź zatrzymanie migracji.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #23 — Brak trasy powrotnej do podsieci klienta (asymetryczne odrzucenie L3Out/Inter-VRF)',
          detail: [
            '1. **Source EP**: Klient korporacyjny `172.16.10.50` (`EXTEPG-CORP-WAN` przez `Node 115`) -> `ERP-01` (`10.104.1.41`, `Node 114`).',
            '2. **Dest EP**: `ERP-01` (`10.104.1.41`, `Node 114` `Eth1/8`), gdzie `BD-ERP-104` pozostała **`private`** zamiast `public` (lub brak trasy do `172.16.10.50` na `Node 114`).',
            '3. **Access Encap**: `vlan-3901` (`Node 115`) -> `vlan-104` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: W przód: `sclass 49154` na `Node 115`; Powrót: `sclass 16389` (`EPG-ERP-MFG`) na `Node 114`.',
            '5. **Source EPG/ESG**: `EXTEPG-CORP-WAN` (w przód) / `EPG-ERP-MFG` (powrót).',
            '6. **Dest Class (`dclass`)**: W przód znajduje `dclass 16389` (`10.104.1.41`); Powrót na `Node 114` **nie rozpoznaje `172.16.10.50`** bez `172.16.0.0/12` w RIB `VRF-PROD`!',
            '7. **Routing VRF/LPM**: Ruch w przód działa (`Node 115 -> Node 114`). Powrót na `Node 114` trafia na **chybienie LPM** (lub `WAN-RTR-01` nie zna `10.104.1.0/24`, bo `BD-ERP-104` nie jest `public`)!',
            '8. **Policy Zoning Rule**: Kontrakt zezwala w obu kierunkach — TCAM nie jest winny.',
            '9. **Forwarding Lookup**: `SYN` dociera do `ERP-01` (`tcpdump` go widzi!); `SYN-ACK` ginie na chybieniu LPM na `Node 114` (lub na `WAN-RTR-01`).',
            '10. **Fabric iVXLAN Encap**: W przód idzie `10.0.16.115 -> 10.0.16.114` (`VNID 2818049`); powrót ginie na `Node 114` **przed enkapsulacją iVXLAN**!',
            '11. **Dest Leaf Processing**: `Node 114` dostarcza pakiet w przód do `ERP-01`; odpowiedź nigdy nie opuszcza `Node 114`.',
            '12. **Egress Classification**: `vlan-104` w przód działa; powrót odpada.',
            '13. **Return Path**: **Zerwana** (chybienie LPM na `Node 114` lub brak rozgłoszenia BGP z `Node 115`).',
            '14. **Expected Evidence Command**: `show ip route 172.16.10.50 vrf TEN-PRODUCTION:VRF-PROD` na `Node 114` + `show bgp ipv4 unicast neighbors <wan-ip> advertised-routes` na `Node 115`.',
            '15. **Troubleshooting Decision**: Zawsze sprawdzaj trasy w **obu** kierunkach (`RIB Node 114` do klienta ORAZ `advertised-routes` na `Node 115`) wraz z `public` i powiązaniem BD-to-L3Out.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #24 — Brak kontraktu (policyDrop mimo nauczenia obu EP)',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `00:50:56:81:02:21`) na `Node 111` `Po10`.',
            '2. **Dest EP**: `DB-01` (`10.103.1.41`, `00:50:56:81:03:41`) na `Node 112` `Eth1/10` (próba `TCP/5433` lub `ICMP`, gdy `CON-APP-TO-DB` dopuszcza tylko `TCP/5432`).',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-103` (`Node 112`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`BD-APP-102`, `VRF-PROD` `pcEnfPref: enforced`).',
            '6. **Dest Class (`dclass`)**: `Node 111` buforuje `10.103.1.41 -> dclass 16388` (`EPG-DB`) przez `10.0.16.112` — **oba EP są w 100% nauczone!**',
            '7. **Routing VRF/LPM**: `Node 111` ma `/32` `10.103.1.41 -> 10.0.16.112` w `VRF-PROD` (`2818049`) — routing jest w 100% poprawny!',
            '8. **Policy Zoning Rule**: `CON-APP-TO-DB` zezwala `16387 -> 16388` WYŁĄCZNIE dla `TCP/5432`; `ICMP` lub `TCP/5433` trafia w **niejawne `deny` (`policyDrop`)** w `zoning-rule scope 2818049`!',
            '9. **Forwarding Lookup**: Akcja TCAM `deny` przerywa przekazywanie we wejściowym ASIC `Node 111` (rośnie licznik `policyDrop`).',
            '10. **Fabric iVXLAN Encap**: **Brak** — odrzucono na wejściu `Node 111` (`PA=1`); przy zimnym `Node 111` (`PA=0`) odrzuca `Node 112`.',
            '11. **Dest Leaf Processing**: Nieosiągany na `Node 112`, gdy `Node 111` egzekwuje na wejściu.',
            '12. **Egress Classification**: Brak transmisji z `Node 112` `Eth1/10`.',
            '13. **Return Path**: Brak (pakiet po cichu odrzucony przez białą listę TCAM).',
            '14. **Expected Evidence Command**: `show zoning-rule scope 2818049 | egrep "16387|16388"` + `show system internal policy-mgr stats | grep -i drop` + ELAM (`SECURITY_GROUP_DENY`).',
            '15. **Troubleshooting Decision**: Gdy `ping` nie działa między nauczonymi EPG, nie zakładaj awarii sieci — sprawdź, czy `ICMP` dodano do `CON-APP-TO-DB` i testuj `TCP/5432`!'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne, ryzyka operacyjne i deterministyczne wycofanie',
          detail: 'Warunki wstępne: włącz `ipAgingPol`, utrzymuj `remoteEpAgeIntvl` (`300s`) < `bounceAgeIntvl` (`630s`) i weryfikuj porty filtrów (`TCP/5432` vs `ICMP`). Ryzyko operacyjne: globalne czyszczenie EP (`clear system internal epm endpoint all`) pod obciążeniem wywołuje burzę ARP Glean w CoPP. Wycofanie: czyść precyzyjnie tylko pojedynczy IP/MAC (`clear system internal epm endpoint key vrf ... ip <ip>`), napraw duplikat IP przed zdjęciem `rogue` i punktowo popraw flagi `shared`/`public` lub filtry.'
        }
      ],
      cliTitles: [
        'Diagnostyka zaległego lokalnego/zdalnego EP, wygaśnięcia Bounce i kwarantanny Rogue (Simulated evidence)',
        'Sprawdzenie routingu zwrotnego i liczników kontraktowego policyDrop (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system internal epm endpoint` ujawnia flagi kwarantanny `rogue`, zaległe lokalne mapowania MAC-IP lub oscylujące migracje; `show ip route` wskazuje brakujący prefiks zwrotny (`Walk #23`), a `show zoning-rule` i `policy-mgr stats` izolują `policyDrop` (`Walk #24`).',
      comparisonTable: {
        title: 'Macierz podsumowująca: ACI Packet Walks #19–#24 (Uszkodzone przepływy)',
        headers: ['Przejście', 'Objaw', 'Gdzie faktycznie ginie pakiet', 'Rozstrzygający dowód CLI'],
        rows: [
          ['`#19` Zaległy lokalny IP', 'Przepisany IP nie działa z tego samego leaf', 'Stary lokalny leaf śle na stary MAC/port', '`show endpoint ip <ip> detail` pokazuje stary `L`'],
          ['`#20` Stary bufor / Bounce Timeout', 'Jednokierunkowy ruch pada 10.5 min po migracji', 'Stary leaf odrzuca po `630s` wygaśnięcia `B`', 'PTEP zdalnego leaf != COOP TEP'],
          ['`#21` Kwarantanna Rogue EP', 'Host niedostępny 30 min po ustaniu flapu', 'Leaf z kwarantanną / COOP blokuje zmiany', '`show system internal epm endpoint` (flaga `rogue`)'],
          ['`#22` Duplikat IP `10.102.1.50`', 'TCP resetuje się w trakcie sesji', 'Ruch dzieli się między 2 leaf / MAC', '`epm event-history` pokazuje 2 MAC dla 1 IP'],
          ['`#23` Brak trasy powrotnej', '`tcpdump` widzi SYN; klient bez odpowiedzi', 'Chybienie LPM na dest leaf lub WAN bez BD', '`show ip route` na dest leaf + BGP `advertised-routes`'],
          ['`#24` Brak kontraktu (`policyDrop`)', 'Oba EP nauczone; ping/port cicho ginie', 'Wejściowy (`PA=1`) lub wyjściowy (`PA=0`) TCAM', '`show zoning-rule` + ELAM `SECURITY_GROUP_DENY`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ping (ICMP) między App-01 i DB-01 nie przechodzi w 100%, jednak aplikacja PostgreSQL działa normalnie na TCP/5432',
          causes: [
            '`CON-APP-TO-DB` dopuszcza wyłącznie `TCP/5432` bez `ICMP`, więc `ICMP` wpada w `Walk #24` (`policyDrop` w TCAM), choć oba punkty są zdrowe.',
            'Inżynierowie często błędnie interpretują zablokowany ICMP jako awarię fabryki.'
          ],
          resolution: [
            'Sprawdź `show zoning-rule scope 2818049` oraz `moquery -c vzEntry` dla `CON-APP-TO-DB`, potwierdzając zezwolenie tylko na `TCP/5432`.',
            'Weryfikuj łączność bezpośrednio na `TCP/5432` (lub dodaj ICMP tylko jeśli dopuszcza to polityka bezpieczeństwa).'
          ]
        },
        {
          symptom: 'Po przeniesieniu IP 10.102.1.25 na nowy serwer na Node 114, Node 114 uczy się go lokalnie, lecz hosty na Node 111 nadal trafiają na starą VM',
          causes: [
            'Stara VM na `Node 111` zachowała aktywny MAC z innym IP przy wyłączonym `ipAgingPol` (`Walk #19`), zostawiając `10.102.1.25` w tablicy lokalnej `Node 111`.',
            'Lokalny wpis `L` na `Node 111` ma pierwszeństwo przed wiedzą COOP dla ruchu z `Node 111`.'
          ],
          resolution: [
            'Potwierdź przez `show endpoint ip 10.102.1.25 detail` na `Node 111`, że widnieje tam stary MAC.',
            'Wyczyść `10.102.1.25` na `Node 111` i włącz `ipAgingPol` (`System > System Settings > Endpoint Controls > IP Aging`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Walk #20 `Remote Endpoint Aging` (300s) musi być zawsze krótszy niż `Bounce Entry Aging` (630s)?',
          a: 'B1-B2: Ponieważ nieaktualny bufor na zdalnym leaf musi wygasnąć, zanim stary leaf usunie Bounce Entry, inaczej ruch jednokierunkowy wpadnie w czarną dziurę na starym leaf. Szczegóły Senior: Gdy `App-01` przeniesie się `Node 111 -> Node 114` i dostaje jednokierunkowy UDP od `Web-01` z `Node 113`, `Node 113` nie widzi pakietu zwrotnego do odświeżenia PTEP. Dopóki `remoteEpAgeIntvl` (`300s`) wygasa pierwszy, `Node 113` wraca do Spine Proxy i uczy się `10.0.16.114` przed usunięciem `630s` wpisu `B`. Dopytanie: Jak naprawić to na żywo? Wyczyścić zdalny EP na `Node 113`.',
          difficulty: 'Expert'
        },
        {
          q: 'Jeśli `10.102.1.50` oznaczono jako `rogue` w EPM (`Walk #21`), czy restart VM na `Node 114` przywróci łączność?',
          a: 'B1-B2: Nie — dopóki punkt jest w kwarantannie `rogueEpContPol`, leaf odrzuca nowe aktualizacje lokalizacji dla tego MAC/IP do końca timera (`1800s`) lub ręcznego wyczyszczenia. Szczegóły Senior: Restart lub przeniesienie VM na inny port jedynie wysyła zdarzenia uczenia, które `epm` blokuje przez flagę `rogue`. Najpierw usuń przyczynę (duplikat IP/pętlę), a potem ręcznie wyczyść rogue w APIC/leaf. Dopytanie: Jaki kod błędu sygnalizuje Rogue EP? `F3482` / `F2958`.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy oba EP są poprawnie nauczone w `show endpoint`, w których dwóch miejscach może wystąpić `policyDrop` (`Walk #24`)?',
          a: 'B1-B2: `policyDrop` zachodzi na wejściowym leaf, jeśli zna już `dclass` (`PA=1`), lub na docelowym leaf, jeśli wejściowy leaf nie znał `dclass` (`PA=0`). Szczegóły Senior: Gdy `Node 111` buforuje `10.103.1.41` (`dclass 16388`), sprawdza `zoning-rule` na wejściu przed enkapsulacją. Jeśli `Node 111` jeszcze nie znał `10.103.1.41`, śle pakiet z `PA=0` przez Spine Proxy na `Node 112` i to `Node 112` odrzuca go w TCAM — więc ELAM należy sprawdzać na obu leaf! Dopytanie: Jaki znacznik ELAM dowodzi odrzucenia przez kontrakt? `SECURITY_GROUP_DENY`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak różni się wynik `show endpoint` na `Node 111` i `Node 114` w Walk #19 (zaległy lokalny IP) względem Walk #22 (duplikat IP)?',
          a: 'B1-B2: W konflikcie duplikatu IP oba przełączniki leaf ciągle przerzucają własność w COOP przy każdym ARP/pakiecie, natomiast przy zaległym lokalnym IP stary leaf trzyma stabilny wpis lokalny (`L`), a nowy leaf obsługuje właściwy serwer — ruch ze starego leafa nawet nie trafia do COOP. Szczegóły Senior: Na `Node 111` adres `10.102.1.25` pozostaje przypięty do aktywnego MAC starej VM (`00:50:56:81:02:25`) przez wyłączone `ipAgingPol`, więc lokalne źródła na `Node 111` trafiają w `L` z pominięciem spine; tymczasem `Node 114` hostuje `00:50:56:81:02:95`. W `Walk #22` `epm event-history` wykazuje ciągłe przeskoki. Dopytanie: Która globalna polityka zapobiega Walk #19? Włączenie `IP Aging` (`epIpAgingP`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolowanie uszkodzonych przepływów ACI (#19–#24) na podstawie dowodów EPM/COOP/TCAM',
        objectives: [
          'Odróżnić flapping duplikatu IP (`#22`) od kwarantanny rogue (`#21`) i zaległego lokalnego IP (`#19`).',
          'Zweryfikować sygnatury CLI dla `policyDrop` (`#24`) i brakujących tras powrotnych (`#23`).'
        ],
        steps: [
          'Uruchom `show endpoint detail` oraz `show system internal epm event-history endpoint` dla symulowanych duplikatów i zaległych IP.',
          'Sprawdź `show ip route` na przełącznikach obliczeniowych i brzegowych pod kątem asymetrycznego braku ścieżki zwrotnej.',
          'Skoreluj `show zoning-rule scope 2818049` z `policy-mgr stats` dla potwierdzenia `policyDrop`.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-ep-walks-25-to-30-multpod-apic
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-walks-25-to-30-multpod-apic',
    {
      title: 'ACI Packet Walks #25–#30: Стійкість за відмови APIC, Multi-Pod (IPN/PIM BiDir) та Multi-Site (ISN/NDO)',
      designBrief:
        'Простежте проходження #25–#30 під час недоступності кластера APIC (відомі потоки проти холодного виявлення), Multi-Pod IPN юнікасту й PIM BiDir BUM та Multi-Site ISN BGW EVPN + розтягнутої L2-міграції.',
      overview:
        'Архітектор продакшну повинен довести, як поводиться data-plane під час **недоступності control plane APIC** та на межах **Multi-Pod / Multi-Site** між EuroForge `DC-ALPHA` (`Pod 1`, TEP `10.0.0.0/16`), `DC-BETA` (`Pod 2 / Site 2`, TEP `10.1.0.0/16`) та `DR-GAMMA` (`Site 3`, TEP `10.2.0.0/16`). Проходження **#25–#30** показують, чому існуючі потоки Й холодне виявлення (`ARP/COOP/glean`) працюють автономно без APIC (`#25`, `#26`), як Multi-Pod просуває юнікаст і BUM через IPN (`#27`, `#28`) і як BGW Multi-Site транслюють VNID/`pcTag` через ISN (`#29`, `#30`).',
      keyConcepts: [
        {
          term: 'Стійкість під час відмови APIC (`Walks #25 & #26`)',
          detail: 'APIC (`APIC-ALPHA-01/02/03`) — це суто **площина управління/політик**, а не площина просування! Коли APIC офлайн, IS-IS, COOP, MP-BGP, EPM, ARP Glean і TCAM `zoning-rule` автономно працюють на комутаторах — тож **як існуючі потоки (`#25`), так і холодне виявлення хостів (`#26`) тривають безперебійно**.'
        },
        {
          term: 'Multi-Pod: єдина фабрика через IPN (`Walks #27 & #28`)',
          detail: 'У Multi-Pod один кластер APIC керує `Pod 1` і `Pod 2`, COOP синхронізується між Pod через MP-BGP EVPN (`overlay-1`), а spine зʼєднані через OSPF **IPN** з `MTU >= 9150` і **PIM BiDir** для реплікації GIPo BUM (`225.1.101.1`).'
        },
        {
          term: 'Multi-Site: незалежні фабрики через ISN та NDO (`Walks #29 & #30`)',
          detail: 'У Multi-Site (`NDO-CLUSTER-01`) кожен сайт має окремі APIC, IS-IS і COOP. Spine-комутатори працюють як **Border Gateways (`BGW`)**, термінують локальний iVXLAN і переінкапсулюють через **ISN** із MP-BGP EVPN, **трансляцією VNID/`pcTag`** та Head-End Replication (HER) для BUM (без PIM BiDir в ISN!).'
        },
        {
          term: 'Міжсайтова L2-міграція та анонс Host-Route (`Walk #30`)',
          detail: 'Коли `Web-01` мігрує із `Site 1` на `Site 2`, `Site 2` BGW анонсує EVPN Type-2 із вищим номером послідовності через ISN до `Site 1` BGW, оновлюючи `Site 1` COOP (а `Advertise Host Routes` `/32` оптимізує L3Out вхід).'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #25 — Кластер APIC недоступний (існуючі відомі потоки тривають)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113` `Eth1/5`), усі 3 APIC (`APIC-ALPHA-01/02/03`) вимкнені.',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `Node 114` `Eth1/20`), уже закешований на `Node 113`.',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (конкретний стан `policyelem` / TCAM зберігається на `Node 113`!).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) у локальному кеші `Node 113`.',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує `10.102.1.22/32` у `VRF-PROD` (`00:22:BD:F8:19:FF`) повністю автономно від APIC.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) продовжує працювати в TCAM CloudScale.',
            '9. **Forwarding Lookup**: Прямий PTEP `10.0.16.114` через `overlay-1` IS-IS ECMP (працює безпосередньо на комутаторах).',
            '10. **Fabric iVXLAN Encap**: Між-leaf iVXLAN (`10.0.16.113 -> 10.0.16.114`, `VNID 2818049`, `sclass 16386`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 114` декапсулює і доставляє `App-02` на `Eth1/20` `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`).',
            '13. **Return Path**: Симетричний прямий iVXLAN `10.0.16.114 -> 10.0.16.113` без жодних переривань.',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.22 detail` + `show isis adjacency vrf overlay-1` по SSH прямо на `Node 113`.',
            '15. **Troubleshooting Decision**: Збій кластера APIC **ніколи** не зупиняє існуючі потоки ACI; якщо трафік впав одночасно з APIC, шукайте фізичну/енергетичну аварію в мережі.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #26 — APIC недоступний + холодне виявлення невивченого хоста',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `Node 111`) шле перший пакет до щойно запущеного `Web-03` (`10.101.1.13`, `Node 113` `Eth1/6`, `Immediate` порт налаштований до відмови APIC).',
            '2. **Dest EP**: `Web-03` (`10.101.1.13`), ще не вивчений на `Node 113` чи в COOP, поки всі APIC офлайн.',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-101` (`Node 113`, уже запрограмований у конкретному MIT `Node 113`!).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: Невідомий на `Node 111` (`PA=0`).',
            '7. **Routing VRF/LPM**: `Node 111` влучає в `10.101.1.0/24` -> Spine Proxy IPv4 TEP `10.0.0.33`.',
            '8. **Policy Zoning Rule**: Відкладено (`PA=0`) на `Node 113`; TCAM `CON-WEB-TO-APP` уже присутній на `Node 113`.',
            '9. **Forwarding Lookup**: `ALPHA-SPINE-101` COOP не знаходить `10.101.1.13` -> **ARP Glean запускається автономно на leaf `BD-WEB-101`** без жодної участі APIC!',
            '10. **Fabric iVXLAN Encap**: Перший пакет `10.0.16.111 -> 10.0.0.33` (`VNID 2818049`, `PA=0`); Glean ARP іде через GIPo `225.1.101.1` на `Node 113` (`Web-03` відповідає!).',
            '11. **Dest Leaf Processing**: `Node 113` вивчає `Web-03` локально (`epm`), **автономно публікує в Spine COOP** і застосовує `16387 -> 16386` на повторі!',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) на `Node 113` `Eth1/6`.',
            '13. **Return Path**: `Web-03` відповідає `10.0.16.113 -> 10.0.16.111`, навчаючи `Node 111` `10.101.1.13 -> 10.0.16.113`!',
            '14. **Expected Evidence Command**: `show coop internal info repo ep key 2818049 10.101.1.13` на `ALPHA-SPINE-101` + `show endpoint ip 10.101.1.13 detail` на `Node 113`.',
            '15. **Troubleshooting Decision**: Під час відмови APIC не працює лише **`On-Demand` VMM розгортання** нових динамічних VLAN або **нові зміни політик** — попередньо розгорнуті порти `Immediate` виявляють нові хости штатно!'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #27 — Multi-Pod: Leaf Pod-1 -> IPN -> Leaf Pod-2 (відомий EP)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Pod 1` `Node 113`, TEP `10.0.16.113`).',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `Pod 2` `BETA-LEAF-201` `Node 211`, TEP `10.1.16.211`).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 211`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD`, розтягнутий між Pod 1 і Pod 2 під одним кластером APIC).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`, ідентичний `pcTag` в обох Pod!).',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує в `VRF-PROD` (`2818049`) прямо на Pod-2 TEP `10.1.16.211` (або Pod-1 Spine EVPN/COOP proxy на холодному старті).',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) на `Node 113`.',
            '9. **Forwarding Lookup**: `Node 113` -> `ALPHA-SPINE-101` маршрутизує зовнішній `10.1.0.0/16` через OSPF по **IPN** -> `BETA-SPINE-201` -> `Node 211`.',
            '10. **Fabric iVXLAN Encap**: Наскрізний **єдиний тунель iVXLAN** (`Outer Src: 10.0.16.113`, `Outer Dst: 10.1.16.211`, `VNID: 2818049`, `sclass: 16386`, `PA=1`) — spine НЕ термінують iVXLAN!',
            '11. **Dest Leaf Processing**: `Node 211` декапсулює iVXLAN, вивчає віддалений `Web-01 -> 10.0.16.113` і доставляє `App-02` (`vlan-1102`).',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) на `Node 211`.',
            '13. **Return Path**: Прямий iVXLAN `10.1.16.211 -> 10.0.16.113` через `BETA-SPINE` -> IPN -> `ALPHA-SPINE` -> `Node 113`.',
            '14. **Expected Evidence Command**: `show bgp l2vpn evpn` на `ALPHA-SPINE-101` + `show ip route 10.1.16.211 vrf overlay-1` на `Node 113`.',
            '15. **Troubleshooting Decision**: Якщо в межах Pod усе працює, а між Pod юнікаст падає — перевірте **MTU IPN (`>=9150`)** (50-байтовий оверхед iVXLAN!), OSPF `10.1.0.0/16` та MP-BGP EVPN між spine.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #28 — Multi-Pod між-Pod BUM Multicast через PIM BiDir',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Pod 1` `Node 113`) шле L2 broadcast/multicast (`BD-WEB-101`, `arpFlood=yes`, GIPo `225.1.101.1`).',
            '2. **Dest EP**: Усі кінцеві точки `BD-WEB-101` у `Pod 1` (`Node 114`) та `Pod 2` (`Node 211`).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-101` (`Node 114` та `Node 211`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`, розтягнутий на Pod 1 і Pod 2).',
            '6. **Dest Class (`dclass`)**: Broadcast/multicast (внутрішній флуд у межах BD `16056421`).',
            '7. **Routing VRF/LPM**: Мультикаст underlay `overlay-1` для GIPo `225.1.101.1` (`225.0.0.0/15`) через **PIM BiDir RP** в IPN.',
            '8. **Policy Zoning Rule**: Дозвіл BUM у межах EPG/BD.',
            '9. **Forwarding Lookup**: `Node 113` шле на GIPo `225.1.101.1` -> дерево FTAG Pod-1 доставляє на `Node 114`, а Designated Spine Pod-1 передає через IPN PIM BiDir -> Pod-2 Spine -> `Node 211`.',
            '10. **Fabric iVXLAN Encap**: Мультикаст iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 225.1.101.1`, `BD VNID: 16056421`, `sclass: 16386`).',
            '11. **Dest Leaf Processing**: `Node 211` декапсулює GIPo `225.1.101.1`, знімає iVXLAN і розсилає в порти `BD-WEB-101` (`vlan-101`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) на `Node 114` та `Node 211`.',
            '13. **Return Path**: Юнікаст ARP Reply повертається прямим iVXLAN `10.1.16.211 -> 10.0.16.113` (`Walk #27`).',
            '14. **Expected Evidence Command**: `show ip pim rp` + `show ip mroute 225.1.101.1 vrf overlay-1` на `ALPHA-SPINE-101` і маршрутизаторах IPN.',
            '15. **Troubleshooting Decision**: Якщо Multi-Pod юнікаст (`#27`) працює, а BUM/ARP (`#28`) між Pod не проходить — перевірте **PIM BiDir** в IPN (`ip pim bidir-rp`), RP для `225.0.0.0/15` та вибори Designated Spine (`show isis internal dtep`).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #29 — Multi-Site: Leaf Site-1 -> BGW -> ISN -> Leaf Site-2 (відомий EP між сайтами)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Site 1 DC-ALPHA` `Node 113`, TEP `10.0.16.113`).',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `Site 2 DC-BETA` `Node 211`, TEP `10.1.16.211`), оркестровано через `NDO-CLUSTER-01`.',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 211`).',
            '4. **Ingress Classification (`sclass`)**: Локальний `sclass 16386` на Site 1 (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (APIC Site 1) <-> `EPG-APP` (APIC Site 2, розтягнуто через NDO).',
            '6. **Dest Class (`dclass`)**: `dclass` Site 1 зіставлено з NDO **Shadow EPG-APP** (`pcTag` через таблицю трансляції MP-BGP EVPN/NDO).',
            '7. **Routing VRF/LPM**: `Node 113` маршрутизує `10.102.1.22` у `VRF-PROD` на Spine **Multi-Site Unicast TEP (`O-UTEP`, напр. `10.0.255.1`)**!',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` застосовується на `Node 113` (`PA=1`) або на leaf Site 2 після **трансляції `pcTag` на `BETA-SPINE-201`**. (На відміну від Multi-Pod, Site 1 і Site 2 можуть мати різні локальні VNID/`pcTag`!)',
            '9. **Forwarding Lookup**: `Node 113` -> `ALPHA-SPINE-101` (`BGW` термінує iVXLAN Site 1) -> ISN (`Outer Dst: Site-2 O-UTEP 10.1.255.1`) -> `BETA-SPINE-201` (`BGW` транслює VNID/`sclass` у значення Site 2!) -> `Node 211`.',
            '10. **Fabric iVXLAN Encap**: **Трисегментний зшитий iVXLAN** (`10.0.16.113 -> 10.0.255.1` -> ISN -> `10.1.255.1` -> `10.1.16.211`) із **трансляцією VNID та `sclass` на BGW**!',
            '11. **Dest Leaf Processing**: `Node 211` декапсулює Site-2 iVXLAN (`Site-2 VRF-PROD VNID`) і доставляє `App-02` (`vlan-1102`).',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) на `Node 211`.',
            '13. **Return Path**: `Node 211 -> BETA-SPINE-201 (O-UTEP) -> ISN -> ALPHA-SPINE-101 (O-UTEP) -> Node 113` (двостороння трансляція).',
            '14. **Expected Evidence Command**: `show bgp l2vpn evpn` + `show coop internal info repo ep` на `ALPHA-SPINE-101` (`BGW`) + статус деплою NDO.',
            '15. **Troubleshooting Decision**: Якщо потік між сайтами падає на BGW, перевірте **таблиці трансляції VNID/`pcTag`** (`show system internal policy-mgr trans` на BGW) і досяжність `O-UTEP` через ISN (`MTU >= 9150`).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #30 — Multi-Site розтягнута L2-міграція EP між сайтами (Site 1 -> Site 2)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Site 1` `Node 113`), що спілкується з `Web-02` (`10.101.1.12`).',
            '2. **Dest EP**: `Web-02` мігрував наживо по розтягнутому `BD-WEB-101` із `Site 1` (`Node 114`) у **`Site 2` (`Node 211`)**.',
            '3. **Access Encap**: `vlan-101` (`Site 1` `Node 113`) -> `vlan-101` (`Site 2` `Node 211`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) на `Node 113`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` розтягнутий через NDO з `L2 Stretch`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` (транслюється між сайтами на BGW).',
            '7. **Routing VRF/LPM**: Розтягнутий L2-кадр (або `/32` host-route при ввімкненому `Advertise Host Routes` на `BD-WEB-101` для оптимізації WAN!).',
            '8. **Policy Zoning Rule**: Дозвіл Intra-EPG (`16386 -> 16386`).',
            '9. **Forwarding Lookup**: Після прибуття на `Site 2` GARP від `Web-02` навчає `Node 211` -> `Site 2` COOP -> **`BETA-SPINE-201` анонсує EVPN Type-2 (`MAC+IP`, збільшений sequence number мобільності)** через ISN на `ALPHA-SPINE-101` -> `Site 1` COOP оновлює `Web-02 -> 10.1.255.1` (а `Node 114` створює Bounce)!',
            '10. **Fabric iVXLAN Encap**: `Node 113` -> `ALPHA-SPINE-101` -> ISN (`Site-1 BGW -> Site-2 O-UTEP 10.1.255.1`, трансльований `BD VNID`) -> `Node 211`. (BUM GARP/ARP використовує **Head-End Replication** через ISN — PIM BiDir в ISN не потрібен!)',
            '11. **Dest Leaf Processing**: `Node 211` доставляє на `Web-02` (`Eth1/5`, `vlan-101`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) на `Node 211`.',
            '13. **Return Path**: `Web-02` відповідає напряму через `Site 2` Anycast GW / BGW (`10.1.255.1 -> 10.0.255.1 -> Node 113`).',
            '14. **Expected Evidence Command**: `show bgp l2vpn evpn route-type 2` на `ALPHA-SPINE-101` & `BETA-SPINE-201` (перевірка вищого sequence number і next-hop `10.1.255.1`).',
            '15. **Troubleshooting Decision**: Якщо `Site 1` далі шле на старий `Node 114` після міжсайтового vMotion, перевірте GARP `Web-02` на `Node 211`, інкремент EVPN Type-2 sequence на `BETA-SPINE-201` і параметри NDO `L2 Stretch` + `BUM` HER.'
          ].join('\n')
        },
        {
          title: 'Передумови, операційні ризики та детермінований відкат',
          detail: 'Передумови: перевірте MTU `IPN`/`ISN` (`>=9150`), досяжність `O-UTEP` / `DTEP`, PIM BiDir RP (тільки Multi-Pod) та параметри NDO `L2 Stretch` / `Host-Route Advertisement` перед міжсайтовою міграцією. Операційний ризик: розтягування L2 без `Advertise Host Routes` (`/32`) спричиняє асиметричне петлювання L3Out через ISN, а збій PIM BiDir в IPN Multi-Pod блокує ARP/BUM при живому юнікасті. Відкат: ізолюйте проблемний лінк Multi-Site BGW через BGP graceful-shutdown / режим обслуговування сайту в NDO або вимкніть `L2 Stretch` у NDO.'
        }
      ],
      cliTitles: [
        'Перевірка автономного просування без APIC та стану Multi-Pod IPN/PIM (Simulated evidence)',
        'Перевірка Multi-Site BGW EVPN Type-2 мобільності та трансляції VNID/pcTag (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show isis adjacency` та `show bgp l2vpn evpn` лишаються `UP/Established` незалежно від статусу APIC; `show ip mroute` підтверджує PIM BiDir `(*,G)` для `225.1.101.1` у Multi-Pod, а `show bgp l2vpn evpn 10.101.1.12` на BGW показує EVPN Type-2 мобільність на `Site-2 O-UTEP 10.1.255.1`.',
      comparisonTable: {
        title: 'Зведена матриця: ACI Packet Walks #25–#30 (APIC Outage, Multi-Pod та Multi-Site)',
        headers: ['Проходження', 'Архітектурний домен', 'Underlay / Інтерконект', 'Ключовий доказ Control Plane'],
        rows: [
          ['`#25` APIC Offline (відомий потік)', 'Автономність однієї фабрики', 'Локальний ASIC + `overlay-1` IS-IS', 'Існуючі EPM + TCAM працюють без APIC'],
          ['`#26` APIC Offline (холодний хост)', 'Автономність однієї фабрики', 'Spine Proxy + GIPo ARP Glean', 'COOP + `epm` + Glean працюють без APIC'],
          ['`#27` Multi-Pod Unicast', '1 кластер APIC / 2 Pod', 'IPN OSPF (`MTU >= 9150`), єдиний iVXLAN', 'Прямий `10.0.16.113 -> 10.1.16.211`'],
          ['`#28` Multi-Pod BUM', '1 кластер APIC / 2 Pod', 'IPN **PIM BiDir** (`225.0.0.0/15`)', 'Designated Spine + IPN RP `(*,G)`'],
          ['`#29` Multi-Site відомий EP', '2 APIC / NDO `4.x`', 'ISN OSPF/BGP, **BGW зшиває iVXLAN**', '`O-UTEP` + трансляція VNID/`pcTag` на BGW'],
          ['`#30` Multi-Site L2-міграція', '2 APIC / NDO Stretched BD', 'ISN **Head-End Replication** + EVPN Type-2', 'Зростання seq# EVPN Type-2 між BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Multi-Pod (DC-ALPHA <-> DC-BETA) маршрутизований юнікаст через IPN працює, але між-Pod ARP повністю падає',
          causes: [
            'Маршрутизаторам IPN бракує **PIM BiDir** або правильного Rendezvous Point (`RP`) для `225.0.0.0/15`, що ламає GIPo BUM (`Walk #28`).',
            'Юнікаст Multi-Pod (`Walk #27`) оминає PIM BiDir, маскуючи збій мультикасту до першого холодного ARP.'
          ],
          resolution: [
            'Перевірте `show ip mroute 225.1.101.1 vrf overlay-1` та `show ip pim rp` на `ALPHA-SPINE-101`, `BETA-SPINE-201` та IPN-роутерах.',
            'Налаштуйте узгоджений `ip pim bidir-rp` на всіх пристроях IPN та підтвердьте `MTU >= 9150`.'
          ]
        },
        {
          symptom: 'Міжсайтовий трафік між Site 1 і Site 2 дропається на BGW ALPHA-SPINE-101 попри наявність EVPN-маршрутів у BGP',
          causes: [
            'Деплой схеми NDO частково не пройшов на одному з сайтів, залишивши пропущену **трансляцію VNID/`pcTag`** на `ALPHA-SPINE-101` (`Walk #29`).',
            'Або `O-UTEP` (`10.0.255.1` / `10.1.255.1`) відсутній в ISN чи обмежений MTU нижче `9150` байтів.'
          ],
          resolution: [
            'Виконайте `show system internal policy-mgr trans` на `ALPHA-SPINE-101` та `BETA-SPINE-201` для перевірки мапінгу `pcTag`/VNID.',
            'Протестуйте `iping` з `df-bit` і `packet-size 9000` між `O-UTEP` / ISN і повторно розгорніть шаблон NDO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо всі три контролери APIC у DC-ALPHA вийдуть з ладу одночасно, чи зможе новий сервер на налаштованому `Immediate` порту виявитися та обмінюватися трафіком?',
          a: 'B1-B2: Так — APIC є лише площиною політик та управління, тому налаштовані порти продовжують вивчати нові MAC/IP через EPM, синхронізувати COOP на spine і просувати трафік у звичайному режимі. Деталі Senior: У Walk #26 `Node 113` `Eth1/6` уже має скомпільовані `l2BD`, `vlan` і `zoning-rule` у `policyelem` та ASIC. Коли `Web-03` завантажиться, `Node 113` вивчить його локально в `epm`, опублікує на `ALPHA-SPINE-101/102` через COOP і відповість на ARP Glean. Під час відмови APIC зупиняються лише нові зміни політик або `On-Demand` VMM-призначення нових динамічних VLAN. Уточнення: Що станеться при перезавантаженні leaf без APIC? Перезавантажений leaf чекатиме APIC для завантаження політики.',
          difficulty: 'Expert'
        },
        {
          q: 'Порівняйте, як працюють тунелі iVXLAN та BUM-мультикаст в ACI Multi-Pod порівняно з ACI Multi-Site.',
          a: 'B1-B2: Multi-Pod використовує один наскрізний тунель iVXLAN між leaf різних Pod і вимагає PIM BiDir в IPN для BUM, тоді як Multi-Site термінує та переінкапсулює iVXLAN на BGW-спайнах і використовує Head-End Replication через ISN без PIM. Деталі Senior: У Multi-Pod (`Walks #27-#28`) `Pod 1` і `Pod 2` мають спільний кластер APIC і глобальні VNID/`pcTag`, тож `Node 113` інкапсулює прямо на `Node 211` (`10.1.16.211`) через IPN з OSPF + PIM BiDir (`225.0.0.0/15`). У Multi-Site (`Walks #29-#30`) кожен сайт є незалежним доменом відмов зі своїм APIC; `BGW` транслюють VNID/`pcTag` між `O-UTEP` і реплікують BUM через HER. Уточнення: Що краще ізолює радіус збою? Multi-Site.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Що відбувається під час міжсайтової міграції ВМ у Multi-Site (`Walk #30`), щоб запобігти застарілому просуванню на Site 1?',
          a: 'B1-B2: BGW нового сайту анонсує маршрут EVPN Type-2 MAC/IP із вищим номером послідовності через ISN, повідомляючи BGW і COOP на Site 1, що ВМ переїхала на Site 2. Деталі Senior: Коли `Web-02` переноситься на `Site 2` `Node 211` і надсилає GARP, `Node 211` оновлює `BETA-SPINE-201` через COOP; `BETA-SPINE-201` інкрементує sequence number BGP EVPN MAC Mobility і анонсує `10.101.1.12` через `Site-2 O-UTEP` (`10.1.255.1`). `ALPHA-SPINE-101` оновлює COOP на Site 1 і ставить bounce на `Node 114` у бік `10.1.255.1`. Уточнення: Навіщо вмикати `Advertise Host Routes`? Щоб зовнішній L3Out-трафік входив прямо в сайт поточного розміщення ВМ без гака через ISN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому MTU каналів IPN або ISN нижче `9150` байтів є класичною причиною часткової досяжності в Multi-Pod (`Walk #27`) та Multi-Site (`Walk #29`)?',
          a: 'B1-B2: ACI додає 50-байтовий заголовок інкапсуляції iVXLAN до пакетів тенанта розміром 1500–9000 байтів, тому IPN/ISN із MTU 1500 або 9000 байтів відкидає великі пакети, тоді як короткі ICMP ping проходять. Деталі Senior: В EuroForge `DC-ALPHA <-> DC-BETA` команда `ping 10.102.1.22` успішна з 64-байтовими пакетами, проте TLS handshake чи реплікація сховища з jumbo-фреймами зависають на сегментах `1450+` байтів через IPN/ISN. Завжди перевіряйте `iping` між TEP із `df-bit` та `packet-size 9000` (підтверджуючи `>=9150` underlay MTU) до запуску розтягнутих навантажень. Уточнення: Який симптом імітує чорну діру MTU? TCP SYN/SYN-ACK проходить, а далі зʼєднання зависає на великих сегментах `ClientHello`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка автономності без APIC, Multi-Pod PIM BiDir та Multi-Site BGW трансляції',
        objectives: [
          'Підтвердити, чому сталі потоки (`#25`) і холодне виявлення (`#26`) переживають повну ізоляцію APIC.',
          'Порівняти наскрізний iVXLAN Multi-Pod (`#27`) із трансляцією VNID/`pcTag` на BGW у Multi-Site (`#29`).'
        ],
        steps: [
          'Перевірте `show isis adjacency vrf overlay-1` та `show coop internal info adjacency` на `Node 113` і `ALPHA-SPINE-101`.',
          'Порівняйте `show ip mroute 225.1.101.1 vrf overlay-1` для Multi-Pod BUM із `show bgp l2vpn evpn` для Multi-Site.',
          'Перегляньте `show system internal policy-mgr trans` на BGW-спайні для перевірки таблиць `pcTag`/VNID.'
        ]
      }
    },
    {
      title: 'ACI Packet Walks #25–#30: Odporność na awarię APIC, Multi-Pod (IPN/PIM BiDir) oraz Multi-Site (ISN/NDO)',
      designBrief:
        'Prześledź przejścia #25–#30 podczas niedostępności klastra APIC (znane przepływy vs zimne odkrywanie), unicastu i BUM PIM BiDir w Multi-Pod IPN oraz Multi-Site ISN BGW EVPN z rozciągniętą migracją L2.',
      overview:
        'Architekt produkcyjny musi udowodnić zachowanie płaszczyzny danych podczas **niedostępności płaszczyzny sterowania APIC** oraz na granicach **Multi-Pod / Multi-Site** między EuroForge `DC-ALPHA` (`Pod 1`, TEP `10.0.0.0/16`), `DC-BETA` (`Pod 2 / Site 2`, TEP `10.1.0.0/16`) i `DR-GAMMA` (`Site 3`, TEP `10.2.0.0/16`). Przejścia **#25–#30** pokazują, dlaczego istniejące przepływy ORAZ zimne odkrywanie (`ARP/COOP/glean`) działają autonomicznie bez APIC (`#25`, `#26`), jak Multi-Pod przekazuje unicast i BUM przez IPN (`#27`, `#28`) oraz jak BGW w Multi-Site tłumaczą VNID/`pcTag` przez ISN (`#29`, `#30`).',
      keyConcepts: [
        {
          term: 'Odporność na awarię APIC (`Walks #25 & #26`)',
          detail: 'APIC (`APIC-ALPHA-01/02/03`) to wyłącznie **płaszczyzna zarządzania/polityk**, a nie przekazywania! Gdy APIC jest offline, IS-IS, COOP, MP-BGP, EPM, ARP Glean i TCAM `zoning-rule` działają autonomicznie na przełącznikach — więc **zarówno istniejące przepływy (`#25`), jak i zimne odkrywanie hostów (`#26`) działają normalnie**.'
        },
        {
          term: 'Multi-Pod: jedna fabryka przez IPN (`Walks #27 & #28`)',
          detail: 'W Multi-Pod jeden klaster APIC zarządza `Pod 1` i `Pod 2`, COOP synchronizuje się między Podami przez MP-BGP EVPN (`overlay-1`), a przełączniki spine łączy OSPF **IPN** o `MTU >= 9150` z **PIM BiDir** dla replikacji BUM GIPo (`225.1.101.1`).'
        },
        {
          term: 'Multi-Site: niezależne fabryki przez ISN i NDO (`Walks #29 & #30`)',
          detail: 'W Multi-Site (`NDO-CLUSTER-01`) każda lokalizacja ma osobny klaster APIC, IS-IS i COOP. Przełączniki spine działają jako **Border Gateways (`BGW`)**, kończąc lokalny iVXLAN i przeenkapsulowując ruch przez **ISN** z MP-BGP EVPN, **translacją VNID/`pcTag`** oraz Head-End Replication (HER) dla BUM (bez PIM BiDir w ISN!).'
        },
        {
          term: 'Międzyośrodkowa migracja L2 i rozgłaszanie Host-Route (`Walk #30`)',
          detail: 'Gdy `Web-01` migruje z `Site 1` do `Site 2`, BGW `Site 2` rozgłasza trasę EVPN Type-2 z wyższym numerem sekwencyjnym przez ISN do BGW `Site 1`, aktualizując COOP w `Site 1` (a `Advertise Host Routes` `/32` optymalizuje ruch przychodzący L3Out).'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Packet Walk #25 — Klaster APIC niedostępny (istniejące znane przepływy trwają)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Node 113` `Eth1/5`), wszystkie 3 kontrolery APIC (`APIC-ALPHA-01/02/03`) wyłączone.',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `Node 114` `Eth1/20`), już zbuforowany na `Node 113`.',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 114`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (konkretny stan `policyelem` / TCAM pozostaje w `Node 113`!).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101`, `VRF-PROD` `VNID 2818049`).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`) w buforze sprzętowym `Node 113`.',
            '7. **Routing VRF/LPM**: `Node 113` routuje `10.102.1.22/32` w `VRF-PROD` (`00:22:BD:F8:19:FF`) całkowicie niezależnie od APIC.',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) nadal egzekwowane w TCAM CloudScale.',
            '9. **Forwarding Lookup**: Bezpośredni PTEP `10.0.16.114` przez `overlay-1` IS-IS ECMP (działa natywnie na przełącznikach).',
            '10. **Fabric iVXLAN Encap**: Między-leaf iVXLAN (`10.0.16.113 -> 10.0.16.114`, `VNID 2818049`, `sclass 16386`, `PA=1`).',
            '11. **Dest Leaf Processing**: `Node 114` dekapsuluje i dostarcza do `App-02` na `Eth1/20` `vlan-1102`.',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`).',
            '13. **Return Path**: Symetryczny bezpośredni iVXLAN `10.0.16.114 -> 10.0.16.113` bez żadnych przerw.',
            '14. **Expected Evidence Command**: `show endpoint ip 10.102.1.22 detail` + `show isis adjacency vrf overlay-1` bezpośrednio przez SSH na `Node 113`.',
            '15. **Troubleshooting Decision**: Awaria klastra APIC **nigdy** nie zrywa działających przepływów ACI; jeśli ruch padł równocześnie z APIC, szukaj awarii fizycznej/zasilania!'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #26 — APIC niedostępny + zimne odkrywanie nienauczonego hosta',
          detail: [
            '1. **Source EP**: `App-01` (`10.102.1.21`, `Node 111`) wysyła pierwszy pakiet do nowo uruchomionego `Web-03` (`10.101.1.13`, `Node 113` `Eth1/6`, port `Immediate` skonfigurowany przed awarią APIC).',
            '2. **Dest EP**: `Web-03` (`10.101.1.13`), jeszcze nienauczony na `Node 113` ani w COOP, gdy wszystkie APIC są offline.',
            '3. **Access Encap**: `vlan-1102` (`Node 111`) -> `vlan-101` (`Node 113`, już zaprogramowany w konkretnym MIT `Node 113`!).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16387` (`EPG-APP`).',
            '5. **Source EPG/ESG**: `EPG-APP` (`VRF-PROD`).',
            '6. **Dest Class (`dclass`)**: Nieznany na `Node 111` (`PA=0`).',
            '7. **Routing VRF/LPM**: `Node 111` trafia w `10.101.1.0/24` -> Spine Proxy IPv4 TEP `10.0.0.33`.',
            '8. **Policy Zoning Rule**: Odroczona (`PA=0`) na `Node 113`; TCAM `CON-WEB-TO-APP` już znajduje się w sprzęcie `Node 113`.',
            '9. **Forwarding Lookup**: `ALPHA-SPINE-101` COOP chybia `10.101.1.13` -> **ARP Glean uruchamia się autonomicznie na leafach `BD-WEB-101`** bez udziału APIC!',
            '10. **Fabric iVXLAN Encap**: Pierwszy pakiet `10.0.16.111 -> 10.0.0.33` (`VNID 2818049`, `PA=0`); Glean ARP rozchodzi się przez GIPo `225.1.101.1` na `Node 113` (`Web-03` odpowiada!).',
            '11. **Dest Leaf Processing**: `Node 113` uczy się `Web-03` lokalnie (`epm`), **autonomicznie publikuje do Spine COOP** i egzekwuje `16387 -> 16386` przy ponowieniu!',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) na `Node 113` `Eth1/6`.',
            '13. **Return Path**: `Web-03` odpowiada `10.0.16.113 -> 10.0.16.111`, ucząc `Node 111` wpisu `10.101.1.13 -> 10.0.16.113`!',
            '14. **Expected Evidence Command**: `show coop internal info repo ep key 2818049 10.101.1.13` na `ALPHA-SPINE-101` + `show endpoint ip 10.101.1.13 detail` na `Node 113`.',
            '15. **Troubleshooting Decision**: Podczas awarii APIC nie działają tylko **wdrożenia `On-Demand` VMM** nowych dynamicznych VLAN ani **nowe edycje polityk** — porty `Immediate` normalnie odkrywają nowe hosty!'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #27 — Multi-Pod: Leaf Pod-1 -> IPN -> Leaf Pod-2 (znany EP)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Pod 1` `Node 113`, TEP `10.0.16.113`).',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `Pod 2` `BETA-LEAF-201` `Node 211`, TEP `10.1.16.211`).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 211`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`VRF-PROD` rozciągnięty między Pod 1 i Pod 2 pod jednym klastrem APIC).',
            '6. **Dest Class (`dclass`)**: `dclass 16387` (`EPG-APP`, identyczny `pcTag` między Podami w Multi-Pod!).',
            '7. **Routing VRF/LPM**: `Node 113` routuje w `VRF-PROD` (`2818049`) bezpośrednio do Pod-2 TEP `10.1.16.211` (lub Pod-1 Spine EVPN/COOP proxy na zimno).',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` (`16386 -> 16387`, `TCP/8443`, `PA=1`) na `Node 113`.',
            '9. **Forwarding Lookup**: `Node 113` -> `ALPHA-SPINE-101` trasuje zewnętrzny `10.1.0.0/16` przez OSPF w **IPN** -> `BETA-SPINE-201` -> `Node 211`.',
            '10. **Fabric iVXLAN Encap**: **Pojedynczy tunel iVXLAN** end-to-end (`Outer Src: 10.0.16.113`, `Outer Dst: 10.1.16.211`, `VNID: 2818049`, `sclass: 16386`, `PA=1`) — spine NIE kończą iVXLAN!',
            '11. **Dest Leaf Processing**: `Node 211` dekapsuluje iVXLAN, uczy się zdalnego `Web-01 -> 10.0.16.113` i dostarcza do `App-02` (`vlan-1102`).',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) na `Node 211`.',
            '13. **Return Path**: Bezpośredni iVXLAN `10.1.16.211 -> 10.0.16.113` przez `BETA-SPINE` -> IPN -> `ALPHA-SPINE` -> `Node 113`.',
            '14. **Expected Evidence Command**: `show bgp l2vpn evpn` na `ALPHA-SPINE-101` + `show ip route 10.1.16.211 vrf overlay-1` na `Node 113`.',
            '15. **Troubleshooting Decision**: Jeśli ruch wewnątrz Pod działa, a między Podami unicast ginie — sprawdź **MTU IPN (`>=9150`)** (50B narzutu iVXLAN!), OSPF `10.1.0.0/16` i sesje MP-BGP EVPN.'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #28 — Multi-Pod między-Pod BUM Multicast przez PIM BiDir',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Pod 1` `Node 113`) wysyła L2 broadcast/multicast (`BD-WEB-101`, `arpFlood=yes`, GIPo `225.1.101.1`).',
            '2. **Dest EP**: Wszystkie punkty końcowe `BD-WEB-101` w `Pod 1` (`Node 114`) i `Pod 2` (`Node 211`).',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-101` (`Node 114` i `Node 211`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` `VNID 16056421`, rozciągnięta na Pod 1 i Pod 2).',
            '6. **Dest Class (`dclass`)**: Broadcast/multicast (zalewanie w ramach BD `16056421`).',
            '7. **Routing VRF/LPM**: Multicast underlay `overlay-1` dla GIPo `225.1.101.1` (`225.0.0.0/15`) przez **PIM BiDir RP** w IPN.',
            '8. **Policy Zoning Rule**: Zezwolenie BUM wewnątrz EPG/BD.',
            '9. **Forwarding Lookup**: `Node 113` śle na GIPo `225.1.101.1` -> drzewo FTAG Pod-1 dostarcza na `Node 114`, a Designated Spine Pod-1 przekazuje przez IPN PIM BiDir -> Pod-2 Spine -> `Node 211`.',
            '10. **Fabric iVXLAN Encap**: Multicast iVXLAN (`Outer Src: 10.0.16.113`, `Outer Dst: 225.1.101.1`, `BD VNID: 16056421`, `sclass: 16386`).',
            '11. **Dest Leaf Processing**: `Node 211` dekapsuluje GIPo `225.1.101.1`, zdejmuje iVXLAN i rozgłasza w porty `BD-WEB-101` (`vlan-101`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) na `Node 114` i `Node 211`.',
            '13. **Return Path**: Unicast ARP Reply wraca bezpośrednio iVXLANem `10.1.16.211 -> 10.0.16.113` (`Walk #27`).',
            '14. **Expected Evidence Command**: `show ip pim rp` + `show ip mroute 225.1.101.1 vrf overlay-1` na `ALPHA-SPINE-101` i routerach IPN.',
            '15. **Troubleshooting Decision**: Jeśli unicast Multi-Pod (`#27`) działa, a BUM/ARP (`#28`) zawodzi między Podami — sprawdź **PIM BiDir** w IPN (`ip pim bidir-rp`), osiągalność RP dla `225.0.0.0/15` oraz wybór Designated Spine (`show isis internal dtep`).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #29 — Multi-Site: Leaf Site-1 -> BGW -> ISN -> Leaf Site-2 (znany EP między ośrodkami)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Site 1 DC-ALPHA` `Node 113`, TEP `10.0.16.113`).',
            '2. **Dest EP**: `App-02` (`10.102.1.22`, `Site 2 DC-BETA` `Node 211`, TEP `10.1.16.211`), orkiestrowane przez `NDO-CLUSTER-01`.',
            '3. **Access Encap**: `vlan-101` (`Node 113`) -> `vlan-1102` (`Node 211`).',
            '4. **Ingress Classification (`sclass`)**: Lokalny `sclass 16386` w Site 1 (`EPG-WEB`).',
            '5. **Source EPG/ESG**: `EPG-WEB` (APIC Site 1) <-> `EPG-APP` (APIC Site 2, rozciągnięte przez NDO).',
            '6. **Dest Class (`dclass`)**: `dclass` Site 1 zmapowany na NDO **Shadow EPG-APP** (`pcTag` przez tabelę translacji MP-BGP EVPN/NDO).',
            '7. **Routing VRF/LPM**: `Node 113` routuje `10.102.1.22` w `VRF-PROD` do Spine **Multi-Site Unicast TEP (`O-UTEP`, np. `10.0.255.1`)**!',
            '8. **Policy Zoning Rule**: `CON-WEB-TO-APP` egzekwowane na `Node 113` (`PA=1`) lub na docelowym leaf w Site 2 po **translacji `pcTag` na `BETA-SPINE-201`**. (W przeciwieństwie do Multi-Pod, Site 1 i Site 2 mogą mieć różne lokalne VNID/`pcTag`!)',
            '9. **Forwarding Lookup**: `Node 113` -> `ALPHA-SPINE-101` (`BGW` kończy iVXLAN Site 1) -> ISN (`Outer Dst: Site-2 O-UTEP 10.1.255.1`) -> `BETA-SPINE-201` (`BGW` tłumaczy VNID/`sclass` na wartości Site 2!) -> `Node 211`.',
            '10. **Fabric iVXLAN Encap**: **Trójsegmentowy zszywany iVXLAN** (`10.0.16.113 -> 10.0.255.1` -> ISN -> `10.1.255.1` -> `10.1.16.211`) z **translacją VNID i `sclass` na BGW**!',
            '11. **Dest Leaf Processing**: `Node 211` dekapsuluje Site-2 iVXLAN (`Site-2 VRF-PROD VNID`) i dostarcza do `App-02` (`vlan-1102`).',
            '12. **Egress Classification**: `vlan-1102` (`EPG-APP`) na `Node 211`.',
            '13. **Return Path**: `Node 211 -> BETA-SPINE-201 (O-UTEP) -> ISN -> ALPHA-SPINE-101 (O-UTEP) -> Node 113` (dwukierunkowa translacja).',
            '14. **Expected Evidence Command**: `show bgp l2vpn evpn` + `show coop internal info repo ep` na `ALPHA-SPINE-101` (`BGW`) + status wdrożenia NDO.',
            '15. **Troubleshooting Decision**: Jeśli ruch między ośrodkami ginie na BGW, sprawdź **tabele translacji VNID/`pcTag`** (`show system internal policy-mgr trans` na BGW) i osiągalność `O-UTEP` przez ISN (`MTU >= 9150`).'
          ].join('\n')
        },
        {
          title: 'ACI Packet Walk #30 — Multi-Site rozciągnięta migracja L2 EP między ośrodkami (Site 1 -> Site 2)',
          detail: [
            '1. **Source EP**: `Web-01` (`10.101.1.11`, `Site 1` `Node 113`) komunikujący się z `Web-02` (`10.101.1.12`).',
            '2. **Dest EP**: `Web-02` zmigrowany na żywo w ramach rozciągniętej `BD-WEB-101` z `Site 1` (`Node 114`) do **`Site 2` (`Node 211`)**.',
            '3. **Access Encap**: `vlan-101` (`Site 1` `Node 113`) -> `vlan-101` (`Site 2` `Node 211`).',
            '4. **Ingress Classification (`sclass`)**: `sclass 16386` (`EPG-WEB`) na `Node 113`.',
            '5. **Source EPG/ESG**: `EPG-WEB` (`BD-WEB-101` rozciągnięta przez NDO z `L2 Stretch`).',
            '6. **Dest Class (`dclass`)**: `dclass 16386` (tłumaczony między ośrodkami na BGW).',
            '7. **Routing VRF/LPM**: Rozciągnięta ramka L2 (lub trasa hosta `/32` przy włączonym `Advertise Host Routes` w `BD-WEB-101` dla optymalizacji WAN!).',
            '8. **Policy Zoning Rule**: Zezwolenie Intra-EPG (`16386 -> 16386`).',
            '9. **Forwarding Lookup**: Po przybyciu do `Site 2` GARP z `Web-02` uczy `Node 211` -> `Site 2` COOP -> **`BETA-SPINE-201` rozgłasza EVPN Type-2 (`MAC+IP`, zwiększony numer sekwencyjny mobilności)** przez ISN do `ALPHA-SPINE-101` -> `Site 1` COOP aktualizuje `Web-02 -> 10.1.255.1` (a `Node 114` ustawia Bounce)!',
            '10. **Fabric iVXLAN Encap**: `Node 113` -> `ALPHA-SPINE-101` -> ISN (`Site-1 BGW -> Site-2 O-UTEP 10.1.255.1`, tłumaczony `BD VNID`) -> `Node 211`. (BUM GARP/ARP używa **Head-End Replication** przez ISN — PIM BiDir w ISN nie jest potrzebny!)',
            '11. **Dest Leaf Processing**: `Node 211` dostarcza do `Web-02` (`Eth1/5`, `vlan-101`).',
            '12. **Egress Classification**: `vlan-101` (`EPG-WEB`) na `Node 211`.',
            '13. **Return Path**: `Web-02` odpowiada bezpośrednio przez `Site 2` Anycast GW / BGW (`10.1.255.1 -> 10.0.255.1 -> Node 113`).',
            '14. **Expected Evidence Command**: `show bgp l2vpn evpn route-type 2` na `ALPHA-SPINE-101` & `BETA-SPINE-201` (weryfikacja wyższego sequence number i next-hop `10.1.255.1`).',
            '15. **Troubleshooting Decision**: Jeśli `Site 1` dalej kieruje na stary `Node 114` po vMotion między ośrodkami, sprawdź GARP `Web-02` na `Node 211`, wzrost seq# EVPN Type-2 na `BETA-SPINE-201` oraz ustawienia NDO `L2 Stretch` + `BUM` HER.'
          ].join('\n')
        },
        {
          title: 'Warunki wstępne, ryzyka operacyjne i deterministyczne wycofanie',
          detail: 'Warunki wstępne: zweryfikuj MTU `IPN`/`ISN` (`>=9150`), osiągalność `O-UTEP` / `DTEP`, PIM BiDir RP (tylko Multi-Pod) oraz flagi NDO `L2 Stretch` / `Host-Route Advertisement` przed migracjami między ośrodkami. Ryzyko operacyjne: rozciąganie L2 bez `Advertise Host Routes` (`/32`) wywołuje asymetryczny trombone L3Out przez ISN, a błąd PIM BiDir w Multi-Pod blokuje ARP/BUM przy działającym unicast. Wycofanie: odizoluj wadliwy link BGW Multi-Site przez BGP graceful-shutdown / tryb utrzymania w NDO lub wyłącz `L2 Stretch` w NDO.'
        }
      ],
      cliTitles: [
        'Weryfikacja autonomicznego przekazywania bez APIC i stanu Multi-Pod IPN/PIM (Simulated evidence)',
        'Sprawdzenie mobilności Multi-Site BGW EVPN Type-2 i translacji VNID/pcTag (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show isis adjacency` i `show bgp l2vpn evpn` pozostają `UP/Established` niezależnie od stanu APIC; `show ip mroute` potwierdza PIM BiDir `(*,G)` dla `225.1.101.1` w Multi-Pod, a `show bgp l2vpn evpn 10.101.1.12` na BGW wykazuje mobilność EVPN Type-2 do `Site-2 O-UTEP 10.1.255.1`.',
      comparisonTable: {
        title: 'Macierz podsumowująca: ACI Packet Walks #25–#30 (Awaria APIC, Multi-Pod i Multi-Site)',
        headers: ['Przejście', 'Domena architektoniczna', 'Underlay / Połączenie', 'Kluczowy dowód Control Plane'],
        rows: [
          ['`#25` APIC Offline (znany ruch)', 'Autonomia jednej fabryki', 'Lokalny ASIC + `overlay-1` IS-IS', 'Istniejące EPM + TCAM działają bez APIC'],
          ['`#26` APIC Offline (zimny host)', 'Autonomia jednej fabryki', 'Spine Proxy + GIPo ARP Glean', 'COOP + `epm` + Glean działają bez APIC'],
          ['`#27` Multi-Pod Unicast', '1 klaster APIC / 2 Pody', 'IPN OSPF (`MTU >= 9150`), jeden iVXLAN', 'Bezpośredni `10.0.16.113 -> 10.1.16.211`'],
          ['`#28` Multi-Pod BUM', '1 klaster APIC / 2 Pody', 'IPN **PIM BiDir** (`225.0.0.0/15`)', 'Designated Spine + IPN RP `(*,G)`'],
          ['`#29` Multi-Site znany EP', '2 APIC / NDO `4.x`', 'ISN OSPF/BGP, **BGW zszywa iVXLAN**', '`O-UTEP` + translacja VNID/`pcTag` na BGW'],
          ['`#30` Multi-Site migracja L2', '2 APIC / NDO Stretched BD', 'ISN **Head-End Replication** + EVPN Type-2', 'Wzrost seq# EVPN Type-2 między BGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Multi-Pod (DC-ALPHA <-> DC-BETA) routowany unicast przez IPN działa poprawnie, lecz ARP między Podami całkowicie zawodzi',
          causes: [
            'Routery IPN nie mają **PIM BiDir** lub poprawnego Rendezvous Point (`RP`) dla `225.0.0.0/15`, co psuje ruch BUM GIPo (`Walk #28`).',
            'Unicast Multi-Pod (`Walk #27`) omija PIM BiDir, maskując awarię multicastu aż do pierwszego zimnego ARP.'
          ],
          resolution: [
            'Sprawdź `show ip mroute 225.1.101.1 vrf overlay-1` i `show ip pim rp` na `ALPHA-SPINE-101`, `BETA-SPINE-201` oraz routerach IPN.',
            'Skonfiguruj spójny `ip pim bidir-rp` na każdym urządzeniu IPN i potwierdź `MTU >= 9150`.'
          ]
        },
        {
          symptom: 'Ruch między Site 1 a Site 2 ginie na BGW ALPHA-SPINE-101 mimo widocznych tras EVPN w BGP',
          causes: [
            'Wdrożenie schematu NDO nie powiodło się częściowo w jednej z lokalizacji, pozostawiając brakującą **translację VNID/`pcTag`** na `ALPHA-SPINE-101` (`Walk #29`).',
            'Lub `O-UTEP` (`10.0.255.1` / `10.1.255.1`) brakuje w ISN albo MTU jest przycięte poniżej `9150` bajtów.'
          ],
          resolution: [
            'Uruchom `show system internal policy-mgr trans` na `ALPHA-SPINE-101` i `BETA-SPINE-201`, by potwierdzić mapowania `pcTag`/VNID.',
            'Przetestuj `iping` z `df-bit` i `packet-size 9000` między `O-UTEP` / ISN oraz wdróż ponownie szablon NDO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli wszystkie trzy kontrolery APIC w DC-ALPHA ulegną jednoczesnej awarii, czy nowy serwer na wstępnie skonfigurowanym porcie `Immediate` nadal zostanie odkryty i nawiąże łączność?',
          a: 'B1-B2: Tak — APIC to wyłącznie płaszczyzna polityk i zarządzania, więc skonfigurowane porty nadal uczą się nowych MAC/IP przez EPM, synchronizują COOP na spine i przekazują ruch normalnie. Szczegóły Senior: W Walk #26 `Node 113` `Eth1/6` ma już skompilowane `l2BD`, `vlan` i `zoning-rule` w `policyelem` oraz ASIC. Gdy `Web-03` wystartuje, `Node 113` nauczy się go w `epm`, wyśle do `ALPHA-SPINE-101/102` przez COOP i obsłuży ARP Glean. Podczas awarii APIC nie działają jedynie nowe zmiany polityk oraz wdrożenia `On-Demand` VMM dla nowych dynamicznych VLAN. Dopytanie: Co stanie się po restarcie leafa bez APIC? Zrestartowany leaf będzie czekać na APIC w celu pobrania polityki.',
          difficulty: 'Expert'
        },
        {
          q: 'Porównaj działanie tuneli iVXLAN oraz multicastu BUM w ACI Multi-Pod względem ACI Multi-Site.',
          a: 'B1-B2: Multi-Pod używa jednego tunelu iVXLAN end-to-end między leafami różnych Podów i wymaga PIM BiDir w IPN dla BUM, natomiast Multi-Site kończy i przeenkapsulowuje iVXLAN na BGW spine oraz używa Head-End Replication przez ISN bez PIM. Szczegóły Senior: W Multi-Pod (`Walks #27-#28`) `Pod 1` i `Pod 2` dzielą jeden klaster APIC i globalną przestrzeń VNID/`pcTag`, więc `Node 113` enkapsuluje wprost na `Node 211` (`10.1.16.211`) przez IPN z OSPF + PIM BiDir (`225.0.0.0/15`). W Multi-Site (`Walks #29-#30`) każda lokalizacja jest osobną domeną awarii z własnym APIC; `BGW` tłumaczą VNID/`pcTag` między `O-UTEP` i replikują BUM przez HER. Dopytanie: Które podejście lepiej izoluje awarie? Multi-Site.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Co dzieje się podczas międzyośrodkowej migracji VM w Multi-Site (`Walk #30`), aby zapobiec nieaktualnemu przekazywaniu w Site 1?',
          a: 'B1-B2: BGW nowej lokalizacji rozgłasza trasę EVPN Type-2 MAC/IP z wyższym numerem sekwencyjnym przez ISN, informując BGW i COOP w Site 1 o przeniesieniu VM do Site 2. Szczegóły Senior: Gdy `Web-02` zmigruje na `Site 2` `Node 211` i wyśle GARP, `Node 211` aktualizuje `BETA-SPINE-201` przez COOP; `BETA-SPINE-201` podbija numer sekwencyjny BGP EVPN MAC Mobility i rozgłasza `10.101.1.12` przez `Site-2 O-UTEP` (`10.1.255.1`). `ALPHA-SPINE-101` aktualizuje COOP w Site 1 i zakłada bounce na `Node 114` w stronę `10.1.255.1`. Dopytanie: Po co włączać `Advertise Host Routes`? Aby zewnętrzny ruch L3Out wchodził od razu w ośrodku aktualnie hostującym VM bez okrężnego ruchu przez ISN.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego MTU łączy IPN lub ISN poniżej `9150` bajtów jest klasyczną przyczyną częściowej osiągalności w Multi-Pod (`Walk #27`) i Multi-Site (`Walk #29`)?',
          a: 'B1-B2: ACI dokłada 50-bajtowy nagłówek enkapsulacji iVXLAN do pakietów dzierżawcy mogących mieć 1500–9000 bajtów, więc IPN/ISN z MTU 1500 lub 9000 odrzuca duże pakiety, podczas gdy małe pingi ICMP przechodzą. Szczegóły Senior: W EuroForge `DC-ALPHA <-> DC-BETA` polecenie `ping 10.102.1.22` przechodzi pakietami 64-bajtowymi, lecz uzgadnianie TLS lub replikacja pamięci masowej z ramkami jumbo zawieszają się przy `1450+` bajtach przez IPN/ISN. Zawsze testuj `iping` między TEP z flagą `df-bit` i `packet-size 9000` (potwierdzając `>=9150` underlay MTU) przed uruchomieniem rozciągniętych obciążeń. Dopytanie: Jaki objaw imituje czarną dziurę MTU? TCP SYN/SYN-ACK przechodzi, a potem sesja staje na dużych segmentach `ClientHello`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja autonomii bez APIC, Multi-Pod PIM BiDir i translacji Multi-Site BGW',
        objectives: [
          'Potwierdzić, dlaczego zarówno znane przepływy (`#25`), jak i zimne odkrywanie (`#26`) działają przy pełnej izolacji APIC.',
          'Porównać iVXLAN end-to-end w Multi-Pod (`#27`) z translacją VNID/`pcTag` na BGW w Multi-Site (`#29`).'
        ],
        steps: [
          'Sprawdź `show isis adjacency vrf overlay-1` oraz `show coop internal info adjacency` na `Node 113` i `ALPHA-SPINE-101`.',
          'Porównaj `show ip mroute 225.1.101.1 vrf overlay-1` dla Multi-Pod BUM z `show bgp l2vpn evpn` dla Multi-Site.',
          'Zweryfikuj `show system internal policy-mgr trans` na BGW spine pod kątem mapowania `pcTag`/VNID.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. aci5d3-ep-hardware-forwarding-verification
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-hardware-forwarding-verification',
    {
      title: 'Апаратна верифікація (show endpoint detail, show coop internal info repo ep, show system internal epm endpoint, основи ELAM)',
      designBrief:
        'Опануйте звірку апаратного та програмного стану на leaf і spine EuroForge DC-ALPHA через `show endpoint detail`, дампи репозиторію COOP, звірку `epm`/`epmc`, `ftriage` і захоплення ELAM на Nexus 9000 CloudScale.',
      overview:
        'У продакшн-траблшутингу ACI графічний інтерфейс APIC показує лише узагальнене дерево MIT і не доводить, чи ASIC Nexus 9000 CloudScale реально отримав пакет, визначив очікувані `sclass`/`dclass`, влучив у `zoning-rule` чи відкинув його за конкретним drop-вектором. Старші інженери ACI зіставляють чотири рівні: (1) **ПЗ EPM на leaf (`show endpoint detail`, `show system internal epm endpoint`)**, (2) **Апаратура ASIC (`epmc`, `hal`)**, (3) **Spine COOP (`show coop internal info repo ep`)** та (4) **Апаратне трасування пакетів (`ELAM` / `ftriage`)**.',
      keyConcepts: [
        {
          term: 'Кореляція `show endpoint detail` та `show system internal epm endpoint`',
          detail: '`show endpoint vrf <tenant>:<vrf> ip <ip> detail` розкриває прапорці (`L`/`V`/`B`/`H`/`static`), `encap`, `sclass` (`pcTag`), порт або PTEP тунелю та VNID. Команда `show system internal epm endpoint` показує лічильники переміщень, стан `rogue`, таймери hit-bit та синхронізацію з `epmc`.'
        },
        {
          term: 'Репозиторій COOP на Spine (`show coop internal info repo ep`)',
          detail: 'Виконується на `ALPHA-SPINE-101` та `ALPHA-SPINE-102` із ключем `(VRF VNID, IP)` або `(BD VNID, MAC)`. Звірка обох spine миттєво виявляє розсинхронізацію COOP або застарілі PTEP.'
        },
        {
          term: 'CloudScale ASIC ELAM (`vsh_lc` -> `debug platform internal tah elam`)',
          detail: '**ELAM (Embedded Logic Analyzer Module)** захоплює один реальний пакет усередині ASIC CloudScale на `Node 113`, показуючи **зовнішні/внутрішні заголовки L2/L3**, **`sclass`/`dclass`**, **`Rule ID`** та **точний вектор дропу** (`SECURITY_GROUP_DENY`, `UC_PC_CFG_DROP`, `L3_LPM_MISS`) без впливу на продакшн-трафік.'
        },
        {
          term: '`ftriage` (APIC Fabric Packet Tracer) проти ручного ELAM на комутаторі',
          detail: 'Доступна в CLI `APIC-ALPHA-01` утиліта **`ftriage route`** / **`ftriage bridge`** автоматизує багатохопові тригери ELAM на вхідному leaf, spine та вихідному leaf для 5-кортежу потоку перед ручним зануренням у `vsh_lc`.'
        }
      ],
      architectureDetails: [
        {
          title: '4-рівневий стек звірки апаратури та Control Plane',
          detail:
            'Робочий процес збору доказів у EuroForge `DC-ALPHA`:\n```\nLayer 1 (APIC / Logical):   moquery / ftriage route -ii LEAF:113 -sip 10.101.1.11 -dip 10.102.1.22\nLayer 2 (Leaf EPM / SW):    show endpoint detail -> flags (L/B/rogue), sclass, tunnel PTEP\nLayer 3 (Spine COOP):       show coop internal info repo ep key <vnid> <ip|mac> (BOTH spines!)\nLayer 4 (Leaf CloudScale):  vsh_lc -> debug platform internal tah elam -> trigger -> report\n                            (Proves exact packet arrival, sclass/dclass, Rule ID, drop vector!)\n```'
        },
        {
          title: 'Читання критичних полів ELAM `report` на CloudScale (`FX3`/`EX`)',
          detail: 'Аналізуючи вивід `elam` у `vsh_lc` (`in-select 6` для клієнтських портів або `in-select 7` для фабричного iVXLAN), перевіряйте `SRC_CLASS` (`sclass`), `DST_CLASS` (`dclass`), `VRF_VNID`/`BD_VNID`, `ACL_RULE_ID` (звіряйте з `show zoning-rule`!) та `DROP_VECTOR` (`LU_DROP` / `SECURITY_GROUP_DENY`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед запуском ELAM у `vsh_lc` перевірте архітектуру ASIC (`tah`/`roc` на FX3/GX) і правильний `in-select` (`6` проти `7`). Операційний ризик: широкий `tcpdump` на CPU leaf або циклічний запуск `ftriage` при високому PPS навантажує CPU; апаратний ELAM захоплює один пакет без навантаження на трафік, але налагоджувальні сесії не можна лишати активними.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: ELAM є інструментом лише для читання — завжди скидайте активні тригери (`reset` / вихід із `elam`) та вимикайте тимчасові прапорці логування контрактів (`permit log` / `deny log` у `vzEntry`) одразу після збору доказів, щоб не перевантажувати буфери syslog і CoPP.'
        }
      ],
      cliTitles: [
        'Кореляція Leaf EPM, апаратного EPMC та репозиторію Spine COOP (Simulated evidence)',
        'Запуск захоплення CloudScale ELAM на FX3 Leaf та між-leaf трасування ftriage на APIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show endpoint detail` та `epmc` підтверджують ідентичний `sclass 16386` і порт `Eth1/5`; `show coop internal info repo ep` показує `10.0.16.113` на обох spine; ELAM `report detail` виводить `SRC_CLASS=16386`, `DST_CLASS=16387`, `RULE_ID` та точний результат просування чи дропу.',
      comparisonTable: {
        title: 'Інструменти верифікації просування ACI: область, перевага та застереження',
        headers: ['Інструмент / Команда', 'Рівень перевірки', 'Головна перевага', 'Операційне застереження'],
        rows: [
          ['`show endpoint ... detail`', 'Control Plane EPM на Leaf', 'Швидкий перегляд прапорців (`L`/`B`/`V`), `sclass`, PTEP', 'Може відрізнятися при розсинхронізації з `epmc`'],
          ['`show system internal epm endpoint`', 'Внутрішній стан EPM', 'Показує `rogue`, кількість переміщень, вік hit-bit', 'Внутрішній синтаксис; звіряйте з `epmc`'],
          ['`show coop internal info repo ep`', 'База COOP на Spine', 'Доводить стан PTEP на обох spine', 'Вимагає точного ключа VRF або BD VNID'],
          ['CloudScale `ELAM` (`vsh_lc`)', 'Апаратний конвеєр ASIC', 'Беззаперечний доказ прибуття, `sclass`/`dclass` і причини дропу', 'Ловить 1 пакет; узгодьте `in-select 6` проти `7`'],
          ['`ftriage` (APIC CLI)', 'Наскрізний багатохоповий ELAM', 'Автоматично трасує Leaf -> Spine -> Dest Leaf', 'Триває 10–30с; не запускайте в щільному циклі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ELAM на Node 113 не спрацьовує (`status: Armed`), попри активну передачу трафіку з Web-01 до App-02',
          causes: [
            'Обрано неправильний екземпляр ASIC (`asic 0` проти `asic 1`) або хибний `in-select` (`6` для порту доступу проти `7` для iVXLAN зі spine).',
            'Або трафік `Web-01` фактично пішов на інший порт/vPC-партнер `Node 112` через хешування port-channel.'
          ],
          resolution: [
            'Перевірте `show port-channel summary` та належність порту `Eth1/5` конкретному ASIC (`show platform internal tah info port` у `vsh_lc`).',
            'Для вхідного фабричного iVXLAN зі spine використовуйте `trigger init in-select 7 out-select 0`.'
          ]
        },
        {
          symptom: '`show endpoint` на Node 113 показує 10.101.1.11 на Eth1/5, але ELAM фіксує `UC_PC_CFG_DROP` або розбіжність `dclass`',
          causes: [
            'Програмний `epm` тримає запис, але програмування ASIC `epmc` затрималося чи не відбулося через вичерпання TCAM/таблиць.',
            'Або VLAN `101` на `Eth1/5` апаратно заблокований (`stp-blocked` / `mcp-disabled`).'
          ],
          resolution: [
            'Порівняйте `show system internal epm endpoint` із `vsh_lc -c "show system internal epmc endpoint ..."` та `show vlan extended`.',
            'Перевірте ліміти таблиць через `moquery -c eqptcapacityPolUsage` і фізичний стан `Eth1/5`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому CloudScale ELAM перевершує `ethanalyzer` або CPU `tcpdump` під час доведення `policyDrop` в ACI?',
          a: 'B1-B2: `ethanalyzer` бачить лише пакети, передані на CPU комутатора, тоді як апаратно просунуті та заблоковані в TCAM пакети лишаються виключно в ASIC і видимі тільки для ELAM. Деталі Senior: В EuroForge `DC-ALPHA` пакет, відкинутий у `zoning-rule` TCAM (`SECURITY_GROUP_DENY`) на `Node 113`, ніколи не потрапляє на CPU — `ethanalyzer` не покаже нічого! ELAM перехоплює кадр усередині конвеєра CloudScale (`in-select 6` на доступі або `7` на iVXLAN), виводячи `SRC_CLASS`, `DST_CLASS`, `ACL_RULE_ID` та `DROP_VECTOR` без навантаження на CPU. Уточнення: Коли потрібен `ethanalyzer`? Для control-plane пакетів: ARP, LLDP, LACP, BGP або COOP.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між `in-select 6` та `in-select 7` під час налаштування ELAM на leaf Nexus 9000 CloudScale?',
          a: 'B1-B2: `in-select 6` перехоплює пакети з передніх портів до серверів/L3Out, тоді як `in-select 7` перехоплює інкапсульовані в iVXLAN пакети з аплінків до spine. Деталі Senior: Діагностуючи `Walk #24` на вхідному leaf (`Node 111`), налаштовуйте `in-select 6` і `set outer ipv4`. Діагностуючи застосування `PA=0` на вихідному leaf або дроп bounce (`Walk #20`) на `Node 114`, пакет іде зі spine у iVXLAN, тому потрібен `in-select 7`. Уточнення: Що робить `ftriage`? Він автоматично виставляє потрібні `in-select` на кожному вузлі маршруту.',
          difficulty: 'Expert'
        },
        {
          q: 'Чому завжди потрібно перевіряти `show coop internal info repo ep` на *обох* `ALPHA-SPINE-101` і `ALPHA-SPINE-102`?',
          a: 'B1-B2: Бо leaf розподіляють пакети Spine Proxy через ECMP між усіма spine, тож розсинхронізація COOP на одному spine спричиняє втрату 50% холодних потоків. Деталі Senior: Якщо сесія COOP ZMQ між `Node 114` та `ALPHA-SPINE-102` обірвалась, `ALPHA-SPINE-101` знає `10.101.1.12 -> 10.0.16.114`, а `ALPHA-SPINE-102` не має цього запису — і кожен холодний потік, хешований на `ALPHA-SPINE-102`, дропається. Перевірка обох spine миттєво виявляє split-brain. Уточнення: Який ключ приймає `show coop internal info repo ep`? `VRF VNID + IP` для L3 або `BD VNID + MAC` для L2.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли `show endpoint` коректно відображає кінцеву точку на `Node 113`, що доводить перевірка `show system internal epmc endpoint` у `vsh_lc`, чого не може `show endpoint`?',
          a: 'B1-B2: `show endpoint` читає лише програмну базу control plane (`epm`), тоді як `epmc` у `vsh_lc` доводить, що запис реально запрограмовано в апаратні таблиці просування CloudScale. Деталі Senior: Під час вичерпання таблиць ASIC (`eqptcapacityPolUsage`) або збою синхронізації `epm`-до-`epmc` на `Node 113` команда `show endpoint` показує `L` і правильний `sclass`, але `vsh_lc -c "show system internal epmc endpoint ..."` виявляє відсутній чи застарілий запис в апаратному LST — через що ELAM фіксує `LU_DROP` / `UC_PC_CFG_DROP`. Уточнення: Яка команда перевіряє апаратний TCAM контрактів разом із `epmc`? `vsh_lc -c "show platform internal aclqos zoning-rules ..."`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Чотирирівнева апаратна верифікація через EPM, EPMC, COOP та ELAM',
        objectives: [
          'Звірити програмний стан EPM з апаратним `epmc` та базою Spine COOP.',
          'Сформувати коректний тригер ELAM для CloudScale FX3 (`in-select 6` проти `7`) і розшифрувати `SRC_CLASS`/`DST_CLASS`/`DROP_VECTOR`.'
        ],
        steps: [
          'Виконайте `show endpoint detail` та `show system internal epm endpoint` на `Node 113` для `10.101.1.11`.',
          'Перевірте ідентичність запису `10.0.16.113` на обох `ALPHA-SPINE-101` і `ALPHA-SPINE-102` за VRF VNID `2818049`.',
          'Складіть тригер ELAM у `vsh_lc` для `10.101.1.11 -> 10.102.1.22` (`TCP/8443`) і розберіть поля `report detail`.'
        ]
      }
    },
    {
      title: 'Weryfikacja sprzętowa (show endpoint detail, show coop internal info repo ep, show system internal epm endpoint, podstawy ELAM)',
      designBrief:
        'Opanuj korelację stanu sprzętowego i programowego na przełącznikach leaf oraz spine w EuroForge DC-ALPHA przy użyciu `show endpoint detail`, zrzutów repozytorium COOP, porównań `epm`/`epmc`, `ftriage` i przechwytywania ELAM na Nexus 9000 CloudScale.',
      overview:
        'W produkcyjnej diagnostyce ACI graficzny interfejs APIC pokazuje jedynie zagregowany widok MIT i nigdy nie dowodzi, czy ASIC Nexus 9000 CloudScale rzeczywiście odebrał pakiet, wyznaczył oczekiwane `sclass`/`dclass`, trafił w regułę `zoning-rule` lub odrzucił go z konkretnym wektorem drop. Doświadczeni inżynierowie korelują cztery warstwy: (1) **Oprogramowanie EPM na leaf (`show endpoint detail`, `show system internal epm endpoint`)**, (2) **Sprzęt ASIC (`epmc`, `hal`)**, (3) **Spine COOP (`show coop internal info repo ep`)** oraz (4) **Śledzenie pakietów w ASIC (`ELAM` / `ftriage`)**.',
      keyConcepts: [
        {
          term: 'Korelacja `show endpoint detail` oraz `show system internal epm endpoint`',
          detail: '`show endpoint vrf <tenant>:<vrf> ip <ip> detail` ujawnia flagi (`L`/`V`/`B`/`H`/`static`), `encap`, `sclass` (`pcTag`), port lub PTEP tunelu oraz VNID. Polecenie `show system internal epm endpoint` pokazuje liczniki migracji, stan `rogue`, czasy hit-bit i synchronizację z `epmc`.'
        },
        {
          term: 'Repozytorium COOP na Spine (`show coop internal info repo ep`)',
          detail: 'Uruchamiane na `ALPHA-SPINE-101` i `ALPHA-SPINE-102` z kluczem `(VRF VNID, IP)` lub `(BD VNID, MAC)`. Porównanie obu spine natychmiast wykrywa rozjazd bazy COOP lub nieaktualne wskaźniki PTEP.'
        },
        {
          term: 'CloudScale ASIC ELAM (`vsh_lc` -> `debug platform internal tah elam`)',
          detail: '**ELAM (Embedded Logic Analyzer Module)** przechwytuje pojedynczy pakiet na żywo w układzie ASIC CloudScale na `Node 113`, prezentując **zewnętrzne/wewnętrzne nagłówki L2/L3**, **`sclass`/`dclass`**, **`Rule ID`** oraz **dokładny powód odrzucenia** (`SECURITY_GROUP_DENY`, `UC_PC_CFG_DROP`, `L3_LPM_MISS`) bez wpływu na ruch produkcyjny.'
        },
        {
          term: '`ftriage` (APIC Fabric Packet Tracer) vs ręczny ELAM na przełączniku',
          detail: 'Dostępne w CLI `APIC-ALPHA-01` narzędzie **`ftriage route`** / **`ftriage bridge`** automatyzuje wieloskokowe wyzwalacze ELAM na wejściowym leaf, spine oraz wyjściowym leaf dla 5-krotki przepływu przed ręczną analizą w `vsh_lc`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Czterowarstwowy stos weryfikacji sprzętu i płaszczyzny sterowania',
          detail:
            'Procedura zbierania dowodów w EuroForge `DC-ALPHA`:\n```\nLayer 1 (APIC / Logical):   moquery / ftriage route -ii LEAF:113 -sip 10.101.1.11 -dip 10.102.1.22\nLayer 2 (Leaf EPM / SW):    show endpoint detail -> flags (L/B/rogue), sclass, tunnel PTEP\nLayer 3 (Spine COOP):       show coop internal info repo ep key <vnid> <ip|mac> (BOTH spines!)\nLayer 4 (Leaf CloudScale):  vsh_lc -> debug platform internal tah elam -> trigger -> report\n                            (Proves exact packet arrival, sclass/dclass, Rule ID, drop vector!)\n```'
        },
        {
          title: 'Odczyt krytycznych pól raportu ELAM na CloudScale (`FX3`/`EX`)',
          detail: 'Analizując wynik `elam` w `vsh_lc` (`in-select 6` dla portów dostępowych lub `in-select 7` dla fabrycznego iVXLAN), sprawdzaj `SRC_CLASS` (`sclass`), `DST_CLASS` (`dclass`), `VRF_VNID`/`BD_VNID`, `ACL_RULE_ID` (zestaw z `show zoning-rule`!) oraz `DROP_VECTOR` (`LU_DROP` / `SECURITY_GROUP_DENY`).'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed uruchomieniem ELAM w `vsh_lc` sprawdź typ układu ASIC (`tah`/`roc` na FX3/GX) i właściwy `in-select` (`6` vs `7`). Ryzyko operacyjne: szerokie `tcpdump` na CPU leafa lub zapętlony `ftriage` przy dużym PPS obciąża CPU; sprzętowy ELAM przechwytuje jeden pakiet bez wpływu na przepustowość, lecz nie wolno pozostawiać aktywnych sesji diagnostycznych.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): ELAM to narzędzie wyłącznie do odczytu — zawsze resetuj aktywne wyzwalacze (`reset` / wyjście z trybu `elam`) i wyłączaj tymczasowe logowanie reguł kontraktu (`permit log` / `deny log` w `vzEntry`) od razu po zebraniu dowodów, by nie wysycić buforów syslog i CoPP.'
        }
      ],
      cliTitles: [
        'Korelacja Leaf EPM, sprzętowego EPMC i repozytorium Spine COOP (Simulated evidence)',
        'Uruchomienie przechwytywania CloudScale ELAM na FX3 Leaf oraz śledzenia ftriage z APIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show endpoint detail` i `epmc` potwierdzają identyczny `sclass 16386` oraz port `Eth1/5`; `show coop internal info repo ep` wskazuje `10.0.16.113` na obu spine; `report detail` ELAM zwraca `SRC_CLASS=16386`, `DST_CLASS=16387`, `RULE_ID` i dokładną decyzję przekazania lub odrzucenia.',
      comparisonTable: {
        title: 'Narzędzia weryfikacji przekazywania ACI: zakres, zalety i ograniczenia',
        headers: ['Narzędzie / Polecenie', 'Warstwa inspekcji', 'Główna zaleta', 'Uwaga operacyjna'],
        rows: [
          ['`show endpoint ... detail`', 'Control Plane EPM na Leaf', 'Szybki podgląd flag (`L`/`B`/`V`), `sclass`, PTEP', 'Może odbiegać od stanu sprzętu przy desync z `epmc`'],
          ['`show system internal epm endpoint`', 'Wewnętrzny stan EPM', 'Pokazuje flagę `rogue`, liczbę migracji, wiek hit-bit', 'Wewnętrzna składnia; zestawiaj z `epmc`'],
          ['`show coop internal info repo ep`', 'Baza COOP na Spine', 'Dowodzi spójności PTEP na obu spine', 'Wymaga dokładnego klucza VRF lub BD VNID'],
          ['CloudScale `ELAM` (`vsh_lc`)', 'Sprzętowy potok ASIC', 'Niepodważalny dowód dotarcia, `sclass`/`dclass` i przyczyny dropu', 'Chwyta 1 pakiet; dobierz `in-select 6` vs `7`'],
          ['`ftriage` (APIC CLI)', 'Wieloskokowy ELAM end-to-end', 'Automatycznie śledzi Leaf -> Spine -> Dest Leaf', 'Trwa 10–30s; nie wywołuj w ciasnej pętli']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ELAM na Node 113 nie wyzwala się (`status: Armed`), mimo że Web-01 aktywnie wysyła ruch do App-02',
          causes: [
            'Wybrano niewłaściwą instancję ASIC (`asic 0` vs `asic 1`) lub błędny `in-select` (`6` dla portu serwerowego vs `7` dla iVXLAN ze spine).',
            'Lub ruch `Web-01` fizycznie trafił na partnera vPC `Node 112` przez hashowanie port-channel.'
          ],
          resolution: [
            'Sprawdź `show port-channel summary` i przypisanie `Eth1/5` do układu ASIC (`show platform internal tah info port` w `vsh_lc`).',
            'Dla pakietów iVXLAN przychodzących ze spine użyj `trigger init in-select 7 out-select 0`.'
          ]
        },
        {
          symptom: '`show endpoint` na Node 113 pokazuje 10.101.1.11 na Eth1/5, lecz ELAM wykazuje `UC_PC_CFG_DROP` lub niezgodność `dclass`',
          causes: [
            'Programowy `epm` posiada wpis, ale programowanie ASIC `epmc` nie powiodło się lub rozsynchronizowało z powodu limitów TCAM/tablic.',
            'Lub VLAN `101` na `Eth1/5` jest zablokowany sprzętowo (`stp-blocked` / `mcp-disabled`).'
          ],
          resolution: [
            'Porównaj `show system internal epm endpoint` z `vsh_lc -c "show system internal epmc endpoint ..."` i `show vlan extended`.',
            'Zweryfikuj zajętość tablic przez `moquery -c eqptcapacityPolUsage` oraz stan fizyczny `Eth1/5`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego CloudScale ELAM przewyższa `ethanalyzer` lub `tcpdump` na CPU podczas dowodzenia `policyDrop` w ACI?',
          a: 'B1-B2: `ethanalyzer` widzi wyłącznie pakiety kierowane do CPU przełącznika, natomiast ruch przekazywany sprzętowo i odrzucany w TCAM pozostaje wyłącznie w ASIC i jest widoczny tylko dla ELAM. Szczegóły Senior: W EuroForge `DC-ALPHA` pakiet odrzucony przez `zoning-rule` TCAM (`SECURITY_GROUP_DENY`) na `Node 113` nigdy nie trafia do CPU — `ethanalyzer` nie zarejestruje nic! ELAM przechwytuje pakiet w potoku ASIC CloudScale (`in-select 6` na porcie dostępowym lub `7` na iVXLAN), wypisując `SRC_CLASS`, `DST_CLASS`, `ACL_RULE_ID` oraz `DROP_VECTOR` bez obciążania CPU. Dopytanie: Kiedy używać `ethanalyzer`? Do ruchu control-plane: ARP, LLDP, LACP, BGP lub COOP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `in-select 6` a `in-select 7` przy konfiguracji ELAM na przełączniku leaf Nexus 9000 CloudScale?',
          a: 'B1-B2: `in-select 6` przechwytuje pakiety z przednich portów serwerowych/L3Out, natomiast `in-select 7` przechwytuje pakiety iVXLAN przychodzące z uplinków spine. Szczegóły Senior: Badając `Walk #24` na wejściowym leaf (`Node 111`), konfigurujesz `in-select 6` i `set outer ipv4`. Badając egzekwowanie `PA=0` na docelowym leaf lub odrzucenia bounce (`Walk #20`) na `Node 114`, pakiet dociera ze spine w iVXLAN, więc musisz użyć `in-select 7`. Dopytanie: Co robi `ftriage`? Automatycznie ustawia właściwe `in-select` na każdym węźle ścieżki.',
          difficulty: 'Expert'
        },
        {
          q: 'Dlaczego zawsze należy sprawdzać `show coop internal info repo ep` na *obu* `ALPHA-SPINE-101` i `ALPHA-SPINE-102`?',
          a: 'B1-B2: Ponieważ przełączniki leaf rozkładają ruch Spine Proxy przez ECMP na wszystkie spine, więc desynchronizacja COOP na jednym spine powoduje utratę 50% zimnych przepływów. Szczegóły Senior: Jeśli sesja COOP ZMQ między `Node 114` a `ALPHA-SPINE-102` uległa zerwaniu, `ALPHA-SPINE-101` zna `10.101.1.12 -> 10.0.16.114`, a `ALPHA-SPINE-102` nie ma wpisu — i każdy zimny przepływ zhashowany na `ALPHA-SPINE-102` ginie. Kontrola obu spine natychmiast wykrywa split-brain. Dopytanie: Jaki klucz przyjmuje `show coop internal info repo ep`? `VRF VNID + IP` dla L3 lub `BD VNID + MAC` dla L2.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy `show endpoint` poprawnie wyświetla punkt końcowy na `Node 113`, czego dowodzi sprawdzenie `show system internal epmc endpoint` w `vsh_lc`, czego nie wykaże `show endpoint`?',
          a: 'B1-B2: `show endpoint` odczytuje wyłącznie programową bazę płaszczyzny sterowania (`epm`), natomiast `epmc` wewnątrz `vsh_lc` potwierdza, że wpis został faktycznie zaprogramowany w sprzętowych tablicach przekazywania CloudScale. Szczegóły Senior: Przy wyczerpaniu tablic ASIC (`eqptcapacityPolUsage`) lub błędzie synchronizacji `epm`-do-`epmc` na `Node 113` polecenie `show endpoint` pokazuje `L` i właściwy `sclass`, lecz `vsh_lc -c "show system internal epmc endpoint ..."` ujawnia brak lub nieaktualny wpis w sprzętowym LST — co w ELAM daje `LU_DROP` / `UC_PC_CFG_DROP`. Dopytanie: Jakie polecenie weryfikuje sprzętowe TCAM kontraktów obok `epmc`? `vsh_lc -c "show platform internal aclqos zoning-rules ..."`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Czterowarstwowa weryfikacja sprzętowa przez EPM, EPMC, COOP i ELAM',
        objectives: [
          'Skorelować stan programowy EPM ze sprzętowym `epmc` oraz bazą Spine COOP.',
          'Zbudować poprawny wyzwalacz ELAM dla CloudScale FX3 (`in-select 6` vs `7`) i odczytać `SRC_CLASS`/`DST_CLASS`/`DROP_VECTOR`.'
        ],
        steps: [
          'Wykonaj `show endpoint detail` oraz `show system internal epm endpoint` na `Node 113` dla `10.101.1.11`.',
          'Potwierdź spójność wpisu `10.0.16.113` na obu `ALPHA-SPINE-101` i `ALPHA-SPINE-102` używając VRF VNID `2818049`.',
          'Skonfiguruj wyzwalacz ELAM w `vsh_lc` dla `10.101.1.11 -> 10.102.1.22` (`TCP/8443`) i przeanalizuj pola `report detail`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. aci5d3-ep-partial-reachability-playbook
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ep-partial-reachability-playbook',
    {
      title: 'Структурований плейбук траблшутингу часткової досяжності, асиметричного флапінгу та збору доказів щодо застарілих EP',
      designBrief:
        'Застосуйте детермінований 6-етапний плейбук траблшутингу для часткової досяжності EuroForge, 50% чорних дір ECMP, асиметричного флапінгу та збереження доказів застарілих кінцевих точок із безпечним точковим відновленням.',
      overview:
        'Реальні продакшн-інциденти ACI рідко виглядають як повна відмова фабрики; зазвичай чергові інженери EuroForge стикаються з **частковою досяжністю** («працює з `Node 113`, падає з `Node 111`», «зникає після vMotion» або «дропає 50% холодних підключень»). Сліпе вгадування й масове очищення таблиць знищують криміналістичні докази та погіршують аварію. Цей плейбук фіксує **детерміновану 6-фазову методику** — Ізоляція масштабу -> Локальний EPM та доступ -> Симетрія Spine COOP і Underlay -> Двостороння маршрутизація VRF -> `sclass`/`dclass` TCAM -> Апаратний ELAM і точкове безпечне виправлення.',
      keyConcepts: [
        {
          term: 'Фази 1–2: Сигнатура інциденту та збір доказів EPM на обох Leaf',
          detail: 'Спершу класифікуйте патерн: **на одному leaf працює / між leaf падає** вказує на COOP, `overlay-1` IS-IS, `MTU` або `PA=0` на виході; **один вхідний leaf падає при робочому іншому** — на застарілий віддалений PTEP (`Walk #20`) чи `On-Demand`; **кожне друге зʼєднання падає** — на split-brain одного spine.'
        },
        {
          term: 'Фаза 3: Перевірка симетрії Spine COOP і Underlay ECMP',
          detail: 'Зберіть `show coop internal info repo ep` на **кожному spine** (`Node 101` і `Node 102`), перевірте `acidiag fnvread` (`active`) та наскрізну звʼязність `overlay-1` IS-IS з `MTU 9150` між source TEP, Spine Proxy TEP і destination TEP.'
        },
        {
          term: 'Фази 4–5: Двосторонній аудит LPM та `sclass`/`dclass` TCAM',
          detail: 'Перевірте L3-маршрути в **обох** напрямках (`VRF-PROD` / `VRF-SHARED` / BGP `advertised-routes` на `L3OUT-WAN-BGP`), а потім порівняйте `show zoning-rule scope <vrf-vnid>` на **обох** leaf (вхідному і вихідному), памʼятаючи про `PA=0`!'
        },
        {
          term: 'Фаза 6: Збереження доказів та точкова безризикова ремедіація',
          detail: 'Ніколи не очищайте всі EP глобально до збору `show endpoint detail`, `epm event-history`, `coop repo` та `ELAM`. Виправляйте точково: усуньте дублікат IP до зняття `rogue`, очистьте лише один застарілий `/32` IP і зробіть знімок APIC перед правками `fvBD`/`vzBrCP`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Детерміноване 6-фазове дерево рішень для часткової досяжності',
          detail:
            'Виробничий ранбук траблшутингу ACI в EuroForge:\n```\n[Symptom: Partial Reachability / Intermittent Drops]\n  |-> P1. Isolate Blast Radius: Same-Leaf vs Cross-Leaf? One VRF vs Inter-VRF? Single Port vs vPC?\n  |-> P2. EPM & Access Evidence (Src & Dst Leaves): Flags (L/V/B/rogue), move history, port/VLAN up?\n  |-> P3. Spine COOP & Underlay (ALL Spines): COOP PTEP match? IS-IS overlay-1 & MTU 9150 clean?\n  |-> P4. Bidirectional Routing: Forward & Return LPM present? BD public/shared? BGP adv-routes?\n  |-> P5. Contract & sclass/dclass (BOTH Leaves): PA=1 ingress vs PA=0 egress zoning-rule match?\n  |-> P6. ASIC ELAM / ftriage -> Surgical Fix (Clear single IP / Fix dup IP / Restore contract)\n```'
        },
        {
          title: 'Швидке зіставлення симптомів із першопричинами',
          detail: 'Розпізнавання часових патернів заощаджує 30+ хвилин на інциденті: (a) **Працює 10.5 хв після vMotion, потім помирає** = `bounceAgeIntvl` (`630с`) сплив раніше `remoteEpAgeIntvl` (`Walk #20`); (b) **Зникає на 15 хв одразу після vMotion і само відновлюється** = тиха міграція без GARP (`Walk #18`); (c) **Блокується рівно на 30 хв після флапінгу** = карантин `rogueEpContPol` (`Walk #21`); (d) **Працює з `Node 113`, падає з `Node 111` до того самого отримувача** = застарілий віддалений кеш або відсутня політика `On-Demand` на `Node 111`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди збирайте read-only докази (`epm`, `coop`, `zoning-rule`, `ELAM`) на **всіх** причетних leaf і spine *до* очищення EP або зміни обʼєктів BD/контрактів. Операційний ризик: глобальне `clear system internal epm endpoint all` на живому leaf скидає тисячі активних хостів, провокуючи шторм ARP Glean у CoPP; перемикання `VRF-PROD` у `unenforced` порушує політику безпеки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зробіть резервний знімок APIC (`configExportP`) перед зміною `fvBD` (`arpFlood`, `unkMacUcastAct`, `ipLearning`), `fvEpRetPol` або контрактів `vzBrCP`. Вносьте правки по одній, перевіряйте через `ftriage` / `show endpoint detail` / `show zoning-rule` і повертайте конкретний MO у разі погіршення.'
        }
      ],
      cliTitles: [
        'Виконання 6-фазового пакету збору доказів на Leaf і Spine (Simulated evidence)',
        'Перевірка двосторонньої маршрутизації, zoning-rule та точкове відновлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): виконання 6-фазового пакету точно локалізує причину — чи це локальний EPM (`rogue`/застарілий `L`), збій кешу PTEP, розсинхронізація одного spine у COOP, відсутній зворотний маршрут LPM чи TCAM `zoning-rule` — дозволяючи точкове виправлення без масових очищень.',
      comparisonTable: {
        title: 'Матриця плейбука: симптом часткової досяжності -> першопричина',
        headers: ['Спостережуваний патерн збою', 'Найімовірніша першопричина в ACI', 'Вирішальна команда доказу', 'Точкове виправлення'],
        rows: [
          ['Працює з Leaf A, падає з Leaf B', 'Застарілий віддалений PTEP або відсутня `On-Demand` політика на Leaf B', '`show endpoint ip <dst> detail` на Leaf B проти COOP', 'Очистити один віддалений IP на Leaf B або задати `Immediate`'],
          ['50% періодичних втрат на холодних потоках', 'Розсинхронізація COOP одного spine або 1 битий лінк vPC/IPN', '`show coop internal info repo ep` на Spine 101 проти 102', 'Відновити `overlay-1` / COOP на проблемному spine'],
          ['Працює 10 хв після vMotion, далі падає', '`bounceAgeIntvl` (`630с`) < `remoteEpAgeIntvl` (`Walk #20`)', 'PTEP віддаленого EP вказує на старий leaf (`B` зник)', 'Зробити `remoteEpAgeIntvl` < `bounceAgeIntvl` + очистити кеш'],
          ['Зникає на 15 хв після vMotion і само оживає', 'Тиха міграція ВМ без GARP (`Walk #18`)', 'Старий leaf тримає `L`; на новому порожньо', 'Увімкнути VMware `Notify Switches` + очистити старий `L`'],
          ['TCP рветься посеред сесії; видно 2 MAC', 'Активний дублікат IP (`Walk #22`) чи `rogue` (`#21`)', '`epm event-history` показує 2 MAC / прапорець `rogue`', 'Виправити дублікат IP на ОС, потім зняти карантин `rogue`'],
          ['Отримувач бачить SYN; клієнт без відповіді', 'Відсутній зворотний маршрут (`shared`/`public`/BGP) (`Walk #23`)', '`show ip route` на dest leaf + `advertised-routes` BL', 'Увімкнути `shared`/`public` + звʼязок BD-to-L3Out']
        ]
      },
      troubleshooting: [
        {
          symptom: 'App-01 (Node 111) досягає DB-01 (Node 112), тоді як App-02 (Node 114) у тому ж EPG-APP не може підключитися до DB-01',
          causes: [
            '`Node 114` утримує застарілий віддалений PTEP для `10.103.1.41`, або політика `EPG-APP`/`CON-APP-TO-DB` не розгорнулась на `Node 114` (`On-Demand` / TCAM).',
            'Або аплінк / `overlay-1` IS-IS на `Node 114` у напрямку `10.0.16.112` має оптичні помилки CRC.'
          ],
          resolution: [
            'Виконайте `show endpoint ip 10.103.1.41 detail` та `show zoning-rule scope 2818049 | grep 16388` на **обох** `Node 111` і `Node 114`.',
            'Перевірте лічильники CRC на інтерфейсах та запустіть `ftriage route -ii LEAF:114 -sip 10.102.1.22 -dip 10.103.1.41 -proto 6 -dport 5432`.'
          ]
        },
        {
          symptom: 'Інженер виконує `clear system internal epm endpoint all` під час інциденту й спричиняє ширший 30-секундний збій у VRF-PROD',
          causes: [
            'Одночасне скидання всіх локальних і віддалених EP змушує тисячі хостів перевчатися через обмежені CoPP ARP Glean та створює шторм COOP.',
            'CoPP `glean` відкидає надлишкові запити виявлення, поки потоки відновлюються.'
          ],
          resolution: [
            'Ніколи не використовуйте глобальне `all` у продакшні; завжди обмежуйте очищення `key vrf <tenant>:<vrf> ip <specific-ip>` (або `mac <specific-mac>`).',
            'Контролюйте `show policy-map interface control-plane` (`glean`) і зачекайте 30–60с, поки активні хости поновлять EPM і COOP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Користувачі на `ALPHA-LEAF-101` стабільно доходять до `DB-01` (`10.103.1.41`), тоді як на `ALPHA-LEAF-104` у тому ж `EPG-APP` зʼєднання падають по таймауту. Опишіть перші 4 перевірки.',
          a: 'B1-B2: Порівняйте `Node 111` та `Node 114`: перевірте (1) віддалений PTEP для `10.103.1.41`, (2) програмування TCAM `zoning-rule` на `Node 114`, (3) стан `overlay-1` IS-IS і лінків на `Node 114`, та (4) запустіть `ftriage`/ELAM з `Node 114`. Деталі Senior: Спершу `show endpoint ip 10.103.1.41 detail` на `Node 114` виявить застарілий PTEP після міграції `DB-01`. Далі `show zoning-rule scope 2818049` на `Node 114` покаже, чи дійшов `16387 -> 16388` (`TCP/5432`) на `Node 114`. Потім перевірте `show isis adjacency vrf overlay-1` та помилки аплінків на `Node 114`. Насамкінець запустіть `ftriage route`/ELAM для локалізації точного дропу. Уточнення: Чому не очищати всі EP на `Node 114` одразу? Глобальне очищення викликає шторм CoPP glean і нищить докази.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Як за 60 секунд визначити, чи спричинений асиметричний флапінг дублікатом IP (`Walk #22`), карантином rogue (`Walk #21`) або зовнішньою L2-петлею?',
          a: 'B1-B2: Перегляньте `show system internal epm event-history endpoint` і прапорці `rogue`: два різні MAC на одному IP доводять дублікат IP, прапорець `rogue` — карантин, а один MAC між двома фронтальними портами — L2-петлю. Деталі Senior: На `Node 111`/`114` `epm event-history` друкує точні мітки часу, MAC, IP і переходи портів/TEP. Коливання `10.102.1.50` між `00:50:56:81:02:50` і `00:50:56:81:02:51` одразу викриває два конфліктні сервери; `rogue` в `show system internal epm endpoint` означає спрацювання `rogueEpContPol`; стрибки одного MAC між `Eth1/5` і `Eth1/6` вказують на зовнішню петлю. Уточнення: Що треба виправити до зняття `rogue`? Першопричину, інакше карантин спрацює знову.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому збереження доказів перед очищенням застарілого EP є обовʼязковим у реагуванні рівня Senior?',
          a: 'B1-B2: Очищення EP стирає застарілий PTEP, історію переміщень або розбіжність MAC-до-IP, без яких неможливо довести, чи причиною була відсутність GARP, дублікат IP чи розсинхронізація COOP. Деталі Senior: Щойно виконано `clear system internal epm endpoint`, `Node 111` видаляє доказ — тому якщо тиха міграція (`Walk #18`) або липкий IP (`Walk #19`) повторюватиметься щотижня, без збережених `show endpoint detail`, `epm event-history` та `coop repo` ви не доведете необхідність увімкнення `Notify Switches` чи `ipAgingPol`. Уточнення: Як обмежувати очищення на проді? Лише конкретним ключем `vrf` + `ip` або `mac`, ніколи `all`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Під час діагностики періодичної втрати пакетів на парі vPC (`Node 111/112`) чому обовʼязково перевіряти `show endpoint` і лічильники інтерфейсів на *обох* vPC-партнерах?',
          a: 'B1-B2: Бо трафік асиметрично хешується по каналах vPC та spine, тож один партнер (`Node 111`) може мати пошкоджений порт, помилки CRC або розсинхронізований `epm`/`zoning-rule`, тоді як `Node 112` працює чисто. Деталі Senior: В EuroForge `DC-ALPHA` сервер `App-01` (`Po10`) підключений по dual-homed vPC до `Node 111` і `Node 112`; якщо на `Node 111` бракує привʼязки `vlan-1102`, є розбіжність LACP або відсутня синхронізація CFS/ZMQ (немає прапорця `V`), 50% потоків через `Node 111` мовчки падають при справному `Node 112`. Уточнення: Як перевірити синхронізацію EP між vPC-партнерами? Переконайтеся, що і `Node 111`, і `Node 112` показують прапорці `L` + `V`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Застосування 6-фазового плейбука на сценаріях часткової досяжності',
        objectives: [
          'Відпрацювати ізоляцію асиметричної досяжності (`Node 111` працює, `Node 114` падає) без навмання.',
          'Зібрати повний пакет доказів EPM + COOP + маршрутизації + TCAM перед точковим виправленням.'
        ],
        steps: [
          'Порівняйте `show endpoint detail` та `show zoning-rule scope 2818049` на `Node 111` і `Node 114`.',
          'Перевірте `show coop internal info repo ep` на обох `ALPHA-SPINE-101` та `ALPHA-SPINE-102` на узгодженість.',
          'Визначте відповідність сценарію (`Walk #18`, `#20`, `#21`, `#22`, `#23` або `#24`) та сформулюйте точковий фікс і відкат.'
        ]
      }
    },
    {
      title: 'Ustrukturyzowany podręcznik diagnozowania częściowej osiągalności, asymetrycznego flappingu i zbierania dowodów starych EP',
      designBrief:
        'Wdróż deterministyczny 6-fazowy podręcznik diagnozowania częściowej osiągalności w EuroForge, 50% czarnych dziur ECMP, asymetrycznego flappingu oraz zabezpieczania dowodów zaległych punktów końcowych z bezpieczną naprawą.',
      overview:
        'Prawdziwe incydenty produkcyjne ACI rzadko objawiają się całkowitym paraliżem fabryki; zazwyczaj dyżurni inżynierowie EuroForge walczą z **częściową osiągalnością** („działa z `Node 113`, nie działa z `Node 111`”, „ginie po vMotion” lub „zrywa 50% zimnych połączeń”). Zgadywanie i globalne czyszczenie tablic niszczy dowody i pogłębia awarię. Ten podręcznik kodyfikuje **deterministyczną procedurę 6 faz** — Izolacja zakresu -> Lokalny EPM i dostęp -> Symetria Spine COOP i Underlay -> Dwukierunkowy routing VRF -> `sclass`/`dclass` TCAM -> Sprzętowy ELAM i precyzyjna naprawa.',
      keyConcepts: [
        {
          term: 'Fazy 1–2: Sygnatura awarii i zabezpieczenie dowodów EPM na obu Leaf',
          detail: 'Najpierw sklasyfikuj wzorzec: **ten sam leaf działa / między leaf ginie** wskazuje na COOP, `overlay-1` IS-IS, `MTU` lub `PA=0` na wyjściu; **jeden wejściowy leaf zawodzi przy działającym drugim** — na stary zdalny PTEP (`Walk #20`) lub `On-Demand`; **co drugie połączenie ginie** — na split-brain jednego spine.'
        },
        {
          term: 'Faza 3: Weryfikacja symetrii Spine COOP i Underlay ECMP',
          detail: 'Zbierz `show coop internal info repo ep` na **każdym spine** (`Node 101` i `Node 102`), sprawdź `acidiag fnvread` (`active`) oraz osiągalność `overlay-1` IS-IS z `MTU 9150` między źródłowym TEP, Spine Proxy TEP i docelowym TEP.'
        },
        {
          term: 'Fazy 4–5: Dwukierunkowy audyt LPM oraz `sclass`/`dclass` TCAM',
          detail: 'Zweryfikuj trasy L3 w **obu** kierunkach (`VRF-PROD` / `VRF-SHARED` / BGP `advertised-routes` na `L3OUT-WAN-BGP`), a następnie porównaj `show zoning-rule scope <vrf-vnid>` na **obu** przełącznikach leaf (wejściowym i wyjściowym), pamiętając o `PA=0`!'
        },
        {
          term: 'Faza 6: Ochrona dowodów i bezpieczna, punktowa naprawa',
          detail: 'Nigdy nie czyść globalnie wszystkich EP przed zebraniem `show endpoint detail`, `epm event-history`, `coop repo` i `ELAM`. Naprawiaj chirurgicznie: usuń duplikat IP przed zdjęciem `rogue`, wyczyść wyłącznie jeden zaległy `/32` IP i wykonaj migawkę APIC przed zmianą `fvBD`/`vzBrCP`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Deterministyczne 6-fazowe drzewo decyzyjne dla częściowej osiągalności',
          detail:
            'Produkcyjny runbook diagnostyki ACI w EuroForge:\n```\n[Symptom: Partial Reachability / Intermittent Drops]\n  |-> P1. Isolate Blast Radius: Same-Leaf vs Cross-Leaf? One VRF vs Inter-VRF? Single Port vs vPC?\n  |-> P2. EPM & Access Evidence (Src & Dst Leaves): Flags (L/V/B/rogue), move history, port/VLAN up?\n  |-> P3. Spine COOP & Underlay (ALL Spines): COOP PTEP match? IS-IS overlay-1 & MTU 9150 clean?\n  |-> P4. Bidirectional Routing: Forward & Return LPM present? BD public/shared? BGP adv-routes?\n  |-> P5. Contract & sclass/dclass (BOTH Leaves): PA=1 ingress vs PA=0 egress zoning-rule match?\n  |-> P6. ASIC ELAM / ftriage -> Surgical Fix (Clear single IP / Fix dup IP / Restore contract)\n```'
        },
        {
          title: 'Szybkie mapowanie objawów czasowych na przyczynę źródłową',
          detail: 'Rozpoznanie wzorca oszczędza 30+ minut na mostku Sev-1: (a) **Działa 10.5 min po vMotion, potem ginie** = `bounceAgeIntvl` (`630s`) wygasł przed `remoteEpAgeIntvl` (`Walk #20`); (b) **Ginie na 15 min od razu po vMotion i samo wraca** = cicha migracja bez GARP (`Walk #18`); (c) **Zablokowane równo na 30 min po flappingu** = kwarantanna `rogueEpContPol` (`Walk #21`); (d) **Działa z `Node 113`, ginie z `Node 111` do tego samego celu** = stary bufor zdalny lub brak polityki `On-Demand` na `Node 111`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze zbierz dowody read-only (`epm`, `coop`, `zoning-rule`, `ELAM`) na **wszystkich** zaangażowanych przełącznikach leaf i spine *przed* czyszczeniem EP lub edycją BD/kontraktów. Ryzyko operacyjne: globalne `clear system internal epm endpoint all` na produkcyjnym leaf czyści tysiące aktywnych hostów naraz, wywołując burzę ARP Glean w CoPP; przełączenie `VRF-PROD` na `unenforced` łamie zgodność bezpieczeństwa.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail: 'Wycofanie (rollback): wykonaj kopię zapasową APIC (`configExportP`) przed zmianą `fvBD` (`arpFlood`, `unkMacUcastAct`, `ipLearning`), `fvEpRetPol` lub kontraktów `vzBrCP`. Wprowadzaj poprawki pojedynczo, weryfikuj przez `ftriage` / `show endpoint detail` / `show zoning-rule` i wycofuj pojedynczy MO w razie pogorszenia.'
        }
      ],
      cliTitles: [
        'Wykonanie 6-fazowego pakietu zbierania dowodów na Leaf i Spine (Simulated evidence)',
        'Weryfikacja dwukierunkowego routingu, zoning-rule oraz chirurgiczne odzyskanie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wykonanie pakietu 6 faz precyzyjnie izoluje przyczynę — czy leży w lokalnym EPM (`rogue`/zaległy `L`), rozjeździe bufora PTEP, desynchronizacji jednego spine w COOP, braku trasy zwrotnej LPM czy TCAM `zoning-rule` — pozwalając na punktową naprawę zamiast destrukcyjnych globalnych czyszczeń.',
      comparisonTable: {
        title: 'Macierz podręcznika: objaw częściowej osiągalności -> przyczyna źródłowa',
        headers: ['Obserwowany wzorzec awarii', 'Najbardziej prawdopodobna przyczyna ACI', 'Rozstrzygające polecenie dowodowe', 'Punktowa naprawa'],
        rows: [
          ['Działa z Leaf A, zawodzi z Leaf B', 'Stary zdalny PTEP lub brak polityki `On-Demand` na Leaf B', '`show endpoint ip <dst> detail` na Leaf B vs COOP', 'Wyczyść jeden zdalny IP na Leaf B lub ustaw `Immediate`'],
          ['50% przerw na zimnych połączeniach', 'Desynchronizacja COOP jednego spine lub 1 uszkodzone łącze vPC/IPN', '`show coop internal info repo ep` na Spine 101 vs 102', 'Przywróć `overlay-1` / COOP na wadliwym spine'],
          ['Działa 10 min po vMotion, potem pada', '`bounceAgeIntvl` (`630s`) < `remoteEpAgeIntvl` (`Walk #20`)', 'Zdalny EP PTEP wskazuje na stary leaf (brak `B`)', 'Ustaw `remoteEpAgeIntvl` < `bounceAgeIntvl` + wyczyść bufor'],
          ['Ginie na 15 min po vMotion i samo wraca', 'Cicha migracja VM bez GARP (`Walk #18`)', 'Stary leaf trzyma `L`; na nowym pusto', 'Włącz VMware `Notify Switches` + wyczyść stary `L`'],
          ['TCP rwie się w sesji; widać 2 MAC', 'Aktywny duplikat IP (`Walk #22`) lub `rogue` (`#21`)', '`epm event-history` pokazuje 2 MAC / flagę `rogue`', 'Napraw duplikat IP w OS, potem wyczyść kwarantannę `rogue`'],
          ['Cel widzi SYN; klient bez odpowiedzi', 'Brak trasy powrotnej (`shared`/`public`/BGP) (`Walk #23`)', '`show ip route` na dest leaf + `advertised-routes` BL', 'Włącz `shared`/`public` + powiązanie BD-to-L3Out']
        ]
      },
      troubleshooting: [
        {
          symptom: 'App-01 (Node 111) osiąga DB-01 (Node 112), natomiast App-02 (Node 114) w tej samej EPG-APP nie może połączyć się z DB-01',
          causes: [
            '`Node 114` utrzymuje nieaktualny zdalny PTEP dla `10.103.1.41`, albo polityka `EPG-APP`/`CON-APP-TO-DB` nie wdrożyła się na `Node 114` (`On-Demand` / TCAM).',
            'Lub uplink / `overlay-1` IS-IS na `Node 114` w kierunku `10.0.16.112` ma asymetryczne błędy CRC.'
          ],
          resolution: [
            'Uruchom `show endpoint ip 10.103.1.41 detail` oraz `show zoning-rule scope 2818049 | grep 16388` na **obu** `Node 111` i `Node 114`.',
            'Sprawdź liczniki CRC interfejsów oraz wykonaj `ftriage route -ii LEAF:114 -sip 10.102.1.22 -dip 10.103.1.41 -proto 6 -dport 5432`.'
          ]
        },
        {
          symptom: 'Inżynier uruchamia `clear system internal epm endpoint all` w trakcie incydentu i wywołuje szerszą 30-sekundową przerwę w VRF-PROD',
          causes: [
            'Jednoczesne usunięcie wszystkich lokalnych i zdalnych EP zmusza tysiące hostów do ponownej nauki przez ograniczony CoPP ARP Glean i wywołuje burzę COOP.',
            'CoPP `glean` odrzuca nadmiarowe żądania odkrywania, dopóki ruch stopniowo nie wróci.'
          ],
          resolution: [
            'Nigdy nie używaj globalnego `all` na produkcji; zawsze zawężaj czyszczenie do `key vrf <tenant>:<vrf> ip <specific-ip>` (lub `mac <specific-mac>`).',
            'Monitoruj `show policy-map interface control-plane` (`glean`) i odczekaj 30–60s na odbudowę EPM oraz COOP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Użytkownicy na `ALPHA-LEAF-101` łączą się bez problemu z `DB-01` (`10.103.1.41`), natomiast na `ALPHA-LEAF-104` w tej samej `EPG-APP` połączenia wygasają. Wymień pierwsze 4 kroki diagnostyczne.',
          a: 'B1-B2: Porównaj `Node 111` i `Node 114` obok siebie: sprawdź (1) zdalny PTEP dla `10.103.1.41`, (2) programowanie TCAM `zoning-rule` na `Node 114`, (3) stan `overlay-1` IS-IS i łączy na `Node 114`, oraz (4) uruchom `ftriage`/ELAM z `Node 114`. Szczegóły Senior: Najpierw `show endpoint ip 10.103.1.41 detail` na `Node 114` ujawni stary PTEP sprzed vMotion `DB-01`. Następnie `show zoning-rule scope 2818049` na `Node 114` potwierdzi, czy `16387 -> 16388` (`TCP/5432`) wdrożyło się na `Node 114`. Potem sprawdź `show isis adjacency vrf overlay-1` i błędy uplinków na `Node 114`. Na koniec uruchom `ftriage route`/ELAM, by wskazać dokładne miejsce odrzucenia. Dopytanie: Dlaczego nie wyczyścić od razu wszystkich EP na `Node 114`? Globalne czyszczenie wywołuje burzę CoPP glean i niszczy dowody.',
          difficulty: 'Architecture Defense'
        },
        {
          q: 'Jak w ciągu 60 sekund rozstrzygnąć, czy asymetryczny flapping wynika z duplikatu IP (`Walk #22`), kwarantanny rogue (`Walk #21`), czy zewnętrznej pętli L2?',
          a: 'B1-B2: Sprawdź `show system internal epm event-history endpoint` i flagi `rogue`: dwa różne MAC na jednym IP dowodzą duplikatu IP, flaga `rogue` oznacza kwarantannę, a jeden MAC skaczący między portami dostępowymi oznacza pętlę L2. Szczegóły Senior: Na `Node 111`/`114` `epm event-history` wypisuje dokładne znaczniki czasu, MAC, IP oraz zmiany portów/TEP. Oscylacja `10.102.1.50` między `00:50:56:81:02:50` a `00:50:56:81:02:51` od razu wskazuje dwa skonfliktowane serwery; `rogue` w `show system internal epm endpoint` oznacza blokadę `rogueEpContPol`; przeskoki jednego MAC między `Eth1/5` i `Eth1/6` oznaczają zewnętrzną pętlę. Dopytanie: Co naprawić przed zdjęciem `rogue`? Przyczynę źródłową, bo inaczej kwarantanna wróci.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zachowanie dowodów przed wyczyszczeniem zaległego EP jest obowiązkowe w reakcji na incydent poziomu Senior?',
          a: 'B1-B2: Wyczyszczenie EP kasuje stary PTEP, historię migracji lub niezgodność MAC-IP, bez których nie udowodnisz, czy przyczyną był brak GARP, duplikat IP czy rozjazd COOP. Szczegóły Senior: Po wywołaniu `clear system internal epm endpoint` `Node 111` usuwa dowód — więc jeśli cicha migracja (`Walk #18`) lub sticky IP (`Walk #19`) wraca co tydzień, bez zapisanych `show endpoint detail`, `epm event-history` i `coop repo` nie wykażesz potrzeby włączenia `Notify Switches` czy `ipAgingPol`. Dopytanie: Jak zawężać czyszczenie na produkcji? Tylko do konkretnego klucza `vrf` + `ip` lub `mac`, nigdy `all`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podczas diagnozowania okresowych strat pakietów w parze vPC (`Node 111/112`) dlaczego musisz sprawdzać `show endpoint` i liczniki interfejsów na *obu* partnerach vPC?',
          a: 'B1-B2: Ponieważ ruch jest asymetrycznie hashowany po łączach vPC oraz spine, jeden partner (`Node 111`) może mieć uszkodzony port, błędy CRC lub rozsynchronizowany stan `epm`/`zoning-rule`, podczas gdy `Node 112` przekazuje ruch bezbłędnie. Szczegóły Senior: W EuroForge `DC-ALPHA` serwer `App-01` (`Po10`) jest podłączony w dual-homed vPC do `Node 111` i `Node 112`; jeśli na `Node 111` brakuje powiązania `vlan-1102`, występuje rozbieżność LACP lub brak synchronizacji CFS/ZMQ (brak flagi `V`), 50% przepływów trafiających na `Node 111` ginie po cichu przy działającym `Node 112`. Dopytanie: Jak potwierdzić synchronizację EP między partnerami vPC? Sprawdź, czy oba `Node 111` i `Node 112` wyświetlają flagi `L` + `V`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja 6-fazowego podręcznika na symulowanych awariach częściowej osiągalności',
        objectives: [
          'Przećwiczyć izolację asymetrycznej osiągalności (`Node 111` działa, `Node 114` zawodzi) bez zgadywania.',
          'Zebrać kompletny pakiet dowodów EPM + COOP + routing + TCAM przed chirurgiczną naprawą.'
        ],
        steps: [
          'Porównaj `show endpoint detail` i `show zoning-rule scope 2818049` na `Node 111` oraz `Node 114`.',
          'Sprawdź spójność `show coop internal info repo ep` na obu `ALPHA-SPINE-101` i `ALPHA-SPINE-102`.',
          'Dopasuj objawy do właściwego scenariusza (`Walk #18`, `#20`, `#21`, `#22`, `#23` lub `#24`) i zaplanuj punktową naprawę oraz wycofanie.'
        ]
      }
    }
  );
})();
