// Batch 5D.3 Cisco ACI Expert Masterclass — Module C: Fabric Access Policies Localization (14 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, APIC MO names, object identifiers, protocol names, IP addresses, and acronyms in English.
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
    ensureVendor('uk', vendorId).categories[id] ??= ukCat;
    ensureVendor('pl', vendorId).categories[id] ??= plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] ??= ukSub;
    ensureVendor('pl', vendorId).subcategories[id] ??= plSub;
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
        'Промислова архітектура фабрики Cisco Application Centric Infrastructure (ACI), модель політик тенантів, Fabric Access Policies, зовнішня маршрутизація L3Out, інтеграція VMM, оркестрація Multi-Pod/Multi-Site NDO та діагностика збоїв на комутаторах Nexus 9000 CloudScale (APIC 5.2(x)/6.0(x)).'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Produkcyjna architektura fabryki Cisco Application Centric Infrastructure (ACI), model polityk dzierżawców, Fabric Access Policies, trasowanie zewnętrzne L3Out, integracja VMM, orkiestracja Multi-Pod/Multi-Site NDO oraz diagnostyka usterek na przełącznikach Nexus 9000 CloudScale (APIC 5.2(x)/6.0(x)).'
    }
  );

  regSub(
    'cisco',
    'aci-fabric-access-policies',
    {
      name: 'C. Політики доступу фабрики (Fabric Access Policies)',
      summary:
        'Повний ланцюжок залежностей APIC Fabric Access Policy, Switch/Interface Profiles, Policy Groups (Access/PC/vPC), AEP, Domains, статичні та динамічні VLAN Pools, 15 промислових сценаріїв підключення ACI Connection Workflows (#01–#15), захист LACP/vPC/STP/MCP/Storm-Control, пастки інфраструктурного VLAN, розбір помилок (F0467/F0469/F1426) та безпечний рефакторинг наживо.'
    },
    {
      name: 'C. Polityki dostępu fabryki (Fabric Access Policies)',
      summary:
        'Pełny łańcuch zależności APIC Fabric Access Policy, Switch/Interface Profiles, Policy Groups (Access/PC/vPC), AEP, Domains, statyczne i dynamiczne pule VLAN Pools, 15 produkcyjnych procedur ACI Connection Workflows (#01–#15), ochrona LACP/vPC/STP/MCP/Storm-Control, pułapki Infrastructure VLAN, dekodowanie błędów (F0467/F0469/F1426) i bezpieczna refaktoryzacja na żywo.'
    }
  );

  // =========================================================================
  // 1. aci5d3-acc-dependency-chain-overview
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-dependency-chain-overview',
    {
      title: 'Повний ланцюжок залежностей ACI Fabric Access Policy (Node -> Interface -> IPG -> AEP -> Domain -> VLAN Pool -> EPG)',
      designBrief:
        'Побудуйте повну ієрархію обʼєктів APIC Fabric Access Policy та її перетин із Tenant EPG у EuroForge Pod 1 (DC-ALPHA), довівши, як фізична політика порту та логічна привʼязка EPG сходяться на комутаторах Nexus 9000 CloudScale.',
      overview:
        'У Cisco ACI фізичний порт leaf-комутатора ніколи не отримує VLAN безпосередньо під `interface Ethernet1/10`, як у класичному NX-OS. Натомість APIC розділяє апаратну конфігурацію портів (**Fabric > Access Policies**) та сегментацію застосунків (**Tenant > Application Profiles > EPGs**), зʼєднуючи їх лише на перетині **Attachable Access Entity Profile (AEP)** і **Domain**. Розуміння цього повного ланцюжка — `Switch Profile (infraNodeP)` -> `Interface Profile (infraAccPortP)` -> `Interface Policy Group (infraAccPortGrp / infraAccBndlGrp)` -> `AEP (infraAttEntityP)` -> `Domain (physDomP / vmmDomP / l3extDomP)` -> `VLAN Pool (fvnsVlanInstP)` на перетині з `EPG (fvAEPg)` -> `Domain Association (fvRsDomAtt)` + `Static Path (fvRsPathAtt)` — є головною операційною навичкою в ACI.',
      keyConcepts: [
        {
          term: 'Дві половини рівняння звʼязності ACI',
          detail: 'Сторона **Fabric Access** декларує, *які leaf-комутатори, порти, параметри L2/LACP та дозволені пули VLAN* доступні на кабелі (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`). Сторона **Tenant** декларує, *який EPG споживає конкретну інкапсуляцію* із цього Domain (`EPG-DB` -> `fvRsDomAtt: PHYS-DOM-PROD` + `fvRsPathAtt: vlan-103`). Жодна половина не програмує апаратуру самостійно.'
        },
        {
          term: 'Platform-Independent (PI) та Platform-Dependent (PD) VLAN',
          detail: 'Коли `vlan-103` (`encap`) привʼязується до `EPG-DB` на `Node 111/112`, APIC Policy Element транслює `encap vlan-103` у локальний **Platform-Independent (PI)** внутрішній VLAN та **Platform-Dependent (PD)** апаратний VLAN (`bdVlan` / `fdVlan`) в ASIC CloudScale — плюс фабричний VXLAN `fabEncap` (`VNI`) для форвардингу між spine та leaf.'
        },
        {
          term: 'Розвʼязання звʼязків у Managed Object Tree (MIT)',
          detail: 'Кожна стрілка в APIC GUI відповідає обʼєкту звʼязку `fvRs*` або `infraRs*` усередині MIT (`uni/infra/...` для Access Policies, `uni/tn-TEN-PRODUCTION/...` для Tenant Policies). Якщо хоча б один рядок `tDn` містить одрук або вказує на видалений обʼєкт, APIC генерує `F0467`/`F0469` і не програмує VLAN у CAM-таблицях.'
        },
        {
          term: 'Перевикористання політик проти меж радіуса ураження',
          detail: 'Оскільки `AEP-PROD-SERVERS`, `PHYS-DOM-PROD` і `VP-PHYS-STATIC` є спільними для `Node 111..114`, зміна у верхній або середній частині ланцюжка миттєво каскадується на всі залежні порти. Розділення `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX` і `AEP-BORDER-WAN` забезпечує чіткі межі відмови.'
        }
      ],
      architectureDetails: [
        {
          title: 'Наскрізна карта залежностей Access Policy в EuroForge Pod 1',
          detail:
            'Повний перетин APIC MIT на `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/10`):\n```\n  [FABRIC ACCESS POLICIES: uni/infra]                 [TENANT POLICY: uni/tn-TEN-PRODUCTION]\n  SWP-LEAF-111-112 (infraNodeP: Nodes 111,112)        AP-ERP-3TIER -> EPG-DB (fvAEPg)\n         | (infraRsAccPortP)                            |                |\n  IFP-LEAF-111-112 (infraAccPortP)                      | (fvRsDomAtt)   | (fvRsPathAtt)\n         | (IFS-SRV-VPC-10: Eth1/10)                    v                |\n  IPG-VPC-SRV-LACP (infraAccBndlGrp, lagT=node)    PHYS-DOM-PROD         |\n         | (infraRsAttEntP)                             ^                |\n  AEP-PROD-SERVERS (infraAttEntityP) -------------------+                |\n         | (infraRsDomP)                                                 |\n  PHYS-DOM-PROD (physDomP) --(infraRsVlanNs)--> VP-PHYS-STATIC (101-120) |\n                                                        |                |\n         +============== АПАРАТНИЙ ПЕРЕТИН =============+================+\n         v  (Node 111/112 Eth1/10 програмує encap vlan-103 -> PI/PD VLAN + VXLAN)\n```'
        },
        {
          title: 'Чому лінк піднімається навіть при розірваному ланцюжку залежностей',
          detail:
            'Щойно `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` розгортається на `Node 111/112 Eth1/10`, leaf застосовує фізичні налаштування швидкості, LLDP та LACP — переводячи L1/L2 port-channel у стан `UP`. Однак до перетину `AEP` -> `Domain` -> `VLAN Pool` з `EPG` `fvRsDomAtt` + `fvRsPathAtt` на `Eth1/10` **не розгорнуто жодної інкапсуляції**, що спричиняє тихий blackholing тегованого трафіку.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перед створенням обʼєктів MIT підтвердьте ID вузлів (`111..116`), інтерфейси (`Eth1/10`), VLAN інкапсуляції (`101-120`) та точний тип домену (`physDomP` проти `vmmDomP` проти `l3extDomP`). Операційний ризик: привʼязка EPG до VLAN Pool, у якому відсутній цільовий VLAN, або пропуск `fvRsDomAtt` залишає порт фізично `up/up` при повному блокуванні продуктивного трафіку та помилках `F0467`/`F0469`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зробіть APIC `configSnapshot` (`pre-access-chain-change`) до змін у `infraNodeP`, `infraAttEntityP` або `fvnsVlanInstP`. Якщо зміна політики доступу скидає програмування VLAN на `Node 111/112`, видаліть проблемний `fvRsPathAtt` або відновіть `configSnapshot` через Admin > Import/Export за 30–60 секунд.'
        }
      ],
      cliTitles: [
        'Трасування повного ланцюжка залежностей Access Policy через APIC moquery (Simulated evidence)',
        'Перевірка апаратної реалізації VLAN і порту на ALPHA-LEAF-101 Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` відстежує неперервний шлях MIT від `SWP-LEAF-111-112` (`Nodes 111,112`) -> `IFP-LEAF-111-112` -> `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` (`vlan-101`..`vlan-120`), а `show vlan extended` на `Node 111` показує `vlan-103` (`TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB`) на `Po1` (`IPG-VPC-SRV-LACP`) з активним `PI/PD` VLAN ID.',
      comparisonTable: {
        title: 'Порівняння ланцюжка ACI Access Policy, Tenant Policy та класичного NX-OS',
        headers: ['Рівень / Функція', 'ACI Fabric Access Policy (`uni/infra`)', 'ACI Tenant Policy (`uni/tn-*`)', 'Еквівалент у Standalone NX-OS'],
        rows: [
          ['Вибір Leaf та порту', '`infraNodeP` + `infraAccPortP` + `infraHPortS`', 'Опосередковано через `fvRsPathAtt` (`paths-111/112`)', '`interface Ethernet1/10` на конкретному комутаторі'],
          ['Поведінка порту (LACP/LLDP/MTU)', '`infraAccPortGrp` / `infraAccBndlGrp` (IPG)', 'Не налаштовується на рівні EPG', '`channel-group`, `lldp`, `mtu` безпосередньо на інтерфейсі'],
          ['Дозволений діапазон VLAN', '`infraAttEntityP` -> `physDomP` -> `fvnsVlanInstP`', '`fvRsDomAtt` повʼязує EPG із `physDomP`', '`switchport trunk allowed vlan 101-120`'],
          ['Призначення VLAN на порт', 'Ніколи не задає EPG VLAN (окрім `infraGeneric`)', '`fvRsPathAtt` привʼязує `encap vlan-103` + `mode`', '`switchport trunk allowed vlan add 103`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Порт Eth1/10 на Node 111/112 у стані link-up та LACP active, але EPG-DB (vlan-103) відсутній у show vlan extended',
          causes: [
            'Звʼязок `infraRsDomP` під `AEP-PROD-SERVERS` або `fvRsDomAtt` під `EPG-DB` не містить `PHYS-DOM-PROD`.',
            '`VP-PHYS-STATIC` не охоплює `vlan-103`, через що Policy Element не може виділити локальний PI/PD VLAN.'
          ],
          resolution: [
            'Виконайте `moquery -c infraRsDomP` для `AEP-PROD-SERVERS` та `moquery -c fvRsDomAtt` для `EPG-DB`, переконавшись, що обидва посилаються на `uni/phys-PHYS-DOM-PROD`.',
            'Перевірте, що `fvnsEncapBlk` у `VP-PHYS-STATIC` охоплює `from="vlan-101" to="vlan-120"` з `allocMode="static"`, і повторно перевірте `show vlan extended` на `Node 111` і `Node 112`.'
          ]
        },
        {
          symptom: 'Статична привʼязка не розгортається на Node 113 Eth1/5 при вказуванні IPG-ACC-SINGLE',
          causes: [
            '`fvRsPathAtt` для access-порту має вказувати на `topology/pod-1/paths-113/pathep-[eth1/5]`, а НЕ на `pathep-[IPG-ACC-SINGLE]` (це працює лише як віртуальний шлях для PC/vPC `infraAccBndlGrp`).'
          ],
          resolution: [
            'Замініть `tDn` у `fvRsPathAtt` на `topology/pod-1/paths-113/pathep-[eth1/5]`.',
            'Переконайтеся, що помилка `F0467` зникла і `vlan-101` зʼявився на `Eth1/5`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування повного ланцюжка MIT Access Policy у EuroForge Pod 1',
        objectives: [
          'Простежити всі сім рівнів MIT від `SWP-LEAF-111-112` до `VP-PHYS-STATIC` і звірити з `EPG-DB` (`vlan-103`).',
          'Спостерігати, як розрив єдиного звʼязку `infraRsDomP` або `fvRsDomAtt` прибирає `vlan-103` з апаратних таблиць без падіння L1-лінку.'
        ],
        steps: [
          'Перевірте `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD` та `VP-PHYS-STATIC` через APIC GUI або `moquery`.',
          'Порівняйте вивід `show vlan extended` на `Node 111` до та після підтвердження `fvRsDomAtt` на `EPG-DB`.',
          'Зафіксуйте точні PI VLAN, PD VLAN та VXLAN `fabEncap`, виділені для `EPG-DB` (`vlan-103`).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому в Cisco ACI порт комутатора може показувати link-up та активний LACP, тоді як на ньому не запрограмовано жодного EPG VLAN?',
          a: 'B1-B2: Підняття фізичного порту потребує лише Switch Profile, Interface Profile та IPG, тоді як програмування VLAN вимагає повного збігу з AEP, Domain, VLAN Pool та привʼязками EPG. Деталі Senior: На `Node 111/112` `Eth1/10` ланцюжок `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` піднімає оптику, LLDP та LACP. Але `vlan-103` транслюється в `PI/PD` VLAN лише при перетині `IPG` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` із `EPG-DB` `fvRsDomAtt` (`PHYS-DOM-PROD`) і `fvRsPathAtt`. Уточнення: Яка команда на leaf доводить успішний перетин? `show vlan extended`, де `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB` привʼязаний до `Po1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому архітектурна різниця між AEP та Domain у моделі APIC MIT?',
          a: 'B1-B2: AEP звʼязує фізичні порти (через IPG) з одним або кількома Domains, тоді як Domain володіє VLAN Pool і зʼєднується з Tenant EPG. Деталі Senior: `infraAttEntityP` (`AEP-PROD-SERVERS`) агрегує IPG з різних профілів інтерфейсів (`IFP-LEAF-111-112`, `IFP-LEAF-113`) і привʼязує їх через `infraRsDomP` до `PHYS-DOM-PROD`. Натомість `physDomP` тримає `infraRsVlanNs` (`VP-PHYS-STATIC`) та приймає `fvRsDomAtt` від EPG (`EPG-WEB`, `EPG-DB`). Таке розділення дозволяє портам ділити AEP без привʼязки EPG до фізичних профілів комутаторів. Уточнення: Що станеться, якщо `EPG-DB` посилається на `PHYS-DOM-PROD`, а `AEP-PROD-SERVERS` — ні? APIC підніме помилку `F0469` / `F0467` і не розгорне `vlan-103` на `Eth1/10`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому fvRsPathAtt вказує на eth1/5 для Access Port IPG, але на назву IPG для vPC IPG?',
          a: 'B1-B2: Access-порт належить одному інтерфейсу одного leaf (`paths-113/pathep-[eth1/5]`), тоді як vPC охоплює два leaf-комутатори як віртуальний шлях за назвою vPC IPG (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`). Деталі Senior: Оскільки `IPG-ACC-SINGLE` (`infraAccPortGrp`) можна перевикористовувати для багатьох одиночних портів, порт ідентифікується вузлом і номером (`paths-113/pathep-[eth1/5]`). Навпаки, vPC IPG (`infraAccBndlGrp`, `lagT=node`) представляє одну унікальну агрегацію на `Node 111` і `Node 112`, тому APIC адресує його імʼям IPG (`pathep-[IPG-VPC-SRV-LACP]`). Уточнення: Що буде, якщо поділити один vPC IPG між двома різними серверами на `Eth1/10` і `Eth1/11`? APIC обʼєднає порти обох серверів в ОДИН port-channel, зламавши LACP і трафік.',
          difficulty: 'Senior'
        },
        {
          q: 'Колега пропонує створити один гігантський AEP-ALL і один VP-ALL (VLAN 1-4094) для всіх портів EuroForge, щоб «менше клікати». Захистіть, чому це порушує принципи проєктування ACI.',
          a: 'B1-B2: Обʼєднання всіх портів і VLAN в одному AEP та пулі знищує ізоляцію радіуса ураження й провокує колізії VLAN та загальнофабричні збої. Деталі Senior: Три конкретні ризики руйнують керованість: (1) будь-яка правка в `AEP-ALL` або `VP-ALL` одночасно зачіпає WAN L3Out на `ALPHA-BL-105/106`, пули VMM ESXi та сервери; (2) потрапляння зарезервованого інфра-VLAN `3967` або перетин статичних і динамічних діапазонів (`1100-1199` проти `101-120`) викликає `F0467`; (3) випадковий `infraGeneric` на `AEP-ALL` проштовхне EPG на зовнішні WAN-аплінки. EuroForge розділяє `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX` та `AEP-BORDER-WAN`. Уточнення: Як безпечно перевикористовувати політики без міждоменного ризику? Перевикористовувати гранулярні політики link/CDP/LLDP/MCP всередині рольових IPG та AEP.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Pełny łańcuch zależności ACI Fabric Access Policy (Node -> Interface -> IPG -> AEP -> Domain -> VLAN Pool -> EPG)',
      designBrief:
        'Odwzoruj pełną hierarchię obiektów APIC Fabric Access Policy oraz jej przecięcie z Tenant EPG w EuroForge Pod 1 (DC-ALPHA), wykazując jak fizyczna polityka portu i logiczne dowiązanie EPG spotykają się na przełącznikach Nexus 9000 CloudScale.',
      overview:
        'W Cisco ACI fizyczny port przełącznika leaf nigdy nie otrzymuje sieci VLAN bezpośrednio pod `interface Ethernet1/10`, jak w klasycznym NX-OS. Zamiast tego APIC rozdziela konfigurację sprzętową portów (**Fabric > Access Policies**) od segmentacji aplikacji (**Tenant > Application Profiles > EPGs**), łącząc je wyłącznie na przecięciu **Attachable Access Entity Profile (AEP)** i **Domain**. Zrozumienie całego łańcucha — `Switch Profile (infraNodeP)` -> `Interface Profile (infraAccPortP)` -> `Interface Policy Group (infraAccPortGrp / infraAccBndlGrp)` -> `AEP (infraAttEntityP)` -> `Domain (physDomP / vmmDomP / l3extDomP)` -> `VLAN Pool (fvnsVlanInstP)` w połączeniu z `EPG (fvAEPg)` -> `Domain Association (fvRsDomAtt)` + `Static Path (fvRsPathAtt)` — stanowi najważniejszą kompetencję operacyjną w ACI.',
      keyConcepts: [
        {
          term: 'Dwie połowy równania łączności ACI',
          detail: 'Strona **Fabric Access** deklaruje, *które przełączniki leaf, porty, ustawienia L2/LACP oraz dozwolone pule VLAN* są osiągalne na kablu (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`). Strona **Tenant** deklaruje, *który EPG konsumuje konkretną enkapsulację* z tej domeny (`EPG-DB` -> `fvRsDomAtt: PHYS-DOM-PROD` + `fvRsPathAtt: vlan-103`). Żadna połowa nie programuje sprzętu samodzielnie.'
        },
        {
          term: 'Platform-Independent (PI) vs Platform-Dependent (PD) VLAN',
          detail: 'Gdy `vlan-103` (`encap`) zostanie dowiązany do `EPG-DB` na `Node 111/112`, APIC Policy Element tłumaczy `encap vlan-103` na lokalny **Platform-Independent (PI)** wewnętrzny VLAN oraz **Platform-Dependent (PD)** sprzętowy VLAN (`bdVlan` / `fdVlan`) w układzie ASIC CloudScale — plus fabryczny VXLAN `fabEncap` (`VNI`) do przesyłania między spine a leaf.'
        },
        {
          term: 'Rozwiązywanie relacji w drzewie MIT (Managed Object Tree)',
          detail: 'Każda strzałka w APIC GUI odpowiada obiektowi relacji `fvRs*` lub `infraRs*` wewnątrz MIT (`uni/infra/...` dla Access Policies, `uni/tn-TEN-PRODUCTION/...` dla Tenant Policies). Jeżeli choć jeden cel `tDn` ma literówkę lub wskazuje na usunięty obiekt, APIC podnosi `F0467`/`F0469` i pomija VLAN w tablicach CAM.'
        },
        {
          term: 'Wielokrotne użycie polityk vs granice promienia rażenia',
          detail: 'Ponieważ `AEP-PROD-SERVERS`, `PHYS-DOM-PROD` i `VP-PHYS-STATIC` są współdzielone między `Node 111..114`, zmiana na górze lub w środku łańcucha kaskadowo wpływa na każdy zależny port. Rozdzielenie `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX` oraz `AEP-BORDER-WAN` wymusza czyste granice awarii.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompletna mapa zależności Access Policy w EuroForge Pod 1',
          detail:
            'Pełne przecięcie APIC MIT na `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/10`):\n```\n  [FABRIC ACCESS POLICIES: uni/infra]                 [TENANT POLICY: uni/tn-TEN-PRODUCTION]\n  SWP-LEAF-111-112 (infraNodeP: Nodes 111,112)        AP-ERP-3TIER -> EPG-DB (fvAEPg)\n         | (infraRsAccPortP)                            |                |\n  IFP-LEAF-111-112 (infraAccPortP)                      | (fvRsDomAtt)   | (fvRsPathAtt)\n         | (IFS-SRV-VPC-10: Eth1/10)                    v                |\n  IPG-VPC-SRV-LACP (infraAccBndlGrp, lagT=node)    PHYS-DOM-PROD         |\n         | (infraRsAttEntP)                             ^                |\n  AEP-PROD-SERVERS (infraAttEntityP) -------------------+                |\n         | (infraRsDomP)                                                 |\n  PHYS-DOM-PROD (physDomP) --(infraRsVlanNs)--> VP-PHYS-STATIC (101-120) |\n                                                        |                |\n         +============== PRZECIĘCIE SPRZĘTOWE ==========+================+\n         v  (Node 111/112 Eth1/10 programuje encap vlan-103 -> PI/PD VLAN + VXLAN)\n```'
        },
        {
          title: 'Dlaczego link wstaje nawet przy przerwanym łańcuchu zależności',
          detail:
            'Gdy tylko `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` zostanie przypisane do `Node 111/112 Eth1/10`, leaf wdraża parametry fizyczne, LLDP oraz LACP — podnosząc stan L1/L2 port-channel do `UP`. Jednak dopóki `AEP` -> `Domain` -> `VLAN Pool` nie przetnie się z `EPG` `fvRsDomAtt` + `fvRsPathAtt`, na `Eth1/10` **nie ma żadnej enkapsulacji**, co powoduje ciche odrzucanie tagowanych ramek serwera.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: przed utworzeniem obiektów MIT potwierdź numery węzłów (`111..116`), porty (`Eth1/10`), sieci VLAN (`101-120`) oraz typ domeny (`physDomP` vs `vmmDomP` vs `l3extDomP`). Ryzyko operacyjne: dowiązanie EPG do puli VLAN bez docelowego VLAN lub brak `fvRsDomAtt` pozostawia port fizycznie `up/up`, przy jednoczesnym cichym blokowaniu ruchu produkcyjnego i błędach `F0467`/`F0469`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: utwórz APIC `configSnapshot` (`pre-access-chain-change`) przed modyfikacją `infraNodeP`, `infraAttEntityP` lub `fvnsVlanInstP`. Jeśli zmiana polityki dostępu usunie programowanie VLAN na `Node 111/112`, usuń błędny `fvRsPathAtt` albo przywróć `configSnapshot` przez Admin > Import/Export w 30–60 sekund.'
        }
      ],
      cliTitles: [
        'Śledzenie pełnego łańcucha zależności Access Policy przez APIC moquery (Simulated evidence)',
        'Weryfikacja sprzętowej realizacji VLAN i portu na ALPHA-LEAF-101 Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza nieprzerwaną ścieżkę MIT od `SWP-LEAF-111-112` (`Nodes 111,112`) -> `IFP-LEAF-111-112` -> `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` (`vlan-101`..`vlan-120`), natomiast `show vlan extended` na `Node 111` wyświetla `vlan-103` (`TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB`) na `Po1` (`IPG-VPC-SRV-LACP`) z aktywnym `PI/PD` VLAN ID.',
      comparisonTable: {
        title: 'Porównanie łańcucha ACI Access Policy, Tenant Policy i klasycznego NX-OS',
        headers: ['Warstwa / Funkcja', 'ACI Fabric Access Policy (`uni/infra`)', 'ACI Tenant Policy (`uni/tn-*`)', 'Odpowiednik Standalone NX-OS'],
        rows: [
          ['Wybór Leaf i portu', '`infraNodeP` + `infraAccPortP` + `infraHPortS`', 'Pośrednio przez `fvRsPathAtt` (`paths-111/112`)', '`interface Ethernet1/10` na konkretnym przełączniku'],
          ['Zachowanie portu (LACP/LLDP/MTU)', '`infraAccPortGrp` / `infraAccBndlGrp` (IPG)', 'Niekonfigurowane per EPG', '`channel-group`, `lldp`, `mtu` bezpośrednio pod interfejsem'],
          ['Dozwolony zakres VLAN', '`infraAttEntityP` -> `physDomP` -> `fvnsVlanInstP`', '`fvRsDomAtt` łączy EPG z `physDomP`', '`switchport trunk allowed vlan 101-120`'],
          ['Przypisanie VLAN do portu', 'Nigdy nie ustawia EPG VLAN (poza `infraGeneric`)', '`fvRsPathAtt` wiąże `encap vlan-103` + `mode`', '`switchport trunk allowed vlan add 103`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port Eth1/10 na Node 111/112 ma status link-up i aktywne LACP, ale EPG-DB (vlan-103) nie pojawia się w show vlan extended',
          causes: [
            'Brak powiązania `infraRsDomP` pod `AEP-PROD-SERVERS` lub `fvRsDomAtt` pod `EPG-DB` wskazującego na `PHYS-DOM-PROD`.',
            '`VP-PHYS-STATIC` nie obejmuje `vlan-103`, co uniemożliwia Policy Element przydzielenie lokalnego PI/PD VLAN.'
          ],
          resolution: [
            'Wykonaj `moquery -c infraRsDomP` na `AEP-PROD-SERVERS` oraz `moquery -c fvRsDomAtt` na `EPG-DB`, potwierdzając referencję do `uni/phys-PHYS-DOM-PROD`.',
            'Zweryfikuj, czy `fvnsEncapBlk` w `VP-PHYS-STATIC` obejmuje `from="vlan-101" to="vlan-120"` z `allocMode="static"`, i ponownie sprawdź `show vlan extended` na `Node 111` i `Node 112`.'
          ]
        },
        {
          symptom: 'Statyczne dowiązanie ścieżki nie wdraża się na Node 113 Eth1/5 przy wskazaniu IPG-ACC-SINGLE',
          causes: [
            '`fvRsPathAtt` dla portu dostępowego musi wskazywać `topology/pod-1/paths-113/pathep-[eth1/5]`, a NIE `pathep-[IPG-ACC-SINGLE]` (to dotyczy wyłącznie ścieżki wirtualnej dla PC/vPC `infraAccBndlGrp`).'
          ],
          resolution: [
            'Podmień `tDn` w `fvRsPathAtt` na `topology/pod-1/paths-113/pathep-[eth1/5]`.',
            'Potwierdź ustąpienie błędu `F0467` oraz pojawienie się `vlan-101` na `Eth1/5`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie pełnego łańcucha MIT Access Policy w EuroForge Pod 1',
        objectives: [
          'Prześledzić wszystkie siedem warstw MIT od `SWP-LEAF-111-112` aż do `VP-PHYS-STATIC` i zestawić je z `EPG-DB` (`vlan-103`).',
          'Zaobserwować, jak przerwanie jednego dowiązania `infraRsDomP` lub `fvRsDomAtt` usuwa `vlan-103` z tablic sprzętowych bez zrywania warstwy L1.'
        ],
        steps: [
          'Sprawdź `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD` i `VP-PHYS-STATIC` w APIC GUI lub przez `moquery`.',
          'Porównaj wynik `show vlan extended` na `Node 111` przed i po potwierdzeniu `fvRsDomAtt` na `EPG-DB`.',
          'Zapisz dokładne wartości PI VLAN, PD VLAN oraz VXLAN `fabEncap` przydzielone dla `EPG-DB` (`vlan-103`).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego w Cisco ACI port przełącznika może mieć stan link-up i aktywne LACP, a mimo to nie mieć zaprogramowanego żadnego EPG VLAN?',
          a: 'B1-B2: Podniesienie portu fizycznego wymaga tylko Switch Profile, Interface Profile i IPG, natomiast zaprogramowanie sieci VLAN wymaga zgodności całego łańcucha z AEP, Domain, VLAN Pool i dowiązaniami EPG. Szczegóły Senior: Na `Node 111/112` `Eth1/10` obiekty `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` podnoszą optykę, LLDP i LACP. Jednak `vlan-103` jest tłumaczony na `PI/PD` VLAN dopiero po przecięciu `IPG` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` z `EPG-DB` `fvRsDomAtt` (`PHYS-DOM-PROD`) oraz `fvRsPathAtt`. Dopytanie: Które polecenie na leaf potwierdza udane przecięcie? `show vlan extended`, pokazujące `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB` na `Po1`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest architektoniczna różnica między AEP a Domain w modelu APIC MIT?',
          a: 'B1-B2: AEP łączy fizyczne porty przełączników (przez IPG) z jedną lub wieloma domenami, natomiast Domain posiada pulę VLAN Pool i łączy się z Tenant EPG. Szczegóły Senior: `infraAttEntityP` (`AEP-PROD-SERVERS`) grupuje IPG z różnych profili interfejsów (`IFP-LEAF-111-112`, `IFP-LEAF-113`) i wskazuje przez `infraRsDomP` na `PHYS-DOM-PROD`. Z kolei `physDomP` utrzymuje `infraRsVlanNs` (`VP-PHYS-STATIC`) oraz przyjmuje `fvRsDomAtt` z EPG (`EPG-WEB`, `EPG-DB`). Rozdzielenie AEP od Domain pozwala współdzielić AEP między portami bez wiązania EPG z profilami sprzętowymi. Dopytanie: Co się stanie, gdy `EPG-DB` odwołuje się do `PHYS-DOM-PROD`, a `AEP-PROD-SERVERS` nie? APIC zgłosi błąd `F0469` / `F0467` i nie wdroży `vlan-103` na `Eth1/10`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego fvRsPathAtt wskazuje na eth1/5 dla Access Port IPG, ale na nazwę IPG dla vPC IPG?',
          a: 'B1-B2: Porty dostępowe należą do pojedynczego interfejsu jednego leafa (`paths-113/pathep-[eth1/5]`), podczas gdy wiązka vPC rozciąga się na dwa przełączniki jako wirtualna ścieżka nazwana od vPC IPG (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`). Szczegóły Senior: Ponieważ `IPG-ACC-SINGLE` (`infraAccPortGrp`) może być współdzielone przez wiele pojedynczych portów, port jest jednoznacznie identyfikowany przez węzeł i numer (`paths-113/pathep-[eth1/5]`). Natomiast vPC IPG (`infraAccBndlGrp`, `lagT=node`) reprezentuje jedną unikalną wiązkę na `Node 111` i `Node 112`, więc APIC adresuje ją nazwą IPG (`pathep-[IPG-VPC-SRV-LACP]`). Dopytanie: Co się stanie, jeśli użyjesz jednego vPC IPG dla dwóch różnych serwerów na `Eth1/10` i `Eth1/11`? APIC połączy porty obu serwerów w TEN SAM port-channel, psując LACP i ruch.',
          difficulty: 'Senior'
        },
        {
          q: 'Współpracownik proponuje utworzenie jednego gigantycznego AEP-ALL i jednej puli VP-ALL (VLAN 1-4094) dla wszystkich portów EuroForge, aby „zaoszczędzić kliknięcia”. Obroń, dlaczego łamie to dobre praktyki ACI.',
          a: 'B1-B2: Umieszczenie wszystkich portów i VLAN w jednym AEP i jednej puli niszczy izolację promienia rażenia oraz prowokuje kolizje VLAN i awarie całej fabryki. Szczegóły Senior: Trzy realne zagrożenia: (1) każda edycja `AEP-ALL` lub `VP-ALL` jednocześnie dotyka portów WAN L3Out na `ALPHA-BL-105/106`, pul VMM ESXi oraz serwerów bare-metal; (2) włączenie zarezerwowanego VLAN `3967` lub nakładanie się zakresów statycznych i dynamicznych (`1100-1199` vs `101-120`) wywołuje błędy `F0467`; (3) przypadkowe użycie `infraGeneric` na `AEP-ALL` wypchnie EPG na łącza brzegowe WAN. EuroForge wymusza rozdział `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX` i `AEP-BORDER-WAN`. Dopytanie: Jak bezpiecznie współdzielić polityki bez ryzyka między domenami? Współdzielić drobnoziarniste polityki link/CDP/LLDP/MCP wewnątrz dedykowanych IPG i AEP.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 2. aci5d3-acc-switch-interface-profiles
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-switch-interface-profiles',
    {
      title: 'Switch Profiles, Interface Profiles, селектори Switch/Port та ризики перетину селекторів',
      designBrief:
        'Структуруйте Switch Profiles (infraNodeP) та Interface Profiles (infraAccPortP) для leaf-комутаторів Pod 1 (Node 111–116), усуваючи конфлікти перетинних селекторів і недетерміновані перевизначення політик портів.',
      overview:
        'Switch Profiles (`infraNodeP`) та Interface Profiles (`infraAccPortP`) визначають, *які саме фізичні комутатори leaf і порти* отримують конкретну Interface Policy Group (`IPG`). Хоча APIC дозволяє довільні комбінації Switch Selectors (`infraLeafS`), Interface Selectors (`infraHPortS`) і Port Blocks (`infraPortBlk`), недбале моделювання створює **перетинні селектори** — коли два різні Interface Profiles на одному leaf одночасно обирають `Eth1/10` із різними IPG, спричиняючи приховані перевизначення, помилки валідації або розсинхронізацію vPC між `Node 111` і `Node 112`.',
      keyConcepts: [
        {
          term: 'Канонічний шаблон профілів 1:1 для Leaf і vPC-пар',
          detail: 'EuroForge стандартизує один Switch Profile на окремий leaf (`SWP-LEAF-113` -> `IFP-LEAF-113` для одиночних портів) та один Switch Profile на vPC-пару (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112` для vPC-портів), а також окремі профілі Border Leaf (`SWP-BL-115-116` -> `IFP-BL-WAN`). Ніколи не змішуйте одиночні й парні профілі без суворої гігієни блоків портів.'
        },
        {
          term: 'Загроза перетинних селекторів комутаторів і портів',
          detail: 'Якщо `SWP-LEAF-111-112` підключає `IFP-LEAF-111-112` (`Eth1/10-12` -> `IPG-VPC-SRV-LACP`), А застарілий `SWP-LEAF-111` підключає `IFP-LEAF-111` (`Eth1/10` -> `IPG-ACC-SINGLE`), то `Node 111 Eth1/10` збігається з двома селекторами. APIC піднімає помилку перетину конфігурації (`F0467` / `invalid-port-cfg`) або застосовує суперечливі політики, ламаючи симетрію `Node 111/112`.'
        },
        {
          term: 'Sub-Port Blocks (infraSubPortBlk) та breakout-інтерфейси',
          detail: 'На портах `100G`/`40G` QSFP28, розбитих на `4x25G` або `4x10G` (`Eth1/49/1..4`), `infraHPortS` використовує `infraSubPortBlk` (`fromCard=1, fromPort=49, fromSubPort=1, toSubPort=4`). Змішування звичайного `infraPortBlk` і `infraSubPortBlk` на одному батьківському порту без breakout-політики зриває підняття лінку.'
        },
        {
          term: 'Застаріння профілів FEX та апаратні застереження (DOC_RELEASE_DEPENDENT)',
          detail: 'Раніші релізи APIC підтримували Nexus 2000 FEX через `infraFexP` / `infraFexBndlGrp`; однак `DOC_RELEASE_DEPENDENT` у APIC `6.0(x)` та новіших CloudScale FX3/GX leaf-комутаторах прибирають підтримку багатьох старих 1G/10G FEX — тому стандартом EuroForge є пряме підключення до leaf (`Node 111..114`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Чітке розділення одиночних і vPC-парних Switch Profiles',
          detail:
            'Розмітка профілів EuroForge Pod 1 (`Nodes 111..116`):\n```\n  SWP-LEAF-111-112 (Nodes 111,112) ---> IFP-LEAF-111-112 (vPC порти: Eth1/10, 1/20-21)\n  SWP-LEAF-111     (лише Node 111) ---> IFP-LEAF-111     (одиночні порти: Eth1/1-9)\n  SWP-LEAF-112     (лише Node 112) ---> IFP-LEAF-112     (одиночні порти: Eth1/1-9)\n  SWP-LEAF-113     (лише Node 113) ---> IFP-LEAF-113     (IFS-APP-ACC-05: Eth1/5)\n  SWP-BL-115-116   (Nodes 115,116) ---> IFP-BL-WAN       (IFS-BL-WAN-47-48: Eth1/47-48)\n  *Правило: номери портів у IFP-LEAF-111-112 та IFP-LEAF-111 мають бути суворо неперетинними.*\n```'
        },
        {
          title: 'Чому шаблони Eth1/1-48 руйнують інкрементальну інженерію',
          detail:
            'Призначення суцільного блоку `Eth1/1-48` на типовий `IPG-ACC-SINGLE` у `IFP-LEAF-113` змушує інженерів постійно дробити блок щоразу, коли `Eth1/5` або `Eth1/10` стає портом vPC чи L3Out. Ще гірше: вільні порти з активним AEP створюють ризик безпеки та конфлікти перетину. Виділяйте явні блоки під хост/роль (`Eth1/5`, `Eth1/10`), залишаючи невикористані порти неконфігурованими (`admin down`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте наявні `infraPortBlk` у ВСІХ `infraAccPortP`, повʼязаних із цільовими leaf-вузлами, перед додаванням нового селектора портів. Операційний ризик: перетин `Eth1/10` між двома Interface Profiles на `Node 111` (`IFP-LEAF-111` та `IFP-LEAF-111-112`) миттєво породжує конфлікт політик і може покласти активний учасник vPC `Eth1/10` на `Node 111`, поки `Node 112` лишається активним.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: збережіть вивід `moquery -c infraHPortS` та APIC `configSnapshot` перед дробленням або рефакторингом `IFP-LEAF-111-112`. Якщо перетин блоків спричинив `F0467` або впав `Eth1/10`, видаліть лише щойно доданий `infraPortBlk` / `infraHPortS` або відкотіть знімок.'
        }
      ],
      cliTitles: [
        'Створення vPC-парних і одиночних Switch/Interface Profiles через APIC REST JSON (Simulated evidence)',
        'Аудит перетинних селекторів портів і привʼязок вузлів через moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `SWP-LEAF-111-112` обирає вузли `111..112` та посилається виключно на `IFP-LEAF-111-112` (`Eth1/10`, `Eth1/20-21`), тоді як `SWP-LEAF-113` обирає вузол `113` (`Eth1/5`) без перетинних діапазонів `infraPortBlk` і без помилок `configuration-failed`.',
      comparisonTable: {
        title: 'Порівняння шаблонів моделювання Switch & Interface Profiles',
        headers: ['Шаблон', 'Топологічний масштаб', 'Ризик перетину', 'Рекомендація EuroForge'],
        rows: [
          ['1:1 Single-Leaf (`SWP-LEAF-113` -> `IFP-LEAF-113`)', 'Одиночні сервери та порти L3', 'Низький при явному виділенні портів', 'Стандарт для не-vPC портів на Nodes 111–114'],
          ['vPC-Pair (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112`)', 'Симетричні dual-homed vPC-порти', 'Середній при змішуванні номерів з одиночними профілями', 'Стандарт для vPC-портів; номери неперетинні'],
          ['Глобальний суцільний (`SWP-ALL-LEAVES` -> `Eth1/1-48`)', 'Усі порти всіх leaf в одному шаблоні', 'Дуже високий: конфліктує з vPC, ESXi та L3Out', 'Заборонено у продакшені EuroForge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після додавання IFS-SRV-VPC-10 (Eth1/10) у IFP-LEAF-111-112 порт Eth1/10 на Node 111 лишається одиночним access-портом, тоді як Node 112 вступає у vPC',
          causes: [
            'Застарілий `SWP-LEAF-111` -> `IFP-LEAF-111` досі містить `infraPortBlk` із діапазоном `1/1-1/24` на `IPG-ACC-SINGLE`.',
            'Перетинні селектори портів на `Node 111` викликають конфлікт розгортання політики APIC.'
          ],
          resolution: [
            'Перевірте `moquery -c infraPortBlk` для всіх профілів на `Node 111` і знайдіть широкий блок `1/1-1/24`.',
            'Розділіть старий блок у `IFP-LEAF-111` на `1/1-1/9` і `1/11-1/24`, щоб `Eth1/10` належав лише `IFP-LEAF-111-112`, та перевірте `show vpc`.'
          ]
        },
        {
          symptom: 'Новий Interface Selector на Node 115 для Eth1/49/1 (25G breakout) не піднімає лінк',
          causes: [
            'Замість `infraSubPortBlk` (`fromPort=49, fromSubPort=1`) використано звичайний `infraPortBlk` (`fromPort=49`) без breakout-політики `4x25G` (`infraBrkoutPortGrp`).'
          ],
          resolution: [
            'Застосуйте спочатку `infraBrkoutPortGrp` (`map=25g-4x`) на порт `49`, а потім привʼяжіть `IFS-BREAKOUT-49-1` через `infraSubPortBlk` (`1/49/1`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення та усунення перетинних селекторів портів у Pod 1',
        objectives: [
          'Побудувати неперетинні ієрархії профілів `SWP-LEAF-111-112` і `SWP-LEAF-113`.',
          'Продіагностувати навмисний конфлікт перетину `Eth1/10` між одиночним та vPC-профілем за допомогою `moquery`.'
        ],
        steps: [
          'Виконайте запит усіх `infraNodeBlk` та `infraPortBlk`, що стосуються `Node 111` і `Node 112`.',
          'Визначте місце колізії широкого блоку `1/1-1/20` з `IFS-SRV-VPC-10` (`Eth1/10`).',
          'Перерозбийте широкий блок на неперетинні сегменти й переконайтеся, що `faultInst` очищено.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому EuroForge забороняє використовувати єдиний блок портів Eth1/1-48 усередині Interface Profile?',
          a: 'B1-B2: Призначення всіх 48 портів одним блоком спричиняє колізії, щойно будь-якому порту знадобиться інший IPG — наприклад, vPC або L3Out. Деталі Senior: В ACI порти виконують різні ролі — `Node 111` використовує `Eth1/10` у `IPG-VPC-SRV-LACP`, `Eth1/20-21` у `IPG-VPC-ESX-LACP` та одиночні порти в `IPG-ACC-SINGLE`. Шаблон `1/1-48` змушує постійно дробити блоки й породжує помилки перетину селекторів (`configuration-failed`). Уточнення: Яка гранулярність найчистіша? Один `infraHPortS` на сервер, пару хостів або роль із явними одиночними портами.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається в APIC, коли два Switch Profiles підключають різні Interface Profiles, які обидва обирають Eth1/10 на Node 111?',
          a: 'B1-B2: APIC виявляє конфлікт перетинних селекторів і не може детерміновано розгорнути політики, часто ламаючи одну сторону vPC. Деталі Senior: Оскільки `Node 111 Eth1/10` не може одночасно належати `IPG-ACC-SINGLE` (`infraAccPortGrp`) і `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`), APIC фіксує помилку `F0467` / `configuration-failed`, залишаючи `Eth1/10` без конфігурації або в старому стані, поки `Node 112` оновлюється. Уточнення: Як знайти всі профілі, що торкаються `Node 111`? Перевірити `infraNodeBlk` для `111`, перейти через `infraRsAccPortP` до кожного `infraAccPortP` і оглянути `infraPortBlk`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли два комутатори мають ділити один Switch Profile (SWP-LEAF-111-112), а коли мати окремі (SWP-LEAF-111 і SWP-LEAF-112)?',
          a: 'B1-B2: Використовуйте обʼєднаний Switch Profile (`SWP-LEAF-111-112`) для симетричних vPC-збірок та окремі профілі на кожен leaf для одиночних портів. Деталі Senior: vPC вимагає однакових номерів портів (`Eth1/10` на `111` і `112`) на тому самому `infraAccBndlGrp` (`lagT=node`); звʼязка `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` гарантує цю симетрію. Якщо ж `Node 111 Eth1/5` іде до Server-A, а `Node 112 Eth1/5` — до Server-B, окремі `SWP-LEAF-111` і `SWP-LEAF-112` не дають випадково звʼязати їхні політики. Уточнення: Чи працює асиметричний vPC (`111:1/10` + `112:1/11`)? Так, через окремі селектори у `IFP-LEAF-111` та `IFP-LEAF-112` на той самий `IPG-VPC-*`, але симетричне каблювання краще.',
          difficulty: 'Senior'
        },
        {
          q: 'Молодший інженер розміщує асиметричний vPC (Node 111 Eth1/10 і Node 112 Eth1/12) усередині спільного IFP-LEAF-111-112. Поясніть, що зламається і як змоделювати це правильно.',
          a: 'B1-B2: Додавання `Eth1/10` та `Eth1/12` у спільний парний профіль обʼєднає чотири фізичні порти в один пучок замість двох, захопивши сторонні сервери. Деталі Senior: Оскільки `SWP-LEAF-111-112` застосовує `IFP-LEAF-111-112` до ОБОХ комутаторів (`111` і `112`), селектор для `1/10` та `1/12` призначить `IPG-VPC-SRV-LACP` на `111:1/10`, `111:1/12`, `112:1/10` і `112:1/12` — ламаючи сусідні порти або LACP. Якщо перехресне каблювання неминуче, тримайте `SWP-LEAF-111-112` суворо для симетричних портів, а `111:1/10` помістіть у `IFP-LEAF-111` і `112:1/12` у `IFP-LEAF-112` із посиланням на один `IPG-VPC-SRV-LACP`. Уточнення: Чому симетрична нумерація портів усе одно краща? Чіткість при заміні оптики, діагностиці та аудиті каблювання.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Switch Profiles, Interface Profiles, selektory Switch/Port oraz ryzyka nakładania się selektorów',
      designBrief:
        'Zaprojektuj Switch Profiles (infraNodeP) i Interface Profiles (infraAccPortP) dla przełączników leaf w Pod 1 (Node 111–116), eliminując konflikty nakładających się selektorów i niedeterministyczne nadpisywanie polityk portów.',
      overview:
        'Switch Profiles (`infraNodeP`) oraz Interface Profiles (`infraAccPortP`) określają, *które dokładnie fizyczne przełączniki leaf i porty* otrzymują daną Interface Policy Group (`IPG`). Choć APIC dopuszcza dowolne kombinacje Switch Selectors (`infraLeafS`), Interface Selectors (`infraHPortS`) i Port Blocks (`infraPortBlk`), nieostrożne modelowanie tworzy **nakładające się selektory** — sytuację, w której dwa różne Interface Profiles na tym samym leafie wybierają `Eth1/10` z różnymi IPG, powodując ciche nadpisania, błędy walidacji albo rozjazd vPC między `Node 111` i `Node 112`.',
      keyConcepts: [
        {
          term: 'Kanoniczny wzorzec profili 1:1 dla Leaf i par vPC',
          detail: 'EuroForge standaryzuje jeden Switch Profile na pojedynczy leaf (`SWP-LEAF-113` -> `IFP-LEAF-113` dla portów pojedynczych) oraz jeden Switch Profile na parę domeny vPC (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112` dla portów vPC), plus dedykowane profile Border Leaf (`SWP-BL-115-116` -> `IFP-BL-WAN`). Nigdy nie mieszaj profili pojedynczych i parowych bez ścisłej higieny bloków portów.'
        },
        {
          term: 'Zagrożenie nakładających się selektorów przełączników i portów',
          detail: 'Jeśli `SWP-LEAF-111-112` podpina `IFP-LEAF-111-112` (`Eth1/10-12` -> `IPG-VPC-SRV-LACP`), A starszy `SWP-LEAF-111` podpina `IFP-LEAF-111` (`Eth1/10` -> `IPG-ACC-SINGLE`), `Node 111 Eth1/10` pasuje do dwóch selektorów jednocześnie. APIC zgłasza błąd nakładania konfiguracji (`F0467` / `invalid-port-cfg`) lub wdraża sprzeczne polityki, niszcząc symetrię `Node 111/112`.'
        },
        {
          term: 'Sub-Port Blocks (infraSubPortBlk) oraz interfejsy breakout',
          detail: 'Na portach `100G`/`40G` QSFP28 rozbitych na `4x25G` lub `4x10G` (`Eth1/49/1..4`), `infraHPortS` korzysta z `infraSubPortBlk` (`fromCard=1, fromPort=49, fromSubPort=1, toSubPort=4`). Mieszanie zwykłego `infraPortBlk` i `infraSubPortBlk` na tym samym porcie nadrzędnym bez polityki breakout uniemożliwia podniesienie linku.'
        },
        {
          term: 'Wycofywanie profili FEX i zastrzeżenia sprzętowe (DOC_RELEASE_DEPENDENT)',
          detail: 'Wcześniejsze wydania APIC wspierały Nexus 2000 FEX poprzez `infraFexP` / `infraFexBndlGrp`; jednak `DOC_RELEASE_DEPENDENT` APIC `6.0(x)` i nowsze przełączniki CloudScale FX3/GX wycofują wsparcie części starszych modeli 1G/10G FEX — dlatego standardem EuroForge jest bezpośrednie podłączenie do leafów (`Node 111..114`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Czysta separacja profili pojedynczego Leaf i pary vPC',
          detail:
            'Układ profili EuroForge Pod 1 (`Nodes 111..116`):\n```\n  SWP-LEAF-111-112 (Nodes 111,112) ---> IFP-LEAF-111-112 (porty vPC: Eth1/10, 1/20-21)\n  SWP-LEAF-111     (tylko Node 111) ---> IFP-LEAF-111     (porty pojedyncze: Eth1/1-9)\n  SWP-LEAF-112     (tylko Node 112) ---> IFP-LEAF-112     (porty pojedyncze: Eth1/1-9)\n  SWP-LEAF-113     (tylko Node 113) ---> IFP-LEAF-113     (IFS-APP-ACC-05: Eth1/5)\n  SWP-BL-115-116   (Nodes 115,116) ---> IFP-BL-WAN       (IFS-BL-WAN-47-48: Eth1/47-48)\n  *Zasada: numery portów w IFP-LEAF-111-112 i IFP-LEAF-111 muszą być ściśle rozłączne.*\n```'
        },
        {
          title: 'Dlaczego zakresy ogólne Eth1/1-48 psują przyrostową inżynierię',
          detail:
            'Przypisanie zbiorczego bloku `Eth1/1-48` do domyślnego `IPG-ACC-SINGLE` w `IFP-LEAF-113` zmusza do rozcinania bloków za każdym razem, gdy `Eth1/5` lub `Eth1/10` staje się portem vPC albo L3Out. Co gorsza, wolne porty podpięte do aktywnego AEP tworzą ekspozycję bezpieczeństwa i konflikty nakładania. Przydzielaj jawne bloki na host/rolę (`Eth1/5`, `Eth1/10`), zostawiając nieużywane porty nieskonfigurowane (`admin down`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: przejrzyj istniejące wpisy `infraPortBlk` we WSZYSTKICH `infraAccPortP` przypisanych do docelowych leafów przed dodaniem nowego selektora portów. Ryzyko operacyjne: nałożenie `Eth1/10` między dwoma Interface Profiles na `Node 111` (`IFP-LEAF-111` i `IFP-LEAF-111-112`) natychmiast wywołuje konflikt polityk i może zrzucić aktywnego członka vPC `Eth1/10` na `Node 111`, gdy `Node 112` pozostaje podniesiony.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz wynik `moquery -c infraHPortS` oraz APIC `configSnapshot` przed podziałem lub refaktoryzacją `IFP-LEAF-111-112`. Jeśli nakładający się blok wywoła `F0467` lub zerwie `Eth1/10`, usuń wyłącznie nowo dodany `infraPortBlk` / `infraHPortS` albo przywróć migawkę.'
        }
      ],
      cliTitles: [
        'Definiowanie profili Switch/Interface dla par vPC i pojedynczych Leaf przez APIC REST JSON (Simulated evidence)',
        'Audyt nakładających się selektorów portów i powiązań węzłów przez moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `SWP-LEAF-111-112` wybiera węzły `111..112` i wskazuje ściśle na `IFP-LEAF-111-112` (`Eth1/10`, `Eth1/20-21`), natomiast `SWP-LEAF-113` wybiera węzeł `113` (`Eth1/5`), przy zerowym nakładaniu się zakresów `infraPortBlk` i zerowej liczbie błędów `configuration-failed`.',
      comparisonTable: {
        title: 'Porównanie wzorców modelowania Switch & Interface Profile',
        headers: ['Wzorzec', 'Zakres topologii', 'Ryzyko nakładania', 'Rekomendacja EuroForge'],
        rows: [
          ['1:1 Single-Leaf (`SWP-LEAF-113` -> `IFP-LEAF-113`)', 'Pojedyncze serwery i porty L3', 'Niskie przy jawnym przydziale portów', 'Standard dla portów non-vPC na Nodes 111–114'],
          ['vPC-Pair (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112`)', 'Symetryczne porty dual-homed vPC', 'Średnie przy mieszaniu numerów z profilami pojedynczymi', 'Standard dla portów vPC; rozłączna numeracja'],
          ['Globalny zbiorczy (`SWP-ALL-LEAVES` -> `Eth1/1-48`)', 'Wszystkie porty wszystkich leafów w jednym szablonie', 'Bardzo wysokie: kolizje z vPC, ESXi i L3Out', 'Zabronione w produkcji EuroForge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po dodaniu IFS-SRV-VPC-10 (Eth1/10) do IFP-LEAF-111-112 port Eth1/10 na Node 111 pozostaje samodzielnym portem access, podczas gdy Node 112 wchodzi do vPC',
          causes: [
            'Starszy `SWP-LEAF-111` -> `IFP-LEAF-111` nadal zawiera `infraPortBlk` obejmujący `1/1-1/24` z kierowaniem na `IPG-ACC-SINGLE`.',
            'Nakładające się selektory portów na `Node 111` wywołują konflikt wdrażania polityki APIC.'
          ],
          resolution: [
            'Przeszukaj `moquery -c infraPortBlk` dla wszystkich profili przypiętych do `Node 111` i zlokalizuj szeroki blok `1/1-1/24`.',
            'Podziel stary blok w `IFP-LEAF-111` na `1/1-1/9` oraz `1/11-1/24`, aby `Eth1/10` należał wyłącznie do `IFP-LEAF-111-112`, i potwierdź stan w `show vpc`.'
          ]
        },
        {
          symptom: 'Nowy Interface Selector na Node 115 dla Eth1/49/1 (25G breakout) nie podnosi łącza',
          causes: [
            'Zamiast `infraSubPortBlk` (`fromPort=49, fromSubPort=1`) użyto zwykłego `infraPortBlk` (`fromPort=49`) bez polityki breakout `4x25G` (`infraBrkoutPortGrp`).'
          ],
          resolution: [
            'Zastosuj najpierw `infraBrkoutPortGrp` (`map=25g-4x`) na porcie `49`, a następnie przypnij `IFS-BREAKOUT-49-1` poprzez `infraSubPortBlk` (`1/49/1`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie i usuwanie nakładających się selektorów portów w Pod 1',
        objectives: [
          'Zbudować rozłączne hierarchie profili `SWP-LEAF-111-112` oraz `SWP-LEAF-113`.',
          'Zdiagnozować celowy konflikt nakładania `Eth1/10` między profilem pojedynczym a profilem vPC za pomocą `moquery`.'
        ],
        steps: [
          'Odpytaj wszystkie `infraNodeBlk` i `infraPortBlk` celujące w `Node 111` oraz `Node 112`.',
          'Wskaż miejsce kolizji szerokiego bloku `1/1-1/20` z `IFS-SRV-VPC-10` (`Eth1/10`).',
          'Przekształć szeroki blok w rozłączne segmenty i potwierdź wyczyszczenie `faultInst`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego EuroForge zabrania stosowania pojedynczego bloku portów Eth1/1-48 wewnątrz Interface Profile przełącznika leaf?',
          a: 'B1-B2: Przydzielenie wszystkich 48 portów jednym blokiem powoduje kolizje, gdy tylko którykolwiek port wymaga innego IPG, np. dla vPC lub L3Out. Szczegóły Senior: W ACI porty nie pełnią jednej roli — `Node 111` obsługuje `Eth1/10` w `IPG-VPC-SRV-LACP`, `Eth1/20-21` w `IPG-VPC-ESX-LACP` i pojedyncze porty w `IPG-ACC-SINGLE`. Zakres `1/1-48` wymusza ciągłe dzielenie bloków i generuje błędy nakładających się selektorów (`configuration-failed`). Dopytanie: Jaka granulacja jest najczystsza? Jeden `infraHPortS` na serwer, parę hostów lub rolę z jawnymi portami.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się w APIC, gdy dwa Switch Profiles podpinają różne Interface Profiles, które oba wybierają Eth1/10 na Node 111?',
          a: 'B1-B2: APIC wykrywa konflikt nakładających się selektorów i nie może deterministycznie wdrożyć polityk, często psując jedną stronę vPC. Szczegóły Senior: Ponieważ `Node 111 Eth1/10` nie może należeć jednocześnie do `IPG-ACC-SINGLE` (`infraAccPortGrp`) i `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`), APIC zgłasza błąd `F0467` / `configuration-failed`, zostawiając `Eth1/10` bez konfiguracji lub w poprzednim stanie, podczas gdy `Node 112` idzie dalej. Dopytanie: Jak znaleźć wszystkie profile dotykające `Node 111`? Sprawdzić `infraNodeBlk` dla `111`, przejść przez `infraRsAccPortP` do każdego `infraAccPortP` i zbadać `infraPortBlk`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy dwa przełączniki powinny dzielić jeden Switch Profile (SWP-LEAF-111-112), a kiedy posiadać osobne (SWP-LEAF-111 i SWP-LEAF-112)?',
          a: 'B1-B2: Użyj wspólnego Switch Profile (`SWP-LEAF-111-112`) dla symetrycznych wiązek vPC oraz osobnych profili per leaf dla samodzielnych portów pojedynczych. Szczegóły Senior: Wiązka vPC wymaga identycznych numerów portów (`Eth1/10` na `111` i `112`) na tym samym `infraAccBndlGrp` (`lagT=node`); relacja `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` wymusza tę symetrię konstrukcyjnie. Natomiast gdy `Node 111 Eth1/5` obsługuje Server-A, a `Node 112 Eth1/5` Server-B niezależnie, osobne `SWP-LEAF-111` i `SWP-LEAF-112` zapobiegają przypadkowemu sprzężeniu. Dopytanie: Czy asymetryczne vPC (`111:1/10` + `112:1/11`) zadziała? Tak, przez osobne selektory w `IFP-LEAF-111` i `IFP-LEAF-112` wskazujące ten sam `IPG-VPC-*`, lecz symetryczne okablowanie jest znacznie lepsze.',
          difficulty: 'Senior'
        },
        {
          q: 'Młodszy inżynier umieszcza asymetryczne vPC (Node 111 Eth1/10 i Node 112 Eth1/12) wewnątrz współdzielonego IFP-LEAF-111-112. Wyjaśnij, co się zepsuje i jak zamodelować to poprawnie.',
          a: 'B1-B2: Umieszczenie `Eth1/10` i `Eth1/12` we wspólnym profilu pary połączy cztery fizyczne porty w jedną wiązkę zamiast dwóch, mieszając niepowiązane porty serwerów. Szczegóły Senior: Ponieważ `SWP-LEAF-111-112` stosuje `IFP-LEAF-111-112` na OBU przełącznikach (`111` i `112`), dodanie `1/10` i `1/12` przypisuje `IPG-VPC-SRV-LACP` do `111:1/10`, `111:1/12`, `112:1/10` oraz `112:1/12` — przejmując obce porty lub psując LACP. Gdy asymetryczne okablowanie jest nieuniknione, zostaw `SWP-LEAF-111-112` ściśle dla portów symetrycznych, a `111:1/10` umieść w `IFP-LEAF-111` i `112:1/12` w `IFP-LEAF-112`, oba kierując na `IPG-VPC-SRV-LACP`. Dopytanie: Dlaczego symetryczna numeracja portów jest nadal lepsza? Przejrzystość przy wymianie optyki, diagnostyce i audycie okablowania.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 3. aci5d3-acc-interface-policy-groups
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-interface-policy-groups',
    {
      title: 'Access Port, Direct Port-Channel та vPC Interface Policy Groups (Link-Level, CDP, LLDP, LACP, STP BPDU, MCP)',
      designBrief:
        'Спроєктуйте та розмежуйте ACI Access Port (infraAccPortGrp), Direct Port-Channel (lagT=link) та vPC (lagT=node) Interface Policy Groups із детермінованими підполітиками link-level, CDP, LLDP, LACP, STP та MCP.',
      overview:
        '**Interface Policy Group (IPG)** — це аналог шаблону `interface` NX-OS в APIC, який обʼєднує протокольні параметри L1/L2 — **Link-Level (швидкість/Auto-Neg/FEC)**, **CDP**, **LLDP**, **LACP**, **STP Interface (BPDU Guard/Filter)**, **MCP**, **Storm Control** і **L2 Interface (область дії VLAN)** — разом із посиланням на **AEP (`infraRsAttEntP`)**. Неправильний вибір класу IPG (`Access Port` проти `Direct Port-Channel` проти `vPC`) або спільне використання одного PC/vPC IPG кількома серверами миттєво породжує петлі LACP і масові дропи.',
      keyConcepts: [
        {
          term: 'Три окремі типи IPG в APIC',
          detail: '(1) **Leaf Access Port IPG (`infraAccPortGrp`)**: одиночні неагреговані лінки (`IPG-ACC-SINGLE` на `Node 113 Eth1/5`), які безпечно перевикористовувати для багатьох незалежних серверів. (2) **Direct Port-Channel IPG (`infraAccBndlGrp`, `lagT=link`)**: LAG на *одному* leaf (`Node 111 Eth1/15-16`). (3) **vPC IPG (`infraAccBndlGrp`, `lagT=node`)**: міжкомутаторний LAG між парою leaf (`Node 111` + `Node 112`, напр., `IPG-VPC-SRV-LACP`).'
        },
        {
          term: 'Золоте правило ексклюзивності Bundle IPG (1 хост = 1 PC/vPC IPG)',
          detail: 'Тоді як `IPG-ACC-SINGLE` безпечно обслуговує десятки одиночних серверів, **Port-Channel або vPC IPG НІКОЛИ не можна ділити між двома різними серверами чи комутаторами**. Кожен порт із `IPG-VPC-SRV-LACP` потрапляє в *ту саму* збірку `Po1` на `Node 111/112`. Використання одного vPC IPG для Server-A (`Eth1/10`) та Server-B (`Eth1/11`) зливає обидва сервери в один LACP port-channel!'
        },
        {
          term: 'Link-Level Policy (fabricHIfPol) та узгодження FEC',
          detail: 'Керує швидкістю (`1G`, `10G`, `25G`, `100G`), автоузгодженням (`on`/`off`) та Forward Error Correction (`inherit`, `cons-rs-fec`, `ieee-rs-fec`, `disable-fec`). На портах `25GBASE-SR/LR` `N9K-C93180YC-FX3` розбіжність FEC (`RS-FEC` проти `FC-FEC` проти `No-FEC`) залишає оптику засвіченою без підняття L1.'
        },
        {
          term: 'Протокольні підполітики (CDP, LLDP, LACP, STP, MCP)',
          detail: 'Базові стандарти EuroForge: `LLDP` увімкнено Tx/Rx для топології/VMM (`IPG-VPC-ESX-LACP` вимагає CDP або LLDP для DVS); `CDP` увімкнено до Cisco/VMware; `LACP Active` (`lacpLagPol`) на динамічних LAG; `BPDU Guard` (`stpIfPol`) на серверних портах; `MCP` увімкнено на всіх не-L3Out L2-портах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця вибору класу IPG та підключення підполітик',
          detail:
            'Архітектура IPG у EuroForge (`uni/infra/funcprof`):\n```\n  [infraAccPortGrp: IPG-ACC-SINGLE] (перевикористовується для одиночних хостів)\n     |-- Link: 25G-AUTO-FEC | CDP: ON | LLDP: ON | STP: BPDU-GUARD | MCP: ON | AEP-PROD-SERVERS\n\n  [infraAccBndlGrp (lagT=link): IPG-PC-STORAGE-01] (1:1 на single-leaf LAG)\n     |-- Link: 25G-AUTO-FEC | LACP: ACTIVE | LLDP: ON | MCP: ON | AEP-PROD-SERVERS\n\n  [infraAccBndlGrp (lagT=node): IPG-VPC-SRV-LACP] (1:1 на vPC хост/комутатор)\n     |-- Link: 25G-AUTO-FEC | LACP: ACTIVE | LLDP: ON | MCP: ON | AEP-PROD-SERVERS\n```'
        },
        {
          title: 'L2 Interface Policy (l2IfPol): глобальна проти port-local області VLAN',
          detail:
            'За замовчуванням (`vlanScope=global`) `vlan-103` відображається в один BD/EPG на весь leaf. Увімкнення `vlanScope=portlocal` дозволяє однаковому `vlan-103` на різних портах того самого leaf мапитися в різні EPG (напр., мульти-тенантний colocation) ціною вищого споживання внутрішніх VLAN (`апаратний ліміт: DOC_RELEASE_DEPENDENT`). EuroForge залишає `vlanScope=global` у `DC-ALPHA`, якщо проєкт граничної трансляції не вимагає іншого.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте параметри швидкості/FEC мережевих карт (`25G RS-FEC` проти `No-FEC`), підтримку LACP (`802.3ad` проти `active-backup`) і зарезервуйте унікальне імʼя vPC IPG для кожного dual-homed хоста. Операційний ризик: використання `IPG-VPC-SRV-LACP` на двох окремих хостах зливає чужі NIC в один логічний vPC, викликаючи відхилення LACP PDU, флуктуації MAC і дропи трафіку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: ніколи не редагуйте живий спільний IPG (`IPG-ACC-SINGLE` або `IPG-L3OUT-WAN`) без попереднього клонування. Створіть `IPG-VPC-SRV-LACP-NEW` або відкотіться через APIC `configSnapshot`. Якщо зміна FEC або режиму LACP поклала порт, поверніть `infraRsHIfPol` або `infraRsLacpPol` на попередню іменовану політику (`POL-LINK-25G-AUTO`, `POL-LACP-ACTIVE`).'
        }
      ],
      cliTitles: [
        'Перевірка Access, Direct PC та vPC IPG і привʼязок підполітик через moquery (Simulated evidence)',
        'Перевірка реалізованого Port-Channel, FEC, LLDP та LACP на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує, що `IPG-ACC-SINGLE` (`infraAccPortGrp`) звʼязано з `POL-STP-BPDU-GUARD`, `POL-LLDP-ON`, `POL-MCP-ON` та `AEP-PROD-SERVERS`, тоді як `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT="node"`) використовує `POL-LACP-ACTIVE`, а `show port-channel summary` на `Node 111` показує `Po1(SU)` з `Eth1/10(P)`.',
      comparisonTable: {
        title: 'Порівняння типів Interface Policy Group (IPG) в ACI',
        headers: ['Атрибут', 'Access Port IPG (`infraAccPortGrp`)', 'Direct Port-Channel IPG (`lagT=link`)', 'vPC IPG (`lagT=node`)'],
        rows: [
          ['Топологія Leaf', 'Один порт на одному leaf (`Node 113 Eth1/5`)', '2+ порти на ОДНОМУ leaf (`Node 111 Eth1/15-16`)', 'Порти на ДВОХ парних leaf (`Node 111 + 112 Eth1/10`)'],
          ['Перевикористання між хостами', 'Безпечно для багатьох одиночних портів', 'МАЄ бути 1:1 унікальним на кожен LAG', 'МАЄ бути 1:1 унікальним на кожен vPC'],
          ['Цільовий шлях `fvRsPathAtt`', '`paths-113/pathep-[eth1/5]`', '`paths-111/pathep-[IPG-PC-NAME]`', '`protpaths-111-112/pathep-[IPG-VPC-NAME]`'],
          ['Типовий кейс EuroForge', 'Одиночний сервер, Linux `active-backup` NIC', 'Одно-leaf LAG до SAN/резервного масиву', 'Dual-homed Linux LACP, ESXi DVS, HA Firewall']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервер Linux, підключений до Node 111 Eth1/10 і Node 112 Eth1/10, тримає активним лише один лінк, а другий лишається в стані individual/suspended',
          causes: [
            'IPG помилково створено як **Direct Port-Channel (`lagT=link`)** замість **vPC IPG (`lagT=node`)**, що утворило два незалежні port-channel із різними LACP System ID.',
            'Або два різні сервери були привʼязані до спільного обʼєкта `IPG-VPC-SRV-LACP`.'
          ],
          resolution: [
            'Перевірте через `moquery -c infraAccBndlGrp`, що `lagT="node"` (не `link`). При `lagT="link"` перестворіть як vPC IPG (`lagT="node"`) з унікальною назвою та оновіть `IFS-SRV-VPC-10` + `fvRsPathAtt`.',
            'Переконайтеся, що `show lacp internal` показує однаковий vPC System MAC на `Node 111` та `Node 112`.'
          ]
        },
        {
          symptom: '25G SFP28 лінк між Node 113 Eth1/5 і мережевою картою сервера лишається down/notconnect попри нормальний оптичний сигнал Tx/Rx',
          causes: [
            'Невідповідність FEC між `N9K-C93180YC-FX3` (`cons-rs-fec` / `ieee-rs-fec`) і драйвером 25G NIC (`No-FEC` або `FC-FEC`).',
            'Автоузгодження ввімкнене на одному боці й примусово вимкнене (`speed 25G`) на іншому.'
          ],
          resolution: [
            'Узгодьте `fecMode` (`ieee-rs-fec` проти `disable-fec`) та `autoNeg` (`on` проти `off`) у `fabricHIfPol` відповідно до специфікації NIC/кабелю (`25GBASE-SR` проти `DAC`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова рольових Access, PC та vPC IPG без колізій збірок',
        objectives: [
          'Створити перевикористовувані підполітики (`POL-LINK-25G-AUTO`, `POL-LLDP-ON`, `POL-CDP-ON`, `POL-LACP-ACTIVE`, `POL-STP-BPDU-GUARD`, `POL-MCP-ON`).',
          'Звʼязати `IPG-ACC-SINGLE` (`infraAccPortGrp`) та унікальний для хоста `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`), перевіривши виділення port-channel ID на `Node 111/112`.'
        ],
        steps: [
          'Перегляньте наявні Interface Policies у `Fabric > Access Policies > Policies > Interface`.',
          'Перевірте атрибут `lagT` і ціль `infraRsAttEntP` на `IPG-VPC-SRV-LACP` проти `IPG-ACC-SINGLE`.',
          'Переконайтеся, що `show port-channel summary` і `show lacp interface` на `Node 111` демонструють активне узгодження LACP.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому IPG-ACC-SINGLE можна безпечно ділити між 20 одиночними серверами, тоді як IPG-VPC-SRV-LACP має бути унікальним для одного dual-homed хоста?',
          a: 'B1-B2: Access Port IPG лише застосовує параметри до окремих портів, а vPC IPG визначає одну логічну збірку port-channel — спільне використання зливає різні хости в одну збірку. Деталі Senior: На `Node 113` `IPG-ACC-SINGLE` (`infraAccPortGrp`) є суто шаблоном, а `fvRsPathAtt` привʼязує EPG до `paths-113/pathep-[eth1/5]`. Натомість `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`) створює ОДИН віртуальний `Po` на `Node 111/112` і сам слугує метою `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`). Підключення двох хостів до одного vPC IPG ламає обидва. Уточнення: Чи діє це правило для Direct Port-Channel (`lagT=link`)? Так — суворо 1:1 унікальний IPG на збірку.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що станеться, якщо інженер увімкне LACP Active на IPG-VPC-SRV-LACP для Linux-сервера з bonding mode=1 (active-backup)?',
          a: 'B1-B2: Сервер Linux не надсилає LACP PDU, тому ACI триматиме порти vPC заблокованими (suspended), якщо не вимкнути suspend-individual. Деталі Senior: Із `POL-LACP-ACTIVE` (`ctrl: susp-individual`) `Node 111` і `Node 112` очікують відповіді `802.3ad` LACPDU на `Eth1/10`. Оскільки Linux `mode=1` ніколи не генерує LACP, ACI переводить порти в стан `S` (suspended), блокуючи весь трафік! Для Linux `mode=1` потрібні два незалежні **Access Port IPG** (`IPG-ACC-SINGLE`), а НЕ vPC IPG. Уточнення: А якщо гість використовує `mac-pinning` (`ESXi`)? Застосуйте режим `mac-pin` у `lacpLagPol` всередині vPC IPG (`IPG-VPC-ESX-LACP`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть, як FEC та автоузгодження всередині fabricHIfPol спричиняють приховані відмови підняття лінку на портах 25G/100G CloudScale.',
          a: 'B1-B2: На 25G та 100G оптиці/DAC невідповідність Forward Error Correction (RS-FEC проти FC-FEC проти Off) або auto-neg не дає фізичному рівню PCS синхронізуватися навіть за наявності світла. Деталі Senior: `N9K-C93180YC-FX3` типово встановлює на `25G` портах `autoNeg=on` і стандартний FEC (`cons-rs-fec` / `ieee-rs-fec`). Багато серверних NIC або пасивних кабелів `DAC` вимагають вимкнення auto-neg або `FC-FEC`/`No-FEC`. Без узгодженого `fabricHIfPol` телеметрія DOM показує нормальні dBm, тоді як інтерфейс лишається в `linkFlap`/`notconnect`. Уточнення: Чому не можна змінювати FEC на спільному `IPG-ACC-SINGLE`? Правка `fabricHIfPol` у спільному IPG перезапускає всі підключені порти.',
          difficulty: 'Senior'
        },
        {
          q: 'Колега пропонує розгорнути один vPC IPG із вимкненим LLDP і ввімкненим CDP для всіх Linux-серверів, ESXi та фаєрволів у Pod 1. Прокоментуйте це рішення.',
          a: 'B1-B2: Вимкнення LLDP ламає виявлення Linux/гіпервізорів та автоматизацію VMM DVS, а спільний vPC IPG для всіх пристроїв є критичною помилкою топології. Деталі Senior: По-перше, спільний vPC IPG зіллє сервери, ESXi і `FW-ALPHA-HA` в один неробочий LACP-пучок. По-друге, вимкнення LLDP осліпить Linux `lldpd` та `VMM-DOM-VMWARE`, коли DVS покладається на LLDP. По-третє, фаєрволи й сервери потребують різних політик `STP BPDU`, `storm-control` і таймерів `LACP`. EuroForge розділяє `IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP` і `IPG-VPC-FW-HA` з активним LLDP на серверних/ESXi IPG. Уточнення: Чи вмикати CDP/LLDP у бік зовнішніх WAN-маршрутизаторів на `IPG-L3OUT-WAN`? Контролювати згідно з політикою безпеки межі WAN.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Access Port, Direct Port-Channel i vPC Interface Policy Groups (Link-Level, CDP, LLDP, LACP, STP BPDU, MCP)',
      designBrief:
        'Zaprojektuj i rozróżnij ACI Access Port (infraAccPortGrp), Direct Port-Channel (lagT=link) oraz vPC (lagT=node) Interface Policy Groups z deterministycznymi podpolitykami link-level, CDP, LLDP, LACP, STP i MCP.',
      overview:
        '**Interface Policy Group (IPG)** jest w APIC odpowiednikiem szablonu `interface` w NX-OS, łączącym zachowania protokołów L1/L2 — **Link-Level (Prędkość/Auto-Neg/FEC)**, **CDP**, **LLDP**, **LACP**, **STP Interface (BPDU Guard/Filter)**, **MCP**, **Storm Control** i **L2 Interface (zakres VLAN)** — wraz ze wskazaniem na **AEP (`infraRsAttEntP`)**. Wybór błędnej klasy IPG (`Access Port` vs `Direct Port-Channel` vs `vPC`) albo współdzielenie jednego PC/vPC IPG między wieloma serwerami to najszybsza droga do pętli LACP i awarii całych szaf.',
      keyConcepts: [
        {
          term: 'Trzy odrębne typy IPG w APIC',
          detail: '(1) **Leaf Access Port IPG (`infraAccPortGrp`)**: pojedyncze niezagregowane łącza (`IPG-ACC-SINGLE` na `Node 113 Eth1/5`), bezpieczne do współdzielenia przez wiele niezależnych serwerów. (2) **Direct Port-Channel IPG (`infraAccBndlGrp`, `lagT=link`)**: LAG na *jednym* leafie (`Node 111 Eth1/15-16`). (3) **vPC IPG (`infraAccBndlGrp`, `lagT=node`)**: międzyprzełącznikowy LAG na dwóch leafach (`Node 111` + `Node 112`, np. `IPG-VPC-SRV-LACP`).'
        },
        {
          term: 'Złota zasada wyłączności Bundle IPG (1 host = 1 PC/vPC IPG)',
          detail: 'Podczas gdy `IPG-ACC-SINGLE` może bezpiecznie obsługiwać dziesiątki pojedynczych serwerów, **Port-Channel lub vPC IPG NIGDY nie wolno współdzielić między dwoma różnymi serwerami ani przełącznikami**. Każdy port wskazujący na `IPG-VPC-SRV-LACP` staje się członkiem *tej samej* wiązki `Po1` na `Node 111/112`. Podpięcie Server-A (`Eth1/10`) i Server-B (`Eth1/11`) pod jeden vPC IPG scala oba serwery w jeden port-channel LACP!'
        },
        {
          term: 'Link-Level Policy (fabricHIfPol) oraz uzgadnianie FEC',
          detail: 'Steruje prędkością (`1G`, `10G`, `25G`, `100G`), autonegocjacją (`on`/`off`) i Forward Error Correction (`inherit`, `cons-rs-fec`, `ieee-rs-fec`, `disable-fec`). Na łączach `25GBASE-SR/LR` `N9K-C93180YC-FX3` niezgodność FEC (`RS-FEC` vs `FC-FEC` vs `No-FEC`) zostawia optykę świecącą bez podniesienia L1.'
        },
        {
          term: 'Podpolityki protokołów (CDP, LLDP, LACP, STP, MCP)',
          detail: 'Domyślne standardy EuroForge: `LLDP` włączone Tx/Rx do odkrywania topologii/VMM (`IPG-VPC-ESX-LACP` wymaga CDP lub LLDP dla DVS); `CDP` włączone wobec Cisco/VMware; `LACP Active` (`lacpLagPol`) na dynamicznych LAG-ach; `BPDU Guard` (`stpIfPol`) na portach serwerowych; `MCP` włączone na wszystkich portach L2 poza L3Out.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz wyboru klasy IPG i podpinania podpolityk',
          detail:
            'Architektura IPG EuroForge (`uni/infra/funcprof`):\n```\n  [infraAccPortGrp: IPG-ACC-SINGLE] (współdzielone przez pojedyncze hosty)\n     |-- Link: 25G-AUTO-FEC | CDP: ON | LLDP: ON | STP: BPDU-GUARD | MCP: ON | AEP-PROD-SERVERS\n\n  [infraAccBndlGrp (lagT=link): IPG-PC-STORAGE-01] (1:1 per single-leaf LAG)\n     |-- Link: 25G-AUTO-FEC | LACP: ACTIVE | LLDP: ON | MCP: ON | AEP-PROD-SERVERS\n\n  [infraAccBndlGrp (lagT=node): IPG-VPC-SRV-LACP] (1:1 per vPC Host/Switch)\n     |-- Link: 25G-AUTO-FEC | LACP: ACTIVE | LLDP: ON | MCP: ON | AEP-PROD-SERVERS\n```'
        },
        {
          title: 'L2 Interface Policy (l2IfPol): globalny vs port-local zakres VLAN',
          detail:
            'Domyślnie (`vlanScope=global`) `vlan-103` mapuje się do jednego BD/EPG na całym przełączniku leaf. Włączenie `vlanScope=portlocal` pozwala temu samemu `vlan-103` na różnych portach tego samego leafa trafiać do różnych EPG (np. kolokacja wielodzierżawna), kosztem większego zużycia wewnętrznych VLAN (`limit sprzętowy: DOC_RELEASE_DEPENDENT`). EuroForge utrzymuje `vlanScope=global` w `DC-ALPHA`, chyba że projekt translacji brzegowej wymusza inaczej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj możliwości prędkości/FEC kart NIC (`25G RS-FEC` vs `No-FEC`), obsługę LACP (`802.3ad` vs `active-backup`) oraz unikalną nazwę vPC IPG dla każdego hosta dual-homed. Ryzyko operacyjne: współdzielenie `IPG-VPC-SRV-LACP` między dwoma osobnymi hostami scala niepowiązane karty NIC w jeden logiczny vPC, wywołując odrzucanie ramek LACPDU, niestabilność MAC i czarne dziury w ruchu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: nigdy nie edytuj żywego współdzielonego IPG (`IPG-ACC-SINGLE` lub `IPG-L3OUT-WAN`) bez uprzedniego sklonowania. Utwórz `IPG-VPC-SRV-LACP-NEW` lub wycofaj przez APIC `configSnapshot`. Jeśli zmiana FEC lub trybu LACP zrzuci port serwera, przepnij `infraRsHIfPol` lub `infraRsLacpPol` z powrotem na wcześniejszą nazwaną politykę (`POL-LINK-25G-AUTO`, `POL-LACP-ACTIVE`).'
        }
      ],
      cliTitles: [
        'Inspekcja Access, Direct PC i vPC IPG oraz dowiązań podpolityk przez moquery (Simulated evidence)',
        'Weryfikacja zrealizowanego Port-Channel, FEC, LLDP oraz stanu LACP na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza, że `IPG-ACC-SINGLE` (`infraAccPortGrp`) łączy się z `POL-STP-BPDU-GUARD`, `POL-LLDP-ON`, `POL-MCP-ON` i `AEP-PROD-SERVERS`, podczas gdy `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT="node"`) wiąże `POL-LACP-ACTIVE`, a `Node 111` `show port-channel summary` zwraca `Po1(SU)` z `Eth1/10(P)`.',
      comparisonTable: {
        title: 'Porównanie typów Interface Policy Group (IPG) w ACI',
        headers: ['Atrybut', 'Access Port IPG (`infraAccPortGrp`)', 'Direct Port-Channel IPG (`lagT=link`)', 'vPC IPG (`lagT=node`)'],
        rows: [
          ['Topologia Leaf', 'Pojedynczy port na jednym leaf (`Node 113 Eth1/5`)', '2+ porty na JEDNYM leaf (`Node 111 Eth1/15-16`)', 'Porty na DWÓCH sparowanych leafach (`Node 111 + 112 Eth1/10`)'],
          ['Współdzielenie między hostami', 'Bezpieczne dla wielu portów pojedynczych', 'MUSI być unikalne 1:1 na każdą wiązkę PC', 'MUSI być unikalne 1:1 na każdą wiązkę vPC'],
          ['Ścieżka docelowa `fvRsPathAtt`', '`paths-113/pathep-[eth1/5]`', '`paths-111/pathep-[IPG-PC-NAME]`', '`protpaths-111-112/pathep-[IPG-VPC-NAME]`'],
          ['Typowe użycie w EuroForge', 'Pojedynczy serwer, Linux `active-backup` NIC', 'LAG pojedynczego leafa do macierzy SAN/backup', 'Dual-homed Linux LACP, ESXi DVS, HA Firewall']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer Linux podłączony do Node 111 Eth1/10 i Node 112 Eth1/10 ma aktywny tylko jeden link, a drugi pozostaje w stanie individual/suspended',
          causes: [
            'IPG zostało błędnie utworzone jako **Direct Port-Channel (`lagT=link`)** zamiast **vPC IPG (`lagT=node`)**, tworząc dwa niezależne port-channele z różnymi LACP System ID.',
            'Ewentualnie dwa osobne serwery przypięto do tego samego obiektu `IPG-VPC-SRV-LACP`.'
          ],
          resolution: [
            'Sprawdź w `moquery -c infraAccBndlGrp`, czy `lagT="node"` (nie `link`). Przy `lagT="link"` utwórz ponownie jako vPC IPG (`lagT="node"`) z unikalną nazwą i zaktualizuj `IFS-SRV-VPC-10` + `fvRsPathAtt`.',
            'Potwierdź w `show lacp internal` identyczny vPC System MAC na `Node 111` oraz `Node 112`.'
          ]
        },
        {
          symptom: 'Łącze 25G SFP28 między Node 113 Eth1/5 a kartą bare-metal pozostaje down/notconnect mimo prawidłowej mocy optycznej Tx/Rx',
          causes: [
            'Niezgodność FEC między `N9K-C93180YC-FX3` (`cons-rs-fec` / `ieee-rs-fec`) a sterownikiem karty 25G NIC (`No-FEC` lub `FC-FEC`).',
            'Autonegocjacja włączona po jednej stronie i wymuszone `speed 25G` bez autonegocjacji po drugiej.'
          ],
          resolution: [
            'Dopasuj `fecMode` (`ieee-rs-fec` vs `disable-fec`) i `autoNeg` (`on` vs `off`) w `fabricHIfPol` do specyfikacji wkładki/kabla NIC (`25GBASE-SR` vs `DAC`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa dedykowanych Access, PC i vPC IPG bez kolizji wiązek',
        objectives: [
          'Utworzyć współdzielone podpolityki (`POL-LINK-25G-AUTO`, `POL-LLDP-ON`, `POL-CDP-ON`, `POL-LACP-ACTIVE`, `POL-STP-BPDU-GUARD`, `POL-MCP-ON`).',
          'Podpiąć `IPG-ACC-SINGLE` (`infraAccPortGrp`) oraz unikalne dla hosta `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`) i zweryfikować przydział ID port-channel na `Node 111/112`.'
        ],
        steps: [
          'Sprawdź istniejące Interface Policies w `Fabric > Access Policies > Policies > Interface`.',
          'Zweryfikuj atrybut `lagT` i cel `infraRsAttEntP` na `IPG-VPC-SRV-LACP` w porównaniu do `IPG-ACC-SINGLE`.',
          'Potwierdź, że `show port-channel summary` i `show lacp interface` na `Node 111` wykazują aktywną negocjację LACP.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego IPG-ACC-SINGLE można bezpiecznie współdzielić między 20 pojedynczymi serwerami, podczas gdy IPG-VPC-SRV-LACP musi być unikalne dla jednego hosta dual-homed?',
          a: 'B1-B2: Access Port IPG stosuje wyłącznie ustawienia na pojedynczych portach, natomiast vPC IPG definiuje jedną logiczną wiązkę port-channel — współdzielenie scala osobne hosty w jedną wiązkę. Szczegóły Senior: Na `Node 113` obiekt `IPG-ACC-SINGLE` (`infraAccPortGrp`) jest czystym szablonem, a `fvRsPathAtt` wiąże EPG do `paths-113/pathep-[eth1/5]`. Odwrotnie, `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`) tworzy JEDEN wirtualny `Po` na `Node 111/112` i sam jest celem `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`). Podpięcie dwóch hostów psuje oba. Dopytanie: Czy ta sama zasada dotyczy Direct Port-Channel (`lagT=link`)? Tak — ściśle 1:1 unikalne IPG na wiązkę.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie, jeśli inżynier włączy LACP Active na IPG-VPC-SRV-LACP dla serwera Linux z bondingiem mode=1 (active-backup)?',
          a: 'B1-B2: Serwer Linux nie wysyła LACP PDU, więc ACI utrzymuje porty vPC w stanie suspended, chyba że wyłączono suspend-individual. Szczegóły Senior: Przy `POL-LACP-ACTIVE` (`ctrl: susp-individual`) przełączniki `Node 111` i `Node 112` oczekują ramek `802.3ad` LACPDU na `Eth1/10`. Ponieważ Linux `mode=1` nigdy nie mówi LACP, ACI zawiesza porty (`S`), blokując cały ruch! Linux `mode=1` wymaga dwóch niezależnych **Access Port IPG** (`IPG-ACC-SINGLE`), NIE vPC IPG. Dopytanie: A co jeśli partner używa `mac-pinning` (`ESXi`)? Użyj trybu `mac-pin` w `lacpLagPol` wewnątrz vPC IPG (`IPG-VPC-ESX-LACP`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij, w jaki sposób FEC i autonegocjacja w fabricHIfPol powodują ciche błędy podnoszenia łącza na portach 25G/100G CloudScale.',
          a: 'B1-B2: Na optyce i kablach DAC 25G/100G niezgodny Forward Error Correction (RS-FEC vs FC-FEC vs Off) lub ustawienia autonegocjacji blokują synchronizację warstwy PCS mimo obecności światła. Szczegóły Senior: `N9K-C93180YC-FX3` domyślnie ustawia na portach `25G` `autoNeg=on` oraz standardowy FEC (`cons-rs-fec` lub `ieee-rs-fec`). Wiele kart NIC i kabli `DAC` wymaga wyłączonego auto-neg lub `FC-FEC`/`No-FEC`. Bez dopasowania `fabricHIfPol` diagnostyka DOM pokazuje prawidłowe dBm, podczas gdy interfejs pozostaje w `linkFlap`/`notconnect`. Dopytanie: Dlaczego nie należy zmieniać FEC na współdzielonym `IPG-ACC-SINGLE`? Edycja `fabricHIfPol` we współdzielonym IPG powoduje klapnięcie wszystkich podpiętych portów.',
          difficulty: 'Senior'
        },
        {
          q: 'Kolega proponuje wdrożenie jednego vPC IPG z wyłączonym LLDP i włączonym CDP dla wszystkich połączeń Linux, ESXi i firewalli w Pod 1. Oceń ten pomysł.',
          a: 'B1-B2: Wyłączenie LLDP psuje odkrywanie Linux/hypervisorów i automatyzację VMM DVS, a współdzielenie jednego vPC IPG przez różne urządzenia jest krytycznym błędem topologicznym. Szczegóły Senior: Po pierwsze, jeden vPC IPG scala serwery, ESXi i `FW-ALPHA-HA` w jedną uszkodzoną wiązkę LACP. Po drugie, wyłączenie LLDP oślepia `lldpd` na Linuxie oraz `VMM-DOM-VMWARE`, gdy DVS korzysta z LLDP. Po trzecie, firewalle i serwery wymagają odmiennych ustawień `STP BPDU`, `storm-control` i timerów `LACP`. EuroForge rozdziela `IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP` i `IPG-VPC-FW-HA` z włączonym LLDP na IPG serwerowych i ESXi. Dopytanie: Czy CDP/LLDP włączać w stronę zewnętrznych routerów WAN na `IPG-L3OUT-WAN`? Kontrolować zgodnie z polityką bezpieczeństwa styku WAN.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 4. aci5d3-acc-aep-domains-vlan-pools
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-aep-domains-vlan-pools',
    {
      title: 'Attachable Access Entity Profiles (infraAttEntityP), Physical Domains (physDomP) та Static vs Dynamic VLAN Pools (fvnsVlanInstP)',
      designBrief:
        'Спроєктуйте Attachable Access Entity Profiles (AEP), домени Physical/VMM/L3Out та статичні/динамічні пули VLAN у Pod 1 без колізій перетину діапазонів.',
      overview:
        'У APIC **Attachable Access Entity Profile (`infraAttEntityP`)**, **Domain (`physDomP`, `vmmDomP`, `l3extDomP`, `l2extDomP`)** та **VLAN Pool (`fvnsVlanInstP`)** формують межу авторизації та інкапсуляції фабрики. AEP групує IPG за роллю навантаження (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`) і звʼязує їх із Доменами; кожен Домен володіє пулом VLAN, який визначає, *які номери VLAN дозволені* і *хто їх виділяє* (`static` інженером чи `dynamic` APIC VMM).',
      keyConcepts: [
        {
          term: 'AEP (infraAttEntityP) як рольова межа фабрики',
          detail: 'AEP НЕ містить VLAN напряму — він зʼєднує фізичні/віртуальні порти (через IPG) із Доменами (`infraRsDomP`). EuroForge підтримує три ізольовані AEP: `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`, `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE`, і `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP`.'
        },
        {
          term: 'Чотири класи Доменів та сувора відповідність типів',
          detail: '`physDomP` (`PHYS-DOM-PROD`) авторизує статичні привʼязки `fvRsPathAtt` для фізичних серверів; `vmmDomP` (`VMM-DOM-VMWARE`) авторизує автоматизацію DVS у vCenter; `l3extDomP` (`L3DOM-WAN-BGP`) авторизує маршрутизовані підінтерфейси/SVI L3Out; `l2extDomP` авторизує старі L2Out-транки. Привʼязка EPG до `L3DOM-WAN-BGP` або L3Out до `PHYS-DOM-PROD` миттєво провалює валідацію.'
        },
        {
          term: 'Static проти Dynamic VLAN Pools (fvnsVlanInstP)',
          detail: '**Static VLAN Pool** (`allocMode="static"`, напр., `VP-PHYS-STATIC` `vlan 101-120` і `VP-L3OUT-STATIC` `vlan 3901-3910`) вимагає явного вказання `vlan-103` у `fvRsPathAtt` чи L3Out. **Dynamic VLAN Pool** (`allocMode="dynamic"`, напр., `VP-VMM-DYN` `vlan 1100-1199`) дозволяє APIC автоматично виділяти вільний VLAN для `EPG-APP` при асоціації з `VMM-DOM-VMWARE`.'
        },
        {
          term: 'Перетин VLAN Pool та колізії спільних пулів',
          detail: 'Ніколи не допускайте спільних номерів VLAN між `VP-PHYS-STATIC` і `VP-VMM-DYN` на одному leaf (інакше виникнуть помилки `encap-already-in-use` або `F0467`, коли VMM обере статично зайнятий VLAN). EuroForge тримає діапазони суворо неперетинними: `101-120` (Physical), `1100-1199` (VMM Dynamic), `3901-3910` (L3Out).'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця Доменів і неперетинних VLAN Pools у EuroForge',
          detail:
            'Неперетинна схема пулів Pod 1:\n```\n  [AEP-PROD-SERVERS] ---> [PHYS-DOM-PROD]  ---> [VP-PHYS-STATIC]  (vlan 101-120, static)\n  [AEP-VMWARE-ESX]   ---> [VMM-DOM-VMWARE] ---> [VP-VMM-DYN]      (vlan 1100-1199, dynamic)\n  [AEP-BORDER-WAN]   ---> [L3DOM-WAN-BGP]  ---> [VP-L3OUT-STATIC] (vlan 3901-3910, static)\n  *Зарезервований недоторканний діапазон: Infra VLAN 3967 + внутрішні Leaf VLAN (3968-4094)*\n```'
        },
        {
          title: 'Гібридні статичні + динамічні блоки інкапсуляції в одному пулі VMM',
          detail:
            'Один `fvnsVlanInstP` може містити кілька блоків `fvnsEncapBlk` — наприклад, `vlan 1100-1199` (`allocMode="dynamic"`) для автоматичних порт-груп EPG плюс неперетинний блок `vlan 105-109` (`allocMode="static"`), якщо хосту ESXi потрібен закріплений статичний VLAN VMkernel (напр., vMotion або менеджмент ESXi) через статичне перевизначення у `fvRsDomAtt`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: ведіть централізований реєстр VLAN із неперетинними блоками на Домен (`101-120`, `1100-1199`, `3901-3910`) і явно блокуйте Infrastructure VLAN `3967`. Операційний ризик: звуження діапазону `fvnsEncapBlk`, зміна `allocMode` із `static` на `dynamic` або видалення `infraRsDomP` на `AEP-PROD-SERVERS` миттєво знімає всі активні EPG-інкапсуляції цього діапазону на всіх leaf у Pod 1.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: перед редагуванням `VP-PHYS-STATIC` чи доменних звʼязків `AEP-PROD-SERVERS` експортуйте піддерево MIT (`uni/infra/vlanns-[VP-PHYS-STATIC]-static` і `uni/infra/attentp-AEP-PROD-SERVERS`) та зробіть APIC `configSnapshot`. Якщо звуження блоку VLAN викликало `F0467` на `EPG-DB`, миттєво відновіть межі `from`/`to` у `fvnsEncapBlk` або знімок.'
        }
      ],
      cliTitles: [
        'Створення AEP, Physical/VMM Domains та Static/Dynamic VLAN Pools через APIC REST JSON (Simulated evidence)',
        'Перевірка виділень VLAN Pool, динамічних VMM-інкапсуляцій і відсутності перетинів через moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvnsEncapBlk` показує суворо неперетинні діапазони (`VP-PHYS-STATIC`: `vlan-101..120 static`, `VP-VMM-DYN`: `vlan-1100..1199 dynamic`, `VP-L3OUT-STATIC`: `vlan-3901..3910 static`), а `vmmEpPD` відображає динамічні VLAN із `1100-1199` для `EPG-APP` без колізій зі `101-120`.',
      comparisonTable: {
        title: 'Порівняння Static vs Dynamic VLAN Pools та типів Доменів у Cisco ACI',
        headers: ['Критерій', 'Static VLAN Pool (`allocMode=static`)', 'Dynamic VLAN Pool (`allocMode=dynamic`)', 'L3Out Static VLAN Pool (`l3extDomP`)'],
        rows: [
          ['Хто виділяє VLAN', 'Мережевий інженер у `fvRsPathAtt`', 'APIC VMM Manager (`VCENTER-ALPHA-01`)', 'Мережевий інженер у `l3extRsPathL3OutAtt`'],
          ['Типова привʼязка Домену', '`physDomP` (`PHYS-DOM-PROD`) або `l2extDomP`', '`vmmDomP` (`VMM-DOM-VMWARE`)', '`l3extDomP` (`L3DOM-WAN-BGP`)'],
          ['Діапазон у EuroForge', '`VP-PHYS-STATIC` (`vlan 101-120`)', '`VP-VMM-DYN` (`vlan 1100-1199`)', '`VP-L3OUT-STATIC` (`vlan 3901-3910`)'],
          ['Відмова при помилці', 'Немає encap у пулі -> `F0467` invalid-path', 'Вичерпання пулу або перетин зі статичним -> збій VMM', 'Неправильний тип домену (`physDomP` на L3Out) -> `F0469`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Асоціація EPG-APP із VMM-DOM-VMWARE не створює порт-групу DVS у VCENTER-ALPHA-01',
          causes: [
            'Блок `fvnsEncapBlk` у `VP-VMM-DYN` помилково створено з `allocMode="static"` замість `dynamic`.',
            'Усі VLAN у `VP-VMM-DYN` вичерпані або `AEP-VMWARE-ESX` не має `infraRsDomP` до `VMM-DOM-VMWARE`.'
          ],
          resolution: [
            'Перевірте `moquery -c fvnsEncapBlk` на `VP-VMM-DYN` і підтвердьте `allocMode="dynamic"` (`vlan 1100-1199`).',
            'Перевірте `moquery -c vmmEpPD` і впевніться, що `AEP-VMWARE-ESX` вказує на `uni/vmmp-VMware/dom-VMM-DOM-VMWARE`.'
          ]
        },
        {
          symptom: 'Два фізичні EPG (EPG-DB та EPG-DEV-APP) падають на Node 111 з помилкою encap-already-in-use',
          causes: [
            'Два різні `physDomP` з перетинним `vlan-103` були розгорнуті на одному leaf при `vlanScope=global`, через що `Node 111` відхилив дубльоване відображення `vlan-103` у різні BD/EPG.'
          ],
          resolution: [
            'Тримайте VLAN ID унікальними на кожен EPG при глобальній області (`EPG-DB` = `vlan-103`, `EPG-DEV-APP` = `vlan-201`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розмежування Physical, VMM Dynamic та L3Out VLAN Pools між AEP у Pod 1',
        objectives: [
          'Налаштувати `VP-PHYS-STATIC`, `VP-VMM-DYN` і `VP-L3OUT-STATIC` із суворо неперетинними діапазонами.',
          'Перевірити, що `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX` і `AEP-BORDER-WAN` посилаються виключно на свої класи Доменів.'
        ],
        steps: [
          'Виконайте запит `fvnsVlanInstP` та `fvnsEncapBlk` для підтвердження відсутності перетину між `101-120`, `1100-1199`, `3901-3910` та `3967`.',
          'Перевірте, що `EPG-APP` отримує динамічний VLAN із `1100-1199` при звʼязку з `VMM-DOM-VMWARE`, тоді як `EPG-DB` використовує статичний `vlan-103` через `PHYS-DOM-PROD`.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому різниця між Static VLAN Pool та Dynamic VLAN Pool у Cisco ACI?',
          a: 'B1-B2: У Static VLAN Pool інженер вручну задає VLAN ID для кожної статичної привʼязки EPG, а в Dynamic VLAN Pool APIC автоматично виділяє вільний VLAN для інтеграції VMM. Деталі Senior: `VP-PHYS-STATIC` (`allocMode=static`, `101-120`) обслуговує `PHYS-DOM-PROD`, де `fvRsPathAtt` задає `vlan-103` на `Eth1/10`. `VP-VMM-DYN` (`allocMode=dynamic`, `1100-1199`) забезпечує `VMM-DOM-VMWARE`, щоб APIC сам призначав VLAN на DVS `VCENTER-ALPHA-01`, коли `EPG-APP` приєднується до `VMM-DOM-VMWARE`. Уточнення: Чи можна привʼязати статичний пул до `VMM` домену? Лише для явного статичного закріплення `encap` під `fvRsDomAtt`, але не для динамічних порт-груп.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому два EPG на одному leaf не можуть використовувати VLAN 103, навіть якщо знаходяться в різних тенантах (TEN-PRODUCTION проти TEN-DEVELOPMENT)?',
          a: 'B1-B2: За замовчуванням VLAN ID на leaf-комутаторі ACI мають глобальне значення, тож VLAN 103 може відповідати лише одному EPG/BD на комутатор, якщо не ввімкнено port-local область. Деталі Senior: За типового `l2IfPol` `vlanScope=global` `Node 111` будує глобальну таблицю `encap vlan-103` -> `EPG-DB` (`BD-DB-103`). Спроба привʼязати `vlan-103` до `EPG-DEV-APP` на іншому порту `Node 111` викликає помилку `encap-already-in-use` (`F0467`). Уточнення: Коли застосовується `vlanScope=portlocal`? Лише на мульти-тенантних граничних портах, де перетинні клієнтські теги мають потрапляти в різні EPG на одному leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що робити, якщо хост ESXi підключено через AEP-VMWARE-ESX, але йому також потрібен статичний фізичний VLAN для менеджменту або vMotion до підключення vCenter?',
          a: 'B1-B2: Або привʼяжіть Physical Domain поруч із VMM Domain на `AEP-VMWARE-ESX` (із неперетинними діапазонами VLAN), або використайте статичний блок інкапсуляції всередині пулу VMM / початкову привʼязку. Деталі Senior: EuroForge тримає менеджмент/vMotion ESXi у неперетинному статичному блоці (`vlan 105-106` у `VP-PHYS-STATIC`) і додає `PHYS-DOM-PROD` ЛИШЕ на EPG менеджменту/PXE, АБО закріплює статичний блок `105-106 static` поруч із `1100-1199 dynamic` у `VMM-DOM-VMWARE` так, щоб діапазони не перетиналися. Уточнення: Чому статичний і динамічний блоки не повинні перетинатися? APIC може виділити в VMM VLAN, який уже зайнятий статично, спричинивши колізію.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер пропонує обʼєднати PHYS-DOM-PROD і L3DOM-WAN-BGP в одному AEP-FABRIC, щоб Border Leaf і серверні leaf мали спільний шаблон. Поясніть, чому це порушує безпеку та управління.',
          a: 'B1-B2: Злиття фізичних серверних доменів і WAN L3Out доменів в одному AEP дозволяє L3Out-портам пропускати продакшен-VLAN серверів і навпаки. Деталі Senior: У EuroForge `Pod 1` `ALPHA-BL-105/106` (`AEP-BORDER-WAN`) ведуть eBGP (`AS 65100` <-> `65500`) до `WAN-RTR-01/02` через `VP-L3OUT-STATIC` (`3901-3910`). Обʼєднання AEP означає, що випадковий `infraGeneric` або помилковий `fvRsPathAtt` здатен пропустити L2-сегмент серверів у бік WAN чи забруднити таблиці VLAN на всіх leaf. Суворий поділ AEP (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`) унеможливлює міжрольові витоки. Уточнення: Як автоматично перевіряти чистоту AEP? Аудитом `moquery -c infraRsDomP` у CI/CD.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Attachable Access Entity Profiles (infraAttEntityP), Physical Domains (physDomP) oraz Static vs Dynamic VLAN Pools (fvnsVlanInstP)',
      designBrief:
        'Zaprojektuj Attachable Access Entity Profiles (AEP), domeny Physical/VMM/L3Out oraz statyczne i dynamiczne pule VLAN w Pod 1 bez kolizji nakładających się zakresów.',
      overview:
        'W APIC **Attachable Access Entity Profile (`infraAttEntityP`)**, **Domain (`physDomP`, `vmmDomP`, `l3extDomP`, `l2extDomP`)** oraz **VLAN Pool (`fvnsVlanInstP`)** wyznaczają granicę autoryzacji i enkapsulacji w fabryce. AEP grupuje grupy polityk interfejsów według roli obciążenia (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`) i łączy je z domenami; każda domena posiada pulę VLAN wskazującą, *które numery VLAN są legalne* i *kto je przydziela* (`static` przez operatora czy `dynamic` przez APIC VMM).',
      keyConcepts: [
        {
          term: 'AEP (infraAttEntityP) jako rolowa granica fabryki',
          detail: 'AEP NIE przechowuje sieci VLAN bezpośrednio — łączy porty fizyczne/wirtualne (przez IPG) z domenami (`infraRsDomP`). EuroForge utrzymuje trzy izolowane AEP: `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`, `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` oraz `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP`.'
        },
        {
          term: 'Cztery klasy domen i ścisłe dopasowanie typów',
          detail: '`physDomP` (`PHYS-DOM-PROD`) autoryzuje statyczne wiązania EPG `fvRsPathAtt`; `vmmDomP` (`VMM-DOM-VMWARE`) autoryzuje automatyzację grup portów DVS vCenter; `l3extDomP` (`L3DOM-WAN-BGP`) autoryzuje trasowane podinterfejsy/SVI L3Out; `l2extDomP` autoryzuje starsze trunki L2Out. Powiązanie EPG z `L3DOM-WAN-BGP` albo L3Out z `PHYS-DOM-PROD` natychmiast nie przechodzi walidacji.'
        },
        {
          term: 'Static vs Dynamic VLAN Pools (fvnsVlanInstP)',
          detail: '**Static VLAN Pool** (`allocMode="static"`, np. `VP-PHYS-STATIC` `vlan 101-120` i `VP-L3OUT-STATIC` `vlan 3901-3910`) wymaga jawnego podania `vlan-103` w `fvRsPathAtt` lub L3Out. **Dynamic VLAN Pool** (`allocMode="dynamic"`, np. `VP-VMM-DYN` `vlan 1100-1199`) pozwala APIC automatycznie przydzielać wolny VLAN przy połączeniu `EPG-APP` z `VMM-DOM-VMWARE`.'
        },
        {
          term: 'Nakładanie się pul VLAN i kolizje pul współdzielonych',
          detail: 'Nigdy nie dopuszczaj wspólnych numerów VLAN między `VP-PHYS-STATIC` a `VP-VMM-DYN` na tym samym leafie (w przeciwnym razie pojawią się błędy `encap-already-in-use` lub `F0467`, gdy VMM wylosuje VLAN zajęty statycznie). EuroForge utrzymuje całkowicie rozłączne zakresy: `101-120` (Physical), `1100-1199` (VMM Dynamic), `3901-3910` (L3Out).'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz domen i rozłącznych pul VLAN w EuroForge',
          detail:
            'Projekt rozłącznych pul Pod 1:\n```\n  [AEP-PROD-SERVERS] ---> [PHYS-DOM-PROD]  ---> [VP-PHYS-STATIC]  (vlan 101-120, static)\n  [AEP-VMWARE-ESX]   ---> [VMM-DOM-VMWARE] ---> [VP-VMM-DYN]      (vlan 1100-1199, dynamic)\n  [AEP-BORDER-WAN]   ---> [L3DOM-WAN-BGP]  ---> [VP-L3OUT-STATIC] (vlan 3901-3910, static)\n  *Zarezerwowany nietykalny zakres: Infra VLAN 3967 + wewnętrzne Leaf VLAN (3968-4094)*\n```'
        },
        {
          title: 'Hybrydowe bloki statyczne + dynamiczne w jednej puli VMM',
          detail:
            'Pojedynczy `fvnsVlanInstP` może zawierać wiele bloków `fvnsEncapBlk` — na przykład `vlan 1100-1199` (`allocMode="dynamic"`) dla automatycznych grup portów EPG oraz rozłączny blok `vlan 105-109` (`allocMode="static"`), jeśli host ESXi wymaga przypiętego statycznego VLAN VMkernel (np. vMotion lub zarządzanie ESXi) przez statyczne nadpisanie w `fvRsDomAtt`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: prowadź autorytatywny rejestr VLAN przydzielający rozłączne bloki per domena (`101-120`, `1100-1199`, `3901-3910`) i jawnie blokuj Infrastructure VLAN `3967`. Ryzyko operacyjne: zawężenie zakresu `fvnsEncapBlk`, zmiana `allocMode` ze `static` na `dynamic` albo usunięcie `infraRsDomP` na `AEP-PROD-SERVERS` natychmiast wycofuje wszystkie aktywne enkapsulacje EPG z tego zakresu na wszystkich leafach Pod 1.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: przed edycją `VP-PHYS-STATIC` lub dowiązań domenowych `AEP-PROD-SERVERS` wyeksportuj poddrzewo MIT (`uni/infra/vlanns-[VP-PHYS-STATIC]-static` i `uni/infra/attentp-AEP-PROD-SERVERS`) oraz wykonaj APIC `configSnapshot`. Jeśli zawężenie bloku VLAN wywoła `F0467` na `EPG-DB`, natychmiast przywróć poprzednie granice `from`/`to` w `fvnsEncapBlk` lub migawkę.'
        }
      ],
      cliTitles: [
        'Tworzenie AEP, Physical/VMM Domains i Static/Dynamic VLAN Pools przez APIC REST JSON (Simulated evidence)',
        'Weryfikacja przydziałów VLAN Pool, dynamicznych enkapsulacji VMM i braku kolizji przez moquery (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fvnsEncapBlk` wykazuje ściśle rozłączne zakresy (`VP-PHYS-STATIC`: `vlan-101..120 static`, `VP-VMM-DYN`: `vlan-1100..1199 dynamic`, `VP-L3OUT-STATIC`: `vlan-3901..3910 static`), a `vmmEpPD` pokazuje dynamiczne sieci VLAN z `1100-1199` dla `EPG-APP` bez kolizji ze `101-120`.',
      comparisonTable: {
        title: 'Porównanie Static vs Dynamic VLAN Pools oraz typów domen w Cisco ACI',
        headers: ['Wymiar', 'Static VLAN Pool (`allocMode=static`)', 'Dynamic VLAN Pool (`allocMode=dynamic`)', 'L3Out Static VLAN Pool (`l3extDomP`)'],
        rows: [
          ['Organ przydzielający', 'Inżynier sieci w `fvRsPathAtt`', 'APIC VMM Manager (`VCENTER-ALPHA-01`)', 'Inżynier sieci w `l3extRsPathL3OutAtt`'],
          ['Typowe powiązanie domeny', '`physDomP` (`PHYS-DOM-PROD`) lub `l2extDomP`', '`vmmDomP` (`VMM-DOM-VMWARE`)', '`l3extDomP` (`L3DOM-WAN-BGP`)'],
          ['Zakres w EuroForge', '`VP-PHYS-STATIC` (`vlan 101-120`)', '`VP-VMM-DYN` (`vlan 1100-1199`)', '`VP-L3OUT-STATIC` (`vlan 3901-3910`)'],
          ['Tryb awarii przy błędzie', 'Brak encap w puli -> `F0467` invalid-path', 'Wyczerpanie puli lub kolizja ze static -> błąd VMM', 'Zły typ domeny (`physDomP` na L3Out) -> `F0469`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Powiązanie EPG-APP z VMM-DOM-VMWARE nie tworzy grupy portów DVS VLAN w VCENTER-ALPHA-01',
          causes: [
            'Blok `fvnsEncapBlk` w `VP-VMM-DYN` został omyłkowo utworzony z `allocMode="static"` zamiast `dynamic`.',
            'Wszystkie VLAN w `VP-VMM-DYN` są wyczerpane lub `AEP-VMWARE-ESX` nie ma `infraRsDomP` do `VMM-DOM-VMWARE`.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvnsEncapBlk` w `VP-VMM-DYN` i potwierdź `allocMode="dynamic"` (`vlan 1100-1199`).',
            'Zweryfikuj `moquery -c vmmEpPD` i potwierdź, że `AEP-VMWARE-ESX` wskazuje na `uni/vmmp-VMware/dom-VMM-DOM-VMWARE`.'
          ]
        },
        {
          symptom: 'Dwa fizyczne EPG (EPG-DB i EPG-DEV-APP) nie wdrażają się na Node 111 z błędem encap-already-in-use',
          causes: [
            'Dwie różne domeny `physDomP` z nakładającym się `vlan-103` zostały przypięte do tego samego leafa przy `vlanScope=global`, przez co `Node 111` odrzucił zduplikowane mapowanie `vlan-103` do różnych BD/EPG.'
          ],
          resolution: [
            'Utrzymuj unikalne ID VLAN na EPG w zasięgu globalnym (`EPG-DB` = `vlan-103`, `EPG-DEV-APP` = `vlan-201`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Separacja pul Physical, VMM Dynamic i L3Out VLAN Pools między AEP w Pod 1',
        objectives: [
          'Zestawić `VP-PHYS-STATIC`, `VP-VMM-DYN` i `VP-L3OUT-STATIC` z całkowicie rozłącznymi zakresami.',
          'Potwierdzić, że `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX` i `AEP-BORDER-WAN` łączą się wyłącznie ze swoimi klasami domen.'
        ],
        steps: [
          'Odpytaj `fvnsVlanInstP` i `fvnsEncapBlk`, aby potwierdzić brak nakładania się zakresów `101-120`, `1100-1199`, `3901-3910` i `3967`.',
          'Zweryfikuj, że `EPG-APP` otrzymuje dynamiczny VLAN z `1100-1199` po dowiązaniu do `VMM-DOM-VMWARE`, podczas gdy `EPG-DB` używa statycznego `vlan-103` przez `PHYS-DOM-PROD`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między Static VLAN Pool a Dynamic VLAN Pool w Cisco ACI?',
          a: 'B1-B2: W Static VLAN Pool inżynier ręcznie wskazuje VLAN ID dla każdego statycznego wiązania EPG, natomiast w Dynamic VLAN Pool APIC automatycznie przydziela wolny VLAN dla integracji VMM. Szczegóły Senior: `VP-PHYS-STATIC` (`allocMode=static`, `101-120`) obsługuje `PHYS-DOM-PROD`, gdzie `fvRsPathAtt` podaje `vlan-103` na `Eth1/10`. `VP-VMM-DYN` (`allocMode=dynamic`, `1100-1199`) wspiera `VMM-DOM-VMWARE`, aby APIC automatycznie przydzielił wolny VLAN na DVS `VCENTER-ALPHA-01`, gdy `EPG-APP` podpina się pod `VMM-DOM-VMWARE`. Dopytanie: Czy można podpiąć statyczną pulę pod domenę `VMM`? Wyłącznie dla jawnych statycznych nadpisań `encap` pod `fvRsDomAtt`, nigdy dla dynamicznej alokacji grup portów.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego dwa EPG na tym samym leafie nie mogą współdzielić VLAN 103, nawet jeśli znajdują się w różnych dzierżawcach (TEN-PRODUCTION vs TEN-DEVELOPMENT)?',
          a: 'B1-B2: Domyślnie identyfikatory VLAN na przełączniku leaf ACI mają znaczenie globalne, więc VLAN 103 może mapować się tylko do jednego EPG/BD na leafie, chyba że włączono zakres port-local. Szczegóły Senior: Przy domyślnym `l2IfPol` `vlanScope=global` `Node 111` buduje jedną tablicę CAM mapującą `encap vlan-103` -> `EPG-DB` (`BD-DB-103`). Próba przypisania `vlan-103` do `EPG-DEV-APP` na innym porcie `Node 111` wywołuje błąd `encap-already-in-use` (`F0467`). Dopytanie: Kiedy stosuje się `vlanScope=portlocal`? Wyłącznie na wielodzierżawnych portach brzegowych, gdzie pokrywające się tagi klientów muszą trafić do osobnych EPG na tym samym leafie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się dzieje, gdy host ESXi łączy się przez AEP-VMWARE-ESX, ale potrzebuje też statycznego fizycznego VLAN-u do zarządzania lub vMotion przed osiągnięciem vCenter?',
          a: 'B1-B2: Można dodać Physical Domain obok VMM Domain na `AEP-VMWARE-ESX` (z rozłącznymi pulami VLAN) albo użyć statycznego bloku enkapsulacji w puli VMM / statycznego nadpisania. Szczegóły Senior: EuroForge utrzymuje zarządzanie/vMotion ESXi w rozłącznym bloku statycznym (`vlan 105-106` w `VP-PHYS-STATIC`) i podpina `PHYS-DOM-PROD` WYŁĄCZNIE do EPG zarządzania/bootstrap, LUB przypina statyczny blok `105-106 static` obok `1100-1199 dynamic` w `VMM-DOM-VMWARE` bez nakładania zakresów. Dopytanie: Dlaczego bloki statyczne i dynamiczne nigdy nie mogą się nakładać? APIC może przydzielić w VMM VLAN zajęty już statycznie, powodując kolizję w czasie pracy.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier proponuje scalenie PHYS-DOM-PROD i L3DOM-WAN-BGP w jednym AEP-FABRIC, aby przełączniki brzegowe i serwerowe dzieliły jeden szablon. Wyjaśnij, dlaczego łamie to ład bezpieczeństwa.',
          a: 'B1-B2: Połączenie serwerowych domen fizycznych i domen WAN L3Out w jednym AEP pozwala portom L3Out przenosić produkcyjne sieci VLAN serwerów oraz naraża porty serwerowe na sieci L3Out. Szczegóły Senior: W EuroForge `Pod 1` `ALPHA-BL-105/106` (`AEP-BORDER-WAN`) utrzymują sesje eBGP (`AS 65100` <-> `65500`) z `WAN-RTR-01/02` na `VP-L3OUT-STATIC` (`3901-3910`). Scalenie AEP powoduje, że przypadkowy `infraGeneric` lub błędny `fvRsPathAtt` może wypuścić segmenty L2 serwerów w stronę WAN. Ścisła separacja AEP (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`) gwarantuje brak wycieków między rolami. Dopytanie: Jak automatycznie kontrolować czystość AEP? Audytując `moquery -c infraRsDomP` w walidacji CI/CD.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 5. aci5d3-acc-static-binding-encapsulation
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-static-binding-encapsulation',
    {
      title: 'Асоціація EPG із Доменом (fvRsDomAtt), статична привʼязка (fvRsPathAtt) та інкапсуляції regular Tagged vs native 802.1P vs untagged',
      designBrief:
        'Опануйте статичні привʼязки Tenant EPG (fvRsDomAtt + fvRsPathAtt), поведінку кадрів 802.1Q на рівні проводу в режимах regular, native (802.1P) та untagged, а також прапори розгортання immediate проти lazy.',
      overview:
        'Навіть із повним ланцюжком Fabric Access Policy жоден EPG не отримує трафік на фізичному порту, доки під `fvAEPg` не існують два обʼєкти Tenant MIT: **Domain Association (`fvRsDomAtt`)** та **Static Path Binding (`fvRsPathAtt`)**. У `fvRsPathAtt` неправильний вибір режиму інкапсуляції — `regular` (Trunk), `native` (802.1P) або `untagged` (Access) — визначає, чи очікує leaf заголовки `802.1Q` на вході та чи знімає тег на виході.',
      keyConcepts: [
        {
          term: 'Подвійна вимога: fvRsDomAtt + fvRsPathAtt',
          detail: '`fvRsDomAtt` повʼязує `EPG-DB` із `PHYS-DOM-PROD` (авторизуючи пул VLAN), тоді як `fvRsPathAtt` привʼязує `EPG-DB` до порту чи vPC (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`) з `encap="vlan-103"`. Створення `fvRsPathAtt` без `fvRsDomAtt` лишає привʼязку нерозгорнутою з помилкою `F0469` (`domain-not-configured`).'
        },
        {
          term: 'Режим regular (Tagged Trunk)',
          detail: 'Еквівалент `switchport trunk allowed vlan 103`. На вході leaf приймає кадри з тегом `802.1Q VLAN 103`, на виході відправляє тегованими `VLAN 103`. Кілька `regular` EPG можуть ділити один транк (`EPG-DB` `vlan-103` + `EPG-ERP-MFG` `vlan-104`).'
        },
        {
          term: 'Режими native (802.1P) проти untagged (Access)',
          detail: '**`untagged` (Access)**: приймає й передає нетеговані кадри (`Node 113 Eth1/5` для `EPG-WEB` `vlan-101`); суворо 1 untagged/native EPG на порт для чистого access-порту без транкових VLAN. **`native` (802.1P)**: приймає нетеговані (або `802.1P` VLAN `0`) кадри на вході й передає нетегованими на виході, дозволяючи співіснування з іншими `regular` тегованими EPG на тому самому транку (напр., PXE-завантаження + теговані робочі VLAN).'
        },
        {
          term: 'Deployment Immediacy (instrImedcy) та Resolution Immediacy',
          detail: 'У `fvRsPathAtt` значення `instrImedcy="immediate"` програмує `PI/PD` VLAN і правила CAM в апаратурі одразу (рекомендовано для bare-metal серверів і PXE); `instrImedcy="lazy"` (`on-demand`) чекає розвʼязання LLDP/CDP/пакету або підняття порту, зменшуючи споживання CAM, але затримуючи старт без LLDP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка тегування 802.1Q у проводах для різних режимів інкапсуляції',
          detail:
            'Матриця вхідного та вихідного тегування на `Node 111 Eth1/10` (`encap vlan-103`):\n```\n  Режим: regular  | Вхід: обовʼязковий тег 802.1Q 103 | Вихід: тег 802.1Q 103   | З транками: ТАК\n  Режим: native   | Вхід: без тегу або 802.1P (tag 0)| Вихід: без тегу           | З транками: ТАК (макс. 1 native)\n  Режим: untagged | Вхід: лише без тегу              | Вихід: без тегу           | З транками: НІ/Access-порт\n```'
        },
        {
          title: 'Обмеження одного Native/Untagged EPG на фізичний порт',
          detail:
            'Оскільки нетегований Ethernet-кадр не має ідентифікатора VLAN, порт leaf не здатен розрізнити, до якого EPG належить нетегований трафік, якщо на `Eth1/10` налаштовані два `native` або `untagged` EPG. APIC блокує другу таку привʼязку помилкою `F0467` (`multiple-untagged-epg` / `native-vlan-conflict`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: звірте конфігурацію `802.1Q` мережевої карти сервера (`eth0.103` тегований проти `eth0` без тегу) до вибору `regular`, `native` чи `untagged` та переконайтеся, що `fvRsDomAtt` уже існує на EPG. Операційний ризик: перемикання активного `fvRsPathAtt` із `regular` на `untagged` (або навпаки) миттєво дропає весь трафік хоста через невідповідність тегів на вході leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: збережіть `moquery -c fvRsPathAtt` цільового EPG перед зміною `mode` або `encap`. Якщо хост втрачає звʼязок після зміни `regular` <-> `native`/`untagged`, поверніть попередній `mode` через REST POST/PATCH за 10 секунд і за потреби очистьте застарілі endpoint-записи (`clear endpoint`).'
        }
      ],
      cliTitles: [
        'Привʼязка EPG-WEB (untagged) та EPG-DB / EPG-ERP-MFG (regular + native) через APIC REST JSON (Simulated evidence)',
        'Перевірка режиму порту, native-тегування та статусу immediacy на Node 111/113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Node 113 Eth1/5` працює в access-режимі без тегу для `EPG-WEB` (`vlan-101`), тоді як `Node 111/112 Po1` (`IPG-VPC-SRV-LACP`) пропускає `EPG-DB` (`vlan-103`, `regular` тегований) разом із `EPG-ERP-MFG` (`vlan-104`, `native` 802.1P) із `instrImedcy="immediate"` і без помилок `F0467`/`F0469`.',
      comparisonTable: {
        title: 'Режими інкапсуляції статичної привʼязки ACI (`fvRsPathAtt`)',
        headers: ['Властивість', '`regular` (Trunk)', '`native` (802.1P)', '`untagged` (Access)'],
        rows: [
          ['Очікуваний вхідний кадр', 'Має містити тег `802.1Q` (`encap`)', 'Без тегу або `802.1P` (VLAN `0`)', 'Лише без тегу'],
          ['Формат вихідного кадру', 'Тегований `802.1Q` VLAN ID (`vlan-103`)', 'Без тегу (тег знімається на виході leaf)', 'Без тегу (тег знімається на виході leaf)'],
          ['Кілька EPG на одному порту', 'Так (багато `regular` + макс. 1 `native`)', 'Так (1 `native` + багато `regular` транків)', 'Одиночний access EPG (макс. 1 untagged/native)'],
          ['Типове навантаження EuroForge', 'Тегований Linux `bond0.103`, ESXi, транки комутаторів', 'PXE/менеджмент без тегу + теговані app VLAN', 'Застарілий однопортовий bare-metal (`Node 113 Eth1/5`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Bare-metal сервер на Node 113 Eth1/5 отримує DHCP/ARP лише без VLAN-тегування на NIC або не працює з тегом vlan-101',
          causes: [
            '`fvRsPathAtt` на `EPG-WEB` налаштовано як `mode="untagged"`, тоді як ОС сервера шле тег `eth0.101` (`802.1Q`), або навпаки (`mode="regular"` проти нетегованого інтерфейсу ОС).'
          ],
          resolution: [
            'Узгодьте `fvRsPathAtt` `mode` із конфігурацією ОС: `mode="untagged"` для нетегованих NIC або `mode="regular"` для тегованих підінтерфейсів `eth0.101`.'
          ]
        },
        {
          symptom: 'Додавання EPG-ERP-MFG (vlan-104, mode=native) до IPG-VPC-SRV-LACP падає з помилкою F0467',
          causes: [
            'Інший EPG (напр., `EPG-WEB` `vlan-101`) уже привʼязаний до `IPG-VPC-SRV-LACP` у режимі `mode="native"` або `mode="untagged"`.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'` і переконайтеся, що лише ОДИН EPG має `native`/`untagged`; інший переведіть у `mode="regular"`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація інкапсуляцій regular, native (802.1P) та untagged на портах Pod 1',
        objectives: [
          'Розгорнути `EPG-WEB` (`vlan-101`, `untagged`) на `Node 113 Eth1/5` та `EPG-DB` (`vlan-103`, `regular`) + `EPG-ERP-MFG` (`vlan-104`, `native`) на `IPG-VPC-SRV-LACP`.',
          'Перевірити апаратне програмування VLAN і зафіксувати блокування в APIC при спробі додати другий `native` на ту саму збірку.'
        ],
        steps: [
          'Переконайтеся, що `fvRsDomAtt` -> `PHYS-DOM-PROD` є на `EPG-WEB`, `EPG-DB` та `EPG-ERP-MFG`.',
          'Застосуйте `fvRsPathAtt` з `instrImedcy="immediate"` і перевірте `show interface switchport` та `show vlan extended` на `Node 111` і `Node 113`.',
          'Спробуйте додати конфліктний другий `native` EPG на `IPG-VPC-SRV-LACP`, спостерігаючи відхилення `F0467`, і приберіть його.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому операційна різниця між mode="native" (802.1P) та mode="untagged" (Access) у привʼязці fvRsPathAtt в ACI?',
          a: 'B1-B2: Обидва режими передають і приймають нетегований трафік для одного VLAN, але `native` призначений для співіснування на транку поруч із тегованими `regular` EPG, а `untagged` — для чистого одиночного access-порту. Деталі Senior: З `mode="untagged"` `Node 113 Eth1/5` обслуговує `EPG-WEB` (`vlan-101`) як традиційний access-порт. З `mode="native"` (`802.1P`) `Node 111/112 Po1` знімає теги `vlan-104` на виході й приймає нетеговані кадри на вході, одночасно пропускаючи `regular` тегований `vlan-103` (`EPG-DB`). Уточнення: Скільки `native` або `untagged` EPG можуть ділити один порт? Суворо один — другий викликає `F0467`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому для статичних привʼязок bare-metal серверів зазвичай варто виставляти Deployment Immediacy (instrImedcy) у "immediate", а не "on-demand" (lazy)?',
          a: 'B1-B2: `immediate` програмує VLAN і політику на leaf одразу, тоді як `on-demand` чекає розвʼязання порту/сусіда й може затримувати мовчазні хости або PXE-завантаження. Деталі Senior: З `instrImedcy="immediate"` `Node 111` інсталює `PI/PD` VLAN `103` і правила `EPG-DB` в TCAM одразу після коміту — тож перший ARP чи PXE DHCP відпрацьовує миттєво. З `lazy` хости без LLDP/CDP ризикують втратити перші пакети до завершення розвʼязання. Уточнення: Коли корисний `lazy`? У масштабних VMM-доменах (`VMM-DOM-VMWARE`), щоб не витрачати TCAM на leaf-комутаторах без активних ВМ конкретного EPG.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Інженер створює fvRsPathAtt на EPG-DB із вказівкою IPG-VPC-SRV-LACP та encap vlan-103, але show vlan extended на Node 111 порожній. Якого звʼязку на боці тенанта зазвичай не вистачає?',
          a: 'B1-B2: Забули привʼязати Physical Domain (`fvRsDomAtt` -> `PHYS-DOM-PROD`) до `EPG-DB`. Деталі Senior: `fvRsPathAtt` визначає лише *куди* (`Node 111/112`) і *який encap* (`vlan-103`), тоді як `fvRsDomAtt` дає EPG право взяти `vlan-103` із `PHYS-DOM-PROD` (`VP-PHYS-STATIC`). Без `fvRsDomAtt` APIC не може перевірити пул VLAN проти `AEP-PROD-SERVERS`, піднімає `F0469` (`domain-not-configured`) і не програмує `Node 111`. Уточнення: Чи програмує порт сам лише `fvRsDomAtt`? Ні — для статичних привʼязок потрібні обидва: `fvRsDomAtt` і `fvRsPathAtt`.',
          difficulty: 'Senior'
        },
        {
          q: 'Міграція застарілого сервера вимагає перевести Node 113 Eth1/5 із нетегованого vlan-101 (EPG-WEB) у двовлановий транк із нетегованим vlan-101 і тегованим vlan-102 (EPG-APP) з мінімальним простоєм. Сплануйте точний перехід.',
          a: 'B1-B2: Спочатку змініть `EPG-WEB` з `untagged` на `native` (`802.1P`), зберігши `vlan-101` нетегованим у проводі, а потім додайте `EPG-APP` (`vlan-102`, `regular`) перед налаштуванням `eth0.102` в ОС Linux. Деталі Senior: Перехід `EPG-WEB` із `mode="untagged"` на `mode="native"` не змінює нетегованих кадрів для `10.101.1.x`, знімаючи обмеження одиночного порту. Після коміту `EPG-APP` (`fvRsDomAtt: PHYS-DOM-PROD`, `fvRsPathAtt: vlan-102, regular`) і перевірки `show vlan extended` налаштовуйте `eth0.102` на сервері. Відкат: видалити `EPG-APP` `fvRsPathAtt` і повернути `untagged`. Уточнення: Чому не можна переводити `EPG-WEB` у `regular`? Це миттєво обірве нетегований трафік `10.101.1.x`.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Powiązanie EPG z domeną (fvRsDomAtt), statyczne dowiązanie ścieżki (fvRsPathAtt) oraz enkapsulacje regular Tagged vs native 802.1P vs untagged',
      designBrief:
        'Opanuj statyczne dowiązania Tenant EPG (fvRsDomAtt + fvRsPathAtt), zachowanie ramek 802.1Q na przewodzie w trybach regular, native (802.1P) oraz untagged, a także flagi wdrożenia immediate vs lazy.',
      overview:
        'Nawet przy kompletnym łańcuchu Fabric Access Policy żaden EPG nie odbiera ruchu na porcie fizycznym, dopóki pod `fvAEPg` nie istnieją dwa obiekty Tenant MIT: **Domain Association (`fvRsDomAtt`)** i **Static Path Binding (`fvRsPathAtt`)**. W obiekcie `fvRsPathAtt` błędny dobór trybu enkapsulacji — `regular` (Trunk), `native` (802.1P) lub `untagged` (Access) — decyduje o tym, czy leaf oczekuje nagłówków `802.1Q` na wejściu oraz czy zdejmuje tag na wyjściu.',
      keyConcepts: [
        {
          term: 'Podwójny wymóg: fvRsDomAtt + fvRsPathAtt',
          detail: '`fvRsDomAtt` łączy `EPG-DB` z `PHYS-DOM-PROD` (autoryzując pulę VLAN), podczas gdy `fvRsPathAtt` wiąże `EPG-DB` z portem lub vPC (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`) z `encap="vlan-103"`. Utworzenie `fvRsPathAtt` bez `fvRsDomAtt` pozostawia dowiązanie niewdrożone z błędem `F0469` (`domain-not-configured`).'
        },
        {
          term: 'Tryb regular (Tagged Trunk)',
          detail: 'Odpowiednik `switchport trunk allowed vlan 103`. Na wejściu leaf akceptuje ramki tagowane `802.1Q VLAN 103`, na wyjściu wysyła ramki z tagiem `VLAN 103`. Wiele EPG w trybie `regular` może współdzielić ten sam trunk (`EPG-DB` `vlan-103` + `EPG-ERP-MFG` `vlan-104`).'
        },
        {
          term: 'Tryby native (802.1P) vs untagged (Access)',
          detail: '**`untagged` (Access)**: akceptuje i wysyła wyłącznie ramki nietagowane (`Node 113 Eth1/5` dla `EPG-WEB` `vlan-101`); maksymalnie 1 untagged/native EPG na port dla czystego portu dostępowego. **`native` (802.1P)**: akceptuje ramki nietagowane (lub `802.1P` VLAN `0`) na wejściu i wysyła nietagowane na wyjściu, współistniejąc z innymi tagowanymi `regular` EPG na tym samym trunku (np. rozruch PXE + tagowane VLAN-y robocze).'
        },
        {
          term: 'Deployment Immediacy (instrImedcy) oraz Resolution Immediacy',
          detail: 'W `fvRsPathAtt` opcja `instrImedcy="immediate"` natychmiast programuje `PI/PD` VLAN i wpisy CAM w sprzęcie leafa (zalecane dla serwerów bare-metal oraz PXE); `instrImedcy="lazy"` (`on-demand`) czeka na rozpoznanie LLDP/CDP/pakietu lub podniesienie portu, oszczędzając CAM kosztem opóźnienia startu bez LLDP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie tagowania 802.1Q na przewodzie dla poszczególnych trybów enkapsulacji',
          detail:
            'Macierz tagowania wejścia i wyjścia na `Node 111 Eth1/10` (`encap vlan-103`):\n```\n  Tryb: regular  | Wejście: wymagany tag 802.1Q 103 | Wyjście: tag 802.1Q 103   | Z trunkami: TAK\n  Tryb: native   | Wejście: brak tagu lub 802.1P (0)| Wyjście: bez tagu          | Z trunkami: TAK (maks. 1 native)\n  Tryb: untagged | Wejście: tylko bez tagu          | Wyjście: bez tagu          | Z trunkami: NIE/Port dostępowy\n```'
        },
        {
          title: 'Wymuszenie maksymalnie jednego Native/Untagged EPG na port fizyczny',
          detail:
            'Ponieważ nietagowana ramka Ethernet nie niesie identyfikatora VLAN, port leafa nie potrafi rozróżnić, do którego EPG należy nietagowany ruch, jeśli dwa EPG mają `native` lub `untagged` na `Eth1/10`. APIC blokuje drugie dowiązanie `native`/`untagged` na tej samej ścieżce błędem `F0467` (`multiple-untagged-epg` / `native-vlan-conflict`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj konfigurację `802.1Q` na karcie NIC serwera (`eth0.103` tagowany vs `eth0` nietagowany) przed wyborem `regular`, `native` lub `untagged` oraz potwierdź istnienie `fvRsDomAtt` na EPG. Ryzyko operacyjne: przełączenie aktywnego `fvRsPathAtt` z `regular` na `untagged` (lub odwrotnie) natychmiast przerywa ruch hosta z powodu niezgodności tagowania na wejściu leafa.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `moquery -c fvRsPathAtt` docelowego EPG przed zmianą `mode` lub `encap`. Jeśli host traci łączność po przełączeniu `regular` <-> `native`/`untagged`, przywróć poprzedni `mode` przez REST POST/PATCH w 10 sekund i w razie potrzeby wyczyść stare wpisy endpointów (`clear endpoint`).'
        }
      ],
      cliTitles: [
        'Dowiązanie EPG-WEB (untagged) oraz EPG-DB / EPG-ERP-MFG (regular + native) przez APIC REST JSON (Simulated evidence)',
        'Weryfikacja trybu portu, tagowania native i stanu immediacy na Node 111/113 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Node 113 Eth1/5` działa w nietagowanym trybie dostępowym dla `EPG-WEB` (`vlan-101`), natomiast `Node 111/112 Po1` (`IPG-VPC-SRV-LACP`) przenosi `EPG-DB` (`vlan-103`, `regular` tagowany) razem z `EPG-ERP-MFG` (`vlan-104`, `native` 802.1P) przy `instrImedcy="immediate"` i zerowych błędach `F0467`/`F0469`.',
      comparisonTable: {
        title: 'Porównanie trybów enkapsulacji statycznego dowiązania ścieżki (`fvRsPathAtt`)',
        headers: ['Właściwość', '`regular` (Trunk)', '`native` (802.1P)', '`untagged` (Access)'],
        rows: [
          ['Oczekiwana ramka wejściowa', 'Musi mieć tag `802.1Q` zgodny z `encap`', 'Nietagowana lub `802.1P` (VLAN `0`)', 'Wyłącznie nietagowana'],
          ['Format ramki wyjściowej', 'Tagowana `802.1Q` VLAN ID (`vlan-103`)', 'Nietagowana (tag zdjęty przy wyjściu z leaf)', 'Nietagowana (tag zdjęty przy wyjściu z leaf)'],
          ['Wiele EPG na jednym porcie', 'Tak (wiele `regular` + maks. 1 `native`)', 'Tak (1 `native` + wiele trunków `regular`)', 'Pojedynczy access EPG (maks. 1 untagged/native)'],
          ['Typowe obciążenie EuroForge', 'Tagowany Linux `bond0.103`, ESXi, trunki przełączników', 'PXE/zarządzanie bez tagu + tagowane VLAN aplikacji', 'Starszy pojedynczy serwer bare-metal (`Node 113 Eth1/5`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer bare-metal na Node 113 Eth1/5 otrzymuje DHCP/ARP tylko bez tagowania VLAN na karcie NIC albo całkowicie zawodzi z tagiem vlan-101',
          causes: [
            '`fvRsPathAtt` na `EPG-WEB` ustawiono jako `mode="untagged"`, podczas gdy karta serwera wysyła tag `eth0.101` (`802.1Q`), albo odwrotnie (`mode="regular"` wobec nietagowanego interfejsu OS).'
          ],
          resolution: [
            'Dopasuj `fvRsPathAtt` `mode` do konfiguracji OS: użyj `mode="untagged"` dla nietagowanych NIC lub `mode="regular"` dla tagowanych podinterfejsów `eth0.101`.'
          ]
        },
        {
          symptom: 'Dodanie EPG-ERP-MFG (vlan-104, mode=native) do IPG-VPC-SRV-LACP kończy się błędem F0467',
          causes: [
            'Inny EPG (np. `EPG-WEB` `vlan-101`) jest już dowiązany do `IPG-VPC-SRV-LACP` w trybie `mode="native"` lub `mode="untagged"`.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'` i upewnij się, że maksymalnie JEDEN EPG ma `native`/`untagged`; drugi przestaw na `mode="regular"`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja enkapsulacji regular, native (802.1P) oraz untagged na portach Pod 1',
        objectives: [
          'Wdrożyć `EPG-WEB` (`vlan-101`, `untagged`) na `Node 113 Eth1/5` oraz `EPG-DB` (`vlan-103`, `regular`) + `EPG-ERP-MFG` (`vlan-104`, `native`) na `IPG-VPC-SRV-LACP`.',
          'Zweryfikować sprzętowe programowanie VLAN i zaobserwować blokadę APIC przy dodaniu drugiego `native` do tej samej wiązki.'
        ],
        steps: [
          'Sprawdź obecność `fvRsDomAtt` -> `PHYS-DOM-PROD` na `EPG-WEB`, `EPG-DB` i `EPG-ERP-MFG`.',
          'Zastosuj `fvRsPathAtt` z `instrImedcy="immediate"` i zweryfikuj `show interface switchport` oraz `show vlan extended` na `Node 111` i `Node 113`.',
          'Przetestuj dodanie konfliktowego drugiego `native` EPG na `IPG-VPC-SRV-LACP`, aby zobaczyć odrzucenie `F0467`, następnie wycofaj.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica operacyjna między mode="native" (802.1P) a mode="untagged" (Access) w dowiązaniu fvRsPathAtt w ACI?',
          a: 'B1-B2: Oba tryby przesyłają i odbierają ruch nietagowany dla jednego VLAN-u, lecz `native` służy do współistnienia na trunku obok tagowanych `regular` EPG, natomiast `untagged` przeznaczony jest do czystego portu dostępowego z jednym EPG. Szczegóły Senior: Z `mode="untagged"` `Node 113 Eth1/5` obsługuje `EPG-WEB` (`vlan-101`) jako klasyczny port access. Z `mode="native"` (`802.1P`) `Node 111/112 Po1` zdejmuje tag `vlan-104` przy wysyłaniu i akceptuje nietagowane ramki na wejściu, przenosząc jednocześnie tagowany `regular` `vlan-103` (`EPG-DB`). Dopytanie: Ile `native` lub `untagged` EPG może dzielić jeden port? Ściśle jeden — drugi powoduje błąd `F0467`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przy statycznych dowiązaniach bare-metal należy ustawiać Deployment Immediacy (instrImedcy) na "immediate" zamiast "on-demand" (lazy)?',
          a: 'B1-B2: `immediate` programuje VLAN i politykę na leafie od razu, podczas gdy `on-demand` czeka na rozwiązanie portu/sąsiada i potrafi opóźniać ciche hosty lub rozruch PXE. Szczegóły Senior: Z `instrImedcy="immediate"` `Node 111` instaluje `PI/PD` VLAN `103` i reguły `EPG-DB` w TCAM natychmiast po zatwierdzeniu — więc pierwsze ARP lub PXE DHCP przechodzi bez zwłoki. Z `lazy` hosty bez LLDP/CDP mogą gubić pierwsze pakiety. Dopytanie: Kiedy `lazy` ma sens? W dużych domenach VMM (`VMM-DOM-VMWARE`), gdzie setki EPG nie powinny zajmować TCAM na leafach bez uruchomionych VM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Inżynier tworzy fvRsPathAtt na EPG-DB wskazując IPG-VPC-SRV-LACP z encap vlan-103, jednak show vlan extended na Node 111 jest pusty. Jakiego powiązania po stronie dzierżawcy zazwyczaj brakuje?',
          a: 'B1-B2: Zapomniano podpiąć Physical Domain (`fvRsDomAtt` -> `PHYS-DOM-PROD`) do `EPG-DB`. Szczegóły Senior: `fvRsPathAtt` określa jedynie *gdzie* (`Node 111/112`) i *jaki encap* (`vlan-103`), podczas gdy `fvRsDomAtt` upoważnia EPG do pobrania `vlan-103` z `PHYS-DOM-PROD` (`VP-PHYS-STATIC`). Bez `fvRsDomAtt` APIC nie może zwalidować puli VLAN względem `AEP-PROD-SERVERS`, zgłasza błąd `F0469` (`domain-not-configured`) i nie programuje `Node 111`. Dopytanie: Czy samo `fvRsDomAtt` wystarczy do zaprogramowania portu? Nie — dla statycznych ścieżek wymagane są oba obiekty: `fvRsDomAtt` i `fvRsPathAtt`.',
          difficulty: 'Senior'
        },
        {
          q: 'Migracja starszego serwera wymaga zmiany Node 113 Eth1/5 z nietagowanego vlan-101 (EPG-WEB) na dwuwlanowy trunk z nietagowanym vlan-101 oraz tagowanym vlan-102 (EPG-APP) przy minimalnej przerwie. Zaplanuj dokładne przełączenie.',
          a: 'B1-B2: Zmień najpierw `EPG-WEB` z `untagged` na `native` (`802.1P`), zachowując nietagowany `vlan-101` na przewodzie, a następnie dodaj `EPG-APP` (`vlan-102`, `regular`) przed konfiguracją `eth0.102` na hoście Linux. Szczegóły Senior: Przełączenie `EPG-WEB` z `mode="untagged"` na `mode="native"` utrzymuje nietagowane ramki dla `10.101.1.x` i znosi ograniczenie pojedynczego portu. Po wdrożeniu `EPG-APP` (`fvRsDomAtt: PHYS-DOM-PROD`, `fvRsPathAtt: vlan-102, regular`) i sprawdzeniu `show vlan extended` dodaj `eth0.102` w systemie operacyjnym. Wycofanie: usuń `EPG-APP` `fvRsPathAtt` i przywróć `untagged`. Dopytanie: Dlaczego nie zmienić `EPG-WEB` na `regular`? To natychmiast zerwałoby nietagowany ruch `10.101.1.x`.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 6. aci5d3-acc-workflows-01-to-05-servers
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-workflows-01-to-05-servers',
    {
      title: 'ACI Connection Workflows #01–#05: одиночний фізичний сервер, теговані/нетеговані порти, Linux Active-Backup та LACP',
      designBrief:
        'Виконуйте стандартизовані наскрізні сценарії підключення ACI Connection Workflows #01–#05 для одиночних серверів, тегованих/нетегованих портів, Linux active-backup bonding та Linux 802.3ad LACP vPC у Pod 1.',
      overview:
        'Збої в продакшені ACI рідко спричинені екзотичними функціями — зазвичай вони виникають під час рутинного підключення серверів, коли пропускають залежність або неузгоджують teaming ОС із політиками IPG. Цей розділ визначає **ACI Connection Workflow #01** – **ACI Connection Workflow #05** як повні аудитовані runbook-и для single-homed і dual-homed Linux-серверів на `ALPHA-LEAF-101/102/103` (`Node 111..113`).',
      keyConcepts: [
        {
          term: 'Workflows #01–#03 (варіанти одиночного фізичного сервера)',
          detail: 'Workflow #01 закладає базовий цикл Access Port (`SWP-LEAF-113` -> `IFP-LEAF-113` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`). Workflow #02 привʼязує `mode="regular"` для `802.1Q` тегованих NIC (`eth0.101`). Workflow #03 привʼязує `mode="untagged"` для нетегованих інтерфейсів ОС (`eth0`).'
        },
        {
          term: 'Workflow #04 (Linux Active-Backup Bonding mode=1)',
          detail: 'Використовує два незалежні Access Port IPG (`IPG-ACC-SINGLE` на `Node 111 Eth1/6` і `Node 112 Eth1/6`) — НІКОЛИ vPC IPG чи LACP — плюс однакові `fvRsPathAtt` на обох leaf та `arp_interval` / `miimon` перемикання на хості.'
        },
        {
          term: 'Workflow #05 (Linux 802.3ad LACP Bonding mode=4)',
          detail: 'Обʼєднує `Node 111` + `Node 112` `Eth1/10` за унікальним `vPC` IPG (`IPG-VPC-SRV-LACP`, `lagT=node`, `LACP Active`), узгодженим із Linux `mode=802.3ad`, та привʼязує `fvRsPathAtt` до `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`.'
        },
        {
          term: 'Єдиний 9-пунктовий операційний чеклист',
          detail: 'Кожен сценарій EuroForge обовʼязково включає: Required objects, Object dependencies, Planning inputs, Config/verification, Expected endpoint learning, Failure points, Troubleshooting, Operational risk та Rollback.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Connection Workflow #01: Одиночний фізичний сервер (базовий життєвий цикл Access Port)',
          detail: [
            '**Required objects:** `SWP-LEAF-113` (`infraNodeP`), `IFP-LEAF-113` (`infraAccPortP`), `IFS-APP-ACC-05` (`infraHPortS`), `IPG-ACC-SINGLE` (`infraAccPortGrp`), `AEP-PROD-SERVERS` (`infraAttEntityP`), `PHYS-DOM-PROD` (`physDomP`), `VP-PHYS-STATIC` (`fvnsVlanInstP`), `EPG-WEB` (`fvAEPg`), `fvRsDomAtt`, `fvRsPathAtt`.',
            '**Object dependencies:** `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-APP-ACC-05` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`; перетин з `EPG-WEB` -> `fvRsDomAtt(PHYS-DOM-PROD)` + `fvRsPathAtt(paths-113/pathep-[eth1/5])`.',
            '**Planning inputs:** Leaf `Node 113`, порт `Eth1/5`, швидкість/FEC (`25G auto/RS-FEC`), MAC/IP сервера (`10.101.1.15/24`), цільовий `EPG-WEB` (`BD-WEB-101`), VLAN `101` у `101-120`, BPDU Guard ON, MCP ON.',
            '**Config/verification:** Застосуйте `SWP/IFP/IPG` + `fvRsDomAtt` + `fvRsPathAtt` (`immediate`); перевірте через `moquery -c fvRsPathAtt`, `show interface eth1/5 status`, `show vlan extended` та `show zoning-rule` на `Node 113`.',
            '**Expected endpoint learning:** `show endpoint vlan 101` на `Node 113` вивчає `Local` MAC + IP `10.101.1.15` на `eth1/5` (`BD-WEB-101` / `VRF-PROD`) після першого ARP/GARP; інші leaf бачать віддалений VTEP `Node 113`.',
            '**Failure points:** Відсутній `fvRsDomAtt`, `vlan-101` поза `VP-PHYS-STATIC`, перетин `Eth1/5` іншим `infraPortBlk` або невідповідність FEC `25G` SFP28.',
            '**Troubleshooting:** Перевірте `moquery -c faultInst` на `F0467`/`F0469`, `show vlan extended` для `vlan-101` на `eth1/5`, та `show interface eth1/5 transceiver details`.',
            '**Operational risk:** Редагування спільного `IPG-ACC-SINGLE` наживо перериває всі інші access-сервери на цьому IPG.',
            '**Rollback:** Видаліть `fvRsPathAtt` (`paths-113/pathep-[eth1/5]`) і селектор `IFS-APP-ACC-05` (або відновіть APIC `configSnapshot`), не чіпаючи спільний `IPG-ACC-SINGLE`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #02: Тегований серверний порт (802.1Q Trunk Single Host)',
          detail: [
            '**Required objects:** Той самий ланцюжок доступу, що й у Workflow #01, плюс `EPG-APP` (`vlan-102`, `mode="regular"`) і `EPG-DB` (`vlan-103`, `mode="regular"`).',
            '**Object dependencies:** Обидва EPG мають містити `fvRsDomAtt` -> `PHYS-DOM-PROD` та `fvRsPathAtt` -> `paths-113/pathep-[eth1/5]` з `mode="regular"`.',
            '**Planning inputs:** Модуль `8021q` у Linux (`eth0.102` `10.102.1.20/24`, `eth0.103` `10.103.1.20/24`), MTU `1500`/`9000`, вільні VLAN `102` і `103` у `VP-PHYS-STATIC`.',
            '**Config/verification:** Закомітьте `fvRsPathAtt` `mode="regular"` для `vlan-102` та `vlan-103`; перевірте `show interface eth1/5 switchport` (trunk `102,103`) і `show vlan extended`.',
            '**Expected endpoint learning:** `show endpoint` на `Node 113` записує MAC хоста окремо в `BD-APP-102` (`vlan-102`) і `BD-DB-103` (`vlan-103`) на `eth1/5`.',
            '**Failure points:** Хост шле нетеговані кадри, не завантажив `8021q`, або `vlan-102` відсутній у `VP-PHYS-STATIC`.',
            '**Troubleshooting:** Запустіть `tcpdump -i eth0 -e -n` на хості для перевірки тегу `802.1Q`, а також `show interface eth1/5 counters` і `show vlan extended` на `Node 113`.',
            '**Operational risk:** Переведення наявного `untagged` порту в `regular` миттєво обриває нетегований менеджмент хоста без `eth0.101`.',
            '**Rollback:** Видаліть нові `fvRsPathAtt` (`vlan-102`/`103`) або поверніть `mode="untagged"` для мігрованого інтерфейсу.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #03: Нетегований серверний порт (Single Access EPG)',
          detail: [
            '**Required objects:** `SWP-LEAF-113`, `IFP-LEAF-113`, `IFS-APP-ACC-05`, `IPG-ACC-SINGLE`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-WEB` (`fvRsDomAtt` + `fvRsPathAtt` з `encap="vlan-101"`, `mode="untagged"`).',
            '**Object dependencies:** На `paths-113/pathep-[eth1/5]` дозволений суворо ОДИН `fvRsPathAtt` із `mode="untagged"` (або `native`); вимагає `PHYS-DOM-PROD` з `vlan-101`.',
            '**Planning inputs:** Leaf `Node 113`, `Eth1/5`, нетегований `eth0` (`10.101.1.15/24`, GW `10.101.1.1`), вимога PXE/IPMI (`instrImedcy="immediate"`).',
            '**Config/verification:** Застосуйте `fvRsPathAtt` `mode="untagged"` `instrImedcy="immediate"`; перевірте `show interface eth1/5 switchport` (`Access Mode VLAN: vlan-101`) і `show endpoint vlan 101`.',
            '**Expected endpoint learning:** Нетеговані вхідні кадри класифікуються в `EPG-WEB` (`BD-WEB-101`, `10.101.1.15` локально на `Eth1/5`), вихідні кадри йдуть без тегу.',
            '**Failure points:** Привʼязка другого `untagged`/`native` EPG (`F0467`), `instrImedcy="lazy"` під час PXE або теговані кадри від хоста.',
            '**Troubleshooting:** Переконайтеся через `moquery -c fvRsPathAtt`, що на `eth1/5` є рівно один `untagged` запис; перевірте `input discard` у лічильниках порту.',
            '**Operational risk:** Випадкова зміна `untagged` на `regular` миттєво блокує PXE/OOB/застарілі хости.',
            '**Rollback:** Поверніть `fvRsPathAtt` у `mode="untagged"` `encap="vlan-101"` `instrImedcy="immediate"` або видаліть конфліктний другий EPG.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #04: Linux Active-Backup Bonding (mode=1) між двома Leaf',
          detail: [
            '**Required objects:** `SWP-LEAF-111` + `IFP-LEAF-111` (`Eth1/6` -> `IPG-ACC-SINGLE`), `SWP-LEAF-112` + `IFP-LEAF-112` (`Eth1/6` -> `IPG-ACC-SINGLE`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-APP` (`fvRsDomAtt` + ДВА `fvRsPathAtt`: `paths-111/pathep-[eth1/6]` і `paths-112/pathep-[eth1/6]`).',
            '**Object dependencies:** Незалежні `infraAccPortGrp` (`IPG-ACC-SINGLE`) на ОБОХ leaf (БЕЗ vPC IPG і БЕЗ LACP) та ідентичні `fvRsPathAtt` (`vlan-102`, `immediate`) на обох leaf.',
            '**Planning inputs:** Linux `bond0` (`mode=active-backup`, `miimon=100`, `primary=eno1`), кабелі у `Node 111 Eth1/6` та `Node 112 Eth1/6`.',
            '**Config/verification:** Перевірте `show vlan extended` для `vlan-102` на `Eth1/6` ОБОХ `Node 111` і `Node 112`; протестуйте ручне перемикання активного лінку.',
            '**Expected endpoint learning:** Активний slave (`Node 111 Eth1/6`) тримає локальний MAC/IP `10.102.1.30`; при перемиканні GARP миттєво переносить локальний запис у `Node 112 Eth1/6`.',
            '**Failure points:** Використання `vPC` IPG (`lagT=node`) із `LACP Active` (блокує порти!), пропуск `fvRsPathAtt` на `Node 112` (відмова під час перемикання!).',
            '**Troubleshooting:** Перевірте `/proc/net/bonding/bond0` (`Currently Active Slave`) та `show endpoint mac <bond-mac>` на `Node 111` і `Node 112`.',
            '**Operational risk:** Без `fvRsPathAtt` на `Node 112 Eth1/6` сервер здається робочим до першого перезавантаження `Node 111`.',
            '**Rollback:** Поверніть активний slave на `eno1` (`Node 111`), перевірте `show endpoint` і виправте привʼязки на `Node 112`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #05: Linux LACP (802.3ad / mode=4) сервер до ACI vPC',
          detail: [
            '**Required objects:** `fabricExplicitGEp` (`111-112`), `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-10` (`Eth1/10`), унікальний `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`, `POL-LACP-ACTIVE`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-DB` (`vlan-103`), `EPG-ERP-MFG` (`vlan-104`).',
            '**Object dependencies:** `Node 111` + `Node 112` обʼєднані у `fabricExplicitGEp`; `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` (ексклюзивно для цього хоста!) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`; EPG привʼязують `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`.',
            '**Planning inputs:** Linux `bond0` (`mode=802.3ad`, `lacp_rate`, `xmit_hash_policy=layer3+4`), `bond0.103` (`10.103.1.40/24`), `bond0.104` (`10.104.1.40/24`), `Node 111/112 Eth1/10`.',
            '**Config/verification:** Перевірте `show vpc extended` (`Po1` up на обох leaf), `show lacp interface eth1/10` та `/proc/net/bonding/bond0` (однаковий `Aggregator ID` на обох NIC).',
            '**Expected endpoint learning:** Обидва `Node 111` і `Node 112` локально вивчають `10.103.1.40` / `10.104.1.40` на `Po1` (`IPG-VPC-SRV-LACP`) через vPC-синхронізацію.',
            '**Failure points:** Спільний `IPG-VPC-SRV-LACP` на іншому хості, розбіжність `lacp_rate` / `passive` з обох боків або перетин `Eth1/10` у `IFP-LEAF-111`.',
            '**Troubleshooting:** Виконайте `show port-channel summary` і `show lacp counters eth1/10` на `Node 111` та `Node 112`; два різні `Aggregator ID` у Linux доводять `lagT=link` або збій домену vPC.',
            '**Operational risk:** Зміна `lacpLagPol` на спільному `POL-LACP-*` перериває всі vPC, що посилаються на цю політику.',
            '**Rollback:** Видаліть `fvRsPathAtt` на `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` або тримайте один NIC у standalone на `Node 113` під час відкату.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевіряйте фізичних сусідів (`show lldp neighbors`), драйвер Linux bonding (`mode=1` проти `802.3ad`) та унікальність назв vPC IPG до коміту змін в APIC. Операційний ризик: поєднання `mode=1` active-backup із `LACP Active` vPC IPG або поділ одного vPC IPG між двома серверами миттєво призводить до блокування портів або розриву пучка.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зробіть APIC `configSnapshot` і резервну копію `/etc/netplan/` на хості перед включенням портів. Будь-який проблемний сценарій `#01–#05` ізолюється менш ніж за 60 секунд видаленням лише хостових `fvRsPathAtt` та `infraHPortS` (без видалення спільних `IPG-ACC-SINGLE` або `AEP-PROD-SERVERS`).'
        }
      ],
      cliTitles: [
        'Команди верифікації Workflow #04 та #05 на APIC, Leaf і Linux-хості (Simulated evidence)',
        'Привʼязка Linux LACP-сервера Workflow #05 (EPG-DB + EPG-ERP-MFG) через REST JSON (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): сценарії `#01–#03` піднімають `Node 113 Eth1/5` (`regular` або `untagged`), Workflow `#04` забезпечує незалежні `Eth1/6` на `Node 111` і `Node 112` із чистим GARP-перемиканням active-backup, а Workflow `#05` утворює `Po1` (`vPC` `802.3ad`) на `Node 111/112` з єдиним `Aggregator ID` у Linux `bond0`.',
      comparisonTable: {
        title: 'Швидка інженерна матриця ACI Connection Workflows #01–#05',
        headers: ['Сценарій', 'Тип Leaf IPG', 'Конфігурація NIC хоста', 'Режим і ціль `fvRsPathAtt`'],
        rows: [
          ['`ACI Connection Workflow #01`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Одиночний NIC (базовий цикл)', '`paths-113/pathep-[eth1/5]`'],
          ['`ACI Connection Workflow #02`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Одиночний NIC `802.1Q` (`eth0.102/103`)', '`mode="regular"` на `paths-113/pathep-[eth1/5]`'],
          ['`ACI Connection Workflow #03`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Одиночний нетегований NIC (`eth0`)', '`mode="untagged"` на `paths-113/pathep-[eth1/5]`'],
          ['`ACI Connection Workflow #04`', '2x `infraAccPortGrp` (БЕЗ vPC/LACP)', 'Linux `mode=1` (`active-backup`)', '2x `paths-111` і `paths-112` `[eth1/6]`'],
          ['`ACI Connection Workflow #05`', '`infraAccBndlGrp` (`lagT=node`, LACP Active)', 'Linux `mode=802.3ad` (`bond0.103/104`)', '`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Workflow #04 хост Linux active-backup повністю втрачає мережу, щойно первинний NIC (Node 111) вимикається на обслуговування',
          causes: [
            'Інженер налаштував `fvRsPathAtt` лише на `paths-111/pathep-[eth1/6]`, забувши `paths-112/pathep-[eth1/6]`, або порт на `Node 112` помилково потрапив у vPC LACP.'
          ],
          resolution: [
            'Перевірте через `moquery -c fvRsPathAtt` наявність ОБОХ шляхів (`paths-111` і `paths-112` `[eth1/6]`) та `IPG-ACC-SINGLE` (`infraAccPortGrp`) на обох.'
          ]
        },
        {
          symptom: 'У Workflow #05 Linux bond0 розпадається на два різні Aggregator ID (1 і 2) із втратою 50% пакетів',
          causes: [
            '`IPG-VPC-SRV-LACP` створено з `lagT="link"` замість `lagT="node"`, АБО між `Node 111` і `Node 112` відсутній `fabricExplicitGEp`.'
          ],
          resolution: [
            'Перевірте `fabricExplicitGEp` для `111-112`, перестворіть IPG з `lagT="node"` та впевніться, що `show lacp interface eth1/10` показує однаковий vPC System ID.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання та валідація ACI Connection Workflows #01–#05 у Pod 1',
        objectives: [
          'Перевірити всі 9 контрольних пунктів для сценаріїв `#01`–`#05` на `Node 111`, `Node 112` і `Node 113`.',
          'Порівняти перемикання `mode=1` active-backup із агрегацією `mode=802.3ad` vPC LACP.'
        ],
        steps: [
          'Протестуйте `IPG-ACC-SINGLE` на `Node 113 Eth1/5` (`Workflow #01-#03`) і `Node 111/112 Eth1/6` (`Workflow #04`).',
          'Протестуйте `IPG-VPC-SRV-LACP` (`lagT=node`) на `Node 111/112 Eth1/10` (`Workflow #05`) і перевірте `show vpc extended` + `show endpoint`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Workflow #04 (Linux active-backup mode=1) має використовувати два незалежні Access Port IPG замість vPC IPG?',
          a: 'B1-B2: Linux `mode=1` не використовує LACP і передає лише одним NIC одночасно; привʼязка до vPC LACP призупиняє порти або ламає вивчення MAC. Деталі Senior: У `Workflow #04` `Node 111 Eth1/6` і `Node 112 Eth1/6` використовують `IPG-ACC-SINGLE` (`infraAccPortGrp`) із двома окремими `fvRsPathAtt` (`paths-111/pathep-[eth1/6]` та `paths-112/pathep-[eth1/6]`). На vPC з `LACP Active` обидва порти залишаться в стані suspended. Уточнення: Що буде, якщо забути `fvRsPathAtt` на `Node 112`? Сервер працюватиме на `Node 111` аж до першого перемикання на `Node 112`, що спричинить приховану аварію.',
          difficulty: 'Foundation'
        },
        {
          q: 'Який вивід CLI на leaf у Workflow #05 (Linux 802.3ad LACP) доводить, що Node 111 і Node 112 діють як єдиний партнер vPC LACP, а не два окремі комутатори?',
          a: 'B1-B2: Обидва leaf анонсують однаковий vPC LACP System MAC/ID у `show lacp internal` / `show lacp interface`, а Linux показує один спільний `Aggregator ID` на обох NIC. Деталі Senior: Коли `fabricExplicitGEp` (`111-112`) і `IPG-VPC-SRV-LACP` (`lagT=node`) налаштовані правильно, `Node 111` і `Node 112` ділять віртуальний System ID домену vPC. У Linux `/proc/net/bonding/bond0` обидва інтерфейси мають однаковий `Partner Mac Address` та ідентичний `Aggregator ID`. Уточнення: Що викликає два різні `Aggregator ID` у Linux? Використання `lagT=link` замість `lagT=node` або відсутній `fabricExplicitGEp`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як при поєднанні Workflow #02 (Tagged Server Port) із PXE-завантаженням на тому самому NIC перетворити Workflow #03 без зриву PXE?',
          a: 'B1-B2: Переведіть `fvRsPathAtt` EPG для PXE/провіжингу з `untagged` у `native` (`802.1P`), а робочі EPG додайте як `regular` теговані привʼязки. Деталі Senior: PXE ROM на NIC надсилає нетеговані запити DHCP/TFTP (`vlan-101` у `EPG-WEB`). Режим `mode="native"` приймає нетегований PXE-трафік і паралельно дозволяє `EPG-APP` (`vlan-102`, `regular`) та `EPG-DB` (`vlan-103`, `regular`) працювати після підняття `eth0.102`/`eth0.103` в Linux. Уточнення: Чи можуть два EPG бути `native` на PXE-порту? Ні — максимум один `native` на інтерфейс.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час розгортання Workflow #05 на Node 111/112 Eth1/10 LACP піднімається на Node 111, але Node 112 Eth1/10 лишається у стані suspended (S). Назвіть три головні першопричини.',
          a: 'B1-B2: Або на `Node 112 Eth1/10` діє інший/перетинний селектор Interface Profile, або є проблема з фізичним кабелем/оптикою/FEC, або невідповідність `bond0` у Linux. Деталі Senior: Перевірте по черзі: (1) `moquery -c infraPortBlk` для `Node 112`, чи не перехоплює `Eth1/10` конфліктний `IFP-LEAF-112`; (2) `show vpc consistency-parameters vpc <id>` і `show lacp counters eth1/10` на `Node 112`, чи надходять LACPDU від `eno2`; (3) `show interface eth1/10 transceiver details` і Linux `ethtool eno2` на предмет FEC або переплутаного патч-корду. Уточнення: Чому спершу перевіряють `show lldp neighbors` на обох leaf? LLDP одразу доводить, який саме порт сервера заведено в `Node 112 Eth1/10`.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'ACI Connection Workflows #01–#05: pojedynczy serwer fizyczny, porty tagowane/nietagowane, Linux Active-Backup oraz LACP',
      designBrief:
        'Realizuj standaryzowane procedury uruchomieniowe ACI Connection Workflows #01–#05 dla pojedynczych serwerów, portów tagowanych/nietagowanych, Linux active-backup bonding oraz Linux 802.3ad LACP vPC w Pod 1.',
      overview:
        'Awarie produkcyjne w ACI rzadko wynikają z egzotycznych funkcji — zazwyczaj pojawiają się podczas rutynowego podłączania serwerów, gdy pominie się zależność obiektu albo pomyli tryb karty NIC z polityką IPG na leafie. Ten moduł definiuje **ACI Connection Workflow #01** – **ACI Connection Workflow #05** jako kompletne, audytowalne runbooki dla serwerów Linux single-homed i dual-homed na `ALPHA-LEAF-101/102/103` (`Node 111..113`).',
      keyConcepts: [
        {
          term: 'Workflows #01–#03 (warianty pojedynczego serwera fizycznego)',
          detail: 'Workflow #01 ustanawia bazowy cykl Access Port (`SWP-LEAF-113` -> `IFP-LEAF-113` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`). Workflow #02 wiąże `mode="regular"` dla tagowanych kart `802.1Q` (`eth0.101`). Workflow #03 wiąże `mode="untagged"` dla nietagowanych interfejsów OS (`eth0`).'
        },
        {
          term: 'Workflow #04 (Linux Active-Backup Bonding mode=1)',
          detail: 'Wykorzystuje dwa niezależne Access Port IPG (`IPG-ACC-SINGLE` na `Node 111 Eth1/6` i `Node 112 Eth1/6`) — NIGDY vPC IPG ani LACP — plus identyczne dowiązania `fvRsPathAtt` na obu leafach oraz przełączanie `arp_interval` / `miimon` na hoście.'
        },
        {
          term: 'Workflow #05 (Linux 802.3ad LACP Bonding mode=4)',
          detail: 'Paruje `Node 111` + `Node 112` `Eth1/10` za unikalnym `vPC` IPG (`IPG-VPC-SRV-LACP`, `lagT=node`, `LACP Active`) zgodnym z Linux `mode=802.3ad` oraz przypina `fvRsPathAtt` do `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`.'
        },
        {
          term: 'Jednolita 9-punktowa lista kontrolna',
          detail: 'Każdy scenariusz EuroForge obowiązkowo podaje: Required objects, Object dependencies, Planning inputs, Config/verification, Expected endpoint learning, Failure points, Troubleshooting, Operational risk oraz Rollback.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Connection Workflow #01: Pojedynczy serwer fizyczny (bazowy cykl życia Access Port)',
          detail: [
            '**Required objects:** `SWP-LEAF-113` (`infraNodeP`), `IFP-LEAF-113` (`infraAccPortP`), `IFS-APP-ACC-05` (`infraHPortS`), `IPG-ACC-SINGLE` (`infraAccPortGrp`), `AEP-PROD-SERVERS` (`infraAttEntityP`), `PHYS-DOM-PROD` (`physDomP`), `VP-PHYS-STATIC` (`fvnsVlanInstP`), `EPG-WEB` (`fvAEPg`), `fvRsDomAtt`, `fvRsPathAtt`.',
            '**Object dependencies:** `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-APP-ACC-05` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`; przecięcie z `EPG-WEB` -> `fvRsDomAtt(PHYS-DOM-PROD)` + `fvRsPathAtt(paths-113/pathep-[eth1/5])`.',
            '**Planning inputs:** Leaf `Node 113`, port `Eth1/5`, prędkość/FEC (`25G auto/RS-FEC`), MAC/IP serwera (`10.101.1.15/24`), docelowy `EPG-WEB` (`BD-WEB-101`), VLAN `101` w `101-120`, BPDU Guard ON, MCP ON.',
            '**Config/verification:** Wdróż `SWP/IFP/IPG` + `fvRsDomAtt` + `fvRsPathAtt` (`immediate`); zweryfikuj przez `moquery -c fvRsPathAtt`, `show interface eth1/5 status`, `show vlan extended` i `show zoning-rule` na `Node 113`.',
            '**Expected endpoint learning:** `show endpoint vlan 101` na `Node 113` uczy się `Local` MAC + IP `10.101.1.15` na `eth1/5` (`BD-WEB-101` / `VRF-PROD`) po pierwszym ARP/GARP; pozostałe leafy uczą się zdalnego VTEP `Node 113`.',
            '**Failure points:** Brak `fvRsDomAtt`, brak `vlan-101` w `VP-PHYS-STATIC`, nałożenie `Eth1/5` przez inny `infraPortBlk` albo niezgodność FEC `25G` SFP28.',
            '**Troubleshooting:** Sprawdź `moquery -c faultInst` pod kątem `F0467`/`F0469`, `show vlan extended` dla `vlan-101` na `eth1/5` oraz `show interface eth1/5 transceiver details`.',
            '**Operational risk:** Edycja współdzielonego `IPG-ACC-SINGLE` na żywo przerywa wszystkie pozostałe serwery na tym IPG.',
            '**Rollback:** Usuń `fvRsPathAtt` (`paths-113/pathep-[eth1/5]`) i selektor `IFS-APP-ACC-05` (lub przywróć APIC `configSnapshot`), nie ruszając współdzielonego `IPG-ACC-SINGLE`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #02: Tagowany port serwera (802.1Q Trunk Single Host)',
          detail: [
            '**Required objects:** Ten sam łańcuch dostępu co w Workflow #01 plus `EPG-APP` (`vlan-102`, `mode="regular"`) oraz `EPG-DB` (`vlan-103`, `mode="regular"`).',
            '**Object dependencies:** Oba EPG muszą posiadać `fvRsDomAtt` -> `PHYS-DOM-PROD` oraz `fvRsPathAtt` -> `paths-113/pathep-[eth1/5]` z `mode="regular"`.',
            '**Planning inputs:** Załadowany moduł `8021q` na hoście (`eth0.102` `10.102.1.20/24`, `eth0.103` `10.103.1.20/24`), MTU `1500`/`9000`, wolne VLAN `102` i `103` w `VP-PHYS-STATIC`.',
            '**Config/verification:** Zatwierdź `fvRsPathAtt` `mode="regular"` dla `vlan-102` i `vlan-103`; sprawdź `show interface eth1/5 switchport` (trunk `102,103`) i `show vlan extended`.',
            '**Expected endpoint learning:** `show endpoint` na `Node 113` rejestruje MAC hosta osobno w `BD-APP-102` (`vlan-102`) i `BD-DB-103` (`vlan-103`) na `eth1/5`.',
            '**Failure points:** Host wysyła ramki nietagowane, nie ma modułu `8021q`, lub brakuje `vlan-102` w `VP-PHYS-STATIC`.',
            '**Troubleshooting:** Uruchom `tcpdump -i eth0 -e -n` na hoście w celu weryfikacji tagów `802.1Q` oraz `show interface eth1/5 counters` i `show vlan extended` na `Node 113`.',
            '**Operational risk:** Zmiana istniejącego wiązania `untagged` na `regular` natychmiast zrywa nietagowane zarządzanie hosta bez `eth0.101`.',
            '**Rollback:** Usuń nowe `fvRsPathAtt` (`vlan-102`/`103`) lub przywróć `mode="untagged"` dla migrowanego interfejsu.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #03: Nietagowany port serwera (Single Access EPG)',
          detail: [
            '**Required objects:** `SWP-LEAF-113`, `IFP-LEAF-113`, `IFS-APP-ACC-05`, `IPG-ACC-SINGLE`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-WEB` (`fvRsDomAtt` + `fvRsPathAtt` z `encap="vlan-101"`, `mode="untagged"`).',
            '**Object dependencies:** Na `paths-113/pathep-[eth1/5]` dozwolone jest wyłącznie JEDNO `fvRsPathAtt` z `mode="untagged"` (lub `native`); wymaga `PHYS-DOM-PROD` z `vlan-101`.',
            '**Planning inputs:** Leaf `Node 113`, `Eth1/5`, nietagowany `eth0` (`10.101.1.15/24`, GW `10.101.1.1`), wymóg PXE/IPMI (`instrImedcy="immediate"`).',
            '**Config/verification:** Wdróż `fvRsPathAtt` `mode="untagged"` `instrImedcy="immediate"`; sprawdź `show interface eth1/5 switchport` (`Access Mode VLAN: vlan-101`) i `show endpoint vlan 101`.',
            '**Expected endpoint learning:** Nietagowane ramki wejściowe klasyfikują się do `EPG-WEB` (`BD-WEB-101`, `10.101.1.15` lokalnie na `Eth1/5`), a wychodzące są nietagowane.',
            '**Failure points:** Podpięcie drugiego `untagged`/`native` EPG (`F0467`), `instrImedcy="lazy"` podczas PXE lub ramki tagowane z hosta.',
            '**Troubleshooting:** Potwierdź przez `moquery -c fvRsPathAtt`, że `eth1/5` ma dokładnie jeden wpis `untagged`; sprawdź `input discard` w licznikach portu.',
            '**Operational risk:** Przypadkowa zmiana `untagged` na `regular` natychmiast odcina PXE/OOB/starsze hosty.',
            '**Rollback:** Zmień `fvRsPathAtt` z powrotem na `mode="untagged"` `encap="vlan-101"` `instrImedcy="immediate"` lub usuń kolidujący drugi EPG.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #04: Linux Active-Backup Bonding (mode=1) między dwoma Leafami',
          detail: [
            '**Required objects:** `SWP-LEAF-111` + `IFP-LEAF-111` (`Eth1/6` -> `IPG-ACC-SINGLE`), `SWP-LEAF-112` + `IFP-LEAF-112` (`Eth1/6` -> `IPG-ACC-SINGLE`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-APP` (`fvRsDomAtt` + DWA `fvRsPathAtt`: `paths-111/pathep-[eth1/6]` i `paths-112/pathep-[eth1/6]`).',
            '**Object dependencies:** Niezależne `infraAccPortGrp` (`IPG-ACC-SINGLE`) na OBU leafach (BEZ vPC IPG i BEZ LACP) oraz identyczne `fvRsPathAtt` (`vlan-102`, `immediate`) na obu leafach.',
            '**Planning inputs:** Linux `bond0` (`mode=active-backup`, `miimon=100`, `primary=eno1`), okablowanie do `Node 111 Eth1/6` i `Node 112 Eth1/6`.',
            '**Config/verification:** Sprawdź `show vlan extended` dla `vlan-102` na `Eth1/6` OBU `Node 111` i `Node 112`; przetestuj ręczne przełączenie aktywnego łącza.',
            '**Expected endpoint learning:** Aktywny slave (`Node 111 Eth1/6`) utrzymuje lokalny MAC/IP `10.102.1.30`; po przełączeniu GARP błyskawicznie przenosi wpis lokalny na `Node 112 Eth1/6`.',
            '**Failure points:** Użycie `vPC` IPG (`lagT=node`) z `LACP Active` (zawiesza porty!) albo pominięcie `fvRsPathAtt` na `Node 112` (awaria podczas przełączenia!).',
            '**Troubleshooting:** Sprawdź `/proc/net/bonding/bond0` (`Currently Active Slave`) oraz `show endpoint mac <bond-mac>` na `Node 111` i `Node 112`.',
            '**Operational risk:** Bez `fvRsPathAtt` na `Node 112 Eth1/6` serwer wygląda na sprawny aż do pierwszego restartu `Node 111`.',
            '**Rollback:** Wymuś powrót aktywnego slave na `eno1` (`Node 111`), sprawdź `show endpoint` i popraw dowiązania na `Node 112`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #05: Serwer Linux LACP (802.3ad / mode=4) do ACI vPC',
          detail: [
            '**Required objects:** `fabricExplicitGEp` (`111-112`), `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-10` (`Eth1/10`), unikalne `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`, `POL-LACP-ACTIVE`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-DB` (`vlan-103`), `EPG-ERP-MFG` (`vlan-104`).',
            '**Object dependencies:** `Node 111` + `Node 112` połączone w `fabricExplicitGEp`; `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` (wyłącznie dla tego hosta!) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`; EPG wiążą `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`.',
            '**Planning inputs:** Linux `bond0` (`mode=802.3ad`, `lacp_rate`, `xmit_hash_policy=layer3+4`), `bond0.103` (`10.103.1.40/24`), `bond0.104` (`10.104.1.40/24`), `Node 111/112 Eth1/10`.',
            '**Config/verification:** Zweryfikuj `show vpc extended` (`Po1` up na obu leafach), `show lacp interface eth1/10` oraz `/proc/net/bonding/bond0` (identyczny `Aggregator ID` na obu NIC).',
            '**Expected endpoint learning:** Zarówno `Node 111`, jak i `Node 112` uczą się lokalnie `10.103.1.40` / `10.104.1.40` na `Po1` (`IPG-VPC-SRV-LACP`) przez synchronizację vPC.',
            '**Failure points:** Współdzielenie `IPG-VPC-SRV-LACP` przez inny host, niezgodność `lacp_rate` / `passive` po obu stronach lub kolizja `Eth1/10` w `IFP-LEAF-111`.',
            '**Troubleshooting:** Uruchom `show port-channel summary` i `show lacp counters eth1/10` na `Node 111` i `Node 112`; dwa różne `Aggregator ID` w Linux dowodzą `lagT=link` lub błędu domeny vPC.',
            '**Operational risk:** Zmiana `lacpLagPol` we wspólnym `POL-LACP-*` przerywa wszystkie vPC odwołujące się do tej polityki.',
            '**Rollback:** Usuń `fvRsPathAtt` na `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` lub utrzymuj jeden NIC standalone na `Node 113` podczas wycofania.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź fizycznych sąsiadów (`show lldp neighbors`), sterownik Linux bonding (`mode=1` vs `802.3ad`) oraz unikalność nazw vPC IPG przed zatwierdzeniem zmian w APIC. Ryzyko operacyjne: łączenie hostów `mode=1` active-backup z `LACP Active` vPC IPG lub współdzielenie jednego vPC IPG między dwoma serwerami natychmiast powoduje zawieszenie portów lub rozerwanie wiązki.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz APIC `configSnapshot` oraz kopię `/etc/netplan/` na hoście przed uruchomieniem portów. Każdy wadliwy scenariusz `#01–#05` można odizolować w mniej niż 60 sekund, usuwając wyłącznie hostowe `fvRsPathAtt` i `infraHPortS` (bez usuwania współdzielonych `IPG-ACC-SINGLE` lub `AEP-PROD-SERVERS`).'
        }
      ],
      cliTitles: [
        'Polecenia weryfikacyjne Workflow #04 vs #05 na APIC, Leaf i hoście Linux (Simulated evidence)',
        'Dowiązanie serwera Linux LACP Workflow #05 (EPG-DB + EPG-ERP-MFG) przez REST JSON (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): procedury `#01–#03` uruchamiają `Node 113 Eth1/5` (`regular` lub `untagged`), Workflow `#04` zestawia niezależne `Eth1/6` na `Node 111` i `Node 112` z płynnym przełączaniem GARP active-backup, a Workflow `#05` tworzy `Po1` (`vPC` `802.3ad`) na `Node 111/112` ze wspólnym `Aggregator ID` w Linux `bond0`.',
      comparisonTable: {
        title: 'Szybkie porównanie inżynierskie ACI Connection Workflows #01–#05',
        headers: ['Scenariusz', 'Typ Leaf IPG', 'Konfiguracja NIC hosta', 'Tryb i cel `fvRsPathAtt`'],
        rows: [
          ['`ACI Connection Workflow #01`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Pojedynczy NIC (cykl bazowy)', '`paths-113/pathep-[eth1/5]`'],
          ['`ACI Connection Workflow #02`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Pojedynczy NIC `802.1Q` (`eth0.102/103`)', '`mode="regular"` na `paths-113/pathep-[eth1/5]`'],
          ['`ACI Connection Workflow #03`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Pojedynczy nietagowany NIC (`eth0`)', '`mode="untagged"` na `paths-113/pathep-[eth1/5]`'],
          ['`ACI Connection Workflow #04`', '2x `infraAccPortGrp` (BEZ vPC/LACP)', 'Linux `mode=1` (`active-backup`)', '2x `paths-111` i `paths-112` `[eth1/6]`'],
          ['`ACI Connection Workflow #05`', '`infraAccBndlGrp` (`lagT=node`, LACP Active)', 'Linux `mode=802.3ad` (`bond0.103/104`)', '`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Workflow #04 host Linux active-backup całkowicie traci sieć, gdy główny NIC (Node 111) zostaje wyłączony na czas prac',
          causes: [
            'Inżynier skonfigurował `fvRsPathAtt` tylko na `paths-111/pathep-[eth1/6]`, zapominając o `paths-112/pathep-[eth1/6]`, albo port na `Node 112` trafił błędnie do wiązki vPC LACP.'
          ],
          resolution: [
            'Zweryfikuj przez `moquery -c fvRsPathAtt` obecność OBU ścieżek (`paths-111` oraz `paths-112` `[eth1/6]`) oraz `IPG-ACC-SINGLE` (`infraAccPortGrp`) na obu.'
          ]
        },
        {
          symptom: 'W Workflow #05 Linux bond0 rozpada się na dwa różne Aggregator ID (1 i 2) z utratą 50% pakietów',
          causes: [
            '`IPG-VPC-SRV-LACP` utworzono z `lagT="link"` zamiast `lagT="node"` ALBO brakuje `fabricExplicitGEp` między `Node 111` a `Node 112`.'
          ],
          resolution: [
            'Potwierdź `fabricExplicitGEp` dla `111-112`, utwórz ponownie IPG jako `lagT="node"` i sprawdź, czy `show lacp interface eth1/10` pokazuje identyczny vPC System ID.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrażanie i walidacja ACI Connection Workflows #01–#05 w Pod 1',
        objectives: [
          'Zweryfikować wszystkie 9 punktów kontrolnych dla procedur `#01`–`#05` na `Node 111`, `Node 112` i `Node 113`.',
          'Porównać przełączanie `mode=1` active-backup z agregacją `mode=802.3ad` vPC LACP.'
        ],
        steps: [
          'Sprawdź `IPG-ACC-SINGLE` na `Node 113 Eth1/5` (`Workflow #01-#03`) oraz `Node 111/112 Eth1/6` (`Workflow #04`).',
          'Sprawdź `IPG-VPC-SRV-LACP` (`lagT=node`) na `Node 111/112 Eth1/10` (`Workflow #05`) i potwierdź w `show vpc extended` + `show endpoint`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Workflow #04 (Linux active-backup mode=1) musi używać dwóch niezależnych Access Port IPG zamiast vPC IPG?',
          a: 'B1-B2: Zespół Linux `mode=1` nie uruchamia LACP i wysyła ruch wyłącznie jednym NIC naraz; podłączenie go do wiązki vPC LACP zawiesza porty lub psuje naukę MAC. Szczegóły Senior: W `Workflow #04` `Node 111 Eth1/6` i `Node 112 Eth1/6` korzystają z `IPG-ACC-SINGLE` (`infraAccPortGrp`) z dwoma osobnymi `fvRsPathAtt` (`paths-111/pathep-[eth1/6]` i `paths-112/pathep-[eth1/6]`). Na vPC z `LACP Active` oba porty zostają zawieszone. Dopytanie: Co się stanie, jeśli zapomnisz `fvRsPathAtt` na `Node 112`? Serwer działa poprawnie na `Node 111` aż do przełączenia na `Node 112`, które kończy się czarną dziurą.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaki wynik CLI na leafie w Workflow #05 (Linux 802.3ad LACP) dowodzi, że Node 111 i Node 112 działają jako jeden partner vPC LACP, a nie dwa niezależne przełączniki?',
          a: 'B1-B2: Oba leafy rozgłaszają ten sam vPC LACP System MAC/ID w `show lacp internal` / `show lacp interface`, a Linux raportuje jeden wspólny `Aggregator ID` na obu kartach NIC. Szczegóły Senior: Gdy `fabricExplicitGEp` (`111-112`) i `IPG-VPC-SRV-LACP` (`lagT=node`) są skonfigurowane poprawnie, `Node 111` i `Node 112` współdzielą wirtualny System ID domeny vPC. W Linux `/proc/net/bonding/bond0` oba interfejsy pokazują ten sam `Partner Mac Address` i identyczny `Aggregator ID`. Dopytanie: Co wywołuje dwa różne `Aggregator ID` na Linuxie? Użycie `lagT=link` zamiast `lagT=node` lub brak `fabricExplicitGEp`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak przy łączeniu Workflow #02 (Tagged Server Port) z rozruchem PXE na tym samym NIC przekształcić Workflow #03 bez psucia PXE?',
          a: 'B1-B2: Zmień tryb `fvRsPathAtt` dla EPG PXE/provisioningu z `untagged` na `native` (`802.1P`), a robocze EPG dodaj jako tagowane dowiązania `regular`. Szczegóły Senior: PXE ROM wysyła nietagowane żądania DHCP/TFTP (`vlan-101` w `EPG-WEB`). Ustawienie `mode="native"` obsługuje nietagowany PXE i pozwala równocześnie na pracę `EPG-APP` (`vlan-102`, `regular`) oraz `EPG-DB` (`vlan-103`, `regular`) po uruchomieniu `eth0.102`/`eth0.103` w Linuxie. Dopytanie: Czy dwa EPG mogą być `native` na porcie PXE? Nigdy — najwyżej jeden `native` na interfejs.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas wdrażania Workflow #05 na Node 111/112 Eth1/10 LACP podnosi się na Node 111, ale Node 112 Eth1/10 pozostaje zawieszony (S). Podaj trzy główne przyczyny źródłowe.',
          a: 'B1-B2: Albo na `Node 112 Eth1/10` działa inny/nakładający się selektor Interface Profile, albo występuje problem z kablem/optyką/FEC, albo rozjazd w `bond0` po stronie Linux. Szczegóły Senior: Sprawdź kolejno: (1) `moquery -c infraPortBlk` dla `Node 112`, czy `Eth1/10` nie jest przejęty przez konfliktowy `IFP-LEAF-112`; (2) `show vpc consistency-parameters vpc <id>` oraz `show lacp counters eth1/10` na `Node 112`, czy docierają LACPDU z `eno2`; (3) `show interface eth1/10 transceiver details` i Linux `ethtool eno2` pod kątem FEC lub zamienionego patchcordu. Dopytanie: Dlaczego najpierw sprawdza się `show lldp neighbors` na obu leafach? LLDP od razu pokazuje, który port serwera wpięto do `Node 112 Eth1/10`.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 7. aci5d3-acc-workflows-06-to-10-ha-fw
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-workflows-06-to-10-ha-fw',
    {
      title: 'ACI Connection Workflows #06–#10: Dual-Homed vPC, VMware ESXi, зовнішній L2-комутатор та підключення фаєрволів',
      designBrief:
        'Спроєктуйте сценарії ACI Connection Workflows #06–#10 для dual-homed vPC-серверів, хостів VMware ESXi (LACP проти MAC-Pinning), зовнішніх STP-комутаторів та маршрутизованих/vPC кластерів фаєрволів (FW-ALPHA-HA).',
      overview:
        'Корпоративні фабрики обслуговують не лише bare-metal Linux: у Pod 1 (`DC-ALPHA`) працюють dual-homed vPC-сервери (`Node 111/112`), кластери `VCENTER-ALPHA-01` ESXi (`Eth1/20-21`), зовнішні комутатори доступу Catalyst і периметрові/східно-західні фаєрволи `FW-ALPHA-HA` (`10.10.250.10`). Кожен тип вимагає окремих політик STP BPDU, MCP, LACP (`Active` проти `mac-pin`) і Доменів (`physDomP` / `vmmDomP` / `l3extDomP`), зафіксованих у **ACI Connection Workflow #06** – **ACI Connection Workflow #10**.',
      keyConcepts: [
        {
          term: 'Workflow #06 та #07 (Dual-Homed vPC сервер проти VMware ESXi DVS)',
          detail: 'Workflow #06 описує стійкий dual-homed vPC (`Node 111/112` + `vPC` peer-sync). Workflow #07 протиставляє **ESXi з vPC LACP** (`IPG-VPC-ESX-LACP`, DVS LAG, `LACP Active`) та **ESXi з MAC-Pinning** (`IPG-VPC-ESX-MACPIN`, `lacp mode mac-pin`, DVS "Route Based on Originating Virtual Port", де ESXi не надсилає жодного LACP PDU).'
        },
        {
          term: 'Workflow #08 (зовнішній L2-комутатор та флудінг STP BPDU)',
          detail: 'Підключення зовнішнього Catalyst вимагає **вимкнення BPDU Guard** (`bpdu-guard off`) на IPG, увімкнення **MCP (`mcpIfPol`)** проти зовнішніх петель, відповідності VLAN через `PHYS-DOM-PROD` і розуміння того, що ACI транслює зовнішні BPDU всередині Bridge Domain.'
        },
        {
          term: 'Workflow #09 (маршрутизований L3Out проти L2/PBR порту фаєрвола)',
          detail: 'Маршрутизований L3Out фаєрвола `FW-ALPHA-HA` використовує `l3extDomP` -> `L3OUT` SVI/підінтерфейс, тоді як L2/Service Graph PBR (`10.10.250.10` / `00:50:56:fa:01:10`) використовує `PHYS-DOM-PROD` або сервісний кластер.'
        },
        {
          term: 'Workflow #10 (vPC-кластер фаєрволів FW-ALPHA-HA)',
          detail: 'Кожне шасі Active/Standby фаєрвола (`FW-ALPHA-01` і `FW-ALPHA-02`), підключене по vPC до `Node 111/112` (або `BL-115/116`), ПОВИННЕ мати свій окремий унікальний vPC IPG (`IPG-VPC-FW01` і `IPG-VPC-FW02`) для чистого GARP-перемикання VIP.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Connection Workflow #06: Dual-Homed vPC сервер (два незалежні 25G Leaf)',
          detail: [
            '**Required objects:** `fabricExplicitGEp` (`111-112`), `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-11`, унікальний `IPG-VPC-APP06` (`lagT=node`, `LACP Active`, `MCP ON`, `BPDU Guard ON`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-APP` (`vlan-102`).',
            '**Object dependencies:** `Node 111` і `Node 112` зʼєднані у `fabricExplicitGEp`; `IFS-SRV-VPC-11` привʼязує `Eth1/11` до `IPG-VPC-APP06` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`; `EPG-APP` вказує `protpaths-111-112/pathep-[IPG-VPC-APP06]`.',
            '**Planning inputs:** Двопортова `25G` NIC (`Node 111 Eth1/11` + `Node 112 Eth1/11`), FEC (`ieee-rs-fec`), швидкість LACP, `vlan-102` (`regular`), `10.102.1.50/24`.',
            '**Config/verification:** Перевірте `show vpc brief`, `show vpc consistency-parameters vpc <id>`, `show vlan extended` і тест відключення `Node 111 Eth1/11` (втрати <1с).',
            '**Expected endpoint learning:** Обидва `Node 111` і `Node 112` програмують `10.102.1.50` як `local` + `vPC` через ZMQ/CFS-синхронізацію; spine COOP мапить `/32` на спільний `VPC-VIP`.',
            '**Failure points:** Відсутній `fabricExplicitGEp`, перетин профілю `SWP-LEAF-111` на `Eth1/11` або асиметричне каблювання без парних селекторів.',
            '**Troubleshooting:** Перевірте `show vpc consistency-parameters global` / `vpc <id>`, `show lacp internal` і `moquery -c fabricExplicitGEp`.',
            '**Operational risk:** Одночасне перезавантаження `Node 111` і `Node 112` покладе весь vPC; обслуговуйте leaf-пару лише по одному вузлу.',
            '**Rollback:** Видаліть `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-APP06]`) і `IFS-SRV-VPC-11`; за потреби поверніть сервер на одиночний лінк.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #07: Хост VMware ESXi (LACP проти MAC-Pinning)',
          detail: [
            '**Required objects:** `SWP-LEAF-111-112`, `IFP-ESX-111-112`, `IFS-ESX-VPC` (`Eth1/20-21`), `IPG-VPC-ESX-LACP` (`lagT=node`, `LACP Active` АБО `mac-pin`), `POL-LLDP-ON` + `POL-CDP-ON`, `AEP-VMWARE-ESX`, `VMM-DOM-VMWARE` (`VCENTER-ALPHA-01` `10.250.10.20`), `VP-VMM-DYN` (`1100-1199`), `EPG-APP` (`fvRsDomAtt` -> `VMM-DOM-VMWARE`).',
            '**Object dependencies:** `IFS-ESX-VPC` -> `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE`; APIC виявляє `vmnic` ESXi через **CDP або LLDP** і автоматично розгортає динамічні VLAN (`1100-1199`) при привʼязці `EPG-APP` до `VMM-DOM-VMWARE`.',
            '**Planning inputs:** Параметри DVS у `VCENTER-ALPHA-01`, вибір teaming (**LACP vPC**: `LACP Active` в ACI + LACP LAG у DVS; **MAC-Pinning**: `mac-pin` в ACI + DVS "Route Based on Originating Virtual Port" без LACP), `Eth1/20-21` на `Node 111/112`.',
            '**Config/verification:** Перевірте `moquery -c compHv`, `moquery -c lldpAdjEp`/`cdpAdjEp`, `show vpc extended` і `moquery -c vmmEpPD` (`vlan-110x` на DVS).',
            '**Expected endpoint learning:** Кожен MAC/IP ВМ (`10.102.1.61`) вивчається на відповідному `vmnic` / `Po`; у `mac-pin` ACI вимикає LACP і прикріплює кожен MAC до конкретного аплінка зі збереженням `VPC-VIP`.',
            '**Failure points:** `LACP Active` в ACI при non-LACP DVS (порти блокуються!), вимкнені одночасно CDP і LLDP (VMM не бачить `vmnic`!) або відсутність статичного шляху для MGMT/vMotion.',
            '**Troubleshooting:** Звірте режим Uplink Teaming у `vCenter` з `lacpLagPol`, перевірте `show cdp neighbors` / `show lldp neighbors` на `Eth1/20-21` і `APIC > Virtual Networking`.',
            '**Operational risk:** Перемикання живого `IPG-VPC-ESX-LACP` між `LACP Active` і `mac-pin` розриває звʼязок ESXi/vSAN, якщо хости не переведено у Maintenance Mode по черзі.',
            '**Rollback:** Переведіть ESXi-хост у Maintenance Mode, поверніть `lacpLagPol` на `IPG-VPC-ESX-LACP` (або переключіть порт на клонований `IPG-VPC-ESX-MACPIN`).'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #08: Зовнішній L2-комутатор (STP BPDU та транкові аплінки)',
          detail: [
            '**Required objects:** `SWP-LEAF-113-114`, `IFP-EXT-SW`, `IFS-EXT-SW-VPC`, `IPG-VPC-EXT-SW` (`lagT=node`, `LACP Active`, **BPDU Guard OFF / BPDU Filter OFF**, `MCP ON`, `Storm Control 5%`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, цільові EPG (`regular`).',
            '**Object dependencies:** Port-channel зовнішнього Catalyst (`channel-group 10 mode active`) на `Node 113/114` -> `IPG-VPC-EXT-SW` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`; `fvRsPathAtt` розгортає `vlan-101..104`.',
            '**Planning inputs:** Дозволені VLAN (`101-104`), зовнішній режим STP (`Rapid-PVST+`/`MST`), перевірка наявності другого зовнішнього транку (що потребує флудінгу BPDU через BD ACI).',
            '**Config/verification:** Підтвердіть `show interface` UP (БЕЗ `err-disabled` від BPDU Guard!), `show port-channel summary`, `show mcp internal` і `show spanning-tree` на Catalyst.',
            '**Expected endpoint learning:** За зовнішнім комутатором багато MAC/IP (`10.101.1.70..79`) вивчаються локально на `Po` (`IPG-VPC-EXT-SW`) на `Node 113/114`.',
            '**Failure points:** Залишений `BPDU Guard` ON (Catalyst BPDU миттєво робить `err-disable` порту ACI!), вимкнений `MCP` (зовнішня петля заливає фабрику!) або конфлікт TCN.',
            '**Troubleshooting:** Перевірте `show interface eth1/12 status` (`bpduguard` або `mcp-loop-errdisable`) і `show spanning-tree` на Catalyst.',
            '**Operational risk:** Сліпе ввімкнення `BPDU Filter` маскує зовнішні петлі STP замість їх виявлення.',
            '**Rollback:** Вимкніть `Port-channel10` на зовнішньому Catalyst, видаліть `fvRsPathAtt` з `IPG-VPC-EXT-SW` і відновіть `BPDU Guard` при поверненні порту під сервери.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #09: Маршрутизований або L2-порт фаєрвола (L3Out SVI проти Service Graph PBR/GoTo)',
          detail: [
            '**Required objects:** (L3Out) `SWP-BL-115-116`, `IFP-BL-FW`, `IPG-FW-L3`, `AEP-FW-L3`, `L3DOM-FW` (`l3extDomP`), `VP-L3OUT-STATIC`, `l3extOut` + `l3extLNodeP` + `l3extLIfP`; АБО (L2/PBR) `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `EPG-FW-*` / `vnsLDevVip` (`FW-ALPHA-HA` `10.10.250.10`).',
            '**Object dependencies:** Маршрутизовані порти фаєрвола МАЮТЬ привʼязувати `l3extDomP` (НІКОЛИ `physDomP`); L2/PBR порти привʼязують `physDomP`.',
            '**Planning inputs:** Режим (`Routed BGP/OSPF` проти `L2/PBR`), VIP `10.10.250.10`, MAC `00:50:56:fa:01:10`, MTU `1500/9000`, `VLAN` (`3905` L3Out або `105` PBR), health-проби.',
            '**Config/verification:** Перевірте `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` або `show service redir info` + `show endpoint ip 10.10.250.10` та `show vlan extended` на `Node 115/116`.',
            '**Expected endpoint learning:** L3Out вивчає сусіда в таблиці ARP VRF (`show ip arp vrf ...`); PBR/L2 вивчає `10.10.250.10` (`00:50:56:fa:01:10`) у сервісному BD.',
            '**Failure points:** Привʼязка L3Out до `PHYS-DOM-PROD` замість `l3extDomP`, невідповідність MTU або відсутній моніторинг `redirect` health-group при перемиканні `FW-ALPHA-HA`.',
            '**Troubleshooting:** Перевірте `moquery -c l3extRsPathL3OutAtt` / `fvRsPathAtt` та `show service redir health-group` на `Node 115/116`.',
            '**Operational risk:** Перетин VLAN L3Out SVI з активним Tenant EPG VLAN на тому самому Border Leaf викликає `F0467` і зриває інспекцію.',
            '**Rollback:** Зніміть трафік із фаєрвола (`disable PBR` або shut `l3extLIfP`), видаліть привʼязку та відновіть `configSnapshot` для прямого маршруту.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #10: vPC-підключення кластера фаєрволів (FW-ALPHA-HA Active/Standby)',
          detail: [
            '**Required objects:** `SWP-BL-115-116`, `IFP-BL-FW`, `IFS-FW01-VPC` -> **унікальний `IPG-VPC-FW01`** (`lagT=node`, `LACP Active`) ТА `IFS-FW02-VPC` -> **унікальний `IPG-VPC-FW02`** (`lagT=node`, `LACP Active`), `AEP-FW-L3`/`AEP-PROD-SERVERS`, `L3DOM-FW`/`PHYS-DOM-PROD`, привʼязки до ОБОХ `IPG-VPC-FW01` і `IPG-VPC-FW02`.',
            '**Object dependencies:** Кожен фізичний фаєрвол (`FW-ALPHA-01` і `FW-ALPHA-02`) МАЄ мати власний виділений vPC IPG! Active/Standby `FW-ALPHA-HA` переносить VIP `10.10.250.10` та vMAC `00:50:56:fa:01:10` під час failover.',
            '**Planning inputs:** Пари портів (`Node 115/116 Eth1/30` -> `FW-ALPHA-01`; `Eth1/31` -> `FW-ALPHA-02`), таймери LACP, налаштування `Dataplane Learning` і Rogue EP Control.',
            '**Config/verification:** Підтвердіть у `show vpc extended` ДВА окремі vPC (`Po10` для `FW01`, `Po11` для `FW02`); протестуйте HA failover і перехід `00:50:56:fa:01:10` з `Po10` на `Po11`.',
            '**Expected endpoint learning:** Активний `FW-ALPHA-01` тримає `10.10.250.10` / `00:50:56:fa:01:10` на `IPG-VPC-FW01`; після failover `FW-ALPHA-02` надсилає GARP і `Node 115/116` оновлюють `show endpoint` на `IPG-VPC-FW02` за <1с.',
            '**Failure points:** Обʼєднання `FW-ALPHA-01` і `FW-ALPHA-02` в ОДИН спільний `IPG-VPC-FW-HA` (ламає LACP через різні System ID!) або агресивний Rogue Endpoint Control, що заморожує `00:50:56:fa:01:10`.',
            '**Troubleshooting:** Перевірте `show lacp interface` окремо на `Po10` і `Po11`, а також `moquery -c epControlP` і `show endpoint mac 0050.56fa.0110`.',
            '**Operational risk:** Блокування `00:50:56:fa:01:10` функцією Rogue Endpoint Control після 3 швидких failover поспіль кладе весь трафік через фаєрвол у `DC-ALPHA`.',
            '**Rollback:** Поверніть активну роль `FW-ALPHA-01`, очистьте блокування rogue-EP або зніміть привʼязку `IPG-VPC-FW02` до відновлення.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте режим VMware DVS (`LACP` проти `Originating Virtual Port`), сумісність STP зовнішнього комутатора та розділення vPC IPG для кожного шасі фаєрвола (`IPG-VPC-FW01` проти `IPG-VPC-FW02`). Операційний ризик: активний `BPDU Guard` на транку зовнішнього комутатора (`Workflow #08`) або спільний vPC IPG на двох HA-фаєрволах (`Workflow #10`) миттєво спричиняє `err-disable` або розрив LACP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зафіксуйте `configSnapshot` до змін на ESXi, зовнішніх комутаторах чи `FW-ALPHA-HA`. Ізолюйте збійне підключення відведенням трафіку (перемикання `FW-ALPHA-HA` або vSphere Maintenance Mode), видаленням нових `fvRsPathAtt`/`l3extRsPathL3OutAtt` і поверненням IPG чи знімка.'
        }
      ],
      cliTitles: [
        'Перевірка ESXi VMM Discovery та MAC-Pinning проти LACP vPC на Node 111 (Simulated evidence)',
        'Перевірка роздільних HA vPC IPG фаєрволів (IPG-VPC-FW01 та IPG-VPC-FW02) і стану STP/MCP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Node 111/112` виявляють аплінки ESXi `VCENTER-ALPHA-01` через LLDP/CDP із динамічними VLAN (`1100-1199`) у `vmmEpPD`, транки зовнішнього комутатора пропускають BPDU без `bpduguard` під захистом `MCP`, а вузли `FW-ALPHA-HA` працюють на окремих vPC `IPG-VPC-FW01` та `IPG-VPC-FW02` із чистим перемиканням `00:50:56:fa:01:10`.',
      comparisonTable: {
        title: 'Інженерна матриця ACI Connection Workflows #06–#10',
        headers: ['Сценарій', 'Домен і пул VLAN', 'Параметри IPG та LACP', 'STP / MCP / Спеціальні запобіжники'],
        rows: [
          ['`ACI Connection Workflow #06`', '`PHYS-DOM-PROD` (`101-120`)', '`lagT=node`, `LACP Active` (унікальний IPG)', '`BPDU Guard ON`, `MCP ON`, симетричне каблювання'],
          ['`ACI Connection Workflow #07`', '`VMM-DOM-VMWARE` (`1100-1199`)', '`LACP Active` (DVS LAG) АБО `mac-pin`', '`CDP` або `LLDP` обовʼязкові для DVS VMM'],
          ['`ACI Connection Workflow #08`', '`PHYS-DOM-PROD` (`101-120`)', '`lagT=node`, `LACP Active`', '**BPDU Guard OFF** (ACI флудить BPDU), `MCP ON`, Storm Control'],
          ['`ACI Connection Workflow #09`', '`L3DOM-FW` (`l3extDomP`) або `PHYS`', 'Access або vPC IPG за режимом', 'Routed використовує `l3extLIfP`; PBR перевіряє `service redir`'],
          ['`ACI Connection Workflow #10`', '`L3DOM-FW` або `PHYS-DOM-PROD`', '2 ОКРЕМІ vPC IPG (`FW01` і `FW02`)', 'Перевірте, що Rogue EP Control не заблокує `00:50:56:fa:01:10`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Workflow #07 хост ESXi втрачає звʼязок з усіма ВМ одразу після міграції на VMM-DOM-VMWARE DVS',
          causes: [
            'ACI `IPG-VPC-ESX-LACP` виставлено в `LACP Active`, тоді як на DVS у vCenter лишився `Route Based on Originating Virtual Port` (без LACP) — або навпаки.'
          ],
          resolution: [
            'Узгодьте обидві сторони: `LACP Active` в ACI + DVS LACP LAG АБО `mac-pin` в ACI + DVS Originating Virtual Port.'
          ]
        },
        {
          symptom: 'У Workflow #10 резервне перемикання FW-ALPHA-HA ламає трафік VIP 10.10.250.10 після 3 тестових failover',
          causes: [
            'Обидва фаєрволи ділили один vPC IPG, АБО Rogue Endpoint Control зафіксував швидкі переміщення MAC `00:50:56:fa:01:10` між `IPG-VPC-FW01` і `IPG-VPC-FW02` та ізолював MAC.'
          ],
          resolution: [
            'Використовуйте окремі vPC IPG для `FW-ALPHA-01` і `FW-ALPHA-02`, перевірте `show endpoint mac 0050.56fa.0110` на прапор `rogue` і відкоригуйте пороги `epControlP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація ESXi VMM, флудінгу BPDU зовнішніх комутаторів і vPC HA-фаєрволів',
        objectives: [
          'Порівняти стан port-channel `LACP Active` проти `mac-pin` для `Workflow #07` (`IPG-VPC-ESX-LACP`).',
          'Перевірити `BPDU Guard OFF` + `MCP ON` у `Workflow #08` та ізоляцію двох IPG (`IPG-VPC-FW01`/`FW02`) у `Workflow #10`.'
        ],
        steps: [
          'Перегляньте `compHv`, `lldpAdjEp` і `vmmEpPD` для інтеграції `VMM-DOM-VMWARE`.',
          'Перевірте, що `IPG-VPC-FW01` і `IPG-VPC-FW02` утворюють окремі `Po` у `show vpc extended`.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли у Workflow #07 слід обирати mac-pinning (mac-pin) замість LACP Active на ESXi vPC IPG?',
          a: 'B1-B2: Обирайте `LACP Active`, якщо VMware DVS налаштований із LACP LAG; обирайте `mac-pin`, коли ESXi використовує стандартний DVS teaming ("Route Based on Originating Virtual Port") без LACP. Деталі Senior: У `mac-pin` `Node 111/112` не вимагають LACP PDU, тому PXE/VMkernel працюють одразу, а vPC зберігає захист від петель. `LACP Active` дає хешоване балансування потоків на DVS LAG, але вимагає Enterprise Plus DVS LACP. Уточнення: Що станеться, якщо залишити `LACP Active` в ACI проти non-LACP DVS? ACI переведе порти в стан suspended.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому в Workflow #08 (транк зовнішнього L2-комутатора) потрібно вимкнути BPDU Guard і що замінює захист від петель STP усередині ACI?',
          a: 'B1-B2: Зовнішній комутатор надсилає штатні STP BPDU, які миттєво покладуть порт ACI в `err-disable` за ввімкненого BPDU Guard; натомість захист забезпечують MCP та флудінг BPDU в Bridge Domain. Деталі Senior: ACI не бере участі в STP, а пересилає зовнішні BPDU в межах `BD` (у відповідному encap VLAN), щоб зовнішні Catalyst самі виявили петлю. Тим часом `mcpIfPol` (`MCP`) надсилає проби й при їх поверненні миттєво блокує порт (`mcp-loop-errdisable`). Уточнення: Чому небезпечно ставити `BPDU Filter` на порт зовнішнього комутатора? Фільтрація BPDU засліплює зовнішні комутатори щодо петель між двома транками ACI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому використання одного спільного vPC IPG (IPG-VPC-FW-HA) для FW-ALPHA-01 і FW-ALPHA-02 у Workflow #10 гарантовано призведе до збою?',
          a: 'B1-B2: Активний і резервний фаєрволи — це два різні фізичні пристрої з різними LACP System ID, тож обʼєднання їх в одному vPC IPG змушує ACI вважати обидва шасі одним port-channel і відключати одне з них. Деталі Senior: Кожен фаєрвол (`FW-ALPHA-01` на `Eth1/30` і `FW-ALPHA-02` на `Eth1/31`) веде власний LACP, тому потребує окремого `infraAccBndlGrp` (`IPG-VPC-FW01` і `IPG-VPC-FW02` як `Po10` і `Po11`). При failover `00:50:56:fa:01:10` чисто переїжджає з `Po10` на `Po11` через GARP. Уточнення: Яка функція ACI може заблокувати часті failover-переїзди MAC? Rogue Endpoint Control (`epControlP`).',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор хоче перевести FW-ALPHA-HA з режиму L2/PBR на PHYS-DOM-PROD у маршрутизований L3Out BGP на Node 115/116 без перемикання оптики. Які обʼєкти доступу мають змінитися і чому?',
          a: 'B1-B2: Порти фаєрвола слід перенести з `AEP-PROD-SERVERS` / `PHYS-DOM-PROD` на виділений `AEP-FW-L3` / `L3DOM-FW` (`l3extDomP`) зі статичним пулом L3Out, бо L3Out не може використовувати Physical Domain. Деталі Senior: У ACI `l3extLIfP` перевіряє інкапсуляцію виключно через `l3extDomP`, а не `physDomP`. Виділіть неперетинний L3Out VLAN (`3905`) у `VP-L3OUT-STATIC`, переключіть AEP портів на `AEP-FW-L3` -> `L3DOM-FW` і видаліть старі `fvRsPathAtt`, щоб уникнути `F0467` `encap-already-in-use`. Уточнення: Чи може один порт нести й Tenant EPG, і L3Out SVI? Лише з різними VLAN і подвійним доменом на AEP — у EuroForge їх розділяють.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'ACI Connection Workflows #06–#10: Dual-Homed vPC, VMware ESXi, zewnętrzny przełącznik L2 oraz podłączenia firewalli',
      designBrief:
        'Zaprojektuj procedury ACI Connection Workflows #06–#10 dla serwerów dual-homed vPC, hostów VMware ESXi (LACP vs MAC-Pinning), zewnętrznych przełączników STP oraz trasowanych i klastrowych firewalli vPC (FW-ALPHA-HA).',
      overview:
        'Fabryki korporacyjne łączą znacznie więcej niż same serwery Linux bare-metal: Pod 1 (`DC-ALPHA`) obsługuje serwery aplikacyjne dual-homed vPC (`Node 111/112`), klastry `VCENTER-ALPHA-01` ESXi (`Eth1/20-21`), starsze przełączniki dostępowe Catalyst oraz firewalle `FW-ALPHA-HA` (`10.10.250.10`). Każdy typ wymaga odmiennych polityk STP BPDU, MCP, LACP (`Active` vs `mac-pin`) i domen (`physDomP` / `vmmDomP` / `l3extDomP`) opisanych w **ACI Connection Workflow #06** – **ACI Connection Workflow #10**.',
      keyConcepts: [
        {
          term: 'Workflow #06 i #07 (Serwer Dual-Homed vPC vs VMware ESXi DVS)',
          detail: 'Workflow #06 obejmuje odporny dual-homed vPC (`Node 111/112` + `vPC` peer-sync). Workflow #07 zestawia **ESXi z vPC LACP** (`IPG-VPC-ESX-LACP`, DVS LAG, `LACP Active`) z **ESXi z MAC-Pinning** (`IPG-VPC-ESX-MACPIN`, `lacp mode mac-pin`, DVS "Route Based on Originating Virtual Port", gdzie ESXi nie wysyła LACP PDU).'
        },
        {
          term: 'Workflow #08 (Zewnętrzny przełącznik L2 i zalewanie STP BPDU)',
          detail: 'Podłączenie zewnętrznego przełącznika Catalyst wymaga **wyłączenia BPDU Guard** (`bpdu-guard off`) na IPG, włączenia **MCP (`mcpIfPol`)** przeciw zewnętrznym pętlom, dopasowania VLAN przez `PHYS-DOM-PROD` i świadomości, że ACI zalewa zewnętrzne BPDU wewnątrz Bridge Domain.'
        },
        {
          term: 'Workflow #09 (Port trasowany L3Out vs L2/PBR firewalla)',
          detail: 'Trasowany L3Out dla `FW-ALPHA-HA` wykorzystuje `l3extDomP` -> SVI/podinterfejs `L3OUT`, natomiast L2/Service Graph PBR (`10.10.250.10` / `00:50:56:fa:01:10`) używa `PHYS-DOM-PROD` lub klastra usługowego.'
        },
        {
          term: 'Workflow #10 (Klaster firewalli vPC FW-ALPHA-HA)',
          detail: 'Każda jednostka Active/Standby (`FW-ALPHA-01` i `FW-ALPHA-02`) podłączona po vPC do `Node 111/112` (lub `BL-115/116`) MUSI posiadać własne unikalne vPC IPG (`IPG-VPC-FW01` i `IPG-VPC-FW02`) dla płynnego przełączenia VIP przez GARP.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Connection Workflow #06: Serwer Dual-Homed vPC (dwa niezależne Leafy 25G)',
          detail: [
            '**Required objects:** `fabricExplicitGEp` (`111-112`), `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-11`, unikalne `IPG-VPC-APP06` (`lagT=node`, `LACP Active`, `MCP ON`, `BPDU Guard ON`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-APP` (`vlan-102`).',
            '**Object dependencies:** `Node 111` i `Node 112` sparowane w `fabricExplicitGEp`; `IFS-SRV-VPC-11` mapuje `Eth1/11` do `IPG-VPC-APP06` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`; `EPG-APP` wskazuje `protpaths-111-112/pathep-[IPG-VPC-APP06]`.',
            '**Planning inputs:** Dwuportowa karta `25G` NIC (`Node 111 Eth1/11` + `Node 112 Eth1/11`), FEC (`ieee-rs-fec`), timer LACP, `vlan-102` (`regular`), `10.102.1.50/24`.',
            '**Config/verification:** Sprawdź `show vpc brief`, `show vpc consistency-parameters vpc <id>`, `show vlan extended` i test odłączenia `Node 111 Eth1/11` (strata <1s).',
            '**Expected endpoint learning:** Zarówno `Node 111`, jak i `Node 112` programują `10.102.1.50` jako `local` + `vPC` przez synchronizację ZMQ/CFS; COOP na spine kieruje `/32` na współdzielony `VPC-VIP`.',
            '**Failure points:** Brak `fabricExplicitGEp`, nakładanie się `SWP-LEAF-111` na `Eth1/11` albo asymetryczne okablowanie bez sparowanych selektorów.',
            '**Troubleshooting:** Sprawdź `show vpc consistency-parameters global` / `vpc <id>`, `show lacp internal` oraz `moquery -c fabricExplicitGEp`.',
            '**Operational risk:** Jednoczesny restart `Node 111` i `Node 112` odcina cały vPC; aktualizuj parę leafów zawsze pojedynczo.',
            '**Rollback:** Usuń `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-APP06]`) i `IFS-SRV-VPC-11`; w razie potrzeby przełącz serwer na pojedyncze łącze.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #07: Host VMware ESXi (LACP vs MAC-Pinning)',
          detail: [
            '**Required objects:** `SWP-LEAF-111-112`, `IFP-ESX-111-112`, `IFS-ESX-VPC` (`Eth1/20-21`), `IPG-VPC-ESX-LACP` (`lagT=node`, `LACP Active` LUB `mac-pin`), `POL-LLDP-ON` + `POL-CDP-ON`, `AEP-VMWARE-ESX`, `VMM-DOM-VMWARE` (`VCENTER-ALPHA-01` `10.250.10.20`), `VP-VMM-DYN` (`1100-1199`), `EPG-APP` (`fvRsDomAtt` -> `VMM-DOM-VMWARE`).',
            '**Object dependencies:** `IFS-ESX-VPC` -> `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE`; APIC wykrywa `vmnic` ESXi przez **CDP lub LLDP** i automatycznie wdraża dynamiczne VLAN (`1100-1199`) po dowiązaniu `EPG-APP` do `VMM-DOM-VMWARE`.',
            '**Planning inputs:** Ustawienia DVS w `VCENTER-ALPHA-01`, wybór teamingu (**LACP vPC**: `LACP Active` w ACI + LACP LAG w DVS; **MAC-Pinning**: `mac-pin` w ACI + DVS "Route Based on Originating Virtual Port" bez LACP), `Eth1/20-21` na `Node 111/112`.',
            '**Config/verification:** Sprawdź `moquery -c compHv`, `moquery -c lldpAdjEp`/`cdpAdjEp`, `show vpc extended` oraz `moquery -c vmmEpPD` (`vlan-110x` na DVS).',
            '**Expected endpoint learning:** Każdy MAC/IP VM (`10.102.1.61`) uczy się na właściwym `vmnic` / `Po`; w `mac-pin` ACI wyłącza LACP i przypina każdy MAC do konkretnego uplinku z zachowaniem `VPC-VIP`.',
            '**Failure points:** `LACP Active` w ACI przy non-LACP DVS (porty zawieszone!), wyłączenie jednocześnie CDP i LLDP (VMM nie widzi `vmnic`!) albo brak statycznego wiązania dla MGMT/vMotion.',
            '**Troubleshooting:** Porównaj tryb Uplink Teaming w `vCenter` z `lacpLagPol`, sprawdź `show cdp neighbors` / `show lldp neighbors` na `Eth1/20-21` i `APIC > Virtual Networking`.',
            '**Operational risk:** Przełączenie żywego `IPG-VPC-ESX-LACP` między `LACP Active` a `mac-pin` zrywa łączność ESXi/vSAN, jeśli hosty nie są kolejno w Maintenance Mode.',
            '**Rollback:** Wprowadź hosta ESXi w Maintenance Mode, przywróć `lacpLagPol` na `IPG-VPC-ESX-LACP` (lub przepnij port na sklonowany `IPG-VPC-ESX-MACPIN`).'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #08: Zewnętrzny przełącznik L2 (STP BPDU i trunki uplink)',
          detail: [
            '**Required objects:** `SWP-LEAF-113-114`, `IFP-EXT-SW`, `IFS-EXT-SW-VPC`, `IPG-VPC-EXT-SW` (`lagT=node`, `LACP Active`, **BPDU Guard OFF / BPDU Filter OFF**, `MCP ON`, `Storm Control 5%`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, docelowe EPG (`regular`).',
            '**Object dependencies:** Port-channel zewnętrznego Catalysta (`channel-group 10 mode active`) na `Node 113/114` -> `IPG-VPC-EXT-SW` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`; `fvRsPathAtt` wdraża `vlan-101..104`.',
            '**Planning inputs:** Lista dozwolonych VLAN (`101-104`), zewnętrzny tryb STP (`Rapid-PVST+`/`MST`), sprawdzenie drugiego trunku zewnętrznego (wymagającego zalewania BPDU przez BD ACI).',
            '**Config/verification:** Potwierdź `show interface` UP (BEZ `err-disabled` od BPDU Guard!), `show port-channel summary`, `show mcp internal` oraz `show spanning-tree` na Catalyst.',
            '**Expected endpoint learning:** Za przełącznikiem zewnętrznym wiele MAC/IP (`10.101.1.70..79`) uczy się lokalnie na `Po` (`IPG-VPC-EXT-SW`) na `Node 113/114`.',
            '**Failure points:** Pozostawienie `BPDU Guard` ON (BPDU z Catalysta natychmiast blokuje port ACI w `err-disable`!), wyłączenie `MCP` (pętla zewnętrzna zalewa fabrykę!) albo konflikty TCN.',
            '**Troubleshooting:** Sprawdź `show interface eth1/12 status` (`bpduguard` lub `mcp-loop-errdisable`) i `show spanning-tree` na Catalyst.',
            '**Operational risk:** Ślepe włączenie `BPDU Filter` maskuje zewnętrzne pętle STP zamiast pozwalać na ich wykrycie.',
            '**Rollback:** Wyłącz `Port-channel10` na zewnętrznym Catalyst, usuń `fvRsPathAtt` z `IPG-VPC-EXT-SW` i przywróć `BPDU Guard` po powrocie portu do ról serwerowych.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #09: Port trasowany lub L2 firewalla (L3Out SVI vs Service Graph PBR/GoTo)',
          detail: [
            '**Required objects:** (L3Out) `SWP-BL-115-116`, `IFP-BL-FW`, `IPG-FW-L3`, `AEP-FW-L3`, `L3DOM-FW` (`l3extDomP`), `VP-L3OUT-STATIC`, `l3extOut` + `l3extLNodeP` + `l3extLIfP`; LUB (L2/PBR) `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `EPG-FW-*` / `vnsLDevVip` (`FW-ALPHA-HA` `10.10.250.10`).',
            '**Object dependencies:** Trasowane porty firewalla MUSZĄ wiązać `l3extDomP` (NIGDY `physDomP`); porty L2/PBR wiążą `physDomP`.',
            '**Planning inputs:** Tryb (`Routed BGP/OSPF` vs `L2/PBR`), VIP `10.10.250.10`, MAC `00:50:56:fa:01:10`, MTU `1500/9000`, `VLAN` (`3905` L3Out lub `105` PBR), sondy zdrowia.',
            '**Config/verification:** Sprawdź `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` lub `show service redir info` + `show endpoint ip 10.10.250.10` oraz `show vlan extended` na `Node 115/116`.',
            '**Expected endpoint learning:** L3Out uczy się sąsiada w tablicy ARP VRF (`show ip arp vrf ...`); PBR/L2 uczy się `10.10.250.10` (`00:50:56:fa:01:10`) w usługowym BD.',
            '**Failure points:** Powiązanie L3Out z `PHYS-DOM-PROD` zamiast `l3extDomP`, niezgodność MTU lub brak śledzenia `redirect` health-group podczas przełączania `FW-ALPHA-HA`.',
            '**Troubleshooting:** Sprawdź `moquery -c l3extRsPathL3OutAtt` / `fvRsPathAtt` oraz `show service redir health-group` na `Node 115/116`.',
            '**Operational risk:** Kolizja VLAN SVI L3Out z aktywnym VLAN Tenant EPG na tym samym Border Leaf powoduje `F0467` i przerywa inspekcję.',
            '**Rollback:** Odciąż ruch z firewalla (`disable PBR` lub shut `l3extLIfP`), usuń dowiązanie i przywróć `configSnapshot` dla bezpośredniego trasowania.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #10: Podłączenie vPC klastra firewalli (FW-ALPHA-HA Active/Standby)',
          detail: [
            '**Required objects:** `SWP-BL-115-116`, `IFP-BL-FW`, `IFS-FW01-VPC` -> **unikalne `IPG-VPC-FW01`** (`lagT=node`, `LACP Active`) ORAZ `IFS-FW02-VPC` -> **unikalne `IPG-VPC-FW02`** (`lagT=node`, `LACP Active`), `AEP-FW-L3`/`AEP-PROD-SERVERS`, `L3DOM-FW`/`PHYS-DOM-PROD`, dowiązania do OBU `IPG-VPC-FW01` i `IPG-VPC-FW02`.',
            '**Object dependencies:** Każdy fizyczny firewall (`FW-ALPHA-01` i `FW-ALPHA-02`) MUSI posiadać własne dedykowane vPC IPG! Klaster Active/Standby `FW-ALPHA-HA` przenosi VIP `10.10.250.10` oraz vMAC `00:50:56:fa:01:10` podczas failover.',
            '**Planning inputs:** Pary portów (`Node 115/116 Eth1/30` -> `FW-ALPHA-01`; `Eth1/31` -> `FW-ALPHA-02`), timery LACP, ustawienia `Dataplane Learning` i Rogue EP Control.',
            '**Config/verification:** Potwierdź w `show vpc extended` DWA osobne vPC (`Po10` dla `FW01`, `Po11` dla `FW02`); wywołaj failover HA i obserwuj przeniesienie `00:50:56:fa:01:10` z `Po10` na `Po11`.',
            '**Expected endpoint learning:** Aktywny `FW-ALPHA-01` posiada `10.10.250.10` / `00:50:56:fa:01:10` na `IPG-VPC-FW01`; przy przełączeniu `FW-ALPHA-02` emituje GARP, a `Node 115/116` aktualizują `show endpoint` na `IPG-VPC-FW02` w <1s.',
            '**Failure points:** Połączenie `FW-ALPHA-01` i `FW-ALPHA-02` w JEDNO wspólne `IPG-VPC-FW-HA` (psuje LACP przez różne System ID!) albo agresywny Rogue Endpoint Control zamrażający `00:50:56:fa:01:10`.',
            '**Troubleshooting:** Sprawdź `show lacp interface` osobno na `Po10` i `Po11`, a także `moquery -c epControlP` i `show endpoint mac 0050.56fa.0110`.',
            '**Operational risk:** Zamrożenie `00:50:56:fa:01:10` przez Rogue Endpoint Control po 3 szybkich przełączeniach HA odcina cały ruch za firewallem w `DC-ALPHA`.',
            '**Rollback:** Przełącz rolę aktywną z powrotem na `FW-ALPHA-01`, wyczyść blokadę rogue-EP lub usuń dowiązanie `IPG-VPC-FW02` do czasu naprawy.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj tryb VMware DVS (`LACP` vs `Originating Virtual Port`), zgodność STP przełącznika zewnętrznego oraz rozdział vPC IPG dla każdego firewalla (`IPG-VPC-FW01` vs `IPG-VPC-FW02`). Ryzyko operacyjne: pozostawienie `BPDU Guard` na trunku przełącznika zewnętrznego (`Workflow #08`) lub współdzielenie jednego vPC IPG przez dwa firewalle HA (`Workflow #10`) natychmiast powoduje `err-disable` lub rozpad LACP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: wykonaj `configSnapshot` przed modyfikacją portów ESXi, przełączników zewnętrznych lub `FW-ALPHA-HA`. Odizoluj wadliwe połączenie przez zdjęcie ruchu (przełączenie `FW-ALPHA-HA` lub vSphere Maintenance Mode), usunięcie nowych `fvRsPathAtt`/`l3extRsPathL3OutAtt` i przywrócenie IPG lub migawki.'
        }
      ],
      cliTitles: [
        'Weryfikacja ESXi VMM Discovery oraz MAC-Pinning vs LACP vPC na Node 111 (Simulated evidence)',
        'Inspekcja rozdzielonych HA vPC IPG firewalli (IPG-VPC-FW01 i IPG-VPC-FW02) oraz stanu STP/MCP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Node 111/112` wykrywają uplinki ESXi `VCENTER-ALPHA-01` przez LLDP/CDP z dynamicznymi sieciami VLAN (`1100-1199`) w `vmmEpPD`, trunki zewnętrznego przełącznika przenoszą BPDU bez `bpduguard` pod ochroną `MCP`, a jednostki `FW-ALPHA-HA` pracują na osobnych wiązkach `IPG-VPC-FW01` i `IPG-VPC-FW02` z czystym failover `00:50:56:fa:01:10`.',
      comparisonTable: {
        title: 'Macierz inżynierska ACI Connection Workflows #06–#10',
        headers: ['Scenariusz', 'Domena i pula VLAN', 'Ustawienia IPG i LACP', 'STP / MCP / Specjalne zabezpieczenia'],
        rows: [
          ['`ACI Connection Workflow #06`', '`PHYS-DOM-PROD` (`101-120`)', '`lagT=node`, `LACP Active` (unikalne IPG)', '`BPDU Guard ON`, `MCP ON`, symetryczne okablowanie'],
          ['`ACI Connection Workflow #07`', '`VMM-DOM-VMWARE` (`1100-1199`)', '`LACP Active` (DVS LAG) LUB `mac-pin`', '`CDP` lub `LLDP` obowiązkowe dla DVS VMM'],
          ['`ACI Connection Workflow #08`', '`PHYS-DOM-PROD` (`101-120`)', '`lagT=node`, `LACP Active`', '**BPDU Guard OFF** (ACI zalewa BPDU), `MCP ON`, Storm Control'],
          ['`ACI Connection Workflow #09`', '`L3DOM-FW` (`l3extDomP`) lub `PHYS`', 'Access lub vPC IPG wg trybu', 'Routed używa `l3extLIfP`; PBR sprawdza `service redir`'],
          ['`ACI Connection Workflow #10`', '`L3DOM-FW` lub `PHYS-DOM-PROD`', '2 OSOBNE vPC IPG (`FW01` i `FW02`)', 'Upewnij się, że Rogue EP Control nie zamrozi `00:50:56:fa:01:10`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Workflow #07 host ESXi traci łączność ze wszystkimi VM natychmiast po migracji na VMM-DOM-VMWARE DVS',
          causes: [
            'ACI `IPG-VPC-ESX-LACP` ustawiono na `LACP Active`, podczas gdy vCenter DVS pozostał w trybie `Route Based on Originating Virtual Port` (bez LACP) — lub odwrotnie.'
          ],
          resolution: [
            'Uzgodnij obie strony: `LACP Active` w ACI + DVS LACP LAG LUB `mac-pin` w ACI + DVS Originating Virtual Port.'
          ]
        },
        {
          symptom: 'W Workflow #10 przełączenie zapasowe FW-ALPHA-HA przerywa ruch VIP 10.10.250.10 po 3 testowych failoverach',
          causes: [
            'Oba firewalle współdzieliły jedno vPC IPG ALBO Rogue Endpoint Control wykrył szybkie przeniesienia MAC `00:50:56:fa:01:10` między `IPG-VPC-FW01` a `IPG-VPC-FW02` i poddał MAC kwarantannie.'
          ],
          resolution: [
            'Rozdziel `FW-ALPHA-01` i `FW-ALPHA-02` na osobne vPC IPG, sprawdź `show endpoint mac 0050.56fa.0110` pod kątem flagi `rogue` i skoryguj progi `epControlP`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja ESXi VMM, zalewania BPDU przełączników zewnętrznych i vPC firewalli HA',
        objectives: [
          'Porównać stan port-channel `LACP Active` vs `mac-pin` dla `Workflow #07` (`IPG-VPC-ESX-LACP`).',
          'Zweryfikować `BPDU Guard OFF` + `MCP ON` w `Workflow #08` oraz izolację dwóch IPG (`IPG-VPC-FW01`/`FW02`) w `Workflow #10`.'
        ],
        steps: [
          'Sprawdź `compHv`, `lldpAdjEp` oraz `vmmEpPD` dla integracji `VMM-DOM-VMWARE`.',
          'Potwierdź, że `IPG-VPC-FW01` i `IPG-VPC-FW02` rozwiązują się do osobnych `Po` w `show vpc extended`.'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy w Workflow #07 wybrać mac-pinning (mac-pin) zamiast LACP Active na ESXi vPC IPG?',
          a: 'B1-B2: Wybierz `LACP Active`, gdy VMware DVS korzysta z LACP LAG; wybierz `mac-pin`, gdy host ESXi używa standardowego teamingu DVS ("Route Based on Originating Virtual Port") bez LACP. Szczegóły Senior: W `mac-pin` `Node 111/112` nie wysyłają ani nie oczekują LACP PDU, więc rozruch PXE i VMkernel działają natychmiast przy zachowaniu ochrony przed pętlami vPC. `LACP Active` zapewnia równoważenie przepływów na DVS LAG, ale wymaga Enterprise Plus DVS LACP. Dopytanie: Co się stanie przy `LACP Active` w ACI przeciwko non-LACP DVS? ACI zawiesi porty członkowskie.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w Workflow #08 (trunk zewnętrznego przełącznika L2) należy wyłączyć BPDU Guard i co zastępuje ochronę przed pętlami STP wewnątrz ACI?',
          a: 'B1-B2: Zewnętrzny przełącznik wysyła prawidłowe BPDU STP, które natychmiast zablokują port ACI w `err-disable` przy włączonym BPDU Guard; wewnątrz ACI ochronę zapewniają MCP oraz zalewanie BPDU w Bridge Domain. Szczegóły Senior: ACI nie uruchamia STP, lecz zalewa zewnętrzne BPDU wewnątrz `BD` (w ramach tego samego VLAN), umożliwiając zewnętrznym przełącznikom Catalyst samodzielne wykrywanie pętli. Z kolei `mcpIfPol` (`MCP`) wysyła sondy i przy wykryciu pętli natychmiast blokuje port (`mcp-loop-errdisable`). Dopytanie: Dlaczego unikać `BPDU Filter` na portach przełącznika zewnętrznego? Filtrowanie BPDU oślepia zewnętrzne przełączniki wobec pętli między dwoma trunkami ACI.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego współdzielenie jednego vPC IPG (IPG-VPC-FW-HA) przez FW-ALPHA-01 i FW-ALPHA-02 w Workflow #10 gwarantuje awarię?',
          a: 'B1-B2: Ponieważ aktywny i zapasowy firewall to dwa odrębne urządzenia fizyczne z różnymi LACP System ID, włożenie obu do jednego vPC IPG zmusza ACI do traktowania obu jako jednego port-channelu i wyłączenia jednej jednostki. Szczegóły Senior: Każdy firewall (`FW-ALPHA-01` na `Eth1/30` i `FW-ALPHA-02` na `Eth1/31`) prowadzi własny LACP, więc wymaga osobnego `infraAccBndlGrp` (`IPG-VPC-FW01` i `IPG-VPC-FW02` jako `Po10` i `Po11`). Przy failover `00:50:56:fa:01:10` przenosi się z `Po10` na `Po11` przez GARP. Dopytanie: Jaka funkcja ACI może zablokować szybkie przenoszenie MAC przy failover? Rogue Endpoint Control (`epControlP`).',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt chce zmigrować FW-ALPHA-HA z trybu L2/PBR na PHYS-DOM-PROD do trasowanego L3Out BGP na Node 115/116 bez przełączania światłowodów. Które obiekty dostępu muszą się zmienić i dlaczego?',
          a: 'B1-B2: Porty firewalla muszą przejść z `AEP-PROD-SERVERS` / `PHYS-DOM-PROD` na dedykowany `AEP-FW-L3` / `L3DOM-FW` (`l3extDomP`) ze statyczną pulą L3Out, ponieważ L3Out nie może korzystać z Physical Domain. Szczegóły Senior: W ACI `l3extLIfP` waliduje enkapsulacje wyłącznie wobec `l3extDomP`, a nie `physDomP`. Wydziel rozłączny VLAN L3Out (`3905`) w `VP-L3OUT-STATIC`, przepnij AEP portów na `AEP-FW-L3` -> `L3DOM-FW` i usuń stare `fvRsPathAtt`, aby nie wywołać `F0467` `encap-already-in-use`. Dopytanie: Czy jeden port może przenosić jednocześnie Tenant EPG i L3Out SVI? Tylko z osobnymi sieciami VLAN i dwiema domenami na AEP — w EuroForge są rozdzielone.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 8. aci5d3-acc-workflows-11-to-15-ops
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-workflows-11-to-15-ops',
    {
      title: 'ACI Connection Workflows #11–#15: Multi-VLAN Storage, Bare-Metal Multi-EPG, міграція між Leaf, додавання VLAN наживо та безпечне виведення з експлуатації',
      designBrief:
        'Виконуйте операційні сценарії Day-2 ACI Connection Workflows #11–#15: багато-VLAN сховища, bare-metal multi-EPG хости, міграція серверів між leaf-комутаторами, безперервне додавання VLAN наживо та виведення без сирітських записів.',
      overview:
        'Операції Day-2 спричиняють більшість інцидентів, коли інженери додають VLAN, переносять сервери між leaf-комутаторами або виводять обладнання без очищення `fvRsPathAtt` чи `infraPortBlk`. **ACI Connection Workflow #11** – **ACI Connection Workflow #15** формують безвідмовні регламенти для багато-VLAN сховищ, змішаних bare-metal серверів, міграцій (`Node 113` -> `Node 111/112` vPC), живого розширення VLAN і безпечного демонтажу.',
      keyConcepts: [
        {
          term: 'Workflow #11 та #12 (Multi-VLAN Storage і Bare-Metal Multi-EPG)',
          detail: 'Workflow #11 розділяє VLAN сховища (iSCSI/NFS/реплікація) на окремі EPG з jumbo MTU (`9000` QoS + `9216` фабрика) та вибором LACP або non-LACP MPIO. Workflow #12 поєднує 1 `native` (`802.1P`) провіжинг-VLAN із кількома `regular` EPG на bare-metal.'
        },
        {
          term: 'Workflow #13 (міграція сервера між Leaf)',
          detail: 'Перенесення хоста з `Node 113 Eth1/5` на `Node 111/112 Eth1/10` (`vPC`) вимагає **попереднього розгортання** цільових `IFP/IPG/fvRsPathAtt` (`immediate`) ДО перекомутації кабелів, перевірки `show endpoint` після GARP і лише потім видалення привʼязки `Node 113`.'
        },
        {
          term: 'Workflow #14 (додавання нового VLAN наживо без дропів)',
          detail: 'Додавання `vlan-104` до активного транку `IPG-VPC-SRV-LACP` НЕ ЧІПАЄ наявні `IPG`, `AEP` або `fvRsPathAtt` (`vlan-103`). Лише переконайтеся, що `vlan-104` є в `VP-PHYS-STATIC`, перевірте `fvRsDomAtt` на новому EPG і додайте новий `fvRsPathAtt` (`vlan-104`, `regular`).'
        },
        {
          term: 'Workflow #15 (безпечне виведення порту з експлуатації)',
          detail: 'Видалення у зворотному порядку — спершу Tenant `fvRsPathAtt` -> перевірка очищення `show endpoint` і `show vlan extended` -> видалення `IFS-*` -> видалення унікального `PC/vPC IPG` -> admin-shut — унеможливлює сирітські `F0467` та застарілий `CAM`.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Connection Workflow #11: Multi-VLAN пристрій зберігання (розділення iSCSI/NFS/реплікації)',
          detail: [
            '**Required objects:** `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-STG01-VPC` (або окремі `IPG-ACC-SINGLE` для iSCSI A/B MPIO без LACP!), унікальний `IPG-VPC-STG01-NFS` (`lagT=node`, MTU `9000` QoS, `LACP Active`, `LLDP ON`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-STG-NFS` (`vlan-106`), `EPG-STG-REPL` (`vlan-107`).',
            '**Object dependencies:** NAS/NFS LIF використовують vPC LACP (`IPG-VPC-STG01-NFS`), тоді як блочний **iSCSI** MPIO ізолює Fabric A (`Node 111`, `IPG-ACC-SINGLE`) і Fabric B (`Node 112`, `IPG-ACC-SINGLE`) на окремих VLAN (`108`, `109`) БЕЗ LACP.',
            '**Planning inputs:** Специфікація контролера (NFS LACP проти iSCSI MPIO), jumbo MTU (`9000` на NIC + `9216` фабрика), окремі `BD`/`VRF`, VLAN `106..109` у `VP-PHYS-STATIC`.',
            '**Config/verification:** Перевірте `show interface eth1/14 counters` (`MTU 9216`, нуль `giant`/`drop`), `ping -M do -s 8972` між ESXi/DB і сховищем та `show vlan extended`.',
            '**Expected endpoint learning:** MAC/IP контролера (`10.106.1.10` NFS, `10.108.1.10` iSCSI-A, `10.109.1.10` iSCSI-B) стабільно вивчаються у своїх BD без флуктуацій між leaf.',
            '**Failure points:** Змішування iSCSI MPIO в один LACP vPC всупереч HCL, відсутність jumbo MTU на одному з рівнів або `BPDU Guard` на внутрішньому бриджі шасі сховища.',
            '**Troubleshooting:** Тестуйте `ping` із `DF=1` (`1472B` проти `8972B`); перевірте `show queuing interface eth1/14` та `show policy-map interface`.',
            '**Operational risk:** Зміна QoS/MTU на живому спільному IPG перезапускає шляхи зберігання та викликає VMware APD (`All Paths Down`).',
            '**Rollback:** Відкотіть щойно додані `fvRsPathAtt` сховища або поверніть LIF на `MTU 1500` / попередній селектор перед видаленням `IFS-STG01-VPC`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #12: Кілька VLAN на Bare-Metal хості (змішані Native + теговані підінтерфейси)',
          detail: [
            '**Required objects:** `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-10`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-WEB` (`vlan-101`, `mode="native"`), `EPG-APP` (`vlan-102`, `mode="regular"`), `EPG-DB` (`vlan-103`, `mode="regular"`).',
            '**Object dependencies:** Усі 3 EPG вимагають `fvRsDomAtt` -> `PHYS-DOM-PROD` і `fvRsPathAtt` -> `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`; ЛИШЕ `EPG-WEB` використовує `mode="native"`, а `EPG-APP` і `EPG-DB` — `mode="regular"`.',
            '**Planning inputs:** Нетегований `bond0` (`10.101.1.40/24`), `bond0.102` (`10.102.1.40/24`), `bond0.103` (`10.103.1.40/24`), підтвердження єдиного `native` VLAN на `IPG-VPC-SRV-LACP`.',
            '**Config/verification:** Перевірте `show vlan extended` (`vlan-101` native, `102,103` tagged на `Po1`) і `ip -d link show` у Linux.',
            '**Expected endpoint learning:** Один MAC агрегації (`aa:bb:cc:dd:ee:10`) коректно вивчається в `BD-WEB-101`, `BD-APP-102` і `BD-DB-103` на `Po1`, бо ACI розділяє MAC-таблиці за BD/VLAN.',
            '**Failure points:** Другий `native`/`untagged` EPG (`F0467`), тегування `bond0.101` в ОС при `mode="native"` в ACI або відсутній контракт між `EPG-APP` та `EPG-DB`.',
            '**Troubleshooting:** Виконайте `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'` для перевірки `mode` і `tcpdump -i bond0 -e` на Linux.',
            '**Operational risk:** Зміна `native` EPG під час роботи PXE/менеджменту миттєво відключає нетеговане керування сервером.',
            '**Rollback:** Видаліть додані `regular` `fvRsPathAtt` (`vlan-102`/`103`) або поверніть `EPG-WEB` у `mode="untagged"`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #13: Міграція сервера між Leaf (Node 113 до Node 111/112 vPC)',
          detail: [
            '**Required objects:** Джерело `SWP-LEAF-113` / `IFP-LEAF-113` (`Eth1/5`) / `fvRsPathAtt(paths-113/pathep-[eth1/5])`; Ціль `SWP-LEAF-111-112` / `IFP-LEAF-111-112` / `IFS-SRV-VPC-10` / `IPG-VPC-SRV-LACP` / `fvRsPathAtt(protpaths-111-112/pathep-[IPG-VPC-SRV-LACP])`.',
            '**Object dependencies:** Обидва шляхи мають посилатися на `PHYS-DOM-PROD` (`VP-PHYS-STATIC`) та `EPG-DB` (`vlan-103`) **одночасно** під час підготовки вікна міграції (`instrImedcy="immediate"`).',
            '**Planning inputs:** Вікно змін, цільові порти (`Node 111/112 Eth1/10`), план перебудови NIC (`802.3ad`), базовий знімок `show endpoint`.',
            '**Config/verification:** (1) Попередньо створіть цільові `IFS-SRV-VPC-10` + `IPG-VPC-SRV-LACP` + `fvRsPathAtt` (`immediate`); (2) перевірте `show vlan extended` на `Node 111/112` ДО вимкнення `113`; (3) переключіть кабелі та надішліть GARP; (4) перевірте переїзд `show endpoint` на `Node 111/112 Po1`; (5) видаліть старий `Node 113` `fvRsPathAtt`.',
            '**Expected endpoint learning:** Після GARP на `Node 111/112` COOP оновлює реєстр на `Node 111/112` `VPC-VIP`, а `Node 113` очищує старий `Local` запис.',
            '**Failure points:** Видалення привʼязки `Node 113` до перевірки цілі, розбіжність `mode` або завислий мовчазний IP на `Node 113`, поки лінк `113` лишається `UP`.',
            '**Troubleshooting:** Перевірте `show endpoint ip 10.103.1.40` на `Node 113`, `Node 111` і `ALPHA-SPINE-101` (`show coop internal info repo ep`); запустіть `arping -U`.',
            '**Operational risk:** Вимкнення `Node 113` до коміту `IPG-VPC-SRV-LACP` і `fvRsPathAtt` на `Node 111/112` перетворює 5-секундне перемикання на тривалу аварію.',
            '**Rollback:** Оскільки `Node 113` `fvRsPathAtt` лишається активним до фінальної перевірки, для миттєвого відкату достатньо повернути патч-корд у `Node 113 Eth1/5`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #14: Додавання нового VLAN без переривання робочого трафіку',
          detail: [
            '**Required objects:** `VP-PHYS-STATIC` (`fvnsVlanInstP` — лише адитивний новий `fvnsEncapBlk`, якщо VLAN поза `101-120`), `EPG-ERP-MFG` (`fvAEPg` + `BD-ERP-104`), `fvRsDomAtt` (`PHYS-DOM-PROD`), `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, `encap="vlan-104"`, `mode="regular"`, `immediate`).',
            '**Object dependencies:** ЖОДНИХ змін у `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS` чи наявному `EPG-DB` `fvRsPathAtt` (`vlan-103`).',
            '**Planning inputs:** Вільний VLAN (`104`), `BD-ERP-104` + контракт (`CON-*`), підтвердження `mode="regular"` (НЕ `native`/`untagged`), готовий `bond0.104` на хості.',
            '**Config/verification:** Додайте `fvRsDomAtt` + `fvRsPathAtt` (`vlan-104`, `regular`) на `EPG-ERP-MFG`; безперервний `ping` на `10.103.1.40` має дати **0 втрат**; `show vlan extended` показує `103` і `104` на `Po1`.',
            '**Expected endpoint learning:** Наявний `EPG-DB` (`10.103.1.40`) не торкається в CAM/EPM; `EPG-ERP-MFG` (`10.104.1.40`) вивчається незалежно на `Po1`.',
            '**Failure points:** Випадкове переписування або видалення наявного `fvnsEncapBlk` (`101-120`) замість додавання нового блоку, другий `native` VLAN (`F0467`) або редагування `IPG-VPC-SRV-LACP`.',
            '**Troubleshooting:** Перевірте `moquery -c faultInst -f \'fault.Inst.dn*"EPG-ERP-MFG"\'` і `show vlan extended` на `Node 111/112`.',
            '**Operational risk:** Зміна меж або перестворення наявного `fvnsEncapBlk` миттєво скидає всі активні VLAN цього блоку в усій фабриці!',
            '**Rollback:** Видаліть ЛИШЕ новий `fvRsPathAtt` (`vlan-104`) під `EPG-ERP-MFG` — трафік `vlan-103` не постраждає.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #15: Безпечне виведення підключення з експлуатації (нуль сирітського CAM і привʼязок)',
          detail: [
            '**Required objects:** Усі `fvRsPathAtt` на цільовому порту/vPC, `IFS-*` (`infraHPortS`), унікальний `IPG-VPC-*` (якщо PC/vPC), адмін-стан порту (`OutOfService` / admin-down).',
            '**Object dependencies:** Суворо **згори донизу Tenant -> Access -> Physical**: (1) переконайтесь, що хост вимкнено й трафік нульовий; (2) видаліть УСІ `fvRsPathAtt`; (3) перевірте порожній `show vlan extended` на порту; (4) переведіть порт в `OutOfService`/admin-down; (5) видаліть `IFS-*` та унікальний `IPG-VPC-*` (НІКОЛИ не видаляйте спільні `IPG-ACC-SINGLE` чи `AEP-PROD-SERVERS`!).',
            '**Planning inputs:** Погоджена заявка на демонтаж, список усіх `fvRsPathAtt` (`moquery -c fvRsPathAtt`), перевірка, чи IPG спільний або виділений.',
            '**Config/verification:** `moquery -c fvRsPathAtt` повертає 0 записів для старого шляху; `show endpoint` і `show vlan extended` на `Eth1/10` порожні; у `faultInst` нуль сирітських `F0467`.',
            '**Expected endpoint learning:** MAC/IP (`10.103.1.40`) одразу видаляються з `Node 111/112` EPM та spine COOP без застарілих bounce-записів.',
            '**Failure points:** Видалення `IPG-VPC-SRV-OLD` або `IFS-SRV-VPC-OLD` ДО видалення `fvRsPathAtt` (породжує вічні `F0467`!), або видалення спільного `IPG-ACC-SINGLE` (кладе сусідні сервери!).',
            '**Troubleshooting:** При появі `F0467` знайдіть залишки через `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"OLD_NAME"\'` і видаліть їх.',
            '**Operational risk:** Підключення нового сервера в порт, де залишилися старі `fvRsPathAtt`, віддає йому чужі тенантські EPG.',
            '**Rollback:** Відновіть конфігурацію з `configSnapshot` до демонтажу і переведіть порт назад в `InService` у разі скасування робіт.'
          ].join('\n')
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевіряйте адитивність змін пулу VLAN (`Workflow #14`), попередньо готуйте цільові привʼязки перед переключенням кабелів (`Workflow #13`) і робіть аудит усіх `fvRsPathAtt` перед видаленням IPG (`Workflow #15`). Операційний ризик: видалення vPC IPG перед видаленням `fvRsPathAtt` залишає стійкі `F0467`, а зміна меж активного `fvnsEncapBlk` кладе продакшен-VLAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: знімайте `moquery -c fvRsPathAtt` + APIC `configSnapshot` перед Day-2 змінами. У `Workflow #13` тримайте `Node 113` активним до перевірки `show endpoint` на `Node 111/112`; у `Workflow #14` видаляйте лише новий `fvRsPathAtt`; у `Workflow #15` відновлюйте зі знімка або експортованого JSON.'
        }
      ],
      cliTitles: [
        'Аудит перед міграцією/демонтажем та перевірки без сирітських записів у Workflow #13/#14/#15 (Simulated evidence)',
        'Перевірка безперервного додавання VLAN (Workflow #14) і переміщення endpoint (Workflow #13) на Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): сховище (`Workflow #11`) і змішаний bare-metal (`Workflow #12`) стабільно працюють на багато-VLAN підінтерфейсах, `Workflow #13` заздалегідь готує `Node 111/112` для швидкого переключення, `Workflow #14` додає `vlan-104` без жодної втрати на `vlan-103`, а `Workflow #15` очищає `fvRsPathAtt` -> `IFS` -> `IPG` без помилок `F0467`.',
      comparisonTable: {
        title: 'Операційний підсумок ACI Connection Workflows #11–#15',
        headers: ['Сценарій', 'Головна мета', 'Критичне правило послідовності', 'Якої помилки уникаємо'],
        rows: [
          ['`ACI Connection Workflow #11`', 'Multi-VLAN сховище (`NFS`/`iSCSI`)', 'Окремі LACP NAS та non-LACP iSCSI + MTU `9000`', 'Загін MPIO iSCSI у спільний LACP або дроп jumbo-кадрів'],
          ['`ACI Connection Workflow #12`', 'Bare-metal `native` + `regular`', 'Макс. 1 `native` EPG + N `regular` на `IPG-VPC-SRV-LACP`', 'Два `native`/`untagged` EPG на одній збірці (`F0467`)'],
          ['`ACI Connection Workflow #13`', 'Міграція сервера (`Node 113` -> `111/112`)', 'Pre-stage цільового `fvRsPathAtt` ДО вимкнення `113`', 'Видалення старого шляху до перевірки нового каблювання'],
          ['`ACI Connection Workflow #14`', 'Живе додавання VLAN (`vlan-104`)', 'Додати лише `fvRsPathAtt` (адитивний `fvnsEncapBlk` за потреби)', 'Редагування живого IPG чи звуження наявного пулу'],
          ['`ACI Connection Workflow #15`', 'Безпечне виведення порту', 'Видалити `fvRsPathAtt` ПЕРШИМ -> `IFS-*` -> унікальний `IPG`', 'Сирітські `F0467` або видалення спільного `IPG-ACC-SINGLE`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після демонтажу старого vPC-сервера на EPG-DB зʼявляється постійна критична помилка F0467 (invalid-path)',
          causes: [
            'Інженер видалив `IPG-VPC-SRV-OLD` та `IFS-SRV-VPC-OLD` раніше за `fvRsPathAtt` під `EPG-DB` і `EPG-ERP-MFG`.'
          ],
          resolution: [
            'Виконайте `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-OLD"\'`, знайдіть усі залишені привʼязки EPG та видаліть ці `fvRsPathAtt`.'
          ]
        },
        {
          symptom: 'Після міграції bare-metal хоста з Node 113 на Node 111/112 (Workflow #13) відповіді продовжують іти на Node 113 понад 60 секунд',
          causes: [
            'Хост мовчав після переключення кабелю або на `Node 113 Eth1/5` лишався активний оптичний лінк, що затримав миттєвий flush.'
          ],
          resolution: [
            'Надішліть `arping -U -I bond0.103 10.103.1.40` з мігрованого хоста й одразу переведіть `Node 113 Eth1/5` в admin-down.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання Day-2 додавання VLAN (#14) і безпечного демонтажу (#15) без помилок',
        objectives: [
          'Додати `vlan-104` (`EPG-ERP-MFG`) на `IPG-VPC-SRV-LACP` із нульовою втратою пакетів на `vlan-103` (`EPG-DB`).',
          'Виконати демонтаж тестового vPC-сервера у зворотному порядку (`fvRsPathAtt` -> `IFS` -> унікальний `IPG`) з `0` помилок `F0467`.'
        ],
        steps: [
          'Перевірте `moquery -c fvRsPathAtt` до та після додавання `EPG-ERP-MFG` (`vlan-104`) на `IPG-VPC-SRV-LACP`.',
          'Пройдіть 5-крокову послідовність Workflow #15 на тестовому порту й підтвердьте чистий `faultInst`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому в Workflow #14 додавання нового VLAN на живий vPC-сервер відбувається без втрат, і яка необережна дія перетворить його на збій?',
          a: 'B1-B2: Додавання нового `fvRsPathAtt` (`vlan-104`) програмує лише новий VLAN, не зачіпаючи фізичний IPG чи `vlan-103` — якщо тільки хтось не редагує IPG або наявний блок пулу VLAN. Деталі Senior: `IPG-VPC-SRV-LACP` лишається незмінним. Збої стаються, коли (1) переписують або видаляють/створюють наявний `fvnsEncapBlk` (`101-120`) замість додавання нового блоку, (2) чіпають параметри `LACP`/`Link-Level` у `IPG-VPC-SRV-LACP`, або (3) ставлять `mode="native"` поверх наявного `native`. Уточнення: Що слід перевірити в `VP-PHYS-STATIC` першим? Чи вже входить `vlan-104` у `101-120`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Який обовʼязковий порядок видалення обʼєктів у Workflow #15 при демонтажі vPC-сервера і що станеться при його порушенні?',
          a: 'B1-B2: Завжди спершу видаляйте Tenant `fvRsPathAtt`, потім Interface Selector (`IFS-*`) і наприкінці унікальний vPC IPG — зворотний порядок залишає сирітські помилки `F0467` або ламає інші сервери, якщо IPG був спільним. Деталі Senior: Видалення `IPG-VPC-OLD` за активних `fvRsPathAtt` миттєво піднімає критичні `F0467` (`invalid-path`) в усіх EPG. А видалення спільного `IPG-ACC-SINGLE` руйнує налаштування всіх решти одиночних серверів. Уточнення: Як перевірити всіх споживачів перед видаленням IPG? Запитати `fvRsPathAtt` за назвою IPG та `infraRsAccBaseGrp` для всіх `infraHPortS`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Сплануйте Workflow #13 для міграції одиночного сервера з Node 113 Eth1/5 (EPG-DB vlan-103) на Node 111/112 Eth1/10 (vPC) із субсекундним простоєм.',
          a: 'B1-B2: Заздалегідь створіть цільовий селектор на `Node 111/112`, IPG і `fvRsPathAtt` (`immediate`) до перенесення кабелю, перевірте `show vlan extended` на обох цільових leaf, переключіть хост, надішліть GARP і лише потім приберіть привʼязки `Node 113`. Деталі Senior: Паралельна присутність `fvRsPathAtt` на `Node 113` і `Node 111/112` гарантує, що `vlan-103` уже запрограмований в ASIC `111/112` до перемикання. Після GARP COOP миттєво перенаправляє трафік на `VPC-VIP`, а збереження `Node 113` до кінця залишає миттєвий відкат. Уточнення: А якщо хост має два NIC в `active-backup`? Перенесіть спершу резервний NIC на `Node 111`, переключіться на нього, потім перенесіть другий.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в Workflow #11 інженер сховищ наполягає на двох не-LACP Access Port IPG на Node 111 та Node 112 для блочного iSCSI замість одного LACP vPC?',
          a: 'B1-B2: Системи зберігання з iSCSI MPIO потребують двох ізольованих незалежних L2-шляхів (`Fabric A` і `Fabric B`), щоб кожна сесія ініціатора детерміновано йшла своїм NIC і leaf без хешування LACP чи звʼязування vPC. Деталі Senior: Із MPIO через `EPG-STG-ISCSI-A` (`vlan-108` на `Node 111`) та `EPG-STG-ISCSI-B` (`vlan-109` на `Node 112`, обидва `IPG-ACC-SINGLE`) ініціатори тримають паралельні TCP-сесії у розділених L2-доменах. Натомість NAS/NFS LIF часто використовують `IPG-VPC-STG01-NFS` (`LACP Active` vPC) для агрегації смуги. MTU `9000` (при `9216` у фабриці) виключає APD. Уточнення: Чи можуть iSCSI A і B ділити один VLAN у vPC? Технічно так, але роздільні VLAN на окремих портах дають найчистішу ізоляцію.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'ACI Connection Workflows #11–#15: Multi-VLAN Storage, Bare-Metal Multi-EPG, migracja między Leafami, dodawanie VLAN na żywo i bezpieczna likwidacja',
      designBrief:
        'Realizuj procedury operacyjne Day-2 ACI Connection Workflows #11–#15: macierze Multi-VLAN, hosty bare-metal multi-EPG, migracje serwerów między leafami, bezprzerwowe dodawanie VLAN na żywo i likwidację bez osieroconych wpisów.',
      overview:
        'Prace Day-2 generują większość incydentów produkcyjnych, gdy inżynierowie dodają sieci VLAN, przenoszą serwery między przełącznikami leaf lub wycofują sprzęt bez usunięcia `fvRsPathAtt` i `infraPortBlk`. **ACI Connection Workflow #11** – **ACI Connection Workflow #15** ustanawiają bezprzerwowe procedury dla macierzy multi-VLAN, serwerów bare-metal, migracji (`Node 113` -> `Node 111/112` vPC), rozbudowy VLAN na żywo oraz czystej likwidacji.',
      keyConcepts: [
        {
          term: 'Workflow #11 i #12 (Multi-VLAN Storage oraz Bare-Metal Multi-EPG)',
          detail: 'Workflow #11 separuje sieci VLAN macierzy (iSCSI/NFS/replikacja) na dedykowanych EPG z jumbo MTU (`9000` QoS + `9216` fabryka) i doborem LACP vs non-LACP MPIO. Workflow #12 łączy 1 `native` (`802.1P`) VLAN rozruchowy z wieloma `regular` EPG na serwerze bare-metal.'
        },
        {
          term: 'Workflow #13 (Migracja serwera między Leafami)',
          detail: 'Przeniesienie hosta z `Node 113 Eth1/5` na `Node 111/112 Eth1/10` (`vPC`) wymaga **wstępnego przygotowania** docelowych `IFP/IPG/fvRsPathAtt` (`immediate`) PRZED przepięciem kabli, weryfikacji `show endpoint` po GARP i dopiero wtedy usunięcia dowiązania `Node 113`.'
        },
        {
          term: 'Workflow #14 (Bezprzerwowe dodanie nowego VLAN na żywo)',
          detail: 'Dodanie `vlan-104` do aktywnego trunku `IPG-VPC-SRV-LACP` NIE MODYFIKUJE istniejącego `IPG`, `AEP` ani `fvRsPathAtt` (`vlan-103`). Upewnij się jedynie, że `vlan-104` jest w `VP-PHYS-STATIC`, potwierdź `fvRsDomAtt` na nowym EPG i dodaj nowy `fvRsPathAtt` (`vlan-104`, `regular`).'
        },
        {
          term: 'Workflow #15 (Bezpieczna likwidacja połączenia)',
          detail: 'Usuwanie w kolejności odwrotnej — najpierw Tenant `fvRsPathAtt` -> potwierdzenie pustego `show endpoint` i `show vlan extended` -> usunięcie `IFS-*` -> usunięcie unikalnego `PC/vPC IPG` -> admin-shut — zapobiega osieroconym błędom `F0467` oraz starym wpisom `CAM`.'
        }
      ],
      architectureDetails: [
        {
          title: 'ACI Connection Workflow #11: Macierz Multi-VLAN (separacja iSCSI/NFS/replikacji)',
          detail: [
            '**Required objects:** `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-STG01-VPC` (lub osobne `IPG-ACC-SINGLE` dla iSCSI A/B MPIO bez LACP!), unikalne `IPG-VPC-STG01-NFS` (`lagT=node`, MTU `9000` QoS, `LACP Active`, `LLDP ON`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-STG-NFS` (`vlan-106`), `EPG-STG-REPL` (`vlan-107`).',
            '**Object dependencies:** LIF-y NAS/NFS używają LACP vPC (`IPG-VPC-STG01-NFS`), podczas gdy blokowy **iSCSI** MPIO izoluje Fabric A (`Node 111`, `IPG-ACC-SINGLE`) i Fabric B (`Node 112`, `IPG-ACC-SINGLE`) w osobnych sieciach VLAN (`108`, `109`) BEZ LACP.',
            '**Planning inputs:** Specyfikacja teamingu kontrolera (NFS LACP vs iSCSI MPIO), jumbo MTU (`9000` na NIC + `9216` fabryka), osobne `BD`/`VRF`, VLAN `106..109` w `VP-PHYS-STATIC`.',
            '**Config/verification:** Sprawdź `show interface eth1/14 counters` (`MTU 9216`, zero `giant`/`drop`), `ping -M do -s 8972` między ESXi/DB a macierzą oraz `show vlan extended`.',
            '**Expected endpoint learning:** MAC/IP kontrolerów (`10.106.1.10` NFS, `10.108.1.10` iSCSI-A, `10.109.1.10` iSCSI-B) uczą się deterministycznie w swoich BD bez przełączania między leafami.',
            '**Failure points:** Wkładanie iSCSI MPIO do jednego LACP vPC wbrew HCL, brak jumbo MTU na jednym z odcinków albo `BPDU Guard` przy wewnętrznym mostkowaniu obudowy macierzy.',
            '**Troubleshooting:** Przetestuj `ping` z `DF=1` (`1472B` vs `8972B`); sprawdź `show queuing interface eth1/14` oraz `show policy-map interface`.',
            '**Operational risk:** Edycja QoS/MTU na żywym współdzielonym IPG przerywa ścieżki pamięci masowej i wywołuje VMware APD (`All Paths Down`).',
            '**Rollback:** Wycofaj nowo dodane `fvRsPathAtt` macierzy lub wróć do `MTU 1500` / poprzedniego selektora przed usunięciem `IFS-STG01-VPC`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #12: Wiele VLAN na hoście Bare-Metal (mieszane Native + tagowane podinterfejsy)',
          detail: [
            '**Required objects:** `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-10`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-WEB` (`vlan-101`, `mode="native"`), `EPG-APP` (`vlan-102`, `mode="regular"`), `EPG-DB` (`vlan-103`, `mode="regular"`).',
            '**Object dependencies:** Wszystkie 3 EPG wymagają `fvRsDomAtt` -> `PHYS-DOM-PROD` i `fvRsPathAtt` -> `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`; WYŁĄCZNIE `EPG-WEB` używa `mode="native"`, a `EPG-APP` i `EPG-DB` `mode="regular"`.',
            '**Planning inputs:** Nietagowany `bond0` (`10.101.1.40/24`), `bond0.102` (`10.102.1.40/24`), `bond0.103` (`10.103.1.40/24`), potwierdzenie jedynego `native` VLAN na `IPG-VPC-SRV-LACP`.',
            '**Config/verification:** Sprawdź `show vlan extended` (`vlan-101` native, `102,103` tagowane na `Po1`) oraz `ip -d link show` w Linux.',
            '**Expected endpoint learning:** Ten sam MAC wiązki (`aa:bb:cc:dd:ee:10`) uczy się czysto w `BD-WEB-101`, `BD-APP-102` i `BD-DB-103` na `Po1`, ponieważ ACI rozgranicza tablice MAC według BD/VLAN.',
            '**Failure points:** Podpięcie drugiego `native`/`untagged` EPG (`F0467`), tagowanie `bond0.101` w OS przy `mode="native"` w ACI albo brak kontraktu między `EPG-APP` i `EPG-DB`.',
            '**Troubleshooting:** Uruchom `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'` dla audytu `mode` oraz `tcpdump -i bond0 -e` w Linux.',
            '**Operational risk:** Zmiana `native` EPG podczas rozruchu PXE lub zarządzania bez tagu natychmiast odcina konsolę zarządzania.',
            '**Rollback:** Usuń dodane `regular` `fvRsPathAtt` (`vlan-102`/`103`) lub cofnij `EPG-WEB` do `mode="untagged"`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #13: Migracja serwera między Leafami (Node 113 do Node 111/112 vPC)',
          detail: [
            '**Required objects:** Źródło `SWP-LEAF-113` / `IFP-LEAF-113` (`Eth1/5`) / `fvRsPathAtt(paths-113/pathep-[eth1/5])`; Cel `SWP-LEAF-111-112` / `IFP-LEAF-111-112` / `IFS-SRV-VPC-10` / `IPG-VPC-SRV-LACP` / `fvRsPathAtt(protpaths-111-112/pathep-[IPG-VPC-SRV-LACP])`.',
            '**Object dependencies:** Obie ścieżki muszą wskazywać `PHYS-DOM-PROD` (`VP-PHYS-STATIC`) i `EPG-DB` (`vlan-103`) **jednocześnie** podczas przygotowania okna migracji (`instrImedcy="immediate"`).',
            '**Planning inputs:** Okno serwisowe, porty docelowe (`Node 111/112 Eth1/10`), plan zmiany teamingu NIC (`802.3ad`), bazowy zrzut `show endpoint`.',
            '**Config/verification:** (1) Wstępnie wdróż docelowe `IFS-SRV-VPC-10` + `IPG-VPC-SRV-LACP` + `fvRsPathAtt` (`immediate`); (2) sprawdź `show vlan extended` na `Node 111/112` PRZED odpięciem `113`; (3) przepnij kable i wyślij GARP; (4) sprawdź przejście `show endpoint` na `Node 111/112 Po1`; (5) usuń stare `Node 113` `fvRsPathAtt`.',
            '**Expected endpoint learning:** Po GARP na `Node 111/112` COOP aktualizuje rejestr do `Node 111/112` `VPC-VIP`, a `Node 113` wygasza stary wpis `Local`.',
            '**Failure points:** Usunięcie dowiązania `Node 113` przed weryfikacją celu, niezgodność `mode` albo milczący IP na `Node 113`, gdy port `113` pozostaje `UP`.',
            '**Troubleshooting:** Sprawdź `show endpoint ip 10.103.1.40` na `Node 113`, `Node 111` i `ALPHA-SPINE-101` (`show coop internal info repo ep`); wymuś `arping -U`.',
            '**Operational risk:** Odpięcie `Node 113` przed zatwierdzeniem `IPG-VPC-SRV-LACP` i `fvRsPathAtt` na `Node 111/112` zamienia 5-sekundowe przełączenie w dłuższą przerwę.',
            '**Rollback:** Ponieważ `Node 113` `fvRsPathAtt` pozostaje aktywne aż do odbioru końcowego, błyskawiczny powrót polega na wpięciu kabla z powrotem do `Node 113 Eth1/5`.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #14: Dodanie nowego VLAN bez przerywania ruchu produkcyjnego',
          detail: [
            '**Required objects:** `VP-PHYS-STATIC` (`fvnsVlanInstP` — wyłącznie addytywny nowy `fvnsEncapBlk`, jeśli VLAN jest poza `101-120`), `EPG-ERP-MFG` (`fvAEPg` + `BD-ERP-104`), `fvRsDomAtt` (`PHYS-DOM-PROD`), `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, `encap="vlan-104"`, `mode="regular"`, `immediate`).',
            '**Object dependencies:** ZERO modyfikacji w `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS` ani w istniejącym `EPG-DB` `fvRsPathAtt` (`vlan-103`).',
            '**Planning inputs:** Wolny VLAN (`104`), `BD-ERP-104` + kontrakt (`CON-*`), potwierdzenie `mode="regular"` (NIE `native`/`untagged`), gotowe `bond0.104` na hoście.',
            '**Config/verification:** Dodaj `fvRsDomAtt` + `fvRsPathAtt` (`vlan-104`, `regular`) na `EPG-ERP-MFG`; ciągły `ping` na `10.103.1.40` ma wykazać **0 utraconych pakietów**; `show vlan extended` pokazuje `103` i `104` na `Po1`.',
            '**Expected endpoint learning:** Istniejący `EPG-DB` (`10.103.1.40`) pozostaje nietknięty w CAM/EPM; `EPG-ERP-MFG` (`10.104.1.40`) uczy się niezależnie na `Po1`.',
            '**Failure points:** Przypadkowe nadpisanie/usunięcie istniejącego `fvnsEncapBlk` (`101-120`) zamiast dodania nowego bloku, drugi `native` VLAN (`F0467`) albo edycja `IPG-VPC-SRV-LACP`.',
            '**Troubleshooting:** Sprawdź `moquery -c faultInst -f \'fault.Inst.dn*"EPG-ERP-MFG"\'` i `show vlan extended` na `Node 111/112`.',
            '**Operational risk:** Zmiana granic lub ponowne tworzenie istniejącego `fvnsEncapBlk` natychmiast wycofuje wszystkie aktywne VLAN-y tego bloku w całej fabryce!',
            '**Rollback:** Usuń WYŁĄCZNIE nowy `fvRsPathAtt` (`vlan-104`) pod `EPG-ERP-MFG` — ruch `vlan-103` nie odczuje żadnej przerwy.'
          ].join('\n')
        },
        {
          title: 'ACI Connection Workflow #15: Bezpieczna likwidacja połączenia (zero osieroconych wpisów CAM i dowiązań)',
          detail: [
            '**Required objects:** Wszystkie `fvRsPathAtt` na wycofanym porcie/vPC, `IFS-*` (`infraHPortS`), unikalne `IPG-VPC-*` (jeśli PC/vPC), stan administracyjny portu (`OutOfService` / admin-down).',
            '**Object dependencies:** Ściśle **z góry na dół Tenant -> Access -> Physical**: (1) potwierdź wyłączenie hosta i brak ruchu; (2) usuń WSZYSTKIE `fvRsPathAtt`; (3) potwierdź pusty `show vlan extended` na porcie; (4) przestaw port w `OutOfService`/admin-down; (5) usuń `IFS-*` i unikalne `IPG-VPC-*` (NIGDY nie usuwaj współdzielonego `IPG-ACC-SINGLE` ani `AEP-PROD-SERVERS`!).',
            '**Planning inputs:** Zatwierdzone zgłoszenie likwidacji, lista wszystkich `fvRsPathAtt` (`moquery -c fvRsPathAtt`), potwierdzenie czy IPG jest współdzielone czy dedykowane.',
            '**Config/verification:** `moquery -c fvRsPathAtt` zwraca 0 wyników dla starej ścieżki; `show endpoint` i `show vlan extended` na `Eth1/10` są puste; `faultInst` ma zero osieroconych `F0467`.',
            '**Expected endpoint learning:** MAC/IP (`10.103.1.40`) zostają usunięte z `Node 111/112` EPM i spine COOP bez przestarzałych wpisów bounce.',
            '**Failure points:** Usunięcie `IPG-VPC-SRV-OLD` lub `IFS-SRV-VPC-OLD` PRZED usunięciem `fvRsPathAtt` (powoduje stałe błędy `F0467`!) albo usunięcie współdzielonego `IPG-ACC-SINGLE` (odcina sąsiednie serwery!).',
            '**Troubleshooting:** Jeśli pojawi się `F0467`, odszukaj pozostałości przez `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"OLD_NAME"\'` i je usuń.',
            '**Operational risk:** Podłączenie nowego serwera do portu, na którym zostały stare `fvRsPathAtt`, wystawia mu cudze EPG dzierżawców.',
            '**Rollback:** Odtwórz z przedlikwidacyjnego `configSnapshot` i przywróć port do `InService` w przypadku anulowania wycofania sprzętu.'
          ].join('\n')
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: pilnuj addytywności zmian pul VLAN (`Workflow #14`), przygotuj docelowe dowiązania przed przepięciem kabli (`Workflow #13`) i przejrzyj wszystkie `fvRsPathAtt` przed usunięciem IPG (`Workflow #15`). Ryzyko operacyjne: usunięcie vPC IPG przed usunięciem `fvRsPathAtt` pozostawia trwałe błędy `F0467`, a modyfikacja granic aktywnego `fvnsEncapBlk` zrzuca produkcyjne VLAN-y.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `moquery -c fvRsPathAtt` + APIC `configSnapshot` przed zmianami Day-2. W `Workflow #13` utrzymuj `Node 113` aktywny do potwierdzenia `show endpoint` na `Node 111/112`; w `Workflow #14` usuń tylko nowy `fvRsPathAtt`; w `Workflow #15` odtwórz z migawki lub wyeksportowanego JSON.'
        }
      ],
      cliTitles: [
        'Audyt przed migracją/likwidacją i weryfikacja bez osieroconych wpisów w Workflow #13/#14/#15 (Simulated evidence)',
        'Weryfikacja bezprzerwowego dodania VLAN (Workflow #14) i przeniesienia endpointa (Workflow #13) na Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): macierz (`Workflow #11`) i mieszany bare-metal (`Workflow #12`) działają na podinterfejsach multi-VLAN, `Workflow #13` przygotowuje `Node 111/112` do płynnego przełączenia, `Workflow #14` dodaje `vlan-104` z zerową stratą na `vlan-103`, a `Workflow #15` czyści `fvRsPathAtt` -> `IFS` -> `IPG` bez błędów `F0467`.',
      comparisonTable: {
        title: 'Podsumowanie operacyjne ACI Connection Workflows #11–#15',
        headers: ['Scenariusz', 'Główny cel', 'Krytyczna zasada kolejności', 'Unikany błąd'],
        rows: [
          ['`ACI Connection Workflow #11`', 'Multi-VLAN Storage (`NFS`/`iSCSI`)', 'Rozdzielone LACP NAS i non-LACP iSCSI + MTU `9000`', 'Wkładanie MPIO iSCSI do wspólnego LACP lub ucinanie jumbo'],
          ['`ACI Connection Workflow #12`', 'Bare-metal `native` + `regular`', 'Maks. 1 `native` EPG + N `regular` na `IPG-VPC-SRV-LACP`', 'Dwa `native`/`untagged` EPG na jednej wiązce (`F0467`)'],
          ['`ACI Connection Workflow #13`', 'Migracja serwera (`Node 113` -> `111/112`)', 'Pre-stage docelowego `fvRsPathAtt` PRZED odpięciem `113`', 'Usunięcie starej ścieżki przed weryfikacją nowego okablowania'],
          ['`ACI Connection Workflow #14`', 'Dodanie VLAN na żywo (`vlan-104`)', 'Dodać tylko `fvRsPathAtt` (addytywny `fvnsEncapBlk` w razie potrzeby)', 'Edycja żywego IPG lub zawężanie istniejącej puli'],
          ['`ACI Connection Workflow #15`', 'Bezpieczna likwidacja połączenia', 'Usunąć `fvRsPathAtt` NAJPIERW -> `IFS-*` -> unikalne `IPG`', 'Osierocone `F0467` lub usunięcie współdzielonego `IPG-ACC-SINGLE`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po likwidacji wycofanego serwera vPC na EPG-DB pojawia się trwały krytyczny błąd F0467 (invalid-path)',
          causes: [
            'Inżynier usunął `IPG-VPC-SRV-OLD` oraz `IFS-SRV-VPC-OLD` przed usunięciem `fvRsPathAtt` pod `EPG-DB` i `EPG-ERP-MFG`.'
          ],
          resolution: [
            'Uruchom `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-OLD"\'`, odszukaj pozostałe dowiązania EPG i usuń te obiekty `fvRsPathAtt`.'
          ]
        },
        {
          symptom: 'Po migracji hosta bare-metal z Node 113 na Node 111/112 (Workflow #13) odpowiedzi nadal trafiają na Node 113 przez ponad 60 sekund',
          causes: [
            'Host milczał po przepięciu kabla albo na `Node 113 Eth1/5` pozostał aktywny link optyczny opóźniający natychmiastowe czyszczenie.'
          ],
          resolution: [
            'Wyślij `arping -U -I bond0.103 10.103.1.40` ze zmigrowanego hosta i od razu przełącz `Node 113 Eth1/5` w admin-down.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja dodania VLAN na żywo (#14) i bezpiecznej likwidacji (#15) bez błędów',
        objectives: [
          'Dodać `vlan-104` (`EPG-ERP-MFG`) do `IPG-VPC-SRV-LACP` z zerową utratą pakietów na `vlan-103` (`EPG-DB`).',
          'Zlikwidować testowy serwer vPC w kolejności odwrotnej (`fvRsPathAtt` -> `IFS` -> unikalne `IPG`) z `0` błędów `F0467`.'
        ],
        steps: [
          'Sprawdź `moquery -c fvRsPathAtt` przed i po dodaniu `EPG-ERP-MFG` (`vlan-104`) do `IPG-VPC-SRV-LACP`.',
          'Wykonaj 5-krokową sekwencję Workflow #15 na porcie testowym i potwierdź czyste `faultInst`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego w Workflow #14 dodanie nowego VLAN do działającego serwera vPC jest bezprzerwowe w ACI i jaki nieostrożny ruch zamieni je w awarię?',
          a: 'B1-B2: Dodanie nowego `fvRsPathAtt` (`vlan-104`) programuje wyłącznie nowy VLAN, nie dotykając fizycznego IPG ani `vlan-103` — chyba że ktoś edytuje IPG albo istniejący blok puli VLAN. Szczegóły Senior: `IPG-VPC-SRV-LACP` pozostaje nietknięte. Awarie zdarzają się, gdy (1) modyfikuje się lub usuwa/tworzy ponownie istniejący `fvnsEncapBlk` (`101-120`) zamiast dodania nowego bloku, (2) zmienia się parametry `LACP`/`Link-Level` w `IPG-VPC-SRV-LACP`, lub (3) ustawia się `mode="native"` obok już istniejącego `native`. Dopytanie: Co sprawdzić w `VP-PHYS-STATIC` w pierwszej kolejności? Czy `vlan-104` mieści się już w `101-120`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest obowiązkowa kolejność usuwania obiektów w Workflow #15 przy wycofywaniu serwera vPC i co stanie się po jej odwróceniu?',
          a: 'B1-B2: Zawsze najpierw usuń Tenant `fvRsPathAtt`, potem Interface Selector (`IFS-*`), a na końcu unikalne vPC IPG — odwrócenie kolejności pozostawia osierocone błędy `F0467` albo odcina inne serwery, gdy IPG było współdzielone. Szczegóły Senior: Usunięcie `IPG-VPC-OLD` przy aktywnych `fvRsPathAtt` natychmiast podnosi krytyczne błędy `F0467` (`invalid-path`) w EPG. Natomiast usunięcie współdzielonego `IPG-ACC-SINGLE` niszczy konfigurację wszystkich pozostałych pojedynczych serwerów. Dopytanie: Jak sprawdzić wszystkich konsumentów przed usunięciem IPG? Odpytać `fvRsPathAtt` po nazwie IPG oraz `infraRsAccBaseGrp` dla wszystkich `infraHPortS`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Zaplanuj Workflow #13 dla migracji pojedynczego serwera z Node 113 Eth1/5 (EPG-DB vlan-103) na Node 111/112 Eth1/10 (vPC) z subsekundową przerwą.',
          a: 'B1-B2: Wstępnie wdróż docelowy selektor na `Node 111/112`, IPG oraz `fvRsPathAtt` (`immediate`) przed przepięciem kabla, potwierdź `show vlan extended` na obu leafach docelowych, przepnij hosta, wyślij GARP i dopiero wtedy usuń dowiązania `Node 113`. Szczegóły Senior: Równoczesna obecność `fvRsPathAtt` na `Node 113` i `Node 111/112` gwarantuje, że `vlan-103` jest już w ASIC `111/112` przed przepięciem. Po GARP COOP błyskawicznie przenosi ruch na `VPC-VIP`, a pozostawienie `Node 113` do końca daje natychmiastowy powrót. Dopytanie: A jeśli host ma dwa NIC w `active-backup`? Przepnij najpierw zapasowy NIC na `Node 111`, przełącz na niego, potem przepnij drugi.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w Workflow #11 inżynier pamięci masowych nalega na dwa non-LACP Access Port IPG na Node 111 i Node 112 dla blokowego iSCSI zamiast jednego LACP vPC?',
          a: 'B1-B2: Macierze z iSCSI MPIO wymagają dwóch odizolowanych, niezależnych ścieżek L2 (`Fabric A` i `Fabric B`), aby każda sesja inicjatora deterministycznie biegła jednym NIC i leafem bez haszowania LACP ani sprzężenia vPC. Szczegóły Senior: Przy MPIO przez `EPG-STG-ISCSI-A` (`vlan-108` na `Node 111`) i `EPG-STG-ISCSI-B` (`vlan-109` na `Node 112`, oba `IPG-ACC-SINGLE`) inicjatory utrzymują równoległe sesje TCP w całkowicie rozdzielonych domenach L2. Natomiast LIF-y NAS/NFS często korzystają z `IPG-VPC-STG01-NFS` (`LACP Active` vPC) dla agregacji pasma. MTU `9000` (przy `9216` w fabryce) zapobiega APD. Dopytanie: Czy iSCSI A i B mogą dzielić jeden VLAN na vPC? Technicznie tak, ale rozłączne sieci VLAN na osobnych portach zapewniają najczystszą izolację.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 9. aci5d3-acc-lacp-vpc-domain-protection
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-lacp-vpc-domain-protection',
    {
      title: 'LACP Active/Passive/MAC-Pinning, групи захисту vPC (fabricProtPol) та асиметрична поведінка при падінні лінку',
      designBrief:
        'Опануйте захист peer-link-less домену vPC в ACI (fabricExplicitGEp), режими LACP (active, passive, off, mac-pin), швидкі й нормальні таймери та асиметричний bounce-форвардинг через spine VXLAN overlay.',
      overview:
        'На відміну від автономного NX-OS, який потребує фізичного **vPC Peer-Link** і **Peer-Keepalive** між двома комутаторами, Cisco ACI будує **peer-link-less vPC** поверх самої IP-фабрики spine-leaf VXLAN. Два leaf-комутатори (`Node 111` + `Node 112`) обʼєднуються через **Explicit vPC Protection Group (`fabricExplicitGEp` під `fabricProtPol`)**, що призначає спільний Anycast **vPC Virtual IP (`VPC-VIP`)** із пулу TEP `10.0.0.0/16` і синхронізує стан через ZMQ/CFS крізь spine.',
      keyConcepts: [
        {
          term: 'Explicit vPC Protection Group (fabricExplicitGEp)',
          detail: 'У `Fabric > Access Policies > Policies > Switch > Virtual Port Channel default` обʼєкт `fabricExplicitGEp` спаровує два leaf (`Node 111` + `Node 112`, Logical Pair ID `111`) за допомогою **vPC Domain Policy** (`peerDeadIntvl` `200s` типово) і виділяє спільний `VPC-VIP` TEP. Обидва вузли МАЮТЬ бути в одному Pod (`Pod 1`).'
        },
        {
          term: 'Режими LACP у lacpLagPol (active, passive, off, mac-pin, mac-pin-nicload)',
          detail: '**`active`**: ініціює LACP PDU (стандарт EuroForge для Linux `802.3ad` і фаєрволів). **`passive`**: лише відповідає сусіду. **`off`**: статичний mode-on (ризик тихого переплутання кабелів). **`mac-pin` / `mac-pin-nicload`**: вимикає LACP і закріплює кожен MAC за одним лінком (для ESXi `Originating Virtual Port` без DVS LACP).'
        },
        {
          term: 'Прапори керування та таймери LACP (suspend-individual, fast vs normal)',
          detail: 'Типова `lacpLagPol` тримає `susp-individual` увімкненим, щоб порт без LACP-узгодження блокувався замість утворення петель — вимикайте його (LACP Fallback) ЛИШЕ для тимчасового PXE! Таймер `fast` (`1s`/`3s`) проти `normal` (`30s`/`90s`) має збігатися з хостом.'
        },
        {
          term: 'Асиметричне падіння лінку та bounce-форвардинг (Peer-Link-Less vPC)',
          detail: 'Якщо `Node 111 Eth1/10` падає, тоді як `Node 112 Eth1/10` лишається активним, `Node 111` не має прямого peer-link до `Node 112`. Натомість `Node 111` пересилає кадри через VXLAN spine overlay безпосередньо на індивідуальний PTEP `Node 112`, уникаючи втрати трафіку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура Peer-Link-Less vPC в ACI та шлях при асиметричному падінні лінку',
          detail:
            'Overlay vPC EuroForge `Node 111 / Node 112` (`VPC-VIP` у `10.0.0.0/16`):\n```\n               [ALPHA-SPINE-101 / 102]  (VXLAN Underlay + COOP)\n                /                   \\\n   (PTEP 10.0.0.111)             (PTEP 10.0.0.112)\n  [ALPHA-LEAF-101: 111] <--ZMQ--> [ALPHA-LEAF-102: 112]\n         |  (Спільний Anycast VPC-VIP: 10.0.0.211) |\n     Eth1/10 [DOWN!]                           Eth1/10 [UP]\n         \\                                        /\n          +=====[Linux Server: IPG-VPC-SRV-LACP]===+\n  *Трафік на Node 111 перенаправляється через Spine VXLAN на PTEP Node 112.*\n```'
        },
        {
          title: 'Чому ACI vPC не потребує Peer-Link і що стається при втраті піра',
          detail:
            'Оскільки spine зʼєднують кожен leaf на швидкостях 40G/100G, ACI використовує рівень spine як розподілений backplane. Кожен leaf має **Physical TEP (`PTEP`)** і спільний **vPC Virtual TEP (`VPC-VIP`)**. Якщо `Node 111` втрачає `Eth1/10`, він реінкапсулює трафік на `PTEP Node 112`; якщо ж сам `Node 111` перезавантажується, spine виключає `Node 111` із ECMP `VPC-VIP` через IS-IS.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: переконайтеся, що `Node 111` і `Node 112` перебувають в одному Pod (`Pod 1`), мають узгоджені версії NX-OS та налаштований `fabricExplicitGEp` до привʼязки `lagT=node` IPG. Операційний ризик: глобальне вимкнення `susp-individual` у `POL-LACP-ACTIVE` дозволяє неагрегованим портам (напр., переплутаним між різними серверами) пропускати трафік і створювати флуктуації MAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: ніколи не видаляйте живий `fabricExplicitGEp` (`111-112`) під час роботи — це покладе всі vPC цієї пари! Якщо зміна `lacpLagPol` дестабілізує хост, створіть клоновану політику `POL-LACP-*` і переведіть лише IPG цього хоста назад на стабільну політику.'
        }
      ],
      cliTitles: [
        'Налаштування vPC Explicit Protection Group та політик LACP через REST JSON (Simulated evidence)',
        'Перевірка vPC VIP, peer-синхронізації та стану при асиметричному падінні лінку на Node 111/112 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `fabricExplicitGEp` `VPC-PAIR-111-112` (`id=111`) виділяє спільний `VPC-VIP` для `Node 111` і `Node 112`; `show vpc extended` показує `Peer status: peer adjacency formed ok` через ZMQ/IS-IS, а вимкнення `Node 111 Eth1/10` прозоро перенаправляє потоки через PTEP `Node 112`.',
      comparisonTable: {
        title: 'Порівняння режимів ACI `lacpLagPol`',
        headers: ['Режим', 'Чи шле LACP PDU?', 'Безпека перемикання / петель', 'Цільове навантаження EuroForge'],
        rows: [
          ['`active` (LACP Active)', 'Так (ініціює узгодження)', 'Висока: виявляє помилки каблювання через `susp-individual`', 'Linux `802.3ad`, HA-фаєрволи, зовнішні комутатори'],
          ['`passive` (LACP Passive)', 'Відповідає лише на запит сусіда', 'Взаємне зависання, якщо сусід теж passive', 'Рідко; лише якщо сусід вимагає active-only'],
          ['`off` (Static PC / On)', 'Ні (примусова збірка)', 'Низька: тихі дропи при переплутуванні кабелів', 'Застарілі статичні LAG без підтримки LACP'],
          ['`mac-pin` / `mac-pin-nicload`', 'Ні (LACP вимкнено)', 'MAC закріплюється за аплінком; vPC блокує петлі', 'VMware ESXi DVS без LACP (`Orig. Virtual Port`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Збірки vPC на Node 111 і Node 112 не піднімаються (show vpc brief показує Domain not configured або Peer down)',
          causes: [
            'У `fabricExplicitGEp` відсутній `Node 111` або `Node 112`, вузли знаходяться в різних Pod або порушена IS-IS звʼязність до `VPC-VIP`.'
          ],
          resolution: [
            'Перевірте через `moquery -c fabricExplicitGEp` наявність `111` і `112` в одному Pod; перевірте `show isis adjacency vrf overlay-1` на обох leaf.'
          ]
        },
        {
          symptom: 'Сервер при PXE-завантаженні на IPG-VPC-SRV-LACP не отримує DHCP, бо Eth1/10 лишається suspended до запуску Linux 802.3ad',
          causes: [
            '`POL-LACP-ACTIVE` має `susp-individual`, тому `Node 111/112` блокують `Eth1/10`, поки BIOS/PXE не говорить LACP.'
          ],
          resolution: [
            'Використовуйте окремий порт провіжингу (`Workflow #01`) або тимчасово виділену політику `POL-LACP-FALLBACK` без `susp-individual` під час PXE.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація vPC Explicit Protection Group та bounce-перенаправлення при падінні лінку',
        objectives: [
          'Перевірити `fabricExplicitGEp` `VPC-PAIR-111-112` і виділення `VPC-VIP` у `show vpc extended`.',
          'Зімітувати вимкнення `Node 111 Eth1/10` (`Workflow #05`) без втрати на `Node 112 Eth1/10`.'
        ],
        steps: [
          'Виконайте `show vpc extended` і `show lacp internal` на `Node 111` та `Node 112`, зафіксувавши `VPC-VIP` і System MAC.',
          'Переведіть `Node 111 Eth1/10` в admin-down і перевірте пересилання пакетів на PTEP `Node 112` при активному `Po1` на `Node 112`.'
        ]
      },
      interviewQA: [
        {
          q: 'Як Cisco ACI реалізує vPC без виділеного фізичного Peer-Link між Node 111 та Node 112?',
          a: 'B1-B2: ACI використовує IP-фабрику spine-leaf VXLAN і ZMQ/CFS крізь spine замість кабелю peer-link, спаровуючи два leaf через Explicit vPC Protection Group. Деталі Senior: `fabricExplicitGEp` виділяє спільний Anycast **vPC Virtual IP (`VPC-VIP`)**, який обидва leaf анонсують в IS-IS `overlay-1`. Контрольний стан синхронізується через ZMQ/CFS крізь spine; при падінні локального порту на `Node 111` трафік перенаправляється по VXLAN на `PTEP` `Node 112`. Уточнення: Чи може vPC обʼєднувати Pod 1 і Pod 2? Ні — обидва leaf мають бути в одному Pod.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яку роль виконує прапор LACP suspend-individual і коли його доречно вимикати?',
          a: 'B1-B2: `suspend-individual` переводить порт port-channel у стан suspended при збої LACP для захисту від петель; його вимикають (LACP Fallback) лише тимчасово для PXE/авто-установки серверів без LACP при старті. Деталі Senior: Активний `susp-individual` у `POL-LACP-ACTIVE` гарантує, що помилково підключений порт не пропускатиме петлі або неагрегований трафік. Вимкнення дає змогу одному порту працювати до завантаження ОС, що підходить виключно для ізольованого провіжингу (`POL-LACP-FALLBACK`). Уточнення: Який ризик вимкнення `susp-individual` на сервері, підключеному до двох різних хостів? Обидва порти почнуть форвардинг без LACP-узгодження.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть, що відбувається з трафіком, який приходить на Node 111 для vPC-сервера, коли Node 111 Eth1/10 падає, а Node 112 Eth1/10 лишається UP.',
          a: 'B1-B2: `Node 111` перенаправляє кадри через spine VXLAN overlay на `Node 112` (`PTEP`), тож пакети доходять до сервера без чорної діри. Деталі Senior: Віддалені leaf балансують потоки до `VPC-VIP` через `ALPHA-SPINE-101/102`, тому частина потоків далі приходить на `Node 111`. Знаючи через ZMQ, що `Node 112` тримає `Po1` у стані `UP`, `Node 111` реінкапсулює ці кадри на індивідуальний `PTEP` `Node 112` (bounce-форвардинг). Уточнення: Що станеться, якщо впаде `Eth1/10` на ОБОХ leaf? Обидва видалять локальний endpoint і сповістять COOP.',
          difficulty: 'Senior'
        },
        {
          q: 'Колега пропонує глобально переключити таймери в POL-LACP-ACTIVE з normal (30s) на fast (1s) для всіх серверів і фаєрволів EuroForge. Які ризики слід озвучити?',
          a: 'B1-B2: Переключення спільної політики LACP у `fast` перезапустить усі активні збірки, якщо сусіди не підтримують 1s таймери, а `3s` таймаут ризикує хибними падіннями під CPU-навантаженням гіпервізорів чи фаєрволів. Деталі Senior: По-перше, зміна `POL-LACP-ACTIVE` наживо переузгоджує кожен привʼязаний vPC одночасно. По-друге, під час інтенсивного трафіку або ISSU пропуск трьох 1-секундних LACP PDU розриває справний лінк, тоді як `normal` (`90s`) переживає паузи CPU, а фізичний обрив оптики все одно спрацьовує миттєво. Уточнення: Який механізм забезпечує субсекундне перемикання навіть із `normal` LACP? Апаратна втрата несучої L1 (`carrier-delay`).',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'LACP Active/Passive/MAC-Pinning, grupy ochrony vPC (fabricProtPol) oraz asymetryczne zachowanie przy awarii łącza',
      designBrief:
        'Opanuj bez-peer-linkową ochronę domeny vPC w ACI (fabricExplicitGEp), tryby LACP (active, passive, off, mac-pin), szybkie i normalne timery oraz asymetryczne przekierowanie bounce przez nakładkę VXLAN na spine.',
      overview:
        'W przeciwieństwie do klasycznego NX-OS — wymagającego dedykowanego fizycznego **vPC Peer-Link** i **Peer-Keepalive** między dwoma przełącznikami — Cisco ACI buduje **peer-link-less vPC** w oparciu o samą sieć szkieletową IP spine-leaf VXLAN. Dwa przełączniki leaf (`Node 111` + `Node 112`) są parowane przez **Explicit vPC Protection Group (`fabricExplicitGEp` pod `fabricProtPol`)**, przydzielającą wspólny adres Anycast **vPC Virtual IP (`VPC-VIP`)** z puli TEP `10.0.0.0/16` oraz synchronizującą stan przez ZMQ/CFS ponad spine.',
      keyConcepts: [
        {
          term: 'Explicit vPC Protection Group (fabricExplicitGEp)',
          detail: 'W `Fabric > Access Policies > Policies > Switch > Virtual Port Channel default` obiekt `fabricExplicitGEp` paruje dwa leafy (`Node 111` + `Node 112`, Logical Pair ID `111`) z użyciem **vPC Domain Policy** (`peerDeadIntvl` domyślnie `200s`) i alokuje wspólny `VPC-VIP` TEP. Oba węzły MUSZĄ być w tym samym Pod (`Pod 1`).'
        },
        {
          term: 'Tryby LACP w lacpLagPol (active, passive, off, mac-pin, mac-pin-nicload)',
          detail: '**`active`**: wysyła LACP PDU (standard EuroForge dla Linux `802.3ad` i firewalli). **`passive`**: odpowiada tylko sąsiadowi. **`off`**: statyczny mode-on (ryzyko cichych pomyłek okablowania). **`mac-pin` / `mac-pin-nicload`**: wyłącza LACP i przypina każdy MAC do pojedynczego łącza (dla ESXi `Originating Virtual Port` bez DVS LACP).'
        },
        {
          term: 'Flagi sterujące i timery LACP (suspend-individual, fast vs normal)',
          detail: 'Domyślna `lacpLagPol` włącza `susp-individual`, aby port bez negocjacji LACP był zawieszany zamiast tworzyć pętle — wyłącz ją (LACP Fallback) WYŁĄCZNIE tymczasowo dla serwerów PXE! Timer `fast` (`1s`/`3s`) vs `normal` (`30s`/`90s`) musi odpowiadać hostowi.'
        },
        {
          term: 'Asymetryczny zanik łącza i przekierowanie bounce (Peer-Link-Less vPC)',
          detail: 'Gdy `Node 111 Eth1/10` pada, a `Node 112 Eth1/10` działa dalej, `Node 111` nie ma bezpośredniego peer-linka do `Node 112`. Zamiast tego `Node 111` kieruje ramki przez nakładkę VXLAN na spine bezpośrednio na indywidualny PTEP `Node 112`, unikając czarnej dziury dla ruchu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura Peer-Link-Less vPC w ACI i ścieżka przy asymetrycznym zaniku łącza',
          detail:
            'Nakładka vPC EuroForge `Node 111 / Node 112` (`VPC-VIP` w `10.0.0.0/16`):\n```\n               [ALPHA-SPINE-101 / 102]  (VXLAN Underlay + COOP)\n                /                   \\\n   (PTEP 10.0.0.111)             (PTEP 10.0.0.112)\n  [ALPHA-LEAF-101: 111] <--ZMQ--> [ALPHA-LEAF-102: 112]\n         |  (Wspólny Anycast VPC-VIP: 10.0.0.211) |\n     Eth1/10 [DOWN!]                           Eth1/10 [UP]\n         \\                                        /\n          +=====[Linux Server: IPG-VPC-SRV-LACP]===+\n  *Ruch trafiający do Node 111 wraca przez Spine VXLAN na PTEP Node 112.*\n```'
        },
        {
          title: 'Dlaczego ACI vPC nie wymaga Peer-Link i co dzieje się przy awarii partnera',
          detail:
            'Ponieważ spine łączy każdy leaf z przepustowością 40G/100G, ACI traktuje warstwę spine jako rozproszoną magistralę backplane. Każdy leaf ma **Physical TEP (`PTEP`)** oraz wspólny **vPC Virtual TEP (`VPC-VIP`)**. Gdy `Node 111` traci `Eth1/10`, przekierowuje ruch na `PTEP Node 112`; gdy cały `Node 111` się restartuje, spine wycofuje `Node 111` z ECMP `VPC-VIP` przez IS-IS.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: potwierdź, że `Node 111` i `Node 112` są w tym samym Pod (`Pod 1`), pracują na spójnych wersjach NX-OS oraz mają skonfigurowany `fabricExplicitGEp` przed podpięciem `lagT=node` IPG. Ryzyko operacyjne: globalne wyłączenie `susp-individual` w `POL-LACP-ACTIVE` pozwala nieskonfigurowanym portom (np. wpiętym do dwóch różnych serwerów) przesyłać ruch bez LACP i wywoływać niestabilność MAC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: nigdy nie usuwaj żywego `fabricExplicitGEp` (`111-112`) podczas pracy — rozłączy to jednocześnie wszystkie vPC na tej parze! Jeśli zmiana `lacpLagPol` destabilizuje hosta, utwórz sklonowaną politykę `POL-LACP-*` i przełącz tylko IPG tego hosta na poprzednią politykę.'
        }
      ],
      cliTitles: [
        'Konfiguracja vPC Explicit Protection Group i polityk LACP przez REST JSON (Simulated evidence)',
        'Inspekcja vPC VIP, synchronizacji peer oraz stanu przy asymetrycznym zaniku łącza na Node 111/112 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `fabricExplicitGEp` `VPC-PAIR-111-112` (`id=111`) przydziela wspólny `VPC-VIP` między `Node 111` i `Node 112`; `show vpc extended` wykazuje `Peer status: peer adjacency formed ok` przez ZMQ/IS-IS, a wyłączenie `Node 111 Eth1/10` płynnie przekierowuje ruch przez PTEP `Node 112`.',
      comparisonTable: {
        title: 'Porównanie trybów ACI `lacpLagPol`',
        headers: ['Tryb', 'Wysyła LACP PDU?', 'Bezpieczeństwo przełączania / pętli', 'Docelowe obciążenie EuroForge'],
        rows: [
          ['`active` (LACP Active)', 'Tak (inicjuje negocjację)', 'Wysokie: wykrywa błędy okablowania przez `susp-individual`', 'Linux `802.3ad`, firewalle HA, przełączniki zewnętrzne'],
          ['`passive` (LACP Passive)', 'Odpowiada tylko sąsiadowi', 'Zakleszczenie, jeśli sąsiad też jest passive', 'Rzadko; tylko gdy sąsiad wymaga active-only'],
          ['`off` (Static PC / On)', 'Brak (wymuszona wiązka)', 'Niskie: ciche straty przy błędnym okablowaniu', 'Starsze statyczne LAG bez obsługi LACP'],
          ['`mac-pin` / `mac-pin-nicload`', 'Brak (LACP wyłączone)', 'MAC przypięty do uplinku; vPC blokuje pętle', 'VMware ESXi DVS bez LACP (`Orig. Virtual Port`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wiązki vPC na Node 111 i Node 112 nie podnoszą się (show vpc brief pokazuje Domain not configured lub Peer down)',
          causes: [
            'W `fabricExplicitGEp` brakuje `Node 111` lub `Node 112`, przełączniki są w różnych Pod albo zerwana jest osiągalność IS-IS do `VPC-VIP`.'
          ],
          resolution: [
            'Sprawdź w `moquery -c fabricExplicitGEp` obecność `111` i `112` w tym samym Pod; sprawdź `show isis adjacency vrf overlay-1` na obu leafach.'
          ]
        },
        {
          symptom: 'Serwer przy rozruchu PXE na IPG-VPC-SRV-LACP nie dostaje DHCP, bo Eth1/10 pozostaje zawieszony przed startem Linux 802.3ad',
          causes: [
            '`POL-LACP-ACTIVE` ma włączone `susp-individual`, więc `Node 111/112` zawieszają `Eth1/10`, dopóki BIOS/PXE nie wysyła LACP.'
          ],
          resolution: [
            'Użyj dedykowanego portu provisioningu (`Workflow #01`) lub tymczasowej polityki `POL-LACP-FALLBACK` bez `susp-individual` na czas PXE.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja vPC Explicit Protection Group i zachowania bounce przy awarii łącza',
        objectives: [
          'Zweryfikować `fabricExplicitGEp` `VPC-PAIR-111-112` i alokację `VPC-VIP` w `show vpc extended`.',
          'Zasymulować wyłączenie `Node 111 Eth1/10` (`Workflow #05`) bez straty ruchu na `Node 112 Eth1/10`.'
        ],
        steps: [
          'Uruchom `show vpc extended` i `show lacp internal` na `Node 111` i `Node 112`, zapisując `VPC-VIP` i System MAC.',
          'Wyłącz administracyjnie `Node 111 Eth1/10` i potwierdź przekierowanie ruchu na PTEP `Node 112` przy podniesionym `Po1` na `Node 112`.'
        ]
      },
      interviewQA: [
        {
          q: 'W jaki sposób Cisco ACI realizuje vPC bez dedykowanego fizycznego Peer-Link między Node 111 a Node 112?',
          a: 'B1-B2: ACI wykorzystuje szkielet IP spine-leaf VXLAN oraz ZMQ/CFS przez spine zamiast kabla peer-link, parując dwa leafy w Explicit vPC Protection Group. Szczegóły Senior: `fabricExplicitGEp` przydziela wspólny Anycast **vPC Virtual IP (`VPC-VIP`)**, rozgłaszany przez oba leafy w IS-IS `overlay-1`. Stan sterowania synchronizuje się przez ZMQ/CFS ponad spine; przy awarii lokalnego portu na `Node 111` ruch przekierowywany jest przez VXLAN na `PTEP` `Node 112`. Dopytanie: Czy vPC może spinać Pod 1 i Pod 2? Nigdy — oba leafy muszą być w tym samym Pod.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaką funkcję pełni flaga LACP suspend-individual i kiedy należy ją wyłączyć?',
          a: 'B1-B2: `suspend-individual` zawiesza port w port-channelu przy błędzie negocjacji LACP, zapobiegając pętlom; wyłącza się ją (LACP Fallback) wyłącznie tymczasowo dla serwerów PXE nieobsługujących LACP przy starcie. Szczegóły Senior: Włączone `susp-individual` w `POL-LACP-ACTIVE` gwarantuje, że błędnie podpięty kabel nie zacznie przekazywać niezagregowanego ruchu ani pętli. Wyłączenie pozwala jednemu portowi działać do momentu załadowania systemu, co nadaje się tylko dla izolowanego provisioningu (`POL-LACP-FALLBACK`). Dopytanie: Jakie ryzyko niesie wyłączenie `susp-individual` na porcie wpiętym do dwóch różnych hostów? Oba porty przekażą ruch równocześnie bez uzgodnienia LACP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij, co dzieje się z ruchem trafiającym na Node 111 dla serwera vPC, gdy Node 111 Eth1/10 ulega awarii, a Node 112 Eth1/10 działa dalej.',
          a: 'B1-B2: `Node 111` przekierowuje ramki przez nakładkę VXLAN na spine do `Node 112` (`PTEP`), dzięki czemu pakiety docierają do serwera bez czarnej dziury. Szczegóły Senior: Zdalne leafy równoważą ruch do `VPC-VIP` przez `ALPHA-SPINE-101/102`, więc połowa przepływów nadal trafia na `Node 111`. Wiedząc przez ZMQ, że `Node 112` utrzymuje `Po1` w stanie `UP`, `Node 111` reenkapsuluje pakiety na indywidualny `PTEP` `Node 112` (przekierowanie bounce). Dopytanie: Co się stanie, gdy `Eth1/10` padnie na OBU leafach? Oba usuwają lokalny endpoint i zgłaszają to do COOP.',
          difficulty: 'Senior'
        },
        {
          q: 'Kolega proponuje globalną zmianę timerów w POL-LACP-ACTIVE z normal (30s) na fast (1s) dla wszystkich serwerów i firewalli EuroForge. Jakie zagrożenia operacyjne należy wskazać?',
          a: 'B1-B2: Przełączenie współdzielonej polityki LACP na `fast` zrestartuje wszystkie żywe wiązki, jeśli partnerzy nie obsługują timerów 1s, a 3-sekundowy timeout grozi fałszywymi zerwaniami pod obciążeniem CPU hypervisorów lub firewalli. Szczegóły Senior: Po pierwsze, edycja `POL-LACP-ACTIVE` na żywo wymusza renegocjację każdego vPC jednocześnie. Po drugie, podczas skoków CPU lub ISSU utrata trzech 1-sekundowych ramek LACPDU przerywa sprawne łącze, podczas gdy `normal` (`90s`) przetrwa krótkie pauzy, a fizyczne odłączenie światłowodu i tak przełącza w ułamku sekundy. Dopytanie: Który mechanizm zapewnia subsekundowy failover nawet przy `normal` LACP? Sprzętowa utrata nośnej L1 (`carrier-delay`).',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 10. aci5d3-acc-stp-mcp-storm-control
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-stp-mcp-storm-control',
    {
      title: 'Флудінг зовнішніх STP BPDU (infraStpIfPol), MisCabling Protocol (mcpIfPol) та вхідний Storm-Control',
      designBrief:
        'Захистіть порти Pod 1 від зовнішніх L2-петель і широкомовних штормів за допомогою механіки флудінгу BPDU в BD ACI, політик STP (stpIfPol), MisCabling Protocol (mcpInstPol/mcpIfPol) і вхідного Storm Control.',
      overview:
        'Cisco ACI **не** запускає Spanning Tree Protocol всередині фабрики — її топологія leaf-spine VXLAN вільна від петель завдяки IS-IS ECMP. Проте зовнішні кабелі все ще плутають, сервери випадково мостують vSwitch, а комутатори Catalyst надсилають BPDU. Розуміння того, як ACI **флудить зовнішні BPDU в межах encap VLAN у Bridge Domain**, коли вмикати **BPDU Guard (`stpIfPol`)**, як **MisCabling Protocol (`MCP`)** ловить не-STP петлі та як **Ingress Storm Control** обмежує BUM-сплески, є критичним для стійкості `DC-ALPHA`.',
      keyConcepts: [
        {
          term: 'Флудінг зовнішніх STP BPDU у Bridge Domains ACI',
          detail: 'Leaf-комутатори ACI не генерують BPDU і не блокують порти за STP. Натомість вхідний BPDU `802.1D`/`PVST+`/`MST` на `Node 113 Eth1/12` (`vlan-101`) **флудиться всередині Bridge Domain (`BD-WEB-101`) на всі порти з тим самим encap VLAN (`vlan-101`)** — дозволяючи зовнішнім комутаторам на різних leaf ACI виявити петлю самостійно.'
        },
        {
          term: 'STP Interface Policy (stpIfPol): BPDU Guard проти BPDU Filter',
          detail: '**`BPDU Guard`**: миттєво переводить порт у `err-disable`, якщо надходить будь-який BPDU — обовʼязково на серверних портах. **`BPDU Filter`**: тихо відкидає вхідні й вихідні BPDU — небезпечно без спеціальної архітектурної причини.'
        },
        {
          term: 'MisCabling Protocol (mcpInstPol + mcpIfPol)',
          detail: 'Оскільки ACI не запускає STP, петля з двох некерованих комутаторів або закорочених патч-кордів не викликала б STP! **MCP** вирішує це: глобальний `mcpInstPol` задає HMAC-ключ і режим `pdu-per-vlan`, а `mcpIfPol` надсилає L2-проби на кожен VLAN; повернення проби миттєво переводить порт у `mcp-loop-errdisable`.'
        },
        {
          term: 'Політика вхідного Storm-Control (stormctrlIfPol)',
          detail: 'Обмежує вхідну швидкість **Broadcast**, **Unknown Unicast** та **Multicast** (`5%` чи `10%` або PPS; дія `drop` проти `shutdown`). Режим `drop` захищає spine і реплікацію GIPo без повного відключення порту під час короткочасного сплеску.'
        }
      ],
      architectureDetails: [
        {
          title: 'Багаторівневий стек захисту від зовнішніх петель і штормів на межі Leaf',
          detail:
            'Захист краю Pod 1 (`Node 111..114`):\n```\n  Сторонній світч на серверному порту -> [stpIfPol: BPDU Guard] -> Миттєвий err-disable\n  Не-STP зовнішня кабельна петля      -> [mcpIfPol: MCP Probes] -> Петля -> err-disable\n  Збійна NIC / ARP-шторм              -> [stormctrlIfPol: 5%] -> Дроп зайвого BUM на вході\n  Штатний транк зовнішнього світча    -> [BPDU Guard OFF + MCP ON] -> Флуд BPDU через BD\n```'
        },
        {
          title: 'Глобальний режим MCP Per-VLAN проти застарілого режиму без Per-VLAN',
          detail:
            'У застарілому режимі MCP надсилав проби лише в native/untagged VLAN, пропускаючи петлю в тегованому `vlan-103`! EuroForge вмикає **Per-VLAN MCP** (`ctrl="pdu-per-vlan"` у `mcpInstPol`, `DOC_RELEASE_DEPENDENT` із лімітами PDU на leaf) та `mcpIfPol` на всіх L2 access/vPC IPG (`disabled` лише на L3Out).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: налаштуйте глобальний ключ `mcpInstPol` до ввімкнення `mcpIfPol` на робочих IPG і перевірте, що `BPDU Guard` вимкнено на транках зовнішніх комутаторів (`Workflow #08`). Операційний ризик: активний `BPDU Guard` на транку зовнішнього комутатора або `stormctrlIfPol` із `shutdown` при `1%` покладе живі виробничі транки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: якщо `BPDU Guard` або `MCP` перевели порт в `err-disable`, спершу усуньте фізичну петлю/сторонній світч, потім скоригуйте `stpIfPol`/`stormctrlIfPol` на IPG і відновіть порт.'
        }
      ],
      cliTitles: [
        'Налаштування Global MCP, Per-Port MCP, BPDU Guard та Storm-Control через REST JSON (Simulated evidence)',
        'Перевірка виявлення петель MCP, лічильників BPDU Guard і дропів Storm-Control на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mcp internal info global` підтверджує `Admin State: Enabled`, `PDU Per VLAN: Enabled`; `Node 111 Eth1/10` чисто проходить MCP (`Loop Detected: No`), `POL-STP-BPDU-GUARD` захищає серверні порти, а `show storm-control` тримає стелю `5%` BUM з дією `Drop`.',
      comparisonTable: {
        title: 'Порівняння механізмів захисту межі Leaf в ACI',
        headers: ['Механізм', 'Умова спрацювання', 'Типова дія', 'Де застосовується в EuroForge'],
        rows: [
          ['Флудінг BPDU в BD', 'Зовнішній STP BPDU на порту без Guard', 'Пересилається в межах BD за encap VLAN', 'Транки зовнішніх Catalyst (`Workflow #08`)'],
          ['`stpIfPol` (`BPDU Guard`)', 'Будь-який STP BPDU на серверному порту', 'Миттєвий `err-disable` (`bpduguard`)', 'Усі bare-metal та ESXi порти (`IPG-ACC-SINGLE`, `IPG-VPC-SRV-LACP`)'],
          ['`mcpIfPol` + `mcpInstPol`', 'Проба ACI MCP повернулася назад у фабрику', 'Миттєвий `err-disable` (`mcp-loop`)', 'Усі L2 access, vPC та зовнішні порти комутаторів (OFF на L3Out)'],
          ['`stormctrlIfPol`', 'Вхідний BUM перевищує `rate` (`5%`)', '`drop` зайвого BUM (або `shutdown`)', 'Усі серверні, ESXi та зовнішні IPG']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно підключений порт Eth1/12 на Node 113 за 5 секунд переходить у err-disabled (mcp-loop-errdisable)',
          causes: [
            'Два порти на некерованому комутаторі або патч-панелі закорочені в петлю на одному VLAN, повертаючи проби ACI MCP назад на `Node 113`.',
            'Або дві різні фабрики ACI зʼєднані по L2 з однаковим стандартним ключем MCP.'
          ],
          resolution: [
            'Перегляньте `show mcp internal interface eth1/12`, щоб дізнатися точний VLAN і віддалений leaf/порт у кадрі MCP, та усуньте фізичну петлю до розблокування порту.'
          ]
        },
        {
          symptom: 'Транк зовнішнього Catalyst миттєво переходить у err-disabled після підключення до Node 113 Eth1/12',
          causes: [
            'Порт Catalyst використовує `IPG-ACC-SINGLE` або IPG із ввімкненим `POL-STP-BPDU-GUARD`.'
          ],
          resolution: [
            'Призначте виділений IPG зовнішнього комутатора (`IPG-VPC-EXT-SW`) з `BPDU Guard OFF` і `MCP ON`, після чого скиньте `err-disable`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація MCP Per-VLAN, BPDU Guard та вхідного Storm Control',
        objectives: [
          'Увімкнути `mcpInstPol` (`pdu-per-vlan`) і перевірити лічильники TX/RX MCP на `Node 111 Eth1/10`.',
          'Перевірити спрацювання `POL-STP-BPDU-GUARD` на серверних портах та обмеження `POL-STORM-5PCT-DROP` без відключення порту.'
        ],
        steps: [
          'Перегляньте `moquery -c mcpInstPol` і `show mcp internal info global` на `Node 111`.',
          'Звірте привʼязки `POL-STP-BPDU-GUARD`, `POL-MCP-ON` і `POL-STORM-5PCT-DROP` на `IPG-ACC-SINGLE` проти `IPG-VPC-EXT-SW`.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо Cisco ACI потрібен MisCabling Protocol (MCP), якщо фабрика spine-leaf не запускає Spanning Tree?',
          a: 'B1-B2: Оскільки ACI не запускає STP, зовнішня не-STP петля (наприклад, два закорочені некеровані комутатори або порти сервера) не заблокувалася б STP — MCP ловить її пробними кадрами і кладе порт. Деталі Senior: Всередині фабрики петлі неможливі завдяки IS-IS і VXLAN, але зовні некерований світч може миттєво створити BUM-шторм. `mcpInstPol` (`pdu-per-vlan`) + `mcpIfPol` надсилають підписані HMAC L2-проби; їх повернення на будь-який порт ACI викликає `mcp-loop-errdisable`. Уточнення: Чи вмикати MCP на маршрутизованих L3Out портах (`IPG-L3OUT-WAN`)? Ні — L3Out термінує L3-маршрутизацію і не бере участі в L2-мостуванні.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається з STP BPDU, надісланим зовнішнім Catalyst у порт leaf ACI, на якому НЕ ввімкнено BPDU Guard або BPDU Filter?',
          a: 'B1-B2: ACI сприймає BPDU як L2 multicast-дані й флудить його через Bridge Domain на інші порти з тим самим encap VLAN. Деталі Senior: Leaf не обробляє BPDU і не обирає root bridge. Натомість флудінг зовнішніх BPDU в межах `vlan-101` (`BD-WEB-101`) дозволяє двом зовнішнім Catalyst на `Node 113` і `Node 114` бачити BPDU одне одного й коректно блокувати резервний лінк. Уточнення: Що станеться, якщо на цьому порту ввімкнути `BPDU Guard`? ACI відкине BPDU й миттєво переведе порт у `err-disable`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому режим MCP "pdu-per-vlan" критичний порівняно зі старим режимом MCP і яке обмеження масштабу варто врахувати?',
          a: 'B1-B2: Старий MCP надсилав проби лише в нетегованому/native VLAN, не бачачи петель у тегованому VLAN (`vlan-103`); `pdu-per-vlan` перевіряє кожен активний VLAN на порту. Деталі Senior: Якщо зовнішній комутатор запетлить лише `vlan-103`, старий MCP мовчатиме, поки `BD-DB-103` захлинається. `ctrl="pdu-per-vlan"` у `mcpInstPol` перевіряє кожен VLAN із частотою `txFreq`. Застереження (`DOC_RELEASE_DEPENDENT`): генерація PDU масштабується як `(порти x VLAN)`, тож слід дотримуватися лімітів PDU на leaf (`~2000` VLAN/leaf). Уточнення: Що станеться при надто малому `txFreq` (<2s) на навантаженому leaf? Стрибки CPU і хибні таймаути MCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда зберігання просить виставити stormctrlIfPol у режим "shutdown" при 1% на IPG-VPC-STG01-NFS, щоб «швидше зупиняти збійні хости». Захистіть, чому 5% і "drop" безпечніші в продакшені.',
          a: 'B1-B2: `shutdown` на 1% ризикує покласти весь спільний vPC сховища через звичайні сплески ARP/multicast, тоді як `5%` із `drop` обмежує шторм без обриву I/O. Деталі Senior: На порту `25G` `1%` становить `250 Mbps` — короткий multicast-сплеск або vMotion може перетнути `1%` і назавжди вимкнути `Po1`, викликавши VMware APD! Натомість `5%` (`1.25 Gbps`) із `stormCtrlAction="drop"` відсікає зайвий BUM у буфері ASIC, зберігаючи `100%` унікаст-трафіку `iSCSI`/`NFS`. Уточнення: Де `action=shutdown` може бути виправданим? Лише на недовірених гостьових/DMZ лаб-портах.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Zalewanie zewnętrznych STP BPDU (infraStpIfPol), MisCabling Protocol (mcpIfPol) oraz wejściowy Storm-Control',
      designBrief:
        'Chroń porty Pod 1 przed zewnętrznymi pętlami L2 i burzami rozgłoszeniowymi dzięki zalewaniu BPDU w BD ACI, politykom STP (stpIfPol), MisCabling Protocol (mcpInstPol/mcpIfPol) oraz wejściowemu Storm Control.',
      overview:
        'Cisco ACI **nie** uruchamia Spanning Tree Protocol wewnątrz fabryki — jej topologia leaf-spine VXLAN jest naturalnie wolna od pętli dzięki IS-IS ECMP. Jednak kable zewnętrzne wciąż bywają źle wpięte, serwery przypadkowo mostkują vSwitche, a przełączniki Catalyst wysyłają BPDU. Zrozumienie, jak ACI **zalewa zewnętrzne BPDU wewnątrz Bridge Domain dla danego encap VLAN**, kiedy wymuszać **BPDU Guard (`stpIfPol`)**, jak **MisCabling Protocol (`MCP`)** łapie pętle bez STP oraz jak **Ingress Storm Control** ogranicza skoki BUM, jest kluczowe dla stabilności `DC-ALPHA`.',
      keyConcepts: [
        {
          term: 'Zalewanie zewnętrznych STP BPDU w Bridge Domains ACI',
          detail: 'Przełączniki leaf ACI nie generują BPDU i nie blokują portów przez STP. Przychodząca ramka BPDU `802.1D`/`PVST+`/`MST` na `Node 113 Eth1/12` (`vlan-101`) jest **zalewana wewnątrz Bridge Domain (`BD-WEB-101`) na wszystkie porty z tym samym encap VLAN (`vlan-101`)** — pozwalając zewnętrznym przełącznikom wykryć pętlę samodzielnie.'
        },
        {
          term: 'STP Interface Policy (stpIfPol): BPDU Guard vs BPDU Filter',
          detail: '**`BPDU Guard`**: natychmiast przełącza port w `err-disable` po odebraniu dowolnego BPDU — obowiązkowe na portach serwerowych. **`BPDU Filter`**: po cichu odrzuca przychodzące i wychodzące BPDU — groźne bez wyraźnego uzasadnienia brzegowego.'
        },
        {
          term: 'MisCabling Protocol (mcpInstPol + mcpIfPol)',
          detail: 'Ponieważ ACI nie uruchamia STP, pętla z dwóch niezarządzanych przełączników lub zwartych patchcordów nie uruchomiłaby STP! **MCP** rozwiązuje problem: globalne `mcpInstPol` definiuje klucz HMAC i tryb `pdu-per-vlan`, a `mcpIfPol` wysyła sondy L2 per VLAN; powrót sondy natychmiast przełącza port w `mcp-loop-errdisable`.'
        },
        {
          term: 'Polityka wejściowego Storm-Control (stormctrlIfPol)',
          detail: 'Ogranicza wejściowy ruch **Broadcast**, **Unknown Unicast** i **Multicast** (`5%` lub `10%` albo PPS; akcja `drop` vs `shutdown`). Tryb `drop` chroni spine i replikację GIPo bez trwałego wyłączania portu podczas krótkiego skoku.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wielowarstwowy stos ochrony przed zewnętrznymi pętlami i burzami na brzegu Leaf',
          detail:
            'Ochrona brzegu Pod 1 (`Node 111..114`):\n```\n  Obcy przełącznik na porcie serwera -> [stpIfPol: BPDU Guard] -> Natychmiastowy err-disable\n  Zewnętrzna pętla kablowa bez STP   -> [mcpIfPol: MCP Probes] -> Pętla -> err-disable\n  Uszkodzona NIC / burza ARP         -> [stormctrlIfPol: 5%] -> Odrzucenie nadmiaru BUM\n  Prawidłowy trunk zewnętrzny        -> [BPDU Guard OFF + MCP ON] -> Zalewanie BPDU w BD\n```'
        },
        {
          title: 'Globalny tryb MCP Per-VLAN vs starszy tryb bez Per-VLAN',
          detail:
            'W starszym trybie MCP wysyłał sondy wyłącznie na VLAN native/untagged, przegapiając pętlę ograniczoną do tagowanego `vlan-103`! EuroForge włącza **Per-VLAN MCP** (`ctrl="pdu-per-vlan"` w `mcpInstPol`, `DOC_RELEASE_DEPENDENT` z limitami PDU per leaf) oraz `mcpIfPol` na wszystkich L2 access/vPC IPG (`disabled` wyłącznie na L3Out).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: skonfiguruj globalny klucz `mcpInstPol` przed włączeniem `mcpIfPol` na produkcyjnych IPG i potwierdź wyłączenie `BPDU Guard` na trunkach przełączników zewnętrznych (`Workflow #08`). Ryzyko operacyjne: pozostawienie `BPDU Guard` na trunku zewnętrznego przełącznika albo `stormctrlIfPol` z `shutdown` przy `1%` wyłączy produkcyjne trunki.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: jeśli `BPDU Guard` lub `MCP` wprowadzą port w `err-disable`, usuń najpierw fizyczną pętlę/nieautoryzowany przełącznik, potem skoryguj `stpIfPol`/`stormctrlIfPol` na IPG i odblokuj port.'
        }
      ],
      cliTitles: [
        'Konfiguracja Global MCP, Per-Port MCP, BPDU Guard i Storm-Control przez REST JSON (Simulated evidence)',
        'Inspekcja wykrywania pętli MCP, liczników BPDU Guard i odrzuceń Storm-Control na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show mcp internal info global` potwierdza `Admin State: Enabled`, `PDU Per VLAN: Enabled`; `Node 111 Eth1/10` czysto przechodzi MCP (`Loop Detected: No`), `POL-STP-BPDU-GUARD` chroni porty serwerowe, a `show storm-control` egzekwuje limit `5%` BUM z akcją `Drop`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów ochrony brzegu Leaf w ACI',
        headers: ['Mechanizm', 'Warunek wyzwalający', 'Domyślna akcja', 'Gdzie stosowane w EuroForge'],
        rows: [
          ['Zalewanie BPDU w BD', 'Zewnętrzny STP BPDU na porcie bez Guard', 'Zalewany w BD dla danego encap VLAN', 'Trunki zewnętrznych Catalyst (`Workflow #08`)'],
          ['`stpIfPol` (`BPDU Guard`)', 'Dowolny STP BPDU na porcie serwera', 'Natychmiastowy `err-disable` (`bpduguard`)', 'Wszystkie porty bare-metal i ESXi (`IPG-ACC-SINGLE`, `IPG-VPC-SRV-LACP`)'],
          ['`mcpIfPol` + `mcpInstPol`', 'Sonda ACI MCP wraca do fabryki', 'Natychmiastowy `err-disable` (`mcp-loop`)', 'Wszystkie porty L2 access, vPC i przełączników zewnętrznych (OFF na L3Out)'],
          ['`stormctrlIfPol`', 'Wejściowy BUM przekracza `rate` (`5%`)', '`drop` nadmiaru BUM (lub `shutdown`)', 'Wszystkie IPG serwerowe, ESXi i przełączników zewnętrznych']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Świeżo podłączony port Eth1/12 na Node 113 w ciągu 5 sekund przechodzi w err-disabled (mcp-loop-errdisable)',
          causes: [
            'Dwa porty na niezarządzanym przełączniku lub panelu krosowym są zapętlone w tym samym VLAN-ie, odbijając sondy ACI MCP z powrotem na `Node 113`.',
            'Ewentualnie dwie różne fabryki ACI spięto po L2 z tym samym domyślnym kluczem MCP.'
          ],
          resolution: [
            'Sprawdź `show mcp internal interface eth1/12`, aby odczytać dokładny VLAN i zdalny leaf/port w ramce MCP, i usuń fizyczną pętlę przed odblokowaniem portu.'
          ]
        },
        {
          symptom: 'Trunk zewnętrznego Catalysta natychmiast przechodzi w err-disabled po podpięciu do Node 113 Eth1/12',
          causes: [
            'Port Catalysta korzysta z `IPG-ACC-SINGLE` lub IPG z włączonym `POL-STP-BPDU-GUARD`.'
          ],
          resolution: [
            'Przypisz dedykowane IPG przełącznika zewnętrznego (`IPG-VPC-EXT-SW`) z `BPDU Guard OFF` i `MCP ON`, po czym wyczyść `err-disable`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja MCP Per-VLAN, BPDU Guard oraz wejściowego Storm Control',
        objectives: [
          'Włączyć `mcpInstPol` (`pdu-per-vlan`) i sprawdzić liczniki TX/RX MCP na `Node 111 Eth1/10`.',
          'Potwierdzić wyzwalanie `POL-STP-BPDU-GUARD` na portach serwerowych oraz ograniczanie `POL-STORM-5PCT-DROP` bez wyłączania portu.'
        ],
        steps: [
          'Sprawdź `moquery -c mcpInstPol` i `show mcp internal info global` na `Node 111`.',
          'Zweryfikuj przypisania `POL-STP-BPDU-GUARD`, `POL-MCP-ON` i `POL-STORM-5PCT-DROP` na `IPG-ACC-SINGLE` vs `IPG-VPC-EXT-SW`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco ACI potrzebuje MisCabling Protocol (MCP), skoro fabryka spine-leaf nie uruchamia Spanning Tree?',
          a: 'B1-B2: Ponieważ ACI nie używa STP, zewnętrzna pętla bez STP (np. dwa spięte niezarządzane przełączniki lub porty serwera) nie zostałaby zablokowana przez STP — MCP wykrywa ją ramkami sond i zamyka port. Szczegóły Senior: Wewnątrz fabryki pętle są wykluczone przez IS-IS i VXLAN, lecz na zewnątrz niezarządzany przełącznik może wywołać burzę BUM. `mcpInstPol` (`pdu-per-vlan`) + `mcpIfPol` wysyłają podpisane HMAC sondy L2; ich powrót na dowolny port ACI wyzwala `mcp-loop-errdisable`. Dopytanie: Czy włączać MCP na trasowanych portach L3Out (`IPG-L3OUT-WAN`)? Nie — L3Out terminuje routing L3 i nie uczestniczy w mostkowaniu L2.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się z ramką STP BPDU wysłaną przez zewnętrzny przełącznik Catalyst do portu leaf ACI, na którym NIE włączono BPDU Guard ani BPDU Filter?',
          a: 'B1-B2: ACI traktuje BPDU jak ruch L2 multicast i zalewa go przez Bridge Domain na inne porty o tym samym encap VLAN. Szczegóły Senior: Leaf nie przetwarza BPDU ani nie wybiera root bridge. Zalewanie zewnętrznych BPDU w granicach `vlan-101` (`BD-WEB-101`) pozwala dwóm zewnętrznym przełącznikom Catalyst na `Node 113` i `Node 114` słyszeć się nawzajem i bezpiecznie zablokować zapasowy link. Dopytanie: Co stanie się, jeśli na tym porcie włączono `BPDU Guard`? ACI odrzuci BPDU i natychmiast przełączy port w `err-disable`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego tryb MCP "pdu-per-vlan" jest krytyczny w porównaniu ze starszym trybem MCP i jakie ograniczenie skali należy uwzględnić?',
          a: 'B1-B2: Starszy MCP wysyłał sondy tylko w nietagowanym/native VLAN, przegapiając pętle wewnątrz tagowanego VLAN (`vlan-103`); `pdu-per-vlan` bada każdy aktywny VLAN na porcie. Szczegóły Senior: Gdy zewnętrzny przełącznik zapętli wyłącznie `vlan-103`, starszy MCP pozostaje ślepy, podczas gdy `BD-DB-103` ulega wysyceniu. `ctrl="pdu-per-vlan"` w `mcpInstPol` sprawdza każdy VLAN co `txFreq`. Zastrzeżenie (`DOC_RELEASE_DEPENDENT`): generowanie PDU rośnie jako `(porty x VLAN)`, więc należy pilnować limitów PDU per leaf (`~2000` VLAN/leaf). Dopytanie: Co grozi przy zbyt niskim `txFreq` (<2s) na obciążonym leafie? Skoki CPU i fałszywe timeouty MCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół pamięci masowych prosi o ustawienie stormctrlIfPol w tryb "shutdown" przy 1% na IPG-VPC-STG01-NFS, aby „szybko odcinać wadliwe hosty”. Obroń, dlaczego 5% i "drop" są bezpieczniejsze w produkcji.',
          a: 'B1-B2: `shutdown` przy 1% grozi wyłączeniem całego współdzielonego vPC macierzy przez zwykłe piki ARP/multicast, podczas gdy `5%` z `drop` ucina burzę bez przerywania I/O. Szczegóły Senior: Na łączu `25G` `1%` to `250 Mbps` — chwilowy ruch multicastowy lub vMotion może przekroczyć `1%` i trwale zablokować `Po1`, wywołując VMware APD! Natomiast `5%` (`1.25 Gbps`) z `stormCtrlAction="drop"` przycina nadmiar BUM w buforze wejściowym ASIC, zachowując `100%` ruchu unicast `iSCSI`/`NFS`. Dopytanie: Gdzie `action=shutdown` bywa uzasadnione? Wyłącznie na niezaufanych portach gościnnych/DMZ lab.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 11. aci5d3-acc-aep-infrastructure-vlan-trap
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-aep-infrastructure-vlan-trap',
    {
      title: 'Мапінг AEP infraGeneric проти fvRsPathAtt, пастки перетину глобального Infrastructure VLAN та зарезервовані VLAN',
      designBrief:
        'Розмежуйте автоматизацію EPG-до-AEP (infraGeneric) і явні статичні привʼязки fvRsPathAtt та запобігайте катастрофічним збоям через глобальний Infrastructure VLAN (3967) і зарезервовані внутрішні VLAN.',
      overview:
        'Два на вигляд нешкідливі параметри всередині Attachable Access Entity Profile (`infraAttEntityP`) мають один із найбільших радіусів ураження в Cisco ACI: **Associated Application EPGs (`infraGeneric` / `infraRsFuncToEpg`)** і прапорець **"Enable Infrastructure VLAN"**. Водночас випадкове внесення глобального **Infrastructure VLAN `3967`** (або зарезервованих внутрішніх VLAN leaf) у користувацький пул `VP-PHYS-STATIC` спричиняє загальнофабричне пошкодження VXLAN/TEP або миттєві помилки виділення `F0467`.',
      keyConcepts: [
        {
          term: 'AEP infraGeneric (infraRsFuncToEpg) проти Static Path Binding (fvRsPathAtt)',
          detail: 'Привʼязка EPG у `AEP > Associated Application EPGs` (`infraGeneric`) розгортає цей EPG + encap автоматично на **КОЖЕН порт кожного IPG, підключеного до цього AEP**! Це зручно для однакових блейдів гіпервізорів або AVE, але додавання `EPG-DB` у `AEP-PROD-SERVERS` проштовхує `vlan-103` на всі серверні порти Pod 1.'
        },
        {
          term: 'Пастка "Enable Infrastructure VLAN" (Infra VLAN 3967)',
          detail: 'Активація **"Enable Infrastructure VLAN"** на AEP виводить внутрішній overlay VLAN фабрики (`3967` у `DC-ALPHA`, що несе APIC DHCP, LLDP, IS-IS і VXLAN VTEP-трафік) на зовнішні порти leaf! Це потрібно **лише** для UCS FI, ACI Virtual Pod / AVE або Mini-ACI — на `AEP-PROD-SERVERS` це відкриває TEP-площину на серверних NIC.'
        },
        {
          term: 'Заборона перетину з глобальним Infra VLAN',
          detail: 'Infra VLAN `3967` у EuroForge Pod 1 задається при Day-0 ініціалізації (`fabricSetupP` / `infraVlan`) і **не може бути змінений без повного скидання фабрики**. Внесення `vlan-3967` у `VP-PHYS-STATIC` або `VP-L3OUT-STATIC` миттєво викликає колізії (`encap-already-in-use` / `infra-vlan-overlap`).'
        },
        {
          term: 'Зарезервовані внутрішні діапазони VLAN ACI (3968–4094 і динамічні PD-блоки)',
          detail: 'Окрім `3967`, CloudScale leaf резервують системні внутрішні VLAN (`3968–4094` / залежні від платформи блоки PD для BD/VRF — `DOC_RELEASE_DEPENDENT`). EuroForge суворо обмежує користувацькі пули діапазонами `101–120` (Physical), `1100–1199` (VMM) і `3901–3910` (L3Out).'
        }
      ],
      architectureDetails: [
        {
          title: 'Порівняння масштабу: fvRsPathAtt проти AEP infraGeneric проти Enable Infrastructure VLAN',
          detail:
            'Радіус ураження в `AEP-PROD-SERVERS` (`Node 111..114`):\n```\n  [fvRsPathAtt на EPG-DB]       ---> Програмує vlan-103 ЛИШЕ на Node 111/112 Eth1/10\n  [infraGeneric на AEP-PROD]    ---> Програмує vlan-103 на КОЖНОМУ порту кожного IPG з AEP-PROD-SERVERS!\n  [Enable Infra VLAN на AEP]    ---> Виводить TEP Overlay VLAN 3967 назовні! (Лише для AVE/UCS-FI)\n```'
        },
        {
          title: 'Коли infraGeneric виправданий і які потрібні запобіжники',
          detail:
            'Якщо окремий `AEP-ESX-MGMT` обслуговує виключно 80 однакових портів менеджменту ESXi (`vmnic0/1`), де **кожен порт** обовʼязково потребує `EPG-ESX-MGMT` (`vlan-105`, `native`), `infraGeneric` прибирає 80 ручних `fvRsPathAtt`. Навіть тоді НІКОЛИ не змішуйте `infraGeneric` із багатоцільовим `AEP-PROD-SERVERS` і тримайте `Enable Infrastructure VLAN` вимкненим.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: перевірте глобальний `infraVlan` Pod 1 (`3967`) до створення `fvnsEncapBlk`, тримайте **"Enable Infrastructure VLAN"** вимкненим на `AEP-PROD-SERVERS` / `AEP-BORDER-WAN` і переконайтеся, що `moquery -c infraGeneric` не має несподіваних EPG. Операційний ризик: видалення активного `infraGeneric` або ввімкнення `Infra VLAN 3967` на робочому AEP миттєво покладе хости чи оголить площину TEP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зніміть `moquery -c infraGeneric` і APIC `configSnapshot` перед редагуванням AEP-мапінгів. Якщо випадковий `infraGeneric` розіслав `EPG-DB` на зайві порти, видаліть ЛИШЕ дочірній `infraRsFuncToEpg` усередині `infraGeneric` (або відновіть знімок), не видаляючи батьківський `AEP-PROD-SERVERS`.'
        }
      ],
      cliTitles: [
        'Аудит глобального Infra VLAN (3967), прапора Infra-VLAN на AEP та мапінгів infraGeneric через moquery (Simulated evidence)',
        'Перевірка ізоляції Infra VLAN 3967 на фабричних аплінках і відсутності на серверному порту Eth1/10 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fabricSetupP` підтверджує `infraVlan="3967"` (`10.0.0.0/16`), `infraRsInfraBD` та `infraRsFuncToEpg` не мають небажаних записів на `AEP-PROD-SERVERS`, а `show vlan extended` на `Node 111` підтверджує відсутність `3967` на серверному порту `Eth1/10`.',
      comparisonTable: {
        title: 'Порівняння AEP `infraGeneric`, `fvRsPathAtt` та `Enable Infrastructure VLAN`',
        headers: ['Механізм', 'Радіус розгортання', 'Ризик безпеки / сегментації', 'Стандарт EuroForge'],
        rows: [
          ['`fvRsPathAtt` (Static Path на EPG)', 'Явний одиночний порт, PC або vPC (`Eth1/10`)', 'Мінімальний; принцип найменших привілеїв на кабель', 'Обовʼязковий стандарт для `AEP-PROD-SERVERS`'],
          ['AEP `infraGeneric` (`infraRsFuncToEpg`)', 'Кожен порт кожного IPG на цьому AEP', 'Високий: непомітно протікає на нові порти', 'Заборонено на спільному `AEP-PROD-SERVERS`'],
          ['AEP `Enable Infrastructure VLAN` (`3967`)', 'Виводить фабричний TEP/DHCP/IS-IS VLAN `3967` назовні', 'Критичний: ризик підробленого TEP або виснаження DHCP', 'Суворо вимкнено на bare-metal/WAN AEP (лише `AVE`/UCS-FI)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Додавання vlan-3967 (або 3960-3975) у VP-L3OUT-STATIC миттєво піднімає F0467 / encap-overlap на Border Leaves Node 115/116',
          causes: [
            'Діапазон `3960-3975` перетинається з глобальним Infrastructure VLAN `3967` у Pod 1, який назавжди зарезервований на кожному leaf у `DC-ALPHA`.'
          ],
          resolution: [
            'Обмежте `VP-L3OUT-STATIC` суворо діапазоном `vlan-3901`..`vlan-3910` (поза `3967` та `3968-4094`) і перевірте зникнення `F0467`.'
          ]
        },
        {
          symptom: 'Щойно підключений bare-metal порт на Node 114 миттєво отримує EPG-WEB (vlan-101) без жодного fvRsPathAtt на EPG-WEB',
          causes: [
            'Раніше інженер додав `EPG-WEB` в `infraGeneric` (`infraRsFuncToEpg`) всередині `AEP-PROD-SERVERS`, що автоматично штовхає `vlan-101` на всі порти цього AEP.'
          ],
          resolution: [
            'Перевірте `moquery -c infraRsFuncToEpg`, спершу перенесіть потрібні порти на явні `fvRsPathAtt` під `EPG-WEB`, а потім видаліть запис `infraGeneric`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит мапінгів AEP infraGeneric та захист Infra VLAN 3967',
        objectives: [
          'Провести аудит `fabricSetupP`, `infraGeneric`, `infraRsInfraBD` та `fvnsEncapBlk` у `Pod 1`.',
          'Порівняти точкову ізоляцію `fvRsPathAtt` на `Eth1/10` із глобальним поширенням `infraGeneric` на AEP.'
        ],
        steps: [
          'Виконайте `moquery -c fabricSetupP` і `moquery -c fvnsEncapBlk`, підтвердивши виключення `3967` з усіх `VP-*`.',
          'Перевірте відсутність `infraRsInfraBD` та `infraRsFuncToEpg` на `AEP-PROD-SERVERS` і `AEP-BORDER-WAN`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому позначення прапорця "Enable Infrastructure VLAN" на AEP-PROD-SERVERS може спричинити серйозний інцидент безпеки та стабільності?',
          a: 'B1-B2: Ця опція виводить внутрішній overlay VLAN фабрики (`3967`) на зовнішні серверні порти, відкриваючи стороннім пристроям внутрішній VTEP DHCP і контрольний трафік. Деталі Senior: У `Pod 1` `infraVlan 3967` переносить DHCP (`10.0.0.0/16` TEP), IS-IS та VXLAN-сигналізацію. Її виводять назовні виключно для AVE, Virtual Pod або UCS FI. На `AEP-PROD-SERVERS` це загрожує виснаженням TEP DHCP і підробкою VTEP. Уточнення: Чи можна змінити `infraVlan 3967` у живому Pod 1? Ні — зміна Infra VLAN вимагає повного перестворення фабрики.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чим привʼязка EPG усередині AEP infraGeneric відрізняється від використання fvRsPathAtt на самому EPG?',
          a: 'B1-B2: `fvRsPathAtt` привʼязує EPG до одного конкретного порту або vPC, тоді як `infraGeneric` під AEP автоматично розгортає цей EPG на КОЖЕН порт, що використовує цей AEP. Деталі Senior: З `fvRsPathAtt` `EPG-DB` (`vlan-103`) живе лише на `Node 111/112 Eth1/10`. Через `infraGeneric` у `AEP-PROD-SERVERS` APIC розішле `vlan-103` на всі порти `Node 111..114`, включно з чужими серверами. Уточнення: Чи можна просто видалити випадковий `infraGeneric` у продакшені? Ні — спершу переведіть потрібні робочі порти на явні `fvRsPathAtt`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому Cisco ACI відхиляє або ламається при додаванні VLAN 3967 чи VLAN 4094 у VP-L3OUT-STATIC?',
          a: 'B1-B2: `3967` є глобальним Infrastructure VLAN фабрики, а `3968-4094` належать до зарезервованих внутрішніх VLAN комутаторів, тож користувацькі пули не можуть їх виділяти. Деталі Senior: Кожен leaf (`N9K-C93180YC-FX3`) резервує `3967` для VRF `overlay-1` і верхні діапазони (`3968-4094` / динамічні PD-блоки) для внутрішніх BD та підінтерфейсів (`DOC_RELEASE_DEPENDENT`). Перетин викликає `F0467` або збій програмування в ASIC. Уточнення: Який діапазон зарезервовано в EuroForge для L3Out? `3901-3910` у `VP-L3OUT-STATIC`.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда автоматизації просить додати в AEP infraGeneric на AEP-PROD-SERVERS три стандартні VLAN (PXE, Monitoring, Backup), щоб не робити викликів fvRsPathAtt при складанні серверів. Оцініть цей підхід.',
          a: 'B1-B2: Розміщення 3 VLAN на спільному AEP порушує принцип найменших привілеїв, бо кожен порт на цьому AEP — включно зі сховищами чи зовнішніми комутаторами — отримає всі 3 VLAN автоматично. Деталі Senior: Крім зайвого радіуса доступу, `infraGeneric` навʼязує один `mode` (`regular` чи `native`) глобально й ламає гранулярне виведення з експлуатації (`Workflow #15`). Краще залишити `AEP-PROD-SERVERS` з `0` записів `infraGeneric`, автоматизуючи `fvRsPathAtt` через Terraform/Ansible, або виділити вузький `AEP-PXE-COMPUTE` лише для однакових блейдів. Уточнення: Як щоночі виявляти несанкціоновані `infraGeneric`? Запитом `moquery -c infraRsFuncToEpg` у скрипті комплаєнсу.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Mapowanie AEP infraGeneric vs fvRsPathAtt, pułapki nakładania globalnego Infrastructure VLAN i zarezerwowane sieci VLAN',
      designBrief:
        'Rozróżnij automatyzację EPG-do-AEP (infraGeneric) od jawnych statycznych dowiązań fvRsPathAtt oraz zapobiegaj katastrofalnym awariom z powodu kolizji z globalnym Infrastructure VLAN (3967) i zarezerwowanymi wewnętrznymi VLAN.',
      overview:
        'Dwie niepozorne opcje wewnątrz Attachable Access Entity Profile (`infraAttEntityP`) niosą jeden z największych promieni rażenia w całym Cisco ACI: **Associated Application EPGs (`infraGeneric` / `infraRsFuncToEpg`)** oraz pole **"Enable Infrastructure VLAN"**. Z kolei przypadkowe umieszczenie globalnego **Infrastructure VLAN `3967`** (lub zarezerwowanych wewnętrznych VLAN leafa) w puli użytkownika `VP-PHYS-STATIC` wywołuje ogólnofabryczne uszkodzenie VXLAN/TEP lub natychmiastowe błędy alokacji `F0467`.',
      keyConcepts: [
        {
          term: 'AEP infraGeneric (infraRsFuncToEpg) vs Static Path Binding (fvRsPathAtt)',
          detail: 'Dowiązanie EPG pod `AEP > Associated Application EPGs` (`infraGeneric`) wdraża ten EPG + encap automatycznie na **KAŻDY port każdego IPG podpiętego do tego AEP**! Jest to wygodne dla jednolitych ostrzy hypervisorów lub AVE, lecz wpisanie `EPG-DB` w `AEP-PROD-SERVERS` wypycha `vlan-103` na wszystkie porty serwerowe w Pod 1.'
        },
        {
          term: 'Pułapka "Enable Infrastructure VLAN" (Infra VLAN 3967)',
          detail: 'Zaznaczenie **"Enable Infrastructure VLAN"** na AEP wystawia wewnętrzny overlay VLAN fabryki (`3967` w `DC-ALPHA`, przenoszący APIC DHCP, LLDP, IS-IS i ruch VXLAN VTEP) na zewnętrzne porty leafa! Jest to wymagane **wyłącznie** dla UCS FI, ACI Virtual Pod / AVE lub Mini-ACI — na `AEP-PROD-SERVERS` odsłania płaszczyznę TEP na kartach serwerów.'
        },
        {
          term: 'Zakaz nakładania się z globalnym Infra VLAN',
          detail: 'Globalny Infra VLAN `3967` w Pod 1 ustawiany jest podczas inicjalizacji Day-0 (`fabricSetupP` / `infraVlan`) i **nie może zostać zmieniony bez całkowitego wyczyszczenia fabryki**. Dodanie `vlan-3967` do `VP-PHYS-STATIC` lub `VP-L3OUT-STATIC` natychmiast powoduje błędy kolizji (`encap-already-in-use` / `infra-vlan-overlap`).'
        },
        {
          term: 'Zarezerwowane wewnętrzne zakresy VLAN ACI (3968–4094 i dynamiczne bloki PD)',
          detail: 'Poza `3967` przełączniki CloudScale rezerwują systemowe wewnętrzne VLAN (`3968–4094` / zależne od platformy bloki PD dla BD/VRF — `DOC_RELEASE_DEPENDENT`). EuroForge ogranicza pule użytkowników wyłącznie do `101–120` (Physical), `1100–1199` (VMM) i `3901–3910` (L3Out).'
        }
      ],
      architectureDetails: [
        {
          title: 'Porównanie zasięgu: fvRsPathAtt vs AEP infraGeneric vs Enable Infrastructure VLAN',
          detail:
            'Promień rażenia w `AEP-PROD-SERVERS` (`Node 111..114`):\n```\n  [fvRsPathAtt na EPG-DB]       ---> Programuje vlan-103 TYLKO na Node 111/112 Eth1/10\n  [infraGeneric na AEP-PROD]    ---> Programuje vlan-103 na KAŻDYM porcie każdego IPG z AEP-PROD-SERVERS!\n  [Enable Infra VLAN na AEP]    ---> Wystawia TEP Overlay VLAN 3967 na zewnątrz! (Tylko AVE/UCS-FI)\n```'
        },
        {
          title: 'Kiedy infraGeneric jest uzasadnione i jakie zabezpieczenia są wymagane',
          detail:
            'Jeśli odizolowany `AEP-ESX-MGMT` obsługuje wyłącznie 80 identycznych portów zarządzania ESXi (`vmnic0/1`), gdzie **każdy port** musi mieć `EPG-ESX-MGMT` (`vlan-105`, `native`), `infraGeneric` eliminuje 80 ręcznych wpisów `fvRsPathAtt`. Nawet wtedy NIGDY nie mieszaj `infraGeneric` z wielozadaniowym `AEP-PROD-SERVERS` i zostaw `Enable Infrastructure VLAN` odznaczone.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zweryfikuj globalny `infraVlan` Pod 1 (`3967`) przed utworzeniem `fvnsEncapBlk`, zostaw **"Enable Infrastructure VLAN"** wyłączone na `AEP-PROD-SERVERS` / `AEP-BORDER-WAN` i potwierdź brak nieoczekiwanych EPG w `moquery -c infraGeneric`. Ryzyko operacyjne: usunięcie aktywnego `infraGeneric` lub włączenie `Infra VLAN 3967` na produkcyjnym AEP natychmiast odcina hosty albo odsłania płaszczyznę TEP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `moquery -c infraGeneric` oraz APIC `configSnapshot` przed modyfikacją mapowań AEP. Jeśli przypadkowe `infraGeneric` wypchnęło `EPG-DB` na niechciane porty, usuń WYŁĄCZNIE podrzędny `infraRsFuncToEpg` wewnątrz `infraGeneric` (lub przywróć migawkę), nie usuwając nadrzędnego `AEP-PROD-SERVERS`.'
        }
      ],
      cliTitles: [
        'Audyt globalnego Infra VLAN (3967), flagi Infra-VLAN na AEP oraz mapowań infraGeneric przez moquery (Simulated evidence)',
        'Weryfikacja izolacji Infra VLAN 3967 na uplinkach fabryki i jego braku na porcie serwerowym Eth1/10 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c fabricSetupP` potwierdza `infraVlan="3967"` (`10.0.0.0/16`), `infraRsInfraBD` i `infraRsFuncToEpg` nie zwracają niepożądanych wpisów na `AEP-PROD-SERVERS`, a `show vlan extended` na `Node 111` potwierdza brak `3967` na porcie serwerowym `Eth1/10`.',
      comparisonTable: {
        title: 'Porównanie AEP `infraGeneric`, `fvRsPathAtt` oraz `Enable Infrastructure VLAN`',
        headers: ['Mechanizm', 'Promień wdrożenia', 'Ryzyko bezpieczeństwa / segmentacji', 'Standard EuroForge'],
        rows: [
          ['`fvRsPathAtt` (Static Path na EPG)', 'Jawny pojedynczy port, PC lub vPC (`Eth1/10`)', 'Minimalne; zasada najmniejszych uprawnień per kabel', 'Obowiązkowy standard dla `AEP-PROD-SERVERS`'],
          ['AEP `infraGeneric` (`infraRsFuncToEpg`)', 'Każdy port każdego IPG przypisanego do tego AEP', 'Wysokie: cicho wycieka na nowo dodane porty', 'Zabronione na współdzielonym `AEP-PROD-SERVERS`'],
          ['AEP `Enable Infrastructure VLAN` (`3967`)', 'Wystawia fabryczny TEP/DHCP/IS-IS VLAN `3967` na zewnątrz', 'Krytyczne: ryzyko podszycia VTEP lub wyczerpania DHCP', 'Ściśle wyłączone na bare-metal/WAN AEP (tylko `AVE`/UCS-FI)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dodanie vlan-3967 (lub 3960-3975) do VP-L3OUT-STATIC natychmiast wywołuje F0467 / encap-overlap na Border Leaves Node 115/116',
          causes: [
            'Zakres `3960-3975` nakłada się na globalny Infrastructure VLAN `3967` w Pod 1, trwale zarezerwowany na każdym leafie w `DC-ALPHA`.'
          ],
          resolution: [
            'Ogranicz `VP-L3OUT-STATIC` ściśle do `vlan-3901`..`vlan-3910` (rozłącznie z `3967` i `3968-4094`) oraz potwierdź ustąpienie `F0467`.'
          ]
        },
        {
          symptom: 'Świeżo uruchomiony port bare-metal na Node 114 natychmiast otrzymuje EPG-WEB (vlan-101) bez żadnego fvRsPathAtt na EPG-WEB',
          causes: [
            'Wcześniej inżynier dodał `EPG-WEB` w `infraGeneric` (`infraRsFuncToEpg`) wewnątrz `AEP-PROD-SERVERS`, co automatycznie wypycha `vlan-101` na wszystkie porty tego AEP.'
          ],
          resolution: [
            'Sprawdź `moquery -c infraRsFuncToEpg`, najpierw przenieś wymagane porty na jawne `fvRsPathAtt` pod `EPG-WEB`, a następnie usuń wpis `infraGeneric`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt mapowań AEP infraGeneric i ochrona Infra VLAN 3967',
        objectives: [
          'Przeprowadzić audyt `fabricSetupP`, `infraGeneric`, `infraRsInfraBD` oraz `fvnsEncapBlk` w `Pod 1`.',
          'Porównać punktową izolację `fvRsPathAtt` na `Eth1/10` z globalnym propagowaniem `infraGeneric` na AEP.'
        ],
        steps: [
          'Uruchom `moquery -c fabricSetupP` i `moquery -c fvnsEncapBlk`, potwierdzając wykluczenie `3967` ze wszystkich pul `VP-*`.',
          'Zweryfikuj brak `infraRsInfraBD` oraz `infraRsFuncToEpg` na `AEP-PROD-SERVERS` i `AEP-BORDER-WAN`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego zaznaczenie pola "Enable Infrastructure VLAN" na AEP-PROD-SERVERS może wywołać poważny incydent bezpieczeństwa i stabilności?',
          a: 'B1-B2: Opcja ta wystawia wewnętrzny overlay VLAN fabryki (`3967`) na zewnętrzne porty serwerów, odsłaniając obcym urządzeniom wewnętrzny VTEP DHCP oraz ruch sterujący. Szczegóły Senior: W `Pod 1` `infraVlan 3967` przenosi DHCP (`10.0.0.0/16` TEP), IS-IS i sygnalizację VXLAN. Wystawia się go wyłącznie dla AVE, Virtual Pod lub UCS FI. Na `AEP-PROD-SERVERS` grozi to wyczerpaniem puli TEP DHCP i podszywaniem VTEP. Dopytanie: Czy można zmienić `infraVlan 3967` w działającym Pod 1? Nie — zmiana Infra VLAN wymaga pełnego wyczyszczenia i reinicjalizacji fabryki.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czym dowiązanie EPG wewnątrz AEP infraGeneric różni się od użycia fvRsPathAtt na samym EPG?',
          a: 'B1-B2: `fvRsPathAtt` przypisuje EPG do jednego konkretnego portu lub vPC, natomiast `infraGeneric` pod AEP automatycznie wdraża ten EPG na KAŻDY port korzystający z tego AEP. Szczegóły Senior: Z `fvRsPathAtt` `EPG-DB` (`vlan-103`) trafia tylko na `Node 111/112 Eth1/10`. Przez `infraGeneric` w `AEP-PROD-SERVERS` APIC wypchnie `vlan-103` na wszystkie porty `Node 111..114`, w tym niepowiązane hosty. Dopytanie: Czy można od razu usunąć przypadkowe `infraGeneric` w produkcji? Nie — najpierw trzeba przenieść działające porty na jawne `fvRsPathAtt`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego Cisco ACI odrzuca lub psuje konfigurację przy dodaniu VLAN 3967 lub VLAN 4094 do VP-L3OUT-STATIC?',
          a: 'B1-B2: `3967` to globalny Infrastructure VLAN fabryki, a `3968-4094` należą do zarezerwowanej wewnętrznej przestrzeni VLAN przełączników, więc pule użytkowników nie mogą ich alokować. Szczegóły Senior: Każdy leaf (`N9K-C93180YC-FX3`) rezerwuje `3967` dla `overlay-1` i górne zakresy (`3968-4094` / dynamiczne bloki PD) dla wewnętrznych BD i podinterfejsów (`DOC_RELEASE_DEPENDENT`). Kolizja wywołuje `F0467` albo błędy programowania w ASIC. Dopytanie: Jaki zakres rezerwuje EuroForge dla L3Out? `3901-3910` w `VP-L3OUT-STATIC`.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół automatyzacji prosi o umieszczenie 3 standardowych VLAN (PXE, Monitoring, Backup) w AEP infraGeneric na AEP-PROD-SERVERS, aby budowa serwerów nie wymagała wywołań fvRsPathAtt. Oceń ten projekt.',
          a: 'B1-B2: Umieszczenie 3 VLAN na współdzielonym AEP łamie zasadę najmniejszych uprawnień, ponieważ każdy port na tym AEP — w tym macierze czy przełączniki zewnętrzne — otrzyma wszystkie 3 VLAN automatycznie. Szczegóły Senior: Oprócz nadmiarowego dostępu `infraGeneric` wymusza jeden `mode` (`regular` lub `native`) globalnie i utrudnia czyste wycofywanie (`Workflow #15`). Lepiej zostawić `AEP-PROD-SERVERS` z `0` wpisów `infraGeneric`, automatyzując `fvRsPathAtt` w Terraform/Ansible, albo wydzielić wąskie `AEP-PXE-COMPUTE` wyłącznie dla jednolitych serwerów blade. Dopytanie: Jak wykrywać nocnym audytem nieautoryzowane `infraGeneric`? Zapytaniem `moquery -c infraRsFuncToEpg` w testach zgodności.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 12. aci5d3-acc-link-up-no-traffic-failures
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-link-up-no-traffic-failures',
    {
      title: 'Діагностика «лінк UP, звʼязності нуль»: відсутній VLAN у пулі, відсутній Domain Association та помилковий селектор',
      designBrief:
        'Виконуйте детермінований 5-кроковий алгоритм діагностики на leaf та APIC для пастки #1 в ACI: фізичний порт up/up за нульового проходження пакетів через розірваний ланцюжок Access Policy або Tenant.',
      overview:
        'У класичному NX-OS, якщо інтерфейс `up/up` і `switchport trunk allowed vlan` містить VLAN 103, трафік проходить. У Cisco ACI **фізичне підняття L1 доводить лише те, що `SWP -> IFP -> IPG` дійшли до порту** — але нічого не гарантує щодо програмування VLAN в ASIC CloudScale! Найтиповіший збій ACI («порт `up/up`, оптика зелена, але ARP/ping повністю мертві») стається щоразу, коли розривається хоча б одна ланка в `IPG -> AEP -> Domain -> VLAN Pool <-> EPG fvRsDomAtt + fvRsPathAtt`.',
      keyConcepts: [
        {
          term: 'Збій #1: відсутній запис у VLAN Pool (fvnsEncapBlk)',
          detail: 'Якщо `EPG-DB` привʼязав `encap="vlan-103"` через `fvRsPathAtt`, але `VP-PHYS-STATIC` охоплює лише `vlan-101..102`, лінк лишається `up/up`, проте `Node 111` **ніколи не виділяє PI/PD VLAN 103** (`show vlan extended` не містить `103`) і піднімає `F0467`.'
        },
        {
          term: 'Збій #2: відсутній EPG Domain Association (fvRsDomAtt) або чужий Domain на AEP',
          detail: 'Якщо `EPG-DB` має `fvRsPathAtt` (`vlan-103`), але без `fvRsDomAtt` (`PHYS-DOM-PROD`), АБО `AEP-PROD-SERVERS` не має `infraRsDomP` (`PHYS-DOM-PROD`), APIC не може звести EPG з портом (`F0469` / `F0467`) і мовчки відкидає кадри.'
        },
        {
          term: 'Збій #3: помилковий Switch/Port Selector або неправильний шлях (tDn)',
          detail: 'Якщо кабель у `Node 113 Eth1/5`, але `IFS-APP-ACC-05` вибрав `Eth1/6`, або `fvRsPathAtt` вказав `paths-113/pathep-[eth1/6]`, порт піднімається на L1, але `show vlan extended` на `Eth1/5` порожній.'
        },
        {
          term: 'Збій #4: невідповідність режиму інкапсуляції та затримка lazy immediacy',
          detail: 'Привʼязка `mode="regular"`, коли хост шле нетеговані кадри (або `untagged` проти тегованого `vlan-103`), дропає всі пакети на вході (`input discard`), хоч `show vlan extended` виглядає заповненим! А `instrImedcy="lazy"` без LLDP/CDP затримує розгортання.'
        }
      ],
      architectureDetails: [
        {
          title: '5-кроковий конвеєр діагностики на Leaf для інцидентів Link-Up / Zero-Traffic',
          detail:
            'Дерево діагностики на `Node 111` / `Node 113`:\n```\n  1. show interface Eth1/X status & lldp/cdp neighbors -> Підтверджує порт і фізичне каблювання\n  2. show vlan extended | grep <encap>               -> ВІДСУТНІЙ? Зламаний Access/Domain/Pool!\n  3. show interface Eth1/X switchport                -> Перевірте Trunk vs Access (regular vs untagged)\n  4. show endpoint vlan <encap> / ip <host-ip>       -> Вивчено локально? Якщо НІ — дропи/LACP/MCP\n  5. show zoning-rule scope <vrf-vnid>               -> Якщо вивчено локально — перевіряйте Контракт/BD!\n```'
        },
        {
          title: 'Чому show vlan extended є вирішальним доказом на місці',
          detail:
            'В APIC GUI статична привʼязка може відображатися в `Static Ports`, навіть коли насправді не розгорнута (`Faults` показує `F0467`/`F0469`!). Команда `show vlan extended` безпосередньо на `Node 111` чи `Node 113` миттєво доводить, чи справді APIC Policy Element спустив `encap` (`vlan-103`) і запрограмував `Eth1/10` / `Po1`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: завжди перевіряйте каблювання через `show lldp neighbors` / `show cdp neighbors` ДО правки політик доступу, щоб не «лагодити» чужий порт! Операційний ризик: навмання перемикати Домени на `AEP` чи `mode` у `fvRsPathAtt` на живому транку без читання `show vlan extended` і `faultInst` небезпечно для сусідніх робочих VLAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зафіксуйте `moquery -c fvRsPathAtt` і `moquery -c fvnsEncapBlk` до виправлення. Якщо `103` відсутній у `VP-PHYS-STATIC`, додавайте окремий адитивний `fvnsEncapBlk` (`from="vlan-103" to="vlan-103"`), не чіпаючи наявні блоки, щоб відкат зводився до видалення цього блоку.'
        }
      ],
      cliTitles: [
        '5-командний набір істинної діагностики на Leaf Node 111 / Node 113 (Simulated evidence)',
        'Перевірка ланцюжка APIC MIT для точної локалізації розірваної ланки (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): за розриву будь-якої залежності `show interface status` лишається `connected` (`up/up`), тоді як `show vlan extended` не містить `vlan-103` на порту й `faultInst` піднімає `F0467`/`F0469`; після виправлення `show vlan extended` одразу показує `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB` на `Po1`, а `show endpoint vlan 103` заповнюється.',
      comparisonTable: {
        title: 'Матриця ознак збоїв Link-Up із нульовим трафіком',
        headers: ['Першопричина', 'Стан `show interface`', '`show vlan extended` на порту', 'Помилка APIC і виправлення'],
        rows: [
          ['Відсутній `vlan-103` у `VP-PHYS-STATIC`', '`connected` (`up/up`)', 'Відсутній (`vlan-103` не запрограмований)', '`F0467` (`vlan-comp-not-deployed`) -> додати в пул'],
          ['Відсутній `fvRsDomAtt` на `EPG-DB`', '`connected` (`up/up`)', 'Відсутній (`vlan-103` не запрограмований)', '`F0469` (`domain-not-configured`) -> додати `PHYS-DOM-PROD`'],
          ['Помилковий `infraPortBlk` (`Eth1/6` замість `1/5`)', '`connected` (`up/up`)', 'Відсутній на `Eth1/5` (є на `1/6`)', 'Виправити `infraPortBlk` + шлях `fvRsPathAtt`'],
          ['Розбіжність `regular` проти `untagged`', '`connected` (`up/up`)', 'Присутній, але `show endpoint` порожній', 'Узгодити `fvRsPathAtt` `mode` з тегуванням NIC хоста']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост на Node 113 Eth1/5 показує up/up, show vlan extended показує vlan-101 на Eth1/5, але show endpoint vlan 101 лишається порожнім',
          causes: [
            'Розбіжність режиму інкапсуляції (`mode="regular"` на `EPG-WEB`, коли хост шле без тегу, або `mode="untagged"`, коли хост шле тегований `802.1Q` `101`).',
            'Або увімкнено `LACP` на IPG проти хоста без LACP, чи `lazy` immediacy затримав розгортання без LLDP/CDP.'
          ],
          resolution: [
            'Звірте `show interface eth1/5 switchport` (`Native`/`Access` проти `Trunk`) із налаштуванням NIC хоста й задайте `instrImedcy="immediate"`.'
          ]
        },
        {
          symptom: 'NIC на Node 111 Eth1/10 у стані up/up, show vlan extended не містить vlan-103, а faultInst на EPG-DB порожній',
          causes: [
            '`fvRsPathAtt` привʼязано до `paths-111/pathep-[eth1/10]` замість `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, АБО `instrImedcy="lazy"` чекає розвʼязання на неактивному селекторі.'
          ],
          resolution: [
            'Перевірте відповідність `fvRsPathAtt` `tDn` шляху `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` з `instrImedcy="immediate"` та включення `Node 111` у `SWP-LEAF-111-112`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика чотирьох прихованих відмов Link-Up у Pod 1',
        objectives: [
          'Розрізняти фізичний статус `up/up` і фактичне програмування VLAN в ASIC через `show vlan extended`.',
          'Усувати відсутній запис пулу VLAN, відсутній `fvRsDomAtt`, хибний селектор порту та розбіжність `regular`/`untagged`.'
        ],
        steps: [
          'Виконайте 5-командний набір діагностики на `Node 111` і `Node 113` для симульованого мовчазного хоста.',
          'Зіставте відсутність у `show vlan extended` із `moquery -c faultInst` і відновіть розірвану ланку MIT.'
        ]
      },
      interviewQA: [
        {
          q: 'Коли щойно підключений сервер в ACI має лінк up/up і зелену оптику, але не пінгує шлюз Bridge Domain, яку найпершу команду CLI на leaf ви виконаєте і чому?',
          a: 'B1-B2: Виконайте `show vlan extended` на leaf-комутаторі, щоб перевірити, чи дійсно цільовий VLAN інкапсуляції (`vlan-103`) та EPG запрограмовані на цьому порту або port-channel. Деталі Senior: Оскільки підняття L1 вимагає лише `SWP -> IFP -> IPG`, порт іде в `up/up` навіть при зламаних `fvRsDomAtt`, `VP-PHYS-STATIC` чи `fvRsPathAtt`. `show vlan extended` миттєво розділяє шари: немає `vlan-103` — проблема 100% у Access Policies/Domain/Pool/Path; є `vlan-103` — одразу перевіряємо режим тегування, `show endpoint` або Контракти (`show zoning-rule`). Уточнення: Яка команда доводить правильність фізичного порту? `show lldp neighbors` / `show cdp neighbors`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому show vlan extended може показувати vlan-101 на Node 113 Eth1/5, тоді як show endpoint vlan 101 лишається порожнім попри ARP від сервера?',
          a: 'B1-B2: Найчастіше режим інкапсуляції (`regular` тегований проти `untagged`) у `fvRsPathAtt` не збігається з форматом кадрів NIC сервера, тому leaf відкидає кожен вхідний пакет. Деталі Senior: За `mode="regular"` `Node 113` вимагає тег `802.1Q 101` і тихо дропає нетеговані ARP з `eth0` (або навпаки — дропає теговані кадри на `untagged`). Інші причини: `err-disable` (`bpduguard`/`mcp`), `LACP` suspended (`S`) або `Limit IP Learning to Subnet`. Уточнення: Як перевірити режим порту на leaf? `show interface eth1/5 switchport`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як instrImedcy="lazy" (on-demand) спричиняє підступні збої «лінк up, трафіку нуль» під час bare-metal провіжингу?',
          a: 'B1-B2: З `on-demand` leaf чекає розвʼязання LLDP/CDP/порту перед записом VLAN в апаратуру, через що мовчазний PXE-сервер або хост без LLDP шле пакети раніше, ніж зʼявиться VLAN. Деталі Senior: При `instrImedcy="lazy"` Policy Element відкладає виділення `PI/PD` VLAN і TCAM-правил до події виявлення сусіда на `AEP-PROD-SERVERS`. EuroForge встановлює `instrImedcy="immediate"` на всіх статичних привʼязках `fvRsPathAtt` для bare-metal і фаєрволів. Уточнення: Коли `lazy` виправданий? У великих VMM-доменах (`VMM-DOM-VMWARE`) для економії TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Ви перевірили, що Node 111 Eth1/10 up/up, show vlan extended містить EPG-DB (vlan-103) і show endpoint vlan 103 вивчив MAC+IP сервера — але сервер досі не досягає EPG-APP (vlan-102). Де шукати далі?',
          a: 'B1-B2: Щойно `show vlan extended` і `show endpoint` довели роботу Access Policy та локального вивчення, проблема перебуває в політиці Тенанта — Контрактах (`zoning-rule`), маршрутизації Bridge Domain або VRF enforcement. Деталі Senior: Перевірте: (1) у `BD-DB-103` увімкнено `unicast routing=on` і підмережу `10.103.1.1/24` у `VRF-PROD`; (2) `EPG-APP` споживає `CON-APP-TO-DB` від `EPG-DB` (`TCP/5432`) і в `show zoning-rule` на `Node 111` є активне правило permit; (3) `VRF-PROD` (`Enforced`) не дропає зворотний трафік через однобічний фільтр. Уточнення: Яка команда показує дропи контрактів на leaf? `show logging ip access-list internal packet-log deny` або `elam`.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Diagnostyka „Link-Up bez łączności”: brak wpisu w puli VLAN, brak Domain Association i błędny selektor',
      designBrief:
        'Wykonuj deterministyczny 5-krokowy proces diagnostyki na leafie i APIC dla pułapki #1 w ACI: fizyczny port up/up przy zerowym przepływie pakietów z powodu przerwanego łańcucha Access Policy lub Tenant.',
      overview:
        'W klasycznym NX-OS, jeśli interfejs jest `up/up` i `switchport trunk allowed vlan` zawiera VLAN 103, ruch przechodzi. W Cisco ACI **podniesienie L1 dowodzi wyłącznie tego, że `SWP -> IFP -> IPG` dotarły do portu** — nie mówi nic o tym, czy VLAN został zaprogramowany w układzie ASIC CloudScale! Najczęstsza awaria ACI („port `up/up`, optyka świeci na zielono, a ARP/ping całkowicie stoją”) występuje za każdym razem, gdy pęka choć jedno ogniwo w `IPG -> AEP -> Domain -> VLAN Pool <-> EPG fvRsDomAtt + fvRsPathAtt`.',
      keyConcepts: [
        {
          term: 'Awaria #1: brak wpisu w puli VLAN (fvnsEncapBlk)',
          detail: 'Gdy `EPG-DB` dowiązuje `encap="vlan-103"` przez `fvRsPathAtt`, lecz `VP-PHYS-STATIC` obejmuje tylko `vlan-101..102`, link pozostaje `up/up`, ale `Node 111` **nigdy nie przydziela PI/PD VLAN 103** (`show vlan extended` pomija `103`) i zgłasza `F0467`.'
        },
        {
          term: 'Awaria #2: brak EPG Domain Association (fvRsDomAtt) lub zły Domain na AEP',
          detail: 'Jeśli `EPG-DB` ma `fvRsPathAtt` (`vlan-103`), ale brakuje mu `fvRsDomAtt` (`PHYS-DOM-PROD`), ALBO `AEP-PROD-SERVERS` nie ma `infraRsDomP` (`PHYS-DOM-PROD`), APIC nie może połączyć EPG z portem (`F0469` / `F0467`) i po cichu odrzuca ramki.'
        },
        {
          term: 'Awaria #3: błędny Switch/Port Selector lub błędna ścieżka docelowa (tDn)',
          detail: 'Gdy kabel serwera wpięto w `Node 113 Eth1/5`, ale `IFS-APP-ACC-05` wybiera `Eth1/6`, albo `fvRsPathAtt` wskazuje `paths-113/pathep-[eth1/6]`, port może wstać w warstwie L1, podczas gdy `show vlan extended` na `Eth1/5` jest pusty.'
        },
        {
          term: 'Awaria #4: niezgodność trybu enkapsulacji i opóźnienie lazy immediacy',
          detail: 'Dowiązanie `mode="regular"`, gdy host wysyła ramki nietagowane (albo `untagged` wobec tagowanego `vlan-103`), odrzuca pakiety na wejściu (`input discard`), mimo że `show vlan extended` wygląda poprawnie! Z kolei `instrImedcy="lazy"` bez LLDP/CDP opóźnia wdrożenie.'
        }
      ],
      architectureDetails: [
        {
          title: '5-krokowy potok diagnostyczny na Leaf dla awarii Link-Up / Zero-Traffic',
          detail:
            'Drzewo decyzyjne diagnostyki na `Node 111` / `Node 113`:\n```\n  1. show interface Eth1/X status & lldp/cdp neighbors -> Potwierdza fizyczny port i okablowanie\n  2. show vlan extended | grep <encap>               -> BRAK? Zepsuty Access Chain/Domain/Pool!\n  3. show interface Eth1/X switchport                -> Sprawdź Trunk vs Access (regular vs untagged)\n  4. show endpoint vlan <encap> / ip <host-ip>       -> Nauczony lokalnie? Jeśli NIE — dropy/LACP/MCP\n  5. show zoning-rule scope <vrf-vnid>               -> Jeśli nauczony lokalnie — sprawdzaj Kontrakt/BD!\n```'
        },
        {
          title: 'Dlaczego show vlan extended jest ostatecznym dowodem na przełączniku',
          detail:
            'W APIC GUI statyczne dowiązanie może widnieć w zakładce `Static Ports`, nawet gdy w rzeczywistości nie zostało wdrożone (`Faults` pokazuje `F0467`/`F0469`!). Polecenie `show vlan extended` bezpośrednio na `Node 111` lub `Node 113` natychmiast potwierdza, czy APIC Policy Element rzeczywiście wypchnął `encap` (`vlan-103`) i zaprogramował go na `Eth1/10` / `Po1`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: zawsze zweryfikuj fizyczne okablowanie przez `show lldp neighbors` / `show cdp neighbors` PRZED edycją polityk dostępu, aby nie „naprawiać” niewłaściwego portu! Ryzyko operacyjne: przełączanie domen na `AEP` czy `mode` w `fvRsPathAtt` na żywym trunku bez sprawdzenia `show vlan extended` i `faultInst` grozi odcięciem sąsiednich produkcyjnych VLAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `moquery -c fvRsPathAtt` i `moquery -c fvnsEncapBlk` przed naprawą. Gdy w `VP-PHYS-STATIC` brakuje `103`, dodaj osobny addytywny `fvnsEncapBlk` (`from="vlan-103" to="vlan-103"`) zamiast modyfikacji istniejących bloków, dzięki czemu wycofanie polega wyłącznie na usunięciu tego jednego bloku.'
        }
      ],
      cliTitles: [
        '5-poleceniowy zestaw diagnostyki prawdy na Leaf Node 111 / Node 113 (Simulated evidence)',
        'Sprawdzenie łańcucha APIC MIT w celu dokładnego wskazania przerwanego ogniwa (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przy zerwaniu dowolnego ogniwa zależności `show interface status` pozostaje `connected` (`up/up`), podczas gdy `show vlan extended` pomija `vlan-103` na porcie, a `faultInst` podnosi `F0467`/`F0469`; po naprawie `show vlan extended` od razu pokazuje `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB` na `Po1` i `show endpoint vlan 103` się zapełnia.',
      comparisonTable: {
        title: 'Macierz symptomów awarii Link-Up z zerowym ruchem',
        headers: ['Przyczyna źródłowa', 'Stan `show interface`', '`show vlan extended` na porcie', 'Błąd APIC i naprawa'],
        rows: [
          ['Brak `vlan-103` w `VP-PHYS-STATIC`', '`connected` (`up/up`)', 'Brak (`vlan-103` niezaprogramowany)', '`F0467` (`vlan-comp-not-deployed`) -> dodać do puli'],
          ['Brak `fvRsDomAtt` na `EPG-DB`', '`connected` (`up/up`)', 'Brak (`vlan-103` niezaprogramowany)', '`F0469` (`domain-not-configured`) -> podpiąć `PHYS-DOM-PROD`'],
          ['Błędny `infraPortBlk` (`Eth1/6` zamiast `1/5`)', '`connected` (`up/up`)', 'Brak na `Eth1/5` (obecny na `1/6`)', 'Poprawić `infraPortBlk` + ścieżkę `fvRsPathAtt`'],
          ['Niezgodność `regular` vs `untagged`', '`connected` (`up/up`)', 'Obecny, lecz `show endpoint` pusty', 'Dopasować `fvRsPathAtt` `mode` do tagowania NIC hosta']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host podpięty do Node 113 Eth1/5 pokazuje up/up, show vlan extended pokazuje vlan-101 na Eth1/5, a mimo to show endpoint vlan 101 jest pusty',
          causes: [
            'Niezgodność trybu enkapsulacji (`mode="regular"` na `EPG-WEB`, gdy host wysyła ramki nietagowane, lub `mode="untagged"`, gdy host wysyła tag `802.1Q` `101`).',
            'Ewentualnie włączono `LACP` na IPG wobec hosta bez LACP albo `lazy` immediacy opóźniło wdrożenie przy braku LLDP/CDP.'
          ],
          resolution: [
            'Porównaj `show interface eth1/5 switchport` (`Native`/`Access` vs `Trunk`) z konfiguracją NIC hosta i ustaw `instrImedcy="immediate"`.'
          ]
        },
        {
          symptom: 'Karta NIC na Node 111 Eth1/10 ma status up/up, show vlan extended nie ma wpisu dla vlan-103, a faultInst na EPG-DB jest pusty',
          causes: [
            '`fvRsPathAtt` dowiązano do `paths-111/pathep-[eth1/10]` zamiast `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` ALBO `instrImedcy="lazy"` czeka na rozwiązanie na nieaktywnym selektorze.'
          ],
          resolution: [
            'Potwierdź, że `fvRsPathAtt` `tDn` odpowiada `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` z `instrImedcy="immediate"` i że `SWP-LEAF-111-112` obejmuje `Node 111`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnozowanie czterech cichych awarii Link-Up w Pod 1',
        objectives: [
          'Odróżnić fizyczny stan `up/up` od faktycznego zaprogramowania VLAN w ASIC przez `show vlan extended`.',
          'Rozwiązać brakujący wpis puli VLAN, brak `fvRsDomAtt`, błędny selektor portu i niezgodność `regular`/`untagged`.'
        ],
        steps: [
          'Uruchom 5-poleceniowy zestaw diagnostyczny na `Node 111` i `Node 113` dla zasymulowanego milczącego hosta.',
          'Powiąż brak w `show vlan extended` z `moquery -c faultInst` i napraw przerwane ogniwo MIT.'
        ]
      },
      interviewQA: [
        {
          q: 'Gdy świeżo podłączony serwer w ACI ma link up/up i zieloną optykę, ale nie pinguje swojej bramy Bridge Domain, które polecenie CLI na leafie uruchomisz jako pierwsze i dlaczego?',
          a: 'B1-B2: Uruchom `show vlan extended` na przełączniku leaf, aby sprawdzić, czy docelowy VLAN enkapsulacji (`vlan-103`) i EPG zostały faktycznie zaprogramowane na tym porcie lub port-channelu. Szczegóły Senior: Ponieważ podniesienie L1 wymaga jedynie `SWP -> IFP -> IPG`, port wstaje do `up/up` nawet przy uszkodzonych `fvRsDomAtt`, `VP-PHYS-STATIC` czy `fvRsPathAtt`. `show vlan extended` od razu rozdziela przyczyny: brak `vlan-103` oznacza w 100% problem Access Policies/Domain/Pool/Path; obecność `vlan-103` kieruje od razu na tryb tagowania, `show endpoint` lub Kontrakty (`show zoning-rule`). Dopytanie: Które polecenie potwierdza właściwy port fizyczny? `show lldp neighbors` / `show cdp neighbors`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego show vlan extended może pokazywać vlan-101 na Node 113 Eth1/5, podczas gdy show endpoint vlan 101 pozostaje całkowicie pusty mimo wysyłania ARP przez serwer?',
          a: 'B1-B2: Najczęściej tryb enkapsulacji (`regular` tagowany vs `untagged`) w `fvRsPathAtt` nie pasuje do formatu ramek karty NIC serwera, więc leaf odrzuca każdy pakiet na wejściu. Szczegóły Senior: Przy `mode="regular"` `Node 113` oczekuje tagu `802.1Q 101` i po cichu odrzuca nietagowane ARP z `eth0` (lub odwrotnie — odrzuca ramki tagowane na porcie `untagged`). Inne przyczyny to `err-disable` (`bpduguard`/`mcp`), zawieszenie LACP (`S`) lub `Limit IP Learning to Subnet`. Dopytanie: Jak sprawdzić tryb portu bezpośrednio na leafie? `show interface eth1/5 switchport`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób instrImedcy="lazy" (on-demand) powoduje podstępne awarie „link up, zero ruchu” podczas provisioningu bare-metal?',
          a: 'B1-B2: W trybie `on-demand` leaf czeka na rozwiązanie LLDP/CDP/portu przed zapisem VLAN w sprzęcie, więc milczący serwer PXE lub host bez LLDP wysyła pakiety zanim VLAN zostanie zaprogramowany. Szczegóły Senior: Przy `instrImedcy="lazy"` Policy Element opóźnia alokację `PI/PD` VLAN i reguł TCAM aż do wykrycia sąsiada na `AEP-PROD-SERVERS`. EuroForge ustawia `instrImedcy="immediate"` na wszystkich statycznych dowiązaniach `fvRsPathAtt` dla bare-metal i firewalli. Dopytanie: Kiedy tryb `lazy` jest uzasadniony? W dużych domenach VMM (`VMM-DOM-VMWARE`) w celu oszczędności TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Potwierdziłeś, że Node 111 Eth1/10 jest up/up, show vlan extended pokazuje EPG-DB (vlan-103) i show endpoint vlan 103 uczy się MAC+IP serwera — a mimo to serwer nie osiąga EPG-APP (vlan-102). Gdzie szukasz dalej?',
          a: 'B1-B2: Skoro `show vlan extended` i `show endpoint` potwierdziły działanie Access Policy i lokalną naukę, usterka leży w polityce dzierżawcy — Kontraktach (`zoning-rule`), trasowaniu Bridge Domain albo egzekwowaniu VRF. Szczegóły Senior: Sprawdź: (1) `BD-DB-103` ma `unicast routing=on` i podsieć `10.103.1.1/24` w `VRF-PROD`; (2) `EPG-APP` konsumuje `CON-APP-TO-DB` dostarczany przez `EPG-DB` (`TCP/5432`) i `show zoning-rule` na `Node 111` ma aktywną regułę permit; (3) `VRF-PROD` (`Enforced`) nie wycina ruchu powrotnego z powodu jednostronnego filtra. Dopytanie: Które polecenie na leafie pokazuje odrzucenia kontraktów? `show logging ip access-list internal packet-log deny` lub `elam`.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 13. aci5d3-acc-fault-codes-f0467-f1426
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-fault-codes-f0467-f1426',
    {
      title: 'Декодування помилок Access Policy (F0467 invalid-path/VLAN відсутній, F0469 domain mismatch, F1426/vPC розбіжність, перевірки CAM/VLAN)',
      designBrief:
        'Розшифровуйте критичні помилки APIC Access Policy та розгортання EPG (F0467, F0469, F1426, F1296) і перевіряйте апаратне програмування CAM/VLAN безпосередньо на комутаторах Nexus 9000 CloudScale.',
      overview:
        'APIC перекладає розірвані залежності на детерміновані **обʼєкти помилок (`faultInst`)** та **дескриптори мережевих проблем (`fvNwIssues` / `nwissues`)**. Замість здогадок у меню GUI досвідчені інженери запитують `faultInst` безпосередньо за кодом — насамперед **`F0467`**, **`F0469`** і **`F1426`** — читають точний рядок `configIssues` (`invalid-path`, `encap-already-in-use`, `missing-target`, `domain-not-configured`, `vpc-mismatch`) та звіряють таблиці ASIC CAM/VLAN (`show vlan extended`, `vsh_lc`).',
      keyConcepts: [
        {
          term: 'Помилка F0467 (збій розгортання EPG / Static Path)',
          detail: 'Виникає на `fvRsPathAtt` або `fvAEPg` (`nwissues` / `configuration-failed`). Поле `descr` / `configIssues` розкриває точну причину: **`invalid-path`** (хибний `tDn` або видалений IPG), **`vlan-comp-not-deployed` / `invalid-vlan`** (`vlan-103` немає в `VP-PHYS-STATIC`), **`encap-already-in-use`** (інший EPG уже зайняв `vlan-103` на цьому leaf) або **`multiple-untagged-epg`** (два `native`/`untagged` на одному порту).'
        },
        {
          term: 'Помилка F0469 (невідповідність Домену / відсутній fvRsDomAtt)',
          detail: 'Виникає, коли `fvRsPathAtt` розгортає інкапсуляцію на порту, чиї AEP/Domain не збігаються з жодним `fvRsDomAtt` на EPG (напр., `EPG-DB` привʼязано до `IPG-VPC-SRV-LACP` [`PHYS-DOM-PROD`], але на `EPG-DB` забули `fvRsDomAtt` -> `PHYS-DOM-PROD`).'
        },
        {
          term: 'Помилка F1426 і збої консистентності vPC / Port-Channel',
          detail: '`F1426` (разом із супутніми `F1296` / `F0471` / `F1425`) сигналізує про **розбіжність конфігурації vPC або помилку розгортання збірки** між `Node 111` і `Node 112` — напр., різні швидкості/MTU/LACP чи перетин селектора лише на одному leaf.'
        },
        {
          term: 'Перевірки апаратного CAM і програмування VLAN на Leaf',
          detail: 'Навіть після зникнення `F0467`/`F0469` в APIC перевіряйте апаратну реалізацію на `Node 111` через `show vlan extended` (`PI` <-> `PD`), `show platform internal hal l2 port-vlan` (`vsh_lc` HAL) і `show system internal epm vlan`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Процес переходу від Fault у APIC до перевірки апаратури на Leaf',
          detail:
            'Послідовність тріажу (`APIC` -> `Node 111/112`):\n```\n  [APIC faultInst] -> F0467 / F0469 / F1426 -> Читаємо `descr` + `fvNwIssues.configIssues`\n         |\n         +--> invalid-path / missing-target  -> Перевірка tDn fvRsPathAtt проти IPG/Selector\n         +--> invalid-vlan / domain-mismatch -> Перевірка fvRsDomAtt + AEP + fvnsEncapBlk\n         +--> F1426 / vpc inconsistency      -> Перевірка симетрії SWP/IFP/IPG на 111 і 112\n         |\n  [Leaf ASIC Verify] -> `show vlan extended` + `show vpc consistency-parameters` + `vsh_lc`\n```'
        },
        {
          title: 'Читання рядків configIssues усередині fvNwIssues та l3extNwIssues',
          detail:
            'Один код `F0467` охоплює понад десяток причин відмови! Завжди переглядайте `descr` та `configIssues` (`moquery -c fvNwIssues` або `fvRsPathAtt` `state`/`stateQual`): наприклад, `stateQual="invalid-path"` одразу вказує на одрук у `tDn`, тоді як `encap-already-in-use` — на колізію VLAN на leaf.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: фільтруйте `moquery -c faultInst` за кодом і `lifecycle` (`raised` проти `soaking`/`retaining`), щоб розбирати активні помилки, а не історичні логи. Операційний ризик: усунення `encap-already-in-use` (`F0467`) видаленням *іншого* `fvRsPathAtt` без перевірки власника `vlan-103` покладе живий продакшен EPG.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: зафіксуйте `moquery -c fvRsPathAtt` і `moquery -c faultInst` до виправлення `F0467`/`F1426` на живих портах. Якщо корекція селектора або домену породила нові помилки, відкотіть останній змінений MO або відновіть `configSnapshot`.'
        }
      ],
      cliTitles: [
        'Запит точних першопричин F0467, F0469, F1426 та fvNwIssues через APIC moquery (Simulated evidence)',
        'Перевірка апаратного VLAN, консистентності vPC і CloudScale HAL CAM на Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c faultInst` виділяє точні описи `F0467`/`F0469`/`F1426` і `fvNwIssues.configIssues`; після виправлення звʼязку `fvRsPathAtt` переходить з `unformed` у `formed`, `lc` переходить у `soaking`/`cleared`, а `Node 111` `vsh_lc` HAL + `show vlan extended` підтверджують запис у CAM.',
      comparisonTable: {
        title: 'Розшифровка критичних кодів помилок ACI Access Policy',
        headers: ['Код помилки', 'MO / Сфера виникнення', 'Типові `configIssues` / Причина', 'Дія з усунення'],
        rows: [
          ['`F0467`', '`fvRsPathAtt` / `fvAEPg`', '`invalid-path`, `vlan-comp-not-deployed`, `encap-already-in-use`, `multiple-untagged-epg`', 'Перевірити `tDn` IPG/шляху, додати VLAN у пул, усунути конфлікт encap/native'],
          ['`F0469`', '`fvAEPg` / `fvRsPathAtt`', 'Невідповідність Домену (відсутній `fvRsDomAtt` або чужий домен на AEP)', 'Привʼязати однаковий `PHYS-DOM-PROD` до ОБОХ: `EPG` і `AEP`'],
          ['`F1426`', '`vpcIf` / `pcAggrIf`', 'Невідповідність політик vPC/Port-Channel або асиметрія між парними leaf', 'Вирівняти `SWP`/`IFP`/`IPG` селектори та підполітики на `Node 111` і `112`'],
          ['`F1296` / `F0471`', 'Розгортання `infra` / `eqpt`', 'Перетинний селектор портів або недійсний breakout / апаратна несумісність', 'Прибрати перетинний `infraPortBlk` або виправити швидкість/breakout']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC показує F0467 із configIssues="invalid-vlan" на EPG-DB попри наявність vlan-101..120 у VP-PHYS-STATIC',
          causes: [
            'Домен `physDomP` (`PHYS-DOM-PROD`), привʼязаний до `EPG-DB`, посилається на *інший* або порожній пул (`VP-TEST`), АБО `VP-PHYS-STATIC` має `allocMode="dynamic"` замість `static`.'
          ],
          resolution: [
            'Перевірте `moquery -c infraRsVlanNs -f \'infra.RsVlanNs.dn*"PHYS-DOM-PROD"\'` і впевніться, що ціль — `vlanns-[VP-PHYS-STATIC]-static` з `allocMode="static"`.'
          ]
        },
        {
          symptom: 'Node 111/112 генерують F1426 (розбіжність vPC) на Po1 після зміни профілю інтерфейсу Eth1/10',
          causes: [
            'Один leaf (`Node 111`) успадкував старий `IFP-LEAF-111` (`CDP OFF` або `access`), тоді як `Node 112` застосував `IFP-LEAF-111-112` (`IPG-VPC-SRV-LACP`).'
          ],
          resolution: [
            'Видаліть перетинний блок `Eth1/10` із `IFP-LEAF-111`, перевірте `show vpc consistency-parameters vpc 1` і підтвердьте зникнення `F1426`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розбір помилок F0467, F0469, F1426 і перевірка HAL CAM',
        objectives: [
          'Використовувати `moquery -c faultInst` і `fvNwIssues` для точної класифікації `F0467`, `F0469` та `F1426`.',
          'Звіряти зняття помилки в APIC із `show vlan extended` і `vsh_lc` HAL port-vlan на `Node 111`.'
        ],
        steps: [
          'Перегляньте поля `faultInst` і `fvRsPathAtt` `state`/`stateQual` на `APIC-ALPHA-01`.',
          'Перевірте `show vlan extended`, `show vpc consistency-parameters` та `vsh_lc` на `Node 111` після виправлення.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому при помилці F0467 на статичній привʼязці EPG недостатньо знати лише сам код "F0467", щоб зрозуміти, що виправляти?',
          a: 'B1-B2: `F0467` — це узагальнений код збою розгортання, що покриває багато різних причин; потрібно прочитати `descr` або `configIssues`, щоб побачити, чи проблема в хибному шляху, відсутньому VLAN у пулі, дублікаті VLAN чи другому untagged EPG. Деталі Senior: Запит `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` або `fvNwIssues` розкриває точні причини: `invalid-path`, `vlan-comp-not-deployed`, `encap-already-in-use`, `multiple-untagged-epg`. Уточнення: Яка властивість `fvRsPathAtt` підтверджує успішне розгортання? `state="formed"`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Розмежуйте помилку F0469 та помилку F0467 під час розгортання політики доступу.',
          a: 'B1-B2: `F0469` прямо вказує на невідповідність асоціації Домену (відсутній `fvRsDomAtt` або домен не привʼязаний до AEP порту), тоді як `F0467` стосується шляху, пулу VLAN та конфліктів інкапсуляції. Деталі Senior: Якщо `EPG-DB` привʼязує `IPG-VPC-SRV-LACP` (`PHYS-DOM-PROD`), але забули додати `fvRsDomAtt` -> `PHYS-DOM-PROD` на `EPG-DB`, APIC піднімає `F0469` (`domain-not-configured`), бо жоден спільний домен не авторизує цей шлях. Уточнення: Чи можуть `F0467` і `F0469` бути на одному EPG одночасно? Так, на різних проблемних шляхах.',
          difficulty: 'Intermediate'
        },
        {
          q: 'На що вказує помилка F1426 на vPC-парі (Node 111 / Node 112) і як довести, що апаратні таблиці CAM/VLAN справді зійшлися?',
          a: 'B1-B2: `F1426` сигналізує про розбіжність політик vPC/port-channel або збій розгортання збірки між парою leaf; збіжність доводять `show vpc consistency-parameters`, `show vlan extended` і перевірка leaf HAL. Деталі Senior: `F1426` виникає при розходженні параметрів Type-1 між `Node 111` і `Node 112`. Після вирівнювання перевірте `success` у `show vpc consistency-parameters`, наявність `PI/PD` VLAN на `Po<id>` ОБОХ вузлів у `show vlan extended` і `vsh_lc -c "show platform internal hal l2 port-vlan"`. Уточнення: Яке значення `lc` у `faultInst` означає, що помилка вже усунута й згасає? `soaking` або `retaining`.',
          difficulty: 'Senior'
        },
        {
          q: 'Ви усуваєте помилку F0467 encap-already-in-use на Node 111 увімкненням port-local області VLAN (l2IfPol vlanScope=portlocal) на спільному серверному IPG. Які побічні ефекти це спричинить?',
          a: 'B1-B2: Глобальне ввімкнення `portlocal` на спільному IPG множить споживання внутрішніх VLAN комутатора і ускладнює діагностику на всіх портах із цим IPG. Деталі Senior: При `vlanScope=global` `vlan-103` займає ОДИН `PI/PD` VLAN на весь leaf. `portlocal` виділяє окремий внутрішній `PD` VLAN *на кожен порт і VLAN*, швидко вичерпуючи ліміт (~`4K` внутрішніх VLAN разом із BD/L3Out), та ламає очікування єдиного VLAN. Залишайте `global`, а `portlocal` застосовуйте лише на ізольованих прикордонних IPG. Уточнення: Чи може один порт vPC мати `portlocal`, а другий — `global`? Ні — це викличе `F1426`.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Dekodowanie błędów Access Policy (F0467 invalid-path/brak VLAN, F0469 domain mismatch, F1426/niespójność vPC, sprawdzenia CAM/VLAN)',
      designBrief:
        'Dekoduj krytyczne błędy APIC Access Policy oraz wdrażania EPG (F0467, F0469, F1426, F1296) i weryfikuj sprzętowe programowanie CAM/VLAN bezpośrednio na przełącznikach Nexus 9000 CloudScale.',
      overview:
        'APIC przekłada przerwane zależności na deterministyczne **obiekty błędów (`faultInst`)** i **deskryptory problemów sieciowych (`fvNwIssues` / `nwissues`)**. Zamiast zgadywać w menu GUI, starsi inżynierowie odpytują `faultInst` bezpośrednio po kodzie — zwłaszcza **`F0467`**, **`F0469`** i **`F1426`** — czytają dokładny ciąg `configIssues` (`invalid-path`, `encap-already-in-use`, `missing-target`, `domain-not-configured`, `vpc-mismatch`) i sprawdzają tablice CAM/VLAN w układzie ASIC (`show vlan extended`, `vsh_lc`).',
      keyConcepts: [
        {
          term: 'Błąd F0467 (awaria wdrożenia EPG / Static Path)',
          detail: 'Podnoszony na `fvRsPathAtt` lub `fvAEPg` (`nwissues` / `configuration-failed`). Pole `descr` / `configIssues` wskazuje dokładną przyczynę: **`invalid-path`** (błędny `tDn` lub usunięty IPG), **`vlan-comp-not-deployed` / `invalid-vlan`** (`vlan-103` brak w `VP-PHYS-STATIC`), **`encap-already-in-use`** (inny EPG zajął już `vlan-103` na tym leafie) albo **`multiple-untagged-epg`** (dwa `native`/`untagged` na jednym porcie).'
        },
        {
          term: 'Błąd F0469 (niezgodność domeny / brak fvRsDomAtt)',
          detail: 'Występuje, gdy `fvRsPathAtt` wdraża enkapsulację na porcie, którego AEP/Domain nie pasuje do żadnego `fvRsDomAtt` na EPG (np. `EPG-DB` wskazuje `IPG-VPC-SRV-LACP` [`PHYS-DOM-PROD`], lecz na `EPG-DB` brakuje `fvRsDomAtt` -> `PHYS-DOM-PROD`).'
        },
        {
          term: 'Błąd F1426 i usterki spójności vPC / Port-Channel',
          detail: '`F1426` (wraz z pokrewnymi `F1296` / `F0471` / `F1425`) sygnalizuje **niespójność konfiguracji vPC lub błąd wdrożenia wiązki** między `Node 111` a `Node 112` — np. rozbieżne prędkości/MTU/LACP lub nakładający się selektor tylko na jednym leafie.'
        },
        {
          term: 'Sprawdzenia sprzętowe CAM i programowania VLAN na Leaf',
          detail: 'Nawet po wyczyszczeniu `F0467`/`F0469` w APIC zweryfikuj realizację sprzętową na `Node 111` poprzez `show vlan extended` (`PI` <-> `PD`), `show platform internal hal l2 port-vlan` (`vsh_lc` HAL) oraz `show system internal epm vlan`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ pracy od błędu APIC do weryfikacji sprzętu na Leaf',
          detail:
            'Sekwencja analizy (`APIC` -> `Node 111/112`):\n```\n  [APIC faultInst] -> F0467 / F0469 / F1426 -> Odczyt `descr` + `fvNwIssues.configIssues`\n         |\n         +--> invalid-path / missing-target  -> Sprawdzenie tDn fvRsPathAtt vs IPG/Selector\n         +--> invalid-vlan / domain-mismatch -> Sprawdzenie fvRsDomAtt + AEP + fvnsEncapBlk\n         +--> F1426 / vpc inconsistency      -> Sprawdzenie symetrii SWP/IFP/IPG na 111 i 112\n         |\n  [Leaf ASIC Verify] -> `show vlan extended` + `show vpc consistency-parameters` + `vsh_lc`\n```'
        },
        {
          title: 'Odczytywanie ciągów configIssues wewnątrz fvNwIssues i l3extNwIssues',
          detail:
            'Jeden kod `F0467` obejmuje kilkanaście różnych przyczyn awarii! Zawsze sprawdzaj `descr` i `configIssues` (`moquery -c fvNwIssues` lub `fvRsPathAtt` `state`/`stateQual`): np. `stateQual="invalid-path"` od razu wskazuje literówkę w `tDn`, natomiast `encap-already-in-use` wskazuje kolizję VLAN na leafie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: filtruj `moquery -c faultInst` zarówno po kodzie, jak i po `lifecycle` (`raised` vs `soaking`/`retaining`), aby badać aktywne błędy zamiast wpisów historycznych. Ryzyko operacyjne: naprawianie `encap-already-in-use` (`F0467`) przez usunięcie *drugiego* `fvRsPathAtt` bez sprawdzenia prawowitego właściciela `vlan-103` wyłączy żywy produkcyjny EPG.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: zapisz `moquery -c fvRsPathAtt` i `moquery -c faultInst` przed usuwaniem `F0467`/`F1426` na żywych portach. Jeśli korekta selektora lub domeny wywoła nowe błędy, cofnij ostatni zmodyfikowany MO albo przywróć `configSnapshot`.'
        }
      ],
      cliTitles: [
        'Odpytywanie dokładnych przyczyn źródłowych F0467, F0469, F1426 i fvNwIssues przez APIC moquery (Simulated evidence)',
        'Weryfikacja sprzętowego VLAN, spójności vPC i CloudScale HAL CAM na Node 111 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery -c faultInst` wyodrębnia dokładne opisy `F0467`/`F0469`/`F1426` oraz `fvNwIssues.configIssues`; po naprawie dowiązania `fvRsPathAtt` przechodzi z `unformed` do `formed`, `lc` przechodzi w `soaking`/`cleared`, a `Node 111` `vsh_lc` HAL + `show vlan extended` potwierdzają zapis w CAM.',
      comparisonTable: {
        title: 'Dekoder krytycznych kodów błędów ACI Access Policy',
        headers: ['Kod błędu', 'MO / Zakres wywołania', 'Typowe `configIssues` / Przyczyna', 'Działanie naprawcze'],
        rows: [
          ['`F0467`', '`fvRsPathAtt` / `fvAEPg`', '`invalid-path`, `vlan-comp-not-deployed`, `encap-already-in-use`, `multiple-untagged-epg`', 'Sprawdzić `tDn` IPG/ścieżki, dodać VLAN do puli, usunąć kolizję encap/native'],
          ['`F0469`', '`fvAEPg` / `fvRsPathAtt`', 'Niezgodność domeny (brak `fvRsDomAtt` lub zła domena na AEP)', 'Podpiąć ten sam `PHYS-DOM-PROD` do OBU: `EPG` i `AEP`'],
          ['`F1426`', '`vpcIf` / `pcAggrIf`', 'Niezgodność polityk vPC/Port-Channel lub asymetria między sparowanymi leafami', 'Wyrównać selektory `SWP`/`IFP`/`IPG` i podpolityki na `Node 111` i `112`'],
          ['`F1296` / `F0471`', 'Wdrożenie `infra` / `eqpt`', 'Nakładający się selektor portów lub błędny breakout / niezgodność sprzętowa', 'Usunąć nakładający się `infraPortBlk` lub poprawić prędkość/breakout']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC zgłasza F0467 z configIssues="invalid-vlan" na EPG-DB mimo że VP-PHYS-STATIC zawiera vlan-101..120',
          causes: [
            'Domena `physDomP` (`PHYS-DOM-PROD`) podpięta do `EPG-DB` wskazuje na *inną* lub pustą pulę (`VP-TEST`), ALBO `VP-PHYS-STATIC` ma `allocMode="dynamic"` zamiast `static`.'
          ],
          resolution: [
            'Sprawdź `moquery -c infraRsVlanNs -f \'infra.RsVlanNs.dn*"PHYS-DOM-PROD"\'` i upewnij się, że wskazuje `vlanns-[VP-PHYS-STATIC]-static` z `allocMode="static"`.'
          ]
        },
        {
          symptom: 'Node 111/112 zgłaszają F1426 niespójności vPC na Po1 po zmianie profilu interfejsu Eth1/10',
          causes: [
            'Jeden leaf (`Node 111`) odziedziczył stary `IFP-LEAF-111` (`CDP OFF` lub `access`), podczas gdy `Node 112` zastosował `IFP-LEAF-111-112` (`IPG-VPC-SRV-LACP`).'
          ],
          resolution: [
            'Usuń nakładający się blok `Eth1/10` z `IFP-LEAF-111`, sprawdź `show vpc consistency-parameters vpc 1` i potwierdź ustąpienie `F1426`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza błędów F0467, F0469, F1426 oraz weryfikacja HAL CAM',
        objectives: [
          'Wykorzystać `moquery -c faultInst` i `fvNwIssues` do jednoznacznej klasyfikacji `F0467`, `F0469` i `F1426`.',
          'Zweryfikować ustąpienie błędu w APIC za pomocą `show vlan extended` i `vsh_lc` HAL port-vlan na `Node 111`.'
        ],
        steps: [
          'Zbadaj pola `faultInst` oraz `fvRsPathAtt` `state`/`stateQual` na `APIC-ALPHA-01`.',
          'Sprawdź `show vlan extended`, `show vpc consistency-parameters` oraz `vsh_lc` na `Node 111` po naprawie.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przy błędzie F0467 na statycznym dowiązaniu EPG sam kod "F0467" nie wystarcza, by wiedzieć co naprawić?',
          a: 'B1-B2: `F0467` to ogólny kod błędu wdrożenia obejmujący wiele różnych przyczyn; należy przeczytać `descr` lub `configIssues`, aby sprawdzić, czy chodzi o błędną ścieżkę, brakujący VLAN w puli, duplikat VLAN czy drugi untagged EPG. Szczegóły Senior: Zapytanie `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` lub `fvNwIssues` ujawnia dokładne kwalifikatory: `invalid-path`, `vlan-comp-not-deployed`, `encap-already-in-use`, `multiple-untagged-epg`. Dopytanie: Jaka właściwość `fvRsPathAtt` potwierdza udane wdrożenie? `state="formed"`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Odróżnij błąd F0469 od błędu F0467 podczas wdrażania polityki dostępu.',
          a: 'B1-B2: `F0469` wskazuje konkretnie na niezgodność powiązania domeny (brak `fvRsDomAtt` lub domena niepodpięta pod AEP portu), natomiast `F0467` obejmuje ścieżki, pule VLAN i kolizje enkapsulacji. Szczegóły Senior: Gdy `EPG-DB` wiąże `IPG-VPC-SRV-LACP` (`PHYS-DOM-PROD`), ale pominięto `fvRsDomAtt` -> `PHYS-DOM-PROD` na `EPG-DB`, APIC zgłasza `F0469` (`domain-not-configured`), bo żadna wspólna domena nie autoryzuje ścieżki. Dopytanie: Czy `F0467` i `F0469` mogą wystąpić równocześnie na tym samym EPG? Tak, na różnych błędnych ścieżkach.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co oznacza błąd F1426 na parze vPC (Node 111 / Node 112) i jak udowodnić, że sprzętowe tablice CAM/VLAN rzeczywiście się zeszły?',
          a: 'B1-B2: `F1426` sygnalizuje niespójność polityk vPC/port-channel lub błąd wdrożenia wiązki na parze leafów; zbieżność potwierdza `show vpc consistency-parameters`, `show vlan extended` i weryfikacja leaf HAL. Szczegóły Senior: `F1426` pojawia się przy rozjechaniu parametrów Type-1 między `Node 111` a `Node 112`. Po wyrównaniu sprawdź `success` w `show vpc consistency-parameters`, obecność `PI/PD` VLAN na `Po<id>` OBU węzłów w `show vlan extended` oraz `vsh_lc -c "show platform internal hal l2 port-vlan"`. Dopytanie: Która wartość `lc` w `faultInst` oznacza, że błąd ustąpił i wygasa? `soaking` lub `retaining`.',
          difficulty: 'Senior'
        },
        {
          q: 'Rozwiązujesz błąd F0467 encap-already-in-use na Node 111 przez włączenie zasięgu port-local VLAN (l2IfPol vlanScope=portlocal) na współdzielonym IPG serwerowym. Jakie skutki uboczne to wywoła?',
          a: 'B1-B2: Włączenie `portlocal` na współdzielonym IPG zwielokrotnia zużycie wewnętrznych VLAN przełącznika i komplikuje diagnostykę na każdym porcie z tym IPG. Szczegóły Senior: Przy `vlanScope=global` `vlan-103` zajmuje JEDEN `PI/PD` VLAN na cały leaf. `portlocal` alokuje osobny wewnętrzny `PD` VLAN *na każdy port i VLAN*, szybko wyczerpując limit (~`4K` wewnętrznych VLAN współdzielonych z BD/L3Out) i burząc spójność vPC. Zostaw `global`, a `portlocal` stosuj wyłącznie na odizolowanych IPG translacji brzegowej. Dopytanie: Czy jeden port vPC może używać `portlocal`, a drugi `global`? Nie — to wywoła `F1426`.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );

  // =========================================================================
  // 14. aci5d3-acc-operational-risk-rollback
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-acc-operational-risk-rollback',
    {
      title: 'Ризики рефакторингу Access Policy (редагування спільних IPG/AEP наживо), радіус збоїв Leaf-портів і Snapshot Rollback',
      designBrief:
        'Запобігайте загальнофабричним аваріям під час рефакторингу Access Policy, оцінюючи радіус ураження спільних IPG/AEP/Domain, застосовуючи шаблон Clone-and-Migrate та виконуючи детермінований відкат через APIC Configuration Snapshot.',
      overview:
        'У Cisco ACI **перевикористання обʼєктів — палиця з двома кінцями**: підключення 40 портів до `IPG-ACC-SINGLE`, 200 портів до `AEP-PROD-SERVERS` чи 20 vPC до `POL-LACP-ACTIVE` прискорює старт, але означає, що єдина необережна правка наживо здатна покласти половину `DC-ALPHA` одним комітом REST! Досвідчені інженери ACI спершу запускають аудит залежностей радіуса ураження, використовують **Clone-and-Migrate** для ризикових змін IPG/політик і якорять кожне вікно змін **APIC Configuration Snapshot (`configExportP`)**.',
      keyConcepts: [
        {
          term: 'Радіус ураження живих правок спільних обʼєктів',
          detail: 'Зміна `fabricHIfPol` (`speed`/`FEC`), `lacpLagPol`, `cdpIfPol` або `lldpIfPol` у спільному IPG **одночасно перезапускає всі порти на всіх leaf, які на нього посилаються**. Ще гірше: зняття `PHYS-DOM-PROD` з `AEP-PROD-SERVERS` або правка меж `VP-PHYS-STATIC` миттєво скидає всі VLAN на `Node 111..114`!'
        },
        {
          term: 'Пастка перейменування / видалення IPG',
          detail: 'У MIT APIC Distinguished Name (`uni/infra/funcprof/accbundle-IPG-VPC-SRV-LACP`) і є ідентифікатором IPG. Перейменування або видалення+створення `IPG-VPC-SRV-LACP` ламає кожен `fvRsPathAtt`, що вказує на `pathep-[IPG-VPC-SRV-LACP]` (`F0467` `invalid-path`), і розриває живий vPC.'
        },
        {
          term: 'Безпечний шаблон рефакторингу: Clone-and-Migrate',
          detail: 'Щоб оновити підполітики (напр., `POL-STORM-5PCT-DROP`, `25G FEC` або `LACP fast`) без масового збою: (1) клонуйте `IPG-ACC-SINGLE` -> `IPG-ACC-SINGLE-V2`; (2) переведіть **один канарковий порт** (`Node 113 Eth1/5`) і спостерігайте 24 год; (3) мігруйте решту партіями.'
        },
        {
          term: 'APIC Configuration Snapshots (configSnapshot / configRollback)',
          detail: 'Перед будь-яким рефакторингом Access Policy запустіть **APIC Configuration Snapshot** (`configExportP` / `Admin > Config Rollbacks` -> `Take Snapshot`). На відміну від ручного скасування в GUI, `configRollback` атомарно відновлює стан MIT (Access + Tenant).'
        }
      ],
      architectureDetails: [
        {
          title: 'Ієрархія радіуса ураження та процес рефакторингу Clone-and-Migrate',
          detail:
            'Піраміда ризику змін Access Policy (`DC-ALPHA`):\n```\n  [КРИТИЧНИЙ РАДІУС]   VP-PHYS-STATIC / PHYS-DOM-PROD / AEP-PROD-SERVERS / fabricExplicitGEp\n                        (1 правка = десятки/сотні портів на Node 111..116)\n  [ВИСОКИЙ РАДІУС]      Спільні підполітики (POL-LACP-ACTIVE, POL-LINK-25G) і спільний IPG-ACC-SINGLE\n                        (1 правка = усі залежні порти перезапускаються одночасно!)\n  [ОБМЕЖЕНИЙ РАДІУС]    Клонований IPG-V2 + одиночний IFS-* + один EPG fvRsPathAtt\n                        (Безпечна канаркова міграція та миттєвий відкат 1 порту)\n```'
        },
        {
          title: 'Аудит споживачів перед зміною будь-якого спільного обʼєкта',
          detail:
            'Перед редагуванням БУДЬ-ЯКОЇ політики в `uni/infra` запитайте її зворотні посилання (`Rt*` MO — `infraRtAccBaseGrp` на IPG, `infraRtAttEntP` на AEP, `infraRtLacpPol` на LACP, `fvRtDomAtt` на Domain). APIC підтримує `Rt*` автоматично, миттєво показуючи повний список залежних портів і EPG до коміту!'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail:
            'Передумови: виконайте аудит `Rt*` (`moquery -c infraRt*`), створіть іменований APIC `configSnapshot` (`pre-acc-refactor-YYYYMMDD`) і погодьте вікно робіт навіть для «дрібних» правок. Операційний ризик: видалення AEP, звуження активного `fvnsEncapBlk` або редагування `POL-LACP-ACTIVE` наживо викликає масові блекаути на leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкат: залишайте оригінальний `IPG-ACC-SINGLE` недоторканим під час Clone-and-Migrate, щоб відкат канаркового порту зводився до переключення одного селектора назад. Для мульти-обʼєктних інцидентів виконайте `configRollback` до `pre-acc-refactor-YYYYMMDD` і перевірте `faultInst`, `show vpc extended` і `show vlan extended`.'
        }
      ],
      cliTitles: [
        'Аудит споживачів радіуса ураження через зворотні вказівники APIC Rt* (Simulated evidence)',
        'Запуск передзмінного APIC Configuration Snapshot через REST API (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): запити `infraRt*` та `fvRtDomAtt` перелічують 100% залежних селекторів, IPG та EPG до внесення правок; `configExportP` зберігає атомарний знімок APIC; Clone-and-Migrate переводить канарковий `Node 113 Eth1/5` на `IPG-ACC-SINGLE-V2` без жодного впливу на сусідні порти.',
      comparisonTable: {
        title: 'Порівняння стратегій рефакторингу Access Policy в ACI',
        headers: ['Підхід', 'Радіус ураження', 'Вплив перезапуску портів', 'Швидкість і безпека відкату'],
        rows: [
          ['Жива правка спільного IPG/AEP на місці', 'На весь Pod/фабрику серед усіх споживачів', 'Усі залежні порти падають одночасно', 'Повільне ручне скасування або глобальний відкат знімка'],
          ['Clone-and-Migrate (`IPG-*-V2`)', 'Суворо 1 канарковий порт/хост за раз', 'Ізольовано лише цільовим канарковим портом', 'Миттєвий відкат 1 селектора назад на незмінений IPG'],
          ['APIC `configSnapshot` + `configRollback`', 'Атомарне відновлення всього піддерева MIT', 'Перезбігаються лише змінені обʼєкти', 'Обовʼязковий страхувальний якір перед кожним вікном змін']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зміна LLDP або CDP усередині спільного IPG спричинила короткочасні дропи чи переузгодження на 30 серверах',
          causes: [
            'Інженер відредагував живий спільний IPG (або спільний `POL-LLDP-ON`) на місці замість клонування `-V2` та тесту на канарковому порту.'
          ],
          resolution: [
            'Негайно поверніть попередню підполітику (або виконайте `configRollback`), а наступні переходи проводьте виключно через Clone-and-Migrate.'
          ]
        },
        {
          symptom: 'Перейменування IPG (видалення IPG-OLD і створення IPG-NEW) залишило 6 EPG із помилками F0467 invalid-path',
          causes: [
            'Тенантські `fvRsPathAtt` досі посилаються на `pathep-[IPG-OLD]`, бо в APIC імʼя IPG є незмінним ключем шляху.'
          ],
          resolution: [
            'Попередньо створіть `fvRsPathAtt` на `IPG-NEW` (або відновіть зі знімка) та чисто видаліть застарілі привʼязки `IPG-OLD`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Передзмінний аудит споживачів, якір Snapshot і Clone-and-Migrate рефакторинг',
        objectives: [
          'Виконувати зворотний аудит `infraRt*` / `fvRtDomAtt` для точного підрахунку радіуса ураження перед правкою.',
          'Зняти APIC `configSnapshot`, клонувати `IPG-ACC-SINGLE` -> `IPG-ACC-SINGLE-V2` і безпечно мігрувати канарковий `Node 113 Eth1/5`.'
        ],
        steps: [
          'Запустіть `configExportP` (`snapshot="true"`) на `APIC-ALPHA-01` і переконайтеся, що знімок видно в `Admin > Config Rollbacks`.',
          'Виконайте `moquery -c infraRtAccBaseGrp` для `IPG-ACC-SINGLE` і мігруйте лише `IFS-APP-ACC-05` на `IPG-ACC-SINGLE-V2`, перевіряючи стабільність інших портів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому редагування, здавалося б, дрібного параметра на кшталт CDP або Storm-Control усередині спільного IPG здатне покласти кілька стійок в ACI?',
          a: 'B1-B2: Кожен селектор порту, що вказує на цей спільний IPG, успадковує зміну одночасно, тож правка наживо синхронно переконфігуровує всі залежні порти одразу. Деталі Senior: Зміна `fabricHIfPol` (`FEC`/`auto-neg`), `lacpLagPol` або `l2IfPol` усередині `IPG-ACC-SINGLE` чи `POL-LACP-ACTIVE` змушує `Node 111..114` негайно переініціалізувати інтерфейси. Завжди спершу перевіряйте `moquery -c infraRtAccBaseGrp` / `infraRtLacpPol` і застосовуйте Clone-and-Migrate (`IPG-*-V2`) на канарковому порту. Уточнення: Чи зупиняє APIC GUI таку правку попередженням? Недостатньо жорстко — перевірка `Rt*` MO є обовʼязком інженера.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як знайти кожен Switch/Interface Selector, IPG або EPG, що залежить від обʼєкта політики, ДО його редагування чи видалення?',
          a: 'B1-B2: Запитайте вбудовані зворотні вказівники APIC (`Rt*` Managed Objects) через `moquery` (або вкладку `Show Usage` у GUI), щоб побачити кожного споживача. Деталі Senior: APIC автоматично веде зворотні обʼєкти: `infraRtAccBaseGrp` під IPG показує всі `infraHPortS`; `infraRtAttEntP` під AEP — усі IPG; `fvRtDomAtt` під `PHYS-DOM-PROD` — усі привʼязані EPG; `infraRtLacpPol` — усі IPG, що використовують політику LACP. Уточнення: Який MO показує всі статичні привʼязки EPG на `IPG-VPC-SRV-LACP`? `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть шаблон Clone-and-Migrate для оновлення таймерів LACP або параметрів FEC на продакшен-серверах без масового збою.',
          a: 'B1-B2: Клонуйте живий IPG або підполітику у версію `-V2`, мігруйте один низькоризиковий канарковий порт для перевірки та розгортайте по черзі, залишаючи оригінальний IPG незмінним для миттєвого відкату. Деталі Senior: Оригінальний `IPG-ACC-SINGLE` лишається недоторканим для 39 серверів, поки `IFS-APP-ACC-05` (`Node 113 Eth1/5`) перевіряє `IPG-ACC-SINGLE-V2`. Якщо виникне збій, повернення 1 селектора займає 3 секунди. Уточнення: Чому Clone-and-Migrate для назви vPC IPG складніший? Бо `fvRsPathAtt` привʼязаний до самої назви vPC IPG (`pathep-[IPG-VPC-SRV-LACP]`), тому для vPC краще клонувати *підполітику* всередині унікального IPG цього хоста.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо інженер випадково видалив AEP-PROD-SERVERS або звузив VP-PHYS-STATIC у робочий час, як поводиться відкат через APIC Configuration Snapshot і які перевірки після відкату обовʼязкові?',
          a: 'B1-B2: Запуск `configRollback` до передзмінного знімка APIC атомарно відновлює видалені AEP/VLAN Pool та привʼязки тенантів, після чого необхідно перевірити очищення помилок, підняття vPC і відновлення таблиць VLAN/endpoint. Деталі Senior: `configRollback` програє різницю MIT проти `configExportP` (`snapshot="true"`), відтворюючи `AEP-PROD-SERVERS`, `infraRsDomP` і `VP-PHYS-STATIC`, а потім спускає `PI/PD` VLAN (`101-120`) на `Node 111..114`. Обовʼязково перевірте: (1) у `faultInst` зникають `F0467`/`F0469`/`F1426`, (2) `show vpc extended` показує всі `Po` `up`, (3) `show vlan extended` відновив `101-120`, (4) `show endpoint` знову вивчив ключові хости (`EPG-DB`, `FW-ALPHA-HA`). Уточнення: Чи варто вивантажувати знімки також на зовнішній SCP/SFTP-сервер? Так — на випадок втрати кворуму APIC.',
          difficulty: 'Architecture Defense'
        }
      ]
    },
    {
      title: 'Zagrożenia refaktoryzacji Access Policy (edycja współdzielonych IPG/AEP na żywo), promień awarii portów Leaf i Snapshot Rollback',
      designBrief:
        'Zapobiegaj ogólnofabrycznym awariom podczas refaktoryzacji Access Policy poprzez kwantyfikację promienia rażenia współdzielonych IPG/AEP/Domain, stosowanie wzorca Clone-and-Migrate i deterministyczne wycofanie przez APIC Configuration Snapshot.',
      overview:
        'W Cisco ACI **wielokrotne użycie obiektów to broń obosieczna**: podpięcie 40 portów do `IPG-ACC-SINGLE`, 200 portów do `AEP-PROD-SERVERS` czy 20 vPC do `POL-LACP-ACTIVE` przyspiesza wdrożenie, ale sprawia, że jedna nieostrożna edycja na żywo potrafi wyłączyć połowę `DC-ALPHA` jednym commitem REST! Starsi inżynierowie ACI najpierw uruchamiają audyt zależności promienia rażenia, stosują **Clone-and-Migrate** przy ryzykownych zmianach IPG/polityk oraz kotwiczą każde okno zmian w **APIC Configuration Snapshot (`configExportP`)**.',
      keyConcepts: [
        {
          term: 'Promień rażenia edycji współdzielonych obiektów na żywo',
          detail: 'Zmiana `fabricHIfPol` (`speed`/`FEC`), `lacpLagPol`, `cdpIfPol` lub `lldpIfPol` we współdzielonym IPG **klapie lub renegocjuje wszystkie odwołujące się porty na wszystkich leafach naraz**. Co gorsza, usunięcie `PHYS-DOM-PROD` z `AEP-PROD-SERVERS` albo zmiana granic `VP-PHYS-STATIC` natychmiast zdejmuje wszystkie sieci VLAN na `Node 111..114`!'
        },
        {
          term: 'Pułapka zmiany nazwy / usunięcia IPG',
          detail: 'W MIT APIC Distinguished Name (`uni/infra/funcprof/accbundle-IPG-VPC-SRV-LACP`) jest tożsamością IPG. Zmiana nazwy lub usunięcie+ponowne utworzenie `IPG-VPC-SRV-LACP` zrywa każdy `fvRsPathAtt` wskazujący na `pathep-[IPG-VPC-SRV-LACP]` (`F0467` `invalid-path`) i przerywa żywy vPC.'
        },
        {
          term: 'Bezpieczny wzorzec refaktoryzacji: Clone-and-Migrate',
          detail: 'Aby zaktualizować podpolityki (np. `POL-STORM-5PCT-DROP`, `25G FEC` lub `LACP fast`) bez masowej przerwy: (1) sklonuj `IPG-ACC-SINGLE` -> `IPG-ACC-SINGLE-V2`; (2) zmigruj **jeden port kanarkowy** (`Node 113 Eth1/5`) i obserwuj 24h; (3) migruj resztę partiami.'
        },
        {
          term: 'APIC Configuration Snapshots (configSnapshot / configRollback)',
          detail: 'Przed każdą refaktoryzacją Access Policy wykonaj na żądanie **APIC Configuration Snapshot** (`configExportP` / `Admin > Config Rollbacks` -> `Take Snapshot`). W przeciwieństwie do ręcznego cofania w GUI, `configRollback` atomowo przywraca dokładnie zapisany stan MIT (Access + Tenant).'
        }
      ],
      architectureDetails: [
        {
          title: 'Hierarchia promienia rażenia i przepływ refaktoryzacji Clone-and-Migrate',
          detail:
            'Piramida ryzyka zmian Access Policy (`DC-ALPHA`):\n```\n  [KRYTYCZNY PROMIEŃ]   VP-PHYS-STATIC / PHYS-DOM-PROD / AEP-PROD-SERVERS / fabricExplicitGEp\n                        (1 edycja = dziesiątki/setki portów na Node 111..116)\n  [WYSOKI PROMIEŃ]      Współdzielone podpolityki (POL-LACP-ACTIVE, POL-LINK-25G) i IPG-ACC-SINGLE\n                        (1 edycja = wszystkie zależne porty klapią równocześnie!)\n  [OGRANICZONY PROMIEŃ] Sklonowane IPG-V2 + pojedynczy IFS-* + jeden EPG fvRsPathAtt\n                        (Bezpieczna migracja kanarkowa i natychmiastowe cofnięcie 1 portu)\n```'
        },
        {
          title: 'Audyt konsumentów przed edycją dowolnego obiektu współdzielonego',
          detail:
            'Przed modyfikacją JAKIEJKOLWIEK polityki pod `uni/infra` odpytaj jej referencje zwrotne (`Rt*` MO — `infraRtAccBaseGrp` na IPG, `infraRtAttEntP` na AEP, `infraRtLacpPol` na LACP, `fvRtDomAtt` na Domain). APIC utrzymuje `Rt*` automatycznie, wypisując pełną listę zależnych portów i EPG w dwie sekundy przed commitem!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail:
            'Warunki wstępne: wykonaj audyt `Rt*` (`moquery -c infraRt*`), utwórz nazwany APIC `configSnapshot` (`pre-acc-refactor-YYYYMMDD`) i zarezerwuj okno serwisowe nawet dla „drobnych” poprawek podpolityk. Ryzyko operacyjne: usunięcie AEP, zawężenie aktywnego `fvnsEncapBlk` lub edycja `POL-LACP-ACTIVE` na żywo powoduje masowe przerwy na leafach.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wycofanie: pozostaw oryginalne `IPG-ACC-SINGLE` nietknięte podczas Clone-and-Migrate, aby cofnięcie portu kanarkowego polegało na przestawieniu jednego selektora z powrotem. Przy awarii wieloobiektowej wykonaj `configRollback` do `pre-acc-refactor-YYYYMMDD` i zweryfikuj `faultInst`, `show vpc extended` oraz `show vlan extended`.'
        }
      ],
      cliTitles: [
        'Audyt konsumentów promienia rażenia przez zapytania zwrotne APIC Rt* (Simulated evidence)',
        'Wyzwolenie przedzmianowego APIC Configuration Snapshot przez REST API (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zapytania `infraRt*` i `fvRtDomAtt` wymieniają 100% podległych selektorów, IPG i EPG przed edycją; `configExportP` zapisuje atomową migawkę APIC; Clone-and-Migrate przenosi kanarkowy `Node 113 Eth1/5` na `IPG-ACC-SINGLE-V2` przy zerowym wpływie na sąsiednie porty.',
      comparisonTable: {
        title: 'Porównanie strategii refaktoryzacji Access Policy w ACI',
        headers: ['Podejście', 'Promień rażenia', 'Wpływ przełączenia portów', 'Szybkość i bezpieczeństwo wycofania'],
        rows: [
          ['Edycja współdzielonego IPG/AEP na żywo', 'Na cały Pod/fabrykę wśród wszystkich konsumentów', 'Wszystkie zależne porty klapią naraz', 'Powolne ręczne cofanie lub globalny rollback migawki'],
          ['Clone-and-Migrate (`IPG-*-V2`)', 'Ściśle 1 port/host kanarkowy naraz', 'Odizolowany wyłącznie do portu kanarkowego', 'Natychmiastowe cofnięcie 1 selektora do nietkniętego IPG'],
          ['APIC `configSnapshot` + `configRollback`', 'Atomowe przywrócenie całego poddrzewa MIT', 'Przeprogramowują się tylko zmienione obiekty', 'Obowiązkowa kotwica bezpieczeństwa przed każdym oknem zmian']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zmiana LLDP lub CDP wewnątrz współdzielonego IPG wywołała krótkie straty pakietów lub renegocjację na 30 serwerach',
          causes: [
            'Inżynier zmodyfikował żywe współdzielone IPG (lub współdzieloną `POL-LLDP-ON`) bezpośrednio zamiast klonowania `-V2` i testu na porcie kanarkowym.'
          ],
          resolution: [
            'Natychmiast przywróć poprzednie ustawienie podpolityki (lub wykonaj `configRollback`), a kolejne zmiany przeprowadzaj wyłącznie metodą Clone-and-Migrate.'
          ]
        },
        {
          symptom: 'Zmiana nazwy IPG (usunięcie IPG-OLD i utworzenie IPG-NEW) pozostawiła 6 EPG z błędami F0467 invalid-path',
          causes: [
            'Obiekty dzierżawców `fvRsPathAtt` nadal wskazują na `pathep-[IPG-OLD]`, gdyż w APIC nazwa IPG jest niezmiennym kluczem ścieżki.'
          ],
          resolution: [
            'Wstępnie utwórz `fvRsPathAtt` na `IPG-NEW` (lub odtwórz z `configSnapshot`) i czysto usuń nieaktualne dowiązania `IPG-OLD`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt konsumentów przed zmianą, kotwica Snapshot oraz refaktoryzacja Clone-and-Migrate',
        objectives: [
          'Wykonywać audyt zwrotny `infraRt*` / `fvRtDomAtt` w celu określenia dokładnego promienia rażenia przed edycją.',
          'Zapisać APIC `configSnapshot`, sklonować `IPG-ACC-SINGLE` -> `IPG-ACC-SINGLE-V2` i bezpiecznie zmigrować kanarkowy `Node 113 Eth1/5`.'
        ],
        steps: [
          'Wyzwól `configExportP` (`snapshot="true"`) na `APIC-ALPHA-01` i potwierdź widoczność migawki w `Admin > Config Rollbacks`.',
          'Uruchom `moquery -c infraRtAccBaseGrp` dla `IPG-ACC-SINGLE` i zmigruj wyłącznie `IFS-APP-ACC-05` do `IPG-ACC-SINGLE-V2`, weryfikując stabilność pozostałych portów.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego edycja pozornie drobnego ustawienia jak CDP czy Storm-Control wewnątrz współdzielonego IPG może wywołać awarię wielu szaf w ACI?',
          a: 'B1-B2: Każdy selektor portu wskazujący to współdzielone IPG dziedziczy zmianę równocześnie, więc modyfikacja na żywo wypycha zsynchronizowaną rekonfigurację na wszystkie zależne porty naraz. Szczegóły Senior: Zmiana `fabricHIfPol` (`FEC`/`auto-neg`), `lacpLagPol` lub `l2IfPol` wewnątrz `IPG-ACC-SINGLE` albo `POL-LACP-ACTIVE` wymusza natychmiastową reinicjalizację na `Node 111..114`. Zawsze najpierw sprawdź `moquery -c infraRtAccBaseGrp` / `infraRtLacpPol` i stosuj Clone-and-Migrate (`IPG-*-V2`) na porcie kanarkowym. Dopytanie: Czy APIC GUI blokuje taką edycję ostrzeżeniem? Niewystarczająco stanowczo — audyt `Rt*` MO jest obowiązkiem inżyniera.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak znaleźć każdy Switch/Interface Selector, IPG lub EPG zależny od obiektu polityki PRZED jego edycją albo usunięciem?',
          a: 'B1-B2: Odpytaj wbudowane wskaźniki zwrotne APIC (`Rt*` Managed Objects) przez `moquery` (lub zakładkę `Show Usage` w GUI), aby wylistować wszystkich konsumentów. Szczegóły Senior: APIC automatycznie utrzymuje obiekty zwrotne: `infraRtAccBaseGrp` pod IPG pokazuje wszystkie `infraHPortS`; `infraRtAttEntP` pod AEP — wszystkie IPG; `fvRtDomAtt` pod `PHYS-DOM-PROD` — wszystkie przypięte EPG; `infraRtLacpPol` — wszystkie IPG używające danej polityki LACP. Dopytanie: Który MO pokazuje wszystkie statyczne wiązania EPG wskazujące na `IPG-VPC-SRV-LACP`? `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij wzorzec Clone-and-Migrate przy aktualizacji timerów LACP lub ustawień FEC na serwerach produkcyjnych bez masowej przerwy.',
          a: 'B1-B2: Sklonuj żywe IPG lub podpolitykę do wersji `-V2`, zmigruj jeden port kanarkowy niskiego ryzyka do weryfikacji, a następnie wdrażaj partiami, zostawiając oryginalne IPG nietknięte dla natychmiastowego cofnięcia. Szczegóły Senior: Oryginalne `IPG-ACC-SINGLE` pozostaje nienaruszone dla 39 serwerów, podczas gdy `IFS-APP-ACC-05` (`Node 113 Eth1/5`) testuje `IPG-ACC-SINGLE-V2`. W razie problemu cofnięcie jednego selektora zajmuje 3 sekundy. Dopytanie: Dlaczego Clone-and-Migrate dla nazwy vPC IPG jest trudniejsze? Bo `fvRsPathAtt` wiąże się bezpośrednio z nazwą vPC IPG (`pathep-[IPG-VPC-SRV-LACP]`), więc dla vPC najlepiej klonować *podpolitykę* wewnątrz unikalnego IPG danego hosta.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy inżynier przypadkowo usunie AEP-PROD-SERVERS lub zawęzi VP-PHYS-STATIC w godzinach pracy, jak zachowuje się wycofanie przez APIC Configuration Snapshot i jakie kontrole po wycofaniu są obowiązkowe?',
          a: 'B1-B2: Wyzwolenie `configRollback` do przedzmianowej migawki APIC atomowo odtwarza usunięte AEP/VLAN Pool i dowiązania dzierżawców, po czym trzeba zweryfikować ustąpienie błędów, podniesienie vPC i odbudowę tablic VLAN/endpoint. Szczegóły Senior: `configRollback` aplikuje różnicę MIT wobec `configExportP` (`snapshot="true"`), przywracając `AEP-PROD-SERVERS`, `infraRsDomP` i `VP-PHYS-STATIC`, a następnie ponownie programując `PI/PD` VLAN (`101-120`) na `Node 111..114`. Sprawdź obowiązkowo: (1) w `faultInst` znikają `F0467`/`F0469`/`F1426`, (2) `show vpc extended` pokazuje wszystkie `Po` `up`, (3) `show vlan extended` przywrócił `101-120`, (4) `show endpoint` ponownie nauczył się kluczowych hostów (`EPG-DB`, `FW-ALPHA-HA`). Dopytanie: Czy migawki warto eksportować też na zewnętrzny serwer SCP/SFTP? Tak — na wypadek utraty kworum APIC.',
          difficulty: 'Architecture Defense'
        }
      ]
    }
  );
})();
