// Batch 5D.3 Cisco ACI Expert Masterclass — Module A Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names (fvTenant, topSystem, fvAEPg), protocol names, IP addresses, VNIDs, and identifiers in English.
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
    'aci-architecture-fabric',
    {
      name: 'A. Архітектура та фабрика ACI',
      summary:
        'Базові принципи ACI, декларативна політика проти імперативного CLI, апаратні платформи Clos, виявлення фабрики через LLDP/DHCP, адресація TEP/GIPo, control plane IS-IS/COOP/MP-BGP, data plane iVXLAN, розділення площин, стійкість під час відмови APIC, класифікація sclass/pcTag, порівняння ACI з NX-OS EVPN/SD-Access і готовність міграції з Catalyst.'
    },
    {
      name: 'A. Architektura i fabryka ACI',
      summary:
        'Fundamentalne zasady ACI, polityka deklaratywna vs imperatywny CLI, platformy sprzętowe Clos, wykrywanie fabryki przez LLDP/DHCP, adresacja TEP/GIPo, płaszczyzna sterowania IS-IS/COOP/MP-BGP, płaszczyzna danych iVXLAN, separacja płaszczyzn, odporność przy awarii APIC, klasyfikacja sclass/pcTag, ACI vs NX-OS EVPN/SD-Access oraz gotowość migracji z Catalyst.'
    }
  );

  // =========================================================================
  // 1. aci5d3-arch-principles-traditional-vs-aci
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-principles-traditional-vs-aci',
    {
      title: 'Принципи Application-Centric Infrastructure та порівняння традиційних мереж з ACI',
      designBrief:
        'Порівняйте традиційну комутацію ЦОД із жорсткою привʼязкою до VLAN/підмереж та орієнтоване на застосунки розмежування в Cisco ACI для EuroForge DC-ALPHA, відобразивши 3-рівневий ERP від посторінкового CLI до логічної політики.',
      overview:
        'Традиційні трирівневі мережі дата-центрів жорстко повʼязують **просування пакетів**, **IP-адресацію** та **політики безпеки** з фізичними транками VLAN і топологіями Spanning Tree Protocol (STP), що змушує інженерів EuroForge переналаштовувати ACL і шлюзи HSRP на кожному комутаторі під час перенесення серверів. **Cisco Application Centric Infrastructure (ACI)** розриває цей звʼязок, відокремлюючи **фізичне підключення** (Access Policies і фабрику Leaf-Spine Clos) від **логічної політики застосунків** (`fvTenant`, `fvCtx`, `fvBD`, `fvAp`, `fvAEPg` і контракти `vzBrCP`). У `DC-ALPHA` (`Pod 1`) групи `EPG-WEB`, `EPG-APP` і `EPG-DB` взаємодіють за явною **білосписочною моделлю (whitelist)** безпосередньо в апаратному TCAM leaf-комутаторів замість прогону трафіку east-west через периметрові фаєрволи.',
      keyConcepts: [
        {
          term: 'Відокремлення розташування (IP/VLAN) від ідентичності безпеки (EPG)',
          detail: 'У традиційних проєктах Catalyst/Nexus STP перенесення сервера БД в іншу стійку вимагає розтягування VLAN або зміни IP для збереження правил фаєрвола. В ACI хост на `ALPHA-LEAF-101` (`Node 111`) або `ALPHA-LEAF-104` (`Node 114`) отримує незмінний `pcTag`/`sclass` у межах `EPG-DB` незалежно від порту, зберігаючи `CON-APP-TO-DB`.'
        },
        {
          term: 'Білосписочна модель (Whitelist) проти маршрутизації Default-Permit',
          detail: 'Класична маршрутизація VRF/SVI дозволяє всю звʼязність усередині VRF, доки інженер вручну не накладе інтерфейсні ACL на кожному вузлі агрегації. У `VRF-PROD` (`pcEnfPref: enforced`) ACI за замовчуванням забороняє між-EPG трафік, якщо контракт `vzBrCP` явно не дозволяє потрібні порти TCP/UDP.'
        },
        {
          term: 'Розподілений Anycast Gateway проти Active/Standby FHRP',
          detail: 'Замість закріплення шлюзів HSRP/VRRP за двома комутаторами агрегації ACI програмує кожен SVI Bridge Domain (`BD-WEB-101` `10.101.1.1/24`, `BD-APP-102` `10.102.1.1/24`) ідентично на всіх leaf-вузлах, де розгорнуто EPG, усуваючи зайві петлі FHRP.'
        },
        {
          term: 'Clos underlay без STP проти блокування лінків Spanning Tree',
          detail: 'Традиційні топології Core/Aggregation/Access переводять резервні лінки в стан блокування STP (`BLK`) для уникнення L2-петель. ACI зʼєднує кожен leaf з кожним spine (`ALPHA-SPINE-101/102`) в активному маршрутизованому ECMP Clos, залишаючи захист від петель на межі (`MCP`) для зовнішніх комутаторів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Традиційна 3-рівнева модель комутаторів проти моделі ACI',
          detail:
            'Архітектурний перехід у EuroForge `DC-ALPHA` (`TEN-PRODUCTION` / `AP-ERP-3TIER`):\n```\nTRADITIONAL BOX-BY-BOX CLI                      CISCO ACI POLICY-DRIVEN FABRIC\n[Core / Agg Pair (HSRP + STP Root)]             [APIC-ALPHA-01/02/03] (Central Intent)\n   |  STP Blocked Link!  |                              | Policy Push (OpFlex/REST)\n[Tor-1]               [Tor-2]                   [ALPHA-SPINE-101 / 102] (ECMP Clos)\n  | VLAN 101-103 ACLs   | VLAN 101-103 ACLs        |      |      |      |\n[Web] [App]           [DB]                      [Leaf 111..114] (Anycast GW + TCAM Contracts)\n* Move DB -> re-trunk VLAN + edit ACLs          * Move DB -> same EPG-DB sclass + CON-APP-TO-DB\n```'
        },
        {
          title: 'Відображення логічних конструкцій: VLAN/VRF на Tenant/BD/EPG',
          detail: 'ACI не скасовує VLAN або VRF, а впорядковує їхню область дії. У `TEN-PRODUCTION` обʼєкт `VRF-PROD` (`fvCtx`) забезпечує L3-ізоляцію, `BD-WEB-101` (`fvBD`) задає L2-домен широкомовлення та підмережу (`10.101.1.1/24`), а `EPG-WEB` (`fvAEPg`) групує кінцеві точки за політикою. Зовнішній `vlan-101` на `Node 113` `Eth1/5` є лише локальною інкапсуляцією на порту.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед увімкненням режиму `enforced` у `VRF-PROD` для мігрованої традиційної підмережі інвентаризуйте всі потоки east-west (`TCP/8443`, `TCP/5432`, DNS/AD, резервне копіювання) та перевірте `pcEnfPref`. Операційний ризик: перемикання активного продакшн-VRF з `unenforced` у `enforced` без заздалегідь привʼязаних контрактів `CON-WEB-TO-APP`, `CON-APP-TO-DB` і `CON-SHARED-DNS-AD` миттєво заблокує між-EPG трафік у TCAM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед увімкненням жорстких політик у `VRF-PROD` створіть знімок конфігурації APIC (`configExportP`). Якщо під час переключення на ACI критичні потоки ERP заблокуються, переведіть `VRF-PROD` назад з `enforced` у `unenforced` (або тимчасово додайте EPG до `Preferred Group`) через GUI/REST APIC, відновивши звʼязність усередині VRF за лічені секунди без фізичного перекомутування.'
        }
      ],
      cliTitles: [
        'Перевірка стану обʼєктів Tenant, VRF Enforcement та EPG на APIC (Simulated evidence)',
        'Перевірка апаратного Anycast Gateway та zoning-rule на ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує наявність `TEN-PRODUCTION`, `VRF-PROD` (`pcEnfPref: enforced`), чотирьох Bridge Domain (`BD-WEB-101`..`BD-ERP-104`) та EPG в `AP-ERP-3TIER`; на `Node 111` команда `show zoning-rule` відображає апаратні правила `permit` для `CON-WEB-TO-APP` (`TCP/8443`) і `CON-APP-TO-DB` (`TCP/5432`) разом із правилами неявної заборони.',
      comparisonTable: {
        title: 'Традиційний ЦОД на базі комутаторів проти архітектури Cisco ACI',
        headers: ['Вимір архітектури', 'Традиційний Catalyst / NX-OS STP/FHRP', 'Фабрика Cisco ACI (APIC 6.0(x))'],
        rows: [
          ['Парадигма конфігурації', 'Імперативний CLI по кожному комутатору (VLAN, SVI, ACL)', 'Декларативна обʼєктна модель для всієї фабрики через APIC'],
          ['Політика безпеки за замовчуванням', 'Дозволено все в межах VRF без ручних ACL', 'Білий список (заборонено все між EPG при Enforced VRF)'],
          ['Захист від петель L2 і канали', 'STP блокує резервні лінки; vPC обмежений парою', 'Маршрутизований ECMP leaf-spine Clos; усі аплінки активні'],
          ['Розміщення шлюзу за замовчуванням', 'Централізований HSRP/VRRP на парі агрегації', 'Розподілений Anycast Gateway на кожному залученому leaf'],
          ['Область дії VLAN', 'Глобальне значення VLAN ID на всіх транках', 'Локальне значення VLAN на порту, привʼязане до VNID Bridge Domain']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервери в EPG-WEB (10.101.1.0/24) пінгують свій Anycast Gateway 10.101.1.1, але не можуть підключитися до EPG-APP (10.102.1.0/24) на TCP/8443',
          causes: [
            '`VRF-PROD` працює в режимі `enforced`, а в `CON-WEB-TO-APP` відсутня привʼязка споживача на `EPG-WEB` або постачальника на `EPG-APP`.',
            'Фільтр контракту `TCP/8443` має некоректні прапорці напрямку/фрагментації або на leaf-порту відсутня статична привʼязка шляху для `EPG-APP`.'
          ],
          resolution: [
            'Перевірте звʼязки контрактів через `moquery -c fvRsCons` та `moquery -c fvRsProv` у `AP-ERP-3TIER`, переконавшись, що `CON-WEB-TO-APP` зʼєднує `EPG-WEB` -> `EPG-APP`.',
            'Виконайте `show zoning-rule scope <vrf-vnid>` на `ALPHA-LEAF-101` (`Node 111`), щоб підтвердити апаратне правило `permit` між `pcTag` `EPG-WEB` і `EPG-APP` для порту `8443`.'
          ]
        },
        {
          symptom: 'Після перенесення застарілого сервера у VLAN 101 з Node 113 на Node 114 L2-звʼязність зникає попри однаковий Bridge Domain',
          causes: [
            'В ACI `vlan-101` має лише локальне значення, якщо ланцюжок політик доступу на `Node 114` (`AEP-PROD-SERVERS` / `VP-PHYS-STATIC`) не привʼязаний до групи політик інтерфейсу.',
            'Статичне призначення порту (`fvRsPathAtt`) для `EPG-WEB` було створене лише на `Node 113/Eth1/5` і пропущене на `Node 114`.'
          ],
          resolution: [
            'Перевірте, чи охоплює ланцюжок Access Policy (`SWP` -> `IFP` -> `IPG` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`) комутатор `Node 114`.',
            'Додайте статичну привʼязку порту (`vlan-101`) для `Node 114` у `EPG-WEB` і перевірте через `show vlan extended` на `Node 114`, що `BD-WEB-101` запрограмовано.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Cisco ACI відокремлює фізичну топологію мережі від політик безпеки застосунків порівняно з традиційними проєктами на базі VLAN?',
          a: 'B1-B2: Традиційні мережі привʼязують ACL до VLAN та фізичних портів, тоді як ACI привʼязує безпеку до логічних Endpoint Groups (EPG), які працюють у будь-якій точці фабрики. Деталі Senior: В EuroForge `DC-ALPHA` `vlan-101` на `Node 113` `Eth1/5` є лише тегом вхідної класифікації до `EPG-WEB` (`sclass`) і `BD-WEB-101`. Незалежно від того, чи `EPG-APP` працює на фізичному сервері `Node 111`, чи через VMM `VCENTER-ALPHA-01`, контракт `CON-WEB-TO-APP` (`TCP/8443`) виконується в leaf TCAM без розтягування STP-транків. Уточнення: Що досі потребує L2-безперервності? Кінцеві точки одного Bridge Domain (`BD-WEB-101`) поділяють спільний широкомовний домен і Anycast Gateway.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому ACI розгортає SVI Bridge Domain як розподілений Anycast Gateway на leaf-комутаторах замість HSRP на spine-рівні?',
          a: 'B1-B2: Розміщення шлюзу за замовчуванням на кожному leaf дозволяє маршрутизувати трафік одразу на першому комутаторі без зайвого гака до ядра. Деталі Senior: У `TEN-PRODUCTION` підмережі `BD-WEB-101` (`10.101.1.1/24`) та `BD-APP-102` (`10.102.1.1/24`) використовують єдиний фабричний Anycast MAC (`00:22:BD:F8:19:FF` за замовчуванням) на всіх leaf-вузлах із відповідними EPG. Маршрутизація між `EPG-WEB` та `EPG-APP` на одному leaf відбувається локально на швидкості лінії, а між різними leaf — напряму через ECMP на spine. Уточнення: Коли SVI відсутній на певному leaf? Коли діє розгортання `On-Demand`, і жоден EPG цього BD не привʼязаний до даного leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо ACI використовує білосписочну модель контрактів, як трафік усередині одного EPG проходить без контракту і коли це стає проблемою?',
          a: 'B1-B2: Кінцеві точки всередині одного EPG спілкуються вільно за замовчуванням без контракту, тому для ізоляції всередині групи потрібні окремі EPG або Intra-EPG Isolation. Деталі Senior: У `VRF-PROD` (`enforced`) контракти керують обміном між різними EPG, тоді як сервери всередині `EPG-WEB` мають повну звʼязність між собою. Щоб обмежити горизонтальне поширення загроз між веб-серверами, вмикають `Intra-EPG Isolation` або використовують Endpoint Security Groups (ESG) в APIC `5.x/6.x`. Уточнення: Що відбувається, коли два EPG ділять один BD? Вони мають спільний L2-домен для ARP, але юнікаст між ними блокується без контракту.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда застосунків EuroForge запитує, чому не можна підключитися по SSH до ALPHA-LEAF-101 і налаштувати `interface vlan 101` з IP ACL як на Catalyst 9500. Поясніть компроміс.',
          a: 'B1-B2: В ACI комутатори є виконавцями політик кластера APIC; ручні локальні зміни CLI створили б розбіжність конфігурації та зламали б єдиний задум фабрики. Деталі Senior: Імперативні локальні правки повернули б той самий дрейф HSRP/ACL/VLAN, що спричиняє збої в багатостійкових ЦОД. Замість цього `APIC-ALPHA-01/02/03` виступає єдиним джерелом істини через GUI, REST API, Ansible чи Terraform, компілюючи `fvBD` і `vzBrCP` у детермінований стан `policyelem` на `Node 111..116`, тоді як SSH на комутаторах лишається для діагностики (`show`, `moquery`, `elam`). Уточнення: Що обрати, якщо потрібен повний запис через NX-OS CLI? Standalone NX-OS або фабрику EVPN під керуванням NDFC, а не режим ACI.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перенесення логіки 3-рівневого ERP EuroForge з традиційних VLAN/ACL на EPG і контракти ACI',
        objectives: [
          'Зіставити ієрархію `fvCtx` (`VRF-PROD`), `fvBD` (`BD-WEB-101`..`BD-DB-103`) та `fvAEPg` (`EPG-WEB`/`APP`/`DB`) у `TEN-PRODUCTION`.',
          'Простежити трансляцію білосписочних контрактів у апаратні записи TCAM `zoning-rule` на leaf-комутаторі.'
        ],
        steps: [
          'Виконайте запит `moquery` до обʼєктів `TEN-PRODUCTION` на `APIC-ALPHA-01` для трасування `EPG-WEB` -> `BD-WEB-101` -> `VRF-PROD`.',
          'Перевірте `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` на `Node 111` і `Node 113`, підтвердивши ідентичну присутність Anycast Gateway `10.101.1.1/24`.',
          'Перегляньте `show zoning-rule` на `Node 111` до і після привʼязки `CON-WEB-TO-APP` (`TCP/8443`) для перевірки програмування TCAM.'
        ]
      }
    },
    {
      title: 'Zasady Application-Centric Infrastructure oraz porównanie sieci tradycyjnych z ACI',
      designBrief:
        'Porównaj tradycyjne przełączanie DC powiązane z VLAN/podsieciami z dekupłowaniem aplikacyjnym w Cisco ACI dla EuroForge DC-ALPHA, mapując 3-warstwowy ERP z per-urządzeniowego CLI na politykę logiczną.',
      overview:
        'Tradycyjne trójwarstwowe sieci centrów danych ściśle wiążą **przekazywanie pakietów**, **adresację IP** i **egzekwowanie bezpieczeństwa** z fizycznymi trunkami VLAN oraz topologią Spanning Tree Protocol (STP), zmuszając inżynierów EuroForge do ręcznej edycji list ACL i bram HSRP przy przenoszeniu serwerów między szafami. **Cisco Application Centric Infrastructure (ACI)** rozdziela te warstwy, oddzielając **łączność fizyczną** (Access Policies i fabrykę Leaf-Spine Clos) od **logicznej polityki aplikacji** (`fvTenant`, `fvCtx`, `fvBD`, `fvAp`, `fvAEPg` oraz kontrakty `vzBrCP`). W `DC-ALPHA` (`Pod 1`) grupy `EPG-WEB`, `EPG-APP` i `EPG-DB` komunikują się zgodnie z jawnym modelem **białej listy (whitelist)** egzekwowanym bezpośrednio w sprzętowym TCAM przełączników leaf.',
      keyConcepts: [
        {
          term: 'Oddzielenie lokalizacji (IP/VLAN) od tożsamości bezpieczeństwa (EPG)',
          detail: 'W tradycyjnych projektach Catalyst/Nexus STP przeniesienie serwera bazy danych do innej szafy wymusza rozciąganie VLAN lub zmianę IP dla zachowania reguł zapory. W ACI host podłączony do `ALPHA-LEAF-101` (`Node 111`) lub `ALPHA-LEAF-104` (`Node 114`) otrzymuje spójny `pcTag`/`sclass` w ramach `EPG-DB` niezależnie od portu, utrzymując `CON-APP-TO-DB`.'
        },
        {
          term: 'Model białej listy (Whitelist) vs domyślne zezwolenie routingu',
          detail: 'Klasyczne trasowanie VRF/SVI dopuszcza cały ruch wewnątrz VRF, dopóki inżynier nie wdroży ręcznie list ACL na każdym przełączniku dystrybucyjnym. W `VRF-PROD` (`pcEnfPref: enforced`) ACI domyślnie blokuje ruch między EPG, chyba że kontrakt `vzBrCP` jawnie dopuści określone porty TCP/UDP.'
        },
        {
          term: 'Rozproszona brama Anycast Gateway vs Active/Standby FHRP',
          detail: 'Zamiast wiązać bramy HSRP/VRRP z parą przełączników agregacyjnych, ACI programuje każdy SVI Bridge Domain (`BD-WEB-101` `10.101.1.1/24`, `BD-APP-102` `10.102.1.1/24`) identycznie na wszystkich przełącznikach leaf hostujących dane EPG, eliminując nieoptymalne pętle FHRP.'
        },
        {
          term: 'Underlay Clos bez STP vs blokowanie łączy przez Spanning Tree',
          detail: 'Tradycyjne architektury Core/Aggregation/Access blokują nadmiarowe łącza poprzez STP (`BLK`), by zapobiec pętlom L2. ACI łączy każdy leaf z każdym spine (`ALPHA-SPINE-101/102`) w aktywnie trasowaną sieć ECMP Clos, zachowując ochronę przed pętlami na brzegu (`MCP`) dla przełączników zewnętrznych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Tradycyjny model 3-warstwowy vs model aplikacyjny Cisco ACI',
          detail:
            'Transformacja architektoniczna w EuroForge `DC-ALPHA` (`TEN-PRODUCTION` / `AP-ERP-3TIER`):\n```\nTRADITIONAL BOX-BY-BOX CLI                      CISCO ACI POLICY-DRIVEN FABRIC\n[Core / Agg Pair (HSRP + STP Root)]             [APIC-ALPHA-01/02/03] (Central Intent)\n   |  STP Blocked Link!  |                              | Policy Push (OpFlex/REST)\n[Tor-1]               [Tor-2]                   [ALPHA-SPINE-101 / 102] (ECMP Clos)\n  | VLAN 101-103 ACLs   | VLAN 101-103 ACLs        |      |      |      |\n[Web] [App]           [DB]                      [Leaf 111..114] (Anycast GW + TCAM Contracts)\n* Move DB -> re-trunk VLAN + edit ACLs          * Move DB -> same EPG-DB sclass + CON-APP-TO-DB\n```'
        },
        {
          title: 'Mapowanie konstrukcji logicznych: VLAN/VRF na Tenant/BD/EPG',
          detail: 'ACI nie usuwa sieci VLAN ani VRF, lecz porządkuje ich zakres. W `TEN-PRODUCTION` obiekt `VRF-PROD` (`fvCtx`) zapewnia izolację L3, `BD-WEB-101` (`fvBD`) określa granicę rozgłoszeniową L2 i rozproszoną podsieć (`10.101.1.1/24`), a `EPG-WEB` (`fvAEPg`) grupuje punkty końcowe według polityki. Zewnętrzny `vlan-101` na `Node 113` `Eth1/5` jest wyłącznie lokalnym identyfikatorem enkapsulacji portu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed przełączeniem migrowanej podsieci na tryb `enforced` w `VRF-PROD` zinwentaryzuj wszystkie przepływy east-west (`TCP/8443`, `TCP/5432`, DNS/AD, kopie zapasowe) i zweryfikuj `pcEnfPref`. Ryzyko operacyjne: zmiana aktywnego produkcyjnego VRF z `unenforced` na `enforced` bez uprzednio powiązanych kontraktów `CON-WEB-TO-APP`, `CON-APP-TO-DB` i `CON-SHARED-DNS-AD` natychmiast zrzuci cały ruch między EPG w sprzętowym TCAM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed wymuszeniem polityki w `VRF-PROD` utwórz migawkę konfiguracji APIC (`configExportP`). Jeżeli podczas przełączenia krytyczne przepływy ERP zostaną zablokowane, przełącz `VRF-PROD` z powrotem z `enforced` na `unenforced` (lub tymczasowo dodaj EPG do `Preferred Group`) przez GUI/REST APIC, przywracając łączność wewnątrz VRF w kilka sekund bez ruszania okablowania.'
        }
      ],
      cliTitles: [
        'Inspekcja stanu obiektów Tenant, VRF Enforcement i EPG na APIC (Simulated evidence)',
        'Weryfikacja sprzętowej bramy Anycast Gateway oraz zoning-rule na ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza obecność `TEN-PRODUCTION`, `VRF-PROD` (`pcEnfPref: enforced`), czterech Bridge Domain (`BD-WEB-101`..`BD-ERP-104`) i grup EPG w `AP-ERP-3TIER`; na `Node 111` polecenie `show zoning-rule` wyświetla sprzętowe reguły `permit` dla `CON-WEB-TO-APP` (`TCP/8443`) oraz `CON-APP-TO-DB` (`TCP/5432`) obok reguł domyślnego zrzucania.',
      comparisonTable: {
        title: 'Tradycyjne centrum danych oparte na przełącznikach vs architektura Cisco ACI',
        headers: ['Wymiar architektoniczny', 'Tradycyjny Catalyst / NX-OS STP/FHRP', 'Fabryka Cisco ACI (APIC 6.0(x))'],
        rows: [
          ['Paradygmat konfiguracji', 'Imperatywne CLI na każdym przełączniku (VLAN, SVI, ACL)', 'Deklaratywny model obiektowy dla całej fabryki w APIC'],
          ['Domyślna postawa bezpieczeństwa', 'Zezwolenie na wszystko w VRF bez ręcznych ACL', 'Biała lista (blokada między EPG przy Enforced VRF)'],
          ['Ochrona przed pętlami L2 i łącza', 'STP blokuje nadmiarowe łącza; vPC ograniczone do par', 'Trasowany ECMP leaf-spine Clos; wszystkie uplinki aktywne'],
          ['Umiejscowienie bramy domyślnej', 'Scentralizowany HSRP/VRRP na parze agregacyjnej', 'Rozproszona brama Anycast Gateway na każdym użytym leafie'],
          ['Zakres znaczenia VLAN', 'Znaczenie VLAN ID w całej fabryce na trunkach', 'Znaczenie lokalne dla portu mapowane na VNID Bridge Domain']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery w EPG-WEB (10.101.1.0/24) pingują swoją bramę Anycast Gateway 10.101.1.1, ale nie łączą się z EPG-APP (10.102.1.0/24) na TCP/8443',
          causes: [
            '`VRF-PROD` działa w trybie `enforced`, a kontrakt `CON-WEB-TO-APP` nie ma powiązania konsumenta na `EPG-WEB` lub dostawcy na `EPG-APP`.',
            'Filtr kontraktu `TCP/8443` ma błędne flagi kierunkowe/fragmentacji lub brakuje statycznego powiązania portu (`fvRsPathAtt`) dla `EPG-APP`.'
          ],
          resolution: [
            'Sprawdź powiązania kontraktów przez `moquery -c fvRsCons` oraz `moquery -c fvRsProv` w `AP-ERP-3TIER`, potwierdzając relację `EPG-WEB` -> `EPG-APP` w `CON-WEB-TO-APP`.',
            'Uruchom `show zoning-rule scope <vrf-vnid>` na `ALPHA-LEAF-101` (`Node 111`), aby zweryfikować sprzętową regułę `permit` między `pcTag` `EPG-WEB` i `EPG-APP` dla portu `8443`.'
          ]
        },
        {
          symptom: 'Po przeniesieniu starszego serwera używającego VLAN 101 z Node 113 na Node 114 łączność L2 zanika mimo identycznego Bridge Domain',
          causes: [
            'W ACI `vlan-101` ma znaczenie wyłącznie lokalne, jeśli łańcuch Access Policy na `Node 114` (`AEP-PROD-SERVERS` / `VP-PHYS-STATIC`) nie obejmuje grupy interfejsu.',
            'Statyczne powiązanie ścieżki (`fvRsPathAtt`) dla `EPG-WEB` przypisano tylko do `Node 113/Eth1/5`, pomijając `Node 114`.'
          ],
          resolution: [
            'Zweryfikuj, czy łańcuch Access Policy (`SWP` -> `IFP` -> `IPG` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`) obejmuje przełącznik `Node 114`.',
            'Dodaj statyczne powiązanie portu (`vlan-101`) dla `Node 114` w `EPG-WEB` i sprawdź przez `show vlan extended` na `Node 114`, czy `BD-WEB-101` zostało zaprogramowane.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Cisco ACI oddziela fizyczną topologię sieci od polityki bezpieczeństwa aplikacji w porównaniu do tradycyjnych projektów VLAN?',
          a: 'B1-B2: Tradycyjne sieci wiążą listy ACL z sieciami VLAN i fizycznymi portami, natomiast ACI wiąże bezpieczeństwo z logicznymi grupami Endpoint Groups (EPG) działającymi w dowolnym miejscu fabryki. Szczegóły Senior: W EuroForge `DC-ALPHA` `vlan-101` na `Node 113` `Eth1/5` jest tylko znacznikiem klasyfikacji wejściowej do `EPG-WEB` (`sclass`) i `BD-WEB-101`. Niezależnie czy `EPG-APP` działa na serwerze bare-metal na `Node 111`, czy przez VMM `VCENTER-ALPHA-01`, kontrakt `CON-WEB-TO-APP` (`TCP/8443`) egzekwuje politykę w sprzętowym TCAM bez rozciągania trunków STP. Dopytanie: Co nadal wymaga ciągłości L2? Punkty końcowe w tym samym Bridge Domain (`BD-WEB-101`) dzielą wspólną domenę rozgłoszeniową i bramę Anycast Gateway.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego ACI wdraża SVI Bridge Domain jako rozproszoną bramę Anycast Gateway na przełącznikach leaf zamiast stosowania HSRP na warstwie spine?',
          a: 'B1-B2: Umieszczenie bramy domyślnej na każdym leafie sprawia, że ruch trasowany jest kierowany od razu na pierwszym przełączniku bez objazdu przez warstwę szkieletową. Szczegóły Senior: W `TEN-PRODUCTION` podsieci `BD-WEB-101` (`10.101.1.1/24`) i `BD-APP-102` (`10.102.1.1/24`) współdzielą fabryczny adres Anycast MAC (`00:22:BD:F8:19:FF` domyślnie) zaprogramowany na wszystkich leafach z tymi EPG. Routing między `EPG-WEB` a `EPG-APP` na tym samym leafie odbywa się lokalnie z pełną prędkością łącza, a między różnymi leafami bezpośrednio przez ECMP na spine. Dopytanie: Kiedy SVI jest pomijane na leafie? Gdy działa tryb `On-Demand` i żaden EPG z danego BD nie jest tam wdrożony.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Skoro ACI stosuje model białej listy kontraktów, w jaki sposób ruch wewnątrz jednego EPG przechodzi bez kontraktu i kiedy łamie to założenia?',
          a: 'B1-B2: Punkty końcowe wewnątrz tego samego EPG komunikują się domyślnie swobodnie bez kontraktu, więc mikrosegmentacja wymaga osobnych EPG lub funkcji Intra-EPG Isolation. Szczegóły Senior: W `VRF-PROD` (`enforced`) kontrakty regulują komunikację między różnymi EPG, natomiast członkowie `EPG-WEB` mogą wymieniać ruch między sobą domyślnie. Aby ograniczyć ruch boczny między serwerami webowymi, włącza się `Intra-EPG Isolation` lub wdraża Endpoint Security Groups (ESG) w APIC `5.x/6.x`. Dopytanie: Co się dzieje, gdy dwa EPG współdzielą jeden BD? Dzielą domenę L2 dla ARP, ale ruch unicast między nimi jest blokowany bez kontraktu.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół aplikacyjny EuroForge pyta, dlaczego nie może połączyć się przez SSH do ALPHA-LEAF-101 i skonfigurować `interface vlan 101` z IP ACL jak na Catalyst 9500. Wyjaśnij kompromis operacyjny.',
          a: 'B1-B2: W ACI przełączniki są wykonawcami polityki klastra APIC; ręczne lokalne zmiany CLI wprowadziłyby rozjazd konfiguracji i złamały spójność fabryki. Szczegóły Senior: Dopuszczenie imperatywnego zapisu na każdym leafie przywróciłoby dokładnie ten sam dryf HSRP/ACL/VLAN, który powoduje awarie w dużych centrach danych. Zamiast tego `APIC-ALPHA-01/02/03` jest jedynym źródłem prawdy przez GUI, REST API, Ansible lub Terraform, kompilując `fvBD` i `vzBrCP` w deterministyczny stan `policyelem` na `Node 111..116`, przy zachowaniu SSH do diagnostyki tylko do odczytu (`show`, `moquery`, `elam`). Dopytanie: Co wybrać, jeśli zespół wymaga pełnego zapisu NX-OS CLI? Tryb NX-OS Standalone lub EVPN zarządzane przez NDFC zamiast ACI.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie łączności 3-warstwowego ERP EuroForge z tradycyjnych VLAN/ACL na EPG i kontrakty ACI',
        objectives: [
          'Porównać hierarchię `fvCtx` (`VRF-PROD`), `fvBD` (`BD-WEB-101`..`BD-DB-103`) i `fvAEPg` (`EPG-WEB`/`APP`/`DB`) w `TEN-PRODUCTION`.',
          'Zaobserwować translację kontraktów białej listy na sprzętowe wpisy TCAM `zoning-rule` na przełączniku leaf.'
        ],
        steps: [
          'Odpytaj obiekty `TEN-PRODUCTION` za pomocą `moquery` na `APIC-ALPHA-01`, śledząc ścieżkę `EPG-WEB` -> `BD-WEB-101` -> `VRF-PROD`.',
          'Sprawdź `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` na `Node 111` i `Node 113`, potwierdzając identyczną obecność bramy Anycast Gateway `10.101.1.1/24`.',
          'Zweryfikuj `show zoning-rule` na `Node 111` przed oraz po powiązaniu `CON-WEB-TO-APP` (`TCP/8443`), obserwując programowanie TCAM.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-arch-policy-based-networking
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-policy-based-networking',
    {
      title: 'Мережі на основі політик: декларативний намір проти імперативного CLI та місток з Catalyst/NX-OS',
      designBrief:
        'Опануйте Management Information Tree (MIT) Cisco ACI, декларативні керовані обʼєкти (MO) та життєвий цикл вирішення політик, перекладаючи імперативну CLI-логіку Catalyst/NX-OS на мову намірів APIC.',
      overview:
        'Класичні конфігурації Catalyst IOS-XE та Nexus NX-OS є **імперативними**: інженер подає покрокові команди (`vlan 101`, `interface Vlan101`, `ip access-group`) у суворій послідовності, а комутатор зберігає текстові рядки в `running-config`. Cisco ACI є **декларативною та обʼєктно-орієнтованою**: кожна логічна й фізична сутність живе в APIC **Management Information Tree (MIT)** як **Managed Object (MO)** із унікальним **Distinguished Name (DN)** — наприклад, `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`. Інженер описує бажаний кінцевий стан (`fvRsBd`, `fvRsCons`, `infraRsAccPortP`), а рушій APIC `policyMgr` розвʼязує звʼязки та передає конкретні політики через **OpFlex** процесу `policyelem` на `Node 111..116`.',
      keyConcepts: [
        {
          term: 'Management Information Tree (MIT) та Distinguished Names (DN)',
          detail: 'Кожен обʼєкт ACI — від `topSystem` до `fvAEPg` — розташований в ієрархічному дереві з коренями `uni` (універсум політик) або `topology` (фізична фабрика). Знання DN (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`) дозволяє атомарно читати, перевіряти й автоматизувати політики через REST JSON/XML або `moquery`.'
        },
        {
          term: 'Узгодження бажаного стану проти послідовного порядку CLI',
          detail: 'В імперативному CLI видалення використовуваного ACL чи VLAN лишає застарілі привʼязки або помилки порядку. В ACI, якщо `EPG-WEB` посилається на `CON-WEB-TO-APP` до його створення, MIT фіксує нерозвʼязану залежність (`fvRsCons` fault `F0467`) і автоматично збігається в обладнанні щойно `CON-WEB-TO-APP` зʼявиться.'
        },
        {
          term: 'Логічна політика (`uni`) проти конкретної моделі (`sys`) на комутаторах',
          detail: 'APIC `policyMgr` компілює абстрактні обʼєкти тенантів і доступу в конкретні обʼєкти комутатора (`l2BD`, `actrlRule`, `ethpmPhysIf`), що надходять через OpFlex до процесу `policyelem` на кожному leaf, який програмує таблиці CloudScale ASIC через `eltm`/`aclqos`.'
        },
        {
          term: 'Негайність розгортання політик (Immediate vs On-Demand vs Pre-Provision)',
          detail: 'Момент виділення TCAM та VLAN в ASIC керується параметрами **Deployment Immediacy** (`Immediate` програмує при статичній привʼязці; `On-Demand` чекає виявлення активного хоста через CDP/LLDP/VMware) та **Resolution Immediacy**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр компіляції MIT в ACI: від наміру APIC до конкретного стану leaf ASIC',
          detail:
            'Ланцюжок декларативного розвʼязання в EuroForge `DC-ALPHA`:\n```\n[Engineer / Ansible / Terraform] --REST JSON POST--> [APIC Policy Engine (policyMgr)]\n                                                               |\n  MIT (uni/tn-TEN-PRODUCTION/...)                              | OpFlex Policy Push\n  - fvAEPg: EPG-WEB                                            v\n  - fvRsBd -> BD-WEB-101                             [Node 111: policyelem]\n  - fvRsCons -> CON-WEB-TO-APP                                 |\n                                                               v\n                                                     [Concrete MIT (sys/ctx-...)]\n                                                     [CloudScale ASIC: eltm / aclqos]\n```'
        },
        {
          title: 'Обʼєкти звʼязків (`fvRs*`) та верифікація через несправності (Faults)',
          detail: 'Оскільки ACI відокремлює багаторазові профілі від споживачів, звʼязки оформлюються як явні дочірні обʼєкти `Rs` (Resolve) — `fvRsDomAtt`, `fvRsPathAtt`, `infraRsFuncP`. Розірвані вказівники миттєво піднімають аварію APIC (`faultInst`) замість тихої втрати пакетів.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед масовим надсиланням REST API до `APIC-ALPHA-01` перевірте точність `dn`, прапорці `status="created,modified"` проти `"deleted"` і поточну кількість несправностей (`moquery -c faultInst`). Операційний ризик: надсилання JSON-пейлоада на рівні `fvTenant` із помилковим `"status": "deleted"` або неповним перезаписом піддерева здатне видалити VRF, BD і TCAM-правила `TEN-PRODUCTION` по всій фабриці за секунди.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед будь-якою зміною через REST/Terraform експортуйте JSON-копію `uni/tn-TEN-PRODUCTION` та створіть `configSnapshot` на APIC. Якщо декларативне оновлення викликало fault або втрату звʼязності `EPG-WEB`, запустіть відкат конфігурації APIC (`configRollbackP`) до попереднього знімка або повторно надішліть збережене піддерево JSON `fvTenant`.'
        }
      ],
      cliTitles: [
        'Запит логічної політики, конкретних обʼєктів та аварій на APIC і leaf (Simulated evidence)',
        'Декларативний JSON-пейлоад REST API для привʼязки EPG-WEB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` на `APIC-ALPHA-01` повертає дочірні `fvRsBd` (`BD-WEB-101`), `fvRsCons` (`CON-WEB-TO-APP`) та `fvRsPathAtt` (`paths-113/pathep-[eth1/5]`) без жодного обʼєкта `faultInst`; запит `actrlRule` на `Node 111` підтверджує конкретні фільтри TCAM від `policyelem`.',
      comparisonTable: {
        title: 'Імперативний CLI (Catalyst/NX-OS) проти декларативної політики (ACI MIT)',
        headers: ['Операційний атрибут', 'Імперативний CLI (IOS-XE / NX-OS)', 'Декларативна обʼєктна модель (ACI APIC)'],
        rows: [
          ['Подання конфігурації', 'Упорядковані текстові блоки на кожному комутаторі', 'Ієрархічне дерево MIT з унікальними Distinguished Names (DN)'],
          ['Обробка залежностей', 'Чутлива до порядку; відсутній обʼєкт викликає помилку синтаксису', 'Незалежна від порядку; піднімає `faultInst` до появи цілі'],
          ['Ідемпотентність автоматизації', 'Потребує порівняння конфігів або Jinja-перевірок', 'Нативне ідемпотентне узгодження стану через JSON/XML'],
          ['Програмування обладнання', 'Локальний CLI комутатора одразу записує в ASIC', 'APIC `policyMgr` -> OpFlex -> Leaf `policyelem` -> ASIC'],
          ['Аудит і відкат', 'Попристроєві `archive`/`checkpoint`', 'Загальнофабричні APIC `configSnapshot` і `configRollbackP`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Статична привʼязка EPG-APP на Node 111 Eth1/10 показує fault F0467 (deploy-error / missing-target), і вхідний трафік дропається',
          causes: [
            '`fvRsDomAtt` групи `EPG-APP` вказує на `PHYS-DOM-PROD`, тоді як Access Policy порту `Node 111` `Eth1/10` використовує `AEP-VMWARE-ESX` (`VMM-DOM-VMWARE`), залишаючи `vlan-102` поза межами домену.',
            'Пул `VP-PHYS-STATIC` (`101-120`) був випадково змінений і більше не містить `vlan-102`.'
          ],
          resolution: [
            'Перегляньте `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'`, щоб визначити точний відсутній домен чи розбіжність пулу VLAN.',
            'Привʼяжіть відповідний Domain (`VMM-DOM-VMWARE` або `PHYS-DOM-PROD`) до `EPG-APP` та переконайтеся, що `vlan-102` входить до повʼязаного пулу VLAN.'
          ]
        },
        {
          symptom: 'Leaf-комутатор не програмує динамічні VMM VLAN на Eth1/20, хоча AEP-VMWARE-ESX та VMM-DOM-VMWARE привʼязані до EPG-APP',
          causes: [
            'Resolution Immediacy на `fvRsDomAtt` встановлено в `On-Demand`, а LLDP/CDP між ESXi (`VCENTER-ALPHA-01`) та `Node 111/112` `Eth1/20` вимкнено.',
            'Динамічний пул `VP-VMM-DYN` (`1100-1199`) вичерпаний або не привʼязаний до `VMM-DOM-VMWARE`.'
          ],
          resolution: [
            'Увімкніть LLDP/CDP в `IPG-VPC-ESX-LACP`, щоб leaf бачив хост ESXi, або переведіть Resolution Immediacy у `Immediate` / `Pre-Provision` на етапі підготовки.',
            'Перевірте `show vlan extended` на `Node 111`, щоб упевнитися у виділенні динамічного VMM VLAN на vPC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між логічною моделлю (`uni`) та конкретною моделлю (`sys`) у Cisco ACI?',
          a: 'B1-B2: Логічна модель зберігає високорівневий задум на APIC, а конкретна модель — це перекладена на рівень комутатора конфігурація на кожному leaf. Деталі Senior: На `APIC-ALPHA-01` гілка `uni/tn-TEN-PRODUCTION` зберігає абстрактні `fvBD`, `fvAEPg` і `vzBrCP`. Коли `EPG-WEB` розгортається на `Node 113`, APIC розвʼязує залежності й надсилає через OpFlex конкретні обʼєкти (`l2BD`, `actrlRule`, `fvEpP`) процесу `policyelem` на `Node 113` для запису в ASIC. Уточнення: Де шукати причину, якщо в APIC політика налаштована, а трафік не йде? Порівняйте логічний MO на APIC із конкретним станом leaf (`show zoning-rule`, `show vlan extended`, `moquery` на leaf).',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть різницю між Deployment Immediacy та Resolution Immediacy у привʼязці домену EPG (`fvRsDomAtt`).',
          a: 'B1-B2: Resolution Immediacy визначає, коли політика завантажується на leaf-комутатор, а Deployment Immediacy — коли вона програмується в апаратний TCAM/ASIC. Деталі Senior: За `Resolution = On-Demand` і `Deployment = On-Demand` leaf чекає сусідства LLDP/CDP (для VMM) і активної кінцевої точки перед виділенням TCAM, економлячи ресурси на щільних `N9K-C93180YC-FX3`. Для фізичних серверів або L3Out без активного ARP вибір `Pre-Provision` / `Immediate` гарантує готовність VLAN і правил до першого пакета. Уточнення: Який ризик масового `Pre-Provision` для всіх EPG у фабриці з 40 leaf? Передчасне вичерпання TCAM і таблиць VLAN на комутаторах без цих навантажень.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як інженер із досвідом Catalyst/NX-OS має діагностувати ситуацію, коли політика в GUI APIC збережена, але пересилання не працює?',
          a: 'B1-B2: На відміну від CLI Catalyst, де синтаксична чи контекстна помилка відхиляється одразу, APIC приймає декларативний обʼєкт і виставляє аварію (fault), якщо бракує звʼязку. Деталі Senior: Спершу перевіряйте `faultInst` (`moquery -c faultInst`) — більшість «тихих» проблем спричинені нерозвʼязаними `fvRs*` чи `infraRs*` вказівниками (відсутній `fvRsDomAtt` або VLAN поза `VP-PHYS-STATIC`). Далі перевірте конкретну модель на `Node 111` командами `show vlan extended` і `show zoning-rule`, чи `policyelem` реально записав правило в ASIC. Уточнення: Що в APIC наближене до `show running-config`? Режим NX-OS-подібного CLI на APIC має `show running-config`, але авторитетним станом MIT є `moquery` та REST JSON.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ACI забороняє поєднувати локальний імперативний запис на комутаторах із декларативною політикою APIC і як команди організовують контроль змін?',
          a: 'B1-B2: Локальний запис на комутаторах розсинхронізував би ASIC із базою APIC, викликаючи непередбачувані перезаписи під час оновлення політик. Деталі Senior: `APIC-ALPHA-01/02/03` підтримує шардовану базу даних по всьому кластеру; дозвіл на локальні правки на `Node 111` зламав би ідемпотентне узгодження та відкат `configRollbackP`. Контроль змін базується на RBAC Security Domains у APIC, знімках `configSnapshot` і GitOps-конвеєрах (Terraform/Ansible у `/api`). Уточнення: Який єдиний виняток під час аварій P1? Команди діагностики лише для читання (`acidiag`, `vsh_lc`), але не постійні зміни пересилання.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування зміни політики MIT від JSON-наміру в APIC до конкретного actrlRule на leaf',
        objectives: [
          'Дослідити ієрархію MIT на APIC за допомогою `moquery` для `fvTenant`, `fvAEPg` і `fvRsPathAtt`.',
          'Перевірити вплив Deployment/Resolution Immediacy на конкретне програмування VLAN і TCAM на `ALPHA-LEAF-101`.'
        ],
        steps: [
          'Виконайте `moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x query-target=children` для огляду обʼєктів звʼязків.',
          'Тимчасово видаліть `fvRsDomAtt` на тестовому EPG та простежте миттєву появу аварії (`F0467` / `invalid-path`) у `faultInst`.',
          'Поверніть привʼязку Domain і підтвердьте автоматичне зникнення аварії та появу конкретного стану на `Node 111`.'
        ]
      }
    },
    {
      title: 'Sieci oparte na politykach: deklaratywna intencja vs imperatywne CLI i pomost z Catalyst/NX-OS',
      designBrief:
        'Opanuj Management Information Tree (MIT) w Cisco ACI, deklaratywne obiekty Managed Objects (MO) oraz cykl rozwiązywania polityk, przekładając imperatywne nawyki CLI Catalyst/NX-OS na model intencji APIC.',
      overview:
        'Klasyczne konfiguracje Catalyst IOS-XE i Nexus NX-OS są **imperatywne**: inżynier wprowadza polecenia krok po kroku (`vlan 101`, `interface Vlan101`, `ip access-group`) w ścisłej kolejności, a przełącznik przechowuje tekst w `running-config`. Cisco ACI jest **deklaratywne i obiektowe**: każda konstrukcja logiczna i fizyczna istnieje w APIC **Management Information Tree (MIT)** jako **Managed Object (MO)** o unikalnym **Distinguished Name (DN)** — np. `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`. Inżynier deklaruje docelowy stan (`fvRsBd`, `fvRsCons`, `infraRsAccPortP`), a silnik APIC `policyMgr` rozwiązuje zależności i wysyła konkretne polityki przez **OpFlex** do procesu `policyelem` na `Node 111..116`.',
      keyConcepts: [
        {
          term: 'Management Information Tree (MIT) oraz Distinguished Names (DN)',
          detail: 'Każdy obiekt ACI — od `topSystem` po `fvAEPg` — znajduje się w drzewie hierarchicznym zakorzenionym w `uni` (uniwersum polityk) lub `topology` (fabryka fizyczna). Znajomość DN (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`) pozwala atomowo odpytywać, audytować i automatyzować polityki przez REST JSON/XML lub `moquery`.'
        },
        {
          term: 'Uzgodnienie stanu docelowego vs kolejność poleceń CLI',
          detail: 'W imperatywnym CLI usunięcie używanej listy ACL czy VLAN pozostawia niespójne odwołania lub błędy kolejności. W ACI odwołanie `EPG-WEB` do nieistniejącego jeszcze `CON-WEB-TO-APP` rejestruje w MIT niespełnioną relację (`fvRsCons` błąd `F0467`) i automatycznie zbiega sprzętowo w momencie utworzenia kontraktu.'
        },
        {
          term: 'Polityka logiczna (`uni`) vs model konkretny (`sys`) na przełącznikach',
          detail: 'APIC `policyMgr` kompiluje abstrakcyjne obiekty dzierżawców i dostępu do konkretnych obiektów przełącznika (`l2BD`, `actrlRule`, `ethpmPhysIf`) dostarczanych przez OpFlex do demona `policyelem` na każdym leafie, który programuje tablice CloudScale ASIC przez `eltm`/`aclqos`.'
        },
        {
          term: 'Natychmiastowość wdrażania polityk (Immediate vs On-Demand vs Pre-Provision)',
          detail: 'Moment alokacji TCAM i VLAN w ASIC kontrolują parametry **Deployment Immediacy** (`Immediate` programuje przy statycznym przypisaniu; `On-Demand` czeka na wykrycie aktywnego hosta przez CDP/LLDP/VMware) oraz **Resolution Immediacy**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok kompilacji MIT w ACI: od intencji APIC do stanu konkretnego w ASIC',
          detail:
            'Łańcuch deklaratywnego rozwiązywania w EuroForge `DC-ALPHA`:\n```\n[Engineer / Ansible / Terraform] --REST JSON POST--> [APIC Policy Engine (policyMgr)]\n                                                               |\n  MIT (uni/tn-TEN-PRODUCTION/...)                              | OpFlex Policy Push\n  - fvAEPg: EPG-WEB                                            v\n  - fvRsBd -> BD-WEB-101                             [Node 111: policyelem]\n  - fvRsCons -> CON-WEB-TO-APP                                 |\n                                                               v\n                                                     [Concrete MIT (sys/ctx-...)]\n                                                     [CloudScale ASIC: eltm / aclqos]\n```'
        },
        {
          title: 'Obiekty relacji (`fvRs*`) i weryfikacja oparta na błędach (Faults)',
          detail: 'Ponieważ ACI oddziela profile wielokrotnego użytku od ich odbiorców, relacje reprezentowane są przez jawne obiekty podrzędne `Rs` (Resolve) — jak `fvRsDomAtt`, `fvRsPathAtt`, `infraRsFuncP`. Zerwane wskaźniki natychmiast zgłaszają błąd APIC (`faultInst`) zamiast cichej utraty pakietów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed masowym wysłaniem REST API do `APIC-ALPHA-01` zweryfikuj pisownię `dn`, znacznik `status="created,modified"` vs `"deleted"` oraz aktualną liczbę błędów (`moquery -c faultInst`). Ryzyko operacyjne: wysłanie ładunku JSON na poziomie `fvTenant` z niezamierzonym `"status": "deleted"` lub niepełnym nadpisaniem poddrzewa może usunąć VRF, Bridge Domain i wpisy TCAM `TEN-PRODUCTION` w całej fabryce w kilka sekund.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed każdą zmianą REST/Terraform wyeksportuj kopię JSON obiektu `uni/tn-TEN-PRODUCTION` i utwórz `configSnapshot` na APIC. Jeśli wdrożenie deklaratywne wywoła błędy lub zerwie łączność `EPG-WEB`, uruchom APIC Config Rollback (`configRollbackP`) do poprzedniej migawki lub ponownie wyślij zapisany JSON poddrzewa `fvTenant`.'
        }
      ],
      cliTitles: [
        'Odpytanie polityki logicznej, obiektów konkretnych i błędów na APIC oraz leafie (Simulated evidence)',
        'Deklaratywny ładunek JSON REST API dla powiązania EPG-WEB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` na `APIC-ALPHA-01` zwraca obiekty podrzędne `fvRsBd` (`BD-WEB-101`), `fvRsCons` (`CON-WEB-TO-APP`) oraz `fvRsPathAtt` (`paths-113/pathep-[eth1/5]`) bez żadnego `faultInst`; zapytanie `actrlRule` na `Node 111` potwierdza konkretne reguły TCAM utworzone przez `policyelem`.',
      comparisonTable: {
        title: 'Imperatywne CLI (Catalyst/NX-OS) vs deklaratywna polityka (Cisco ACI MIT)',
        headers: ['Cecha operacyjna', 'Imperatywne CLI (IOS-XE / NX-OS)', 'Deklaratywny model obiektowy (ACI APIC)'],
        rows: [
          ['Reprezentacja konfiguracji', 'Uporządkowane bloki tekstowe na każdym przełączniku', 'Hierarchiczne drzewo MIT z unikalnymi Distinguished Names (DN)'],
          ['Obsługa zależności', 'Wrażliwa na kolejność; brak celu powoduje błąd składni', 'Niezależna od kolejności; zgłasza `faultInst` do pojawienia się celu'],
          ['Idempotentność automatyzacji', 'Wymaga porównywania diff lub szablonów Jinja', 'Natywne idempotentne uzgadnianie stanu przez JSON/XML'],
          ['Programowanie sprzętu', 'Lokalne CLI zapisuje bezpośrednio do ASIC', 'APIC `policyMgr` -> OpFlex -> Leaf `policyelem` -> ASIC'],
          ['Audyt i wycofanie', 'Lokalne `archive`/`checkpoint` na urządzeniu', 'Ogólnofabryczne APIC `configSnapshot` i `configRollbackP`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Statyczne powiązanie EPG-APP na Node 111 Eth1/10 zgłasza błąd F0467 (deploy-error / missing-target), a ruch wejściowy jest zrzucany',
          causes: [
            '`fvRsDomAtt` w `EPG-APP` wskazuje na `PHYS-DOM-PROD`, podczas gdy Access Policy na `Node 111` `Eth1/10` używa `AEP-VMWARE-ESX` (`VMM-DOM-VMWARE`), pozostawiając `vlan-102` poza domeną portu.',
            'Pula `VP-PHYS-STATIC` (`101-120`) została przypadkowo zmodyfikowana i nie obejmuje już `vlan-102`.'
          ],
          resolution: [
            'Sprawdź `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'`, aby wskazać brakującą domenę lub niezgodność puli VLAN.',
            'Powiąż właściwą domenę (`VMM-DOM-VMWARE` lub `PHYS-DOM-PROD`) z `EPG-APP` i potwierdź obecność `vlan-102` w przypisanej puli VLAN.'
          ]
        },
        {
          symptom: 'Przełącznik leaf nie programuje dynamicznych sieci VMM VLAN na Eth1/20 mimo powiązania AEP-VMWARE-ESX i VMM-DOM-VMWARE z EPG-APP',
          causes: [
            'Resolution Immediacy w `fvRsDomAtt` ma wartość `On-Demand`, a wykrywanie LLDP/CDP między hostami ESXi (`VCENTER-ALPHA-01`) a `Node 111/112` `Eth1/20` jest wyłączone.',
            'Dynamiczna pula `VP-VMM-DYN` (`1100-1199`) została wyczerpana lub odpięta od `VMM-DOM-VMWARE`.'
          ],
          resolution: [
            'Włącz LLDP/CDP w `IPG-VPC-ESX-LACP`, aby leaf wykrył hosta ESXi, albo ustaw Resolution Immediacy na `Immediate` / `Pre-Provision` podczas przygotowania.',
            'Zweryfikuj przez `show vlan extended` na `Node 111`, czy dynamiczny VLAN VMM został przydzielony na porcie vPC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między modelem logicznym (`uni`) a modelem konkretnym (`sys`) w Cisco ACI?',
          a: 'B1-B2: Model logiczny przechowuje wysokopoziomową intencję na APIC, natomiast model konkretny to przetłumaczona konfiguracja działająca bezpośrednio na każdym przełączniku leaf. Szczegóły Senior: Na `APIC-ALPHA-01` gałąź `uni/tn-TEN-PRODUCTION` zawiera abstrakcyjne obiekty `fvBD`, `fvAEPg` i `vzBrCP`. Gdy `EPG-WEB` trafia na `Node 113`, APIC rozwiązuje zależności i wysyła przez OpFlex konkretne obiekty (`l2BD`, `actrlRule`, `fvEpP`) do `policyelem` na `Node 113`, który programuje sprzętowe tablice ASIC. Dopytanie: Gdzie szukać błędu, gdy APIC pokazuje poprawną konfigurację, a ruch nie przechodzi? Porównaj obiekt logiczny w APIC ze stanem konkretnym na leafie (`show zoning-rule`, `show vlan extended`, `moquery` na leafie).',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij różnicę między Deployment Immediacy a Resolution Immediacy w powiązaniu domeny EPG (`fvRsDomAtt`).',
          a: 'B1-B2: Resolution Immediacy określa, kiedy polityka jest pobierana na przełącznik leaf, a Deployment Immediacy — kiedy trafia do sprzętowego TCAM/ASIC. Szczegóły Senior: Przy `Resolution = On-Demand` i `Deployment = On-Demand` leaf czeka na sąsiedztwo LLDP/CDP (w VMM) oraz aktywny punkt końcowy przed zajęciem TCAM, oszczędzając zasoby na gęstych `N9K-C93180YC-FX3`. Dla serwerów fizycznych lub L3Out bez stałego ARP ustawienie `Pre-Provision` / `Immediate` gwarantuje zaprogramowanie VLAN i reguł przed pierwszym pakietem. Dopytanie: Jakie jest ryzyko użycia `Pre-Provision` wszędzie w fabryce z 40 leafami? Zbędne wyczerpywanie wpisów TCAM i tablic VLAN na przełącznikach bez danych obciążeń.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak inżynier znający Catalyst/NX-OS powinien diagnozować sytuację, w której konfiguracja w GUI APIC została zapisana, ale ruch nie działa?',
          a: 'B1-B2: W przeciwieństwie do CLI Catalyst, które od razu zgłasza błąd składni lub braku celu, APIC akceptuje deklaratywne obiekty i podnosi błąd (fault), dopóki brakuje powiązania. Szczegóły Senior: Najpierw sprawdź `faultInst` (`moquery -c faultInst`) — większość „cichych awarii” wynika z nierozwiązanych wskaźników `fvRs*` lub `infraRs*` (np. brak `fvRsDomAtt` lub VLAN poza `VP-PHYS-STATIC`). Następnie sprawdź model konkretny na `Node 111` przez `show vlan extended` i `show zoning-rule`, aby potwierdzić realizację przez `policyelem`. Dopytanie: Co na APIC odpowiada `show running-config`? Tryb CLI APIC wspiera `show running-config`, lecz autorytatywnym stanem MIT są `moquery` i REST JSON.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ACI zabrania mieszania lokalnego imperatywnego zapisu na przełącznikach z deklaratywną polityką APIC i jak zespoły kontrolują zmiany?',
          a: 'B1-B2: Lokalny zapis na przełącznikach rozsynchronizowałby ASIC z bazą APIC, powodując nieprzewidywalne nadpisania przy odświeżaniu polityk. Szczegóły Senior: `APIC-ALPHA-01/02/03` utrzymuje spójną, rozdzieloną na shardy bazę w całym klastrze; dopuszczenie lokalnych zmian na `Node 111` złamałoby idempotentne uzgadnianie i wycofywanie przez `configRollbackP`. Kontrola zmian opiera się na domenach bezpieczeństwa RBAC w APIC, migawkach `configSnapshot` oraz potokach GitOps (Terraform/Ansible do `/api`). Dopytanie: Jaki jest jedyny wyjątek podczas incydentów P1? Polecenia diagnostyczne wyłącznie do odczytu (`acidiag`, `vsh_lc`), nigdy trwałe zmiany przekazywania.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie zmiany polityki MIT od intencji JSON w APIC do konkretnego actrlRule na leafie',
        objectives: [
          'Zbadać hierarchię MIT w APIC za pomocą `moquery` dla `fvTenant`, `fvAEPg` i `fvRsPathAtt`.',
          'Zweryfikować wpływ Deployment/Resolution Immediacy na konkretne programowanie VLAN i TCAM na `ALPHA-LEAF-101`.'
        ],
        steps: [
          'Wykonaj `moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x query-target=children`, aby obejrzeć obiekty relacji.',
          'Tymczasowo usuń `fvRsDomAtt` na testowym EPG i zaobserwuj natychmiastowe zgłoszenie błędu (`F0467` / `invalid-path`) w `faultInst`.',
          'Przywróć powiązanie domeny i potwierdź automatyczne wyczyszczenie błędu oraz pojawienie się stanu konkretnego na `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-arch-leaf-spine-clos
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-leaf-spine-clos',
    {
      title: 'Топологія ACI Leaf-Spine Clos, ролі апаратних платформ та неблоковане просування',
      designBrief:
        'Спроєктуйте дворівневу фабрику Clos у EuroForge DC-ALPHA з використанням N9K-C93180YC-FX3 для leaf/border leaf та N9K-C9508/9332C для spine, дотримуючись правил зʼєднань і розрахунку підписки каналів.',
      overview:
        'Кожна фабрика Cisco ACI будується за суворою **дворівневою топологією Leaf-Spine Clos**: кожен leaf-комутатор підключається виключно до кожного spine-комутатора, при цьому **leaf ніколи не зʼєднуються безпосередньо з іншими leaf** (як і spine між собою, а сервери не підключаються до портів spine). У `DC-ALPHA` (`Pod 1`) комутатори `ALPHA-LEAF-101..104` (`Node 111..114`) та Border Leaf `ALPHA-BL-105/106` (`Node 115/116`) на базі `N9K-C93180YC-FX3` (`48x 1/10/25G` + `6x 40/100G QSFP28`) підключені до `ALPHA-SPINE-101/102` (`N9K-C9508` або `N9K-C9332C`). Будь-який потік між leaf проходить не більше двох переходів із детермінованою мікросекундною затримкою та ECMP-балансуванням.',
      keyConcepts: [
        {
          term: 'Суворі двочасткові правила каблювання Clos',
          detail: 'В ACI сервери, гіпервізори (`VCENTER-ALPHA-01`), сховища, фаєрволи (`FW-ALPHA-HA`) та WAN-маршрутизатори (`WAN-RTR-01/02`) підключаються лише до **Leaf** (включно з Border Leaf). Помилкове підключення хоста до spine чи прямий кабель між двома leaf порушує виявлення фабрики ACI.'
        },
        {
          term: 'Відсутність фізичного vPC Peer-Link між leaf в ACI',
          detail: 'На відміну від автономного NX-OS vPC, який потребує виділеного `2x100G` peer-link між сусідніми комутаторами, пари ACI vPC (`Node 111/112`) обмінюються станом через фабрику й перенаправляють трафік відмов через spine за допомогою **Anycast VTEP** (`vPC TEP`).'
        },
        {
          term: 'Апаратна роль Leaf: N9K-C93180YC-FX3 CloudScale ASIC',
          detail: '`N9K-C93180YC-FX3` забезпечує `3.6 Tbps` дуплексної комутації, апаратне шифрування `MACsec`, порти `1/10/25G` до серверів і `6x 100G` аплінків (`600 Gbps`). За `48x 25G` (`1200 Gbps`) коефіцієнт підписки становить `2:1`, а за серверних портів `10G` (`480 Gbps`) комутатор працює на **повній лінійній швидкості** (`0.8:1`).'
        },
        {
          term: 'Апаратна роль Spine: модульний N9K-C9508 проти фіксованого N9K-C9332C / 9364C',
          detail: '`ALPHA-SPINE-101/102` виконує роль високошвидкісного VXLAN-транзиту та каталогу COOP. Модульний `N9K-C9508` масштабується на сотні портів `100G/400G` і великі таблиці COOP, тоді як фіксований `N9K-C9332C` (`32x 100G`) забезпечує компактний і енергоефективний транзит для середніх подів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Двочасткова топологія Leaf-Spine Clos у EuroForge DC-ALPHA',
          detail:
            'Фізична матриця Clos у DC-ALPHA Pod 1 (`2x 100G` від кожного Leaf до кожного Spine = `400G` активно на Leaf):\n```\n      [ALPHA-SPINE-101 (N9K-C9508 / 9332C)]        [ALPHA-SPINE-102 (N9K-C9508 / 9332C)]\n         |      |      |      |      |    \\          /    |      |      |      |      |\n     +---+------+------+------+------+-----+--------+-----+------+------+------+------+---+\n     | 2x100G per spine to each leaf (ECMP active-active, NO inter-leaf cables!)         |\n[Leaf 111]  [Leaf 112]  [Leaf 113]  [Leaf 114]       [BL 115]            [BL 116]\n (FX3 vPC)   (FX3 vPC)   (FX3)       (FX3)            (Border Leaf)       (Border Leaf)\n     |           |           |           |                |                   |\n[ESXi / ERP DB]         [App / Web]               [FW-ALPHA-HA]       [WAN-RTR-01/02]\n```\n*Примітка: навіть `APIC-ALPHA-01/02/03` підключаються до даунлінків Leaf 111/112/113 (`10G/25G`), ніколи до портів Spine.*'
        },
        {
          title: 'Сумісність поколінь обладнання та межі масштабування ASIC',
          detail: 'Перше покоління Nexus 9000 (`-E` / Alpine) не підтримувало телеметрію CloudScale `iVXLAN`, `ESG` та апаратний PBR і досягло EoS. EuroForge стандартизується на **CloudScale EX/FX/FX2/FX3/GX** (`N9K-C93180YC-FX3` leaf, лінійні карти `-GX`/`-FX` на spine) для повної підтримки апаратного proxy, `MACsec` та APIC `6.0(x)`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: звірте матрицю сумісності Cisco ACI для APIC `6.0(x)`, узгодьте режими FEC оптичних модулів QSFP28 між leaf і spine та зарезервуйте порти `Eth1/49-54` на `N9K-C93180YC-FX3` для аплінків фабрики. Операційний ризик: пряме зʼєднання двох ACI leaf або підключення сервера в порт spine ламає LLDP-валідацію топології та блокує інтерфейси.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед додаванням нового spine (`ALPHA-SPINE-103`) або заміною аплінк-оптики на `Node 111` переведіть вузол у **Maintenance Mode** (`GIR`) або виведіть лінки з обслуговування в APIC Fabric Policies. У разі помилок CRC або оптичних втрат на новому лінку виведіть вузол із Fabric Membership чи адміністративно вимкніть нову групу портів spine.'
        }
      ],
      cliTitles: [
        'Перевірка сусідства Leaf-Spine Clos, моделей обладнання та ECMP-аплінків (Simulated evidence)',
        'Інспекція лінійних карт Spine і стану фабричних модулів на N9K-C9508 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag fnvread` виводить `Node 111..116` (`role: leaf`, `N9K-C93180YC-FX3`) та `Node 101/102` (`role: spine`, `N9K-C9508`/`N9K-C9332C`) у статусі `active`; `show lldp neighbors` на `Node 111` показує `Eth1/49-50` на `ALPHA-SPINE-101` і `Eth1/51-52` на `ALPHA-SPINE-102` з активними сусідствами `IS-IS` `UP`.',
      comparisonTable: {
        title: 'Порівняння апаратних платформ ACI у EuroForge DC-ALPHA',
        headers: ['Апаратна роль', 'Приклад моделі', 'Основна функція в Clos', 'Ключова архітектурна межа'],
        rows: [
          ['Access Leaf (ToR)', 'N9K-C93180YC-FX3', '48x 1/10/25G до серверів/APIC/ESXi + 6x 100G до spine', 'Виконує TCAM EPG, Anycast GW та локальний/віддалений VTEP'],
          ['Border Leaf', 'N9K-C93180YC-FX3 (BL)', 'Зовнішній край L3Out (`WAN-RTR-01/02`) і фаєрволи (`FW-ALPHA-HA`)', 'Транслює зовнішні VRF/префікси в `sclass`/VNID ACI'],
          ['Модульний Spine', 'N9K-C9508 (EX/FX/GX)', 'Високощільний транзит 100G/400G VXLAN + великий каталог COOP', 'Нуль хост-портів; підключення лише до leaf або IPN'],
          ['Фіксований Spine', 'N9K-C9332C / N9K-C9364C', 'Компактний немодульний 32x/64x 100G Clos транзит і COOP proxy', 'Менше енергоспоживання; фіксована щільність портів на под']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий аплінк Eth1/49 на ALPHA-LEAF-104 (Node 114) залишається у стані down/suspended після помилкового підключення до іншого leaf',
          causes: [
            'Технік каблювання помилково підключив `Node 114` `Eth1/49` до `Node 113` `Eth1/49` замість `ALPHA-SPINE-101`.',
            'Механізм виявлення ACI відхиляє зʼєднання leaf-to-leaf, бо фабричні порти формують IS-IS/LLDP інфра-сусідства лише зі spine.'
          ],
          resolution: [
            'Перегляньте `show lldp neighbors` на `Node 114`, щоб перевірити System Name віддаленого вузла (`ALPHA-LEAF-103` замість `ALPHA-SPINE-101`).',
            'Перекомутуйте `Node 114` `Eth1/49-52` виключно до портів `ALPHA-SPINE-101` і `ALPHA-SPINE-102` та перевірте перехід `show isis adjacency vrf overlay-1` у `UP`.'
          ]
        },
        {
          symptom: 'Реплікація сховища east-west між Node 111 і Node 114 зазнає асиметричних мікровтрат під час обслуговування 100G лінка на SPINE-101',
          causes: [
            'Від `Node 111` було підключено лише один лінк `100G` до `ALPHA-SPINE-101` і один до `ALPHA-SPINE-102` (замість `2x100G` на spine), залишивши лише `100G` під час робіт.',
            'Пікові сплески серверних портів `25G` перевищили деградований `100G` шлях і спричинили tail drops на вихідних чергах фабрики.'
          ],
          resolution: [
            'Перевірте `show interface Eth1/49-54 counters errors` та лічильники скидів черг на `Node 111` під навантаженням.',
            'Забезпечте симетричні аплінки `2x100G` до кожного spine (мінімум `400G` активно на leaf), щоб утримувати підписку в межах норми за відмови одного лінка чи spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco ACI забороняє зʼєднувати leaf-комутатори безпосередньо між собою та підключати сервери до spine?',
          a: 'B1-B2: ACI покладається на чисту дворівневу архітектуру Clos, де leaf обслуговують усі хости й політики, а spine працюють виключно як швидкісний транзит і каталог. Деталі Senior: ASIC на spine у ACI не містять таблиць безпеки `zoning-rule` і не термінують Anycast Gateway (`fvBD`), а виявлення фабрики вимагає суворої пари leaf-spine у LLDP/IS-IS. Зʼєднання leaf-to-leaf зруйнувало б симетрію ECMP і повернуло б проблеми шляхів STP, тим паче ACI vPC працює без фізичного peer-link. Уточнення: Що підключається до spine окрім leaf? Маршрутизатори IPN або ISN у Multi-Pod та Multi-Site.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як ACI реалізує vPC між ALPHA-LEAF-101 і ALPHA-LEAF-102 без виділеного фізичного peer-link?',
          a: 'B1-B2: Листи ACI vPC синхронізують стан через внутрішні канали фабрики, не витрачаючи передні порти на прямий кабель peer-link. Деталі Senior: На `Node 111/112` APIC створює `vpcExplicitProtectionGr`, призначаючи спільний Anycast **vPC TEP** із пулу `10.0.0.0/16`, який анонсується через IS-IS до `ALPHA-SPINE-101/102`. Віддалені leaf інкапсулюють трафік на цей спільний vPC TEP; за обриву плеча на `Node 111` трафік переспрямовується через spine на `Node 112`. Уточнення: Що станеться, якщо `Node 111` втратить усі аплінки до всіх spine? Він ізолюється та гасить локальні порти vPC, запобігаючи split-brain.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Обчисліть коефіцієнт підписки (oversubscription) для N9K-C93180YC-FX3 у DC-ALPHA з 36 активними портами 25G та 4x100G аплінками і поясніть, коли переходити на 6x100G.',
          a: 'B1-B2: За 36 портів по 25G (900 Gbps) і 4x100G аплінків (400 Gbps) підписка становить 2.25:1 і знижується до 1.5:1 при використанні всіх 6x100G аплінків. Деталі Senior: Для типових ВМ `EPG-WEB`/`EPG-APP`, де піки не насичують 25G одночасно, `2.25:1` (`2x100G` на `SPINE-101` + `2x100G` на `SPINE-102`) стійке навіть за обслуговування одного spine (`200G` лишається). Проте для вузлів NVMe/vSAN у `EPG-DB` або щільної реплікації варто підключити всі `6x100G` (`3x100G` на spine) або обрати `N9K-C9336C-FX2`/`GX`. Уточнення: Чи споживає трафік між двома портами одного `Node 111` смугу аплінків? Ні, локальна комутація й маршрутизація замикаються всередині ASIC `Node 111`.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте вибір модульних spine N9K-C9508 проти фіксованих N9K-C9332C для 5-річного росту EuroForge DC-ALPHA Pod 1.',
          a: 'B1-B2: Фіксовані `N9K-C9332C` дешевші й займають менше місця сьогодні, тоді як модульні шасі `N9K-C9508` захищають довгострокове зростання портів і масштаб таблиць фабрики. Деталі Senior: Із `32x 100G` на `N9K-C9332C` (по `2x100G` на leaf) фіксований spine обмежується приблизно 14–16 leaf-комутаторами з урахуванням IPN. Якщо `DC-ALPHA` виросте понад 16 стійок або додасть `400G` GX-вузли й великі таблиці COOP, `N9K-C9508` дає змогу доставити карти `-FX`/`-GX` без перебудови рівня spine. Для подів до 12 стійок пара `N9K-C9332C` забезпечує ідентичний неблокований транзит із меншим CapEx. Уточнення: Чи варто змішувати модульний і фіксований spine в одному поді? Операційно небажано через відмінності лінійних карт і масштабних лімітів.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит топології Clos у EuroForge DC-ALPHA, симетрії spine та підписки каналів',
        objectives: [
          'Перевірити симетричність аплінків усіх leaf у `Pod 1` (`Node 111..116`) до `ALPHA-SPINE-101` та `ALPHA-SPINE-102`.',
          'Розрахувати коефіцієнти підписки `N9K-C93180YC-FX3` за серверних портів `10G` проти `25G`.'
        ],
        steps: [
          'Виконайте `acidiag fnvread` на `APIC-ALPHA-01` і підтвердьте серійні номери, моделі та статус `active` усіх вузлів.',
          'Запустіть `show lldp neighbors` на `Node 111` та `Node 115`, переконавшись у відсутності лінків leaf-to-leaf та симетрії до spine.',
          'Перевірте кількість ECMP-шляхів у `show ip route vrf overlay-1` на `Node 111` до TEP `Node 114`.'
        ]
      }
    },
    {
      title: 'Topologia ACI Leaf-Spine Clos, role platform sprzętowych i nieblokujące przekazywanie',
      designBrief:
        'Zaprojektuj dwuwarstwową fabrykę Clos w EuroForge DC-ALPHA przy użyciu N9K-C93180YC-FX3 jako leaf/border leaf oraz N9K-C9508/9332C jako spine, egzekwując ścisłe zasady okablowania i matematykę oversubscription.',
      overview:
        'Każda fabryka Cisco ACI wymusza ścisłą **dwustopniową topologię Leaf-Spine Clos**: każdy przełącznik leaf łączy się wyłącznie z każdym przełącznikiem spine, a **leafy nigdy nie łączą się bezpośrednio między sobą** (ani spiny ze spinami, ani serwery bezpośrednio ze spinami). W `DC-ALPHA` (`Pod 1`) przełączniki `ALPHA-LEAF-101..104` (`Node 111..114`) oraz Border Leaf `ALPHA-BL-105/106` (`Node 115/116`) na platformie `N9K-C93180YC-FX3` (`48x 1/10/25G` + `6x 40/100G QSFP28`) łączą się z `ALPHA-SPINE-101/102` (`N9K-C9508` lub `N9K-C9332C`). Każdy przepływ między leafami pokonuje najwyżej dwa przeskoki z jednorodnym opóźnieniem mikrosekundowym i równomiernym ECMP.',
      keyConcepts: [
        {
          term: 'Ścisłe dwudzielne zasady okablowania Clos',
          detail: 'W ACI serwery, hiperwizory (`VCENTER-ALPHA-01`), pamięci masowe, zapory (`FW-ALPHA-HA`) i routery WAN (`WAN-RTR-01/02`) podłącza się wyłącznie do przełączników **Leaf** (w tym Border Leaf). Podłączenie hosta do spine lub spięcie dwóch leafów kablem łamie odkrywanie fabryki ACI.'
        },
        {
          term: 'Brak fizycznego vPC Peer-Link między przełącznikami leaf w ACI',
          detail: 'W odróżnieniu od NX-OS Standalone vPC, który wymaga dedykowanego łącza `2x100G` peer-link między sąsiednimi przełącznikami, pary ACI vPC (`Node 111/112`) wymieniają stan przez fabrykę i kierują ruch awaryjny przez warstwę spine przy użyciu **Anycast VTEP** (`vPC TEP`).'
        },
        {
          term: 'Rola sprzętowa Leaf: układ CloudScale ASIC w N9K-C93180YC-FX3',
          detail: '`N9K-C93180YC-FX3` oferuje `3.6 Tbps` przepustowości pełnodupleksowej, sprzętowe szyfrowanie `MACsec`, elastyczne porty `1/10/25G` do serwerów oraz `6x 100G` uplinków (`600 Gbps`). Przy `48x 25G` (`1200 Gbps`) współczynnik oversubscription wynosi `2:1`, natomiast przy portach `10G` (`480 Gbps`) działa **bezblokująco z prędkością łącza** (`0.8:1`).'
        },
        {
          term: 'Rola sprzętowa Spine: modułowy N9K-C9508 vs stały N9K-C9332C / 9364C',
          detail: '`ALPHA-SPINE-101/102` pełni funkcję szybkiego tranzytu VXLAN oraz katalogu COOP. Modułowa obudowa `N9K-C9508` skaluje się do setek portów `100G/400G` i większych tablic COOP, natomiast stały `N9K-C9332C` (`32x 100G`) zapewnia kompaktowy, energooszczędny tranzyt dla średnich podów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwudzielna topologia Leaf-Spine Clos w EuroForge DC-ALPHA',
          detail:
            'Fizyczna matryca Clos w DC-ALPHA Pod 1 (`2x 100G` od każdego Leaf do każdego Spine = `400G` aktywne na Leaf):\n```\n      [ALPHA-SPINE-101 (N9K-C9508 / 9332C)]        [ALPHA-SPINE-102 (N9K-C9508 / 9332C)]\n         |      |      |      |      |    \\          /    |      |      |      |      |\n     +---+------+------+------+------+-----+--------+-----+------+------+------+------+---+\n     | 2x100G per spine to each leaf (ECMP active-active, NO inter-leaf cables!)         |\n[Leaf 111]  [Leaf 112]  [Leaf 113]  [Leaf 114]       [BL 115]            [BL 116]\n (FX3 vPC)   (FX3 vPC)   (FX3)       (FX3)            (Border Leaf)       (Border Leaf)\n     |           |           |           |                |                   |\n[ESXi / ERP DB]         [App / Web]               [FW-ALPHA-HA]       [WAN-RTR-01/02]\n```\n*Uwaga: nawet `APIC-ALPHA-01/02/03` podłącza się do portów serwerowych Leaf 111/112/113 (`10G/25G`), nigdy do portów Spine.*'
        },
        {
          title: 'Zgodność generacji sprzętu i granice skalowania ASIC',
          detail: 'Pierwsza generacja Nexus 9000 (`-E` / Alpine) nie obsługiwała telemetrii CloudScale `iVXLAN`, `ESG` ani sprzętowego PBR i osiągnęła EoS. EuroForge standaryzuje się na układach **CloudScale EX/FX/FX2/FX3/GX** (`N9K-C93180YC-FX3` oraz karty `-GX`/`-FX` w spine), gwarantując sprzętowe proxy, `MACsec` i wsparcie APIC `6.0(x)`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj macierz kompatybilności Cisco ACI dla APIC `6.0(x)`, dopasuj tryby FEC modułów QSFP28 między leaf a spine oraz zarezerwuj porty `Eth1/49-54` na `N9K-C93180YC-FX3` wyłącznie na uplinki fabryki. Ryzyko operacyjne: spięcie dwóch leafów ACI ze sobą lub podłączenie serwera do spine łamie walidację LLDP i powoduje wyłączenie interfejsów lub asymetryczne czarne dziury.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed dodaniem nowego spine (`ALPHA-SPINE-103`) lub wymianą optyki na `Node 111` wprowadź węzeł w **Maintenance Mode** (`GIR`) albo wyprowadź łącza z ruchu w APIC Fabric Policies. W razie błędów CRC lub strat optycznych na nowym łączu wyrejestruj węzeł w Fabric Membership lub wyłącz administracyjnie nową grupę portów spine.'
        }
      ],
      cliTitles: [
        'Weryfikacja sąsiedztwa Leaf-Spine Clos, modeli sprzętu i zdrowia ECMP (Simulated evidence)',
        'Inspekcja kart liniowych Spine i modułów fabrycznych na N9K-C9508 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag fnvread` wymienia `Node 111..116` (`role: leaf`, `N9K-C93180YC-FX3`) oraz `Node 101/102` (`role: spine`, `N9K-C9508`/`N9K-C9332C`) jako `active`; `show lldp neighbors` na `Node 111` pokazuje `Eth1/49-50` do `ALPHA-SPINE-101` i `Eth1/51-52` do `ALPHA-SPINE-102` z sesjami `IS-IS` w stanie `UP`.',
      comparisonTable: {
        title: 'Porównanie platform sprzętowych ACI w EuroForge DC-ALPHA',
        headers: ['Rola sprzętowa', 'Przykładowy model', 'Główna funkcja w Clos', 'Kluczowa granica architektoniczna'],
        rows: [
          ['Access Leaf (ToR)', 'N9K-C93180YC-FX3', '48x 1/10/25G do serwerów/APIC/ESXi + 6x 100G do spine', 'Egzekwuje TCAM EPG, Anycast GW oraz lokalny/zdalny VTEP'],
          ['Border Leaf', 'N9K-C93180YC-FX3 (BL)', 'Brzeg L3Out (`WAN-RTR-01/02`) i zapory (`FW-ALPHA-HA`)', 'Mapuje zewnętrzne VRF/prefiksy na `sclass`/VNID w ACI'],
          ['Modułowy Spine', 'N9K-C9508 (EX/FX/GX)', 'Gęsty tranzyt 100G/400G VXLAN + skalowalny katalog COOP', 'Zero portów hostowych; łączy się tylko z leaf lub IPN'],
          ['Stały Spine', 'N9K-C9332C / N9K-C9364C', 'Kompaktowy tranzyt 32x/64x 100G Clos i proxy COOP', 'Niższy pobór mocy; stała gęstość portów w podzie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo okablowany uplink Eth1/49 na ALPHA-LEAF-104 (Node 114) pozostaje down/suspended po omyłkowym podpięciu do innego leafa',
          causes: [
            'Technik podłączył `Node 114` `Eth1/49` bezpośrednio do `Node 113` `Eth1/49` zamiast do `ALPHA-SPINE-101`.',
            'Mechanizm wykrywania ACI odrzuca połączenia leaf-to-leaf, ponieważ porty fabryczne tworzą sesje IS-IS/LLDP wyłącznie ze spinami.'
          ],
          resolution: [
            'Sprawdź `show lldp neighbors` na `Node 114`, aby potwierdzić zdalną nazwę systemu (`ALPHA-LEAF-103` zamiast `ALPHA-SPINE-101`).',
            'Przepnij `Node 114` `Eth1/49-52` wyłącznie do portów fabrycznych `ALPHA-SPINE-101` i `ALPHA-SPINE-102`, potwierdzając przejście `show isis adjacency vrf overlay-1` w stan `UP`.'
          ]
        },
        {
          symptom: 'Replikacja pamięci masowych east-west między Node 111 a Node 114 doznaje asymetrycznych mikrostrat podczas prac na łączu 100G w SPINE-101',
          causes: [
            'Od `Node 111` podłączono tylko jeden uplink `100G` do `ALPHA-SPINE-101` i jeden do `ALPHA-SPINE-102` (zamiast `2x100G` na spine), pozostawiając `100G` przy awarii/serwisie spine.',
            'Skoki ruchu z portów `25G` przekroczyły zdegradowaną ścieżkę `100G` i wywołały odrzucenia tail-drop w kolejkach fabrycznych.'
          ],
          resolution: [
            'Zweryfikuj `show interface Eth1/49-54 counters errors` oraz liczniki odrzuceń kolejek na `Node 111` pod obciążeniem.',
            'Zapewnij symetryczne uplinki `2x100G` na leaf do każdego spine (minimum `400G` aktywnie), aby utrzymać kontrolowane oversubscription podczas serwisu łącza lub spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco ACI zabrania bezpośredniego łączenia przełączników leaf między sobą oraz podłączania serwerów do spine?',
          a: 'B1-B2: ACI opiera się na czystej dwuwarstwowej architekturze Clos, gdzie leafy obsługują hosty i polityki, a spiny działają wyłącznie jako szybki tranzyt i katalog. Szczegóły Senior: Układy ASIC w spine w ACI nie przechowują wpisów `zoning-rule` TCAM ani nie terminują bram Anycast (`fvBD`), a wykrywanie fabryki wymusza relację leaf-spine w LLDP/IS-IS. Połączenia leaf-to-leaf złamałyby symetrię ECMP i przywróciły złożoność ścieżek STP, podczas gdy ACI vPC działa bez fizycznego peer-linka. Dopytanie: Co oprócz leafów podłącza się do spine? Routery IPN lub ISN w topologiach Multi-Pod i Multi-Site.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób ACI realizuje vPC między ALPHA-LEAF-101 a ALPHA-LEAF-102 bez dedykowanego fizycznego łącza peer-link?',
          a: 'B1-B2: Przełączniki leaf w ACI vPC synchronizują stan przez wewnętrzne kanały fabryki zamiast poświęcać przednie porty na bezpośredni peer-link. Szczegóły Senior: Na `Node 111/112` APIC tworzy `vpcExplicitProtectionGr`, przydzielając wspólny Anycast **vPC TEP** z puli `10.0.0.0/16` ogłaszany przez IS-IS do `ALPHA-SPINE-101/102`. Zdalne leafy enkapsulują pakiety do tego wspólnego vPC TEP; przy awarii nogi na `Node 111` ruch omija usterkę przez spine do `Node 112`. Dopytanie: Co się stanie, gdy `Node 111` straci wszystkie uplinki do wszystkich spine? Zostaje odizolowany i wyłącza lokalne porty vPC, zapobiegając split-brain.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Oblicz współczynnik oversubscription dla N9K-C93180YC-FX3 w DC-ALPHA z 36 aktywnymi portami 25G i 4x100G uplinkami oraz wyjaśnij, kiedy przejść na 6x100G.',
          a: 'B1-B2: Przy 36 portach 25G (900 Gbps) dzielących 4x100G uplinki (400 Gbps) oversubscription wynosi 2.25:1 i spada do 1.5:1 po wykorzystaniu wszystkich 6x100G uplinków. Szczegóły Senior: Dla typowych maszyn `EPG-WEB`/`EPG-APP` `2.25:1` (`2x100G` do `SPINE-101` + `2x100G` do `SPINE-102`) jest odporne, bo awaria jednego spine zostawia `200G`. Jednak dla macierzy NVMe/vSAN w `EPG-DB` lub intensywnej replikacji należy okablować `6x100G` (`3x100G` na spine) albo zastosować `N9K-C9336C-FX2`/`GX`. Dopytanie: Czy ruch między dwoma portami na tym samym `Node 111` zużywa pasmo uplinków spine? Nie, lokalne przełączanie i routing odbywają się wewnątrz ASIC `Node 111`.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj wybór modułowych spine N9K-C9508 vs stałych N9K-C9332C dla 5-letniego rozwoju EuroForge DC-ALPHA Pod 1.',
          a: 'B1-B2: Stałe `N9K-C9332C` są tańsze i oszczędniejsze dziś, podczas gdy modułowe `N9K-C9508` zabezpieczają wieloletni wzrost liczby portów i skali fabryki. Szczegóły Senior: Z `32x 100G` na `N9K-C9332C` (po `2x100G` na leaf) stały spine kończy się przy około 14–16 leafach po odliczeniu portów IPN. Jeśli `DC-ALPHA` przekroczy 16 szaf lub wprowadzi węzły `400G` GX i duże tablice COOP, `N9K-C9508` pozwala dokładać karty `-FX`/`-GX` bez wymiany warstwy spine. W podach do 12 szaf para `N9K-C9332C` daje identyczny nieblokujący tranzyt przy niższym CapEx. Dopytanie: Czy należy mieszać modułowy i stały spine w jednym podzie? Operacyjnie odradzane z uwagi na różnice kart liniowych i limitów skali.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt topologii Clos w EuroForge DC-ALPHA, symetrii spine i współczynników oversubscription',
        objectives: [
          'Zweryfikować symetryczne uplinki każdego leafa w `Pod 1` (`Node 111..116`) do `ALPHA-SPINE-101` i `ALPHA-SPINE-102`.',
          'Obliczyć współczynniki oversubscription dla `N9K-C93180YC-FX3` przy portach serwerowych `10G` vs `25G`.'
        ],
        steps: [
          'Uruchom `acidiag fnvread` na `APIC-ALPHA-01`, potwierdzając numery seryjne, modele i stan `active` wszystkich węzłów.',
          'Wykonaj `show lldp neighbors` na `Node 111` i `Node 115`, potwierdzając brak łączy leaf-to-leaf i symetrię do spine.',
          'Sprawdź liczbę ścieżek ECMP w `show ip route vrf overlay-1` na `Node 111` w kierunku TEP `Node 114`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-arch-fabric-discovery-llp
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-fabric-discovery-llp',
    {
      title: 'Автоматичне виявлення фабрики ACI (LLDP, DHCPv4 Infra VLAN 3967, призначення TEP і реєстрація)',
      designBrief:
        'Простежте точну покрокову послідовність запуску фабрики ACI в DC-ALPHA: початкове налаштування кластера APIC, виявлення лінків LLDP, оренда DHCPv4 TEP через Infra VLAN 3967 та реєстрація Node ID.',
      overview:
        'На відміну від автономних комутаторів Nexus, які налаштовуються по черзі через консоль, фабрика ACI самостійно виявляється й розгортається детермінованою хвилею від `APIC-ALPHA-01/02/03`. Під час первинної ініціалізації APIC інженер задає **Fabric Name**, **Infra VLAN (`3967`)**, **TEP Pool (`10.0.0.0/16`)** і **GIPo (`225.0.0.0/15`)**. Після завантаження `APIC-ALPHA-01` надсилає кадри **LLDP** зі спеціальними TLV фабрики ACI через інтерфейси `25G/10G` на `ALPHA-LEAF-101/102`. Кожен комутатор визначає свою роль, надсилає **DHCPv4**-запити в **Infra VLAN `3967`** для отримання `/32` TEP-адреси від `APIC-ALPHA-01` та очікує реєстрації Node ID у Fabric Membership.',
      keyConcepts: [
        {
          term: 'Крок 1 — Ініціалізація APIC та вибір Infra VLAN 3967',
          detail: 'Під час налаштування APIC (`setup.sh`) `Infra VLAN` (`3967` у `DC-ALPHA`) не повинен перетинатися з жодним продакшн/VMM/L3Out VLAN (`101-120`, `1100-1199`, `3901-3910`). `Infra VLAN 3967` переносить внутрішній DHCP, OpFlex і керуючий трафік VMM та не може бути змінений без перестворення фабрики.'
        },
        {
          term: 'Крок 2 — Хвиля поширення LLDP Fabric TLV',
          detail: 'Безпосередньо підключені leaf-комутатори (`Node 111/112`) виявляють `APIC-ALPHA-01` за організаційними TLV LLDP (`fabric-id`, `infra-vlan`). Після реєстрації `Node 111/112` починають транслювати ACI LLDP TLV вгору по `100G` аплінках до `ALPHA-SPINE-101/102`, які поширюють LLDP вниз до `Node 113..116`.'
        },
        {
          term: 'Крок 3 — Виділення TEP через DHCPv4 та апаратний сертифікат',
          detail: 'Кожен новий комутатор надсилає DHCPv4 Discover у `Infra VLAN 3967` (через `dhcp_relay` на вже зареєстрованих вузлах). `APIC-ALPHA-01` працює як авторитетний DHCP-сервер для `10.0.0.0/16`, призначаючи постійний `/32` TEP за **серійним номером** і вшитим сертифікатом **Cisco SUDI/TPM**.'
        },
        {
          term: 'Крок 4 — Реєстрація Fabric Membership та синхронізація політик',
          detail: 'Виявлення безпечно зупиняється в стані `discovering`, доки адміністратор не привʼяже серійний номер до **Pod ID** (`Pod 1`), **Node ID** (`111..116`, `101/102`) та **Node Name** (`ALPHA-LEAF-101`). Після цього вузол переходить у `active`, отримує остаточний TEP і запускає IS-IS/COOP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Послідовність виявлення фабрики ACI (хвиля поширення від APIC-ALPHA-01)',
          detail:
            'Покрокова хвиля виявлення в EuroForge `DC-ALPHA`:\n```\n1. [APIC-ALPHA-01] ---(LLDP TLV: Infra VLAN 3967)---> [ALPHA-LEAF-101 (Serial FDO...)]\n2. [ALPHA-LEAF-101] --(DHCP Discover in VLAN 3967)--> [APIC-ALPHA-01 DHCP Server]\n3. Admin registers Serial -> Pod 1, Node 111, Name ALPHA-LEAF-101 (Assigned TEP 10.0.x.x)\n4. [ALPHA-LEAF-101] --(LLDP + DHCP Relay)-----------> [ALPHA-SPINE-101/102] (Register Node 101/102)\n5. [ALPHA-SPINE-101] --(LLDP + DHCP Relay)----------> [Node 113..116] -> Register -> Active Clos\n6. [APIC-ALPHA-02/03] join Cluster Quorum (3/3) via Infra VLAN 3967 over Leaf 112/113\n```'
        },
        {
          title: 'Перевірка режиму завантаження комутатора та вимога чистого стану',
          detail: 'Комутатори із заводу або після конвертації з NX-OS Standalone беруть участь у виявленні ACI лише з образом **ACI-mode** (`aci-n9000-dk9...`) та чистою конфігурацією (`setup-clean-config.sh`). Комутатор зі старим `startup-config` NX-OS або чужим `infra-vlan` мовчки ігноруватиме LLDP TLV від `APIC-ALPHA-01`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що `Infra VLAN 3967` відсутній на всіх зовнішніх транках Catalyst/Nexus, перевірте CIMC/OOB `APIC-ALPHA-01` (`10.250.0.11/24`) та однакові версії ПЗ на `APIC-ALPHA-01/02/03` до створення кластера. Операційний ризик: помилковий пул TEP (`10.0.0.0/16`, що перетинається з корпоративним WAN) або колізія `Infra VLAN 3967` на зовнішньому транку потребує повного стирання фабрики (`acidiag touch clean`).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо новий leaf (`Node 114`) під час вводу в експлуатацію випадково зареєстровано з хибним `Node ID` або `Pod ID`, виконайте `Decommission` та **Remove From Controller** у Fabric Membership (щоб чисто скинути локальний стан комутатора), дочекайтеся очищення запису в `acidiag fnvread` і перереєструйте вузол із правильним `Pod 1` / `Node 114`.'
        }
      ],
      cliTitles: [
        'Перевірка виявлення фабрики, оренд DHCP і кворуму кластера на APIC-ALPHA-01 (Simulated evidence)',
        'Діагностика LLDP Infra discovery та чистого стану на консолі leaf-комутатора (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` показує всі 3 APIC (`1`, `2`, `3`) у кворумі `active` / `fully-fit`; `acidiag fnvread` відображає `Node 101/102` і `Node 111..116` зі статусом `active` та `/32` адресами в `10.0.0.0/16`; `dhcpLease` підтверджує активні оренди в Infra VLAN `3967`.',
      comparisonTable: {
        title: 'Етапи виявлення фабрики та відповідальність компонентів ACI',
        headers: ['Фаза виявлення', 'Протокол / Механізм', 'Відповідальний компонент', 'Індикатор збою'],
        rows: [
          ['1. Ініціалізація APIC', 'Майстер запуску (`Infra VLAN 3967`, `10.0.0.0/16`)', 'APIC-ALPHA-01', 'Невідповідність кластера / `avread` не `fully-fit`'],
          ['2. Пошук сусідів', 'Організаційні TLV LLDP фабрики', 'Leaf -> Spine -> Leaf', 'Відсутнє сусідство LLDP або образ NX-OS замість ACI'],
          ['3. Оренда TEP', 'DHCPv4 Discover/Offer у VLAN 3967', 'APIC DHCP + Relay на Spine/Leaf', 'Вузол застряг у `unknown` / немає `dhcpLease`'],
          ['4. Реєстрація', 'Привʼязка Serial -> Pod/Node ID (`fabricNodeIdentP`)', 'Адмін / Auto-Node-ID політика', 'Вузол лишається `discovered` замість `active`'],
          ['5. Кворум кластера', 'Виявлення APIC/AV через Infra VLAN 3967', 'APIC-ALPHA-02 і 03', 'Контролер не приєднується (`data-layer` розбіжність)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-LEAF-103 (Node 113) не зʼявляється в APIC Fabric Membership після підключення Eth1/49-50 до ALPHA-SPINE-101',
          causes: [
            '`ALPHA-SPINE-101` ще не зареєстрований (`active`) у Fabric Membership, тому LLDP TLV і DHCP relay не доходять до `Node 113`.',
            '`Node 113` завантажився в образі NX-OS Standalone замість ACI-mode або зберіг старий `infra-vlan` з попередньої лабораторії.'
          ],
          resolution: [
            'Переконайтеся, що `ALPHA-SPINE-101` має статус `active` у `acidiag fnvread` перед очікуванням нижніх leaf-вузлів.',
            'Підключіться по консолі до `Node 113`, перевірте образ ACI (`show version`) і виконайте `setup-clean-config.sh` + `reload` за наявності старого стану.'
          ]
        },
        {
          symptom: 'APIC-ALPHA-02 не приєднується до кворуму кластера APIC-ALPHA-01 (`acidiag avread` показує 1/3 fit)',
          causes: [
            '`APIC-ALPHA-02` ініціалізовано з іншим `Fabric Name`, `Infra VLAN` (`3966` замість `3967`) або `Cluster Size` (`1` замість `3`).',
            'Leaf-порти підключення `APIC-ALPHA-02` ще не активні або працює лише один фізичний лінк без активного бонду.'
          ],
          resolution: [
            'Перевірте, чи підключений `APIC-ALPHA-02` до вже `active` leaf (`Node 112`), і виконайте `acidiag verifyapic` на `APIC-ALPHA-02`.',
            'Якщо параметри запуску (`Fabric Name`, `Infra VLAN 3967`, `TEP Pool 10.0.0.0/16`) різняться, очистіть `APIC-ALPHA-02` (`acidiag touch clean` + `reboot`) і введіть ідентичні параметри.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не можна змінити Infra VLAN (3967) або TEP Pool (10.0.0.0/16) на робочій фабриці без переривання сервісу?',
          a: 'B1-B2: Infra VLAN і пул TEP закладені в базовий запуск кластера APIC та всі інтерфейси overlay комутаторів, тому їхня зміна потребує перебудови фабрики. Деталі Senior: В EuroForge `DC-ALPHA` `Infra VLAN 3967` обслуговує звʼязок кластера APIC, DHCP TEP, OpFlex і керування VMM, а `10.0.0.0/16` адресує loopback і VTEP у `overlay-1` на `Node 101..116`. Оскільки ці параметри задаються на етапі bootstrap, конфлікт із кампусною `10.0.0.0/16` вимагає повного скидання (`acidiag touch clean`). Уточнення: Як уникнути перетину TEP у Multi-Pod/Multi-Site? Виділяти окремі пули на под (`10.0.0.0/16` у `Pod 1`, `10.1.0.0/16` у `Pod 2`, `10.2.0.0/16` у `DR-GAMMA`).',
          difficulty: 'Foundation'
        },
        {
          q: 'У якому точному фізичному порядку ACI виявляє комутатори, якщо APIC-ALPHA-01 підключено лише до ALPHA-LEAF-101?',
          a: 'B1-B2: Виявлення поширюється крок за кроком назовні: спершу APIC знаходить Leaf 101, потім Leaf 101 знаходить Spines, а Spines — решту Leaves. Деталі Senior: Поки `ALPHA-LEAF-101` (`Node 111`) не отримає DHCP-адресу в `10.0.0.0/16` і не буде зареєстрований у Fabric Membership, він не ретранслює DHCP та не шле ACI LLDP TLV у бік `ALPHA-SPINE-101/102`. Лише після переходу `Node 101/102` у `active` зʼявляються `Node 112..116`. Уточнення: Чому `APIC-ALPHA-02` і `03` підключають до різних leaf (`Node 112` і `113`)? Щоб відмова одного leaf не ізолювала два контролери та не зламала кворум `2 з 3`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яку роль відіграють апаратні сертифікати TPM/SUDI під час реєстрації комутатора ACI та що ламається при розбіжності часу чи сертифікатів?',
          a: 'B1-B2: Комутатори автентифікуються перед APIC за допомогою заводських апаратних сертифікатів, щоб неавторизовані пристрої не могли приєднатися до фабрики. Деталі Senior: Кожен Nexus 9000 надає серійний номер та сертифікат X.509 SUDI під час DHCP/SSL-онбордингу. Якщо `APIC-ALPHA-01` має застарілу прошивку без нових кореневих CA Cisco або збій NTP зсуває час поза вікно валідності сертифіката нового `FX3`, реєстрація зависає з помилкою перевірки сертифіката. Уточнення: Які команди перевіряють ідентичність кластера й вузлів? `acidiag avread` для APIC та `acidiag fnvread` / `moquery -c fabricNodeIdentP` для комутаторів.',
          difficulty: 'Senior'
        },
        {
          q: 'Мережевий інженер пропонує повторно використати VLAN 3967 на зовнішньому транку Catalyst 9500 до ALPHA-BL-105 для SVI L3Out. Відхиліть це та поясніть наслідки.',
          a: 'B1-B2: Використання ACI Infra VLAN на зовнішніх портах створює серйозний ризик витоку внутрішнього control plane та нестабільності фабрики, тому пропозицію треба відхилити. Деталі Senior: `VLAN 3967` зарезервований по всій `DC-ALPHA` (`overlay-1`, OpFlex, VMM infra); APIC блокує статичні привʼязки користувацьких EPG або стандартних L3Out із цим VLAN (за винятком спеціалізованих сценаріїв `Infra L3Out` на кшталт Multi-Pod/Golf). На `ALPHA-BL-105/106` лінки L3Out WAN мають брати виділений пул `VP-L3OUT-STATIC` (`vlan 3901-3910`). Уточнення: Що робити, якщо зовнішня мережа вже зайняла VLAN `3967` до запуску ACI? Обрати вільний зарезервований VLAN на етапі Day-0 bootstrap APIC.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування виявлення LLDP і DHCPv4 Infra VLAN 3967 під час реєстрації leaf',
        objectives: [
          'Проаналізувати `acidiag avread` і `acidiag fnvread`, зіставивши серійні номери з Node ID та `/32` TEP.',
          'Простежити порядок залежностей: `APIC-ALPHA-01` -> Leaf `111` -> Spine `101` -> Leaf `113` -> `APIC-ALPHA-02/03`.'
        ],
        steps: [
          'Виконайте `acidiag avread` на `APIC-ALPHA-01` і перевірте стан здоровʼя `APIC ID 1, 2, 3`.',
          'Зробіть запит `moquery -c fabricNodeIdentP` та `moquery -c dhcpLease` для зіставлення `Node 101..116` із адресами в `10.0.0.0/16`.',
          'Пройдіть процедуру заміни вузла: `Decommission` -> очищення стану -> повторна реєстрація.'
        ]
      }
    },
    {
      title: 'Automatyczne wykrywanie fabryki ACI (LLDP, DHCPv4 Infra VLAN 3967, przydział TEP i rejestracja)',
      designBrief:
        'Prześledź dokładną sekwencję uruchamiania fabryki ACI w DC-ALPHA: inicjalizację klastra APIC, odkrywanie łączy LLDP, dzierżawę DHCPv4 TEP w Infra VLAN 3967 oraz rejestrację Node ID.',
      overview:
        'W przeciwieństwie do autonomicznych przełączników Nexus konfigurowanych pojedynczo przez konsolę, fabryka ACI odkrywa się i inicjuje automatycznie deterministyczną falą wychodzącą z `APIC-ALPHA-01/02/03`. Podczas startu APIC inżynier definiuje **Fabric Name**, **Infra VLAN (`3967`)**, **TEP Pool (`10.0.0.0/16`)** i **GIPo (`225.0.0.0/15`)**. Po uruchomieniu `APIC-ALPHA-01` rozsyła ramki **LLDP** ze specyficznymi TLV fabryki ACI przez interfejsy `25G/10G` do `ALPHA-LEAF-101/102`. Każdy przełącznik rozpoznaje swoją rolę, wysyła żądanie **DHCPv4** w **Infra VLAN `3967`**, aby uzyskać adres `/32` TEP od `APIC-ALPHA-01`, i oczekuje na jawną rejestrację Node ID w Fabric Membership.',
      keyConcepts: [
        {
          term: 'Krok 1 — Bootstrap APIC i dobór Infra VLAN 3967',
          detail: 'Podczas konfiguracji APIC (`setup.sh`) `Infra VLAN` (`3967` w `DC-ALPHA`) nie może pokrywać się z żadnym VLAN-em produkcyjnym/VMM/L3Out (`101-120`, `1100-1199`, `3901-3910`). `Infra VLAN 3967` przenosi wewnętrzny ruch DHCP, OpFlex i sterowania VMM i nie można go zmienić bez przebudowy fabryki.'
        },
        {
          term: 'Krok 2 — Fala propagacji LLDP Fabric TLV',
          detail: 'Bezpośrednio podłączone leafy (`Node 111/112`) wykrywają `APIC-ALPHA-01` dzięki organizacyjnym TLV LLDP (`fabric-id`, `infra-vlan`). Po rejestracji `Node 111/112` wysyłają ACI LLDP TLV w górę łączy `100G` do `ALPHA-SPINE-101/102`, które przekazują LLDP w dół do `Node 113..116`.'
        },
        {
          term: 'Krok 3 — Przydział TEP przez DHCPv4 i tożsamość certyfikatu',
          detail: 'Każdy nieskonfigurowany przełącznik wysyła DHCPv4 Discover w `Infra VLAN 3967` (z pomocą `dhcp_relay` na zarejestrowanych węzłach). `APIC-ALPHA-01` działa jako autorytatywny serwer DHCP dla `10.0.0.0/16`, przypisując trwały `/32` TEP do **numeru seryjnego** i fabrycznego certyfikatu **Cisco SUDI/TPM**.'
        },
        {
          term: 'Krok 4 — Rejestracja Fabric Membership i synchronizacja polityk',
          detail: 'Wykrywanie bezpiecznie zatrzymuje się w stanie `discovering`, dopóki administrator nie przypisze numeru seryjnego do **Pod ID** (`Pod 1`), **Node ID** (`111..116`, `101/102`) i **Node Name** (`ALPHA-LEAF-101`). Następnie APIC przełącza węzeł w stan `active` i uruchamia IS-IS/COOP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sekwencja odkrywania fabryki ACI (fala propagacji od APIC-ALPHA-01)',
          detail:
            'Krok po kroku w EuroForge `DC-ALPHA`:\n```\n1. [APIC-ALPHA-01] ---(LLDP TLV: Infra VLAN 3967)---> [ALPHA-LEAF-101 (Serial FDO...)]\n2. [ALPHA-LEAF-101] --(DHCP Discover in VLAN 3967)--> [APIC-ALPHA-01 DHCP Server]\n3. Admin registers Serial -> Pod 1, Node 111, Name ALPHA-LEAF-101 (Assigned TEP 10.0.x.x)\n4. [ALPHA-LEAF-101] --(LLDP + DHCP Relay)-----------> [ALPHA-SPINE-101/102] (Register Node 101/102)\n5. [ALPHA-SPINE-101] --(LLDP + DHCP Relay)----------> [Node 113..116] -> Register -> Active Clos\n6. [APIC-ALPHA-02/03] join Cluster Quorum (3/3) via Infra VLAN 3967 over Leaf 112/113\n```'
        },
        {
          title: 'Weryfikacja trybu startowego przełącznika i wymóg czystego stanu',
          detail: 'Przełączniki fabryczne lub konwertowane z NX-OS Standalone uczestniczą w odkrywaniu ACI wyłącznie z obrazem **ACI-mode** (`aci-n9000-dk9...`) i czystą konfiguracją (`setup-clean-config.sh`). Przełącznik ze starym `startup-config` NX-OS lub innym `infra-vlan` zignoruje ramki LLDP TLV z `APIC-ALPHA-01`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: upewnij się, że `Infra VLAN 3967` nie występuje na żadnym zewnętrznym trunku Catalyst/Nexus, sprawdź CIMC/OOB `APIC-ALPHA-01` (`10.250.0.11/24`) oraz identyczne wersje oprogramowania na `APIC-ALPHA-01/02/03` przed utworzeniem klastra. Ryzyko operacyjne: błędna pula TEP (`10.0.0.0/16` kolidująca z WAN) lub kolizja `Infra VLAN 3967` na trunku wymaga całkowitego wyczyszczenia fabryki (`acidiag touch clean`).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeżeli nowy leaf (`Node 114`) podczas wdrożenia zostanie omyłkowo zarejestrowany ze złym `Node ID` lub `Pod ID`, wykonaj `Decommission` i **Remove From Controller** w Fabric Membership (aby czysto zresetować lokalny stan przełącznika), poczekaj na zniknięcie wpisu w `acidiag fnvread` i zarejestruj go ponownie z właściwym `Pod 1` / `Node 114`.'
        }
      ],
      cliTitles: [
        'Weryfikacja odkrywania fabryki, dzierżaw DHCP i kworum klastra na APIC-ALPHA-01 (Simulated evidence)',
        'Diagnostyka LLDP Infra discovery i czystego stanu na konsoli przełącznika leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` wykazuje wszystkie 3 kontrolery APIC (`1`, `2`, `3`) w kworum `active` / `fully-fit`; `acidiag fnvread` pokazuje `Node 101/102` oraz `Node 111..116` w stanie `active` z adresami `/32` z puli `10.0.0.0/16`; `dhcpLease` potwierdza aktywne dzierżawy w Infra VLAN `3967`.',
      comparisonTable: {
        title: 'Sekwencja odkrywania fabryki i odpowiedzialność komponentów ACI',
        headers: ['Faza odkrywania', 'Protokół / Mechanizm', 'Odpowiedzialny komponent', 'Objaw awarii'],
        rows: [
          ['1. Inicjalizacja APIC', 'Skrypt startowy (`Infra VLAN 3967`, `10.0.0.0/16`)', 'APIC-ALPHA-01', 'Niezgodność klastra / `avread` brak `fully-fit`'],
          ['2. Wykrywanie sąsiadów', 'Organizacyjne TLV LLDP fabryki', 'Leaf -> Spine -> Leaf', 'Brak sąsiedztwa LLDP lub obraz NX-OS zamiast ACI'],
          ['3. Dzierżawa TEP', 'DHCPv4 Discover/Offer w VLAN 3967', 'APIC DHCP + Relay na Spine/Leaf', 'Węzeł w stanie `unknown` / brak `dhcpLease`'],
          ['4. Rejestracja', 'Powiązanie Serial -> Pod/Node ID (`fabricNodeIdentP`)', 'Administrator / Auto-Node-ID', 'Węzeł zatrzymany w `discovered` zamiast `active`'],
          ['5. Kworum klastra', 'Odkrywanie APIC/AV przez Infra VLAN 3967', 'APIC-ALPHA-02 i 03', 'Kontroler nie dołącza (`data-layer` rozbieżny)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-LEAF-103 (Node 113) nie pojawia się w APIC Fabric Membership po podpięciu Eth1/49-50 do ALPHA-SPINE-101',
          causes: [
            '`ALPHA-SPINE-101` nie został jeszcze zarejestrowany (`active`) w Fabric Membership, przez co LLDP TLV i DHCP relay nie docierają do `Node 113`.',
            '`Node 113` uruchomił się w obrazie NX-OS Standalone zamiast ACI-mode albo zachował stary `infra-vlan` z poprzedniego laboratorium.'
          ],
          resolution: [
            'Upewnij się, że `ALPHA-SPINE-101` ma status `active` w `acidiag fnvread` przed oczekiwaniem na podłączone poniżej leafy.',
            'Zaloguj się przez konsolę do `Node 113`, zweryfikuj tryb ACI w `show version` i uruchom `setup-clean-config.sh` + `reload`, jeśli pozostał stary stan.'
          ]
        },
        {
          symptom: 'APIC-ALPHA-02 nie dołącza do kworum klastra APIC-ALPHA-01 (`acidiag avread` pokazuje 1/3 fit)',
          causes: [
            '`APIC-ALPHA-02` został uruchomiony z inną nazwą `Fabric Name`, `Infra VLAN` (`3966` zamiast `3967`) lub `Cluster Size` (`1` zamiast `3`).',
            'Porty leafa obsługujące `APIC-ALPHA-02` nie są jeszcze aktywne lub działa tylko jedno fizyczne łącze bez aktywnego zespołu.'
          ],
          resolution: [
            'Sprawdź, czy `APIC-ALPHA-02` jest podłączony do aktywnego już leafa (`Node 112`), i uruchom `acidiag verifyapic` na `APIC-ALPHA-02`.',
            'Jeśli parametry startowe (`Fabric Name`, `Infra VLAN 3967`, `TEP Pool 10.0.0.0/16`) różnią się, wyczyść `APIC-ALPHA-02` (`acidiag touch clean` + `reboot`) i wpisz identyczne wartości.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nie można zmienić Infra VLAN (3967) ani puli TEP (10.0.0.0/16) na działającej fabryce produkcyjnej bez przestoju?',
          a: 'B1-B2: Infra VLAN i pula TEP są wbudowane w konfigurację startową klastra APIC oraz interfejsy overlay wszystkich przełączników, więc ich zmiana wymaga odbudowy fabryki. Szczegóły Senior: W EuroForge `DC-ALPHA` `Infra VLAN 3967` spina komunikację klastra APIC, DHCP TEP, OpFlex i sterowanie VMM, a `10.0.0.0/16` adresuje interfejsy `overlay-1` i VTEP na `Node 101..116`. Ponieważ parametry te należą do bootstrapu, kolizja z siecią kampusową `10.0.0.0/16` wymusza pełne czyszczenie (`acidiag touch clean`). Dopytanie: Jak uniknąć kolizji TEP w Multi-Pod lub Multi-Site? Przydzielać rozłączne pule na pod (`10.0.0.0/16` w `Pod 1`, `10.1.0.0/16` w `Pod 2`, `10.2.0.0/16` w `DR-GAMMA`).',
          difficulty: 'Foundation'
        },
        {
          q: 'W jakiej dokładnej kolejności fizycznej ACI odkrywa przełączniki, jeśli APIC-ALPHA-01 jest podłączony wyłącznie do ALPHA-LEAF-101?',
          a: 'B1-B2: Odkrywanie rozchodzi się na zewnątrz skok po skoku: najpierw APIC wykrywa Leaf 101, następnie Leaf 101 wykrywa Spiny, a Spiny wykrywają pozostałe Leafy. Szczegóły Senior: Dopóki `ALPHA-LEAF-101` (`Node 111`) nie dostanie dzierżawy DHCP w `10.0.0.0/16` i nie zostanie zarejestrowany w Fabric Membership, nie przekazuje dalej DHCP ani nie wysyła ACI LLDP TLV do `ALPHA-SPINE-101/102`. Dopiero gdy `Node 101/102` staną się `active`, pojawiają się `Node 112..116`. Dopytanie: Dlaczego `APIC-ALPHA-02` i `03` łączy się do różnych leafów (`Node 112` i `113`)? Aby awaria jednego leafa nie odcięła dwóch kontrolerów i nie złamała kworum `2 z 3`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaką rolę pełnią sprzętowe certyfikaty TPM/SUDI podczas rejestracji przełącznika ACI i co przestaje działać przy niezgodności czasu lub certyfikatów?',
          a: 'B1-B2: Przełączniki uwierzytelniają się wobec APIC fabrycznymi certyfikatami sprzętowymi, aby nieuprawnione urządzenia nie mogły wejść do fabryki. Szczegóły Senior: Każdy Nexus 9000 przedstawia numer seryjny oraz certyfikat X.509 SUDI podczas onboardingu DHCP/SSL. Jeśli `APIC-ALPHA-01` ma starsze oprogramowanie bez nowych głównych urzędów CA Cisco lub błąd NTP przesunie zegar poza ważność certyfikatu nowego `FX3`, rejestracja zatrzymuje się na błędzie weryfikacji certyfikatu. Dopytanie: Jakie polecenia APIC sprawdzają tożsamość klastra i węzłów? `acidiag avread` dla APIC oraz `acidiag fnvread` / `moquery -c fabricNodeIdentP` dla przełączników.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier sieciowy proponuje ponowne użycie VLAN 3967 na zewnętrznym trunku Catalyst 9500 do ALPHA-BL-105 dla SVI L3Out. Odrzuć ten pomysł i wyjaśnij skutki.',
          a: 'B1-B2: Użycie ACI Infra VLAN na portach zewnętrznych stwarza poważne ryzyko wycieku wewnętrznej płaszczyzny sterowania i niestabilności fabryki, więc musi zostać odrzucone. Szczegóły Senior: `VLAN 3967` jest zarezerwowany wewnętrznie w całej `DC-ALPHA` (`overlay-1`, OpFlex, VMM infra); APIC blokuje statyczne powiązania klienckich EPG i zwykłych L3Out z tym VLAN-em (poza wyspecjalizowanymi scenariuszami `Infra L3Out` w Multi-Pod/Golf). Na `ALPHA-BL-105/106` łącza L3Out WAN muszą korzystać z puli `VP-L3OUT-STATIC` (`vlan 3901-3910`). Dopytanie: Co zrobić, jeśli zewnętrzna sieć zajęła VLAN `3967` przed wdrożeniem ACI? Wybrać inny wolny VLAN podczas konfiguracji Day-0 APIC.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie odkrywania LLDP i DHCPv4 Infra VLAN 3967 podczas rejestracji leafa',
        objectives: [
          'Przeanalizować wyniki `acidiag avread` i `acidiag fnvread`, mapując numery seryjne na Node ID oraz `/32` TEP.',
          'Prześledzić kolejność zależności: `APIC-ALPHA-01` -> Leaf `111` -> Spine `101` -> Leaf `113` -> `APIC-ALPHA-02/03`.'
        ],
        steps: [
          'Uruchom `acidiag avread` na `APIC-ALPHA-01` i zweryfikuj stany zdrowia `APIC ID 1, 2, 3`.',
          'Odpytaj `moquery -c fabricNodeIdentP` oraz `moquery -c dhcpLease`, dopasowując `Node 101..116` do adresów w `10.0.0.0/16`.',
          'Prześledź procedurę wymiany węzła: `Decommission` -> czyszczenie stanu -> ponowna rejestracja.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-arch-infra-addressing-teps
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-infra-addressing-teps',
    {
      title: 'Інфраструктурна адресація фабрики, пули TEP (10.0.0.0/16), Anycast VTEP та мультикаст GIPo',
      designBrief:
        'Проаналізуйте інфраструктурну адресацію overlay-1 у EuroForge DC-ALPHA/DC-BETA/DR-GAMMA, охоплюючи PTEP, vPC Anycast VTEP, Spine Proxy Anycast VTEP та дерева мультикасту GIPo для BUM-трафіку.',
      overview:
        'Кожен пакет, що проходить внутрішньою фабрикою Cisco ACI, рухається всередині тунелю **iVXLAN** у внутрішньому underlay VRF **`overlay-1`**. Для маршрутизації цих тунелів без втручання в IP-простір тенантів APIC виділяє адреси з **пулу TEP** поду (`10.0.0.0/16` у `DC-ALPHA` Pod 1, `10.1.0.0/16` у `DC-BETA` Pod 2, `10.2.0.0/16` у `DR-GAMMA`). Замість єдиного IP на комутатор ACI застосовує **кілька спеціалізованих VTEP** — фізичний TEP (**PTEP**), **vPC Anycast VTEP** і **Spine Proxy Anycast VTEP** — у парі з мультикаст-деревами **Group IP Outer (GIPo)** (`225.0.0.0/15`) в `overlay-1` для ефективної реплікації BUM-кадрів Bridge Domain.',
      keyConcepts: [
        {
          term: 'Фізичний TEP (PTEP) та планування розміру пулу TEP поду',
          detail: 'Кожен leaf і spine отримує унікальний `/32` **Physical TEP (PTEP)** із `10.0.0.0/16` у `overlay-1` для маршрутизації IS-IS, інкапсуляції одиночних хостів і звʼязку з APIC. Cisco вимагає щонайменше `/22` (рекомендовано `/16`) на под, щоб APIC, комутатори, пари vPC і розширення Multi-Pod ніколи не вичерпали адреси.'
        },
        {
          term: 'vPC Anycast VTEP для серверів із подвійним підключенням',
          detail: 'Коли `ALPHA-LEAF-101` (`Node 111`) і `ALPHA-LEAF-102` (`Node 112`) утворюють домен vPC для `ERP DB` або ESXi (`VCENTER-ALPHA-01`), APIC виділяє **спільний Anycast vPC VTEP** на обох комутаторах. Віддалені leaf вивчають MAC/IP за цим єдиним vPC VTEP, що дає ECMP через spine без стрибків MAC.'
        },
        {
          term: 'Spine Proxy Anycast VTEP (апаратний Proxy для Unknown Unicast)',
          detail: 'Усі spine (`ALPHA-SPINE-101/102`) поділяють спільний **Spine Proxy Anycast VTEP** (окремий для IPv4, IPv6 і MAC). Коли в `BD-WEB-101` увімкнено `unk-ucast = proxy`, leaf без запису одержувача надсилає кадр на Spine Proxy Anycast VTEP; spine знаходить потрібний leaf у COOP і переінкапсулює трафік.'
        },
        {
          term: 'Дерева мультикасту GIPo (225.0.0.0/15) для BUM-трафіку',
          detail: 'Кожен Bridge Domain (`BD-WEB-101`, `BD-APP-102`) отримує адресу **Group IP Outer (GIPo)** із `225.0.0.0/15` усередині `overlay-1` (незалежно від тенантного мультикасту). Використовуючи дерева **FTag** від spine, ACI реплікує ARP/BUM лише на зацікавлені leaf або пригнічує ARP через COOP при `arp-flood=off`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура адресації TEP та GIPo у EuroForge overlay-1',
          detail:
            'Модель VTEP та мультикаст-інкапсуляції в `DC-ALPHA` (`Pod 1`, `10.0.0.0/16`):\n```\n  PTEP (Node 111): 10.0.16.64/32  <-- Single-homed hosts & management\n  PTEP (Node 112): 10.0.16.65/32\n  vPC VTEP (111+112): 10.0.16.66/32 <-- Dual-homed ESXi / ERP DB (Active-Active ECMP)\n  Spine Proxy Anycast VTEP: 10.0.0.32/32 <-- Unknown Unicast Hardware Proxy (COOP lookup)\n  BD-WEB-101 GIPo: 225.0.x.x <-- FTag Multi-destination BUM Tree in overlay-1\n```\n*Усі адреси TEP і GIPo існують суворо у VRF `overlay-1` і ніколи не потрапляють до `VRF-PROD` чи `VRF-DEV`.*'
        },
        {
          title: 'Чому неперетинні пули TEP обовʼязкові між подами та сайтами',
          detail: 'У EuroForge Multi-Pod (`DC-ALPHA` Pod 1 `10.0.0.0/16`, `DC-BETA` Pod 2 `10.1.0.0/16`) та Multi-Site (`DR-GAMMA` Site 3 `10.2.0.0/16`) leaf одного поду інкапсулюють напряму до TEP іншого поду через IPN (або до BGW TEP через ISN). Збіг `10.0.0.0/16` у двох подах миттєво зруйнував би маршрутизацію VXLAN, так само як перетин із WAN чи OOB (`10.250.0.0/24`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: зарезервуйте `10.0.0.0/16` (`DC-ALPHA`), `10.1.0.0/16` (`DC-BETA`) та `10.2.0.0/16` (`DR-GAMMA`) у корпоративному IPAM і перевірте підтримку PIM BiDir для `225.0.0.0/15` на IPN-маршрутизаторах для Multi-Pod. Операційний ризик: вичерпання малого пулу `/23` під час додавання leaf або витік `10.0.0.0/16` в `L3OUT-WAN-BGP` (`WAN-RTR-01/02`) блокує масштабування й спричиняє конфлікти маршрутів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: ніколи не змінюйте пул TEP на живому поді без перестворення. Перед активацією Multi-Pod або зміною режиму BUM (`arp-flood` / `unk-ucast`) на `BD-WEB-101` зафіксуйте `show ip route vrf overlay-1` та стан `fvBD`. Якщо після перемикання BD у `flood` виникають сплески мультикасту GIPo, поверніть `unkMacUcastAct` у `proxy` та `arpFlood` у `no` в APIC.'
        }
      ],
      cliTitles: [
        'Інспекція фізичного TEP, vPC Anycast VTEP та Spine Proxy VTEP в overlay-1 (Simulated evidence)',
        'Перевірка мультикаст-групи GIPo Bridge Domain та дерева FTag (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface brief vrf overlay-1` на `Node 111` показує власний `10.0.x.x/32` PTEP і спільний vPC Anycast VTEP; `show isis dteps vrf overlay-1` виводить усі доступні PTEP, vPC TEP і Spine Proxy Anycast VTEP у `Pod 1`; `l2BD` підтверджує групу GIPo `225.0.x.x` (`bcastP`) для `BD-WEB-101`.',
      comparisonTable: {
        title: 'Типи VTEP та області адресації в Cisco ACI overlay-1',
        headers: ['Тип VTEP / Адреси', 'Область призначення', 'Спільний між вузлами?', 'Головне призначення в пересиланні'],
        rows: [
          ['Physical TEP (PTEP)', 'На кожен Leaf / Spine (`10.0.0.0/16`)', 'Ні (унікальний `/32` на комутатор)', 'Інкапсуляція одиночних хостів, IS-IS underlay, керування APIC'],
          ['vPC Anycast VTEP', 'На групу vPC Explicit Protection', 'Так (спільний для 2 парних leaf)', 'Active-active інкапсуляція дуальних серверів без флуктуацій MAC'],
          ['Spine Proxy Anycast VTEP', 'Spine Proxy поду (`v4/v6/MAC`)', 'Так (спільний для всіх spine поду)', 'Ціль для пошуку Unknown Unicast у COOP (`unk-ucast=proxy`)'],
          ['Мультикаст GIPo (`225.0.0.0/15`)', 'На кожен Bridge Domain (`l2BD.bcastP`)', 'Дерево FTag у межах поду', 'Реплікація ARP/Broadcast/Multicast між залученими leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервер ESXi із подвійним підключенням на vPC Node 111/112 зазнає періодичних втрат пакетів, а віддалені leaf фіксують постійні переміщення endpoint між PTEP',
          causes: [
            'Відсутня або неправильно налаштована група `vpcExplicitProtectionGr` (`Node 111 + 112`), через що `Node 111` і `Node 112` анонсують MAC/IP за своїми індивідуальними PTEP замість спільного vPC Anycast VTEP.',
            'LACP на `IPG-VPC-ESX-LACP` не узгодився з розподіленим комутатором ESXi.'
          ],
          resolution: [
            'Перевірте `show vpc brief` на `Node 111` і `Node 112` (статус peer `ok`) та наявність спільного vPC Anycast VTEP у `show isis dteps vrf overlay-1`.',
            'Узгодьте режим `IPG-VPC-ESX-LACP` (`LACP Active` проти `mac-pinning`) із налаштуванням port-group ESXi та перевірте vPC TEP у `show endpoint mac <esxi-mac>`.'
          ]
        },
        {
          symptom: 'Тихі хости (silent hosts) у BD-WEB-101 не проходять ARP-розвʼязання при arp-flood=off і ввімкненому Hardware Proxy',
          causes: [
            'Пригнічення ARP + `unk-ucast=proxy` покладається на те, що Spine COOP знає IP тихого хоста; якщо пасивний кластерний VIP жодного разу не надіслав GARP чи пакет, COOP не має запису.',
            'Spine Proxy Anycast VTEP недоступний із вхідного leaf через падіння сусідства IS-IS на аплінках spine.'
          ],
          resolution: [
            'Перевірте, чи є в `show isis dteps vrf overlay-1` на `Node 111` запис Spine Proxy Anycast VTEP (`type: SPINE-PROXY`).',
            'Для односпрямованих/тихих пристроїв увімкніть `arp-flood` вибірково на відповідному BD або налаштуйте статичні привʼязки (`fvStCEp`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які три основні типи VTEP існують всередині ACI overlay-1 і навіщо фабриці потрібні всі три?',
          a: 'B1-B2: ACI використовує Physical TEP для кожного комутатора, спільний vPC Anycast VTEP для пар подвійного підключення та Spine Proxy Anycast VTEP для пошуку невідомих адрес. Деталі Senior: На `ALPHA-LEAF-101` (`Node 111`) одиночні хости йдуть за PTEP; сервери ESXi на `Node 111/112` використовують спільний vPC Anycast VTEP для ECMP без MAC-флапінгу; а коли `Node 113` не знає одержувача в `BD-WEB-101`, він шле пакет на Spine Proxy Anycast VTEP, щоб `ALPHA-SPINE-101/102` виконали пошук у COOP. Уточнення: Чи бачать застосунки тенантів адреси `10.0.0.0/16`? Ні, вони існують виключно в зовнішньому заголовку iVXLAN у `overlay-1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чим мультикаст GIPo в ACI відрізняється від тенантного IP-мультикасту (наприклад, PIM/IGMP у VRF-PROD)?',
          a: 'B1-B2: GIPo — це внутрішня транспортна адреса мультикасту (`225.0.0.0/15`) у `overlay-1` для реплікації широкомовного/BUM-трафіку Bridge Domain, повністю відокремлена від мультикасту користувачів. Деталі Senior: Навіть якщо `TEN-PRODUCTION` не використовує PIM, кожен BD (`BD-WEB-101`..`BD-ERP-104`) отримує адресу GIPo з `225.0.0.0/15` на деревах FTag. Якщо ж застосунок у `VRF-PROD` справді генерує мультикаст, ACI застосовує окремі політики PIM/IGMP snooping поверх фабрики. Уточнення: Що змінюється для GIPo в Multi-Pod? Маршрутизатори IPN між `Pod 1` і `Pod 2` мають підтримувати PIM BiDir для `225.0.0.0/15` (або Ingress Replication у новіших релізах).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Cisco рекомендує виділяти під TEP-пул поду підмережу /16 (наприклад, 10.0.0.0/16) замість /24 навіть для невеликого поду з 6 leaf, як у DC-ALPHA?',
          a: 'B1-B2: Підмережа `/24` може швидко закінчитися, оскільки ACI витрачає адреси TEP не лише на комутатори, а й на APIC, пари vPC, сервісні вузли та Multi-Pod. Деталі Senior: Кожен APIC, leaf, spine, домен vPC та spine proxy резервує `/32` адреси й вирівняні блоки всередині `10.0.0.0/16`; Cisco вказує `/22` як мінімум і `/16` як стандарт, бо пул не можна недизруптивно розширити після розгортання. В EuroForge `10.0.0.0/16` (`Pod 1`), `10.1.0.0/16` (`Pod 2`) та `10.2.0.0/16` (`DR-GAMMA`) надійно захищають ріст. Уточнення: Що робити, якщо `10.0.0.0/8` уже зайнятий у кампусі? Обрати вільний RFC 1918 `/16` (наприклад, `10.240.0.0/16` чи `172.31.0.0/16`) на етапі Day-0.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, що відбувається в обладнанні, якщо для Bridge Domain увімкнено Unknown Unicast = Flood при вимкненому ARP Flooding (arp-flood = off).',
          a: 'B1-B2: Невідомі юнікаст-кадри реплікуватимуться по дереву GIPo на всі leaf цього BD, тоді як ARP-запити досі перехоплюватимуться й обслуговуватимуться через COOP за наявності запису. Деталі Senior: У `BD-WEB-101` EuroForge встановлює `unk-ucast = proxy` та `arp-flood = off` для мінімізації BUM у `DC-ALPHA`. Перемикання `unk-ucast` у `flood` обходить Spine Proxy Anycast VTEP і розсилає невідомі MAC через групу GIPo `225.0.x.x` — корисно для специфічних L2-кластерів або NLB ціною збільшення BUM-трафіку. Уточнення: Чому `arp-flood = off` може зламати тихі VIP-адреси? Бо без GARP від VIP-вузла COOP не знає відповідності IP-до-VTEP і відкине пригнічений ARP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Картографування PTEP, vPC Anycast VTEP, Spine Proxy VTEP та груп GIPo в DC-ALPHA',
        objectives: [
          'Розрізнити записи PTEP, vPC Anycast VTEP і Spine Proxy VTEP у виводі `show isis dteps vrf overlay-1`.',
          'Перевірити поведінку `BD-WEB-101` (`unk-ucast=proxy`, `arp-flood=off`) на відміну від режиму `flood` (`225.0.0.0/15` GIPo).'
        ],
        steps: [
          'Виконайте `show ip interface brief vrf overlay-1` на `Node 111` і `Node 112`, знайшовши спільний vPC Anycast VTEP проти унікальних PTEP.',
          'Перегляньте `show isis dteps vrf overlay-1`, щоб зафіксувати всі активні TEP і Spine Proxy VTEP у `Pod 1`.',
          'Виконайте `moquery -c l2BD` на `Node 111` і запишіть групу GIPo `225.0.x.x`, призначену для `BD-WEB-101`.'
        ]
      }
    },
    {
      title: 'Adresacja infrastruktury fabryki, pule TEP (10.0.0.0/16), Anycast VTEP i multicast GIPo',
      designBrief:
        'Przeanalizuj adresację infrastruktury overlay-1 w EuroForge DC-ALPHA/DC-BETA/DR-GAMMA, obejmując PTEP, vPC Anycast VTEP, Spine Proxy Anycast VTEP oraz drzewa multicast GIPo dla ruchu BUM.',
      overview:
        'Każdy pakiet przemierzający wewnętrzną fabrykę Cisco ACI podróżuje w tunelu **iVXLAN** wewnątrz wewnętrznego VRF underlay **`overlay-1`**. Aby trasować te tunele bez naruszania przestrzeni IP dzierżawców, APIC przydziela adresy z **puli TEP** podu (`10.0.0.0/16` w `DC-ALPHA` Pod 1, `10.1.0.0/16` w `DC-BETA` Pod 2, `10.2.0.0/16` w `DR-GAMMA`). Zamiast jednego IP na przełącznik ACI stosuje **kilka wyspecjalizowanych VTEP** — fizyczny TEP (**PTEP**), **vPC Anycast VTEP** i **Spine Proxy Anycast VTEP** — w parze z drzewami multicast **Group IP Outer (GIPo)** (`225.0.0.0/15`) w `overlay-1` do sprawnej replikacji ramek BUM w Bridge Domain.',
      keyConcepts: [
        {
          term: 'Fizyczny TEP (PTEP) i wymiarowanie puli TEP podu',
          detail: 'Każdy leaf i spine otrzymuje unikalny `/32` **Physical TEP (PTEP)** z puli `10.0.0.0/16` w `overlay-1` dla trasowania IS-IS, enkapsulacji pojedynczych hostów i komunikacji z APIC. Cisco wymaga minimum `/22` (zalecane `/16`) na pod, aby APIC, przełączniki, pary vPC i rozbudowa Multi-Pod nigdy nie wyczerpały adresów.'
        },
        {
          term: 'vPC Anycast VTEP dla serwerów podłączonych redundantnie',
          detail: 'Gdy `ALPHA-LEAF-101` (`Node 111`) i `ALPHA-LEAF-102` (`Node 112`) tworzą domenę vPC dla `ERP DB` lub hostów ESXi (`VCENTER-ALPHA-01`), APIC przydziela **wspólny Anycast vPC VTEP** na obu leafach. Zdalne leafy uczą się MAC/IP za jednym vPC VTEP, uzyskując ECMP przez spiny bez falowania MAC.'
        },
        {
          term: 'Spine Proxy Anycast VTEP (sprzętowe Proxy dla Unknown Unicast)',
          detail: 'Wszystkie spiny (`ALPHA-SPINE-101/102`) współdzielą **Spine Proxy Anycast VTEP** (osobny dla IPv4, IPv6 i MAC). Gdy `BD-WEB-101` ma `unk-ucast = proxy`, leaf bez wpisu docelowego wysyła ramkę na Spine Proxy Anycast VTEP; spine odpytuje COOP i przeenkapsulowuje pakiet do właściwego leafa.'
        },
        {
          term: 'Drzewa multicast GIPo (225.0.0.0/15) dla ruchu BUM',
          detail: 'Każdy Bridge Domain (`BD-WEB-101`, `BD-APP-102`) otrzymuje adres **Group IP Outer (GIPo)** z `225.0.0.0/15` w `overlay-1` (niezależny od multicastu dzierżawców). Dzięki drzewom **FTag** zakorzenionym na spinach ACI replikuje ARP/BUM tylko do zainteresowanych leafów lub tłumi ARP przez COOP przy `arp-flood=off`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura adresacji TEP i GIPo w EuroForge overlay-1',
          detail:
            'Model VTEP i enkapsulacji multicast w `DC-ALPHA` (`Pod 1`, `10.0.0.0/16`):\n```\n  PTEP (Node 111): 10.0.16.64/32  <-- Single-homed hosts & management\n  PTEP (Node 112): 10.0.16.65/32\n  vPC VTEP (111+112): 10.0.16.66/32 <-- Dual-homed ESXi / ERP DB (Active-Active ECMP)\n  Spine Proxy Anycast VTEP: 10.0.0.32/32 <-- Unknown Unicast Hardware Proxy (COOP lookup)\n  BD-WEB-101 GIPo: 225.0.x.x <-- FTag Multi-destination BUM Tree in overlay-1\n```\n*Wszystkie adresy TEP i GIPo działają wyłącznie w VRF `overlay-1` i nigdy nie pojawiają się w `VRF-PROD` ani `VRF-DEV`.*'
        },
        {
          title: 'Dlaczego rozłączne pule TEP są obowiązkowe między podami i ośrodkami',
          detail: 'W EuroForge Multi-Pod (`DC-ALPHA` Pod 1 `10.0.0.0/16`, `DC-BETA` Pod 2 `10.1.0.0/16`) i Multi-Site (`DR-GAMMA` Site 3 `10.2.0.0/16`) leafy z Pod 1 enkapsulują ruch bezpośrednio do TEP z Pod 2 przez IPN (lub do BGW TEP przez ISN). Powielenie `10.0.0.0/16` lub kolizja z WAN/OOB (`10.250.0.0/24`) natychmiast zerwałoby routing VXLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zarezerwuj `10.0.0.0/16` (`DC-ALPHA`), `10.1.0.0/16` (`DC-BETA`) oraz `10.2.0.0/16` (`DR-GAMMA`) w IPAM i sprawdź obsługę PIM BiDir dla `225.0.0.0/15` na routerach IPN przy Multi-Pod. Ryzyko operacyjne: wyczerpanie małej puli `/23` przy rozbudowie lub wyciek `10.0.0.0/16` do `L3OUT-WAN-BGP` (`WAN-RTR-01/02`) blokuje dodawanie węzłów i powoduje konflikty adresacji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nigdy nie próbuj zmieniać puli TEP na działającym podzie. Przed włączeniem Multi-Pod lub zmianą trybu BUM (`arp-flood` / `unk-ucast`) na `BD-WEB-101` zapisz `show ip route vrf overlay-1` oraz stan `fvBD`. Jeśli przełączenie BD na `flood` wywoła skoki multicastu GIPo, przywróć `unkMacUcastAct` na `proxy` i `arpFlood` na `no` w APIC.'
        }
      ],
      cliTitles: [
        'Inspekcja fizycznego TEP, vPC Anycast VTEP i Spine Proxy VTEP w overlay-1 (Simulated evidence)',
        'Sprawdzenie grupy multicast GIPo Bridge Domain oraz drzewa FTag (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface brief vrf overlay-1` na `Node 111` pokazuje własny `10.0.x.x/32` PTEP i wspólny vPC Anycast VTEP; `show isis dteps vrf overlay-1` wymienia wszystkie osiągalne PTEP, vPC TEP i Spine Proxy Anycast VTEP w `Pod 1`; `l2BD` potwierdza grupę GIPo `225.0.x.x` (`bcastP`) dla `BD-WEB-101`.',
      comparisonTable: {
        title: 'Typy VTEP i zakresy adresacji w Cisco ACI overlay-1',
        headers: ['Typ VTEP / Adresu', 'Zakres przydziału', 'Współdzielony między węzłami?', 'Główne zadanie w przekazywaniu'],
        rows: [
          ['Physical TEP (PTEP)', 'Na każdy Leaf / Spine (`10.0.0.0/16`)', 'Nie (unikalny `/32` na przełącznik)', 'Enkapsulacja pojedynczych hostów, underlay IS-IS, sterowanie APIC'],
          ['vPC Anycast VTEP', 'Na grupę vPC Explicit Protection', 'Tak (wspólny dla 2 sparowanych leafów)', 'Active-active enkapsulacja serwerów dual-homed bez skoków MAC'],
          ['Spine Proxy Anycast VTEP', 'Spine Proxy podu (`v4/v6/MAC`)', 'Tak (wspólny dla wszystkich spine podu)', 'Cel zapytań COOP dla Unknown Unicast (`unk-ucast=proxy`)'],
          ['Multicast GIPo (`225.0.0.0/15`)', 'Na każdy Bridge Domain (`l2BD.bcastP`)', 'Drzewo FTag w obrębie podu', 'Replikacja ARP/Broadcast/Multicast do zainteresowanych leafów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host ESXi dual-homed na vPC Node 111/112 traci okresowo pakiety, a zdalne leafy rejestrują ciągłe migracje punktu końcowego między PTEP',
          causes: [
            'Brak lub błędna konfiguracja grupy `vpcExplicitProtectionGr` (`Node 111 + 112`), przez co `Node 111` i `Node 112` ogłaszają MAC/IP za swoimi osobnymi PTEP zamiast wspólnego vPC Anycast VTEP.',
            'LACP w `IPG-VPC-ESX-LACP` nie wynegocjował agregacji z przełącznikiem rozproszonym ESXi.'
          ],
          resolution: [
            'Sprawdź `show vpc brief` na `Node 111` i `Node 112` (stan peer `ok`) oraz wspólny vPC Anycast VTEP w `show isis dteps vrf overlay-1`.',
            'Dopasuj tryb `IPG-VPC-ESX-LACP` (`LACP Active` vs `mac-pinning`) do port-group ESXi i potwierdź vPC TEP w `show endpoint mac <esxi-mac>`.'
          ]
        },
        {
          symptom: 'Ciche hosty (silent hosts) w BD-WEB-101 nie rozwiązują ARP przy arp-flood=off i włączonym Hardware Proxy',
          causes: [
            'Tłumienie ARP + `unk-ucast=proxy` polega na tym, że Spine COOP zna IP cichego hosta; jeśli pasywny VIP klastra nigdy nie wysłał GARP ani pakietu, COOP nie ma wpisu.',
            'Spine Proxy Anycast VTEP jest nieosiągalny z leafa wejściowego przez zerwanie sesji IS-IS na uplinkach do spine.'
          ],
          resolution: [
            'Sprawdź, czy `show isis dteps vrf overlay-1` na `Node 111` zawiera Spine Proxy Anycast VTEP (`type: SPINE-PROXY`).',
            'Dla cichych/jednokierunkowych urządzeń włącz `arp-flood` selektywnie w dedykowanym BD lub skonfiguruj statyczne wpisy (`fvStCEp`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie są trzy główne typy VTEP w ACI overlay-1 i dlaczego fabryka potrzebuje wszystkich trzech?',
          a: 'B1-B2: ACI używa Physical TEP dla każdego przełącznika, wspólnego vPC Anycast VTEP dla par dual-homed oraz Spine Proxy Anycast VTEP do odpytywania nieznanych adresów. Szczegóły Senior: Na `ALPHA-LEAF-101` (`Node 111`) pojedyncze hosty używają PTEP; hosty ESXi na `Node 111/112` korzystają ze wspólnego vPC Anycast VTEP dla ECMP bez falowania MAC; a gdy `Node 113` nie ma celu w `BD-WEB-101`, kieruje ramkę na Spine Proxy Anycast VTEP, by `ALPHA-SPINE-101/102` wykonały lookup COOP. Dopytanie: Czy aplikacje dzierżawców widzą adresy `10.0.0.0/16`? Nie, występują wyłącznie w zewnętrznym nagłówku iVXLAN w `overlay-1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czym różni się multicast GIPo w ACI od multicastu IP dzierżawców (np. PIM/IGMP w VRF-PROD)?',
          a: 'B1-B2: GIPo to wewnętrzny adres multicast transportowy (`225.0.0.0/15`) w `overlay-1` używany do replikacji ruchu broadcast/BUM w Bridge Domain, całkowicie niezależny od multicastu użytkowników. Szczegóły Senior: Nawet jeśli `TEN-PRODUCTION` nie używa PIM, każdy BD (`BD-WEB-101`..`BD-ERP-104`) dostaje adres GIPo z `225.0.0.0/15` na drzewach FTag. Jeśli aplikacja w `VRF-PROD` rzeczywiście wysyła multicast, ACI stosuje osobne polityki PIM/IGMP snooping nad fabryką. Dopytanie: Co zmienia się dla GIPo w Multi-Pod? Routery IPN między `Pod 1` i `Pod 2` muszą obsługiwać PIM BiDir dla `225.0.0.0/15` (lub Ingress Replication w nowszych wydaniach).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Cisco zaleca rozmiar puli TEP podu jako /16 (np. 10.0.0.0/16) zamiast /24 nawet dla małego podu z 6 leafami jak DC-ALPHA?',
          a: 'B1-B2: Podsieć `/24` może wyczerpać się szybko, bo ACI zużywa adresy TEP nie tylko na przełączniki, lecz także na APIC, pary vPC, usługi i rozbudowę Multi-Pod. Szczegóły Senior: Każdy APIC, leaf, spine, domena vPC i spine proxy rezerwuje `/32` oraz wyrównane bloki w `10.0.0.0/16`; Cisco podaje `/22` jako minimum i `/16` jako standard, ponieważ puli nie można bezprzerwowo rozszerzyć ani zmienić po wdrożeniu. W EuroForge `10.0.0.0/16` (`Pod 1`), `10.1.0.0/16` (`Pod 2`) i `10.2.0.0/16` (`DR-GAMMA`) izolują przyszły wzrost. Dopytanie: Co zrobić, jeśli sieć kampusowa zajmuje całe `10.0.0.0/8`? Wybrać wolne `/16` z RFC 1918 (np. `10.240.0.0/16` lub `172.31.0.0/16`) na etapie Day-0.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij, co dzieje się sprzętowo, gdy Bridge Domain ma Unknown Unicast = Flood przy zachowanym ARP Flooding = Off.',
          a: 'B1-B2: Ramki unknown unicast będą replikowane drzewem GIPo do każdego leafa z tym BD, podczas gdy zapytania ARP nadal są przechwytywane i rozwiązywane przez COOP, jeśli wpis istnieje. Szczegóły Senior: W `BD-WEB-101` EuroForge ustawia `unk-ucast = proxy` i `arp-flood = off`, aby ograniczać BUM w `DC-ALPHA`. Zmiana `unk-ucast` na `flood` omija Spine Proxy Anycast VTEP i wysyła nieznane MAC przez grupę GIPo `225.0.x.x` — przydatne dla nietypowych urządzeń L2 lub klastrów NLB kosztem większego ruchu BUM. Dopytanie: Dlaczego `arp-flood = off` może zawieść dla cichych adresów VIP? Ponieważ bez GARP od VIP-a COOP nie zna mapowania IP-do-VTEP i odrzuci stłumiony ARP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie PTEP, vPC Anycast VTEP, Spine Proxy VTEP i grup GIPo w DC-ALPHA',
        objectives: [
          'Rozróżnić wpisy PTEP, vPC Anycast VTEP i Spine Proxy VTEP w `show isis dteps vrf overlay-1`.',
          'Porównać zachowanie `BD-WEB-101` (`unk-ucast=proxy`, `arp-flood=off`) z trybem zalewania (`225.0.0.0/15` GIPo).'
        ],
        steps: [
          'Uruchom `show ip interface brief vrf overlay-1` na `Node 111` i `Node 112`, porównując wspólny vPC Anycast VTEP z unikalnymi PTEP.',
          'Sprawdź `show isis dteps vrf overlay-1`, aby zidentyfikować wszystkie aktywne TEP oraz Spine Proxy VTEP w `Pod 1`.',
          'Odpytaj `moquery -c l2BD` na `Node 111`, aby odczytać grupę GIPo `225.0.x.x` przypisaną do `BD-WEB-101`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-arch-control-plane-isis-coop-bgp
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-control-plane-isis-coop-bgp',
    {
      title: 'Control Plane фабрики: внутрішній IS-IS underlay проти бази COOP і розподілу маршрутів MP-BGP',
      designBrief:
        'Розмежуйте три взаємодоповнювальні протоколи control plane ACI в DC-ALPHA: IS-IS для доступності TEP в overlay-1, COOP для відстеження хостів на spine та MP-BGP для зовнішніх префіксів L3Out.',
      overview:
        'Інженери, які приходять з фабрик NX-OS BGP EVPN, часто вважають, що всередині поду ACI працює BGP EVPN — але це не так (одноподовий ACI застосовує **MP-BGP VPNv4/VPNv6** для зовнішніх маршрутів L3Out, залишаючи **EVPN** для Multi-Pod/Multi-Site між spine або BGW). У `DC-ALPHA` (`Pod 1`) control plane поділено на **три окремі протоколи**: **IS-IS** (працює виключно в `overlay-1` для обчислення ECMP між TEP і дерев FTag GIPo), **COOP (Council of Oracle Protocol)** (синхронізує всі вивчені leaf-привʼязки MAC/IP-до-TEP у базі оракулів на spine) та **MP-BGP** (поширює зовнішні префікси `L3OUT-WAN-BGP` від `ALPHA-BL-105/106` через Route Reflectors на spine).',
      keyConcepts: [
        {
          term: 'IS-IS Underlay (лише доступність TEP і дерева FTag)',
          detail: 'ACI автоматично піднімає **IS-IS** у `overlay-1` на всіх фабричних лінках leaf-spine без жодного ручного налаштування. IS-IS *ніколи* не переносить підмережі тенантів (`10.101.1.0/24`) чи MAC-адреси — лише `/32` маршрути VTEP `10.0.0.0/16` і дерева **FTag** для `225.0.0.0/15`.'
        },
        {
          term: 'EPM (Leaf) -> COOP (Spine): каталог кінцевих точок',
          detail: 'Коли `Node 113` вивчає MAC/IP веб-сервера через ARP або трафік, локальний **Endpoint Manager (EPM)** надсилає повідомлення **COOP** через TCP/SSL до `ALPHA-SPINE-101` і `ALPHA-SPINE-102`. Spine зберігають авторитетну базу **COOP Database** `(VRF/BD, MAC/IP) -> Leaf TEP`.'
        },
        {
          term: 'Конверсаційне навчання (Conversational Learning) проти повних таблиць на кожному leaf',
          detail: 'Оскільки повний каталог COOP лежить на spine, `ALPHA-LEAF-101` кешує віддалені записи (`xr` у `show endpoint`) лише для активних сесій, економлячи апаратні таблиці `N9K-C93180YC-FX3` і передаючи невідомі запити через Spine Proxy.'
        },
        {
          term: 'MP-BGP (VPNv4/VPNv6) Route Reflectors на Spine для L3Out',
          detail: 'Коли `ALPHA-BL-105/106` (`Node 115/116`) отримують корпоративні WAN-префікси (`172.16.0.0/12`) від `WAN-RTR-01/02` (`AS 65500`) по `L3OUT-WAN-BGP`, Border Leaf перерозподіляють їх в ACI **MP-BGP** (`AS 65100`) до **Spine Route Reflectors** (`ALPHA-SPINE-101/102`), які віддзеркалюють їх до всіх leaf `VRF-PROD`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розділення трьох протоколів Control Plane у EuroForge DC-ALPHA',
          detail:
            'Матриця відповідальності Control Plane ACI:\n```\n+-------------------------------------------------------------------------------+\n| APIC-ALPHA-01/02/03 (Policy Intent Only — NOT in IS-IS / COOP / MP-BGP path!)   |\n+-------------------------------------------------------------------------------+\n         | (OpFlex policy push; BGP RR policy config only)\n         v\n[ALPHA-SPINE-101 / 102]\n  1. IS-IS (overlay-1): Advertises TEPs 10.0.0.0/16 & FTag trees\n  2. COOP Oracle DB:    Stores ALL Pod 1 Endpoint (MAC/IP -> Leaf TEP) mappings\n  3. MP-BGP RR (AS65100): Reflects external L3OUT-WAN-BGP prefixes to Leaves\n         ^                    ^                       ^\n         | IS-IS/COOP/BGP     |                       | eBGP AS 65500\n[ALPHA-LEAF-101..104]    [ALPHA-BL-105/106] <---> [WAN-RTR-01/02]\n  - EPM learns local EP    - Redistributes WAN routes into MP-BGP VPNv4\n```'
        },
        {
          title: 'Чому APIC не є BGP Route Reflector або оракулом COOP',
          detail: 'Новачки часто помилково вважають, що APIC тримає сесії BGP або таблицю COOP. Насправді APIC лише надсилає *політику*, яка призначає `ALPHA-SPINE-101/102` Route Reflector для MP-BGP та задає `AS 65100`. Весь runtime-стан IS-IS, COOP і MP-BGP живе виключно на комутаторах Nexus 9000.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: налаштуйте загальнофабричну політику **BGP Route Reflector** (`AS 65100`, обравши `ALPHA-SPINE-101` і `ALPHA-SPINE-102`) у System Settings *до* розгортання `L3OUT-WAN-BGP` на `Node 115/116`. Операційний ризик: без Spine Route Reflector Border Leaf вивчать `172.16.0.0/12` від `WAN-RTR-01/02`, але не передадуть їх до `Node 111..114`, що тихо обірве вихідний WAN-трафік `TEN-PRODUCTION`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед зміною фабричного BGP ASN чи списку Route Reflector (`bgpRRP`) зафіксуйте `show bgp process` і `show bgp vpnv4 unicast summary` на `ALPHA-BL-105` і `ALPHA-SPINE-101` разом із `configSnapshot` в APIC. Ніколи не змінюйте активний ASN фабрики у робочий час; у разі витоку маршрутів застосуйте фільтр route-map на `L3Out` або відкотіть знімок APIC.'
        }
      ],
      cliTitles: [
        'Перевірка IS-IS underlay, бази COOP та сесій MP-BGP RR на Spine (Simulated evidence)',
        'Перевірка поширення маршрутів MP-BGP на Border Leaf і таблиці EPM на Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на `ALPHA-SPINE-101` `show isis adjacency` підтверджує стан `UP` до `Node 111..116`; `show coop internal info` показує синхронізовані записи endpoint між spine; `show bgp vpnv4 unicast summary` виводить активні iBGP RR сесії (`AS 65100`) до всіх leaf, і `Node 111` встановлює `172.16.0.0/12` через TEP `ALPHA-BL-105/106`.',
      comparisonTable: {
        title: 'Матриця трьох протоколів Control Plane ACI проти NX-OS EVPN',
        headers: ['Протокол / Рушій', 'Де виконується', 'Що переносить / відстежує', 'Аналог в NX-OS EVPN'],
        rows: [
          ['IS-IS (`overlay-1`)', 'Leaves + Spines', 'VTEP `/32` (`10.0.0.0/16`) + дерева FTag GIPo', 'OSPF / IS-IS / eBGP Underlay + PIM BiDir'],
          ['EPM + COOP', 'Leaf EPM -> Spine Oracle', 'Привʼязки Endpoint MAC/IP -> Leaf TEP', 'BGP EVPN Type-2 MAC/IP Advertisement'],
          ['MP-BGP VPNv4/v6 (`AS 65100`)', 'Spines (RR) <-> Leaves (BL)', 'Зовнішні префікси L3Out (`172.16.0.0/12`)', 'BGP EVPN Type-5 IP Prefix Advertisement'],
          ['OpFlex (`policyelem`)', 'APIC <-> Leaves/Spines', 'Стан політик Tenant/BD/EPG/Contract', 'CLI / NDFC NX-API SSH конфігурації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-BL-105 отримує 172.16.0.0/12 по eBGP від WAN-RTR-01, але ALPHA-LEAF-101 (Node 111) не має цього маршруту у VRF-PROD',
          causes: [
            'Політика APIC BGP Route Reflector (`bgpRRP`) не налаштована або не містить `ALPHA-SPINE-101/102`, блокуючи віддзеркалення iBGP VPNv4 у `AS 65100`.',
            'У `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN`) не увімкнено прапорець `Import Route Control` / правильний контракт до `EPG-WEB`.'
          ],
          resolution: [
            'Перевірте `show bgp vpnv4 unicast summary vrf overlay-1` на `ALPHA-BL-105`, щоб упевнитися в активних сесіях iBGP до `ALPHA-SPINE-101/102`.',
            'Налаштуйте `BGP Route Reflector` (`AS 65100`) для `Node 101/102` в APIC System Settings і перевірте появу маршруту через `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` на `Node 111`.'
          ]
        },
        {
          symptom: 'Трафік від EPG-WEB (Node 113) до щойно запущеної ВМ в EPG-APP (Node 111) періодично дропається після перезавантаження spine',
          causes: [
            'Затримка синхронізації COOP або застарілий запис після перезавантаження `ALPHA-SPINE-101` тимчасово залишає один зі spine без актуального endpoint до завершення синхронізації EPM.',
            'Сусідство IS-IS між `Node 111` і `ALPHA-SPINE-101` флапає через оптичні помилки.'
          ],
          resolution: [
            'Порівняйте `show endpoint ip 10.102.1.x` на `Node 111` із `show coop internal info repo ep` на `ALPHA-SPINE-101` та `ALPHA-SPINE-102`.',
            'Перевірте `show isis event-history` і `show interface counters errors` на `100G` аплінках між leaf і spine.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco ACI використовує IS-IS, COOP та MP-BGP усередині одного поду замість стандартного BGP EVPN між усіма leaf?',
          a: 'B1-B2: ACI розділяє ролі так, щоб IS-IS обслуговував прості фізичні шляхи, COOP централізував пошук хостів на spine без переповнення всіх leaf, а MP-BGP поширював зовнішні L3-маршрути. Деталі Senior: У `DC-ALPHA` IS-IS у `overlay-1` тримає крихітний underlay (лише `/32` `10.0.0.0/16`) із швидким ECMP без ручної конфігурації. Зберігання повного каталогу в Spine **COOP** дає змогу використовувати конверсаційне навчання на `N9K-C93180YC-FX3`, а **MP-BGP VPNv4** (`AS 65100`) чисто поширює зовнішні маршрути `L3OUT-WAN-BGP`. Уточнення: Де ACI *таки* використовує BGP EVPN? Між подами й сайтами (`Multi-Pod` / `Multi-Site` або інтеграція `Golf` L3Out).',
          difficulty: 'Foundation'
        },
        {
          q: 'Що станеться, якщо розгорнути L3OUT-WAN-BGP на ALPHA-BL-105/106 без налаштування політики APIC BGP Route Reflector?',
          a: 'B1-B2: Border Leaf отримають зовнішні маршрути WAN від маршрутизаторів, але жоден обчислювальний leaf не дізнається про ці префікси. Деталі Senior: `ALPHA-BL-105/106` (`Node 115/116`) встановлюють eBGP (`AS 65500`) із `WAN-RTR-01/02` та імпортують `172.16.0.0/12` у `VRF-PROD`. Проте leaf ACI не будують повну сітку iBGP між собою — вони залежать від `ALPHA-SPINE-101/102` як Route Reflector (`AS 65100`). Без вибору RR у System Settings `Node 111..114` не бачать маршрутів і дропають вихідний трафік. Уточнення: Чи варто призначати RR на кількох spine? Так, мінімум на два spine (`ALPHA-SPINE-101` і `102`) для резервування.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як підтримується узгодженість, якщо таблиця COOP на ALPHA-SPINE-101 розійдеться з ALPHA-SPINE-102?',
          a: 'B1-B2: Leaf надсилають оновлення endpoint усім spine одночасно, а spine використовують синхронізацію ZeroMQ/COOP і номери версій для узгодження таблиць. Деталі Senior: Коли EPM на `Node 111` виявляє хост, він публікує повідомлення COOP Citizen одночасно всім активним оракулам (`ALPHA-SPINE-101/102`). Між spine працює канал Oracle-to-Oracle sync (`ZMQ`) із мітками часу та послідовностями для відновлення пропущених записів після перезавантаження одного зі spine. Уточнення: Що регулює режим `COOP Strict` проти `Compatible`? Перевірку автентифікації/шифрування (MD5/ZMQ security) між вузлами COOP.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте оновлення таблиць просування під час живої міграції ВМ (vMotion) в ACI (EPM/COOP) та у фабриці NX-OS BGP EVPN.',
          a: 'B1-B2: В NX-OS EVPN новий leaf одразу розсилає BGP EVPN Type-2 зі збільшеним sequence MAC-mobility всім VTEP; в ACI новий leaf оновлює Spine COOP і сповіщає старий leaf через механізм bounce/COOP. Деталі Senior: Коли ВМ з `EPG-APP` мігрує з `Node 111` на `Node 113` через `VCENTER-ALPHA-01`, `Node 113` EPM фіксує новий локальний MAC/IP (через GARP/RARP/трафік) та оновлює `ALPHA-SPINE-101/102` по COOP; водночас `Node 111` встановлює тимчасовий **bounce entry** на TEP `Node 113`, щоб пакети в дорозі від кешуючих leaf досягли ВМ з мінімальними втратами. Уточнення: Яка функція ACI прискорює очищення при vMotion? Інтеграція VMM (`VMM-DOM-VMWARE`) разом із `IP Data-plane Learning` і тригерами GARP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування IS-IS Underlay, бази Spine COOP та віддзеркалення MP-BGP VPNv4 у Pod 1',
        objectives: [
          'Переконатися, що IS-IS `overlay-1` містить лише TEP `10.0.0.0/16`, а не підмережі тенантів `10.101.1.0/24`.',
          'Простежити, як `EPM` на `Node 111` оновлює `COOP` на `ALPHA-SPINE-101`, а `L3OUT-WAN-BGP` поширюється через `MP-BGP`.'
        ],
        steps: [
          'Перевірте `show ip route vrf overlay-1` на `Node 111` і підтвердьте вивчення лише `/32` адрес VTEP `Pod 1`.',
          'Звірте запис локального хоста з `show endpoint` на `Node 111` із виводом `show coop internal info repo ep` на `ALPHA-SPINE-101`.',
          'Перевірте `show bgp vpnv4 unicast summary vrf overlay-1` на `ALPHA-BL-105` і доставку `172.16.0.0/12` від `WAN-RTR-01` до `Node 111`.'
        ]
      }
    },
    {
      title: 'Płaszczyzna sterowania fabryki: wewnętrzny underlay IS-IS vs baza COOP i dystrybucja tras MP-BGP',
      designBrief:
        'Rozróżnij trzy uzupełniające się protokoły płaszczyzny sterowania ACI w DC-ALPHA: IS-IS dla osiągalności TEP w overlay-1, COOP dla śledzenia punktów końcowych na spinach oraz MP-BGP dla prefiksów zewnętrznych L3Out.',
      overview:
        'Inżynierowie przechodzący z fabryk NX-OS BGP EVPN często zakładają, że wewnątrz podu ACI działa BGP EVPN — tymczasem tak nie jest (jednopodowe ACI używa **MP-BGP VPNv4/VPNv6** dla zewnętrznych tras L3Out, rezerwując **EVPN** dla Multi-Pod/Multi-Site między spinami lub BGW). W `DC-ALPHA` (`Pod 1`) płaszczyzna sterowania dzieli się na **trzy osobne protokoły**: **IS-IS** (działający wyłącznie w `overlay-1` do wyznaczania ścieżek ECMP między TEP i drzew FTag GIPo), **COOP (Council of Oracle Protocol)** (synchronizujący powiązania MAC/IP-do-TEP z leafów do bazy na spinach) oraz **MP-BGP** (dystrybuujący prefiksy `L3OUT-WAN-BGP` z `ALPHA-BL-105/106` przez Spine Route Reflectors do leafów).',
      keyConcepts: [
        {
          term: 'IS-IS Underlay (tylko osiągalność TEP i drzewa FTag)',
          detail: 'ACI automatycznie uruchamia **IS-IS** w `overlay-1` na wszystkich łączach fabrycznych leaf-spine bez jakiejkolwiek konfiguracji ręcznej. IS-IS *nigdy* nie przenosi podsieci dzierżawców (`10.101.1.0/24`) ani adresów MAC — wymienia wyłącznie `/32` trasy VTEP `10.0.0.0/16` oraz buduje drzewa **FTag** dla `225.0.0.0/15`.'
        },
        {
          term: 'EPM (Leaf) -> COOP (Spine): katalog punktów końcowych',
          detail: 'Gdy `Node 113` nauczy się MAC/IP serwera WWW przez ARP lub ruch danych, lokalny **Endpoint Manager (EPM)** wysyła komunikat **COOP** po TCP/SSL do `ALPHA-SPINE-101` i `ALPHA-SPINE-102`. Spiny przechowują autorytatywną bazę **COOP Database** `(VRF/BD, MAC/IP) -> Leaf TEP`.'
        },
        {
          term: 'Uczenie konwersacyjne (Conversational Learning) vs pełne tablice na każdym leafie',
          detail: 'Ponieważ kompletny katalog COOP znajduje się na spinach, `ALPHA-LEAF-101` buforuje zdalne wpisy (`xr` w `show endpoint`) tylko dla aktywnych konwersacji, oszczędzając sprzętowe tablice `N9K-C93180YC-FX3` i kierując nieznane zapytania przez Spine Proxy.'
        },
        {
          term: 'MP-BGP (VPNv4/VPNv6) Route Reflectors na spinach dla L3Out',
          detail: 'Gdy `ALPHA-BL-105/106` (`Node 115/116`) otrzymają prefiksy korporacyjnego WAN (`172.16.0.0/12`) od `WAN-RTR-01/02` (`AS 65500`) przez `L3OUT-WAN-BGP`, Border Leafy redystrybuują je do **MP-BGP** (`AS 65100`) i ogłaszają do **Spine Route Reflectors** (`ALPHA-SPINE-101/102`), które odbijają je do leafów z `VRF-PROD`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Separacja trzech protokołów Control Plane w EuroForge DC-ALPHA',
          detail:
            'Macierz odpowiedzialności Control Plane w ACI:\n```\n+-------------------------------------------------------------------------------+\n| APIC-ALPHA-01/02/03 (Policy Intent Only — NOT in IS-IS / COOP / MP-BGP path!)   |\n+-------------------------------------------------------------------------------+\n         | (OpFlex policy push; BGP RR policy config only)\n         v\n[ALPHA-SPINE-101 / 102]\n  1. IS-IS (overlay-1): Advertises TEPs 10.0.0.0/16 & FTag trees\n  2. COOP Oracle DB:    Stores ALL Pod 1 Endpoint (MAC/IP -> Leaf TEP) mappings\n  3. MP-BGP RR (AS65100): Reflects external L3OUT-WAN-BGP prefixes to Leaves\n         ^                    ^                       ^\n         | IS-IS/COOP/BGP     |                       | eBGP AS 65500\n[ALPHA-LEAF-101..104]    [ALPHA-BL-105/106] <---> [WAN-RTR-01/02]\n  - EPM learns local EP    - Redistributes WAN routes into MP-BGP VPNv4\n```'
        },
        {
          title: 'Dlaczego APIC nie jest BGP Route Reflectorem ani wyrocznią COOP',
          detail: 'Częstym nieporozumieniem jest przekonanie, że APIC uruchamia BGP lub hostuje katalog COOP. W rzeczywistości APIC jedynie wysyła *politykę* wyznaczającą `ALPHA-SPINE-101/102` jako MP-BGP Route Reflectors oraz ustawiającą `AS 65100`. Cały stan wykonawczy IS-IS, COOP i MP-BGP działa wyłącznie na przełącznikach Nexus 9000.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: skonfiguruj ogólnofabryczną politykę **BGP Route Reflector** (`AS 65100`, wskazując `ALPHA-SPINE-101` i `ALPHA-SPINE-102`) w System Settings *przed* wdrożeniem `L3OUT-WAN-BGP` na `Node 115/116`. Ryzyko operacyjne: brak Spine Route Reflectorów sprawi, że Border Leafy nauczą się `172.16.0.0/12` od `WAN-RTR-01/02`, ale nie przekażą tras do `Node 111..114`, powodując ciche czarne dziury dla ruchu wychodzącego `TEN-PRODUCTION`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed modyfikacją fabrycznego BGP ASN lub listy Route Reflectorów (`bgpRRP`) zapisz `show bgp process` oraz `show bgp vpnv4 unicast summary` na `ALPHA-BL-105` i `ALPHA-SPINE-101` wraz z `configSnapshot` w APIC. Nigdy nie zmieniaj aktywnego ASN fabryki w godzinach produkcyjnych; w razie wycieku tras zastosuj filtr route-map w `L3Out` lub przywróć migawkę APIC.'
        }
      ],
      cliTitles: [
        'Inspekcja underlay IS-IS, bazy COOP i sesji MP-BGP RR na Spine (Simulated evidence)',
        'Weryfikacja propagacji tras MP-BGP na Border Leaf oraz tabeli EPM na Leafie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na `ALPHA-SPINE-101` polecenie `show isis adjacency` potwierdza stan `UP` do `Node 111..116`; `show coop internal info` wskazuje zsynchronizowane wpisy punktów końcowych między spinami; `show bgp vpnv4 unicast summary` pokazuje sesje iBGP RR (`AS 65100`) do każdego leafa, a `Node 111` instaluje `172.16.0.0/12` przez TEP `ALPHA-BL-105/106`.',
      comparisonTable: {
        title: 'Macierz trzech protokołów Control Plane ACI vs NX-OS EVPN',
        headers: ['Protokół / Silnik', 'Gdzie działa', 'Co przenosi / śledzi', 'Odpowiednik w NX-OS EVPN'],
        rows: [
          ['IS-IS (`overlay-1`)', 'Leafy + Spiny', 'VTEP `/32` (`10.0.0.0/16`) + drzewa FTag GIPo', 'OSPF / IS-IS / eBGP Underlay + PIM BiDir'],
          ['EPM + COOP', 'Leaf EPM -> Spine Oracle', 'Mapowania Endpoint MAC/IP -> Leaf TEP', 'BGP EVPN Type-2 MAC/IP Advertisement'],
          ['MP-BGP VPNv4/v6 (`AS 65100`)', 'Spiny (RR) <-> Leafy (BL)', 'Zewnętrzne prefiksy L3Out (`172.16.0.0/12`)', 'BGP EVPN Type-5 IP Prefix Advertisement'],
          ['OpFlex (`policyelem`)', 'APIC <-> Leafy/Spiny', 'Stan polityk Tenant/BD/EPG/Contract', 'CLI / NDFC NX-API SSH']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ALPHA-BL-105 odbiera 172.16.0.0/12 przez eBGP z WAN-RTR-01, ale ALPHA-LEAF-101 (Node 111) nie ma tej trasy w VRF-PROD',
          causes: [
            'Polityka APIC BGP Route Reflector (`bgpRRP`) nie została skonfigurowana lub pomija `ALPHA-SPINE-101/102`, blokując odbijanie iBGP VPNv4 w `AS 65100`.',
            'W `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN`) brakuje flagi `Import Route Control` lub odpowiedniego kontraktu do `EPG-WEB`.'
          ],
          resolution: [
            'Sprawdź `show bgp vpnv4 unicast summary vrf overlay-1` na `ALPHA-BL-105`, aby potwierdzić zestawione sesje iBGP do `ALPHA-SPINE-101/102`.',
            'Skonfiguruj `BGP Route Reflector` (`AS 65100`) dla `Node 101/102` w System Settings APIC i zweryfikuj trasę przez `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` na `Node 111`.'
          ]
        },
        {
          symptom: 'Ruch z EPG-WEB (Node 113) do nowo uruchomionej maszyny VM w EPG-APP (Node 111) gubi pakiety okresowo po restarcie spine',
          causes: [
            'Opóźnienie synchronizacji COOP lub nieaktualny wpis po restarcie `ALPHA-SPINE-101` powoduje tymczasowy brak wpisu na jednym ze spinów do czasu synchronizacji EPM.',
            'Sąsiedztwo IS-IS między `Node 111` a `ALPHA-SPINE-101` fluktuuje przez błędy optyczne.'
          ],
          resolution: [
            'Porównaj `show endpoint ip 10.102.1.x` na `Node 111` z `show coop internal info repo ep` na `ALPHA-SPINE-101` i `ALPHA-SPINE-102`.',
            'Sprawdź `show isis event-history` oraz `show interface counters errors` na łączach `100G` między leafem a spinem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco ACI wykorzystuje IS-IS, COOP oraz MP-BGP wewnątrz pojedynczego podu zamiast standardowego BGP EVPN między wszystkimi leafami?',
          a: 'B1-B2: ACI rozdziela role tak, by IS-IS obsługiwał proste ścieżki fizyczne, COOP centralizował wyszukiwanie hostów na spinach bez zalewania wszystkich leafów, a MP-BGP dystrybuował trasy zewnętrzne. Szczegóły Senior: W `DC-ALPHA` IS-IS w `overlay-1` utrzymuje minimalny underlay (tylko `/32` `10.0.0.0/16`) z szybkim ECMP bez ręcznej konfiguracji. Trzymanie pełnego katalogu w Spine **COOP** umożliwia uczenie konwersacyjne na `N9K-C93180YC-FX3`, a **MP-BGP VPNv4** (`AS 65100`) sprawnie roznosi trasy `L3OUT-WAN-BGP`. Dopytanie: Gdzie ACI *jednak* używa BGP EVPN? Między podami i ośrodkami (`Multi-Pod` / `Multi-Site` lub integracja `Golf` L3Out).',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie, jeśli wdrożysz L3OUT-WAN-BGP na ALPHA-BL-105/106 bez skonfigurowania polityki APIC BGP Route Reflector?',
          a: 'B1-B2: Border Leafy odbiorą zewnętrzne trasy WAN od routerów brzegowych, ale żaden leaf obliczeniowy nie otrzyma tych prefiksów. Szczegóły Senior: `ALPHA-BL-105/106` (`Node 115/116`) zestawiają eBGP (`AS 65500`) z `WAN-RTR-01/02` i importują `172.16.0.0/12` do `VRF-PROD`. Ponieważ leafy ACI nie tworzą pełnej siatki iBGP między sobą, polegają na `ALPHA-SPINE-101/102` jako Route Reflectorach (`AS 65100`). Bez ich wskazania w System Settings `Node 111..114` pozostają ślepe na `172.16.0.0/12` i zrzucają ruch wychodzący. Dopytanie: Czy należy wskazać więcej niż jednego spine jako RR? Tak, zawsze co najmniej dwa spiny (`ALPHA-SPINE-101` i `102`) dla redundancji.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób zachowana jest spójność, gdy baza COOP na ALPHA-SPINE-101 różni się od tej na ALPHA-SPINE-102?',
          a: 'B1-B2: Leafy wysyłają aktualizacje punktów końcowych do wszystkich spinów równocześnie, a spiny używają synchronizacji ZeroMQ/COOP i numeracji wersji do uzgadniania tablic. Szczegóły Senior: Gdy EPM na `Node 111` uczy się hosta, publikuje komunikat COOP Citizen jednocześnie do wszystkich aktywnych wyroczni (`ALPHA-SPINE-101/102`). Spiny prowadzą kanał synchronizacji Oracle-to-Oracle (`ZMQ`) ze znacznikami czasu i sekwencjami, uzupełniając brakujące wpisy po restarcie jednego ze spinów. Dopytanie: Co kontroluje tryb `COOP Strict` vs `Compatible`? Wymogi uwierzytelniania/szyfrowania (MD5/ZMQ security) sesji COOP.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj aktualizację tablic przekazywania podczas żywej migracji VM (vMotion) w ACI (EPM/COOP) oraz w fabryce NX-OS BGP EVPN.',
          a: 'B1-B2: W NX-OS EVPN nowy leaf natychmiast rozgłasza trasę BGP EVPN Type-2 ze zwiększonym numerem sekwencji MAC-mobility do wszystkich VTEP; w ACI nowy leaf aktualizuje Spine COOP i informuje stary leaf przez mechanizm bounce/COOP. Szczegóły Senior: Gdy VM z `EPG-APP` przenosi się z `Node 111` na `Node 113` przez `VCENTER-ALPHA-01`, `Node 113` EPM wykrywa lokalnie nowy MAC/IP (przez GARP/RARP/ruch) i aktualizuje `ALPHA-SPINE-101/102` w COOP; jednocześnie `Node 111` instaluje tymczasowy **bounce entry** wskazujący TEP `Node 113`, aby pakiety w locie dotarły do VM przy minimalnych stratach. Dopytanie: Jaka funkcja ACI przyspiesza czyszczenie przy vMotion? Integracja VMM (`VMM-DOM-VMWARE`) wraz z `IP Data-plane Learning` i wyzwalaczami GARP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie IS-IS Underlay, bazy Spine COOP oraz odbijania MP-BGP VPNv4 w Pod 1',
        objectives: [
          'Potwierdzić, że IS-IS `overlay-1` przechowuje wyłącznie TEP `10.0.0.0/16`, nigdy podsieci dzierżawców `10.101.1.0/24`.',
          'Prześledzić, jak `EPM` na `Node 111` aktualizuje `COOP` na `ALPHA-SPINE-101` oraz jak `L3OUT-WAN-BGP` rozchodzi się przez `MP-BGP`.'
        ],
        steps: [
          'Sprawdź `show ip route vrf overlay-1` na `Node 111`, potwierdzając naukę wyłącznie adresów `/32` VTEP w `Pod 1`.',
          'Porównaj lokalny wpis z `show endpoint` na `Node 111` z wyjściem `show coop internal info repo ep` na `ALPHA-SPINE-101`.',
          'Zweryfikuj `show bgp vpnv4 unicast summary vrf overlay-1` na `ALPHA-BL-105` oraz dotarcie `172.16.0.0/12` z `WAN-RTR-01` do `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-arch-ivxlan-forwarding
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-ivxlan-forwarding',
    {
      title: 'Інкапсуляція iVXLAN (Source Class/VNID/прапорці політики) та апаратний розподіл просування Leaf/Spine',
      designBrief:
        'Розберіть пропрієтарні біти заголовка Cisco ACI iVXLAN (Source Class sclass, VNID, Policy Applied, Don’t Learn, Bounce) та простежте точні апаратні шляхи просування через leaf і spine в DC-ALPHA.',
      overview:
        'Стандартний VXLAN (RFC 7348) переносить лише 24-бітний VNI (`VNID`) і базові прапорці, змушуючи фабрики NX-OS EVPN застосовувати звичайні IP ACL або зовнішні фаєрволи. Cisco ACI розширює VXLAN до **iVXLAN (Infrastructure/Internal VXLAN)** — задіюючи зарезервовані поля заголовка VXLAN для перенесення **16-бітного Source Class (`sclass` / `pcTag`)**, прапорців **Policy Applied (`P`)**, **Don’t Learn (`DL`)** і **Bounce (`B`)** разом із 24-бітним **VNID** (Bridge Domain для L2 або VRF для L3). Оскільки `sclass` подорожує в кожному пакеті data plane через `ALPHA-SPINE-101/102`, вихідний leaf у `DC-ALPHA` перевіряє `CON-WEB-TO-APP` у TCAM без відстеження підмереж джерела.',
      keyConcepts: [
        {
          term: 'Анатомія заголовка iVXLAN: Source Group (sclass), VNID та прапорці',
          detail: 'У зовнішньому заголовку `UDP/4789` VXLAN ACI встановлює прапорці **Instance (`I`)**, **Don’t Learn (`DL`)**, **Policy Applied (`P`)**, **Bounce (`B`)** і **Source Policy Applied (`SP`)**, кодує 16-бітний **`sclass`** вихідної EPG у зарезервованому полі Group Policy ID і задає **24-бітний VNID** як VNID Bridge Domain (L2) або VRF (L3).'
        },
        {
          term: 'Розподіл перевірки політики між вхідним (Ingress) та вихідним (Egress) leaf',
          detail: 'Коли `EPG-WEB` (`Node 113`) звертається до `EPG-APP` (`Node 111`) по `TCP/8443`, **якщо `Node 113` вже знає обидва `pcTag`**, він перевіряє `CON-WEB-TO-APP` на вході та виставляє **біт `P` (Policy Applied)**, щоб `Node 111` пропустив повторний пошук у TCAM. Якщо ж `Node 113` не знає `sclass` призначення (через Spine Proxy), `P=0` і політику застосовує **вихідний `Node 111`**.'
        },
        {
          term: 'Біти Bounce (`B`) і Don’t Learn (`DL`) під час міграції ВМ',
          detail: 'Коли ВМ мігрує з `Node 111` на `Node 113`, запізнілі пакети на `Node 111` потрапляють на **bounce entry**; `Node 111` виставляє прапорці **`B` (Bounce) та `DL` (Don’t Learn)** і переінкапсулює трафік до `Node 113`, щоб `Node 113` доставив кадр без помилкового перевивчення віддаленого TEP.'
        },
        {
          term: 'Бюджет зовнішнього MTU (+50 байтів накладних витрат iVXLAN)',
          detail: 'Інкапсуляція iVXLAN додає Outer Ethernet (`14B`) + Outer IPv4 (`20B`) + UDP (`8B`) + iVXLAN (`8B`) = **50 байтів** (54 байти з 802.1Q) поверх внутрішнього кадру. Фабричні порти `DC-ALPHA` працюють із jumbo MTU `9216` (`infra` MTU `9150`/`9216`), щоб пакети `1500B` і `9000B` не фрагментувалися в `overlay-1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Структура пакета ACI iVXLAN і потік рішень просування Leaf-Spine',
          detail:
            'Інкапсуляція iVXLAN (`Node 113` `EPG-WEB` -> `Node 111` `EPG-APP`):\n```\n+-------------+---------------+---------+----------------------------+-----------------+\n| Outer MAC   | Outer IP      | UDP     | iVXLAN Header (8 Bytes)    | Inner L2 Frame  |\n| Leaf113 ->  | Src: 10.0.x.x | DstPort | Flags: I, DL, P, B, SP     | DMAC: AnycastGW |\n| Spine101    | Dst: 10.0.y.y | 4789    | sclass (16-bit EPG pcTag)  | SMAC: Web-VM    |\n|             | (or ProxyTEP) |         | VNID (24-bit VRF or BD ID) | IP: 10.101->102 |\n+-------------+---------------+---------+----------------------------+-----------------+\nForwarding Split:\n- Same-BD L2 Frame: Inner DMAC=Server, VNID = BD-WEB-101 VNID, Outer Dst = Dest Leaf TEP\n- Routed L3 Frame:  Inner DMAC=AnycastMAC, VNID = VRF-PROD VNID, Outer Dst = Dest Leaf TEP\n- Spine Switch:     Forwards purely on Outer IP (overlay-1) OR COOP lookup if Outer Dst = Proxy\n```'
        },
        {
          title: 'Механіка апаратної переінкапсуляції Spine Proxy',
          detail: 'Коли `Node 113` отримує пакет до невідомого в локальному кеші IP у `VRF-PROD` (`BD-APP-102` має `unk-ucast=proxy`), він ставить `Outer Dst IP = Spine Proxy Anycast VTEP`, зберігає `sclass = EPG-WEB` та `VNID = VRF-PROD` і шле до `ALPHA-SPINE-101`. Spine ASIC за один такт знаходить запис у COOP (`VRF-PROD + 10.102.1.20 -> Node 111 TEP`), переписує Outer Dst IP на TEP `Node 111` і відправляє вниз без інспекції портів TCP.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте наскрізний MTU фабрики (`>= 9150B` на аплінках leaf-spine і `MTU 9000` на `IPG-L3OUT-WAN` / `IPG-VPC-ESX-LACP`, якщо ESXi використовує jumbo frames) і наявність zoning-rule для `VRF-PROD`. Операційний ризик: занижений MTU (`1500B` замість `9150B`+) на проміжному лінку IPN у Multi-Pod тихо відкидає кадри iVXLAN із прапорцем DF, ламаючи великі передачі при успішних малих ICMP ping.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо зміна MTU в `IPG-VPC-ESX-LACP` чи налаштувань просування `BD-WEB-101` викликала втрати, зніміть трасування `elam` (`vsh_lc`) на `Node 113`/`Node 111`, перевіривши прапорці `iVXLAN` і коди скидання (`SECURITY_GROUP_DENY`, `MTU_CHECK_FAIL`), та відкотіть відповідну політику `fabricL2MTU` або `BD` через `configRollbackP` в APIC.'
        }
      ],
      cliTitles: [
        'Перевірка апаратного VNID VRF/BD, sclass/pcTag EPG та лічильників на leaf (Simulated evidence)',
        'Налаштування апаратного захоплення ELAM на CloudScale FX3 leaf для перевірки iVXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vlan extended` і `show system internal epm endpoint` показують точні 16-бітний `sclass` (`pcTag`) для `EPG-APP` і 24-бітний `VNID` для `BD-APP-102`/`VRF-PROD`; звіт `elam` підтверджує зовнішню інкапсуляцію `iVXLAN` `UDP/4789` із заповненим `sclass`, бітом `P` при перевірці на вході та відсутність скидів `SECURITY_GROUP_DENY`.',
      comparisonTable: {
        title: 'Стандартний VXLAN (RFC 7348) проти Cisco ACI iVXLAN',
        headers: ['Характеристика заголовка / Data Plane', 'Стандартний VXLAN (RFC 7348 / NX-OS EVPN)', 'Cisco ACI iVXLAN'],
        rows: [
          ['Порт призначення UDP', '4789', '4789 (несумісне використання зарезервованих бітів)'],
          ['Значення 24-бітного VNI / VNID', 'L2VNI (Bridge) або L3VNI (Route)', 'BD VNID (L2) або VRF VNID (L3)'],
          ['Тег джерела безпеки в заголовку', 'Немає (без сторонніх розширень)', '16-бітний `sclass` (`pcTag`) у кожному пакеті'],
          ['Прапорці політики й мобільності', 'Лише біт `I` (валідний VNI)', '`I`, `DL` (Don’t Learn), `P` (Policy Applied), `B` (Bounce), `SP`'],
          ['Контроль безпеки між leaf', 'IP ACL / зовнішній фаєрвол', 'Розподілений TCAM (`sclass` + `dclass` + фільтр) на вході/виході']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Короткий трафік SSH/ICMP між EPG-WEB (Node 113) та EPG-APP (Node 111) працює, але передачі 1500B HTTPS/TLS зависають через Multi-Pod IPN',
          causes: [
            'Проміжний маршрутизатор IPN між `DC-ALPHA` та `DC-BETA` обмежений `1500B` MTU і скидає кадри iVXLAN `1550B` (`DF=1`).',
            'Невідповідність MTU OSPF/BGP або відсутність `system jumbomtu 9216` на інтерфейсі IPN.'
          ],
          resolution: [
            'Перевірте наскрізний jumbo ping із прапорцем DF через шляхи `overlay-1` IPN (`ping -M do -s 9000` / APIC `ipath`).',
            'Підніміть фізичний і підінтерфейсний MTU до `9150`–`9216` на всіх ланках IPN та перевірте `show interface` на аплінках.'
          ]
        },
        {
          symptom: 'Звіт ELAM на ALPHA-LEAF-101 показує скидання пакета з причиною SECURITY_GROUP_DENY попри налаштований CON-WEB-TO-APP',
          causes: [
            'Вхідний пакет прибув із неочікуваним `sclass` (`0` або чужий `pcTag`, наприклад через неправильну класифікацію L3Out `ExtEPG`).',
            'Напрямок фільтра `CON-WEB-TO-APP` переплутано (`EPG-APP` як споживач замість постачальника для порту призначення `TCP/8443`).'
          ],
          resolution: [
            'Перевірте `sclass` і `dclass` у `elam report` та зіставте через `moquery -c fvAEPg -f \'fv.AEPg.pcTag=="<tag>"\'`.',
            'Переконайтеся в правильності напрямку фільтрів `CON-WEB-TO-APP` (увімкнено `Reverse Filter Ports` для зворотного TCP) і перевірте `show zoning-rule`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco ACI може застосовувати політики безпеки EPG між стійками без величезних IP ACL на кожному leaf-комутаторі?',
          a: 'B1-B2: Бо ACI вкладає ідентифікатор групи джерела (`sclass`) прямо в заголовок пакета iVXLAN, тож комутатори перевіряють компактні правила група-до-групи в TCAM замість по-IP списків ACL. Деталі Senior: На `ALPHA-LEAF-101` таблиця `show zoning-rule` оперує трійками `(src_pcTag, dst_pcTag, filter)` у CloudScale TCAM. Навіть якщо `EPG-WEB` розростеться з 5 до 500 ВМ на `Node 111..114`, правило в TCAM лишається єдиним, бо кожен пакет несе `sclass` `EPG-WEB` всередині iVXLAN. Уточнення: Як це працює для зовнішнього `L3OUT-WAN-BGP`? `ALPHA-BL-105` класифікує вхідний IP за `EXTEPG-CORP-WAN` (`actrlPfxEntry`) і проставляє `sclass` перед входом у фабрику.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому різниця між значенням VNID у заголовку iVXLAN для мостового (в межах одного BD) та маршрутизованого (між різними BD) трафіку?',
          a: 'B1-B2: L2-трафік у межах одного Bridge Domain використовує VNID цього Bridge Domain для пошуку MAC на виході, а маршрутизований L3-трафік використовує VNID VRF для пошуку IP. Деталі Senior: У `BD-WEB-101` обмін між `10.101.1.10` і `10.101.1.20` несе VNID `BD-WEB-101` та MAC призначення. Коли `10.101.1.10` (`EPG-WEB`) звертається до `10.102.1.20` (`EPG-APP` у `BD-APP-102`), вхідний leaf маршрутизує пакет на Anycast Gateway MAC, підставляє VNID `VRF-PROD` і шле до `Node 111` для L3-перезапису на виході. Уточнення: Звідки вихідний leaf знає, в який VLAN/BD віддати маршрутизований пакет? Зі своєї локальної таблиці EPM для `(VRF-PROD, 10.102.1.20)`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть призначення біта Policy Applied (`P`) в iVXLAN і коли перевірка переноситься з вхідного leaf на вихідний.',
          a: 'B1-B2: Біт `P` повідомляє вихідному leaf, що вхідний leaf уже перевірив контракт — або залишає перевірку вихідному leaf, якщо вхідний не знав групу призначення. Деталі Senior: Якщо `Node 113` (`EPG-WEB`) уже кешує `10.102.1.20` (`pcTag` `EPG-APP`) у локальній таблиці EPM `xr`, він перевіряє `CON-WEB-TO-APP` на вході й ставить `P=1`, звільняючи `Node 111` від повторної перевірки. Якщо ж `10.102.1.20` не закешовано на `Node 113` (йде через Spine Proxy) або трафік прийшов із Shared Services/L3Out без повного контексту, `P=0` і `Node 111` застосовує `(sclass -> EPG-APP)` на виході. Уточнення: Що може піти не так за асиметричних контрактів? Контракти мають бути коректно спрямовані або мати `Reverse Filter Ports`, щоб жоден бік не обійшов TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи можуть сторонні гіпервізорні VTEP або стандартні комутатори NX-OS EVPN напряму термінувати тунелі ACI iVXLAN у DC-ALPHA?',
          a: 'B1-B2: Ні, ACI iVXLAN використовує пропрієтарні поля заголовка (`sclass`, `P`, `B`, `DL`), яких не розуміють стандартні RFC 7348 VTEP, тож зовнішня інтеграція вимагає VLAN, L3Out або Multi-Site EVPN. Деталі Senior: Стандартні NX-OS EVPN (`NDFC`) або NSX очікують нульові зарезервовані біти (`0x08000000`) за RFC 7348 і не підтримують семантику COOP/`sclass`; надсилання сирого iVXLAN призведе до дропів заголовка. Зʼєднання `DC-ALPHA` ACI з NX-OS EVPN потребує L3Out (`ALPHA-BL-105/106`) або трансляції Multi-Site/EVPN на межі spine/BGW. Уточнення: А як щодо віртуального комутатора Cisco AVE? Cisco AVE (`ACI Virtual Edge`) спеціально підтримує OpFlex/iVXLAN під керуванням APIC на відміну від сторонніх VTEP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Декодування sclass, VNID та прапорців політики iVXLAN між ASIC leaf і spine',
        objectives: [
          'Зіставити `BD-WEB-101` (`VNID`), `VRF-PROD` (`VNID`) та `EPG-WEB`/`EPG-APP` (`pcTag`/`sclass`) у таблицях leaf.',
          'Простежити, коли біт `P` виставляється на вході, а коли перевірка відкладається на вихідний leaf.'
        ],
        steps: [
          'Виконайте `show vlan extended` і `show vrf TEN-PRODUCTION:VRF-PROD` на `Node 111`, щоб зафіксувати апаратні значення `VNID` і `pcTag`.',
          'Порівняйте потік до відомого одержувача з потоком до невідомого (через Spine Proxy), відстеживши лічильники `zoning-rule` на вході й виході.',
          'Перевірте зростання лічильників `show zoning-rule` під час звернення `EPG-WEB` до `EPG-APP` на порт `TCP/8443`.'
        ]
      }
    },
    {
      title: 'Enkapsulacja iVXLAN (Source Class/VNID/flagi polityki) i sprzętowy podział przekazywania Leaf/Spine',
      designBrief:
        'Rozbierz na czynniki pierwsze autorskie bity nagłówka Cisco ACI iVXLAN (Source Class sclass, VNID, Policy Applied, Don’t Learn, Bounce) i prześledź dokładne ścieżki sprzętowe między leafem a spinem w DC-ALPHA.',
      overview:
        'Standardowy VXLAN (RFC 7348) przenosi wyłącznie 24-bitowe VNI (`VNID`) i podstawowe flagi, zmuszając fabryki NX-OS EVPN do stosowania klasycznych list IP ACL lub zewnętrznych zapór. Cisco ACI rozszerza VXLAN do **iVXLAN (Infrastructure/Internal VXLAN)** — wykorzystując zarezerwowane pola nagłówka VXLAN do przenoszenia **16-bitowego Source Class (`sclass` / `pcTag`)**, flag **Policy Applied (`P`)**, **Don’t Learn (`DL`)** i **Bounce (`B`)** obok 24-bitowego **VNID** (Bridge Domain dla L2 lub VRF dla L3). Ponieważ `sclass` wędruje w każdym pakiecie data plane przez `ALPHA-SPINE-101/102`, leaf wyjściowy w `DC-ALPHA` egzekwuje `CON-WEB-TO-APP` w sprzętowym TCAM bez śledzenia podsieci źródłowych.',
      keyConcepts: [
        {
          term: 'Anatomia nagłówka iVXLAN: Source Group (sclass), VNID i flagi',
          detail: 'W zewnętrznym nagłówku `UDP/4789` VXLAN ACI ustawia flagi **Instance (`I`)**, **Don’t Learn (`DL`)**, **Policy Applied (`P`)**, **Bounce (`B`)** oraz **Source Policy Applied (`SP`)**, koduje 16-bitowy **`sclass`** źródłowego EPG w zarezerwowanym polu Group Policy ID i przypisuje **24-bitowy VNID** do VNID Bridge Domain (L2) lub VRF (L3).'
        },
        {
          term: 'Podział egzekwowania polityki między leaf wejściowy (Ingress) a wyjściowy (Egress)',
          detail: 'Gdy `EPG-WEB` (`Node 113`) wysyła `TCP/8443` do `EPG-APP` (`Node 111`), **jeśli `Node 113` zna już oba `pcTag`**, sprawdza `CON-WEB-TO-APP` na wejściu i ustawia **bit `P` (Policy Applied)**, dzięki czemu `Node 111` pomija powtórne sprawdzanie TCAM. Gdy `Node 113` nie zna `sclass` celu (ruch przez Spine Proxy), `P=0` i politykę egzekwuje **wyjściowy `Node 111`**.'
        },
        {
          term: 'Bity Bounce (`B`) i Don’t Learn (`DL`) podczas migracji VM',
          detail: 'Gdy VM przenosi się z `Node 111` na `Node 113`, pakiety w drodze trafiające na `Node 111` uderzają w tymczasowy **bounce entry**; `Node 111` ustawia bity **`B` (Bounce) i `DL` (Don’t Learn)** i przeenkapsulowuje ruch do `Node 113`, aby `Node 113` dostarczył pakiet bez błędnego ponownego uczenia zdalnego TEP.'
        },
        {
          term: 'Budżet zewnętrznego MTU (+50 bajtów narzutu iVXLAN)',
          detail: 'Enkapsulacja iVXLAN dodaje Outer Ethernet (`14B`) + Outer IPv4 (`20B`) + UDP (`8B`) + iVXLAN (`8B`) = **50 bajtów** (54 bajty z 802.1Q) do wewnętrznej ramki. Porty fabryczne `DC-ALPHA` działają z jumbo MTU `9216` (`infra` MTU `9150`/`9216`), dzięki czemu ramki `1500B` i `9000B` nie ulegają fragmentacji w `overlay-1`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Struktura pakietu ACI iVXLAN i logika przekazywania Leaf-Spine',
          detail:
            'Enkapsulacja iVXLAN (`Node 113` `EPG-WEB` -> `Node 111` `EPG-APP`):\n```\n+-------------+---------------+---------+----------------------------+-----------------+\n| Outer MAC   | Outer IP      | UDP     | iVXLAN Header (8 Bytes)    | Inner L2 Frame  |\n| Leaf113 ->  | Src: 10.0.x.x | DstPort | Flags: I, DL, P, B, SP     | DMAC: AnycastGW |\n| Spine101    | Dst: 10.0.y.y | 4789    | sclass (16-bit EPG pcTag)  | SMAC: Web-VM    |\n|             | (or ProxyTEP) |         | VNID (24-bit VRF or BD ID) | IP: 10.101->102 |\n+-------------+---------------+---------+----------------------------+-----------------+\nForwarding Split:\n- Same-BD L2 Frame: Inner DMAC=Server, VNID = BD-WEB-101 VNID, Outer Dst = Dest Leaf TEP\n- Routed L3 Frame:  Inner DMAC=AnycastMAC, VNID = VRF-PROD VNID, Outer Dst = Dest Leaf TEP\n- Spine Switch:     Forwards purely on Outer IP (overlay-1) OR COOP lookup if Outer Dst = Proxy\n```'
        },
        {
          title: 'Mechanizm sprzętowej re-enkapsulacji Spine Proxy',
          detail: 'Gdy `Node 113` odbierze pakiet do nieznanego w lokalnym cache adresu IP w `VRF-PROD` (`BD-APP-102` ma `unk-ucast=proxy`), wpisuje `Outer Dst IP = Spine Proxy Anycast VTEP`, zachowuje `sclass = EPG-WEB` oraz `VNID = VRF-PROD` i wysyła do `ALPHA-SPINE-101`. Spine ASIC w jednym cyklu wykonuje lookup COOP (`VRF-PROD + 10.102.1.20 -> Node 111 TEP`), podmienia Outer Dst IP na TEP `Node 111` i przekazuje pakiet w dół bez analizy portów TCP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj spójny MTU w fabryce (`>= 9150B` na uplinkach leaf-spine i `MTU 9000` na `IPG-L3OUT-WAN` / `IPG-VPC-ESX-LACP` dla ramek jumbo ESXi) oraz obecność reguł zoning-rule dla `VRF-PROD`. Ryzyko operacyjne: zbyt niski MTU (`1500B` zamiast `9150B`+) na łączu pośrednim IPN w Multi-Pod po cichu odrzuca pakiety iVXLAN z bitem DF, blokując duże transfery przy działających małych pingach ICMP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli zmiana MTU w `IPG-VPC-ESX-LACP` lub parametrów `BD-WEB-101` wywoła straty pakietów, wykonaj zrzut `elam` (`vsh_lc`) na `Node 113`/`Node 111`, weryfikując flagi `iVXLAN` i kody odrzucenia (`SECURITY_GROUP_DENY`, `MTU_CHECK_FAIL`), a następnie wycofaj politykę `fabricL2MTU` lub `BD` poprzez `configRollbackP` w APIC.'
        }
      ],
      cliTitles: [
        'Inspekcja sprzętowego VNID VRF/BD, sclass/pcTag EPG oraz liczników na leafie (Simulated evidence)',
        'Konfiguracja sprzętowego przechwytywania ELAM na CloudScale FX3 leaf dla iVXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vlan extended` i `show system internal epm endpoint` ujawniają dokładny 16-bitowy `sclass` (`pcTag`) dla `EPG-APP` oraz 24-bitowy `VNID` dla `BD-APP-102`/`VRF-PROD`; raport `elam` potwierdza zewnętrzną enkapsulację `iVXLAN` `UDP/4789` z wypełnionym `sclass`, ustawionym bitem `P` przy egzekwowaniu na wejściu i brakiem odrzuceń `SECURITY_GROUP_DENY`.',
      comparisonTable: {
        title: 'Standardowy VXLAN (RFC 7348) vs Cisco ACI iVXLAN',
        headers: ['Cecha nagłówka / Data Plane', 'Standardowy VXLAN (RFC 7348 / NX-OS EVPN)', 'Cisco ACI iVXLAN'],
        rows: [
          ['Port docelowy UDP', '4789', '4789 (niekompatybilne użycie bitów zarezerwowanych)'],
          ['Znaczenie 24-bitowego VNI / VNID', 'L2VNI (Bridge) lub L3VNI (Route)', 'BD VNID (L2) lub VRF VNID (L3)'],
          ['Znacznik źródłowy bezpieczeństwa', 'Brak (bez zewnętrznych rozszerzeń)', '16-bitowy `sclass` (`pcTag`) w każdym pakiecie'],
          ['Flagi polityki i mobilności', 'Wyłącznie bit `I` (ważny VNI)', '`I`, `DL` (Don’t Learn), `P` (Policy Applied), `B` (Bounce), `SP`'],
          ['Egzekwowanie między leafami', 'IP ACL / zewnętrzna zapora', 'Rozproszony TCAM (`sclass` + `dclass` + filtr) na wejściu/wyjściu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Mały ruch SSH/ICMP między EPG-WEB (Node 113) i EPG-APP (Node 111) działa, ale transfery 1500B HTTPS/TLS zacinają się przez Multi-Pod IPN',
          causes: [
            'Pośredni router IPN między `DC-ALPHA` i `DC-BETA` ma limit `1500B` MTU i zrzuca pakiety iVXLAN `1550B` (`DF=1`).',
            'Niezgodność MTU OSPF/BGP lub brak `system jumbomtu 9216` na łączu IPN.'
          ],
          resolution: [
            'Sprawdź pełnościeżkowy jumbo ping z bitem DF w `overlay-1` przez IPN (`ping -M do -s 9000` / APIC `ipath`).',
            'Zwiększ fizyczne i podinterfejsowe MTU do `9150`–`9216` na całej ścieżce IPN i zweryfikuj `show interface` na uplinkach.'
          ]
        },
        {
          symptom: 'Raport ELAM na ALPHA-LEAF-101 pokazuje zrzucenie pakietu z powodu SECURITY_GROUP_DENY mimo skonfigurowanego CON-WEB-TO-APP',
          causes: [
            'Pakiet źródłowy dotarł z nieoczekiwanym `sclass` (`0` lub obcy `pcTag`, np. przez błędną klasyfikację L3Out `ExtEPG`).',
            'Kierunek filtra `CON-WEB-TO-APP` został odwrócony (`EPG-APP` jako konsument zamiast dostawcy dla portu docelowego `TCP/8443`).'
          ],
          resolution: [
            'Sprawdź `sclass` i `dclass` w raporcie `elam` oraz powiąż z `moquery -c fvAEPg -f \'fv.AEPg.pcTag=="<tag>"\'`.',
            'Zweryfikuj kierunek filtrów `CON-WEB-TO-APP` (włączone `Reverse Filter Ports` dla zwrotnego TCP) i sprawdź `show zoning-rule`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco ACI może egzekwować polityki bezpieczeństwa EPG między szafami bez utrzymywania wielkich list IP ACL na każdym leafie?',
          a: 'B1-B2: Ponieważ ACI umieszcza identyfikator grupy źródłowej (`sclass`) bezpośrednio w nagłówku iVXLAN, dzięki czemu przełączniki dopasowują zwarte reguły grupa-do-grupy w TCAM zamiast list opartych na IP. Szczegóły Senior: Na `ALPHA-LEAF-101` `show zoning-rule` przechowuje trójki `(src_pcTag, dst_pcTag, filter)` w CloudScale TCAM. Nawet gdy `EPG-WEB` urośnie z 5 do 500 VM na `Node 111..114`, wpis TCAM pozostaje pojedynczy, bo każdy pakiet niesie `sclass` `EPG-WEB` w iVXLAN. Dopytanie: Jak działa to dla zewnętrznego `L3OUT-WAN-BGP`? `ALPHA-BL-105` klasyfikuje źródłowe IP według `EXTEPG-CORP-WAN` (`actrlPfxEntry`) i wpisuje `sclass` przed wejściem do fabryki.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica między wartością VNID w nagłówku iVXLAN dla ruchu mostkowanego (ten sam BD) a trasowanego (między różnymi BD)?',
          a: 'B1-B2: Ruch L2 w obrębie jednego Bridge Domain używa VNID Bridge Domain do wyszukania MAC na wyjściu, natomiast ruch trasowany L3 używa VNID VRF do wyszukania IP. Szczegóły Senior: W `BD-WEB-101` pakiet między `10.101.1.10` i `10.101.1.20` przenosi VNID `BD-WEB-101` i docelowy MAC hosta. Gdy `10.101.1.10` (`EPG-WEB`) łączy się z `10.102.1.20` (`EPG-APP` w `BD-APP-102`), leaf wejściowy trasuje pakiet na Anycast Gateway MAC, zmienia VNID na VNID `VRF-PROD` i wysyła do `Node 111` w celu przepisania L3 na wyjściu. Dopytanie: Skąd leaf wyjściowy wie, na który VLAN/BD wysłać trasowany pakiet? Ze swojej lokalnej tablicy EPM dla `(VRF-PROD, 10.102.1.20)`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij rolę bitu Policy Applied (`P`) w iVXLAN oraz moment, w którym egzekwowanie przechodzi z leafa wejściowego na wyjściowy.',
          a: 'B1-B2: Bit `P` informuje leaf wyjściowy, czy leaf wejściowy sprawdził już kontrakt — unikając podwójnego sprawdzania albo wymuszając sprawdzenie na wyjściu, gdy wejście nie znało grupy celu. Szczegóły Senior: Jeśli `Node 113` (`EPG-WEB`) buforuje już `10.102.1.20` (`pcTag` `EPG-APP`) w lokalnej tabeli EPM `xr`, ocenia `CON-WEB-TO-APP` na wejściu i ustawia `P=1`, zwalniając `Node 111` z powtórnego lookupu. Gdy jednak `10.102.1.20` nie jest znane na `Node 113` (ruch przez Spine Proxy) lub pochodzi z L3Out/Shared Services bez pełnego kontekstu, `P=0` i `Node 111` sprawdza `(sclass -> EPG-APP)` na wyjściu. Dopytanie: Co może zawieść przy asymetrycznych kontraktach? Reguły muszą być poprawnie skierowane z `Reverse Filter Ports`, aby żadna strona nie ominęła TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy zewnętrzne VTEP hiperwizorów lub standardowe przełączniki NX-OS EVPN mogą bezpośrednio terminować tunele Cisco ACI iVXLAN w DC-ALPHA?',
          a: 'B1-B2: Nie, ACI iVXLAN korzysta z własnych pól nagłówka (`sclass`, `P`, `B`, `DL`), których standardowe VTEP RFC 7348 nie rozumieją, więc integracja wymaga VLAN, L3Out lub Multi-Site EVPN. Szczegóły Senior: Zwykłe NX-OS EVPN (`NDFC`) czy NSX oczekują wyzerowanych bitów zarezerwowanych RFC 7348 (`0x08000000`) i nie obsługują semantyki COOP/`sclass`; wysłanie surowego iVXLAN skończy się odrzuceniem ramki. Połączenie `DC-ALPHA` ACI z NX-OS EVPN wymaga granicy L3Out (`ALPHA-BL-105/106`) lub translacji Multi-Site/EVPN na warstwie spine/BGW. Dopytanie: A co z przełącznikiem wirtualnym Cisco AVE? Cisco AVE (`ACI Virtual Edge`) jest specjalnie przystosowane do OpFlex/iVXLAN pod kontrolą APIC w przeciwieństwie do obcych VTEP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie sclass, VNID i flag polityki iVXLAN między ASIC leafa a spina',
        objectives: [
          'Powiązać `BD-WEB-101` (`VNID`), `VRF-PROD` (`VNID`) oraz `EPG-WEB`/`EPG-APP` (`pcTag`/`sclass`) w tablicach leafa.',
          'Prześledzić, kiedy bit `P` jest ustawiany na wejściu, a kiedy egzekwowanie przechodzi na leaf wyjściowy.'
        ],
        steps: [
          'Uruchom `show vlan extended` i `show vrf TEN-PRODUCTION:VRF-PROD` na `Node 111`, zapisując sprzętowe wartości `VNID` i `pcTag`.',
          'Porównaj przepływ do znanego celu z przepływem przez Spine Proxy, obserwując liczniki trafień `zoning-rule` na wejściu i wyjściu.',
          'Zweryfikuj przyrost liczników `show zoning-rule`, gdy `EPG-WEB` łączy się z `EPG-APP` na porcie `TCP/8443`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-arch-apic-leaf-spine-roles
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-apic-leaf-spine-roles',
    {
      title: 'Розділення Management Plane (APIC), Control Plane (IS-IS/COOP/BGP) та Data Plane (ASIC Leaf/Spine)',
      designBrief:
        'Забезпечте чітке розділення трьох площин у EuroForge DC-ALPHA: шардований management plane кластера APIC, автономний control plane на комутаторах (IS-IS/COOP/MP-BGP) та апаратний data plane ASIC.',
      overview:
        'Ключовою перевагою Cisco ACI є **сувора фізична й логічна ізоляція трьох операційних площин**: **Management Plane** (`APIC-ALPHA-01/02/03` — GUI, REST API, шардування MIT, збір аварій і телеметрії), **Control Plane** (розподілений між `ALPHA-LEAF-101..106` і `ALPHA-SPINE-101/102` — IS-IS, COOP, EPM, LACP, MP-BGP) та **Data Plane** (апаратні ASIC CloudScale на `N9K-C93180YC-FX3` і `N9K-C9508`, що просувають пакети на швидкості лінії). Принципово важливо: **жоден транзитний пакет тенантів ніколи не проходить через APIC**, навіть під час оновлення чи перезавантаження кластера APIC.',
      keyConcepts: [
        {
          term: 'Management Plane: кворум 3-вузлового шардованого кластера APIC',
          detail: 'EuroForge розгортає 3 контролери APIC (`APIC-ALPHA-01/02/03`, OOB `10.250.0.11/.12/.13/24`), які зберігають MIT у **32 шардах бази даних** із **3-кратною реплікацією** (`1 лідер + 2 послідовники` на шард). Непарна кількість вузлів (`>=3`) запобігає split-brain при відмові чи перезавантаженні одного APIC.'
        },
        {
          term: 'Control Plane живе суворо на комутаторах, а не на APIC',
          detail: 'Після того як APIC передав намір політики (`fvBD`, `fvCtx`, `bgpRRP`) через OpFlex, комутатори самостійно підтримують **IS-IS** (`overlay-1`), **COOP**, **EPM**, **LACP/MCP/LLDP** та **MP-BGP** (`AS 65100` до `WAN-RTR-01/02`). APIC лише асинхронно зчитує операційний стан і лічильники.'
        },
        {
          term: 'Data Plane: апаратне просування ASIC і розподілене застосування політик',
          detail: 'Кожен пакет на `ALPHA-LEAF-101` проходить конвеєр CloudScale ASIC: вхідний порт/VLAN -> класифікація `sclass` -> пошук L2 MAC або L3 LPM (`VRF-PROD`) -> TCAM-контракт `zoning-rule` -> інкапсуляція iVXLAN через `ALPHA-SPINE-101/102`. CPU комутатора та APIC не беруть участі в транзиті.'
        },
        {
          term: 'Ізоляція управління OOB (`mgmt:oob`) та In-Band (`mgmt:inb`)',
          detail: 'Звʼязок OpFlex і DHCP між APIC і комутаторами ЗАВЖДИ йде через **Infra VLAN `3967`** в `overlay-1` (ніколи не через OOB!). Водночас адмінський SSH/HTTPS, NTP, SNMP, Syslog та `NDO-CLUSTER-01` (`10.250.0.50`) звертаються до APIC і комутаторів через виділену мережу OOB (`10.250.0.0/24`) або контрактний EPG `mgmt:inb`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Схема ізоляції трьох площин у EuroForge DC-ALPHA',
          detail:
            'Діаграма розділення площин ACI:\n```\n  [MANAGEMENT PLANE]  APIC-ALPHA-01 / 02 / 03 (OOB 10.250.0.11..13, 32 MIT Shards)\n                             |  (Infra VLAN 3967: OpFlex Policy Push & Telemetry ONLY)\n                             v\n  [CONTROL PLANE]     Leafs (EPM/LACP/BGP) <===COOP / IS-IS / MP-BGP===> Spines (RR / COOP)\n                             |  (Zero APIC dependency for runtime routing/learning)\n                             v\n  [DATA PLANE]        Leaf ASIC (sclass/TCAM/iVXLAN) ==100G==> Spine ASIC ==100G==> Egress Leaf\n                             ^  (Wire-speed hardware forwarding; APIC never in packet path)\n```\n*Примітка: мережа OOB `10.250.0.0/24` зʼєднує робочі станції адмінів і `NDO-CLUSTER-01` із портами `mgmt0` окремо від `overlay-1`.*'
        },
        {
          title: 'Чому лідери шардів APIC і кворум визначають право запису',
          detail: 'Кожне піддерево MIT детерміновано хешується в один із 32 шардів; кожен шард має одного **лідера Data Layer** серед `APIC-ALPHA-01/02/03`. Запис на будь-який APIC пересилається лідеру шарду й реплікується щонайменше одному послідовнику (`кворум >= 2 з 3`). При одночасній втраті двох APIC уцілілий контролер переходить у **режим лише для читання** для захисту від split-brain.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: підключайте `APIC-ALPHA-01`, `02` і `03` до трьох *різних* leaf-комутаторів (`Node 111`, `112`, `113`) та перевірте `acidiag avread` у стані `fully-fit` на всіх 3 вузлах перед змінами політик. Операційний ризик: підключення всіх 3 APIC до одного leaf або робота 2-вузлового кластера без кворуму створює єдину точку відмови для всього management plane.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед оновленням ПЗ APIC (`6.0(x)`) чи редагуванням контрактів `mgmt:oob` / `mgmt:inb` переконайтеся у кворумі `3/3 fully-fit`, вивантажте зашифровану копію `configExportP` на `10.250.0.50` і перевірте доступність консолі CIMC на всіх трьох APIC. Якщо зміна OOB заблокує SSH/HTTPS, зайдіть через CIMC KVM і відкотіть `uni/tn-mgmt` до збереженого знімка.'
        }
      ],
      cliTitles: [
        'Перевірка кворуму шардів кластера APIC і стану Management Plane (Simulated evidence)',
        'Перевірка автономності Control Plane та апаратного Data Plane на ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` підтверджує `3` активні APIC (`fully-fit`); `acidiag rvread` показує всі `32` шарди реплікованими між `APIC-ALPHA-01/02/03` без жодного `diverged`; на `Node 111` `show interface mgmt0` показує піднятий OOB `10.250.0.x/24`, поки `EPM`, `BGP` і лічильники ASIC працюють локально.',
      comparisonTable: {
        title: 'Порівняння трьох площин архітектури ACI між компонентами',
        headers: ['Операційна площина', 'Основні вузли / процеси', 'Використані протоколи', 'Наслідок деградації площини'],
        rows: [
          ['Management Plane', 'APIC-ALPHA-01/02/03 (`policyMgr`, `nginx`, шарди БД)', 'HTTPS REST, OpFlex (Infra VLAN 3967), OOB SSH', 'Блокування правок/телеметрії за <2 APIC; живий трафік не страждає'],
          ['Control Plane', 'CPU Leaf/Spine (`isis`, `coop`, `epm`, `bgp`, `lacp`)', 'IS-IS, COOP, MP-BGP VPNv4, LACP, ARP/ND', 'Збій вивчення маршрутів/хостів; поточні потоки ASIC тривають'],
          ['Data Plane', 'CloudScale ASIC (`N9K-C93180YC-FX3` і `N9K-C9508`)', 'iVXLAN (`UDP/4789`), Ethernet, IPv4/IPv6', 'Негайна втрата пакетів або затримка на уражених лінках']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI APIC переходить у режим лише для читання («Cluster is in minority / quorum lost»), тоді як сервери в TEN-PRODUCTION працюють без перебоїв',
          causes: [
            '`APIC-ALPHA-02` та `APIC-ALPHA-03` втратили звʼязок в Infra VLAN `3967` (наприклад, через обслуговування двох leaf або обрив аплінків APIC), залишивши `APIC-ALPHA-01` із кворумом `1 з 3`.',
            'Сервіс бази даних (`ifc_dbgd` / `data-layer`) аварійно завершився одночасно на двох контролерах.'
          ],
          resolution: [
            'Виконайте `acidiag avread` і `acidiag rvread` через CIMC/SSH на кожному APIC, щоб визначити вузли поза станом `fully-fit`.',
            'Відновіть лінки Infra VLAN `3967` для `APIC-ALPHA-02/03` (`Node 112/113`) для автоматичного повернення кворуму `2-з-3` — НЕ перезавантажуйте комутатори, бо data plane здоровий.'
          ]
        },
        {
          symptom: 'Інженери відкривають GUI APIC-ALPHA-01 на 10.250.0.11, але не можуть підключитися по SSH до ALPHA-LEAF-101 mgmt0 (10.250.0.x)',
          causes: [
            'Політика OOB у тенанті `mgmt` (`uni/tn-mgmt/mgmtp-default/oob-default`) не має контракту `mgmtOoB` або статичного призначення IP (`mgmtRsOoBStNode`) для `Node 111`.',
            'Фізичний кабель `mgmt0` на `Node 111` відʼєднаний або помилково налаштований на комутаторі OOB (`10.250.0.1`).'
          ],
          resolution: [
            'Перевірте `show interface mgmt0` на `Node 111` (зайшовши через APIC `ssh leaf111` по Infra VLAN `3967`!), щоб упевнитися у фізичному лінку та IP OOB.',
            'Перевірте статичні OOB-привʼязки `uni/tn-mgmt` і правила контракту OOB для `TCP/22` із робочої станції адміністратора.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо всі три контролери APIC стоять поза шляхом передачі даних, як інженер може дістатися CLI leaf-комутатора при відмові його порту mgmt0?',
          a: 'B1-B2: До будь-якого leaf можна підключитися по SSH безпосередньо з APIC через внутрішній Infra VLAN `3967` (`overlay-1`) за його фабричною адресою TEP. Деталі Senior: Оскільки `APIC-ALPHA-01/02/03` підключені до `ALPHA-LEAF-101..103` у Infra VLAN `3967`, `overlay-1` завжди надає резервний внутрішній канал до `10.0.x.x` TEP кожного комутатора навіть при збої зовнішньої мережі OOB `10.250.0.0/24`. І навпаки, якщо OOB відмовив на самому APIC, використовується CIMC KVM або попередньо налаштований In-Band (`mgmt:inb`) EPG. Уточнення: Що має бути налаштовано в `uni/tn-mgmt`, щоб `mgmt0` взагалі працював? Зовнішня підмережа OOB (`mgmtExtMgmtEntity`) та контракт для SSH/HTTPS/SNMP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Cisco вимагає мінімум 3 APIC у продакшені (APIC-ALPHA-01/02/03) і не рекомендує кластер із 2 APIC?',
          a: 'B1-B2: Три APIC дають більшість кворуму (2 з 3), тому кластер лишається придатним до запису при втраті одного контролера, тоді як кластер із 2 вузлів не може розвʼязати нічию при розриві. Деталі Senior: База даних APIC працює за мажоритарним консенсусом (`32 шарди x 3 репліки`). За 3 вузлів втрата `APIC-ALPHA-02` залишає `01 + 03` (`2/3` кворуму) з повним правом запису. За 2 вузлів втрата одного дає `1/2` (50%), переводячи вцілілого в режим лише для читання, бо він не відрізнить мертвого сусіда від розірваного каналу. Уточнення: Чому не 4 APIC? Парна кількість вузлів витримує ту саму відмову `1` вузла, що й `3` (`кворум 3/4` проти `2/3`), тому обирають непарні (`3`, `5` або `7`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть, що саме виконується на APIC, що на Spine і що на Leaf, коли на ALPHA-BL-105 піднімається новий BGP-сусід L3Out.',
          a: 'B1-B2: APIC зберігає декларативну політику BGP, `ALPHA-BL-105` веде реальну сесію eBGP із WAN-маршрутизатором, а `ALPHA-SPINE-101/102` розповсюджують отримані маршрути всередині через MP-BGP. Деталі Senior: APIC ніколи не відкриває `TCP/179` до `WAN-RTR-01` (`AS 65500`); APIC `policyMgr` передає `l3extOut` / `bgpPeerP` через OpFlex на `Node 115`. `Node 115` встановлює eBGP (`VRF-PROD`), імпортує `172.16.0.0/12` в `MP-BGP VPNv4` (`AS 65100`), відправляє до Spine Route Reflector (`Node 101/102`) і приймає трафік WAN безпосередньо в ASIC `Node 115`. Уточнення: Як GUI APIC показує статус сусіда BGP? Підписуючись на операційні обʼєкти (`bgpPeerEntry`), що передаються з `Node 115` по `overlay-1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Колега пропонує поставити 1-вузловий APIC для економії в DR-GAMMA або розгорнути всі 3 APIC DC-ALPHA як ВМ на одному хості ESXi. Розкритикуйте обидві ідеї.',
          a: 'B1-B2: Один APIC не має резервування для змін політик і оновлень, а розміщення 3 віртуальних APIC на одному ESXi створює критичну циклічну залежність (куряче яйце) і єдину точку відмови. Деталі Senior: Стандартні виробничі APIC — це фізичні сервери Cisco UCS C-Series; запуск усіх 3 APIC на одному ESXi означає втрату всього керування за відмови одного хоста, а при холодному перезавантаженні фабрики ESXi може не підняти ВМ APIC, потрібні самому кластеру для VMM/DHCP! 1-вузловий APIC при будь-якому збої або оновленні блокує керування й моніторинг по всьому `DR-GAMMA`. Завжди розгортайте 3 фізичні APIC на 3 різних leaf (`Node 111`, `112`, `113`). Уточнення: Коли допустимі віртуальні APIC (`vAPIC`)? Лише в спеціально валідованих Cisco Mini-ACI або зовнішніх керуючих кластерах із суворою ізоляцією ресурсів.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит кворуму 32 шардів APIC, контрактів OOB-управління та автономності Control Plane комутаторів',
        objectives: [
          'Проаналізувати `acidiag avread` і `acidiag rvread` для перевірки розподілу лідерів шардів на `APIC-ALPHA-01/02/03`.',
          'Підтвердити суворе розділення OOB (`mgmt0`) і внутрішніх шляхів Infra VLAN `3967`.'
        ],
        steps: [
          'Виконайте `acidiag avread` та `acidiag rvread` на `APIC-ALPHA-01`, перевіривши здорову реплікацію всіх 32 шардів.',
          'Підключіться по SSH з `APIC-ALPHA-01` до `Node 111` через `overlay-1` і порівняйте `show interface mgmt0` з інтерфейсами `overlay-1`.',
          'Виконайте `moquery -c mgmtRsOoBStNode` для перевірки статичних OOB-адрес `Node 111..116` у `10.250.0.0/24`.'
        ]
      }
    },
    {
      title: 'Separacja Management Plane (APIC), Control Plane (IS-IS/COOP/BGP) oraz Data Plane (ASIC Leaf/Spine)',
      designBrief:
        'Ustanów wyraźną separację trzech płaszczyzn w EuroForge DC-ALPHA: shardowanej płaszczyzny zarządzania klastra APIC, płaszczyzny sterowania na przełącznikach (IS-IS/COOP/MP-BGP) oraz sprzętowej płaszczyzny danych ASIC.',
      overview:
        'Fundamentalną zaletą Cisco ACI jest **ścisła fizyczna i logiczna izolacja trzech płaszczyzn operacyjnych**: **Management Plane** (`APIC-ALPHA-01/02/03` — GUI, REST API, sharding MIT, agregacja błędów i telemetria), **Control Plane** (rozproszona na `ALPHA-LEAF-101..106` i `ALPHA-SPINE-101/102` — IS-IS, COOP, EPM, LACP, MP-BGP) oraz **Data Plane** (sprzętowe układy CloudScale ASIC na `N9K-C93180YC-FX3` i `N9K-C9508`, przekazujące pakiety z prędkością łącza). Kluczowy fakt: **żaden pakiet produkcyjny dzierżawców nigdy nie przechodzi przez APIC**, nawet podczas restartu czy aktualizacji klastra APIC.',
      keyConcepts: [
        {
          term: 'Management Plane: kworum 3-węzłowego shardowanego klastra APIC',
          detail: 'EuroForge utrzymuje 3 kontrolery APIC (`APIC-ALPHA-01/02/03`, OOB `10.250.0.11/.12/.13/24`), przechowujące MIT w **32 shardach bazy danych** z **3-krotną replikacją** (`1 lider + 2 repliki` na shard). Nieparzysta liczba urządzeń (`>=3`) zapobiega split-brain przy awarii lub restarcie jednego APIC.'
        },
        {
          term: 'Control Plane działa wyłącznie na przełącznikach, nie na APIC',
          detail: 'Gdy APIC przekaże intencję polityki (`fvBD`, `fvCtx`, `bgpRRP`) przez OpFlex, przełączniki autonomicznie prowadzą **IS-IS** (`overlay-1`), **COOP**, **EPM**, **LACP/MCP/LLDP** oraz **MP-BGP** (`AS 65100` do `WAN-RTR-01/02`). APIC jedynie asynchronicznie odczytuje stan operacyjny i liczniki.'
        },
        {
          term: 'Data Plane: sprzętowe przekazywanie ASIC i rozproszone egzekwowanie',
          detail: 'Każdy pakiet wchodzący do `ALPHA-LEAF-101` trafia w potok CloudScale ASIC: port/VLAN -> klasyfikacja `sclass` -> lookup L2 MAC lub L3 LPM (`VRF-PROD`) -> TCAM kontraktu `zoning-rule` -> enkapsulacja iVXLAN przez `ALPHA-SPINE-101/102`. CPU i APIC są całkowicie pomijane w tranzycie.'
        },
        {
          term: 'Izolacja zarządzania OOB (`mgmt:oob`) i In-Band (`mgmt:inb`)',
          detail: 'Komunikacja OpFlex i DHCP między APIC a przełącznikami ZAWSZE płynie przez **Infra VLAN `3967`** w `overlay-1` (nigdy przez OOB!). Natomiast administracyjny SSH/HTTPS, NTP, SNMP, Syslog i `NDO-CLUSTER-01` (`10.250.0.50`) łączą się przez dedykowaną sieć OOB (`10.250.0.0/24`) lub zakontraktowany EPG `mgmt:inb`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Plan izolacji trzech płaszczyzn w EuroForge DC-ALPHA',
          detail:
            'Schemat separacji płaszczyzn ACI:\n```\n  [MANAGEMENT PLANE]  APIC-ALPHA-01 / 02 / 03 (OOB 10.250.0.11..13, 32 MIT Shards)\n                             |  (Infra VLAN 3967: OpFlex Policy Push & Telemetry ONLY)\n                             v\n  [CONTROL PLANE]     Leafs (EPM/LACP/BGP) <===COOP / IS-IS / MP-BGP===> Spines (RR / COOP)\n                             |  (Zero APIC dependency for runtime routing/learning)\n                             v\n  [DATA PLANE]        Leaf ASIC (sclass/TCAM/iVXLAN) ==100G==> Spine ASIC ==100G==> Egress Leaf\n                             ^  (Wire-speed hardware forwarding; APIC never in packet path)\n```\n*Uwaga: sieć OOB `10.250.0.0/24` łączy stacje administratorów i `NDO-CLUSTER-01` z portami `mgmt0` niezależnie od `overlay-1`.*'
        },
        {
          title: 'Dlaczego liderzy shardów APIC i kworum decydują o prawie zapisu',
          detail: 'Każde poddrzewo MIT deterministycznie mapuje się na jeden z 32 shardów; każdy shard ma jednego **lidera Data Layer** wśród `APIC-ALPHA-01/02/03`. Zapis na dowolnym APIC trafia do lidera shardu i replikuje się co najmniej na jednego następcę (`kworum >= 2 z 3`). Równoczesna utrata dwóch APIC przełącza ocalały węzeł w **tryb tylko do odczytu**, chroniąc bazę przed split-brain.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: podłącz `APIC-ALPHA-01`, `02` i `03` do trzech *osobnych* przełączników leaf (`Node 111`, `112`, `113`) i upewnij się, że `acidiag avread` wykazuje `fully-fit` na wszystkich 3 węzłach przed zmianami produkcyjnymi. Ryzyko operacyjne: spięcie wszystkich 3 APIC do jednego leafa lub użycie klastra 2-węzłowego bez kworum tworzy pojedynczy punkt awarii dla całej płaszczyzny zarządzania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed aktualizacją APIC (`6.0(x)`) lub edycją kontraktów `mgmt:oob` / `mgmt:inb` potwierdź kworum `3/3 fully-fit`, wyeksportuj zaszyfrowaną kopię `configExportP` na `10.250.0.50` i sprawdź dostępność konsoli CIMC na wszystkich trzech APIC. Gdyby zmiana OOB odcięła SSH/HTTPS, zaloguj się przez CIMC KVM i wycofaj `uni/tn-mgmt` do zapisanej migawki.'
        }
      ],
      cliTitles: [
        'Weryfikacja kworum shardów klastra APIC i zdrowia Management Plane (Simulated evidence)',
        'Sprawdzenie autonomii Control Plane oraz sprzętowego Data Plane na ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` potwierdza `3` aktywne APIC (`fully-fit`); `acidiag rvread` wykazuje wszystkie `32` shardy zreplikowane między `APIC-ALPHA-01/02/03` bez żadnego `diverged`; na `Node 111` `show interface mgmt0` pokazuje działający OOB `10.250.0.x/24`, podczas gdy `EPM`, `BGP` i liczniki ASIC pracują lokalnie.',
      comparisonTable: {
        title: 'Porównanie trzech płaszczyzn architektury ACI w komponentach',
        headers: ['Płaszczyzna operacyjna', 'Główny sprzęt / procesy', 'Używane protokoły', 'Skutek degradacji płaszczyzny'],
        rows: [
          ['Management Plane', 'APIC-ALPHA-01/02/03 (`policyMgr`, `nginx`, shardy DB)', 'HTTPS REST, OpFlex (Infra VLAN 3967), OOB SSH', 'Blokada zapisu/telemetrii przy <2 APIC; ruch żywy bez zmian'],
          ['Control Plane', 'CPU Leaf/Spine (`isis`, `coop`, `epm`, `bgp`, `lacp`)', 'IS-IS, COOP, MP-BGP VPNv4, LACP, ARP/ND', 'Zaburzenie nauki tras/hostów; bieżące przepływy ASIC trwają'],
          ['Data Plane', 'Układy CloudScale ASIC (`N9K-C93180YC-FX3` i `N9K-C9508`)', 'iVXLAN (`UDP/4789`), Ethernet, IPv4/IPv6', 'Natychmiastowa utrata pakietów lub opóźnienia na dotkniętych łączach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI APIC przechodzi w tryb tylko do odczytu („Cluster is in minority / quorum lost”), mimo że serwery w TEN-PRODUCTION działają normalnie',
          causes: [
            '`APIC-ALPHA-02` i `APIC-ALPHA-03` straciły łączność w Infra VLAN `3967` (np. podczas serwisu dwóch leafów lub awarii uplinków APIC), zostawiając `APIC-ALPHA-01` z kworum `1 z 3`.',
            'Usługa bazy danych (`ifc_dbgd` / `data-layer`) uległa awarii na dwóch kontrolerach jednocześnie.'
          ],
          resolution: [
            'Uruchom `acidiag avread` i `acidiag rvread` przez CIMC/SSH na każdym APIC, aby zidentyfikować węzły poza stanem `fully-fit`.',
            'Przywróć połączenia Infra VLAN `3967` dla `APIC-ALPHA-02/03` (`Node 112/113`), aby kworum `2-z-3` odzyskało się automatycznie — NIE restartuj przełączników, bo płaszczyzna danych działa.'
          ]
        },
        {
          symptom: 'Administratorzy otwierają GUI APIC-ALPHA-01 pod 10.250.0.11, ale nie mogą połączyć się przez SSH do ALPHA-LEAF-101 mgmt0 (10.250.0.x)',
          causes: [
            'Polityka OOB w dzierżawcy `mgmt` (`uni/tn-mgmt/mgmtp-default/oob-default`) nie ma kontraktu `mgmtOoB` lub statycznego wpisu IP (`mgmtRsOoBStNode`) dla `Node 111`.',
            'Fizyczny kabel `mgmt0` na `Node 111` jest odpięty lub błędnie skonfigurowany na przełączniku OOB (`10.250.0.1`).'
          ],
          resolution: [
            'Sprawdź `show interface mgmt0` na `Node 111` (logując się z APIC przez `ssh leaf111` po Infra VLAN `3967`!), aby zweryfikować stan łącza i adres OOB.',
            'Zweryfikuj statyczne powiązania OOB w `uni/tn-mgmt` oraz kontrakt OOB zezwalający na `TCP/22` ze stacji administratora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Skoro wszystkie trzy kontrolery APIC leżą całkowicie poza ścieżką danych, jak inżynier dostanie się do CLI leafa przy awarii portu mgmt0?',
          a: 'B1-B2: Do każdego leafa można połączyć się przez SSH bezpośrednio z APIC po wewnętrznym Infra VLAN `3967` (`overlay-1`) na jego fabryczny adres TEP. Szczegóły Senior: Ponieważ `APIC-ALPHA-01/02/03` łączą się z `ALPHA-LEAF-101..103` w Infra VLAN `3967`, `overlay-1` zapewnia zawsze aktywny kanał zarządzania do `10.0.x.x` TEP każdego przełącznika nawet przy awarii zewnętrznej sieci OOB `10.250.0.0/24`. Z kolei gdyby OOB padło na samym APIC, służy do tego CIMC KVM lub wcześniej skonfigurowany EPG In-Band (`mgmt:inb`). Dopytanie: Co trzeba skonfigurować w `uni/tn-mgmt`, aby `mgmt0` w ogóle działał? Zewnętrzną podsieć OOB (`mgmtExtMgmtEntity`) oraz kontrakt dopuszczający SSH/HTTPS/SNMP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Cisco wymaga minimum 3 APIC w produkcji (APIC-ALPHA-01/02/03) i odradza klaster 2-węzłowy?',
          a: 'B1-B2: Trzy APIC pozwalają uzyskać większość kworum (2 z 3), utrzymując możliwość zapisu przy awarii jednego węzła, podczas gdy klaster 2-węzłowy nie rozstrzyga remisu przy rozszczepieniu. Szczegóły Senior: APIC stosuje bazę z konsensusem większościowym (`32 shardy x 3 repliki`). Przy 3 węzłach utrata `APIC-ALPHA-02` zostawia `01 + 03` (`2/3` kworum) z pełnym zapisem. Przy 2 węzłach utrata jednego daje `1/2` (50%), wymuszając tryb tylko do odczytu, bo ocalały węzeł nie odróżni awarii partnera od zerwanego łącza. Dopytanie: Dlaczego nie 4 APIC? Parzysta liczba toleruje dokładnie tę samą awarię `1` węzła co `3` (`kworum 3/4` vs `2/3`), więc wybiera się liczby nieparzyste (`3`, `5` lub `7`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij, co dokładnie dzieje się na APIC, co na Spine, a co na Leaf, gdy na ALPHA-BL-105 wstaje nowa sesja sąsiedztwa BGP L3Out.',
          a: 'B1-B2: APIC przechowuje deklaratywną politykę BGP, `ALPHA-BL-105` utrzymuje rzeczywistą sesję eBGP z routerem WAN, a `ALPHA-SPINE-101/102` rozsyłają otrzymane trasy wewnątrz przez MP-BGP. Szczegóły Senior: APIC nigdy nie otwiera `TCP/179` do `WAN-RTR-01` (`AS 65500`); `policyMgr` w APIC wysyła `l3extOut` / `bgpPeerP` przez OpFlex do `Node 115`. `Node 115` zestawia eBGP (`VRF-PROD`), wprowadza `172.16.0.0/12` do `MP-BGP VPNv4` (`AS 65100`), przekazuje do Spine Route Reflectorów (`Node 101/102`) i odbiera ruch WAN bezpośrednio w ASIC `Node 115`. Dopytanie: Skąd GUI APIC zna stan sesji BGP? Subskrybuje obiekty operacyjne (`bgpPeerEntry`) przesyłane z `Node 115` przez `overlay-1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Kolega proponuje 1-węzłowy klaster APIC dla oszczędności w DR-GAMMA albo uruchomienie wszystkich 3 APIC DC-ALPHA jako VM na jednym hoście ESXi. Oceń oba pomysły.',
          a: 'B1-B2: Pojedynczy APIC nie ma żadnej redundancji dla zmian polityk i aktualizacji, a 3 wirtualne APIC na jednym hoście ESXi tworzą niebezpieczną zależność kołową i pojedynczy punkt awarii. Szczegóły Senior: Produkcyjne APIC to dedykowane serwery Cisco UCS C-Series; postawienie wszystkich 3 APIC na jednym ESXi oznacza utratę całego zarządzania przy awarii jednego hosta, a przy zimnym restarcie fabryki ESXi może nie uruchomić VM APIC potrzebnych do VMM/DHCP! Z kolei 1-węzłowy APIC przy dowolnej awarii lub aktualizacji zatrzymuje zarządzanie i monitoring w `DR-GAMMA`. Zawsze wdrażaj 3 fizyczne APIC na 3 różnych leafach (`Node 111`, `112`, `113`). Dopytanie: Kiedy dopuszcza się wirtualne APIC (`vAPIC`)? Wyłącznie w zwalidowanych przez Cisco topologiach Mini-ACI lub zewnętrznych klastrach zarządzania ze ścisłą separacją sprzętu.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt kworum 32 shardów APIC, kontraktów OOB i autonomii Control Plane przełączników',
        objectives: [
          'Sprawdzić `acidiag avread` oraz `acidiag rvread`, weryfikując rozmieszczenie liderów shardów na `APIC-ALPHA-01/02/03`.',
          'Potwierdzić ścisłą separację ścieżek OOB (`mgmt0`) i wewnętrznego Infra VLAN `3967`.'
        ],
        steps: [
          'Uruchom `acidiag avread` i `acidiag rvread` na `APIC-ALPHA-01`, potwierdzając zdrową replikację wszystkich 32 shardów.',
          'Połącz się przez SSH z `APIC-ALPHA-01` do `Node 111` przez `overlay-1` i porównaj `show interface mgmt0` z interfejsami `overlay-1`.',
          'Wykonaj `moquery -c mgmtRsOoBStNode`, aby zweryfikować statyczne adresy OOB `Node 111..116` w `10.250.0.0/24`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-arch-apic-outage-resilience
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-apic-outage-resilience',
    {
      title: 'Автономна робота фабрики (Headless) під час втрати APIC проти операцій, що зупиняються без кворуму',
      designBrief:
        'Визначте точні операційні межі під час часткової (втрата кворуму) або повної (усі 3 APIC офлайн) headless-роботи ACI в DC-ALPHA, розрізняючи стійке просування та динамічні зміни, залежні від APIC.',
      overview:
        'Одне з найчастіших питань на співбесідах ACI й інцидентах P1 — **поведінка фабрики без контролера (headless mode)**: що продовжує працювати, коли всі три контролери `APIC-ALPHA-01/02/03` виходять з ладу одночасно, а що припиняється? Оскільки **control plane** (`IS-IS`, `COOP`, `EPM`, `MP-BGP`, `LACP`) і **data plane** (`iVXLAN`, TCAM `zoning-rule`, Anycast Gateways) працюють автономно на комутаторах Nexus 9000, повна втрата кластера APIC **не зупиняє транзитний трафік, маршрутизацію BGP чи вивчення MAC/IP фізичних серверів**. Проте все, що потребує оркестрації APIC — редагування політик, **нове динамічне виділення VMM port-group**, **онбординг нових комутаторів по DHCP** і **збір телеметрії/несправностей** — зупиняється до відновлення кворуму `2 з 3` APIC.',
      keyConcepts: [
        {
          term: 'Що витримує 100% втрату APIC (автономний Data і Switch Control Plane)',
          detail: 'Усі наявні потоки `TEN-PRODUCTION` (`EPG-WEB` -> `EPG-APP` -> `EPG-DB`), збіжність `L3OUT-WAN-BGP` із `WAN-RTR-01/02`, перемикання vPC між `Node 111/112`, вивчення статичних портів (`EPM` -> Spine `COOP`) і апаратний TCAM `CON-APP-TO-DB` працюють безперебійно на `Node 101..116`.'
        },
        {
          term: 'Втрата кворуму Read-Only (1 із 3 APIC живий) проти повної темряви (0 із 3)',
          detail: 'За відмови 2 APIC (`1/3` живий) уцілілий контролер лишається доступним для читання (`GUI/API GET` працює для діагностики!) і приймає поточні аварії комутаторів, але блокує будь-які зміни (`POST/DELETE`). За падіння всіх 3 APIC (`0/3`) зникає UI/API, централізований Syslog/SNMP через APIC та динамічна оркестрація.'
        },
        {
          term: 'Критична межа відмови: новий VMM / динамічне розвʼязання EPG',
          detail: 'Наявні ВМ в `EPG-APP` продовжують працювати без APIC, і живий **vMotion між заздалегідь запрограмованими хостами ESXi** (`Node 111/112` уже мають динамічний VLAN) працює через EPM/COOP. Однак **створення нового EPG/Port-Group у `VCENTER-ALPHA-01`** або vMotion на **новий порт leaf** без `Pre-Provision` VLAN зазнає невдачі, бо APIC не зможе завантажити VLAN.'
        },
        {
          term: 'Перезавантаження комутатора під час повної втрати APIC (ризик завантаження)',
          detail: 'Працюючі комутатори зберігають свій конкретний стан `policyelem` у памʼяті й локальній БД. Але якщо комутатор втратить живлення *поки всі 3 APIC мертві*, він не зможе оновити DHCPv4 TEP у `APIC-ALPHA-01` і завантажити відсутні політики — тому відновлення APIC критичне перед будь-якими роботами на комутаторах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця виживання Headless: автономність комутаторів проти функцій APIC',
          detail:
            'Поведінка EuroForge `DC-ALPHA` за повної втрати 3 APIC (`0/3` онлайн):\n```\n[SURVIVES ON SWITCHES]                        [FAILS / FREEZES WITHOUT APIC]\n+------------------------------------------+  +------------------------------------------+\n| - All existing EPG/BD/L3Out forwarding   |  | - Any GUI/REST/Terraform policy writes   |\n| - Hardware zoning-rule TCAM enforcement  |  | - New VMM DVS port-group creation        |\n| - Bare-metal EPM learning & COOP sync    |  | - On-Demand policy push to new leaves    |\n| - MP-BGP & L3OUT-WAN-BGP failover        |  | - New switch LLDP/DHCP onboarding        |\n| - vPC failover & vMotion on pre-staged   |  | - APIC TechSupport, Faults & Health Score|\n|   ESXi leaf ports                        |  | - DHCP TEP renewal for cold-booted leaf  |\n+------------------------------------------+  +------------------------------------------+\n```'
        },
        {
          title: 'Як Pre-Provision / Immediate захищає VMM під час збоїв APIC',
          detail: 'Якщо `EPG-APP` (`VMM-DOM-VMWARE`) має `On-Demand` і `Node 113` ніколи раніше не приймав ВМ `EPG-APP`, у його обладнанні немає потрібного динамічного VLAN. Коли `VCENTER-ALPHA-01` перенесе ВМ на `Node 113` за мертвих APIC, порт лишиться без VLAN. Увімкнення `Pre-Provision` / `Immediate` для критичних портів `AP-ERP-3TIER` заздалегідь записує VLAN, зберігаючи працездатність vMotion.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: налаштуйте регулярне автоматичне резервне копіювання `configExportP` на зовнішній сервер (`10.250.0.50`) і моніторте кворум `acidiag avread` разом із прямим SNMP/Syslog із комутаторів через OOB. Операційний ризик: ніколи не перезавантажуйте й не оновлюйте Nexus 9000 за втрати кворуму APIC (`<2/3`) і ніколи не підключайте щойно скинутий порожній APIC до робочої фабрики без імпорту бекапу (порожній APIC може стерти конфігурацію комутаторів!).'
        },
        {
          title: 'Детермінована стратегія відкату та відновлення кластера',
          detail: 'Відкат / відновлення: за апаратної відмови 2 з 3 APIC відновлюйте пошкоджені вузли по одному через RMA/перевстановлення (`decommission` / `replace`), щоб уцілілий APIC чисто реплікував базу на нові ноди. Якщо втрачено диски всіх 3 APIC, розгорніть один чистий APIC і обовʼязково **імпортуйте останній бекап `configExportP`** у режимі `Import Mode` *до* підключення Infra VLAN `3967` до фабрики.'
        }
      ],
      cliTitles: [
        'Аудит готовності до Headless: перевірка Immediacy та політик бекапу APIC (Simulated evidence)',
        'Перевірка автономної роботи Control Plane через консоль OOB leaf-комутатора (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvRsDomAtt` підтверджує `resImedcy: pre-provision` / `immediate` на критичних VMM-привʼязках `TEN-PRODUCTION`; `configExportP` показує планові зовнішні бекапи; на `Node 111` процеси `EPM`, `IS-IS`, `BGP` та `show endpoint` штатно відповідають через `mgmt0` навіть без звʼязку з APIC.',
      comparisonTable: {
        title: 'Поведінка фабрики ACI залежно від стану кворуму APIC',
        headers: ['Операційна можливість', '3/3 APIC здорові', '1/3 APIC (втрачено кворум / Read-Only)', '0/3 APIC (повний Headless режим)'],
        rows: [
          ['Поточний L2/L3 транзит і контракти', 'Штатне апаратне просування', 'Штатне апаратне просування', 'Штатне апаратне просування'],
          ['Вивчення bare-metal хостів (EPM/COOP)', 'Штатно', 'Штатно', 'Штатно на запущених комутаторах'],
          ['Збіжність L3Out BGP / OSPF', 'Штатно', 'Штатно', 'Штатно (`ALPHA-BL-105/106` автономні)'],
          ['Нові політики / контракти / тенанти', 'Дозволено', 'Заблоковано (захист Read-only)', 'Недоступно'],
          ['Нові VMM Port-Group / динамічні VLAN', 'Штатно', 'Заблоковано (немає запису/push)', 'Не працює на непідготовлених портах'],
          ['GUI / REST читання і телеметрія аварій', 'Повна видимість кластера', 'Лише читання на вцілілому APIC', 'Недоступно (прямий доступ по `mgmt0`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі 3 APIC тимчасово знеструмлені через збій PDU; vMotion ВМ EPG-APP з Node 111 на Node 114 перериває трафік ВМ',
          causes: [
            '`EPG-APP` мав `VMM-DOM-VMWARE` з `Resolution Immediacy = On-Demand`, і `Node 114` раніше не мав ВМ `EPG-APP`, тож не завантажив динамічний VLAN (`VP-VMM-DYN`) до падіння APIC.',
            'Через відсутність `APIC-ALPHA-01/02/03` `VCENTER-ALPHA-01` не може ініціювати завантаження VLAN на `Node 114`.'
          ],
          resolution: [
            'Відновіть щонайменше `2 з 3` APIC (`APIC-ALPHA-01/02`) для повернення кворуму та push політик через OpFlex, або поверніть ВМ через vMotion на `Node 111/112`, де VLAN уже є.',
            'Запобіжіть повторенню, перевівши критичні VMM-привʼязки `AP-ERP-3TIER` на `Resolution Immediacy = Pre-Provision` (або `Immediate`).'
          ]
        },
        {
          symptom: 'Після повної втрати дисків усіх 3 APIC та перевстановлення APIC-ALPHA-01 з нуля підключення Infra VLAN 3967 загрожує затерти робочі leaf-комутатори',
          causes: [
            'Щойно ініціалізований APIC має порожню базу MIT (`version 1`) і може передати порожню політику вузлам під час повторної реєстрації без відновлення конфігурації.',
            'Інженер не імпортував зовнішню резервну копію `configExportP` на відновлений APIC до підключення фабричних аплінків.'
          ],
          resolution: [
            'Тримайте інтерфейси Infra VLAN відʼєднаними на перевстановленому APIC, доки не імпортуєте та не перевірите останній зашифрований бекап `configExportP`.',
            'Дотримуйтеся офіційної процедури Cisco APIC Full Cluster Recovery (`Import Mode` із точними Fabric Name, Infra VLAN `3967` і пулом `10.0.0.0/16`) перед підключенням `Node 111`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо всі три контролери EuroForge APIC (APIC-ALPHA-01/02/03) одночасно втратять живлення, чи зупиниться робочий трафік TEN-PRODUCTION?',
          a: 'B1-B2: Ні, поточний продакшн-трафік продовжує працювати штатно, оскільки data plane і протоколи маршрутизації виконуються на комутаторах Nexus 9000, а не на APIC. Деталі Senior: `Node 111..116` і `ALPHA-SPINE-101/102` продовжують роботу IS-IS, COOP, EPM, MP-BGP (`L3OUT-WAN-BGP`), Anycast Gateway та апаратних `zoning-rule` у TCAM без участі APIC. Фізичні сервери на статичних портах навіть можуть перезавантажуватися і заново вивчатися в EPM/COOP. Зупиняються лише дії APIC: зміни політик, реєстрація нових комутаторів, дашборди аварій та *нові* динамічні VMM VLAN. Уточнення: Що станеться, якщо leaf перезавантажиться за вимкнених усіх 3 APIC? Він не отримає DHCPv4 TEP від APIC і не завершить повторне входження, доки не повернеться хоча б один APIC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка операційна різниця між втратою 2 із 3 APIC та втратою 1 із 3 APIC?',
          a: 'B1-B2: Втрата 1 APIC зберігає повноцінне управління з правом запису (кворум 2/3), тоді як втрата 2 APIC переводить єдиний уцілілий APIC у режим лише для читання для захисту бази даних. Деталі Senior: У 3-вузловому кластері `2/3` забезпечує кворум більшості шардів, тож `APIC-ALPHA-01` і `03` безперебійно приймають REST/GUI-записи й VMM-події. Якщо падають і `02`, і `03`, самотній `APIC-ALPHA-01` переходить у режим меншості `read-only` — дозволяючи моніторинг і діагностику `moquery`, але блокуючи розбіжні зміни MIT. Уточнення: Чи продовжують комутатори вивчати MAC і маршрутизувати BGP під час режиму read-only? Так, control plane комутаторів повністю незалежний від кворуму запису APIC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому VMware vMotion може пройти успішно на одних leaf і провалитися на інших під час повної відмови APIC?',
          a: 'B1-B2: vMotion спрацює, якщо цільовий leaf уже має запрограмований VLAN EPG, і провалиться, якщо цільовий leaf чекав на динамічне завантаження цього VLAN від APIC (`On-Demand`). Деталі Senior: Коли `EPG-APP` налаштовано на `VMM-DOM-VMWARE` з `Resolution Immediacy = On-Demand`, динамічний VLAN із `VP-VMM-DYN` завантажується лише на ті leaf, де виявлено ESXi з активними ВМ `EPG-APP`. За відсутності APIC міграція ВМ на хост ESXi за `Node 114`, де VLAN не було підготовлено, залишає трафік без тегування. Встановлення `Pre-Provision` (і `Deployment = Immediate`) заздалегідь записує VLAN на всі leaf у `AEP-VMWARE-ESX`. Уточнення: Який компроміс у `Pre-Provision`? Більше споживання VLAN і TCAM на всіх ESXi-портах.',
          difficulty: 'Senior'
        },
        {
          q: 'Менеджер експлуатації запитує: «Раз фабрика працює автономно без APIC, чому б не вимикати кластер APIC поза вікнами змін для економії електрики й зменшення площі атаки?» Захистіть цілодобову роботу APIC.',
          a: 'B1-B2: Вимкнення APIC позбавляє команду моніторингу апаратних аварій, зупиняє автоматизацію VMware/Kubernetes, блокує оновлення DHCP TEP при ребуті комутаторів і ускладнює аварійне відновлення. Деталі Senior: Headless-режим є аварійним механізмом *виживання*, а не штатною експлуатацією: без онлайн-APIC ви втрачаєте миттєві сповіщення `faultInst` (деградація оптики DOM, CRC, втрата БЖ), оркестрацію `VCENTER-ALPHA-01`, видачу DHCP TEP після несподіваного збою живлення leaf та регулярні знімки `configExportP`. Правильний захист — це RBAC, ізоляція OOB (`10.250.0.0/24`) та контроль TLS/сертифікатів, а не вимкнення контролерів. Уточнення: Як безпечно оновлювати APIC без втрати кворуму? Вбудованим почерговим оновленням кластера APIC із контролем `fully-fit` після кожного вузла.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка автономності комутаторів та стійкості VMM Pre-Provisioning для Headless-режиму',
        objectives: [
          'Провести аудит налаштувань Immediacy у `fvRsDomAtt` для `TEN-PRODUCTION`, усуваючи приховані пастки vMotion.',
          'Перевірити прямі команди діагностики на leaf (`show endpoint`, `show zoning-rule`, `show bgp`) незалежно від APIC.'
        ],
        steps: [
          'Виконайте `moquery -c fvRsDomAtt` на `APIC-ALPHA-01` і виявіть усі привʼязки в режимі `on-demand`.',
          'Перевірте `configExportP`, щоб упевнитися у наявності зовнішніх планових бекапів на `10.250.0.50`.',
          'Зайдіть по SSH напряму на `ALPHA-LEAF-101` через `mgmt0` (`10.250.0.x`) і звірте локальний стан `EPM`/`COOP`/`BGP` зі станом у APIC.'
        ]
      }
    },
    {
      title: 'Praca autonomiczna fabryki (Headless) przy utracie APIC vs operacje zawodzące bez kworum',
      designBrief:
        'Określ dokładne granice operacyjne podczas częściowej (utrata kworum) lub całkowitej (wszystkie 3 APIC offline) pracy headless ACI w DC-ALPHA, rozróżniając odporne przekazywanie od zmian zależnych od APIC.',
      overview:
        'Jednym z najczęstszych pytań na rozmowach o ACI i podczas incydentów P1 jest **praca bez kontrolera (headless mode)**: co działa dalej, gdy wszystkie trzy `APIC-ALPHA-01/02/03` znikają jednocześnie, a co przestaje działać? Ponieważ **płaszczyzna sterowania** (`IS-IS`, `COOP`, `EPM`, `MP-BGP`, `LACP`) oraz **płaszczyzna danych** (`iVXLAN`, TCAM `zoning-rule`, Anycast Gateways) działają autonomicznie na przełącznikach Nexus 9000, całkowita awaria klastra APIC **nie zatrzymuje ruchu tranzytowego, trasowania BGP ani uczenia MAC/IP serwerów fizycznych**. Zatrzymuje się jednak wszystko, co wymaga orkiestracji APIC — edycja polityk, **nowe dynamiczne port-groupy VMM**, **onboarding nowych przełączników przez DHCP** oraz **zbieranie błędów/telemetrii** — do momentu powrotu kworum `2 z 3` APIC.',
      keyConcepts: [
        {
          term: 'Co przeżywa 100% utratę APIC (autonomiczne Data i Switch Control Plane)',
          detail: 'Istniejące przepływy `TEN-PRODUCTION` (`EPG-WEB` -> `EPG-APP` -> `EPG-DB`), zbieżność `L3OUT-WAN-BGP` z `WAN-RTR-01/02`, przełączanie awaryjne vPC między `Node 111/112`, nauka na statycznych portach (`EPM` -> Spine `COOP`) i sprzętowe TCAM `CON-APP-TO-DB` działają dalej niezależnie na `Node 101..116`.'
        },
        {
          term: 'Utrata kworum Read-Only (1 z 3 APIC żywy) vs pełny zanik (0 z 3)',
          detail: 'Gdy padną 2 APIC (`1/3` żywy), ocalały kontroler pozostaje czytelny (`GUI/API GET` działa do diagnostyki!) i odbiera bieżące alarmy z przełączników, ale blokuje wszelkie zapisy (`POST/DELETE`). Gdy padną wszystkie 3 (`0/3`), zanika UI/API, scentralizowany Syslog/SNMP przez APIC i dynamiczna orkiestracja.'
        },
        {
          term: 'Krytyczna granica awarii: nowy VMM / dynamiczne rozwiązywanie EPG',
          detail: 'Działające VM w `EPG-APP` dalej przesyłają ruch bez APIC, a żywy **vMotion między wcześniej zaprogramowanymi hostami ESXi** (`Node 111/112` mają już dynamiczny VLAN) działa dzięki EPM/COOP. Jednak **utworzenie nowego EPG/Port-Group w `VCENTER-ALPHA-01`** lub vMotion na **nowy port leafa** bez `Pre-Provision` zawodzi, bo APIC nie dostarczy VLAN-u.'
        },
        {
          term: 'Restart przełącznika podczas całkowitej awarii APIC (ryzyko rozruchu)',
          detail: 'Działające przełączniki przechowują stan `policyelem` w pamięci i lokalnej bazie. Jeśli jednak przełącznik utraci zasilanie *gdy wszystkie 3 APIC są martwe*, nie uzyska świeżej dzierżawy DHCPv4 TEP z `APIC-ALPHA-01` ani brakujących polityk — dlatego odbudowa APIC jest pilna przed jakimkolwiek serwisem przełączników.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz przetrwania Headless: autonomia przełączników vs funkcje zależne od APIC',
          detail:
            'Zachowanie EuroForge `DC-ALPHA` przy utracie 3 APIC (`0/3` online):\n```\n[SURVIVES ON SWITCHES]                        [FAILS / FREEZES WITHOUT APIC]\n+------------------------------------------+  +------------------------------------------+\n| - All existing EPG/BD/L3Out forwarding   |  | - Any GUI/REST/Terraform policy writes   |\n| - Hardware zoning-rule TCAM enforcement  |  | - New VMM DVS port-group creation        |\n| - Bare-metal EPM learning & COOP sync    |  | - On-Demand policy push to new leaves    |\n| - MP-BGP & L3OUT-WAN-BGP failover        |  | - New switch LLDP/DHCP onboarding        |\n| - vPC failover & vMotion on pre-staged   |  | - APIC TechSupport, Faults & Health Score|\n|   ESXi leaf ports                        |  | - DHCP TEP renewal for cold-booted leaf  |\n+------------------------------------------+  +------------------------------------------+\n```'
        },
        {
          title: 'Jak Pre-Provision / Immediate chroni VMM podczas awarii APIC',
          detail: 'Jeśli `EPG-APP` (`VMM-DOM-VMWARE`) używa `On-Demand`, a `Node 113` nigdy nie hostował VM z `EPG-APP`, nie ma w sprzęcie dynamicznego VLAN-u. Gdy `VCENTER-ALPHA-01` przeniesie VM na `Node 113` przy martwych APIC, port nie dostanie VLAN-u. Ustawienie `Pre-Provision` / `Immediate` dla krytycznych portów `AP-ERP-3TIER` zawczasu programuje VLAN, utrzymując odporność vMotion.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: utrzymuj zautomatyzowane kopie `configExportP` na zewnętrznym serwerze (`10.250.0.50`) i monitoruj kworum `acidiag avread` równolegle z bezpośrednim SNMP/Syslog z przełączników przez OOB. Ryzyko operacyjne: nigdy nie restartuj ani nie aktualizuj Nexus 9000 przy utracie kworum APIC (`<2/3`) i nigdy nie podłączaj świeżo wyczyszczonego, pustego APIC do działającej fabryki bez uprzedniego importu kopii (pusty APIC może wyczyścić konfigurację przełączników!).'
        },
        {
          title: 'Deterministyczna strategia wycofania i odzyskiwania klastra',
          detail: 'Wycofanie / odzyskiwanie: przy sprzętowej awarii 2 z 3 APIC wymieniaj uszkodzone urządzenia pojedynczo przez RMA/reinstalację (`decommission` / `replace`), aby ocalały APIC czysto zreplikował bazę. Jeśli wszystkie 3 APIC utraciły dyski, uruchom jednego czystego APIC i koniecznie **zaimportuj najnowszą kopię `configExportP`** w trybie `Import Mode` *przed* podpięciem Infra VLAN `3967` do fabryki.'
        }
      ],
      cliTitles: [
        'Audyt gotowości Headless: weryfikacja Immediacy oraz polityk kopii zapasowych APIC (Simulated evidence)',
        'Weryfikacja autonomicznej pracy Control Plane przez konsolę OOB leafa (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvRsDomAtt` potwierdza `resImedcy: pre-provision` / `immediate` dla kluczowych powiązań VMM `TEN-PRODUCTION`; `configExportP` wykazuje zaplanowane kopie zewnętrzne; na `Node 111` `EPM`, `IS-IS`, `BGP` i `show endpoint` działają przez `mgmt0` nawet przy odizolowanym APIC.',
      comparisonTable: {
        title: 'Zachowanie fabryki ACI w zależności od stanu kworum APIC',
        headers: ['Zdolność operacyjna', '3/3 APIC sprawne', '1/3 APIC (utrata kworum / Read-Only)', '0/3 APIC (pełny tryb Headless)'],
        rows: [
          ['Bieżący tranzyt L2/L3 i kontrakty', 'Normalne przekazywanie sprzętowe', 'Normalne przekazywanie sprzętowe', 'Normalne przekazywanie sprzętowe'],
          ['Uczenie hostów bare-metal (EPM/COOP)', 'Normalnie', 'Normalnie', 'Normalnie na działających przełącznikach'],
          ['Zbieżność tras L3Out BGP / OSPF', 'Normalnie', 'Normalnie', 'Normalnie (`ALPHA-BL-105/106` autonomiczne)'],
          ['Nowe polityki / kontrakty / dzierżawcy', 'Dozwolone', 'Zablokowane (ochrona Read-only)', 'Niedostępne'],
          ['Nowe VMM Port-Group / dynamiczne VLAN', 'Normalnie', 'Zablokowane (brak zapisu/push)', 'Zawodzi na nieprzygotowanych portach'],
          ['Odczyt GUI / REST i telemetria błędów', 'Pełna widoczność klastra', 'Tylko odczyt na ocalałym APIC', 'Niedostępne (bezpośredni dostęp po `mgmt0`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie 3 APIC są chwilowo wyłączone przez awarię PDU; vMotion VM z EPG-APP z Node 111 na Node 114 zrywa ruch VM',
          causes: [
            '`EPG-APP` korzystał z `VMM-DOM-VMWARE` przy `Resolution Immediacy = On-Demand`, a `Node 114` nie miał dotąd żadnej VM `EPG-APP`, więc nie pobrał dynamicznego VLAN-u (`VP-VMM-DYN`) przed awarią APIC.',
            'Ponieważ `APIC-ALPHA-01/02/03` nie działają, `VCENTER-ALPHA-01` nie może zlecić wypchnięcia VLAN-u na `Node 114`.'
          ],
          resolution: [
            'Przywróć co najmniej `2 z 3` APIC (`APIC-ALPHA-01/02`), aby odzyskać kworum i OpFlex push, albo przenieś VM przez vMotion z powrotem na `Node 111/112`, gdzie VLAN jest zaprogramowany.',
            'Zapobiegnij powtórce, ustawiając `Resolution Immediacy = Pre-Provision` (lub `Immediate`) dla krytycznych powiązań VMM `AP-ERP-3TIER`.'
          ]
        },
        {
          symptom: 'Po utracie dysków wszystkich 3 APIC i odbudowie APIC-ALPHA-01 od zera podłączenie Infra VLAN 3967 grozi wyczyszczeniem działających leafów',
          causes: [
            'Świeżo zainicjowany APIC ma pustą bazę MIT (`version 1`) i przy ponownej rejestracji może narzucić pustą politykę działającym przełącznikom.',
            'Inżynier pominął import zewnętrznej kopii `configExportP` na odbudowanym APIC przed podłączeniem uplinków fabryki.'
          ],
          resolution: [
            'Trzymaj porty Infra VLAN odłączone na odbudowanym APIC, dopóki nie zaimportujesz i nie zweryfikujesz najnowszej zaszyfrowanej kopii `configExportP`.',
            'Postępuj zgodnie z procedurą Cisco APIC Full Cluster Recovery (`Import Mode` z dokładnymi Fabric Name, Infra VLAN `3967` i pulą `10.0.0.0/16`) przed podpięciem `Node 111`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli wszystkie trzy kontrolery EuroForge APIC (APIC-ALPHA-01/02/03) stracą zasilanie jednocześnie, czy ruch produkcyjny w TEN-PRODUCTION stanie?',
          a: 'B1-B2: Nie, istniejący ruch produkcyjny płynie dalej normalnie, ponieważ płaszczyzna danych i protokoły trasowania działają na przełącznikach Nexus 9000, a nie na APIC. Szczegóły Senior: `Node 111..116` oraz `ALPHA-SPINE-101/102` utrzymują IS-IS, COOP, EPM, MP-BGP (`L3OUT-WAN-BGP`), bramy Anycast i sprzętowe `zoning-rule` w TCAM bez udziału APIC. Serwery fizyczne na statycznych portach mogą nawet restartować i uczyć się ponownie przez EPM/COOP. Zatrzymują się tylko funkcje APIC: edycja polityk, rejestracja nowych przełączników, podgląd błędów oraz *nowe* dynamiczne VLAN-y VMM. Dopytanie: Co się stanie, gdy leaf zrestartuje się przy wyłączonych wszystkich 3 APIC? Nie odnowi dzierżawy DHCPv4 TEP od APIC i nie ukończy pełnego powrotu do powrotu choćby jednego APIC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica operacyjna między utratą 2 z 3 APIC a utratą 1 z 3 APIC?',
          a: 'B1-B2: Utrata 1 APIC utrzymuje pełny zapis i zarządzanie (kworum 2/3), podczas gdy utrata 2 APIC przełącza jedyny ocalały APIC w tryb tylko do odczytu dla ochrony spójności bazy. Szczegóły Senior: W klastrze 3-węzłowym `2/3` daje większość kworum shardów, więc `APIC-ALPHA-01` i `03` nadal przyjmują zapisy REST/GUI oraz aktualizacje VMM. Jeśli padną `02` i `03`, samotny `APIC-ALPHA-01` przechodzi w tryb mniejszości `read-only` — zachowując monitoring i diagnostykę `moquery`, lecz blokując niespójne modyfikacje MIT. Dopytanie: Czy przełączniki nadal uczą się MAC i trasują BGP w trybie read-only? Tak, płaszczyzna sterowania przełączników jest całkowicie niezależna od kworum zapisu APIC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego VMware vMotion może udać się na jednych leafach, a zawieść na innych podczas całkowitej awarii APIC?',
          a: 'B1-B2: vMotion powiedzie się, jeśli docelowy leaf ma już zaprogramowany VLAN EPG, a zawiedzie, jeśli docelowy leaf czekał na dynamiczne dosłanie VLAN-u przez APIC (`On-Demand`). Szczegóły Senior: Gdy `EPG-APP` używa `VMM-DOM-VMWARE` z `Resolution Immediacy = On-Demand`, dynamiczne VLAN-y z `VP-VMM-DYN` trafiają tylko na leafy wykrywające ESXi z aktywnymi VM `EPG-APP`. Bez APIC przeniesienie VM na hosta na `Node 114` bez zaprogramowanego VLAN-u zostawia port bez konfiguracji. Ustawienie `Pre-Provision` (i `Deployment = Immediate`) zawczasu programuje VLAN na wszystkich leafach `AEP-VMWARE-ESX`. Dopytanie: Jaki jest koszt `Pre-Provision`? Wyższe zużycie wpisów VLAN i TCAM na portach ESXi.',
          difficulty: 'Senior'
        },
        {
          q: 'Kierownik utrzymania pyta: „Skoro fabryka działa w trybie headless bez APIC, czemu nie wyłączać klastra APIC poza oknami zmian, aby oszczędzać prąd i zmniejszyć powierzchnię ataku?” Obroń pracę 24/7.',
          a: 'B1-B2: Wyłączenie APIC pozbawia zespół widoczności awarii sprzętowych, zatrzymuje automatyzację VMware/Kubernetes, blokuje odnawianie DHCP TEP po restarcie przełącznika i utrudnia odtwarzanie po awarii. Szczegóły Senior: Tryb headless to awaryjna zdolność *przetrwania*, a nie tryb pracy ciągłej: bez APIC online znikają alarmy `faultInst` (optyka DOM, błędy CRC, utrata PSU), orkiestracja `VCENTER-ALPHA-01`, wsparcie DHCP TEP po zaniku zasilania leafa oraz cykliczne migawki `configExportP`. Właściwe utwardzanie opiera się na RBAC, zaporach OOB (`10.250.0.0/24`) i TLS, a nie na wyłączaniu kontrolerów. Dopytanie: Jak bezpiecznie aktualizować APIC bez utraty kworum? Stosując wbudowaną aktualizację kroczącą klastra APIC z kontrolą `fully-fit` po każdym węźle.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja autonomii przełączników i odporności VMM Pre-Provisioning dla trybu Headless',
        objectives: [
          'Przeprowadzić audyt ustawień Immediacy w `fvRsDomAtt` dla `TEN-PRODUCTION`, eliminując ukryte pułapki vMotion.',
          'Zweryfikować bezpośrednie polecenia diagnostyczne na leafie (`show endpoint`, `show zoning-rule`, `show bgp`) niezależnie od APIC.'
        ],
        steps: [
          'Odpytaj `moquery -c fvRsDomAtt` na `APIC-ALPHA-01` i wypisz powiązania ustawione jako `on-demand`.',
          'Sprawdź `configExportP`, potwierdzając zaplanowane zewnętrzne kopie zapasowe na `10.250.0.50`.',
          'Zweryfikuj bezpośredni dostęp SSH do `ALPHA-LEAF-101` przez `mgmt0` (`10.250.0.x`) i porównaj lokalny stan `EPM`/`COOP`/`BGP` z widokiem APIC.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-arch-classification-local-vs-dist
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-classification-local-vs-dist',
    {
      title: 'Де відбувається класифікація точок (sclass/pcTag), що лишається локально, а що поширюється по фабриці',
      designBrief:
        'Визначте точно, як і де Cisco ACI класифікує пакети в 16-бітні значення sclass/pcTag (порт+VLAN, IP/MAC/uSeg, префікс L3Out, vzAny) та розмежуйте локальні таблиці leaf від розподіленого стану.',
      overview:
        'Для діагностики дропів в ACI та проєктування масштабованих політик інженер рівня Senior має точно знати, **де відбувається класифікація кінцевих точок (призначення `sclass` / `pcTag`)** і **який стан лишається локальним на leaf, а який розподіляється по `DC-ALPHA`**. Кожен пакет, що входить на `ALPHA-LEAF-101..104` або Border Leaf `ALPHA-BL-105/106`, класифікується *на вхідному leaf* у 16-бітний **`sclass` (`pcTag`)** на основі `(Порт + Encap VLAN)`, мікросегментації (`uSeg` IP/MAC/тег ВМ) або префікса L3Out (`actrlPfxEntry`). При цьому **привʼязки EPG до портів/VLAN лишаються локальними**, а **глобальні `pcTag`, `COOP` та префікси MP-BGP розподіляються** по фабриці.',
      keyConcepts: [
        {
          term: '1. Класифікація Порт + Encap VLAN (стандартні EPG)',
          detail: 'Коли сервер ERP на `Node 111/112` `Eth1/10` надсилає кадр із тегом `vlan-103`, вхідний leaf зіставляє `(Eth1/10 + VLAN 103)` із `pcTag` (`sclass`) групи `EPG-DB`. Важливо: `vlan-103` має суто **локальне значення на порту/leaf** — інший leaf і інший домен можуть використовувати той самий VLAN ID для іншого EPG.'
        },
        {
          term: '2. Класифікація за атрибутами (uSeg EPG та ESG)',
          detail: 'У мікросегментованих Bridge Domain (`uSeg` EPG) або **Endpoint Security Groups (ESG)** (`APIC 5.0+` / `6.0(x)`) класифікація перевизначає `(Порт + VLAN)` за внутрішнім IP, MAC або тегом VMware (`VMM-DOM-VMWARE`), видаючи різні `sclass` ВМ у межах одного VLAN.'
        },
        {
          term: '3. Класифікація за префіксом L3Out (External EPG / actrlPfxEntry)',
          detail: 'Зовнішні маршрутизатори (`WAN-RTR-01/02`) підключаються до `L3OUT-WAN-BGP` (`Node 115/116`), де сотні підмереж ділять один SVI (`vlan-3901`). `ALPHA-BL-105` виконує **LPM-пошук префікса** в `EXTEPG-CORP-WAN` (`172.16.0.0/12`), щоб проставити зовнішній `sclass` пакетам на вході в `overlay-1`.'
        },
        {
          term: 'Що лишається локальним, а що поширюється по фабриці',
          detail: '**Локально на Leaf**: фізичні Access Policies (`SWP/IFP/IPG`), привʼязки `vlan-101..104`, локальні записи EPM і правила `zoning-rule` для розгорнутих на ньому EPG. **Поширюється**: унікальні `pcTag`/`sclass`, каталог Spine **COOP** (`MAC/IP -> TEP`), маршрути `MP-BGP` і визначення контрактів `vzBrCP`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр вхідної класифікації та карта локального і розподіленого стану',
          detail:
            'Де призначається `sclass` і що передається по фабриці:\n```\n[Compute Leaf Node 113]                           [Border Leaf Node 115]\nPort Eth1/5 + vlan-101 ---> EPG-WEB (sclass 16386) L3OUT vlan-3901 + Src 172.16.5.10\n  (Local Port/Encap Map)                             ---> LPM EXTEPG-CORP-WAN (sclass 49154)\n        |                                                  |\n        +-------------------> iVXLAN Header <--------------+\n                    (Carries 16-bit sclass + VRF/BD VNID)\n        |\n        v\nDISTRIBUTED ACROSS POD 1:                          KEPT LOCAL TO TARGET LEAF:\n- COOP DB (IP/MAC -> Leaf TEP)                     - Access policies (IPG, AEP, local VLAN ID)\n- Global/VRF pcTag allocations & MP-BGP prefixes   - Hardware zoning-rules (only on leaves\n- Anycast GW MAC/IP for deployed BDs                 hosting that VRF/EPG unless Pre-Provision)\n```'
        },
        {
          title: 'Область дії pcTag: унікальність у межах VRF проти глобальних тегів',
          detail: 'ACI резервує нижні номери `pcTag` (`1`–`15` — наприклад, `15` для `any`/`vzAny`) і виділяє **унікальні 16-бітні `pcTag`**: EPG із контрактами `context` отримують локальні для свого VRF значення (`VRF-PROD` проти `VRF-DEV`), а EPG із **`global`-контрактами** (`EPG-SHARED-DNS-AD` через `CON-SHARED-DNS-AD`) отримують глобально унікальні `pcTag` (`<= 16384`), щоб не виникало колізій між VRF.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: забезпечте неперетинні зовнішні підмережі між конкуруючими `ExtEPG` у `L3OUT-WAN-BGP` (не задавайте `0.0.0.0/0` як `External Subnets` одночасно у двох ExtEPG одного VRF) і перевірте область `global` для `Shared Services` перед витоком маршрутів `TEN-SHARED` (`10.90.0.1/24`). Операційний ризик: відсутність прапорця `External Subnets for External EPG` на `172.16.0.0/12` залишає вхідний трафік із `WAN-RTR-01` без `sclass` і дропає його на контракті `CON-WAN-TO-WEB` попри наявність маршруту BGP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед зміною класифікації префіксів `EXTEPG-CORP-WAN` чи міграцією EPG на `uSeg` / `ESG` експортуйте JSON `uni/tn-TEN-PRODUCTION` і зафіксуйте `show actrlPfxEntry` на `ALPHA-BL-105`. У разі збою класифікації відновіть попередні записи `l3extSubnet` (`External Subnets`) або збережений знімок тенанта.'
        }
      ],
      cliTitles: [
        'Перевірка виділення pcTag EPG та локальної класифікації Порт/VLAN на ALPHA-LEAF-101 (Simulated evidence)',
        'Інспекція таблиці класифікації L3Out префікс-до-sclass на Border Leaf ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує окремі `pcTag` для `EPG-WEB`, `EPG-APP`, `EPG-DB` і глобально унікальний `pcTag` для `EPG-SHARED-DNS-AD`; `show vlan extended` зіставляє локальний `vlan-103` на `Node 111` з `EPG-DB`, а `actrlPfxEntry` на `Node 115` відображає `172.16.0.0/12` на `sclass` `EXTEPG-CORP-WAN` (`49154`).',
      comparisonTable: {
        title: 'Механізми класифікації та область поширення стану по фабриці',
        headers: ['Обʼєкт стану / зіставлення', 'Де відбувається класифікація / пошук', 'Локальний чи розподілений?', 'Приклад у EuroForge'],
        rows: [
          ['Порт + Encap VLAN -> EPG (`fvRsPathAtt`)', 'Вхідний Access Leaf (`Node 111..114`)', 'Локально на привʼязаних leaf', '`Node 113 Eth1/5 + vlan-101` -> `EPG-WEB`'],
          ['Префікс L3Out -> ExtEPG (`actrlPfxEntry`)', 'Пошук LPM на Border Leaf (`Node 115/116`)', 'На Border Leaf (префікс -> sclass)', '`172.16.0.0/12` -> `EXTEPG-CORP-WAN`'],
          ['Endpoint IP/MAC -> Leaf TEP (`EPM`/`COOP`)', 'Leaf EPM вчить локально; Spine COOP зберігає под', 'Розподілений через COOP і Proxy', '`10.102.1.20` -> `Node 111/112 vPC TEP`'],
          ['Правила TCAM контрактів (`zoning-rule`)', 'ASIC вхідного або вихідного leaf', 'Локально на leaf із цими EPG', '`CON-WEB-TO-APP` (`TCP/8443`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти WAN у 172.16.20.0/24 мають маршрут до EPG-WEB через L3OUT-WAN-BGP, але пакети дропаються на Border Leaf або вихідному leaf',
          causes: [
            'Для `172.16.0.0/12` у `EXTEPG-CORP-WAN` увімкнено лише `Export Route Control` без `External Subnets for External EPG`, тож пакети не отримують правильний `sclass`.',
            'Інший `ExtEPG` у `VRF-PROD` теж оголосив `0.0.0.0/0` (`External Subnets`), перехоплюючи LPM або змінюючи `sclass`.'
          ],
          resolution: [
            'Перевірте `moquery -c actrlPfxEntry` на `ALPHA-BL-105`, щоб переконатися в привʼязці `172.16.0.0/12` до `pcTag` `EXTEPG-CORP-WAN`.',
            'Увімкніть `External Subnets for External EPG` для `172.16.0.0/12` в `EXTEPG-CORP-WAN` і приберіть дублювання `0.0.0.0/0` між різними ExtEPG.'
          ]
        },
        {
          symptom: 'Shared Services DNS (10.90.0.53 у TEN-SHARED) працює для TEN-PRODUCTION, але відмовляє для TEN-DEVELOPMENT після додавання контракту',
          causes: [
            '`CON-SHARED-DNS-AD` створено з `scope = tenant` або `context` замість `global` (або підмережа `10.90.0.1/24` не має прапорця `Shared between VRFs`), що блокує між-VRF `pcTag` і витік маршрутів.',
            'Підмережа споживача `BD-DEV-201` (`10.201.1.1/24`) не має увімкненого `Shared between VRFs` для зворотного маршруту в `VRF-SHARED`.'
          ],
          resolution: [
            'Переконайтеся, що `CON-SHARED-DNS-AD` має `scope = global` і коректно експортований/імпортований між `TEN-SHARED` і `TEN-DEVELOPMENT`.',
            'Увімкніть `Shared between VRFs` на обох підмережах (`10.90.0.1/24` і `10.201.1.1/24`) та перевірте `show ip route vrf TEN-DEVELOPMENT:VRF-DEV` на обчислювальних leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим класифікація пакетів від зовнішнього маршрутизатора L3Out (WAN-RTR-01) відрізняється від класифікації на порту фізичного сервера?',
          a: 'B1-B2: Серверні порти класифікують пакети за парою фізичний порт + VLAN ID, тоді як лінки L3Out класифікують їх за вхідним IP-префіксом, що збігається із External EPG. Деталі Senior: На `Node 113` `Eth1/5` тег `vlan-101` однозначно визначає `EPG-WEB`. На `ALPHA-BL-105` `WAN-RTR-01` передає сотні зовнішніх підмереж через один SVI `vlan-3901`, тому `Node 115` виконує LPM-пошук у `actrlPfxEntry` — зіставляючи `172.16.0.0/12` із `sclass` `EXTEPG-CORP-WAN` перед інкапсуляцією в iVXLAN. Уточнення: Що станеться, якщо не вказати `External Subnets` у `EXTEPG-CORP-WAN`? Пакет не отримає потрібний `sclass` і буде скинутий на `CON-WAN-TO-WEB`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо EPG-WEB розгорнуто лише на Node 113, а EPG-APP лише на Node 111, чи виділяють Node 112 і Node 114 локальні VLAN або TCAM zoning-rules для них?',
          a: 'B1-B2: Ні, якщо не використовується `Pre-Provision`, кожен leaf програмує лише локальні привʼязки VLAN і правила TCAM для тих EPG, які реально присутні на його портах. Деталі Senior: Така локалізація політик зберігає апаратні таблиці `N9K-C93180YC-FX3` компактними у великих фабриках. `Node 113` тримає `BD-WEB-101`, `EPG-WEB` і правила споживача `CON-WEB-TO-APP`; `Node 111` тримає `BD-APP-102` і `EPG-APP`; `Node 114` не витрачає жодного запису TCAM чи VLAN. Уточнення: Яка таблиця все одно спільна для всього поду? Spine **COOP** зберігає адреси всіх хостів Pod 1 для пошуку через Hardware Proxy.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому ACI виділяє інший діапазон pcTag, коли EPG бере участь у контракті `global` (як Shared Services DNS/AD) порівняно з контрактом `context` (усередині VRF)?',
          a: 'B1-B2: У межах одного VRF номери `pcTag` мають бути унікальними лише в цьому VRF, але між-VRF сервіси вимагають глобально унікального `pcTag`, щоб різні VRF не перетиналися за ID. Деталі Senior: `VRF-PROD` і `VRF-DEV` можуть незалежно використовувати локальні числа `pcTag` (`> 16384`) для `EPG-WEB` та `EPG-DEV-APP`, доки їхні контракти мають область `context`. Проте коли `EPG-SHARED-DNS-AD` (`VRF-SHARED`) надає `CON-SHARED-DNS-AD` (`global`) обом VRF, його `sclass` перетинає межу VRF під час route leaking — тому APIC виділяє глобально унікальний `pcTag` (`<= 16384`). Уточнення: Що трапляється при зміні контракту живого EPG з `context` на `global`? APIC може перепризначити `pcTag`, короткочасно оновивши записи TCAM `zoning-rule`.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте класифікацію у стандартних EPG та Endpoint Security Groups (ESG) в APIC 5.x/6.x та зазначте застереження міграції.',
          a: 'B1-B2: Традиційні EPG привʼязують безпеку до інкапсуляції VLAN/порту в межах одного Bridge Domain, тоді як ESG повністю відокремлюють безпеку від мережевих VLAN/BD через селектори IP, MAC чи тегів у межах VRF. Деталі Senior: У `TEN-PRODUCTION` `EPG-WEB` (`vlan-101` у `BD-WEB-101`) поєднує L2 і безпеку; **ESG (`APIC 5.0+` / `6.0(x)`)** обʼєднують сервери з *різних* BD (`BD-WEB-101` + `BD-ERP-104`) під одним `pcTag` (`DOC_RELEASE_DEPENDENT`). Проте обмеження сумісності контрактів EPG-to-ESG, вимоги до поколінь ASIC (`EX/FX`+) та правила одного VRF вимагають перевірки матриці релізу перед міграцією. Уточнення: Чи може один ESG охоплювати кілька VRF? Ні, ESG обмежений одним VRF (`VRF-PROD`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування вхідного призначення sclass та локальних проти розподілених таблиць у DC-ALPHA',
        objectives: [
          'Порівняти класифікацію Порт+VLAN (`EPG-WEB`) із LPM-класифікацією префікса L3Out (`EXTEPG-CORP-WAN`).',
          'Простежити різницю нумерації `pcTag` для `global` і `context` при споживанні `TEN-SHARED`.'
        ],
        steps: [
          'Виконайте `moquery -c fvAEPg` на `APIC-ALPHA-01`, зафіксувавши `pcTag` для `EPG-WEB`, `EPG-DEV-APP` та `EPG-SHARED-DNS-AD`.',
          'Перевірте `show vlan extended` на `Node 113` (`EPG-WEB`) проти `Node 111`, підтвердивши локальність привʼязки VLAN.',
          'Огляньте `moquery -c actrlPfxEntry` на `ALPHA-BL-105` для перевірки призначення `sclass` для `172.16.0.0/12`.'
        ]
      }
    },
    {
      title: 'Gdzie zachodzi klasyfikacja punktów końcowych (sclass/pcTag), co zostaje lokalnie, a co jest dystrybuowane',
      designBrief:
        'Wskaż dokładnie, gdzie i jak Cisco ACI klasyfikuje pakiety na 16-bitowe wartości sclass/pcTag (port+VLAN, IP/MAC/uSeg, prefiks L3Out, vzAny) oraz rozdziel tabele lokalne leafa od stanu ogólnofabrycznego.',
      overview:
        'Aby skutecznie diagnozować odrzucenia w ACI i projektować skalowalne polityki, senior inżynier musi wiedzieć, **gdzie zachodzi klasyfikacja punktów końcowych (przypisanie `sclass` / `pcTag`)** oraz **który stan zostaje lokalnie na leafie, a który jest dystrybuowany w `DC-ALPHA`**. Każdy pakiet wchodzący na `ALPHA-LEAF-101..104` lub Border Leaf `ALPHA-BL-105/106` jest klasyfikowany *na leafie wejściowym* do 16-bitowego **`sclass` (`pcTag`)** na podstawie `(Port + Encap VLAN)`, mikrosegmentacji (`uSeg` IP/MAC/tag VM) lub prefiksu L3Out (`actrlPfxEntry`). Podczas gdy **powiązania EPG z portami/VLAN zostają lokalne**, **globalne `pcTag`, `COOP` i trasy MP-BGP są dystrybuowane** po fabryce.',
      keyConcepts: [
        {
          term: '1. Klasyfikacja Port + Encap VLAN (standardowe EPG)',
          detail: 'Gdy serwer ERP na `Node 111/112` `Eth1/10` wysyła ramkę z tagiem `vlan-103`, leaf wejściowy mapuje `(Eth1/10 + VLAN 103)` bezpośrednio na `pcTag` (`sclass`) grupy `EPG-DB`. Warto pamiętać, że `vlan-103` ma znaczenie wyłącznie **lokalne na porcie/leafie**.'
        },
        {
          term: '2. Klasyfikacja oparta na atrybutach (uSeg EPG oraz ESG)',
          detail: 'W mikrosegmentowanych Bridge Domain (`uSeg` EPG) lub **Endpoint Security Groups (ESG)** (`APIC 5.0+` / `6.0(x)`) klasyfikacja nadpisuje `(Port + VLAN)` wewnętrznym IP, MAC lub tagiem VMware (`VMM-DOM-VMWARE`), przydzielając osobne `sclass` maszynom w tym samym VLAN-ie.'
        },
        {
          term: '3. Klasyfikacja prefiksu L3Out (External EPG / actrlPfxEntry)',
          detail: 'Zewnętrzne routery (`WAN-RTR-01/02`) łączą się z `L3OUT-WAN-BGP` (`Node 115/116`), gdzie setki podsieci dzielą jeden SVI (`vlan-3901`). `ALPHA-BL-105` wykonuje **lookup LPM** w `EXTEPG-CORP-WAN` (`172.16.0.0/12`), aby przypisać zewnętrzny `sclass` pakietom wchodzącym do `overlay-1`.'
        },
        {
          term: 'Co pozostaje lokalne vs co jest dystrybuowane w fabryce',
          detail: '**Lokalnie na Leafie**: fizyczne Access Policies (`SWP/IFP/IPG`), powiązania `vlan-101..104`, lokalne wpisy EPM i reguły `zoning-rule` dla wdrożonych tam EPG. **Dystrybuowane**: unikalne `pcTag`/`sclass`, katalog Spine **COOP** (`MAC/IP -> TEP`), prefiksy `MP-BGP` oraz definicje kontraktów `vzBrCP`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok klasyfikacji wejściowej i mapa stanu lokalnego vs rozproszonego',
          detail:
            'Gdzie przypisywany jest `sclass` i co wędruje przez fabrykę:\n```\n[Compute Leaf Node 113]                           [Border Leaf Node 115]\nPort Eth1/5 + vlan-101 ---> EPG-WEB (sclass 16386) L3OUT vlan-3901 + Src 172.16.5.10\n  (Local Port/Encap Map)                             ---> LPM EXTEPG-CORP-WAN (sclass 49154)\n        |                                                  |\n        +-------------------> iVXLAN Header <--------------+\n                    (Carries 16-bit sclass + VRF/BD VNID)\n        |\n        v\nDISTRIBUTED ACROSS POD 1:                          KEPT LOCAL TO TARGET LEAF:\n- COOP DB (IP/MAC -> Leaf TEP)                     - Access policies (IPG, AEP, local VLAN ID)\n- Global/VRF pcTag allocations & MP-BGP prefixes   - Hardware zoning-rules (only on leaves\n- Anycast GW MAC/IP for deployed BDs                 hosting that VRF/EPG unless Pre-Provision)\n```'
        },
        {
          title: 'Zakres pcTag: unikalność w VRF vs globalne tagi systemowe',
          detail: 'ACI rezerwuje niskie numery `pcTag` (`1`–`15`, np. `15` dla `any`/`vzAny`) i przydziela **unikalne 16-bitowe `pcTag`**: EPG z kontraktami `context` dostają lokalne dla VRF wartości (`VRF-PROD` vs `VRF-DEV`), natomiast EPG w kontraktach **`global`** (`EPG-SHARED-DNS-AD` przez `CON-SHARED-DNS-AD`) otrzymują globalnie unikalne `pcTag` (`<= 16384`), unikając kolizji przy wycieku tras między VRF.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zapewnij rozłączne prefiksy zewnętrzne między konkurującymi `ExtEPG` w `L3OUT-WAN-BGP` (unikaj przypisywania `0.0.0.0/0` jako `External Subnets` w dwóch ExtEPG w tym samym VRF) i sprawdź zakres `global` dla `Shared Services` przed przeciekiem tras `TEN-SHARED` (`10.90.0.1/24`). Ryzyko operacyjne: brak flagi `External Subnets for External EPG` na `172.16.0.0/12` pozbawia ruch przychodzący z `WAN-RTR-01` właściwego `sclass` i powoduje ciche zrzuty na `CON-WAN-TO-WEB` mimo działającego BGP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed zmianą klasyfikacji prefiksów `EXTEPG-CORP-WAN` lub migracją EPG na `uSeg` / `ESG` wyeksportuj JSON `uni/tn-TEN-PRODUCTION` i zapisz `show actrlPfxEntry` na `ALPHA-BL-105`. Jeśli klasyfikacja zepsuje łączność zewnętrzną, przywróć poprzednie wpisy `l3extSubnet` (`External Subnets`) lub zaimportuj zapisaną migawkę dzierżawcy.'
        }
      ],
      cliTitles: [
        'Weryfikacja przydziału pcTag EPG i lokalnej klasyfikacji Port/VLAN na ALPHA-LEAF-101 (Simulated evidence)',
        'Inspekcja tabeli klasyfikacji L3Out prefiks-do-sclass na Border Leaf ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza osobne `pcTag` dla `EPG-WEB`, `EPG-APP`, `EPG-DB` oraz globalnie unikalny `pcTag` dla `EPG-SHARED-DNS-AD`; `show vlan extended` mapuje lokalny `vlan-103` na `Node 111` do `EPG-DB`, a `actrlPfxEntry` na `Node 115` mapuje `172.16.0.0/12` na `sclass` `EXTEPG-CORP-WAN` (`49154`).',
      comparisonTable: {
        title: 'Mechanizmy klasyfikacji i zakres dystrybucji w fabryce',
        headers: ['Obiekt stanu / mapowania', 'Gdzie zachodzi klasyfikacja / lookup', 'Lokalny czy dystrybuowany?', 'Przykład w EuroForge'],
        rows: [
          ['Port + Encap VLAN -> EPG (`fvRsPathAtt`)', 'Wejściowy Access Leaf (`Node 111..114`)', 'Lokalnie na powiązanych leafach', '`Node 113 Eth1/5 + vlan-101` -> `EPG-WEB`'],
          ['Prefiks L3Out -> ExtEPG (`actrlPfxEntry`)', 'Lookup LPM na Border Leaf (`Node 115/116`)', 'Na Border Leafach (prefiks -> sclass)', '`172.16.0.0/12` -> `EXTEPG-CORP-WAN`'],
          ['Endpoint IP/MAC -> Leaf TEP (`EPM`/`COOP`)', 'Leaf EPM uczy lokalnie; Spine COOP przechowuje pod', 'Dystrybuowany przez COOP i Proxy', '`10.102.1.20` -> `Node 111/112 vPC TEP`'],
          ['Reguły TCAM kontraktów (`zoning-rule`)', 'ASIC wejściowego lub wyjściowego leafa', 'Lokalnie na leafach z tymi EPG', '`CON-WEB-TO-APP` (`TCP/8443`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci WAN w 172.16.20.0/24 mają trasę do EPG-WEB przez L3OUT-WAN-BGP, ale pakiety są zrzucane na Border Leaf lub leafie wyjściowym',
          causes: [
            '`EXTEPG-CORP-WAN` ma dla `172.16.0.0/12` zaznaczone tylko `Export Route Control` bez `External Subnets for External EPG`, więc ruch nie dostaje właściwego `sclass`.',
            'Inny `ExtEPG` w `VRF-PROD` także definiuje `0.0.0.0/0` (`External Subnets`), przechwytując LPM lub powodując kolizję `sclass`.'
          ],
          resolution: [
            'Sprawdź `moquery -c actrlPfxEntry` na `ALPHA-BL-105`, potwierdzając mapowanie `172.16.0.0/12` do `pcTag` `EXTEPG-CORP-WAN`.',
            'Włącz `External Subnets for External EPG` dla `172.16.0.0/12` w `EXTEPG-CORP-WAN` i usuń zduplikowane `0.0.0.0/0` między ExtEPG.'
          ]
        },
        {
          symptom: 'Shared Services DNS (10.90.0.53 w TEN-SHARED) działa dla TEN-PRODUCTION, lecz zawodzi w TEN-DEVELOPMENT po dodaniu kontraktu',
          causes: [
            '`CON-SHARED-DNS-AD` utworzono z `scope = tenant` lub `context` zamiast `global` (albo podsieć `10.90.0.1/24` nie ma flagi `Shared between VRFs`), co blokuje dystrybucję `pcTag` i wyciek tras.',
            'Podsieć konsumenta `BD-DEV-201` (`10.201.1.1/24`) nie ma włączonego `Shared between VRFs` dla trasy powrotnej do `VRF-SHARED`.'
          ],
          resolution: [
            'Upewnij się, że `CON-SHARED-DNS-AD` ma `scope = global` i jest poprawnie eksportowany/importowany między `TEN-SHARED` i `TEN-DEVELOPMENT`.',
            'Włącz `Shared between VRFs` w obu podsieciach (`10.90.0.1/24` i `10.201.1.1/24`) i sprawdź `show ip route vrf TEN-DEVELOPMENT:VRF-DEV` na leafach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym klasyfikacja pakietów z zewnętrznego routera L3Out (WAN-RTR-01) różni się od klasyfikacji na porcie serwera bare-metal?',
          a: 'B1-B2: Porty serwerowe klasyfikują pakiety według portu fizycznego i VLAN ID, podczas gdy łącza L3Out klasyfikują je według źródłowego prefiksu IP pasującego do External EPG. Szczegóły Senior: Na `Node 113` `Eth1/5` tag `vlan-101` wprost wskazuje `EPG-WEB`. Na `ALPHA-BL-105` `WAN-RTR-01` przesyła wiele podsieci przez jeden SVI `vlan-3901`, więc `Node 115` wykonuje lookup LPM w `actrlPfxEntry` — dopasowując `172.16.0.0/12` do `sclass` `EXTEPG-CORP-WAN` przed enkapsulacją iVXLAN. Dopytanie: Co się stanie, jeśli pominiesz `External Subnets` w `EXTEPG-CORP-WAN`? Pakiet nie otrzyma poprawnego `sclass` i zostanie odrzucony na `CON-WAN-TO-WEB`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli EPG-WEB jest wdrożony tylko na Node 113, a EPG-APP tylko na Node 111, czy Node 112 i Node 114 rezerwują dla nich lokalne VLAN-y lub reguły TCAM zoning-rule?',
          a: 'B1-B2: Nie, chyba że użyto `Pre-Provision` — leafy programują lokalne VLAN-y i reguły TCAM wyłącznie dla tych EPG, które są przypięte do ich portów. Szczegóły Senior: Taka lokalizacja polityk utrzymuje zwarte tablice sprzętowe `N9K-C93180YC-FX3` w dużych fabrykach. `Node 113` utrzymuje `BD-WEB-101`, `EPG-WEB` i reguły konsumenta `CON-WEB-TO-APP`; `Node 111` utrzymuje `BD-APP-102` i `EPG-APP`; `Node 114` nie zużywa żadnych wpisów TCAM ani VLAN. Dopytanie: Która tabela mimo to obejmuje cały pod? Spine **COOP** przechowuje wpisy wszystkich punktów końcowych w Pod 1 na potrzeby Hardware Proxy.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego ACI przydziela inny zakres pcTag, gdy EPG uczestniczy w kontrakcie `global` (np. Shared Services DNS/AD) niż w kontrakcie `context` (w obrębie VRF)?',
          a: 'B1-B2: Wewnątrz jednego VRF wartości `pcTag` muszą być unikalne tylko w tym VRF, ale usługi między VRF wymagają globalnie unikalnego `pcTag`, aby różne VRF nie miały kolizji ID. Szczegóły Senior: `VRF-PROD` i `VRF-DEV` mogą bezpiecznie powielać lokalne liczby `pcTag` (`> 16384`) dla `EPG-WEB` i `EPG-DEV-APP`, dopóki ich kontrakty mają zakres `context`. Kiedy jednak `EPG-SHARED-DNS-AD` (`VRF-SHARED`) udostępnia `CON-SHARED-DNS-AD` (`global`) obu VRF-om, jego `sclass` przekracza granice VRF podczas route leakingu — wymuszając globalnie unikalny `pcTag` (`<= 16384`). Dopytanie: Co dzieje się przy zmianie kontraktu działającego EPG z `context` na `global`? APIC może przeliczyć `pcTag`, chwilowo odświeżając reguły TCAM `zoning-rule`.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj klasyfikację w standardowych EPG oraz Endpoint Security Groups (ESG) w APIC 5.x/6.x i wskaż zastrzeżenia migracyjne.',
          a: 'B1-B2: Tradycyjne EPG wiążą bezpieczeństwo z enkapsulacją VLAN/portu w obrębie jednego Bridge Domain, podczas gdy ESG całkowicie oddzielają bezpieczeństwo od sieciowych VLAN/BD dzięki selektorom IP, MAC lub tagów w ramach VRF. Szczegóły Senior: W `TEN-PRODUCTION` `EPG-WEB` (`vlan-101` w `BD-WEB-101`) łączy warstwę L2 z bezpieczeństwem; **ESG (`APIC 5.0+` / `6.0(x)`)** pozwalają grupować serwery z *różnych* BD (`BD-WEB-101` + `BD-ERP-104`) pod jednym `pcTag` (`DOC_RELEASE_DEPENDENT`). Zależności zgodności kontraktów EPG-do-ESG, wymagania generacji ASIC (`EX/FX`+) oraz ograniczenia pojedynczego VRF wymagają jednak weryfikacji macierzy wersji przed migracją. Dopytanie: Czy ESG może obejmować kilka VRF? Nie, ESG jest ograniczony do jednego VRF (`VRF-PROD`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie wejściowego przypisania sclass oraz tabel lokalnych vs dystrybuowanych w DC-ALPHA',
        objectives: [
          'Porównać standardową klasyfikację Port+VLAN (`EPG-WEB`) z klasyfikacją prefiksu LPM w L3Out (`EXTEPG-CORP-WAN`).',
          'Zaobserwować numerację `pcTag` `global` vs `context` przy korzystaniu z `TEN-SHARED`.'
        ],
        steps: [
          'Uruchom `moquery -c fvAEPg` na `APIC-ALPHA-01`, zapisując wartości `pcTag` dla `EPG-WEB`, `EPG-DEV-APP` i `EPG-SHARED-DNS-AD`.',
          'Sprawdź `show vlan extended` na `Node 113` (`EPG-WEB`) vs `Node 111`, potwierdzając lokalny zakres powiązań VLAN.',
          'Sprawdź `moquery -c actrlPfxEntry` na `ALPHA-BL-105`, weryfikując przypisanie `sclass` dla `172.16.0.0/12`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-arch-aci-vs-nxos-sda-catc
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-aci-vs-nxos-sda-catc',
    {
      title: 'Технічне порівняння: Catalyst Center проти APIC, SD-Access проти ACI, NX-OS EVPN проти ACI та NDFC проти APIC',
      designBrief:
        'Усуньте хибні еквівалентності між доменами фабрик Cisco, чітко розмежувавши APIC, NDFC і Catalyst Center разом з ACI, NX-OS VXLAN EVPN та кампусним SD-Access у гібридному середовищі EuroForge.',
      overview:
        'Інженери, які переходять із кампусних мереж Cisco (`Catalyst 9200/9300/9500`, `Catalyst Center`, `SD-Access`) або автономного Nexus (`NX-OS`, `NDFC`), нерідко роблять **хибні ототожнення** — припускаючи, що Catalyst Center керує ACI, NDFC є «тим самим APIC», або LISP/SGT у SD-Access тотожне COOP/EPG в ACI. Насправді Cisco розділяє корпоративні мережі на три різні архітектури: **Cisco ACI (`APIC`)** для політико-орієнтованих фабрик ЦОД, **NX-OS VXLAN EVPN (`NDFC`)** для відкритих стандартних фабрик BGP EVPN і **SD-Access (`Catalyst Center` + `ISE`)** для кампусного провідного/бездротового доступу. В EuroForge працюють **усі три**, зʼєднуючись через межу L3 на `WAN-RTR-01/02`.',
      keyConcepts: [
        {
          term: 'APIC проти NDFC (контролери ЦОД із принципово різними моделями)',
          detail: '**APIC** керує комутаторами Nexus 9000 у **режимі ACI** через OpFlex, COOP, iVXLAN і єдине дерево MIT (`policyelem`), де локальний запис CLI заблоковано. **NDFC (Nexus Dashboard Fabric Controller)** автоматизує **NX-OS Standalone** по SSH/NX-API, генеруючи стандартні шаблони CLI (`feature bgp`, `feature nv overlay`) зі збереженням BGP EVPN (`RFC 7432/8365`) і локального CLI.'
        },
        {
          term: 'ACI проти NX-OS VXLAN EVPN (різниця Data Plane та Multihoming)',
          detail: 'Обидва будують VXLAN поверх leaf-spine Clos (`N9K-C93180YC-FX3`). Але ACI використовує **IS-IS + COOP + iVXLAN (`sclass`) + vPC без peer-link + контракти TCAM на leaf**, тоді як NX-OS EVPN застосовує **IGP/BGP + BGP EVPN Type-2/3/5 + стандартний RFC 7348 VXLAN + класичний vPC із фізичним peer-link** (і покладається на VRF/ACL/фаєрволи).'
        },
        {
          term: 'Catalyst Center проти APIC (кампусний проти дата-центрового доменів)',
          detail: '**Catalyst Center** (колишній DNA Center) автоматизує комутатори Catalyst 9200/9300/9500 і контролери 9800 WLC для підключення користувачів, Assurance, PnP та SD-Access; він **не може** керувати фабриками Nexus 9000 ACI. Так само **APIC** ніколи не керує кампусними Catalyst або Wi-Fi.'
        },
        {
          term: 'SD-Access (LISP + VXLAN-GPO + SGT) проти ACI (COOP + iVXLAN + EPG/pcTag)',
          detail: 'Концептуально обидві технології передають теги груп у VXLAN! **SD-Access** поєднує **ISE**, вузли **LISP** та **VXLAN-GPO** із **16-бітними SGT** для мобільності користувачів/пристроїв. **ACI** використовує **COOP**, **iVXLAN** та **16-бітні `sclass`/`pcTag`** для серверних рівнів у ЦОД. Їх зʼєднують через L3Out/Fusion або pxGrid (ISE-to-APIC), а не напряму через VXLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Міждоменна межа EuroForge: кампусний SD-Access до DC-ALPHA ACI',
          detail:
            'Уникнення хибної еквівалентності між доменами EuroForge:\n```\n[CAMPUS / PLANT FLOOR]                        [WAN EDGE]          [DATA CENTER DC-ALPHA]\nCatalyst 9200/9300/9500                       WAN-RTR-01/02       Nexus 93180YC-FX3 / 9508\nController: Catalyst Center + ISE             (AS 65500)          Controller: APIC-ALPHA-01..03\nFabric:     SD-Access (LISP + VXLAN-GPO SGT)  <-- eBGP / VRF -->  Fabric: ACI (COOP + iVXLAN sclass)\n                                              (No direct VXLAN    (Or NX-OS EVPN via NDFC for\n                                               or LISP across!)    standards-based BGP EVPN DC)\n```'
        },
        {
          title: 'Навіщо Cisco розвиває NDFC + NX-OS EVPN паралельно з ACI',
          detail: 'Старші архітектори часто питають, чому обидві лінійки працюють на однаковому залізі `N9K-C93180YC-FX3`. **ACI** обирають заради вбудованої мікросегментації на leaf (`EPG`/`ESG`/`Contracts`), автоматизованих Service Graph PBR до фаєрволів (`FW-ALPHA-HA`) та тісної інтеграції VMM/Kubernetes. **NDFC + NX-OS EVPN** обирають заради відкритих стандартів BGP EVPN, прозорого CLI-траблшутингу NX-OS та меншої привʼязки до контролера.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте SKU обладнання й режим ОС (`ACI Mode` проти `NX-OS Mode` проти `IOS-XE`) до закупівлі та чітко розмежуйте зони відповідальності Campus NetOps (`Catalyst Center`/`ISE`) і DC NetOps (`APIC`/`NDO`). Операційний ризик: спроба напряму завести LISP/VXLAN-GPO з SD-Access у leaf ACI або каблювати фізичний `vPC peer-link` у фабриці ACI призводить до неробочих топологій і збоїв.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: тримайте сувору L3-демаркацію на `WAN-RTR-01/02` (`L3OUT-WAN-BGP` `AS 65100 <-> 65500`) між кампусом EuroForge та `DC-ALPHA` ACI. Під час тестування інтеграції ISE-to-APIC pxGrid або міжфабричного звʼязку NDFC-ACI розгортайте пілот в ізольованому `TEN-DEVELOPMENT` (`VRF-DEV`) зі знімком `configSnapshot`, щоб не зачепити `VRF-PROD` чи кампус.'
        }
      ],
      cliTitles: [
        'Порівняння команд інспекції ACI APIC/Switch із командами NX-OS EVPN (Simulated evidence)',
        'Перевірка L3Out демаркації між кампусним WAN (AS 65500) та ACI (AS 65100) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на `ALPHA-LEAF-101` команди `IS-IS`, `EPM` і `zoning-rule` підтверджують режим ACI; на `ALPHA-BL-105` `show bgp ipv4 unicast summary` підтверджує чисту межу eBGP `AS 65100 <-> 65500`, що ізолює внутрішній ACI `DC-ALPHA` від кампусного Catalyst / SD-Access.',
      comparisonTable: {
        title: 'Матриця фабрик і контролерів Cisco (без хибних еквівалентностей)',
        headers: ['Критерій', 'Cisco ACI (APIC)', 'NX-OS VXLAN EVPN (NDFC)', 'Кампусний SD-Access (Catalyst Center)'],
        rows: [
          ['Цільовий домен', 'Фабрика Clos дата-центру', 'Фабрика Clos дата-центру', 'Кампусний / цеховий провідний і Wi-Fi доступ'],
          ['Обладнання / ОС', 'Nexus 9000 (образ ACI Mode)', 'Nexus 9000 (NX-OS Standalone)', 'Catalyst 9200/9300/9500/9600 (IOS-XE) + 9800 WLC'],
          ['Модель контролера', 'APIC (OpFlex/MIT; блокує локальний запис CLI)', 'NDFC (шаблонна автоматизація SSH/NX-API CLI)', 'Catalyst Center + ISE (REST/NETCONF/pxGrid)'],
          ['Control Plane', 'IS-IS (`overlay-1`) + COOP + MP-BGP (L3Out)', 'IGP/BGP Underlay + BGP EVPN (RFC 7432/8365)', 'IS-IS Underlay + LISP (Mapping System)'],
          ['Інкапсуляція й тег безпеки', 'iVXLAN (`sclass` / `pcTag` + leaf TCAM контракти)', 'RFC 7348 VXLAN (VRF/ACL/зовнішній фаєрвол)', 'VXLAN-GPO (`SGT` + TrustSec SGACL + ISE)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кампусний інженер намагається додати Nexus 93180YC-FX3 у Catalyst Center або шукає show bgp l2vpn evpn усередині Pod 1 ACI',
          causes: [
            'Хибне ототожнення Catalyst Center / NX-OS EVPN із режимом ACI: Catalyst Center не керує комутаторами Nexus 9000 ACI, а одноподовий ACI не використовує BGP EVPN Type-2/5 між leaf.',
            'Інженер очікує команди NX-OS Standalone EVPN (`show nve peers`, `show bgp l2vpn evpn`) на комутаторі в режимі ACI.'
          ],
          resolution: [
            'Перевірте режим комутатора через `show version` (ACI Mode проти NX-OS Standalone) і виконайте онбординг ACI через `APIC-ALPHA-01`.',
            'Використовуйте нативні команди ACI (`show endpoint`, `show isis dteps vrf overlay-1`, `show coop internal info`) для перевірки overlay-звʼязності.'
          ]
        },
        {
          symptom: 'Кампусні VLAN користувачів із ISE SGT втрачають теги ідентичності TrustSec після проходження WAN-RTR-01 у DC-ALPHA TEN-PRODUCTION',
          causes: [
            'Стандартна IP-маршрутизація eBGP на `L3OUT-WAN-BGP` знімає заголовки Campus VXLAN-GPO SGT на межі Fusion/WAN, оскільки `sclass` в ACI не залежить від кампусних SGT.',
            'Не налаштовано інтеграцію ISE-to-APIC pxGrid (`TrustSec-ACI`) або передачу inline CMD SGT.'
          ],
          resolution: [
            'Уточніть, чи політика `VRF-PROD` покладається на IP-класифікацію `EXTEPG-CORP-WAN` (`172.16.0.0/12`), чи потребує синхронізації SGT-to-External-EPG через pxGrid між ISE та `APIC-ALPHA-01`.',
            'Перевірте визначення підмереж `EXTEPG-CORP-WAN` (`actrlPfxEntry`) на `ALPHA-BL-105/106`, щоб кампусні префікси отримували очікуваний `sclass`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому фундаментальна архітектурна різниця між Cisco NDFC і Cisco APIC, коли обидва керують однаковими комутаторами Nexus 93180YC-FX3?',
          a: 'B1-B2: NDFC автоматизує стандартні комутатори NX-OS Standalone з відкритим BGP EVPN через CLI-шаблони, тоді як APIC керує режимом ACI із пропрієтарною ОС, COOP та OpFlex без права локального запису CLI. Деталі Senior: На ідентичному залізі `N9K-C93180YC-FX3` звʼязка `NX-OS` + `NDFC` зберігає локальний CLI, `show bgp l2vpn evpn` і класичні vPC peer-link — тому без NDFC комутатори лишаються автономними пристроями BGP EVPN. В `ACI` контролер APIC компілює обʼєктну модель (`policyelem`) у `iVXLAN` `sclass` та leaf TCAM, надаючи глибшу вбудовану мікросегментацію ціною привʼязки до платформи. Уточнення: Чи можна перевести Nexus 93180YC-FX3 з одного режиму в інший? Так, але лише під час офлайн-вікна зі стиранням конфігурації, заміною образу й перереєстрацією.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому твердження «SD-Access — це просто ACI для кампусу» є небезпечним спрощенням?',
          a: 'B1-B2: Хоча обидва використовують інкапсуляцію VXLAN і групові теги, SD-Access спирається на LISP, Catalyst IOS-XE та ISE SGT для мобільності користувачів, тоді як ACI застосовує IS-IS/COOP, Nexus 9000 і контракти EPG для серверних рівнів. Деталі Senior: В SD-Access (`Catalyst 9200/9300/9500`) клієнти роумяться по будівлях через 802.1X/MAB з **ISE**, реєструються в **LISP** Map-Server і несуть **SGT** у **VXLAN-GPO**. В ACI (`DC-ALPHA`) сервери реєструються в Spine **COOP** і несуть **EPG `sclass`** в **iVXLAN**. Неможливо напряму зʼєднати `overlay-1` ACI з LISP SD-Access — інтеграція йде через L3-межу (`L3OUT-WAN-BGP`) або pxGrid. Уточнення: Який контролер керує кампусним ядром Catalyst 9500 EuroForge? Catalyst Center, ніколи не APIC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Порівняйте, як Nexus VXLAN EVPN (NDFC) та Cisco ACI реалізують мікросегментацію east-west між двома серверами в одній підмережі.',
          a: 'B1-B2: Стандартний NX-OS VXLAN EVPN вільно просуває трафік однієї підмережі на L2 без перевірки політик, тоді як ACI може ізолювати чи фільтрувати трафік усередині Bridge Domain через окремі EPG, Intra-EPG Isolation або ESG. Деталі Senior: В NX-OS EVPN для фільтрації всередині одного VLAN зазвичай потрібні Private VLAN, VACL або заворот на зовнішній фаєрвол. В ACI `DC-ALPHA` два EPG можуть ділити одну підмережу `fvBD` під білосписочним контрактом `vzBrCP` у TCAM, або всередині `EPG-WEB` вмикається `Intra-EPG Isolation` на швидкості порту. Уточнення: Чи є в NX-OS EVPN прямий аналог? Лише зовнішній PBR на фаєрвол або хост-агенти без спеціалізованих доповнень.',
          difficulty: 'Senior'
        },
        {
          q: 'CTO EuroForge запитує, чи обрати Cisco ACI або NDFC із NX-OS VXLAN EVPN для нового заводського дата-центру (DC-BETA). Сформулюйте нейтральні критерії вибору.',
          a: 'B1-B2: Обирайте ACI, якщо пріоритетом є вбудована leaf-мікросегментація, Service Graph PBR для фаєрволів та глибока автоматизація VMware VMM; обирайте NDFC NX-OS EVPN, якщо важливі відкриті стандарти, звичний CLI команди та мінімальний vendor lock-in. Деталі Senior: Надайте збалансоване порівняння TCO й можливостей: **ACI** виграє за потреби в єдиних білосписочних контрактах (`EPG`/`ESG`), автоматичній вставці `FW-ALPHA-HA` та мультисайтовій політиці через `NDO-CLUSTER-01`. **NX-OS EVPN + NDFC** виграє, коли інженери впевнено володіють BGP/EVPN, потрібна міствендорна сумісність DCI (`RFC 7432/8365`) і прозорий вихід без пропрієтарного `sclass`. Уточнення: Чи може NDO керувати обома фабриками? Так, Nexus Dashboard Orchestrator підтримує оркестрацію як ACI, так і NDFC EVPN.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення функціональних еквівалентів і точок демаркації між ACI, NX-OS EVPN та SD-Access',
        objectives: [
          'Порівняти команди ACI `overlay-1` IS-IS/COOP/iVXLAN із конструкціями NX-OS EVPN та кампусного SD-Access.',
          'Перевірити чисту eBGP-демаркацію `L3OUT-WAN-BGP` (`AS 65100 <-> 65500`) між кампусом EuroForge і `DC-ALPHA`.'
        ],
        steps: [
          'Виконайте `show isis dteps vrf overlay-1` та `show endpoint` на `ALPHA-LEAF-101`, зіставивши їх із `show nve peers` і `show l2route evpn`.',
          'Перевірте на `ALPHA-BL-105`, що `L3OUT-WAN-BGP` приймає `172.16.0.0/12` чистим IPv4 eBGP без витоку заголовків VXLAN.',
          'Задокументуйте, який контролер (`Catalyst Center`, `APIC`, `NDFC`) володіє кожним рівнем обладнання EuroForge.'
        ]
      }
    },
    {
      title: 'Porównanie techniczne: Catalyst Center vs APIC, SD-Access vs ACI, NX-OS EVPN vs ACI i NDFC vs APIC',
      designBrief:
        'Wyeliminuj fałszywe odpowiedniki między domenami fabryk Cisco, wyraźnie odróżniając APIC, NDFC i Catalyst Center oraz ACI, NX-OS VXLAN EVPN i kampusowy SD-Access w środowisku EuroForge.',
      overview:
        'Inżynierowie przechodzący z sieci kampusowych Cisco (`Catalyst 9200/9300/9500`, `Catalyst Center`, `SD-Access`) lub autonomicznego Nexusa (`NX-OS`, `NDFC`) często budują **fałszywe równoważności** — zakładając, że Catalyst Center zarządza przełącznikami ACI, NDFC to „kolejny APIC”, albo że LISP/SGT w SD-Access równa się COOP/EPG w ACI. W rzeczywistości Cisco dzieli sieci korporacyjne na trzy odrębne architektury: **Cisco ACI (`APIC`)** dla fabryk centrów danych opartych na politykach, **NX-OS VXLAN EVPN (`NDFC`)** dla otwartych fabryk BGP EVPN oraz **SD-Access (`Catalyst Center` + `ISE`)** dla kampusowego dostępu przewodowego i Wi-Fi. EuroForge wykorzystuje **wszystkie trzy**, łącząc je przez czystą granicę L3 na `WAN-RTR-01/02`.',
      keyConcepts: [
        {
          term: 'APIC vs NDFC (kontrolery DC o fundamentalnie różnych modelach)',
          detail: '**APIC** zarządza przełącznikami Nexus 9000 w **trybie ACI** przez OpFlex, COOP, iVXLAN i wspólne drzewo MIT (`policyelem`), blokując lokalny zapis CLI. **NDFC (Nexus Dashboard Fabric Controller)** automatyzuje **NX-OS Standalone** przez szablony SSH/NX-API (`feature bgp`, `feature nv overlay`), zachowując standardowe BGP EVPN (`RFC 7432/8365`) i lokalne CLI.'
        },
        {
          term: 'ACI vs NX-OS VXLAN EVPN (różnice Data Plane i Multihoming)',
          detail: 'Obie platformy wykorzystują VXLAN na topologii leaf-spine Clos (`N9K-C93180YC-FX3`). ACI stosuje **IS-IS + COOP + iVXLAN (`sclass`) + vPC bez peer-linka + kontrakty TCAM na leafach**, natomiast NX-OS EVPN używa **IGP/BGP + BGP EVPN Type-2/3/5 + standardowego RFC 7348 VXLAN + tradycyjnego vPC z fizycznym peer-linkiem** (opierając się na VRF/ACL/zaporach).'
        },
        {
          term: 'Catalyst Center vs APIC (domena kampusowa vs centrum danych)',
          detail: '**Catalyst Center** (dawniej DNA Center) automatyzuje przełączniki Catalyst 9200/9300/9500 i kontrolery 9800 WLC dla onboardingu użytkowników, Assurance, PnP i SD-Access; **nie potrafi** zarządzać fabrykami Nexus 9000 ACI. Podobnie **APIC** nigdy nie zarządza kampusowymi Catalystami ani Wi-Fi.'
        },
        {
          term: 'SD-Access (LISP + VXLAN-GPO + SGT) vs ACI (COOP + iVXLAN + EPG/pcTag)',
          detail: 'Koncepcyjnie oba systemy przenoszą tagi grup wewnątrz VXLAN! **SD-Access** łączy **ISE**, węzły **LISP** oraz **VXLAN-GPO** z **16-bitowymi SGT** dla mobilności użytkowników/urządzeń. **ACI** używa **COOP**, **iVXLAN** oraz **16-bitowych `sclass`/`pcTag`** dla warstw aplikacyjnych w DC. Łączy się je przez L3Out/Fusion lub pxGrid (ISE-to-APIC), a nie przez bezpośredni tunel VXLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Granica międzydomenowa EuroForge: kampusowy SD-Access do DC-ALPHA ACI',
          detail:
            'Unikanie fałszywych odpowiedników między domenami EuroForge:\n```\n[CAMPUS / PLANT FLOOR]                        [WAN EDGE]          [DATA CENTER DC-ALPHA]\nCatalyst 9200/9300/9500                       WAN-RTR-01/02       Nexus 93180YC-FX3 / 9508\nController: Catalyst Center + ISE             (AS 65500)          Controller: APIC-ALPHA-01..03\nFabric:     SD-Access (LISP + VXLAN-GPO SGT)  <-- eBGP / VRF -->  Fabric: ACI (COOP + iVXLAN sclass)\n                                              (No direct VXLAN    (Or NX-OS EVPN via NDFC for\n                                               or LISP across!)    standards-based BGP EVPN DC)\n```'
        },
        {
          title: 'Dlaczego Cisco oferuje NDFC + NX-OS EVPN równolegle do ACI',
          detail: 'Architekci często pytają, czemu oba rozwiązania działają na tym samym sprzęcie `N9K-C93180YC-FX3`. **ACI** wybierają organizacje stawiające na wbudowaną mikrosegmentację w leafach (`EPG`/`ESG`/`Contracts`), automatyzację Service Graph PBR dla zapór (`FW-ALPHA-HA`) i głęboką integrację VMM/Kubernetes. **NDFC + NX-OS EVPN** wybierają zespoły preferujące otwarte standardy BGP EVPN, przejrzysty troubleshooting CLI NX-OS i mniejsze uzależnienie od kontrolera.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj SKU sprzętu i tryb systemu (`ACI Mode` vs `NX-OS Mode` vs `IOS-XE`) przed zakupem oraz ustal wyraźny podział ról między Campus NetOps (`Catalyst Center`/`ISE`) a DC NetOps (`APIC`/`NDO`). Ryzyko operacyjne: próba bezpośredniego przedłużenia LISP/VXLAN-GPO ze SD-Access na leafy ACI lub okablowania fizycznego `vPC peer-linka` w ACI prowadzi do nieprawidłowej topologii i awarii.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utrzymuj ścisłą demarkację L3 na `WAN-RTR-01/02` (`L3OUT-WAN-BGP` `AS 65100 <-> 65500`) między kampusem EuroForge a `DC-ALPHA` ACI. Testując integrację ISE-to-APIC pxGrid lub połączenia międzysystemowe NDFC-ACI, prowadź wdrożenia pilotażowe w odizolowanym `TEN-DEVELOPMENT` (`VRF-DEV`) z migawką `configSnapshot`, nie dotykając `VRF-PROD` ani kampusu.'
        }
      ],
      cliTitles: [
        'Zestawienie poleceń inspekcji ACI APIC/Switch z poleceniami NX-OS EVPN (Simulated evidence)',
        'Weryfikacja demarkacji L3Out między WAN kampusu (AS 65500) a ACI (AS 65100) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na `ALPHA-LEAF-101` polecenia `IS-IS`, `EPM` i `zoning-rule` weryfikują pracę w trybie ACI; na `ALPHA-BL-105` `show bgp ipv4 unicast summary` potwierdza czystą granicę eBGP `AS 65100 <-> 65500` izolującą wnętrze ACI `DC-ALPHA` od trasowania Catalyst / SD-Access.',
      comparisonTable: {
        title: 'Macierz architektur fabryk i kontrolerów Cisco (bez fałszywych odpowiedników)',
        headers: ['Wymiar', 'Cisco ACI (APIC)', 'NX-OS VXLAN EVPN (NDFC)', 'Kampusowy SD-Access (Catalyst Center)'],
        rows: [
          ['Domena docelowa', 'Fabryka Clos centrum danych', 'Fabryka Clos centrum danych', 'Dostęp przewodowy i Wi-Fi w kampusie/zakładzie'],
          ['Sprzęt / OS', 'Nexus 9000 (obraz ACI Mode)', 'Nexus 9000 (NX-OS Standalone)', 'Catalyst 9200/9300/9500/9600 (IOS-XE) + 9800 WLC'],
          ['Model kontrolera', 'APIC (OpFlex/MIT; blokuje lokalny zapis CLI)', 'NDFC (automatyzacja szablonów CLI przez SSH/NX-API)', 'Catalyst Center + ISE (REST/NETCONF/pxGrid)'],
          ['Control Plane', 'IS-IS (`overlay-1`) + COOP + MP-BGP (L3Out)', 'IGP/BGP Underlay + BGP EVPN (RFC 7432/8365)', 'IS-IS Underlay + LISP (Mapping System)'],
          ['Enkapsulacja i tag bezpieczeństwa', 'iVXLAN (`sclass` / `pcTag` + kontrakty TCAM na leafach)', 'RFC 7348 VXLAN (VRF/ACL/zewnętrzna zapora)', 'VXLAN-GPO (`SGT` + TrustSec SGACL + ISE)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier kampusowy próbuje dodać Nexus 93180YC-FX3 do Catalyst Center albo szuka show bgp l2vpn evpn wewnątrz Pod 1 ACI',
          causes: [
            'Fałszywa równoważność między Catalyst Center / NX-OS EVPN a trybem ACI: Catalyst Center nie zarządza przełącznikami Nexus 9000 ACI, a jednopodowe ACI nie używa BGP EVPN Type-2/5 między leafami.',
            'Inżynier oczekuje wyjścia poleceń NX-OS Standalone EVPN (`show nve peers`, `show bgp l2vpn evpn`) na przełączniku w trybie ACI.'
          ],
          resolution: [
            'Sprawdź tryb przełącznika poleceniem `show version` (ACI Mode vs NX-OS Standalone) i wykonaj onboarding ACI w `APIC-ALPHA-01`.',
            'Użyj natywnych poleceń ACI (`show endpoint`, `show isis dteps vrf overlay-1`, `show coop internal info`) do inspekcji overlay.'
          ]
        },
        {
          symptom: 'Kampusowe sieci VLAN użytkowników z ISE SGT tracą tagi tożsamości TrustSec po przejściu przez WAN-RTR-01 do DC-ALPHA TEN-PRODUCTION',
          causes: [
            'Standardowe trasowanie IP eBGP na `L3OUT-WAN-BGP` zdejmuje nagłówki Campus VXLAN-GPO SGT na granicy Fusion/WAN, ponieważ `sclass` w ACI jest niezależny od kampusowych SGT.',
            'Nie skonfigurowano integracji ISE-to-APIC pxGrid (`TrustSec-ACI`) ani propagacji inline CMD SGT.'
          ],
          resolution: [
            'Sprawdź, czy polityka `VRF-PROD` opiera się na klasyfikacji IP `EXTEPG-CORP-WAN` (`172.16.0.0/12`), czy wymaga synchronizacji SGT-do-External-EPG przez pxGrid między ISE a `APIC-ALPHA-01`.',
            'Zweryfikuj wpisy podsieci `EXTEPG-CORP-WAN` (`actrlPfxEntry`) na `ALPHA-BL-105/106`, aby prefiksy kampusowe dostawały właściwy `sclass`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica architektoniczna między Cisco NDFC a Cisco APIC, gdy oba zarządzają tymi samymi przełącznikami Nexus 93180YC-FX3?',
          a: 'B1-B2: NDFC automatyzuje standardowe przełączniki NX-OS Standalone z otwartym BGP EVPN przez szablony CLI, podczas gdy APIC steruje trybem ACI z własnym OS, COOP i OpFlex przy zablokowanym lokalnym zapisie CLI. Szczegóły Senior: Na tym samym sprzęcie `N9K-C93180YC-FX3` zestaw `NX-OS` + `NDFC` zachowuje lokalne CLI, `show bgp l2vpn evpn` i tradycyjne peer-linki vPC — więc bez NDFC przełączniki pozostają autonomicznymi węzłami BGP EVPN. W `ACI` kontroler APIC kompiluje model obiektowy (`policyelem`) do `iVXLAN` `sclass` i leaf TCAM, dając głębszą natywną mikrosegmentację kosztem uzależnienia od platformy. Dopytanie: Czy można zmienić tryb pracy Nexus 93180YC-FX3? Tak, w oknie serwisowym przez wyczyszczenie konfiguracji, zmianę obrazu i ponowną rejestrację.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego stwierdzenie „SD-Access to po prostu ACI dla kampusu” jest groźnym uproszczeniem?',
          a: 'B1-B2: Choć oba korzystają z enkapsulacji VXLAN i tagów grup, SD-Access opiera się na LISP, Catalyst IOS-XE i ISE SGT dla mobilności użytkowników, podczas gdy ACI używa IS-IS/COOP, Nexus 9000 oraz kontraktów EPG dla warstw serwerowych. Szczegóły Senior: W SD-Access (`Catalyst 9200/9300/9500`) klienci przemieszczają się przez 802.1X/MAB z **ISE**, rejestrują w **LISP** Map-Server i niosą **SGT** w **VXLAN-GPO**. W ACI (`DC-ALPHA`) serwery rejestrują się w Spine **COOP** i niosą **EPG `sclass`** w **iVXLAN**. Nie da się bezpośrednio zestawić `overlay-1` ACI z LISP SD-Access — integracja wymaga granicy L3 (`L3OUT-WAN-BGP`) lub pxGrid. Dopytanie: Który kontroler zarządza kampusowym rdzeniem Catalyst 9500 w EuroForge? Catalyst Center, nigdy APIC.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Porównaj, jak Nexus VXLAN EVPN (NDFC) i Cisco ACI realizują mikrosegmentację east-west między dwoma serwerami w tej samej podsieci.',
          a: 'B1-B2: Standardowy NX-OS VXLAN EVPN przekazuje ruch w obrębie jednej podsieci swobodnie w warstwie L2 bez kontroli polityk, natomiast ACI potrafi izolować lub filtrować ruch w ramach Bridge Domain za pomocą osobnych EPG, Intra-EPG Isolation lub ESG. Szczegóły Senior: W NX-OS EVPN filtrowanie wewnątrz VLAN wymaga zwykle Private VLAN, VACL lub przekierowania na zewnętrzną zaporę. W ACI `DC-ALPHA` dwa EPG mogą dzielić jedną podsieć `fvBD` pod kontraktem `vzBrCP` w TCAM albo pojedynczy `EPG-WEB` może włączyć `Intra-EPG Isolation` z prędkością portu. Dopytanie: Czy NX-OS EVPN ma bezpośredni odpowiednik? Tylko zewnętrzny PBR na firewall lub zapory na hoście bez dodatkowych nakładek bezpieczeństwa.',
          difficulty: 'Senior'
        },
        {
          q: 'CTO EuroForge pyta, czy wybrać Cisco ACI, czy NX-OS VXLAN EVPN z NDFC dla nowego fabrycznego centrum danych (DC-BETA). Przedstaw neutralne kryteria wyboru.',
          a: 'B1-B2: Wybierz ACI, jeśli priorytetem są wbudowana mikrosegmentacja na leafach, Service Graph PBR dla zapór oraz ścisła automatyzacja VMware VMM; wybierz NDFC NX-OS EVPN, jeśli liczą się otwarte standardy, znajomość CLI i niski vendor lock-in. Szczegóły Senior: Przedstaw wyważone zestawienie TCO i możliwości: **ACI** wygrywa przy potrzebie ujednoliconych kontraktów (`EPG`/`ESG`), automatycznego wpinania `FW-ALPHA-HA` i orkiestracji przez `NDO-CLUSTER-01`. **NX-OS EVPN + NDFC** wygrywa, gdy zespół świetnie zna BGP/EVPN, oczekuje wielodostawowej zgodności DCI (`RFC 7432/8365`) i ścieżki wyjścia bez autorskiego `sclass`. Dopytanie: Czy NDO może zarządzać obiema fabrykami? Tak, Nexus Dashboard Orchestrator obsługuje zarówno ACI, jak i EVPN pod NDFC.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie odpowiedników funkcjonalnych i punktów demarkacji między ACI, NX-OS EVPN i SD-Access',
        objectives: [
          'Zestawić polecenia ACI `overlay-1` IS-IS/COOP/iVXLAN z konstrukcjami NX-OS EVPN i kampusowego SD-Access.',
          'Zweryfikować czystą demarkację eBGP `L3OUT-WAN-BGP` (`AS 65100 <-> 65500`) między kampusem EuroForge a `DC-ALPHA`.'
        ],
        steps: [
          'Uruchom `show isis dteps vrf overlay-1` oraz `show endpoint` na `ALPHA-LEAF-101`, mapując je na odpowiedniki `show nve peers` i `show l2route evpn`.',
          'Potwierdź na `ALPHA-BL-105`, że `L3OUT-WAN-BGP` przyjmuje `172.16.0.0/12` czystym IPv4 eBGP bez wycieku nagłówków VXLAN.',
          'Udokumentuj, który kontroler (`Catalyst Center`, `APIC`, `NDFC`) odpowiada za poszczególne warstwy sprzętu EuroForge.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-arch-migration-readiness-foundation
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-arch-migration-readiness-foundation',
    {
      title: 'Перенесення досвіду кампусних Catalyst 9200/9300/9500 і VLAN до вибору архітектури ACI',
      designBrief:
        'Переведіть досвідчених інженерів Catalyst 9200/9300/9500 IOS-XE на архітектуру Cisco ACI та підготовку Day-0 у EuroForge, безпечно зіставляючи знайомі VLAN/SVI/VRF/ACL із шаблонами міграції в ACI.',
      overview:
        'Досвідчені інженери Catalyst `9200/9300/9500` уже розуміють 80% мережевої фізики за ACI — VLAN, SVI, VRF, LACP port-channel і BGP — однак стикаються з труднощами через **іншу термінологію, межі політик та порядок міграції**. Коли EuroForge переносить застарілі стійки Catalyst/Nexus у `DC-ALPHA` (`Pod 1`), архітектори обирають двоетапний перехід: **Network-Centric Mode** (`1 VLAN = 1 BD = 1 EPG`, тимчасово `unenforced` VRF або `Preferred Group` для безпечного паритету) та **Application-Centric Mode** (`AP-ERP-3TIER` із білосписочними контрактами й `enforced` `VRF-PROD`). Розуміння цього переходу запобігає небезпечним помилкам під час нічного переключення.',
      keyConcepts: [
        {
          term: 'Таблиця перекладу: Catalyst IOS-XE -> Cisco ACI',
          detail: 'Кожна конструкція Catalyst має точний аналог в ACI: `VRF` -> `fvCtx` (`VRF-PROD`), `interface Vlan101` (SVI) -> `fvBD` (`BD-WEB-101` Anycast GW `10.101.1.1/24`), членство порту в `VLAN 101` -> `fvAEPg` (`EPG-WEB`) + `fvRsPathAtt` (`vlan-101`), `Port-Channel` -> `IPG-VPC-SRV-LACP` (`vPC`), а `IP ACL` -> контракт `vzBrCP` + `vzFilter`.'
        },
        {
          term: 'Міграційний місток Network-Centric (Фаза 1 — паритет)',
          detail: 'Пряме перенесення 40 старих Catalyst VLAN одразу в жорсткі контракти `enforced` у ніч міграції зазвичай зупиняє сервіси через незадокументовані порти бекапу чи моніторингу. **Network-Centric режим** відображає кожен старий VLAN 1:1 у `BD` + `EPG` з `arp-flood = on` і `Preferred Group` / `unenforced` VRF, безпечно переносячи Anycast Gateway в ACI.'
        },
        {
          term: 'Загартування Application-Centric (Фаза 2 — мікросегментація)',
          detail: 'Щойно навантаження стабілізуються в `DC-ALPHA`, а телеметрія потоків підтвердить точні залежності (`TCP/8443` Web->App, `TCP/5432` App->DB), інженери переводять `VRF-PROD` в `enforced`, привʼязують `CON-WEB-TO-APP` і `CON-APP-TO-DB`, вимикають зайвий `arp-flood` і впроваджують динамічні групи `VMM-DOM-VMWARE`.'
        },
        {
          term: 'Запобіжники L2-моста під час міграції (MCP та Spanning-Tree)',
          detail: 'Під час поетапної міграції L2 (коли транк від старого Catalyst `9500` зʼєднаний із `ALPHA-LEAF-101` на час перенесення стійок) leaf-комутатори ACI не запускають STP! Потрібно ввімкнути **MCP (MisCabling Protocol)** в `IPG-VPC-SRV-LACP` і суворо контролювати єдиного власника шлюзу (ніколи не тримайте одночасно HSRP на Catalyst і Anycast Gateway на BD ACI!).'
        }
      ],
      architectureDetails: [
        {
          title: 'Поетапна міграція з ядра Catalyst 9500 до EuroForge DC-ALPHA ACI',
          detail:
            'Безпечний двоетапний план переключення Catalyst-to-ACI:\n```\nPHASE 1: L2 Extension Bridge (Catalyst 9500 holds Default Gateway HSRP)\n[Cat 9500 Core (SVI 10.101.1.1 HSRP)] ===L2 Trunk (vlan 101)===> [ALPHA-LEAF-101 (EPG-WEB)]\n  * ACI BD-WEB-101: L2-only (unicast routing=OFF), arp-flood=ON, MCP=ON!\n  * Migrate hosts rack-by-rack without changing IPs or dropping traffic.\n\nPHASE 2: Gateway Cutover & Application-Centric Hardening\n  1. Shut Cat 9500 SVI 101; enable BD-WEB-101 unicast routing=ON (10.101.1.1/24 Anycast GW)\n  2. Shift North-South routing from Cat 9500 to ALPHA-BL-105/106 (L3OUT-WAN-BGP)\n  3. Enable VRF-PROD Enforced + CON-WEB-TO-APP / CON-APP-TO-DB; decommission L2 trunk\n```'
        },
        {
          title: 'Чому подвійні шлюзи (HSRP + ACI Anycast GW) ламають міграцію',
          detail: 'Класична помилка міграції — увімкнути `10.101.1.1/24` із `Unicast Routing = ON` на `BD-WEB-101`, поки старий Catalyst `9500` досі тримає активний SVI `10.101.1.1/24` через L2-транк! Обидва пристрої відповідають на ARP різними MAC-адресами (`HSRP vMAC` проти `ACI Anycast MAC`), спричиняючи плаваючу втрату трафіку. Тримайте `Unicast Routing = OFF` до моменту вимкнення SVI на Catalyst.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: інвентаризуйте всі VLAN, SVI, HSRP MAC, статичні маршрути та LACP port-channel на Catalyst `9200/9300/9500`; увімкніть **MCP (`mcpInstPol`)** глобально на APIC та в IPG перед підключенням міграційного L2-транка. Операційний ризик: подвійне підключення старого Catalyst до двох ACI leaf без узгодженого vPC утворює зовнішню L2-петлю, оскільки leaf ACI не блокують порти через STP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перемикайте шлюзи по одному VLAN/BD (`BD-WEB-101` першим) у затвердженому вікні обслуговування з підготовленим `configSnapshot` на `APIC-ALPHA-01` і скриптом відкату на Catalyst `9500`. Якщо після переключення маршрутизація відмовить, переведіть `BD-WEB-101` `unicastRoute` назад у `no` (`L2-only`), увімкніть `no shutdown` на `interface Vlan101` Catalyst `9500` і очистіть ARP за 60 секунд.'
        }
      ],
      cliTitles: [
        'Перевірка глобального захисту MCP та підготовки L2-only Bridge Domain під час міграції (Simulated evidence)',
        'Перевірка володіння шлюзом та збіжності ARP після переключення SVI з Catalyst на ACI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `mcpInstPol` підтверджує `adminSt: enabled` (`per-vlan` MCP в APIC `6.0(x)`); у Фазі 1 `BD-WEB-101` має `unicastRoute: no`, а після переключення у Фазі 2 `unicastRoute: yes` піднімає `10.101.1.1/24` на `Node 111..114` без жодного вимкнення порту через петлю MCP.',
      comparisonTable: {
        title: 'Відображення конструкцій Catalyst IOS-XE та режими Network-Centric vs Application-Centric',
        headers: ['Концепція Catalyst 9200/9300/9500', 'Режим ACI Network-Centric (Фаза 1)', 'Режим ACI Application-Centric (Фаза 2)'],
        rows: [
          ['`vrf definition PROD`', '`fvCtx` (`VRF-PROD`, `unenforced` або `Preferred Group`)', '`fvCtx` (`VRF-PROD`, `enforced` білий список)'],
          ['`vlan 101` + `interface Vlan101`', '1:1 `BD-101` (`arp-flood=on`) + `EPG-101`', '`BD-WEB-101` (`arp-flood=off`, `proxy`) + `EPG-WEB`'],
          ['ACL `ip access-group`', 'Мінімальні/відкриті (`vzAny` або `Preferred Group`)', 'Явні контракти `vzBrCP` (`CON-WEB-TO-APP`)'],
          ['`channel-group mode active`', '`IPG-VPC-SRV-LACP` (`vPC` з увімкненим `MCP`)', '`IPG-VPC-SRV-LACP` + динамічний vPC `VMM-DOM-VMWARE`'],
          ['Найкращий сценарій', 'Низькоризиковий lift-and-shift із Catalyst/Nexus', 'Greenfield або жорстка мікросегментація сервісів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости, перенесені на ALPHA-LEAF-101 (EPG-WEB), втрачають 50% пакетів до свого шлюзу за замовчуванням 10.101.1.1 через міграційний транк Catalyst 9500',
          causes: [
            'Одночасно активні SVI `interface Vlan101` HSRP на Catalyst `9500` та `BD-WEB-101` (`unicastRoute = yes`) в ACI для `10.101.1.1`.',
            'Хости періодично переписують ARP-кеш між HSRP vMAC Catalyst і Anycast Gateway MAC ACI.'
          ],
          resolution: [
            'Негайно вимкніть `Unicast Routing` (`unicastRoute = no`) на `BD-WEB-101`, якщо Catalyst `9500` ще тримає L3-шлюз, АБО виконайте `shutdown` на `Vlan101` Catalyst `9500`, якщо маршрутизацію вже передано в ACI.',
            'Очистіть ARP (`clear ip arp` / GARP) на хостах і перевірте в `show endpoint ip 10.101.1.1`, що є лише один власник.'
          ]
        },
        {
          symptom: 'Порт міграційного транка від старого Catalyst 9300 до ALPHA-LEAF-101 раптово переходить у err-disabled (виявлено петлю MCP)',
          causes: [
            'Запетлений патч-корд або подвійний лінк без vPC на Catalyst `9300` повернув кадр ACI MCP назад на інший порт leaf.',
            'Оскільки leaf ACI не блокують зовнішні петлі через STP, протокол **MCP** оперативно вимкнув інтерфейс/VLAN для захисту `DC-ALPHA`.'
          ],
          resolution: [
            'Перевірте `show mcp internal info global` та `moquery -c faultInst -f \'fault.Inst.code=="F2536"\'` для точного визначення порту й VLAN.',
            'Виправте LACP/STP на Catalyst `9300` так, щоб дуальне підключення йшло у коректний ACI vPC (`IPG-VPC-SRV-LACP`), і повторно активуйте порт в APIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як перекласти звичні конструкції Catalyst 9500 (VLAN, SVI, VRF, Port-Channel, ACL) на еквіваленти Cisco ACI?',
          a: 'B1-B2: Catalyst VRF відповідає Tenant VRF (`fvCtx`), SVI — Bridge Domain (`fvBD`), членство в VLAN — EPG (`fvAEPg`), Port-Channel — Access IPG/vPC, а ACL — контракту (`vzBrCP`). Деталі Senior: На відміну від Catalyst, де `interface Vlan101` живе на парі ядра, `BD-WEB-101` розгортає `10.101.1.1/24` як розподілений Anycast Gateway на кожному залученому leaf. А `vlan-101` на `Node 113` `Eth1/5` є локальною інкапсуляцією порту, привʼязаною до `EPG-WEB` через Access Policies. Уточнення: Яка концепція Catalyst *не має* активного аналога всередині ядра ACI? Spanning Tree Protocol (`STP`) — його замінюють маршрутизований Clos ECMP та `MCP` на межі.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому більшість brownfield-міграцій із Catalyst на ACI починають у режимі Network-Centric перед переходом на контракти Application-Centric?',
          a: 'B1-B2: Network-centric режим зберігає просту відповідність 1-до-1 між VLAN, Bridge Domain і EPG із відкритою маршрутизацією, щоб переносити сервери без зупинки неврахованих портів. Деталі Senior: Старі середовища Catalyst рідко мають ідеальну матрицю всіх агентів моніторингу, бекапу чи RPC. Спроба одразу ввімкнути жорсткі контракти `VRF-PROD` `enforced` у ніч фізичної перекомутації змішує ризики L1/L2 з ризиками безпеки. Фаза 1 (`1 VLAN = 1 BD = 1 EPG`, `Preferred Group` чи `unenforced`, `arp-flood=on`) стабілізує фабрику, а Фаза 2 безпечно вводить `enforced` контракти. Уточнення: Що треба перевірити перед Фазою 2? Статистику влучень/відкидань і телеметрію потоків щонайменше за повний бізнес-цикл.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому під час поетапної L2-міграції Catalyst 9500 -> ACI параметр `Unicast Routing` на BD-WEB-101 має бути OFF до вимкнення SVI на Catalyst і як ACI захищається від петель на цьому транку?',
          a: 'B1-B2: Вимкнений `Unicast Routing` уникає конфлікту двох шлюзів `10.101.1.1` в одній підмережі, а ACI MCP (MisCabling Protocol) захищає від зовнішніх петель, бо ACI не запускає STP. Деталі Senior: Одночасні відповіді ARP від HSRP Catalyst `9500` і Anycast GW `BD-WEB-101` змушують трафік стрибати й ламають L3Out-маршрутизацію. Оскільки leaf ACI прозоро пропускають BPDU STP замість блокування портів, глобальний **MCP** (`mcpInstPol`) розсилає службові кадри й миттєво гасить порт або VLAN при закільцьовуванні. Уточнення: Що ще перевірити на Catalyst? BPDU Guard на серверних портах і чистий LACP vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Досвідчений інженер Catalyst запитує, чому б не загнати всі 200 старих VLAN у єдиний Bridge Domain та один величезний EPG, щоб «спростити ACI». Захистіть, чому ця архітектура хибна.',
          a: 'B1-B2: Злиття 200 підмереж чи всіх серверів в один величезний BD/EPG створює гігантський широкомовний домен відмови й повністю нівелює безпеку та Anycast-маршрутизацію ACI. Деталі Senior: Обʼєднання VLAN в один `fvBD` змішує ARP-домени й ламає незалежний анонс публічних підмереж у L3Out. Поміщення всіх серверів в один EPG вимикає контракти `zoning-rule` (оскільки трафік усередині одного EPG дозволений за замовчуванням), перетворюючи фабрику ACI на звичайний L2-комутатор. Правильно зберігати окремі `fvBD` на підмережу (`BD-WEB-101..BD-ERP-104`) та EPG за ролями безпеки (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Уточнення: Коли в одному BD допустимо кілька підмереж? Лише коли додаткові підмережі навмисно ділять один L2-домен і спільну межу безпеки.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит готовності поетапної міграції з Catalyst на ACI для TEN-PRODUCTION',
        objectives: [
          'Перевести інвентар VLAN/SVI/VRF/ACL Catalyst `9500` у двоетапний план ACI `Network-Centric` -> `Application-Centric`.',
          'Перевірити захист від петель `MCP` і прапорці безпечного переходу `L2-only` -> `Anycast Gateway`.'
        ],
        steps: [
          'Зіставте Catalyst `Vlan101..104` та `VRF PROD` із `BD-WEB-101..BD-ERP-104`, `EPG-WEB..EPG-ERP-MFG` і `VRF-PROD`.',
          'Виконайте `moquery -c mcpInstPol` для підтвердження глобальної активації MCP із виявленням петель per-VLAN.',
          'Пройдіть чеклист відкату між Фазою 1 (`unicastRoute: no`) та Фазою 2 (`unicastRoute: yes` + `VRF-PROD enforced`).'
        ]
      }
    },
    {
      title: 'Przekładanie doświadczenia z kampusowych Catalyst 9200/9300/9500 i VLAN na wybór architektury ACI',
      designBrief:
        'Przeprowadź doświadczonych inżynierów Catalyst 9200/9300/9500 IOS-XE do architektury Cisco ACI i gotowości Day-0 w EuroForge, bezpiecznie mapując znajome konstrukcje VLAN/SVI/VRF/ACL na wzorce migracji do ACI.',
      overview:
        'Doświadczeni inżynierowie Catalyst `9200/9300/9500` rozumieją już 80% fizyki sieci stojącej za ACI — sieci VLAN, SVI, VRF, port-channel LACP i BGP — lecz napotykają trudności przez **odmienne nazewnictwo, granice polityk oraz kolejność migracji**. Kiedy EuroForge przenosi starsze szafy Catalyst/Nexus do `DC-ALPHA` (`Pod 1`), architekci stosują dwuetapowe wdrożenie: **Network-Centric Mode** (`1 VLAN = 1 BD = 1 EPG`, przejściowo `unenforced` VRF lub `Preferred Group` dla bezpiecznej parytetowości) oraz **Application-Centric Mode** (`AP-ERP-3TIER` z kontraktami białej listy i trybem `enforced` `VRF-PROD`). Opanowanie tego przełożenia zapobiega kosztownym błędom w nocy przełączenia.',
      keyConcepts: [
        {
          term: 'Mapa translacji: Catalyst IOS-XE -> Cisco ACI',
          detail: 'Każda konstrukcja Catalyst ma czysty odpowiednik w ACI: `VRF` -> `fvCtx` (`VRF-PROD`), `interface Vlan101` (SVI) -> `fvBD` (`BD-WEB-101` Anycast GW `10.101.1.1/24`), przypisanie portu do `VLAN 101` -> `fvAEPg` (`EPG-WEB`) + `fvRsPathAtt` (`vlan-101`), `Port-Channel` -> `IPG-VPC-SRV-LACP` (`vPC`), a `IP ACL` -> kontrakt `vzBrCP` + `vzFilter`.'
        },
        {
          term: 'Pomost migracyjny Network-Centric (Faza 1 — parytet)',
          detail: 'Przeniesienie 40 starszych VLAN-ów Catalyst bezpośrednio do ścisłych kontraktów `enforced` w noc przełączenia często zatrzymuje ruch przez nieudokumentowane porty backupu lub monitoringu. **Tryb Network-Centric** mapuje każdy VLAN 1:1 na `BD` + `EPG` z `arp-flood = on` i `Preferred Group` / `unenforced` VRF, bezpiecznie przejmując bramę Anycast.'
        },
        {
          term: 'Utwardzenie Application-Centric (Faza 2 — mikrosegmentacja)',
          detail: 'Po ustabilizowaniu obciążeń w `DC-ALPHA` i potwierdzeniu zależności z telemetrii przepływów (`TCP/8443` Web->App, `TCP/5432` App->DB) inżynierowie przełączają `VRF-PROD` na `enforced`, wiążą `CON-WEB-TO-APP` i `CON-APP-TO-DB`, wyłączają zbędny `arp-flood` i przechodzą na dynamiczne port-groupy `VMM-DOM-VMWARE`.'
        },
        {
          term: 'Zabezpieczenia mostu L2 podczas migracji (MCP i Spanning-Tree)',
          detail: 'Podczas etapowej migracji L2 (gdy trunk ze starego Catalyst `9500` jest spięty z `ALPHA-LEAF-101` na czas przenoszenia szaf) leafy ACI nie uruchamiają STP! Konieczne jest włączenie **MCP (MisCabling Protocol)** w `IPG-VPC-SRV-LACP` i ścisła kontrola jednego właściciela bramy (nigdy nie utrzymuj równocześnie HSRP na Catalyst i bramy Anycast w ACI!).'
        }
      ],
      architectureDetails: [
        {
          title: 'Etapowa migracja z rdzenia Catalyst 9500 do EuroForge DC-ALPHA ACI',
          detail:
            'Bezpieczny dwufazowy plan przełączenia Catalyst-to-ACI:\n```\nPHASE 1: L2 Extension Bridge (Catalyst 9500 holds Default Gateway HSRP)\n[Cat 9500 Core (SVI 10.101.1.1 HSRP)] ===L2 Trunk (vlan 101)===> [ALPHA-LEAF-101 (EPG-WEB)]\n  * ACI BD-WEB-101: L2-only (unicast routing=OFF), arp-flood=ON, MCP=ON!\n  * Migrate hosts rack-by-rack without changing IPs or dropping traffic.\n\nPHASE 2: Gateway Cutover & Application-Centric Hardening\n  1. Shut Cat 9500 SVI 101; enable BD-WEB-101 unicast routing=ON (10.101.1.1/24 Anycast GW)\n  2. Shift North-South routing from Cat 9500 to ALPHA-BL-105/106 (L3OUT-WAN-BGP)\n  3. Enable VRF-PROD Enforced + CON-WEB-TO-APP / CON-APP-TO-DB; decommission L2 trunk\n```'
        },
        {
          title: 'Dlaczego podwójne bramy domyślne (HSRP + ACI Anycast GW) psują migrację',
          detail: 'Klasycznym błędem migracyjnym jest włączenie `10.101.1.1/24` z `Unicast Routing = ON` na `BD-WEB-101`, gdy stary Catalyst `9500` wciąż utrzymuje aktywny SVI `10.101.1.1/24` przez trunk L2! Oba urządzenia odpowiadają na ARP różnymi adresami MAC (`HSRP vMAC` vs `ACI Anycast MAC`), powodując przerywaną utratę pakietów. Zawsze zostawiaj `Unicast Routing = OFF` do chwili wyłączenia SVI na Catalyst.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zinwentaryzuj wszystkie VLAN-y, SVI, HSRP MAC, trasy statyczne i port-channele LACP na Catalyst `9200/9300/9500`; włącz **MCP (`mcpInstPol`)** globalnie na APIC i na IPG przed podpięciem trunka migracyjnego. Ryzyko operacyjne: podwójne podłączenie starego przełącznika Catalyst do dwóch leafów ACI bez poprawnego vPC tworzy zewnętrzną pętlę L2, gdyż leafy ACI nie blokują portów za pomocą STP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przełączaj bramy po jednym VLAN/BD (`BD-WEB-101` jako pierwszy) w oknie serwisowym z przygotowanym `configSnapshot` na `APIC-ALPHA-01` i skryptem wycofania na Catalyst `9500`. Jeśli po przełączeniu trasowanie zawiedzie, przełącz `BD-WEB-101` `unicastRoute` z powrotem na `no` (`L2-only`), wykonaj `no shutdown` na `interface Vlan101` Catalyst `9500` i wyczyść tablice ARP w poniżej 60 sekund.'
        }
      ],
      cliTitles: [
        'Weryfikacja globalnej ochrony MCP i przygotowania Bridge Domain L2-only podczas migracji (Simulated evidence)',
        'Sprawdzenie własności bramy oraz zbieżności ARP po przełączeniu SVI z Catalyst do ACI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `mcpInstPol` potwierdza `adminSt: enabled` (`per-vlan` MCP w APIC `6.0(x)`); w Fazie 1 `BD-WEB-101` ma `unicastRoute: no`, a po przełączeniu do Fazy 2 `unicastRoute: yes` aktywuje `10.101.1.1/24` na `Node 111..114` bez żadnego zablokowania portu przez pętlę MCP.',
      comparisonTable: {
        title: 'Mapowanie konstrukcji Catalyst IOS-XE oraz tryby Network-Centric vs Application-Centric',
        headers: ['Koncepcja Catalyst 9200/9300/9500', 'Tryb ACI Network-Centric (Faza 1)', 'Tryb ACI Application-Centric (Faza 2)'],
        rows: [
          ['`vrf definition PROD`', '`fvCtx` (`VRF-PROD`, `unenforced` lub `Preferred Group`)', '`fvCtx` (`VRF-PROD`, `enforced` biała lista)'],
          ['`vlan 101` + `interface Vlan101`', '1:1 `BD-101` (`arp-flood=on`) + `EPG-101`', '`BD-WEB-101` (`arp-flood=off`, `proxy`) + `EPG-WEB`'],
          ['Listy ACL `ip access-group`', 'Minimalne/otwarte (`vzAny` lub `Preferred Group`)', 'Jawne kontrakty `vzBrCP` (`CON-WEB-TO-APP`)'],
          ['`channel-group mode active`', '`IPG-VPC-SRV-LACP` (`vPC` z włączonym `MCP`)', '`IPG-VPC-SRV-LACP` + dynamiczny vPC `VMM-DOM-VMWARE`'],
          ['Najlepsze zastosowanie', 'Bezpieczny lift-and-shift z Catalyst/Nexus', 'Greenfield lub utwardzona mikrosegmentacja usług']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty przeniesione na ALPHA-LEAF-101 (EPG-WEB) tracą 50% pakietów do bramy domyślnej 10.101.1.1 przez trunk migracyjny Catalyst 9500',
          causes: [
            'Zarówno SVI `interface Vlan101` HSRP na Catalyst `9500`, jak i `BD-WEB-101` (`unicastRoute = yes`) w ACI odpowiadają jednocześnie dla `10.101.1.1`.',
            'Hosty na zmianę nadpisują pamięć ARP między HSRP vMAC z Catalyst a Anycast Gateway MAC z ACI.'
          ],
          resolution: [
            'Natychmiast wyłącz `Unicast Routing` (`unicastRoute = no`) na `BD-WEB-101`, jeśli Catalyst `9500` nadal pełni rolę bramy L3, ALBO wykonaj `shutdown` na `Vlan101` na Catalyst `9500`, jeśli ACI przejęło routing.',
            'Wyczyść ARP (`clear ip arp` / GARP) na hostach i sprawdź w `show endpoint ip 10.101.1.1`, że istnieje tylko jeden właściciel.'
          ]
        },
        {
          symptom: 'Port trunka migracyjnego łączący starszy Catalyst 9300 z ALPHA-LEAF-101 nagle przechodzi w stan err-disabled (wykryto pętlę MCP)',
          causes: [
            'Zapętlony przewód lub nieskonfigurowane w vPC podwójne łącze na starszym Catalyst `9300` zawróciło ramkę ACI MCP na inny port leafa.',
            'Ponieważ leafy ACI nie blokują zewnętrznych pętli przez STP, **MCP** natychmiast wyłączył interfejs/VLAN, chroniąc `DC-ALPHA`.'
          ],
          resolution: [
            'Sprawdź `show mcp internal info global` oraz `moquery -c faultInst -f \'fault.Inst.code=="F2536"\'`, aby zidentyfikować dokładny port i VLAN.',
            'Popraw LACP/STP na Catalyst `9300`, tak aby redundantne połączenie wchodziło w prawidłowy ACI vPC (`IPG-VPC-SRV-LACP`), i ponownie włącz port w APIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak przełożyć znajome konstrukcje Catalyst 9500 (VLAN, SVI, VRF, Port-Channel, ACL) na odpowiedniki w Cisco ACI?',
          a: 'B1-B2: Catalyst VRF mapuje się na Tenant VRF (`fvCtx`), SVI na Bridge Domain (`fvBD`), przypisanie portu do VLAN na EPG (`fvAEPg`), Port-Channel na Access IPG/vPC, a ACL na kontrakt (`vzBrCP`). Szczegóły Senior: W przeciwieństwie do Catalyst, gdzie `interface Vlan101` działa na parze rdzeniowej, `BD-WEB-101` uruchamia `10.101.1.1/24` jako rozproszoną bramę Anycast na każdym użytym leafie. Natomiast `vlan-101` na `Node 113` `Eth1/5` jest wyłącznie lokalną enkapsulacją przypiętą do `EPG-WEB` przez łańcuch Access Policies. Dopytanie: Która koncepcja Catalyst *nie ma* aktywnego odpowiednika wewnątrz rdzenia ACI? Spanning Tree Protocol (`STP`) — zastępuje go trasowany ECMP Clos oraz `MCP` na brzegu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego większość migracji brownfield z Catalyst do ACI zaczyna się w trybie Network-Centric przed przejściem na kontrakty Application-Centric?',
          a: 'B1-B2: Tryb Network-Centric utrzymuje proste mapowanie 1-do-1 sieci VLAN na Bridge Domain i EPG przy otwartym routingu, pozwalając przenosić serwery bez zrywania nieudokumentowanych portów. Szczegóły Senior: Starsze środowiska Catalyst rzadko mają w 100% dokładną macierz portów kopii zapasowych, monitoringu czy RPC. Próba jednoczesnego włączenia ścisłych kontraktów `VRF-PROD` `enforced` w noc przepięcia fizycznego miesza ryzyko L1/L2 z ryzykiem bezpieczeństwa. Faza 1 (`1 VLAN = 1 BD = 1 EPG`, `Preferred Group` lub `unenforced`, `arp-flood=on`) stabilizuje fabrykę, po czym Faza 2 bezpiecznie uruchamia `enforced`. Dopytanie: Co trzeba zweryfikować przed Fazą 2? Statystyki trafień/odrzuceń i telemetrię przepływów z co najmniej pełnego cyklu biznesowego.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego podczas etapowej migracji L2 Catalyst 9500 -> ACI parametr `Unicast Routing` na BD-WEB-101 musi pozostać OFF do wyłączenia SVI na Catalyst i jak ACI chroni przed pętlami na tym trunku?',
          a: 'B1-B2: Wyłączony `Unicast Routing` zapobiega konfliktowi dwóch bram `10.101.1.1` w jednej podsieci, a ACI MCP (MisCabling Protocol) chroni przed pętlami zewnętrznymi, bo ACI nie używa STP. Szczegóły Senior: Równoczesne odpowiedzi ARP z HSRP Catalyst `9500` i Anycast GW `BD-WEB-101` powodują wahania ruchu i błędy powrotne na L3Out. Ponieważ leafy ACI przepuszczają BPDU STP przezroczyście zamiast blokować porty, globalny **MCP** (`mcpInstPol`) wysyła ramki kontrolne i natychmiast wyłącza port lub VLAN przy zapętleniu. Dopytanie: Jaką funkcję na Catalyst należy też zweryfikować? BPDU Guard na portach serwerowych i spójny LACP vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Doświadczony inżynier Catalyst pyta, czemu nie wrzucić wszystkich 200 starych VLAN-ów do jednego Bridge Domain i jednego wielkiego EPG, aby „uprościć ACI”. Wyjaśnij, dlaczego ta architektura zawodzi.',
          a: 'B1-B2: Złączenie 200 podsieci lub wszystkich serwerów w jeden wielki BD/EPG tworzy ogromną domenę rozgłoszeniową awarii i przekreśla korzyści z segmentacji oraz routingu Anycast w ACI. Szczegóły Senior: Połączenie VLAN-ów w jeden `fvBD` miesza domeny ARP i uniemożliwia niezależne ogłaszanie publicznych podsieci w L3Out. Umieszczenie wszystkich serwerów w jednym EPG wyłącza egzekwowanie kontraktów `zoning-rule` (ruch wewnątrz EPG jest domyślnie dozwolony), sprowadzając fabrykę ACI do roli zwykłego przełącznika L2. Prawidłowy projekt utrzymuje osobne `fvBD` na podsieć (`BD-WEB-101..BD-ERP-104`) oraz EPG według ról bezpieczeństwa (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Dopytanie: Kiedy wiele podsieci w jednym BD ma sens? Tylko gdy wtórne podsieci celowo dzielą tę samą domenę L2 i granicę bezpieczeństwa.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt gotowości etapowej migracji z Catalyst do ACI dla TEN-PRODUCTION',
        objectives: [
          'Przełożyć inwentarz VLAN/SVI/VRF/ACL Catalyst `9500` na dwufazowy plan ACI `Network-Centric` -> `Application-Centric`.',
          'Zweryfikować ochronę przed pętlami `MCP` oraz flagi bezpiecznego przejścia `L2-only` -> `Anycast Gateway`.'
        ],
        steps: [
          'Zmapuj Catalyst `Vlan101..104` oraz `VRF PROD` na `BD-WEB-101..BD-ERP-104`, `EPG-WEB..EPG-ERP-MFG` i `VRF-PROD`.',
          'Wykonaj `moquery -c mcpInstPol`, potwierdzając globalną aktywację MCP z wykrywaniem pętli per-VLAN.',
          'Prześledź listę kontrolną wycofania między Fazą 1 (`unicastRoute: no`) a Fazą 2 (`unicastRoute: yes` + `VRF-PROD enforced`).'
        ]
      }
    }
  );
})();
